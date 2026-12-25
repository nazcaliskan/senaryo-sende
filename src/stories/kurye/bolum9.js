import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 9: "Kontrollü Teslimat"
// Kanon ve karar omurgası: docs/KURYE_KANON.md.
// Önceki bölümlerden okunan: sali_mutfak / sali_sokak / sali_balkon (8), k6_volkan_*, k7_aksam_*, k8_kamera_*, k5_ankara_*,
//   k2_anne_dogru, unlu, burak_kapisi.
// Büyük kararlar:
//   k9_anne_soyle / k9_anne_sakla      tehdidi annene söylemek
//   k9_kerem_savun / k9_kerem_kanun    karakol koridorunda Kerem
// Mini oyunlar: g9ara salonu hazırla (ara) · i3 süreli karar · g9kanit Kerem'in bilmediğini göster (kanıt).

export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  onceki: [
    ['Burak’ın sözleşmesini imzaladın.', 'k8_burak_imza'],
    ['Burak’la kendi sesiyle pazarlık ettin: herkese üç aylık kaza sigortası.', 'k8_burak_pazarlik'],
    ['Canlı yayında alçını gösterdin.', 'k8_kamera_kol'],
    ['Canlı yayında eylemi askıya aldın. Cemo kalabalığa yürüyüp gitti.', 'k8_kamera_askiya'],
    ['Canlı yayında mikrofonu Cemo’ya verdin.', 'k8_kamera_cemo'],
    ['Savcı Saadet Hanım’ı aradı: “Kurye arkadaşınızın annesi Gülten Hanım gece nöbetlerinde dikkat etsin.”']],
  gorevler: [
    { id: 'k9_teslim', ad: 'Kontrollü teslimat', alt: 'Saat birde telefon, saat üçte kapı. Zincirin bütün halkaları bugün aynı sokakta.',
      adimlar: [{ id: 'salon', ad: 'Salonu hazırla' }, { id: 'soru', ad: 'Savcıya doğru soruyu sordur' }, { id: 'kerem', ad: 'Kerem’i tanı' }], gerek: 2,
      odul: { not: 'Zincirin halkaları tek tek düşüyor.' } }],
  nodes: {
    g9soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Salı, saat bir. Saadet Hanım’ın ev telefonunun yanında küçük siyah bir cihazın kırmızı ışığı yanıyor.'],
      [N, 'Telefon çalıyor. Ekranda “Gizli numara.” Salondaki altı kişi aynı anda nefesini tutuyor.']],
      next: 'i0' },

    i0: { set: 'ev', bolum: 'Bölüm 9 · Kontrollü Teslimat', on: ['anne'], lines: [
      [N, 'Salı sabahı. Annen akşam yedideki gece nöbeti için çantasını hazırlıyor: termos, yedek çorap, bir paket bisküvi, okuma gözlüğü.'],
      [N, 'Dün gece Saadet Hanım’ın telefonda söylediği cümle hâlâ kulağında: “Kurye arkadaşınızın annesi Gülten Hanım. Gece nöbetlerinde dikkat etsin.”'],
      [N, 'Hülya Komiser sabah yedide yazdı: “Hastaneye sivil bir ekip yolluyorum. Annene söyleyip söylememek senin kararın.”'],
      [N, 'Annen çantasını kapatıyor. Babanın hırkasını koltuktan alıp omzuna atıyor; gece nöbetlerinde hep onu giyiyor.'],
      ['anne', 'Bugün o kadının işi var, değil mi? Saadet Hoca’nın. Bir şey yapacağınız belli, yüzünden okunuyor.', 'k2_anne_dogru'],
      ['anne', 'Bugün ne yapacaksın? Yine bana anlatmayacaksın, değil mi?', 'k2_anne_yalan']],
      ipucu: 'Bir sırrı annenden saklarsan onu korursun ya da onu yalnız bırakırsın. Hangisi olduğunu o karar verecek.',
      choices: [
        { t: 'Annenin karşısına otur. “Anne, seni de tehdit ettiler. Bu gece izin al.”', to: 'i0b', set: 'k9_anne_soyle', guven: { anne: +1 },
          buyuk: 'Annene tehdidi söyledin. Bu gece korkuyu beraber taşıyacaksınız.' },
        { t: '“Bir şey yok anne. Dikkat et yeter.” Hülya’ya yaz: “Ekibi gönderin, annem bilmesin.”', to: 'i0b', set: 'k9_anne_sakla',
          buyuk: 'Annenden yine bir şey sakladın, onu korumak için. Bunu bir gün öğrenecek.' }] },

    i0b: { set: 'ev', on: ['anne'], lines: [
      [N, 'Annen çantayı yere bırakıyor. Bir süre pencereye bakıyor, sonra telefonunu çıkarıp başhemşireyi arıyor.', 'k9_anne_soyle'],
      ['anne', 'Yirmi yılda ikinci kez “gelemem” diyorum. İkisi de bu ay. Ama nöbete değil, Saadet Hoca’nın yanına geliyorum.', 'k9_anne_soyle'],
      ['anne', 'Sen beni koruyacağına ben seni korurum. Ben bu işi yirmi yıldır yapıyorum.', 'k9_anne_soyle'],
      [N, 'Annen başını sallayıp hırkasının düğmelerini ilikliyor. “Dikkat ederim” diyor. Kapıdan çıkarken yanağına bir öpücük konduruyor. Bunu en son lisede yapmıştı.', 'k9_anne_sakla'],
      [N, 'Hülya’dan cevap geliyor: “Tamam. İki kişi. Hastanenin girişinde.”', 'k9_anne_sakla'],
      [N, 'Öğlene doğru Saadet Hanım’ın apartmanına gidiyorsun. Kapının önünde boyacı tulumlu iki adam bir merdiven taşıyor; ikisi de polis.']],
      next: 'i0c' },

    i0c: { set: 'sokak', on: ['cemo'], lines: [
      [N, 'Sokağın başında Cemo seni bekliyor. Mahalle Kuryesi’nin altı motoru fırının önüne, berberin yanına, çiçekçinin karşısına dağılmış; hepsi sipariş bekliyormuş gibi duruyor.'],
      [N, 'Rahim simit tablasının yanında, Ali alçısıyla berberin sandalyesinde oturuyor. Fırıncı Rıza bugün simitleri her zamankinden yavaş diziyor.'],
      ['cemo', 'Kimse yaklaşmayacak, kimse kahramanlık yapmayacak. Polis ne derse o. Ama biri kaçarsa gözümüzden kaçmaz.'],
      [N, 'Cemo telsiz yerine kullandıkları WhatsApp grubunun adını değiştirmiş: “Kurtuluş, salı.” Bir de kural koymuş grubun açıklamasına.']],
      ipucu: 'Bir mahallenin kuralı ne kadar basitse, o kadar uzun tutulur.',
      choices: [
        { t: 'Açıklamaya bak: “Yavaş git. Yalnız gitme.”', to: 'i0d', set: 'grup_kural', guven: { cemo: +1 } },
        { t: '“Abi, polisin işine karışmayalım. Uzak durun.”', to: 'i0d', set: 'grup_uzak' },
        { t: 'Grubun adına bir kelime ekle: “Kurtuluş, salı, Ankara.”', to: 'i0d', set: 'grup_ankara' }] },

    i0d: { set: 'sokak', on: ['cemo'], lines: [
      [N, 'Cemo’nun kaskının içindeki yazıdan bir parça. Altına herkes birer başparmak bırakmış, Nazmi Usta bile.', 'grup_kural'],
      [N, 'Cemo omuz silkiyor. “Uzağız zaten” diyor. “Mahalle dediğin uzaktan bakar. Yakına gelmeye gerek yok.”', 'grup_uzak'],
      [N, 'Cemo grubun adına bakıp gülüyor. “Şifreyi bilen biz de olalım” diyor.', 'grup_ankara'],
      [N, 'Saadet Hanım’ın apartmanına giriyorsun. Merdivenlerde boya kokusu var; boyacılar gerçekten de bir duvarı boyamışlar.']],
      next: 'i0x' },

    i0x: { set: 'apartman', lines: [
      [N, 'Üçüncü katta bir kapı hızla açılıyor. Atletli, terlikli bir amca kapısının kenarındaki taze boya lekesini gösteriyor.'],
      [N, '“Bu ne? Kim çağırdı bu boyacıları? Yönetim toplantısı olmadı ki!” diye bağırıyor. Sesi bütün merdiven boşluğunda yankılanıyor.'],
      [N, 'Boyacı tulumlu polislerden biri fırçayı havada tutup sana bakıyor. Yukarıda Saadet Hanım’ın kapısı aralanıyor.']],
      ipucu: 'Bu amca bağırmaya devam ederse sokaktaki herkes merdivene bakacak. Bugün kimsenin buraya bakmaması lazım.',
      choices: [
        { t: '“Yönetim boyatıyor amca. Kiracılar için, sürpriz.”', to: 'i1', set: 'komsu_yalan' },
        { t: 'Yanına eğil, fısılda: “Amca, polis bunlar. Bugün kapınızı açmayın.”', to: 'i1', set: 'komsu_dogru' },
        { t: '“Kusura bakmayın amca. Öğlen pideniz bizden, Lezzet Durağı’ndan.”', to: 'i1', set: 'komsu_pide' }] },

    i1: { set: 'apartman', on: ['saadet', 'hulya', 'mert?k7_aksam_mert', 'anne?k9_anne_soyle'], lines: [
      [N, 'Saadet Hanım’ın salonu bir karakol odasına dönmüş. Hülya Komiser pencerenin yanında, kulaklığı takılı. Ev telefonuna küçük siyah bir kayıt cihazı bağlanmış.'],
      [N, 'Mert de burada. Polisin cihazının yanına kendi kayıt cihazını koymuş, “Yedek” diyor. Hülya önce itiraz ediyor, sonra bırakıyor.', 'k7_aksam_mert'],
      [N, 'Annen mutfakta, Saadet Hanım’a çay demliyor. İkisi daha ilk on dakikada tansiyonlarını, ilaçlarını, hastaneyi konuşmaya başlamış.', 'k9_anne_soyle'],
      [N, 'Saadet Hanım her zamanki koltuğunda, dimdik oturuyor. Ruj sürmüş.'],
      ['hulya', 'Saat birde arayacaklar. Saat üçte görevli gelecek. Salon her zamanki gibi görünmeli. Bilezikler, kutu, telefon.']],
      next: 'i1x' },

    i1x: { set: 'apartman', on: ['saadet', 'hulya'], lines: [
      [N, 'Hülya sahte kutuyu sehpaya koyuyor: içinde işaretli kâğıtlar, üstünde gerçek kutunun kadifesi. Gerçek bilezikler yatak odasında, kilitli.'],
      [N, 'Saadet Hanım yalnızca birini ayırmış: 1987. Bileğine geçirmiş; hırkasının kolunun ucundan parlıyor.'],
      ['saadet', 'Bunu çıkarmam. Rauf’un ilkiydi. Bugün o da burada olsun.'],
      [N, 'Hülya bileziğe bakıyor, sonra sana. “Kapıdaki çocuk görürse gözü kalır” diyor. “Sen söyle.”']],
      ipucu: 'Bir bilezik bir plana sığar mı? Saadet Hanım’ın gözünde bu bilezik plandan büyük.',
      choices: [
        { t: '“Kalsın. Kolunuzu kapının arkasında tutarsınız.”', to: 'g9ara', set: 'bilezik_tak' },
        { t: '“Bir günlüğüne çıkarın Saadet Hanım. Akşam ilk iş takarsınız.”', to: 'g9ara', set: 'bilezik_cikar' },
        { t: '“Bana verin. Cebimde dursun, bitince ben takarım.”', to: 'g9ara', set: 'bilezik_cep' }] },

    g9ara: { set: 'apartman', lines: [
      [N, 'Telefondan önce salonu son bir kez hazırlıyorsun.']],
      ipucu: 'Görevli içeri girmeyecek ama kapı aralanınca salonu görecek. Her şey yerli yerinde olmalı.',
      oyun: { tur: 'ara', soru: 'Telefondan önce salonu hazırla: bilezikler, kutu, telefon.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'vazo', ad: 'Aslan kabartması', t: 'Aslan kabartmasının altındaki rafta kadife kese duruyor, boş. Rauf’un yirmi dokuz bileziği yatak odasında, kilitli; sahte kutuya hiçbiri girmeyecek.' },
          { yer: 'kalorifer', ad: 'Şömine', t: 'İşaretli kâğıtlarla dolu kutu şöminenin önünde bekliyor. Kapının yanındaki sehpaya taşıyorsun.' },
          { yer: 'telefon', ad: 'Şömine rafı', t: 'Ev telefonu şömine rafında, kayıt cihazının kablosu mumların arkasından dolanıyor. Kabloyu post halının altına itiyorsun.' },
          { yer: 'pencere', ad: 'Duvar pervazı', bos: true, t: 'Pervazın hizasından pencereye bakınca sokak görünüyor. Karşı balkonda Nermin Teyze bigudileriyle oturmuş, elinde bir dürbün.' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halının köşesi kalkık. Pamuk kalkık köşenin altına saklanmış.' },
          { yer: 'isik', ad: 'Duvar süslemesi', bos: true, t: 'Alçı çiçeğin kırık yaprağı hâlâ yerinde değil. Kimse yapıştırmamış.' }],
        sonucMetni: { tamam: 'Bilezikler, kutu, telefon. Salon hazır.', eksik: 'Telefon çalıyor. Kutu hâlâ şöminenin önünde.' } },
      choices: [
        { t: 'Salon hazır.', to: 'i1c', sonuc: 'tamam', set: 'g9_salon_hazir', adim: 'k9_teslim.salon' },
        { t: 'Telefon erken çaldı.', to: 'i1c', set: 'g9_salon_eksik' }] },

    i1c: { set: 'apartman', on: ['saadet', 'hulya'], lines: [
      [N, 'Saat bire yirmi var. Herkes yerinde, kimse konuşmuyor. Pamuk koltuğun altından çıkıp Hülya Komiser’in ayakkabısını kokluyor.'],
      [N, 'Üçüncü kattaki amcanın kapısı arada bir aralanıp kapanıyor. “Yönetim” lafına inanmamış.', 'komsu_yalan'],
      [N, 'Üçüncü kattaki amca kapısının önüne bir sandalye çekmiş, elinde bastonu. Boyacılara “Ben de nöbetteyim” demiş.', 'komsu_dogru'],
      [N, 'Aşağıdan bir motor sesi geliyor; salondaki herkes donuyor. Rahim, üçüncü kattaki amcanın pidesini getirmiş. Hülya uzun bir nefes veriyor.', 'komsu_pide'],
      ['hulya', 'Hanımefendi, telefon açılınca sesinizi değiştirmeyin. Ne kadar normal olursanız o kadar uzun konuşurlar.'],
      ['saadet', 'Ben kırk yıl müfettiş geldiğinde de sesimi değiştirmedim, komiserim.'],
      [N, 'Hülya ilk kez gülümsüyor. Sonra sana dönüp alçak sesle soruyor: “Senin aklındaki ne? Bu işten sonra ne yapacaksın?”']],
      ipucu: 'Bir polis sana bir şey soruyorsa genellikle cevabı zaten biliyordur. Ama senden duymak ister.',
      choices: [
        { t: '“Okula döneceğim. Galiba.”', to: 'i1d', set: 'hulya_okul', guven: { anne: +1 } },
        { t: '“Mahallenin santralindeyim. Orada kalırım.”', to: 'i1d', set: 'hulya_santral', guven: { cemo: +1 } },
        { t: '“Önce şu telefon çalsın komiserim.”', to: 'i1d', set: 'hulya_sus' }] },

    i1d: { set: 'apartman', on: ['saadet', 'hulya'], lines: [
      ['hulya', 'Benim kızım da mühendislik okuyor. İkinci sınıfta bırakmak istedi. Bırakmadı ama, ben bıraktırmadım.', 'hulya_okul'],
      ['hulya', 'Kooperatif kuran bir kurye daha görmedim. Görürsem çorbasını ben ısmarlarım.', 'hulya_santral'],
      [N, 'Hülya başını sallayıp kulaklığını düzeltiyor. “Doğru cevap” diyor.', 'hulya_sus'],
      [N, 'Saat bire bir var. Saadet Hanım fincanını tabağa bırakıp ellerini dizine koyuyor.']],
      next: 'i2' },

    i2: { set: 'apartman', on: ['saadet', 'hulya'], lines: [
      [N, 'Saat bir. Telefon çalıyor. Saadet Hanım ahizeyi kaldırıp hoparlöre basıyor.'],
      [N, 'Kibar ses: “Hanımefendi, nasılsınız? Bugün büyük gün. Görevlimiz saat üçte orada olacak.” Arkada yine telsiz cızırtısı.'],
      [N, 'Saadet Hanım oyalıyor; sesi bir öğretmenin sesi, sakin ve sabırlı. Hülya bir kâğıda yazıp sana uzatıyor: “Bir soru sordur. Konuşsun.”'],
      [N, 'Hangi soruyu yazacağını düşünüyorsun. Saadet Hanım gözünün ucuyla kâğıdı bekliyor.']],
      ipucu: 'Yalan söyleyen biri ezberinden çıkınca hata yapar. Onu ezberinden çıkaracak soruyu seç.',
      choices: [
        { t: '“Sicil numaranızı alabilir miyim, Savcı Bey?”', to: 'i2b', set: 'soru_ad', delil: 'kayit', adim: 'k9_teslim.soru' },
        { t: '“Görevli nasıl biri? Neyle tanıyacağım?”', to: 'i2b', set: 'soru_gorevli', delil: 'kayit', adim: 'k9_teslim.soru' },
        { t: '“Param hangi bankada korunacak? Adresi?”', to: 'i2b', set: 'soru_para', delil: 'kayit', adim: 'k9_teslim.soru' }] },

    i2b: { set: 'apartman', on: ['saadet', 'hulya'], lines: [
      [N, 'Savcı bir sicil numarası sayıyor. Ortasında bir rakamı iki kere söylüyor, sonra düzeltiyor. Hülya kaşını kaldırıyor.', 'soru_ad'],
      [N, '“Genç bir arkadaşımız. Yeşil bir çantası olacak.” Hülya bunu altını çizerek yazıyor.', 'soru_gorevli'],
      [N, 'Savcı bankanın adını söylerken arkadan bir metrobüs anonsu geçiyor: “Avcılar yönüne gidecek yolcularımız…” Hülya hemen telsizine bir şey fısıldıyor.', 'soru_para'],
      [N, 'Konuşma on dört dakika iki saniye sürüyor. Kapanmadan önce kibar ses bir cümle daha ekliyor: “Kurye arkadaşınızın annesine de selam söyleyin.”'],
      [N, 'Saadet Hanım ahizeyi yerine koyuyor. Elleri titremiyor. “Yalancının sesi hep fazla kibar olur” diyor. “Kırk yıl sınıfta dinledim.”'],
      ['hulya', 'Saat üç. Herkes yerine.']],
      route: [['sali_mutfak', 'i3m'], ['sali_balkon', 'i3b'], ['', 'i3s']] },

    i3m: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Mutfakta, kapının göremediği köşedesin. Buzdolabının kapağında Eyfel Kuleli mıknatıs duruyor. Saat üçe beş var.'],
      [N, 'Zil bir kere çalıyor. Saadet Hanım kapıyı zincirli aralıyor. Mutfağın aralık kapısından görevlinin sırtını görüyorsun: yeşil bir kurye çantası.']],
      next: 'i3' },
    i3b: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Nermin Teyze’nin balkonundasın. Nermin Teyze dürbünü sana uzatıyor. “Rauf Bey her akşam bu kapıdan elinde çiçekle girerdi” diyor. “Kırk yıl.”'],
      [N, 'Saat üçe beş var. Sokağın başından yeşil çantalı bir motor geliyor. Apartmanın önünde duruyor, kaskını çıkarıyor. Yüzünü dürbünle görüyorsun.']],
      next: 'i3' },
    i3s: { set: 'sokak', on: ['cemo'], lines: [
      [N, 'Fırıncı Rıza’nın önündesin. Sokağın iki ucunda Mahalle Kuryesi’nin motorları, sanki mola veriyorlarmış gibi duruyor. Cemo bir simit alıp sana uzatıyor.'],
      [N, 'Saat üçe beş var. Yeşil çantalı bir motor önünüzden geçip sarı apartmanın önünde duruyor. Kaskını çıkarınca yüzünü görüyorsun.']],
      next: 'i3' },

    i3: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Görevli çok genç, on dokuz belki yirmi. Bu yüzü tanıyorsun: Maslak’ta kurye girişinin önündeki bankta, elinde hesap kapanma mektubuyla oturan çocuk. Sırtındaki çanta eski bir Kapıda çantası, turuncusunun üstü yeşile boyanmış.'],
      [N, 'Çocuk “Ankara” diyor. Saadet Hanım zarfı ve kutuyu uzatıyor. Sonra plan dışı bir şey yapıyor.'],
      ['saadet', 'Evladım. Sen biliyor musun ne taşıdığını?'],
      [N, 'Çocuk donup kalıyor. O sırada Pamuk kapının aralığından kayıp merdivenlere kaçıyor. Çocuk eğilip kediyi tutmak istiyor.']],
      sure: 8,
      ipucu: 'Plan bir şeyi bekliyor: zarf el değiştirsin. Ama kapıdaki çocuk planın bilmediği bir şey.',
      choices: [
        { t: 'Kıpırdama. Planın işlemesine izin ver.', to: 'i3c', set: 'an_sakin', varsayilan: true },
        { t: 'Ortaya çık, Pamuk’u sen yakala.', to: 'i3c', set: 'an_mudahale', guven: { saadet: +1 } },
        { t: 'Hülya’ya “Çocuk bilmiyor” diye işaret et.', to: 'i3c', set: 'an_isaret' }] },

    i3c: { set: 'sokak', on: ['hulya'], lines: [
      [N, 'Kıpırdamıyorsun. Çocuk Pamuk’u içeri itip zarfı alıyor, merdivenlerden koşarak iniyor.', 'an_sakin'],
      [N, 'Ortaya çıkıp Pamuk’u yakalıyorsun. Çocuk yüzüne bakıyor; seni tanımıyor ama turuncu montunu tanıyor. Zarfı alıp koşarak iniyor.', 'an_mudahale'],
      [N, 'Hülya’ya el işareti yapıyorsun. Hülya başını sallıyor, telsizine “Çocuğa dokunmayın, arabayı istiyoruz” diyor.', 'an_isaret'],
      [N, 'Çocuk motoruna binip Feriköy Mezarlığı’na doğru sürüyor. Polis aracı tam köşede bir çöp kamyonunun arkasında kalıyor.'],
      [N, 'Volkan’dan bir mesaj düşüyor: “Kanal az önce yazdı. Araç değişti. Gri değil, beyaz bir Doblo. Mezarlığın arka kapısı.”', 'k6_volkan_icerde'],
      [N, 'Hülya telsize bağırıyor. Mezarlığa iki dakika var, polis aracı hâlâ çöp kamyonunun arkasında.']],
      ipucu: 'Bu sokakta polisten hızlı olan tek şey mahalle. Ya da hiçbir şey.',
      choices: [
        { t: 'Gruba yaz: “Yeşil çanta, mezarlığa gidiyor. Peşine düşün, yaklaşmayın.”', to: 'i3d', set: 'takip_ag', guven: { cemo: +1 }, if: '!k8_kamera_askiya' },
        { t: 'Hülya’ya bağır: “Bomonti’den dolanın, mezarlığın arka kapısı!”', to: 'i3d', set: 'takip_hulya' },
        { t: 'Bırak. İşaretli kâğıtların sinyali gidecek.', to: 'i3d', set: 'takip_birak' }] },

    i3d: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Telsizler sokağın öbür ucuna doğru uzaklaşırken salona geri dönüyorsun. Saadet Hanım kapının arkasında, sırtını kapıya yaslamış duruyor; zinciri hâlâ elinde.'],
      [N, 'Pamuk merdivenden geri gelmiş, Saadet Hanım’ın ayaklarının dibinde oturuyor. Sahte kutu gitmiş, sehpanın üstünde kutunun bıraktığı ince bir toz izi kalmış.'],
      [N, 'Saadet Hanım bileğindeki 1987’yi parmaklarıyla çeviriyor. Kapıda kolunu hiç öne uzatmamış; çocuk görmemiş.', 'bilezik_tak'],
      [N, 'Saadet Hanım yatak odasına gidip 1987’yi getiriyor ve bileğine geçiriyor. “Bir günlüğüne” diyor. “Fazla bile.”', 'bilezik_cikar'],
      [N, 'Cebinden 1987’yi çıkarıp Saadet Hanım’ın bileğine geçiriyorsun. Saadet Hanım bileziğe değil, senin alçılı eline bakıyor.', 'bilezik_cep'],
      ['saadet', 'İyi miydim? Sesim titredi mi? Kırk yıl sınıfta hiç titremedi, bugün titredi mi?']],
      ipucu: 'Bir öğretmen sana not soruyorsa, ona not ver.',
      choices: [
        { t: '“On üzerinden on, Saadet Hanım.”', to: 'i4', set: 'saadet_on', guven: { saadet: +1 } },
        { t: '“Titredi. Ama durmadı.”', to: 'i4', set: 'saadet_titredi', guven: { saadet: +1 } },
        { t: 'Bir şey deme, sarıl.', to: 'i4', set: 'saadet_saril', guven: { saadet: +1 } }] },

    i4: { set: 'sokak', mood: 'gergin', lines: [
      [N, 'Saadet Hanım gülüyor. “Fazla not verme” diyor. “Şımarırım.”', 'saadet_on'],
      [N, 'Saadet Hanım başını sallıyor. “En iyi cevap bu” diyor. “Bunu bir kâğıda yaz, buzdolabına asacağım.”', 'saadet_titredi'],
      [N, 'Saadet Hanım bir an kaskatı kalıyor, sonra kollarını sırtına dolayıp iki kere vuruyor. Rauf’tan sonra kimse ona sarılmamış.', 'saadet_saril'],
      [N, 'On iki kurye sokağın iki ucundan çıkıyor. Yeşil çantalı motoru izliyorlar, yaklaşmıyorlar. Mezarlığın arka kapısında araç bir benzinliğe sapınca Rahim çıkışı motoruyla kapatıyor.', 'takip_ag'],
      [N, 'Hülya’nın ekibi Bomonti’den dolanıp mezarlığın arka kapısına çıkıyor. Araç kırmızı ışıkta, iki polis aracının arasında kalıyor.', 'takip_hulya'],
      [N, 'İşaretli kâğıtların sinyali bütün gün şehirde dolaşıyor. Gece yarısı Esenyurt’ta bir apartmanda duruyor.', 'takip_birak'],
      [N, 'Gece yarısı polis Esenyurt’ta bir daireye giriyor. Dokuz telefon, üç genç adam, bir masa dolusu SIM kart.'],
      [N, 'Masada bir senaryo metni var. “Savcı Kemal” üç kişinin sırayla okuduğu bir metinmiş: “Kibar ol. Telsiz sesini aç. Kimseye söyleme cümlesini en az üç kez kur.”'],
      [N, 'Metnin yanındaki listede yirmi iki yaşlı kadının adı var. Bir de bir hasta bakıcının adı: Gülten.'],
      [N, 'Yeşil çantalı çocuğun adı Kerem. Kapıda hesabı kabul oranından kapanmış. Bu onun ilk işiymiş.']],
      next: 'i4c' },

    i4c: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Gece biri on geçe Hülya Komiser arıyor. Arkada telsiz sesleri, kapı çarpmaları. “Listede annenin adı var” diyor. “Hastanenin adı, nöbet saatleri, servis numarası. Bu adamlar evden önce hastaneye gitmeyi düşünmüşler.”'],
      [N, '“Daire boş artık” diyor Hülya. “Ama liste başka birinde de olabilir. Bu gece annenin yanında biri olsun.”'],
      [N, 'Annen şu an hastanede: ya Esra’nın başında, ya nöbette. Volkan’ın bebeği her an doğabilir.']],
      ipucu: 'Gece yarısı bir telefon, bir hastane koridoruna ne kadar çabuk varacağını belirler.',
      choices: [
        { t: 'Bir taksiye atla, hastaneye git.', to: 'i5', set: 'gece_taksi', guven: { anne: +1 } },
        { t: 'Cemo’yu ara: “Abi, hastaneye geç. Annemin yanında dur.”', to: 'i5', set: 'gece_cemo', guven: { cemo: +1 } },
        { t: 'Annene yaz: “Uyanık mısın? İyi misin?”', to: 'i5', set: 'gece_yaz' }] },

    i5: { set: 'resmi_daire', mood: 'gece', on: ['hulya'], lines: [
      [N, 'Taksi Şişli’ye doğru giderken Hülya bir mesaj atıyor: “Önce karakola uğra. Kerem burada, seni görmek istiyor.” Taksiyi karakola çevirtiyorsun.', 'gece_taksi'],
      [N, 'Cemo telefonu ilk çalışta açıyor. “Yoldayım” diyor, başka bir şey demiyor. Sen de Hülya’nın çağırdığı karakola gidiyorsun.', 'gece_cemo'],
      [N, 'Annen iki dakika sonra cevap veriyor: “Uyanığım. Esra’nın yanındayım. Sen neredesin?” Karakola gittiğini yazmıyorsun.', 'gece_yaz'],
      [N, 'Gece iki, karakol koridoru. Kerem bir sandalyede oturuyor, yeşil çantası kucağında. Ellerini dizlerinin arasına sıkıştırmış, titremesi geçmiyor.'],
      [N, 'Hülya Komiser yanına geliyor. “Bu çocuk bilmiyordu diyorsan, göster bana” diyor. “Benim savcıma bir şey götürmem lazım.”']],
      next: 'g9kanit' },

    g9kanit: { set: 'resmi_daire', mood: 'gece', on: ['hulya'], lines: [
      [N, 'Hülya kollarını kavuşturup bekliyor.']],
      ipucu: 'Kerem’in bilmediğini kanalın kendisi söylüyor.',
      oyun: { tur: 'kanit', kim: 'hulya', soru: 'Kerem’in ne taşıdığını bilmediğini nasıl gösterirsin?', esyalar: [
        { id: 'telegram', delil: 'telegram', sonuc: 'dogru', tepki: 'Hülya kanalın kurallarını okuyor: “Paketi açma. Soru sorma.” Başını sallıyor. “Bilmesin diye kurmuşlar.”' },
        { id: 'kayit', delil: 'kayit', sonuc: 'yanlis', tepki: 'Hülya kaydı dinliyor. “Bu savcının sesi” diyor. “Çocuğun değil.”' },
        { id: 'canta', ad: 'Kerem’in çantası', t: 'Yeşil. İçinde bir su şişesi ve bir hesap kapanma mektubu.', sonuc: 'dogru', tepki: 'Hülya çantadan çıkan mektubu okuyor: “Kabul oranınız yüzde doksanın altına düştüğü için hesabınız kapatılmıştır.” Bir şey demiyor.' }] },
      choices: [
        { t: 'Hülya ikna oldu.', to: 'i6', sonuc: 'dogru', set: 'g9_kerem_kurallar', adim: 'k9_teslim.kerem' },
        { t: 'Hülya ikna olmadı.', to: 'i6', set: 'g9_kerem_yok', adim: 'k9_teslim.kerem' }] },

    i6: { set: 'resmi_daire', mood: 'gece', on: ['hulya'], lines: [
      ['hulya', 'Tamam. Kurallar bilmesin diye yazılmış. Bu çocuk bir halka, ama zincir değil.', 'g9_kerem_kurallar'],
      ['hulya', 'Bilmediğine inanabilirim. Ama savcıya inanç götüremem.', 'g9_kerem_yok'],
      [N, 'Kerem başını kaldırıp sana bakıyor. Seni tanıyor; turuncu montunu, alçını.'],
      [N, 'Kerem’in ağzından tek bir cümle çıkıyor: “Kira vardı.”'],
      [N, 'Hülya sana dönüyor. “Bir tanık ifadesi yazacağım” diyor. “Sen ne diyorsun?”']],
      ipucu: 'Kerem’in yarını bu koridorda yazılıyor. Senin cümlen de o kâğıda girecek.',
      choices: [
        { t: '“Ben onu savunurum. Tanık olurum. Bilmiyordu, ben biliyorum.”', to: 'i6b', set: 'k9_kerem_savun', guven: { cemo: +1 },
          buyuk: 'Kerem için tanıklık edeceksin. Kerem bunu unutmayacak.' },
        { t: '“Kanun ne diyorsa o olsun. Bilmemek suçu silmez.”', to: 'i6b', set: 'k9_kerem_kanun',
          buyuk: 'Kerem’i kanuna bıraktın. Bir mahkeme salonunda seni hatırlayacak.' }] },

    i6b: { set: 'resmi_daire', mood: 'gece', on: ['hulya'], lines: [
      [N, 'Kerem başını ellerinin arasına alıyor. Hülya ifadeni yazarken bir kere bile kalemini durdurmuyor.', 'k9_kerem_savun'],
      [N, 'Kerem başını sallıyor. Koridordan çıkarken arkandan “Haklısın” diyor. Sesi çok küçük.', 'k9_kerem_kanun'],
      [N, 'Koridorun ucunda bir kapı açılıyor. Başörtüsü aceleyle bağlanmış, ayağında ev terliği olan bir kadın koşarak geliyor. Kerem’in annesi; mahallesindeki bakkaldan duymuş.'],
      [N, 'Kadın oğluna sarılmadan önce sana dönüyor. Turuncu montundan, alçından seni tanıyor gibi. “Sen de mi kuryesin evladım?” diyor. “Benim oğlum ne yaptı?”']],
      ipucu: 'Bir annenin sorusunu cevaplarken kendi anneni de düşünürsün.',
      choices: [
        { t: '“Bilmeden bir zarf taşıdı teyze. Bilseydi taşımazdı.”', to: 'i7', set: 'kerem_anne_dogru' },
        { t: '“Oğlunuza sorun teyze. Kendi ağzından duyun.”', to: 'i7', set: 'kerem_anne_sor' },
        { t: 'Kadının elini tut, sandalyeye oturt.', to: 'i7', set: 'kerem_anne_otur', guven: { anne: +1 } }] },

    i7: { set: 'hastane', mood: 'gece', on: ['volkan', 'cemo', 'anne'], lines: [
      [N, 'Kadın oğluna dönüp yüzünü avuçlarının arasına alıyor. Bir şey söylemiyor; Kerem ağlamaya başlıyor. Koridordan çıkarken arkandan “Allah razı olsun” diyor.', 'kerem_anne_dogru'],
      [N, 'Kadın oğlunun karşısına oturuyor. Kerem önce susuyor, sonra anlatmaya başlıyor. Kapıdan çıkarken ikisinin sesi hâlâ koridorda.', 'kerem_anne_sor'],
      [N, 'Kadını sandalyeye oturtuyorsun. Elleri buz gibi, tıpkı Saadet Hanım’ınkiler gibi. Hülya ona bir bardak su getiriyor.', 'kerem_anne_otur'],
      [N, 'Sabaha karşı annenin hastanesi. Volkan koridorda bir aşağı bir yukarı yürüyor. Sonra bir hemşire kapıyı açıyor: “Oğlunuz oldu. Üç kilo iki yüz gram.”'],
      [N, 'Annen nöbet yerine ziyaretçi olarak gelmiş, Esra’nın elini tutuyor. Sivil polisler girişte çay içiyor; annen onlara da bir bardak götürüyor.', 'k9_anne_soyle'],
      [N, 'Annen nöbette. Girişteki iki sivil polisi görüyor, kim olduklarını sorup öğreniyor. Sana doğru yürürken yüzü taş gibi.', 'k9_anne_sakla'],
      ['anne', 'Beni korumak için polis yollamışsın. Bana söylemeden. Ben de hasta bakıcıyım yavrum, beni yine yalnız bıraktın.', 'k9_anne_sakla'],
      [N, 'Volkan bebeği kucağına alıp yanına geliyor. “Adını koymadık” diyor. “Esra sen söyle diyor. Sen olmasan bu çocuğun babası bu gece nerede olurdu, bilmiyorum.”'],
      [N, 'Cemo kasketini çıkarıp Volkan’ın başına koyuyor. “Baba olmuşsun lan” diyor. Volkan ağlıyor.']],
      ipucu: 'Bir isim bir çocuğa verilir, ama bir hikâyeyi de taşır.',
      choices: [
        { t: '“Hakan Cemal.”', to: 'i7b', set: 'bebek_hakan', guven: { cemo: +1 } },
        { t: '“Osman. Benim babamın adı.”', to: 'i7b', set: 'bebek_osman', guven: { anne: +1 } },
        { t: '“Siz koyun abi. Sizin oğlunuz.”', to: 'i7b', set: 'bebek_volkan' }] },

    i7b: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Cemo bir süre bebeğe bakıyor, sonra arkasını dönüp pencereye gidiyor. Omuzları sarsılıyor.', 'bebek_hakan'],
      [N, 'Annen bebeğin adını duyunca elini ağzına götürüyor. Sonra bebeğin alnına dokunuyor. “Fırıncı olsun” diyor. “Sıcak ekmek gibi.”', 'bebek_osman'],
      [N, 'Esra “Umut” diyor. Volkan başını sallıyor. “Umut” diye tekrarlıyor, sanki ilk kez duyduğu bir kelime gibi.', 'bebek_volkan'],
      [N, 'Sabah sekizde Saadet Hanım’ın apartmanına uğruyorsun. Merdivenin ikinci katında, basamağa oturmuş iki kadın görüyorsun: Saadet Hanım ve bigudileriyle Nermin Teyze. Aralarında iki fincan kahve.'],
      [N, 'On iki yıldır konuşmuyorlarmış. Dün gece Nermin Teyze balkondan bütün operasyonu izlemiş, sabah olunca kahveyi pişirip karşıya geçmiş, zili iki kere çalmış.'],
      ['saadet', 'Rauf’un cenazesine gelmedi diye on iki yıl küstüm. Meğer hastanedeymiş. Kimse bana söylememiş, ben de sormamışım.'],
      [N, 'Nermin Teyze fincanını kaldırıp sana uzatıyor. “Sen de iç” diyor. “Bu sokakta kahve ikiyle değil, üçle içilir.”']],
      ipucu: 'İki eski komşunun arasına oturmak bir davettir. Ne kadar kalacağın sana kalmış.',
      choices: [
        { t: 'Basamağa otur, kahveyi al.', to: 'i8', set: 'kahve_otur', guven: { saadet: +1 } },
        { t: '“Ben kahvaltı getireyim, siz konuşun.”', to: 'i8', set: 'kahve_simit' },
        { t: 'Saadet Hanım’a: “Merci deyin ona. Sesli.”', to: 'i8', set: 'kahve_merci', guven: { saadet: +1 } }] },

    i8: { set: 'ev', son: true, lines: [
      [N, 'Basamağa oturuyorsun. Kahve acı ve sıcak. Nermin Teyze Rauf Bey’in her akşam elinde çiçekle eve girişini anlatıyor; Saadet Hanım her cümlede düzeltiyor, ikisi de gülüyor.', 'kahve_otur'],
      [N, 'Fırıncı Rıza’dan üç simit alıp dönüyorsun. Merdivende iki kadın hâlâ konuşuyor; senin geldiğini bile fark etmiyorlar.', 'kahve_simit'],
      [N, 'Saadet Hanım bir an sana, sonra Nermin Teyze’ye bakıyor. “Merci” diyor, sesli. Zarflara yazdığı kelimeyi bu sefer Nermin Teyze’nin yüzüne söylüyor.', 'kahve_merci'],
      [N, 'Çarşamba sabahı telefonunda dört mesaj var.'],
      [N, 'Saadet Hanım: “Cuma akşamı herkesi Lezzet Durağı’na yemeğe çağırıyorum. Bir şey açıklayacağım.”'],
      [N, 'Üniversite: “Kayıt yenileme için son gün cuma, saat 17.00.”'],
      [N, 'Kapıda: “Seni yeni yüzümüz yapmak istiyoruz. Cuma öğlen görüşelim. Pazarlama Ekibi.”', 'unlu'],
      [N, 'Burak: “Cuma öğlen ofisteyim. Sana son bir teklifim var.”', 'burak_kapisi'],
      [N, 'Cemo: “Cuma saat üçte kooperatifin imzası. On iki lokanta, yedi kurucu ortak lazım. Biri sen olur musun?”']],
      gelecek: 'Cuma. Saat üçte bir imza, saat beşte bir kayıt, akşam sekizde Saadet Hanım’ın açıklaması. Hepsi aynı gün.' }
  }
};
