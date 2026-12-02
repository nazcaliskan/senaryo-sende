import { N } from '../_ortak.js';

// Demli Mesai · Sezonluk dizi · Bölüm 4: "Yazıcıdaki İz"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: sokak (Karaköy, cumartesi sabahı), ofis (boş ofis, cumartesi; pazartesi-salı), ev (pazar), resmi_daire (tapu müdürlüğü, pazartesi sabahı).
// Okunan önceki bayraklar: mesaj_kaan / mesaj_arda / mesaj_defne, ittifak / tek_basina / ittifak_sart, bes_kopya, kaan_sor_geri,
//   arda_foto / arda_inan / arda_suphe, itiraf_arda, kpss_kayit / kpss_ret / kpss_baba, anneye_yalan, gece_kaan, nurten_kayit, selmaya_git,
//   defne_savun, kredi_defne, fikir_tolga.
// Delil: yazici_kaydi (m1'de yazıcının iş geçmişine bakarak ya da m6'da Selma Hanım'dan kaydı isteyerek).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   kaana_goster / kendimiz / ozan_bulus      Ozan'ın mesajıyla ne yapılacağı
//   yazici_bak / plaket_gor / cop_bak         cumartesi ofiste nereye baktın (plaket_gor: Tolga'nın 2015 Yalınkat plaketini gördün)
//   kaan_anne_git / kaan_neden / kaan_saka2   Kaan'ın annesinin araması
//   baba_cizim / baba_memur / baba_sus        babanın gazete kenarındaki çizimleri
//   arda_iceri / arda_merdiven / arda_gonder  Arda kapıda
//   tapu_tanis / tapu_kac / tapu_acik         tapu müdürüyle tanışma
//   selma_ozan / selma_yazici / selma_bekle   Selma Hanım'a ne anlattın
//   tolga_anlat / tolga_sakla / tolga_yalan   Tolga'nın merakı
//   supheli_kaan / supheli_tolga / supheli_yok   şimdilik kimden şüpheleniyorsun
// Kanon: Yazıcı kaydı: perşembe 19.42, kullanıcı "misafir", dosya Yalinkat_On_Sunum_v3, 5 kopya x 32 sayfa, hata yok (kâğıt sıkışması kaydı yok).
//   Tolga'nın plaketi: "Yılın Metni 2015 · Yalınkat Çay · Bir Bardak Yeter". Tolga Feride'yi on yıldır tanır.
//   Arda'nın bulduğu Parlak klasörü: "Kaynak_K" (kırmızı ringa; K = Kavanoz, 6. bölümde anlaşılır).
//   Bitiş: salı sabahı Selma'nın kavanoz okumasında imzasız bir çıktı: Cem Parlak'ın hikâyesi, Levent'te iki bardak ve Kaan'ın kırmızı kalemi, "Yakında büyük transfer."

export const cast = {};

