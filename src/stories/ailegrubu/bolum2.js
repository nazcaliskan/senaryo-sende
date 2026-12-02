import { N } from '../_ortak.js';

// Aile Grubu · Bölüm 2: "Bayram Ziyareti"
// Bayram öğleden sonrası, Kuzguncuk. Anneannenin evinin bahçe parmaklığında küçük bir "Satılık" levhası. Dünürler geliyor:
// Sevim Hanım canlı yayında, Onur ve yedi yıl sonra Ege. Alaz bayram aile portresi için gelir. Arda gruba yanlış mesaj atar
// ("Defterim"). Anneanne alt kattaki çarşaflı odayı gösterir. Okey masasında hile. Akşam Kuzguncuk iskelesinde Ege.
//
// EV SAHNESİ NOTU: anneannenin evinin dışı, bahçesi ve kapı önü 'kuzguncuk'; alt kattaki kapalı oda 'kuzguncuk_oda'.
// Mekânlar: kuzguncuk, kuzguncuk_oda, iskele.
// YENİ KARAKTERLER (index.js cast): turgut (Turgut Dayı), sevim (Sevim Hanım, Onur ile Ege'nin annesi).
// Önceki bölümden okunan bayraklar: firin, baba_kizgin, firin_sir, anneye_goster, sessize_al, anneanne_ara, selin_yaz,
//   sabahi_bekle, polaroid_al, polaroid_alaz, ege_sor, ege_umursama, selin_bak, arda_sir, koz_arda, oy_fethi, baba_konussun.
// Bu bölümün bayrakları:
//   tabela_sok / tabela_sor / dayi_sor            parmaklıktaki satılık levhası
//   ege_el / ege_saril / ege_sakasi               yedi yıl sonra kapıda Ege
//   kare_ege / kare_alaz / kare_anneanne          bayram portresinde nerede durdun
//   arda_kurtar / arda_kendi / arda_ifsa          Arda'nın yanlış mesajı (arda_ifsa: karanlık son yolunun kozu)
//   satma / sen_bilirsin / bizimle_yasa           anneannenin sorusu
//   hile_ortak / hile_yakala / hile_sus           okey masasında anneannenin hilesi
//   alaz_eski / alaz_ters / alaz_bakis            Alaz'ın gösterdiği kare
//   cemil_engel / cemil_haber / cemil_korkut      emlakçı alt katta (b7c)
//   ege_korktum / ege_sen_gittin / ege_gecmis     iskelede "Neden Görüldü?"
//   anneanne_kal / eve_don / son_vapur            gecenin sonu

export const cast = {};

