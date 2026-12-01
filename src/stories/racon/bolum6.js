import { N } from '../_ortak.js';

// Barış Masası · Bölüm 6: "Maça Kızı"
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
    g1: { set: 'gazino', bolum: 'Bölüm 6 · Maça Kızı', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Bu akşam bir vapurda yemek yiyeceksin. Masadaki herkes sana gülümseyecek. Ve biri, tatlı gelmeden önce, sana kırk bir yıllık bir kâğıdın fiyatını söyleyecek.'],
      [N, 'Ama önce, gece yarısını geçe, karanlık bir vestiyerde, beyaz bir kürkün içindeki yaşlı bir kadın sana bakıyor.'],
      [N, 'Saniye Hanım ahizeyi yerine koymuş. Elleri kürkün yakasında. Davetiye senin elinde. Arada tezgâh var; kırk bir yıldır insanları birbirinden ayıran o dar tahta.'],
      ['saniye', 'Uyumadın mı evladım? Ben de uyuyamadım. Yaşlılar uyumaz. Gençler uyuyamaz. Arada bir yerde insan uyur herhâlde. Ben o yeri kaçırdım.'],
      [N, 'Sesi sabahki gibi. Kelimeleri sabahki gibi. Ama gözleri ıslak ve gözlüğü yok; bu yüzden sana bakarken biraz yanına bakıyor.'],
      [N, 'Cebindeki şeker kâğıdının ucu parmağına batıyor. Mavi dümen. Karşındaki kadının hiç kullanmadığı, hiç atmadığı şeker.', 'seker_alindi'],
      [N, 'Sabah sana ağabeyinden söz etmişti. Kürkü omzuna alıp yere atan adamdan. Şimdi kürk onun omzunda. Kendi ağabeyinin attığı kürk.', 'kurk_soruldu'],
      [N, 'Tezgâhın üstünde, telefonun yanında, açık bir defter. Kareli. Bu sayfada yalnızca tarih var; bir de altına çizilmiş tek bir çizgi. Kırk bir yıllık defterin ilk boş sayfası.'],
      [N, 'Kürkün astarı bir yerinden kabarık. Saniye Hanım’ın sol eli yine orada. Kırk bir yıldır bir askıyı karıştırmamış bir kadın, bu gece bir kürkün içinde bir şey saklıyor.'],
      [N, 'On bir numaranın askısı boş değil artık. Ya tespih orada, mendilin içinde; ya hiçbir şey, yalnızca kırk bir yıllık etiket. Saniye Hanım’ın gözü bir an askıya gidiyor, sonra geri geliyor.'],
      [N, 'Telefonun ahizesi hâlâ ılık olmalı. Öbür uçtaki sabırlı ses hâlâ kulağında. “O çocuğu bırak.” Hangi çocuk?'],
      ['saniye', 'Bir şey soracaksan sor. Ama bil ki bazı soruların cevabı bir askıdan ağırdır. Ben kırk bir yıl askı taşıdım. Cevap taşımadım.']],
      ipucu: 'Yaşlı bir kadının gece yarısı sakladığı şey ya bir soruyla, ya bir yardımla, ya da yalnız bırakılarak açılır. Hangisini seçtiğin, bu kürkün sana ne zaman konuşacağını belirler.',
      choices: [
        { t: '“Kiminle konuşuyordunuz Saniye Hanım? Hangi çocuğu bıraksın?”', to: 'g1r', set: 'telefon_soruldu', guven: { sahin: +1 } },
        { t: 'Tezgâhın arkasına geç, kürkü omuzlarından al, on bir numaraya as', to: 'g1r', set: 'kurk_astin', guven: { leyla: +1 } },
        { t: 'Davetiyeyi cebine koy, “İyi geceler” de, merdivene yürü', to: 'g1r', set: 'saniye_birak', guven: { kadir: +1 } }] },

    g1r: { set: 'gazino', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Saniye Hanım bir an susuyor. Sonra gülümsüyor; kırık, yorgun. “Ölülerle evladım” diyor. “Bu yaşta herkes ölülerle konuşur. Bazı ölüler telefonu açar.”', 'telefon_soruldu'],
      ['saniye', 'Hangi çocuk diye sordun. Hepsi çocuk. Rüstem çocuk. Sen çocuksun. O da çocuk; kırk yaşında bir çocuk. Babasının oyuncağını hâlâ geri istiyor.', 'telefon_soruldu'],
      [N, 'Tezgâhın arkasına geçiyorsun. Saniye Hanım geri çekilmiyor. Kürkü omuzlarından alıyorsun. Ağır. Bir kürkten daha ağır. Astarın içinde kâğıt hışırtısı; kalın, katlı, çok kâğıt.', 'kurk_astin'],
      [N, 'Kürkü on bir numaraya asıyorsun. Saniye Hanım’ın eli askıya kadar uzanıyor, kürkün yakasını düzeltiyor. “Teşekkür ederim” diyor. “Kırk bir yıldır onu bu askıya benden başka kimse asmadı.”', 'kurk_astin'],
      ['saniye', 'Astarda ne olduğunu sorma. Sorarsan söylemem. Sormazsan belki bir gün söylerim.', 'kurk_astin'],
      [N, 'Merdivene yürüyorsun. Arkanda bir şey kıpırdamıyor. Üçüncü basamakta dönüp bakıyorsun. Saniye Hanım kürkün içinde, tezgâhın arkasında, karanlıkta, hâlâ telefona bakıyor.', 'saniye_birak'],
      [N, 'Sabah dokuzda vestiyerin kapısı açılacak. Saniye Hanım her zamanki gibi gelecek. Ama sen artık her zamanki gibi bakamayacaksın. Bunu ikiniz de biliyorsunuz.', 'saniye_birak'],
      [N, 'Odana çıkıyorsun. Davetiye başucunda. Mumdaki dümen ay ışığında mavi. Uyuyorsun ya da uyuduğunu sanıyorsun.']],
      next: 'g2' },

    // ---------- Salon, sabah: Kadir Baba ----------
    g2: { set: 'gazino', on: ['kadir'], lines: [
      [N, 'Sabah. Kadir Baba erken geliyor. Hilmi kapıyı açarken Kadir Baba çoktan içeride, ortadaki masanın başında. Önünde iki fincan kahve. Biri senin.'],
      [N, 'Rüstem yaşıyor demişti pusula. Kadir Baba dün gece okumuştu. Bu sabah yüzünde uykusuzluk değil, bir tür sabır var. Bir şeyi beklemeye karar vermiş bir adamın sabrı.', 'pusula_kadir'],
      [N, 'Kadir Baba’nın kahvesi soğumuş. Hiç içmemiş. Gözleri masanın üstündeki davetiyede. Sen koymadın. Nejat koymuş olmalı; ya da Saniye.'],
      ['kadir', 'Okudum. Beyaz Körfez. Kehribar gecesi. Babasının tarafından. Babasının tarafı mı varmış o gecenin? Bir tarafı vardı. Bizim tarafımız. Bir de kaybedenin.'],
      ['kadir', 'Cemil’in oğlu babasının masasını kuruyor {evlat}. Kırk bir yıl sonra. O masada sana kâğıt dağıtacak. Dağıtılan kâğıdı alırsan, oyunun içindesin.'],
      [N, 'Kadir Baba’ya dün gece Cemil adını sen sormuştun. Bu sabah adı kendi ağzıyla söylüyor; yirmi yıldır ağzına almadığı ad, iki günde iki kere.', 'kadire_ferit'],
      [N, 'Kadir Baba kahve fincanını parmaklarının arasında çeviriyor. Fincanın dibinde telve kurumuş. Bir harita gibi; yollar, adalar, bir de ortada büyük bir leke.'],
      ['kadir', 'Babası o masadan kalkarken bana baktı. Kırk bir yıl önce. Bir kâğıda değil, bana. Dedi ki: Bir gün oğlum bu masayı kuracak, sen de karşısında oturacaksın. Gülmüştüm. Otuz yaşındaydım, her şeye gülerdim.'],
      ['kadir', 'Gitme. Bunu bir kere söylüyorum. Ben hayatımda sana bir şeyi bir kere söyledim. İskelede: okuma biliyor musun dedim. Şimdi ikincisi: gitme.'],
      [N, 'Kadir Baba bunu söylerken elini masanın üstüne, senin elinin yanına koyuyor. Dokunmuyor. Bir parmak boşluk. Leyla’yla pencerede bıraktığın o boşluk gibi.'],
      [N, 'Nejat mutfakta tabak kırıyor. Ses salonda yankılanıyor. İkiniz de başınızı çevirmiyorsunuz.'],
      [N, 'Davetiye masanın ortasında. Kadir Baba bekliyor. Ne diyeceksin?']],
      ipucu: 'Bir babanın yasağı ya ikna edilir ya çiğnenir ya da çiğnenirken saklanır. Hangisini seçtiğin, bu gecenin sonunda Kadir Baba’nın sana nasıl bakacağını belirler.',
      choices: [
        { t: '“Gideceğim Baba. Ama senin gözün olarak. Döndüğümde gördüğüm her şeyi anlatacağım.”', to: 'g2r', set: 'kadirin_gozu', guven: { kadir: +1 } },
        { t: '“Gideceğim. Bu benim masam Baba. Bu sefer suçlanan benim.”', to: 'g2r', set: 'kadire_ragmen', guven: { kadir: -1, leyla: +1 } },
        { t: 'Davetiyeyi yırt, Kadir Baba’nın önüne bırak; parçalarından birini cebine geri al', to: 'g2r', set: 'gizli_davet', guven: { sahin: +1 } }] },

    g2r: { set: 'gazino', on: ['kadir'], lines: [
      [N, 'Kadir Baba uzun uzun sana bakıyor. Sonra elini çekiyor. “Gözüm” diyor. “Benim gözüm o masaya oturacak. İyi. Gözlerimi kapatmayacağım o zaman.”', 'kadirin_gozu'],
      ['kadir', 'Hilmi seni iskelede bekleyecek. Saat on ikide dönmezsen, Hilmi vapura biner. Hilmi yüzme bilmez. Bunu da bil.', 'kadirin_gozu'],
      [N, 'Kadir Baba bir şey demiyor. Kahvesini kaldırıp içiyor; soğuk kahveyi, bir yudumda. Fincanı tabağına ses çıkarmadan bırakıyor. Bu sessizlik bir bağırıştan daha uzun sürüyor.', 'kadire_ragmen'],
      ['kadir', 'Senin masan. Peki. On iki yıl benim masamda durdun. Bir gece de kendi masana otur. Ama düşersen, seni ben kaldırmam. Kalkmayı ben öğrettim.', 'kadire_ragmen'],
      [N, 'Davetiyeyi yırtıyorsun. Kadir Baba’nın gözleri parçaların üstünde. Bir parçayı, saatin ve tarihin yazdığı parçayı, avucunun içinde tutup cebine geri koyduğunu görmüyor. Ya da görüyor ve görmemiş gibi yapıyor.', 'gizli_davet'],
      ['kadir', 'Akıllı çocuk. Ben de senin yaşında böyle yırtardım. Bir parçasını saklayarak.', 'gizli_davet'],
      [N, 'Kadir Baba ayağa kalkıyor. Kapıda durup cebinden bir şey çıkarıyor. Cüzdan. Açıyor. İçinde bir boşluk; bir kâğıdın kırk bir yıl durduğu bir boşluk. Maça kızı artık sende.'],
      ['kadir', 'O kâğıdı kimseye verme. Kimseye. O kâğıt bir kadının hayatına mal oldu. Ya da bir kadının hayatını kurtardı. Hangisi, onu bir gün öğrenirsin.'],
      [N, 'Kapı kapanıyor. Gün yavaş geçiyor. Leyla’dan haber yok. Öğleden sonra bir çocuk bir pusula getiriyor; yalnızca iki kelime, Leyla’nın yazısıyla: “Akşam. İskele.”']],
      next: 'g2b' },

    // ---------- Salon, öğleden sonra: hazırlık ----------
    g2b: { set: 'gazino', on: ['nejat', 'tahsin'], lines: [
      [N, 'Öğleden sonra salon bir bekleme odası. Nejat masaları siliyor; silinmiş masaları yeniden siliyor. Tahsin ortadaki masada, envanter defterinin başında. İki gündür bu salonda saymadığı şey kalmadı.'],
      [N, 'Tahsin’le dün üst katta çay içmiştin. Bugün seni görünce defterinden başını kaldırıyor ve kalemini bırakıyor. Kırk yılda belki ilk kez, saymayı bir insan için bırakıyor.', 'tahsin_dost'],
      [N, 'Nejat dün akşam Ferit’in yazıhanesine gitmişti. Borcunu konuşmak için. Terleyerek. Şimdi bez elinde, yanına sokuluyor ve fısıldıyor.', 'nejat_casus'],
      ['nejat', 'Gittim. Terledim. Dedin ya, terle diye. Terledim. Bir kâtibi var, kel bir adam. Ferit Bey’in masasında bir takvim gördüm. Barış sabahının üstüne kırmızı kalemle bir çarpı atılmış. Bir de bir saat: beş otuz beş.', 'nejat_casus'],
      [N, 'Nejat bunu söylerken terliyor. Ama gözleri parlıyor; kırk yıldır ilk kez bir işin içinde, kenarında değil.', 'nejat_casus'],
      [N, 'Tahsin defterini kapatıyor. Gözlüğünü burnunun ucuna indirip sana bakıyor.'],
      ['tahsin', 'Vapura gidiyormuşsun. Bütün salon biliyor; Nejat kapıda söyledi, Cevdet de duydu. Bir şey söyleyeyim. Ferit’in kamarasında bir dosya var. Ben imzaladığım her kâğıdın nerede durduğunu bilirim. Benim imzamın durmadığı tek kâğıt da orada.'],
      ['tahsin', 'Sigorta. Ben o kâğıda imza atmadım. Ferit atmamı istedi, atmadım. Kâtipler bir yerde durur. Benim durduğum yer orasıydı. Geç kalmış bir durak, biliyorum.'],
      [N, 'Kapı açılıyor. Hilmi giriyor. Elinde bir mendil; mendilin içinde ağır, küçük bir şey. Masaya bırakıyor. Mendilin ucu açılıyor: siyah, küçük bir tabanca. Rüstem’in iskelede çektiği tabanca.'],
      ['nejat', 'Baba yolladı. Dedi ki, vapura gidiyorsa yanında olsun. Kullanmasın. Yanında olsun.'],
      [N, 'Sahnenin kenarında Cevdet kafesinin telinde ileri geri yürüyor. Seni görünce duruyor, başını yana yatırıyor. Gagası telin arasından dışarı uzanıyor; bir şey istiyor.'],
      [N, 'Nejat’ın tezgâhında bir kâse leblebi. Masada bir tabanca. Kapıda Hilmi bekliyor. Bu akşam bir vapura ne götüreceksin?']],
      ipucu: 'Bir sofraya ne taşıdığın, o sofrada kim olduğunu söyler. Bir silah bir kapıyı kapatır, bir avuç leblebi başka bir kapıyı açar. Boş eller ise herkesi biraz huzursuz eder.',
      choices: [
        { t: 'Tabancayı mendile geri sar, Hilmi’ye uzat: “Masaya silahla oturulmaz. Babam öğretti.”', to: 'g2c', set: 'silahsiz', guven: { sahin: +1 } },
        { t: 'Kâseden bir avuç leblebi al, Cevdet’e ver, gerisini cebine doldur', to: 'g2c', set: 'cevdet_dost', guven: { leyla: +1 }, toast: 'Cevdet seni gözüne kestirdi.' },
        { t: 'Tabancayı al, ceketinin altında belinin arkasına sok', to: 'g2c', set: 'silahli', guven: { kadir: +1 } }] },

    g2c: { set: 'gazino', on: ['nejat', 'tahsin'], lines: [
      [N, 'Hilmi tabancayı alıyor. Bir an bekliyor; sonra başını sallıyor. “Baba da öyle der” diyor. “Ama yine de yolladı. Baba hep iki şeyi birden yapar.”', 'silahsiz'],
      [N, 'Tahsin bunu izliyor. Bir şey demiyor. Ama defterine bir şey yazıyor; kısa, tek satır. Sonra sayfayı çeviriyor.', 'silahsiz'],
      [N, 'Leblebiyi avucunda uzatıyorsun. Cevdet önce bakıyor, sonra gagasıyla tek tek alıyor. Kırıyor. Kabuğunu yere tükürüyor. Sonra başını eğip alnını telin arasından avucuna dayıyor; bir saniye.', 'cevdet_dost'],
      ['nejat', 'Kırk yıldır kimseye yapmadı bunu. Bir tek halama. Halam sahneye çıkmadan önce alnını ona dayardı. Uğur diye.', 'cevdet_dost'],
      [N, 'Ceplerin leblebiyle dolu. Bir vapura, bir akşam yemeğine, kırk bir yıllık bir hesaba leblebiyle gidiyorsun. Tahsin bunu görüp ilk kez sesli gülüyor.', 'cevdet_dost'],
      [N, 'Tabancayı belinin arkasına sokuyorsun. Soğuk. Ağır. Ceketin altında bir yumru. Nejat gözlerini kaçırıyor. Tahsin gözlüğünü çıkarıp siliyor; bu gece ilk kez.', 'silahli'],
      ['tahsin', 'Rüstem de iskelede böyle taşıyordu. Bir şeyi taşımak, onu kullanmanın yarısıdır derdi babam. Öbür yarısı da kolaydır.', 'silahli'],
      [N, 'Saat yediye geliyor. Salonun penceresinden denize bakıyorsun. Beyaz Körfez’in bütün ışıkları yanmış. Bir düğün gemisi gibi. Bir pusula gibi. Seni çağırıyor.']],
      next: 'g3' },

    // ---------- İskele: Leyla ----------
    g3: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Yokuştan inerken her pencerenin perdesi bir parmak aralanıyor. Bütün semt biliyor: Kadir Baba’nın sağ kolu bu akşam karşı tarafın kızıyla, bir yabancının vapuruna gidiyor. Yarın herkes başka anlatacak.'],
      [N, 'Akşam sekize on var. Semtin asıl iskelesi. Yanmış ambar yüz adım ötede; karanlığın içinde daha da karanlık bir leke. Kül kokusu hâlâ havada.'],
      [N, 'Beyaz Körfez denizin ortasında demirli. Bütün ışıkları yanık. Pencerelerinden müzik taşıyor; eski bir şarkı, bir ud, bir keman. Bir motor iskeleye doğru geliyor.'],
      [N, 'Hilmi iskelenin başında, eski arabanın içinde. Motoru kapatmış ama farları kapatmamış. Kadir Baba’nın gözünün gözü.', 'kadirin_gozu'],
      [N, 'Topuk sesi. Leyla. Lacivert bir elbise, üstünde siyah palto. Saçları toplu. Kulaklarında iki küpe; ikisi de iskele lambasında aynı anda parlıyor.'],
      [N, 'Dün gece boş sahnede elini tutmuştun. Bugün Leyla sana bakarken bir an ayağına bakıyor; bastığın ayağına. Gülümsemesini saklamıyor.', 'dans'],
      [N, 'Dün gece Mualla Hanım’ın şarkısını yanlış sözlerle söylemiştin. Leyla yaklaşırken o yanlış sözlerden birini mırıldanıyor; sana duyurmak için.', 'sarki_soyledi'],
      [N, 'Dün gece şarkının ortasında kapıya dönmüştün. Leyla bugün sana bakarken önce senin arkana, karanlığa bakıyor. Senden öğrenmiş.', 'kapiyi_izledi'],
      [N, 'Leyla’nın arkasında, on adım geride, Şahin Reis’in adamlarından biri. Leyla kalsın demiştin; babası kalsın demişti, ama kapıda bir adamla. Adam burada da kapıda.', 'sahine_kafa'],
      [N, 'Leyla babasıyla gitmişti dün. Bugün yalnız gelmiş. Babası bilmiyor mu, biliyor mu? Sormuyorsun. Leyla da söylemiyor.', 'sahine_teslim'],
      ['leyla', 'Babam izin verdi. Şaşırdın mı? Ben de şaşırdım. Dedi ki, git, o adamın ne istediğini gör. Sonra bana anlat. Babam ilk kez beni gözü olarak yolluyor.', 'sahine_soz'],
      ['leyla', 'Ferit’le yemek. Floransa’da da böyle başlamıştı. Bir davetiye, bir vapur, bir motor. Bu sefer yanımda biri var. Fark bu.'],
      [N, 'Leyla paltosunun yakasını kaldırıyor. Rüzgâr saçlarından bir tutamı çözüyor. Motor yanaşıyor. Motorcu genç bir çocuk; şapkasının üstünde mavi bir dümen.'],
      [N, 'Leyla elini sana uzatıyor; motora binerken tutunmak için. Ya da başka bir şey için. Eli havada. Ne diyeceksin?']],
      ipucu: 'Bir yemeğe kiminle girdiğin kadar, nasıl girdiğin de önemli. Leyla’ya şimdi söylediğin şey, o sofrada ona nasıl bakacağını ve onun sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Elini tut: “Güzelsin. Ferit de görecek. Ben önce gördüm.”', to: 'g3r', set: 'leyla_ovgu', guven: { leyla: +1 } },
        { t: 'Elini tut ama bırakma: “O adamın gözünün içine bakma. Ne söylerse söylesin.”', to: 'g3r', set: 'leyla_uyari', guven: { sahin: +1 } },
        { t: '“Yüzme biliyor musun? Hilmi bilmiyor. Biri bilsin.”', to: 'g3r', set: 'leyla_saka', guven: { leyla: +1, kadir: -1 } }] },

    g3r: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Leyla bir an duruyor. Sonra başını eğiyor; gülmemek için mi, kızarmamak için mi, belli değil. “Ben önce gördüm” diyor alçak sesle. “Bunu sonra soracağım sana.”', 'leyla_ovgu'],
      [N, 'Leyla’nın gözleri ciddileşiyor. “Bakmam” diyor. “Floransa’da çok baktım. Bir bardağın çatlağını görmek için bakarsın. Bu adamın çatlağı gözünde değil. Ellerinde.”', 'leyla_uyari'],
      [N, 'Leyla kahkahayı bastıramıyor. Motorcu çocuk da gülüyor. “Biliyorum” diyor Leyla. “Avrupa’da bir göl vardı. Ama seni kurtarmam. Sen boğulurken ayakkabılarımı tutacağım.”', 'leyla_saka'],
      [N, 'İskelenin başındaki çay ocağında ihtiyar ocakçı bardakları yıkıyor. Size bakıyor, sonra vapura. Başını iki yana sallıyor. Bu semtte o vapura binen herkese aynı şeyi yapıyor olmalı.'],
      [N, 'Motora biniyorsunuz. Leyla yanına oturuyor. Motor denize açılırken dalgalar küçük, siyah, parlak. Leyla’nın omzu omzuna değiyor ve öyle kalıyor.'],
      [N, 'Motorcu çocuk dümene yaslanmış, ıslık çalıyor. Dümenin tahtasında çakıyla kazınmış bir harf: Y. Leyla parmağıyla harfi gösteriyor; sen başını sallıyorsun. Kaptanın dediği çarkçı Yusuf’un oğlu mu bu, Yusuf’un kendisi mi, bilmiyorsun.'],
      [N, 'Leyla’nın nefesi soğukta beyaz. Konuşmuyor. Ama elini paltosunun cebinden çıkarıp ikinizin arasındaki tahtaya koyuyor. Senin elinin yanına. Bu sefer aradaki parmak boşluğunu o kapatıyor.'],
      [N, 'Yanmış ambar arkada kalıyor. İskelenin lambaları küçülüyor. Önünüzde beyaz vapur büyüyor; bir düğün pastası gibi ışıklı, bir tabut gibi sessiz.']],
      next: 'g4' },

    // ---------- Beyaz Körfez: salon ----------
    g4: { set: 'vapur', on: ['ferit', 'leyla'], lines: [
      [N, 'Vapurun salonu. Maun duvarlar, pirinç lambalar, kadife koltuklar. Bir eski zamanların vapuru; her vidası parlatılmış. Ortada üç kişilik bir sofra.'],
      [N, 'Masanın üstünde beyaz örtü. İki sürahi su. Bir hokka mürekkep. Bir de lacivert kadife bir mendil, boş. Barış masasının aynısı.'],
      [N, 'Ferit kapıda karşılıyor. Beyaz değil bu gece; lacivert takım. Leyla’nın elini öpmüyor, yalnızca sıkıyor. Senin elini de sıkıyor. Eli yine temiz, yine sıcak.'],
      [N, 'İskelede Ferit’in elini sıkmamıştın. Bu gece sıkıyorsun. Ferit bunu fark ediyor; gülümsemesi bir milim genişliyor.', 'ferit_kiskanc'],
      [N, 'İskelede Ferit’in elini sıkıp bırakmamıştın. Ferit bu gece elini erken çekiyor. Bir kere ısırılan el, ikinci kere temkinli uzanır.', 'ferite_soru'],
      [N, 'Ferit’in adını Komiser’e sen yazdırmıştın. Ferit bunu unutmamış; sana sandalyeyi gösterirken “Komiserimiz nasıl?” diye soruyor. Gülümseyerek.', 'ferit_polise'],
      ['ferit', 'Barış masası. Beğendiniz mi? Bir gece de bende kurulsun istedim. Bir fark var: bu masada tespih yok. Bu masada kimse yalan söylemez diye bir şahidim yok. O yüzden belki herkes doğruyu söyler.'],
      [N, 'Masanın başında bir sandalye daha var. Boş. Önüne bir tabak, bir kadeh konmuş. Ferit kimseyi beklemiyor gibi; ama sandalyeyi kaldırtmıyor da. Leyla sorunca “Babam için” diyor. “Her akşam.”'],
      [N, 'Garson rakı getiriyor. Ferit Leyla’ya su koyduruyor; Leyla bir şey demeden kadehi alıp rakı koyduruyor. Ferit gülüyor. “Babası gibi değil” diyor.'],
      ['ferit', 'Babamın adı Cemil. Kara Cemil derlerdi. Bu iskelenin, bu ambarın, bu gazinonun bütün gecelerinin sahibiydi. Bir gece bir kâğıt oyununda hepsini kaybetti.'],
      ['ferit', 'Bir şeyi kaybetmek ayıp değil. Ama hileyle kaybetmek... Babam bunu hiç anlatmadı. Ben öğrendim. Yirmi yıl önce. Babamın sandığında bir maça kızı vardı; köşesi çentikli. Altında bir not: “Bu kâğıt bende değildi. Onda olacağını biliyordu.”'],
      [N, 'Ferit kadehini kaldırıp ışığa tutuyor. Rakı bulanık. Leyla sana bakıyor; Kadir Baba’nın cüzdanındaki boşluğu düşünüyorsun.'],
      ['ferit', 'Babamın anlattığı tek şey şu: o gece üst katta, yeşil çuhanın başında, üç adam ve bir deste. Babam kendi destesini getirmişti. Kendi masası, kendi destesi, kendi gazinosu. Kaybedemezdi.'],
      ['ferit', 'Hüsnü Reis tespihini ortaya koydu. Genç bir hamal, adı Kadir, elini koydu. Babam güldü. Bir hamalın eli ne eder dedi. Sonra son el. Maça kızı kimdeyse o kazanacak. Babam kâğıtları kendi dağıttı. Maça kızı babamda değildi. Kadir’deydi.'],
      [N, 'Ferit bunu anlatırken parmakları masanın kenarında bir deste karıyor; havada, olmayan bir desteyi. Hızlı, ustaca. Babasından öğrendiği tek şey belki bu.'],
      ['ferit', 'Yirmi yıl önce o kâğıdı Şahin Bey’e gösterdim. Babası hileyle kazanmış, ortağı Kadir. Şahin Bey o gece içti. Hayatında bir kere. Masa devrildi. Ben de gittim. Yirmi yıl bekledim.'],
      [N, 'Leyla’nın kadehi elinde donuyor. Babasının içtiği tek gece. Babasının hiç anlatmadığı gece. Şimdi bir yabancının ağzından, bir vapur sofrasında.'],
      [N, 'Dün Leyla’ya Ferit’i her şeyiyle sormuştun. Leyla şimdi her şeyin bir kısmını burada, kadehin dibinde öğreniyor. Sana bakmıyor.', 'leyla_ferit'],
      [N, 'Boş sandalyenin önündeki kadehe kimse rakı koymamış. Su konmuş. Ferit’in babası da masada su mu içerdi, yoksa bu kadeh Şahin Reis’e bir gönderme mi, bilmiyorsun. Leyla da bilmiyor; ama kadehe bakıyor.'],
      [N, 'Ferit kadehini masaya koyuyor. Sana dönüyor. Bekliyor. Nasıl karşılık vereceksin?']],
      ipucu: 'Bir ev sahibine karşı üç şey yapılabilir: onu konuşturmak, onu sıkıştırmak ya da onun kurduğu sofraya kendi kadehini kaldırmak. Hangisi, bu gecenin kimin hikâyesi olacağını belirler.',
      choices: [
        { t: 'Bir şey deme; çatalını al, yemeğe başla, dinle', to: 'g4r', set: 'ferit_dinledi', guven: { kadir: +1 } },
        { t: '“Taşa sigorta yapmanız da babanızdan mı kaldı Ferit Bey?”', to: 'g4r', set: 'sigortayi_soyledi', guven: { sahin: +1 } },
        { t: 'Kadehini kaldır: “Mualla Hanım’a. O masada kaybetmeyen tek kişiye.”', to: 'g4r', set: 'muallaya_kadeh', guven: { leyla: +1 } }] },

    g4r: { set: 'vapur', on: ['ferit', 'leyla'], lines: [
      [N, 'Çatalını alıyorsun. Balık. Taze, ızgara, limonlu. Ferit seni izliyor; yemek yiyen bir adamın sustuğu her saniye onun konuşması için bir saniye.', 'ferit_dinledi'],
      ['ferit', 'Dinlemeyi bilen adam az. Kadir Bey seni bunun için seçmiş olmalı. Babam da dinlemeyi bilmezdi. Hep konuşurdu. O gece de konuştu.', 'ferit_dinledi'],
      [N, 'Ferit’in gülümsemesi yerinde kalıyor. Ama elindeki peçeteyi katlamaya başlıyor. Hızlı, düzgün. Bir kayık. Sonra bir kayık daha.', 'sigortayi_soyledi'],
      ['ferit', 'Sigorta bir tedbirdir. Babam tedbirsizdi; her şeyini bir masada kaybetti. Ben tedbirliyim. Bir ambar yanabilir. Bir gazino yanabilir. Bir insan bile.', 'sigortayi_soyledi'],
      [N, 'Leyla kadehini masaya bırakıyor. Ses çıkmıyor. Ferit’in son kelimesi masanın üstünde asılı kalıyor.', 'sigortayi_soyledi'],
      [N, 'Kadehini kaldırıyorsun. Leyla da kaldırıyor; hemen, düşünmeden. Ferit bir an tereddüt ediyor. Sonra o da kaldırıyor. Üç kadeh. Bir kadın.', 'muallaya_kadeh'],
      ['ferit', 'Mualla Hanım’a. Evet. Babam onu çok severdi. Kimse inanmaz ama severdi. Kaybettiği her şeyden çok onu kaybetti.', 'muallaya_kadeh'],
      [N, 'Ferit kadehini dibine kadar içiyor. Bir anlığına, yalnızca bir anlığına, yüzünde gülümseme yok. Sonra geri geliyor.', 'muallaya_kadeh'],
      [N, 'Garson Leyla’nın tabağına balığın en iyi yerini koyuyor. Ferit önceden söylemiş olmalı. Leyla tabağına bakıyor, sonra balığın yarısını senin tabağına aktarıyor. Bir şey demeden. Ferit görüyor.'],
      [N, 'Tabaklar değişiyor. Ferit bir süre vapurlarından söz ediyor; kaptanlarından, Boğaz’ın akıntılarından, eski iskelelerden. Sesi tatlı, ritmik. Bir ninni gibi.'],
      [N, 'Sonra birden duruyor ve sana dönüyor. Gözleri bu sefer gülmüyor.'],
      ['ferit', 'Size bir şey sorayım. Kadir Bey sizi neden seçti? İskelede yüz çocuk ayakkabı boyardı. Neden siz?']],
      ipucu: 'Bu soruya verdiğin cevap, Ferit’e senin nereden kırılacağını gösterir. Ya ona kapıyı gösterirsin ya bir hikâye anlatırsın ya da soruyu ona geri verirsin.',
      choices: [
        { t: '“Okuma biliyordum. Ondan başka hiçbir şeyim yoktu. Kadir Baba bunu gördü.”', to: 'g4b', set: 'kadir_secti', guven: { kadir: +1 } },
        { t: '“Ayakkabılarını hep ters bağlardı. Ben düzelttim. Bir tek ben fark ettim.”', to: 'g4b', set: 'ayakkabi_dedi', guven: { leyla: +1 } },
        { t: '“Sizi kim seçti Ferit Bey? Babanız mı, babanızın kaybettiği masa mı?”', to: 'g4b', set: 'ferite_soru2', guven: { sahin: +1 } }] },

    g4b: { set: 'vapur', on: ['ferit', 'leyla'], lines: [
      [N, 'Ferit başını sallıyor. “Okuma” diyor. “Babam okuma bilmezdi. Sözleşmeleri başkası okurdu ona. Belki bu yüzden kaybetti. Bir kâğıdın köşesini kimse okumadı.”', 'kadir_secti'],
      [N, 'Leyla gülüyor; bu gece ilk kez içten. Ferit şaşırıyor. “Ters bağlardı” diyor Leyla. “Kadir Baba ayakkabısını ters bağlarmış. Yirmi yıldır bütün semt ondan korkar, ayakkabısını ters bağlarmış.”', 'ayakkabi_dedi'],
      ['ferit', 'Küçük şeyler. Büyük adamları küçük şeyler ele verir. Bir bağcık. Bir tırnak.', 'ayakkabi_dedi'],
      [N, 'Ferit bir süre sana bakıyor. Sonra kadehine. “Masa” diyor. “Babamın kaybettiği masa. Evet. Beni o seçti. Ben dört yaşındaydım. Babam o gece eve kürksüz bir kadının hayaliyle döndü. Sabaha kadar ağladı.”', 'ferite_soru2'],
      ['ferit', 'Bir çocuk babasının ağladığı geceyi unutmaz. Sizin babanız ağlamadı mı hiç? Sizin bir babanız var mıydı?', 'ferite_soru2'],
      [N, 'Garsonlar tabakları topluyor. Leyla kadehini bir kenara itiyor; yarısı dolu. Ferit kadehe bakıyor, sonra Leyla’ya. Floransa’da da böyle yarım bırakırdı belki. Ferit yarım bırakılan her şeyi hatırlayan bir adam.'],
      [N, 'Pencereden kıyı görünüyor. Yokuşun başında Yakamoz’un yarım yanan tabelası. Buradan bakınca gazino küçük, oyuncak gibi. Ferit’in gözü de oraya gidiyor; bir şeyi ölçer gibi.'],
      [N, 'Tatlı geliyor. Kadayıf. Ferit kalkıp Leyla’nın sandalyesinin arkasına geçiyor. Eğiliyor. Bir şey söylüyor kulağına; duyamıyorsun.'],
      ['ferit', 'Leyla, güverteyi görmek ister misin? Bu vapurun pruvası Boğaz’ın en güzel yeri. Floransa’da sana anlatmıştım, hatırlıyor musun?'],
      [N, 'Leyla sana bakıyor. Sonra Ferit’e. Kalkıyor. “Beş dakika” diyor, sana bakarak. Ferit onun paltosunu alıp omzuna koyuyor; senin bir gün önce yaptığın gibi.'],
      [N, 'Leyla kapıdan çıkmadan önce bir an duruyor. Dönmüyor. Ama elini kapının pervazına koyup parmaklarıyla iki kere vuruyor. Tık, tık. Bir işaret mi, bir alışkanlık mı? Rüstem de şalter kutusuna böyle vururdu.'],
      [N, 'Kapı kapanıyor. Salonda yalnızsın. Garson tabakları topluyor. Kaptan köşede, ayakta, bir bardak çayla. Salonun dibinde bir kapı aralık; merdiven aşağı iniyor. Kamaralar. Ne yapacaksın?']],
      ipucu: 'Beş dakika. Bir kapıdan girersen başka ikisini kaçırırsın. Hangisini seçtiğin, bu vapurdan elinde ne ile, yüreğinde ne ile ineceğini belirler.',
      choices: [
        { t: 'Merdivenden aşağı in; Ferit’in kamarasını bul', to: 'g5', set: 'kamara', delil: 'sigorta_policesi', guven: { kadir: +1 } },
        { t: 'Güverteye çık; Leyla’nın peşinden', to: 'g5', set: 'guverte_pesinden', guven: { leyla: +1 } },
        { t: 'Kaptanın yanına git: “Barış sabahı kaç gibi demir aldınız Kaptan?”', to: 'g5', set: 'kaptanla', guven: { sahin: +1 } }] },

    // ---------- Alt kat ----------
    g5: { set: 'vapur', mood: 'gergin', on: [], lines: [
      [N, 'Merdiven dar, basamaklar pirinç kaplı. Aşağıda bir koridor; iki yanda kamara kapıları. En sondaki kapının üstünde pirinç bir levha: ARMATÖR.', 'kamara'],
      [N, 'Kapı kilitli değil. Ferit kilitlemeyi düşünmemiş; ya da kimsenin buraya inmeyeceğine eminmiş. İçeride maun bir masa, bir yatak, duvarda eski bir harita.', 'kamara'],
      [N, 'Masanın üstünde bir dosya. Mavi bir dümen. MAVİ KÖRFEZ. İçinde sözleşmenin bir sureti, tapu kâğıtları ve en üstte, mavi mühürlü, kalın bir belge: bir sigorta poliçesi.', 'kamara'],
      [N, 'Sigortalı: Mavi Körfez Gayrimenkul. Konu: Eski Ambar’daki emtia. Değer: mahzendeki etiketteki rakam. Tarih: yangından altı gün önce. Ve altta, Ferit’in imzası. Düzgün, yuvarlak, kendinden emin.', 'kamara'],
      [N, 'Poliçenin bir sayfasını katlayıp iç cebine koyuyorsun. Kalbin kulaklarında. Koridordan ses yok. Yukarıdan, güverteden, Leyla’nın kahkahası. Yapay mı, gerçek mi, ayıramıyorsun.', 'kamara'],
      [N, 'Güverteye çıkan merdivenin başında duruyorsun. Leyla ile Ferit pruvada; sırtları sana dönük. Bir şey seni durduruyor. Ayağının altında, güvertenin tahtalarının altından, bir ses.', 'guverte_pesinden'],
      [N, 'Kaptan yaşlı, beyaz bıyıklı, gözleri sulu. Soruna cevap vermiyor. Çay bardağını ağır ağır karıştırıyor. Sonra kaşığı bardağa vuruyor; bir kere, iki kere, üç kere. Aşağıyı gösteriyor gözüyle.', 'kaptanla'],
      [N, 'Sonra kaptan çok alçak sesle, bardağına konuşur gibi, konuşuyor: “Ben bir şey demedim. Seyir defteri benim değil, armatörün kasasında. Ama ambarın kapağı aşağıda. Orada bilet kesilmemiş bir yolcumuz var.”', 'kaptanla'],
      [N, 'Kaptan kendi kendine konuşuyormuş gibi söylüyor bunu. Sonra bardağını alıp köprü üstüne çıkıyor. Arkasından bakmıyor.', 'kaptanla'],
      [N, 'Kamaranın kapısını aralık bırakıp çıkıyorsun. Yatağın başucunda bir çerçeve vardı; içinde fotoğraf yok, yalnızca boş bir karton. Bir fotoğrafın çıkarıldığı yer. Kenarlarında solmamış bir dikdörtgen.', 'kamara'],
      [N, 'Pruvanın tahtaları ayağının altında. Rüzgâr yüzüne vuruyor. Ferit’in sesi kesik kesik geliyor; kelimeler rüzgârda dağılıyor. Bir fotoğraf. Bir sahne. Bir kadın.', 'guverte_pesinden'],
      [N, 'Ve aşağıdan, geminin karnından, bir ses. Tık. Tık. Bir şeyin demire vurulması. Bir duraklama. Sonra ıslık. Yanlış bir şarkı, hep aynı yerinden yanlış.'],
      [N, 'Rüstem. Rüstem korkunca ıslık çalar. Hep aynı şarkıyı, hep yanlış.'],
      [N, 'Koridorun lambası titriyor. Makine dairesinden yağ ve sıcak demir kokusu geliyor. Bir kapının arkasında biri gülüyor; tayfalar kâğıt oynuyor olmalı. Kimse koridora bakmıyor.'],
      [N, 'Koridorun sonunda, zeminde, demir bir kapak. Mandalının üstünde bir asma kilit; ama kilit takılmamış, yalnızca halkaya geçirilmiş. Kapağı kaldırıyorsun.'],
      [N, 'Aşağıda, halat yığınlarının, boş fıçıların arasında, Rüstem. Elleri önünde gevşekçe bağlı. Yüzünün bir yanı morarmış; dudağı patlamış, kurumuş. Seni görünce ıslığı kesiyor.'],
      ['rustem', 'Kuzum. Nane şekerlerini topladın mı? Ayıp, yere çöp atmak.'],
      [N, 'Sesi çatlak ama gülüyor. Gözleri dolu. Kapağın kenarına tutunup kendini biraz kaldırıyor.'],
      [N, 'Kilitli odada ona nane şekeri vermiştin. Şimdi cebinden bir tane daha çıkarıp uzatıyorsun. Rüstem bağlı elleriyle alıyor, dişleriyle açıyor.', 'rustem_seker'],
      [N, 'Rüstem’i Şahin Reis’e teslim etmeye razı olmuştun. Rüstem şimdi sana bakıyor ve bunu hatırlıyor. Ama başka bir şeyi daha hatırlıyor: kapağı kaldıran sen oldun.', 'rustem_teslim'],
      ['rustem', 'Pencereden indim. Kimse beni almadı. Ben kendim gittim. Ferit’e dedim ki, dayıma her şeyi anlatacağım, bana zarar verirsen. O da dedi ki, gel konuşalım. Konuştuk. Bu da konuşmanın sonu.'],
      ['rustem', 'Kuzum. Bu gemi yarın sabah ambarın iskelesine yanaşacak. Barış sabahı da yanaşmıştı. Beş buçukta. Ben gördüm. Ben o sabah salondaydım, pencereden gördüm. Kimse inanmaz bana.'],
      [N, 'Yukarıdan ayak sesleri. Güverteden salona dönen iki kişi. Zamanın az. Ne yapacaksın?']],
      ipucu: 'Bir adamı karanlıktan çıkarmak, onu bırakmak ya da önce ona soru sormak. Her biri Rüstem’e başka bir borç yükler; ve sana başka bir sır.',
      choices: [
        { t: 'İplerini çöz, iskele tarafındaki lumbuzdan filikaya indir: “Hilmi seni bekliyor.”', to: 'g5r', set: 'rustem_kacirdi', guven: { kadir: +1 } },
        { t: '“Şimdi çıkarsam ikimiz de yanarız. Sabah dayın gelecek. Dayan.”', to: 'g5r', set: 'rustem_birakti', guven: { sahin: +1 } },
        { t: '“Önce söyle: Tahsin kâğıtları kime emanet etti? Hala kim?”', to: 'g5r', set: 'rustem_bilgi', guven: { leyla: +1 } }] },

    g5r: { set: 'vapur', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'İpleri çözüyorsun. Rüstem’in bilekleri kızarmış. Lumbuzun kapağını açıyorsun; aşağıda, vapurun yanında, iskeleye bağlı küçük bir filika sallanıyor. Rüstem bir ayağını pervaza atıyor.', 'rustem_kacirdi'],
      ['rustem', 'Kuzum. Bunu da sana borçlandım. Bu yokuşta sana bu kadar borçlanan olmadı.', 'rustem_kacirdi'],
      [N, 'Filikaya iniyor. Bir şey çatırdıyor; Rüstem’in yüzü buruşuyor, sesini çıkarmıyor. Bileğini tutarak küreğe uzanıyor. Karanlıkta iskelenin ışıklarına doğru, yavaş, yavaş.', 'rustem_kacirdi'],
      [N, 'Rüstem başını sallıyor. “Dayanırım” diyor. “Bütün çocukluğum bunun provasıydı.” Kapağı kapatıyorsun. Aşağıdan ıslık yeniden başlıyor; bu sefer doğru notadan.', 'rustem_birakti'],
      [N, 'Rüstem dudağını ısırıyor. Sonra fısıldıyor. “Vestiyer” diyor. “Tahsin kâğıtları Saniye’ye verdi. Kırk yıldır her şeyi saklayan kadın dedi. Bilmiyordu. Ben de bilmiyordum. Ferit söyledi. Gülerek. Halam benim her şeyi saklar dedi.”', 'rustem_bilgi'],
      ['rustem', 'Hala, kuzum. Saniye kadın onun halası. Kara Cemil’in kız kardeşi. Kırk bir yıldır bizim gazinomuzun kapısında. Kırk bir yıldır.', 'rustem_bilgi'],
      [N, 'Kapağı kapatıyorsun. Ellerin titriyor. Bu sabah sana çay koyan kadın. İki gece önce senin hayatını bir defterle kurtaran kadın.', 'rustem_bilgi'],
      [N, 'Kapağın üstüne bir halat yığını çekiyorsun; olduğu gibi görünsün diye. Ellerinde halatın katran kokusu. Bu kokuyu iskelede ayakkabı boyarken her sabah duyardın. Yıllar sonra aynı koku, başka bir hayatın içinde.'],
      [N, 'Merdivenden yukarı çıkıyorsun. Salona girdiğinde güverte kapısı açılıyor. Ferit giriyor, sonra Leyla. Leyla’nın yanakları rüzgârdan kızarmış. Ya da rüzgârdan değil.']],
      next: 'g6' },

    // ---------- Güverte: küpe ----------
    g6: { set: 'vapur_guverte', mood: 'gece', on: ['ferit', 'leyla'], lines: [
      [N, 'Güvertenin tahtaları ıslak ve kaygan. Halatlar düzgünce sarılmış, cankurtaran simitleri pırıl pırıl. Her şey yerli yerinde; bu vapurda yerinde olmayan tek şey bir yolcu.'],
      [N, 'Pruva. Boğaz karanlık, iki yakada ışıklar. Rüzgâr soğuk ve tuzlu. Leyla küpeştenin demirine yaslanmış. Ferit yanında. Aralarında bir adım. Ya da yarım.', 'guverte_pesinden'],
      [N, 'Güverteye çıktığında Ferit’in sesi rüzgârın içinde bir şey anlatıyor. Bir fotoğraf. Bir kadın. Bir küpe.', 'guverte_pesinden'],
      [N, 'Ferit Leyla’yı salona geri getirmeden önce kahve için seni de güverteye davet ediyor. Pruva. Boğaz karanlık, iki yakada ışıklar. Leyla küpeştenin demirine yaslanmış.', '!guverte_pesinden'],
      ['ferit', 'Bu küpeler. Leyla, bunları annen mi verdi sana?'],
      ['leyla', 'Annem. Ona da dedem vermiş. Gelin olduğu gün.'],
      [N, 'Ferit elini kaldırıp Leyla’nın kulağına doğru uzatıyor. Dokunmuyor. Parmağı küpenin bir parmak uzağında duruyor.'],
      ['ferit', 'Babamın sandığında bir fotoğraf vardı. Mualla Hanım, sahnede, son gece. Kulaklarında bu küpeler. Bu kıvrımlar, bu küçük taş. Ben onları bin kere gördüm. Fotoğraf bizim evin tek fotoğrafıydı.'],
      ['ferit', 'Mualla Hanım o gece küpelerini Hüsnü Reis’e bırakmış. Bir teşekkür. Bir hatıra. Dedenin yanında. Kehribar gecesinin hatırası.'],
      [N, 'Rüzgâr Leyla’nın saçlarını yüzüne savuruyor. Leyla saçlarını çekmiyor. Yüzünün yarısı saçlarının arkasında; Ferit yalnızca öbür yarısını görüyor.'],
      ['leyla', 'Annem hiç söylemedi. Dedem vermiş dedi. Dedem bir şarkıcının küpelerini neden gelinine verir? Bunu hiç sormadım. Kimse bu ailede bir şeyi sormaz. Herkes bir şeyi taşır.'],
      [N, 'Leyla’nın eli kulağına gidiyor. Küpeyi tutuyor. Bir hafta Cevdet’in yuvasında kalan küpe. Cevdet onu neden almıştı? Parlak olduğu için mi? Yoksa tanıdığı için mi?'],
      [N, 'Karnişten indirdiğin küpeyi gece Leyla’nın kulağına sen takmıştın. Mualla Hanım’ın küpesini. Kırk bir yıl sonra.', 'kupe_takti'],
      [N, 'Ferit’in parmağı hâlâ havada, Leyla’nın kulağının bir parmak uzağında. Leyla kıpırdamıyor; donmuş. Ne yapacaksın?']],
      ipucu: 'Bir adam bir kadının kulağına, onun ailesinin hikâyesini fısıldıyor. Araya girmek, onu oradan almak ya da izlemek: her biri Leyla’ya bu gecenin kimin gecesi olduğunu söyler.',
      choices: [
        { t: 'Ferit’in bileğini kavra, indir: “Küpeye dokunma.”', to: 'g6r', set: 'ferite_dur', guven: { kadir: +1, leyla: +1 } },
        { t: 'Leyla’nın elini tut, onu pruvadan uzaklaştır: “Üşüdün. Gel.”', to: 'g6r', set: 'leylayi_aldi', guven: { leyla: +1 } },
        { t: 'Kıpırdama; Ferit’in yüzünü izle, neye baktığını', to: 'g6r', set: 'sessiz_izle', guven: { sahin: +1 } }] },

    g6r: { set: 'vapur_guverte', mood: 'gece', on: ['ferit', 'leyla'], lines: [
      [N, 'Ferit’in bileğini kavrıyorsun. İnce, yumuşak, hiç ağır bir şey kaldırmamış bir bilek. İndiriyorsun. Ferit direnmiyor. Ama gözleri seninkilerde, uzun, çok uzun.', 'ferite_dur'],
      ['ferit', 'Babanız size iyi öğretmiş. Bir şeyin sahibi olmadan ona el uzatanın bileği tutulur. Babamın bileğini kimse tutmadı. Ben tutuyorum şimdi. Kırk bir yıldır.', 'ferite_dur'],
      [N, 'Leyla elini sana uzatmadan önce sen uzanıyorsun. Parmakları buz gibi. Pruvadan çekiyorsun. Leyla dönüp Ferit’e bakmıyor. Yalnızca sana dayanıyor; vapurun sallantısından mı, başka bir şeyden mi.', 'leylayi_aldi'],
      [N, 'Ferit arkanızdan güverteye kalıyor. Bir kâğıt katlıyor; rüzgârda zor katlanıyor ama katlıyor. Bir kayık. Denize bırakıyor.', 'leylayi_aldi'],
      [N, 'Ferit’in yüzünü izliyorsun. Küpeye değil, Leyla’nın yüzüne bakıyor. Uzun. Bir kadının yüzünde başka bir kadını arayan bir adamın bakışı. Leyla’yı görmüyor bile. Mualla’yı görüyor.', 'sessiz_izle'],
      [N, 'Sonra Ferit elini indiriyor. Yüzünde bir şey kapanıyor; bir sandığın kapağı gibi. Döndüğünde seni görüyor ve gülümsüyor. Seni bütün zaman orada sanıyormuş gibi.', 'sessiz_izle'],
      [N, 'Vapurun bacasından bir kıvılcım çıkıyor, karanlıkta bir an parlıyor, sonra sönüyor. Leyla’nın gözü onu izliyor. Üç gün önce bir ambarın çatısından aynı kıvılcımlar uçmuştu. Omuzları kalkıyor.'],
      [N, 'Leyla salona iniyor. Kapıda durup sana bakıyor; bir şey söylemiyor ama gözleri “acele et” diyor. Pruvada Ferit ve sen kalıyorsunuz.']],
      next: 'g7' },

    // ---------- Pruva: teklif ----------
    g7: { set: 'vapur_guverte', mood: 'gece', on: ['ferit'], lines: [
      [N, 'Rüzgâr dönüyor. Vapur demir alanaktan yavaşça dönüp iskelenin ışıklarına burnunu çeviriyor. Yemek bitti. Dönüş başladı.'],
      [N, 'Ferit küpeşteye yaslanıyor. Cebinden bir kesme şeker çıkarıyor; kâğıdında mavi dümen. Açmıyor. Avucunda çeviriyor.'],
      [N, 'Aynı şeker. Saniye Hanım’ın tezgâhındaki. Cebindeki kâğıdın eşi.', 'seker_alindi'],
      ['ferit', 'Size açık konuşayım. Ben kâtip değilim, uzun konuşmam. Sizin cebinizde bir maça kızı var. Kadir Bey verdi. Ya da Rüstem bıraktı; hangisi, fark etmez.'],
      ['ferit', 'Dört gün sonra masa kurulacak. Ezan okunurken siz o kâğıdı masaya koyacaksınız. Diyeceksiniz ki, bu masada barış bir hileyle başladı. Kırk bir yıl önce Kadir’in tırnağıyla.'],
      ['ferit', 'Barış bozulur. Ambarın yeri zaten benim; kâğıtta yazıyor. Tespihi kimin aldığı kimsenin umurunda olmaz. Kadir Bey emekli olur. Şahin Bey kızını Avrupa’ya geri gönderir.'],
      ['ferit', 'Siz de bu vapurun kaptan köşkünde bir oda. Bir maaş. Bir isim. Ayakkabı boyacısının oğlu değil, Körfez’in adamı.'],
      [N, 'Ferit bunu söylerken sesi hiç yükselmiyor. Bir vapur tarifesini okur gibi. Saat, iskele, varış. Her şey yerli yerinde; senin hayatın bile bir satır.'],
      ['ferit', 'Kadir Bey size bir ceviz verdi. Biliyorum. Bütün semt biliyor. Bir ceviz. Ben size bir vapur veriyorum. Bir cevizle bir vapuru tartın.'],
      [N, 'Ferit şekeri sana uzatıyor. Kâğıdıyla. Bir pazarlığın mührü gibi.'],
      [N, 'Dün senin önüne bir kâğıt kayık koymuştu, sen de cebine almıştın. Ferit bunu hatırlıyor; sana bir sözü tutacak adama bakar gibi bakıyor.', 'ferit_kayik'],
      [N, 'Dün kâğıt kayığını parmağınla ezmiştin. Ferit bunu hatırlıyor. Şekeri uzatırken eli bu sefer temkinli; ezilmeye hazır.', 'ferit_ret'],
      [N, 'Kadir Baba bu sabah “kimseye verme” demişti. Ferit şimdi o kâğıdı istiyor. Senin cebinde. Senin göğsünün üstünde.', 'kadirin_gozu'],
      [N, 'Belinin arkasında tabancanın ağırlığı. Ferit’in gözü bir an ceketinin eteğine iniyor. Görüyor mu? Gülümsemesi değişmiyor. Ama bir adım geri çekiliyor; küçük, kibar bir adım.', 'silahli'],
      [N, 'Cebinde bir avuç leblebi. Elini cebine sokunca parmaklarının arasında tıkırdıyor. Ferit’in kaşı bir an kalkıyor; bu sesi tanımıyor. Bir pazarlığın ortasında leblebi sesi.', 'cevdet_dost'],
      [N, 'Kıyı yaklaşıyor. İskelenin lambaları. Bir de yanmış ambarın karaltısı. Ne yapacaksın?']],
      ipucu: 'Bir kâğıdın fiyatını soran adam, aslında senin fiyatını soruyor. Saklamak, vermek ya da satıyormuş gibi yapmak: her biri dört gün sonra o masada başka bir eli güçlendirir.',
      choices: [
        { t: 'Şekeri alma: “O kâğıt bende kalacak Ferit Bey. Masaya ben karar veririm.”', to: 'g7r', set: 'karti_sakladi', guven: { kadir: +1 } },
        { t: 'Maça kızını cebinden çıkar, Ferit’in avucuna bırak', to: 'g7r', set: 'karti_verdi', guven: { kadir: -2, sahin: +1 } },
        { t: 'Şekeri al, gülümse: “Dört gün düşüneyim. Masada görürsünüz.”', to: 'g7r', set: ['ferit_blof', 'blofcu'], guven: { sahin: -1, kadir: +1 } }] },

    g7r: { set: 'vapur_guverte', mood: 'gece', on: ['ferit'], lines: [
      [N, 'Ferit şekeri geri cebine koyuyor. “Masaya siz karar verirsiniz” diyor. “Güzel. Masaya karar veren adamı severim. Babam da öyleydi. Kaybedene kadar.”', 'karti_sakladi'],
      [N, 'Maça kızını avucuna bırakıyorsun. Ferit onu ışığa tutuyor. Köşedeki çentiği başparmağıyla yokluyor; bir yaraya dokunur gibi. Sonra ceketinin iç cebine koyuyor.', 'karti_verdi'],
      ['ferit', 'Babam rahat uyusun. Kırk bir yıl. Teşekkür ederim. Dört gün sonra masada bunu siz söyleyeceksiniz; kâğıt bende dursun ama ağız sizin.', 'karti_verdi'],
      [N, 'Ama cebin boş değil. Kâğıdın yerinde bir ağırlık hâlâ duruyor. Kadir Baba’nın “kimseye verme” sesi.', 'karti_verdi'],
      [N, 'Şekeri alıyorsun. Gülümsüyorsun. Ferit de gülümsüyor. İki kişi aynı anda yalan söylüyor ve ikisi de bunu biliyor. Ferit başını eğip “Dört gün” diyor. İnanıyor mu? Bilmiyorsun. Sen de bilmiyorsun.', 'ferit_blof'],
      [N, 'Ferit küpeşteden ayrılıp köprü üstüne doğru bakıyor. Bir şey söylüyor; kaptana mı, rüzgâra mı. Sonra yeniden sana dönüyor. Yüzü yine nazik, yine sabırlı. Bir çocuğa bir şeyi ikinci kez anlatan bir yüz.'],
      [N, 'Bu yüzü bir yerden tanıyorsun. Hayır, bu sesi. Dün gece vestiyerin karanlığında, bir telefonun öbür ucunda konuşan ses. Sabırla insanı boğan ses.'],
      [N, 'Vapur iskeleye yanaşıyor. Ama semtin iskelesine değil. Yüz adım ötesine. Yanmış ambarın iskelesine. Kaptan bunu Ferit’e sormadan yapıyor; Ferit kaşlarını çatıyor.'],
      [N, 'Kaptan köprü üstünden aşağı bakıyor. Sana. Bir şey diyor gibi; dudakları kıpırdamıyor.']],
      next: 'g8' },

    // ---------- İskele: iki reis ----------
    g8: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'leyla'], son: true, lines: [
      [N, 'Motor makinesinin sesi değişiyor. Vapur yavaşlıyor. Güvertede iki tayfa halat hazırlıyor; biri senin yüzüne bakıp hemen gözünü kaçırıyor. Bu iskeleye üç gün önce de halat attılar mı?'],
      [N, 'Halat atılıyor. Yanmış ambarın iskelesi. Tahtalar kararmış, yer yer çökük. Komiser’in mendili hâlâ ambarın kapısındaki ipte; rüzgârda bir beyaz bayrak gibi sallanıyor.'],
      [N, 'Kaptan halatı attırırken köprü üstünden bir kez daha bakıyor. Bu iskeleye yanaşmayı kimse ona söylemedi. Barış sabahı da kimse söylememişti belki. Belki o sabah da yalnızca emir almıştı. Bu gece emir almadan yanaştı.'],
      [N, 'Ve iskelenin ucunda, kararmış tahtaların üstünde, iki adam. Yan yana. Arabalarından uzakta. Adamlarından uzakta. Yalnız.'],
      [N, 'Kadir Baba. Şahin Reis. Aralarında bir adım. Yirmi yılın en kısa adımı.'],
      [N, 'İkisi de vapura bakıyor. Ferit küpeşteye yaslanmış, onlara bakıyor. Bir süre kimse konuşmuyor. Vapurun makinesi homurdanıyor. Kül kokusu, mazot kokusu, deniz.'],
      [N, 'Filikadan inen Rüstem iskelenin dibinde, bileğini tutarak oturuyor. Hilmi yanında. Kadir Baba yeğenine bakmıyor; ama yeğeninin tarafında duruyor.', 'rustem_kacirdi'],
      [N, 'Ferit’in gözü bir an iskelenin dibine, filikaya kayıyor. Boş. Sonra sana. Gülümsemiyor.', 'rustem_kacirdi'],
      [N, 'Vapurun karnında hâlâ biri ıslık çalıyor. Buradan duyulmuyor. Ama sen biliyorsun.', 'rustem_birakti'],
      [N, 'Cebinde maça kızı yok. Ferit’in cebinde. Kadir Baba’nın gözleri bir an senin göğsüne, iç cebinin olduğu yere gidiyor. Bilmiyor. Ama biliyor gibi.', 'karti_verdi'],
      [N, 'İç cebinde poliçenin katlı sayfası. Kalbinin üstünde bir rakam.', 'kamara'],
      [N, 'Leyla senden önce iniyor iskeleye. Babasının yanına gitmiyor. İskelenin ortasında duruyor; iki adamla vapurun arasında.'],
      ['sahin', 'Leyla. Sen arabaya geç. Bu konuşma senin değil.'],
      ['leyla', 'Her şey benim baba. Küpelerim bile. Bu gece öğrendim.'],
      [N, 'Rüzgâr Leyla’nın paltosunu açıyor. Altında lacivert elbise, kulaklarında iki küpe. İskelenin lambası ikisini birden yakalıyor. Kadir Baba bu ışığı görüyor.'],
      [N, 'Şahin Reis’in yüzünde bir şey kıpırdıyor. Kadir Baba başını çeviriyor; Şahin Reis’e değil, Leyla’nın kulağına. Küpeye. Yaşlı gözleri bir an kapanıyor.'],
      [N, 'Ferit vapurdan inmiyor. Yalnızca şapkasını kaldırıyor. İki reise. Babasının kaybettiği iki adama. Sonra vapur geri çekiliyor; makine homurdanıyor, su köpürüyor.'],
      [N, 'Vapurun ışıkları denizin üstünde uzun, titrek çizgiler çiziyor. Sonra çizgiler kısalıyor. Sonra yalnızca bir nokta. İskelede kimse kıpırdamıyor; herkes o noktanın kaybolmasını bekliyor.'],
      [N, 'Beyaz Körfez uzaklaşırken iki reis hâlâ yan yana. Kadir Baba cebinden tek cevizini çıkarıyor. Şahin Reis yüzüğünü çeviriyor. Sonra ikisi aynı anda sana dönüyor.'],
      [N, 'Kadir Baba’nın arabası iskelenin başında. Şahin Reis’in arabası da. Şoförler arabaların içinde, motorlar kapalı. İki araba aynı tarafa park edilmiş. Bu semtte bu ilk kez oluyor.'],
      [N, 'Leyla bir an sana bakıyor. Bu gece vapurda olanların hepsi gözlerinde. Küpeler, fotoğraf, bir kadının hikâyesi. Sana bakarken bir şey soruyor; cevabını beklemeden başını çeviriyor.'],
      ['kadir', 'Gel {evlat}. Yirmi yıl önceki geceyi bu gece ikimiz anlatacağız. Bir kere. Bir daha anlatmayız.'],
      ['sahin', 'Ama önce sen bize anlat. O vapurda ne gördün? Hepsini. Hiçbirini eksik bırakmadan.'],
      [N, 'Ambarın kapısındaki mendil rüzgârda bir kere daha sallanıyor. Dört gün kaldı. İki reis bekliyor. Neyi anlatacaksın, neyi saklayacaksın?']],
      gelecek: 'Gelecek bölümde: iki reis yirmi yıl önceki geceyi yanmış ambarın içinde anlatıyor; ambarın zemininde iki anahtarla açılan boş bir kasa ve kül olmamış bir mektup parçası çıkıyor. Ve Leyla ilk kez sana kapıyı kapatıyor.' }
  }
};
