import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 8: "Piyanonun İçi"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/GECE_KANON.md
// Cuma, 12 Kasım: Tayfun'un ağzından kaçan "eski fotoğraflar", Kadıköy'de Avukat Zeynep (Teras Mimarlık: Orhan %40, Tayfun %60;
// Sevim'in 1972 geç tescili; gaiplik yalnızca kişi bizzat ortaya çıkınca kalkar), Üsküdar'da Nazan Hanım ve 1979 fırtına gecesi,
// Salih'in dönüşü ve kayık, alacakaranlıkta gül ağacına yürüyen Nermin, Orhan'ın teslim listesi ve ayakkabısı.
// Bitiş: Nermin teli çekiyor, nota gelmiyor; tel piyanonun içinde kesilmiş, levhanın çevresi kazınmış (`son: true`).
// Mekânlar: yali, avukat_burosu, apartman, bahce, mahzen.
// Büyük kararlar: k8_vekil_nermin / k8_vekil_feride / k8_vekil_gizli (h2, mahkemede kim ortaya çıkacak),
//   k8_kayik_hazir / k8_kayik_yok (h4, Salih'in kayığı).
// Okunanlar: k4_tayfun_al, k4_tayfun_oyun, k7_kerem_*, k7_polis_*, k5_feride_*, k3_sir_tut.