export const bolum4 = {
  start: 'm0',
  nodes: {
    m0: { set: 'sokak', bolum: 'Bölüm 4 · Yazıcıdaki İz', on: ['defne'], lines: [
      [N, 'Cumartesi sabahı Karaköy bambaşka bir şehir: kepenkler yarı açık, kaldırımlar ıslak, balıkçılar henüz uyanmamış. Köprünün başında ise termosuyla Defne seni bekliyor, telefonunda Ozan’ın mesajı açık; o hiç uyumamış gibi.'],
      [N, 'Saat dokuz ve gökyüzü gri, yağacak gibi duruyor ama naz yapıyor. Martılar köprünün korkuluklarına sıralanmış, rüzgâra karşı gözlerini kısmışlar; sabah toplantısına gelmiş memurlar gibi.'],
      [N, 'Dün gece Defne’ye cevap veren sendin: dokuzda Köprü. Defne söz verdiği gibi iki kişilik termosuyla burada, bir de elinde bir dosya; dosyasız bir Defne zaten düşünülemez.', 'mesaj_defne'],
      [N, 'Dün gece Kaan’a “Geleceğim” yazdın ve elinde bir poşet susamlı simit var. Ama ofise çıkmadan Defne’nin mesajı geldi: “Köprü. Beş dakika. Lütfen.”', 'mesaj_kaan'],
      [N, 'Dün gece Arda’ya yazmıştın ve bu sabah ondan ses yok. Ama Defne’nin mesajı yedide geldi: “Köprüdeyim. Beklerim.” Ve gerçekten bekliyor.', 'mesaj_arda'],
      ['defne', 'Gece hiç uyumadım. Bütün gece Ozan’ın mesajını okudum. “Gönderen sizin müşteriyi ilk günden biliyormuş.” Ne demek bu? Hangi ilk gün?'],
      [N, 'Defne termosun kapağına çay döküp sana uzatıyor; tarçın kokuyor. Ellerinin üstünde mürekkep var, bütün gece bir şeyler yazmış. Dosyayı açınca içinden el yazısıyla bir liste çıkıyor.'],
      [N, 'Listenin başlığı: “Perşembe, 19.00-22.00.” Altında isimler, saatler, oklar: Kaan 22.30’a kadar ofiste, Defne 21.30, sen 21.30, Tolga 19.50, Nurten 19.30, Selma 18.00’de çıkmış. Defne’nin elinde sorgu odası bile bir tabloya dönüşür.'],
      ['defne', 'Benim bildiğim bu kadar. Ama Ozan’ın “ilk günden” dediği şey beni rahatsız ediyor. Biz bu müşteriyi bir haftadır biliyoruz. Kim daha önceden biliyordu?'],
      [N, 'Ortak olmayı kabul etmiştin. Defne listenin altına bir satır eklemiş: “Ortak notları.” Altında senin adın, onun adı, arasında bir artı.', 'ittifak'],
      [N, 'Ortak oldunuz ama şartlıydı. Defne kendi şartına uydu ve Ozan’ı sana gösterdi; şimdi sıranın sende olduğu gözlerinden okunuyor.', 'ittifak_sart'],
      [N, 'Ortaklığı reddetmiştin, Defne yine de burada. Yalnız olan kaybeder demişti; şimdi bunu kanıtlamak ister gibi duruyor.', 'tek_basina'],
      [N, 'Telefonun titriyor. Kaan: “Ofisteyim. Kapı açık. Brif’i ben besledim, Nurten Abla’ya söyleme.” Defne mesajı görünce bir kaşını kaldırıyor.'],
      ['defne', 'Kaan ofiste. Cumartesi. Yalnız. Ya bulmaya çalışıyor ya da silmeye. Hangisi? Ozan’ın mesajını ona gösterelim mi? Yoksa önce kendimiz mi bakalım? Bir de... Ozan’la buluşabilirim. Ama nefret ederim.'],
      [N, 'Defne’nin üç seçeneği masada; yani köprünün korkuluğunda. Bir martı korkuluğun üstünde yürüyerek size yaklaşıyor ve termosa göz koyuyor; o da toplantıya katılmak istiyor.']],
      ipucu: 'Bir kanıtı kime gösterdiğin, onu kimin kanıtı yapar. Bazen önce kendi gözünle bakmak gerekir; bazen bir yabancıya sormak.',
      choices: [
        { t: '“Kaan’a gösterelim. Bu onun da derdi.”', to: 'm0b', set: 'kaana_goster', guven: { kaan: +1 } },
        { t: '“Önce kendimiz bakalım. Ofise çıkıp yazıcıya bakarız.”', to: 'm0b', set: 'kendimiz', guven: { defne: +1 } },
        { t: '“Ozan’la buluş. Kimden aldığını sor. Ben yanında olurum.”', to: 'm0b', set: 'ozan_bulus', guven: { defne: -1 } }] },

    m0b: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Defne yavaşça başını sallıyor. “Peki. Ama ben anlatırım. Benim kuzenim.” Termosu kapatıyor ve ikiniz hanın kapısına yürüyorsunuz.', 'kaana_goster'],
      [N, 'Defne dudaklarında kısa bir gülümsemeyle bakıyor. “Ben de öyle diyecektim” diyor. “Ama sen söyleyince daha iyi oldu. Ortaklık böyle bir şey olmalı.”', 'kendimiz'],
      [N, 'Defne’nin yüzü buruşuyor. “Ozan” diyor, acı bir ilaç yutar gibi. Telefonunu çıkarıp bir mesaj yazıyor, siliyor, yeniden yazıp gönderiyor. “Pazartesi akşamı. Nişantaşı. Sen de geliyorsun. Söz verdin.”', 'ozan_bulus'],
      [N, 'Hanın kapısı aralık, içeride merdivenin ışığı yanık. Seksen altı basamak cumartesi sabahı başka türlü yankılanıyor; sizin ayak seslerinizden başka ses yok.'],
      [N, 'Üçüncü katta dövme stüdyosunun kapısı kapalı. İkinci katta avukatın kapısındaki paspasta “Hoş Geldiniz” yazıyor, ama harflerin yarısı silinmiş; hoş gelmenin de bir zaman aşımı var demek.'],
      [N, 'Dördüncü katın mavi kapısı ardına kadar açık ve içeriden plak cızırtılı eski bir Türkçe şarkı geliyor. Kaan’ın telefonundan mı? Kaan’ın nostaljik bir tarafı olduğunu kim tahmin ederdi?']],
      next: 'm1' },

    m1: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'Kaan’ı bir kez ceketsiz görmüştün; bu sabah kolları ellerinin yarısını kapatan gri bir kapüşonlu giymiş. Saçı ıslak, tıraşsız, masasının üstünde bağdaş kurmuş; ayağında Selma Hanım’ın terlikleri var.'],
      [N, 'Brif onun dizinde. Kaan kediyi okşarken telefonundan eski şarkı çalıyor ve sizi görünce müziği kısmıyor bile; yalnızca başını kaldırıyor.'],
      ['kaan', 'İkiniz birden. Cumartesi. Ya beni yakalamaya geldiniz ya da yardıma. İkisi de olur. Simit var mı?'],
      [N, 'Simit poşetini uzatıyorsun. Kaan bir tane alıp ikiye bölüyor ve yarısını Brif’e koklatıyor; Brif burun kıvırıyor, Kaan da ikinci yarıyı kendisi yiyor. Kedi reddetti, sahibi kabul etti; adil bir anlaşma.', 'mesaj_kaan'],
      [N, 'Kaan elini uzatıyor ama elin boş. “Peki” diyor. “Simitsiz yardım. En zoru.”', '!mesaj_kaan'],
      [N, 'Defne telefonunu çıkarıp Ozan’ın mesajını Kaan’a uzatıyor. Kaan uzun uzun okuyor; yüzü önce kararıyor, sonra sakinleşiyor.', 'kaana_goster'],
      ['kaan', 'v3 tarama. Kâğıt. Biliyordum. Ama “müşteriyi ilk günden biliyormuş” ne demek? Feride Hanım’ı bu ofiste benden önce tanıyan biri mi?', 'kaana_goster'],
      [N, 'Defne telefonunu cebinde tutuyor ve Kaan’a göstermiyor; merdivende böyle konuştunuz, önce kendiniz bakacaksınız. Kaan da hiçbir şey sormuyor; belki hissediyor, belki umursamıyor.', 'kendimiz'],
      [N, 'Defne pazartesi akşamı Ozan’la buluşacak ve Kaan’a bundan söz etmiyorsunuz; sır bir kat daha kalınlaşıyor, kışlık yorgan gibi.', 'ozan_bulus'],
      [N, 'Kaan masasından inip Brif’i yere bırakıyor ve panonun önüne gidiyor. Dünkü liste orada iğneli: dört isim, bir soru işareti.'],
      [N, 'Listenin altında kırmızı büyük harflerle yazıyor: BEŞİNCİ KOPYA. Dün akşam senin söylediğin, Kaan’ın yazdığı.', 'bes_kopya'],
      ['kaan', 'Selma’nın bilgisayarı kilitli. Yazıcı kaydı orada. Pazartesiye kadar açamam; Selma pazar günleri telefona bakmaz, yirmi beş yıldır. Ben de burada oturmuş kedi seviyorum.'],
      [N, 'Ofisin üç köşesi var ve üçü de bir şey saklıyor gibi: köşedeki yazıcı, kendi küçük ekranı ve menüsüyle; mutfağın yanındaki kâğıt kutusu, imha edilmeyen, yalnızca atılan kâğıtlarla; bir de Tolga’nın dağınık, tozlu plaketli masası.'],
      [N, 'Defne yazıcıya, Kaan kâğıt kutusuna, sen Tolga’nın masasına bakıyorsun; üçünüz de aynı anda aynı şeyi düşünüyorsunuz: nereden başlamalı?'],
      ['defne', 'Yazıcıların kendi hafızası olur. Babamın eczanesindeki yazıcı her reçeteyi hatırlar. Belki bu da hatırlar.'],
      ['kaan', 'Kâğıt sıkıştı, dedi Tolga. Sıkışan sayfa kutuya atılır. Temizlikçi cuma akşamı geliyor ama kutuyu boşaltmaz, Nurten Abla izin vermez, “geri dönüşüm” diyor.'],
      [N, 'Tolga’nın masası kimsenin dokunmadığı bir yer; on dört yıllık bir abi masası. Ona dokunmak bir sınırı geçmek demek, hem de pasaportsuz.']],
      ipucu: 'Bir makinenin hafızası, bir insanınkinden dürüsttür. Ama bir insanın masası, makinenin hiç bilmediği şeyleri bilir.',
      choices: [
        { t: 'Yazıcının menüsünü aç. İş geçmişine bak.', to: 'm1b', set: 'yazici_bak', delil: 'yazici_kaydi', guven: { defne: +1 } },
        { t: 'Tolga’nın masasına git. Yalnızca bakmak için.', to: 'm1b', set: 'plaket_gor', guven: { kaan: -1 } },
        { t: 'Kâğıt kutusunu karıştır. Sıkışan sayfayı ara.', to: 'm1b', set: 'cop_bak', guven: { kaan: +1 } }] },

    m1b: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'Yazıcının ekranına dokunuyorsun: menü, ayarlar, iş geçmişi ve “Yönetici şifresi gerekli.” Defne omzunun üstünden bakıyor. “1907 misafir şifresi. Yönetici?” Kaan arkadan sesleniyor: “Dene: 0000. Kimse değiştirmez.” Siber güvenlik, Kavanoz usulü.', 'yazici_bak'],
      [N, 'Açılıyor ve liste uzun: her satırda bir tarih, bir saat, bir kullanıcı, bir dosya adı, bir sayı. Parmağınla perşembeye iniyorsun; saat on dokuz kırk iki.', 'yazici_bak'],
      [N, '“Perşembe, 19.42. Kullanıcı: misafir. Dosya: Yalinkat_On_Sunum_v3. Kopya: 5. Sayfa: 32. Durum: tamamlandı.” Hata yok, sıkışma yok, test sayfası yok. Beş kopya, eksiksiz.', 'yazici_bak'],
      ['kaan', 'Beş. Dört dedim. Dört istedim. Tolga basıyordu. Ama misafir kullanıcıyla herkes basabilir. Tolga’nın kendi şifresi var, neden misafirden bastı? Ya da biri onun gönderdiğini mi değiştirdi?', 'yazici_bak'],
      [N, 'Defne ekranın fotoğrafını iki kez çekiyor, sonra parlayan gözlerle sana dönüyor. “Kanıt” diyor. “İlk gerçek kanıt.” Sesi doğum günü hediyesi açan birinin sesi gibi.', 'yazici_bak'],
      [N, 'Tolga’nın masasına gidiyorsun ama kâğıtlara dokunmuyorsun, yalnızca bakıyorsun: simit poşetleri, eski dergiler, bir yığın karalama. Kupası yok; evine götürmüş.', 'plaket_gor'],
      [N, 'Plaketin tozunu parmağınla siliyorsun ve altındaki yazı parlıyor: “Yılın Metni 2015. Yalınkat Çay. ‘Bir Bardak Yeter.’ Tolga Erdem.”', 'plaket_gor'],
      [N, 'Yalınkat, on yıl önce. Tolga bu müşteriyle on yıl önce çalışmış, Feride Hanım’ı tanıyor. Nurten Abla’nın duyduğu merdiven kavgasında “Bu müşteri benim de müşterim” demişti.', 'plaket_gor'],
      ['kaan', 'Ne yapıyorsun? O Tolga’nın masası. Dokunma. Ne kadar kızgın olursam olayım, bir adamın masası onun evidir. Bırak.', 'plaket_gor'],
      [N, 'Kaan’ın sesi sert ve elini plaketten çekiyorsun. Ama yazıyı unutmuyorsun: “Müşteriyi ilk günden biliyormuş.”', 'plaket_gor'],
      [N, 'Kâğıt kutusu mutfağın yanında; mavi, plastik, ağzına kadar dolu. Kaan’la birlikte kutuyu yere devirip kâğıtları tek tek açıyorsunuz ve Defne yanınıza diz çöküyor; cumartesi sabahı çöp arkeolojisi.', 'cop_bak'],
      [N, 'Eski çıktılar, menüler, Nurten Abla’nın hesap tabloları. Bir saatte kutunun dibini buluyorsunuz; ne sıkışmış bir sayfa var, ne buruşmuş bir sayfa, ne de Yalınkat yazan herhangi bir şey.', 'cop_bak'],
      ['kaan', 'Hiç sıkışma olmamış o zaman. Ya da sıkışan sayfa buraya atılmamış. Bir kâğıt kendi kendine kaybolmaz.', 'cop_bak'],
      [N, 'Kaan kâğıtların ortasında yerde oturuyor ve saçına bir zımba teli takılmış. Gülmemek için dudağını ısırıyorsun; Kaan görüyor. “Söyle” diyor. Söylüyorsun. Kaan zımba telini çıkarıyor ve ilk kez gerçekten gülüyor.', 'cop_bak'],
      [N, 'Saat on birde yağmur nihayet kararını veriyor. Pencerelere ince ince vuruyor ve Haliç bir sis tülünün arkasında kayboluyor.']],
      next: 'm2' },

    m2: { set: 'ofis', mood: 'yagmur', on: ['kaan', 'defne'], lines: [
      [N, 'Üçünüz Demlik’in halısında oturuyorsunuz; ortada bir poşet simit, Defne’nin termosu ve Brif. Yağmur cama vuruyor, ofisin ışıklarından yalnızca biri yanık.'],
      [N, 'Defne Selma Hanım gibi ayakkabılarını çıkarmış. “Fikir ayaktan girer” diyor gülümseyerek. Kaan da çıkarıyor, sen de; halının üstünde üç çift çorap. Kaan’ın çoraplarından biri lacivert, biri siyah.'],
      ['defne', 'Kaan Bey, çoraplarınız farklı.'],
      ['kaan', 'Kaan. Cumartesi Bey yok. Ve evet, farklı. Bilerek. Biri pazartesi, biri cuma. Böylece hafta ortası olur.'],
      [N, 'Defne gülüyor; Kaan’ın yanında ilk kez. Sonra eli ağzına gidiyor, rakip olduğunu hatırlamış gibi, ama eli iniyor. Yağmur sesi her şeyi yumuşatıyor, rekabeti bile.'],
      [N, 'Kaan’ın telefonu titriyor ve ekranda bir isim beliriyor: “Annem.” Kaan ekrana bakıyor, telefon titremeye devam ediyor; sonunda telefonu yüzüstü çeviriyor ve titreme halının içinde boğuluyor.'],
      [N, 'Kimse bir şey söylemiyor ve telefon susuyor. Sonra bir mesaj sesi geliyor; Kaan bakmıyor. Bir simidi ikiye bölüp yarısını kime uzattığına bakmadan uzatıyor.'],
      ['kaan', 'Pazar kahvaltısı. Her cumartesi arar, yarın gel diye. Üç yıldır gitmiyorum. Babamla... konuşmuyoruz. Babam bankacı. Benim reklamcı olmamı hâlâ bir tür hastalık sanıyor. Geçici.'],
      [N, 'Kaan bunu söylerken simit kırıntılarını halıdan tek tek topluyor; gözleri halıda, her kırıntıyı avucunun içinde biriktiriyor.'],
      [N, 'Annen KPSS kitabını çantana koymuştu; Kaan’ın babası ise onun işini hâlâ bir hastalık sanıyor. Ofiste kimse kimsenin evini bilmiyor, ama herkes bir evden geliyor.', 'kpss_canta'],
      [N, 'Kaan’ın annesi her cumartesi arıyor, seninki her gün on iki buçukta. Ama Kaan’ınki hâlâ arıyor; üç yıldır.'],
      [N, 'Defne önce sana, sonra Kaan’a bakıyor ve yavaşça termosunu alıp kalkıyor. “Mutfağa gidiyorum” diyor. “Çay tazelerim. Uzun sürebilir. Ocak kırık.” Çıkarken kapıyı aralık bırakıyor; incelik, Defne usulü.'],
      [N, 'Kaan’la yalnızsınız. Yağmur yağıyor, Brif aranızda kuyruğunu dizine dolamış. Halının üstünde yüzüstü duran telefonun kenarından ışık sızıyor: bir mesaj daha.']],
      ipucu: 'Kaan bir kapı araladı. İçeri girmek de, kapıyı kibarca kapatmak da bir şey söyler. Gülmek bazen en iyi kapıdır.',
      choices: [
        { t: '“Git yarın. Bir simit al, kapıyı çal. Üç yıl yeter.”', to: 'm2b', set: 'kaan_anne_git', guven: { kaan: +1 } },
        { t: '“Neden? Gerçekten neden? Yalnızca reklam yüzünden mi?”', to: 'm2b', set: 'kaan_neden', guven: { kaan: +1 } },
        { t: '“Babana çay ocağını sat. Bir cümleyle. Kırmızı kalemle.”', to: 'm2b', set: 'kaan_saka2', guven: { defne: +1 } }] },

    m2b: { set: 'ofis', mood: 'yagmur', on: ['kaan'], lines: [
      [N, 'Kaan sana uzun uzun bakıyor, sonra telefonu çevirip mesajı okuyor. Annesi yazmış: “Menemen yapacağım. Sen severdin.” Kaan’ın çenesi kasılıyor, sonra gevşiyor.', 'kaan_anne_git'],
      ['kaan', 'Menemen. Soğanlı. Babam soğansız sever, annem her pazar iki tava yapar. Üç yıldır iki tava. Birini kim yiyor acaba?', 'kaan_anne_git'],
      [N, 'Kaan telefonu alıp bir şey yazıyor ve gönderiyor. Ekranı göstermiyor, ama yüzündeki ifade bir şey söylüyor: belki yarın bir kapı çalınacak.', 'kaan_anne_git'],
      [N, 'Kaan bir süre susup Brif’in kulağının arkasını kaşıyor, kedi mırlıyor. Sonra konuşuyor; yavaş, kelimeleri birer birer yerine koyarak.', 'kaan_neden'],
      ['kaan', 'Ağabeyim vardı. Bankacı oldu, babam gibi. Sonra bir gün bir otobüse binip gitti. Kanada. Babam benden ağabeyimin olmadığı her şeyi istedi. Ben de ağabeyimin olmadığı her şeyi oldum. Bilerek.', 'kaan_neden'],
      [N, 'Bunu kimseye anlatmamış; bunu sesindeki çatlaktan anlıyorsun, bir kelime takılıyor, bir kelime düşüyor. Bitirince başını kaldırıp yorgun bir gülümsemeyle bakıyor. “Bu da mezarlığa” diyor.', 'kaan_neden'],
      [N, 'Kaan bir an donuyor, sonra önce burnundan, sonra bütün yüzüyle gülmeye başlıyor. Kırmızı kalemi çıkarıp bir peçeteye bir şey yazıyor ve sana gösteriyor.', 'kaan_saka2'],
      [N, 'Peçetede yazıyor: “Baba. Oğlun kırık ama çalışıyor. K.” Kaan peçeteyi katlayıp cebine koyuyor; mezarlığa değil.', 'kaan_saka2'],
      ['kaan', 'Bunu göndermeyeceğim. Ama saklayacağım. Bir gün belki.', 'kaan_saka2'],
      [N, 'Defne elinde buharı tüten termosla mutfaktan dönüyor ve kapıda durup size bakıyor; aranızdaki mesafeye, kedinin üstünde buluşan ellerinize. Hiçbir şey demeden çayları dolduruyor, ama bir yapışkan nota ihtiyacı varmış gibi görünüyor.'],
      [N, 'Saat birde yağmur diniyor ve Haliç yeniden görünüyor; ıslak, parlak, gri. Kaan pencereyi açınca içeri tuz, toprak ve kızarmış ekmek kokusu giriyor. Feride Hanım’ın dedesi de pencereyi açarmış; çay dışarıyı da içine almalı.'],
      ['kaan', 'Pazartesi Selma’nın kaydına bakacağım. Elimizde ne varsa onunla gideceğiz. Siz de pazar günü dinlenin. Ciddiyim. Bir gün ofisten uzak durun. Ben duramam ama siz durun.']],
      next: 'm3' },

    m3: { set: 'ev', on: ['baba'], lines: [
      [N, 'Pazar sabahı annen evde yok; komşunun altın gününde, bu ay sıra Nermin Hanım’da. Ev sessiz, yalnızca mutfakta çaydanlığın kısık fokurtusu ve salondan babanın gazete hışırtısı geliyor.'],
      [N, 'Baban pijamasının üstüne hırkasını giymiş, gözlüğü burnunun ucunda. Masada iki gazete, bir kalem ve üstünde ince bir zar bağlamış soğuk bir bardak çay var.'],
      [N, 'Yanına oturuyorsun. Baban başını kaldırmıyor ama gazeteyi sana doğru biraz kaydırıyor; bu, babanın kırk yıllık “otur” deme biçimi.'],
      [N, 'Gazetenin kenarlarındaki boşluklarda bir şey dikkatini çekiyor: kurşun kalemle küçük çizimler. Burnu kocaman bir bakan, bacakları upuzun bir futbolcu ve bir köşede kendi kendine konuşan bir martı.'],
      [N, 'Çizimler iyi, gerçekten iyi. Birkaç çizgiyle bir yüzün bütün kibri yakalanmış; bakanın gözlüğü yamuk, futbolcunun saçı rüzgârda bayrak gibi dalgalanıyor.'],
      [N, 'Baban baktığını fark edip gazeteyi hafifçe çekiyor, sonra bırakıyor; çekmekten vazgeçiyor.'],
      ['baba', 'Boş vakit. Emekli adamın işi. Gazete okurken elim durmuyor. Annen kızar, gazeteyi kirletiyorsun diye. Ben de kenarlara çiziyorum, haberlere değil.'],
      [N, 'Kitap babanın komodininde, gazetenin altından çıktığı günden beri orada duruyor. Babanın üç soru çözüp ikisini bildiği o kitap; sayfalarının arasında bir kalem var.', 'kpss_baba'],
      [N, 'Annen senin adına başvuruyu yaptı ve onay kâğıdı buzdolabının kapağında bir mıknatısla asılı. Baban arada bir ona, sonra sana bakıyor.', 'kpss_kayit'],
      [N, 'Kaydolmayacağını söylediğin günden beri annen babana daha çok, sana daha az konuşuyor ve baban bunu biliyor. Sana bir bardak çayı ağzına kadar dolduruyor, tıpkı annenin yaptığı gibi.', 'kpss_ret'],
      [N, 'Baban spor sayfasında, bir maç fotoğrafının yanında yeni bir çizime başlıyor. Bu sefer bir yüz değil, kalem tutan bir el; kalemin ucundan çıkan bir çizgi sayfanın dışına doğru gidiyor.'],
      [N, 'Pencereden pazar sesleri geliyor: bir seyyar satıcı “Kiraz, kiraz!” diye bağırıyor, bir çocuk bisiklet zilini çalıyor, karşı balkonda biri halı silkeliyor. Evin içi ise kırk yıllık bir sessizlik.'],
      [N, 'Elinin altındaki kâğıda bakıyorsun ve bir şey soracaksın. Ne?']],
      ipucu: 'Babanın kenarlara çizdikleri, sayfanın ortasına yazılmayan şeyler. Bazı sorular bir kapıyı açar, bazı sessizlikler bir kapıyı korur.',
      choices: [
        { t: '“Baba, bunları ne zamandır çiziyorsun?”', to: 'm3b', set: 'baba_cizim', guven: { anne: -1 } },
        { t: '“Baba, sen olsan memur mu olurdun, reklamcı mı?”', to: 'm3b', set: 'baba_memur', guven: { anne: +1 } },
        { t: 'Bir şey sorma. Kalemi al, onun çizdiği martının yanına bir tane daha çiz.', to: 'm3b', set: 'baba_sus' }] },

    m3b: { set: 'ev', on: ['baba'], lines: [
      [N, 'Baban kalemi bırakıyor, gözlüğünü çıkarıp hırkasının ucuyla siliyor ve uzun süre bir şey demiyor.', 'baba_cizim'],
      ['baba', 'On altı yaşımdan beri. Bir mizah dergisine yollamıştım bir tane. Cevap geldi; gel, dediler. Dedemin dükkânının arkasındaki odada üç gün düşündüm. Sonra PTT’nin sınavına girdim. Dedem “Devlet kapısı” dedi. Annen de şimdi aynı şeyi diyor.', 'baba_cizim'],
      [N, 'Baban gözlüğünü takıp gazeteyi önce ortadan, sonra köşeden katlıyor. “Annene söyleme” diyor. “Bilmiyor. Kırk yıldır bilmiyor.” Kalkıp mutfağa gidiyor ve çaydanlığın sesi yükseliyor.', 'baba_cizim'],
      [N, 'Baban seni uzun uzun süzüyor, sonra gazetenin kenarındaki ele bir çizgi ekliyor; elin parmakları açılıyor, kalemi bırakıyor gibi.', 'baba_memur'],
      ['baba', 'Ben memur oldum. Kırk yıl. Mektup taşıdım. Her mektup başkasının hikâyesiydi. İyi bir hayattı. Ama ben olsam... Ben olmadım. Sen ol. Ne olacaksan.', 'baba_memur'],
      [N, 'Ne demek istediğini soruyorsun. Baban omuz silkiyor. “Annen haklı” diyor. “Devlet kapısı kapanmaz. Ama bazen insan kapının önünde kırk yıl durur.” Kalkıyor ve çaydanlığın sesi yükseliyor.', 'baba_memur'],
      [N, 'Kalemi alıp babanın martısının yanına bir martı daha çiziyorsun. Seninki daha beceriksiz; kanatları eğri, gagası büyük, uçmaktan çok kâbus görüyor gibi. Baban bakıyor ve bıyığının altındaki gülümseme dışarı taşıyor.', 'baba_sus'],
      [N, 'Baban kalemi senden alıp senin martının gagasına bir simit, kendi martısının gagasına bir mektup ekliyor. İki martı, iki gaga, iki yük. Hiçbir şey söylemiyor; söylemesi de gerekmiyor.', 'baba_sus'],
      [N, 'Öğleden sonra kapı çalıyor. Annen değil, onun anahtarı var. Zil iki kez, kısa kısa çalıyor; eskiden tanıdığın bir çalış bu ve kalbin bir an duruyor.']],
      next: 'm4' },

    m4: { set: 'ev', on: ['arda', 'anne'], lines: [
      [N, 'Kapıyı açıyorsun. Arda. Elinde bir kese kâğıdı var ve içinden taze ekmek kokusu geliyor; ne önlüğü var ne kemirilmiş kalemi, yalnızca yağmurdan ıslanmış saçlarıyla kapı eşiğinde duruyor.'],
      ['arda', 'Adresi unutmamışım. Üniversitede bir kez gelmiştim, hatırlıyor musun? Annen bana dolma vermişti. Altı tane. “Biri kimseye” yazıyordu kâğıtta.'],
      [N, 'Tam o anda merdivenden topuk sesleri geliyor; annen gün dönüşü, elinde bir tabak kek, yüzünde gün yorgunluğu. Arda’yı görünce tabak havada asılı kalıyor.'],
      ['anne', 'Arda? Arda oğlum? Sen misin? Eskişehirli Arda? Vay! Ne işin var burada? Ne kadar uzamışsın! Zayıflamışsın! Yemek yemiyor musun?'],
      [N, 'Annen Arda’yı hep sevdi, bunu unutmuşsun. Dolmaları ona da sarmıştı, bayramlarda telefonda “Arda nasıl?” diye sorardı; ayrıldığınızı söylediğinde iki gün seninle konuşmamıştı. Annen bu ayrılıkta resmen Arda’nın tarafını tutmuştu.'],
      [N, 'Arda annene önce sol tarafı, sonra sağ tarafıyla gülümsüyor. Annen onun kolunu tutmuş, kek tabağını eline tutuşturuyor bile.'],
      [N, 'Arda annenin omzunun üstünden sana dönüp sesini alçaltıyor, ama annen yine de duyuyor; annen her şeyi duyar, gerekirse duvarların arkasından.'],
      ['arda', 'Klasörü buldum. Parlak’ın sisteminde. Fotoğraflar orada. Ama kilitli. Bir alt klasörde. Adı “Kaynak_K.” Kilidi açmak için biraz zaman lazım. Bir hafta. Belki iki. Dikkat etmem lazım.', 'arda_foto'],
      ['arda', 'Parlak’ın sisteminde bir klasör var. Merak ettim, baktım. Senin için değil, kendim için. Adı “Kaynak_K.” Kilitli. K ne demek, bilmiyorum.', '!arda_foto'],
      [N, 'K. Kırmızı kalemle atılan imza: “Bana satamadın. K.” Midende bir şey dönüyor, sonra kendine kızıyorsun; K bin şey olabilir. Ama aklından çıkmıyor.'],
      [N, 'Kaan’a Arda’nın adını sen vermiştin ve Arda bunu bilmiyor. Şimdi elinde ekmekle kapında, senin için bir klasöre bakmış.', 'itiraf_arda'],
      [N, 'Ona inanmadığını söylemiştin. Arda yine de gelmiş; sen inanmasan da.', 'arda_suphe'],
      [N, 'Annen gözlerini kısmış, ikinize bakıyor; bir şey anladığı belli, ama ne? Arda’nın ıslak saçı, senin donmuş yüzün, aradaki bir adımlık mesafe; annen bunları çoktan bir dosyaya kaldırmış.'],
      ['anne', 'Kapıda konuşulmaz. Gel içeri oğlum. Çay demliyorum. Kek var. Babası da evde. Gel, gel.']],
      ipucu: 'Annenin kapısı her zaman açık. Seninki? Arda’yı nereye kadar içeri alacağın, geçmişe nereye kadar izin verdiğin.',
      choices: [
        { t: '“Gel içeri. Annem haklı.”', to: 'm4b', set: 'arda_iceri', guven: { arda: +1, anne: +1 } },
        { t: 'Merdivene çık. “Burada konuşalım. İki dakika.”', to: 'm4b', set: 'arda_merdiven', guven: { arda: +1 } },
        { t: '“Teşekkür ederim Arda. Ama şimdi olmaz.”', to: 'm4b', set: 'arda_gonder', guven: { arda: -1, kaan: +1 } }] },

    m4b: { set: 'ev', on: ['arda', 'anne', 'baba'], lines: [
      [N, 'Arda salona giriyor. Baban gazetesinin arkasından “Arda” diyor, Arda “Recep amca” diye karşılık veriyor; baban başını sallayıp gazeteyi indiriyor. Bu, babanın “hoş geldin” deme biçimi.', 'arda_iceri'],
      [N, 'Annen kek dilimliyor, çay döküyor ve soru yağdırıyor; Arda hepsine sabırla cevap veriyor: Ankara’dan sonra İstanbul, bir kafe, çizimler, kira. Bir de bir köpek: adı Fermuar. İstemeden gülüyorsun, Arda da gülüyor.', 'arda_iceri'],
      [N, 'Giderken annen Arda’ya bir saklama kabı tutuşturuyor; üstünde sarı bir kâğıt, annenin el yazısıyla: “Hepsini ye.” Arda önce kâğıda, sonra sana bakıyor ve gözleri ıslak; iki yıl önce bu evin kapısından son kez çıkarken de böyle bakmıştı.', 'arda_iceri'],
      [N, 'Merdivenin basamağına oturuyorsunuz. Bir kat yukarıda bir çocuk ağlıyor, bir kat aşağıda bir televizyon konuşuyor; Arda yanında, dizleri dizine yakın, ekmek poşeti aranızda.', 'arda_merdiven'],
      ['arda', 'Bilmen gerek. Otogarda gelmedim çünkü korktum. Sen İstanbul’a gidiyordun, büyük bir şehre, büyük bir hayata. Ben bir kafede kahve yapıyordum. Şimdi de kahve yapıyorum. Ama artık korkmuyorum.', 'arda_merdiven'],
      [N, 'Arda kalkıp ekmeği kucağına bırakıyor. “Annene selam söyle” diyor. “Keki de bir dahakine.” Merdivenden iniyor, bir kat aşağıda durup yukarı bakıyor, sonra inmeye devam ediyor.', 'arda_merdiven'],
      [N, 'Arda başını sallıyor ve gülümsüyor, ama gülümsemesi yalnızca sol tarafta kalıyor. Kese kâğıdını uzatıyor. “Ekmek” diyor. “Ekşi maya. Kendim yaptım. Kafede.” Sonra merdivenden iniyor.', 'arda_gonder'],
      [N, 'Annen kek tabağı elinde kapıda kalmış, sana bakıyor. “Ayıp ettin” diyor yalnızca ve içeri giriyor. Kapıyı kapatırken sesi alçak: “O çocuk seni severdi. Hâlâ da seviyor.”', 'arda_gonder'],
      [N, 'Akşam, odanda, yatağındasın. K. Kaynak_K. Kırmızı kalem. Levent. Bir hafta. Kafan bir pano gibi; bütün kâğıtlar iğnelenmiş, ortası hâlâ bomboş.'],
      [N, 'Telefonun titriyor; annen, mutfaktan mesajla yazıyor, çünkü sesle söyleyemiyor: “Yarın sabah sekizde dayın seni tapuya götürecek. Müdürle tanışacaksın. Yalnızca tanışma. Söz verdim. Lütfen.”']],
      next: 'm5' },

    m5: { set: 'resmi_daire', on: ['dayi'], lines: [
      [N, 'Pazartesi sabahı saat sekiz, tapu müdürlüğü. Uzun, floresan ışıklı bir koridor, iki yanında numaralı kapılar; koridorun sonunda bir sıra numaratörü kırmızı rakamlarla yanıp sönüyor: 047.'],
      [N, 'Bekleyenler plastik sandalyelerde: elinde dosyasıyla uyuklayan yaşlı bir adam, bebeğini sallayan genç bir kadın. Duvardaki saat tam sekizi gösteriyor ama tıkırtısı yok; durmuş. Burada zaman da sıra bekliyor.'],
      [N, 'Dayın kravatı sıkı, ayakkabıları parlak, önden yürüyor ve herkes onu tanıyor: güvenlik görevlisi selam veriyor, bir memur ayağa kalkıyor, çaycı “Necmi Bey, her zamankinden mi?” diye soruyor.'],
      ['dayi', 'Gördün mü? Otuz yıl. Burada herkes beni tanır. Sen de bir gün böyle yürürsün. Gel, müdürümüz Hayati Bey. İyi adamdır. Sert görünür ama altın kalplidir.'],
      [N, 'Müdürün odası koridorun sonunda ve kapısı açık. İçeride büyük, ahşap bir masa, üstünde bir bayrak, bir çay bardağı, bir yığın dosya; duvardaki takvimin sayfası iki ay önce takılıp kalmış.'],
      [N, 'Masanın arkasındaki adam ellisini geçmiş; saçları geriye taranmış, bıyıkları özenle kesilmiş. Ayağa kalkmıyor, elini oturduğu yerden uzatıyor.'],
      [N, 'Koridordan elinde bir yığın dosyayla bir memur geçiyor, bir kapıdan girip öbüründen çıkıyor. Dosyaların kenarlarından sarı, mavi, pembe kâğıtlar sarkıyor ve Defne’nin yapışkan notları aklına gelince bir an gülümsüyorsun.'],
      [N, 'Telefonun cebinde titriyor. Defne: “Neredesin? Kaan Selma’nın odasında. Kayıt açılıyor. Dokuzda toplantı.” Saat sekiz on.'],
      [N, 'Müdür seni süzüp dosyasına bir şey yazıyor ve buharı çoktan kaçmış soğuk çayından bir yudum alıyor. Sonra konuşuyor; sesi düz, bir daktilo gibi.'],
      [N, 'Annen başvuruyu yapmıştı. Müdürün masasında, dosyaların en üstünde senin adın yazan bir çıktı duruyor; başvuru numaran yuvarlak içine alınmış.', 'kpss_kayit'],
      [N, 'Başvuru yapmadın ve müdür bunu biliyor, dayın söylemiş. Gözlerinde tek bir soru var: o zaman neden buradasın?', 'kpss_ret'],
      [N, 'Annen dayına kadrolu olduğunu söylemişti; dayın da müdüre söylemiş olmalı: “Reklamda kadrolu, ama bizim çocuk bizim kapıya gelir.”', 'anneye_yalan'],
      ['dayi', 'Hayati Bey, bizim yeğen. Okumuş, yazmış, akıllı. Şimdilik reklamda ama gönlü devlette. Değil mi?'],
      [N, 'Dayın sana bakıyor, müdür sana bakıyor. Koridordaki numaratör bir zil sesiyle 048’e geçiyor ve telefonun yeniden titriyor. Saat sekiz on beş; zaman burada bir tek senin için akıyor.']],
      ipucu: 'Bir kapıdan girmek, o kapıyı kapatmak değildir. Ama bazı kapılar, girerken nasıl girdiğini hatırlar.',
      choices: [
        { t: 'Otur. Kibarca tanış. Müdürün sorularını cevapla.', to: 'm5b', set: 'tapu_tanis', guven: { anne: +1, kaan: -1 } },
        { t: '“Kusura bakmayın, işe geç kalıyorum.” Özür dile, çık.', to: 'm5b', set: 'tapu_kac', guven: { anne: -1, kaan: +1 } },
        { t: '“Hayati Bey, açık konuşayım: gönlüm şimdilik reklamda. Ama sizi tanımak güzeldi.”', to: 'm5b', set: 'tapu_acik' }] },

    m5b: { set: 'resmi_daire', on: ['dayi'], lines: [
      [N, 'Oturuyorsun. Müdür sorular soruyor: okul, bölüm, ortalama, askerlik durumu ya da evlilik planı. Her cevabını bir dosyaya yazıyor ve yirmi dakika böyle geçiyor. Saat sekiz otuz beş.', 'tapu_tanis'],
      [N, 'Çıkarken müdür ilk kez gülümsüyor. “Sınavı geçin, gerisini konuşuruz” diyor. Koridorda dayın kolunu omzuna atıyor. “Aferin. Annen çok sevinecek.” Telefonunda dört cevapsız arama: Defne, Defne, Kaan, Defne.', 'tapu_tanis'],
      [N, 'Ayağa kalkıyorsun. Dayının yüzü kızarıyor, müdürün eli havada kalıp iniyor. “Gençler” diyor dayına. “Hep acele.” Dayın bir şey diyecek, demiyor.', 'tapu_kac'],
      [N, 'Koridorda koşuyorsun, numaratör 049’u gösteriyor. Arkandan dayının sesi geliyor: “Annene ne diyeceğim?” Cevap vermeden metroya iniyorsun. Saat sekiz yirmi; tapu tarihinin en kısa mülakatı.', 'tapu_kac'],
      [N, 'Müdür kaşlarını kaldırıyor ve bir an sessizlik oluyor. Sonra beklenmedik bir şey oluyor: müdür gülüyor; kısa, kuru, ama gerçek.', 'tapu_acik'],
      ['dayi', 'Ne diyorsun sen? Hayati Bey, kusura bakmayın, genç...', 'tapu_acik'],
      [N, 'Müdür elini kaldırıp dayını susturuyor. “Benim kızım da öyle dedi” diyor. “Şimdi Berlin’de grafiker. Yılda bir gelir. Ama mutlu.” Bardağını kaldırıyor. “Kapı açık. Gönlün değişirse.” Dayın sana şaşkın, kızgın ve biraz da gururlu bakıyor.', 'tapu_acik'],
      [N, 'Metroda telefonuna bakıyorsun. Defne’den bir fotoğraf: Selma Hanım’ın ekranı, yazıcı kaydı. Altında Defne yazmış: “Kaan gösterdi Selma’ya. Beş kopya. Misafir. 19.42. Selma çok sessiz. Bu iyi değil.”'],
      [N, 'Kaydı sen de görmüştün, cumartesi, yazıcının kendi ekranında. Selma Hanım şimdi aynı şeyi kendi ekranında görüyor.', 'yazici_bak']],
      next: 'm6' },

    m6: { set: 'ofis', on: ['selma', 'kaan', 'defne'], lines: [
      [N, 'Ofise girdiğinde saat dokuzu geçiyor. Selma Hanım’ın odasının kapısı açık ve içerideki üç kişi, Selma Hanım, Kaan ve Defne, aynı anda sana dönüyor.'],
      [N, 'Selma Hanım’ın odası ofisin tek kapalı odası: duvarlar kitaplarla kaplı, pencerenin önünde bir saksı fesleğen, masada bir fincan Türk kahvesi, köşede de Brif’in ikinci yatağı, bir hasır sepet. Kedinin yazlığı.'],
      [N, 'Geç kaldın. Kaan soru sormuyor ama kaşları bir milim yukarıda. Annenin istediği yere gittin, Kaan’ın beklediği yere geç kaldın; iki kişiyi birden memnun etmenin matematiği hâlâ çözülmedi.', 'tapu_tanis'],
      [N, 'Erken geldin sayılır. Kaan saatine bakıp başını sallıyor, Defne yanındaki sandalyeyi sana doğru itiyor.', '!tapu_tanis'],
      ['selma', 'Otur. Kaan kaydı gösterdi. Beş kopya, misafir kullanıcı. Biri dört istenen kopyayı beşe çıkardı. Ya da beşinciyi sonradan bastı, aynı işte. Bu bir kişi. Bu ofisten. Bu benim ofisim.'],
      [N, 'Selma Hanım’ın sesi alçak, ama içinde bir şey kırılmış. Gözlüğü masanın üstünde yüzüstü duruyor; gözleri gözlüksüz çıplak ve yorgun.'],
      ['selma', 'Kaan bana bir şey söylemedi daha. Ama sen söyleyebilirsin. Bu hafta sonu ne buldunuz? Her şeyi söyleyin. Ben burada yaş almış bir kadınım, sırları severim ama kendi ofisimdekileri değil.'],
      [N, 'Defne’ye bakıyorsun: Ozan’ın mesajı, Defne’nin kuzeni. Defne’nin gözleri seninkilerde ve bir şey istiyor, söyle ya da söyleme; hangisini istediğini bilemiyorsun.'],
      [N, 'Ortaksınız ve Defne’nin sırrı senin de sırrın. Ama Selma Hanım’ın gözleri her şeyi istiyor.', 'ittifak'],
      [N, 'Defne şartını yerine getirdi, sana her şeyi söyledi. Şimdi onun söylediğiyle ne yapacaksın?', 'ittifak_sart'],
      [N, 'Cumartesi kâğıt kutusunda saatlerce aradınız ve hiçbir şey çıkmadı. Selma Hanım’a anlatacak bir şey yok orada, yalnızca bir yokluk.', 'cop_bak'],
      [N, 'Tolga’nın plaketini gördün: Yalınkat, 2015. Selma Hanım bunu elbette biliyordur. Ama bunu hiç bir şüphe olarak düşünmüş müdür?', 'plaket_gor']],
      ipucu: 'Selma Hanım her şeyi istiyor. Ama her şeyi söylemek bazen birinin güvenini harcamaktır. Neyi saklayacağın, kimi koruyacağın demek.',
      choices: [
        { t: 'Ozan’ın mesajını anlat. Defne’ye bakarak.', to: 'm6b', set: 'selma_ozan', guven: { defne: -2 } },
        { t: '“Yazıcının kendi kaydı da var. Sıkışma olmamış. Beşinci kopya bilerek basılmış.”', to: 'm6b', set: 'selma_yazici', delil: 'yazici_kaydi', guven: { kaan: +1 } },
        { t: '“Henüz anlatacak kadar emin değiliz. Bir hafta daha.”', to: 'm6b', set: 'selma_bekle', guven: { defne: +1 } }] },

    m6b: { set: 'ofis', on: ['selma', 'kaan', 'defne'], lines: [
      [N, 'Anlatıyorsun: Ozan, silinmiş mesaj, v3 tarama, “sizin ajanstan biri.” Defne’nin yüzü bembeyaz; ağzını açıp kapatıyor, sonra gözlerini senden çekip pencereye dikiyor.', 'selma_ozan'],
      ['selma', 'Tarama. Demek ki kâğıt taranmış ya da fotoğraflanmış. Defne, kuzenin bunu sana neden gönderdi? Seni korumak için mi, seni kullanmak için mi?', 'selma_ozan'],
      [N, 'Defne bir şey diyemiyor. Selma Hanım ona uzun uzun bakıyor; şüpheyle değil, merakla. Ama Defne bunu bilmiyor; o yalnızca kendi sırrını senin sesinden duydu.', 'selma_ozan'],
      [N, 'Selma Hanım yazıcı kaydını ekranında yeniden açıyor. “Sıkışma yok” diyor. “Doğru. Bir sıkışma olsa burada yazardı.” Gözlüğünü takıp ekrana eğiliyor ve uzun süre bakıyor.', 'selma_yazici'],
      ['selma', 'Kim söyledi kâğıt sıkıştığını? Kim bastı bunu? Kaan, sen göndermedin mi?', 'selma_yazici'],
      ['kaan', 'Ben göndermedim. Tolga bastı. Ama Tolga’nın gönderdiği bilgisayar ortak bilgisayardı. Misafir. Herkes oradan basar.', 'selma_yazici'],
      [N, 'Selma Hanım başını sallıyor. “Bir hafta” diyor. “Peki. Ama bu hafta sonunda bana bir isim lazım. Bir isim. Yoksa ben bir isim seçerim ve seçtiğim isim hoşunuza gitmeyecek.”', 'selma_bekle'],
      [N, 'Masanın altında Defne elini bir saniyeliğine dizine koyup çekiyor. Teşekkür bu; bir sırrı daha korudun.', 'selma_bekle'],
      [N, 'Selma Hanım ikinizi gönderiyor, Kaan’ı alıkoyuyor. Kapı kapanırken son gördüğün şey Kaan’ın sırtı ve Selma Hanım’ın elindeki bir kâğıt oluyor. Bir taksi fişi mi?']],
      next: 'm7' },

    m7: { set: 'ofis', on: ['tolga', 'nurten'], lines: [
      [N, 'Öğle arası. Tolga ofisin ortasında kollarını açmış: “Bugün öğle yemeği benden! Herkese! Lahmacun! Kavanoz’u bu hafta biraz neşelendirelim, yazık bize.”'],
      [N, 'Tolga telefonla sipariş verip herkese acılı mı acısız mı diye soruyor. Nurten Abla “Bana iki, birini akşama” diyor, Tolga gülüyor ve bütün ofis bir parça gevşiyor; lahmacun, bilinen en eski arabuluculuk yöntemi.'],
      [N, 'Lahmacunlar geliyor; uzun masaya kâğıtlar seriliyor, ayranlar dağıtılıyor. Tolga herkesin tabağına limon sıkıp maydanoz koyuyor; babacan, dikkatli, eli bol.'],
      [N, 'Tolga senin yanına oturuyor, DÜNYANIN EN İYİ ABİSİ kupasını da getirmiş ve yine gövdesinden tutuyor. İçinde ayran var; bıyığının ucunda da bir damla.'],
      ['tolga', 'Sabah Selma’nın odasındaydınız. Uzun sürdü. Ne dedi? Kaan’dan şüpheleniyor mu? Ben bir şey demiyorum, Nurten gibi. Ama merak ediyorum, abi olarak. Sizi koruyabilir miyim, onu bilmek istiyorum.'],
      [N, 'Tolga’nın gözleri sıcak. Elini omzuna koyuyor; ağır, güven veren bir el. Masanın öbür ucunda Nurten Abla lahmacununu dürerken gözlerini senden ayırmıyor.'],
      [N, 'Tolga’nın plaketi gözünün önünde: Yalınkat, 2015, Bir Bardak Yeter. Tolga bunu hiç söylemedi. Neden?', 'plaket_gor'],
      [N, 'İlk gün fikrini Tolga’ya anlatan sendin ve iki kelimeni kâğıda o geçirdi; abi gibi, çırak gibi. Şimdi abi sana soru soruyor.', 'fikir_tolga'],
      [N, 'Selma Hanım’a yazıcı kaydını anlattın. Tolga “kâğıt sıkıştı” demişti, kayıtta sıkışma yok. Tolga’nın gözleri sıcak, ama soru soran gözler.', 'selma_yazici'],
      [N, 'Nurten Abla puantajı ay sonunda kapatacak, sana randevu vermişti. Şimdi Tolga’nın sorusunu dinlerken lahmacununu elinden bırakıyor; Nurten Abla’nın lahmacun bırakması küçük bir deprem demek.', 'nurten_kayit'],
      ['tolga', 'Söyle çırak. Aramızda. Biz eskiyiz bu ofiste, ben ve Nurten. Biz bu kavanozu doldurduk. Sana bir şey olmasın.']],
      ipucu: 'Bir abiye güvenmek kolaydır. Ama her soru bir yardım eli değildir; bazı sorular, sorulan cevabı nereye taşıyacağını bilir.',
      choices: [
        { t: 'Anlat: “Yazıcı kaydı. Beş kopya, misafir, sıkışma yok.”', to: 'm7b', set: 'tolga_anlat' },
        { t: '“Selma Hanım bize de pek bir şey söylemedi abi.”', to: 'm7b', set: 'tolga_sakla', guven: { kaan: +1 } },
        { t: '“Kaan’dan şüpheleniyor galiba.” Bak bakalım ne diyecek.', to: 'm7b', set: 'tolga_yalan', guven: { kaan: -1 } }] },

    m7b: { set: 'ofis', on: ['tolga', 'nurten'], lines: [
      [N, 'Tolga dinleyip başını sallıyor. Bir an, çok kısa bir an, eli kupanın kulpuna gidiyor; sonra yeniden gövdeye dönüyor.', 'tolga_anlat'],
      ['tolga', 'Beş kopya mı? Vay. Ben dört bastım, eminim. Ama misafirle basınca bazen yazıcı eski işi de tekrar eder, bilirsin, sırada kalırsa. Teknik bir şey. Ben Nurten’e çok söyledim, bu yazıcı yaşlı.', 'tolga_anlat'],
      [N, 'Tolga’nın açıklaması mantıklı geliyor; belki. Yazıcı yaşlı, doğru. Ama kayıtta sıkışma yoktu. Tolga önce “sıkıştı” demişti, şimdi “tekrar etti” diyor; iki farklı cümle.', 'tolga_anlat'],
      [N, 'Tolga gülüyor. “Selma hep böyledir” diyor. “Kimseye bir şey söylemez, herkes her şeyi söyler. Kavanoz gibi.” Lahmacununu dürüyor ve konu kapanıyor.', 'tolga_sakla'],
      [N, 'Nurten Abla masanın öbür ucundan, gözlükleri burnunun ucunda, sana bakıp çok hafifçe başını sallıyor. Bir onay mı, bir uyarı mı?', 'tolga_sakla'],
      [N, 'Tolga’nın yüzünde bir şey kıpırdıyor; rahatlama mı? Hemen bastırıyor. “Kaan mı?” diyor üzgün bir sesle. “Ben de korkuyordum. Levent. O öğle yemeği. Çocuk hırslı, söyledim sana.”', 'tolga_yalan'],
      ['tolga', 'Ama yine de ona yazık. Biri ona sahip çıkmalı. Ben çıkarım. Abi dediğin böyle olur.', 'tolga_yalan'],
      [N, 'Lahmacunlar bitiyor, kâğıtlar toplanıyor. Nurten Abla lokum kutusunu açıp herkese dağıtıyor ve sana uzatırken kulağına eğiliyor.'],
      ['nurten', 'Ay sonuna iki hafta. Maaşlar yatınca puantajı kapatırım. Kimin kaçta çıktığı yazar orada. Ben bir şey demiyorum. Gel o zaman.'],
      [N, 'Lokum dilinde eriyor ve gül kokusu bir süre daha ağzında kalıyor.'],
      [N, 'Nurten Abla geri çekiliyor. Tolga kupasını yıkamak için mutfağa gidiyor ve lavabonun başında yine kulpunu değil, gövdesini kavrıyor; su sesi.']],
      next: 'm8' },

    m8: { set: 'ofis', mood: 'gece', on: ['defne?ittifak', 'defne?ittifak_sart'], lines: [
      [N, 'Akşam olmuş, ofis boşalmış. Demlik’in panosunun arkasında, kimsenin bakmadığı yerde artık bir pano daha var: küçük, mantar ve senin.'],
      [N, 'Defne’yle kurdunuz; ortaklığınızın panosu. Defne her şeyi renklere ayırmış: sarı kanıtlar, pembe sorular, mavi insanlar. Ortada kırmızı bir ip var, ama henüz hiçbir yere bağlanmamış.', 'ittifak'],
      [N, 'Defne’yle kurdunuz, şartlı da olsa. Onun el yazısı küçük ve düzgün, seninki iri ve aceleci; iki el yazısı bir panoda hem kavga eder hem anlaşır gibi.', 'ittifak_sart'],
      [N, 'Yalnız kurdun; Defne’nin teklifini reddetmiştin. Panodaki her kâğıt senin el yazınla, her soru senin sorun. Bu bir özgürlük mü, yalnızlık mı?', 'tek_basina'],
      [N, 'Defne bu akşam Nişantaşı’nda Ozan’la buluşmaya gitti. “Sen de geliyorsun” demişti, ama Selma Hanım’ın toplantısı uzayınca gidemedin. Telefonunda Defne’den tek bir mesaj var: “Geliyorum. Bekle.”', 'ozan_bulus'],
      [N, 'Panoda kâğıtlar sıralanmış: “Yalnıkat: yalnızca basılı v3.” “Perşembe 19.42: misafir, 5 kopya.” “Ozan: tarama. Gönderen müşteriyi ilk günden biliyormuş.” “Kaan: Levent, salı, Cem Parlak.” “Arda: Kaynak_K.”'],
      [N, 'Bir kâğıt daha: “Tolga: 19.50’de çıktı. Kâğıt sıkıştı dedi. Kayıtta sıkışma yok.” Senin el yazın. Yazarken elin titredi mi? Hatırlamıyorsun.'],
      [N, 'Ve en altta bir kâğıt daha: “Yalınkat 2015: Tolga’nın plaketi.” Bunu cumartesi gördün; Kaan dokunma demişti, dokunmadın. Ama gördün.', 'plaket_gor'],
      [N, 'Kaan’ın “K”si ile Arda’nın klasörünün “K”si yan yana duruyor; kırmızı kalemle yazılmış bir K ve bir klasör adındaki K. Aynı harf. Peki aynı insan mı?'],
      [N, 'Kaan salı günü Levent’e gitti, ama sana söylemişti: Cem Parlak iş teklif etti, reddettim. İnanmış mıydın?', 'kaan_sor_geri'],
      [N, 'Kırmızı ip elinde; bir ucu panonun ortasında, Yalnıkat’ta, öbür ucu boşta. En azından bu gece, kafanda, onu bir isme bağlaman gerekiyor. Sabah her şey değişebilir; ama bu gece?']],
      ipucu: 'Bir ipi bağladığın yer, yarın kime nasıl bakacağını değiştirir. Yanlış yere bağlarsan çözmek zor; hiç bağlamazsan ip seni bağlar.',
      choices: [
        { t: 'İpi Kaan’a bağla. Levent, K, dosya onun bilgisayarındaydı.', to: 'm8b', set: 'supheli_kaan', guven: { kaan: -1 } },
        { t: 'İpi Tolga’ya bağla. Beşinci kopya, sıkışma yalanı, 2015.', to: 'm8b', set: 'supheli_tolga' },
        { t: 'İpi bağlama. Panonun kenarına sar. Daha erken.', to: 'm8b', set: 'supheli_yok', guven: { defne: +1 } }] },

    m8b: { set: 'ofis', mood: 'gece', on: [], lines: [
      [N, 'İpi Kaan’ın kâğıdına bağlıyorsun. Raptiye kâğıdı tam K harfinin ortasından deliyor; elin bir an raptiyenin üstünde kalıyor, sonra bırakıyorsun.', 'supheli_kaan'],
      [N, 'Kaan’ın masası birkaç adım ötede, lambası kapalı, çekmecesi, yani mezarlık, kapalı. Selma Hanım’ın odasından çıkınca sana hiçbir şey söylemedi; yalnızca başını sallayıp gitti.', 'supheli_kaan'],
      [N, 'İpi Tolga’nın kâğıdına bağlıyorsun. Mantar orada sert ve raptiye zor giriyor. Bir abi, simit, lahmacun, omzundaki o ağır el; ip gerildikçe midende de bir şey geriliyor.', 'supheli_tolga'],
      [N, 'Tolga’nın masası karanlık, plaketi tozlu ve kupası yok; her akşam evine götürüyor. Bunu şimdi fark ediyorsun: herkes kupasını burada bırakır, Tolga götürür.', 'supheli_tolga'],
      [N, 'İpi panonun kenarındaki raptiyeye bir, iki tur sarıyorsun ve boşta bırakıyorsun. Kimseyi suçlamadın; ama kimseyi aklamadın da. Diplomasi bakanlığı seni bekliyor.', 'supheli_yok'],
      [N, 'Kapı açılıyor ve nefes nefese, yanakları kızarmış, elinde telefonla Defne giriyor; Ozan’dan dönüyor.', 'ozan_bulus'],
      ['defne', 'Ozan konuştu. Biraz. Gönderen bir e-posta adresinden yollamış, adı yok, rakamlardan ibaret bir adres. Ama bir şey söyledi: Cem Parlak o gece telefonda biriyle gülerek konuşmuş ve “Sen hep aynısın, on yıl önce de böyleydin” demiş.', 'ozan_bulus'],
      [N, 'On yıl önce. Ozan’ın sözleri kafanda panoya yeni bir kâğıt gibi iğneleniyor.', 'ozan_bulus'],
      [N, 'Işıkları kapatıp panonun önüne Demlik’in eski perdesini çekiyorsun; kimse görmesin. Brif yazıcının üstünden sana bakıyor, gözleri karanlıkta iki sarı nokta; görmesi yasak olmayan tek tanık.'],
      [N, 'Merdivenden inerken telefonun titriyor. Arda: “Kaynak_K’nin kilidinde bir ipucu buldum. Şifre bir tarih. Altı rakam. Deniyorum.” Kaan’dan ise hiçbir şey yok; bütün gün hiçbir şey.']],
      next: 'm9' },

    m9: { set: 'ofis', on: ['selma', 'kaan', 'tolga', 'nurten', 'defne'], lines: [
      [N, 'Salı sabahı, Selma Hanım’ın haftalık ritüeli: kavanoz okuması. Her salı saat onda bütün ofis kavanozun etrafına toplanır, Selma Hanım rastgele beş kâğıt çekip yüksek sesle okur; Kavanoz’un piyango çekilişi.'],
      [N, 'Bugün kimse gülmüyor. Herkes ayakta, yarım daire olmuş, kollar kavuşmuş. Tolga elinde kupasıyla en önde, Nurten Abla hesap makinesinin başından kalkmamış, Kaan pencerenin önünde, sırtı ışığa dönük.'],
      [N, 'Selma Hanım terliklerini sürüye sürüye kavanoza gidip elini içine sokuyor. Birinci kâğıt: “Asansör ne zaman?” Kimse gülmüyor. İkinci kâğıt: “Daha çok lokum.” Nurten Abla’nın burnundan suçunu itiraf eden bir ses çıkıyor.'],
      [N, 'Üçüncü kâğıt: “Fikirler merdivende gelir.” Tolga’nın dokuz yıllık kâğıdı. Selma Hanım okurken Tolga gülümseyip kupasını kaldırıyor.'],
      [N, 'Dördüncü kâğıt daha kalın, katlanmış bir A4. Selma Hanım açınca yüzü değişiyor; gözlüğünü burnuna indirip kâğıdı ışığa tutuyor.'],
      [N, 'Kâğıt bir çıktı; bir telefon ekranının görüntüsü, bir sosyal medya hikâyesi. Üstte küçük bir yuvarlağın içinde bir yüz ve bir isim: Cem Parlak.'],
      [N, 'Fotoğrafta bir restoran masası var: beyaz örtü, iki kadeh, bir tabak. Masanın kenarında, kadehin yanında bir kalem duruyor; kırmızı, keçeli, kapağı dişlerle ısırılmış gibi ezik.'],
      [N, 'Fotoğrafın üstüne bir cümle yazılmış: “Yakında büyük transfer.” Altında tarih, geçen salı; ve konum: Levent.'],
      [N, 'Kâğıdın altında imza yok; kavanozun kâğıtlarında zaten hiç imza olmaz.'],
      [N, 'Kâğıt ofisin yazıcısından çıkmış; bunu, yazıcının her sayfanın sol kenarına bıraktığı ince gri çizgiden anlıyorsun. Biri bunu burada bastı. Misafir girişinden mi?'],
      [N, 'Nurten Abla’nın hesap makinesi susuyor. Defne’nin eli koluna gidip sıkıyor. Tolga’nın kupası havada kalmış, ağzına varamıyor.'],
      [N, 'Selma Hanım kâğıdı indirip başını kaldırıyor ve pencereye bakıyor. Kaan’a.'],
      [N, 'Kaan kıpırdamıyor, yüzü pencerenin ışığında karanlık. Ama elleri ceplerinden çıkıp iki yanına düşüyor; bir kalemi tutmayan iki el.'],
      [N, 'Dün gece ipi Kaan’a bağlamıştın. Şimdi bütün ofis o ipi görüyor.', 'supheli_kaan'],
      [N, 'Dün gece ipi Tolga’ya bağlamıştın. Tolga şimdi elinde kupasıyla en önde, yüzü üzgün; Kaan’a bakıp yavaşça başını iki yana sallıyor. Bir abinin üzüntüsü.', 'supheli_tolga'],
      [N, 'Dün lahmacun masasında Tolga’ya Selma’nın Kaan’dan şüphelendiğini söylemiştin. Bu kâğıt ise bu sabah kavanozda.', 'tolga_yalan'],
      ['selma', 'Kaan. Odama.'],
      [N, 'Kaan pencereden ayrılıp yarım dairenin ortasından geçiyor; kimse yol vermiyor, kimse yolunu da kesmiyor. Senin önünden geçerken bir an duruyor, gözleri seninkilerde; bir şey söyleyecek gibi, söylemiyor.'],
      [N, 'Kapı kapanmadan önce Selma Hanım dönüp ofise, yüzlere tek tek bakıyor ve seninkinde ilk gün olduğu gibi bir saniye fazla kalıyor. Sonra kapıyı kapatıyor; kilidin sesi.'],
      [N, 'Ofis hiç bu kadar sessiz olmamıştı. Brif bile yazıcının üstünde donup kalmış. Ve kavanozda, beşinci kâğıt hâlâ okunmayı bekliyor.']],
      son: true,
      gelecek: 'Gelecek bölüm: Turnikedeki Saat. Hesabına bir rakam düşecek, Nurten Abla puantajı kapatacak ve bir turnike, birinin yalan söylediği saati hatırlayacak. Ama önce Kaan o odadan çıkmalı.' }
  }
};
