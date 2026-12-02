import { N } from '../_ortak.js';

// Hesab-ı Kehribar · Bölüm 7: "İki Kilit, İki Anahtar"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: yanmış ambarın iskelesi, gece (iki reise vapurda gördüklerini anlatırsın) -> yirmi yıl önceki gece: Şahin'in ve
//   Kadir'in anlattığı (kupa ikilisi, iki kilit, Hüsnü'nün vasiyeti; Kadir kartı Mualla'yı kurtarmak için işaretledi) ->
//   ambarın içi, zemin kasası: iki anahtar (boş kasa, yanık mektup parçası: "...adada, Hüsnü Bey. Kimse bilmesin. Saniye
//   bilir. M.") -> gaz lambası (fitil kısık: yangın lambadan değil) -> hastane, sabah (Rüstem) -> karakol (Komiser Halit,
//   itfaiye raporu, seyir defteri) -> mahalle, çarkçı Yusuf'un evi (seyir defterinin sureti) -> Şahin'in konağının kapısı,
//   akşam (Leyla kapıyı kapatır) -> yokuş, gece (Kadir Baba: "Mualla yaşıyor olabilir") -> vestiyer.
// Bölüm sonu (son: true): Saniye kırk bir yıldır ilk kez dokuzda vestiyerde değil; kürk yok. Defter ilk sayfasında açık:
//   kırk bir yıl önceki "11. Mualla Hanım'ın kürkü. Emanet. Sahibi dönene kadar." satırının altında bugünün tarihi:
//   "11. Kürk. Sahibine götürüldü."
//
// Mekânlar: iskele (yanmış ambarın içi 'iskele' + 'gece'/'yangin' ile), hastane, resmi_daire (karakol), sokak.
// YENİ MEKÂN YOK. YENİ KARAKTER YOK. Çarkçı Yusuf ve oğlu anlatıcı ağzından (konuşan karakter değil).
// Önceki bölümlerden okunan bayraklar: kamara, rustem_kacirdi / rustem_birakti / rustem_bilgi, karti_verdi / karti_sakladi /
//   ferit_blof, silahli, ferite_dur / leylayi_aldi / sessiz_izle, kadirin_gozu / kadire_ragmen, muallaya_kadeh,
//   sigortayi_soyledi, halite_sigorta / halite_kart, nejat_casus, pusula_leyla, leyla_yarisi, ambara_girdi, ferit_polise,
//   rustemi_tuttu, kurk_astin, dans, leyla_ovgu, sahine_soz.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   hepsini_anlatti / rustemi_anlatti / leyla_anlatsin   iki reise vapuru nasıl anlattın
//   kadire_hak / kadire_sitem / kadire_soru               Kadir'in itirafına cevabın
//   birlikte_actilar / kendin_actin / leyla_kadir_acti    kasayı kim açtı
//   lambayi_gosterdi / lamba_polise / lamba_yerinde       gaz lambası (ilk ikisi lamba_fitili)
//   rustem_ifade / rustem_koru / rustem_af                hastanede Rüstem
//   halit_rapor / halit_tutanak / halit_yusuf             karakolda
//   yusuf_soz / yusuf_tehdit / yusuf_cocuk                çarkçı Yusuf (yusuf_soz, yusuf_cocuk: seyir_defteri)
//   leyla_ozur / leyla_saniye / leyla_ters                Leyla'nın kapısında
//   adaya_leyla / adaya_kadir / adaya_yalniz              adaya kimle
// Ölçerler: kadir, sahin, leyla.

export const cast = {};

