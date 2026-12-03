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
      [N, 'İki reis yanmış ambarın iskelesinde, yan yana. Yirmi yıldır ilk kez. Ve ikisi de senden hesap soruyor.'],
      [N, 'Vapurda ne gördüysen anlatacaksın. Neyi anlatıp neyi sakladığın, yarın kimin sana sırt döneceğini belirleyecek.'],
      [N, 'İskele kapkara. Tahtaların arasından siyah, köpüklü deniz görünüyor. Ambarın kapısında Komiser’in mendili rüzgârda sallanıyor.'],
      [N, 'Arabalar iskelenin başında, ikisi de aynı tarafa park etmiş. Şoförler içeride, motorlar kapalı. Semt uyuyor. Ya da uyuyor numarası yapıyor.'],
      [N, 'Leyla bir adım geride, kulaklarında Mualla Hanım’ın küpeleri. Vapurdan indiğinden beri onlara dokunamıyor.'],
      [N, 'Filikadan inen Rüstem’i Hilmi arabaya taşıdı. Bileği şişmiş, yüzü mor. Kadir Baba yeğenine bir kere eğilip bir şey söyledi, geri geldi.', 'rustem_kacirdi'],
      [N, 'Rüstem hâlâ o vapurun karnında ve Kadir Baba bunu bilmiyor. Bilse bu kadar sakin durmazdı.', 'rustem_birakti'],
      [N, 'Rüstem’i vapurda bıraktın ama ondan bir isim aldın: Saniye. Dilinin ucunda taş gibi duruyor.', 'rustem_bilgi'],
      [N, 'İç cebinde poliçenin sayfası var. Köşesi her nefeste göğsüne batıyor.', 'kamara'],
      [N, 'Cebinde maça kızı yok, onu Ferit’in avucuna bıraktın. Kadir Baba bilmiyor ama gözü bir kere senin cebine gidiyor.', 'karti_verdi'],
      [N, 'Belinin arkasında Kadir Baba’nın yolladığı tabanca. Şahin Reis görmüyor. Ya da görüp ses etmiyor.', 'silahli'],
      ['sahin', 'Vapurda ne gördün? Ferit ne dedi? Kızıma ne dedi? Sana ne teklif etti? Sırayla. Hiçbirini atlamadan.'],
      ['kadir', 'Benim gözüm oldun bu gece. Gözümün gördüğünü bilmek isterim. Hepsini.', 'kadirin_gozu'],
      ['kadir', 'Gitme demiştim. Gittin. Şimdi anlat. Gidişinin bir faydası olsun.', 'kadire_ragmen'],
      [N, 'Leyla sana bakıyor. Vapurda olanların hepsini o da gördü, ya da yarısını. Hangi yarısını anlatacaksın?'],
      [N, 'Deniz iskelenin ayaklarını dövüyor. Ne anlatıyorsun?']],
      ipucu: 'İki reisin önünde her şeyi anlatmak dürüstlüktür ama her şey herkesin taşıyabileceği bir yük değildir. Neyi söylediğin, kimin seni koruyacağını ve kimin senden korunacağını belirler.',
      choices: [
        { t: 'Hepsini anlat: sofrayı, kartı, poliçeyi, Rüstem’i, küpeleri. Hiçbirini atlamadan.', to: 'h1r', set: 'hepsini_anlatti', guven: { sahin: +1 } },
        { t: 'Rüstem’i ve Ferit’in teklifini anlat; küpeleri Leyla’ya bırak', to: 'h1r', set: 'rustemi_anlatti', guven: { kadir: +1 } },
        { t: '“Önce Leyla anlatsın. Küpeleri o taşıyor. Hikâye onun.”', to: 'h1r', set: 'leyla_anlatsin', guven: { leyla: +1 } }] },

    h1r: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Anlatıyorsun: boş sandalyeyi, barış masasının kopyasını, Kara Cemil’in destesini, Rüstem’in mor yüzünü, Ferit’in teklifini. En son küpeleri.', 'hepsini_anlatti'],
      [N, 'Şahin Reis “küpe” kelimesinde kızına dönüyor. Leyla babasına bakmıyor. Kadir Baba gözlerini kapatıyor; uzun uzun.', 'hepsini_anlatti'],
      [N, 'Rüstem’i anlatıyorsun: ambar kapağını, ipleri, ıslığı, Ferit’in teklifini, kartı. Kadir Baba cevizini öyle sıkıyor ki çatırdıyor.', 'rustemi_anlatti'],
      [N, 'Küpeleri anlatmıyorsun. Leyla sana bakıyor. Teşekkür eden bir bakış.', 'rustemi_anlatti'],
      [N, 'Leyla bir adım öne çıkıyor, küpeyi kulağından çıkarıp avucunda lambaya tutuyor.', 'leyla_anlatsin'],
      ['leyla', 'Baba. Bu küpeler Mualla Hanım’ınmış. Dedem anneme vermiş. Ferit babasının sandığındaki fotoğraftan tanıdı. Bunu bana bir yabancı söyledi. Sen neden söylemedin?', 'leyla_anlatsin'],
      [N, 'Şahin Reis kızının avucuna uzun uzun bakıyor, yüzüğünü bir kere çeviriyor. “Bilmiyordum.” Yirmi yıldır bilmediği bir şeyi ilk kez itiraf eden bir ses.', 'leyla_anlatsin'],
      [N, 'Kartı Ferit’e verdiğini söylüyorsun. Kadir Baba kıpırdamıyor. Yalnızca cevizini cebine koyuyor; bir kapının kapanması gibi.', 'karti_verdi'],
      [N, '“Dört gün düşüneyim” dediğini söylüyorsun. Şahin Reis’in dudağı kıpırdıyor: “Blöf. Karşı tarafın sağ kolu blöf yapmayı biliyor. İyi bilmek.”', 'ferit_blof'],
      [N, 'Poliçenin sayfasını çıkarıyorsun. Şahin Reis rakamı lambanın altında okuyor. “Taşa. Benim iskelemin taşına.”', 'kamara'],
      [N, 'Uzun bir sessizlik. Kadir Baba ile Şahin Reis ilk kez göz göze.'],
      ['sahin', 'Kadir. Sen mi anlatacaksın, ben mi?'],
      ['kadir', 'Sen başla. Sen içtin. Ben hatırlıyorum.']],
      next: 'h2' },

    // ---------- Yirmi yıl önceki gece ----------
    h2: { set: 'iskele', mood: 'gece', on: ['sahin', 'kadir'], lines: [
      [N, 'Şahin Reis paltosundan bir su matarası çıkarıp bir yudum alıyor. Su. Yirmi yıldır yalnızca su.'],
      ['sahin', 'Yirmi yıl önce bir genç adam kapıma geldi. Yirmi beş yaşındaydı belki. Elinde bir kâğıt. Maça kızı. Köşesinde bir çentik. Dedi ki, babanız bu kâğıtla kazandı. Hileyle. Ortağı Kadir.'],
      ['sahin', 'Babam hastaydı. Yatağındaydı. Gidip sormadım. Sormadım Kadir. Bir şişe açtım. Hayatımda ilk ve son kez. Sonra Yakamoz’a geldim.'],
      [N, 'Sesi değişmiyor ama matarayı tutan eli beyazlıyor.'],
      ['sahin', 'Kadir masadaydı. Senin yerinde, salonun ortasında. Ben masaya bir kâğıt fırlattım. Desteden ilk ne çıktıysa; bir kupa ikilisi. Dedim ki, babamı hilekâr yaptın. Söyle, yaptın mı?'],
      ['kadir', 'Yaptım dedim. Yaptım. Yalan söyleyemezdim; o kâğıdı ben işaretlemiştim.'],
      ['sahin', 'Neden diye sordum. Söylemedi. Yirmi yıl söylemedi. Ben de masayı devirdim. Sonra o devrilen masanın üstünden geçip yüzüne bir yumruk attım. Kadir karşılık vermedi. Hiç.'],
      [N, 'Kadir Baba elini çenesine götürüyor. Çenesinin sol yanında ince, eski bir iz.'],
      ['kadir', 'Sabah Hüsnü geldi. Hasta yatağından kalkıp geldi. İkimizi bu iskeleye çağırdı. Burada, bu tahtaların üstünde. Elinde iki asma kilit, iki anahtar.'],
      ['kadir', 'Dedi ki: Bu ambarı biriniz tek başına açamayacak. Bir anahtar Kadir’de, bir anahtar Şahin’de. Açtığınız gün birbirinizi affetmiş olursunuz. Açmadığınız sürece bu bina sizin utancınız olsun.'],
      [N, 'Kadir Baba’nın eli cebine, anahtarın durduğu yere gidiyor. Şahin Reis’inki de. İki yaşlı adam, aynı hareket.'],
      ['sahin', 'Bir ay sonra öldü. Yirmi yıl açmadık. Bina çürüdü. Biz çürüdük.'],
      [N, 'İkisi de susuyor. Ama Kadir Baba’nın susması başka; bir şey söylemeye hazırlanıyor.'],
      ['kadir', 'Neden işaretledim, onu şimdi söyleyeyim. Kırk bir yıl sonra. Cemil, Mualla’nın sözleşmesini o gece başka bir şehre, başka bir adama satacaktı. Sabah gemiyle. Mualla ağladı. Hüsnü tespihini koydu. Yetmezdi. Cemil’in destesi işaretliydi zaten; kendi destesi. Ben de onun işaretinin üstüne kendi işaretimi koydum.'],
      ['kadir', 'Hileyi hileyle yendim. Mualla o gece gitti. Özgür. Ama bunu söylersem nereye gittiğini de söylemem gerekirdi. Hüsnü’yle yemin ettik. Ölene kadar. Hüsnü öldü. Ben ölmedim.'],
      [N, 'İskelede kimse kıpırdamıyor. Şahin Reis babasının yeminini yirmi yıl sonra düşmanının ağzından duyuyor. Mataranın kapağı tahtaya düşüyor.'],
      [N, 'Kadir Baba sana dönüyor. Gözleri ıslak değil; kuru ve çok yorgun. Senden bir şey bekliyor.']],
      ipucu: 'Bir adam kırk bir yıllık bir hileyi itiraf ediyor; bir kadını kurtarmak için yaptığı bir hileyi. Ona söyleyeceğin şey, onun bu yükü bundan sonra kiminle taşıyacağını belirler.',
      choices: [
        { t: '“Haklıydın Baba. Ben de olsam aynısını yapardım.”', to: 'h2r', set: 'kadire_hak', guven: { kadir: +1 } },
        { t: '“Yirmi yıl susmak da bir hile Baba. İki aile bunun bedelini ödedi.”', to: 'h2r', set: 'kadire_sitem', guven: { sahin: +1, kadir: -1 } },
        { t: '“Mualla Hanım nereye gitti Baba? Hâlâ bilmiyor musun?”', to: 'h2r', set: 'kadire_soru', guven: { leyla: +1 } }] },

    h2r: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Kadir Baba başını sallıyor. “Biliyorum, yapardın. Bu yüzden seni seçtim o sabah iskelede. Ayakkabımı boyamanı istemedim; gözüne baktım.”', 'kadire_hak'],
      [N, 'Şahin Reis’in kaşları kalkıyor. Karşı tarafın sağ kolu kendi reisine hesap soruyor. Bunu yirmi yılda hiç görmedi.', 'kadire_sitem'],
      ['kadir', 'Haklısın. Hile hiledir. Ama susmak... susmak bir sözdü. Hüsnü’ye verdiğim söz. Sözünü tutan adam bazen herkese borçlanır.', 'kadire_sitem'],
      ['kadir', 'Bilmiyorum. Hüsnü biliyordu. Bir adaya gitti, dedi bir kere. Hangi ada, söylemedi. Benim bilmemi istemedi. Ben onu arardım çünkü. Arayacağımı biliyordu.', 'kadire_soru'],
      [N, 'Leyla Kadir Baba’ya ilk kez düşman reis olarak değil, Mualla Hanım’ı arayacak bir adam olarak bakıyor.', 'kadire_soru'],
      [N, 'Şahin Reis paltosundan paslı, büyük bir anahtar çıkarıyor. Ambarın anahtarı. Yirmi yıl göğsünde taşımış.'],
      [N, 'Kadir Baba da aynı pasta, aynı büyüklükte bir anahtar çıkarıyor. İskelede Rüstem’in düşürdüğü.', 'rustemi_tuttu'],
      [N, 'Kadir Baba da aynı pasta bir anahtar çıkarıyor. Rüstem’in odasında, yastığın altında bulunmuş.', '!rustemi_tuttu'],
      ['sahin', 'Rüstem’in söylediği kasa. Ambarın zemininde. Babam onu da iki anahtarla yaptırdı. Kapıyla aynı anahtarlar. Kapıyı açmaya yirmi yılda cesaret edemedik. Kasayı bir haftada başkaları açtı.'],
      [N, 'İki anahtar, iki avuç. Komiser kimse girmesin dedi. Ama bu ambar bu iki adamın utancı. Ya da affı.'],
      ['kadir', 'Hüsnü öyle dedi: açtığınız gün birbirinizi affetmiş olursunuz. Kapı yandı. Kilit yok artık. Ama kasanın kilidi duruyor.'],
      [N, 'İki anahtar, bir kasa. Kim açacak?']],
      ipucu: 'Bir kilidi kimin çevirdiği, kimin kimi affettiğini gösterir. İki el, bir el ya da üç kişi: her biri bu yaşlı adamların aklında başka bir cümle olarak kalır.',
      choices: [
        { t: '“İkiniz. Aynı anda. Hüsnü Reis öyle istedi.”', to: 'h3', set: 'birlikte_actilar', guven: { sahin: +1, kadir: +1 } },
        { t: 'İki anahtarı da al: “Ben açarım. Benim günahım yok bu kapıda.”', to: 'h3', set: 'kendin_actin', guven: { kadir: -1, leyla: +1 } },
        { t: 'Şahin Reis’in anahtarını Leyla’ya ver: “Biri Kadir Baba’nın eli, biri Hüsnü Reis’in torunu.”', to: 'h3', set: 'leyla_kadir_acti', guven: { leyla: +1, sahin: -1 } }] },

    // ---------- Ambarın içi: kasa ----------
    h3: { set: 'iskele', mood: 'yangin', on: ['kadir', 'sahin', 'leyla'], delil: ['bos_kasa', 'mualla_mektubu'], lines: [
      [N, 'Ambarda fener kara duvarlarda geziniyor. Tavan yok, yukarıda yıldızlar. Yerde kül, cam, erimiş demir, sandık iskeletleri, kararmış taşlar.'],
      [N, 'Ayağının altında erimiş bir şişe dibi çatırdıyor. Biraz ötede bir tane daha. Kapının dibi, sandıkların arası, arka pencerenin altı: üç yer, tam Komiser’in dediği gibi.'],
      [N, 'Taşlar yanmamış, çünkü taş yanmaz. Sigortacının gözünde ambar dolusu mal kül oldu. Gerçekte taşlar biraz ısındı, o kadar.'],
      [N, 'Ortada, külün altında demir bir kapak. Leyla eliyle külü süpürüyor; kapakta iki anahtar deliği beliriyor.'],
      [N, 'Kadir Baba bir yandan, Şahin Reis öbür yandan eğiliyor. İki diz aynı anda çatırdıyor. “Bir, iki” diyor Kadir Baba, “Üç” diyor Şahin Reis. Aynı anda çeviriyorlar.', 'birlikte_actilar'],
      [N, 'Kapak açılıyor. İkisi bir an kıpırdamıyor. Sonra Şahin Reis, kalkmak için ya da başka bir şey için, Kadir Baba’nın omzuna dokunuyor.', 'birlikte_actilar'],
      [N, 'İki anahtar senin ellerinde. Eğiliyorsun, iki reis arkanda. Kilit önce direniyor, sonra pes ediyor.', 'kendin_actin'],
      [N, 'Kapağı kaldırırken arkanda bir nefes. Kadir Baba’nın mı, Şahin Reis’in mi? Belki ikisinin; yirmi yıl tuttukları bir nefes.', 'kendin_actin'],
      [N, 'Leyla anahtarı alıp Kadir Baba’nın karşısına diz çöküyor. İki ailenin en yaşlısı ve en genci. “Sen say” diyor Kadir Baba. Leyla sayıyor, aynı anda çeviriyorlar.', 'leyla_kadir_acti'],
      [N, 'Şahin Reis arkada kızına bakıyor. Elini cebinde, anahtarın yirmi yıl durduğu boş yerde tutuyor.', 'leyla_kadir_acti'],
      [N, 'Kasa demir, derin, sandık büyüklüğünde. İçi boş.'],
      [N, 'Tamamen değil. Dipte, pasa yapışmış, yarısı yanmış bir kâğıt. Yangın kasaya girmemiş ama sızan sıcak kenarlarını kömürleştirmiş.'],
      [N, 'Leyla kâğıdı kelebek kanadı tutar gibi alıp fenere tutuyor. Solmuş ama okunuyor; ince, eğik, eski bir el yazısı.'],
      ['leyla', '“...adada, Hüsnü Bey. Kimse bilmesin. Saniye bilir. M.”'],
      [N, 'Saniye bilir. Ambarda kimse nefes almıyor.'],
      [N, 'Saniye. Kırk bir yıldır vestiyerde duran, kırk bir yıldır “götürdüler” diyen kadın.'],
      [N, 'Rüstem’den duyduğun isim. Ferit’in halası. Şimdi de Mualla Hanım’ın mektubunda.', 'rustem_bilgi'],
      [N, 'Gece kürkün astarındaki kalın, katlı kâğıtların hışırtısı aklına geliyor. Bu kasadan çıkanlar mı onlar?', 'kurk_astin'],
      ['kadir', 'Saniye. Kırk bir yıl. Benim gazinomun kapısında. Her sabah dokuzda. Bana çay koydu. Kırk bir yıl.'],
      [N, 'Kadir Baba bir adım geri çekilip yanmış duvara yaslanıyor. Kül paltosuna bulaşıyor, fark etmiyor.']],
      next: 'h3b' },

    // ---------- Ambarın içi: lamba ----------
    h3b: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Şahin Reis mektubu bir daha okuyup Kadir Baba’ya geri veriyor. Yirmi yıl sonra ilk kez bir kâğıdı onun elinde bırakıyor.'],
      [N, 'İki reis dışarı çıkıyor. Ambarda sen, Leyla ve masanın yanmış iskeleti kalıyorsunuz.'],
      [N, 'Masanın ayağının dibinde külün içinde bir şey parlıyor. Leyla önce görüyor, diz çöküp külü itiyor.'],
      [N, 'Gaz lambası. Üç gece önce masada duran, Leyla’nın fitilini açtığı lamba. Masa çökünce düşmüş. Camı isli ama çatlamamış.'],
      [N, 'Leyla fitilin vidasını çeviriyor: sonuna kadar kısık. Fitil kupkuru. Bu lamba o sabah yanmıyordu.'],
      ['leyla', 'Ben açtım. Sonra... sonra kapatmışım. Kapattığımı hatırlamıyorum. Ama kapatmışım. Elim kapatmış.'],
      [N, 'Leyla camı yeniyle siliyor. İsin altından tek çatlağı olmayan cam çıkıyor. Onarımcı gözleri camı bir daha, bir daha yokluyor.'],
      [N, 'Üç gündür taşıdığı yük omzundan kayıyor. Ağlasın mı, gülsün mü bilemiyor.'],
      [N, 'O sabah “yarısı benim” demiştin. Leyla lambayı sana uzatıyor. Yarısı senin.', 'leyla_yarisi'],
      [N, 'Ambardan aldığın Yakamoz şişesi aklında. Yangın üç şişeden başladı. Lambadan değil.', 'ambara_girdi'],
      [N, 'Lamba Leyla’nın ellerinde, isli ve sağlam. Ne yapıyorsun?']],
      ipucu: 'Bir kanıt bir insanı aklayabilir; ama kime gösterildiğine göre. Leyla’nın gözünde, Komiser’in defterinde ya da hiç kimsenin elinde: lamba başka bir şey söyler.',
      choices: [
        { t: 'Lambayı Leyla’nın ellerinin üstünden tut: “Bak. Sen kapatmışsın. Bitti.”', to: 'h3r', set: 'lambayi_gosterdi', delil: 'lamba_fitili', guven: { leyla: +1 } },
        { t: '“Bunu sabah Komiser’e götüreceğiz. Senin adın da kâğıtta temize çıksın.”', to: 'h3r', set: 'lamba_polise', delil: 'lamba_fitili', guven: { sahin: +1 } },
        { t: '“Yerine koy Leyla. Komiser kimse dokunmasın dedi. Yerinde dursun.”', to: 'h3r', set: 'lamba_yerinde', guven: { kadir: +1 } }] },

    h3r: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Ellerini onun ellerinin üstüne koyuyorsun. Lamba aranızda. Leyla bir saniye alnını omzuna dayıyor; Cevdet’in avucuna yaptığı gibi.', 'lambayi_gosterdi'],
      ['leyla', 'Üç gün. Üç gün bir ambarı yaktığımı sandım. Kimseye söylemedim. Sen biliyordun.', 'lambayi_gosterdi'],
      [N, 'Leyla’nın gözleri ıslak ama gülüyor. “Komiser. Babam polise bir şey götürmez. Ben götüreceğim. Semt bunu da konuşur.”', 'lamba_polise'],
      [N, 'Lambayı paltosunun eteğine bebek sarar gibi sarıyor. Ya da delil.', 'lamba_polise'],
      [N, 'Leyla lambayı külün içine, bulduğu yere geri koyuyor. “Haklısın. Yerinde dursun.”', 'lamba_yerinde'],
      [N, 'Ama kalkarken sana bakmıyor. Yükü bıraktı ama bırakmasına yardım eden sen olmadın.', 'lamba_yerinde'],
      [N, 'Gökyüzü ağarıyor. Dördüncü günün sabahı. İki reis iskelenin ucunda kâğıdı aralarında tutmuş okuyor.'],
      [N, 'Kadir Baba’nın telefonu çalıyor. Hastaneden Hilmi: Rüstem uyanmış, seni istiyor.', 'rustem_kacirdi'],
      [N, 'Kadir Baba’nın telefonu çalıyor. Hastaneden Hilmi: Rüstem’i ezanda iskelenin dibinde bulmuşlar, biri bir filikayla bırakıp gitmiş. Yaşıyor ve seni istiyor.', '!rustem_kacirdi']],
      next: 'h4' },

    // ---------- Hastane: Rüstem ----------
    h4: { set: 'hastane', on: ['rustem', 'kadir'], lines: [
      [N, 'Semtin küçük hastanesi: çamaşır suyu ve eski çay kokusu. Uykulu bir hemşire Kadir Baba’nın peşinde, bir kâğıt imzalatacak.'],
      [N, 'Bekleme salonunda iki tarafın birer adamı aynı bankta aynı gazeteyi bölüşmüş. Biri spor sayfasında, öbürü bulmacada. Barış bazen bulmacanın boş kutularında başlar.'],
      [N, 'Rüstem’in odası koridorun sonunda. Pencerede deniz, denizin ortasında yine beyaz bir nokta.'],
      [N, 'Rüstem yatakta, sağ bileği alçıda. Filikadan iskeleye atlarken düşmüş. Yüzündeki morluk sararıyor.', 'rustem_kacirdi'],
      [N, 'Rüstem yatakta; yüzü sargılı, bir gözü kapalı, sağ kolu askıda: bağlı kaldığı ip bileğini morartmış. Ferit onu sabaha karşı filikayla iskelenin dibine bırakmış. Mesaj gibi. Elinde bir nane şekeri kâğıdı varmış.', '!rustem_kacirdi'],
      [N, 'Kadir Baba yatağın başında ayakta. Oturmuyor. Yeğenine bir şeyi tartar gibi bakıyor.'],
      ['rustem', 'Kuzum. Geldin. Nane şekeri getirdin mi? Bu hastanenin çayı berbat.'],
      [N, 'Gülüyor. Yüzü acıyor, buruşuyor, yine gülüyor. En eski huyu: canı yanınca güler.'],
      [N, 'İlk gün onu teslime razı olmuştun. Rüstem hatırlıyor. Ama kapağı kaldıran elin de aynı el olduğunu hatırlıyor.', 'rustem_teslim'],
      [N, 'Cebinden üçüncü nane şekerini çıkarıp yanına bırakıyorsun. Rüstem gözlerini kapatıp açıyor. Teşekkür bu.', 'rustem_seker'],
      ['rustem', 'Dayı. Sana bir şey söyleyeceğim. Sonra ne yaparsan yap. Barış sabahı ben salonun penceresindeydim. Ezandan yarım saat önce. Beyaz vapur ambarın iskelesine yanaştı. İki adam indi. Ellerinde şişeler. Üç şişe.'],
      [N, 'Anlatırken gözü pencerede, beyaz noktada. O nokta duyabilirmiş gibi alçak sesle konuşuyor.'],
      ['rustem', 'Biri çarkçı Yusuf’tu. Bizim mahalleden. Topal bacağından tanıdım. Öbürünü tanımadım. Ferit güvertedeydi. Beyaz takımıyla. Sigara içiyordu. Ferit sigara içmez.'],
      ['rustem', 'Kimseye söylemedim. Ben de o sözleşmeye imza atmıştım. Söylesem beni de yakarlardı. Sonra Ferit beni vapura aldı; konuşalım dedi. Konuşmanın sonunu biliyorsun.'],
      [N, 'Koridorda bir tekerlekli sandalye gıcırdıyor, bir radyo hava durumunu okuyor: poyraz yarın sabah dinecek.'],
      [N, 'Kadir Baba sonunda yatağın kenarına oturup elini yeğeninin koluna koyuyor. Bastırmıyor, sadece koyuyor.'],
      ['kadir', 'Yedi yaşındaydın. Annen seni eşiğime bıraktı. Bu el benim elim dedim iskelede. Kırıldı. Kırık el yine benim elim.'],
      [N, 'Rüstem’in gözleri doluyor, sana dönüyor. Bir şey istiyor. Ne istediğini kendi de bilmiyor.']],
      ipucu: 'Rüstem’in tanıklığı bir silah; ama kimin elinde, ne zaman patlayacağına göre. Polis, sabır ya da af: her biri onu masada başka bir yere oturtur.',
      choices: [
        { t: '“Komiser’e anlatacaksın Rüstem. Bugün. Ben yanında olacağım.”', to: 'h4r', set: 'rustem_ifade', guven: { sahin: +1 } },
        { t: '“Kimseye söyleme. Masaya kadar. Ezan okunurken anlatacaksın.”', to: 'h4r', set: 'rustem_koru', guven: { kadir: +1 } },
        { t: 'Kadir Baba’ya dön: “Baba. Onu affet. Burada, şimdi, ben görürken.”', to: 'h4r', set: 'rustem_af', guven: { leyla: +1, kadir: -1 } }] },

    h4r: { set: 'hastane', on: ['rustem', 'kadir'], lines: [
      [N, 'Rüstem yutkunuyor: “Komiser. Bizim ailede kimse polise bir şey anlatmadı. İlk ben olacağım. Dayım beni yine de yeğeni sayar mı?” Kadir Baba cevap vermiyor ama başını sallıyor.', 'rustem_ifade'],
      [N, 'Rüstem başını sallıyor. “Ezan. Hep ezanda. Bu ailenin bütün hesapları ezanda kapanır.” Kadir Baba’nın gözünde bir onay.', 'rustem_koru'],
      [N, 'Kadir Baba sert sert sana dönüyor. “Benden af istiyorsun. Bir hastane odasında. Yeğenim beni satarken affetmedim; şimdi mi?”', 'rustem_af'],
      [N, 'Sonra yeğenine uzun uzun bakıyor. Ateş ölçer gibi elini alnına koyuyor: “Sus kuzum. Dinlen.” Rüstem susuyor ve ağlıyor.', 'rustem_af'],
      [N, 'Hemşire kapıyı aralıyor: “Komiser Bey aşağıda. Karakola gelmenizi rica ediyormuş. Kibarca söyledi ama.”'],
      [N, 'Komiser Halit kibarca rica ettiyse bu semtte bunun bir anlamı var. Çıkarken pencereye bakıyorsun. Beyaz nokta yerinde.']],
      next: 'h5' },

    // ---------- Karakol ----------
    h5: { set: 'resmi_daire', on: ['halit'], lines: [
      [N, 'Semtin karakolu küçük ve eski. Floresan yanıp sönüyor. Duvarda solmuş harita, masada daktilo ve termos.'],
      [N, 'Komiser masanın arkasında. Önünde iki dosya: biri ince ve yeni, öbürü kalın, sararmış.'],
      [N, 'Leyla paltosuna sardığı lambayı masaya bırakıyor. Komiser fitilin vidasını çeviriyor: “Kısık. Not ettim.”', 'lamba_polise'],
      ['halit', 'İtfaiyenin raporu çıktı. Resmî olanı. Üç ayrı başlangıç noktası, üç ayrı yanıcı madde kabı. Kasıtlı. Kundaklama. Bunu artık kâğıt söylüyor, ben değil.'],
      [N, 'İki gün önce verdiğin sigorta numarası işe yaramış. Komiser şirketin yazısını çıkarıyor: “Hasar başvurusu yapıldı. Dün. Yangından üç gün sonra. Hızlılar.”', 'halite_sigorta'],
      [N, 'Komiser kalın dosyayı açıp yirmi yıl önceki tutanağı sana çeviriyor. Kendi genç, dik yazısı: “Masanın altında bir kupa ikilisi.”', 'halite_kart'],
      [N, 'Komiser defterini açıyor, Ferit’in sayfasının altına yeni bir satır eklenmiş: “Seyir defteri istendi. Avukatı cevap verdi: defter tadilatta.”', 'ferit_polise'],
      ['halit', 'Seyir defteri tadilattaymış. Bir defter nasıl tadilata girer, otuz yıldır polisim, ilk kez duydum. Avukatı çok kibar bir adam. Kibar avukatlardan korkarım.'],
      [N, 'Rüstem’in anlattıklarını Komiser yavaş yavaş yazıyor: çarkçı Yusuf, üç şişe, beş otuz beş, beyaz takım.', 'rustem_ifade'],
      [N, 'Floresan yine yanıp sönüyor. Komiser bir yıldır değiştirmelerini istiyor. Emekli olunca değiştirirler herhâlde; veda hediyesi.'],
      ['halit', 'Bir yangın, bir sigorta, bir vapur. Elimde bir tanık var belki, bir lamba var, bir rapor var. Ama seyir defteri yoksa vapur o sabah orada değildi. Kâğıt öyle diyor.'],
      [N, 'Komiser termosun kapağına çay doldurup önce kendi içiyor, sonra sana uzatıyor. Kendi termosundan ilk kez birine çay veriyor olabilir.'],
      [N, 'Komiser kalın dosyayı kapatıp yaşlı, damarlı elini üstüne koyuyor.'],
      ['halit', 'Bir yıl sonra emekli oluyorum. Bu dosyayı yirmi yıl önce açtım. Kapatmadan gitmek istemiyorum. Sana bir şey sorayım: benden ne istiyorsun?']],
      ipucu: 'Bir polis sana ne istediğini sorduğunda, aslında neyi riske atmaya hazır olduğunu soruyor. Rapor, eski bir tutanak ya da bir isim: her biri başka bir kapıyı aralar.',
      choices: [
        { t: '“İtfaiye raporunun bir suretini. Ezanda masaya koymak için.”', to: 'h5r', set: 'halit_rapor', guven: { sahin: +1 } },
        { t: '“Yirmi yıl önceki tutanağı. O geceyi herkes kendi anlatıyor; bir de kâğıt anlatsın.”', to: 'h5r', set: 'halit_tutanak', guven: { kadir: +1 } },
        { t: '“Çarkçı Yusuf’un adresini. Seyir defteri onun ellerinden geçti.”', to: 'h5r', set: 'halit_yusuf', guven: { leyla: +1 } }] },

    h5r: { set: 'resmi_daire', on: ['halit'], lines: [
      [N, 'Komiser raporun bir suretini çıkarıp boş bir zarfa koyuyor. “Bunu ben vermedim. Rüzgâr verdi. Karakolun camı açıktı.”', 'halit_rapor'],
      [N, 'Komiser yorgun bir gülümsemeyle sararmış sayfayı uzatıyor. “Yirmi yıldır kimse istemedi. Okuyun. Şahin Bey de okusun; bir kere.”', 'halit_tutanak'],
      [N, 'Tutanakta genç bir polisin dik harfleri: “Şahin Bey’in ifadesi: Kadir Bey karşılık vermedi. Kadir Bey’in ifadesi: Şikâyetçi değilim. Tanık Hüsnü Bey: Çocuklarım kavga etti.” Çocuklarım. İkisine birden.', 'halit_tutanak'],
      [N, 'Komiser bir adres yazıyor. “Yusuf’un evi. Balıkçı mahallesinde. Karısı Nesrin Hanım, oğlu motorcu. Yusuf topal ama hızlı kaçar. Kapıyı nazik çalın.”', 'halit_yusuf'],
      ['halit', 'Yusuf’a git. Ben gidersem kapıyı kapatır. Sen gidersen belki aralar. Ama dikkat et. Kibar avukatlar kibar adamlar yollar.'],
      [N, 'Komiser şapkasını takıyor. “Ben bir çay içeceğim. Kendi termosumdan. Siz ne yaparsanız yapın, ben görmedim.”']],
      next: 'h6' },

    // ---------- Mahalle: çarkçı Yusuf ----------
    h6: { set: 'sokak', on: ['leyla'], lines: [
      [N, 'Balıkçı mahallesi: balkonlarda ağlar, kapı önlerinde kasalar. Bir kedi ve bir martı aynı balık başına bakıyor; ikisi de barışa niyetli değil.'],
      [N, 'Yusuf’un evi iki katlı, boyası dökük. Kapının yanında bir motor pervanesi. Pencereden radyo sesi.'],
      [N, 'Leyla kapıyı çalmadan önce saçını düzeltiyor. “Bir balıkçı evine Şahin Reis’in kızı geliyor. En azından düzgün görüneyim.”'],
      [N, 'Kapıyı önlüklü, elleri unlu bir kadın açıyor: Nesrin Hanım. Seni görünce kapıyı yarı kapatıyor, Leyla’yı görünce tamamen kapatmak istiyor ama kapatamıyor.'],
      [N, 'Arkadan aksak bir adım. Yusuf: elli yaşlarında, sakallı, sol bacağı kısa, elinde çay bardağı. Seni tanıyor; Kadir Baba’nın sağ kolunu herkes tanır.'],
      [N, 'Merdivenin başında, şapkasında mavi dümen olan on beş yaşında bir çocuk. Vapurun motorcusu. Önce babasına, sonra sana bakıyor.'],
      [N, 'Dün gece motorun dümeninde bir Y görmüştün. Bu çocuğun babasının harfi.', 'leyla_ovgu'],
      [N, 'Yusuf’un sesi kalın ama titrek: “Ben bir şey bilmiyorum. Hiçbir şey. Kaptan bilir, armatör bilir. Ben çarkçıyım; ben makineyi bilirim.”'],
      [N, 'Bardağı titriyor, çay tabağa dökülüyor. Bilmeyen adam bu kadar titremez.'],
      [N, 'Leyla Nesrin Hanım’ın unlu ellerine bakıyor: “Börek mi?” Nesrin Hanım şaşırıyor: “Ispanaklı.” Leyla gülümsüyor. Kapı bir parmak daha açılıyor.'],
      [N, 'Nesrin Hanım tepsiyi masaya koyuyor; bu evde misafire börek koymadan konuşulmaz. Kimse yemiyor ama buğusu gerginliği biraz yumuşatıyor.'],
      [N, 'Küçük salonda duvarda eski bir şehir hattı vapurunun resmi. Altında makinenin başında, iki bacağı sağlam, genç bir Yusuf.'],
      [N, 'Yusuf resme bakarak kendi kendine konuşuyor: otuz yıl şehir hatları, makineye sıkışan bir bacak, erken emeklilik, sonra Ferit Bey, bir maaş, oğluna bir iş. “Ne dese yaparım. Ne dese.”'],
      [N, 'Nejat’ın Ferit’in takviminde gördüğü kırmızı çarpı aklına geliyor: beş otuz beş. Bu adamın elleri o saatte makinenin başındaydı.', 'nejat_casus'],
      [N, 'Radyoda poyraz yüzünden bir seferin iptali okunuyor. Yusuf sesi kısıyor. Tırnaklarının dibi siyah; makinecinin silinmeyen elleri.'],
      [N, 'Yusuf bir kere masanın çekmecesine bakıp gözünü kaçırıyor. Çekmece kilitli değil.'],
      [N, 'Oğlu merdivende, karısı mutfak kapısında, Yusuf çekmecenin önünde. Nasıl konuşacaksın?']],
      ipucu: 'Korkan bir baba üç şeyden biri için konuşur: kendini kurtarmak, ailesini korumak ya da çocuğunun gözünde küçülmemek. Hangisine dokunduğun, çekmecenin açılıp açılmayacağını belirler.',
      choices: [
        { t: '“Yusuf Usta. Kadir Baba’nın sözü: ezandan sonra sana ve ailene kimse dokunmayacak.”', to: 'h6r', set: 'yusuf_soz', delil: 'seyir_defteri', guven: { kadir: +1 } },
        { t: '“Konuşmazsan o şişeleri senin taşıdığını Komiser’e ben söylerim.”', to: 'h6r', set: 'yusuf_tehdit', guven: { sahin: +1, leyla: -1 } },
        { t: 'Merdivendeki çocuğa dön: “Baban o sabah ne yaptı, sen biliyor musun?”', to: 'h6r', set: 'yusuf_cocuk', delil: 'seyir_defteri', guven: { leyla: +1 } }] },

    h6r: { set: 'sokak', on: ['leyla'], lines: [
      [N, 'Yusuf sana bakıyor. Kadir Baba’nın sözü bu semtte tapudan sağlamdır. Çekmeceden katlı bir kâğıt çıkarıyor: seyir defterinden kendi eliyle kopyaladığı bir sayfa.', 'yusuf_soz'],
      [N, '“Kopyaladım. O sabah. Bir gün beni suçlarlar diye. Ferit Bey defteri kasaya kaldırdı, tadilat dedi. Çarkçı her şeyi iki kere yazar; makine bozulursa diye.”', 'yusuf_soz'],
      [N, 'Yusuf’un yüzü kapı gibi kapanıyor. “Git söyle. Ben şişeleri taşımadım, makinedeydim. Ama söyle; ben de derim ki Kadir’in adamı beni tehdit etti.”', 'yusuf_tehdit'],
      [N, 'Nesrin Hanım kapıyı gösteriyor. Leyla “Kusura bakmayın” diyor, cevap yok. Kilit arkanızdan iki kere dönüyor.', 'yusuf_tehdit'],
      [N, 'Sokakta arkanızdan koşan ayak sesleri. Oğlan, elinde katlı bir kâğıt: “Babam kopyalamıştı. Annem verdi. Babama söylemeyin.” Kâğıdı avucuna sıkıştırıp kaçıyor.', 'yusuf_tehdit'],
      [N, 'Ama bu kâğıdı sana tehdidin vermedi. Bir annenin korkusu verdi. Bunu unutmayacaksın.', 'yusuf_tehdit'],
      [N, 'Çocuk inip babasının yanına geçiyor. “Ben biliyorum. O sabah babam eve gelince ağladı. Kopyaladığı kâğıdı yastığının altına koydu.”', 'yusuf_cocuk'],
      [N, 'Yusuf oğluna uzun uzun bakıyor. Kâğıdı çekmeceden alıp sana değil oğluna veriyor; oğlu sana veriyor.', 'yusuf_cocuk'],
      [N, 'Açıyorsun: kareli, yağlı parmak izli bir sayfa. “Barış sabahı. 05.35. Eski Ambar İskelesi. Yanaşıldı. Armatör emri. 05.48. Ayrılış.” Altında Yusuf’un imzası ve kaptanın parafının eşi.', 'delil_seyir_defteri'],
      [N, '05.35. Nejat bu saati Ferit’in takviminde kırmızı kalemle görmüştü.', 'nejat_casus'],
      [N, 'Leyla omzunun üstünden bakıyor. Beş otuz beşte siz farların arasındaydınız. Vapur yanaştığında ambar boştu.'],
      [N, 'Sokağın başında bir kedi martı kovalıyor. Leyla birden duruyor, yüzü değişmiş. Sana dönüyor.']],
      next: 'h7' },

    // ---------- Şahin'in konağının kapısı: Leyla ----------
    h7: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Akşam. Şahin Reis’in konağının önündesiniz, iskelenin dibindeki büyük taş ev. Kapıda iki fener, bir adam. Leyla kapıda duruyor, girmiyor.'],
      [N, 'Bütün gün yan yana yürüdünüz: kül, hastane, karakol, börek. Ama Leyla yokuşu inerken bir kere bile konuşmadı.'],
      ['leyla', 'Bir şey soracağım. Dürüst cevap ver. Vapurda Ferit’in halasının kim olduğunu biliyor muydun?'],
      [N, 'Rüstem sana vapurda Saniye’nin adını vermişti. Bütün gün taşıdın, Leyla’ya söylemedin.', 'rustem_bilgi'],
      [N, 'Saniye Hanım’ın telefonunu duymuş, Ferit’in sesini tanımıştın. Bir şey sezmiştin. Leyla’ya söylemedin.', '!rustem_bilgi'],
      ['leyla', 'Babamın içtiği geceyi bir yabancıdan öğrendim. Küpelerimin kimin olduğunu bir yabancıdan. Bugün bir mektuptan, kırk bir yıldır her sabah bana çay koyan kadının bir sır taşıdığını. Hep başkalarından. Hep en son.'],
      ['leyla', 'Sen de mi? Sen de mi bana en son söyleyeceksin?'],
      [N, 'Boş sahnede elini tutmuştun. Şimdi o el Leyla’nın cebinde sıkılı ve uzanmıyor.', 'dans'],
      [N, 'Pusulayı onun avucuna kapatmıştın. Leyla şimdi o anı sana geri veriyor gibi bakıyor.', 'pusula_leyla'],
      [N, 'Vapurda Ferit’in bileğini tutmuştun. Leyla başka bir şey soruyor: bileği tutan el, bir sırrı da tutar mı?', 'ferite_dur'],
      [N, 'Vapurda onu pruvadan sen çekmiştin. Bu akşam Leyla üşüyor ve kendi kapısının önünde, gelmiyor.', 'leylayi_aldi'],
      [N, 'İskeleden son seferin düdüğü. Leyla dinliyor. Beyaz Körfez’in düdüğü değil; omuzları bir milim iniyor.'],
      [N, 'Konağın penceresinde bir perde aralanıyor. Şahin Reis mi? Leyla bakmıyor.'],
      [N, 'Leyla’nın elinde anahtar, kapı bir adım ötede. Ne diyorsun?']],
      ipucu: 'Bir sırrı geç söylemek ile hiç söylememek arasında bir kapı var. Özür, itiraf ya da karşı bir soru: Leyla hangisinden sonra o kapıyı kapatacak, hangisinden sonra aralık bırakacak?',
      choices: [
        { t: '“Haklısın. Söylemeliydim. Özür dilerim. Bundan sonra ilk sen bileceksin.”', to: 'h7r', set: 'leyla_ozur', guven: { leyla: +1 } },
        { t: 'Hepsini şimdi söyle: telefonu, Ferit’in sesini, Saniye Hanım’ın kürkünü', to: 'h7r', set: 'leyla_saniye', guven: { leyla: +1, kadir: -1 } },
        { t: '“Sen de Floransa’yı bana en son söyledin Leyla. İkimiz de bir şey taşıyoruz.”', to: 'h7r', set: 'leyla_ters', guven: { leyla: -1, sahin: +1 } }] },

    h7r: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Leyla uzun uzun bakıyor. Gözleri yumuşamıyor ama sertleşmiyor da. “İlk ben. Bunu bir yere yazacağım. Saniye Hanım gibi, bir deftere.”', 'leyla_ozur'],
      [N, 'Kapıyı açıp eşikte dönüyor. “Yarın. Ne olursa. İlk ben.” Kapı kapanıyor. Kilit bir kere dönüyor; iki kere değil.', 'leyla_ozur'],
      [N, 'Anlatıyorsun: gece yarısı vestiyeri, kürkün içindeki kadını, bozuk sanılan telefonu, “o çocuğu bırak” cümlesini. Vapurda Ferit’in sesini nasıl tanıdığını.', 'leyla_saniye'],
      [N, 'Leyla kıpırdamadan dinliyor. Sonra soğuk, ince parmaklarını bir saniye senin yanağına koyuyor.', 'leyla_saniye'],
      ['leyla', 'Bunu yarın Kadir Baba’ya söyleme. Önce ben. Önce benim babam bilsin; bir kere de bizim ailemiz ilk bilsin.', 'leyla_saniye'],
      [N, 'Kapıyı açıp giriyor, bir parmak aralık bırakıyor. Sonra o parmak da kapanıyor.', 'leyla_saniye'],
      [N, 'Leyla’nın yüzü donuyor, sonra kızarıyor, çenesi kalkıyor. Babasının çenesi.', 'leyla_ters'],
      ['leyla', 'Haklısın. Ben de taşıyorum. Ama ben sana sormadın diye söylemedim. Sen bana sormam gerekmesin diye söylemeyecektin.', 'leyla_ters'],
      [N, 'Kapı kapanıyor, kilit iki kere dönüyor. Kapıdaki adam sana bakıyor. Acıyarak mı, alayla mı?', 'leyla_ters'],
      [N, 'Leyla sana ilk kez bir kapı kapattı.'],
      [N, 'Perde kapanıyor. Yokuşu tek başına çıkıyorsun.']],
      next: 'h8' },

    // ---------- Yokuş: Kadir Baba ----------
    h8: { set: 'sokak', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Yokuşun ortasında Kadir Baba’nın arabası; Hilmi direksiyonda uyukluyor. Kadir Baba eski çeşmenin taşına oturmuş.'],
      [N, 'Elinde bütün gün taşıdığı mektup parçası, kenarları biraz daha ufalanmış.'],
      ['kadir', 'Saniye bilir. Kırk bir yıl. Ben her sabah o kapıdan geçtim. Her sabah günaydın Saniye dedim. O da günaydın Kadir Bey dedi. Kırk bir yıl boyunca Mualla’nın nerede olduğunu bilen biri bana günaydın dedi.'],
      [N, 'Kızgın değil, şaşkın. Kendi evinin duvarındaki bir kapıyı ilk kez fark eden adam gibi.'],
      ['kadir', 'Mualla’nın bir adası varmış. Hüsnü’ye yazmış. Ben ona yazmadım. Adresini bilseydim yazar mıydım? Yazardım. Her gün yazardım. Belki bu yüzden Hüsnü bana söylemedi.'],
      [N, 'İskelede “haklıydın” demiştin. Soğuk taşa yanına oturuyorsun. İkiniz de denizin ortasındaki beyaz noktaya bakıyorsunuz.', 'kadire_hak'],
      [N, 'İskelede hesap sormuştun. Sana bakmıyor ama taşta yanında yer bırakıyor. Oturuyorsun.', 'kadire_sitem'],
      [N, 'İskelede Mualla’yı sormuştun. Elindeki kâğıt o cevabın ilk harfi.', 'kadire_soru'],
      [N, 'Aşağıdan eski bir şarkıyı yanlış söyleyen bir sarhoş geçiyor. Kadir Baba dinleyip gülümsüyor.'],
      ['kadir', 'Saniye’ye gidip sorsam söylemez. Kırk bir yıl söylemediyse bu gece de söylemez. Ama bir ada. Bu şehrin etrafında kaç ada var? Dokuz. Hangisi?'],
      [N, 'Kâğıdı sana uzatıyor. Arka yüzünde fark etmediğiniz bir şey: köşede, silik, kurşun kalemle tek kelime: “Kumru.”'],
      [N, 'Kumru. Adaların en küçüğü, en ıssızı. Bir avuç kaya, eski bir köşk, iskelesi olmayan bir kıyı. Vapur uğramaz, yalnızca motorla gidilir.'],
      ['kadir', 'Kumru. Hüsnü’nün sevdiği bir ada. Yazları balığa giderdik. Bir köşk vardı, harap. Biz kapısına hiç çıkmadık. Kırk bir yıl.'],
      [N, 'Kadir Baba dizleri çatırdayarak ayağa kalkıp paltosunu düzeltiyor ve sana bakıyor. Yarın beşinci gün, masaya iki gün kalacak. Adaya kimle gidiyorsun?']],
      ipucu: 'Bir adaya giden yol, kimin kalbinden geçtiğine göre uzar ya da kısalır. Yanına aldığın kişi, o kapı açıldığında ilk kimin yüzünün görüneceğini belirler.',
      choices: [
        { t: '“Leyla’yla gideceğim Baba. Küpeler onda. Mualla Hanım onları tanır.”', to: 'h8r', set: 'adaya_leyla', guven: { leyla: +1 } },
        { t: '“Seninle gideceğim Baba. Kırk bir yıl yeter.”', to: 'h8r', set: 'adaya_kadir', guven: { kadir: +1 } },
        { t: '“Yalnız gideceğim. Kimse bilmesin. Mektup öyle diyor.”', to: 'h8r', set: 'adaya_yalniz', guven: { sahin: +1 } }] },

    h8r: { set: 'sokak', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Kadir Baba başını sallıyor. “Küpeler. Doğru. Mualla’nın kulağında ışık gibi dururlardı. Leyla’yı görünce tanır. Beni görse tanır mıydı, bilmiyorum.”', 'adaya_leyla'],
      ['kadir', 'Leyla bu akşam sana kapı kapattı, değil mi? Yüzünden okunuyor. Sabah o kapı yine açılır. Kapılar sabahları açılır. Akşamları kapanır. Bunu da bil.', 'adaya_leyla'],
      [N, 'Kadir Baba kısa, kırık bir gülüşle: “Kırk bir yıl. Yetmiş bir yaşında bir adam bir kadının kapısını nasıl çalar? Elleri titrerken.”', 'adaya_kadir'],
      ['kadir', 'Gelirim. Belki. Sabah karar veririm. Ama sen yine de Leyla’yı da al. Ben o kapıda düşersem biri beni kaldırsın.', 'adaya_kadir'],
      [N, 'Kadir Baba başını sallıyor: “Kimse bilmesin. Kırk bir yıl öyle oldu, bir gün daha öyle olsun.” Ama gözü bir an konağa kayıyor.', 'adaya_yalniz'],
      [N, 'Kadir Baba arabaya biniyor. Cam iniyor, tek cevizini sana uzatıyor.'],
      ['kadir', 'Bunu da al. İki ceviz bir arada olsun. Yarın o kapıda belki ikisine de ihtiyacın olur. Biri çalmak için. Biri beklemek için.'],
      [N, 'Ceviz avucunda ılık. On iki yıldır bu sesi hep arkadan duydun. Şimdi iki ceviz de senin avucunda.'],
      [N, 'Araba gidiyor. İki ceviz avucunda tık tık ediyor. Yarın sabah ilk iş vestiyere gidip Saniye Hanım’a soracaksın. Soracak mısın?']],
      next: 'h9' },

    // ---------- Vestiyer: bölüm sonu ----------
    h9: { set: 'sokak', mood: 'safak', on: ['nejat'], son: true, lines: [
      [N, 'Sabah dokuzu beş geçiyor. Gazinonun arka kapısındasın, elinde iki çay bardağı. Ne soracağını gece boyunca dizdin.'],
      [N, 'Arka kapının üstündeki vestiyer penceresinde kırk bir yıldır her sabah dokuzda ışık yanar. Dokuzu beş geçiyor. Yanmıyor.'],
      [N, 'Kapı birden açılıyor, bembeyaz bir Nejat çıkıyor. Bir elinde Saniye Hanım’ın anahtar halkası, öbüründe kareli defter.'],
      ['nejat', 'Gelmedi. Kırk bir yıldır ilk kez. Dokuzda gelmedi. Anahtarlarını tezgâha bırakmış. Bütün anahtarlarını. Mahzenin, kasanın, vestiyerin. Hepsini.'],
      ['nejat', 'Dolabın kapağı ardına kadar açık. Kürk yok. Kırk bir yıldır her bahar güneşe asılıp geri konan kürk. Yok.'],
      [N, 'On bir numaradaki mendil yerinde; tespihe dokunulmamış. Saniye Hanım emaneti bırakmış, kürkü almış.', 'tespih_vestiyerde'],
      [N, 'Boynundaki tespih birden ağırlaşıyor. Bu sabah gazinoda emanet duran tek şey sende.', 'tespih_boynunda'],
      [N, 'Nejat defteri uzatıyor. Bugünün sayfasında değil; ilk sayfasında açık.'],
      [N, 'Sararmış, köşeleri kıvrık. Kırk bir yıl önceki ilk sayfa.'],
      [N, 'İlk satırda genç bir kadının dik, özenli yazısı: “11. Mualla Hanım’ın kürkü. Emanet. Sahibi dönene kadar.”'],
      [N, 'Hemen altında, aynı elden ama titrek, mürekkeple, bugünün tarihiyle: “11. Kürk. Sahibine götürüldü.”'],
      [N, 'Sayfaların arasında bir şeker kâğıdı. Kırk bir yılda ilk kez açılmış, dümdüz edilmiş. Mavi dümen, ve arkasında kurşun kalemle iki kelime: “Affet beni.”'],
      [N, 'Kim kimden af istiyor? Mualla’dan mı, Kadir Baba’dan mı, senden mi? Bir ağabeyden mi, bir yeğenden mi?'],
      [N, 'Nejat’ın elindeki anahtarlar şıkırdıyor. Denizin ortasında beyaz vapur yok. Yangından beri ilk kez yok.'],
      [N, 'Kumru Ada’ya ilk motor saat onda. Kürk bir adaya mı gidiyor? Beyaz vapur oraya ondan önce mi varacak?']],
      gelecek: 'Gelecek bölümde: Adaya Giden Motor. Leyla’yla bir motorda, bir harap köşkün kapısında, kırk bir yıldır kayıp sanılan bir şarkıcının bahçesinde. Kürk sahibine kavuşuyor, asıl tapu ortaya çıkıyor ve bir fotoğraf Saniye Hanım’ın kırk bir yıllık sırrını söylüyor.' }
  }
};
