import { N } from '../_ortak.js';

// İlk Maaş · Sezonluk dizi · Bölüm 4: "Misafir Kullanıcı"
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
    m0: { set: 'sokak', bolum: 'Bölüm 4 · Misafir Kullanıcı', on: ['defne'], lines: [
      [N, 'Cumartesi sabahı Karaköy başka bir şehir. Kepenkler yarı açık, kaldırımlar ıslak, balıkçılar henüz uyanmamış. Ve köprünün başında, termosuyla, Defne seni bekliyor. Ozan’ın mesajı telefonunda açık.'],
      [N, 'Saat dokuz. Gökyüzü gri, bir yağmur yağacak gibi duruyor ama yağmıyor. Martılar köprünün korkuluklarında sıralanmış, rüzgâra karşı gözlerini kısmışlar.'],
      [N, 'Dün gece Defne’ye cevap veren sendin. Dokuzda Köprü. Defne iki kişilik termosuyla burada, söz verdiği gibi. Bir de elinde bir dosya.', 'mesaj_defne'],
      [N, 'Dün gece Kaan’a “Geleceğim” yazdın. Elinde bir poşet susamlı simit var. Ama ofise çıkmadan önce Defne’nin mesajı geldi: “Köprü. Beş dakika. Lütfen.”', 'mesaj_kaan'],
      [N, 'Dün gece Arda’ya yazdın. Bu sabah Arda’dan ses yok. Ama Defne’nin mesajı yedide geldi: “Köprüdeyim. Beklerim.” Ve gerçekten bekliyor.', 'mesaj_arda'],
      ['defne', 'Gece hiç uyumadım. Bütün gece Ozan’ın mesajını okudum. “Gönderen sizin müşteriyi ilk günden biliyormuş.” Ne demek bu? Hangi ilk gün?'],
      [N, 'Defne termosun kapağına çay döküyor, sana uzatıyor. Tarçın kokusu. Ellerinin üstünde mürekkep var; bütün gece bir şeyler yazmış. Dosyayı açıyor. İçinde el yazısıyla bir liste.'],
      [N, 'Listenin başlığı: “Perşembe, 19.00-22.00.” Altında isimler, saatler, oklar. Kaan: 22.30’a kadar ofiste. Defne: 21.30. Sen: 21.30. Tolga: 19.50. Nurten: 19.30. Selma: 18.00’de çıktı.'],
      ['defne', 'Benim bildiğim bu kadar. Ama Ozan’ın “ilk günden” dediği şey beni rahatsız ediyor. Biz bu müşteriyi bir haftadır biliyoruz. Kim daha önceden biliyordu?'],
      [N, 'Ortak olmayı kabul ettin. Defne listenin altına bir satır eklemiş: “Ortak notları.” Altında senin adın, onun adı, aralarında bir artı.', 'ittifak'],
      [N, 'Ortak oldunuz ama şartlıydı. Defne şartına uydu; Ozan’ı sana gösterdi. Şimdi sıra sende, gözlerinden okunuyor.', 'ittifak_sart'],
      [N, 'Ortaklığı reddetmiştin. Defne yine de burada. Yalnız olan kaybeder, demişti. Bunu kanıtlamak ister gibi.', 'tek_basina'],
      [N, 'Telefonun titriyor. Kaan: “Ofisteyim. Kapı açık. Brif’i ben besledim, Nurten Abla’ya söyleme.” Defne mesajı görüyor. Bir kaşı kalkıyor.'],
      ['defne', 'Kaan ofiste. Cumartesi. Yalnız. Ya bulmaya çalışıyor ya da silmeye. Hangisi? Ozan’ın mesajını ona gösterelim mi? Yoksa önce kendimiz mi bakalım? Bir de... Ozan’la buluşabilirim. Ama nefret ederim.'],
      [N, 'Defne’nin üç seçeneği masada, yani köprünün korkuluğunda. Bir martı korkuluğun üstünde yürüyerek size yaklaşıyor, termosa bakıyor.']],
      ipucu: 'Bir kanıtı kime gösterdiğin, onu kimin kanıtı yapar. Bazen önce kendi gözünle bakmak gerekir; bazen bir yabancıya sormak.',
      choices: [
        { t: '“Kaan’a gösterelim. Bu onun da derdi.”', to: 'm0b', set: 'kaana_goster', guven: { kaan: +1 } },
        { t: '“Önce kendimiz bakalım. Ofise çıkıp yazıcıya bakarız.”', to: 'm0b', set: 'kendimiz', guven: { defne: +1 } },
        { t: '“Ozan’la buluş. Kimden aldığını sor. Ben yanında olurum.”', to: 'm0b', set: 'ozan_bulus', guven: { defne: -1 } }] },

    m0b: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Defne başını sallıyor, yavaşça. “Peki. Ama ben anlatırım. Benim kuzenim.” Termosu kapatıyor. İkiniz hanın kapısına yürüyorsunuz.', 'kaana_goster'],
      [N, 'Defne gülümsüyor; kısa, dudaklarında. “Ben de öyle diyecektim” diyor. “Ama sen söyleyince daha iyi oldu. Ortaklık böyle bir şey olmalı.”', 'kendimiz'],
      [N, 'Defne’nin yüzü buruşuyor. “Ozan” diyor, ağzında acı bir ilaç gibi. Telefonunu çıkarıp bir mesaj yazıyor, siliyor, yeniden yazıyor. Gönderiyor. “Pazartesi akşamı. Nişantaşı. Sen de geliyorsun. Söz verdin.”', 'ozan_bulus'],
      [N, 'Hanın kapısı aralık. İçeride merdivenin ışığı yanık. Seksen altı basamak cumartesi sabahı başka türlü yankılanıyor; ayak seslerinizden başka ses yok.'],
      [N, 'Üçüncü katta dövme stüdyosunun kapısı kapalı. İkinci katta avukatın kapısının önünde bir paspas, üstünde “Hoş Geldiniz” yazıyor; harflerin yarısı silinmiş.'],
      [N, 'Dördüncü katın mavi kapısı ardına kadar açık. İçeriden bir müzik geliyor. Eski bir Türkçe şarkı, plak cızırtısıyla. Kaan’ın telefonundan mı?']],
      next: 'm1' },

    m1: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'Kaan’ı ceketsiz görmüştün bir kez. Bu sabah bir kapüşonlu giymiş, gri, kolları uzun, ellerinin yarısını kapatıyor. Saçı ıslak, traş olmamış. Masasının üstünde bağdaş kurmuş oturuyor; ayakkabısız. Terlikleri Selma Hanım’ın.'],
      [N, 'Brif onun dizinde. Kaan kediyi okşarken telefonundan eski bir şarkı çalıyor. Kapıdan girdiğinizi görünce müziği kısmıyor. Yalnızca başını kaldırıyor.'],
      ['kaan', 'İkiniz birden. Cumartesi. Ya beni yakalamaya geldiniz ya da yardıma. İkisi de olur. Simit var mı?'],
      [N, 'Simit poşetini uzatıyorsun. Kaan bir tane alıyor, ikiye bölüyor, yarısını Brif’e koklatıyor. Brif burun kıvırıyor. Kaan yarısını kendisi yiyor.', 'mesaj_kaan'],
      [N, 'Kaan elini uzatıyor ama elin boş. “Peki” diyor. “Simitsiz yardım. En zoru.”', '!mesaj_kaan'],
      [N, 'Defne telefonunu çıkarıp Ozan’ın mesajını Kaan’a uzatıyor. Kaan okuyor. Uzun uzun. Yüzü önce kararıyor, sonra sakinleşiyor.', 'kaana_goster'],
      ['kaan', 'v3 tarama. Kâğıt. Biliyordum. Ama “müşteriyi ilk günden biliyormuş” ne demek? Feride Hanım’ı bu ofiste benden önce tanıyan biri mi?', 'kaana_goster'],
      [N, 'Defne telefonunu cebinde tutuyor. Kaan’a göstermiyor. Bunu konuştunuz merdivende: önce kendiniz bakacaksınız. Kaan ise hiçbir şey sormuyor; belki hissediyor, belki umursamıyor.', 'kendimiz'],
      [N, 'Defne pazartesi akşamı Ozan’la buluşacak. Kaan’a bundan söz etmiyorsunuz. Sır bir kat daha kalınlaşıyor.', 'ozan_bulus'],
      [N, 'Kaan masasından iniyor, Brif’i yere bırakıyor. Panonun önüne gidiyor. Panoda dünkü liste iğnelenmiş: dört isim, bir soru işareti, kırmızı büyük harfler.'],
      [N, 'Listenin altında kırmızı büyük harflerle: BEŞİNCİ KOPYA. Dün akşam senin söylediğinle Kaan’ın yazdığı.', 'bes_kopya'],
      ['kaan', 'Selma’nın bilgisayarı kilitli. Yazıcı kaydı orada. Pazartesiye kadar açamam; Selma pazar günleri telefona bakmaz, yirmi beş yıldır. Ben de burada oturmuş kedi seviyorum.'],
      [N, 'Ofisin üç köşesi var, üçü de bir şey saklıyor gibi. Köşedeki yazıcı: kendi küçük ekranı, kendi menüsü. Mutfağın yanındaki kâğıt kutusu: imha edilmeyen, yalnızca atılan kâğıtlar. Ve Tolga’nın masası: dağınık, kâğıt yığınları, tozlu plaket.'],
      [N, 'Defne yazıcıya bakıyor. Kaan kâğıt kutusuna. Sen Tolga’nın masasına. Üçünüz de aynı anda düşünüyorsunuz: nereden başlamalı?'],
      ['defne', 'Yazıcıların kendi hafızası olur. Babamın eczanesindeki yazıcı her reçeteyi hatırlar. Belki bu da hatırlar.'],
      ['kaan', 'Kâğıt sıkıştı, dedi Tolga. Sıkışan sayfa kutuya atılır. Temizlikçi cuma akşamı geliyor ama kutuyu boşaltmaz, Nurten Abla izin vermez, “geri dönüşüm” diyor.'],
      [N, 'Tolga’nın masası kimsenin dokunmadığı bir yer. On dört yıllık bir masa. Bir abi masası. Ona dokunmak, bir sınırı geçmek demek.']],
      ipucu: 'Bir makinenin hafızası, bir insanınkinden dürüsttür. Ama bir insanın masası, makinenin hiç bilmediği şeyleri bilir.',
      choices: [
        { t: 'Yazıcının menüsünü aç. İş geçmişine bak.', to: 'm1b', set: 'yazici_bak', delil: 'yazici_kaydi', guven: { defne: +1 } },
        { t: 'Tolga’nın masasına git. Yalnızca bakmak için.', to: 'm1b', set: 'plaket_gor', guven: { kaan: -1 } },
        { t: 'Kâğıt kutusunu karıştır. Sıkışan sayfayı ara.', to: 'm1b', set: 'cop_bak', guven: { kaan: +1 } }] },

    m1b: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'Yazıcının ekranına dokunuyorsun. Menü, ayarlar, iş geçmişi. “Yönetici şifresi gerekli.” Defne omzunun üstünden bakıyor. “1907 misafir şifresi. Yönetici?” Kaan arkadan sesleniyor: “Dene: 0000. Kimse değiştirmez.”', 'yazici_bak'],
      [N, 'Açılıyor. Liste uzun. Her satırda bir tarih, bir saat, bir kullanıcı, bir dosya adı, bir sayı. Parmağınla perşembeye iniyorsun. Saat on dokuz kırk iki.', 'yazici_bak'],
      [N, '“Perşembe, 19.42. Kullanıcı: misafir. Dosya: Yalinkat_On_Sunum_v3. Kopya: 5. Sayfa: 32. Durum: tamamlandı.” Hata yok. Sıkışma yok. Bir test sayfası yok. Beş kopya, eksiksiz.', 'yazici_bak'],
      ['kaan', 'Beş. Dört dedim. Dört istedim. Tolga basıyordu. Ama misafir kullanıcıyla herkes basabilir. Tolga’nın kendi şifresi var, neden misafirden bastı? Ya da biri onun gönderdiğini mi değiştirdi?', 'yazici_bak'],
      [N, 'Defne ekranın fotoğrafını çekiyor. İki kez. Sonra sana dönüyor, gözleri parlıyor. “Kanıt” diyor. “İlk gerçek kanıt.”', 'yazici_bak'],
      [N, 'Tolga’nın masasına gidiyorsun. Kâğıtlara dokunmuyorsun. Yalnızca bakıyorsun. Simit poşetleri, eski dergiler, bir yığın karalama. Kupası yok; evine götürmüş.', 'plaket_gor'],
      [N, 'Plaketin tozunu parmağınla siliyorsun. Altındaki yazı parlıyor: “Yılın Metni 2015. Yalınkat Çay. ‘Bir Bardak Yeter.’ Tolga Erdem.”', 'plaket_gor'],
      [N, 'Yalınkat. On yıl önce. Tolga bu müşteriyle on yıl önce çalışmış. Feride Hanım’ı tanıyor. “Bu müşteri benim de müşterim” demişti merdivende, Nurten Abla’nın duyduğu kavgada.', 'plaket_gor'],
      ['kaan', 'Ne yapıyorsun? O Tolga’nın masası. Dokunma. Ne kadar kızgın olursam olayım, bir adamın masası onun evidir. Bırak.', 'plaket_gor'],
      [N, 'Kaan’ın sesi sert. Elini plaketten çekiyorsun. Ama yazıyı unutmuyorsun. “Müşteriyi ilk günden biliyormuş.”', 'plaket_gor'],
      [N, 'Kâğıt kutusu mutfağın yanında, mavi, plastik, ağzına kadar dolu. Kaan’la birlikte kutuyu yere devirip kâğıtları tek tek açıyorsunuz. Defne yanınıza diz çöküyor.', 'cop_bak'],
      [N, 'Eski çıktılar, menüler, Nurten Abla’nın hesap tabloları. Bir saatte kutunun dibine ulaşıyorsunuz. Sıkışmış bir sayfa yok. Buruşmuş bir sayfa yok. Yalınkat yazan hiçbir şey yok.', 'cop_bak'],
      ['kaan', 'Hiç sıkışma olmamış o zaman. Ya da sıkışan sayfa buraya atılmamış. Bir kâğıt kendi kendine kaybolmaz.', 'cop_bak'],
      [N, 'Kaan yerde, kâğıtların ortasında oturuyor. Saçına bir zımba teli takılmış. Gülmemek için dudağını ısırıyorsun. Kaan görüyor. “Söyle” diyor. Söylüyorsun. Kaan zımba telini çıkarıyor ve ilk kez gerçekten gülüyor.', 'cop_bak'],
      [N, 'Saat on bir. Yağmur sonunda başlıyor. Pencerelere ince ince vuruyor, Haliç bir sis tülünün arkasında kayboluyor.']],
      next: 'm2' },

    m2: { set: 'ofis', mood: 'yagmur', on: ['kaan', 'defne'], lines: [
      [N, 'Üçünüz Demlik’in halısında, yerde oturuyorsunuz. Ortada bir poşet simit, Defne’nin termosu, Brif. Yağmur cama vuruyor. Ofisin ışıklarından yalnızca biri yanık.'],
      [N, 'Defne ayakkabılarını çıkarmış; Selma Hanım gibi. “Fikir ayaktan girer” diyor, gülümseyerek. Kaan da çıkarıyor. Sen de. Üç çift çorap halının üstünde. Kaan’ın çoraplarından biri lacivert, biri siyah.'],
      ['defne', 'Kaan Bey, çoraplarınız farklı.'],
      ['kaan', 'Kaan. Cumartesi Bey yok. Ve evet, farklı. Bilerek. Biri pazartesi, biri cuma. Böylece hafta ortası olur.'],
      [N, 'Defne gülüyor. İlk kez Kaan’ın yanında gülüyor. Sonra eli ağzına gidiyor, rakip olduğunu hatırlamış gibi. Ama eli iniyor. Yağmur sesi her şeyi yumuşatıyor.'],
      [N, 'Kaan’ın telefonu titriyor. Ekranda bir isim: “Annem.” Kaan ekrana bakıyor. Telefon titremeye devam ediyor. Kaan telefonu yüzüstü çeviriyor. Titreme halının içinde boğuluyor.'],
      [N, 'Kimse bir şey söylemiyor. Telefon susuyor. Sonra bir mesaj sesi. Kaan bakmıyor. Bir simidi ikiye bölüyor, yarısını uzatıyor; kime uzattığına bakmadan.'],
      ['kaan', 'Pazar kahvaltısı. Her cumartesi arar, yarın gel diye. Üç yıldır gitmiyorum. Babamla... konuşmuyoruz. Babam bankacı. Benim reklamcı olmamı hâlâ bir tür hastalık sanıyor. Geçici.'],
      [N, 'Kaan bunu söylerken simit kırıntılarını halıdan tek tek topluyor. Gözleri halıda. Her kırıntıyı avucunun içine koyuyor.'],
      [N, 'Annen KPSS kitabını çantana koymuştu. Kaan’ın babası onu hâlâ bir hastalık sanıyor. Ofiste kimse kimsenin evini bilmiyor ama herkes bir evden geliyor.', 'kpss_canta'],
      [N, 'Kaan’ın annesi her cumartesi arıyor. Seninki her gün on iki buçukta. Kaan’ınki hâlâ arıyor ama. Üç yıldır.'],
      [N, 'Defne sana bakıyor. Sonra Kaan’a. Sonra yavaşça kalkıyor, termosunu alıyor. “Mutfağa gidiyorum” diyor. “Çay tazelerim. Uzun sürebilir. Ocak kırık.” Çıkıyor. Kapıyı arkasından aralık bırakıyor.'],
      [N, 'Kaan’la yalnızsınız. Yağmur. Brif aranızda, kuyruğunu dizine dolamış. Kaan’ın telefonu halının üstünde yüzüstü. Ekranın kenarından sızan ışık: bir mesaj daha.']],
      ipucu: 'Kaan bir kapı araladı. İçeri girmek de, kapıyı kibarca kapatmak da bir şey söyler. Gülmek bazen en iyi kapıdır.',
      choices: [
        { t: '“Git yarın. Bir simit al, kapıyı çal. Üç yıl yeter.”', to: 'm2b', set: 'kaan_anne_git', guven: { kaan: +1 } },
        { t: '“Neden? Gerçekten neden? Yalnızca reklam yüzünden mi?”', to: 'm2b', set: 'kaan_neden', guven: { kaan: +1 } },
        { t: '“Babana çay ocağını sat. Bir cümleyle. Kırmızı kalemle.”', to: 'm2b', set: 'kaan_saka2', guven: { defne: +1 } }] },

    m2b: { set: 'ofis', mood: 'yagmur', on: ['kaan'], lines: [
      [N, 'Kaan sana bakıyor. Uzun uzun. Sonra telefonu çeviriyor, mesajı okuyor. Annesinin mesajı: “Menemen yapacağım. Sen severdin.” Kaan’ın çenesi kasılıyor. Sonra gevşiyor.', 'kaan_anne_git'],
      ['kaan', 'Menemen. Soğanlı. Babam soğansız sever, annem her pazar iki tava yapar. Üç yıldır iki tava. Birini kim yiyor acaba?', 'kaan_anne_git'],
      [N, 'Kaan telefonu alıp bir şey yazıyor. Gönderiyor. Ekranı sana göstermiyor ama yüzündeki ifade bir şey söylüyor: belki yarın bir kapı çalınacak.', 'kaan_anne_git'],
      [N, 'Kaan bir süre susuyor. Brif’in kulağının arkasını kaşıyor. Kedi mırlıyor. Sonra Kaan konuşuyor, yavaş, kelimeleri bir bir yerine koyarak.', 'kaan_neden'],
      ['kaan', 'Ağabeyim vardı. Bankacı oldu, babam gibi. Sonra bir gün bir otobüse binip gitti. Kanada. Babam benden ağabeyimin olmadığı her şeyi istedi. Ben de ağabeyimin olmadığı her şeyi oldum. Bilerek.', 'kaan_neden'],
      [N, 'Bunu kimseye anlatmamış. Bunu, sesindeki çatlaktan biliyorsun. Bir kelime takılıyor, bir kelime düşüyor. Kaan sözlerini bitirince başını kaldırıyor ve gülümsüyor. Yorgun bir gülümseme. “Bu da mezarlığa” diyor.', 'kaan_neden'],
      [N, 'Kaan bir an donuyor. Sonra gülmeye başlıyor. Önce burnundan, sonra bütün yüzüyle. Telefonu alıp kırmızı kalemi çıkarıyor, bir peçeteye bir şey yazıyor. Sana gösteriyor.', 'kaan_saka2'],
      [N, 'Peçetede: “Baba. Oğlun kırık ama çalışıyor. K.” Kaan peçeteyi katlıyor. Cebine koyuyor. Mezarlığa değil.', 'kaan_saka2'],
      ['kaan', 'Bunu göndermeyeceğim. Ama saklayacağım. Bir gün belki.', 'kaan_saka2'],
      [N, 'Defne mutfaktan dönüyor, termos elinde, buharı tütüyor. Kapıda duruyor, size bakıyor; ikinizin aranızdaki mesafeye, kedinin üstünde buluşan ellerinize. Bir şey demeden çayları dolduruyor.'],
      [N, 'Saat birde yağmur diniyor. Haliç yeniden görünüyor; ıslak, parlak, gri. Kaan pencereyi açıyor. İçeri tuz, toprak ve kızarmış ekmek kokusu giriyor. Feride Hanım’ın dedesi pencereyi açarmış. Çay dışarıyı da içine almalı.'],
      ['kaan', 'Pazartesi Selma’nın kaydına bakacağım. Elimizde ne varsa onunla gideceğiz. Siz de pazar günü dinlenin. Ciddiyim. Bir gün ofisten uzak durun. Ben duramam ama siz durun.']],
      next: 'm3' },

    m3: { set: 'ev', on: ['baba'], lines: [
      [N, 'Pazar sabahı evde annen yok. Komşunun gününde; altın günü, bu ay Nermin Hanım’da. Ev sessiz. Yalnızca mutfakta çaydanlığın kısık fokurtusu ve salondan babanın gazete hışırtısı.'],
      [N, 'Baban pijamasının üstüne hırkasını giymiş. Gözlüğü burnunun ucunda. Masada iki gazete, bir kalem, bir bardak çay. Çay soğumuş, üstünde ince bir zar.'],
      [N, 'Yanına oturuyorsun. Baban başını kaldırmıyor ama gazeteyi sana doğru biraz kaydırıyor. Bu, babanın “otur” deme biçimi. Kırk yıldır.'],
      [N, 'Gazetenin kenarlarında bir şey dikkatini çekiyor. Boşluklarda, haberlerin yanında, küçük çizimler. Kurşun kalemle. Bir bakanın burnu kocaman, bir futbolcunun bacakları upuzun. Bir köşede kendi kendine konuşan bir martı.'],
      [N, 'Çizimler iyi. Gerçekten iyi. Birkaç çizgiyle bir yüzün bütün kibrini yakalamış. Bir bakanın gözlüğü yamuk, bir futbolcunun saçı rüzgârda bir bayrak gibi.'],
      [N, 'Baban senin baktığını fark ediyor. Gazeteyi hafifçe çekiyor. Sonra bırakıyor. Çekmekten vazgeçiyor.'],
      ['baba', 'Boş vakit. Emekli adamın işi. Gazete okurken elim durmuyor. Annen kızar, gazeteyi kirletiyorsun diye. Ben de kenarlara çiziyorum, haberlere değil.'],
      [N, 'Kitap babanın komodininde. KPSS. Gazetenin altından çıktığı günden beri orada. Babanın üç soru çözdüğü, ikisini bildiği kitap. Sayfaların arasında bir kalem duruyor.', 'kpss_baba'],
      [N, 'Annen senin adına başvuruyu yaptı. Kâğıt buzdolabının kapağında, mıknatısla tutturulmuş: başvuru onayı. Baban arada bir ona bakıyor, sonra sana.', 'kpss_kayit'],
      [N, 'Kaydolmayacağını söylediğin günden beri annen babana daha çok konuşuyor, sana daha az. Baban bunu biliyor. Sana bir bardak çay dolduruyor; ağzına kadar. Annenin yaptığı gibi.', 'kpss_ret'],
      [N, 'Baban yeni bir çizime başlıyor. Gazetenin spor sayfasında, bir maç fotoğrafının yanında. Bu sefer bir yüz değil. Bir el. Bir kalem tutan bir el. Kalemin ucundan bir çizgi çıkıp sayfanın dışına doğru gidiyor.'],
      [N, 'Pencereden pazar sesleri geliyor. Bir seyyar satıcı “Kiraz, kiraz!” diye bağırıyor, bir çocuk bisikletinin zilini çalıyor, karşı balkonda biri halı silkeliyor. Evin içi ise kırk yıllık bir sessizlik.'],
      [N, 'Elinin altındaki kâğıda bakıyorsun. Bir şey soracaksın. Ne?']],
      ipucu: 'Babanın kenarlara çizdikleri, sayfanın ortasına yazılmayan şeyler. Bazı sorular bir kapıyı açar, bazı sessizlikler bir kapıyı korur.',
      choices: [
        { t: '“Baba, bunları ne zamandır çiziyorsun?”', to: 'm3b', set: 'baba_cizim', guven: { anne: -1 } },
        { t: '“Baba, sen olsan memur mu olurdun, reklamcı mı?”', to: 'm3b', set: 'baba_memur', guven: { anne: +1 } },
        { t: 'Bir şey sorma. Kalemi al, onun çizdiği martının yanına bir tane daha çiz.', to: 'm3b', set: 'baba_sus' }] },

    m3b: { set: 'ev', on: ['baba'], lines: [
      [N, 'Baban kalemi bırakıyor. Gözlüğünü çıkarıyor, hırkasının ucuyla siliyor. Uzun süre bir şey demiyor.', 'baba_cizim'],
      ['baba', 'On altı yaşımdan beri. Bir mizah dergisine yollamıştım bir tane. Cevap geldi; gel, dediler. Dedemin dükkânının arkasındaki odada üç gün düşündüm. Sonra PTT’nin sınavına girdim. Dedem “Devlet kapısı” dedi. Annen de şimdi aynı şeyi diyor.', 'baba_cizim'],
      [N, 'Baban gözlüğünü takıyor. Gazeteyi katlıyor; önce ortadan, sonra köşeden. “Annene söyleme” diyor. “Bilmiyor. Kırk yıldır bilmiyor.” Kalkıp mutfağa gidiyor. Çaydanlığın sesi yükseliyor.', 'baba_cizim'],
      [N, 'Baban seni uzun uzun süzüyor. Sonra gazetenin kenarındaki elin çizimine bir çizgi ekliyor. Elin parmakları açılıyor, kalemi bırakıyor gibi.', 'baba_memur'],
      ['baba', 'Ben memur oldum. Kırk yıl. Mektup taşıdım. Her mektup başkasının hikâyesiydi. İyi bir hayattı. Ama ben olsam... Ben olmadım. Sen ol. Ne olacaksan.', 'baba_memur'],
      [N, 'Ne demek istediğini soruyorsun. Baban omuz silkiyor. “Annen haklı” diyor. “Devlet kapısı kapanmaz. Ama bazen insan kapının önünde kırk yıl durur.” Kalkıyor. Çaydanlığın sesi yükseliyor.', 'baba_memur'],
      [N, 'Kalemi alıyorsun. Babanın martısının yanına bir martı daha çiziyorsun. Seninki daha beceriksiz; kanatları eğri, gagası büyük. Baban bakıyor. Bıyığının altındaki gülümseme dışarı taşıyor.', 'baba_sus'],
      [N, 'Baban kalemi senden alıp senin martına bir şey ekliyor: gagasına bir simit. Sonra kendi martısına da bir şey ekliyor: gagasına bir mektup. İki martı, iki gaga, iki yük. Hiçbir şey söylemiyor. Söylemesi gerekmiyor.', 'baba_sus'],
      [N, 'Öğleden sonra kapı çalıyor. Annen değil; annenin anahtarı var. Kapının zili iki kez, kısa kısa. Eskiden tanıdığın bir çalış. Bir an kalbin duruyor.']],
      next: 'm4' },

    m4: { set: 'ev', on: ['arda', 'anne'], lines: [
      [N, 'Kapıyı açıyorsun. Arda. Elinde bir kese kâğıdı, içinden taze ekmek kokusu geliyor. Önlüğü yok, kemirilmiş kalemi yok. Yalnızca o; yağmurdan ıslanmış saçlarıyla, kapı eşiğinde.'],
      ['arda', 'Adresi unutmamışım. Üniversitede bir kez gelmiştim, hatırlıyor musun? Annen bana dolma vermişti. Altı tane. “Biri kimseye” yazıyordu kâğıtta.'],
      [N, 'Tam o anda merdivenden topuk sesleri. Annen gün dönüşü, elinde bir tabak kek, yüzünde gün yorgunluğu. Arda’yı görüyor. Tabak bir an havada duruyor.'],
      ['anne', 'Arda? Arda oğlum? Sen misin? Eskişehirli Arda? Vay! Ne işin var burada? Ne kadar uzamışsın! Zayıflamışsın! Yemek yemiyor musun?'],
      [N, 'Annen Arda’yı hep sevdi. Bunu unutmuşsun. Dolmaları ona sarmıştı, bayramlarda telefonda “Arda nasıl?” diye sorardı. Ayrıldığınızı söylediğinde iki gün konuşmamıştı.'],
      [N, 'Arda annene gülümsüyor. Sol taraf, sonra sağ. Annen onun kolunu tutmuş, kek tabağını onun eline tutuşturuyor.'],
      [N, 'Arda sana dönüyor. Annenin omzunun üstünden. Sesini alçaltıyor ama annen yine de duyuyor; annen her şeyi duyar.'],
      ['arda', 'Klasörü buldum. Parlak’ın sisteminde. Fotoğraflar orada. Ama kilitli. Bir alt klasörde. Adı “Kaynak_K.” Kilidi açmak için biraz zaman lazım. Bir hafta. Belki iki. Dikkat etmem lazım.', 'arda_foto'],
      ['arda', 'Parlak’ın sisteminde bir klasör var. Merak ettim, baktım. Senin için değil, kendim için. Adı “Kaynak_K.” Kilitli. K ne demek, bilmiyorum.', '!arda_foto'],
      [N, 'K. Kırmızı kalemle atılan imza. “Bana satamadın. K.” Midende bir şey dönüyor. Sonra kendine kızıyorsun. K bin şey olabilir. Ama aklından çıkmıyor.'],
      [N, 'Kaan’a Arda’nın adını sen vermiştin. Arda bunu bilmiyor. Şimdi kapında, elinde ekmekle, senin için bir klasöre bakmış.', 'itiraf_arda'],
      [N, 'Ona inanmadığını söylemiştin. Arda yine de gelmiş. İnanmasan da.', 'arda_suphe'],
      [N, 'Annen ikinize bakıyor. Gözleri kısılmış. Bir şeyler anladığı belli; ama ne? Arda’nın ıslak saçı, senin donmuş yüzün, aradaki bir adımlık mesafe.'],
      ['anne', 'Kapıda konuşulmaz. Gel içeri oğlum. Çay demliyorum. Kek var. Babası da evde. Gel, gel.']],
      ipucu: 'Annenin kapısı her zaman açık. Seninki? Arda’yı nereye kadar içeri alacağın, geçmişe nereye kadar izin verdiğin.',
      choices: [
        { t: '“Gel içeri. Annem haklı.”', to: 'm4b', set: 'arda_iceri', guven: { arda: +1, anne: +1 } },
        { t: 'Merdivene çık. “Burada konuşalım. İki dakika.”', to: 'm4b', set: 'arda_merdiven', guven: { arda: +1 } },
        { t: '“Teşekkür ederim Arda. Ama şimdi olmaz.”', to: 'm4b', set: 'arda_gonder', guven: { arda: -1, kaan: +1 } }] },

    m4b: { set: 'ev', on: ['arda', 'anne', 'baba'], lines: [
      [N, 'Arda salona giriyor. Baban gazetesinin arkasından bakıyor. “Arda” diyor. Arda “Recep amca” diyor. Baban başını sallıyor, gazeteyi indiriyor. Bu, babanın “hoş geldin” deme biçimi.', 'arda_iceri'],
      [N, 'Annen kek dilimliyor, çay döküyor, sorular soruyor. Arda hepsine sabırla cevap veriyor. Ankara’dan sonra İstanbul, bir kafe, çizimler. Kira. Bir köpek: adı Fermuar. Gülüyorsun, istemeden. Arda da gülüyor.', 'arda_iceri'],
      [N, 'Giderken annen Arda’ya bir saklama kabı tutuşturuyor. Kabın üstünde sarı bir kâğıt. Annenin el yazısı: “Hepsini ye.” Arda kâğıda bakıyor, sonra sana. Gözleri ıslak. İki yıl önce bu evin kapısından son kez çıkarken de böyle bakmıştı.', 'arda_iceri'],
      [N, 'Merdivenin basamağına oturuyorsunuz. Bir kat yukarıda bir çocuk ağlıyor, bir kat aşağıda bir televizyon. Arda yanında, dizleri dizine yakın. Ekmek poşeti aranızda.', 'arda_merdiven'],
      ['arda', 'Bilmen gerek. Otogarda gelmedim çünkü korktum. Sen İstanbul’a gidiyordun, büyük bir şehre, büyük bir hayata. Ben bir kafede kahve yapıyordum. Şimdi de kahve yapıyorum. Ama artık korkmuyorum.', 'arda_merdiven'],
      [N, 'Arda kalkıyor. Ekmeği kucağına bırakıyor. “Annene selam söyle” diyor. “Keki de bir dahakine.” Merdivenden iniyor. Bir kat aşağıda duruyor, yukarı bakıyor. Sonra iniyor.', 'arda_merdiven'],
      [N, 'Arda başını sallıyor. Gülümsüyor ama gülümsemesi yalnızca sol tarafında kalıyor. Kese kâğıdını sana uzatıyor. “Ekmek” diyor. “Ekşi maya. Kendim yaptım. Kafede.” Merdivenden iniyor.', 'arda_gonder'],
      [N, 'Annen kapıda kalmış, kek tabağı elinde. Sana bakıyor. “Ayıp ettin” diyor yalnızca. Sonra içeri giriyor. Kapıyı kapatırken sesi alçak: “O çocuk seni severdi. Hâlâ da seviyor.”', 'arda_gonder'],
      [N, 'Akşam. Odanda, yatağında. K. Kaynak_K. Kırmızı kalem. Levent. Bir hafta. Kafan bir pano gibi; bütün kâğıtlar iğnelenmiş, ortası hâlâ boş.'],
      [N, 'Telefonun titriyor. Annen, mutfaktan, mesajla; çünkü sesle söyleyemiyor: “Yarın sabah sekizde dayın seni tapuya götürecek. Müdürle tanışacaksın. Yalnızca tanışma. Söz verdim. Lütfen.”']],
      next: 'm5' },

    m5: { set: 'resmi_daire', on: ['dayi'], lines: [
      [N, 'Pazartesi sabahı saat sekiz. Tapu müdürlüğü. Uzun, floresan ışıklı bir koridor, iki yanında kapılar, kapıların üstünde numaralar. Koridorun sonunda bir sıra numaratörü kırmızı rakamlarla yanıp sönüyor: 047.'],
      [N, 'Bekleyenler plastik sandalyelerde. Bir yaşlı adam elinde dosyasıyla uyukluyor, bir genç kadın bebeğini sallıyor. Duvarda bir saat; tam sekizi gösteriyor, ama tıkırtısı yok. Durmuş.'],
      [N, 'Dayın önde yürüyor, kravatı sıkı, ayakkabıları parlak. Herkes onu tanıyor. Güvenlik görevlisi selam veriyor, bir memur ayağa kalkıyor, çaycı “Necmi Bey, her zamankinden mi?” diye soruyor.'],
      ['dayi', 'Gördün mü? Otuz yıl. Burada herkes beni tanır. Sen de bir gün böyle yürürsün. Gel, müdürümüz Hayati Bey. İyi adamdır. Sert görünür ama altın kalplidir.'],
      [N, 'Müdürün odası koridorun sonunda. Kapısı açık. İçeride büyük, ahşap bir masa, masanın üstünde bir bayrak, bir çay bardağı, bir yığın dosya. Duvarda bir takvim; sayfası iki ay önceden kalmış.'],
      [N, 'Masanın arkasındaki adam ellisini geçmiş, saçları geriye taranmış, bıyıkları özenle kesilmiş. Ayağa kalkmıyor. Elini uzatıyor, oturduğu yerden.'],
      [N, 'Koridorda bir memur elinde bir yığın dosyayla geçiyor, bir kapıdan girip öbüründen çıkıyor. Dosyaların kenarlarından sarı, mavi, pembe kâğıtlar sarkıyor. Defne’nin yapışkan notlarını hatırlıyorsun. Bir an gülümsüyorsun.'],
      [N, 'Telefonun cebinde titriyor. Defne: “Neredesin? Kaan Selma’nın odasında. Kayıt açılıyor. Dokuzda toplantı.” Saat sekiz on.'],
      [N, 'Müdür seni süzüyor. Dosyasına bir şey yazıyor. Bardağından bir yudum alıyor; çay buharı yok, soğumuş. Sonra konuşuyor; sesi düz, bir daktilo gibi.'],
      [N, 'Annen başvuruyu yapmıştı. Müdürün masasında, dosyaların en üstünde, senin adın yazan bir çıktı. Başvuru numaran yuvarlak içine alınmış.', 'kpss_kayit'],
      [N, 'Başvuru yapmadın. Müdür bunu biliyor. Dayın söylemiş. Müdürün gözlerinde bir soru: o zaman neden buradasın?', 'kpss_ret'],
      [N, 'Annen dayına kadrolu olduğunu söylemişti. Dayın bunu müdüre de söylemiş olmalı: “Reklamda kadrolu, ama bizim çocuk bizim kapıya gelir.”', 'anneye_yalan'],
      ['dayi', 'Hayati Bey, bizim yeğen. Okumuş, yazmış, akıllı. Şimdilik reklamda ama gönlü devlette. Değil mi?'],
      [N, 'Dayın sana bakıyor. Müdür sana bakıyor. Koridordaki numaratör 048’e geçiyor; bir zil sesi. Telefonun yeniden titriyor. Saat sekiz on beş.']],
      ipucu: 'Bir kapıdan girmek, o kapıyı kapatmak değildir. Ama bazı kapılar, girerken nasıl girdiğini hatırlar.',
      choices: [
        { t: 'Otur. Kibarca tanış. Müdürün sorularını cevapla.', to: 'm5b', set: 'tapu_tanis', guven: { anne: +1, kaan: -1 } },
        { t: '“Kusura bakmayın, işe geç kalıyorum.” Özür dile, çık.', to: 'm5b', set: 'tapu_kac', guven: { anne: -1, kaan: +1 } },
        { t: '“Hayati Bey, açık konuşayım: gönlüm şimdilik reklamda. Ama sizi tanımak güzeldi.”', to: 'm5b', set: 'tapu_acik' }] },

    m5b: { set: 'resmi_daire', on: ['dayi'], lines: [
      [N, 'Oturuyorsun. Müdür sorular soruyor: okul, bölüm, ortalama, askerlik durumu ya da evlilik planı. Her cevabını bir dosyaya yazıyor. Yirmi dakika sürüyor. Saat sekiz otuz beş.', 'tapu_tanis'],
      [N, 'Çıkarken müdür ilk kez gülümsüyor. “Sınavı geçin, gerisini konuşuruz” diyor. Dayın koridorda kolunu omzuna atıyor. “Aferin. Annen çok sevinecek.” Telefonunda dört cevapsız arama: Defne, Defne, Kaan, Defne.', 'tapu_tanis'],
      [N, 'Ayağa kalkıyorsun. Dayının yüzü kızarıyor. Müdür elini havada bırakıyor, sonra indiriyor. “Gençler” diyor dayına. “Hep acele.” Dayın bir şey diyecek, demiyor.', 'tapu_kac'],
      [N, 'Koridorda koşuyorsun. Numaratör 049. Arkandan dayının sesi: “Annene ne diyeceğim?” Cevap vermiyorsun. Metroya iniyorsun. Saat sekiz yirmi.', 'tapu_kac'],
      [N, 'Müdür kaşlarını kaldırıyor. Bir an sessizlik. Sonra beklenmedik bir şey oluyor: müdür gülüyor. Kısa, kuru, ama gerçek.', 'tapu_acik'],
      ['dayi', 'Ne diyorsun sen? Hayati Bey, kusura bakmayın, genç...', 'tapu_acik'],
      [N, 'Müdür elini kaldırıp dayını susturuyor. “Benim kızım da öyle dedi” diyor. “Şimdi Berlin’de grafiker. Yılda bir gelir. Ama mutlu.” Bardağını kaldırıyor. “Kapı açık. Gönlün değişirse.” Dayın sana bakıyor; şaşkın, kızgın, biraz da gururlu.', 'tapu_acik'],
      [N, 'Metroda telefonuna bakıyorsun. Defne’den bir fotoğraf: Selma Hanım’ın ekranı. Yazıcı kaydı. Altında Defne’nin yazdığı: “Kaan gösterdi Selma’ya. Beş kopya. Misafir. 19.42. Selma çok sessiz. Bu iyi değil.”'],
      [N, 'Kaydı sen de görmüştün. Cumartesi, yazıcının kendi ekranında. Selma Hanım şimdi aynı şeyi kendi ekranında görüyor.', 'yazici_bak']],
      next: 'm6' },

    m6: { set: 'ofis', on: ['selma', 'kaan', 'defne'], lines: [
      [N, 'Ofise girdiğinde saat dokuzu geçiyor. Selma Hanım’ın odasının kapısı açık. İçeride Selma Hanım, Kaan, Defne. Üçü de sana dönüyor.'],
      [N, 'Selma Hanım’ın odası ofisin tek kapalı odası. Duvarlar kitaplarla kaplı, pencerenin önünde bir saksı fesleğen, masanın üstünde bir fincan Türk kahvesi, köşede Brif’in ikinci yatağı: bir hasır sepet.'],
      [N, 'Geç kaldın. Kaan sana bakıyor; soru sormuyor ama kaşları bir milim yukarıda. Annenin istediği yere gittin, Kaan’ın beklediği yere geç kaldın.', 'tapu_tanis'],
      [N, 'Erken geldin sayılır. Kaan saatine bakıp başını sallıyor. Defne yanındaki sandalyeyi sana doğru itiyor.', '!tapu_tanis'],
      ['selma', 'Otur. Kaan kaydı gösterdi. Beş kopya, misafir kullanıcı. Biri dört istenen kopyayı beşe çıkardı. Ya da beşinciyi sonradan bastı, aynı işte. Bu bir kişi. Bu ofisten. Bu benim ofisim.'],
      [N, 'Selma Hanım’ın sesi alçak ama bir şey kırılmış içinde. Gözlüğü masanın üstünde, yüzüstü. Gözleri gözlüksüz çıplak, yorgun.'],
      ['selma', 'Kaan bana bir şey söylemedi daha. Ama sen söyleyebilirsin. Bu hafta sonu ne buldunuz? Her şeyi söyleyin. Ben burada yaş almış bir kadınım, sırları severim ama kendi ofisimdekileri değil.'],
      [N, 'Defne’ye bakıyorsun. Ozan’ın mesajı. Defne’nin kuzeni. Defne’nin gözleri seninkilerde. Bir şey istiyor: söyle ya da söyleme. Hangisini istediğini bilemiyorsun.'],
      [N, 'Ortaksınız. Defne’nin sırrı senin de sırrın. Ama Selma Hanım’ın gözleri her şeyi istiyor.', 'ittifak'],
      [N, 'Defne şartını yerine getirdi, sana her şeyi söyledi. Şimdi sen ne yapacaksın onun söylediğiyle?', 'ittifak_sart'],
      [N, 'Cumartesi kâğıt kutusunda saatlerce aradınız. Hiçbir şey çıkmadı. Selma Hanım’a anlatacak bir şey yok orada, yalnızca bir yokluk.', 'cop_bak'],
      [N, 'Tolga’nın plaketini gördün. Yalınkat, 2015. Bunu Selma Hanım biliyordur elbette. Ama Selma Hanım bunu bir şüphe olarak hiç düşünmüş müdür?', 'plaket_gor']],
      ipucu: 'Selma Hanım her şeyi istiyor. Ama her şeyi söylemek bazen birinin güvenini harcamaktır. Neyi saklayacağın, kimi koruyacağın demek.',
      choices: [
        { t: 'Ozan’ın mesajını anlat. Defne’ye bakarak.', to: 'm6b', set: 'selma_ozan', guven: { defne: -2 } },
        { t: '“Yazıcının kendi kaydı da var. Sıkışma olmamış. Beşinci kopya bilerek basılmış.”', to: 'm6b', set: 'selma_yazici', delil: 'yazici_kaydi', guven: { kaan: +1 } },
        { t: '“Henüz anlatacak kadar emin değiliz. Bir hafta daha.”', to: 'm6b', set: 'selma_bekle', guven: { defne: +1 } }] },

    m6b: { set: 'ofis', on: ['selma', 'kaan', 'defne'], lines: [
      [N, 'Anlatıyorsun. Ozan. Silinmiş mesaj. v3 tarama. “Sizin ajanstan biri.” Defne’nin yüzü bembeyaz. Ağzını açıyor, kapatıyor. Gözlerini senden çekip pencereye dikiyor.', 'selma_ozan'],
      ['selma', 'Tarama. Demek ki kâğıt taranmış ya da fotoğraflanmış. Defne, kuzenin bunu sana neden gönderdi? Seni korumak için mi, seni kullanmak için mi?', 'selma_ozan'],
      [N, 'Defne bir şey diyemiyor. Selma Hanım ona uzun uzun bakıyor; şüpheyle değil, merakla. Ama Defne bunu bilmiyor. Defne yalnızca senin sesini duydu, kendi sırrını anlatan.', 'selma_ozan'],
      [N, 'Selma Hanım yazıcının kaydını ekranında tekrar açıyor. “Sıkışma yok” diyor. “Doğru. Bir sıkışma olsa burada yazardı.” Gözlüğünü takıyor. Ekrana eğiliyor. Uzun süre bakıyor.', 'selma_yazici'],
      ['selma', 'Kim söyledi kâğıt sıkıştığını? Kim bastı bunu? Kaan, sen göndermedin mi?', 'selma_yazici'],
      ['kaan', 'Ben göndermedim. Tolga bastı. Ama Tolga’nın gönderdiği bilgisayar ortak bilgisayardı. Misafir. Herkes oradan basar.', 'selma_yazici'],
      [N, 'Selma Hanım başını sallıyor. “Bir hafta” diyor. “Peki. Ama bu hafta sonunda bana bir isim lazım. Bir isim. Yoksa ben bir isim seçerim ve seçtiğim isim hoşunuza gitmeyecek.”', 'selma_bekle'],
      [N, 'Defne masanın altında elini dizine koyuyor. Bir saniye. Sonra çekiyor. Teşekkür bu. Bir sırrı daha korudun.', 'selma_bekle'],
      [N, 'Selma Hanım ikinizi gönderiyor. Kaan’ı tutuyor. Kapı kapanırken son gördüğün şey Kaan’ın sırtı ve Selma Hanım’ın elinde bir kâğıt. Bir taksi fişi mi?']],
      next: 'm7' },

    m7: { set: 'ofis', on: ['tolga', 'nurten'], lines: [
      [N, 'Öğle arası. Tolga ofisin ortasında, kollarını açmış. “Bugün öğle yemeği benden! Herkese! Lahmacun! Kavanoz’u bu hafta biraz neşelendirelim, yazık bize.”'],
      [N, 'Tolga telefonla sipariş veriyor, herkesin ne istediğini soruyor, acılı mı acısız mı. Nurten Abla “Bana iki, birini akşama” diyor. Tolga gülüyor. Bütün ofis biraz gevşiyor.'],
      [N, 'Lahmacunlar geliyor. Uzun masanın üstüne kâğıtlar seriliyor, ayran kutuları dağıtılıyor. Tolga herkesin tabağına limon sıkıyor, maydanoz koyuyor. Babacan, dikkatli, eli bol.'],
      [N, 'Tolga senin yanına oturuyor. Kupasını getirmiş. DÜNYANIN EN İYİ ABİSİ. Kupayı yine gövdesinden tutuyor. İçinde ayran. Bıyığının ucunda bir damla.'],
      ['tolga', 'Sabah Selma’nın odasındaydınız. Uzun sürdü. Ne dedi? Kaan’dan şüpheleniyor mu? Ben bir şey demiyorum, Nurten gibi. Ama merak ediyorum, abi olarak. Sizi koruyabilir miyim, onu bilmek istiyorum.'],
      [N, 'Tolga’nın gözleri sıcak. Elini omzuna koyuyor; ağır, güven veren bir el. Nurten Abla masanın öbür ucunda, lahmacununu dürerken gözlerini senden ayırmıyor.'],
      [N, 'Tolga’nın plaketi gözünün önünde. Yalınkat, 2015. Bir Bardak Yeter. Tolga bunu hiç söylemedi. Neden?', 'plaket_gor'],
      [N, 'Tolga’ya ilk gün fikrini anlatan sendin. Senin iki kelimeni kâğıda o geçirdi. Abi gibi. Çırak gibi. Şimdi abi sana soru soruyor.', 'fikir_tolga'],
      [N, 'Selma Hanım’a yazıcının kaydını anlattın. Tolga “kâğıt sıkıştı” demişti. Kayıtta sıkışma yok. Tolga’nın gözleri sıcak. Ama soru soran gözler.', 'selma_yazici'],
      [N, 'Nurten Abla puantajı ay sonunda kapatacaktı. Sana randevu vermişti. Şimdi Tolga’nın sorusunu dinlerken lahmacununu bırakıyor.', 'nurten_kayit'],
      ['tolga', 'Söyle çırak. Aramızda. Biz eskiyiz bu ofiste, ben ve Nurten. Biz bu kavanozu doldurduk. Sana bir şey olmasın.']],
      ipucu: 'Bir abiye güvenmek kolaydır. Ama her soru bir yardım eli değildir; bazı sorular, sorulan cevabı nereye taşıyacağını bilir.',
      choices: [
        { t: 'Anlat: “Yazıcı kaydı. Beş kopya, misafir, sıkışma yok.”', to: 'm7b', set: 'tolga_anlat' },
        { t: '“Selma Hanım bize de pek bir şey söylemedi abi.”', to: 'm7b', set: 'tolga_sakla', guven: { kaan: +1 } },
        { t: '“Kaan’dan şüpheleniyor galiba.” Bak bakalım ne diyecek.', to: 'm7b', set: 'tolga_yalan', guven: { kaan: -1 } }] },

    m7b: { set: 'ofis', on: ['tolga', 'nurten'], lines: [
      [N, 'Tolga dinliyor. Başını sallıyor. Bir an, çok kısa bir an, eli kupanın kulpuna gidiyor. Sonra gövdeye dönüyor.', 'tolga_anlat'],
      ['tolga', 'Beş kopya mı? Vay. Ben dört bastım, eminim. Ama misafirle basınca bazen yazıcı eski işi de tekrar eder, bilirsin, sırada kalırsa. Teknik bir şey. Ben Nurten’e çok söyledim, bu yazıcı yaşlı.', 'tolga_anlat'],
      [N, 'Tolga’nın açıklaması mantıklı geliyor. Belki. Yazıcı yaşlı, doğru. Ama kaydında bir sıkışma yazmıyordu. Tolga “sıkıştı” demişti. Şimdi “tekrar etti” diyor. İki farklı cümle.', 'tolga_anlat'],
      [N, 'Tolga gülüyor. “Selma hep böyledir” diyor. “Kimseye bir şey söylemez, herkes her şeyi söyler. Kavanoz gibi.” Lahmacununu dürüyor. Konu kapanıyor.', 'tolga_sakla'],
      [N, 'Nurten Abla masanın öbür ucundan sana bakıyor. Gözlükleri burnunun ucunda. Çok hafifçe başını sallıyor; bir onay mı, bir uyarı mı?', 'tolga_sakla'],
      [N, 'Tolga’nın yüzünde bir şey kıpırdıyor. Rahatlama mı? Hemen bastırıyor. “Kaan mı?” diyor, sesi üzgün. “Ben de korkuyordum. Levent. O öğle yemeği. Çocuk hırslı, söyledim sana.”', 'tolga_yalan'],
      ['tolga', 'Ama yine de ona yazık. Biri ona sahip çıkmalı. Ben çıkarım. Abi dediğin böyle olur.', 'tolga_yalan'],
      [N, 'Lahmacunlar bitiyor. Kâğıtlar toplanıyor. Nurten Abla lokum kutusunu açıyor, herkese dağıtıyor. Sana uzatırken kulağına eğiliyor.'],
      ['nurten', 'Ay sonuna iki hafta. Maaşlar yatınca puantajı kapatırım. Kimin kaçta çıktığı yazar orada. Ben bir şey demiyorum. Gel o zaman.'],
      [N, 'Lokum dilinde eriyor. Gül kokusu ağzında kalıyor, bir süre daha.'],
      [N, 'Nurten Abla geri çekiliyor. Tolga kupasını yıkamak için mutfağa gidiyor. Kupayı lavaboda tutarken kulpunu değil, gövdesini kavrıyor. Su sesi.']],
      next: 'm8' },

    m8: { set: 'ofis', mood: 'gece', on: ['defne?ittifak', 'defne?ittifak_sart'], lines: [
      [N, 'Akşam. Ofis boşalmış. Demlik’in panosunun arkasında, kimsenin bakmadığı yerde, bir pano daha var artık. Küçük. Mantar. Senin.'],
      [N, 'Defne’yle kurdunuz. Ortaklığınızın panosu. Defne her şeyi renklere ayırmış: sarı kanıtlar, pembe sorular, mavi insanlar. Ortada bir kırmızı ip, ama henüz bir yere bağlanmamış.', 'ittifak'],
      [N, 'Defne’yle kurdunuz, şartlı. Defne’nin el yazısı küçük ve düzgün, seninki iri ve aceleci. İki el yazısı bir panoda, kavga eder gibi, anlaşır gibi.', 'ittifak_sart'],
      [N, 'Yalnız kurdun. Defne’nin teklifini reddetmiştin. Panonun her kâğıdı senin el yazınla. Her soru senin sorun. Bu bir özgürlük mü, bir yalnızlık mı?', 'tek_basina'],
      [N, 'Defne bu akşam Ozan’la buluşmaya gitti. Nişantaşı. “Sen de geliyorsun” demişti. Gidemedin; Selma Hanım’ın toplantısı uzadı. Telefonunda Defne’den tek bir mesaj: “Geliyorum. Bekle.”', 'ozan_bulus'],
      [N, 'Panoda kâğıtlar: “Yalnıkat: yalnızca basılı v3.” “Perşembe 19.42: misafir, 5 kopya.” “Ozan: tarama. Gönderen müşteriyi ilk günden biliyormuş.” “Kaan: Levent, salı, Cem Parlak.” “Arda: Kaynak_K.”'],
      [N, 'Bir kâğıt daha: “Tolga: 19.50’de çıktı. Kâğıt sıkıştı dedi. Kayıtta sıkışma yok.” Senin el yazın. Yazarken elin titredi mi? Hatırlamıyorsun.'],
      [N, 'Ve bir kâğıt daha, en altta: “Yalınkat 2015: Tolga’nın plaketi.” Bunu cumartesi gördün. Kaan dokunma demişti. Dokunmadın. Ama gördün.', 'plaket_gor'],
      [N, 'Kaan’ın “K”si ile Arda’nın klasörünün “K”si yan yana duruyor. Kırmızı kalemle yazılmış bir K, bir klasörün adındaki K. Aynı harf. Aynı harf mi?'],
      [N, 'Kaan salı günü Levent’e gitti. Ama sana söylemişti: Cem Parlak iş teklif etti, reddettim. İnanmış mıydın?', 'kaan_sor_geri'],
      [N, 'Kırmızı ip elinde. Bir ucu panonun ortasında, Yalnıkat’ta. Öbür ucu boşta. Bir isme bağlaman gerekiyor; en azından bu gece, kafanda. Sabah her şey değişebilir. Ama bu gece?']],
      ipucu: 'Bir ipi bağladığın yer, yarın kime nasıl bakacağını değiştirir. Yanlış yere bağlarsan çözmek zor; hiç bağlamazsan ip seni bağlar.',
      choices: [
        { t: 'İpi Kaan’a bağla. Levent, K, dosya onun bilgisayarındaydı.', to: 'm8b', set: 'supheli_kaan', guven: { kaan: -1 } },
        { t: 'İpi Tolga’ya bağla. Beşinci kopya, sıkışma yalanı, 2015.', to: 'm8b', set: 'supheli_tolga' },
        { t: 'İpi bağlama. Panonun kenarına sar. Daha erken.', to: 'm8b', set: 'supheli_yok', guven: { defne: +1 } }] },

    m8b: { set: 'ofis', mood: 'gece', on: [], lines: [
      [N, 'İpi Kaan’ın kâğıdına bağlıyorsun. Raptiye kâğıdı deliyor; tam K harfinin ortasından. Bir an elin raptiyenin üstünde kalıyor. Sonra bırakıyorsun.', 'supheli_kaan'],
      [N, 'Kaan’ın masası birkaç adım ötede. Lambası kapalı. Çekmecesi, mezarlık, kapalı. Bugün sana bir şey söylemedi Selma Hanım’ın odasından çıkınca. Yalnızca başını salladı ve gitti.', 'supheli_kaan'],
      [N, 'İpi Tolga’nın kâğıdına bağlıyorsun. Raptiye zor giriyor; mantar orada sert. Bir abi. Simit. Lahmacun. Omzundaki ağır el. İp gerildikçe midende bir şey geriliyor.', 'supheli_tolga'],
      [N, 'Tolga’nın masası karanlık. Plaketi tozlu. Kupası yok; her akşam evine götürüyor. Bunu şimdi fark ediyorsun. Herkes kupasını burada bırakır. Tolga götürür.', 'supheli_tolga'],
      [N, 'İpi panonun kenarındaki raptiyeye sarıyorsun. Bir tur, iki tur. Boşta, bekliyor. Kimseyi suçlamadın. Ama kimseyi aklamadın da.', 'supheli_yok'],
      [N, 'Kapı açılıyor. Defne. Nefes nefese, yanakları kızarmış, elinde telefon. Ozan’dan dönüyor.', 'ozan_bulus'],
      ['defne', 'Ozan konuştu. Biraz. Gönderen bir e-posta adresinden yollamış, adı yok, rakamlardan ibaret bir adres. Ama bir şey söyledi: Cem Parlak o gece telefonda biriyle gülerek konuşmuş ve “Sen hep aynısın, on yıl önce de böyleydin” demiş.', 'ozan_bulus'],
      [N, 'On yıl önce. Ozan’ın sözleri panoya yeni bir kâğıt gibi iğneleniyor kafanda.', 'ozan_bulus'],
      [N, 'Işıkları kapatıyorsun. Panonun önüne bir örtü çekiyorsun; Demlik’in eski perdesi. Kimse görmesin. Brif yazıcının üstünden sana bakıyor. Gözleri karanlıkta iki sarı nokta.'],
      [N, 'Merdivenden inerken telefonun titriyor. Arda: “Kaynak_K’nin kilidinde bir ipucu buldum. Şifre bir tarih. Altı rakam. Deniyorum.” Kaan’dan hiçbir şey yok. Bütün gün hiçbir şey.']],
      next: 'm9' },

    m9: { set: 'ofis', on: ['selma', 'kaan', 'tolga', 'nurten', 'defne'], lines: [
      [N, 'Salı sabahı. Selma Hanım’ın haftalık ritüeli: kavanoz okuması. Her salı saat onda bütün ofis kavanozun etrafında toplanır. Selma Hanım kavanozdan rastgele beş kâğıt çeker, yüksek sesle okur.'],
      [N, 'Bugün kimse gülmüyor. Herkes ayakta, yarım daire, kollar kavuşmuş. Tolga en önde, kupası elinde. Nurten Abla masasından kalkmamış, hesap makinesinin başında. Kaan pencerenin önünde, sırtı ışığa.'],
      [N, 'Selma Hanım terliklerini sürüye sürüye kavanoza gidiyor. Elini içine sokuyor. Birinci kâğıt: “Asansör ne zaman?” Kimse gülmüyor. İkinci kâğıt: “Daha çok lokum.” Nurten Abla burnundan bir ses çıkarıyor.'],
      [N, 'Üçüncü kâğıt: “Fikirler merdivende gelir.” Tolga’nın dokuz yıllık kâğıdı. Selma Hanım okurken Tolga gülümsüyor, kupasını kaldırıyor.'],
      [N, 'Dördüncü kâğıt daha kalın. Katlanmış bir A4. Selma Hanım açıyor. Yüzü değişiyor. Gözlüğünü burnuna indiriyor. Kâğıdı ışığa tutuyor.'],
      [N, 'Kâğıt bir çıktı. Bir telefon ekranının görüntüsü. Bir sosyal medya hikâyesi. Üstte küçük bir yuvarlak içinde bir yüz, bir isim: Cem Parlak.'],
      [N, 'Fotoğraf bir restoran masası. Beyaz örtü, iki kadeh, bir tabak. Masanın kenarında, kadehin yanında, bir kalem. Kırmızı. Keçeli. Kapağı dişlerle ısırılmış gibi ezik.'],
      [N, 'Fotoğrafın üstüne yazılmış bir cümle: “Yakında büyük transfer.” Altında tarih: geçen salı. Ve konum: Levent.'],
      [N, 'Kâğıdın altında imza yok. Kavanozun kâğıtlarında hiç imza olmaz.'],
      [N, 'Kâğıt ofisin yazıcısından çıkmış. Bunu kenardaki ince gri çizgiden anlıyorsun; yazıcının her sayfanın sol kenarına bıraktığı iz. Biri bunu burada bastı. Misafir girişinden mi?'],
      [N, 'Nurten Abla’nın hesap makinesi susuyor. Defne’nin eli senin koluna gidiyor, tutuyor, sıkıyor. Tolga’nın kupası havada kalmış, ağzına götürmüyor.'],
      [N, 'Selma Hanım kâğıdı indiriyor. Başını kaldırıyor. Pencereye bakıyor. Kaan’a.'],
      [N, 'Kaan kıpırdamıyor. Yüzü pencerenin ışığında karanlık. Ama elleri; elleri cebinden çıkıyor, iki yanına düşüyor. Bir kalemi tutmayan iki el.'],
      [N, 'İpi Kaan’a bağlamıştın dün gece. Şimdi bütün ofis o ipi görüyor.', 'supheli_kaan'],
      [N, 'İpi Tolga’ya bağlamıştın dün gece. Tolga şimdi en önde, kupası elinde, yüzü üzgün. Kaan’a bakıyor, başını iki yana sallıyor, yavaşça. Bir abinin üzüntüsü.', 'supheli_tolga'],
      [N, 'Tolga’ya Selma’nın Kaan’dan şüphelendiğini söylemiştin. Dün. Lahmacun masasında. Bu kâğıt bu sabah kavanozda.', 'tolga_yalan'],
      ['selma', 'Kaan. Odama.'],
      [N, 'Kaan pencereden ayrılıyor. Yarım dairenin ortasından geçiyor. Kimse yol vermiyor; kimse yolunu kesmiyor. Senin önünden geçerken bir an duruyor. Gözleri seninkilerde. Bir şey söyleyecek gibi. Söylemiyor.'],
      [N, 'Kapı kapanmadan önce Selma Hanım dönüp ofise bakıyor. Bir bir yüzlere. Seninkinde bir saniye fazla duruyor; ilk gün olduğu gibi. Sonra kapıyı kapatıyor. Kilidin sesi.'],
      [N, 'Selma Hanım’ın kapısı kapanıyor. Ofis hiç bu kadar sessiz olmamıştı. Brif bile yazıcının üstünde donup kalmış. Ve kavanozda, beşinci kâğıt hâlâ okunmayı bekliyor.']],
      son: true,
      gelecek: 'Gelecek bölüm: İlk Maaş. Hesabına bir rakam düşecek, Nurten Abla puantajı kapatacak ve bir turnike, birinin yalan söylediği saati hatırlayacak. Ama önce Kaan o odadan çıkmalı.' }
  }
};