export const bolum7 = {
  start: 'h1',
  nodes: {
    // ---------- Yanmış ambarın iskelesi ----------
    h1: { set: 'iskele', bolum: 'Bölüm 7 · İki Kilit, İki Anahtar', mood: 'gece', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Yirmi yıl önce bu iki adam aynı gece aynı masayı devirdi. Bu gece, aynı iskelede, o masanın altında neyin kaldığını sana anlatacaklar.'],
      [N, 'Ama önce senden bir şey isteyecekler ve vereceğin şey, yarın sabah hangisinin sana sırtını döneceğini belirleyecek.'],
      [N, 'İskele kararmış; tahtaların arasından siyah, ağır, ağzında köpük olan deniz görünüyor. Ambarın kapısındaki Komiser’in mendili rüzgârda bir sallanıyor, bir duruyor.'],
      [N, 'Kadir Baba ile Şahin Reis yan yana duruyor, arabaları iskelenin başında aynı tarafa park edilmiş, şoförler içeride, motorlar kapalı. Bütün semt uyuyor, ya da uyuyormuş gibi yapmakta pek ustalaşmış.'],
      [N, 'Leyla bir adım geride, paltosunun yakası kalkık, kulaklarında Mualla Hanım’ın küpeleri. Vapurdan indiğinden beri onlara dokunmadı; dokunamıyor.'],
      [N, 'Filikadan inen Rüstem’i Hilmi arabaya taşıdı; bileği şişmiş, yüzü morarmış. Kadir Baba yeğeninin yanına bir kere gidip eğildi, bir şey söyledi ve geri geldi; ne söylediğini kimse duymadı.', 'rustem_kacirdi'],
      [N, 'Rüstem hâlâ o vapurun karnında ve Kadir Baba bunu bilmiyor. Bilseydi bu iskelede bu kadar sakin durmazdı.', 'rustem_birakti'],
      [N, 'Rüstem’i vapurda bırakmıştın, ama ondan bir isim almıştın: Saniye. Bu isim dilinin ucunda bir taş gibi duruyor.', 'rustem_bilgi'],
      [N, 'İç cebinde poliçenin sayfası var ve köşesi her nefeste göğsüne batıyor; Eski Ambar’ın sözleşmesinin üç gece önce yaptığı gibi.', 'kamara'],
      [N, 'Cebinde maça kızı yok; onu Ferit’in avucuna bıraktın. Kadir Baba henüz bilmiyor, ama gözleri bir kere senin göğsüne, cebinin olduğu yere gidiyor.', 'karti_verdi'],
      [N, 'Belinin arkasında, iki reisin önünde bir tabanca duruyor. Kadir Baba yolladı; Şahin Reis görmüyor, ya da görüyor ve hiçbir şey demiyor.', 'silahli'],
      ['sahin', 'Vapurda ne gördün? Ferit ne dedi? Kızıma ne dedi? Sana ne teklif etti? Sırayla. Hiçbirini atlamadan.'],
      ['kadir', 'Benim gözüm oldun bu gece. Gözümün gördüğünü bilmek isterim. Hepsini.', 'kadirin_gozu'],
      ['kadir', 'Gitme demiştim. Gittin. Şimdi anlat. Gidişinin bir faydası olsun.', 'kadire_ragmen'],
      [N, 'Leyla sana bakıyor. Vapurda olanların hepsini o da gördü, ya da yarısını; hangi yarısını anlatacağını bekliyor.'],
      [N, 'Deniz iskelenin ayaklarını dövüyor. Ne anlatacaksın?']],
      ipucu: 'İki reisin önünde her şeyi anlatmak dürüstlüktür ama her şey herkesin taşıyabileceği bir yük değildir. Neyi söylediğin, kimin seni koruyacağını ve kimin senden korunacağını belirler.',
      choices: [
        { t: 'Hepsini anlat: sofrayı, kartı, poliçeyi, Rüstem’i, küpeleri. Hiçbirini atlamadan.', to: 'h1r', set: 'hepsini_anlatti', guven: { sahin: +1 } },
        { t: 'Rüstem’i ve Ferit’in teklifini anlat; küpeleri Leyla’ya bırak', to: 'h1r', set: 'rustemi_anlatti', guven: { kadir: +1 } },
        { t: '“Önce Leyla anlatsın. Küpeleri o taşıyor. Hikâye onun.”', to: 'h1r', set: 'leyla_anlatsin', guven: { leyla: +1 } }] },

    h1r: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Anlatıyorsun: boş sandalyeyi, barış masasının kopyasını, Kara Cemil’in destesini, Rüstem’in morarmış yüzünü, Ferit’in teklifini. Ve en son, küpeleri.', 'hepsini_anlatti'],
      [N, 'Şahin Reis küpe kelimesini duyunca başını kızına çeviriyor, Leyla ise babasına bakmıyor. Kadir Baba gözlerini kapatıyor; uzun, çok uzun.', 'hepsini_anlatti'],
      [N, 'Rüstem’i anlatıyorsun: ambar kapağını, ipleri, ıslığı, Ferit’in teklifini, kartı. Kadir Baba yeğeninin adını duyunca cevizini avucunda sıkıyor; ceviz çatırdıyor ama kırılmıyor.', 'rustemi_anlatti'],
      [N, 'Küpeleri anlatmıyorsun. Leyla sana bakıyor; bu, bir şeyi saklamanı istemediğini söyleyen bir bakış değil, teşekkür eden bir bakış.', 'rustemi_anlatti'],
      [N, 'Leyla bir adım öne çıkıp ilk kez elini kulağına götürüyor ve küpeyi çıkarıyor. Avucunda iskele lambasına tutuyor.', 'leyla_anlatsin'],
      ['leyla', 'Baba. Bu küpeler Mualla Hanım’ınmış. Dedem anneme vermiş. Ferit babasının sandığındaki fotoğraftan tanıdı. Bunu bana bir yabancı söyledi. Sen neden söylemedin?', 'leyla_anlatsin'],
      [N, 'Şahin Reis kızının avucuna uzun süre bakıyor, sonra yüzüğünü bir kere çeviriyor. “Bilmiyordum” diyor; yirmi yıldır bilmediği bir şeyi ilk kez itiraf eden bir adamın sesiyle.', 'leyla_anlatsin'],
      [N, 'Kartı Ferit’e verdiğini söylediğinde Kadir Baba kıpırdamıyor. Yalnızca elindeki cevizi Şahin Reis’in görmeyeceği tarafa, paltosunun cebine koyuyor; bir kapının kapanması gibi.', 'karti_verdi'],
      [N, 'Ferit’e “dört gün düşüneyim” dediğini söylediğinde Şahin Reis’in dudağının kenarı kıpırdıyor. “Blöf” diyor, “karşı tarafın sağ kolu blöf yapmayı biliyor. Bunu bilmek iyi.”', 'ferit_blof'],
      [N, 'Poliçenin sayfasını cebinden çıkarıyorsun ve Şahin Reis onu lambanın altına tutup rakamı bir kere okuyor. “Taşa” diyor, “benim iskelemin taşına.”', 'kamara'],
      [N, 'Sonra uzun bir sessizlik geliyor: deniz, rüzgâr, mendil. Kadir Baba ile Şahin Reis birbirine bakıyor; ilk kez göz göze.'],
      ['sahin', 'Kadir. Sen mi anlatacaksın, ben mi?'],
      ['kadir', 'Sen başla. Sen içtin. Ben hatırlıyorum.']],
      next: 'h2' },

    // ---------- Yirmi yıl önceki gece ----------
    h2: { set: 'iskele', mood: 'gece', on: ['sahin', 'kadir'], lines: [
      [N, 'Şahin Reis paltosunun cebinden bir şişe değil, bir su matarası çıkarıp kapağını açıyor ve bir yudum alıyor. Su; yirmi yıldır yalnızca su.'],
      ['sahin', 'Yirmi yıl önce bir genç adam kapıma geldi. Yirmi beş yaşındaydı belki. Elinde bir kâğıt. Maça kızı. Köşesinde bir çentik. Dedi ki, babanız bu kâğıtla kazandı. Hileyle. Ortağı Kadir.'],
      ['sahin', 'Babam hastaydı. Yatağındaydı. Gidip sormadım. Sormadım Kadir. Bir şişe açtım. Hayatımda ilk ve son kez. Sonra Yakamoz’a geldim.'],
      [N, 'Şahin Reis anlatırken sesi değişmiyor, ama matarayı tutan eli beyazlıyor; parmak boğumları iskele lambasında iki sıra kemik gibi.'],
      ['sahin', 'Kadir masadaydı. Senin yerinde, salonun ortasında. Ben masaya bir kâğıt fırlattım. Desteden ilk ne çıktıysa; bir kupa ikilisi. Dedim ki, babamı hilekâr yaptın. Söyle, yaptın mı?'],
      ['kadir', 'Yaptım dedim. Yaptım. Yalan söyleyemezdim; o kâğıdı ben işaretlemiştim.'],
      ['sahin', 'Neden diye sordum. Söylemedi. Yirmi yıl söylemedi. Ben de masayı devirdim. Sonra o devrilen masanın üstünden geçip yüzüne bir yumruk attım. Kadir karşılık vermedi. Hiç.'],
      [N, 'Kadir Baba elini çenesine götürüyor; yirmi yıldır yaptığını belki kendisi de bilmediği bir alışkanlık. Çenesinin sol yanında ince, eski bir iz var.'],
      ['kadir', 'Sabah Hüsnü geldi. Hasta yatağından kalkıp geldi. İkimizi bu iskeleye çağırdı. Burada, bu tahtaların üstünde. Elinde iki asma kilit, iki anahtar.'],
      ['kadir', 'Dedi ki: Bu ambarı biriniz tek başına açamayacak. Bir anahtar Kadir’de, bir anahtar Şahin’de. Açtığınız gün birbirinizi affetmiş olursunuz. Açmadığınız sürece bu bina sizin utancınız olsun.'],
      [N, 'Kadir Baba bunu anlatırken eli kendiliğinden cebine, anahtarın yirmi yıl durduğu yere gidiyor; Şahin Reis’in eli de. İki yaşlı adam, iki cep, aynı hareket.'],
      ['sahin', 'Bir ay sonra öldü. Yirmi yıl açmadık. Bina çürüdü. Biz çürüdük.'],
      [N, 'Şahin Reis susuyor, Kadir Baba susuyor. Ama Kadir Baba’nın susması başka; bir şey söylemeye hazırlanan birinin susması.'],
      ['kadir', 'Neden işaretledim, onu şimdi söyleyeyim. Kırk bir yıl sonra. Cemil, Mualla’nın sözleşmesini o gece başka bir şehre, başka bir adama satacaktı. Sabah gemiyle. Mualla ağladı. Hüsnü tespihini koydu. Yetmezdi. Cemil’in destesi işaretliydi zaten; kendi destesi. Ben de onun işaretinin üstüne kendi işaretimi koydum.'],
      ['kadir', 'Hileyi hileyle yendim. Mualla o gece gitti. Özgür. Ama bunu söylersem nereye gittiğini de söylemem gerekirdi. Hüsnü’yle yemin ettik. Ölene kadar. Hüsnü öldü. Ben ölmedim.'],
      [N, 'İskelede kimse kıpırdamıyor. Şahin Reis babasının sırrını, babasının yeminini yirmi yıl sonra düşmanının ağzından duyuyor ve elindeki mataranın kapağı tahtaların üstüne düşüyor.'],
      [N, 'Kadir Baba sana dönüyor; yaşlı gözleri ıslak değil, kuru ve çok yorgun. Senden bir şey bekliyor.']],
      ipucu: 'Bir adam kırk bir yıllık bir hileyi itiraf ediyor; bir kadını kurtarmak için yaptığı bir hileyi. Ona söyleyeceğin şey, onun bu yükü bundan sonra kiminle taşıyacağını belirler.',
      choices: [
        { t: '“Haklıydın Baba. Ben de olsam aynısını yapardım.”', to: 'h2r', set: 'kadire_hak', guven: { kadir: +1 } },
        { t: '“Yirmi yıl susmak da bir hile Baba. İki aile bunun bedelini ödedi.”', to: 'h2r', set: 'kadire_sitem', guven: { sahin: +1, kadir: -1 } },
        { t: '“Mualla Hanım nereye gitti Baba? Hâlâ bilmiyor musun?”', to: 'h2r', set: 'kadire_soru', guven: { leyla: +1 } }] },

    h2r: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Kadir Baba başını yavaşça sallıyor. “Biliyorum” diyor, “yapardın. Bu yüzden seni seçtim, bir sabah iskelede. Ayakkabımı boyamanı istemedim; gözüne baktım.”', 'kadire_hak'],
      [N, 'Şahin Reis sana bakıyor ve kaşları kalkıyor. Karşı tarafın sağ kolu kendi reisine yirmi yılın hesabını soruyor; Şahin Reis bunu yirmi yılda hiç görmedi.', 'kadire_sitem'],
      ['kadir', 'Haklısın. Hile hiledir. Ama susmak... susmak bir sözdü. Hüsnü’ye verdiğim söz. Sözünü tutan adam bazen herkese borçlanır.', 'kadire_sitem'],
      ['kadir', 'Bilmiyorum. Hüsnü biliyordu. Bir adaya gitti, dedi bir kere. Hangi ada, söylemedi. Benim bilmemi istemedi. Ben onu arardım çünkü. Arayacağımı biliyordu.', 'kadire_soru'],
      [N, 'Leyla Kadir Baba’ya ilk kez düşman tarafın reisi olarak değil, Mualla Hanım’ı arayacak bir adam olarak bakıyor.', 'kadire_soru'],
      [N, 'Şahin Reis matarasının kapağını yerden alıp paltosunun iç cebinden paslı, büyük bir anahtar çıkarıyor. Ambarın anahtarı; yirmi yıl göğsünde taşımış.'],
      [N, 'Kadir Baba da cebinden aynı pasta, aynı büyüklükte bir anahtar çıkarıyor. Rüstem onu iskelede düşürmüştü, Kadir Baba da o gece halkasına geri takmıştı.', 'rustemi_tuttu'],
      [N, 'Kadir Baba da cebinden aynı pasta, aynı büyüklükte bir anahtar çıkarıyor. Rüstem’in kilitli odasında, yastığın altında bulunmuş; kaçarken bırakmış, ya unutarak ya bilerek.', '!rustemi_tuttu'],
      ['sahin', 'Rüstem’in söylediği kasa. Ambarın zemininde. Babam onu da iki anahtarla yaptırdı. Kapıyla aynı anahtarlar. Kapıyı açmaya yirmi yılda cesaret edemedik. Kasayı bir haftada başkaları açtı.'],
      [N, 'İki anahtar iki avuçta, iki reis sana bakıyor ve ambarın içi karanlık. Komiser kimse girmesin dedi, hem de hiç kimse; ama bu ambar bu iki adamın utancı, ya da affı.'],
      ['kadir', 'Hüsnü öyle dedi: açtığınız gün birbirinizi affetmiş olursunuz. Kapı yandı. Kilit yok artık. Ama kasanın kilidi duruyor.'],
      [N, 'İki anahtar, bir kasa. Kim açacak?']],
      ipucu: 'Bir kilidi kimin çevirdiği, kimin kimi affettiğini gösterir. İki el, bir el ya da üç kişi: her biri bu yaşlı adamların aklında başka bir cümle olarak kalır.',
      choices: [
        { t: '“İkiniz. Aynı anda. Hüsnü Reis öyle istedi.”', to: 'h3', set: 'birlikte_actilar', guven: { sahin: +1, kadir: +1 } },
        { t: 'İki anahtarı da al: “Ben açarım. Benim günahım yok bu kapıda.”', to: 'h3', set: 'kendin_actin', guven: { kadir: -1, leyla: +1 } },
        { t: 'Şahin Reis’in anahtarını Leyla’ya ver: “Biri Kadir Baba’nın eli, biri Hüsnü Reis’in torunu.”', to: 'h3', set: 'leyla_kadir_acti', guven: { leyla: +1, sahin: -1 } }] },

    // ---------- Ambarın içi: kasa ----------
    h3: { set: 'iskele', mood: 'yangin', on: ['kadir', 'sahin', 'leyla'], delil: ['bos_kasa', 'mualla_mektubu'], lines: [
      [N, 'Ambarın içinde fenerin ışığı kararmış duvarlarda geziniyor; tavan yok, yukarıda yıldızlar var. Yerde kül, cam, erimiş demir ve içlerinde kararmış taşlar duran sandık iskeletleri.'],
      [N, 'Ayağının altında kararmış, erimiş bir şişe dibi çatırdıyor; biraz ötede bir tane daha. Kapının dibinde, sandıkların arasında, arka pencerenin altında; üç yer, tam Komiser’in dediği gibi.'],
      [N, 'Taşlar yanmamış, çünkü taş yanmaz. Bir sigortacının gözünde bu ambar dolusu mal kül oldu; gerçekte yalnızca taşlar biraz ısındı, belki de hayatlarının en sıcak gecesini yaşadılar.'],
      [N, 'Köşede eski kayığın kararmış omurgası ve eriyip yere yapışmış balık ağı ipleri var. Ortada, külün altında demir bir kapak; Leyla eğilip elleriyle külü süpürüyor ve kapakta iki anahtar deliği beliriyor.'],
      [N, 'Kadir Baba bir yandan, Şahin Reis öbür yandan eğiliyor ve iki yaşlı diz aynı anda çatırdıyor. Anahtarlar deliklere giriyor; “Bir, iki” diyor Kadir Baba, “Üç” diyor Şahin Reis ve aynı anda çeviriyorlar.', 'birlikte_actilar'],
      [N, 'İki reis kapağın iki yanında, dizlerinin üstünde, yirmi yıldır ilk kez aynı yere bakıyor ve kapak açılıyor. İkisi de bir an kıpırdamıyor; sonra Şahin Reis kalkmak için, ya da başka bir şey için, Kadir Baba’nın omzuna dokunuyor.', 'birlikte_actilar'],
      [N, 'İki anahtar senin ellerinde, biri sağda biri solda; eğiliyorsun. İki reis arkanda ayakta izliyor; çeviriyorsun ve kilit önce direniyor, sonra pes ediyor.', 'kendin_actin'],
      [N, 'Kapağı kaldırırken arkanda bir nefes duyuyorsun; Kadir Baba’nın mı, Şahin Reis’in mi, ayıramıyorsun. Belki ikisinin birden; yirmi yıl tuttukları bir nefes.', 'kendin_actin'],
      [N, 'Leyla anahtarı alıp Kadir Baba’nın karşısına diz çöküyor; iki ailenin en yaşlısı ile en genci. Kadir Baba ona bakıp “Sen say” diyor, Leyla sayıyor ve aynı anda çeviriyorlar.', 'leyla_kadir_acti'],
      [N, 'Şahin Reis arkada, kızının sırtına bakıyor ve bir şey söylemiyor. Ama elini paltosunun cebinde, anahtarın yirmi yıl durduğu boş yerde tutuyor.', 'leyla_kadir_acti'],
      [N, 'Kasa demirden, derin, bir sandık kadar büyük. İçi boş.'],
      [N, 'Tamamen değil: dipte, demirin pasına yapışmış, yarısı yanmış bir kâğıt var. Yangın kasanın içine girmemiş, ama kapağın aralığından sızan sıcak kâğıdın kenarlarını kömürleştirmiş.'],
      [N, 'Leyla kâğıdı bir kelebeğin kanadını tutar gibi iki parmağıyla alıp fenerin ışığına tutuyor. Mürekkep solmuş ama okunuyor; ince, eğik, eski bir el yazısı.'],
      ['leyla', '“...adada, Hüsnü Bey. Kimse bilmesin. Saniye bilir. M.”'],
      [N, 'Saniye bilir. Ambarın içinde kimse nefes almıyor.'],
      [N, 'Saniye; kırk bir yıldır vestiyerde duran, kırk bir yıldır “götürdüler” diyen kadın.'],
      [N, 'Rüstem’in ağzından duyduğun isim bu; Ferit’in halası. Şimdi bir de Mualla Hanım’ın mektubunda.', 'rustem_bilgi'],
      [N, 'Gece yarısı omuzlarından aldığın kürkün astarındaki o kalın, katlı kâğıtların hışırtısı aklına geliyor. Bu kasanın içinden çıkan kâğıtlar mı onlar?', 'kurk_astin'],
      ['kadir', 'Saniye. Kırk bir yıl. Benim gazinomun kapısında. Her sabah dokuzda. Bana çay koydu. Kırk bir yıl.'],
      [N, 'Kadir Baba’nın sesi kırılmıyor, ama bir adım geri çekilip yanmış duvara yaslanıyor. Kül paltosunun sırtına bulaşıyor ve fark etmiyor.']],
      next: 'h3b' },

    // ---------- Ambarın içi: lamba ----------
    h3b: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Şahin Reis mektup parçasını Kadir Baba’dan alıp bir kere daha okuyor ve geri veriyor. Bir şey diyecek oluyor, demiyor; yirmi yıl sonra ilk kez bir kâğıdı Kadir Baba’nın elinde bırakıyor.'],
      [N, 'İki reis biri kâğıdı, biri feneri tutarak dışarı çıkıyor. Ambarda sen, Leyla ve köşedeki masanın yanmış iskeleti kalıyorsunuz.'],
      [N, 'Masanın ayağının dibinde, külün içinde bir şey parlıyor ve Leyla’nın gözü onu önce görüyor. Dizlerinin üstüne çöküp külü eliyle itiyor.'],
      [N, 'Gaz lambası bu; üç gece önce bu masanın üstünde duran, Leyla’nın fitilini açtığı lamba. Masa çökünce yere düşüp külün altında kalmış; camı is içinde, ama çatlamamış.'],
      [N, 'Leyla lambayı iki eliyle kaldırıp fitilin vidasını çeviriyor; vida sonuna kadar kısılmış, fitil haznenin içinde kupkuru. Bu lamba o sabah yanmıyordu.'],
      ['leyla', 'Ben açtım. Sonra... sonra kapatmışım. Kapattığımı hatırlamıyorum. Ama kapatmışım. Elim kapatmış.'],
      [N, 'Leyla lambanın camını paltosunun yeniyle siliyor; isin altından sağlam, temiz, tek bir çatlağı bile olmayan cam çıkıyor. Onarımcı gözleri camı bir kere daha, bir daha yokluyor.'],
      [N, 'Leyla’nın sesi ince bir çizgiye dönüyor. Üç gündür taşıdığı yük omuzlarından kayıyor ve ne yapacağını bilemiyor; ağlamak mı, gülmek mi.'],
      [N, 'Yangının sabahı lambanın başında ben de vardım, yarısı benim demiştin. Leyla şimdi lambayı sana uzatıyor; yarısı senin.', 'leyla_yarisi'],
      [N, 'Yangının sabahı ambarın eşiğinden aldığın, bezle tıkanmış, Yakamoz yazılı şişe aklında. Yangın üç şişeden başladı; bu lambadan değil.', 'ambara_girdi'],
      [N, 'Lamba Leyla’nın ellerinde, isli ve sağlam. Ne yapacaksın?']],
      ipucu: 'Bir kanıt bir insanı aklayabilir; ama kime gösterildiğine göre. Leyla’nın gözünde, Komiser’in defterinde ya da hiç kimsenin elinde: lamba başka bir şey söyler.',
      choices: [
        { t: 'Lambayı Leyla’nın ellerinin üstünden tut: “Bak. Sen kapatmışsın. Bitti.”', to: 'h3r', set: 'lambayi_gosterdi', delil: 'lamba_fitili', guven: { leyla: +1 } },
        { t: '“Bunu sabah Komiser’e götüreceğiz. Senin adın da kâğıtta temize çıksın.”', to: 'h3r', set: 'lamba_polise', delil: 'lamba_fitili', guven: { sahin: +1 } },
        { t: '“Yerine koy Leyla. Komiser kimse dokunmasın dedi. Yerinde dursun.”', to: 'h3r', set: 'lamba_yerinde', guven: { kadir: +1 } }] },

    h3r: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Ellerini onun ellerinin üstüne koyuyorsun ve lamba ikinizin arasında kalıyor. Leyla bir süre lambaya bakıyor, sonra başını eğip bir saniyeliğine alnını senin omzuna dayıyor; Cevdet’in avucuna yaptığı gibi.', 'lambayi_gosterdi'],
      ['leyla', 'Üç gün. Üç gün bir ambarı yaktığımı sandım. Kimseye söylemedim. Sen biliyordun.', 'lambayi_gosterdi'],
      [N, 'Leyla başını kaldırıyor; gözleri ıslak ama gülüyor. “Komiser” diyor, “babam polise bir şey götürmez. Ben götüreceğim. Babamın kızı polise gidiyor; semt bunu da konuşur.”', 'lamba_polise'],
      [N, 'Lambayı paltosunun eteğine bir bebeği sarar gibi sarıyor; ya da bir delili.', 'lamba_polise'],
      [N, 'Leyla bir an sana bakıp lambayı külün içine, bulduğu yere geri koyuyor ve elini bir süre üstünde tutuyor. “Haklısın” diyor düz bir sesle, “yerinde dursun.”', 'lamba_yerinde'],
      [N, 'Ama kalkarken sana bakmıyor. Üç gündür taşıdığı yükü bıraktı; ama bırakmasına yardım eden sen olmadın.', 'lamba_yerinde'],
      [N, 'Dışarıda gökyüzü ağarmaya başlıyor; dördüncü günün sabahı. İki reis iskelenin ucunda kâğıdı aralarında tutmuş okuyor, bir daha okuyor.'],
      [N, 'Kadir Baba’nın telefonu çalıyor; arayan hastaneden Hilmi. Rüstem uyanmış ve seni istiyor.', 'rustem_kacirdi'],
      [N, 'Kadir Baba’nın telefonu çalıyor; arayan hastaneden Hilmi. Rüstem’i sabah ezanında iskelenin dibinde bulmuşlar, biri onu bir filikayla bırakıp gitmiş; yaşıyor ve seni istiyor.', '!rustem_kacirdi']],
      next: 'h4' },

    // ---------- Hastane: Rüstem ----------
    h4: { set: 'hastane', on: ['rustem', 'kadir'], lines: [
      [N, 'Semtin küçük hastanesinin koridorlarında çamaşır suyu ve eski çay kokusu var. Uykulu bir hemşire bir kâğıdı imzalatmak için Kadir Baba’nın peşinden koşuyor.'],
      [N, 'Bekleme salonunda biri Kadir Baba’nın, biri Şahin Reis’in iki adam aynı bankta, aynı gazeteyi bölüşmüş oturuyor; biri spor sayfasını, öbürü bulmacayı okuyor. Seni görünce ikisi birden kalkıyor; barış, bazen bir bulmacanın boş kutularında başlar.'],
      [N, 'Rüstem’in odası koridorun sonunda. Pencereden deniz görünüyor ve denizin ortasında, yine, beyaz bir nokta.'],
      [N, 'Rüstem yatakta, sağ bileği alçıda; filikadan iskeleye atlarken kayıp tahtaya düşmüş. Yüzündeki morluk sararmaya başlamış.', 'rustem_kacirdi'],
      [N, 'Rüstem yatakta; yüzü sargılı, bir gözü kapalı. Ferit onu sabaha karşı bir mesaj gibi bir filikayla iskelenin dibine bırakmış; elinde sıkıca tuttuğu bir nane şekeri kâğıdı varmış.', '!rustem_kacirdi'],
      [N, 'Kadir Baba yatağın başında ayakta duruyor; bir sandalye var ama oturmuyor. Yeğenine uzun uzun, sabırla, bir şeyi tartar gibi bakıyor.'],
      ['rustem', 'Kuzum. Geldin. Nane şekeri getirdin mi? Bu hastanenin çayı berbat.'],
      [N, 'Gülüyor; gülerken yüzü acıyor, buruşturuyor ve yine gülüyor. Rüstem’in en eski huyu bu: canı yanınca güler.'],
      [N, 'İlk gün Rüstem’i Şahin Reis’e teslim etmeye razı olmuştun ve Rüstem bunu hatırlıyor. Ama bugün bakışında kin yok; ambar kapağını kaldıran elin aynı el olduğunu da hatırlıyor.', 'rustem_teslim'],
      [N, 'Kilitli odada ona nane şekeri vermiştin, vapurda bir tane daha. Cebinden üçüncüyü çıkarıp alçısının yanına bırakıyorsun; Rüstem gözlerini kapatıp açıyor, teşekkür bu.', 'rustem_seker'],
      ['rustem', 'Dayı. Sana bir şey söyleyeceğim. Sonra ne yaparsan yap. Barış sabahı ben salonun penceresindeydim. Ezandan yarım saat önce. Beyaz vapur ambarın iskelesine yanaştı. İki adam indi. Ellerinde şişeler. Üç şişe.'],
      [N, 'Rüstem anlatırken alçısını öbür eliyle tutuyor ve gözleri pencerede, beyaz noktada. O nokta onu duyabilirmiş gibi alçak sesle konuşuyor.'],
      ['rustem', 'Biri çarkçı Yusuf’tu. Bizim mahalleden. Topal bacağından tanıdım. Öbürünü tanımadım. Ferit güvertedeydi. Beyaz takımıyla. Sigara içiyordu. Ferit sigara içmez.'],
      ['rustem', 'Kimseye söylemedim. Ben de o sözleşmeye imza atmıştım. Söylesem beni de yakarlardı. Sonra Ferit beni vapura aldı; konuşalım dedi. Konuşmanın sonunu biliyorsun.'],
      [N, 'Kapının aralığından bir hemşire bakıp geri çekiliyor. Koridorda bir tekerlekli sandalye gıcırdıyor, bir yerde bir radyo hava durumunu okuyor: poyraz, yarın sabah dinecek.'],
      [N, 'Kadir Baba sonunda yatağın kenarına oturuyor ve elini yeğeninin alçısının üstüne koyuyor. Bastırmıyor, yalnızca koyuyor.'],
      ['kadir', 'Yedi yaşındaydın. Annen seni eşiğime bıraktı. Bu el benim elim dedim iskelede. Kırıldı. Kırık el yine benim elim.'],
      [N, 'Rüstem dayısına bakıyor, gözleri doluyor, sonra sana dönüyor. Bir şey istiyor; ne istediğini kendisi de bilmiyor.']],
      ipucu: 'Rüstem’in tanıklığı bir silah; ama kimin elinde, ne zaman patlayacağına göre. Polis, sabır ya da af: her biri onu masada başka bir yere oturtur.',
      choices: [
        { t: '“Komiser’e anlatacaksın Rüstem. Bugün. Ben yanında olacağım.”', to: 'h4r', set: 'rustem_ifade', guven: { sahin: +1 } },
        { t: '“Kimseye söyleme. Masaya kadar. Ezan okunurken anlatacaksın.”', to: 'h4r', set: 'rustem_koru', guven: { kadir: +1 } },
        { t: 'Kadir Baba’ya dön: “Baba. Onu affet. Burada, şimdi, ben görürken.”', to: 'h4r', set: 'rustem_af', guven: { leyla: +1, kadir: -1 } }] },

    h4r: { set: 'hastane', on: ['rustem', 'kadir'], lines: [
      [N, 'Rüstem yutkunuyor: “Komiser. Bizim ailede kimse polise bir şey anlatmadı; ben ilk olacağım. Dayım beni yine de yeğeni sayar mı?” Kadir Baba cevap vermiyor, ama başını sallıyor.', 'rustem_ifade'],
      [N, 'Rüstem başını sallıyor. “Ezan” diyor, “hep ezanda. Bu ailenin bütün hesapları ezanda kapanır.” Kadir Baba sana bakıyor; gözünde bir onay var, bir silahın kılıfında kalması gibi.', 'rustem_koru'],
      [N, 'Kadir Baba sert gözlerle sana dönüyor. “Benden af istiyorsun” diyor, “bir hastane odasında, gözümün önünde. Yeğenim beni satarken affetmedim; şimdi mi?”', 'rustem_af'],
      [N, 'Sonra yeğenine dönüp uzun bir süre bakıyor. Elini alçının üstünden kaldırıp bir ateşi ölçer gibi Rüstem’in alnına koyuyor: “Sus kuzum. Dinlen.” Rüstem susuyor ve ağlıyor.', 'rustem_af'],
      [N, 'Koridordan ayak sesleri geliyor ve hemşire kapıyı aralıyor. “Komiser Bey aşağıda” diyor, “sizi soruyor. Karakola gelmenizi rica ediyormuş. Kibarca söyledi ama.”'],
      [N, 'Komiser Halit kibarca bir şey rica ettiyse, bu semtte bunun bir anlamı vardır. Çıkarken pencereye bakıyorsun; beyaz nokta hâlâ yerinde.']],
      next: 'h5' },

    // ---------- Karakol ----------
    h5: { set: 'resmi_daire', on: ['halit'], lines: [
      [N, 'Semtin karakolu küçük ve eski; floresan lambası bir yanıp bir sönen bir oda. Duvarda solmuş bir harita, masada bir daktilo ve yanında bir termos var.'],
      [N, 'Komiser Halit masanın arkasında; şapkası masanın kenarında, kalemi kulağının arkasında. Önünde iki dosya duruyor; biri ince ve yeni, öbürü kalın, sararmış, köşeleri yıpranmış.'],
      [N, 'Leyla lambayı paltosuna sarılı getirip Komiser’in masasına bırakıyor. Komiser lambayı ışığa tutup fitilin vidasını çeviriyor: “Kısık. Not ettim.”', 'lamba_polise'],
      ['halit', 'İtfaiyenin raporu çıktı. Resmî olanı. Üç ayrı başlangıç noktası, üç ayrı yanıcı madde kabı. Kasıtlı. Kundaklama. Bunu artık kâğıt söylüyor, ben değil.'],
      [N, 'Komiser’e sigorta etiketinin numarasını iki gün önce sen vermiştin. Komiser ince dosyadan sigorta şirketinin yazısını çıkarıyor: “Hasar başvurusu yapıldı. Dün. Yangından üç gün sonra. Hızlılar.”', 'halite_sigorta'],
      [N, 'Komiser’e maça kızını göstermiştin. Kalın dosyayı açıp yirmi yıl önceki tutanağı sana çeviriyor; kendi el yazısı, genç ve dik: “Masanın altında bir kupa ikilisi.”', 'halite_kart'],
      [N, 'İskelede Ferit’in vapurunu Komiser’e sen yazdırmıştın. Komiser defterinin o sayfasını açıyor ve altına eklenmiş yeni satırı gösteriyor: “Seyir defteri istendi. Avukatı cevap verdi: defter tadilatta.”', 'ferit_polise'],
      ['halit', 'Seyir defteri tadilattaymış. Bir defter nasıl tadilata girer, otuz yıldır polisim, ilk kez duydum. Avukatı çok kibar bir adam. Kibar avukatlardan korkarım.'],
      [N, 'Rüstem’in anlattıklarını Komiser’e sen getirdin ve Komiser yazıyor; yavaş, her kelimeyi iki kere okuyarak. Çarkçı Yusuf, üç şişe, beş otuz beş, beyaz takım.', 'rustem_ifade'],
      [N, 'Floresan bir kere daha yanıp sönüyor ve Komiser başını kaldırıp ona bakıyor; bir yıldır bu lambayı değiştirmelerini istiyor, değiştirmiyorlar. Emekli olunca değiştirecekler herhâlde, ona veda hediyesi olarak.'],
      ['halit', 'Bir yangın, bir sigorta, bir vapur. Elimde bir tanık var belki, bir lamba var, bir rapor var. Ama seyir defteri yoksa vapur o sabah orada değildi. Kâğıt öyle diyor.'],
      [N, 'Komiser termosundan kapağa çay dolduruyor ve önce kendisi içiyor, sonra kapağı sana uzatıyor. Kendi termosundan ilk kez birine çay veriyor olabilir; elindeki kapağa öyle bakıyor.'],
      [N, 'Komiser kalın dosyayı kapatıp elini kapağın üstüne koyuyor; bir yıl sonra emekli olacak bir adamın yaşlı, kalın damarlı eli.'],
      ['halit', 'Bir yıl sonra emekli oluyorum. Bu dosyayı yirmi yıl önce açtım. Kapatmadan gitmek istemiyorum. Sana bir şey sorayım: benden ne istiyorsun?']],
      ipucu: 'Bir polis sana ne istediğini sorduğunda, aslında neyi riske atmaya hazır olduğunu soruyor. Rapor, eski bir tutanak ya da bir isim: her biri başka bir kapıyı aralar.',
      choices: [
        { t: '“İtfaiye raporunun bir suretini. Ezanda masaya koymak için.”', to: 'h5r', set: 'halit_rapor', guven: { sahin: +1 } },
        { t: '“Yirmi yıl önceki tutanağı. O geceyi herkes kendi anlatıyor; bir de kâğıt anlatsın.”', to: 'h5r', set: 'halit_tutanak', guven: { kadir: +1 } },
        { t: '“Çarkçı Yusuf’un adresini. Seyir defteri onun ellerinden geçti.”', to: 'h5r', set: 'halit_yusuf', guven: { leyla: +1 } }] },

    h5r: { set: 'resmi_daire', on: ['halit'], lines: [
      [N, 'Komiser bir süre düşünüp raporun bir suretini çıkarıyor, katlayıp üstüne hiçbir şey yazmadığı bir zarfa koyuyor. “Bunu ben vermedim” diyor, “rüzgâr verdi. Karakolun camı açıktı.”', 'halit_rapor'],
      [N, 'Komiser yorgun, eski bir gülümsemeyle gülümseyip kalın dosyadan sararmış sayfayı çıkarıyor ve sana uzatıyor. “Yirmi yıldır kimse istemedi” diyor, “okuyun. Şahin Bey de okusun; bir kere.”', 'halit_tutanak'],
      [N, 'Tutanakta genç bir polisin dik harfleri var: “Şahin Bey’in kendi ifadesi: Kadir Bey karşılık vermedi. Kadir Bey’in ifadesi: Şikâyetçi değilim. Tanık Hüsnü Bey: Çocuklarım kavga etti.” Çocuklarım; Hüsnü Reis ikisine birden çocuklarım demiş.', 'halit_tutanak'],
      [N, 'Komiser kâğıdına yokuşun öbür yüzünde, balıkçıların mahallesinde bir adres yazıyor. “Yusuf’un evi” diyor, “karısı Nesrin Hanım, oğlu motorcu. Yusuf topal ama hızlı kaçar; kapıyı çalarsan, nazik çal.”', 'halit_yusuf'],
      ['halit', 'Yusuf’a git. Ben gidersem kapıyı kapatır. Sen gidersen belki aralar. Ama dikkat et. Kibar avukatlar kibar adamlar yollar.'],
      [N, 'Komiser şapkasını alıp başına koyuyor. “Ben bir çay içeceğim” diyor, “kendi termosumdan. Siz bu arada ne yaparsanız yapın, ben görmedim.”']],
      next: 'h6' },

    // ---------- Mahalle: çarkçı Yusuf ----------
    h6: { set: 'sokak', on: ['leyla'], lines: [
      [N, 'Yokuşun öbür yüzündeki balıkçı mahallesinde ağlar balkonlarda kuruyor, kapı önlerinde kasalar duruyor. Sokağın ortasında bir kedi ve bir martı aynı balık başına bakıyor; ikisi de barış masasına oturmaya hiç niyetli değil.'],
      [N, 'Yusuf’un evi iki katlı ve boyası dökük; kapının yanında duvara yaslanmış bir motor pervanesi, bir çocuk oyuncağı gibi duruyor. Pencereden eski bir şarkı çalan bir radyonun sesi geliyor.'],
      [N, 'Leyla kapıyı çalmadan önce saçını, sonra paltosunun yakasını düzeltiyor. “Bir balıkçı evine Şahin Reis’in kızı geliyor” diyor alçak sesle, “en azından düzgün görüneyim.”'],
      [N, 'Kapıyı önlüklü, elleri un içinde bir kadın açıyor: Nesrin Hanım. Seni görünce kapıyı yarı kapatıyor, Leyla’yı, Şahin Reis’in kızını görünce tamamen kapatmak istiyor ama kapatamıyor.'],
      [N, 'Kapının arkasından bir erkek sesi, sonra aksak bir adım geliyor. Yusuf; elli yaşlarında, sakallı, sol bacağı kısa, elinde bir çay bardağı. Seni tanıyor, Kadir Baba’nın sağ kolunu bu semtte herkes tanır.'],
      [N, 'Yusuf’un arkasında, merdivenin başında, şapkasında mavi dümen olan on beş yaşında bir çocuk duruyor; vapurun motorcusu. Önce babasına, sonra sana bakıyor.'],
      [N, 'Dün gece motorun dümeninde bir harf görmüştün: Y. Bu çocuğun babasının harfi.', 'leyla_ovgu'],
      [N, 'Yusuf’un sesi kalın ama titrek: “Ben bir şey bilmiyorum. Hiçbir şey. Kaptan bilir, armatör bilir. Ben çarkçıyım; ben makineyi bilirim.”'],
      [N, 'Yusuf bunu söylerken bardağı titriyor ve çay tabağa dökülüyor. Bilmeyen bir adam bu kadar titremez.'],
      [N, 'Leyla bir adım öne çıkıp Nesrin Hanım’ın unlu ellerine bakıyor ve “Börek mi?” diyor. Nesrin Hanım şaşırıyor, “Ispanaklı” diyor; Leyla gülümsüyor ve kapı bir parmak daha açılıyor.'],
      [N, 'Mutfaktan börek kokusu geliyor ve Nesrin Hanım tepsiyi fırından çıkarıp masaya koyuyor; bu evde misafire börek koymadan konuşulmaz. Kimse yemiyor ama tepsi ortada, buğusu yükseliyor ve gerginliği biraz olsun yumuşatıyor.'],
      [N, 'Yusuf sizi küçük salonuna alıyor. Duvarda Beyaz Körfez değil, eski bir şehir hattı vapurunun resmi var; altında iki bacağı sağlam, makinenin başında genç bir Yusuf.'],
      [N, 'Yusuf resme bakarken kendi kendine konuşuyor: otuz yıl şehir hatları, makineye sıkışan bir bacak, erken emeklilik, sonra Ferit Bey, bir maaş, oğluna bir iş. “Ne dese yaparım” diyor, “ne dese.”'],
      [N, 'Nejat’ın Ferit’in masasındaki takvimde gördüğü kırmızı çarpı aklına geliyor: beş otuz beş. Bu adamın elleri o saatte makinenin başındaydı.', 'nejat_casus'],
      [N, 'Radyodaki şarkı bitiyor ve spiker poyraz yüzünden bir vapur seferinin iptalini okuyor. Yusuf radyonun sesini kısıyor; elleri yağlı, tırnaklarının dibi siyah, bir makinecinin silinmeyen elleri.'],
      [N, 'Yusuf bir kere masanın çekmecesine bakıp gözünü kaçırıyor. Çekmece kilitli değil.'],
      [N, 'Oğlu merdivende, Nesrin Hanım mutfağın kapısında, Yusuf masanın başında, çekmecenin önünde. Nasıl konuşacaksın?']],
      ipucu: 'Korkan bir baba üç şeyden biri için konuşur: kendini kurtarmak, ailesini korumak ya da çocuğunun gözünde küçülmemek. Hangisine dokunduğun, çekmecenin açılıp açılmayacağını belirler.',
      choices: [
        { t: '“Yusuf Usta. Kadir Baba’nın sözü: ezandan sonra sana ve ailene kimse dokunmayacak.”', to: 'h6r', set: 'yusuf_soz', delil: 'seyir_defteri', guven: { kadir: +1 } },
        { t: '“Konuşmazsan o şişeleri senin taşıdığını Komiser’e ben söylerim.”', to: 'h6r', set: 'yusuf_tehdit', guven: { sahin: +1, leyla: -1 } },
        { t: 'Merdivendeki çocuğa dön: “Baban o sabah ne yaptı, sen biliyor musun?”', to: 'h6r', set: 'yusuf_cocuk', delil: 'seyir_defteri', guven: { leyla: +1 } }] },

    h6r: { set: 'sokak', on: ['leyla'], lines: [
      [N, 'Yusuf bir süre sana bakıyor; Kadir Baba’nın sözü bu semtte bir tapudan sağlamdır. Çekmeceyi açıp katlanmış bir kâğıt çıkarıyor: kendi el yazısıyla seyir defterinden kopyalanmış bir sayfa.', 'yusuf_soz'],
      [N, '“Kopyaladım” diyor Yusuf, “o sabah, bir gün beni suçlarlar diye. Ferit Bey defteri kasaya kaldırdı, tadilat dedi. Çarkçı her şeyi iki kere yazar; makine bozulursa diye.”', 'yusuf_soz'],
      [N, 'Yusuf’un yüzü bir kapı gibi, sertçe kapanıyor. “Söyle” diyor, “git söyle. Ben şişeleri taşımadım, makinedeydim. Ama söyle; ben de derim ki Kadir’in adamı beni tehdit etti.”', 'yusuf_tehdit'],
      [N, 'Nesrin Hanım kapıyı açıp size yolu gösteriyor. Leyla çıkarken ona dönüp “Kusura bakmayın” diyor ama Nesrin Hanım cevap vermiyor; kapı arkanızdan kapanıyor ve kilit iki kere dönüyor.', 'yusuf_tehdit'],
      [N, 'Sokağa çıktığınızda arkanızdan koşan ayak sesleri geliyor; oğlan, elinde katlanmış bir kâğıtla. “Babam kopyalamıştı” diyor nefes nefese, “annem verdi. Babama söylemeyin.” Kâğıdı avucuna sıkıştırıp geri koşuyor.', 'yusuf_tehdit'],
      [N, 'Ama bu kâğıdı sana tehdidin vermedi; bir annenin korkusu verdi. Bunu unutmayacaksın.', 'yusuf_tehdit'],
      [N, 'Çocuk merdivenden inip babasının yanına geçiyor. “Ben biliyorum” diyor, “o sabah babam eve gelince ağladı. Makine dairesinde ağladı, sonra evde. Kopyaladığı kâğıdı yastığının altına koydu.”', 'yusuf_cocuk'],
      [N, 'Yusuf oğluna uzun süre bakıyor. Sonra elini çekmeceye uzatıp katlanmış kâğıdı çıkarıyor ve sana değil, oğluna veriyor; oğlu da sana veriyor.', 'yusuf_cocuk'],
      [N, 'Kâğıdı açıyorsun: kareli, yağlı parmak izli, seyir defterinden kopyalanmış bir sayfa. “Barış sabahı. 05.35. Eski Ambar İskelesi. Yanaşıldı. Armatör emri. 05.48. Ayrılış.” Altında Yusuf’un imzası ve kaptanın parafının bir eşi.', 'delil_seyir_defteri'],
      [N, '05.35. Nejat Ferit’in takviminde bu saati kırmızı kalemle görmüştü.', 'nejat_casus'],
      [N, 'Leyla omzunun üstünden kâğıda bakıyor. Beş otuz beşte siz ambarın içindeydiniz, farların arasında; on dakika sonra çıktınız ve vapur yanaştığında ambar boştu.'],
      [N, 'Sokağın başında bir kedi martıyı kovalıyor. Leyla birden duruyor, yüzü değişmiş; sana dönüyor.']],
      next: 'h7' },

    // ---------- Şahin'in konağının kapısı: Leyla ----------
    h7: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Akşam iniyor ve iskelenin dibindeki büyük taş evin, Şahin Reis’in konağının önündesiniz. Kapının iki yanında iki fener, kapıda bir adam; Leyla kapının önünde duruyor, girmiyor.'],
      [N, 'Bütün gün yan yana yürüdünüz; bir ambarın külünü, bir hastanenin koridorunu, bir karakolun floresanını, bir balıkçı evinin böreğini paylaştınız. Ama Leyla yokuşu inerken bir kere bile konuşmadı.'],
      ['leyla', 'Bir şey soracağım. Dürüst cevap ver. Vapurda Ferit’in halasının kim olduğunu biliyor muydun?'],
      [N, 'Rüstem sana vapurun karnında Saniye’nin adını vermişti. Bu adı bütün gün taşıdın ve Leyla’ya söylemedin.', 'rustem_bilgi'],
      [N, 'Bilmiyordun; ama Saniye Hanım’ın telefonunu duymuş, Ferit’in sesini tanımıştın. Bir şey sezmiştin ve Leyla’ya söylemedin.', '!rustem_bilgi'],
      ['leyla', 'Babamın içtiği geceyi bir yabancıdan öğrendim. Küpelerimin kimin olduğunu bir yabancıdan. Bugün bir mektuptan, kırk bir yıldır her sabah bana çay koyan kadının bir sır taşıdığını. Hep başkalarından. Hep en son.'],
      ['leyla', 'Sen de mi? Sen de mi bana en son söyleyeceksin?'],
      [N, 'Boş sahnede elini tutmuştun. Şimdi o el Leyla’nın paltosunun cebinde sıkılı duruyor ve uzanmıyor.', 'dans'],
      [N, 'Pusulayı onun avucuna kapatıp senin elin benimkinden temiz demiştin. Leyla o cümleyi şimdi sana geri veriyor gibi bakıyor.', 'pusula_leyla'],
      [N, 'Vapurda Ferit’in bileğini tutup indirmiştin ve Leyla bunu hatırlıyor. Ama bu akşam başka bir şey soruyor: bileği tutan el, bir sırrı da tutar mı?', 'ferite_dur'],
      [N, 'Vapurda onu pruvadan sen çekmiş, üşüdün, gel demiştin. Bu akşam Leyla üşüyor ve kendi kapısının önünde, gelmiyor.', 'leylayi_aldi'],
      [N, 'İskeleden akşamın son şehir hattı seferinin düdüğü geliyor. Leyla başını çevirip sesi dinliyor; Beyaz Körfez’in düdüğü değil ve omuzları bir milim iniyor.'],
      [N, 'Kapıdaki adam dinlemiyormuş gibi başını çeviriyor. Konağın penceresinde bir perde aralanıyor; Şahin Reis mi, bilmiyorsun, Leyla da bakmıyor.'],
      [N, 'Leyla’nın elinde konağın anahtarı, kapı bir adım ötede. Ne söyleyeceksin?']],
      ipucu: 'Bir sırrı geç söylemek ile hiç söylememek arasında bir kapı var. Özür, itiraf ya da karşı bir soru: Leyla hangisinden sonra o kapıyı kapatacak, hangisinden sonra aralık bırakacak?',
      choices: [
        { t: '“Haklısın. Söylemeliydim. Özür dilerim. Bundan sonra ilk sen bileceksin.”', to: 'h7r', set: 'leyla_ozur', guven: { leyla: +1 } },
        { t: 'Hepsini şimdi söyle: telefonu, Ferit’in sesini, Saniye Hanım’ın kürkünü', to: 'h7r', set: 'leyla_saniye', guven: { leyla: +1, kadir: -1 } },
        { t: '“Sen de Floransa’yı bana en son söyledin Leyla. İkimiz de bir şey taşıyoruz.”', to: 'h7r', set: 'leyla_ters', guven: { leyla: -1, sahin: +1 } }] },

    h7r: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Leyla sana uzun uzun bakıyor; gözleri yumuşamıyor, ama sertleşmiyor da. “İlk ben” diyor, “bunu bir yere yazacağım. Saniye Hanım gibi, bir deftere.”', 'leyla_ozur'],
      [N, 'Sonra anahtarı kilide sokup kapıyı açıyor ve eşikte dönüyor. “Yarın” diyor, “ne olursa. İlk ben.” Kapıyı yavaşça kapatıyor ve kilit bir kere dönüyor; iki kere değil.', 'leyla_ozur'],
      [N, 'Anlatıyorsun: gece yarısının vestiyerini, kürkün içindeki kadını, bozuk sanılan telefonu, “o çocuğu bırak” cümlesini. Vapurda Ferit’in sesini nasıl tanıdığını.', 'leyla_saniye'],
      [N, 'Leyla kıpırdamadan dinliyor ve bitirdiğinde bir süre hiçbir şey söylemiyor. Sonra elini cebinden çıkarıp soğuk, ince parmaklarını bir saniyeliğine senin yanağına koyuyor.', 'leyla_saniye'],
      ['leyla', 'Bunu yarın Kadir Baba’ya söyleme. Önce ben. Önce benim babam bilsin; bir kere de bizim ailemiz ilk bilsin.', 'leyla_saniye'],
      [N, 'Sonra kapıyı açıp giriyor ve kapatırken bir parmak aralık bırakıyor. Sonra o parmak da kapanıyor.', 'leyla_saniye'],
      [N, 'Leyla’nın yüzü bir an donuyor, sonra kızarıyor ve çenesi kalkıyor; babasının çenesi.', 'leyla_ters'],
      ['leyla', 'Haklısın. Ben de taşıyorum. Ama ben sana sormadın diye söylemedim. Sen bana sormam gerekmesin diye söylemeyecektin.', 'leyla_ters'],
      [N, 'Kapıyı açıp giriyor, kapı kapanıyor ve kilit iki kere dönüyor. Kapıdaki adam sana bakıyor; acıyarak mı, alayla mı, bu fenerin ışığında anlaşılmıyor.', 'leyla_ters'],
      [N, 'Leyla sana ilk kez bir kapı kapattı. Ne kadar sıkı kapattığını yalnızca kilidin sesi biliyor.'],
      [N, 'Konağın penceresindeki perde kapanıyor ve yokuşu tek başına çıkıyorsun.']],
      next: 'h8' },

    // ---------- Yokuş: Kadir Baba ----------
    h8: { set: 'sokak', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Yokuşun ortasında Kadir Baba’nın arabası duruyor; farlar sönük, motor çalışıyor, Hilmi direksiyonda uyukluyor. Kadir Baba arka koltukta değil, arabanın yanında, eski çeşmenin taşına oturmuş.'],
      [N, 'Elinde bütün gün yanında taşıdığı mektup parçası var; kenarları ellerinin arasında biraz daha ufalanmış.'],
      ['kadir', 'Saniye bilir. Kırk bir yıl. Ben her sabah o kapıdan geçtim. Her sabah günaydın Saniye dedim. O da günaydın Kadir Bey dedi. Kırk bir yıl boyunca Mualla’nın nerede olduğunu bilen biri bana günaydın dedi.'],
      [N, 'Kadir Baba bunu kızgın değil, şaşkın söylüyor. Bir adamın kendi evinin duvarında yıllardır duran bir kapıyı ilk kez fark etmesi gibi.'],
      ['kadir', 'Mualla’nın bir adası varmış. Hüsnü’ye yazmış. Ben ona yazmadım. Adresini bilseydim yazar mıydım? Yazardım. Her gün yazardım. Belki bu yüzden Hüsnü bana söylemedi.'],
      [N, 'Kadir Baba’ya iskelede “Haklıydın” demiştin ve şimdi soğuk çeşme taşına, yanına oturuyorsun. İkiniz de aynı yere, aşağıda denizin ortasındaki beyaz noktaya bakıyorsunuz.', 'kadire_hak'],
      [N, 'Kadir Baba’ya iskelede yirmi yılın hesabını sormuştun. Şimdi sana bakmıyor, ama taşın üstünde yanında bir yer bırakıyor ve oturuyorsun.', 'kadire_sitem'],
      [N, 'Kadir Baba’ya iskelede Mualla’yı sormuştun ve cevabı bilmiyordu. Şimdi elindeki kâğıt o cevabın ilk harfi.', 'kadire_soru'],
      [N, 'Yokuşun aşağısından eski bir şarkıyı yanlış sözlerle söyleyen bir sarhoş geçiyor. Kadir Baba başını kaldırıp dinliyor; Mavi Körfez değil ama aynı yılların bir şarkısı, ve gülümsüyor.'],
      ['kadir', 'Saniye’ye gidip sorsam söylemez. Kırk bir yıl söylemediyse bu gece de söylemez. Ama bir ada. Bu şehrin etrafında kaç ada var? Dokuz. Hangisi?'],
      [N, 'Kadir Baba elindeki kâğıdı sana uzatıyor, yanık kenarı parmaklarının arasında ufalanıyor. Arka yüzünde fark etmediğiniz bir şey var; bir köşede, silik, kurşun kalemle tek bir kelime: “Kumru.”'],
      [N, 'Kumru; bu şehrin adalarının en küçüğü, en ıssızı. Bir avuç kaya, eski bir köşk ve iskelesi olmayan bir kıyı; oraya vapur uğramaz, yalnızca motorla gidilir.'],
      ['kadir', 'Kumru. Hüsnü’nün sevdiği bir ada. Yazları balığa giderdik. Bir köşk vardı, harap. Biz kapısına hiç çıkmadık. Kırk bir yıl.'],
      [N, 'Kadir Baba dizleri çatırdayarak ayağa kalkıp paltosunu düzeltiyor ve sana bakıyor. Yarın beşinci gün, masaya üç gün kalacak; bir adaya kimle gideceksin?']],
      ipucu: 'Bir adaya giden yol, kimin kalbinden geçtiğine göre uzar ya da kısalır. Yanına aldığın kişi, o kapı açıldığında ilk kimin yüzünün görüneceğini belirler.',
      choices: [
        { t: '“Leyla’yla gideceğim Baba. Küpeler onda. Mualla Hanım onları tanır.”', to: 'h8r', set: 'adaya_leyla', guven: { leyla: +1 } },
        { t: '“Seninle gideceğim Baba. Kırk bir yıl yeter.”', to: 'h8r', set: 'adaya_kadir', guven: { kadir: +1 } },
        { t: '“Yalnız gideceğim. Kimse bilmesin. Mektup öyle diyor.”', to: 'h8r', set: 'adaya_yalniz', guven: { sahin: +1 } }] },

    h8r: { set: 'sokak', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Kadir Baba başını sallıyor. “Küpeler” diyor, “doğru. Mualla’nın kulağında bir ışık gibi dururlardı. Leyla’yı görünce tanır; beni görse, beni görse tanır mıydı, bilmiyorum.”', 'adaya_leyla'],
      ['kadir', 'Leyla bu akşam sana kapı kapattı, değil mi? Yüzünden okunuyor. Sabah o kapı yine açılır. Kapılar sabahları açılır. Akşamları kapanır. Bunu da bil.', 'adaya_leyla'],
      [N, 'Kadir Baba bir süre bir şey demiyor, sonra kısa ve kırık bir gülüşle gülüyor. “Kırk bir yıl” diyor, “yetmiş bir yaşında bir adam bir kadının kapısını nasıl çalar? Elleri titrerken.”', 'adaya_kadir'],
      ['kadir', 'Gelirim. Belki. Sabah karar veririm. Ama sen yine de Leyla’yı da al. Ben o kapıda düşersem biri beni kaldırsın.', 'adaya_kadir'],
      [N, 'Kadir Baba başını sallıyor: “Kimse bilmesin. Kırk bir yıl öyle oldu; bir gün daha öyle olsun.” Ama gözleri bir an konağın olduğu yöne, iskelenin dibine kayıyor.', 'adaya_yalniz'],
      [N, 'Kadir Baba arabaya biniyor, Hilmi uyanıp motoru çalıştırıyor. Cam iniyor ve Kadir Baba cebinden tek cevizini çıkarıp sana uzatıyor.'],
      ['kadir', 'Bunu da al. İki ceviz bir arada olsun. Yarın o kapıda belki ikisine de ihtiyacın olur. Biri çalmak için. Biri beklemek için.'],
      [N, 'Ceviz avucunda ılık, Kadir Baba’nın elinin sıcaklığı hâlâ kabuğunda. On iki yıldır bu cevizlerin sesini hep arkadan duydun; şimdi ikisi de senin avucunda ve ses senin.'],
      [N, 'Araba yokuşu çıkıyor, iki ceviz avucunda tık, tık ediyor ve gazinoya yürüyorsun; saat gece yarısını geçiyor. Yarın sabah ilk iş vestiyere gidip Saniye Hanım’a soracaksın; soracak mısın?']],
      next: 'h9' },

    // ---------- Vestiyer: bölüm sonu ----------
    h9: { set: 'sokak', mood: 'safak', on: ['nejat'], son: true, lines: [
      [N, 'Sabah saat dokuzu beş geçiyor ve gazinonun arka kapısının önündesin. Elinde biri Saniye Hanım’ın iki çay bardağı var; ne soracağını gece boyunca kafanda dizdin.'],
      [N, 'Arka kapının üstündeki küçük pencere vestiyerin penceresi; kırk bir yıldır her sabah dokuzda içinde bir ışık yanar. Dokuzu beş geçiyor ve yanmıyor.'],
      [N, 'Arka kapı birden açılıyor ve yüzü bembeyaz Nejat çıkıyor. Bir elinde Saniye Hanım’ın yakasındaki zincirle anahtar halkası, öbür elinde kareli defter.'],
      ['nejat', 'Gelmedi. Kırk bir yıldır ilk kez. Dokuzda gelmedi. Anahtarlarını tezgâha bırakmış. Bütün anahtarlarını. Mahzenin, kasanın, vestiyerin. Hepsini.'],
      ['nejat', 'Dolabın kapağı ardına kadar açık. Kürk yok. Kırk bir yıldır her bahar güneşe asılıp geri konan kürk. Yok.'],
      [N, 'On bir numarada mendil düğümü yerinde duruyormuş; Nejat bakmış, tespihe dokunulmamış. Saniye Hanım emaneti bırakmış, kürkü almış.', 'tespih_vestiyerde'],
      [N, 'Boynundaki tespih birden ağırlaşıyor; kehribar sabahın serinliğinde soğuk. Bu sabah bu gazinoda emanet duran tek şey sende.', 'tespih_boynunda'],
      [N, 'Nejat titreyen elleriyle defteri sana uzatıyor. Defter açık, ama bugünün sayfasında değil; ilk sayfasında.'],
      [N, 'Kâğıdı sararmış, köşeleri kıvrılmış; kırk bir yıl önceki ilk sayfa.'],
      [N, 'İlk satırda genç bir kadının dik, özenli kurşun kalem yazısı var: “11. Mualla Hanım’ın kürkü. Emanet. Sahibi dönene kadar.”'],
      [N, 'Ve hemen altında, kırk bir yıl sonra, aynı elden ama titrek, mürekkeple ve bugünün tarihiyle: “11. Kürk. Sahibine götürüldü.”'],
      [N, 'İki sayfanın arasına bir kesme şekerin kâğıdı sıkıştırılmış; kırk bir yılda ilk kez açılmış, şekeri yok, dümdüz edilmiş. Mavi bir dümen ve kâğıdın beyaz arka yüzünde kurşun kalemle iki kelime: “Affet beni.”'],
      [N, 'Kimden kimin affı isteniyor? Mualla’dan mı, Kadir Baba’dan mı, senden mi; ya da bir ağabeyden, bir yeğenden?'],
      [N, 'Nejat önünde duruyor, elindeki anahtarlar şıkırdıyor. Aşağıda denizin ortasında beyaz vapur yok; kırk sekiz saattir ilk kez yok.'],
      [N, 'Kumru Ada’ya giden ilk motor saat onda kalkıyor. Saniye Hanım’ın kürkü bir adaya mı gidiyor, ve beyaz vapur oraya ondan önce mi varacak?']],
      gelecek: 'Gelecek bölümde: Adaya Giden Motor. Leyla’yla bir motorda, bir harap köşkün kapısında, kırk bir yıldır kayıp sanılan bir şarkıcının bahçesinde. Kürk sahibine kavuşuyor, asıl tapu ortaya çıkıyor ve bir fotoğraf Saniye Hanım’ın kırk bir yıllık sırrını söylüyor.' }
  }
};
