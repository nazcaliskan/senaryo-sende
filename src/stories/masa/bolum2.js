import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Mini dizi · Bölüm 2: "Kına Tepsisi"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Nişandan bir ay sonra. Sahte sevgililik sürüyor. Kına gecesi köşkün bahçesinde: çiftler yarışması, Toprak'ın sorusu,
// Nermin Teyze'nin defteri, bakkal yolu, iskelede kınalı bir peçete kayık, Ceren'le yüzleşme, kına yakma.
// Bölüm, Ceren'in hazırladığı gösteride peçete sözleşmesinin perdeye yansımasıyla (herkesin önünde ifşa) biter.
// Fotoğrafın altında, Deniz'in başparmağının altında kalan bir satır var: "Madde 4: Eğer biri..." (3. bölümde okunur).
//
// Mekânlar: oda (gelin odası, Nermin Teyze'nin odası), bahce (gece, fenerler; 'yali' ışığı), sokak (gece, bakkal yokuşu),
//   iskele (gece).
// Ölçerler: deniz, toprak, nermin.
// 1. bölümden okunan bayraklar: reddetti, madde_ask, madde_el, ezgi_biliyor, ezgi_guldu, organizator, omuz, ziyafet, flas,
//   foto_sil, toprak_poz.
// Bu bölümün bayrakları (3. bölüm kullanır):
//   hikaye_marti / hikaye_paris / hikaye_deniz      tanışma hikâyesi
//   dikkat / sakaci / toprak_yardim                 çiftler yarışmasında ilk cevap
//   toprak_soru / toprak_sir / toprak_ret           Toprak'ın "Neden?" sorusu
//   defter (+ defter_yazdi) / defter_kapali         Nermin Teyze'nin defteri (defter: 3. bölümde e_liste'nin kilidi)
//   kahve_sozu / ceket_geri / belki                 bakkal dönüşü, Toprak'ın kahve teklifi
//   kayik / ceren_soru / kural                      iskelede peçete kayık
//   cerene_soyledi / inkar / ceren_dost             Ceren'le yüzleşme
//   ezgi_evet / ezgi_bilmem / ezgi_hayir            Ezgi'nin "Onu seviyor musun?" sorusu
//   kina_deniz / kina_toprak / kina_kendin          avucuna kınayı kim sürdü

export const cast = {};

const B = 'yali'; // bahçede gece ışığı

