import { N } from '../_ortak.js';

// Barış Masası · Bölüm 7: "Yangın Yeri"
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
    h1: { set: 'iskele', bolum: 'Bölüm 7 · Yangın Yeri', mood: 'gece', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Yirmi yıl önce bu iki adam aynı gece aynı masayı devirdi. Bu gece, aynı iskelede, o masanın altında ne kaldığını sana anlatacaklar.'],
      [N, 'Ama önce senden bir şey isteyecekler. Ve verdiğin şey, yarın sabah hangisinin sana sırtını döneceğini belirleyecek.'],
      [N, 'İskele kararmış. Tahtaların arasından deniz görünüyor; siyah, ağır, ağzında köpük. Ambarın kapısında Komiser’in mendili rüzgârda bir sallanıyor, bir duruyor.'],
      [N, 'Kadir Baba ile Şahin Reis yan yana duruyor. Arabaları iskelenin başında, aynı tarafa park edilmiş. Şoförler arabaların içinde, motorlar kapalı. Bütün semt uyuyor ya da uyuyormuş gibi yapıyor.'],
      [N, 'Leyla bir adım geride. Paltosunun yakası kalkık. Kulaklarında Mualla Hanım’ın küpeleri. Vapurdan indiğinden beri onlara dokunmadı; dokunamıyor.'],
      [N, 'Filikadan inen Rüstem’i Hilmi arabaya taşıdı. Bileği şişmiş, yüzü morarmış. Kadir Baba yeğeninin yanına bir kere gitti, eğildi, bir şey söyledi. Sonra geri geldi. Ne söylediğini kimse duymadı.', 'rustem_kacirdi'],
      [N, 'Rüstem hâlâ o vapurun karnında. Kadir Baba bunu bilmiyor. Bilseydi bu iskelede bu kadar sakin durmazdı.', 'rustem_birakti'],
      [N, 'Rüstem’i vapurda bırakmıştın. Ama ondan bir isim almıştın. Saniye. Bu isim dilinin ucunda bir taş gibi duruyor.', 'rustem_bilgi'],
      [N, 'İç cebinde poliçenin sayfası. Kâğıdın köşesi her nefeste göğsüne batıyor; Eski Ambar’ın sözleşmesinin üç gece önce yaptığı gibi.', 'kamara'],
      [N, 'Cebinde maça kızı yok. Ferit’in avucuna bıraktın. Kadir Baba henüz bilmiyor. Ama gözleri bir kere senin göğsüne, cebinin olduğu yere gidiyor.', 'karti_verdi'],
      [N, 'Belinin arkasında tabanca. İki reisin önünde. Kadir Baba yolladı; Şahin Reis görmüyor. Ya da görüyor ve hiçbir şey demiyor.', 'silahli'],
      ['sahin', 'Vapurda ne gördün? Ferit ne dedi? Kızıma ne dedi? Sana ne teklif etti? Sırayla. Hiçbirini atlamadan.'],
      ['kadir', 'Benim gözüm oldun bu gece. Gözümün gördüğünü bilmek isterim. Hepsini.', 'kadirin_gozu'],
      ['kadir', 'Gitme demiştim. Gittin. Şimdi anlat. Gidişinin bir faydası olsun.', 'kadire_ragmen'],
      [N, 'Leyla sana bakıyor. Vapurda olanların hepsini o da gördü. Ya da yarısını. Hangi yarısını anlatacağını bekliyor.'],
      [N, 'Deniz iskelenin ayaklarını dövüyor. Ne anlatacaksın?']],
      ipucu: 'İki reisin önünde her şeyi anlatmak dürüstlüktür ama her şey herkesin taşıyabileceği bir yük değildir. Neyi söylediğin, kimin seni koruyacağını ve kimin senden korunacağını belirler.',
      choices: [
        { t: 'Hepsini anlat: sofrayı, kartı, poliçeyi, Rüstem’i, küpeleri. Hiçbirini atlamadan.', to: 'h1r', set: 'hepsini_anlatti', guven: { sahin: +1 } },
        { t: 'Rüstem’i ve Ferit’in teklifini anlat; küpeleri Leyla’ya bırak', to: 'h1r', set: 'rustemi_anlatti', guven: { kadir: +1 } },
        { t: '“Önce Leyla anlatsın. Küpeleri o taşıyor. Hikâye onun.”', to: 'h1r', set: 'leyla_anlatsin', guven: { leyla: +1 } }] },

    h1r: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Anlatıyorsun. Boş sandalyeyi. Barış masasının kopyasını. Kara Cemil’in destesini. Rüstem’in morarmış yüzünü. Ferit’in teklifini. Ve en son, küpeleri.', 'hepsini_anlatti'],
      [N, 'Şahin Reis küpe kelimesini duyunca başını kızına çeviriyor. Leyla babasına bakmıyor. Kadir Baba gözlerini kapatıyor; uzun, çok uzun.', 'hepsini_anlatti'],
      [N, 'Rüstem’i anlatıyorsun. Ambar kapağını, ipleri, ıslığı. Ferit’in teklifini. Kartı. Kadir Baba yeğeninin adını duyunca cevizini avucunda sıkıyor. Ceviz çatırdıyor; kırılmıyor.', 'rustemi_anlatti'],
      [N, 'Küpeleri anlatmıyorsun. Leyla sana bakıyor; bir şeyi saklamanı istemediğini söyleyen bir bakış değil bu. Teşekkür eden bir bakış.', 'rustemi_anlatti'],
      [N, 'Leyla bir adım öne çıkıyor. Elini kulağına götürüyor; ilk kez. Küpeyi çıkarıyor. Avucunda iskele lambasına tutuyor.', 'leyla_anlatsin'],
      ['leyla', 'Baba. Bu küpeler Mualla Hanım’ınmış. Dedem anneme vermiş. Ferit babasının sandığındaki fotoğraftan tanıdı. Bunu bana bir yabancı söyledi. Sen neden söylemedin?', 'leyla_anlatsin'],
      [N, 'Şahin Reis kızının avucuna bakıyor. Uzun süre. Sonra yüzüğünü çeviriyor. Bir kere. “Bilmiyordum” diyor. Yirmi yıldır bilmediği bir şeyi ilk kez itiraf eden bir adamın sesi.', 'leyla_anlatsin'],
      [N, 'Kartı Ferit’e verdiğini söylediğinde Kadir Baba kıpırdamıyor. Yalnızca elindeki cevizi Şahin Reis’in görmeyeceği tarafa, paltosunun cebine koyuyor. Bir kapının kapanması gibi.', 'karti_verdi'],
      [N, 'Ferit’e “dört gün düşüneyim” dediğini söylediğinde Şahin Reis’in dudağının kenarı kıpırdıyor. “Blöf” diyor. “Karşı tarafın sağ kolu blöf yapmayı biliyor. Bunu bilmek iyi.”', 'ferit_blof'],
      [N, 'Poliçenin sayfasını cebinden çıkarıyorsun. Şahin Reis lambanın altına tutuyor. Rakamı okuyor. Bir kere. “Taşa” diyor. “Benim iskelemin taşına.”', 'kamara'],
      [N, 'Sonra uzun bir sessizlik. Deniz. Rüzgâr. Mendil. Kadir Baba ile Şahin Reis birbirine bakıyor. İlk kez göz göze.'],
      ['sahin', 'Kadir. Sen mi anlatacaksın, ben mi?'],
      ['kadir', 'Sen başla. Sen içtin. Ben hatırlıyorum.']],
      next: 'h2' },

    // ---------- Yirmi yıl önceki gece ----------
    h2: { set: 'iskele', mood: 'gece', on: ['sahin', 'kadir'], lines: [
      [N, 'Şahin Reis paltosunun cebinden bir şey çıkarıyor. Bir şişe değil; bir su matarası. Kapağını açıp bir yudum alıyor. Su. Yirmi yıldır yalnızca su.'],
      ['sahin', 'Yirmi yıl önce bir genç adam kapıma geldi. Yirmi beş yaşındaydı belki. Elinde bir kâğıt. Maça kızı. Köşesinde bir çentik. Dedi ki, babanız bu kâğıtla kazandı. Hileyle. Ortağı Kadir.'],
      ['sahin', 'Babam hastaydı. Yatağındaydı. Gidip sormadım. Sormadım Kadir. Bir şişe açtım. Hayatımda ilk ve son kez. Sonra Yakamoz’a geldim.'],
      [N, 'Şahin Reis anlatırken sesi değişmiyor. Ama matarayı tutan eli beyazlıyor; parmak boğumları iskele lambasında iki sıra kemik.'],
      ['sahin', 'Kadir masadaydı. Senin yerinde, salonun ortasında. Ben masaya bir kâğıt fırlattım. Desteden ilk ne çıktıysa; bir kupa ikilisi. Dedim ki, babamı hilekâr yaptın. Söyle, yaptın mı?'],
      ['kadir', 'Yaptım dedim. Yaptım. Yalan söyleyemezdim; o kâğıdı ben işaretlemiştim.'],
      ['sahin', 'Neden diye sordum. Söylemedi. Yirmi yıl söylemedi. Ben de masayı devirdim. Sonra o devrilen masanın üstünden geçip yüzüne bir yumruk attım. Kadir karşılık vermedi. Hiç.'],
      [N, 'Kadir Baba elini çenesine götürüyor. Bir alışkanlık; yirmi yıldır yaptığını belki kendisi de bilmiyor. Çenesinin sol yanında ince, eski bir iz.'],
      ['kadir', 'Sabah Hüsnü geldi. Hasta yatağından kalkıp geldi. İkimizi bu iskeleye çağırdı. Burada, bu tahtaların üstünde. Elinde iki asma kilit, iki anahtar.'],
      ['kadir', 'Dedi ki: Bu ambarı biriniz tek başına açamayacak. Bir anahtar Kadir’de, bir anahtar Şahin’de. Açtığınız gün birbirinizi affetmiş olursunuz. Açmadığınız sürece bu bina sizin utancınız olsun.'],
      [N, 'Kadir Baba bunu anlatırken eli kendiliğinden cebine gidiyor; anahtarın yirmi yıl durduğu yere. Şahin Reis’in eli de. İki yaşlı adam, iki cep, aynı hareket.'],
      ['sahin', 'Bir ay sonra öldü. Yirmi yıl açmadık. Bina çürüdü. Biz çürüdük.'],
      [N, 'Şahin Reis susuyor. Kadir Baba susuyor. Ama Kadir Baba’nın susması başka. Bir şey söylemeye hazırlanan birinin susması.'],
      ['kadir', 'Neden işaretledim, onu şimdi söyleyeyim. Kırk bir yıl sonra. Cemil, Mualla’nın sözleşmesini o gece başka bir şehre, başka bir adama satacaktı. Sabah gemiyle. Mualla ağladı. Hüsnü tespihini koydu. Yetmezdi. Cemil’in destesi işaretliydi zaten; kendi destesi. Ben de onun işaretinin üstüne kendi işaretimi koydum.'],
      ['kadir', 'Hileyi hileyle yendim. Mualla o gece gitti. Özgür. Ama bunu söylersem nereye gittiğini de söylemem gerekirdi. Hüsnü’yle yemin ettik. Ölene kadar. Hüsnü öldü. Ben ölmedim.'],
      [N, 'İskelede kimse kıpırdamıyor. Şahin Reis babasının sırrını, babasının yeminini, yirmi yıl sonra düşmanının ağzından duyuyor. Elindeki mataranın kapağı tahtaların üstüne düşüyor.'],
      [N, 'Kadir Baba sana dönüyor. Yaşlı gözleri ıslak değil; kuru, çok yorgun. Bir şey bekliyor. Senden.']],
      ipucu: 'Bir adam kırk bir yıllık bir hileyi itiraf ediyor; bir kadını kurtarmak için yaptığı bir hileyi. Ona söyleyeceğin şey, onun bu yükü bundan sonra kiminle taşıyacağını belirler.',
      choices: [
        { t: '“Haklıydın Baba. Ben de olsam aynısını yapardım.”', to: 'h2r', set: 'kadire_hak', guven: { kadir: +1 } },
        { t: '“Yirmi yıl susmak da bir hile Baba. İki aile bunun bedelini ödedi.”', to: 'h2r', set: 'kadire_sitem', guven: { sahin: +1, kadir: -1 } },
        { t: '“Mualla Hanım nereye gitti Baba? Hâlâ bilmiyor musun?”', to: 'h2r', set: 'kadire_soru', guven: { leyla: +1 } }] },

    h2r: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Kadir Baba başını sallıyor. Yavaş. “Biliyorum” diyor. “Yapardın. Bu yüzden seni seçtim. Bir sabah iskelede. Ayakkabımı boyamanı istemedim. Gözüne baktım.”', 'kadire_hak'],
      [N, 'Şahin Reis sana bakıyor. Kaşları kalkıyor. Karşı tarafın sağ kolu, kendi reisine yirmi yılın hesabını soruyor. Şahin Reis bunu yirmi yılda hiç görmedi.', 'kadire_sitem'],
      ['kadir', 'Haklısın. Hile hiledir. Ama susmak... susmak bir sözdü. Hüsnü’ye verdiğim söz. Sözünü tutan adam bazen herkese borçlanır.', 'kadire_sitem'],
      ['kadir', 'Bilmiyorum. Hüsnü biliyordu. Bir adaya gitti, dedi bir kere. Hangi ada, söylemedi. Benim bilmemi istemedi. Ben onu arardım çünkü. Arayacağımı biliyordu.', 'kadire_soru'],
      [N, 'Leyla Kadir Baba’ya bakıyor. İlk kez; düşman tarafın reisi olarak değil. Mualla Hanım’ı arayacak bir adam olarak.', 'kadire_soru'],
      [N, 'Şahin Reis matarasının kapağını yerden alıyor. Sonra paltosunun iç cebinden bir şey çıkarıyor: paslı, büyük bir anahtar. Ambarın anahtarı. Yirmi yıl göğsünde taşımış.'],
      [N, 'Kadir Baba da cebinden bir anahtar çıkarıyor. Aynı pas, aynı büyüklük. Rüstem iskelede düşürmüştü; Kadir Baba o gece halkasına geri takmıştı.', 'rustemi_tuttu'],
      [N, 'Kadir Baba da cebinden bir anahtar çıkarıyor. Aynı pas, aynı büyüklük. Rüstem’in kilitli odasında, yastığın altında bulunmuş. Kaçarken bırakmış; ya unutmuş ya da bilerek.', '!rustemi_tuttu'],
      ['sahin', 'Rüstem’in söylediği kasa. Ambarın zemininde. Babam onu da iki anahtarla yaptırdı. Kapıyla aynı anahtarlar. Kapıyı açmaya yirmi yılda cesaret edemedik. Kasayı bir haftada başkaları açtı.'],
      [N, 'İki anahtar iki avuçta. İki reis sana bakıyor. Ambarın içi karanlık. Komiser kimse girmesin dedi. Kimse dediyse, hiç kimse. Ama bu ambar bu iki adamın utancı. Ya da affı.'],
      ['kadir', 'Hüsnü öyle dedi: açtığınız gün birbirinizi affetmiş olursunuz. Kapı yandı. Kilit yok artık. Ama kasanın kilidi duruyor.'],
      [N, 'İki anahtar. Bir kasa. Kim açacak?']],
      ipucu: 'Bir kilidi kimin çevirdiği, kimin kimi affettiğini gösterir. İki el, bir el ya da üç kişi: her biri bu yaşlı adamların aklında başka bir cümle olarak kalır.',
      choices: [
        { t: '“İkiniz. Aynı anda. Hüsnü Reis öyle istedi.”', to: 'h3', set: 'birlikte_actilar', guven: { sahin: +1, kadir: +1 } },
        { t: 'İki anahtarı da al: “Ben açarım. Benim günahım yok bu kapıda.”', to: 'h3', set: 'kendin_actin', guven: { kadir: -1, leyla: +1 } },
        { t: 'Şahin Reis’in anahtarını Leyla’ya ver: “Biri Kadir Baba’nın eli, biri Hüsnü Reis’in torunu.”', to: 'h3', set: 'leyla_kadir_acti', guven: { leyla: +1, sahin: -1 } }] },

    // ---------- Ambarın içi: kasa ----------
    h3: { set: 'iskele', mood: 'yangin', on: ['kadir', 'sahin', 'leyla'], delil: ['bos_kasa', 'mualla_mektubu'], lines: [
      [N, 'Ambarın içi. Fenerin ışığı kararmış duvarlarda geziniyor. Tavan yok; yukarıda yıldızlar. Yerde kül, cam, erimiş demir. Sandıkların iskeletleri; içlerinde kararmış taşlar.'],
      [N, 'Ayağının altında bir şey çatırdıyor. Bir şişenin dibi; kararmış, erimiş. Biraz ötede bir tane daha. Kapının dibinde, sandıkların arasında, arka pencerenin altında. Üç yer. Komiser’in dediği gibi.'],
      [N, 'Taşlar. Yanmamışlar. Taş yanmaz. Bir sigortacının gözünde bu ambar dolusu mal kül oldu. Gerçekte yalnızca taşlar biraz ısındı.'],
      [N, 'Köşede eski kayığın kararmış omurgası. Balık ağının eriyip yere yapışmış ipleri. Ve ortada, külün altında, demir bir kapak. Leyla eğilip elleriyle külü süpürüyor. Kapakta iki anahtar deliği.'],
      [N, 'Kadir Baba bir yandan, Şahin Reis öbür yandan eğiliyor. İki yaşlı diz aynı anda çatırdıyor. Anahtarlar deliklere giriyor. “Bir, iki” diyor Kadir Baba. “Üç” diyor Şahin Reis. Aynı anda çeviriyorlar.', 'birlikte_actilar'],
      [N, 'İki reis kapağın iki yanında, dizlerinin üstünde, yirmi yıldır ilk kez aynı yere bakıyor. Kapak açılıyor. İkisi de bir an kıpırdamıyor. Sonra Şahin Reis Kadir Baba’nın omzuna eliyle dokunuyor. Kalkmak için. Ya da başka bir şey için.', 'birlikte_actilar'],
      [N, 'İki anahtar senin ellerinde. Eğiliyorsun. Biri sağ elinde, biri sol. İki reis arkanda, ayakta, izliyor. Çeviriyorsun. Kilit önce direniyor, sonra pes ediyor.', 'kendin_actin'],
      [N, 'Kapağı kaldırırken arkanda bir nefes. Kadir Baba’nın mı, Şahin Reis’in mi, ayıramıyorsun. Belki ikisinin birden; yirmi yıl tuttukları bir nefes.', 'kendin_actin'],
      [N, 'Leyla anahtarı alıyor. Kadir Baba’nın karşısına diz çöküyor. Yaşlı adamla genç kadın; iki ailenin en yaşlısı ile en genci. Kadir Baba ona bakıyor. “Sen say” diyor. Leyla sayıyor. Aynı anda çeviriyorlar.', 'leyla_kadir_acti'],
      [N, 'Şahin Reis arkada, kızının sırtına bakıyor. Bir şey söylemiyor. Ama elini paltosunun cebinde, anahtarın yirmi yıl durduğu boş yerde tutuyor.', 'leyla_kadir_acti'],
      [N, 'Kasa. Demirden, derin, bir sandık kadar. İçi boş.'],
      [N, 'Tamamen değil. Dipte, demirin pasına yapışmış, yarısı yanmış bir kâğıt. Yangın kasanın içine girmemiş; ama kapağın aralığından sızan sıcak kâğıdın kenarlarını kömürleştirmiş.'],
      [N, 'Leyla kâğıdı iki parmağıyla, bir kelebeğin kanadını tutar gibi alıyor. Fenerin ışığına tutuyor. Mürekkep solmuş ama okunuyor. İnce, eğik, eski bir el yazısı.'],
      ['leyla', '“...adada, Hüsnü Bey. Kimse bilmesin. Saniye bilir. M.”'],
      [N, 'Saniye bilir. Ambarın içinde kimse nefes almıyor.'],
      [N, 'Saniye. Kırk bir yıldır vestiyerde duran kadın. Kırk bir yıldır “götürdüler” diyen kadın.'],
      [N, 'Rüstem’in ağzından duyduğun isim. Ferit’in halası. Şimdi bir de Mualla Hanım’ın mektubunda.', 'rustem_bilgi'],
      [N, 'Gece yarısı omuzlarından aldığın kürkün astarındaki kâğıt hışırtısı. Kalın, katlı, çok kâğıt. Bu kasanın içinden çıkan kâğıtlar mı?', 'kurk_astin'],
      ['kadir', 'Saniye. Kırk bir yıl. Benim gazinomun kapısında. Her sabah dokuzda. Bana çay koydu. Kırk bir yıl.'],
      [N, 'Kadir Baba’nın sesi kırılmıyor. Ama bir adım geri çekilip yanmış duvara yaslanıyor; kül paltosunun sırtına bulaşıyor. Fark etmiyor.']],
      next: 'h3b' },

    // ---------- Ambarın içi: lamba ----------
    h3b: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Şahin Reis mektup parçasını Kadir Baba’dan alıp bir kere daha okuyor. Sonra geri veriyor. Bir şey diyecek; demiyor. Yirmi yıl sonra ilk kez bir kâğıdı Kadir Baba’nın elinde bırakıyor.'],
      [N, 'İki reis dışarı çıkıyor. Biri kâğıdı, biri feneri tutuyor. Ambarda sen ve Leyla kalıyorsunuz. Ve köşedeki masanın yanmış iskeleti.'],
      [N, 'Masanın ayağının dibinde, külün içinde bir şey parlıyor. Leyla’nın gözü önce görüyor. Dizlerinin üstüne çöküyor, külü eliyle itiyor.'],
      [N, 'Gaz lambası. Üç gece önce bu masanın üstünde duran, Leyla’nın fitilini açtığı lamba. Masa çökünce yere düşmüş, külün altında kalmış. Camı is içinde. Ama çatlamamış.'],
      [N, 'Leyla lambayı iki eliyle kaldırıyor. Fitilin vidasını çeviriyor. Vida sonuna kadar kısılmış. Fitil haznenin içinde, kuru. Bu lamba o sabah yanmıyordu.'],
      ['leyla', 'Ben açtım. Sonra... sonra kapatmışım. Kapattığımı hatırlamıyorum. Ama kapatmışım. Elim kapatmış.'],
      [N, 'Leyla lambanın camını paltosunun yeniyle siliyor. İs çıkıyor, altından cam görünüyor. Sağlam, temiz, bir çatlak bile yok. Onarımcı gözleri camı bir kere daha, bir daha yokluyor.'],
      [N, 'Leyla’nın sesi ince bir çizgi. Üç gündür taşıdığı şey omuzlarından kayıyor ve ne yapacağını bilmiyor; ağlamak mı, gülmek mi.'],
      [N, 'Yangının sabahı lambanın başında ben de vardım, yarısı benim demiştin. Leyla şimdi lambayı sana uzatıyor. Yarısı senin.', 'leyla_yarisi'],
      [N, 'Yangının sabahı ambarın eşiğinden aldığın şişe aklında. Bezle tıkanmış, Yakamoz yazılı. Yangın bir şişeden başladı. Üç şişeden. Bu lambadan değil.', 'ambara_girdi'],
      [N, 'Lamba Leyla’nın ellerinde, isli ve sağlam. Ne yapacaksın?']],
      ipucu: 'Bir kanıt bir insanı aklayabilir; ama kime gösterildiğine göre. Leyla’nın gözünde, Komiser’in defterinde ya da hiç kimsenin elinde: lamba başka bir şey söyler.',
      choices: [
        { t: 'Lambayı Leyla’nın ellerinin üstünden tut: “Bak. Sen kapatmışsın. Bitti.”', to: 'h3r', set: 'lambayi_gosterdi', delil: 'lamba_fitili', guven: { leyla: +1 } },
        { t: '“Bunu sabah Komiser’e götüreceğiz. Senin adın da kâğıtta temize çıksın.”', to: 'h3r', set: 'lamba_polise', delil: 'lamba_fitili', guven: { sahin: +1 } },
        { t: '“Yerine koy Leyla. Komiser kimse dokunmasın dedi. Yerinde dursun.”', to: 'h3r', set: 'lamba_yerinde', guven: { kadir: +1 } }] },

    h3r: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Ellerini onun ellerinin üstüne koyuyorsun. Lamba ikinizin arasında. Leyla bir süre lambaya bakıyor. Sonra başını eğip alnını senin omzuna dayıyor. Bir saniye. Cevdet’in avucuna yaptığı gibi.', 'lambayi_gosterdi'],
      ['leyla', 'Üç gün. Üç gün bir ambarı yaktığımı sandım. Kimseye söylemedim. Sen biliyordun.', 'lambayi_gosterdi'],
      [N, 'Leyla başını kaldırıyor. Gözleri ıslak ama gülüyor. “Komiser” diyor. “Babam polise bir şey götürmez. Ben götüreceğim. Babamın kızı polise gidiyor. Semt bunu da konuşur.”', 'lamba_polise'],
      [N, 'Lambayı paltosunun eteğine sarıyor. Bir bebeği sarar gibi. Ya da bir delili.', 'lamba_polise'],
      [N, 'Leyla bir an sana bakıyor. Sonra lambayı külün içine, bulduğu yere geri koyuyor. Elini lambanın üstünde bir süre tutuyor. “Haklısın” diyor. Sesi düz. “Yerinde dursun.”', 'lamba_yerinde'],
      [N, 'Ama kalkarken sana bakmıyor. Üç gündür taşıdığı yükü bıraktı; bırakmasına yardım eden sen olmadın.', 'lamba_yerinde'],
      [N, 'Dışarıda gökyüzü ağarmaya başlıyor. Dördüncü günün sabahı. İki reis iskelenin ucunda, kâğıdı aralarında tutmuşlar. Okuyorlar. Bir daha okuyorlar.'],
      [N, 'Kadir Baba’nın telefonu çalıyor. Hilmi. Hastaneden. Rüstem uyanmış. Seni istiyor.', 'rustem_kacirdi'],
      [N, 'Kadir Baba’nın telefonu çalıyor. Hilmi. Hastaneden. Rüstem’i sabah ezanında iskelenin dibinde bulmuşlar. Biri onu bir filikayla bırakıp gitmiş. Yaşıyor. Seni istiyor.', '!rustem_kacirdi']],
      next: 'h4' },

    // ---------- Hastane: Rüstem ----------
    h4: { set: 'hastane', on: ['rustem', 'kadir'], lines: [
      [N, 'Semtin küçük hastanesi. Koridorlarda çamaşır suyu ve eski çay kokusu. Bir hemşire, uykulu, bir kâğıdı imzalatmak için Kadir Baba’nın peşinden koşuyor.'],
      [N, 'Bekleme salonunda iki adam oturuyor. Biri Kadir Baba’nın, biri Şahin Reis’in. Aynı bankta, aynı gazeteyi bölüşmüşler; biri spor sayfasını, öbürü bulmacayı okuyor. Seni görünce ikisi birden kalkıyor.'],
      [N, 'Rüstem’in odası koridorun sonunda. Pencereden deniz görünüyor; ve denizin ortasında, yine, beyaz bir nokta.'],
      [N, 'Rüstem yatakta. Sağ bileği alçıda. Filikadan iskeleye atlarken kaymış, tahtaya düşmüş. Yüzünün morluğu sararmaya başlamış.', 'rustem_kacirdi'],
      [N, 'Rüstem yatakta. Yüzü sargıda, bir gözü kapalı. Ferit onu sabaha karşı bir filikayla iskelenin dibine bırakmış; bir mesaj gibi. Elinde bir nane şekeri kâğıdı varmış, sıkıca tutuyormuş.', '!rustem_kacirdi'],
      [N, 'Kadir Baba yatağın başında, ayakta. Oturmuyor. Bir sandalye var ama oturmuyor. Yeğenine bakıyor; uzun, sabırla, bir şeyi tartar gibi.'],
      ['rustem', 'Kuzum. Geldin. Nane şekeri getirdin mi? Bu hastanenin çayı berbat.'],
      [N, 'Gülüyor. Gülerken yüzü acıyor; yüzünü buruşturuyor, yine gülüyor. Rüstem’in en eski huyu: canı yanınca güler.'],
      [N, 'Rüstem’i Şahin Reis’e teslim etmeye razı olmuştun ilk gün. Rüstem bunu hatırlıyor; ama bugün sana bakışında kin yok. Ambar kapağını kaldıran elin aynı el olduğunu da hatırlıyor.', 'rustem_teslim'],
      [N, 'Kilitli odada ona nane şekeri vermiştin. Vapurda bir tane daha. Cebinden üçüncüyü çıkarıp alçısının yanına bırakıyorsun. Rüstem gözlerini kapatıp açıyor; teşekkür.', 'rustem_seker'],
      ['rustem', 'Dayı. Sana bir şey söyleyeceğim. Sonra ne yaparsan yap. Barış sabahı ben salonun penceresindeydim. Ezandan yarım saat önce. Beyaz vapur ambarın iskelesine yanaştı. İki adam indi. Ellerinde şişeler. Üç şişe.'],
      [N, 'Rüstem anlatırken alçısını öbür eliyle tutuyor. Gözleri pencerede, beyaz noktada. Sanki o nokta onu duyabilirmiş gibi alçak sesle konuşuyor.'],
      ['rustem', 'Biri çarkçı Yusuf’tu. Bizim mahalleden. Topal bacağından tanıdım. Öbürünü tanımadım. Ferit güvertedeydi. Beyaz takımıyla. Sigara içiyordu. Ferit sigara içmez.'],
      ['rustem', 'Kimseye söylemedim. Ben de o sözleşmeye imza atmıştım. Söylesem beni de yakarlardı. Sonra Ferit beni vapura aldı; konuşalım dedi. Konuşmanın sonunu biliyorsun.'],
      [N, 'Kapının aralığından bir hemşire bakıyor, sonra geri çekiliyor. Koridorda bir tekerlekli sandalyenin gıcırtısı. Bir yerde bir radyo hava durumunu okuyor: poyraz, yarın sabah dinecek.'],
      [N, 'Kadir Baba yatağın kenarına oturuyor. Sonunda. Elini yeğeninin alçısının üstüne koyuyor. Bastırmıyor. Yalnızca koyuyor.'],
      ['kadir', 'Yedi yaşındaydın. Annen seni eşiğime bıraktı. Bu el benim elim dedim iskelede. Kırıldı. Kırık el yine benim elim.'],
      [N, 'Rüstem dayısına bakıyor. Gözleri doluyor. Sonra sana. Bir şey istiyor; ne istediğini kendi de bilmiyor.']],
      ipucu: 'Rüstem’in tanıklığı bir silah; ama kimin elinde, ne zaman patlayacağına göre. Polis, sabır ya da af: her biri onu masada başka bir yere oturtur.',
      choices: [
        { t: '“Komiser’e anlatacaksın Rüstem. Bugün. Ben yanında olacağım.”', to: 'h4r', set: 'rustem_ifade', guven: { sahin: +1 } },
        { t: '“Kimseye söyleme. Masaya kadar. Ezan okunurken anlatacaksın.”', to: 'h4r', set: 'rustem_koru', guven: { kadir: +1 } },
        { t: 'Kadir Baba’ya dön: “Baba. Onu affet. Burada, şimdi, ben görürken.”', to: 'h4r', set: 'rustem_af', guven: { leyla: +1, kadir: -1 } }] },

    h4r: { set: 'hastane', on: ['rustem', 'kadir'], lines: [
      [N, 'Rüstem yutkunuyor. “Komiser” diyor. “Bizim ailede kimse polise bir şey anlatmadı. Ben ilk olacağım. Dayım beni yine de yeğeni sayar mı?” Kadir Baba cevap vermiyor. Ama başını sallıyor.', 'rustem_ifade'],
      [N, 'Rüstem başını sallıyor. “Ezan” diyor. “Hep ezanda. Bu ailenin bütün hesapları ezanda kapanır.” Kadir Baba sana bakıyor; gözünde bir onay. Bir silahın kılıfında kalması.', 'rustem_koru'],
      [N, 'Kadir Baba sana dönüyor. Gözleri sert. “Benden af istiyorsun” diyor. “Bir hastane odasında. Gözümün önünde. Yeğenim beni satarken affetmedim; şimdi mi?”', 'rustem_af'],
      [N, 'Sonra Kadir Baba yeğenine dönüyor. Uzun bir süre bakıyor. Elini alçının üstünden kaldırıp Rüstem’in alnına koyuyor. Bir ateşi ölçer gibi. “Sus kuzum” diyor. “Dinlen.” Rüstem susuyor. Ağlıyor.', 'rustem_af'],
      [N, 'Koridordan ayak sesleri. Hemşire kapıyı aralıyor. “Komiser Bey aşağıda” diyor. “Sizi soruyor. Karakola gelmenizi rica ediyormuş. Kibarca söyledi ama.”'],
      [N, 'Komiser Halit kibarca bir şey rica ettiyse, bu semtte bunun bir anlamı var. Çıkarken pencereye bakıyorsun. Beyaz nokta yerinde.']],
      next: 'h5' },

    // ---------- Karakol ----------
    h5: { set: 'resmi_daire', on: ['halit'], lines: [
      [N, 'Karakol. Semtin karakolu küçük, eski, floresan lambası bir yanıp bir sönen bir oda. Duvarda solmuş bir harita. Masada bir daktilo, yanında bir termos.'],
      [N, 'Komiser Halit masanın arkasında. Şapkası masanın kenarında, kalemi kulağının arkasında. Önünde iki dosya. Biri ince, yeni. Biri kalın, sararmış, köşeleri yıpranmış.'],
      [N, 'Leyla lambayı paltosuna sarılı getirmiş. Komiser’in masasına bırakıyor. Komiser lambayı ışığa tutuyor, fitilin vidasını çeviriyor. “Kısık” diyor. “Not ettim.”', 'lamba_polise'],
      ['halit', 'İtfaiyenin raporu çıktı. Resmî olanı. Üç ayrı başlangıç noktası, üç ayrı yanıcı madde kabı. Kasıtlı. Kundaklama. Bunu artık kâğıt söylüyor, ben değil.'],
      [N, 'Komiser’e sigorta etiketinin numarasını iki gün önce sen vermiştin. Komiser ince dosyadan bir kâğıt çıkarıyor. Sigorta şirketinin yazısı. “Hasar başvurusu yapıldı” diyor. “Dün. Yangından üç gün sonra. Hızlılar.”', 'halite_sigorta'],
      [N, 'Komiser’e maça kızını göstermiştin. Kalın dosyayı açıp bir sayfayı sana çeviriyor. Yirmi yıl önceki tutanak. Kendi el yazısı, genç ve dik. “Masanın altında bir kupa ikilisi” diye yazıyor.', 'halite_kart'],
      [N, 'İskelede Ferit’in vapurunu Komiser’e sen yazdırmıştın. Komiser defterinin o sayfasını açıyor. Altına yeni bir satır eklenmiş: “Seyir defteri istendi. Avukatı cevap verdi: defter tadilatta.”', 'ferit_polise'],
      ['halit', 'Seyir defteri tadilattaymış. Bir defter nasıl tadilata girer, otuz yıldır polisim, ilk kez duydum. Avukatı çok kibar bir adam. Kibar avukatlardan korkarım.'],
      [N, 'Rüstem’in anlattıklarını Komiser’e sen getirdin. Komiser yazıyor; yavaş, her kelimeyi iki kere okuyarak. Çarkçı Yusuf. Üç şişe. Beş otuz beş. Beyaz takım.', 'rustem_ifade'],
      [N, 'Floresan bir kere daha yanıp sönüyor. Komiser başını kaldırıp ona bakıyor; bir yıldır bu lambayı değiştirmelerini istiyor. Değiştirmiyorlar. Emekli olunca değiştirecekler herhâlde.'],
      ['halit', 'Bir yangın, bir sigorta, bir vapur. Elimde bir tanık var belki, bir lamba var, bir rapor var. Ama seyir defteri yoksa vapur o sabah orada değildi. Kâğıt öyle diyor.'],
      [N, 'Komiser termosundan kapağa çay dolduruyor. Sana uzatmıyor; kendisi içiyor. Sonra kapağı sana uzatıyor. Kendi termosundan ilk kez birine çay veriyor olabilir; elindeki kapağa öyle bakıyor.'],
      [N, 'Komiser kalın dosyayı kapatıyor. Elini kapağın üstüne koyuyor. Bir yıl sonra emekli olacak bir adamın eli. Yaşlı, kalın damarlı.'],
      ['halit', 'Bir yıl sonra emekli oluyorum. Bu dosyayı yirmi yıl önce açtım. Kapatmadan gitmek istemiyorum. Sana bir şey sorayım: benden ne istiyorsun?']],
      ipucu: 'Bir polis sana ne istediğini sorduğunda, aslında neyi riske atmaya hazır olduğunu soruyor. Rapor, eski bir tutanak ya da bir isim: her biri başka bir kapıyı aralar.',
      choices: [
        { t: '“İtfaiye raporunun bir suretini. Ezanda masaya koymak için.”', to: 'h5r', set: 'halit_rapor', guven: { sahin: +1 } },
        { t: '“Yirmi yıl önceki tutanağı. O geceyi herkes kendi anlatıyor; bir de kâğıt anlatsın.”', to: 'h5r', set: 'halit_tutanak', guven: { kadir: +1 } },
        { t: '“Çarkçı Yusuf’un adresini. Seyir defteri onun ellerinden geçti.”', to: 'h5r', set: 'halit_yusuf', guven: { leyla: +1 } }] },

    h5r: { set: 'resmi_daire', on: ['halit'], lines: [
      [N, 'Komiser bir süre düşünüyor. Sonra raporun bir suretini çıkarıp katlıyor, zarfa koyuyor. Zarfın üstüne bir şey yazmıyor. “Bunu ben vermedim” diyor. “Rüzgâr verdi. Karakolun camı açıktı.”', 'halit_rapor'],
      [N, 'Komiser gülümsüyor; yorgun, eski. Kalın dosyadan sararmış sayfayı çıkarıp sana uzatıyor. “Yirmi yıldır kimse istemedi” diyor. “Okuyun. Şahin Bey de okusun. Bir kere.”', 'halit_tutanak'],
      [N, 'Tutanakta genç bir polisin dik harfleri: “Şahin Bey’in kendi ifadesi: Kadir Bey karşılık vermedi. Kadir Bey’in ifadesi: Şikâyetçi değilim. Tanık Hüsnü Bey: Çocuklarım kavga etti.” Çocuklarım. Hüsnü Reis ikisine birden çocuklarım demiş.', 'halit_tutanak'],
      [N, 'Komiser kâğıdına bir adres yazıyor. Yokuşun öbür yüzü, balıkçıların mahallesi. “Yusuf’un evi” diyor. “Karısı Nesrin hanım. Oğlu motorcu. Yusuf topal ama hızlı kaçar. Kapıyı çalarsan, nazik çal.”', 'halit_yusuf'],
      ['halit', 'Yusuf’a git. Ben gidersem kapıyı kapatır. Sen gidersen belki aralar. Ama dikkat et. Kibar avukatlar kibar adamlar yollar.'],
      [N, 'Komiser şapkasını alıp başına koyuyor. “Ben bir çay içeceğim” diyor. “Kendi termosumdan. Siz bu arada ne yaparsanız yapın, ben görmedim.”']],
      next: 'h6' },

    // ---------- Mahalle: çarkçı Yusuf ----------
    h6: { set: 'sokak', on: ['leyla'], lines: [
      [N, 'Yokuşun öbür yüzü. Balıkçıların mahallesi. Ağlar balkonlarda kuruyor, kapı önlerinde kasalar, sokağın ortasında bir kedi ve bir martı aynı balık başına bakıyor.'],
      [N, 'Yusuf’un evi iki katlı, boyası dökük. Kapının yanında bir motor pervanesi duvara yaslanmış; çocuk oyuncağı gibi. Pencereden bir radyonun sesi; eski bir şarkı.'],
      [N, 'Leyla kapıyı çalmadan önce saçını düzeltiyor, sonra paltosunun yakasını. “Bir balıkçı evine Şahin Reis’in kızı geliyor” diyor alçak sesle. “En azından düzgün görüneyim.”'],
      [N, 'Kapıyı bir kadın açıyor. Önlüklü, elleri un içinde. Nesrin Hanım. Seni görünce kapıyı yarı kapatıyor. Leyla’yı görünce, Şahin Reis’in kızını, kapıyı tamamen kapatmak istiyor; kapatamıyor.'],
      [N, 'Kapının arkasından bir erkek sesi. Sonra bir aksak adım. Yusuf. Elli yaşlarında, sakallı, sol bacağı kısa. Elinde bir çay bardağı. Seni tanıyor; Kadir Baba’nın sağ kolunu bu semtte herkes tanır.'],
      [N, 'Yusuf’un arkasında, merdivenin başında, on beş yaşında bir çocuk. Vapurun motorcusu. Şapkasında mavi dümen. Babasına bakıyor, sonra sana.'],
      [N, 'Dün gece motorun dümeninde bir harf görmüştün. Y. Bu çocuğun babasının harfi.', 'leyla_ovgu'],
      [N, 'Yusuf’un sesi kalın ama titrek: “Ben bir şey bilmiyorum. Hiçbir şey. Kaptan bilir, armatör bilir. Ben çarkçıyım. Ben makineyi bilirim.”'],
      [N, 'Yusuf bunu söylerken bardağı titriyor. Çay tabağa dökülüyor. Bilmeyen bir adam bu kadar titremez.'],
      [N, 'Leyla bir adım öne çıkıyor. Nesrin Hanım’ın unlu ellerine bakıyor. “Börek mi?” diyor. Nesrin Hanım şaşırıyor. “Ispanaklı” diyor. Leyla gülümsüyor. Kapı bir parmak daha açılıyor.'],
      [N, 'Mutfaktan börek kokusu geliyor. Nesrin Hanım tepsiyi fırından çıkarıp masaya koyuyor; misafire börek koymadan konuşulmaz bu evde. Kimse yemiyor ama tepsi ortada, buğusu yükseliyor.'],
      [N, 'Yusuf sizi içeri alıyor. Küçük bir salon. Duvarda bir vapur resmi; Beyaz Körfez değil, eski bir şehir hattı vapuru. Altında genç bir Yusuf, iki bacağı sağlam, makinenin başında.'],
      [N, 'Yusuf resme bakarken kendi kendine konuşuyor: otuz yıl şehir hatları, makineye sıkışan bir bacak, erken emeklilik. Sonra Ferit Bey. Maaş, oğluna iş. “Ne dese yaparım” diyor. “Ne dese.”'],
      [N, 'Nejat’ın Ferit’in masasındaki takvimde gördüğü kırmızı çarpı aklına geliyor. Beş otuz beş. Bu adamın elleri o saatte makinenin başındaydı.', 'nejat_casus'],
      [N, 'Radyodaki şarkı bitiyor. Spiker bir vapur seferinin iptalini okuyor; poyraz yüzünden. Yusuf radyoya dönüp sesini kısıyor. Elleri yağlı, tırnaklarının dibi siyah; bir makinecinin silinmeyen elleri.'],
      [N, 'Yusuf masanın çekmecesine bakıyor. Bir kere. Sonra gözünü kaçırıyor. Çekmece kilitli değil.'],
      [N, 'Oğlu merdivende. Nesrin Hanım mutfağın kapısında. Yusuf masanın başında, çekmecenin önünde. Nasıl konuşacaksın?']],
      ipucu: 'Korkan bir baba üç şeyden biri için konuşur: kendini kurtarmak, ailesini korumak ya da çocuğunun gözünde küçülmemek. Hangisine dokunduğun, çekmecenin açılıp açılmayacağını belirler.',
      choices: [
        { t: '“Yusuf Usta. Kadir Baba’nın sözü: ezandan sonra sana ve ailene kimse dokunmayacak.”', to: 'h6r', set: 'yusuf_soz', delil: 'seyir_defteri', guven: { kadir: +1 } },
        { t: '“Konuşmazsan o şişeleri senin taşıdığını Komiser’e ben söylerim.”', to: 'h6r', set: 'yusuf_tehdit', guven: { sahin: +1, leyla: -1 } },
        { t: 'Merdivendeki çocuğa dön: “Baban o sabah ne yaptı, sen biliyor musun?”', to: 'h6r', set: 'yusuf_cocuk', delil: 'seyir_defteri', guven: { leyla: +1 } }] },

    h6r: { set: 'sokak', on: ['leyla'], lines: [
      [N, 'Yusuf bir süre sana bakıyor. Kadir Baba’nın sözü. Bu semtte o söz, bir tapudan sağlamdır. Çekmeceyi açıyor. İçinden katlanmış bir kâğıt çıkarıyor. Seyir defterinden kopyalanmış bir sayfa; kendi el yazısı.', 'yusuf_soz'],
      [N, '“Kopyaladım” diyor Yusuf. “O sabah. Bir gün beni suçlarlar diye. Ferit Bey defteri kasaya kaldırdı, tadilat dedi. Çarkçı her şeyi iki kere yazar; makine bozulursa diye.”', 'yusuf_soz'],
      [N, 'Yusuf’un yüzü kapanıyor. Bir kapı gibi, sertçe. “Söyle” diyor. “Git söyle. Ben şişeleri taşımadım. Ben makinedeydim. Ama söyle. Ben de derim ki Kadir’in adamı beni tehdit etti.”', 'yusuf_tehdit'],
      [N, 'Nesrin Hanım kapıyı açıp size gösteriyor. Leyla çıkarken ona dönüp “Kusura bakmayın” diyor. Nesrin Hanım cevap vermiyor. Kapı arkanızdan kapanıyor; kilit iki kere dönüyor.', 'yusuf_tehdit'],
      [N, 'Sokağa çıktığınızda arkanızdan koşan ayak sesleri. Oğlan. Elinde katlanmış bir kâğıt. “Babam kopyalamıştı” diyor nefes nefese. “Annem verdi. Babama söylemeyin.” Kâğıdı avucuna sıkıştırıp geri koşuyor.', 'yusuf_tehdit'],
      [N, 'Ama bu kâğıdı sana tehdidin vermedi. Bir annenin korkusu verdi. Bunu unutmayacaksın.', 'yusuf_tehdit'],
      [N, 'Çocuk merdivenden iniyor. Babasının yanına geçiyor. “Ben biliyorum” diyor. “O sabah babam eve gelince ağladı. Makine dairesinde ağladı, sonra evde. Kopyaladığı kâğıdı yastığının altına koydu.”', 'yusuf_cocuk'],
      [N, 'Yusuf oğluna bakıyor. Uzun süre. Sonra elini çekmeceye uzatıp katlanmış kâğıdı çıkarıyor. Sana değil, oğluna veriyor. Oğlu sana veriyor.', 'yusuf_cocuk'],
      [N, 'Kâğıdı açıyorsun. Kareli, yağlı parmak izli bir sayfa. Seyir defterinden kopya. “Barış sabahı. 05.35. Eski Ambar İskelesi. Yanaşıldı. Armatör emri. 05.48. Ayrılış.” Altında Yusuf’un imzası, bir de kaptanın paraf eşi.', 'delil_seyir_defteri'],
      [N, '05.35. Nejat Ferit’in takviminde bu saati görmüştü. Kırmızı kalemle.', 'nejat_casus'],
      [N, 'Leyla kâğıda omzunun üstünden bakıyor. Beş otuz beş. O saatte siz ambarın içindeydiniz; farların arasında. On dakika sonra çıktınız. Vapur yanaştığında ambar boştu.'],
      [N, 'Sokağın başında bir kedi martıyı kovalıyor. Leyla birden duruyor. Yüzü değişmiş. Sana dönüyor.']],
      next: 'h7' },

    // ---------- Şahin'in konağının kapısı: Leyla ----------
    h7: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Akşam iniyor. İskelenin dibindeki büyük taş evin önündesiniz. Şahin Reis’in konağı. Kapının iki yanında iki fener, kapıda bir adam. Leyla kapının önünde duruyor; girmiyor.'],
      [N, 'Bütün gün yan yana yürüdünüz. Bir ambarın külünü, bir hastanenin koridorunu, bir karakolun floresanını, bir balıkçı evinin böreğini paylaştınız. Ama Leyla yokuşu inerken bir kere bile konuşmadı.'],
      ['leyla', 'Bir şey soracağım. Dürüst cevap ver. Vapurda Ferit’in halasının kim olduğunu biliyor muydun?'],
      [N, 'Rüstem sana vapurun karnında Saniye’nin adını vermişti. Sen bu adı bütün gün taşıdın. Leyla’ya söylemedin.', 'rustem_bilgi'],
      [N, 'Bilmiyordun. Ama Saniye Hanım’ın telefonunu duymuştun. Ferit’in sesini tanımıştın. Bir şey sezmiştin. Leyla’ya söylemedin.', '!rustem_bilgi'],
      ['leyla', 'Babamın içtiği geceyi bir yabancıdan öğrendim. Küpelerimin kimin olduğunu bir yabancıdan. Bugün bir mektuptan, kırk bir yıldır her sabah bana çay koyan kadının bir sır taşıdığını. Hep başkalarından. Hep en son.'],
      ['leyla', 'Sen de mi? Sen de mi bana en son söyleyeceksin?'],
      [N, 'Boş sahnede elini tutmuştun. Şimdi o el Leyla’nın paltosunun cebinde, sıkılı. Uzanmıyor.', 'dans'],
      [N, 'Pusulayı onun avucuna kapatmıştın: senin elin benimkinden temiz demiştin. Leyla o cümleyi şimdi sana geri veriyor gibi bakıyor.', 'pusula_leyla'],
      [N, 'Vapurda Ferit’in bileğini tutup indirmiştin. Leyla bunu hatırlıyor. Ama bu akşam başka bir şeyi soruyor: bileği tutan el, bir sırrı da tutar mı?', 'ferite_dur'],
      [N, 'Vapurda onu pruvadan sen çekmiştin. Üşüdün, gel demiştin. Bu akşam Leyla üşüyor ve kendi kapısının önünde, gelmiyor.', 'leylayi_aldi'],
      [N, 'İskeleden bir vapur düdüğü. Şehir hattı; akşamın son seferi. Leyla başını çeviriyor, sesi dinliyor. Beyaz Körfez’in düdüğü değil. Omuzları bir milim iniyor.'],
      [N, 'Kapıdaki adam başını çeviriyor; dinlemiyormuş gibi. Konağın penceresinde bir perde aralanıyor. Şahin Reis mi? Bilmiyorsun. Leyla da bakmıyor.'],
      [N, 'Leyla’nın elinde konağın anahtarı. Kapı bir adım ötede. Ne söyleyeceksin?']],
      ipucu: 'Bir sırrı geç söylemek ile hiç söylememek arasında bir kapı var. Özür, itiraf ya da karşı bir soru: Leyla hangisinden sonra o kapıyı kapatacak, hangisinden sonra aralık bırakacak?',
      choices: [
        { t: '“Haklısın. Söylemeliydim. Özür dilerim. Bundan sonra ilk sen bileceksin.”', to: 'h7r', set: 'leyla_ozur', guven: { leyla: +1 } },
        { t: 'Hepsini şimdi söyle: telefonu, Ferit’in sesini, Saniye Hanım’ın kürkünü', to: 'h7r', set: 'leyla_saniye', guven: { leyla: +1, kadir: -1 } },
        { t: '“Sen de Floransa’yı bana en son söyledin Leyla. İkimiz de bir şey taşıyoruz.”', to: 'h7r', set: 'leyla_ters', guven: { leyla: -1, sahin: +1 } }] },

    h7r: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Leyla sana uzun uzun bakıyor. Gözleri yumuşamıyor ama sertleşmiyor da. “İlk ben” diyor. “Bunu bir yere yazacağım. Saniye Hanım gibi. Bir deftere.”', 'leyla_ozur'],
      [N, 'Sonra anahtarı kilide sokuyor. Kapıyı açıyor. Eşikte dönüyor. “Yarın” diyor. “Ne olursa. İlk ben.” Ve kapıyı kapatıyor. Yavaşça. Kilit bir kere dönüyor; iki kere değil.', 'leyla_ozur'],
      [N, 'Anlatıyorsun. Gece yarısının vestiyerini, kürkün içindeki kadını, bozuk sanılan telefonu, “o çocuğu bırak” cümlesini. Vapurda Ferit’in sesini nasıl tanıdığını.', 'leyla_saniye'],
      [N, 'Leyla dinliyor. Kıpırdamadan. Bitirdiğinde bir süre hiçbir şey söylemiyor. Sonra elini cebinden çıkarıp senin yanağına koyuyor. Soğuk, ince parmaklar. Bir saniye.', 'leyla_saniye'],
      ['leyla', 'Bunu yarın Kadir Baba’ya söyleme. Önce ben. Önce benim babam bilsin; bir kere de bizim ailemiz ilk bilsin.', 'leyla_saniye'],
      [N, 'Sonra kapıyı açıyor. Giriyor. Kapıyı kapatırken aralık bırakıyor; bir parmak. Sonra o parmak da kapanıyor.', 'leyla_saniye'],
      [N, 'Leyla’nın yüzü bir an donuyor. Sonra kızarıyor. Çenesi kalkıyor. Babasının çenesi.', 'leyla_ters'],
      ['leyla', 'Haklısın. Ben de taşıyorum. Ama ben sana sormadın diye söylemedim. Sen bana sormam gerekmesin diye söylemeyecektin.', 'leyla_ters'],
      [N, 'Kapıyı açıyor. Giriyor. Kapanıyor. Kilit iki kere dönüyor. Kapıdaki adam sana bakıyor; acıyarak mı, alayla mı, bu fenerin ışığında anlaşılmıyor.', 'leyla_ters'],
      [N, 'Leyla ilk kez sana bir kapıyı kapattı. Ne kadar sıkı kapattığını yalnızca kilidin sesi biliyor.'],
      [N, 'Konağın penceresindeki perde kapanıyor. Yokuşu tek başına çıkıyorsun.']],
      next: 'h8' },

    // ---------- Yokuş: Kadir Baba ----------
    h8: { set: 'sokak', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Yokuşun ortasında Kadir Baba’nın arabası. Farlar sönük, motor çalışıyor. Hilmi direksiyonda uyukluyor. Kadir Baba arka koltukta değil; arabanın yanında, eski çeşmenin taşına oturmuş.'],
      [N, 'Elinde mektup parçası. Bütün gün yanında taşımış. Kenarları ellerinin arasında biraz daha ufalanmış.'],
      ['kadir', 'Saniye bilir. Kırk bir yıl. Ben her sabah o kapıdan geçtim. Her sabah günaydın Saniye dedim. O da günaydın Kadir Bey dedi. Kırk bir yıl boyunca Mualla’nın nerede olduğunu bilen biri bana günaydın dedi.'],
      [N, 'Kadir Baba bunu kızgın söylemiyor. Şaşkın söylüyor. Bir adamın, kendi evinin duvarında yıllardır duran bir kapıyı ilk kez fark etmesi gibi.'],
      ['kadir', 'Mualla’nın bir adası varmış. Hüsnü’ye yazmış. Ben ona yazmadım. Adresini bilseydim yazar mıydım? Yazardım. Her gün yazardım. Belki bu yüzden Hüsnü bana söylemedi.'],
      [N, 'Kadir Baba’ya iskelede “Haklıydın” demiştin. Şimdi yanına oturuyorsun. Çeşmenin taşı soğuk. İkiniz de aynı yere bakıyorsunuz; aşağıda, denizin ortasındaki beyaz noktaya.', 'kadire_hak'],
      [N, 'Kadir Baba’ya iskelede yirmi yılın hesabını sormuştun. Şimdi sana bakmıyor ama yanında bir yer bırakıyor taşın üstünde. Oturuyorsun.', 'kadire_sitem'],
      [N, 'Kadir Baba’ya iskelede Mualla’yı sormuştun. Cevabı bilmiyordu. Şimdi elindeki kâğıt cevabın ilk harfi.', 'kadire_soru'],
      [N, 'Yokuşun aşağısından bir sarhoş geçiyor; eski bir şarkıyı yanlış sözlerle söylüyor. Kadir Baba başını kaldırıp dinliyor. Mavi Körfez değil. Ama aynı yıllardan bir şarkı. Gülümsüyor.'],
      ['kadir', 'Saniye’ye gidip sorsam söylemez. Kırk bir yıl söylemediyse bu gece de söylemez. Ama bir ada. Bu şehrin etrafında kaç ada var? Dokuz. Hangisi?'],
      [N, 'Kadir Baba elindeki kâğıdı sana uzatıyor. Yanık kenarı parmaklarının arasında ufalanıyor. Arka yüzünde bir şey var. Fark etmemişsiniz. Silik, kurşun kalemle, bir köşede, tek bir kelime: “Kumru.”'],
      [N, 'Kumru. Bu şehrin adalarından en küçüğü, en ıssızı; Kumru Ada. Bir avuç kaya, bir eski köşk, bir de iskelesi olmayan bir kıyı. Oraya vapur uğramaz. Oraya yalnızca motorla gidilir.'],
      ['kadir', 'Kumru. Hüsnü’nün sevdiği bir ada. Yazları balığa giderdik. Bir köşk vardı, harap. Biz kapısına hiç çıkmadık. Kırk bir yıl.'],
      [N, 'Kadir Baba ayağa kalkıyor. Dizleri çatırdıyor. Paltosunu düzeltiyor. Sana bakıyor. Yarın beşinci gün. Masaya üç gün kalacak. Bir adaya kimle gideceksin?']],
      ipucu: 'Bir adaya giden yol, kimin kalbinden geçtiğine göre uzar ya da kısalır. Yanına aldığın kişi, o kapı açıldığında ilk kimin yüzünün görüneceğini belirler.',
      choices: [
        { t: '“Leyla’yla gideceğim Baba. Küpeler onda. Mualla Hanım onları tanır.”', to: 'h8r', set: 'adaya_leyla', guven: { leyla: +1 } },
        { t: '“Seninle gideceğim Baba. Kırk bir yıl yeter.”', to: 'h8r', set: 'adaya_kadir', guven: { kadir: +1 } },
        { t: '“Yalnız gideceğim. Kimse bilmesin. Mektup öyle diyor.”', to: 'h8r', set: 'adaya_yalniz', guven: { sahin: +1 } }] },

    h8r: { set: 'sokak', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Kadir Baba başını sallıyor. “Küpeler” diyor. “Doğru. Mualla’nın kulağında bir ışık gibi dururdu onlar. Leyla’yı görünce tanır. Beni görse... beni görse tanır mıydı, bilmiyorum.”', 'adaya_leyla'],
      ['kadir', 'Leyla bu akşam sana kapı kapattı, değil mi? Yüzünden okunuyor. Sabah o kapı yine açılır. Kapılar sabahları açılır. Akşamları kapanır. Bunu da bil.', 'adaya_leyla'],
      [N, 'Kadir Baba bir süre bir şey demiyor. Sonra gülüyor; kısa, kırık. “Kırk bir yıl” diyor. “Yetmiş bir yaşında bir adam bir kadının kapısını nasıl çalar? Elleri titrerken.”', 'adaya_kadir'],
      ['kadir', 'Gelirim. Belki. Sabah karar veririm. Ama sen yine de Leyla’yı da al. Ben o kapıda düşersem biri beni kaldırsın.', 'adaya_kadir'],
      [N, 'Kadir Baba başını sallıyor. “Kimse bilmesin” diyor. “Kırk bir yıl öyle oldu. Bir gün daha öyle olsun.” Ama gözleri bir an konağın olduğu yöne, iskelenin dibine kayıyor.', 'adaya_yalniz'],
      [N, 'Kadir Baba arabaya biniyor. Hilmi uyanıyor, motoru çalıştırıyor. Cam iniyor. Kadir Baba cebinden tek cevizini çıkarıp sana uzatıyor.'],
      ['kadir', 'Bunu da al. İki ceviz bir arada olsun. Yarın o kapıda belki ikisine de ihtiyacın olur. Biri çalmak için. Biri beklemek için.'],
      [N, 'Ceviz avucunda ılık. Kadir Baba’nın elinin sıcaklığı hâlâ kabuğunda. On iki yıldır bu cevizlerin sesini arkadan duydun. Şimdi ikisi de senin avucunda ve ses senin.'],
      [N, 'Araba yokuşu çıkıyor. İki ceviz avucunda. Tık. Tık. Gazinoya yürüyorsun. Saat gece yarısını geçiyor. Yarın sabah ilk iş vestiyere gideceksin. Saniye Hanım’a soracaksın. Soracak mısın?']],
      next: 'h9' },

    // ---------- Vestiyer: bölüm sonu ----------
    h9: { set: 'sokak', mood: 'safak', on: ['nejat'], son: true, lines: [
      [N, 'Sabah. Saat dokuzu beş geçiyor. Gazinonun arka kapısının önündesin. Elinde iki çay bardağı; biri Saniye Hanım’ın. Ne soracağını gece boyunca kafanda dizdin.'],
      [N, 'Arka kapının üstündeki küçük pencere vestiyerin penceresi. Kırk bir yıldır her sabah dokuzda içinde bir ışık yanar. Dokuzu beş geçiyor ve yanmıyor.'],
      [N, 'Arka kapı birden açılıyor. Nejat. Yüzü bembeyaz. Bir elinde bir anahtar halkası; Saniye Hanım’ın yakasındaki zincir. Öbür elinde kareli defter.'],
      ['nejat', 'Gelmedi. Kırk bir yıldır ilk kez. Dokuzda gelmedi. Anahtarlarını tezgâha bırakmış. Bütün anahtarlarını. Mahzenin, kasanın, vestiyerin. Hepsini.'],
      ['nejat', 'Dolabın kapağı ardına kadar açık. Kürk yok. Kırk bir yıldır her bahar güneşe asılıp geri konan kürk. Yok.'],
      [N, 'On bir numarada mendil duruyormuş, düğümü yerinde. Nejat bakmış. Tespihe dokunulmamış. Saniye Hanım emaneti bırakmış, kürkü almış.', 'tespih_vestiyerde'],
      [N, 'Boynundaki tespih birden ağırlaşıyor. Kehribar sabahın serinliğinde soğuk. Bu sabah bu gazinoda emanet duran tek şey sende.', 'tespih_boynunda'],
      [N, 'Nejat defteri sana uzatıyor. Elleri titriyor. Defter açık. Ama bugünün sayfasında değil. İlk sayfasında.'],
      [N, 'Kâğıdı sararmış, köşeleri kıvrılmış. Kırk bir yıl önceki ilk sayfa.'],
      [N, 'İlk satır, genç bir kadının dik, özenli kurşun kalem yazısı: “11. Mualla Hanım’ın kürkü. Emanet. Sahibi dönene kadar.”'],
      [N, 'Ve hemen altında, kırk bir yıl sonra, aynı elden, ama titrek, mürekkeple, bugünün tarihi: “11. Kürk. Sahibine götürüldü.”'],
      [N, 'Defterin arasında, iki sayfanın arasına sıkıştırılmış, bir kesme şekerin kâğıdı. Açılmış. Kırk bir yılda ilk kez. Şeker yok; yalnızca dümdüz edilmiş kâğıt. Mavi dümen. Ve kâğıdın beyaz arka yüzünde, kurşun kalemle, iki kelime: “Affet beni.”'],
      [N, 'Kimden kimin affı isteniyor? Mualla’dan mı, Kadir Baba’dan mı, senden mi? Ya da bir ağabeyden, bir yeğenden?'],
      [N, 'Nejat önünde duruyor. Elindeki anahtarlar şıkırdıyor. Aşağıda, denizin ortasında, beyaz vapur yok. Kırk sekiz saattir ilk kez yok.'],
      [N, 'Kumru Ada’ya giden ilk motor saat onda kalkıyor. Saniye Hanım’ın kürkü bir adaya mı gidiyor? Ve beyaz vapur, ondan önce mi varacak?']],
      gelecek: 'Gelecek bölümde: Kumru Ada. Leyla’yla bir motorda, bir harap köşkün kapısında, kırk bir yıldır kayıp sanılan bir şarkıcının bahçesinde. Kürk sahibine kavuşuyor, asıl tapu ortaya çıkıyor ve bir fotoğraf Saniye Hanım’ın kırk bir yıllık sırrını söylüyor.' }
  }
};
