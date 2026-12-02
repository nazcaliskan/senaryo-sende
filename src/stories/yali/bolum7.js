import { N } from '../_ortak.js';

// Sırr-ı Sahil · 1. Sezon · Bölüm 7: "Alev Gecesi"
// Biçim: bolum2.js'in başındaki açıklamayla aynı.
// Yapı: su (soğuk açılış: 6. bölümün son cümlesinden devam; Selim'le Tarabya iskelesinde ya da Yaşar'ın teknesinde;
// ilk kimi aradığın) -> yalının bahçesi (hangi kapıdan girildiği) -> yanan yalı (hol: Kenan'ın yedek anahtarı askıya
// dönmüş; ilk nereye bakıldığı; BÜYÜK KARAR: tek bir şey kurtarılır: günlükler, portre, tapu ya da piyano) -> bahçe
// (itfaiye; "içeride kimse var mı?"; itfaiye amirinin raporu: iki odak; komiser ve komşunun kamerası: bilgi kırılması,
// Hatice bütün gece babaannenin başında değildi, 22.30-00.40 arası hastaneden çıkmış; oyuncu kendi şüphesini seçer;
// gece 04.30'da itfaiye amiriyle yanmış evin içi: Kenan'ın anahtarı poşete girer, ocağın düğmeleri erimiş, mahzen sağlam;
// şafakta Nevzat bahçe kapısında) -> yalının iskelesi (şafak: taze sürtünmeli halka, sandalın altında kokulu naylon
// poşet, kahverengi filtreli izmarit: Kenan'ın izi) -> hastane (Hatice; babaannenin odasına ilk kim girecek; Müzeyyen gözünü açar:
// "Size bir şey itiraf edeceğim." `son: true`).
// "Kim yaktı?" bu bölümde cevaplanmaz (9. bölüm). İpuçları: ön kapı tek tur kilitli ve kilidin çevresinde taze çizik;
// mutfağın arka kapısı zorlanmadan açık; Kenan'ın kayıp yedek anahtarı yangından önce holdeki askıya geri asılmış
// (metal soğuk); babaannenin odasında sandık açık, defterler yere saçılmış, pencere içeriden açılmış, eşikte kırmızı
// plastik çakmak; ocak en kısıkta, çaydanlık kurumuş; iskeleden ışıksız küçük bir motor uzaklaşıyor; itfaiye: iki
// odak (üst kat ve mutfak); komşunun kamerası: 22.07'den beri yokuşun dibinde Nevzat'ın arabası, (Bekir bayraklarıyla)
// 22.40 siyah araba kapıda, 23.04 paltolu ve şallı bir kadın çantayla arka bahçe kapısına sapıyor, 23.26 çıkıyor,
// 23.51 Nevzat'ın arabasında bir ışık yanıp sönüyor, 00.02 duman.
//
// YENİ KARAKTER (bu bölümün cast'ında): itfaiyeci (İtfaiye Amiri Necmi, Sarıyer itfaiyesi). nevzat, perihan, komiser,
//   balikci 6. bölümden; doktor (Dr. Aylin) 2. bölümden aynen alındı.
// MEKÂN NOTU: yanan yalının içi 'yali' + mood 'yangin' (a3, a4, a4t, kk, rescue düğümleri); yanan evin bahçesi 'bahce' +
//   'yangin' / 'gece' / 'safak'; Tarabya iskelesi ve Yaşar'ın teknesi 'iskele'.
// YENİ MEKÂN GEREKİYOR (isteğe bağlı): yali_yanik — yangından sonra yalının bahçeden görünüşü: üst katın çatısı
//   çökmüş, deniz cephesindeki pencereler kapkara oyuklar, cam kapılar kırık, çimenin üstünde hortumlar, kurtarılan
//   eşya branda altında, bahçe kapısında itfaiye aracı — b1, b1s, b1k, b2, b3, b4 (şimdilik 'bahce').
// YENİ MEKÂN GEREKİYOR (isteğe bağlı): yali_ic_yanik — söndürülmüş yalının içi: tavansız hol, kirişlerin arasından gök,
//   yarısı çökmüş merdiven, salonun ortasında düşmüş avize, su ve kül, kararmış askı — b2y (şimdilik 'yali' + 'gece').
//
// Önceki bölümlerden okunan bayraklar: senet_sende / senet_selimde / senet_kasada (6. bölümde hangi yoldan gelindiği),
// selim_yakin, atki_sende / atki_polise / haticeye_umut, foto_sakli, komisere_tekne, kagit_haticede / tapu_perihanda /
// tapu_sakli (tapunun yeri; hiçbiri yoksa tapu_inkar: piyano taburesinde), borc_sende / kenan_yalniz (Bekir'in arabası),
// nevzata_kapi, perihana_na, duydu_sen / duydu_hatice / duydu_kenan.
// Güven koşulları: 'hatice>=3', 'hatice<3'.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   ara_itfaiye / ara_hatice / ara_perihan          gece yarısı ilk kim arandı (ara_hatice: Hatice açmadı, 00.05'te
//                                                  "Hanımım uyuyor" yazdı; ara_perihan: Perihan ilk çalışta,
//                                                  arabadan açtı ve bahçeye geldi)
//   giris_on / giris_mutfak / giris_cam             yanan eve hangi kapıdan girildi (giris_cam: oyuncunun elinde
//                                                  dört dikiş)
//   yukari_cikti / mutfak_bakti / seslendi          içeride ilk nereye bakıldı (yukari_cikti: açık sandık, açık
//                                                  pencere, kırmızı çakmak; mutfak_bakti: ocak en kısıkta;
//                                                  seslendi: iskeleden uzaklaşan ışıksız motor)
//   kurtar_gunluk / kurtar_portre / kurtar_tapu / kurtar_piyano   BÜYÜK KARAR: yangından kurtarılan tek şey
//                                                  (10. bölümün sonları buna bakar). Öbür üçü yandı.
//   ev_bos / ses_soylendi / kenan_soylendi          itfaiye amirine ne söylendi (ses_soylendi: pencere içeriden
//                                                  açılmış, altında bahçıvan kulübesinin merdiveni; kenan_soylendi:
//                                                  Kenan'ın adı telsize ve rapora girdi)
//   supheli_perihan / supheli_nevzat / supheli_bekir / supheli_hatice / supheli_ocak
//                                                  oyuncunun komisere yazdırdığı şüphe (cevap 9. bölümde)
//   nevzat_bekleyis / nevzat_kovuldu / nevzat_sessiz   şafakta bahçe kapısında Nevzat'a ne yapıldı
//   hatice_soruldu / hatice_tutuldu / hatice_gosterildi   hastanede Hatice'ye ne yapıldı (hatice_soruldu:
//                                                  "Bir şey almaya gittim. Benden önce biri gelmişti.")
//   ilk_sen / ilk_hatice / ilk_birlikte             babaannenin odasına ilk kim girdi
// Güven: dört ölçerin hepsi oynar.

export const cast = {
  nevzat: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0xb9b6b0, ek: ['kravat', 'baston'] },
  perihan: { ad: 'Av. Perihan Sayar', renk: 0x2e3440, sac: 0x6e6862, ek: ['ceket', 'pantolon'] },
  komiser: { ad: 'Komiser Tuncay', renk: 0x2a3340, sac: 0x2a1c14, ek: ['ceket', 'biyik'] },
  balikci: { ad: 'Balıkçı Yaşar', renk: 0x3d4a3a, sac: 0x8a857e, ek: ['sapka', 'biyik', 'pantolon'] },
  doktor: { ad: 'Dr. Aylin', renk: 0xf2f4f6, sac: 0x2a1c14, ek: ['uzun'] },
  itfaiyeci: { ad: 'Amir Necmi', renk: 0x8a2a1a, sac: 0x3a2a20, ek: ['sapka', 'ceket', 'biyik'] }
};

