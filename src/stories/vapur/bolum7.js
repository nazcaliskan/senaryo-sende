import { N } from '../_ortak.js';
import { komiser, yusuf } from './kadro.js';

// Son Vapur · 1. Sezon · Bölüm 7: "Kimin Sesi"
// Biçim: src/stories/yali/bolum2.js başındaki açıklamayla aynı. Kanon ve sezon planı: docs/VAPUR_KANON.md.
// Yapı: Kadıköy Emniyeti, pazartesi sabahı (ifade, Nazlı’nın mesajı, 112 kaydı) -> Adli Tıp (Kaptanın otopsisi) ->
// Adli Tıp’ın önü (Bora) -> Cihangir merdivenleri (Ece) -> Emniyet, akşam (Metin gözaltında) -> Moda sahili, gece (Nazlı)
// -> oyuncunun apartmanı (kapıcının kamerası) -> gece telefonu: Nazlı karakola gelip ifade verdi (bölüm sonu).
// MEKÂNLAR: resmi_daire (Kadıköy Emniyeti), hastane (Adli Tıp Kurumu: soğuk koridor, çelik kapılar, floresan),
//   sokak (Adli Tıp’ın önü; Cihangir’in merdivenli sokakları; Moda sahili, gece), apartman (oyuncunun apartmanı:
//   giriş katı, kapıcı dairesi, merdiven boşluğu, üçüncü kattaki ev).
// Sahnede olmayan yeni kişi: Nurettin Efendi (apartmanın kapıcısı; oğlu kapının üstüne bir kamera taktı). Adli Tıp’ta
//   Dr. Selma Kıray (yalnızca anlatıcı aktarır).
//
// Önceki bölümlerden okunan bayraklar: nazli_git / nazli_gitme / nazli_cevapsiz, nazliyi_aradin6, bilege_baktin,
//   koske_baktin, kalasa_baktin, bora_nerede / bora_uyardin, ece_ozur / ece_sordun4 / ece_gectin, yokusta_opustun /
//   yokusta_sordun, zarf_actin, tersaneye_kostun, metinle_gittin, iskeleden_gittin, nazliya_soyledin, salonda_kaldin.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   mesaji_gosterdin / mesaji_sakladin / nazliya_once     Nazlı’nın 00.52 mesajını Komisere gösterdin mi
//   kaydi_dinledin / ece_dinlesin / sevim_dinlesin       112 kaydını kim dinledi
//   doktora_bilek / doktora_saat / doktora_cep           Adli Tıp’ta neyi sordun
//   boraya_inandin / borayi_sikistirdin / bora_komisere  Bora’nın tersane anlatısı
//   ece_tanik / ece_sus / ece_tuzak                      Ece’den ne istedin
//   metine_inandim / metine_sordun / metine_sustun       gözaltındaki Metin’e ne dedin
//   nazli_yalan_yuz / nazli_inanmis / nazli_takip         Moda sahilinde Nazlı
//   kamera_izledin / kamera_komisere / kamera_sakla       kapıcının kamerası

export const cast = { komiser, yusuf };

