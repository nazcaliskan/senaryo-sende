import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Bölüm 1: "Takvime Düşen Toplantı" (2026-12 yeniden yazım). Kanon ve karar omurgası: docs/MASLAK_KANON.md
// Mekânlar: sokak (Zincirlikuyu, Maslak), ofis (Netra, Kristal Kule 23. kat), kafe (Sıfırıncı Kat), ev (Hasanpaşa).
// Büyük kararlar: k1_dosya_mail / k1_dosya_foto / k1_dosya_yok · k1_deniz_soyle / k1_deniz_sakla
// Sonraki bölümlerin okuduğu öteki bayraklar: deniz_bilir, makro_sifre / makro_ver, mail_ima, pazarlik, kafe_ilk, eda_bilir, m1_bonus.
// Mini oyunlar: g1ara (ara), a3 (süreli), g1eda (sohbet). Görev m1_iz; ödülü g1bonus (Hatice Abla'nın kâğıdı).

export const cast = {};

export const bolum1 = {
  start: 'c0',
  gorevler: [
    { id: 'm1_iz', ad: 'Eli boş çıkma', alt: 'Akşam altıda kartın kapanıyor. O saate kadar elinden geleni topla.',
      adimlar: [{ id: 'masa', ad: 'Masanın çevresine bak' }, { id: 'mail', ad: 'Eylül mailini kurtar' }, { id: 'eda', ad: 'Eda’yı yanına al' }], gerek: 2,
      odul: { set: 'm1_bonus', not: 'Lobide biri seni bekliyor.' } }],
  nodes: {
    c0: { set: 'sokak', mood: 'yagmur', soguk: true, lines: [
      [N, 'Saat altıyı on iki geçiyor. Yağmur yandan vuruyor ve kucağındaki karton kutu ıslandıkça yumuşuyor.'],
      [N, 'Kutuda bir kaktüs, iki kupa ve altı yılın kalemleri var. Boynunda kordon yok; cebindeki beyaz kartta tek bir kelime yazıyor: ZİYARETÇİ.'],
      [N, 'Telefonunda Deniz’in adı yanıp sönüyor. Açmıyorsun, çünkü ilk cümlenin ne olacağını hâlâ bilmiyorsun.'],
      [N, 'Oysa bu sabah turnike yeşil yanmıştı.']],
      next: 'a0' },

    a0: { set: 'sokak', bolum: 'Bölüm 1 · Takvime Düşen Toplantı', soru: 'Davete ne yapıyorsun?', lines: [
      [N, 'Pazartesi, sabah sekiz kırk yedi. Zincirlikuyu’da metrobüsten inerken telefonun titriyor; takvimine bir davet düşmüş.'],
      [N, '“Kısa bir görüşme, on beş dakika. Hakan Akın, Burcu Tezel. Boğaziçi toplantı odası, 09.30.” Açıklama kısmı boş.'],
      [N, 'Hakan Bey satış direktörün, Burcu Hanım da İK’dan. İkisinin aynı davette olması iyiye işaret değil.'],
      [N, 'Sen {ad}, Netra Ödeme Sistemleri’nde altı yıldır satış operasyondasın. Pazartesi raporunu senin yazdığın bir makro döker; o rapor olmadan haftalık toplantı başlamaz.'],
      [N, 'Davetin hemen altında Deniz’in sabahki mesajı duruyor: “Salonu tuttuk!!! Kaporayı senin karttan çektim, akşam anlatırım.”'],
      [N, 'Mesajın sonunda üç tane gelin emojisi var. Deniz emojileri hep üçlü atar; daha azı ona ciddiyetsiz gelir.'],
      [N, 'Deniz’le haziranda evleniyorsunuz. Altmış bin liralık kapora bu sabah senin kartından çekilmiş.'],
      [N, 'Kalabalık seni metro merdivenine doğru itiyor. Parmağın hâlâ davetin üstünde.']],
      ipucu: 'Davete ne yazdığın seni kurtarmaz. Ama kimin haberi olacağını değiştirir.',
      choices: [
        { t: 'Kabul et. Belki gerçekten kısa bir görüşmedir.', to: 'a1', set: 'davet_kabul' },
        { t: 'Hakan Bey’e yaz: “Hazırlanmam gereken bir şey var mı?”', to: 'a1', set: 'davet_sor' },
        { t: 'Eda’ya yaz: “Bu ne ya?”', to: 'a1', set: 'davet_eda', guven: { eda: +1 } }] },

    a1: { set: 'sokak', lines: [
      [N, 'Kabul ediyorsun. Takviminde dokuz buçuğa gri bir kutu yerleşiyor.', 'davet_kabul'],
      [N, 'Hakan Bey mesajını okuyor ama cevap vermiyor. Yarım dakika sonra Burcu Hanım’ı davete bir kez daha ekliyor, bu sefer “zorunlu katılımcı” olarak.', 'davet_sor'],
      [N, 'Eda hemen yazıyor: “Burcu yedi buçukta gelmiş. Masasında bir deste beyaz zarf var. Bir şey yok ya. Yok bir şey.”', 'davet_eda'],
      [N, 'İTÜ-Ayazağa’dan çıktığında Büyükdere her pazartesi olduğu gibi kilitli. Kristal Kule’nin otuz iki katlık camı sabah güneşini yansıtıyor.'],
      [N, 'Kulenin önündeki simitçi tablasını rüzgâra karşı çevirmiş; sana bakmadan bir simit uzatıyor, sen de bakmadan parasını bırakıyorsun. Altı yıllık bir anlaşma.'],
      [N, 'Kartını turnikeye okutuyorsun. Işık yeşil yanıyor, mavi kordon göğsünde sallanıyor. Kart çalışıyorsa sen de çalışıyorsun demektir; öyle düşünmek istiyorsun.']],
      next: 'a2' },

    a2: { set: 'ofis', on: ['sarp', 'eda'], soru: 'Sarp’a ne diyorsun?', lines: [
      [N, 'Yirmi üçüncü katta her şey yerli yerinde. Monitörünün dibinde kaktüsün duruyor; adı Bütçe, altı yıldır ne büyüdü ne de öldü.'],
      [N, 'Yan masada Sarp oturuyor. Sarp dokuz buçuktan önce gelmez, ama bugün ceketi sandalyesinde, kravatı da boynunda.'],
      ['sarp', 'Günaydın {ad}! Pazartesi raporunu bugün beraber mi çalıştırsak? Bir göreyim nasıl yapıyorsun.'],
      [N, 'Sarp iki yıldır o makroyu merak eder ama bugüne kadar bir kez bile sormadı. Konuşurken kulakları kızarıyor.'],
      [N, 'Finanstaki en yakın arkadaşın Eda karşı sıradan sana bakıyor. Kaşını kaldırıp gözüyle camlı toplantı odasını gösteriyor.'],
      [N, 'Boğaziçi odasında Burcu Hanım oturuyor. Önünde beyaz zarflar ve bir kutu peçete var.'],
      [N, 'Odanın camına biri “Dolu” yazılı bir kâğıt yapıştırmış. Altı yılda o kapıda böyle bir kâğıt hiç görmedin.']],
      ipucu: 'Sarp bir şey biliyor. Sormak da susmak da bir şey söyler.',
      choices: [
        { t: '“Hayırdır, bugün bu kadar erken?”', to: 'a2b', set: 'sarp_sor' },
        { t: '“Sonra bakarız.” Masanı toparlamaya başla.', to: 'g1ara', set: 'masa_topla' }] },

    a2b: { set: 'ofis', on: ['sarp'], lines: [
      ['sarp', 'Erken mi? Yok ya, trafik yoktu.'],
      [N, 'Maslak’ta pazartesi sabahı trafik olmadığını söyleyen ilk kişi Sarp. Gözlerini ekrana kaçırıyor.'],
      ['sarp', 'Hakan Bey dün akşam yazdı, erken gel dedi. Niye dediğini bilmiyorum, valla.'],
      [N, 'Hakan Bey pazar gecesi Sarp’a yazmış. Sana yazmamış.'],
      [N, 'Sarp’ın masasında yepyeni bir defter duruyor. İlk sayfasına bugünün tarihi atılmış, başka bir şey yazılmamış.']],
      next: 'g1ara' },

    g1ara: { set: 'ofis', lines: [
      [N, 'Saat dokuz on beş, toplantıya on beş dakika var. İçinden bir ses, masanın çevresine bir göz atmanı söylüyor.'],
      [N, 'Kahve makinesinin ekranında yine “Temizleniyor” yazıyor. Yanına biri kurşun kalemle “Pazartesileri hep” diye not düşmüş.'],
      [N, 'Neye ihtiyacın olacağını bilmiyorsun. Ama bir şey olacaksa, elinin altında olsun istiyorsun.']],
      ipucu: 'Bir not, bir saat. İkisi yan yana gelince bir şey anlatıyor.',
      oyun: { tur: 'ara', soru: 'Toplantıdan önce masanın çevresine bak.', gerek: 2, hak: 4, noktalar: [
        { yer: 'saksi', ad: 'Sarkıt lamba', t: 'Sarkıt lambanın abajuruna sıkışmış bir not buluyorsun, eylülden kalma, kendi yazın: “12 Eylül. Hakan’a sor: iptaller prime dahil mi?”' },
        { yer: 'cam_oda', ad: 'Mutfak tezgâhı', t: 'Mutfak tezgâhının yanındaki ekranda Boğaziçi odasının rezervasyonunu okuyorsun: “Hakan Akın, pazar 21.05.” Toplantıyı dün gece kurmuş.' },
        { yer: 'kolon', ad: 'Beton kolon', bos: true, t: 'Kolonda geçen yılbaşından kalma bir süs bandı. Bir yıldır herkes “sökeceğim” diyor, kimse sökmüyor.' },
        { yer: 'hali', ad: 'Fayans zemin', bos: true, t: 'Fayansta bir kahve lekesi var. Sarp’ın çarşamba günü döktüğü.' },
        { yer: 'pencere', ad: 'Koridorun ucu', bos: true, t: 'Koridorun ucundaki pencereden karşı plazanın otoparkı görünüyor. Bu kattan Boğaz hiç görünmedi.' }] },
      choices: [
        { t: 'Notu da rezervasyonu da gördün.', to: 'a3', sonuc: 'tamam', set: 'g1_masa_tam', adim: 'm1_iz.masa' },
        { t: 'Vakit doldu.', to: 'a3', set: 'g1_masa_yarim' }] },

    a3: { set: 'ofis', mood: 'gergin', on: ['hakan', 'burcu'], delil: 'fesih', sure: 8, soru: 'Ne diyorsun?', lines: [
      [N, 'Boğaziçi odası. Hakan Bey ayağa kalkıp senin elini iki eliyle sıkıyor; parfümü odayı doldurmuş.'],
      ['hakan', 'Otur {ad}, otur. Kahve ister misin? Kısa tutacağız, söz.'],
      ['burcu', 'Şirketimiz bir yeniden yapılanma sürecine girdi. Bu kapsamda pozisyonunuz kaldırılmıştır. Fesih bugün itibarıyla geçerlidir.'],
      [N, 'Burcu Hanım bunu elindeki kâğıttan okuyor. Kâğıdı önüne bırakırken peçete kutusunu da hafifçe sana doğru itiyor.'],
      ['hakan', 'Bak, bunun seninle bir ilgisi yok. Rakamlar, Hollanda, bilirsin. Biz bir aileyiz; bu da ailenin zor bir günü.'],
      [N, 'Duvardaki saat dokuz otuz ikiyi gösteriyor. Altı yıl dört ay, iki dakikada bitti.'],
      [N, 'Camın dışında Sarp masasından kalkıp mutfağa yürüyor. Bu tarafa bakmamak için başını özellikle öbür yana çevirmiş.']],
      ipucu: 'İlk cümlen, Hakan Bey’in seni nasıl hatırlayacağını belirler.',
      choices: [
        { t: '“Neden ben?”', to: 'a4', set: 'neden_ben' },
        { t: '“Eylülde size iptallerle ilgili bir mail atmıştım. Hatırlıyor musunuz?”', to: 'a4', set: 'mail_ima' },
        { t: 'Hiçbir şey deme.', to: 'a4', set: 'sakin', varsayilan: true }] },

    a4: { set: 'ofis', mood: 'gergin', on: ['hakan', 'burcu'], soru: 'Kalemi alıyor musun?', lines: [
      ['hakan', 'Bunun bir nedeni yok {ad}, kişisel değil. Yapı değişti, o kadar.', 'neden_ben'],
      [N, 'Hakan Bey’in gülümsemesi bir an donuyor. Akıllı saatine bakıyor, sonra Burcu Hanım’a.', 'mail_ima'],
      ['hakan', 'Açıkçası hatırlamıyorum. Günde iki yüz mail geliyor bana.', 'mail_ima'],
      [N, 'Sesin çıkmıyor. Burcu Hanım bu sessizliği bekliyormuş gibi bir sonraki kâğıda geçiyor.', 'sakin'],
      ['burcu', 'Kıdem tazminatınız, sekiz haftalık ihbar süreniz ve kullanmadığınız izinler ödenecek. Ayrıca iki brüt maaş ek ödemeyle bir ikale teklifimiz var.'],
      ['burcu', 'Teklif on dört gün geçerli. Bugün imzalarsanız süreç sizin için de kolaylaşır.'],
      [N, 'Önüne bir kalem bırakıyor: Netra logolu, mavi bir kalem.']],
      ipucu: 'Bugün hiçbir şey imzalamak zorunda değilsin. Ama ne istediğini ilk kez burada söylersin.',
      choices: [
        { t: 'Kalemi geri it. “Okuyacağım, sonra konuşuruz.”', to: 'a5', set: 'imza_yok' },
        { t: 'Yalnızca teslim aldığını imzala, ikaleyi değil.', to: 'a5', set: 'teslim_imza' },
        { t: '“İki maaş az. Üç olursa düşünürüm.”', to: 'a5', set: 'pazarlik' }] },

    a5: { set: 'ofis', on: ['hakan', 'burcu'], soru: 'Şifreyi veriyor musun?', lines: [
      ['hakan', 'Üç... Bakarız. Burcu Hanım not alsın.', 'pazarlik'],
      [N, 'Hakan Bey kalkacakken duraksıyor, sanki aklına yeni gelmiş gibi.'],
      ['hakan', 'Bir de şu pazartesi raporu var. Makronun şifresini Sarp’a bırakırsın, değil mi? Ekip mağdur olmasın.'],
      [N, 'Şifre Pamuk2019. Çocukken bir kedin vardı, adı Pamuk’tu. Kodun en altına da bir satır eklemiştin: “Bunu okuyan kişi bana bir çay borçlu.”'],
      [N, 'Altı yıldır o makroyu senden başka kimse açmadı. Hakan Bey kapının kolunu tutmuş, bekliyor.']],
      ipucu: 'Şifre küçük bir şey gibi görünüyor. Hakan Bey bunu unutmayacak.',
      choices: [
        { t: '“Pamuk2019. Ekibe selam söyleyin.”', to: 'a5b', set: 'makro_ver', guven: { sarp: +1 } },
        { t: '“O makroyu ben yazdım. Şifresi de bende kalsın.”', to: 'a5b', set: 'makro_sifre' }] },

    a5b: { set: 'ofis', on: ['burcu'], lines: [
      [N, '“Sen bilirsin,” diyor Hakan Bey kapıdan çıkarken. “Sarp çözer nasılsa.”', 'makro_sifre'],
      [N, 'Hakan Bey gidince oda birden büyüyor. Burcu Hanım bir kontrol listesi çıkarıp kalemle tek tek işaretlemeye başlıyor.'],
      ['burcu', 'Dizüstü bilgisayarınızı akşam altıda IT’den Tuna Bey teslim alacak. Yaka kartınız da aynı saatte kapanacak. Kişisel eşyalarınızı bugün toplamanız rica olunur.'],
      [N, 'Sesi hiç değişmiyor. Bunu bu sabah başka birine de okumuş olabilir; yarın başkasına da okuyacak.'],
      [N, 'Listenin en altında bir satır daha var: “Otopark kartı.” Senin otopark kartın yok; altı yıldır metrobüsle geliyorsun. Burcu Hanım o satırı da işaretliyor.'],
      ['burcu', 'Sorunuz var mı?'],
      [N, '“Hayır,” diyorsun. Sonra buna sen de şaşırıyorsun: altı yılın sonunda soracak tek bir sorun bile kalmamış.'],
      [N, 'Koridorda yürürken telefonun titriyor: “Burcu Tezel sizi Satış Operasyon grubundan çıkardı.” Grupta en son sen yazmıştın, cuma akşamı: “İyi hafta sonları ekip.”']],
      next: 'a6' },

    a6: { set: 'ofis', on: ['sarp', 'eda'], soru: 'Bunları yanına alıyor musun?', lines: [
      [N, 'Masana döndüğünde ekranında sarı bir not var, Burcu Hanım’ın el yazısıyla: “Erişiminiz 18.00’de kapanacaktır.”'],
      [N, 'Sarp başını ekrandan kaldırmıyor. Eda kahve makinesinin önünde; bardak çoktan dolmuş, o hâlâ düğmeye basıyor.'],
      [N, 'Gelen kutunda eylülden bir mail duruyor. 12 Eylül’de Hakan Bey’e sen yazmışsın: “Çeyrek sonu sözleşmelerinin çoğu iki hafta sonra iptal oluyor. Bunlar prime dahil mi?”'],
      [N, 'Cevabı aynı gece, saat onu on dört geçe gelmiş: “Yüz yüze konuşalım.” Yanında bir gülen yüz. O konuşma hiç olmadı.'],
      [N, 'Makronun içinde bir de İptaller sayfası var. Eylülün son haftası girilen kırk bir sözleşmenin otuz sekizi, ekimin ilk on gününde “müşteri vazgeçti” diye iptal edilmiş. Hepsi Hakan Bey’in ekibinden.'],
      [N, 'Saat on bir. Kartının kapanmasına yedi saat var.'],
      [N, 'Ekranın köşesinde bir hatırlatıcı beliriyor: “Haftalık satış toplantısı, 14.00.” Davetliler listesinde adın hâlâ duruyor.']],
      ipucu: 'Mail iz bırakır, fotoğraf bırakmaz. Boş el ise hiçbir şey kanıtlamaz.',
      choices: [
        { t: 'İkisini de kişisel mail adresine gönder.', to: 'g1eda', set: 'k1_dosya_mail', delil: ['soru_maili', 'iptal'], adim: 'm1_iz.mail',
          buyuk: 'Belgeleri aldın, ama Netra’nın sunucusunda bir iz bıraktın.' },
        { t: 'Ekranın fotoğrafını çek, hiçbir şey gönderme.', to: 'g1eda', set: 'k1_dosya_foto', delil: ['soru_maili', 'iptal'], adim: 'm1_iz.mail',
          buyuk: 'Telefonunda iki fotoğraf var ve bunu kimse bilmiyor.' },
        { t: 'Hiçbir şeye dokunma. Başını daha fazla belaya sokma.', to: 'g1eda', set: 'k1_dosya_yok',
          buyuk: 'Eli boş çıktın. Kimse seni bir şey almakla suçlayamaz, ama elinde bir şey de yok.' }] },

    g1eda: { set: 'ofis', lines: [
      [N, 'Öğleye doğru Eda yazıyor. Üç masa ötede oturuyor ama yanına gelmiyor; bugün herkes herkesi izliyor.']],
      ipucu: 'Eda her şeyi duyar. Ona ne kadar açılırsan o da o kadar açılır.',
      oyun: { tur: 'sohbet', kim: 'eda', soru: 'Eda özelden yazıyor.', akis: [
        ['eda', 'duydum. burcu söyledi di mi'],
        ['eda', 'bak kimseye deme ama liste bordrodan geçti. üç haftadır hazırmış'],
        ['eda', 'senin adın yoktu ilk başta. sonradan eklenmiş. en sona'],
        { secenek: [
          { t: 'Kim ekledi?', y: 1, cevap: [['eda', 'bilmiyorum. ama tahmin edersin'], ['eda', 'sarp bu sabah niye kravatlı sence']] },
          { t: 'Artık fark etmez.', y: 0, cevap: [['eda', 'eder. bana inan eder']] },
          { t: 'Niye şimdi söylüyorsun?', y: -1, cevap: [['eda', 'çünkü ben de şimdi öğrendim!'], ['eda', 'tamam haklısın. kusura bakma']] }] },
        ['eda', 'altıda kartın kapanıyor. çıkmadan mutfağa uğra, sarılacağım sana'],
        { secenek: [{ t: 'Uğrarım.', y: 1 }, { t: 'Bakarız.', y: 0 }] }] },
      choices: [
        { t: 'Eda yanında.', to: 'a6m', sonuc: 'iyi', set: 'eda_bilir', guven: { eda: +1 }, adim: 'm1_iz.eda' },
        { t: 'Eda bir şeyler seziyor.', to: 'a6m', set: 'eda_goz' }] },

    a6m: { set: 'ofis', on: ['eda'], lines: [
      [N, 'Saat beşe çeyrek var. Mutfakta Eda’dan başka kimse yok; kapıyı ayağıyla itip kapatıyor ve sana sarılıyor. Üstüne sinmiş vanilya kokusunu altı yıldır tanıyorsun.'],
      ['eda', 'Bir şey söyleyeceğim ama sesini çıkarma. Hakan geçen hafta Sarp’la iki kere öğle yemeğine çıktı. İki kere! Bugüne kadar Sarp’ı bir kere bile yemeğe götürmemişti.'],
      ['eda', 'Bir de Burcu’nun listesi var ya. Üç isim varmış, biri son anda değişmiş. Kimin yerine kim girdi, onu bilmiyorum.'],
      [N, 'Eda sesini iyice alçaltıyor, gözü kapının camında.'],
      ['eda', 'Sen bir şey yapacaksan bana söyle. Ben bordrodayım, her kâğıt önümden geçiyor.', 'eda_bilir'],
      ['eda', 'Sana bir şey olursa bana yaz, tamam mı? Kaybolma.', 'eda_goz'],
      [N, 'Koridordan topuk sesleri geliyor. Eda kupasını alıp hiçbir şey olmamış gibi çıkıyor; sen de mikrodalganın saatine bakıyormuş gibi yapıyorsun.'],
      [N, 'Mikrodalganın saati iki dakika ileri. Altı yıldır kimse düzeltmedi; herkes iki dakika çıkarıp okuyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kim değişti?', y: 1, cevap: 'Bulacağım, söz.' }, { t: '(dinle)', y: 0 }, { t: 'Boş ver Eda.', y: -1, cevap: 'Boş vermem!' }] }],
      next: 'a6s' },

    a6s: { set: 'ofis', on: ['sarp'], soru: 'Sarp’a ne diyorsun?', lines: [
      [N, 'Masanı topluyorsun. Kupalar, kalemler, altı yıllık yapışkan notlar karton kutuya giriyor; Bütçe en üste.'],
      [N, 'Sarp bütün gün tek kelime etmedi. Şimdi yanına gelip kutunun bir kenarından tutuyor.'],
      ['sarp', 'Ben istemedim bunu {ad}. Gerçekten. Bana dün gece söylediler, ne diyeceğimi bilemedim.'],
      ['sarp', 'Makroyu da bozmam, merak etme. Sen nasıl bıraktıysan öyle kalır.', 'makro_ver'],
      ['sarp', 'Şifreyi de bilmiyorum zaten. Pazartesi raporunu elle mi dökeceğiz, ne yapacağız, hiç bilmiyorum.', 'makro_sifre'],
      [N, 'Kulakları yine kızarmış. Elini kutudan çekmiyor.']],
      ipucu: 'Sarp’ı bugün nasıl bıraktığın, bir gün sana ne getireceğini değiştirir.',
      choices: [
        { t: '“Sana kızgın değilim. Bu senin kararın değildi.”', to: 'a7', set: 'sarp_yumusak', guven: { sarp: +1 } },
        { t: 'Kutuyu elinden çek. “Yeni sandalyen hayırlı olsun.”', to: 'a7', set: 'sarp_sert', guven: { sarp: -1 } }] },

    a7: { set: 'ofis', lines: [
      [N, 'Saat altıya on var. IT’den Tuna Bey elinde bir naylon poşetle geliyor, dizüstü bilgisayarını poşete koyup ağzını bantlıyor.'],
      [N, 'Tuna Bey bir de form uzatıyor: “Teslim alınan cihaz: 1 dizüstü, 1 şarj aleti, 1 fare.” Fareyi masanın altında, kutunun dibinde buluyorsun.'],
      [N, 'Kapağı kapatmadan önce ekrana bir saniye bakıyor. Gönderilmiş öğeler klasörü açık kalmış.', 'k1_dosya_mail'],
      [N, '“Ben bir şey görmedim,” diyor Tuna Bey, sesini alçaltarak. “Ama sistem her şeyi görür, onu bil.”', 'k1_dosya_mail'],
      [N, 'Telefonun cebinde duruyor. İçinde iki fotoğraf var ve Tuna Bey’in poşetinde onlardan hiçbir iz yok.', 'k1_dosya_foto'],
      [N, 'Tuna Bey poşeti koltuğunun altına alıyor. Altı yılın bütün dosyaları artık bir naylon poşette.', 'k1_dosya_yok'],
      [N, 'Kutunu kucaklıyorsun. Asansörün aynasında kendini görüyorsun: kordonun hâlâ boynunda, ama birazdan bir işe yaramayacak.']],
      route: [['gorev_m1_iz', 'g1bonus'], ['', 'a7b']] },

    g1bonus: { set: 'ofis', lines: [
      [N, 'Saat altıya beş var. Lobide, turnikelerin önünde Hatice Abla seni bekliyor; temizlik arabasını duvara yaslamış.'],
      [N, 'Altı yıldır her akşam “kolay gelsin” dediğin kadın, önlüğünün cebinden buruşuk bir kâğıt çıkarıyor. “Burcu Hanım’ın çöpündeydi,” diyor. “Adını görünce aldım. Ben bir şey bilmem.”'],
      [N, 'Kâğıtta alt alta üç isim yazılı. Birinin üstü çizilmiş, altına başka bir mürekkeple senin adın eklenmiş.'],
      [N, 'Kâğıdı katlayıp cüzdanına koyuyorsun. Hatice Abla arabasını itip asansöre biniyor, arkasına bakmıyor.']],
      next: 'a7b' },

    a7b: { set: 'sokak', mood: 'yagmur', soru: 'Ne yapıyorsun?', lines: [
      [N, 'Kartını turnikeye okutuyorsun ve ışık bu kez kırmızı yanıyor. Güvenlikteki çocuk sana bakmadan beyaz bir ziyaretçi kartı uzatıyor.'],
      [N, 'Kutuyu kucaklayıp dışarı çıkıyorsun. Maslak’ta yağmur başlamış; Büyükdere’de araçlar yerinden kıpırdamıyor.'],
      [N, 'Telefonun titriyor. Deniz arıyor.'],
      [N, 'Caddenin karşısında, eski beton plazanın altında küçük bir kafenin ışığı yanıyor. Tabelasında “Sıfırıncı Kat” yazıyor. Altı yıldır önünden geçiyorsun, bir kez bile girmedin.']],
      ipucu: 'Eve gitmek de kaçmak da bir cevap.',
      choices: [
        { t: 'Telefonu aç. “Geliyorum,” de.', to: 'a8ev', set: 'ara_deniz', guven: { deniz: +1 } },
        { t: 'Açma. Kafeye gir, biraz kuru kal.', to: 'a8kafe', set: 'kafe_ilk', guven: { yusuf: +1 } }] },

    a8kafe: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'İçerisi altı masalık. Duvardaki saat yedi dakika geri. Tezgâhın arkasında siyah önlüklü bir genç, kutundaki kaktüse bakıyor.'],
      ['yusuf', 'Hoş geldiniz hocam. Burada kahve mesai içindir, çay mesaiden sonra. Siz hangisindesiniz?'],
      [N, '“Sanırım artık hep mesaiden sonrayım,” diyorsun.'],
      ['yusuf', 'O zaman çay. Benden olsun.'],
      [N, 'Çayını önüne koyduktan sonra bir çay kaşığıyla kaktüse iki damla su veriyor. Kaktüsün adını bilmiyor; sormuyor da.'],
      ['yusuf', 'Ben Yusuf. Yağmur dinene kadar oturun. Sabah yedi buçukta açarız, akşam onda kapatırız.'],
      [N, 'Tezgâhın kenarında köşeleri kıvrılmış bir defter duruyor. Baktığını görünce Yusuf defteri kapatmıyor, tersine biraz daha açıyor.'],
      ['yusuf', 'Bu benim takım elbise defterim. Kovulduktan sonra da her sabah takım elbiseyle gelenler var, adlarını yazıyorum. Bu yıl yedi kişi oldu.'],
      ['yusuf', 'Siz yarın takım elbiseyle gelmezsiniz inşallah hocam.'],
      [N, 'Yağmur yirmi dakika sonra diniyor. Deniz’e “Yoldayım” yazıp metrobüse yürüyorsun.'],
      [N, 'Kafeden çıkmadan önce gözün tezgâhtaki deftere kaymıştı. Yedinci adın altında boş bir satır vardı; Yusuf onu da açık bırakmıştı.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Sağ ol.', y: 1, cevap: 'Ne demek hocam.' }, { t: '(gülümse)', y: 0 }, { t: 'Gerek yok.', y: -1, cevap: 'Israr ediyorum ama.' }] }],
      next: 'a9' },

    a8ev: { set: 'sokak', mood: 'yagmur', lines: [
      [N, 'Telefonu açıyorsun. Deniz’in sesi heyecandan titriyor; salonun avizesini anlatıyor, kristallerini sayıyor.'],
      ['deniz', 'Eve geliyor musun? Mercimek yaptım. Kutlama çorbası!'],
      [N, '“Geliyorum,” diyorsun. Kutuyu metrobüste kucağında taşıyorsun; yanındaki teyze kaktüse bakıp “Maşallah,” diyor.'],
      [N, 'Zincirlikuyu’da aktarma yaparken kimse kutuya bakmıyor. Pazartesi akşamı metrobüste karton kutuyla giden ilk kişi sen değilsin.']],
      next: 'a9' },

    a9: { set: 'ev', on: ['deniz'], soru: 'Deniz’e ne diyorsun?', lines: [
      [N, 'Hasanpaşa’daki evde mercimek kokusu var. Deniz telefonunda salonun fotoğraflarını açmış, avizeyi büyütüp sana uzatıyor.'],
      [N, 'Masada iki kâse, ortada limon dilimleri ve bir paket kıtır ekmek var. Deniz peçeteleri bile üçgen katlamış.'],
      ['deniz', 'On dört Haziran, cumartesi! Annem kırk bin koyacak, kalanını biz hallederiz. Kartının limiti yetti, değil mi?'],
      [N, 'Sonra kutuyu fark ediyor: kaktüsü, iki kupayı, kalem kutusunu.'],
      ['deniz', 'Bunlar niye burada? Masanı mı değiştirdiler?'],
      [N, 'Kaşığı elinde, cevabını bekliyor.']],
      ipucu: 'Bu gece söylemezsen yarın sabah takım elbise giymen gerekecek.',
      choices: [
        { t: '“Beni bugün işten çıkardılar.”', to: 'a9f', set: ['k1_deniz_soyle', 'deniz_bilir'], guven: { deniz: +1 },
          buyuk: 'Deniz her şeyi ilk günden biliyor.' },
        { t: '“Evet, masaları değiştirdiler. Boş ver, sen salonu anlat.”', to: 'a9f', set: 'k1_deniz_sakla',
          buyuk: 'Deniz’e yalan söyledin. Bu yalanı yarın da taşıyacaksın.' }] },

    a9f: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Deniz kaşığı bırakıyor. Bir süre hiçbir şey demiyor, sonra kalkıp yanına oturuyor.', 'k1_deniz_soyle'],
      ['deniz', 'Kapora kimin umurunda. Sen iyi misin? Önce onu söyle.', 'k1_deniz_soyle'],
      [N, 'Ona her şeyi anlatıyorsun: Boğaziçi odasını, peçete kutusunu, mavi kalemi. Çorba soğuyor, ikiniz de fark etmiyorsunuz.', 'k1_deniz_soyle'],
      ['deniz', 'Yarın sabah bir avukata bakarız. Ben de ofiste sorarım, bizim mimarın kardeşi iş hukukçusuymuş.', 'k1_deniz_soyle'],
      [N, 'Deniz gülüyor ve salonun fotoğraflarını birer birer gösteriyor. Sen de gülüyorsun ama lokma boğazından geçmiyor.', 'k1_deniz_sakla'],
      ['deniz', 'Yarın erken mi çıkıyorsun? Pazartesi raporu salıya mı kaldı yine?', 'k1_deniz_sakla'],
      [N, '“Evet, erken çıkacağım,” diyorsun. Bu ikinci yalan; ilki daha bir saat önceydi.', 'k1_deniz_sakla'],
      ['deniz', 'Perşembe öğlen Maslak’a geleyim mi? Salonun sözleşmesini getiririm, senin ofisin altında imzalarız.', 'k1_deniz_sakla']],
      next: 'a9d' },

    a9d: { set: 'ev', on: ['deniz'], soru: 'Kapora ne olacak?', lines: [
      ['deniz', 'Kaporaya gelince... Salonu arayıp iptal edebilirim. Yüzde yirmisini keserler ama gerisi döner.', 'k1_deniz_soyle'],
      ['deniz', 'Ama o avizeyi bir daha bulamayız. O yüzden sana soruyorum.', 'k1_deniz_soyle'],
      [N, 'Perşembe. Deniz perşembe öğlen Kristal Kule’nin önünde olacak; sen o binaya artık giremiyorsun.', 'k1_deniz_sakla'],
      [N, 'Deniz cevabını bekliyor. Mercimek tenceresi ocakta yavaşça soğuyor.']],
      ipucu: 'Bu gece verilen söz, haziranda hesap sorar.',
      choices: [
        { t: '“Salon kalsın. Haziran on dört, söz.”', to: 'a9e', set: 'salon_kalsin', guven: { deniz: +1 }, if: 'k1_deniz_soyle' },
        { t: '“Biraz bekleyelim. Önce ne olacağını görelim.”', to: 'a9e', set: 'salon_bekle', if: 'k1_deniz_soyle' },
        { t: '“Gel tabii. Perşembe öğlen.”', to: 'a9e', set: 'persembe_gel', if: 'k1_deniz_sakla' },
        { t: '“Perşembe toplantım var, başka gün yapalım.”', to: 'a9e', set: 'persembe_kac', guven: { deniz: -1 }, if: 'k1_deniz_sakla' }] },

    a9e: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Deniz sana sarılıp telefonuna salonun numarasını “Avizeli Salon” diye kaydediyor.', 'salon_kalsin'],
      [N, 'Deniz başını sallıyor ama telefonundaki avize fotoğrafını kapatmıyor.', 'salon_bekle'],
      [N, 'Deniz takvimine yazıyor: “Perşembe 12.30, Maslak.” Yanına bir kalp koyuyor.', 'persembe_gel'],
      [N, 'Deniz bir an duraksıyor. “Peki,” diyor. “Sen bilirsin.” Daha önce bu cümleyi sana hiç söylememişti.', 'persembe_kac'],
      [N, 'Saat sekizde telefonun çalıyor. Annen Bursa’dan arıyor, her akşam olduğu gibi tam sekizde.']],
      next: 'a9c' },

    a9c: { set: 'ev', on: ['deniz'], soru: 'Annene ne diyorsun?', lines: [
      ['anne', 'Kuzum, nasılsın? Bugün Selin’in terfisini kutladık, teyzen gruba pasta fotoğrafı attı. Sen gördün mü?'],
      ['anne', 'İşler nasıl? Yoruluyor musun? Sesin bir tuhaf geliyor.'],
      [N, 'Deniz yandan sana bakıyor. Annene söylemek, Bursa’daki bütün aileye söylemek demek; teyzen yarın sabaha herkese yetiştirir.']],
      ipucu: 'Annen bir şeyin ters gittiğini sesinden anlar. Ne kadarını duymak istediğini sen seçiyorsun.',
      choices: [
        { t: '“Biraz yorgunum anne. Pazartesi işte.”', to: 'a9b', set: 'anne_yorgun' },
        { t: '“Anne, yarın uzun konuşalım olur mu? Bugün çok uzun bir gündü.”', to: 'a9b', set: 'anne_yarin', guven: { anne: +1 } }] },

    a9b: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Annen “Peki kuzum,” diyor, sonra sesini alçaltıp ekliyor: “Ama yarın unutma.” Telefonu kapattığında Deniz elini omzuna koyuyor.', 'anne_yarin'],
      [N, 'Annen Selin’in yeni odasını, pencereden görünen manzarayı anlatıyor. Sen “Ne güzel,” diyorsun, üç kere.', 'anne_yorgun'],
      [N, 'Yatmadan önce alarmı altı kırk beşe kuruyorsun. Takım elbiseni dolabın kapağına asıyorsun.', 'k1_deniz_sakla'],
      [N, 'Gece yarısına doğru telefonuna bir LinkedIn bildirimi düşüyor. Sarp Yılmaz yeni bir pozisyona başlamış: Satış Operasyon Ekip Lideri.'],
      [N, 'İlk yorum Hakan Bey’den gelmiş: “Gurur duyuyoruz.” Yanına iki alkış koymuş.'],
      [N, 'Sarp’ın yeni unvanı, senin altı yıldır yaptığın işin adı.'],
      [N, 'Telefonu ters çevirip yastığın altına koyuyorsun. Deniz’in nefesi düzene giriyor; senin gözün tavandaki yağmur lekesinde.']],
      son: true, gelecek: 'Yarın sabah Sarp senin sandalyende oturacak. Kart ekstren de yolda.' }
  }
};
