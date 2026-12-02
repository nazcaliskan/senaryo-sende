import { N } from '../_ortak.js';

// Hesab-ı Kehribar · Bölüm 6: "İşaretli Kart"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: vestiyer, gece yarısını geçe (Saniye kürkün içinde; telefonu sorarsın) -> salon, sabah (Kadir Baba davete gitmeni
//   istemez; "Cemil'in oğlu babasının masasını kuruyor") -> iskele, akşam (Leyla gelir; motorla vapura) -> Beyaz Körfez'in
//   salonu (Ferit kırk bir yıl önceki oyunu babasının tarafından anlatır; yirmi yıl önce kartı Şahin'e gösterdiğini söyler)
//   -> yemek (Ferit'in sorusu) -> Ferit Leyla'yı güverteye çağırır; sen kamaraya mı, güverteye mi, kaptana mı? ->
//   alt kat, ambar kapağı: Rüstem -> güverte: Ferit Leyla'nın küpesini tanır ("Mualla'nın küpesi") -> pruva: Ferit'in teklifi
//   (maça kızını masada göster) -> iskele, gece.
// Bölüm sonu (son: true): vapur yanaşınca yanmış ambarın iskelesinde iki reis yan yana, yalnız bekliyor. Yirmi yıldır ilk kez.
//   "Yirmi yıl önceki geceyi ikimiz anlatacağız. Ama önce sen bize anlat: o vapurda ne gördün?"
//
// Mekânlar: gazino, iskele, vapur, vapur_guverte. YENİ MEKÂN YOK. YENİ KARAKTER YOK (ferit 4. bölümden).
//   Yeni kanon: Leyla'nın küpeleri Mualla Hanım'ındır; Mualla kehribar gecesi onları Hüsnü Reis'e bırakmış, Hüsnü gelinine
//   (Leyla'nın annesine) vermiş. Cevdet küpeyi bu yüzden kapmıştı. Ferit, babasının sakladığı bir fotoğraftan tanır.
// Önceki bölümlerden okunan bayraklar: seker_alindi, kurk_soruldu, sahine_kafa / sahine_soz / sahine_teslim, dans /
//   sarki_soyledi / kapiyi_izledi, ferit_kiskanc / ferite_soru / ferit_polise, ferit_kayik / ferit_ret / ferit_leyla,
//   halite_sigorta, senet_alindi, nejat_casus, bilet_cepte, pusula_kadir, kadire_ferit, leyla_ferit, kupe_takti,
//   tespih_boynunda, rustem_seker, rustem_teslim, tahsin_dost.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   telefon_soruldu / kurk_astin / saniye_birak    gece Saniye'ye ne yaptın
//   kadirin_gozu / kadire_ragmen / gizli_davet     Kadir Baba'nın yasağı
//   leyla_ovgu / leyla_uyari / leyla_saka          iskelede Leyla
//   ferit_dinledi / sigortayi_soyledi / muallaya_kadeh   sofrada
//   kadir_secti / ayakkabi_dedi / ferite_soru2     "Kadir Bey sizi neden seçti?"
//   kamara / guverte_pesinden / kaptanla           Ferit Leyla'yı güverteye çağırınca (kamara: sigorta_policesi)
//   rustem_kacirdi / rustem_birakti / rustem_bilgi alt katta Rüstem
//   ferite_dur / leylayi_aldi / sessiz_izle        güvertede küpe
//   karti_sakladi / karti_verdi / ferit_blof       Ferit'in teklifi (ferit_blof aynı zamanda blofcu)
// Ölçerler: kadir, sahin, leyla.

export const cast = {};