export const bolum2 = {
  start: 'm2soguk',
  onceki: [
    ['Nermin Teyze mikrofonda bağırdı: “Yeğenimle Deniz birlikteymiş!”'],
    ['Peçete sözleşmesinin ilk maddesi: kimse kimseye âşık olmayacak.', 'madde_ask'],
    ['Peçete sözleşmesinin ilk maddesi: el ele tutuşmak serbest. Fazlası ekstra ücret.', 'madde_el'],
    ['Sahte sevgili olmayı reddettin. Deniz yine de bir taslak yazdı.', 'reddetti'],
    ['Yüzük kutusunu kapan martıya bir ad koydunuz: Necdet.', 'necdet'],
    ['Toprak bir kare çekti: sen, poz vermeden gülerken.', 'toprak_poz']],
  gorevler: [
    { id: 'm2_kina', ad: 'Kına gecesini atlat', alt: 'Bir aydır sahte sevgilisin. Bu gece kına: teyzeler, bir defter, bir eski sevgili ve kimin avucuna kına yakılacağı.',
      adimlar: [{ id: 'hikaye', ad: 'Tanışma hikâyesini kurtar' }, { id: 'renk', ad: 'Deniz’in rengini bil' }, { id: 'kese', ad: 'Kına kesesini bul' },
        { id: 'defter', ad: 'Teyzenin defterine bak' }, { id: 'deniz', ad: 'Deniz’le yazış' }, { id: 'ceren', ad: 'Ceren’e dürüst ol' }], gerek: 3,
      odul: { guven: { toprak: +1 }, not: 'Toprak bunu beğendi · ipucu: Nermin Teyze’nin defterinde herkesin bir sayfası var. Seninki de.' } }],
  nodes: {
    m2soguk: { set: 'bahce', mood: 'yali', soguk: true, lines: [
      [N, 'Gece. Gümüş bir tepside kına, etrafında mumlar. Bir türkü, yüz kişinin ağzında.'],
      [N, 'Teyzen tepsiyi tutuyor ve sana bakıyor. Avucunu uzatman gerekiyor.'],
      [N, 'Sağında biri, solunda biri. İkisi de bekliyor.'],
      [N, 'Bir ay önce bir peçeteye imza attın. Peçete hâlâ Deniz’in cebinde.']],
      next: 'k0' },

    // Mini oyun (ara): yarışmadan sonra kayıp kına kesesi.
    m2ara: { set: 'bahce', mood: 'yali', lines: [
      [N, 'Yarışmadan sonra Nermin Teyze ortalıkta koşturuyor: “Kına kesesi! Kim aldı kına kesesini?” Kına olmadan kına gecesi olmaz.']],
      ipucu: 'Halaydan önce herkes ellerini bir yere boşalttı. Saksılara, kapıya, kenarlara bak.',
      oyun: { tur: 'ara', soru: 'Nermin Teyze’nin kına kesesi nerede?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sol_saksi', ad: 'Soldaki saksı', t: 'Saksının dibinde yeşil kadife bir kese. İçinde kına. Biri halaya katılmak için ellerini boşaltmış.' },
          { yer: 'kapi', ad: 'Kapı', t: 'Kapının kulpunda kırmızı bir tül. Kına tepsisinin örtüsü. Rüzgâr mı taşımış, biri mi?' },
          { yer: 'sag_saksi', ad: 'Sağdaki saksı', t: 'Saksıya yaslanmış bir paket mum. Fenerlerin yedeği. Yarısı eksik, kına için ayrılmış.' },
          { yer: 'sacak', ad: 'Saçak', bos: true, t: 'Saçakta bir martı. Necdet mi? Değil. Bu daha şişman, daha az kibar.' },
          { yer: 'yol', ad: 'Çakıllı yol', bos: true, t: 'Çakılların arasında Hilmi Bey’in gözlüğü. Hilmi Bey halayın en başında, gözlüksüz, mutlu.' },
          { yer: 'sag_tarh', ad: 'Sağdaki tarh', bos: true, t: 'Tarhta bir kravat. Kimin olduğu birazdan belli olur. Belki hiç olmaz.' }],
        sonucMetni: { tamam: 'Kese, örtü, mumlar. Nermin Teyze hepsini kucaklıyor: “Sen bu ailenin gelinisin!” Kimin gelini, söylemiyor.', eksik: 'Nermin Teyze keseyi kendisi buluyor, kendi çantasında. Kimse şaşırmıyor.' } },
      choices: [
        { t: 'Kına kesesini buldun.', to: 'k2a', sonuc: 'tamam', adim: 'm2_kina.kese', guven: { nermin: +1 } },
        { t: 'Teyzene arama sırasında eşlik ettin.', to: 'k2a' }] },

    // Mini oyun (sohbet): bahçenin öbür ucundan Deniz yazıyor.
    m2mesaj: { set: 'bahce', mood: 'yali', lines: [
      [N, 'Merdivenden inerken telefon titriyor. Deniz. Aynı bahçede, yirmi adım ötede. Yine de yazıyor.']],
      ipucu: 'Deniz bahçenin öbür ucunda, kalabalığın ortasında. Ne yazdığın, gecenin kalanında yanına gelip gelmeyeceğini değiştirir.',
      oyun: { tur: 'sohbet', kim: 'deniz', soru: 'Bahçenin öbür ucundan Deniz yazıyor.', akis: [
        ['deniz', 'neredesin'],
        ['deniz', 'teyzen beni sağ taraftaki teyzelere tanıttı. damadımız dedi. hangi damat dedim. sus dedi'],
        { secenek: [
          { t: 'Damadımız mı? Terfi etmişsin.', y: 1, cevap: [['deniz', 'bir ayda. sözleşmede yoktu bu'], ['deniz', 'madde eklememiz lazım']] },
          { t: 'Geliyorum, dayan.', y: 0, cevap: [['deniz', 'dayanıyorum. bir teyze yanağımı sıktı']] },
          { t: 'Sen de “hangi damat” deme.', y: -1, cevap: [['deniz', 'haklısın. özür dilerim. rol bu']] }] },
        ['deniz', 'ceren bakıyor. üç dakikadır. ne yapayım'],
        { secenek: [
          { t: 'Hiçbir şey. Kendin ol.', y: 1, cevap: [['deniz', 'kendim olunca kayık katlıyorum'], ['deniz', 'şu an elimde bir peçete var. kayık olmak üzere']] },
          { t: 'El salla.', y: 0, cevap: [['deniz', 'salladım. o da salladı. şimdi ne olacak']] },
          { t: 'Bana bak, ona bakma.', y: 1, cevap: [['deniz', 'sen yoksun ki'], ['deniz', 'gel o zaman. bakacak birine ihtiyacım var']] }] },
        ['deniz', 'bir de annem sana kuğu verdi. o kuğuyu kimseye vermez'],
        { secenek: [
          { t: 'Kanadında bir not var: Sıkı tutma.', y: 1, cevap: [['deniz', 'annem'], ['deniz', 'annem böyle. bana da hep onu der']] },
          { t: 'Güzel bir kuğu.', y: 0 }] }],
      sonucMetni: { iyi: 'Son mesaj bir kayık resmi. Peçeteden. Eğri ama yüzüyor.', orta: 'Deniz “tamam” yazıyor. Sonra bir kayık emojisi.', kotu: 'Deniz yazmayı bırakıyor. Telefonun karanlık.' } },
      choices: [
        { t: 'Deniz’le yazıştın.', to: 'k5', sonuc: 'iyi', adim: 'm2_kina.deniz', guven: { deniz: +1 } },
        { t: 'Telefonu cebine koydun.', to: 'k5' }] },

    // Uzun, karşılıklı konuşma: kınadan önce damat Bora.
    m2bora: { set: 'bahce', mood: 'yali', on: ['bora'], tepki: [
      { satir: 3, secenekler: [{ t: 'Diyecek.', y: 1, cevap: 'Diyecek mi? Söz mü? Sen söz verme ama. Kimse söz vermesin.' }, { t: '(sus)', y: 0 }, { t: 'Belki demez.', y: -1, ifade: 'saskin', cevap: 'Bunu neden söyledin? Neden şimdi?' }] },
      { satir: 9, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Kırk kayık ciddi bir şeydir.' }, { t: '(kayıkları düşün)', y: 0 }, { t: 'Abartıyorsun.', y: -1, cevap: 'Saydım. Kırk bir. Biri bugün.' }] }],
      lines: [
      [N, 'Kına başlamadan Bora yanına geliyor. Kravatı gevşemiş, ceketinin cebinden bir kına kesesi sarkıyor.'],
      ['bora', 'Bana da yakacaklarmış. Serçe parmağıma. Annem öyle dedi. Ben üç gündür ellerime bakıyorum.'],
      [N, '“Korkma” diyorsun. “Kına acıtmaz.”'],
      ['bora', 'Kına değil. Ezgi. Yarın bana evet diyecek. Ya demezse?'],
      [N, 'Pencereden Ezgi el sallıyor. Bora el sallarken kesesini düşürüyor, yerden alıyor, yine düşürüyor.'],
      ['bora', 'Deniz sizi anlattı bana. Yani anlatmadı. Ama ben anladım. Kardeşimi tanırım.'],
      [N, '“Neyi anladın?” diyorsun. Sesin biraz fazla hızlı çıkıyor.'],
      ['bora', 'Bir şeyi kaybetmekten korktuğunu. O korkunca kayık katlar. Bir aydır masamda kırk kayık var.'],
      [N, 'Darbuka bir an susuyor, sonra yeniden başlıyor. Bora derin bir nefes alıyor, bırakamıyor.'],
      ['bora', 'Kırk kayık. Hepsi masamda. Ezgi “bunları ne yapacağız” diyor. Ben de bilmiyorum.'],
      [N, 'Nermin Teyze gümüş tepsiyi kaldırıyor. Mumlar yanıyor, herkes dönüyor.'],
      ['bora', 'Çabuk. Bir cümle. Ezgi yarın evet desin diye bu gece ne yapayım?']],
      ipucu: 'Bora senden bir tavsiye istiyor ama aslında Deniz’i soruyor. Cevabın, kardeşine ne anlatacağını değiştirebilir.',
      choices: [
        { t: '“Sorma. Yanında dur. Evet kendiliğinden gelir.”', to: 'm2bora2', set: 'm2_bora_dur' },
        { t: '“Kınayı bütün avucuna yak. Serçe parmağı az gelir.”', to: 'm2bora2', set: 'm2_bora_kina' },
        { t: '“Deniz’e sor. Kayıkları yüzdürmeyi o bilir.”', to: 'm2bora2', set: 'm2_bora_deniz', guven: { deniz: +1 } }] },

    m2bora2: { set: 'bahce', mood: 'yali', on: ['bora'], lines: [
      ['bora', 'Yanında dur. Tamam. Durabilirim. Durmak kolay. Değil mi? Kolay.', 'm2_bora_dur'],
      [N, 'Bora başını sallıyor ve pencereye bir adım atıyor. Ezgi bu sefer gülüyor.', 'm2_bora_dur'],
      ['bora', 'Bütün avucuma mı? Annem bayılır. Ezgi bayılır. Ben bayılırım. Yapıyorum.', 'm2_bora_kina'],
      [N, 'Bora keseyi açıp avucuna bakıyor, cesaret toplar gibi. Kesenin ağzından biraz kına yere dökülüyor.', 'm2_bora_kina'],
      ['bora', 'Deniz’e mi? O kendine soramıyor ki. Ama tamam. Sorarım. Sen de yanında ol ama.', 'm2_bora_deniz'],
      [N, 'Bora omzuna vurup kalabalığa dalıyor. Ceketinin cebinden kına kesesi yine sarkıyor.']],
      next: 'k8' },

    k0: { set: 'oda', bolum: 'Bölüm 2 · Kına Tepsisi', on: ['ezgi'], lines: [
      [N, 'Bu gece kına. Ve sen bir aydır Deniz’in sahte sevgilisisin; bütün aile de buna inanıyor.'],
      [N, 'Hatırlatayım: nişanda teyzenin mikrofonuna yakalandınız, Deniz’le bir peçeteye sözleşme yazdınız. Düğüne kadar sevgili rolü, sonra olgun ve medeni bir ayrılık.'],
      [N, 'Teyzenin aile grubuna attığı “Çiftimiz” fotoğrafı yüz on iki kalp aldı. Bu ailede düğün davetiyesi bile bu kadar ilgi görmedi.'],
      [N, 'Bir ay boyunca kurallara uydunuz, teyzenin yanında birbirinize “canım” dediniz. Deniz her seferinde “can” ile “ım” arasında bir es verdi. Teyzen heyecan sandı, düpedüz panikti.', '!reddetti'],
      [N, 'Bir ay boyunca imzalamadığın bir sözleşmeye uydun, teyzen her şeyi senin yerine imzaladı. Deniz her pazar “Bugün de sevgiliydik” diye yazdı. Sonuna gülen yüz koymadı.', 'reddetti'],
      [N, 'Her akşam dokuzda Deniz’den peçete fotoğrafı geldi. Bir uçak, bir kayık, bir yıldız, bir kere de küçük bir ev. Kuğu hiç gelmedi; demek kötü günü olmamış.'],
      [N, 'Bir akşam fotoğraf yerine mesaj düştü: “Peçete bulamadım. Kafede herkes kâğıt havlu kullanıyor. Bu da kayık sayılır mı?” Sayıldı, oy birliğiyle.'],
      [N, 'Köşkün üst katında gelin odası kıpkırmızı. Ezgi kadife bindallısıyla aynanın karşısında, başında yaldızlı duvak.'],
      ['ezgi', 'Bana bak. Gözümün içine bak. Bir aydır bana bir şey anlatmıyorsun. Ben senin kuzeninim. İlk aşkını ben bildim, ilk sınavını ben bildim, ilk saç kesimini ben yaptım.'],
      ['ezgi', 'Bu Deniz meselesi nereden çıktı? Nişan sabahı birbirinizi tanımıyordunuz. Öğlen sevgili oldunuz. Bu ne hız? Bora’yla ben üç yıl bekledim.'],
      [N, 'Ezgi o sabahı hâlâ anlatıyor. Yüzüklerin kaybolduğunu ondan saklamadın, “gerçeği söyleyen tek kişi sendin” diyor. O yüzden şimdi iki kat soruyor.', 'ezgi_biliyor'],
      [N, 'Ezgi o sabah onu nasıl güldürdüğünü hâlâ anlatıyor. “Sen beni güldürürken sağdıç merdivende ölüyordu, değil mi?” Gülüyor ama gözlerini kısıyor.', 'ezgi_guldu'],
      [N, 'Bir eli bindallının düğmeleriyle oynuyor, biri gevşemiş. Çocukken de heyecanlanınca düğme koparırdı.'],
      [N, 'Aşağıda biri mikrofonu deniyor: “Bir, iki, bir, iki.” Ceren’in sesi. Deniz’in eski sevgilisi, bu gecenin nedimesi. Ezgi göz devirmemek için ciddi çaba harcıyor.'],
      [N, 'Kapı çarpılarak açılıyor. Nermin Teyze elinde gümüş bir tepsiyle giriyor. Mumlar, lokumlar, kına hamuru, ve tepsinin kenarında altın simle iki isim: seninki ve Deniz’inki.'],
      ['nermin', 'Gördün mü? Ben söz verdim, ben yaptım. Gelinin tepsisi ayrı, bu da sizin. İnşallah seneye sizin kınanızı yakarız.'],
      ['ezgi', 'Anne, benim kınam bu gece. Biraz da benim tepsimden bahsetsek?'],
      ['nermin', 'Seninki tamam kızım, seninki bitti. Şimdi dinle yavrum. Bu gece herkes soracak: Nasıl tanıştınız? Martı hikâyesini anlatma, kimse inanmaz. Romantik bir şey söyle.'],
      [N, 'Teyzen ellerini dizine koyup jüri gibi bekliyor, Ezgi aynadan bakıyor. Ne anlatıyorsun?']],
      ipucu: 'Bu gece anlatacağın hikâye Deniz’in anlatacağıyla aynı olmayabilir. Kına gecesinde her söz bir mikrofona ulaşır.',
      choices: [
        { t: '“Bir martı yüzünden tanıştık. Gerçek bu, teyze.”', to: 'k0b', set: 'hikaye_marti', guven: { nermin: -1 }, toast: 'Nermin Teyze gözlerini tavana dikti.' },
        { t: '“Paris’te. Yağmur altında. Aynı şemsiyenin altında.”', to: 'k0b', set: 'hikaye_paris', adim: 'm2_kina.hikaye', guven: { nermin: +1 }, toast: 'Nermin Teyze ellerini çırptı.' },
        { t: '“Bunu Deniz anlatsın. Onun anlatışı daha güzel.”', to: 'k0b', set: 'hikaye_deniz', adim: 'm2_kina.hikaye', guven: { deniz: +1 } }] },

    k0b: { set: 'oda', on: ['ezgi'], lines: [
      [N, 'Nermin Teyze tepsiyi alıp çıkıyor. Kapı kapanınca odada yalnızca ikiniz ve aynanın içindeki ikiniz kalıyorsunuz; dört kişilik bir sessizlik.'],
      [N, 'Bindallının gevşek düğmesi sonunda kopuyor, halıya düşüp yuvarlanıyor ve yatağın altına giriyor. Ezgi bir an düğmenin gittiği yere bakıp gülmeye başlıyor, sonra gülüşü titriyor.'],
      ['ezgi', 'Biliyor musun, ben de korkuyorum. Bora’yı seviyorum ama yarın akşam evleniyorum ve hâlâ çoraplarını nereye attığını bilmiyorum.'],
      [N, 'Yatağın altına uzanıp düğmeyi buluyorsun. Şifonyerin çekmecesinde babaannenizden kalma bir iğne kutusu duruyor; içinde her renk iplik ve pirinç bir yüksük.'],
      [N, 'Ezgi’yi pencerenin önündeki tabureye oturtup düğmeyi dikmeye başlıyorsun. Kadife kalın, iğne zor geçiyor; Ezgi kımıldamadan duruyor, nefesini bile tutuyor.'],
      ['ezgi', 'Çocukken de böyle yapardın. Ben bir şey koparırdım, sen dikerdin. Annem hiç fark etmezdi.'],
      ['ezgi', 'Şimdi sen bir şey koparıyorsun gibi geliyor bana. Ve dikmiyorsun. Deniz’e nasıl baktığını gördüm. Geçen pazar, annemin çayında. O mutfaktayken sen kapıdan gözünü ayırmadın.'],
      [N, 'İğne parmağına batıyor ve küçük, kırmızı bir nokta beliriyor. Ezgi görmüyor, aynaya bakıyor; sen parmağını kadifeye sürmemeye dikkat ediyorsun, bu gece kan değil kına akacak.'],
      [N, 'Pencereden gelen rüzgâr duvağının ucunu kaldırıyor. Ezgi duvağı bir eliyle tutup öbür eliyle senin bileğini yakalıyor ve bırakmıyor.'],
      ['ezgi', 'Bir şey soracağım ve bana yalan söylemeyeceksin. Annemin yalanlarından birine ortak olabilirsin, umurumda değil. Ama bana söyleme. Onu seviyor musun?'],
      [N, 'Düğme yerinde; ipliği dişinle koparıyorsun. Aşağıdan darbukanın ilk vuruşları geliyor ve Ezgi aynadan, kıpırdamadan bekliyor.']],
      sure: 10,
      ipucu: 'Ezgi bu gece senin tek gerçek tanığın. Ona söylediğin, yarın düğünde onun kimin yanında duracağını belirler.',
      choices: [
        { t: '“Bilmiyorum, Ezgi. Gerçekten bilmiyorum.”', to: 'k1', set: 'ezgi_bilmem', varsayilan: true, toast: 'Ezgi elini omzuna koydu.' },
        { t: '“Evet. Galiba. Ama bu sözleşmede yazmıyor.”', to: 'k1', set: 'ezgi_evet', guven: { deniz: +1 } },
        { t: '“Hayır. Sadece annenden kurtulmak için.”', to: 'k1', set: 'ezgi_hayir', toast: 'Ezgi aynada kaşını kaldırdı. İnanmadı.' }] },

    k1: { set: 'bahce', mood: B, on: ['deniz', 'ceren', 'toprak'], lines: [
      [N, 'Teyzen martı lafını duyunca tepsiyi alıp kalkıyor. “Ben senin yerine anlatırım” diyor merdivenden inerken; ne anlatacağını bilmiyorsun, bu da çok daha korkutucu.', 'hikaye_marti'],
      [N, 'Paris hikâyesi merdivende büyüyor. Teyzen aşağı inene kadar üç kişiye anlatıyor. Her seferinde şemsiye büyüyor, yağmur şiddetleniyor, sonunda Eyfel Kulesi de olaya karışıyor.', 'hikaye_paris'],
      [N, 'Teyzen “Deniz anlatsın” cevabına önce kaşlarını çatıyor, sonra yumuşuyor: “Doğru, o anlatsın.” Deniz’in ne anlatacağını kimse bilmiyor; Deniz dahil.', 'hikaye_deniz'],
      [N, 'Köşkün bahçesi akşam bambaşka bir yer. Ağaçlara kırmızı fenerler asılmış, çimenlere minderler serilmiş, ortada pirinç bir mangalda közler parlıyor.'],
      [N, 'İki darbukacı kadın, bir def ve kimsenin çağırmadığı bir akordeoncu. Akordeoncu teyzenin uzaktan akrabası çıkıyor. Bu ailede davetsiz yoktur, habersiz akraba vardır.'],
      [N, 'Bahçe kapısında damat tarafı. Önde Bora, arkada amcalar, en arkada kocaman bir lokum tepsisiyle Deniz. Lacivert ceket, bu sefer dümdüz kravat.'],
      [N, 'Seni görünce adımları yavaşlıyor. Tepsiyi bir amcaya veriyor, sonra geri alıyor, sonra yine veriyor; nişandaki ceket meselesinin ikinci perdesi.'],
      [N, 'Bir amca dirsek atıyor, biri sırtına vuruyor. Deniz hepsinin arasından geçip sana geliyor ve içtimadaki asker gibi önünde duruyor.'],
      ['deniz', 'Merhaba. Can... ım. Canım. Merhaba canım.'],
      [N, 'Nermin Teyze yanınızdan geçerken bunu duyup elini kalbine bastırıyor ve Deniz’in kulakları kızarıyor. Yanında durunca ondan lavanta sabunu ve yeni ütülenmiş gömlek kokusu geliyor.'],
      ['deniz', 'Sana bir şey getirdim. Sevgili olarak bir şey getirmem gerekir diye düşündüm. Sözleşmeye uygun olsun.'],
      [N, 'Cebinden peçeteye sarılı bir şey çıkarıyor: yarım bir simit. “Nişandan beri cebinde yarım simit taşıdığını biliyorum” diyor, “öbür yarısı da sende olsun istedim.”'],
      [N, 'Simidin kenarında bir ısırık izi var. Deniz bunu fark ettiğini görünce başka tarafa bakıyor; belli ki yolda dayanamamış.'],
      [N, 'Simidin yarısını cebindeki öbür yarıya yaklaştırıyorsun. Bir ay önceki simit çoktan taşa dönmüş ama hâlâ cebinde; iki yarım birleşmiyor, Deniz yine de çok memnun.'],
      [N, 'O sırada darbuka susuyor ve ortadaki minderin üstüne kırmızı bir elbise, elinde bir mikrofon ve yüzünde nişandaki o gülümsemeyle Ceren çıkıyor.'],
      ['ceren', 'Sevgili misafirler! Gelinimizin kınasında küçük bir oyunumuz var. Adı: Çiftler Yarışması. Gelinle damadı zaten tanıyoruz. Bu gecenin yeni çiftini tanıyalım istedik!'],
      [N, 'Bütün bahçe size dönüyor. Spot yok ama Ceren’in bakışı yeterince parlak. İkinizi sırt sırta minderlere oturtup ellerinize birer küçük kara tahta ve tebeşir veriyorlar.'],
      [N, 'Nermin Teyze en öne bir minder çekiyor; yanına Ezgi’nin kayınvalidesi ve iki teyze. Jüri tamam. Akordeoncu nereden bildiği belirsiz bir yarışma programı müziğine giriyor.'],
      ['ceren', 'İlk soru sana. Sevgilinin en sevdiği renk ne?'],
      [N, 'Deniz’in sırtı seninkine değiyor ve hızlı nefes alışını hissediyorsun. Bahçenin kenarında Toprak makinesinin arkasından sana bakıyor, dudakları tek bir kelime söylüyor; tebeşir elinde, ne yazacaksın?']],
      ipucu: 'Ne kadar dikkat ettiğin ortaya çıkacak. Ya da kimin sana yardım ettiği.',
      choices: [
        { t: 'Yaz: “Lacivert.” Bütün ceketleri, bütün kravatları.', to: 'k2', set: 'dikkat', adim: 'm2_kina.renk', guven: { deniz: +1 } },
        { t: 'Yaz: “Martı grisi.” Bahçe gülsün, Ceren düşünsün.', to: 'k2', set: 'sakaci', toast: 'Akordeoncu bir nota bastı.' },
        { t: 'Toprak’ın dudaklarını oku ve onun söylediğini yaz', to: 'k2', set: 'toprak_yardim', guven: { toprak: +1 } }] },

    k2: { set: 'bahce', mood: B, on: ['deniz', 'ceren', 'nermin'], lines: [
      [N, 'Tahtanı kaldırıyorsun: “Lacivert.” Bahçe alkışlıyor, Ceren dudaklarını büzüyor. Deniz arkadan, yalnızca senin duyacağın bir sesle “Aslında yeşil” diyor, “ama artık lacivert olsun.”', 'dikkat'],
      [N, 'Tahtanı kaldırıyorsun: “Martı grisi.” Bahçe kahkahaya boğuluyor, Ceren gülmüyor; Deniz’in omuzları sırtında sarsılıyor, gülmemek için kendini zor tutuyor.', 'sakaci'],
      [N, 'Toprak’ın dudakları “yeşil” diyor, yazıyorsun. Deniz tahtana, sonra paçasının altından görünen yeşil çorabına bakıyor. “Bunu kimse bilmez” diyor, gözü Toprak’a kayıyor.', 'toprak_yardim'],
      ['ceren', 'Güzel. Şimdi Deniz’e soralım. Deniz, ikiniz nasıl tanıştınız?'],
      [N, 'Bütün bahçe sessiz. Nermin Teyze ağzını açıyor ve Ezgi dirseğiyle onu dürtüyor; dirsek, bu ailede en etkili sansür aracıdır.'],
      ['deniz', 'Bir martı yüzünden. Yüzükleri kaptı. Bu kişi martıyla pazarlık etti. O an anladım ki martıyla pazarlık edebilen biriyle karşılaşma ihtimali insanın hayatına bir kere gelir.', 'hikaye_marti'],
      [N, 'Nermin Teyze yüzünü avuçlarına gömüyor, ama bahçe alkışlıyor. Akordeoncu kısa ve şaşırtıcı derecede başarılı bir martı taklidi yapıyor.', 'hikaye_marti'],
      [N, 'Deniz “Bir martı yüzünden” diye başlıyor, Nermin Teyze fırlıyor: “Paris! Paris’te tanıştılar!” Deniz bozuntuya vermiyor: “Paris’te bir martı yüzünden. Seine kıyısında. Yüzüklerimi kaptı.” Ceren alkışlamıyor, telefonuna not alıyor.', 'hikaye_paris'],
      ['deniz', 'Hikâyeyi bana bıraktığına göre doğrusunu anlatayım. Bir sabah bir masa yanlıştı. Ben yanlış kişiye yanlış bir soru sordum. O kişi bana doğru bir cevap verdi. Sonrası çok uzun.', 'hikaye_deniz'],
      [N, 'Bahçe “Aaa” diyor ve Nermin Teyze mendilini gözlerine bastırıyor. Ceren hiçbir şey demiyor; Deniz’in sesindeki bir şeyi tanımış gibi bakıyor.', 'hikaye_deniz'],
      [N, 'Deniz en sevdiğin yemeği biliyor; tabağında bıraktığını değil, iki kez aldığını yazıyor. Sen onun doğum gününü bilmiyorsun. Deniz tahtasına yazıp arkadan uzatıyor. Kopya vermek de sevginin bir türü.'],
      [N, 'Sonra nişan sabahına dair bir soru geliyor ve Deniz “Hâlâ bana talimat veriyor” diye cevap veriyor. Bahçe gülüyor; sen gülmüyorsun, çünkü doğru.', 'organizator'],
      [N, 'Ceren “Sevgilinin seni ilk kez şaşırttığı an?” diye sorduğunda Deniz tahtaya bir lamba ve bir omuz çiziyor; sahil yolundaki o lamba. Kimse anlamıyor, sen anlıyorsun.', 'omuz'],
      [N, 'Ceren “Sevgilinin seni ilk kez şaşırttığı an?” diye sorduğunda Deniz tahtaya kırk küçük daire çiziyor; kırk simit. Kimse anlamıyor, sen anlıyorsun.', 'ziyafet'],
      [N, 'Ceren “Sevgilinin seni ilk kez şaşırttığı an?” diye sorduğunda Deniz tahtaya bir şapka çiziyor, sonra üstünü karalayıp yerine küçük bir kutu çiziyor.', 'flas'],
      [N, 'Bir ara Deniz sırtını sırtına daha sıkı yaslıyor. Bir sonraki soruyu beklerken parmakları minderin üstünde, seninkilerin bir karış yanında duruyor; tahtalar inip kalkıyor, ama parmaklar kımıldamıyor.'],
      [N, 'Ceren her cevaptan sonra tahtaları toplayıp bir kenara diziyor; sanki bir mahkemede delil topluyor.'],
      ['ceren', 'Son soruyu kına yakılırken soracağım. Merak edin. Şimdilik çiftimizi alkışlayalım!'],
      [N, 'Alkışlar arasında Ceren mikrofonu indirip doğrudan sana bakıyor. Sonra bahçenin kenarında bir dizüstü bilgisayarın başında oturan Toprak’a dönüyor; neden Toprak’a?']],
      next: 'm2ara' },

    k2a: { set: 'bahce', mood: B, on: ['deniz'], lines: [
      [N, 'Yarışma biter bitmez kalabalığın arasından ufak tefek, gümüş saçlı bir kadın çıkıyor; elindeki peçeteyi yürürken katlıyor. Kimin annesi olduğunu sormana gerek yok.'],
      [N, 'Deniz’in annesi Saadet Hanım; gözlükleri boynunda ince bir zincire bağlı. Seni tepeden tırnağa süzmüyor, yalnızca gözlerinin içine bakıyor; bu çok daha zor.'],
      [N, '“Martı hikâyesini Deniz bana anlattı” diyor, “üç kere, her seferinde biraz daha uzun.” Peçetenin son katını da yapıp sana uzatıyor: bir kuğu.'],
      [N, 'Kuğu kusursuz; boynu ince, kanatları açık. Deniz’in eğri kayıklarının yanında bir müze parçası gibi duruyor.'],
      [N, '“Ben kötü günlerde kuğu yaparım” diyor Saadet Hanım. “Bu iyi bir gün. Ama oğlum bir aydır bana kuğu nasıl yapılır diye soruyor. Kötü bir gün mü geliyor, bilmiyorum.”'],
      [N, 'Deniz yanınıza gelip annesini görünce duruyor ve on yaşında bir çocuğun sesiyle “Anne” diyor. Saadet Hanım oğlunun yanağına sevgiyle bir kez vuruyor, sonra yine sana dönüyor.'],
      [N, '“Bu çocuk her şeyi kaybeder. Anahtarını, şemsiyesini, bir keresinde arabasını. Ama bir şeyi sevdi mi, kaybetmemek için kendini paralar. O zaman da kaybeder, çünkü çok sıkı tutar.”'],
      [N, 'Deniz kulaklarına kadar kızarıp “Anne, lütfen” diyor. Saadet Hanım gülümseyip kalabalığa karışıyor; giderken dönüp sana bir kez daha, bir şeyi tartar gibi bakıyor.'],
      ['deniz', 'Özür dilerim. Annem herkese böyle şeyler söyler. Yani söylemez. Sadece sana söyledi. Neden söylediğini bilmiyorum.'],
      [N, 'Elindeki kuğuya bakıyorsun. Kanadının içinde kurşun kalemle minicik bir not var: “Sıkı tutma.” Kime yazılmış?']],
      next: 'k2b' },

    k2b: { set: 'bahce', mood: B, on: ['deniz', 'nermin', 'ceren'], lines: [
      [N, 'Halay başlamadan önce bahçe kapısında elinde bir buket, koltuğunun altında kocaman bir karton kutuyla kravatlı biri beliriyor: mimar.'],
      [N, 'Nermin Teyze ona nişanda “Kravatınızı çıkarabilirsiniz” demişti, ama mimar davetin yalnızca ilk kısmını hatırlamış: “Kınaya gelin.” Seçici hafıza, mimarlıkta önemli bir yetenek olmalı.'],
      [N, 'Kutudan köşkün kartondan bir maketi çıkıyor: pencereler, balkon, iskele, hatta iskelenin ucundaki demir baba. Babanın üstünde minicik, kâğıttan bir martı duruyor.'],
      [N, 'Mimar maketi gelinle damada hediye ediyor ve bahçe hayranlıkla etrafını sarıyor. Sonra mimar buketi alıp gözleriyle birini arıyor ve seni buluyor.'],
      [N, 'Nermin Teyze araya girip mimarın kolundan tutuyor ve onu başka bir yöne, Ceren’e doğru çeviriyor. “Plan C’ye geçtik oğlum” diyor fısıltıyla; fısıltısı akordeondan yüksek.'],
      [N, 'Ceren mimara, mimar Ceren’e bakıyor. Ceren buketi alıp nazikçe teşekkür ediyor, sonra bir masanın üstüne bırakıp bakışlarını yine size çeviriyor.'],
      [N, 'Deniz bütün bunları seninle birlikte izliyor. Mimarın buketini gördüğü anda elini, tutmadan, yalnızca senin elinin yanına koymuştu; buket Ceren’e gidince elini geri çekiyor.'],
      ['deniz', 'Maket güzelmiş. Martıyı bile koymuş. Necdet’i tanıyor mu acaba?', 'necdet'],
      ['deniz', 'Maket güzelmiş. Martıyı bile koymuş. Demek ki o martı artık bu köşkün bir parçası.', '!necdet'],
      [N, 'Bora yanınıza gelip kolunu Deniz’in omzuna atıyor; Ezgi’nin kınası onu da duygulandırmış, gözleri hafif kızarık. “Kardeşim” diyor, “sen mutlu musun? Gerçekten?”'],
      [N, 'Deniz cevap vermeden önce sana bakıyor ve Bora bunu görüyor. Bir şey demeden kolunu çekip gülümseyerek halaya katılıyor.'],
      [N, 'Kına başlamadan inmesi yasak olan Ezgi pencereden bahçeye bakıyor. Seninle göz göze gelince iki parmağını önce kendi gözlerine, sonra sana doğru çeviriyor: seni izliyorum.', 'ezgi_evet'],
      [N, 'Ezgi pencereden bahçeye bakıyor ve seninle göz göze gelince başını hafifçe yana yatırıyor; düğmeyi dikerken söylediğin cevabı hâlâ tartıyor.', '!ezgi_evet'],
      [N, 'Darbuka hızlanıyor, halay bahçeyi baştan başa kaplıyor. Deniz mendili alıp başa geçiyor, sen kenarda kalıyorsun. Elinde gümüş bir yansıtıcıyla biri yaklaşıyor. Tahmin et kim.']],
      next: 'k3' },

    k3: { set: 'bahce', mood: B, on: ['toprak'], lines: [
      [N, 'Toprak; fötrü bu gece biraz geriye itilmiş, alnında fenerlerin kırmızı ışığı. Yansıtıcıyı bir kalkan gibi önünde tutuyor.'],
      ['toprak', 'Bir yardıma ihtiyacım var. Gelinin yüzüne ışık lazım. Bunu tutar mısın? Şu açıyla. Biraz daha. Tamam, orada.'],
      [N, 'Yansıtıcıyı tutuyorsun ve fenerlerin ışığı gümüşe çarpıp Ezgi’nin yüzüne düşüyor. Ezgi bir an parlıyor, sonra halayın içinde kayboluyor.'],
      [N, 'Toprak çekmiyor; makinesini indirip yansıtıcının ardındaki sana bakıyor. Fötrünün altında bir şey değişmiş, nişandaki o rahatlık yok.'],
      ['toprak', 'Bir ay boyunca ikinizi çektim. Nişan, aile yemekleri, Nermin Teyze’nin her pazar düzenlediği “çiftimize çay” buluşmaları. Biliyor musun, objektif yalan söylemez.'],
      ['toprak', 'İkiniz yan yana durduğunuzda iki kişi değil, iki ayrı kadraj gibisiniz. Biri bakıyor, öbürü bakmıyor. Hiçbir zaman aynı anda.'],
      [N, 'Bunu söylerken gülümsemiyor. Bir fotoğrafçının bir ışığı tarif ettiği gibi söylüyor; sade ve kesin.'],
      ['toprak', 'Nişan sabahı sırrını tutacağımı söylemiştim. Tuttum. Organizasyondakiler hâlâ seni yeni bir eleman sanıyor. Biri iş teklif etmeyi düşünüyormuş.', 'organizator'],
      ['toprak', 'O sabah oturma planına bakarken çektiğim kareyi silmemi istemiştin. Bir makinede sildim. Öbüründe film vardı. Banyodan çıktı. Rulonun en iyi karesi.', 'foto_sil'],
      ['toprak', 'Nişan sabahı bana gerçek bir gülüş vermiştin. O kare şimdi stüdyomun duvarında asılı. Hiçbir müşteriye göstermedim. Soran olursa “Bir sır” diyorum.', 'toprak_poz'],
      ['toprak', 'Bir de Nermin Teyze’nin bana yazdığı bir not vardı, hatırlıyor musun? Ne yazdığını söylememiştim. Söyleyeyim: “Kınada yeğenimi çek. Çok çek. Plan B.”'],
      [N, 'Yansıtıcı elinde kayıyor ve ışık Ezgi’nin yüzünden düşüp bir amcanın parlak kafasına sıçrıyor. Amca gözlerini kırpıştırıp gökyüzüne bakıyor; bir mucize bekliyor olmalı.'],
      [N, 'Toprak bunu gülerek söylemiyor; fötrünü çıkarıp elinde çeviriyor. Şapkasız hâli daha genç ve alnında şapkanın bıraktığı ince bir iz var.'],
      ['toprak', 'Ben kimsenin planı olmak istemem. A da olmaz, B de. Ama bu gece sana bir soru soracağım ve cevabı sözleşmende yazmıyor.'],
      [N, 'Halay bahçenin öbür ucunda dönüyor ve başında Deniz mendil sallıyor; yanlış yöne sallıyor ama kimse söylemiyor. Bir an göz göze geliyorsunuz, sonra halay onu döndürüp götürüyor.'],
      [N, 'Halaydan biri sizi işaret ediyor: Masa 7’nin dişçisi. Kınaya nasıl geldiğini kimse bilmiyor; mendilini Toprak’a doğru sallayıp “Fotoğrafçı, beni de çek!” diye bağırıyor ve Toprak duymuyor.'],
      [N, 'Yansıtıcının gümüşünde kendi yüzünü kıvrılmış ve küçülmüş görüyorsun; Toprak’ın yüzü de yanında. İkisi aynı yüzeyde, aynı anda.'],
      ['toprak', 'Neden? Neden bu sahte şeyi yapıyorsun? Teyzen için mi, onun için mi, yoksa kendin için mi?']],
      ipucu: 'Toprak ilk kez objektifin arkasından çıkıyor. Ona ne kadar kapı açarsan, o kadar içeri girecek.',
      choices: [
        { t: '“Bilmiyorum. Bir ay önce biliyordum.”', to: 'k4', set: 'toprak_soru', guven: { toprak: +1 } },
        { t: '“Sırrımızı tut, Toprak. Kına bitene kadar. Sonra her şeyi anlatırım.”', to: 'k4', set: 'toprak_sir', toast: 'Toprak başını salladı. Bir kez.' },
        { t: '“Benim bir sevgilim var. Sahte de olsa.”', to: 'k4', set: 'toprak_ret', guven: { deniz: +1, toprak: -1 } }] },

    k4: { set: 'oda', on: [], lines: [
      [N, 'Toprak bir süre susuyor, sonra makinesini yeniden kaldırıyor ve bu sefer seni değil, kalabalığı çekiyor. Sırtı sana dönük ve omuzları biraz hafiflemiş gibi.', 'toprak_soru'],
      [N, 'Toprak “Tamam” diyor. Yansıtıcıyı elinden alırken parmakları seninkilere değiyor ve çekmiyor. “Kına bitene kadar” diyor, “saatime bakıyorum.”', 'toprak_sir'],
      [N, 'Toprak gülümsüyor; acı bir gülümseme değil, bir kareyi kaçırmış ama bir sonrakini bekleyen birinin gülümsemesi. “Sahte de olsa” diye tekrarlıyor, “not ettim.”', 'toprak_ret'],
      [N, 'Nermin Teyze bahçenin öbür ucundan sana el sallıyor: “Yavrum, yukarıdan mum getir! Yedek mumlar benim odamda, çantamın yanında!”'],
      [N, 'Köşkün üst katında, Nermin Teyze’nin kına gecesi için hazırlandığı odadasın. Yatağın üstünde üç kıyafet, şifonyerin üstünde bir ordu dolusu saç tokası, sandalyenin üstünde rugan çanta.'],
      [N, 'Odada menekşe parfümü kokuyor; nişandaki pembe notun kokusu. Aynanın kenarına fotoğraflar sıkıştırılmış: Ezgi’nin bebekliği, Ezgi’nin diploması ve geçen ayki “Çiftimiz” fotoğrafı.'],
      [N, 'Mum kutusu çantanın hemen yanında. Kutuyu alırken dirseğin çantaya çarpıyor, çanta devriliyor ve içinden bir şey kayıp halının üstüne düşüyor.'],
      [N, 'Kalın, köşeleri kıvrılmış, bordo kapaklı bir defter; nişanda çantanın fermuarından gördüğün defter. Düşerken ortasından açılmış.'],
      [N, 'Açık sayfada yuvarlak, süslü bir el yazısı var; pembe kâğıttaki notun el yazısı. Sayfanın başında bir isim: Deniz.'],
      [N, 'İsmin altında bir liste: “Burç: Yengeç. Meslek: haritacı, eli ayağı düzgün. Annesi: peçeteden kuğu yapar, iyi aile. Kusuru: her şeyi kaybeder. Çözüm: kaybettiğini yeğenimle aratmak.” İstihbarat dosyası bu kadar titiz olmaz.'],
      [N, 'Sayfanın en altında kırmızı kalemle: “Nişan günü. Yüzükleri ben alırım. Kutuyu iskeleye koyarım. Martı?” Yani yüzük kaybolması teyzenin planıymış. Martıyı hesaba katmamış, sonradan soru işaretiyle eklemiş.'],
      [N, 'Sonraki sayfanın köşesi kıvrılmış ve o köşede, aynı kırmızı kalemle, senin adın yazıyor; altı kalın kalın çizilmiş.'],
      [N, 'Sayfanın kenarına küçük bir fotoğraf yapıştırılmış: Deniz, nişan sabahı, masaların altında, iki dizinin üstünde. Bu fotoğrafı da biri çekmiş; teyzen kimden almış?'],
      [N, 'Merdivenlerde ağır, kararlı, topuklu ayak sesleri; Nermin Teyze’nin ayak sesleri. Kapıya beş basamak var. Dört.']],
      ipucu: 'Teyzenin defteri bir haritadır. Okursan nereye gittiğini bilirsin; ama haritayı okuyan bir daha eskisi gibi yürüyemez.',
      choices: [
        { t: 'Sayfayı çevir ve kendi sayfanı oku', to: 'k4b', set: 'defter', adim: 'm2_kina.defter', guven: { nermin: -1 }, toast: 'Merdivendeki ayak sesleri hızlandı.' },
        { t: 'Sayfanı oku ve teyzenin kalemiyle bir satır ekle: “Plan B: Gerek yok.”', to: 'k4b', set: ['defter', 'defter_yazdi'], adim: 'm2_kina.defter', guven: { deniz: +1 } },
        { t: 'Defteri okumadan kapat, çantaya koy. Teyzen girince ona sarıl.', to: 'k4b', set: 'defter_kapali', guven: { nermin: +1 } }] },

    k4b: { set: 'oda', on: ['nermin'], lines: [
      [N, 'Sayfayı çeviriyorsun, kendi sayfan: “Burç: uyuyor. Kusuru: fazla dürüst, ya da fazla yalancı, karar veremedim. Plan A: Deniz. Plan B: Toprak. Plan C: mimar, ama kravatsız.”', 'defter'],
      [N, 'Teyzenin kalemini alıp sayfanın en altına yazıyorsun: “Plan B: Gerek yok.” Mürekkep teyzeninkiyle aynı renk; fark edilmeyebilir, ya da hemen fark edilir.', 'defter_yazdi'],
      [N, 'Defteri kapatıp çantaya geri koyuyorsun ve kapı açıldığında teyzene sarılıyorsun. Teyzen önce şaşırıyor, sonra sana öyle sıkı sarılıyor ki topuzundan bir toka düşüyor.', 'defter_kapali'],
      [N, 'Sayfanın arkasında bir isim daha var: Ceren. Yanında tek bir kelime: “Bekliyor.” Kimi beklediği yazmıyor; belki de herkes biliyor.', 'defter'],
      [N, 'Kapı açılıyor ve Nermin Teyze eşikte nefes nefese duruyor. Gözleri önce mum kutusuna, sonra çantaya, sonra sana gidiyor; bir şey soracak gibi oluyor, sormuyor.', '!defter_kapali'],
      [N, 'Teyzen aynanın önündeki tabureye çöküp ayakkabılarından birini çıkarıyor ve ayak bileğini ovuyor. Bütün gece ayakta kalmış, topuzu bir milim yana kaymış; komutanın da yorulduğu olur.'],
      ['nermin', 'Biliyor musun yavrum, ben de bir düğünde yanlış masaya oturdum. Bin dokuz yüz seksen dokuz. Kuzenimin düğünü. Masa 12. Benim yerim Masa 4’tü.'],
      ['nermin', 'Masa 12’de bir adam vardı. Önündeki peçeteyle bir türlü baş edemiyordu. Rüzgâr alıp götürüyordu, o kovalıyordu. Ben de peçetesini çatalla tabağa tutturdum. Enişten işte.'],
      [N, 'Aynadaki fotoğraflardan biri: sararmış, siyah beyaz bir düğün karesi. Gür topuzlu genç bir kadın, yanında şaşkın bakışlı zayıf bir adam, aralarında bir masa numarası: 12.'],
      ['nermin', 'Otuz bir yıl evli kaldık. Rahmetli her yemekte peçetesini çatalın altına koyardı. Ben görmeyeyim diye. Ben hep gördüm.'],
      [N, 'Bunu söylerken sesi değişmiyor; yalnızca ayak bileğini ovan eli bir an duruyor.'],
      ['nermin', 'Ezgi’yi de ben oturttum Bora’nın yanına. Bir bayram yemeğinde. Bora üç sene sonra teşekkür etti. Erkekler geç anlar. Kadınlar da. Herkes geç anlar yavrum.'],
      ['nermin', 'Herkes beni çöpçatan sanıyor. Ben çöpçatan değilim yavrum. Ben sadece insanları yanlış masaya oturtuyorum. Gerisini masa yapıyor.'],
      ['nermin', 'Mumları buldun mu? Aferin. Şimdi bir iş daha var. Kına bitti, bakkala gidilecek. Deniz’in eli kınalı, damat tarafı gidemez. Toprak oğlum gider. Sen de yanında git, yolu göster.'],
      [N, 'Bunu söylerken gözlerinin içi gülüyor. Plan B’nin sahaya sürüldüğünü anlamak için defteri okumuş olmak gerekmiyor.'],
      [N, 'Ayakkabısını giyip topuzunu düzeltiyor, sana asker selamı ciddiyetinde bir göz kırpıyor. Bakkal yokuşu seni bekliyor. Teyzen de ne haberle döneceğini.']],
      next: 'm2mesaj' },

    k5: { set: 'sokak', on: ['toprak'], lines: [
      [N, 'Gece, yokuş aşağı dar bir sokak. Sarı lambalar, kapı önünde uyuyan iki kedi. Köşedeki bakkal kına gecesi diye açık.'],
      [N, 'Kedilerden biri başını kaldırıp yine uyuyor. Bir pencerede televizyonun mavi ışığı. Gece yarısına iki saat var.'],
      [N, 'Toprak yanında yürüyor; makineleri bu sefer boynunda değil, köşkte bırakmış, elleri ceplerinde. Makinesiz hâli tuhaf, bir şeyi eksik gibi.'],
      ['toprak', 'Makinesiz yürümeyi unutmuşum. Normalde her köşede bir kare görürüm. Şimdi sadece köşe görüyorum.'],
      [N, 'Yokuşun dibinde bir apartman kapısında tespih çeken yaşlı bir adam size bakıp “Kına mı var?” diye soruyor. “Var” diyorsunuz; “Allah tamamına erdirsin” diyor, kimin tamamına, söylemiyor.'],
      [N, 'İki paket kına, bir kutu lokum, bir paket mum. Bakkal amca “Düğün sizin mi?” diyor, ikiniz aynı anda “Hayır!” diyorsunuz. Biraz fazla aynı anda.'],
      [N, 'Bakkal gözlüğünü indiriyor: “Aynı anda hayır diyenler genelde evet der.” Para üstüyle iki leblebi şekeri sıkıştırıyor. Mahalle bakkalı aynı zamanda mahalle filozofudur.'],
      [N, 'Dönüşte Boğaz’dan, insanın ensesine yapışan bir rüzgâr çıkıyor. Üşüdüğünü belli etmiyorsun, ama Toprak fark ediyor.'],
      [N, 'Ceketini çıkarıp omzuna koyuyor; ceket sıcak, içinden film kutusu ve limon kolonyası kokusu geliyor. Cebinde sert, yuvarlak bir şey var: bir objektif kapağı.'],
      ['toprak', 'Babam da fotoğrafçıydı. İzmir’de, Kemeraltı’nda küçük bir stüdyo. Bana tek bir şey öğretti: insanlar fotoğrafa bakarken kendilerini değil, kendilerine bakanı ararlar.'],
      [N, 'Yokuşun yarısında, lambanın altında bir an duruyor ve fötrünü çıkarıp elinde tutuyor. Rüzgâr saçlarını dağıtıyor; düzeltmiyor.'],
      ['toprak', 'Sana bir şey söyleyeceğim ve sonra hiçbir şey olmamış gibi yokuşu çıkacağız. Bu düğün bittiğinde, sözleşmen bittiğinde, bir kahve içelim. Ben çekmeyeyim, sen poz verme. Sadece kahve.'],
      [N, 'Yokuşun başında köşkün fenerleri görünüyor. Bahçe kapısında kınalı ellerini önünde tutmuş, lacivert ceketli biri duruyor ve bakışları omzundaki cekette. Toprak’a ne diyeceksin?']],
      ipucu: 'Bahçe kapısındaki göz her şeyi görüyor ama hiçbir şeyi duymuyor. Söylediğin cümleyle omzundaki ceket aynı hikâyeyi anlatmayabilir.',
      choices: [
        { t: '“Bir kahve. Söz.”', to: 'k6', set: 'kahve_sozu', guven: { toprak: +1 } },
        { t: 'Ceketi omzundan alıp geri ver: “Sözleşmem bitmeden olmaz.”', to: 'k6', set: 'ceket_geri', guven: { deniz: +1 } },
        { t: '“Belki.” De ve ceketi omzunda tutarak yokuşu çık.', to: 'k6', set: 'belki', guven: { toprak: +1, deniz: -1 }, toast: 'Bahçe kapısındaki kınalı eller yumruk oldu.' }] },

    k6: { set: 'iskele', on: ['deniz'], lines: [
      [N, 'Toprak’ın yüzü aydınlanıyor; makinesi olsa bu anı çekerdi. Yokuşun geri kalanını ceket omzunda, sessizce çıkıyorsunuz.', 'kahve_sozu'],
      [N, 'Ceketi geri veriyorsun ve Toprak katlayıp koluna atıyor. “Sözleşmelere saygım var” diyor, “bitiş tarihlerine daha çok.”', 'ceket_geri'],
      [N, '“Belki” diyorsun ve Toprak bu kelimeyi bir hediye gibi alıyor. Ceket omzunda kalıyor.', 'belki'],
      [N, 'Bahçe kapısına vardığınızda Deniz poşetleri Toprak’ın elinden alıp teşekkür ediyor; çok kibar, ama kibarlığı buz gibi.'],
      ['deniz', 'Canım, bir dakika gelir misin? İskeleye. Bir şey göstereceğim.'],
      [N, '“Canım” derken bu sefer hiç es vermiyor ve etrafta teyzen yok; Madde 2’ye açıkça aykırı.', '!reddetti'],
      [N, 'İskele gece bambaşka bir yer; tahtalar ıslak, Boğaz’ın karşı yakası ışık ışık. Köşkten darbukanın sesi geliyor ama uzaktan, sanki başka birinin düğünü.'],
      [N, 'Deniz iskelenin ucuna, nişan sabahı martının durduğu demir babaya kadar yürüyor ve kınalı avuçlarını açıp bakıyor; kına turuncu, ortası koyu.'],
      ['deniz', 'Sözleşmede onunla ilgili bir madde yoktu. Fotoğrafçıyla. Yani onun ceketiyle. Yok. Kontrol ettim. Üç kere.'],
      ['deniz', 'Ben kıskanmıyorum. Kıskanamam. Madde bir: kimse kimseye âşık olmayacak. Kıskançlık da bunun alt maddesi sayılır, değil mi?', 'madde_ask'],
      ['deniz', 'Ben kıskanmıyorum. Ama madde birde el ele tutuşmak serbestti, fazlası ücretliydi. Ceket ne sayılıyor? Fazlası mı? Kaç para?', 'madde_el'],
      ['deniz', 'Ben kıskanmıyorum. Zaten sen hiçbir şey imzalamadın. Kıskanmaya hakkım bile yok. Bunu da kendime yazdım. Taslağa.', 'reddetti'],
      [N, 'Cebinden bir peçete çıkarıp kınalı parmaklarıyla katlamaya başlıyor ve parmakları peçetede turuncu izler bırakıyor. Ortaya kenarları biraz eğri bir kayık çıkıyor.'],
      [N, 'Sesi alçak. Tahtaların arasında su şıpırdıyor, uzakta bir balıkçı motoru öksürüp susuyor; Deniz’in kınalı parmakları peçetenin son katını düzeltiyor.'],
      [N, 'Ona doğru bir adım atıyorsun ve tahta gıcırdıyor. Deniz başını kaldırıyor; aranızda bir kol boyu mesafe kalıyor, iskelede bundan fazla yer zaten yok.'],
      ['deniz', 'Bir şey söyleyeceğim ve gülmeyeceksin. Bu bir ayda her sabah aynı yoldan işe gittim. Otuz bir sabah. Bir kere bile kaybolmadım. Hayatımda ilk kez.'],
      ['deniz', 'Bir ay boyunca her akşam sana bir peçete yolladım. Hiç sormadın neden diye. Annem kötü günlerde kuğu yapardı. Ben iyi günlerde kayık yapıyorum. Bir ay boyunca hep kayık yaptım. Fark ettin mi?'],
      [N, 'Bir an kayığı kendine saklayacak gibi duruyor, kınalı parmakları peçetenin ucunda. Sonra derin bir nefes alıyor; nişan sabahı martıya bakarken aldığı nefes.'],
      [N, 'Kayığı sana uzatıyor; ay ışığı peçetenin üstünde, kınanın turuncusu kenarlarında. Köşkten Ceren’in mikrofonda birini arayan sesi geliyor; seni mi, onu mu?']],
      ipucu: 'Bu iskelede bir şeyi suya bırakmak bir söz gibidir. Bir şeyi geri çevirmek de.',
      choices: [
        { t: 'Kayığı birlikte suya bırakın', to: 'k7', set: 'kayik', guven: { deniz: +1 } },
        { t: '“Ceren’i anlat. Neden ayrıldınız?”', to: 'k7', set: 'ceren_soru', toast: 'Deniz uzun bir nefes aldı.' },
        { t: 'Kayığı cebine koy: “Kurallar, Deniz. Madde bir.”', to: 'k7', set: 'kural', guven: { deniz: -1 } }] },

    k7: { set: 'bahce', mood: B, on: ['ceren'], lines: [
      [N, 'Kayığı ikiniz birden suya bırakıyorsunuz. Bir an duruyor, sonra akıntı onu iskelenin altına alıyor. Deniz bir şey diyecek gibi oluyor.', 'kayik'],
      [N, 'Ama tam o anda köşkten Nermin Teyze’nin sesi yükseliyor: “Kına yakılıyor! Neredesiniz?” Deniz’in nefesi yarıda kalıyor; cümlesi de.', 'kayik'],
      [N, 'Deniz uzun uzun suya bakıyor. “Ceren beni doğum gününü unuttum diye bıraktı. İki kere. Ama asıl sebep o değil. Ben hep bir şey kaybedecek biri gibi yaşadım, o da hep kaybetmemi bekledi. Sonra yoruldu.”', 'ceren_soru'],
      [N, '“Şimdi geri dönmek istiyor gibi” diye ekliyor, “sen geldin diye. Sahip olmadığı bir şeyi kaybetmekten korkuyor.” Bunu söylerken sana bakmıyor.', 'ceren_soru'],
      [N, 'Kayığı cebine koyuyorsun. Deniz “Haklısın” diyip kınalı ellerini ceplerine sokuyor; ceketinin içi turuncuya boyanıyor ve fark etmiyor.', 'kural'],
      [N, 'Bahçeye dönüyorsunuz; kına yakma için her şey hazır. Ortada başında kırmızı duvakla gelin, çevresinde mum tutan kadınlar ve ağır, tatlı bir türkü.'],
      [N, 'Bahçenin bir köşesine beyaz bir perde gerilmiş, önünde bir projektör ve projektörün yanında Toprak’ın dizüstü bilgisayarı. Toprak orada değil; Ezgi’nin yüzüne ışık tutuyor.'],
      [N, 'Bilgisayarın başında Ceren ekrana bakıyor; bir dosya açıyor, kapatıyor, yine açıyor.'],
      [N, 'Seni görünce bilgisayarı yarıya kadar kapatıp sana doğru yürüyor. Elinde mikrofon yok; ilk kez baş başa konuşacaksınız.'],
      ['ceren', 'Gelinin hikâyesini anlatan bir gösteri hazırladım. Nişandaki bütün fotoğraflar. Toprak bana bütün dosyaları verdi. Bütün dosyaları.'],
      ['ceren', 'Bir tanesinde bir peçete var. Siyah beyaz. Çok güzel çekilmiş. Netlik mükemmel. Üstündeki her harfi okuyabiliyorsun.'],
      [N, 'Gülümsemiyor; nişandaki gülümseme bu gece hiç yok. Saçlarını kulağının arkasına atıyor ve parmakları titriyor.'],
      [N, 'Kırmızı elbisesinin eteğinde nişanda döktüğü limonatanın lekesi duruyor; kurutmuş ama çıkarmamış. Elbiseyi bu gece yine giymiş.'],
      ['ceren', 'Biliyor musun, bir ay boyunca her pazar onun yeni sevgilisinin fotoğraflarına baktım. Nermin Teyze’nin grubunda. Her fotoğrafta sen ona bakıyordun. O sana bakmıyordu. Ya da tam tersi. Hiç aynı anda değil.'],
      ['ceren', 'Ben onu iki yıl sevdim. Sen bir ay sahte sevdin. Bana neden yaptığını söyle. Ya da söyleme. Ama bu gösteri yirmi dakika sonra başlıyor.']],
      ipucu: 'Ceren’e ne söylersen söyle, perde yine açılacak. Ama perdenin önünde kimin duracağını sen belirleyeceksin.',
      choices: [
        { t: 'Gerçeği söyle: “Evet, sahte. Ama artık neyin sahte olduğunu bilmiyorum.”', to: 'k7b', set: 'cerene_soyledi', adim: 'm2_kina.ceren', guven: { deniz: +1 } },
        { t: 'İnkâr et: “O peçete bir şakaydı. Biz gerçekten birlikteyiz.”', to: 'k7b', set: 'inkar', toast: 'Ceren’in çenesi kasıldı.' },
        { t: 'Ona sor: “Sen onu hâlâ seviyor musun?”', to: 'k7b', set: 'ceren_dost', toast: 'Ceren cevap vermeden önce gözlerini kapadı.' }] },

    k7b: { set: 'bahce', mood: B, on: ['deniz', 'toprak'], lines: [
      [N, 'Ceren uzun süre sana bakıp gözlerini indiriyor. “Bilmemek” diyor, “en kötüsü bu. Ben de bilmiyordum.” Bilgisayarın başına dönüyor ama dosyayı açmıyor; elini klavyenin üstünde tutuyor.', 'cerene_soyledi'],
      [N, 'Ceren kısa, kuru bir kahkaha atıyor. “Şaka” diyor, “tamam. Herkes gülsün o zaman.” Topuklarını çimene gömerek bilgisayarın başına dönüp bir dosyayı sürükleyip bir yere bırakıyor.', 'inkar'],
      [N, 'Ceren’in gözleri doluyor. “Seviyordum. Şimdi sadece kaybetmek istemiyorum. Bu sevmek değil, değil mi?” Bilgisayara dönüyor. Dosyayı kapatmak için mi, açmak için mi?', 'ceren_dost'],
      [N, 'Kına yakılmadan önce avuçları hâlâ turuncu olan Deniz yanına geliyor. Bir şey söylemek ister gibi birkaç kez ağzını açıp kapatıyor.'],
      ['deniz', 'Sözleşmeye bir madde daha eklemiştim. Nişan günü. Sana göstermedim.'],
      ['deniz', 'Bu gece söyleyecektim. İskelede. Sonra teyzen bağırdı. Sonra...'],
      [N, 'Gözleri perdenin önündeki bilgisayara kayıyor ve Ceren’i görüyor. Yüzünden, bir şeyi anlamış ama emin olamamış birinin gölgesi geçiyor.'],
      [N, 'Bunu söylerken kınalı başparmağıyla işaret parmağının yanını, bir şeyi silmeye çalışır gibi ovuyor. Kına silinmiyor; kına bu konularda inatçıdır.'],
      ['deniz', 'Düğünden sonra söylerim. Pazartesiden önce. Söz.'],
      [N, '“Söz” dediğinde sesi nişandaki gibi, ama bu sefer gözleri de gülüyor. Sen başını sallarken Nermin Teyze ikinizin arasına girip sizi kına alanının ortasına doğru itiyor.'],
      [N, 'Mumların çevresinde dönen kadınların arasından geçerken Toprak’ın yanından geçiyorsun. Toprak ışık tutuyor ama gözü bilgisayarda; bir şey hatırlamış gibi kaşları çatılıyor.'],
      ['toprak', 'Ceren’e bütün dosyaları verdim. Filmden taradıklarım da içindeydi. Bir dakika. Bir dakika...'],
      [N, 'Cümlesini bitiremiyor; türkü yükseliyor ve kalabalık onu yansıtıcısıyla birlikte gelinin yanına itiyor. Ne hatırladı?']],
      next: 'm2bora' },

    k8: { set: 'bahce', mood: B, on: ['nermin', 'deniz', 'toprak', 'ezgi'], lines: [
      [N, 'Türkü yükseliyor, kadınlar gelinin etrafında mum tutarak dönüyor. Nermin Teyze gümüş tepsiyi taşıyor; tepside senin ve Deniz’in adı altın simle parlıyor.'],
      [N, 'Gelinin avucuna kına, üstüne bir altın, sonra kırmızı bir eldiven konuyor. Ezgi ağlamıyor, gülüyor; annesi ağlıyor ve bütün bahçe ağlayan anneye bakıyor.'],
      [N, 'Kına alanının kenarında, perdenin önünde Ceren hâlâ bilgisayarın başında. Ekranın ışığı yüzünü maviye boyamış, bir eli ağzında; tırnağını ısırıyor.'],
      [N, 'Ezgi kırmızı eldiveninin içinden sana bakıp kaşlarıyla bir şey soruyor. Ne sorduğunu biliyorsun; cevabını henüz bilmiyorsun.'],
      ['nermin', 'Şimdi geleneğimiz! Gelinin kınasından bekârlara da sürülür, kısmetleri açılsın diye. Ama bu gece bekârımız yok, sevgililerimiz var! Yeğenim, avucunu aç. Kim sürecek?'],
      [N, 'Teyzenin sesi titremiyor, ama tepsiyi tutan elleri titriyor. Mumların alevleri altın simli isimlerin üstünde sağa sola eğiliyor.'],
      [N, 'Avucunu açıyorsun ve mumların ışığı avucunun çizgilerinde titriyor. Üç kişi aynı anda bir adım atıyor.'],
      [N, 'Deniz, kınalı parmaklarıyla; Toprak, makinesini yere bırakmış; ve Nermin Teyze, tepsisiyle, kendinden emin.'],
      [N, 'Bahçe susuyor, akordeoncu bile susuyor; yalnızca projektörün fanı vızıldıyor. Avucuna kimin dokunmasına izin vereceksin?']],
      ipucu: 'Kına iz bırakır. Düğüne kadar avucunda kalacak ve herkes kimin sürdüğünü soracak.',
      choices: [
        { t: 'Elini Deniz’e uzat', to: 'k9', set: 'kina_deniz', guven: { deniz: +1 } },
        { t: 'Elini Toprak’a uzat', to: 'k9', set: 'kina_toprak', guven: { toprak: +1 } },
        { t: 'Tepsiyi teyzenin elinden al, kınayı kendi avucuna kendin sür', to: 'k9', set: 'kina_kendin', toast: 'Nermin Teyze’nin ağzı açık kaldı.' }] },

    k9: { set: 'bahce', mood: B, son: true, on: ['deniz', 'nermin', 'ceren', 'toprak', 'ezgi'], lines: [
      [N, 'Avucunu uzatırken parmakların bir an titriyor ve kimse görmüyor sanıyorsun. Ezgi görüyor, Nermin Teyze görüyor ve iki ayrı yerden, iki ayrı göz görüyor.'],
      [N, 'Deniz kınayı avucuna yavaş parmaklarla sürüyor. Avucunun ortasına küçük bir daire çizip içine bir nokta koyuyor; bir haritadaki “buradasınız” işareti.', 'kina_deniz'],
      [N, 'Toprak kınayı avucuna bir fırça gibi, tek hamlede, ortasından düz bir çizgi çekerek sürüyor. “Her fotoğrafın bir ufku olur” diyor; Deniz arkada kollarını kavuşturuyor.', 'kina_toprak'],
      [N, 'Tepsiyi alıp kınayı kendi avucuna kendin sürüyorsun. Bahçe bir an susuyor, sonra Ezgi alkışlamaya başlıyor, sonra herkes; Nermin Teyze ise tepsisiz kalan elleriyle ne yapacağını bilemiyor.', 'kina_kendin'],
      [N, 'Avucun ılık; kına toprak ve biraz da limon kokuyor. Avucunu kapatıyorsun; kına sabaha kadar orada kalacak, düğüne kadar da.'],
      [N, 'Tam o anda fenerler sönüyor, perde aydınlanıyor ve Ceren’in hazırladığı gösteri başlıyor.'],
      [N, 'Ezgi ile Bora’nın çocukluk fotoğrafları, üniversite yılları, bir yaz tatili, nişan sabahı: çiçek kemeri, Masa 7, ağlayan Ezgi. Bahçe her fotoğrafta “Aaa” diyor.'],
      [N, 'Sonra sahil yolu geliyor: bir lamba, bir martı, bir lacivert ceket. Bahçe gülüyor.'],
      [N, 'Sonra palmiyenin arkasında iki göz ve bir topuzla Nermin Teyze. Bahçe kahkahaya boğuluyor; teyzen de gülüyor, ilk kez kendine.'],
      [N, 'Sonra yine sen ve Deniz, çiçek aranjmanının önünde; aile grubundaki o fotoğraf. Bahçe alkışlıyor ve Ceren’in parmağı tuşun üstünde duruyor.'],
      [N, 'Sonra siyah beyaz bir kare geliyor; filmli makinenin karesi. Çiçek aranjmanının arkası, iki el ve bir peçete. Netlik mükemmel.'],
      [N, 'Peçetenin üstünde büyük harflerle “SÖZLEŞME” yazıyor. Altında: “Madde 1: Kimse kimseye âşık olmayacak.”', 'madde_ask'],
      [N, 'Peçetenin üstünde büyük harflerle “SÖZLEŞME” yazıyor. Altında: “Madde 1: El ele tutuşmak serbest. Fazlası ekstra ücretli.”', 'madde_el'],
      [N, 'Peçetenin üstünde büyük harflerle “SÖZLEŞME. Taslak” yazıyor. Altında, Deniz’in el yazısıyla: “Madde 1: Teyzesi sorarsa birlikteyiz. Ben imzaladım. O imzalamadı.”', 'reddetti'],
      [N, '“Madde 2: Nermin Teyze’nin yanında birbirimize canım denecek. Madde 3: Düğünden sonraki ilk pazartesi olgun ve medeni bir ayrılık.”'],
      [N, 'Ceren mikrofonu kaldırıyor ve sesi titremiyor. “Bu gecenin yeni çiftine” diyor, “bir alkış. Pazartesiye kadar.”', 'inkar'],
      [N, 'Ceren kareyi geçmek için tuşa basıyor ama bilgisayar donuyor ve kare perdede kalıyor. Ceren sana dönüp başını iki yana sallıyor: “Ben açmadım. Yemin ederim, otomatik.”', 'cerene_soyledi'],
      [N, 'Ceren bilgisayarın kapağını kapatmaya çalışıyor; kablo takılıyor, projektör sallanıyor, ama kare perdede kalıyor. Ceren’in yüzündeki şey zafer değil, korku.', 'ceren_dost'],
      [N, 'Toprak ışığı bırakıp perdenin önüne fırlıyor ve kollarını açıyor. Sözleşme şimdi onun beyaz gömleğinin üstünde, kocaman; “Madde 1” tam göğsünde yazıyor.', 'toprak_sir'],
      [N, 'Kalabalığın arasından biri kıkırdayıp susuyor, biri telefonunu kaldırıp perdeyi çekiyor. Akşama kadar bu da bir aile grubuna düşecek; belki o da yüz on iki kalp alacak.'],
      [N, 'Bahçede tek ses yok; ne darbuka, ne türkü, ne akordeoncu. Yalnızca projektörün fanı ve Boğaz’dan geçen bir geminin düdüğü.'],
      [N, 'Nermin Teyze’nin elindeki gümüş tepsi yavaşça eğiliyor ve mumlar çimene düşüyor. İki ismin altın simi karanlıkta bir an parlıyor, sonra sönüyor.'],
      [N, 'Mimar, Ceren’in bıraktığı buketi masadan alıp sessizce Nermin Teyze’ye uzatıyor. Teyzen buketi almıyor; görmüyor bile.'],
      ['nermin', 'Bu... bu ne demek? Pazartesi mi?'],
      [N, 'Ezgi duvağını kaldırıp sana bakıyor ve bir şey demiyor; bu, söyleyebileceği her şeyden kötü.'],
      [N, 'Deniz önce perdeye, sonra sana, sonra yine perdeye bakıyor. Sen de onun baktığı yere bakıyorsun.'],
      [N, 'Perdedeki fotoğrafta Deniz’in eli peçetenin ucunu tutuyor. Elinin kenarında, o sabah iskeleye inerken tuttuğu tırabzanın pası küçük, kahverengi bir leke olarak kalmış.'],
      [N, 'Fotoğrafın en altında, peçetenin kıvrık ucunda, Deniz’in yazısıyla hiç görmediğin bir satır: “Madde 4: Eğer biri...” Gerisi başparmağının altında.'],
      [N, 'Deniz başparmağını kaldırıyor, sanki perdedeki fotoğrafın üstünden de kaldırabilirmiş gibi. Kalkmıyor; fotoğraf fotoğraf.'],
      [N, 'Bora, Ezgi’nin yanına geçip kınalı eldiveninin üstünden elini tutuyor. Ezgi elini çekmiyor ama gözünü senden ayırmıyor; gelin gözleri, içinde bütün çocukluğunuz var.'],
      [N, 'Saadet Hanım kalabalığın arasında peçetesini avucunda sıkmış duruyor. Peçete artık bir kuğu değil; bir top.'],
      [N, 'Toprak perdenin önünden çekilmiyor, ya da çekilmeyi unutuyor. Gömleğindeki harfler nefes aldıkça kıpırdıyor ve gözleri sende.', 'toprak_sir'],
      [N, 'Toprak yansıtıcıyı yere bırakmış, önce bilgisayara, sonra sana bakıyor. Dudakları “Özür dilerim” diyor, ya da “Bilmiyordum”; uzaktan ikisi aynı görünüyor.', '!toprak_sir'],
      [N, 'Kınaya bir şekilde yine gelmiş olan Masa 7’nin dişçisi sessizliği bozmak için alkışlamaya başlıyor; tek başına, üç kez. Sonra elini indiriyor.'],
      [N, 'Bütün kına gecesi sana bakıyor. Deniz’in başparmağında hâlâ kına var; Madde 4’ün geri kalanı neydi?']],
      gelecek: 'Son bölüm: Madde Dört. Nermin Teyze ilk kez susuyor, Ceren bir özür hazırlıyor, Toprak bir film rulosu getiriyor ve bir martı düğün salonunun terasına konuyor. Madde 4 okunacak.' }
  }
};
