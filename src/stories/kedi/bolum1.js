import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 1: "Açık Pencere"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/KEDI_KANON.md
// Sarıyer yokuşu, yalı, Nihat Bey'in kırk maddesi, gece iskelede Can, fırtına, sabah açık pencere ve fidye notu.
// Mekânlar: sokak, yali (gündüz, gece, yagmur, safak), iskele/gece, sariyer_sahil.
// Ölçerler: begum, fikriye, takip, nihat (güven); ali, tolga (kalp).
// Büyük kararlar: k1_can_anlat / k1_can_sakla (a3f), k1_sabah_begum / k1_sabah_sahil / k1_sabah_nihat (a5).
// Sonraki bölümlerin okuduğu küçük bayraklar: kural_harfiyen / kural_esnek, foto_resmi / foto_komik, protokol_sir, can_supheli.

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'k1_liste', ad: 'Kırk maddelik liste', alt: 'Bir hafta sonu, bir yalı, bir ünlü kedi. Listeyi öğren, gözünü dört aç.',
      adimlar: [{ id: 'program', ad: 'Sultan Bey’in gününü sırayla öğren' }, { id: 'iskele', ad: 'Gece iskeleyi kolaçan et' }, { id: 'sir', ad: 'Sultan’ın sırlarını yabancıya verme' }], gerek: 2,
      odul: { guven: { begum: +1 }, not: 'Begüm Hanım sana daha çok güveniyor · ipucu: yalıda kimse bot kullanmaz, ama iskelede taze benzin kokusu var.' } }],
  nodes: {
    g1soguk: { set: 'yali', mood: 'safak', soguk: true, lines: [
      [N, 'Sabah yedi. Kadife kedi yatağının üstünde tek bir beyaz tüy duruyor, yatak boş.'],
      [N, 'Boğaz’a bakan pencere ardına kadar açık; perde rüzgârla içeri doluyor, aşağıda deniz hiçbir şey olmamış gibi sakin.'],
      [N, 'Kapının altından armalı bir kâğıt uzanıyor: “İki milyon. Yetmiş iki saat. Polis yok.”'],
      [N, 'Bu odaya gelmeden önce kırk maddelik bir listeyi okuman ve bir yabancıya fazla şey anlatman gerekecek.']],
      next: 'a0' },

    a0: { set: 'sokak', bolum: 'Bölüm 1 · Açık Pencere', on: [], lines: [
      [N, 'Cuma öğleden sonra, Sarıyer’in dik yokuşunu bisikletle çıkıyorsun. Telefonundaki Pati Bakıcı uygulamasında puanın 4,9.'],
      [N, 'Yeni işin ilanı kısa: hafta sonu bakıcılığı, ücret normalin on katı, müşteri “B.H.”, gizlilik sözleşmesi şart.'],
      [N, 'Yokuşun sonundaki yeşil demir kapının önünde bir kurye, motorunun sepetine tıkıştırdığı kolilerle boğuşuyor.'],
      [N, 'Her kolinin üstünde aynı etiket var: “Sultan Mahmut Bey’e. Soğuk zincir. Kırılacak.”'],
      [N, 'Kurye seni görünce rahatlıyor, kolilerden birini kucağına bırakıyor. “Bakıcısın, değil mi? Belli oluyor.”']],
      ipucu: 'Kapıdakiler, içeridekilerin bilmediğini bilir.',
      choices: [
        { t: '“Ver, ben taşırım. Kaç koli daha var?”', to: 'a0b', set: 'kurye_yardim', guven: { nihat: +1 } },
        { t: '“Önceki bakıcı ne kadar dayandı?”', to: 'a0b', set: 'kurye_sor', guven: { takip: +1 } }] },

    a0b: { set: 'sokak', on: [], lines: [
      [N, 'Kolileri tek tek kapının önüne diziyorsun. Kurye terini silip motoruna biniyor.', 'kurye_yardim'],
      [N, 'Kurye gülüyor. “İki gün” diyor. “Kedi ayakkabısını tırmalamış. Kendi ayakkabısını değil, bakıcının.”', 'kurye_sor'],
      [N, 'Giderken omzunun üstünden ekliyor: “Ayda kırk kilo Japon ton balığı getiriyorum buraya. Bir de geceleri yeğen bot kiralıyor, parasını hep sonra veriyor.”'],
      [N, 'Zile basıyorsun. Kapı kendiliğinden açılıyor ve bir hoparlörden kibar bir ses geliyor: “Ayakkabılarınızı çıkarınız. Sultan Bey toz sevmez.”']],
      next: 'a0c' },

    a0c: { set: 'sokak', on: [], lines: [
      [N, 'Ayakkabılarını çıkarırken yan yalının bahçe duvarından bir baş uzanıyor. Hasır şapkalı, elinde budama makası olan yaşlı bir bahçıvan.'],
      [N, '“Yeni bakıcı” diyor, sorar gibi değil. “Hayırlı olsun. Bu bahçede on yıldır çalışırım; o kediyi bir kere bile çimde görmedim.”'],
      [N, 'Duvarın üstünden bir dal manolya uzatıyor. “Hanımefendinin pencereleri kuzeye bakar” diyor. “Fırtına gelince en çok o pencere çarpar. Mandalı sıkı kapatın.”']],
      ipucu: 'Bir komşunun öğüdü küçük görünür. Fırtınalı bir gecede küçük şeyler büyür.',
      choices: [
        { t: 'Manolyayı al. “Mandalı unutmam, teşekkürler.”', to: 'a1', set: 'a0_bahcivan_dinle' },
        { t: '“Kediler çimi sevmez mi ki?” diye takıl.', to: 'a1', set: 'a0_bahcivan_takil' },
        { t: 'Gülümse, başını salla ve içeri gir.', to: 'a1', set: 'a0_bahcivan_gec' }] },

    a1: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Mermer girişin duvarında insan boyunda bir yağlıboya portre asılı: beyaz, uzun tüylü bir kedi, bir gözü mavi, bir gözü kehribar, başında bir taç.'],
      [N, 'Portrenin altında siyah takımlı, beyaz eldivenli, yetmişlerinde bir adam dimdik duruyor. Elindeki gümüş tepside katlanmış bir kâğıt var.'],
      ['nihat', 'Hoş geldiniz. Ben Nihat, bu evin uşağıyım. Begüm Hanım Paris’te, hafta sonu Sultan Bey size emanet.'],
      ['nihat', 'Bu da liste. Kırk madde. Begüm Hanım her bakıcıdan okumasını ister, okuyan da çıkmadı şimdiye kadar.'],
      [N, 'Kâğıdı açıyorsun. “Madde 1: Sultan Bey sabah yedide uyanır, uyandırılmaz. Madde 7: Sultan Bey’e pisi denmez. Madde 40: Sultan Bey yalıdan çıkmaz, hiçbir koşulda.”'],
      [N, 'Merdivenden ağır ağır bir şey iniyor. Sultan Mahmut sana bakıyor, seni baştan aşağı süzüyor, sonra başını çevirip yanından geçiyor.']],
      ipucu: 'Bu evde kuralları kimin yazdığını henüz bilmiyorsun.',
      choices: [
        { t: 'Listeyi katlayıp cebine koy. “Harfiyen uygularım.”', to: 'g1sira', set: 'kural_harfiyen', guven: { begum: +1, nihat: +1 } },
        { t: 'Sultan’ın önüne çömel. “Biz kırk madde olmadan da anlaşırız.”', to: 'g1sira', set: 'kural_esnek', guven: { takip: +1 } }] },

    g1sira: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Nihat Bey hafifçe başını eğiyor. “Begüm Hanım sizi sevecek” diyor.', 'kural_harfiyen'],
      [N, 'Sultan kuyruğunu yüzüne sürterek geçiyor. Nihat Bey gülmemek için öksürüyor.', 'kural_esnek'],
      ['nihat', 'Kırk maddenin beşi her gün tekrarlanır. Sabah uyanır, uyandırılmaz. Kahvaltıda oda sıcaklığında somon yer.'],
      ['nihat', 'On birde yüz kere fırçalanır. Dörtte günün fotoğrafı çekilir. Akşam yedide yalnız yer, kimse izlemez.']],
      ipucu: 'Nihat Bey maddeleri numarayla değil, saatle sıraladı.',
      oyun: { tur: 'sira', soru: 'Sultan Bey’in gününü saat sırasıyla diz.', hata: 3, kartlar: [
        'Uyanır, uyandırılmaz', 'Oda sıcaklığında somon', 'On birde yüz kere fırça', 'Dörtte günün fotoğrafı', 'Yedide yalnız akşam yemeği'],
        sonucMetni: { dogru: 'Nihat Bey memnun. “Bakıcı listeyi ezberler. Bunu da ben eklerim.”', yanlis: 'Nihat Bey listeyi bir kez daha uzatıyor, hiçbir şey söylemeden.' } },
      choices: [
        { t: 'Sultan Bey’in gününü sırayla öğrendin.', to: 'a1b', sonuc: 'dogru', set: 'g1_program', guven: { nihat: +1 }, adim: 'k1_liste.program' },
        { t: 'Programı biraz karıştırdın.', to: 'a1b' }] },

    a1b: { set: 'yali', on: ['nihat', 'begum'], lines: [
      [N, 'Masadaki tablet çalıyor. Ekranda Paris’te bir otel odası ve sarı saçlarını sıkı bir topuz yapmış, kocaman gözlüklü bir kadın beliriyor.'],
      ['begum', 'Bakıcı sen misin? Sultan’ı göster bana. Yok, öyle değil, sol profilinden! Sol profili daha iyi.'],
      [N, 'Tableti Sultan’a çeviriyorsun. Sultan ekrana bir süre bakıyor, sonra patisiyle vuruyor ve arama kapanıyor.'],
      [N, 'Tablet hemen yeniden çalıyor. Begüm Hanım gururla gülümsüyor.'],
      ['begum', 'Gördün mü? Beni özlemiş. Saat dörtte fotoğrafını bekliyorum, ışık doğal olsun.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Merak etmeyin.', y: 1, cevap: 'Etmiyorum, şekerim. Nihat orada.' }, { t: '(başını salla)', y: 0 }, { t: 'Kapattı ama.', y: -1, cevap: 'Kapatmadı, sevgisini gösterdi.' }] }],
      next: 'a1c' },

    a1c: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Nihat Bey sana yalıyı gezdiriyor. Üç kat, kırk oda; mutfak tek başına senin Kadıköy’deki dairenden büyük.'],
      [N, 'İkinci kattaki bir kapının üstünde pirinç bir levha var: “Sultan Mahmut.” İçeride kadife bir yatak, cevizden bir tırmanma kulesi ve Boğaz’a bakan bir pencere.'],
      [N, 'Duvardaki camlı kutunun düğmesine basınca kutu aşağı iniyor. Mutfaktan bu odaya çıkan, kedi boyunda bir asansör.'],
      ['nihat', 'Begüm Hanım İtalya’dan getirtti. Sultan Bey bugüne kadar bir kez bile binmedi, merdivenden iniyor.'],
      ['nihat', 'Bir şey daha. Madde dokuz: Sultan Bey’e sırt dönülmez. Odadan çıkarken geri geri çıkılır.'],
      [N, 'Nihat Bey gösteriyor; halıya, sehpaya, kapı eşiğine hiç bakmadan geri geri yürüyüp koridora çıkıyor.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Ciddi misiniz?', y: 0, ifade: 'saskin', cevap: 'Kırk yıldır hiç bu kadar ciddi olmadım.' }, { t: '(geri geri yürü)', y: 1, cevap: 'Fena değil. Sehpaya dikkat.' }, { t: 'Bu biraz fazla.', y: -1, cevap: 'Fazlası bu evde normaldir.' }] }],
      next: 'a1d' },

    a1d: { set: 'yali', on: ['nihat'], lines: [
      [N, 'Saat dört. Salonun büyük penceresinin önündeki koltuğa Sultan’ı oturtup telefonunu kaldırıyorsun.'],
      [N, 'Sultan her seferinde başını öbür tarafa çeviriyor; on dakikada kırk iki ense fotoğrafın oluyor.'],
      [N, 'Nihat Bey sessizce yanına geliyor, gümüş tepsiyi pencereye doğru eğiyor. Güneş tepsiden yansıyıp Sultan’ın yüzüne vuruyor.'],
      ['nihat', 'Begüm Hanım’ın fotoğrafçısı da böyle yapardı. Biraz daha sağdan alın.'],
      [N, 'Sultan ışığa dönüp bir saniye objektife bakıyor, sonra dilinin pembe ucunu çıkarıyor. İkisini de yakalıyorsun.']],
      ipucu: 'Begüm Hanım bir Sultan bekliyor, takipçiler başka bir şey.',
      choices: [
        { t: 'Kusursuz olanı paylaş: ışıklı, dimdik, soylu.', to: 'a1e', set: 'foto_resmi', guven: { begum: +1 } },
        { t: 'Dili dışarıda olanı paylaş: “Cuma yorgunluğu.”', to: 'a1e', set: 'foto_komik', guven: { takip: +1 } }] },

    a1e: { set: 'yali', on: ['nihat', 'begum'], lines: [
      [N, 'Beş dakikada yirmi bin beğeni geliyor. Begüm Hanım arayıp “Bu ışığı kim yaptı?” diye soruyor; Nihat Bey tepsiyi arkasına saklıyor.', 'foto_resmi'],
      [N, 'Beş dakikada yüz bin beğeni geliyor, bir haber sitesi bile yazıyor. Begüm Hanım önce “Sultan dil çıkarmaz!” diye bağırıyor, sonra sayıyı görüp susuyor.', 'foto_komik'],
      ['begum', 'Bir kere olur. Bir kere.', 'foto_komik'],
      [N, 'Sultan koltuktan inip merdivene yürüyor. Nihat Bey tepsiyi mendiliyle silerken duvarda bir ışık titriyor.']],
      next: 'a2' },

    a2: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Akşam yedi. Liste, Sultan’ın yemeğinin izlenmemesini söylüyor; sen de mutfak kapısının aralığından izliyorsun.'],
      [N, 'Sultan mamasını koklayıp kâseyi bir patiyle tezgâhtan aşağı itiyor. Nihat Bey hiç şaşırmadan yere düşen kâseyi alıp yenisini koyuyor.'],
      ['nihat', 'Her akşam böyledir. Önce bir kâse yere gider, sonra yer. Begüm Hanım bilmez.'],
      [N, 'Nihat Bey kilitli bir dolaptan etiketsiz bir kavanoz çıkarıyor. İçinde kurutulmuş hamsi var.'],
      [N, 'Hamsiyi tezgâha koyar koymaz Sultan yanında bitiyor ve Japon mamasına hiç göstermediği bir iştahla yiyor.'],
      ['nihat', 'Yedi yıl önce Rumelifeneri’nde, bir balıkçı teknesinin altında buldum onu. Islaktı, açtı. O zamanlar adı yoktu, ben Balıkçı derdim.'],
      ['nihat', 'Bu hamsiyi Begüm Hanım’a söylerseniz “sokak yemeği” der. Söyleyecek misiniz?']],
      ipucu: 'Bir uşağın sırrını tutmak, bir hanımefendiden bir şey saklamak demek.',
      choices: [
        { t: '“Bu aramızda kalsın Nihat Bey.”', to: 'a2c', set: 'protokol_sir', guven: { nihat: +1 } },
        { t: '“Begüm Hanım bilmeli bence. Kedisi ne yiyor sonuçta.”', to: 'a2c', set: 'protokol_soyle', guven: { begum: +1, nihat: -1 } }] },

    a2c: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Nihat Bey kavanozu yerine koyup dolabı kilitliyor, anahtarı yeleğinin cebine atıyor. “Teşekkür ederim” diyor, o kadar.', 'protokol_sir'],
      [N, 'Nihat Bey bir süre sana bakıyor. “Siz bilirsiniz” diyor, kavanozu kaldırıp dolabı kilitliyor.', 'protokol_soyle'],
      [N, 'Sultan somonun son lokmasını kâsede bırakıp kâseyi yarım santim itiyor. Nihat Bey cebinden kalemini çıkarıyor.'],
      ['nihat', 'Kırkıncı madde: son lokma bırakılır. Kimin için bıraktığını hâlâ bilmiyorum.'],
      [N, 'Rüzgâr dönüyor. Radyoda gece yarısından sonra Karadeniz’den fırtına geleceğini söylüyorlar.'],
      [N, 'Bahçıvanın sözü aklına geliyor. Yukarı çıkıp kuzeye bakan pencerenin mandalını iki kez kontrol ediyorsun; manolya dalı komodinde, bir bardak suyun içinde.', 'a0_bahcivan_dinle'],
      [N, 'Yan bahçeden budama makasının sesi geliyor; bahçıvan bu saatte bile çalışıyor. “Kediler çimi sever” diye seslenmişti arkandan. “Bu kedi hariç.”', 'a0_bahcivan_takil'],
      [N, 'Kuzeye bakan pencere rüzgârda bir kez çarpıyor. Bir şey hatırlar gibi oluyorsun, sonra unutuyorsun.', 'a0_bahcivan_gec']],
      next: 'a2d' },

    a2d: { set: 'yali', mood: 'gece', on: ['nihat'], lines: [
      [N, 'Nihat Bey kâseleri yıkarken arkası sana dönük konuşuyor. Bu evde kırk yıldır çalıştığını, Begüm Hanım’ı genç bir gelinken tanıdığını anlatıyor.'],
      ['nihat', 'Kırk maddenin otuz dokuzunu aslında Sultan Bey yazdı. Kâseyi ittiyse bir madde, pencereye üç kez baktıysa bir madde. Ben yalnızca kâğıda geçirdim.'],
      [N, '“Hiç tatile çıktınız mı?” diye soruyorsun.'],
      ['nihat', 'Bir kere, üç gün. Döndüğümde Sultan Bey bana bir hafta küstü. Ben de ona küstüm. Sonra barıştık, bir daha da gitmedim.'],
      [N, 'Sultan mutfak kapısında belirip bir süre Nihat Bey’e bakıyor. Nihat Bey de ona bakıyor, sonra havluyu katlayıp tezgâha bırakıyor.'],
      ['nihat', 'Siz yatın. Kepenkleri ben kapatırım, fırtına geliyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Çok tatlı.', y: 1, ifade: 'gulumse', cevap: 'Tatlı değil efendim. Usul.' }, { t: '(gül)', y: 0, ifade: 'kahkaha' }, { t: 'Bir kediye küsülür mü?', y: -1, cevap: 'Bu kediye küsülür.' }] }],
      next: 'a3' },

    a3: { set: 'iskele', mood: 'gece', on: ['can'], lines: [
      [N, 'Gece on bir. Yalının iskelesine hava almaya iniyorsun; karşıda Anadolu Kavağı’nın ışıkları titriyor.'],
      [N, 'Küçük, beyaz, hızlı bir bot iskeleye yanaşıyor. İçinden keten gömlekli, sarı saçlı, kolunda iri altın saatiyle otuzlarında bir adam atlıyor.'],
      ['can', 'Ooo, yeni bakıcı! Ben Can, Begüm teyzemin yeğeni. Tek varisi. Şaka şaka, varis o kedi.'],
      [N, 'Bir sigara yakıp sana da uzatıyor. Listede yalıda sigara içilmez yazıyor; Can’ın umurunda değil.'],
      ['can', 'Eşyalarımı almaya geldim, yarın İzmir’e gidiyorum. Teyzeme söyleme, sürpriz yapacağım.'],
      [N, 'Telefonuna gelen bir mesajı okurken yüzü bir an değişiyor, sonra yine gülümsüyor.']],
      ipucu: 'Bir botun bu saatte nereden geldiğini sormak da bir cevaptır.',
      choices: [
        { t: '“Söylemem. İyi yolculuklar.”', to: 'a3b', set: 'can_selam' },
        { t: '“Bu havada bot kullanmak tehlikeli değil mi?”', to: 'a3b', set: 'can_supheli', guven: { takip: +1 } }] },

    a3b: { set: 'iskele', mood: 'gece', on: ['can'], lines: [
      [N, 'Can omzuna vurup “Sen iyi birisin” diyor ve arka kapıdan içeri giriyor; anahtarı var.', 'can_selam'],
      [N, 'Can’ın gülüşü yerinde ama gözleri gülmüyor. “Tehlike benim göbek adım” diyor ve arka kapıdan içeri giriyor; anahtarı var.', 'can_supheli'],
      [N, 'Botun arkasındaki brandanın ucunu rüzgâr kaldırıyor. Altında plastik, delikli bir kutunun köşesi görünüyor, sonra branda yine iniyor.'],
      [N, 'Uzakta, Karadeniz tarafında ilk şimşek çakıyor.']],
      next: 'a2e' },

    a2e: { set: 'yali', mood: 'gece', on: ['begum'], lines: [
      [N, 'Odana çıkarken tablet yeniden çalıyor. Begüm Hanım Paris’te bir prova odasında; üstünde bir kolu mavi, bir kolu kehribar sarısı, tüylü beyaz bir elbise var.'],
      ['begum', 'Sultan koleksiyonu, şekerim! Yarın defilede bütün Paris Sultan’ı giyecek. O nerede, mutlu mu?'],
      [N, 'Tableti uyuyan Sultan’a çeviriyorsun. Begüm Hanım ekrana uzun uzun bakıyor, sesi alçalıyor.'],
      ['begum', 'Bir şey soracağım. Can aradı mı? Yeğenim. Para lazım olunca arar, gelince de haber vermez.'],
      [N, 'Can’ın iskelede “Teyzeme söyleme” dediği aklına geliyor.']],
      ipucu: 'Bir sürprizi bozmak bazen bir felaketi önler, bazen bir aileyi bozar.',
      choices: [
        { t: '“Az önce geldi Begüm Hanım. Botla, iskeleden.”', to: 'a2f', set: 'can_begum_soyle', guven: { begum: +1 } },
        { t: '“Aramadı.” Can’ın sürprizini bozma.', to: 'a2f', set: 'can_begum_sakla' }] },

    a2f: { set: 'yali', mood: 'gece', on: ['begum'], lines: [
      [N, 'Begüm Hanım gözlüğünü çıkarıp gözlerini ovuşturuyor. “Botla mı?” diyor. “Benim botum yok ki.”', 'can_begum_soyle'],
      ['begum', 'Ona söyle, beni arasın. Para istemesin ama arasın.', 'can_begum_soyle'],
      [N, 'Begüm Hanım rahatlıyor. “Aramadıysa iyidir” diyor. “Demek bir şeye ihtiyacı yok.”', 'can_begum_sakla'],
      [N, 'Arama kapanıyor. Ekranda son kalan görüntü, tüylü elbisesiyle otel aynasının önünde yapayalnız duran bir kadın.']],
      next: 'g1ara' },

    g1ara: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Fırtına gelmeden iskeleyi bir dolaşmak istiyorsun. Kayıkçı kulübesinin lambası yanıyor, gerisi karanlık.']],
      ipucu: 'Bot kullanmayan bir evin iskelesinde, bot kullanan birinin izleri olur.',
      oyun: { tur: 'ara', soru: 'Fırtınadan önce iskeleyi kolaçan et.', gerek: 2, hak: 3, noktalar: [
        { yer: 'gise', ad: 'Kıyıdaki kulübe', t: 'Kıyıdaki binanın kapısında yeni doldurulmuş bir benzin bidonu duruyor, kapağı hâlâ ıslak. Nihat Bey yalıda kimsenin bot kullanmadığını söylemişti.' },
        { yer: 'kova', ad: 'Yüzer iskele', t: 'Yüzer iskelenin ucunda katlanmış, sarı, çok büyük bir yağmurluk var. Kimin olduğunu yarın sormayı aklına yazıyorsun.' },
        { yer: 'tabure', ad: 'Zincir', t: 'Zincirin bağlı olduğu babanın dibinde açılmış bir Japon mama kutusu var. Mutfaktaki kilitli dolaptan alınmış.' },
        { yer: 'fener', ad: 'Yelken direği', bos: true, t: 'Direğin tepesinde bir martı uyuyor, bir gözü yine de açık.' },
        { yer: 'paspas', ad: 'Deniz', bos: true, t: 'Deniz kabarmaya başlamış. Bir dalga iskeleye vurup ayakkabını ıslatıyor; neyse ki kimse görmedi.' }] },
      choices: [
        { t: 'Gece iskeleyi kolaçan ettin.', to: 'a3f', sonuc: 'tamam', set: 'g1_iskele', adim: 'k1_liste.iskele' },
        { t: 'İskeleye yarım baktın.', to: 'a3f' }] },

    a3f: { set: 'yali', mood: 'gece', on: ['can'], lines: [
      [N, 'Gece yarısına çeyrek var. Mutfağa su içmeye indiğinde buzdolabının ışığında Can’ı buluyorsun; Sultan’ın ton balığını krakerle yiyor.'],
      ['can', 'Şehrin en iyi ton balığı bu. Yeğen hakkı.'],
      [N, 'Kolundaki saat ışıkta parlıyor; kayışı ıslak, sanki az önce denize değmiş.'],
      [N, 'Bakıcılığın kaça olduğunu soruyor, söyleyince ıslık çalıyor.'],
      ['can', 'Bana ayda o kadar vermiyor teyzem. Kedinin aylığı benden fazla, düşünebiliyor musun?'],
      ['can', 'Bu kedi gece nerede yatıyor ya? Fırtınada ne yapıyor? Teyzem hep anlatır, ben hiç dinlemem.'],
      [N, 'Can bir kraker daha batırıp saatine bakıyor ve cevabını bekliyor.']],
      ipucu: 'Bir yabancıya kedinin nerede saklandığını söylemek, kapıyı aralık bırakmak gibidir.',
      choices: [
        { t: '“Fırtınada yatak odasındaki dolaba giriyor. Kapıyı aralık bırakıyoruz.”', to: 'a3g', set: 'k1_can_anlat', guven: { begum: -1 },
          buyuk: 'Can, Sultan’ın fırtınada nerede saklandığını artık biliyor.' },
        { t: '“Gizlilik sözleşmesi imzaladım. Kusura bakma.”', to: 'a3g', set: 'k1_can_sakla', guven: { begum: +1, takip: +1 }, adim: 'k1_liste.sir',
          buyuk: 'Can’a Sultan’ın yerini söylemedin.' }] },

    a3g: { set: 'yali', mood: 'gece', on: ['can'], lines: [
      [N, 'Can dikkatle dinliyor, fazla dikkatle. “Dolap” diyor. “Ne tatlı.”', 'k1_can_anlat'],
      [N, 'Can bir an sana bakıp gülüyor. “Teyzemin kırk maddesi” diyor. “Ben on dokuz yaşında altmışını yemiştim, kaçtım.”', 'k1_can_sakla'],
      ['can', 'İyi geceler bakıcı. Kediye selam söyle, o beni sevmez zaten.'],
      [N, 'Merdivenin başında Sultan bekliyor. Can geçerken sırtını kabartıp tıslıyor; Can geri çekilmiyor, Sultan çekiliyor.']],
      next: 'a3c' },

    a3c: { set: 'yali', mood: 'yagmur', on: ['nihat'], lines: [
      [N, 'Fırtına bastırıyor. Nihat Bey’le kırk odanın kepenklerini tek tek kapatıyorsunuz.'],
      [N, 'Sultan’ın odasının penceresi sıkışıyor, menteşesi paslı. Nihat Bey aralığa bir havlu sıkıştırıyor. “Sabaha dayanır” diyor.'],
      [N, 'Can’ın kapısının önünden geçerken içeriden alçak bir ses geliyor. Telefonla konuşuyor: “Fırtına iyi... Kimse dışarı bakmaz...”'],
      [N, 'Kütüphanenin önünden geçerken yazıcının yeşil ışığını görüyorsun. Yanında Begüm Hanım’ın armalı, krem rengi kâğıtları duruyor.'],
      [N, 'Yazıcı sıcak; biri az önce bir şey basmış. Koridordan terlik sesi yaklaşıyor.']],
      ipucu: 'Gece yarısı bir yazıcıyı kimin kullandığını öğrenmek için ya beklemen ya kaçman gerek.',
      choices: [
        { t: 'Kütüphanede kal, gelen kim görmek için bekle.', to: 'a3d', set: 'yazici_bekle', guven: { takip: +1 } },
        { t: 'Can’ın kapısına dön, telefonun devamını dinle.', to: 'a3d', set: 'can_dinle', guven: { takip: +1 } },
        { t: 'Sessizce odana dön. Bu gece yeterince şey gördün.', to: 'a3d', set: 'yazici_kac' }] },

    a3d: { set: 'yali', mood: 'yagmur', on: ['nihat'], lines: [
      [N, 'Kapıda elinde mumla Nihat Bey beliriyor. Seni görünce duruyor. “Elektrik gidip geliyor” diyor. “Yazıcı bekleme modunda kalmış, kapatayım.”', 'yazici_bekle'],
      [N, 'Fişi çekip mumu yükseğe kaldırıyor. Yüzünde, bir şey sorman için hiçbir boşluk bırakmayan bir nezaket var.', 'yazici_bekle'],
      [N, 'Odana dönerken arkandan terlik sesi kütüphaneye giriyor ve yazıcının ışığı sönüyor.', 'yazici_kac'],
      [N, 'Kapıya kulağını dayıyorsun. “Üç gün, abi, üç gün” diyor Can. “Teyzem öder. Ödemezse başka alıcı var.” Sonra telefonu kapatıp ışığı söndürüyor.', 'can_dinle'],
      [N, 'Merdivenden inerken yazıcının ışığının söndüğünü görüyorsun. Kütüphaneden kimin çıktığını göremiyorsun.', 'can_dinle'],
      [N, 'Gece birde Sultan dolaptan çıkıp yatağına geliyor. Her gök gürültüsünde kulakları geriye yatıyor, titriyor.']],
      ipucu: 'Korkan bir kediye dokunmak da, dokunmamak da bir şey öğretir.',
      choices: [
        { t: 'Elini yavaşça uzat, kulağının arkasını kaşı.', to: 'a3e', set: 'kulak_biliyor', guven: { takip: +1 } },
        { t: 'Dokunma. Yanında kıpırdamadan yat.', to: 'a3e', set: 'kulak_dokunma', guven: { nihat: +1 } }] },

    a3e: { set: 'yali', mood: 'yagmur', on: [], lines: [
      [N, 'Sol kulağına dokununca Sultan başını çekiyor. Sağ kulağının arkasına, iki parmakla dokununca gözlerini kapatıp mırlamaya başlıyor. Bunu aklına yazıyorsun.', 'kulak_biliyor'],
      [N, 'Sultan bir süre sana bakıyor, sonra ayaklarının dibine kıvrılıyor. Titremesi yavaş yavaş geçiyor.', 'kulak_dokunma'],
      [N, 'Biraz sonra kalkıp dolabına dönüyor. Kapıyı listenin söylediği gibi aralık bırakıyorsun.'],
      [N, 'Gece ikide iskeleden bir motor sesi geliyor. Pencereye koştuğunda yağmurun içinde yalnızca uzaklaşan bir ışık görüyorsun.']],
      next: 'a5' },

    a5: { set: 'yali', mood: 'safak', on: ['nihat'], lines: [
      [N, 'Sabah yedi. Yatak odasına sessizce giriyorsun; dolabın kapısı açık, içi boş.'],
      [N, 'Boğaz’a bakan pencere ardına kadar açılmış, havlu yere düşmüş. Pervazda uzun, beyaz bir tüy duruyor.'],
      [N, 'Bütün yalıyı koşarak dolaşıyorsun: salon, mutfak, kütüphane, bodrum. Sultan hiçbir yerde yok.'],
      [N, 'Giriş kapısında Nihat Bey bekliyor. Gümüş tepsisinde üstünde hiçbir şey yazmayan beyaz bir zarf var.'],
      ['nihat', 'Kapının altındaydı, sabah altıda. Açmadım, bana yazılmamış.'],
      [N, 'Zarfın içinde bilgisayarda yazılmış tek satır var: “SULTAN BİZDE. İKİ MİLYON. YETMİŞ İKİ SAAT. POLİS YOK.”'],
      [N, 'Can’ın odasının kapısı açık, yatağı bozuk, bavulu yok.']],
      ipucu: 'İlk saatte kime koştuğun, kimin sana koşacağını belirler.',
      choices: [
        { t: 'Begüm Hanım’ı hemen ara. Paris’te sabahın altısı olsa da.', to: 'a5b', set: 'k1_sabah_begum', guven: { begum: +1 },
          buyuk: 'Begüm Hanım haberi ilk saatte senden aldı.' },
        { t: 'Önce sahile koş. Belki pencereden atladı, belki yakındadır.', to: 'a5b', set: 'k1_sabah_sahil', guven: { takip: +1 },
          buyuk: 'Begüm Hanım’ı aramadan önce sahile koştun.' },
        { t: 'Nihat Bey’in gözüne bak. “Gece ne duydunuz?”', to: 'a5b', set: 'k1_sabah_nihat', guven: { nihat: -1 },
          buyuk: 'İlk soruyu Nihat Bey’e sordun.' }] },

    a5x: { set: 'yali', mood: 'safak', on: ['nihat'], lines: [
      [N, 'Yalıya döndüğünde Nihat Bey bütün kapıları açmış, her odaya bir kâse mama bırakmış. “Belki içeride bir yerdedir” diyor, kendisi de inanmadan.'],
      [N, 'Bir kez daha, bu sefer ağır ağır bakmaya karar veriyorsun. Nereden başlayacaksın?']],
      ipucu: 'Bir evin her köşesi başka bir şey saklar.',
      choices: [
        { t: 'Sultan’ın penceresinin altına, saçağa bak.', to: 'a6', set: 'g1_sacak', guven: { takip: +1 } },
        { t: 'Kütüphaneye git, yazıcıya bir daha bak.', to: 'a6', set: 'g1_yazici' },
        { t: 'Mutfağa in, Nihat Bey’in hamsi dolabına bak.', to: 'a6', set: 'g1_dolap', guven: { nihat: -1 } }] },

    a5b: { set: 'sariyer_sahil', on: ['nihat', 'begum'], lines: [
      [N, 'Begüm Hanım üçüncü çalışta, uyku maskesi alnında açıyor. Söylediğin anda bütün otel koridorunu inleten bir çığlık atıyor.', 'k1_sabah_begum'],
      ['begum', 'Polis yok! Duydun mu, polis yok! İlk uçakla geliyorum. Yok, gelemem, defile var! Nihat nerede?', 'k1_sabah_begum'],
      [N, 'Sahilde balıkçılar ağlarını topluyor. Biri beyaz kediyi Instagram’dan tanıyor ama görmemiş. “Gece fırtınada bir bot vardı ama” diyor. “Kuzeye gitti. Deli işi.”', 'k1_sabah_sahil'],
      [N, 'Nihat Bey bir saniye fazla susuyor. “Fırtına vardı” diyor. “Kepenkler. Ben hiçbir şey duymadım.” Eldivenli eli tepsiyi sıkıyor.', 'k1_sabah_nihat'],
      [N, 'Merdivenin dibinde Sultan’ın kırmızı kadife tasmasının tokasını buluyorsun. Biri tasmayı kuvvetle çekip koparmış.'],
      [N, 'Telefonun titriyor: Sultan’ın hesabından az önce bir paylaşım yapılmış. Simsiyah bir fotoğrafın altında tek kelime var: “Özledim?”'],
      [N, 'Gece mutfakta Can’a söylediğin her şey tek tek aklına geliyor: dolap, aralık kapı, fırtına.', 'k1_can_anlat'],
      [N, 'Hesabın şifresi sende ve sen hiçbir şey paylaşmadın.']],
      next: 'a5x' },

    a6: { set: 'yali', mood: 'safak', son: true, on: ['nihat'],
      tepki: [{ satir: 1, secenekler: [{ t: 'Bulacağız.', y: 1, cevap: 'Söz vermeyin. Bulun.' }, { t: '(omzuna dokun)', y: 0 }, { t: 'Siz neredeydiniz?', y: -1, cevap: 'Mutfakta. Her gece olduğu gibi.' }] }], lines: [
      [N, 'Nihat Bey zarfı eldivenli eliyle senden alıp tepsiye geri koyuyor, bir delil gibi.'],
      ['nihat', 'Yedi yıl. Bir gece bile bu yalıdan çıkmadı. Bir gece bile.'],
      ['nihat', 'Begüm Hanım polis sevmez. On yıl önce bir kolyesi çalındı; polis geldi, gazeteler geldi, kolye hiç gelmedi.'],
      [N, 'Nihat Bey açık pencereye, pervazdaki tüye bakıyor. Eğilip almıyor; gerektiğinden biraz uzun bakıyor.'],
      [N, 'Saçakta gördüğün iki yuvarlak çukur aklından çıkmıyor; tam bir merdivenin ayakları kadar. Kediler merdiven kullanmaz.', 'g1_sacak'],
      [N, 'Kütüphanede yazıcının kâğıt çekmecesini aralık bulmuştun; armalı kâğıtların biri eksik gibiydi, ama emin olamıyorsun.', 'g1_yazici'],
      [N, 'Mutfaktaki dolap kilitliydi, anahtar Nihat Bey’in yeleğinde. Dönünce Nihat Bey’i arkanda sessizce dururken bulmuştun.', 'g1_dolap'],
      [N, 'Kapının tokmağı üç kez, resmî bir sesle vuruluyor.']],
      gelecek: 'Polis yok yazıyor ama kapıda bir polis var: kedi alerjisi olan bir komiser yardımcısı, yalının kendi kâğıdına basılmış bir not ve sahilde kırk kedinin teyzesi.' }
  }
};
