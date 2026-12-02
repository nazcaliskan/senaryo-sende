import { N } from '../_ortak.js';

// Çifte Kilit · Bölüm 3: "Kapıdaki Yabancı"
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
    c0: { set: 'ev', mood: G, bolum: 'Bölüm 3 · Kapıdaki Yabancı', on: ['nevzat', 'tolga'], lines: [
      [N, 'Kapı saat onu iki geçe çalıyor. Açıyorsun ve Nevzat Bey’in arkasındaki adam “Günaydın” diyor; o sesi daha önce duydun, hem de duvarın öbür tarafından.'],
      [N, 'Lacivert takım elbise, kravatsız, gömleğin ilk düğmesi açık, saçlar jöleyle geriye yapıştırılmış. Ayağında parlak, çorapsız kahverengi makosenler var ve ağzındaki sakızı bir an bile dinlendirmiyor.'],
      [N, 'Nane sakızı ve o parfüm, deri ve biber; koku eşikten senden önce içeri giriyor. Nevzat Bey’in simit ve naftalin kokusunu bir lokmada yutuyor.'],
      ['tolga', 'Tolga Ersoy. Nevzat amcamın yeğeni, aynı zamanda gayrimenkul danışmanı. Kombi bakımı, yıllık. Mevzuat gereği. Şükrü Usta arkadan geliyor, merdivende soluklanıyor.'],
      [N, 'Elini uzatıyor; avucu kuru ve serin, sıkarken kocaman gümüş yüzüğü parmağına batıyor. Yüzüğün üstünde bir anahtar kabartması var, insan mesleğini bu kadar mı sever?'],
      [N, 'Merdivenin başında Saniye Teyze’nin kapısı aralık; aralıkta bir göz ve bir gözlük camı Tolga’yı izliyor. Kapının altından da Paşa’nın kuyruğu dışarı taşmış, o da nöbette.'],
      [N, 'Umut’un yolladığı “Duvar_1” dosyasını telefonunda yüz kez dinledin, her kelimesini ezbere biliyorsun: “Perdeler eski, atarız.” Şimdi aynı ses karşında durmuş, sana günaydın diyor.', 'kayit_iste'],
      [N, 'Ece gece telefonda “Biliyorum kim olduğunu. Galiba” demişti ve şimdi odasında uyuyor. Kapısının kolunda bu sabah havlu yok, kapı da bir değil, iki kez kilitli.', 'ece_haber'],
      [N, 'Dün gece Nevzat Bey’i aramıştın ve şimdi sana bakamıyor; gözlerini kapı pervazına dikmiş, sanki pervazı ilk kez görüyormuş gibi. Telefonda “Tolga mı?” demişti; işte Tolga.', 'nevzat_ara'],
      [N, 'Kitaplıktaki eski telefonu dün gece şarja takıp sabah yeniden kayda aldın; kamerası koridora bakıyor. Şu anda kapıyı, seni ve Tolga’yı görüyor ve pili yüzde doksan bir, gururla.', 'kamera'],
      [N, 'Bu sabah kapının üstüne yeni bir saç teli koymuştun ve kapıyı sen açınca düştü, fark etmedin bile. Artık o tel kimin geldiğini değil, senin ne kadar korktuğunu ölçüyor.', 'sac_teli'],
      [N, 'Nevzat Bey elinde yine bir torba simitle bir adım öne çıkıyor. “Kusura bakma evladım” diyor, “haber vermeden. Tolga mesaj attım dedi. Attı mı?”'],
      ['tolga', 'Attım amca. Dün akşam. Gördüler. Değil mi? Evde olmanız şart değil demiştim ama olmanız da güzel. Böyle daha şeffaf.'],
      [N, '“Şeffaf.” Bunu söylerken gözleri seni geçip salona, perdelere, balkona, sardunyalara ve oradan tavana gidiyor. Tavanın yüksekliğini ölçüyor; dudakları sessizce bir rakam söylüyor.'],
      [N, 'Bir ayağını eşiğe koyuyor ve makosenin burnu senin paspasına değiyor. Çekilmeni bekliyor, ama bekleyen biri gibi değil, nasılsa geçecek biri gibi.'],
      [N, 'Merdivenden ağır adımlar ve bir alet çantasının tangırtısı yükseliyor; Şükrü Usta geliyor. Nevzat Bey simit torbasını iki elinin arasında sıkıyor ve kapı, şu an, tamamen senin elinde.']],
      ipucu: 'Bir sesi tanıdığını söylemek bir silahı erken çekmektir; susmak onu saklamak. Kapının hakkını savunmak ise bir sınır çizer.',
      choices: [
        { t: '“Bu sesi tanıyorum. Salı sabahı on biri on iki geçe evimdeydiniz.”', to: 'c1', set: 'tolga_yuzles', guven: { nevzat: -1 } },
        { t: 'Kenara çekil, gülümse. İzle.', to: 'c1', set: 'tolga_izle' },
        { t: '“Kiracının evine haber vermeden girilmez. Sizin sözünüz, Nevzat Bey bana söyledi.”', to: 'c1', set: 'kapi_hakki', guven: { nevzat: +1 } }] },

    c1: { set: 'ev', mood: G, on: ['nevzat', 'tolga'], lines: [
      [N, 'Tolga’nın çenesi bir an duruyor, sakız bir yanağında asılı kalıyor, sonra yeniden çiğnemeye başlıyor. “Salı mı? Salı ben Ataşehir’deydim. Üç tapu, iki sözleşme. Takvimim açık, bakabilirsiniz.”', 'tolga_yuzles'],
      [N, 'Nevzat Bey önce sana, sonra yeğenine bakıyor ve bir şey sormaya hazırlanıyor. Tolga amcasının omzuna elini koyuyor: “Gençler, her şeyi kaydediyorlar, her şeyden şüpheleniyorlar.” Nevzat Bey bakışını yere indiriyor.', 'tolga_yuzles'],
      [N, 'Kenara çekiliyorsun ve Tolga içeri girer girmez kombiye değil, doğruca salona yürüyor. Telefonunu çıkarıp tavanı, perdeleri, balkonu çekiyor; sormadığın halde “Sigorta için” diyor.', 'tolga_izle'],
      [N, 'Tolga duraksayıp amcasına bakıyor. Nevzat Bey bıyığını düzeltiyor ve alçak sesle “Evladım haklı” diyor, “kiracının evine girilmez, sen öyle dedin.” Tolga sakızını yutacak gibi oluyor.', 'kapi_hakki'],
      ['tolga', 'Elbette. Haklısınız. Ben de onu diyorum. O yüzden mesaj attım. Bakın, kapıda bekliyorum. Usta girsin, ben girmem. Ben şeffaflığa inanırım.', 'kapi_hakki'],
      [N, 'Ama Şükrü Usta içeri girer girmez Tolga da “Ustaya bir şey göstereceğim” diyerek arkasından süzülüyor. Sen bir sınır çiziyorsun, o da sınırın üstünden kibarca, makosenleriyle atlıyor.', 'kapi_hakki'],
      [N, 'Şükrü Usta kısa, geniş ve bıyıklı bir adam. Kombinin kapağını açıp içine fener tutuyor ve “Vay vay vay” diyor; bir kombinin içinde üç kez vay denecek ne olabilir, hiç bilmiyorsun.'],
      [N, 'Kombi banyoda ve banyonun zemini ıslak; Ece sabah altıda yıkanmış ama zemini silmemiş. Fayanslarda ince bir su tabakası var ve Şükrü Usta’nın lastik terlikleri de, Tolga’nın makosenleri de üstünde vıcık vıcık ses çıkarıyor.'],
      [N, 'Tolga banyonun kapısından içeri bir adım atıp ayaklı eski küveti çekiyor. “Bu nostaljik” diyor, “insanlar nostaljiye para verir.” Kime söylüyor bunu, küvete mi?'],
      [N, 'Banyodan çıkarken ıslak fayansta, kapının hemen önünde bir iz bırakıyor: uzun, ince, burnu sivri bir ayakkabı izi. Topuğunda küçük bir çentik var, tabanın bir köşesi kesilmiş gibi.'],
      [N, 'Bu izi bir yerden tanıyor musun? Hayır, ama ilk kez görmediğini biliyorsun; gardırobunun önündeki tozda da bir iz vardı ve sen ona bakmamıştın. Şimdi bakıyorsun.'],
      [N, 'Tolga banyo kapısından içeriyi çekiyor: ayaklı küvet, eski musluklar, pencereden süzülen ışık, bir kare daha, bir kare daha. Deklanşörün sesi Duvar_1’deki sesin ta kendisi; bir, iki, beş.'],
      [N, 'Nevzat Bey salonda, balkon kapısının önünde, elinde simit torbasıyla sardunyalara bakıyor. Sarı bir yaprak görüp eğiliyor, koparıyor ve avucunda tutuyor.'],
      [N, 'Sardunyaların toprağı nemli, çünkü sabah suladın. Nevzat Bey parmağını toprağa değdirip bir an gözlerini kapatıyor; Melahat sabah sulardı, sen de sabah suladın.', 'sardunya'],
      [N, 'Sardunyaların toprağı kupkuru. Nevzat Bey parmağını toprağa değdirip yeleğine siliyor ve tek kelime etmiyor; etmemesi her şeyi söylüyor.', '!sardunya'],
      [N, 'Tolga koridorda, senin kapının önünden geçip Ece’nin kapısının önünde duruyor. Elini kola koyup indiriyor; kapı kilitli. Bir kez daha deniyor, bu sefer yavaşça.'],
      [N, 'Üç şey aynı anda oluyor: banyonun önündeki iz kuruyor, salonda Nevzat Bey sarı yaprağı avucunda tutuyor, koridorda Tolga Ece’nin kapı kolunu bırakmıyor. Nereye gideceksin?']],
      ipucu: 'Bir iz birkaç dakika içinde kurur. Yaşlı bir adamın avucundaki yaprak da bir şeyin başlangıcı olabilir. Bir kapı kolu ise sorulmayı bekliyor.',
      choices: [
        { t: 'Telefonu çıkar, ıslak izi fotoğrafla. Kurumadan.', to: 'c2', set: 'iz_foto', delil: 'makosen', toast: 'Fotoğraf çekildi. Topuktaki çentik net.' },
        { t: 'Nevzat Bey’in yanına git: “Melahat Hanım sabah mı sulardı, akşam mı?”', to: 'c2', set: 'nevzat_sardunya', guven: { nevzat: +1 } },
        { t: 'Koridora yürü: “O kapı Ece’nin. Kilitli. Neden açmaya çalışıyorsunuz?”', to: 'c2', set: 'tolga_takip', guven: { ece: +1 } }] },

    c2: { set: 'ev', mood: G, on: ['nevzat', 'tolga', 'ece'], lines: [
      [N, 'Telefonunu ıslak fayansa doğru eğiyorsun; flaşa gerek yok, ışık yeterli. İz net çıkıyor: topuktaki çentik, sivri burun ve tabanın ortasında ters duran, okuyamadığın ama orada olan küçük bir marka yazısı.', 'iz_foto'],
      [N, 'Fotoğrafı çektiğin anda Şükrü Usta lastik terliğiyle banyodan çıkıp izin tam üstüne basıyor ve iz siliniyor. Ama artık telefonunda, güvende.', 'iz_foto'],
      ['nevzat', 'Sabah. Hep sabah. Kahvesini içerken. Fincanı korkuluğa koyardı, bir eliyle suyu dökerdi. Ben ona “Fincanı düşüreceksin” derdim. Otuz bir yılda bir kez bile düşürmedi.', 'nevzat_sardunya'],
      [N, 'Nevzat Bey sarı yaprağı yeleğinin cebine koyuyor, sonra ilk kez doğrudan gözlerine bakarak “Sen iyi bir çocuksun” diyor. Çocuk diyor, ama kızmıyorsun; bu yaşta bir adamın ağzından iltifat sayılır.', 'nevzat_sardunya'],
      [N, 'Tolga elini kapı kolundan çekip gülümsüyor. “Kontrol” diyor, “eski kilitler bazen sıkışır. Yangın falan olsa, kapı açılmazsa? Mevzuat.” Kelimeyi bir kalkan gibi önüne tutuyor.', 'tolga_takip'],
      [N, 'Kapının ardında bir kıpırtı, yatak gıcırdıyor; Ece uyanmış, senin sesin ya da kapı kolunun sesi uyandırmış olmalı. Sonra bir ses daha geliyor: içeriden bir kilit bir kez dönüyor.', 'tolga_takip'],
      [N, 'Şükrü Usta salona gelip “Kombi yaşlı ama ölmez” diyor, “ben gibi.” Kimse gülmeyince kendi kendine gülüp çantasını topluyor. Tolga da tam bu sırada cebinden bir zarf çıkarıyor.'],
      [N, 'Beyaz, kalın bir zarf; üstünde senin ve Ece’nin adları bilgisayarla yazılmış. Zarfı sana uzatıyor, Nevzat Bey ise zarfa değil, balkona bakıyor.'],
      ['tolga', 'Sözleşme yıl sonunda bitiyor. Yeni dönem için bedel güncellemesi. Piyasa koşulları. Kadıköy, biliyorsunuz. Bu evin günlüğü... yani aylığı, bu bölgede, bu metrekarede, otuz sekiz bin.'],
      [N, 'Otuz sekiz bin. Şimdi on sekiz, ikiye bölünce dokuz; yeni haliyle ikiye bölünce on dokuz. Kafede ayda kaç saat çalışıyorsun ki? Kafanda rakamlar dönüyor ve hiçbiri yere inmiyor.'],
      [N, 'Nevzat Bey bir süre zarfı görmemiş gibi yapıyor, sonra dayanamayıp sesini alçaltarak yeğenine dönüyor: “Otuz sekiz çok değil mi oğlum? Melahat’in evi bu. Melahat bunu duysa...”'],
      [N, 'Tolga amcasının koluna giriyor ve bir çocuğa konuşur gibi yumuşak, sabırlı bir sesle “Amca” diyor, “yengem de isterdi ki sen rahat edesin, Kozyatağı’ndaki kızına yük olmayasın. Değil mi?” Nevzat Bey susuyor.'],
      [N, 'Ece’nin kapısı açılıyor; eşikte saçları dağınık, gözleri kırmızı, siyah tişörtünün önünde unlu bir avuç iziyle Ece duruyor. Tolga onu görünce gülümsüyor, geniş, fazlasıyla geniş.'],
      ['tolga', 'Aa, doktor hanım! Uyandırdık mı? Kusura bakmayın. Nöbetten mi geldiniz? Annenizin kefaletini hatırlıyorum, “Kızım intern, kirası aksamaz” demişti. Haklı çıktı.'],
      [N, 'Doktor hanım. Odadaki bütün hava bir anda bir yere çekiliyor. Ece’nin eli kapı kasasına gidip tutunuyor; yüzü bembeyaz değil, yüzü hiçbir şey, bir maske kadar düz.'],
      [N, 'Kayıp kart hattı, çağrı merkezi, gece vardiyası. Ece’nin gözleri bir saniyeliğine sana kayıyor ve o bir saniyede koca bir rica var: sus, ne olur sus.'],
      ['ece', 'Evet. Nöbet. Yorgunum. Otuz sekiz bin mi? Duydum. Sonra konuşuruz. Lütfen. Şimdi değil.'],
      [N, 'Tolga zarfı hâlâ senin eline vermeden havada sallıyor, Nevzat Bey öksürüyor ve rakam tavanın yüksekliğinde asılı duruyor. Bir şey söylemen gerek; Ece’nin adına değil, kendi adına.']],
      ipucu: 'Pazarlık bir kapıyı aralık tutar, yasa onu kilitler. Susmak ise bir zarfı cebine koymaktır; sonra çıkarması zor olur.',
      choices: [
        { t: '“Otuz sekiz değil. Yirmi iki diyelim, konuşalım.”', to: 'c3', set: 'pazarlik' },
        { t: '“Kira artışı TÜFE’yle sınırlı. Bunu yazılı isteriz.”', to: 'c3', set: 'yasa', guven: { nevzat: -1 }, toast: 'Tolga’nın sakızı durdu.' },
        { t: 'Zarfı al. Hiçbir şey söyleme.', to: 'c3', set: 'sus_kabul', guven: { ece: +1 } }] },

    c3: { set: 'apartman', on: ['ece', 'tolga'], lines: [
      ['tolga', 'Yirmi iki. Güzel rakam. Ama piyasa öyle konuşmuyor. Ben konuşmuyorum, piyasa konuşuyor. Otuz iki diyelim. Size özel. Amcamın hatırına.', 'pazarlik'],
      [N, 'Otuz sekizden otuz ikiye, tek cümlede altı bin; demek rakam hiçbir zaman gerçek değildi. Ne söylersen söyle cebinde bir rakam daha var, ve Nevzat Bey bunu duyunca bıyığı titriyor.', 'pazarlik'],
      ['tolga', 'TÜFE. Tabii. Yasayı bilen kiracı. Ne güzel. Ben de bilirim. İhtiyaç nedeniyle tahliye de yasada var. Amcamın yeğeni evlenecek mesela. Yasada her şey var.', 'yasa'],
      [N, 'Nevzat Bey başını kaldırıp “Yeğenim kim, evlenen?” diye soruyor. Tolga gülüyor: “Örnek amca, örnek.” Ama yüzü hiç de örnek bir yüz değil.', 'yasa'],
      [N, 'Zarfı alıyorsun; ağır değil ama elinde ağır. Tolga memnun, “İşte böyle” diyor, “kibar insanlar.” Ece sana bakıyor ve bakışının teşekkür mü, özür mü olduğunu ayıramıyorsun.', 'sus_kabul'],
      [N, 'Tolga önden iniyor, Nevzat Bey arkadan, bastonu her basamakta üç kez vurarak. Sen kapının önündesin, Ece arkanda, ve ikinci katta Saniye Teyze’nin kapısı ardına kadar açılıyor.'],
      ['saniye', 'Tolga. Selamın yok mu? Camımı iki kez kırdın, bir selamı çok mu görüyorsun bana?'],
      ['tolga', 'Saniye Teyze! Maşallah, hâlâ dimdik. Sizin daireye de bakarız bir gün. Bu binada değer var. Sizin daire mesela, avlu tarafı, sessiz. Turistler sessizliği sever.'],
      [N, 'Saniye Teyze kapıyı kapatmıyor, Paşa ayaklarının dibinde kuyruğunu kabartmış. Teyze defterini çıkarıp Tolga’nın gözünün önünde, yavaşça ve büyük harflerle bir şey yazıyor; resmi tutanak gibi.'],
      [N, 'Bir kat aşağıda Tolga’nın telefonu çalıyor ve bu bina her sesi yukarı taşıdığı için konuşması merdivende yankılanıyor: “Amca imzalar. Merak etme. Yıl sonuna kadar boşalır. Fotoğraflar hazır.”'],
      [N, 'Fotoğraflar hazır. Aşağıda kapı kapanıyor, merdiven ışığı sönüyor ve karanlıkta yalnızca Ece’nin kısa, sık nefesini duyuyorsun.'],
      ['ece', 'Otuz sekiz. Ya da otuz iki. Fark etmez. Ben bu ayki dokuzu zor buldum. Ben... giderim. Başka bir ev bulurum. Sen kalabilirsin. Senin annen var, yardım eder.'],
      [N, 'Ece’nin sesi düz, kararını vermiş gibi; ama tişörtünün ucunu büküp tutan elleri titriyor ve unlu avuç izi buruşuyor.'],
      ['ece', 'Ve evet. Doktor hanım. Annem öyle biliyor. Kefil o. Tolga da öyle biliyor. Sen de... Sen ne biliyorsun bilmiyorum. Ama bir şey biliyorsun. Gözünden anlıyorum.'],
      [N, 'Ece’nin arkasında, açık kalmış kapıdan bir buçuk yıldır kimsenin görmediği oda görünüyor: düzgün bir yatak ve bir masa. Masada kenarları yıpranmış kalın kitaplar var: anatomi, fizyoloji, farmakoloji.'],
      [N, 'Kitapların üstünde uzun süredir açılmadıklarını söyleyen ince bir toz tabakası var. En üsttekinin sırtına rengi solmuş bir post-it yapıştırılmış: “Son bir sınav.”'],
      [N, 'Ece bakışını yakalayıp arkasına uzanıyor ve kapıyı yavaşça kapatıyor; kimse kimseyi utandırmadan.'],
      [N, 'Merdiven ışığının düğmesine basıyorsun ve Ece ışıkta gözlerini kısıyor. Ağladı mı? Hayır; bu, ağlamamak için çok çalışmış birinin yüzü.'],
      [N, 'Işık otuz saniye yanar, Saniye Teyze öyle demişti. O otuz saniyede bir şey söylemelisin ve o şey bu evin geri kalanını belirleyecek, baskı yok tabii.']],
      ipucu: 'Birlikte direnmek iki kişiyi tek bir kapıya kilitler. Ayrı durmak kapıları açık bırakır. Doğruyu istemek ise önce bir bedel ister.',
      choices: [
        { t: '“Kimse gitmiyor. Birlikte direneceğiz.”', to: 'c4', set: 'birlikte', guven: { ece: +1 }, toast: 'Işık söndü. Ece karanlıkta “Tamam” dedi.' },
        { t: '“Haklısın, bu senin sorunun. Ben kendi payımı düşüneceğim.”', to: 'c4', set: 'ayri', guven: { ece: -1 } },
        { t: '“Önce bana doğruyu söyle. Gece nerede çalışıyorsun?”', to: 'c4', set: 'dogru_iste' }] },

    c4: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', on: ['ece'], lines: [
      [N, 'Işık sönüyor ve karanlıkta Ece’nin eli bir saniyeliğine koluna dokunup çekiliyor. “Birlikte” diyor, kelimeyi ilk kez duyuyormuş gibi, “tamam, bir deneyelim.”', 'birlikte'],
      [N, 'Ece başını sallıyor: “Doğru, herkes kendi payını düşünür.” Kapısına yürüyüp iki kez kilitliyor ve bu sefer kilidin sesi kulağına çok daha yüksek geliyor.', 'ayri'],
      [N, 'Ece sana uzun uzun bakarken ışık sönüyor ve cevabı karanlıktan geliyor: “Söyleyeceğim. Ama bugün değil. Bugün bir şey daha kaldıramam.” Kapısı kapanıyor, kilit bir kez dönüyor.', 'dogru_iste'],
      [N, 'Öğle oldu ve zarf mutfak masasında, açılmadan duruyor. Açmasan da içinde ne yazdığını biliyorsun; üstünde Ece’nin ve senin adın bilgisayar harfleriyle yan yana.'],
      [N, 'İlk gün okumadan imzaladığın kira sözleşmesini çıkarıp bu kez okuyorsun. Madde 4: “Kiracı, kiralananı kısmen ya da tamamen başkasına kullandıramaz.” Madde 9: “Kefil: Hülya Demir. Annesi.”'],
      [N, 'Ece’nin adının altında kefil olarak Hülya Demir, Bursa kodlu bir telefon numarası ve bir adres var. Bir de sözleşmenin kenarına el yazısıyla eklenmiş bir not: “Kızım tıp fakültesi 6. sınıf, intern doktor.”'],
      [N, 'Tolga’nın yazılı isteme sözüne cevabı zaten hazırmış. Kâğıt Nevzat Bey’in dili demiştin; Tolga da bu dili konuşuyor, hem de senden çok daha akıcı.', 'yazili'],
      [N, 'Nevzat Bey’in anahtarlığındaki kırmızı iplikli anahtar aklına geliyor: “Başka kimse yok. Olmaması lazım.” Tolga bu sabah anahtarlığa bir kez bile bakmadı; belki de bakmasına gerek yoktu.', 'anahtar_sor'],
      [N, 'Sonunda zarfı açıyorsun; içinde antetli tek bir sayfa, köşede anahtar, ev ve yukarı ok. “Sayın kiracılar, 1 Ocak itibarıyla aylık kira bedeli 38.000 TL olarak güncellenecektir. Kabul etmemeniz halinde...” Gerisini okumuyorsun.'],
      [N, 'Ama sayfanın arkası boş değil; kurşun kalemle aceleyle karalanmış, Tolga’nın kendine yazdığı bir not var: “6 numara, fotolar tamam. 5 numara? Duvar sorunu.” Duvar sorunu, yani Umut’un duvarı.'],
      [N, 'Telefonun titriyor, Umut: “Bugün beşte iskelede vapur düdüğü kaydı yapacağım. Akşamüstü düdükleri başka olur. Gelmek ister misin? Ekipman taşımaya yardım. Yani... gel.”'],
      [N, 'Bir dakika sonra yine titriyor, bu sefer Ege: “Ortak! Proje için iskele sesleri lazım! Beşte Kadıköy iskelesinde misin? Simit benden. Ciddi ol, bu bir ders.”'],
      [N, 'İkisi de beşte, ikisi de iskelede, ikisi de aynı düdüğü kaydetmek istiyor. Telefonu masaya bırakıyorsun ve ekranda alt alta duran iki mesaj sabırla cevabını bekliyor.'],
      [N, 'Balkonların arasındaki boşluktan Umut’a bir çay uzatmıştın ve o bardağı hâlâ geri vermedi. Korkuluğunda duruyor, içine de bir dal nane koymuş.', 'umut_cay'],
      [N, 'Ege’yle merdiveni kaydetmek için sözleşmiştiniz. Dün akşam kırk iki basamağı çizip yollamış, her basamağın üstünde bir nota var.', 'ege_merdiven'],
      [N, 'Kafede ikisini tanıştırmıştın, şimdi ikisi de aynı düdüğün peşinde. Tesadüf mü? Kadıköy’de tesadüf yoktur derler, herkes herkesi bir yolunu bulup bulur.', 'tanistir'],
      [N, 'Telefon bir kez daha titriyor, bu sefer annen, ve yazılı; annen yazmayı sevmez, yazıyorsa iş ciddidir. “Teyzen dedi ki Kadıköy’de kiralar ikiye katlanmış. Doğru mu? Sana ne kadar dediler?”'],
      [N, 'Annen nereden biliyor? Annen her şeyi bilir; teyzenin komşusunun oğlu emlakçıymış, bütün Türkiye tek bir apartman ve bütün emlakçılar aynı merdivende. Cevap yazmıyorsun, annen de üç nokta bekliyor ama üç nokta yok.'],
      [N, 'Bir mesaj daha: “Babana söylemedim. Ama gelirsen evin hazır. Odanı boyattık. Mavi.” Sen dönmeden odanı boyatmışlar; bir oda, bir ihtimal için hazırda bekliyor.'],
      [N, 'Zarf da telefon da masada, Ece’nin kapısı kapalı. Duvarın öbür yanında Umut bir şey düşürüyor, yuvarlanan sesinden bir kablo makarası olmalı. Beşe üç saat var.']],
      ipucu: 'Bir akşamüstü iki kişiye birden verilemez. Ya da verilir ve o akşam üç kişinin akşamı olur.',
      choices: [
        { t: 'Umut’a yaz: “Geliyorum. Ekipmanı ben taşırım.”', to: 'c5', set: 'iskele_umut', guven: { umut: +1 } },
        { t: 'Ege’ye yaz: “Geliyorum. Simit iki tane olsun.”', to: 'c5', set: 'iskele_ege', guven: { ege: +1 } },
        { t: 'İkisine de yaz: “Beşte iskelede. Hep birlikte kaydederiz.”', to: 'c5', set: 'iskele_ucu', toast: 'İki mesaj da okundu. İki cevap da gelmedi.' }] },

    c5: { set: 'iskele', mood: G, on: ['umut?iskele_umut', 'ege?iskele_ege', 'umut?iskele_ucu', 'ege?iskele_ucu'], lines: [
      [N, 'Kadıköy iskelesi, akşamüstü beş; güneş Haydarpaşa’nın arkasına iniyor ve su önce turuncuya, sonra pembeye dönüyor. Vapurlar yanaşıp kalkıyor, her biri ayrı bir tonda düdük çalıyor.'],
      [N, 'Martılar simitçinin tezgâhının üstünde dönüyor ve bir turistin havaya kaldırdığı simidi bir martı kapıp gidiyor. Turist ağlamaya başlıyor, simitçi de ona bedava bir simit uzatıyor; Kadıköy işte böyle bir yer.'],
      [N, 'Umut iskelenin ucuna bir tripod kurmuş, mikrofonu suya dönük, üstünde tüylü bir rüzgârlık. Seni görünce kulaklığını boynuna indirip ağır bir kutu uzatıyor: “Kablolar” diyor, “kalbimin bir parçası.”', 'iskele_umut'],
      [N, 'Ege simitçinin önünde iki simitle bekliyor; birini sana veriyor, öbürünü martılara karşı göğsüne bastırıyor. Elinde kayıt cihazı yok, telefon var: “Telefon da kaydeder” diyor, “profesyoneller abartıyor.”', 'iskele_ege'],
      [N, 'İkisi de orada, iskelenin iki ayrı ucunda: Umut tripodunun başında, Ege simitçinin önünde. İkisi de seni görüp el sallıyor, sonra birbirlerini görüyorlar ve eller aynı anda iniyor.', 'iskele_ucu'],
      [N, 'Ege tripoda yürüyüp simitlerden birini Umut’a uzatıyor. Umut “Teşekkürler, rüzgârlığıma kırıntı dökme” diyor ve Ege kırıntıyı tam rüzgârlığın üstüne döküyor; kaza gibi görünüyor, kaza değil.', 'iskele_ucu'],
      [N, 'Karaköy vapuru yanaşırken uzun, kalın, karnında titreyen bir düdük çalıyor ve herkes susuyor. Kayıt ışığı kırmızı yanıyor; düdük bitince bir saniyelik sessizlik, sonra martılar, sonra insanlar.'],
      ['umut', 'Bu düdük re bemol. Karaköy vapuru hep re bemol. Beşiktaş’ınki daha tiz. Eminönü’nünki biraz bozuk, bir kere söyledim kaptana, gücendi.', 'iskele_umut'],
      [N, 'Umut kulaklığın bir tekini sana uzatıyor, öbürü kendi kulağında; kablo kısa olduğu için iki kafa birbirine yaklaşmak zorunda. Kulaklıkta deniz var ve kaydedilmiş deniz, gerçeğinden daha yakın geliyor.', 'iskele_umut'],
      ['ege', 'Bu düdük lacivert. Sonra bir şerit turuncu. Sonuna doğru biraz mor. Ben bunu çizeceğim. Hocaya da derim: hocam, bu mor, kanıtı yok.', 'iskele_ege'],
      [N, 'Ege defterini açıp düdüğü çiziyor: kalın bir lacivert çizgi, ucunda kıvrılan bir turuncu. Altına iki küçük insan ekliyor; biri simit tutuyor, biri tutmuyor.', 'iskele_ege'],
      [N, 'Umut ve Ege düdük hakkında tartışıyor; biri re bemol diyor, öbürü lacivert, ve ikisi de haklı. İkisi de onay için sana dönüyor, sen simidini yiyorsun, bir martı da simidini istiyor.', 'iskele_ucu'],
      [N, 'Bir noktada ikisi de aynı şeyi fark ediyor: bir balıkçı kayığının motoru vapurun düdüğüyle aynı anda çalışmış. Umut “Bu bir felaket” diyor, Ege “Bu bir şaheser”, hem de aynı anda.', 'iskele_ucu'],
      [N, 'Umut kendi kulaklığını iki eliyle, bir taç takar gibi dikkatle senin başına geçiriyor. Ne sen bir şey dinliyorsun ne de o bir şey çalıyor; ikiniz de yalnızca bekliyorsunuz.', 'iskele_umut'],
      [N, 'Ege simidinin susamlarını tek tek ayıklayıp martılara atıyor. “Pazarlık” diyor, “susamı veriyorum, simidi istemiyorlar. Martılarla anlaşılır, insanlarla anlaşmak zor.”', 'iskele_ege'],
      [N, 'Bir süre konuşmadan oturuyorsunuz; iskelenin tahtaları altınızda hafifçe sallanıyor ve aralarından görünen su önce yeşil, sonra siyah. Bir vapur daha yanaşıyor.'],
      [N, 'Yanındaki kişi sana dönüyor: “Hep çok dikkatlisin. Her şeyi sayıyorsun; basamakları, kavanozları, kilitleri. Ne oluyor o evde? Ya da sende?”'],
      [N, 'Soru basit, cevabı değil. Kayıt ışığı hâlâ kırmızı yanıyor, bir martı tripodun tepesine konuyor ve kimse onu kovmaya kalkmıyor.']],
      ipucu: 'İskelede açılan konu, açtığın kişinin kalbinde nereye konacağını da belirler. Bazen bir sır, bazen bir gülüş daha yakına getirir.',
      choices: [
        { t: 'Evi anlat: reçeli, kapüşonluyu, sesi, Tolga’yı.', to: 'c6', set: 'paylas' },
        { t: 'Anneni anlat: Burak’ı, bankayı, “dön gel”i.', to: 'c6', set: 'aile_ac', guven: { umut: +1, ege: +1 } },
        { t: '“Bende bir şey yok. Yalnızca dikkatli birini arıyorum.”', to: 'c6', set: 'flort', guven: { umut: +1, ege: +1 }, toast: 'Martı havalandı. Kimse fark etmedi.' }] },

    c6: { set: 'iskele', mood: G, on: ['umut?iskele_umut', 'ege?iskele_ege', 'umut?iskele_ucu', 'ege?iskele_ucu'], lines: [
      [N, 'Anlatıyorsun, kavanozdan başlayarak: yıkanmış, ters çevrilmiş, “Teşekkür ederim.” Sonra kapüşonlu, koku, sabah on biri on iki geçe gelen ses, Tolga ve otuz sekiz bin.', 'paylas'],
      [N, 'Dinleyen bir kez bile sözünü kesmiyor ve sonunda yalnızca tek bir şey soruyor: “Peki teşekkür eden kim?” Bunu sen de bilmiyorsun ve aklını en çok kurcalayan sorunun bu olduğunu tam o anda anlıyorsun.', 'paylas'],
      [N, 'Annenden söz ediyorsun; sesli mesajlarından, teyzenden, Burak’ın kadrosundan, babanın sandalyeye bakışından. Ağzından çıkınca hepsi biraz küçülüyor, ama ağırlığından hiçbir şey kaybetmiyor.', 'aile_ac'],
      [N, 'Dinleyen gülümseyip “Benimki de öyle” diyor ve kendi ailesini kısaca anlatıyor; bir beyaz eşya dükkânı ya da bir kupa. Herkesin bir “dön gel”i var demek.', 'aile_ac'],
      [N, 'Cümle havada asılı kalıyor: dikkatli birini arıyorum. Yanındaki kişi bir an ne diyeceğini bilemiyor, sonra gülüyor ve kulakları kızarıyor; martı da durumu anlamış gibi tripoddan havalanıyor.', 'flort'],
      ['umut', 'Ben dikkatliyim. Bir öksürüğü, bir nefesten ayırırım. Bir sesi milisaniyesine kadar keserim. Bu bir referans mektubu sayılır mı?', 'iskele_umut'],
      ['ege', 'Ben hiç dikkatli değilim. Ama dikkatli insanları çizmeyi severim. Kaşlarını çatarken. Şimdi çattığın gibi. Dur, çizeceğim.', 'iskele_ege'],
      [N, 'Su tahtaların arasında şapırdıyor, babasının omzundaki bir çocuk martılara el sallıyor. Bir kadın telefonda “Geliyorum, vapurdayım” diyor, daha vapura binmemiş; Kadıköy herkese birkaç dakikalık yalan hakkı tanır.'],
      [N, 'Sonra gözün bir şeye takılıyor: iskelenin girişinde, turnikelerin yanında, simitçinin tezgâhının önünde ince, uzun, on yedi on sekiz yaşlarında biri duruyor. Üstünde bir kapüşonlu var.'],
      [N, 'Gri bir kapüşonlu, kolları dirseklerden incelmiş, göğsünde soluk ama buradan bile okunan bir logo: fakültenin logosu. Senin kapüşonlun.'],
      [N, 'Çocuk avucundaki bozuklukları sayıp simitçiye uzatıyor. Simitçi saymadan alıyor, bir simit, sonra bir tane daha veriyor, ikincisi ikram; çocuk başıyla teşekkür ediyor.'],
      [N, 'Çocuk simidi ikiye bölüp yarısını kapüşonlunun cebine, yani senin cebine koyuyor. Öbür yarısını yürürken, çok aç biri gibi hızlı hızlı yiyor.'],
      [N, 'Kapüşonu başında, saçları alnına düşmüş, yüzünü tam seçemiyorsun. Bir an dönüp iskeleye bakıyor ama gözleri seninkileri bulmuyor; seni tanımıyor. Peki sen onu tanıyor musun?'],
      [N, 'Ece’nin telefonundaki fotoğraf aklına geliyor: bisikletin üstünde, dişleri seyrek, gri kapüşonlu bir çocuk. O çocuk on yaşındaydı, bu on yedi; aynı kaşlar mı, bu uzaklıktan bilemezsin.'],
      [N, 'Çocuk rıhtım boyunca Yeldeğirmeni’ne doğru yürüyüp kalabalığa karışıyor ve her adımda biraz daha küçülüyor. Bir otobüs geçerken onu bir an saklıyor.'],
      [N, 'Yanındaki kişi bakışını takip edip “Ne oldu?” diye soruyor. Çocuk otobüsün arkasından yeniden beliriyor ve köşeye yaklaşıyor; üç saniye, belki dört.']],
      ipucu: 'Koşan biri kalabalıkta iz bırakır ama gürültü de yapar. Bir fotoğraf sessizdir. Bırakmak ise bazen bir kapıyı açık tutar.',
      choices: [
        { t: 'Koş. Peşinden git.', to: 'c7', set: 'kovala', delil: 'kapusonlu' },
        { t: 'Telefonu kaldır, yakınlaştır, fotoğraf çek.', to: 'c7', set: 'foto_cek', delil: 'kapusonlu' },
        { t: 'Bırak. Simidini yiyen birinin peşine düşülmez.', to: 'c7', set: 'birak', guven: { ece: +1 } }] },

    c7: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Koşuyorsun, turnikelerin yanından, simitçinin önünden; kalabalık omuzlardan, çantalardan ve bir bebek arabasından örülmüş bir duvar. Köşeye vardığında çocuk yok, yalnızca yerde bir otobüs bileti var: Bursa, İstanbul, tek yön.', 'kovala'],
      [N, 'Bileti alıyorsun; tarihi üç hafta önce, senin taşındığın haftadan bir gün önce. Tek yön, dönüş yok. Arkanda biri nefes nefese adını söylüyor, peşinden koşmuş.', 'kovala'],
      [N, 'Telefonu kaldırıp yakınlaştırıyorsun, görüntü titriyor ama çekiyorsun ve çocuk köşeyi dönüyor. Fotoğrafta yüz bulanık, ama göğüsteki logo net; bir de ayakkabılar, eski, beyaz spor ayakkabılar.', 'foto_cek'],
      [N, 'Fotoğraftaki ayakkabılar spor ayakkabı, makosen değil; gardırobun önündeki izi bırakan ayaklar bunlar değil. O halde kapüşonluyu alan iki kişi mi var, yoksa kapüşonlu iki kez mi el değiştirdi?', 'foto_cek'],
      [N, 'Bırakıyorsun ve çocuk köşeyi dönüp gidiyor, kapüşonlun da onunla birlikte. İçinde tuhaf bir rahatlık var; kapüşonlun en azından birini ısıtıyor, simidinin yarısını saklayan birini.', 'birak'],
      [N, 'Yanındaki kişi nefes nefese sana yetişip “Kim o?” diye soruyor. Bilmiyorsun; ama kapüşonlunu biliyorsun, ve simidinin yarısını cebine koyan birinin aç olduğunu da.', 'kovala'],
      [N, 'İskeleden ayrılırken arkana bakıyorsun, vapur kalkıyor ve düdüğü çalıyor; kime sorduğuna göre re bemol ya da lacivert. Akşamın geri kalanı bu iki kelimenin arasında bir yerde geçecek.'],
      [N, 'Gece eve dönüyorsun ve merdivenin başında elinde Paşa’nın mama kabıyla Saniye Teyze’yi buluyorsun. Seni görünce kabı yere bırakıyor; Paşa kaba değil, sana geliyor, ki bu bir kedi için büyük bir taviz.'],
      ['saniye', 'Ece kız akşam çıkmadı, {kh}. Hep yedide çıkar. Hızlı adım. Bu akşam çıkmadı. Ama evde de değil. Ben iki kez kapıyı dinledim. Ses yok. Ne giriş var ne çıkış. Defterimde boşluk var.'],
      [N, 'Saniye Teyze defterini açıp bugünün sayfasını gösteriyor: “Saat 10: T., N., usta. 11.30: T. çıktı, N. çıktı. 17.00: altı numara çıktı.” Yani sen. Sonra koca bir boşluk; Ece’nin ne çıkışı var ne girişi.'],
      [N, 'Defterin kenarında kurşun kalemle küçük bir not daha var: “T. merdivende telefonda: fotolar hazır.” Saniye Teyze her şeyi duyar, duymadığını da yazar; bu sefer duymuş.'],
      ['saniye', 'Ben bu kızı merak ediyorum, {kh}. Bir buçuk yıldır sabahları kapıma sıcak ekmek bırakır. Bu sabah bırakmadı. Ekmek gelmeyince insan anlıyor; birinin bir şeyi değişmiş.'],
      [N, 'Kapını açıyorsun; Ece’ninki kapalı. Kural 2’yi ilk kez bozup çalıyorsun, cevap yok. Kolu indiriyorsun, kilitli; arıyorsun, telefonu kapalı; mesaj atıyorsun, tek gri tik.'],
      [N, 'Saat on bir. Gece Fırını, Ece’nin ekmek kokusu, unlu parmakları, avucundaki yanıklar ve o dil sürçmesi, “Hastanede misin.” Montunu alıp kapıyı iki kez kilitliyorsun.'],
      [N, 'Gece Yeldeğirmeni’nin sokakları bomboş; duvar resmindeki kadının kapalı gözleri, balina, “Burada da biri yaşıyor.” Fırının vitrini buğulu ve sarı, arka kapısı açık, un kokusu sokağa taşıyor.'],
      [N, 'Tahta kasaların yanında bir an duruyorsun; içeri girmek bir sınırı geçmek, Ece’nin izin vermediği bir kapıdan onun gece hayatına girmek demek. Ama Ece’nin telefonu kapalı ve Ece eve gelmedi.'],
      [N, 'İçeride iri yarı, beyaz önlüklü, beyaz bıyıklı bir adam kollarında bir tepsi ekmekle duruyor; fırının ağzı açık, içi turuncu. Seni görünce tepsiyi bırakmadan başıyla “Buyur” diyor.'],
      [N, 'Bu, ekmekler yanıyor diye bağıran ses olmalı, Cemal Abi. Hamurcu tezgâhı boş, bonesi bir çiviye asılı; bone çivide, sahibi bilinmez bir yerde.'],
      [N, 'Cemal Abi tepsiyi rafa sürüp ellerini önlüğüne siliyor ve seni baştan aşağı süzüyor. “Ekmek mi? Kapalıyız, gece toptan çıkıyoruz.” Ama gözleri bambaşka bir şey soruyor: sen kimsin?']],
      ipucu: 'Bir fırıncıya kim olduğunu söylemek, Ece’nin sırrına girmenin anahtarıdır. Yalan söylemek kapıyı açar ama arkasında bir borç bırakır.',
      choices: [
        { t: '“Ece’yi arıyorum. Ev arkadaşıyım. Eve gelmedi.”', to: 'c8', set: 'firin_durust', guven: { ece: +1 } },
        { t: '“Ece’nin kuzeniyim. Ailesi merak ediyor.”', to: 'c8', set: 'firin_kuzen', guven: { ece: -1 } },
        { t: 'Bir kâğıda “Ece, evde bekliyorum” yaz, bonesinin yanına bırak.', to: 'c8', set: 'firin_not' }] },

    c8: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Cemal Abi’nin yüzü yumuşuyor. “Ev arkadaşı” diyor, “kayıp kart hattı.” Karnından kocaman bir kahkaha atıyor: “İlk gün bana da bir şey anlattı. Sonra hamuru gördüm. Hamur yalan söylemez.”', 'firin_durust'],
      [N, 'Cemal Abi’nin yüzü bir kepenk gibi iniyor. “Kuzen” diyor, “ailesi.” Ellerini önlüğüne çok yavaş siliyor: “Ailesine söyle, Ece iyi. Hastanede, nöbette.” Yalanı ezbere biliyor; demek daha önce başkalarına da söylemiş.', 'firin_kuzen'],
      [N, 'Kâğıdı bonenin yanına iliştiriyorsun; Cemal Abi okuyup sana bakıyor. “Evde bekliyorum” diyor yüksek sesle, “Ece’nin bir evi var demek, bekleyeni var. İyi.” Kâğıdı özenle katlayıp kendi cebine koyuyor.', 'firin_not'],
      [N, 'Cemal Abi fırının ağzını kapatınca turuncu ışık bir anda kayboluyor ve fırın küçülüp kararıyor. Kendisi bir tabureye oturup ayağıyla sana da bir tabure itiyor.'],
      [N, '“Bir buçuk yıldır burada” diyor, “gece onda gelir, sabah altıda çıkar. Hamuru benden iyi yoğurur, ben otuz yıldır yoğururum. Elleri sıcak. Doktor elleri, derdim ona. Gülmezdi.”'],
      [N, 'Bir somunu ikiye bölüyor, içinden buhar yükseliyor, ve hayır demene fırsat vermeden yarısını sana uzatıyor. “Ye” diyor, “ekmek reddedilmez, bu fırının kuralı.”'],
      [N, 'Ekmek sıcak, kabuğu çıtır, içi yumuşacık. Ece’nin eve getirdiği, menemenle yediğiniz ekmek bu; Ece’nin elleriyle yoğrulmuş ekmek.'],
      [N, 'Cemal Abi bir süre konuşmuyor, fırının taşından gelen ısı yüzüne vuruyor. Sonra çok alçak sesle, sanki fırın dinliyormuş gibi, konuşmaya başlıyor.'],
      [N, '“Bugün aradı, gelemem dedi. Kardeşi hastaymış, ateşi varmış.” Sonra ağzından kaçanı duymuş gibi duraksıyor: “Kuzeni. Kuzeni. Ben karıştırdım, yaşlandım.”'],
      [N, 'Kardeşi. Ece’nin telefonundaki çocuk, kuzenim Bursa’da dediği; iskeledeki kapüşonlu çocuk; Bursa, İstanbul, tek yön. Parçalar daha yerine oturmuyor, ama birbirlerine yaklaşıyor.'],
      [N, 'Fırının arka duvarında bir un firmasının takvimi asılı ve bazı günler kırmızı kalemle işaretlenmiş: perşembeler, her birinin yanında küçük bir nota. Cemal Abi bakışını takip ediyor.'],
      [N, '“Perşembeleri erken çıkar” diyor, “şu köşedeki bara, Arka Oda’ya gider, şarkı söyler. Para için değil; bir bira verirler, bir de alkış. Onun için alkış ekmekten değerli.” Bunu bir baba gibi gülümseyerek söylüyor.'],
      [N, 'Bir kese kâğıdına üç somun, bir de içinde dünden kalma iki poğaça olan küçük bir kutu koyup sana uzatıyor. “Ece’ye götür. Yemek yemiyor bu kız; kendine değil, başkasına ayırıyor.”'],
      [N, 'Kese kâğıdı elinde sıcacık duruyor ki telefonun titriyor. Umut: “Neredesin? Tavanda ses var. Senin tarafında, yukarıda. Biri öksürüyor, uzun uzun. İnsan öksürüğü bu, eski ev öksürüğü değil.”'],
      [N, 'Bir mesaj daha: “Ben öksürük keserim, öksürük tanırım. Bu ateşli bir öksürük. Genç biri.” Umut sesi tanıyor, sen de kâğıttaki sıcaklığı.'],
      [N, 'Cemal Abi telefona bakışını görüyor ve bir şey anlıyor, ama ne anladığını söylemiyor. Yalnızca “Git” diyor, “ama yavaş git, kimseyi korkutma. Korkan insan kaçar, kaçan insan da geri gelmez.”'],
      [N, 'Cemal Abi’nin elleri dizlerinde; parmak boğumları kalın, tırnaklarının altında hamur. Bu eller otuz yıldır her gece aynı işi yapıyor, Ece’ninkiler de bir buçuk yıldır; doktor elleri.'],
      [N, 'Kalkıyorsun. Sözleşmedeki numarayı bu sabah, ne olur ne olmaz diye kaydetmiştin: Hülya Demir, kefil, annesi. Tek tuşla arayabilirsin; ya da eve koşarsın, ya da bir soru daha sorarsın.']],
      ipucu: 'Bir anneyi aramak bir kapıyı kırmaktır; içeride kim varsa korkar. Eve koşmak hızlıdır. Bir soru daha ise ipin ucunu sağlamlaştırır.',
      choices: [
        { t: 'Eve koş. Kese kâğıdını sıkıca tut.', to: 'c9', set: 'eve_kos', guven: { umut: +1 } },
        { t: '“Cemal Abi, kardeşi kaç yaşında? Ne zamandır burada?”', to: 'c9', set: 'cemal_sor' },
        { t: 'Hülya Demir’in numarasını ara.', to: 'c9', set: 'hulya_ara', guven: { ece: -2 } }] },

    c9: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Koşuyorsun; gece yarısı Yeldeğirmeni’nin sokakları bir labirent, sağ, sol, balina, kapalı gözler. Kese kâğıdı göğsünde, ekmekler hâlâ sıcak, apartmanın kapısı yine bir kâğıtla aralık.', 'eve_kos'],
      [N, 'Cemal Abi bir süre düşünüyor. “On yedi” diyor sonunda, “üç haftadır. Bir gece Ece’nin peşinden buraya geldi, ayakkabısı yırtık, sırtında çanta. Ben bir şey sormadım, sen de sorma. Ama yemek götür.”', 'cemal_sor'],
      [N, 'Telefon bir, iki, üç kez çalıyor ve bir kadın açıyor: “Alo? Alo, kim o? Ece? Ece, sen misin kızım?” Sesi önce uykulu, sonra birden tetikte. Ağzını açıyorsun, hiçbir şey çıkmıyor; kadın üçüncü kez “Ece?” diyor.', 'hulya_ara'],
      [N, 'Kapatıyorsun ve bir saniye sonra ekranda Hülya Demir beliriyor, geri arıyor, bir kez, iki kez. Ne açıyor ne kapatıyorsun; telefon cebinde titreyerek eve kadar sana eşlik ediyor.', 'hulya_ara'],
      [N, 'Apartmanın önünde durup yukarı bakıyorsun: üçüncü katta karanlık balkonun, yanında içeriden mavi ekran ışığı vuran Umut’un balkonu. Ve ikisinin de üstünde, saçağın altındaki o küçük pencere.'],
      [N, 'İlk gece o pencerede bir ışık gördüğünü sanmış, göz yanılsaması demiştin. Şimdi ışık yok, ama camın arkasına bir şey asılmış; battaniye mi, kapüşonlu mu, karanlıkta bir gölge.'],
      [N, 'Kırk iki basamağı merdiven ışığına basmadan, karanlıkta çıkıyorsun, artık ezberledin. Kutunun açıldığı, biraz gıcırdayan otuz dokuzuncu basamağa basmadan geçiyorsun.'],
      [N, 'Üçüncü kat: senin kapın, Umut’un kapısı ve aralarında iki dondurma çubuklu saksı. Umut’un kapısı aralık, içerisi karanlık, ama biri kapının arkasında dinliyor; bir parmak kapının kenarında.'],
      [N, 'Yukarı, çatı arasının dar merdivenine bakıyorsun; tozlu son basamakların ortasında o yol. Demir kapının altından ince bir ışık sızıyor, sarı değil, mavi; bir telefon ekranı ya da şarj aleti ışığı.'],
      [N, 'O yeni, parlak asma kilidi daha önce görmüştün; şimdi açık ve halkasından sarkıyor. Kapı kapalı, ama kilitli değil.', 'cati_bak'],
      [N, 'Saniye Teyze’nin defterinde salı ve perşembe sabahları bir “yukarı” oku vardı, makosenli biri için. Peki geceleri kim çıkıyor yukarı? Saniye Teyze geceleri uyur, defter de.', 'saniye_defter'],
      [N, 'Merdiveni çıkıyorsun, üç basamak, dört, ve kapının önündesin. İçeriden bir öksürük geliyor; Umut haklıymış, uzun, derin, ateşli, genç bir göğüsten. Sonra çok yakından, çok alçak bir kadın sesi.'],
      ['ece', 'Şunu iç. Hepsini. Yarısını değil, hepsini. Ateşin otuz dokuz. Yarın sabah hâlâ böyleyse seni... seni bir yere götürürüm.'],
      [N, 'Ece’nin sesi bu; seninle on dört dakika konuşan, “Kapım kapalıysa çalma” diyen ses. Şimdi gece yarısı bir çatı arasında birine ilaç içiriyor.'],
      [N, 'Başka bir ses geliyor, genç, kırık, ateşten kısılmış bir erkek sesi: “Abla. Ev arkadaşın beni gördü. İskelede. Kapüşonluyu tanıdı. Bana baktı.” Bir sessizlik. “Bana baktı abla.”'],
      [N, 'Abla. Kuzen değil, abla. Ece’nin sesi bir an gelmiyor, sonra yalnızca “Sus. Biri var.” Işık sönüyor, mavi şerit kayboluyor ve kapının ardında iki insan nefesini tutuyor.'],
      [N, 'Sen de nefesini tutuyorsun; elinde Cemal Abi’nin kese kâğıdı, ekmekler hâlâ ılık ve kokuları kapının altından içeri sızıyor olmalı. Ece bu kokuyu tanır. Bir adım geri atabilirsin, ya da bir adım ileri.']],
      ipucu: 'Kapıyı çalmak bir sırrı ikiye böler. Dinlemek onu bütün tutar ama sana ait olmaz. Bir kese ekmek ise bazen bir cümleden çok şey söyler.',
      choices: [
        { t: 'Kapıyı yavaşça çal. Üç kez.', to: 'c10', set: 'cati_cal' },
        { t: 'Kıpırdama. Dinlemeye devam et.', to: 'c10', set: 'cati_dinle', guven: { ece: -1 } },
        { t: 'Kese kâğıdını kapının önüne bırak. Üstüne yaz: “Cemal Abi’den. Ben aşağıdayım.” İn.', to: 'c10', set: 'cati_not', guven: { ece: +1 }, toast: 'Kapının ardında biri ağladı. Çok kısa.' }] },

    c10: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', mood: 'safak', son: true, on: ['ece?cati_cal'], lines: [
      [N, 'Üç tık; duvar dilinde kayıttayım demek, burada hiçbir anlamı yok. Kapı bir parmak aralanıyor ve Ece’nin kıpkırmızı gözlü yüzü aralığı tamamen kaplıyor, arkasını göremiyorsun.', 'cati_cal'],
      ['ece', 'Lütfen. Sabah. Sabah her şeyi anlatacağım. Şimdi değil. O hasta. Lütfen in. Kimseye söyleme. Lütfen.', 'cati_cal'],
      [N, 'Kese kâğıdını aralıktan uzatıyorsun; Ece alıp kokluyor ve bir an gözlerini kapatıyor. “Cemal Abi” diyor. Kapı kapanıyor ve kilit içeriden takılıyor.', 'cati_cal'],
      [N, 'Kıpırdamıyorsun; içeride çıt yok, bir dakika, iki, beş. Sonra öksürük yeniden başlıyor, bir yastığa ya da bir kapüşonlunun koluna bastırılmış, senin kapüşonlunun koluna. Sırtını kapıya dönüp aşağı iniyorsun.', 'cati_dinle'],
      [N, 'Kese kâğıdını üstüne kalemle bir şey yazıp kapının önüne bırakıyor ve otuz dokuzuncu basamağa basmadan iniyorsun. Kapının ardından tek, kısa, sonra bastırılmış bir hıçkırık geliyor.', 'cati_not'],
      [N, 'Evdesin, ışıkları yakmadan karanlık mutfakta oturuyorsun. Buzdolabı uğulduyor ve tavanın üstünde bir yerde iki insan var, biri ateşler içinde.'],
      [N, 'Duvardan tek bir tık geliyor, sonra bir mesaj: “İyi misin?” Umut. “Bilmiyorum” diye yazıyorsun. Duvar bir kez daha, tek sefer tıklıyor; iyi geceler, ya da buradayım.'],
      [N, 'Bir şey yapmak istiyorsun, herhangi bir şey. Kalkıp bir tencereye su koyuyorsun ve annenin her hastalıkta yaptığını yapıyorsun: dolabın en dibinde unutulmuş bir kavanoz tarhanayı kaynatıyorsun.'],
      [N, 'Tarhananın ekşi, sıcak kokusu, annenin mutfağının kokusu, bütün evi dolduruyor. Bir termosa doldurup merdivene açılan kapının önüne, yukarı bakacak şekilde bırakıyorsun.'],
      [N, 'Yarım saat sonra termos gitmiş ve merdivende tek bir ses duymadın. Biri sessizce gelip almış, teşekkür etmeden; ya da etmiş, çünkü yerinde büyük, yuvarlak, eğri harflerle bir kâğıt var: “Annem de yapardı.”'],
      [N, 'Saat üç, sonra dört, ve Ece inmiyor, kapısı kapalı ve kilitli. Tavandan arada bir tahta gıcırtısı, bir şişe kapağı, bir fısıltı geliyor, sonra uzun bir sessizlik.'],
      [N, 'Zarf hâlâ mutfak masasında, otuz sekiz bin, yanında da sözleşme. Kefil: Hülya Demir. Madde 4: Kiracı, kiralananı başkasına kullandıramaz. Çatı arası kiralananın parçası mı, avukat olsan bilirdin.'],
      [N, 'Umut’un duvarı arada bir tek bir kez tıklıyor, bir saat sonra bir kez daha; bir nöbet bu. Sen mutfakta, o duvarın öbür yanında, ikiniz de uyumuyorsunuz ve ikiniz de bunu biliyorsunuz.'],
      [N, 'Telefonunda bir cevapsız arama daha, saat dört on bir, Hülya Demir. Ardından bir mesaj: “Kimsiniz? Kızımın numarasından değil, sizin numaranızdan aradınız. Ece’yle mi ilgili? Lütfen arayın.”', 'hulya_ara'],
      [N, 'Ece’nin kitapları aklına geliyor, anatomi, fizyoloji, farmakoloji, ve solmuş “Son bir sınav” post-it’i. Ateşi otuz dokuz olan bir genç, yanında da ona ilaç içiren, tıp kitaplarını tozlandırmış bir abla.'],
      [N, 'Ece bir doktor değil, ama bu gece bir çatı arasında bir doktorun yapacağı her şeyi yapıyor: ateşi ölçüyor, ilacı saatinde veriyor, yarısını değil, hepsini içiriyor.'],
      [N, 'Pencereden yanıp sönen sokak lambasına bakıyorsun, şafak sökmek üzere. Fırın sabah altıda kapanır, ama Ece bu sabah fırından gelmeyecek; yukarıdan inecek.'],
      [N, 'Buzdolabının kapağında Ece’nin kuralları duruyor. Kural 3: Gece dörtte gelirsem bir şey sorma. Dört geçti ve Ece gelmedi; sorulacak bir şey yok, yalnızca beklenecek.'],
      [N, 'Saat beşi on iki geçe telefonun titriyor: Ece’den uzun, noktalama işaretleri titizlikle yerleştirilmiş tek bir mesaj. Bir kez okuyorsun, sonra bir kez daha.'],
      [N, '“Bana bir şey olursa annem arayacak. Ona hiçbir şey söyleme. Hiçbir şey. Ne fırını, ne çatıyı, ne onu. Lütfen. Sabah anlatacağım. Söz. Bu evde verilen ilk söz bu.”'],
      [N, 'Bir saniye sonra bir fotoğraf geliyor: boş bir kese kâğıdı, yanında iki ekmek kabuğu ve ince, uzun parmaklı, ateşten kızarmış bir el. Başparmağı havada.']],
      gelecek: 'Sabah Ece aşağı iniyor, ama tek başına değil. Ve Ece’nin anlatacağı ilk şey çatı arasındaki çocuk değil: Gece Fırını, yarım kalmış bir tıp fakültesi ve annesinin iki hafta sonraki ziyareti.' }
  }
};
