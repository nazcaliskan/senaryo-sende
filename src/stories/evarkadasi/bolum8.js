import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 8: "Yarım Kalan Önlük"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EVARKADASI_KANON.md
// Perşembe. Hülya Hanım (kahverengi manto, topuz, içli köfte tepsisi, mavi kapaklı ders defteri). Tolga onu gece kefil diye aramış.
// Hastane: Ece ya gerçeği söyler ya da Selim'in önlüğüyle bir gün daha oynar. Hastane bahçesinde Hülya'ya kızının bir buçuk yılı.
// Merdivende Tolga ve kâğıtlar; Leyla hoparlörde. Çatı gecesi. Gece Nevzat Bey'in kızı Şule arar: Nevzat Bey hastanede.
// Mekânlar: ev, hastane, apartman.
// Önceki bölümlerden okunanlar: k7_kaan_eve / k7_kaan_birak, k7_ilan_yayinla / k7_ilan_sakla, k6_kaan_inan, k5_nevzat_anlat,
//   k4_hulya_yaz, k4_kaan_aile, k2_kayit_sakla.
// Büyük kararlar: k8_onluk_gercek / k8_onluk_oyun (h1), k8_tolga_kayit / k8_tolga_yuzles (h4).
// Genişletme (2026-12; yalnızca bayrak, güven değişmez): h0d Hülya Hanım Ece'nin odasına girmek istiyor (g8_oda_gir / g8_oda_yok -> h2b) ·
// h2c acildeki amca bahçede (g8_amca_dogru / g8_amca_ece -> g8kanit) · h4p çocuk bürodan telefon (g8_polis_hulya / g8_polis_sen -> h4f) ·
// h5f fırında on sekizinci dakika (g8_ekmek_sen / _hulya / _bekle -> h5) · h3k babası Kaan'ı istiyor (g8_baba_konus / g8_baba_sonra -> h3b) ·
// h4e Ege'nin proje başlığı (g8_baslik_duvar / g8_baslik_basamak -> h5) · h5l Leyla kanıtları istiyor (g8_leyla_simdi / g8_leyla_sabah -> h7).
// Mini oyunlar: g8kanit Hülya Hanım'a kızının bir buçuk yılını göster (kanıt) · h6 süreli karar.

export const cast = {};

const G = 'bahce';

