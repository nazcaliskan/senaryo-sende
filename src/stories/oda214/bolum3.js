import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 3: "Kırk İki Gönderi"
// Çarşamba sabahı kantinde Ilgaz'la mercimek ("herkez" hatası; delil herkez), Barış ve Su. Akşam beşte kafede Sarp: öğrenci
// işlerinde yarı zamanlı çalışıyor, baharda Ekin'i bir dilekçe verirken gördü; söylemiyor. Yurt kapısında veda, Ilgaz karşı
// kaldırımda. Gece Ekin'in lacivert montunun cebinde fırın fişi (delil firin_fis). Cuma kayıt denetimi: Cengiz Bey ve Nurten
// Abla 214'te. Kütüphanede Su "Ekin'i bir yerde gördüm" der ve susar. Cumartesi sabahı Moda'ya çıkmak üzereyken Ekin'in babası
// Haydar Bey danışmada, elinde pasta kutusu.
//
// Mekânlar: kafe (kantin; akşam kafesi), apartman (C Blok girişi, danışma), oda (214), okul (kütüphane).
// YENİ KARAKTER: haydar (Haydar Bey, Ekin'in babası; yalnızca son düğümde).
// Önceki bölümlerden okunan bayraklar: ilgaz_sir, ilgaz_hack, ilgaz_sakladi, dm_ekran, dm_cevap, dm_sustu, sarp_bulusma,
//   laptop_birlikte, laptop_vermedi, sarp_flort, kafe_ilgaz, kafe_sarp, mudur_yalan, mudur_post, mudur_kismen, rapor_etme,
//   nurten_gecmis, nurten_cay, baba_yalan, baba_dogru, baba_sessiz, grup_arama, ekin_savundu, defter_gordu, gormezden, sir_paylasti.
// Bu bölümün bayrakları:
//   herkez_buldu / herkez_gec / herkez_sir        "herkez" karşılaştırması (herkez_buldu, herkez_sir: delil herkez)
//   baris_takildi / baris_izle / baris_savun      Barış kantinde
//   sarp_sir / sarp_bask / sarp_radyo             Sarp kafede
//   kapi_sarp / kapi_ilgaz / kapi_kimse           yurt kapısında
//   firin_aradi / firin_plan / firin_paylas       fırın fişi (düğüm delil: firin_fis)
//   defter_sakla / oda_oldugu_gibi / kutu         denetimden önce Ekin'in eşyaları
//   denetim_yalan / denetim_dogru / denetim_sure  denetimde (denetim_sure: nurten>=3)
//   su_davet / su_disari / su_sordu               kütüphanede Su
//   istek_tren / istek_ilgaz / istek_sarp         gece radyoya istek
//   grup_su / grup_baris / grup_soru              kantinde grubun ilk kavgası (Gülay Hoca'nın fotoğrafı, 19:40)

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR: g3soguk soğuk açılış (kırk iki çıktı) -> c0 · c3 süreli karar (varsayılan: içeri gir)
//   c4b -> g3nurten sabah danışmadan çıkan Nurten Abla (uzun konuşma) -> g3ara denetimden önce 214 (ara; oda plakası) -> c5
export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Ekin gitti; Profesör’ün saksısına “haftada bir bardak” yazan bir not bıraktı.'],
    ['Ekin’in odasında bir otobüs kartı buldun: Moda iskelesi, 04:31.', 'gorev_o2_not_oda'],
    ['Müdür Cengiz Bey’e Ekin’in hiçbir şey söylemediğini söyledin.', 'mudur_yalan'],
    ['Ekin’in babasına kendin olarak yazdın.', 'baba_dogru'],
    ['Ekin’in babasına Ekin gibi yazdın: “İyiyim baba.”', 'baba_yalan'],
    ['Fısıltı Kutusu’ndan bir DM geldi.']],
  gorevler: [
    { id: 'o3_iz', ad: 'Kırk iki gönderi', alt: 'Fısıltı Kutusu’nun kırk iki gönderisi masada. Ekin’in izi Moda’da bir fırına çıkıyor. Cuma sabahı kayıt denetimi var.',
      adimlar: [{ id: 'barisi', ad: 'Barış’ı yalnız bırakma' }, { id: 'firin', ad: 'Fırını ara' }, { id: 'oda', ad: 'Denetimden önce 214’ü hazırla' },
        { id: 'denetim', ad: 'Ekin’e süre iste' }], gerek: 3,
      odul: { guven: { ekin: +1 }, not: 'Ekin sana daha çok güveniyor · ipucu: arşivdeki sabah hikâyelerinin saatine bak.' } }],
  nodes: {
    g3soguk: { set: 'kafe', soguk: true, lines: [
      [N, 'Kantinde bir masa. Masanın üstünde kırk iki çıktı, saat sırasıyla dizilmiş.'],
      [N, 'Hepsi gece. Hepsi bir hesaptan. Hepsinin altında aynı imza: Fısıltı Kutusu.'],
      [N, 'Bir tanesinin kenarında kırmızı kalemle bir daire. 03:17.'],
      [N, 'Masanın başında Ilgaz, gözleri kıpkırmızı. Bütün gece yazıcıyla uğraşmış.']],
      next: 'c0' },

    // Uzun, karşılıklı konuşma: denetim sabahı Nurten Abla.
    g3nurten: { set: 'oda', on: ['nurten'], tepki: [
      { satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme kızım, oğlum, her neysen. Ciddiyim.' }, { t: '(başını salla)', y: 0 }, { t: 'Yalan mı söyleyeyim?', y: -1, ifade: 'kizgin', cevap: 'Yalan değil, düzen. Ben otuz yıldır düzen tutuyorum.' }] },
      { satir: 9, secenekler: [{ t: 'Sağ ol abla.', y: 1, cevap: 'Teşekkürü sonra edersin. Önce yatak.' }, { t: '(sus)', y: 0 }, { t: 'Seni ilgilendirmez.', y: -1, cevap: 'Beni ilgilendirir. Bu blokta her şey beni ilgilendirir.' }] }],
      lines: [
      [N, 'Cuma sabahı yedi buçuk. Kapı tıklanıyor. Nurten Abla, elinde bir termos, termosun kapağında iki bardak.'],
      ['nurten', 'Açtın mı gözünü? Aç. Denetim dokuzda. Cengiz Bey kapı kapı geziyor.'],
      [N, '“Denetim mi? Ne denetimi?” diyorsun.'],
      ['nurten', 'Kayıt denetimi. Yatağı boş olanın adı yazılır. Ekin’in yatağı boş. Dağıt şunu biraz.'],
      [N, 'Nurten Abla bardağa çay döküp uzatıyor. Kendisi içmiyor, Ekin’in boş yatağına bakıyor.'],
      ['nurten', 'Otuz yıldır bu danışmadayım. Gece çıkanı da bilirim, sabah döneni de. Yazarım, söylemem.'],
      [N, '“Ekin’i de yazdın mı?” diyorsun.'],
      ['nurten', 'Yazdım. Her gece yarısı çıktı, altıyı yirmi geçe döndü. Elinde simit. Bana da bir tane bırakırdı.'],
      [N, 'Nurten Abla bunu söylerken sesi yumuşuyor. Termosun kapağını kapatıyor, açıyor, yine kapatıyor.'],
      ['nurten', 'Ben o defteri müdüre vermem. Ama denetimde yatağın boş görünmesin. Gerisini sen bil.'],
      [N, 'Çayın içinde bir dilim limon var. Nurten Abla limonu kimseye sormadan koyar.'],
      ['nurten', 'Yarım saat. Yatak, dolap, bir de o yasak ısıtıcının izi. Ben görmedim, sen de görmedin.']],
      next: 'g3ara' },

    // Mini oyun (ara): denetimden önce 214.
    g3ara: { set: 'oda', lines: [
      [N, 'Nurten Abla gidiyor. Denetime yarım saat var. 214’ün iki tarafı birbirine benzemeli: biri yaşıyormuş gibi.']],
      ipucu: 'Denetimci önce yatağa, sonra masaya, en son yasaklara bakar. Sen de öyle bak.',
      oyun: { tur: 'ara', soru: 'Denetimden önce 214’te neyi düzeltmelisin?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'cezve', ad: 'Bakır cezve', t: 'Cezvenin dibinde yasak ısıtıcının yanık izi. Bir peçeteyle siliyorsun. İz gitmiyor ama küçülüyor.' },
          { yer: 'perde', ad: 'Mor perde', t: 'Perdeyi Ekin’in tarafında açık, senin tarafında yarı kapalı yapıyorsun. İki kişi yaşıyor gibi.' },
          { yer: 'sehpa', ad: 'Sehpa', t: 'Sehpaya Ekin’in organik kimya kitabını açık koyuyorsun, hep aynı sayfasından. Kenardaki bacası tüten bina çizimi de görünsün.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Camdan aşağıda Cengiz Bey’in dosyası görünüyor. Dosya ağır. İçinde kaç boş yatak var?' },
          { yer: 'pervaz', ad: 'Pencere pervazı', bos: true, t: 'Profesör pervazda. Haftada bir bardak. Bu hafta suladın. Kaktüs denetimden geçer.' },
          { yer: 'hali', ad: 'Yuvarlak halı', bos: true, t: 'Halıda Ekin’in tek çorabı hâlâ duruyor. Yerinde bırakıyorsun. Bir çorap da bir delil.' }],
        sonucMetni: { tamam: 'Yanık izi küçük, perde açık, kitap masada. 214 iki kişilik bir oda gibi duruyor.', eksik: 'Koridorda Cengiz Bey’in sesi. Oda olduğu gibi kalıyor.' } },
      choices: [
        { t: '214’ü denetime hazırladın.', to: 'c5', sonuc: 'tamam', adim: 'o3_iz.oda' },
        { t: 'Odayı biraz topladın.', to: 'c5' }] },
    c0: { set: 'kafe', bolum: 'Bölüm 3 · Kırk İki Gönderi', on: ['ilgaz'], lines: [
      [N, 'Sabahın köründe Ilgaz kantinde, elinde yazıcıdan yeni çıkmış bir deste kâğıt. Sıcak. Belli ki bütün gece uyumamış.'],
      [N, 'Önünde iki kâse mercimek, ekmek sepetinin kıtır kenarları senin tarafa dönük. Klasik Ilgaz.'],
      ['ilgaz', 'Otur. Ye. Önce ye. Sonra göstereceğim. Annen beni arar.'],
      [N, 'Çorbana limon sıkarken Ilgaz kâğıtları tek tek çeviriyor. Hepsi Fısıltı Kutusu’nun gönderileri. Siyah zemin ve beyaz harfler yazıcıda griye dönmüş.'],
      [N, 'Dün gece mısırın son tanesini yerken ona her şeyi anlatmıştın. Notu, pastayı, doktor kelimesini. Ilgaz eve gidip uyumamış, bütün gece bunları basmış.', 'ilgaz_sir'],
      [N, 'Dün gece ona hesabı bulabilir misin diye sormuştun, “Düşüneyim” demişti. Bu kâğıtlar hacker işi değil, düz sabır. Hepsi herkesin görebildiği gönderiler.', 'ilgaz_hack'],
      [N, 'Dün gece ona hiçbir şey anlatmamıştın. Ama Ilgaz grubu da yorumları da okumuş, uyuyamadığını anlamış ve sormadan bunları basmış.', 'ilgaz_sakladi'],
      ['ilgaz', 'Kırk iki gönderi. Oryantasyondan beri. Saatlerine baktım. Hepsi 03:17. Hepsi. Bir tanesi bile 03:16 değil. 03:18 değil. Bu bir alışkanlık. Biri her gece alarm kuruyor.'],
      [N, 'Kâğıtları masaya yayıyor. Bazılarının üstüne kırmızı kalemle daireler çizmiş ve dairelerin içinde hep aynı kelime var.'],
      [N, '“Herkez bir şey saklıyor.” “Herkez biliyor mu?” “Hocanın gömleğini herkez gördü.” Kırk iki gönderinin on dokuzunda bu kelime var ve bir kere bile doğru yazılmamış. Dil Kurumu ayrıca şikâyet etmeli.'],
      ['ilgaz', 'Hesabı yöneten kişi “herkes” yazamıyor. Ya da yazmak istemiyor. Ya bilerek yapıyor, iz bırakmak için, ya da bu onun eli. Klavyedeki eli.'],
      [N, 'Kendi telefonunda ekran görüntülerini saatleriyle kaydettiğin 03:17 klasörü var. Telefonunu Ilgaz’ın kâğıtlarının yanına koyuyorsun: iki liste, aynı saat, aynı hata.', 'dm_ekran'],
      [N, 'Ilgaz kaşığını çorbaya daldırıp bırakıyor. Kaşık kâsenin ortasında bayrak direği gibi dikiliyor.'],
      ['ilgaz', 'Bir şey diyeceğim, gülme. Barış da böyle yazıyor. Grubu açsana.'],
      [N, 'Ilgaz bir gönderinin altına not düşmüş: “İki kere atılmış. Önce silinmiş, sonra yine atılmış. İkincisinde de herkez.” Yani kaza değil. Ya da düzeltmeyi bilmeyen biri aynı hatayı iki kere yapmış.'],
      [N, 'Paspaslı bir temizlik görevlisi siyah kareleri tanıyor. “Bunlar yine mi? Benim kızı da yazdılar. Lise yıllığından fotoğraf koymuşlar.” Söylene söylene geçiyor.'],
      [N, 'Telefonunda İktisat’ın Kayıp Çocukları grubunu açıp yukarı kaydırıyorsun. Barış’ın mesajları. Pilav fotoğrafları, patates fotoğrafları, bir kedi videosu ve araya serpiştirilmiş cümleler.'],
      [N, '“Herkez uyudu mu?” “Herkeze pilav var.” Oryantasyon gününden bir tane: “Annem herkezi takip ediyor.” Hemen altında Su’nun cevabı: “Herkesi.”'],
      [N, 'Ilgaz çorbasından çok sıcak bir kaşık alıyor ve bu sefer yüzünü buruşturmuyor. Kaşığı sessizce bırakıyor.'],
      [N, 'Ilgaz telefonunu masaya koyuyor. Notları, saatler, kelimeler, en altta ayrı bir satır: “B. gece 03:00 kalkıyor. 03:30 yatıyor. Klavye sesi.” Göstermek istediğinden emin değil, ekranı kapatıyor.'],
      ['ilgaz', 'Barış benim oda arkadaşım. Benim laptopumu kullanıyor. Gece üçte uyanık. Herkez yazıyor. Ama bu Türkiye’de yarım milyon insanın yazdığı bir hata. Annem de herkez yazar. Benim annem Fısıltı Kutusu değil.'],
      [N, 'Kendi şakasına gülmüyor ve sesi alçak. Bir arkadaşını korumaya çalışan biriyle bir şeyden emin olmak isteyen biri arasında bir yerde duruyor.'],
      [N, 'Kantinin kapısı açılıyor ve camın ardında sarı bir bere beliriyor: Barış, yanında Su. Barış kollarını iki yana açarak bir şey anlatıyor, Su gülüyor ve ikisi doğruca sizin masanıza geliyor.'],
      [N, 'Ilgaz kâğıtları toparlamaya çalışıyor ama kâğıt çok, el az. Senin ellerin de onunkilerle aynı anda kâğıtlara gidiyor ve Barış masaya varmak üzere. Ne yapacaksın?']],
      ipucu: 'Bir kelime, bir saat, bir arkadaş. Bunu bir ipucu olarak saklamak, şakaya vurmak ya da sadece ikiniz arasında tutmak. Hepsi gruptaki yerini değiştirir.',
      choices: [
        { t: 'Kâğıtların fotoğrafını çek, grubun ekran görüntüsüyle yan yana kaydet. Sonra kâğıtları çantana at.', to: 'c1', set: 'herkez_buldu', delil: 'herkez', toast: 'Defterine yeni bir şey eklendi.' },
        { t: 'Kâğıtları buruştur, gül: “Herkez yazan herkesi tutuklayacak değiliz.”', to: 'c1', set: 'herkez_gec', guven: { baris: +1, ilgaz: -1 } },
        { t: 'Ilgaz’ın elini kâğıtların üstünde tut: “Bu ikimizin arasında. Şimdilik.”', to: 'c1', set: 'herkez_sir', delil: 'herkez', guven: { ilgaz: +1 } }] },

    c1: { set: 'kafe', on: ['ilgaz', 'baris', 'su'], lines: [
      [N, 'Telefonunla iki kare çekip kâğıtları çantana tıkıyorsun. Ilgaz başını hafifçe sallıyor ve çantanın fermuarı tam Barış masaya vardığı anda kapanıyor.', 'herkez_buldu'],
      [N, 'Kâğıtları buruşturup çorba kâsesinin yanına atıyorsun. Ilgaz bir an sana bakıyor, sonra kâğıtları sessizce kendi çantasına sokuyor. Kaşığını yeniden eline aldığında çorbası soğumuş.', 'herkez_gec'],
      [N, 'Elin, kâğıtların üstünde Ilgaz’ın elinin üstünde duruyor ve Ilgaz çekmiyor. Barış masaya vardığında ikiniz de aynı anda elinizi çekiyorsunuz ki bu da her şeyi çok daha dikkat çekici yapıyor.', 'herkez_sir'],
      ['baris', 'Vay. Kahvaltıda el ele. Ben bir şey bölmedim değil mi? Böldüm. Pardon. Ama mercimek var, mercimeği bölmek ayıp değil.'],
      [N, 'Barış bir sandalyeyi ters çevirip oturuyor, sormadan Ilgaz’ın çorbasından bir kaşık alıyor. Su yanına oturuyor, elinde kasımda buzlu kahve. Estetik mevsim tanımaz.'],
      ['su', 'Gördünüz mü? Fısıltı Kutusu bu gece Gülay Hoca’yı yazmış. Boşanıyormuş. Kocası onu bir asistanla aldatmış. Bu gerçekten çok kritik, sınav notlarımızı etkiler.'],
      [N, 'Su telefonunu masanın ortasına koyuyor. Gönderi 03:17’de atılmış: “İktisat’ın demir hanımı evde de arz fazlası. Kocası talebini başka yere kaydırmış. Herkez biliyor, bir tek o bilmiyor sanıyor.”'],
      [N, 'Dün merdivenlerde Gülay Hoca’nın kaktüs hakkında söyledikleri geliyor aklına. Ankara’daki oda arkadaşı, kurumuş çiçekler. Gönderiyi okurken midene soğuk bir şey iniyor.'],
      [N, 'Barış gönderiye bakıp gülüyor, sonra gülmeyi kesiyor. Cebinden telefonunu çıkarıp sarı kılıfını parmağıyla çeviriyor, çeviriyor, sonra çevirmeyi bırakıyor.'],
      ['baris', 'Ya bu biraz fazla. Hocayı yazmak. Komik ama fazla. Kim bilir ya, kadının çocuğu falan vardır. Herkez...'],
      [N, 'Ve duruyor, çünkü kelime ağzından çıkmış. Ilgaz kaşığını bırakıyor. Su telefonunda bir şey yazdığı için fark etmiyor, Barış boğazını temizliyor.'],
      ['baris', 'Herkes. Herkes bilir yani. Ben Su’dan öğrendim, doğru yazıyorum artık. Bakın, gelişiyorum.'],
      [N, 'Kendine tek başına bir alkış tutuyor. Su başını kaldırmadan “Aferin” diyor. Ilgaz alkışlamıyor.'],
      [N, 'Ekin’i bulmak için bir grup kurmuştunuz, Ekin’i Bul. Barış o gruba bir dedektif şapkası resmi atmış, sonra tek bir şey yazmamıştı.', 'grup_arama'],
      [N, 'Koridorda Ekin’i savunduğunda Su’nun yüzündeki o ifadeyi hatırlıyorsun. Bugün Su sana eskisinden biraz daha kibar, biraz daha dikkatli.', 'ekin_savundu'],
      [N, 'Fısıltı Kutusu’nun mesajına “Asıl kimi saklıyorsunuz, onu yazın” diye cevap vermiştin. Barış çorbasını içerken telefonunu bir kez açıp kapatıyor. Cevabını görmüş olabilir mi? Herkes görmüş olabilir.', 'dm_cevap'],
      [N, 'Barış sana dönüyor. Gözleri her zamanki gibi gülüyor ama altlarında kocaman mor halkalar var, gece üçün halkaları.'],
      [N, 'Su telefonunda bir şey yazıyor, gülümseyerek siliyor, yeniden yazıyor. Barış başını uzatınca ekranı göğsüne bastırıp “Özel” diyor. Barış “Herkezin özeli var” diyor ve bu sefer düzeltmiyor.'],
      ['baris', 'Sen iyi misin? Hesap seni de yazdı. Yatağı kapmış falan. Çok saçma. Ben yorum yazdım, “Bu kişi benim arkadaşım, yatağı kapmaz, yatağı paylaşır bile” diye. Kırk beğeni aldı.'],
      [N, 'Gerçekten iyilik diye söylüyor, yorumu gösteriyor. Hesabın adı “pilavustası,” profil fotoğrafı bir tencere. Kimlik gizlemede pek yetenekli sayılmaz.'],
      [N, 'Ilgaz masanın altında ayağıyla senin ayağına bir kez dokunuyor. Barış hiçbir şey fark etmeden çorbasını bitiriyor. Ne yapacaksın?']],
      ipucu: 'Barış senin arkadaşın. Ona şüpheyle bakmak da, onu korumak da, sessizce izlemek de. Bir arkadaşlığı başka bir şeye dönüştürür.',
      choices: [
        { t: 'Gülerek takıl: “Barış, sen gece üçte ne yapıyorsun tam olarak? Fısıltı mı?”', to: 'c2', set: 'baris_takildi', guven: { baris: -1 } },
        { t: 'Hiçbir şey söyleme. Barış’ın telefonunu ve ellerini izle.', to: 'c2', set: 'baris_izle' },
        { t: 'Barış’a teşekkür et: “Yorumun için sağ ol. Gerçekten.”', to: 'c2', set: 'baris_savun', adim: 'o3_iz.barisi', guven: { baris: +1 } }] },

    c2: { set: 'kafe', mood: 'gece', on: ['sarp'], lines: [
      [N, 'Barış bir saniye donuyor, sonra kocaman bir kahkaha: “Evet. Ben Fısıltı’yım. Bir de Gülay Hoca’nın kocasıyım. Gizli kimlik.” Su gülüyor, Ilgaz gülmüyor. Barış “dersim var” deyip kalkıyor. Dersi yok.', 'baris_takildi'],
      [N, 'Barış telefonu masada durmadan çeviriyor. Sarı kılıfın bir köşesi kırık. Ekranı her açtığında bir uygulamaya girip hemen çıkıyor. Hangisi, göremiyorsun.', 'baris_izle'],
      [N, 'Barış bir an şaşırıyor, sonra kulakları kızarıyor. “Ya ne demek. Biz grubuz” diyor ve ekmeğin son parçasını sana uzatıyor. Ilgaz önce ekmeğe, sonra Barış’a, sonra çorbasına bakıyor.', 'baris_savun'],
      [N, 'Akşam beş, kampüsün dışındaki küçük kafe. Pencere önünde Sarp, ceketi sandalyede, önünde iki fincan. Biri senin.'],
      [N, 'Seni görünce kalkıyor, kaşık tabağa çarpıp çın diyor. Biri onu tanıyıp telefonuna uzanıyor. Sarp oturup sırtını pencereye dönüyor.'],
      ['sarp', 'Kahve borcunu ödedim. Bak. Fincanın sende. Artık bana borçlu değilsin. Ben sana borçluyum. Bir hikâye.'],
      [N, 'Oryantasyonda sana “kahve borcu” diye numarasını vermişti ve o kâğıt hâlâ cüzdanında. Sarp bunu biliyormuş gibi gülümsüyor.', 'sarp_flort'],
      [N, 'Dün yurt kapısında kahve borcu diye ona Ekin’i anlattırmıştın. Şimdi borcu o ödüyor.', 'sarp_bulusma'],
      [N, 'Kahvenin üstüne süt köpüğüyle bir şekil çizilmiş, ama kalp değil, kaktüs. Ya garson Sarp’ı tanıyor ya da Sarp garsona bir şey fısıldamış. İki ihtimal de ayrı ayrı tatlı.'],
      ['sarp', 'Öğrenci işlerinde çalışıyorum. Yarı zamanlı. Haftada üç gün. Kimse bilmiyor. Radyonun sesi bir de kayıt bankosunun arkasında dekont damgalıyor. Pek havalı değil, biliyorum.'],
      [N, 'Fincanını iki eliyle tutuyor. Kemirilmiş tırnaklarının etrafı kızarmış.'],
      ['sarp', 'Geçen bahar. Nisan sonu. Ekin bankoya geldi. Bir dilekçe verdi. Ben aldım. Ekin beni görünce dondu. Ben de dondum. İkimiz de hiçbir şey söylemedik. Dilekçeyi sisteme girdim. Ekin gitti.'],
      [N, 'Nurten Abla’nın sözleri geliyor aklına: geçen nisan, bir hafta yok, annesi hastaymış.', 'nurten_gecmis'],
      [N, 'Laptopu birlikte açtığınızda gözünün “Yıldız” adlı dosyaya takıldığını görmüştün. Şimdi yüzünde o anki bakışın aynısı var.', 'laptop_birlikte'],
      ['sarp', 'Ne dilekçesi olduğunu söyleyemem. Söylersem işimi kaybederim. Daha kötüsü, Ekin’in söylemesi gereken bir şeyi ben söylemiş olurum. Ama şunu söyleyebilirim. Fısıltı Kutusu’nun yazdığı şey... tam olarak yalan değil.'],
      [N, 'Bunu söyledikten sonra pencereye dönüp camdaki kendi yansımasına bakıyor. Yansımanın arkasında ıslak bir sokak, yürüyen insanlar ve bir simit arabası var.'],
      [N, 'Garson sipariş etmediğiniz bir dilim keki masaya bırakıp “Ev hediyesi” diyor ve giderken Sarp’ın omzuna hafifçe dokunuyor. Burada herkes onu tanıyor ve herkes onu biraz korumak istiyor gibi.'],
      [N, 'Kekin üstünde yanmayan tek bir mum var. Sarp mumu çekip tabağın kenarına koyuyor: “Geçen hafta doğum günümdü. Garson unutmamış. Ben unuttum.” Sonra konuyu, hiç söylememiş gibi, hemen değiştiriyor.'],
      ['sarp', 'Benim de bir sırrım var. Ekin biliyor. Bu yüzden bu kadar korkuyorum belki. Ekin’in sırrı çıktı. Sıradaki benimki olabilir.'],
      [N, 'Fincanını masaya bırakıyor, kahvesine hiç dokunmamış. Köpükteki kaktüs yavaş yavaş dağılıp kenarlara doğru eriyor.'],
      ['sarp', 'İstatistik. Dördüncü kez alıyorum. Bu dönem geçemezsem mezun olamam. Mezun olamazsam şubatta başlayacağım iş gider. Bütün kampüs beni radyodan tanıyor. Kimse beni bir istatistik sınavında ağlarken görmedi. Ekin gördü.'],
      [N, 'Sesini gece programındaki gibi alçaltıyor, ama bu sefer ortada bir mikrofon yok. Yalnızca sen varsın.'],
      [N, 'Dışarıda simitçi camını siliyor. Sarp ona bakıyor: “Ekin hep simit getirirdi. Sabah radyodan çıkarken kapıda bir simit bulurdum. Kim bırakıyor, hiç sormadım.”'],
      [N, 'Kafedeki çocuk hâlâ telefonuyla onu izliyor. Sarp bunu biliyor ve yine de konuşuyor. Ne yapacaksın?']],
      ipucu: 'Sarp sana kendi sırrını verdi. Bir karşılık bekliyor ama ne olduğunu söylemiyor. Ona yaklaşmak da, onu zorlamak da bir şey açar.',
      choices: [
        { t: '“Bu kafede söylenen bu kafede kalır. Ekin’inki de, seninki de.”', to: 'c3', set: 'sarp_sir', guven: { sarp: +1 } },
        { t: '“Dilekçeyi söylemezsen Ekin’i bulamam. Ekin’den çok işini mi düşünüyorsun?”', to: 'c3', set: 'sarp_bask', guven: { sarp: -1 } },
        { t: 'Kahvesindeki kaktüsü kaşıkla düzelt: “İstatistik çalışacağız. Radyoda. Gece yarısından sonra.”', to: 'c3', set: 'sarp_radyo', guven: { sarp: +1 }, toast: 'Sarp ilk kez gerçekten güldü.' }] },

    c3: { set: 'apartman', mood: 'gece', on: ['sarp', 'ilgaz?kapi_ilgaz'], lines: [
      [N, 'Sarp uzun uzun sana bakıp başını sallıyor. “Biliyor musun, bunu bana bu kampüste söyleyen ilk kişi sensin” diyor. Fincanını alıp ilk kez bir yudum içiyor. Kahve soğumuş, ama yüzünü buruşturmuyor.', 'sarp_sir'],
      [N, 'Sarp’ın yüzü bir radyo düğmesi gibi kapanıyor. “Haklısın belki. Ama benim işim de bir insanın işi.” Hesabı ödüyor. Kibar ve soğuk: “Seni yurda bırakayım yine de.”', 'sarp_bask'],
      [N, 'Sarp önce kaşığa sonra sana bakıyor ve kahkahayı basıyor. Telefonlu çocuk telefonu indiriyor, bu gülüş fotoğrafa sığmaz. “Gece yarısından sonra. Radyoda. Sen, ben ve standart sapma.”', 'sarp_radyo'],
      [N, 'Yurda yürüyorsunuz. Öğleden sonra yağmur yağmış, sokaklar ıslak. Sarp kaldırımın dış tarafından yürüyor ve geçen bir araba su sıçratınca ıslanan onun paçası oluyor, seninki değil.'],
      [N, 'Yürürken konuşmuyorsunuz ama sessizlik rahatsız edici değil. Bir şarkının iki kıtası arasındaki boşluk gibi.'],
      [N, 'Sarp ceketinin cebinden kulaklığını çıkarıp tellerden birini sana uzatıyor. Telefonunda Gece Yarısı Treni çalıyor. Piyano, tren sesi, uzaktan bir ses.'],
      ['sarp', 'Ekin bunu neden isterdi biliyor musun? Ben de bilmiyorum. Bir kere sordum. “Gece yarısı bir tren kalkıyor ve herkes içinde uyuyor” dedi. “Sadece makinist uyanık.” Ne demek istediğini anlamadım.'],
      [N, 'C Blok’un önüne vardığınızda kapının ışığı yanıyor, camın arkasında Nurten Abla oturuyor. Saat on biri kırk geçiyor, yirmi dakikan var.'],
      [N, 'Sarp kulaklığı geri alıp telini yavaşça parmağına sarıyor ve bir şey söylemek için ağzını açıyor.'],
      [N, 'Ve tam o an karşı kaldırımda, sokak lambasının altında elinde bir poşetle birini görüyorsun. Poşetin içinde buharı tüten iki kapaklı bardak var. Ilgaz seni bekliyormuş, belki yarım saattir.'],
      [N, 'Ilgaz da seni, sonra Sarp’ı görüyor ve poşeti tutan eli biraz aşağı iniyor. Yüzünde hiçbir şey yok, ki hiçbir şey olmaması da bir şey.'],
      [N, 'Kafede kekin son çatalını paylaştığınız akşamdan beri Ilgaz her gece mesaj atıyor. Bu gece atmamış, gelmiş.', 'kafe_ilgaz'],
      [N, 'O kafede Ilgaz’ın gözü önünde Sarp’ın bardağını almıştın ve Ilgaz o gece sana çok resmî bir iyi geceler demişti. Şimdi o iyi gecelerin yüzü karşı kaldırımda duruyor.', 'kafe_sarp'],
      [N, 'Yurdun önündeki banktaki kedi tam ikisinin ortasında oturmuş, kuyruğunu bir Sarp’a, bir Ilgaz’a doğru sallıyor. Kararsız bir kedi, ya da çok adil bir hakem.'],
      [N, 'Sarp Ilgaz’ı fark edip başıyla hafif bir selam veriyor, Ilgaz da başını eğiyor, o kadar. İki kişi birbirini tanımadan selamlaşıyor ve ikisi de karşısındakinin kim olduğunu gayet iyi biliyor.'],
      ['sarp', 'Bekleyenin varmış. İyi geceler, iki yüz on dört. Gece yarısı radyoyu aç. Bu gece istek kabul ediyorum.'],
      [N, 'Sarp yarım adım yaklaşıyor. Sarılmayla vedalaşma arası bir mesafe. Karşı kaldırımda Ilgaz’ın poşeti hışırdıyor. Camın arkasında Nurten Abla bulmacayı bırakmış, maçı izliyor. Ne yapacaksın?']],
      sure: 8,
      ipucu: 'İki kişi, bir kapı. Kimin yanına döneceğin bu gece fark edilecek. Yarın da konuşulacak.',
      choices: [
        { t: 'Sarp’ın yarım adımını tamamla, kısa bir sarılma: “İyi geceler, radyo.”', to: 'c4', set: 'kapi_sarp', guven: { sarp: +1, ilgaz: -1 } },
        { t: 'Sarp’a el salla, karşıya geç, Ilgaz’ın poşetindeki bardaklardan birini al.', to: 'c4', set: 'kapi_ilgaz', guven: { ilgaz: +1, sarp: -1 } },
        { t: 'İkisine de iyi geceler de ve hiçbirine bakmadan içeri gir.', to: 'c4', set: 'kapi_kimse', varsayilan: true, guven: { nurten: +1 } }] },

    c4: { set: 'oda', mood: 'gece', on: [], delil: 'firin_fis', lines: [
      [N, 'Sarp’a kısaca sarılıyorsun. Ceketi soğuk, yağmur kokuyor. Bir saniye elini sırtına koyuyor. Geri çekildiğinde karşı kaldırım boş. Kenarda iki salepli bir poşet kalmış. Biri hâlâ sıcak.', 'kapi_sarp'],
      [N, 'Karşıya geçiyorsun. Ilgaz bol tarçınlı bir salep uzatıyor: “Mercimekten sonra salep. Annenin protokolü.” Sarp tek kelime etmeden gidiyor. Ilgaz arkasından bakmıyor, sana bakıyor.', 'kapi_ilgaz'],
      [N, 'İçeri giriyorsun, turnike bip. Arkana bakmıyorsun. Nurten Abla bir şey demeden başını sallıyor. Merdivende telefonun iki kere titriyor. İki mesaj. İkisini de açmıyorsun.', 'kapi_kimse'],
      [N, '214’e girip masa lambasını değil, tavan lambasını yakıyorsun. Bütün oda bir anda aydınlanıyor ve her şey olduğundan daha çıplak görünüyor.'],
      [N, 'Ekin’in yatağı, Ekin’in dolabı ve dolabın kapağının içinde anayasa, dördüncü maddesiyle birlikte.'],
      [N, 'Cuma günü bu odaya bir dosya, bir kalem ve bir soru işareti girecek. Cengiz Bey dolapları açacak mı, çekmeceleri, mavi defteri?'],
      [N, 'Ekin’in dolabını açıp kolunun ucu sökük lacivert montu askıdan alıyorsun. Ağır, bir montun olması gerekenden daha ağır.'],
      [N, 'Dün gece cebinden bir hışırtı gelmişti ve bu gece elini sokuyorsun. Üçüncü madde montları kapsamıyor. Kendine bunu söylüyorsun ve neredeyse inanıyorsun.'],
      [N, 'Sol cepte yarısı kullanılmış bir paket mendil, bir bozuk para ve süresi geçmiş eski bir yurt kartı var. Kartta bir yıl önceki, uzun saçlı Ekin’in fotoğrafı.'],
      [N, 'Sağ cepte ıslanıp kurumuş, kenarları dalgalanmış katlı bir kâğıt var. Açınca bir fiş çıkıyor. Termal kâğıt, yazıları solmuş ama hâlâ okunuyor.'],
      [N, '“Sabah Fırını. Moda, Kadıköy. Haftalık ücret pusulası. Ad: Ekin A. Vardiya: Gece, 00:00 ile 06:00. Altı gün. Ödendi.” Altında kıvrık, iri bir imza ve el yazısıyla bir not: “Aferin çocuğum. R.”'],
      [N, 'Gece yarısıyla sabah altı arası. Nurten Abla’nın sözleri kulağında: on ikiye beş kala çıkar, altıyı yirmi geçe girer, üstü ekmek kokar.'],
      [N, 'Kitabın kenarındaki fırın resmi, bacadan çıkan dumanın içindeki ay, pervazdaki Moda yazılı taş. Parçalar birbirine yaklaşıyor.'],
      [N, 'Ekin her gece bir fırında çalışıyormuş ve sabah gün doğarken masana simit bırakıyormuş, yanında “Fırından. Taze.” notuyla.'],
      [N, 'Fişin arkasında, Ekin’in eğik kurşun kalem yazısıyla küçük hesaplar var: altı gece çarpı bir rakam, eksi yol, eksi yemek. Kalanın yanında bir ok, okun ucunda tek bir kelime: “Eve.”'],
      [N, 'Mavi defterin sütunu geliyor aklına. Her ay aynı rakam, “Yıldız”, ve en altta “Dokunulmadı.”', 'defter_gordu'],
      [N, 'Defterin sayfasını yalnızca bir an görüp görmezden gelmiştin. Şimdi o an kafanın içinde bir fotoğraf gibi duruyor: sütunlar, rakamlar ve Ekin’in avucu.', 'gormezden'],
      [N, 'Ekin, annesinin bölümünü seçmediğini, sadece inandığını söylemişti, “Bazen o daha ağır” diye. Şimdi o cümlenin ağırlığı bu fişin üstünde.', 'sir_paylasti'],
      [N, 'Fişi lambaya tutuyorsun ve ışığın içinden başka bir iz beliriyor: unlu bir parmak izi. Bir ekmek ustasının başparmağı, kâğıdı verirken bırakmış.'],
      [N, 'Montu dolaba geri koyuyorsun, fişi koymuyorsun. Kılıfının arkasına, Ekin’in notunun yanına. Biri “gerisini söyleme” diyor, öbürü gerisini söylüyor.'],
      [N, 'Haritada Moda: Kadıköy’ün ucu, yurttan otobüsle elli dakika. Sabah Fırını küçük turuncu bir nokta. Yorumda biri yazmış: “Gece üçte sıcak poğaça. Tezgâhtaki genç çok kibar.”'],
      [N, 'Fişin altında fırının telefon numarası var. Saat on ikiye yirmi var. Fırın açık, gece vardiyası başlamak üzere. Ne yapacaksın?']],
      ipucu: 'Ekin’e giden ilk somut yol elinde. Hemen aramak, bir plan yapmak ya da birini yanına almak. Hepsi seni o kapıya farklı biçimde götürür.',
      choices: [
        { t: 'Numarayı ara. Şimdi.', to: 'c4b', set: 'firin_aradi', adim: 'o3_iz.firin' },
        { t: 'Fişi fotoğrafla. Cumartesi sabah altıda, vardiya bitişinde, kapıda ol.', to: 'c4b', set: 'firin_plan', guven: { ekin: +1 } },
        { t: 'Fişin fotoğrafını Ilgaz’a ve Sarp’a gönder: “Cumartesi kim geliyor?”', to: 'c4b', set: 'firin_paylas', guven: { ilgaz: +1, sarp: +1 } }] },

    c4b: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Numarayı çeviriyorsun. Dört çalış. Arkada hamur makinesi, uykulu bir ses: “Sabah Fırını, buyurun.” “Ekin orada mı?” Uzun bir sessizlik. “Burada Ekin diye biri yok. Olmadı da. Hayırlı geceler.” Kapanıyor. Ama “olmadı da” derken ses titredi.', 'firin_aradi'],
      [N, 'Fişin fotoğrafını çekip telefonuna cumartesi 05:15 için bir alarm kuruyorsun. Adına önce “Fırın” yazıyorsun, sonra silip “Profesör” yazıyorsun, kimse anlamasın diye. Gerçi kim anlayacak, kaktüs mü?', 'firin_plan'],
      [N, 'Fotoğrafı ikisine ayrı ayrı atıyorsun. Ilgaz on saniyede: “Ben. Saat kaçta?” Sarp üç dakika sonra: “Radyodayım, çıkışta bakarım. Cumartesi... ben de.” İkisi aynı sabah aynı kapıda. Bu da ayrı bir dert.', 'firin_paylas'],
      [N, 'Gece yarısı Ekin’in radyosunu açıyorsun, doksan sekiz nokta dört. Önce cızırtı, sonra bir jingle, sonra o ses.'],
      ['sarp', 'Gece Yarısı Dersi. Bu bir ders değil. Ama siz yine de not alın. Bu gece hatlarımız açık. Arayan herkes bir şarkı isteyebilir. Bir şartla: kime istediğinizi söylemeyeceksiniz. Sadece neden.'],
      [N, 'İlk arayan bir kız, eski sevgilisine şarkı istiyor: “Çünkü hâlâ şifresini biliyorum ve girmiyorum.” Sarp gülüp çalıyor. Bu kampüste sadakat bile şifreyle ölçülüyor.'],
      [N, 'İkinci arayan on sekizlik bir çocuk: “Annem için. Bugün aradı, açmadım. Ders vardı. Yoktu aslında.” Sarp bir an susup şarkıyı çalıyor.'],
      [N, 'Üçüncü arayan, gece bekçisinin yaşlı annesi. Oğluna türkü istiyor, arşivde yok. “Ben söylerim” deyip çatlak bir sesle iki dize söylüyor. Programın en uzun sessizliği ondan sonra geliyor.'],
      [N, 'Koridorda bir kapı açılıyor. Başka bir odadan da aynı program geliyor, sonra bir üçüncüsünden. Gece yarısı C Blok’un ikinci katı aynı sesle, alçak alçak konuşuyor.'],
      [N, 'Ekin’in boş yatağına bakıyorsun. Ekin her gece bu programı arıyormuş, her gece aynı şarkıyı istiyormuş. Sarp ona nedenini sorsa ne derdi acaba?'],
      [N, 'Programın numarası Ekin’in yatağının başındaki radyo çıkartmasında yazılı. Rakamları tek tek çeviriyorsun, yanlış çeviriyorsun, baştan başlıyorsun. Parmakların bu gece sana pek yardımcı olmuyor.'],
      [N, 'Bir, iki kez çalıyor, sonra bir tık ve stüdyonun sessizliği. Mikrofonun öbür ucunda biri nefes alıyor.'],
      ['sarp', 'Gece Yarısı Dersi, dinliyorum. Bir şarkı ve bir neden.'],
      [N, 'Sesini tanıyor mu? Bir saniyelik bir duraklama oluyor, sonra Sarp’ın sesi bir ton daha alçalıyor. Tanıdı.'],
      [N, 'Sarp bir mesaj okuyor: “Oda arkadaşım benimle hiç konuşmuyor ama her sabah çayımı demliyor.” Gülüyor: “Bu bir aşk mektubu, haberiniz yok. Bazı insanlar çayla yazar.”'],
      [N, 'Dolabın arkasındaki ısıtıcı, iki bardak, seninkine bir şeker. Bir kere sordu, bir daha sormadı. Boğazında bir şey düğümleniyor.'],
      [N, 'Elinde fırın fişi, masada mavi defter, pervazda kaktüs. Belki Ekin de dinliyor şu an, bir fırının arka odasında. Ne isteyeceksin?']],
      ipucu: 'Bütün kampüs dinliyor. Kime bir şey söylediğin değil, neden söylediğin duyulacak.',
      choices: [
        { t: '“Gece Yarısı Treni. Çünkü bir makinist uyanık ve biri onu bekliyor.”', to: 'g3nurten', set: 'istek_tren', guven: { ekin: +1, sarp: +1 }, toast: 'Sarp şarkıyı söz vermeden çaldı.' },
        { t: '“Eski bir şarkı. Bisiklet hakkında. Çünkü biri pencereme çakıl atıyor.”', to: 'g3nurten', set: 'istek_ilgaz', guven: { ilgaz: +1 } },
        { t: '“Şarkı istemiyorum. Bir soru: standart sapma neydi?”', to: 'g3nurten', set: 'istek_sarp', guven: { sarp: +1 } }] },

    c5: { set: 'oda', on: ['nurten'], lines: [
      [N, 'Cuma sabahı, kayıt denetimi. Koridorda kapılar açılıp kapanıyor. Biri “Harç dekontunu bulamıyorum!” diye bağırıyor, biri “Annem fotokopiyi telefondan yolluyor, olur mu?” diye soruyor. Bürokrasiyle annelik aynı koridorda yarışıyor.'],
      [N, 'Kapının önünde tok, düzenli adımlar duyuluyor, Cengiz Bey’in ayakkabıları. Arkasından daha hafif, daha yavaş adımlar, Nurten Abla.'],
      [N, 'Kapıyı açmadan önce odaya bir saniye bakıyorsun. Ekin’in yatağı, masası, mavi defter. Bu sabah ne yaptığını bir kez daha gözden geçiriyorsun.'],
      [N, 'Cengiz Bey elinde dosyasıyla içeri giriyor, arkasında kalem ve yoklama listesiyle Nurten Abla. Nurten Abla girmeden önce kapı eşiğinde bir an duruyor, sonra giriyor.'],
      ['mudur', 'Günaydın. Kartın, belgen. Seninkileri biliyorum, ama yine de göster. Kural.'],
      [N, 'Kartını ve belgeni gösteriyorsun, Cengiz Bey her birine bakıp bir tik atıyor. Sonra başını Ekin’in tarafına, pencerenin önüne çeviriyor.'],
      [N, 'Cengiz Bey Ekin’in yatağının ucunda duruyor ama oturmuyor. Elini yatağın soğuk demirine koyup bekliyor, sanki yatak ona bir şey söyleyecekmiş gibi.'],
      [N, 'Dosyasının içinden Ekin’in uzun saçlı, gülümseyen kayıt fotoğrafı görünüyor. Odadaki boş yatak ve fotoğraftaki yüz aynı kişinin iki ayrı zamanı gibi değil, iki ayrı insan gibi duruyor.'],
      ['mudur', 'Ve Ekin Aydemir.'],
      [N, 'Bunu bir soru gibi değil, bir isim okur gibi söylüyor. Yoklamada cevap vermeyen bir öğrencinin adını ikinci kez okur gibi.'],
      [N, 'Pencereden görünen bankta bugün kedi yok, yalnızca bir yaprak yığını ve unutulmuş bir eldiven var. Cengiz Bey’in gözü pencereye kayıyor, bankta bir an durup geri dönüyor.'],
      [N, 'Nurten Abla kalemini listenin üstünde tutuyor ama yazmıyor. Gözlüğünün üstünden sana bakıyor.'],
      [N, 'Raporuna yalnızca saati yazmıştı, “Saat yalan söylemez” diye. Şimdi listede Ekin’in adının yanındaki kutucuk boş ve Nurten Abla kalemini oraya götürmüyor.', 'rapor_etme'],
      [N, 'Müdüre Ekin’in senden yalnızca kaktüsünü sulamanı istediğini söylemiştin. Cengiz Bey pervazdaki Profesör’e uzun uzun bakıyor, sonra dosyasına ciddiyetle not düşüyor: “Kaktüs: sulanmış.”', 'mudur_yalan'],
      [N, 'Müdüre Fısıltı’yı söylemiştin. Cengiz Bey telefona bakıyor: “Bu sabah yine yazmışlar. Herkezin hazırlanmasını söylemişler. Herkez.” Kelimeyi söylerken yüzünü buruşturuyor.', 'mudur_post'],
      [N, 'Cengiz Bey odada iki adım atıp Ekin’in masasındaki organik kimya kitabına, kenarındaki fırın resmine eğiliyor. Hiçbir şey söylemeden doğruluyor.'],
      [N, 'Nurten Abla Profesör’ün toprağına parmağını bastırıyor. Nemli. Sonra Cengiz Bey’in arkasında kollarını kavuşturup duruyor. Avukat gibi. Ya da anne gibi.'],
      [N, 'Koridordan bir ses yükseliyor: “Müdür bey, 216’da biri dolaba saklanmış!” Cengiz Bey gözlerini kapatıp açıyor, “Sonra” diyor, koridora değil kendine. Dolaptaki kahraman bir süre daha bekleyecek.'],
      ['mudur', 'Ekin’in kartı, belgesi, dekontu. Bunlardan biri bu odada mı? Varsa göster, yoksa yaz geçeceğim. Yoksa on gün başlar.'],
      [N, 'Ekin’in masası, çekmece, üçüncü madde. Cengiz Bey bekliyor, Nurten Abla bekliyor, kalem havada.'],
      [N, 'Ekin’in yatağının başındaki radyo çıkartması yerinde, doksan sekiz nokta dört. Kapının dışında bir öğrenci kahkaha atıyor, bu odada olan bitenden habersiz. Ne diyeceksin?']],
      ipucu: 'On gün bir başlangıç. Bu odada söylediğin şey, Ekin’in dönebileceği bir yatağın olup olmayacağını belirler. Nurten Abla sana güveniyorsa seni destekleyebilir.',
      choices: [
        { t: '“Ekin annesinin yanında. Hastanede. Belgeler onda. Pazartesi getirecek.”', to: 'c6', set: 'denetim_yalan', guven: { ekin: +1, nurten: -1 } },
        { t: '“Burada değil. Belgeler de yok. Nerede olduğunu bilmiyorum.”', to: 'c6', set: 'denetim_dogru', guven: { nurten: +1 } },
        { t: 'Nurten Abla’ya bak: “On günü bugünden değil, babası geldikten sonra başlatın. Lütfen.”', to: 'c6', set: 'denetim_sure', adim: 'o3_iz.denetim', if: 'nurten>=3', guven: { nurten: +1, ekin: +1 }, toast: 'Nurten Abla kalemini bıraktı.' }] },

    c6: { set: 'okul', on: ['su'], lines: [
      [N, '“Hastanede” diyor Cengiz Bey, dosyaya yazıyor. “Pazartesi gelmezse on gün pazartesiden başlar.” Nurten Abla sana bakmıyor. Çıkarken kapıyı biraz sert kapatıyor.', 'denetim_yalan'],
      [N, 'Cengiz Bey başını sallıyor. “Bilmiyorsun. Dürüstlük için sağ ol. Kurallar dürüstlüğe pek bir şey vermez ama ben veririm.” Nurten Abla çıkarken sana bir kez başını eğiyor.', 'denetim_dogru'],
      [N, 'Nurten Abla Cengiz Bey’e dönüyor, tek cümle: “Cengiz Bey, otuz yıl önceki oda arkadaşınız.” Cengiz Bey donuyor, sonra dosyayı kapatıyor: “Babası geldikten sonra bir hafta. Fazla değil.” Çıkarken Ekin’in yastığına bir naneli şeker bırakıyor.', 'denetim_sure'],
      [N, 'Öğleden sonra kütüphanenin üçüncü katındaki sessiz çalışma salonundasın. Uzun ahşap masalar, yeşil abajurlar ve sandalyelerin gıcırdaması bile yasakmış gibi bir sessizlik var.'],
      [N, 'Karşında Su oturuyor. Önünde sayfaları renkli kalemlerle boyanmış bir mikroekonomi kitabı. Ama ne sayfaya bakıyor ne telefonuna, ki bu ilk kez oluyor.'],
      [N, 'Tırnakları kısa kesilmiş ve ojesiz. Hep ojeli olurdu, bugün değil. Bileğinde bir yerinden ezilmiş ince bir altın bilezik var.'],
      ['su', 'Ben bir şey söyleyeceğim ama gruba yazma. Gerçekten çok kritik. Sana söylüyorum çünkü sen o odadasın.'],
      [N, 'Sesini o kadar alçaltıyor ki eğilmek zorunda kalıyorsun. Yeşil abajurun ışığı yüzünün yarısına vuruyor ve makyajının altında, burnunun kenarında küçük bir kızarıklık seçiliyor.'],
      ['su', 'Ben Ekin’i bir kere görmüştüm. Kampüs dışında. Bir yerde. Çok erken bir saatte. Konuşmadık. Ama o beni gördü. Ben onu gördüm.'],
      [N, 'Duruyor. Kalemini sayfanın üstünde gezdirip bir cümlenin altını çiziyor ama çizgi cümlenin dışına taşıyor, kitabın kenarına kadar gidiyor.'],
      ['su', 'Neyse. Önemli değil. Sadece... Ekin iyi biri gibiydi. O kadar. Bunu söylemek istedim.'],
      [N, 'Su bir hikâye açıyor: Nişantaşı’nda bir vitrin, kruvasan, “Cuma keyfi.” On dakika önce paylaşılmış. Su ise on dakikadır karşında, kütüphanede. Ya ışınlanma icat edildi ya o kruvasan bayat.'],
      [N, 'Su ekranı kapatıyor. Gördüğünü gördü mü bilmiyorsun. Gülümseyip saçlarını omzunun arkasına atıyor ve yeniden eski Su oluyor.'],
      [N, 'Pencereden biri bisikletini zincirliyor. Su birden: “Benim teyzem bisikletle işe gider. Esenyurt’tan... yani... uzaktan.” Cümleyi düzeltirken bir kelimeyi yutuyor.'],
      [N, 'Esenyurt. Su’nun hikâyelerinde Esenyurt yok. Nişantaşı var, Bebek var, bir kere de Bodrum. Su bunu söylediğini fark edip kızarıyor ve kitabının sayfasını çeviriyor, yanlış sayfaya, tıpkı Ekin gibi.'],
      ['su', 'Cumartesi ne yapıyorsun? Nişantaşı brunch’ı hâlâ geçerli. Ya da... Ilgaz’la bir yere mi gidiyorsunuz? Barış bir şey dedi. Sabah erkenden falan.'],
      [N, 'Cumartesi sabahı, fırın, Moda. Su’nun “çok erken bir saatte” dediği yer neresiydi? Telefonunda Nişantaşı vitrini parlıyor, bileğinde ezik bir bilezik duruyor.'],
      [N, 'Kütüphane görevlisi uzaktan, kime olduğu belirsiz bir “Şşşt” fırlatıyor. Su bekliyor, kitabın kenarına taşan çizgi orada duruyor. Ne yapacaksın?']],
      ipucu: 'Su bir şey söyledi ve hemen geri aldı. Onu yanına almak, plandan uzak tutmak ya da sormak. Su’nun sana ne kadar açılacağını belirler.',
      choices: [
        { t: '“Cumartesi sabah Moda’ya gidiyoruz. Gel istersen.”', to: 'c6b', set: 'su_davet', guven: { su: +1 } },
        { t: '“Cumartesi ders çalışacağım. Brunch başka zaman.”', to: 'c6b', set: 'su_disari' },
        { t: '“Ekin’i nerede gördün? Saat kaçtı? Ne yapıyordun orada?”', to: 'c6b', set: 'su_sordu', guven: { su: -1 } }] },

    c6b: { set: 'kafe', mood: 'gece', on: ['su', 'baris', 'ilgaz'], lines: [
      [N, 'Su’nun yüzü donuyor. “Moda mı?” Çok hızlı. Sonra gülüyor: “Moda o saate göre fazla uzak. Bakarım.” Kitabı kapatıyor. Çıkarken bileziğinin ezik yerini içe çeviriyor.', 'su_davet'],
      [N, 'Su başını sallıyor, “Tabii. Ders” diyor, ama yüzüne bir sınavdan muaf tutulmuş birinin rahatlaması yayılıyor. Kitabına dönüyor ve bu sefer sayfayı gerçekten okuyor gibi.', 'su_disari'],
      [N, 'Su’nun kalemi duruyor. “Ne yapıyordum?” Sesi yükseliyor, görevlinin “Şşşt”u direkt ona. “Hiçbir şey. Yürüyüş. Spor. Herkes spor yapar.” Kalkıp gidiyor. Bileziğini masada unutuyor.', 'su_sordu'],
      [N, 'Cuma akşamı denetimden çıkan herkes kantine akmış. Semaverin önünde kuyruk, masalarda dekont fotokopileri, birinin elinde yırtık bir kimlik. Savaş sonrası manzarası gibi.'],
      [N, 'Grubun masasına Barış biri nohutlu dört tabak pilav getirmiş. Nohutluyu Ilgaz’ın önüne koyup “Sen nohudu seversin” diyor. Ilgaz nohudu sevmez, yine de yiyor.'],
      [N, 'Kantinin televizyonunda sesi kısık akşam haberleri, altta kayan bir yazı. Kimse bakmıyor, herkes telefonunda.'],
      [N, 'Fısıltı bu akşam erken yazmış. İlk kez 03:17 değil, 19:40. Fotoğrafta Gülay Hoca otoparkta, arabada, başı direksiyonda. Altında: “Arz ve talep dengesi bozulunca.”'],
      [N, 'Masada kimse bir şey söylemiyor. Sonra Su telefonunu ters çeviriyor ve titreyen bir sesle “Bu iğrenç. Bu artık şaka değil. Biri ağlarken fotoğrafını çekmek” diyor.'],
      [N, 'Barış pilavından başını kaldırmıyor, kaşığı tabağın içinde dönüp duruyor. “Belki zamanlanmıştır. Belki biri 03:17’ye kurmuştur, yanlışlıkla akşama gitmiştir” diyor. Kimse ona bir şey sormamıştı.'],
      [N, 'Ilgaz çatalını bırakıp yüzü pilava gömülü Barış’a bakıyor. Bir şey diyecek gibi oluyor, sonra sana bakıyor ve hiçbir şey demiyor.'],
      ['su', 'Ben bu hesabı takipten çıkıyorum. Herkes çıksın. Hep beraber. Bunu yapan kim olursa olsun, izleyicisi olmazsa biter.'],
      ['baris', 'Ya, öyle olmaz ki. Altı bin kişi var. Biz dört kişi çıksak ne olacak? Hem... bazen faydalı da. Hani kantinin patatesi falan.'],
      [N, 'Su ona dönüp uzun uzun bakıyor. “Patates mi? Bir kadın arabasında ağlıyor, sen patates diyorsun.” Barış kaşığını bırakıyor, beresini çıkarıp elinde buruşturuyor.'],
      [N, 'Masanın ortasında biri nohutlu dört tabak pilav ve grubun ilk kavgası var. Herkes bir an sana bakıyor, sanki bu grubun hakemi senmişsin gibi. Ne yapacaksın?']],
      ipucu: 'Grup ilk kez bölünüyor. Kimin yanında durduğun, ileride kimin sana neyi anlatacağını değiştirir.',
      choices: [
        { t: 'Su’nun yanında dur: “Takipten çıkıyorum. Şimdi. Hepimiz.”', to: 'c7', set: 'grup_su', guven: { su: +1, baris: -1 } },
        { t: 'Barış’ın omzuna elini koy: “Barış haklı, biz çıksak bir şey değişmez. Kimin yaptığını bulmamız lazım.”', to: 'c7', set: 'grup_baris', guven: { baris: +1 } },
        { t: 'Barış’ın gözlerine bak: “Sen bu fotoğrafı daha önce gördün mü?”', to: 'c7', set: 'grup_soru', guven: { baris: -1, ilgaz: +1 } }] },

    c7: { set: 'apartman', mood: 'safak', on: ['nurten', 'haydar', 'ilgaz?firin_paylas'], son: true, lines: [
      [N, 'Takipten çıkıyorsun, Su da. Ilgaz zaten takip etmiyordu. Barış telefona uzun uzun bakıp “Tamam” diyor ve bir şeye basıyor. Neye, göstermiyor. O gece pilavının yarısı tabakta kalıyor.', 'grup_su'],
      [N, 'Barış’ın omzu elinin altında gevşiyor. “Bak” diyor Su’ya, “bilimsel yaklaşım.” Su gözlerini deviriyor ama masadan kalkmıyor. Ilgaz’ın sana bakışında bir soru var: kimi bulmak, kimi korumak?', 'grup_baris'],
      [N, 'Barış’ın gözündeki şaka bir an sönüyor. “Hayır.” Çok net. Sonra yine gülüyor: “Akşam yedide uyuyordum. Gece vardiyası, bilirsin.” Kimse gülmüyor. Ilgaz masanın altından elini dizine koyuyor. Gördüm der gibi.', 'grup_soru'],
      [N, 'O gece kantinden çıkarken Gülay Hoca’nın arabasının yeri otoparkta boş. Boş yerin üstüne biri bir kâğıt bardak bırakmış, içinde bir papatya.'],
      [N, 'O gece grupta kimse yazmıyor ama herkes sana ayrı yazıyor. Su: “Haklıydın galiba.” Barış: “Sen iyi bir arkadaşsın, biliyorsun di mi?” Ilgaz: “Sabah beşte kapıdayım. Ya da altıda. Sen ne zaman dersen.”'],
      [N, 'Fısıltı Kutusu o gece ilk kez 03:17’de hiçbir şey yazmıyor. Uyanık olduğun için biliyorsun. 03:17 gelip geçiyor ve ekran karanlık kalıyor. Bir şey değişmiş, ya da biri.'],
      [N, 'Cumartesi sabahı 05:15’te alarm çalıyor. Oda lacivert, pencereden henüz ışık girmiyor. Profesör pervazda tek başına bir siluet.'],
      [N, 'Kimse yokken bile sessizce giyiniyorsun, tıpkı Ekin’in gittiği gece gibi. Fişi telefon kılıfının arkasına, Ekin’in notunun yanına sıkıştırıyorsun.'],
      [N, 'Merdivenden iniyorsun, basamaklar soğuk. Koridorun sensörlü lambaları her adımında önünde bir tane yanıp arkanda bir tane sönüyor, seni sahneye çıkaran bir ışıkçı gibi.'],
      [N, 'Ilgaz kapının önünde olacaktı. Fotoğrafa on saniyede cevap vermişti. Ama kapının önü boş. Belki o geç kaldı, belki sen erken indin.', 'firin_paylas'],
      [N, 'Danışmanın ışığı açık, Nurten Abla gece nöbetinde. Bir elinde çay bardağı, öbür eli telefon ahizesinde. Seni görünce ahizeyi bırakıyor ve yüzü sabahın bu saatine göre fazla uyanık.'],
      ['nurten', 'Dur. Bir dakika dur.'],
      [N, 'Sesinde bir uyarıyla bir özrün ortası var. Gözleriyle geçen hafta Sarp’ın oturduğu bekleme koltuklarını gösteriyor.'],
      [N, 'Koltukta altmışlarında bir adam. Eski ama ütülü kahverengi ceket, kır bıyık. Dizlerinde, iki eliyle sıktığı kurdeleli beyaz bir pasta kutusu.'],
      [N, 'Ayağının dibinde, sapına bir otobüs firmasının etiketi bağlanmış eski, kareli bir yol çantası duruyor. Etiketteki şehir Sivas değil, daha doğuda bir yer. On altı saatlik bir yol.'],
      ['nurten', 'Gece üçte geldi. Otobüs erken varmış. Kapıda bekliyordu. İçeri aldım. Çay verdim. Üç saattir oturuyor. Pastayı hiç bırakmadı. Uyumadı.'],
      [N, 'Adam seni görünce doğrulup kutuyu bırakmadan ceketinin önünü düzeltiyor. Yüzünde Ekin’in o hızlı, sıcak gülümsemesi var. Ama gözlerinin altında Ekin’inkinden çok daha eski bir gece.'],
      [N, 'Babaya Ekin’in ağzından “Cumartesi görüşürüz” diye yazmıştın. Adam o mesajı kim bilir kaç kez okudu. Şimdi burada ve bugün cumartesi.', 'baba_yalan'],
      [N, 'Ona kendi adınla “Ekin iyi. Size ulaşacak” diye yazmıştın. Adam sana bakarken o cümlenin bir yüzü olduğunu anlıyor: oda arkadaşı.', 'baba_dogru'],
      [N, 'Babanın sorularına hiç cevap vermemiştin, ekranda bir soru işareti kalmıştı. Şimdi o soru işareti kutuyu tutan iki elin içinde, karşında duruyor.', 'baba_sessiz'],
      [N, 'Adamın ayakkabıları tozlu ve birinin bağcığı farklı renkte, siyah ayakkabıya kahverengi bir bağcık. Ekin’in valizine bağladığı bağcık geliyor aklına. Bu ailede bağcıklar bir yerden bir yere geçiyor.'],
      [N, 'Kutunun kenarından krema sızmış, kartonun beyazında küçük, sarı bir leke bırakmış. On altı saat boyunca bir otobüste, dizlerin üstünde gelmiş bir pasta bu. Bir kez bile bagaja verilmemiş.'],
      [N, 'Nurten Abla camın arkasından bir bardak çay daha uzatıyor ama adamın iki eli de kutuda. Bardağı koltuğun yanındaki sehpaya bırakıyor. Sehpada zaten soğumuş iki bardak bekliyor.'],
      ['haydar', 'Sen... İki yüz on dörtsün değil mi? Nurten Hanım söyledi. Ekin’in oda arkadaşı.'],
      [N, 'Kutuyu hafifçe kaldırıyor ve kurdele titriyor.'],
      [N, 'Adam bir adım atıp duruyor. Yabancı bir yerde, nereye kadar yürümesi gerektiğini bilmeyen birinin adımı bu. Turnikenin metal kolları onunla merdiven arasında soğuk soğuk parlıyor.'],
      [N, 'Ceketinin yakasında küçük bir okul rozeti var, Ekin’in lisesinin rozeti. Belki bir veli toplantısından kalma, belki on yıldır o yakada.'],
      [N, 'Kapı camından sabahın grisi giriyor, bir çöp kamyonu geçiyor. Moda’da fırının vardiyası bitmek üzere. Altıya kırk beş dakika var.'],
      ['haydar', 'Ben Ekin’in babasıyım. Haydar. Doğum günü bugün. Annesi pastayı yaptı. Ekin’i uyandırmaya kıyamadım. Yukarı çıkıp kapısını çalabilir miyim? Yoksa sen mi çağırırsın? Ekin nerede?']],
      gelecek: 'Ekin’in babası karşında, elinde “Doktor Ekin’e” yazılı pasta. Ona ne söyleyeceksin, ve Moda’daki fırının kapısı sabah altıda kimi bekliyor?' }
  }
};