export const bolum7 = {
  start: 'a1',
  nodes: {
    // ---------- Su: soğuk açılış ----------
    a1: { set: 'iskele', bolum: 'Bölüm 7 · Alev Gecesi', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısı, yalının çatısından ince, beyaz bir duman yükseliyor.'],
      [N, 'Duman önce beyaz, sonra gri; sonra çatının kenarında bir şey parlıyor. Üst katta, deniz tarafında bir pencere: babaannenin penceresi.'],
      [N, 'Bu bir lamba değil; kimse lamba yakmadı ve lamba bu kadar kıpırdamaz.'],
      [N, 'Yanındaki pencere de aydınlanıyor, Hatice’nin odası; önce perde aydınlanıyor, sonra perde yok.'],
      [N, 'Kıyıdan bir köpek havlıyor, sonra bir komşunun ışığı yanıyor, bir ışık daha. Yeniköy uyanıyor; senin evinin ışığıyla.'],
      [N, 'Suyun üstünde ses uzağa gider ve bir camın tek, kuru patlayışı geliyor, bir saniye sonra bir tane daha.'],
      [N, 'Rüzgâr hâlâ güneyden esip dumanı sana doğru eğiyor ve daha hiçbir şeye dokunmadığın hâlde ağzında kül tadı var.'],
      [N, 'Telefon avucunda, ekranı kararmış ve parmağın hâlâ üstünde. Ekranı uyandırıyorsun: 00.01.'],
      [N, 'Tarih değişmiş; yeni bir günün ilk dakikasında evin yanıyor.'],
      [N, 'Ev boş: babaannen yoğun bakımda uyutuluyor, Hatice onun başında, Kenan yok ve kapılar kilitli. Öyle bırakıldı; öyle mi bırakıldı?'],
      [N, 'Ceketinin iç cebinde senedin aslı, kırk iki yıllık kâğıt göğsüne yapışmış. Ateşe onunla mı gideceksin?', 'senet_sende'],
      [N, 'Montunun içinde Kenan’ın ıslak, soğuk atkısı var ve elin kendiliğinden ona gidiyor.', 'atki_sende'],
      [N, 'Mont astarındaki Kenan’ın fotoğrafları, Perihan, otel lobisi, sırtı boş klasör, hışırdıyor.', 'foto_sakli'],
      [N, 'Üç gece önce bu evde bir sofra kuruldu, babaannen başta oturdu ve bir zarf açıldı. O gece mahzende Kenan bir mumu kâğıtlara yaklaştırmıştı; küçük bir ateş.'],
      [N, 'Şimdi büyüğü geldi; avucuna sığmayanı.'],
      [N, 'Tahliyeye altı gün kaldı. Evin altı günü var mı?']],
      route: [['senet_sende', 'a1s'], ['senet_selimde', 'a1s'], ['senet_kasada', 'a1s'], ['', 'a1k']] },

    a1s: { set: 'iskele', bolum: 'Tarabya · İskele · 00.01', mood: 'gece', on: ['selim'], lines: [
      [N, 'Selim de görüyor; kurutma kâğıdı hâlâ elinde ve cebine koymayı unutuyor.'],
      ['selim', 'Yeniköy. Sizin ev mi o?'],
      [N, 'Cevap vermiyorsun. Selim iskelenin eksik tahtalarının üstünden bu sefer bakmadan geri yürüyor; bir yerde ayağı boşluğa giriyor, çekip çıkarıyor ve durmuyor.'],
      [N, 'Elin hâlâ onun elinde ve bırakmadan seni gazinonun basamaklarına doğru çekiyor.', 'selim_yakin'],
      [N, 'Gömleğinin altında senedin aslı var ve basamakları çıkarken bir elini göğsüne bastırıyor.', 'senet_selimde'],
      [N, 'Senet gazinonun kasasında kaldı. Selim üst kattaki karanlık pencereye bir kere, sonra yokuşa bakıyor.', 'senet_kasada'],
      [N, 'Yukarıda anahtarı kontakta duran araba bekliyor. Selim kapıyı açarken öbür eliyle telefonunu çıkarıyor.'],
      ['selim', 'Sahil yolundan beş dakika. Sen ara. Ben sürüyorum. Kimi arıyorsun?']],
      next: 'a1c' },

    a1k: { set: 'iskele', bolum: 'Boğaz · Yeniköy açığı · 00.01', mood: 'gece', on: ['balikci'], lines: [
      [N, 'Yaşar da görüyor ve dümene asılıyor; motor önce öksürüyor, sonra bağırıyor.'],
      ['balikci', 'Sizin ev mi o?'],
      [N, 'Başını sallıyorsun ve ağzını açınca içeri duman giriyor.'],
      [N, 'Tekne burnunu kıyıya çeviriyor ve yalının iskelesi önünüzde büyüyor: halatlar, eski sandal ve babaannenin her bahar boyattığı yeşil korkuluk.'],
      [N, 'Kenan’ın atkısı Sarıyer’de bir kayada kaldı ve Kenan’ın evi şimdi yanıyor. Hangisine geç kaldın?', 'atki_polise'],
      [N, 'Hatice’nin yirmi dakika önceki son mesajı ekranda: “Biliyordum.” Ondan sonra hiçbir şey yazmadı.', 'haticeye_umut'],
      [N, 'Yarım saat önce barınaktan ayrılan komiserin numarası son arananların en üstünde.', 'komisere_tekne'],
      ['balikci', 'İskeleye bindiririm. Sen atla. Ben bağlarım. Kimi arayacaksan şimdi ara.']],
      next: 'a1c' },

    a1c: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Rehber açık ve isimler parmağının altında kayıyor.'],
      [N, 'Parmakların henüz islenmedi ama ekran yine de kayıyor; bir ismin üstünden geçip geri dönüyorsun.'],
      [N, '112; üç rakam. Yalının adresini ezbere biliyorsun ama hiç kimseye söylemek zorunda kalmadın.'],
      [N, 'Hatice babaannenin başında ve telefonunu hiç sessize almaz. Bir hastane koridorunda yanan bir evin haberi nasıl verilir?'],
      [N, 'Perihan; çantasında bu evin anahtarı var. Akşam kapıda “Kilitleyeyim mi?” demişti ve cevap vermemiştin.'],
      [N, 'Kenan, hızlı aramada ilk sırada ve kapalı. Biliyorsun, ama parmağın yine de oraya kayıyor.'],
      [N, 'Selim, babası, Bekir; bu gece hepsinin numarası telefonunda ve hiçbirinin evin içinde işi yok. Değil mi?'],
      [N, 'Bir arama yapıp telefonu cebine koyacak ve koşacaksın. Önce kimi?']],
      ipucu: 'Gece yarısı kimin telefonu açtığı, o kişinin bu saatte nerede olduğunu sana söyler. Eve vardığında kimin seni karşılayacağı da buna bağlı.',
      choices: [
        { t: '112’yi ara. Adresi tek nefeste söyle.', to: 'a2', set: 'ara_itfaiye', toast: 'Santraldeki kadın adresi iki kere tekrar etti. “Ekip çıktı.”' },
        { t: 'Hatice’yi ara. Babaannemin başındaysa bilmeli.', to: 'a2', set: 'ara_hatice', toast: 'Telefon çaldı. Çaldı. Açılmadı.' },
        { t: 'Perihan’ı ara. Anahtar onda.', to: 'a2', set: 'ara_perihan', toast: 'İlk çalışta açtı. Arkada bir motor sesi vardı.' }] },

    a2: { set: 'iskele', route: [['senet_sende', 'a2s'], ['senet_selimde', 'a2s'], ['senet_kasada', 'a2s'], ['', 'a2k']] },

    a2s: { set: 'bahce', bolum: 'Yeniköy · Yalının bahçe kapısı · 00.07', mood: 'yangin', on: ['selim'], lines: [
      [N, 'Selim’in arabası sahil yolunda hiçbir kırmızı ışıkta durmuyor: Tarabya’nın koyu, Kalender, Yeniköy.'],
      [N, 'Selim hiç konuşmuyor. Vitesi değiştirirken eli bir kere dizine çarpıyor; ne özür diliyor ne elini çekiyor.'],
      [N, 'Araba yokuşun başında duruyor, çünkü daha aşağı inemiyor; komşular sokağa dökülmüş. Pijamalı bir adamın elindeki bahçe hortumu hiçbir yere yetişmiyor.'],
      [N, 'Selim motoru kapatmadan, kapısını açık bırakarak iniyor.'],
      ['selim', 'Ben komşuları uyandırayım. Köşede yangın musluğu olacak. Sen içeri girme. Duydun mu? Girme.'],
      [N, 'Bahçe kapısına koşuyorsun; duyduğunu söylemedin.']],
      next: 'a2c' },

    a2k: { set: 'iskele', bolum: 'Yeniköy · Yalının iskelesi · 00.07', mood: 'yangin', on: ['balikci'], lines: [
      [N, 'Tekne iskeleye yanaşırken burnu tahtaya çarpıyor. Yaşar küfretmeden halatı babasının halkasına atar gibi atıyor.'],
      [N, 'Atlıyorsun; tahtalar ıslak ve yeşil korkuluk elinin altında ılık. Ilık mı?'],
      [N, 'Yukarıda yalının deniz cephesinde, üst kattaki iki pencere kıpırdayan, canlı bir turuncuyla yanıyor.'],
      ['balikci', 'Teknede küçük bir tüp var. İşe yaramaz ama getiririm. Motordan su çeken bir hortumum da var. Yirmi metre.'],
      [N, 'Yaşar hortumu çözüyor, sen iskeleden bahçeye çıkan basamaklardasın. Sekiz yaşında bu iskeleden düşmüştün ve Kenan peşinden atlamıştı; bu gece kim atlayacak?']],
      next: 'a2c' },

    // ---------- Bahçe: kapı ----------
    a2c: { set: 'bahce', mood: 'yangin', on: [], lines: [
      [N, 'Bahçede çimenin üstüne kül yağıyor; kar gibi değil, çünkü kar sessiz düşer, bu çıtırdayarak düşüyor.'],
      [N, 'Ortanca çalıları, bahçıvan kulübesi, Rıfat’ın diktiği manolya hepsi turuncu bir ışığın içinde ve gölgeleri senden kaçıp denize doğru uzuyor.'],
      [N, 'Kulübenin kapısı açık ve rüzgârda bir açılıp bir kapanıyor. Akşam kapalı mıydı; kulübeye en son kim girdi?'],
      [N, 'Rıfat’ın “Kapı sıkışıyor. İtme, kaldır” notu o kulübede bulunmuştu ve Kuzguncuk’taki kapı için yazılmıştı. Bu gece kulübenin kapısını kim kaldırdı?'],
      [N, 'Deniz tarafındaki cumbanın camı patlıyor ve kırıklar çimenin üstüne yağmur gibi iniyor. Ayağının dibine düşen parçanın içinde ateş var.'],
      [N, 'Üst kat, babaannenin ve yanındaki Hatice’nin odası yanıyor. Merdiven sahanlığındaki vitray kızarmış; renklerini arkasındaki ateşten alıyor.'],
      [N, 'Alt kat henüz karanlık: ön kapı, salonun bahçeye bakan cam kapıları, mutfağın arka kapısı. Duman merdivenden aşağı iniyor mu? Buradan göremiyorsun.'],
      [N, 'Santral “dokuz dakika” dedi ve bir dakikası geçti bile; saydın mı?', 'ara_itfaiye'],
      [N, 'Santraldeki kadın “İçeride kimse var mı?” diye sordu, “Bilmiyorum” dedin ve bunu da yazdı. Bir yangın kaydına geçen ilk kelime: bilmiyorum.', 'ara_itfaiye'],
      [N, 'Hatice’nin telefonu sonuna kadar çaldı ama açılmadı. Şimdi 00.05’te bir mesaj düşüyor: “Hanımım uyuyor. Sesli konuşamam. Ne oldu?” Parmakların titremiyor, ama cevap yazmıyorsun.', 'ara_hatice'],
      [N, 'Perihan ilk çalışta, sesinde hiç uyku olmadan açtı; arkada bir motor ve sinyal tıkırtısı vardı. Sen bir şey demeden “Neredesiniz?” diye sordu, “Yalı yanıyor” deyince bir saniye susup “Geliyorum” dedi. Nereden geliyor?', 'ara_perihan'],
      [N, 'Uzaktan bir siren geliyor. Kim aradı? Sen aramadın.', '!ara_itfaiye'],
      [N, 'Cebinde ön kapının anahtarı var ve kilit iki tur döner; babaannen başka türlü kilitlemez, Hatice de, sen de.'],
      [N, 'Mutfağın arka kapısı yokuş tarafında, Nevzat’ın simit sepetiyle girdiği kapı. Hatice o kapıyı hiç kilitlemez: “Hırsız ön kapıdan girer.”'],
      [N, 'Salonun cam kapıları bahçeye açılıyor; bir saksı, bir dirsek ve cam her zaman en kısa yol.'],
      [N, 'Yokuştan komşuların sesleri geliyor ve biri “Kimse var mı içeride?” diye bağırıyor. Kimse cevap vermiyor, sen de.'],
      [N, 'Ceplerini yokluyorsun: anahtar, telefon ve babaannenin komodinindeki kavanozdan akşamdan kalma bir şeker kâğıdı.'],
      [N, 'Sıcak yüzüne vuruyor ve kirpiklerin kuruyor. Hangi kapı?']],
      ipucu: 'Hangi kapıdan girdiğin, bu gece senden önce kimin hangi kapıdan girdiğini gösterebilir. Ama kapılardan birinin bir bedeli var.',
      choices: [
        { t: 'Ön kapı. Anahtarı kilide sok.', to: 'a3', set: 'giris_on', toast: 'Anahtar döndü. Bir tur. Yalnızca bir tur.' },
        { t: 'Mutfağın arka kapısı. Yokuş tarafına koş.', to: 'a3', set: 'giris_mutfak', toast: 'Kapı itince açıldı. Kilitli değildi.' },
        { t: 'Salonun cam kapısı. Saksıyı kaldır, camı kır.', to: 'a3', set: 'giris_cam', toast: 'Cam içeri dağıldı. Elinin sırtında ince, sıcak bir çizgi.' }] },

    // ---------- Yanan yalı ----------
    a3: { set: 'yali', bolum: 'Yalı · 00.09', mood: 'yangin', on: [], lines: [
      [N, 'Anahtar bir tur dönüyor ve kilit açılıyor. Bir tur; bu evde kimse kapıyı bir tur kilitlemez. Akşam kapıyı kim kilitledi?', 'giris_on'],
      [N, 'Kilidin çevresinde, pirinçte parlak, taze bir çizik var; bir anahtar karanlıkta deliğini aramış gibi.', 'giris_on'],
      [N, 'Perihan’ın, Kenan’ın, babaannenin, Hatice’nin, senin anahtarın. Bu kilide kaç anahtar uyar?', 'giris_on'],
      [N, 'Arka kapı aralık; dili de kasası da sağlam, zorlanmamış. Biri açmış ve kapatmamış.', 'giris_mutfak'],
      [N, 'Mutfak döşemesinde bahçeden hole doğru ıslak izler var. Çimen ıslak, senin ayakkabın ise daha kuru; kimin izi?', 'giris_mutfak'],
      [N, 'İzler küçük mü büyük mü diye eğiliyorsun ama duman göstermiyor. Bir iz kapının eşiğinde bitiyor, bir başkası holün halısında kayboluyor.', 'giris_mutfak'],
      [N, 'Kolu içeriden çevirirken elinin sırtından bir damla kan halıya değil parkeye düşüyor. Neden buna dikkat ediyorsun?', 'giris_cam'],
      [N, 'Kırık camdan hava giriyor ve merdivendeki duman bir an durup sana doğru dönüyor. Ateş havayı sever; bunu kim söylemişti?', 'giris_cam'],
      [N, 'Holde duman tavanda, kalın, gri ve ağır, ters asılmış bir halı gibi. Eğiliyorsun ve gözlerin yanıyor.'],
      [N, 'Cila, kâğıt, yün kokuyor; altında da başka, keskin bir şey var. Benzin değil ama ona yakın. Burnunu buruşturuyorsun ve koku kayboluyor.'],
      [N, 'Sıcak tavandan ensene bir el gibi bastırıyor ve yürüdükçe eğilip sonunda dizlerinin üstüne iniyorsun.'],
      [N, 'Kenan’ın atkısını montundan çıkarıp ağzına bağlıyorsun; babaannenin ördüğü ıslak yün ve nefesin onun içinden geçiyor.', 'atki_sende'],
      [N, 'Gömleğinin yakasını ağzına çekiyorsun ama kumaş ne nefesini tutuyor ne dumanı.', '!atki_sende'],
      [N, 'Babaannenin Hereke’si ayaklarının altında sıcak. Çocukken üstünde emeklediğin bu halının desenini ezbere bilirsin; şimdi desen görünmüyor.'],
      [N, 'Holün köşesindeki duvar saati hâlâ tıkırdıyor. Yediyi yirmi geçe tespiti imzalarken ona bakmıştın; hâlâ çalışıyor. Onu kim kurmuştu?'],
      [N, 'Merdivenin başından turuncu bir ışık iniyor ve basamaklar ışığın içinde kalıyor. Yukarıda bir şey çatırdıyor, kırılıyor, düşüyor.'],
      [N, 'Holdeki askıda babaannenin şemsiyesi, bir yağmurluk ve anahtar çivileri var: babaannenin halkası, Hatice’nin halkası.'],
      [N, 'Kenan’ın yedek anahtarının çivisi akşam boştu ve herkes boş olduğunu biliyor.'],
      [N, 'Şimdi orada bir anahtar asılı: kırmızı plastik başlığında ağabeyinin tırnağıyla kazıdığı K harfi olan Kenan’ın anahtarı.'],
      [N, 'Uzanıyorsun ve metal sıcak değil, soğuk. Biri onu buraya ateşten önce asmış; ne zaman, kim?'],
      [N, 'Karşı duvarda dedenin bıyıklı yüzü dumanın içinden ilk kez düz bakıyormuş gibi sana bakıyor ve çerçevenin yaldızı ısıdan kabarmaya başlamış.'],
      [N, 'Altındaki konsolun üstünde gümüş bir tepside babaannenin her sabah postayı açtığı mektup açacağı duruyor. Son bir haftadır posta açılmadı.'],
      [N, 'Salonun kapısı açık ve içeride piyano karanlık bir ada gibi duruyor.'],
      [N, 'Üç gece önce sofranın kurulduğu yemek masası ve başta, akşam Nevzat’ın oturduğu babaannenin sandalyesi. Minderi hâlâ çökük mü? Göremiyorsun.'],
      [N, 'Kırk sekiz mumlu avize tavanda sallanıyor; rüzgâr yok, onu sıcak sallıyor.'],
      [N, 'Yukarıdan ateşin değil, ahşabın ahşaba çarpışının sesi geliyor; bir kapı, ya da bir pencere kanadı.'],
      [N, 'Bir kere, sonra yalnızca ateş.'],
      [N, 'Dinliyorsun; ne ayak sesi var ne merdivenin gıcırtısı. Yalnızca ateşin ağzı ve atkının ya da yakanın içinden hızlı hızlı çıkan kendi nefesin.'],
      [N, 'Çocukken bu holde saklambaç oynardınız ve Kenan hep askının arkasına, paltoların arasına saklanırdı; ayakları görünürdü. Şimdi askının altında kimse yok, ayak yok.'],
      [N, 'Ev boş olmalıydı. Boş mu?']],
      ipucu: 'İlk nereye baktığın, yangının nasıl başladığına dair ne göreceğini değiştirir. Hiçbiri sana cevap vermez; her biri başka birinden şüphelenmeni kolaylaştırır.',
      choices: [
        { t: 'Merdivene koş. Yukarıda kim var?', to: 'a4', set: 'yukari_cikti', toast: 'Yarı yolda sıcak seni durdurdu. Yine de baktın.' },
        { t: 'Mutfağa koş. Ocak.', to: 'a4', set: 'mutfak_bakti', toast: 'Mutfağın kapısını omzunla ittin.' },
        { t: 'Olduğun yerden bağır: “Kim var orada?”', to: 'a4', set: 'seslendi', toast: 'Sesin dumanın içinde boğuldu. Bir şey cevap verdi mi?' }] },

    a4: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Merdivenin yarısına kadar çıkabiliyorsun; sıcak önünde bir duvar gibi. Babaannenin odasının kapısı ardına kadar açık, oysa babaannen o kapıyı hiç açık bırakmazdı.', 'yukari_cikti'],
      [N, 'İçeride, ateşin ortasında sandığın kapağı kalkık ve defterler sandıkta değil, yerde yelpaze gibi açılmış. Biri onları karıştırıp bir şey aramış.', 'yukari_cikti'],
      [N, 'Pencere açık ve perde dışarı doğru uçuyor. Yangın pencere açmaz; kim açtı?', 'yukari_cikti'],
      [N, 'Eşikte ucuz, plastik, kırmızı bir çakmak var ve bu evde sigara içen yok. Eğilirken tavandan bir kor düşüyor, geri çekiliyorsun ve çakmak orada kalıyor.', 'yukari_cikti'],
      [N, 'Mutfakta Hatice’nin çaydanlığı ocağın üstünde. Düğme kapalı değil, en kısıkta, ama alev yok; gaz mı bitmiş, alev mi sönmüş?', 'mutfak_bakti'],
      [N, 'Çaydanlığın dibi kapkara ve içinde su kalmamış. Akşamdan beri mi kaynıyor? Akşam altını kapattın mı, hatırlamıyorsun.', 'mutfak_bakti'],
      [N, 'Arka kapının yanındaki taburenin minderi çökmüş; biri burada oturup beklemiş. Bu tabureye kim oturur? Hatice, bir de kırk yıl önce simit sepetiyle gelen bir çocuk.', 'mutfak_bakti'],
      [N, 'Sesin merdiven boşluğunda dönüp geri geliyor ve cevap yok. Sonra deniz tarafında küçük bir motor öksürerek çalışıyor.', 'seslendi'],
      [N, 'Salonun camından iskeleye bakıyorsun; suyun üstünde ışıksız bir gölge kıyıdan uzaklaşıyor. Sandal mı motor mu, kuzeye mi güneye mi? Duman gözünü kapatıyor.', 'seslendi'],
      [N, 'Motorun sesi kıyı boyunca uzaklaşıp bir yalının duvarına çarparak geri geliyor, sonra bir başkasına, sonra Boğaz’ın uğultusuna karışıyor. Bitti mi?', 'seslendi'],
      [N, 'Işıksız bir tekne, bu gece ikinci kere. Komisere Sarıyer’de anlattığın tekne mi bu?', 'komisere_tekne'],
      [N, 'Hole dönerken öksürüyorsun ve öksürük durmuyor; gözlerinden gelen su yanağında kuruyor.'],
      [N, 'Babaannenin kırk yıl her sabah aynı yere elini koyduğu merdiven korkuluğu yanmaya başlamış; cilası kabarıp kararıyor.'],
      [N, 'Tavandaki duman her nefeste bir karış iniyor ve diz boyuna inince bu evde nefes kalmayacak. Saatin yok, ama ölçün var.'],
      [N, 'Yalnızca bir şey çıkarabilirsin; kollarının taşıyabileceği ya da itebileceği kadar.'],
      [N, 'Babaannen uyanırsa ilk, belki ikinci olarak bunu soracak: “Ne kurtardın?”'],
      [N, 'Bekir’in adamı bu evin eşyasını metreyle ölçmüştü: piyanonun boyunu, portrenin enini. Ama defterleri, tapuyu ölçmemişti; ölçülemeyen şeyler.'],
      [N, 'Yukarıda babaannenin sandık dolusu defterleri var; memur “menkul sayılmaz” deyip yazmamıştı. Altmış yılın el yazısı ve merdivenin başı yanıyor.'],
      [N, 'Holde dedenin portresi var; çerçevesiyle iki adam taşır. Nevzat “Ressam iki hafta geldi gitti” demişti ve kırk iki yıl bu duvarda durdu.'],
      [N, 'Salonda babaannenin tekerlekli piyanosu duruyor; kapağında Kenan’ın parmak izi var ve Bekir’in listesinde ilk sırada. Cam kapıdan sığar mı?']],
      route: [['kagit_haticede', 'kk'], ['tapu_perihanda', 'kk'], ['tapu_sakli', 'kk'], ['', 'a4t']] },

    a4t: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Tapu salonda, piyano taburesinin içinde, notaların altında. Perihan’a “hangi tapu” dediğin akşam oraya koydun ve kimse tabureyi açmaz.']],
      next: 'kk' },

    kk: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Tapu üst katta, babaannenin odasının yanında, Hatice’nin odasında, yastığın altında; ateşin olduğu yerde.', 'kagit_haticede'],
      [N, 'Tapu piyanonun kapağında, Perihan’ın bıraktığı yerde; bu evin kime ait olduğunu söyleyen tek kâğıt.', 'tapu_perihanda'],
      [N, 'Tapu holdeki konsolun kilitsiz çekmecesinde ve Perihan onu koyduğunu görmüştü. Hâlâ orada mı?', 'tapu_sakli'],
      [N, 'Ceketinin iç cebindeki senet zaten seninle çıkacak; saymıyorsun bile.', 'senet_sende'],
      [N, 'Kenan burada olsaydı ne derdi; piyano mu? Hatice portre mi derdi? Babaannen, bilmiyorsun. Selim tapu derdi. Kendine sormuyorsun.'],
      [N, 'Dört şey; iki elin var ve bir nefesin.'],
      [N, 'Bir anı, bir yüz, bir kâğıt, bir ses. Hangisi bu evin kendisi, hangisi yalnızca içindeki eşya?'],
      [N, 'Merdivenin başında bir kiriş çatırdıyor ve duman diz boyuna iniyor; bir karış kaldı.'],
      [N, 'Tavandan omzuna bir parça alçı düşüyor ve silkelemiyorsun. Neye koşuyorsun?']],
      ipucu: 'Kurtardığın şey sezonun sonunda kimin sesinin duyulacağını belirler: bir anı, bir yüz, bir kâğıt ya da bir ses. Hangisinin yanmasına dayanabilirsin?',
      choices: [
        { t: 'Merdiveni çık. Babaannenin defterleri.', to: 'r_gunluk', set: 'kurtar_gunluk', guven: { muzeyyen: +1 }, toast: 'Merdivenin başında ateş sana bir adım verdi. Yalnızca bir.' },
        { t: 'Portreyi duvardan indir. Dedenin yüzü.', to: 'r_portre', set: 'kurtar_portre', guven: { hatice: +1 }, toast: 'Çerçevenin teli avucunu kesti. Bırakmadın.' },
        { t: 'Tapu. Nerede olduğunu biliyorsun.', to: 'r_tapu', set: 'kurtar_tapu', toast: 'Bir kâğıt. Bu kadar hafif bir şey bu kadar ağır mı olur?' },
        { t: 'Piyanoyu it. Cam kapıdan bahçeye.', to: 'r_piyano', set: 'kurtar_piyano', guven: { kenan: +1 }, toast: 'Tekerlekler parkede çığlık attı. Piyano kıpırdadı.' }] },

    r_gunluk: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Merdivende her basamakta sıcak bir kat daha artıyor. Tırabzan elini yakınca bırakıyor ve dört ayak çıkıyorsun.'],
      [N, 'Babaannenin odasında yatağın yarısı yanıyor; sandık pencerenin altında, kapağı kalkık, defterler yerde.'],
      [N, 'Yatak örtüsünün yanmayan yarısını çekip yere seriyorsun ve defterleri kolunla, avucunla üstüne süpürüyorsun. Kaç tane, saymıyorsun.'],
      [N, 'Sırtlarında babaannenin el yazısıyla yıllar var. Birinin kapağı alev almış; avucunla bastırınca sönüyor. Avucun ne diyor? Dinlemiyorsun.'],
      [N, 'Örtünün dört ucunu birbirine bağlayıp ağır bohçayı pencereye sürüklüyorsun.'],
      [N, 'Bohçayı aşağıdaki çimene atıyorsun; bir saniye havada duruyor gibi, sonra yere vuruyor ve bir köşesi açılıp iki defter çimene saçılıyor.'],
      [N, 'Yerde, sandığın dibinde açık bir defter kalmış; sayfaları ısıdan kendi kendine çevriliyor, bir sayfa, bir sayfa daha ve kimse okumuyor.'],
      [N, 'Merdiven artık merdiven değil. Pencereye dönüyorsun; aşağısı iki kat ve altında ortanca çalıları var.'],
      [N, 'Pervaza çıkıyor ve atlamadan önce bir kere dönüp bakıyorsun. Neye?']],
      next: 'a5' },

    r_portre: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Portre senden büyük. Çerçevenin alt kenarını kavrıyorsun ve sıcak yaldız avucuna yapışıyor.'],
      [N, 'Kaldırıyorsun ama tel çividen kurtulmuyor; bir daha deniyorsun ve tel avucunu kesiyor. Üçüncüde çivi telle birlikte duvardan çıkıyor.'],
      [N, 'Ağırlık bir anda kollarına iniyor, dizlerin bükülüyor ve çerçevenin köşesi parkeye vuruyor. Tuval yerinde, dedenin yüzü yerinde.'],
      [N, 'Duvarda portrenin yeri, kırk iki yıl ışık görmemiş bir dikdörtgen kalıyor; senin hiç bilmediğin bir yeşil.'],
      [N, 'Merdivenden alev iniyor ve holün tavanı turuncu. Portreyi sürüklerken çerçeve halının saçaklarına takılıyor ve halıyı tekmeliyorsun.'],
      [N, 'Portreyi dik tutup ön kapıdan çıkarmaya çalışıyorsun ama sığmıyor. Yan çevirince dedenin yüzü sana dönüyor ve sığıyor.'],
      [N, 'Basamaklarda, bir, iki, çerçevenin bir köşesi kırılıyor ve yaldızlı bir parça avucunda kalıyor.'],
      [N, 'Arkanda piyanonun telleri teker teker patlıyor; bir nota uzun uzun çınlıyor, sonra bir daha.'],
      [N, 'Portreyi çimenin üstüne sırtüstü yatırıyorsun ve dede ilk kez yukarı, gökyüzüne bakıyor.'],
      [N, 'Avucundaki yaldız parçasını cebine koyuyorsun. Neden atmıyorsun?']],
      next: 'a5' },

    r_tapu: { set: 'yali', route: [['kagit_haticede', 'rt_h'], ['tapu_perihanda', 'rt_p'], ['tapu_sakli', 'rt_s'], ['', 'rt_t']] },

    rt_h: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Merdivenin sıcak basamaklarını dört ayak çıkıyorsun; koridor turuncu ve Hatice’nin odasının kapısı kapalı. Kolu tutunca elin geri sıçrıyor ve omzunla itiyorsun.'],
      [N, 'Oda dumandan görünmüyor ama pencerenin altındaki yatağı ezbere biliyorsun. Yastığın altına elini sokuyorsun; kâğıt kuru ve sıcak.'],
      [N, 'Yastığın altında küçük, sert bir şey daha var; bir fotoğraf mı? Bakacak vaktin olmadığı için yerinde bırakıyorsun.']],
      next: 'rt_c' },

    rt_p: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Salonda tapu, Perihan’ın bıraktığı gibi, Kenan’ın parmak izinin yanında, piyanonun kapağında duruyor.'],
      [N, 'Kâğıdı alınca altında, kapağın cilasında kâğıdın şeklinde toz tutmamış bir dikdörtgen kalıyor.'],
      [N, 'Elini bir saniye piyanonun kapağının üstünde tutuyorsun. Tekerlekleri var, itebilirsin, ama ellerinden biri artık dolu.']],
      next: 'rt_c' },

    rt_s: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Konsolun çekmecesinin kolu sıcak. Çekiyorsun ama ahşap ısıdan şişip takılıyor; bir daha çekince çıkıyor.'],
      [N, 'Tapu koyduğun yerde, katlanmış duruyor; ama katı ters. Sen kâğıdı yazısı içe gelecek şekilde katlamıştın, şimdi yazısı dışarıda.'],
      [N, 'Biri onu açıp okumuş ve geri koymuş. Kim, ve neden almamış?']],
      next: 'rt_c' },

    rt_t: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Salonda piyano taburesinin kapağını kaldırıyorsun: babaannenin Chopin defteri, Kenan’ın çocukken karaladığı solfej kâğıtları.'],
      [N, 'Altında tapu, koyduğun gibi duruyor. Elini üstüne bastırıyorsun; kâğıt kuru.'],
      [N, 'Notaları geri koyacak vaktin yok ve taburenin kapağı açık kalıyor.']],
      next: 'rt_c' },

    rt_c: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Tapu elinde: 12 Kasım 1984, malik hanesinde bir bahçıvanın adı. Sıcak kâğıdı ceketinin içine, göğsüne koyup düğmeleri ilikliyorsun.'],
      [N, 'Arkanda piyanonun telleri teker teker patlıyor; bir nota uzun uzun çınlıyor, sonra bir daha.'],
      [N, 'Holde dedenin portresinin yaldızı akıyor ve tuval kararıyor; önce bıyık, sonra kadrajın dışına bakan gözler.'],
      [N, 'Yukarıda defterlerin olduğu babaannenin odasının tavanı çöküyor ve merdivenden aşağı kıvılcım yağıyor.'],
      [N, 'Üç şey yanarken göğsünde bir kâğıt var.'],
      [N, 'Babaannen “Bu ev kâğıtla ayakta durmaz” derdi, Kenan “Bu ev artık yalnızca kâğıtla ayakta duruyor.” Hangisi haklıydı? Bu gece öğreneceksin.'],
      [N, 'Duman diz boyuna iniyor; eğiliyorsun ve halının saçakları yüzüne değiyor. Çocukken bu holde emeklediğin gibi emekliyorsun.'],
      [N, 'Kapı; hangi kapıdan girmiştin?']],
      next: 'a5' },

    r_piyano: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Piyanonun arkasına geçip omzunu dayıyorsun ama kıpırdamıyor; frenler. Eğilip sıcak pirinç tekerleklerin mandallarını tek tek açıyorsun.'],
      [N, 'Bir daha itiyorsun; piyano kıpırdıyor ve tekerlekler parkede çığlık atıyor.'],
      [N, 'Kapağın üstündeki tapu kayıp parkeye düşüyor; eğilecek vaktin yok ve piyanonun arkası onu örtüyor.', 'tapu_perihanda'],
      [N, 'Cam kapının kırık camının kalanları tekerleklerin altında ezilip ufalanıyor.', 'giris_cam'],
      [N, 'Cam kapının kanatlarını açıyorsun; biri takılınca dirseğinle vuruyorsun ve cam aşağı dökülüyor.', '!giris_cam'],
      [N, 'Eşikteki basamakta piyano öne eğiliyor ve tutamıyorsun. Bir bacağı basamağa çarpıp kırılıyor ve piyano yana yatarak terasın taşına iniyor.'],
      [N, 'Bütün telleri aynı anda, hiçbir şarkıda olmayan bir akorla çalıyor ve ses Boğaz’ın üstünde uzun süre asılı kalıyor.'],
      [N, 'Piyanoyu çimene kadar sürüklüyorsun. Kırık bacağın pirinç tekerleği terasta kalmış; alıp cebine koyuyorsun.'],
      [N, 'Arkanda salonun perdeleri alev alıyor, holde portrenin yaldızı akıyor ve yukarıda defterlerin olduğu babaannenin odasının tavanı çöküyor.'],
      [N, 'Piyanonun kapağı açık ve rüzgâr tellere değiyor. Kim çalıyor?']],
      next: 'a5' },

    // ---------- Bahçe: itfaiye ----------
    a5: { set: 'bahce', bolum: 'Bahçe · 00.20', mood: 'yangin', on: ['itfaiyeci'], lines: [
      [N, 'Ortanca çalılarının içine düşüyorsun ve kırılan dallarını duyuyorsun, kemiklerini değil. Kalkınca çimenin ortasında köşesinden ince bir duman çıkan bohçayı görüp avucunla boğuyorsun.', 'kurtar_gunluk'],
      [N, 'Portre çimenin üstünde, dede yukarı bakıyor ve yüzünde kül var. Silmiyorsun.', 'kurtar_portre'],
      [N, 'Tapu göğsünde ve ceketin ilikli. Ne zaman ilikledin? Hatırlamıyorsun.', 'kurtar_tapu'],
      [N, 'Piyano çimenin üstünde yan yatmış; bir bacağı yok, kapağı açık ve tuşlarının arasına kül doluyor.', 'kurtar_piyano'],
      [N, 'Siren artık uzakta değil; kırmızı araç bahçe kapısında. Santraldeki kadın dokuz dakika demişti, sekizde geldiler.', 'ara_itfaiye'],
      [N, 'Kırmızı araç bahçe kapısında ve pijamalı komşu önlerinde kollarını sallayarak koşuyor: “Ben aradım! Ben!” Kimse ona bakmıyor.', '!ara_itfaiye'],
      [N, 'Hortumlar çimenin üstünde yılan gibi açılıyor ve su sesi ateş sesinin altında kayboluyor.'],
      [N, 'Bir itfaiyeci seni kolundan tutup kapıya doğru çekiyor; çekilmeyince bırakıp başka birine koşuyor.'],
      [N, 'Komşular bahçe duvarının üstünden bakıyor: eşarbını ağzına bastırmış bir kadın, babasının omzunda bir çocuk, hepsinin yüzü turuncu.'],
      [N, 'Biri sana plastik bir bardakta su uzatıyor. İçiyorsun ve su boğazından aşağı kül götürüyor; öksürünce bardak elinden düşüyor ve kimse almıyor.'],
      [N, 'Arkana bakıyorsun: ev hâlâ orada, kapı açık ve içeride üç şey daha var. Bir adım atıyorsun ama bir itfaiyecinin eli göğsünde: “Hayır.”'],
      [N, 'Avuç içine bakıyorsun; kırmızı ama henüz kabarmamış. Parmakların kendi kendine kapanıp açılıyor ve durduramıyorsun.'],
      [N, 'Ev arkanda bir hayvan gibi değil, bir rüzgâr gibi kükrüyor; sürekli, derin, her şeyi içine çeken bir ses.'],
      [N, 'Kısa boylu, bıyıklı, kaskının siperliği kurum içinde bir adam sana doğru yürüyor; telsizi göğsünde cızırdıyor.'],
      ['itfaiyeci', 'Amir Necmi. Ev sizin mi?'],
      [N, 'Başını sallıyorsun. Ev kimin? Tapuda bir bahçıvanın adı var; bunu şimdi mi düzelteceksin?'],
      ['itfaiyeci', 'İçeride kimse var mı? Düşünerek söyleyin. Adamlarımı merdivene ona göre sokacağım. Ya da sokmayacağım.'],
      [N, 'Yukarıdan duyduğun ses, ahşabın ahşaba çarpışı; bir pencere kanadı mıydı?'],
      [N, 'Askıdaki anahtar Kenan’ın. Peki Kenan’ın kendisi?'],
      [N, 'Amir bekliyor; arkasında maskelerini takmış iki itfaiyeci merdivene bakıyor. Kafanda bir ses var: ev boş olmalıydı. Öyle miydi?']],
      ipucu: 'Amire ne söylersen adamları onu arayacak. Aradıkları şey, sabaha kadar kimin adının bu yangına karışacağını değiştirir.',
      choices: [
        { t: '“Kimse yok. Ev boş.”', to: 'b1', set: 'ev_bos', toast: 'Amir başını salladı. Adamlarını dışarıdan söndürmeye verdi.' },
        { t: '“Bilmiyorum. Üst katta bir ses duydum.”', to: 'b1', set: 'ses_soylendi', toast: 'Amir iki adamını maskeyle merdivene yolladı.' },
        { t: '“Ağabeyim olabilir. Kenan. Kayıp.”', to: 'b1', set: 'kenan_soylendi', guven: { kenan: +1 }, toast: 'Amir telsizine bir isim söyledi: “Kenan.”' }] },

    b1: { set: 'bahce', mood: 'yangin', on: ['itfaiyeci'], lines: [
      [N, 'Bir saat, belki daha fazla geçiyor; saate bakmıyorsun, saat yok gibi.'],
      [N, 'Su her pencereye giriyor ve pencerelerden önce beyaz bir buhar, sonra yine siyah duman çıkıyor; ev nefes alıp veriyor gibi.'],
      [N, 'Otuz yıldır duvarın öbür yanında yaşayan, adını hiç bilmediğin yan yalının yaşlı hanımı omzuna bir hırka atıyor: “Üşürsün.” Üşümüyorsun ama hırkayı çıkarmıyorsun.'],
      [N, 'Bir itfaiyeci merdivenle çatıya tırmanıyor; kiremitler ayağının altında kayıyor ve biri aşağı düşüp çimende ikiye ayrılıyor.'],
      [N, 'Üst katın çatısı içeri çöküyor ve gökyüzüne bir kıvılcım sütunu çıkıyor. Komşular bir adım geri çekiliyor, bir kadın ağzını eliyle kapatıyor.'],
      [N, 'Sonra ses değişiyor: kükreme hırıltıya, hırıltı tıslamaya dönüyor. Su ateşi mi yeniyor, ateş mi yoruluyor?'],
      [N, 'Saat birde ilk pencere, sonra ikincisi kararıyor; turuncu sönüp yerine içinden ince bir buhar çıkan bir siyah kalıyor.'],
      [N, 'Çimenin üstüne ne zaman oturduğunu hatırlamıyorsun. Islaklık pantolonuna geçiyor ama kalkmıyorsun.'],
      [N, 'Kurtardığın şey yanında ve biri alacakmış gibi elini üstünde tutuyorsun. Kimse almıyor, bakmıyor bile; herkes eve bakıyor.'],
      [N, 'Ateş merdivenden inip holü yuttu ve salona geçti. Duvarlar, mutfağın yarısı ve mahzen ayakta; ev ayakta, ama içi yok.'],
      [N, 'Holde portre yok artık; çivide yalnızca bir telin kıvrık ucu kaldı. Salondan piyanonun tellerinin teker teker koptuğunu duydun: altı nota, sonra hiçbiri.', 'kurtar_gunluk'],
      [N, 'Babaannenin odası artık yok; sandık, defterler, yatak çatıyla birlikte aşağı indi. Salondan piyanonun telleri teker teker koptu: altı nota, sonra hiçbiri.', 'kurtar_portre'],
      [N, 'Defterler yok, portre yok ve piyano salonun ortasında kömürden bir iskelet. Göğsündeki kâğıt hâlâ sıcak.', 'kurtar_tapu'],
      [N, 'Babaannenin odası yok artık, holde portre yok, çivide bir telin kıvrık ucu. Piyanonun telleri bahçede, rüzgârda.', 'kurtar_piyano'],
      ['itfaiyeci', 'Adamlarım üst kata çıktı. Kimse yoktu. Ama hanımefendinin odasının penceresi içeriden açılmış. Mandalı kalkık. Pencerenin altında bahçede bir merdiven. Bizim değil.', 'ses_soylendi'],
      [N, 'Bahçıvan kulübesinin eski, ahşap merdiveni, Rıfat’ın merdiveni, duvara yaslanmış ve üst basamağı pencerenin pervazına bir karış kalmış. Onu kulübeden kim çıkardı?', 'ses_soylendi'],
      ['itfaiyeci', 'Her odaya baktık. Ağabeyiniz içeride değildi. Bu gece hiç girmemiş gibi. Bunu kesin söylerim.', 'kenan_soylendi'],
      [N, 'Amirin telsizinden bir ses Kenan’ın adını bir kere daha söylüyor; bu sefer soru gibi değil, kapanmış bir dosya gibi. Kapanmış mı?', 'kenan_soylendi'],
      ['itfaiyeci', 'İyi ki boşmuş. Dışarıdan söndürdük. İçeri girmedik. Girseydik başka şey görürdük belki. Şimdi bilirkişi görür.', 'ev_bos'],
      [N, 'Ev boş dedin ve amir sana inanıp adamlarını merdivene sokmadı. Yukarıda ne vardı? Artık kimse bilmeyecek; bunu sen mi seçtin?', 'ev_bos'],
      ['itfaiyeci', 'İki odak var. Biri yukarıda, hanımefendinin odasında. Biri mutfakta, ocağın arkasında. Bir ev kendi kendine iki yerden yanmaz.'],
      [N, '“Yanmaz mı?” diyorsun.'],
      ['itfaiyeci', 'Bazen yanar. Eski tesisat. Yüz yıllık ahşap. Ben amirim, bilirkişi değilim. Raporuma “iki odak” yazacağım. Gerisini savcı okur.'],
      [N, 'Ocağın en kısıkta duran düğmesini söylemek istiyorsun. Söylersen ne olur; kimin çaydanlığıydı?', 'mutfak_bakti'],
      [N, 'Kırmızı çakmağı söylüyorsun ve amir not alıyor: “Bulursak. Yanmadıysa.”', 'yukari_cikti'],
      [N, 'Işıksız motoru söylüyorsun. Amir denize bakıyor: “Benim işim kara. Deniz komiserin.”', 'seslendi'],
      [N, 'Amir bahçenin ortasında durup eve bir evi okur gibi, pencereden pencereye, uzun uzun bakıyor.'],
      ['itfaiyeci', 'Bu evler böyledir. Yüz yıl ayakta durur. Bir gecede gider. Ahşap unutmaz. Her yazı, her kışı içinde tutar. Sonra bir kıvılcım hepsini birden hatırlatır.'],
      [N, 'Amir kaskını çıkarıyor; alnında kaskın kırmızı izi var, saçı terden yapışmış. Telsiz cızırdıyor; bir araba daha mı geliyor?']],
      route: [['senet_sende', 'b1s'], ['senet_selimde', 'b1s'], ['senet_kasada', 'b1s'], ['', 'b1k']] },

    b1s: { set: 'bahce', mood: 'gece', on: ['selim'], lines: [
      [N, 'Selim bahçe kapısında; gömleğinin kolları sıvalı, yüzü isli. Komşulara göre yangın musluğunu itfaiyeden önce o açtırmış.'],
      [N, 'Yanına gelip kurtardığın şeye bakıyor; bir şey diyecek, demiyor.'],
      ['selim', 'Babamın arabası yokuşun dibinde. Biz gelmeden önce de oradaydı. Şoför uyuyor. Babam uyumuyor.'],
      [N, 'Elini ceketinin iç cebine doğru uzatıyor ama dokunmuyor. “Sağ mı?” diye soruyor; senedi mi soruyor?', 'senet_sende'],
      [N, 'Selim telefonunu çıkarıyor. Babasından on bir arama gelmişti, şimdi on iki; sonuncusu 23.58’de, dumandan iki dakika önce. Ne söyleyecekti?']],
      next: 'b2' },

    b1k: { set: 'bahce', mood: 'gece', on: ['balikci'], lines: [
      [N, 'Yaşar iskelede; teknesinin motorundan çektiği yirmi metrelik hortum deniz tarafındaki ilk pencereye yetti, ikinciye yetmedi.'],
      [N, 'Yanına gelip battaniyeyi omzuna geri atıyor; balık kokuyor, ama duman kokusunu bastırmıyor.'],
      ['balikci', 'Komşunun kayıkçısıyla konuştum. Sizin iskeleden yarım saat önce bir motor ayrılmış. Işıksız. Ben görmedim. Ben Sarıyer’deydim. Seninle.'],
      [N, 'Mont astarındaki fotoğrafları elinle yokluyorsun; oradalar, ıslak değil, sıcak.', 'foto_sakli'],
      [N, 'Yaşar halatı elinde döndürüp duruyor. “Bilen bağlar” demişti; bu iskeleye kim bağlar?']],
      next: 'b2' },

    // ---------- Bahçe: komiser ----------
    b2: { set: 'bahce', bolum: 'Bahçe · 01.50', mood: 'gece', on: ['komiser', 'perihan?ara_perihan'], lines: [
      [N, 'Saat ikiye geliyor ve ev artık yanmıyor, tütüyor. Pencerelerden siyah, ağır, ıslak bir duman çıkıyor ve çimen çamura dönmüş.'],
      [N, 'Komşuların çoğu evine döndü. Hırkası sende olan yan yalının hanımı hâlâ duvarın dibinde, bir sandalyede oturuyor ve gitmiyor.'],
      [N, 'Komiser Tuncay aynı mont, aynı yorgunluk ve ağzında yakılmamış bir sigarayla bahçe kapısından giriyor.'],
      [N, 'Önce eve, sonra sana, sonra yine eve bakıyor. İtfaiye amiriyle iki cümle konuşuyor ve amir iki parmağını kaldırıyor: iki odak.'],
      [N, 'Seni görünce bir an duruyor; üç saat önce barınaktaydınız, şimdi burası.', 'komisere_tekne'],
      ['komiser', 'Önce bir araba. Şimdi bir ev. Sizin aile bana iş çıkarmayı seviyor.'],
      [N, 'Perihan akşamki ceketi ve saatiyle, hiç yatmamış biri gibi komiserin arkasından geliyor. Sana değil, önce üst kata, sonra ön kapıya bakıyor ve eli çantasına gidiyor; anahtarına mı?', 'ara_perihan'],
      ['perihan', 'Arabadaydım. Bir müvekkilden dönüyordum. Bu saatte. Biliyorum.', 'ara_perihan'],
      ['komiser', 'Komşunuzun kapı kamerası yokuşu görüyor. Bahçenizi görmüyor. Denizi görmüyor. Yokuşu görüyor. Bakın.'],
      [N, 'Telefonunu uzatıyor: köşesinde saat yazan, titrek, siyah beyaz bir görüntü.'],
      [N, '22.07. Yokuşun dibinde farları kapalı, kıpırdamayan uzun, siyah bir araba.'],
      [N, '22.40. Yokuşun başından camları koyu, siyah bir araba inip bahçe kapınızın önünde duruyor; kimse inmiyor ve 22.46’da gidiyor. Bekir’in arabası.', 'borc_sende'],
      [N, '22.40. Camları koyu, siyah bir araba kapınızın önünde altı dakika duruyor ve kimse inmiyor. Bekir “nerede olacağınızı ben bilirim” demişti.', 'kenan_yalniz'],
      [N, '23.04. Yokuştan uzun paltolu, başında şal, elinde çanta bir kadın çıkıyor. Yüzünü kameraya hiç dönmeden arka bahçe kapınıza sapıyor.'],
      [N, '23.26. Aynı palto, aynı şal, yokuştan aşağı iniyor ve çanta hâlâ elinde. Daha mı ağır? Bilemiyorsun.'],
      [N, 'Komiserden görüntüyü bir daha, bir daha oynatmasını istiyorsun. Kadın ne hızlı yürüyor ne yavaş; yokuşu, hangi taşın oynadığını bilen biri gibi.'],
      [N, 'Ayakkabıları düz, topuksuz; çanta bir pazar çantası gibi bez. Şalın ucu rüzgârda bir kere kalkıyor; altında ne var? Görüntü çok karanlık.'],
      [N, 'Komiser görüntüyü durdurup kadının elini büyütüyor, ama kareler büyüdükçe dağılıyor. Bir el; bir anahtar mı, bir gölge mi?'],
      [N, '23.51. Yokuşun dibindeki uzun arabanın içinde bir an bir ışık yanıp sönüyor; bir çakmak mı, bir telefon mu?'],
      [N, '00.02. Görüntünün üst köşesi aydınlanıyor.'],
      [N, 'Kadının çıkışıyla duman arasında elli sekiz dakika var. Bir ev elli sekiz dakikada mı tutuşur, yoksa ateş beklemeyi mi bilir?'],
      [N, 'Ve deniz. Kamera denizi görmüyor; iskeleye kim yanaştı, kim ayrıldı, görüntüde yok. Bir ev iki kapıdan girilir; bu evin üçüncü kapısı su.'],
      ['komiser', 'Kadını tanıyor musunuz?'],
      [N, 'Bir şal, bir palto; bu şehirde bin kadın. Tanımıyorsun. Tanımak istemiyor musun?'],
      ['komiser', 'Hastaneyi aradım. Bu gece kimin nerede olduğunu bilmek istedim. Hanımefendi yoğun bakımda. Uyuyor. Refakatçisi...'],
      [N, 'Komiser defterine bakıyor ama okumuyor, ezbere söylüyor.'],
      ['komiser', 'Hatice Hanım saat 22.30’da hastaneden çıkmış. Danışmaya “bir saate dönerim” demiş. 00.40’ta dönmüş.'],
      [N, 'Hatice bütün gece babaannenin başındaydı; öyle biliyordun, herkes öyle biliyordu ve kimse sormadı.'],
      [N, '00.03’te aradığında açmamış, 00.05’te “Hanımım uyuyor. Sesli konuşamam” diye yazmıştı. O saatte hastanede değildi.', 'ara_hatice'],
      [N, '23.41’de sana “Biliyordum” yazmıştı. Nereden yazmıştı?', 'haticeye_umut'],
      [N, 'Akşam “Ben bu gece gelemem” diye mesaj atmıştı; gelemeyecekti.', 'kagit_haticede'],
      [N, 'Kırk yıldır bu evde kimseye yalan söylemedi. Söyledi mi?', 'hatice>=3'],
      [N, 'Hatice kimseye söylemeden bir kapıdan daha çıkmış, tıpkı Kuzguncuk’a gittiği gibi; bu sefer iki saat on dakika.', 'hatice<3'],
      ['komiser', 'Kimseyi suçlamıyorum. Soruyorum. Bu evin kapısını kim açabilir?'],
      ['perihan', 'Benim anahtarım çantamda. İsterseniz bakın.', 'ara_perihan'],
      [N, 'Perihan çantasını ne açıyor ne uzatıyor; komiser de istemiyor.', 'ara_perihan'],
      [N, 'Askıdaki anahtarı anlatıyorsun: Kenan’ın anahtarı, akşam boş olan çivi ve gece yarısı orada asılı, soğuk bir anahtar.'],
      [N, 'Komiser defterine yazıyor; kalemi bir yerde durup sonra devam ediyor.'],
      ['komiser', 'Kenan Bey’in telefonu iki gündür kapalı. Cüzdanı bizim dolapta. Ama anahtarı evine dönmüş. Ya kendisi dönmüş. Ya anahtarını alan.'],
      ['komiser', 'Hangisi daha iyi haber, bilmiyorum. Siz de bilmiyorsunuz.'],
      ['komiser', 'Bir şey daha. Yangın raporu gelene kadar bu ev bir olay yeri. Sabah kimse içeri girmesin. Sigortacı, avukat, icra. Kimse. Ben söylerim.'],
      [N, 'Komiser sigarayı ağzından alıp yakmadan paketine geri koyuyor; yanmış bir evin bahçesinde kimse sigara yakmaz.'],
      ['komiser', 'Tutanağa bir şey yazacağım. Şüphelendiğiniz biri varsa söyleyin. Yoksa “şüpheli yok” yazarım. İkisi de bir şey yazar.'],
      [N, 'Perihan’ın anahtarı, askıya dönen Kenan’ın anahtarı, yokuşta bekleyen araba, ocakta kalan çaydanlık, hastaneden çıkan bir kadın. Hangisini söyleyeceksin?']],
      ipucu: 'Bu gece yangının cevabı gelmeyecek. Ama kimin adını söylersen sabah o kişi bunu duyacak ve sana ona göre bakacak.',
      choices: [
        { t: '“Perihan Sayar. Bu kapının anahtarı onda.”', to: 'b2y', set: 'supheli_perihan', toast: 'Komiser yazdı. Perihan’ın eli çantasının fermuarında kaldı.' },
        { t: '“Nevzat Arslan. Arabası bütün gece yokuştaydı.”', to: 'b2y', set: 'supheli_nevzat', toast: 'Komiser yokuşa baktı. Uzun siyah araba hâlâ oradaydı.' },
        { t: '“Bekir. Siyah arabası kapımızda durdu.”', to: 'b2y', if: 'borc_sende', set: 'supheli_bekir', toast: 'Komiser “Kumkapı” diye yazdı. Altını çizdi.' },
        { t: '“Bekir. Siyah arabası kapımızda durdu.”', to: 'b2y', if: 'kenan_yalniz', set: 'supheli_bekir', toast: 'Komiser “Kumkapı” diye yazdı. Altını çizdi.' },
        { t: '“Hatice’yi sorun. Nereye gittiğini.”', to: 'b2y', set: 'supheli_hatice', guven: { hatice: -1 }, toast: 'Komiser hastanenin numarasını bir daha çevirdi.' },
        { t: '“Kimseyi yazmayın. Çaydanlığı ben unuttum belki.”', to: 'b2y', set: 'supheli_ocak', guven: { hatice: +1 }, toast: 'Komiser kalemini kapattı. “Belki” kelimesini yazmadı.' }] },

    // ---------- Yanmış yalı: şafaktan önce ----------
    b2y: { set: 'yali', bolum: 'Yalı · 04.30', mood: 'gece', on: ['itfaiyeci'], lines: [
      [N, 'Komiser saat dört buçukta gidiyor ve Amir Necmi sana bir el feneri uzatıyor.'],
      ['itfaiyeci', 'Beş dakika. Benimle. Bir şeye dokunmak yok. Görmek istersiniz diye. Herkes görmek ister. Sonra pişman olur.'],
      [N, 'Menteşeleri kapkara ön kapı açılmıyor; amir omzuyla itiyor, kapı ağır ağır açılıyor ve içeriden sıcak bir nefes çıkıyor.'],
      [N, 'Holde her yer su; ayakkabılarının içine giriyor. Kül suyun üstünde bir zar gibi duruyor ve her adımda yırtılıyor.'],
      [N, 'Gece canlı olan koku şimdi ölü: ıslak kömür, ıslak kâğıt, ıslak yün ve altında yine o keskin şey. Amir de duyuyor mu?'],
      ['itfaiyeci', 'Burnunuzu tutmayın. Koklayın. Unutmayın. Bilirkişi sorarsa söylersiniz.'],
      [N, 'Tavan yok; yukarıda üst katın kirişleri ve aralarından gökyüzü var. Bir yıldız görünüyor, sonra bir duman telesi onu kapatıyor.'],
      [N, 'Merdivenin yarısı duruyor, öbür yarısı holün ortasında bir yığın olmuş. Yığının üstünde babaannenin elinin değdiği korkuluk parçası kapkara ve ıslak.'],
      [N, 'Askıdaki çivilerde babaannenin halkasının plastik başlığı erimiş, damlayıp çivinin altında donmuş; Hatice’nin halkası ise yere düşmüş.'],
      [N, 'Kenan’ın anahtarı çivisinde, kararmış; kırmızı başlık erimiş, metale yapışmış ve K harfi artık yok.'],
      ['itfaiyeci', 'Bunu mu söylemiştiniz komisere?'],
      [N, 'Amir anahtarı bir kalemin ucuyla çividen alıp bir poşete koyuyor, poşetin ağzını katlayıp göğüs cebine sokuyor.'],
      ['itfaiyeci', 'Komiser istedi. Kimin anahtarı, kim asmış, ne zaman. Bunları ben bilmem. Onlar bilir. Belki.'],
      [N, 'Salonun ortasına düşmüş kırk sekiz mumlu avizenin çoğu kırık, birkaçı sağlam. Fenerin ışığı sağlam olanlarda kırılıp duvara küçük gökkuşakları atıyor; kimin için?'],
      [N, 'Bacakları yanan yemek masasının tablası yere çökmüş ve babaannenin sandalyesi minderi olmayan bir iskelet; kimse onun ağırlığını taşımıyor artık.'],
      [N, 'Mutfakta ocak da çaydanlık da yerinde, kapkara. Amir fenerini ocağın düğmelerine tutuyor ama düğmeler erimiş; hangisinin hangi konumda olduğu okunmuyor.'],
      ['itfaiyeci', 'Bilirkişi gelecek. Bakacak. Bazen okur. Bazen okuyamaz. Bu ev çok yanmış.'],
      [N, 'Mutfağın köşesindeki mahzen kapısı kapalı. Amir açınca merdivenden aşağı su sızdığını görüyorsunuz, ama aşağısı serin ve kuru; ateş oraya inmemiş.'],
      [N, 'Boynundaki pirinç anahtar göğsüne değiyor. Mahzen ayakta, sandık ayakta; bu evin en eski kapısı hiçbir şey olmamış gibi duruyor.', 'anahtar'],
      [N, 'Mahzenin dibindeki demir kapının kilidindeki çapanın üstünde kurum yok. Bir kere bakmıştın ona; bu gece de bakıyor musun?', 'demir_kapi'],
      [N, 'Merdiven olmadığı için yukarı çıkılmıyor ve babaannenin odası gökyüzünün altında kalmış. Feneri yukarı tutuyorsun; ışık kirişlere çarpıp geri dönüyor.'],
      [N, '“Yukarıda ne kaldı?” diyorsun ve amir başını iki yana sallıyor.'],
      ['itfaiyeci', 'Hiçbir şey. Kâğıt kalmaz. Kumaş kalmaz. Ahşap kalmaz. Demir kalır. Bir de bazen insanın aklında bir şey.'],
      [N, 'Kâğıt kalmaz, ama senin bahçede bir branda dolusu kâğıdın var; ateşten kalan tek kâğıtlar.', 'kurtar_gunluk'],
      [N, 'Kâğıt kalmaz, ama göğsünde bir kâğıt var; ateşten kalan tek kâğıt.', 'kurtar_tapu'],
      [N, 'Elini ceketinin üstüne bastırıyorsun ve kâğıdın köşesi göğsüne batıyor. Amir görüyor ama bir şey sormuyor.', 'kurtar_tapu'],
      [N, 'Amir feneri kapatınca hol kararıyor ve kirişlerin arasındaki gök biraz daha açık görünüyor.'],
      ['itfaiyeci', 'Çıkalım. Duvar konuşur bazen. Yıkılmadan önce.'],
      [N, 'Ön kapıya yürüyorsunuz ve eşikte duruyorsun. Arkana bakacak mısın?']],
      next: 'b3' },

    // ---------- Bahçe: şafak ----------
    b3: { set: 'bahce', bolum: 'Bahçe · Şafak', mood: 'safak', on: ['nevzat'], lines: [
      [N, 'Şafak. Boğaz’ın üstünde gök griden sarıya dönüyor ve karşı kıyıda Kandilli’nin pencereleri bir bir yanıyor.'],
      [N, 'İlk vapur geçiyor ve güvertedekiler başlarını çevirip yalıya bakıyor; biri telefonunu kaldırıp fotoğraf çekiyor ve vapur gidiyor.'],
      [N, 'Yan yalının hanımı bir tepside ince belli bardaklarla çay getiriyor; herkese bir, sana iki tane. Birini yanına, çimenin üstüne bırakıyor. Neden iki, kimin için?'],
      [N, 'Ev gün ışığında daha kötü: üst kat bir kafes, deniz cephesindeki pencereler kapkara oyuklar. Duvarlar ayakta; bir eve benziyor, içi olmayan bir eve.'],
      [N, 'Kapının üstündeki, yalının adının yazılı olduğu mermer levha ısıdan çatlamış ama harfler yerinde. Bir ad ve bir tarih var, ama kime ait olduğunu söylemiyor.'],
      [N, 'Martılar çatının kirişlerine konuyor; biri babaannenin penceresinin pervazına konup eğilerek içeri bakıyor ve uçup gidiyor.'],
      [N, 'Çimenin üstündeki brandanın altında babaannenin defterleri var. Bir köşesi açık ve rüzgâr kahverengi, kıvrık sayfa kenarlarını kaldırıyor.', 'kurtar_gunluk'],
      [N, 'Çimenin üstündeki brandanın altında dedenin portresi var; çerçevenin bir köşesi kırık ama yüz sağlam.', 'kurtar_portre'],
      [N, 'Bütün gece göğsünde taşıdığın tapu hâlâ ceketinin içinde ve kâğıt artık senin sıcaklığında.', 'kurtar_tapu'],
      [N, 'Çimenin üstündeki brandanın altında üç bacaklı bir piyano var. Bir komşu çocuğu brandanın kenarını kaldırıp bir tuşa basıyor; ses çıkmıyor.', 'kurtar_piyano'],
      [N, 'Komiser gece yokuşu inip uzun siyah arabanın camına vurmuş ve on dakika konuşmuşlardı. Döndüğünde bir şey söylemeden defterine bir plaka yazmıştı.', 'supheli_nevzat'],
      [N, 'Komiser Perihan’ın adını yazdıktan sonra telefonla kısa bir arama yapıp defterine bir satır ekledi. Omzunun üstünden okudun: “Anahtar: sabah teslim.”', 'supheli_perihan'],
      [N, 'İtfaiye gidiyor ama bir araç kalıyor; iki itfaiyeci, içeride bir yerde ateş hâlâ nefes alıyor olabilir diye duvarlara su tutuyor.'],
      [N, 'Gece boyunca yokuşun dibinde bekleyen araba şimdi kapının önünde ve Nevzat bahçe kapısında, paltosu tepeye kadar düğmeli, bastonuna iki eliyle yaslanmış, eve bakıyor.'],
      [N, 'Akşam arabasının camına eğilip “Babaannemin sandalyesine bir daha oturmayın” demiştin. Şimdi eşikte duruyor ve içeri adım atmıyor.', 'nevzata_kapi'],
      [N, 'Perihan’ın telefonundaki “N.A.” bu adam; Perihan’ın akşam “evet” dediği ses bu mu?', 'perihana_na'],
      [N, 'Elindeki ince belli bardaktaki çay soğumuş, içmemişsin. Hatice’ye bir mesaj yazıyorsun, “Ev ayakta. İçi yok,” ve gönderiyorsun. Tek tik, sonra iki; cevap yok.'],
      ['nevzat', 'Avize. Kırk sekiz mum. Düştü mü?'],
      [N, 'Düştü; gece üçte, salonun ortasına, sesi karşı kıyıya kadar gitti.'],
      ['nevzat', 'Piyano. Kırk iki yıl önce “hâlâ salonda mı” diye sordum. Şimdi bahçede. Üç bacak. Ben olsam ben de onu çıkarırdım.', 'kurtar_piyano'],
      ['nevzat', 'Cevdet. Yine yan bakıyor. Bari bu sabah düz baksaydı.', 'kurtar_portre'],
      ['nevzat', 'Ceketiniz şişkin. Kâğıt mı? Akıllıca. Ev yanar, kâğıt kalır. Ben de öyle yapardım.', 'kurtar_tapu'],
      ['nevzat', 'Brandanın altında defter var. Müzeyyen yazardı. Her gece. Mürekkebi bitmeden kalem değiştirmezdi.', 'kurtar_gunluk'],
      [N, 'Bunu nereden biliyor?', 'kurtar_gunluk'],
      ['nevzat', 'Gece burada bekledim. Söylemişlerdir. Saklamadım. Şoförüm uyudu. Ben uyumam.'],
      [N, 'Nevzat eve bir kez daha bakıyor: cumbaya, kırık camlara, merdivenin yerine. Gözü bir şey sayar gibi pencereden pencereye gidiyor; ne sayıyor?'],
      ['nevzat', 'Çocukken bu bahçeden içeri bakardım. Akşam lambalar yanınca. Pencere pencere. Hangisinde kim var, tahmin ederdim. Bu sabah hepsi boş. Tahmin edecek bir şey kalmadı.'],
      [N, 'Bastonunun gümüş başını avucunda bir tur, bir tur daha çevirerek bekliyor. Neyi?']],
      ipucu: 'Nevzat bu sabah bir soruya cevap verir, bir kapıdan çıkar ya da bir sessizliğe katlanır. Ondan ne alırsan, o da senden onu hatırlayacak.',
      choices: [
        { t: '“Gece burada kimi bekliyordunuz?”', to: 'b4', set: 'nevzat_bekleyis', toast: 'Nevzat bastonunun başını çevirmeyi bıraktı.' },
        { t: '“Bahçeden çıkın. Bu ev daha sizin değil.”', to: 'b4', set: 'nevzat_kovuldu', guven: { muzeyyen: +1 }, toast: 'Nevzat geri bir adım attı. Kapının dışına.' },
        { t: 'Bir şey deme. Yanına geç. Birlikte eve bak.', to: 'b4', set: 'nevzat_sessiz', guven: { selim: +1 }, toast: 'Nevzat da bir şey demedi. Uzun süre.' }] },

    b4: { set: 'bahce', mood: 'safak', on: ['nevzat'], lines: [
      ['nevzat', 'Bir telefonu.', 'nevzat_bekleyis'],
      [N, '“Kimin?” diyorsun.', 'nevzat_bekleyis'],
      ['nevzat', 'Gelmedi. Kırk iki yıl önce de bir gece bir haber beklemiştim. O gelmişti. Bu sefer gelmedi.', 'nevzat_bekleyis'],
      [N, 'Bastonunun ucuyla eşiğe, kapıyı çalar gibi iki kere vuruyor.', 'nevzat_bekleyis'],
      [N, 'Bir telefon. Kimin telefonu bir adamı bütün gece bir yokuşun dibinde bekletir?', 'nevzat_bekleyis'],
      [N, 'Nevzat kapının dışında, eşiğin öbür yanında duruyor ve bastonunun ucunu eşiğe değdirmiyor.', 'nevzat_kovuldu'],
      ['nevzat', '“Daha.” Güzel kelime. Büyükannenize söyleyin; “daha” dediniz. Sevinir.', 'nevzat_kovuldu'],
      [N, 'Paltosunun yakasını düzeltip bastonunu öbür eline alıyor ve senin bahçende değil, sokağın ortasında, kaldırımda bir dakika daha duruyor.', 'nevzat_kovuldu'],
      [N, 'Aranızda bir baston boyu, yan yana durup eve bakıyorsunuz. Bir duvar parçası içeri düşüyor ve ikiniz de kıpırdamıyorsunuz.', 'nevzat_sessiz'],
      ['nevzat', 'Bu evi yanarken görmek istemezdim. Buna kimse inanmaz. Siz de inanmayın. Ama yazın bir yere.', 'nevzat_sessiz'],
      [N, 'Selim bahçenin öbür ucunda, babasına bakmamak için başka bir şeye uzun uzun bakıyor.', 'senet_sende'],
      [N, 'Şoför arka kapıyı açıyor. Nevzat binmeden önce dönüyor ve gözü evde değil, sende.'],
      ['nevzat', 'Müzeyyen bugün uyanacak. Bana sorarsanız.'],
      [N, 'Kapı kapanıyor ve araba bu sefer yokuşun dibinde durmadan gidiyor. Uyanacağını nereden biliyor?'],
      [N, 'Yokuşun dibi boş; bütün gece orada duran arabanın yerinde asfaltta bir yağ lekesi ve izmaritler var. Kaç tane? Eğilip saymıyorsun.'],
      [N, 'Selim de, Yaşar da, Perihan da, komiser de bu gece bir şey söyledi; herkes bir şey gördü, ama kimse her şeyi görmedi.'],
      [N, 'Rüzgâr kaldırmasın diye brandanın kenarını düzeltip bir taşla bastırıyorsun. Kurtardığın tek şey bu; yarın nereye koyacaksın, bu evde artık bir yer yok.'],
      [N, 'Cebindeki telefon titriyor ve ekranda “Hastane” yazıyor. Açmadan önce bir şey yapman gerekiyor; ne?']],
      next: 'b5' },

    // ---------- İskele: şafak ----------
    b5: { set: 'iskele', bolum: 'İskele · 07.05', mood: 'safak', on: [], lines: [
      [N, 'Telefon susuyor. Bahçeyi geçip, hortumların suyunun denize akarak çimenden taşlara çizdiği kül yolundan iskeleye iniyorsun.'],
      [N, 'İskele boş; tahtalar ıslak, yeşil korkuluk isli. Babaannen her bahar bu korkuluğu boyatırdı; bu bahar boyatacak mı?'],
      [N, 'Yalının iskelesinde dört demir halka var; üçü kırk yıldır aynı, paslı. Dördüncüsünün etrafında bu gece bir halatın sürttüğü parlak, taze bir iz var.'],
      [N, 'Ters çevrilmiş eski sandalın altına eğiliyorsun ve kuru, yeni bırakılmış bir naylon poşet buluyorsun.'],
      [N, 'Poşetin içi boş, yalnızca bir koku var: benzin değil ama ona yakın bir şey, holde duyduğun koku. Poşeti olduğu yerde bırakıp fotoğrafını çekiyorsun.'],
      [N, 'İskelenin ucunda, iki tahtanın arasında kahverengi filtreli, ıslak bir izmarit var.'],
      [N, 'Kahverengi filtre; Sarıyer’deki kayalıkta, Kenan’ın atkısının yanında da bir tane vardı. Kenan sigara içmez.', 'atki_sende'],
      [N, 'Kahverengi filtre; Sarıyer’de, kayadaki halkanın dibinde de bir tane vardı ve komiser onu poşete koymuştu. Bunu da koyacak mı?', 'atki_polise'],
      [N, 'Kahverengi filtre; Hatice’ye “Kenan yaşıyor olabilir” diye yazdığın gece Sarıyer’deki kayalıkta da bir tane vardı.', 'haticeye_umut'],
      [N, 'Bu evde kimse sigara içmez; babaannen dumanından nefret eder ve dedenin pipolarını o öldükten sonra denize atmıştı. Bu iskelede kim sigara içti?'],
      [N, 'İzmariti almıyorsun; akıntı almasın diye bir dal parçasıyla tahtanın arasına biraz daha itiyorsun. Komiserin numarası telefonunda en üstte.'],
      [N, 'Su sakin. İskelenin altından gümüş bir kıpırtıyla bir balık sürüsü geçiyor, sonra hiçbir şey.'],
      [N, 'İskeleden yalıya bakıyorsun. Denizden bakınca ev hep büyük görünürdü; bu sabah küçük, kapağı açılmış bir kutu gibi.'],
      [N, 'Kenan sekiz yaşındayken bu iskelede seninle kim ucuna önce varacak diye yarışırdı. Hep o önce varır, sonra ayağıyla suya vura vura seni beklerdi.'],
      [N, 'Kenan’ın anahtarı bu gece eve döndü ama Kenan dönmedi. Ya döndüyse; ya bu iskeleden döndüyse, bu iskeleden gittiyse?'],
      [N, 'Ayağınla iskelenin ucundaki tahtaya Kenan’ın yaptığı gibi vuruyorsun. Su sıçramıyor, tahta tok bir ses çıkarıyor ve bekleyen kimse yok.'],
      [N, 'Ağabeyinin numarasını bir kere daha arıyorsun ve bu sefer kayıtlı ses bile yok; bir tık, sonra sessizlik.'],
      [N, 'Karşı kıyıdan gelen ilk güneş iskelenin ıslak tahtalarına vuruyor ve tahtalar buharlaşıyor; ayaklarının altından ince bir sis kalkıyor.'],
      [N, 'Telefon yine titriyor; hastane. Bu sefer açınca bir hemşire “Gelebilir misiniz?” diyor. Neden?']],
      next: 'h1' },

    // ---------- Hastane ----------
    h1: { set: 'hastane', bolum: 'Hastane · 08.10', mood: 'hastane', on: ['hatice', 'doktor?giris_cam'], lines: [
      [N, 'Telefonuna icra müdürlüğünden bir mesaj daha düşüyor: “İpotekli taşınmaza ilişkin tahliye tarihine 6 gün kalmıştır.” Yanmış bir ev tahliye edilir mi? Mesaj bunu sormuyor.'],
      [N, 'Sabah hastanenin koridorunda çay arabası, floresanın vızıltısı ve senin üstünden yayılan duman kokusu var; insanlar yanından geçerken bir adım açılıyor.'],
      [N, 'Bir çocuk annesinin eteğine sığınıp sana bakıyor; annesi onu öbür tarafa çeviriyor, çocuk yine dönüp bakıyor.'],
      [N, 'Taksiyle geldin. Şoför yolda haberlerde bir yalının yandığını duyunca radyoyu kapattı, aynadan yüzündeki isi gördü ve hiçbir şey sormadan parayı almadı.'],
      [N, 'Asansörün aynasında yüzünde is, kaşlarının ucu kavrulmuş, saçında kül olan tanıdık birini görüyorsun. Kim?'],
      [N, 'Danışmadaki kadın sana bakıp telefonu kapatıyor: “Karahanlı.” Soru değil; bu sabah haberlerde bir vapurun güvertesinden çekilmiş yalı fotoğrafı var.'],
      [N, 'Üç gece önce bu koridorda ilk kez sabahı bekledin; aynı sandalyeler, aynı çay arabası, aynı floresan. O gece dönebileceğin bir evin vardı.'],
      [N, 'Kucağında üç defter var, gerisi komşunun sundurmasında, branda altında. Kapakları kıvrık ve biri hâlâ ılık.', 'kurtar_gunluk'],
      [N, 'Cebinde çerçeveden kopan yaldızlı bir parça, avucunda telin kestiği çizgi var; portre ise komşunun sundurmasında.', 'kurtar_portre'],
      [N, 'Tapu göğsünde ve ceketin hâlâ ilikli.', 'kurtar_tapu'],
      [N, 'Cebinde piyanonun kırık bacağından kalan pirinç tekerlek var ve elin ona gidip geliyor.', 'kurtar_piyano'],
      [N, 'Dr. Aylin elinin sırtına bakıp soru sormadan “Cam” diyor. Dört dikiş; sen saymıyorsun, o sayıyor.', 'giris_cam'],
      [N, '07.02’de kayıtlı olmayan bir numaradan bir mesaj geliyor: “Beni polise yazdırmışsın. Ben ev yakmam evlat. Ev yanınca benim alacağım da yanar. B.”', 'supheli_bekir'],
      [N, 'Piyano, portre, gümüşler, yemek masası; senedin teminatı. Bekir’in parası bu gece bu evle birlikte yandı, ya da yanmadı. Yanan eşyanın borcu da yanar mı?', 'supheli_bekir'],
      [N, 'Perihan’dan 06.48’de bir mesaj: “Komiser anahtarımı aldı. Haklıydınız, almalıydı. 09.00 randevumuz geçerli. P.S.” P.S.; Perihan Sayar.', 'supheli_perihan'],
      [N, 'Selim’den bir mesaj: “Babam evde. Oturma odasında, paltosuyla oturuyor. Polise plaka sormuşlar. Kırk yıldır aynı plaka.”', 'supheli_nevzat'],
      [N, 'Hemşire bankosunda Nevzat’ın dünkü orkideleri hâlâ duruyor; biri sularını değiştirmiş ve çiçekleri açık. Hastanede bir tek onlar uyumuş gibi.'],
      [N, 'Telefonda hemşire “Gelebilir misiniz?” demiş ama nedenini söylememişti. Koridorda ne koşan var ne ağlayan; bu iyi mi?'],
      [N, 'Yoğun bakımın camının önünde Hatice ayakta duruyor; önlüğü yok, üstünde koyu renk bir palto var ve başında şal yok.'],
      [N, 'Ayakkabılarının burnunda kuru çamur var, oysa hastanenin önü asfalt.'],
      [N, 'Seni görünce gözü önce yüzüne, sonra ellerine, sonra kucağına gidiyor; ne taşıdığına ve neyi taşımadığına bakıyor.'],
      [N, 'Bir adım atıp duruyor, elini uzatıp yanağındaki isi çocukken yaptığı gibi başparmağıyla siliyor; bu sefer tükürüksüz, yalnızca başparmak.'],
      [N, 'Koridorun ucunda elinde defterle bir polis memuru oturuyor; Hatice’nin ifadesini almış. Hatice sana değil, camın öbür yanına bakıyor.', 'supheli_hatice'],
      [N, 'Memur kalkıp yanından geçerken kime olduğu belli olmayan bir sesle “Gerekirse yine gelirim” diyor. Hatice başını sallamıyor bile.', 'supheli_hatice'],
      ['hatice', 'Komiser aradı. Çaydanlığı sen unutmuşsun. Öyle mi söyledin?', 'supheli_ocak'],
      ['hatice', 'Çaydanlığı ben koydum. Dün sabah. Altını ben kapattım. Ben kapattığımı bilirim {kh}.', 'supheli_ocak'],
      [N, 'Kapattıysa kim açtı? Hatice bunu söylemiyor, sen de sormuyorsun.', 'supheli_ocak'],
      ['hatice', 'Ev?'],
      [N, '“Duvarlar ayakta” diyorsun.'],
      ['hatice', 'Hanımımın odası?'],
      [N, 'Başını iki yana sallıyorsun. Hatice camın öbür yanına, yataktaki küçük yüze dönüyor; elleri paltosunun ceplerinde.'],
      [N, 'Cebin ucundan bir anahtar halkası sarkıyor ve Hatice elini o cebe sokunca halka içeri kayboluyor.'],
      [N, 'Hatice’nin halkası gece yalının askısında asılıydı, sen gördün. Bu hangi halka?'],
      [N, 'Hatice’nin yüzü yorgun değil, çünkü Hatice hiç yorgun görünmez; ama gözlerinin altı mor ve dudağının kenarında dün olmayan bir çizgi var.'],
      [N, 'Elinin tersinde silmiş ama tam çıkaramadığı bir is lekesi var; seninkinde de var. Senin elininki ateşten; onunki?'],
      [N, 'Komiserin sesi kafanda: 22.30, 00.40. Yanındasın, bir adım ötede. Ne yapacaksın?']],
      ipucu: 'Hatice’ye bu sabah ne sorarsan, ona kendisi hakkında ne düşündüğünü de söylemiş olursun. Cevabı eksik gelecek; bütünü başka bir ağızdan duyacaksın.',
      choices: [
        { t: '“Gece hastaneden çıkmışsın. Nereye gittin?”', to: 'h2', set: 'hatice_soruldu', guven: { hatice: -1 }, toast: 'Hatice gözünü camdan ayırmadı.' },
        { t: 'Sorma. Elini tut.', to: 'h2', set: 'hatice_tutuldu', guven: { hatice: +1 }, toast: 'Hatice’nin eli soğuktu. Çekmedi.' },
        { t: 'Kurtardığını göster: “Bunu çıkarabildim. Gerisi gitti.”', to: 'h2', set: 'hatice_gosterildi', guven: { muzeyyen: +1 }, toast: 'Hatice baktı. Uzun uzun.' }] },

    h2: { set: 'hastane', mood: 'hastane', on: ['hatice'], lines: [
      ['hatice', 'Bir şey almaya gittim.', 'hatice_soruldu'],
      [N, '“Ne?”', 'hatice_soruldu'],
      ['hatice', 'Bulamadım. Benden önce biri gelmişti.', 'hatice_soruldu'],
      [N, '“Kim?”', 'hatice_soruldu'],
      ['hatice', 'Hanımım uyanınca ona sor. Ben söylemem. Kırk yıl söylemedim. Bir sabah daha söylemem.', 'hatice_soruldu'],
      [N, 'Benden önce biri gelmişti. Kamera 23.04’te bir kadın gösterdi; Hatice o kadın mı, ondan sonra gelen mi, ya da hiç gelmedi mi? Sormuyorsun, soramıyorsun.', 'hatice_soruldu'],
      [N, 'Hatice elini çekmiyor; parmakları soğuk. Camın öbür yanında monitör aynı ritimle öterken bir süre öyle duruyorsunuz.', 'hatice_tutuldu'],
      ['hatice', 'Sormadın.', 'hatice_tutuldu'],
      [N, 'Sormuyorsun.', 'hatice_tutuldu'],
      ['hatice', 'Sorsaydın söylerdim belki. Sormadın. Bu daha zor {kh}.', 'hatice_tutuldu'],
      [N, 'Eli elinin içinde yavaş yavaş ısınıyor ve bırakmıyor. Kırk yılda ilk kez senin elini o değil, onunkini sen tutuyorsun.', 'hatice_tutuldu'],
      [N, 'Hatice defterlerden birini alıp sırtındaki yıla bakıyor, geri koyup bir başkasını alıyor; bir yılı arıyor gibi. Bulamıyor mu, bulmak mı istemiyor?', 'hatice_gosterildi'],
      [N, 'Hatice avucundaki yaldız parçasına bakıp “Babamın...” diyor ve cümleyi bitirmiyor. Hangi babasının?', 'hatice_gosterildi'],
      [N, 'Hatice tapuya bakıyor ama açmıyor, malik hanesinde kimin yazdığını biliyor. “Babam bu kâğıt için yirmi yıl yürüdü” diyor; Kumkapı’ya, her ayın birinde.', 'hatice_gosterildi'],
      [N, 'Hatice pirinç tekerleği avucunda çeviriyor: “Hanımım her pazar çalardı. Kimse dinlemezdi. Ben dinlerdim. Mutfaktan.”', 'hatice_gosterildi'],
      [N, 'Camın öbür yanında babaannenin çarşafın üstündeki elinin parmakları bir kere kıpırdıyor. Hatice de görüyor ve ikiniz de bir şey demiyorsunuz.'],
      [N, 'Bir hemşire içeri girip serumu değiştiriyor, babaannenin yüzüne eğilip gülümseyerek bir şey söylüyor ve çıkarken kapıyı arkasından kapatmıyor.'],
      [N, 'Yoğun bakımın kapısı açılıyor. Dr. Aylin maskesini indiriyor ve yüzünden yine hiçbir şey okunmuyor.'],
      [N, 'Önce sana, yüzündeki ise ve ellerine, sonra Hatice’ye bakıyor. Hatice’nin ayakkabılarına mı baktı? Bir saniye, belki daha az.'],
      [N, 'Üç gün önce de bu kapı böyle açılmış ve ilk kelime “Maalesef” olmuştu. Bu sefer ilk kelime ne olacak?'],
      ['doktor', 'Sakinleştiriciyi sabah kestik. Gözlerini kırpıyor. Elimi sıktı. Bir isim söyledi.'],
      [N, '“Hangi ismi?” diyorsun. Doktor ikinize bakıyor ve cevap vermiyor.'],
      [N, 'Hatice paltosunu çıkarıp katlıyor, kolunun üstüne alıp saçını düzeltiyor; bir hanımın odasına girecek bir kalfanın kırk yıllık hazırlığı.'],
      ['doktor', 'Konuşmak istiyor. Bunu açık söyleyeyim: ilk sözleri karışık olabilir. Saati, yeri karıştırabilir. Eskiyi yeni sanabilir. Düzeltmeyin. Dinleyin.'],
      [N, 'Eskiyi yeni sanabilir. Hatice başını önüne eğip elini kolundaki paltonun cebine sokuyor ve cepte bir yumruk oluşuyor.'],
      ['doktor', 'Yanına bir kişi alabilirim. Şimdilik bir kişi. Yorulmasın.'],
      [N, 'Yanına bir kişi gelebilir; ambulanstaki görevli de böyle demişti. O gece ambulansa sen binmiş ve “Masayı ben kurdurdum” cümlesini sen duymuştun.', 'duydu_sen'],
      [N, 'Yanına bir kişi gelebilir; ambulanstaki görevli de böyle demişti. O gece Hatice binmişti ve yolda ne duyduğunu bugüne kadar söylemedi.', 'duydu_hatice'],
      [N, 'Yanına bir kişi gelebilir; ambulanstaki görevli de böyle demişti. O gece Kenan binmiş ve çok hızlı bir şekilde “Bir şey demedi” demişti.', 'duydu_kenan'],
      [N, 'Koridorun sonundaki pencereden giren güneş karolara uzun bir dikdörtgen çiziyor; Hatice’nin ayakları o dikdörtgenin içinde, seninkiler dışında.'],
      [N, 'Hatice bir adım atıp duruyor ve bu sabah ilk kez sana bakıyor. Kim girecek?']],
      ipucu: 'Babaannen gözünü açtığında ilk kimi göreceği, ilk kime konuşacağını belirler. Söyleyeceği şey değişmez. Kimin önünde söyleyeceği değişir.',
      choices: [
        { t: '“Ben gireyim.”', to: 'son', set: 'ilk_sen', guven: { muzeyyen: +1 }, toast: 'Hatice kapının eşiğinde kaldı.' },
        { t: '“Hatice girsin. Kırk yıldır ilk o görüyor.”', to: 'son', set: 'ilk_hatice', guven: { hatice: +1 }, toast: 'Hatice paltosunu çıkardı. Sandalyeye bıraktı.' },
        { t: '“İkimiz. Bu sefer ikimiz.”', to: 'son', set: 'ilk_birlikte', toast: 'Dr. Aylin bir şey diyecekti. Kapıyı tuttu.' }] },

    // ---------- Son ----------
    son: { set: 'hastane', bolum: 'Yoğun bakım · 08.40', mood: 'safak', on: ['muzeyyen', 'hatice'], son: true, lines: [
      [N, 'Odada monitörün sesi, yarı açık perdeler ve Boğaz yerine sabah güneşinin vurduğu karşı binanın duvarı var.'],
      [N, 'Dezenfektan kokusunu duman kokusu bastırıyor; kapıdan girer girmez odaya sizin geceniz giriyor.'],
      [N, 'İçeri sen giriyorsun ve kapı arkanda kapanmıyor. Hatice eşikte, bir adım geride, ama bir adım içeride değil.', 'ilk_sen'],
      [N, 'Yatağın yanındaki sandalyeye oturmadan ayakta duruyorsun; babaannenin yanında o söylemeden oturulmaz ve henüz söylemedi.', 'ilk_sen'],
      [N, 'Hatice giriyor, sen kapıdasın ve doktor kapıyı kapatmıyor. Hatice yatağın ayak ucunda durup kırk yıllık bir hareketle babaannenin ayaklarının çarşafını düzeltiyor.', 'ilk_hatice'],
      [N, 'Doktorla birlikte eşikte bir dakika bekliyorsun. Sonra doktor bir şey demeden başıyla içeriyi gösteriyor ve yatağın öbür yanına geçiyorsun.', 'ilk_hatice'],
      [N, 'İkiniz giriyorsunuz ve doktor bir şey demiyor; Hatice yatağın bir yanında, sen öbür yanındasın.', 'ilk_birlikte'],
      [N, 'Doktor kapıyı arkanızdan kapatıp kollarını kavuşturarak camın öbür yanında duruyor. Kuralı sizin için çiğnedi; neden?', 'ilk_birlikte'],
      [N, 'Babaannenin yüzü yastıkta küçücük; topuzu çözülmüş ve beyaz saçları yastığa dökülmüş. Onu hiç böyle görmemiştin.'],
      [N, 'Komodinde bir bardak su ve bir pipet var. Alyansı yok, o torbada, Hatice’de; bileğinde adı ve doğum yılı yazan beyaz bir hastane bileziği var. Kırk iki yıl önce o gece kaç yaşındaydı?'],
      [N, 'Okul sabahları yakanı düzelten kadının kirpikleri beyazmış; onları da hiç fark etmemiştin.'],
      [N, 'Burun kanatları kıpırdıyor: duman kokusu, senin ve Hatice’nin üstündeki. İkinizden aynı koku geliyor.'],
      [N, 'Hemşirenin dediği gibi göz kapakları kıpırdıyor ve bu sefer kıpırdamaya devam ediyor.'],
      [N, 'Monitörün çizgisi bir tepe, bir tepe daha yapıyor. Hatice nefesini tutuyor, sen de; kimse bırakmıyor.'],
      [N, 'Dışarıdan tekerleği gıcırdayan bir sedye geçiyor ve babaannenin kaşları bir kere çatılıyor; hep yağlanmamış tekerleklere kızardı.'],
      [N, 'Hatice kıpırdamıyor ve paltosu kolundan kayıp yere düşüyor. Cebinden bir anahtar halkasının sesi geliyor ama kimse eğilmiyor.'],
      [N, 'Parmakları çarşafın üstünde bir şey arıyor; bir kalem mi, bir el mi?'],
      [N, 'Kucağındaki defterlerden biri komodine kuru bir sesle değiyor ve babaannenin parmakları duruyor.', 'kurtar_gunluk'],
      [N, 'Avucundaki yaldız parçası çarşafa değiyor; babaannenin parmakları onun kenarını bulup duruyor.', 'kurtar_portre'],
      [N, 'Eğilince göğsündeki tapu hışırdıyor ve babaannenin parmakları duruyor.', 'kurtar_tapu'],
      [N, 'Cebindeki pirinç tekerlek yatağın demirine çarpıp ince bir ses çıkarıyor ve babaannenin parmakları duruyor.', 'kurtar_piyano'],
      [N, 'Gözlerini açıyor; önce tavana, sonra sana, sonra Hatice’ye, sonra yine sana bakıyor. Kimseyi aramıyor; ikinizi de buluyor.'],
      [N, 'Dudakları kuru. Suya uzanıyorsun ama babaannen başını hafifçe çeviriyor; su istemiyor.'],
      [N, 'Elini yarıya kadar kaldırıp seninkini buluyor; kemikli, sıcak parmaklar. Gözü Hatice’de ve Hatice bir adım yaklaşıyor.'],
      [N, 'Monitör bir kere hızlanıyor, sonra eski ritmine dönüyor.'],
      [N, 'Önce yerdeki paltoya, sonra senin ellerine, kurumuş kana, ise, sonra Hatice’nin ellerine bakıyor. Gözleri bir şey sayıyor; ne sayıyor?'],
      [N, 'Bir kere, iki kere yutkunuyor ama ses gelmiyor. Sonra geliyor; kısık, kırk iki yıl kullanılmamış bir ses gibi.'],
      ['muzeyyen', 'Size bir şey itiraf edeceğim.']],
      gelecek: 'Gelecek bölümde: Kırk Yıllık İtiraf. 1984’ü ve ondan sonraki kırk iki yılı bu kez babaannenin gözünden oynayacaksın.' }
  }
};
