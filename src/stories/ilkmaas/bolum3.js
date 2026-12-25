import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Bölüm 3: "Yedinci Sayfa"
// Kanon ve karar omurgası: docs/ILKMAAS_KANON.md.
// Büyük kararlar (sonraki bölümler okur):
//   k3_telefon_ver / k3_telefon_verme    Kaan telefonunu isteyince
//   k3_defne_savun / k3_defne_sor        Tolga Defne'nin kuzenini ortaya atınca
// Önceki bölümlerden okunanlar: k1_defne_ortak, k1_anne_dogru, k2_kredi_*, k2_kpss_basvur / k2_kpss_basvurma.
// Delil: yazim_hatasi (s0 düğümünde).
// Genişletme (2026-12): s5t turnike stajyer kartını tanımıyor (g3_turnike_sor / _kart -> s6) · s6e bakkalda ekmek
//   hesabı (g3_ekmek_iki / _uc -> s7).
// Mini oyunlar: g3ara ofiste beşinci kopyanın izi (ara) · g3defne gece Defne yazıyor (sohbet).

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['“Demini bekle” fikri senin adınla yazıldı.', 'k2_kredi_ben'],
    ['Sunuma fikrin sahibi olarak Defne’yle ikinizin adı yazıldı.', 'k2_kredi_defne'],
    ['Fikri ekibin saydın. Kapağa yalnızca “Kavanoz” yazıldı.', 'k2_kredi_ekip'],
    ['KPSS başvurusunu yaptın. Dayın tapuda mülakatı ayarlamaya başladı.', 'k2_kpss_basvur'],
    ['KPSS’ye başvurmadın. Annen o akşam tabakları her zamankinden gürültülü topladı.', 'k2_kpss_basvurma'],
    ['Gece yarısı Selma Hanım yazdı: Feride Hanım Parlak Reklam’dan sizin fikrinizi almış.']],
  gorevler: [
    { id: 'i3_sizinti', ad: 'Sızıntı nereden?', alt: 'Parlak’ın elinde sizin sunumunuz var. Kaan’ın bir haftası, senin de adın listede.',
      adimlar: [{ id: 'hata', ad: 'Yedinci sayfadaki hatayı fark et' }, { id: 'ofis', ad: 'Ofiste beşinci kopyanın izini ara' }, { id: 'arda', ad: 'Arda’dan Parlak’a ne geldiğini öğren' }, { id: 'nurten', ad: 'Nurten Abla’nın kayıtlarını öğren' }], gerek: 3,
      odul: { guven: { kaan: +1 }, not: 'Kaan ilk kez listesinde bir adın üstünü çizdi. Seninkini.' } }],
  nodes: {
    g3soguk: { set: 'ofis', mood: 'gece', soguk: true, lines: [
      [N, 'Perşembe gecesi saat on. Levent’te bir cam kulenin yirminci katında perdeler iniyor, projektör açılıyor.'],
      [N, 'Ekrana bir slogan geliyor: “Bekle, demlensin.” Arkasından ters çevrilmiş bir telefon, bir ince belli bardak.'],
      [N, 'Yedinci sayfada marka adı kocaman harflerle yazıyor. Feride Hanım okuma gözlüğünü takıp ekrana yaklaşıyor.']],
      next: 's0' },

    s0: { set: 'ofis', bolum: 'Bölüm 3 · Yedinci Sayfa', on: ['selma', 'feride', 'kaan'], delil: 'yazim_hatasi', adim: 'i3_sizinti.hata', lines: [
      [N, 'Cuma sabahı, saat dokuz. Demlik’in kapısının önüne bir hasır sepet konmuş. Selma Hanım herkesin telefonunu tek tek alıp içine bırakıyor.'],
      ['selma', 'Bu toplantıdan bir cümle bile dışarı çıkmayacak.'],
      [N, 'Feride Hanım masaya basılı bir sunum koyuyor. Kapakta Parlak Reklam’ın logosu var. Sayfaları çevirdikçe sizin fikriniz çıkıyor karşınıza; ters telefon, beş dakika, bardak.'],
      [N, 'Yedinci sayfada duruyor. Marka adı, kocaman harflerle: “YALNIKAT.” Dün gece Defne’nin parmağıyla gösterdiği hatanın aynısı.'],
      ['feride', 'Altmış yıllık markamızın adını yanlış yazan iki ajans olamaz. Bu sayfa bir yerden kopyalandı.'],
      [N, 'Kaan’ın yüzü bembeyaz. Tolga’nın sandalyesi boş; daha gelmedi.']],
      ipucu: 'Bu hatanın yalnızca bir yerde olduğunu biliyorsun. Bunu söylemek sorunun kaynağını gösterir, ama seni de içine çeker.',
      choices: [
        { t: '“Bu hata bizim basılı kopyamızda vardı. Ekrandaki dosyada düzeltilmişti.”', to: 's0b', set: 'hata_soyle', guven: { kaan: +1 } },
        { t: 'Bir şey deme. Kaan’a bak.', to: 's0b', set: 'hata_sus' }] },

    s0b: { set: 'ofis', on: ['feride', 'selma', 'kaan', 'tolga'], lines: [
      [N, 'Feride Hanım gözlüğünü çıkarıp sana bakıyor. “Demek kâğıttan çıkmış” diyor. Selma Hanım başını yavaşça sallıyor.', 'hata_soyle'],
      [N, 'Kaan bir an kaşlarını çatıyor, sonra boğazını temizleyip aynı şeyi söylüyor: hata basılı üçüncü sürümdeydi, dosyada düzeltildi.', 'hata_sus'],
      ['feride', 'Fikir sizin, bunu görüyorum. Sunumunuzda bir isim vardı, hatırlıyorum.', 'k2_kredi_ben'],
      ['feride', 'Fikir sizin, bunu görüyorum. İki genç arkadaşın adı yazıyordu sunumda.', 'k2_kredi_defne'],
      [N, 'Kapı açılıyor. Tolga içeri giriyor, elinde simit poşeti, yüzü kızarmış. “Doktordaydım” diyor. Kimse simit almıyor.'],
      ['tolga', 'Bu ne şimdi? Bu fikri biz yazdık. Ben kendi elimle yazdım bu cümleleri.'],
      ['feride', 'Sızıntısı olan bir ajansla çalışmam. Final sunumu ayın on dokuzunda. O güne kadar kim olduğunu bulun. Bulamazsanız Yalınkat ikinize de veda eder.'],
      [N, 'Feride Hanım çıkarken kapıda sana dönüyor. “Bardağı sakla” diyor. “Bir şeyin başı olsun, sonu değil.”']],
      next: 's1' },

    s1: { set: 'ofis', on: ['selma', 'kaan'], lines: [
      [N, 'Feride Hanım gittikten sonra Selma Hanım yerinden kalkmıyor. Gözlüğünü başının üstünden alıp masaya koyuyor.'],
      ['selma', 'Kaan, bir haftan var. Bulamazsan Yalınkat dosyasını Tolga yönetecek.'],
      ['kaan', 'Anlaşıldı.'],
      [N, 'Herkes dağılıyor. Kaan seni ve Defne’yi Demlik’te tutuyor. Camın üstüne siyah bir kalemle dört isim yazıyor: Kaan, Tolga, Defne ve {ad}.'],
      [N, 'Sonra kendi adının yanına bir soru işareti koyuyor. Dürüst bir hareket, ya da öyle görünmek isteyen biri.'],
      ['kaan', 'Herkesten başlıyorum. Kendimden de. Telefonunu ver.']],
      ipucu: 'Kaan sana güvenmek istiyor ama bir kanıt istiyor. Ona ne verirsen karşılığında da bir şey alacaksın.',
      choices: [
        { t: 'Telefonunun kilidini açıp ver.', to: 's1b', set: 'k3_telefon_ver', guven: { kaan: +1 },
          buyuk: 'Kaan’a telefonunu verdin. Listedeki adının üstünü çizdi.' },
        { t: '“Önce sizinkini görelim.”', to: 's1b', set: 'k3_telefon_verme', guven: { kaan: -1 },
          buyuk: 'Kaan’ın telefonunda bir mesaj gördün. Artık onun da bir sırrı olduğunu biliyorsun.' }] },

    s1b: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'Kaan mesajlarına göz gezdiriyor, galeriye bakıyor. Arda’yla yazışmanızda duruyor, bir saniye fazla. Sonra telefonu sana geri veriyor.', 'k3_telefon_ver'],
      ['kaan', 'Barista. Tamam. Ben de üniversitede bir baristaya âşıktım, merak etme.', 'k3_telefon_ver'],
      [N, 'Kaan camdaki adının üstünü elinin yanıyla siliyor.', 'k3_telefon_ver'],
      [N, 'Kaan bir an duruyor. Sonra kendi telefonunu masaya koyuyor. Tam o sırada ekran yanıyor: “Teklif hâlâ açık. C.”', 'k3_telefon_verme'],
      [N, 'Kaan telefonu hemen ters çeviriyor. “Kişisel” diyor. Sesi sakin, eli değil.', 'k3_telefon_verme'],
      [N, 'Defne de telefonunu masaya bırakıyor. Kaan dokunmuyor bile.'],
      [N, 'O sırada kapı açılıyor ve Tolga başını içeri uzatıyor, elinde bir bardak çay.'],
      ['tolga', 'Kimseyi suçlamak istemem. Ama bir şey söylemem lazım. Defne’nin kuzeni Parlak’ta çalışıyor, değil mi? Ozan. Strateji ekibinde.'],
      [N, 'Kaan Defne’ye dönüyor. Defne’nin elindeki yapışkan not bloğu bir an titriyor.']],
      next: 's2' },

    s2: { set: 'ofis', on: ['kaan', 'defne', 'tolga'], lines: [
      ['defne', 'Evet. Ozan kuzenim. Bayramdan bayrama görüşürüz.'],
      ['tolga', 'Ben bir şey demiyorum. Ama Feride Hanım bunu duyarsa ne düşünür?'],
      [N, 'Kaan sana bakıyor. Bu odada Defne’yi en iyi sen tanıyorsun; en azından Kaan öyle sanıyor.'],
      [N, 'Defne seninle ortak olmuştu. Ne bulursa seninle paylaşıyordu.', 'k1_defne_ortak'],
      [N, 'Defne’yle rakip olmaya karar vermiştiniz. Listede onun adı kalırsa, kadro için önünde bir kişi azalır.', 'k1_defne_rakip']],
      ipucu: 'Bu odada bir isim ya çizilecek ya kalınlaşacak. Senin sözün ikisini de yapabilir.',
      choices: [
        { t: '“Defne o gece benimleydi. Kopyaları birlikte saydık. Kuzeni yüzünden suçlanamaz.”', to: 's2b', set: 'k3_defne_savun', guven: { defne: +2 },
          buyuk: 'Defne’yi herkesin önünde savundun. Bunu ödeyecek bir yol arayacak.' },
        { t: '“Defne, Ozan’la bu hafta konuştun mu?”', to: 's2b', set: 'k3_defne_sor', guven: { defne: -2, kaan: +1 },
          buyuk: 'Defne’ye herkesin önünde soru sordun. Adı listede kaldı.' }] },

    s2b: { set: 'ofis', on: ['kaan', 'defne', 'tolga'], lines: [
      [N, 'Defne sana dönüp bakıyor. Bir şey demiyor ama elindeki not bloğunu cebine koyuyor, titremeyi bırakıyor.', 'k3_defne_savun'],
      ['kaan', 'Tamam. Kuzen bir delil değil. Devam.', 'k3_defne_savun'],
      [N, 'Tolga omuz silkip çayından bir yudum alıyor. “Ben sordum yalnızca” diyor.', 'k3_defne_savun'],
      ['defne', 'Hayır. Ama sorduğun için sağ ol. Artık herkes sordu.', 'k3_defne_sor'],
      [N, 'Kaan Defne’nin adının yanına küçük bir işaret koyuyor. Defne çantasını alıp Demlik’ten çıkıyor, kapıyı kapatmadan.', 'k3_defne_sor'],
      [N, 'Tolga kapıda bir an duruyor, sonra sana göz kırpıyor. “İyi gidiyorsun çırak” diyor ve çıkıyor.'],
      [N, 'Kaan camdaki listeye bakıyor. “Öğlen herkes dağılsın” diyor. “Kimse kimseyle bu konuyu dışarıda konuşmasın.”']],
      next: 's2c' },

    s2c: { set: 'ofis', on: ['selma'], lines: [
      [N, 'Demlik’ten çıkarken Selma Hanım’ın odasının kapısı aralanıyor. “Bir dakika gel” diyor, sana.'],
      [N, 'Oda küçük. Raflarda kitaplar, pencerenin önünde bir saksı fesleğen, yerde Brif’in hasır sepeti. Selma Hanım seni oturtmuyor, kendisi de oturmuyor.'],
      ['selma', 'Perşembe gecesi buradaydın. Ben altıda çıktım. Sen ne gördün?'],
      [N, 'Aklından o gece geçiyor: Nurten Abla’nın yedi buçukta çıkışı, Tolga’nın yazıcının başında uzun uzun durması, “Kâğıt sıkıştı” demesi, sonra yediyi elli geçe çıkıp gitmesi.']],
      ipucu: 'Selma Hanım az şey sorar ve cevabı tartar. Bir ismi erken söylemek, o ismi korkutup kaçırabilir.',
      choices: [
        { t: '“Tolga Abi yazıcıda uzun durdu. Kâğıt sıkıştı dedi.”', to: 's2d', set: 'selma_tolga' },
        { t: '“Dört kopya saydık, dördü de öğütüldü. Başka bir şey görmedim.”', to: 's2d', set: 'selma_kopya' },
        { t: '“Henüz emin olmadığım bir şey söylemek istemem.”', to: 's2d', set: 'selma_bekle', guven: { kaan: +1 } }] },

    s2d: { set: 'ofis', on: ['selma'], lines: [
      [N, 'Selma Hanım fesleğenin bir yaprağını koparıp parmaklarının arasında eziyor. “Tolga on dört yıldır o yazıcıyla kavgalı” diyor. “Bu bir şey söylemez. Ama not ettim.”', 'selma_tolga'],
      [N, 'Selma Hanım başını sallıyor. “Dört” diyor. “Dört kopya, dört kişi. Biri yanlış sayıyor.”', 'selma_kopya'],
      ['selma', 'İyi. Emin olmadan isim söyleyenle bu ofiste çalışılmaz. Bunu unutma, final günü de unutma.', 'selma_bekle'],
      [N, 'Selma Hanım kapıyı açıyor. Çıkarken sana dönmeden bir şey ekliyor: “Kavanoz imzasız suçlamalar için değil.”'],
      [N, 'Masana döndüğünde saat on iki buçuk. Telefonun sepetten yeni çıkmış, titremeye başlıyor. Annen her gün bu saatte arar.']],
      next: 's2e' },

    s2e: { set: 'ofis', on: ['tolga'], lines: [
      [N, 'Ekranda “Annem” yazıyor. Ofiste herkes birbirinin yüzüne bakmamaya çalışıyor; Tolga yan masada kulağını sana vermiş.'],
      [N, 'Annen sabah haberlerde reklam ajanslarıyla ilgili bir şey görmüş olmalı. Ya da sesinden anlayacak; her zaman anlar.']],
      ipucu: 'Annen her gün aynı saatte arar. Bugün ona ne kadarını anlattığın, akşamki sofrayı değiştirir.',
      choices: [
        { t: 'Aç. “Anne, işte bir sorun var. Akşam anlatırım.”', to: 's2f', set: 'anne_ac_dogru', guven: { anne: +1 } },
        { t: 'Aç. “Her şey yolunda anne.”', to: 's2f', set: 'anne_ac_yalan' },
        { t: 'Açma. Sessize al.', to: 's2f', set: 'anne_acma', guven: { anne: -1 } }] },

    s2f: { set: 'ofis', on: ['tolga'], lines: [
      [N, 'Annen bir an susuyor. Sonra “Tamam” diyor. “Akşam dolma yaparım. Dolma her derde iyi gelir.”', 'anne_ac_dogru'],
      [N, 'Annen “İyi” diyor. “Öğlen yemeğini yedin mi?” Yemedin. “Yedim” diyorsun.', 'anne_ac_yalan'],
      [N, 'Telefon iki dakika sonra yeniden titriyor. Sonra bir mesaj: “Açmıyorsun. Toplantıdasın herhalde. Ye bir şeyler.”', 'anne_acma'],
      [N, 'Tolga kulağındaki kalemi masaya bırakıp sana dönüyor. “Benim annem de her gün arardı” diyor. “Şimdi haftada bir arıyor, o da bankayı sormak için.”'],
      [N, 'Ofis yavaş yavaş boşalıyor. Öğle arası.']],
      route: [['k3_defne_savun', 's3d'], ['', 's3t']] },

    s3d: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Öğle arası Galata Köprüsü’nde yürüyorsun. Balıkçıların arasından biri sana el sallıyor. Defne, termosuyla.'],
      ['defne', 'Seni bekledim. Sabah benim için yalan söylemedin, ama doğruyu da söylemek zorunda değildin.'],
      [N, 'Termosun kapağına tarçınlı çay döküp uzatıyor. Sonra cebinden turuncu bir yapışkan not çıkarıyor. Üstünde tek kelime var: “Ortak.”'],
      ['defne', 'Ozan’ı ben ararım. Sen Nurten Abla’yla konuş, ofiste kimin ne zaman çıktığını o bilir. Bulduğumuz her şeyi birbirimize söyleriz.']],
      ipucu: 'Defne sana bir iş bölümü teklif ediyor. Bir ortaklığın da kuralları olur.',
      choices: [
        { t: 'Notu al. “Anlaştık.”', to: 's4', set: 'kopru_ortak', guven: { defne: +1 } },
        { t: '“Bir şartla: Kaan’a da söylüyoruz.”', to: 's4', set: 'kopru_kaan', guven: { kaan: +1 } },
        { t: '“Ben tek başıma bakacağım Defne.”', to: 's4', set: 'kopru_tek', guven: { defne: -1 } }] },

    s3t: { set: 'sokak', on: ['tolga'], lines: [
      [N, 'Öğle arası Galata Köprüsü’nde yürüyorsun. Tolga korkuluğa yaslanmış, elindeki simidi parça parça martılara atıyor.'],
      ['tolga', 'Gel çırak. Bak sana bir şey söyleyeyim, ama benden duymadın.'],
      ['tolga', 'Kaan salı günü Levent’e öğle yemeğine gitti. İki saat. Parlak’ın ofisi de Levent’te.'],
      [N, 'Martılardan biri simidi havada kapıyor. Tolga gülüyor, ama gözleri gülmüyor. Telefonunun kılıfında bir kız fotoğrafı var; yirmilerinde, saçları kısa.'],
      ['tolga', 'Kaan’a çok yaklaşma. O kalem herkesi çizer.']],
      ipucu: 'Tolga bir isim fısıldadı. Ona ne dediğin, bundan sonra sana neler fısıldayacağını belirler.',
      choices: [
        { t: '“Bunu Selma Hanım’a da söyledin mi?”', to: 's4', set: 'kopru_selma' },
        { t: '“Fotoğraftaki kim abi?”', to: 's4', set: 'kopru_foto' },
        { t: '“Sağ ol abi. Kendim bakarım.”', to: 's4', set: 'kopru_kendim' }] },

    s4: { set: 'sokak', lines: [
      [N, 'Defne notu senin ceketinin cebine yapıştırıyor. “Bu hukuken bağlayıcı” diyor. İlk kez ikiniz birden gülüyorsunuz.', 'kopru_ortak'],
      [N, 'Defne bir an düşünüyor. “Kaan’a da” diyor. “Ama sırası gelince.” Notu yine de sana veriyor.', 'kopru_kaan'],
      [N, 'Defne notu geri cebine koyuyor. “Peki” diyor, sesinde kırgınlık yok, yalnızca biraz yorgunluk. “Ben yine de ararım Ozan’ı.”', 'kopru_tek'],
      [N, 'Tolga gülüyor. “Selma Hanım’a mı? Selma Hanım Kaan’ı oğlu gibi sever” diyor ve konuyu kapatıyor.', 'kopru_selma'],
      [N, 'Tolga telefonu hemen cebine sokuyor. “Yeğenim” diyor. “Milano’da okuyor. Her ay bir fatura, anlarsın.”', 'kopru_foto'],
      [N, 'Tolga son simit parçasını da atıp ellerini çırpıyor. “Bak sen” diyor. “Benim gibisin. Ben de kendim bakarım.”', 'kopru_kendim'],
      [N, 'Dönüşte Köşe Kahve’nin önünden geçerken Arda camın arkasından seni görüp elindeki bezi bırakıyor.']],
      next: 's5' },

    s5: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda seni arka masaya oturtuyor, sesini alçaltıyor.'],
      ['arda', 'Perşembe gece on bir buçukta Parlak aradı. Acil storyboard istediler, sabaha. Bir çay reklamı.'],
      ['arda', 'Referans diye fotoğraflar yolladılar. Bilgisayar ekranı değil, kâğıt. Bir masaya yayılmış sayfalar, telefonla çekilmiş. Gece ışığında.'],
      [N, 'Demek ki ellerindeki basılı bir kopya. Yedinci sayfadaki hata da kâğıttaydı.'],
      ['arda', 'Fotoğraflar hâlâ bende değil, onların klasöründe. Şifrem var ama girersem ve biri görürse, kirayı ödeyemem.']],
      ipucu: 'Arda sana dürüst davrandı. Ona nasıl karşılık verdiğin, bir sonraki bilgiyi getirip getirmeyeceğini belirler.',
      choices: [
        { t: '“Sana inanıyorum. Sağ ol Arda.”', to: 's5b', set: 'arda_inan', guven: { arda: +1 }, adim: 'i3_sizinti.arda' },
        { t: '“Bunu neden bana anlatıyorsun?”', to: 's5b', set: 'arda_suphe', guven: { arda: -1 }, adim: 'i3_sizinti.arda' },
        { t: '“Fotoğraflarda masanın kenarı görünüyor mu? Bir eşya, bir şey?”', to: 's5b', set: 'arda_detay', adim: 'i3_sizinti.arda' }] },

    s5b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda omuzlarını gevşetiyor. “Biri inanınca rahatlıyor insan” diyor ve bardağına bir tilki çiziyor.', 'arda_inan'],
      ['arda', 'Çünkü benim de bir tarafım var artık, ondan. Sen sordun, ben cevap veriyorum. İstersen bir daha anlatmam.', 'arda_suphe'],
      ['arda', 'Hatırlamıyorum. Gece ışığı, bir masa, sayfalar. Belki köşede bir şey vardı. Bir daha bakmam lazım.', 'arda_detay'],
      [N, 'Kahveni bitiriyorsun. Arda bardağı alırken parmakları bir an seninkine değiyor, ikiniz de çekmiyorsunuz.', 'arda_inan'],
      [N, 'Yukarıda ofis sessiz. Kaan Demlik’te, Nurten Abla masasında yok. Kimse sana bakmıyor.']],
      next: 's5t' },

    // Ek sahne (gündelik, komik): turnike stajyer kartını tanımıyor. Karşılığı s6'da, Nurten Abla'nın masasında.
    s5t: { set: 'ofis', on: ['nurten'], soru: 'Nurten Abla’ya ne diyeceksin?', lines: [
      [N, 'Ama önce hanın turnikesi. Kırmızı ışık, kısa bir bip. Stajyer kartın beş gündür “tanımlanıyor”; her sabah turnikenin altından eğilip geçiyorsun.'],
      [N, 'Arkanda kuyruk birikiyor. Bir kurye kolisinin üstünden sana bakıyor, bir avukat saatine. Merdivenden Nurten Abla iniyor, elinde örgü poşeti.'],
      ['nurten', 'Ben bir şey demiyorum ama o kartı ben tanımlarım evladım. Turnike her şeyi yazar: kim girdi, kim çıktı, dakikasıyla. Yirmi altı yıldır ben okurum.']],
      ipucu: 'Nurten Abla turnikenin dilini biliyor. Ne sorduğun, ondan ne öğreneceğini belirler.',
      choices: [
        { t: '“O kayıtları senden başka kim görüyor Nurten Abla?”', to: 'g3ara', set: 'g3_turnike_sor' },
        { t: '“Kartımı bugün tanımlar mısın? Her sabah eğilmekten belim bitti.”', to: 'g3ara', set: 'g3_turnike_kart' }] },

    g3ara: { set: 'ofis', lines: [
      [N, 'Dört kopya basılmış, dört kopya sayılmış, dördü de öğütülmüştü. Parlak’ın elindeki beşinci olmalı. Bir iz kalmış mı?']],
      ipucu: 'Kâğıt iz bırakır. Biri onu nereye koyduysa, nerede beklettiyse.',
      oyun: { tur: 'ara', soru: 'Ofiste beşinci kopyanın izini ara.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'buyuk_saksi', ad: 'Siyah sepet', t: 'Siyah sepetteki “Satmaz” yığınında yedinci sayfanın eski bir taslağı var. Marka adı doğru yazılmış. Hata yalnızca son baskıdaydı.' },
          { yer: 'cam_oda', ad: 'Tezgâhtaki halkalar', t: 'Mutfak tezgâhında dört çay halkası var, dört kopyanın durduğu yerlerde. Beşinci bir halka yok.' },
          { yer: 'kolon', ad: 'Kolon', t: 'Kolondaki çay listesinin altına biri yeni bir şey eklemiş: “Tolga: demli. Gece de.”' },
          { yer: 'saksi', ad: 'Sarkıt lamba', bos: true, t: 'Lambanın altındaki kaktüs yine çay içmiş. Bu sefer biraz daha iyi görünüyor.' },
          { yer: 'pencere', ad: 'Koridorun ucu', bos: true, t: 'Koridorun ucundaki pencerenin pervazında Brif’in tüyleri var. Brif bu ofisteki her şeye tanıklık ediyor ama konuşmuyor.' },
          { yer: 'hali', ad: 'Fayans zemin', bos: true, t: 'Fayansların arasına bir zımba teli kaçmış. Yarım saat önce bir sayfanın ayrıldığını söyleyebilirsin, ya da bir yıl önce.' }],
        sonucMetni: { tamam: 'Hata yalnızca son baskıda vardı. Beşinci kopya bu odada hiç durmamış.', eksik: 'Kaan Demlik’ten çıkıyor. Sen hâlâ kaktüsün yanındasın.' } },
      choices: [
        { t: 'İzi buldun.', to: 's6', sonuc: 'tamam', set: 'g3_ara_tam', adim: 'i3_sizinti.ofis' },
        { t: 'Yarım kaldı.', to: 's6', set: 'g3_ara_bos' }] },

    s6: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Beşinci kopya odada durmamışsa biri onu bastığı gibi alıp çıkmış. Bunu kimin ne zaman çıktığını bilen biri söyleyebilir.', 'g3_ara_tam'],
      [N, 'Nurten Abla mutfaktan elinde bir bardak açık çayla dönüyor. Seni masasının yanında görünce oturmadan önce kapıya bir bakıyor.'],
      ['nurten', 'Ben bir şey demiyorum ama Kaan Bey salı günü Levent’e taksiyle gitti. Fişi bana verdi, iki saat sürmüş.'],
      ['nurten', 'Bir de kim kaçta giriyor kaçta çıkıyor, ben tutarım. Turnikeden de gelir, herkesin kendi yazdığından da. Tolga her ay fazla mesai yazar mesela. Her ay.'],
      ['nurten', 'Az önce sordun ya, kayıtları kim görür diye. Ben görürüm, bir de Selma. Yirmi altı yılda bunu soran ilk kişi sensin.', 'g3_turnike_sor'],
      [N, 'Cebindeki yeni kart hâlâ ılık; Nurten Abla az önce tanımlamış. Turnike seni artık dakikasıyla tanıyor, herkesi tanıdığı gibi.', 'g3_turnike_kart'],
      [N, 'Lokum kutusunu açıp sana uzatıyor. Kutunun içinde lokumların yanında küçük, eski bir anahtar duruyor.']],
      ipucu: 'Nurten Abla bir şey biliyor ama ne kadarını söyleyeceği sana bağlı.',
      choices: [
        { t: '“Perşembe akşamının çıkış saatlerini görebilir miyim?”', to: 's6b', set: 'nurten_kayit', adim: 'i3_sizinti.nurten' },
        { t: '“Kaan Bey Levent’te kiminle yedi?”', to: 's6b', set: 'nurten_kaan_sor' },
        { t: 'Lokumu al. “Sen ne düşünüyorsun Nurten Abla?”', to: 's6b', set: 'nurten_fikir', adim: 'i3_sizinti.nurten' }] },

    s6b: { set: 'ofis', on: ['nurten'], lines: [
      ['nurten', 'Ay sonunda puantajı kapatırım. O zaman gel. Şimdi açarsam herkes görür.', 'nurten_kayit'],
      ['nurten', 'Onu bilmem. Ama döndüğünden beri kırmızı kalemini kullanmıyor. Kaan Bey kalemsiz durmaz.', 'nurten_kaan_sor'],
      ['nurten', 'Ben mi? Yirmi altı yıldır bu ofiste bir kâğıt kaybolmadı evladım. Kim kâğıdı en çok severse ona bakarsın.', 'nurten_fikir'],
      [N, 'Nurten Abla anahtarı kutudan alıp yeleğinin cebine koyuyor. “Çekmecemin” diyor. “Yaşlandım, her şeyi unutuyorum.”'],
      [N, 'Saat beşte Kaan Demlik’ten çıkıp seni yanına çağırıyor.']],
      next: 's6c' },

    s6c: { set: 'ofis', on: ['kaan'], lines: [
      [N, 'Demlik’in camındaki liste değişmiş. Kaan kendi adının yanındaki soru işaretini kalınlaştırmış. Bilgisayarında yeni bir dosya açık: “Yalinkat_Final_Taslak.” İçi boş, başlığa tek kelime yazmış: “Baştan.”'],
      ['kaan', 'Feride Hanım’ın bir ayı var, benim bir haftam. Fikri baştan yazmayacağım, fikir bizim. Ama her şeyi baştan kontrol edeceğim.'],
      ['kaan', 'Yarın cumartesi. Ofise gelirim. Sen de gelirsen sevinirim. Gelmezsen de anlarım.'],
      [N, 'Kalemini arıyor; kırmızı keçeli kalem masada yok. Çekmeceyi açıp kapatıyor, sonra vazgeçip siyah bir kurşun kalem alıyor.'],
      [N, 'Kaan’ın telefonunda gördüğün mesaj aklına geliyor. “Teklif hâlâ açık. C.”', 'k3_telefon_verme']],
      ipucu: 'Kaan seni cumartesiye çağırıyor. Bu daveti nasıl karşıladığın, sana ne kadar yaslanacağını belirler.',
      choices: [
        { t: '“Gelirim.”', to: 's6d', set: 'cumartesi_evet', guven: { kaan: +1 } },
        { t: '“Kalemin nerede?”', to: 's6d', set: 'cumartesi_kalem' },
        { t: '“Defne’yi de çağıralım.”', to: 's6d', set: 'cumartesi_defne', guven: { defne: +1 } }] },

    s6d: { set: 'ofis', on: ['kaan'], lines: [
      [N, 'Kaan başını sallıyor. Teşekkür etmiyor ama dosyanın adının yanına küçük bir not ekliyor: “+1.”', 'cumartesi_evet'],
      ['kaan', 'Bir yerde kaldı. Bulunca söylerim.', 'cumartesi_kalem'],
      [N, 'Kaan bunu söylerken gözlerini kaçırıyor. Bu ofiste ilk kez bir soruya kaçamak cevap veriyor.', 'cumartesi_kalem'],
      ['kaan', 'Çağır. Ama ona ne söylediğini bana da söyle.', 'cumartesi_defne'],
      [N, 'Akşam altıda telefonuna annenden bir mesaj geliyor: “Dayın ve Sevgi yemeğe geliyor. İki ekmek al.”']],
      next: 's6e' },

    // Ek sahne (gündelik): bakkalda ekmek hesabı. Karşılığı s7'de, sofrada.
    s6e: { set: 'sokak', mood: 'gece', on: [], soru: 'Kaç ekmek alacaksın?', lines: [
      [N, 'Kurtuluş’ta, köşedeki bakkalda ekmek rafı boşalmak üzere; son üç ekmek kalmış. Arkandaki teyze önce sepetine, sonra sana bakıyor; o da ekmek için gelmiş.'],
      [N, 'Annen iki dedi. Ama dayın sofrada ekmeği çorbaya doğrar, sonra bir daha doğrar. Geçen bayram üç ekmek bitirmişti.'],
      [N, 'Bakkal Cevdet Amca elindeki kesekâğıdını açık tutuyor. “İki mi, üç mü?” diyor. “Bu saatte fırın kapanır.”']],
      ipucu: 'Annenin sözü mü, dayının iştahı mı? Bu evde ikisi de önemli.',
      choices: [
        { t: '“İki. Annem iki dedi.”', to: 's7', set: 'g3_ekmek_iki' },
        { t: '“Üç. Dayım geliyor.”', to: 's7', set: 'g3_ekmek_uc' }] },

    s7: { set: 'ev', mood: 'gece', on: ['dayi', 'sevgi', 'anne'], lines: [
      [N, 'Sofrada dayın, kuzenin Sevgi, annen, baban ve sen varsınız. Dayın konuşmaya başlamadan önce peçetesini yakasına sıkıştırıyor.'],
      [N, 'Dayın tapuda Hayati Bey’le konuşmuş. Sınav sonuçları açıklanınca mülakat günü belli olacakmış. “Tarihi bir tutsun” diyor, “gerisi bende.”', 'k2_kpss_basvur'],
      [N, 'Dayın başvurmadığını duymuş. Çorbasını karıştırırken “Gençler denizi görünce kıyıyı unutur” diyor, annen başını sallıyor.', 'k2_kpss_basvurma'],
      ['anne', 'Ajansta bir sızıntı varmış, iş yarıda kalabilirmiş. Ben üç aylık deneme diye korkuyordum, şimdi bu çıktı.', 'k1_anne_dogru'],
      ['anne', 'Kadrolu ama bir dert çıkmış ajansta. Neyse ki kadrolu.', 'k1_anne_sakla'],
      [N, 'Dayın ikinci ekmeği bitirip etrafa bakıyor. Annen sana bakıyor. “İki dedim” diyor, “iki aldı. Söz dinleyen çocuk.” Dayın çorbasının kalanını ekmeksiz içiyor.', 'g3_ekmek_iki'],
      [N, 'Dayın üçüncü ekmeğe uzanıyor ve sana göz kırpıyor. “Bu çocuk beni tanıyor” diyor. Annen bir şey demiyor ama tabağına bir köfte fazla koyuyor.', 'g3_ekmek_uc'],
      [N, 'Sevgi belediyede memur, ailenin göz bebeği. Yemekten sonra seni balkona çekiyor. Elinde bir sigara var ama yakmıyor.'],
      ['sevgi', 'Ben sana bir şey söyleyeyim mi? Geçen hafta bir sandalye için on yedi imza topladım. Sandalye hâlâ gelmedi.'],
      ['sevgi', 'Annen benim gibi olmanı istiyor. Ben de bazen senin gibi olmak istiyorum. Komik, değil mi?']],
      ipucu: 'Sevgi ilk kez bir şey itiraf ediyor. Onu nasıl karşıladığın, ailedeki tek müttefikini belirler.',
      choices: [
        { t: '“Gel bizim ajansa. Sandalyeyi ben getiririm.”', to: 's7b', set: 'sevgi_davet' },
        { t: '“Kadron var ama Sevgi. Bu da bir şey.”', to: 's7b', set: 'sevgi_kadro', guven: { anne: +1 } },
        { t: 'Bir şey deme. Sigarasını yakmasına izin ver.', to: 's7b', set: 'sevgi_sus' }] },

    s7b: { set: 'ev', mood: 'gece', on: ['sevgi'], lines: [
      [N, 'Sevgi gülüyor, sigarayı paketine geri koyuyor. “Dayım duyarsa kalp krizi geçirir” diyor. “Ama düşüneceğim.”', 'sevgi_davet'],
      [N, 'Sevgi başını sallıyor. “Bir şey” diyor. “Ama on yedi imzalık bir şey.”', 'sevgi_kadro'],
      [N, 'Sevgi sigarayı yakmıyor. Bir süre aşağıdaki sokağa bakıyorsunuz; bir taksi geçiyor, bir köpek havlıyor. Sonra içeri dönüyor.', 'sevgi_sus'],
      [N, 'Herkes gidince odana geçiyorsun. Telefonun titriyor. Defne yazıyor.']],
      next: 'g3defne' },

    g3defne: { set: 'ev', mood: 'gece', lines: [
      [N, 'Gece on bire on var. Defne’nin adı ekranda; arkasından art arda üç mesaj düşüyor.']],
      ipucu: 'Defne bir şey buldu. Ona nasıl cevap verdiğin, bundan sonra sana neler göstereceğini belirler.',
      oyun: { tur: 'sohbet', kim: 'defne', soru: 'Defne yazıyor.', akis: [
        ['defne', 'ozanla konuştum'],
        ['defne', 'önce inkâr etti. sonra bir ekran görüntüsü yolladı ve sildi. ben hızlı davrandım'],
        ['defne', 'sabah bana soru sordun. umarım bunu da sorarsın', 'k3_defne_sor'],
        ['defne', 'sabah beni savundun. bunu borç bildim', 'k3_defne_savun'],
        { secenek: [
          { t: 'Ne yazıyordu?', y: 1, sonuc: 'iyi', cevap: [['defne', 'gönderiyorum. kimseye gösterme. kaan’a bile. şimdilik']] },
          { t: 'Defne, bu kuzenini yakar.', y: 0, sonuc: 'iyi', cevap: [['defne', 'biliyorum. ama benim adımı yakmaya başlamışlardı zaten']] },
          { t: 'Yarın konuşalım.', y: -1, cevap: [['defne', 'tamam. yine de gönderiyorum']] }] }] },
      choices: [
        { t: 'Defne’yle konuştun.', to: 's8', sonuc: 'iyi', set: 'g3_defne_iyi', guven: { defne: +1 } },
        { t: 'Kısa kestin.', to: 's8', set: 'g3_defne_kisa' }] },

    s8: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Ekran görüntüsü geliyor. Ozan’ın patronuna yazdığı silinmiş bir mesaj, ekinde bir dosya: “Yalinkat_On_Sunum_v3_tarama.pdf.”'],
      [N, 'Mesajın altında tek cümle: “Sizin ajanstan biri bunu yolladı patronuma. Müşterinizi ilk günden biliyormuş.”'],
      [N, 'Taranmış, yani kâğıttan. Biri o gece basılan kopyalardan birini alıp evine götürmüş.'],
      [N, 'Defne bir mesaj daha atıyor: “Yarın cumartesi. Ofiste kimse olmaz. Yazıcının hafızası var mı, biliyor musun?”', 'g3_defne_iyi'],
      [N, 'Ekran görüntüsünü bir kez daha açıyorsun. Dosyanın adı “v3”. Kaan dosyayı o gece düzeltmiş, v4 yapmıştı; v4 hiç basılmadı. Demek ki biri tam o akşam, o saatlerde bir kopyayı aldı.'],
      [N, 'Telefonun kenarında annenin mesajı duruyor: “Dolma yaptım. Dolapta. Biri kimseye.” Gülüyorsun, ilk kez bütün gün.', 'anne_ac_dogru'],
      [N, 'Feride Hanım’ın bardağı komodinin üstünde duruyor. Finale bir ay var, bir de bulunması gereken bir isim.']],
      gelecek: 'Gelecek bölümde: cumartesi sabahı ofiste yalnızsın sanıyorsun. Ama Kaan orada: çorapları farklı renk, yazıcının başında.' }
  }
};
