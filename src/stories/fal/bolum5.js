import { N } from '../_ortak.js';

// Fincandaki Büyü · 1. sezon · Bölüm 5: "Pirinç"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: gazinodan dönüş, sahil yolunda Kaan'ın yarım itirafı -> pazartesi okul, Nurhan Hoca'nın dersi ve döküm ->
// öğle bahçe: Ece, Defne ve üç kızlı fotoğraf -> Köpük: Arda, Ece'nin falı, söylenmeyen kelime -> Ece'nin evinde akşam yemeği,
// "yeter" sorusu -> yokuş, Kaan ve Nermin'in penceresi -> gece oda, anneanne.
// Bitiş (son: true): pirinç dileğinin kelimesi kelimesine işleyişi. "Taşınmamız" ertelendi; annesinin taşınması ertelenmedi.
// Ece'nin annesi yarın sabah küçük kardeşi Mert'i alıp İzmir'e tek başına gidiyor. Aile ikiye bölünüyor.
//
// Yeni kurallar (bu bölümde açılır):
// 11. Döküm unutturur, bedelini anıdan alır: dökümde dilek tutan bir kelime değil, bir anı kaybeder.
//     Döküm ailesi Ocak'ın defterini tutar: "Döküm hatırlar ki herkes unutabilsin."
// 12. Pirinç bedelinin kapısı: dilek bitmeden önce söylenen kelime artık "söylenmemiş" sayılmaz. (Arda'nın babaannesinin sözü;
//     finalde Söylenmeyenler sonunun anahtarı.)
//
// YENİ MEKÂN: okul (sınıf, koridor). Mekânlar: sokak (sahil yolu), okul, bahce, kafe, apartman, oda.
// Karakterler (bu bölümün cast'ı): arda, hoca. nermin pencerede görünür, konuşmaz.
// Yeni karakter (sahnede yok, anlatılır): Mert, Ece'nin sekiz yaşındaki kardeşi.
//
// Önceki bölümlerden okunan bayraklar: kaan_yalan_fark, kaan_guven, kart_kaana, suc_bende, defneyi_korudu, defneyi_gosterdi,
//   fincan_defneye, fincan_bende, defne_davet, ece_kizdin, ece_sarildin, ece_ortak, arda_flort, arda_is, ece_icin, kaanla_otur,
//   arda_kalsin, masa_dort, lal_olmaz, lal_sure, sise_gordu, anneye_kart, hepsini_yazdi, dilek_sinav, kahve_sozu, boncuk,
//   tasinma_acik, ece_her_sey, anne_geliyor, gitme_dedi.
// Bu bölümün bayrakları:
//   kaan_bekle / kaan_zorla / alin_alina           sahil yolu
//   hocaya_guven / hoca_siir / hocadan_kac         Nurhan Hoca'nın teklifi
//   eceyle_defne / eceyi_sec / uc_kiz_foto         öğle bahçesi
//   ece_sor / ece_sorma                            Ece'nin falındaki söylenmeyen kelime
//   arda_randevu / arda_dost / ece_arda            Arda'nın teklifi
//   yeter_simdi / yeter_bekle / soylenmeyen        "Yeter diyeyim mi?"
//   nermine_ugra / eve_don / kaanla_yuru           yokuş
//   anneye_ocak / anneyi_koru                      gece, anneanne
// Güven/ilişki: anne, ece, kaan, defne, arda.

export const cast = {
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] },
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0ddd6, ek: ['topuz', 'baston'] }
};

