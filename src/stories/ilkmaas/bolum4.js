import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Sezonluk dizi · Bölüm 4: "Yazıcıdaki İz"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev i4_iz, yan i4_yan. m8 süreli karar (varsayılan supheli_yok).
//   m1b -> g4ara (ara): Kaan simide, Defne lavaboya; Nurten Abla’nın kâğıt defteri (500’den 340: yüz altmış sayfa, beş kopya) ve saksının dibinde
//     "misafir 1907" -> g4_kagit_hesap / g4_kagit_yok (m6 ve m8’de anılır) -> m2
//   m4b -> g4sohbet (sohbet): gece Kaan yazıyor, "bana inanıyor musun" -> g4_kaan_inan / g4_kaan_mesafe (m6’da anılır) -> m5
//   m7b -> g4sira (sıra): perşembe gecesinin saatleri (Defne’nin listesi + yazıcı kaydı) -> g4_saat_dizili / g4_saat_karisik (m8’de anılır) -> m8
export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Parlak’ın sunumunda yedinci sayfada aynı hata vardı: YALNIKAT. Sızıntı kâğıttan.'],
    ['Defne’yle ittifak kurdunuz. Pano ikinizin.', 'ittifak'],
    ['Defne’yle şartlı bir ittifak kurdunuz: her şeyi birbirinize söyleyeceksiniz.', 'ittifak_sart'],
    ['Defne’siz, tek başına bakacağını söyledin.', 'tek_basina'],
    ['Arda’ya inandığını söyledin.', 'arda_inan'],
    ['Nurten Abla’dan turnike kaydını istedin.', 'nurten_kayit'],
    ['Gece Defne’ye yazdın: “Dokuzda köprü.”', 'mesaj_defne']],
  gorevler: [
    { id: 'i4_iz', ad: 'Yazıcının hafızası', alt: 'Sızan sayfalar kâğıttan çıktı. Kâğıt bir yazıcıdan çıkar, yazıcı da her şeyi hatırlar.',
      adimlar: [{ id: 'yazici', ad: 'Yazıcının iş geçmişine bak' }, { id: 'kagit', ad: 'Kâğıdın hesabını tut' }, { id: 'selma', ad: 'Selma Hanım’a kaydı anlat' }, { id: 'sakla', ad: 'Bulduğunu öğle yemeğinde sakla' }], gerek: 3,
      odul: { set: 'i4_iz', guven: { defne: +1 }, not: 'Defne panoya sarı bir not iliştirdi: “Beşinci kopya nerede?”' } },
    { id: 'i4_yan', ad: 'Pazar evde kal', yan: true, alt: 'Bir gün ofisten uzak dur, dedi Kaan. Evde de kimse durmuyor.',
      adimlar: [{ id: 'baba', ad: 'Babanın çizimine ortak ol' }, { id: 'arda', ad: 'Arda’yı kapıda bırakma' }, { id: 'kaan', ad: 'Kaan’a gece cevap ver' }], gerek: 2,
      odul: { not: 'Baban gazetenin kenarına üç martı çizdi. Birinin gagasında bir kalem var.' } }],
  nodes: {
    g4soguk: { set: 'ofis', mood: 'yagmur', soguk: true, lines: [
      [N, 'Cumartesi öğlen. Bir toplantı odasının halısında üç çift çorap. Biri lacivert, biri siyah.'],
      [N, 'Yağmur cama vuruyor. Gri bir kedi iki elin arasında uyuyor. Eller birbirine değmemek için çok uğraşıyor.'],
      [N, 'Kapı aralık. Koridordan bir termosun kapağı açılıyor.'],
      [N, 'Bu halıdan önce bir köprüde bir termos açılacak. Cumartesi sabahı, saat dokuz.']],
      next: 'm0' },

    m0: { set: 'sokak', bolum: 'Bölüm 4 · Yazıcıdaki İz', on: ['defne'], lines: [
      [N, 'Cumartesi sabahı. Köprünün başında termosuyla Defne bekliyor, telefonunda Ozan’ın mesajı açık. Sızıntıyı Kaan’dan önce bulmak için hafta sonunuz var.'],
      [N, 'Saat dokuz, hava gri, yağacak gibi ama naz yapıyor. Martılar korkuluğa dizilmiş, sabah toplantısına gelmiş memurlar gibi.'],
      [N, 'Dün gece Defne’ye “dokuzda köprü” diyen sendin. Defne iki kişilik termos ve bir dosyayla burada. Dosyasız Defne zaten düşünülemez.', 'mesaj_defne'],
      [N, 'Dün gece Kaan’a “Geleceğim” yazdın ve elinde bir poşet susamlı simit var. Ama ofise çıkmadan Defne’nin mesajı geldi: “Köprü. Beş dakika. Lütfen.”', 'mesaj_kaan'],
      [N, 'Dün gece Arda’ya yazmıştın ve bu sabah ondan ses yok. Ama Defne’nin mesajı yedide geldi: “Köprüdeyim. Beklerim.” Ve gerçekten bekliyor.', 'mesaj_arda'],
      ['defne', 'Gece hiç uyumadım. Bütün gece Ozan’ın mesajını okudum. “Gönderen sizin müşteriyi ilk günden biliyormuş.” Ne demek bu? Hangi ilk gün?'],
      [N, 'Defne kapağa tarçınlı çay döküp uzatıyor. Ellerinde mürekkep var, bütün gece yazmış. Dosyadan el yazısı bir liste çıkıyor.'],
      [N, 'Başlık: “Perşembe, 19.00-22.00.” Altında kim kaçta çıktı: Selma 18.00, Nurten 19.30, Tolga 19.50, Defne ve sen 21.30, Kaan 22.30. Defne’nin elinde her şey tabloya dönüşür.'],
      ['defne', 'Benim bildiğim bu kadar. Ama Ozan’ın “ilk günden” dediği şey beni rahatsız ediyor. Biz bu müşteriyi bir haftadır biliyoruz. Kim daha önceden biliyordu?'],
      [N, 'Ortak olmayı kabul etmiştin. Defne listenin altına bir satır eklemiş: “Ortak notları.” Altında senin adın, onun adı, arasında bir artı.', 'ittifak'],
      [N, 'Ortak oldunuz ama şartlıydı. Defne kendi şartına uydu ve Ozan’ı sana gösterdi; şimdi sıranın sende olduğu gözlerinden okunuyor.', 'ittifak_sart'],
      [N, 'Ortaklığı reddetmiştin, Defne yine de burada. Yalnız olan kaybeder demişti; şimdi bunu kanıtlamak ister gibi duruyor.', 'tek_basina'],
      [N, 'Telefonun titriyor. Kaan: “Ofisteyim. Kapı açık. Brif’i ben besledim, Nurten Abla’ya söyleme.” Defne mesajı görünce bir kaşını kaldırıyor.'],
      ['defne', 'Kaan ofiste. Cumartesi. Yalnız. Ya bulmaya çalışıyor ya da silmeye. Hangisi? Ozan’ın mesajını ona gösterelim mi? Yoksa önce kendimiz mi bakalım? Bir de... Ozan’la buluşabilirim. Ama nefret ederim.'],
      [N, 'Defne’nin üç seçeneği masada, yani korkulukta. Bir martı yürüye yürüye termosa göz koyuyor. Toplantıya o da katılmak istiyor.']],
      ipucu: 'Bir kanıtı kime gösterdiğin, onu kimin kanıtı yapar. Bazen önce kendi gözünle bakmak gerekir; bazen bir yabancıya sormak.',
      choices: [
        { t: '“Kaan’a gösterelim. Bu onun da derdi.”', to: 'm0b', set: 'kaana_goster', guven: { kaan: +1 } },
        { t: '“Önce kendimiz bakalım. Ofise çıkıp yazıcıya bakarız.”', to: 'm0b', set: 'kendimiz', guven: { defne: +1 } },
        { t: '“Ozan’la buluş. Kimden aldığını sor. Ben yanında olurum.”', to: 'm0b', set: 'ozan_bulus', guven: { defne: -1 } }] },

    m0b: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Defne yavaşça başını sallıyor. “Peki. Ama ben anlatırım. Benim kuzenim.” Termosu kapatıyor ve ikiniz hanın kapısına yürüyorsunuz.', 'kaana_goster'],
      [N, 'Defne dudaklarında kısa bir gülümsemeyle bakıyor. “Ben de öyle diyecektim” diyor. “Ama sen söyleyince daha iyi oldu. Ortaklık böyle bir şey olmalı.”', 'kendimiz'],
      [N, 'Defne’nin yüzü buruşuyor. “Ozan” diyor, acı ilaç yutar gibi. Mesaj yazıyor, siliyor, yine yazıp gönderiyor. “Pazartesi akşamı. Nişantaşı. Sen de geliyorsun. Söz verdin.”', 'ozan_bulus'],
      [N, 'Hanın kapısı aralık, merdiven ışığı yanık. Cumartesi sabahı seksen altı basamakta sizden başka ses yok.'],
      [N, 'Üçüncü katta dövmecinin kapısı kapalı. İkinci kattaki paspasta “Hoş Geldiniz” yazıyor ama harflerin yarısı silinmiş. Hoş gelmenin de zaman aşımı varmış.'],
      [N, 'Dördüncü katın kapısı ardına kadar açık, içeriden cızırtılı eski bir Türkçe şarkı geliyor. Kaan’ın nostaljik tarafı mı var? Kimin aklına gelirdi.']],
      next: 'm1' },

    m1: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'Kaan bu sabah gri kapüşonlu giymiş, kolları ellerini yutmuş. Saçı ıslak, tıraşsız, masanın üstünde bağdaş kurmuş. Ayağında Selma Hanım’ın terlikleri.'],
      [N, 'Brif onun dizinde. Kaan kediyi okşarken telefonundan eski şarkı çalıyor ve sizi görünce müziği kısmıyor bile; yalnızca başını kaldırıyor.'],
      ['kaan', 'İkiniz birden. Cumartesi. Ya beni yakalamaya geldiniz ya da yardıma. İkisi de olur. Simit var mı?'],
      [N, 'Simidi uzatıyorsun. Kaan ikiye bölüp yarısını Brif’e koklatıyor. Brif burun kıvırıyor, Kaan öbür yarıyı kendisi yiyor. Adil anlaşma.', 'mesaj_kaan'],
      [N, 'Kaan elini uzatıyor ama elin boş. “Peki” diyor. “Simitsiz yardım. En zoru.”', '!mesaj_kaan'],
      [N, 'Defne telefonunu çıkarıp Ozan’ın mesajını Kaan’a uzatıyor. Kaan uzun uzun okuyor; yüzü önce kararıyor, sonra sakinleşiyor.', 'kaana_goster'],
      ['kaan', 'v3 tarama. Kâğıt. Biliyordum. Ama “müşteriyi ilk günden biliyormuş” ne demek? Feride Hanım’ı bu ofiste benden önce tanıyan biri mi?', 'kaana_goster'],
      [N, 'Defne telefonu cebinde tutuyor, Kaan’a göstermiyor. Merdivende anlaştınız: önce kendiniz bakacaksınız. Kaan da sormuyor.', 'kendimiz'],
      [N, 'Defne pazartesi akşamı Ozan’la buluşacak ve Kaan’a bundan söz etmiyorsunuz; sır bir kat daha kalınlaşıyor, kışlık yorgan gibi.', 'ozan_bulus'],
      [N, 'Kaan masasından inip Brif’i yere bırakıyor ve panonun önüne gidiyor. Dünkü liste orada iğneli: dört isim, bir soru işareti.'],
      [N, 'Listenin altında kırmızı büyük harflerle yazıyor: BEŞİNCİ KOPYA. Dün akşam senin söylediğin, Kaan’ın yazdığı.', 'bes_kopya'],
      ['kaan', 'Selma’nın bilgisayarı kilitli. Yazıcı kaydı orada. Pazartesiye kadar açamam; Selma pazar günleri telefona bakmaz, yirmi beş yıldır. Ben de burada oturmuş kedi seviyorum.'],
      [N, 'Ofiste üç yer bir şey saklıyor gibi: kendi ekranı olan yazıcı, mutfağın yanındaki atık kâğıt kutusu ve Tolga’nın tozlu plaketli masası.'],
      [N, 'Defne yazıcıya, Kaan kâğıt kutusuna, sen Tolga’nın masasına bakıyorsun; üçünüz de aynı anda aynı şeyi düşünüyorsunuz: nereden başlamalı?'],
      ['defne', 'Yazıcıların kendi hafızası olur. Babamın eczanesindeki yazıcı her reçeteyi hatırlar. Belki bu da hatırlar.'],
      ['kaan', 'Kâğıt sıkıştı, dedi Tolga. Sıkışan sayfa kutuya atılır. Temizlikçi cuma akşamı geliyor ama kutuyu boşaltmaz, Nurten Abla izin vermez, “geri dönüşüm” diyor.'],
      [N, 'Tolga’nın masası kimsenin dokunmadığı bir yer; on dört yıllık bir abi masası. Ona dokunmak bir sınırı geçmek demek, hem de pasaportsuz.']],
      ipucu: 'Bir makinenin hafızası, bir insanınkinden dürüsttür. Ama bir insanın masası, makinenin hiç bilmediği şeyleri bilir.',
      choices: [
        { t: 'Yazıcının menüsünü aç. İş geçmişine bak.', to: 'm1b', set: 'yazici_bak', delil: 'yazici_kaydi', guven: { defne: +1 }, adim: 'i4_iz.yazici' },
        { t: 'Tolga’nın masasına git. Yalnızca bakmak için.', to: 'm1b', set: 'plaket_gor', guven: { kaan: -1 } },
        { t: 'Kâğıt kutusunu karıştır. Sıkışan sayfayı ara.', to: 'm1b', set: 'cop_bak', guven: { kaan: +1 } }] },

    m1b: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'Yazıcının ekranına dokunuyorsun: iş geçmişi, “Yönetici şifresi gerekli.” Defne: “1907 misafir şifresiydi. Yönetici?” Kaan arkadan: “Dene: 0000. Kimse değiştirmez.” Kavanoz usulü siber güvenlik.', 'yazici_bak'],
      [N, 'Açılıyor. Uzun bir liste: tarih, saat, kullanıcı, dosya, sayı. Parmağınla perşembeye iniyorsun. 19.42.', 'yazici_bak'],
      [N, '“Perşembe, 19.42. Kullanıcı: misafir. Dosya: Yalinkat_On_Sunum_v3. Kopya: 5. Sayfa: 32. Durum: tamamlandı.” Sıkışma yok. Beş kopya, eksiksiz.', 'yazici_bak'],
      ['kaan', 'Beş. Dört dedim. Dört istedim. Tolga basıyordu. Ama misafir kullanıcıyla herkes basabilir. Tolga’nın kendi şifresi var, neden misafirden bastı? Ya da biri onun gönderdiğini mi değiştirdi?', 'yazici_bak'],
      [N, 'Defne ekranın iki fotoğrafını çekiyor, gözleri parlıyor. “Kanıt. İlk gerçek kanıt.” Doğum günü hediyesi açar gibi.', 'yazici_bak'],
      [N, 'Tolga’nın masasına gidiyorsun, dokunmuyorsun, sadece bakıyorsun: simit poşetleri, dergiler, karalamalar. Kupa yok. Eve götürmüş.', 'plaket_gor'],
      [N, 'Plaketin tozunu parmağınla siliyorsun ve altındaki yazı parlıyor: “Yılın Metni 2015. Yalınkat Çay. ‘Bir Bardak Yeter.’ Tolga Erdem.”', 'plaket_gor'],
      [N, 'Yalınkat, on yıl önce. Tolga bu müşteriyle çalışmış, Feride Hanım’ı tanıyor. Merdivendeki kavgada “Bu müşteri benim de müşterim” demişti.', 'plaket_gor'],
      ['kaan', 'Ne yapıyorsun? O Tolga’nın masası. Dokunma. Ne kadar kızgın olursam olayım, bir adamın masası onun evidir. Bırak.', 'plaket_gor'],
      [N, 'Kaan’ın sesi sert ve elini plaketten çekiyorsun. Ama yazıyı unutmuyorsun: “Müşteriyi ilk günden biliyormuş.”', 'plaket_gor'],
      [N, 'Mavi atık kâğıt kutusu ağzına kadar dolu. Kaan’la kutuyu deviriyorsunuz, Defne yanınıza çöküyor. Cumartesi sabahı çöp arkeolojisi.', 'cop_bak'],
      [N, 'Eski çıktılar, menüler, Nurten Abla’nın tabloları. Bir saatte dibi buluyorsunuz. Ne sıkışmış sayfa var ne Yalınkat yazan tek bir kâğıt. Yani “kâğıt sıkıştı” hikâyesi yalan olabilir.', 'cop_bak'],
      ['kaan', 'Hiç sıkışma olmamış o zaman. Ya da sıkışan sayfa buraya atılmamış. Bir kâğıt kendi kendine kaybolmaz.', 'cop_bak'],
      [N, 'Kaan kâğıtların ortasında yerde, saçına zımba teli takılmış. Gülmemek için dudağını ısırıyorsun. “Söyle” diyor. Söylüyorsun. Teli çıkarıp ilk defa gerçekten gülüyor.', 'cop_bak'],
      [N, 'Saat on birde yağmur nihayet kararını veriyor. Pencerelere ince ince vuruyor ve Haliç bir sis tülünün arkasında kayboluyor.']],
      next: 'g4ara' },

    m2: { set: 'ofis', mood: 'yagmur', on: ['kaan', 'defne'], lines: [
      [N, 'Üçünüz Demlik’in halısında: ortada simit, Defne’nin termosu ve Brif. Yağmur cama vuruyor.'],
      [N, 'Defne ayakkabılarını çıkarmış. “Fikir ayaktan girer” diyor. Kaan da çıkarıyor, sen de. Halıda üç çift çorap. Kaan’ınkilerin biri lacivert, biri siyah.'],
      ['defne', 'Kaan Bey, çoraplarınız farklı.'],
      ['kaan', 'Kaan. Cumartesi Bey yok. Ve evet, farklı. Bilerek. Biri pazartesi, biri cuma. Böylece hafta ortası olur.'],
      [N, 'Defne gülüyor, Kaan’ın yanında ilk defa. Sonra rakip olduğunu hatırlayıp eli ağzına gidiyor. Ama iniyor. Yağmur rekabeti bile yumuşatıyor.'],
      [N, 'Kaan’ın telefonu titriyor: “Annem.” Bakıyor, açmıyor, telefonu yüzüstü çeviriyor.'],
      [N, 'Telefon susuyor. Sonra bir mesaj sesi. Kaan bakmıyor. Bir simidi ikiye bölüp yarısını bakmadan uzatıyor.'],
      ['kaan', 'Pazar kahvaltısı. Her cumartesi arar, yarın gel diye. Üç yıldır gitmiyorum. Babamla... konuşmuyoruz. Babam bankacı. Benim reklamcı olmamı hâlâ bir tür hastalık sanıyor. Geçici.'],
      [N, 'Kaan bunu söylerken simit kırıntılarını halıdan tek tek topluyor; gözleri halıda, her kırıntıyı avucunun içinde biriktiriyor.'],
      [N, 'Senin annen çantana KPSS kitabı koymuştu. Kaan’ın babası onun işini hâlâ hastalık sanıyor. Herkes bir evden geliyor.', 'kpss_canta'],
      [N, 'Kaan’ın annesi her cumartesi arıyor, seninki her gün on iki buçukta. Ama Kaan’ınki hâlâ arıyor; üç yıldır.'],
      [N, 'Defne termosu alıp kalkıyor. “Çay tazeliyorum. Uzun sürebilir. Ocak kırık.” Kapıyı aralık bırakıyor. Defne usulü incelik.'],
      [N, 'Kaan’la yalnızsınız. Brif aranızda, kuyruğu dizine dolanmış. Yüzüstü telefonun kenarından ışık sızıyor: bir mesaj daha.']],
      ipucu: 'Kaan bir kapı araladı. İçeri girmek de, kapıyı kibarca kapatmak da bir şey söyler. Gülmek bazen en iyi kapıdır.',
      choices: [
        { t: '“Git yarın. Bir simit al, kapıyı çal. Üç yıl yeter.”', to: 'm2b', set: 'kaan_anne_git', guven: { kaan: +1 } },
        { t: '“Neden? Gerçekten neden? Yalnızca reklam yüzünden mi?”', to: 'm2b', set: 'kaan_neden', guven: { kaan: +1 } },
        { t: '“Babana çay ocağını sat. Bir cümleyle. Kırmızı kalemle.”', to: 'm2b', set: 'kaan_saka2', guven: { defne: +1 } }] },

    m2b: { set: 'ofis', mood: 'yagmur', on: ['kaan'], lines: [
      [N, 'Kaan uzun uzun bakıyor, sonra telefonu çevirip okuyor. Annesi: “Menemen yapacağım. Sen severdin.” Çenesi kasılıyor, sonra gevşiyor.', 'kaan_anne_git'],
      ['kaan', 'Menemen. Soğanlı. Babam soğansız sever, annem her pazar iki tava yapar. Üç yıldır iki tava. Birini kim yiyor acaba?', 'kaan_anne_git'],
      [N, 'Kaan telefonu alıp bir şey yazıyor ve gönderiyor. Ekranı göstermiyor, ama yüzündeki ifade bir şey söylüyor: belki yarın bir kapı çalınacak.', 'kaan_anne_git'],
      [N, 'Kaan bir süre susup Brif’in kulağının arkasını kaşıyor, kedi mırlıyor. Sonra konuşuyor; yavaş, kelimeleri birer birer yerine koyarak.', 'kaan_neden'],
      ['kaan', 'Ağabeyim vardı. Bankacı oldu, babam gibi. Sonra bir gün bir otobüse binip gitti. Kanada. Babam benden ağabeyimin olmadığı her şeyi istedi. Ben de ağabeyimin olmadığı her şeyi oldum. Bilerek.', 'kaan_neden'],
      [N, 'Bunu kimseye anlatmamış. Sesindeki çatlaktan belli. Bitirince yorgun bir gülümsemeyle bakıyor. “Bu da mezarlığa” diyor.', 'kaan_neden'],
      [N, 'Kaan donuyor, sonra bütün yüzüyle gülmeye başlıyor. Kırmızı kalemle bir peçeteye bir şey yazıp gösteriyor.', 'kaan_saka2'],
      [N, 'Peçetede yazıyor: “Baba. Oğlun kırık ama çalışıyor. K.” Kaan peçeteyi katlayıp cebine koyuyor; mezarlığa değil.', 'kaan_saka2'],
      ['kaan', 'Bunu göndermeyeceğim. Ama saklayacağım. Bir gün belki.', 'kaan_saka2'],
      [N, 'Defne termosla dönüyor, kapıda durup bakıyor: aranızdaki mesafeye, kedinin üstünde buluşan ellerinize. Bir şey demeden çayları dolduruyor. Ama bir yapışkan nota ihtiyacı var gibi.'],
      [N, 'Saat birde yağmur diniyor. Kaan pencereyi açıyor, içeri tuz ve kızarmış ekmek kokusu giriyor.'],
      ['kaan', 'Pazartesi Selma’nın kaydına bakacağım. Elimizde ne varsa onunla gideceğiz. Siz de pazar günü dinlenin. Ciddiyim. Bir gün ofisten uzak durun. Ben duramam ama siz durun.']],
      next: 'm3' },

    m3: { set: 'ev', on: ['baba'], lines: [
      [N, 'Pazar sabahı annen komşunun altın gününde. Ev sessiz: çaydanlığın fokurtusu, babanın gazete hışırtısı.'],
      [N, 'Baban pijamanın üstüne hırka giymiş, gözlük burnunun ucunda. Masada iki gazete, bir kalem, soğumuş bir çay.'],
      [N, 'Yanına oturuyorsun. Baban başını kaldırmıyor ama gazeteyi sana doğru biraz kaydırıyor; bu, babanın kırk yıllık “otur” deme biçimi.'],
      [N, 'Gazetenin kenarlarında kurşun kalemle minik çizimler var: burnu kocaman bir bakan, bacakları upuzun bir futbolcu, kendi kendine konuşan bir martı. Bunları kim çizdi?'],
      [N, 'Çizimler iyi. Gerçekten iyi. Birkaç çizgiyle bakanın bütün kibri yakalanmış.'],
      [N, 'Baban baktığını fark edip gazeteyi hafifçe çekiyor, sonra bırakıyor; çekmekten vazgeçiyor.'],
      ['baba', 'Boş vakit. Emekli adamın işi. Gazete okurken elim durmuyor. Annen kızar, gazeteyi kirletiyorsun diye. Ben de kenarlara çiziyorum, haberlere değil.'],
      [N, 'KPSS kitabı babanın komodininde, arasında bir kalem.', 'kpss_baba'],
      [N, 'Annen senin adına başvuruyu yaptı ve onay kâğıdı buzdolabının kapağında bir mıknatısla asılı. Baban arada bir ona, sonra sana bakıyor.', 'kpss_kayit'],
      [N, 'Kaydolmam dediğinden beri annen babana daha çok, sana daha az konuşuyor. Baban bunu biliyor. Çayını ağzına kadar dolduruyor, annen gibi.', 'kpss_ret'],
      [N, 'Baban spor sayfasında yeni bir çizime başlıyor: kalem tutan bir el, ucundan çıkan çizgi sayfanın dışına gidiyor.'],
      [N, 'Dışarıdan pazar sesleri: “Kiraz, kiraz!” diye bağıran satıcı, bisiklet zili. İçeride kırk yıllık bir sessizlik.'],
      [N, 'Elinin altındaki kâğıda bakıyorsun ve bir şey soracaksın. Ne?']],
      ipucu: 'Babanın kenarlara çizdikleri, sayfanın ortasına yazılmayan şeyler. Bazı sorular bir kapıyı açar, bazı sessizlikler bir kapıyı korur.',
      choices: [
        { t: '“Baba, bunları ne zamandır çiziyorsun?”', to: 'm3b', set: 'baba_cizim', guven: { anne: -1 }, adim: 'i4_yan.baba' },
        { t: '“Baba, sen olsan memur mu olurdun, reklamcı mı?”', to: 'm3b', set: 'baba_memur', guven: { anne: +1 } },
        { t: 'Bir şey sorma. Kalemi al, onun çizdiği martının yanına bir tane daha çiz.', to: 'm3b', set: 'baba_sus', adim: 'i4_yan.baba' }] },

    m3b: { set: 'ev', on: ['baba'], lines: [
      [N, 'Baban kalemi bırakıyor, gözlüğünü çıkarıp hırkasının ucuyla siliyor ve uzun süre bir şey demiyor.', 'baba_cizim'],
      ['baba', 'On altı yaşımdan beri. Bir mizah dergisine yollamıştım bir tane. Cevap geldi; gel, dediler. Dedemin dükkânının arkasındaki odada üç gün düşündüm. Sonra PTT’nin sınavına girdim. Dedem “Devlet kapısı” dedi. Annen de şimdi aynı şeyi diyor.', 'baba_cizim'],
      [N, 'Baban gazeteyi katlıyor. “Annene söyleme. Bilmiyor. Kırk yıldır bilmiyor.” Kalkıp mutfağa gidiyor, çaydanlığın sesi yükseliyor.', 'baba_cizim'],
      [N, 'Baban seni uzun uzun süzüyor, sonra gazetenin kenarındaki ele bir çizgi ekliyor; elin parmakları açılıyor, kalemi bırakıyor gibi.', 'baba_memur'],
      ['baba', 'Ben memur oldum. Kırk yıl. Mektup taşıdım. Her mektup başkasının hikâyesiydi. İyi bir hayattı. Ama ben olsam... Ben olmadım. Sen ol. Ne olacaksan.', 'baba_memur'],
      [N, 'Ne demek istediğini soruyorsun. Baban omuz silkiyor. “Annen haklı. Devlet kapısı kapanmaz. Ama bazen insan o kapının önünde kırk yıl durur.”', 'baba_memur'],
      [N, 'Kalemi alıp babanın martısının yanına bir martı daha çiziyorsun. Kanatları eğri, gagası büyük, kâbus görüyor gibi. Baban gülüyor, bu sefer bıyığından taşıyor.', 'baba_sus'],
      [N, 'Baban senin martının gagasına bir simit, kendininkine bir mektup çiziyor. İki martı, iki yük. Hiçbir şey söylemiyor. Gerek de yok.', 'baba_sus'],
      [N, 'Öğleden sonra kapı çalıyor. Annen değil, onun anahtarı var. Zil iki kez, kısa kısa çalıyor; eskiden tanıdığın bir çalış bu ve kalbin bir an duruyor.']],
      next: 'm4' },

    m4: { set: 'ev', on: ['arda', 'anne'], lines: [
      [N, 'Kapıyı açıyorsun. Arda. Elinde kese kâğıdı, içinden taze ekmek kokusu. Ne önlük var ne kalem, saçları yağmurdan ıslak.'],
      ['arda', 'Adresi unutmamışım. Üniversitede bir kez gelmiştim, hatırlıyor musun? Annen bana dolma vermişti. Altı tane. “Biri kimseye” yazıyordu kâğıtta.'],
      [N, 'Tam o anda merdivende topuk sesleri. Annen altın gününden dönmüş, elinde kek tabağı. Arda’yı görünce tabak havada kalıyor.'],
      ['anne', 'Arda? Arda oğlum? Sen misin? Eskişehirli Arda? Vay! Ne işin var burada? Ne kadar uzamışsın! Zayıflamışsın! Yemek yemiyor musun?'],
      [N, 'Annen Arda’yı hep sevdi, unutmuşsun. Ayrıldığınızı söylediğinde iki gün seninle konuşmamıştı. Resmen Arda’nın tarafını tutmuştu.'],
      [N, 'Arda annene önce sol tarafı, sonra sağ tarafıyla gülümsüyor. Annen onun kolunu tutmuş, kek tabağını eline tutuşturuyor bile.'],
      [N, 'Arda annenin omzunun üstünden sana dönüp sesini alçaltıyor, ama annen yine de duyuyor; annen her şeyi duyar, gerekirse duvarların arkasından.'],
      ['arda', 'Klasörü buldum. Parlak’ın sisteminde. Fotoğraflar orada. Ama kilitli. Bir alt klasörde. Adı “Kaynak_K.” Kilidi açmak için biraz zaman lazım. Bir hafta. Belki iki. Dikkat etmem lazım.', 'arda_foto'],
      ['arda', 'Parlak’ın sisteminde bir klasör var. Merak ettim, baktım. Senin için değil, kendim için. Adı “Kaynak_K.” Kilitli. K ne demek, bilmiyorum.', '!arda_foto'],
      [N, 'K. Kırmızı kalemle atılan imza: “Bana satamadın. K.” Midende bir şey dönüyor, sonra kendine kızıyorsun; K bin şey olabilir. Ama aklından çıkmıyor.'],
      [N, 'Kaan’a Arda’nın adını sen vermiştin ve Arda bunu bilmiyor. Şimdi elinde ekmekle kapında, senin için bir klasöre bakmış.', 'itiraf_arda'],
      [N, 'Ona inanmadığını söylemiştin. Arda yine de gelmiş; sen inanmasan da.', 'arda_suphe'],
      [N, 'Annen gözlerini kısmış, ikinize bakıyor. Bir şey anladı. Ne anladığını bilmiyorsun ama dosyaya çoktan kaldırdı.'],
      ['anne', 'Kapıda konuşulmaz. Gel içeri oğlum. Çay demliyorum. Kek var. Babası da evde. Gel, gel.']],
      ipucu: 'Annenin kapısı her zaman açık. Seninki? Arda’yı nereye kadar içeri alacağın, geçmişe nereye kadar izin verdiğin.',
      choices: [
        { t: '“Gel içeri. Annem haklı.”', to: 'm4b', set: 'arda_iceri', guven: { arda: +1, anne: +1 }, adim: 'i4_yan.arda' },
        { t: 'Merdivene çık. “Burada konuşalım. İki dakika.”', to: 'm4b', set: 'arda_merdiven', guven: { arda: +1 }, adim: 'i4_yan.arda' },
        { t: '“Teşekkür ederim Arda. Ama şimdi olmaz.”', to: 'm4b', set: 'arda_gonder', guven: { arda: -1, kaan: +1 } }] },

    m4b: { set: 'ev', on: ['arda', 'anne', 'baba'], lines: [
      [N, 'Arda salona giriyor. Baban gazetenin arkasından “Arda” diyor, Arda “Recep amca” diyor, baban gazeteyi indiriyor. Babanın hoş geldin deme şekli bu.', 'arda_iceri'],
      [N, 'Annen kek dilimliyor, soru yağdırıyor. Arda sabırla anlatıyor: Eskişehir’den sonra İstanbul, kafe, çizimler, kira. Bir de köpek, adı Fermuar. İstemeden gülüyorsun.', 'arda_iceri'],
      [N, 'Giderken annen Arda’ya bir saklama kabı tutuşturuyor, üstünde sarı not: “Hepsini ye.” Arda nota bakıyor, sonra sana. Gözleri ıslak.', 'arda_iceri'],
      [N, 'Merdivenin basamağına oturuyorsunuz. Yukarıda bir çocuk ağlıyor, aşağıda bir televizyon. Arda’nın dizi dizine yakın, ekmek poşeti aranızda.', 'arda_merdiven'],
      ['arda', 'Bilmen gerek. O gün otogarda otobüse binmedim çünkü korktum. Sen büyük şehre, büyük hayata gidiyordun. Ben kahve yapıyordum. Şimdi de kahve yapıyorum. Ama artık korkmuyorum.', 'arda_merdiven'],
      [N, 'Arda ekmeği kucağına bırakıp kalkıyor. “Annene selam. Keki de bir dahakine.” Bir kat aşağıda durup yukarı bakıyor, sonra iniyor.', 'arda_merdiven'],
      [N, 'Arda gülümsüyor, ama sadece sol tarafı. Kese kâğıdını uzatıyor. “Ekşi maya. Kendim yaptım.” Merdivenden iniyor.', 'arda_gonder'],
      [N, 'Annen kapıda kalmış. “Ayıp ettin” diyor sadece. İçeri girerken alçak sesle: “O çocuk seni severdi. Hâlâ da seviyor.”', 'arda_gonder'],
      [N, 'Akşam, odanda, yatağındasın. K. Kaynak_K. Kırmızı kalem. Levent. Bir hafta. Kafan bir pano gibi; bütün kâğıtlar iğnelenmiş, ortası hâlâ bomboş.'],
      [N, 'Telefon titriyor. Annen mutfaktan mesaj atıyor, yüzüne söyleyemiyor çünkü: “Yarın sabah sekizde dayın seni tapuya götürecek. Müdürle tanışacaksın. Sadece tanışma. Söz verdim. Lütfen.”']],
      next: 'g4sohbet' },

    m5: { set: 'resmi_daire', on: ['dayi'], lines: [
      [N, 'Pazartesi sabah sekiz, tapu müdürlüğü. Floresan ışıklı uzun koridor, numaratör kırmızı yanıyor: 047.'],
      [N, 'Plastik sandalyelerde uyuklayan bir amca, bebek sallayan bir kadın. Duvardaki saat durmuş. Burada zaman da sıra bekliyor.'],
      [N, 'Dayın önden yürüyor, herkes onu tanıyor. Güvenlik selam veriyor, çaycı “Necmi Bey, her zamankinden mi?” diye soruyor.'],
      ['dayi', 'Gördün mü? Otuz yıl. Burada herkes beni tanır. Sen de bir gün böyle yürürsün. Gel, müdürümüz Hayati Bey. İyi adamdır. Sert görünür ama altın kalplidir.'],
      [N, 'Müdürün odası koridorun sonunda: büyük ahşap masa, bayrak, dosya yığını. Duvardaki takvim iki ay önce takılıp kalmış.'],
      [N, 'Masanın arkasındaki adam ellisini geçmiş; saçları geriye taranmış, bıyıkları özenle kesilmiş. Ayağa kalkmıyor, elini oturduğu yerden uzatıyor.'],
      [N, 'Bir memur kolunda dosyalarla geçiyor, kenarlardan renkli kâğıtlar sarkıyor. Defne’nin notları aklına geliyor, gülümsüyorsun.'],
      [N, 'Telefonun cebinde titriyor. Defne: “Neredesin? Kaan Selma’nın odasında. Kayıt açılıyor. Dokuzda toplantı.” Saat sekiz on.'],
      [N, 'Müdür seni süzüp dosyasına bir şey yazıyor ve buharı çoktan kaçmış soğuk çayından bir yudum alıyor. Sonra konuşuyor; sesi düz, bir daktilo gibi.'],
      [N, 'Annen başvuruyu yapmıştı. Müdürün masasında, dosyaların en üstünde senin adın yazan bir çıktı duruyor; başvuru numaran yuvarlak içine alınmış.', 'kpss_kayit'],
      [N, 'Başvuru yapmadın ve müdür bunu biliyor, dayın söylemiş. Gözlerinde tek bir soru var: o zaman neden buradasın?', 'kpss_ret'],
      [N, 'Annen dayına kadrolu olduğunu söylemişti; dayın da müdüre söylemiş olmalı: “Reklamda kadrolu, ama bizim çocuk bizim kapıya gelir.”', 'anneye_yalan'],
      ['dayi', 'Hayati Bey, bizim yeğen. Okumuş, yazmış, akıllı. Şimdilik reklamda ama gönlü devlette. Değil mi?'],
      [N, 'Dayın sana bakıyor, müdür sana bakıyor. Numaratör 048’e geçiyor, telefon yine titriyor. Saat sekiz on beş.']],
      ipucu: 'Bir kapıdan girmek, o kapıyı kapatmak değildir. Ama bazı kapılar, girerken nasıl girdiğini hatırlar.',
      choices: [
        { t: 'Otur. Kibarca tanış. Müdürün sorularını cevapla.', to: 'm5b', set: 'tapu_tanis', guven: { anne: +1, kaan: -1 } },
        { t: '“Kusura bakmayın, işe geç kalıyorum.” Özür dile, çık.', to: 'm5b', set: 'tapu_kac', guven: { anne: -1, kaan: +1 } },
        { t: '“Hayati Bey, açık konuşayım: gönlüm şimdilik reklamda. Ama sizi tanımak güzeldi.”', to: 'm5b', set: 'tapu_acik' }] },

    m5b: { set: 'resmi_daire', on: ['dayi'], lines: [
      [N, 'Oturuyorsun. Müdür soruyor: okul, ortalama, planlar. Her cevabı bir dosyaya yazıyor. Yirmi dakika böyle geçiyor.', 'tapu_tanis'],
      [N, 'Çıkarken müdür ilk defa gülümsüyor. “Sınavı geçin, gerisini konuşuruz.” Dayın kolunu omzuna atıyor. Telefonda dört cevapsız: Defne, Defne, Kaan, Defne.', 'tapu_tanis'],
      [N, 'Ayağa kalkıyorsun. Dayının yüzü kızarıyor, müdürün eli havada kalıp iniyor. “Gençler” diyor dayına. “Hep acele.” Dayın bir şey diyecek, demiyor.', 'tapu_kac'],
      [N, 'Koridorda koşuyorsun, numaratör 049. Arkandan dayın: “Annene ne diyeceğim?” Cevap vermeden metroya iniyorsun. Tapu tarihinin en kısa mülakatı.', 'tapu_kac'],
      [N, 'Müdür kaşlarını kaldırıyor ve bir an sessizlik oluyor. Sonra beklenmedik bir şey oluyor: müdür gülüyor; kısa, kuru, ama gerçek.', 'tapu_acik'],
      ['dayi', 'Ne diyorsun sen? Hayati Bey, kusura bakmayın, genç...', 'tapu_acik'],
      [N, 'Müdür eliyle dayını susturuyor. “Benim kızım da öyle dedi. Şimdi Berlin’de grafiker. Yılda bir gelir. Ama mutlu. Kapı açık, gönlün değişirse.” Dayın kızgın mı gururlu mu, karar veremiyor.', 'tapu_acik'],
      [N, 'Metroda Defne’den fotoğraf: Selma Hanım’ın ekranında yazıcı kaydı. “Kaan gösterdi Selma’ya. Beş kopya. Misafir. 19.42. Selma çok sessiz. Bu iyi değil.”'],
      [N, 'Kaydı sen de görmüştün, cumartesi, yazıcının kendi ekranında. Selma Hanım şimdi aynı şeyi kendi ekranında görüyor.', 'yazici_bak']],
      next: 'm6' },

    m6: { set: 'ofis', on: ['selma', 'kaan', 'defne'], lines: [
      [N, 'Ofise girdiğinde saat dokuzu geçiyor. Selma Hanım’ın odasının kapısı açık ve içerideki üç kişi, Selma Hanım, Kaan ve Defne, aynı anda sana dönüyor.'],
      [N, 'Aklında Nurten Abla’nın defteri: beş yüz yaprak, geriye üç yüz kırk. Yüz altmış sayfa. Dört kopya dağıtıldı, beşincisi yok.', 'g4_kagit_hesap'],
      [N, 'Kaan sana bir an bakıyor. Gece yazdığın “şimdilik” hâlâ ekranında açık olmalı.', 'g4_kaan_inan'],
      [N, 'Kaan sana bakmıyor. Gece sorduğu soru ikinizin arasında, cevapsız duruyor.', 'g4_kaan_mesafe'],
      [N, 'Selma Hanım’ın odası ofisin tek kapalı odası: kitaplar, fesleğen, Türk kahvesi, köşede Brif’in hasır sepeti. Kedinin yazlığı.'],
      [N, 'Geç kaldın. Kaan sormuyor ama kaşları bir milim yukarıda. İki kişiyi birden memnun etmenin formülü hâlâ bulunamadı.', 'tapu_tanis'],
      [N, 'Erken geldin sayılır. Kaan saatine bakıp başını sallıyor, Defne yanındaki sandalyeyi sana doğru itiyor.', '!tapu_tanis'],
      ['selma', 'Otur. Kaan kaydı gösterdi. Beş kopya, misafir kullanıcı. Biri dört istenen kopyayı beşe çıkardı. Ya da beşinciyi sonradan bastı, aynı işte. Bu bir kişi. Bu ofisten. Bu benim ofisim.'],
      [N, 'Selma Hanım’ın sesi alçak, ama içinde bir şey kırılmış. Gözlüğü masanın üstünde yüzüstü duruyor; gözleri gözlüksüz çıplak ve yorgun.'],
      ['selma', 'Kaan bana bir şey söylemedi daha. Ama sen söyleyebilirsin. Bu hafta sonu ne buldunuz? Her şeyi söyleyin. Ben burada yaş almış bir kadınım, sırları severim ama kendi ofisimdekileri değil.'],
      [N, 'Defne’ye bakıyorsun. Ozan’ın mesajı, Defne’nin kuzeni. Defne bir şey istiyor, söyle ya da söyleme. Hangisini, bilemiyorsun.'],
      [N, 'Ortaksınız ve Defne’nin sırrı senin de sırrın. Ama Selma Hanım’ın gözleri her şeyi istiyor.', 'ittifak'],
      [N, 'Defne şartını yerine getirdi, sana her şeyi söyledi. Şimdi onun söylediğiyle ne yapacaksın?', 'ittifak_sart'],
      [N, 'Cumartesi kâğıt kutusunda saatlerce aradınız ve hiçbir şey çıkmadı. Selma Hanım’a anlatacak bir şey yok orada, yalnızca bir yokluk.', 'cop_bak'],
      [N, 'Tolga’nın plaketini gördün: Yalınkat, 2015. Selma Hanım bunu elbette biliyordur. Ama bunu hiç bir şüphe olarak düşünmüş müdür?', 'plaket_gor']],
      ipucu: 'Selma Hanım her şeyi istiyor. Ama her şeyi söylemek bazen birinin güvenini harcamaktır. Neyi saklayacağın, kimi koruyacağın demek.',
      choices: [
        { t: 'Ozan’ın mesajını anlat. Defne’ye bakarak.', to: 'm6b', set: 'selma_ozan', guven: { defne: -2 } },
        { t: '“Yazıcının kendi kaydı da var. Sıkışma olmamış. Beşinci kopya bilerek basılmış.”', to: 'm6b', set: 'selma_yazici', delil: 'yazici_kaydi', guven: { kaan: +1 }, adim: 'i4_iz.selma' },
        { t: '“Henüz anlatacak kadar emin değiliz. Bir hafta daha.”', to: 'm6b', set: 'selma_bekle', guven: { defne: +1 } }] },

    m6b: { set: 'ofis', on: ['selma', 'kaan', 'defne'], lines: [
      [N, 'Anlatıyorsun: Ozan, silinen mesaj, v3 tarama, “sizin ajanstan biri.” Defne bembeyaz. Ağzını açıp kapatıyor, sonra gözünü pencereye dikiyor.', 'selma_ozan'],
      ['selma', 'Tarama. Demek ki kâğıt taranmış ya da fotoğraflanmış. Defne, kuzenin bunu sana neden gönderdi? Seni korumak için mi, seni kullanmak için mi?', 'selma_ozan'],
      [N, 'Defne bir şey diyemiyor. Selma Hanım ona şüpheyle değil, merakla bakıyor. Ama Defne bunu bilmiyor.', 'selma_ozan'],
      [N, 'Selma Hanım yazıcı kaydını açıyor. “Sıkışma yok. Olsa burada yazardı.” Gözlüğünü takıp uzun süre ekrana bakıyor.', 'selma_yazici'],
      ['selma', 'Kim söyledi kâğıt sıkıştığını? Kim bastı bunu? Kaan, sen göndermedin mi?', 'selma_yazici'],
      ['kaan', 'Ben göndermedim. Tolga bastı. Ama Tolga’nın gönderdiği bilgisayar ortak bilgisayardı. Misafir. Herkes oradan basar.', 'selma_yazici'],
      [N, 'Selma Hanım başını sallıyor. “Bir hafta. Ama sonunda bana bir isim lazım. Yoksa ben bir isim seçerim ve hoşunuza gitmez.”', 'selma_bekle'],
      [N, 'Masanın altında Defne elini bir saniyeliğine dizine koyup çekiyor. Teşekkür bu; bir sırrı daha korudun.', 'selma_bekle'],
      [N, 'Selma Hanım ikinizi gönderip Kaan’ı alıkoyuyor. Kapı kapanırken Selma Hanım’ın elinde bir kâğıt görüyorsun. Taksi fişi mi?']],
      next: 'm7' },

    m7: { set: 'ofis', on: ['tolga', 'nurten'], lines: [
      [N, 'Öğle arası. Tolga ortada kollarını açmış: “Bugün öğle yemeği benden! Lahmacun! Bu hafta biraz neşelenelim, yazık bize.”'],
      [N, 'Tolga telefonda sipariş verip herkese acılı mı acısız mı diye soruyor. Nurten Abla “Bana iki, birini akşama” diyor, ofis biraz gevşiyor. Lahmacun, en eski arabuluculuk yöntemi.'],
      [N, 'Lahmacunlar geliyor, ayranlar dağıtılıyor. Tolga herkesin tabağına limon sıkıp maydanoz koyuyor. Babacan, eli bol.'],
      [N, 'Tolga senin yanına oturuyor, DÜNYANIN EN İYİ ABİSİ kupasını da getirmiş ve yine gövdesinden tutuyor. İçinde ayran var; bıyığının ucunda da bir damla.'],
      ['tolga', 'Sabah Selma’nın odasındaydınız. Uzun sürdü. Ne dedi? Kaan’dan şüpheleniyor mu? Ben bir şey demiyorum, Nurten gibi. Ama merak ediyorum, abi olarak. Sizi koruyabilir miyim, onu bilmek istiyorum.'],
      [N, 'Tolga’nın gözleri sıcak, elini omzuna koyuyor. Ağır, güven veren bir el. Masanın öbür ucunda Nurten Abla gözünü senden ayırmıyor.'],
      [N, 'Tolga’nın plaketi gözünün önünde: Yalınkat, 2015, Bir Bardak Yeter. Tolga bunu hiç söylemedi. Neden?', 'plaket_gor'],
      [N, 'İlk gün fikrini Tolga’ya anlatan sendin ve iki kelimeni kâğıda o geçirdi; abi gibi, çırak gibi. Şimdi abi sana soru soruyor.', 'fikir_tolga'],
      [N, 'Selma Hanım’a yazıcı kaydını anlattın. Tolga “kâğıt sıkıştı” demişti, kayıtta sıkışma yok. Tolga’nın gözleri sıcak, ama soru soran gözler.', 'selma_yazici'],
      [N, 'Nurten Abla Tolga’nın sorusunu dinlerken lahmacununu bırakıyor. Nurten Abla’nın lahmacun bırakması küçük çaplı deprem demek.', 'nurten_kayit'],
      ['tolga', 'Söyle çırak. Aramızda. Biz eskiyiz bu ofiste, ben ve Nurten. Biz bu kavanozu doldurduk. Sana bir şey olmasın.']],
      ipucu: 'Bir abiye güvenmek kolaydır. Ama her soru bir yardım eli değildir; bazı sorular, sorulan cevabı nereye taşıyacağını bilir.',
      choices: [
        { t: 'Anlat: “Yazıcı kaydı. Beş kopya, misafir, sıkışma yok.”', to: 'm7b', set: 'tolga_anlat' },
        { t: '“Selma Hanım bize de pek bir şey söylemedi abi.”', to: 'm7b', set: 'tolga_sakla', guven: { kaan: +1 }, adim: 'i4_iz.sakla' },
        { t: '“Kaan’dan şüpheleniyor galiba.” Bak bakalım ne diyecek.', to: 'm7b', set: 'tolga_yalan', guven: { kaan: -1 } }] },

    m7b: { set: 'ofis', on: ['tolga', 'nurten'], lines: [
      [N, 'Tolga dinleyip başını sallıyor. Bir an, çok kısa bir an, eli kupanın kulpuna gidiyor; sonra yeniden gövdeye dönüyor.', 'tolga_anlat'],
      ['tolga', 'Beş kopya mı? Vay. Ben dört bastım, eminim. Ama misafirle basınca bazen yazıcı eski işi de tekrar eder, bilirsin, sırada kalırsa. Teknik bir şey. Ben Nurten’e çok söyledim, bu yazıcı yaşlı.', 'tolga_anlat'],
      [N, 'Mantıklı geliyor. Belki. Ama kayıtta sıkışma yoktu. Tolga önce “kâğıt sıkıştı” demişti, şimdi “yazıcı tekrar etti” diyor. İki ayrı hikâye.', 'tolga_anlat'],
      [N, 'Tolga gülüyor. “Selma hep böyledir” diyor. “Kimseye bir şey söylemez, herkes her şeyi söyler. Kavanoz gibi.” Lahmacununu dürüyor ve konu kapanıyor.', 'tolga_sakla'],
      [N, 'Nurten Abla masanın öbür ucundan, gözlükleri burnunun ucunda, sana bakıp çok hafifçe başını sallıyor. Bir onay mı, bir uyarı mı?', 'tolga_sakla'],
      [N, 'Tolga’nın yüzünde bir şey kıpırdıyor, rahatlama mı? Hemen bastırıyor. “Kaan mı? Ben de korkuyordum. Levent. O öğle yemeği. Çocuk hırslı, söyledim sana.”', 'tolga_yalan'],
      ['tolga', 'Ama yine de ona yazık. Biri ona sahip çıkmalı. Ben çıkarım. Abi dediğin böyle olur.', 'tolga_yalan'],
      [N, 'Lahmacunlar bitiyor, kâğıtlar toplanıyor. Nurten Abla lokum kutusunu açıp herkese dağıtıyor ve sana uzatırken kulağına eğiliyor.'],
      ['nurten', 'Ay sonuna iki hafta. Maaşlar yatınca puantajı kapatırım. Kimin kaçta çıktığı yazar orada. Ben bir şey demiyorum. Gel o zaman.'],
      [N, 'Lokum dilinde eriyor ve gül kokusu bir süre daha ağzında kalıyor.'],
      [N, 'Nurten Abla geri çekiliyor. Tolga kupasını yıkamak için mutfağa gidiyor ve lavabonun başında yine kulpunu değil, gövdesini kavrıyor; su sesi.']],
      next: 'g4sira' },

    // Mini oyun (ara): cumartesi, Kaan simide, Defne lavaboya. Ofiste beş dakika yalnızsın.
    g4ara: { set: 'ofis', mood: 'yagmur', lines: [
      [N, 'Kaan “Simit” deyip merdivene çıkıyor. Defne lavaboda, termosunu yıkıyor. Ofiste beş dakika yalnızsın.'],
      [N, 'Yazıcı bir şey hatırlıyorsa, kâğıt da hatırlar. Nurten Abla her yaprağı sayar. Herkes bilir.']],
      ipucu: 'Nurten Abla sayılarını gözden uzak ama elinin altında tutar. Şifreler ise hep bir yere yapıştırılır.',
      oyun: { tur: 'ara', soru: 'Kaan dönmeden kâğıdın izini sür.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'cam_oda', ad: 'Camlı toplantı odası', t: 'Demlik’in masasında Nurten Abla’nın kâğıt defteri. “Perşembe: bir top açıldı, 500. Cuma sabah: 340.” Yüz altmış sayfa.' },
          { yer: 'saksi', ad: 'Pencere önündeki saksı', t: 'Saksının dibine bir yapışkan not sıkışmış: “misafir 1907.” Nurten Abla’nın yazısı. Şifreyi bilmeyen kalmamış.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Haliç gri. Bir martı camın önünde duruyor, sana bakıyor. Tanık değil, simit bekliyor.' },
          { yer: 'buyuk_saksi', ad: 'Büyük saksı', bos: true, t: 'Saksının arkasında Brif’in tüyleri ve bir silgi. Kedi de saklanmayı biliyor.' },
          { yer: 'kolon', ad: 'Beton kolon', bos: true, t: 'Kolonda “Asansör yoktur, umut vardır” tabelası. Altına biri kurşun kalemle eklemiş: “Merdiven var.”' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda bir zımba teli. Kaan’ın saçından düşmüş olmalı. Saklıyorsun. Neden sakladığını bilmiyorsun.' }],
        sonucMetni: { tamam: 'Yüz altmış sayfa. Otuz ikiye bölünce beş. Merdivenden Kaan’ın ayak sesi geliyor.', eksik: 'Merdivenden Kaan’ın ayak sesi geliyor. Defteri bulamadan kapı açılıyor.' } },
      choices: [
        { t: 'Kâğıdın hesabını buldun: beş kopya.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_kagit_hesap', adim: 'i4_iz.kagit' },
        { t: 'Kaan dönmeden bulamadın.', to: 'g4ara_kotu', set: 'g4_kagit_yok' }] },

    g4ara_iyi: { set: 'ofis', mood: 'yagmur', on: ['defne'], lines: [
      [N, 'Defne lavabodan dönüyor. Defterin sayfasını ona gösteriyorsun. Defne hiçbir şey demeden telefonuyla fotoğrafını çekiyor.'],
      ['defne', 'Dört kopya dağıtıldı. Biri bende, biri sende, biri Kaan Bey’de, biri Tolga Abi’de. Beşincisi nerede?']],
      next: 'm2' },

    g4ara_kotu: { set: 'ofis', mood: 'yagmur', on: ['kaan'], lines: [
      [N, 'Kaan elinde simit poşetiyle kapıda. Sen halının ortasında, eğilmiş, bir şey arar gibi.'],
      ['kaan', 'Kontak lens mi düşürdün? Yoksa bir fikir mi? İkisi de halıda bulunmaz.']],
      next: 'm2' },

    // Mini oyun (sohbet): pazar gecesi Kaan yazıyor.
    g4sohbet: { set: 'ev', mood: 'gece', lines: [
      [N, 'Gece yarısına doğru telefon yine titriyor. Bu sefer annen değil. Kaan. Kaan gece yazmaz.']],
      ipucu: 'Kaan bir soruyu iki kere sormaz. Ona ne kadar yakın durduğun, yarın Selma’nın odasında nerede duracağını belirler.',
      oyun: { tur: 'sohbet', kim: 'kaan', soru: 'Kaan gece yazıyor. Cevap ver.', akis: [
        ['kaan', 'menemen soğanlıydı. iki tava. birini ben yedim', 'kaan_anne_git'],
        ['kaan', 'uyumadın değil mi. ben de'],
        ['kaan', 'yarın selma’ya ne götürüyoruz'],
        { secenek: [
          { t: 'Yazıcının kaydını. Saati, kopyayı. Hepsini.', y: 1, cevap: [['kaan', 'tamam. ben gösteririm. sen arkamda dur. önümde değil']] },
          { t: 'Bilmiyorum. Bir şüphe, bir sürü boşluk.', y: 0, cevap: [['kaan', 'boşluk da bir şeydir. mezarlık boşlukla dolu']] },
          { t: 'Sana neden söyleyeyim?', y: -1, cevap: [['kaan', 'haklısın. ben de olsam kendime söylemezdim']] }] },
        ['kaan', 'bir şey soracağım. sen bana inanıyor musun'],
        { secenek: [
          { t: 'İnanıyorum. Şimdilik.', y: 1, sonuc: 'inan', cevap: [['kaan', 'şimdilik iyi bir kelime. reklamda olmaz ama hayatta olur']] },
          { t: 'Sorma bunu Kaan.', y: -1, sonuc: 'mesafe', cevap: [['kaan', 'sormam. iyi geceler']] }] }],
        sonucMetni: { inan: 'Kaan bir şey yazıyor, siliyor. Sonra tek kelime: “Sağ ol.”', mesafe: 'Kaan çevrimdışı. Ekranda soru kalıyor.' } },
      choices: [
        { t: 'Kaan’a şimdilik inandığını söyledin.', to: 'g4sohbet_iyi', sonuc: 'inan', set: 'g4_kaan_inan', guven: { kaan: +1 }, adim: 'i4_yan.kaan' },
        { t: 'Kaan’la arana mesafe koydun.', to: 'g4sohbet_kotu', set: 'g4_kaan_mesafe' }] },

    g4sohbet_iyi: { set: 'ev', mood: 'gece', lines: [
      [N, 'Telefonu göğsüne koyuyorsun. Tavanda sokak lambasının ışığı. Yarın sabah sekizde tapu, dokuzda Selma Hanım.'],
      [N, 'Bir kişiye “şimdilik” demek, kapıyı aralık bırakmak gibi. Uyuyakalıyorsun.']],
      next: 'm5' },

    g4sohbet_kotu: { set: 'ev', mood: 'gece', lines: [
      [N, 'Telefonu ters çeviriyorsun. Ekranın ışığı yorganın altından sızıyor, sonra sönüyor.'],
      [N, 'Kırmızı kalemle yazılmış bir K, bir klasörün adındaki K. Uyku gelmiyor.']],
      next: 'm5' },

    // Mini oyun (sıra): perşembe gecesinin saatleri. Defne’nin cumartesi listesi ve yazıcı kaydı.
    g4sira: { set: 'ofis', mood: 'gece', lines: [
      [N, 'Akşam yedi. Ofis boşalıyor. Defne’nin cumartesi listesi cebinde, yazıcının saati aklında.'],
      [N, 'Panoya bir şey iğnelemeden önce perşembe gecesini baştan dizmen lazım. Saat saat.']],
      ipucu: 'Defne’nin listesinde çıkış saatleri var, yazıcıda bir baskı saati. Hepsini aynı saatin üstüne koy.',
      oyun: { tur: 'sira', soru: 'Perşembe gecesini saat sırasıyla diz.', hata: 2, kartlar: [
        'Selma Hanım çıkıyor. 18.00',
        'Nurten Abla çıkıyor. 19.30',
        'Misafir kullanıcı v3’ü basıyor. 19.42',
        'Tolga çıkıyor. 19.50',
        'Defne ile sen çıkıyorsunuz. 21.30',
        'Kaan çıkıyor. 22.30'] },
      choices: [
        { t: 'Perşembe gecesi panoda sırayla dizili.', to: 'g4sira_iyi', sonuc: 'dogru', set: 'g4_saat_dizili' },
        { t: 'Saatler karıştı.', to: 'g4sira_kotu', set: 'g4_saat_karisik' }] },

    g4sira_iyi: { set: 'ofis', mood: 'gece', lines: [
      [N, 'Altı kâğıt, altı saat. Baskı ile bir çıkış arasında sekiz dakika var. Sekiz dakika bir kopyayı katlayıp çantaya koymaya yeter.'],
      [N, 'Kimin çantası? Bunu kâğıtlar söylemiyor. Henüz.']],
      next: 'm8' },

    g4sira_kotu: { set: 'ofis', mood: 'gece', lines: [
      [N, 'Kâğıtlar elinde karışıyor. Kaan’ı Nurten’den önce çıkarıyorsun, sonra geri alıyorsun.'],
      [N, 'Brif yazıcıdan atlayıp kâğıtların üstüne yatıyor. Kedi de bir sıra koymuş: kendi.']],
      next: 'm8' },
    m8: { set: 'ofis', mood: 'gece', on: ['defne?ittifak', 'defne?ittifak_sart'], sure: 12, lines: [
      [N, 'Akşam olmuş, ofis boşalmış. Demlik’in panosunun arkasında, kimsenin bakmadığı yerde artık bir pano daha var: küçük, mantar ve senin.'],
      [N, 'Defne’yle kurduğunuz ortak pano. Sarı deliller, pembe sorular, mavi insanlar. Ortada kırmızı bir ip, henüz hiçbir yere bağlı değil.', 'ittifak'],
      [N, 'Defne’yle kurdunuz, şartlı da olsa. Onun el yazısı küçük ve düzgün, seninki iri ve aceleci; iki el yazısı bir panoda hem kavga eder hem anlaşır gibi.', 'ittifak_sart'],
      [N, 'Yalnız kurdun; Defne’nin teklifini reddetmiştin. Panodaki her kâğıt senin el yazınla, her soru senin sorun. Bu bir özgürlük mü, yalnızlık mı?', 'tek_basina'],
      [N, 'Defne bu akşam Nişantaşı’nda Ozan’la buluştu. Sen Selma Hanım’ın toplantısı uzayınca gidemedin. Tek mesaj: “Geliyorum. Bekle.”', 'ozan_bulus'],
      [N, 'Panoda kâğıtlar: “Yalnıkat: sadece basılı v3.” “19.42: misafir, 5 kopya.” “Ozan: tarama.” “Kaan: Levent, salı, Cem Parlak.” “Arda: Kaynak_K.”'],
      [N, 'Bir kâğıt daha: “Tolga: 19.50’de çıktı. Kâğıt sıkıştı dedi. Kayıtta sıkışma yok.” Senin el yazın. Yazarken elin titredi mi? Hatırlamıyorsun.'],
      [N, 'Ve en altta bir kâğıt daha: “Yalınkat 2015: Tolga’nın plaketi.” Bunu cumartesi gördün; Kaan dokunma demişti, dokunmadın. Ama gördün.', 'plaket_gor'],
      [N, 'Kaan’ın “K”si ile Arda’nın klasörünün “K”si yan yana duruyor; kırmızı kalemle yazılmış bir K ve bir klasör adındaki K. Aynı harf. Peki aynı insan mı?'],
      [N, 'Kaan salı günü Levent’e gitti, ama sana söylemişti: Cem Parlak iş teklif etti, reddettim. İnanmış mıydın?', 'kaan_sor_geri'],
      [N, 'Panoda saatler sırayla dizili. Nurten 19.30, misafir 19.42, Tolga 19.50. Kırk iki ile elli arasında sekiz dakika var.', 'g4_saat_dizili'],
      [N, 'Panodaki saatler karışık. Bir kâğıt yere düşüyor. Üstünde 19.42 yazıyor. Yerine geri iğneliyorsun, yanlış yere.', 'g4_saat_karisik'],
      [N, 'Panonun köşesine bir not ekliyorsun: “Kâğıt: 160 sayfa. Beş kopya basıldı, dört dağıtıldı.”', 'g4_kagit_hesap'],
      [N, 'Panoda bir boşluk var: kâğıt. Nurten Abla’nın defterine bakamadın.', 'g4_kagit_yok'],
      [N, 'Kırmızı ip elinde. Bir ucu Yalnıkat’ta, öbür ucu boşta. Bu gece kafanda onu bir isme bağlaman lazım. Sabah her şey değişebilir.']],
      ipucu: 'Bir ipi bağladığın yer, yarın kime nasıl bakacağını değiştirir. Yanlış yere bağlarsan çözmek zor; hiç bağlamazsan ip seni bağlar.',
      choices: [
        { t: 'İpi Kaan’a bağla. Levent, K, dosya onun bilgisayarındaydı.', to: 'm8b', set: 'supheli_kaan', guven: { kaan: -1 } },
        { t: 'İpi Tolga’ya bağla. Beşinci kopya, sıkışma yalanı, 2015.', to: 'm8b', set: 'supheli_tolga' },
        { t: 'İpi bağlama. Panonun kenarına sar. Daha erken.', to: 'm8b', set: 'supheli_yok', guven: { defne: +1 }, varsayilan: true }] },

    m8b: { set: 'ofis', mood: 'gece', on: [], lines: [
      [N, 'İpi Kaan’ın kâğıdına bağlıyorsun. Raptiye kâğıdı tam K harfinin ortasından deliyor; elin bir an raptiyenin üstünde kalıyor, sonra bırakıyorsun.', 'supheli_kaan'],
      [N, 'Kaan’ın masası karanlık, mezarlık kapalı. Selma Hanım’ın odasından çıkınca sana hiçbir şey demedi. Başını sallayıp gitti.', 'supheli_kaan'],
      [N, 'İpi Tolga’nın kâğıdına bağlıyorsun. Raptiye zor giriyor. Bir abi, simit, lahmacun, omzundaki o el. İp gerildikçe miden de geriliyor.', 'supheli_tolga'],
      [N, 'Tolga’nın masası karanlık, kupası yok. Şimdi fark ediyorsun: herkes kupasını burada bırakır, Tolga eve götürür.', 'supheli_tolga'],
      [N, 'İpi kenardaki raptiyeye sarıp boşta bırakıyorsun. Kimseyi suçlamadın, kimseyi aklamadın da. Diplomasi bakanlığı seni bekliyor.', 'supheli_yok'],
      [N, 'Kapı açılıyor ve nefes nefese, yanakları kızarmış, elinde telefonla Defne giriyor; Ozan’dan dönüyor.', 'ozan_bulus'],
      ['defne', 'Ozan konuştu. Biraz. Gönderen rakamlardan oluşan, adsız bir e-posta kullanmış. Ama bir şey söyledi: Cem Parlak o gece telefonda biriyle gülerek konuşmuş: “Sen hep aynısın, on yıl önce de böyleydin.” On yıl önce, dikkat.', 'ozan_bulus'],
      [N, 'On yıl önce. Ozan’ın sözleri kafanda panoya yeni bir kâğıt gibi iğneleniyor.', 'ozan_bulus'],
      [N, 'Işıkları kapatıp panonun önüne eski perdeyi çekiyorsun. Brif karanlıkta iki sarı nokta. Tek tanık.'],
      [N, 'Merdivende telefon titriyor. Arda: “Kaynak_K’nin kilidi bir tarih. Altı rakam. Deniyorum.” Kaan’dan bütün gün hiçbir şey yok.']],
      next: 'm9' },

    m9: { set: 'ofis', on: ['selma', 'kaan', 'tolga', 'nurten', 'defne'], lines: [
      [N, 'Salı sabahı, Selma Hanım’ın haftalık ritüeli: kavanoz okuması. Herkes kavanozun etrafında, Selma Hanım rastgele beş kâğıt çekip okuyacak.'],
      [N, 'Bugün kimse gülmüyor. Herkes yarım daire, kollar kavuşmuş. Tolga elinde kupasıyla en önde, Kaan pencerenin önünde.'],
      [N, 'Birinci kâğıt: “Asansör ne zaman?” Kimse gülmüyor. İkinci: “Daha çok lokum.” Nurten Abla’nın burnundan suçunu itiraf eden bir ses çıkıyor.'],
      [N, 'Üçüncü kâğıt: “Fikirler merdivende gelir.” Tolga’nın dokuz yıllık kâğıdı. Selma Hanım okurken Tolga gülümseyip kupasını kaldırıyor.'],
      [N, 'Dördüncü kâğıt daha kalın, katlanmış bir A4. Selma Hanım açınca yüzü değişiyor; gözlüğünü burnuna indirip kâğıdı ışığa tutuyor.'],
      [N, 'Kâğıt bir çıktı; bir telefon ekranının görüntüsü, bir sosyal medya hikâyesi. Üstte küçük bir yuvarlağın içinde bir yüz ve bir isim: Cem Parlak.'],
      [N, 'Fotoğrafta bir restoran masası: beyaz örtü, iki kadeh. Kadehin yanında bir kalem. Kırmızı, keçeli, kapağı dişlenmiş.'],
      [N, 'Fotoğrafın üstüne bir cümle yazılmış: “Yakında büyük transfer.” Altında tarih, geçen salı; ve konum: Levent.'],
      [N, 'Kâğıdın altında imza yok; kavanozun kâğıtlarında zaten hiç imza olmaz.'],
      [N, 'Kâğıdın sol kenarında ince gri bir çizgi var. Ofis yazıcısı her sayfaya bunu bırakır. Biri bunu burada bastı.'],
      [N, 'Nurten Abla’nın hesap makinesi susuyor. Defne’nin eli koluna gidip sıkıyor. Tolga’nın kupası havada kalmış, ağzına varamıyor.'],
      [N, 'Selma Hanım kâğıdı indirip başını kaldırıyor ve pencereye bakıyor. Kaan’a.'],
      [N, 'Kaan kıpırdamıyor, yüzü pencerenin ışığında karanlık. Ama elleri ceplerinden çıkıp iki yanına düşüyor; bir kalemi tutmayan iki el.'],
      [N, 'Dün gece ipi Kaan’a bağlamıştın. Şimdi bütün ofis o ipi görüyor.', 'supheli_kaan'],
      [N, 'Dün gece ipi Tolga’ya bağlamıştın. Tolga şimdi kupasıyla en önde, üzgün, Kaan’a bakıp başını iki yana sallıyor. Abi üzüntüsü.', 'supheli_tolga'],
      [N, 'Dün lahmacun masasında Tolga’ya Selma’nın Kaan’dan şüphelendiğini söylemiştin. Bu kâğıt ise bu sabah kavanozda.', 'tolga_yalan'],
      ['selma', 'Kaan. Odama.'],
      [N, 'Kaan yarım dairenin ortasından geçiyor. Kimse yol vermiyor, kimse yolunu da kesmiyor. Senin önünde bir an duruyor, bir şey diyecek gibi. Demiyor.'],
      [N, 'Selma Hanım kapıyı kapatmadan önce yüzlere tek tek bakıyor, seninkinde bir saniye fazla kalıyor. Kilit sesi.'],
      [N, 'Ofis hiç bu kadar sessiz olmamıştı. Brif bile yazıcının üstünde donup kalmış. Ve kavanozda, beşinci kâğıt hâlâ okunmayı bekliyor.']],
      son: true,
      gelecek: 'Gelecek bölüm: Turnikedeki Saat. Hesabına bir rakam düşecek, Nurten Abla puantajı kapatacak ve bir turnike, birinin yalan söylediği saati hatırlayacak. Ama önce Kaan o odadan çıkmalı.' }
  }
};
