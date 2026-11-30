import { N } from '../_ortak.js';

// Üçüncü Basamak · Bölüm 1: "Birinci Gece"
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

export const bolum1 = { ad: 'Birinci Gece', start: 'a1', nodes: {
  a1: { bolum: 'Bölüm 1 · Birinci Gece', mood: 'gece', on: ['salih', 'kerem'], lines: [
    [N, 'Bekçi anahtarları avucuna bırakıyor. Sonra bir tanesini, en paslısını, parmaklarının arasından geri çekiyor.'],
    [N, 'Arkanda ağır bir kapı kapanıyor. Sabuncuzade Yalısı’nın taşlığı buz gibi. Havada tuz, rutubet ve çok eski bir lavanta kokusu var.'],
    ['kerem', 'Salih Usta, o da yalının anahtarı. Bir haftalığına bütün anahtarlar {ad}’da kalacak, öyle konuşmuştuk.'],
    ['salih', 'Siz konuştunuz. Ben konuşmadım.'],
    [N, 'Sesi derin, kısık. Her kelimeyi ağzından çıkmadan önce tartıyor gibi. Bir kelime fazla söylerse bir şey bozulacakmış gibi.'],
    [N, 'Salih altmışını geçmiş, iri, ağır bir adam. Bıyıkları tütünden sararmış. Şapkasını çıkarmıyor; gözlerini de senden kaçırıyor.'],
    [N, 'Kerem gülümsüyor. Genç bir emlakçı. Ceketi bir beden büyük, ayakkabıları yeni. Elindeki dosyayı göğsüne bastırmış, kalkan gibi tutuyor.'],
    [N, 'Ev seni bekliyor gibi değil. Seni tartıyor gibi. Taşlığın iki yanındaki kapılar kapalı, merdiven yukarıda karanlığa karışıyor. Avizenin kristalleri hiç esmeyen bir rüzgârla hafifçe şıngırdıyor.'],
    ['kerem', 'Kısaca anlatayım. Ev satılıyor. Yedi gün sonra, pazartesi sabahı tapuda imza var. Sigorta o güne kadar evde birinin kalmasını şart koştu.'],
    ['kerem', 'O biri de sensin. Isınma var, sıcak su var. İnternet yok. Ama manzara var. Manzara internetten iyidir, ben hep söylerim.'],
    [N, 'Kerem kendi esprisine kendisi gülüyor. Salih gülmüyor. Senin de gülmen gerekiyor ama boğazına tuz kaçmış gibi.'],
    [N, 'Salih Kerem’i dinlemiyor. Salonun öbür ucundaki, merdiven altındaki koyu yeşil kapıya bakıyor. Alçak, kilitsiz, kapalı bir kapı.'],
    ['salih', 'Her odaya girebilirsin. Yalnız mahzene inme.'],
    [N, 'Bir an susuyor. Paslı anahtarı ceketinin iç cebine koyuyor, cebin düğmesini ilikliyor. Parmakları düğmede bir süre kalıyor.'],
    ['salih', 'İnecek olursan da üçüncü basamağa basma.'],
    [N, 'Kerem’in gülümsemesi yüzünde donup kalıyor. Bu cümleyi daha önce de duymuş belli ki. Ama bu kadar ciddi söylendiğini ilk kez duyuyor.'],
    [N, 'Bir haftalık bir iş. Boş bir ev. Bir kural. Kural bir haftalık işler için fazla ağır geliyor kulağına.']],
    ipucu: 'Salih’e ne dersen de, bir hafta boyunca aynı adamla konuşacaksın; yalnızca sana bakışı değişecek.',
    choices: [
      { t: 'Gözlerinin içine bakarak sor: “Neden?”', to: 'a1b', set: 'kurali_sordu', guven: { salih: -1 } },
      { t: '“Söz. İnmeyeceğim.”', to: 'a1b', set: 'soz_verdi', guven: { salih: +1 } },
      { t: 'Gül: “Ne var aşağıda, hayalet mi?”', to: 'a1b', set: 'alay_etti', guven: { kerem: +1, salih: -1 } }] },

  a1b: { mood: 'gece', on: ['salih', 'kerem'], lines: [
    [N, 'Salih uzun uzun yüzüne bakıyor. Cevap verecek sanıyorsun. Vermiyor.', 'kurali_sordu'],
    ['salih', 'Bazı soruların cevabını bilen, o cevapla yaşamak zorunda kalır {kh}. Sen burada bir haftalıksın. Bir hafta için değmez.', 'kurali_sordu'],
    [N, 'Salih başını hafifçe eğiyor. Omzundan bir yük iniyor sanki. Sanki bu sözü otuz yıldır birinden bekliyormuş.', 'soz_verdi'],
    ['salih', 'Sözünün eri ol. Bu evde sözünü tutanlara bir şey olmaz.', 'soz_verdi'],
    [N, 'Kerem kahkahayı basıyor. Salih gülmüyor. Kerem’in kahkahası taş duvarlara çarpıp yavaş yavaş sönüyor.', 'alay_etti'],
    ['salih', 'Hayalet olsa iyiydi. Hayaletin karnı acıkmaz.', 'alay_etti'],
    [N, 'Kerem bir an Salih’in arkasından bakıyor. Sonra sana dönüp omuz silkiyor; bu omuz silkmede bir özür, bir de gizli bir rahatlama var.'],
    [N, 'Salih kapıdan çıkıyor. Bahçe yolunda ayak sesleri uzaklaşıyor. Sonra iskelenin yanındaki küçük kulübenin kapısı gıcırdıyor.'],
    [N, 'Kapı kapanmadan bir şey daha duyuyorsun. Salih kendi kendine konuşuyor, alçak sesle, hesap yapar gibi. “Biri daha” diyor. Sonra ses kesiliyor.'],
    [N, 'Kerem dosyayı koltuğun koluna bırakıp derin bir nefes veriyor. Omuzları bir karış iniyor.'],
    [N, 'Bahçeden gelen soğuk bir hava salondaki örtüleri kabartıyor. Beyaz örtüler bir an nefes alıyor gibi şişip iniyor.'],
    ['kerem', 'Kusura bakma. Salih Usta otuz yıldır bu evin bekçisi. Ev ona değil, o eve alışmış. Gel, salonu göstereyim. Piyanoyu görünce bana hak vereceksin.']],
    next: 'a2' },

  a2: { mood: 'gece', on: ['kerem'], lines: [
    [N, 'Salon, Boğaz’a bakan uzun bir oda. Pencerelerin önünde ağır kadife perdeler. Perdelerin kenarlarını güve yemiş.'],
    [N, 'Bütün mobilyaların üstünde beyaz örtüler var. Yalnızca biri açık: köşedeki siyah piyano. Kapağında bir zerre toz yok.'],
    ['kerem', 'Garip, değil mi? Her yer toz, piyano tertemiz. Salih Usta siliyordur herhalde. Ya da...'],
    [N, 'Cümlenin gerisini getirmiyor. Gülümsüyor. Yine de piyanodan bir adım uzaklaşıyor.'],
    ['kerem', 'Üst katta yatak odaları, aşağıda mutfak. En aşağıda da işte...'],
    [N, 'Parmağıyla yeşil kapıyı gösteriyor ama kapıya bakmıyor. Pencereden denize bakıyor.'],
    ['kerem', 'Aslında anlatmam yasak. Ama madem bir hafta burada yaşayacaksın, bil. Bu evin bir hikâyesi var. Emlakçılar hikâyeli evleri sevmez.'],
    [N, 'Duvarlarda solmuş fotoğraflar asılı. Bir düğün, bir kayık gezintisi, bahçede bir gül ağacının önünde poz veren uzun boylu bir kadın. Fotoğraflardan birinin yeri boş; duvarda çerçevenin bıraktığı açık renkli bir dikdörtgen kalmış.'],
    [N, 'Halılar sarılıp duvarın dibine dizilmiş. Yalnızca piyanonun önündeki küçük halı serili. Koyu kırmızı, sık dokunmuş, yeni gibi.'],
    [N, 'Dışarıda bir vapur uzun uzun düdük çalıyor. Kerem saatine bakıyor, sonra sana.']],
    ipucu: 'Kerem sana üç şeyden birini bırakabilir: bir bilgi, bir yakınlık ya da gece yarısına kadar kulağında kalacak bir ses.',
    choices: [
      { t: 'Sor: “Bu ev neden otuz yıl boş kaldı? Neden şimdi satılıyor?”', to: 'a2a', set: 'satisi_sordu' },
      { t: 'Ceketinin yakasını düzelt: “Bu kadar gergin olmana gerek yok.”', to: 'a2b', set: 'kerem_yaka', guven: { kerem: +1 } },
      { t: 'Piyanonun başına geç, tuşlara dokun.', to: 'a2c', set: 'piyano_caldi' }] },

  a2a: { mood: 'gece', on: ['kerem'], lines: [
    ['kerem', 'Kısa cevap: satılamazdı. Tapu bir kızın üstüne kayıtlı. Nermin Sabuncuzade. Otuz yıl önce, bir kasım gecesi kaybolmuş.'],
    ['kerem', 'Ölmüş değil, kaybolmuş. Hukuk böyle işlerde ağır yürür. Cesedi bulunmayan birinin evi kimseye kalmaz.'],
    [N, 'Kerem dosyayı açıp kapatıyor. Sayfalara bakmıyor; hepsini ezberlemiş.'],
    ['kerem', 'Geçen ay mahkeme karar verdi. Gaiplik kararı. Yani devlet artık “bu kız yok” diyor. Kuzeni Tayfun Bey mirasçı oldu. Satış da benim ilk büyük işim.'],
    ['kerem', 'Tayfun Bey’i görsen anlarsın. İstanbul’da yaşamıyor bile. Evin fotoğrafını ilk kez benim telefonumda gördü. “Şu yeşil kapı ne?” dedi. “Mahzen” dedim. “Betonlarız” dedi.'],
    ['kerem', 'Pazartesi sabahı tapudayız. O zamana kadar ev ayakta, sağlam ve sakin dursun. Bütün istediğim bu.'],
    [N, 'Son cümleyi söylerken mahzen kapısına bakıyor. Sakin kelimesinin üstüne basa basa söylüyor.'],
    ['kerem', 'Bir de şu var. Mahalle konuşur. Biri sana hayalet hikâyesi anlatırsa gülümse ve dinleme. Satılık evlerin hayaleti olmaz. Satılık evlerin tesisatı olur.']],
    next: 'a3' },

  a2b: { mood: 'gece', on: ['kerem'], lines: [
    [N, 'Elini uzatıyorsun. Kerem önce irkiliyor, sonra kımıldamadan duruyor. Yakası düzeliyor. Kulaklarının ucu kızarıyor.'],
    ['kerem', 'Gergin miyim? Değilim. Yani biraz. İlk büyük satışım bu. Bir de... kimse bana evde karşıma senin çıkacağını söylememişti.'],
    [N, 'Ne demek istediğini soracak oluyorsun. Kerem hemen toparlanıp dosyayı karıştırmaya başlıyor. Dosyanın içinden bir kâğıt kayıp yere düşüyor; ikiniz birden eğiliyorsunuz, başlarınız neredeyse çarpışıyor.'],
    ['kerem', 'Sigortanın bulduğu kişiyi kastettim. Yani evde kalacak kişiyi. Yani seni. Tamam. Ben artık susuyorum.'],
    [N, 'Susmuyor. Gidene kadar iki kez daha eli yakasına gidiyor; düzeltilmiş mi diye bakıyor.'],
    ['kerem', 'Bir şey olursa ara. Gece yarısı bile olsa. Hele gece yarısıysa.'],
    [N, 'Kapıdan çıkarken dönüp bir kez daha bakıyor. Sana mı, arkandaki yeşil kapıya mı, emin olamıyorsun.']],
    next: 'a3' },

  a2c: { mood: 'gece', on: ['kerem'], lines: [
    [N, 'Kapak sessizce kalkıyor. Tuşlar sararmış ama hepsi yerli yerinde. Parmaklarını en alttan yukarı doğru gezdiriyorsun.'],
    [N, 'Her tuş bir ses veriyor. Biraz akortsuz, biraz yorgun ama canlı. Ta ki ortadaki bir tuşa gelene kadar. Tuş iniyor, kalkıyor. Ses yok.'],
    ['kerem', 'O tuş hep öyleymiş. Bir akortçu getirdik. Adam içine bakıp “Ben bu tuşa dokunmam” dedi. Parasını bile almadan gitti.'],
    [N, 'Tuşa bir kez daha basıyorsun. Bu sefer içeriden, çok derinden, metal bir şeyin gerildiğini duyar gibi oluyorsun. Sonra hiçbir şey.'],
    ['kerem', 'Neyse. Sen çalabiliyorsun demek. Güzel. Bu ev biraz müziği hak ediyor.'],
    [N, 'Kapağı kapatırken parmakların o tuşun üstünde bir an kalıyor. Tuş soğuk. Ötekilerden daha soğuk. Sanki altından, çok aşağıdan, bir cereyan geçiyor.']],
    next: 'a3' },

  a3: { mood: 'gece', on: [], lines: [
    [N, 'Kerem gidiyor. Arabasının farları yokuşu tırmanıp kayboluyor. Ev bir anda büyüyor.'],
    [N, 'Bir an kapının önünde duruyorsun. Arkanda yokuş, önünde yalı. Bir hafta. Yedi gece. Parmaklarınla sayıyorsun; çocukken korktuğun zamanlarda yaptığın gibi.'],
    [N, 'Akşam iniyor. Boğaz’ın üstünde son ışık morarıyor, karşı kıyıda lambalar tek tek yanıyor. Bu kıyıda bir tek senin pencerelerin yanıyor.'],
    [N, 'Bir de yan taraftaki ahşap evin üst kat penceresi. Perdenin aralığında bir yüz var. Sen bakınca perde kapanıyor.'],
    [N, 'Ahşap ev yalıya çok yakın. Bahçe duvarının iki yanında iki ayrı dünya: biri taş, ağır, sessiz; öbürü tahta, eğri, içinde bir radyo çalıyor.'],
    [N, 'Bu evde sessizlik başka türlü. Duvardaki saatin tıkırtısı yok; saat yıllar önce durmuş. Duvarların içinde bir şey, su borusu gibi, arada bir tıkırdıyor.'],
    [N, 'Mutfaktan su almaya gidip dönüyorsun. Salonun kapısında duruyorsun. Piyanonun taburesi hafifçe dışarı çekilmiş. Az önce öyle değildi. Ya da öyleydi. Emin olamıyorsun.'],
    [N, 'Valizini salona taşıyorsun. Tekerlekleri parkede öyle bir ses çıkarıyor ki istemeden duruyor, sesin sönmesini bekliyorsun. Sonra kendine kızıp yürümeye devam ediyorsun.'],
    [N, 'Yatmadan önce evi tanıman lazım. Bir haftalığına senin evin. En azından öyle söylediler.']],
    ipucu: 'Bu evin her köşesi bir şey saklıyor. Hangisini açarsan, gece yarısı neye kulak vereceğin de değişir.',
    choices: [
      { t: 'Üst kattaki kapalı odaya çık.', to: 'a3a', set: 'oda_bakti', delil: 'kupur' },
      { t: 'Mutfağa in, kendine bir çay demle.', to: 'a3b', set: 'mutfak_bakti', delil: 'bardak' },
      { t: 'Pencereden yan evdeki yüze el salla.', to: 'a3c', set: 'el_salladi', guven: { feride: +1 } }] },

  a3a: { mood: 'gece', on: [], lines: [
    [N, 'Merdivenin sonundaki kapı sıkışmış. Omzunla itince açılıyor. İçerisi bir genç kız odası; otuz yıl önceki bir sabah gibi bırakılmış.'],
    [N, 'Yatak toplu. Duvarda bir takvim: Kasım 1996. On dördüncü günün çevresine kurşun kalemle bir daire çizilmiş.'],
    [N, 'Her yer tozlu. Her yer. Yalnızca tuvalet masasının önündeki tabure tertemiz. Sanki biri her gece gelip oturuyor ve aynaya bakıyor.'],
    [N, 'Aynanın önünde bir saç fırçası. Fırçanın dişlerinde birkaç tel saç takılı. Bembeyaz.'],
    [N, 'Komodinde bir şiir kitabı duruyor. Kitabı açınca arasından sararmış bir gazete kupürü kayıp düşüyor.'],
    [N, '“Sabuncuzade Yalısı’nın kızı Nermin Hanım kayıp. Genç kızın en son mahzene indiği görüldü. Deniz taranıyor.” Tarih: on beş kasım.'],
    [N, 'Kupürün arkasına biri kurşun kalemle tek kelime yazmış. Eğik, titiz bir yazı: “Aramayın.”'],
    [N, 'Kalemin izi parlak. Kurşun kalem otuz yılda solar, matlaşır. Bu iz solmamış. Biri bu kelimeyi yakın zamanda, belki bu hafta, belki bugün, eski kupürün arkasına yazmış.'],
    [N, 'Kupürü kitabın arasına geri koyuyorsun. Kapıyı kapatırken taburenin hafifçe döndüğünü görüyorsun. Biri az önce kalkmış gibi. Ama oda boştu. Oda boş.']],
    next: 'a3d' },

  a3b: { mood: 'gece', on: [], lines: [
    [N, 'Mutfak geniş, taş zeminli ve soğuk. Bir köşede eski bir ocak, öbür köşede yeni bir buzdolabı. Buzdolabı boş ama çalışıyor.'],
    [N, 'Lavabonun yanına bir bez serilmiş. Bezin üstünde iki ince belli çay bardağı ters duruyor. Islak.'],
    [N, 'Parmağını bardağın kenarında gezdiriyorsun. Su damlası henüz kurumamış. Kerem ev yıllardır boş demişti.'],
    [N, 'Bardaklardan birinin dibinde ince, kırmızı bir iz var. Ruj değil. Daha çok kök boyası gibi. Halıcıların ipliği boyadığı türden.'],
    [N, 'Çaydanlığı ocağa koyuyorsun. Su kaynarken pencereden bahçeye bakıyorsun. Salih’in kulübesinin ışığı yanıyor. Bir gölge pencerenin önünden geçiyor, durup bu yana bakıyor.'],
    [N, 'Çayını dolaptan aldığın üçüncü bir bardağa koyuyorsun. Ötekilere dokunmak içinden gelmiyor.'],
    [N, 'Kapının arkasındaki çivide bir önlük asılı. Önlüğün cebinde bir avuç kırmızı yün kırpıntısı var. Yün yumuşak, temiz. Güve yememiş.']],
    next: 'a3d' },

  a3c: { mood: 'gece', on: [], lines: [
    [N, 'Elini kaldırıyorsun. Bir süre hiçbir şey olmuyor. Sonra perde yeniden aralanıyor.'],
    [N, 'Otuzlarında bir kadın. Uzun, koyu saçlı. Elinde bir fincan. El sallamıyor; fincanı hafifçe kaldırıyor, şerefe der gibi.'],
    [N, 'Sonra parmağıyla senin evini gösteriyor. Aşağıyı. Yerin altını. Başını yavaşça iki yana sallıyor.'],
    [N, 'Perde kapanıyor. Bir dakika sonra telefonun titriyor. Kayıtlı olmayan bir numara.'],
    [N, '“Ben Feride. Yan evdeyim. Kerem numaranı verdi, ona kızma. Gece bir ses duyarsan korkma. Ama inme. Kapım açık.”'],
    [N, 'Mesajın sonunda ne bir gülümseme var ne bir selam. Yalnızca bir nokta.'],
    [N, '“İnme” diye yazmış. Neden inmemen gerektiğini değil. İneceğini biliyormuş gibi.'],
    [N, 'Cevap yazıyorsun: “Ne sesi?” Mesaj iletiliyor. Okunuyor. Cevap gelmiyor. Yan evin bütün ışıkları bir anda sönüyor.']],
    next: 'a3d' },

  a3d: { mood: 'gece', bolum: 'Gece 23.00', on: [], lines: [
    [N, 'Saat on bir. Üst kattaki yatak odalarından birini seçemiyorsun; hepsinde yatak var ama hiçbiri sana ait değilmiş gibi. Salondaki kanepeye bir battaniye seriyorsun.'],
    [N, 'Işıkları tek tek söndürüyorsun. Her düğmede ev biraz daha küçülüyor, karanlık biraz daha yaklaşıyor. Son olarak salonun lambasını bırakıyorsun. Onu söndürmeye elin gitmiyor.'],
    [N, 'Ev gece başka türlü konuşuyor. Ahşap soğudukça çıtırdıyor. Pencerelerin pervazında rüzgâr ince ince ıslık çalıyor. Denizin sesi gündüzkünden daha yakın, sanki yalının taş temellerini yalıyor.'],
    [N, 'Bir ara üst katta bir kapı kendi kendine kapanıyor. Hafif, kibar bir tık. Rüzgâr, diyorsun kendine. Rüzgâr kapıları böyle kibar kapatmaz, diye cevap veriyor içinden bir ses.'],
    [N, 'Telefonuna bakıyorsun. Şebeke bir çizgi. Saat on bir kırk. Kitabını açıyorsun, harfler yerinde durmuyor.'],
    [N, 'Salih’in kulübesinin ışığı hâlâ yanıyor. Bahçenin öbür ucunda, ağaçların arasında, sarı ve küçük. O ışığın yandığını bilmek tuhaf bir şekilde içini rahatlatıyor. Sonra o da sönüyor.'],
    [N, 'Saat on bir elli dokuz. Kitabı kapatmıyorsun. Kapatırsan bekliyormuşsun gibi olacak.']],
    next: 'a4' },

  a4: { mood: 'gece', on: [], lines: [
    [N, 'Gece yarısı. Salondaki kanepede, battaniyenin altında, kitabın aynı satırını beşinci kez okuyorsun.'],
    [N, 'Aşağıdan bir ses geliyor. Ritmik, boğuk. Tak. Tak. Tak. Biri bir şeye vuruyor; acele etmeden, sayarak.'],
    [N, 'Ses ayaklarının altından yükseliyor. Döşemeden, taşlardan, kemiklerine kadar.'],
    [N, 'Sayıyorsun. Neden saydığını bilmeden. Sekiz, dokuz, on. Vuruşların arası hiç değişmiyor; bir makine gibi değil, bir kalp gibi de değil. Bir insanın sabrı gibi.'],
    [N, 'Tam yirmi bir vuruş. Sonra ses kesiliyor. Sessizlik o kadar ani ki kulakların çınlıyor.'],
    [N, 'Ve köşedeki piyanonun bir tuşu kendi kendine basılıyor. Tek bir nota. Uzun, temiz, odanın her köşesine yayılan bir nota.'],
    [N, 'Bu, akşam bastığında hiç ses vermeyen o ortadaki tuş. Şimdi kendi kendine, tertemiz çalıyor. Senin parmağına cevap vermeyen tuş, başka birine veriyor.', 'piyano_caldi'],
    [N, 'Kupürün arkasındaki kelime aklına geliyor. Aramayın.', 'oda_bakti'],
    [N, 'Mutfaktaki ıslak bardaklar geliyor gözünün önüne. İki tane. Biri kimin içindi?', 'mutfak_bakti'],
    [N, 'Telefonunun ekranında Feride’nin mesajı hâlâ açık. Kapım açık.', 'el_salladi'],
    [N, 'Nota söndükten sonra ev öyle susuyor ki kendi nefesini başkasınınki sanıyorsun.'],
    [N, 'Piyanonun önündeki halıya bakıyorsun. Ay ışığında kırmızısı siyaha dönmüş. Halının ortasındaki desen bir şeye benziyor; uzun, dar, aşağı inen bir şeye. Gözlerini kırpınca desen dağılıyor.'],
    [N, 'Ayağa kalkıyorsun. Parke soğuk. Battaniye omzundan kayıp yere düşüyor; eğilip almıyorsun. Gözün üç yerde: yeşil kapıda, yan evin karanlık penceresinde, piyanonun kapalı kapağında.']],
    ipucu: 'Aşağı inersen sesin kaynağına, komşuya gidersen hikâyenin başına, piyanoya bakarsan notanın nasıl çaldığına yaklaşırsın.',
    choices: [
      { t: 'Feneri al, mahzene in.', to: 'a5', set: 'ilk_gece_indi' },
      { t: 'Yan evdeki komşunun kapısını çal.', to: 'a6', set: 'ilk_gece_komsu', guven: { feride: +1 } },
      { t: 'Piyanonun kapağını kaldır, içine bak.', to: 'a4p', set: 'piyanoya_bakti' }] },

  a4p: { mood: 'gece', on: [], lines: [
    [N, 'Piyanonun üst kapağını kaldırıyorsun. İçeride teller, çekiçler, keçeler. Karanlık bir ormanın içine bakar gibisin.'],
    [N, 'Fenerin ışığını gezdiriyorsun. Ortadaki tuşun çekicinde bir şey var. Bir tel. Piyanonun telleri gibi değil; daha ince, paslı, çekice özenle düğümlenmiş.'],
    [N, 'Tel aşağı iniyor. Piyanonun tabanındaki bir delikten geçip parkenin içine giriyor. Parkede, tam o noktada, çivi deliği kadar küçük bir yarık var.'],
    [N, 'Teli parmağınla hafifçe çekiyorsun. Gergin. Öbür ucu bir yere bağlı. Aşağıda bir yere.'],
    [N, 'Eski konaklarda hizmetçi çanları olurdu. Her odadan mutfağa inen teller. Bir ipi çektin mi, aşağıda bir çan çalardı. Bu tel de öyle bir tel. Ama yönü ters. Aşağıdan yukarı çalıyor.'],
    [N, 'Tam o anda tel parmaklarının arasında titriyor. Biri, aşağıdan, ona dokunmuş.'],
    [N, 'Elini çekiyorsun. Tel bir kez daha titriyor, sonra gevşiyor. Çekiç yerine oturuyor. Piyanonun içinde, telin geçtiği tahtada, binlerce kez sürtünmekten parlamış ince bir oluk var.']],
    ipucu: 'Tel bir yere gidiyor. Ucunu izlersen yalnız kalırsın; birini çağırırsan bir tanığın olur.',
    choices: [
      { t: 'Telin gittiği yere, mahzene in.', to: 'a5', set: ['ilk_gece_indi', 'tel_buldu'], delil: 'piyano_teli', guven: { iz: +1 } },
      { t: 'Teli bırak, koşup komşunun kapısını çal.', to: 'a6', set: ['ilk_gece_komsu', 'tel_buldu'], delil: 'piyano_teli', guven: { iz: +1, feride: +1 } }] },

  a5: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Mahzen kapısının kilidi yok. Açılırken menteşeleri inlemiyor bile. Yağlanmış.'],
    [N, 'Kapının iç yüzünde, göz hizasında, tırnakla kazınmış bir işaret var. Küçük bir ev çizimi. Bir çocuğun çizeceği türden: kare, üçgen, bir de kapı. Kapının içinde bir nokta.'],
    [N, 'Merdivenin başındasın. Fenerin ışığı titriyor. Aşağısı karanlık; karanlığın içinden soğuk, tuzlu bir hava yükseliyor.'],
    [N, 'Birinci basamak. İkinci basamak. Üçüncü basamağın tahtası ötekilerden daha yeni. Üstünde tebeşirle çizilmiş bir çarpı var.'],
    [N, 'Duvarlar ıslak taş. Merdivenin tahtaları eski, ortaları ayak izlerinden çukurlaşmış. Ama her basamağın ortası değil; birinci ve ikincinin ortası aşınmış, üçüncünün değil.'],
    [N, 'Aşağıdan çok hafif bir ses geliyor. Biri fısıltıyla konuşuyor. Kelimeleri seçemiyorsun ama aynı cümle durmadan tekrarlanıyor. Bir dua gibi. Ya da bir sayı sayar gibi.'],
    [N, 'Teli izleyerek geldin. Tel duvarın içinden çıkıp merdivenin yanından aşağı iniyor ve karanlıkta kayboluyor.', 'tel_buldu'],
    [N, 'Salih’e söz vermiştin. Ayağın ikinci basamakta asılı kalıyor.', 'soz_verdi']],
    ipucu: 'Basamak bir şey bekliyor. Üstünden geçersen aşağıdakini, eğilirsen basamağın kendisini tanırsın.',
    choices: [
      { t: 'Üçüncü basamağı atla, sese doğru yürü.', to: 'a5a', set: 'atladi' },
      { t: 'Basamağa eğil, tebeşir çarpısına yakından bak.', to: 'a5b', set: 'carpiya_bakti', delil: 'tebesir' },
      { t: 'Geri çık, kapıyı kapat. Sabahı bekle.', to: 'a5c', set: 'geri_cikti', guven: { salih: +1 } }] },

  a5a: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Üçüncüyü atlıyorsun. Dördüncü basamak gıcırdıyor; sesi taş duvarlarda büyüyor. Fısıltı o anda kesiliyor.'],
    [N, 'Aşağıdasın. Fenerin ışığında eski fıçılar, üst üste konmuş sandalyeler, örtülü bir ayna. Arka duvar yekpare taş.'],
    [N, 'Kimse yok. Ama hava kıpırdıyor. Duvarın dibinden ince, soğuk bir esinti geliyor; fenerin alevi o yana eğiliyor.'],
    [N, 'Esintinin geldiği yere yürüyorsun. Taşların arasında bir aralık göremiyorsun. Avucunu taşa koyuyorsun. Taş ılık.'],
    [N, 'Bir mahzen taşı ılık olmaz. Kasım gecesinde, denizin dibinde, bir taş ancak öbür yüzünde bir şey ısındığında ılık olur. Ya da biri ona uzun süre yaslandığında.'],
    [N, 'Yerde, duvarın dibinde, bir kırmızı yün ipliği. Kısa, kesik ucu temiz. Fenerin ışığında kan gibi değil; daha çok bir nar tanesi gibi parlıyor.'],
    [N, 'Yukarıda, merdivenin başında, mahzen kapısı yavaşça kapanıyor. Gıcırtısız. Tık.'],
    [N, 'Koşarak çıkıyorsun, üçüncüyü yine atlayarak. Kapı kilitli değil. Salon boş. Piyanonun kapağı kapalı. Sen açık bırakmıştın.', 'piyanoya_bakti'],
    [N, 'Koşarak çıkıyorsun, üçüncüyü yine atlayarak. Kapı kilitli değil. Salon boş. Yalnızca battaniyen yerde. Sen onu kanepede bırakmıştın.', '!piyanoya_bakti'],
    [N, 'Biri bu evde senden başka da dolaşıyor. Ya da ev kendi kapılarını kendisi kapatıyor. İkisinden hangisi daha kötü, karar veremiyorsun.'],
    [N, 'Sabaha kadar uyumuyorsun. Gözlerin o yeşil kapıda. Bir ara gözlerin kapanıyor; açtığında kapı hâlâ kapalı, ama kapının altındaki aralıktan sızan soğuk hava artık yok. Biri öbür tarafta bir şeyi kapatmış.']],
    next: 'a7' },

  a5b: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Diz çöküp feneri yaklaştırıyorsun. Tebeşir taze. Parmağını sürünce parmağında beyaz bir toz kalıyor. Biri bu çarpıyı bugün yeniden çizmiş.'],
    [N, 'Çarpının altında, tahtanın damarlarına karışmış, çakıyla oyulmuş minicik çentikler var. Yüzlerce. Beşerli kümeler hâlinde.'],
    [N, 'Saymaya çalışıyorsun. Yirmide şaşırıyorsun, otuzda bırakıyorsun. Tahtanın bir ucundan öbür ucuna, sıra sıra, çentik çentik. Bir mahkûmun duvarı gibi.'],
    [N, 'Tahtaya parmak boğumunla vuruyorsun. Tok değil. Boş bir ses. Altında bir boşluk var.'],
    [N, 'Fısıltı bir an yükseliyor, sonra alçalıyor. Bu sefer son iki kelimeyi seçiyorsun: “...bir gün daha.”'],
    [N, 'Aşağıdaki ses tam o kelimelerde susuyor. Sanki biri, senin onu duyduğunu duymuş.'],
    [N, 'Bir gün daha. Kim gün sayar? Mahpuslar sayar. Hastalar sayar. Bir de bekleyenler.'],
    [N, 'Geri geri çıkıyorsun. Kapıyı kapatıp sırtını kapıya dayıyorsun. Kalbinin yavaşlamasını bekliyorsun. Yavaşlamıyor.']],
    next: 'a7' },

  a5c: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Ayağını geri çekiyorsun. İkinci basamak, birinci basamak. Kapıyı kapatıyorsun. Kilidi yok; arkasına bir sandalye dayıyorsun.'],
    [N, 'Sandalyenin bir işe yaramayacağını biliyorsun. Yine de dayıyorsun.'],
    [N, 'Salih’e verdiğin sözü tuttun. Bu kadarı bile göğsünde garip bir hafiflik bırakıyor. Kapının öbür yanında ne varsa, bu gece senin sorunun değil.', 'soz_verdi'],
    [N, 'Fısıltı bir süre daha sürüyor. Sonra kesiliyor. Yerine başka bir ses geliyor: kapının öbür yüzünde, çok yakında, birinin derin bir nefes alıp verişi.'],
    [N, 'Sandalyeyi tutan ellerin terliyor. Nefes uzaklaşıyor. Biri basamaklardan iniyor. Sayıyorsun: bir, iki... bir boşluk... dört.'],
    [N, 'Üçüncüye basmıyor.'],
    [N, 'Kim olursa olsun, bu merdiveni karanlıkta senden iyi biliyor. Basamakları saymıyor bile. Ayakları sayıyor.'],
    [N, 'Sabaha kadar kanepede oturuyorsun. Gözlerin sandalyede, sandalye kapıda.']],
    next: 'a7' },

  a6: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Yan evin kapısı sen daha çalmadan açılıyor. Feride yün bir hırkaya sarınmış, eşikte duruyor. Saçları dağınık, gözleri uykusuz.'],
    ['feride', 'O yalıda mı kalıyorsun? Tek başına mı? İçeri gel. Kapıyı kapat.'],
    [N, 'Bahçe duvarını aşarken ayağın bir şeye takılıyor. Duvarın iki yanında, otların arasında, çiğnenmiş bir patika var. Biri bu duvarı yıllardır, her gün, aynı yerden geçiyor.'],
    [N, 'Ahşap bir ev. İçerisi kitap, kâğıt ve soğumuş çay kokuyor. Masada açık bir sözlük, yarım bir çeviri. Pencerenin önünde, yalıya dönük tek bir sandalye.'],
    ['feride', 'Çevirmenim. Gece çalışırım. Daha doğrusu gece uyuyamam, o yüzden çalışırım.'],
    [N, 'Masadaki kitabın kapağına göz atıyorsun. Bir denizcilik romanı. Feride’nin kalemi, kenar boşluğuna küçük, düzenli harflerle tek bir kelime yazmış: “dalga.” Altını iki kez çizmiş.'],
    [N, 'Sana bir fincan çay koyuyor. Elleri titremiyor ama fincanı masaya bırakırken bir saniye fazla tutuyor.'],
    ['feride', 'Otuz yıl önce o evin kızı bir gece mahzene indi ve bir daha çıkmadı. Ben sekiz yaşındaydım. O gece de bu penceredeydim.'],
    ['feride', 'O günden beri her gece yarısı aynı ses gelir. Bekçi Salih de her sabah mahzene bir tepsi yemek indirir. Kime, diye hiç sormadım.'],
    [N, 'Feride pencereden yalıya bakıyor. Salonun ışığı yanıyor. Sen çıkarken söndürmüştün.'],
    ['feride', 'Teli mi buldun? O piyanoyu Nermin çalardı. Hep o notayı. Akşamları babasına “buradayım” demek için.', 'tel_buldu'],
    [N, 'Feride’nin sesi düz, sakin. Ama fincanı tutan parmaklarının ucu beyazlamış. Bu hikâyeyi çok kez kendine anlatmış; ilk kez birine anlatıyor.']],
    ipucu: 'Feride sana bu gece ya bir yol, ya bir yastık, ya bir hikâye verebilir. Hangisini istediğin, ona senin hakkında bir şey söyler.',
    choices: [
      { t: 'Kalk: “Tepsinin kime gittiğini öğreneceğim.”', to: 'a6a', set: 'geri_dondu' },
      { t: '“Bu gece burada kalabilir miyim?”', to: 'a6b', set: 'feridede_kaldi', guven: { feride: +1 } },
      { t: '“Nermin’i anlat. Bildiğin her şeyi.”', to: 'a6c', set: 'nermini_sordu' }] },

  a6a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride bir şey demiyor. Kapıyı açıp eşikte duruyor, bahçeyi geçişini izliyor.'],
    [N, 'Yalıya döndüğünde salonun ışığı sönmüş. Düğmeye uzanıyorsun. Düğme kapalı. Biri açmış, biri kapatmış.'],
    [N, 'Mahzen kapısının önünde, döşemenin üstünde ıslak bir iz var. Çıplak bir ayak. Küçük. Topuğu kapıya dönük.'],
    [N, 'İz yavaş yavaş kuruyor. Sen bakarken önce parmak uçları siliniyor, sonra topuk.'],
    [N, 'Islak bir ayak. Kasımda. Dışarıda yağmur yok. Bahçe kuru. Bu ayak sudan çıkmış. Denizden.'],
    [N, 'Feride’nin penceresine bakıyorsun. Perde aralık. O da sana bakıyor. Elinde fincan yok bu kez; avucunu cama dayamış.'],
    [N, 'Telefonun titriyor. Feride: “Ben buradayım. Uyumuyorum. Sen de uyuma.” Bu sefer cümlenin sonunda nokta yok.']],
    next: 'a7' },

  a6b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride bir an duraksıyor. Sonra kanepeye bir battaniyeyle bir yastık getiriyor. Yastığın kılıfı ütülü, dolabın kokusunu taşıyor. Bu evde uzun zamandır misafir yatmamış.'],
    ['feride', 'Kanepe kısa. Ayakların dışarıda kalır. Ama burada kimse sana tepsi getirmez, söz.'],
    [N, 'Işığı söndürmüyor. Masasına oturup çevirisine dönüyor. Bir süre kalemin kâğıtta çıkardığı ses evdeki tek ses oluyor.'],
    [N, 'Gözlerin kapanırken kalem duruyor. Feride sandalyesini pencereye çeviriyor. Yalıyı izliyor.'],
    [N, 'Bir ara uyanıyorsun. Feride hâlâ pencerede. Fısıldıyor: “Yine yandı.” Kime söylediğini bilmiyorsun. Sana değil.'],
    [N, 'Şafakta battaniyeni düzeltirken elinin sırtı yanağına değiyor. Gözlerini açtığında o çoktan mutfağa gitmiş.'],
    ['feride', 'Kahvaltı yok, kusura bakma. Ben sabahları yalnızca kahve içerim. Bir de... git artık. Salih altıda gelir. Senin orada olmadığını görmesin.'],
    [N, 'Kapıda duruyor. Bir şey daha söyleyecek. Saçını kulağının arkasına atıyor, vazgeçiyor. “Bu akşam yine gel” demiyor. Ama kapıyı da hemen kapatmıyor.']],
    next: 'a7' },

  a6c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    ['feride', 'Her şeyi bilen yok. Ben bildiğim kadarını anlatırım.'],
    ['feride', 'On dokuz yaşındaydı. Uzun boylu, çekingen. Annesi Anadolulu bir halıcının kızıymış. Nermin de annesinden kalma bir tezgâhta halı dokurdu. Kimse yalıda halı dokuyan bir kız görmemişti.'],
    ['feride', 'Bana piyano öğretirdi. Tek bir şarkı. Hâlâ çalabilirim. Başka hiçbir şey çalamam.'],
    [N, 'Feride gülümsüyor. Gülümsemesi gözlerine varmadan duruyor.'],
    ['feride', 'Sesi çok güzel değildi. Şarkı söylerken utanırdı, gözlerini kapatırdı. Ama piyanonun başında başka biri olurdu. Daha cesur. Daha yaşlı. Sanki tuşların arasında başka bir kızı saklıyordu.'],
    ['feride', 'O kasım gecesi fırtına vardı. Babası bağırıyordu; sesi buraya kadar geliyordu. Sonra bir kapı çarptı. Sonra hiçbir şey. Sabah polis geldi.'],
    [N, 'Feride’nin gözü pencerede. Konuşurken bir kez bile yalıdan ayrılmıyor. Sanki gözünü kırparsa bir şeyi kaçıracak.'],
    ['feride', 'Gerisini başka bir gece anlatırım. Bu gece değil. Bak, senin ışığın yanıyor.'],
    [N, 'Pencereye dönüyorsun. Yalının salonu aydınlık. Sen o ışığı söndürmüştün.'],
    [N, 'Feride kalkıp senin için kapıyı açıyor. Bahçe karanlık. Yalının ışığı çimenlerin üstüne sarı bir halı gibi serilmiş.'],
    ['feride', 'Bir şey daha. O kızın en sevdiği çiçek lavantaydı. Yalıda hâlâ lavanta kokuyorsa, o koku otuz yıldır nereden geliyor, bir düşün.']],
    next: 'a7' },

  a7: { set: 'yali', bolum: 'Şafak', mood: 'gece', on: ['salih'], delil: 'tepsi', lines: [
    [N, 'Şafak. Boğaz’ın üstünde ince, gri bir ışık. Martılar daha uyanmamış.'],
    [N, 'Gece ne olduysa, sabah her şey yerinde. Piyano kapalı, perdeler çekili, mahzen kapısı yeşil ve masum. Evler sabahları yalan söylemeyi iyi bilir.'],
    [N, 'Kapının kilidinde bir anahtar dönüyor. Salih. Elinde bakır bir tepsi, tepsinin üstünde beyaz bir örtü.'],
    [N, 'Seni görünce duraksamıyor bile. Orada olacağını biliyormuş gibi. Selam vermeden yanından geçiyor.'],
    [N, 'Örtünün altından şekiller belli oluyor: bir tas çorba, bir dilim ekmek, ince belli bir bardak, bir de katlanmış bir kâğıt. Tek kişilik.'],
    [N, 'Salih tepsiyi bir an kucağına alıp nefesleniyor. Tepsinin üstünde, örtünün kenarına iliştirilmiş, bir dal lavanta var. Kasımda lavanta.'],
    [N, 'Salih mahzen kapısını açıp merdivenden iniyor. Birinci, ikinci... Üçüncüyü atlıyor. Ama atlarken eğiliyor; orada bir şey yapıyor.'],
    [N, 'Biraz sonra çıkıyor. Örtünün altındaki kâğıt yok. Yerinde başka bir kâğıt var, daha küçük, dörde katlanmış.'],
    [N, 'Tepsi aşağıda kalıyor. Salih eli boş, kapının ağzında durup dizlerini ovuyor. Altmış yaşında bir adam, otuz yıldır her sabah bu merdiveni iniyor, her sabah aynı basamağı atlıyor.'],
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
    [N, 'İki elinle tepsinin kenarını tutuyorsun. Salih bırakmıyor. Bir an ikiniz de tepsiyi tutarak öylece duruyorsunuz.'],
    ['salih', 'Bir kediye gidiyor. Mahzende bir kedi var. Yaşlı. Gözleri görmüyor.'],
    [N, 'Yalan söylediğini biliyorsun. O da bildiğini biliyor. Tepsiyi bırakıyorsun.'],
    ['salih', 'Kedi çorba içmez mi dersin? Bu evin kedisi içer.'],
    [N, 'Bunu söylerken bıyığının altında bir şey kıpırdıyor. Gülümseme değil. Bir gülümsemenin otuz yıl önceki hatırası.'],
    [N, 'Kapıdan çıkarken duruyor. Arkasını dönmeden konuşuyor.'],
    ['salih', 'Üçüncü basamağa basma dedim. Kaldır demedim. Kaldırma da demedim. Ama ben demedim diye sen de yapma.'],
    [N, 'Kapı kapanıyor. Tepsinin bakır kenarı parmaklarının arasında soğumuş bir iz bırakmış. Elini koklayınca çorba değil, lavanta kokusu alıyorsun.']],
    next: 'a8' },

  a7b: { set: 'yali', mood: 'gece', on: ['salih'], lines: [
    [N, 'Mutfaktan iki bardak çay getiriyorsun. Birini Salih’e uzatıyorsun. Salih bardağa bakıyor, sonra sana.'],
    [N, 'Oturmuyor. Ayakta, kapının yanında, çayını üç yudumda içiyor. Bardağı tabağına çok yavaş, ses çıkarmadan bırakıyor.'],
    ['salih', 'Otuz yıldır bu evde bana kimse çay koymadı.'],
    [N, 'Bir şey daha söyleyecek gibi. Bıyığını sıvazlıyor. Söylemiyor.'],
    ['salih', 'Öğlen çarşıya inerim. İki saat yokum. Ev sana emanet. Ev, {kh}. Mahzen değil.'],
    [N, 'Kapıdan çıkarken şapkasını hafifçe kaldırıyor. Bir selam bu. Dün akşamdan beri ilk selam.'],
    [N, 'Bardağı yıkarken fark ediyorsun: Salih çayını içerken bir kere bile mahzen kapısına arkasını dönmedi.']],
    next: 'a8' },

  a7c: { set: 'yali', mood: 'gece', on: ['salih'], lines: [
    [N, 'Perdenin arkasına geçiyorsun. Salih tepsiyi mutfağa bırakıp bahçeye çıkıyor. Elinde yalnızca o küçük kâğıt.'],
    [N, 'Kulübesinin kapısında kâğıdı açıyor. Okuyor. Gözlüğünü takıp bir kez daha okuyor.'],
    [N, 'Sonra kâğıdı gömleğinin cebine, kalbinin üstüne koyuyor. Kapının pervazına yaslanıp uzun uzun denize bakıyor.'],
    [N, 'Omuzları sarsılıyor. Ağlıyor mu, gülüyor mu, buradan anlayamıyorsun.'],
    [N, 'Otuz yıldır her sabah aynı tepsi, aynı merdiven, aynı kâğıt. Bir insanı ancak bir kâğıt parçası böyle sarsar. Ya çok güzel bir haber, ya çok eski bir yara.'],
    [N, 'Dönüp yalıya bakıyor. Doğrudan senin pencerene. Perdeyi bırakıyorsun. Çok geç.'],
    [N, 'Biraz sonra kulübenin bacasından duman yükseliyor. Salih sobayı yakmış. Kâğıdı mı yaktı, yoksa kendini mi ısıtıyor, bilemiyorsun. Ama bütün sabah kulübeden çıkmıyor.']],
    next: 'a8' },

  a8: { set: 'yali', bolum: 'Öğle', mood: 'gergin', on: [], lines: [
    [N, 'Öğlen Salih elinde bir fileyle yokuştan iniyor. Köşeyi dönünce yalı bir anda ses vermeye başlıyor: boruların tıkırtısı, camlardaki rüzgâr, kendi ayak seslerin.'],
    [N, 'Telefonun çalıyor. Kerem.'],
    ['kerem', 'Günaydın! Yani tünaydın. Gece nasıldı? Rahat uyudun mu? Lütfen evet de.'],
    ['kerem', 'Bu arada alıcının mimarı bu hafta gelecek. Mahzeni görmek istiyor. Eskiden kayıkhaneye açılan bir kapı varmış, onu soruyor. Senin haberin var mı?'],
    [N, 'Mahzenin arka duvarındaki taşın ılıklığı geliyor aklına. Avucunda hâlâ duruyor gibi.', 'atladi'],
    [N, 'Basamağın altındaki boş ses kulağında. Tok değil. Boş.', 'carpiya_bakti'],
    [N, 'Gece hiç uyumadın. Gözlerin yanıyor. Gün ışığında gece olanlar bir rüya kadar uzak, bir yara kadar yakın.'],
    [N, 'Yerdeki halıya bakıyorsun; piyanonun önündeki koyu kırmızı halıya. Kenarında küçük, beyaz bir düğüm var. Kerem konuşurken gözün ondan ayrılmıyor.'],
    [N, 'Kerem’in sesi neşeli ama bir şeyi bekliyor. Sen konuşmayınca o da susuyor.']],
    ipucu: 'Kerem’e anlattığın şey ona hem yük olur hem yakınlık. Anlatmadığın ise yalnızca senin olur.',
    choices: [
      { t: 'Her şeyi anlat: ses, nota, tepsi.', to: 'a8a', set: 'kereme_anlatti', guven: { kerem: +1 } },
      { t: '“Her şey yolunda. Sadece borular.”', to: 'a8b', set: 'kereme_yalan' },
      { t: '“Bu gece gel de kendin dinle.”', to: 'a8c', set: 'kerem_davet', guven: { kerem: +1 } }] },

  a8a: { set: 'yali', mood: 'gergin', on: [], lines: [
    [N, 'Anlatıyorsun. Kerem bir kez bile sözünü kesmiyor. Hattın öbür ucunda yalnızca nefesi var.'],
    ['kerem', 'Tamam. Bunu sana söylemem doğru mu bilmiyorum. Ama satış bitene kadar aramızda kalsın.'],
    ['kerem', 'O gece, kızın kaybolduğu gece, polis Salih Usta’yı üç gün tutmuş. Dosyada yazıyor. Sonra delil yok diye bırakmışlar.'],
    ['kerem', 'İfadesinde tek bir cümle varmış. Tam hatırlamıyorum. Kızı mahzene kendisinin indirdiğini söylemiş. Gerisini söylememiş. Üç gün boyunca.'],
    [N, 'Telefonun öbür ucunda Kerem’in bir şey içtiğini duyuyorsun. Su mu, kahve mi. Yutkunuşu kulağına kadar geliyor.'],
    ['kerem', 'Ben Salih Usta’yı severim. Bana ilk gün simit getirdi. Ama sevmek başka, bilmek başka. Bu hafta kapını kilitle. Bunu emlakçın olarak değil, şey olarak söylüyorum... Neyse. Kilitle işte.'],
    [N, 'Pencereden bahçeye bakıyorsun. Salih’in kulübesinin kapısı kapalı. Ama çatısındaki bacadan ince bir duman çıkıyor. Salih çarşıdaydı.']],
    next: 'a8d' },

  a8b: { set: 'yali', mood: 'gergin', on: [], lines: [
    ['kerem', 'Borular! Biliyordum. Eski evler gece konuşur. Bizim evdekiler horlardı.'],
    [N, 'Kerem rahatlamış, gülüyor. Telefonu kapatıyorsun.'],
    [N, 'Tam o anda salonda, güpegündüz, o tek nota çalıyor. Kısa, kuru, sanki biri öksürmüş gibi.'],
    [N, 'Piyanoya bakıyorsun. Kimse yok. Güneş tuşların üstünde. Ortadaki tuş, tam önünde, yavaşça yukarı kalkıyor.'],
    [N, 'Kerem’e yalan söyledin. Ev de bunu duydu. Ve sana, kendi dilinde, kibarca öksürdü.']],
    next: 'a8d' },

  a8c: { set: 'yali', mood: 'gergin', on: [], lines: [
    ['kerem', 'Bu gece mi? Ben mi? Gece yarısı mı? Olur. Yani... olur. Şarap getiririm. Sesler şarap sever mi?'],
    ['kerem', 'Ciddiyim bak. Gelirim. Ama bir şartla. Mahzene ben inmem. Ben kapıda dururum, ışığı tutarım. Herkesin bir yeteneği var. Benimki ışık tutmak.'],
    [N, 'Telefonu kapattıktan sonra fark ediyorsun: gülümsüyorsun. Bu evde ilk kez.'],
    [N, 'Sonra mahzen kapısına bakıyorsun ve gülümsemen yerinde kalıyor ama içi boşalıyor.'],
    [N, 'Bu gece ikinci kez o sesi duyacaksın. Bu sefer yanında biri olacak. Yanında birinin olması, yalnız olmaktan daha mı az korkutucu, yoksa daha mı çok, henüz bilmiyorsun.']],
    next: 'a8d' },

  a8d: { set: 'bahce', bolum: 'Bahçe', on: [], lines: [
    [N, 'Kapıyı açınca yüzüne deniz havası çarpıyor. Martılar uyanmış; iskelenin direklerine dizilmiş, tek tek sana bakıyorlar.'],
    [N, 'Telefonu cebine koyup bahçeye çıkıyorsun. Mahzene inmeden önce dışarıdan bakmak istiyorsun bu eve. Evin ne kadar derine indiğini görmek istiyorsun.'],
    [N, 'Gün ışığında bahçe masum. Yabani otlar, eski bir taş havuz, kurumuş bir çeşme. Ortada yaşlı bir gül ağacı. Dalları taze budanmış, kesikleri hâlâ yeşil.'],
    [N, 'Bütün bahçe otuz yıldır kendi başına bırakılmış gibi duruyor. Bir tek o gül ağacı değil. O gül ağacına biri her gün bakıyor.'],
    [N, 'Bahçenin dibinde, sahil duvarına yaslanmış bir taş kemer. Kayıkhane. Demir kapısı paslı ama menteşeleri parlak. Kapının önündeki çakıllar ezilmiş; bir yol gibi, bir patika gibi.'],
    [N, 'Kapıyı itiyorsun. Kilitli. İçeriden. Anahtar deliğinden bakınca karanlık, bir de su sesi.'],
    [N, 'Yalıya dönüp bakıyorsun. Mahzenin denize bakan duvarında, toprağın hemen üstünde, demir parmaklıklı küçük bir pencere var. Camı yok. Parmaklıklardan birine kırmızı bir yün ipliği dolanmış, rüzgârda sallanıyor.'],
    [N, 'Pencere, kayıkhaneyle mahzenin arasında bir yerde. Ama içeriden baktığında mahzenin o tarafında hiç pencere görmemiştin. Orada yalnızca taş vardı.', 'atladi'],
    [N, 'Kulübenin önünden geçerken içeri göz atıyorsun. Kapı aralık. Bir sedir, bir soba, duvarda bir takvim. Takvimin yaprağı koparılmamış: Kasım 1996.'],
    [N, 'Sedirin üstünde katlanmış bir yorgan, yanında bir dikiş kutusu. Kutunun kapağı açık. İçinde iğne iplik değil, düğüm düğüm bağlanmış kırmızı yün yumakları.'],
    [N, 'Saatine bakıyorsun. Salih bir saat sonra döner. Belki daha erken.']],
    next: 'a9' },

  a9: { set: 'mahzen', mood: 'gergin', on: [], lines: [
    [N, 'Mahzen kapısı. Gündüz bile merdivenin dibi görünmüyor. Feneri yakıyorsun.'],
    [N, 'Birinci basamak. İkinci. Üçüncüsü önünde: yeni tahta, tebeşir çarpısı. Salih bu sabah tam burada eğilmişti.'],
    [N, 'Tahtanın duvar tarafındaki kenarında, tırnak sığacak kadar bir aralık var. Tahtada çivi yok. Yalnızca yerine oturtulmuş.'],
    [N, 'Basamağın kenarında bir kurşun kalem izi var. Küçük bir ok. Aşağıyı gösteriyor. Ya da bir şeyin altını.'],
    [N, 'İçinden bir ses Salih’in sözünü tekrarlıyor: basma. Kaldırmak basmak değil, diyor öbür ses. Bu ikinci ses seninkine daha çok benziyor.'],
    [N, 'Fısıltı yok bu sefer. Vuruş yok. Yalnızca aşağıdan yükselen soğuk hava, bileklerinde.'],
    [N, 'Gündüz ışığı kapının ağzından ancak iki basamak aşağı iniyor. Üçüncü basamak ışığın bittiği yerde. Sanki biri bu sınırı özellikle oraya çizmiş.'],
    [N, 'Salih’in çarşıdan dönmesine bir buçuk saat var. Belki daha az. Yokuşun başındaki fırının önünden geçerken her zaman bir sigara yakar, demişti Kerem. Belki bugün yakmaz.'],
    [N, 'Kerem’in sözü kulağında: polis Salih’i üç gün tutmuş.', 'kereme_anlatti']],
    ipucu: 'Ne yaparsan yap, tahta kalkacak. Değişen, yanında kimin olacağı ve geride ne bırakacağın.',
    choices: [
      { t: 'Tırnaklarını aralığa sok, tahtayı kaldır.', to: 'a10', set: 'basamagi_kaldirdi', guven: { salih: -1 } },
      { t: 'Feride’yi çağır. Birlikte kaldırın.', to: 'a9b', set: 'feride_tanik', guven: { feride: +1 } },
      { t: 'Bir bıçağın ucuyla, iz bırakmadan kaldır.', to: 'a10', set: 'iz_birakmadi' }] },

  a9b: { set: 'mahzen', mood: 'gergin', on: ['feride'], lines: [
    [N, 'Feride beş dakika sonra kapıda. Yanında bir el feneri, bir de tornavida. Hırkasının düğmeleri yanlış iliklenmiş.'],
    ['feride', 'Otuz yıldır bu kapının önünden geçiyorum. Bir kere bile açık görmedim.'],
    [N, 'Mahzen kapısının eşiğinde duruyor. Birinci basamağa ayağını koyuyor, sonra geri çekiyor. Yeniden koyuyor.'],
    [N, 'Aşağıdan yükselen havayı kokluyor. Gözlerini kapatıyor. Bir şey hatırlamış gibi.'],
    ['feride', 'Lavanta. Hâlâ. Otuz yıl sonra hâlâ.'],
    ['feride', 'Ben buradan tutarım. Işığı. Sen kaldır.'],
    [N, 'Sesi bir an çocuk sesine dönüyor, sonra kendi sesine. Sekiz yaşındaki bir kız ile otuz sekiz yaşındaki bir kadın aynı basamakta, aynı feneri tutuyor.'],
    ['feride', 'Annem buna hiç inanmazdı. Ben de inanmıyorum. Ama yine de söyleyeyim: bu evde her kuşakta bir kız kaybolurmuş. Annemin annesi öyle derdi. Aman, boş ver.'],
    [N, 'Fenerin ışığı titreyerek omzunun üstünden üçüncü basamağa düşüyor. Tornavidanın ucunu aralığa sokuyorsun.']],
    next: 'a10' },

  a10: { set: 'mahzen', mood: 'gergin', on: ['feride?feride_tanik'], delil: 'basamak_notu', son: true, lines: [
    [N, 'Tahta, beklediğinden hafif. Bir an elinde kalıyor; sanki tahta değil, bir kapak. Yıllardır bir şeyin üstünü örten bir kapak.'],
    [N, 'Altında karanlık bir boşluk. Bir ayakkabı kutusu büyüklüğünde, taşa oyulmuş, eski.'],
    [N, 'Tahtayı kaldırırken kenarını taşa sürtüyorsun. Tebeşir çarpısının bir kolu siliniyor.', 'basamagi_kaldirdi'],
    [N, 'Bıçağın ucu tahtayı tüy gibi kaldırıyor. Tebeşire bile dokunmuyorsun. Kimse bir şey anlamayacak. Belki.', 'iz_birakmadi'],
    [N, 'Feride arkanda nefesini tutuyor. Feneri tutan eli artık titremiyor. Korku bir yerden sonra merakın içinde eriyor.', 'feride_tanik'],
    [N, 'Yalnızsın. Merdivenin dibinden gelen soğukla, elindeki fenerle, kalbinin sesiyle yalnızsın. Yukarıda kimse yok. Aşağıda kimse yok. Öyle olmalı.', '!feride_tanik'],
    [N, 'Boşlukta bir teneke kutu duruyor. Eski bir lokum kutusu. Kapağının boyası dökülmüş.'],
    [N, 'Kutunun yanından ince bir tel geçiyor. Tahtanın altına bağlanmış, duvarın içine doğru gidiyor. Basamağa basan bu teli çeker. Tel de aşağıda bir yerde bir şeyi çaldırır.'],
    [N, 'Bir zil. Bir alarm. Basamak bir kapı zili. Basmayan, gelmediğini söylemiş olur. Basan ise aşağıdaki birine haber verir: geliyorum.'],
    [N, 'Piyanodaki teli hatırlıyorsun. Bu ev tellerle dolu. Bu ev konuşuyor. Kendi kendine değil. Biriyle.', 'tel_buldu'],
    [N, 'Kapağı açıyorsun. Menteşesi paslı ama sessiz. Biri onu da yağlamış. Bu evde her şey yağlanmış: kapılar, teller, kutular. Ses çıkarmasın diye.'],
    [N, 'İçinde bir deste kâğıt. En üstteki beyaz, yeni. Ötekiler sararmış, kenarları ufalanmış.'],
    [N, 'Kâğıdı alırken parmakların titriyor. Kâğıt ılık. Bir cebin, bir avucun ılıklığı. Birkaç saat önce biri onu tutmuş, yazmış, katlamış.'],
    [N, 'En üstteki kâğıtta kurşun kalemle yazılmış, eğik ve titiz bir el yazısı: “Yeni gelen basmadı. İyi.”'],
    [N, 'Altında bir satır daha var. Daha bastırarak yazılmış; kalem kâğıdı neredeyse yırtmış: “Adı ne?”'],
    [N, 'Kâğıdın altında bir boşluk bırakılmış. Cevap için. Kutunun içinde bir kurşun kalem de var. Ucu yeni açılmış.'],
    [N, 'Kalem kısa. Avuç içine sığacak kadar kısa. Biri onu yıllardır açıp açıp kullanmış; kalemin gövdesinde, tutulan yerde, parmak izleri gibi aşınmış çukurlar var.'],
    [N, 'Kupürün arkasındaki o tek kelimenin yazısı. Aramayın. Aynı eğim, aynı titizlik.', 'oda_bakti'],
    ['feride', 'Bu Salih’in yazısı değil. Salih kendi adını bile kocaman büyük harflerle yazar.', 'feride_tanik'],
    [N, 'Destenin altındaki sararmış kâğıtlara göz atıyorsun. Hepsinde aynı yazı. Hepsi kısa. Hepsi birer soru. Ama birini okumaya kalmadan yukarıda, bahçe kapısında, bir menteşe gıcırdıyor.'],
    [N, 'Bir şeyi anlıyorsun: bu not sana yazılmamış. Bu not Salih’e yazılmış. Ve bu sabah Salih onu okumuş, cevaplamamış, geri koymuş. Sana bırakmış.'],
    [N, 'Aşağıda, mahzenin dibinde, bir şey kıpırdıyor. Belki bir fare. Belki rüzgâr. Belki adını bekleyen biri.']],
    gelecek: 'Gelecek bölüm: Feride’nin Anlattıkları. Kutuya adını yazarsan biri onu okuyacak. Yazmazsan da öğrenecek.' }
} };
