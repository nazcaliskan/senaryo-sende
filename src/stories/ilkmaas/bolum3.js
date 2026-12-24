import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Sezonluk dizi · Bölüm 3: "Yedinci Sayfa"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: ofis (ofis, Demlik), sokak (Galata Köprüsü, öğlen), kafe (Köşe Kahve), ev (akşam yemeği).
// Okunan önceki bayraklar: fikir_tolga / fikir_kaan / fikir_defne, arda_fikir / arda_sir / arda_parlak, kredi_ben / kredi_defne / kredi_takim,
//   yazici_gordu, hata_ustlen / hata_inkar / hata_saka, gece_kaan / gece_arda / gece_ev, kpss_kayit / kpss_ertele / kpss_ret,
//   anneye_yalan / anneye_durust, merdiven_birlikte / merdiven_yaris, nurten_dinle, feride_nine / feride_genc / feride_tat.
// Delil: yazim_hatasi (s0 düğümüyle, herkes alır).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   hata_soyle / hata_sus                    Feride'nin önünde "bu hata yalnızca kâğıtta vardı" dedin mi
//   itiraf_arda / sakla_arda / kimseye        Kaan'ın "kime anlattın" sorusu (itiraf_arda yalnızca arda_fikir ile)
//   kimseye_yalan                             (yeni, mantık turu) arda_fikir varken "kimseye" demek: yalan
//   defne_savun / defne_sor / defne_sus       Tolga, Defne'nin kuzenini ortaya atınca
//   ittifak / tek_basina / ittifak_sart       Defne'nin ortaklık teklifi
//   arda_inan / arda_suphe / arda_foto        Arda'nın anlattıkları (arda_foto: fotoğrafları bulmaya söz verdi; 6. bölümde getirir)
//   nurten_kayit / nurten_dedikodu / selmaya_git   Nurten Abla'yla
//   bes_kopya / kaan_sor_geri / kaan_guven    Kaan'ın "sen mi yaptın" sorusu (bes_kopya yalnızca yazici_gordu ile)
//   sofra_dogru / sofra_parlak / sofra_sevgi  dayının sofrası
//   mesaj_kaan / mesaj_arda / mesaj_defne     gecenin mesajı
// Kanon: Parlak'ın sunumu "Bekle, Demlensin"; Feride'ye perşembe gecesi saat onda gösterildi. Dosya adı (Defne'nin kuzeninden):
//   "Yalinkat_On_Sunum_v3_tarama" — sızan şey basılı v3'ün taranmış/fotoğraflanmış hâli.

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR: g3soguk soğuk açılış (yedinci sayfa) -> s0 · s1b süreli karar (varsayılan: kalemi uzat)
//   g3ara gece boş ofiste kâğıt izleri (ara; ofis plakası) · g3anne annenle yazışma (sohbet) · s7b bölündü (s7c): g3sevgi balkonda Sevgi (uzun konuşma)
//   Yeni bayraklar (sonraki bölümler kullanmaz): g3_sevgi_kadro / g3_sevgi_ajans / g3_sevgi_sus
export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Çay Ocağı için “Demini bekle” fikri doğdu. Sunum sabaha basıldı.'],
    ['Fikri Köşe Kahve’de Arda’ya anlattın.', 'arda_fikir'],
    ['Baskı gecesi yazıcının ekranında bir an “misafir” yazısını gördün.', 'yazici_gordu'],
    ['Basılı kopyada bir yazım hatası vardı: “Yalnıkat.” Hatayı üstlendin.', 'hata_ustlen'],
    ['Basılı kopyada bir yazım hatası vardı: “Yalnıkat.” “Ben öyle yazmadım” dedin.', 'hata_inkar'],
    ['Annene KPSS’ye kaydolmayacağını söyledin.', 'kpss_ret']],
  gorevler: [
    { id: 'i3_sizinti', ad: 'Yedinci sayfa', alt: 'Fikrin rakip ajansın sunumunda çıktı, hatasıyla birlikte. Sızıntı kimden?',
      adimlar: [{ id: 'hata', ad: 'Hatanın sırrını söyle' }, { id: 'durust', ad: 'Bildiğini saklama' }, { id: 'ofis', ad: 'Gece ofiste izleri ara' },
        { id: 'turnike', ad: 'Turnike kaydını iste' }, { id: 'anne', ad: 'Annenle sofrayı kurtar' }], gerek: 3,
      odul: { guven: { kaan: +1 }, not: 'Kaan sana daha çok güveniyor · ipucu: sızan kâğıt ekrandan değil, yazıcıdan çıktı.' } }],
  nodes: {
    g3soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Bir sunum dosyası, rakip ajansın logosuyla. Yedinci sayfa.'],
      [N, 'Büyük harflerle bir slogan. Ve sloganın içinde bir kelime: YALNIKAT.'],
      [N, 'Bu hatayı daha önce bir kere gördün. Kendi ajansında, kendi sayfanda, perşembe gecesi.'],
      [N, 'Şimdi o sayfa Feride Hanım’ın elinde. Ve Feride Hanım gülmüyor.']],
      next: 's0' },

    // Mini oyun (ara): gece boş ofiste kâğıt izleri.
    g3ara: { set: 'ofis', mood: 'gece', lines: [
      [N, 'Ofis boşalmış. Brif yazıcının üstünde, gözleri yarı açık. Kaan camlı odada, ışığı yanık.'],
      [N, 'Perşembe gecesi bu ofiste bir kâğıt doğdu, bir kâğıt kayboldu. Kâğıtlar iz bırakır.']],
      ipucu: 'Ekrandaki dosya ile basılı kâğıt aynı değil. Farkı nerede bulursun?',
      oyun: { tur: 'ara', soru: 'Perşembe gecesinden kalan izleri bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'buyuk_saksi', ad: 'Büyük saksının arkası', t: 'Buruşuk “satmaz” kâğıtlarının arasında bir çıktı: yedinci sayfanın eski hâli, “Yalnız” doğru yazılmış. Hata ilk taslakta yok.' },
          { yer: 'cam_oda', ad: 'Camlı toplantı odası', t: 'Masada perşembeden kalan çay halkaları. Dört bardak. O gece burada dört kişi oturmuş, biri erken kalkmış.' },
          { yer: 'kolon', ad: 'Beton kolon', t: 'Tolga’nın sökülen tabelasının yerinde yeni bir kâğıt: “Fikirler merdivende gelir. Sızıntılar asansörde.” Asansör yok ki.' },
          { yer: 'saksi', ad: 'Pencere önündeki saksı', bos: true, t: 'Kaktüs. Not hâlâ yerinde: “Sulamayın.” Bu ofiste kurallara uyan tek canlı kaktüs.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Karaköy’ün ışıkları. Karşıda Parlak Ajans’ın tabelası yanıp sönüyor. İnadına parlak.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda kedi tüyü, çay lekesi, bir de senin gölgen. Hiçbiri konuşmuyor.' }],
        sonucMetni: { tamam: 'Doğru yazılmış bir taslak, dört bardak, bir şaka. Hata dosyada değil, kâğıtta doğmuş.', eksik: 'Kaan camlı odadan çıkıyor. Aramayı yarına bırakıyorsun.' } },
      choices: [
        { t: 'Kâğıt izlerini buldun.', to: 's6', sonuc: 'tamam', adim: 'i3_sizinti.ofis' },
        { t: 'Ofiste biraz dolaştın.', to: 's6' }] },

    // Mini oyun (sohbet): eve giderken annen yazıyor.
    g3anne: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Eve yürürken telefon titriyor. Annen. Büyük harfler yok, ünlem yok. Bu sakinlik iyiye işaret değil.']],
      ipucu: 'Annenin asıl haberi hep son mesajdadır.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Annen yazıyor. Akşam misafir var.', akis: [
        ['anne', 'eve gelirken ekmek al'],
        ['anne', 'iki tane'],
        { secenek: [
          { t: 'Neden iki? Kim geliyor?', y: 1, cevap: [['anne', 'dayın. sevgi de geliyor'], ['anne', 'belediyeden. kadrolu']] },
          { t: 'Tamam.', y: 0, cevap: [['anne', 'tamam deme. üç al']] },
          { t: 'Çok yorgunum anne.', y: -1, cevap: [['anne', 'ekmek almak yormaz. yorgunluk o kat da çıkar']] }] },
        ['anne', 'dayın iş soracak. ne diyeceğini düşün'],
        { secenek: [
          { t: 'Doğruyu söylerim.', y: 1, cevap: [['anne', 'doğruyu söyle ama yumuşak söyle'], ['anne', 'dayın yumuşak sever']] },
          { t: 'Her şey yolunda derim.', y: 0, cevap: [['anne', 'ben de öyle dedim zaten']] },
          { t: 'Dayıma ne?', y: -1, cevap: [['anne', 'dayına çok şey. dayın seni tapuya sokacaktı']] }] },
        ['anne', 'bi de düzgün giyin. o tilkili tişörtü giyme'],
        { secenek: [
          { t: 'O tişört benim şansım.', y: 1, cevap: [['anne', 'şansın dolapta kalsın bu akşam']] },
          { t: 'Hangi tilkili tişört?', y: 0, cevap: [['anne', 'bilirsin hangisi. arda’nın çizdiği']] }] }],
        sonucMetni: { iyi: 'Annen bir ekmek emojisi atıyor. Üç tane. Mesaj anlaşıldı.', orta: 'Annen “görüşürüz” yazıyor. Görüşeceksiniz. Dayınla birlikte.', kotu: 'Annen arıyor. Açıyorsun. On dakika ekmek konuşuyorsunuz.' } },
      choices: [
        { t: 'Annenle akşamı planladın.', to: 's7', sonuc: 'iyi', adim: 'i3_sizinti.anne' },
        { t: 'Ekmekleri aldın.', to: 's7' }] },

    // Uzun, karşılıklı konuşma: yemekten sonra balkonda Sevgi.
    g3sevgi: { set: 'ev', mood: 'gece', on: ['sevgi'], tepki: [
      { satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme! Bir sandalye için on yedi imza. Ben saydım.' }, { t: '(gülümse)', y: 0 }, { t: 'Abartıyorsun.', y: -1, ifade: 'saskin', cevap: 'Gel bir gün, sen say.' }] },
      { satir: 9, secenekler: [{ t: 'Sen de mutlu musun?', y: 1, cevap: 'Sorma. Sorarsan cevap vermem gerekir.' }, { t: '(sus)', y: 0 }, { t: 'Ben öyle yaşayamam.', y: -1, cevap: 'Herkes öyle der. Sonra on yedi imza atar.' }] }],
      lines: [
      [N, 'Baklavadan sonra Sevgi seni balkona çekiyor. Elinde iki bardak çay, birini uzatıyor. İçeriden dayının kahkahası geliyor.'],
      ['sevgi', 'Kurtuldun mu? Dayım tapu anlatmaya başladı. Bir saat daha sürer.'],
      [N, '“Sen belediyede ne yapıyorsun gerçekten?” diyorsun.'],
      ['sevgi', 'Sandalye taşıyorum. Kâğıt üstünde değil, gerçekten. Bir sandalye bir masadan öbürüne geçecekse on yedi imza lazım.'],
      [N, 'Çayından bir yudum alıyorsun. Karaköy’de bir sandalye taşımak için bir kedinin izni yeter.'],
      ['sevgi', 'Sen anlat. Reklamcılık nasıl? Annen “büyük bir müşteri” diyor. Çok gururlu.'],
      [N, '“Büyük müşteri bir çay ocağı” diyorsun. “Ama büyük bir çay ocağı.”'],
      ['sevgi', 'Çay ocağı mı? Bizim katın çay ocağı da büyük. Müdürün yarısı orada geçiyor.'],
      [N, 'İkiniz de gülüyorsunuz. Sevgi bardağı korkuluğa dayıyor, sokağa bakıyor.'],
      ['sevgi', 'Ama mutlusun gibi. Yorgun ama mutlu. Ben mutlu değilim ama yorgun da değilim. Kadro böyle bir şey.'],
      [N, 'Sevgi bunu gülerek söylüyor. Gülmesi bir an aksıyor. Sonra çayını bitirip sana dönüyor.'],
      ['sevgi', 'Annen beni örnek gösteriyor, biliyorum. Sana ne demem gerekiyor? “Gel kadroya”, değil mi?']],
      ipucu: 'Sevgi bir şey sormuyor aslında. Bir şey söylemek istiyor. Ona hangi kapıyı açtığın, içeride ne konuşulacağını değiştirmez ama onu değiştirir.',
      choices: [
        { t: '“Kadro güzel bir sandalye Sevgi. Ama ben ayakta durmayı seçtim.”', to: 'g3sevgi2', set: 'g3_sevgi_kadro' },
        { t: '“Sen de gel bir gün ajansa. Bir kedi var, sandalyeleri o taşıyor.”', to: 'g3sevgi2', set: 'g3_sevgi_ajans' },
        { t: 'Bir şey deme. Bardağını onunkine tokuştur.', to: 'g3sevgi2', set: 'g3_sevgi_sus' }] },

    g3sevgi2: { set: 'ev', mood: 'gece', on: ['sevgi'], lines: [
      ['sevgi', 'Ayakta durmak. Bunu dayıma söyleme. Ayakta duran yeğeni oturtmak için bir dilekçe yazar.', 'g3_sevgi_kadro'],
      ['sevgi', 'Kedi mi? Kediyle çalışmak. Bizde kedi olsa on yedi imzayla sahiplenilir.', 'g3_sevgi_ajans'],
      [N, 'Sevgi gülüyor. Bu sefer gülmesi aksamıyor.', 'g3_sevgi_ajans'],
      [N, 'Bardaklar tokuşuyor. Sevgi bir şey demiyor. Demesine gerek yok; ikiniz de aynı yerden aynı sokağa bakıyorsunuz.', 'g3_sevgi_sus'],
      [N, 'İçeriden annenin sesi: “Çaylar soğudu, gelin!” Sevgi bardağını alıp içeri giriyor. Dayın kalkmak üzere.']],
      next: 's7c' },
    s0: { set: 'ofis', bolum: 'Bölüm 3 · Yedinci Sayfa', on: ['feride', 'selma', 'kaan', 'defne'], delil: 'yazim_hatasi', lines: [
      [N, 'Cuma sabahı, ön sunum günü. Ama Demlik’in kapısında hasır bir sepet var, herkes telefonunu içine bırakıyor. Seninki on ikinci. Bir şeyler ters.'],
      [N, 'Herkes oturmuş, kimse konuşmuyor. Masadaki demlik bomboş. Kavanoz’da kimse çay koymadıysa bu yas ilanı demek.'],
      [N, 'Feride Hanım masanın başında, önünde bir dosya. Ceket aynı, saat aynı, ama yüzü ütülenmiş kâğıt gibi dümdüz.'],
      [N, 'Selma Hanım terliklerini bile çıkarmış, çıplak ayak oturuyor. Terlikleri bile çıkardıysa iş ciddi abi.'],
      ['feride', 'Dün akşam saat onda Parlak Reklam beni aradı. “Bir fikrimiz var, sabahı bekleyemedik” dediler. Levent’teki ofislerine gittim. Bana bunu gösterdiler.'],
      [N, 'Dosyayı açıyor: basılı bir sunum. Kapağında parlak, gümüş bir logo, Parlak, altında da büyük harflerle: “BEKLE, DEMLENSİN.”'],
      [N, 'Feride Hanım sayfaları çeviriyor: ters telefon, beş dakika, bardakta koyulaşan renk. Senin fikrin. Başkasının elbisesini giymiş.'],
      [N, 'Midende bir şey düğümleniyor. Kaan’ın yüzü kıpırdamıyor ama masanın kenarını öyle sıkıyor ki parmak uçları bembeyaz.'],
      [N, 'Tolga’nın sandalyesi boş, kupası da masasında yok; bu sabah gelmemiş. Kimse yokluğunu sormuyor, herkesin gözü Feride Hanım’ın önündeki dosyada.'],
      [N, 'Yanında Defne nefesini tutmuş, masanın altında ayağı durmadan sallanıyor; sonra o da duruyor.'],
      ['feride', 'Bir şey daha var. Bu yüzden buradayım. Yoksa iki ajansın aynı şeyi düşündüğüne inanabilirdim, olur bazen. Ama buna inanamam.'],
      [N, 'Feride Hanım yedinci sayfayı açıp parmağını başlığın üstüne koyuyor ve bütün masa aynı anda öne eğiliyor.'],
      [N, 'Başlıkta kalın harflerle: “YALNIKAT ÇAY.” Dün akşam Defne’nin bulduğu, imha makinesinde şerit olan hata. Aynı sayfa, aynı harfler. Hortlak gibi geri gelmiş.'],
      ['feride', 'Markamın adını yanlış yazmışlar. Altmış yıllık adı. Bu sabah buraya gelirken kendime sordum: bu hatayı ilk kim yaptı? Parlak mı, yoksa Parlak’ın kopyaladığı kâğıt mı?'],
      [N, 'Selma Hanım Kaan’a dönüyor, Kaan yutkunuyor. Dün akşam olanları Feride Hanım’a kimse anlatmadı, bilmiyor; ama sorusu bilen birinin sorusu gibi.'],
      [N, 'Olay şu: hata sadece basılı kopyalardaydı. Dosya düzeltildi, v4 oldu, v4 hiç basılmadı. Yani sızan şey dosya değil, kâğıt. Bunu odada sen, Kaan ve Defne biliyorsunuz.'],
      ['feride', 'Kimse bir şey söylemeyecek mi?']],
      ipucu: 'Bir şeyi bilmek bir şeydir; onu müşterinin önünde söylemek başka. Kaan da Defne de bunu duyacak.',
      choices: [
        { t: '“O hata yalnızca basılı kopyada vardı. Dosyada değil. Sızan bir kâğıt.”', to: 's0b', set: 'hata_soyle', guven: { kaan: +1, defne: +1 }, adim: 'i3_sizinti.hata' },
        { t: 'Sus. Kaan’ın gözlerine bak. Bu onun toplantısı.', to: 's0b', set: 'hata_sus', guven: { kaan: -1 } }] },

    s0b: { set: 'ofis', on: ['feride', 'selma', 'kaan', 'tolga'], lines: [
      [N, 'Herkes sana dönüyor. Sesin beklediğinden yüksek çıktı. Feride Hanım kaşlarını kaldırıyor. Bir stajyer, hem de ilk ayında.', 'hata_soyle'],
      [N, 'Kaan’ın gözünde öfke yok, şaşkınlık var, bir de teşekkür gibi bir şey. Bunu o söyleyemezdi. Söylese suçlu gibi dururdu.', 'hata_soyle'],
      ['feride', 'Kâğıt. Demek ki içinizden biri. Bir kâğıdı alıp götürmüş. Teşekkür ederim. Bu dürüstlüğü not ediyorum.', 'hata_soyle'],
      [N, 'Susuyorsun. Kaan bir süre bekledikten sonra kendisi konuşuyor; yavaş, dikkatli, her kelimeyi kuyumcu terazisinde tartarak.', 'hata_sus'],
      ['kaan', 'O hata bizim basılı kopyalarımızdaydı. Dün akşam bulduk, düzelttik, kopyaları imha ettik. Sızan bir kâğıt. Bunu söylemek bizim aleyhimize. Ama doğru.', 'hata_sus'],
      [N, 'Feride Hanım önce Kaan’a, sonra sana, sonra yeniden Kaan’a uzun uzun bakıyor. “Dürüst” diyor. “Bu iyi. Ama yetmez.”', 'hata_sus'],
      [N, 'Kimse kıpırdamıyor. Brif camın arkasından içeri bakıyor. Dışarıda bir vapur uzun, boğuk bir düdük çalıyor.'],
      [N, 'Kapı açılıyor, elinde simit poşeti, saçı dağınık, nefes nefese Tolga giriyor. Telefonunu sepete atıyor. Saat dokuzu yirmi geçiyor.'],
      ['tolga', 'Kusura bakmayın. Doktordaydım. Mesaj geldi, koştum. Ne oldu? Ne bu yüzler?'],
      [N, 'Selma Hanım ona kısaca anlatıyor. Tolga önce kızarıyor, sonra bembeyaz. Simitler masaya dağılıyor ve tarihte ilk kez kimse simide uzanmıyor.'],
      ['tolga', 'Parlak mı? Bizim fikrimiz? Demini bekle? Kim yapar bunu? Bu ofiste kim yapar bunu bize? On dört yıl. On dört yılda bir kez bile böyle bir şey olmadı.'],
      [N, 'Tolga elini alnına götürüp gözlerini kapatıyor. Sonra Feride Hanım’a dönüyor ve sesi yaşlı bir dostla konuşur gibi yumuşuyor.'],
      ['tolga', 'Feride Hanım. Bu fikir bizim. Ben dün sabah kendi elimle yazdım onu. Çıraklarımız buldu, ben yazdım. Parlak bunu bilmez. Parlak hızlıdır, derin değildir.'],
      [N, 'Tolga “ben yazdım” diyor. Senin iki kelimeni kâğıda o geçirdi, doğru. Ama “ben yazdım” lafı masada asılı kalıyor.', 'fikir_tolga'],
      [N, 'Bi dakka. Sen fikri Kaan’a anlattın, Kaan kimseye söyleme dedi. Tolga ancak pazartesi panoda gördü. Şimdi “ben yazdım” diyor. Hangi kâğıda?', 'fikir_kaan'],
      [N, 'Fikir Defne’nin panosunda doğmuştu. Tolga “ben yazdım” deyince Defne’nin yüzünden bir gölge geçiyor, hemen saklanıyor.', 'fikir_defne'],
      [N, 'Feride Hanım ayağa kalkıp dosyasını kapatıyor ve saatine bakıyor; o iri saat bu sabah hepinizin aleyhine çalışıyor.'],
      ['feride', 'Fikrin size ait olduğuna inanıyorum. Sizinki daha derin, onlarınki parlak ve boş. Ama sızıntısı olan bir ajansla altmış yıllık bir markayı paylaşamam. Final sunumu altı hafta sonra. O güne kadar bunu kimin yaptığını bulun. Bulamazsanız sizi dinlemem.'],
      [N, 'Kapıya kadar yürüyüp sepetin önünde duruyor ve telefonunu almadan önce dönüyor. Gözleri seni buluyor.'],
      ['feride', 'Ve stajyer. Bardağı sakla. O bardak bir şeyin başı olsun, sonu değil.']],
      next: 's1' },

    s1: { set: 'ofis', on: ['kaan', 'selma', 'tolga', 'defne'], lines: [
      [N, 'Feride Hanım gidiyor, kapı kapanıyor. Selma Hanım terliklerini geri giyiyor. Yani maç başladı.'],
      ['selma', 'Yirmi beş yıl. Bu kavanozdan bir fikir bile dışarı sızmadı. Şimdi bir hafta içinde koca bir sunum. Kaan, kimler biliyordu?'],
      [N, 'Kaan ayağa kalkıp panonun önüne gidiyor. Kırmızı kalemi çıkarıyor ama panoya değil, boş bir kâğıda yazıyor: isimler, tek tek.'],
      ['kaan', 'Perşembe akşamı ofiste olanlar: ben, Tolga, Defne, stajyer. Nurten Abla yedi buçukta çıktı. Basılı kopyalar dört tane. Dördünü de saydım, dördünü de imha ettim.'],
      [N, 'Kaan dört isim yazıyor, kendi ismini de. Sonra kalemi kâğıdın üstünde tutup bekliyor; bir beşinci isim mi arıyor?'],
      ['kaan', 'Bir de şu var. Fikir pazartesiden beri panodaydı. Bu ofise giren çıkan herkes gördü. Ama hata, hata yalnızca perşembe akşamı basılan kâğıtta vardı. Demek ki o kâğıt.'],
      ['tolga', 'O kâğıtlar imha edildi diyorsun Kaan. Dördü de. O zaman? Biri imha makinesinden şeritleri mi topladı? Ya da...'],
      [N, 'Tolga cümlesini bitirmiyor; gözleri Kaan’ın bilgisayarında. Kaan bunu görüyor ve çenesi kasılıyor.'],
      ['tolga', 'Ya da biri dosyanın eski hâlini bir yerde saklamıştır. v3. Dosya kimin bilgisayarındaydı? Ben sormuyorum, yalnızca düşünüyorum.'],
      [N, 'Selma Hanım ikisinin arasına bakıyor: on dört yıllık metin yazarı, bir yıllık grup başkanı. Merdivendeki kavgayı biliyor mu? Selma Hanım’ın bilmediği bir şey var mı ki?'],
      [N, 'Sonra Kaan sana dönüyor. Gözleri yorgun ama keskin; bütün gece uyumamış gibi, belki de gerçekten uyumamış.'],
      ['kaan', 'Herkese soracağım. Sana da. Fikri bu ofisin dışında kime anlattın? Kime? Arkadaşına, annene, sevgiline? Kızmayacağım. Ama bilmem lazım.'],
      [N, 'Kaan sana “kızmayacağım” diyor. Dün akşam hatayı üstlenmeyen sendin ve bunu unutmadığı sorusunun keskinliğinden belli.', 'hata_inkar'],
      [N, 'Kaan’ın sesi senin için bir ton daha yumuşak. Dün akşam hatayı üstlenen sendin; bunu unutmamış.', 'hata_ustlen'],
      [N, 'Köşe Kahve. Arda. Bir peçeteye çizilmiş bardak ve ters bir telefon. “Parlak’a hiç söylemem. Söz.” Midendeki düğüm bir tur daha sıkılaşıyor.', 'arda_fikir'],
      [N, 'Arda’ya söylemedin, kimseye söylemedin. Ama Arda’nın sorusu hâlâ aklında: “Sizin ajans da mı giriyor?” Üstelik Arda Parlak’a çizim yapıyor.', '!arda_fikir']],
      ipucu: 'Bir itiraf, sızıntıyı bulmaz ama birinin sana güvenini ölçer. Bir yalan da öyle; daha uzun sürer.',
      choices: [
        { t: '“Arda’ya anlattım. Aşağıdaki barmen. Eski bir arkadaş. Parlak’a çizim yapıyor.”', to: 's1b', set: 'itiraf_arda', if: 'arda_fikir', guven: { kaan: +1, arda: -1 }, adim: 'i3_sizinti.durust' },
        { t: '“Kimseye anlatmadım.”', to: 's1b', set: 'kimseye', if: '!arda_fikir' },
        { t: '“Kimseye anlatmadım.”', to: 's1b', set: ['kimseye', 'kimseye_yalan'], if: 'arda_fikir' },
        { t: '“Kimseye. Ama aşağıdaki barmen Parlak’a çizim yapıyor; bilmeniz gerek.”', to: 's1b', set: 'sakla_arda', if: '!arda_fikir', guven: { arda: -1, kaan: +1 }, adim: 'i3_sizinti.durust' }] },

    s1b: { set: 'ofis', on: ['kaan', 'tolga', 'defne'], lines: [
      [N, 'Kaan gözlerini kapatıp açıyor. “Barmen. Parlak’a çizim yapan barmen. Senin eski arkadaşın.” Kâğıda beşinci isim olarak Arda’yı yazıyor, yanına soru işareti.', 'itiraf_arda'],
      ['kaan', 'Doğru söylediğin için teşekkür ederim. Ama şunu bil: hata kâğıttaydı. Arda kâğıdı görmedi. Senin ağzından duydu. Ağızdan çıkan bir şeyde yazım hatası olmaz.', 'itiraf_arda'],
      [N, 'Kaan’ın son cümlesi aklında asılı kalıyor: ağızdan çıkan bir şeyde yazım hatası olmaz. Az önce Arda’yı mı temize çıkardı, yoksa yalnızca seni mi?', 'itiraf_arda'],
      [N, 'Kaan başını sallıyor. “Peki.” Kâğıda, sonra sana bakıyor ve gözleri bir saniye fazla kalıyor. İnanıyor mu? Bilmiyorsun.', 'kimseye'],
      [N, 'Yalan tabii. Arda biliyor, Köşe Kahve’de sen anlattın. Bu yalan dilinin altında taş gibi duruyor.', 'kimseye_yalan'],
      [N, 'Kaan kâğıda beşinci bir isim yazıyor: “Barmen, Parlak.” Sonra kalemi bırakıyor. “Ama barmen kâğıdı görmedi” diyor. “Hata kâğıttaydı.”', 'sakla_arda'],
      [N, 'Arda’nın adını sen verdin, hem de onun suçu olmayan bir şey için. Tilki çizen birini listeye yazdırdın. Günün en ağır cümlesi senden çıktı.', 'sakla_arda'],
      [N, 'Tolga söz alıyor; sesi yumuşak, bir abi sesi, herkesin üstüne battaniye örter gibi.'],
      ['tolga', 'Bakın, bunu söylemek istemezdim. Ama madem herkes söylüyor. Defne’nin kuzeni Parlak’ta çalışıyor. Ozan. Stratejide. Ben geçen yıl bir ödül töreninde tanıştım. Defne, söylemedin mi?'],
      [N, 'Defne’nin yüzü kıpkırmızı oluyor. Kalemi masaya düşüp yuvarlanıyor ve kenardan aşağı gidiyor; kimse eğilip almıyor.'],
      ['defne', 'Söylemedim. Çünkü önemli değil. Ozan’la yılda bir kez bayramda görüşürüz. Annemin kız kardeşinin oğlu. Ben... ben onunla bir şey konuşmam. İş konuşmam.'],
      [N, 'Defne’nin sesinin titrediğini ilk defa duyuyorsun. Her yere on dakika erken gelen kız masanın altında yumruklarını sıkıyor.'],
      [N, 'Merdivende yarıştığın kız bu. “Kibarlık burada not almaz” demişti; şimdi kimse ona kibar davranmıyor.', 'merdiven_yaris'],
      [N, 'Merdivende sana pembe bir not uzatan kız bu. “Ortak?” O soru işareti hâlâ cebinde duruyor.', 'merdiven_birlikte'],
      [N, 'Fikre ikinizin adını yazdırmıştın; Defne’nin adı panoda seninkinin yanında. Şimdi o ad bir listeye de yazılmak üzere.', 'kredi_defne'],
      [N, 'Kaan’ın kalemi Defne’nin adının üstünde. Çizgi mi çekecek, soru işareti mi? Herkes nefesini tutmuş.']],
      sure: 9,
      ipucu: 'Bir rakibi savunmak sana bir şey kaybettirmez gibi görünür. Ama ikinizin adı yan yana yazılırsa, birlikte de silinebilirsiniz.',
      choices: [
        { t: '“Kuzeni Parlak’ta diye Defne suçlu olmaz. Bu adil değil.”', to: 's2', set: 'defne_savun', guven: { defne: +2, kaan: -1 } },
        { t: 'Defne’ye dön. “Ozan’a bir şey söyledin mi? Gözüme bakarak söyle.”', to: 's2', set: 'defne_sor', guven: { kaan: +1 } },
        { t: 'Bir şey deme. Yere düşen kalemi alıp Defne’ye uzat.', to: 's2', set: 'defne_sus', guven: { defne: +1 }, varsayilan: true }] },

    s2: { set: 'ofis', on: ['kaan', 'defne', 'selma', 'tolga'], lines: [
      [N, 'Herkes sana dönüyor, Defne de. Gözleri ıslak ama ağlamıyor. Kaan kalemi Defne’nin adından kaldırıyor. “Haklısın. Adil değil. Ama bu hafta kimse adil olmayacak.”', 'defne_savun'],
      [N, 'Defne bir şey demiyor. Masanın altında ayağıyla ayağına bir kere dokunuyor. Teşekkür bu, Defne usulü.', 'defne_savun'],
      [N, 'Defne gözünün içine bakıyor. “Söylemedim. Hiçbir şey. Ozan’ın numarası bile bende yok, bayramda annemden alırım.” Sonra gözünü kırpıyor, bir damla düşüyor, hemen siliyor.', 'defne_sor'],
      [N, 'Kaan başını sallıyor. “İyi soru” diyor. Defne bunu duyuyor ve senin iyi sorunla Kaan’ın gözüne girdiğini biliyor; bunu unutmayacak.', 'defne_sor'],
      [N, 'Kalemi alıp Defne’ye uzatıyorsun. Elleri buz gibi. Bir şey demiyor ama kalemi can simidi gibi sıkıyor.', 'defne_sus'],
      ['selma', 'Yeter. Herkes masasına. Kimse bu hafta kimseyi suçlamayacak, yüksek sesle. Kaan, sızıntıyı bulmak senin işin. Bir hafta veriyorum. Bulamazsan Yalınkat dosyasını Tolga’ya veririm.'],
      [N, 'Kaan’ın yüzü taş kesiyor. Tolga “Ben istemem Selma Hanım” diye mırıldanıyor. Ama elleri masada sakin, rahat, öğle uykusuna hazır.'],
      [N, 'Selma Hanım odasına yürüyor, Brif peşine takılıp içeri süzülüyor. Kapı kapanıyor.'],
      [N, 'Herkes telefonunu sepetten alıyor. Seninkinde üç cevapsız: annen, annen, annen. Bir de Arda: “Konuşmamız lazım. Önemli. Aşağıdayım.”'],
      [N, 'Defne masasının başında ceketini giyip kimseye bakmadan kapıya yürüyor. Kapıda durup sana dönüyor ve başıyla tek bir işaret yapıyor: gel.'],
      [N, 'Seksen altı basamağı iniyorsunuz. Defne hiçbir katta durmuyor. Hanın kapısında denize bakıp ciğerleri dolana kadar nefes alıyor.']],
      next: 's3' },

    s3: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Galata Köprüsü, öğlen. Kovalarda istavritler çırpınıyor, bir martı simitçinin tablasına dalıp ganimetle kaçıyor.'],
      [N, 'Defne korkuluğa yaslanıp termosun kapağına çay döküyor, sana uzatıyor. Haliç bu öğlen bulanık. Sizin kafanız gibi.'],
      ['defne', 'Ozan’ı sevmem. Çocukken bebeklerimin kafasını koparırdı. Şimdi Parlak’ta stratejist. Her bayram annem “Bak Ozan ne olmuş” der. Ben de eczaneyi devralmayan kızım.'],
      [N, 'Defne bunu gülerek söylüyor ama gülüşü dudaklarında kalıyor, merdivendeki ilk günkü gibi; termosun kapağını iki eliyle tutuyor.'],
      ['defne', 'Babam “Reklam ne kızım, eczane hazır” dedi. Ben de hazır olan şeyi istemedim. Ama şimdi bu olursa... Kuzenin Parlak’ta, sızıntı var, sen stajyersin. Kim inanır bana?'],
      [N, 'Bir balıkçı oltasını çekiyor, ucunda istavrit parlıyor. Kovaya atıp oltayı yine fırlatıyor. Onun hayatı gayet basit.'],
      [N, 'Defne sana dönüp cebinden turuncu bir yapışkan not çıkarıyor. Henüz bir şey yazmamış; kalemi notun üstünde bekliyor.'],
      ['defne', 'Bir teklifim var. Sızıntıyı birlikte bulalım. Kaan’dan önce. Kim bulursa bulsun, ikimiz bulmuş olalım. Kadro bir kişilik, biliyorum. Ama önce bu ofisin bizi içinde tutması lazım. İkimizi de.'],
      [N, 'Bunu sana teklif ediyor; bir saat önce Tolga onun adını ortaya attığında senin ne yaptığını hatırlayarak.'],
      [N, 'Onu savundun ve Defne bunu biliyor. Teklifi sana bu yüzden yapıyor; başka kimseye yapmazdı.', 'defne_savun'],
      [N, 'Ona gözünün içine bakarak soru sordun, Defne yine de teklif ediyor. Belki tam da bu yüzden: sana yalan söyleyemeyeceğini göstermiş oldu.', 'defne_sor'],
      [N, 'Kalemini yerden almıştın; Defne şimdi bu notu o kalemle yazmaya hazırlanıyor.', 'defne_sus'],
      [N, 'Çay soğumuş ama içinde tarçın var. Eczacı bir annenin tarçını. İnsanlar sevgiyi termoslara saklıyor.'],
      [N, 'Kalem turuncu notun üstünde bekliyor. Martı yeniden simitçiye dalıyor; o en azından ne istediğini biliyor.']],
      ipucu: 'Bir ortak, kapıları iki kat açar. Ama bir gün o kapılardan yalnızca biriniz geçebilecek.',
      choices: [
        { t: '“Tamam. Ortak. Bu sefer ben soruyorum.”', to: 's3b', set: 'ittifak', guven: { defne: +1 } },
        { t: '“Kendi başıma bakacağım Defne. Kusura bakma.”', to: 's3b', set: 'tek_basina', guven: { defne: -1, kaan: +1 } },
        { t: '“Ortak. Ama bir şartla: bildiğin her şeyi bana söyleyeceksin. Ozan dahil.”', to: 's3b', set: 'ittifak_sart' }] },

    s3b: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Defne turuncu nota tek kelime yazıyor: “Ortak.” Bu sefer soru işareti yok. Notu ceketinin iç cebine yapıştırıyor.', 'ittifak'],
      ['defne', 'İlk iş: kim, ne zaman, nerede. Bir liste. Ben listelerde iyiyim. Sen insanlarda iyisin. Sen soracaksın, ben yazacağım.', 'ittifak'],
      [N, 'Defne kalemi kaldırıyor, not boş kalıyor. Ama buruşturmuyor, termosuna yapıştırıyor. Belki bir gün yazar.', 'tek_basina'],
      ['defne', 'Anlıyorum. Ben de olsam belki öyle yapardım. Ama bir şey söyleyeyim: bu ofiste yalnız kalan kaybeder. Kaan bile yalnız. Görmüyor musun?', 'tek_basina'],
      [N, 'Defne bir an duruyor, sonra nota yazıyor: “Ortak. Şartlı.” Altına küçük harflerle: “Ozan dün gece mesaj attı. Okumadım. Okuyacağım. Sana göstereceğim.”', 'ittifak_sart'],
      ['defne', 'Şart kabul. Ama karşılıklı. Sen de bana her şeyi söyleyeceksin. Aşağıdaki barmen dahil. Yüzünden okunuyor, bir şey var orada.', 'ittifak_sart'],
      [N, 'Köprünün öbür ucuna bir vapur yanaşıyor. Defne saatine bakıyor, bir buçuk olmuş; ofise dönmeleri gerek. Ama sen daha dönmeyeceksin.'],
      [N, 'Telefon titriyor. Arda: “Hâlâ aşağıdayım. Gelmezsen yukarı çıkarım. Seksen altı basamak, umurumda değil.” Asansörsüz binada bile aşk tehdit unsuru.'],
      [N, 'Defne mesajı görüp kaşını kaldırıyor, sormuyor. “Ben yukarı çıkıyorum, sen aşağı in. Biri yukarıda, biri aşağıda. İyi başlangıç.”'],
      [N, 'Defne gidiyor, köprüde yalnız kalıyorsun. Birkaç adım ötede biri martılara simit atıyor. Ceketinin dirsekleri yamalı. Tolga.'],
      ['tolga', 'Çırak! Gel buraya. Martılar da bizim gibi, bak. Biri simidi kapar, öbürleri bağırır. Kimse kimin simidi olduğunu sormaz.'],
      [N, 'Tolga bir parça simit daha fırlatıyor ve bir martı havada kapıyor. Tolga gülüyor, ama gülüş yüzüne yerleşmiyor; gözleri suda, uzaklarda.'],
      ['tolga', 'Sana bir abi tavsiyesi. Bedava. Kaan’a fazla yaklaşma. İyi çocuktur, ama hırslıdır. Hırslı adam batarken yanındakini de çeker. Ben gördüm, on dört yılda. Levent’e öğle yemeğine giden adam, Karaköy’de akşam yemeği yemez.'],
      [N, 'Levent. Demek Tolga da biliyor. Herkes biliyor; ya da herkes herkese söylüyor, ki bu ofiste ikisi aynı şey.'],
      ['tolga', 'Benim bir kızım var biliyor musun? Milano’da okuyor. Tasarım. Her ay bir fatura geliyor, okulun adı İtalyanca, rakamı Türkçe. Ben de simit alıyorum. Hayat böyle çırak. Biri Milano’da, biri köprüde.'],
      [N, 'Tolga’nın kızı; Nurten Abla’nın “kızı yurt dışında” dediği kız. Tolga bunu ilk kez anlatıyor. Neden şimdi? Neden sana?'],
      [N, 'Tolga son parça simidi suya atıyor ve martılar çığlık çığlığa dalıyor. Ellerini birbirine sürtüp susamları silkeliyor ve sana göz kırpıyor.'],
      ['tolga', 'Aşağıda biri seni bekliyor galiba. Kafenin önünden geçtim, barmen camdan bakıyordu. Git. Ben Kaan’a bir şey demem. Abi dediğin böyle olur.']],
      next: 's4' },

    s4: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Köşe Kahve’nin çanı çalıyor. Arda bu sefer tezgâhta değil, önlüğü çıkarmış, cam kenarında oturuyor. Önünde iki bardak: biri sütlü, şekersiz, çok sıcak.'],
      [N, 'Yüzü solgun, göz altları mor. Uyumamış. Kemirilmiş kalemi parmaklarında dönüp duruyor.'],
      ['arda', 'Otur. Lütfen. Sana bir şey söylemem lazım ve söyleyince bana bakmayacaksın diye korkuyorum. Ama söyleyeceğim.'],
      [N, 'Oturuyorsun ve Arda bardağını sana doğru itiyor. Bu sefer üstünde tilki yok; boş, beyaz bir bardak. Bir baristanın verebileceği en ciddi mesaj bu.'],
      ['arda', 'Dün gece on bir buçukta Parlak aradı. Acil iş. Sabaha kadar storyboard. Bir çay reklamı. “Bekle, Demlensin.” Bir telefon ters çevriliyor, bir bardak koyulaşıyor, beş dakika.'],
      [N, 'Arda sana değil, bardağa bakıyor.'],
      ['arda', 'Senin fikrin. Bunu ilk karede anladım. Sana söz vermiştim. Parlak’a söylemem, demiştim. Söylemedim. Yemin ederim söylemedim. Ama şimdi sen... sen ne düşüneceksin?', 'arda_fikir'],
      ['arda', 'Senin ajansının işi olduğunu anladım. Sen bana bir şey söylemedin, biliyorum. Ama fikri gördüğümde aklıma sen geldin. Bu tam senin bekleyişin. Sen hep beklerdin.', '!arda_fikir'],
      [N, 'Bir saat önce Kaan’a Arda’nın adını verdin ve Arda bunu henüz bilmiyor. Bardağın sıcaklığı avucunu yakıyor ama bırakmıyorsun.', 'itiraf_arda'],
      [N, 'Arda’nın parmakları mürekkepli. Bütün gece çizmiş. Senin fikrini, başkasının adına, kare kare.'],
      [N, 'Kaan’ın listesinde senin sesinle yazılmış bir satır var: “Barmen, Parlak.” Arda bunu bilmiyor.', 'sakla_arda'],
      ['arda', 'Bir şey daha. Bana referans diye fotoğraflar yolladılar. Bir sunumun sayfaları. Telefonla çekilmiş. Kâğıt. Bir masanın üstünde, gece ışığında. Ekran görüntüsü değil, kâğıt.'],
      [N, 'Kâğıt. Kaan’ın dediği gibi, Feride Hanım’ın yedinci sayfası gibi; imha makinesine hiç girmemiş bir kâğıt.'],
      ['arda', 'Fotoğrafları silmem gerekiyordu. İş bitince. Sözleşmede yazıyor. Sildim. Ama Parlak’ın sistemi her şeyi bir klasörde tutar. Benim de oraya şifrem var. Hâlâ.'],
      [N, 'Arda sonunda başını kaldırıyor. Otogar peronunda da böyle bakmıştı, bir şey isteyip istemediğini bilemeden.']],
      ipucu: 'Arda sana bir kapı açıyor. Bu kapıdan geçmek onun için de tehlikeli. Ona ne kadar inandığın, o kapının ne zaman açılacağını belirleyecek.',
      choices: [
        { t: '“Sana inanıyorum.” Elini bardağının yanına koy.', to: 's4b', set: 'arda_inan', guven: { arda: +1 } },
        { t: '“Parlak için çizim yapıyorsun. Fikrimi duydun. Nasıl inanayım?”', to: 's4b', set: 'arda_suphe', guven: { arda: -1 } },
        { t: '“O fotoğrafları bulabilir misin? Kim çekmiş, nerede?”', to: 's4b', set: 'arda_foto', guven: { arda: +1, kaan: -1 } }] },

    s4b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Elini bardağın yanına koyuyorsun; Arda’nın eli de orada. Parmaklarınız değmiyor, arada bir santim var. Bir santim, iki yıl kadar uzun.', 'arda_inan'],
      ['arda', 'İnanıyor musun? Gerçekten? Ben bile kendime inanmıyordum bu sabah.', 'arda_inan'],
      [N, 'Arda gülümsüyor; önce sol taraf, sonra sağ. Kalemi alıp boş bardağın üstüne çok küçük bir tilki çiziyor, bu sefer yanına bir tane daha ekliyor.', 'arda_inan'],
      [N, 'Arda’nın yüzü kapanıyor. Gözleri ıslanıyor ama ağlamıyor, yalnızca başını yavaşça sallıyor.', 'arda_suphe'],
      ['arda', 'Haklısın. Ben de inanmazdım. İki yıl önce de inanmamıştın zaten. Otogarda. “Gelirim” dedim, inanmadın. Gelemedim de zaten. Belki hep haklısın.', 'arda_suphe'],
      [N, 'Kalkıp tezgâhın arkasına geçiyor ve önlüğünü giyiyor. Bardağını yanında bırakıyor; boş, beyaz, tilkisiz.', 'arda_suphe'],
      [N, 'Arda bir süre susup başını sallıyor. “Bakarım. Ama dikkatli. Yakalanırsam Parlak bir daha iş vermez. Kira var. Bir hafta, iki hafta.”', 'arda_foto'],
      ['arda', 'Bunu senin için yapacağım. Ajansın için değil. O takım liderin için hiç değil. Senin için.', 'arda_foto'],
      [N, 'Arda Kaan’ı nereden biliyor? Tabii, her sabah buradan duble şekersiz alan adam. Arda onun bardağına hiçbir şey çizmiyor. Bunu şimdi fark ediyorsun.', 'arda_foto'],
      [N, 'Bir süre konuşmuyorsunuz. Makine tıslıyor, kapının çanı iki kere çalıyor. Arda’nın kalemi masada yuvarlanıyor, durduruyor, bırakıyor.'],
      [N, 'İki bardağın arasındaki peçeteye Arda farkında olmadan bir çizgi çekmiş. Bir iskele mi, bir köprü mü? Yarım kalmış.'],
      [N, 'Kapı açılıyor, elinde örgüsüyle Nurten Abla giriyor. Seni, Arda’yı, aradaki bardağı görüyor. Bir şey demeden tezgâha yürüyor. Ama fotoğrafı çoktan çekti.'],
      ['nurten', 'Bir sade Türk kahvesi Arda’cığım. Bir de lokum varsa. Yoksa olsun, bende var.'],
      [N, 'Arda’cığım. Nurten Abla Arda’nın adını biliyor; elbette biliyor. Ama sesinde bir pırıltı var, tanıdık bir “ben bir şey demiyorum” pırıltısı.']],
      next: 's5' },

    s5: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Merdivende Nurten Abla önünde, ağır ağır. Her katta duruyor. Seksen altı basamak onun için yirmi altı yılın basamakları.'],
      [N, 'Öğleden sonra herkes ekrana gömülmüş, kimse kimseye bakmıyor. Brif bile Selma Hanım’ın kapısında nöbette.'],
      [N, 'Kaan’ın masası boş; bir saat önce Selma Hanım’la odaya girdi ve kapı kapalı. Arada bir yükselen sesler geliyor, sonra kesiliyor.'],
      [N, 'Tolga her zamanki gibi kâğıda yazıyor, ara sıra pencereye bakıyor. Kupası yanında, yapıştırıcı izi ışıkta parlıyor.'],
      [N, 'Nurten Abla seni parmağıyla masasına çağırıyor. Lokum kutusunu açıyor ama uzatmıyor, kapağı perde gibi yarı açık tutuyor.'],
      ['nurten', 'Arda’cık seni seviyor. Ben bir şey demiyorum. Gözünden belli. Bu ofiste herkesin gözünden her şey belli. Kaan’ınkinden bile.'],
      [N, 'Ne demek istediğini sormak istiyorsun, ama Nurten Abla çoktan başka konuya geçmiş. Dedikodu onun için bir nehir; hiçbir köprünün altında durmuyor.'],
      ['nurten', 'Kaan salı günü öğle yemeğine çıktı. İki saat. Levent’e. Taksi fişini bana getirdi, şirket ödesin diye. Levent. Parlak’ın kulesi Levent’te. Ben bir şey demiyorum. Fişi verdim muhasebeye. Yani kendime.'],
      [N, 'Nurten Abla bunu söyleyip lokum kutusunu kapatıyor ve yüzü ilk kez gerçekten ciddileşiyor.'],
      ['nurten', 'Bir de şu. Perşembe akşamı herkesin kaçta çıktığı bende. Turnike kaydı. Puantaj için tutarım. Mesai parası alacaklar, yazacaklar, ben de turnikeyle karşılaştırırım. Yirmi altı yıldır. Kimse bilmez bunu. Sen biliyorsun artık.'],
      [N, 'Nurten Abla gözlüklerini çıkarıp yeleğinin ucuyla siliyor; gözleri gözlüksüz daha küçük, daha yorgun görünüyor.'],
      [N, 'İlk gün onu dinlemiştin, bütün o dedikoduları. Nurten Abla dinleyeni unutmaz; bir gün asıl şeyi ona söyler.', 'nurten_dinle'],
      ['nurten', 'Yazıcının da bir kaydı var. Kim neyi kaçta bastı. Misafir girişinden basanlar dahil; ama misafir girişi kim olduğunu söylemez, yalnızca saati söyler. O kayıt Selma Hanım’ın bilgisayarında. Ben görmem. Görebilirim ama görmem.'],
      [N, 'Nurten Abla gözlüklerini yeniden takıp sana bakıyor ve bir şey bekliyor; bir soru, bir lokum, herhangi bir şey.']],
      ipucu: 'Nurten Abla bir şeyi uzatıyor gibi; ama her uzatılan şey alınmak için değil. Bir kapıyı zorlamak, o kapıyı bir daha açmayabilir.',
      choices: [
        { t: '“Perşembe akşamının turnike kaydını görebilir miyim?”', to: 's5b', set: 'nurten_kayit', adim: 'i3_sizinti.turnike' },
        { t: 'Kutuyu aç, iki lokum al. Birini ona ver. “Başka ne biliyorsun Abla?”', to: 's5b', set: 'nurten_dedikodu' },
        { t: '“Bunu Selma Hanım’a sen söylemelisin.”', to: 's5b', set: 'selmaya_git', guven: { kaan: +1 } }] },

    s5b: { set: 'ofis', on: ['nurten', 'tolga'], lines: [
      [N, 'Nurten Abla başını iki yana sallıyor. “Şimdi olmaz. Ay sonu gelsin. Puantajı kapatırken herkesin saati açılır. O zaman gel.”', 'nurten_kayit'],
      [N, 'Ay sonu; ilk maaşın, bir ay sonra. Nurten Abla sanki o güne randevu veriyor ve defterine bir şey not ediyor. Senin adını mı?', 'nurten_kayit'],
      [N, 'Lokumu ağzına atıp gülüyor, pudra şekeri yeleğine dökülüyor ve sesini daha da alçaltıyor.', 'nurten_dedikodu'],
      ['nurten', 'Tolga her ay mesai yazar. Her ay. Bu ay perşembe gecesi de yazacak, bak görürsün. Herkes yazar ama Tolga hep fazla yazar. Ben bir şey demiyorum. Kızı yurt dışında okuyor, para lazım. Anlarım.', 'nurten_dedikodu'],
      [N, 'Tolga’nın kızı mı? İlk gün yeğeninden bahsetmişti, kupayı yeğeni almıştı. Kızından hiç bahsetmemişti. Bu da bir not.', 'nurten_dedikodu'],
      [N, 'Nurten Abla sana uzun uzun bakıp gülümsüyor; ilk kez dedikodu gülümsemesi değil bu, başka bir şey.', 'selmaya_git'],
      ['nurten', 'Akıllısın. Ben Selma’ya yirmi altı yıldır hiçbir şeyi doğrudan söylemedim. Hep birine söyledim, o söyledi. Belki sırası gelmiştir. Akşam söylerim. Taksi fişini de.', 'selmaya_git'],
      [N, 'Ekranında Kaan’dan yeni dosya: “Yalinkat_Final_Taslak.” Açıyorsun, bembeyaz. Başlıkta kırmızıyla tek kelime: “Baştan.” Kaan usulü motivasyon.'],
      [N, 'Masana dönerken Tolga başını kaldırıp gülüyor ve kupasını şerefe der gibi, gövdesinden tutarak kaldırıyor.'],
      ['tolga', 'Nurten Abla seni de mi kaptı çırak? Dikkat et, lokumları zehirli değil ama sözleri yapışkan. Gel, sana bir şey göstereyim. Yeni bir fikir. Bu sefer Parlak çalamayacak, çünkü kâğıda bile yazmadım.'],
      [N, 'Tolga parmağıyla şakağına vurup gülüyor, herkes gülüyor, Nurten Abla bile. Ama hesap makinesi bir an duruyor.']],
      next: 'g3ara' },

    s6: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Saat sekiz ve ofis boş. Yalnızca Selma Hanım’ın odasının kapısı aralık, içeride lamba yanıyor; bir de Kaan’ın masası.'],
      [N, 'Defne yarım saat önce çıktı, masana beyaz bir not bırakmış. Tek bir saat: “19.42.” Baskı saati. Defne her şeyi not eder.'],
      [N, 'Kaan elinde boş bardağıyla pencerenin önünde. Haliç’in üstünde akşamın son ışıkları var, köprünün lambaları yanmış ve suya sarı çizgiler çekiyor.'],
      [N, 'Sen çantanı toplarken Kaan dönmeden konuşuyor.'],
      ['kaan', 'Selma bana bir hafta verdi. Bulamazsam dosya Tolga’ya geçecek. Tolga bunu bir yıldır bekliyor. Bunu biliyorsun, değil mi? Nurten Abla anlatmıştır.'],
      [N, 'Kaan dönüyor. Tıraş olmamış, kolları sıvalı, bileğinde kalemin sürttüğü kırmızı bir iz.'],
      ['kaan', 'Herkes bana bakıyor. Dosya benim bilgisayarımdaydı. Ben Parlak’ın sahibini tanıyorum. Cem Parlak. Bunu da biliyorsun, değil mi? Herkes biliyor bu ofiste.'],
      [N, 'Levent. Salı. İki saatlik bir öğle yemeği ve bir taksi fişi. Nurten Abla’nın sesi kulağında yankılanıyor.'],
      [N, 'Kaan sana bir adım yaklaşıyor; aranızda masa var. Elini masanın kenarına koyuyor.'],
      ['kaan', 'Sana bir şey soracağım. Bunu herkese sormadım. Yalnızca sana soruyorum, çünkü... Neyse. Sen mi yaptın?'],
      [N, 'Sesinde suçlama yok, yorgunluk var, bir de başka bir şey: korku mu? Cevabın “evet” olmasından değil; “hayır” olup da ona inanamamaktan korkuyor gibi.'],
      [N, 'Dün gece onunla iskeleye kadar yürüdün, ceketinden bir tüy aldı. Şimdi aynı el masanın kenarında, beyazlamış.', 'gece_kaan'],
      [N, 'Dün gece Arda’nın kafesine döndün ve Kaan bunu gördü. Belki de bu soruyu bu yüzden soruyor.', 'gece_arda'],
      [N, 'Yazıcının ekranı gözünün önüne geliyor; bir saniyelik bir yazı: “Kullanıcı: misafir. İş: 5 / 5.” Beş. Dört değil.', 'yazici_gordu']],
      ipucu: 'Bir soruya soruyla cevap vermek de bir cevaptır. Ama bazen elindeki küçük bir ayrıntı, bütün soruları değiştirir.',
      choices: [
        { t: '“Hayır. Ama dinle: yazıcı ekranında beş iş gördüm. Dört kopya değil, beş.”', to: 's6b', set: 'bes_kopya', if: 'yazici_gordu', guven: { kaan: +2 } },
        { t: '“Hayır. Sen mi yaptın?”', to: 's6b', set: 'kaan_sor_geri' },
        { t: '“Hayır. Bana güven. Ben de sana güveniyorum.”', to: 's6b', set: 'kaan_guven', guven: { kaan: +1 } }] },

    s6b: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan donuyor. “Beş mi? Emin misin?” Başını sallıyorsun. Kaan kırmızı kalemle listenin altına kocaman yazıyor: BEŞİNCİ KOPYA. Dört kopya imha edildi. Biri dışarıda.', 'bes_kopya'],
      ['kaan', 'Tolga “kâğıt sıkıştı, birini baştan bastım” dedi, değil mi? Kâğıt sıkışır. Olur. Ama o beşinci sayfa nereye gitti? Sıkışan kâğıt çöpe gider. Çöpü kimse karıştırmadı.', 'bes_kopya'],
      [N, 'Kaan’ın yüzünde bir umut yanıp sönüyor. “Bu bir şey kanıtlamaz. Ama bir şey söyler. Teşekkür ederim.” Kelime ağzında yeni ayakkabı gibi duruyor.', 'bes_kopya'],
      [N, 'Kaan yorgun, acı bir gülümseme. “Hayır. Ben yapmadım. Cem Parlak salı bana iş teklif etti, evet. Reddettim. Ama kimse inanmayacak, biliyorum.”', 'kaan_sor_geri'],
      ['kaan', 'İlk kez biri bana geri sordu. Herkes sormadan karar verdi. Teşekkür ederim. Sanırım.', 'kaan_sor_geri'],
      [N, 'Kaan’ın omuzları iniyor. “Güven” diyor, tadına bakar gibi. “Bu hafta pahalı kelime.” Ama gözleri bir milim yumuşuyor.', 'kaan_guven'],
      ['kaan', 'Peki. Güveniyorum. Bu sana bir şey kazandırmaz, biliyorsun. Ama bana bir şey kazandırır. Bu gece uyuyabilirim belki.', 'kaan_guven'],
      [N, 'Selma Hanım odasından çıkıp ikinize bakıyor. Bir şey soracak gibi, sormuyor. Kavanozdan bir kâğıt çekip okuyor, geri atıyor.'],
      ['selma', 'Kavanoz bugün çok sessiz. Kimse bir şey atmadı. Korktuğunuz zaman fikir yazmazsınız. Bunu unutmayın. Korkuyu buradan çıkarın, fikri değil.'],
      [N, 'Selma Hanım çıkıp gidiyor ve terlik sesleri merdivende küçülüyor. Kaan önce kavanoza, sonra sana bakıyor.'],
      [N, 'Kaan ceketini alıyor. Işıkları kapatırken bir an durup sana bakıyor; karanlıkta yalnızca gözleri parlıyor, içlerinde Haliç’in ışıkları.'],
      ['kaan', 'Eve git. Ailen bekler. Benimki beklemez artık, alıştılar. Seninkiler daha alışmamış. Alıştırma.'],
      [N, 'Merdivende Kaan yine her katta ışığı yakıyor, sen geçince kapatıyor. Hanın kapısında bir şey diyecek gibi duruyor, demiyor, gidiyor.'],
      [N, 'Telefon titriyor. Annen: “Dayın geldi. Sevgi de. Yemek hazır. Nerdesin?” Sonra: “KPSS’nin son günü bugün. Unutmadın değil mi?”']],
      next: 'g3anne' },

    s7: { set: 'ev', on: ['anne', 'baba', 'dayi', 'sevgi'], lines: [
      [N, 'Kurtuluş’ta salon bayram gibi: açılır masa açılmış, en iyi örtü serilmiş. Başköşede tapuda çalışan dayın, yanında kuzenin Sevgi, belediyede memur, ailenin gözbebeği.'],
      [N, 'Kapıyı açar açmaz dayının sesi: gür, kendinden emin. Otuz yıl “Bir sonraki!” diye bağırmış memur sesi.'],
      [N, 'Masada her şey var: mercimek, kuru fasulye, pilav, cacık, annenin patlıcan salatası ve dayının getirdiği baklava.'],
      ['dayi', 'Gel bakalım reklamcı! Gel otur. Sevgi’yi anlatıyorduk. Kızımız belediyede şef oldu! Yirmi altı yaşında! Kadro, sigorta, tatil, emeklilik. Devlet kapısı.'],
      [N, 'Sevgi utangaç gülümsüyor. Çocukken yazlıkta o hep birinci olurdu, sen ikinci. Şimdi de bir şeylerde birinci, belli.'],
      ['sevgi', 'Abartma baba. Şef değil, şef yardımcısı. Ama evet, iyi. Sen nasılsın? Ajans mı diyordunuz? Reklam? Ne kadar güzel. Çok... renkli.'],
      [N, '“Renkli” kelimesini Sevgi öyle söylüyor ki ne demek istediği anlaşılmıyor; övgü mü, acıma mı? Belki ikisi birden, belki o da bilmiyor.'],
      [N, 'Annen önüne çorba koyarken kulağına eğiliyor: “Başvurunu yaptım bugün. Senin adına. Şifren bende vardı.” Annenin siber güvenlik anlayışı tek kelime: ben.', 'kpss_kayit'],
      [N, 'Annen çorba koyarken eğiliyor: “Bugün son gün. Gece yarısına kadar. Yemekten sonra beraber girelim mi?” Ertelediğin şey sofraya oturmuş, kaşığını almış.', 'kpss_ertele'],
      [N, 'Annen bir şey demeden çorba koyuyor. Kaydolmam dediğinden beri çorban bir kepçe eksik. Bunu bir tek sen fark ediyorsun. Protesto bu.', 'kpss_ret'],
      [N, 'Dayın ilk günden kadrolu olduğunu biliyor, annen söylemiş. Çayını kadeh kaldırır gibi kaldırıyor: “Kadroya!” Yalan bardağın içinde çalkalanıyor.', 'anneye_yalan'],
      [N, 'Baban köşede ekmeğini çorbaya batırıyor. Göz göze geliyorsunuz, dayını gösterip sadece senin görebileceğin kadar gözlerini deviriyor.'],
      ['dayi', 'Ee anlat bakalım. Ne yapıyorsunuz orada? Kaç para veriyorlar? Sigorta tam mı? Patron iyi mi? Bir şey olursa bana söyle, tanıdıklar var.'],
      [N, 'Bütün masa sana dönüyor. Kafanda bugün dönüyor: sepetteki telefonlar, Yalnıkat, Defne’nin titreyen sesi.']],
      ipucu: 'Bu sofrada söylediğin her şey yarın bütün aileye yayılacak. Bazı şeyler sofrada büyür, bazıları küçülür.',
      choices: [
        { t: 'Doğruyu söyle: “Zor bir hafta. Fikrimizi biri rakip ajansa sızdırdı.”', to: 's7b', set: 'sofra_dogru', guven: { anne: -1 } },
        { t: '“Her şey çok iyi dayı. Büyük bir müşteri için çalışıyoruz.” Gülümse.', to: 's7b', set: 'sofra_parlak', guven: { anne: +1 } },
        { t: 'Sevgi’ye dön: “Sen anlat. Belediyede bir gün nasıl geçiyor, gerçekten?”', to: 's7b', set: 'sofra_sevgi', guven: { anne: +1 } }] },

    s7b: { set: 'ev', on: ['anne', 'baba', 'dayi', 'sevgi'], lines: [
      [N, 'Dayın kaşığı bırakıyor. “Sızdırmak mı? Hırsızlık yani? Gördün mü ablacığım, ben demiştim. Özel sektör böyle. Kimse kimseye güvenmez.”', 'sofra_dogru'],
      [N, 'Annenin gözünde bir şey çatlıyor. Endişe mi, haklı çıkmak mı? Sevgi neredeyse imrenerek bakıyor. “Heyecanlı. Bizde hiçbir şey sızmaz. Çünkü hiçbir şey yok.”', 'sofra_dogru'],
      [N, 'Dayın memnun. “Büyük müşteri, aferin. Ama büyük müşteri gelir gider, devlet kalır.” Annen minnetle bakıyor. Gülümsemen yüzünde maske gibi ağırlaşıyor.', 'sofra_parlak'],
      [N, 'Sevgi şaşırıyor, kimse ona gerçekten sormamış. Önce “İyi işte” diyor, sonra anlatıyor: dosyalar, damgalar, beşte biten mesai. Sonra sesini alçaltıyor.', 'sofra_sevgi'],
      ['sevgi', 'Doğrusu sıkılıyorum. Çok. Ama babam mutlu. Annem mutlu. Ben de mutlu olmam gerektiğini biliyorum. Senin işin heyecanlı. Bazen kıskanıyorum. Söyleme kimseye.', 'sofra_sevgi'],
      [N, 'Baklava açılıyor. Dayın en büyük dilimi sana ayırıyor: “Reklamcılar tatlı sever.” Kendi esprisine kendi gülüyor. Sevgi göz deviriyor, göz göze gelip gülüyorsunuz.'],
      [N, 'Annen herkesin çayını tazeliyor. Senin bardağına gelince yavaşlıyor, tam ağzına kadar dolduruyor. Söylemediği her şey bu bardakta.']],
      next: 'g3sevgi' },

    s7c: { set: 'ev', on: ['anne', 'baba', 'dayi', 'sevgi'], lines: [
      [N, 'Dayın kapıda elini omzuna koyuyor. “Tapuda mülakat iki ay sonra. Sana bir yer tutuyorum. Puanın olursa olur. Düşün.” Kapı kapanıyor.'],
      [N, 'Baban bulaşıkları topluyor, annen yardım ediyor. Mutfaktan alçak sesler, sonra annenin kısa, şaşkın bir kahkahası.'],
      [N, 'Odana geçiyorsun, gün omuzlarında. Yatağa uzanıp telefonuna bakıyorsun; üç mesaj sırada bekliyor.'],
      [N, 'Kaan: “Yarın cumartesi. Ofis kapalı. Ama ben oradayım. Liste üstünde çalışacağım. Gelmek zorunda değilsin. K.”'],
      [N, 'Arda: “Yarın kafe kapalı. Parlak’ın klasörüne bakacağım. Bir şey bulursam sana ilk ben söylerim. Uyu.”'],
      [N, 'Defne: “Listeyi yaptım. Sekiz isim, üç soru, bir yazıcı. Sabah dokuzda Köprü’de mi? Termos bende.”'],
      [N, 'Üç ekran, üç davet, tek bir cumartesi. Popülerliğin tadını çıkar, çünkü hangisine önce cevap vereceğini seçmek zorundasın.']],
      ipucu: 'İlk cevap verdiğin kişi, bunu fark edecek. Ötekiler de.',
      choices: [
        { t: 'Kaan’a: “Geleceğim. Simit benden.”', to: 's8', set: 'mesaj_kaan', guven: { kaan: +1 } },
        { t: 'Arda’ya: “Dikkat et. Teşekkür ederim.”', to: 's8', set: 'mesaj_arda', guven: { arda: +1 } },
        { t: 'Defne’ye: “Dokuzda Köprü. Ben çay getiririm, sen listeyi.”', to: 's8', set: 'mesaj_defne', guven: { defne: +1 } }] },

    s8: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Mesajı gönderiyorsun. İki gri tik, sonra mavi; okundu. Cevap hemen gelmiyor ve telefonu göğsüne koyuyorsun.', 'mesaj_kaan'],
      [N, 'Bir dakika sonra Kaan: “Susamlı.” Sonra: “Lütfen.” Kaan Bey lütfen dedi. Karanlıkta tek başına gülüyorsun.', 'mesaj_kaan'],
      [N, 'Mesajı gönderiyorsun. Arda hemen yazıyor: “Sen de dikkat et. Ve uyu. Gerçekten.” Sonra bir şey daha: klavyeyle çizilmiş iki kulak.', 'mesaj_arda'],
      [N, 'Mesajı gönderiyorsun. Defne üç saniyede bir onay işaretiyle “Ortak” yazıyor. Sonra bir şey daha: “Termos iki kişilik. Annem aldı. Bilmeden.”', 'mesaj_defne'],
      [N, 'Öbür iki mesaj cevapsız duruyor. Dışarıda bir köpek havlıyor, karşıda bir televizyon kapanıyor.'],
      [N, 'Mutfaktan annenin sesi: “Sevgi”, “şef”, sonra senin adın. Baban kısa bir şey diyor, annen susuyor. Musluk açılıp kapanıyor.'],
      [N, 'Feride Hanım’ın bardağı masanda duruyor, ay ışığında ince beli parlıyor. “Bir şeyin başı olsun, sonu değil.”'],
      [N, 'Gözlerin kapanmak üzereyken telefon yeniden titriyor. Defne; saat on biri kırk geçiyor ve bu sefer bir fotoğraf yollamış.'],
      [N, 'Defne bir ekran görüntüsü atmış: kuzeni Ozan’dan dün gece gelen, Defne’nin bu akşama kadar açmadığı mesaj. Altına tek cümle yazmış: “Okudum. Bak.”'],
      [N, 'Ozan’ın mesajında bir ek var: “Yalinkat_On_Sunum_v3_tarama.pdf.” Altında: “Kuzen, sizin ajanstan biri bunu yolladı patronuma. Haberin olsun. Kimseye söyleme.”'],
      [N, 'v3. Basılı olan, hatalı olan. Tarama, yani kâğıttan. Ve “sizin ajanstan biri.”'],
      [N, 'Ofiste kaç kişi var? Sepette on iki telefon vardı. On iki kişi. Defne yazıyor, “yazıyor” beliriyor, kayboluyor, yine beliriyor.'],
      [N, 'Sonra son mesaj: “Ozan bu sabah o mesajı silmiş, bende kaldı. Kimin yolladığını Ozan bilmiyor, direkt Cem Parlak’a gitmiş. Ama bir şey daha yazmış: ‘Gönderen sizin müşteriyi ilk günden biliyormuş.’ Yarın konuşalım.”']],
      son: true,
      gelecek: 'Gelecek bölüm: Yazıcıdaki İz. Şifresi 1907 olan bir yazıcı, bir tarama dosyası ve herkesin “abi” dediği bir ofis. Kaan’ın Levent’teki öğle yemeği de bir fişten ibaret değil.' }
  }
};
