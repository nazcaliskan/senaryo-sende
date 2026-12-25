import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Kedi Gitti, Fidye Geldi · Bölüm 10 (final): "Sultan"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/KEDI_KANON.md
// Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js). Her sondan önce bir ep_ düğümü büyük kararları adıyla anar.
// Anadolu Feneri iskelesinde Can, balıkçı teknesiyle karşıya geçiş, Rumelifeneri'nde fenerli teyzeler, kırmızı teknenin altında
// iki kâse, şafak.
// Mekânlar: sariyer_sahil (gece, gündüz), vapur_guverte/gece, iskele (gece, safak); sonlar: yali, sariyer_barinak, resmi_daire, kafe, iskele.
// Büyük kararlar: k10_can_teslim / k10_can_aile (j0d) ya da k10_can_kovala / k10_can_birak (j0c); k10_bekle / k10_ara / k10_pes (j2);
//   k10_son_* (j4 / j4f; yalnızca açılmış sonlar).
// Hangi son açılır: e_sultan (her zaman), e_ali (ali>=4), e_tolga (tolga>=4), e_viral (takip>=4), e_sokak (nihat>=4),
//   e_fidye (Can parayla kaçtı ve onu bıraktın: k8_para_gercek + k9_tekne_bagir + k10_can_birak), e_kayip (k10_pes).

export const cast = {};

