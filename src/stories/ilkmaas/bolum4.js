import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Bölüm 4: "Yazıcıdaki İz"
// Kanon ve karar omurgası: docs/ILKMAAS_KANON.md.
// Büyük kararlar (sonraki bölümler okur):
//   k4_kayit_selma / k4_kayit_bizde     Yazıcı kaydını Selma Hanım'a götürmek ya da aranızda tutmak
//   k4_arda_ac / k4_arda_dokunma        Arda'dan Parlak'ın kilitli klasörünü açmasını istemek
// Önceki bölümlerden okunanlar: k3_defne_savun / k3_defne_sor, k3_telefon_ver / k3_telefon_verme, k2_kpss_basvur.
// Delil: yazici_kaydi (m1).
// Mini oyunlar: g4ara yazıcının hafızası (ara) · m6 süreli karar.
// Genişletme (2026-12): m1d hanın bekçi defteri (g4_defter_ad / _brif -> m5e) · m3c annenin sorusu (g4_anne_arkadas /
//   _bilmem -> m5b) · m5c Parlak'ın asistanı ve takvim (g4_asistan_konus / _bos -> m6b) · m4n Nurten Abla'nın donan puantaj tablosu (g4_excel_duzelt / _bilgi -> m6b).

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Kaan’a telefonunu verdin. Listedeki “Stajyer” yazısını sildi.', 'k3_telefon_ver'],
    ['Kaan’ın telefonunda bir mesaj gördün: “Teklif hâlâ açık. C.”', 'k3_telefon_verme'],
    ['Tolga, Defne’nin kuzenini ortaya atınca Defne’yi herkesin önünde savundun.', 'k3_defne_savun'],
    ['Tolga, Defne’nin kuzenini ortaya atınca Defne’ye herkesin önünde soru sordun.', 'k3_defne_sor'],
    ['Parlak’a sızan dosya taranmış bir kâğıt: v3, perşembe gecesi basılan kopyalardan biri.']],
  gorevler: [
    { id: 'i4_iz', ad: 'Yazıcının hafızası', alt: 'Sızan kopya kâğıttı. O gece yazıcıdan kaç kopya çıktığını öğren.',
      adimlar: [{ id: 'yazici', ad: 'Yazıcının geçmişine bak' }, { id: 'kagit', ad: 'Kâğıt hesabını tut' }, { id: 'arda', ad: 'Arda’dan Parlak’ın klasörünü öğren' }, { id: 'tolga', ad: 'Tolga’ya ne bildiğini söyleme' }], gerek: 3,
      odul: { not: 'Beş kopya. Biri o gece kapıdan çıktı.' } }],
  nodes: {
    g4soguk: { set: 'ofis', mood: 'yagmur', soguk: true, lines: [
      [N, 'Cumartesi sabahı. Rıhtım Han’ın camlarına yağmur vuruyor. Demlik’in halısının üstünde iki çorap duruyor; biri lacivert, biri siyah.'],
      [N, 'Yazıcının ekranı yanıyor: “Yönetici şifresi.” Biri dört kere sıfıra basıyor. Ekran açılıyor.']],
      next: 'm0' },

    m0: { set: 'ofis', mood: 'yagmur', bolum: 'Bölüm 4 · Yazıcıdaki İz', on: ['kaan'], lines: [
      [N, 'Saat on. Ofisin kapısını itiyorsun; kilitli değil. İçeride yalnızca masa lambaları yanıyor; kalorifer tıkırdıyor, aralık camdan yağmur kokusu giriyor.'],
      [N, 'Kaan Demlik’in halısına bağdaş kurmuş oturuyor. Üstünde gri bir kapüşonlu, ayaklarında farklı renkte iki çorap, ayakkabılarının yerinde Selma Hanım’ın yün terlikleri.'],
      ['kaan', 'Ayakkabılarım ıslandı. Selma Hanım’a söyleme.'],
      [N, 'Kaan’ı hiç böyle görmemiştin. Siyah ceketin içindeki adam bu kadar sıradan bir cumartesi geçirebiliyormuş.'],
      [N, 'Kapı yeniden açılıyor. Defne, elinde iki termosla. Biri sana.', 'k3_defne_savun'],
      ['defne', 'Dün geceki ekran görüntüsünü Kaan’a da gösterdim. Ortaklığa onu da aldık.', 'k3_defne_savun'],
      [N, 'Defne gelmedi. Dün gece ekran görüntüsünü gönderdikten sonra bir daha yazmadı.', 'k3_defne_sor'],
      ['kaan', 'Yazıcının bir hafızası var. Nurten Abla yönetici şifresini on yıldır değiştirmedi. Dört sıfır.']],
      ipucu: 'Kaan bugün senden bir şey saklamıyor gibi. Bunu nasıl karşıladığın, ona ne kadar yakın duracağını belirler.',
      choices: [
        { t: '“Çorapların güzelmiş.”', to: 'm0b', set: 'corap_saka', guven: { kaan: +1 } },
        { t: '“Hadi bakalım. Ne arıyoruz?”', to: 'm0b', set: 'corap_is' },
        { t: '“Bunu Selma Hanım biliyor mu?”', to: 'm0b', set: 'corap_selma' }] },

    m0b: { set: 'ofis', mood: 'yagmur', on: ['kaan'], lines: [
      ['kaan', 'Biri pazartesi çorabı, biri perşembe. Bugün cumartesi, ikisi de geçersiz.', 'corap_saka'],
      [N, 'Kaan bunu ciddi bir yüzle söylüyor. Sonra ilk kez, kısa bir an gülüyor.', 'corap_saka'],
      ['kaan', 'Perşembe gecesi o yazıcıdan kaç kopya çıktığını. Kim bastığını. Sıkışma olup olmadığını.', 'corap_is'],
      ['kaan', 'Henüz bilmiyor. Bir şey bulursam söyleyeceğim. Bulmazsam söyleyecek bir şey yok.', 'corap_selma'],
      [N, 'Brif yazıcının üstünde uyuyor. Kaan onu kaldırmaya kıyamıyor, sana bakıyor.']],
      next: 'g4ara' },

    g4ara: { set: 'ofis', mood: 'yagmur', lines: [
      [N, 'Brif’i kucaklayıp yere bırakıyorsun. Kedi homurdanarak Demlik’in kapısına yürüyor. Yazıcının ekranı ısınıyor.']],
      ipucu: 'Kâğıdın da bir hesabı var. Kaç top açıldı, kaç sayfa kaldı.',
      oyun: { tur: 'ara', soru: 'Perşembe gecesinin izini sür.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'kolon', ad: 'Kolonun yanındaki yazıcı', t: 'Yazıcının iş geçmişi: perşembe 19.42, kullanıcı misafir, Yalinkat_On_Sunum_v3, beş kopya, otuz iki sayfa. Sıkışma kaydı yok.' },
          { yer: 'saksi', ad: 'Lambanın altındaki defter', t: 'Sarkıt lambanın altında Nurten Abla’nın kâğıt defteri açık: “Perşembe akşam bir top açıldı, 500. Cuma sabah 340.” Yüz altmış sayfa gitmiş. Beş kopya.' },
          { yer: 'cam_oda', ad: 'Tezgâhın altındaki öğütücü', t: 'Mutfak tezgâhının altındaki kâğıt öğütücünün haznesi perşembeden beri boşaltılmamış. İçinde dört kopyanın şeritleri var. Sıkışmış, buruşmuş tek bir sayfa yok.' },
          { yer: 'buyuk_saksi', ad: 'Siyah sepet', bos: true, t: 'Siyah sepetteki “Satmaz” yığını biraz daha kalınlaşmış. Bu hafta herkes çok fikir üretmiş.' },
          { yer: 'pencere', ad: 'Koridorun ucu', bos: true, t: 'Koridorun ucundaki pencereden Galata Köprüsü görünüyor; yağmurda bomboş. Balıkçılar bile bugün evde.' },
          { yer: 'hali', ad: 'Fayans zemin', bos: true, t: 'Fayansın üstünde Kaan’ın ayakkabıları duruyor. Hâlâ ıslaklar.' }],
        sonucMetni: { tamam: 'Beş kopya basılmış, sıkışma yok. “Kâğıt sıkıştı” diyen yalan söylemiş.', eksik: 'Kaan yazıcının başına geçip menülere kendisi bakıyor.' } },
      choices: [
        { t: 'Kaydı buldun.', to: 'm1', sonuc: 'tamam', set: 'g4_ara_tam', adim: ['i4_iz.yazici', 'i4_iz.kagit'] },
        { t: 'Kaan buldu.', to: 'm1', set: 'g4_ara_kaan', adim: 'i4_iz.yazici' }] },

    m1: { set: 'ofis', mood: 'yagmur', on: ['kaan'], delil: 'yazici_kaydi', lines: [
      [N, 'Kaan ekrana eğilip satırı yüksek sesle okuyor: “Perşembe, on dokuz kırk iki. Misafir. Beş kopya.”', 'g4_ara_kaan'],
      [N, 'Kaan elindeki kurşun kalemi masaya bırakıyor. “Dört istedik” diyor. “Biri beşinciyi bastı ve dışarı çıkardı.”'],
      [N, 'O gece yazıcının başında Tolga vardı. “Kâğıt sıkıştı, birini baştan bastım” demişti. Kayıtta sıkışma yok.', 'g4_ara_tam'],
      [N, 'Ama misafir şifresini ofisteki herkes biliyor. Nurten Abla ilk gün sana da söylemişti: 1907.'],
      ['kaan', 'Bu bir isim değil. Bir saat. On dokuz kırk iki.'],
      ['kaan', 'Bunu Selma Hanım’a pazartesi götürürsek misafir girişini kapatır, herkese bir e-posta atar. Sızdıran da öğrenir.'],
      ['kaan', 'Kendimizde tutarsak biraz daha bakarız. Ama Selma Hanım bilmeden bir şey arıyor oluruz.']],
      ipucu: 'Bir kanıtı hemen göstermek seni korur ama arananı da uyarır. Saklamak bir avantajdır, bir de riski vardır.',
      choices: [
        { t: '“Selma Hanım’a götürelim.”', to: 'm1b', set: 'k4_kayit_selma',
          buyuk: 'Yazıcı kaydını Selma Hanım’a götürmeye karar verdin. Artık o da biliyor.' },
        { t: '“Bizde kalsın. Önce kimin olduğunu bulalım.”', to: 'm1b', set: 'k4_kayit_bizde', guven: { kaan: +1 },
          buyuk: 'Yazıcı kaydı sende ve Kaan’da kaldı. Bundan kimse haberdar değil.' }] },

    m1b: { set: 'ofis', mood: 'yagmur', on: ['kaan'], lines: [
      [N, 'Kaan başını sallıyor. Ekranın fotoğrafını çekip Selma Hanım’a bir mesaj yazıyor, göndermiyor. “Pazartesi yüz yüze” diyor.', 'k4_kayit_selma'],
      [N, 'Kaan kaydın çıktısını alıp dört katlıyor ve kapüşonlusunun cebine koyuyor. “Kimseye” diyor. “Defne’ye bile, şimdilik.”', 'k4_kayit_bizde'],
      [N, 'Telefonu çalıyor. Ekranda “Annem” yazıyor. Kaan bir an ekrana bakıp telefonu açıyor ve koridora çıkıyor.'],
      [N, 'Kapı aralık kalıyor. “Gelemiyorum anne. İş. Evet, biliyorum. İki tava. Babam bir şey dedi mi?” Sonra uzun bir sessizlik.'],
      [N, 'Kaan geri döndüğünde telefonu ters çevirip masaya koyuyor. Bir süre bir şey demiyor.']],
      ipucu: 'Kaan bir kapıyı aralık bıraktı. İçeri girmek de kapıyı kapatmak da senin elinde.',
      choices: [
        { t: '“İki tava ne?”', to: 'm1c', set: 'kaan_tava', guven: { kaan: +1 } },
        { t: '“Gitsene. Ben burada beklerim.”', to: 'm1c', set: 'kaan_git' },
        { t: 'Bir şey sorma. Yazıcıya dön.', to: 'm1c', set: 'kaan_sorma' }] },

    m1c: { set: 'ofis', mood: 'yagmur', on: ['kaan'], lines: [
      ['kaan', 'Annem her pazar menemen yapar. İki tava, biri soğanlı biri soğansız. Soğansızı benim için. Üç yıldır gitmiyorum.', 'kaan_tava'],
      ['kaan', 'Babam bankacıdır. Ağabeyim Kanada’ya gitti, ben reklamcı oldum. Babam ikisini aynı şey sanıyor.', 'kaan_tava'],
      ['kaan', 'Gitmek menemen yemekle bitmiyor. Gidersen her şeyi konuşmak gerekir. Ben konuşmayı satamıyorum.', 'kaan_git'],
      [N, 'Kaan başını sallıyor, sanki sorulmadığı için teşekkür ediyor. Yazıcının kapağını kapatıp Brif’i yerine geri koyuyor.', 'kaan_sorma'],
      [N, 'Öğleden sonra yağmur diniyor. Kaan ayakkabılarını kalorifere dayıyor, Selma Hanım’ın terliklerini yerine bırakıyor.'],
      ['kaan', 'Pazartesi görüşürüz. Bugünü kimseye anlatma. Çoraplar dahil.']],
      next: 'm1d' },

    // Ek sahne (gündelik, komik): hanın bekçi defteri. Karşılığı m5e'de, Defne'nin listesinde.
    m1d: { set: 'sokak', mood: 'yagmur', on: ['kaan'], soru: 'Deftere ne yazacaksın?', lines: [
      [N, 'Akşamüstü hanın kapısında bekçi Remzi Efendi oturuyor; önünde kalın, kenarları kıvrılmış bir defter, yanında küçük bir radyo. “Cumartesi kimse çalışmaz” diyor. “Çalışan da imza atar. Kural.”'],
      [N, 'Kaan kalemi alıp kendi adını yazıyor, büyük harflerle; yanına saati de ekliyor. Sonra kalemi sana uzatıyor. Remzi Efendi radyonun sesini kısıp bekliyor.'],
      ['kaan', 'Kimseye anlatma dedim. Deftere yazma demedim. Remzi Efendi defteri kırk yıldır tutuyor; kimse okumaz, ama hep doğrudur.']],
      ipucu: 'Bir defter, bir kalem, bir sır. Adını yazarsan kayıt olur; yazmazsan bir şaka.',
      choices: [
        { t: 'Kendi adını yaz, saati de ekle: 17.40', to: 'm2', set: 'g4_defter_ad' },
        { t: 'Adının yerine “Brif” yaz, bekçiye gülümse', to: 'm2', set: 'g4_defter_brif' }] },

    m2: { set: 'ev', on: ['baba'], lines: [
      [N, 'Pazar sabahı. Annen pazara gitmiş. Baban balkonda gazetesini okuyor; sen yanına bir bardak çay bırakıyorsun.'],
      [N, 'Gazetenin kenarlarına tükenmez kalemle küçük adamlar çizilmiş. Bir bakan mikrofonun içine düşmüş, bir dolar ağaca tırmanmış, bir martı simit tezgâhını soyuyor.'],
      [N, 'Baban fark ettiğini görünce gazeteyi katlamıyor. Bir şey demeden kalemi kulağının arkasına koyuyor.'],
      ['baba', 'Eskiden çizerdim. Şimdi de çiziyorum, ama kenara.']],
      ipucu: 'Baban hayatında ilk kez sana bir şey gösteriyor. Ne sorduğun, ne kadarını anlatacağını belirler.',
      choices: [
        { t: '“Neden hiç göstermedin baba?”', to: 'm2b', set: 'baba_neden', guven: { anne: +1 } },
        { t: '“Bunlar çok iyi. Gerçekten.”', to: 'm2b', set: 'baba_iyi' },
        { t: '“Annem biliyor mu?”', to: 'm2b', set: 'baba_anne' }] },

    m2b: { set: 'ev', on: ['baba'], lines: [
      ['baba', 'On altı yaşındaydım. Bir mizah dergisine çizim yolladım. “Gel” dediler. Aynı hafta PTT’nin sınavı vardı. Sınava girdim.', 'baba_neden'],
      [N, 'Baban gazetenin kenarındaki martıya bakıyor, uzun uzun.', 'baba_iyi'],
      ['baba', 'İyi ya da kötü, bir şey değişmez. Postacılık da iyiydi. Her gün biri mektup bekledi, ben götürdüm.', 'baba_iyi'],
      ['baba', 'Annen gazeteyi okumaz, bulmacayı çözer. Bulmaca sayfasına çizmem.', 'baba_anne'],
      [N, 'Baban kalemi yeniden eline alıp martının yanına küçük bir kavanoz çiziyor. Kavanozun içinde bir kâğıt.'],
      [N, 'Kapı çalınıyor. Annen pazardan dönmüş olamaz, anahtarı var.']],
      next: 'm3' },

    m3: { set: 'ev', on: ['arda', 'anne'], lines: [
      [N, 'Kapıda Arda duruyor. Elinde kahverengi kâğıda sarılmış bir ekşi mayalı ekmek, yanında küçük, beyaz bir köpek.'],
      ['arda', 'Fermuar. Köpeğin adı. Kafeye birisi bırakmış, ben aldım. Ekmek de dün kalmıştı, atmak istemedim.'],
      [N, 'Arkasından annen beliriyor, elinde pazar fileleri. Arda’yı görünce fileleri yere bırakıyor.'],
      ['anne', 'Arda! Oğlum, nerelerdesin sen? Gir içeri, çay koyuyorum.'],
      [N, 'Annen Arda’yı üniversiteden beri çok sever. Ayrıldığınızı bir türlü kabullenmedi. Mutfağa geçince Arda sesini alçaltıyor.'],
      ['arda', 'Parlak’ın ortak klasöründe yeni bir klasör açılmış: Kaynak_K. Kilitli. Şifresi altı rakam, bir tarih gibi.'],
      ['arda', 'Benim fotoğraflar o klasörden gelmiş. Girmeyi deneyebilirim. Ama biri girdiğimi görürse beni atarlar.']],
      ipucu: 'O klasörde cevap olabilir. Ama oraya girecek olan sen değilsin.',
      choices: [
        { t: '“Dene Arda. Bize lazım.”', to: 'm3b', set: 'k4_arda_ac', guven: { arda: -1 }, adim: 'i4_iz.arda',
          buyuk: 'Arda’dan Parlak’ın kilitli klasörüne girmesini istedin. Bunun bedelini o ödeyebilir.' },
        { t: '“Dokunma. Senin işini riske atmam.”', to: 'm3b', set: 'k4_arda_dokunma', guven: { arda: +1 }, adim: 'i4_iz.arda',
          buyuk: 'Arda’yı klasörden uzak tuttun. Ama Arda kendi kararını verebilir.' }] },

    m3b: { set: 'ev', on: ['arda', 'anne', 'baba'], lines: [
      [N, 'Arda bir süre ekmeğin kâğıdıyla oynuyor. Sonra başını sallıyor. “Tamam” diyor. “Bir tarih bulmam lazım. Altı rakam.”', 'k4_arda_ac'],
      [N, 'Arda sana uzun uzun bakıyor. “Benim için mi diyorsun, kendin için mi?” diye soruyor, cevap beklemiyor.', 'k4_arda_dokunma'],
      [N, 'Annen çayları getiriyor. Arda’nın bardağına iki şeker atıyor, sormadan; iki yıl önceki gibi. Baban balkondan gelip Fermuar’ın başını okşuyor.'],
      ['anne', 'Ekmeğin içine ne koydun Arda? Böyle ekmek fırında yok.'],
      ['arda', 'Sabır, teyze. Bir de biraz un.'],
      [N, 'Annen gülüyor. Sana öyle bir bakıyor ki ne düşündüğünü sormana gerek yok.'],
      [N, 'Arda giderken kapıda duruyor. “Otogara gelip binmememin sebebi korkuydu” diyor, birden. “Sonra anlatırım. Bugün ekmek günü.”']],
      next: 'm3c' },

    // Ek sahne: annenin sorusu. Karşılığı m5b'de, annenin mesajında.
    m3c: { set: 'ev', on: ['anne'], soru: 'Annene ne diyeceksin?', lines: [
      [N, 'Kapı kapanınca annen bardakları toplarken duruyor. Arda’nın bardağında iki şekerin dibi erimemiş; Arda yine karıştırmayı unutmuş.'],
      ['anne', 'Barıştınız mı siz? Bana dürüst söyle. Ekmeği kapıya kadar getiren çocuk küs değildir. Köpeğini bile getirdi.'],
      [N, 'Baban balkondan bir şey demiyor; ama gazetesinin sayfasını çevirmeyi bırakıyor. Fermuar’ın bıraktığı tüyler halının üstünde, annen onları süpürmüyor.']],
      ipucu: 'Annen bir şey sordu. Cevabın, annenin Arda’ya bundan sonra nasıl bakacağını değiştirir.',
      choices: [
        { t: '“Arkadaşız anne. Şimdilik bu kadar.”', to: 'm3r', set: 'g4_anne_arkadas' },
        { t: '“Bilmiyorum anne.”', to: 'm3r', set: 'g4_anne_bilmem' }] },

    m3r: { route: [['k2_kpss_basvur', 'm4'], ['', 'm4n']] },

    m4: { set: 'resmi_daire', on: ['dayi'], lines: [
      [N, 'Pazartesi öğle arası. Dayın ısrar etti: tapu müdürlüğüne beş dakikalığına uğrayacaksın. Koridor floresan ışığı ve mürekkep kokuyor; bekleyenlerin elinde sıra fişleri, dosyalar.'],
      [N, 'Dayın seni Hayati Bey’in kapısına kadar götürüyor. Müdür altmışlarında, sakin bir adam; masasında genç bir kadının fotoğrafı duruyor.'],
      ['dayi', 'Şimdi bak Hayati Bey, bizim yeğen. Reklamda çalışıyor ama aklı burada.'],
      [N, 'Hayati Bey gözlüğünün üstünden sana bakıyor. “Gerçekten öyle mi?” diye soruyor.']],
      ipucu: 'Hayati Bey seni tartıyor. Ona ne söylediğin, o kapının sana ne kadar açık kalacağını belirler.',
      choices: [
        { t: '“Burası da bir kapı. Açık durmasını isterim.”', to: 'm4b', set: 'tapu_kapi', guven: { anne: +1 } },
        { t: '“Aklım reklamda Hayati Bey. Ama annem burada.”', to: 'm4b', set: 'tapu_acik' },
        { t: 'Dayın konuşsun. Sen gülümse.', to: 'm4b', set: 'tapu_gulumse' }] },

    m4b: { set: 'resmi_daire', on: ['dayi'], lines: [
      [N, 'Hayati Bey başını sallıyor. “Mülakatta da böyle konuşursanız iyi olur” diyor ve dosyanıza bir not düşüyor.', 'tapu_kapi'],
      [N, 'Hayati Bey ilk kez gülümsüyor. “Benim kızım da öyle demişti” diyor. “Şimdi Berlin’de. Annesi hâlâ ağlıyor.”', 'tapu_acik'],
      [N, 'Dayın on dakika konuşuyor. Hayati Bey on dakika dinliyor. Çıkarken elini sıkıyor ama bir şey söylemiyor.', 'tapu_gulumse'],
      [N, 'Koridorda dayın omzuna vuruyor. “Mülakat final sunumuna yakın bir güne düşebilir” diyor. “Ben bir tarih bulurum, sen bir bahane bul.”'],
      [N, 'Karaköy’e dönerken tramvayda düşünüyorsun. Bir tarih, bir saat. Bu hafta her şey saatlerle ilgili.']],
      next: 'm4n' },

    // Ek sahne (yan karakter, küçük gizem): Nurten Abla'nın puantaj tablosu çöküyor. Karşılığı m6b'de.
    m4n: { set: 'ofis', on: ['nurten'], soru: 'Nurten Abla’ya nasıl yardım edeceksin?', lines: [
      [N, 'Pazartesi öğleden sonra ofise girer girmez Nurten Abla seni çağırıyor. Ekranında koca bir pencere: “Program yanıt vermiyor.”'],
      ['nurten', 'Yirmi altı yıllık puantaj bu tabloda evladım. Bir dokundum, dondu. Bilgi işlem salıya gelirmiş. Salı maaş günü. Ben bir şey demiyorum ama bu makine benden yaşlı değil, neden benden önce yoruluyor?'],
      [N, 'Tablonun donmuş ekranında bir satır seçili kalmış; kimin olduğunu görmeden imleç yanıp sönüyor. Masanın kenarında gül lokumu kutusu açık; Nurten Abla sinirlenince lokum yer, bugün üç tane eksik.']],
      ipucu: 'Nurten Abla kimseye güvenmez. Bilgisayarına dokunmana izin veriyorsa, bu bir şey demek.',
      choices: [
        { t: 'Yanına otur, tabloyu kurtarmaya çalış', to: 'm5', set: 'g4_excel_duzelt' },
        { t: '“Bilgi işlemi ben arayayım Nurten Abla, bugün gelsinler.”', to: 'm5', set: 'g4_excel_bilgi' }] },

    m5: { set: 'ofis', on: ['tolga', 'kaan'], lines: [
      [N, 'Pazartesi öğleden sonra Tolga masaların arasında dolaşıp herkese lahmacun dağıtıyor. Kupası her zamanki gibi elinde.'],
      [N, 'Kaan sabah Selma Hanım’ın odasına girdi, yarım saat kaldı. Öğleye doğru herkese bir e-posta geldi: “Misafir girişi kapatılmıştır. Herkes kendi hesabıyla basacak.”', 'k4_kayit_selma'],
      [N, 'Tolga e-postayı okuyunca bir an duruyor, sonra gülüyor. “Bu yazıcıya bir de parmak izi taktırsınlar” diyor.', 'k4_kayit_selma'],
      [N, 'Kaan bütün sabah camlı odada oturdu. Cebindeki katlanmış kâğıdı bir kez çıkarıp yeniden koydu.', 'k4_kayit_bizde'],
      [N, 'Tolga sana bir lahmacun uzatıp yanındaki sandalyeye oturuyor. Sesini alçaltıyor.'],
      ['tolga', 'Cumartesi ofise gelmişsiniz. Brif’in mama kabı dolmuş, ondan anladım. Bir şey buldunuz mu çırak?']],
      ipucu: 'Tolga bir şey soruyor. Ona söylediğin her şey bu ofiste bir yere gider.',
      choices: [
        { t: '“Yazıcının geçmişine baktık. O gece beş kopya çıkmış.”', to: 'm5b', set: 'tolga_anlat' },
        { t: '“Bir şey bulamadık abi.”', to: 'm5b', set: 'tolga_sakla', adim: 'i4_iz.tolga' },
        { t: '“Kaan bir şey buldu galiba. Bana söylemedi.”', to: 'm5b', set: 'tolga_yalan', adim: 'i4_iz.tolga' }] },

    m5b: { set: 'ofis', on: ['tolga'], lines: [
      [N, 'Tolga lahmacununu katlarken bir an duruyor. “Beş mi?” diyor. “O makine her şeyi iki kere sayar. Ben de bir tanesini baştan basmıştım ya.”', 'tolga_anlat'],
      [N, 'Tolga başını sallıyor. “Bulamazsınız” diyor. “Kim yaptıysa izini de siler.” Sonra limonu senin lahmacununa sıkıyor.', 'tolga_sakla'],
      [N, 'Tolga kaşlarını kaldırıyor. “Kaan saklıyorsa vardır bir sebebi” diyor ve camlı odaya uzun uzun bakıyor.', 'tolga_yalan'],
      [N, 'Tolga kalkarken kupasını unutmuyor. Her akşam olduğu gibi çantasına koyuyor.'],
      [N, 'Annenden de bir mesaj: “Arda’nın ekmek kâğıdı bizde. Arkadaşsanız arkadaş gibi geri ver.”', 'g4_anne_arkadas'],
      [N, 'Annenden de bir mesaj: “Bilmiyorum diyen bilir. Ekmeğin kâğıdı bizde, haberin olsun.”', 'g4_anne_bilmem'],
      [N, 'Gece Arda’dan bir mesaj geliyor: “Altı rakam. Bir doğum günü olabilir, bir yıldönümü. Deniyorum.”', 'k4_arda_ac'],
      [N, 'Gece Arda’dan bir mesaj geliyor: “Dokunmadım. Ama klasör hâlâ orada. Bilmeni istedim.”', 'k4_arda_dokunma']],
      route: [['k4_kayit_selma', 'm5s'], ['', 'm5k']] },

    m5s: { set: 'ofis', on: ['selma'], lines: [
      [N, 'Akşamüstü Selma Hanım seni odasına çağırıyor. Masasında yazıcı kaydının çıktısı duruyor; üstüne bir fesleğen yaprağı koymuş, uçmasın diye.'],
      ['selma', 'Kaan bunu bulduğunuzu söyledi. Ama sen getirmek istemişsin. Neden?'],
      [N, 'Pencereden Haliç görünüyor. Brif sepetinde uyuyor, Selma Hanım’ın terlikleri masanın altında yan yana.']],
      ipucu: 'Selma Hanım neden ona güvendiğini soruyor. Cevabın, final günü kimin arkanda duracağını etkiler.',
      choices: [
        { t: '“Çünkü burası sizin ofisiniz.”', to: 'm5s2', set: 'selma_ofis' },
        { t: '“Çünkü bir isim söylemeden önce sizin bilmeniz gerekiyordu.”', to: 'm5s2', set: 'selma_isim', guven: { kaan: +1 } },
        { t: '“Çünkü saklarsam kendimden şüphelenirdim.”', to: 'm5s2', set: 'selma_kendim' }] },

    m5s2: { set: 'ofis', on: ['selma'], lines: [
      ['selma', 'Ofis benim değil. Kavanozun. Ama sağ ol.', 'selma_ofis'],
      [N, 'Selma Hanım gözlüğünü indiriyor, sana ilk kez uzun uzun bakıyor. “Doğru sıra bu” diyor.', 'selma_isim'],
      [N, 'Selma Hanım gülümsüyor, çok kısa. “İyi bir huy” diyor. “Bunu kaybetme.”', 'selma_kendim'],
      ['selma', 'Misafir girişini kapattım. Bu hafta sonuna kadar bana bir isim lazım. Kaan’dan değil, senden de değil. Kanıttan.'],
      [N, 'Kapıdan çıkarken Selma Hanım’ın telefonu çalıyor. Ekranda “Feride Hanım” yazıyor; Selma Hanım açmıyor.']],
      next: 'm5c' },

    // Ek sahne (küçük gizem): Köşe Kahve'de Parlak'ın asistanı. Karşılığı m6b'de, kavanozun önünde.
    m5c: { set: 'kafe', on: ['arda'], soru: 'Asistanla konuşacak mısın?', lines: [
      [N, 'Salı sabahı sekiz. Köşe Kahve’de Arda bardağına bir tilki çiziyor. Yanında takım elbiseli genç bir kadın on iki latte söylüyor, telefonundan okuyarak.'],
      ['arda', 'Parlak’ın asistanı. Her salı on iki latte. Levent’e taksiyle götürüyor. Bizim en iyi müşterimiz. Bahşiş de bırakmaz.'],
      [N, 'Kadının telefonunda bir takvim açık. Bir satır gözüne çarpıyor: “Perşembe 08.30 · Kavanoz · kahvaltı.” Yanında tek bir harf var ama kadının parmağı tam üstünde. Arda kahveyi uzatırken kadın telefonu kapatıp çantasına atıyor.']],
      ipucu: 'Parlak’ın takvimi bir metre ötende. Sorarsan bir şey öğrenebilirsin; ama kadın da seni öğrenir.',
      choices: [
        { t: 'Gülümse: “On iki latte mi? Bütün ofis mi uyumuyor?”', to: 'm5d', set: 'g4_asistan_konus' },
        { t: 'Bardağını al, bir şey deme, çık', to: 'm5d', set: 'g4_asistan_bos' }] },

    m5k: { set: 'ofis', on: ['kaan'], lines: [
      [N, 'Akşamüstü Kaan seni merdiven boşluğuna çağırıyor. Cebinden kaydın çıktısını çıkarıp gösteriyor; kâğıt dört katlanmaktan yumuşamış.'],
      ['kaan', 'Selma Hanım’a söylemedik. O zaman göz kulak olmamız gereken biri var. Ben ona bakamam, beni izliyor.'],
      ['kaan', 'Sen bak. Yazıcıya kim yaklaşıyor, kim kâğıt alıyor, kim erken çıkıyor.'],
      [N, 'Merdivenin aşağısından Tolga’nın sesi geliyor, biriyle telefonda gülüyor.']],
      ipucu: 'Kaan senden birini izlemeni istiyor. Bu bir güven de bir yük de.',
      choices: [
        { t: '“Tamam. Bakarım.”', to: 'm5k2', set: 'kaan_izle', guven: { kaan: +1 } },
        { t: '“Kimi izleyeceğim Kaan? Söyle.”', to: 'm5k2', set: 'kaan_kim' },
        { t: '“Bunu Selma Hanım’a söylesek daha iyi olmaz mı?”', to: 'm5k2', set: 'kaan_selma' }] },

    m5k2: { set: 'ofis', on: ['kaan'], lines: [
      [N, 'Kaan kâğıdı yeniden cebine koyuyor. “Teşekkür ederim” diyor. Ondan bu cümleyi ilk kez duyuyorsun.', 'kaan_izle'],
      ['kaan', 'Herkesi. Beni de.', 'kaan_kim'],
      [N, 'Kaan bir an düşünüyor. “Olurdu” diyor. “Ama söylediğimiz anda bu kâğıt bir dedikoduya döner. Biraz daha.”', 'kaan_selma'],
      [N, 'Aşağıdan Tolga’nın kahkahası yükseliyor. Kaan merdivenden inmiyor, yukarı çıkıp ofise dönüyor.']],
      next: 'm5c' },

    m5d: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Salı sabahı erken geliyorsun. Defne senden önce gelmiş; Demlik’teki panonun arkasına yapışkan notlarla bir çizelge kurmuş.', 'k3_defne_savun'],
      [N, 'Salı sabahı erken geliyorsun. Defne senden önce gelmiş, masasında tek başına bir çizelge hazırlıyor. Seni görünce ekranını kapatmıyor ama sana da çevirmiyor.', 'k3_defne_sor'],
      [N, 'Perşembe akşamının çıkış saatleri: Selma Hanım altı. Nurten Abla yedi buçuk. Tolga yedi elli. Defne dokuz buçuk. Kaan’la sen on buçuk.'],
      ['defne', 'Yazıcı yediyi kırk ikide basmış. Sekiz dakika sonra Tolga çıkmış, çantasıyla.'],
      ['defne', 'Ama Kaan son çıkan. Bir de Levent’e yemeğe giden o. Ben listeye ikisini de yazıyorum.'],
      [N, 'Defne kalemini sana uzatıyor. Listenin başına bir isim yazmanı bekliyor.']],
      ipucu: 'Bir listenin başına yazılan isim, aklında da başa geçer. Defne ne yazdığını görecek.',
      choices: [
        { t: '“Tolga.”', to: 'm5e', set: 'liste_tolga' },
        { t: '“Kaan.”', to: 'm5e', set: 'liste_kaan', guven: { kaan: -1 } },
        { t: '“Henüz kimse.” Kalemi geri ver.', to: 'm5e', set: 'liste_yok', guven: { defne: +1 } }] },

    m5e: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Defne ismi yazıp altını iki kere çiziyor. “Sekiz dakika” diyor. “Bir insan sekiz dakikada bir sunumu çantasına koyar.”', 'liste_tolga'],
      [N, 'Defne yazıyor ama altını çizmiyor. “Kalemi yok bu aralar” diyor. “Fark ettin mi? Kırmızı kalemi ortadan kayboldu.”', 'liste_kaan'],
      [N, 'Defne kalemi alıp gülümsüyor. “İyi” diyor. “İsimsiz liste kimseyi yakmaz.” Listeyi panonun arkasına çeviriyor.', 'liste_yok'],
      ['defne', 'Bir de şu var. Han defterinde cumartesi iki isim var: Kaan ve sen. Ne yapıyordunuz? Söyleme. Tahmin ederim. Ben de her şeyin kaydını tutarım.', 'g4_defter_ad'],
      ['defne', 'Bir de şu var. Han defterini cumartesi Kaan ile Brif imzalamış. Kedi yazı öğrenmiş demek. Bekçi Remzi bütün hana anlatıyor, çok gülüyor.', 'g4_defter_brif'],
      [N, 'Ofis doluyor. Saat on olunca herkes resepsiyonda, kavanozun önünde toplanıyor.']],
      next: 'm6' },

    m6: { set: 'ofis', on: ['selma', 'kaan', 'tolga', 'defne', 'nurten'], lines: [
      [N, 'Salı sabahı, saat on. Haftada bir Selma Hanım kavanozun önüne geçer, içinden rastgele kâğıtlar çekip yüksek sesle okur. Herkes ayakta dinler.'],
      [N, 'İlk kâğıt “Mutfağa yeni bir çaydanlık” diyor. Herkes gülüyor. İkinci kâğıt “Asansör” diyor. Kimse gülmüyor.'],
      [N, 'Üçüncü kâğıt katlanmış bir yazıcı çıktısı. Selma Hanım açıyor ve yüzü değişiyor.'],
      [N, 'Kâğıtta bir fotoğraf var: Kaan, Levent’te bir restoranda, karşısında Parlak Reklam’ın sahibi Cem Parlak. Altında tek satır: “Yakında büyük transfer.”'],
      [N, 'Kâğıdın kenarında gri bir şerit var. Bu ofisin yazıcısı her sayfanın kenarına aynı izi bırakır.'],
      [N, 'Kimse konuşmuyor. Kaan’ın elindeki fincan havada kalmış.'],
      [N, 'Kaan’ın telefonunda gördüğün “C.” bir anda aklına geliyor.', 'k3_telefon_verme']],
      sure: 8,
      ipucu: 'Bir kâğıt, bir fotoğraf, imza yok. Bu anda ne yaptığını herkes görecek.',
      choices: [
        { t: '“Bu kâğıdın imzası yok.”', to: 'm6b', set: 'kavanoz_itiraz', guven: { kaan: +1 } },
        { t: 'Tolga’ya bak.', to: 'm6b', set: 'kavanoz_tolga' },
        { t: 'Bir şey diyemiyorsun.', to: 'm6b', set: 'kavanoz_sus', varsayilan: true }] },

    m6b: { set: 'ofis', son: true, on: ['selma', 'kaan', 'tolga'], lines: [
      [N, 'Sesin beklediğinden yüksek çıkıyor. Selma Hanım sana bir an bakıyor. “Doğru” diyor. “İmzası yok. Ama bir fotoğrafı var.”', 'kavanoz_itiraz'],
      [N, 'Tolga kâğıda bakmıyor. Kupasını iki eliyle tutmuş, pencereden köprüye bakıyor. Senin baktığını görünce gülümsüyor.', 'kavanoz_tolga'],
      [N, 'Ağzını açıyorsun ama bir şey çıkmıyor. Defne yanında kolunu hafifçe koluna değdiriyor.', 'kavanoz_sus'],
      [N, 'Selma Hanım kâğıdı katlayıp hırkasının cebine koyuyor.'],
      [N, 'Nurten Abla kalabalığın arkasında. Pazartesi kurtardığınız tabloda o seçili satır aklına geliyor: Tolga’nın satırı, perşembe, 19.00-22.00.', 'g4_excel_duzelt'],
      [N, 'Nurten Abla kalabalığın arkasında. Bilgi işlem tabloyu kurtarmış ama bir gün kaybolmuş, perşembe. Nurten Abla onu elle yeniden yazıyor.', 'g4_excel_bilgi'],
      [N, 'Parlak’ın asistanı gülerek söylemişti: “Cem Bey perşembe kahvaltısını hiç kaçırmaz. Kavanoz’dan biriyle.” Hangi biri, söylememişti.', 'g4_asistan_konus'],
      [N, 'Köşe Kahve’deki takvim aklına geliyor: “Perşembe 08.30 · Kavanoz.” Parmağının altındaki harfi göremedin.', 'g4_asistan_bos'],
      ['selma', 'Kaan. Odama.']],
      gelecek: 'Gelecek bölümde: Kaan Selma Hanım’ın odasında kırk iki dakika kalıyor. Aynı hafta ilk maaşın yatıyor ve Nurten Abla’nın mavi dosyası bir saati söylüyor: on dokuz elli.' }
  }
};
