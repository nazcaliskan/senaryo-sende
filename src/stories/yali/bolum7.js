import { N } from '../_ortak.js';

// Yalıdaki Sır · 1. Sezon · Bölüm 7: "Yangın"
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
    a1: { set: 'iskele', bolum: 'Bölüm 7 · Yangın', mood: 'gece', on: [], lines: [
      [N, 'Gece yarısı, yalının çatısından ince, beyaz bir duman yükseliyor.'],
      [N, 'Beyaz. Sonra gri. Sonra çatının kenarında bir şey parlıyor. Bir pencere. Üst katta, deniz tarafında. Babaannenin penceresi.'],
      [N, 'Lamba değil bu. Kimse lamba yakmadı. Lamba bu kadar kıpırdamaz.'],
      [N, 'Bir pencere daha. Yanındaki. Hatice’nin odası. Önce perde aydınlanıyor, sonra perde yok.'],
      [N, 'Kıyıdan bir köpek havlıyor. Sonra bir ışık yanıyor. Bir komşu. Bir ışık daha. Yeniköy uyanıyor. Senin evinin ışığıyla.'],
      [N, 'Suyun üstünde ses uzağa gider. Bir camın patlayışı geliyor. Tek, kuru. Bir saniye sonra bir tane daha.'],
      [N, 'Rüzgâr hâlâ güneyden. Dumanı sana doğru eğiyor. Ağzında kül tadı var. Daha hiçbir şeye dokunmadın.'],
      [N, 'Telefonun avucunda. Ekran kararmış. Parmağın hâlâ üstünde. Ekranı uyandırıyorsun: 00.01.'],
      [N, 'Tarih değişmiş. Yeni bir gün. Bu günün ilk dakikası. İlk dakikasında evin yanıyor.'],
      [N, 'Ev boş. Babaannen hastanede, yoğun bakımda, uyutuluyor. Hatice onun başında. Kenan yok. Kapılar kilitli. Öyle bırakıldı. Öyle mi bırakıldı?'],
      [N, 'Ceketinin iç cebinde senedin aslı. Kırk iki yıllık kâğıt göğsüne yapışmış. Ateşe onunla mı gideceksin?', 'senet_sende'],
      [N, 'Montunun içinde Kenan’ın atkısı. Islak. Soğuk. Elin kendiliğinden ona gidiyor.', 'atki_sende'],
      [N, 'Mont astarında Kenan’ın fotoğrafları. Perihan, otel lobisi, sırtı boş klasör. Kâğıt hışırdıyor.', 'foto_sakli'],
      [N, 'Üç gece önce bu evde bir sofra kuruldu. Babaannen başta oturdu. Bir zarf açıldı. O gece mahzende Kenan bir mumu kâğıtlara yaklaştırmıştı. Küçük bir ateş.'],
      [N, 'Şimdi büyüğü. Avucuna sığmayan.'],
      [N, 'Altı gün. Tahliyeye altı gün kaldı. Evin altı günü var mı?']],
      route: [['senet_sende', 'a1s'], ['senet_selimde', 'a1s'], ['senet_kasada', 'a1s'], ['', 'a1k']] },

    a1s: { set: 'iskele', bolum: 'Tarabya · İskele · 00.01', mood: 'gece', on: ['selim'], lines: [
      [N, 'Selim de görüyor. Kurutma kâğıdı hâlâ elinde. Cebine koymayı unutuyor.'],
      ['selim', 'Yeniköy. Sizin ev mi o?'],
      [N, 'Cevap vermiyorsun. Selim iskelenin eksik tahtalarının üstünden geri yürüyor. Bu sefer bakmadan. Bir yerde ayağı boşluğa giriyor. Çekip çıkarıyor. Durmuyor.'],
      [N, 'Elin hâlâ onun elinde. Bırakmıyor. Seni gazinonun basamaklarına doğru çekiyor.', 'selim_yakin'],
      [N, 'Gömleğinin altında senedin aslı. Basamakları çıkarken bir elini göğsüne bastırıyor.', 'senet_selimde'],
      [N, 'Senet gazinonun kasasında kaldı. Selim üst kattaki karanlık pencereye bir kere bakıyor. Sonra yokuşa.', 'senet_kasada'],
      [N, 'Yukarıda araba. Anahtarı kontakta. Selim kapıyı açarken öbür eliyle telefonunu çıkarıyor.'],
      ['selim', 'Sahil yolundan beş dakika. Sen ara. Ben sürüyorum. Kimi arıyorsun?']],
      next: 'a1c' },

    a1k: { set: 'iskele', bolum: 'Boğaz · Yeniköy açığı · 00.01', mood: 'gece', on: ['balikci'], lines: [
      [N, 'Yaşar da görüyor. Dümene asılıyor. Motor bir öksürüyor, sonra bağırıyor.'],
      ['balikci', 'Sizin ev mi o?'],
      [N, 'Başını sallıyorsun. Ağzını açınca duman giriyor.'],
      [N, 'Tekne burnunu kıyıya çeviriyor. Yalının iskelesi önünüzde büyüyor. Halatlar. Eski sandal. Babaannenin her bahar boyattığı yeşil korkuluk.'],
      [N, 'Kenan’ın atkısı Sarıyer’de bir kayada kaldı. Kenan’ın evi şimdi yanıyor. Hangisine geç kaldın?', 'atki_polise'],
      [N, 'Hatice’nin son mesajı ekranda: “Biliyordum.” Yirmi dakika önce. Ondan sonra bir şey yazmadı.', 'haticeye_umut'],
      [N, 'Komiserin numarası son arananlarda, en üstte. Barınaktan yarım saat önce ayrıldı.', 'komisere_tekne'],
      ['balikci', 'İskeleye bindiririm. Sen atla. Ben bağlarım. Kimi arayacaksan şimdi ara.']],
      next: 'a1c' },

    a1c: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Rehber açık. İsimler parmağının altında kayıyor.'],
      [N, 'Parmakların islenmemiş daha. Yine de ekran kayıyor. Bir isim üstünden geçiyorsun, geri dönüyorsun.'],
      [N, '112. Üç rakam. Yalının adresini ezbere biliyorsun. Hiç kimseye söylemek zorunda kalmadın.'],
      [N, 'Hatice. Babaannenin başında. Telefonunu hiç sessize almaz. Bir hastane koridorunda yanan bir evin haberi nasıl verilir?'],
      [N, 'Perihan. Çantasında bu evin anahtarı. Akşam kapıda “Kilitleyeyim mi?” demişti. Cevap vermedin.'],
      [N, 'Kenan. Hızlı aramada ilk sıra. Kapalı. Biliyorsun. Parmağın yine de oraya kayıyor.'],
      [N, 'Selim. Babası. Bekir. Bu gece hepsinin numarası telefonunda. Hiçbirinin evin içinde işi yok. Değil mi?'],
      [N, 'Bir arama. Sonra telefonu cebine koyup koşacaksın. Önce kimi?']],
      ipucu: 'Gece yarısı kimin telefonu açtığı, o kişinin bu saatte nerede olduğunu sana söyler. Eve vardığında kimin seni karşılayacağı da buna bağlı.',
      choices: [
        { t: '112’yi ara. Adresi tek nefeste söyle.', to: 'a2', set: 'ara_itfaiye', toast: 'Santraldeki kadın adresi iki kere tekrar etti. “Ekip çıktı.”' },
        { t: 'Hatice’yi ara. Babaannemin başındaysa bilmeli.', to: 'a2', set: 'ara_hatice', toast: 'Telefon çaldı. Çaldı. Açılmadı.' },
        { t: 'Perihan’ı ara. Anahtar onda.', to: 'a2', set: 'ara_perihan', toast: 'İlk çalışta açtı. Arkada bir motor sesi vardı.' }] },

    a2: { set: 'iskele', route: [['senet_sende', 'a2s'], ['senet_selimde', 'a2s'], ['senet_kasada', 'a2s'], ['', 'a2k']] },

    a2s: { set: 'bahce', bolum: 'Yeniköy · Yalının bahçe kapısı · 00.07', mood: 'yangin', on: ['selim'], lines: [
      [N, 'Selim’in arabası sahil yolunda. Kırmızı ışıkta durmuyor. Tarabya’nın koyu. Kalender. Yeniköy.'],
      [N, 'Selim hiç konuşmuyor. Vitesi değiştirirken eli bir kere dizine çarpıyor. Özür dilemiyor. Elini de çekmiyor.'],
      [N, 'Yokuşun başında araba duruyor. Daha aşağı inemiyor. Komşular sokağa dökülmüş. Pijamalı bir adam elinde bahçe hortumu. Hortum hiçbir yere yetişmiyor.'],
      [N, 'Selim motoru kapatmadan iniyor. Kapısı açık kalıyor.'],
      ['selim', 'Ben komşuları uyandırayım. Köşede yangın musluğu olacak. Sen içeri girme. Duydun mu? Girme.'],
      [N, 'Bahçe kapısına koşuyorsun. Duyduğunu söylemedin.']],
      next: 'a2c' },

    a2k: { set: 'iskele', bolum: 'Yeniköy · Yalının iskelesi · 00.07', mood: 'yangin', on: ['balikci'], lines: [
      [N, 'Tekne iskeleye yanaşırken burnu tahtaya çarpıyor. Yaşar küfretmiyor. Halatı babasının halkasına atar gibi atıyor.'],
      [N, 'Atlıyorsun. Tahtalar ıslak. Yeşil korkuluk elinin altında ılık. Ilık mı?'],
      [N, 'Yukarıda yalının deniz cephesi. Üst kattaki iki pencere turuncu. Kıpırdayan, canlı bir turuncu.'],
      ['balikci', 'Teknede küçük bir tüp var. İşe yaramaz ama getiririm. Motordan su çeken bir hortumum da var. Yirmi metre.'],
      [N, 'Yaşar hortumu çözüyor. Sen iskeleden bahçeye çıkan basamaklardasın. Sekiz yaşında bu iskeleden düşmüştün. Kenan peşinden atlamıştı. Bu gece kim atlayacak?']],
      next: 'a2c' },

    // ---------- Bahçe: kapı ----------
    a2c: { set: 'bahce', mood: 'yangin', on: [], lines: [
      [N, 'Bahçe. Çimenin üstüne kül yağıyor. Kar gibi değil. Kar sessiz düşer. Bu çıtırdayarak düşüyor.'],
      [N, 'Ortanca çalıları. Bahçıvan kulübesi. Rıfat’ın diktiği manolya. Hepsi turuncu bir ışığın içinde. Gölgeleri senden kaçıyor, denize doğru uzuyor.'],
      [N, 'Kulübenin kapısı açık. Rüzgârda bir açılıp bir kapanıyor. Akşam kapalı mıydı? Kulübeye en son kim girdi?'],
      [N, 'Rıfat’ın notu o kulübede bulunmuştu: “Kapı sıkışıyor. İtme, kaldır.” Kuzguncuk’taki kapı için yazılmıştı. Bu gece kulübenin kapısını kim kaldırdı?'],
      [N, 'Deniz tarafındaki cumbanın camı patlıyor. Cam kırıkları çimenin üstüne yağmur gibi iniyor. Bir parça ayağının dibinde. İçinde ateş.'],
      [N, 'Üst kat yanıyor. Babaannenin odası. Yanındaki oda, Hatice’nin odası. Merdiven sahanlığındaki vitray kızarmış; renkleri arkasındaki ateşten geliyor.'],
      [N, 'Alt kat henüz karanlık. Ön kapı. Salonun bahçeye bakan cam kapıları. Mutfağın arka kapısı. Duman merdivenden aşağı iniyor mu? Buradan göremiyorsun.'],
      [N, 'Santral “dokuz dakika” dedi. Dokuz dakika. Bir dakikası geçti bile. Saydın mı?', 'ara_itfaiye'],
      [N, 'Santraldeki kadın “İçeride kimse var mı?” diye sordu. “Bilmiyorum” dedin. Kadın bunu da yazdı. Bilmiyorum. Bir yangın kaydına geçen ilk kelime.', 'ara_itfaiye'],
      [N, 'Hatice’nin telefonu sonuna kadar çaldı. Açılmadı. Şimdi bir mesaj düşüyor, 00.05: “Hanımım uyuyor. Sesli konuşamam. Ne oldu?” Cevap yazmıyorsun. Parmakların titremiyor. Yazmıyorsun.', 'ara_hatice'],
      [N, 'Perihan ilk çalışta açtı. Sesinde uyku yoktu. Arkada bir motor, bir sinyal tıkırtısı. Sen bir şey demeden “Neredesiniz?” diye sordu. “Yalı yanıyor” dedin. Bir saniye sustu. “Geliyorum.” Nereden geliyor?', 'ara_perihan'],
      [N, 'Uzakta bir siren. Kim aradı? Sen aramadın.', '!ara_itfaiye'],
      [N, 'Cebinde ön kapının anahtarı. Kilit iki tur döner. Babaannen başka türlü kilitlemez. Hatice de. Sen de.'],
      [N, 'Mutfağın arka kapısı yokuş tarafında. Nevzat’ın simit sepetiyle girdiği kapı. Hatice o kapıyı hiç kilitlemez. “Hırsız ön kapıdan girer” der.'],
      [N, 'Salonun cam kapıları bahçeye açılıyor. Bir saksı. Bir dirsek. Cam her zaman en kısa yol.'],
      [N, 'Yokuştan sesler. Komşular. Biri “Kimse var mı içeride?” diye bağırıyor. Kimse cevap vermiyor. Sen de vermiyorsun.'],
      [N, 'Ceplerini yokluyorsun. Anahtar. Telefon. Bir de akşamdan kalma bir şeker kâğıdı. Babaannenin komodinindeki kavanozdan.'],
      [N, 'Sıcak yüzüne vuruyor. Kirpiklerin kuruyor. Hangi kapı?']],
      ipucu: 'Hangi kapıdan girdiğin, bu gece senden önce kimin hangi kapıdan girdiğini gösterebilir. Ama kapılardan birinin bir bedeli var.',
      choices: [
        { t: 'Ön kapı. Anahtarı kilide sok.', to: 'a3', set: 'giris_on', toast: 'Anahtar döndü. Bir tur. Yalnızca bir tur.' },
        { t: 'Mutfağın arka kapısı. Yokuş tarafına koş.', to: 'a3', set: 'giris_mutfak', toast: 'Kapı itince açıldı. Kilitli değildi.' },
        { t: 'Salonun cam kapısı. Saksıyı kaldır, camı kır.', to: 'a3', set: 'giris_cam', toast: 'Cam içeri dağıldı. Elinin sırtında ince, sıcak bir çizgi.' }] },

    // ---------- Yanan yalı ----------
    a3: { set: 'yali', bolum: 'Yalı · 00.09', mood: 'yangin', on: [], lines: [
      [N, 'Anahtar bir tur dönüyor. Kilit açılıyor. Bir tur. Bu evde kimse kapıyı bir tur kilitlemez. Akşam kapıyı kim kilitledi?', 'giris_on'],
      [N, 'Kilidin çevresinde, pirinçte, taze bir çizik. Parlak. Bir anahtar karanlıkta deliğini aramış gibi.', 'giris_on'],
      [N, 'Perihan’ın anahtarı. Kenan’ın anahtarı. Babaanneninki. Hatice’ninki. Seninki. Bu kilide kaç anahtar uyar?', 'giris_on'],
      [N, 'Arka kapı aralık. Dili sağlam. Kasası sağlam. Zorlanmamış. Biri açmış ve kapatmamış.', 'giris_mutfak'],
      [N, 'Mutfak döşemesinde ıslak izler. Bahçeden hole doğru. Çimen ıslak. Senin ayakkabın daha kuru. Kimin izi?', 'giris_mutfak'],
      [N, 'İzler küçük mü büyük mü? Eğiliyorsun. Duman göstermiyor. Bir iz kapının eşiğinde bitiyor, bir başkası holün halısında kayboluyor.', 'giris_mutfak'],
      [N, 'Kolu içeriden çeviriyorsun. Elinin sırtından bir damla kan parkeye düşüyor. Halıya değil, parkeye. Neden buna dikkat ediyorsun?', 'giris_cam'],
      [N, 'Kırık camdan hava giriyor. Merdivendeki duman bir an duruyor, sonra sana doğru dönüyor. Ateş havayı sever. Kim söylemişti bunu?', 'giris_cam'],
      [N, 'Hol. Duman tavanda. Kalın, gri, ağır. Ters asılmış bir halı gibi. Eğiliyorsun. Gözlerin yanıyor.'],
      [N, 'Koku. Cila. Kâğıt. Yün. Bir de altında başka bir şey. Keskin. Benzin değil. Ona yakın bir şey. Burnunu buruşturuyorsun. Kayboluyor.'],
      [N, 'Sıcak tavandan aşağı bastırıyor. Ensende bir el gibi. Yürüdükçe eğiliyorsun. Dizlerinin üstüne iniyorsun.'],
      [N, 'Kenan’ın atkısını montundan çıkarıp ağzına bağlıyorsun. Islak yün. Babaannenin ördüğü. Nefesin onun içinden geçiyor.', 'atki_sende'],
      [N, 'Gömleğinin yakasını ağzına çekiyorsun. Kumaş nefesini tutmuyor. Dumanı da tutmuyor.', '!atki_sende'],
      [N, 'Halı ayaklarının altında sıcak. Babaannenin Hereke’si. Çocukken üstünde emeklediğin halı. Desenini ezbere bilirsin. Şimdi desen görünmüyor.'],
      [N, 'Bir yerde bir saat tıkırdıyor. Duvar saati. Holün köşesinde. Yediyi yirmi geçe tespiti imzalarken o saate bakmıştın. Hâlâ çalışıyor. Bunu kim kurmuştu?'],
      [N, 'Merdivenin başından turuncu bir ışık iniyor. Basamaklar ışığın içinde. Yukarıda bir şey çatırdıyor, kırılıyor, düşüyor.'],
      [N, 'Holdeki askı. Babaannenin şemsiyesi. Bir yağmurluk. Anahtar çivileri. Babaannenin halkası. Hatice’nin halkası.'],
      [N, 'Kenan’ın yedek anahtarının çivisi. Akşam boştu. Herkes boş olduğunu biliyor.'],
      [N, 'Şimdi bir anahtar asılı. Kenan’ın anahtarı. Kırmızı plastik başlığı, üstünde ağabeyinin tırnağıyla kazıdığı K harfi.'],
      [N, 'Uzanıyorsun. Metal sıcak değil. Soğuk. Biri onu buraya ateşten önce asmış. Ne zaman? Kim?'],
      [N, 'Portre karşı duvarda. Dedenin bıyıklı yüzü dumanın içinden sana bakıyor. İlk kez düz bakıyor gibi. Çerçevenin yaldızı ısıdan kabarmaya başlamış.'],
      [N, 'Altında konsol. Konsolun üstünde gümüş tepsi. Tepside babaannenin mektup açacağı. Her sabah postayı o açacakla açardı. Son bir haftadır posta açılmadı.'],
      [N, 'Salonun kapısı açık. İçeride piyano karanlık bir ada.'],
      [N, 'Yemek masası. Üç gece önce sofra burada kurulmuştu. Babaannenin sandalyesi başta. Akşam Nevzat oturmuştu. Sandalyenin minderi hâlâ çökük mü? Göremiyorsun.'],
      [N, 'Avize tavanda sallanıyor. Kırk sekiz mum. Rüzgâr yok. Sıcak sallıyor onu.'],
      [N, 'Yukarıdan bir ses. Ateşin sesi değil. Ahşabın ahşaba çarpışı. Bir kapı. Ya da bir pencere kanadı.'],
      [N, 'Bir kere. Sonra yalnızca ateş.'],
      [N, 'Dinliyorsun. Ayak sesi yok. Merdivenin gıcırtısı yok. Yalnızca ateşin ağzı. Bir de kendi nefesin, atkının ya da yakanın içinden, hızlı.'],
      [N, 'Çocukken bu holde saklambaç oynardınız. Kenan hep askının arkasına saklanırdı. Paltoların arasına. Ayakları görünürdü. Şimdi askının altında kimse yok. Ayak yok.'],
      [N, 'Ev boş olmalıydı. Boş mu?']],
      ipucu: 'İlk nereye baktığın, yangının nasıl başladığına dair ne göreceğini değiştirir. Hiçbiri sana cevap vermez; her biri başka birinden şüphelenmeni kolaylaştırır.',
      choices: [
        { t: 'Merdivene koş. Yukarıda kim var?', to: 'a4', set: 'yukari_cikti', toast: 'Yarı yolda sıcak seni durdurdu. Yine de baktın.' },
        { t: 'Mutfağa koş. Ocak.', to: 'a4', set: 'mutfak_bakti', toast: 'Mutfağın kapısını omzunla ittin.' },
        { t: 'Olduğun yerden bağır: “Kim var orada?”', to: 'a4', set: 'seslendi', toast: 'Sesin dumanın içinde boğuldu. Bir şey cevap verdi mi?' }] },

    a4: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Merdivenin yarısına kadar çıkabiliyorsun. Sıcak bir duvar gibi önünde. Babaannenin odasının kapısı ardına kadar açık. Babaannen o kapıyı hiç açık bırakmazdı.', 'yukari_cikti'],
      [N, 'İçeride, ateşin ortasında, sandığın kapağı kalkık. Defterler sandıkta değil. Yerde. Yelpaze gibi açılmışlar. Biri onları karıştırmış. Bir şey aramış.', 'yukari_cikti'],
      [N, 'Pencere açık. Perde dışarı doğru uçuyor. Yangın pencere açmaz. Kim açtı?', 'yukari_cikti'],
      [N, 'Eşikte bir çakmak. Ucuz, plastik, kırmızı. Bu evde sigara içen yok. Eğiliyorsun. Tavandan bir kor düşüyor. Geri çekiliyorsun. Çakmak orada kalıyor.', 'yukari_cikti'],
      [N, 'Mutfak. Ocağın üstünde Hatice’nin çaydanlığı. Ocağın düğmesine bakıyorsun. Kapalı değil. Kısıkta. En kısıkta. Alev yok. Gaz mı bitmiş, alev mi sönmüş?', 'mutfak_bakti'],
      [N, 'Çaydanlığın dibi kapkara. İçinde su kalmamış. Akşamdan beri mi kaynıyor? Akşam altını kapattın mı? Hatırlamıyorsun.', 'mutfak_bakti'],
      [N, 'Arka kapının yanındaki tabure. Minderi çökmüş. Biri burada oturmuş, beklemiş. Bu tabureye kim oturur? Hatice. Bir de kırk yıl önce simit sepetiyle gelen bir çocuk.', 'mutfak_bakti'],
      [N, 'Sesin merdiven boşluğunda dönüp geri geliyor. Cevap yok. Sonra deniz tarafında bir şey. Bir motor. Küçük. Öksürerek çalışıyor.', 'seslendi'],
      [N, 'Salonun camından iskeleye bakıyorsun. Suyun üstünde ışıksız bir gölge. Bir sandal mı, bir motor mu? Kıyıdan uzaklaşıyor. Kuzeye mi, güneye mi? Duman gözünü kapatıyor.', 'seslendi'],
      [N, 'Motorun sesi kıyı boyunca uzaklaşıyor. Bir yalının duvarına çarpıp geri geliyor. Sonra bir başkasına. Sonra Boğaz’ın uğultusuna karışıyor. Bitti mi?', 'seslendi'],
      [N, 'Işıksız bir tekne. Bu gece ikinci kere. Komisere Sarıyer’de anlattığın tekne mi bu?', 'komisere_tekne'],
      [N, 'Hole dönüyorsun. Öksürüyorsun. Öksürük durmuyor. Gözlerinden su geliyor. Su yanağında kuruyor.'],
      [N, 'Merdivenin korkuluğu yanmaya başlamış. Babaannenin her sabah elini koyduğu yer. Kırk yıl aynı yer. Cilası kabarıyor, kararıyor.'],
      [N, 'Tavandaki duman her nefeste bir karış iniyor. Diz boyuna inince bu evde nefes kalmayacak. Saatin yok. Ölçün var.'],
      [N, 'Bir şey. Yalnızca bir şey çıkarabilirsin. Kollarının taşıyabileceği kadar. Ya da itebileceği kadar.'],
      [N, 'Babaannen sorsa ne derdin? “Ne kurtardın?” Bunu soracak. Uyanırsa. İlk bunu soracak. Belki ikinci.'],
      [N, 'Bekir’in adamı bu evin eşyasını metreyle ölçmüştü. Piyanonun boyunu. Portrenin enini. Defterleri ölçmemişti. Tapuyu ölçmemişti. Ölçülemeyen şeyler.'],
      [N, 'Yukarıda babaannenin defterleri. Sandık dolusu. Memur “menkul sayılmaz” demişti, yazmamıştı. Altmış yılın el yazısı. Merdivenin başı yanıyor.'],
      [N, 'Holde dedenin portresi. Çerçevesiyle iki adam taşır. Nevzat “Ressam iki hafta geldi gitti” demişti. Kırk iki yıl bu duvarda durdu.'],
      [N, 'Salonda piyano. Babaannenin piyanosu. Tekerlekleri var. Kapağında Kenan’ın parmak izi. Bekir’in listesinde ilk sırada. Cam kapıdan sığar mı?']],
      route: [['kagit_haticede', 'kk'], ['tapu_perihanda', 'kk'], ['tapu_sakli', 'kk'], ['', 'a4t']] },

    a4t: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Tapu salonda. Piyano taburesinin içinde, notaların altında. Perihan’a “hangi tapu” dediğin akşam oraya koydun. Kimse tabureyi açmaz.']],
      next: 'kk' },

    kk: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Tapu Hatice’nin odasında. Yastığın altında. Üst katta, babaannenin odasının yanında. Ateşin olduğu yerde.', 'kagit_haticede'],
      [N, 'Tapu piyanonun kapağında. Perihan’ın bıraktığı yerde. Tek bir kâğıt. Bu evin kime ait olduğunu söyleyen tek kâğıt.', 'tapu_perihanda'],
      [N, 'Tapu holdeki konsolun kilitsiz çekmecesinde. Perihan koyduğunu görmüştü. Hâlâ orada mı?', 'tapu_sakli'],
      [N, 'Ceketinin iç cebinde senet. O zaten seninle çıkacak. Saymıyorsun bile.', 'senet_sende'],
      [N, 'Kenan burada olsaydı ne derdi? Piyano. Hatice? Portre. Babaannen? Bilmiyorsun. Selim? Tapu. Kendine sormuyorsun.'],
      [N, 'Dört şey. İki elin var. Bir nefesin var.'],
      [N, 'Bir anı. Bir yüz. Bir kâğıt. Bir ses. Hangisi bu evin kendisi? Hangisi yalnızca içindeki eşya?'],
      [N, 'Merdivenin başında bir kiriş çatırdıyor. Duman diz boyuna iniyor. Bir karış kaldı.'],
      [N, 'Tavandan bir parça alçı düşüyor. Omzuna. Silkelemiyorsun. Neye koşuyorsun?']],
      ipucu: 'Kurtardığın şey sezonun sonunda kimin sesinin duyulacağını belirler: bir anı, bir yüz, bir kâğıt ya da bir ses. Hangisinin yanmasına dayanabilirsin?',
      choices: [
        { t: 'Merdiveni çık. Babaannenin defterleri.', to: 'r_gunluk', set: 'kurtar_gunluk', guven: { muzeyyen: +1 }, toast: 'Merdivenin başında ateş sana bir adım verdi. Yalnızca bir.' },
        { t: 'Portreyi duvardan indir. Dedenin yüzü.', to: 'r_portre', set: 'kurtar_portre', guven: { hatice: +1 }, toast: 'Çerçevenin teli avucunu kesti. Bırakmadın.' },
        { t: 'Tapu. Nerede olduğunu biliyorsun.', to: 'r_tapu', set: 'kurtar_tapu', toast: 'Bir kâğıt. Bu kadar hafif bir şey bu kadar ağır mı olur?' },
        { t: 'Piyanoyu it. Cam kapıdan bahçeye.', to: 'r_piyano', set: 'kurtar_piyano', guven: { kenan: +1 }, toast: 'Tekerlekler parkede çığlık attı. Piyano kıpırdadı.' }] },

    r_gunluk: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Merdiven. Her basamakta sıcak bir kat daha artıyor. Tırabzan elini yakıyor. Bırakıyorsun. Dört ayak çıkıyorsun.'],
      [N, 'Babaannenin odası. Yatağın yarısı yanıyor. Sandık pencerenin altında, kapağı kalkık. Defterler yerde.'],
      [N, 'Yatak örtüsünü çekiyorsun. Yanmayan yarısını. Yere seriyorsun. Defterleri üstüne süpürüyorsun. Kolunla. Avucunla. Kaç tane? Saymıyorsun.'],
      [N, 'Sırtlarında yıllar. Babaannenin el yazısıyla. Bir tanesinin kapağı alev almış. Avucunla bastırıyorsun. Sönüyor. Avucun ne diyor? Dinlemiyorsun.'],
      [N, 'Örtünün dört ucunu birbirine bağlıyorsun. Bohça. Ağır. Pencereye sürüklüyorsun.'],
      [N, 'Aşağıda bahçe. Çimen. Bohçayı pencereden atıyorsun. Bir saniye havada duruyor gibi. Sonra yere vuruyor. Bir köşesi açılıyor. İki defter çimene saçılıyor.'],
      [N, 'Yerde, sandığın dibinde bir defter kalmış. Açık. Sayfaları ısıdan kendi kendine çevriliyor. Bir sayfa. Bir sayfa daha. Kimse okumuyor.'],
      [N, 'Merdiven artık merdiven değil. Pencereye dönüyorsun. Aşağısı iki kat. Altında ortanca çalıları.'],
      [N, 'Pervaza çıkıyorsun. Atlamadan önce bir kere dönüp bakıyorsun. Neye?']],
      next: 'a5' },

    r_portre: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Portre senden büyük. Çerçevenin alt kenarını kavrıyorsun. Yaldız avucuna yapışıyor. Sıcak.'],
      [N, 'Kaldırıyorsun. Tel çividen kurtulmuyor. Bir daha. Tel avucunu kesiyor. Üçüncüde çivi duvardan çıkıyor, telle birlikte.'],
      [N, 'Ağırlık bir anda kollarına iniyor. Dizlerin bükülüyor. Çerçevenin köşesi parkeye vuruyor. Tuval yerinde. Dedenin yüzü yerinde.'],
      [N, 'Duvarda portrenin yeri kalıyor. Bir dikdörtgen. Kırk iki yıl ışık görmemiş bir duvar kâğıdı. Yeşil. Senin hiç bilmediğin bir yeşil.'],
      [N, 'Merdivenden alev iniyor. Holün tavanı turuncu. Portreyi sürüklüyorsun. Çerçeve halının saçaklarına takılıyor. Halıyı tekmeliyorsun.'],
      [N, 'Ön kapı. Portreyi dik tutup kapıdan çıkarmaya çalışıyorsun. Sığmıyor. Yan çeviriyorsun. Dedenin yüzü sana dönüyor. Sığıyor.'],
      [N, 'Basamaklar. Bir. İki. Çerçevenin bir köşesi kırılıyor. Yaldızlı bir parça avucunda kalıyor.'],
      [N, 'Arkanda bir ses. Piyanonun telleri. Biri patlıyor, sonra bir başkası. Bir nota. Uzun. Sonra bir daha.'],
      [N, 'Portreyi çimenin üstüne yatırıyorsun. Sırtüstü. Dede gökyüzüne bakıyor. İlk kez yukarı.'],
      [N, 'Avucundaki yaldız parçasını cebine koyuyorsun. Neden atmıyorsun?']],
      next: 'a5' },

    r_tapu: { set: 'yali', route: [['kagit_haticede', 'rt_h'], ['tapu_perihanda', 'rt_p'], ['tapu_sakli', 'rt_s'], ['', 'rt_t']] },

    rt_h: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Merdiven. Dört ayak. Basamaklar sıcak. Koridor turuncu. Hatice’nin odasının kapısı kapalı. Kolu tutuyorsun. Elin geri sıçrıyor. Omzunla itiyorsun.'],
      [N, 'Oda dumandan görünmüyor. Yatağı ezbere biliyorsun. Pencerenin altında. Yastığın altına elini sokuyorsun. Kâğıt. Kuru. Sıcak.'],
      [N, 'Yastığın altında bir şey daha var. Küçük. Sert. Bir fotoğraf mı? Bakmıyorsun. Bakacak vaktin yok. Yerinde bırakıyorsun.']],
      next: 'rt_c' },

    rt_p: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Salon. Piyanonun kapağında tapu. Perihan’ın bıraktığı gibi. Kenan’ın parmak izinin yanında.'],
      [N, 'Kâğıdı alıyorsun. Altında, kapağın cilasında, kâğıdın şekli kalmış. Toz tutmamış bir dikdörtgen.'],
      [N, 'Piyano orada. Elini kapağın üstünde bir saniye tutuyorsun. Tekerlekleri var. İtebilirsin. Ama ellerinden biri artık dolu.']],
      next: 'rt_c' },

    rt_s: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Konsol. Çekmece. Kolu sıcak. Çekiyorsun. Çekmece takılıyor; ahşap ısıdan şişmiş. Bir daha. Çıkıyor.'],
      [N, 'Tapu orada. Koyduğun gibi. Katlanmış. Ama katı ters. Sen kâğıdı yazısı içe gelecek şekilde katlamıştın. Şimdi yazısı dışarıda.'],
      [N, 'Biri açıp okumuş. Ve geri koymuş. Kim? Neden almamış?']],
      next: 'rt_c' },

    rt_t: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Salon. Piyano taburesi. Kapağını kaldırıyorsun. Notalar. Babaannenin Chopin defteri. Kenan’ın çocukken karaladığı solfej kâğıtları.'],
      [N, 'Altında tapu. Koyduğun gibi. Elini üstüne bastırıyorsun. Kâğıt kuru.'],
      [N, 'Notaları geri koyacak vaktin yok. Taburenin kapağı açık kalıyor.']],
      next: 'rt_c' },

    rt_c: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Tapu elinde. 12 Kasım 1984. Malik hanesinde bir bahçıvanın adı. Kâğıt sıcak. Ceketinin içine, göğsüne koyuyorsun. Düğmeleri ilikliyorsun.'],
      [N, 'Arkanda bir ses. Piyanonun telleri. Biri patlıyor, sonra bir başkası. Bir nota. Uzun. Sonra bir daha.'],
      [N, 'Holde dedenin portresinin yaldızı akıyor. Tuval kararıyor. Önce bıyık. Sonra gözler. Kadrajın dışına bakan gözler.'],
      [N, 'Yukarıda bir tavan çöküyor. Babaannenin odası. Defterlerin olduğu oda. Kıvılcım merdivenden aşağı yağıyor.'],
      [N, 'Bir kâğıt. Üç şey yanarken göğsünde bir kâğıt.'],
      [N, 'Babaannen “Bu ev kâğıtla ayakta durmaz” derdi. Kenan “Bu ev artık yalnızca kâğıtla ayakta duruyor” derdi. Hangisi haklıydı? Bu gece öğreneceksin.'],
      [N, 'Duman diz boyuna iniyor. Eğiliyorsun. Halının saçakları yüzüne değiyor. Emekliyorsun. Çocukken bu holde emeklediğin gibi.'],
      [N, 'Kapı. Kapıya. Hangi kapıdan girmiştin?']],
      next: 'a5' },

    r_piyano: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Piyanonun arkasına geçiyorsun. Omzunu dayıyorsun. İtiyorsun. Kıpırdamıyor. Frenler. Eğilip tekerleklerin mandallarını tek tek açıyorsun. Pirinç. Sıcak.'],
      [N, 'Bir daha itiyorsun. Piyano kıpırdıyor. Tekerlekler parkede çığlık atıyor.'],
      [N, 'Kapağın üstündeki tapu kayıyor. Parkeye düşüyor. Eğilecek vaktin yok. Piyanonun arkası onu örtüyor.', 'tapu_perihanda'],
      [N, 'Cam kapı. Kırık camın kalanları tekerleklerin altında ezilip ufalanıyor.', 'giris_cam'],
      [N, 'Cam kapı. Kanatları açıyorsun. Biri takılıyor. Dirseğinle vuruyorsun. Cam aşağı dökülüyor.', '!giris_cam'],
      [N, 'Eşik. Bir basamak. Piyano öne eğiliyor. Tutamıyorsun. Bir bacağı basamağa çarpıp kırılıyor. Piyano yana yatarak terasın taşına iniyor.'],
      [N, 'Bütün telleri aynı anda çalıyor. Bir akor. Hiçbir şarkıda olmayan bir akor. Boğaz’ın üstünde uzun süre asılı kalıyor.'],
      [N, 'Çimene kadar sürüklüyorsun. Kırık bacağın pirinç tekerleği terasta kalmış. Alıp cebine koyuyorsun.'],
      [N, 'Arkanda salonun perdeleri alev alıyor. Holde portrenin yaldızı akıyor. Yukarıda bir tavan çöküyor. Babaannenin odası. Defterlerin olduğu oda.'],
      [N, 'Piyanonun kapağı açık. Rüzgâr tellere değiyor. Kim çalıyor?']],
      next: 'a5' },

    // ---------- Bahçe: itfaiye ----------
    a5: { set: 'bahce', bolum: 'Bahçe · 00.20', mood: 'yangin', on: ['itfaiyeci'], lines: [
      [N, 'Ortanca çalılarının içine düşüyorsun. Dalların kırıldığını duyuyorsun. Kemiklerin değil. Kalkıyorsun. Bohça çimenin ortasında. Köşesinden ince bir duman çıkıyor. Avucunla boğuyorsun.', 'kurtar_gunluk'],
      [N, 'Portre çimenin üstünde. Dede yukarı bakıyor. Yüzünde kül. Silmiyorsun.', 'kurtar_portre'],
      [N, 'Tapu göğsünde. Ceketin ilikli. Ne zaman ilikledin? Hatırlamıyorsun.', 'kurtar_tapu'],
      [N, 'Piyano çimenin üstünde, yan yatmış. Bir bacağı yok. Kapağı açık. Tuşların arasına kül doluyor.', 'kurtar_piyano'],
      [N, 'Siren artık uzakta değil. Kırmızı araç bahçe kapısında. Santraldeki kadın dokuz dakika demişti. Sekizde geldiler.', 'ara_itfaiye'],
      [N, 'Kırmızı araç bahçe kapısında. Pijamalı komşu önlerinde koşuyor, kollarını sallıyor. “Ben aradım! Ben!” Kimse ona bakmıyor.', '!ara_itfaiye'],
      [N, 'Hortumlar çimenin üstünde açılıyor. Yılan gibi. Su sesi ateş sesinin altında kayboluyor.'],
      [N, 'Bir itfaiyeci seni kolundan tutup kapıya doğru çekiyor. Çekilmiyorsun. Bırakıyor. Başka birine koşuyor.'],
      [N, 'Komşular bahçe duvarının üstünden bakıyor. Bir kadın eşarbını ağzına bastırmış. Bir çocuk babasının omzunda. Yüzleri turuncu.'],
      [N, 'Biri sana su uzatıyor. Plastik bir bardak. İçiyorsun. Su boğazından aşağı kül götürüyor. Öksürüyorsun. Bardak elinden düşüyor. Kimse almıyor.'],
      [N, 'Arkana bakıyorsun. Ev hâlâ orada. Kapı açık. İçeride üç şey daha var. Bir adım. Sonra bir itfaiyecinin eli göğsünde. “Hayır.”'],
      [N, 'Elinin içine bakıyorsun. Avuç içi kırmızı. Kabarmamış. Henüz. Parmakların kendi kendine kapanıp açılıyor. Durduramıyorsun.'],
      [N, 'Ev arkanda kükrüyor. Bir hayvan gibi değil. Bir rüzgâr gibi. Sürekli, derin, her şeyi içine çeken bir ses.'],
      [N, 'Kasklı bir adam sana doğru yürüyor. Kısa boylu. Bıyıklı. Kaskının siperliğinde kurum. Telsizi göğsünde cızırdıyor.'],
      ['itfaiyeci', 'Amir Necmi. Ev sizin mi?'],
      [N, 'Başını sallıyorsun. Ev kimin? Tapuda bir bahçıvanın adı. Bunu şimdi mi düzelteceksin?'],
      ['itfaiyeci', 'İçeride kimse var mı? Düşünerek söyleyin. Adamlarımı merdivene ona göre sokacağım. Ya da sokmayacağım.'],
      [N, 'Yukarıdan duyduğun ses. Ahşabın ahşaba çarpışı. Bir pencere kanadı mıydı?'],
      [N, 'Askıdaki anahtar. Kenan’ın anahtarı. Kenan’ın kendisi?'],
      [N, 'Amir bekliyor. Arkasında iki itfaiyeci maskelerini takmış, merdivene bakıyor. Kafanda bir ses: ev boş olmalıydı. Öyle miydi?']],
      ipucu: 'Amire ne söylersen adamları onu arayacak. Aradıkları şey, sabaha kadar kimin adının bu yangına karışacağını değiştirir.',
      choices: [
        { t: '“Kimse yok. Ev boş.”', to: 'b1', set: 'ev_bos', toast: 'Amir başını salladı. Adamlarını dışarıdan söndürmeye verdi.' },
        { t: '“Bilmiyorum. Üst katta bir ses duydum.”', to: 'b1', set: 'ses_soylendi', toast: 'Amir iki adamını maskeyle merdivene yolladı.' },
        { t: '“Ağabeyim olabilir. Kenan. Kayıp.”', to: 'b1', set: 'kenan_soylendi', guven: { kenan: +1 }, toast: 'Amir telsizine bir isim söyledi: “Kenan.”' }] },

    b1: { set: 'bahce', mood: 'yangin', on: ['itfaiyeci'], lines: [
      [N, 'Bir saat. Belki daha fazla. Saate bakmıyorsun. Saat yok gibi.'],
      [N, 'Su her pencereye giriyor. Pencerelerden buhar çıkıyor. Beyaz. Sonra yine siyah duman. Ev nefes alıp veriyor gibi.'],
      [N, 'Biri omzuna bir hırka atıyor. Yan yalının yaşlı hanımı. Adını hiç bilmedin. Otuz yıldır duvarın öbür yanında. “Üşürsün” diyor. Üşümüyorsun. Hırkayı çıkarmıyorsun.'],
      [N, 'Bir itfaiyeci merdivenle çatıya tırmanıyor. Kiremitler ayağının altında kayıyor. Biri aşağı düşüp çimende ikiye ayrılıyor.'],
      [N, 'Üst katın çatısı içeri çöküyor. Bir kıvılcım sütunu gökyüzüne çıkıyor. Komşular bir adım geri çekiliyor. Bir kadın ağzını eliyle kapatıyor.'],
      [N, 'Sonra ses değişiyor. Kükreme hırıltıya dönüyor. Hırıltı tıslamaya. Su ateşi yeniyor mu, ateş yoruluyor mu?'],
      [N, 'Saat birde ilk pencere kararıyor. Sonra ikincisi. Turuncu sönüyor, yerine siyah kalıyor. Siyahın içinden ince bir buhar.'],
      [N, 'Çimenin üstüne oturuyorsun. Ne zaman oturdun? Islaklık pantolonuna geçiyor. Kalkmıyorsun.'],
      [N, 'Kurtardığın şey yanında. Elini üstünde tutuyorsun. Biri alacakmış gibi. Kimse almıyor. Kimse bakmıyor bile. Herkes eve bakıyor.'],
      [N, 'Ateş merdivenden indi. Holü yuttu. Salona geçti. Duvarlar ayakta. Mutfağın yarısı ayakta. Mahzen ayakta. Ev ayakta. İçi yok.'],
      [N, 'Holde portre yok artık. Çivide bir telin kıvrık ucu. Salondan piyanonun tellerinin teker teker koptuğunu duydun. Altı nota. Sonra hiçbiri.', 'kurtar_gunluk'],
      [N, 'Babaannenin odası yok artık. Sandık, defterler, yatak. Çatıyla birlikte aşağı indi. Salondan piyanonun telleri teker teker koptu. Altı nota. Sonra hiçbiri.', 'kurtar_portre'],
      [N, 'Defterler yok artık. Portre yok. Piyano salonun ortasında kömür bir iskelet. Göğsündeki kâğıt hâlâ sıcak.', 'kurtar_tapu'],
      [N, 'Babaannenin odası yok artık. Holde portre yok. Çivide bir telin kıvrık ucu. Piyanonun telleri bahçede, rüzgârda.', 'kurtar_piyano'],
      ['itfaiyeci', 'Adamlarım üst kata çıktı. Kimse yoktu. Ama hanımefendinin odasının penceresi içeriden açılmış. Mandalı kalkık. Pencerenin altında bahçede bir merdiven. Bizim değil.', 'ses_soylendi'],
      [N, 'Bahçıvan kulübesinin merdiveni. Ahşap, eski. Rıfat’ın merdiveni. Duvara yaslı, üst basamağı pencerenin pervazına bir karış kalmış. Kim çıkardı onu kulübeden?', 'ses_soylendi'],
      ['itfaiyeci', 'Her odaya baktık. Ağabeyiniz içeride değildi. Bu gece hiç girmemiş gibi. Bunu kesin söylerim.', 'kenan_soylendi'],
      [N, 'Amirin telsizinden bir ses Kenan’ın adını bir kere daha söylüyor. Bu sefer soru gibi değil. Kapanmış bir dosya gibi. Kapanmış mı?', 'kenan_soylendi'],
      ['itfaiyeci', 'İyi ki boşmuş. Dışarıdan söndürdük. İçeri girmedik. Girseydik başka şey görürdük belki. Şimdi bilirkişi görür.', 'ev_bos'],
      [N, 'Ev boş dedin. Amir sana inandı. Adamlarını merdivene sokmadı. Yukarıda ne vardı? Artık kimse bilmeyecek. Bunu sen mi seçtin?', 'ev_bos'],
      ['itfaiyeci', 'İki odak var. Biri yukarıda, hanımefendinin odasında. Biri mutfakta, ocağın arkasında. Bir ev kendi kendine iki yerden yanmaz.'],
      [N, '“Yanmaz mı?” diyorsun.'],
      ['itfaiyeci', 'Bazen yanar. Eski tesisat. Yüz yıllık ahşap. Ben amirim, bilirkişi değilim. Raporuma “iki odak” yazacağım. Gerisini savcı okur.'],
      [N, 'Ocağın düğmesini söylemek istiyorsun. En kısıktaydı. Söylersen ne olur? Kimin çaydanlığıydı?', 'mutfak_bakti'],
      [N, 'Kırmızı çakmağı söylüyorsun. Amir not alıyor. “Bulursak” diyor. “Yanmadıysa.”', 'yukari_cikti'],
      [N, 'Işıksız motoru söylüyorsun. Amir denize bakıyor. “Benim işim kara” diyor. “Deniz komiserin.”', 'seslendi'],
      [N, 'Amir bahçenin ortasında durup eve bakıyor. Uzun uzun. Bir evi okur gibi. Pencereden pencereye.'],
      ['itfaiyeci', 'Bu evler böyledir. Yüz yıl ayakta durur. Bir gecede gider. Ahşap unutmaz. Her yazı, her kışı içinde tutar. Sonra bir kıvılcım hepsini birden hatırlatır.'],
      [N, 'Amir kaskını çıkarıyor. Alnında kaskın kırmızı izi. Saçı terden yapışmış. Telsiz cızırdıyor. Bir araba daha geliyor mu?']],
      route: [['senet_sende', 'b1s'], ['senet_selimde', 'b1s'], ['senet_kasada', 'b1s'], ['', 'b1k']] },

    b1s: { set: 'bahce', mood: 'gece', on: ['selim'], lines: [
      [N, 'Selim bahçe kapısında. Gömleğinin kolları sıvalı. Yüzü isli. Yangın musluğunu itfaiyeden önce açtıran o olmuş. Komşular öyle söylüyor.'],
      [N, 'Yanına geliyor. Kurtardığın şeye bakıyor. Bir şey diyecek. Demiyor.'],
      ['selim', 'Babamın arabası yokuşun dibinde. Biz gelmeden önce de oradaydı. Şoför uyuyor. Babam uyumuyor.'],
      [N, 'Elini göğsüne, ceketinin iç cebine doğru uzatıyor. Dokunmuyor. “Sağ mı?” diyor. Senedi soruyor. Senedi mi?', 'senet_sende'],
      [N, 'Selim telefonunu çıkarıyor. Babasından on bir arama gelmişti. Şimdi on iki. Sonuncusu 23.58’de. Dumandan iki dakika önce. Ne söyleyecekti?']],
      next: 'b2' },

    b1k: { set: 'bahce', mood: 'gece', on: ['balikci'], lines: [
      [N, 'Yaşar iskelede. Teknesinin motorundan çektiği hortum yirmi metre. Deniz tarafındaki ilk pencereye yetti. İkinciye yetmedi.'],
      [N, 'Yanına geliyor. Battaniyeyi omzuna geri atıyor. Balık kokuyor. Duman kokusunu bastırmıyor.'],
      ['balikci', 'Komşunun kayıkçısıyla konuştum. Sizin iskeleden yarım saat önce bir motor ayrılmış. Işıksız. Ben görmedim. Ben Sarıyer’deydim. Seninle.'],
      [N, 'Mont astarındaki fotoğrafları elinle yokluyorsun. Oradalar. Islak değil. Sıcak.', 'foto_sakli'],
      [N, 'Yaşar halatı elinde döndürüp duruyor. “Bilen bağlar” demişti. Bu iskeleye kim bağlar?']],
      next: 'b2' },

    // ---------- Bahçe: komiser ----------
    b2: { set: 'bahce', bolum: 'Bahçe · 01.50', mood: 'gece', on: ['komiser', 'perihan?ara_perihan'], lines: [
      [N, 'Saat ikiye geliyor. Ev artık yanmıyor. Tütüyor. Pencerelerden siyah, ağır, ıslak bir duman çıkıyor. Çimen çamura döndü.'],
      [N, 'Komşuların çoğu evine döndü. Yan yalının hanımı hâlâ duvarın dibinde, bir sandalyede. Hırkası sende. Gitmiyor.'],
      [N, 'Komiser Tuncay bahçe kapısından giriyor. Aynı mont. Aynı yorgunluk. Ağzında yakılmamış bir sigara.'],
      [N, 'Önce eve bakıyor. Sonra sana. Sonra yine eve. İtfaiye amiriyle iki cümle konuşuyor. Amir iki parmağını kaldırıyor. İki odak.'],
      [N, 'Seni görünce bir an duruyor. Üç saat önce barınaktaydınız. Şimdi burası.', 'komisere_tekne'],
      ['komiser', 'Önce bir araba. Şimdi bir ev. Sizin aile bana iş çıkarmayı seviyor.'],
      [N, 'Perihan komiserin arkasından geliyor. Akşamki ceket. Akşamki saat. Yatmamış biri. Sana gelmiyor. Eve bakıyor. Önce üst kata. Sonra ön kapıya. Eli çantasına gidiyor. Anahtarına mı?', 'ara_perihan'],
      ['perihan', 'Arabadaydım. Bir müvekkilden dönüyordum. Bu saatte. Biliyorum.', 'ara_perihan'],
      ['komiser', 'Komşunuzun kapı kamerası yokuşu görüyor. Bahçenizi görmüyor. Denizi görmüyor. Yokuşu görüyor. Bakın.'],
      [N, 'Telefonunu uzatıyor. Siyah beyaz bir görüntü. Titrek. Köşede saat.'],
      [N, '22.07. Yokuşun dibinde uzun, siyah bir araba. Farları kapalı. Kıpırdamıyor.'],
      [N, '22.40. Yokuşun başından camları koyu, siyah bir araba iniyor. Bahçe kapınızın önünde duruyor. Kimse inmiyor. 22.46’da gidiyor. Bekir’in arabası.', 'borc_sende'],
      [N, '22.40. Camları koyu, siyah bir araba. Kapınızın önünde altı dakika duruyor. Kimse inmiyor. Bekir “nerede olacağınızı ben bilirim” demişti.', 'kenan_yalniz'],
      [N, '23.04. Yokuştan bir kadın çıkıyor. Uzun bir palto. Başında bir şal. Elinde bir çanta. Yüzünü kameraya hiç dönmüyor. Arka bahçe kapınıza sapıyor.'],
      [N, '23.26. Aynı palto. Aynı şal. Yokuştan aşağı iniyor. Çanta hâlâ elinde. Daha mı ağır? Bilemiyorsun.'],
      [N, 'Komiserden görüntüyü bir daha oynatmasını istiyorsun. Oynatıyor. Bir daha. Kadın hızlı yürümüyor. Yavaş da değil. Yokuşu bilen biri gibi. Hangi taşın oynadığını bilen biri gibi.'],
      [N, 'Ayakkabıları düz. Topuk yok. Çanta bez. Bir pazar çantası gibi. Şalın ucu rüzgârda bir kere kalkıyor. Altında ne var? Görüntü çok karanlık.'],
      [N, 'Komiser görüntüyü durduruyor. Kadının elini büyütüyor. Kareler büyüdükçe dağılıyor. Bir el. Bir anahtar mı? Bir gölge mi?'],
      [N, '23.51. Yokuşun dibindeki uzun arabanın içinde bir an bir ışık yanıyor. Bir çakmak mı, bir telefon mu? Sönüyor.'],
      [N, '00.02. Görüntünün üst köşesi aydınlanıyor.'],
      [N, 'Elli sekiz dakika. Kadının çıkışıyla dumanın arasında. Bir ev elli sekiz dakikada mı tutuşur? Yoksa ateş beklemeyi mi bilir?'],
      [N, 'Ve deniz. Kamera denizi görmüyor. İskeleye kim yanaştı, kim ayrıldı, görüntüde yok. Bir ev iki kapıdan girilir. Bu evin üçüncü kapısı su.'],
      ['komiser', 'Kadını tanıyor musunuz?'],
      [N, 'Bir şal. Bir palto. Bu şehirde bin kadın. Tanımıyorsun. Tanımak istemiyor musun?'],
      ['komiser', 'Hastaneyi aradım. Bu gece kimin nerede olduğunu bilmek istedim. Hanımefendi yoğun bakımda. Uyuyor. Refakatçisi...'],
      [N, 'Komiser defterine bakıyor. Okumuyor. Ezbere söylüyor.'],
      ['komiser', 'Hatice Hanım saat 22.30’da hastaneden çıkmış. Danışmaya “bir saate dönerim” demiş. 00.40’ta dönmüş.'],
      [N, 'Hatice. Babaannenin başında. Bütün gece. Öyle biliyordun. Herkes öyle biliyordu. Kimse sormadı.'],
      [N, '00.03’te aradığında açmamıştı. 00.05’te yazmıştı: “Hanımım uyuyor. Sesli konuşamam.” O saatte hastanede değildi.', 'ara_hatice'],
      [N, '23.41’de sana “Biliyordum” yazmıştı. Nereden yazmıştı?', 'haticeye_umut'],
      [N, 'Akşam mesaj atmıştı: “Ben bu gece gelemem.” Gelemeyecekti.', 'kagit_haticede'],
      [N, 'Kırk yıldır bu evde kimseye yalan söylemedi. Söyledi mi?', 'hatice>=3'],
      [N, 'Hatice bir kapıdan daha kimseye söylemeden çıkmış. Kuzguncuk’a da öyle gitmişti. Bu sefer iki saat on dakika.', 'hatice<3'],
      ['komiser', 'Kimseyi suçlamıyorum. Soruyorum. Bu evin kapısını kim açabilir?'],
      ['perihan', 'Benim anahtarım çantamda. İsterseniz bakın.', 'ara_perihan'],
      [N, 'Perihan çantasını açmıyor. Uzatmıyor da. Komiser istemiyor.', 'ara_perihan'],
      [N, 'Askıdaki anahtarı anlatıyorsun. Kenan’ın anahtarı. Akşam çivi boştu. Gece yarısı bir anahtar asılıydı. Soğuktu.'],
      [N, 'Komiser defterine yazıyor. Kalemi bir yerde duruyor. Sonra devam ediyor.'],
      ['komiser', 'Kenan Bey’in telefonu iki gündür kapalı. Cüzdanı bizim dolapta. Ama anahtarı evine dönmüş. Ya kendisi dönmüş. Ya anahtarını alan.'],
      ['komiser', 'Hangisi daha iyi haber, bilmiyorum. Siz de bilmiyorsunuz.'],
      ['komiser', 'Bir şey daha. Yangın raporu gelene kadar bu ev bir olay yeri. Sabah kimse içeri girmesin. Sigortacı, avukat, icra. Kimse. Ben söylerim.'],
      [N, 'Komiser sigarayı ağzından alıp paketine geri koyuyor. Yakmıyor. Yanmış bir evin bahçesinde kimse sigara yakmaz.'],
      ['komiser', 'Tutanağa bir şey yazacağım. Şüphelendiğiniz biri varsa söyleyin. Yoksa “şüpheli yok” yazarım. İkisi de bir şey yazar.'],
      [N, 'Perihan’ın anahtarı. Askıya dönen Kenan’ın anahtarı. Yokuşta bekleyen araba. Ocakta kalan çaydanlık. Hastaneden çıkan bir kadın. Hangisini söyleyeceksin?']],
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
      [N, 'Komiser gidiyor. Saat dört buçuk. Amir Necmi sana bir el feneri uzatıyor.'],
      ['itfaiyeci', 'Beş dakika. Benimle. Bir şeye dokunmak yok. Görmek istersiniz diye. Herkes görmek ister. Sonra pişman olur.'],
      [N, 'Ön kapı yerinde. Menteşeleri kapkara. Kapı açılmıyor. Amir omzuyla itiyor. Kapı ağır ağır açılıyor. İçeriden sıcak bir nefes çıkıyor.'],
      [N, 'Hol. Su. Her yer su. Ayakkabılarının içine giriyor. Kül suyun üstünde bir zar gibi duruyor. Her adımda yırtılıyor.'],
      [N, 'Koku başka. Gece canlı bir kokuydu. Şimdi ölü. Islak kömür. Islak kâğıt. Islak yün. Bir de altında yine o keskin şey. Amir de duyuyor mu?'],
      ['itfaiyeci', 'Burnunuzu tutmayın. Koklayın. Unutmayın. Bilirkişi sorarsa söylersiniz.'],
      [N, 'Tavan yok. Yukarıda üst katın kirişleri. Kirişlerin arasından gökyüzü. Bir yıldız. Sonra bir duman telesi onu kapatıyor.'],
      [N, 'Merdivenin yarısı duruyor. Öbür yarısı holün ortasında, bir yığın. Korkuluğun bir parçası yığının üstünde. Babaannenin elinin değdiği yer. Kapkara, ıslak.'],
      [N, 'Askı. Çiviler. Babaannenin halkası erimiş. Plastik başlığı damlamış, çivinin altında donmuş. Hatice’nin halkası yere düşmüş.'],
      [N, 'Kenan’ın anahtarı çivisinde. Kararmış. Kırmızı başlık erimiş, metale yapışmış. K harfi yok artık.'],
      ['itfaiyeci', 'Bunu mu söylemiştiniz komisere?'],
      [N, 'Amir anahtarı çividen bir kalemin ucuyla alıyor. Bir poşete koyuyor. Poşeti ağzından katlayıp göğüs cebine sokuyor.'],
      ['itfaiyeci', 'Komiser istedi. Kimin anahtarı, kim asmış, ne zaman. Bunları ben bilmem. Onlar bilir. Belki.'],
      [N, 'Salon. Avize salonun ortasında. Kırk sekiz mum. Çoğu kırık. Birkaçı sağlam. Fenerin ışığı sağlam olanlarda kırılıyor, duvara küçük gökkuşakları atıyor. Kimin için?'],
      [N, 'Yemek masası. Bacakları yanmış. Tablası yere çökmüş. Babaannenin sandalyesi bir iskelet. Minderi yok. Kimse onun ağırlığını taşımıyor artık.'],
      [N, 'Mutfak. Ocak yerinde. Çaydanlık yerinde. Kapkara. Amir fenerini ocağın düğmelerine tutuyor. Düğmeler erimiş. Hangisinin hangi konumda olduğu okunmuyor.'],
      ['itfaiyeci', 'Bilirkişi gelecek. Bakacak. Bazen okur. Bazen okuyamaz. Bu ev çok yanmış.'],
      [N, 'Mutfağın köşesinde mahzenin kapısı. Kapalı. Amir açıyor. Merdivenden aşağı su sızmış. Aşağısı serin. Kuru. Ateş oraya inmemiş.'],
      [N, 'Boynundaki pirinç anahtar göğsüne değiyor. Mahzen ayakta. Sandık ayakta. Bu evin en eski kapısı hiçbir şey olmamış gibi duruyor.', 'anahtar'],
      [N, 'Mahzenin dibinde demir kapı. Kilidindeki çapa. Üstünde kurum yok. Bir kere bakmıştın ona. Bu gece de bakıyor musun?', 'demir_kapi'],
      [N, 'Yukarı çıkılmıyor. Merdiven yok. Babaannenin odası gökyüzünün altında. Fenerini yukarı tutuyorsun. Işık kirişlere çarpıp geri dönüyor.'],
      [N, '“Yukarıda ne kaldı?” diyorsun. Amir başını iki yana sallıyor.'],
      ['itfaiyeci', 'Hiçbir şey. Kâğıt kalmaz. Kumaş kalmaz. Ahşap kalmaz. Demir kalır. Bir de bazen insanın aklında bir şey.'],
      [N, 'Kâğıt kalmaz. Senin bahçede bir branda dolusu kâğıdın var. Ateşten kalan tek kâğıtlar.', 'kurtar_gunluk'],
      [N, 'Kâğıt kalmaz. Göğsünde bir kâğıt var. Ateşten kalan tek kâğıt.', 'kurtar_tapu'],
      [N, 'Elini ceketinin üstüne bastırıyorsun. Kâğıdın köşesi göğsüne batıyor. Amir görüyor. Bir şey sormuyor.', 'kurtar_tapu'],
      [N, 'Amir feneri kapatıyor. Hol kararıyor. Kirişlerin arasındaki gök biraz daha açık.'],
      ['itfaiyeci', 'Çıkalım. Duvar konuşur bazen. Yıkılmadan önce.'],
      [N, 'Ön kapıya yürüyorsunuz. Eşikte duruyorsun. Arkana bakacak mısın?']],
      next: 'b3' },

    // ---------- Bahçe: şafak ----------
    b3: { set: 'bahce', bolum: 'Bahçe · Şafak', mood: 'safak', on: ['nevzat'], lines: [
      [N, 'Şafak. Boğaz’ın üstünde gök griden sarıya dönüyor. Karşı kıyıda Kandilli’nin pencereleri bir bir yanıyor.'],
      [N, 'Bir vapur geçiyor. İlk vapur. Güvertedekiler başlarını çevirip yalıya bakıyor. Biri telefonunu kaldırıyor. Fotoğraf. Vapur gidiyor.'],
      [N, 'Yan yalının hanımı bir tepside çay getiriyor. İnce belli bardaklar. Herkese bir tane. Sana iki tane. Neden iki? Bir tanesini çimenin üstüne, yanına bırakıyor. Kimin için?'],
      [N, 'Ev gün ışığında daha kötü. Üst kat bir kafes. Deniz cephesindeki pencereler kapkara oyuklar. Duvarlar ayakta. Bir eve benziyor. İçi olmayan bir eve.'],
      [N, 'Ön cephede, kapının üstünde, yalının adının yazılı olduğu mermer levha. Isıdan çatlamış. Harfler yerinde. Bir ad. Bir tarih. Kime ait olduğunu söylemiyor.'],
      [N, 'Martılar çatının kirişlerine konuyor. Bir tanesi babaannenin penceresinin pervazına. Eğilip içeri bakıyor. Uçup gidiyor.'],
      [N, 'Çimenin üstünde bir branda. Altında babaannenin defterleri. Bir köşesi açık. Rüzgâr sayfaların kenarlarını kaldırıyor. Kenarları kahverengi, kıvrık.', 'kurtar_gunluk'],
      [N, 'Çimenin üstünde bir branda. Altında dedenin portresi. Çerçevenin bir köşesi kırık. Yüz sağlam.', 'kurtar_portre'],
      [N, 'Ceketinin içinde tapu. Bütün gece göğsünde taşıdın. Kâğıt artık senin sıcaklığında.', 'kurtar_tapu'],
      [N, 'Çimenin üstünde bir branda. Altında üç bacaklı bir piyano. Bir komşu çocuğu brandanın kenarını kaldırıp bir tuşa basıyor. Ses çıkmıyor.', 'kurtar_piyano'],
      [N, 'Komiser gece yokuşu inip uzun siyah arabanın camına vurmuştu. On dakika konuştular. Döndüğünde bir şey söylemedi. Defterine bir plaka yazdı.', 'supheli_nevzat'],
      [N, 'Komiser Perihan’ın adını yazdıktan sonra telefonla birini aradı. Kısa konuştu. Defterine bir satır ekledi. Omzunun üstünden okudun: “Anahtar: sabah teslim.”', 'supheli_perihan'],
      [N, 'İtfaiye gidiyor. Bir araç kalıyor. İki itfaiyeci duvarlara su tutuyor; ateş içeride bir yerde hâlâ nefes alıyor olabilir.'],
      [N, 'Bahçe kapısında Nevzat. Gece boyunca yokuşun dibinde bekleyen araba şimdi kapının önünde. Nevzat bastonuna iki eliyle yaslanmış. Paltosu tepeye kadar düğmeli. Gözü evde.'],
      [N, 'Akşam arabasının camına eğilip “Babaannemin sandalyesine bir daha oturmayın” demiştin. Şimdi eşikte duruyor. İçeri adım atmıyor.', 'nevzata_kapi'],
      [N, 'Perihan’ın telefonunda “N.A.” yazan adam. Perihan’ın akşam “evet” dediği ses bu mu?', 'perihana_na'],
      [N, 'Elinde ince belli bardak. Çay soğumuş. İçmemişsin. Hatice’ye bir mesaj yazıyorsun: “Ev ayakta. İçi yok.” Gönderiyorsun. Tek tik. Sonra iki. Cevap yok.'],
      ['nevzat', 'Avize. Kırk sekiz mum. Düştü mü?'],
      [N, 'Düştü. Gece üçte. Salonun ortasına. Sesi karşı kıyıya kadar gitti.'],
      ['nevzat', 'Piyano. Kırk iki yıl önce “hâlâ salonda mı” diye sordum. Şimdi bahçede. Üç bacak. Ben olsam ben de onu çıkarırdım.', 'kurtar_piyano'],
      ['nevzat', 'Cevdet. Yine yan bakıyor. Bari bu sabah düz baksaydı.', 'kurtar_portre'],
      ['nevzat', 'Ceketiniz şişkin. Kâğıt mı? Akıllıca. Ev yanar, kâğıt kalır. Ben de öyle yapardım.', 'kurtar_tapu'],
      ['nevzat', 'Brandanın altında defter var. Müzeyyen yazardı. Her gece. Mürekkebi bitmeden kalem değiştirmezdi.', 'kurtar_gunluk'],
      [N, 'Bunu nereden biliyor?', 'kurtar_gunluk'],
      ['nevzat', 'Gece burada bekledim. Söylemişlerdir. Saklamadım. Şoförüm uyudu. Ben uyumam.'],
      [N, 'Nevzat eve bir kez daha bakıyor. Cumbaya. Kırık camlara. Merdivenin yerine. Gözü bir pencereden öbürüne gidiyor. Bir şey sayıyor gibi. Ne sayıyor?'],
      ['nevzat', 'Çocukken bu bahçeden içeri bakardım. Akşam lambalar yanınca. Pencere pencere. Hangisinde kim var, tahmin ederdim. Bu sabah hepsi boş. Tahmin edecek bir şey kalmadı.'],
      [N, 'Bastonunun gümüş başını avucunda çeviriyor. Bir tur. Bir tur daha. Bekliyor. Neyi?']],
      ipucu: 'Nevzat bu sabah bir soruya cevap verir, bir kapıdan çıkar ya da bir sessizliğe katlanır. Ondan ne alırsan, o da senden onu hatırlayacak.',
      choices: [
        { t: '“Gece burada kimi bekliyordunuz?”', to: 'b4', set: 'nevzat_bekleyis', toast: 'Nevzat bastonunun başını çevirmeyi bıraktı.' },
        { t: '“Bahçeden çıkın. Bu ev daha sizin değil.”', to: 'b4', set: 'nevzat_kovuldu', guven: { muzeyyen: +1 }, toast: 'Nevzat geri bir adım attı. Kapının dışına.' },
        { t: 'Bir şey deme. Yanına geç. Birlikte eve bak.', to: 'b4', set: 'nevzat_sessiz', guven: { selim: +1 }, toast: 'Nevzat da bir şey demedi. Uzun süre.' }] },

    b4: { set: 'bahce', mood: 'safak', on: ['nevzat'], lines: [
      ['nevzat', 'Bir telefonu.', 'nevzat_bekleyis'],
      [N, '“Kimin?” diyorsun.', 'nevzat_bekleyis'],
      ['nevzat', 'Gelmedi. Kırk iki yıl önce de bir gece bir haber beklemiştim. O gelmişti. Bu sefer gelmedi.', 'nevzat_bekleyis'],
      [N, 'Bastonunun ucuyla eşiğe iki kere vuruyor. Kapıyı çalar gibi.', 'nevzat_bekleyis'],
      [N, 'Bir telefonu. Kimin telefonu bir adamı bütün gece bir yokuşun dibinde bekletir?', 'nevzat_bekleyis'],
      [N, 'Nevzat kapının dışında. Eşiğin öbür yanında. Bastonunun ucunu eşiğe değdirmiyor.', 'nevzat_kovuldu'],
      ['nevzat', '“Daha.” Güzel kelime. Büyükannenize söyleyin; “daha” dediniz. Sevinir.', 'nevzat_kovuldu'],
      [N, 'Paltosunun yakasını düzeltiyor. Bastonunu öbür eline alıyor. Kapının dışında, kaldırımda, bir dakika daha duruyor. Bir dakika. Senin bahçende değil. Sokağın ortasında.', 'nevzat_kovuldu'],
      [N, 'Yan yana duruyorsunuz. Aranızda bir baston boyu. Eve bakıyorsunuz. Bir duvar parçası içeri düşüyor. İkiniz de kıpırdamıyorsunuz.', 'nevzat_sessiz'],
      ['nevzat', 'Bu evi yanarken görmek istemezdim. Buna kimse inanmaz. Siz de inanmayın. Ama yazın bir yere.', 'nevzat_sessiz'],
      [N, 'Selim bahçenin öbür ucunda. Babasına bakmıyor. Bakmamak için başka bir şeye uzun uzun bakıyor.', 'senet_sende'],
      [N, 'Şoför arka kapıyı açıyor. Nevzat binmeden önce dönüyor. Gözü evde değil. Sende.'],
      ['nevzat', 'Müzeyyen bugün uyanacak. Bana sorarsanız.'],
      [N, 'Kapı kapanıyor. Araba bu sefer yokuşun dibinde durmuyor. Gidiyor. Uyanacağını nereden biliyor?'],
      [N, 'Yokuşun dibi boş. Bütün gece orada duran arabanın yerinde asfaltta bir yağ lekesi. Bir de izmaritler. Kaç tane? Eğilip saymıyorsun.'],
      [N, 'Selim de, Yaşar da, Perihan da, komiser de bir şey söyledi bu gece. Herkes bir şey gördü. Kimse her şeyi görmedi.'],
      [N, 'Brandanın kenarını düzeltiyorsun. Taşla bastırıyorsun. Rüzgâr kaldırmasın diye. Kurtardığın tek şey. Yarın nereye koyacaksın? Bu evde artık bir yer yok.'],
      [N, 'Cebinde telefon titriyor. Ekranda “Hastane”. Açmadan önce bir şey yapman gerekiyor. Ne?']],
      next: 'b5' },

    // ---------- İskele: şafak ----------
    b5: { set: 'iskele', bolum: 'İskele · 07.05', mood: 'safak', on: [], lines: [
      [N, 'Telefon susuyor. Bahçeyi geçip iskeleye iniyorsun. Basamaklar ıslak. Hortumların suyu buradan denize akmış. Çimenden taşlara kül bir yol.'],
      [N, 'İskele boş. Tahtalar ıslak. Yeşil korkuluk isli. Babaannen her bahar bu korkuluğu boyatırdı. Bu bahar boyatacak mı?'],
      [N, 'Halkalar. Yalının iskelesinde dört demir halka var. Üçü paslı, kırk yıldır aynı. Dördüncüsünün etrafında taze bir sürtünme. Parlak. Bir halat sürtmüş. Bu gece.'],
      [N, 'Eski sandal yerinde. Ters çevrilmiş. Altında bir şey. Eğiliyorsun. Bir naylon poşet. İçinde su yok. Kuru. Yeni bırakılmış.'],
      [N, 'Poşette bir şey yok. Yalnızca bir koku. Benzin değil. Ona yakın bir şey. Holde duyduğun koku. Poşeti olduğu yerde bırakıyorsun. Fotoğrafını çekiyorsun.'],
      [N, 'İskelenin ucunda, iki tahtanın arasında, bir izmarit. Islak. Filtresi kahverengi.'],
      [N, 'Kahverengi filtre. Sarıyer’deki kayalıkta, Kenan’ın atkısının yanında da bir tane vardı. Kenan sigara içmez.', 'atki_sende'],
      [N, 'Kahverengi filtre. Sarıyer’de, kayadaki halkanın dibinde de bir tane vardı. Komiser onu poşete koymuştu. Bunu da koyacak mı?', 'atki_polise'],
      [N, 'Kahverengi filtre. Sarıyer’deki kayalıkta da bir tane vardı. Hatice’ye “Kenan yaşıyor olabilir” diye yazdığın gece.', 'haticeye_umut'],
      [N, 'Bu evde kimse sigara içmez. Babaannen dumanından nefret eder. Dedenin pipolarını o öldükten sonra denize atmıştı. Bu iskelede kim sigara içti?'],
      [N, 'İzmariti almıyorsun. Bir dal parçasıyla tahtanın arasına biraz daha itiyorsun, akıntı almasın diye. Komiserin numarası telefonunda en üstte.'],
      [N, 'Su sakin. Bir balık sürüsü iskelenin altından geçiyor. Gümüş bir kıpırtı. Sonra hiçbir şey.'],
      [N, 'İskeleden geriye, yalıya bakıyorsun. Denizden bakınca ev hep büyük görünürdü. Bu sabah küçük. Bir kutu. Kapağı açılmış bir kutu.'],
      [N, 'Kenan sekiz yaşındayken bu iskelede seninle yarışırdı. Kim ucuna önce varırsa. O hep önce varırdı. Sonra beklerdi. Ayağıyla suya vura vura.'],
      [N, 'Kenan’ın anahtarı bu gece eve döndü. Kenan dönmedi. Ya döndüyse? Ya bu iskeleden döndüyse, bu iskeleden gittiyse?'],
      [N, 'Ayağınla iskelenin ucundaki tahtaya vuruyorsun. Kenan’ın yaptığı gibi. Su sıçramıyor. Tahta tok bir ses çıkarıyor. Bekleyen kimse yok.'],
      [N, 'Ağabeyinin numarasını bir kere daha arıyorsun. Kapalı. Bu sefer kayıtlı ses bile yok. Bir tık. Sessizlik.'],
      [N, 'Karşı kıyıdan ilk güneş geliyor. İskelenin tahtalarına vuruyor. Islak tahtalar buharlaşıyor. Ayaklarının altından ince bir sis kalkıyor.'],
      [N, 'Telefon yine titriyor. Hastane. Bu sefer açıyorsun. Bir hemşirenin sesi. “Gelebilir misiniz?” Neden?']],
      next: 'h1' },

    // ---------- Hastane ----------
    h1: { set: 'hastane', bolum: 'Hastane · 08.10', mood: 'hastane', on: ['hatice', 'doktor?giris_cam'], lines: [
      [N, 'Telefonuna bir mesaj daha düşüyor. İcra müdürlüğü. “İpotekli taşınmaza ilişkin tahliye tarihine 6 gün kalmıştır.” Yanmış bir ev tahliye edilir mi? Mesaj bunu sormuyor.'],
      [N, 'Hastanenin koridoru. Sabah. Çay arabası. Floresanın vızıltısı. Üstünden duman kokusu yayılıyor. İnsanlar yanından geçerken bir adım açılıyor.'],
      [N, 'Bir çocuk annesinin eteğine sığınıp sana bakıyor. Annesi onu öbür tarafa çeviriyor. Çocuk yine dönüp bakıyor.'],
      [N, 'Taksiyle geldin. Şoför yolda radyoyu kapattı. Haberlerde bir yalı yanıyordu. Aynaya bakıp yüzündeki isi gördü. Bir şey sormadı. Parayı almadı.'],
      [N, 'Asansörün aynasında kendini görüyorsun. Yüzünde is. Kaşlarının ucu kavrulmuş. Saçında kül. Tanıdık biri gibi. Kim?'],
      [N, 'Danışmadaki kadın sana bakıp telefonu kapatıyor. “Karahanlı” diyor. Soru değil. Bu sabah haberlerde yalı var. Bir vapurun güvertesinden çekilmiş bir fotoğraf.'],
      [N, 'Üç gece önce bu koridorda ilk kez sabahı bekledin. Aynı sandalyeler. Aynı çay arabası. Aynı floresan. O gece eve dönebileceğin bir ev vardı.'],
      [N, 'Kucağında üç defter. Gerisi komşunun sundurmasında, branda altında. Kapakları kıvrık. Biri hâlâ ılık.', 'kurtar_gunluk'],
      [N, 'Cebinde çerçeveden kopan yaldızlı bir parça. Portre komşunun sundurmasında. Avucunda telin kestiği çizgi.', 'kurtar_portre'],
      [N, 'Tapu göğsünde. Ceketin hâlâ ilikli.', 'kurtar_tapu'],
      [N, 'Cebinde piyanonun kırık bacağından kalan pirinç tekerlek. Elin ona gidip geliyor.', 'kurtar_piyano'],
      [N, 'Dr. Aylin elinin sırtına bakıyor. “Cam” diyor. Soru değil. Dört dikiş. Sen saymıyorsun. O sayıyor.', 'giris_cam'],
      [N, 'Kayıtlı olmayan bir numaradan mesaj, 07.02: “Beni polise yazdırmışsın. Ben ev yakmam evlat. Ev yanınca benim alacağım da yanar. B.”', 'supheli_bekir'],
      [N, 'Piyano. Portre. Gümüşler. Yemek masası. Senedin teminatı. Bekir’in parası bu gece bu evle birlikte yandı. Ya da yanmadı. Yanan eşyanın borcu yanar mı?', 'supheli_bekir'],
      [N, 'Perihan’dan mesaj, 06.48: “Komiser anahtarımı aldı. Haklıydınız, almalıydı. 09.00 randevumuz geçerli. P.S.” P.S. Perihan Sayar.', 'supheli_perihan'],
      [N, 'Selim’den mesaj: “Babam evde. Oturma odasında, paltosuyla oturuyor. Polise plaka sormuşlar. Kırk yıldır aynı plaka.”', 'supheli_nevzat'],
      [N, 'Hemşire bankosunda dünkü orkideler hâlâ duruyor. Nevzat’ın orkideleri. Biri sularını değiştirmiş. Çiçekleri açık. Hastanede bir tek onlar uyumuş gibi.'],
      [N, 'Telefonda hemşire “Gelebilir misiniz?” demişti. Neden demedi. Koridorda kimse koşmuyor. Kimse ağlamıyor. Bu iyi mi?'],
      [N, 'Yoğun bakımın camının önünde Hatice. Ayakta. Önlüğü yok. Bir palto. Koyu renk. Başında şal yok.'],
      [N, 'Ayakkabılarının burnunda kuru çamur. Hastanenin önü asfalt.'],
      [N, 'Seni görüyor. Gözü önce yüzüne, sonra ellerine, sonra kucağına gidiyor. Ne taşıdığına bakıyor. Neyi taşımadığına.'],
      [N, 'Bir adım atıyor. Sonra duruyor. Elini uzatıyor. Yanağındaki isi başparmağıyla siliyor. Çocukken yaptığı gibi. Tükürük yok bu sefer. Yalnızca başparmak.'],
      [N, 'Koridorun ucunda bir polis memuru oturuyor. Elinde bir defter. Hatice’nin ifadesini almış. Hatice sana bakmıyor. Camın öbür yanına bakıyor.', 'supheli_hatice'],
      [N, 'Memur kalkıp yanından geçiyor. “Gerekirse yine gelirim” diyor. Kime söylediği belli değil. Hatice başını sallamıyor bile.', 'supheli_hatice'],
      ['hatice', 'Komiser aradı. Çaydanlığı sen unutmuşsun. Öyle mi söyledin?', 'supheli_ocak'],
      ['hatice', 'Çaydanlığı ben koydum. Dün sabah. Altını ben kapattım. Ben kapattığımı bilirim {kh}.', 'supheli_ocak'],
      [N, 'Kapattıysa kim açtı? Hatice bunu söylemiyor. Sen de sormuyorsun.', 'supheli_ocak'],
      ['hatice', 'Ev?'],
      [N, '“Duvarlar ayakta” diyorsun.'],
      ['hatice', 'Hanımımın odası?'],
      [N, 'Başını iki yana sallıyorsun. Hatice camın öbür yanına dönüyor. Yatakta küçük bir yüz. Hatice’nin elleri paltosunun ceplerinde.'],
      [N, 'Bir cebin ucundan bir anahtar halkası sarkıyor. Hatice elini o cebe sokuyor. Halka içeri kayboluyor.'],
      [N, 'Hatice’nin halkası gece yalının askısında asılıydı. Sen gördün. Bu hangi halka?'],
      [N, 'Hatice’nin yüzü yorgun değil. Hatice hiç yorgun görünmez. Ama gözlerinin altı mor. Dudağının kenarında bir çizgi. Dün yoktu.'],
      [N, 'Elinin tersinde bir is lekesi. Silmiş, tam çıkmamış. Seninkinde de var. Senin elininki ateşten. Onunki?'],
      [N, 'Komiserin sesi kafanda: 22.30, 00.40. Yanındasın. Bir adım. Ne yapacaksın?']],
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
      [N, 'Benden önce biri gelmişti. Kamera 23.04’te bir kadın gösterdi. Hatice o kadın mı, ondan sonra gelen mi? Ya hiç gelmediyse? Sormuyorsun. Soramıyorsun.', 'hatice_soruldu'],
      [N, 'Hatice elini çekmiyor. Parmakları soğuk. Bir süre öyle duruyorsunuz. Camın öbür yanında monitör aynı ritimle ötüyor.', 'hatice_tutuldu'],
      ['hatice', 'Sormadın.', 'hatice_tutuldu'],
      [N, 'Sormuyorsun.', 'hatice_tutuldu'],
      ['hatice', 'Sorsaydın söylerdim belki. Sormadın. Bu daha zor {kh}.', 'hatice_tutuldu'],
      [N, 'Eli elinin içinde yavaş yavaş ısınıyor. Bırakmıyor. Kırk yılda ilk kez senin elini o tutmuyor. Sen onunkini tutuyorsun.', 'hatice_tutuldu'],
      [N, 'Hatice defterlerden birini alıyor. Sırtına bakıyor. Yılına. Geri koyuyor. Bir başkasını alıyor. Bir yılı arıyor gibi. Bulamıyor mu, bulmak mı istemiyor?', 'hatice_gosterildi'],
      [N, 'Hatice avucundaki yaldız parçasına bakıyor. “Babamın...” diyor. Cümleyi bitirmiyor. Hangi babasının?', 'hatice_gosterildi'],
      [N, 'Hatice tapuya bakıyor. Açmıyor. Malik hanesinde kimin yazdığını biliyor. “Babam bu kâğıt için yirmi yıl yürüdü” diyor. Kumkapı’ya. Her ayın birinde.', 'hatice_gosterildi'],
      [N, 'Hatice pirinç tekerleği avucunda çeviriyor. “Hanımım her pazar çalardı. Kimse dinlemezdi. Ben dinlerdim. Mutfaktan.”', 'hatice_gosterildi'],
      [N, 'Camın öbür yanında babaannenin eli çarşafın üstünde. Parmakları bir kere kıpırdıyor. Hatice de görüyor. İkiniz de bir şey demiyorsunuz.'],
      [N, 'Bir hemşire içeri giriyor. Serumu değiştiriyor. Babaannenin yüzüne eğilip bir şey söylüyor. Gülümsüyor. Çıkıyor. Kapıyı arkasından kapatmıyor.'],
      [N, 'Yoğun bakımın kapısı açılıyor. Dr. Aylin. Maskesini indiriyor. Yüzünden yine bir şey okunmuyor.'],
      [N, 'Önce sana bakıyor. Yüzündeki ise. Ellerine. Sonra Hatice’ye. Hatice’nin ayakkabılarına mı baktı? Bir saniye. Belki daha az.'],
      [N, 'Üç gün önce de böyle açılmıştı bu kapı. İlk kelime “Maalesef” olmuştu. Bu sefer ilk kelime ne olacak?'],
      ['doktor', 'Sakinleştiriciyi sabah kestik. Gözlerini kırpıyor. Elimi sıktı. Bir isim söyledi.'],
      [N, '“Hangi ismi?” diyorsun. Doktor ikinize bakıyor. Cevap vermiyor.'],
      [N, 'Hatice paltosunu çıkarıyor. Katlıyor. Kolunun üstüne alıyor. Saçını düzeltiyor. Bir hanımın odasına girecek bir kalfa gibi. Kırk yıllık bir hazırlık.'],
      ['doktor', 'Konuşmak istiyor. Bunu açık söyleyeyim: ilk sözleri karışık olabilir. Saati, yeri karıştırabilir. Eskiyi yeni sanabilir. Düzeltmeyin. Dinleyin.'],
      [N, 'Eskiyi yeni sanabilir. Hatice başını önüne eğiyor. Elini kolundaki paltonun cebine sokuyor. Cepte bir yumruk.'],
      ['doktor', 'Yanına bir kişi alabilirim. Şimdilik bir kişi. Yorulmasın.'],
      [N, 'Yanında bir kişi gelebilir. Ambulanstaki görevli de böyle demişti. O gece ambulansa sen binmiştin. “Masayı ben kurdurdum” cümlesini sen duymuştun.', 'duydu_sen'],
      [N, 'Yanında bir kişi gelebilir. Ambulanstaki görevli de böyle demişti. O gece Hatice binmişti. Yolda ne duyduğunu bugüne kadar söylemedi.', 'duydu_hatice'],
      [N, 'Yanında bir kişi gelebilir. Ambulanstaki görevli de böyle demişti. O gece Kenan binmişti. “Bir şey demedi” demişti. Çok hızlı.', 'duydu_kenan'],
      [N, 'Koridorun sonundaki pencereden güneş giriyor. Yerdeki karolara uzun bir dikdörtgen çiziyor. Hatice’nin ayakları o dikdörtgenin içinde. Seninkiler dışında.'],
      [N, 'Hatice bir adım atıyor. Duruyor. Sana bakıyor. Bu sabah ilk kez sana bakıyor. Kim girecek?']],
      ipucu: 'Babaannen gözünü açtığında ilk kimi göreceği, ilk kime konuşacağını belirler. Söyleyeceği şey değişmez. Kimin önünde söyleyeceği değişir.',
      choices: [
        { t: '“Ben gireyim.”', to: 'son', set: 'ilk_sen', guven: { muzeyyen: +1 }, toast: 'Hatice kapının eşiğinde kaldı.' },
        { t: '“Hatice girsin. Kırk yıldır ilk o görüyor.”', to: 'son', set: 'ilk_hatice', guven: { hatice: +1 }, toast: 'Hatice paltosunu çıkardı. Sandalyeye bıraktı.' },
        { t: '“İkimiz. Bu sefer ikimiz.”', to: 'son', set: 'ilk_birlikte', toast: 'Dr. Aylin bir şey diyecekti. Kapıyı tuttu.' }] },

    // ---------- Son ----------
    son: { set: 'hastane', bolum: 'Yoğun bakım · 08.40', mood: 'safak', on: ['muzeyyen', 'hatice'], son: true, lines: [
      [N, 'Oda. Monitörün sesi. Perdeler yarı açık. Boğaz görünmüyor. Karşı binanın duvarı. Duvara sabah güneşi vurmuş.'],
      [N, 'Dezenfektan kokusu. Duman kokusu onu bastırıyor. Kapıdan girer girmez odaya sizin geceniz giriyor.'],
      [N, 'İçeri sen giriyorsun. Kapı arkanda kapanmıyor. Hatice eşikte. Bir adım geride. Bir adım içeride değil.', 'ilk_sen'],
      [N, 'Yatağın yanındaki sandalyeye oturmuyorsun. Ayakta duruyorsun. Babaannenin yanında oturulmaz; o oturmanı söyler. Söylemedi daha.', 'ilk_sen'],
      [N, 'Hatice giriyor. Sen kapıdasın. Doktor kapıyı kapatmıyor. Hatice yatağın ayak ucunda duruyor. Babaannenin ayaklarının çarşafını düzeltiyor. Kırk yıllık bir hareket.', 'ilk_hatice'],
      [N, 'Sen eşikte bekliyorsun. Doktor yanında. Bir dakika. Sonra başıyla içeriyi gösteriyor. Bir şey demiyor. Giriyorsun. Yatağın öbür yanına.', 'ilk_hatice'],
      [N, 'İkiniz giriyorsunuz. Doktor bir şey demiyor. Hatice yatağın bir yanında, sen öbür yanında.', 'ilk_birlikte'],
      [N, 'Doktor kapıyı arkanızdan kapatıyor. Camın öbür yanında duruyor. Kollarını kavuşturmuş. Kuralı sizin için çiğnedi. Neden?', 'ilk_birlikte'],
      [N, 'Babaannenin yüzü yastıkta küçük. Topuzu çözülmüş. Beyaz saçları yastığa dökülmüş. Onu hiç böyle görmemiştin.'],
      [N, 'Komodinde bir bardak su. Bir pipet. Alyansı yok; torbada, Hatice’de. Bileğinde hastanenin beyaz bileziği. Üstünde adı. Doğum yılı. Kırk iki yıl önce o gece kaç yaşındaydı?'],
      [N, 'Kirpikleri beyaz. Onları da hiç fark etmemiştin. Okul sabahları yakanı düzelten kadının kirpikleri.'],
      [N, 'Burun kanatları kıpırdıyor. Duman kokusu. Senin üstündeki. Hatice’nin üstündeki. İkinizden aynı koku geliyor.'],
      [N, 'Göz kapakları kıpırdıyor. Hemşirenin dediği gibi. Bu sefer kıpırdamaya devam ediyor.'],
      [N, 'Monitörün çizgisi bir tepe yapıyor. Bir tepe daha. Hatice nefesini tutuyor. Sen de tutuyorsun. Kimse bırakmıyor.'],
      [N, 'Dışarıda bir sedye geçiyor. Tekerleği gıcırdıyor. Babaannenin kaşları bir kere çatılıyor. Hep yağlanmamış tekerleklere kızardı.'],
      [N, 'Hatice kıpırdamıyor. Paltosu kolundan kayıyor. Tutmuyor. Palto yere düşüyor. Cebinden bir anahtar halkasının sesi. Kimse eğilmiyor.'],
      [N, 'Parmakları çarşafın üstünde bir şey arıyor. Bir kalem mi? Bir el mi?'],
      [N, 'Kucağındaki defterlerden biri komodine değiyor. Kuru bir ses. Babaannenin parmakları duruyor.', 'kurtar_gunluk'],
      [N, 'Avucundaki yaldız parçası çarşafa değiyor. Babaannenin parmakları onun kenarını buluyor. Duruyor.', 'kurtar_portre'],
      [N, 'Eğiliyorsun. Göğsündeki tapu hışırdıyor. Babaannenin parmakları duruyor.', 'kurtar_tapu'],
      [N, 'Cebindeki pirinç tekerlek yatağın demirine çarpıyor. İnce bir ses. Babaannenin parmakları duruyor.', 'kurtar_piyano'],
      [N, 'Gözlerini açıyor. Önce tavana bakıyor. Sonra sana. Sonra Hatice’ye. Sonra yine sana. Kimseyi aramıyor. İkinizi de buluyor.'],
      [N, 'Dudakları kuru. Suya uzanıyorsun. Babaannen başını hafifçe çeviriyor. Su istemiyor.'],
      [N, 'Elini kaldırıyor. Yarıya kadar. Seninkini buluyor. Kemikli, sıcak parmaklar. Gözü Hatice’de. Hatice bir adım yaklaşıyor.'],
      [N, 'Monitör bir kere hızlanıyor. Sonra eski ritmine dönüyor.'],
      [N, 'Yerdeki paltoya bakıyor. Sonra senin ellerine, kurumuş kana, ise. Sonra Hatice’nin ellerine. Gözleri bir şey sayıyor. Ne sayıyor?'],
      [N, 'Yutkunuyor. Bir kere. İki kere. Ses gelmiyor. Sonra geliyor. Kısık. Kırk iki yıl kullanılmamış bir ses gibi.'],
      ['muzeyyen', 'Size bir şey itiraf edeceğim.']],
      gelecek: 'Gelecek bölümde: Müzeyyen. 1984’ü ve ondan sonraki kırk iki yılı bu kez babaannenin gözünden oynayacaksın.' }
  }
};