export const bolum8 = {
  start: 'g8soguk',
  onceki: [
    ['Ege evinin ilanını buldu: gecelik iki bin beş yüz. Dördüncü fotoğrafta kayıp kira zarfı vardı.'],
    ['İlanı mahalle grubuna attın. Tolga ilanı gece sildi.', 'k7_ilan_yayinla'],
    ['İlanı sessizce sakladın. Tolga bildiğini bilmiyor.', 'k7_ilan_sakla'],
    ['Kaan’ı Karaköy vapurundan eve getirdin.', 'k7_kaan_eve'],
    ['Kaan’ı vapurda bıraktın. “Ödeştik” dedi, “yarın dönüyorum.”', 'k7_kaan_birak'],
    ['Sabah yedide kapıda Hülya Hanım vardı.']],
  gorevler: [
    { id: 'e8_onluk', ad: 'Yarım kalan önlük', alt: 'Bir anne kızını beyaz önlükle görmek istiyor. Kızın bir önlüğü yok, bir fırını var.',
      adimlar: [{ id: 'ece', ad: 'Ece’nin yanında dur' }, { id: 'hulya', ad: 'Hülya Hanım’a kızını göster' }, { id: 'tolga', ad: 'Tolga’yı merdivende durdur' },
        { id: 'cati', ad: 'Çatıya çık' }], gerek: 3,
      odul: { guven: { ece: +1 }, not: 'Ece sana daha çok güveniyor.' } }],
  nodes: {
    g8soguk: { set: 'ev', mood: 'safak', soguk: true, lines: [
      [N, 'Kapının önünde folyoyla örtülü kocaman bir tepsi. Folyonun altından içli köfte kokusu geliyor.'],
      [N, 'Tepsiyi tutan eller titriyor ama bırakmıyor. Kadın haftalardır uyumamış birinin yüzüyle bakıyor.'],
      [N, '“Ben Hülya” diyor. “Ece’nin annesi. Kaan’ın da.”']],
      next: 'h0_r' },

    h0_r: { set: 'ev', mood: 'safak', bolum: 'Bölüm 8 · Yarım Kalan Önlük', on: ['hulya', 'ece', 'kaan?k7_kaan_eve'], lines: [
      [N, 'Hülya Hanım içeri giriyor. Kahverengi manto, sımsıkı bir topuz, büyük bir çanta. Gözü salondaki kanepeye kayıyor.'],
      [N, 'Kanepede Kaan oturuyor. Annesini görünce kalkıyor, ne yapacağını bilemeden duruyor. Hülya Hanım tepsiyi bırakıp avucunu oğlunun yanağına koyuyor. Bir şey demiyor.', 'k7_kaan_eve'],
      [N, 'Kanepe boş. Battaniye katlanmış duruyor. Hülya Hanım battaniyeye uzanıp dokunuyor; oğlunun kokusunu arar gibi.', 'k7_kaan_birak']],
      next: 'h0' },

    h0: { set: 'ev', mood: 'safak', on: ['hulya', 'ece', 'kaan?k7_kaan_eve'], lines: [
      ['hulya', 'Gece biri aradı beni. Tolga Bey. Kefilmişim. Bir kâğıt imzalamam lazımmış: “kefaletin sona erdirilmesi ve tahliye taahhüdü.” Ne demek bu, Ece?'],
      [N, 'Ece koridorun ucunda donmuş. Saçları dağınık, fırından yeni gelmiş; kollarında hâlâ un var.'],
      ['hulya', 'Önce hastanene gidelim. Seni bir kere beyaz önlükle görmek istiyorum. Sonra her şeyi konuşuruz.'],
      ['ece', 'Anne... kahvaltı edelim önce. Ben bir duş alayım.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Hoş geldiniz.', y: 1, cevap: 'Hoş bulduk, yavrum. Sen kimsin?' }, { t: '(tepsiyi al)', y: 0 }] }],
      next: 'h0b' },

    h0b: { set: 'ev', mood: 'safak', on: ['hulya'], soru: 'Hülya Hanım sana dönüyor. Ne diyeceksin?', lines: [
      [N, 'Ece banyoya girince Hülya Hanım mutfakta, senin karşında kalıyor. Çantasından telefonunu çıkarıp ekranı sana çeviriyor.'],
      [N, 'Gece ikide gelmiş bir mesaj: “Kaan iyi, güvende. Bir arkadaşı.” Gönderen numara senin numaran.', 'k4_hulya_yaz'],
      ['hulya', 'Bu sensin. Değil mi? Üç haftadır uyumuyordum. O gece uyudum. Sana bir teşekkür borcum var.', 'k4_hulya_yaz'],
      ['hulya', 'Sen kimsin, yavrum? Ece’nin ev arkadaşı mı? Kızım hiç ev arkadaşından bahsetmedi. Hiç kimseden bahsetmez zaten.', '!k4_hulya_yaz'],
      [N, 'Banyodan suyun sesi geliyor. Ece her şeyi duyacak kadar yakında, hiçbir şeyi duymayacak kadar da uzakta.']],
      ipucu: 'Hülya Hanım seni ilk kez görüyor. Kendini nasıl anlattığın, bu kadının kızına bakışını da değiştirebilir.',
      choices: [
        { t: '“Ben Ece’nin ev arkadaşıyım. Kızınız bana çok yardım etti.”', to: 'h0c', set: 'hulya_tanis', guven: { ece: +1 } },
        { t: '“Kaan’ı ilk ben buldum. Çatıda. Ateşi kırktı.”', to: 'h0c', set: 'hulya_cati', guven: { kaan: +1 } }] },

    h0c: { set: 'ev', mood: 'safak', on: ['hulya'], lines: [
      ['hulya', 'Yardım etti mi? Ece mi? Benim Ece’m? İyi. İyi bir şey duydum sabah sabah.', 'hulya_tanis'],
      [N, 'Hülya Hanım’ın eli bir an göğsüne gidiyor. “Çatıda mı?” diyor. “Bu binanın çatısı mı var?” Sonra susuyor; bunu hiç bilmek istememiş gibi.', 'hulya_cati'],
      [N, 'Hülya Hanım içli köftelerin folyosunu açıyor. “Yemeden konuşulmaz” diyor. Mutfağı kendi mutfağı gibi kullanmaya başlıyor bile.'],
      ['hulya', 'Ece beş yaşındayken bebeğine iğne yapardı. Tahta kaşıkla. Babası “Bu kız doktor olacak” dedi, o gün bitti. Kimse ona sormadı.']],
      next: 'h0d' },

    // Ek sahne (karışıklık): Hülya Hanım Ece'nin odasını toplamak istiyor. Karşılığı h2b'de, bahçede.
    h0d: { set: 'ev', mood: 'safak', on: ['hulya'], soru: 'Hülya Hanım’ı odaya alacak mısın?', lines: [
      [N, 'Hülya Hanım ellerini kurulayıp koridora çıkıyor. Ece’nin kapısının önünde duruyor.'],
      ['hulya', 'Bu onun odası, değil mi? Yatağını yapayım. Evden çıkarken hep dağınık bırakır. Doktor olsa da değişmedi.'],
      [N, 'Kapının ardında masanın üstünde tozlu tıp kitapları var, lambada da bir post-it: “Son bir sınav.” Hülya Hanım kolu tutmuş, senden bir kelime bekliyor.']],
      ipucu: 'Bu oda Ece’nin yalanının müzesi. Annesi bunu kızından önce görürse konuşmanın başı değişir.',
      choices: [
        { t: '“Girin. Yatağı birlikte yaparız.”', to: 'h1', set: 'g8_oda_gir' },
        { t: '“Ece odasına kimseyi almaz. Kendisi yapar.”', to: 'h1', set: 'g8_oda_yok' }] },

    h1: { set: 'ev', mood: 'safak', on: ['ece'], soru: 'Ece soruyor: “Ne yapayım?”', lines: [
      [N, 'Hülya Hanım yatağı yaparken masadaki tozlu kitaplara uzun uzun bakıyor. Odadan çıktığında elinde bir şey yok, ama yüzü sabahki yüz değil.', 'g8_oda_gir'],
      [N, 'Hülya Hanım kapının önünden çekilip mutfağa dönüyor. “Kendisi yapsın” diyor. “Hep öyleydi zaten.”', 'g8_oda_yok'],
      [N, 'Ece seni mutfağa çekiyor. Kapıyı kapatıp sırtını dayıyor. Sesi fısıltı.'],
      ['ece', 'Selim’i ararım, bir önlük verir. Bir saat hastanede dolaşırız, annem görür, mutlu olur, döner. Bir gün daha. Sonra anlatırım. Söz.'],
      ['ece', 'Ya da bugün söylerim. Şimdi. Bir buçuk yılı bir kahvaltıda.'],
      [N, 'Ellerine bakıyor. Avuçlarındaki yanıklar iyileşmiş, yerlerinde ince pembe izler kalmış.'],
      [N, 'Kaan’ı saklamaya karar verdiğiniz gece bu yalanın da yükünü paylaşmıştınız. Şimdi kapının öbür yanında bir anne bekliyor.', 'k4_kaan_sakla']],
      ipucu: 'Bir gün daha yalan Ece’ye nefes aldırır ama yalanı büyütür. Bugün gerçek ise her şeyi bir kahvaltıda yıkabilir, ya da kurabilir.',
      choices: [
        { t: '“Bugün söyle. Ben yanında olacağım.”', to: 'h1b', set: 'k8_onluk_gercek', guven: { ece: +1 }, adim: 'e8_onluk.ece',
          buyuk: 'Ece’ye annesine gerçeği bugün söylemesini söyledin. Yanında durdun.' },
        { t: '“Selim’i ara. Bir gün daha. Annen mutlu dönsün.”', to: 'h1b', set: 'k8_onluk_oyun', adim: 'e8_onluk.ece',
          buyuk: 'Ece’nin yalanını bir gün daha taşıdın. Önlük ödünç.' }] },

    h1b: { set: 'ev', mood: 'safak', on: ['ece', 'kaan'], soru: 'Ece aynanın önünde. Ne yapacaksın?', lines: [
      [N, 'Ece banyodan çıkıyor. Saçlarını sımsıkı topluyor, sonra çözüyor, sonra yine topluyor. Aynadaki yüzüne bakıp bir şeyler mırıldanıyor.'],
      ['ece', 'Anne, ben... Anne, sana bir şey... Yok. Böyle olmaz.', 'k8_onluk_gercek'],
      ['ece', 'Selim önlüğü kapıya bırakacakmış. Yakasında onun adı var. Kartı ters çeviririm. Kimse bakmaz.', 'k8_onluk_oyun'],
      [N, 'Kaan kanepeden doğrulup ablasına bakıyor. Bir şey diyecek, ama annesi mutfaktan seslenince susuyor.', 'k7_kaan_eve'],
      ['kaan', 'Abla. Ben bir gece kaçtım, herkes öldü sandı. Sen bir buçuk yıl kaçtın. Bence artık dönebilirsin.', 'k7_kaan_eve']],
      ipucu: 'Ece’nin elleri yine titriyor. Bir cümle, bir dokunuş ya da susmak; hepsi bir cevap.',
      choices: [
        { t: 'Ece’nin saçını sen topla: “Hazırsın.”', to: 'h2_r', set: 'ece_sac', guven: { ece: +1 } },
        { t: 'Kaan’a dön: “Haklısın. Ama bu onun kararı.”', to: 'h2_r', set: 'ece_karar', guven: { kaan: +1 } }] },

    h2_r: { route: [['k8_onluk_gercek', 'h2g'], ['', 'h2o']] },

    h2g: { set: 'hastane', mood: G, on: ['ece', 'hulya'], lines: [
      [N, 'Hastanenin bahçesi. Ece önlüksüz, senin annenin ördüğü yeşil hırkayla geliyor. Hülya Hanım kızının önlüğe değil hırkaya sarıldığını görüyor.'],
      ['ece', 'Anne. Ben burada çalışmıyorum. Hiç çalışmadım. Beşinci sınıfta bıraktım. Bir buçuk yıl oldu. Gece Fırını’nda hamurcuyum.'],
      ['ece', 'Fırından pişman değilim. Bunu da bil. Pişman olduğum tek şey sana söylemediğim.'],
      [N, 'Hülya Hanım bir banka oturuyor. Çantasından mavi kapaklı eski bir defter çıkarıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: '(Ece’nin yanına geç)', y: 1 }, { t: '(uzakta bekle)', y: 0 }] }],
      next: 'h2b' },

    h2o: { set: 'hastane', mood: G, on: ['ece', 'hulya'], lines: [
      [N, 'Ece Selim’in ödünç önlüğüyle koridorda yürüyor. Yakada başka birinin adı yazıyor; Ece kartı ters çevirmiş. Hülya Hanım her kapının önünde duruyor, gururla.'],
      [N, 'Selim bir hastanın dosyasını Ece’ye uzatıyor, oyuna uysun diye. Ece dosyayı açınca elleri titremeye başlıyor. Hülya Hanım bunu görüyor.'],
      ['hulya', 'Ellerin. Ellerin titriyor, kızım. Senin ellerin hiç titremezdi. Hamur açarken bile titremezdi.'],
      [N, 'Hülya Hanım bir banka oturuyor. Çantasından mavi kapaklı eski bir defter çıkarıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: '(Ece’nin yanına geç)', y: 1 }, { t: '(uzakta bekle)', y: 0 }] }],
      next: 'h2b' },

    h2b: { set: 'hastane', mood: G, on: ['hulya', 'ece'], lines: [
      ['hulya', 'Ben edebiyat öğretmeni olacaktım. Bu defter benim. Hiç girmediğim derslerin planları. Babam istemedi, evlendim, eczaneye kasiyer oldum.'],
      [N, 'Defterin son sayfasında bir şiir var, mürekkebi solmuş. Hülya Hanım okumuyor; parmağını üstünde gezdiriyor.'],
      [N, 'Şiirin son iki dizesi: “Kapıyı kim çalsa ben açarım. Bir tek kendi kapımı açamam.”'],
      ['hulya', 'Benim olmadığım şeyi ona yaptırdım. Bizim doktorumuz dedim. Herkese. Kendime de.'],
      ['hulya', 'Sabah odanda bir kâğıt gördüm. “Son bir sınav.” Hangi sınavdı o, kızım? Hangisini veremedin?', 'g8_oda_gir'],
      [N, 'Ece bir an annesine bakıyor. Sabah odasının kapısı kapalı kaldı; Hülya Hanım kızının masasında ne olduğunu hâlâ bilmiyor.', 'g8_oda_yok']],
      tepki: [{ satir: 3, secenekler: [{ t: '(sus)', y: 0 }, { t: 'Hâlâ geç değil.', y: 1, cevap: 'Değil mi? Belki. Bilmiyorum.' }] }],
      next: 'h2c' },

    // Ek sahne (önceki olay): acildeki amca bahçede Ece'yi tanıyor. Karşılığı g8kanit'in başında.
    h2c: { set: 'hastane', mood: G, on: ['hulya', 'ece'], soru: 'Amcaya ne diyeceksin?', lines: [
      [N, 'Bahçe yolundan bastonlu bir amca geçiyor. Geçen hafta acilde reçetesini okuduğunuz amca. Ece’yi görünce duruyor.'],
      [N, '“Doktor hanım!” diyor. “Tansiyonum on üçe indi. Tuzu kestim.” Hülya Hanım başını kaldırıp önce amcaya, sonra kızına bakıyor.'],
      [N, 'Ece’nin dudağı kıpırdıyor ama ses çıkmıyor. Amca cevap bekliyor.']],
      ipucu: 'Bir yabancı Ece’ye doktor diyor, hem de annesinin önünde. Ya sen düzeltirsin ya da Ece.',
      choices: [
        { t: '“Amca, Ece doktor değil. Ama tuzu kesmeniz iyi olmuş.”', to: 'g8kanit', set: 'g8_amca_dogru' },
        { t: 'Bir şey deme. Cevabı Ece versin.', to: 'g8kanit', set: 'g8_amca_ece' }] },

    // Mini oyun (kanıt): Hülya Hanım'a kızının bir buçuk yılını göster.
    g8kanit: { set: 'hastane', mood: G, on: ['hulya'], lines: [
      [N, 'Amca “Olsun kızım, eli hafifti” deyip yoluna devam ediyor. Hülya Hanım arkasından uzun uzun bakıyor.', 'g8_amca_dogru'],
      [N, 'Ece amcanın elini sıkıyor. “Geçmiş olsun amca” diyor; doktor sesiyle değil, kendi sesiyle. Hülya Hanım bu farkı duyuyor.', 'g8_amca_ece'],
      ['hulya', 'Anlatma. Göster. Kızım bir buçuk yıl ne yaptı? Bir şey göster bana. Laf değil.'],
      [N, 'Hülya Hanım çantasını dizine koyuyor, iki elini üstüne. Bekliyor.']],
      ipucu: 'Bir anne kızının ne kadar yorulduğunu değil, kimi koruduğunu görmek ister. Kaan’ın borç listesini hatırla.',
      oyun: { tur: 'kanit', kim: 'hulya', soru: 'Hülya Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'liste', ad: 'Kaan’ın borç listesi', t: 'Çatıdaki şömineye sıkıştırılmış liste: “Yediklerim. Reçel, yoğurt, peynir, ekmek. Geri ödenecek.”', sonuc: 'dogru', tepki: 'Hülya Hanım listeyi iki kere okuyor. “Reçel” diyor. “Kardeşini kırk gün beslemiş.” Kâğıdı katlayıp çantasına koyuyor.' },
        { id: 'kavanoz', delil: 'kavanoz', sonuc: 'dogru', tepki: 'Hülya Hanım kavanozun fotoğrafına bakıyor. “Gece dörtte yıkamışlar” diyor. “Ben ona bulaşık yıkatamazdım.”' },
        { id: 'ekmek', ad: 'Gece Fırını’nın ekmeği', t: 'Cemal Abi’nin fırınından, sabahın ilk somunu. Ece yoğurdu.', sonuc: 'dogru', tepki: 'Hülya Hanım ekmeği kokluyor. “Bunu o mu yaptı?” Başını sallıyorsun. Bir şey demiyor.' },
        { id: 'onluk', ad: 'Selim’in beyaz önlüğü', t: 'Ödünç. Bir günlük.', sonuc: 'yanlis', tepki: 'Hülya Hanım önlüğe bakıp yüzünü çeviriyor. “Bu ödünç” diyor. “Ben ödüncü değil, kızımı soruyorum.”' }] },
      choices: [
        { t: 'Hülya Hanım kızını gördü.', to: 'h3_r', sonuc: 'dogru', set: 'g8_hulya_gordu', guven: { ece: +1 }, adim: 'e8_onluk.hulya' },
        { t: 'Hülya Hanım ikna olmadı.', to: 'h3_r', set: 'g8_hulya_gormedi' }] },

    h3_r: { set: 'hastane', mood: G, on: ['hulya', 'ece', 'kaan?k7_kaan_birak'], lines: [
      [N, 'Hülya Hanım gözlüğünü çıkarıp mantosunun cebine koyuyor. Ece’nin elini tutuyor. Elleri titremiyor.', 'g8_hulya_gordu'],
      [N, 'Hülya Hanım çantasını kapatıyor. Fermuarın sesi bahçede uzun sürüyor. “Akşam fırına gideceğim” diyor. “Kendi gözümle göreceğim.”', 'g8_hulya_gormedi'],
      [N, 'Bahçe kapısında gri bir kapüşonlu beliriyor. Kaan. Elinde annesinin vişne reçelinin kavanozu, içinde bozuk paralar.', 'k7_kaan_birak'],
      [N, 'Hülya Hanım kalkıyor. Oğluna doğru üç adım atıyor, duruyor. Kaan son adımı kendisi atıyor.', 'k7_kaan_birak']],
      next: 'h3' },

    h3: { set: 'hastane', mood: G, on: ['hulya', 'ece', 'kaan?k7_kaan_birak'], lines: [
      [N, 'Kaan ile Hülya Hanım bankta yan yana oturuyor. Kaan bir şey anlatıyor; elleriyle bir gitarın sapını gösteriyor.'],
      ['kaan', 'Anne, Leman Hoca diye biri var. Müzik lisesine hazırlıyormuş. Sınav martta. Ben girmek istiyorum.'],
      [N, 'Hülya Hanım telefonunu çıkarıp babayı arıyor. Konuşma kısa. Kapatınca “Ağladı” diyor. “Otuz yıldır ilk kez.”']],
      tepki: [{ satir: 1, secenekler: [{ t: '(Kaan’a göz kırp)', y: 1 }, { t: '(sus)', y: 0 }] }],
      next: 'h3k' },

    // Ek sahne (yan karakter): babası Kaan'la konuşmak istiyor. Karşılığı h3b'nin başında.
    h3k: { set: 'hastane', mood: G, on: ['hulya', 'kaan'], soru: 'Kaan telefonu alsın mı?', lines: [
      [N, 'Hülya Hanım’ın telefonu bir dakika sonra yine çalıyor. Ekranda “Eşim” yazıyor. Hülya Hanım açıp dinliyor, sonra telefonu Kaan’a uzatıyor.'],
      ['hulya', 'Baban. Seninle konuşmak istiyor. Bağırmayacakmış, söz vermiş.'],
      [N, 'Kaan telefona bakıyor, sonra sana. Elleri dizlerinin üstünde, kımıldamıyor.']],
      ipucu: 'Bir baba ilk kez bağırmamaya söz verdi. Kaan’ın o sesi bugün duyması her şeyi kolaylaştırmaz ama bir şeyi başlatır.',
      choices: [
        { t: '“Al. Sadece dinle. Konuşmak zorunda değilsin.”', to: 'h3b', set: 'g8_baba_konus' },
        { t: '“Bugün değil. Hazır olunca o arasın.”', to: 'h3b', set: 'g8_baba_sonra' }] },

    h3b: { set: 'hastane', mood: G, on: ['hulya'], soru: 'Hülya Hanım soruyor: “Sen ne dersin?”', lines: [
      [N, 'Kaan telefonu kulağına götürüyor. Bir dakika hiç konuşmuyor. Sonra “Tamam baba” diyor, bir kez. Telefonu geri verirken gözleri kıpkırmızı.', 'g8_baba_konus'],
      [N, 'Kaan başını iki yana sallıyor. Hülya Hanım telefona “Sonra” diyor, kapatıyor. Çantasını bir süre açık unutuyor.', 'g8_baba_sonra'],
      [N, 'Hülya Hanım kalkıp yanına geliyor. Bahçenin öbür ucunda Ece ile Kaan aynı banka oturmuş, aynı simidi bölüşüyor.'],
      ['hulya', 'Kaan burada kalmak istiyor. Müzik lisesi, İstanbul. Babası duysa yıkılır. Ben duydum, ben de yıkıldım. Ama bak, gülüyor.'],
      ['hulya', 'Sen bu evde onlarla yaşadın. Ben yaşamadım. Sen ne dersin?']],
      ipucu: 'Bir anne sana, bir yabancıya, kendi çocuklarını soruyor. Cevabın bu ailenin yönünü değiştirebilir.',
      choices: [
        { t: '“Kaan burada iyileşti. Belki burada büyür de.”', to: 'h4', set: 'hulya_kalsin', guven: { kaan: +1 } },
        { t: '“Önce eve dönsün. Babasıyla yüz yüze konuşsun. Sonra karar versin.”', to: 'h4', set: 'hulya_donsun', guven: { nevzat: +1 } },
        { t: '“Bunu bana değil, ona sorun.”', to: 'h4', set: 'hulya_sor' }] },

    h4: { set: 'apartman', mood: G, on: ['tolga', 'hulya'], soru: 'Tolga merdivende. Ne yapacaksın?', lines: [
      [N, 'Hülya Hanım başını sallıyor. Gözü bahçedeki çocuklarında, aklı başka bir yerde.'],
      [N, 'Öğleden sonra eve dönüyorsunuz. Merdivende Tolga bekliyor. Elinde bir dosya, ağzında sakız, ayağında o makosenler.'],
      ['tolga', 'Hülya Hanım! Ne güzel. Kâğıtları getirdim, bir imza yeter. Kefalet biter, siz de dertten kurtulursunuz.'],
      [N, 'Hülya Hanım kalemi almak için elini uzatıyor. Leyla’nın numarasını arıyorsun, hoparlörü açıyorsun.'],
      [N, 'Leyla’nın sesi merdivende yankılanıyor: “Kefil, kiracı adına tahliye taahhüdü imzalayamaz. Hiçbir şey imzalamayın.”'],
      ['tolga', 'Avukat da varmış. Tamam. O zaman size bir şey söyleyeyim: çocuk polisine bildirdim. Kayıp bir çocuk bu evde saklandı. Kiracılar da ortak.'],
      ['hulya', 'Ben annesiyim. Buradayım. Kayıp değil, yanımda. Ve kızımın kapı koluna bir daha dokunma.'],
      [N, 'Tolga’nın sakızı duruyor. Merdivende bir kapı aralanıyor; Saniye Teyze. Elinde kareli defter.']],
      tepki: [{ satir: 6, secenekler: [{ t: '(Hülya’nın yanına geç)', y: 1 }, { t: 'Duydunuz mu?', y: 1, cevap: 'Duydu. Herkes duydu.' }] }],
      ipucu: 'Tolga bir şeyi itiraf etmek üzere. Onu kayda alırsan elinde bir delil olur; herkesin önünde yüzleşirsen bütün apartman tanık olur.',
      choices: [
        { t: 'Telefonun ses kaydını aç. Tolga’yı konuşturmaya devam et.', to: 'h4r', set: 'k8_tolga_kayit', adim: 'e8_onluk.tolga',
          buyuk: 'Tolga’nın merdivendeki sözlerini kayda aldın.' },
        { t: 'Sesini yükselt: “Saniye Teyze, defteri okuyun. Herkes duysun.”', to: 'h4r', set: 'k8_tolga_yuzles', adim: 'e8_onluk.tolga',
          buyuk: 'Tolga’yla bütün apartmanın önünde yüzleştin. Saniye Teyze defteri okudu.' }] },

    h4r: { set: 'apartman', mood: G, on: ['tolga', 'saniye'], lines: [
      [N, 'Kaydı açıyorsun. “Çocuk polisi mi?” diye soruyorsun. “O fotoğrafları siz mi çektiniz? Evdeyken?”', 'k8_tolga_kayit'],
      ['tolga', 'Ben her şeyi çekerim. Amcamın evi. Anahtar bende. Kiracı gelir gider, ev kalır. Bunu yaz bir kenara.', 'k8_tolga_kayit'],
      ['saniye', 'Salı, on biri beş. T. Tık tık. Sakız. Yukarı. On biri otuz sekiz. T. aşağı. Hızlı. Kapıyı açık bıraktı. Perşembe de aynı. Haftalardır.', 'k8_tolga_yuzles'],
      [N, 'Kapılar açılıyor. Bakkalın karısı, karşı dairedeki öğrenciler, en alttan bakkalın kendisi. Herkes ilanı gruptan biliyor.', 'k7_ilan_yayinla'],
      [N, 'Tolga dosyasını koltuğunun altına sıkıştırıyor. “Arabuluculukta görüşürüz” diyor. Basamakları ikişer ikişer iniyor; makosenleri tık tık.']],
      next: 'h4p' },

    // Ek sahne (karışıklık): Tolga'nın ihbarı gerçekmiş; çocuk bürodan telefon. Karşılığı h4f'nin başında.
    h4p: { set: 'ev', mood: G, on: ['hulya', 'kaan'], soru: 'Telefonu kim konuşacak?', lines: [
      [N, 'Yarım saat sonra Hülya Hanım’ın telefonu çalıyor. Bilinmeyen bir numara. Açıp hoparlöre alıyor.'],
      [N, 'Bir kadın sesi: “Kadıköy Emniyet, çocuk bürosu. Lale Apartmanı’nda kayıp bir çocuk olduğu ihbarını aldık. Kaan Demir. Velisi misiniz?”'],
      [N, 'Hülya Hanım’ın eli titriyor, telefonu sana uzatıyor. Kaan kapının eşiğinde donup kalmış.']],
      ipucu: 'İhbar Tolga’dan geldi. Cevabı kim verirse, bu evin kapısını kim açacağı da belli olur.',
      choices: [
        { t: 'Telefonu geri ver: “Siz annesisiniz. Siz anlatın.”', to: 'h4e', set: 'g8_polis_hulya' },
        { t: 'Telefonu al: “Kaan burada, annesi yanında. Gelip görebilirsiniz.”', to: 'h4e', set: 'g8_polis_sen' }] },

    // Ek sahne (gündelik): Ege bitirme projesine başlık arıyor. Karşılığı h5'te, Ege'nin mesajında.
    h4e: { set: 'ev', mood: G, on: ['ege'], soru: 'Projenin adı ne olsun?', lines: [
      [N, 'Akşamüstü Ege arıyor. Arkada Fincan’ın dede makinesi homurdanıyor.'],
      ['ege', 'Nuran Hoca proje başlığını bu akşam istiyor. Bende iki tane var. Bir: “Duvar İnce, Kira Kalın.” İki: “Kırk İki Basamak.”'],
      ['ege', 'Birincisi komik, hoca güler, belki not verir. İkincisi güzel, hoca ağlar, belki daha çok not verir. Sen seç. Ben seçemiyorum, ikisini de ben buldum.']],
      ipucu: 'Bir başlık, bir binanın hikâyesini kimin anlattığını söyler.',
      choices: [
        { t: '“Duvar İnce, Kira Kalın.”', to: 'h4f', set: 'g8_baslik_duvar' },
        { t: '“Kırk İki Basamak.”', to: 'h4f', set: 'g8_baslik_basamak' }] },

    h4f: { set: 'sokak', mood: 'gece', on: ['hulya', 'ece'], soru: 'Cemal Abi hamuru uzatıyor. Ne yapacaksın?', lines: [
      [N, 'Hülya Hanım konuşmayı kendisi bitirdi: “Oğlum yanımda. Kayıp başvurusunu yarın geri çekeceğim.” Kapattıktan sonra telefonu bir süre göğsüne bastırdı.', 'g8_polis_hulya'],
      [N, 'Bir saat sonra kapıya sivil bir memur geldi. Kaan’ı ve Hülya Hanım’ın kimliğini gördü, bir tutanak yazdı. Giderken “İhbar eden bey çok ısrarcıydı” dedi.', 'g8_polis_sen'],
      [N, 'Tutanağın bir kopyası şimdi çantanda. Altında memurun imzası ve bugünün saati var: on yedi kırk.', 'g8_polis_sen'],
      [N, 'Kaan bütün yol annesinin bir adım arkasında yürüdü. “Kayıp değilim artık” dedi bir kere, kendi kendine.', 'g8_polis_hulya'],
      [N, 'Akşam Gece Fırını. Hülya Hanım kapıda duruyor, içeri girmeye cesaret edemiyor. Ece önlüğünü bağlıyor; bu sefer saklamadan.'],
      [N, 'Cemal Abi un çuvalının üstünden Hülya Hanım’a bakıyor. Ellerini önlüğüne silip yanına geliyor.'],
      [N, '“Kızınız bir gece bu kapıda durdu” diyor Cemal Abi. “Ağlıyordu. Bir babası olmalıydı o gece. Ben oldum. Kusura bakmayın.”'],
      ['hulya', 'Kusura bakmak mı? Ben size... ben size ne diyeceğimi bilmiyorum.'],
      [N, 'Radyoda eski bir düğün şarkısı çalıyor. Cemal Abi bir top hamuru Hülya Hanım’ın önüne koyuyor, sonra bir top da senin önüne.']],
      ipucu: 'Bu fırında bir anne kızının bir buçuk yılını eliyle tanıyacak. Sen yanında olabilir, ya da onlara yer bırakabilirsin.',
      choices: [
        { t: 'Kollarını sıva, Hülya Hanım’la birlikte yoğur.', to: 'h5_r', set: 'firin_yogur', guven: { ece: +1 } },
        { t: 'Hamuru Ece’ye ver: “Sen annene göster.”', to: 'h5_r', set: 'firin_ece' }] },

    h5_r: { set: 'ev', mood: 'gece', on: ['hulya', 'kaan'], lines: [
      [N, 'Hamur avuçlarının altında ısınıyor. Hülya Hanım’ın elleri önce beceriksiz, sonra yavaş yavaş Ece’nin elleri gibi hareket ediyor.', 'firin_yogur'],
      [N, 'Ece annesinin ellerini kendi ellerinin üstüne koyuyor ve hamuru birlikte katlıyorlar. Hülya Hanım hiçbir şey demiyor; ağzını sıkıyor.', 'firin_ece']],
      next: 'h5f' },

    // Ek sahne (gündelik): Cemal Abi bodrumda, ekmekler fırında, on sekizinci dakika. Karşılığı h5'te.
    h5f: { set: 'sokak', mood: 'gece', on: ['hulya'], soru: 'Ekmekleri kim çıkaracak?', lines: [
      [N, 'Cemal Abi un çuvalı almaya bodruma iniyor. Merdivenden sesleniyor: “Taşa yeni tepsi verdim. On sekizinci dakikada çıkın. Ece bilir.”'],
      [N, 'Ece’nin telefonu çalıyor; Selim. Kapının önüne çıkıyor. Hülya Hanım saatine bakıyor, sen fırının camına. On yedi dakika.'],
      [N, 'Camın arkasında kabuklar kızarmaya başlıyor. Uzun saplı kürek duvarda asılı.']],
      ipucu: 'Bir fırında herkesin bir dakikası vardır. Bu dakika kimin olacak?',
      choices: [
        { t: 'Küreği al, ekmekleri sen çıkar.', to: 'h5f_r', set: 'g8_ekmek_sen' },
        { t: 'Küreği Hülya Hanım’a uzat: “Siz çıkarın.”', to: 'h5f_r', set: 'g8_ekmek_hulya' },
        { t: 'Bekle. Ece ya da Cemal Abi gelsin.', to: 'h5f_r', set: 'g8_ekmek_bekle' }] },

    h5f_r: { set: 'sokak', mood: 'gece', on: ['hulya'], lines: [
      [N, 'Küreği alıp ekmekleri tek tek çıkarıyorsun. Biri biraz yamuk. Cemal Abi bodrumdan çıkıp bakıyor: “Usta işi değil ama ekmek.” Hülya Hanım o somunu çantasına koyuyor.', 'g8_ekmek_sen'],
      [N, 'Hülya Hanım küreği iki eliyle tutuyor, ekmekleri tek tek çıkarıyor. Birini çantasına koyuyor; yol boyunca iki kez açıp koklayacak.', 'g8_ekmek_hulya'],
      [N, 'Bekliyorsunuz. Ekmeklerin altı yanıyor. Cemal Abi bir şey demiyor, Ece gülüyor. Hülya Hanım yanık somunu yine de çantasına koyuyor.', 'g8_ekmek_bekle']],
      next: 'h5' },

    h5: { set: 'ev', mood: 'gece', on: ['hulya', 'kaan'], lines: [
      [N, 'Gece on bir. Hülya Hanım eve dönüyor, Ece fırında kalıyor. Kaan kanepede, Umut elinde bir tencereyle kapıda.'],
      [N, 'Hülya Hanım Umut’un mercimeğinden bir kaşık alıp tadına bakıyor. “Kimyon fazla” diyor. Umut “Annem de öyle derdi” diyor. İkisi de gülüyor.'],
      ['kaan', 'Bir şey vereceğim. Çatının anahtarı. Bende iki tane var; biri senin olsun. Bir daha orada uyumayacağım, söz.'],
      [N, 'Anahtar avucunda. Küçük, eski, üstünde Melahat Hanım’ın ince yazısıyla bir etiket: “Çatı.”'],
      [N, 'Telefonuna iki mesaj düşüyor. Umut: “Çatıda yıldız var mı, bakalım mı?” Ege: “Yukarı çıkıyorsan ben de gelirim. Martı çizdim.”'],
      [N, 'Ege’nin mesajının altında bir satır daha: “Nuran Hoca başlığa güldü. Bu iyi bir şey, değil mi?”', 'g8_baslik_duvar'],
      [N, 'Ege’nin mesajının altında bir satır daha: “Nuran Hoca başlığı okuyunca gözlüğünü çıkardı. Hiç çıkarmaz.”', 'g8_baslik_basamak']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Sağ ol, Kaan.', y: 1, cevap: 'Asıl ben sağ olayım.' }, { t: '(anahtarı al)', y: 0 }] }],
      next: 'h5l' },

    // Ek sahne (karışıklık): Leyla bugünün kanıtlarını istiyor. Karşılığı h7'de.
    h5l: { set: 'apartman', mood: 'gece', on: [], soru: 'Kanıtları Leyla’ya ne zaman vereceksin?', lines: [
      [N, 'Çatıya çıkan merdivende telefonun titriyor. Leyla: “Merdivendeki olayı duydum. Sabah dokuzda bürodayım. Elinizde ne varsa getirin, ya da bu gece yollayın.”'],
      [N, 'Telefonunda bugünün her şeyi var: merdivenin sesi, defterin fotoğrafı, Tolga’nın kâğıtları. Hepsi tek bir telefonda; Tolga’nın anahtarı olan bir binada.']],
      ipucu: 'Kanıt bir yerde durdukça kaybolabilir. Ama gece yarısı yollanan dosyanın da dönüşü yoktur.',
      choices: [
        { t: 'Hepsini şimdi Leyla’ya yolla.', to: 'h6', set: 'g8_leyla_simdi' },
        { t: 'Sabah elden götür.', to: 'h6', set: 'g8_leyla_sabah' }] },

    h6: { set: 'apartman', mood: 'gece', on: [], soru: 'Çatıya kiminle çıkacaksın?', adim: 'e8_onluk.cati', lines: [
      [N, 'Gece yarısına doğru çatı kapısının önündesin. Kilit, Ece’nin taktığı yeni kilit. Anahtar avucunda.'],
      [N, 'İçeride şilte kaldırılmış, kamp lambası duruyor. Pervazın tozunda hâlâ o kelime okunuyor: “Eve.”']],
      sure: 12,
      ipucu: 'Bu çatı bir buçuk ay boyunca bir çocuğun saklandığı yerdi. Bu gece kimi yanına aldığın, bu evin kimin evi olduğunu da söyler.',
      choices: [
        { t: 'Umut’a yaz: “Çık. Yıldız var.”', to: 'h7', set: 'cati_umut', guven: { umut: +1 } },
        { t: 'Ege’ye yaz: “Gel. Martını getir.”', to: 'h7', set: 'cati_ege', guven: { ege: +1 } },
        { t: 'Kimseye yazma. Tek başına otur.', to: 'h7', set: 'cati_yalniz', varsayilan: true }] },

    h7: { set: 'apartman', mood: 'gece', son: true, on: ['umut?cati_umut', 'ege?cati_ege'], lines: [
      [N, 'Umut iki bardak çayla geliyor. Pencereyi açıyorsunuz. Yıldız yok; İstanbul’da hiç yok. Ama Umut kayıt cihazını açıyor: gece, vapur, uzakta bir köpek.', 'cati_umut'],
      ['umut', 'Bu çatının sesi. Bir buçuk ay boyunca Kaan bunu dinlemiş. Kimse bilmeden.', 'cati_umut'],
      [N, 'Umut kulaklığın bir tarafını sana uzatıyor. Kaydın içinde uzaktan bir vapur düdüğü geçiyor; re bemol.', 'cati_umut'],
      [N, 'Ege elinde bir defterle geliyor. Pencerenin pervazına oturup Lale Apartmanı’nın kesitini çiziyor: kırk iki basamak, altı daire, bir çatı arası.', 'cati_ege'],
      ['ege', 'Projenin son paftası bu. Bir binanın kalbi. Kalbi çatıda, kimse bilmiyor.', 'cati_ege'],
      [N, 'Ege çizimin köşesine, pencerenin önüne iki küçük insan çiziyor. Birinin önlüğü ters bağlı. Öbürü sen.', 'cati_ege'],
      [N, 'Pencerenin önüne oturuyorsun. Aşağıda Gece Fırını’nın ışığı yanıyor. Ece’yle annesi orada, bir hamurun başında.', 'cati_yalniz'],
      [N, 'Pervazın tozundaki “Eve” kelimesini parmağınla siliyorsun. Kaan artık evde.'],
      [N, 'Telefonun çalıyor. Bilmediğin bir numara. Bir kadın sesi: “Ben Şule. Nevzat Bey’in kızı. Babamın telefonunda adınız ‘Sardunya’ diye kayıtlı.”'],
      [N, 'Şule’nin sesi titriyor: “Babam Tolga’yla kavga etmiş. Kalbi sıkışmış, hastanede, gözlemde. Size bir şey söylememi istedi: kırmızı ip. Tolga getirmedi.”'],
      [N, 'Leyla’dan gece yarısı tek kelime geliyor: “Aldım.” Bir dakika sonra bir kelime daha: “Uyuyun.”', 'g8_leyla_simdi'],
      [N, 'Telefonun cebinde, içindeki dosya sabahı bekliyor. Merdivenden inerken cebini iki kez yokluyorsun.', 'g8_leyla_sabah'],
      [N, 'Arabuluculuğa dört gün var.']],
      gelecek: 'Nevzat Bey hastanede. Tolga’nın elinde amcasının imzaladığı bir vekâletname var. Ve gece yarısı kapında biri duruyor: elinde kırmızı ipli bir anahtar.' }
  }
};