export const bolum10 = {
  start: 'j0',
  gorevler: [
    { id: 'k10_sultan', ad: 'Sultan', alt: 'Son gece. Kıyıda bir kırmızı tekne, iki kâse ve şafağa kadar bir kilometre deniz.',
      adimlar: [{ id: 'iz', ad: 'İskelede Sultan’ın izini bul' }, { id: 'sabah', ad: 'Şafağı kıyıda karşıla' }], gerek: 1,
      odul: { not: 'Bütün kıyı seninle · ipucu: korkan bir kedi yalnızca bir yerden dokundurur.' } }],
  onceki: [
    ['Karantinadaki bütün kafesleri Ali’yle açtın.', 'k9_kafes_ac'],
    ['Kafesleri fotoğraflattın ve Sultan’a koştun.', 'k9_kafes_foto'],
    ['Can’ın teknesine atladın. Çanta kaydı, fermuar açıldı.', 'k9_tekne_atla'],
    ['İskelenin ucundan bütün sesinle bağırdın.', 'k9_tekne_bagir'],
    ['Sultan çantadan fırladı ve kara suya atladı.']],
  nodes: {
    j0: { set: 'sariyer_sahil', mood: 'gece', bolum: 'Bölüm 10 · Sultan', on: ['can', 'tolga'], lines: [
      [N, 'Gece dokuz on iki. Anadolu Feneri’nin iskelesi, fenerin dönen ışığı ve suyun üstünde hâlâ dalgalanan boş bir taşıma çantası.'],
      [N, 'Tolga iskelenin ucunda telsizle konuşuyor. Sesi titriyor ama sözleri net.']],
      route: [['k9_tekne_atla', 'j0a'], ['k8_para_gercek', 'j0c'], ['', 'j0b']] },

    j0a: { set: 'sariyer_sahil', mood: 'gece', on: ['can', 'tolga'], lines: [
      [N, 'Teknenin kıçındasın, dizin kanıyor. Can direksiyonda, ellerini havaya kaldırmış; sana değil, iskelenin ucundaki Tolga’ya.'],
      ['can', 'Tamam. Tamam! Bitti. Kedi gitti zaten. Ne istiyorsunuz benden?'],
      [N, 'Tolga bir halat atıyor, Can tutuyor, tekne iskeleye çekiliyor. Tolga Can’ın bileklerine bir şey bağlıyor; kelepçe değil, kendi kemeri. Kelepçe arabada kalmış.'],
      ['tolga', 'Kedi için tekneye atlayan ilk insansın. Tutanağa yazacağım. Sonra da bir dizine bakalım.'],
      [N, 'Can’ın kolundaki altın saat dalgayla ıslanmış. Dokuzu on iki geçe durmuş.']],
      next: 'j0d' },

    j0b: { set: 'sariyer_sahil', mood: 'gece', on: ['can', 'tolga'], lines: [
      [N, 'Can’ın teknesi iskeleden elli metre açılıp yalpalıyor. Motor öksürüyor, bir kez daha, sonra susuyor.'],
      [N, 'Kilyos’taki büfecinin sözü aklına geliyor: “Benzini de veresiye alır.” Can boş depoyla denizin ortasında kalmış.', 'bufe_ode'],
      [N, 'Boğaz’ın ağzından bir projektör yaklaşıyor. Hasan Reis’in teknesi Can’ın teknesini burnundan bir halatla iskeleye doğru çekiyor.', 'reis_motor'],
      ['can', 'Kâğıt! Kâğıt koymuşsunuz! Benim teyzem bana kâğıt mı yolladı?', 'k8_para_sahte'],
      ['tolga', 'Senin teyzen sana otuz yıl her şeyi yolladı. Bir gece kâğıt yollasın.'],
      [N, 'Tekne iskeleye yanaşınca Tolga Can’ın bileklerine kendi kemerini bağlıyor. Kelepçe arabada kalmış.']],
      next: 'j0d' },

    j0c: { set: 'sariyer_sahil', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Can’ın teknesi iskeleden ayrılıp kuzeye, Karadeniz’e doğru açılıyor. Mor spor çanta kıç tarafta, Begüm Hanım’ın etiketi rüzgârda sallanıyor.'],
      [N, 'Teknenin ışığı küçülüyor, küçülüyor, sonra karanlıkta kayboluyor. İçinde gerçek iki milyon var.'],
      ['tolga', 'Sahil güvenliği arayabilirim. Yarım saatte yakalarlar. Ama bütün tekneler onu arar, kimse kediyi aramaz.'],
      [N, 'Tolga telsizi elinde tutuyor ve sana bakıyor. Suyun üstünde, kuzeyde bir yerde, beyaz bir baş yüzüyor.']],
      ipucu: 'Bir hırsızın peşine düşmek bir kediyi denizde yalnız bırakmak demek olabilir.',
      choices: [
        { t: '“Ara. Can kaçmasın.”', to: 'j1a', set: 'k10_can_kovala', guven: { tolga: +1 },
          buyuk: 'Can’ın peşine sahil güvenliği taktırdın.' },
        { t: '“Bırak gitsin. Bütün tekneler Sultan’ı arasın.”', to: 'j1a', set: ['k10_can_birak', 'can_kacti'], guven: { takip: +1 },
          buyuk: 'Can’ı iki milyonla birlikte karanlığa bıraktın.' }] },

    j0d: { set: 'sariyer_sahil', mood: 'gece', on: ['can', 'tolga'], lines: [
      [N, 'Can iskelenin tahtasına oturmuş, denize bakıyor. Bir süre hiç konuşmuyor.'],
      ['can', 'Borcum vardı. Büyük. Teyzem öderdi belki ama ben sormaya utandım. Her şeyi kedi için ödüyordu; ben de kediyi kullandım.'],
      ['can', 'Nihat’a yalan söyledim. En çok onu… neyse.'],
      [N, 'Tolga defterini çıkarıyor. Sonra sana bakıyor; kararı sana bırakıyor.']],
      ipucu: 'Bir yeğeni polise teslim etmek bir aileyi bir mahkemeye, ailesine teslim etmek bir sofraya götürür.',
      choices: [
        { t: '“Tolga, götür onu. Kanun neyse o.”', to: 'j1a', set: 'k10_can_teslim', guven: { tolga: +1 },
          buyuk: 'Can’ı Tolga’ya teslim ettin.' },
        { t: '“Önce teyzesinin karşısına çıksın. Sonra kanun.”', to: 'j1a', set: 'k10_can_aile', guven: { begum: +1 },
          buyuk: 'Can’ı önce Begüm Hanım’ın karşısına çıkardın.' }] },

    j1a: { set: 'sariyer_sahil', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Can Tolga’nın arabasının arka koltuğunda, kemerle bağlı, camdan denize bakıyor.', 'k10_can_teslim'],
      [N, 'Can Tolga’nın arabasında, Begüm Hanım’ın yalısına götürülmeyi bekliyor. Gözlerini kapatmış.', 'k10_can_aile'],
      [N, 'Tolga telsize kısa bir şey söylüyor. Kuzeyde bir yerde bir sahil güvenlik botunun projektörü yanıyor.', 'k10_can_kovala'],
      [N, 'Tolga mendilini cebine koyup iskelenin ucundaki balıkçı teknesini gösteriyor. “Karşıya” diyor. “Hemen.”', 'k10_can_birak']],
      next: 'j1' },

    j1: { set: 'vapur_guverte', mood: 'gece', on: ['tolga', 'lara'], lines: [
      [N, 'Anadolu Feneri’nden Rumelifeneri’ne vapur yok. Bir balıkçı, eski motorlu küçük teknesiyle sizi karşıya geçirmeyi kabul ediyor. Lara’nın uzattığı parayı almıyor. “Kedi için mi?” diyor. “Bin.”'],
      [N, 'Tekne Boğaz’ın ağzını geçiyor. Herkes suya bakıyor: bir köpük, bir poşet, suyun üstünde uyuyan bir martı.'],
      [N, 'Teknenin dibinden gri, tombul, tek kulaklı bir kedi çıkıp bütün tekneyi kokluyor ve gidip Tolga’nın kucağına kuruluyor. Tolga donup kalıyor.'],
      ['tolga', 'Neden hep ben? Bütün Boğaz’da bir tane alerjik var, kediler gelip onu buluyor.'],
      [N, 'Balıkçı gülüyor. “Amiral polis sever” diyor. “Bir kere sahil güvenliğin botuna atladı, üç gün dönmedi.”'],
      [N, 'Lara yayını açmış. Yorumlar akıyor; kimi dua ediyor, kimi Kilyos’tan, Garipçe’den bir şey gördüğünü yazıyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Beni seçti. Ne yapayım.' }, { t: '(Amiral’i sev)', y: 0 }, { t: 'İndir onu.', y: -1, cevap: 'İnmiyor. Ben de istemiyorum aslında.' }] }],
      ipucu: 'Bir milyon göz yardım edebilir; ama bazen bir kediye yalnızca deniz lazımdır.',
      choices: [
        { t: '“Oku. Herkes bir kıyıyı izlesin.”', to: 'j1c', set: 'yorum_oku', guven: { takip: +1 } },
        { t: '“Sustur. Sadece deniz. Sultan sesi duysun.”', to: 'j1c', set: 'yorum_sus', guven: { nihat: +1 } }] },

    j1c: { set: 'vapur_guverte', mood: 'gece', on: ['tolga', 'lara'], lines: [
      [N, 'Lara yüksek sesle okuyor: “Kilyos’tan Ayşe: kumsalda beyaz bir şey!” Poşetmiş. “Garipçe’den Mert: kayalıkta iki göz!” Martıymış. “Ankara’dan Serpil: Tolga evli mi?”', 'yorum_oku'],
      [N, 'Tolga hapşırıyor. Lara gülüyor, sonra okumaya devam ediyor; her yorumda bir kıyı daha uyanıyor.', 'yorum_oku'],
      [N, 'Lara yorumları kapatıyor. Ekranda yalnızca deniz, motorun sesi ve Amiral’in mırıltısı var. Bir milyon kişi bir dakika boyunca susuyor.', 'yorum_sus'],
      [N, 'Sonra özelden tek bir mesaj düşüyor: “Teşekkürler. Uyuyamıyordum, şimdi dinliyorum.”', 'yorum_sus'],
      [N, 'Rumelifeneri’ne yaklaşırken kıyıda, kayaların üstünde yüzlerce küçük ışık beliriyor. Teyzelerin fenerleri, karanlığın içinde bir ışık zinciri.']],
      next: 'j1x' },

    j1x: { set: 'iskele', mood: 'gece', on: ['fikriye', 'necmi'], lines: [
      [N, 'İskelede teyzeler sıra sıra: biri termos uzatıyor, biri battaniye, biri kurabiye. Fikriye Teyze en önde, Rıfat Usta’nın fenerini kaldırıp seni selamlıyor.'],
      ['fikriye', 'Kızlar Kilyos’tan buraya kadar bütün kıyıyı taradı. Üç kedi bulduk. Hiçbiri Sultan değil ama üçü de açtı, onları da besledik.'],
      [N, 'Necmi kayaların arasında elinde bir el feneriyle dolaşıyor, kasketini rüzgâra karşı tutuyor.'],
      ['necmi', 'Ben yedi yıl önce de bu kayalara bakmıştım. O zaman kedi aramıyordum, kedi aşırıyordum. Ayıp.'],
      [N, 'Ağ kulübesinin köşesinde mor bir şal, kocaman küpeler: Madam Pati. Nasıl geldiğini kimse bilmiyor. “Beyaz kedi denize atladı mı?” diyor. “Dedim size.”', 'fal_dinle']],
      next: 'g10ara' },

    g10ara: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Kırmızı teknenin yanına inmeden önce Fikriye Teyze fenerini sana uzatıyor. “Kızlar kıyıya baktı” diyor. “İskeleye bakmadılar. Sen bak.”'],
      [N, 'Islak tahtalar, halatlar, kasalar. Bir kedi denizden çıkarsa ilk önce nereye sığınır?']],
      ipucu: 'Islak bir kedi önce rüzgârdan kaçar, sonra koku arar. Bir de yedi yıl önce ne yaptıysa onu yapar.',
      oyun: { tur: 'ara', soru: 'Fenerle iskelede Sultan’ın izini ara.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'kova', ad: 'Yüzer iskele', t: 'Yüzer iskelenin tahtasında birkaç uzun, beyaz, ıslak tüy. Tuzlu. Bu gece buradan bir şey geçmiş.' },
          { yer: 'paspas', ad: 'Suyun kenarı', t: 'İskelenin su kenarında dört küçük, ıslak pati izi; kırmızı teknenin olduğu yöne gidiyor, sonra suyun başında kayboluyor.' },
          { yer: 'tabure', ad: 'Zincir', t: 'Zincire eski bir balık ağı dolanmış. Ağın gözlerinde yeni, ıslak beyaz tüyler var; biri ona sürtünmüş.' },
          { yer: 'fener', ad: 'Yelken direği', bos: true, t: 'Direğin dibindeki teneke kapta su var. Bir martı içiyor, seni görünce de içmeye devam ediyor.' },
          { yer: 'gise', ad: 'Kıyıdaki bina', bos: true, t: 'Binanın camında yedi yıllık ilan hâlâ duruyor: “Beyaz yavru bulundu.” Yanına biri bu gece yeni bir kâğıt yapıştırmış: “Yine.”' }],
        sonucMetni: { tamam: 'Tüyler, pati izleri, ağa takılmış ıslak bir tutam. Sultan bu kıyıya çıkmış.', eksik: 'Fenerin pili zayıflıyor. Karanlıkta yalnızca kendi ayak izlerini görüyorsun.' } },
      choices: [
        { t: 'Sultan’ın izini buldun. Kıyıya çıkmış.', to: 'j1y', sonuc: 'tamam', set: 'g10_iz', adim: 'k10_sultan.iz' },
        { t: 'İskele sana bir şey söylemedi.', to: 'j1y', set: 'g10_iz_yok' }] },

    j1y: { set: 'iskele', mood: 'gece', on: ['nihat', 'fikriye'], lines: [
      [N, 'Kırmızı teknenin yanında plastik bir sandalyede Nihat Bey oturuyor. Turuncu sargılı ayağı bir kasanın üstünde, dizinde bir battaniye. Teknenin altında iki dolu kâse.'],
      ['nihat', 'Yedi yıl önce de kasımdı. Ben de bu kayaların üstünde bekledim. Geldi.'],
      [N, 'Teknenin pruvasında Hasan Reis’in gaz lambası yanıyor; ışığı suya kadar iniyor.', 'reis_lamba'],
      [N, 'Nihat Bey telefonunu çıkarıp bir numarayı arıyor. “Hanımefendi” diyor. “Ben Nihat. Size söz verdiğim şeyi şimdi söyleyeceğim.” Rüzgâr gerisini götürüyor.', 'k8_nihat_affet'],
      [N, 'Tolga Nihat Bey’in buraya gelmesine izin vermiş. “İfadesini verdi” diyor. “Bu gece burada olması gereken biri varsa o.”', 'k8_nihat_tolga'],
      [N, 'Nihat Bey’in telefonu açık, hoparlörde. Begüm Hanım’ın nefesi duyuluyor; bütün gece kapatmayacak.', 'k8_nihat_begum']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Gelecek.', y: 1, guven: { nihat: +1 }, cevap: 'Gelir. Yüzmeyi bilir.' }, { t: '(yanına otur)', y: 1, guven: { nihat: +1 }, cevap: 'Oturun. Kâseler iki kişilik.' }, { t: 'Belki gelmez.', y: -1, cevap: 'Biliyorum. Yine de beklerim.' }] }],
      next: 'j2' },

    j2: { set: 'iskele', mood: 'gece', on: ['nihat', 'necmi', 'fikriye'], lines: [
      [N, 'Gece yarısını geçiyor. Teyzelerin fenerleri birer birer sönüyor. Necmi bir kasanın üstünde uyuklamaya başlıyor.'],
      [N, 'Fikriye Teyze’nin kırk kedisinden üçü peşinden gelmiş, kâselere bakıyor. Fikriye Teyze kovalıyor: “Sizin değil, kraliyet maması.”'],
      [N, 'Deniz soğuk ve kara. Bir kilometre. Bir kedi bir kilometre yüzebilir mi, kimse bilmiyor.'],
      [N, 'Ama iskeledeki ıslak pati izleri aklından çıkmıyor. Bir kedi kıyıya çıktıysa yakındadır; korkmuşsa saklanır.', 'g10_iz'],
      [N, 'İskelede hiçbir iz bulamadın. Fikriye Teyze “İz olmaması kötü değil” diyor. “Deniz her şeyi siler.”', 'g10_iz_yok']],
      ipucu: 'Beklemek, aramak ve vazgeçmek üç ayrı sabah getirir.',
      choices: [
        { t: 'Bekle. Nihat Bey’in yanına otur, kâselere bak.', to: 'j3', set: 'k10_bekle', guven: { nihat: +1 }, adim: 'k10_sultan.sabah',
          buyuk: 'Kırmızı teknenin yanında Nihat Bey’le şafağı bekledin.' },
        { t: 'Kayalara in. Fenerinle her deliğe bak.', to: 'j3', set: 'k10_ara', guven: { takip: +1 }, adim: 'k10_sultan.sabah',
          buyuk: 'Bütün gece kayalarda fenerinle Sultan’ı aradın.' },
        { t: 'Bu kadar yeter. Yalıya dön, Begüm Hanım’a söylemek lazım.', to: 'j_kayip', set: 'k10_pes',
          buyuk: 'Şafak sökmeden kıyıdan ayrıldın.' }] },

    j3: { set: 'iskele', mood: 'safak', on: ['nihat', 'necmi'], lines: [
      [N, 'Şafak. Gökyüzü pembeleşiyor, martılar uyanıyor. Bir balıkçı ağlarını topluyor.', 'k10_bekle'],
      [N, 'Kayalar ıslak ve kaygan. Bir yengeç, bir şişe, bir terlik. Sonra kumda bir iz: dört pati, ıslak, kırmızı teknenin altına doğru.', 'k10_ara'],
      [N, 'Kırmızı teknenin altından bir hışırtı geliyor. Kâse kıpırdıyor.'],
      [N, 'Teknenin altından beyaz, sırılsıklam, tuzlu bir baş çıkıyor. Bir gözü mavi, bir gözü kehribar.'],
      [N, 'Sultan Nihat Bey’in ayaklarının dibine yürüyor. Kraliyet kedisi değil artık; bir kilometre yüzmüş bir balıkçı kedisi.'],
      [N, 'Sana dönüp tıslıyor. Korkmuş. Kulakları geride.']],
      ipucu: 'Korkan bir kediye nereden dokunulur?',
      choices: [
        { t: 'İki parmak, sağ kulağının arkası.', to: 'j3b', set: 'kulak_sag', guven: { nihat: +1 } },
        { t: 'Begüm Hanım’ın şalını yavaşça yere ser.', to: 'j3b', set: 'sal_ser', guven: { begum: +1 } }] },

    j3b: { set: 'iskele', mood: 'safak', on: ['nihat', 'necmi'], lines: [
      [N, 'Yavaşça eğilip iki parmağını sağ kulağının arkasına koyuyorsun. Sultan gözlerini kapatıyor ve dalgaların sesinin altında mırlamaya başlıyor.', 'kulak_sag'],
      [N, 'Şalı yere seriyorsun. Sultan kokluyor, sonra şalın üstüne çıkıp kıvrılıyor. Begüm Hanım’ın kokusu.', 'sal_ser'],
      [N, 'Ensesinde iki kötü atılmış dikiş var: çipin çıkarıldığı yer. Tuzlu suya rağmen temiz; deniz yarayı yıkamış.'],
      [N, 'Cebindeki kırmızı, sade, deri tasmayı çıkarıp boynuna takıyorsun. Sultan itiraz etmiyor.'],
      ['nihat', 'Balıkçı. Hoş geldin.']],
      next: 'j3c' },

    j3c: { set: 'iskele', mood: 'safak', on: ['necmi', 'fikriye', 'nihat'], lines: [
      [N, 'Köy uyanıyor. Kahveci kepengi yarıya kadar kaldırıp bakıyor, sonra sonuna kadar kaldırıyor. Bir balıkçı kasasından bir hamsi alıp kâsenin yanına koyuyor.'],
      [N, 'Sultan hamsiye bakıyor. Yedi yıllık Japon maması protokolü. Bir saniye, iki saniye. Sonra hamsiyi kafasıyla birlikte kapıyor.'],
      ['fikriye', 'Protokol bitti.'],
      [N, 'Necmi kayaların arasından boş bir reçel kavanozuna Sultan’ın bastığı kumu dolduruyor, kapağına kurşun kalemle yazıyor: “Sultan’ın Kumu.” Fikriye Teyze kavanozu alıp kumu denize döküyor.'],
      ['fikriye', 'Necmi’nin vicdanı. Denize.'],
      [N, 'Begüm Hanım’ı aramak lazım. Telefon Nihat Bey’in elinde, ekranda numarası açık.'],
      [N, 'Mutfakta, bulaşıkların başında ona söz vermiştin: ilk o duyacaktı. Duydu.', 'nihat_ilk'],
      [N, 'Mutfakta ona ilk Begüm Hanım’ın duyması gerektiğini söylemiştin. Nihat Bey telefonu sana uzatıyor.', 'nihat_ikinci']],
      ipucu: 'Bir müjdeyi kimin verdiği, kimin affedildiğini gösterir.',
      choices: [
        { t: '“Siz arayın Nihat Bey. Bu sizin haberiniz.”', to: 'j3d', set: 'haber_nihat', guven: { nihat: +1, begum: +1 } },
        { t: '“Ben ararım. Kediyi ben kaybettim.”', to: 'j3d', set: 'haber_sen', guven: { begum: +1 } }] },

    j3d: { set: 'iskele', mood: 'safak', on: ['nihat'], lines: [
      [N, 'Nihat Bey numarayı çeviriyor. Telefon açılıyor ama bir şey diyemiyor. Boğazını temizleyip telefonu Sultan’a tutuyor. Sultan iki heceli miyavlıyor: mi, yav.', 'haber_nihat'],
      [N, 'Telefonun öbür ucundan önce hiçbir ses gelmiyor, sonra bir hıçkırık. “Geliyorum” diyor Begüm Hanım. “Nihat. Ayrılma ondan.”', 'haber_nihat'],
      [N, 'Numarayı çeviriyorsun. İlk çalışta açılıyor; uyumamış. “Buldum” diyorsun. Başka kelime gelmiyor. Öbür uçta bir fincan düşüp kırılıyor.', 'haber_sen'],
      [N, 'Kırk dakika sonra köyün yokuşundan siyah bir araba iniyor.']],
      next: 'j4r' },

    j4r: { set: 'sariyer_sahil', on: ['begum', 'tolga', 'ali'], lines: [
      [N, 'Sabah yedi. Begüm Hanım arabadan iniyor; paltosuyla, saçları dağınık. Gece hiç uyumamış.'],
      [N, 'Elinde kırılan fincanın kulpu var. Neden getirdiğini kendisi de bilmiyor.', 'haber_sen'],
      [N, 'Telefon hâlâ elinde; Nihat Bey’in aradığı numara ekranda, yol boyu kapatmamış.', 'haber_nihat'],
      [N, 'Arkasından Ali barınağın minibüsüyle, Tolga arabasıyla geliyor. Lara yayını kapatmış, ilk kez telefonu cebinde.'],
      [N, 'Begüm Hanım Sultan’ın önünde diz çöküyor. Sultan ona bakıyor, sonra balıkçılara, sonra denize. Herkes sana bakıyor.']],
      route: [['k10_can_birak', 'j4f'], ['', 'j4']] },

    j4: { set: 'sariyer_sahil', on: ['begum', 'tolga', 'ali'], soru: 'Bu hikâye nasıl bitecek?', lines: [
      [N, 'Buraya kadar verdiğin her karar bu kıyıda bir kapı açtı ya da kapattı.']],
      ipucu: 'Bu hafta kimin yanında durduysan, o kapı bugün açık.',
      choices: [
        { t: 'Sultan’ı Begüm Hanım’ın kucağına ver. “Eve.”', to: 'ep_sultan', set: 'k10_son_sultan',
          buyuk: 'Sultan’ı Begüm Hanım’ın kucağına verdin.' },
        { t: '“Begüm Hanım, belki burası onun evi.” Limanı göster.', to: 'ep_sokak', set: 'k10_son_sokak', if: 'nihat>=4',
          buyuk: 'Begüm Hanım’a limanı gösterdin: belki burası onun evi.' },
        { t: 'Ali’nin çantasını tut. “Önce dikiş. Sonra ev. Barınakta.”', to: 'ep_ali', set: 'k10_son_ali', if: 'ali>=4',
          buyuk: 'Sultan’ı önce Ali’nin barınağına götürdün.' },
        { t: 'Tolga’nın arabasına yürü. “Bitti mi?”', to: 'ep_tolga', set: 'k10_son_tolga', if: 'tolga>=4',
          buyuk: 'Sabahın ilk ışığında Tolga’nın yanına yürüdün.' },
        { t: 'Lara’nın kamerasına dön. “Bir kedi daha kayıpsa beni arayın.”', to: 'ep_viral', set: 'k10_son_viral', if: 'takip>=4',
          buyuk: 'Kameraya dönüp bütün kayıp kedilerin dedektifi oldun.' }] },

    j4f: { set: 'sariyer_sahil', on: ['begum', 'tolga', 'ali'], soru: 'Bu hikâye nasıl bitecek?', lines: [
      [N, 'Begüm Hanım’ın gözü bir an denize, Can’ın teknesinin kaybolduğu yöne kayıyor. Çantanın etiketi hâlâ cebinde.'],
      [N, 'Buraya kadar verdiğin her karar bu kıyıda bir kapı açtı ya da kapattı.']],
      ipucu: 'Bu hafta kimin yanında durduysan, o kapı bugün açık.',
      choices: [
        { t: 'Sultan’ı Begüm Hanım’ın kucağına ver. “Eve.”', to: 'ep_sultan', set: 'k10_son_sultan',
          buyuk: 'Sultan’ı Begüm Hanım’ın kucağına verdin.' },
        { t: '“Begüm Hanım, belki burası onun evi.” Limanı göster.', to: 'ep_sokak', set: 'k10_son_sokak', if: 'nihat>=4',
          buyuk: 'Begüm Hanım’a limanı gösterdin: belki burası onun evi.' },
        { t: 'Ali’nin çantasını tut. “Önce dikiş. Sonra ev. Barınakta.”', to: 'ep_ali', set: 'k10_son_ali', if: 'ali>=4',
          buyuk: 'Sultan’ı önce Ali’nin barınağına götürdün.' },
        { t: 'Tolga’nın arabasına yürü. “Bitti mi?”', to: 'ep_tolga', set: 'k10_son_tolga', if: 'tolga>=4',
          buyuk: 'Sabahın ilk ışığında Tolga’nın yanına yürüdün.' },
        { t: 'Lara’nın kamerasına dön. “Bir kedi daha kayıpsa beni arayın.”', to: 'ep_viral', set: 'k10_son_viral', if: 'takip>=4',
          buyuk: 'Kameraya dönüp bütün kayıp kedilerin dedektifi oldun.' },
        { t: 'Denize, Can’ın gittiği yöne bak. Bir şey söyleme.', to: 'ep_fidye', set: 'k10_son_fidye',
          buyuk: 'Can’ın gittiği yöne baktın ve bir şey söylemedin.' }] },

    j_kayip: { set: 'iskele', mood: 'safak', on: ['nihat'], lines: [
      [N, 'Kalkıyorsun. Nihat Bey uyuyor, Necmi uyuyor. Fikriye Teyze kıyıda, kediyi değil denizi izliyor.'],
      [N, 'Köyün yokuşunu yürüyüp ilk dolmuşa biniyorsun. Arkana bakmıyorsun.'],
      [N, 'Kırmızı teknenin altında kâseler dolu. Bir martı inip birini deviriyor, sonra öbürünü, sonra uçuyor.']],
      ipucu: 'Bazen gitmek, beklemekten kolaydır.',
      choices: [
        { t: 'Dolmuşun camından denize bak.', to: 'ep_kayip', set: 'k10_son_kayip',
          buyuk: 'Dolmuşun camından denize baktın ve geri dönmedin.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler (her son için en az üç koşullu satır)
    ep_sultan: { set: 'yali', on: ['begum', 'nihat'], lines: [
      [N, 'Begüm Hanım Sultan’ı kucağına alıyor. Bu sefer fotoğraf yok.'],
      [N, 'Fırtına gecesi Can’a dolabı söylemiştin. Begüm Hanım bunu biliyor ve sana yine de sarılıyor.', 'k1_can_anlat'],
      [N, 'Fırtına gecesi Can’a Sultan’ın yerini söylememiştin. Begüm Hanım bunu ilk gün öğrendi ve hiç unutmadı.', 'k1_can_sakla'],
      [N, 'Ona yeğeninin ne yaptığını sen anlatmıştın. Bu sabah ilk sana bakıyor.', 'k4_begum_gercek'],
      [N, 'Nihat Bey’in zarfını açmamıştın. Begüm Hanım zarfı bugün Nihat Bey’e açılmamış hâliyle geri veriyor.', 'k7_zarf_ver'],
      [N, 'Can’ı önce teyzesinin karşısına çıkarmıştın. Begüm Hanım ona barınakta bir yıl verecek.', 'k10_can_aile'],
      [N, 'Can’ı Tolga’ya teslim etmiştin. Begüm Hanım’ın avukatı Selim Bey dosyayı alıyor.', 'k10_can_teslim'],
      [N, 'Çantaya gerçek parayı koymuştun ve Can onu bir kuruşuna dokunmadan geri verdi.', 'k8_para_gercek']],
      next: 'e_sultan' },

    ep_ali: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Ali Sultan’ın ensesindeki dikişlere bakıp başını sallıyor. “Kötü atılmış ama temiz” diyor. “Barınağa.”'],
      [N, 'Kar’ı barınakta bırakmıştın. Ali o gün sana ilk kez çay doldurmuştu.', 'k4_kar_kal'],
      [N, 'Karantinadaki kafesleri birlikte açmıştınız. Papağan hâlâ Ali’nin omzundan inmiyor.', 'k9_kafes_ac'],
      [N, 'O gece barınağa, Ali’nin nöbetine bir termos çay götürmüştün.', 'gece_ali'],
      [N, 'Ameliyatta tekirin başını sen tutmuştun.', 'ali_yardim'],
      [N, 'Kar’ı yalıya götürmüştün. Ali bunu sana hiç söylemedi ama Kar’ı geri getirdiğin gün gülümsedi.', 'k4_kar_yali']],
      next: 'e_ali' },

    ep_tolga: { set: 'resmi_daire', on: ['tolga'], lines: [
      [N, 'Tolga arabanın kapısını açıp hapşırıyor. “Bitmedi” diyor. “Dosya yeni başlıyor.”'],
      [N, 'İlk gün kapıda ona her şeyi anlatmıştın. Tolga o günden beri tek bir resmî kayıt açmadan yanındaydı.', 'k2_tolga_anlat'],
      [N, 'İlk gün kapıda ona yalan söylemiştin. Tolga yine de kartını bırakmıştı.', 'k2_tolga_sakla'],
      [N, 'Rıfat Usta’nın kaydını ona vermiştin.', 'k3_kamera_tolga'],
      [N, 'Necmi’nin ifadesini ona aldırmıştın.', 'k5_necmi_tolga'],
      [N, 'Nihat Bey’in itirafını ona teslim etmiştin. Tolga bunu hiç kolay taşımadı.', 'k8_nihat_tolga'],
      [N, 'Can’ı ona teslim etmiştin.', 'k10_can_teslim']],
      next: 'e_tolga' },

    ep_viral: { set: 'kafe', on: ['lara', 'fikriye'], lines: [
      [N, 'Lara kamerayı sana çeviriyor. Yorumlar bir saniyede bin oluyor.'],
      [N, 'Takipçilere hiç yalan söylememiştin: “Sultan dinleniyor. Bekleyin.” Beklediler.', 'k2_foto_durust'],
      [N, 'Takipçilere eski bir fotoğraf göstermiştin. Manolya yorumu hâlâ en üstte, ama bugün herkes affetti.', 'k2_foto_eski'],
      [N, 'Gulf Pets’in ilanını Lara’yla bütün Türkiye’ye göstermiştin.', 'k6_gulf_ifsa'],
      [N, 'Lara’ya teşekkür etmiştin. Yedi yıllık rekabet o gün bitmişti.', 'lara_baris'],
      [N, 'Kafesleri fotoğraflatmıştın. O fotoğraflar bu sabah bütün haberlerde.', 'k9_kafes_foto']],
      next: 'e_viral' },

    ep_sokak: { set: 'iskele', on: ['nihat', 'necmi'], lines: [
      [N, 'Begüm Hanım limana, kırmızı tekneye, iki kâseye bakıyor.'],
      [N, 'Nihat Bey’in itirafını ona bırakmıştın. Bu gece kendi ağzıyla söyledi.', 'k8_nihat_affet'],
      [N, 'Nihat Bey’i aynı gece Begüm Hanım’ın karşısına götürmüştün. O gece ilk kez çayı Begüm Hanım demledi.', 'k8_nihat_begum'],
      [N, 'Nihat Bey’in zarfını açmamıştın.', 'k7_zarf_ver'],
      [N, 'İlk akşam hamsiyi aranızda tutmuştun.', 'protokol_sir'],
      [N, 'Necmi’ye söz vermiştin. Necmi bu sabah kasketini çıkarıp limanın ortasında duruyor.', 'k5_necmi_anlas'],
      [N, 'Şafağa kadar Nihat Bey’in yanında beklemiştin.', 'k10_bekle']],
      next: 'e_sokak' },

    ep_fidye: { set: 'yali', on: ['begum'], lines: [
      [N, 'Begüm Hanım Sultan’ı kucağına alıyor ama gözü hep denizde.'],
      [N, 'Çantaya gerçek iki milyonu sen koymuştun.', 'k8_para_gercek'],
      [N, 'Can’ın teknesine atlamamıştın; iskelenin ucundan bağırmıştın.', 'k9_tekne_bagir'],
      [N, 'Can’ı iki milyonla karanlığa bırakmıştın.', 'k10_can_birak'],
      [N, 'Fidyeyi hazırlatan da sendin.', 'k6_para_hazir'],
      [N, 'Fırtına gecesi Can’a dolabı da sen söylemiştin.', 'k1_can_anlat']],
      next: 'e_fidye' },

    ep_kayip: { set: 'iskele', on: ['nihat'], lines: [
      [N, 'Dolmuş virajı dönerken kırmızı tekne camdan kayboluyor.'],
      [N, 'Şafak sökmeden kıyıdan ayrılmıştın.', 'k10_pes'],
      [N, 'Kar’ı Sultan’ın yerine yalıya götürmüştün. Kar bugün de yalıda, Sultan’ın yatağında uyuyor.', 'k4_kar_yali'],
      [N, 'Nihat Bey’in itirafını Tolga’ya teslim etmiştin. Nihat Bey kâseleri bir yıl tek başına taşıyacak.', 'k8_nihat_tolga'],
      [N, 'Can’ın teknesine atlamıştın. Sultan o çantadan senin yüzünden fırladı, senin yüzünden kurtuldu.', 'k9_tekne_atla'],
      [N, 'İskelenin ucundan bağırmıştın. Sultan senin sesini duyup suya atladı.', 'k9_tekne_bagir']],
      next: 'e_kayip' },

    ...sonlar
  }
};
