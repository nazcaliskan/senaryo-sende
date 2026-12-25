import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 5: "Adressiz Zarf"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/ODA214_KANON.md
// Pazartesi. Öğrenci işlerinde Sarp, karşısında Haydar Bey. Arka koridorda tablet: kayıt bahar döneminde donduruldu.
// Yıldız Vakfı Ekin'in gittiği sabah "bir ihbar üzerine" belge istemiş; yazı Sarp'ın masasında. Gülay Hoca kayıt komisyonunda.
// Kantinde Ilgaz ile Barış'ın kavgası. Radyo stüdyosunda Ekin'in istek kâğıtları. Gece çimlerde Su'nun yarım itirafı.
// D Blok 108'de Ilgaz'ın ayakkabı kutusu ("Açma. Ciddiyim."). Son: 04:02 Remzi Usta arar; zarf geldi, kapıda Haydar Bey.
// Mekânlar: resmi_daire (öğrenci işleri), kafe (kantin), bahce (çimler), okul (radyo stüdyosu), oda (D Blok 108 ve 214).
// Okunan önceki bayraklar: k2_laptop_ver / _birlikte / _verme, k3_fis_sarp, k4_haydar_dogru / _ort / _yarim, k4_iz_ilgaz / _birak / _yalanla, d8_kapi.
// Büyük kararlar: k5_vakif_geciktir / k5_vakif_birak (e1b), k5_kutu_ac / k5_kutu_kapali (e5).
// Genişletme (2026-12): g5kuyruk Sabah Fırını'nın önünde kuyruk (g5_kuyruk_yaz / _kapat / _sat -> e8) · g5anne Barış'ın annesi arar
//   (g5_bann_iyi / _soyle / _ver -> e4c) · tepki: e1b.

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  gorevler: [
    { id: 'o5_kayit', ad: 'Dondurulmuş', alt: 'Ekin kaydını dondurmuş ve kimseye söylememiş. Ne zaman, neden, nasıl geri döner?',
      adimlar: [{ id: 'kayit', ad: 'Kaydın durumunu öğren' }, { id: 'dosya', ad: 'Haydar Bey’in dosyasını topla' }, { id: 'gulay', ad: 'Gülay Hoca’ya danış' }],
      gerek: 2,
      odul: { guven: { ekin: +1 }, not: 'Ekin sana daha çok güveniyor · ipucu: dondurulan kayıt ocakta açılabilir. Ama burs?' } }],
  onceki: [
    ['Haydar Bey’e Ekin’in fırında çalıştığını söyledin.', 'k4_haydar_dogru'],
    ['Haydar Bey’e “laboratuvarda gece projesi” dedin.', 'k4_haydar_ort'],
    ['Haydar Bey’e “kendisi anlatmalı” dedin.', 'k4_haydar_yarim'],
    ['Fısıltı Kutusu fırın kapısındaki fotoğrafını attı. Ilgaz izini sürdü: “anonim_” ve pembe bir kılıf.', 'k4_iz_ilgaz'],
    ['Fısıltı Kutusu fırın kapısındaki fotoğrafını attı. Susup önce fırını korudun.', 'k4_iz_birak'],
    ['Fısıltı Kutusu fırın kapısındaki fotoğrafını attı. Kendi adınla cevap verdin.', 'k4_iz_yalanla'],
    ['Pazartesi sabahı Haydar Bey öğrenci işlerinden aradı: “Bankodaki çocuk söyleyemem dedi.”']],
  nodes: {
    g5soguk: { set: 'kafe', mood: 'gece', soguk: true, lines: [
      [N, 'Gece dördü iki geçiyor. Bir fırının kapısındaki basamakta, takım elbiseli bir adam oturuyor; dizlerinde ceketi, elinde bir simit.'],
      [N, 'İçeride, tezgâhın üstünde bir zarf duruyor. Üstünde adres yok, isim yok. Sadece üç rakam: 214.'],
      [N, 'Ama zarf o tezgâha varmadan önce koca bir pazartesi var.']],
      next: 'e0' },

    e0: { set: 'resmi_daire', on: ['sarp', 'haydar'], bolum: 'Bölüm 5 · Adressiz Zarf', soru: 'Bankonun önünde ne yapacaksın?', lines: [
      [N, 'Öğrenci işlerine koşarak giriyorsun. Uzun bir banko, arkasında üç bilgisayar ve yakasında “Öğrenci Asistanı” kartıyla Sarp.'],
      [N, 'Bankonun önünde Haydar Bey duruyor, şapkası elinde. Sarp ekrana bakıyor ama ekranda baktığı bir şey yok; gözleri sende.'],
      ['haydar', 'Fırını biliyorum. Sen söyledin. Şimdi bir de bu var. Bu çocuk bana evladımın kaydını söylemiyor.', 'k4_haydar_dogru'],
      ['haydar', 'Laboratuvara gittim, bulamadım. Kimse Ekin’i tanımıyor. Bu çocuk da bir şey söylemiyor.', 'k4_haydar_ort'],
      ['haydar', 'Bekledim. Bekleyemedim. Gelip sordum. Bu çocuk da bekle diyor.', 'k4_haydar_yarim'],
      ['sarp', 'Haydar Bey, kişisel bilgileri öğrencinin izni olmadan veremiyorum. Gerçekten veremiyorum. Kural.'],
      [N, 'Sarp “kural” derken sesi kampüsün gece sesi değil; bir bankonun arkasındaki yirmi iki yaşında birinin sesi.'],
      [N, 'Arkada iki kişi sıra bekliyor. Biri telefonunu yavaşça kaldırıyor.']],
      ipucu: 'Bu bankonun önünde üç kişi var: bir baba, kuralı tutan biri, bir de arada kalan sen.',
      choices: [
        { t: 'Haydar Bey’in koluna gir: “Gelin, bir çay içelim. Sonra konuşuruz.”', to: 'e0b', set: 'e0_cay', guven: { sarp: +1 } },
        { t: 'Sarp’a: “Bir şey söyle. Bir kelime. Adam üç gündür kapıda.”', to: 'e0b', set: 'e0_zorla', guven: { sarp: -1 } },
        { t: 'Telefonunu kaldıran kişiye dön: “İndir onu.”', to: 'e0b', set: 'e0_telefon', guven: { sarp: +1, ekin: +1 } }] },

    e0b: { set: 'resmi_daire', on: ['sarp', 'haydar'], lines: [
      [N, 'Haydar Bey seninle bekleme sandalyelerine yürüyor. Sarp arkanızdan dudaklarıyla “Teşekkürler” diyor.', 'e0_cay'],
      [N, 'Sarp sana bakıyor. Yüzünde kızgınlık yok, yorgunluk var. “Bir dakika” diyor sonunda. “Sadece bir dakika.”', 'e0_zorla'],
      [N, 'Telefonlu çocuk kızarıp telefonunu indiriyor. Haydar Bey sana dönüp bakıyor; bu bakışı daha önce bir otogarda, uğurlanan birinin yüzünde görmüştün.', 'e0_telefon'],
      [N, 'Haydar Bey bekleme sandalyesine çöküyor. Ceketinin cebinden kupürü çıkarıp dizinin üstünde düzeltiyor.'],
      [N, 'Sarp bankonun kapağını kaldırıp yanınıza geliyor, sesini alçaltıyor.'],
      ['sarp', 'Arka koridora gel. Haydar Bey burada kalsın. İki dakika.']],
      next: 'e1' },

    e1: { set: 'resmi_daire', on: ['sarp'], lines: [
      [N, 'Arka koridor dar, dosya dolaplarıyla dolu. Sarp bir tableti göğsüne bastırmış, kimse gelmesin diye kapıya bakıyor.'],
      ['sarp', 'Bunu sana göstermem yasak. Göstermezsem daha kötü. Bak, sonra unut.'],
      [N, 'Ekranda tek bir satır: “Aydemir, Ekin. Kayıt durumu: Donduruldu. Bahar yarıyılı. Gerekçe: Ailevi ve maddi zorunluluk. Dilekçe: 27 Nisan. Güz: Yenilenmedi.”'],
      [N, 'Ekin altı aydır öğrenci değil. Her pazar “burs yattı” diyen, her gece “kütüphaneye” giden Ekin.'],
      ['sarp', 'Laptoptaki “Yıldız” klasörü buymuş. Ben görünce anladım. O dilekçeyi nisanda benim bankoma getirdi. Elleri titriyordu.', 'k2_laptop_ver'],
      ['sarp', 'Babasının mesajını birlikte okuduk ya. “Burslu evladım.” O gece aklıma bu ekran geldi.', 'k2_laptop_birlikte'],
      ['sarp', 'Laptopu vermediğinde bunu zaten bildiğimi söyleyemedim. Söylemek istedim.', 'k2_laptop_verme'],
      ['sarp', 'İyi haber şu: ocakta başvurursa bahar döneminde dönebilir. Kötü haberi şimdi söyleyeceğim.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Unutmam ama.', y: 0, cevap: 'Biliyorum. O yüzden gösterdim.' }, { t: 'Sağ ol Sarp.', y: 1, cevap: 'Daha teşekkür etme. Bitmedi.' }] }],
      next: 'e1b' },

    e1b: { set: 'resmi_daire', on: ['sarp'], soru: 'Vakfın yazısına ne olacak?', lines: [
      [N, 'Sarp tabletin ekranını kaydırıyor. Antetli bir yazı: “Yıldız Vakfı. Bursiyerimiz hakkında ulaşan bir ihbar üzerine öğrenim belgesinin gönderilmesini rica ederiz.”'],
      [N, 'Tarihi geçen salı. Ekin’in gittiği sabah.'],
      ['sarp', 'Vakıf her ay bursu yatırmaya devam etmiş, çünkü kimse dondurmayı bildirmemiş. Şimdi biri bildirmiş. Bu yazı benim masama geldi; cevabı ben hazırlayıp sisteme gireceğim.'],
      ['sarp', 'Girersem vakıf bursu keser, geçmiş ayları da ister. Hepsini birden. Cumaya kadar girmeyebilirim. Yani unutmuş gibi yapabilirim. Yakalanırsam işim biter.'],
      [N, 'Sarp’ın parmakları tabletin kenarında beyazlamış. İstatistik dersi, şubattaki iş, bu banko; hepsi aynı ince ipe bağlı.'],
      ['sarp', 'Sana soruyorum çünkü ben karar veremiyorum. Ne yapayım?']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Bu çok ağır.', y: 1, cevap: 'Biliyorum. O yüzden soruyorum.' }, { t: '(tableti tut)', y: 0 }] }],
      ipucu: 'Ekin’e zaman kazandırmak Sarp’a pahalıya patlayabilir. Kimin neyi kaybedeceğini sen seçiyorsun.',
      choices: [
        { t: '“Cumaya kadar bekle. Ekin’e zaman lazım.”', to: 'e2', set: 'k5_vakif_geciktir', guven: { sarp: +1, ekin: +1 }, adim: 'o5_kayit.kayit', delil: 'kayit_dondurma',
          buyuk: 'Sarp’tan vakfın yazısını bekletmesini istedin. İşini riske attı.' },
        { t: '“Senin işini yakmam. Ne gerekiyorsa onu yap.”', to: 'e2', set: 'k5_vakif_birak', guven: { sarp: +1 }, adim: 'o5_kayit.kayit', delil: 'kayit_dondurma',
          buyuk: 'Sarp’ın işini korudun. Vakfın yazısı zamanında işlenecek.' }] },

    e2: { set: 'kafe', on: ['haydar'], soru: 'Haydar Bey’e ne söyleyeceksin?', lines: [
      [N, 'Sarp gözlerini kapatıp başını duvara yaslıyor. “Cuma” diyor. “Cuma sabahı.” Sonra gülüyor, korkuyla. “Bunu radyoda anlatırım bir gün.”', 'k5_vakif_geciktir'],
      [N, 'Sarp nefesini bırakıyor. “Sağ ol” diyor. Ardından “Ekin’e söyleyeceğim” diye ekliyor, “bir şekilde. Bulursak.”', 'k5_vakif_birak'],
      [N, 'Bekleme salonunda Haydar Bey’in yanındasın. Elinde makineden alınmış, soğumuş bir çay. Kupür dizinin üstünde, kenarı ıslanmış.'],
      ['haydar', 'O çocuk sana bir şey gösterdi. Yüzünden belli. Ben okuması yazması zor bir adamım ama yüz okurum.'],
      ['haydar', 'Söyle bana. Evladım okuyor mu?'],
      [N, 'Cebinde elin telefonunun kenarını sıkıyor. Ekran kararmış, ama tabletteki satır hâlâ gözünün önünde.']],
      ipucu: 'Bir baba bu soruyu ikinci kez soruyor. Bu sefer daha yakından.',
      choices: [
        { t: '“Bahar döneminde kaydını dondurmuş. Annesi hastalanınca. Ocakta dönebilir.”', to: 'e2b', set: 'e2_kayit', guven: { ekin: -1 } },
        { t: '“Bana perşembeye kadar zaman verin. Ekin size kendisi söylesin.”', to: 'e2b', set: 'e2_zaman', guven: { ekin: +1 } },
        { t: '“Okuyor Haydar Bey. Biraz ara verdi, o kadar.”', to: 'e2b', set: 'e2_yalan' }] },

    e2b: { set: 'kafe', on: ['haydar'], lines: [
      [N, 'Haydar Bey hiçbir şey demiyor. Kupürü katlayıp cebine koyuyor, sonra yeniden çıkarıp bakıyor. “Annesi hastalanınca” diyor. “Nisan. Biz ona hiç sormadık. O da bize söylemedi.”', 'e2_kayit'],
      [N, 'Haydar Bey uzun süre sana bakıyor. “Perşembe” diyor. “Çarşamba gecesi pansiyonun kapısını açık bırakacağım.” Çayından bir yudum alıp yüzünü buruşturuyor; soğumuş.', 'e2_zaman'],
      [N, 'Haydar Bey başını sallıyor. “Ara” diyor. “Ara vermek iyidir. Toprak da ara verir.” Ama gözleri kupürden kalkmıyor.', 'e2_yalan'],
      [N, 'Kalkarken çantasındaki dosyanın kapağı açılıyor ve içindekiler bekleme salonunun parlak zeminine dağılıyor.']],
      next: 'g5ara' },

    g5ara: { set: 'resmi_daire', on: ['haydar'], lines: [
      [N, 'Haydar Bey eğilmeye çalışıyor; dizleri izin vermiyor. Kâğıtlar sıra makinesinin dibine, ıslak zemin levhasının yanına kadar kaymış.']],
      ipucu: 'Bir babanın çantasında, çocuğunun bütün hayatı. Hepsi önemli değil; ama bazıları çok önemli.',
      oyun: { tur: 'ara', soru: 'Haydar Bey’in dağılan kâğıtlarını topla.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sira', ad: 'Sıra makinesi', t: 'Sıra makinesinin dibinde bir ilkokul birinci sınıf karnesi. Öğretmenin notu: “Ekin okumayı çok sever. Kitapları geri getirmeyi unutur.”' },
          { yer: 'zemin', ad: 'Parlak zemin', t: 'Parlak zeminde, katlanmış bir resim kâğıdı. Pastel boyayla gözlüklü bir karga. Altında çocuk yazısı: “Profesör.”' },
          { yer: 'saksi', ad: 'Büyük saksı', t: 'Saksının dibine bir fotoğraf düşmüş: hastane bahçesinde, tekerlekli sandalyede bir kadın gülümsüyor. Arkasında: “Nisan.”' },
          { yer: 'islak', ad: 'Islak zemin levhası', bos: true, t: 'Levhanın yanında bir kâğıt yok, sadece bir otobüs bileti. Köyden İstanbul’a, tek yön.' },
          { yer: 'bayrak', ad: 'Bayrak', bos: true, t: 'Bayrağın dibinde kimsenin kâğıdı yok. Bir kurşun kalem, ucu kırık.' }],
        sonucMetni: { tamam: 'Bir karne, bir karga, bir fotoğraf. Haydar Bey hepsini kupürün arasına koyuyor.', eksik: 'Haydar Bey “Bırak evladım” diyor. “Kalanları ben toplarım.”' } },
      choices: [
        { t: 'Kâğıtları topladın.', to: 'e2c', sonuc: 'tamam', set: 'g5_dosya', guven: { ekin: +1 }, adim: 'o5_kayit.dosya' },
        { t: 'Birkaçını topladın.', to: 'e2c', set: 'g5_dosya_yarim' }] },

    e2c: { set: 'oda', on: ['haydar', 'nurten'], soru: 'Haydar Bey’e odada ne göstereceksin?', lines: [
      [N, 'Haydar Bey karga resmini katlamadan, düz tutarak dosyaya koyuyor. “Bunu o yaptı” diyor. “Altı yaşında.”', 'g5_dosya'],
      [N, 'Haydar Bey kalan kâğıtları kendisi topluyor, dizine dayanarak. Kalkarken yüzü bir an kırışıyor.', 'g5_dosya_yarim'],
      ['haydar', 'Evladımın odasını görebilir miyim? Bir kere. Dokunmam.'],
      [N, 'Nurten Abla kuralı biliyor; aileler yukarı çıkamaz. Haydar Bey’e bakıyor, sonra sana. Anahtar kutusunu açıp “On dakika” diyor. “Ben görmedim.”'],
      [N, '214’ün kapısında Haydar Bey şapkasını çıkarıyor. İçeri bir camiye girer gibi giriyor. Ekin’in toplu yatağına, dolabın kapağındaki anayasaya, pervazdaki kaktüse bakıyor.'],
      ['haydar', 'Burası mı? Bu kadar küçük mü? Mektuplarında “odam güneş alıyor” yazıyordu.'],
      [N, 'Balkon kapısından gerçekten güneş giriyor, Profesör’ün üstüne. Masada mavi defter duruyor, lastiği takılı.']],
      ipucu: 'Bu odada Ekin’in üç kuralı var. Birini bir baba için çiğneyebilirsin.',
      choices: [
        { t: 'Profesör’ü göster: “Bunun adı Profesör. Karga gibi.”', to: 'e2d', set: 'e2c_profesor', guven: { ekin: +1 } },
        { t: 'Dolaptaki anayasayı göster: “Üç madde. Biri benim.”', to: 'e2d', set: 'e2c_anayasa' },
        { t: 'Mavi defteri al, Haydar Bey’e uzat.', to: 'e2d', set: 'e2c_defter', guven: { ekin: -2 } }] },

    e2d: { set: 'oda', on: ['haydar'], lines: [
      [N, 'Haydar Bey kaktüse eğiliyor, dokunmuyor. “Profesör” diyor, kaktüse. “Sen de mi buradasın?” Gülüyor, gözleri yaşlı.', 'e2c_profesor'],
      [N, 'Haydar Bey gözlüğünü takıp anayasayı yüksek sesle okuyor. “Gece yarısı kalkarsam uyanma.” Duruyor. “Gece yarısı” diye tekrarlıyor. Okumayı bırakıyor.', 'e2c_anayasa'],
      [N, 'Haydar Bey defteri alıyor ama açmıyor. Kapağına uzun uzun bakıp geri masaya koyuyor. “Bu onun” diyor. “Ben okumam.” Defter, Ekin’in üçüncü kuralına senden daha sadık birinin elinden geçiyor.', 'e2c_defter'],
      [N, 'Kapıdan çıkarken Haydar Bey eşiğe takılıyor, sonra geri dönüp Ekin’in yatağının köşesini düzeltiyor. Köşe zaten düzgün.'],
      ['haydar', 'Kızmadım. Söyleyin ona. Kızmadım.']],
      next: 'e3' },

    e3: { set: 'bahce', on: ['gulay'], soru: 'Gülay Hoca’ya ne soracaksın?', lines: [
      [N, 'Öğleden sonra Gülay Hoca’yı çimlerin kenarındaki bankta buluyorsun. Önünde bir yığın vize kâğıdı, kucağında bir termos.'],
      ['gulay', 'Kaktüsü suluyor musun?'],
      [N, '“Suluyorum hocam” diyorsun. Gülay Hoca kâğıtları dizinin üstünde topluyor.'],
      ['gulay', 'Ben fen fakültesinin kayıt komisyonundayım, biliyor musun? Kimse bilmez. Sıkıcı bir komisyon. Geçen bahar bir öğrenci kapımı çaldı, kayıt dondurmayı sordu. Sonra bir daha gelmedi.'],
      [N, 'Sana bakıyor. Bu bakışın içinde bir soru yok; bir cevabı bekliyor.']],
      ipucu: 'Gülay Hoca bir şey biliyor ve bir şey sezdi. Ne kadarını açacağın sana bağlı.',
      choices: [
        { t: '“O öğrenci benim oda arkadaşım hocam. Ekin.”', to: 'e3b', set: 'e3_ekin', guven: { ekin: -1 }, adim: 'o5_kayit.gulay' },
        { t: '“Varsayalım biri ocakta dönmek istiyor. Ne yapmalı?”', to: 'e3b', set: 'e3_varsayim', guven: { ekin: +1 }, adim: 'o5_kayit.gulay' },
        { t: '“Teşekkürler hocam. Bir gün yine konuşalım.”', to: 'e3b', set: 'e3_sonra' }] },

    e3b: { set: 'bahce', on: ['gulay'], lines: [
      ['gulay', 'Biliyordum. Kaktüs çizdiğinde anladım. Bak, ocak sonuna kadar dekanlığa dilekçe. Belgeler, bir de bir hocanın imzası. İmzayı ben atarım. Ama kendisi gelecek.', 'e3_ekin'],
      ['gulay', 'Varsayalım. Ocak sonuna kadar dekanlığa dilekçe. Gerekçe, belgeler, bir hocanın imzası. Varsayalım ki o hoca benim.', 'e3_varsayim'],
      ['gulay', 'Konuşuruz. Benim kapım salı ve perşembe açık. Kaktüs çizen herkese.', 'e3_sonra'],
      [N, 'Gülay Hoca termosundan iki bardağa çay koyuyor, birini sana veriyor. Geçen hafta otoparkta ağlarken çekilen fotoğrafı hiç anmıyor; sen de anmıyorsun.'],
      ['gulay', 'Bir şey daha. Kimse kendi hikâyesini başkasının ağzından duymak istemez. Ben bunu geçen hafta öğrendim.']],
      next: 'g5kuyruk' },

    // Ek sahne (komplikasyon, 4. bölümdeki fırın fotoğrafının sonucu): Sabah Fırını'nın önünde kuyruk. Karşılığı e8'de, Remzi Usta'nın telefonunda.
    g5kuyruk: { set: 'bahce', soru: 'Remzi Usta’nın torununa ne yazacaksın?', lines: [
      [N, 'Gülay Hoca gidince telefonun titriyor. Bilmediğin bir numara: “Remzi Usta’nın torunuyum. Dedem yazamıyor, ben yazıyorum.”'],
      [N, 'Arkasından bir fotoğraf geliyor: Sabah Fırını’nın önünde on beş kişilik bir kuyruk. Biri kartona “214 simidi” yazmış, kuyruktaki herkes telefonunu kaldırmış.'],
      [N, 'Bir mesaj daha: “Dedem simit yetiştiremiyor. Bir de arka kapıyı soran oldu. Ne yapalım?”']],
      ipucu: 'Fırının önündeki kalabalık bu gece de orada olursa, Ekin’in getireceği zarf da onların önünden geçecek.',
      choices: [
        { t: 'Kendi hesabından yaz: “Orası bir fırın. Ekmeğinizi alın, gidin.”', to: 'e6', set: 'g5_kuyruk_yaz' },
        { t: '“Dedene söyle, bugün erken kapatsın.”', to: 'e6', set: 'g5_kuyruk_kapat' },
        { t: '“Arka kapıyı kilitlesin. Kuyruk dursun, simit satsın.”', to: 'e6', set: 'g5_kuyruk_sat' }] },

    e6: { set: 'kafe', on: ['ilgaz', 'baris', 'su'], soru: 'Kavgada ne yapacaksın?', lines: [
      [N, 'Akşamüstü kantinde masaya oturur oturmaz Ilgaz’ın sesi yükseliyor. Onu hiç bu kadar yüksek sesle konuşurken duymamıştın.'],
      ['ilgaz', 'Barış, gece üçte laptopumda ne yapıyorsun? Geçmişe baktım. Her gece üçü on beşte açılıyor, üçü yirmide kapanıyor.'],
      ['baris', 'Ödev kanka. Ne yapacağım? Benim bilgisayar yandı, biliyorsun.'],
      ['ilgaz', 'Gece üçte ödev mi? Telefonunu ver o zaman. Bir bakayım.'],
      [N, 'Barış telefonunu göğsüne bastırıyor. Sarı kılıf avucunun içinde.'],
      ['baris', 'Vermem. Kimse kimsenin telefonuna bakmaz. Bu kadar mı güveniyorsun bana?'],
      [N, 'Su ikisinin arasında, telefonunun pembe kılıfını kolunun altına saklıyor. Masada herkes bir telefon saklıyor.']],
      ipucu: 'Bu masada bir arkadaşlık çatlıyor. Hangi tarafa eğildiğin ikisine de bir şey söyleyecek.',
      choices: [
        { t: 'Ilgaz’ın yanında dur: “Barış, saklayacak bir şeyin yoksa göster.”', to: 'e6b', set: 'e6_ilgaz', guven: { ilgaz: +1, baris: -1 } },
        { t: 'Barış’ın yanında dur: “Ilgaz, yeter. Telefon onun.”', to: 'e6b', set: 'e6_baris', guven: { baris: +1, ilgaz: -1 } },
        { t: 'Masaya elini koy: “İkiniz de oturun. Bu kavga Fısıltı’nın işine yarar.”', to: 'e6b', set: 'e6_ara', guven: { baris: +1 } }] },

    e6b: { set: 'kafe', on: ['ilgaz', 'baris'], lines: [
      [N, 'Barış sana bakıyor; ilk kez gülmeden. “Sen de mi?” diyor. Telefonunu cebine koyup kalkıyor. Tepsideki patates yere dökülüyor.', 'e6_ilgaz'],
      [N, 'Ilgaz kâğıtlarını toplayıp kalkıyor. “Tamam” diyor. Sana değil, masaya. Barış bir şey demeden arkasından bakıyor.', 'e6_baris'],
      [N, 'İkisi de oturmuyor ama gitmiyor da. Barış sonunda “Ben bugün odaya dönmeyeceğim” diyor. “Kafam karışık.”', 'e6_ara'],
      [N, 'Barış o gece odaya dönmüyor. Ertesi gece de dönmeyecek.'],
      [N, 'Ilgaz masaya geri oturuyor. Ellerini yüzüne kapatıyor, sonra çekiyor.'],
      ['ilgaz', 'Sekiz yıldır kimseye bağırmadım. Annem duysa utanır.']],
      next: 'g5anne' },

    // Ek sahne (yan karakter): Barış'ın annesi seni arıyor. Karşılığı e4c'de, Barış'ın gece telefonunda.
    g5anne: { set: 'sokak', soru: 'Barış’ın annesine ne diyeceksin?', lines: [
      [N, 'Kantinden çıkarken telefonun çalıyor. Ankara kodlu bir numara. “Barış’ın annesiyim” diyor bir kadın, nefes nefese. “Seni hikâyelerinden tanıyorum, kusura bakma.”'],
      [N, '“İki gündür telefonunu açmıyor. Hep sizin masanın fotoğrafını atar, arkadaşı sensin. Yemek yiyor mu, onu söyle bana yeter.”'],
      [N, 'Kantinin camının önünde Barış’ın sarı beresi görünüyor. Tek başına duruyor, telefonuna bakıyor; çalan telefonu açmıyor.']],
      ipucu: 'Barış herkesi güldürüyor ama annesine iki gündür cevap vermiyor. Araya girersen bunu bilecek.',
      choices: [
        { t: '“Yiyor teyze. Şu an yanındayım.”', to: 'e4', set: 'g5_bann_iyi' },
        { t: '“Biraz üzgün. Sizi aramasını söylerim.”', to: 'e4', set: 'g5_bann_soyle' },
        { t: 'Camın önüne yürü, telefonu Barış’ın eline ver.', to: 'e4', set: 'g5_bann_ver' }] },

    e4: { set: 'okul', mood: 'gece', on: ['sarp'], soru: 'Sarp’a ne diyeceksin?', lines: [
      [N, 'Akşam dokuzda Radyo Kuzey’in bodrumundasın. Dar bir stüdyo, yumurta kolisi gibi duvarlar, iki mikrofon. Sarp seni yayına bir saat kala çağırmış.'],
      [N, 'Masanın çekmecesinden lastikle bağlanmış bir deste kâğıt çıkarıyor. Hepsi Ekin’in yazısı. “Gece Yarısı Treni. Sadece makinist uyanık.” Tarih tarih.'],
      ['sarp', 'Yüz yetmiş iki gece. Saydım. Hepsini sakladım. Kimse bilmiyor.'],
      [N, 'Destenin en altında bir kâğıdın arkasına bir çan eğrisi çizilmiş. Eğrinin ortasına bir ok: “Sarp burada. Yetmiş.”'],
      ['sarp', 'Bunu bana geçen dönem çizdi. “Finalde yetmiş alırsın” dedi. Dördüncü denemem. Yetmiş alırsam mezun olurum.'],
      [N, 'Kırmızı “Yayında” lambası sönük. Sarp kâğıtları senin önüne itiyor, kendi elini çekmiyor.']],
      ipucu: 'Sarp bu kâğıtları kimseye göstermedi. Ne dediğin, finale kadar onunla kalacak.',
      choices: [
        { t: '“Yetmiş alırsan Ekin’e kendin söylersin. Ben de dinlerim.”', to: 'e4b', set: 'e4_iddia', guven: { sarp: +1 } },
        { t: '“Bu kâğıtları neden sakladın?”', to: 'e4b', set: 'e4_neden' },
        { t: 'Elini kâğıtların üstündeki elinin üstüne koy.', to: 'e4b', set: 'e4_el', guven: { sarp: +1 } }] },

    e4b: { set: 'okul', mood: 'gece', on: ['sarp'], lines: [
      ['sarp', 'Anlaştık. Yetmiş. Yetmiş birse sana kahve. Altmış dokuzsa radyoyu bırakırım.', 'e4_iddia'],
      [N, 'Gülüyor, ama şaka yapmıyor. Çan eğrisini ışığa tutuyor.', 'e4_iddia'],
      ['sarp', 'Çünkü biri her gece bana yazıyordu ve ben hiç cevap vermedim. Sadece çaldım. Şimdi cevap vermek istiyorum ve adres yok.', 'e4_neden'],
      [N, 'Sarp elini çekmiyor. Yayına kırk dakika var. Bir süre ikiniz de bir şey söylemiyorsunuz.', 'e4_el'],
      ['sarp', 'Bunu yayında söylemem. Ama sana söylüyorum: Sen de bu kampüste gece uyanık olan birisin artık.', 'e4_el'],
      [N, 'Stüdyonun kapısı vuruluyor. Teknisyen “Beş dakika” diyor. Sarp kâğıtları çekmeceye geri koyuyor ve kilitliyor.']],
      next: 'e4c' },

    e4c: { set: 'sokak', mood: 'gece', on: ['baris'], soru: 'Barış’a ne diyeceksin?', lines: [
      [N, 'Radyodan çıkınca telefonun çalıyor. Barış. Arkadan otobüs sesleri, bir de rüzgâr.'],
      ['baris', 'Kanka. Uyumadın değil mi. Bir şey soracağım, felsefi.'],
      ['baris', 'Diyelim ki biri bir şeyi şaka diye başlattı. Sonra herkes güldü, sonra herkes bekledi. Sonra şaka bırakılamaz oldu. O kişi kötü biri mi?'],
      [N, 'Durağın ışığı altında, sarı bereli birini hayal ediyorsun. Barış’ın sesi hiç bu kadar düz olmamıştı.'],
      ['baris', 'Boş ver. Pilav meselesi. Ilgaz’a söyle, şarj aletini yarın getiririm.'],
      ['baris', 'Bir de annem aradı. Ona “yanındayım” demişsin. Yanımda değildin kanka. Ama sağ ol.', 'g5_bann_iyi'],
      ['baris', 'Bir de annemi aradım. Senin yüzünden. Önce ağladı, sonra pilav tarifimi düzeltti.', 'g5_bann_soyle'],
      ['baris', 'Bir de telefonu elime tutuşturdun ya. Annem yarım saat konuştu. Ben hiç konuşmadım, iyi geldi.', 'g5_bann_ver']],
      ipucu: 'Barış bir şey itiraf etmeye bir adım yaklaştı. Cevabın onu ya bir adım daha getirir ya geri iter.',
      choices: [
        { t: '“Kötü değil. Ama bırakmazsa kötü olur.”', to: 'e7', set: 'e4c_birak', guven: { baris: +1 } },
        { t: '“Barış, neredesin? Geleyim mi?”', to: 'e7', set: 'e4c_gel', guven: { baris: +1 } },
        { t: '“Pilav meselesi değil bu. Neyi başlattın?”', to: 'e7', set: 'e4c_sor', guven: { baris: -1 } }] },

    e7: { set: 'bahce', mood: 'gece', on: ['su'], soru: 'Su’ya ne diyeceksin?', lines: [
      [N, 'Barış bir süre susuyor. “Bırakmazsa” diye tekrarlıyor. “Tamam.” Hat kapanıyor.', 'e4c_birak'],
      [N, 'Barış gülüyor, kısa. “Gelme kanka. Ben iyiyim. Yarın kantinde.” Hat kapanıyor; otobüs sesi son anda kesiliyor.', 'e4c_gel'],
      [N, 'Barış hiçbir şey söylemeden kapatıyor. Bir dakika sonra bir mesaj: “Pilav. Dedim ya.”', 'e4c_sor'],
      [N, 'Gece on bir. Yurda dönerken çimlerde, karanlıkta birinin oturduğunu görüyorsun. Su. Dizlerini kucaklamış, telefonu ters.'],
      ['su', 'Otur. Lütfen. Bir dakika. Gerçekten bir dakika.'],
      [N, 'Yanına oturuyorsun. Çim ıslak. Su bileziğini çeviriyor, ezik tarafı ay ışığında parlıyor.'],
      ['su', 'Ekin beni bir yerde gördü. Çok erken bir saatte. Ben korktum. Görmesinden değil, söylemesinden. Teyzem Esenyurt’ta, ben onun yanında kalıyorum. Nişantaşı yok.'],
      ['su', 'Bunu kimse bilmiyor. Sen de bilme, olur mu? Ben sadece... birine söylemezsem patlayacaktım.'],
      [N, 'Fotoğrafın köşesindeki pembe bulanıklığı, Ilgaz’ın “taşlı” dediği kılıfı hatırlıyorsun.', 'k4_iz_ilgaz'],
      [N, 'Su’nun yanındaki telefon titriyor; ekranında “Teyzem” yazıyor. Açmıyor.']],
      ipucu: 'Su ilk kez maskesini indirdi. Bu gece ne yaparsan, bir daha indirip indirmeyeceğini o belirleyecek.',
      choices: [
        { t: 'Elini tut: “Kimse bilmeyecek. Benden duymayacaklar.”', to: 'e7b', set: 'e7_tut', guven: { su: +1 } },
        { t: '“Su, fırının kapısındaki fotoğrafı sen mi çektin?”', to: 'e7b', set: 'e7_sor', guven: { su: -1 } },
        { t: 'Bir şey deme. Teyzesinin aramasını göster: “Aç. Merak ediyordur.”', to: 'e7b', set: 'e7_teyze', guven: { su: +1 } }] },

    e7b: { set: 'bahce', mood: 'gece', on: ['su'], lines: [
      [N, 'Su elini çekmiyor. “Teşekkür ederim” diyor, çok yavaş. Hiç kimseye bu kelimeyi böyle söylememiş gibi.', 'e7_tut'],
      [N, 'Su’nun yüzü bir an kapanıyor, kapı gibi. “Ne fotoğrafı?” diyor. Sesi bir oktav yükseliyor. “Ben fotoğraf çekmem, ben hikâye çekerim.” Kalkıp gidiyor; ıslak çimde ayak izleri kalıyor.', 'e7_sor'],
      [N, 'Su telefonu açıyor. “Teyze, geliyorum” diyor. “Son otobüse yetişirim.” Kapatınca gülüyor, ağlarken. “İki otobüs bir metrobüs” diyor. “Her sabah.”', 'e7_teyze'],
      [N, 'Telefonun titriyor. Annen yazıyor. Bu saatte.']],
      ipucu: 'Annen bir fotoğraf görmüş. Ensenden tanımış.',
      oyun: { tur: 'sohbet', kim: 'annen', soru: 'Annen yazıyor.', akis: [
        ['annen', 'kuzenin yine bir şey attı. bir fırının önünde biri. ben senin enseni tanırım'],
        ['annen', 'o sen misin'],
        { secenek: [
          { t: 'Benim anne. Oda arkadaşımı arıyorum.', y: 1, cevap: [['annen', 'buldun mu'], ['annen', 'bulunca bana söyle. bir tencere bir şey yaparım']] },
          { t: 'Değilim anne. Benzetmişsin.', y: -1, cevap: [['annen', 'peki'], ['annen', 'ensen de benzemiş']] },
          { t: 'Uzun hikâye. Hafta sonu anlatırım.', y: 0, cevap: [['annen', 'hafta sonu ararım. kaçma']] }] },
        ['annen', 'ılgaz iyi mi. annesi soruyor'],
        { secenek: [
          { t: 'İyi. Bugün biraz kavga etti ama.', y: 1, cevap: [['annen', 'ılgaz mı kavga etti'], ['annen', 'kıyamet kopuyor demek']] },
          { t: 'İyi anne. Herkes iyi.', y: 0, cevap: [['annen', 'herkes iyi diyen birini tanırım. baban da öyle der']] }] }],
        sonucMetni: { iyi: 'Annen bir dua yolluyor, sonra bir tencere fotoğrafı.', orta: 'Annen “yarın ararım” yazıyor.', kotu: 'Annen çevrimdışı. Ama biliyor.' } },
      choices: [
        { t: 'Annene doğruyu söyledin.', to: 'e5', sonuc: 'iyi', set: 'e7_anne_dogru' },
        { t: 'Annenle yazıştın.', to: 'e5', set: 'e7_anne' }] },

    e5: { set: 'oda', mood: 'gece', on: ['ilgaz'], soru: 'Kutuya ne yapacaksın?', lines: [
      [N, 'Gece birde Ilgaz arıyor: “Gel. Barış yok. Bir şey göstereceğim.” D Blok, 108. Barış’ın yatağı bomboş; yastığın yanında bir çift sarı terlik.'],
      [N, 'Ilgaz ekranı sana çeviriyor. “Anonim alt çizgi” diyor. “Sonrası hâlâ yok. Ama bir şey var: o fotoğrafı yollayan hesap da üçü on yedide yazmamış. Sabah yediyi altı geçe.”', 'k4_iz_ilgaz'],
      [N, 'Ilgaz sana çay koymak için koridora çıkıyor. Yere düşen kalemine uzanırken Ilgaz’ın yatağının altında bir ayakkabı kutusu görüyorsun.'],
      [N, 'Kutunun etrafı defalarca bantlanmış. Kapağında Ilgaz’ın el yazısı: “Açma. Ciddiyim.” Bandın bir ucu kalkmış; bir parmak yeter.'],
      [N, 'Kutunun yanında, sarı terliğin teki duruyor. Barış’ın. Kutunun kapağında bir parmak izi var, unlu değil, yağlı; pilav yağı.'],
      [N, 'Koridorda Ilgaz’ın terlik sesleri. Çaydanlık mutfakta. En az iki dakikan var.']],
      ipucu: 'Bir kutu, sekiz yıllık bir şey ve iki dakika. Açarsan geri kapatabilirsin; ama açtığını sen bileceksin.',
      choices: [
        { t: 'Bandın kalkık ucunu kaldır. Kutuyu aç.', to: 'e5b', set: 'k5_kutu_ac', guven: { ilgaz: -1 },
          buyuk: 'Ilgaz’ın “Açma. Ciddiyim.” yazan kutusunu açtın.' },
        { t: 'Kutuyu yatağın altına geri it. Kalemini al.', to: 'e5b', set: 'k5_kutu_kapali', guven: { ilgaz: +1 },
          buyuk: 'Ilgaz’ın kutusunu açmadın.' }] },

    e5b: { set: 'oda', mood: 'gece', on: ['ilgaz'], soru: 'Ilgaz’a kutuyu söyleyecek misin?', lines: [
      [N, 'Kutunun içinde zarflar var, tarih sırasıyla, hepsi pullu ama hiçbiri yapıştırılmamış. En üsttekinin ucu açık. İçinde tek cümle: “Bugün senin dizin kanadı, ben senden çok ağladım. Sekizinci sınıf.”', 'k5_kutu_ac'],
      [N, 'Zarflardan biri sana yazılmış. Hepsi sana yazılmış. Bandı yerine bastırıp kutuyu yatağın altına itiyorsun; ellerin titriyor.', 'k5_kutu_ac'],
      [N, 'Kutuyu yatağın altına, tam eski yerine itiyorsun. Bandın kalkık ucunu da düzeltiyorsun, kimse fark etmesin diye.', 'k5_kutu_kapali'],
      [N, 'Ilgaz iki bardakla dönüyor. Birini sana uzatıyor, susamlı simidi verir gibi.'],
      ['ilgaz', 'Ne oldu? Yüzün bembeyaz.'],
      [N, 'Yatağın altına bakmamak için çaya bakıyorsun.']],
      ipucu: 'Bazı sırlar anlatıldıkça hafifler, bazıları ağırlaşır.',
      choices: [
        { t: '“Kalemim yatağının altına kaçtı. Kutun orada. Açmadım.”', to: 'e5c', if: 'k5_kutu_kapali', set: 'e5_soyle', guven: { ilgaz: +1 } },
        { t: '“Hiç. Yorgunum.”', to: 'e5c', set: 'e5_sus' },
        { t: '“Ilgaz... kutunu açtım. Özür dilerim.”', to: 'e5c', if: 'k5_kutu_ac', set: 'e5_itiraf' }] },

    e5c: { set: 'oda', mood: 'gece', on: ['ilgaz'], soru: 'Ilgaz’ın yara izine ne diyeceksin?', lines: [
      [N, 'Ilgaz bir an donuyor. Sonra çayını içiyor, çok sıcak, yüzünü buruşturuyor ama bırakmıyor. “Biliyordum açmayacağını” diyor. Kulakları kızarıyor.', 'e5_soyle'],
      [N, 'Ilgaz başını sallıyor. “Uyu burada istersen” diyor. “Barış dönmeyecek.” Yatağın altı karanlık; kutu orada.', 'e5_sus'],
      [N, 'Ilgaz’ın elindeki bardak duruyor. Uzun bir süre hiçbir şey söylemiyor. Sonra “Hangisini okudun?” diyor. Söylüyorsun. “O ilkiydi” diyor. “Neyse ki ilki.” Ama sana bakmıyor.', 'e5_itiraf'],
      [N, 'Gece ikiye doğru masa lambasının altında Ilgaz’ın kaşındaki ince izi daha net görüyorsun. Baktığını fark edip eliyle örtüyor, bu sefer vazgeçmiyor.'],
      ['ilgaz', 'Geçen kış. Buzda düştüm. Yurda simit taşıyordum, sabah. Simitler kurtuldu, kaşım kurtulmadı.'],
      [N, '“Kime simit taşıyordun sabahın köründe?” diye soruyorsun. Ilgaz omuz silkiyor.'],
      ['ilgaz', 'Kimseye. Alışkanlık. Mahallede her sabah iki simit alırdım ya. Biri senin. Buraya gelince de iki aldım. Bir yıl boyunca.']],
      ipucu: 'Bir yıl boyunca her sabah iki simit. Birinin sahibi buradaydı, ama gelmemişti.',
      choices: [
        { t: 'Elini kaşındaki izin üstüne koy: “Bana yazsaydın.”', to: 'e8', set: 'e5c_iz', guven: { ilgaz: +1 } },
        { t: 'Gül: “İkinci simitleri kim yedi o zaman?”', to: 'e8', set: 'e5c_gul' },
        { t: 'Bir şey deme. Çayını bitir, başını masaya koy.', to: 'e8', set: 'e5c_sus' }] },

    e8: { set: 'oda', mood: 'gece', son: true, on: ['ilgaz'], lines: [
      [N, 'Ilgaz elini çekmiyor, senin elinin altında gözlerini kapatıyor. “Yazamadım” diyor. “Yazdım da gönderemedim.” Yatağın altındaki kutu ikinizin de aklında.', 'e5c_iz'],
      [N, 'Ilgaz gülüyor. “Güvercinler” diyor. “Bütün kampüsün güvercinleri benim ikinci simitlerimle büyüdü.”', 'e5c_gul'],
      [N, 'Başını masaya koyuyorsun. Ilgaz lambayı kısıyor ve üstüne kendi hırkasını örtüyor; sen uyuyor gibi yapıyorsun, birinci madde.', 'e5c_sus'],
      [N, 'Ilgaz’ın masasında, kitabın üstünde uyuyakalıyorsun. Fırının kapısında durmaya söz vermiştin; saat üçü geçmiş.', 'd8_kapi'],
      [N, 'Gece dördü iki geçe telefonun çalıyor. Remzi Usta. Sesi fısıltı gibi, ama fırının sesi arkadan geliyor.'],
      ['ilgaz', 'Kim arıyor bu saatte?'],
      [N, 'Remzi Usta önce kuyruğu söylüyor: senin yazından sonra akşama doğru dağılmış, kapı boşalmış.', 'g5_kuyruk_yaz'],
      [N, 'Remzi Usta önce kepengi söylüyor: akşam yedide indirmiş, arka kapıyı yalnızca bir kişi bilirmiş.', 'g5_kuyruk_kapat'],
      [N, 'Remzi Usta önce simidi söylüyor: bugün üç yüz tane satmış, kuyruk gece yarısına kadar dağılmamış.', 'g5_kuyruk_sat'],
      [N, 'Remzi Usta tek nefeste söylüyor: “Zarf geldi. Üstünde iki yüz on dört yazıyor. Bir de... kapıda Ekin’in babası oturuyor. Gece üçten beri. Ne yapayım?”']],
      gelecek: 'Bir fırının tezgâhında adressiz bir zarf, kapısında bir baba. Moda’ya ilk otobüs beşte.' }
  }
};
