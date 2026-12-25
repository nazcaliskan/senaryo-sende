import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 7: "Gecelik Kiralık"
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// Çarşamba sabahı Nevzat Bey kirayı almaya gelir. Ege'nin bulduğu ilan: "Moda'ya 5 dakika, tarihi Lale Apartmanı", ev sahibi Tolga.
// Fotoğraflar salı sabahı çekilmiş: tezgâhta annenin folyolu börek tepsisi, köşede beyaz kira zarfı. Nevzat Bey evinin ilanını ilk kez
// görür. Fincan'da arama planı. İskelede simitçi; Karaköy vapurunda Kaan ağzıyla gitar çalıp para topluyor. Kaan'la güvertede konuşma;
// gümüş yüzüklü adam. Karaköy iskelesinde bekleyiş. Akşam Hülya Hanım'ın mesajı: "Yarın sabah Kadıköy'deyim." Gece ilan silinir.
// Bölüm, sabah sekizde kapının çalınmasıyla biter.
//
// Mekânlar: ev (ev içi), kafe (Fincan), iskele (Kadıköy ve Karaköy iskeleleri), vapur (Kadıköy-Karaköy vapuru, salon).
// Önceki bölümlerden okunan bayraklar: anne_para_al, anne_para_ret, anne_borc, zarf_cekmece, zarf_dolap, zarf_oda, kaan_inan,
//   kaan_bilmem, kaan_sus, kaan_sahne, tolga_foto, sardunya, salon_kal, cati_kal, umut_sor, iz_foto, saniye_tanik.
// Bu bölümün bayrakları:
//   nevzat_zarf / erteleme / ilan_nevzat       Nevzat Bey kapıdayken
//   ilan_kaydet / ilan_sikayet / tolga_ara     ilanla ne yapılır (ilan_kaydet: 10. bölüm okur)
//   ara_umut / ara_ece / ara_ege               Kaan'ı kiminle aramaya
//   bekle / bin / simitci                      iskelede
//   yaklas / sarki_bitsin / bozuk_para         vapurda Kaan'ı görünce
//   eve_gel / anneyi_ara / kaan_sec            güvertede (anneyi_ara: 8. bölüm okur)
//   umut_yakin / ege_yakin / ece_saril / umut_mesaj / ege_mesaj / denize_bak   Karaköy iskelesinde
//   gercek_plan / selim_plan / karsila_plan    Hülya Hanım'ın gelişine hazırlık (8. bölüm okur)
//   gece_ece / gece_umut / gece_ege            son gece
// Delil: ilan (g1).

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g7soguk (ilan); görev e7_ilan, yan e7_yan.
//   g1 bölündü (g1b: ilanla ne yapılır). g7ara (ara): ilandaki fotoğrafları salonla karşılaştır -> g7_foto_tam / g7_foto_eksik (g2'de anılır)
//   g7sohbet (sohbet): Fincan'dan çıkmadan Nevzat Bey yazıyor -> g7_nevzat_yakin / g7_nevzat_uzak (g7'de anılır)
//   g3 bölündü (g3b: bekle mi, bin mi). g7sira (sıra): tanıkların sözlerinden Kaan'ın gecesi ve sabahı -> g7_sabah_tam / g7_sabah_yok (g4'te anılır)
//   g6 süreli karar (varsayılan denize_bak). g7gece: gece yarısı mutfakta Ece ile Kaan son kavanozun başında (uzun karşılıklı konuşma).
export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Kira zarfı kayboldu. Salı sabahı, on birle on iki arası.'],
    ['Annenin parasını aldın. Kira tamam, gurur yarım.', 'anne_para_al'],
    ['Annenin parasını geri çevirdin.', 'anne_para_ret'],
    ['Saniye Teyze defterini açtı: salı sabahı merdivende biri vardı.', 'saniye_tanik'],
    ['Kaan çatıdan kaçtı. Bir not bıraktı: “Parayı ben almadım.”']],
  gorevler: [
    { id: 'e7_ilan', ad: 'Gecelik kiralık', alt: 'Evinin fotoğrafları bir ilanda. Kaan bir vapurda. İkisini de kaybetme.',
      adimlar: [{ id: 'foto', ad: 'Fotoğrafları salonla karşılaştır' }, { id: 'nevzat', ad: 'Nevzat Bey’i yalnız bırakma' }, { id: 'sabah', ad: 'Kaan’ın sabahını sırala' }, { id: 'kaan', ad: 'Kaan’a bir yol göster' }], gerek: 3,
      odul: { set: 'e7_ilan', not: 'Ege’nin arşivine bir klasör daha eklendi: “Kırk İki Basamak, bulundu.”' } },
    { id: 'e7_yan', ad: 'Yarın sabah', yan: true, alt: 'Hülya Hanım geliyor. Gece de bir yerde geçecek.',
      adimlar: [{ id: 'plan', ad: 'Yarın için bir plan seç' }, { id: 'gece', ad: 'Geceyi birine ayır' }],
      odul: { not: 'Buzdolabının kapağında annenin numarasının altına Ece kendi numarasını yazdı.' } }],
  nodes: {
    g7soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Bir telefonda bir ilan açılıyor: “Moda’ya beş dakika. Tarihi Lale Apartmanı. Gecelik iki bin beş yüz.”'],
      [N, 'Fotoğraftaki salon senin salonun. Balkonda sardunyalar yok. Korkulukta bir şampanya kadehi.'],
      [N, 'Birisi senin evini sen yokken satmaya çıkmış. Bir gece için.']],
      next: 'g0' },

    g0: { set: 'ev', mood: G, bolum: 'Bölüm 7 · Gecelik Kiralık', on: ['nevzat', 'ece', 'anne'], lines: [
      [N, 'Çarşamba sabahı. Nevzat Bey kapıda, elinde simitle “Günaydın” diyor. Tam o anda telefonuna Ege’nin mesajı düşüyor: senin evinin fotoğrafları. Bir ilanda.'],
      [N, 'Sabah sekiz. Kaan’ın notu hâlâ mutfak masasında: “Otuz dokuzuncu basamağa basmayın.” Ece fırından gelmiş, hiç uyumamış, yeşil hırkasıyla notun başında.'],
      [N, 'Annen ocakta sucuklu yumurta yapıyor. Nevzat Bey’i görünce spatulayı bırakıyor: “Buyurun beyefendi. Siz ev sahibisiniz, ben anneyim. Çay?”'],
      [N, 'Nevzat Bey şapkasını çıkarıp eğiliyor, simitleri uzatıyor. Annen bakıyor: “Taze.” Annenin dilinde resmi onay bu. Nevzat Bey sınavın ilk aşamasını geçti, haberi yok.'],
      [N, 'Masada annenin lastikli on bini, Ece’nin son dört bini, teyzenin havalesi. Toplam on sekiz. Kenarlarında annenin parmak izleri.', 'anne_para_al'],
      [N, 'Masada sadece Ece’nin dört bini ve senin üç binin var. Annenin parasını geri vermiştin. Yedi bin, on sekizin yanında küçük ve mahcup.', 'anne_para_ret'],
      [N, 'Masada annenin parası ve bir kâğıt: “Borç. On bin. Her ay bin.” Köşede minik kalp. Toplam on sekiz. Borç senetli bir kira.', 'anne_borc'],
      [N, 'Nevzat Bey annene Melahat’i iki cümlede anlatıyor, annen ona babanı iki cümlede. İki yabancı, dört cümle, iki uzun evlilik.'],
      [N, 'Ece Kaan’ın notunu hırkasının cebine koyuyor. Nevzat Bey görüyor, sormuyor. Kiracının kâğıtlarına bakılmaz.'],
      [N, 'Ege’nin mesajı: “Proje için eski bina fotoğrafı ararken buldum. Bu senin evin değil mi? Bu senin balkonun!”'],
      [N, 'Bağlantı bir günlük kiralık sitesine açılıyor: “Moda’ya 5 dakika! Tarihi Lale Apartmanı’nda nostaljik, şirin daire.” Gecelik iki bin beş yüz. “Ocak’tan itibaren müsait.”'],
      [N, 'Ev sahibi: Tolga. Profil fotoğrafında havuz başı. Bir de “Süper Ev Sahibi” rozeti. Kırk iki değerlendirme. Demek başka evleri de var.'],
      [N, 'Fotoğrafları kaydırıyorsun. Kendi evin, bir yabancının vitrininde. Evin en güzel hali. Yani senin olmadığın hali.'],
      [N, 'Nevzat Bey çayını alıp sana bakıyor: “Ne oldu evladım? Yüzün değişti. Sardunyalar mı kurudu?”'],
      [N, 'Kirayı elden almayı bekliyor. Kâğıda ve ele inanan bir adam. Senin elindeki ise onun hiç inanmadığı şey: ekran.'],
      [N, 'Ece yüzünden bir şey okuyor. Annen spatulayı yeniden alıyor. Nevzat Bey bekliyor. Ne diyeceksin?'],
      ['anne', 'Ne bekliyorsun? Söyle adama. Ya da söyleme. Ama yüzünle söyleme, o daha kötü.']],
      ipucu: 'Bir yaşlı adama bir kaybı söylemek dürüstlüktür. Ertelemek zaman kazandırır. Ona kendi evinin ilanını göstermek ise bir yeğeni bir anda bir yabancıya dönüştürebilir.',
      choices: [
        { t: '“Nevzat Bey, salı günü kira zarfı kayboldu. Size söylemem lazım.”', to: 'g1', set: 'nevzat_zarf', guven: { nevzat: +1 } },
        { t: '“Kirayı bir hafta sonra versek olur mu?”', to: 'g1', set: 'erteleme' },
        { t: 'Telefonu ona uzat: “Bu sizin eviniz. Bu ilanı siz mi verdiniz?”', to: 'g1', set: 'ilan_nevzat' }] },

    g1: { set: 'ev', mood: G, on: ['nevzat', 'ece', 'anne'], delil: 'ilan', lines: [
      [N, 'Nevzat Bey cevabını duyuyor. Çay bardağı elinde bir an duruyor.'],
      ['nevzat', 'Kayboldu mu? Nasıl kayboldu? Burada mı kayboldu? Bu evde mi? Bu evde hiçbir şey kaybolmazdı. Melahat bir iğneyi bile bulurdu. Ne zaman? Salı mı? Saat kaçta?', 'nevzat_zarf'],
      [N, 'Gümrükçü sorusu: saat kaçta? Annen Saniye Teyze’nin defterini ezberlemiş: “On biri beş geçe. Saniye Hanım yazmış.” Nevzat Bey annene bakıp bir şey anlıyor.', 'nevzat_zarf'],
      ['nevzat', 'Bir hafta mı? Tabii. Tabii evladım. İki hafta. Bir ay. Benim acelem yok. Benim kimseye borcum yok. Kira bana mı lazım? Tolga’ya lazım. Ona veriyorum zaten çoğunu. Vergi diyor.', 'erteleme'],
      [N, '“Ona veriyorum zaten çoğunu.” Bunu sır gibi değil, olağan bir şey gibi söylüyor. Kendi kirasının çoğunu yeğenine veren bir ev sahibi. Annen spatulayı bırakıyor.', 'erteleme'],
      [N, 'Telefonu uzatıyorsun. Nevzat Bey bugün gözlüğü yanında. Takıp ekrana bakıyor. Titrek parmağı yanlış yere basıyor, geri dönüyor.', 'ilan_nevzat'],
      [N, 'Telefonu herkesin göreceği şekilde masanın ortasına koyuyorsun: bir, iki, üç. Perdeleri aralık, sabah ışıklı salonun. Ayaklı küvetiyle “nostaljik” banyon. Balkonun.'],
      [N, 'Balkon fotoğrafında sardunyalar yok. Kadraj dışına itilmişler. Yerlerinde iki katlanır sandalye. Duvar_1: “Saksıları kaldırırız, yerine iki sandalye.”'],
      [N, 'Nevzat Bey sardunyasız balkona uzun uzun bakıyor. Melahat’in fincanını koyduğu korkulukta şimdi bir şampanya kadehi.'],
      [N, 'Dördüncü fotoğraf mutfak. Tezgâhın köşesinde folyolu bir tepsi. Annenin böreği. Dün sabah iskeleden taşınan börek.'],
      [N, 'Fotoğrafın sağ alt köşesinde, yarı açık çekmecede beyaz bir zarf. Kira zarfı. Fotoğrafçı çekmeceyi açmış, zarfı görmüş, çekmiş.', 'zarf_cekmece'],
      [N, 'Fotoğrafın üst köşesinde, buzdolabının tepesinde, mıknatısın altından taşan beyaz bir zarf. Kira zarfı. Kadrajın tam kenarında.', 'zarf_dolap'],
      [N, 'Beşinci fotoğraf senin odan: “Çalışma odası olarak da kullanılabilir.” Kitaplar ters dizilmiş, arkalarında beyaz bir zarfın köşesi. Kira zarfı.', 'zarf_oda'],
      [N, 'Annen eğilip alçak sesle: “Benim böreğim. Benim tepsim. Biz on birde çıktık. Börek oradaydı, zarf oradaydı, bu adam oradaydı.”'],
      [N, 'Altıncı fotoğraf koridor. Ece’nin kapısı kapalı. Fotoğrafçı Ece’nin uyuduğu kapının önünde durup çekmiş. Ece bir adım geri çekiliyor.'],
      [N, 'İlan metni: “Ev sahibi aynı binada oturuyor, her ihtiyacınızda yanınızda.” Nevzat Bey iki kez okuyor: “Ben Kozyatağı’nda oturuyorum. Ben kimsenin yanında değilim.”'],
      [N, 'Börek tepsisi saat gibi: dün sabah, on ile on iki arası. Defterde on biri beş, on biri otuz sekiz. Zarf fotoğrafta var. Akşam yoktu. Olay bu kadar net.'],
      [N, 'Gözlüğünü silip yeniden takıyor. Ekranın altını okuyor: “Ev sahibi: Tolga.” Bir süre susuyor. Sonra sadece: “Benim evim.”'],
      [N, 'Sonra cebinden anahtarlığı çıkarıyor ve kırmızı ipin ucundaki boş halkayı parmaklarının arasında uzun uzun çeviriyor.'],
      ['nevzat', 'Ben bu ilanı görmedim deme, evladım. Gördüm. Artık gördüm. Gören adam susamaz.'],
      ['anne', 'Ben bu adamı tanımıyorum ama bu adamın yeğenini tanıdım. Benim böreğimin fotoğrafını çeken adam iyi adam olamaz.'],
      [N, 'Annen için börek kutsaldır. Tolga artık resmen annenin listesinde.']],
      next: 'g7ara' },

    g1b: { set: 'ev', mood: G, on: ['nevzat', 'ece', 'anne'], lines: [
      [N, 'Nevzat Bey telefonu sana geri veriyor. Ekranda ilan hâlâ açık, salonun fotoğrafı, salon hâlâ burada.'],
      [N, 'Peki şimdi ne yapacaksın? İlan orada, ekranda, her an silinebilir.']],
      ipucu: 'Bir ilan bir gece içinde silinebilir. Kaydetmek sessizdir. Şikâyet etmek hızlıdır ama sahibini uyarır. Aramak ise savaşı açar.',
      choices: [
        { t: 'Her fotoğrafın ekran görüntüsünü al. Tarihli. Ege’ye ve Leyla’ya gönder.', to: 'g2', set: 'ilan_kaydet', toast: 'On iki ekran görüntüsü. Üç ayrı yere.' },
        { t: 'Siteye şikâyet et: “Bu ev kiracılı. Bu ilan sahte.”', to: 'g2', set: 'ilan_sikayet' },
        { t: 'Tolga’yı ara. Şimdi.', to: 'g2', set: 'tolga_ara', guven: { nevzat: -1 } }] },

    // Mini oyun (ara): ilandaki fotoğrafları salonla karşılaştır.
    g7ara: { set: 'ev', lines: [
      [N, 'Nevzat Bey gözlüğünü siliyor, siliyor. Sen telefondaki fotoğrafları salonun kendisiyle karşılaştırıyorsun.'],
      [N, 'İlan bir salon gösteriyor. Salon da burada. Aradaki farkı bulursan fotoğrafın ne zaman, nerede çekildiği konuşur.']],
      ipucu: 'İlandaki balkonda saksılar yoktu. Fotoğrafta güneş nereye vuruyordu? Perdeye de bak: fotoğraf başka bir evde çekilmiş olabilir mi?',
      oyun: { tur: 'ara', soru: 'İlanla salon arasındaki üç şeyi bul.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'saksi', ad: 'Balkondaki saksı', t: 'Sardunyalar yerinde. İlanda yoktular, kadraj dışına itilmişlerdi. Fotoğraftan sonra biri onları geri itmiş.' },
          { yer: 'gunes', ad: 'Güneşli parke', t: 'İlandaki fotoğrafta parkeye güneş vuruyor, tam bu açıyla. Bu salona güneş yalnızca sabah girer. Fotoğraf sabah çekilmiş.' },
          { yer: 'perde', ad: 'Tül perde', t: 'Tül perdenin deseni fotoğraftakiyle aynı, ilmik ilmik. Fotoğraf bu salonda çekilmiş. Başka bir ev değil.' },
          { yer: 'balkon_kapi', ad: 'Balkon kapısı', bos: true, t: 'Balkon kapısının kolu gevşek. İlanda yazmıyor. “Tarihi” kelimesi bunu kapsıyor herhalde.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda bir börek kırıntısı. Annenin. Kanıt değil, kahvaltı.' }],
        sonucMetni: { tamam: 'Saksı, güneş, perde. Fotoğraf bu salonda, bir sabah, sen yokken çekilmiş.', eksik: 'Fotoğrafla salon birbirine karışıyor. Nevzat Bey hâlâ gözlüğünü siliyor.' } },
      choices: [
        { t: 'İlanla salonu karşılaştırdın.', to: 'g7ara_iyi', sonuc: 'tamam', set: 'g7_foto_tam', adim: 'e7_ilan.foto' },
        { t: 'Karşılaştırma yarım kaldı.', to: 'g7ara_kotu', set: 'g7_foto_eksik' }] },

    g7ara_iyi: { set: 'ev', on: ['nevzat'], lines: [
      ['nevzat', 'Perde Melahat’in. Kendi elleriyle taktı. Fotoğrafa girdiğini bilse utanırdı.'],
      [N, 'Nevzat Bey perdenin ucunu parmaklarının arasında tutuyor. Bir şeyi tanımak, bazen bir şeyi kaybetmekten ağır.']],
      next: 'g1b' },

    g7ara_kotu: { set: 'ev', on: ['ece'], lines: [
      ['ece', 'Bırak, ekran görüntüsü yeter. Salona bakıp duruyorsun, salon kaçmıyor.'],
      [N, 'Ece haklı, salon kaçmıyor. Ama ilan kaçabilir.']],
      next: 'g1b' },

    g2: { set: 'kafe', mood: G, on: ['ege', 'umut', 'ece'], lines: [
      [N, 'On iki ekran görüntüsü alıyorsun, tarih ve saatle. Ege’ye, Leyla’ya, kendine yolluyorsun. Leyla bir dakikada cevaplıyor: “Mükemmel. Silmeden önce. Bu işte zamanlama her şey.”', 'ilan_kaydet'],
      [N, 'Şikâyet formuna “Kiracılı ev” yazıp gönderiyorsun. Otomatik cevap: “Bildiriminiz alındı.” Ekran görüntüsünü unutuyorsun. Ege: “Ben almıştım, her şeyi kaydederim.”', 'ilan_sikayet'],
      [N, 'Tolga ikinci çalışta Duvar_1’in sesiyle açıyor: “Günaydın. İlan mı? Ha, o. Portföy çalışması, Ocak sonrası. Siz zaten çıkmış olacaksınız. Sorun mu var?” Sen kapatıyorsun.', 'tolga_ara'],
      [N, 'Nevzat Bey “Tolga mı? Ver bana!” diyor ama kapatmışsın. Eli havada kalıyor. Bir an sana kırgın bakıyor.', 'tolga_ara'],
      [N, 'Nevzat Bey telefonu masaya bırakıyor. Elleri titriyor.'],
      [N, 'Nevzat Bey bir süre konuşmuyor, sonra kalkıp balkona yürüyor. En büyük saksının toprağına dokunuyor. Nemli, biri sabah sulamış.'],
      [N, 'Kimseye dönmeden: “Bu saksılar bu balkonda kalacak, kim gelirse gelsin. Bunu bir yere yazın.” Annen yazıyor, Nevzat Bey gözlüğüyle imzalıyor.'],
      [N, 'Nevzat Bey kirayı almadan gidiyor. Annene “Hanımefendi”, Ece’ye “Kızım” diyor. Sana bir şey diyecek, diyemiyor. Bastonu bu sefer daha sert vuruyor.'],
      [N, 'Saat on, Fincan. Sevim Abla kapıya “özel toplantı” yazmış. Bir masada laptopuyla Ege, yanında Umut. Ece sana bakıyor.'],
      [N, 'Sevim Abla bir tepsi poğaça yapmış: “Arama ekibine. Aç arama yapılmaz.” Dede makine hırıltıyla onaylıyor.'],
      [N, 'Ege’ye salonla ilanı karşılaştırdığını anlatıyorsun: saksılar, sabah güneşi, perde. Ege not alıyor. “Fotoğraf bu salonda çekilmiş. Tamam. Arşive.”', 'g7_foto_tam'],
      [N, 'Ege salonu sorup duruyor. Sen ekran görüntülerini gösteriyorsun, salonu anlatamıyorsun. “Olsun” diyor Ege, “fotoğraflar kendini anlatır.”', 'g7_foto_eksik'],
      [N, 'Ege laptopta kırmızı noktalı bir Kadıköy haritası açmış: “Kaan’ın gidebileceği yerler. Fırın, iskele, çarşı, Arka Oda, sahil. Bir de vapurlar.”'],
      [N, 'Umut kulaklığını bırakıyor: “Gece üçte çatı kapısı açıldı. Sonra sokaktan uzaklaşan bir şarkı. Kırk İki Basamak. Gidiyordu ve söylüyordu.”'],
      [N, 'Ege mahalle grubundan dün geceye ait bir video açıyor: Karaköy vapurunda kapüşonlu bir çocuk ağzıyla gitar çalıyor. Önünde bozukluk dolu bir bere.'],
      [N, 'Yorumlar: “Bu çocuk efsane.” “Sabah yine çalıyordu, yedi buçuk vapurunda.” Bu sabah. Kaan yediklerini ödemek için para kazanıyor.'],
      [N, 'Arka Oda videosu onu ünlü yaptı, yüz yirmi bin izlenme. Ama bu Kaan’ın kendi seçtiği sahne: bir vapur salonu ve kimsenin ilana bakmadığı bir kalabalık.', 'kaan_sahne'],
      [N, 'Merdivende “İnanıyorum” demiştin. “Senin ayakkabıların tık tık etmez.” O ayakkabılar şimdi bir vapurda ritim tutuyor.', 'kaan_inan'],
      [N, 'Merdivende “Bilmiyorum” demiştin. Şimdi biliyorsun: zarf, börek, on biri beş. Kaan vapurdaydı. Bunu ona yüzüne karşı söylemen lazım.', 'kaan_bilmem'],
      [N, 'Kaan gitmeden önce merdivende başını omzuna koymuştu ve sen hiçbir şey söylememiştin. Şimdi söyleyecek çok şeyin var, ama önce onu bulmalısın.', 'kaan_sus'],
      [N, 'Ece videoya bakmıyor, ellerine bakıyor. Sonra bakıyor. “Hep böyle çalardı. Gitarı varken, kapıyı kapatıp. Ben kapının önünde otururdum.”'],
      [N, 'Sevim Abla Ece’nin omzuna el koyup önüne bir poğaça daha bırakıyor. Ece yemiyor ama tutuyor. Avucunda sıcak bir şey olsun diye.'],
      [N, 'Umut kalkıyor: “Ben vapurları bilirim, hangi düdük hangi saatte.” Ege de kalkıyor, biraz geç: “Ben şarkının haritasını çizdim.” Ece kalkmıyor.'],
      [N, 'Ece’nin elinde Kaan’ın notu: “Parayı ben almadım.” Ona inanmamıştı. Ya da inanmış ama yüzüne bakamamıştı. Kiminle gidiyorsun?'],
      [N, 'Sevim Abla tepsiyi toplarken ekliyor: “O çocuk dönecek. Aç karnına kimse uzağa gidemez.”'],
      ['ece', 'Ben gelemem gibi. Kardeşim beni görünce kaçar. Ya da kaçmaz. Bilmiyorum.'],
      ['umut', 'Ben gelirim. Ben vapurları bilirim.'],
      ['ege', 'Ben de gelirim. Ben de... çizimleri bilirim. Yani bir işe yararım.'],
      [N, 'Üç kişi, üç yol, bir Kaan. Valla kafa karışık.']],
      ipucu: 'Kiminle aradığın, Kaan’ı bulduğunda yanında kimin olacağıdır. Ve o anın kimin hatırasına yazılacağı.',
      choices: [
        { t: '“Umut, sen vapurları biliyorsun. Benimle gel.”', to: 'g7sohbet', set: 'ara_umut', guven: { umut: +1 } },
        { t: '“Ece, benimle gel. Onu sen bulmalısın.”', to: 'g7sohbet', set: 'ara_ece', guven: { ece: +1 } },
        { t: '“Ege, şarkının haritası sende. Gidelim.”', to: 'g7sohbet', set: 'ara_ege', guven: { ege: +1 } }] },

    g3: { set: 'iskele', mood: G, on: ['umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      [N, 'Kapıdan çıkarken Sevim Abla arkanızdan bağırıyor: “Bulunca bana da haber verin! Poğaçası hazır!”'],
      [N, 'Umut kulaklığını müziksiz takıyor: “Düdükleri dinleyeceğim.” Ege ile Ece fırına ve çarşıya. Ege giderken sana bakıyor, bir şey demiyor.', 'ara_umut'],
      [N, 'Ece hırkasının üstüne montunu giyiyor. Umut ile Ege fırına ve çarşıya. Ece kapıda: “Ya bulamazsak?” Cevap beklemeden yürüyor.', 'ara_ece'],
      [N, 'Ege laptopu çantaya sokuyor: “Harita bende.” Ters önlüğünü çıkarmayı unutmuş. Sen çözüyorsun. Ege heykel gibi donuyor.', 'ara_ege'],
      [N, 'Yolda Ege ya da Umut ya da Ece, kim yanındaysa, telefonuna bakıp duruyor: “Bir yorum daha. Kaan’ı Karaköy vapurunda görmüşler. On dakika önce.”'],
      [N, 'İskeleye yürüyorsunuz. Gece Fırını’nın kepenginde Cemal Abi’nin unlu el yazısı: “Kaan’ı gören Cemal’e söylesin.”'],
      [N, 'Duvar resmindeki kadının gözleri kapalı ve bugün kimse ona bakmıyor. Herkes bir çocuğu arıyor, bir kayıp ilanında değil, bir vapurun salonunda.'],
      [N, 'Kadıköy iskelesi, sabah on bir. Dün sabah burada annenle buluştun. Bir ay önce de simidini ikiye bölen bir kapüşonlu gördün.'],
      [N, 'Çiçekçi kadın Kaan’ın fotoğrafına bakıyor: “Sabah bana şarkı söyledi. Bir karanfil verdim, kulağının arkasına taktı.”'],
      [N, 'Aynı simitçi, aynı martılar. Seni tanımıyor ama Kaan’ı tanıyor. Bir simidi bölüp yarısını ağzına atıyor. Düşünürken yemek lazım.'],
      [N, '“Bu çocuk sabah yediden beri vapurda. Biniyor, iniyor, çalıyor. Bana iki simit borcu var dedi, öderim dedi. Ödedi. Bozuk parayla. Saydım, tam.”'],
      [N, 'Tezgâhın altından mavi bir bere çıkarıyor: “Dün unuttu. Sen ver. Ben vapura binmem, denizden korkarım.” Kadıköy’de denizden korkan simitçi. Hayat ilginç.'],
      [N, 'Yanında yaşlı bir ayakkabı boyacısı gülümsüyor: “O çocuk ayakkabısını boyatmak istedi. Dedim bu ayakkabı boyanmaz, emekli. Güldü.”'],
      [N, 'Berenin içinden Kaan’ın yazısıyla bir liste çıkıyor: “Simitçi abi: 2 simit, ödendi. Cemal abi: ekmek, ödenecek. Saniye teyze: kazak, ödenecek. Paşa: mama 1 tane, ödenecek. Reçel: ödenecek.”'],
      [N, 'En altta, büyük harflerle: “Zarf: almadım. Ödenmeyecek. Çünkü almadım.” Altı iki kez çizili. Annenin kavanozu gibi.'],
      [N, 'Kâğıdı cebine koyuyorsun. Bir çocuğun hesap defteri. Kayıp ilanında yazmayan her şey burada.'],
      [N, 'Yanındaki kişi kâğıdı omzunun üstünden okuyor ve hiçbir şey söylemiyor, ama elini bir an omzunda tutuyor.'],
      [N, 'Kâğıdın arkasına bir şey yazmak istiyorsun. Kaan’ın gecesi, sabahı. Kim ne gördü.']],
      next: 'g7sira' },

    g3b: { set: 'iskele', mood: G, on: ['umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      [N, 'Umut geçen hafta vapurdan Kaan’ın martı sayımını yollamıştı. Bugün martılar yine sayılıyor, Kaan’sız.', 'g6_umut_sicak'],
      [N, 'Karaköy vapuru yanaşırken düdük çalıyor. Re bemol, Umut haklıydı. Yolcular akıyor. Kaan yok. Bir sonraki on dakika sonra.'],
      [N, 'Simitçi: “Yirmi dakikada bir dönüyor. Bir oraya, bir buraya. Martı gibi.”'],
      [N, 'Vapur kalkmak üzere, görevli zincirin başında. Beklemek mi, binmek mi? Ya da simitçinin telefonu var.'],
      [N, 'Saat on biri on geçiyor. Kaan şu an bir vapurda bir yerde. Ama hangisinde?']],
      ipucu: 'Beklemek sabır ister ama iskele bir buluşma yeridir. Binmek hızlıdır. Simitçinin gözü ise bütün gün burada.',
      choices: [
        { t: 'İskelede bekle. Kaan buraya dönecek.', to: 'g4', set: 'bekle' },
        { t: 'Koş, zincir kapanmadan vapura bin.', to: 'g4', set: 'bin' },
        { t: 'Simitçiye numaranı ver: “Görürseniz arayın.” Sonra bin.', to: 'g4', set: 'simitci', guven: { kaan: +1 } }] },

    // Mini oyun (sohbet): Fincan’dan çıkmadan Nevzat Bey yazıyor.
    g7sohbet: { set: 'kafe', lines: [
      [N, 'Fincan’ın kapısında telefonun titriyor. Nevzat Bey. Hayatında ilk kez mesaj yazıyor belli, her harf ayrı bir karar.']],
      ipucu: 'Nevzat Bey bir ev sahibi gibi değil, bir dede gibi yazıyor. Ona bir iş ver, yalnız kalmasın.',
      oyun: { tur: 'sohbet', kim: 'nevzat', soru: 'Nevzat Bey yazıyor. Cevap ver.', akis: [
        ['nevzat', 'evladim'],
        ['nevzat', 'gozlugumu buldum. ilani bir daha okudum. super ev sahibi ne demek'],
        { secenek: [
          { t: 'Hiçbir şey demek Nevzat Bey. Uygulamanın verdiği bir rozet.', y: 1, cevap: [['nevzat', 'rozet. bizim zamanimizda rozet askerde verilirdi']] },
          { t: 'Boş verin, biz hallederiz.', y: -1, cevap: [['nevzat', 'ev benim evladim. bos veremem']] },
          { t: 'Tolga Bey’e sorun.', y: 0, cevap: [['nevzat', 'sordum. acmadi telefonu']] }] },
        ['nevzat', 'cocugu ariyormussunuz. buldunuz mu'],
        { secenek: [
          { t: 'Arıyoruz. Bulunca ilk size yazarım.', y: 1, cevap: [['nevzat', 'yaz. ben de sardunyalara su veriyorum. bekliyorum']] },
          { t: 'Siz dinlenin, yorulmayın.', y: 0, cevap: [['nevzat', 'yorulmam. seksen yil oldu, ilk defa bir seye karisiyorum']] },
          { t: 'Daha bilmiyoruz.', y: -1, cevap: [['nevzat', 'peki']] }] }],
      sonucMetni: { iyi: 'Nevzat Bey bir çiçek gönderiyor. Emoji değil, sardunyanın gerçek fotoğrafı. Bulanık.', orta: 'Nevzat Bey “tamam” yazıyor. Tamam’ın sonuna bir nokta koymuş.', kotu: 'Nevzat Bey yazmayı bırakıyor. Ekranda “çevrimiçi” yazısı uzun süre kalıyor.' } },
      choices: [
        { t: 'Nevzat Bey’i yalnız bırakmadın.', to: 'g7sohbet_iyi', sonuc: 'iyi', set: 'g7_nevzat_yakin', adim: 'e7_ilan.nevzat' },
        { t: 'Nevzat Bey’le yarım kaldı.', to: 'g7sohbet_kotu', set: 'g7_nevzat_uzak' }] },

    g7sohbet_iyi: { set: 'kafe', lines: [
      [N, 'Telefonu cebine koyuyorsun. Sevim Abla poğaça tepsisini kapıya taşıyor. “Arama ekibi” diyor. “Aç kalmasın.”']],
      next: 'g3' },

    g7sohbet_kotu: { set: 'kafe', lines: [
      [N, 'Telefonu cebine koyuyorsun. Ekranda hâlâ “çevrimiçi”. Seksen yaşında bir adam bir mesajın başında bekliyor.']],
      next: 'g3' },

    // Mini oyun (sıra): tanıkların sözlerinden Kaan’ın gecesi ve sabahı.
    g7sira: { set: 'iskele', lines: [
      [N, 'Umut’un gece üçü, simitçinin sabah yedisi, çiçekçinin karanfili, telefondaki yorum. Hepsi aynı çocuğun bir yarım günü.']],
      ipucu: 'Çatı kapısı gece açıldı. Simitçi sabah yediden beri görüyor, borcu sonra ödendi. Yorum on dakika önce.',
      oyun: { tur: 'sira', soru: 'Kaan’ın gecesini ve sabahını sırala.', hata: 2,
        kartlar: ['Gece üç: çatı kapısı açılır, bir şarkı uzaklaşır', 'Sabah yedi: ilk vapura biner', 'Simitçiye iki simit borcunu bozuk parayla öder', 'On dakika önce: Karaköy vapurunda görülür'],
        sonucMetni: { dogru: 'Dört satır. Kaan şu an ya gidiyor ya dönüyor. Yirmi dakikada bir.', yanlis: 'Borcu vapura binmeden ödemiş olamaz. Simitçi “sabah yediden beri” dedi.' } },
      choices: [
        { t: 'Kaan’ın sabahı kâğıtta.', to: 'g7sira_iyi', sonuc: 'dogru', set: 'g7_sabah_tam', adim: 'e7_ilan.sabah' },
        { t: 'Sıra karıştı.', to: 'g7sira_kotu', set: 'g7_sabah_yok' }] },

    g7sira_iyi: { set: 'iskele', lines: [
      [N, 'Simitçi kâğıdına bakıyor. “Doğru” diyor. “Ödediği saat tam on. Saatimi kurarım o çocuğa.”']],
      next: 'g3b' },

    g7sira_kotu: { set: 'iskele', lines: [
      [N, 'Kâğıt karışık. Simitçi omzunun üstünden okuyor, gülüyor. “Sen o çocuktan da dağınıksın.”']],
      next: 'g3b' },

    g4: { set: 'vapur', on: ['kaan', 'umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      [N, 'Kâğıdın arkasındaki sıra cebinde: çatı, ilk vapur, simit borcu, Karaköy. Bir çocuğun yarım günü dört satıra sığmış.', 'g7_sabah_tam'],
      [N, 'Kâğıdın arkasındaki sıra karışık. Hangi vapurda olduğunu bilmiyorsun ama hangi şarkıyı söylediğini biliyorsun.', 'g7_sabah_yok'],
      [N, 'Karar verildi. Şimdi saat işliyor.'],
      [N, 'Bekliyorsun. Bir vapur, Kaan yok. Bir vapur daha, yine yok. Sonra telefon. Ekipten biri bir vapurun adını söylüyor. Biniyorsunuz.', 'bekle'],
      [N, 'Koşuyorsun. Turnike, rampa, görevli zinciri çekerken atlıyorsun. Nefes nefese güvertedesiniz. Görevli başını sallıyor. Kadıköy’de herkes bir vapuru son anda yakalar.', 'bin'],
      [N, 'Simitçi numaranı bir simit kâğıdına yazıp tezgâha bantlıyor: “Kızma ona. Çocuk dürüst. Bozuk parayı saydım.” Vapura biniyorsun.', 'simitci'],
      [N, 'Bir martı camın dışında vapurla aynı hızda uçuyor. Bir adam ona bir şey söylüyor. Martı dinlemiyor.'],
      [N, 'Kadıköy geride kalıyor: Haydarpaşa, Moda’nın burnu, bir çatıda küçük bir pencere.'],
      [N, 'Salonda ahşap sıralar, çay ocağının buharı. “Çay, çay!” Yolcular gazete okuyor, uyukluyor.'],
      [N, 'Salonun öbür ucundan ağızla bir gitar: tıs, tık, tıs. Kırk iki notalık bir merdiven. Otuz dokuzuncu notada bilerek konmuş bir gıcırtı.'],
      [N, 'Yolcular dönüp bakıyor. Bir teyze bozukluk arıyor, bir çocuk babasının kucağından eğiliyor. Sıraların arasında Kaan.'],
      [N, 'Senin kapüşonlun, Saniye Teyze’nin kazağı, kulaklarına inmiş kırmızı ucuz bir bere. Önünde etiketsiz bir kavanoz. Annenin kavanozlarından biri.'],
      [N, 'Gözleri kapalı, bütün bedeniyle çalıyor. Ayağı ritim tutuyor. Tutkallı ayakkabı tık etmiyor. Gıcırdıyor.'],
      [N, 'Bir kız telefonla çekiyor, bir başkası da. Kaan umursamıyor. Kendi sahnesini seçen kameradan kaçmaz.'],
      [N, 'Çaycı durup dinliyor, kavanozun yanına parasız bir çay bırakıyor. “Çay, çay!”'],
      [N, 'Çatlak telefonda dinlediğin şarkı: Kırk İki Basamak. Bu sefer telefondan değil, canlı.', 'g4_kirk_iki'],
      [N, 'Kavanozda bozukluklar, bir yirmilik, bir ellilik. Kim bıraktı ellilik? Kaan’ın şarkısı bir ellilik etmiş. Fena değil.'],
      [N, 'Yanındaki koluna dokunuyor. Şarkının ortasında Kaan bir notada duruyor, sonra gözünü açmadan devam ediyor.'],
      [N, 'Gözünü açarsa seni görecek. Kaçacak mı? Vapurdan nereye kaçılır? Ama insan vapurda da kaçabilir. Kendi içine.'],
      [N, 'Şarkı devam ediyor. Kırk iki basamak, bir bir, vapurun salonunda.'],
      [N, 'Ne yapacaksın? Yanına mı gideceksin, şarkının bitmesini mi bekleyeceksin, yoksa önce kavanoza bir bozukluk mu atacaksın?']],
      ipucu: 'Bir şarkının ortasında birine yaklaşmak şarkıyı keser. Sonunu beklemek ona şarkıyı bitirtir. Kavanoza para atmak ise seni seyircisi yapar; yargıcı değil.',
      choices: [
        { t: 'Yavaşça yaklaş. Adını söyle.', to: 'g5', set: 'yaklas' },
        { t: 'Bekle. Şarkı bitsin.', to: 'g5', set: 'sarki_bitsin', guven: { kaan: +1 } },
        { t: 'Kavanoza bozuk para at ve en öndeki sıraya otur.', to: 'g5', set: 'bozuk_para', guven: { kaan: +1 }, toast: 'Kaan gözlerini açmadan gülümsedi.' }] },

    g5: { set: 'vapur', on: ['kaan', 'umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      [N, '“Kaan.” Şarkı duruyor. Kaan seni görüyor. Bir an kaçmak için gerilen bir yüz, sonra inen omuzlar: “Bulmuşsunuz.” Yolcular sana kötü bakıyor. Şarkıyı kestin.', 'yaklas'],
      [N, 'Şarkı otuz dokuzuncu gıcırtıyla bitiyor, yolcular alkışlıyor. Kaan eğiliyor, seni görüyor, eğilmiş kalıyor. Doğrulunca: “Sonuna kadar dinledin.”', 'sarki_bitsin'],
      [N, 'Kavanoza bir bozukluk düşüyor. Kaan gülümsüyor. Şarkı bitince seni görüyor, ağzından bir kahkaha kaçıyor: “Bu senin annenin kavanozu. Biliyorsun.”', 'bozuk_para'],
      [N, 'Bir teyze kavanoza para değil, mandalina bırakıyor. “Annen ne yapıyor?” Kaan: “Bilmiyorum.” Teyze başını sallayıp gidiyor.'],
      [N, 'Kaan kavanozla yanına oturuyor. Vapur Haydarpaşa’nın önünden geçiyor. Kaan bozuklukları sessizce sayıyor.'],
      ['kaan', 'Biliyorum, kavanoz annenin. Etiketini söktüm, saklıyorum. Geri vereceğim. Söz.'],
      ['kaan', 'Üç yüz kırk. Bir sabahta. Akşama kadar bin olur. Bir haftada beş bin. Bir ayda... Bir ayda kiranın yarısı. Ben ödemeye çalışmıyorum. Ben almadım çünkü. Ama yediklerimi ödeyeceğim.'],
      [N, 'Kaan’a bakıyorsun. Ona bir şey göstermen lazım. Kanıt.'],
      [N, 'Telefondan ilanı açıyorsun. Dördüncü fotoğraf: folyolu börek, köşede zarf. Kaan önce zarfa, sonra böreğe bakıyor.'],
      [N, 'Kaan ablası gibi çok hızlı anlıyor: “Salı. Börek salı geldi. Ben salı dokuzda Umut abiyle çıktım. Bu fotoğraf ondan sonra.” Gözleri doluyor, sesi dolmuyor: “Ben almadım. Bak. Kanıt.”'],
      [N, 'Ona “İnanıyorum” demiştin. Kaan ekrandan dönüyor: “Sen kanıttan önce inandın.” Hediye verir gibi söylüyor.', 'kaan_inan'],
      [N, 'Ona “Bilmiyorum” demiştin. Hatırlıyor. Ama kızgın değil: “Artık biliyorsun.” Sınav sonucunu öğrenmiş gibi rahat.', 'kaan_bilmem'],
      [N, 'Merdivende sadece kolunu omzuna koymuştun. Kaan ekranı geri verirken başını bir saniye omzuna değdiriyor.', 'kaan_sus'],
      ['kaan', 'Bu adamı ben gördüm. Salıları. Çatı kapısının aralığından. Bir kere yüzünü gördüm. Elinde bir anahtar vardı, kırmızı ipli. Parmağında gümüş bir yüzük. Kapıyı açarken yüzüğü kapıya çarptı. Tık.'],
      [N, 'Bunu bir vapur salonunda, yüksek sesle anlatıyor. Yanındaki teyze dinleyip başını sallıyor. Kaan’ın tanıkları artık sadece martılar değil.'],
      [N, 'Kırmızı ipli anahtar. Nevzat Bey’in boş halkası. Anahtar kabartmalı gümüş yüzük. Kaan üç haftadır biliyordu. Söyleyecek kimsesi yoktu. Kayıp ilanındaki çocuk kimi arar ki?'],
      [N, 'Yanındaki Kaan’ın öbür yanına oturmuş. Kaan iki kişinin arasında. Kavanozu biraz daha sıkı tutuyor.'],
      [N, 'Leyla’dan mesaj: “Börek tepsisi dahiyane bir saat. Fotoğrafları Tolga çektiyse, zarfın o saatte orada olduğunu da kanıtlarız. Gerisi arabulucu masası.”'],
      [N, 'Kaan bir şey daha hatırlıyor: “Bir kere ablamın kapısını açmaya çalıştı. Kilitliydi. Ben nefesimi tuttum. Telefonla konuştu: ‘Kız uyuyor, hiçbir şey duymaz.’ Sonra güldü.”'],
      [N, 'Vapur düdüğünü çalarak Karaköy’e yanaşıyor ve yolcular kalkıyor, ama Kaan kalkmıyor. Kavanozu kucağında tutup bekliyor. Ne yapacağını değil, senin ne söyleyeceğini.'],
      [N, 'Kaan bir anahtar gördü. Bir yüzük. Bir kapı kolu. Ve kimse ona sormadı. Şimdi soran var.'],
      ['kaan', 'Şimdi ne olacak? Ben eve mi dönüyorum? Hangi eve?']],
      ipucu: 'Eve çağırmak bir kapıyı açar. Annesini aratmak bir köprüyü yakar ya da kurar. Seçimi ona bırakmak ise bir vapurun dönüş biletini onun eline vermektir.',
      choices: [
        { t: '“Eve gel. Ablan seni bekliyor. Hepimiz.”', to: 'g6', set: 'eve_gel', guven: { kaan: +1 }, adim: 'e7_ilan.kaan' },
        { t: '“Anneni ara. Şimdi. Burada. Ben yanındayım.”', to: 'g6', set: 'anneyi_ara', adim: 'e7_ilan.kaan' },
        { t: '“Dönüş vapuru yirmi dakika sonra. Binmek de, binmemek de senin kararın.”', to: 'g6', set: 'kaan_sec', guven: { kaan: +1 }, adim: 'e7_ilan.kaan' }] },

    g6: { set: 'iskele', on: ['kaan', 'umut?ara_umut', 'ece?ara_ece', 'ege?ara_ege'], lines: [
      [N, 'Ne dediysen dedin. Kaan’ın yüzü değişiyor.'],
      ['kaan', 'Eve. Hepiniz. Annen de mi? Annen beni gördü. Böreğe dokunmadım. Bunu söylemem lazım ona. Böreği yemedim çünkü utandım. Aç değildim. Utandım.', 'eve_gel'],
      [N, 'Kaan telefonunu çıkarıp buzdolabının kapağına yapıştırdığı, kendi yuvarlak, eğri harfleriyle yazdığı numarayı arıyor. Ezbere biliyor. Karaköy iskelesinde, martıların ortasında basıyor.', 'anneyi_ara'],
      [N, 'İki çalış. Ağlayan bir kadın: “Kaan?” Kaan bir süre konuşamıyor. Sonra: “Anne.” Telefondaki çığlık mı dua mı, ayırt edemiyorsun.', 'anneyi_ara'],
      [N, 'Kaan karşında. Ama bir kayıp ilanından kurtulmak, bir vapurdan inmekten zor.'],
      [N, 'Kaan denize bakıp kavanozu kapatıyor: “Dönüş vapuruna biniyorum. Ama ben istediğim için, sen dediğin için değil.” Kararını vermiş birinin gülümsemesi.', 'kaan_sec'],
      [N, 'Karaköy iskelesi. Dönüşe yirmi dakika var. Bir bankta oturuyorsunuz, rüzgâr serin.'],
      [N, 'Karaköy Kadıköy’den başka. Daha dar, daha telaşlı. Vapur yanaşırken herkes bir adım öne, kalkarken bir adım geri.'],
      [N, 'Kaan iskelenin ucunda martılara ödenmiş simit atıyor. Bir an kayıp ilanındaki çocuk değil. Sadece martılarla oynayan bir çocuk.'],
      [N, 'Umut kulaklığın bir tekini uzatıyor. İçinde martılar, rüzgâr, Kaan’ın uzaktan gülüşü. Kaydetmiyor. Dinliyor.', 'ara_umut'],
      ['umut', 'Bütün gün ses kesiyorum. Öksürük, nefes, “ııı.” İnsanların konuşmasındaki boşlukları siliyorum. Ama seninle konuşurken boşlukları seviyorum. Hiçbirini silmek istemiyorum.', 'ara_umut'],
      [N, 'Ece hırkasının kollarını avuçlarına çekmiş, gözü Kaan’da: “Ona inanmadım. Dün akşam. Bir saniye bile. Ama o bir saniye...”', 'ara_ece'],
      ['ece', 'Ben yalan söylerken herkes bana inandı. Bir buçuk yıl. Kaan doğru söylerken ben ona inanmadım. Bir saniye. Hangisi daha kötü, bilmiyorum.', 'ara_ece'],
      [N, 'Ege defterine martıların arasındaki Kaan’ı çiziyor. Rüzgâr sayfayı kaldırıyor. Sonra kalemi bırakıp sana bakıyor.', 'ara_ege'],
      ['ege', 'Babam bu sabah yine aradı. Dükkânın köşesine masa koymuşlar bile. Ben ona “Burada çizecek bir şeyim var” dedim. Ne olduğunu sordu. Söylemedim. Ama şimdi biliyorum.', 'ara_ege'],
      [N, 'Balıkçılar ekmek arası satıyor, yağ kokusu her yerde. Bir oltanın misinası ıslık çalıyor. Kaan aynısını ağzıyla yapıyor, adam gülüyor.'],
      [N, 'Kaan rüzgârın içinden bağırıyor: “Bu martılar re bemol!” Kelimeyi kendisi icat etmiş gibi gururlu. Martılar hiç umursamıyor.'],
      [N, 'Uzaktan dönüş vapurunun düdüğü. Kaan vapura el sallıyor. Yanındaki kişi bir şey söylemedi. Ya da söyledi, sen cevap vermedin. Bir saniyen var.'],
      [N, 'Söyleyecek misin bir şey? Yoksa sadece denize mi bakacaksın?']],
      sure: 10,
      ipucu: 'Bir iskelede rüzgârın içinde yapılan küçük bir hareket, büyük bir cümleden daha uzun hatırlanır. Uzaktaki birine yazmak da bir harekettir.',
      choices: [
        { t: 'Umut’un elini tut.', to: 'g7', set: 'umut_yakin', if: 'ara_umut', guven: { umut: +1 }, toast: 'Umut kulaklığı çıkardı. İki kulağı da boştaydı.' },
        { t: 'Ece’ye sarıl. Uzun.', to: 'g7', set: 'ece_saril', if: 'ara_ece', guven: { ece: +1 } },
        { t: 'Ege’nin gözüne kaçan saçı kulağının arkasına it.', to: 'g7', set: 'ege_yakin', if: 'ara_ege', guven: { ege: +1 }, toast: 'Ege kalemi düşürdü. Rüzgâr defteri kapattı.' },
        { t: 'Umut’a yaz: “Kaan’ı bulduk. Seni düşündüm.”', to: 'g7', set: 'umut_mesaj', if: '!ara_umut', guven: { umut: +1 } },
        { t: 'Ege’ye yaz: “Haritan doğru çıktı. Teşekkür ederim.”', to: 'g7', set: 'ege_mesaj', if: '!ara_ege', guven: { ege: +1 } },
        { t: 'Hiçbir şey yapma. Denize bak.', to: 'g7', set: 'denize_bak', varsayilan: true }] },

    g7: { set: 'ev', mood: 'gece', on: ['ece', 'kaan', 'anne'], lines: [
      [N, 'Umut’un elini tutuyorsun. Kulaklığı boynundan çıkarıp cebine koyuyor. İki kulağı ilk kez boş. Kaan dönüp bakıyor, gülüp martılara dönüyor.', 'umut_yakin'],
      [N, 'Ece’ye sarılıyorsun. Önce kıpırdamıyor, sonra yüzünü omzuna gömüyor. “Teşekkür ederim.” Kavanozun kapağındaki iki kelime.', 'ece_saril'],
      [N, 'Ege’nin saçını kulağının arkasına itiyorsun. Ege nefes almıyor. Kalemi tahtaların arasından denize düşüyor. Bakmıyor bile: “Bir kalemim daha var.” Sesi kısık.', 'ege_yakin'],
      [N, 'Umut’tan iki saniyelik ses kaydı: bir tık, bir daha, sessizlik, bir tık daha. Yeni bir kelime mi? Çöz bakalım.', 'umut_mesaj'],
      [N, 'Ege’den çizim: bir iskele, bir martı, iki gözlü bir patates. “Kalp. Kabul et.” Patates hâlâ patates. Ama gözler tatlı.', 'ege_mesaj'],
      [N, 'Denize bakıyorsun. Yanındaki de bakıyor. Kimse bir şey demiyor. Bazen en iyi cümle söylenmeyendir.', 'denize_bak'],
      [N, 'Vapur Kadıköy’e dönüyor. Yanındaki kişi sana bir şey söylemiyor ama yanından da ayrılmıyor.'],
      [N, 'Dönüş vapurunda Kaan kavanozu kucağında uyuyakalmış. Bir aydır ilk kez birilerinin arasında, korkmadan uyuyor.'],
      [N, 'Çaycı Kaan’ı görünce fısıldıyor: “Çay.” Bir bardak bırakıyor. Kimse içmiyor ama orada duruyor. İkram gibi.'],
      [N, 'Kadıköy’de simitçi Kaan’ı görünce aydınlanıyor. Kaan iki bozukluk daha uzatıyor. Mavi bereyi veriyorsun, kırmızının üstüne takıyor. İki bere, bir kafa. Moda dünyası henüz keşfetmedi.'],
      [N, 'Akşam Ece kapıda bekliyor. Kaan ayakkabılarını çıkarıp topukları aynı hizada diziyor.'],
      [N, 'Ece’nin elleri Kaan’ın omuzlarında. Doktor eli değil, abla eli. Bereleri çıkarıyor, saçını eliyle tarıyor.'],
      [N, 'Ece: “Sana inanmadım. Bir saniye. Özür dilerim.” Kaan: “Biliyorum. Ben de bir buçuk yıl sana inandım. Ödeştik.”'],
      [N, 'Kaan teyzenin mandalinasını soyup yarısını ablasına veriyor. Ece bir dilim atıyor, ekşi, yüzünü buruşturuyor. Kaan gülüyor.'],
      [N, 'Annen Kaan’ı görüp tek kelime etmeden mutfağa dönüyor. Bir dakika sonra elinde sıcak börekle geliyor. Kaan bütün dilimi yiyor.'],
      [N, 'Saniye Teyze Paşa’yla geliyor. Defterine “Döndü.” yazıyor. Kaan’a kurabiye uzatıyor: “Kazağın borcu ödendi. Gel, makineme eşlik et.”'],
      [N, 'Paşa doğruca Kaan’ın kucağına. Bu kedi kimsenin kucağına girmez. Saniye Teyze bunu deftere yazmak istiyor, gururuna yediremiyor.'],
      [N, 'Annen başını sallıyor. Bileti cumaydı ama yarın sabah, bir gün erken dönecek. “Baban yalnız kaldı.” Asıl sebep o değil. Seni burada bırakmayı öğreniyor.'],
      [N, 'Umut mercimekle, Ege poğaçayla kapıyı çalıyor ve kapıda karşılaşıyorlar. Umut tencereyi, Ege tepsiyi biraz kaldırıyor. Bir selamlaşma, bir ateşkes.'],
      [N, 'Masa dar, bir tabure, ama altı kişisiniz: sen, Ece, Kaan, annen, Umut, Ege. Annen herkese aynı anda yemek koyuyor. Artık herkesi tanıyor.'],
      [N, 'Gece dokuzda Ece’nin telefonu çalıyor. Annesi. Hoparlör kapalı ama Hülya Hanım’ın sesi bir mutfağı doldurmak için yapılmış.'],
      [N, 'Hülya Hanım’ın sesli mesajı: “Ece. Kaan beni aradı bugün. Senin yanındaymış. Bir aydır. Sen bana ‘Bende değil’ dedin. Ben yarın sabah Kadıköy’deyim. Otobüsteyim. Babana söylemedim. Hastanene geleceğim. Seni beyaz önlükle görmek istiyorum. Bir kere. Sonra konuşuruz.”', 'anneyi_ara'],
      [N, 'Hülya Hanım’ın sesli mesajı: “Ece. Videoyu gördüm. Kaan’ı. Bir barda. Senin yanında. Sen bana ‘Bende değil’ dedin. Ben yarın sabah Kadıköy’deyim. Otobüsteyim. Babana söylemedim. Hastanene geleceğim. Seni beyaz önlükle görmek istiyorum. Sonra konuşuruz.”', '!anneyi_ara'],
      [N, '“Hastanene geleceğim.” Ece’nin hastanesi yok. Fırını var, Cemal Abi’si var, Arka Oda’sı var. Annesinin görmek istediği önlük başkasının dolabında.'],
      [N, 'Annen Ece’ye bakıyor. Bir şey söylemiyor ama elini masanın üstünden uzatıp Ece’nin elinin yanına, dokunmadan, bir karış öteye koyuyor.'],
      [N, 'Ece telefonu kapatıyor. Yüzü bembeyaz: “Hastaneme. Beyaz önlükle.” Kaan tabağı, annen spatulayı bırakıyor. Herkes yine sana bakıyor.'],
      [N, 'Beyaz önlük, dekan dosyası, bir anne, bir yalan. Hepsi yarın sabah dokuzda aynı kapıda buluşacak.'],
      [N, 'Telefonunda Nevzat Bey’in öğleden sonraki son mesajı: “Sardunyalar balkonda kalacak. Ben de.” Gözlüğü bulmuş belli, harfler düzgün.', 'g7_nevzat_yakin'],
      [N, 'Nevzat Bey öğleden sonra bir daha yazmadı. Son mesajı yarım: “kızım bu”. Telefonu ters çevirip masaya koyuyorsun.', 'g7_nevzat_uzak'],
      ['anne', 'Ben de gidiyorum. Ama aklım burada kalacak. Bunu bil.'],
      [N, 'Bir plan lazım. Hem de hemen.']],
      ipucu: 'Bir annenin yarın sabahki gelişine hazırlanmak üç biçimde olur: gerçekle, bir oyunla ya da birinin önüne geçerek.',
      choices: [
        { t: '“Ece. Hastane yok. Önlük yok. Yarın ona gerçeği söyle.”', to: 'g8', set: 'gercek_plan', guven: { ece: +1 }, adim: 'e7_yan.plan' },
        { t: '“Selim’i ara. Bir gün. Bir önlük. Sonra gerçeği söylersin, kendi zamanında.”', to: 'g8', set: 'selim_plan', adim: 'e7_yan.plan' },
        { t: '“Onu ben karşılarım. İskelede. Sen hazırlan; ne söyleyeceksen.”', to: 'g8', set: 'karsila_plan', guven: { ece: +1, kaan: +1 }, adim: 'e7_yan.plan' }] },

    g8: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', mood: 'gece', on: ['ece', 'kaan'], lines: [
      [N, 'Ece telefonu masaya bırakıyor. Herkes ona bakıyor. Sonra sana. Bir plan lazım, hemen.'],
      [N, 'Plan kuruldu. Ya da kurulur gibi oldu. Kimse emin değil.'],
      ['ece', 'Gerçeği. Yarın. Önlüksüz. Bir buçuk yıl, sonra bir sabah. Tamam. Ben... tamam. Biri bana söyletsin. Sen söyletirsin. Yanımda dur.', 'gercek_plan'],
      [N, 'Ece Selim’i arıyor. Kısa, alçak sesle konuşuyor. Sonra gözlerini kapatıyor: “Tamam. Sabah dokuzda acilin kapısında. Önlüğünü getir.”', 'selim_plan'],
      [N, 'Ece: “Annemi sen mi karşılayacaksın?” Yorgun bir gülüş: “Annem seni sever. Herkesi sever. Beni de sever. Yanlış beni.”', 'karsila_plan'],
      [N, 'Ece tıp kitaplarını yatağına diziyor. Anatomi, fizyoloji, solmuş “Son bir sınav” post-it’i. Uzun uzun bakıyor.'],
      [N, 'Kaan eşikten: “Bunları yarın annem görecek mi?” Ece: “Bilmiyorum.” Bir buçuk yıl sonra ilk kez. Kaan gülümsüyor. Tanıdık kelime.'],
      [N, 'Gece on bir, ilan silinmiş. Ege: “İlan gitti. Profil gitti. Süper Ev Sahibi kayboldu. Ama bende her şey var. Her pikseli.”'],
      [N, 'On iki ekran görüntüsü, üç ayrı yerde. Leyla: “Silmesi iyi. Silmek bir şey bildiğini gösterir.”', 'ilan_kaydet'],
      [N, 'Şikâyet mi işe yaradı, Tolga mı korktu, bilmiyorsun. Ama Ege her şeyi kaydetmiş. Ses haritası olarak başlayan şey artık delil arşivi.', 'ilan_sikayet'],
      [N, 'Tolga’yı aradığın için silmiş olmalı, uyarılmıştı. Ama Ege her şeyi kaydetmişti. Bunu ilk gün söylemişti, Ege her şeyi kaydeder.', 'tolga_ara'],
      [N, 'Kaan ekran görüntülerinde dördüncüde duruyor, börekte ve zarfta: “Teyzenin böreği. Beni kurtaran börek.” Ece bir buçuk aydır en uzun gülüşüyle gülüyor.'],
      [N, 'Tolga’dan mesaj: “Bilgilendirme: kira uyuşmazlığı için arabuluculuk başvurusu yapılmıştır. 12 Aralık, saat 10.00. İyi geceler.”'],
      [N, 'Ece okuyor: “Arabulucu. Annem yarın geliyor, arabulucuya da o gelsin. O her şeyi çözer, bir kişi hariç.” Gülmeye çalışıyor, olmuyor.'],
      [N, 'Kaan: “Arabulucu ne?” Ece anlatıyor. Kaan: “Ben de gelebilir miyim? Ben gördüm onu. Kırmızı ip. Yüzük.” Ece saçını karıştırıyor.'],
      [N, '12 Aralık, bir hafta sonra: bir masa, bir arabulucu, iki taraf. Leyla’nın dediği gibi, hazırlıklı gelen kazanır.'],
      [N, 'Kaan kavanozu masaya döküyor: bin iki yüz on. Üç yığın. Ece’ye: “Reçel ve yoğurt.” Sana: “Kapüşonlunun kirası.” Kendine: “Bilet. Bursa’ya değil. Bir yere. Bilmiyorum.”'],
      [N, 'Ece yığını geri itiyor, Kaan yine itiyor. Sonunda yığın ortada kalıyor. Kimsenin değil, hepsinin.'],
      [N, 'Bu gece kimse uyumuyor. Ece yeşil hırkasıyla mutfakta. Bir buçuk yıldır her gece gittiği yere bu gece gitmiyor.'],
      [N, 'Bu uykusuz gecede senin de bir yerde olman lazım: mutfakta, bir duvarın dibinde ya da bir telefonun ucunda.'],
      [N, 'Kaan’ın yığını masanın ortasında, gece boyunca kimse dokunmadan duruyor. Bin iki yüz on lira. Bir çocuğun dürüstlüğünün fiyatı. Ucuz değil.'],
      [N, 'Mutfak mı, duvar mı, telefon mu? Bu gece kalbin nerede?']],
      ipucu: 'Bir gecenin nerede geçtiği, sabahın kimin yanında başlayacağını söyler.',
      choices: [
        { t: 'Mutfakta, Ece’nin yanında otur. Sabaha kadar.', to: 'g7gece', set: 'gece_ece', guven: { ece: +1 }, adim: 'e7_yan.gece' },
        { t: 'Duvara bir kez vur. Sonra bir kez daha. Umut’un cevabını bekle.', to: 'g7gece', set: 'gece_umut', guven: { umut: +1 }, adim: 'e7_yan.gece' },
        { t: 'Ege’yi ara. Proje için değil.', to: 'g7gece', set: 'gece_ege', guven: { ege: +1 }, adim: 'e7_yan.gece' }] },

    // Gece yarısı mutfakta Ece ile Kaan (uzun karşılıklı konuşma).
    g7gece: { set: 'ev', mood: 'gece', on: ['ece', 'kaan'], lines: [
      [N, 'Saat on iki. Mutfaktan kaşık sesi. Ece ile Kaan annenin son reçel kavanozunun başında, iki kaşık, bir kavanoz.'],
      ['kaan', 'Son kaşık benim. Ben çatıda kırk gün yaşadım.'],
      ['ece', 'Ben de kırk gün sana reçel taşıdım. Ödeştik dedik, kavanozda ödeşmedik.'],
      ['kaan', 'Taşıyan sendin ama yiyen bendim. Hak sahibi yiyen olur.'],
      ['ece', 'Bu hangi kanun?'],
      [N, 'Kaan kaşığı kavanoza daldırıyor. Ece kavanozu çekiyor. Kaşık havada kalıyor, reçel damlıyor.'],
      ['kaan', 'Çatı kanunu. Orada her şey yiyenin.'],
      ['ece', 'Burası çatı değil. Burası annemin kavanozu. Annem kavanozu yıkatır, biliyorsun.'],
      ['kaan', 'Biliyorum. Gece dörtte yıkardın. Ben duyardım. Musluk sesi çatıya kadar çıkıyor.'],
      [N, 'Ece bir an susuyor. Sonra kavanozu ikinizin ortasına itiyor. Yarı yarıya. Sana da bir kaşık uzatıyor.']],
      next: 'g9' },

    g9: { set: 'ev', mood: 'safak', son: true, on: ['ece', 'kaan'], lines: [
      [N, 'Gece ilerliyor. Kimse uyumuyor ama herkes susuyor.'],
      [N, 'Ege’den gece yarısı bir bildirim: yeni bir klasör. Adı “Kırk İki Basamak, bulundu.” İçinde tek bir ses dosyası, Kaan’ın vapurdaki şarkısı.', 'e7_ilan'],
      [N, 'Mutfakta çay ve Ece. Annesini, bayram sofralarını, “Bizim doktorumuz”u anlatıyor. Sabaha karşı başını masaya koyup uyuyakalıyor.', 'gece_ece'],
      [N, 'Bir tık atıyorsun. Öbür taraftan iki, sonra üç. Sonra yeni bir şey: hızlı dört tık. Mesaj: “Dört tık: buradayım. Yeni kelime. Sana.”', 'gece_umut'],
      [N, 'Ege ilk çalışta açıyor: “Proje mi?” “Hayır.” Ege uykulu gülüyor: “İyi. Ben de proje konuşmak istemiyordum.” Saat üçe kadar hiçbir şey hakkında konuşuyorsunuz.', 'gece_ege'],
      [N, 'Gece bitiyor. Şafak giriyor, sokak lambası sönüyor, bakkalın kepengi kalkıyor.'],
      [N, 'Annen valizini kapının önüne koymuş. Yedi buçuk. Ece hırkasını düzeltiyor. Kaan bağcıklarını bağlıyor, çözüyor, yine bağlıyor.'],
      [N, 'Kaan pencereden bakıyor. Karşıda bu sabah siyah araba yok. Kaan bunu iyiye yoruyor. Ece yormuyor.'],
      [N, 'Herkes bu sabah bir yere gidiyor. Annen İzmir’e, Ece hastaneye, sen iskeleye.'],
      [N, 'Ece’nin üstünde Selim’in kolları biraz uzun gelen beyaz önlüğü var. Ece aynaya bakmıyor. Kaan bakıyor, ama hiçbir şey söylemiyor.', 'selim_plan'],
      [N, 'Ece’nin üstünde kolları unlu yeşil hırka, bonesi cebinde. Fırından geldiği gibi. Annesinin karşısına böyle çıkacak ve ellerine bakıyor. Titremiyor.', 'gercek_plan'],
      [N, 'Sen montunu giymişsin, iskelede Hülya Hanım’ı karşılayacaksın. Ece annesinin fotoğrafını uzatıyor: “Tanıyasın diye.”', 'karsila_plan'],
      [N, 'Annen son kontrolü yapıyor: ocak iki kez, pencere, buzdolabı. Kapaktaki kâğıtlara bakıp kendi numarasını ekliyor.'],
      [N, 'Annen çantasını omzuna alıp bir an evin içine, salona, balkona, sardunyalara bakıyor. Ezberliyor.'],
      [N, 'Annen kapıda sana sarılıyor, iki vuruş: “Telefonum yanımda.” Ece’ye iki vuruş. Şaşıran Kaan’a da iki vuruş. Otuz dokuzuncu basamağa basmadan iniyor.'],
      [N, 'Annen gidince ev çok büyük geliyor. Mutfakta unuttuğu bir kavanoz: “Bunu ev arkadaşınla ye.” Ece buzdolabına koyuyor. Kendi rafına değil, tam ortaya.'],
      [N, 'Saat sekizde kapı çalıyor. Annen bir şey mi unuttu? Ece kapıya yürüyor, Kaan arkasında, sen koridorda.'],
      [N, 'Ece kapıyı açıyor. Karşısında şık, topuzlu, kocaman çantalı bir kadın. Gözleri Ece’ninkiler. Yanında valiz, elinde folyolu bir tepsi.'],
      [N, 'Arkasında merdiven boşluğu. Valiz tekerleği, topuk sesi. Aşağıda Saniye Teyze’nin kapısı aralanıyor.'],
      [N, 'Tepsi ve folyo. Ece sessizce, sadece dudaklarıyla: “Börek.” Her anne bir tepsiyle gelir. Doğa kanunu.'],
      [N, 'Hülya Hanım iskeleye değil, doğrudan kapıya gelmiş. Adres kefalet sözleşmesinde yazıyor. Kızının yüzüne, sonra arkasındaki oğluna bakıyor. Tepsi elinde titriyor.'],
      [N, 'Kaan ablasının arkasında. Hülya Hanım bir adım atıyor. Bütün bina nefesini tutuyor.'],
      [N, 'Bu evde bir anne gitti, bir anne geldi. Arada bir gece bile geçmedi.']],
      gelecek: 'Hülya Hanım tepsiyi bırakmıyor. Kızına bakıyor, oğluna bakıyor, sonra sana. Ve sorduğu ilk soru ne Kaan’la ne Ece’yle ilgili: “Siz kimsiniz? Bu evin kirası kaç?”' }
  }
};
