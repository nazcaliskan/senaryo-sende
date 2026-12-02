import { N } from '../_ortak.js';

// Ev Arkadaşı · Bölüm 3: "Kombi Bakımı"
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// Tolga, Nevzat Bey ve kombici evde. Duvar_1'deki ses Tolga'nın sesi. Banyodaki ıslak makosen izi. Yeni kira: 38.000 TL.
// Tolga Ece'ye "doktor hanım" der. Ece'yle para kavgası. İskelede Umut ya da Ege'yle ses kaydı; kalabalıkta gri fakülte
// kapüşonlunu giymiş bir genç. Gece Ece kayıp; Gece Fırını'nda Cemal Abi. Çatı arası kapısının ardında Ece'nin ve bir gencin sesi.
// Bölüm, sabaha karşı Ece'den gelen mesajla biter.
//
// Mekânlar: ev (ev içi), apartman (merdiven, çatı kapısı), iskele (Kadıköy iskelesi, akşamüstü), sokak (Yeldeğirmeni, gece).
// Önceki bölümlerden okunan bayraklar: kayit_iste, ece_haber, nevzat_ara, kamera, sac_teli, cati_bak, saniye_defter, sardunya,
//   yazili, anahtar_sor, ayva_paylas, kapusonlu_sor, umut_cay, ege_merdiven, tanistir, umut_yuru, ege_kapat, proje_ev, ege_kurtar.
// Bu bölümün bayrakları:
//   tolga_yuzles / tolga_izle / kapi_hakki     kapıdaki Tolga'ya karşı
//   iz_foto / nevzat_sardunya / tolga_takip    kombi bakımı sırasında (iz_foto: delil makosen)
//   pazarlik / yasa / sus_kabul                38.000 TL'lik yeni kira
//   birlikte / ayri / dogru_iste               Ece'yle para kavgası
//   iskele_umut / iskele_ege / iskele_ucu      beşte iskelede kiminle
//   paylas / aile_ac / flort                   iskelede açılan konu
//   kovala / foto_cek / birak                  kapüşonlu genç (kovala ve foto_cek: delil kapusonlu)
//   firin_durust / firin_kuzen / firin_not     Gece Fırını'nda Cemal Abi'ye
//   cati_cal / cati_dinle / cati_not           çatı arası kapısında
// Deliller: makosen, kapusonlu.

