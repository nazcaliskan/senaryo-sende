import { N } from '../_ortak.js';

// Aile Grubundan Çıkılmaz · Bölüm 9: "Kararsız Gece"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/AILEGRUBU_KANON.md
// İki ay sonra, düğünden önceki gün ve gece. Yokuşta hazırlık; iki uçak, iki karar.
// Mekânlar: kuzguncuk (gün, gece), kuzguncuk_oda, iskele (gece).
// KARAKTERLER: anneanne, anne, baba, selin, turgut, sevim, ege, alaz, kemal, arda, defne, onur.
// Okunan önceki bayraklar: k8_aksam_* , ege_yakin, alaz_yakin, h8a_kare, hamile_bilir / hamile_onur, k7_ev_kal / k7_ev_sat, k6_firin_sen / k6_firin_arda / k6_firin_kapat,
//   k4_dayi_soyle, k4_kemal_soyle, oy_kemal, k8_sahit_anneanne, alaz_hayir, duvar_kal, k7_selin_kirgin. Ölçerler: ege, alaz (kal seçenekleri ege>=4 / alaz>=4).
// Büyük kararlar: k9_ege_kal / k9_ege_git (i4), k9_alaz_kal / k9_alaz_git (i5).
// Sonraki bölümlerin okuduğu küçük bayraklar: konusma_duzelt / konusma_oyle, hamile_ifsa, turgut_mikrofon.

