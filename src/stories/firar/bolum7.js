import { N } from '../_ortak.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 7: "Bayramlaşma"
// Kanon: docs/FIRAR_KANON.md
// Mekânlar: ev (bayram sabahı, muhtarlık), bahce (zeytinlik), sokak (köy, kaçan koç), bahce (gece).
// KARAKTERLER: nebahat, husnu, turan, gonul, haluk, baba, anne, efe, baris, nehir.
// Okunan önceki bayraklar: karanlik_kapi / karanlik_canta / karanlik_turan, kayit_al / kayit_yuz / kayit_nehir, muayene_destek,
//   kimlik_al / baba_verdi / kimlik_babada / kimlik_birak, delil_kooperatif, nehir_yakin, vasi_karsi, kavga_gonul, haluk_turan, efe_baba_yaz.
// Bu bölümün bayrakları:
//   el_gonul / el_turan / el_haluk               el öperken kimin eline baktın
//   zarf_ver / zarf_sakla / zarf_gonul           çantadaki banka zarfı (ver ve sakla: delil banka)
//   gonul_dost / gonul_soz / gonul_kizgin        Gönül Hala'yla zeytinlikte
//   pasa_yakala / pasa_cek / pasa_kacir          kaçan kurbanlık koç
//   sifre_sor / sifre_tahmin / sifre_efe         e-Devlet şifresi (tapu ve epikriz)
//   tapu_bak / nabiz_bak                         e-Devlet'te neye baktın (tapu: delil tapu, nabiz: delil epikriz)

export const cast = {};

