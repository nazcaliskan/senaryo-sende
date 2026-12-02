import { N } from '../_ortak.js';

// Yirmi Bir Vuruş · Bölüm 1: "Basma Sakın"
// Eski kısa hikâyenin (src/stories/gece.js) tohumundan: bir haftalık bekçilik, Salih'in kuralı, gece yarısı
// yirmi bir vuruş, kendi kendine çalan nota, komşu Feride. Yeni: emlakçı Kerem, tapu/satış takvimi (yedinci günün sabahı imza).
// Bitiş: üçüncü basamağın altındaki teneke kutu ve taze not: "Yeni gelen basmadı. İyi. Adı ne?" (`son: true`).
// YENİ KARAKTER (index.js cast'ında): kerem (Emlakçı Kerem). Mekânlar: yali, mahzen, kuzguncuk_oda (Feride'nin ahşap evi).
// Bayraklar (sonraki bölümler okur):
//   kurali_sordu / soz_verdi / alay_etti        Salih'in kuralına cevap
//   satisi_sordu / kerem_yaka / piyano_caldi    Kerem'le salonda (piyano_caldi: ses vermeyen tuş)
//   oda_bakti / mutfak_bakti / el_salladi       ilk akşam (kupür, ıslak bardaklar, Feride'nin mesajı)
//   ilk_gece_indi / ilk_gece_komsu / tel_buldu  gece yarısı nereye gidildi; piyanodaki tel bulundu mu
//   atladi / carpiya_bakti / geri_cikti         ilk gece merdivende
//   geri_dondu / feridede_kaldi / nermini_sordu Feride'nin evinde
//   yolunu_kesti / cay_koydu / salihi_izledi    şafakta tepsi
//   kereme_anlatti / kereme_yalan / kerem_davet Kerem'in telefonu
//   basamagi_kaldirdi / feride_tanik / iz_birakmadi   basamağı nasıl kaldırdın
// Güven: salih, feride, kerem (iliskiler), iz (gizli: kilit delil sayacı, başlangıç 0).

