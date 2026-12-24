import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Sezonluk dizi · Bölüm 3: "Ofisinin Altında Öğle Yemeği"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/MASLAK_KANON.md
// Mekânlar: kafe (Sıfırıncı Kat), sokak (Kristal Kule önü, lobi camı), avukat_burosu (Av. Nermin Tok, Şişli), ev.
// KARAKTERLER: yusuf, eda, deniz, sarp, nermin, anne, hakan (telefonda).
// Okunan önceki bayraklar: deniz_bilir, gece_kafe, yesil_cerceve, eda_bilir / eda_goz / eda_bilmez, yusuf_bilir / yusuf_yalan,
//   avukat_niyet / imza_niyet, dosya_mail / dosya_foto / dosya_yok, mail_ima, makro_sifre, iptal_sayfa_sil / sarp_uyar, iskur, tam_ode, asgari.
// Bu bölümün bayrakları:
//   ilan_ss / ilan_basvur / ilan_kapat         Netra'nın ilanı (ilk ikisi delil ilan)
//   ilan_alinti / ilan_eda / ilan_sakla        ilanla ne yaptın (ilan_alinti: herkese açık iğne)
//   lobi_plan / toplanti_yalan                 Deniz'in Maslak ziyaretinde yalan planı
//   kafe_fikir / deniz_bas                     (deniz_bilir) Deniz kafede
//   yalan_buyur / sarp_kenar                   yalan büyüdü mü
//   strateji_iade / strateji_alacak / strateji_pazarlik   Av. Nermin'le strateji
//   nermin_her_sey / nermin_az                 avukata her şeyi anlattın mı
//   anne_bilir / anne_bilmez / anne_yarim      annene söyledin mi
// Not: deniz_bilir bu bölümde itirafla da set edilir.

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['İşsizliğin ilk günü takım elbiseyle kafeye gittin. Yusuf’un defterine sekizinci satır yazıldı.', 'yusuf_bilir'],
    ['İşsizliğin ilk günü takım elbiseyle kafeye gittin. Sıfırıncı Kat’ta cam kenarı senin oldu.', '!yusuf_bilir'],
    ['Kart ekstresi geldi: seksen yedi bin. Altmışı avize.'],
    ['Sarp aradı: Hakan Bey “İptaller” sayfasını kaldırtmak istiyor.'],
    ['Gece Eda yazdı: Netra bir ilan açacakmış. Hangi pozisyon olduğunu tahmin et.']],
  gorevler: [
    { id: 'm3_koz', ad: 'Kozlarını topla', alt: 'Avukata eli boş gitme. İlanın kanıtı, olayların sırası ve “neden sen?” sorusunun cevabı.',
      adimlar: [{ id: 'ilan', ad: 'İlanı kayda geçir' }, { id: 'sira', ad: 'Olanları sırayla anlat' }, { id: 'kanit', ad: 'Nermin Hanım’a sebebi göster' }, { id: 'anlat', ad: 'Hiçbir şey saklama' }], gerek: 3,
      odul: { set: 'm3_koz', not: 'Sezon finali için ipucu: “Neden sen?” sorusunun cevabı bir listede saklı.' } },
    { id: 'm3_yan', ad: 'Ofisinin altında öğle yemeği', yan: true, alt: 'Deniz perşembe öğlen Maslak’ta.',
      adimlar: [{ id: 'deniz', ad: 'Deniz’le kafede otur' }, { id: 'yusuf', ad: 'Deniz’le Yusuf’u tanıştır' }],
      odul: { not: 'Deniz’in eskiz defterinde yeni bir sayfa açıldı.' } }],
  nodes: {
    g3soguk: { set: 'avukat_burosu', soguk: true, lines: [
      [N, 'Bir nane şekeri dişlerin arasında çatırdıyor. Kafesli bir asansör beşinci katta duruyor, kapısı gıcırdıyor.'],
      [N, 'Zincirli gözlüklü bir kadın kâğıdına bakıyor, sonra sana. Masasında ters çevrilmiş bir fotoğraf çerçevesi var.'],
      [N, '“Kaç kişi çalışıyor o şirkette?” diye soruyor. Bu soruyu kimse sana altı yıldır sormadı.'],
      [N, 'Bu odaya gelmeden önce bir ilan görmen gerekecek. Çarşamba sabahı, saat dokuz.']],
      next: 'c0' },

    c0: { set: 'kafe', bolum: 'Bölüm 3 · Ofisinin Altında Öğle Yemeği', on: ['yusuf'], lines: [
      [N, 'Çarşamba, sabah dokuz. LinkedIn’i yeniliyorsun. Bir, iki, üç. Dördüncüde düşüyor: “Netra Ödeme Sistemleri bir iş ilanı yayınladı.”'],
      [N, 'Başlık: “Satış Operasyon Uzmanı.” Senin unvanın. Harfi harfine. Büyük S, büyük O, büyük U.'],
      [N, 'Eda dün gece yazmıştı. Burcu’nun asistanı söylemiş. Eda’nın kaynakları hiç yanılmaz. Eda bir istihbarat servisi olsa dünya daha düzenli bir yer olurdu.'],
      [N, 'Sıfırıncı Kat’tasın. Cam kenarı. Üçüncü gün. Yusuf sana bakmadan çayını koydu. Artık sormuyor bile. Masan oldu bu.'],
      [N, 'İlanı açıyorsun. Görev tanımı: “Haftalık satış raporlarının hazırlanması. Çeyrek sonu sözleşme takibi. İleri seviye Excel ve VBA makro bilgisi.”'],
      [N, 'VBA makro bilgisi. Pazartesi.xlsm’i açacak birini arıyorlar. Gülmekle ağlamak arasında bir ses çıkarıyorsun. Yusuf tezgâhtan başını kaldırıyor.', 'makro_sifre'],
      [N, 'VBA makro bilgisi. Sarp makroyu açtı ama demek ki çalıştıramıyor. İlanı okuyan her Excel’ci senin yarım bıraktığın kodu bitirmeye çağrılıyor.', 'makro_ver'],
      [N, 'Pazartesi günü Burcu Hanım ne demişti? “Pozisyonunuz kaldırılmıştır.” Kaldırılmış pozisyon iki gün sonra ilanla geri gelmiş. Bir mucize. Kurumsal diriliş.'],
      [N, 'İlanın altında küçük yazı: “Yayınlanma: 1 saat önce. 47 başvuru.” Kırk yedi kişi senin masana oturmak istiyor. Bir saatte.'],
      ['yusuf', 'Hocam ne oldu? Yüzün bembeyaz. Yoksa yine mi bir bildirim?'],
      [N, 'Telefonu Yusuf’a gösteriyorsun. Yusuf okuyor. Dudaklarını büzüyor, sonra kaşlarını kaldırıyor.', 'yusuf_bilir'],
      ['yusuf', 'Hocam bu senin işin değil mi? Hani kaldırılmıştı? Kaldırmışlar, sonra pişman olmuşlar galiba. Dayım da her yaz menüden menemeni kaldırır, eylülde geri koyar.', 'yusuf_bilir'],
      [N, 'Yusuf telefona bakıyor ama bir şey anlamıyor. Sen “uzaktan çalışan” biri olarak ona anlatamazsın da. Yalan böyle bir şey: bazen tek başına gülmen gerekir.', 'yusuf_yalan'],
      [N, 'Ekranda üç düğme var. Ekran görüntüsü. Kolay başvuru. Kapat. Birinin seni bir yere götüreceğini hissediyorsun.']],
      ipucu: 'Bir ilan bir gün silinir. Ama silinmeden önce kimin elinde kaldığı önemli olabilir.',
      choices: [
        { t: 'Ekran görüntüsü al. Tarihi, saati, görev tanımını.', to: 'c0b', set: 'ilan_ss', delil: 'ilan', adim: 'm3_koz.ilan' },
        { t: 'Kolay başvur. Kendi işine. Bakalım ne diyecekler.', to: 'c0b', set: 'ilan_basvur', delil: 'ilan' },
        { t: 'Kapat. Bakmak bile acıtıyor.', to: 'c0b', set: 'ilan_kapat' }] },

    c0b: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Ekran görüntüsü. Bir tık, bir flaş sesi. Telefonun galerisinde, Bütçe’nin fotoğrafıyla avize fotoğrafının arasına bir ilan yerleşiyor. Tarih, saat, kırk yedi başvuru.', 'ilan_ss'],
      [N, 'Bir tane daha alıyorsun, görev tanımının tamamı. Bir tane daha, şirket sayfasıyla birlikte. Üç kare. Kanıt fotoğrafçılığı. Altı yıllık raporlama refleksi.', 'ilan_ss'],
      [N, 'Kolay başvur. Özgeçmişin zaten LinkedIn’de. Bir tık. Ekran diyor ki: “Başvurunuz Netra Ödeme Sistemleri’ne iletildi.” Kırk sekizinci başvuru sensin.', 'ilan_basvur'],
      [N, 'İki dakika sonra otomatik mail: “Sayın {ad}, başvurunuz için teşekkür ederiz. Profiliniz pozisyonumuzla yüksek uyum göstermektedir.” Yüksek uyum. Tabii ki. O pozisyon sensin.', 'ilan_basvur'],
      [N, 'Yusuf mail’i okuyunca kahkahayı basıyor. Süt köpürtücü elinde, kahkaha bütün kafeye yayılıyor. Köşedeki Nevzat Bey bile gazetesinin üstünden gülüyor.', 'ilan_basvur'],
      [N, 'Kapatıyorsun. Ekran kararıyor. Ama ilan kafanda açık kalıyor. Satış Operasyon Uzmanı. Kırk yedi başvuru. Bazı şeyleri kapatmak, onları kapatmaz.', 'ilan_kapat'],
      [N, 'Telefonun titriyor. Eda: “Gördün mü?? 😳” Sonra bir mesaj daha: “Burcu’nun asistanı diyor ki ilanı Hakan istemiş. Acil diye. Sarp tek başına yetişemiyormuş.”'],
      [N, 'Acil. Kaldırılan pozisyon acil. Bir şirket bir pozisyonu pazartesi kaldırıp çarşamba acil ilana çıkarıyorsa ya yeniden yapılanma çok hızlı, ya da yeniden yapılanma hiç olmamış.'],
      [N, 'Nevzat Bey gazetesini katlayıp kalkıyor. Çıkarken masanın yanında durup ekranına bakıyor. Sonra yavaşça başını sallıyor. “Bizimkinde de öyle oldu” diyor. “İki hafta sonra yerime iki genç aldılar. Yarı maaşa.”'],
      [N, 'Kafe kapısı kapanıyor. Nevzat Bey takım elbisesiyle, gazetesiyle, Büyükdere’nin kalabalığına karışıyor. Dört aydır her gün yaptığı gibi. Bir yere gidiyormuş gibi.'],
      [N, 'İlan avucunda bir taş gibi. Ne yapacaksın bu taşla? Atacak mısın, saklayacak mısın, birine mi vereceksin?']],
      ipucu: 'Herkesin gördüğü bir iğne acıtır ama iz bırakır. Saklanan taş bir gün işe yarar. Bir arkadaşa verilen taş arkadaşı da ağırlaştırır.',
      choices: [
        { t: 'İlanı alıntıla, herkese açık: “Kaldırılan pozisyon dirildi. Hayırlı olsun Netra.”', to: 'c0c', set: 'ilan_alinti' },
        { t: 'Eda’ya at: “Bunu sakla. Bir gün lazım olacak.”', to: 'c0c', set: 'ilan_eda', guven: { eda: +1 }, adim: 'm3_koz.ilan' },
        { t: 'Kimseye gösterme. Klasörde sakla, adını “Kira” koy.', to: 'c0c', set: 'ilan_sakla' }] },

    c0c: { tel: { ad: 'Ece · İK Danışmanı', tur: 'dm' }, set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Öğleden sonra üç. Telefon titriyor. LinkedIn’den bir mesaj. Profil fotoğrafında beyaz dişler, arkada bir ofis bitkisi. “Ece, Kıdemli Yetenek Danışmanı.”'],
      [N, 'Yeşil çerçeve işe yaradı. Çakallardan sonra ilk gerçek insan geldi. Ya da gerçek insana benzeyen bir şablon.', 'yesil_cerceve'],
      [N, 'Gizli mod işe yaradı. Sadece işe alımcılar görüyor demişti. Biri görmüş. Bir yerde bir algoritma seni birine fısıldamış.', 'gizli_cerceve'],
      [N, 'Eski usul attığın üç mailden biri, otomatik cevaptan sonra gerçek bir cevaba dönmüş. Eski müdürünün eşi bir danışmanlık firmasındaymış. Dünya küçük, İstanbul daha küçük, Maslak bir çay bardağı.', 'cerceve_yok'],
      [N, 'Mesaj: “Merhaba {ad} Hanım/Bey 😊 Profiliniz çok dikkatimi çekti! Müşterimiz bir fintech, Maslak’ta, ödeme sistemleri alanında hızla büyüyor. Satış operasyon tarafında bir rol var. Görüşmek ister misiniz?”'],
      [N, 'Hanım/Bey. İkisini de yazmış, eğik çizgiyle. Sarp gibi. Bu hafta herkes seni iki ihtimalle karşılıyor.'],
      [N, 'Cevap yazıyorsun: “Merhaba, tabii, hangi şirket?” Ece üç saniyede yazıyor. Ece bir bottan hızlı.'],
      [N, '“Fırat Ödeme! Netra’nın en büyük rakibi diyebiliriz 😄 Sizin deneyiminiz tam aradıkları şey. Gelecek hafta bir ön görüşme ayarlayalım mı?”'],
      [N, 'Fırat Ödeme. Kristal Kule’nin iki plaza ötesi. Netra’nın rakibi. Altı yıldır onların sunumlarını rakip analizi diye sen hazırladın. Şimdi onlar seni analiz edecek.'],
      [N, 'Bir mesaj daha geliyor: “Bu arada Netra’dan ayrılış sebebinizi sorabilir miyim? Müşteri genelde soruyor 🙈”'],
      [N, 'Maymun emojisi. Gözlerini kapatan maymun. Ece de soruyu sorarken gözlerini kapatıyor. Herkes bu soruyu sorarken gözlerini kapatıyor.'],
      [N, '“Yeniden yapılanma” yazıyorsun. Sonra siliyorsun. Sonra “Görüşmede konuşalım” yazıyorsun. Gönder. Ece bir başparmak atıyor. Başparmak, bu sektörün mührü.'],
      [N, 'Yusuf tezgâhtan bakıyor. “İyi haber mi?” diyor. “Bilmiyorum” diyorsun. “Rakip şirket.” Yusuf gülüyor: “Hocam, karşıdaki kafe de bizim rakibimiz. Ama ben orada da kahve içerim. Kahve kahvedir.”'],
      [N, 'Akşam eve dönerken metrobüste Ece’nin mesajını bir daha okuyorsun. Fırat Ödeme. Hakan Bey’in her ay toplantılarda adını küfür gibi söylediği şirket. Hakan Bey duysa ne der?']],
      next: 'c1' },

    c1: { set: 'kafe', route: [['deniz_bilir', 'c1b'], ['', 'c1y']], lines: [
      [N, 'Alıntıladın. Paylaş. Yirmi dakikada otuz bir beğeni. Eski ekipten değil, başka şirketlerden. Bir yorum: “Bizde de aynısı oldu 😂” Bir yorum daha: “Cesur paylaşım.”', 'ilan_alinti'],
      [N, 'Kırk dakika sonra paylaşımının altında görüntülenme listesi: Burcu Tezel. Hakan Akın. Netra Hukuk Departmanı. Netra Hukuk bir departman, ama profil gibi bakıyor. Gözleri var.', 'ilan_alinti'],
      [N, 'Eda’ya atıyorsun. Eda iki saniyede görüyor. Cevap: “Saklandı. Üç yerde. Bulutta, telefonda, kafamda.” Eda’nın kafası en güvenli bulut.', 'ilan_eda'],
      [N, 'Yeni bir klasör açıyorsun. Adı: “Kira.” İçine ilanın fotoğrafını koyuyorsun. Kimse bir kira klasörüne bakmaz. Ev sahipleri bile.', 'ilan_sakla'],
      [N, 'Perşembe sabahı. Aynı masa, aynı çay. Ama bugün farklı. Bugün saat on ikide Deniz Maslak’a geliyor.'],
      [N, 'Yusuf sabah sana bir şey gösteriyor. Duvarda, tezgâhın arkasında, yeni asılmış bir kâğıt. Elle yazılmış: “Takım elbiseliye çay 10 TL.” Altında küçük harfle: “Moral desteği dahil.”'],
      [N, 'Yusuf’un dayısı Rıza Bey telefonda bir şey bağırıyor, hoparlörden. “O tabelayı indir!” Yusuf indirmiyor. Rıza Bey Edremit’te, Yusuf Maslak’ta. Arada beş yüz kilometre var ve Yusuf o mesafeyi çok iyi kullanıyor.'],
      [N, 'Deniz’in müşterisi karşı tarafta, iki plaza ötede bir hukuk bürosu. Ofislerini yeniliyorlar. Deniz de projeyi sunacak. Saat on bire kadar orada, sonra seninle öğle yemeği.'],
      [N, 'Saat on bir kırk. Telefonun titriyor. Deniz: “Bitti! Çok iyi geçti! Geliyorum, 15 dk.” Üç ünlem yok ama iki tane var. İki ünlem, iş ünlemi.']] },

    c1b: { set: 'kafe', on: ['deniz', 'yusuf'], adim: 'm3_yan.deniz', lines: [
      [N, 'Deniz kapıdan giriyor. Elinde rulo çizimler, omzunda laptop çantası, saçları rüzgârdan dağılmış. Kafeyi bir kere tarıyor. Gözleri tavana, ışığa, sonra Yusuf’a gidiyor.'],
      ['deniz', 'Demek burası. Ofisin. Hmm.'],
      [N, 'Deniz’in “hmm”u bir iç mimarın en tehlikeli kelimesidir. “Hmm” bir duvarın yıkılacağını, bir lambanın değişeceğini, bir rengin “olmamış” olduğunu söyler.'],
      ['yusuf', 'Hoş geldiniz! Siz Deniz’siniz. Hocam sizden çok bahsetti. Avize meselesi falan.', 'gece_kafe'],
      ['yusuf', 'Hoş geldiniz! Ne içersiniz? Hocamın misafiri bendendir.', '!gece_kafe'],
      [N, 'Deniz bir latte istiyor, yulaf sütlü. Yusuf yüzünü buruşturuyor ama yapıyor. Yulaf sütü bu kafede yeni bir şey. Bir kutusu var, rafın en arkasında, tozlu.'],
      [N, 'Deniz oturmuyor. Kafeyi geziyor. Tezgâhın arkasını, pencere pervazını, tavandaki eski lambayı. Duvara elini koyuyor. Sanki duvarın nabzını ölçüyor.'],
      ['deniz', 'Burası çok iyi olabilir biliyor musun? Bu ışık. Sabah güneşi buradan girer. Şu duvarı yıksan, şurayı açsan, bir de tezgâhı çevirsen...'],
      [N, 'Yusuf süt köpürtücünün başında donup kalıyor. Ağzı hafif açık. Kimse bu kafeye on yıldır “çok iyi olabilir” dememiş belli ki.'],
      ['yusuf', 'Abla, hocam, ne dersen de. Dayım satıyor burayı zaten. Devren. Kimse almıyor. Eski bina diye.'],
      [N, 'Devren. Satılık. Yusuf bunu ilk kez söylüyor. Bir saniye kafede kimse konuşmuyor. Deniz sana bakıyor, sen Yusuf’a, Yusuf yulaf sütüne.'],
      [N, 'Deniz sonra latteyi alıyor, cam kenarına, karşına oturuyor. Kristal Kule tam arkasında. Deniz bir an dönüp yirmi üçüncü kata bakıyor. Sonra sana.'],
      ['deniz', 'Altı yıl orada. Şimdi burada. Hangisi daha çok senin gibi?']],
      ipucu: 'Bir iç mimar bir mekâna bakınca orada kim olabileceğini görür. Bugün Deniz’in neye bakmasına izin vereceksin?',
      choices: [
        { t: 'Deniz’le Yusuf’u konuştur. “Anlat Yusuf, dayın kaça satıyor?”', to: 'c3', set: 'kafe_fikir', guven: { yusuf: +1 }, adim: 'm3_yan.yusuf' },
        { t: 'Deniz’in elini tut: “Burada olmak senin yanında olmak gibi.”', to: 'c3', set: 'deniz_bas', guven: { deniz: +1 } }] },

    c1y: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'On beş dakika. Deniz “ofisinin altında” buluşmak istiyor. Ofisin altı burası değil. Karşısı. Turnikenin önü. Deniz turnikeden çıkmanı bekleyecek.'],
      [N, 'Kalbin metrobüs kapısı gibi çarpıyor. Çantanı topluyorsun, açıyorsun, yeniden topluyorsun. Yusuf seni izliyor.'],
      ['yusuf', 'Hocam, ne oluyor? Yangın mı var?', 'yusuf_bilir'],
      [N, 'Yusuf’a anlatıyorsun, hızlıca. Deniz geliyor, Deniz bilmiyor, Deniz ofisten çıkmanı bekleyecek. Yusuf dinliyor, kollarını kavuşturuyor.', 'yusuf_bilir'],
      ['yusuf', 'Nevzat Bey sendromu. Ben söyleyeyim, sonunda hep yakalanıyorlar. Ama madem öyle, bir planımız olsun.', 'yusuf_bilir'],
      ['yusuf', 'Hocam, ne oluyor? Uzaktan çalışma işinde bir sorun mu çıktı?', '!yusuf_bilir'],
      [N, 'Yusuf’a cevap vermiyorsun. Yusuf da üstelemiyor. Ama tezgâhı silerken gözü sende. Yalan bazen insanı yalnız bırakır, tam ihtiyacın olduğu anda.', '!yusuf_bilir'],
      [N, 'Karşıda Kristal Kule. Lobinin cam kapısı. Turnikeler. Yeşil ışıklar. O kapıdan çıkmanın tek yolu önce içeri girmek. İçeri girmenin tek yolu bir kart.'],
      [N, 'Ziyaretçi kartı. Resepsiyona kimliğini bırakırsın, kime geldiğini söylersin, o kişi aşağı inip onaylar. Eda. Eda inerse bir kart alırsın. Sonra turnikeden çıkarsın. Deniz de seni “işten çıkarken” görür.'],
      [N, 'Ya da bir mesaj atarsın: “Toplantı uzadı, gelemiyorum.” Deniz kırılır. Ama bir şey görmez.'],
      [N, 'Ya da Deniz’i buraya çağırırsın. Bu masaya. Bu çaya. Ve her şeyi anlatırsın. On beş dakikada değil. Ama başlarsın.'],
      [N, 'Telefon titriyor. Deniz: “Lobidesin değil mi? Ben 5 dk!” Beş dakika. Nevzat Bey dört ay dayanmış. Sen beş dakika dayanabilir misin?']],
      ipucu: 'Bir yalanı korumak için yeni yalanlar gerekir. Her yeni yalan bir kişiyi daha işin içine sokar.',
      choices: [
        { t: 'Eda’yı ara: “Lobiye in, beni ziyaretçi olarak al. Beş dakikada.”', to: 'c2l', set: 'lobi_plan' },
        { t: 'Mesaj at: “Toplantı uzadı, çok özür dilerim. Akşam telafi.”', to: 'c2t', set: 'toplanti_yalan', guven: { deniz: -1 } },
        { t: 'Mesaj at: “Lobide değilim. Karşıdaki kafedeyim. Gel. Anlatacağım.”', to: 'c2i', set: ['deniz_bilir', 'itiraf3'], guven: { deniz: +1 } }] },

    c2l: { set: 'sokak', on: ['eda', 'deniz', 'sarp'], lines: [
      [N, 'Eda telefonu ikinci çalışta açıyor. Dinliyor. “Sen delisin” diyor. Sonra “iniyorum” diyor. Eda deliliğin en sadık müşterisidir.'],
      [N, 'Resepsiyonda kimliğini bırakıyorsun. Görevli genç bir çocuk, altı yıldır her sabah sana günaydın diyen çocuk. Bugün kimliğine bakıyor, sonra sana. “Ziyaretçi mi?” diyor. “Siz... ziyaretçi mi?”'],
      [N, 'Eda asansörden iniyor, nefes nefese. “Bu benim misafirim” diyor. Görevli bir kart uzatıyor. Beyaz. ZİYARETÇİ. İkinci kez bu hafta.'],
      ['eda', 'Bana bir hafta boyunca kahve alacaksın. Bir hafta değil. Bir ay. Hayır. Sonsuza kadar.'],
      [N, 'Turnikeye kartı basıyorsun. İçeri. Bip. İçeride on saniye duruyorsun. Lobide. Sonra dönüp kartı yeniden basıyorsun. Dışarı. Bip. Dünyanın en kısa mesaisi.'],
      [N, 'Cam kapı açılıyor. Deniz orada. Gülümsüyor, el sallıyor. Sen de el sallıyorsun. Kusursuz. Bir film sahnesi gibi. Deniz koşup sarılıyor.'],
      ['deniz', 'İşte! Ofisinin altında! Altı yılda ilk defa. Hadi, nerede yiyoruz? Bu tarafta bir yer biliyorum, bir arkadaş söyledi...'],
      [N, 'Tam o anda arkandan bir ses. Kravatlı, LinkedIn fotoğrafından fırlamış bir ses.'],
      ['sarp', '{ad}! Aa, iyi ki gördüm! Masanda bir koli kaldı, eşyaların. Burcu Hanım “gelirse versinler” dedi. Bir de... ergonomik sandalyenin ayarını sana sormak istiyordum, çok sert.'],
      [N, 'Deniz’in gülümsemesi yüzünde donuyor. Yavaşça Sarp’a dönüyor. Sonra sana. Sonra yine Sarp’a.'],
      ['deniz', 'Ne kolisi? Ne eşyası? “Gelirse” ne demek?'],
      [N, 'Sarp anlıyor. Kulakları kızarıyor, bu sefer kıpkırmızı, alarm lambası gibi. Eda arkada ellerini yüzüne kapatıyor. Lobide bir saksı palmiye, sessizce her şeyi izliyor.']],
      ipucu: 'Bir yalan yakalandığında en kötü şey yeni bir yalan değildir. En kötüsü, yakalayanın gözünde ne kadar süredir sürdüğünün belli olması.',
      choices: [
        { t: '“Deniz. Pazartesi çıkardılar. Sana söyleyemedim. Gel, anlatacağım.”', to: 'c2i', set: ['deniz_bilir', 'itiraf3'] },
        { t: '“Masa değiştirdim, eski masamda kalmış eşyalar. Sarp, sonra konuşuruz.”', to: 'c2y', set: 'yalan_buyur', guven: { deniz: -1 } },
        { t: 'Sarp’ı kolundan çekip kenara al. Deniz’e “bir dakika” de.', to: 'c2y', set: 'sarp_kenar' }] },

    c2t: { set: 'kafe', on: ['deniz', 'yusuf'], lines: [
      [N, 'Mesaj gidiyor. “Toplantı uzadı.” İki mavi tik. Deniz yazıyor. Siliyor. Yazıyor. Sonra tek kelime: “Peki.” Peki, bu dildeki en uzun kelime.'],
      [N, 'Rahatlıyorsun. Bir saniye. Sonra camdan dışarı bakıyorsun. Karşı kaldırımda biri var. Rulo çizimler. Laptop çantası. Rüzgârda dağılmış saç.'],
      [N, 'Deniz. Kristal Kule’nin önünde. Telefonuna bakıyor. Sonra başını kaldırıyor, etrafına bakıyor. Bir kafe arıyor. Öğle yemeğini tek başına yiyecek bir kafe.'],
      [N, 'Ve buraya bakıyor. Sıfırıncı Kat. Camı buğulu değil bugün. Güneş var. Cam kenarındaki masa çok iyi görünüyor.'],
      [N, 'Deniz karşıdan karşıya geçiyor. Kırmızıda. İstanbul’da herkes kırmızıda geçer. Kapının çanı çınlıyor.'],
      [N, 'Deniz içeri giriyor. Ve seni görüyor. Takım elbiseli, cam kenarında, önünde soğumuş bir çay, sabahtan beri oturduğu belli olan biri.'],
      [N, 'Kimse konuşmuyor. Yusuf süt köpürtücüyü kapatıyor. Köşede Nevzat Bey gazetesini yavaşça indiriyor. Bu sahneyi o da yaşamış olmalı. Yaşamamış. Hep korktuğu sahne bu.'],
      [N, 'Yusuf bir an sana bakıyor, sonra Deniz’e. Elindeki bezle tezgâhı silmeye başlıyor. Silinecek bir şey yok, tezgâh tertemiz. Yusuf yine de siliyor. Bazen insan bir yere bakmamak için bir şey siler.'],
      ['deniz', 'Toplantı. Uzadı. Burada mı?'],
      [N, 'Deniz’in sesi sakin. Çok sakin. Deniz bağırınca rahatlarsın, çünkü bağırmak geçer. Sakinlik geçmez.']],
      ipucu: 'Artık yalan değil, ne kadar süredir yalan söylediğin konuşulacak.',
      choices: [
        { t: '“Otur. Pazartesi çıkardılar. Her şeyi anlatacağım.”', to: 'c2i', set: ['deniz_bilir', 'itiraf3'] },
        { t: '“Müşteriyle buluşuyordum burada, şimdi gitti.”', to: 'c2y', set: 'yalan_buyur', guven: { deniz: -1 } }] },

    c2y: { set: 'sokak', on: ['deniz'], lines: [
      [N, 'Deniz sana bakıyor. Uzun. Bir iç mimar bir duvara bakar gibi: yük taşıyor mu, taşımıyor mu.', 'yalan_buyur'],
      ['deniz', 'Tamam. Peki. Sonra konuşuruz. Benim saat birde başka bir toplantım var. Yemek yemeyelim zaten. Aç değilim.', 'yalan_buyur'],
      [N, 'Sarp’ı lobinin köşesine çekiyorsun. “Bir şey söyleme” diyorsun, dişlerinin arasından. Sarp “tamam, tamam, özür dilerim” diyor. Ama geri döndüğünde Deniz yok.', 'sarp_kenar'],
      [N, 'Deniz kapının dışında. Kollarını kavuşturmuş. Rulo çizimler koltuğunun altında. Sana bakıyor ve hiçbir şey sormuyor. Sormamak, sormaktan beter.', 'sarp_kenar'],
      [N, 'Deniz metroya yürüyor. Sen arkasından. Yan yana değil. Bir adım geride. Maslak’ın rüzgârı aranızdan geçiyor, ikinizin de saçını dağıtıyor.'],
      [N, 'Metronun girişinde Deniz duruyor. Dönmüyor. “Akşam” diyor. “Akşam her şeyi anlatacaksın. Her şeyi.” Sonra merdivenlerden iniyor. Yürüyen merdiven onu yavaşça senden uzaklaştırıyor.'],
      [N, 'Tek başına kaldırımdasın. Telefon titriyor. Eda: “Ne oldu?? Sarp ağlıyor tuvalette.” Sarp bu hafta çok ağlıyor. Sarp’ın tuvaleti bir itiraf odası oldu.'],
      [N, 'Deniz bildi. Yarım ama bildi. Kafasında bir duvar yıkıldı ve yerine ne konacağına sen karar vereceksin. Bu akşam.']],
      next: 'c3' },

    c2i: { set: 'kafe', on: ['deniz', 'yusuf'], adim: 'm3_yan.deniz', lines: [
      [N, 'Deniz karşına oturuyor. Yusuf iki çay koyup tezgâhın en uzak köşesine çekiliyor, sırtı size dönük. Yusuf’un sırtı bile kibar.'],
      [N, 'Anlatıyorsun. Pazartesi. Davet. Boğaziçi odası. Peçete. Zarf. Kutu. Kaktüs. Yağmur. Sonra salı. Takım elbise. Bu kafe. Bugün.'],
      [N, 'Deniz dinliyor. Hiç sözünü kesmiyor. Sadece bir yerde, “peçete” dediğinde, gözleri doluyor. Peçete kısmı herkesi vuruyor. İK bunu bilseydi peçete koymazdı.'],
      ['deniz', 'Pazartesi akşam. Mercimek. Avize. Ben avizeyi anlatırken sen...'],
      [N, 'Cümleyi bitirmiyor. Bardağını iki eliyle tutuyor. Çay çok sıcak ama bırakmıyor.'],
      ['deniz', 'Neden söylemedin? Ben sana ne yaptım ki söylemedin?'],
      [N, 'Ne yaptı? Hiçbir şey. Avizeyi sevdi. Kaporayı çekti. Mutlu oldu. En zor yalanlar kimseye kötülük yapmamış birine söylenenlerdir.'],
      ['deniz', 'Bir daha. Bir daha böyle bir şeyi tek başına taşıma. Ben taşınamayacak bir şey değilim. Anladın mı?'],
      [N, 'Deniz elini masanın üstünde açıyor. Avucu yukarı. Bekliyor. Elini koyuyorsun. Deniz sıkıyor. Biraz fazla sıkıyor. Kızgınlık ve sevgi aynı kuvvetle.'],
      [N, 'Yusuf tezgâhtan dönmeden bir tabak simit gönderiyor. Masanın üstünden kayarak geliyor. Yusuf’un en büyük nezaketi: göz teması kurmadan simit.'],
      [N, 'Deniz bir lokma alıyor. Sonra gülüyor, gözleri hâlâ ıslak. “Kafe güzelmiş ama” diyor. “Işığı güzel.” Deniz ağlarken bile ışığa bakar.']],
      next: 'c3' },

    c3: { set: 'avukat_burosu', on: ['nermin'], delil: 'fesih', lines: [
      [N, 'Öğleden sonra dört. Şişli. Halaskargazi’de eski bir apartman, asansörü kafesli, kapısı gıcırtılı. Beşinci kat. Kapıda pirinç tabela: “Av. Nermin Tok. İş Hukuku.”'],
      [N, 'Nermin Hanım’ı Eda buldu. Eda’nın kuzeninin eski patronunun davasını kazanmış. Eda’nın referans ağı bir örümcek ağı gibi: her şey bir yere bağlı.', 'eda_bilir'],
      [N, 'Nermin Hanım’ı internette buldun. Yorumlarda biri yazmış: “Sert ama kazandırıyor.” Bir başkası: “Nane şekeri veriyor, çok iyi.” İkinci yorum seni ikna etti.', '!eda_bilir'],
      [N, 'Oda küçük. Dosyalar tavana kadar. Bir masa, iki sandalye, bir de pencerenin kenarında kurumuş bir sardunya. Odada nane kokusu var. Ve eski bir sigara kokusu, duvarlara sinmiş.'],
      [N, 'Nermin Hanım altmış yaşlarında. Kısa gri saç, okuma gözlüğü zincirli, siyah ceket. Önünde bir kâse nane şekeri. Sana uzatıyor. “Sigarayı bıraktım” diyor. “Yedi yıl oldu. Hâlâ şeker yiyorum.”'],
      ['nermin', 'Anlat bakalım. Kısa. Ben kısa severim. Uzun anlatanlar genelde kaybeder, çünkü hikâyeleri karışır.']],
      next: 'g3sira' },

    // Mini oyun (sıra): Nermin Hanım'a olanları sırayla anlat.
    g3sira: { set: 'avukat_burosu', on: ['nermin'], lines: [
      [N, 'Kısa anlatmak kolay. Sırayla anlatmak zor. Kafanda her şey aynı pazartesi sabahına yapışmış.']],
      ipucu: 'Bir mail, bir cevap, kapalı bir kapı, bir peçete, bir terfi, bir ilan. Takvim yalan söylemez.',
      oyun: { tur: 'sira', soru: 'Nermin Hanım’a olanları sırayla anlat. İlk olandan başla.', hata: 3,
        kartlar: ['12 Eylül: Hakan Bey’e iptalleri soran mail', '12 Eylül gece: “Yüz yüze konuşalım :)”', 'Pazar akşamı: Hakan ile Burcu kapalı kapıda',
          'Pazartesi 09.30: Boğaziçi odası, peçete', 'Pazartesi gece: Sarp ekip lideri', 'Çarşamba: aynı unvana acil ilan'],
        sonucMetni: { dogru: 'Nermin Hanım ilk defa başını kaldırıyor. “Hah” diyor. “Bu sıralama bir tesadüf değil.”', yanlis: 'Nermin Hanım elini kaldırıyor. “Dur. Takvimi ben kurarım. Sen sadece anlat.”' } },
      choices: [
        { t: 'Olanları sırayla anlattın. Nermin Hanım’ın kalemi oynadı.', to: 'g3kanit', sonuc: 'dogru', adim: 'm3_koz.sira' },
        { t: 'Olanları karışık anlattın. Nermin Hanım kendi takvimini kurdu.', to: 'g3kanit' }] },

    // Mini oyun (kanıt): neden sen? Elindekini göster. Eylül maili ya da iptal listesi 1. bölümde alındıysa görünür.
    g3kanit: { set: 'avukat_burosu', on: ['nermin'], lines: [
      ['nermin', 'Peki. Elinde ne var? Bana bir sebep göster. Bir kâğıt, bir mesaj, bir fotoğraf. Laf değil.']],
      ipucu: 'Okunmuş bir kâğıdı ikinci kez göstermek avukatı sıkar. Ona okumadığı bir sebep lazım.',
      oyun: { tur: 'kanit', kim: 'nermin', soru: 'Nermin Hanım’a ne gösteriyorsun?',
        esyalar: [
          { id: 'fesih', delil: 'fesih', sonuc: 'yanlis', tepki: 'Nermin Hanım: “Bunu okudum. Bana okuduğum şeyi gösterme. Okumadığımı göster.”' },
          { id: 'mail', delil: 'soru_maili', sonuc: 'dogru', tepki: 'Nermin Hanım ekrana eğiliyor. “Yüz yüze konuşalım, gülen yüz. Gece on biri on dört geçe.” Nane şekerini çatırdatmayı bırakıyor. “İşte bu.”' },
          { id: 'iptal', delil: 'iptal', sonuc: 'dogru', tepki: 'Nermin Hanım listeyi parmağıyla sayıyor. “Kırk bir. Otuz sekiz. Bu bir liste değil, bir sebep.”' },
          { id: 'ilan', delil: 'ilan', sonuc: 'yanlis', tepki: 'Nermin Hanım: “İlanı gördük, güzel. Pozisyon kalkmamış. Ama neden seni? O başka soru.”' },
          { id: 'kaktus', ad: 'Bütçe’nin fotoğrafı', t: 'Kaktüs. Altı yıldır masandaydı. Şimdi pencere kenarında.', sonuc: 'komik', tepki: 'Nermin Hanım fotoğrafa uzun uzun bakıyor. “Benim sardunyam da kurudu” diyor. “Bir dahakine kanıt getir.”' }],
        sonucMetni: { dogru: 'Bu dava bir tazminat davası olmaktan çıkıyor. Nermin Hanım bunu sana söylemiyor ama kalemi söylüyor.', yanlis: 'Nermin Hanım başını sallıyor. “Peki. Sebebi sonra buluruz. Ararsak buluruz.”', komik: 'Nermin Hanım gülmüyor. Ama nane şekeri kâsesini sana doğru itiyor.' } },
      choices: [
        { t: 'Nermin Hanım’a sebebi gösterdin.', to: 'g3nermin', sonuc: 'dogru', adim: 'm3_koz.kanit' },
        { t: 'Nermin Hanım’a kaktüsünün fotoğrafını gösterdin.', to: 'g3nermin', sonuc: 'komik' },
        { t: 'Nermin Hanım’a elindekini gösterdin. Yetmedi.', to: 'g3nermin' }] },

    // Nermin Hanım'la uzun, karşılıklı konuşma: avukat olarak değil.
    g3nermin: { set: 'avukat_burosu', on: ['nermin'], lines: [
      ['nermin', 'Dur. Kâğıtlara geçmeden bir şey soracağım. Avukat olarak değil. Kaç gündür uyumuyorsun?'],
      [N, 'Sayıyorsun. Pazartesi, salı, çarşamba. Parmakların bir türlü uykuya varmıyor.'],
      ['nermin', 'Belli. Gözlerinin altı Netra mavisi olmuş. Nane şekeri al. Uyutmaz ama oyalar.'],
      [N, 'Şeker eski, kâğıdı hışırdıyor. Nermin Hanım kendi şekerini çatırdatıyor. Yedi yıl önce sigarayı bırakmış, yerine bunu koymuş.'],
      ['nermin', 'Nişanlın var dedin. O ne diyor bu işe?'],
      ['nermin', 'Biliyor demek. İyi. Davalar evde kazanılır, adliyede sadece imzalanır.', 'deniz_bilir'],
      [N, 'Bir şey demiyorsun. Nermin Hanım gözlüğünün üstünden bakıyor. Uzun.', '!deniz_bilir'],
      ['nermin', 'Bilmiyor. Anladım. Bak, karşı taraf her şeyi öğrenecek. Evdeki en son öğrenirse, en çok o kızar.', '!deniz_bilir'],
      ['nermin', 'Annen, baban? Onlar?'],
      [N, 'Annen her akşam sekizde arar. Bu akşam da arayacak. Saat şu an dört buçuk.'],
      ['nermin', 'Bu işin en zor yeri arabulucu değil, mahkeme hiç değil. Pazar kahvaltısı. Hazır ol.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Sağ olun.', y: 1, ifade: 'gulumse', cevap: 'Teşekkür etme. Faturaya yazıyorum.' }, { t: '(şekeri al)', y: 0 }, { t: 'Uyurum ben.', y: -1, ifade: 'saskin', cevap: 'Herkes öyle der. Sonra gece üçte bana mesaj atar.' }] }],
      ipucu: 'Avukatına da bir soru sorabilirsin. Cevabı faturaya yazılmaz.',
      choices: [
        { t: '“Siz ilk davanızda kime söylemiştiniz?”', to: 'g3nermin2', set: 'g3_nermin_sor' },
        { t: '“Hazırım.”', to: 'g3nermin2', set: 'g3_nermin_hazir' },
        { t: '“Kâğıtlara dönelim.”', to: 'g3nermin2', set: 'g3_nermin_is' }] },

    g3nermin2: { set: 'avukat_burosu', on: ['nermin'], lines: [
      ['nermin', 'İlk davam kendi davamdı. Kendi patronuma açtım. Otuz bir yaşındaydım. Babam bir ay benimle konuşmadı.', 'g3_nermin_sor'],
      [N, 'Nermin Hanım şeker kâğıdını katlıyor. Bir kere. İki kere. Sonra cümlenin devamını katlayıp cebine koyuyor gibi susuyor.', 'g3_nermin_sor'],
      ['nermin', 'Kazandım. Babam da sonra konuştu. Bir ay geç. Ama konuştu. Sen bir ay bekleme.', 'g3_nermin_sor'],
      ['nermin', 'Hazır olan bunu söylemez. Hazır olan susar ve gelir. Neyse. Gelmişsin.', 'g3_nermin_hazir'],
      [N, 'Nermin Hanım bunu söylerken ilk defa gülümsüyor. Gülümsemesi kısa ve keskin. Bir imza gibi.', 'g3_nermin_hazir'],
      ['nermin', 'Haklısın. Saatle çalışmıyorum ama saatim kıymetli. Kâğıtları ver.', 'g3_nermin_is'],
      [N, 'Nermin Hanım’ın eli uzanıyor. Senin elin de. Kâğıtlar masanın ortasında buluşuyor.']],
      next: 'c3b' },

    c3b: { set: 'avukat_burosu', on: ['nermin'], lines: [
      [N, 'Anlatıyorsun. Kısa. Nermin Hanım hiç not almıyor. Sadece dinliyor ve nane şekerini dişlerinin arasında çatırdatıyor.'],
      ['nermin', 'Kaç kişi çalışıyor o şirkette? Otuzdan fazla mı?'],
      [N, '“Dört yüz” diyorsun. Nermin Hanım başını sallıyor. “Kaç yıl?” “Altı yıl dört ay.” Başını yine sallıyor. Sanki bir sınav kâğıdında doğru şıkları işaretliyor.'],
      ['nermin', 'Güzel. Otuz işçi üstü, altı ay üstü kıdem. İşe iade davası açabilirsin. Ama önce arabulucu. Zorunlu. Fesihten itibaren bir ay içinde başvuracaksın. Bir gün bile geçerse kapı kapanır.'],
      [N, 'Fesih yazısını uzatıyorsun. Nermin Hanım gözlüğünü takıp okuyor. “Yeniden yapılanma” kısmında duruyor ve güler gibi bir ses çıkarıyor. Gülmüyor. Sadece ses.'],
      [N, 'Nermin Hanım kâğıdı çeviriyor, arkasına bakıyor. Boş. Ön yüzüne dönüyor. İmzalara bakıyor. Hakan Akın. Burcu Tezel. İki imza, bir mavi kalem. Aynı kalem. Netra logolu.'],
      ['nermin', 'Tebliğ aldım dediğin yer burası mı? Başka bir şey imzalamadın, değil mi? İbraname, ikale, “her şeyimi aldım” diye bir kâğıt? İmzaladıysan şimdi söyle, ağlayacaksan burada ağla.'],
      [N, '“İmzalamadım” diyorsun. Nermin Hanım nane şekerini çatırdatıyor. “Aferin” diyor. Bir avukattan duyduğun ilk aferin. Bir öğretmenden duymuş gibi seviniyorsun.'],
      ['nermin', 'Yeniden yapılanma. Herkes bunu yazar. Ama yeniden yapılanmanın bir kuralı var: o pozisyon gerçekten kalkacak. Yerine kimse alınmayacak. İşveren bunu ispat etmek zorunda.'],
      [N, 'Telefonunu çıkarıp ilanı gösteriyorsun. Nermin Hanım ekrana yaklaşıyor. Gözlüğünü indiriyor. Ekranı büyütüyor. Tarih. Saat. Unvan.', 'delil_ilan'],
      ['nermin', 'Hah. Bak bu güzel. Bunu saklıyorsun, değil mi? Tarihli? Bunu bir arkadaşına da gönder, iki yerde dursun. Bu ilan, onların yazısının yalan olduğunu söylüyor.', 'delil_ilan'],
      [N, 'İlanı anlatıyorsun ama göstermiyorsun. Nermin Hanım kaşlarını çatıyor. “Görmediğim şey yok” diyor. “Bulacaksın. İlanlar silinir. Silinmeden bul.”', '!delil_ilan'],
      [N, 'Nermin Hanım arkasına yaslanıyor. Nane şekerinin kâğıdını ufak ufak katlıyor, minicik bir kare yapıyor.'],
      ['nermin', 'Şimdi önemli soru. Ne istiyorsun? Geri dönmek mi? Para mı? Yoksa başka bir şey mi? Çünkü bu üçü için üç ayrı yol var ve ben hepsini aynı anda yürüyemem.']],
      ipucu: 'Avukatın bir yol seçer, sen bir hedef seçersin. Hedefin, masada senin ne kadar sert olacağını belirleyecek.',
      choices: [
        { t: '“İşe iade isteyelim. Geri dönmek istemesem bile, haklı olduğumu yazsınlar.”', to: 'c4', set: 'strateji_iade' },
        { t: '“Hakkım neyse. Kıdem, ihbar, fark. Temiz bitsin.”', to: 'c4', set: 'strateji_alacak' },
        { t: '“Önce pazarlık. Dava son çare. Kavgayı sevmem.”', to: 'c4', set: 'strateji_pazarlik' }] },

    c4: { set: 'avukat_burosu', on: ['nermin'], lines: [
      ['nermin', 'İşe iade. Güzel. Sert yol. İşe iade kazanırsan şirket seni ya geri alır ya da dört ila sekiz aylık ek tazminat öder. Genelde öderler. Kimse kovduğunu geri istemez.', 'strateji_iade'],
      ['nermin', 'Alacak. Mantıklı. Ama şirketin teklifi zaten bunun üstünde. O iki maaş ne için? Sus diye. Susacak mısın? Sus payı alacaksan bari pahalı sus.', 'strateji_alacak'],
      ['nermin', 'Pazarlık. Herkes onu ister. Ama pazarlık için masada bir şeyin olması lazım. Elinde bir şey yoksa pazarlık değil, dilenmek olur. Kusura bakma, açık konuşurum.', 'strateji_pazarlik'],
      [N, 'Nermin Hanım nane şekerinin kâğıdını bırakıp sana bakıyor. Gözlüğünün üstünden. Bu bakış avukat bakışı değil. Anne bakışı. Yaramazlık yapmış bir çocuğa bakan anne.'],
      ['nermin', 'Bir şey aldın mı şirketten? Dosya, mail, belge? Sakın yalan söyleme. Bana yalan söyleyen müvekkil, karşı tarafın avukatına hediye paketidir.'],
      [N, 'Kişisel mailine attığın şeyi düşünüyorsun. Sunucunun kaydı. Burcu Hanım’ın “hassasiyetinizi rica ederiz” cümlesi.', 'dosya_mail'],
      [N, 'Telefonundaki fotoğrafları düşünüyorsun. Eğri, ama okunuyor. Ekran fotoğrafı iz bırakmaz. Değil mi? Değil mi?', 'dosya_foto'],
      [N, 'Hiçbir şey almadın. Kafanda kırk bir, otuz sekiz ve bir gülen yüz var. Akıl dosya sayılmaz. Değil mi?', 'dosya_yok'],
      [N, 'Bir de eylül maili var. Hakan Bey’in o pazartesi sabahki yüzü. Bir saniyelik donma. “Ne alaka.”', 'mail_ima'],
      [N, 'Nermin Hanım’ın masasında bir fotoğraf çerçevesi var. Ters dönmüş. Kimin fotoğrafı olduğunu göremiyorsun. Avukatlar bazı şeyleri ters çevirir, müvekkil görmesin diye. Ya da kendileri görmesin diye.'],
      ['nermin', 'Bir de şunu bil. Şirketler bu davalarda ilk önce senin ne aldığını arar. Bir dosya, bir mail. Bulurlarsa “sadakatsiz çalışan” derler, haklı fesih derler, tazminatını bile tartışmaya açarlar. O yüzden doğruyu bana söyle.'],
      ['nermin', 'Bir de şunu söyle: neden seni? Altı yıl, iyi performans, kimse şikâyet etmemiş. Neden pazartesi sabahı senin adın o listede? Bir sebep var. Hep bir sebep vardır.'],
      [N, 'Nermin Hanım sana bakıyor ve bekliyor. Odanın sessizliğinde sokaktan bir ambulans geçiyor. Nermin Hanım’ın sardunyası pencerede, kurumuş ama dik.'],
      [N, 'Hakan Bey’in iptallerini anlatırsan, bu dava bir tazminat davası olmaktan çıkar. Başka bir şey olur. Daha büyük. Daha tehlikeli. Belki daha doğru.']],
      ipucu: 'Avukatın bilmediği şeyi savunamaz. Ama bildiği her şeyi de masaya koymak zorunda kalabilir.',
      choices: [
        { t: 'Her şeyi anlat. Eylül maili, iptaller, prim, beyaz araba.', to: 'c4r', set: 'nermin_her_sey', adim: 'm3_koz.anlat' },
        { t: 'Sadece fesihi anlat. İptaller konusu “belki”, şimdilik.', to: 'c4r', set: 'nermin_az' }] },

    c4r: { set: 'ev', route: [['deniz_bilir', 'c5'], ['', 'c4y']] },

    c4y: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Akşam. Ev. Deniz mutfakta. Bu akşam mercimek yok. Masada iki tabak makarna, ikisi de dokunulmamış. Deniz kollarını kavuşturmuş, sandalyesinde dimdik.'],
      [N, 'Deniz yarım biliyor. Lobide, Sarp’ın ağzından. Koli, eşya, “gelirse.” Bütün öğleden sonra o üç kelimeyi kafasında çevirmiş. Yüzünden belli.', 'yalan_buyur'],
      [N, 'Deniz kapıdan girince sana bakmadan mutfağa geçti. Kolinin kim tarafından, neden “gelirse” verileceğini anlamaya çalışıyor. Sarp’ı kenara çektiğin o bir dakika, Deniz’in kafasında bir saat oldu.', 'sarp_kenar'],
      [N, 'Deniz hiçbir şey bilmiyor. Ama telefonda “toplantı uzadı” mesajından sonra bir şey kırıldı. Sonra kafede seni gördü. Takım elbiseli, saat on ikide, bir çay bardağının arkasında.', 'toplanti_yalan'],
      ['deniz', 'Bak. Ben aptal değilim. İç mimarım. Bir duvarın arkasında boru var mı, vurunca anlarım. Şu an sana vuruyorum. Bomboş bir ses geliyor.'],
      ['deniz', 'Anlat. Baştan. Pazartesiden. Ve bir şeyi atlarsan bilirim. Atlama.'],
      [N, 'Pazartesi akşamı mercimek vardı. Avize fotoğrafları vardı. Bu akşam sadece soğuyan bir makarna ve Deniz’in kavuşturulmuş kolları var. Kollar bir duvar gibi. Kapısı sende.'],
      [N, 'Masa değiştirme hikâyesi hâlâ cebinde. Sarp’ın karıştırdığını söyleyebilirsin. Koli eski masadanmış. Mantıklı. Neredeyse.']],
      ipucu: 'Yakalanmış bir yalanı savunmak, yeni bir yalan söylemekten daha pahalıdır. Faturayı ikiniz birden ödersiniz.',
      choices: [
        { t: 'Anlat. Hepsini. Peçeteden kaktüse.', to: 'c5', set: ['deniz_bilir', 'itiraf3'], guven: { deniz: +1 } },
        { t: '“Sarp karıştırdı. Masa değişti, koli eski masadan.” Diren.', to: 'c5', set: 'yalan_inat', guven: { deniz: -1 } }] },

    c5: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Anlatıyorsun. Nermin Hanım ilk defa bir not defteri çıkarıyor. Yazıyor. Kırk bir. Otuz sekiz. Prim. Hakan. Araba. Sonra kalemini bırakıyor.', 'nermin_her_sey'],
      ['nermin', 'Şimdi anladım. Bu bir yeniden yapılanma değil. Bu bir susturma. Ama dikkat et. Bu tür davada en çok sana zarar verebilecek şey, senin şirketten aldığın şeydir. Bir şey aldıysan bana getir. Kimseye gösterme.', 'nermin_her_sey'],
      [N, 'Nermin Hanım başını sallıyor. “Peki” diyor. “Fesih. Basit. Ama bir şey saklıyorsun, belli. Hazır olduğunda söylersin. Geç kalmadan.”', 'nermin_az'],
      [N, 'Nermin Hanım ücretini söylüyor. Kazanılanın yüzde on beşi, önden bir şey yok. “Kaybedersek kahvemi içersin, o kadar” diyor. Vekâletname için noter. Cuma.'],
      [N, 'Akşam. Ev. Deniz ocağın başında. Bu akşam yine bir şey pişiyor ama ne olduğu belli değil. Deniz düşünürken yemek yapar, yemek de onun düşüncelerine göre olur.'],
      [N, 'Deniz bugün kafeden döndü ve bütün öğleden sonra bir şey çizmiş. Masada bir eskiz. Sıfırıncı Kat. Duvar yıkılmış, tezgâh çevrilmiş, pencerenin önüne uzun bir bar. Altında küçük harfle: “sadece hayal.”', 'kafe_fikir'],
      [N, 'Deniz bugün kafeden döndü ve hiçbir şey çizmedi. Sadece sana sarıldı. Uzun. Kapının girişinde, ayakkabılarınız daha ayağınızdayken.', 'deniz_bas'],
      [N, 'Deniz öğlen kafede öğrendi. Sonra işine döndü, toplantısına girdi, sundu. Şimdi karşında. Kafedeki yumuşaklık biraz gitmiş, yerine yorgun bir netlik gelmiş.', 'itiraf3'],
      [N, 'Deniz bir şey sormuyor. Bir şey bilmiyor. Sadece öğlen sana inanmayan bir yüzle baktı ve akşam aynı yüzle tabağına bakıyor. Masa değiştirme hikâyesi ikinizin arasında, bir tuz kabı gibi duruyor.', 'yalan_inat'],
      ['deniz', 'Ben bugün bir şey düşündüm. Biz bu düğünü neden yapıyoruz? Avize için mi? Annemler için mi? Yoksa birbirimiz için mi? Birbirimiz içinse, her şeyi birbirimize söylemeliyiz.', 'deniz_bilir'],
      [N, 'Deniz’e Nermin Hanım’ı anlatıyorsun. Nane şekerini, kurumuş sardunyayı, “sus payı alacaksan bari pahalı sus” cümlesini. Deniz o cümlede gülümsüyor. Ufacık.', 'deniz_bilir'],
      [N, 'Saat sekiz. Telefon. Annen. Haberler bitti. Telefon masanın üstünde titriyor, Deniz’in tabağının yanında. İkiniz de ekrana bakıyorsunuz. “Annem” yazıyor, yanında bir gül emojisi.'],
      [N, 'Açıyorsun. Annenin sesi her zamanki gibi yüksek. Arkada babanın televizyonu. Bir yarışma programı. Biri bir şey kazanmış, alkış.'],
      ['anne', 'Nasılsın {evlat}? Bu hafta hiç aramadın. Selin’in terfisini gördün mü? Teyzen dün akşam yine aradı. “Seninki ne zaman müdür olacak” dedi. Ben de “olacak” dedim. Değil mi?'],
      [N, 'Deniz sana bakıyor. Bir şey demiyor. Ama bakışı bir soru. Bu evde artık yalan yok mu? Yoksa sadece Deniz’e mi yok?']],
      ipucu: 'Annene söylenen her şey Bursa’da bir sofraya oturur. Söylenmeyen her şey de oturur. Ama daha geç.',
      sure: 10,
      choices: [
        { t: '“Anne. Pazartesi işten çıkardılar. Ama iyiyim. Gerçekten.”', to: 'c6', set: 'anne_bilir', guven: { anne: +1 } },
        { t: '“Olacak anne. Merak etme.” Konuyu Selin’e çevir.', to: 'c6', set: 'anne_bilmez', varsayilan: true },
        { t: '“Şirkette değişiklikler var anne. Belki iş değiştiririm.”', to: 'c6', set: 'anne_yarim' }] },

    c6: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Telefonun öbür ucunda sessizlik. Babanın televizyonu kısılıyor. Annen “Kasım, kıs şunu” diyor. Sonra sana: “Ne demek çıkardılar?”', 'anne_bilir'],
      ['anne', 'Yemeğini yiyor musun? Paran var mı? Ben sana gönderirim. Baban emekli ikramiyesini daha harcamadı. Eve gel. Bursa’ya gel. Bir süre burada kal.', 'anne_bilir'],
      [N, 'Annen ağlamıyor. Annen ağlamaz. Ama cümleleri hızlanıyor, birbirine çarpıyor. Annenin endişesi hız olarak çıkar. Sonra telefonda babanın sesi. Ahizeyi almış.', 'anne_bilir'],
      [N, 'Baban sadece bir şey söylüyor: “İyi. Kötü yerden kurtulmuşsun.” Sonra telefonu annene geri veriyor. Baban kırk yıl tekstil fabrikasında çalıştı. Kötü yeri bilir.', 'anne_bilir'],
      ['anne', 'Olur olur. Biliyorum. Sen akıllısın. Selin de akıllı ama sen daha akıllısın. Teyzene söylemiyorum ama.', 'anne_bilmez'],
      [N, 'Annen Selin’i anlatıyor. On dakika. Rozet, ofis, maaş. Sen “hı hı” diyorsun. Deniz karşıda, tabağına bakıyor. Bu “hı hı”ları pazartesi akşamından tanıyor.', 'anne_bilmez'],
      ['anne', 'Değişiklik mi? Ne değişikliği? Daha iyi bir yere mi? Daha çok maaş mı? İyi, iyi. Ama devlet olsa daha iyiydi. Hep diyorum.', 'anne_yarim'],
      [N, 'Annen “değişiklik” kelimesini kendine göre boyuyor. Yukarı doğru. Annenin kafasında her değişiklik terfidir. Bu da bir tür sevgi.', 'anne_yarim'],
      [N, 'Telefon kapanıyor. Deniz bulaşıkları topluyor. Sen yardım ediyorsun. Su sesi. Tabak sesi. İki kişinin bir şey konuşmadan yan yana iş yapma sesi. Bu da bir dil.'],
      [N, 'Deniz bulaşık makinesini kapatıyor ve sana dönüyor. “Annene ne dedin, duymadım” diyor. Duymuş. Deniz her şeyi duyar ama duymamış gibi yaparak sana ikinci bir şans verir.'],
      [N, 'Balkona çıkıyorsunuz. Kasım ayazı. Deniz montunu sana veriyor, kendisi battaniyeye sarılıyor. Aşağıda bir simitçi son simitlerini satmaya çalışıyor. Akşam simidi, hayatın en indirimli şeyi.'],
      ['deniz', 'Bugün işte biri bana sordu, “Nişanlın ne iş yapıyor?” diye. Bir an durdum. Sonra “Excel’le konuşuyor” dedim. Güldüler. Ama doğru, değil mi? Hâlâ konuşuyorsun.', 'deniz_bilir'],
      ['deniz', 'Bugün işte biri bana sordu, “Nişanlın ne iş yapıyor?” diye. “Plazada” dedim. Sonra bir an durdum. Bilmiyormuşum gibi hissettim. Bilmiyor muyum?', '!deniz_bilir'],
      [N, 'Cevap vermiyorsun. Deniz de beklemiyor. Simitçi son simidini satıyor ve tablasını başına koyup yokuştan iniyor. Hasanpaşa’nın sokak lambaları yanıp sönüyor.'],
      [N, 'Saat on bir buçuk. Yatmak üzeresin. Telefon çalıyor. Kayıtlı olmayan bir numara. Sabit hat değil, cep. Bir an açmamayı düşünüyorsun.'],
      [N, 'Açıyorsun. Bir ses. Radyo spikeri sesi. Tanıdık. Gümüş saçlı bir ses.'],
      ['hakan', '{ad}? Hakan. Geç oldu, kusura bakma. Bak... Bir kahve içelim mi? Aramızda. İş dışında. Cumartesi sabah, Beşiktaş iskelesinde. Ben vapura binerim zaten, oradan Kadıköy’e. On gibi?'],
      [N, 'Aramızda. İş dışında. Hakan Bey’in ağzından çıkan en tehlikeli iki ifade. Deniz yatak odasının kapısından bakıyor. “Kim?” diye soruyor, dudaklarıyla.'],
      ['hakan', 'Düşün. Yarın yaz. Bir de... Avukatlarla falan uğraşma. Gerek yok. Biz bir aileyiz. Aile kendi arasında çözer.'],
      [N, 'Telefon kapanıyor. Avukat. Hakan Bey avukattan bahsetti. Sen kimseye avukattan bahsetmedin. Bugün öğleden sonra gittin. Saat dörtte. Kim söyledi? Nasıl bildi?']],
      son: true,
      gelecek: 'Gelecek bölüm: Eski Patronla Vapur. Cumartesi sabahı Beşiktaş iskelesi. Hakan Bey kot pantolon giymiş, iki simit almış, gülümsüyor. Vapur yarım saat sürer. Yarım saatte bir insan ne söyleyebilir? Ve sen bu sefer kaydediyor musun?' }
  }
};