export const bolum8 = { start: 'g8soguk',
  onceki: [
    ['Kerem’in Tayfun’a ilk hafta tepsiyi anlattığını öğrendin ve onu affettin.', 'k7_kerem_affet'],
    ['Kerem’in Tayfun’a ilk hafta tepsiyi anlattığını öğrendin. Ona güvenmediğini söyledin.', 'k7_kerem_soguk'],
    ['Kerem’i Tayfun’a karşı kullanmaya karar verdin. Tayfun’a senin yazdırdığın mesajı gönderdi.', 'k7_kerem_ajan'],
    ['Feride’nin evine girildi. Onunla polise gittin.', 'k7_polis_git'],
    ['Feride’nin evine girildi. Onu polisi aramaktan vazgeçirdin.', 'k7_polis_gitme'],
    ['Piyanonun sessiz tuşunda bir levha var: “S.H. 1951.” Yalnızca aşağıdan açılıyor.']],
  gorevler: [
    { id: 'g8_piyano', ad: 'Piyanonun içi', alt: 'Yarın duruşma var. Senedin yerini biliyorsun; onu mahkemeye kimin götüreceğini ve kimin tanık olacağını belirle.',
      adimlar: [{ id: 'sirket', ad: 'Teras’ın sahibini öğren' }, { id: 'kayit', ad: 'Sevim’in kaydını gör' }, { id: 'nazan', ad: 'Bir tanık bul' },
        { id: 'foto', ad: 'Feride’ye annesinin fotoğrafını getir' }, { id: 'iz', ad: 'Ayakkabıyı izle karşılaştır' }], gerek: 3,
      odul: { not: 'İpucu: gaiplik ancak kaybolan kişi ortaya çıkınca kalkar. Senet ancak kızlardan biri ortaya çıkınca işe yarar.' } }],
  nodes: {
  g8soguk: { set: 'mahzen', mood: 'gece', soguk: true, lines: [
    [N, 'Gece yarısı. Nermin tezgâhın başında yirmi birinci vuruşu vuruyor ve teli çekiyor.'],
    [N, 'Yukarıda, salonda, piyano susuyor.'],
    [N, 'Otuz yıldır ilk kez nota gelmiyor.']],
    next: 'h1' },

  h1: { set: 'yali', mood: 'safak', bolum: 'Bölüm 8 · Piyanonun İçi', on: ['feride'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Uyudun mu?', y: 1, cevap: 'Biraz. Piyanonun yanında uyunuyormuş.' }, { t: '(çay koy)', y: 0 }, { t: 'Erken kalkmışsın.', y: -1, cevap: 'Ben hiç yatmadım ki.' }] }],
    lines: [
    [N, 'Sabah Feride salondaki kanepede, battaniyeye sarınmış oturuyor. Gözü piyanonun kapağında.'],
    ['feride', 'Bütün gece o levhayı düşündüm. Saadet Hanım. Annemin annesi. Benim büyükannem.'],
    [N, 'Polisin bıraktığı kâğıt masada: tutanak numarası, bir memurun adı.', 'k7_polis_git'],
    [N, 'Feride’nin telefonu masada, ekranı karanlık. Polisi aramadı; kimseye bir şey söylemedi.', 'k7_polis_gitme'],
    [N, 'Telefonun çalıyor. Ekranda Tayfun Sabuncuzade.'],
    ['tayfun', 'Günaydın. Feride Hanım’ın evine hırsız girmiş, duydum. Eski fotoğraflar, kâğıtlar... Çok üzüldüm.'],
    [N, 'Fotoğrafları kimse ona söylemedi. Polis bile listeyi yazarken “kâğıtlar” dedi, fotoğraf demedi.']],
    ipucu: 'Tayfun bir şeyi bilmemesi gerekirken biliyor. Bunu ona belli etmek de, etmemek de bir hamle.',
    choices: [
      { t: '“Fotoğrafları size kim söyledi, Tayfun Bey?”', to: 'h1b', set: 'foto_yakala', guven: { sir: +1 } },
      { t: '“Evet, çok üzücü.” Başka bir şey söyleme.', to: 'h1b', set: 'foto_sus' },
      { t: 'Konuşmayı kaydet, sonra cevap ver.', to: 'h1b', set: 'foto_kayit', guven: { sir: +1 } }] },

  h1b: { set: 'yali', mood: 'safak', on: ['feride', 'kerem'], lines: [
    ['tayfun', 'Kim mi? Mahalle konuşur. Kuzguncuk küçük. İyi günler.', 'foto_yakala'],
    [N, 'Hat kapanıyor. Feride sana bakıyor; ikiniz de aynı şeyi düşünüyorsunuz.', 'foto_yakala'],
    ['tayfun', 'Bir şey lazımsa söyleyin. Feride Hanım benim de akrabam sayılır. Uzaktan.', 'foto_sus'],
    [N, 'Uzaktan akraba. Tayfun bunu da biliyor.', 'foto_sus'],
    [N, 'Kayıt simgesi kırmızı yanıyor. Tayfun bir cümle daha söyleyip kapatıyor: “Bazı kâğıtlar kaybolunca daha iyi.”', 'foto_kayit'],
    [N, 'Kapıda Kerem beliriyor. Elinde iki simit, gözlerinde uykusuzluk.'],
    ['kerem', 'Zeynep öğlen bizi bekliyor. Kadıköy’de. Bir şey bulmuş.'],
    [N, 'Kerem kapıda bekliyor, içeri girip girmemekte kararsız. Dünden beri sana bakmaya çekiniyor.', 'k7_kerem_soguk']],
    next: 'h1c' },

  h1c: { set: 'iskele', bolum: 'Vapur', on: ['kerem'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Gergin misin?', y: 1, cevap: 'Zeynep’e karşı hep gerginim. Okuldan beri.' }, { t: '(simidi al)', y: 0 }, { t: 'Yine mi simit?', y: -1, cevap: 'Simit ciddi bir şeydir.' }] }],
    lines: [
    [N, 'Üsküdar’dan Kadıköy’e giden vapurun arka güvertesindesiniz. Kerem martılara simit atıyor, bir parçasını da sana uzatıyor.'],
    ['kerem', 'Zeynep’i on yıldır görmedim. Telefonda sesi hiç değişmemiş. Hâlâ bana ödev verir gibi konuşuyor.'],
    ['kerem', 'Tayfun Bey’den cevap geldi: “Güzel. Sabırlı olun.” Senin yazdırdığın mesaja. Sabırlı olun, diyor. Bize.', 'k7_kerem_ajan'],
    ['kerem', 'Dün söylediğin doğru. Güvenini kaybettim. Ama bugün yanında olmama izin ver. Yalnızca bugün.', 'k7_kerem_soguk'],
    ['kerem', 'Dün beni affettin. Bütün gece bunu düşündüm. Kimse beni bir şey için affetmemişti.', 'k7_kerem_affet'],
    [N, 'Vapur Haydarpaşa’nın önünden dönerken Kerem ceketinin cebinden küçük bir defter çıkarıyor. İçinde Zeynep için yazdığı sorular var; numaralı.']],
    ipucu: 'Kerem bugün bir şey yapmak istiyor. Ona yer açıp açmamak senin elinde.',
    choices: [
      { t: '“Soruları sen sor, ben dinlerim.”', to: 'h2', set: 'kerem_sorsun', guven: { kerem: +1 } },
      { t: '“Defteri bana ver. Ben sorarım.”', to: 'h2', set: 'sen_sor8' },
      { t: 'Defterin ilk sorusunu yüksek sesle oku: “Teras kimin?”', to: 'h2', set: 'soru_oku', guven: { sir: +1 } }] },

  h2: { set: 'avukat_burosu', bolum: 'Kadıköy', on: ['zeynep', 'kerem'], soru: 'Mahkemede kim ortaya çıkacak?',
    tepki: [{ satir: 1, secenekler: [{ t: 'Simit getirdik.', y: 1, cevap: 'Kerem hâlâ simitle mi ödüyor? Peki. Kabul.' }, { t: '(otur)', y: 0 }, { t: 'Acelemiz var.', y: -1, cevap: 'Herkesin acelesi var. Otur.' }] }],
    lines: [
    [N, 'Kadıköy’de eski bir hanın üçüncü katı. Zeynep Aral kalın camlı gözlüğünün üstünden bakıyor; masası dosyadan görünmüyor.'],
    ['zeynep', 'Kerem okulda ödevlerimi yapardı, ben ona simit alırdım. Şimdi o bana dava getiriyor. Hayat.'],
    [N, 'Kerem defterini açıp ilk soruyu okuyor; sesi titremiyor. Zeynep bir kaşını kaldırıyor, sonra gülümsüyor.', 'kerem_sorsun'],
    ['zeynep', 'Teras Mimarlık. İki yıllık. Kurucu ortak Orhan Tekin, yüzde kırk. Yüzde altmış Tayfun Sabuncuzade. Adres, Tayfun’un Nişantaşı bürosu.'],
    [N, 'Alıcının mimarı satıcının ortağı. TERAS adında bir tekne de şirkete kayıtlı; bağlama yeri Çengelköy.'],
    ['zeynep', 'Sevim’in nüfus kaydı 1972’de geç tescille açılmış. Çengelköy. Ana, baba, doğum yeri boş. Tahmini yaşı on sekiz.'],
    ['zeynep', 'Yarın şerh davası. Senedin aslı ve yaşayan bir kız evlat varsa bu satış olmaz. Ama gaiplik kararı ancak kaybolan kişi bizzat ortaya çıkarsa kalkar.'],
    ['zeynep', 'Polis tutanağı işime yarar. Hırsızlık, şerhi kaldırmak isteyen birinin işi olabilir.', 'k7_polis_git'],
    ['zeynep', 'Kim ortaya çıkacak? Nermin Hanım mı, Feride Hanım mı, yoksa kimse mi?']],
    ipucu: 'Nermin çıkarsa gaiplik kalkar ama otuz yılı herkesin önüne serilir. Feride çıkarsa annesinin adı mahkemeye girer. Kimse çıkmazsa sır kalır, ama yalnızca kâğıt savaşır.',
    choices: [
      { t: '“Nermin. Ev onun. Kendi sesiyle söylesin.”', to: 'h2b', set: 'k8_vekil_nermin', delil: ['sirket_kaydi', 'sevim_kimligi'], adim: ['g8_piyano.sirket', 'g8_piyano.kayit'], guven: { sir: +1, nermin: -1 },
        buyuk: 'Mahkemeye Nermin’in kendisinin çıkmasına karar verdin.' },
      { t: '“Feride. Leman’ın kızı. Kız evlat o da.”', to: 'h2b', set: 'k8_vekil_feride', delil: ['sirket_kaydi', 'sevim_kimligi'], adim: ['g8_piyano.sirket', 'g8_piyano.kayit'], guven: { sir: +1, feride: +1, kuzen: +1 },
        buyuk: 'Mahkemeye Feride’nin Leman’ın kızı olarak çıkmasına karar verdin.' },
      { t: '“Kimse. Yalnızca senet. Nermin’in sırrı sır kalsın.”', to: 'h2b', set: 'k8_vekil_gizli', delil: ['sirket_kaydi', 'sevim_kimligi'], adim: ['g8_piyano.sirket', 'g8_piyano.kayit'], guven: { sir: +1, nermin: +1, saklama: +1 },
        buyuk: 'Mahkemeye kimsenin çıkmamasına, yalnızca senedin konuşmasına karar verdin.' }] },

  h2b: { set: 'avukat_burosu', on: ['zeynep', 'kerem'], lines: [
    ['zeynep', 'Bizzat. Doktor raporuyla istisna var; mahkeme eve gelir. Otuz yıl ışık görmemiş biri için rapor alınır.', 'k8_vekil_nermin'],
    ['zeynep', 'Leman’ın kızı. Bunu ispatlamak için bir tanık lazım. Sevim’in kim olduğunu bilen biri.', 'k8_vekil_feride'],
    ['zeynep', 'Kimse çıkmazsa gaiplik durur ama senet şerhi korur. Satış olmaz; ev de kimsenin olmaz. Yine.', 'k8_vekil_gizli'],
    [N, 'Zeynep dosyanın kapağına kalın kalemle yazıyor: “SABUNCUZADE YALISI. Üçüncü basamak.” Kerem gülüyor; ilk kez bu hafta.'],
    ['kerem', 'Tanık mı? Annem. Annem Çengelköy’de büyüdü. Sevim diye bir komşusundan hep bahseder.'],
    ['zeynep', 'O zaman annene gidiyorsunuz. Bugün.']],
    next: 'h3' },

  h3: { set: 'apartman', bolum: 'Üsküdar', on: ['nazan', 'kerem?!k7_kerem_soguk'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Benim, evet.', y: 1, cevap: 'Belli. Yüzün yorgun.' }, { t: '(otur)', y: 0 }, { t: 'Bekçi değilim.', y: -1, cevap: 'Bekçisin. Kerem öyle diyor.' }] }],
    lines: [
    [N, 'Üsküdar’da, arka sokakta dört katlı bir apartman. Nazan Hanım kapıyı açıyor; burnunda ince bir oksijen hortumu, saçı sıkı bir topuz.'],
    ['nazan', 'Kerem’in bekçisi sen misin? Otur. Ayakkabını çıkarma, halı eski.'],
    [N, 'Kerem yanında, ceketinin kolunu çekiştiriyor.', '!k7_kerem_soguk'],
    ['nazan', 'Oğlum gelmedi mi? Küsmüşsünüz. Belli. Telefonda sesinden anladım.', 'k7_kerem_soguk'],
    ['nazan', 'Geçen hafta Tayfun diye bir bey geldi. Deniz gören bir dairenin kaporasını uzattı. Yırttım. Ben denizi sevmem, nem yapar.'],
    [N, 'Nazan Hanım duvardaki eski çerçevelerden birine bakıyor, sonra sana.'],
    ['nazan', 'Sevim’i soracaksın. Kerem söyledi. Yetmiş dokuz. Çengelköy. Bir fırtına gecesi.']],
    next: 'g8ara' },

  // Mini oyun (ara): Nazan Hanım'ın evinde Sevim'in fotoğrafı.
  g8ara: { set: 'apartman', on: [], lines: [
    [N, 'Nazan Hanım mutfakta çay koyarken “fotoğrafı bul” diye sesleniyor. “Bir yerde duruyor. Ben eğilemem.”']],
    ipucu: 'Yaşlı bir kadın en değerli şeyini en sık baktığı yere koyar.',
    oyun: { tur: 'ara', soru: 'Sevim’in fotoğrafı nerede?', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'pencere', ad: 'Pencere önü', t: 'Pencerenin pervazında, bir kutunun içinde eski bir fotoğraf. Arkasında: “Sevim abla. Fırtınalı gecenin sabahı. 1979.”' },
        { yer: 'fincan', ad: 'Fincan', t: 'Fincanın altında katlanmış bir tarif kâğıdı: irmik helvası. Altında “S.” harfi.' },
        { yer: 'kalorifer', ad: 'Kalorifer', bos: true, t: 'Kaloriferin üstünde kuruyan yün çoraplar. Hepsi tek. Eşlerini kimse bilmiyor.' },
        { yer: 'vazo', ad: 'Vazo', bos: true, t: 'Vazoda plastik güller. Nazan Hanım içeriden “onlar solmaz” diye sesleniyor.' },
        { yer: 'hali', ad: 'Halı', bos: true, t: 'Halı eski. Nazan Hanım ayakkabını çıkarma demişti; şimdi anlıyorsun.' }],
      sonucMetni: { tamam: 'Bir fotoğraf, bir tarif. Sevim bu evde de iz bırakmış.', eksik: 'Nazan Hanım çay tepsisiyle geliyor. “Bulamadın” diyor, “ben bulurum.”' } },
    choices: [
      { t: 'Fotoğrafı buldun.', to: 'h3b', sonuc: 'tamam', set: 'nazan_foto', adim: 'g8_piyano.foto', guven: { feride: +1 } },
      { t: 'Nazan Hanım fotoğrafı kendisi buldu.', to: 'h3b', set: 'nazan_buldu' }] },

  h3b: { set: 'apartman', on: ['nazan'], lines: [
    [N, 'Fotoğrafta kısa saçlı bir kadın, elinde bir tepsi irmik helvası. Bileğine bir kurdele sarılmış. Feride’nin yüzü.'],
    ['nazan', 'Fırtına gecesi elektrikler gitti. Bir mum yaktık. Sevim mumun başında, bir saat konuşmadan dokudu. Sonra dedi ki...'],
    ['nazan', '“Bir zamanlar bir yalıda Leman diye bir kız vardı. O bendim.” Sonra bir daha hiç söylemedi. Ben de kimseye söylemedim.'],
    ['nazan', 'Kırk yedi yıl tuttum. Şimdi bir avukat, bir mahkeme. Kerem istiyorsa söylerim.'],
    [N, 'Nazan Hanım hortumunu düzeltip pencereye bakıyor. Dışarıda deniz yok; karşı apartmanın duvarı var.']],
    ipucu: 'Bu kadın kırk yedi yıl bir sırrı tuttu. Ondan ne istediğin, sırrın kime gideceğini değiştirir.',
    choices: [
      { t: '“Mahkemede tanıklık eder misiniz?”', to: 'h3c', set: 'nazan_tanik', adim: 'g8_piyano.nazan', guven: { kerem: +1 } },
      { t: '“Bu fotoğrafı Feride’ye verebilir miyim?”', to: 'h3c', set: 'nazana_feride', guven: { feride: +1 } },
      { t: 'Nazan Hanım’a her şeyi anlat: Nermin, mahzen, otuz yıl.', to: 'h3c', set: 'nazana_anlatti', guven: { nermin: -1, kerem: +1 } }] },

  h3c: { set: 'apartman', on: ['nazan'], lines: [
    ['nazan', 'Ederim. Ama oksijenimi taşıyacak biri lazım. Kerem taşır.', 'nazan_tanik'],
    ['nazan', 'Ver. Kızı onun. Ben fotoğraf olmadan da hatırlarım.', 'nazana_feride'],
    [N, 'Nazan Hanım uzun süre susuyor. Sonra “otuz yıl” diyor. “Ben kırk yedi yıl bir cümle taşıdım, o kız otuz yıl bir ev.”', 'nazana_anlatti'],
    ['nazan', 'Oğluma söyle: denizi sevmem ama onu severim. Komisyonsuz da severim.']],
    next: 'h3d' },

  h3d: { set: 'kuzguncuk_oda', bolum: 'Öğleden sonra', on: ['feride'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Annen bu.', y: 1, cevap: 'Annem. Fırtınalı gecenin sabahı.' }, { t: '(fotoğrafı uzat)', y: 0 }, { t: 'Belki yanılıyorum.', y: -1, cevap: 'Yanılmıyorsun. Yüzüme bak.' }] }],
    lines: [
    [N, 'Öğleden sonra Feride’nin kapısındasın. Cebinde Nazan Hanım’ın fotoğrafı ya da cümlesi; hangisi daha ağır, bilmiyorsun.'],
    ['feride', 'Kerem’in annesi ne dedi? Söyle. Sabahtan beri pencerede seni bekliyorum.'],
    [N, 'Fotoğrafı uzatıyorsun. Kısa saçlı bir kadın, elinde bir tepsi irmik helvası. Feride bir şey söylemeden mutfağa gidiyor, aynı tepsiyi getirip fotoğrafın yanına koyuyor.', 'nazana_feride'],
    [N, 'Nazan Hanım’ın cümlesini aynen tekrarlıyorsun: “Bir zamanlar bir yalıda Leman diye bir kız vardı. O bendim.” Feride gözlerini kapatıyor.', '!nazana_feride'],
    ['feride', 'Kırk yedi yıl. Bir kadın kırk yedi yıl annemin cümlesini taşımış. Ben bilmeden.'],
    ['feride', 'Mahkemede ben söyleyeceğim. Annemin adını. Kendi sesimle.', 'k8_vekil_feride'],
    ['feride', 'Nermin söyleyecekmiş. Ben de yanında olacağım. Kuzen. Bu kelimeye alışmam lazım.', 'k8_vekil_nermin'],
    ['feride', 'Kimse söylemeyecekmiş. Peki. Ama ben biliyorum artık. Bu yeter mi, bilmiyorum.', 'k8_vekil_gizli']],
    ipucu: 'Feride bugün annesine bir adım daha yaklaştı. Ona bu adımı nasıl hatırlatacağın senin elinde.',
    choices: [
      { t: '“Nazan Hanım’a bir teşekkür götürelim. Helva.”', to: 'h4', set: 'helva_gotur', guven: { feride: +1, kerem: +1 } },
      { t: 'Feride’ye sarıl. Bir şey deme.', to: 'h4', set: 'feride_sarildi8', guven: { feride: +1 } },
      { t: '“Bu fotoğrafı Nermin de görmeli.”', to: 'h4', set: 'foto_nermine8', guven: { nermin: +1 } }] },

  h4: { set: 'bahce', mood: 'gergin', bolum: 'Akşamüstü', on: ['salih'], soru: 'Salih’in kayığını hazırlayacak mısın?',
    lines: [
    [N, 'Feride helva tepsisini bir bezle sarıyor. “Pazartesi götürürüz” diyor. “Bir pazartesi olursa.”', 'helva_gotur'],
    [N, 'Feride başını omzuna yaslıyor. Bir süre öyle kalıyorsunuz; pencereden yalının bahçesi görünüyor.', 'feride_sarildi8'],
    [N, 'Feride fotoğrafı kayıkhane yolundan Nermin’e götürüyor. Dönünce gözleri kırmızı ama gülümsüyor: “Burnumuz aynıymış.”', 'foto_nermine8'],
    [N, 'Akşamüstü Salih bir taksiden iniyor. Elinde hastane poşeti, yüzünde inat.'],
    ['salih', 'Bıraktılar. Bırakmasalar da gelirdim.'],
    [N, 'Kulübeye girmeden kayıkhaneye gidiyor. Beyaz kayığın küreklerini yokluyor, ipini çekip bakıyor.'],
    ['salih', 'Kutudaki en eski kâğıdı çalmışlar. Leman Hanım’ın kâğıdı. Babamın bıraktığı yerde dururdu.'],
    ['salih', 'Bir şey diyeceğim. Bir şey ters giderse, on beşinde noter gelir de imzalanırsa... Kayığı hazırla. Nermin Hanım’ı köye götürürüm. Köydeki evin merdiveni yok.'],
    [N, 'Cebinden eski, pirinç bir cep feneri çıkarıp avucuna bırakıyor. İsmail’in feneri.']],
    ipucu: 'Kayık bir kaçış yolu. Hazır olması herkesi rahatlatır ama birinin vazgeçmesini de kolaylaştırır.',
    choices: [
      { t: '“Kayığı hazırlarım. Yakıtı, battaniyeyi, her şeyi.”', to: 'h4b', set: 'k8_kayik_hazir', guven: { salih: +1 },
        buyuk: 'Salih’in kayığını Nermin’i kaçırmak için hazırladın.' },
      { t: '“Kaçmayacağız Salih Usta. Bu sefer kalacağız.”', to: 'h4b', set: 'k8_kayik_yok', guven: { nermin: +1 },
        buyuk: 'Kayığı hazırlamadın. Kaçış yolu yok.' }] },

  h4b: { set: 'iskele', mood: 'gece', on: ['salih'], lines: [
    [N, 'Gece kayığın dibine iki battaniye, bir bidon yakıt, bir şişe su koyuyorsun. Salih ipleri kendi düğümüyle bağlıyor.', 'k8_kayik_hazir'],
    ['salih', 'Babam da Leman Hanım için böyle hazırlamıştı. Ben şimdi anlıyorum.', 'k8_kayik_hazir'],
    [N, 'Salih sana uzun uzun bakıyor. Sonra kayığın ipini çözmeden kayıkhanenin kapısını kapatıyor.', 'k8_kayik_yok'],
    ['salih', 'Kalacağız. Peki. Babam kaçırdı, ben sakladım. Sen kalırsın. Belki doğrusu budur.', 'k8_kayik_yok'],
    [N, 'İsmail’in pirinç feneri avucunda ağır. Camında eski bir çatlak var.']],
    next: 'h5' },

  h5: { set: 'bahce', mood: 'gece', on: ['nermin'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Güzel bir akşam.', y: 1, cevap: 'Akşam. Bunu unutmuşum.' }, { t: '(yanında dur)', y: 0 }, { t: 'Biri görebilir.', y: -1, cevap: 'Görsün. Bir kere görsünler.' }] }],
    lines: [
    [N, 'Alacakaranlıkta kayıkhanenin kapısı açılıyor. Nermin dışarı çıkıyor; gece yarısı değil, ilk kez akşam.'],
    ['nermin', 'Gökyüzü hâlâ mor. Otuz yıldır mor görmedim.'],
    [N, 'Gül ağacına yürüyor. Bir gonca açmak üzere; kasımda, inatla.'],
    ['nermin', 'Yarın mahkeme varmış. Zeynep Hanım beni istemiş.', 'k8_vekil_nermin'],
    ['nermin', 'Feride mahkemeye çıkacakmış. Halamın kızı. Ben de onun yerine bekleyeceğim, ilk kez biri benim yerime gidiyor.', 'k8_vekil_feride'],
    ['nermin', 'Kimse çıkmayacakmış. Sağ ol. Ben hazır değilim. Belki hiç olmayacağım.', 'k8_vekil_gizli']],
    ipucu: 'Nermin ilk kez ışıkta. Bu anı nasıl geçireceği, yarın kendine ne kadar güveneceğini değiştirir.',
    choices: [
      { t: 'Yanına yürü, goncaya birlikte bakın.', to: 'h6', set: 'alacakaranlik', guven: { nermin: +1 } },
      { t: 'Uzaktan izle. Bu an onun.', to: 'h6', set: 'kendi_basina', guven: { nermin: +1 } },
      { t: 'Salona koş, Feride’ye şarkıyı çaldır.', to: 'h6', set: 'sarki_calindi', guven: { feride: +1 } }] },

  h6: { set: 'yali', mood: 'gece', on: ['orhan'], lines: [
    [N, 'Yanında duruyorsun. Gonca rüzgârda sallanıyor. Nermin elini uzatıyor ama dokunmuyor.', 'alacakaranlik'],
    [N, 'Uzaktan izliyorsun. Nermin gül ağacının dibine oturuyor, başını gövdeye yaslıyor. Bir saat kalkmıyor.', 'kendi_basina'],
    [N, 'Feride salonda şarkıyı çalıyor. Pencere açık. Bahçede Nermin gözlerini kapatıp mırıldanıyor; son notayı o söylüyor.', 'sarki_calindi'],
    [N, 'Kapı çalıyor. Orhan, elinde bir klasör ve bir şerit metreyle.'],
    ['orhan', 'Teslim listesi. Noter on beşinde gelince eşyalar sayılacak. Piyano da listede; Tayfun Bey bir koleksiyoncuya satıyor.'],
    [N, 'Kâğıdın başlığı teknik, köşeli büyük harflerle yazılmış: “TESLİM TUTANAĞI.” R harfinin bacağı tıpkı tehdit notundaki gibi kırık.'],
    [N, 'Orhan şerit metreyi piyanonun yanına koymak için eğiliyor. Ayakkabısının ökçesinde küçük bir çentik var.']],
    ipucu: 'Bu adamın her şeyi bir yerde iz bırakıyor. Hangisini yakalayacağını sen seçersin.',
    choices: [
      { t: 'Islak bir bezle onun izini al, basamaktaki fotoğrafla karşılaştır.', to: 'h6b', set: 'ayakkabi_karsilasti', delil: 'ayakkabi', adim: 'g8_piyano.iz', guven: { sir: +1 } },
      { t: '“Şunu bir de el yazınızla yazar mısınız? Notere lazım.”', to: 'h6b', set: 'yazdirdi', guven: { sir: +1 } },
      { t: '“Liste bitti, Orhan Bey. Çıkın.”', to: 'h6b', set: 'orhani_kovdu8', guven: { salih: +1 } }] },

  h6b: { set: 'yali', mood: 'gece', on: ['orhan'], lines: [
    [N, 'Bezdeki iz ile fotoğraftaki iz yan yana: balık kılçığı, kırk beş numara, ökçe önünde çentik. Aynı.', 'ayakkabi_karsilasti'],
    [N, 'Orhan kalemi kulağından alıp büyük harflerle yazıyor: “PİYANO, 1 ADET.” Tehdit notunun harfleri.', 'yazdirdi'],
    ['orhan', 'Tabii. Ben de çıkıyordum zaten.', 'orhani_kovdu8'],
    [N, 'Orhan kapıdan çıkarken piyanoya bir kez bakıyor. Uzun, ölçer gibi.'],
    [N, 'Mimar gidince Feride’yle Kerem salonda kalıyor. Gece uzun.']],
    next: 'h7' },

  h7: { set: 'yali', mood: 'gece', on: ['feride', 'kerem'], lines: [
    [N, 'Feride pencerenin önünde, Kerem piyanonun yanında. İkisi de sana bakıyor; ikisi de bir şey söylemiyor.'],
    ['kerem', 'Annem tanık olacakmış. Bana telefonda “komisyonsuz da severim” dedi. Ne demekse.', 'nazan_tanik'],
    ['feride', 'Annemin fotoğrafını getirdin. Elimde tutmak... Neyse. Sağ ol.', 'nazana_feride'],
    ['feride', 'Yarın mahkemeye çıkacağım. Annemin adını söyleyeceğim. Leman.', 'k8_vekil_feride'],
    [N, 'Saat on bir. Bu evdeki son sakin gece olabilir.']],
    ipucu: 'Bu geceyi kimin yanında geçirdiğin, son gün kimin elini tutacağını değiştirebilir.',
    choices: [
      { t: 'Feride’yle terasa çık.', to: 'h7b', set: 'feride_teras', guven: { feride: +1 } },
      { t: 'Kerem’in yanına, piyanonun başına otur.', to: 'h7b', set: 'kerem_piyano', guven: { kerem: +1 } },
      { t: 'Üçünüze çay koy, mutfakta birlikte oturun.', to: 'h7b', set: 'uclu_sofra', guven: { feride: +1, kerem: +1, nermin: -1 } }] },

  h7b: { set: 'yali', mood: 'gece', on: ['feride', 'kerem'], lines: [
    [N, 'Terasta Feride’yle omuz omuza duruyorsunuz. Karşı kıyının ışıkları suda titriyor. Feride başını omzuna yaslıyor, sonra kaldırıyor, sonra yine yaslıyor.', 'feride_teras'],
    ['feride', 'Annem bana bu manzarayı hiç anlatmadı. Ama hep buraya bakardı.', 'feride_teras'],
    [N, 'Kerem tuşlara dokunuyor, çalamıyor. Elini tutup sessiz tuşa götürüyorsun. Birlikte basıyorsunuz. Ses yok; Kerem gülüyor.', 'kerem_piyano'],
    ['kerem', 'Karanlıktan korkmuyorum artık galiba. Burada değil.', 'kerem_piyano'],
    [N, 'Mutfakta üç bardak çay. Kerem şeker atıyor, Feride atmıyor. Bir süre kimse yalıyı konuşmuyor; Kerem’in annesini, Feride’nin çevirisini konuşuyorsunuz.', 'uclu_sofra'],
    [N, 'Saat on ikiye beş var. Nermin aşağıda, tezgâhın başında.']],
    next: 'h8' },

  h8: { set: 'yali', mood: 'gergin', on: ['feride', 'kerem'], son: true, lines: [
    [N, 'Gece yarısı. Aşağıdan yirmi bir vuruş geliyor; bu kez doğru aralıkla, Nermin’in eli.'],
    [N, 'Yirmi birinciden sonra hepiniz piyanoya bakıyorsunuz. Tuş inmiyor. Nota gelmiyor.'],
    [N, 'Kapağı kaldırıyorsun. Tel çekicin dibinden penseyle kesilmiş; S.H. levhasının çevresi bir bıçak ucuyla kazınmış. Levha yerinde, açılmamış. Ama biri denemiş.'],
    ['feride', 'Orhan. Az önce buradaydı. Şerit metreyle.'],
    [N, 'Aşağıdan, mahzenden, Nermin’in sesi geliyor; ilk kez bağırıyor: adını.']],
    gelecek: 'Yarın duruşma. Tel kesildi. Ve Nermin ilk kez bağırdı.' }
} };