export const bolum6 = {
  start: 'g1',
  nodes: {
    // ---------- Vestiyer, gece ----------
    g1: { set: 'gazino', bolum: 'Bölüm 6 · İşaretli Kart', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Bu akşam bir vapurda yemek yiyeceksin ve masadaki herkes sana gülümseyecek. Biri de tatlı gelmeden önce sana kırk bir yıllık bir kâğıdın fiyatını söyleyecek; servis dahil.'],
      [N, 'Ama önce, gece yarısını geçe, karanlık bir vestiyerde beyaz bir kürkün içindeki yaşlı bir kadın sana bakıyor.'],
      [N, 'Saniye Hanım ahizeyi yerine koymuş, elleri kürkün yakasında; davetiye senin elinde. Aranızda tezgâh var, kırk bir yıldır insanları birbirinden ayıran o dar tahta.'],
      ['saniye', 'Uyumadın mı evladım? Ben de uyuyamadım. Yaşlılar uyumaz. Gençler uyuyamaz. Arada bir yerde insan uyur herhâlde. Ben o yeri kaçırdım.'],
      [N, 'Sesi de kelimeleri de sabahki gibi. Ama gözleri ıslak ve gözlüğü yok; bu yüzden sana bakarken biraz yanına bakıyor.'],
      [N, 'Cebindeki şeker kâğıdının ucu parmağına batıyor; mavi dümen. Karşındaki kadının hiç kullanmadığı, hiç atmadığı şeker.', 'seker_alindi'],
      [N, 'Sabah sana ağabeyinden, kürkü omzuna alıp yere atan adamdan söz etmişti. Şimdi o kürk onun omzunda; kendi ağabeyinin attığı kürk.', 'kurk_soruldu'],
      [N, 'Tezgâhın üstünde, telefonun yanında kareli bir defter açık duruyor. Bu sayfada yalnızca tarih ve altına çizilmiş tek bir çizgi var; kırk bir yıllık defterin ilk boş sayfası.'],
      [N, 'Kürkün astarı bir yerinden kabarık ve Saniye Hanım’ın sol eli yine orada. Kırk bir yıldır bir askıyı karıştırmamış bir kadın, bu gece bir kürkün içinde bir şey saklıyor.'],
      [N, 'On bir numaranın askısı artık boş değil; ya tespih orada, mendilin içinde, ya da yalnızca kırk bir yıllık etiket. Saniye Hanım’ın gözü bir an askıya gidip geri geliyor.'],
      [N, 'Telefonun ahizesi hâlâ ılık olmalı, öbür uçtaki sabırlı ses hâlâ kulağında: “O çocuğu bırak.” Hangi çocuk?'],
      ['saniye', 'Bir şey soracaksan sor. Ama bil ki bazı soruların cevabı bir askıdan ağırdır. Ben kırk bir yıl askı taşıdım. Cevap taşımadım.']],
      ipucu: 'Yaşlı bir kadının gece yarısı sakladığı şey ya bir soruyla, ya bir yardımla, ya da yalnız bırakılarak açılır. Hangisini seçtiğin, bu kürkün sana ne zaman konuşacağını belirler.',
      choices: [
        { t: '“Kiminle konuşuyordunuz Saniye Hanım? Hangi çocuğu bıraksın?”', to: 'g1r', set: 'telefon_soruldu', guven: { sahin: +1 } },
        { t: 'Tezgâhın arkasına geç, kürkü omuzlarından al, on bir numaraya as', to: 'g1r', set: 'kurk_astin', guven: { leyla: +1 } },
        { t: 'Davetiyeyi cebine koy, “İyi geceler” de, merdivene yürü', to: 'g1r', set: 'saniye_birak', guven: { kadir: +1 } }] },

    g1r: { set: 'gazino', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Saniye Hanım bir an susuyor, sonra kırık ve yorgun bir gülümsemeyle gülümsüyor. “Ölülerle evladım” diyor, “bu yaşta herkes ölülerle konuşur. Bazı ölüler telefonu açar.”', 'telefon_soruldu'],
      ['saniye', 'Hangi çocuk diye sordun. Hepsi çocuk. Rüstem çocuk. Sen çocuksun. O da çocuk; kırk yaşında bir çocuk. Babasının oyuncağını hâlâ geri istiyor.', 'telefon_soruldu'],
      [N, 'Tezgâhın arkasına geçiyorsun ve Saniye Hanım geri çekilmiyor. Kürkü omuzlarından alıyorsun; bir kürkten çok daha ağır, astarının içinde kalın, katlı, bolca kâğıdın hışırtısı var.', 'kurk_astin'],
      [N, 'Kürkü on bir numaraya asıyorsun ve Saniye Hanım’ın eli askıya uzanıp kürkün yakasını düzeltiyor. “Teşekkür ederim” diyor, “kırk bir yıldır onu bu askıya benden başka kimse asmadı.”', 'kurk_astin'],
      ['saniye', 'Astarda ne olduğunu sorma. Sorarsan söylemem. Sormazsan belki bir gün söylerim.', 'kurk_astin'],
      [N, 'Merdivene yürüyorsun ve arkanda hiçbir şey kıpırdamıyor. Üçüncü basamakta dönüp bakıyorsun; Saniye Hanım kürkün içinde, tezgâhın arkasında, karanlıkta hâlâ telefona bakıyor.', 'saniye_birak'],
      [N, 'Sabah dokuzda vestiyerin kapısı açılacak ve Saniye Hanım her zamanki gibi gelecek. Ama sen ona artık her zamanki gibi bakamayacaksın; bunu ikiniz de biliyorsunuz.', 'saniye_birak'],
      [N, 'Odana çıkıyorsun, davetiye başucunda, mumdaki dümen ay ışığında mavi. Uyuyorsun; ya da uyuduğunu sanıyorsun.']],
      next: 'g2' },

    // ---------- Salon, sabah: Kadir Baba ----------
    g2: { set: 'gazino', on: ['kadir'], lines: [
      [N, 'Sabah Kadir Baba erken geliyor; Hilmi kapıyı açarken o çoktan içeride, ortadaki masanın başında. Önünde iki fincan kahve var ve biri senin.'],
      [N, 'Pusula Rüstem’in yaşadığını söylemişti ve Kadir Baba dün gece okumuştu. Bu sabah yüzünde uykusuzluk değil, bir şeyi beklemeye karar vermiş bir adamın sabrı var.', 'pusula_kadir'],
      [N, 'Kadir Baba’nın kahvesi soğumuş, hiç içmemiş; gözleri masanın üstündeki davetiyede. Onu sen koymadın; Nejat koymuş olmalı, ya da Saniye.'],
      ['kadir', 'Okudum. Beyaz Körfez. Kehribar gecesi. Babasının tarafından. Babasının tarafı mı varmış o gecenin? Bir tarafı vardı. Bizim tarafımız. Bir de kaybedenin.'],
      ['kadir', 'Cemil’in oğlu babasının masasını kuruyor {evlat}. Kırk bir yıl sonra. O masada sana kâğıt dağıtacak. Dağıtılan kâğıdı alırsan, oyunun içindesin.'],
      [N, 'Kadir Baba’ya dün gece Cemil adını sen sormuştun. Bu sabah o adı kendi ağzıyla söylüyor; yirmi yıldır ağzına almadığı ad, iki günde iki kere.', 'kadire_ferit'],
      [N, 'Kadir Baba kahve fincanını parmaklarının arasında çeviriyor. Fincanın dibinde kurumuş telve bir harita gibi duruyor; yollar, adalar ve ortada büyük bir leke.'],
      ['kadir', 'Babası o masadan kalkarken bana baktı. Kırk bir yıl önce. Bir kâğıda değil, bana. Dedi ki: Bir gün oğlum bu masayı kuracak, sen de karşısında oturacaksın. Gülmüştüm. Otuz yaşındaydım, her şeye gülerdim.'],
      ['kadir', 'Gitme. Bunu bir kere söylüyorum. Ben hayatımda sana bir şeyi bir kere söyledim. İskelede: okuma biliyor musun dedim. Şimdi ikincisi: gitme.'],
      [N, 'Kadir Baba bunu söylerken elini masanın üstüne, senin elinin yanına koyuyor ama dokunmuyor. Aranızda bir parmak boşluk var; Leyla’yla pencerede bıraktığın o boşluk gibi.'],
      [N, 'Nejat mutfakta bir tabak kırıyor ve ses salonda yankılanıyor. İkiniz de başınızı çevirmiyorsunuz; bu evde tabaklar da sinirli.'],
      [N, 'Davetiye masanın ortasında, Kadir Baba bekliyor. Ne diyeceksin?']],
      ipucu: 'Bir babanın yasağı ya ikna edilir ya çiğnenir ya da çiğnenirken saklanır. Hangisini seçtiğin, bu gecenin sonunda Kadir Baba’nın sana nasıl bakacağını belirler.',
      choices: [
        { t: '“Gideceğim Baba. Ama senin gözün olarak. Döndüğümde gördüğüm her şeyi anlatacağım.”', to: 'g2r', set: 'kadirin_gozu', guven: { kadir: +1 } },
        { t: '“Gideceğim. Bu benim masam Baba. Bu sefer suçlanan benim.”', to: 'g2r', set: 'kadire_ragmen', guven: { kadir: -1, leyla: +1 } },
        { t: 'Davetiyeyi yırt, Kadir Baba’nın önüne bırak; parçalarından birini cebine geri al', to: 'g2r', set: 'gizli_davet', guven: { sahin: +1 } }] },

    g2r: { set: 'gazino', on: ['kadir'], lines: [
      [N, 'Kadir Baba uzun uzun sana bakıp elini çekiyor. “Gözüm” diyor, “benim gözüm o masaya oturacak. İyi. Gözlerimi kapatmayacağım o zaman.”', 'kadirin_gozu'],
      ['kadir', 'Hilmi seni iskelede bekleyecek. Saat on ikide dönmezsen, Hilmi vapura biner. Hilmi yüzme bilmez. Bunu da bil.', 'kadirin_gozu'],
      [N, 'Kadir Baba bir şey demeden kahvesini kaldırıp içiyor; soğuk kahveyi, tek yudumda. Fincanı tabağına ses çıkarmadan bırakıyor ve bu sessizlik bir bağırıştan daha uzun sürüyor.', 'kadire_ragmen'],
      ['kadir', 'Senin masan. Peki. On iki yıl benim masamda durdun. Bir gece de kendi masana otur. Ama düşersen, seni ben kaldırmam. Kalkmayı ben öğrettim.', 'kadire_ragmen'],
      [N, 'Davetiyeyi yırtıyorsun ve Kadir Baba’nın gözleri parçaların üstünde. Saatin ve tarihin yazdığı parçayı avucunda tutup cebine geri koyduğunu görmüyor; ya da görüyor ve görmemiş gibi yapıyor.', 'gizli_davet'],
      ['kadir', 'Akıllı çocuk. Ben de senin yaşında böyle yırtardım. Bir parçasını saklayarak.', 'gizli_davet'],
      [N, 'Kadir Baba ayağa kalkıp kapıda cebinden cüzdanını çıkarıyor ve açıyor. İçinde bir boşluk var, bir kâğıdın kırk bir yıl durduğu bir boşluk; maça kızı artık sende.'],
      ['kadir', 'O kâğıdı kimseye verme. Kimseye. O kâğıt bir kadının hayatına mal oldu. Ya da bir kadının hayatını kurtardı. Hangisi, onu bir gün öğrenirsin.'],
      [N, 'Kapı kapanıyor ve gün ağır ağır geçiyor; Leyla’dan haber yok. Öğleden sonra bir çocuk bir pusula getiriyor, Leyla’nın yazısıyla yalnızca iki kelime: “Akşam. İskele.”']],
      next: 'g2b' },

    // ---------- Salon, öğleden sonra: hazırlık ----------
    g2b: { set: 'gazino', on: ['nejat', 'tahsin'], lines: [
      [N, 'Öğleden sonra salon bir bekleme odasına dönmüş. Nejat masaları siliyor, silinmiş masaları yeniden siliyor; Tahsin ortadaki masada envanter defterinin başında, iki gündür bu salonda saymadığı şey kalmadı.'],
      [N, 'Tahsin’le dün üst katta çay içmiştin. Bugün seni görünce başını defterinden kaldırıp kalemini bırakıyor; kırk yılda belki ilk kez, saymayı bir insan için bırakıyor.', 'tahsin_dost'],
      [N, 'Nejat dün akşam borcunu konuşmak için, terleyerek, Ferit’in yazıhanesine gitmişti. Şimdi bez elinde yanına sokuluyor ve fısıldıyor.', 'nejat_casus'],
      ['nejat', 'Gittim. Terledim. Dedin ya, terle diye. Terledim. Bir kâtibi var, kel bir adam. Ferit Bey’in masasında bir takvim gördüm. Barış sabahının üstüne kırmızı kalemle bir çarpı atılmış. Bir de bir saat: beş otuz beş.', 'nejat_casus'],
      [N, 'Nejat bunu anlatırken terliyor, ama gözleri parlıyor. Kırk yıldır ilk kez bir işin kenarında değil, içinde.', 'nejat_casus'],
      [N, 'Tahsin defterini kapatıp gözlüğünü burnunun ucuna indiriyor ve sana bakıyor.'],
      ['tahsin', 'Vapura gidiyormuşsun. Bütün salon biliyor; Nejat kapıda söyledi, Cevdet de duydu. Bir şey söyleyeyim. Ferit’in kamarasında bir dosya var. Ben imzaladığım her kâğıdın nerede durduğunu bilirim. Benim imzamın durmadığı tek kâğıt da orada.'],
      ['tahsin', 'Sigorta. Ben o kâğıda imza atmadım. Ferit atmamı istedi, atmadım. Kâtipler bir yerde durur. Benim durduğum yer orasıydı. Geç kalmış bir durak, biliyorum.'],
      [N, 'Kapı açılıyor ve Hilmi elinde bir mendille giriyor; mendilin içinde ağır, küçük bir şey var. Masaya bırakıyor, mendilin ucu açılıyor: Rüstem’in iskelede çektiği siyah, küçük tabanca.'],
      ['nejat', 'Baba yolladı. Dedi ki, vapura gidiyorsa yanında olsun. Kullanmasın. Yanında olsun.'],
      [N, 'Sahnenin kenarında Cevdet kafesinin telinde ileri geri yürüyor. Seni görünce durup başını yana yatırıyor ve gagasını telin arasından uzatıyor; bir şey istiyor.'],
      [N, 'Nejat’ın tezgâhında bir kâse leblebi, masada bir tabanca, kapıda bekleyen Hilmi. Bu akşam bir vapura ne götüreceksin?']],
      ipucu: 'Bir sofraya ne taşıdığın, o sofrada kim olduğunu söyler. Bir silah bir kapıyı kapatır, bir avuç leblebi başka bir kapıyı açar. Boş eller ise herkesi biraz huzursuz eder.',
      choices: [
        { t: 'Tabancayı mendile geri sar, Hilmi’ye uzat: “Masaya silahla oturulmaz. Babam öğretti.”', to: 'g2c', set: 'silahsiz', guven: { sahin: +1 } },
        { t: 'Kâseden bir avuç leblebi al, Cevdet’e ver, gerisini cebine doldur', to: 'g2c', set: 'cevdet_dost', guven: { leyla: +1 }, toast: 'Cevdet seni gözüne kestirdi.' },
        { t: 'Tabancayı al, ceketinin altında belinin arkasına sok', to: 'g2c', set: 'silahli', guven: { kadir: +1 } }] },

    g2c: { set: 'gazino', on: ['nejat', 'tahsin'], lines: [
      [N, 'Hilmi tabancayı alıp bir an bekliyor, sonra başını sallıyor. “Baba da öyle der” diyor, “ama yine de yolladı. Baba hep iki şeyi birden yapar.”', 'silahsiz'],
      [N, 'Tahsin bunu izliyor ve bir şey demiyor. Ama defterine kısa, tek bir satır yazıp sayfayı çeviriyor.', 'silahsiz'],
      [N, 'Leblebiyi avucunda uzatıyorsun; Cevdet önce bakıyor, sonra gagasıyla tek tek alıp kırıyor ve kabuklarını yere tükürüyor. Sonra başını eğip bir saniyeliğine alnını telin arasından avucuna dayıyor.', 'cevdet_dost'],
      ['nejat', 'Kırk yıldır kimseye yapmadı bunu. Bir tek halama. Halam sahneye çıkmadan önce alnını ona dayardı. Uğur diye.', 'cevdet_dost'],
      [N, 'Ceplerin leblebiyle dolu; bir vapura, bir akşam yemeğine, kırk bir yıllık bir hesaba leblebiyle gidiyorsun. Tahsin bunu görüp ilk kez sesli gülüyor.', 'cevdet_dost'],
      [N, 'Tabancayı belinin arkasına sokuyorsun; soğuk, ağır, ceketin altında bir yumru. Nejat gözlerini kaçırıyor, Tahsin de gözlüğünü çıkarıp siliyor; bu gece ilk kez.', 'silahli'],
      ['tahsin', 'Rüstem de iskelede böyle taşıyordu. Bir şeyi taşımak, onu kullanmanın yarısıdır derdi babam. Öbür yarısı da kolaydır.', 'silahli'],
      [N, 'Saat yediye yaklaşıyor ve salonun penceresinden denize bakıyorsun. Beyaz Körfez’in bütün ışıkları yanmış; bir düğün gemisi gibi, bir pusula gibi, seni çağırıyor.']],
      next: 'g3' },

    // ---------- İskele: Leyla ----------
    g3: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Yokuştan inerken her pencerenin perdesi bir parmak aralanıyor. Bütün semt biliyor: Kadir Baba’nın sağ kolu bu akşam karşı tarafın kızıyla bir yabancının vapuruna gidiyor; yarın herkes bunu başka anlatacak ve hepsi de yanlış olacak.'],
      [N, 'Akşam sekize on var ve semtin asıl iskelesindesin. Yanmış ambar yüz adım ötede, karanlığın içinde daha da karanlık bir leke; kül kokusu hâlâ havada.'],
      [N, 'Beyaz Körfez denizin ortasında demirli, bütün ışıkları yanık. Pencerelerinden eski bir şarkı, bir ud, bir keman taşıyor ve bir motor iskeleye doğru geliyor.'],
      [N, 'Hilmi iskelenin başında, eski arabanın içinde; motoru kapatmış ama farları açık. Kadir Baba’nın gözünün gözü.', 'kadirin_gozu'],
      [N, 'Bir topuk sesi ve Leyla geliyor; lacivert bir elbise, üstünde siyah palto, saçları toplu. Kulaklarındaki iki küpe iskele lambasında aynı anda parlıyor.'],
      [N, 'Dün gece boş sahnede elini tutmuştun. Bugün Leyla sana bakarken bir an ayağına, bastığın ayağına bakıyor ve gülümsemesini saklamıyor.', 'dans'],
      [N, 'Dün gece Mualla Hanım’ın şarkısını yanlış sözlerle söylemiştin. Leyla yaklaşırken o yanlış sözlerden birini mırıldanıyor, yalnızca sana duyurmak için.', 'sarki_soyledi'],
      [N, 'Dün gece şarkının ortasında kapıya dönmüştün. Leyla bugün sana bakmadan önce senin arkana, karanlığa bakıyor; senden öğrenmiş.', 'kapiyi_izledi'],
      [N, 'Leyla’nın arkasında, on adım geride Şahin Reis’in adamlarından biri yürüyor. Babası kalsın demişti, ama kapıda bir adamla; adam burada da kapıda.', 'sahine_kafa'],
      [N, 'Leyla dün babasıyla gitmişti, bugün ise yalnız gelmiş. Babası biliyor mu, bilmiyor mu? Sormuyorsun, Leyla da söylemiyor.', 'sahine_teslim'],
      ['leyla', 'Babam izin verdi. Şaşırdın mı? Ben de şaşırdım. Dedi ki, git, o adamın ne istediğini gör. Sonra bana anlat. Babam ilk kez beni gözü olarak yolluyor.', 'sahine_soz'],
      ['leyla', 'Ferit’le yemek. Floransa’da da böyle başlamıştı. Bir davetiye, bir vapur, bir motor. Bu sefer yanımda biri var. Fark bu.'],
      [N, 'Leyla paltosunun yakasını kaldırıyor ve rüzgâr saçlarından bir tutamı çözüyor. Motor yanaşıyor; motorcu genç bir çocuk, şapkasının üstünde mavi bir dümen.'],
      [N, 'Leyla motora binerken tutunmak için elini sana uzatıyor; ya da başka bir şey için. Eli havada; ne diyeceksin?']],
      ipucu: 'Bir yemeğe kiminle girdiğin kadar, nasıl girdiğin de önemli. Leyla’ya şimdi söylediğin şey, o sofrada ona nasıl bakacağını ve onun sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Elini tut: “Güzelsin. Ferit de görecek. Ben önce gördüm.”', to: 'g3r', set: 'leyla_ovgu', guven: { leyla: +1 } },
        { t: 'Elini tut ama bırakma: “O adamın gözünün içine bakma. Ne söylerse söylesin.”', to: 'g3r', set: 'leyla_uyari', guven: { sahin: +1 } },
        { t: '“Yüzme biliyor musun? Hilmi bilmiyor. Biri bilsin.”', to: 'g3r', set: 'leyla_saka', guven: { leyla: +1, kadir: -1 } }] },

    g3r: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Leyla bir an durup başını eğiyor; gülmemek için mi, kızarmamak için mi, belli değil. “Ben önce gördüm” diyor alçak sesle, “bunu sonra soracağım sana.”', 'leyla_ovgu'],
      [N, 'Leyla’nın gözleri ciddileşiyor. “Bakmam” diyor, “Floransa’da çok baktım. Bir bardağın çatlağını görmek için bakarsın; bu adamın çatlağı gözünde değil, ellerinde.”', 'leyla_uyari'],
      [N, 'Leyla kahkahayı bastıramıyor, motorcu çocuk da gülüyor. “Biliyorum” diyor Leyla, “Avrupa’da bir göl vardı. Ama seni kurtarmam; sen boğulurken ben ayakkabılarımı tutacağım.”', 'leyla_saka'],
      [N, 'İskelenin başındaki çay ocağında ihtiyar ocakçı bardakları yıkarken size, sonra vapura bakıp başını iki yana sallıyor. Bu semtte o vapura binen herkese aynı şeyi yapıyor olmalı.'],
      [N, 'Motora biniyorsunuz ve Leyla yanına oturuyor. Motor denize açılırken dalgalar küçük, siyah ve parlak; Leyla’nın omzu omzuna değiyor ve öyle kalıyor.'],
      [N, 'Motorcu çocuk dümene yaslanmış ıslık çalıyor. Dümenin tahtasına çakıyla bir harf kazınmış, Y; Leyla parmağıyla gösteriyor, sen başını sallıyorsun. Gişecinin dediği çarkçı Yusuf’un oğlu mu bu, Yusuf’un kendisi mi, bilmiyorsun.'],
      [N, 'Leyla’nın nefesi soğukta beyaz ve konuşmuyor. Ama elini paltosunun cebinden çıkarıp ikinizin arasındaki tahtaya, senin elinin yanına koyuyor; bu sefer aradaki parmak boşluğunu o kapatıyor.'],
      [N, 'Yanmış ambar arkada kalıyor, iskelenin lambaları küçülüyor. Önünüzde beyaz vapur büyüyor; bir düğün pastası gibi ışıklı, bir tabut gibi sessiz.']],
      next: 'g4' },

    // ---------- Beyaz Körfez: salon ----------
    g4: { set: 'vapur', on: ['ferit', 'leyla'], lines: [
      [N, 'Vapurun salonu maun duvarlar, pirinç lambalar ve kadife koltuklarla dolu; her vidası parlatılmış eski zamanların vapuru. Ortada üç kişilik bir sofra kurulu.'],
      [N, 'Masanın üstünde beyaz örtü, iki sürahi su, bir hokka mürekkep ve boş, lacivert kadife bir mendil var. Barış masasının tıpkısı; Ferit’in fotokopi makinesi galiba hafızası.'],
      [N, 'Ferit kapıda karşılıyor, bu gece beyaz değil lacivert takım giymiş. Leyla’nın elini öpmüyor, yalnızca sıkıyor; senin elini de sıkıyor ve eli yine temiz, yine sıcak.'],
      [N, 'İskelede Ferit’in elini sıkmamıştın, bu gece sıkıyorsun. Ferit bunu fark ediyor ve gülümsemesi bir milim genişliyor.', 'ferit_kiskanc'],
      [N, 'İskelede Ferit’in elini sıkıp bırakmamıştın. Ferit bu gece elini erken çekiyor; bir kere ısırılan el, ikinci kere temkinli uzanır.', 'ferite_soru'],
      [N, 'Ferit’in adını Komiser’e sen yazdırmıştın ve Ferit bunu unutmamış. Sana sandalyeyi gösterirken gülümseyerek “Komiserimiz nasıl?” diye soruyor.', 'ferit_polise'],
      ['ferit', 'Barış masası. Beğendiniz mi? Bir gece de bende kurulsun istedim. Bir fark var: bu masada tespih yok. Bu masada kimse yalan söylemez diye bir şahidim yok. O yüzden belki herkes doğruyu söyler.'],
      [N, 'Masanın başında boş bir sandalye daha var, önüne bir tabak ve bir kadeh konmuş. Ferit kimseyi beklemiyor gibi ama sandalyeyi kaldırtmıyor da; Leyla sorunca “Babam için” diyor, “her akşam.”'],
      [N, 'Garson rakı getiriyor. Ferit Leyla’ya su koyduruyor, Leyla ise tek kelime etmeden kadehini uzatıp rakı koyduruyor; Ferit gülüyor, “Babası gibi değil” diyor.'],
      ['ferit', 'Babamın adı Cemil. Kara Cemil derlerdi. Bu iskelenin, bu ambarın, bu gazinonun bütün gecelerinin sahibiydi. Bir gece bir kâğıt oyununda hepsini kaybetti.'],
      ['ferit', 'Bir şeyi kaybetmek ayıp değil. Ama hileyle kaybetmek... Babam bunu hiç anlatmadı. Ben öğrendim. Yirmi yıl önce. Babamın sandığında bir maça kızı vardı; köşesi çentikli. Altında bir not: “Bu kâğıt bende değildi. Onda olacağını biliyordu.”'],
      [N, 'Ferit kadehini kaldırıp ışığa tutuyor; rakı bulanık. Leyla sana bakıyor, sen ise Kadir Baba’nın cüzdanındaki boşluğu düşünüyorsun.'],
      ['ferit', 'Babamın anlattığı tek şey şu: o gece üst katta, yeşil çuhanın başında, üç adam ve bir deste. Babam kendi destesini getirmişti. Kendi masası, kendi destesi, kendi gazinosu. Kaybedemezdi.'],
      ['ferit', 'Hüsnü Reis tespihini ortaya koydu. Genç bir hamal, adı Kadir, elini koydu. Babam güldü. Bir hamalın eli ne eder dedi. Sonra son el. Maça kızı kimdeyse o kazanacak. Babam kâğıtları kendi dağıttı. Maça kızı babamda değildi. Kadir’deydi.'],
      [N, 'Ferit bunu anlatırken parmakları masanın kenarında havada, olmayan bir desteyi hızlı ve ustaca karıyor. Babasından öğrendiği tek şey belki de bu.'],
      ['ferit', 'Yirmi yıl önce o kâğıdı Şahin Bey’e gösterdim. Babası hileyle kazanmış, ortağı Kadir. Şahin Bey o gece içti. Hayatında bir kere. Masa devrildi. Ben de gittim. Yirmi yıl bekledim.'],
      [N, 'Leyla’nın kadehi elinde donuyor. Babasının içtiği tek gece, babasının hiç anlatmadığı gece; şimdi bir yabancının ağzından, bir vapur sofrasında anlatılıyor.'],
      [N, 'Dün Leyla’ya Ferit’i her şeyiyle sormuştun. Leyla şimdi her şeyin bir kısmını burada, kadehin dibinde öğreniyor ve sana bakmıyor.', 'leyla_ferit'],
      [N, 'Boş sandalyenin önündeki kadehe kimse rakı koymamış, su konmuş. Ferit’in babası da masada su mu içerdi, yoksa bu kadeh Şahin Reis’e bir gönderme mi, bilmiyorsun; Leyla da bilmiyor ama kadehe bakıyor.'],
      [N, 'Ferit kadehini masaya koyup sana dönüyor ve bekliyor. Nasıl karşılık vereceksin?']],
      ipucu: 'Bir ev sahibine karşı üç şey yapılabilir: onu konuşturmak, onu sıkıştırmak ya da onun kurduğu sofraya kendi kadehini kaldırmak. Hangisi, bu gecenin kimin hikâyesi olacağını belirler.',
      choices: [
        { t: 'Bir şey deme; çatalını al, yemeğe başla, dinle', to: 'g4r', set: 'ferit_dinledi', guven: { kadir: +1 } },
        { t: '“Taşa sigorta yapmanız da babanızdan mı kaldı Ferit Bey?”', to: 'g4r', set: 'sigortayi_soyledi', guven: { sahin: +1 } },
        { t: 'Kadehini kaldır: “Mualla Hanım’a. O masada kaybetmeyen tek kişiye.”', to: 'g4r', set: 'muallaya_kadeh', guven: { leyla: +1 } }] },

    g4r: { set: 'vapur', on: ['ferit', 'leyla'], lines: [
      [N, 'Çatalını alıyorsun; taze, ızgara, limonlu bir balık. Ferit seni izliyor; yemek yiyen bir adamın sustuğu her saniye, onun konuşması için bir saniye daha.', 'ferit_dinledi'],
      ['ferit', 'Dinlemeyi bilen adam az. Kadir Bey seni bunun için seçmiş olmalı. Babam da dinlemeyi bilmezdi. Hep konuşurdu. O gece de konuştu.', 'ferit_dinledi'],
      [N, 'Ferit’in gülümsemesi yerinde kalıyor, ama elindeki peçeteyi hızlı ve düzgün katlamaya başlıyor. Bir kayık, sonra bir kayık daha.', 'sigortayi_soyledi'],
      ['ferit', 'Sigorta bir tedbirdir. Babam tedbirsizdi; her şeyini bir masada kaybetti. Ben tedbirliyim. Bir ambar yanabilir. Bir gazino yanabilir. Bir insan bile.', 'sigortayi_soyledi'],
      [N, 'Leyla kadehini masaya ses çıkarmadan bırakıyor. Ferit’in son kelimesi masanın üstünde asılı kalıyor.', 'sigortayi_soyledi'],
      [N, 'Kadehini kaldırıyorsun ve Leyla da hemen, düşünmeden kaldırıyor. Ferit bir an tereddüt ediyor, sonra o da kaldırıyor; üç kadeh, bir kadın.', 'muallaya_kadeh'],
      ['ferit', 'Mualla Hanım’a. Evet. Babam onu çok severdi. Kimse inanmaz ama severdi. Kaybettiği her şeyden çok onu kaybetti.', 'muallaya_kadeh'],
      [N, 'Ferit kadehini dibine kadar içiyor ve bir anlığına, yalnızca bir anlığına, yüzünde gülümseme kalmıyor. Sonra gülümseme yerine geri dönüyor.', 'muallaya_kadeh'],
      [N, 'Garson Leyla’nın tabağına balığın en iyi yerini koyuyor; Ferit önceden söylemiş olmalı. Leyla tabağına bakıp balığın yarısını hiçbir şey demeden senin tabağına aktarıyor ve Ferit görüyor.'],
      [N, 'Tabaklar değişiyor ve Ferit bir süre vapurlarından, kaptanlarından, Boğaz’ın akıntılarından, eski iskelelerden söz ediyor. Sesi tatlı ve ritmik, bir ninni gibi; insanı uyutup cebini boşaltan cinsten.'],
      [N, 'Sonra birden durup sana dönüyor ve gözleri bu sefer gülmüyor.'],
      ['ferit', 'Size bir şey sorayım. Kadir Bey sizi neden seçti? İskelede yüz çocuk ayakkabı boyardı. Neden siz?']],
      ipucu: 'Bu soruya verdiğin cevap, Ferit’e senin nereden kırılacağını gösterir. Ya ona kapıyı gösterirsin ya bir hikâye anlatırsın ya da soruyu ona geri verirsin.',
      choices: [
        { t: '“Okuma biliyordum. Ondan başka hiçbir şeyim yoktu. Kadir Baba bunu gördü.”', to: 'g4b', set: 'kadir_secti', guven: { kadir: +1 } },
        { t: '“Ayakkabılarını hep ters bağlardı. Ben düzelttim. Bir tek ben fark ettim.”', to: 'g4b', set: 'ayakkabi_dedi', guven: { leyla: +1 } },
        { t: '“Sizi kim seçti Ferit Bey? Babanız mı, babanızın kaybettiği masa mı?”', to: 'g4b', set: 'ferite_soru2', guven: { sahin: +1 } }] },

    g4b: { set: 'vapur', on: ['ferit', 'leyla'], lines: [
      [N, 'Ferit başını sallıyor. “Okuma” diyor, “babam okuma bilmezdi; sözleşmeleri ona başkası okurdu. Belki bu yüzden kaybetti. Bir kâğıdın köşesini kimse okumadı.”', 'kadir_secti'],
      [N, 'Leyla bu gece ilk kez içten gülüyor ve Ferit şaşırıyor. “Ters bağlardı” diyor Leyla, “yirmi yıldır bütün semt ondan korkar, ama Kadir Baba ayakkabısını ters bağlarmış.”', 'ayakkabi_dedi'],
      ['ferit', 'Küçük şeyler. Büyük adamları küçük şeyler ele verir. Bir bağcık. Bir tırnak.', 'ayakkabi_dedi'],
      [N, 'Ferit bir süre sana, sonra kadehine bakıyor. “Masa” diyor, “babamın kaybettiği masa. Evet, beni o seçti. Ben dört yaşındaydım; babam o gece eve kürksüz bir kadının hayaliyle döndü ve sabaha kadar ağladı.”', 'ferite_soru2'],
      ['ferit', 'Bir çocuk babasının ağladığı geceyi unutmaz. Sizin babanız ağlamadı mı hiç? Sizin bir babanız var mıydı?', 'ferite_soru2'],
      [N, 'Garsonlar tabakları topluyor. Leyla yarısı dolu kadehini bir kenara itiyor ve Ferit önce kadehe, sonra Leyla’ya bakıyor; belki Floransa’da da böyle yarım bırakırdı, Ferit ise yarım bırakılan her şeyi hatırlayan bir adam.'],
      [N, 'Pencereden kıyı görünüyor; yokuşun başında Yakamoz’un yarım yanan tabelası. Buradan bakınca gazino küçük, oyuncak gibi duruyor ve Ferit’in gözü de oraya gidiyor, bir şeyi ölçer gibi.'],
      [N, 'Tatlı olarak kadayıf geliyor. Ferit kalkıp Leyla’nın sandalyesinin arkasına geçiyor, eğilip kulağına bir şey söylüyor; duyamıyorsun.'],
      ['ferit', 'Leyla, güverteyi görmek ister misin? Bu vapurun pruvası Boğaz’ın en güzel yeri. Floransa’da sana anlatmıştım, hatırlıyor musun?'],
      [N, 'Leyla önce sana, sonra Ferit’e bakıp kalkıyor. “Beş dakika” diyor sana bakarak; Ferit onun paltosunu alıp omzuna koyuyor, senin bir gün önce yaptığın gibi.'],
      [N, 'Leyla kapıdan çıkmadan önce bir an duruyor ve dönmüyor. Ama elini kapının pervazına koyup parmaklarıyla iki kere vuruyor, tık, tık; bir işaret mi, bir alışkanlık mı? Rüstem de şalter kutusuna böyle vururdu.'],
      [N, 'Kapı kapanıyor ve salonda yalnızsın. Garson tabakları topluyor, kaptan köşede bir bardak çayla ayakta duruyor; salonun dibinde aralık bir kapıdan merdiven aşağı, kamaralara iniyor. Ne yapacaksın?']],
      ipucu: 'Beş dakika. Bir kapıdan girersen başka ikisini kaçırırsın. Hangisini seçtiğin, bu vapurdan elinde ne ile, yüreğinde ne ile ineceğini belirler.',
      choices: [
        { t: 'Merdivenden aşağı in; Ferit’in kamarasını bul', to: 'g5', set: 'kamara', delil: 'sigorta_policesi', guven: { kadir: +1 } },
        { t: 'Güverteye çık; Leyla’nın peşinden', to: 'g5', set: 'guverte_pesinden', guven: { leyla: +1 } },
        { t: 'Kaptanın yanına git: “Barış sabahı kaç gibi demir aldınız Kaptan?”', to: 'g5', set: 'kaptanla', guven: { sahin: +1 } }] },

    // ---------- Alt kat ----------
    g5: { set: 'vapur', mood: 'gergin', on: [], lines: [
      [N, 'Merdiven dar, basamaklar pirinç kaplı. Aşağıda iki yanında kamara kapıları olan bir koridor var ve en sondaki kapının üstündeki pirinç levhada ARMATÖR yazıyor.', 'kamara'],
      [N, 'Kapı kilitli değil; Ferit kilitlemeyi ya hiç düşünmemiş ya da kimsenin buraya inmeyeceğinden emin. İçeride maun bir masa, bir yatak ve duvarda eski bir harita var.', 'kamara'],
      [N, 'Masanın üstündeki dosyada mavi bir dümen ve MAVİ KÖRFEZ yazısı. İçinde sözleşmenin bir sureti, tapu kâğıtları ve en üstte mavi mühürlü, kalın bir belge duruyor: bir sigorta poliçesi.', 'kamara'],
      [N, 'Sigortalı Mavi Körfez Gayrimenkul, konu Eski Ambar’daki emtia, değer mahzendeki etiketteki rakam, tarih yangından altı gün önce. En altta da Ferit’in düzgün, yuvarlak, kendinden emin imzası.', 'kamara'],
      [N, 'Poliçenin bir sayfasını katlayıp iç cebine koyuyorsun ve kalbin kulaklarında atıyor. Koridordan ses yok; yukarıdan, güverteden Leyla’nın kahkahası geliyor, yapay mı gerçek mi, ayıramıyorsun.', 'kamara'],
      [N, 'Güverteye çıkan merdivenin başında duruyorsun. Leyla ile Ferit pruvada, sırtları sana dönük; ama bir şey seni durduruyor, ayağının altında, güvertenin tahtalarının altından gelen bir ses.', 'guverte_pesinden'],
      [N, 'Kaptan yaşlı, beyaz bıyıklı, gözleri sulu ve soruna cevap vermiyor. Çay bardağını ağır ağır karıştırıp kaşığı bardağa bir, iki, üç kere vuruyor ve gözüyle aşağıyı gösteriyor.', 'kaptanla'],
      [N, 'Sonra kaptan bardağına konuşur gibi, çok alçak sesle konuşuyor: “Ben bir şey demedim. Seyir defteri benim değil, armatörün kasasında. Ama ambarın kapağı aşağıda. Orada bilet kesilmemiş bir yolcumuz var.”', 'kaptanla'],
      [N, 'Bunu kendi kendine konuşuyormuş gibi söylüyor, sonra bardağını alıp köprü üstüne çıkıyor ve dönüp bakmıyor.', 'kaptanla'],
      [N, 'Kamaranın kapısını aralık bırakıp çıkıyorsun. Yatağın başucunda bir çerçeve vardı; içinde fotoğraf yok, yalnızca kenarlarında solmamış bir dikdörtgen kalan boş bir karton. Bir fotoğrafın çıkarıldığı yer.', 'kamara'],
      [N, 'Pruvanın tahtaları ayağının altında, rüzgâr yüzüne vuruyor. Ferit’in sesi kesik kesik geliyor ve kelimeler rüzgârda dağılıyor: bir fotoğraf, bir sahne, bir kadın.', 'guverte_pesinden'],
      [N, 'Ve aşağıdan, geminin karnından bir ses geliyor: tık, tık, bir şeyin demire vurulması. Bir duraklama, sonra ıslık; yanlış bir şarkı, hep aynı yerinden yanlış.'],
      [N, 'Rüstem. Rüstem korkunca ıslık çalar; hep aynı şarkıyı, hep yanlış, ve bu gece o yanlış nota sana dünyanın en güzel müziği gibi geliyor.'],
      [N, 'Koridorun lambası titriyor, makine dairesinden yağ ve sıcak demir kokusu geliyor. Bir kapının arkasında biri gülüyor, tayfalar kâğıt oynuyor olmalı; kimse koridora bakmıyor.'],
      [N, 'Koridorun sonunda, zeminde demir bir kapak var. Mandalındaki asma kilit takılmamış, yalnızca halkaya geçirilmiş; kapağı kaldırıyorsun.'],
      [N, 'Aşağıda, halat yığınlarının ve boş fıçıların arasında, elleri önünde gevşekçe bağlı Rüstem oturuyor. Yüzünün bir yanı morarmış, patlak dudağı kurumuş; seni görünce ıslığı kesiyor.'],
      ['rustem', 'Kuzum. Nane şekerlerini topladın mı? Ayıp, yere çöp atmak.'],
      [N, 'Sesi çatlak ama gülüyor, gözleri dolu. Kapağın kenarına tutunup kendini biraz yukarı kaldırıyor.'],
      [N, 'Kilitli odada ona nane şekeri vermiştin; şimdi cebinden bir tane daha çıkarıp uzatıyorsun. Rüstem bağlı elleriyle alıp dişleriyle açıyor.', 'rustem_seker'],
      [N, 'Rüstem’i Şahin Reis’e teslim etmeye razı olmuştun ve Rüstem şimdi sana bakarken bunu hatırlıyor. Ama başka bir şeyi daha hatırlıyor: kapağı kaldıran sen oldun.', 'rustem_teslim'],
      ['rustem', 'Pencereden indim. Kimse beni almadı. Ben kendim gittim. Ferit’e dedim ki, dayıma her şeyi anlatacağım, bana zarar verirsen. O da dedi ki, gel konuşalım. Konuştuk. Bu da konuşmanın sonu.'],
      ['rustem', 'Kuzum. Bu gemi yarın sabah ambarın iskelesine yanaşacak. Barış sabahı da yanaşmıştı. Beş buçukta. Ben gördüm. Ben o sabah salondaydım, pencereden gördüm. Kimse inanmaz bana.'],
      [N, 'Yukarıdan güverteden salona dönen iki kişinin ayak sesleri geliyor. Zamanın az; ne yapacaksın?']],
      ipucu: 'Bir adamı karanlıktan çıkarmak, onu bırakmak ya da önce ona soru sormak. Her biri Rüstem’e başka bir borç yükler; ve sana başka bir sır.',
      choices: [
        { t: 'İplerini çöz, iskele tarafındaki lumbuzdan filikaya indir: “Hilmi seni bekliyor.”', to: 'g5r', set: 'rustem_kacirdi', guven: { kadir: +1 } },
        { t: '“Şimdi çıkarsam ikimiz de yanarız. Sabah dayın gelecek. Dayan.”', to: 'g5r', set: 'rustem_birakti', guven: { sahin: +1 } },
        { t: '“Önce söyle: Tahsin kâğıtları kime emanet etti? Hala kim?”', to: 'g5r', set: 'rustem_bilgi', guven: { leyla: +1 } }] },

    g5r: { set: 'vapur', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'İpleri çözüyorsun ve Rüstem’in bilekleri kızarmış. Lumbuzun kapağını açtığında aşağıda, vapurun yanında, iskeleye bağlı küçük bir filika sallanıyor; Rüstem bir ayağını pervaza atıyor.', 'rustem_kacirdi'],
      ['rustem', 'Kuzum. Bunu da sana borçlandım. Bu yokuşta sana bu kadar borçlanan olmadı.', 'rustem_kacirdi'],
      [N, 'Filikaya inerken bir şey çatırdıyor ve Rüstem’in yüzü buruşuyor, ama sesini çıkarmıyor. Bileğini tutarak küreğe uzanıyor ve karanlıkta iskelenin ışıklarına doğru, yavaş yavaş açılıyor.', 'rustem_kacirdi'],
      [N, 'Rüstem başını sallıyor. “Dayanırım” diyor, “bütün çocukluğum bunun provasıydı.” Kapağı kapatıyorsun ve aşağıdan ıslık yeniden başlıyor; bu sefer doğru notadan.', 'rustem_birakti'],
      [N, 'Rüstem dudağını ısırıp fısıldıyor: “Vestiyer. Tahsin kâğıtları Saniye’ye verdi; kırk yıldır her şeyi saklayan kadın dedi. Bilmiyordu, ben de bilmiyordum. Ferit söyledi, gülerek; halam benim her şeyi saklar dedi.”', 'rustem_bilgi'],
      ['rustem', 'Hala, kuzum. Saniye kadın onun halası. Kara Cemil’in kız kardeşi. Kırk bir yıldır bizim gazinomuzun kapısında. Kırk bir yıldır.', 'rustem_bilgi'],
      [N, 'Kapağı kapatıyorsun ve ellerin titriyor. Bu sabah sana çay koyan kadın; iki gece önce senin hayatını bir defterle kurtaran kadın.', 'rustem_bilgi'],
      [N, 'Kapağın üstüne bir halat yığını çekiyorsun, olduğu gibi görünsün diye. Ellerine halatın katran kokusu siniyor; iskelede ayakkabı boyarken her sabah duyduğun koku, yıllar sonra başka bir hayatın içinde.'],
      [N, 'Merdivenden yukarı çıkıyorsun ve salona girdiğin anda güverte kapısı açılıyor. Önce Ferit, sonra Leyla giriyor; Leyla’nın yanakları rüzgârdan kızarmış, ya da rüzgârdan değil.']],
      next: 'g6' },

    // ---------- Güverte: küpe ----------
    g6: { set: 'vapur_guverte', mood: 'gece', on: ['ferit', 'leyla'], lines: [
      [N, 'Güvertenin tahtaları ıslak ve kaygan, halatlar düzgünce sarılmış, cankurtaran simitleri pırıl pırıl. Her şey yerli yerinde; bu vapurda yerinde olmayan tek şey, bir yolcu.'],
      [N, 'Pruvada Boğaz karanlık, iki yakada ışıklar yanıyor ve rüzgâr soğuk ve tuzlu. Leyla küpeştenin demirine yaslanmış, Ferit yanında; aralarında bir adım, ya da yarım.', 'guverte_pesinden'],
      [N, 'Güverteye çıktığında Ferit’in sesi rüzgârın içinde bir şey anlatıyor: bir fotoğraf, bir kadın, bir küpe.', 'guverte_pesinden'],
      [N, 'Ferit, Leyla’yı salona geri getirmeden önce kahve için seni de güverteye davet ediyor. Pruvada Boğaz karanlık, iki yakada ışıklar; Leyla küpeştenin demirine yaslanmış.', '!guverte_pesinden'],
      ['ferit', 'Bu küpeler. Leyla, bunları annen mi verdi sana?'],
      ['leyla', 'Annem. Ona da dedem vermiş. Gelin olduğu gün.'],
      [N, 'Ferit elini kaldırıp Leyla’nın kulağına doğru uzatıyor ama dokunmuyor; parmağı küpenin bir parmak uzağında duruyor.'],
      ['ferit', 'Babamın sandığında bir fotoğraf vardı. Mualla Hanım, sahnede, son gece. Kulaklarında bu küpeler. Bu kıvrımlar, bu küçük taş. Ben onları bin kere gördüm. Fotoğraf bizim evin tek fotoğrafıydı.'],
      ['ferit', 'Mualla Hanım o gece küpelerini Hüsnü Reis’e bırakmış. Bir teşekkür. Bir hatıra. Dedenin yanında. Kehribar gecesinin hatırası.'],
      [N, 'Rüzgâr Leyla’nın saçlarını yüzüne savuruyor ve Leyla onları çekmiyor. Yüzünün yarısı saçlarının ardında kalıyor; Ferit yalnızca öbür yarısını görebiliyor.'],
      ['leyla', 'Annem hiç söylemedi. Dedem vermiş dedi. Dedem bir şarkıcının küpelerini neden gelinine verir? Bunu hiç sormadım. Kimse bu ailede bir şeyi sormaz. Herkes bir şeyi taşır.'],
      [N, 'Leyla’nın eli kulağına gidip küpeyi tutuyor; bir hafta Cevdet’in yuvasında kalan küpe. Cevdet onu neden almıştı, parlak olduğu için mi, yoksa tanıdığı için mi?'],
      [N, 'Karnişten indirdiğin küpeyi gece Leyla’nın kulağına sen takmıştın: Mualla Hanım’ın küpesini, kırk bir yıl sonra.', 'kupe_takti'],
      [N, 'Ferit’in parmağı hâlâ havada, Leyla’nın kulağının bir parmak uzağında, ve Leyla donmuş gibi kıpırdamıyor. Ne yapacaksın?']],
      ipucu: 'Bir adam bir kadının kulağına, onun ailesinin hikâyesini fısıldıyor. Araya girmek, onu oradan almak ya da izlemek: her biri Leyla’ya bu gecenin kimin gecesi olduğunu söyler.',
      choices: [
        { t: 'Ferit’in bileğini kavra, indir: “Küpeye dokunma.”', to: 'g6r', set: 'ferite_dur', guven: { kadir: +1, leyla: +1 } },
        { t: 'Leyla’nın elini tut, onu pruvadan uzaklaştır: “Üşüdün. Gel.”', to: 'g6r', set: 'leylayi_aldi', guven: { leyla: +1 } },
        { t: 'Kıpırdama; Ferit’in yüzünü izle, neye baktığını', to: 'g6r', set: 'sessiz_izle', guven: { sahin: +1 } }] },

    g6r: { set: 'vapur_guverte', mood: 'gece', on: ['ferit', 'leyla'], lines: [
      [N, 'Ferit’in bileğini kavrıyorsun; ince, yumuşak, hiç ağır bir şey kaldırmamış bir bilek. Onu indiriyorsun ve Ferit direnmiyor, ama gözleri seninkilerde, uzun, çok uzun.', 'ferite_dur'],
      ['ferit', 'Babanız size iyi öğretmiş. Bir şeyin sahibi olmadan ona el uzatanın bileği tutulur. Babamın bileğini kimse tutmadı. Ben tutuyorum şimdi. Kırk bir yıldır.', 'ferite_dur'],
      [N, 'Leyla elini sana uzatmadan sen uzanıyorsun; parmakları buz gibi. Onu pruvadan çekiyorsun ve Leyla dönüp Ferit’e bakmıyor, vapurun sallantısından mı başka bir şeyden mi, yalnızca sana dayanıyor.', 'leylayi_aldi'],
      [N, 'Ferit arkanızda güvertede kalıyor ve rüzgârda zor katlanan bir kâğıdı inatla katlıyor. Bir kayık; onu denize bırakıyor.', 'leylayi_aldi'],
      [N, 'Ferit’in yüzünü izliyorsun; küpeye değil, Leyla’nın yüzüne uzun uzun bakıyor. Bir kadının yüzünde başka bir kadını arayan bir adamın bakışı bu; Leyla’yı görmüyor bile, Mualla’yı görüyor.', 'sessiz_izle'],
      [N, 'Sonra Ferit elini indiriyor ve yüzünde bir şey, bir sandığın kapağı gibi kapanıyor. Döndüğünde seni görüp gülümsüyor, bütün zaman orada olduğunu biliyormuş gibi.', 'sessiz_izle'],
      [N, 'Vapurun bacasından bir kıvılcım çıkıp karanlıkta bir an parlıyor, sonra sönüyor. Leyla’nın gözü onu izliyor; üç gün önce bir ambarın çatısından aynı kıvılcımlar uçmuştu ve omuzları kalkıyor.'],
      [N, 'Leyla salona iniyor ve kapıda durup sana bakıyor; bir şey söylemiyor ama gözleri “acele et” diyor. Pruvada Ferit’le baş başa kalıyorsunuz.']],
      next: 'g7' },

    // ---------- Pruva: teklif ----------
    g7: { set: 'vapur_guverte', mood: 'gece', on: ['ferit'], lines: [
      [N, 'Rüzgâr dönüyor ve vapur demir alıp yavaşça burnunu iskelenin ışıklarına çeviriyor. Yemek bitti, dönüş başladı.'],
      [N, 'Ferit küpeşteye yaslanıp cebinden kâğıdında mavi dümen olan bir kesme şeker çıkarıyor. Açmıyor, avucunda çevirip duruyor.'],
      [N, 'Aynı şeker; Saniye Hanım’ın tezgâhındakinin, cebindeki kâğıdın eşi.', 'seker_alindi'],
      ['ferit', 'Size açık konuşayım. Ben kâtip değilim, uzun konuşmam. Sizin cebinizde bir maça kızı var. Kadir Bey verdi. Ya da Rüstem bıraktı; hangisi, fark etmez.'],
      ['ferit', 'Dört gün sonra masa kurulacak. Ezan okunurken siz o kâğıdı masaya koyacaksınız. Diyeceksiniz ki, bu masada barış bir hileyle başladı. Kırk bir yıl önce Kadir’in tırnağıyla.'],
      ['ferit', 'Barış bozulur. Ambarın yeri zaten benim; kâğıtta yazıyor. Tespihi kimin aldığı kimsenin umurunda olmaz. Kadir Bey emekli olur. Şahin Bey kızını Avrupa’ya geri gönderir.'],
      ['ferit', 'Siz de bu vapurun kaptan köşkünde bir oda. Bir maaş. Bir isim. Ayakkabı boyacısının oğlu değil, Körfez’in adamı.'],
      [N, 'Ferit bunu söylerken sesi hiç yükselmiyor, bir vapur tarifesini okur gibi konuşuyor: saat, iskele, varış. Her şey yerli yerinde; senin hayatın bile bir satır.'],
      ['ferit', 'Kadir Bey size bir ceviz verdi. Biliyorum. Bütün semt biliyor. Bir ceviz. Ben size bir vapur veriyorum. Bir cevizle bir vapuru tartın.'],
      [N, 'Ferit şekeri kâğıdıyla birlikte sana uzatıyor, bir pazarlığın mührü gibi.'],
      [N, 'Dün önüne bir kâğıt kayık koymuştu ve sen onu cebine almıştın. Ferit bunu hatırlıyor; sana sözünü tutacak bir adama bakar gibi bakıyor.', 'ferit_kayik'],
      [N, 'Dün kâğıt kayığını parmağınla ezmiştin ve Ferit bunu unutmamış. Şekeri uzatırken eli bu sefer temkinli, ezilmeye hazır.', 'ferit_ret'],
      [N, 'Kadir Baba bu sabah “kimseye verme” demişti. Ferit şimdi o kâğıdı istiyor; senin cebindeki, senin göğsünün üstündeki kâğıdı.', 'kadirin_gozu'],
      [N, 'Belinin arkasında tabancanın ağırlığı var ve Ferit’in gözü bir an ceketinin eteğine iniyor. Görüyor mu? Gülümsemesi değişmiyor, ama küçük, kibar bir adım geri çekiliyor.', 'silahli'],
      [N, 'Cebinde bir avuç leblebi var ve elini cebine soktuğunda parmaklarının arasında tıkırdıyor. Ferit’in kaşı bir an kalkıyor; bir pazarlığın ortasında leblebi sesi, bu sesi hiçbir müzakere kitabı yazmıyor.', 'cevdet_dost'],
      [N, 'Kıyı yaklaşıyor; iskelenin lambaları ve yanmış ambarın karaltısı. Ne yapacaksın?']],
      ipucu: 'Bir kâğıdın fiyatını soran adam, aslında senin fiyatını soruyor. Saklamak, vermek ya da satıyormuş gibi yapmak: her biri dört gün sonra o masada başka bir eli güçlendirir.',
      choices: [
        { t: 'Şekeri alma: “O kâğıt bende kalacak Ferit Bey. Masaya ben karar veririm.”', to: 'g7r', set: 'karti_sakladi', guven: { kadir: +1 } },
        { t: 'Maça kızını cebinden çıkar, Ferit’in avucuna bırak', to: 'g7r', set: 'karti_verdi', guven: { kadir: -2, sahin: +1 } },
        { t: 'Şekeri al, gülümse: “Dört gün düşüneyim. Masada görürsünüz.”', to: 'g7r', set: ['ferit_blof', 'blofcu'], guven: { sahin: -1, kadir: +1 } }] },

    g7r: { set: 'vapur_guverte', mood: 'gece', on: ['ferit'], lines: [
      [N, 'Ferit şekeri geri cebine koyuyor. “Masaya siz karar verirsiniz” diyor, “güzel. Masaya karar veren adamı severim. Babam da öyleydi; kaybedene kadar.”', 'karti_sakladi'],
      [N, 'Maça kızını avucuna bırakıyorsun. Ferit onu ışığa tutup köşedeki çentiği başparmağıyla, bir yaraya dokunur gibi yokluyor; sonra ceketinin iç cebine koyuyor.', 'karti_verdi'],
      ['ferit', 'Babam rahat uyusun. Kırk bir yıl. Teşekkür ederim. Dört gün sonra masada bunu siz söyleyeceksiniz; kâğıt bende dursun ama ağız sizin.', 'karti_verdi'],
      [N, 'Ama cebin boş değil; kâğıdın yerinde hâlâ bir ağırlık duruyor. Kadir Baba’nın “kimseye verme” diyen sesi.', 'karti_verdi'],
      [N, 'Şekeri alıp gülümsüyorsun, Ferit de gülümsüyor; iki kişi aynı anda yalan söylüyor ve ikisi de bunu biliyor. Ferit başını eğip “Dört gün” diyor; inanıyor mu, bilmiyorsun, kendine inanıp inanmadığını da.', 'ferit_blof'],
      [N, 'Ferit küpeşteden ayrılıp köprü üstüne doğru bakıyor ve bir şey söylüyor; kaptana mı, rüzgâra mı. Sonra yeniden sana dönüyor; yüzü yine nazik, yine sabırlı, bir çocuğa bir şeyi ikinci kez anlatan bir yüz.'],
      [N, 'Bu yüzü bir yerden tanıyorsun; hayır, bu sesi. Dün gece vestiyerin karanlığında bir telefonun öbür ucunda konuşan, sabırla insanı boğan ses.'],
      [N, 'Vapur iskeleye yanaşıyor, ama semtin iskelesine değil, yüz adım ötesine; yanmış ambarın iskelesine. Kaptan bunu Ferit’e sormadan yapıyor ve Ferit kaşlarını çatıyor.'],
      [N, 'Kaptan köprü üstünden aşağı, sana bakıyor. Bir şey söylüyor gibi, ama dudakları kıpırdamıyor.']],
      next: 'g8' },

    // ---------- İskele: iki reis ----------
    g8: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'leyla'], son: true, lines: [
      [N, 'Makinenin sesi değişiyor ve vapur yavaşlıyor. Güvertede halat hazırlayan iki tayfadan biri yüzüne bakıp hemen gözünü kaçırıyor; bu iskeleye üç gün önce de halat attılar mı?'],
      [N, 'Halat atılıyor. Yanmış ambarın iskelesinin tahtaları kararmış, yer yer çökük; Komiser’in mendili hâlâ ambarın kapısındaki ipte, rüzgârda bir beyaz bayrak gibi sallanıyor.'],
      [N, 'Kaptan halatı attırırken köprü üstünden bir kez daha bakıyor. Bu iskeleye yanaşmasını kimse söylemedi; barış sabahı da belki kimse söylememişti, belki o sabah yalnızca emir almıştı. Bu gece emir almadan yanaştı.'],
      [N, 'Ve iskelenin ucunda, kararmış tahtaların üstünde iki adam duruyor; yan yana, arabalarından ve adamlarından uzakta, yapayalnız.'],
      [N, 'Kadir Baba ve Şahin Reis. Aralarında tek bir adım var; yirmi yılın en kısa adımı.'],
      [N, 'İkisi de vapura bakıyor, Ferit de küpeşteye yaslanmış onlara. Bir süre kimse konuşmuyor; vapurun makinesi homurdanıyor, havada kül, mazot ve deniz kokusu.'],
      [N, 'Filikadan inen Rüstem iskelenin dibinde bileğini tutarak oturuyor, Hilmi yanında. Kadir Baba yeğenine bakmıyor, ama yeğeninin tarafında duruyor.', 'rustem_kacirdi'],
      [N, 'Ferit’in gözü bir an iskelenin dibine, boş filikaya kayıyor, sonra sana dönüyor. Gülümsemiyor.', 'rustem_kacirdi'],
      [N, 'Vapurun karnında hâlâ biri ıslık çalıyor. Buradan duyulmuyor, ama sen biliyorsun.', 'rustem_birakti'],
      [N, 'Maça kızı artık cebinde değil, Ferit’in cebinde. Kadir Baba’nın gözleri bir an senin göğsüne, iç cebinin olduğu yere gidiyor; bilmiyor, ama biliyor gibi.', 'karti_verdi'],
      [N, 'İç cebinde poliçenin katlı sayfası duruyor; kalbinin tam üstünde bir rakam.', 'kamara'],
      [N, 'Leyla senden önce iskeleye iniyor ama babasının yanına gitmiyor. İskelenin ortasında, iki adamla vapurun arasında duruyor.'],
      ['sahin', 'Leyla. Sen arabaya geç. Bu konuşma senin değil.'],
      ['leyla', 'Her şey benim baba. Küpelerim bile. Bu gece öğrendim.'],
      [N, 'Rüzgâr Leyla’nın paltosunu açıyor; altında lacivert elbise, kulaklarında iki küpe. İskelenin lambası ikisini birden yakalıyor ve Kadir Baba bu ışığı görüyor.'],
      [N, 'Şahin Reis’in yüzünde bir şey kıpırdıyor. Kadir Baba başını Şahin Reis’e değil, Leyla’nın kulağına, küpeye çeviriyor ve yaşlı gözleri bir an kapanıyor.'],
      [N, 'Ferit vapurdan inmiyor; yalnızca şapkasını iki reise, babasının kaybettiği iki adama kaldırıyor. Sonra vapur geri çekiliyor, makine homurdanıyor, su köpürüyor.'],
      [N, 'Vapurun ışıkları denizin üstünde uzun, titrek çizgiler çiziyor; çizgiler kısalıyor, sonra yalnızca bir nokta kalıyor. İskelede kimse kıpırdamıyor; herkes o noktanın kaybolmasını bekliyor.'],
      [N, 'Beyaz Körfez uzaklaşırken iki reis hâlâ yan yana. Kadir Baba cebinden tek cevizini çıkarıyor, Şahin Reis yüzüğünü çeviriyor; sonra ikisi aynı anda sana dönüyor.'],
      [N, 'Kadir Baba’nın arabası da Şahin Reis’inki de iskelenin başında; şoförler içeride, motorlar kapalı. İki araba aynı tarafa park edilmiş ve bu semtte bu ilk kez oluyor.'],
      [N, 'Leyla bir an sana bakıyor ve bu gece vapurda olan her şey gözlerinde: küpeler, fotoğraf, bir kadının hikâyesi. Sana bir şey soruyor ve cevabını beklemeden başını çeviriyor.'],
      ['kadir', 'Gel {evlat}. Yirmi yıl önceki geceyi bu gece ikimiz anlatacağız. Bir kere. Bir daha anlatmayız.'],
      ['sahin', 'Ama önce sen bize anlat. O vapurda ne gördün? Hepsini. Hiçbirini eksik bırakmadan.'],
      [N, 'Ambarın kapısındaki mendil rüzgârda bir kere daha sallanıyor. Dört gün kaldı ve iki reis bekliyor; neyi anlatacak, neyi saklayacaksın?']],
      gelecek: 'Gelecek bölümde: iki reis yirmi yıl önceki geceyi yanmış ambarın içinde anlatıyor; ambarın zemininde iki anahtarla açılan boş bir kasa ve kül olmamış bir mektup parçası çıkıyor. Ve Leyla ilk kez sana kapıyı kapatıyor.' }
  }
};