export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  gorevler: [
    { id: 'a9_gece', ad: 'Düğünden önceki gece', alt: 'Dört yüz sandalye, yüz on dört metre yokuş ve iki uçak bileti. Sabaha her şey hazır olsun.',
      adimlar: [{ id: 'hazirlik', ad: 'Yokuşta eksikleri bul' }, { id: 'konusma', ad: 'Anneannenin konuşmasına yardım et' }, { id: 'program', ad: 'Selin’in yarınki programını sırala' }], gerek: 2,
      odul: { guven: { selin: +1 }, not: 'Selin sana daha çok güveniyor · ipucu: yarın mikrofon herkesin elinden geçecek.' } }],
  onceki: [
    ['Nikâh defterine anneannen adını kendi yazdı.', 'k8_sahit_anneanne'],
    ['Nikâhta şahit sen ve Ege oldunuz.', 'k8_sahit_sen'],
    ['Nikâh akşamını Ege’yle alt katta geçirdin.', 'k8_aksam_ege'],
    ['Nikâh akşamını Alaz’la sahilde geçirdin.', 'k8_aksam_alaz'],
    ['Nikâh akşamı Selin sana sırrını söyledi.', 'k8_aksam_selin']],
  nodes: {
    g9soguk: { set: 'kuzguncuk', mood: 'gece', soguk: true, lines: [
      [N, 'Kuzguncuk yokuşunda dört yüz katlanır sandalye üst üste duruyor. Üstlerinde naylon örtü, örtünün üstünde çiy.'],
      [N, 'Bir sandalyenin oturağında iki uçak bileti yan yana duruyor. Biri Berlin, biri Kayseri.'],
      [N, 'İkisinin de kalkış saati yarın gece. Aralarında yirmi dakika var.']],
      next: 'i0' },

    i0: { set: 'kuzguncuk', bolum: 'Bölüm 9 · Kararsız Gece', on: ['anne', 'baba', 'anneanne'], lines: [
      [N, 'İki ay geçti. Düğünden önceki gün, öğleden sonra üç. Buzdolabındaki kâğıtta “Bir. Panik yok.” yazıyor; altına Selin eklemiş: “Panik var. Ama güzel.”'],
      [N, 'Yokuşa elli iki masa diziliyor. Karşı evin Hayriye Hanım’ı pencereden bir tencere sarma uzatıyor: “Limon az.”'],
      [N, 'Berber, bakkal, Necla Abla, Nebahat Hanım, Hasan Efendi ve kucağında Paşa; yarım mahalle yokuşta. Fethi Bey Alaz’ın merdivenini tutuyor.'],
      [N, 'Erik ağacı meyve vermiş. Kovadaki yavrular uçmuş; anneannen kovaya bir avuç erik koymuş.'],
      [N, 'Evin önünde koliler var. Anneannen kırk yıllık eşyalarını numaralıyor; düğünden bir hafta sonra taşınacak.', 'k7_ev_sat'],
      [N, 'Turgut Dayı parmaklığı boyuyor. Gömleğinin kolları sıvalı; borcun ilk taksiti geçen hafta ödendi.', 'k7_ev_kal'],
      [N, 'Rıza Usta kırk tepsi ekmek getirmiş. Kalp biçiminde. Sabah dörtte sen de hamurun başındaydın; kolların hâlâ ağrıyor.', 'k6_firin_sen'],
      [N, 'Rıza Usta kırk tepsi kalp biçimli ekmek getirmiş. Defne’nin fikriymiş; Arda tepsileri tek başına taşıyor.', '!k6_firin_sen']],
      next: 'i0d' },

    i0d: { set: 'kuzguncuk', on: ['sevim', 'selin'], lines: [
      [N, 'Sevim Hanım yokuşun ortasında bir karton açıyor. İçinden dört pervaneli, beyaz bir dron çıkıyor.'],
      ['sevim', 'Yayın değil! Hatıra. Yukarıdan bir tane, gelin inerken. Oğlum aldı, iki saattir kılavuzunu okuyorum.'],
      [N, 'Dron bir metre havalanıp erik ağacına doğru sallanıyor. Hayriye Hanım pencereden tencereyi geri çekiyor.'],
      [N, 'Selin yokuşun başında, elinde tablosu, sana bakıyor. “Dron” satırı tabloda yok.']],
      ipucu: 'Bir dron yarın ya en güzel kareyi çekecek ya da gelinin duvağına takılacak.',
      choices: [
        { t: '“Kumandayı Arda’ya verin. O oyunlarda pilot.”', to: 'i0s', set: 'i0_dron_arda' },
        { t: '“Yarın yok Sevim Hanım. Ama bu akşam istediğiniz kadar uçurun.”', to: 'i0s', set: 'i0_dron_yasak' },
        { t: 'Kılavuzu al, beraber okuyalım.', to: 'i0s', set: 'i0_dron_sevim' }] },

    i0s: { set: 'kuzguncuk', on: ['sevim', 'anne'], lines: [
      [N, 'Masada iki tencere sarma yan yana duruyor. Biri Hayriye Hanım’ın, limonu az. Öbürü Sevim Hanım’ın, Antep usulü, biberli.'],
      [N, 'Yarın ilk tabağa hangisinin konacağı sabahtan beri tartışılıyor. Annen üçüncü bir tencereyle geliyor; kendi sarması, zeytinyağlı.'],
      ['anne', 'Tadına bak. Sen söyle. Kimse kırılmasın ama sen söyle.'],
      [N, 'Üç kadın, üç tencere ve bir çatal. Hayriye Hanım pencereden sarkmış bekliyor.']],
      ipucu: 'Sarmanın en iyisi yok. Ama yarın ilk tabağa giren, mahallede kimin sözünün geçtiğini söyleyecek.',
      choices: [
        { t: 'Hayriye Hanım’ınki. “Limon az ama yaprak ince.”', to: 'i0b', set: 'i0_sarma_hayriye' },
        { t: 'Sevim Hanım’ınki. “Biberi tam.”', to: 'i0b', set: 'i0_sarma_sevim' },
        { t: 'Üçünü aynı tabağa koy: “Karışık. Düğün gibi.”', to: 'i0b', set: 'i0_sarma_karisik' }] },

    i0b: { set: 'kuzguncuk', on: ['arda', 'defne'], lines: [
      [N, 'Arda seni bahçe duvarının arkasına çekiyor. Defne yanında; ikisi de terli, ellerinde masa örtüleri.'],
      ['arda', 'Yarın babamlara söyleyeceğiz. İkisine birden. Düğünde, herkes mutluyken.'],
      ['defne', 'Babam biliyor zaten. Ama bilmediğini sanıyor. Senin baban da öyle.'],
      [N, 'Arda gülmeye çalışıyor, beceremiyor. Masa örtüsünün ucunu ellerinde katlayıp açıyor.'],
      [N, 'Kemal Bey ile Arda’yı geçen hafta fırının önünde baş başa gördün. Kemal Bey ona hiçbir şey dememiş; yalnızca bir çuval un taşıtmış.', 'c7_donup'],
      [N, 'Toplantıda Arda’yı gürültünün sahibi diye göstermiştin. Arda o günden beri sana bir şey anlatmıyordu; bugün ilk kez geldi.', 'gurultu_arda'],
      ['arda', 'Yanımda durur musun? Bir şey deme. Sadece dur.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Düğünde mi?', y: 0, cevap: 'Düğünde. Herkes mutluyken.' }, { t: '(gülümse)', y: 1, ifade: 'gulumse' }] }],
      ipucu: 'Kardeşinin bir sırrı yarın açılacak. Yanında mı olacaksın, önünde mi?',
      choices: [
        { t: '“Dururum. Arkanda.”', to: 'i0c', set: 'i0_arda_yaninda', guven: { aile: +1 } },
        { t: '“Bu gece söyle. Yarın Selin’in günü.”', to: 'i0c', set: 'i0_arda_bugece', guven: { selin: +1 } },
        { t: '“Kayalar’la Karacalar’ın düğünü de mi olacak bu?” Gül, geç.', to: 'i0c', set: 'i0_arda_saka' }] },

    i0c: { set: 'kuzguncuk', on: ['arda', 'defne', 'kemal', 'baba'], lines: [
      [N, 'Arda başını sallıyor. Defne onun elini tutuyor ve ikisi masa örtülerini sermeye gidiyor; ilk kez herkesin gözü önünde el ele.', 'i0_arda_yaninda'],
      [N, 'Arda bir süre düşünüyor. Sonra Defne’nin elini tutup bahçe duvarının dibine, çekirdek çitleyen iki babanın önüne yürüyor.', 'i0_arda_bugece'],
      [N, 'Kemal Bey çekirdeği bırakıyor. Baban bıyığını sıvazlıyor. İkisi birbirine bakıyor ve ikisi aynı anda “Biliyorduk” diyor.', 'i0_arda_bugece'],
      [N, 'Arda gülmüyor. “Sen hep böylesin” diyor ve Defne’yle örtüleri sermeye gidiyor. Bir süre arkasından bakıyorsun.', 'i0_arda_saka'],
      [N, 'Selin’in listesinde hâlâ üç eksik var.']],
      next: 'i0e' },

    i0e: { set: 'kuzguncuk', on: ['ege?k8_aksam_ege', 'alaz?k8_aksam_alaz', 'selin?k8_aksam_selin'], lines: [
      [N, 'Yokuşun tepesinde Ege mikrofonu deniyor. Seni görünce mikrofonu sana uzatıyor. “Bir şey söyle?” diyor. “Ses ayarı için. Ne olursa.”', 'k8_aksam_ege'],
      [N, 'Nikâh akşamı alt katta çaldığı şarkı hâlâ aklında. Mikrofonun ucu biraz titriyor; Ege’nin eli titriyor.', 'k8_aksam_ege'],
      [N, 'Alaz ışıldağın açısını deniyor. “Gelinin yerinde dur” diyor. “Bir dakika. Işığın yüze nasıl düştüğünü görmem lazım.”', 'k8_aksam_alaz'],
      [N, 'Sahildeki o akşamdan beri ikiniz de limonlu su içiyorsunuz. Alaz’ın sesi bu sefer daha alçak.', 'k8_aksam_alaz'],
      [N, 'Selin seni kolundan çekiyor. “Yarın yokuşu inerken bir yerde dizlerim tutmazsa ne olur?” diyor. “Bir prova. Elimi tut.”', 'k8_aksam_selin'],
      [N, 'Fırında un çuvallarının arasında söylediği sır aranızda duruyor. Selin elini karnına götürmüyor; ama sana bakıyor.', 'k8_aksam_selin']],
      ipucu: 'Bir prova, bir provadan fazlası olabilir. Ne kadarını yarına saklayacağını sen seçiyorsun.',
      choices: [
        { t: 'Ciddi ol. Gerçek bir şey söyle; provada bile.', to: 'g9ara', set: 'i0_prova_gercek' },
        { t: 'Şakaya vur: “Bir iki, bir iki. Ses var mı?”', to: 'g9ara', set: 'i0_prova_saka' }] },

    g9ara: { set: 'kuzguncuk', lines: [
      [N, 'Selin’in listesi sende. Akşama kadar üç şeyin bulunması lazım ve hiçbiri listede yazdığı yerde değil.']],
      ipucu: 'Düğün hazırlığında her şey ya bir duvarın dibinde ya bir balkonun altında kaybolur.',
      oyun: { tur: 'ara', soru: 'Yokuşta eksikleri bul.', gerek: 3, hak: 5,
        noktalar: [
          { yer: 'sacak', ad: 'Balkon', t: 'Balkonun demirine ışık zincirinin fişi düğümlenmiş. Çözüp uzatma kablosuna bağlıyorsun. Bütün yokuş bir an yanıp sönüyor.' },
          { yer: 'duvar', ad: 'Saksıların dibi', t: 'Duvar dibindeki saksıların arasında bir kutu: Selin’in beyaz spor ayakkabıları. Bağcıklarına birisi küçük mavi boncuklar dizmiş.' },
          { yer: 'kapi', ad: 'Kemerli kapı', t: 'Kemerli kapının arkasında anneannenin mavi defteri. Son sayfada yarım bir konuşma var.' },
          { yer: 'pencere', ad: 'Pencere kepengi', bos: true, t: 'Kepenk aralanıyor, Hayriye Hanım ikinci tencereyi uzatıyor. “Bu da limonlu” diyor. “Az.”' },
          { yer: 'zemin', ad: 'Taş döşeme', bos: true, t: 'Taş basamakta bir yığın çekirdek kabuğu. Kemal Bey ile baban sabahtan beri burada oturuyormuş.' }],
        sonucMetni: { tamam: 'Işık, ayakkabı ve defter. Yarın için üç şey yerinde.', eksik: 'Akşam oluyor. Bir şey eksik ama ne olduğunu ancak yarın anlayacaksın.' } },
      choices: [
        { t: 'Eksikleri buldun.', to: 'i0f', sonuc: 'tamam', adim: 'a9_gece.hazirlik', set: 'g9_hazir' },
        { t: 'Bir şey eksik kaldı.', to: 'i0f', set: 'g9_eksik' }] },

    i0f: { set: 'kuzguncuk', on: ['alaz'], lines: [
      [N, 'Fethi Bey merdivenin dibinde, bir sandalyeye oturmuş. Reflektörü dizine yaslamış; elleri hafifçe titriyor.'],
      [N, 'Alaz yarın tepede olmayabilir. Işığı Fethi Bey tutacak. “Kırk yıl tuttum” diyor. “Ama yokuşta değil. Rüzgâr da var.”'],
      [N, 'Alaz yukarıda, direğin başında; Fethi Bey’in sesini duymuyor. Reflektörün kenarı rüzgârda bir kez çırpınıyor.'],
      [N, 'Fethi Bey reflektörü iki eliyle kavrayıp ayağa kalkmaya çalışıyor. Yarım kalkıyor, geri oturuyor ve sana mahcup bir gülümsemeyle bakıyor.']],
      ipucu: 'Fethi Bey yarın yalnız kalabilir. Ona şimdi ne verirsen yarın ışığa o kadar sağlam tutunacak.',
      choices: [
        { t: 'Yanına otur: “Bir prova yapalım. Ben gelinim, siz ışık.” Yokuşu yürü.', to: 'i1', set: 'i0_fethi_prova' },
        { t: 'Reflektöre bir ip bağla, ucunu sandalyeye tuttur.', to: 'i1', set: 'i0_fethi_ip' },
        { t: '“Alaz’a söyleyeyim, o bir çare bulur.”', to: 'i1', set: 'i0_fethi_alaz' }] },

    i1: { set: 'kuzguncuk', on: ['kemal', 'baba', 'turgut'], lines: [
      [N, 'Bahçe duvarının dibinde baban ile Kemal Bey yan yana oturmuş, çekirdek çitliyorlar. Babanın avucunda pembe, yeni bir deri var.'],
      ['kemal', 'Unun parası yarım. Söz söz.', 'k4_kemal_soyle'],
      ['baba', 'Yarım. Ama sen de ekmeği tam fiyata alacaksın.', 'k4_kemal_soyle'],
      [N, 'Kemal Bey ile baban hiçbir şey konuşmadan çekirdek çitliyor. On iki yıllık küslükten geriye bir avuç çekirdek kabuğu kalmış.', 'k4_kemal_sakla'],
      [N, 'Turgut Dayı elinde bir kutuyla geliyor. Kutunun içinde kırk mum var.'],
      ['turgut', 'Babam bahçede kırk yıl mum yakardı. Annemin doğum gününde. Ben unutmuşum. Kırk tane getirdim.'],
      [N, 'Turgut Dayı mumları masaya koyuyor ve sana dönüyor. Kravatı yok; bugün takmamış.'],
      ['turgut', 'Anneme bir özür borçluyum. Nasıl söyleyeceğimi bilmiyorum.']],
      ipucu: 'Turgut Dayı bir özür arıyor. Ona bir yol göster ya da kendi bulsun.',
      choices: [
        { t: '“Yarın mikrofonda. Herkesin önünde.”', to: 'i1b', set: 'turgut_mikrofon', guven: { aile: +1 } },
        { t: '“Bu gece. Yalnızca ona. Mumları birlikte yakın.”', to: 'i1b', set: 'turgut_mum', guven: { aile: +1 } },
        { t: '“Bu senin işin dayı.”', to: 'i1b', set: 'turgut_kendi' }] },

    i1b: { set: 'kuzguncuk', on: ['turgut', 'anneanne'], lines: [
      [N, 'Turgut Dayı yutkunuyor. “Mikrofon” diyor. “Peki. Ben hiç mikrofon tutmadım.” Mumları tek tek masalara dağıtmaya başlıyor.', 'turgut_mikrofon'],
      [N, 'Akşam karanlığında Turgut Dayı ile anneannen bahçede yan yana kırk mumu yakıyor. Konuşmuyorlar. Mumlar yanınca anneannen oğlunun elini tutuyor.', 'turgut_mum'],
      [N, 'Turgut Dayı başını sallıyor ve kutuyu alıp gidiyor. Biraz sonra mumları masaların üstünde görüyorsun; ne yaptığını anlamıyorsun.', 'turgut_kendi'],
      [N, 'Akşam yedide telefonun titriyor. Karacalar Resmi. Anneannenden bir mesaj ve bir fotoğraf.']],
      next: 'i2' },

    i2: { set: 'kuzguncuk', on: ['anneanne'], lines: [
      [N, 'Fotoğraf mavi defterin bir sayfası. Anneannenin yarınki konuşması. Altında bir not: “TORUNUM DÜZELT.” Sana atmak istemiş; gruba gitmiş.'],
      [N, 'Otuz dört kişi okuyor. Kimse bir şey yazmıyor. Sonra herkes aynı şeyi yazıyor: “Okumadım.” Otuz dört kez.'],
      [N, 'Konuşma şöyle: “BU YOKUŞU HİKMET İLE ÇIKTIM. ELLİ İKİ YIL ÖNCE. BİR GELİNLİKLE. AYAĞIMDA TERLİK VARDI.”'],
      [N, '“SELİN DE BU YOKUŞU İNECEK. AYAĞINDA SPOR AYAKKABI VAR. BEN OKUMAYI ÖĞRENDİM. SİZ DE BİR ŞEY ÖĞRENİN.”'],
      [N, 'Bazı harfler ters. İki kelime bitişik. Bir yerde bir harf eksik.'],
      ['anneanne', 'Gel kuzum. Düzelt. Yarın okuyacağım, yanlış okumayayım.']],
      ipucu: 'Anneanne düzelt dedi. Ama bazı yanlışlar bir insanın sesi gibidir.',
      choices: [
        { t: 'Yanlışları tek tek düzelt. Yanına doğrusunu yaz, o da yazsın.', to: 'i2b', set: 'konusma_duzelt', adim: 'a9_gece.konusma', guven: { aile: +1 } },
        { t: '“Böyle kalsın anneanne. Her harfi seninki.”', to: 'i2b', set: 'konusma_oyle', adim: 'a9_gece.konusma' },
        { t: '“Yarın ben okuyayım, sen yanımda dur.”', to: 'i2b', set: 'konusma_ben' }] },

    i2b: { set: 'kuzguncuk_oda', on: ['anneanne'], lines: [
      [N, 'Alt katta sandığın başında oturuyorsunuz. Sen bir harfi düzeltiyorsun, anneannen yanına aynısını yazıyor. Ters N düzeliyor; eksik harf yerine geliyor.', 'konusma_duzelt'],
      [N, 'Anneannen defteri kapatıyor. “Kırk yıl kimse benim harfime karışmadı” diyor. “Sen de karışmadın.” Gülüyor.', 'konusma_oyle'],
      [N, 'Anneannen bir süre defterine bakıyor. Sonra sana uzatıyor, sonra geri çekiyor. “Bakarız” diyor. “Yarın bakarız.”', 'konusma_ben'],
      [N, 'Takvimin yanında bir kâğıt asılı: halk eğitim kursunun belgesi. “Saniye Hanım, okuma yazma, birinci kademe. Başarılı.”'],
      [N, 'Anneannen belgeye bakıp kolonyayı açıyor. Bu sefer kendi avucuna değil, belgenin köşesine bir damla döküyor.'],
      [N, 'Yukarıdan Selin’in sesi geliyor: “Yarının programı! Biri bana yardım etsin, tablo karıştı!”']],
      next: 'i2c' },

    i2c: { set: 'kuzguncuk', mood: 'gece', on: [], lines: [
      [N, 'Bahçeye çıkarken erik ağacının dalında bir şey gözüne çarpıyor. Dedenin çivisine yeni, kalın bir halat bağlanmış.'],
      [N, 'Halatın ucunda bir tahta oturak sallanıyor. Zımparalanmış, cilası daha kurumamış; parmağına yapışıyor.'],
      [N, 'Oturağın altına bir etiket iliştirilmiş, büyük harflerle: “YARIN İÇİN.” Kimin yazısı olduğunu çıkaramıyorsun.'],
      [N, 'Bahçe kapısının yanında bir çift iş eldiveni ve bir zımpara kâğıdı duruyor. Eldivenlerin içinde boya izi var; parmaklığın yeşili.']],
      ipucu: 'Biri bu ağaca kırk yıl sonra bir salıncak astı ve adını yazmadı. Bunu ortaya çıkarmak bir sürprizi bozar mı, tamamlar mı?',
      choices: [
        { t: 'Eldivenleri al, Turgut Dayı’nın yanına git: “Bunlar senin mi dayı?”', to: 'g9sira', set: 'i2_salincak_sor' },
        { t: 'Salıncağa otur. Bir kez sallan.', to: 'g9sira', set: 'i2_salincak_otur' },
        { t: 'Etiketi çevirip saklı bırak. Yarın anneannem kendisi bulsun.', to: 'g9sira', set: 'i2_salincak_sakla' }] },

    g9sira: { set: 'kuzguncuk', on: ['selin'], lines: [
      [N, 'Selin’in tablosu yağmurda ıslanmış bir kâğıda basılı. Satırlar karışmış; saatler bir yerde, olaylar başka yerde.'],
      [N, 'Selin kâğıdı sana uzatıyor ve kalem kapağını çiğnemeye başlıyor.']],
      ipucu: 'Gelin yokuşu güneş batarken iner. Ondan önce müzik başlamalı, ondan sonra yemek gelmeli.',
      oyun: { tur: 'sira', soru: 'Selin’in yarınki programını sırala.', hata: 3, kartlar: [
        'Beşte masalar ve mumlar yanar',
        'Beş buçukta Ege tepede müziği başlatır',
        'Altıyı on iki geçe gelin güneşin önünden yokuşu iner',
        'Yedide anneannenin konuşması',
        'Sekizde yemek ve ilk dans'] },
      choices: [
        { t: 'Programı sıraladın.', to: 'i2m', sonuc: 'dogru', adim: 'a9_gece.program', guven: { selin: +1 } },
        { t: 'Program biraz karışık kaldı.', to: 'i2m', set: 'g9_program_karisik' }] },

    i2m: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'anne', 'anneanne'], lines: [
      [N, 'Melahat Hanım gelinliği bir askıda, beyaz bir örtünün altında yokuşu çıkarıyor. Nefes nefese, ağzında iki iğne.'],
      [N, 'Gelinlik belediyedeki sade elbise değil; yokuş için dikilmiş, etek ucu yürümeye göre kısa. Selin onu görünce ilk kez tablosunu yere bırakıyor.', 'k3_selin_kac'],
      [N, 'Gelinlik provadaki ipek gelinlik. Bel iki parmak daha daraltılmış. Selin onu görünce ilk kez tablosunu yere bırakıyor.', 'k3_selin_dur'],
      [N, 'Melahat Hanım iğneyi bir ipliğe geçirip havaya kaldırıyor. “Son ilmeği gelinin evinden biri atar” diyor. “Bizim âdetimiz.”'],
      [N, 'Annen, anneannen ve sen yan yana duruyorsunuz. Üçünüz de iğneye bakıyorsunuz.']],
      ipucu: 'Son ilmek küçük bir şey. Ama bu ailede kimin elinin kime değdiği yarın bütün yokuşa anlatılacak.',
      choices: [
        { t: 'İğneyi annene uzat.', to: 'i3', set: 'i2_ilmek_anne' },
        { t: 'İğneyi anneannene ver, ipliği sen tut.', to: 'i3', set: 'i2_ilmek_anneanne' },
        { t: 'Son ilmeği sen at.', to: 'i3', set: 'i2_ilmek_sen' }] },

    i3: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'sevim'], lines: [
      [N, 'Gece on. Bahçede iki aile yemek yiyor. Sevim Hanım Selin’e uzun uzun bakıyor ve tabağına su böreği koyuyor.'],
      [N, 'Masanın üstünde dron vızıldayarak bir tur atıyor; kumanda Arda’da. Defne her geçişte ona bir zeytin fırlatıyor.', 'i0_dron_arda'],
      [N, 'Dron masanın ortasında, kutusunda. Sevim Hanım akşam uçurdu, iki kez Hayriye Hanım’ın penceresine çarptırdı ve yarın uçurmamaya kendisi karar verdi.', 'i0_dron_yasak'],
      [N, 'Sevim Hanım kılavuzun kenarına notlar almış. Masada dronu Turgut Dayı’nın kafasının üstünde bir santim farkla döndürüyor; herkes alkışlıyor.', 'i0_dron_sevim'],
      ['sevim', 'Selinciğim, sen bu akşam hiç rakı içmedin. Şarap da içmedin. Bir şey mi var?'],
      [N, 'Masada konuşmalar susuyor. Selin sana bakıyor; sır sende.', 'hamile_bilir'],
      [N, 'Onur çatalını bırakıyor ve Selin’e bakıyor. Gözleri dolmuş; o da biliyor.', 'hamile_onur'],
      [N, 'Selin gülüyor ama cevap vermiyor. Sen de bilmiyorsun; ama bir şey olduğu belli.', '!hamile_bilir'],
      [N, 'Annen ekmeği bölüyor. Bıçak bir an havada kalıyor. Parmağında hâlâ ilmeği atarken batan iğnenin izi var.', 'i2_ilmek_anne'],
      [N, 'Annen ekmeği bölüyor. Bıçak bir an havada kalıyor. Anneannen yanında oturmuş; son ilmeği o attı, ipliği sen tuttun.', 'i2_ilmek_anneanne'],
      [N, 'Annen ekmeği bölüyor. Bıçak bir an havada kalıyor. Selin’in gelinliğinde senin attığın ilmek, biraz eğri, eteğin ucunda duruyor.', 'i2_ilmek_sen']],
      ipucu: 'Bu masada bir sır söylenmeye hazır değil. Ama ağzının ucunda.',
      choices: [
        { t: 'Gül: “Abla yarına sağlam kalmak istiyor. Tablosunda yazıyor.”', to: 'i3b', set: 'hamile_koru', guven: { selin: +1 } },
        { t: '“Söyle abla. Herkes burada. Şimdi tam zamanı.”', to: 'i3b', set: 'hamile_ifsa', guven: { koz: +2, selin: -2 }, if: 'hamile_bilir' },
        { t: 'Hiçbir şey deme, ekmeği uzat.', to: 'i3b', set: 'hamile_sus' }] },

    i3b: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'sevim', 'anne'], lines: [
      [N, 'Sevim Hanım bir süre ikinize bakıyor, sonra gülüp başka bir şey anlatmaya başlıyor. Selin masanın altından elini sıkıyor.', 'hamile_koru'],
      [N, 'Selin’in yüzünden renk çekiliyor. Bir saniye susuyor. “Hamileyim” diyor. Masada bir çığlık, sonra bir başka çığlık.', 'hamile_ifsa'],
      [N, 'Annen ağlıyor, Sevim Hanım ağlıyor. Selin gülüyor ama sana bakmıyor. Yarın yokuşta söyleyecekti; artık söyleyecek bir şey kalmadı.', 'hamile_ifsa'],
      [N, 'Kimse üstelemiyor. Ekmeği uzatıyorsun; Selin alıyor ve yarısını sana geri veriyor.', 'hamile_sus'],
      [N, 'Masada sarmalar bitmek üzere. Hayriye Hanım’ın tenceresi ilk boşalanı oluyor; pencereden “Ben demiştim” diye sesleniyor.', 'i0_sarma_hayriye'],
      [N, 'Masada sarmalar bitmek üzere. Sevim Hanım’ın biberlisinden yiyen herkes su istiyor; Sevim Hanım her bardağı gururla dolduruyor.', 'i0_sarma_sevim'],
      [N, 'Masada üç sarmanın karışık tabağı en çok el uzanan tabak oluyor. Üç kadın birbirinin tarifini istiyor, kimse vermiyor.', 'i0_sarma_karisik'],
      [N, 'Ege masadan kalkıyor. Sana bakıp başıyla iskeleyi gösteriyor. Alaz yokuşun tepesinde, ışıldağın direğine bir şey asıyor.']],
      next: 'i4' },

    i4: { set: 'iskele', mood: 'gece', on: ['ege'], soru: 'Ege’ye ne diyeceksin?', lines: [
      [N, 'İskelede Ege’nin bavulu yok; yalnızca kulaklığı ve bir uçak bileti var. Bileti avucunda katlayıp açıyor.'],
      ['ege', 'Berlin. Yeni stüdyo, kendi albümüm. Yarın gece on biri yirmi geçe. Düğünü bitiririm, havaalanına giderim.'],
      [N, 'Bir süre ikiniz de suya bakıyorsunuz. Karşı kıyıda bir vapur yanaşıyor.'],
      ['ege', 'Yedi yıl önce bir kelime bekledim. Şimdi yine bekliyorum, biliyorsun. Ama bu sefer ne dersen giderim ya da kalırım. İkisi de olur?'],
      [N, 'Ege sana bakıyor. Gözlerinde ne bir rica var ne bir sitem.', 'ege>=4'],
      [N, 'Ege sana bakıyor ama hemen gözünü kaçırıyor. Aranızdaki şey yedi yılda kapanmadı; belki kapanmayacak.', 'ege<=3']],
      ipucu: 'Bazı kelimeler ancak yeterince yakın olunca söylenir. Ve bir kez söylenince geri alınmaz.',
      choices: [
        { t: '“Kal.”', to: 'i4b', set: 'k9_ege_kal', if: 'ege>=4', guven: { ege: +1 },
          buyuk: 'Ege’ye yedi yıl sonra “Kal” dedin.' },
        { t: '“Git Ege. Albümünü yap. Bu sefer cevabımı biliyorsun.”', to: 'i4b', set: 'k9_ege_git',
          buyuk: 'Ege’ye git dedin. Yarın gece Berlin’e uçacak.' },
        { t: 'Bir şey deme. Elini tut ve bırak.', to: 'i4b', set: 'k9_ege_sus', guven: { ege: -1 },
          buyuk: 'Ege’ye yine bir şey demedin.' }] },

    i4b: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Ege bileti ikiye katlayıp cebine koyuyor. Sonra yırtıyor. “Albüm alt katta kaydedilir” diyor. “Dedenin gitarıyla. Anneannen dinler.”', 'k9_ege_kal'],
      [N, 'Ege başını sallıyor. Gülüyor da biraz. “Bu sefer cevap verdin” diyor. “Bu yeter.” Bileti cebine koyuyor.', 'k9_ege_git'],
      [N, 'Ege elini bırakmıyor bir süre. Sonra bırakıyor. “Anladım” diyor. Yedi yıl önceki gibi; ama bu sefer yüzüne bakarak.', 'k9_ege_sus'],
      [N, 'Yokuşun tepesinden bir flaş patlıyor. Alaz ışıldağı deniyor.']],
      next: 'i5' },

    i5: { set: 'kuzguncuk', mood: 'gece', on: ['alaz'], soru: 'Alaz’a ne diyeceksin?', lines: [
      [N, 'Yokuşun tepesinde Alaz ışıldağın direğine bir şipşak fotoğraf asıyor. Fotoğrafın altına bir kâğıt: “Yarın altıyı on iki geçe. Benim yerime bak.”'],
      ['alaz', 'Kapadokya. Kapak. Balonlar, şafak. Yarın gece on biri kırk geçe. Fethi Bey’e her şeyi gösterdim, yarın ışığı o tutar.'],
      [N, 'Yokuşta Fethi Bey’le yaptığın provayı yukarıdan izlemiş. “Gelin sendin” diyor. “Işık kusursuzdu. Yüzüne değil, yürüyüşüne.”', 'i0_fethi_prova'],
      [N, 'Reflektöre bağladığın ipi görmüş. “Bankada kasa kapağını böyle bağlardık” diyor. “Fethi Bey bunu hiç unutmayacak.”', 'i0_fethi_ip'],
      [N, 'Fethi Bey’in titreyen ellerini ona sen söyledin. Alaz bir saat onunla çalışmış. “Benim gitmem onu korkutuyor” diyor. “Bunu bilmiyordum.”', 'i0_fethi_alaz'],
      [N, 'Cebinden sekizinci bir fotoğraf çıkarıyor. Arkasında kısa bir kelime yazıyor ama elini üstünden çekmiyor.'],
      ['alaz', 'Bu benim ilk büyük işim. Hep başkasına verdim, ilk kez kendime bir şey alacağım. Bunu mu alayım, yoksa…'],
      [N, 'Alaz cümlesini bitirmiyor. Kulakları kızarmış.', 'alaz>=4'],
      [N, 'Alaz cümlesini bitirmeden fotoğrafı cebine geri koyuyor.', 'alaz<=3']],
      ipucu: 'Alaz ilk kez kendine bir şey almak üzere. Sen de o şeylerden biri olabilirsin.',
      choices: [
        { t: 'Fotoğrafı elinden al ve arkasını çevir: “Kal.”', to: 'i5b', set: 'k9_alaz_kal', if: 'alaz>=4', guven: { alaz: +1 },
          buyuk: 'Alaz’ın sekizinci fotoğrafını aldın ve ona kal dedin.' },
        { t: '“Git. Kapağı al. Bu sefer kendin için.”', to: 'i5b', set: 'k9_alaz_git',
          buyuk: 'Alaz’a git dedin. Yarın gece Kapadokya’ya uçacak.' },
        { t: '“Benim için karar verme Alaz. Ben de vermem.”', to: 'i5b', set: 'k9_alaz_sus', guven: { alaz: -1 },
          buyuk: 'Alaz’a bir şey söylemedin. Karar onda kaldı.' }] },

    i5b: { set: 'kuzguncuk', mood: 'gece', on: ['alaz'], lines: [
      [N, 'Fotoğrafın arkasında tek kelime yazıyor: “Kal.” Aynı kelime. Alaz gülüyor, sonra ağlıyor, sonra yine gülüyor. “Kapak beklesin” diyor.', 'k9_alaz_kal'],
      [N, 'Alaz başını sallıyor. Sekizinci fotoğrafı sana veriyor ama arkasına bakmana izin vermiyor. “Uçakta bakarsın” diyor. “Yani sen değil, ben.”', 'k9_alaz_git'],
      [N, 'Alaz bir süre ışıldağın altında duruyor. Sonra makineyi omzuna asıp yokuştan aşağı iniyor.', 'k9_alaz_sus'],
      [N, 'Gece yarısı anneannen bahçede oturuyor. Kırk mum yanıyor; birkaçı söndü.', 'turgut_mum'],
      [N, 'Gece yarısı anneannen bahçede tek başına oturuyor. Elinde mavi defter.', '!turgut_mum']],
      next: 'i6' },

    i6: { set: 'kuzguncuk', mood: 'gece', on: ['anneanne'], son: true, lines: [
      [N, 'Yanına oturuyorsun. Anneannen erik ağacına bakıyor, çiviye, kovaya.'],
      ['anneanne', 'Deden bu çiviyi annen doğduğu gün çaktı. Salıncak için. Salıncak çürüdü, çivi kaldı.'],
      [N, 'Ama çivide yeni bir salıncak sallanıyor. Turgut Dayı akşam sana “Boya benim, halat benim, söyleme” demişti. Anneannen salıncağa bakıp gülüyor: “Turgut. Eli yeşil.”', 'i2_salincak_sor'],
      [N, 'Ama çivide yeni bir salıncak sallanıyor. Akşam üstüne oturduğun için oturak hafif yamuk. Anneannen ona bakıp “Kimse sallanmadan bilemez” diyor.', 'i2_salincak_otur'],
      [N, 'Çivide yeni bir salıncak sallanıyor, etiketi ters. Anneannen onu henüz fark etmedi; karanlıkta yalnızca bir gölge.', 'i2_salincak_sakla'],
      [N, 'Anneannen koliye yazılmış numaraya bakıyor: kırk iki. Son koli. “Çiviyi de alırım” diyor. “Kovayı da.”', 'k7_ev_sat'],
      [N, 'Anneannen parmaklıktaki kâğıda bakıyor: “SATILIK DEĞİL.” Rüzgârda kâğıdın bir köşesi kalkmış, Turgut Dayı yeniden bantlamış.', 'k7_ev_kal'],
      ['anneanne', 'Yarın sen de bir şey söyleyeceksin. Mikrofon herkese gelecek. Ne söyleyeceğini şimdiden düşün.'],
      [N, 'Telefonun cebinde ağır. Bu yaz biriktirdiğin bütün sırlar orada: kimin ne sakladığı, kimin neyi bilmediği.'],
      [N, 'Öğleden sonraki provada söylediğin şey hâlâ yokuşta asılı gibi. Ege mikrofonu kapatmayı unutmuştu; Hayriye Hanım pencereden alkışlamıştı.', 'i0_prova_gercek'],
      [N, 'Öğleden sonraki provada “Bir iki” demiştin. Yarın mikrofon eline geldiğinde bunu diyemeyeceksin.', 'i0_prova_saka'],
      [N, 'Yokuşun aşağısında Sevim Hanım’ın dronu bir sandalyenin üstünde şarjda. Kırmızı ışığı karanlıkta yanıp sönüyor; kimse fişini çekmeyi akıl etmemiş.']],
      gelecek: 'Yarın altıyı on iki geçe bir gelin yokuştan inecek. Mikrofon eline geldiğinde ne söyleyeceğini sen seçeceksin.' }
  }
};