export const bolum7 = {
  start: 'g1',
  nodes: {
    // ---------- Emniyet, sabah ----------
    g1: { set: 'resmi_daire', bolum: 'Bölüm 7 · Kimin Sesi', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Bir adam boğuldu ve son kelimeleri bir kadının sesiyle bir kayda geçti. Bu sabah o kaydı dinleyebilecek tek kişi sensin; ya da dinletebilecek.'],
      [N, 'Kadıköy Emniyeti. Pazartesi, sabah yedi buçuk. Aynı kirli yeşil duvarlar, aynı sabit floresan. Masada bu sefer bir poşet yok; bir dizüstü bilgisayar var.'],
      [N, 'Komiser Feride uyumamış. Gözlerinin altı mor, ama topuzu yine kusursuz. Önünde üç boş plastik bardak, dördüncüsü yarıda.'],
      ['komiser', 'Kaptan Hayri boğulmuş. Kalbi de durmuş; hangisi önce, Adli Tıp söyleyecek.'],
      ['komiser', 'Gece yarısı Karaköy’deydiniz, Kaptanı beklediniz. Kaç kişi sizi gördü?'],
      [N, 'Bir balıkçı. Bir simitçinin indirilmiş tentesi. Bir bank. Bankta çakıyla çizilmiş bir vapur. Kimse.'],
      [N, 'Taksiye atlayıp tersaneye koştun. Taksicinin fişi cebinde; saat on iki kırk. Komiser fişe bakıyor, defterine yazıyor.', 'tersaneye_kostun'],
      ['komiser', 'Kaptanla bir randevunuz vardı. Ona bir telefon geldi, yirmi üçü beşte. Rıza’nın kızı. Sonra yirmi üçü kırkta 112.'],
      [N, 'Telefonun cebinde. İçinde gece yarısını elli iki geçe gelen bir mesaj. Karaköy’de kalasın başında bekledim; Kaptan gelmedi.'],
      [N, 'O mesajın ilk cümlesini sen kurdun. Git, demiştin. Dinle. Nazlı gitti; ama nereye?', 'nazli_git'],
      [N, 'Gitme, demiştin. Nazlı “haklı olanı hiç seçmedim” diye cevap vermişti. Gitti; ama nereye?', 'nazli_gitme'],
      [N, 'Cevap vermemiştin. Nazlı cevapsızlığı da bir cevap gibi okumuş; gitmiş. Nereye?', 'nazli_cevapsiz'],
      [N, 'Akşam sekizde onu aramıştın. Evdeyim, yazıyorum, demişti. Belki giderim, belki gitmem.', 'nazliyi_aradin6'],
      [N, 'Komiser sana bakıyor. Telefonunun cebinde bir yük taşıdığını görüyor. Bunu herkes görüyor bu hafta.']],
      ipucu: 'Bir mesajı göstermek bir kapıyı polise açar. Saklamak onu sana bırakır. Önce sahibine sormak ise bir kadına son bir şans vermektir; Kaptanın yaptığı gibi.',
      choices: [
        { t: 'Mesajı göster: “Bu saatte Karaköy’deydim. O yoktu.”', to: 'g1a', set: 'mesaji_gosterdin', guven: { komiser: +1 }, toast: 'Komiser ekrana uzun uzun baktı.' },
        { t: 'Mesajı gösterme. Yalnızca saatleri anlat.', to: 'g1b', set: 'mesaji_sakladin' },
        { t: '“Önce ona soracağım. Sonra size.”', to: 'g1b', set: 'nazliya_once', guven: { komiser: -1, nazli: +1 } }] },

    g1a: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Telefonu masaya koyuyorsun. Ekranı Komisere çeviriyorsun.'],
      [N, 'Okuyor. İki kere. Sonra mesajın üstündeki saate bakıyor. Sonra taksi fişine, sonra kendi defterine.'],
      ['komiser', 'On bir buçuktan on ikiye kadar Karaköy. Siz on ikiye yirmi kala oradaydınız.'],
      ['komiser', 'İskele büyüktür. Saçak uzundur. Bir avukat bunu söyler.'],
      [N, 'Bunu söylerken sesinde inanç yok. Bir avukatın sesini taklit ediyor; kötü taklit ediyor, bilerek.'],
      ['komiser', 'Karaköy iskelesinde üç kamera var. Bugün öğlene kadar kayıtlar gelir. Bir kadın saçağın altında yarım saat durduysa, görürüz.'],
      [N, 'Telefonunun fotoğrafını çekiyor. Mesaj artık bir delil. Senin cebinde değil yalnızca; bir dosyada.'],
      ['komiser', 'Teşekkür ederim. Bunu göstermek kolay değildi. Bu kadın size romanını verdi.'],
      [N, 'Bir memur kapıyı tıklatıp başını uzatıyor. Komiser elini kaldırıyor; memur başını geri çekiyor. Kapı yine kapanıyor.'],
      [N, 'Telefonunu geri alıyorsun. Ekranda mesaj hâlâ duruyor. Artık yalnızca senin değil; bu, garip bir şekilde, yükünü hafifletiyor ve ağırlaştırıyor.']],
      next: 'g2' },

    g1b: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Telefonu cebinde tutuyorsun. Saatleri anlatıyorsun: Karaköy, bank, balıkçı, Metin’in telefonu, tersane.'],
      [N, 'Komiser yazıyor. Cebine bir kere bakıyor. Sonra bir daha bakmıyor.'],
      [N, '“Önce ona soracağım” diyorsun. Komiser kalemini masaya bırakıyor.', 'nazliya_once'],
      ['komiser', 'Kaptan da önce ona sormak istedi. Bir şans. Sonuç ortada.', 'nazliya_once'],
      ['komiser', 'Ben size bir şey yasaklayamam. Ama bir şey isteyebilirim: o kadına bir şey sorarken bir kalasın üstünde durmayın.', 'nazliya_once'],
      ['komiser', 'Bir şey saklıyorsunuz. Saklamak hakkınız. Ben de bulmayı hakkım sayarım.', 'mesaji_sakladin'],
      ['komiser', 'Karaköy iskelesinin kameraları öğlene gelir. Siz söylemeseniz de oranın kamerası söyler.'],
      [N, 'Telefonun cebinde ağırlaşıyor. Perşembe gecesi o cepte başkasının telefonu vardı; şimdi kendi telefonun bile başkasının sırrını taşıyor.']],
      next: 'g2' },

    g2: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser dizüstü bilgisayarı kendine çeviriyor. Bir dosya açıyor. Ekranda bir ses dalgası; kısa, kırk saniye.'],
      ['komiser', '112 kaydı. Yirmi üçü kırk. Kaptanın telefonundan.'],
      ['komiser', 'Bunu size dinletmem yasak değil. Ama doğru da değil. Bir tanık sesi tanıyabilir; ama bir tanık bir sesi tanıdığına da inanabilir. Bu ikisi farklı.'],
      [N, 'Kulaklığı masanın üstüne koyuyor. Sana uzatmıyor; yalnızca masaya, ikinizin arasına koyuyor.'],
      [N, 'Kaptanı sen tanıyordun; iki gece, bir köşk, bir telefon. Sesi kim tanıyabilir? Bu sesi kim, yıllarca, her hafta duymuş olabilir?'],
      [N, 'Ece. Pazartesi prova okumaları. En ağır sahnede sesini kısar, demişti.', 'ece>=3'],
      [N, 'Sevim. Otuz iki yıl bir yapımcının evinde; yapımcının yanında yirmi yıl çalışan bir kadının sesini bilmemesi mümkün değil.']],
      ipucu: 'Sesi kendin dinlersen bir kayıt bilirsin. Birine dinletirsen bir tanık kazanırsın; doğru kişiyse.',
      choices: [
        { t: 'Kulaklığı tak. Dinle.', to: 'g2a', set: 'kaydi_dinledin', delil: 'ses_kaydi' },
        { t: '“Ece Dalgıç’a dinletin. O sesleri tanır.”', to: 'g2b', set: 'ece_dinlesin', guven: { ece: +1, komiser: +1 } },
        { t: '“Sevim Hanım’a dinletin.”', to: 'g2c', set: 'sevim_dinlesin' }] },

    g2a: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Kulaklığı takıyorsun. Bir cızırtı. Bir rüzgâr. Uzakta bir köpek.'],
      [N, 'Sonra bir kadın sesi. Alçak. Fısıltıya yakın. Ama net; her kelime bir taş gibi yerine konuyor.'],
      [N, '“112. Hasköy tersanesi. Bir adam suya düştü.”'],
      [N, 'Bir duraklama. Kısa, bilinçli. Bir cümleyi bitirmeden durduran bir duraklama.'],
      [N, '“Son vapurun kaptanı. Çabuk.”'],
      [N, 'Operatör bir şey soruyor. Adınız, yeriniz. Kadın cevap vermiyor. Hat kapanıyor.'],
      [N, 'Son vapurun kaptanı. Bir adın değil, bir unvanın sesi. Kaptan da telefonuna onu Rıza’nın kızı diye kaydetmişti. Unvanlar, unvanlar.'],
      [N, 'Sesi tanıyor musun? Tanıdığına inanıyor musun? Komiserin uyarısı kulaklığın içinde yankılanıyor.'],
      [N, 'Kulaklığı çıkarıyorsun. Komiser yüzüne bakıyor. Bir şey sormuyor.'],
      [N, 'Kaydın sonunda, hat kapanmadan hemen önce, bir ses daha vardı. Çok kısa. Bir kâğıdın katlanışı mı, bir rüzgârın bir şeye çarpışı mı?'],
      [N, 'Bir kere daha dinlemek istiyorsun. Komiser bilgisayarı kapatıyor. “Bir kere yeter” diyor. “İkincide kulağınız bir şey uydurmaya başlar.”']],
      next: 'g3' },

    g2b: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser kaşını kaldırıyor. Sonra indiriyor.'],
      ['komiser', 'Oyuncu. Her gün başka bir sesle konuşan biri. İyi fikir mi, kötü fikir mi, bilmiyorum.'],
      ['komiser', 'Bir oyuncu bir sesi taklit edebilir de. Tanıyabilir de. Ben ikisini birbirinden ayıramam; belki siz ayırırsınız.'],
      [N, 'Telefonunu alıp bir numara çeviriyor. Ece’nin numarası Komiserde zaten var; ifade gecesinden.'],
      [N, '“Öğleden sonra” diyor telefona. “Emniyete gelin. Bir şey dinleteceğim.” Kapatıyor.'],
      [N, 'Kulaklığı çekmeceye koyuyor. Kilitlemiyor. Çekmece aralık kalıyor; bir kablonun ucu dışarı sarkıyor.'],
      ['komiser', 'Siz de gelin isterseniz. Ama dinlerken yanında oturmayın. Bir tanığın yanında biri otururken tanık kendi kulağıyla değil, yanındakinin yüzüyle dinler.']],
      next: 'g3' },

    g2c: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser bir an düşünüyor. Sonra başını sallıyor.'],
      ['komiser', 'Dul bir kadın. Kocasının yirmi yıllık senaristini tanır. Mantıklı.'],
      [N, 'Sevim’i arıyor. Konuşma kısa. Kapatıyor.'],
      ['komiser', 'Öğlen gelecek. “Kimin sesi olacak ki, Ece’nin” dedi. Daha dinlemeden.'],
      [N, 'Daha dinlemeden. Sevim’in bu hafta Ece’ye bakışını hatırlıyorsun; perşembe gecesi, eldivenlerini çıkarıp ellerini dizlerinde birleştirdiği an. Bir mahkeme gibi.'],
      ['komiser', 'Bazen bir tanık sesi değil, kendi kuşkusunu tanır. Bunu da not ederim.'],
      [N, 'Kulaklık masada kalıyor. Kablosu bir yılan gibi kıvrılmış. Kimsenin kulağına girmemiş bir ses, bir bilgisayarın içinde, kırk saniye, bekliyor.']],
      next: 'g3' },

    // ---------- Adli Tıp ----------
    g3: { set: 'hastane', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Adli Tıp Kurumu. Uzun, soğuk bir koridor. Çelik kapılar, floresan, dezenfektan. Bir yerde bir kapı açılıyor, kapanıyor; arkasından bir ağlama sesi.'],
      [N, 'Komiser seni getirdi. Neden getirdiğini sormadın. Belki o da bilmiyor.'],
      [N, 'Dr. Selma Kıray elinde bir dosyayla çıkıyor. Kısa saçlı, gözlüklü, sesi koridorun soğuğu kadar düz.'],
      [N, 'Ölüm sebebi: boğulma. Ama boğulmadan önce kalp krizi. Sudayken bilinci yarı açıkmış belki; belki değil.'],
      [N, 'Ölüm saati: yirmi üçü otuz ile yirmi üçü kırk beş arası. Midede çay. Alkol yok. Tırnakların altında pas, yosun ve bir de başka bir şey.'],
      [N, 'Siyah, ince yün lifleri. Kaşmir olabilir. Kaptanın ceketi kaşmir değil.'],
      [N, 'Pervazda iki bardak görmüştün. Biri içilmemiş. Midede çay; demek kendi bardağını içmiş.', 'koske_baktin'],
      [N, 'Bileğindeki morlukları gördün. Dört küçük oval, bir büyük. Doktor şimdi aynı şeyi bir dosyadan okuyor.', 'bilege_baktin'],
      [N, 'Kalasın üstünde topuksuz bir iz görmüştün. Kalasın ortasına kadar gidip dönen.', 'kalasa_baktin'],
      [N, 'Koridorun ucunda, camlı bir kapının ardında, bir sedye. Üstünde bir örtü. Örtünün ucundan bir el; kalın parmaklı, kırk yıl dümen tutmuş bir el.'],
      [N, 'Komiser kapıya bakmıyor. Sen bakıyorsun. Bir an Kaptanın sesini duyar gibi oluyorsun: “Sayın yolcularımız.” Umuyoruz. Kaptanlar genelde umut etmez; söyler.'],
      [N, 'Doktor dosyayı kapatıyor. Bir sorunuz var mı, diyor; Komisere değil, sana. Komiser seni tanıtmış: “Tanık.”']],
      ipucu: 'Bir doktor sana üç şeyden birini anlatır: bir bilek, bir saat, bir cep. Hangisi senin defterinde boşsa onu sor.',
      choices: [
        { t: '“Bileğindeki morluklar. Nasıl bir el?”', to: 'g3a', set: 'doktora_bilek', delil: 'bilek_izi' },
        { t: '“Suya düştüğünde ölmüş müydü, yaşıyor muydu?”', to: 'g3b', set: 'doktora_saat' },
        { t: '“Ceplerinden ne çıktı?”', to: 'g3c', set: 'doktora_cep', guven: { komiser: +1 } }] },

    g3a: { set: 'hastane', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Doktor gözlüğünü düzeltiyor. Dosyadan bir fotoğraf çıkarıyor; bileğin yakın çekimi.'],
      [N, 'Dört oval iz. Bileğin iç tarafında, yan yana, biraz eğik. Bir de dış tarafta, başparmağın bastığı yer, daha büyük.'],
      [N, '“Sağ el” diyor doktor. “Küçük bir el. Parmaklar ince ve uzun. Tırnaklar kısa kesilmiş; iz bırakmamış. Bir kadın eli olabilir. Bir genç eli de.”'],
      [N, '“Sıkıca tutmuş. Birkaç saniye değil; daha uzun. Bir dakikaya yakın.”'],
      [N, 'Bir dakika. Bir kadının ince eli, suyun üstünde, ağır bir adamın bileğini bir dakika tutmuş. Sonra?'],
      [N, '“Bırakmış” diyor doktor. “Ya da kayıp gitmiş. Islak bilek tutulmaz.”'],
      [N, 'Bir kadın eli. Bir genç eli. Komiser bu iki kelimeyi defterine yazıyor; arasına bir çizgi çekmiyor, bir virgül koyuyor.'],
      [N, 'Komiser fotoğrafa bakıyor. Sonra kendi eline. Kendi parmakları kısa, kalın. Bunu fark ettiğini görüyorsun.']],
      next: 'g4' },

    g3b: { set: 'hastane', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Doktor bir an duraksıyor. Bu soruyu sevmiyor gibi; ya da çok seviyor.'],
      [N, '“Yaşıyordu” diyor. “Ciğerlerde su var. Nefes almış. Kalbi tekliyordu ama durmamıştı.”'],
      [N, '“Kalas kaygan. Kalbi sıkıştı, dengesini kaybetti, düştü. Ya da itildi. İtilmeyi kanıtlayan bir şey yok. İtilmediğini kanıtlayan bir şey de yok.”'],
      [N, '“Suya düştüğünde biri yanındaydı. Bileğinden tutmuş. Sonra...”'],
      [N, 'Sonra yirmi üçü kırkta bir kadın 112’yi aramış. Son vapurun kaptanı. Çabuk.'],
      [N, 'Ekip yirmi dakikada gelmiş. Kimseyi bulamamış. Kaptan suyun içinde, halatların arasında, yarım saat daha yaşamış olabilir mi?'],
      [N, 'Komiserin kalemi defterin üstünde duruyor. Yirmi dakika. Bir telefonun öbür ucundaki ses, “çabuk” dedikten sonra nereye gitti?'],
      [N, 'Doktor bu soruyu senin yüzünde görüyor. “Belki on dakika” diyor. “Belki beş.” Gözlüğünü çıkarıp siliyor.']],
      next: 'g4' },

    g3c: { set: 'hastane', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Doktor Komisere bakıyor; Komiser başıyla izin veriyor. Doktor bir poşet listesi okuyor.'],
      [N, 'Bir cüzdan. Bir anahtar destesi. Bir kurşun kalem, kısa, ucu kör. Bir mendil, katlanmış.'],
      [N, 'Bir mandalina. Kurumuş, kabuğu sertleşmiş, dört gündür bir cepte taşınmış.'],
      [N, 'Perşembe gecesi Fehime Teyze’nin filesinden kaçan, Kaptanın ayakkabısına çarpan mandalina. Kaptan onu almış, bir an bakmış, cebine koymuştu.'],
      [N, 'Dört gün taşımış. Atmamış. Kırk yıllık bir kaptanın cebinde bir yolcunun mandalinası.'],
      [N, '“Bir şey daha” diyor doktor. “Sol göğüs cebi boş. Düğmesi açık. Islanmadan önce açılmış; ipliği gerilmemiş.”'],
      ['komiser', 'Biri cebinden bir şey almış. Kaptan suya düşmeden önce.'],
      [N, 'Yırtık sayfa. Köşkteki defterde bu akşamın sayfasından sonrası yırtılmıştı. Kaptan onu göğüs cebine mi koymuştu?', 'koske_baktin']],
      next: 'g4' },

    // ---------- Adli Tıp’ın önü: Bora ----------
    g4: { set: 'sokak', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Adli Tıp’ın önü. Gri bir gökyüzü, ıslak asfalt, bir otobüs durağı. Durakta tek başına biri oturuyor; kravatsız, tıraşsız.'],
      [N, 'Bora. Seni görünce kalkıyor. Ellerini cebine sokuyor, çıkarıyor, yine sokuyor.'],
      ['bora', 'İfade verdim. Sabah altıda aldılar beni. Arabam tersanenin kamerasında. Yirmi üçten yirmi üçü yirmi beşe kadar.'],
      [N, 'Gri, eski bir Alman arabası. Ona nerede olacağını sormuştun; on bir, tersanenin kapısında, demişti.', 'bora_nerede'],
      [N, 'Onu uyarmıştın. Kaptana para teklif edersen ikinizi de yakarsın. Gitmiş yine de.', 'bora_uyardin'],
      ['bora', 'Kaptanla konuştum. Köşkte. Para vermedim; yemin ederim vermedim. Teklif ettim; güldü.'],
      ['bora', '“Ben bir kere para aldım” dedi. “Yirmi iki yıl önce. Bir daha almam. Ama sana tanıklık ederim, parasız. On biri kırkta seni gördüm.”'],
      [N, 'Bora bunu söylerken sesi kırılıyor. Bir yabancının bedava verdiği bir şey, otuz bir yılda babasının vermediği bir şey.'],
      ['bora', 'Sonra yirmi üçü yirmi gibi biri geldi. Kalasın başında. Kaptan beni gönderdi. “Git” dedi, “misafirim var.”'],
      ['bora', 'Bir kadındı. Kalasın dibinde duruyordu. Yüzünü görmedim. Projektör arkasındaydı.'],
      ['bora', 'Uzun, koyu bir palto. Şemsiyesi yoktu. Yağmur yoktu ama, o yüzden mi bilmiyorum.'],
      [N, 'Polise de bunu anlatmış. Komiser defterine yazmış. Bir kadın, bir palto, bir projektör.'],
      ['bora', 'Bana inanmıyorlar. Ben de olsam inanmazdım. Borçlu oğul, tanık kaptan, ölü tanık.'],
      [N, 'Cebinden boş gümüş matarasını çıkarıyor. Kapağını açıp kokluyor, kapatıyor. İçmiyor; içecek bir şey yok içinde. Yalnızca alışkanlık.'],
      ['bora', 'Dün gece eve dönünce bir şey yaptım. Bütün bahis uygulamalarını sildim. Saçma. Borç yine borç. Ama sildim.']],
      ipucu: 'Bora doğruyu söylüyor olabilir. Ya da işine gelen doğruyu. İnanırsan yanında bir adam kazanırsın; sıkıştırırsan bir ayrıntı.',
      choices: [
        { t: '“Sana inanıyorum.”', to: 'g4a', set: 'boraya_inandin', toast: 'Bora bir an gözlerini kapattı.' },
        { t: '“Kadın. Boyu? Yürüyüşü? Kokusu? Bir şey hatırla.”', to: 'g4b', set: 'borayi_sikistirdin' },
        { t: '“Bunu Komisere bir daha anlat. Benim yanımda.”', to: 'g4c', set: 'bora_komisere', guven: { komiser: +1 } }] },

    g4a: { set: 'sokak', mood: 'gergin', on: ['bora'], lines: [
      [N, 'İnandığını söylüyorsun. Bora bir an gözlerini kapatıyor. Açınca otobüs durağının camına bakıyor; kendi yansımasına.'],
      ['bora', 'Biri bana inanıyor. Yazmam lazım bunu bir yere.'],
      [N, 'Gülüyor. Bu sefer gerçekten. Kısa ama gerçek.'],
      ['bora', 'Annem de inanmıyor. Annem bu sabah bana ilk kez “oğlum” demedi; “Bora” dedi. Otuz bir yılda ilk.'],
      [N, 'Otobüs geliyor. Binmiyor. Otobüs gidiyor.'],
      ['bora', 'Bir şey daha. Kaptan beni gönderirken bana bir şey söyledi. “Babana benzemiyorsun” dedi. “Bu iyi bir şey, bil.”'],
      [N, 'Bunu söyleyip duraktan kalkıyor. Yürüyor. Arkasından bakıyorsun; omuzları dik. İlk kez.']],
      next: 'g5' },

    g4b: { set: 'sokak', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Bora gözlerini kısıyor. Hatırlamaya çalışıyor; yüzü acıyor gibi.'],
      ['bora', 'Boyu... benden kısa. Kaptandan kısa. İnce.'],
      ['bora', 'Yürüyüşü... ses çıkarmadı. Kalasa bastığında ses çıkmadı. Ben bastığımda tahta gıcırdadı, o bastığında çıkmadı.'],
      [N, 'Topuksuz. Kalasın üstünde küçük, düz tabanlı bir iz görmüştün.', 'kalasa_baktin'],
      ['bora', 'Kokusu... yanından geçmedim. Uzaktaydı. Ama...'],
      [N, 'Duruyor. Başını eğiyor.'],
      ['bora', 'Bir şey vardı. Elinde. Bir defter mi, bir dosya mı. Göğsüne bastırıyordu. Kaptan ona bir şey uzattı, kâğıt gibi; o almadı.'],
      [N, 'Göğsüne bastırılan bir dosya. Perşembe gecesi Karaköy’de, şemsiyesiz bir kadın dosyasını yağmurdan paltosunun altına saklamıştı.', 'izledin_karakoy'],
      [N, 'Bir kadın, bir dosya, bir uzatılan kâğıt. Defterine yazıyorsun. Bora yazdığını görüyor; bu sefer itiraz etmiyor.']],
      next: 'g5' },

    g4c: { set: 'sokak', mood: 'gergin', on: ['bora', 'komiser'], lines: [
      [N, 'Komiser kapıdan çıkıyor. Bora onu görünce bir adım geri çekiliyor; sonra durup bekliyor.'],
      [N, 'Yeniden anlatıyor. Bu sefer daha yavaş. Komiser her cümlede bir şey soruyor; saat, yer, ışık.'],
      ['komiser', 'Kalasın dibindeki kadın. Kaptanla konuştunuz mu önünde?'],
      ['bora', 'Hayır. Kaptan beni hemen gönderdi. Ama onun adını söyledi. Adını değil; “misafirim” dedi. Sonra bir şey daha.'],
      ['bora', '“Rıza’nın kızı geldi” dedi. Kendi kendine. Ben arabaya yürürken.'],
      [N, 'Komiser defterine yazıyor. Altını iki kere çiziyor.'],
      ['komiser', 'Bunu sabah söylemediniz.'],
      ['bora', 'Sabah sormadınız. Sabah herkes bana para sordu.'],
      [N, 'Komiser bir an Bora’ya bakıyor. Sonra sana. Yüzünde o çok kısa gülümseme. Bir teşekkür.'],
      ['komiser', 'Bora Bey, bir dahaki sefere sormadığım şeyleri de söyleyin. Size soru sormayı unutan çok olmuş belli.']],
      next: 'g5' },

    // ---------- Cihangir: Ece ----------
    g5: { set: 'sokak', mood: 'gece', on: ['ece'], lines: [
      [N, 'Öğleden sonra. Cihangir. Merdivenli bir sokak; basamakların kenarında saksılar, bir kedi, bir bisiklet.'],
      [N, 'Ece basamakların ortasına oturmuş. Siyah bir eşofman, beyaz spor ayakkabılar, saçları bir şapkanın altında. Kimse tanımasın diye.'],
      [N, 'Herkes tanıyor yine de. İki genç kız aşağıdan geçerken fısıldaşıyor, telefonlarını kaldırıyor. Ece görmezden geliyor.'],
      [N, 'Emniyetten yeni çıkmış. Komiser ona kaydı dinletmiş.', 'ece_dinlesin'],
      ['ece', 'Dinledim. Bir kere. İkinciye dayanamadım.', 'ece_dinlesin'],
      ['ece', 'Son vapurun kaptanı. Çabuk. Arada bir duraklama.', 'ece_dinlesin'],
      ['ece', 'Ben o duraklamayı biliyorum. Prova masasında yüz kere duydum. En ağır cümlede, cümleyi bitirmeden durur.', 'ece_dinlesin'],
      ['ece', 'Nazlı Abla. Yüzde yüz demiyorum. Ama yüzde yüz demediğim bir şeyi hiç bu kadar bilmemiştim.', 'ece_dinlesin'],
      [N, 'Komiser kaydı sana dinletmişti. Ece’ye anlatıyorsun; kısa, düz. Ece dinlerken şapkasının siperini indiriyor.', 'kaydi_dinledin'],
      [N, 'Sevim kaydı dinlemiş. Ece bunu duymuş; yüzü bembeyaz.', 'sevim_dinlesin'],
      ['ece', 'Sevim Hanım “Ece’nin sesi” demiş. Biliyor musun? Sesimi taklit edebileceğimi söylemiş. Oyuncuymuşum ya.', 'sevim_dinlesin'],
      ['ece', 'Dün gece set çekimindeydim. Kırk kişi beni gördü. Yine de.', 'sevim_dinlesin'],
      [N, 'Koridorda ona özür dilemiştin. Bugün yanına oturduğunda omzuyla omzuna hafifçe dokunuyor; bir selam.', 'ece_ozur'],
      [N, 'Koridorda bergamotu neden söylemediğini sormuştun. Bugün o sorunun cevabını kendisi getirmiş gibi bakıyor.', 'ece_sordun4'],
      ['ece', 'Bir şey daha. Nazlı Abla hiç topuklu giymez. Yirmi yıldır. Setlerde ses çıkarmamak için, der. Yazar bir sette görünmez olmalı.'],
      ['ece', 'Ben de ondan öğrendim, sette ayakkabılarımı çıkarırım. Ondan öğrendim, her şeyi.'],
      [N, 'Sesini kısıyor. Basamakların aşağısına, denize bakıyor. Buradan Boğaz bir şerit gibi.'],
      ['ece', 'Ne yapmamı istiyorsun? Bir şey yapmak istiyorum. Yapmazsam bu hayatımın geri kalanında bu basamakta oturacağım.']],
      ipucu: 'Ece bir tanık olabilir, bir oyuncu olabilir ya da yalnızca güvende kalabilir. Ne istediğin, onun bu hikâyede nerede duracağını belirler.',
      choices: [
        { t: '“Komisere git. Her şeyi anlat: bergamotu, sesi, ayakkabıları.”', to: 'g5a', set: 'ece_tanik', guven: { komiser: +1 } },
        { t: '“Hiçbir şey yapma. Uzak dur. Güvende kal.”', to: 'g5b', set: 'ece_sus', guven: { ece: +1 } },
        { t: '“Onu ara. Pazartesi provasını sor. Neden iptal ettiğini.”', to: 'g5c', set: 'ece_tuzak', delil: 'ses_kaydi' }] },

    g5a: { set: 'sokak', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece bir süre sana bakıyor. Sonra kalkıyor. Şapkasını çıkarıyor; saçları omuzlarına dökülüyor.'],
      ['ece', 'Tamam. Gidiyorum. Kendi adımla. Kendi yüzümle.'],
      ['ece', 'Perşembe gecesi bir sandalda saklandım. Bir daha saklanmayacağım.'],
      [N, 'Basamakları iniyor. Aşağıdaki iki kız telefonlarını kaldırıyor; Ece onlara el sallıyor. Kızlar şaşırıyor, sonra gülüp el sallıyor.'],
      [N, 'Bir oyuncu, bir sahneye değil, bir karakola yürüyor. Arkasından bakarken sırtının ilk kez dik olduğunu görüyorsun.']],
      next: 'g5x' },

    g5b: { set: 'sokak', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece’ye uzak durmasını söylüyorsun. Güvende kalmasını.'],
      [N, 'Ece gülüyor; ağlamak üzere olan birinin gülüşü.'],
      ['ece', 'Güvende. Bu hafta ilk kez biri bana güvende kal dedi. Herkes ya “konuş” dedi ya “sus”.'],
      ['ece', 'Güvende kal demek başka. Sağ ol.'],
      [N, 'Elini tutuyor. Bir saniye. Kısa, sıkı. Sonra bırakıyor.'],
      ['ece', 'Ama bir şey lazım olursa. Ararsın. Sandaldan çıktım; bir daha girmem.']],
      next: 'g5x' },

    g5c: { set: 'sokak', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece telefonunu çıkarıyor. Ekrana bakıyor. Parmağı Nazlı’nın adının üstünde duruyor.'],
      ['ece', 'Hoparlöre alıyorum. Sesini sen de duy.'],
      [N, 'Çalıyor. Bir. İki. Açılıyor.'],
      ['nazli', 'Ece. Canım.'],
      ['ece', 'Abla, pazartesi provasını iptal ettin. Neden? Hiç iptal etmezdin.'],
      [N, 'Hattın öbür ucunda bir duraklama. Kısa, bilinçli. Bir cümleyi bitirmeden durduran bir duraklama.'],
      ['nazli', 'Yorgunum. Kaptanı duydun mu?'],
      [N, 'Bir duraklama daha. Sonra ses alçalıyor, fısıltıya iniyor. Her kelime bir taş gibi yerine konuyor.'],
      ['nazli', 'Son vapurun kaptanı. Yirmi yıl bana bakmadı. Şimdi hiç bakmayacak.'],
      [N, 'Ece telefonu kapatıyor. Elleri titriyor. Sana bakıyor.'],
      [N, 'Son vapurun kaptanı. Aynı iki kelime. Aynı duraklama. Aynı taş taş kurulan fısıltı. Bir kayıtta, bir de şimdi, bir merdivenin ortasında.']],
      next: 'g5x' },

    // ---------- Cihangir’den iniş: Komiser ve Sevim ----------
    g5x: { set: 'sokak', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Cihangir’den Tophane’ye iniyorsun. Merdivenler bitmek bilmiyor; her basamakta biraz daha deniz, biraz daha rüzgâr.'],
      [N, 'Telefon titriyor. Komiser. Tek cümle: “Karaköy kameraları geldi.”'],
      [N, '“Yirmi üçten yarıma kadar iskelenin saçağının altında kimse yok. Bir balıkçı, bir simitçi, bir de siz. Bankta. On ikiye yirmi kala.”', 'mesaji_gosterdin'],
      [N, '“Mesajı bana göstermediniz” diyor, sesi düz. “Ama kameralar bana sizi gösterdi. Bankta. Yalnız. Ne beklediğinizi de biliyorum artık.”', '!mesaji_gosterdin'],
      [N, 'Komiser kapatıyor. Merdivenin dibinde bir araba duruyor; siyah, uzun, camları karartılmış. Arka cam iniyor.'],
      [N, 'Sevim Ulubay. Siyah gözlük yok bu sefer. Yüzü yine çıplak.'],
      ['sevim', 'Bin. Seni bir yere bırakırım. Konuşmamız lazım.'],
      [N, 'Biniyorsun. Arabanın içi deri ve soğuk parfüm kokuyor. Şoför bir şey duymuyormuş gibi yapmayı yıllardır biliyor.'],
      ['sevim', 'Kaydı dinledim. Ece’nin sesi dedim. Sonra eve gidip bir saat oturdum. Ece’nin sesi değil.', 'sevim_dinlesin'],
      ['sevim', 'Ece’nin sesi olsun istedim. Bunu biliyorum artık. Otuz yaş küçük bir kızdan nefret etmek kolay.', 'sevim_dinlesin'],
      ['sevim', 'Polis Cemal’in çantasını bana geri verdi. Bilgisayar, bülten, avukat zarfı. Bir de bir anahtar.'],
      [N, 'Çantasından küçük, eski, pirinç bir anahtar çıkarıyor. Ucunda bir kurdele; mavi, solmuş.'],
      ['sevim', 'Yirmi yıldır girmediğim odanın anahtarı. Cemal’in odası. Her şeyi sakladığı yer.'],
      ['sevim', 'Bir defter aradığını söylemiştin. Kahverengi. Belki orada. Belki hiçbir şey yok.', 'sevime_defter'],
      ['sevim', 'Yalnız açmak istemiyorum. Yanımda birinin olmasını istiyorum. Polis değil. Bora değil.'],
      [N, 'Anahtarı avucunda tutuyor. Sana uzatmıyor; yalnızca avucunu açık tutuyor, aranızda.']],
      ipucu: 'Bir kapının anahtarı şimdi bir kadının avucunda. Yanında olursan bir şey görürsün; polisle açtırırsan bir şey kanıtlarsın; açmamasını söylersen bir şey korursun.',
      choices: [
        { t: '“Yarın. Ben gelirim. Birlikte açarız.”', to: 'g5y', set: 'sevim_oda_evet', toast: 'Sevim avucunu kapattı.' },
        { t: '“Komiser Feride’yle açın. Ne çıkarsa delil olsun.”', to: 'g5y', set: 'sevim_oda_komiser', guven: { komiser: +1 } },
        { t: '“Açmayın. Yirmi yıl açmadınız; bir hafta daha bekleyin.”', to: 'g5y', set: 'sevim_oda_hayir' }] },

    g5y: { set: 'sokak', mood: 'gece', on: ['sevim'], lines: [
      ['sevim', 'Yarın. Öğleden sonra. Bebek’teki ev. Adresi yollarım.', 'sevim_oda_evet'],
      [N, 'Sevim anahtarı çantasına koymuyor. Avucunda tutmaya devam ediyor; araba Tophane’nin trafiğinde ilerlerken bile.', 'sevim_oda_evet'],
      ['sevim', 'Polis. Peki. Haklısın. Ne çıkarsa, kimin olursa olsun.', 'sevim_oda_komiser'],
      [N, 'Telefonunu çıkarıp Komiserin numarasını arıyor, mesaj bırakıyor. Sesi bir dul kadının değil; bir şirket yöneticisinin.', 'sevim_oda_komiser'],
      ['sevim', 'Bir hafta. Yirmi yıla bir hafta eklemek kolay. Haklısın.', 'sevim_oda_hayir'],
      [N, 'Ama bunu söylerken anahtarı avucunda daha sıkı tutuyor. Bir haftanın kolay olmayacağını ikiniz de biliyorsunuz.', 'sevim_oda_hayir'],
      [N, 'Araba Karaköy’de duruyor. İniyorsun. Sevim camı kapatmadan önce bir şey söylüyor.'],
      ['sevim', 'Kaptan Hayri’yi tanırdım. Her perşembe Cemal’e salonu açardı. Cemal ona hep parayı masaya bırakırdı; eline vermezdi.'],
      ['sevim', 'Bir kere sordum. “Eline vermeyi bir kere denedim” dedi. “Bir daha denemem.” Neden dediğini bugün anladım.'],
      [N, 'Yirmi iki yıl önce bir zarf. Sonra yirmi iki yıl boyunca masaya bırakılan paralar. Bir adam bir kere bir eli kirletmiş, sonra hep masayı kirletmiş.'],
      [N, 'Cam kapanıyor. Araba uzaklaşıyor. Kaldırımda duruyorsun; kendi yansımanı bir dükkân camında görüyorsun. Yorgun. Islak saçlar.']],
      next: 'g6' },

    // ---------- Emniyet, akşam: Metin ----------
    g6: { set: 'resmi_daire', mood: 'gergin', on: ['komiser', 'metin'], lines: [
      [N, 'Akşam altı. Komiser seni aramış; tek cümle: “Emniyete gelin.” Bir şey sormadan geliyorsun.'],
      [N, 'Koridor. Aynı linolyum, aynı plastik sandalyeler. Sandalyelerin birinde biri oturuyor; iki polisin arasında.'],
      [N, 'Lacivert tulum. Avucunda dünkü kesiğin üstünde beyaz bir sargı. Bileklerinde kelepçe.'],
      [N, 'Metin.'],
      [N, 'Seni görünce kalkmaya çalışıyor; polis omzundan tutup oturtuyor. Yüzü kireç gibi. Gözleri seninkileri arıyor, bulunca kaçıyor.'],
      ['komiser', 'Kaptanın telefonu. Üstünde onun parmak izleri var. Kenarlarda, ekranda, her yerde.'],
      ['komiser', 'Kendisi diyor ki telefonu her gün makine dairesinde şarj ederdi; Kaptanın telefonu eskiymiş, şarjı tutmazmış. Olabilir.'],
      ['komiser', 'Ama yirmi üçü kırkta nerede olduğunu söylemiyor. Akşam dokuzda vapurdan çıkmış. Gece yarısı tersaneye bekçi çağırmış. Arada üç saat.'],
      ['komiser', 'Üç saat boyunca nerede olduğunu soruyorum. “Söyleyemem” diyor. Başka bir şey demiyor.'],
      [N, 'Dün gece tersanede ellerine bir mendil sarmıştın. Şimdi aynı ellerde kelepçe.'],
      [N, 'Kuzguncuk yokuşunda bir balkon kapısı açılıp kapanmıştı. Bundan sonra burada başka bir şey oldu diyeceğim, demişti.', 'yokusta_opustun'],
      [N, 'Kuzguncuk yokuşunda sana demişti: anlatsaydım o adamı ben öldürmüşüm gibi bakacaktın.', 'yokusta_sordun'],
      [N, 'Koridorun ucunda bir kapı açık. İçeride Yusuf Reis, bastonuna dayanmış, bir memura bir şey anlatıyor. Sesini yükseltmiyor ama memur ona dik dik bakamıyor.'],
      [N, 'Oğlunu görmek için gelmiş. Yirmi iki yıl sonra bir karakola, bir tayfanın inadıyla.'],
      [N, 'Komiser seni koridorda bırakıyor. “Beş dakika” diyor. “Benim bu beş dakikayı görmemem lazım.”']],
      ipucu: 'Bir kelepçenin önünde ne dediğin, bir adamın sana neyi söyleyeceğini değil, neyi hiç söylemeyeceğini belirler.',
      choices: [
        { t: 'Yanına otur: “Sana inanıyorum. Nerede olduğunu sormayacağım.”', to: 'g6a', set: 'metine_inandim', guven: { metin: +1 }, toast: 'Metin’in omuzları indi.' },
        { t: '“Nerede olduğunu söyle. Bana söyle. Kimseye söylemem.”', to: 'g6b', set: 'metine_sordun' },
        { t: 'Bir şey söyleme. Yalnızca bak.', to: 'g6c', set: 'metine_sustun', guven: { metin: -1 } }] },

    g6a: { set: 'resmi_daire', mood: 'gergin', on: ['metin'], lines: [
      [N, 'Yanına oturuyorsun. Polislerden biri bir adım geri çekiliyor; Komiser bir şey söylemiş olmalı.'],
      [N, 'İnandığını söylüyorsun. Sormayacağını.'],
      [N, 'Metin’in omuzları iniyor. Başını duvara yaslıyor. Gözlerini kapatıyor.'],
      ['metin', 'Sormaman... en kötüsü bu. Sormasan söylemek istiyorum.'],
      ['metin', 'Ama söyleyemem. Söylersem... söylersem çok saçma olur. Bir adam öldü ve ben...'],
      [N, 'Cümlesini bitirmiyor. Kelepçeli ellerini dizlerinin üstünde birleştiriyor; bir dua gibi değil, bir utanç gibi.'],
      ['metin', 'Bir gün söylerim. Gülersin. Söz.'],
      [N, 'Koridorun ucunda Yusuf Reis duruyor. Oğluna bakıyor. Sonra sana. Bastonunun çapa biçimindeki sapını bir kere yere vuruyor; bir selam, bir onay.']],
      next: 'g6x' },

    g6b: { set: 'resmi_daire', mood: 'gergin', on: ['metin'], lines: [
      [N, 'Soruyorsun. Kimseye söylemeyeceğine söz veriyorsun.'],
      [N, 'Metin sana bakıyor. Uzun. Bir şey söyleyecek; dudakları kıpırdıyor. Sonra kızarıyor. İs yok bu sefer; kızarıklık çıplak.'],
      ['metin', 'Sana söyleyemem. Herkese söylerim belki; sana söyleyemem.'],
      ['metin', 'Bu kadarını anla. Bu kadarı bir cevap.'],
      [N, 'Anlamıyorsun. Ya da anlamaya başlıyorsun ama aklının bir köşesi buna izin vermiyor; bir adam öldü, kelepçeler var, saatler var.'],
      [N, 'Metin başını eğiyor. Ensesinde, yakasının altında, bir susam tanesi. Bir simit susamı. Saçma bir ayrıntı; aklında kalıyor.']],
      next: 'g6x' },

    g6c: { set: 'resmi_daire', mood: 'gergin', on: ['metin'], lines: [
      [N, 'Bir şey söylemiyorsun. Yalnızca bakıyorsun.'],
      [N, 'Metin bakışını karşılıyor. Bir saniye. İki. Sonra gözlerini indiriyor.'],
      ['metin', 'Sen de mi?'],
      [N, 'İki kelime. Ece’nin perşembe gecesi sana söylediği iki kelime. Sen de.'],
      [N, 'Bir şey söylemek istiyorsun artık. Ama koridorun ucundan Komiser geliyor; beş dakika bitmiş.'],
      [N, 'Polis Metin’i kaldırıyor. Yanından geçerken omzu omzuna değmiyor. Aradaki mesafeyi ikiniz de koruyorsunuz; bir karış, bir yokuş, bir kelepçe.']],
      next: 'g6x' },

    g6x: { set: 'resmi_daire', mood: 'gece', on: ['yusuf'], lines: [
      [N, 'Emniyetin merdivenlerinde Yusuf Reis. Bastonuna dayanmış, basamakların ortasında duruyor; ne iniyor ne çıkıyor.'],
      [N, 'Seni görünce bastonunu sol eline alıyor. Sağ elini uzatıyor. Sıkıyorsun; avucu kuru, sert, bir halatın hatırasını taşıyor.'],
      ['yusuf', 'Oğlum katil değil. Bunu sana söylemem gerekmez. Ama söylüyorum; ben söylemeye yeni başladım, alışamadım.'],
      ['yusuf', 'Dün akşam bana uğradı. Sekiz gibi. İki simit aldı fırından; birini bana bıraktı. Öbürünü poşete koydu.'],
      ['yusuf', '“Kime” dedim. “Birine” dedi. Kızardı. Yirmi iki yıldır görmediğim bir şey; oğlum kızardı.'],
      [N, 'Yaşlı adam bunu söylerken bıyığının altından gülümsüyor. Sonra gülümsemesi gidiyor; bir karakolun merdivenindeler.'],
      ['yusuf', 'O birine sor. O biri biliyorsa, oğlum kurtulur. O biri bilmiyorsa, oğlum susmaya devam eder. Babasına çekmiş.'],
      [N, 'Merdivenleri yavaşça iniyor. Her basamakta bastonu önce, sonra ayağı. Bir tayfanın, bir kalası iner gibi.'],
      [N, 'Birine. Kim? Simit. Bu hafta herkes sana simit verdi. Kafanın içinde bir şey kıpırdıyor; henüz adını koyamıyorsun.']],
      next: 'g7' },

    // ---------- Moda sahili, gece ----------
    g7: { set: 'sokak', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Gece on. Moda sahili. Rüzgâr, ıslak çimler, karanlıkta parlayan bir bank. Kalamış’ın ışıkları suyun üstünde titriyor.'],
      [N, 'Eve yürüyorsun. Yürümek istedin; taksiye binmek bir şeyi bitirmek gibi geldi.'],
      [N, 'Sahildeki çay bahçesinin kapanmış masalarının arasında biri yürüyor. Koyu, uzun bir palto. Yaka kalkık. Ellerini ceplerine sokmuş.'],
      [N, 'Sesi yok. Çakılların üstünde bile ses çıkarmıyor. Topuksuz.'],
      [N, 'Nazlı. Seni görmedi. Ya da gördü, görmemiş gibi yapıyor; Kaptanın yirmi yıl yaptığı gibi.'],
      [N, 'Kıyıya iniyor. Moda iskelesinin eski, kapalı ahşap binasının önünde duruyor. Denize bakıyor.'],
      [N, 'Ona git, demiştin. Dinle. Dün gece bir kalasın başında bir kaptanı dinledi mi?', 'nazli_git'],
      [N, 'Bu sabah Komisere “önce ona soracağım” dedin. Şimdi soracak yerdesin.', 'nazliya_once'],
      [N, 'Telefonunda mesajı. Karaköy’de kalasın başında bekledim. Ve senin kendi saatlerin: Karaköy, on ikiye yirmi kala, bomboş bir iskele.'],
      [N, 'Bir 112 kaydı. Bir bilek. Bir topuksuz iz. Bir kelepçe; yanlış bileklerde.'],
      [N, 'Nazlı iskelenin eski ahşap korkuluğuna yaslanıyor. Bir eli cebinde, öbürü korkulukta. Parmakları tahtanın üstünde bir şey yazar gibi kıpırdıyor; bir cümle, görünmez.'],
      [N, 'Rüzgâr paltosunun eteğini savuruyor. Altından siyah, ince bir kazak görünüyor. Yumuşak, mat bir yün. Kaşmir olabilir.']],
      ipucu: 'Yalanı yüzüne söylersen ne yapacağını görürsün. İnanmış gibi yaparsan ne yaptığını görürsün. Takip edersen ne sakladığını görürsün.',
      choices: [
        { t: 'Yanına in: “Dün gece Karaköy’deydim. Sen yoktun.”', to: 'g7a', set: 'nazli_yalan_yuz', guven: { nazli: -1 } },
        { t: 'Yanına in, yumuşak: “Kaptanı duydum. Üzgünüm. Sen iyi misin?”', to: 'g7b', set: 'nazli_inanmis', guven: { nazli: +1 } },
        { t: 'Görünme. Uzaktan izle.', to: 'g7c', set: 'nazli_takip' }] },

    g7a: { set: 'sokak', mood: 'gergin', on: ['nazli'], lines: [
      [N, 'Yanına iniyorsun. Çakıllar senin ayağının altında ses çıkarıyor; onunkinin altında çıkarmamıştı.'],
      [N, 'Dün gece Karaköy’de olduğunu söylüyorsun. On ikiye yirmi kala. Bomboş bir iskele.'],
      [N, 'Nazlı denizden gözünü ayırmıyor. Bir süre hiçbir şey söylemiyor. Sonra gülümsüyor; denize.'],
      ['nazli', 'Biliyorum. Seni gördüm.'],
      ['nazli', 'Bankta oturuyordun. Bankın tahtasında bir vapur çizili. Bacasından üç çizgi duman.'],
      [N, 'Kanın donuyor. O banka oturdun. O vapuru gördün. Kimse yoktu.'],
      ['nazli', 'Saçağın altındaydım. Karanlıkta. Sen bana bakmadın; ben sana baktım.'],
      ['nazli', 'Bir gazeteci bir iskelede kimseyi görmezse, orada kimse yok demek değildir. Bunu yaz bir yere.'],
      [N, 'Bankın üstündeki vapur çizimi. Bunu nereden biliyor? Orada oturmuş olabilir; başka bir gece. Her perşembe Karaköy’e gider.'],
      [N, 'Ya da gerçekten oradaydı. Ya da bu hafta senin her adımını biliyor. Hangisi daha korkunç?'],
      ['nazli', 'İyi geceler. Üşüme. Kazağın yok bu gece.']],
      next: 'g8' },

    g7b: { set: 'sokak', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Yanına iniyorsun. Kaptanı duyduğunu, üzgün olduğunu söylüyorsun.'],
      [N, 'Nazlı başını sana çeviriyor. Yüzünde şaşkınlık var; gerçek, kısa bir şaşkınlık. Bu hafta kimse ona iyi misin diye sormamış.'],
      ['nazli', 'İyi miyim. Bilmiyorum. Yazarlar bunu bilmez; yazar, sonra okur, sonra anlar.'],
      ['nazli', 'Dün gece bekledim. Gelmedi. Bu sabah haberlerde gördüm.'],
      [N, 'Yalanı kolay söylüyor. Bir sahnenin bilinen satırı gibi. Ama sesi bir yerde, “gelmedi” kelimesinde, bir milim kayıyor.'],
      ['nazli', 'Yirmi iki yıl bana bakmadı. Dün gece bakacaktı. Bir şey söyleyecekti.'],
      ['nazli', 'Ne söyleyecekti, biliyor musun? Sen biliyorsun. Yüzünden okunuyor.'],
      [N, 'Babasının ölümünü ona sen anlatmıştın. Para verdim, kalktı. Şimdi o parayı alan adam da öldü.', 'nazliya_soyledin'],
      [N, 'Elini koluna koyuyor. Kuru, serin. Bergamot.'],
      ['nazli', 'Teşekkür ederim. Sordun. Bu hafta kimse sormadı.'],
      [N, 'Elini kolundan çekiyor. Paltosunun cebine koyuyor; cebin içinde bir kâğıdın hışırtısı.'],
      [N, 'Kıyı boyunca yürüyüp gidiyor. Çakıllarda yine ses yok. Bir an dönüp bakıyor, gülümsüyor; sonra karanlıkta, Kadıköy’e doğru, kayboluyor.']],
      next: 'g8' },

    g7c: { set: 'sokak', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Kapanmış çay bahçesinin tentesinin altında duruyorsun. Karanlık. Nazlı seni görmüyor.'],
      [N, 'Paltosunun iç cebinden bir şey çıkarıyor. Katlanmış bir kâğıt. Dört kere katlanmış; buradan bile görüyorsun.'],
      [N, 'Açıyor. Sahilin tek lambasının ışığına tutuyor. Okuyor. Dudakları kıpırdıyor.'],
      [N, 'Kâğıdın kenarı tırtıklı. Bir defterden koparılmış. Mavi çizgili bir sayfa; seyir defterlerinin sayfası gibi.'],
      [N, 'Rüzgâr bir an kâğıdı elinden çekiyor. Nazlı iki eliyle tutuyor. O an kâğıdın yüzü sana dönüyor: iri, yuvarlak bir el yazısı. Bastırarak yazılmış.'],
      [N, 'Kaptanın yazısı. Seyir defterindeki gibi. Yirmi üçü otuz sekiz, makine arızası. Telsiz arızalı. Aynı el.'],
      [N, 'Nazlı kâğıdı yeniden dört kere katlıyor. Kenarlarını tırnağıyla bastırıyor. İç cebine koyuyor.'],
      [N, 'Sonra elini cebin üstüne koyup bir süre öyle duruyor. Denize bakarak. Bir şeyi göğsünde tutan biri gibi.'],
      [N, 'Kaptanın sol göğüs cebi boştu. Düğmesi açıktı. Kim aldı, ne aldı; şimdi biliyorsun. Ama bildiğini kanıtlayamıyorsun.']],
      next: 'g8' },

    // ---------- Apartman: kapıcı ----------
    g8: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Apartmanın kapısı. Giriş katında kapıcı dairesinin ışığı yanık. Nurettin Efendi kapının önünde, terlikleriyle, bir sigara içiyor.'],
      [N, 'Seni görünce sigarasını söndürüyor. Bu saatte söndürmez; bir şey söyleyecek demek.'],
      [N, '“Evladım” diyor. “Dün gece biri seni bekledi. Kapının önünde, şu basamakta.”'],
      [N, '“Genç bir adam. Lacivert tulumlu. Elinde bir poşet; simit kokuyordu. Saat on biri geçe geldi, gece yarısını geçe gitti.”'],
      [N, '“Zile basmadı. Basmadı ama gitmedi de. Bir ara poşetten bir simit çıkarıp yedi; sonra pişman oldu, poşeti katlayıp yine bekledi.”'],
      [N, '“Sonra telefonu çaldı. Fırladı. Simidi basamakta unuttu.”'],
      [N, 'Nurettin Efendi’nin sesi utangaç. Kiracıların özel işine karışmaz; otuz yıldır bu apartmanda kimsenin kimseyi beklediğini anlatmamış.'],
      [N, 'Kapıcı içeri girip bir poşet getiriyor. Katlanmış, buruşmuş. İçinde bir simit, soğuk, sert. Susamları dökülüyor.'],
      [N, 'Ensesinde bir susam tanesi vardı. Kelepçenin önünde. Saçma bir ayrıntı diye düşünmüştün.', 'metine_sordun'],
      [N, 'Sana söyleyemem, demişti. Herkese söylerim belki; sana söyleyemem.'],
      [N, '“Oğlan kapının üstüne bir kamera taktı geçen ay” diyor Nurettin Efendi. “Hırsız var diye. Kaydediyor. Ben bakmasını bilmem; oğlan bilir.”'],
      [N, 'Yirmi üçü kırk. Bir kadının sesi Hasköy’de 112’yi ararken, bir adam Moda’da bir basamakta simit yiyordu. Ve kapının üstünde bir göz bunu görüyordu.']],
      ipucu: 'Bir kamera bir adamı kurtarabilir. Ama kurtardığı şey bir adamın utancı da olabilir. Kime, nasıl göstereceğin önemli.',
      choices: [
        { t: 'Kapıcının oğlunu çağır, kaydı birlikte izle.', to: 'g8a', set: 'kamera_izledin', guven: { metin: +1 } },
        { t: 'Hemen Komiseri ara: “Metin’in yirmi üçü kırkta nerede olduğunu biliyorum.”', to: 'g8b', set: 'kamera_komisere', guven: { komiser: +1 } },
        { t: '“Nurettin Efendi, bunu kimseye söylemeyin. Önce ben konuşacağım onunla.”', to: 'g8c', set: 'kamera_sakla' }] },

    g8a: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Kapıcının oğlu on altı yaşında, uykulu, kulağında kulaklık. Telefonunda bir uygulama açıyor, kaydı geri sarıyor.'],
      [N, 'Yirmi üç on iki. Basamakta bir gölge. Lacivert tulum. Bir poşet.'],
      [N, 'Yirmi üç yirmi. Metin zile uzanıyor. Duruyor. Elini çekiyor. Basamağa oturuyor.'],
      [N, 'Yirmi üç otuz bir. Ayağa kalkıyor, gidecek gibi oluyor. Dönüyor, yeniden oturuyor.'],
      [N, 'Yirmi üç kırk. Poşetten bir simit çıkarıyor. Bir ısırık. Sonra simide bakıp kendi kendine gülüyor; başını iki yana sallıyor.'],
      [N, 'Yirmi üç kırk. Hasköy’de bir kadın 112’yi arıyor. Moda’da bir adam simidine gülüyor.'],
      [N, 'On iki on yedi. Telefonu çalıyor. Fırlıyor. Koşuyor. Simit basamakta kalıyor.'],
      [N, 'Oğlan kaydı telefonuna aktarıp sana yolluyor. “Abla mı, abi mi, ne diyeyim” diyor. “Bu adam seni çok seviyor galiba.”'],
      [N, 'Kaydı bir daha izliyorsun. Bu sefer yalnızca yirmi üçü kırkı. Metin’in ısırdığı simide bakıp gülüşünü. Kendi kendine bir şey söylüyor; ses yok, dudakları okunuyor.'],
      [N, '“Aptal” diyor kendine. Ya da “ayıp”. Ya da adını. Emin olamıyorsun; üçünü de istiyorsun.'],
      [N, 'Bunu söyleyip kulaklığını takıyor ve gidiyor. Sen basamakta, ekranın ışığında, bir simidin soğumuş yarısını elinde tutarak kalıyorsun.']],
      next: 'g9' },

    g8b: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Komiseri arıyorsun. Hattın öbür ucunda bir sessizlik, sonra bir iç çekiş.'],
      [N, '“Kapıcınızın oğlunun kamerası” diyor. “Bir saat önce öğrendik. Kapıcınız akşamüstü karakola gelip anlattı. Siz yokken.”'],
      [N, 'Şaşırıyorsun. Nurettin Efendi arkanda başını kaşıyor; “Ben söyledim sana demedim mi” der gibi.'],
      [N, '“Kayıt elimizde” diyor Komiser. “Ama bir sorun var. Bu gece Metin’in serbest kalması o kayıt yüzünden olmayacak.”'],
      [N, 'Ne demek istediğini soruyorsun. Komiser bir süre susuyor.'],
      [N, '“Bir saat önce biri karakola geldi” diyor. “Kendi isteğiyle. İfade veriyor. Hâlâ.”'],
      [N, 'Kim olduğunu soruyorsun. Komiser cevap vermiyor. Hattın öbür ucunda bir kapının açılıp kapanışı; bir masa, bir sandalye.'],
      [N, '“Bekleyin” diyor. “Size bir saat sonra ararım. Bu gece uyumayın.” Kapatıyor.']],
      next: 'g9' },

    g8c: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Nurettin Efendi’ye kimseye söylememesini rica ediyorsun. Önce sen konuşacaksın.'],
      [N, 'Kapıcı başını kaşıyor. “Söyledim ama” diyor. “Akşamüstü. Karakola gittim. Bir genç adam içerideymiş, haberlerde gördüm, tanıdım.”'],
      [N, '“Vicdan” diyor. “Simit yiyen adam katil olmaz. Ben öyle bilirim.”'],
      [N, '“Bir de” diyor, “o genç adam gitmeden önce basamağa bir şey yazdı. Tebeşirle. Sabah sildim, temizlik günüydü. Bir kalp miydi, bir vapur muydu, bilmem.”'],
      [N, 'Gülüyorsun. Gözlerin yanıyor. Bir kapıcı, bir simit, bir vicdan. Bu hafta seni en çok kurtaran şeyler bunlar.'],
      [N, 'Nurettin Efendi basamaktaki simit poşetini sana veriyor. “Al” diyor. “Senin için alınmış. Sahibine sen götür.”'],
      [N, 'Poşeti alıyorsun. Hafif. İçinde yarım bir simit. Bir hafta önce bir simidin bu kadar ağır gelebileceğini bilmezdin.'],
      [N, 'Telefonun titriyor. Komiser.']],
      next: 'g9' },

    g9: { set: 'apartman', mood: 'gergin', on: ['komiser'], son: true, lines: [
      [N, 'Gece yarısını yirmi geçiyor. Telefon kulağında. Komiserin sesi bu hafta hiç duymadığın kadar yorgun.'],
      ['komiser', 'Metin serbest. Kapıcınızın kamerası doğruyu söylüyor; on bir buçukta Moda’daymış. Bir basamakta. Simit yiyormuş.'],
      [N, 'Kaydı izledin. O gülüşü gördün. Komiser de izlemiş olmalı; sesinde bir şey yumuşuyor.', 'kamera_izledin'],
      ['komiser', 'Ama asıl haber o değil.'],
      ['komiser', 'Saat on birde Nazlı Erk karakola geldi. Kendi isteğiyle. Avukatsız. Bir saat yirmi dakika ifade verdi.'],
      [N, 'Elin telefonu sıkıyor.'],
      ['komiser', 'Pazar gecesi Hasköy’deymiş. Karaköy değil. Size yalan söylediğini kabul ediyor; korktuğu için, diyor.'],
      ['komiser', 'Kaptan onu tersaneye çağırmış. Köşkte konuşmuşlar. Kaptan ona bir şey itiraf etmiş.'],
      [N, 'Komiser duruyor. Hattın içinde bir kâğıdın çevrilişi.'],
      ['komiser', 'İfadesine göre Kaptan Hayri, perşembe gecesi Cemal Ulubay’ı kendisinin öldürdüğünü söylemiş.'],
      ['komiser', '2003 yüzünden. Cemal basın toplantısında parayı, zarfı, Kaptanın adını söyleyecekmiş. Kaptan kırk yılını kaybedecekmiş.'],
      ['komiser', 'Perşembe gecesi motor durduğunda köşkten inip sürgülü kapıdan girmiş, demiş. Sonra telefonu kurmuş. Sonra Nazlı’ya bir şans vermek istemiş; Rıza’nın kızına, itiraf ederek.'],
      ['komiser', 'Sonra kalasa çıkmış. Atlamış. Nazlı Erk bileğinden tutmuş. Tutamamış. 112’yi aramış. Korkup kaçmış.'],
      [N, 'Bilekteki ince parmaklı el. Bir 112 kaydı. Kalasta topuksuz bir iz. Dört kere katlanmış bir peçete. Hepsi şimdi bir hikâyenin içinde, yerli yerinde.'],
      [N, 'Kendi delillerini, kendi eliyle, bir hikâyeye diziyor. Ve hikâyenin katili ölü; itiraz edemez.'],
      [N, 'Moda sahilinde göğsüne bastırdığı kâğıt. Kaptanın yazısı. Onu ifadesinde anlattı mı?', 'nazli_takip'],
      [N, 'Moda sahilinde sana “seni gördüm” demişti. Bankta, vapur çiziminin üstünde. O zaman da bu hikâyeyi kuruyor muydu?', 'nazli_yalan_yuz'],
      ['komiser', 'İfadesini okurken bir kere ağladı. Bir kere. Babasından söz ederken değil; Kaptanın kasketinden söz ederken. Suya düşmüş, demiş, kasketi suyun üstünde kaldı.'],
      ['komiser', 'Bir de sürekli bir şey düzeltiyordu. Ceketinin yakasını, defterinin köşesini, kalemin kapağını. Her cümlenin sonunda.'],
      [N, 'Her cümlenin sonunda. Kalemini kâğıttan kaldırıp bir an bekleyen, sonra işaretini koyan bir el. Bir ifade masasında, bir polisin önünde.'],
      ['komiser', 'İfadenin sonunda imzasını attı. Altına bir şey ekledi. Kendi el yazısıyla. Okuyayım mı?'],
      [N, 'Evet diyorsun. Sesin çıkmıyor; yine de duyuyor.'],
      ['komiser', '“Kaptan bana bir şans vermek istedi; ben de ona bir şans vermek istedim. Ölüler kendilerini savunamaz. Ben onu savundum; bu ifadeyle.”'],
      [N, 'Noktalı virgül. Komiser bunu okumuyor; ama sen duyuyorsun. Bir yerde, cümlenin ortasında, o minicik, kıvrık durak.'],
      ['komiser', 'Savcı memnun. İki dosya, bir katil, bir intihar. Basın memnun. Herkes memnun.'],
      ['komiser', 'Ben memnun değilim. Ama ben kimim ki.'],
      [N, 'Komiserin hattından bir çakmak sesi geliyor. Sigara içmediğini düşünmüştün. Belki içmiyordur; belki yalnızca çakmağı açıp kapatıyordur.'],
      [N, 'Bunu söylerken sesi bir an kırılıyor. Sonra toparlanıyor.'],
      ['komiser', 'Kaptanın cenazesi çarşamba. Karaköy’den kalkacak. Vapurla, Kadıköy’e. Şirket bir vapur ayırmış. Nilüfer Hanım değil.'],
      ['komiser', 'Kaptan Hayri perşembe gecesi motor durduğunda neredeydi? Siz söyleyin. Ben size soruyorum; ilk kez.'],
      [N, 'Yirmi üçü otuz sekizde motor durdu. Kaptan köşkteydi; camın arkasında, telsizin ahizesini ağzına dayamış, bağırıyordu. Sen gördün. Metin gördü.', 'guvertede'],
      [N, 'Yirmi üçü otuz sekizde motor durdu. Sen salondaydın. Kaptan neredeydi? Gözünle görmedin; ama biri gördü.', 'izledin'],
      [N, 'Ama Cemal yirmi üçü otuz civarında ölmüştü. O saatte Kaptan neredeydi? Kim biliyor?'],
      [N, 'Kaptanın yırtık sayfasında ne yazıyordu? Ve o sayfa şimdi, kimin göğsünde?'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: 2004. Bir ölüyü suçlu ilan eden bir şehir, Cihangir’de yirmi iki yıldır susan bir editör ve bir kalem izinin altından çıkan tek bir satır.' }
  }
};