export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum3 = {
  start: 'c0',
  nodes: {
    c0: { set: 'ev', mood: G, bolum: 'Bölüm 3 · Kombi Bakımı', on: ['nevzat', 'tolga'], lines: [
      [N, 'Kapı saat onu iki geçe çalıyor. Açıyorsun. Nevzat Bey’in arkasında duran adam “Günaydın” diyor ve sen o sesi daha önce duydun. Duvarın öbür tarafından.'],
      [N, 'Takım elbise, lacivert. Kravat yok, gömleğin ilk düğmesi açık. Saçları jöleli, geriye taranmış. Ayağında kahverengi makosenler, parlak, çorapsız. Ağzında bir sakız; çiğniyor, durmadan.'],
      [N, 'Nane sakızı. Ve o parfüm. Deri ve biber. Koku eşikten içeri, senden önce giriyor. Nevzat Bey’in simit ve naftalin kokusunu bir anda yutuyor.'],
      ['tolga', 'Tolga Ersoy. Nevzat amcamın yeğeni, aynı zamanda gayrimenkul danışmanı. Kombi bakımı, yıllık. Mevzuat gereği. Şükrü Usta arkadan geliyor, merdivende soluklanıyor.'],
      [N, 'Elini uzatıyor. Avucu kuru ve serin. Sıkarken yüzüğü parmağına batıyor. Kocaman, gümüş bir yüzük; üstünde bir anahtar kabartması.'],
      [N, 'Tolga’nın arkasında, merdivenin başında, Saniye Teyze’nin kapısı aralık. Bir göz. Bir gözlük camı. Kapı aralığı Tolga’yı izliyor. Paşa’nın kuyruğu kapının altından dışarı uzanıyor.'],
      [N, 'Kaydı telefonunda yüz kez dinledin. Umut’un gönderdiği dosya, “Duvar_1.” Her kelimesini ezbere biliyorsun. “Perdeler eski, atarız.” Şimdi aynı ses karşında, “Günaydın” diyor.', 'kayit_iste'],
      [N, 'Ece gece telefonda “Biliyorum kim olduğunu. Galiba” demişti. Ece şimdi odasında uyuyor. Kapısının kolunda havlu yok bu sabah. Kapı kilitli. Bir kez değil, iki kez.', 'ece_haber'],
      [N, 'Dün gece Nevzat Bey’i aradın. Nevzat Bey sana bakmıyor şimdi. Gözleri kapı pervazında, sanki pervazı ilk kez görüyormuş gibi. “Tolga mı?” demişti telefonda. Tolga.', 'nevzat_ara'],
      [N, 'Kitaplıktaki eski telefonu dün gece şarja taktın, sabah yeniden kayda aldın. Kamerası koridora bakıyor. Şu anda kapıyı, seni ve Tolga’yı görüyor. Pil yüzde doksan bir.', 'kamera'],
      [N, 'Kapının üstüne bu sabah yeni bir saç teli koymuştun. Kapı açılınca düştü; görmedin bile. Bu sefer kapıyı sen açtın. Saç teli kimin geldiğini değil, senin ne kadar korktuğunu ölçüyor artık.', 'sac_teli'],
      [N, 'Nevzat Bey bir adım öne çıkıyor. Elinde yine kâğıt bir torba. Simit. “Kusura bakma evladım” diyor, “haber vermeden. Tolga ‘mesaj attım’ dedi. Attı mı?”'],
      ['tolga', 'Attım amca. Dün akşam. Gördüler. Değil mi? Evde olmanız şart değil demiştim ama olmanız da güzel. Böyle daha şeffaf.'],
      [N, '“Şeffaf.” Bunu söylerken gözleri seni geçip salona gidiyor. Perdelere. Sonra balkona, sardunyalara. Sonra tavana. Tavanın yüksekliğini ölçüyor; dudakları bir rakam söylüyor gibi kıpırdıyor.'],
      [N, 'Bir ayağını eşiğin üstüne koyuyor. Makosenin burnu senin paspasının üstünde. İçeri girmek için senin bir adım çekilmeni bekliyor. Bekleyen biri gibi değil; geçecek biri gibi bekliyor.'],
      [N, 'Merdivenden ağır adımlar ve bir alet çantasının tangırtısı yükseliyor. Şükrü Usta. Nevzat Bey simit torbasını iki elinin arasında sıkıyor. Karar senin. Kapı senin elinde.']],
      ipucu: 'Bir sesi tanıdığını söylemek bir silahı erken çekmektir; susmak onu saklamak. Kapının hakkını savunmak ise bir sınır çizer.',
      choices: [
        { t: '“Bu sesi tanıyorum. Salı sabahı on biri on iki geçe evimdeydiniz.”', to: 'c1', set: 'tolga_yuzles', guven: { nevzat: -1 } },
        { t: 'Kenara çekil, gülümse. İzle.', to: 'c1', set: 'tolga_izle' },
        { t: '“Kiracının evine haber vermeden girilmez. Sizin sözünüz, Nevzat Bey bana söyledi.”', to: 'c1', set: 'kapi_hakki', guven: { nevzat: +1 } }] },

    c1: { set: 'ev', mood: G, on: ['nevzat', 'tolga'], lines: [
      [N, 'Tolga’nın çenesi bir an duruyor. Sakız bir yanağında kalıyor. Sonra yeniden çiğnemeye başlıyor. “Salı mı?” diyor. “Salı ben Ataşehir’deydim. Üç tapu, iki sözleşme. Takvimim açık, bakabilirsiniz.”', 'tolga_yuzles'],
      [N, 'Nevzat Bey sana bakıyor, sonra yeğenine. Bir şey soracak gibi oluyor. Tolga amcasının omzuna bir el koyuyor. “Gençler” diyor. “Her şeyi kaydediyorlar. Her şeyden şüpheleniyorlar.” Nevzat Bey bakışını yere indiriyor.', 'tolga_yuzles'],
      [N, 'Kenara çekiliyorsun. Tolga içeri giriyor; ilk iş olarak salona yürüyor, kombiye değil. Telefonunu çıkarıyor. Tavanı çekiyor. Perdeleri. Balkonu. “Sigorta için” diyor, sormadığın halde.', 'tolga_izle'],
      [N, 'Tolga duruyor. Amcasına bakıyor. Nevzat Bey bıyığını düzeltiyor. “Evladım haklı” diyor, alçak sesle. “Ben öyle dedim. Kiracının evine girilmez. Sen öyle dedin.” Tolga sakızını yutuyor gibi oluyor.', 'kapi_hakki'],
      ['tolga', 'Elbette. Haklısınız. Ben de onu diyorum. O yüzden mesaj attım. Bakın, kapıda bekliyorum. Usta girsin, ben girmem. Ben şeffaflığa inanırım.', 'kapi_hakki'],
      [N, 'Ama Şükrü Usta içeri girer girmez Tolga da arkasından süzülüyor; “Ustaya bir şey göstereceğim” diyerek. Bir sınırı çiziyorsun ve o, sınırın üstünden kibarca atlıyor.', 'kapi_hakki'],
      [N, 'Şükrü Usta kısa, geniş, bıyıklı bir adam. Kombinin kapağını açıyor, içine bir el feneri tutuyor, “Vay vay vay” diyor. Kombinin içinde vay vay vay diyecek ne var, bilmiyorsun.'],
      [N, 'Kombi banyoda. Banyonun zemini ıslak; Ece sabah altıda yıkanmış, zemini silmemiş. Fayansların üstünde bir su tabakası. Şükrü Usta’nın lastik terlikleri ses çıkarıyor. Tolga’nın makosenleri de.'],
      [N, 'Tolga banyonun kapısında duruyor, sonra içeri bir adım atıyor; küveti çekiyor, ayaklı eski küveti. “Bu nostaljik” diyor. “İnsanlar nostaljiye para verir.” Kime söylüyor bunu?'],
      [N, 'Banyodan çıkıyor. Islak fayansın üstünde, kapının hemen önünde, bir iz kalıyor. Bir ayakkabı izi. Uzun, ince, burnu sivri. Topuğunda küçük bir çentik var; tabanın bir köşesi kesik gibi.'],
      [N, 'Bu izi bir yerden tanıyor musun? Hayır. Ama biliyorsun ki ilk kez görmüyorsun. Gardırobunun önündeki tozda bir iz vardı. Bakmamıştın. Şimdi bakıyorsun.'],
      [N, 'Tolga telefonunu çıkarıyor, banyonun kapısından içeriyi çekiyor. Ayaklı küveti. Eski muslukları. Pencereden giren ışığı. Bir kare daha. Bir kare daha. Deklanşörün sesi. Duvar_1’deki ses. Bir, iki, beş.'],
      [N, 'Nevzat Bey salonda, balkon kapısının önünde. Sardunyalara bakıyor. Elinde simit torbası. Bir sardunyanın sarı yaprağını görüyor, eğiliyor, koparıyor, avucunda tutuyor.'],
      [N, 'Sardunyaların toprağı nemli. Sabah suladın. Nevzat Bey toprağa parmağını değdiriyor ve bir an gözlerini kapatıyor. Melahat sabah sulardı. Sen de sabah suladın.', 'sardunya'],
      [N, 'Sardunyaların toprağı kupkuru. Nevzat Bey parmağını toprağa değdiriyor, sonra parmağını yeleğine siliyor. Bir şey söylemiyor. Söylememesi her şeyi söylüyor.', '!sardunya'],
      [N, 'Tolga koridorda. Senin kapının önünden geçiyor, Ece’nin kapısının önünde duruyor. Elini kapının koluna koyuyor. Indiriyor. Kapı kilitli. Bir kez daha deniyor. Yavaşça.'],
      [N, 'Üç şey aynı anda oluyor: banyonun önünde iz kuruyor, salonda Nevzat Bey sarı yaprağı avucunda tutuyor, koridorda Tolga Ece’nin kapı kolunu bırakmıyor. Nereye gideceksin?']],
      ipucu: 'Bir iz birkaç dakika içinde kurur. Yaşlı bir adamın avucundaki yaprak da bir şeyin başlangıcı olabilir. Bir kapı kolu ise sorulmayı bekliyor.',
      choices: [
        { t: 'Telefonu çıkar, ıslak izi fotoğrafla. Kurumadan.', to: 'c2', set: 'iz_foto', delil: 'makosen', toast: 'Fotoğraf çekildi. Topuktaki çentik net.' },
        { t: 'Nevzat Bey’in yanına git: “Melahat Hanım sabah mı sulardı, akşam mı?”', to: 'c2', set: 'nevzat_sardunya', guven: { nevzat: +1 } },
        { t: 'Koridora yürü: “O kapı Ece’nin. Kilitli. Neden açmaya çalışıyorsunuz?”', to: 'c2', set: 'tolga_takip', guven: { ece: +1 } }] },

    c2: { set: 'ev', mood: G, on: ['nevzat', 'tolga', 'ece'], lines: [
      [N, 'Telefonunu eğiyorsun, ıslak fayansa doğru. Flaş yok; ışık yeterli. İz net çıkıyor. Topuktaki çentik, burnun sivriliği, tabanın ortasındaki küçük bir marka yazısı. Ters. Okuyamıyorsun ama orada.', 'iz_foto'],
      [N, 'Fotoğrafı çektiğin anda Şükrü Usta banyodan çıkıyor, lastik terliğiyle izin üstüne basıyor. İz siliniyor. Ama telefonunda duruyor artık.', 'iz_foto'],
      ['nevzat', 'Sabah. Hep sabah. Kahvesini içerken. Fincanı korkuluğa koyardı, bir eliyle suyu dökerdi. Ben ona “Fincanı düşüreceksin” derdim. Otuz bir yılda bir kez bile düşürmedi.', 'nevzat_sardunya'],
      [N, 'Nevzat Bey sarı yaprağı cebine koyuyor. Yeleğinin cebine. Sonra sana dönüp, ilk kez doğrudan gözlerine bakarak: “Sen iyi bir çocuksun” diyor. Çocuk diyor. Kızmıyorsun.', 'nevzat_sardunya'],
      [N, 'Tolga elini kapı kolundan çekiyor. Gülümsüyor. “Kontrol” diyor. “Eski kilitler bazen sıkışır. Yangın falan olsa, kapı açılmazsa? Mevzuat.” Kelimeyi bir kalkan gibi tutuyor.', 'tolga_takip'],
      [N, 'Kapının arkasından bir kıpırtı. Yatak gıcırdıyor. Ece uyanmış. Senin sesin uyandırdı onu. Ya da kapı kolunun sesi. Bir ses daha: bir kilit, bir kez dönüyor.', 'tolga_takip'],
      [N, 'Şükrü Usta salona gelip “Kombi yaşlı ama ölmez” diyor. “Ben gibi.” Kimse gülmüyor. O kendi kendine gülüyor ve çantasını topluyor. Tolga cebinden bir zarf çıkarıyor.'],
      [N, 'Beyaz, kalın bir zarf. Üstünde senin ve Ece’nin adları, bilgisayarla yazılmış. Zarfı sana uzatıyor. Nevzat Bey zarfa bakmıyor; balkona bakıyor.'],
      ['tolga', 'Sözleşme yıl sonunda bitiyor. Yeni dönem için bedel güncellemesi. Piyasa koşulları. Kadıköy, biliyorsunuz. Bu evin günlüğü... yani aylığı, bu bölgede, bu metrekarede, otuz sekiz bin.'],
      [N, 'Otuz sekiz bin. Şimdi on sekiz. İkiye bölünce dokuz. İkiye bölünce on dokuz. Kafede ayda kaç saat çalışıyorsun? Kafanda rakamlar dönüyor ve hiçbiri yere inmiyor.'],
      [N, 'Nevzat Bey zarfı hâlâ görmemiş gibi yapıyor. Balkona bakıyor. Sonra dayanamıyor, sesini alçaltarak Tolga’ya dönüyor: “Otuz sekiz çok değil mi oğlum? Melahat’in evi bu. Melahat bunu duysa...”'],
      [N, 'Tolga amcasının koluna giriyor. “Amca” diyor, sesi yumuşak ve sabırlı, bir çocuğa konuşur gibi. “Yengem de isterdi ki sen rahat edesin. Kozyatağı’ndaki kızına yük olmayasın. Değil mi?” Nevzat Bey susuyor.'],
      [N, 'Ece’nin kapısı açılıyor. Ece eşikte duruyor. Saçları dağınık, gözleri kırmızı, üstünde siyah bir tişört. Tişörtün önünde unlu bir avuç izi. Tolga onu görünce gülümsüyor. Geniş, fazla geniş.'],
      ['tolga', 'Aa, doktor hanım! Uyandırdık mı? Kusura bakmayın. Nöbetten mi geldiniz? Annenizin kefaletini hatırlıyorum, “Kızım intern, kirası aksamaz” demişti. Haklı çıktı.'],
      [N, 'Doktor hanım. Odadaki bütün hava bir anda bir yere çekiliyor. Ece’nin eli kapı kasasına gidiyor. Tutunuyor. Yüzü beyaz değil; yüzü hiçbir şey. Bir maske gibi düz.'],
      [N, 'Kayıp kart hattı. Çağrı merkezi. Gece vardiyası. Ece’nin gözleri sana kayıyor, bir saniyeliğine. O bir saniyede bir rica var. Sus diyor o bakış. Ne olur sus.'],
      ['ece', 'Evet. Nöbet. Yorgunum. Otuz sekiz bin mi? Duydum. Sonra konuşuruz. Lütfen. Şimdi değil.'],
      [N, 'Tolga zarfı sallıyor, havada, hâlâ senin elinde değil. Nevzat Bey öksürüyor. Rakam havada asılı. Bir şey söylemen gerek. Ece’nin adına değil. Kendi adına.']],
      ipucu: 'Pazarlık bir kapıyı aralık tutar, yasa onu kilitler. Susmak ise bir zarfı cebine koymaktır; sonra çıkarması zor olur.',
      choices: [
        { t: '“Otuz sekiz değil. Yirmi iki diyelim, konuşalım.”', to: 'c3', set: 'pazarlik' },
        { t: '“Kira artışı TÜFE’yle sınırlı. Bunu yazılı isteriz.”', to: 'c3', set: 'yasa', guven: { nevzat: -1 }, toast: 'Tolga’nın sakızı durdu.' },
        { t: 'Zarfı al. Hiçbir şey söyleme.', to: 'c3', set: 'sus_kabul', guven: { ece: +1 } }] },

    c3: { set: 'apartman', on: ['ece', 'tolga'], lines: [
      ['tolga', 'Yirmi iki. Güzel rakam. Ama piyasa öyle konuşmuyor. Ben konuşmuyorum, piyasa konuşuyor. Otuz iki diyelim. Size özel. Amcamın hatırına.', 'pazarlik'],
      [N, 'Otuz sekizden otuz ikiye. Bir cümlede altı bin. Demek ki rakam hiç gerçek değildi. Demek ki ne söylersen söyle, bir rakam daha var. Nevzat Bey bunu duyuyor ve bıyığı titriyor.', 'pazarlik'],
      ['tolga', 'TÜFE. Tabii. Yasayı bilen kiracı. Ne güzel. Ben de bilirim. İhtiyaç nedeniyle tahliye de yasada var. Amcamın yeğeni evlenecek mesela. Yasada her şey var.', 'yasa'],
      [N, 'Nevzat Bey başını kaldırıyor. “Yeğenim kim, evlenen?” diye soruyor. Tolga gülüyor. “Örnek amca. Örnek.” Ama yüzü örnek bir yüz değil.', 'yasa'],
      [N, 'Zarfı alıyorsun. Ağır değil ama elinde ağır. Tolga memnun. “İşte böyle” diyor. “Kibar insanlar.” Ece sana bakıyor. Bakışı bir teşekkür mü, bir özür mü, ayıramıyorsun.', 'sus_kabul'],
      [N, 'Merdiven. Tolga önden iniyor, Nevzat Bey arkadan. Bastonu her basamakta üç kez. Sen kapının önünde, Ece arkanda. İkinci katta Saniye Teyze’nin kapısı açılıyor.'],
      ['saniye', 'Tolga. Selamın yok mu? Camımı iki kez kırdın, bir selamı çok mu görüyorsun bana?'],
      ['tolga', 'Saniye Teyze! Maşallah, hâlâ dimdik. Sizin daireye de bakarız bir gün. Bu binada değer var. Sizin daire mesela, avlu tarafı, sessiz. Turistler sessizliği sever.'],
      [N, 'Saniye Teyze kapıyı kapatmıyor. Paşa ayaklarının dibinde, kuyruğu kabarmış. Teyze defterini çıkarıp bir şey yazıyor; Tolga’nın gözünün önünde, yavaşça, büyük harflerle.'],
      [N, 'Bir kat aşağıda, Tolga’nın telefonu çalıyor. Açıyor. Sesi merdiven boşluğunda yankılanıyor; bu bina her sesi yukarı taşır. “Amca imzalar. Merak etme. Yıl sonuna kadar boşalır. Fotoğraflar hazır.”'],
      [N, 'Fotoğraflar hazır. Kapı aşağıda kapanıyor. Merdiven ışığı sönüyor. Karanlıkta Ece’nin nefesini duyuyorsun. Kısa, sık.'],
      ['ece', 'Otuz sekiz. Ya da otuz iki. Fark etmez. Ben bu ayki dokuzu zor buldum. Ben... giderim. Başka bir ev bulurum. Sen kalabilirsin. Senin annen var, yardım eder.'],
      [N, 'Ece’nin sesi düz. Kararını vermiş gibi. Ama elleri titriyor; tişörtünün ucunu bükerek tutuyor. Unlu avuç izi buruşuyor.'],
      ['ece', 'Ve evet. Doktor hanım. Annem öyle biliyor. Kefil o. Tolga da öyle biliyor. Sen de... Sen ne biliyorsun bilmiyorum. Ama bir şey biliyorsun. Gözünden anlıyorum.'],
      [N, 'Ece’nin arkasında, açık kalmış kapıdan içerisi görünüyor. Bir buçuk yıldır kimsenin görmediği oda. Bir yatak, düzgün. Bir masa, üstünde kalın, kenarları yıpranmış kitaplar. Anatomi. Fizyoloji. Farmakoloji.'],
      [N, 'Kitapların üstünde toz var. İnce bir tabaka. Uzun süredir açılmamış. En üstteki kitabın sırtına bir post-it yapıştırılmış, rengi solmuş: “Son bir sınav.”'],
      [N, 'Ece bakışını görüyor. Arkasına uzanıp kapıyı kapatıyor. Yavaşça. Kimse kimseyi utandırmadan.'],
      [N, 'Merdiven ışığının düğmesine basıyorsun. Işık yanıyor. Ece gözlerini kısıyor. Ağladı mı? Hayır. Ağlamamak için çok çalışmış birinin yüzü bu.'],
      [N, 'Otuz saniye. Işık otuz saniye yanar. Saniye Teyze öyle demişti. Otuz saniye içinde bir şey söylemelisin ve o şey bu evin geri kalanını belirleyecek.']],
      ipucu: 'Birlikte direnmek iki kişiyi tek bir kapıya kilitler. Ayrı durmak kapıları açık bırakır. Doğruyu istemek ise önce bir bedel ister.',
      choices: [
        { t: '“Kimse gitmiyor. Birlikte direneceğiz.”', to: 'c4', set: 'birlikte', guven: { ece: +1 }, toast: 'Işık söndü. Ece karanlıkta “Tamam” dedi.' },
        { t: '“Haklısın, bu senin sorunun. Ben kendi payımı düşüneceğim.”', to: 'c4', set: 'ayri', guven: { ece: -1 } },
        { t: '“Önce bana doğruyu söyle. Gece nerede çalışıyorsun?”', to: 'c4', set: 'dogru_iste' }] },

    c4: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', on: ['ece'], lines: [
      [N, 'Işık sönüyor. Karanlıkta Ece’nin eli senin koluna dokunuyor. Bir saniye. Sonra çekiliyor. “Birlikte” diyor, sanki kelimeyi ilk kez duyuyormuş gibi. “Tamam. Bir deneyelim.”', 'birlikte'],
      [N, 'Ece başını sallıyor. “Doğru” diyor. “Herkes kendi payını düşünür.” Kapısına yürüyor. Kilit. İki kez. Bu sefer kilidin sesi daha yüksek.', 'ayri'],
      [N, 'Ece sana uzun uzun bakıyor. Işık sönüyor. Karanlıkta cevabı geliyor: “Söyleyeceğim. Ama bugün değil. Bugün bir şey daha kaldıramam.” Kapısı kapanıyor. Kilit. Bir kez.', 'dogru_iste'],
      [N, 'Öğle. Zarf mutfak masasının üstünde. Açmadın. Açmasan da içinde ne yazdığını biliyorsun. Zarfın üstünde Ece’nin adı ve senin adın, yan yana, bilgisayar harfleriyle.'],
      [N, 'Kira sözleşmesini çıkarıyorsun. İlk gün imzaladın, okumadan. Şimdi okuyorsun. Madde 4: “Kiracı, kiralananı kısmen ya da tamamen başkasına kullandıramaz.” Madde 9: “Kefil: Hülya Demir. Annesi.”'],
      [N, 'Ece’nin adının altında bir kefil. Hülya Demir. Bir telefon numarası, Bursa kodlu. Bir adres. Ve bir not, el yazısıyla, sözleşmenin kenarına: “Kızım tıp fakültesi 6. sınıf, intern doktor.”'],
      [N, 'Tolga’nın “Yazılı isteriz” sözüne cevabı hazırmış zaten. Kâğıt Nevzat Bey’in dili, demiştin. Tolga da bu dili konuşuyor; senden daha iyi.', 'yazili'],
      [N, 'Anahtarlar. Nevzat Bey’in anahtarlığındaki kırmızı iplikli anahtar aklına geliyor. “Başka kimse yok. Olmaması lazım.” Tolga bu sabah anahtarlığa hiç bakmadı. Bakmasına gerek yoktu belki.', 'anahtar_sor'],
      [N, 'Zarfı açıyorsun sonunda. İçinde tek sayfa. Antetli. Bir anahtar, bir ev, bir yukarı ok. “Sayın kiracılar, 1 Ocak itibarıyla aylık kira bedeli 38.000 TL olarak güncellenecektir. Kabul etmemeniz halinde...” Sonrasını okumuyorsun.'],
      [N, 'Sayfanın arkası boş değil. Arkasında, kurşun kalemle, aceleyle yazılmış bir şey var. Bir not, Tolga’nın kendine yazdığı: “6 numara, fotolar tamam. 5 numara? Duvar sorunu.” Duvar sorunu. Umut’un duvarı.'],
      [N, 'Telefonun titriyor. Umut: “Bugün beşte iskelede vapur düdüğü kaydı yapacağım. Akşamüstü düdükleri başka olur. Gelmek ister misin? Ekipman taşımaya yardım. Yani... gel.”'],
      [N, 'Bir dakika sonra telefon yine titriyor. Ege: “Ortak! Proje için iskele sesleri lazım! Beşte Kadıköy iskelesinde misin? Simit benden. Ciddi ol, bu bir ders.”'],
      [N, 'İkisi de beşte. İkisi de iskelede. İkisi de aynı düdüğü kaydetmek istiyor. Telefonunu masaya koyuyorsun. Ekranda iki mesaj, alt alta, ikisi de cevap bekliyor.'],
      [N, 'Umut’a çay uzatmıştın, balkonların arasındaki boşluktan. O bardağı hâlâ geri vermedi. Balkonunun korkuluğunda duruyor; içine bir dal nane koymuş.', 'umut_cay'],
      [N, 'Ege’yle merdiveni kaydetmek için sözleşmiştiniz. Kırk iki basamak. Ege dün akşam kırk iki basamağı çizdiği bir resim gönderdi; her basamakta bir nota.', 'ege_merdiven'],
      [N, 'Kafede ikisini tanıştırmıştın. Şimdi bir projede aynı düdüğü kaydetmek istiyorlar. Tesadüf mü? Kadıköy’de tesadüf yok, derler. Herkes herkesi bir şekilde bulur.', 'tanistir'],
      [N, 'Telefon bir kez daha titriyor. Bu kez annen. Sesli mesaj değil, yazılı; annen yazmayı sevmez, yazıyorsa ciddidir. “Teyzen dedi ki Kadıköy’de kiralar ikiye katlanmış. Doğru mu? Sana ne kadar dediler?”'],
      [N, 'Annen nereden biliyor? Annen her şeyi bilir. Teyzenin komşusunun oğlu emlakçıymış. Bütün Türkiye bir apartman, bütün emlakçılar aynı merdivende. Cevap yazmıyorsun. Annen üç nokta bekliyor. Üç nokta yok.'],
      [N, 'Bir mesaj daha geliyor: “Babana söylemedim. Ama gelirsen evin hazır. Odanı boyattık. Mavi.” Odanı boyatmışlar. Sen gitmeden önce. Bir oda, bir ihtimal için hazır bekliyor.'],
      [N, 'Zarf masada. Telefon masada. Ece’nin kapısı kapalı. Duvarın öbür tarafında Umut bir şey düşürüyor; bir kablo makarası olmalı, yuvarlanıyor. Beşe üç saat var.']],
      ipucu: 'Bir akşamüstü iki kişiye birden verilemez. Ya da verilir ve o akşam üç kişinin akşamı olur.',
      choices: [
        { t: 'Umut’a yaz: “Geliyorum. Ekipmanı ben taşırım.”', to: 'c5', set: 'iskele_umut', guven: { umut: +1 } },
        { t: 'Ege’ye yaz: “Geliyorum. Simit iki tane olsun.”', to: 'c5', set: 'iskele_ege', guven: { ege: +1 } },
        { t: 'İkisine de yaz: “Beşte iskelede. Hep birlikte kaydederiz.”', to: 'c5', set: 'iskele_ucu', toast: 'İki mesaj da okundu. İki cevap da gelmedi.' }] },

    c5: { set: 'iskele', mood: G, on: ['umut?iskele_umut', 'ege?iskele_ege', 'umut?iskele_ucu', 'ege?iskele_ucu'], lines: [
      [N, 'Kadıköy iskelesi, akşamüstü beş. Güneş Haydarpaşa’nın arkasına iniyor. Su turuncu, sonra pembe. Vapurlar yanaşıyor, kalkıyor; her biri bir düdük, her düdük başka bir ton.'],
      [N, 'Martılar simitçinin tezgâhının üstünde dönüyor. Bir turist simidini havaya kaldırıyor, bir martı alıyor. Turist ağlamaya başlıyor. Simitçi ona bedava bir simit uzatıyor. Kadıköy böyle bir yer.'],
      [N, 'Umut iskelenin ucunda, bir tripod kurmuş. Mikrofonu suya doğru. Üstünde tüylü bir rüzgârlık. Seni görünce kulaklığını boynuna indiriyor. Bir kutu uzatıyor; ağır. “Kablolar” diyor. “Kalbimin bir parçası.”', 'iskele_umut'],
      [N, 'Ege simitçinin önünde, iki simitle. Birini sana uzatıyor, öbürünü martılara karşı koruyor. Elinde kayıt cihazı değil, bir telefon. “Telefon da kaydeder” diyor. “Profesyoneller abartıyor.”', 'iskele_ege'],
      [N, 'İkisi de orada. İskelenin iki ucunda. Umut tripodunun başında, Ege simitçinin önünde. İkisi de seni görüyor. İkisi de el sallıyor. Sonra birbirlerini görüyorlar. Eller aynı anda iniyor.', 'iskele_ucu'],
      [N, 'Ege Umut’un tripoduna yürüyor. Simitlerden birini Umut’a uzatıyor. Umut alıyor. “Teşekkürler” diyor. “Rüzgârlığıma kırıntı dökme.” Ege kırıntıyı rüzgârlığa döküyor. Kaza gibi. Değil.', 'iskele_ucu'],
      [N, 'Karaköy vapuru yanaşıyor. Düdük. Uzun, kalın, karnında titreyen bir ses. Herkes susuyor. Kayıt ışığı kırmızı yanıyor. Düdük bitince bir saniye daha sessizlik; sonra martılar, sonra insanlar.'],
      ['umut', 'Bu düdük re bemol. Karaköy vapuru hep re bemol. Beşiktaş’ınki daha tiz. Eminönü’nünki biraz bozuk, bir kere söyledim kaptana, gücendi.', 'iskele_umut'],
      [N, 'Umut kulaklığın bir tekini sana uzatıyor. Öbürü onun kulağında. Kablo kısa; iki kafa birbirine yaklaşmak zorunda. Kulaklıkta deniz. Kaydedilmiş deniz, gerçek denizden daha yakın.', 'iskele_umut'],
      ['ege', 'Bu düdük lacivert. Sonra bir şerit turuncu. Sonuna doğru biraz mor. Ben bunu çizeceğim. Hocaya da derim: hocam, bu mor, kanıtı yok.', 'iskele_ege'],
      [N, 'Ege defterini açmış, düdüğü çiziyor. Kalın bir lacivert çizgi, ucunda kıvrılan bir turuncu. Sonra çizginin altına iki küçük insan çiziyor. Biri simit tutuyor. Biri tutmuyor.', 'iskele_ege'],
      [N, 'Umut ve Ege düdük hakkında tartışıyor. Biri re bemol diyor, biri lacivert. İkisi de haklı. İkisi de sana dönüp onay bekliyor. Sen simidini yiyorsun. Martı simidini istiyor.', 'iskele_ucu'],
      [N, 'Ege ve Umut bir noktada aynı şeyi fark ediyor: bir balıkçı kayığının motoru, vapurun düdüğüyle aynı anda çalışıyor. İki ses üst üste. Umut “Bu bir felaket” diyor, Ege “Bu bir şaheser.” Aynı anda.', 'iskele_ucu'],
      [N, 'Umut sana kendi kulaklığını takıyor, iki eliyle, dikkatle; sanki kulaklık bir taçmış. Bir şey dinlemiyorsun. O da bir şey çalmıyor. İkiniz de yalnızca bekliyorsunuz.', 'iskele_umut'],
      [N, 'Ege simidinin susamlarını tek tek toplayıp martılara atıyor. “Pazarlık” diyor. “Susamı veriyorum, simidi istemiyorlar. Martılarla anlaşılır. İnsanlarla anlaşmak zor.”', 'iskele_ege'],
      [N, 'Bir süre konuşmadan oturuyorsunuz. İskelenin tahtaları altınızda hafifçe sallanıyor. Su tahtaların arasından görünüyor; yeşil, sonra siyah. Bir vapur daha yanaşıyor.'],
      [N, 'Yanındaki kişi sana dönüyor. “Hep çok dikkatlisin” diyor. “Her şeyi sayıyorsun. Basamakları, kavanozları, kilitleri. Ne oluyor o evde? Ya da sende?”'],
      [N, 'Soru basit. Cevabı değil. Kayıt ışığı hâlâ kırmızı. Bir martı tripodun üstüne konuyor ve kimse onu kovmuyor.']],
      ipucu: 'İskelede açılan konu, açtığın kişinin kalbinde nereye konacağını da belirler. Bazen bir sır, bazen bir gülüş daha yakına getirir.',
      choices: [
        { t: 'Evi anlat: reçeli, kapüşonluyu, sesi, Tolga’yı.', to: 'c6', set: 'paylas' },
        { t: 'Anneni anlat: Burak’ı, bankayı, “dön gel”i.', to: 'c6', set: 'aile_ac', guven: { umut: +1, ege: +1 } },
        { t: '“Bende bir şey yok. Yalnızca dikkatli birini arıyorum.”', to: 'c6', set: 'flort', guven: { umut: +1, ege: +1 }, toast: 'Martı havalandı. Kimse fark etmedi.' }] },

    c6: { set: 'iskele', mood: G, on: ['umut?iskele_umut', 'ege?iskele_ege', 'umut?iskele_ucu', 'ege?iskele_ucu'], lines: [
      [N, 'Anlatıyorsun. Kavanozdan başlıyorsun. Yıkanmış, ters çevrilmiş, “Teşekkür ederim.” Sonra kapüşonlu, sonra koku, sonra sabah on biri on iki geçe ses. Tolga. Otuz sekiz bin.', 'paylas'],
      [N, 'Dinleyen hiç sözünü kesmiyor. Sonunda yalnızca bir şey soruyor: “Peki teşekkür eden kim?” Bunu sen de bilmiyorsun. Bu sorunun en çok aklına takılan soru olduğunu o anda anlıyorsun.', 'paylas'],
      [N, 'Annenden bahsediyorsun. Sesli mesajlarından, teyzenden, Burak’ın kadrosundan. Babanın sandalyeye bakışından. Ağzından çıkınca hepsi daha küçük görünüyor. Ama hâlâ ağır.', 'aile_ac'],
      [N, 'Dinleyen gülümsüyor. “Benimki de öyle” diyor. Sonra kendi ailesini anlatıyor. Kısa. Bir buzdolabı dükkânı ya da bir kupa. Herkesin bir “dön gel”i var.', 'aile_ac'],
      [N, 'Cümle havada asılı kalıyor. Dikkatli birini arıyorum. Yanındaki kişi bir an bir şey diyemiyor. Sonra gülüyor. Kulakları kızarıyor. Martı tripoddan havalanıyor.', 'flort'],
      ['umut', 'Ben dikkatliyim. Bir öksürüğü, bir nefesten ayırırım. Bir sesi milisaniyesine kadar keserim. Bu bir referans mektubu sayılır mı?', 'iskele_umut'],
      ['ege', 'Ben hiç dikkatli değilim. Ama dikkatli insanları çizmeyi severim. Kaşlarını çatarken. Şimdi çattığın gibi. Dur, çizeceğim.', 'iskele_ege'],
      [N, 'Su tahtaların arasında şapırdıyor. Bir çocuk babasının omzunda martılara el sallıyor. Bir kadın telefonda “Geliyorum, vapurdayım” diyor; daha vapura binmemiş. Kadıköy herkese birkaç dakika yalan söyleme izni veriyor.'],
      [N, 'Sonra gözün bir şeye takılıyor. İskelenin girişinde, turnikelerin yanında, simitçinin tezgâhının önünde biri duruyor. İnce, uzun, on yedi on sekiz yaşlarında. Bir kapüşonlu giymiş.'],
      [N, 'Gri bir kapüşonlu. Kolları dirseklerinden incelmiş. Göğsünde, soluk, ama buradan bile okunur bir logo. Fakültenin logosu. Senin kapüşonlun.'],
      [N, 'Çocuk avucunu açıyor, bozuklukları sayıyor. Simitçiye uzatıyor. Simitçi saymadan alıyor, bir simit veriyor, sonra bir tane daha. İkincisini ikram ediyor. Çocuk başıyla teşekkür ediyor.'],
      [N, 'Çocuk simidi ikiye bölüyor. Yarısını cebine koyuyor. Kapüşonlunun cebine. Senin cebine. Öbür yarısını yürürken yiyor. Hızlı. Çok aç biri gibi.'],
      [N, 'Kapüşonu başında, saçları alnına düşmüş. Yüzünü tam göremiyorsun. Bir an dönüp iskeleye bakıyor. Gözleri seninkilerle karşılaşmıyor; seni tanımıyor. Ama sen onu tanıyor musun?'],
      [N, 'Ece’nin telefonundaki fotoğraf. Bisikletin üstünde, seyrek dişli, gri kapüşonlu bir çocuk. O çocuk on yaşındaydı. Bu çocuk on yedi. Aynı kaşlar mı? Bu uzaklıktan bilemezsin.'],
      [N, 'Çocuk yürümeye başlıyor. Rıhtım boyunca, Yeldeğirmeni’ne doğru. Kalabalığın içine. Her adımda biraz daha küçülüyor. Bir otobüs geçiyor ve onu bir an saklıyor.'],
      [N, 'Yanındaki kişi bakışını takip ediyor. “Ne oldu?” diye soruyor. Çocuk otobüsün arkasından yeniden görünüyor, köşeye yaklaşıyor. Üç saniye. Belki dört.']],
      ipucu: 'Koşan biri kalabalıkta iz bırakır ama gürültü de yapar. Bir fotoğraf sessizdir. Bırakmak ise bazen bir kapıyı açık tutar.',
      choices: [
        { t: 'Koş. Peşinden git.', to: 'c7', set: 'kovala', delil: 'kapusonlu' },
        { t: 'Telefonu kaldır, yakınlaştır, fotoğraf çek.', to: 'c7', set: 'foto_cek', delil: 'kapusonlu' },
        { t: 'Bırak. Simidini yiyen birinin peşine düşülmez.', to: 'c7', set: 'birak', guven: { ece: +1 } }] },

    c7: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Koşuyorsun. Turnikelerin yanından, simitçinin önünden. Kalabalık bir duvar. Omuzlar, çantalar, bir bebek arabası. Köşeye vardığında çocuk yok. Yalnızca yerde bir şey: bir otobüs bileti. Bursa, İstanbul. Tek yön.', 'kovala'],
      [N, 'Bileti alıyorsun. Tarihi üç hafta önce. Senin taşındığın haftadan bir gün önce. Tek yön. Dönüş yok. Arkanda biri nefes nefese adını söylüyor. Seni takip etmiş.', 'kovala'],
      [N, 'Telefonu kaldırıyorsun. Yakınlaştırıyorsun. Görüntü titriyor. Çekiyorsun. Çocuk köşeyi dönüyor. Fotoğrafa bakıyorsun: bulanık bir yüz, ama göğüsteki logo net. Ve bir şey daha: çocuğun ayakkabıları. Eski, beyaz spor ayakkabı.', 'foto_cek'],
      [N, 'Fotoğraftaki ayakkabılar spor ayakkabı. Makosen değil. Gardırobun önündeki izi bırakan bu ayakları değil. O halde kapüşonluyu alan iki kişi mi var? Yoksa kapüşonlu iki el mi değiştirdi?', 'foto_cek'],
      [N, 'Bırakıyorsun. Çocuk köşeyi dönüyor. Gidiyor. Kapüşonlun onunla gidiyor. İçinde garip bir rahatlık var. Kapüşonlun en azından birini ısıtıyor. Simidini yiyen birini.', 'birak'],
      [N, 'Yanındaki kişi seni yakalıyor. Nefes nefese. “Kim o?” diye soruyor. Bilmiyorsun. Ama kapüşonlunu biliyorsun. Ve simidin yarısını cebine koyan birinin aç olduğunu biliyorsun.', 'kovala'],
      [N, 'İskeleden ayrılırken arkana bakıyorsun. Vapur kalkıyor. Düdük. Re bemol ya da lacivert, kime sorduğuna göre. Akşamın geri kalanı bu iki kelimenin arasında bir yerde geçecek.'],
      [N, 'Gece. Eve dönüyorsun. Merdivenin başında Saniye Teyze, elinde Paşa’nın mama kabı. Seni görünce kabı yere bırakıyor. Paşa kaba değil, sana geliyor.'],
      ['saniye', 'Ece kız akşam çıkmadı, {kh}. Hep yedide çıkar. Hızlı adım. Bu akşam çıkmadı. Ama evde de değil. Ben iki kez kapıyı dinledim. Ses yok. Ne giriş var ne çıkış. Defterimde boşluk var.'],
      [N, 'Saniye Teyze defterini gösteriyor. Bugünün sayfası. “Saat 10: T., N., usta. 11.30: T. çıktı, N. çıktı. 17.00: altı numara çıktı.” Sen. Sonra boşluk. Ece’nin çıkışı yok. Ece’nin girişi yok.'],
      [N, 'Defterin kenarında, kurşun kalemle, küçük bir not daha var: “T. merdivende telefonda: fotolar hazır.” Saniye Teyze her şeyi duyar. Duymadığını da yazar. Bu sefer duymuş.'],
      ['saniye', 'Ben bu kızı merak ediyorum, {kh}. Bir buçuk yıldır sabahları kapıma sıcak ekmek bırakır. Bu sabah bırakmadı. Ekmek gelmeyince insan anlıyor; birinin bir şeyi değişmiş.'],
      [N, 'Kapını açıyorsun. Ece’nin kapısı kapalı. Çalıyorsun; Kural 2’yi ilk kez bozarak. Cevap yok. Kolu indiriyorsun. Kilitli. Ece’yi arıyorsun. Kapalı. Mesaj atıyorsun. Tek gri tik.'],
      [N, 'Saat on bir. Gece Fırını. Ece’nin ekmek kokusu, unlu parmakları, avucundaki yanıklar. “Hastanede misin.” Montunu alıyorsun. Kapıyı kilitliyorsun. İki kez.'],
      [N, 'Yeldeğirmeni sokakları gece boş. Duvar resmindeki kadının kapalı gözleri. Balina. “Burada da biri yaşıyor.” Fırının vitrini buğulu, sarı. Arka kapı açık. Un kokusu sokağa taşıyor.'],
      [N, 'Kapının önünde, tahta kasaların yanında bir an duruyorsun. İçeri girmek bir sınırı geçmek. Ece’nin gece hayatına, Ece’nin izin vermediği bir kapıdan girmek. Ama Ece’nin telefonu kapalı ve Ece eve gelmedi.'],
      [N, 'İçeride iri yarı, beyaz önlüklü, beyaz bıyıklı bir adam. Kollarında bir tepsi ekmek. Fırının ağzı açık, içerisi turuncu. Adam seni görünce tepsiyi bırakmadan başıyla “Buyur” diyor.'],
      [N, 'Bu Cemal Abi olmalı. “Ekmekler yanıyor” diye bağıran ses. Hamurcu tezgâhı boş. Bonesi bir çiviye asılı. Bone bir çivide, sahibi bir yerde.'],
      [N, 'Cemal Abi tepsiyi rafa sürüyor, ellerini önlüğüne siliyor. Seni baştan aşağı süzüyor. “Ekmek mi? Kapalıyız. Toptan çıkıyoruz gece.” Ama gözleri bir soru soruyor. Sen kimsin?']],
      ipucu: 'Bir fırıncıya kim olduğunu söylemek, Ece’nin sırrına girmenin anahtarıdır. Yalan söylemek kapıyı açar ama arkasında bir borç bırakır.',
      choices: [
        { t: '“Ece’yi arıyorum. Ev arkadaşıyım. Eve gelmedi.”', to: 'c8', set: 'firin_durust', guven: { ece: +1 } },
        { t: '“Ece’nin kuzeniyim. Ailesi merak ediyor.”', to: 'c8', set: 'firin_kuzen', guven: { ece: -1 } },
        { t: 'Bir kâğıda “Ece, evde bekliyorum” yaz, bonesinin yanına bırak.', to: 'c8', set: 'firin_not' }] },

    c8: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Cemal Abi yüzünü yumuşatıyor. “Ev arkadaşı” diyor. “Kayıp kart hattı.” Gülüyor; kocaman, karnından. “Bana da öyle anlattığını tahmin ederim. İlk gün bana da bir şey anlattı. Sonra hamuru gördüm. Hamur yalan söylemez.”', 'firin_durust'],
      [N, 'Cemal Abi’nin yüzü kapanıyor. “Kuzen” diyor. “Ailesi.” Ellerini önlüğüne çok yavaş siliyor. “Ailesine söyle, Ece iyi. Hastanede. Nöbette.” Yalanı ezbere biliyor. Demek bu yalanı daha önce de söylemiş, başkalarına.', 'firin_kuzen'],
      [N, 'Kâğıdı bonenin yanına iliştiriyorsun. Cemal Abi kâğıdı okuyor, sonra sana bakıyor. “Evde bekliyorum” diyor yüksek sesle. “Ece’nin bir evi var demek. Bekleyeni var. İyi.” Kâğıdı dikkatle katlayıp kendi cebine koyuyor.', 'firin_not'],
      [N, 'Cemal Abi fırının ağzını kapatıyor. Turuncu ışık bir anda kayboluyor. Fırın daha karanlık, daha küçük. Adam bir tabureye oturuyor ve ayağıyla sana da bir tabure itiyor.'],
      [N, '“Bir buçuk yıldır burada” diyor. “Gece onda gelir, sabah altıda çıkar. Hamuru benden iyi yoğurur. Ben otuz yıldır yoğururum. Elleri sıcak. Doktor elleri, derdim ona. Gülmezdi.”'],
      [N, 'Cemal Abi bir somunu ikiye bölüyor, içinden buhar çıkıyor. Yarısını sana uzatıyor. Hayır demene fırsat vermeden. “Ye” diyor. “Ekmek reddedilmez. Bu fırının kuralı.”'],
      [N, 'Ekmeği yiyorsun. Sıcak, kabuğu çıtır, içi yumuşak. Ece’nin eve getirdiği ekmek bu. Menemenle yediğiniz ekmek. Ece’nin ellerinin yoğurduğu ekmek.'],
      [N, 'Cemal Abi bir süre bir şey söylemiyor. Fırının taşından gelen ısı yüzüne vuruyor. Sonra çok alçak sesle konuşmaya başlıyor; sanki fırın dinliyormuş gibi.'],
      [N, '“Bugün aradı. Gelemem dedi. Kardeşi hastaymış. Ateşi varmış.” Sonra duruyor. Ağzından kaçanı duymuş gibi. “Kuzeni” diyor. “Kuzeni. Ben karıştırdım. Yaşlandım.”'],
      [N, 'Kardeşi. Ece’nin telefonundaki çocuk. “Kuzenim, Bursa’da.” İskeledeki kapüşonlu çocuk. Bursa, İstanbul, tek yön. Hepsi aynı anda yerine oturmuyor. Ama birbirine yaklaşıyor.'],
      [N, 'Fırının arka duvarında bir takvim asılı, bir un firmasının takvimi. Bazı günler kırmızı kalemle işaretlenmiş. Perşembeler. Her perşembenin yanında küçük bir nota işareti. Cemal Abi bakışını takip ediyor.'],
      [N, '“Perşembeleri erken çıkar” diyor. “Arka Oda’ya gider. Şu köşedeki bar. Şarkı söyler. Para için değil. Bir bira verirler, bir de alkış. Onun için alkış ekmekten değerli.” Bunu söylerken gülümsüyor; bir baba gibi.'],
      [N, 'Cemal Abi bir kese kâğıdına üç somun koyuyor. Bir de küçük bir kutu; içinde dünden kalma iki poğaça. Hepsini sana uzatıyor. “Ece’ye götür. Yemek yemiyor bu kız. Kendine değil, başkasına ayırıyor.”'],
      [N, 'Kese kâğıdı elinde, sıcak. Telefonun titriyor. Umut: “Neredesin? Tavanda ses var. Senin tarafında, yukarıda. Biri öksürüyor. Uzun uzun. İnsan öksürüğü bu, eski ev öksürüğü değil.”'],
      [N, 'Bir mesaj daha: “Ben öksürük keserim, öksürük tanırım. Bu ateşli bir öksürük. Genç biri.” Umut sesi tanıyor. Sen kâğıttaki sıcaklığı tanıyorsun.'],
      [N, 'Cemal Abi telefonuna bakışını görüyor. Bir şey anlıyor; ne anladığını söylemiyor. Yalnızca “Git” diyor. “Ama yavaş git. Korkutma kimseyi. Korkan insan kaçar. Kaçan insan geri gelmez.”'],
      [N, 'Cemal Abi’nin elleri dizlerinde. Parmaklarının boğumları kalın, tırnaklarının altında hamur. Bu eller otuz yıl her gece aynı şeyi yaptı. Ece’nin elleri bir buçuk yıldır aynı şeyi yapıyor. Doktor elleri.'],
      [N, 'Kalkıyorsun. Sözleşmedeki numara telefonunda kayıtlı; bu sabah kaydettin, ne olur ne olmaz diye. Hülya Demir. Kefil. Annesi. Bir tuşla arayabilirsin. Ya da eve koşarsın. Ya da bir soru daha sorarsın.']],
      ipucu: 'Bir anneyi aramak bir kapıyı kırmaktır; içeride kim varsa korkar. Eve koşmak hızlıdır. Bir soru daha ise ipin ucunu sağlamlaştırır.',
      choices: [
        { t: 'Eve koş. Kese kâğıdını sıkıca tut.', to: 'c9', set: 'eve_kos', guven: { umut: +1 } },
        { t: '“Cemal Abi, kardeşi kaç yaşında? Ne zamandır burada?”', to: 'c9', set: 'cemal_sor' },
        { t: 'Hülya Demir’in numarasını ara.', to: 'c9', set: 'hulya_ara', guven: { ece: -2 } }] },

    c9: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Koşuyorsun. Yeldeğirmeni’nin sokakları geceyarısı bir labirent; sağ, sol, balina, kapalı gözler. Kese kâğıdı göğsünde, ekmekler sıcak. Apartmanın kapısı yine bir kâğıtla aralık.', 'eve_kos'],
      [N, 'Cemal Abi düşünüyor. “On yedi” diyor sonunda. “Üç haftadır. Bir gece buraya geldi, Ece’nin peşinden. Ayakkabısı yırtık, sırt çantası var. Ben bir şey sormadım. Sen de sorma. Ama yemek götür.”', 'cemal_sor'],
      [N, 'Telefon çalıyor. Bir, iki, üç. Bir kadın açıyor. “Alo? Alo, kim o? Ece? Ece, sen misin kızım?” Sesi uykulu, sonra birden tetikte. Ağzını açıyorsun. Hiçbir şey çıkmıyor. Kadın üçüncü kez “Ece?” diyor.', 'hulya_ara'],
      [N, 'Kapatıyorsun. Ekranda bir saniye sonra bir arama beliriyor: Hülya Demir. Geri arıyor. Bir kez. İki kez. Kapatmıyorsun, açmıyorsun. Telefon cebinde titreyerek eve kadar seninle yürüyor.', 'hulya_ara'],
      [N, 'Apartmanın önünde bir an duruyorsun. Yukarı bakıyorsun. Üçüncü katta senin balkonun, karanlık. Yanında Umut’un balkonu; içeride mavi bir ekran ışığı. Ve onların da üstünde, saçağın altındaki küçük pencere.'],
      [N, 'İlk gece o pencerede bir ışık gördüğünü sanmıştın. Göz yanılsaması demiştin. Şimdi pencerede ışık yok. Ama camın arkasına bir şey asılmış; bir battaniye mi, bir kapüşonlu mu, karanlıkta bir gölge.'],
      [N, 'Merdiven. Kırk iki basamak. Merdiven ışığına basmıyorsun. Karanlıkta çıkıyorsun; ezberledin artık. Otuz dokuzuncu basamak, kutunun açıldığı basamak, biraz gıcırdar. Ona basmadan geçiyorsun.'],
      [N, 'Üçüncü kat. Kendi kapın. Umut’un kapısı. Aralarındaki saksı, iki dondurma çubuğu. Umut’un kapısı aralık; içeride ışık yok, ama biri kapının arkasında, dinliyor. Bir parmak kapının kenarında.'],
      [N, 'Yukarı bakıyorsun. Çatı arasının dar merdiveni. Son basamaklar tozlu, ortasında o yol. Ve demir kapının altından ince bir ışık. Sarı değil. Mavi. Bir telefon ekranı. Ya da bir şarj aleti ışığı.'],
      [N, 'Çatı kapısını daha önce görmüştün. Yeni, parlak bir asma kilit. Şimdi kilit açık. Halkasından sarkıyor. Kapı kapalı ama kilitli değil.', 'cati_bak'],
      [N, 'Saniye Teyze’nin defterinde salı ve perşembe sabahları bir “yukarı” oku vardı. Makosenli biri yukarı. Peki geceleri? Geceleri kim çıkıyor yukarı? Saniye Teyze geceleri uyur.', 'saniye_defter'],
      [N, 'Merdiveni çıkıyorsun. Üç basamak. Dört. Kapının önündesin. İçeriden bir ses. Öksürük. Umut haklıydı; uzun, derin, ateşli. Genç bir göğüsten. Sonra bir kadın sesi, çok yakın, çok alçak.'],
      ['ece', 'Şunu iç. Hepsini. Yarısını değil, hepsini. Ateşin otuz dokuz. Yarın sabah hâlâ böyleyse seni... seni bir yere götürürüm.'],
      [N, 'Ece’nin sesi. Seninle on dört dakika konuşan ses. “Kapım kapalıysa çalma” diyen ses. Şimdi bir çatı arasında, gece yarısı, birine ilaç içiriyor.'],
      [N, 'Bir başka ses. Erkek, genç, kırık, ateşten kısılmış. “Abla. Ev arkadaşın beni gördü. İskelede. Kapüşonluyu tanıdı. Bana baktı.” Bir sessizlik. “Bana baktı abla.”'],
      [N, 'Abla. Kuzen değil. Abla. Ece’nin sesi bir an gelmiyor. Sonra yalnızca: “Sus. Biri var.” Işık sönüyor. Mavi şerit kayboluyor. Kapının ardında iki insan nefesini tutuyor.'],
      [N, 'Sen de nefesini tutuyorsun. Elinde Cemal Abi’nin kese kâğıdı, ekmekler hâlâ ılık. Kokusu kapının altından içeri sızıyor olmalı. Ece bu kokuyu tanır. Bir adım geri gidebilirsin. Ya da bir adım ileri.']],
      ipucu: 'Kapıyı çalmak bir sırrı ikiye böler. Dinlemek onu bütün tutar ama sana ait olmaz. Bir kese ekmek ise bazen bir cümleden çok şey söyler.',
      choices: [
        { t: 'Kapıyı yavaşça çal. Üç kez.', to: 'c10', set: 'cati_cal' },
        { t: 'Kıpırdama. Dinlemeye devam et.', to: 'c10', set: 'cati_dinle', guven: { ece: -1 } },
        { t: 'Kese kâğıdını kapının önüne bırak. Üstüne yaz: “Cemal Abi’den. Ben aşağıdayım.” İn.', to: 'c10', set: 'cati_not', guven: { ece: +1 }, toast: 'Kapının ardında biri ağladı. Çok kısa.' }] },

    c10: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', mood: 'safak', son: true, on: ['ece?cati_cal'], lines: [
      [N, 'Üç tık. Duvar dilinde “kayıttayım.” Burada bir anlamı yok. Kapı bir parmak aralanıyor. Ece’nin yüzü, aralığı tamamen kaplıyor. Arkasını göremiyorsun. Gözleri kıpkırmızı.', 'cati_cal'],
      ['ece', 'Lütfen. Sabah. Sabah her şeyi anlatacağım. Şimdi değil. O hasta. Lütfen in. Kimseye söyleme. Lütfen.', 'cati_cal'],
      [N, 'Kese kâğıdını aralıktan uzatıyorsun. Ece alıyor. Kokluyor. Bir an gözlerini kapatıyor. “Cemal Abi” diyor. Kapı kapanıyor. Kilit içeriden takılıyor.', 'cati_cal'],
      [N, 'Kıpırdamıyorsun. İçeride hiçbir ses yok. Bir dakika, iki, beş. Sonra öksürük yeniden başlıyor, bastırılmış, bir yastığa ya da bir kapüşonlunun koluna. Senin kapüşonlunun koluna. Aşağı iniyorsun, sırtın kapıya dönük.', 'cati_dinle'],
      [N, 'Kese kâğıdını bırakıyorsun. Üstüne kalemle yazıyorsun. Merdivenden iniyorsun, otuz dokuzuncu basamağa basmadan. Kapının ardından bir hıçkırık geliyor; tek, kısa, sonra bastırılmış.', 'cati_not'],
      [N, 'Evdesin. Işıkları yakmıyorsun. Mutfakta, karanlıkta oturuyorsun. Buzdolabı uğulduyor. Tavanın üstünde bir yerde iki insan var ve biri ateşler içinde.'],
      [N, 'Duvara bir tık geliyor. Bir kez. Sonra bir mesaj: “İyi misin?” Umut. Cevap yazıyorsun: “Bilmiyorum.” Duvar bir kez daha tıklıyor. Bir kez. İyi geceler. Ya da: buradayım.'],
      [N, 'Bir şey yapmak istiyorsun. Bir şey. Mutfağa kalkıyorsun. Bir tencereye su koyuyorsun. Annenin her hastalıkta yaptığı şey: tarhana. Bir kavanoz tarhanan var, en dipte, unutulmuş. Kaynatıyorsun.'],
      [N, 'Tarhananın kokusu evi dolduruyor. Ekşi, sıcak, annenin mutfağı. Bir termosa dolduruyorsun. Termosu kapının önüne koyuyorsun; kendi kapının değil, merdivene açılan kapının önüne. Yukarı bakan.'],
      [N, 'Yarım saat sonra termos yok. Merdivende ses duymadın. Biri gelip almış. Sessizce. Teşekkür etmeden. Ya da etmiş; yerinde bir kâğıt var. Büyük, yuvarlak, eğri harfler: “Annem de yapardı.”'],
      [N, 'Saat üç. Dört. Ece inmiyor. Kapısı kapalı, kilitli. Tavandan arada bir ses geliyor; bir tahta gıcırtısı, bir şişenin kapağı, bir fısıltı. Sonra uzun bir sessizlik.'],
      [N, 'Zarf hâlâ mutfak masasında. Otuz sekiz bin. Sözleşme hâlâ yanında. Kefil: Hülya Demir. Madde 4: Kiracı, kiralananı başkasına kullandıramaz. Çatı arası kiralananın parçası mı?'],
      [N, 'Umut’un duvarı arada bir tıklıyor. Bir kez. Bir saat sonra bir kez daha. Bir nöbet. Sen mutfakta, o duvarın öbür tarafında. İkiniz de uyumuyorsunuz ve ikiniz de bunu biliyorsunuz.'],
      [N, 'Telefonunda bir cevapsız arama daha. Hülya Demir. Saat dört on bir. Bir mesaj: “Kimsiniz? Kızımın numarasından değil, sizin numaranızdan aradınız. Ece’yle mi ilgili? Lütfen arayın.”', 'hulya_ara'],
      [N, 'Ece’nin kitapları aklına geliyor. Anatomi, fizyoloji, farmakoloji. “Son bir sınav” yazan solmuş post-it. Ateşi otuz dokuz olan bir genç ve yanında, ona ilaç içiren, tıp kitaplarını tozlandırmış bir abla.'],
      [N, 'Ece bir doktor değil. Ama bu gece, bir çatı arasında, bir doktorun yapacağı her şeyi yapıyor. Ateşi ölçüyor. İlacı saatinde veriyor. Yarısını değil, hepsini içiriyor.'],
      [N, 'Pencereden sokak lambasına bakıyorsun. Yanıp sönüyor. Şafak sökmek üzere. Fırın sabah altıda kapanır. Ece bu sabah fırından gelmeyecek. Ece bu sabah yukarıdan inecek.'],
      [N, 'Buzdolabının kapağında Ece’nin kuralları. Kural 3: Gece dörtte gelirsem bir şey sorma. Bu gece dört geçti ve Ece gelmedi. Sorulacak bir şey yok. Yalnızca beklenecek.'],
      [N, 'Saat beşi on iki geçe telefonun titriyor. Ece. Tek bir mesaj, uzun, noktalama işaretleri titizlikle konmuş. Bir kez okuyorsun. İki kez.'],
      [N, '“Bana bir şey olursa annem arayacak. Ona hiçbir şey söyleme. Hiçbir şey. Ne fırını, ne çatıyı, ne onu. Lütfen. Sabah anlatacağım. Söz. Bu evde verilen ilk söz bu.”'],
      [N, 'Ve bir saniye sonra bir mesaj daha. Bir fotoğraf. Kese kâğıdı, boş. Yanında iki ekmek kabuğu. Ve bir el; ince, uzun parmaklı, ateşten kızarmış. Başparmağı yukarı kalkmış.']],
      gelecek: 'Sabah Ece aşağı iniyor, ama tek başına değil. Ve Ece’nin anlatacağı ilk şey çatı arasındaki çocuk değil: Gece Fırını, yarım kalmış bir tıp fakültesi ve annesinin iki hafta sonraki ziyareti.' }
  }
};