export const bolum2 = {
  start: 'b0',
  nodes: {
    b0: { set: 'kuzguncuk', bolum: 'Bölüm 2 · Bayram Ziyareti', on: ['anne', 'baba', 'selin'], lines: [
      [N, 'Bayramın ilk günü, öğleden sonra üç. Kuzguncuk yokuşunun dibindesin ve anneannenin evinin bahçe parmaklığında, yeni, kırmızı, küçük bir levha var: Satılık.'],
      [N, 'Levha bir mandalla tutturulmuş. Çamaşır mandalıyla. Anneannenin kendi mandalıyla. Turgut Dayı levhayı astığında bile anneannenin mandalını kullanmış.'],
      [N, 'Yokuş arnavut kaldırımı, bayram kalabalığı. Kapı önlerinde ayakkabısını yeni giymiş çocuklar, ellerinde harçlık zarfları. Bir ev penceresinden kolonya kokusu, bir başkasından kızarmış et kokusu.'],
      [N, 'Ailen yokuşu tırmanıyor. Önde annen, elinde bir buket karanfil. Arkasında Selin, elinde bir tablo yok, telefonunda var. Arda en arkada, kulaklığı takılı, bir şey dinlemiyor. Baban ortada, kucağında baklava tepsisi.'],
      [N, 'Tepsiyi taşırken babanın kolları kendi kollarının ağırlığını bilir gibi duruyor. Bu tepsiyi sabah dörtte sen de gördün; şerbetini sen de döktün. Elinin üstünde hâlâ hafif bir yanık var, fırın kapağından.', 'firin'],
      [N, 'Baban sabahtan beri sana tek kelime söylemedi. Ama yokuşun başında tepsiyi bir an sana uzattı: “Tut, nefesim.” Tuttun. Bu bir barıştır, ya da barışın provası.', 'baba_kizgin'],
      [N, 'Baban yokuşu çıkarken bir kez arkasına, sana bakıyor. Fırının camından seni gördü mü? Hâlâ bilmiyorsun. Sormuyor. Sen de sormuyorsun.', 'firin_sir'],
      [N, 'Annen sabahtan beri babanla konuşuyor. Ama yalnızca gerektiği kadar. “Tepsiyi düz tut.” “Basamak var.” “Bıyığında şerbet var.” Kırgınlığın da bir yönetmeliği var bu evde.', 'anneye_goster'],
      [N, 'Annen telefonuna sabah bakmış. Sessize alınmış kırk yedi mesajı ve anneannenin gece sesli mesajını ardı ardına okumuş, dinlemiş. Kimin sessize aldığını sormadı. Sormaması sormasından ağır.', 'sessize_al'],
      [N, 'Dün gece anneannenle telefonda konuştun. Anneannen “Baklava getirin” demişti. Getirdiniz. Şimdi sıra öbür sözünde: “Konuşuruz.”', 'anneanne_ara'],
      [N, 'Selin yokuşta yanına sokuluyor. “Tablodaki satır hâlâ açık” diyor. “Kriz iki. Anneanne. Bugün kapatacağız.” Sesi kararlı, eli titrek.', 'selin_yaz'],
      [N, 'Sabah herkes anneannenin mesajını birlikte dinledi. Annen telefonu masaya koyup üç dakika hiçbir şey söylemedi. Sonra karanfil almaya çıktı. Karanfilleri iki kez saydı.', 'sabahi_bekle'],
      [N, 'Kapıda anneannen. Bayram için saçını mavi bir taraka toplamış, yakasına bir broş takmış. Elinde kolonya şişesi. Kapıyı herkese açıyor, sana gelince bir an duruyor.'],
      [N, 'Kapının yanında, ayakkabılığın üstünde, bir sıra terlik dizili. Her bayram aynı terlikler: misafir terliği. Her birinin topuğuna anneannen kendi eliyle bir renk iplik dikmiş. Seninki yeşil. Hâlâ yeşil. Ayağına küçük artık.'],
      ['anneanne', 'Gel bakayım. Ver elini. Kolonya. Öbür elini de ver. Sen hep tek elini verirsin.'],
      [N, 'Elini öpüyorsun. Elinin üstü ince, kâğıt gibi, ama tutuşu sıkı. Kolonya limon değil, tütün kokuyor. Dedenin kolonyası. Hâlâ aynı şişeden döküyor, otuz yıldır, sanki bitmiyormuş gibi.'],
      [N, 'Annen levhaya bakıyor. Anneannen annenin baktığı yere bakıyor. İkisi de bir şey söylemiyor. Anneannen “Girin, çay demlendi” diyor ve içeri giriyor. Kapıyı açık bırakıyor. Levha parmaklıkta, mandalında, hafif rüzgârda sallanıyor. Ne yapacaksın?']],
      ipucu: 'Bir levhayı sökmek kolaydır; neden asıldığını sormak zordur. Bugün bu evde kimin söz sahibi olduğunu ilk sen belirleyeceksin.',
      choices: [
        { t: 'Levhayı mandalından çıkar, katla ve cebine koy', to: 'b1', set: 'tabela_sok', toast: 'Mandal parmaklıkta kaldı.' },
        { t: 'Dokunma. İçeride anneanneye sor.', to: 'b1', set: 'tabela_sor', guven: { selin: +1 }, toast: 'Selin başıyla onayladı.' },
        { t: 'Turgut Dayı gelince ona sor', to: 'b1', set: 'dayi_sor', toast: 'Levha rüzgârda bir kez döndü.' }] },

    b1: { set: 'kuzguncuk', on: ['turgut', 'anneanne', 'anne'], lines: [
      [N, 'Levhayı mandaldan çıkarıyorsun. Kâğıt plastik kaplı, sert. Dörde katlıyorsun, beşe katlanmıyor. Cebine sokuyorsun; köşesi cepten taşıyor. Mandal parmaklıkta tek başına sallanıyor.', 'tabela_sok'],
      [N, 'İçeri giriyorsun. Anneannen çayları dolduruyor. “Anneanne, kapıdaki levha” diye başlıyorsun. Anneannen demliği bırakmıyor. “Hangi levha?” diyor. “Benim gözüm levha görmez.”', 'tabela_sor'],
      [N, 'Levhayı yerinde bırakıyorsun. Turgut Dayı’nın gelmesini beklemek için bahçe kapısının yanındaki taşa oturuyorsun. Taş ılık. Bu taşta yedi yaşında kaç kez oturduğunu sayamazsın.', 'dayi_sor'],
      [N, 'Anneannenin bahçesi. Erik ağacı çiçekte; beyaz, küçük, tozlu. Ağacın gövdesindeki çivide eski, paslı, kenarı ezik bir kova asılı. Hâlâ orada. Kovanın içinde bir kuş yuvası var.'],
      [N, 'Bahçeye bir masa kurulmuş, üstüne dantelli bir örtü. Örtünün kenarı kahve lekeli, ama bayram örtüsü bu; her yıl aynı leke, aynı köşede. Leke de bayramın bir parçası.'],
      [N, 'Masada her şey yerli yerinde. Bir tabak un kurabiyesi, bir tabak cevizli kurabiye, bir kâse lokum, ortada babanın baklavası. Anneannen baklavaya bakıp burnunu yaklaştırıyor. “Bu bakkal baklavası değil” diyor. Baban bıyığını sıvazlıyor. Annen başka yöne bakıyor.'],
      [N, 'Anneannen baklavadan bir dilim alıp ağzına atıyor. Çiğniyor. Gözlerini kapatıyor. “Zafer’in fırını” diyor. “Bunu kırk yıl sonra yedim.” Kimse bir şey söylemiyor. Annen yalnızca bir kez, çok hafif, babanın koluna dokunuyor.'],
      [N, 'Kapı gıcırdıyor. Turgut Dayı. Gri ceket, kırmızı kravat, kolunun altında bir kutu lokum. Yanında takım elbiseli, ince bıyıklı, telefonunu hiç elinden bırakmayan bir adam.'],
      ['turgut', 'Bayramınız kutlu olsun! Anne, elini öpeyim. Bu Cemil Bey. Arkadaşım. Bayram ziyaretine geldi. Sadece bayram ziyareti. Değil mi Cemil?'],
      [N, 'Cemil Bey anneannenin elini öpüyor. Sonra başını kaldırıp evin saçaklarına, pencere pervazlarına, merdivenlere bakıyor. Bayram ziyaretine gelen biri tavana bakmaz.'],
      [N, 'Turgut Dayı parmaklığa bakıyor. Levha yok. Kaşları iniyor. Sana bakıyor, sonra cebinden taşan kırmızı köşeye. Bir şey diyecek; annen araya giriyor: “Turgut, çay mı kahve mi?” Dayı çay diyor. Gözleri hâlâ cebinde.', 'tabela_sok'],
      [N, 'Dayın oturur oturmaz yanına gidiyorsun. “Dayı, levha senin mi?” Dayı lokum kutusunu açıyor, sana bir lokum uzatıyor. “Ağzın tatlansın” diyor. “Bu ev büyüklerin işi. Bu ev bir ağırlık. Annem tek başına merdiven çıkamıyor.” Lokumu alıyorsun. Cevap almadın.', 'dayi_sor'],
      ['anneanne', 'Turgut. Cemil Bey’i içeri al. Ama alt kata indirme. Alt kat kapalı. Bayram günü çarşaf kaldırılmaz.'],
      [N, 'Bu cümle bir izin mi, bir yasak mı, kimse anlamıyor. Annen karanfilleri bir vazoya koyuyor. Vazo kristal, ağzı çatlak. Annen çatlak yanını duvara çeviriyor.'],
      [N, 'Sonra yokuşun aşağısından bir ses geliyor. Yüksek, neşeli, telefona konuşan bir ses: “Evet canlar, şu an Kuzguncuk’tayız, dünürlere bayram ziyareti, bakın ne güzel bir yokuş!”'],
      [N, 'Sevim Hanım. Onur’un annesi. Telefonunu bir çubuğun ucuna takmış, kendini ve arkasındaki yokuşu çekiyor. Arkasında Onur, iki elinde iki kutu çikolata, burnunda mendil.'],
      [N, 'Ve en arkada, yokuşun ortasında durup evlere bakan, sırtında bir çanta, boynunda büyük, siyah bir kulaklık olan biri. Saçı kısalmış. Omuzları genişlemiş. Ama yürürken sol ayağını hafif içe basması aynı.'],
      [N, 'Ege kapıya geliyor. Elinde küçük, kırmızı kurdeleli bir kutu bayram şekeri. Bahçe kapısının önünde, levhanın asılı olduğu ya da artık asılı olmadığı yerde duruyor. Seni görüyor. Yedi yıl. İki metre. Ne yapacaksın?']],
      ipucu: 'İlk dokunuş, yedi yılın nasıl kapanacağını belirler. Bir el, bir sarılma ya da bir şaka; her biri farklı bir kapı açar.',
      choices: [
        { t: 'Elini uzat: “Hoş geldin, Ege.”', to: 'b2', set: 'ege_el', toast: 'Ege elini tuttu. Bıraktı. Sonra yine tuttu.' },
        { t: 'Hiçbir şey söylemeden sarıl', to: 'b2', set: 'ege_saril', guven: { ege: +1 }, toast: 'Bayram şekeri kutusu yere düştü.' },
        { t: '“Görüldü.” de ve gülümse', to: 'b2', set: 'ege_sakasi', guven: { ege: +1 }, toast: 'Ege kahkahayı tutamadı.' }] },

    b2: { set: 'kuzguncuk', on: ['ege', 'sevim', 'alaz'], lines: [
      [N, 'Elini uzatıyorsun. Ege elini tutuyor. Sıkıyor, bırakıyor. Sonra bırakmanın yanlış olduğunu düşünmüş gibi yeniden tutuyor ve ikinci kez bırakmıyor. Sevim Hanım’ın telefonu her şeyi çekiyor.', 'ege_el'],
      [N, 'Sarılıyorsun. Kutu yere düşüyor, şekerler arnavut kaldırımına saçılıyor, yokuşun aşağısına doğru yuvarlanıyor. Ege kollarını önce açmıyor, sonra açıyor. Kulaklığı ikinizin arasında kalıyor. Ses gelmiyor ama boynuna soğuk değiyor.', 'ege_saril'],
      [N, '“Görüldü” diyorsun. Ege bir an donup kalıyor. Sonra kahkaha atıyor; lisede kantinde attığı o kahkaha, yarısı burnundan. “Hâlâ aynı” diyor. “Hiç değişmemişsin. Tamam. Bunu hak ettim.”', 'ege_sakasi'],
      ['ege', 'Selam. Bayramın kutlu olsun. Annem bu kutuyu seçti. Ben olsam lokum alırdım. Sen lokum sevmezdin. Ama annem dinlemedi.'],
      [N, 'Sesi kalınlaşmış. Ama cümlelerinin sonunu hâlâ yukarı kaldırıyor, her şey bir soruymuş gibi. Lisede öğretmenler buna kızardı. Sen bayılırdın.'],
      [N, 'Lokum sevmediğini hatırlıyor. Yedi yıldır kimse bunu hatırlamadı; anneannen bile her bayram sana lokum uzatır. Bunu hatırlaması seni kızdırıyor. Neden kızdırdığını bilmiyorsun.'],
      [N, 'Sabah on birde indi. Saati ezberlemiştin. Saat on biri geçerken telefonuna bakmamak için telefonunu çekmeceye koymuştun. On biri on geçe çekmeceyi açmıştın.', 'ege_sor'],
      [N, 'Sevim Hanım telefonunu çubuğuyla birlikte sana uzatıyor. “Canlar, bu da gelin hanımın kardeşi! Bakın ne güzel! Ege, sen bu çocuğu tanırsın, değil mi? Aynı liseydiniz!” Ege “Tanırım anne” diyor. Kulakları kızarıyor.'],
      [N, 'Ekranda kalpler yükseliyor. Kırk iki kişi izliyor. Biri yazıyor: “Bunlar sevgili miydi?” Sevim Hanım okumuyor. Sen okuyorsun. Ege de okuyor.'],
      [N, 'Onur yokuşu en son çıkıyor, nefes nefese, çikolata kutularını annene uzatıyor. “Efendim, bayramınız mübarek olsun efendim.” Sonra bahçede dolaşan anneannenin kedisini görüyor ve mendilini çıkarıyor. Kedi onu seviyor. Kediler alerjisi olanları hep sever.'],
      [N, 'Ege annesinin telefonunun önünden çekilip senin yanına geliyor. Alçak sesle “Özür dilerim” diyor. “Annem yedi yıldır kimseyi canlı yayından esirgemedi. Bir kere babamın ameliyatını da yayınladı. Doktor el salladı.”'],
      [N, 'Selin bahçenin öbür ucundan sana bakıyor. Kalem kapağı ağzında. Kafede yaptığı gibi bakışını kaçırmıyor bu sefer; ama gözlerinde bir şey var, bir özür gibi, bir uyarı gibi.', 'selin_bak'],
      [N, 'Kapı bir daha gıcırdıyor. Bu sefer gelen biri kapıyı ayağıyla itip açıyor, çünkü iki eli dolu: bir elinde üçayak, öbüründe bir paket simit. Boynunda iki makine.'],
      ['alaz', 'Bayramınız mübarek! Selin Hanım’ın tablosunda bugün bir satır var: bayram aile portresi, saat dört. Saat dörde iki var. Ben erkenciyim. Bu bir ilk.'],
      [N, 'Alaz anneannenin elini öpüyor. Anneannen ona da kolonya döküyor; iki eline. Alaz kokluyor, gözlerini kapatıyor, “Rize’de bizim dede de bunu sürerdi” diyor. Anneannen onu o anda seviyor.'],
      [N, 'Fethi Bey’in önerisiyle geldiğini söylüyor Alaz anneannene. “Fethi Abi dedi ki, bu ailenin fotoğrafını çekersen gözlerini kapalı çekme.” Annen bunu duyup babana bakıyor, ilk kez bugün gülüyor.', 'oy_fethi'],
      [N, 'Alaz sana göz kırpıyor. Sonra cüzdanına bakıyor; senin cüzdanına, cebinden taşan köşesine. İçinde onun çektiği fotoğraf. Bunu bildiğini bildiğini biliyorsun.', 'polaroid_al'],
      [N, 'Alaz ceketinin iç cebine bir kez dokunuyor. Fotoğraf hâlâ orada. Sonra Ege’ye, sonra sana bakıyor. Sonra üçayağı açarken parmağını sıkıştırıyor.', 'polaroid_alaz'],
      [N, 'Alaz üçayağı erik ağacının önüne kuruyor. Herkesi diziyor: oturanlar önde, ayaktakiler arkada. Anneanne ortada, tahta sandalyesinde. Dünürler sağda, ev sahipleri solda. Sevim Hanım hâlâ canlı yayında.'],
      [N, 'Alaz herkesi dizerken konuşmayı hiç kesmiyor. Babana “Bıyığınız kadrajın yıldızı” diyor. Annene “Siz biraz sola, ışık sizi seviyor” diyor. Turgut Dayı’ya “Kravatınızı gevşetin, bayram bu, ihale değil” diyor. Turgut Dayı kravatını gevşetiyor; ilk kez bugün biri ona bir şey söyletmiş.'],
      [N, 'Arda’ya geldiğinde Alaz bir an duruyor, Arda’nın kulaklığına bakıyor, sonra kendi boynundaki makinenin kayışını gösteriyor. “İkimizin de boynunda bir şey var” diyor. “Seninki dinler, benimki görür.” Arda ilk kez bugün gülüyor.'],
      ['alaz', 'Bir kişi eksik. Gelin hanımın kardeşi! Siz nerede duruyorsunuz? Ben yer gösteririm ama siz seçerseniz daha doğal olur. Doğal fotoğraf pahalıdır.'],
      [N, 'Ege arka sırada, kenarda bir boşluk bırakmış. Alaz’ın makinesinin yanında, kadrajın dışında, ikinci bir üçayak için yer var. Anneannenin sandalyesinin yanında da bir tabure. Nerede duracaksın?']],
      ipucu: 'Bir aile fotoğrafında durduğun yer yıllarca duvarda asılı kalır. Ama kimin yanında durduğunu en çok, yanında durduğun kişi hatırlar.',
      choices: [
        { t: 'Ege’nin bıraktığı boşluğa geç', to: 'b3', set: 'kare_ege', guven: { ege: +1 }, toast: 'Ege bir adım yana kaydı. Yer açtı.' },
        { t: 'Kadrajın dışında kal: “Ben Alaz’a yardım edeyim.”', to: 'b3', set: 'kare_alaz', guven: { alaz: +1 }, toast: 'Alaz sana uzaktan kumandayı verdi.' },
        { t: 'Anneannenin yanındaki tabureye otur', to: 'b3', set: 'kare_anneanne', guven: { selin: +1 }, toast: 'Anneannen elini dizine koydu.' }] },

    b3: { set: 'kuzguncuk', on: ['arda', 'alaz', 'selin'], lines: [
      [N, 'Ege’nin bıraktığı boşluğa geçiyorsun. Omuzlarınız değmiyor. Ama aranızdaki bir parmaklık boşlukta lise bahçesinin bütün havası var. Ege kulaklığını boynundan çıkarıp elinde tutuyor; kadraja girmesin diye. Ya da elleri boş kalmasın diye.', 'kare_ege'],
      [N, 'Alaz sana bir uzaktan kumanda veriyor. “Üçe kadar sayınca bas” diyor. “Sen yönetmensin. Ben ışıkçıyım.” Makinenin arkasında yan yana duruyorsunuz. Alaz’ın ceketinden simit ve limon kokusu geliyor. Rize’nin limonu mu, anneannenin kolonyası mı, bilmiyorsun.', 'kare_alaz'],
      [N, 'Anneannenin yanındaki tabureye oturuyorsun. Anneannen elini dizine koyuyor. Elinin ağırlığı hiç değişmemiş; çocukken de dizine böyle koyardı, kalkmayasın diye.', 'kare_anneanne'],
      ['alaz', 'Herkes bana baksın! Sevim Hanım, telefonu indirin, ben size sonra yollarım. Teşekkürler. Bir... iki...'],
      [N, 'Tam üçte telefonlar çalıyor. Hepsi birden. Annenin, babanın, Selin’in, Turgut Dayı’nın, kuzenlerin. Aile grubunun bildirim sesi on bir kez, on bir ayrı cepten, aynı anda.'],
      [N, 'Flaş patlıyor. Fotoğrafta on bir kişi cebine bakıyor. Yalnızca anneanne makineye bakıyor; telefonu yok, sesli mesaj atmak için Turgut Dayı’nın telefonunu kullanıyor.'],
      [N, 'Mesaj Arda’dan. Arda, fotoğrafta en arkada, telefonuna bakan tek kişi değil; telefonunu göğsüne bastırmış, yüzü bembeyaz.'],
      [N, 'Mesaj şöyle: “Bayramın kutlu olsun Defterim. Akşam dönünce boruya üç kez vururum. Baban okeydeyse balkona çık. Seni çok özledim.” Sonuna bir kalp, bir de çiçek.'],
      [N, 'Grup bir saniye sessiz. Sonra Nurten Teyze: “Defter kim?” Sonra Turgut Dayı, telefonunu anneanneden geri alıp: “Arda’nın sevgilisi var!” Sonra bir kuzen: üç tane şaşkın yüz. Sonra annen, bahçenin ortasından, sesli: “Arda!”'],
      [N, 'Arda sana bakıyor. Bu bakış sabahki kahvaltıdaki bakışın aynısı; babanın sana attığı bakışın. Bu ailede herkesin aynı bakışı var ve sıra herkese geliyor.'],
      [N, 'Arda’nın yanında Ege duruyor. Ege, Arda’nın omzuna eğilip bir şey fısıldıyor. Arda başını iki yana sallıyor. Ege omuz silkiyor ve sana bakıyor: senin kardeşin, senin kararın.'],
      [N, 'Defne’nin kim olduğunu biliyorsun. Üst kat. Kemal Bey’in kızı. Baban öğrenirse, babanın on iki yıllık balkon savaşı bir gecede bir düğüne dönüşür. Ya da bir cenazeye.', 'arda_sir'],
      [N, 'Arda sana borçlu. Dün gece bunu kendisi kabul etti. Şimdi borç büyüyor, ya da ödeniyor. Arda’nın gözünde ikisi de aynı korku.', 'koz_arda'],
      [N, 'Baban çay bardağını tabağa bırakıyor. Annen elindeki karanfili vazoya yarım sokmuş, öyle kalmış. Turgut Dayı telefonunu kaldırmış, Arda’yı çekiyor. Cemil Bey bile gözünü evden ayırıp Arda’ya bakıyor. Bütün bahçe bir çocuğun yüzüne bakıyor.'],
      [N, 'Selin telefonuna bakıyor, sonra sana. Kalem kapağını ağzından çıkarıyor. Selin kriz yönetir; ama bu krizi sana bırakıyor. Bir kaşını kaldırıyor. Sen ne yapacaksın?']],
      ipucu: 'Kardeşinin sırrını bir yalanla örtebilirsin, kendi ağzından söylemesine izin verebilirsin ya da bütün aileye açabilirsin. Bu evde sırlar kimin elindeyse ona borçlanır.',
      choices: [
        { t: '“O mesajı ben yazdım. Arda’nın telefonundan. Şakaydı.”', to: 'b4', set: 'arda_kurtar', guven: { selin: -1 }, toast: 'Arda nefesini bıraktı.' },
        { t: 'Arda’nın omzuna dokun: “Söyle. Ben arkandayım.”', to: 'b4', set: 'arda_kendi', guven: { selin: +1 }, toast: 'Arda bir adım öne çıktı.' },
        { t: '“Defne. Üst kattaki. Kemal Bey’in kızı.”', to: 'b4', set: 'arda_ifsa', toast: 'Babanın elinden çay bardağı kaydı.' }] },

    b4: { set: 'kuzguncuk', on: ['arda', 'baba', 'anne'], lines: [
      [N, '“Ben yazdım” diyorsun. Herkes sana dönüyor. “Arda’nın telefonundan. Şaka.” Annen sana bakıyor. Uzun uzun. “Sen kime Defterim diyorsun?” diyor. Bunu hesaplamamıştın.', 'arda_kurtar'],
      [N, 'Sevim Hanım telefonunu çeviriyor. “Canlar, gelin hanımın kardeşinin bir sevgilisi varmış!” Ege bir an sana bakıyor. Gözlerinde bir şey parlıyor, sonra sönüyor. Bir yalanın en çok kimi yaraladığını hiçbir zaman önceden bilemezsin.', 'arda_kurtar'],
      [N, 'Arda bir adım öne çıkıyor. Ellerini cebine sokuyor, sonra çıkarıyor. “Defne” diyor. “Üniversitede. Hukuk okuyor. Plak dinliyor. Bu kadar. Soyadını sormayın.” Annen gülümsüyor, sonra kaşlarını çatıyor, sonra yine gülümsüyor.', 'arda_kendi'],
      [N, 'Kimse soyadını sormuyor. Bir tek baban, çayını karıştırırken, “Plak mı?” diyor. “Bizim üst katta da biri plak dinliyor. Bütün gece.” Arda kıpkırmızı oluyor ve yokuşun aşağısına bakıyor.', 'arda_kendi'],
      [N, '“Defne” diyorsun. “Üst kattaki. Kemal Bey’in kızı.” Babanın elinden çay bardağı kayıyor, tabağa düşüyor, çatlamıyor. Annen elini ağzına götürüyor. Arda sana bir şey diyecek oluyor, demiyor. Bu, borcun ödendiği değil, kapandığı andır.', 'arda_ifsa'],
      ['baba', 'Kayalar’ın kızı mı? Saksılarının suyu benim gömleklerime damlayan Kayalar’ın? On iki yıldır otoparkıma araba koyan Kayalar’ın?', 'arda_ifsa'],
      [N, 'Kimse ona un çuvallarının üstündeki adı hatırlatmıyor. Sen hatırlıyorsun. Kayalar Un. Babanın fırınının bütün ekmeği o adamın ununda kabarıyor.', 'arda_ifsa'],
      [N, 'Annen sana dönüyor. “Sen biliyordun” diyor. Bir soru değil. Annenin cümleleri soru işaretsiz geldiğinde her şeyi zaten bilir.', 'arda_ifsa'],
      [N, 'Grup susmuyor. Turgut Dayı bir kalp atıyor. Nurten Teyze bir yüzük resmi. Bir kuzen bir video: iki kedi balkondan balkona atlıyor. Bayram fotoğrafı unutuluyor. Alaz makinesinin ekranına bakıp kendi kendine gülüyor.'],
      [N, 'Sevim Hanım telefonunu Arda’ya çeviriyor. “Canlar, aşk havası var!” Arda ellerini yüzüne kapatıyor. Onur annesinin kolunu tutup telefonu nazikçe indiriyor. “Anne efendim, lütfen efendim.” Bu, Onur’un hayatında annesine karşı çıktığı ilk an olabilir.'],
      [N, 'Arda’nın telefonu yeniden titriyor. Bu sefer gruptan değil. Arda ekrana bakıyor, yüzündeki kırmızılık bir an bembeyaza dönüyor, sonra yine kırmızıya. Sana ekranı gösteriyor. Defne: “Grubunuzu babam gördü. Babamın telefonunda sizin grup yok ama Nurten Teyzen babamın kuzeninin karısıymış.”'],
      [N, 'Bu şehirde herkes herkesin kuzeninin karısı. Bir aile grubundan çıkan bir mesaj üç grupta, beş balkonda, iki apartmanda aynı anda okunur. Arda telefonu kapatıp gökyüzüne bakıyor. Gökyüzü de bu mesajı okumuş gibi.'],
      [N, 'Anneannen bütün bu gürültünün ortasında sandalyesinden kalkıyor. Bastonunu almıyor. Sana elini uzatıyor. “Gel” diyor. “Sana bir şey göstereyim. Bunlar konuşsun.”'],
      [N, 'Merdivenden alt kata iniyorsunuz. Anneannen her basamakta duruyor, ayağıyla bir sonrakini yokluyor. Elini tırabzandan çekmiyor. Gözleri basamaklara değil, karşı duvara bakıyor. Merdivenleri görmüyor. Ezberden iniyor.'],
      [N, 'Yedinci basamak gıcırdıyor. Hep gıcırdardı. Anneannen o basamakta bir an duruyor, “Deden bunu tamir edecekti” diyor. “Kırk yıl oldu. Ben de bıraktım, gıcırdasın. Gıcırdamazsa evde kimse yok sanırım.”'],
      [N, 'Merdivenin dibinde duvarda bir sıra fotoğraf asılı. Annenin okul fotoğrafları, Turgut Dayı’nın askerlik fotoğrafı, Selin’in bebeklik fotoğrafı, seninki. Arda’nınki yok; yer kalmamış. Anneannen her fotoğrafın önünden geçerken çerçevenin köşesine bir kez dokunuyor. Sayar gibi.']],
      next: 'b5' },

    b5: { set: 'kuzguncuk_oda', on: ['anneanne'], lines: [
      [N, 'Alt kat. Tavan alçak. Pencerenin kepenkleri yarı kapalı, içeri ince ışık çizgileri giriyor. Eşyaların hepsi beyaz çarşaflarla örtülü: bir sedir, bir sandık, bir dikiş makinesi, bir soba.'],
      [N, 'Duvarda eski bir takvim. Yaprağı hiç koparılmamış. Hangi yılda kaldığını okumak için yaklaşmak gerekiyor. Yaklaşmıyorsun. Bu odanın zamanına dokunmak istemiyorsun.'],
      [N, 'Burayı çocukken “hayalet odası” diye bilirdin. Selin seni buraya kilitlemişti bir kere, beş dakika. Sonra kendisi ağlayarak açmıştı kapıyı. O gün ikiniz de anneannenin sedirin altına sakladığı lokumları bulmuştunuz.'],
      ['anneanne', 'Dedenin odası. Kırk yıl önce çarşafları ben örttüm. Bir kere de açmadım. Turgut açmak istiyor. Emlakçı adam açmak istiyor. Bayramdan sonra açacaklar.'],
      [N, 'Anneannen bir çarşafın ucunu kaldırıyor. Altında dikiş makinesi. Pedallı, siyah, üstünde altın harflerle bir marka. Makinenin tablasında, iğnenin altında, yarım kalmış bir kumaş. Beyaz. Dantelli.'],
      ['anneanne', 'Annenin gelinliğini bu makinede diktim. Selin’in duvağını da dikecektim. Gözüm iğneyi görmüyor artık. İplik geçiremiyorum. Ben bir iplik geçiremiyorum, ev nasıl çeviririm?'],
      [N, 'Sandığın üstünde bir defter var. Okul defteri, mavi kapaklı, ilkokul çocuklarının kullandığı cinsten. Kapağında anneannenin adı, büyük, titrek harflerle yazılmış. Harfler çocuk harfleri gibi, satırlara sığmıyor.'],
      [N, 'Defterin yanında bir kalem kutusu. İçinde iki kurşun kalem, bir silgi, bir de kalemtıraş. Silgi yarısına kadar aşınmış. Anneannen hayatında bir kâğıda yazı yazdığını hiç görmedin. Alışveriş listelerini bile sana söyletir, sen yazardın.'],
      [N, 'Defteri almak için uzanıyorsun. Anneannen elini defterin üstüne koyuyor. “O değil” diyor, hızlı. Sonra defteri sandığın içine koyup kapağı kapatıyor. Sonra hiçbir şey olmamış gibi sana dönüyor.'],
      [N, 'Dün geceki telefonda anneannen “Gel, konuşuruz” demişti. Şimdi konuşuyor; ama söylediklerinin arasında bir şey eksik. Sandığın içinde, bir defterde.', 'anneanne_ara'],
      ['anneanne', 'Bu evi deden bana yaptı. Bu merdivenleri de. Ama merdivenleri yaparken benim yetmiş sekiz yaşına geleceğimi düşünmedi. Kim düşünür? Şimdi sen söyle. Sen bu evde büyüdün. Satayım mı?'],
      [N, 'Anneannen sedirin çarşafının ucunu kaldırıp oturuyor. Sedirin yayı inliyor. Sana da yer gösteriyor. Oturuyorsun. Çarşafın altından eski bir kumaşın, eski bir tütünün kokusu yükseliyor. Dede bu sedirde gazete okurmuş. Hiç görmedin. Ama kokusunu biliyorsun.'],
      [N, 'Kepenk aralığından bahçedeki gürültü geliyor. Turgut Dayı’nın kahkahası, Sevim Hanım’ın canlı yayını, babanın “Kayalar!” diye bir daha patlayan sesi. Burada, alt katta, yalnızca anneanne ve sen. Ne diyeceksin?']],
      ipucu: 'Anneannen bir cevap istiyor ama aslında bir yanında durmanı istiyor. Hangi cevabı verirsen ver, onu kimin yerine verdiğini düşün.',
      choices: [
        { t: '“Satma anneanne. Merdivenleri biz çözeriz.”', to: 'b6', set: 'satma', guven: { selin: +1 }, toast: 'Anneannen çarşafı makinenin üstüne geri örttü.' },
        { t: '“Sen bilirsin anneanne. Ev senin.”', to: 'b6', set: 'sen_bilirsin', toast: 'Anneannen başını salladı. Bir şey bekliyordu.' },
        { t: '“Satma. Gel bizimle yaşa.”', to: 'b6', set: 'bizimle_yasa', toast: 'Anneannen güldü. “Annen beni üç günde yer.”' }] },

    b6: { set: 'kuzguncuk', on: ['anneanne', 'turgut', 'baba'], lines: [
      [N, 'Anneannen çarşafı dikiş makinesinin üstüne geri örtüyor. Çarşafın kenarını düzeltiyor, iki kez. “Biz” diyor. “Bu evde en son biz diyen deden olmuştu.” Merdivenden çıkarken elini tırabzana değil, senin koluna koyuyor.', 'satma'],
      [N, 'Anneannen başını sallıyor. “Ev benim” diyor. “Doğru. Ama ben senin. Bunu unuttun.” Sonra merdivene dönüyor, tırabzana tutunuyor, tek başına çıkmaya başlıyor. Üçüncü basamakta durup elini arkaya, sana uzatıyor.', 'sen_bilirsin'],
      [N, 'Anneannen gülüyor. Gülerken öksürüyor. “Annen beni üç günde yer” diyor. “Ben de onu dört günde. Sonra ikimiz birden seni yeriz.” Ama merdivenleri çıkarken sana bir kez daha soruyor, kimse duymasın diye: “Sahiden mi?”', 'bizimle_yasa'],
      [N, 'Merdivenin başında anneannen bir an soluklanıyor. Bahçenin ışığı yüzüne vuruyor. “Bunu kimseye söyleme” diyor, sandığı kastederek ya da kastetmeyerek. “Herkesin bir sandığı var. Benimki alt katta.”'],
      [N, 'Bahçede okey masası kurulmuş. Bayram okeyi, Karaca ailesinin tek kutsal geleneği. Anneanne, Turgut Dayı, baban, bir de Cemil Bey; dördüncü oyuncu bulunamadığı için emlakçı da oynuyor.'],
      [N, 'Anneanne her bayram okeyde kazanır. Herkes bilir neden. Kimse söylemez. Bu yıl anneannenin gözleri taşları zor seçiyor; taşları elleriyle yokluyor, parmak uçlarıyla sayıların kabartmasını okuyor.'],
      [N, 'Sen anneannenin arkasında duruyorsun. Istakasında bir sıra var: kırmızı beş, kırmızı altı, sonra bir boşluk, sonra kırmızı sekiz. Yedi eksik. Ortadaki destede, ters duran taşlardan birinin kenarında küçük bir ojeli çizik var.'],
      [N, 'Anneannenin ojesi. Kırmızı. Bayram için sürmüş. Taşı geçen yıl işaretlemiş olmalı. Ya da otuz yıl önce. Turgut Dayı taş çekmek için uzanıyor. Anneannen masanın altından ayağıyla senin ayağına basıyor.'],
      ['turgut', 'Anne, satış meselesini bayramdan sonra konuşalım dedik ama Cemil Bey burada, fırsat bu fırsat. Alıcı hazır. Bir müteahhit. Buraya üç katlı güzel bir bina diker. Sana da bir daire verir. Asansörlü.'],
      ['anneanne', 'Asansörlü. Ben asansörde boğulurum Turgut. Çek taşını.'],
      [N, 'Cemil Bey taşını çekerken gözünü evin cephesinden ayırmıyor. Saçaktaki oymalara, pencerelerin pervazlarına, bahçe duvarına. Taşı yanlış yere koyuyor. Anneannen “Cemil Bey, orası benim” diyor. Sonra fısıltıyla, sana: “Bu adam evime değil, arsama bakıyor.”'],
      [N, 'Annen mutfaktan bir tepsi çayla çıkıyor. Tepsiyi okey masasının kenarına koyarken Turgut Dayı’nın bardağını en uzağa koyuyor. Bir karış. Sabah babana yaptığının aynısı. Bu evde annenin bir karışı bir mahkeme kararıdır.'],
      [N, 'Baban okey taşını masaya bırakırken Turgut Dayı’ya bakıyor. “İkramiyeyi de sordun sabah” diyor. “Gruba yazdın. Bana borç verirsin diye.” Dayı gülüyor. Baban gülmüyor. Masada iki adam, bir ev, bir fırın.', 'baba_konussun'],
      [N, 'Turgut Dayı ortadan bir taş çekiyor. Ojeli taşın yanındaki taşı. Anneannenin ayağı ayağında daha da sıkı. Bir sonraki çekiş anneannenin. Ojeli taş ona gelecek. Kırmızı yedi. Okey. Anneannen bu evi okeyle mi kurtaracak, bilmiyorsun; ama bu el Turgut Dayı’ya bir ders olabilir. Ne yapacaksın?']],
      ipucu: 'Bir hileye ortak olmak, onu yakalamak ya da görmezden gelmek. Bu masada kaybeden de kazanan da aynı aileden; ama kimin yanında oturduğun unutulmaz.',
      choices: [
        { t: 'Anneannenin kulağına eğil: “Sırada senin taşın var.”', to: 'b7', set: 'hile_ortak', toast: 'Anneannen gülümsemesini ıstakanın arkasına sakladı.' },
        { t: '“Anneanne, o taş işaretli.”', to: 'b7', set: 'hile_yakala', guven: { selin: -1 }, toast: 'Masada bir saniye sessizlik oldu.' },
        { t: 'Hiçbir şey görmemiş gibi yap, bahçeye çık', to: 'b7', set: 'hile_sus', toast: 'Arkandan bir “Okey!” sesi yükseldi.' }] },

    b7: { set: 'kuzguncuk', on: ['alaz', 'ege'], lines: [
      [N, 'Anneannen taşı çekiyor. Parmağının ucuyla ojeyi yokluyor, gülümsemesini ıstakanın arkasına saklıyor, sonra taşı yerine koyup ıstakayı masaya vuruyor. “Okey!” Turgut Dayı ellerini havaya kaldırıyor. Cemil Bey, ilk kez gülüyor.', 'hile_ortak'],
      [N, 'Anneannen taşı çevirip sana uzatıyor. “Al” diyor. “Bunu sen sakla. Bir gün lazım olur.” Ojeli kırmızı yedi şimdi cebinde, levhanın yanında ya da tek başına.', 'hile_ortak'],
      [N, '“Anneanne, o taş işaretli” diyorsun. Bir saniye kimse kıpırdamıyor. Sonra anneannen kahkaha atıyor. “Otuz yıldır işaretli!” diyor. “Bunu söyleyen ilk kişi sensin. Aferin. Turgut, gördün mü, bu çocuk dürüst. Ev ona kalacak.” Turgut Dayı’nın yüzü düşüyor.', 'hile_yakala'],
      [N, 'Bahçeye çıkıyorsun. Arkandan bir “Okey!” sesi, ardından Turgut Dayı’nın homurtusu geliyor. Erik ağacının altında durup taşları dinliyorsun. Taşların sesi yağmur gibi.', 'hile_sus'],
      [N, 'Bahçenin arka köşesinde, duvarın dibinde Alaz oturmuş, makinesinin ekranında az önceki bayram fotoğraflarına bakıyor. Seni görünce elini kaldırıyor. “Gel” diyor. “Sana bir şey göstereceğim. Bunu kimse görmedi.”'],
      [N, 'Ekranda bir kare. Bayram fotoğrafından sonra, herkes dağılırken çekilmiş. Arka planda bir yokuş, ön planda erik ağacı. Kadrajın kenarında sen; bir şeye gülüyorsun. Kadrajın öbür kenarında Ege; sana bakıyor.'],
      [N, 'Ege’nin yüzü bulanık değil. Net. Gözleri net. Alaz bu kareyi yakınlaştırmış, sonra yakınlaştırmayı geri almış, sonra yine yakınlaştırmış. Bunu nereden bildiğini bilmiyorsun; ama ekrandaki küçük çubuk bunun üçüncü kez yapıldığını söylüyor.'],
      ['alaz', 'Fotoğrafçılık kuralı: biri birine böyle bakıyorsa kadraja almak zorundasın. Yoksa fotoğrafa ihanet olur. Ben ihanet etmem. Sadece soruyorum: hikâye ne?'],
      [N, 'Alaz bunu hafif soruyor. Ama makinenin kayışını parmağına üç kez doluyor. Kayış parmağını sıkıyor, parmağının ucu kızarıyor. Fark etmiyor.'],
      [N, 'Ekranı kaydırıyor. Bir sonraki karede Ege yok; bir sonrakinde de. Ama dördüncü karede yine var. Hep aynı yönde, hep aynı yere bakıyor. Alaz’ın parmağı ekranın üstünde duruyor. “Bu ölçü bir rastlantı değil” diyor. “Bunu ölçebilirim. Mesleğim bu.”'],
      [N, 'Bir dakika önce okey masasında senin yanında duran, ayağına basan anneanne şimdi pencereden bakıyor. Gülümseyerek. Bu evde bir pencere ne kadar şey görür, kimse bilmez.'],
      ['alaz', 'Bir de şu var: Selin Hanım’ın on dördüncü maddesi. Aile bireyleriyle duygusal ilişki yok. Ege de artık aile bireyi. Damadın kardeşi. Yani o da yasak. Bu düğünde ikimiz de yasaklıyız. Güzel bir başlangıç.'],
      [N, 'Ekranda Ege sana bakmaya devam ediyor. Alaz da sana bakıyor; kadrajın dışından. Ne diyeceksin?']],
      ipucu: 'Bir fotoğrafçı bir kareyi sana gösteriyorsa ondan bir cevap bekliyor. Neyi anlattığın kadar, neyi anlatmadığın da onun bir sonraki karesini değiştirir.',
      choices: [
        { t: '“Eski hikâye. Lise. Bitti.”', to: 'b7c', set: 'alaz_eski', toast: 'Alaz kareyi silmedi. Ama klasörünü değiştirdi.' },
        { t: '“O kareyi sil. Bu hikâye seni ilgilendirmez.”', to: 'b7c', set: 'alaz_ters', guven: { alaz: -1, ege: +1 }, toast: 'Alaz makineyi kapattı.' },
        { t: '“Sen de bana bakıyordun. Seni kim kadraja alıyor?”', to: 'b7c', set: 'alaz_bakis', guven: { alaz: +1 }, toast: 'Alaz’ın kulakları kızardı. Rize kırmızısı.' }] },

    b7c: { set: 'kuzguncuk_oda', on: ['turgut', 'anneanne'], lines: [
      [N, 'Alaz “Eski hikâye” diye tekrarlıyor. “En sevdiğim tür.” Kareyi silmiyor. Ama makinede bir klasör açıp kareyi oraya taşıyor. Klasörün adını görmüyorsun. Çok kısa bir ad.', 'alaz_eski'],
      [N, 'Alaz makineyi kapatıyor. “Tamam” diyor. “Silinmez ama. Fotoğraf hiçbir zaman silinmez. Sadece kimse bakmaz.” Kalkıyor, üçayağını topluyor. Gülüyor ama gülüşü makinesinin kapağı gibi: kapalı.', 'alaz_ters'],
      [N, 'Alaz bir an kıpırdamıyor. Sonra küçük makineyi kaldırıp seni çekiyor; yakından, hiç sormadan. Kâğıt makineden çıkarken “Ödeştik” diyor. Kulakları Rize kırmızısı. Fotoğrafı yine sana vermiyor. Bu sefer kendi cebine koyuyor.', 'alaz_bakis'],
      [N, 'Bahçeden içeri dönerken merdivenin başında bir gölge görüyorsun. Cemil Bey. Telefonunun fenerini açmış, alt kata iniyor. Tek başına. Basamakları sayıyor gibi, her basamakta bir fotoğraf çekiyor.'],
      [N, 'Peşinden iniyorsun. Alt katın kapısı aralık. Cemil Bey odanın ortasında, telefonunun ışığını çarşafların üstünde gezdiriyor. Sedire, sandığa, takvime. Bir çarşafın ucunu iki parmağıyla kaldırıyor; altındaki dikiş makinesine bakıp bir şey not ediyor.'],
      [N, 'Turgut Dayı merdivenin başında beliriyor. Fısıltıyla konuşuyor ama alt katın tavanı alçak; fısıltı da burada yankılanıyor. “Çabuk bak Cemil. Annem okeyde. Kaç metre? Tavan yüksekliği? Müteahhit soracak.”'],
      ['turgut', 'Sen burada ne arıyorsun? Yok bir şey. Cemil Bey tuvaleti arıyordu. Değil mi Cemil? Tuvalet. Alt katta. Kırk yıldır kapalı tuvalet.'],
      [N, 'Cemil Bey telefonunu cebine sokuyor, sonra yeniden çıkarıyor. Fener hâlâ açık, tavana vuruyor. Tavanda, köşede, eski bir su lekesi beliriyor; bir harita gibi, bir ada gibi.'],
      [N, 'Sandığın kapağı hafif aralık. Anneannenin sakladığı mavi defterin köşesi görünüyor. Cemil Bey’in ışığı defterin üstünden geçiyor ve bir an anneannenin büyük, titrek harflerini aydınlatıyor. Sonra geçiyor.'],
      [N, 'Yukarıdan anneannenin sesi geliyor: “Turgut! Taş çek!” Turgut Dayı irkiliyor. Cemil Bey’in ışığı titriyor. İkisi de sana bakıyor; sırrı bilen ama henüz bir şey söylememiş üçüncü kişiye. Ne yapacaksın?']],
      ipucu: 'Bir evi satmak isteyenle o evde büyüyen aynı odada duruyor. Bu odayı kimin gözüyle göstereceğin, pazartesi sabahını değiştirir.',
      choices: [
        { t: 'Kapıyı göster: “Tuvalet yukarıda. Buyurun.”', to: 'b8', set: 'cemil_engel', toast: 'Cemil Bey merdiveni tek seferde çıktı.' },
        { t: 'Yukarı seslen: “Anneanne! Misafirin alt kata inmiş!”', to: 'b8', set: 'cemil_haber', guven: { selin: +1 }, toast: 'Yukarıda bir okey taşı yere düştü.' },
        { t: 'Gezdir: “Tavan akıyor, fare de var, bir de hayalet. Dedem.”', to: 'b8', set: 'cemil_korkut', toast: 'Cemil Bey not almayı bıraktı.' }] },

    b8: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Akşam. Ziyaretin sonu. Sevim Hanım canlı yayını kapatıyor; yüz on dört kişi izlemiş. Onur Selin’e çay taşıyor. Ege yanına gelip “Aşağı inelim mi?” diyor. “İskeleye. Yedi yıl önce son kez orada konuşmuştuk.”'],
      [N, 'Cemil Bey’e yukarıyı gösteriyorsun. Kapının kenarında durup kolunu uzatıyorsun, garson gibi. Cemil Bey merdiveni tek seferde çıkıyor. Turgut Dayı arkasından bakıp sana dönüyor, “Sen benim yeğenimsin ama annemin torunusun” diyor. Bir iltifat mı, bir şikâyet mi, bilmiyorsun.', 'cemil_engel'],
      [N, 'Yukarıda bir okey taşı yere düşüyor. Anneannen merdivenin başında beliriyor, bastonsuz, tırabzana tutunarak. “Cemil Bey” diyor, “benim evimde tuvalet yukarıdadır. Kırk yıldır.” Cemil Bey özür dileyip çıkıyor. Turgut Dayı annesinin yüzüne bakamıyor.', 'cemil_haber'],
      [N, 'Cemil Bey’i odada gezdiriyorsun. Tavandaki lekeyi gösterip “Her kış akar” diyorsun. Sobanın arkasını gösterip “Fare” diyorsun. Takvime dokunup “Dedem. Gece gelir. Takvimi koparmayın diye.” Cemil Bey not almayı bırakıyor. Turgut Dayı gözlerini kapatıyor. Merdivenden yukarı çıkarken Cemil Bey arkasına iki kez bakıyor.', 'cemil_korkut'],
      [N, 'Kuzguncuk iskelesi. Akşamın son ışığı suyun üstünde. Karşıda Avrupa yakasının ışıkları yanmaya başlıyor. İskelenin tahtaları yıpranmış, ucundaki fener yanıyor. Bir balıkçı oltasını topluyor.'],
      [N, 'Ege iskelenin ucunda, babaya oturuyor. Sen de yanına. Ayaklarınız suyun üstünde sallanıyor. Yedi yıl önce de böyle oturmuştunuz. O zaman Ege sana bir kaset vermişti. Bugün eli boş.'],
      [N, 'Ege’nin ellerine bakıyorsun. Parmak uçları nasırlı; yedi yıl düğmelere, fader’lara, kablolara dokunmuş eller. Sol elinin yüzük parmağında ince, solmuş bir iz var. Bir yüzük izi mi, bir saat kayışı mı, bir yanık mı, soramıyorsun. Ege elini cebine sokuyor.'],
      [N, 'Ege sana dönmeden konuşuyor. “Annem burada kalacağımı sanıyor” diyor. “Düğüne kadar. Sonra dönerim sanıyor. Ben ona bir şey söylemedim.” Ne söylemediğini sormuyorsun. Ege de devam etmiyor. Su tahtaların altında konuşuyor.'],
      ['ege', 'Berlin güzeldi. Soğuktu. Bir stüdyoda başkalarının şarkılarını temizledim. Yedi yıl boyunca başkalarının nefes seslerini sildim. Bir gün fark ettim ki benim sesim kalmamış.'],
      [N, 'Ege kulaklığını boynundan çıkarıp avucunda çeviriyor. Kulaklığın bir tarafında, kulak yastığının üstünde, eski bir çıkartma var. Yarısı kopmuş. Bir kaset resmi. Lisede senin yapıştırdığın çıkartma.'],
      [N, 'Suyun üstünden bir vapur geçiyor. Dalgaları iskeleye ulaşıyor, tahtaların altında bir süre konuşuyor, sonra susuyor. Ege vapura bakıyor, vapur gidene kadar. “Berlin’de deniz yoktu” diyor. “Bir nehir vardı. Nehir konuşmaz. Sadece geçer.”'],
      [N, 'Ege’ye sarıldığında kulaklığın soğukluğu boynuna değmişti. Şimdi o çıkartmayı görüyorsun. Yedi yıl bir kulaklıkta taşınmış.', 'ege_saril'],
      [N, 'Ege “Görüldü” şakanı hatırlayıp tek başına gülüyor. “Biliyor musun” diyor, “bunu sana yedi yıl söyleyemedim. O mesaj. Ben sana ‘Gitmemi ister misin?’ diye yazdım. Sen gördün. Cevap vermedin. Ben de gittim.”', 'ege_sakasi'],
      ['ege', 'O mesajı sana yazmıştım. Uçaktan önce. Gitmemi ister misin, diye. Sen gördün. Cevap vermedin. Ben de cevabı bu sandım. Neden, hiç sormadım. Şimdi soruyorum. Neden Görüldü?'],
      [N, 'O gece telefonunun ekranı. Mesaj. Senin parmağın klavyenin üstünde. Yazdığın ve sildiğin üç cümle. Sonra ekranı kapatıp yorganın altına girmen. Sabah olduğunda uçak çoktan kalkmıştı.'],
      [N, 'Ama bir şey daha vardı. Ege mesajdan önce bir mektup yazacağını söylemişti. “Mesaj kısa, mektup uzun” demişti. Mektup hiç gelmedi. Sen de mektubu beklerken mesajı cevapsız bıraktın.'],
      [N, 'Ege sana bakıyor. Arkanızda iskelenin fenerinin altında bir sinek dönüyor. Balıkçı gitmiş. Ne diyeceksin?']],
      ipucu: 'Yedi yıllık bir sorunun cevabı tek bir kelime olabilir. Ama hangi kelimeyi seçtiğin, Ege’nin bu düğünde nerede duracağını değiştirir.',
      choices: [
        { t: '“Korktum. O kadar.”', to: 'b9', set: 'ege_korktum', guven: { ege: +1 }, toast: 'Ege kulaklığını boynuna geri taktı. Yavaşça.' },
        { t: '“Sen gittin, Ege. Mektup yazacaktın. Yazmadın.”', to: 'b9', set: 'ege_sen_gittin', toast: 'Ege’nin yüzünden bir şey geçti. Şaşkınlık.' },
        { t: '“Geçmişte kaldı. Ablamın düğünü, abinin düğünü... Bırakalım.”', to: 'b9', set: 'ege_gecmis', guven: { ege: -1 }, toast: 'Ege suya bir taş attı.' }] },

    b9: { set: 'iskele', mood: 'gece', on: ['ege', 'selin'], lines: [
      [N, '“Korktum” diyorsun. Ege başını sallıyor. Uzun süre bir şey demiyor. Sonra kulaklığını boynuna geri takıyor; yavaşça, sanki bir şeyi yerine koyar gibi. “Ben de” diyor. “O yüzden mesaj yazdım. Mektup yazmaya korktum.”', 'ege_korktum'],
      [N, '“Mektup yazacaktın” diyorsun. Ege sana dönüyor. Yüzünden bir şey geçiyor. Şaşkınlık. Gerçek bir şaşkınlık. “Yazdım” diyor. “Yazdım ve verdim. Gitmeden bir gün önce. Elden.” Kime verdiğini sormadan önce Ege kendi kendine susuyor.', 'ege_sen_gittin'],
      [N, '“Geçmişte kaldı” diyorsun. Ege yerden küçük bir taş alıp suya atıyor. Taş bir kez sekiyor, batıyor. “Doğru” diyor. “Bayram ziyaretinde geçmiş konuşulmaz. Bir dahaki bayrama.” Gülüyor. Gülüşü suyun üstünde uzun süre kalıyor.', 'ege_gecmis'],
      [N, 'İskelenin başında ayak sesleri. Selin. Elinde telefonu, yüzünde akşamın son ışığı. İkinizi yan yana görünce duruyor. Bir şey söyleyecek gibi ağzını açıyor, sonra kapatıyor.'],
      ['selin', 'Annem çağırıyor. Turgut Dayı alıcıyı pazartesi getiriyormuş. Bir de yarın gelinlik provası var, Sevim Hanım da gelecekmiş. Ve Sevim Hanım gelinliği beğenmemiş. Canlı yayında söylemiş.'],
      [N, 'Selin bunu söylerken Ege’ye bakmıyor. Ege de Selin’e bakmıyor. İkisi aynı ailenin iki çocuğu olacak üç ay sonra ve şu an iskelenin iki ayrı tahtasına bakıyorlar.'],
      [N, 'Ege’nin az önceki şaşkın yüzü aklına geliyor. “Yazdım ve verdim. Elden.” Selin’in yüzüne bakıyorsun. Selin kalem kapağını ağzına götürüyor. Kapak yok. Dişleri boşluğu ısırıyor.', 'ege_sen_gittin'],
      [N, 'Ege kalkıp pantolonunun tozunu silkiyor. Selin’e “Tebrik ederim, abla” diyor, ilk kez abla diyerek. Selin gülümsüyor; yorgun bir gülümseme. “Daha üç ay var” diyor. “Tebrik için erken.”'],
      [N, 'Ege iskeleden yukarı çıkarken yanından geçiyor. Omzu omzuna değmiyor. Ama bir an duruyor, sana değil Selin’e dönüp “Ben bir şey vermiştim” diyor, “gitmeden. Unuttum mu, verdim mi, bilmiyorum artık.” Selin cevap vermiyor. Ege de beklemiyor. Yokuşa doğru yürüyor.'],
      [N, 'Selin yanına oturuyor. Ayakları iskelenin ucundan sallanıyor, ayakkabıları suyun bir karış üstünde. “Çocukken burada ayaklarımızı suya sokardık” diyor. “Anneannem kızardı. Deniz soğuk, hasta olursunuz derdi. Hiç hasta olmadık.” Sesi bir şeyin etrafından dolaşıyor.'],
      [N, 'Yokuşun yukarısında anneannenin evinin ışıkları yanıyor. Alt katın penceresinde de bir ışık var; kırk yıldır yanmayan bir ışık. Biri çarşafları kaldırmış olabilir. Ya da anneannen sandığı açmıştır.'],
      [N, 'Selin ayağa kalkıp eteğinin tozunu silkiyor. Sonra sana elini uzatıyor, seni kaldırmak için. Elini tutuyorsun. Selin elini bırakmadan bir an duruyor. “Sana bir gün bir şey anlatacağım” diyor. “Düğünden önce. Söz. Ama bugün değil. Bugün yeterince kriz oldu.”'],
      [N, 'Tablosunda kaçıncı kriz olduğunu sormuyorsun. Selin telefonunu açıp bir satırı kırmızıdan sarıya çeviriyor. Satırın adını göremiyorsun. Ekranı hemen kapatıyor.'],
      [N, 'Annen arıyor. “Hadi gidiyoruz. Anneannen kalmanı istiyor bu gece, yalnız kalmasın diye. İstersen kal.” Arkadan babanın sesi: “Son vapur on bir buçukta, Üsküdar’dan.” Telefon kapanıyor.'],
      [N, 'Selin bekliyor. Ege bekliyor. Anneannenin ışığı bekliyor. Ne yapacaksın?']],
      ipucu: 'Bu gece nerede uyuduğun, yarın sabah kimin yüzünü ilk göreceğini belirler. Bir ev, bir aile, bir vapur.',
      choices: [
        { t: '“Anneannede kalıyorum.”', to: 'b10', set: 'anneanne_kal', guven: { selin: +1 }, toast: 'Yokuşun yukarısında bir perde aralandı.' },
        { t: 'Ailenle eve dön', to: 'b10', set: 'eve_don', toast: 'Arabada Arda omzunda uyudu.' },
        { t: '“Ben son vapura yürüyeceğim. Biraz yalnız.”', to: 'b10', set: 'son_vapur', guven: { ege: +1 }, toast: 'Ege “Ben de o tarafa” dedi.' }] },

    b10: { tel: { ad: 'Karacalar Resmi 👨‍👩‍👧‍👦', tur: 'grup' }, set: 'kuzguncuk', mood: 'gece', on: [], son: true, lines: [
      [N, 'Anneannenin evinde kalıyorsun. Sedirin üstüne bir yatak yapılıyor; çarşaflar naftalin ve kolonya kokuyor. Gece yarısı alt kattan bir ses geliyor: bir sandığın kapağı. Sonra bir kalem sesi. Bir şey yazılıyor. Yavaş, harf harf.', 'anneanne_kal'],
      [N, 'Arabada Arda omzunda uyuyor. Uyurken telefonu elinden kayıyor, ekranı yanıyor: “Defter: Babam her şeyi duymuş.” Arda uyanmıyor. Telefonu ters çevirip cebine koyuyorsun. Bu ailede herkes bir gün herkesin telefonunu ters çeviriyor.', 'eve_don'],
      [N, 'Üsküdar’a yürüyorsun. Ege “Ben de o tarafa” diyor. Yol boyunca konuşmuyorsunuz. Vapur iskelesinde ayrılırken Ege kulaklığını çıkarıp senin boynuna takıyor. “Yarın geri alırım” diyor. Kulaklıktan bir şarkı geliyor. Taraf B.', 'son_vapur'],
      [N, 'Gece yarısına doğru telefonun titriyor. Gruptan değil. Alaz’dan. Bir fotoğraf. Bayram portresi. On bir kişi telefonuna bakıyor, bir kişi makineye bakıyor: anneanne.'],
      [N, 'Fotoğrafta kimin nerede durduğu bir ömür sürecek: anneanne ortada, tahta sandalyede. Baban ile Turgut Dayı iki uçta, birbirine bakmamak için iki ayrı ağaca yaslanmış. Arda en arkada, kıpkırmızı. Sevim Hanım telefonunu indirmemiş; kadrajın içinde bir kadrajla.'],
      [N, 'Ama fotoğrafın bir köşesi yakınlaştırılmış. Alaz kırmızı kalemle bir daire çizmiş. Dairenin içinde sen varsın. Sen de telefonuna bakmıyorsun. Kimseye bakmıyorsun. Gözlerin kadrajın dışında bir yerde.'],
      [N, 'Altında Alaz’ın yazısı: “Herkes telefona bakarken neye bakıyordun? Yarın provada söylersin. Fotoğrafçı olarak soruyorum. Sadece fotoğrafçı olarak.”'],
      [N, 'Bir dakika sonra bir mesaj daha, Selin’den: “Yarın saat onda Moda’da, terzide. Sevim Hanım gelinliği değiştirtmek istiyor. Annem ‘dünürle kavga etmem’ diyor. Bu durumda kavgayı kim edecek? Sen. Lütfen erken gel.”'],
      [N, 'Ve üçüncü mesaj, saat birde, gruptan. Turgut Dayı: “Pazartesi on birde annemin evinde alıcıyla görüşme. Herkes davetli. Bayram tatlısı da getirin.” Altında anneannenin sesli mesajı. Üç saniye. Yalnızca bir nefes ve bir kelime: “Hayır.”'],
      [N, 'Grup bir süre sessiz kalıyor. Sonra annen bir kalp atıyor; anneannenin mesajının altına. Sonra baban. Babanın grupta attığı ilk kalp. Sonra Selin. Sonra Arda. Sonra, uzun bir aradan sonra, sen. Turgut Dayı’nın mesajının altında hiçbir şey yok.'],
      [N, 'Ekranı kapatmadan önce anneannenin mesajını bir daha dinliyorsun. Nefes. Hayır. Yetmiş sekiz yılın tek kelimeye sığması. Yarın bir gelinlik provası var; ama bu gece bir evin kaderi üç saniyelik bir ses kaydında duruyor.']],
      gelecek: 'Ertesi sabah Moda’da gelinlik provası: dünür Sevim Hanım’ın canlı yayını, terzinin iğneleri, Alaz’ın sorusu ve Ege’nin unuttuğu bir mektubun izi.' }
  }
};