export const bolum5 = {
  start: 'f1',
  nodes: {
    f1: { set: 'sokak', bolum: 'Bölüm 5 · Pirinç', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Yedi gün. Bir cezvenin, iki fincanın ve elli yıllık bir hiçin yedi günü var. Birincisi şimdi, sahil yolunda, gece yarısına doğru bitiyor.'],
      [N, 'Deniz kapkara. İskelenin ucunda tek bir lamba, ışığı suyun üstünde uzun, titrek bir yol çiziyor. Bir balıkçı oltasını toplamış, gidiyor. Sahil yolunda yalnızca ikiniz varsınız.'],
      [N, 'Kaan yanında yürüyor. Gazinodan beri tek kelime etmedi. Elleri ceplerinde, omuzları kulaklarına doğru kalkmış. Rüzgâr soğuk ama omuzlarının kalkmasının sebebi rüzgâr değil.'],
      [N, 'Yeleğin hâlâ üstünde. Gümüş düğmeler sokak lambalarının altında bir yanıp bir sönüyor. Son düğme açık. Kaçmak gerekirse. Kaçmadın.'],
      [N, 'Kafede yalan söylediğini yüzüne vurmuştun. Kaan bunu unutmadı. Yürürken aranıza bir kaldırım taşı kadar mesafe koyuyor. Ne daha az, ne daha çok.', 'kaan_yalan_fark'],
      [N, 'Kafede masanın altında elini tutmuştun. Kaan şimdi de elini cebinden çıkarıp yanında sallıyor. Senin elinin yanında. Tutmuyor. Tutulmayı bekliyor gibi.', 'kaan_guven'],
      [N, 'Kartı Kaan’a vermiştin. Kaan ceketinin iç cebine elini götürüyor, oradan çıkarıyor, yine koyuyor. Bir kere, iki kere. Kart ağırlaşıyor gibi.', 'kart_kaana'],
      [N, 'Gazinoda Defne’yi korumuştun. Siz elli yıldır neredeydiniz. Kaan iki kere bu cümleyi kendi kendine mırıldandı, yolda. Gülerek. Bir kere de gülmeden.', 'defneyi_korudu'],
      [N, 'Gazinoda suçu üstlenmiştin. Kaan bir ara duruyor, sana bakıyor. “Cezve benim, suç da benim” diyor. “Kimse öyle demez. Ben hiç dememişim.”', 'suc_bende'],
      [N, 'Gazinoda Defne’yi göstermiştin. Kaan bunu anmıyor. Ama bir kere telefonunu çıkarıp Defne’ye bir şey yazıyor, siliyor, yazıyor. Gönderip göndermediğini görmüyorsun.', 'defneyi_gosterdi'],
      [N, 'İskelenin önünde Kaan duruyor. Korkuluğa yaslanıyor. Denize bakıyor. Su korkuluğun altında hafif hafif şapırdıyor. Sonra konuşuyor, denize.'],
      ['kaan', 'Lâl Hanım’ı tanıyorum. Bunu biliyorsun zaten. Kötü yalan söylüyorum, babaannem de biliyor, Nurhan Hoca da biliyor, şimdi sen de biliyorsun. Dünyada bilmeyen kalmadı.'],
      ['kaan', 'Geçen kış bizim eve geldi. Ankara’daki eve, annemlerin evine. Kapıyı ben açtım. Kürk yakalı bir palto, bir orkide. Annem tanımadı. Ben tanımadım. O beni tanıdı.'],
      ['kaan', 'Bir teklif yaptı. Ondan sonra ben buraya, babaanneme taşındım. Annemler “Babaannen yalnız” diye bildi. Ben de öyle söyledim. Yarısı doğruydu.'],
      [N, 'Kaan cümlesini bitirmiyor. Korkuluğun pasını tırnağıyla kazıyor. Bir pul kopuyor, suya düşüyor, kayboluyor.'],
      ['kaan', 'Gerisini anlatırsam bana bakışın değişir. Biliyorum. Bu bakışı biraz daha… tutmak istiyorum. Bencilce. Biliyorum. Bunu da biliyorum.'],
      [N, 'Kaan sana dönüyor. Yüzünün yarısı lambanın ışığında, yarısı denizin karanlığında. Gözlerini kaçırmıyor. Bekliyor. Sen ne dersen o olacak gibi.']],
      ipucu: 'Kaan’ın sırrının yarısı burada, öbür yarısı kendi zamanını bekliyor. Zorlarsan bugün gelir; beklersen bir gün kendi gelir; yaklaşırsan ikisi de biraz ertelenir.',
      choices: [
        { t: 'Korkuluğa onun yanına yaslan: “Hazır olunca anlat. Bekleyebilirim.”', to: 'f1b', set: 'kaan_bekle', guven: { kaan: +1 } },
        { t: 'Sert sor: “Teklif neydi Kaan? Şimdi.”', to: 'f1b', set: 'kaan_zorla', guven: { kaan: -1, anne: +1 } },
        { t: 'Bir şey söyleme. Alnını onun alnına daya.', to: 'f1b', set: 'alin_alina', guven: { kaan: +1 }, toast: 'Kaan gözlerini kapattı.' }] },

    f1b: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Korkuluğa yaslanıyorsun. Kolların neredeyse değiyor. Deniz önünüzde aynı lambanın yolunu çizmeye devam ediyor. Kaan uzun uzun nefes veriyor.', 'kaan_bekle'],
      ['kaan', 'Bekleyebilirim dedin. Kimse bana bunu söylememişti. Babaannem elli yıldır bekliyor, ona kimse söylemedi. Bekleyebilirim. Güzel kelime. Hiç fark etmemiştim.', 'kaan_bekle'],
      [N, 'Kaan’ın çenesi bir an kasılıyor. Sonra gevşiyor. Teslim olur gibi değil; yorulmuş gibi.', 'kaan_zorla'],
      ['kaan', 'Teklif şuydu. Bakır cezveyi getirirsem babaannemi bahçeden çıkaracaktı. Gümüş, bir çizgiyi silebilirmiş. Öyle dedi. Ben de… dinledim. O kadar. Gerisini sorma. Gerisi daha kötü.', 'kaan_zorla'],
      [N, 'Kaan yürümeye başlıyor. Arkasından bakıyorsun. Üç adım sonra duruyor, dönmüyor, bekliyor. Sen yetişince yine yürüyor. Gerisi daha kötü. Gerisi ne?', 'kaan_zorla'],
      [N, 'Alnını alnına dayıyorsun. Kaan gözlerini kapatıyor. Nefesi nane şekeri ve deniz kokuyor. Bir saniye. İki. Dalga korkuluğun altında bir kere şapırdıyor.', 'alin_alina'],
      ['kaan', 'Bu haksızlık. Bunu yaparsan hiçbir şey anlatamam. Hiçbir şey düşünemem. Bunu biliyorsun, değil mi? Biliyorsun.', 'alin_alina'],
      [N, 'Kaan gülüyor, alnı hâlâ alnında. Gülüşü titrek. Sonra çekiliyor, yüzünü denize çeviriyor. Kulakları lambanın altında bile kıpkırmızı.', 'alin_alina'],
      [N, 'Sahil yolunun sonunda bir simitçi tezgâhını topluyor. Son simitleri bir poşete dolduruyor. Sizi görünce poşeti uzatıyor. “Bayat bunlar” diyor. “Martılara verin. Ya da birbirinize.”'],
      [N, 'Kaan poşeti alıyor. Bir simidi ikiye bölüyor, büyük yarısını sana uzatıyor. Ece’nin hareketi. Bilmeden yapıyor. Sen biliyorsun. Bir şey söylemiyorsun. Simit soğuk ve çok güzel.'],
      [N, 'Yokuşun dibinde ayrılıyorsunuz. Kaan yeşil kapıya, sen yokuşun başına. Bir kere dönüp bakıyorsun. Kaan da dönmüş. Aynı anda. İkiniz de yakalanmış gibi gülüyorsunuz.'],
      [N, 'Yokuşun sonunda, bahçenin içinde, Nermin Hanım’ın penceresinde ışık yanıyor. Perde aralık. Biri yokuşun başına bakıyor. Elli yıldır bakan biri.'],
      [N, 'Eve girdiğinde anneannenin kapısı kapalı. Altından ışık sızmıyor. Radyo da yok. Bu gece ilk defa nakarat çalmıyor. Bu sessizlik, nakarattan daha yüksek.']],
      next: 'f2' },

    f2: { set: 'okul', bolum: 'Pazartesi · Matematik', on: ['hoca'], lines: [
      [N, 'Pazartesi sabahı okul, gösteri hiç olmamış gibi. Koridorda biri basketbol maçını anlatıyor, biri ödevini kopyalıyor, biri ağlıyor çünkü telefonu kırılmış. Kimse gösteriyi anmıyor.'],
      [N, 'Panoda gösteriden bir fotoğraf asılı. Sahnede koro, önlerinde Defne, mikrofonun başında. Fotoğrafın altında “Başarılı bir akşam için teşekkürler” yazıyor. Başarılı. Kimse hatırlamıyor ki.'],
      [N, 'Sınıfa giriyorsun. Ece arka sırada, her zamanki yerinde. Seni görünce elini kaldırıyor. Okula geri dönmüş. Ertelenmiş bir veda gibi. Masasının köşesinde iki simit duruyor.'],
      [N, 'Nurhan Hoca tam zil çalarken içeri giriyor. Topuk sesleri saat gibi. Elinde katlanmış kâğıtlar, gözlüğü burnunun ucunda. Şapkası yok. Mantosu yok. Dün gecenin hiçbir izi yok.'],
      ['hoca', 'Günaydın. Defterler açık, telefonlar kapalı. Bugün limit. Bir şeyin hiç ulaşmadan yaklaştığı değer. Hayat gibi, bilmiş olun.'],
      [N, 'Ders akıp gidiyor. Tahtada okları birbirine doğru giden bir grafik. Ulaşmadan yaklaşan bir çizgi. Nurhan Hoca bir kere bile sana bakmıyor. Bu yüzden her an sana bakıyor gibi.'],
      [N, 'Sınavın kâğıdını hatırlıyorsun. Üç yoldan çözülmüş dördüncü soru. Bugün tahtada aynı tip soru var. Nurhan Hoca çözümü yazarken üçüncü yolu ekliyor. Senin yolunu. Kimse fark etmiyor.', 'hepsini_yazdi'],
      [N, 'Sınavda bütün salonun cevaplarını duymuştun. Bugün kafan sessiz. Yalnızca kendi düşüncelerin. Bunun bu kadar rahatlatıcı olacağını bilmiyordun.', 'dilek_sinav'],
      [N, 'Zil çalıyor. Herkes çıkarken Nurhan Hoca kâğıtlarını toplayıp ağır ağır katlıyor. Sen kalıyorsun. Ece kapıda bir an bekliyor, sonra iki parmağını çapraz yapıp çıkıyor.'],
      ['hoca', 'Kapıyı kapat. Otur. Ön sıraya. Hayır, oraya değil, oraya. Sınavlarda hep oraya oturtuyorum ya, kimse kimsenin kâğıdını göremesin diye.'],
      [N, 'Oturuyorsun. Nurhan Hoca öğretmen masasının kenarına iliştiriyor kendini. Gözlüğünü çıkarıp bir mendille siliyor. Anneannen gibi. Sonra yeniden takıyor. Anneannen gibi değil.'],
      ['hoca', 'Döküm unutturur. Bunu duydun. Bedelini duymadın. Döküm kelime almaz. Anı alır. Dökümde dilek tutan bir şeyi unutturur ve karşılığında kendisi de bir şey unutur.'],
      ['hoca', 'Ben on yedi yaşında bir kere diledim. Unutayım diye. Unuttum. Ne unuttuğumu da unuttum. Elimde yalnızca şiirler kaldı. Hep aynı birine yazılmış. Kime olduğunu bilmiyorum.'],
      [N, 'Nurhan Hoca bunu söylerken sesi değişmiyor. Bir teoremi anlatır gibi. Yalnızca elindeki kâğıdın kenarı, parmaklarının arasında, ince ince kıvrılıyor.'],
      ['hoca', 'Annem Ocak’ın defterini tutardı. Şimdi ben tutuyorum. Döküm hatırlar ki herkes unutabilsin. 1974’ün sayfası da bende. Saniye’nin dileği orada. Bir de… başka bir şey.'],
      ['hoca', 'Bu yüzden sana bir teklif yaptım. Bakır cezveyi bana ver. Dökümün yanında dursun, kimse ondan bir şey dilemesin. İstersen sana bir fincan da veririm. Bütün bu haftayı unutursun.'],
      [N, 'Bütün bu haftayı unutmak. Hayır kelimesini, Ece’nin adını, yokuşu, termosu. Kaan’ın alnını. Bir an çok kolay geliyor. Sonra çok korkunç.']],
      ipucu: 'Döküm sana bir unutuş satıyor, ama bir kapı da tutuyor: elli yıl önceki sayfa. Ona güvenirsen kapı açılır, şiirini sorarsan bir sır, kaçarsan özgürlüğün.',
      choices: [
        { t: 'Düşün: “Unutmak istemiyorum. Ama cezveyi saklamanız… belki.”', to: 'f2b', set: 'hocaya_guven', guven: { anne: -1 } },
        { t: 'Kâğıdını göster: “Bu şiir kime yazıldı, hiç merak etmediniz mi?”', to: 'f2b', set: 'hoca_siir', guven: { anne: +1 }, toast: 'Nurhan Hoca kâğıdı katlamayı bıraktı.' },
        { t: 'Çantanı al: “Ders bitti hocam.” Ve çık.', to: 'f2b', set: 'hocadan_kac', guven: { ece: +1 } }] },

    f2b: { set: 'okul', on: ['hoca'], lines: [
      [N, 'Nurhan Hoca başını sallıyor. Bir öğrencinin yarım doğru bir cevabına sallar gibi. Yarım puan.', 'hocaya_guven'],
      ['hoca', 'Belki. Belki iyi bir kelime. Ocak belkiyle dönmez ama hayat belkiyle döner. Cumartesiye kadar düşün. Cuma sınavın var, onu da düşün.', 'hocaya_guven'],
      [N, 'Nurhan Hoca elindeki kâğıdı katlamayı bırakıyor. Bir süre pencereden bahçeye bakıyor. Çınarın dalında hâlâ Ece’nin kâğıt uçağı asılı.', 'hoca_siir'],
      ['hoca', 'Merak etmek. Döküm merakı da alır, sanıyordum. Almamış. Kırk yıldır her sınav kâğıdına dört dize yazıyorum. Hepsi bir yokuşa, bir kapıya, bir fincana. Kim için bilmiyorum.', 'hoca_siir'],
      ['hoca', 'Bir tek şunu biliyorum: unuttuğum kişi beni hatırlıyor. Bazen sokakta biri bana bakıyor, ben kim olduğunu bilmiyorum, o biliyor. Bu da bir cezadır. Ama başkasının.', 'hoca_siir'],
      [N, 'Çantanı alıp kalkıyorsun. Nurhan Hoca seni durdurmuyor. Kapıya yürürken arkandan sesleniyor, sesi sınıfın boşluğunda yankılanıyor.', 'hocadan_kac'],
      ['hoca', 'Kaçmak da bir cevaptır. Yanlış bir cevap değil. Eksik bir cevap. Defterini unuttun, bu arada. Sırada.', 'hocadan_kac'],
      [N, 'Dönüp sıraya bakıyorsun. Bir defter var. Senin değil. Kalın, kahverengi, köşeleri aşınmış, kapağında kabartma bir cezve. Nurhan Hoca omuz silkiyor. “Çarşamba geri getirirsin” diyor.', 'hocadan_kac'],
      [N, 'Nurhan Hoca çantasından eski bir defter çıkarıyor, kahverengi, kalın. Kapağında kabartma bir cezve. Açmıyor. Elinin altında tutuyor.', '!hocadan_kac'],
      ['hoca', 'Çarşamba akşamı. Okuldan sonra. Bu defterin 1974 sayfasını sana göstereceğim. Bugün değil. Bugün okulun var, okulun içinde Ocak olmaz.'],
      [N, 'Kapıdan çıkarken bir şey daha söylüyor, alçak sesle, tahtaya dönük: “Kaan’ın sana anlatması gereken bir şey var. Ben anlatmam. Unutturmak benim işim, anlatmak değil.”']],
      next: 'f2c' },

    f2c: { set: 'okul', bolum: 'Koridor', on: ['kaan'], lines: [
      [N, 'Koridor kalabalık. Dolapların kapakları açılıp kapanıyor, biri bir topu duvara vuruyor, nöbetçi öğretmen düdüğünü çalıp kimseyi durduramıyor.'],
      [N, 'Kaan dolabının önünde. Kapağı açık, içine eğilmiş, bir şey arıyor. Dolabının kapağının iç yüzü bomboş. Ne fotoğraf, ne çıkartma, ne ders programı. Yeni gelmiş birinin dolabı. Ya da gitmeye hazır birinin.'],
      [N, 'Seni görünce doğruluyor. Kapağı kapatmıyor. İçinde, en üst rafta, kahve lekeli defteri. Yanında katlanmış bir kâğıt. Krem rengi, kenarları yaldızlı.'],
      [N, 'Kart. Kaan’a verdiğin kart, dolabında, defterinin yanında. Göğsündeki cepten çıkarıp buraya koymuş. Neden? Ağır geldiği için mi?', 'kart_kaana'],
      [N, 'Kart. Sende olması gereken kart değil bu; seninki komodinin üstünde. Bu başka bir kart. Aynı yaldız, aynı harfler. Kaan’ın kendi kartı. Ne zamandan beri?', '!kart_kaana'],
      [N, 'Kaan senin bakışını görüyor. Kapağı yavaşça, sesini çıkarmadan kapatıyor. Kilidi takmıyor. Kilit elinde, açık, bir süre öyle kalıyor.'],
      ['kaan', 'Nurhan Hoca seni tuttu. Gördüm. Ne dedi? Hayır, söyleme. Ne dediğini tahmin edebiliyorum. Kaan’ın anlatması gereken bir şey var dedi. Değil mi?'],
      [N, 'Başını sallıyorsun. Kaan da sallıyor, aynı ritimde, iki saat aynı anda tıklar gibi. Sonra gülüyor, yorgun.'],
      ['kaan', 'Her şeyi bilen öğretmenlerden nefret ediyorum. Hiçbir şeyi unutmayan öğretmenlerden daha çok. Nurhan Hoca ikisi birden. Üstüne bir de unutturuyor.'],
      [N, 'Yanınızdan iki çocuk geçiyor. Biri ötekine fısıldıyor: “Gösteride elektrik kesildi ya, ben o anda uyuyakalmışım galiba. Hiçbir şey hatırlamıyorum.” Öteki: “Ben de. Ne garip.”'],
      [N, 'Kaan çocukların arkasından bakıyor. Sonra sana. Dökümün işi. Dört yüz kişinin hafızasında bir boşluk. Kimse boşluğun şeklini merak etmiyor.'],
      ['kaan', 'Bir şey biliyor musun? Ben hatırlıyorum. Her şeyi. Kabinden gördüm. Kahve dağıtılırken kabindeydim. Ben içmedim. Nurhan Hoca bana uzattı, içmedim.'],
      ['kaan', 'Neden içmediğimi sorma. Sorarsan söylerim. Bugün öğle arasında söylemek istemiyorum. Akşama. Belki akşama. Bilmiyorum.'],
      [N, 'Zil çalıyor. Kaan kilidi takıyor, şifresini çeviriyor. Yedi, yedi, yedi. Sonra karıştırıyor. Sana göz kırpmıyor ama şifreyi gördüğünü biliyor. Bilerek gösterdi mi?']],
      next: 'f3' },

    f3: { set: 'okul', bolum: 'Öğle teneffüsü · Koridorun penceresi', on: ['ece', 'defne'], lines: [
      [N, 'Öğle teneffüsü. Koridorun sonundaki geniş pencere pervazı, sizin yeriniz. Aşağıda bahçe, çınar, dalında hâlâ Ece’nin kâğıt uçağı. Ece tostunu ikiye bölüyor, büyüğünü sana uzatıyor. Bugün tost değil aslında; dünden kalma simit, ısıtılmış. Ece’nin annesi bütün mutfağı koliye koymuş.'],
      [N, 'Ece’ye dün kızmıştın. Ece bugün bunu anmıyor ama simidin büyük yarısını uzatırken bir an duraksıyor. Sonra yine uzatıyor. Ece unutmaz. Affeder ama unutmaz.', 'ece_kizdin'],
      [N, 'Dün merdivende kolunu omzuna atmıştın. Ece bugün omzuna dayanmıyor ama yanına oturduğunda arada boşluk bırakmıyor.', 'ece_sarildin'],
      [N, 'Dün serçe parmaklarınızı dolamıştınız. Ece bugün sıraya otururken serçe parmağını sallıyor, gizli bir selam gibi.', 'ece_ortak'],
      [N, 'Koridorun öbür ucundan Defne geliyor. Saçında kurdele yine yok. Elinde termos yok. Bir kitap var, göğsüne bastırılmış. Kalabalık ona yol açmıyor artık; bugün o yol istiyor. Pervazın önünde duruyor.'],
      [N, 'Defne dün gece Ocak’ta senin arkanda duruyordu. Suç benim dediğinde elini omzunun yanına koymuştu. Bugün aynı elle sana bir şey uzatıyor.', 'suc_bende'],
      [N, 'Defne dün gece Ocak’ta kendi adını senin ağzından duydu. Bugün yüzü taş gibi. Ama yine de geliyor. Gelmesi, gelmemesinden daha soğuk.', 'defneyi_gosterdi'],
      [N, 'Defne’yi Ocak’ın önünde korumuştun. Bugün sana bakışında bir şey var: teşekkür değil, borç. Defne borcunu bilen biri.', 'defneyi_korudu'],
      [N, 'Defne’nin fincanı çantasında. Kendi fincanı, kendi telvesiyle. Çantanın ağzından mineli kenarı görünüyor. Defne çantasını hiç yere bırakmıyor.', 'fincan_defneye'],
      ['defne', 'Ece. Merhaba. Bu kişi… ben… sana bir şey söylemedim seçmede. Söylemem gerekirdi. İyi söyledin. Gösteride de. Kimse dinlemedi, biliyorum. Ben dinledim. Kuliste.'],
      [N, 'Ece’nin ağzı açık kalıyor. Simidin bir susamı dudağında. Defne’ye bakıyor. Sonra sana. Sonra yine Defne’ye. Teşekkür etmesi gerektiğini biliyor ama hangi kelimeyle, bilmiyor.'],
      ['ece', 'Sen… bana iltifat mı ettin? Bugün dünyanın sonu mu?'],
      ['defne', 'Dünyanın sonu cumartesi. Ocak öyle dedi. Bu kişi… ben… sadece doğruyu söyledim.'],
      [N, 'Defne göğsüne bastırdığı kitabı açıyor. İçinden bir fotoğraf çıkıyor. Siyah beyaz, köşesi yırtık. Pervazın üstüne, sizin aranıza bırakıyor.'],
      [N, 'Üç kız. Sahnenin önünde. Okul önlükleri. Ortada senin anneannen, elinde cezve. Solunda Nermin, elinde fincan. Sağda, fotoğrafın kenarında yarısı kesik, üçüncü bir kız.'],
      [N, 'Üçüncü kızın yüzü yok, kadraj onu ikiye bölmüş. Yalnızca bir omuz, bir kol, bir bilek. Bilekte ince bir zincir. Zincirin ucunda, minicik, parlak bir şey. Bir cezve.'],
      ['defne', 'Babaannemin dolabından aldım. Sormadan. Bu kişi… ben… soramadım. Bunu bilmen gerektiğini düşündüm. Bilmek, korkmaktan daha az korkunç. Bunu biri söylemişti.'],
      [N, 'Ece’nin yüzü bir an kızarıyor. O cümleyi kulisin aynasının önünde o söylemişti. Defne duymuş olmalı.', 'ece_her_sey']],
      ipucu: 'İki kız bir pervazın iki ucunda. Onları buluşturursan bir köprü kurarsın; Ece’yi seçersen bir duvar örersin; fotoğrafa odaklanırsan bir sırra bir adım daha yaklaşırsın.',
      choices: [
        { t: 'Pervazda yer aç: “Defne, otur. Simit yarım ama üçe de bölünür.”', to: 'f3b', set: 'eceyle_defne', guven: { defne: +1, ece: +1 }, toast: 'Defne oturdu. Kitabını dizine koydu.' },
        { t: 'Ece’nin koluna gir: “Biz biraz yalnız kalalım Defne.”', to: 'f3b', set: 'eceyi_sec', guven: { ece: +1, defne: -1 } },
        { t: 'Fotoğrafı kaldır, ışığa tut, üçüncü kızın bileğine bak', to: 'f3b', set: 'uc_kiz_foto', delil: 'uc_kiz', guven: { defne: +1 } }] },

    f3b: { set: 'okul', on: ['ece', 'defne'], lines: [
      [N, 'Defne oturuyor. Pervazın ucuna, kenarına. Simidi üçe bölüyorsun; Ece’nin yarısı ikiye, seninki ikiye. Defne’ye uzatıyorsun. Defne alıyor. Yemiyor. Tutuyor.', 'eceyle_defne'],
      ['ece', 'Yüksek yerde nefesi nereden alıyorsun? Ben hep çatlıyorum orada.', 'eceyle_defne'],
      ['defne', 'Bir önceki dizenin sonunda. Herkes yüksek yerden hemen önce alır, geç kalır. Bir önceki dizenin sonunda alırsın, gizli. Babaannem öğretti. O da birinden öğrenmiş.', 'eceyle_defne'],
      [N, 'Ece mırıldanıyor, dizenin sonunda nefes alıyor, yüksek yere tırmanıyor. Çatlamıyor. İkisi birbirine bakıyor. Sonra ikisi birden başka yere bakıyor. Sen ortada simidini yiyorsun.', 'eceyle_defne'],
      [N, 'Ece’nin koluna giriyorsun. Defne bir adım geri çekiliyor, fotoğrafı pervaza bırakıp gidiyor. Kitabını yine göğsüne bastırıyor. Kurdelesiz saçı sırtında.', 'eceyi_sec'],
      ['ece', 'Biraz sert oldu. Ama iyi oldu. Yani… bilmiyorum. Yalnız kalalım dedin, kaldık. Şimdi ne yapıyoruz?', 'eceyi_sec'],
      [N, 'Fotoğrafı kaldırıp pencereden giren güneşe tutuyorsun. Üçüncü kızın bileğindeki zincirin ucundaki şey parlıyor. Bir cezve. Minicik, parlak. Gümüş.', 'uc_kiz_foto'],
      [N, 'Lâl Hanım’ın boynundaki zincir. Aynı biçim. Elli yıl önce bir bilekte, elli yıl sonra bir boyunda. Fotoğrafın arkasını çeviriyorsun. Silik bir kurşun kalemle üç harf: S, N, L.', 'uc_kiz_foto'],
      [N, 'L harfinin üstü çizilmiş. Sonra çizgi silinmeye çalışılmış. Silgi kâğıdı incelterek bir delik açmış. Delikten güneş geçiyor.', 'uc_kiz_foto'],
      ['defne', 'Bu kişi de aynı şeyi gördü. Babaannem L’yi hiç söylemez. Leyla mı, Leman mı, Lale mi? Hiçbiri. Lâl Hanım kendi adını söylemez. Bunu da biliyor muydun?', 'uc_kiz_foto'],
      [N, 'Koridordan biri Defne’nin adını bağırıyor; gösteri ekibinden bir çocuk, elinde dekor listesi. Defne dönüp bakıyor, sonra yine size. Bugün listeyle ilgilenmiyor. İlk defa.'],
      [N, 'Defne pervazdan kalkarken fotoğrafı almıyor. “Sende kalsın” diyor. “Bu kişi… ben… her gece ona bakıyordum. Bir gece de sen bak. Belki başka bir şey görürsün.”'],
      [N, 'Zil çalıyor. Ece kalkarken sana fısıldıyor: “Okuldan sonra Köpük’e gidelim. Arda’ya bir şey sormam lazım. Yalnız gidemem. Gidersem ağlarım. Ağlarsam bir şey dilerim.”'],
      [N, 'Ece bunu şaka gibi söylüyor. Ama gözleri şaka yapmıyor.']],
      next: 'f4' },

    f4: { set: 'kafe', bolum: 'Okul çıkışı · Köpük', on: ['arda', 'ece'], lines: [
      [N, 'Köpük. Camdaki köpük bulutunun akmış yanını biri düzeltmiş. Şimdi bulut tam. Arda tezgâhta, önlüğü bu sefer temiz, saçı bir lastikle toplanmış. Sizi görünce lastiği çekip çıkarıyor. Saçı yine dağılıyor.'],
      [N, 'Arda’yla kafede flört etmiştin. Fincanında A aramıştın. Arda bunu hatırlıyor. Seni görünce gülüşü yana kayıyor, sonra Ece’yi görüyor ve gülüşü bir yerde duruyor.', 'arda_flort'],
      [N, 'Arda’dan kural istemiştin. Arda bugün tezgâhın üstüne bir kâğıt koymuş. Kendi el yazısıyla pirincin kuralları, maddeler halinde. “Sana” diyor. “Kural sever biri için.”', 'arda_is'],
      [N, 'Arda’ya Ece’yi sormuştun. Arda bugün Ece’yi görünce ilk sorduğu şey: “Uyuyabildin mi?” Ece başını sallıyor. Yalan. Arda da biliyor. Bir şey demiyor.', 'ece_icin'],
      [N, 'Dün Kaan’la pencerenin yanındaki masaya oturmuştun. Arda bugün o masaya bir “Rezerve” kartı koymuş. Sana göz kırpıyor. Şakası bu. Ya da şaka değil.', 'kaanla_otur'],
      [N, 'Dün tezgâhta kalmıştın. Arda bugün tabureyi senin için çekiyor. Aynı tabure. Kimse oturmasın diye sabahtan beri üstüne bir bez koymuş.', 'arda_kalsin'],
      [N, 'Dün dördünüz bir masada oturmuştunuz. Ortadaki masa. Arda bugün o masaya dört fincan koymuş. Biri boş. Kaan gelmeyince bile.', 'masa_dort'],
      [N, 'Ece tezgâhın önündeki tabureye oturmuyor. Ayakta duruyor, ellerini tezgâhın kenarına koymuş, bir sahnenin kenarına tutunur gibi. Gözü raftaki pirinç cezvede.'],
      [N, 'Arda iki büyüsüz kahve yapıyor. Konuşmadan. Ece’ninkine bir kaşık fazla şeker koyuyor; Ece’nin şekeri nasıl içtiğini sormadan biliyor. Dün bir kere görmüş, aklında tutmuş.'],
      [N, 'Kapının yanındaki masada yaşlı bir adam gazete okuyor. Gazetenin üstünden size bakıyor, sonra yine gazeteye dönüyor. Kafenin müdavimi. Arda ona her yarım saatte bir su götürüyor, istemeden.'],
      ['ece', 'Arda. Sana bir şey soracağım. Yeter dersem ne olur? Tam olarak ne olur? Kamyonet gelir. Tamam. Ama ben ne kaybederim?'],
      [N, 'Arda bir süre cevap vermiyor. Pirinç cezveyi raftan indiriyor. Bugün ilk defa. Tezgâhın üstüne koyuyor. Kırmızı kurdele sapında titriyor.'],
      ['arda', 'Söylemediğin en önemli kelimeyi. Bunu dün de dedim. Hangisi olduğunu ben bilemem. Ama sen bilirsin. Herkes bilir. Herkesin söyleyemediği bir şey vardır.'],
      ['arda', 'Fincanına bakabilirim. Büyüsüz. Bazen büyüsüz fal, insanın kendine söyleyemediğini söyler. Babaannem öyle derdi. Büyülü fal yalan söylemez, büyüsüz fal saklamaz.'],
      [N, 'Ece büyüsüz bir kahve içiyor. Çabuk, sıcak, ağzı yanıyor. Fincanı ters çeviriyor. Arda fincanı kaldırıp içine bakıyor. Uzun uzun. Sonra sana bakıyor. Sonra yine fincana.'],
      ['arda', 'Burada bir kelime var. Söylenmemiş. Fincanın tam ortasında, büyük. Bir kişiye. Bu masada oturan bir kişiye.'],
      [N, 'Ece’nin yüzü kızarmıyor. Bembeyaz oluyor. Fincanı Arda’nın elinden alıp ters çeviriyor, telve tabağa dökülüyor. Kelime dağılıyor. Ece fincanı tabağın üstüne bırakıyor, elleri titriyor.'],
      ['ece', 'Okuma. Lütfen. Kimse okumasın. Ben bile.']],
      ipucu: 'Bir kelime fincanın ortasında duruyor, sana doğru. Sorarsan Ece’yi köşeye sıkıştırırsın; sormazsan o kelimeyi Ece’nin kendi zamanına bırakırsın.',
      choices: [
        { t: 'Ece’nin elini tut: “Hangi kelime Ece? Bana söyle.”', to: 'f4b', set: 'ece_sor', guven: { ece: -1 } },
        { t: 'Tabağı kendine çek, telveyi peçeteyle sil: “Kimse okumadı.”', to: 'f4b', set: 'ece_sorma', guven: { ece: +1 }, toast: 'Ece başını omzuna dayadı.' }] },

    f4b: { set: 'kafe', on: ['arda', 'ece'], lines: [
      [N, 'Ece elini çekmiyor ama parmakları elinin içinde kaskatı. Gözünü tabağın içindeki dağılmış telveye dikiyor.', 'ece_sor'],
      ['ece', 'Söylersem söylenmiş olur. O zaman pirinç onu alamaz, başka bir şeyi alır. Biliyorum. Arda anlattı. Ama söyleyemiyorum. Söyleyemediğim için en önemlisi zaten.', 'ece_sor'],
      ['ece', 'Bir de şu var. Sen sordun diye söylersem, o kelime artık benim olmaz. Senin sorduğun bir şeyin cevabı olur. Anladın mı? Anlamadın. Tamam. Ben de anlamıyorum.', 'ece_sor'],
      [N, 'Tabağı kendine çekip telveyi peçeteyle siliyorsun. Bir kere, iki kere. Tabak bembeyaz. Ece bir süre tabağa bakıyor. Sonra başını omzuna dayıyor.', 'ece_sorma'],
      ['ece', 'Bunu neden yaptın? Bilmek istemedin mi? Bilmek istemediğine inanmıyorum. Ama… teşekkür ederim. Kimse okumadı. Tamam. Kimse okumadı.', 'ece_sorma'],
      [N, 'Arda tezgâhın arkasında fincanı yıkıyor. Suyun sesi uzun. Fincanı kurulayıp rafa koyarken bir şey söylüyor, kimseye değil, rafa.'],
      ['arda', 'Babaannem bir şey daha derdi. Pirincin bir kapısı vardır. Dilek bitmeden önce söylenen kelime, artık söylenmemiş sayılmaz. Ne kadar çok söylersen, pirinç o kadar az bulur.'],
      [N, 'O kadar az bulur. Bunu bir yere yazıyorsun, kafanın içinde, büyük harflerle. Ece de duyuyor. Kıpırdamıyor ama duyuyor. Bir kapı, bir anahtar, bir kelime.'],
      [N, 'Gazete okuyan yaşlı adam kalkıyor, parasını masaya bırakıyor. Kapıdan çıkarken duruyor, Ece’ye dönüyor. “Kızım” diyor, “kırk yıl önce ben de burada bir şey diledim. Hâlâ bekliyorum.” Gidiyor.'],
      [N, 'Ece adamın arkasından bakıyor. Arda da. Arda’nın yüzü bembeyaz. “Nişanlı amca” diyor. “Babaannemin anlattığı. Her gün gelir. Her gün aynı masaya oturur. Nişanlısı on yıl önce öldü.”'],
      [N, 'Arda pirinç cezveyi rafa geri koyuyor. Sonra tezgâhın üstüne eğilip sana bakıyor. Ece lavaboya gitmiş. Kafede ikiniz kalıyorsunuz, bir de duvarda on biri yedi geçede duran saat.'],
      ['arda', 'Bir şey soracağım. Cumartesi Ocak. Ondan önce bir akşam, mesela perşembe, sahil yolunda bir yürüyüş. Büyüsüz. Kural yok, cezve yok, fal yok. Sadece yürüyüş.'],
      [N, 'Arda bunu söylerken gülüşü yana kaymıyor. Düz. Ciddi. Bir teklif yapan birinin yüzü. Bunu ilk defa yapıyormuş gibi.'],
      [N, 'Lavabonun kapısı açılıyor. Ece’nin gözleri biraz kırmızı ama yüzü yıkanmış. Arda ona bakıyor ve gülüşü bir anlığına değişiyor. Yumuşuyor. Bunu yalnızca sen görüyorsun. Arda bile görmüyor.']],
      ipucu: 'Arda sana bir akşam teklif ediyor, ama bakışı bir an başka birine kaydı. Kabul edersen bir kapı aralanır; dost kalırsan sınır çizersin; o bakışı ona gösterirsen bir başka kapıyı açarsın.',
      choices: [
        { t: 'Gülümse: “Perşembe. Ama ben orta içerim, unutma.”', to: 'f5', set: 'arda_randevu', guven: { arda: +1, kaan: -1 }, toast: 'Arda tezgâha vurdu, bir kere, sevinçle.' },
        { t: 'Nazikçe: “Dost olalım Arda. Bu hafta bir dosta ihtiyacım var.”', to: 'f5', set: 'arda_dost', guven: { arda: +1 } },
        { t: 'Fısılda: “Bu teklifi bana değil, Ece’ye yapmalısın. Az önce ona nasıl baktığını gördüm.”', to: 'f5', set: 'ece_arda', guven: { arda: +1, ece: +1 } }] },

    f5: { set: 'apartman', bolum: 'Akşam · Ece’nin evi', on: ['ece'], lines: [
      [N, 'Arda bir kere tezgâha vuruyor, sevinçle, sonra kendinden utanıp bezi alıyor. “Perşembe” diyor. “Orta. Unutmam. Unutsam bile pirinç beni bekletir.”', 'arda_randevu'],
      [N, 'Arda bir süre sana bakıyor. Sonra başını sallıyor. “Dost” diyor. “Dost iyi bir kelime. Pirinç onu hiç almadı. Herkes söylüyor çünkü.”', 'arda_dost'],
      [N, 'Arda bir an donup kalıyor. Sonra kulakları kızarıyor, Kaan’ınkiler gibi. Gözü lavabodan dönen Ece’ye gidiyor. “Saçmalama” diyor. Sesi saçmalamadığını söylüyor.', 'ece_arda'],
      [N, 'Ece’nin apartmanı akşam. Kolilerin yarısı kaldırımdan merdiven boşluğuna taşınmış. Merdivenden çıkarken her basamakta bir koli. Kitap. Kış. Mert oyuncak.'],
      [N, 'Ece’nin evi yarı boş, yarı dolu. Duvarlarda resimlerin bıraktığı açık renkli kareler. Mutfakta tek bir tencere, tek bir tava. Annesi geri kalanı koliye koymuş, koliyi kapatmış, sonra yeniden açmış.'],
      [N, 'Ece’nin küçük kardeşi Mert salonun ortasında, iki kolinin arasında bir kale yapmış. Sekiz yaşında. Kalenin kapısı bir terlik. Seni görünce kalenin içinden “Parola?” diye bağırıyor.'],
      [N, '“İki kısa bir uzun” diyorsun. Mert terliği kenara çekiyor. Ece gülüyor; bugün ilk defa sesli. Mert de gülüyor. Mutfaktan annesinin sesi: “Yemek!”'],
      [N, 'Akşam yemeği. Kaldırımdan getirilmiş bir koli masa olmuş. Üstünde dört tabak, bir tencere makarna. Babası sessiz. Annesi telefonuna bakıyor. Mert makarnaları tek tek sayıyor.'],
      ['ece', 'Babam bugün İzmir’i aradı. İşe başlayamayınca başkasını almışlar. Babam “Olsun” dedi. Babam hiç olsun demez. Olmazsa olmaz der hep.'],
      [N, 'Mert masanın altından sana bir makarna uzatıyor. Kaleden gelen bir hediye. Alıyorsun. Mert ciddi bir yüzle başını sallıyor. Anlaşma imzalanmış.'],
      [N, 'Ece’nin annesi telefonu bırakıp sana dönüyor. “Sen iyi misin?” diyor. “Anneannen nasıl?” Cevap veriyorsun. Kadın dinlemiyor; gözü kocasında, kocasının hiç yemediği makarnada.'],
      [N, 'Ece’nin annesinin yüzünde bir yorgunluk var, yeni değil. Bir haftalık. Bir koliyi açıp kapatmanın, bir evi bir yerden sökmenin, sökemeyip geri koymanın yorgunluğu.'],
      [N, 'Ece bunu fısıldıyor, masanın altından. Babası duymuyor. Çatalını makarnanın içinde döndürüyor, döndürüyor. Hiç yemiyor.'],
      [N, 'Ece taşınacağını o ilk gece öğrenmiştin. Şimdi kalıyor. Ve kalması, gitmesinden daha ağır duruyor bu masada.', 'tasinma_acik'],
      [N, 'Gitmesen olmaz mı diye sormuştun Ece’ye, kuliste. Ece şimdi sana bakıyor ve bakışında aynı soru var, ters çevrilmiş: gitsem olmaz mı?', 'gitme_dedi'],
      [N, 'Yemekten sonra Ece seni odasına çekiyor. Odası artık oda değil. Yatak, bir koli, bir lamba. Duvarda bir tek poster kalmış, köşesi kalkmış. Bir konser afişi.'],
      [N, 'Ece yatağın kenarına oturuyor, dizlerini göğsüne çekiyor. Lacivert elbise yatağın üstünde, katlı. Çengelli iğne hâlâ belinde.'],
      ['ece', 'Yeter diyeyim mi? Söyle. Sen söyle. Sen ne dersen. Dersem kamyonet gelir, babam işini geri ister, ben bir kelime kaybederim. Demezsem…'],
      [N, 'Demezse. Yokuşun sonundaki beyaz çizgi. Elli yıl. Bir bahçe. Bir pencere. Ece bunu biliyor; sen anlattın ya da o kendisi gördü. Bir hiç ile bir ertelensin arasındaki fark ne kadar?']],
      ipucu: 'Ece kararı sana bırakıyor. Hemen dersen bir kelime gider; beklersen zaman gider; önce söylenmeyenleri söylersen pirince az şey kalır ama her söz bir cesaret ister.',
      choices: [
        { t: '“De. Şimdi. Kelimeyi birlikte buluruz sonra.”', to: 'f5b', set: 'yeter_simdi', guven: { ece: -1, anne: +1 } },
        { t: '“Bekle. Hangi kelime olduğunu bilmeden deme.”', to: 'f5b', set: 'yeter_bekle', guven: { ece: +1 } },
        { t: '“Önce söyle. Söylemediğin ne varsa, bu gece. Pirince bir şey bırakma.”', to: 'f5b', set: 'soylenmeyen', guven: { ece: +1 }, toast: 'Ece derin bir nefes aldı.' }] },

    f5b: { set: 'apartman', on: ['ece'], lines: [
      [N, 'Ece ağzını açıyor. “Ye…” Duruyor. Bir daha deniyor. “Ye…” Dili kelimenin ilk hecesinde takılıp kalıyor, bir fincanın dibine yapışmış telve gibi.', 'yeter_simdi'],
      ['ece', 'Diyemiyorum. Kelime ağzımda ama çıkmıyor. Bu da pirincin bir şeyi mi? Yoksa ben mi istemiyorum? Hangisi? Söyle. Hangisi?', 'yeter_simdi'],
      [N, 'Bilmiyorsun. Belki pirinç. Belki Ece. Belki ikisi aynı şey. Ece dizlerini daha sıkı çekiyor.', 'yeter_simdi'],
      [N, 'Ece başını sallıyor, rahatlamış gibi. Sonra rahatladığından utanmış gibi. Yüzünü dizlerine gömüyor.', 'yeter_bekle'],
      ['ece', 'Bekle dedin. Tamam. Bekleriz. Bekleriz ama babam bekleyemez. Babamın işi beklemedi. Annem de… Neyse. Bekleriz.', 'yeter_bekle'],
      [N, 'Ece derin bir nefes alıyor. Bir önceki dizenin sonunda alınan nefes gibi, gizli. Sonra konuşmaya başlıyor. Yavaş. Kelime kelime.', 'soylenmeyen'],
      ['ece', 'Korkuyorum. Bu bir. Babama hiç söylemedim. İzmir’i sevmiyorum. Bu iki. Anneme hiç söylemedim. Mert’in kalesine her gece girip yanında uyuyorum. Bu üç. Kimseye söylemedim.', 'soylenmeyen'],
      [N, 'Ece saymaya devam ediyor. Dört. Beş. Altı. Her biri küçük, her biri ağır. Ama en büyüğüne geldiğinde duruyor. Sana bakıyor. Ağzını açıyor. Kapatıyor. Yedinciyi söylemiyor.', 'soylenmeyen'],
      ['ece', 'Altı tane. Kalanı… kalanı bir gün. Söz.', 'soylenmeyen'],
      [N, 'Salondan bir ses. Ece’nin annesiyle babası konuşuyor. Önce alçak, sonra yükselen, sonra birden kesilen. Bir kapı kapanıyor. Mert’in kalesinden bir terlik düşüyor.'],
      [N, 'Ece kıpırdamıyor. Gözleri kapıda. Bu sesleri tanıyor; son bir haftadır her akşam aynı saatte. Sana bakmıyor. Bakarsa ağlayacak.'],
      ['ece', 'Sen git artık. Geç oldu. Annem kızar. Yani senin annen. Benimki şu an kimseye kızamayacak kadar yorgun.']],
      next: 'f6' },

    f6: { set: 'sokak', bolum: 'Gece · Yokuş', mood: 'gece', on: ['kaan', 'nermin'], lines: [
      [N, 'Yokuş. Ece’nin apartmanından anneannenin evine on dört lamba var. Bir yerden sonra saymayı bırakıyorsun. Lambaların biri yanıp sönüyor; elli yıldır mı, bu hafta mı, bilmiyorsun.'],
      [N, 'Yokuşun ortasında, bakkalın kepenginin önünde, biri oturuyor. Basamağın üstünde, dizlerinde bir defter. Kaan. Defterine bir şey çiziyor, telefonunun ışığında.'],
      [N, 'Seni görünce defteri kapatıyor. Kalkmıyor. Basamağın boş yanına bakıyor. Otur demek. Oturuyorsun. Taş soğuk.'],
      [N, 'Defterin kapağının arasından bir sayfanın ucu taşmış. Bir çizim. Bir fincan ve bir yüz. Yüzün kime ait olduğunu görmek için eğilmen gerekmiyor.'],
      [N, 'Dün gece iskelenin önünde bekleyebilirim demiştin. Kaan bunu hatırlıyor. Basamağa oturduğunda dizini dizine değdirmeden bir parmak yakına koyuyor. Beklemenin bir parmaklık mesafesi.', 'kaan_bekle'],
      [N, 'Dün gece iskelenin önünde teklifi sormuştun. Kaan bugün de sorulacağını bekliyor gibi. Omuzları hazır. Soru gelmeyince şaşırıyor.', 'kaan_zorla'],
      [N, 'Dün gece alnını alnına dayamıştın. Kaan bugün sana bakarken gözleri bir an alnına kayıyor, sonra kaçıyor. Yanakları lambanın altında bile belli.', 'alin_alina'],
      [N, 'Kaan’ın bileğinde bağcık. Ece’nin bağcığının yarısı, senin bağladığın. Kirlenmiş, ucu biraz açılmış. Ama orada.', 'boncuk'],
      [N, 'Kaan defterini dizinin üstünde açıp bir sayfayı sana çeviriyor. Gazinonun bir çizimi. Yedi masa, yarım daire, ortada bir sandalye. Sandalyede biri oturuyor. Yeleğinin son düğmesi açık.'],
      ['kaan', 'Ocak’ı çizdim. Unutmamak için. Nurhan Hoca’nın kahvesini içmeyince insan her şeyi hatırlıyor ama hatırladığına inanamıyor. Çizince inanıyorum.'],
      [N, 'Sayfanın kenarında küçük bir not var, Kaan’ın eğri el yazısıyla: Yedinci masa boştu. Neden? Altı iki kere çizilmiş. Altında bir soru daha, silinmiş, okunmuyor.'],
      ['kaan', 'Babaannem bugün bir şey yaptı. Elli yıldır yapmadığı bir şey. Radyoyu açtı. Şarkıyı dinledi. Sonuna kadar. Yüksek yerde ağladı. Ben ilk defa gördüm.'],
      ['kaan', 'Sonra bana dedi ki: “Saniye’nin torununu çağır. Yarın değil. Bu gece. Çaya.” Sonra dedi ki: “Ya da çağırma. Ben kimim ki bu saatte birini çağırayım.” Babaannem böyle.'],
      [N, 'Yokuşun sonunda, yeşil kapının arkasında, Nermin Hanım’ın penceresi. Perde aralık. Bir gölge, bir el, bir çay bardağının ışıkta parlayan kenarı. Bekliyor. Belki seni. Belki bir şeyi.'],
      [N, 'Kaan sana bakıyor. Sonra yokuşun başına, anneannenin penceresine. Orası karanlık. Radyo da yok. Kaan bunu fark ediyor. Kaşları birbirine yaklaşıyor.'],
      ['kaan', 'Gelirsen babaannem sevinir. Gelmezsen anlar. Ben de… sevinirim. Ya da anlarım. İkisini de yapabilirim, ama birini daha çok isterim.']],
      ipucu: 'Nermin Hanım’ın penceresinde bir çay bekliyor, anneannenin penceresi karanlık. Kaan’la deniz kenarı da bir seçenek. Hangi pencereye gidersen, o gece orada bir şey öğrenirsin.',
      choices: [
        { t: 'Kalk: “Hadi. Babaannen çayı soğutmasın.”', to: 'f6b', set: 'nermine_ugra', guven: { kaan: +1 }, toast: 'Kaan defterini koltuğunun altına sıkıştırdı.' },
        { t: 'Anneannenin karanlık penceresine bak: “Bu gece eve gitmem lazım.”', to: 'f6b', set: 'eve_don', guven: { anne: +1 } },
        { t: 'Elini uzat: “Önce biraz yürüyelim. Deniz tarafına. Sonra çay.”', to: 'f6b', set: 'kaanla_yuru', guven: { kaan: +1, arda: -1 } }] },

    f6b: { set: 'sokak', mood: 'gece', on: ['kaan', 'nermin?nermine_ugra'], lines: [
      [N, 'Yeşil kapı. Kaan kapıyı açıyor, sen ilk defa içeri giriyorsun. Bahçenin toprağı yumuşak, limon ağacı sana doğru eğilmiş. Beyaz çizginin üstünden geçiyorsun. Hiçbir şey olmuyor. Senin için yalnızca bir çizgi.', 'nermine_ugra'],
      [N, 'Nermin Hanım hasır sandalyede, iki çay bardağıyla. Birini sana uzatıyor. Çay tavşan kanı, şekeri yanında, ince belli bardak bir tabakta. Kaşık tabağın içinde değil, yanında. Eski usul.', 'nermine_ugra'],
      ['nermin', 'Saniye radyoyu kapattı, değil mi? Bu gece. Bildim. Elli yıldır her akşam aynı saatte iki radyo aynı şarkıyı çalar bu yokuşta. Bu akşam bir tanesi çaldı. Benimki.', 'nermine_ugra'],
      ['nermin', 'Ben de onunkini dinlerdim. O da benimkini. Hiç söylemedik. Şimdi o susunca ben duydum ki elli yıl boyunca aslında konuşuyormuşuz.', 'nermine_ugra'],
      [N, 'Nermin Hanım çayını üflüyor. Kaan babaannesinin arkasında, ağaca yaslanmış, sana bakıyor. Bakışında bir teşekkür ve bir özür var. İkisi aynı yüzde.', 'nermine_ugra'],
      [N, 'Kaan başını sallıyor. Anlıyor. Ama defterini kapatırken bir an duraksıyor, sonra yine kapatıyor. “Babaanneme söylerim” diyor. “Söyleyeceği şey kaçmaz. Elli yıldır bekliyor.”', 'eve_don'],
      [N, 'Yokuşu tek başına çıkıyorsun. Arkana dönüp bakıyorsun. Kaan hâlâ basamakta. Yeşil kapının penceresindeki gölge de yerinde. İki kişi sana bakıyor. Biri yeşil kapıdan, biri bakkalın basamağından.', 'eve_don'],
      [N, 'Kaan elini tutuyor. Yokuştan değil, yan sokaktan, merdivenlerden aşağı iniyorsunuz. Deniz önünüzde birden açılıyor. Kapkara, ışıklı, geniş.', 'kaanla_yuru'],
      [N, 'İskeleye kadar yürüyorsunuz. Konuşmadan. Elleriniz birbirinin içinde. Bir balıkçı tek başına oltasının başında, size bakmıyor. Kaan iskelenin ucunda duruyor, denize bakıyor, sonra sana.', 'kaanla_yuru'],
      ['kaan', 'Bir şey söyleyeceğim. Söylemeyeceğim. Söylersem bu yürüyüş biter. Bitmesin istiyorum. Pirinç olsaydı ertelerdim. Pirinç değilim. Sadece… biraz daha.', 'kaanla_yuru'],
      [N, 'Kaan’ın parmakları seninkilerin arasında bir kere sıkılıyor, sonra gevşiyor. Bir şey söylemeye hazırlanıyor gibi. Sonra yalnızca denize bakıyor. Bir martı iskelenin direğine konup ikinize bakıyor, kafasını yana eğiyor.', 'kaanla_yuru'],
      [N, 'Martıya bayat simidin son parçasını atıyorsun. Martı havada kapıyor. Kaan gülüyor. “Bu hafta yaptığın en büyüsüz şey bu” diyor. “En güzeli de.”', 'kaanla_yuru'],
      [N, 'Ece’nin dileği aklına geliyor. Ertelensin. Kaan’ın biraz daha’sı. Herkes bir şeyi biraz daha tutmak istiyor bu hafta.', 'kaanla_yuru'],
      [N, 'Nermin Hanım sana, kapıdan ayrılırken, bir şey uzatıyor: elli yıl önceki yarım örgünün bitmemiş kolundan sökülmüş bir yün parçası. Mavi. “Saniye’ye ver” diyor. “Bir şey söylemesin. Anlar.”', 'nermine_ugra'],
      [N, 'Yokuşun başına yaklaşırken bir şey fark ediyorsun. İki pencere. Biri yokuşun sonunda, yeşil kapının arkasında, aydınlık. Biri yokuşun başında, anneannenin penceresi, karanlık. Ama karanlık pencerenin önünde, kaldırımda, bir gölge var.'],
      [N, 'Eve döndüğünde kapının önündeki basamakta bir gölge görüyorsun. Mor hırka. Terlikler. Ayakları basamağın ucunda, kaldırıma dönük. Sanki gitmeye hazırlanmış da vazgeçmiş gibi.']],
      next: 'f7' },

    f7: { set: 'sokak', bolum: 'Gece yarısı · Evin önü', mood: 'gece', on: ['anne'], lines: [
      [N, 'Evin kapısı aralık. Anneannen dış kapının önündeki basamakta oturuyor, karanlıkta, mor hırkasına sarılmış. Radyo kucağında. Kapalı.'],
      [N, 'Elli yıldır bu basamaktan aşağı inmedi. Basamağın kendisine bile oturduğunu hiç görmedin. Yokuşa bu kadar yakın. Bir adım daha atsa kaldırımda olacak.'],
      ['anne', 'Gel kuzum. Kapının ışığını yakma. Karanlıkta daha iyi söylenir bazı şeyler. Ya da daha iyi söylenmez. Göreceğiz.'],
      [N, 'Yanına oturuyorsun. Basamağın taşı soğuk. Anneannen radyoyu iki eliyle tutuyor, bir kedi gibi. Antenini parmaklarıyla çeviriyor; bir dalgayı arıyor gibi, ama radyo kapalı.'],
      [N, 'Sabah kartı masaya koymuştun. Anneannen karanlıkta kartın arkasındaki çizik kalbi parmağıyla çiziyor, havaya. Ezberlemiş.', 'anneye_kart'],
      [N, 'Anneannen gazinoya senin gittiğini biliyor. Yeleği geri getirdiğini de. Gümüş düğmeleri karanlıkta bile seçiyor; yeleğin kolunda, son düğme hâlâ açık.'],
      [N, 'Lâl Hanım’a olmaz demiştin. Anneannen bunu duymuş olmalı; kimden, bilmiyorsun. Karanlıkta gülüyor. “Olmaz demişsin” diyor. “Annem de öyle derdi. Bir kere hayır dediğini duymadım.”', 'lal_olmaz'],
      [N, 'Lâl Hanım’a düşüneceğim demiştin. Anneannen bunu duymuş olmalı. “Düşün” diyor. “Düşünmek iyidir. Ama onun önünde düşünme. O kadın düşünceleri de toplar.”', 'lal_sure'],
      [N, 'Özür şişesini görmüştün. Anneannen soruyor, sesi çok alçak: “Nasıl görünüyordu? Benim kelimem. Rengi neydi?” Koyu, diyorsun. Elli yıllık. Anneannen başını sallıyor.', 'sise_gordu'],
      [N, 'Nermin Hanım’ın mavi yününü cebinden çıkarıyorsun. Anneannenin avucuna koyuyorsun. Anneannen karanlıkta yünü parmaklarının arasında yokluyor. Tanıyor. Bir şey söylemiyor. Anlıyor.', 'nermine_ugra'],
      ['anne', 'Bu akşam radyoyu açmadım. Elli yılda ilk defa. Sebebini sorma. Ben de bilmiyorum. Belki dinlemekten yoruldum. Belki birinin beni dinlediğini fark ettim.'],
      [N, 'Anneannen bir süre yokuşa bakıyor. Lambalar sırayla aşağı iniyor, en sonda yeşil kapının lambası. Onun ışığı hâlâ yanıyor. İki kadın, iki uçta, aynı karanlığa bakıyor.'],
      ['anne', 'Bu basamağa annem otururdu. Ben küçükken. Akşamları komşularla. Ben sonra hiç oturmadım. Buradan yokuş daha kısa görünüyor. Bu gece bunu öğrendim. Elli yıl sonra.'],
      ['anne', 'Ocak sana ne dedi? Yedi gün mü? Hep yedi gündür. Annemin zamanında da yedi gündü. Yedi gün yetmez. Hiç yetmedi.'],
      [N, 'Anneannen bunu biliyor. Ocak’ın kararını. Yedi günü. Peki borcu biliyor mu? Elli yıllık bir hiç. Bir gösteri. Bir bahçe kapısı. Borcun adı kendisi.'],
      ['anne', 'Her şeyi söyle bana. Ya da söyleme. Ben sana elli yıl bir şeyi söylemedim. Hakkım yok. Ama soruyorum. Yaşlı bir kadının hakkı olmayan şeyleri sorma hakkı var.']],
      ipucu: 'Anneannen her şeyi bilmek istiyor ama bilmenin bedelini de biliyor. Söylersen yükü paylaşırsın; korursan yükü sen taşırsın, o da seni seyreder.',
      choices: [
        { t: 'Her şeyi anlat: Ocak’ı, yedi günü, borcu, Kaan’ın yarım sırrını', to: 'f8', set: 'anneye_ocak', guven: { anne: +1 } },
        { t: 'Elini tut, yalnızca “Hallederim anneanne” de', to: 'f8', set: 'anneyi_koru', guven: { anne: -1, ece: +1 } }] },

    f8: { set: 'sokak', mood: 'gece', on: ['anne'], son: true, lines: [
      [N, 'Anlatıyorsun. Gazinoyu, yedi masayı, şişeleri, Nurhan Hoca’yı, yedi günü. Kaan’ın sahil yolunda yarım bıraktığı cümleyi. Anneannen karanlıkta kıpırdamadan dinliyor.', 'anneye_ocak'],
      ['anne', 'Nurhan. Döküm. Annesini tanırdım. Ocak’ta yanımda otururdu, hep örgü örerdi. Kızı demek. Kızı da bir şey dilemiş demek. Herkes bir şey diler kuzum. Herkes.', 'anneye_ocak'],
      ['anne', 'Kaan’ın sırrı. Ona kızma. Bir çocuğu bir kadının bahçesinden çıkarmak için ne yaptığına göre yargılarsan, bana kimse bir şey diyemez artık.', 'anneye_ocak'],
      [N, 'Hallederim diyorsun. Anneannen elini sıkıyor. “Biliyorum” diyor. Sesi biliyorum demiyor. Ben de öyle demiştim, diyor.', 'anneyi_koru'],
      [N, 'Anneannen bir süre elini bırakmıyor. Sonra bırakıyor ve radyoyu açıyor. Ses en kısıkta. Şarkı değil, haber. Hava durumu. Yarın yağmur. Elli yılda ilk defa nakaratı bekleyerek değil, hava durumunu dinleyerek.', 'anneyi_koru'],
      [N, 'Telefonun cebinde titriyor. Gece yarısını bir geçiyor. Ece.'],
      [N, 'Mesajı açıyorsun. Uzun. Ece hiç uzun yazmaz. Üç kere başlamış, iki kere silmiş olmalı; ilk kelimeler büyük harfle, sonra küçülüyor.'],
      [N, '“Annem yarın sabah gidiyor. İzmir’e. Mert’i de alıyor. Teyzemin yanına. Babamla konuştular. Az önce. Kapı kapandı ya. O.”'],
      [N, '“Ben babamla kalıyorum. Okulum var diye. Annem ‘Siz gelirsiniz sonra’ dedi. Sonra. Ertelensin. Bunu ben dedim.”'],
      [N, '“Taşınmamız ertelendi. Bizim. Ama annemin taşınması ertelenmedi. Kelimesi kelimesine. Anladın mı? Pirinç bizi bekletmiyor. Bizi ikiye bölüyor.”'],
      [N, 'Ece’nin yazdıklarını okurken bir ses duyuyorsun. Yokuşun dibinden, Ece’nin apartmanının olduğu yerden. Bir arabanın bagajı kapanıyor. Gece yarısı. Biri şimdiden bavul yüklüyor.'],
      [N, 'Ekrana bakıyorsun. Kelimesi kelimesine. Bir dilek bir kelimenin etrafından dolaşmanın yolunu bulmuş. Ece’nin ailesi dileğin etrafından dolaşıyor. Dolaşırken dağılıyor.'],
      [N, 'Son bir mesaj geliyor, tek satır: “Sabah yedide yokuşun dibinde olur musun? Mert seni görmek istiyor. Parolayı söyleyecekmiş.”'],
      [N, 'Anneannen karanlıkta yüzüne bakıyor. Telefonun ışığı ikinizin yüzünü maviye boyuyor. Bir şey soruyor gözleriyle. Cevap vermiyorsun. Veremiyorsun. Ağzında bir kelime var ve o kelime hayır değil.'],
      [N, 'Yokuşun dibinde bir arabanın farları yanıyor, sönüyor, yeniden yanıyor. Birileri bir karar veriyor. Birileri bir karardan dönmeye çalışıyor. Bütün mahalle uyurken.'],
      [N, 'Yedi günden ikincisi bitiyor. Ve pirinç, sabırla, bir sonraki kelimeyi bekliyor.'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Ocak Defteri. Sabah yedide bir veda, bir öğretmenin elli yıllık sayfası ve Kaan’ın anlatmadığı yarım.' }
  }
};