export const bolum1 = { ad: 'Basma Sakın', start: 'a1', nodes: {
  a1: { bolum: 'Bölüm 1 · Basma Sakın', mood: 'gece', on: ['salih', 'kerem'], lines: [
    [N, 'Bekçi anahtarları avucuna bırakıyor, sonra içlerinden en paslısını, sanki fikrini değiştirmiş gibi, parmaklarının arasından usulca geri çekiyor.'],
    [N, 'Arkanda ağır bir kapı kapanıyor ve Sabuncuzade Yalısı’nın buz gibi taşlığında yalnız kalıyorsun. Havada tuz, rutubet ve çok eski, inatçı bir lavanta kokusu var.'],
    ['kerem', 'Salih Usta, o da yalının anahtarı. Bir haftalığına bütün anahtarlar {ad}’da kalacak, öyle konuşmuştuk.'],
    ['salih', 'Siz konuştunuz. Ben konuşmadım.'],
    [N, 'Sesi derin ve kısık; her kelimeyi ağzından çıkarmadan önce tartıyor, sanki bir tane fazla söylerse bir şey bozulacakmış gibi.'],
    [N, 'Salih altmışını geçmiş, iri, ağır bir adam; bıyıkları tütünden sararmış. Şapkasını çıkarmıyor, gözlerini de senden kaçırmaya kararlı görünüyor.'],
    [N, 'Kerem ise genç bir emlakçı, gülümsemesi hazır, ceketi bir beden büyük, ayakkabıları dünkü kadar yeni. Elindeki dosyayı göğsüne bastırmış, kalkan niyetine tutuyor.'],
    [N, 'Ev seni beklemiyor, seni tartıyor. Taşlığın iki yanındaki kapılar kapalı, merdiven yukarıda karanlığa karışıyor ve avizenin kristalleri hiç esmeyen bir rüzgârla hafifçe şıngırdıyor.'],
    ['kerem', 'Kısaca anlatayım. Ev satılıyor. Yedi gün sonra, pazartesi sabahı tapuda imza var. Sigorta o güne kadar evde birinin kalmasını şart koştu.'],
    ['kerem', 'O biri de sensin. Isınma var, sıcak su var. İnternet yok. Ama manzara var. Manzara internetten iyidir, ben hep söylerim.'],
    [N, 'Kerem kendi esprisine kendisi gülüyor, Salih gülmüyor. Senin de gülmen gerekiyor aslında, ama boğazına bir tutam tuz kaçmış gibi ses çıkmıyor.'],
    [N, 'Salih Kerem’i dinlemiyor bile; gözü salonun öbür ucunda, merdiven altındaki alçak, kilitsiz, koyu yeşil kapıda.'],
    ['salih', 'Her odaya girebilirsin. Yalnız mahzene inme.'],
    [N, 'Paslı anahtarı ceketinin iç cebine koyup düğmesini ilikliyor ve parmakları, kapıyı tutan bir el gibi, düğmenin üstünde bir süre kalıyor.'],
    ['salih', 'İnecek olursan da üçüncü basamağa basma.'],
    [N, 'Kerem’in gülümsemesi yüzünde donup kalıyor. Bu cümleyi daha önce de duymuş belli ki, ama bu kadar ciddi söylendiğini ilk kez duyuyor.'],
    [N, 'Bir haftalık bir iş, boş bir ev ve tek bir kural. Ne yalan söyleyeyim, kural bir haftalık bir iş için kulağına fazla ağır geliyor.']],
    ipucu: 'Salih’e ne dersen de, bir hafta boyunca aynı adamla konuşacaksın; yalnızca sana bakışı değişecek.',
    choices: [
      { t: 'Gözlerinin içine bakarak sor: “Neden?”', to: 'a1b', set: 'kurali_sordu', guven: { salih: -1 } },
      { t: '“Söz. İnmeyeceğim.”', to: 'a1b', set: 'soz_verdi', guven: { salih: +1 } },
      { t: 'Gül: “Ne var aşağıda, hayalet mi?”', to: 'a1b', set: 'alay_etti', guven: { kerem: +1, salih: -1 } }] },

  a1b: { mood: 'gece', on: ['salih', 'kerem'], lines: [
    [N, 'Salih uzun uzun yüzüne bakıyor; şimdi cevap verecek sanıyorsun, ama vermiyor.', 'kurali_sordu'],
    ['salih', 'Bazı soruların cevabını bilen, o cevapla yaşamak zorunda kalır {kh}. Sen burada bir haftalıksın. Bir hafta için değmez.', 'kurali_sordu'],
    [N, 'Salih başını hafifçe eğiyor ve omzundan bir yük iniyor sanki, bu sözü otuz yıldır birinden bekliyormuş gibi.', 'soz_verdi'],
    ['salih', 'Sözünün eri ol. Bu evde sözünü tutanlara bir şey olmaz.', 'soz_verdi'],
    [N, 'Kerem kahkahayı basıyor, Salih gülmüyor ve Kerem’in kahkahası taş duvarlara çarpa çarpa, utanarak sönüyor.', 'alay_etti'],
    ['salih', 'Hayalet olsa iyiydi. Hayaletin karnı acıkmaz.', 'alay_etti'],
    [N, 'Kerem Salih’in arkasından bakıp sana dönerek omuz silkiyor; bu omuz silkmede bir özür de var, gizli bir rahatlama da.'],
    [N, 'Salih kapıdan çıkıyor, ayak sesleri bahçe yolunda uzaklaşıyor ve az sonra iskelenin yanındaki küçük kulübenin kapısı gıcırdıyor.'],
    [N, 'Kapı kapanmadan bir şey daha duyuyorsun: Salih alçak sesle, hesap yapar gibi kendi kendine konuşuyor. “Biri daha” diyor, sonra ses kesiliyor.'],
    [N, 'Kerem dosyayı koltuğun koluna bırakıp derin bir nefes veriyor ve omuzları tam bir karış aşağı iniyor.'],
    [N, 'Bahçeden giren soğuk hava salondaki örtüleri kabartıyor; beyaz örtüler bir an nefes alır gibi şişip iniyor.'],
    ['kerem', 'Kusura bakma. Salih Usta otuz yıldır bu evin bekçisi. Ev ona değil, o eve alışmış. Gel, salonu göstereyim. Piyanoyu görünce bana hak vereceksin.']],
    next: 'a2' },

  a2: { mood: 'gece', on: ['kerem'], lines: [
    [N, 'Salon, Boğaz’a bakan uzun bir oda. Pencerelerin önünde ağır kadife perdeler var ve güveler kenarlarından epey bir ziyafet çekmiş.'],
    [N, 'Bütün mobilyalar beyaz örtülerin altında, yalnızca köşedeki siyah piyano açıkta ve kapağında tek bir toz zerresi yok.'],
    ['kerem', 'Garip, değil mi? Her yer toz, piyano tertemiz. Salih Usta siliyordur herhalde. Ya da...'],
    [N, 'Cümlenin gerisini getirmiyor, gülümsemekle yetiniyor. Yine de, fark ettirmeden, piyanodan bir adım uzaklaşıyor.'],
    ['kerem', 'Üst katta yatak odaları, aşağıda mutfak. En aşağıda da işte...'],
    [N, 'Parmağıyla yeşil kapıyı gösteriyor ama kapıya bakmıyor; bakışı pencereden denize kaçıyor.'],
    ['kerem', 'Aslında anlatmam yasak. Ama madem bir hafta burada yaşayacaksın, bil. Bu evin bir hikâyesi var. Emlakçılar hikâyeli evleri sevmez.'],
    [N, 'Duvarlarda solmuş fotoğraflar asılı: bir düğün, bir kayık gezintisi, bahçede bir gül ağacının önünde poz veren uzun boylu bir kadın. Birinin yeri boş, duvarda yalnızca çerçevenin bıraktığı açık renkli bir dikdörtgen kalmış.'],
    [N, 'Halılar sarılıp duvarın dibine dizilmiş, yalnızca piyanonun önündeki küçük halı serili. Koyu kırmızı, sık dokunmuş ve otuz yıllık bir evde olmayacak kadar yeni.'],
    [N, 'Dışarıda bir vapur uzun uzun düdük çalarken Kerem önce saatine, sonra sana bakıyor.']],
    ipucu: 'Kerem sana üç şeyden birini bırakabilir: bir bilgi, bir yakınlık ya da gece yarısına kadar kulağında kalacak bir ses.',
    choices: [
      { t: 'Sor: “Bu ev neden otuz yıl boş kaldı? Neden şimdi satılıyor?”', to: 'a2a', set: 'satisi_sordu' },
      { t: 'Ceketinin yakasını düzelt: “Bu kadar gergin olmana gerek yok.”', to: 'a2b', set: 'kerem_yaka', guven: { kerem: +1 } },
      { t: 'Piyanonun başına geç, tuşlara dokun.', to: 'a2c', set: 'piyano_caldi' }] },

  a2a: { mood: 'gece', on: ['kerem'], lines: [
    ['kerem', 'Kısa cevap: satılamazdı. Tapu bir kızın üstüne kayıtlı. Nermin Sabuncuzade. Otuz yıl önce, bir kasım gecesi kaybolmuş.'],
    ['kerem', 'Ölmüş değil, kaybolmuş. Hukuk böyle işlerde ağır yürür. Cesedi bulunmayan birinin evi kimseye kalmaz.'],
    [N, 'Kerem dosyayı açıp kapatıyor ama sayfalara bakmıyor, hepsini çoktan ezberlemiş.'],
    ['kerem', 'Geçen ay mahkeme karar verdi. Gaiplik kararı. Yani devlet artık “bu kız yok” diyor. Kuzeni Tayfun Bey mirasçı oldu. Satış da benim ilk büyük işim.'],
    ['kerem', 'Tayfun Bey’i görsen anlarsın. İstanbul’da yaşamıyor bile. Evin fotoğrafını ilk kez benim telefonumda gördü. “Şu yeşil kapı ne?” dedi. “Mahzen” dedim. “Betonlarız” dedi.'],
    ['kerem', 'Pazartesi sabahı tapudayız. O zamana kadar ev ayakta, sağlam ve sakin dursun. Bütün istediğim bu.'],
    [N, 'Son cümleyi söylerken gözü mahzen kapısında ve sakin kelimesinin üstüne basa basa, biraz da kendini ikna etmeye çalışarak söylüyor.'],
    ['kerem', 'Bir de şu var. Mahalle konuşur. Biri sana hayalet hikâyesi anlatırsa gülümse ve dinleme. Satılık evlerin hayaleti olmaz. Satılık evlerin tesisatı olur.']],
    next: 'a3' },

  a2b: { mood: 'gece', on: ['kerem'], lines: [
    [N, 'Elini uzatıyorsun; Kerem önce irkiliyor, sonra kımıldamadan duruyor. Yakası düzeliyor, kulaklarının ucu ise kızarıyor.'],
    ['kerem', 'Gergin miyim? Değilim. Yani biraz. İlk büyük satışım bu. Bir de... kimse bana evde karşıma senin çıkacağını söylememişti.'],
    [N, 'Ne demek istediğini soracak oluyorsun ama Kerem hemen dosyaya gömülüyor. İçinden bir kâğıt kayıp yere düşüyor, ikiniz birden eğiliyorsunuz ve başlarınız neredeyse çarpışıyor.'],
    ['kerem', 'Sigortanın bulduğu kişiyi kastettim. Yani evde kalacak kişiyi. Yani seni. Tamam. Ben artık susuyorum.'],
    [N, 'Susmuyor da. Gidene kadar eli iki kez daha yakasına gidiyor, düzgün duruyor mu diye kontrol ediyor.'],
    ['kerem', 'Bir şey olursa ara. Gece yarısı bile olsa. Hele gece yarısıysa.'],
    [N, 'Kapıdan çıkarken dönüp bir kez daha bakıyor ve sana mı, yoksa arkandaki yeşil kapıya mı baktığından emin olamıyorsun.']],
    next: 'a3' },

  a2c: { mood: 'gece', on: ['kerem'], lines: [
    [N, 'Kapak sessizce kalkıyor. Tuşlar sararmış ama hepsi yerli yerinde, sen de parmaklarını en alttan yukarı doğru gezdiriyorsun.'],
    [N, 'Her tuş biraz akortsuz, biraz yorgun ama canlı bir ses veriyor, ta ki ortadaki bir tuşa gelene kadar. O tuş iniyor, kalkıyor ve hiç ses vermiyor.'],
    ['kerem', 'O tuş hep öyleymiş. Bir akortçu getirdik. Adam içine bakıp “Ben bu tuşa dokunmam” dedi. Parasını bile almadan gitti.'],
    [N, 'Tuşa bir kez daha basıyorsun ve bu sefer içeriden, çok derinden, metal bir şeyin gerildiğini duyar gibi oluyorsun. Sonra hiçbir şey.'],
    ['kerem', 'Neyse. Sen çalabiliyorsun demek. Güzel. Bu ev biraz müziği hak ediyor.'],
    [N, 'Kapağı kapatırken parmakların o tuşun üstünde bir an kalıyor. Tuş ötekilerden daha soğuk, sanki altından, çok aşağıdan bir cereyan geçiyor.']],
    next: 'a3' },

  a3: { mood: 'gece', on: [], lines: [
    [N, 'Kerem gidiyor, arabasının farları yokuşu tırmanıp kayboluyor ve ev bir anda büyüyüveriyor.'],
    [N, 'Kapının önünde bir an durup sayıyorsun: bir hafta, yedi gece. Parmaklarınla sayıyorsun hem de, tıpkı çocukken korktuğun zamanlardaki gibi.'],
    [N, 'Akşam iniyor, Boğaz’ın üstünde son ışık morarıyor ve karşı kıyıda lambalar tek tek yanıyor. Bu kıyıda yanan tek pencereler seninkiler.'],
    [N, 'Bir de yandaki ahşap evin üst kat penceresi. Perdenin aralığında bir yüz var ve sen bakar bakmaz perde kapanıyor.'],
    [N, 'Ahşap ev yalıya çok yakın; bahçe duvarının bir yanında taş, ağır ve sessiz bir dünya, öbür yanında tahta, eğri ve içinde radyo çalan bir dünya var.'],
    [N, 'Bu evin sessizliği başka türlü. Duvardaki saat yıllar önce durmuş, tıkırtısı yok, ama duvarların içinde su borusu gibi bir şey arada bir tıkırdıyor.'],
    [N, 'Mutfaktan suyunu alıp dönüyorsun ve salonun kapısında kalakalıyorsun: piyanonun taburesi hafifçe dışarı çekilmiş. Az önce öyle değildi. Ya da öyleydi, emin olamıyorsun.'],
    [N, 'Valizini salona taşıyorsun; tekerlekleri parkede öyle bir gürültü çıkarıyor ki istemeden durup sesin sönmesini bekliyorsun. Sonra kendine kızıp, kendi evindeymişsin gibi yürümeye devam ediyorsun.'],
    [N, 'Yatmadan önce evi tanıman lazım. Ne de olsa bir haftalığına senin evin, en azından öyle söylediler.']],
    ipucu: 'Bu evin her köşesi bir şey saklıyor. Hangisini açarsan, gece yarısı neye kulak vereceğin de değişir.',
    choices: [
      { t: 'Üst kattaki kapalı odaya çık.', to: 'a3a', set: 'oda_bakti', delil: 'kupur' },
      { t: 'Mutfağa in, kendine bir çay demle.', to: 'a3b', set: 'mutfak_bakti', delil: 'bardak' },
      { t: 'Pencereden yan evdeki yüze el salla.', to: 'a3c', set: 'el_salladi', guven: { feride: +1 } }] },

  a3a: { mood: 'gece', on: [], lines: [
    [N, 'Merdivenin sonundaki kapı sıkışmış, omzunla itince açılıyor. İçerisi bir genç kız odası, otuz yıl önceki bir sabah nasıl bırakıldıysa öyle duruyor.'],
    [N, 'Yatak toplu, duvarda Kasım 1996 yaprağında kalmış bir takvim var ve on dördüncü günün çevresine kurşun kalemle bir daire çizilmiş.'],
    [N, 'Her yer tozlu, gerçekten her yer, yalnızca tuvalet masasının önündeki tabure tertemiz. Sanki biri her gece gelip oturuyor ve aynaya bakıyor.'],
    [N, 'Aynanın önünde bir saç fırçası duruyor ve dişlerinde takılı kalmış birkaç tel saç bembeyaz.'],
    [N, 'Komodindeki şiir kitabını açınca arasından sararmış bir gazete kupürü kayıp yere düşüyor.'],
    [N, '“Sabuncuzade Yalısı’nın kızı Nermin Hanım kayıp. Genç kızın en son mahzene indiği görüldü. Deniz taranıyor.” Tarih, on beş kasım.'],
    [N, 'Kupürün arkasına biri eğik, titiz bir kurşun kalem yazısıyla tek kelime yazmış: “Aramayın.”'],
    [N, 'Kalemin izi parlak. Kurşun kalem otuz yılda solar, matlaşır, ama bu iz solmamış; biri bu kelimeyi yakın zamanda, belki bu hafta, belki bugün yazmış.'],
    [N, 'Kupürü kitabın arasına geri koyup kapıyı kapatırken taburenin hafifçe döndüğünü görüyorsun, sanki biri az önce kalkmış gibi. Ama oda boştu. Oda boş.']],
    next: 'a3d' },

  a3b: { mood: 'gece', on: [], lines: [
    [N, 'Mutfak geniş, taş zeminli ve soğuk; bir köşesinde eski bir ocak, öbür köşesinde boş ama vızır vızır çalışan yeni bir buzdolabı var.'],
    [N, 'Lavabonun yanına serilmiş bezin üstünde iki ince belli çay bardağı ters duruyor. İkisi de ıslak.'],
    [N, 'Parmağını bardağın kenarında gezdiriyorsun, damla henüz kurumamış. Kerem ev yıllardır boş demişti; demek ki boş evlerde de bulaşık yıkanıyormuş.'],
    [N, 'Bardaklardan birinin dibinde ince, kırmızı bir iz var. Ruj değil, daha çok kök boyası gibi, halıcıların ipliği boyadığı türden.'],
    [N, 'Su kaynarken pencereden bahçeye bakıyorsun. Salih’in kulübesinde ışık yanıyor ve bir gölge pencerenin önünden geçip durarak bu yana bakıyor.'],
    [N, 'Çayını dolaptan aldığın üçüncü bir bardağa koyuyorsun, çünkü ötekilere dokunmak hiç içinden gelmiyor.'],
    [N, 'Kapının arkasındaki çivide asılı önlüğün cebinde bir avuç kırmızı yün kırpıntısı buluyorsun; yumuşak, temiz ve güvenin hiç uğramadığı belli.']],
    next: 'a3d' },

  a3c: { mood: 'gece', on: [], lines: [
    [N, 'Elini kaldırıyorsun ve bir süre hiçbir şey olmuyor, sonra perde yeniden aralanıyor.'],
    [N, 'Otuzlarında, uzun koyu saçlı bir kadın bu. El sallamıyor; elindeki fincanı şerefe der gibi hafifçe kaldırıyor.'],
    [N, 'Sonra parmağıyla senin evini gösteriyor, aşağıyı, yerin altını, ve başını yavaşça iki yana sallıyor.'],
    [N, 'Perde kapanıyor ve bir dakika sonra telefonun kayıtlı olmayan bir numarayla titriyor.'],
    [N, '“Ben Feride. Yan evdeyim. Kerem numaranı verdi, ona kızma. Gece bir ses duyarsan korkma. Ama inme. Kapım açık.”'],
    [N, 'Mesajın sonunda ne bir gülümseme var ne bir selam, yalnızca kocaman bir nokta.'],
    [N, '“İnme” diye yazmış ama neden inmemen gerektiğini yazmamış, sanki ineceğini çoktan biliyormuş gibi.'],
    [N, '“Ne sesi?” diye cevap yazıyorsun. Mesaj iletiliyor, okunuyor, cevap gelmiyor ve yan evin bütün ışıkları bir anda sönüyor.']],
    next: 'a3d' },

  a3d: { mood: 'gece', bolum: 'Gece 23.00', on: [], lines: [
    [N, 'Saat on bir. Üst kattaki yatak odalarının hepsinde yatak var ama hiçbiri sana ait değilmiş gibi bakıyor, sen de salondaki kanepeye bir battaniye seriyorsun.'],
    [N, 'Işıkları tek tek söndürüyorsun ve her düğmede ev biraz küçülüp karanlık biraz yaklaşıyor. Salonun lambasına gelince elin gitmiyor, onu yanık bırakıyorsun.'],
    [N, 'Ev geceleri başka türlü konuşuyor: ahşap soğudukça çıtırdıyor, pervazlarda rüzgâr ince ince ıslık çalıyor ve deniz, taş temelleri yalarcasına gündüzkünden daha yakın duyuluyor.'],
    [N, 'Bir ara üst katta bir kapı kendi kendine, hafif ve kibar bir tıkla kapanıyor. Rüzgâr, diyorsun kendine, ama içinden bir ses rüzgârın kapıları bu kadar kibar kapatmadığını hatırlatıyor.'],
    [N, 'Telefonda şebeke tek çizgi, saat on bir kırk. Kitabını açıyorsun ama harfler bir türlü yerinde durmuyor.'],
    [N, 'Bahçenin öbür ucunda, ağaçların arasında Salih’in kulübesinin sarı, küçük ışığı hâlâ yanıyor ve o ışığı bilmek tuhaf biçimde içini rahatlatıyor. Sonra o da sönüyor.'],
    [N, 'Saat on bir elli dokuz. Kitabı kapatmıyorsun, çünkü kapatırsan bir şeyi bekliyormuşsun gibi olacak.']],
    next: 'a4' },

  a4: { mood: 'gece', on: [], lines: [
    [N, 'Gece yarısı. Kanepede, battaniyenin altında, kitabın aynı satırını beşinci kez okuyorsun.'],
    [N, 'Aşağıdan ritmik, boğuk bir ses geliyor. Tak. Tak. Tak. Biri bir şeye vuruyor, acele etmeden, sayarak.'],
    [N, 'Ses ayaklarının altından yükseliyor; döşemeden, taşlardan geçip kemiklerine kadar çıkıyor.'],
    [N, 'Neden saydığını bilmeden sen de sayıyorsun: sekiz, dokuz, on. Vuruşların arası hiç değişmiyor, ne bir makinenin ne bir kalbin ritmi bu; bir insanın sabrı gibi.'],
    [N, 'Tam yirmi bir vuruş, sonra ses kesiliyor ve sessizlik öyle ani geliyor ki kulakların çınlıyor.'],
    [N, 'Ve köşedeki piyanonun bir tuşu kendi kendine basılıyor; uzun, temiz, odanın her köşesine yayılan tek bir nota.'],
    [N, 'Bu, akşam bastığında hiç ses vermeyen o ortadaki tuş. Senin parmağına cevap vermemişti, ama başka birine tertemiz cevap veriyor.', 'piyano_caldi'],
    [N, 'Kupürün arkasındaki o tek kelime aklına geliyor: Aramayın.', 'oda_bakti'],
    [N, 'Gözünün önüne mutfaktaki iki ıslak bardak geliyor. Biri kimin içindi?', 'mutfak_bakti'],
    [N, 'Telefonunun ekranında Feride’nin mesajı hâlâ açık duruyor: Kapım açık.', 'el_salladi'],
    [N, 'Nota söndükten sonra ev öyle susuyor ki kendi nefesini başkasınınki sanıyorsun.'],
    [N, 'Piyanonun önündeki halının kırmızısı ay ışığında siyaha dönmüş ve ortasındaki desen uzun, dar, aşağı inen bir şeye benziyor. Gözlerini kırpınca desen dağılıyor.'],
    [N, 'Ayağa kalkıyorsun, parke buz gibi, battaniye omzundan kayıp düşüyor ve eğilip almıyorsun. Gözün üç yerde birden: yeşil kapıda, yan evin karanlık penceresinde, piyanonun kapalı kapağında.']],
    ipucu: 'Aşağı inersen sesin kaynağına, komşuya gidersen hikâyenin başına, piyanoya bakarsan notanın nasıl çaldığına yaklaşırsın.',
    choices: [
      { t: 'Feneri al, mahzene in.', to: 'a5', set: 'ilk_gece_indi' },
      { t: 'Yan evdeki komşunun kapısını çal.', to: 'a6', set: 'ilk_gece_komsu', guven: { feride: +1 } },
      { t: 'Piyanonun kapağını kaldır, içine bak.', to: 'a4p', set: 'piyanoya_bakti' }] },

  a4p: { mood: 'gece', on: [], lines: [
    [N, 'Piyanonun üst kapağını kaldırıyorsun; teller, çekiçler, keçeler, karanlık bir ormana bakar gibisin.'],
    [N, 'Fenerin ışığını gezdirince ortadaki tuşun çekicinde bir şey görüyorsun: piyano tellerinden daha ince, paslı ve çekice özenle düğümlenmiş bir tel.'],
    [N, 'Tel aşağı iniyor, piyanonun tabanındaki bir delikten geçip parkenin içine, tam o noktadaki çivi deliği kadar küçük bir yarığa giriyor.'],
    [N, 'Teli parmağınla hafifçe çekiyorsun. Gergin; öbür ucu aşağıda bir yere bağlı.'],
    [N, 'Eski konaklarda her odadan mutfağa inen hizmetçi çanı telleri olurdu, ipi çektin mi aşağıda bir çan çalardı. Bu tel de öyle bir tel, yalnız yönü ters: aşağıdan yukarıyı çalıyor.'],
    [N, 'Tam o anda tel parmaklarının arasında titriyor. Biri, aşağıdan, ona dokunmuş.'],
    [N, 'Elini çekiyorsun; tel bir kez daha titreyip gevşiyor ve çekiç yerine oturuyor. Telin geçtiği tahtada, binlerce kez sürtünmekten parlamış ince bir oluk var.']],
    ipucu: 'Tel bir yere gidiyor. Ucunu izlersen yalnız kalırsın; birini çağırırsan bir tanığın olur.',
    choices: [
      { t: 'Telin gittiği yere, mahzene in.', to: 'a5', set: ['ilk_gece_indi', 'tel_buldu'], delil: 'piyano_teli', guven: { iz: +1 } },
      { t: 'Teli bırak, koşup komşunun kapısını çal.', to: 'a6', set: ['ilk_gece_komsu', 'tel_buldu'], delil: 'piyano_teli', guven: { iz: +1, feride: +1 } }] },

  a5: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Mahzen kapısının kilidi yok ve açılırken menteşeleri inlemiyor bile, çünkü biri onları özenle yağlamış.'],
    [N, 'Kapının iç yüzünde, göz hizasında, tırnakla kazınmış bir çocuk çizimi var: kare, üçgen, bir kapı ve kapının içinde tek bir nokta.'],
    [N, 'Merdivenin başındasın, fenerin ışığı titriyor ve aşağıdaki karanlığın içinden soğuk, tuzlu bir hava yükseliyor.'],
    [N, 'Birinci basamak, ikinci basamak. Üçüncünün tahtası ötekilerden daha yeni ve üstüne tebeşirle bir çarpı çizilmiş.'],
    [N, 'Duvarlar ıslak taş, basamakların ortaları ayak izlerinden çukurlaşmış. Ama hepsi değil: birinci ve ikinci aşınmış, üçüncü hiç aşınmamış.'],
    [N, 'Aşağıdan çok hafif bir fısıltı geliyor. Kelimeleri seçemiyorsun ama aynı cümle, bir dua gibi ya da bir sayı sayar gibi, durmadan tekrarlanıyor.'],
    [N, 'Teli izleyerek geldin; tel duvarın içinden çıkıp merdivenin yanından aşağı iniyor ve karanlıkta kayboluyor.', 'tel_buldu'],
    [N, 'Salih’e söz vermiştin ve ayağın ikinci basamakta havada asılı kalıyor.', 'soz_verdi']],
    ipucu: 'Basamak bir şey bekliyor. Üstünden geçersen aşağıdakini, eğilirsen basamağın kendisini tanırsın.',
    choices: [
      { t: 'Üçüncü basamağı atla, sese doğru yürü.', to: 'a5a', set: 'atladi' },
      { t: 'Basamağa eğil, tebeşir çarpısına yakından bak.', to: 'a5b', set: 'carpiya_bakti', delil: 'tebesir' },
      { t: 'Geri çık, kapıyı kapat. Sabahı bekle.', to: 'a5c', set: 'geri_cikti', guven: { salih: +1 } }] },

  a5a: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Üçüncüyü atlıyorsun. Dördüncü basamak gıcırdıyor, sesi taş duvarlarda büyüyor ve fısıltı o anda kesiliyor.'],
    [N, 'Aşağıdasın. Fenerin ışığında eski fıçılar, üst üste konmuş sandalyeler ve örtülü bir ayna seçiliyor; arka duvar yekpare taş.'],
    [N, 'Kimse yok ama hava kıpırdıyor; duvarın dibinden gelen ince, soğuk bir esinti fenerin alevini o yana eğiyor.'],
    [N, 'Esintinin geldiği yere yürüyorsun ama taşların arasında bir aralık göremiyorsun. Avucunu taşa koyuyorsun. Taş ılık.'],
    [N, 'Bir mahzen taşı ılık olmaz. Kasım gecesinde, denizin dibinde bir taş ancak öbür yüzünde bir şey ısındığında ılınır, ya da biri ona uzun süre yaslandığında.'],
    [N, 'Duvarın dibinde kısa, temiz kesilmiş kırmızı bir yün ipliği duruyor; fenerin ışığında kan gibi değil, bir nar tanesi gibi parlıyor.'],
    [N, 'Yukarıda, merdivenin başında, mahzen kapısı yavaşça ve gıcırtısız kapanıyor. Tık.'],
    [N, 'Üçüncüyü yine atlayarak koşa koşa çıkıyorsun. Kapı kilitli değil, salon boş ve piyanonun kapağı kapalı; oysa sen açık bırakmıştın.', 'piyanoya_bakti'],
    [N, 'Üçüncüyü yine atlayarak koşa koşa çıkıyorsun. Kapı kilitli değil, salon boş, yalnızca battaniyen yerde; oysa sen onu kanepede bırakmıştın.', '!piyanoya_bakti'],
    [N, 'Ya bu evde senden başka biri dolaşıyor ya da ev kendi kapılarını kendisi kapatıyor. Hangisinin daha kötü olduğuna bir türlü karar veremiyorsun.'],
    [N, 'Sabaha kadar gözün o yeşil kapıda. Bir ara gözlerin kapanıyor; açtığında kapı hâlâ kapalı ama altından sızan soğuk artık yok, biri öbür tarafta bir şeyi kapatmış.']],
    next: 'a7' },

  a5b: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Diz çöküp feneri yaklaştırıyorsun. Tebeşir taze; parmağını sürünce beyaz bir toz kalıyor, demek ki biri bu çarpıyı bugün yeniden çizmiş.'],
    [N, 'Çarpının altında, tahtanın damarlarına karışmış, çakıyla oyulmuş yüzlerce minicik çentik var, beşerli kümeler hâlinde.'],
    [N, 'Saymaya çalışıyorsun, yirmide şaşırıp otuzda bırakıyorsun. Tahtanın bir ucundan öbürüne sıra sıra çentik, tıpkı bir mahkûmun duvarı gibi.'],
    [N, 'Tahtaya parmak boğumunla vuruyorsun ve tok değil, boş bir ses geliyor. Altında bir boşluk var.'],
    [N, 'Fısıltı bir an yükselip alçalıyor ve bu sefer son iki kelimeyi seçebiliyorsun: “...bir gün daha.”'],
    [N, 'Aşağıdaki ses tam o kelimelerde susuyor, sanki biri senin onu duyduğunu duymuş.'],
    [N, 'Bir gün daha. Kim gün sayar? Mahpuslar sayar, hastalar sayar, bir de bekleyenler.'],
    [N, 'Geri geri çıkıp kapıyı kapatıyor, sırtını kapıya dayayıp kalbinin yavaşlamasını bekliyorsun. Kalbin seni hiç dinlemiyor.']],
    next: 'a7' },

  a5c: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Ayağını geri çekiyorsun; ikinci basamak, birinci basamak, kapı. Kilidi olmadığı için arkasına bir sandalye dayıyorsun.'],
    [N, 'Sandalyenin bir işe yaramayacağını biliyorsun, yine de dayıyorsun. İnsan bazen mobilyadan da medet umuyor.'],
    [N, 'Salih’e verdiğin sözü tuttun ve bu kadarı bile göğsünde garip bir hafiflik bırakıyor. Kapının öbür yanında ne varsa, bu gece senin sorunun değil.', 'soz_verdi'],
    [N, 'Fısıltı bir süre daha sürüp kesiliyor ve yerine başka bir ses geliyor: kapının öbür yüzünde, çok yakında, birinin derin derin nefes alıp verişi.'],
    [N, 'Sandalyeyi tutan ellerin terliyor. Nefes uzaklaşıyor, biri basamaklardan iniyor ve sen sayıyorsun: bir, iki... bir boşluk... dört.'],
    [N, 'Üçüncüye basmıyor.'],
    [N, 'Kim olursa olsun bu merdiveni karanlıkta senden iyi biliyor; basamakları saymıyor bile, ayakları sayıyor.'],
    [N, 'Sabaha kadar kanepede oturuyorsun, gözün sandalyede, sandalye de kapıda.']],
    next: 'a7' },

  a6: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Sen daha çalmadan yan evin kapısı açılıyor. Feride yün bir hırkaya sarınmış, saçları dağınık, gözleri uykusuz, eşikte duruyor.'],
    ['feride', 'O yalıda mı kalıyorsun? Tek başına mı? İçeri gel. Kapıyı kapat.'],
    [N, 'Bahçe duvarını aşarken ayağın otların arasında çiğnenmiş bir patikaya takılıyor; biri bu duvarı yıllardır, her gün, aynı yerden geçiyor.'],
    [N, 'Ahşap ev kitap, kâğıt ve soğumuş çay kokuyor. Masada açık bir sözlükle yarım bir çeviri, pencerenin önünde de yalıya dönük tek bir sandalye duruyor.'],
    ['feride', 'Çevirmenim. Gece çalışırım. Daha doğrusu gece uyuyamam, o yüzden çalışırım.'],
    [N, 'Masadaki kitap bir denizcilik romanı ve Feride kenar boşluğuna küçük, düzenli harflerle tek bir kelime yazmış: “dalga.” Altını da iki kez çizmiş.'],
    [N, 'Sana bir fincan çay koyuyor; elleri titremiyor ama fincanı masaya bırakırken bir saniye fazla tutuyor.'],
    ['feride', 'Otuz yıl önce o evin kızı bir gece mahzene indi ve bir daha çıkmadı. Ben sekiz yaşındaydım. O gece de bu penceredeydim.'],
    ['feride', 'O günden beri her gece yarısı aynı ses gelir. Bekçi Salih de her sabah mahzene bir tepsi yemek indirir. Kime, diye hiç sormadım.'],
    [N, 'Feride pencereden yalıya bakıyor. Salonun ışığı yanıyor, oysa sen çıkarken söndürmüştün.'],
    ['feride', 'Teli mi buldun? O piyanoyu Nermin çalardı. Hep o notayı. Akşamları babasına “buradayım” demek için.', 'tel_buldu'],
    [N, 'Sesi düz ve sakin, ama fincanı tutan parmaklarının ucu bembeyaz. Bu hikâyeyi kendine çok kez anlatmış, birine ilk kez anlatıyor.']],
    ipucu: 'Feride sana bu gece ya bir yol, ya bir yastık, ya bir hikâye verebilir. Hangisini istediğin, ona senin hakkında bir şey söyler.',
    choices: [
      { t: 'Kalk: “Tepsinin kime gittiğini öğreneceğim.”', to: 'a6a', set: 'geri_dondu' },
      { t: '“Bu gece burada kalabilir miyim?”', to: 'a6b', set: 'feridede_kaldi', guven: { feride: +1 } },
      { t: '“Nermin’i anlat. Bildiğin her şeyi.”', to: 'a6c', set: 'nermini_sordu' }] },

  a6a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride bir şey demeden kapıyı açıyor ve eşikte durup bahçeyi geçişini izliyor.'],
    [N, 'Yalıya döndüğünde salonun ışığı sönmüş. Düğmeye uzanıyorsun ve düğme kapalı; biri açmış, biri de kapatmış.'],
    [N, 'Mahzen kapısının önünde, döşemenin üstünde küçük, çıplak bir ayak izi var. Islak, topuğu kapıya dönük.'],
    [N, 'Sen bakarken iz yavaş yavaş kuruyor; önce parmak uçları siliniyor, sonra topuk.'],
    [N, 'Kasımda ıslak bir ayak, oysa dışarıda yağmur yok ve bahçe kupkuru. Bu ayak sudan çıkmış, denizden.'],
    [N, 'Feride’nin penceresine bakıyorsun, perde aralık ve o da sana bakıyor. Bu kez elinde fincan yok, avucunu cama dayamış.'],
    [N, 'Telefonun titriyor. Feride: “Ben buradayım. Uyumuyorum. Sen de uyuma.” Bu sefer cümlenin sonunda nokta bile yok.']],
    next: 'a7' },

  a6b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride bir an duraksıyor, sonra kanepeye bir battaniyeyle ütülü kılıflı bir yastık getiriyor. Yastık dolap kokuyor; bu evde uzun zamandır misafir yatmamış.'],
    ['feride', 'Kanepe kısa. Ayakların dışarıda kalır. Ama burada kimse sana tepsi getirmez, söz.'],
    [N, 'Işığı söndürmüyor, masasına oturup çevirisine dönüyor ve bir süre evdeki tek ses kalemin kâğıtta çıkardığı hışırtı oluyor.'],
    [N, 'Gözlerin kapanırken kalem duruyor ve Feride sandalyesini pencereye çevirip yalıyı izlemeye koyuluyor.'],
    [N, 'Bir ara uyandığında Feride hâlâ pencerede, fısıldıyor: “Yine yandı.” Kime söylediğini bilmiyorsun, ama sana değil.'],
    [N, 'Şafakta battaniyeni düzeltirken elinin sırtı yanağına değiyor ve sen gözlerini açtığında o çoktan mutfağa kaçmış.'],
    ['feride', 'Kahvaltı yok, kusura bakma. Ben sabahları yalnızca kahve içerim. Bir de... git artık. Salih altıda gelir. Senin orada olmadığını görmesin.'],
    [N, 'Kapıda duruyor, bir şey daha söyleyecek; saçını kulağının arkasına atıp vazgeçiyor. “Bu akşam yine gel” demiyor, ama kapıyı da hemen kapatmıyor.']],
    next: 'a7' },

  a6c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    ['feride', 'Her şeyi bilen yok. Ben bildiğim kadarını anlatırım.'],
    ['feride', 'On dokuz yaşındaydı. Uzun boylu, çekingen. Annesi Anadolulu bir halıcının kızıymış. Nermin de annesinden kalma bir tezgâhta halı dokurdu. Kimse yalıda halı dokuyan bir kız görmemişti.'],
    ['feride', 'Bana piyano öğretirdi. Tek bir şarkı. Hâlâ çalabilirim. Başka hiçbir şey çalamam.'],
    [N, 'Feride gülümsüyor ama gülümsemesi gözlerine varmadan yarı yolda duruyor.'],
    ['feride', 'Sesi çok güzel değildi. Şarkı söylerken utanırdı, gözlerini kapatırdı. Ama piyanonun başında başka biri olurdu. Daha cesur. Daha yaşlı. Sanki tuşların arasında başka bir kızı saklıyordu.'],
    ['feride', 'O kasım gecesi fırtına vardı. Babası bağırıyordu; sesi buraya kadar geliyordu. Sonra bir kapı çarptı. Sonra hiçbir şey. Sabah polis geldi.'],
    [N, 'Konuşurken gözü bir kez bile yalıdan ayrılmıyor, gözünü kırparsa bir şeyi kaçıracakmış gibi.'],
    ['feride', 'Gerisini başka bir gece anlatırım. Bu gece değil. Bak, senin ışığın yanıyor.'],
    [N, 'Pencereye dönüyorsun. Yalının salonu aydınlık, oysa o ışığı sen söndürmüştün.'],
    [N, 'Feride kalkıp kapıyı açıyor. Bahçe karanlık ve yalının ışığı çimenlerin üstüne sarı bir halı gibi serilmiş.'],
    ['feride', 'Bir şey daha. O kızın en sevdiği çiçek lavantaydı. Yalıda hâlâ lavanta kokuyorsa, o koku otuz yıldır nereden geliyor, bir düşün.']],
    next: 'a7' },

  a7: { set: 'yali', bolum: 'Şafak', mood: 'gece', on: ['salih'], delil: 'tepsi', lines: [
    [N, 'Şafak. Boğaz’ın üstünde ince, gri bir ışık var ve martılar bile henüz uyanmamış.'],
    [N, 'Gece ne olduysa olsun, sabah her şey yerinde: piyano kapalı, perdeler çekili, mahzen kapısı yeşil ve masum. Evler sabahları yalan söylemeyi pek iyi bilir.'],
    [N, 'Kilitte bir anahtar dönüyor ve Salih elinde üstü beyaz örtülü bakır bir tepsiyle içeri giriyor.'],
    [N, 'Seni görünce duraksamıyor bile, orada olacağını biliyormuş gibi selam vermeden yanından geçip gidiyor.'],
    [N, 'Örtünün altından şekiller belli oluyor: bir tas çorba, bir dilim ekmek, ince belli bir bardak ve katlanmış bir kâğıt. Tek kişilik.'],
    [N, 'Salih tepsiyi bir an kucağına alıp nefesleniyor. Örtünün kenarına bir dal lavanta iliştirilmiş; kasımda, lavanta.'],
    [N, 'Salih mahzen kapısını açıp iniyor: birinci, ikinci ve üçüncüyü atlıyor. Ama atlarken eğiliyor, orada bir şey yapıyor.'],
    [N, 'Biraz sonra çıktığında örtünün altındaki kâğıt yok; yerinde daha küçük, dörde katlanmış başka bir kâğıt var.'],
    [N, 'Tepsi aşağıda kalıyor ve Salih eli boş, kapının ağzında dizlerini ovuyor. Altmış yaşında bir adam, otuz yıldır her sabah bu merdiveni iniyor ve her sabah aynı basamağı atlıyor.'],
    ['salih', 'Aşağıdaydın.', 'ilk_gece_indi'],
    ['salih', 'Söz vermiştin.', 'soz_verdi'],
    ['salih', 'Feride Hanım’a gitmişsin. İyi etmişsin. Feride Hanım’ın kapısı herkese açıktır. Ağzı da.', 'ilk_gece_komsu'],
    ['salih', 'Gece bir şey duydun mu diye sormayacağım. Duydun. Herkes duyar. Duyduğunu bana anlatma, kimseye anlatma. En çok da kendine anlatma.'],
    ['salih', 'Tepsi her sabah iner {kh}. Otuz yıldır. Sorma.']],
    ipucu: 'Salih’in yolunu kesersen kızar ama bir şey söyler. Susarsan, ondan bir şey kazanırsın; ne olduğunu sonra anlarsın.',
    choices: [
      { t: 'Yolunu kes: “Tepsi kime gidiyor, Salih Usta?”', to: 'a7a', set: 'yolunu_kesti', guven: { salih: -1 } },
      { t: 'Bir şey sorma. Ona bir bardak çay koy.', to: 'a7b', set: 'cay_koydu', guven: { salih: +1 } },
      { t: 'Bir şey deme. Pencereden onu izle.', to: 'a7c', set: 'salihi_izledi' }] },

  a7a: { set: 'yali', mood: 'gece', on: ['salih'], lines: [
    [N, 'İki elinle tepsinin kenarını tutuyorsun ama Salih bırakmıyor; bir an ikiniz de tepsiye yapışmış, öylece duruyorsunuz.'],
    ['salih', 'Bir kediye gidiyor. Mahzende bir kedi var. Yaşlı. Gözleri görmüyor.'],
    [N, 'Yalan söylediğini biliyorsun, o da bildiğini biliyor. Tepsiyi bırakıyorsun.'],
    ['salih', 'Kedi çorba içmez mi dersin? Bu evin kedisi içer.'],
    [N, 'Bunu söylerken bıyığının altında bir şey kıpırdıyor; tam bir gülümseme değil, bir gülümsemenin otuz yıl önceki hatırası.'],
    [N, 'Kapıdan çıkarken duruyor ve arkasını dönmeden konuşuyor.'],
    ['salih', 'Üçüncü basamağa basma dedim. Kaldır demedim. Kaldırma da demedim. Ama ben demedim diye sen de yapma.'],
    [N, 'Kapı kapanıyor. Tepsinin bakır kenarı parmaklarında soğuk bir iz bırakmış ve elini koklayınca çorba değil, lavanta kokusu alıyorsun.']],
    next: 'a8' },

  a7b: { set: 'yali', mood: 'gece', on: ['salih'], lines: [
    [N, 'Mutfaktan iki bardak çay getirip birini Salih’e uzatıyorsun. Salih önce bardağa, sonra sana bakıyor.'],
    [N, 'Oturmuyor; ayakta, kapının yanında, çayını üç yudumda içip bardağı tabağına hiç ses çıkarmadan bırakıyor.'],
    ['salih', 'Otuz yıldır bu evde bana kimse çay koymadı.'],
    [N, 'Bir şey daha söyleyecek gibi bıyığını sıvazlıyor, sonra söylemekten vazgeçiyor.'],
    ['salih', 'Öğlen çarşıya inerim. İki saat yokum. Ev sana emanet. Ev, {kh}. Mahzen değil.'],
    [N, 'Kapıdan çıkarken şapkasını hafifçe kaldırıyor. Dün akşamdan beri ilk selam bu.'],
    [N, 'Bardağı yıkarken fark ediyorsun: Salih çayını içerken bir kere bile mahzen kapısına sırtını dönmedi.']],
    next: 'a8' },

  a7c: { set: 'yali', mood: 'gece', on: ['salih'], lines: [
    [N, 'Perdenin arkasına geçiyorsun. Salih tepsiyi mutfağa bırakıp bahçeye çıkıyor, elinde yalnızca o küçük kâğıt var.'],
    [N, 'Kulübesinin kapısında kâğıdı açıp okuyor, sonra gözlüğünü takıp bir kez daha okuyor.'],
    [N, 'Kâğıdı gömleğinin cebine, tam kalbinin üstüne koyuyor ve kapının pervazına yaslanıp uzun uzun denize bakıyor.'],
    [N, 'Omuzları sarsılıyor; ağlıyor mu gülüyor mu, buradan anlayamıyorsun.'],
    [N, 'Otuz yıldır her sabah aynı tepsi, aynı merdiven, aynı kâğıt. Bir insanı bir kâğıt parçası ancak iki şekilde böyle sarsar: ya çok güzel bir haberle ya çok eski bir yarayla.'],
    [N, 'Dönüp yalıya, doğrudan senin pencerene bakıyor. Perdeyi bırakıyorsun ama çok geç.'],
    [N, 'Biraz sonra kulübenin bacasından duman yükseliyor. Salih kâğıdı mı yaktı, yoksa sadece ısınıyor mu bilemiyorsun, ama bütün sabah kulübeden çıkmıyor.']],
    next: 'a8' },

  a8: { set: 'yali', bolum: 'Öğle', mood: 'gergin', on: [], lines: [
    [N, 'Öğlen Salih elinde fileyle yokuştan iniyor ve köşeyi döner dönmez yalı ses vermeye başlıyor: boruların tıkırtısı, camlardaki rüzgâr, kendi ayak seslerin.'],
    [N, 'Telefonun çalıyor. Arayan Kerem.'],
    ['kerem', 'Günaydın! Yani tünaydın. Gece nasıldı? Rahat uyudun mu? Lütfen evet de.'],
    ['kerem', 'Bu arada alıcının mimarı bu hafta gelecek. Mahzeni görmek istiyor. Eskiden kayıkhaneye açılan bir kapı varmış, onu soruyor. Senin haberin var mı?'],
    [N, 'Mahzenin arka duvarındaki taşın ılıklığı aklına geliyor, sanki hâlâ avucunda duruyor.', 'atladi'],
    [N, 'Basamağın altındaki o boş ses hâlâ kulağında.', 'carpiya_bakti'],
    [N, 'Gece hiç uyumadın ve gözlerin yanıyor. Gün ışığında gece olanlar bir rüya kadar uzak, bir yara kadar yakın.'],
    [N, 'Piyanonun önündeki koyu kırmızı halının kenarında küçük, beyaz bir düğüm var ve Kerem konuşurken gözün ondan bir türlü ayrılmıyor.'],
    [N, 'Kerem’in sesi neşeli ama bir şey bekliyor; sen konuşmayınca o da susuyor.']],
    ipucu: 'Kerem’e anlattığın şey ona hem yük olur hem yakınlık. Anlatmadığın ise yalnızca senin olur.',
    choices: [
      { t: 'Her şeyi anlat: ses, nota, tepsi.', to: 'a8a', set: 'kereme_anlatti', guven: { kerem: +1 } },
      { t: '“Her şey yolunda. Sadece borular.”', to: 'a8b', set: 'kereme_yalan' },
      { t: '“Bu gece gel de kendin dinle.”', to: 'a8c', set: 'kerem_davet', guven: { kerem: +1 } }] },

  a8a: { set: 'yali', mood: 'gergin', on: [], lines: [
    [N, 'Anlatıyorsun ve Kerem bir kez bile sözünü kesmiyor; hattın öbür ucunda yalnızca nefesi var.'],
    ['kerem', 'Tamam. Bunu sana söylemem doğru mu bilmiyorum. Ama satış bitene kadar aramızda kalsın.'],
    ['kerem', 'O gece, kızın kaybolduğu gece, polis Salih Usta’yı üç gün tutmuş. Dosyada yazıyor. Sonra delil yok diye bırakmışlar.'],
    ['kerem', 'İfadesinde tek bir cümle varmış. Tam hatırlamıyorum. Kızı mahzene kendisinin indirdiğini söylemiş. Gerisini söylememiş. Üç gün boyunca.'],
    [N, 'Telefonun öbür ucunda Kerem’in bir şey içtiğini duyuyorsun, su mu kahve mi bilinmez, ama yutkunuşu kulağına kadar geliyor.'],
    ['kerem', 'Ben Salih Usta’yı severim. Bana ilk gün simit getirdi. Ama sevmek başka, bilmek başka. Bu hafta kapını kilitle. Bunu emlakçın olarak değil, şey olarak söylüyorum... Neyse. Kilitle işte.'],
    [N, 'Pencereden bahçeye bakıyorsun. Salih’in kulübesinin kapısı kapalı ama bacasından ince bir duman çıkıyor. Oysa Salih çarşıdaydı.']],
    next: 'a8d' },

  a8b: { set: 'yali', mood: 'gergin', on: [], lines: [
    ['kerem', 'Borular! Biliyordum. Eski evler gece konuşur. Bizim evdekiler horlardı.'],
    [N, 'Kerem rahatlamış, gülüyor ve telefonu kapatıyorsun.'],
    [N, 'Tam o anda salonda, güpegündüz, o tek nota çalıyor; kısa ve kuru, sanki biri öksürmüş gibi.'],
    [N, 'Piyanoya bakıyorsun. Kimse yok, güneş tuşların üstünde ve ortadaki tuş, tam gözünün önünde, yavaşça yukarı kalkıyor.'],
    [N, 'Kerem’e yalan söyledin ve ev de bunu duydu. Sana, kendi dilinde, kibarca öksürdü.']],
    next: 'a8d' },

  a8c: { set: 'yali', mood: 'gergin', on: [], lines: [
    ['kerem', 'Bu gece mi? Ben mi? Gece yarısı mı? Olur. Yani... olur. Şarap getiririm. Sesler şarap sever mi?'],
    ['kerem', 'Ciddiyim bak. Gelirim. Ama bir şartla. Mahzene ben inmem. Ben kapıda dururum, ışığı tutarım. Herkesin bir yeteneği var. Benimki ışık tutmak.'],
    [N, 'Telefonu kapattıktan sonra gülümsediğini fark ediyorsun. Bu evde ilk kez.'],
    [N, 'Sonra mahzen kapısına bakıyorsun; gülümsemen yerinde kalıyor ama içi boşalıyor.'],
    [N, 'Bu gece o sesi ikinci kez duyacaksın ama bu sefer yanında biri olacak. Bunun yalnızlıktan daha mı az korkutucu, yoksa daha mı çok olduğunu henüz bilmiyorsun.']],
    next: 'a8d' },

  a8d: { set: 'bahce', bolum: 'Bahçe', on: [], lines: [
    [N, 'Kapıyı açınca yüzüne deniz havası çarpıyor. Martılar uyanmış, iskelenin direklerine dizilip tek tek sana bakıyorlar.'],
    [N, 'Telefonu cebine koyup bahçeye çıkıyorsun, çünkü mahzene inmeden önce bu eve dışarıdan bakmak, ne kadar derine indiğini görmek istiyorsun.'],
    [N, 'Gün ışığında bahçe masum görünüyor: yabani otlar, eski bir taş havuz, kurumuş bir çeşme ve ortada yaşlı bir gül ağacı. Dalları taze budanmış, kesikleri hâlâ yeşil.'],
    [N, 'Bütün bahçe otuz yıldır kendi başına bırakılmış gibi, bir tek o gül ağacı hariç. Ona biri her gün bakıyor.'],
    [N, 'Bahçenin dibinde, sahil duvarına yaslanmış taş bir kemer var: kayıkhane. Demir kapısı paslı ama menteşeleri parlak ve önündeki çakıllar ezile ezile bir patikaya dönmüş.'],
    [N, 'Kapıyı itiyorsun ama içeriden kilitli. Anahtar deliğinden bakınca yalnızca karanlık görüyor, bir de su sesi duyuyorsun.'],
    [N, 'Yalıya dönüp bakınca mahzenin denize bakan duvarında, toprağın hemen üstünde, demir parmaklıklı, camsız küçük bir pencere görüyorsun. Parmaklıklardan birine kırmızı bir yün ipliği dolanmış, rüzgârda sallanıyor.'],
    [N, 'Pencere kayıkhaneyle mahzenin arasında bir yerde. Ama içeriden baktığında mahzenin o tarafında hiç pencere görmemiştin, orada yalnızca taş vardı.', 'atladi'],
    [N, 'Kulübenin önünden geçerken aralık kapıdan içeri göz atıyorsun: bir sedir, bir soba ve duvarda yaprağı koparılmamış bir takvim. Kasım 1996.'],
    [N, 'Sedirin üstünde katlanmış bir yorgan, yanında kapağı açık bir dikiş kutusu var. İçinde iğne iplik değil, düğüm düğüm bağlanmış kırmızı yün yumakları duruyor.'],
    [N, 'Saatine bakıyorsun. Salih bir saat sonra döner, belki daha erken.']],
    next: 'a9' },

  a9: { set: 'mahzen', mood: 'gergin', on: [], lines: [
    [N, 'Mahzen kapısı. Gündüz bile merdivenin dibi görünmüyor, feneri yakıyorsun.'],
    [N, 'Birinci basamak, ikinci, ve önünde üçüncüsü: yeni tahta, tebeşir çarpısı. Salih bu sabah tam burada eğilmişti.'],
    [N, 'Tahtanın duvar tarafındaki kenarında tırnak sığacak kadar bir aralık var. Tahtada çivi yok, yalnızca yerine oturtulmuş.'],
    [N, 'Basamağın kenarında kurşun kalemle çizilmiş küçük bir ok aşağıyı gösteriyor, ya da bir şeyin altını.'],
    [N, 'İçinden bir ses Salih’in sözünü tekrarlıyor: basma. Kaldırmak basmak değil ki, diyor öbür ses, ve bu ikincisi seninkine çok daha çok benziyor.'],
    [N, 'Bu sefer ne fısıltı var ne vuruş, yalnızca aşağıdan yükselip bileklerini yalayan soğuk hava.'],
    [N, 'Gündüz ışığı kapının ağzından ancak iki basamak aşağı inebiliyor ve tam üçüncü basamakta bitiyor, sanki biri bu sınırı özellikle oraya çizmiş.'],
    [N, 'Salih’in dönmesine bir buçuk saat var, belki daha az. Kerem’e göre fırının önünden geçerken hep bir sigara yakarmış; umalım ki bugün de canı çeksin.'],
    [N, 'Kerem’in sözü kulağında çınlıyor: polis Salih’i üç gün tutmuş.', 'kereme_anlatti']],
    ipucu: 'Ne yaparsan yap, tahta kalkacak. Değişen, yanında kimin olacağı ve geride ne bırakacağın.',
    choices: [
      { t: 'Tırnaklarını aralığa sok, tahtayı kaldır.', to: 'a10', set: 'basamagi_kaldirdi', guven: { salih: -1 } },
      { t: 'Feride’yi çağır. Birlikte kaldırın.', to: 'a9b', set: 'feride_tanik', guven: { feride: +1 } },
      { t: 'Bir bıçağın ucuyla, iz bırakmadan kaldır.', to: 'a10', set: 'iz_birakmadi' }] },

  a9b: { set: 'mahzen', mood: 'gergin', on: ['feride'], lines: [
    [N, 'Beş dakika sonra Feride kapıda; yanında bir el feneri, bir tornavida ve yanlış iliklenmiş bir hırka var.'],
    ['feride', 'Otuz yıldır bu kapının önünden geçiyorum. Bir kere bile açık görmedim.'],
    [N, 'Mahzen kapısının eşiğinde duruyor, ayağını birinci basamağa koyup geri çekiyor, sonra yeniden koyuyor.'],
    [N, 'Aşağıdan yükselen havayı koklayıp gözlerini kapatıyor, bir şey hatırlamış gibi.'],
    ['feride', 'Lavanta. Hâlâ. Otuz yıl sonra hâlâ.'],
    ['feride', 'Ben buradan tutarım. Işığı. Sen kaldır.'],
    [N, 'Sesi bir an çocuk sesine dönüp yine kendi sesine kavuşuyor. Sekiz yaşındaki bir kızla otuz sekiz yaşındaki bir kadın aynı basamakta, aynı feneri tutuyor.'],
    ['feride', 'Annem buna hiç inanmazdı. Ben de inanmıyorum. Ama yine de söyleyeyim: bu evde her kuşakta bir kız kaybolurmuş. Annemin annesi öyle derdi. Aman, boş ver.'],
    [N, 'Fenerin titreyen ışığı omzunun üstünden üçüncü basamağa düşüyor ve sen tornavidanın ucunu aralığa sokuyorsun.']],
    next: 'a10' },

  a10: { set: 'mahzen', mood: 'gergin', on: ['feride?feride_tanik'], delil: 'basamak_notu', son: true, lines: [
    [N, 'Tahta beklediğinden hafif ve bir an elinde kalıyor; tahtadan çok bir kapak bu, yıllardır bir şeyin üstünü örten bir kapak.'],
    [N, 'Altında, taşa oyulmuş, bir ayakkabı kutusu büyüklüğünde eski, karanlık bir boşluk var.'],
    [N, 'Tahtayı kaldırırken kenarını taşa sürtüyorsun ve tebeşir çarpısının bir kolu siliniyor.', 'basamagi_kaldirdi'],
    [N, 'Bıçağın ucu tahtayı tüy gibi kaldırıyor, tebeşire bile dokunmuyorsun. Kimse bir şey anlamayacak. Belki.', 'iz_birakmadi'],
    [N, 'Feride arkanda nefesini tutuyor ama feneri tutan eli artık titremiyor; korku bir yerden sonra merakın içinde eriyor.', 'feride_tanik'],
    [N, 'Merdivenin dibinden gelen soğukla, elindeki fenerle ve kalbinin sesiyle yalnızsın. Yukarıda kimse yok, aşağıda da kimse yok. Öyle olmalı.', '!feride_tanik'],
    [N, 'Boşlukta, kapağının boyası dökülmüş eski bir lokum kutusu duruyor.'],
    [N, 'Kutunun yanından ince bir tel geçiyor; tahtanın altına bağlanmış, duvarın içine doğru gidiyor. Basamağa basan bu teli çeker, tel de aşağıda bir yerde bir şeyi çaldırır.'],
    [N, 'Bir zil, bir alarm; basamak düpedüz bir kapı zili. Basmayan gelmediğini söylemiş olur, basan ise aşağıdaki birine haber verir: geliyorum.'],
    [N, 'Piyanodaki teli hatırlıyorsun. Bu ev tellerle dolu ve konuşuyor; kendi kendine değil, biriyle.', 'tel_buldu'],
    [N, 'Kapağı açıyorsun ve menteşesi paslı olduğu hâlde ses çıkarmıyor. Bu evde her şey yağlanmış: kapılar, teller, kutular, hepsi ses çıkarmasın diye.'],
    [N, 'İçinde bir deste kâğıt var; en üstteki beyaz ve yeni, ötekiler sararmış, kenarları ufalanmış.'],
    [N, 'Kâğıdı alırken parmakların titriyor. Kâğıt ılık, bir cebin ya da bir avucun ılıklığında; birkaç saat önce biri onu tutmuş, yazmış, katlamış.'],
    [N, 'En üstteki kâğıtta, eğik ve titiz bir kurşun kalem yazısı: “Yeni gelen basmadı. İyi.”'],
    [N, 'Altında bir satır daha var, öyle bastırarak yazılmış ki kalem kâğıdı neredeyse yırtmış: “Adı ne?”'],
    [N, 'Kâğıdın altında cevap için bir boşluk bırakılmış ve kutunun içinde ucu yeni açılmış bir kurşun kalem duruyor.'],
    [N, 'Kalem avuç içine sığacak kadar kısa; biri onu yıllardır aça aça kullanmış ve tutulan yerinde parmak izleri gibi aşınmış çukurlar kalmış.'],
    [N, 'Kupürün arkasındaki o tek kelimenin yazısı geliyor aklına, Aramayın; aynı eğim, aynı titizlik.', 'oda_bakti'],
    ['feride', 'Bu Salih’in yazısı değil. Salih kendi adını bile kocaman büyük harflerle yazar.', 'feride_tanik'],
    [N, 'Destenin altındaki sararmış kâğıtların hepsinde aynı yazı var ve hepsi kısa birer soru. Ama birini okumaya kalmadan yukarıda, bahçe kapısında bir menteşe gıcırdıyor.'],
    [N, 'Bir şeyi anlıyorsun: bu not sana değil, Salih’e yazılmış. Bu sabah Salih onu okumuş, cevaplamamış ve geri koyup sana bırakmış.'],
    [N, 'Aşağıda, mahzenin dibinde bir şey kıpırdıyor. Belki bir fare, belki rüzgâr, belki de adını bekleyen biri.']],
    gelecek: 'Gelecek bölüm: Duvarın Ardındaki Ses. Kutuya adını yazarsan biri onu okuyacak. Yazmazsan da öğrenecek.' }
} };