export const bolum7 = {
  start: 'g0',
  nodes: {
    g0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 7 · Bayramlaşma', on: ['nebahat', 'husnu'], lines: [
      [N, 'Bayram sabahı. Saat yedi. Caminin hoparlöründen bayram tekbiri yayılıyor bütün köye. Horozlar tekbirle yarışıyor. Kazanan belli değil.'],
      [N, 'Erkekler bayram namazından dönüyor. Baban, Hüsnü, Barış, Haluk Bey, Efe ve Turan Amca. Efe namaza ilk defa gitmiş. Kapüşonunu çıkarmayı unutmuş, imam bir şey dememiş, bayram.'],
      [N, 'Babaannenin evinde sofra. Börek, peynir, zeytin, bal, kaymak, bir de babaannenin bayram çöreği. Çöreğin tarifi kimseye verilmemiş. Elli yıldır sırdır.'],
      [N, 'Ama babaannen çörek yapmamış bu sabah. Gece boyunca uyumamış. Çantası yok. Mektubu yok. Lokum kutusu yok. Bir de açılmamış bir zarf. Yetmiş dokuz yıllık bir hayatın küçük bir çantaya sığan kısmı.'],
      [N, 'Yine de bayramlaşma yapılacak. Babaannen bunda ısrarlı. “Çantam gitti diye bayram gitmez” diyor. Sedirin başına oturuyor, elleri dizinde. Herkes sıraya giriyor.'],
      [N, 'Hüsnü Kaptan’ın gece söylediği cümle kulağında: “El öperken herkesin elini görürsün. Ellere bak.”'],
      [N, 'İlk baban öpüyor. Eli titriyor ama temiz. Sonra annen, eli hamur kokuyor. Sonra Efe, eli telefon tutmaktan nasırlı. Barış, eli ütülü gibi düzgün. Haluk Bey, bir an tereddüt ediyor, sonra eğilip öpüyor. Eli soğuk, nemli. Terliyor.'],
      [N, 'Turan Amca öpüyor. Gür sesle “Bayramın mübarek anneciğim” diyor. Eli sıcak, kalın, bir yüzük var parmağında. Ve hafif bir zeytinyağı kokusu. Dün akşam masaya devrilen Turanoil şişesi mi?'],
      [N, 'Gönül Hala en son öpüyor. Eğilirken elini çabucak geri çekiyor ama sen görüyorsun. Sağ elinin işaret parmağında taze bir çizik. İnce, kırmızı. Babaannenin çantasının tokası yıllardır bozuk ve keskin. Babaannen hep şikâyet eder: “Bu toka eli keser.”'],
      [N, 'Üç el. Bir zeytinyağı kokusu, bir soğuk ter, bir çizik. Hangisinin peşine düşeceksin?']],
      ipucu: 'Her elin bir hikâyesi var. Hangisini önce soracağın, çantaya ne kadar çabuk ulaşacağını ve kimi kaybedeceğini belirler.',
      choices: [
        { t: 'Gönül Hala’yı takip et. O çizik tesadüf değil.', to: 'g1', set: 'el_gonul' },
        { t: 'Turan Amca’yla konuş. Zeytinyağı kokusu bir şey anlatıyor.', to: 'g1t', set: 'el_turan' },
        { t: 'Haluk Bey’i kenara çek. Bir adam boşuna terlemez.', to: 'g1h', set: 'el_haluk', guven: { baris: +1 } }] },

    g1t: { set: 'ev', mood: 'safak', on: ['turan'], lines: [
      [N, 'Turan Amca bahçede, Paşa’nın yanında. Koçun kurdelesini düzeltiyor. Bıçakçı birazdan gelecek. Paşa bunu bilmiyor. Ot yiyor.'],
      ['turan', 'Yeğenim! Bayramın mübarek. Gel bak, Paşa ne kadar güzel. Bu yıl en büyüğü bizimki.'],
      [N, 'Ona çantayı soruyorsun. Dolaysız. Turan Amca kaşlarını kaldırıyor, sonra gülüyor. Elini koçun sırtında gezdiriyor.'],
      ['turan', 'Çanta mı? Ben mi aldım? Yeğenim, ben dün mum arıyordum. Sonra elimi zeytinyağına bastım, masa batmıştı. Bak hâlâ kokuyor.'],
      [N, 'Elini burnuna uzatıyor. Gerçekten zeytinyağı kokuyor. Masadaki devrilmiş şişe. Bu bir alibi mi, yoksa sadece bir koku mu?'],
      ['turan', 'Ama sana bir şey söyleyeyim. Karanlıkta Gönül yanımdaydı. Bana bir şey sordu, “abi, annemin çantası nerede” dedi. Ben de “sandalyenin arkasında” dedim. Neden sordu bilmiyorum. Gönül’e sor istersen.'],
      [N, 'Turan Amca kız kardeşini satıyor. Gülümseyerek. Hiç düşünmeden. Ve sen bunu, onun gözünün içine bakarken görüyorsun. Kardeşini bu kadar kolay satan biri, başka neyi satar?'],
      [N, 'Paşa başını kaldırıp sana bakıyor. Sanki o da biliyor. Sonra ot yemeye devam ediyor.']],
      next: 'g1' },

    g1h: { set: 'ev', mood: 'safak', on: ['haluk'], lines: [
      [N, 'Haluk Bey avlunun köşesinde, ceviz ağacının altında. Elinde bir sigara, yakmamış. Bırakmış, on beş yıl önce. Ama elinde tutuyor.'],
      [N, 'Çantayı soruyorsun. Haluk Bey irkiliyor. Sonra başını iki yana sallıyor, yorgun.'],
      ['haluk', 'Ben almadım. Ama biliyorum kim aldı. Ya da kimin aldırdığını.'],
      ['haluk', 'Dün akşam kahvehanede Turan Bey bana bir teklif yaptı. Babamın evini satmama yardım edecek. Alıcı bulacak. Ben de karşılığında... bir mahkemede tanıklık edecekmişim. “Nebahat Hanım babanızı kandırdı, akli dengesi yerinde değil” diye.'],
      [N, 'Haluk Bey sigarayı parmaklarının arasında yuvarlıyor. Utanıyor. Elli yedi yaşında bir sigorta müdürü, bayram sabahı, bir ceviz ağacının altında utanıyor.'],
      ['haluk', 'Kabul etmedim. Ama reddetmedim de. “Düşüneyim” dedim. Karanlıkta Turan Bey’in Gönül Hanım’a bir şey fısıldadığını duydum. “Çanta” dedi. Gerisini duymadım.'],
      ['haluk', 'Barış’a söyleme. Ya da söyle. Bilmiyorum. Babasının bir mahkemede yalan söylemeyi düşündüğünü bilmesin. Ama düşündüm işte.'],
      [N, 'Haluk Bey sigarayı kırıyor, ikiye. Yere atıyor. “Gönül Hanım” diyor. “Zeytinliğe doğru gitti. Sabah erkenden. Bir poşetle.”']],
      next: 'g1' },

    g1: { set: 'bahce', on: ['gonul'], lines: [
      [N, 'Babaannenin zeytinliği. Köyün hemen dışında, bir yamaçta. Yüz kırk ağaç. Bazıları dedenin dedesinden kalma, gövdeleri burgu burgu. Toprak kırmızı, ağustos güneşinde çatlamış.'],
      [N, 'Gönül Hala bir ağacın dibinde oturuyor. Yanında bir market poşeti. Poşetin içinden kocaman siyah bir çanta görünüyor. Babaannenin çantası.'],
      [N, 'Seni görünce irkiliyor. Sonra omuzları düşüyor. Kaçmıyor. Saklamaya da çalışmıyor. Ağlamış, belli. Rimeli yanaklarına akmış. Kızıl saçları dağınık.'],
      ['gonul', 'Buldun mu beni? İyi. Biri bulsun istiyordum zaten. Sen olacağını biliyordum.'],
      ['gonul', 'Turan abim karanlıkta kulağıma fısıldadı. “Annemin çantasını al. İçinde bankadan bir zarf var. Onu bana getir. Annemi korumak için. Yoksa annem telaşlanır, kalbi duramaz.” Ben de aldım. Ellerimi kestim tokasında.'],
      ['gonul', 'Ama abime vermedim. Sabaha kadar düşündüm. Sonra açtım zarfı. Annemin zarfını. Annem açmamıştı, ben açtım.'],
      [N, 'Gönül Hala çantadan bir zarf çıkarıyor. Banka logolu, açılmış. İçinden bir kâğıt. Resmi, mühürlü, satır satır. Gönül Hala kâğıdı sana uzatıyor, elleri titriyor.'],
      [N, 'İhtarname. Kozluca, ada iki yüz on iki, parsel on dört. Malik: Nebahat Hanım. Üzerinde ipotek. Borçlu: Turanoil Zeytinyağları Limited Şirketi. Gecikmiş taksitler. Otuz gün içinde ödenmezse icra yoluyla satış.'],
      ['gonul', 'Annemin zeytinliği. Babamdan kalan zeytinlik. Turan abim ipotek ettirmiş. Annemin haberi yok. Annem okuma gözlüğünü bulamadığı için açmamış bile.'],
      ['gonul', 'Ve ben... ben annemi vasiye vermek istiyordum. Abim de bana yardım edecekti. Şimdi anlıyorum neden yardım edecekti.'],
      [N, 'Gönül Hala zarfı elinde tutuyor. Sonra sana uzatıyor. Sonra geri çekiyor. Sonra yine uzatıyor. Ne yapacağını bilmiyor. Sana bakıyor. Bu ailede ilk defa birine “sen karar ver” diyor.']],
      ipucu: 'Bu zarf bir silah. Kimin elinde olacağı, Turan Amca’yla son yüzleşmede kimin konuşacağını belirler.',
      choices: [
        { t: '“Babaanneme götürelim. Şimdi. Kendi zarfını kendisi okusun.”', to: 'g1b', set: 'zarf_ver', delil: 'banka', guven: { nebahat: +1 } },
        { t: '“Çantayı geri verelim, zarf bende kalsın. Turan Amca’yla doğru anda yüzleşmek için.”', to: 'g1b', set: 'zarf_sakla', delil: 'banka' },
        { t: '“Sen bul bunu hala. Sen götür. Karar senin.”', to: 'g1b', set: 'zarf_gonul' }] },

    g1b: { set: 'bahce', on: ['gonul'], lines: [
      [N, 'Gönül Hala başını sallıyor. Zarfı çantaya koyuyor, çantayı göğsüne bastırıyor. Ayağa kalkıyor. Toprak elbisesine bulaşmış. Silkelemiyor.', 'zarf_ver'],
      ['gonul', 'Annem kızacak. Bana çok kızacak. Ama kızsın. Yeter ki bilsin.', 'zarf_ver'],
      [N, 'Zarfı alıyorsun. Ceketinin iç cebine koyuyorsun. Gönül Hala çantayı sana uzatıyor. İçinde lokum kutusu, mektup, gözlük kılıfı, bir tespih, bir naftalin, nikâh evrakları.', 'zarf_sakla'],
      ['gonul', 'Akıllıca. Abim bilmesin zarfın bulunduğunu. Bilirse başka bir şey yapar. O hep başka bir şey yapar.', 'zarf_sakla'],
      [N, 'Gönül Hala zarfa bakıyor. Uzun uzun. Sonra derin bir nefes alıyor. “Ben götürürüm” diyor. “Ben aldım, ben götürürüm. Sen de yanımda ol. Ama konuşmayı ben yapacağım.”', 'zarf_gonul'],
      [N, 'İlk defa Gönül Hala’nın sesi yüksek değil. Kararlı. Bir kadın, bir yıl boyunca annesine kırgınlığını taşımış, şimdi bir zarfla o kırgınlığı ödemeye gidiyor.', 'zarf_gonul'],
      [N, 'Gönül Hala yere çöküyor tekrar, bir ağacın gövdesine yaslanıyor. Bakışları zeytinliğin üstünde, gümüş yaprakların üstünde.'],
      ['gonul', 'Biliyor musun, boşandığımda annem bir şey demedi. Ben kızdım ona. “Gel bende kal” demedi diye. Ama şimdi düşünüyorum. Belki demedi çünkü ben istemedim. Ben hep istemediğimi söyledim. Annem de inandı.'],
      ['gonul', 'Ben kötü bir kızım. Abimin oyuncağı oldum. Annemi vasiye verecektim. Çantasını çaldım.']],
      ipucu: 'Gönül Hala kendi kendini yargılıyor. Ona ne söyleyeceğin, son günde onun kimin yanında duracağını belirler.',
      choices: [
        { t: 'Yanına otur. “Kötü bir kız olsan zarfı açmazdın hala. Turan’a verirdin.”', to: 'g2', set: 'gonul_dost', guven: { baba: +1 } },
        { t: '“Bunu babaanneme sen söyleyeceksin. Her şeyi. Söz ver.”', to: 'g2', set: 'gonul_soz' },
        { t: '“Evet hala. Yaptığın kötüydü.” Doğruyu söyle.', to: 'g2', set: 'gonul_kizgin', guven: { nebahat: +1 } }] },

    g2: { set: 'bahce', on: ['gonul'], lines: [
      [N, 'Gönül Hala sana bakıyor. Yüzündeki rimel izleri bir harita gibi. Sonra gülüyor, ağlarken. Seni kucaklıyor, sıkı sıkı, kızıl saçları yüzüne giriyor.', 'gonul_dost'],
      ['gonul', 'Sen bu ailenin en akıllısısın. Efe’den sonra. Efe bana çekmiş, sen babaannene.', 'gonul_dost'],
      [N, 'Gönül Hala başını sallıyor. Elini uzatıyor, serçe parmağını kaldırıyor. Çocukken yaptığınız gibi. Serçe parmak sözü. Sözü tutuyorsunuz.', 'gonul_soz'],
      ['gonul', 'Söz. Her şeyi söyleyeceğim. Abimin fısıltısını da. Kendi aptallığımı da. Yeter ki annem beni bir daha kızı saysın.', 'gonul_soz'],
      [N, 'Gönül Hala irkiliyor. Bir an kızacak gibi oluyor, sonra omuzları çöküyor. “Biliyorum” diyor. “Biliyorum.” Ağlamayı bırakıyor. Bir taş gibi oturuyor ağacın dibinde.', 'gonul_kizgin'],
      ['gonul', 'Bunu bana kimse söylemedi bugüne kadar. Herkes “Gönül böyledir” dedi, geçti. Sen söyledin. Belki iyi oldu.', 'gonul_kizgin'],
      [N, 'Zeytinlikten köye dönerken uzaktan bir gürültü geliyor. Bağırışlar, köpek havlamaları, bir de bir melemek. Uzun, öfkeli, panik içinde bir meleme.'],
      [N, 'Köye giren yolun başında bir koç koşuyor. Boynunda kırmızı kurdele. Paşa. Turan Amca’nın kurbanlığı. Arkasında üç adam, bir bıçakçı, bir köpek ve canlı yayında koşan Efe.']],
      next: 'g3' },

    g3: { set: 'sokak', on: ['efe', 'husnu', 'turan'], lines: [
      [N, 'Paşa köyün içinde koşuyor. Kahvehanenin önünden geçerken okey masasını deviriyor. Taşlar yere saçılıyor. Amcalar bağırıyor. Paşa umursamıyor.'],
      [N, 'Paşa çeşmenin başında duruyor, su içiyor. Kovalayanlar yaklaşınca tekrar fırlıyor. Muhtarlığın önünden geçiyor. Nehir pencereden bakıyor, gözleri kocaman.'],
      ['efe', 'Millet! Koç kaçtı! Kurbanlık koç kaçtı! Bu bayramın ikinci firarisi! Hashtag Paşa Firarda! Paşa’yı destekleyenler kalp atsın!'],
      [N, 'Yayında yüz bin kişi. Kalp yağmuru. Paşa artık internetin kahramanı. Türkiye gündeminde Babaanne Firarda’nın hemen altında, ikinci sırada: Paşa Firarda.'],
      [N, 'Turan Amca arkadan koşuyor, nefes nefese, kırmızı suratlı. “Tutun şunu!” diye bağırıyor. Kimse tutmuyor. Köylüler gülüyor. Bir kadın “Koç da kaçar, nikâh da kıyılır” diye bağırıyor. Köy gülmekten kırılıyor.'],
      [N, 'Hüsnü Kaptan kahvehanenin önünde durmuş, kasketini sallıyor. “Kaç Paşa, kaç!” diye bağırıyor. Turan Amca dönüp ona bakıyor, gözlerinde nefret. Hüsnü gülümsüyor.'],
      [N, 'Paşa bir köşeyi dönüyor ve tam önünde duruyor. Seninle göz göze geliyor. Kocaman, kıvrık boynuzlar, yorgun gözler, kırmızı kurdele. Sen dar sokağın ortasında, Paşa karşında. Kaçacak yeri yok. Ya da var. Arkandaki bahçe kapısı açık.']],
      ipucu: 'Bir koçun kaderi senin elinde. Bu köy, bu bayramı Paşa yüzünden de hatırlayacak.',
      choices: [
        { t: 'Paşa’yı boynuzlarından yakala. Turan Amca’ya teslim et.', to: 'g3b', set: 'pasa_yakala' },
        { t: 'Kenara çekil, telefonunu çıkar. Bu an kaydedilmeli.', to: 'g3b', set: 'pasa_cek', guven: { efe: +1 } },
        { t: 'Bahçe kapısını aç, Paşa’ya yol ver. Kaç Paşa.', to: 'g3b', set: 'pasa_kacir', guven: { nebahat: +1, efe: +1 } }] },

    g3b: { set: 'sokak', on: ['turan', 'efe', 'nehir'], lines: [
      [N, 'Boynuzlara atılıyorsun. Paşa kafa sallıyor, sen sallanıyorsun, ikiniz toz toprak içinde bir dans ediyorsunuz. Sonunda Paşa yoruluyor. Turan Amca yetişiyor, nefes nefese, kurdeleden tutuyor.', 'pasa_yakala'],
      ['turan', 'Aferin yeğenim! Aferin! Sen benim adamımsın!', 'pasa_yakala'],
      [N, 'Ama Efe’nin yayınında yorumlar kötüleşiyor: “Paşa’yı yakaladı, kalpsiz”, “kuzene unfollow”, “Paşa için adalet”. Efe sana bakıyor, omuz silkiyor. “İnternet” diyor. “Merhamet bekleme.”', 'pasa_yakala'],
      [N, 'Kenara çekilip çekiyorsun. Paşa yanından geçerken kafasını çeviriyor, kameraya bakıyor. Mükemmel bir kare. Sonra yoluna devam ediyor. Turan Amca yanından geçerken sana “Tutsana!” diye bağırıyor.', 'pasa_cek'],
      [N, 'Çektiğin kare Efe’nin yayınında paylaşılıyor. Bir saat içinde yüz bin beğeni. “Paşa’nın kameraya bakışı” diye bir şey dolaşmaya başlıyor. İnsanlar Paşa’nın yüzünü kendi fotoğraflarına koyuyor.', 'pasa_cek'],
      [N, 'Bahçe kapısını açıyorsun. Paşa bir an duraksıyor, sana bakıyor, anlamış gibi. Sonra bahçeye dalıyor, bahçenin öbür kapısından çıkıp zeytinliğe doğru koşuyor. Kayboluyor.', 'pasa_kacir'],
      [N, 'Turan Amca yetiştiğinde sadece açık bir kapı görüyor. Sana bakıyor. Bir şey diyecek. Demiyor. Ama yüzü mosmor. Efe yayında bağırıyor: “Kuzenim Paşa’yı kurtardı! Gerçek kahraman!” Yorumlar alkış yağmuru.', 'pasa_kacir'],
      [N, 'Nehir muhtarlıktan çıkıyor. Seni görüyor. Yanına geliyor, sesini alçaltıyor. Turan Amca uzaktayken.'],
      ['nehir', 'Şifreyi buldun mu? E-Devlet şifresi. Tapuya bakmamız lazım. Bayramda tapu kapalı ama sistem açık. Bir de başka bir şey aklıma geldi. E-Nabız. Hastane kayıtları da orada.'],
      ['nehir', 'Nebahat Hanım katarakt ameliyatı olmuştu, hatırlıyor musun? Hangi gün? Eğer o vekâletname o gün imzalandıysa... Gözü bantlı bir kadın neyi imzaladığını bilemez.'],
      [N, 'Nehir’in gözlerinde bir parıltı. Ziraat mühendisi, muhtar, şimdi de dedektif. Ama şifre lazım. Babaannenin şifresi.']],
      next: 'g4' },

    g4: { set: 'ev', on: ['nehir', 'efe'], lines: [
      [N, 'Muhtarlık. Nehir bilgisayarın başında. E-Devlet ekranı açık. T.C. Kimlik Numarası kutusu dolu, babaannenin numarası, Nehir nikâh evraklarından biliyor. Şifre kutusu boş.'],
      [N, 'Babaannen evde. Gönül Hala’yla. Kapı kapalı. İçeriden sesler geliyor, bazen yüksek, bazen ağlama. Şimdi gidip şifre sormak doğru mu? Şifreyi istemek, neden istediğini söylemek demek.', 'zarf_ver'],
      [N, 'Babaannen evde, Hüsnü’yle. Çantası geri gelmiş, mektubu yerinde. Ama zarfın sende olduğunu bilmiyor. Şimdi gidip şifre sormak, zarfı anlatmak demek.', 'zarf_sakla'],
      [N, 'Babaannen evde. Gönül Hala zarfı götürmeye hazırlanıyor, henüz gitmedi. Şimdi gidip şifre sormak, her şeyi Gönül Hala’dan önce söylemek demek.', 'zarf_gonul'],
      [N, 'Facebook şifresi “Nebahat1945”. Babaannen şifre değiştirmeyi sevmez. Her yerde aynısını kullanır, muhtemelen. Ama e-Devlet üç yanlış denemede kilitlenir. Bir hakkın var, belki iki.'],
      [N, 'Efe kapıdan başını uzatıyor. Telefonu elinde. “Abi, ben şifre bulurum. İnternette her şeyin bir yolu var. Bir video izledim...”'],
      ['nehir', 'Hayır Efe. Bir muhtarlıkta yasa dışı bir şey yapılmaz. Hele bayramda.'],
      [N, 'Üç yol var. Babaanneye gidip sormak. Kendi bildiğin şifreyi denemek. Ya da Efe’nin “yolunu” dinlemek. Nehir sana bakıyor. Seçim senin.']],
      ipucu: 'Bir şifre, bir kapı. Kapıyı nasıl açtığın, içeride bulduğun şeyin ne kadar temiz olacağını belirler.',
      choices: [
        { t: 'Babaanneye git. Dürüstçe sor. Neden istediğini söyle.', to: 'g4b', set: 'sifre_sor', guven: { nebahat: +1, nehir: +1 } },
        { t: '“Nebahat1945” yaz. Tek deneme.', to: 'g4b', set: 'sifre_tahmin' },
        { t: '“Efe, bir bakalım şu videoya.”', to: 'g4b', set: 'sifre_efe', guven: { nehir: -2, efe: +1 } }] },

    g4b: { set: 'ev', on: ['nehir', 'nebahat'], lines: [
      [N, 'Babaannenin evine gidiyorsun. Kapıyı çalıyorsun. Babaannen açıyor. Gözleri kırmızı, Gönül Hala’yla konuşmuş ya da konuşacak. Sana bakıyor.', 'sifre_sor'],
      [N, 'Anlatıyorsun. E-Devlet. Tapu. Hastane kaydı. Vekâletname. Babaannen dinliyor, hiç sözünü kesmeden. Sonra eline bir kâğıt alıp bir şey yazıyor, katlıyor, avucuna koyuyor.', 'sifre_sor'],
      ['nebahat', 'Facebook’takiyle aynı değil. E-Devlet’i Hüsnü’yle ilk konuştuğum gün değiştirdim. Senin yaşında bir kız, akıllı bir kız olmak istedim.', 'sifre_sor'],
      [N, 'Kâğıdı açıyorsun. “Halat1965”. Babaannen sana göz kırpıyor. Kapıyı kapatıyor.', 'sifre_sor'],
      [N, '“Nebahat1945” yazıyorsun. Enter. Ekran düşünüyor. Kırmızı bir yazı: “Hatalı şifre. Kalan deneme hakkı: 2.”', 'sifre_tahmin'],
      [N, 'Nehir derin bir nefes alıyor. Bir dakika düşünüyorsun. Babaannen şifresini değiştirdiyse, neye değiştirir? Elli dokuz yıl bekleyen bir kadın. Bir halat. Bir yaz.', 'sifre_tahmin'],
      [N, '“Halat1965” yazıyorsun. Enter. Ekran düşünüyor. Sonra açılıyor. Nehir elini masaya vuruyor. “Aferin” diyor. “Bunu nasıl bildin?”', 'sifre_tahmin'],
      [N, 'Efe telefonunda bir video açıyor. Kapüşonlu bir adam, karanlık bir oda, “e-Devlet şifresi nasıl sıfırlanır”. Nehir bilgisayarı kapatıyor. Ayağa kalkıyor.', 'sifre_efe'],
      ['nehir', 'Hayır. Bunu yapmayacağız. Turan Bey her şeyi yasa dışı yapıyor diye biz de mi yapacağız? Kimliği saklıyor diye biz de mi saklayacağız?', 'sifre_efe'],
      [N, 'Nehir muhtarlığın kapısını açıyor. Seni göstermiyor ama dışarı çıkmanı istediği belli. Efe kıpkırmızı. Dışarıda babaannen geçiyor, Hüsnü’nün koluna girmiş. Nehir ona sesleniyor. Kısa bir konuşma. Babaannen bir kâğıda bir şey yazıp veriyor.', 'sifre_efe'],
      [N, 'Nehir geri geliyor. Kâğıdı açıyor: “Halat1965”. Sana bakıyor, soğuk. “Böyle yapılır” diyor. “Sorulur.”', 'sifre_efe'],
      [N, 'Ekranda babaannenin e-Devlet sayfası. Menüler, başlıklar, bir sürü link. Tapu bilgileri. Sağlık kayıtları. Nehir sana bakıyor. Bayramda tapu müdürlüğünün sistemi ağır çalışıyor, hastane sistemi de. İkisine birden bakarsanız oturum düşebilir.'],
      ['nehir', 'Hangisine önce bakalım? Tapu mu, hastane mi? Bayram yoğunluğunda sistem bir kere açılıyor, sonra kilitleniyor genelde.']],
      ipucu: 'Bir kayıt ipoteği gösterir, öteki imzanın nasıl atıldığını. İkisi de lazım ama şimdilik biri sende olacak.',
      choices: [
        { t: 'Tapu. Zeytinliğin üstünde ne var, görelim.', to: 'g5', set: 'tapu_bak', delil: 'tapu', guven: { nehir: +1 } },
        { t: 'E-Nabız. Ameliyat günü hangi gündü, onu bulalım.', to: 'g5', set: 'nabiz_bak', delil: 'epikriz', guven: { nehir: +1 } }] },

    g5: { set: 'ev', on: ['nehir'], lines: [
      [N, 'Tapu bilgileri. Kozluca, ada iki yüz on iki, parsel on dört. Malik: Nebahat Hanım. Şerhler bölümünde bir satır: “İpotek. Alacaklı: Banka. Borçlu: Turanoil Zeytinyağları Ltd. Şti. Tesis tarihi: 2022.”', 'tapu_bak'],
      [N, 'Nehir ekranın fotoğrafını çekiyor. Sonra çıktı alıyor, muhtarlığın yazıcısından. Yazıcı inliyor, bir sayfa çıkarıyor. Nehir mühürlüyor. “Muhtarlık tasdikli” diyor. “Bayramda başka mühür bulamayız.”', 'tapu_bak'],
      [N, 'Ekranda bir satır daha: “İpoteğin tesisinde malik adına vekil: Turan.” Vekil. Turan Amca babaannenin vekili olarak ipoteği imzalamış. Vekâletname nerede, ne zaman? Ekranda yazmıyor.', 'tapu_bak'],
      [N, 'E-Nabız. Hastane ziyaretleri, ilaçlar, tahliller. Nehir ekranı aşağı kaydırıyor. 2021. Mart. On dört Mart. Balıkesir Devlet Hastanesi, göz kliniği. “Katarakt cerrahisi, bilateral. Taburcu: aynı gün, 18.00. Hastanın iki gözü kapalı, refakatçi eşliğinde.”', 'nabiz_bak'],
      [N, 'On dört Mart. Hüsnü’nün mektubundaki tarih. Hüsnü’nün her yıl iskeleye indiği gün. Babaannenin gözlerinin kapalı olduğu gün. Bir tesadüf mü, yoksa kader mi?', 'nabiz_bak'],
      ['nehir', 'Refakatçi kim? Burada yazmıyor. Ama ben tahmin ederim. Bir de Edremit noterinde bir vekâletname varsa, tarihi bu günse...', 'nabiz_bak'],
      [N, 'Tam o sırada oturum düşüyor. Ekranda “Oturum süreniz doldu” yazısı. Nehir tekrar girmeyi deniyor. Sistem yanıt vermiyor. Bayram yoğunluğu.'],
      [N, 'Nehir arkasına yaslanıyor. Sana bakıyor. Bir şey bulduk, diyor gözleri. Ama yetmez. Yarısı elimizde.'],
      ['nehir', 'Bir şey daha. Noter. Vekâletnamenin aslı Edremit’teki noterde. Bayramda kapalı ama bir nöbetçi noter var. Yarın sabah. Gidip bakabiliriz.'],
      [N, 'Nehir bir an duraklıyor. Sonra kendi kendine gülüyor.'],
      ['nehir', 'Nebahat Hanım haklıymış. “Torunum gelince her şey çözülür” demişti. Ben inanmamıştım. Şehirliler köyde bir şey çözemez sanıyordum.', 'nehir_yakin'],
      ['nehir', 'İyi iş çıkardınız. Muhtarlık adına teşekkür ederim.', 'nehir_resmi'],
      [N, 'Muhtarlığın penceresinden Turan Amca’nın evi görünüyor. Turan Amca bahçede, telefonla konuşuyor. Paşa’sız. Bıçakçı eli boş dönmüş. Ya da Paşa yakalanmış, bağlanmış, bekliyor. Sen ne yaptıysan.']],
      next: 'g6' },

    g6: { set: 'bahce', mood: 'gece', on: ['nebahat', 'turan', 'gonul', 'husnu'], son: true, lines: [
      [N, 'Bayramın ilk akşamı. Babaannenin avlusunda yine sofra. Ama bu sefer kimse yemek yemiyor. Herkes bekliyor.'],
      [N, 'Gönül Hala babaannenin yanında oturuyor. Elini tutuyor. Babaannen elini çekmiyor. Gönül Hala konuştu, belli. Ne kadarını söyledi, bilmiyorsun. Ama babaannen onu kızı sayıyor. Elinden anlaşılıyor.', 'gonul_dost'],
      [N, 'Gönül Hala babaannenin yanında oturuyor. Elini tutuyor. Serçe parmağı sözünü tutmuş, belli. Her şeyi söylemiş. Babaannen bir kere ağlamış, bir kere kızmış, sonra Gönül’ü kucaklamış.', 'gonul_soz'],
      [N, 'Gönül Hala masanın ucunda, babaannenin uzağında. Konuşmuş, ama babaannen henüz affetmemiş. Ya da Gönül Hala kendini affetmemiş. İkisi de bekliyor.', 'gonul_kizgin'],
      [N, 'Turan Amca geliyor. Takım elbiseyle. Yanında biri. Kırklarında, gözlüklü, elinde bir çanta. Doktor Sinan. Köyün sağlık ocağının doktoru, Turan Amca’nın okey arkadaşı.'],
      ['turan', 'Anneciğim, Sinan geldi. Yarın sabah dokuzda sağlık ocağında seni bekleyecek. Bir kontrol, yarım saat. Sonra nikâha yetişirsin. Değil mi Sinan?'],
      [N, 'Doktor Sinan başını sallıyor, gözlerini kaçırarak. Babaannen ona bakıyor. Uzun uzun. Sonra gülümsüyor.'],
      ['nebahat', 'Sinan. Kulağın iyileşti mi? Hani köpek ısırmıştı da ben dikmiştim. Sen yedi yaşındaydın. Ağlamıştın.'],
      [N, 'Doktor Sinan’ın kulakları kızarıyor. Bir şey söyleyemiyor. Turan Amca gülüyor, kahkahası yine sahte.'],
      [N, 'Sonra babaannen başka bir şey yapıyor. Çantasını açıyor ya da Gönül Hala’nın uzattığı zarfı alıyor. Banka zarfı. Gözlüğünü takıyor. Okumaya başlıyor. Yüksek sesle değil. Ama herkes görüyor yüzünü.', 'zarf_ver'],
      [N, 'Sonra babaannen başka bir şey yapıyor. Gönül Hala’nın uzattığı zarfı alıyor. Banka zarfı. Gözlüğünü takıyor. Okumaya başlıyor. Yüksek sesle değil. Ama herkes görüyor yüzünü.', 'zarf_gonul'],
      [N, 'Babaannenin yüzü değişiyor. Kırışıklıkları sertleşiyor. Gözlüğünü çıkarıyor. Turan Amca’ya bakıyor. Turan Amca’nın gülüşü yüzünde donup kalıyor.', '!zarf_sakla'],
      ['nebahat', 'Turan. Oğlum. Bu ne?', '!zarf_sakla'],
      [N, 'Zarf ceketinin iç cebinde. Göğsünün üstünde. Turan Amca’nın gözleri bir an seninkilerle buluşuyor. Bir şey biliyor mu? Bilmiyor. Ama bir şey seziyor.', 'zarf_sakla'],
      [N, 'Doktor Sinan’ın telefonu çalıyor. Açıyor, dinliyor, kapatıyor. Turan Amca’ya dönüyor. “Nikâh memuru aradı” diyor. “Edremit’ten Fikret Bey. Yarın on birde gelecek. Ama önce benim raporumu görmek istiyor. Biri ona şikâyette bulunmuş. Gelinin akli dengesi hakkında.”'],
      [N, 'Masada bir sessizlik. Herkes birbirine bakıyor. Biri nikâh memuruna şikâyette bulunmuş. Kim?'],
      [N, 'Ve babaannen sakin sakin çayını karıştırıyor. Kaşık bardağa çarpıyor. Bir. İki. Üç.'],
      ['nebahat', 'Peki. Yarın sabah dokuzda sağlık ocağına gideceğim. Sinan bana saat çizdirecek galiba. Yaşlılara saat çizdiriyorlarmış. Ben kırk yıl elbise çizdim. Bir saat mi çizemeyeceğim?'],
      [N, 'Yarın bayramın ikinci günü. Saat dokuzda bir muayene. Saat onda nöbetçi bir noter. Saat on birde bir nikâh. Ve aranızda bir yerde, elinde kimin kimliği, kimin zarfı, kimin vekâletnamesi olduğu belli olmayan bir aile.']],
      gelecek: 'Babaannen sağlık ocağında saat çiziyor, sen Edremit’te nöbetçi noterin kapısındasın ve Turan Amca sana kimsenin reddedemeyeceği bir teklif yapıyor.' }
  }
};
