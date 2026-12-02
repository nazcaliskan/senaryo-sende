import { N } from '../_ortak.js';

// Sessize Al · Bölüm 2: "Eşikte Yedi Yıl"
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
    b0: { set: 'kuzguncuk', bolum: 'Bölüm 2 · Eşikte Yedi Yıl', on: ['anne', 'baba', 'selin'], lines: [
      [N, 'Bayramın ilk günü, öğleden sonra üç. Kuzguncuk yokuşunun dibindesin ve anneannenin bahçe parmaklığında yepyeni, kırmızı, küçük bir levha seni karşılıyor: Satılık.'],
      [N, 'Levha bir çamaşır mandalıyla tutturulmuş, hem de anneannenin kendi mandalıyla. Turgut Dayı evi satmaya kalkarken bile annesinin mandalını kullanmış; tasarruf da bir aile geleneği.'],
      [N, 'Yokuş arnavut kaldırımı, her yer bayram kalabalığı. Kapı önlerinde yeni ayakkabılarını sıktığı belli olan çocuklar harçlık zarflarını sayıyor; bir pencereden kolonya, ötekinden kızarmış et kokusu taşıyor.'],
      [N, 'Ailen yokuşu tırmanıyor: önde elinde karanfil buketiyle annen, arkasında tablosu bu kez telefonunda olan Selin, en arkada kulaklığı takılı ama hiçbir şey dinlemeyen Arda. Baban ortada, kucağında baklava tepsisiyle, bir tören alayının sancaktarı gibi.'],
      [N, 'Tepsiyi taşırken babanın kolları, bu ağırlığı tanıyor gibi duruyor. Bu tepsiyi sabah dörtte sen de gördün, şerbetini sen de döktün; elinin üstündeki hafif yanık, fırın kapağının sana bıraktığı bayram hediyesi.', 'firin'],
      [N, 'Baban sabahtan beri sana tek kelime etmedi. Ama yokuşun başında tepsiyi bir an sana uzatıp “Tut, nefesim” dedi; tuttun. Bu bir barış, ya da en azından barışın kostümlü provası.', 'baba_kizgin'],
      [N, 'Baban yokuşu çıkarken bir kez dönüp sana bakıyor. Fırının camından seni gördü mü, hâlâ bilmiyorsun. O sormuyor, sen de sormuyorsun; Karacalar soru sormaz, imalı bakar.', 'firin_sir'],
      [N, 'Annen sabahtan beri babanla konuşuyor, ama yalnızca gerektiği kadar: “Tepsiyi düz tut.” “Basamak var.” “Bıyığında şerbet var.” Bu evde kırgınlığın da bir yönetmeliği var ve annen onu ezbere biliyor.', 'anneye_goster'],
      [N, 'Annen sabah telefonuna bakmış; sessize alınmış kırk yedi mesajı ve anneannenin gece sesli mesajını art arda okumuş, dinlemiş. Kimin sessize aldığını sormadı. Sormaması, sormasından çok daha ağır geliyor.', 'sessize_al'],
      [N, 'Dün gece anneannenle telefonda konuştun ve anneannen “Baklava getirin” demişti; getirdiniz. Şimdi sıra öbür sözünde: “Konuşuruz.” O kısım biraz daha zor taşınıyor.', 'anneanne_ara'],
      [N, 'Selin yokuşta yanına sokulup “Tablodaki satır hâlâ açık” diyor. “Kriz iki. Anneanne. Bugün kapatacağız.” Sesi bir genelkurmay başkanı kadar kararlı, eli ise bir yaprak kadar titrek.', 'selin_yaz'],
      [N, 'Sabah herkes anneannenin mesajını birlikte dinledi. Annen telefonu masaya koyup üç dakika tek kelime etmedi, sonra karanfil almaya çıktı ve karanfilleri iki kez saydı; sayı değişmedi, annen yine de emin olmak istedi.', 'sabahi_bekle'],
      [N, 'Kapıda anneannen duruyor. Bayram için saçını mavi bir tarakla toplamış, yakasına broşunu takmış, elinde kolonya şişesi. Kapıyı herkese tek tek açıyor, sıra sana gelince bir an, sadece bir an duruyor.'],
      [N, 'Kapının yanındaki ayakkabılığın üstünde bir sıra misafir terliği dizili; her bayram aynı terlikler. Her birinin topuğuna anneannen kendi eliyle bir renk iplik dikmiş. Seninki yeşil, hâlâ yeşil, ve artık ayağına iki numara küçük.'],
      ['anneanne', 'Gel bakayım. Ver elini. Kolonya. Öbür elini de ver. Sen hep tek elini verirsin.'],
      [N, 'Elini öpüyorsun; elinin üstü kâğıt gibi ince ama tutuşu sıkı. Kolonya limon değil tütün kokuyor, dedenin kolonyası; otuz yıldır aynı şişeden dökülüyor ve bir türlü bitmiyor. Bu şişe muhtemelen bir mucize.'],
      [N, 'Annen levhaya bakıyor, anneannen annenin baktığı yere bakıyor, ikisi de tek kelime etmiyor. Anneannen “Girin, çay demlendi” deyip içeri giriyor ve kapıyı açık bırakıyor. Levha mandalında, hafif rüzgârda, hiçbir şey olmamış gibi sallanıyor. Ne yapacaksın?']],
      ipucu: 'Bir levhayı sökmek kolaydır; neden asıldığını sormak zordur. Bugün bu evde kimin söz sahibi olduğunu ilk sen belirleyeceksin.',
      choices: [
        { t: 'Levhayı mandalından çıkar, katla ve cebine koy', to: 'b1', set: 'tabela_sok', toast: 'Mandal parmaklıkta kaldı.' },
        { t: 'Dokunma. İçeride anneanneye sor.', to: 'b1', set: 'tabela_sor', guven: { selin: +1 }, toast: 'Selin başıyla onayladı.' },
        { t: 'Turgut Dayı gelince ona sor', to: 'b1', set: 'dayi_sor', toast: 'Levha rüzgârda bir kez döndü.' }] },

    b1: { set: 'kuzguncuk', on: ['turgut', 'anneanne', 'anne'], lines: [
      [N, 'Levhayı mandaldan çıkarıyorsun. Plastik kaplı, inatçı bir kâğıt bu; dörde katlanıyor ama beşe katlanmayı reddediyor. Cebine sokuyorsun, köşesi kırmızı bir dil gibi dışarı taşıyor. Mandal parmaklıkta tek başına, işsiz kalmış gibi sallanıyor.', 'tabela_sok'],
      [N, 'İçeri giriyorsun. Anneannen çayları dolduruyor; sen “Anneanne, kapıdaki levha” diye başlıyorsun. Anneannen demliği bırakmadan “Hangi levha?” diyor. “Benim gözüm levha görmez.” Ne kadar işine geliyorsa o kadar görmüyor.', 'tabela_sor'],
      [N, 'Levhayı yerinde bırakıp Turgut Dayı’yı beklemek için bahçe kapısının yanındaki taşa oturuyorsun. Taş ılık; yedi yaşında bu taşa kaç kez oturduğunu sayamazsın, taş ise muhtemelen hepsini hatırlıyor.', 'dayi_sor'],
      [N, 'Anneannenin bahçesi. Erik ağacı çiçekte, beyaz, küçük, tozlu çiçeklerle. Gövdedeki çivide eski, paslı, kenarı ezik o kova hâlâ asılı; üstelik içine bir kuş yuva yapmış. Kova emekli olmuş, ama kira almadan ev sahipliği yapıyor.'],
      [N, 'Bahçeye dantelli bir örtüyle bir masa kurulmuş. Örtünün kenarında bir kahve lekesi var, ama bu bayram örtüsü; her yıl aynı leke aynı köşede. Leke bile bu ailenin bir üyesi sayılır.'],
      [N, 'Masada her şey yerli yerinde: un kurabiyesi, cevizli kurabiye, bir kâse lokum, ortada da babanın baklavası. Anneannen baklavaya burnunu yaklaştırıp “Bu bakkal baklavası değil” diyor. Baban bıyığını sıvazlıyor, annen birden bahçedeki bir yaprağa çok ilgi duymaya başlıyor.'],
      [N, 'Anneannen bir dilim alıp ağzına atıyor, çiğniyor, gözlerini kapatıyor. “Zafer’in fırını” diyor. “Bunu kırk yıl sonra yedim.” Kimse bir şey söylemiyor; annen yalnızca bir kez, çok hafifçe, babanın koluna dokunuyor.'],
      [N, 'Kapı gıcırdıyor ve Turgut Dayı giriyor: gri ceket, kırmızı kravat, koltuğunun altında bir kutu lokum. Yanında takım elbiseli, ince bıyıklı, telefonunu bir an bile elinden bırakmayan bir adam var.'],
      ['turgut', 'Bayramınız kutlu olsun! Anne, elini öpeyim. Bu Cemil Bey. Arkadaşım. Bayram ziyaretine geldi. Sadece bayram ziyareti. Değil mi Cemil?'],
      [N, 'Cemil Bey anneannenin elini öpüyor, sonra başını kaldırıp saçaklara, pervazlara, merdivenlere bakıyor. Bayram ziyaretine gelen biri tavana bakmaz; tavana ancak metrekare hesaplayan biri bakar.'],
      [N, 'Turgut Dayı parmaklığa bakıyor ve levhayı göremeyince kaşları iniyor. Önce sana, sonra cebinden taşan kırmızı köşeye bakıyor. Tam bir şey diyecekken annen araya giriyor: “Turgut, çay mı kahve mi?” Dayı çay diyor, ama gözleri hâlâ cebinde.', 'tabela_sok'],
      [N, 'Dayın oturur oturmaz yanına gidip “Dayı, levha senin mi?” diye soruyorsun. Dayı lokum kutusunu açıp sana bir lokum uzatıyor: “Ağzın tatlansın. Bu ev büyüklerin işi, bu ev bir ağırlık, annem tek başına merdiven çıkamıyor.” Lokumu alıyorsun; cevabı ise kutuda kalıyor.', 'dayi_sor'],
      ['anneanne', 'Turgut. Cemil Bey’i içeri al. Ama alt kata indirme. Alt kat kapalı. Bayram günü çarşaf kaldırılmaz.'],
      [N, 'Bu cümlenin bir izin mi, bir yasak mı olduğunu kimse anlamıyor. Annen karanfilleri ağzı çatlak kristal bir vazoya yerleştiriyor ve çatlak tarafı, ayıp olmasın diye, duvara çeviriyor.'],
      [N, 'Sonra yokuşun aşağısından yüksek, neşeli, telefona konuşan bir ses yükseliyor: “Evet canlar, şu an Kuzguncuk’tayız, dünürlere bayram ziyareti, bakın ne güzel bir yokuş!”'],
      [N, 'Gelen Sevim Hanım, Onur’un annesi. Telefonunu bir çubuğun ucuna takmış, kendini ve arkasındaki yokuşu aynı anda çekiyor. Arkasında iki elinde iki kutu çikolata, burnunda mendille Onur yürüyor.'],
      [N, 'Ve en arkada, yokuşun ortasında durup evlere bakan biri var: sırtında çanta, boynunda büyük, siyah bir kulaklık. Saçı kısalmış, omuzları genişlemiş; ama yürürken sol ayağını hafifçe içe basması yedi yıl önceki gibi.'],
      [N, 'Ege kapıya geliyor, elinde kırmızı kurdeleli küçük bir kutu bayram şekeri. Bahçe kapısının önünde, levhanın asılı olduğu ya da artık olmadığı yerde duruyor ve seni görüyor. Yedi yıl, iki metre. Ne yapacaksın?']],
      ipucu: 'İlk dokunuş, yedi yılın nasıl kapanacağını belirler. Bir el, bir sarılma ya da bir şaka; her biri farklı bir kapı açar.',
      choices: [
        { t: 'Elini uzat: “Hoş geldin, Ege.”', to: 'b2', set: 'ege_el', toast: 'Ege elini tuttu. Bıraktı. Sonra yine tuttu.' },
        { t: 'Hiçbir şey söylemeden sarıl', to: 'b2', set: 'ege_saril', guven: { ege: +1 }, toast: 'Bayram şekeri kutusu yere düştü.' },
        { t: '“Görüldü.” de ve gülümse', to: 'b2', set: 'ege_sakasi', guven: { ege: +1 }, toast: 'Ege kahkahayı tutamadı.' }] },

    b2: { set: 'kuzguncuk', on: ['ege', 'sevim', 'alaz'], lines: [
      [N, 'Elini uzatıyorsun, Ege tutuyor, sıkıp bırakıyor. Sonra bırakmanın yanlış olduğunu düşünmüş gibi yeniden tutuyor ve bu sefer bırakmıyor. Sevim Hanım’ın telefonu, tabii ki, her saniyeyi kaydediyor.', 'ege_el'],
      [N, 'Sarılıyorsun. Kutu yere düşüyor, şekerler arnavut kaldırımına saçılıp yokuştan aşağı kaçışıyor. Ege kollarını önce açmıyor, sonra açıyor; kulaklığı ikinizin arasında kalıyor, ses gelmiyor ama boynuna soğuk soğuk değiyor.', 'ege_saril'],
      [N, '“Görüldü” diyorsun. Ege bir an donup kalıyor, sonra kahkahayı basıyor; lisede kantinde attığı, yarısı burnundan çıkan o kahkaha. “Hâlâ aynısın” diyor. “Hiç değişmemişsin. Tamam, bunu hak ettim.”', 'ege_sakasi'],
      ['ege', 'Selam. Bayramın kutlu olsun. Annem bu kutuyu seçti. Ben olsam lokum alırdım. Sen lokum sevmezdin. Ama annem dinlemedi.'],
      [N, 'Sesi kalınlaşmış, ama cümlelerinin sonunu hâlâ yukarı kaldırıyor, her şey bir soruymuş gibi. Lisede öğretmenler buna kızardı; sen ise buna bayılırdın.'],
      [N, 'Lokum sevmediğini hatırlıyor. Yedi yıldır bunu kimse hatırlamadı; anneannen bile her bayram sana lokum uzatır. Hatırlaması seni bir şekilde kızdırıyor, ve neden kızdırdığını bilmemek seni daha da kızdırıyor.'],
      [N, 'Sabah on birde indi; saati ezberlemiştin. On bir olurken telefona bakmamak için onu çekmeceye kilitlemiştin, on biri on geçe ise çekmeceyi açmıştın. İrade dediğin on dakika sürer.', 'ege_sor'],
      [N, 'Sevim Hanım telefonunu çubuğuyla birlikte sana doğru uzatıyor: “Canlar, bu da gelin hanımın kardeşi! Ege, sen bu çocuğu tanırsın, değil mi? Aynı liseydiniz!” Ege “Tanırım anne” diyor ve kulakları kızarıyor.'],
      [N, 'Ekranda kalpler yükseliyor, kırk iki kişi izliyor. Biri yazıyor: “Bunlar sevgili miydi?” Sevim Hanım okumuyor; ama sen okuyorsun, Ege de okuyor. İnternet bazen bir teyzeden daha meraklıdır.'],
      [N, 'Onur yokuşu en son, nefes nefese çıkıyor ve çikolata kutularını annene uzatıyor: “Efendim, bayramınız mübarek olsun efendim.” Sonra anneannenin kedisini görüp mendilini çıkarıyor. Kedi tabii ki onu seviyor; kediler alerjisi olanları her zaman sever.'],
      [N, 'Ege annesinin kamerasından kaçıp yanına geliyor ve alçak sesle “Özür dilerim” diyor. “Annem yedi yıldır kimseyi canlı yayından esirgemedi. Bir kere babamın ameliyatını da yayınladı. Doktor el salladı.”'],
      [N, 'Selin bahçenin öbür ucundan sana bakıyor, kalem kapağı ağzında. Bu sefer bakışını kaçırmıyor; gözlerinde yarısı özür, yarısı uyarı olan bir şey var.', 'selin_bak'],
      [N, 'Kapı bir kez daha gıcırdıyor; bu sefer biri onu ayağıyla itiyor, çünkü iki eli dolu: birinde üçayak, ötekinde bir paket simit, boynunda da iki makine.'],
      ['alaz', 'Bayramınız mübarek! Selin Hanım’ın tablosunda bugün bir satır var: bayram aile portresi, saat dört. Saat dörde iki var. Ben erkenciyim. Bu bir ilk.'],
      [N, 'Alaz anneannenin elini öpüyor ve anneannen onun iki eline de kolonya döküyor. Alaz koklayıp gözlerini kapatıyor: “Rize’de bizim dede de bunu sürerdi.” Anneannen onu o saniyede, resmî olarak, seviyor.'],
      [N, 'Alaz anneannene Fethi Bey’in önerisiyle geldiğini anlatıyor: “Fethi Abi dedi ki, bu ailenin fotoğrafını çekersen gözlerini kapalı çekme.” Annen bunu duyup babana bakıyor ve bugün ilk kez gülüyor.', 'oy_fethi'],
      [N, 'Alaz sana göz kırpıyor, sonra cebinden taşan cüzdanına bakıyor; içinde onun çektiği fotoğraf var. Onun bildiğini senin bildiğini o da biliyor; bu kadar bilgiyle bir istihbarat ajansı kurulur.', 'polaroid_al'],
      [N, 'Alaz ceketinin iç cebine bir kez dokunuyor; fotoğraf hâlâ orada. Sonra Ege’ye, sonra sana bakıyor, sonra da üçayağı açarken parmağını sıkıştırıp acıyı yutkunarak saklıyor.', 'polaroid_alaz'],
      [N, 'Alaz üçayağı erik ağacının önüne kurup herkesi diziyor: oturanlar önde, ayaktakiler arkada, anneanne ortada tahta sandalyesinde, dünürler sağda, ev sahipleri solda. Sevim Hanım ise hâlâ canlı yayında, kendi kadrajının yönetmeni.'],
      [N, 'Alaz herkesi dizerken çenesi bir an bile durmuyor. Babana “Bıyığınız kadrajın yıldızı” diyor, annene “Biraz sola, ışık sizi seviyor”, Turgut Dayı’ya ise “Kravatınızı gevşetin, bayram bu, ihale değil.” Turgut Dayı gevşetiyor; bugün ilk kez biri ona bir şey yaptırabildi.'],
      [N, 'Sıra Arda’ya gelince Alaz bir an duruyor, Arda’nın kulaklığına bakıp kendi boynundaki kayışı gösteriyor: “İkimizin de boynunda bir şey var. Seninki dinler, benimki görür.” Arda bugün ilk kez gülüyor.'],
      ['alaz', 'Bir kişi eksik. Gelin hanımın kardeşi! Siz nerede duruyorsunuz? Ben yer gösteririm ama siz seçerseniz daha doğal olur. Doğal fotoğraf pahalıdır.'],
      [N, 'Ege arka sırada, kenarda bir boşluk bırakmış. Alaz’ın makinesinin yanında, kadrajın dışında bir yer daha var; anneannenin sandalyesinin yanında da boş bir tabure. Aile fotoğrafında nerede duracağın, aile içinde nerede durduğun kadar önemli. Nerede duracaksın?']],
      ipucu: 'Bir aile fotoğrafında durduğun yer yıllarca duvarda asılı kalır. Ama kimin yanında durduğunu en çok, yanında durduğun kişi hatırlar.',
      choices: [
        { t: 'Ege’nin bıraktığı boşluğa geç', to: 'b3', set: 'kare_ege', guven: { ege: +1 }, toast: 'Ege bir adım yana kaydı. Yer açtı.' },
        { t: 'Kadrajın dışında kal: “Ben Alaz’a yardım edeyim.”', to: 'b3', set: 'kare_alaz', guven: { alaz: +1 }, toast: 'Alaz sana uzaktan kumandayı verdi.' },
        { t: 'Anneannenin yanındaki tabureye otur', to: 'b3', set: 'kare_anneanne', guven: { selin: +1 }, toast: 'Anneannen elini dizine koydu.' }] },

    b3: { set: 'kuzguncuk', on: ['arda', 'alaz', 'selin'], lines: [
      [N, 'Ege’nin bıraktığı boşluğa geçiyorsun. Omuzlarınız değmiyor, ama aranızdaki bir parmaklık boşlukta lise bahçesinin bütün havası var. Ege kulaklığını boynundan çıkarıp elinde tutuyor; kadraja girmesin diye, ya da elleri boş kalmasın diye.', 'kare_ege'],
      [N, 'Alaz sana bir uzaktan kumanda tutuşturuyor: “Üçe kadar sayınca bas. Sen yönetmensin, ben ışıkçıyım.” Makinenin arkasında yan yana duruyorsunuz; ceketinden simit ve limon kokusu geliyor, Rize’nin limonu mu, anneannenin kolonyası mı, çözemiyorsun.', 'kare_alaz'],
      [N, 'Anneannenin yanındaki tabureye oturuyorsun ve anneannen elini dizine koyuyor. Elinin ağırlığı hiç değişmemiş; çocukken de böyle koyardı, kalkıp kaçmayasın diye.', 'kare_anneanne'],
      ['alaz', 'Herkes bana baksın! Sevim Hanım, telefonu indirin, ben size sonra yollarım. Teşekkürler. Bir... iki...'],
      [N, 'Tam üç dendiği anda bütün telefonlar birden çalıyor: annenin, babanın, Selin’in, Turgut Dayı’nın, kuzenlerin. Aile grubunun bildirim sesi on bir ayrı cepten, aynı anda, bir koro gibi yükseliyor.'],
      [N, 'Flaş patlıyor. Fotoğrafta on bir kişi cebine bakıyor; makineye bakan tek kişi anneanne, çünkü telefonu yok. Sesli mesajlarını Turgut Dayı’nın telefonundan atıyor.'],
      [N, 'Mesaj Arda’dan gelmiş. Ama fotoğrafta en arkada duran Arda, telefonuna bakan biri gibi değil; telefonunu göğsüne bastırmış, yüzü kireç gibi bembeyaz.'],
      [N, 'Mesaj aynen şöyle: “Bayramın kutlu olsun Defterim. Akşam dönünce boruya üç kez vururum. Baban okeydeyse balkona çık. Seni çok özledim.” Sonuna bir kalp, bir de çiçek eklenmiş. Arda yanlış gruba yazmak gibi aile geleneğini de devralmış.'],
      [N, 'Grup bir saniye sessiz kalıyor. Sonra Nurten Teyze: “Defter kim?” Ardından anneanneden telefonunu geri alan Turgut Dayı: “Arda’nın sevgilisi var!” Bir kuzen üç şaşkın yüz atıyor. Son olarak da annen, bahçenin ortasından, canlı ve sesli: “Arda!”'],
      [N, 'Arda sana bakıyor. Bu, sabahki kahvaltıda babanın sana attığı bakışın tıpatıp aynısı. Bu ailede herkesin aynı bakışı var ve sıra er geç herkese geliyor.'],
      [N, 'Arda’nın yanında Ege duruyor; omzuna eğilip bir şey fısıldıyor. Arda başını iki yana sallıyor. Ege omuz silkip sana bakıyor: senin kardeşin, senin kararın.'],
      [N, 'Defne’nin kim olduğunu biliyorsun: üst kattaki, Kemal Bey’in kızı. Baban öğrenirse on iki yıllık balkon savaşı bir gecede ya bir düğüne ya da bir ateşkes ihlaline dönüşür.', 'arda_sir'],
      [N, 'Arda sana borçlu; dün gece bunu kendi ağzıyla kabul etti. Şimdi o borç ya büyüyor ya da ödeniyor, ve Arda’nın gözünde ikisi de aynı derecede korkutucu.', 'koz_arda'],
      [N, 'Baban çay bardağını tabağa bırakmış, annen karanfili vazoya yarım sokmuş ve öyle kalmış. Turgut Dayı telefonunu kaldırıp Arda’yı çekiyor; Cemil Bey bile gözünü evden ayırıp Arda’ya bakıyor. Bütün bahçe bir çocuğun yüzüne bakıyor.'],
      [N, 'Selin telefonuna, sonra sana bakıyor ve kalem kapağını ağzından çıkarıyor. Selin krizleri yönetir, ama bu krizi sana devrediyor; tek bir kaşını kaldırarak. Ne yapacaksın?']],
      ipucu: 'Kardeşinin sırrını bir yalanla örtebilirsin, kendi ağzından söylemesine izin verebilirsin ya da bütün aileye açabilirsin. Bu evde sırlar kimin elindeyse ona borçlanır.',
      choices: [
        { t: '“O mesajı ben yazdım. Arda’nın telefonundan. Şakaydı.”', to: 'b4', set: 'arda_kurtar', guven: { selin: -1 }, toast: 'Arda nefesini bıraktı.' },
        { t: 'Arda’nın omzuna dokun: “Söyle. Ben arkandayım.”', to: 'b4', set: 'arda_kendi', guven: { selin: +1 }, toast: 'Arda bir adım öne çıktı.' },
        { t: '“Defne. Üst kattaki. Kemal Bey’in kızı.”', to: 'b4', set: 'arda_ifsa', toast: 'Babanın elinden çay bardağı kaydı.' }] },

    b4: { set: 'kuzguncuk', on: ['arda', 'baba', 'anne'], lines: [
      [N, '“Ben yazdım” diyorsun ve herkes sana dönüyor. “Arda’nın telefonundan. Şaka.” Annen sana uzun uzun bakıp “Sen kime Defterim diyorsun?” diye soruyor. Yalanın bu kısmını, ne yazık ki, hesaplamamıştın.', 'arda_kurtar'],
      [N, 'Sevim Hanım telefonunu hemen çeviriyor: “Canlar, gelin hanımın kardeşinin bir sevgilisi varmış!” Ege bir an sana bakıyor; gözlerinde bir şey parlayıp sönüyor. Bir yalanın en çok kimi yaralayacağını hiçbir zaman önceden bilemezsin.', 'arda_kurtar'],
      [N, 'Arda bir adım öne çıkıyor; ellerini cebine sokup çıkarıyor. “Defne” diyor. “Üniversitede, hukuk okuyor, plak dinliyor. Bu kadar. Soyadını sormayın.” Annen önce gülümsüyor, sonra kaşlarını çatıyor, sonra yine gülümsüyor; yüzü kararsız bir trafik lambası gibi.', 'arda_kendi'],
      [N, 'Kimse soyadını sormuyor. Bir tek baban, çayını karıştırırken “Plak mı?” diyor. “Bizim üst katta da biri plak dinliyor, bütün gece.” Arda domates rengine dönüp yokuşun aşağısına, oradan kaçabilirmiş gibi, bakıyor.', 'arda_kendi'],
      [N, '“Defne” diyorsun. “Üst kattaki. Kemal Bey’in kızı.” Babanın elinden çay bardağı kayıp tabağa düşüyor ve mucizevi biçimde çatlamıyor. Annen elini ağzına götürüyor, Arda bir şey diyecek oluyor ama demiyor. Bu, borcun ödendiği değil, kapandığı an.', 'arda_ifsa'],
      ['baba', 'Kayalar’ın kızı mı? Saksılarının suyu benim gömleklerime damlayan Kayalar’ın? On iki yıldır otoparkıma araba koyan Kayalar’ın?', 'arda_ifsa'],
      [N, 'Kimse babana un çuvallarının üstündeki adı hatırlatmıyor, ama sen hatırlıyorsun: Kayalar Un. Babanın fırınındaki her ekmek o adamın ununda kabarıyor. Hayat bazen kötü bir senarist gibi davranıyor, ama tutarlı.', 'arda_ifsa'],
      [N, 'Annen sana dönüp “Sen biliyordun” diyor. Soru değil bu. Annenin cümleleri soru işaretsiz geldiğinde, cevabı zaten biliyordur.', 'arda_ifsa'],
      [N, 'Grup susmuyor: Turgut Dayı bir kalp atıyor, Nurten Teyze bir yüzük resmi, bir kuzen de balkondan balkona atlayan iki kedinin videosunu. Bayram fotoğrafı çoktan unutuldu. Alaz makinesinin ekranına bakıp kendi kendine kıkırdıyor.'],
      [N, 'Sevim Hanım telefonunu Arda’ya çeviriyor: “Canlar, aşk havası var!” Arda yüzünü ellerine gömüyor. Onur annesinin kolunu tutup telefonu nazikçe indiriyor: “Anne efendim, lütfen efendim.” Bu, Onur’un hayatında annesine karşı çıktığı ilk an olabilir; tarihî bir gün.'],
      [N, 'Arda’nın telefonu yeniden titriyor, bu kez gruptan değil. Arda’nın yüzü kırmızıdan beyaza, sonra yine kırmızıya dönüyor ve ekranı sana gösteriyor. Defne yazmış: “Grubunuzu babam gördü. Babamın telefonunda sizin grup yok ama Nurten Teyzen babamın kuzeninin karısıymış.”'],
      [N, 'Bu şehirde herkes herkesin kuzeninin karısı. Bir aile grubundan çıkan mesaj üç grupta, beş balkonda, iki apartmanda aynı anda okunur. Arda telefonu kapatıp gökyüzüne bakıyor; gökyüzü de bu mesajı okumuş gibi bir hâli var.'],
      [N, 'Bütün bu gürültünün ortasında anneannen sandalyesinden kalkıyor. Bastonunu almıyor, sana elini uzatıyor: “Gel, sana bir şey göstereyim. Bunlar konuşsun.”'],
      [N, 'Merdivenden alt kata iniyorsunuz. Anneannen her basamakta durup ayağıyla bir sonrakini yokluyor, elini tırabzandan hiç çekmiyor. Gözleri basamaklarda değil, karşı duvarda; merdivenleri görmüyor, ezberden iniyor.'],
      [N, 'Yedinci basamak gıcırdıyor; hep gıcırdardı. Anneannen o basamakta durup “Deden bunu tamir edecekti” diyor. “Kırk yıl oldu. Ben de bıraktım, gıcırdasın. Gıcırdamazsa evde kimse yok sanırım.”'],
      [N, 'Merdivenin dibindeki duvarda bir sıra fotoğraf asılı: annenin okul fotoğrafları, Turgut Dayı’nın askerliği, Selin’in bebekliği, seninki. Arda’nınki yok, yer kalmamış; en küçük olmanın bedeli. Anneannen her çerçevenin köşesine geçerken bir kez dokunuyor, sayar gibi.']],
      next: 'b5' },

    b5: { set: 'kuzguncuk_oda', on: ['anneanne'], lines: [
      [N, 'Alt kat. Tavan alçak, kepenkler yarı kapalı, içeri ince ışık çizgileri süzülüyor. Her şey beyaz çarşaflarla örtülü: bir sedir, bir sandık, bir dikiş makinesi, bir soba. Oda, uyuyan bir fil sürüsü gibi sessiz.'],
      [N, 'Duvarda yaprağı hiç koparılmamış eski bir takvim asılı. Hangi yılda kaldığını okumak için yaklaşman gerek, ama yaklaşmıyorsun; bu odanın zamanına dokunmak istemiyorsun.'],
      [N, 'Burayı çocukken “hayalet odası” diye bilirdin. Selin seni bir kere buraya beş dakikalığına kilitlemiş, sonra kapıyı kendisi ağlayarak açmıştı. O gün ikiniz de anneannenin sedirin altına sakladığı lokumları bulmuş, barışı onlarla imzalamıştınız.'],
      ['anneanne', 'Dedenin odası. Kırk yıl önce çarşafları ben örttüm. Bir kere de açmadım. Turgut açmak istiyor. Emlakçı adam açmak istiyor. Bayramdan sonra açacaklar.'],
      [N, 'Anneannen bir çarşafın ucunu kaldırıyor; altından pedallı, siyah, altın harfli bir dikiş makinesi çıkıyor. Tablasında, iğnenin altında, yarım kalmış beyaz, dantelli bir kumaş duruyor.'],
      ['anneanne', 'Annenin gelinliğini bu makinede diktim. Selin’in duvağını da dikecektim. Gözüm iğneyi görmüyor artık. İplik geçiremiyorum. Ben bir iplik geçiremiyorum, ev nasıl çeviririm?'],
      [N, 'Sandığın üstünde mavi kapaklı, ilkokul çocuklarının kullandığı cinsten bir okul defteri var. Kapağına anneannenin adı büyük, titrek harflerle yazılmış; harfler çocuk harfleri gibi, satırlara sığmıyor.'],
      [N, 'Defterin yanında bir kalem kutusu: iki kurşun kalem, yarısına kadar aşınmış bir silgi, bir kalemtıraş. Oysa anneannenin bir kâğıda yazı yazdığını hayatında hiç görmedin; alışveriş listelerini bile sana söyletir, sen yazardın.'],
      [N, 'Defteri almak için uzanıyorsun ve anneannen elini hızla defterin üstüne koyuyor: “O değil.” Sonra defteri sandığa koyup kapağı kapatıyor ve hiçbir şey olmamış gibi sana dönüyor. Bu kadının yetmiş sekiz yaşında bile refleksleri senden iyi.'],
      [N, 'Dün geceki telefonda anneannen “Gel, konuşuruz” demişti. Şimdi konuşuyor; ama söylediklerinin arasında bir şey eksik, ve o eksik sandığın içinde, mavi bir defterde duruyor.', 'anneanne_ara'],
      ['anneanne', 'Bu evi deden bana yaptı. Bu merdivenleri de. Ama merdivenleri yaparken benim yetmiş sekiz yaşına geleceğimi düşünmedi. Kim düşünür? Şimdi sen söyle. Sen bu evde büyüdün. Satayım mı?'],
      [N, 'Anneannen sedirin çarşafını kaldırıp oturuyor, sedirin yayı inliyor. Sana da yer gösteriyor, oturuyorsun. Çarşafın altından eski bir kumaşın ve eski bir tütünün kokusu yükseliyor; deden bu sedirde gazete okurmuş. Onu hiç görmedin, ama kokusunu tanıyorsun.'],
      [N, 'Kepenk aralığından bahçenin gürültüsü sızıyor: Turgut Dayı’nın kahkahası, Sevim Hanım’ın canlı yayını, babanın bir kez daha patlayan “Kayalar!” sesi. Burada, alt katta ise yalnızca sen ve anneannen varsınız. Ne diyeceksin?']],
      ipucu: 'Anneannen bir cevap istiyor ama aslında bir yanında durmanı istiyor. Hangi cevabı verirsen ver, onu kimin yerine verdiğini düşün.',
      choices: [
        { t: '“Satma anneanne. Merdivenleri biz çözeriz.”', to: 'b6', set: 'satma', guven: { selin: +1 }, toast: 'Anneannen çarşafı makinenin üstüne geri örttü.' },
        { t: '“Sen bilirsin anneanne. Ev senin.”', to: 'b6', set: 'sen_bilirsin', toast: 'Anneannen başını salladı. Bir şey bekliyordu.' },
        { t: '“Satma. Gel bizimle yaşa.”', to: 'b6', set: 'bizimle_yasa', toast: 'Anneannen güldü. “Annen beni üç günde yer.”' }] },

    b6: { set: 'kuzguncuk', on: ['anneanne', 'turgut', 'baba'], lines: [
      [N, 'Anneannen çarşafı dikiş makinesinin üstüne geri örtüp kenarını iki kez düzeltiyor. “Biz” diyor. “Bu evde en son biz diyen deden olmuştu.” Merdivenleri çıkarken elini tırabzana değil, senin koluna koyuyor.', 'satma'],
      [N, 'Anneannen başını sallıyor: “Ev benim, doğru. Ama ben de seninim. Bunu unuttun.” Sonra tırabzana tutunup tek başına çıkmaya başlıyor; üçüncü basamakta durup elini arkaya, sana doğru uzatıyor.', 'sen_bilirsin'],
      [N, 'Anneannen gülerken öksürüyor: “Annen beni üç günde yer, ben de onu dört günde. Sonra ikimiz birden seni yeriz.” Ama merdivenleri çıkarken, kimse duymasın diye, bir kez daha soruyor: “Sahiden mi?”', 'bizimle_yasa'],
      [N, 'Merdivenin başında anneannen soluklanıyor, bahçenin ışığı yüzüne vuruyor. “Bunu kimseye söyleme” diyor; sandığı mı kastediyor, başka bir şeyi mi, belli değil. “Herkesin bir sandığı var. Benimki alt katta.”'],
      [N, 'Bahçede okey masası kurulmuş: bayram okeyi, Karaca ailesinin tek kutsal geleneği. Masada anneanne, Turgut Dayı, baban ve dördüncü oyuncu bulunamadığı için emlakçı Cemil Bey var. Bu ailede düşmanlar bile ıstaka paylaşır.'],
      [N, 'Anneanne her bayram okeyde kazanır; herkes nedenini bilir, kimse söylemez. Bu yıl gözleri taşları zor seçiyor; parmak uçlarıyla sayıların kabartmasını okuyor, bir kütüphaneci titizliğiyle.'],
      [N, 'Sen anneannenin arkasında duruyorsun. Istakasında bir sıra var: kırmızı beş, kırmızı altı, bir boşluk, kırmızı sekiz; yedi eksik. Ortadaki destede ters duran taşlardan birinin kenarında küçücük, ojeli bir çizik görüyorsun.'],
      [N, 'Anneannenin kırmızı, bayramlık ojesi bu. Taşı geçen yıl işaretlemiş olmalı, ya da otuz yıl önce. Turgut Dayı taş çekmek için uzanırken anneannen masanın altından ayağıyla senin ayağına basıyor; mesaj alındı.'],
      ['turgut', 'Anne, satış meselesini bayramdan sonra konuşalım dedik ama Cemil Bey burada, fırsat bu fırsat. Alıcı hazır. Bir müteahhit. Buraya üç katlı güzel bir bina diker. Sana da bir daire verir. Asansörlü.'],
      ['anneanne', 'Asansörlü. Ben asansörde boğulurum Turgut. Çek taşını.'],
      [N, 'Cemil Bey taşını çekerken gözünü cepheden ayırmıyor: saçaktaki oymalar, pencere pervazları, bahçe duvarı. Taşı yanlış yere koyuyor. Anneannen “Cemil Bey, orası benim” diyor, sonra sana fısıldıyor: “Bu adam evime değil, arsama bakıyor.”'],
      [N, 'Annen mutfaktan bir tepsi çayla çıkıyor ve bardakları dağıtırken Turgut Dayı’nınkini en uzağa, tam bir karış öteye bırakıyor; sabah babana yaptığının aynısı. Bu evde annenin bir karışı, temyizi olmayan bir mahkeme kararıdır.'],
      [N, 'Baban taşını masaya bırakırken Turgut Dayı’ya bakıyor: “İkramiyeyi de sordun sabah. Gruba yazdın, bana borç verirsin diye.” Dayı gülüyor, baban gülmüyor. Masada iki adam, bir ev ve bir fırın var; okey bahane.', 'baba_konussun'],
      [N, 'Turgut Dayı ortadan bir taş çekiyor; ojeli taşın hemen yanındakini. Anneannenin ayağı ayağına daha da sıkı basıyor. Sıradaki çekiş anneannenin ve ojeli taş, kırmızı yedi, yani okey, ona gelecek. Bu el Turgut Dayı’ya güzel bir ders olabilir. Ne yapacaksın?']],
      ipucu: 'Bir hileye ortak olmak, onu yakalamak ya da görmezden gelmek. Bu masada kaybeden de kazanan da aynı aileden; ama kimin yanında oturduğun unutulmaz.',
      choices: [
        { t: 'Anneannenin kulağına eğil: “Sırada senin taşın var.”', to: 'b7', set: 'hile_ortak', toast: 'Anneannen gülümsemesini ıstakanın arkasına sakladı.' },
        { t: '“Anneanne, o taş işaretli.”', to: 'b7', set: 'hile_yakala', guven: { selin: -1 }, toast: 'Masada bir saniye sessizlik oldu.' },
        { t: 'Hiçbir şey görmemiş gibi yap, bahçeye çık', to: 'b7', set: 'hile_sus', toast: 'Arkandan bir “Okey!” sesi yükseldi.' }] },

    b7: { set: 'kuzguncuk', on: ['alaz', 'ege'], lines: [
      [N, 'Anneannen taşı çekiyor, ojeyi parmak ucuyla yokluyor, gülümsemesini ıstakanın arkasına saklıyor ve ıstakayı masaya vuruyor: “Okey!” Turgut Dayı ellerini havaya kaldırıyor; Cemil Bey ise bugün ilk kez gülüyor.', 'hile_ortak'],
      [N, 'Anneannen taşı çevirip sana uzatıyor: “Al, bunu sen sakla. Bir gün lazım olur.” Ojeli kırmızı yedi şimdi cebinde; bu aileden miras kalan ilk şey bir hile taşı, ne yalan söyleyeyim, çok yakışıyor.', 'hile_ortak'],
      [N, '“Anneanne, o taş işaretli” diyorsun. Bir saniye kimse kıpırdamıyor, sonra anneannen kahkahayı basıyor: “Otuz yıldır işaretli! Bunu söyleyen ilk kişi sensin. Aferin. Turgut, gördün mü, bu çocuk dürüst. Ev ona kalacak.” Turgut Dayı’nın yüzü yere düşüyor.', 'hile_yakala'],
      [N, 'Bahçeye çıkıyorsun. Arkandan bir “Okey!” sesi, hemen ardından Turgut Dayı’nın homurtusu geliyor. Erik ağacının altında durup taşların masaya vuruşunu dinliyorsun; uzaktan yağmur sesi gibi.', 'hile_sus'],
      [N, 'Bahçenin arka köşesinde, duvarın dibinde Alaz oturmuş, makinesinin ekranında bayram fotoğraflarına bakıyor. Seni görünce elini kaldırıyor: “Gel, sana bir şey göstereceğim. Bunu kimse görmedi.”'],
      [N, 'Ekranda, bayram fotoğrafından sonra herkes dağılırken çekilmiş bir kare var. Arkada yokuş, önde erik ağacı. Kadrajın bir kenarında sen bir şeye gülüyorsun; öbür kenarında Ege var ve sana bakıyor.'],
      [N, 'Ege’nin yüzü bulanık değil, gözleri net. Alaz bu kareyi yakınlaştırmış, geri almış, yine yakınlaştırmış; ekrandaki küçük çubuk bunun en az üçüncü kez yapıldığını ele veriyor.'],
      ['alaz', 'Fotoğrafçılık kuralı: biri birine böyle bakıyorsa kadraja almak zorundasın. Yoksa fotoğrafa ihanet olur. Ben ihanet etmem. Sadece soruyorum: hikâye ne?'],
      [N, 'Alaz bunu hafif bir sesle soruyor, ama makinenin kayışını parmağına üç kez dolamış. Kayış parmağını sıkıyor, parmak ucu kıpkırmızı oluyor; o ise hiç fark etmiyor.'],
      [N, 'Ekranı kaydırıyor; sonraki karede Ege yok, bir sonrakinde de yok, ama dördüncüde yine var. Hep aynı yöne, hep aynı yere bakıyor. Alaz’ın parmağı ekranda duruyor: “Bu açı rastlantı değil. Bunu ölçebilirim. Mesleğim bu.”'],
      [N, 'Bir dakika önce okey masasında ayağına basan anneanne şimdi pencereden size bakıyor, gülümseyerek. Bu evde bir pencerenin ne kadar şey gördüğünü kimse bilmez; anneanne hariç.'],
      ['alaz', 'Bir de şu var: Selin Hanım’ın on dördüncü maddesi. Aile bireyleriyle duygusal ilişki yok. Ege de artık aile bireyi. Damadın kardeşi. Yani o da yasak. Bu düğünde ikimiz de yasaklıyız. Güzel bir başlangıç.'],
      [N, 'Ekranda Ege sana bakmaya devam ediyor; Alaz da kadrajın dışından sana bakıyor. İki bakışın arasında kalmak, bayram trafiğinde kalmaktan daha sıkışık. Ne diyeceksin?']],
      ipucu: 'Bir fotoğrafçı bir kareyi sana gösteriyorsa ondan bir cevap bekliyor. Neyi anlattığın kadar, neyi anlatmadığın da onun bir sonraki karesini değiştirir.',
      choices: [
        { t: '“Eski hikâye. Lise. Bitti.”', to: 'b7c', set: 'alaz_eski', toast: 'Alaz kareyi silmedi. Ama klasörünü değiştirdi.' },
        { t: '“O kareyi sil. Bu hikâye seni ilgilendirmez.”', to: 'b7c', set: 'alaz_ters', guven: { alaz: -1, ege: +1 }, toast: 'Alaz makineyi kapattı.' },
        { t: '“Sen de bana bakıyordun. Seni kim kadraja alıyor?”', to: 'b7c', set: 'alaz_bakis', guven: { alaz: +1 }, toast: 'Alaz’ın kulakları kızardı. Rize kırmızısı.' }] },

    b7c: { set: 'kuzguncuk_oda', on: ['turgut', 'anneanne'], lines: [
      [N, 'Alaz “Eski hikâye” diye tekrarlıyor. “En sevdiğim tür.” Kareyi silmiyor; makinede bir klasör açıp kareyi oraya taşıyor. Klasörün adını göremiyorsun, ama çok kısa bir ad.', 'alaz_eski'],
      [N, 'Alaz makineyi kapatıyor: “Tamam. Ama silinmez; fotoğraf hiçbir zaman silinmez, sadece kimse bakmaz.” Kalkıp üçayağını topluyor. Gülüyor, ama gülüşü makinesinin kapağı gibi: kapalı.', 'alaz_ters'],
      [N, 'Alaz bir an kıpırdamıyor. Sonra küçük makineyi kaldırıp seni hiç sormadan, yakından çekiyor. Kâğıt makineden çıkarken “Ödeştik” diyor; kulakları Rize kırmızısı. Fotoğrafı bu sefer sana vermiyor, kendi cebine koyuyor.', 'alaz_bakis'],
      [N, 'Bahçeden içeri dönerken merdivenin başında bir gölge görüyorsun: Cemil Bey. Telefonunun fenerini açmış, tek başına alt kata iniyor ve her basamakta bir fotoğraf çekiyor, basamakları sayar gibi.'],
      [N, 'Peşinden iniyorsun. Alt katın kapısı aralık; Cemil Bey odanın ortasında telefon ışığını çarşafların üstünde gezdiriyor: sedir, sandık, takvim. Bir çarşafın ucunu iki parmağıyla kaldırıp dikiş makinesine bakıyor ve bir şey not ediyor.'],
      [N, 'Turgut Dayı merdivenin başında beliriyor. Fısıldıyor, ama alt katın tavanı alçak ve fısıltı bile burada yankı yapıyor: “Çabuk bak Cemil. Annem okeyde. Kaç metre? Tavan yüksekliği? Müteahhit soracak.”'],
      ['turgut', 'Sen burada ne arıyorsun? Yok bir şey. Cemil Bey tuvaleti arıyordu. Değil mi Cemil? Tuvalet. Alt katta. Kırk yıldır kapalı tuvalet.'],
      [N, 'Cemil Bey telefonunu cebine sokuyor, sonra yeniden çıkarıyor; fener hâlâ açık ve tavana vuruyor. Köşede eski bir su lekesi beliriyor, bir harita gibi, bir ada gibi.'],
      [N, 'Sandığın kapağı hafif aralık kalmış ve anneannenin mavi defterinin köşesi görünüyor. Cemil Bey’in ışığı defterin üstünden geçerken bir an o büyük, titrek harfleri aydınlatıyor, sonra yoluna devam ediyor.'],
      [N, 'Yukarıdan anneannenin sesi geliyor: “Turgut! Taş çek!” Turgut Dayı irkiliyor, Cemil Bey’in ışığı titriyor. İkisi de sana bakıyor; sırrı bilen ama henüz ağzını açmamış üçüncü kişiye. Ne yapacaksın?']],
      ipucu: 'Bir evi satmak isteyenle o evde büyüyen aynı odada duruyor. Bu odayı kimin gözüyle göstereceğin, pazartesi sabahını değiştirir.',
      choices: [
        { t: 'Kapıyı göster: “Tuvalet yukarıda. Buyurun.”', to: 'b8', set: 'cemil_engel', toast: 'Cemil Bey merdiveni tek seferde çıktı.' },
        { t: 'Yukarı seslen: “Anneanne! Misafirin alt kata inmiş!”', to: 'b8', set: 'cemil_haber', guven: { selin: +1 }, toast: 'Yukarıda bir okey taşı yere düştü.' },
        { t: 'Gezdir: “Tavan akıyor, fare de var, bir de hayalet. Dedem.”', to: 'b8', set: 'cemil_korkut', toast: 'Cemil Bey not almayı bıraktı.' }] },

    b8: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Akşam oluyor, ziyaret bitiyor. Sevim Hanım canlı yayını kapatıyor; yüz on dört kişi izlemiş, ki bu, bir bayram ziyareti için fena değil. Onur Selin’e çay taşıyor. Ege yanına gelip “Aşağı inelim mi?” diyor. “İskeleye. Yedi yıl önce son kez orada konuşmuştuk.”'],
      [N, 'Cemil Bey’e yukarıyı gösteriyorsun; kapının kenarında durup kolunu bir garson gibi uzatıyorsun. Cemil Bey merdiveni tek seferde çıkıyor. Turgut Dayı arkasından bakıp sana dönüyor: “Sen benim yeğenimsin ama annemin torunusun.” Bu bir iltifat mı, bir şikâyet mi, çözemiyorsun.', 'cemil_engel'],
      [N, 'Yukarıda bir okey taşı yere düşüyor ve anneannen merdivenin başında beliriyor, bastonsuz, tırabzana tutunarak. “Cemil Bey” diyor, “benim evimde tuvalet yukarıdadır. Kırk yıldır.” Cemil Bey özür dileyip çıkıyor; Turgut Dayı annesinin yüzüne bakamıyor.', 'cemil_haber'],
      [N, 'Cemil Bey’i odada gezdiriyorsun. Tavandaki lekeyi gösterip “Her kış akar” diyorsun, sobanın arkasını gösterip “Fare”, takvime dokunup “Dedem. Gece gelir, takvimi koparmayın diye.” Cemil Bey not almayı bırakıyor, Turgut Dayı gözlerini kapatıyor. Cemil Bey merdivende iki kez arkasına bakıyor.', 'cemil_korkut'],
      [N, 'Kuzguncuk iskelesi. Akşamın son ışığı suyun üstüne yayılmış, karşıda Avrupa yakasının ışıkları birer birer yanıyor. İskelenin tahtaları yıpranmış, ucundaki fener yanıyor; bir balıkçı oltasını sabırla topluyor.'],
      [N, 'Ege iskelenin ucunda, babaya oturuyor; sen de yanına. Ayaklarınız suyun üstünde sallanıyor. Yedi yıl önce de tam böyle oturmuştunuz ve Ege sana bir kaset vermişti. Bugün elleri boş.'],
      [N, 'Ege’nin ellerine bakıyorsun; parmak uçları yedi yıl düğmelere, kablolara dokunmaktan nasır tutmuş. Sol elinin yüzük parmağında ince, solmuş bir iz var; yüzük mü, saat kayışı mı, yanık mı, soramıyorsun. Ege elini cebine sokuyor.'],
      [N, 'Ege sana dönmeden konuşuyor: “Annem burada kalacağımı sanıyor, düğüne kadar. Sonra dönerim sanıyor. Ben ona bir şey söylemedim.” Ne söylemediğini sormuyorsun, o da devam etmiyor. Su tahtaların altında, ikiniz yerine, konuşuyor.'],
      ['ege', 'Berlin güzeldi. Soğuktu. Bir stüdyoda başkalarının şarkılarını temizledim. Yedi yıl boyunca başkalarının nefes seslerini sildim. Bir gün fark ettim ki benim sesim kalmamış.'],
      [N, 'Ege kulaklığını çıkarıp avucunda çeviriyor. Kulak yastığının üstünde yarısı kopmuş eski bir çıkartma var: bir kaset resmi. Lisede senin yapıştırdığın çıkartma, yedi yıl Berlin’de yaşamış.'],
      [N, 'Suyun üstünden bir vapur geçiyor; dalgaları iskeleye ulaşıp tahtaların altında bir süre konuşuyor, sonra susuyor. Ege vapur gözden kaybolana kadar bakıyor. “Berlin’de deniz yoktu” diyor. “Bir nehir vardı. Nehir konuşmaz. Sadece geçer.”'],
      [N, 'Ege’ye sarıldığında kulaklığın soğukluğu boynuna değmişti. Şimdi o çıkartmayı görüyorsun; yedi yıl bir kulaklığın üstünde, sessizce taşınmış.', 'ege_saril'],
      [N, 'Ege senin “Görüldü” şakanı hatırlayıp tek başına gülüyor. “Biliyor musun” diyor, “bunu sana yedi yıl söyleyemedim. O mesaj. Sana ‘Gitmemi ister misin?’ diye yazdım. Sen gördün, cevap vermedin. Ben de gittim.”', 'ege_sakasi'],
      ['ege', 'O mesajı sana yazmıştım. Uçaktan önce. Gitmemi ister misin, diye. Sen gördün. Cevap vermedin. Ben de cevabı bu sandım. Neden, hiç sormadım. Şimdi soruyorum. Neden Görüldü?'],
      [N, 'O gece telefonunun ekranı gözünün önüne geliyor: mesaj, klavyenin üstünde bekleyen parmağın, yazıp sildiğin üç cümle. Sonra ekranı kapatıp yorganın altına girişin. Sabah olduğunda uçak çoktan kalkmıştı.'],
      [N, 'Ama bir şey daha vardı. Ege mesajdan önce bir mektup yazacağını söylemişti: “Mesaj kısa, mektup uzun.” Mektup hiç gelmedi; sen de mektubu beklerken mesajı cevapsız bıraktın.'],
      [N, 'Ege sana bakıyor. Arkanızda, iskelenin fenerinin altında bir sinek inatla dönüyor; balıkçı çoktan gitmiş. Ne diyeceksin?']],
      ipucu: 'Yedi yıllık bir sorunun cevabı tek bir kelime olabilir. Ama hangi kelimeyi seçtiğin, Ege’nin bu düğünde nerede duracağını değiştirir.',
      choices: [
        { t: '“Korktum. O kadar.”', to: 'b9', set: 'ege_korktum', guven: { ege: +1 }, toast: 'Ege kulaklığını boynuna geri taktı. Yavaşça.' },
        { t: '“Sen gittin, Ege. Mektup yazacaktın. Yazmadın.”', to: 'b9', set: 'ege_sen_gittin', toast: 'Ege’nin yüzünden bir şey geçti. Şaşkınlık.' },
        { t: '“Geçmişte kaldı. Ablamın düğünü, abinin düğünü... Bırakalım.”', to: 'b9', set: 'ege_gecmis', guven: { ege: -1 }, toast: 'Ege suya bir taş attı.' }] },

    b9: { set: 'iskele', mood: 'gece', on: ['ege', 'selin'], lines: [
      [N, '“Korktum” diyorsun. Ege başını sallıyor ve uzun süre bir şey demiyor. Sonra kulaklığını, bir şeyi yerine koyar gibi yavaşça, boynuna geri takıyor. “Ben de” diyor. “O yüzden mesaj yazdım. Mektup yazmaya korktum.”', 'ege_korktum'],
      [N, '“Mektup yazacaktın” diyorsun. Ege sana dönüyor ve yüzünden gerçek bir şaşkınlık geçiyor. “Yazdım” diyor. “Yazdım ve verdim. Gitmeden bir gün önce, elden.” Kime verdiğini sormana fırsat kalmadan kendi kendine susuyor.', 'ege_sen_gittin'],
      [N, '“Geçmişte kaldı” diyorsun. Ege yerden küçük bir taş alıp suya atıyor; taş bir kez sekip batıyor. “Doğru” diyor. “Bayram ziyaretinde geçmiş konuşulmaz. Bir dahaki bayrama.” Gülüşü suyun üstünde uzun süre asılı kalıyor.', 'ege_gecmis'],
      [N, 'İskelenin başında ayak sesleri: Selin, elinde telefonu, yüzünde akşamın son ışığı. İkinizi yan yana görünce duruyor; bir şey söyleyecek gibi ağzını açıyor, sonra kapatıyor.'],
      ['selin', 'Annem çağırıyor. Turgut Dayı alıcıyı pazartesi getiriyormuş. Bir de yarın gelinlik provası var, Sevim Hanım da gelecekmiş. Ve Sevim Hanım gelinliği beğenmemiş. Canlı yayında söylemiş.'],
      [N, 'Selin bunu söylerken Ege’ye bakmıyor, Ege de Selin’e. Üç ay sonra aynı ailenin iki çocuğu olacaklar ve şu an iskelenin iki ayrı tahtasını büyük bir dikkatle inceliyorlar.'],
      [N, 'Ege’nin az önceki şaşkın yüzü aklına geliyor: “Yazdım ve verdim. Elden.” Selin’in yüzüne bakıyorsun. Selin kalem kapağını ağzına götürüyor, ama elinde kapak yok; dişleri boşluğu ısırıyor.', 'ege_sen_gittin'],
      [N, 'Ege kalkıp pantolonunun tozunu silkiyor ve Selin’e, ilk kez abla diyerek, “Tebrik ederim, abla” diyor. Selin yorgun bir gülümsemeyle “Daha üç ay var” diyor. “Tebrik için erken.”'],
      [N, 'Ege iskeleden çıkarken yanından geçiyor, omzu omzuna değmiyor. Bir an durup sana değil, Selin’e dönüyor: “Ben bir şey vermiştim, gitmeden. Unuttum mu, verdim mi, bilmiyorum artık.” Selin cevap vermiyor, Ege de beklemeden yokuşa doğru yürüyor.'],
      [N, 'Selin yanına oturuyor, ayakkabıları suyun bir karış üstünde sallanıyor. “Çocukken burada ayaklarımızı suya sokardık” diyor. “Anneannem kızardı, deniz soğuk, hasta olursunuz derdi. Hiç hasta olmadık.” Sesi bir şeyin etrafında dolaşıyor, ama üstüne basmıyor.'],
      [N, 'Yokuşun yukarısında anneannenin evinin ışıkları yanıyor; alt katın penceresinde de, kırk yıldır yanmayan bir ışık. Ya biri çarşafları kaldırdı ya da anneannen sandığı açtı.'],
      [N, 'Selin kalkıp eteğinin tozunu silkiyor ve seni kaldırmak için elini uzatıyor. Elini tutuyorsun; Selin bırakmadan bir an duruyor. “Sana bir gün bir şey anlatacağım” diyor. “Düğünden önce, söz. Ama bugün değil. Bugün yeterince kriz oldu.”'],
      [N, 'Tablosunda bunun kaçıncı kriz olduğunu sormuyorsun. Selin telefonunu açıp bir satırı kırmızıdan sarıya çeviriyor; satırın adını görmene fırsat vermeden ekranı kapatıyor.'],
      [N, 'Annen arıyor: “Hadi gidiyoruz. Anneannen bu gece yalnız kalmasın diye kalmanı istiyor, istersen kal.” Arkadan babanın sesi geliyor: “Son vapur on bir buçukta, Üsküdar’dan.” Telefon kapanıyor.'],
      [N, 'Selin bekliyor, Ege bekliyor, yokuşun tepesinde anneannenin ışığı bekliyor. Bu gece herkes seni bekliyor; ne güzel, ne yorucu. Ne yapacaksın?']],
      ipucu: 'Bu gece nerede uyuduğun, yarın sabah kimin yüzünü ilk göreceğini belirler. Bir ev, bir aile, bir vapur.',
      choices: [
        { t: '“Anneannede kalıyorum.”', to: 'b10', set: 'anneanne_kal', guven: { selin: +1 }, toast: 'Yokuşun yukarısında bir perde aralandı.' },
        { t: 'Ailenle eve dön', to: 'b10', set: 'eve_don', toast: 'Arabada Arda omzunda uyudu.' },
        { t: '“Ben son vapura yürüyeceğim. Biraz yalnız.”', to: 'b10', set: 'son_vapur', guven: { ege: +1 }, toast: 'Ege “Ben de o tarafa” dedi.' }] },

    b10: { tel: { ad: 'Karacalar Resmi 👨‍👩‍👧‍👦', tur: 'grup' }, set: 'kuzguncuk', mood: 'gece', on: [], son: true, lines: [
      [N, 'Anneannenin evinde kalıyorsun. Sedire bir yatak yapılıyor; çarşaflar naftalin ve kolonya kokuyor. Gece yarısı alt kattan bir sandık kapağının sesi, ardından bir kalemin kâğıda sürtünmesi geliyor. Biri yavaş yavaş, harf harf bir şey yazıyor.', 'anneanne_kal'],
      [N, 'Arabada Arda omzunda uyuyor. Telefonu elinden kayıyor ve ekranı yanıyor: “Defter: Babam her şeyi duymuş.” Arda uyanmıyor. Telefonu ters çevirip cebine koyuyorsun; bu ailede herkes er geç herkesin telefonunu ters çeviriyor.', 'eve_don'],
      [N, 'Üsküdar’a yürüyorsun; Ege “Ben de o tarafa” diyor. Yol boyunca konuşmuyorsunuz. İskelede ayrılırken Ege kulaklığını çıkarıp senin boynuna takıyor: “Yarın geri alırım.” Kulaklıktan bir şarkı geliyor. Taraf B.', 'son_vapur'],
      [N, 'Gece yarısına doğru telefonun titriyor; gruptan değil, Alaz’dan. Bir fotoğraf: bayram portresi. On bir kişi telefonuna bakıyor, bir tek anneanne makineye.'],
      [N, 'Fotoğrafta kimin nerede durduğu bir ömür konuşulacak: anneanne ortada, tahta sandalyesinde. Baban ve Turgut Dayı iki uçta, birbirine bakmamak için iki ayrı ağaca yaslanmış. Arda en arkada, kıpkırmızı. Sevim Hanım telefonunu indirmemiş; kadrajın içinde ikinci bir kadraj.'],
      [N, 'Ama fotoğrafın bir köşesi yakınlaştırılmış ve Alaz kırmızı kalemle bir daire çizmiş. Dairenin içinde sen varsın; sen de telefonuna bakmıyorsun, kimseye bakmıyorsun. Gözlerin kadrajın dışında, bir yerde.'],
      [N, 'Altında Alaz’ın notu var: “Herkes telefona bakarken neye bakıyordun? Yarın provada söylersin. Fotoğrafçı olarak soruyorum. Sadece fotoğrafçı olarak.” İki kez “fotoğrafçı” demesi, bir kez demesinden daha az inandırıcı.'],
      [N, 'Bir dakika sonra Selin yazıyor: “Yarın saat onda Moda’da, terzide. Sevim Hanım gelinliği değiştirtmek istiyor. Annem ‘dünürle kavga etmem’ diyor. Bu durumda kavgayı kim edecek? Sen. Lütfen erken gel.”'],
      [N, 'Saat birde üçüncü mesaj gruptan geliyor. Turgut Dayı: “Pazartesi on birde annemin evinde alıcıyla görüşme. Herkes davetli. Bayram tatlısı da getirin.” Altında anneannenin üç saniyelik sesli mesajı: yalnızca bir nefes ve tek bir kelime. “Hayır.”'],
      [N, 'Grup bir süre sessiz kalıyor. Sonra annen anneannenin mesajının altına bir kalp atıyor; ardından baban, grupta hayatında attığı ilk kalbi. Sonra Selin, sonra Arda, uzun bir aradan sonra da sen. Turgut Dayı’nın mesajının altı ise çöl gibi boş.'],
      [N, 'Ekranı kapatmadan önce anneannenin mesajını bir kez daha dinliyorsun: bir nefes ve bir hayır. Yetmiş sekiz yıl tek kelimeye sığmış. Yarın bir gelinlik provası var, ama bu gece bir evin kaderi üç saniyelik bir ses kaydında duruyor.']],
      gelecek: 'Ertesi sabah Moda’da gelinlik provası: dünür Sevim Hanım’ın canlı yayını, terzinin iğneleri, Alaz’ın sorusu ve Ege’nin unuttuğu bir mektubun izi.' }
  }
};
