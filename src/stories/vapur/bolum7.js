import { N } from '../_ortak.js';
import { komiser, yusuf } from './kadro.js';

// Birinci Mevki · 1. Sezon · Bölüm 7: "Telefondaki Ses"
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
    g1: { set: 'resmi_daire', bolum: 'Bölüm 7 · Telefondaki Ses', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Bir adam boğuldu ve son kelimeleri bir kadının sesiyle bir kayda geçti. Bu sabah o kaydı dinleyebilecek tek kişi sensin; ya da dinletebilecek.'],
      [N, 'Kadıköy Emniyeti, pazartesi, sabah yedi buçuk; aynı kirli yeşil duvarlar, aynı sabit floresan. Masada bu sefer bir poşet değil, bir dizüstü bilgisayar var.'],
      [N, 'Komiser Feride uyumamış; gözaltları mor ama topuzu yine kusursuz. Önünde üç boş plastik bardak ve yarıya inmiş bir dördüncü.'],
      ['komiser', 'Kaptan Hayri boğulmuş. Kalbi de durmuş; hangisi önce, Adli Tıp söyleyecek.'],
      ['komiser', 'Gece yarısı Karaköy’deydiniz, Kaptanı beklediniz. Kaç kişi sizi gördü?'],
      [N, 'Bir balıkçı, bir simitçinin indirilmiş tentesi, bir bank ve bankta çakıyla çizilmiş bir vapur; kimse.'],
      [N, 'Taksiye atlayıp tersaneye koştun; taksicinin fişi cebinde, saat on iki kırk. Komiser fişe bakıp defterine yazıyor.', 'tersaneye_kostun'],
      ['komiser', 'Kaptanla bir randevunuz vardı. Ona bir telefon geldi, yirmi üçü beşte. Rıza’nın kızı. Sonra yirmi üçü kırkta 112.'],
      [N, 'Telefon cebinde ve içinde gece yarısını elli iki geçe gelmiş bir mesaj var: “Karaköy’de kalasın başında bekledim; Kaptan gelmedi.”'],
      [N, 'O mesajın ilk cümlesini sen kurdun: git, dinle. Nazlı gitti; ama nereye?', 'nazli_git'],
      [N, 'Gitme demiştin, Nazlı da haklı olanı hiç seçmediğini yazmıştı. Gitti; ama nereye?', 'nazli_gitme'],
      [N, 'Cevap vermemiştin; Nazlı cevapsızlığı da bir cevap gibi okumuş ve gitmiş. Nereye?', 'nazli_cevapsiz'],
      [N, 'Akşam sekizde onu aramıştın: evdeyim, yazıyorum, belki giderim, belki gitmem.', 'nazliyi_aradin6'],
      [N, 'Komiser cebinde bir yük taşıdığını görüyor; bu hafta bunu herkes görüyor.']],
      ipucu: 'Bir mesajı göstermek bir kapıyı polise açar. Saklamak onu sana bırakır. Önce sahibine sormak ise bir kadına son bir şans vermektir; Kaptanın yaptığı gibi.',
      choices: [
        { t: 'Mesajı göster: “Bu saatte Karaköy’deydim. O yoktu.”', to: 'g1a', set: 'mesaji_gosterdin', guven: { komiser: +1 }, toast: 'Komiser ekrana uzun uzun baktı.' },
        { t: 'Mesajı gösterme. Yalnızca saatleri anlat.', to: 'g1b', set: 'mesaji_sakladin' },
        { t: '“Önce ona soracağım. Sonra size.”', to: 'g1b', set: 'nazliya_once', guven: { komiser: -1, nazli: +1 } }] },

    g1a: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Telefonu masaya koyup ekranı Komisere çeviriyorsun.'],
      [N, 'İki kez okuyor, sonra mesajın üstündeki saate, sonra taksi fişine, sonra kendi defterine bakıyor.'],
      ['komiser', 'On bir buçuktan on ikiye kadar Karaköy. Siz on ikiye yirmi kala oradaydınız.'],
      ['komiser', 'İskele büyüktür. Saçak uzundur. Bir avukat bunu söyler.'],
      [N, 'Bunu söylerken sesinde hiç inanç yok; bir avukatın sesini taklit ediyor, hem de bilerek kötü taklit ediyor.'],
      ['komiser', 'Karaköy iskelesinde üç kamera var. Bugün öğlene kadar kayıtlar gelir. Bir kadın saçağın altında yarım saat durduysa, görürüz.'],
      [N, 'Telefonunun fotoğrafını çekiyor; mesaj artık bir delil, yalnızca senin cebinde değil, bir dosyada.'],
      ['komiser', 'Teşekkür ederim. Bunu göstermek kolay değildi. Bu kadın size romanını verdi.'],
      [N, 'Bir memur kapıyı tıklatıp başını uzatıyor; Komiser elini kaldırıyor ve memur başını geri çekiyor, kapı yine kapanıyor.'],
      [N, 'Telefonunu geri alıyorsun; mesaj ekranda hâlâ duruyor. Artık yalnızca senin değil, ve bu tuhaf bir şekilde yükünü hem hafifletiyor hem ağırlaştırıyor.']],
      next: 'g2' },

    g1b: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Telefonu cebinde tutup saatleri anlatıyorsun: Karaköy, bank, balıkçı, Metin’in telefonu, tersane.'],
      [N, 'Komiser yazıyor; cebine bir kez bakıyor, sonra bir daha bakmıyor.'],
      [N, '“Önce ona soracağım” diyorsun ve Komiser kalemini masaya bırakıyor.', 'nazliya_once'],
      ['komiser', 'Kaptan da önce ona sormak istedi. Bir şans. Sonuç ortada.', 'nazliya_once'],
      ['komiser', 'Ben size bir şey yasaklayamam. Ama bir şey isteyebilirim: o kadına bir şey sorarken bir kalasın üstünde durmayın.', 'nazliya_once'],
      ['komiser', 'Bir şey saklıyorsunuz. Saklamak hakkınız. Ben de bulmayı hakkım sayarım.', 'mesaji_sakladin'],
      ['komiser', 'Karaköy iskelesinin kameraları öğlene gelir. Siz söylemeseniz de oranın kamerası söyler.'],
      [N, 'Telefonun cebinde ağırlaşıyor. Perşembe gecesi o cepte başkasının telefonu vardı; şimdi kendi telefonun bile başkasının sırrını taşıyor.']],
      next: 'g2' },

    g2: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser dizüstü bilgisayarı kendine çevirip bir dosya açıyor; ekranda kırk saniyelik kısa bir ses dalgası var.'],
      ['komiser', '112 kaydı. Yirmi üçü kırk. Kaptanın telefonundan.'],
      ['komiser', 'Bunu size dinletmem yasak değil. Ama doğru da değil. Bir tanık sesi tanıyabilir; ama bir tanık bir sesi tanıdığına da inanabilir. Bu ikisi farklı.'],
      [N, 'Kulaklığı sana uzatmıyor; yalnızca masanın üstüne, ikinizin arasına koyuyor.'],
      [N, 'Kaptanı sen tanıyordun: iki gece, bir köşk, bir telefon. Ama bu sesi kim tanıyabilir? Bu sesi kim yıllarca, her hafta duymuş olabilir?'],
      [N, 'Ece. Pazartesi prova okumaları; en ağır sahnede sesini kısar, demişti.', 'ece>=3'],
      [N, 'Sevim. Otuz iki yıl bir yapımcının evinde; yapımcının yanında yirmi yıl çalışmış bir kadının sesini tanımaması imkânsız.']],
      ipucu: 'Sesi kendin dinlersen bir kayıt bilirsin. Birine dinletirsen bir tanık kazanırsın; doğru kişiyse.',
      choices: [
        { t: 'Kulaklığı tak. Dinle.', to: 'g2a', set: 'kaydi_dinledin', delil: 'ses_kaydi' },
        { t: '“Ece Dalgıç’a dinletin. O sesleri tanır.”', to: 'g2b', set: 'ece_dinlesin', guven: { ece: +1, komiser: +1 } },
        { t: '“Sevim Hanım’a dinletin.”', to: 'g2c', set: 'sevim_dinlesin' }] },

    g2a: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Kulaklığı takıyorsun: bir cızırtı, bir rüzgâr, uzakta bir köpek.'],
      [N, 'Sonra bir kadın sesi; alçak, fısıltıya yakın, ama net, her kelime bir taş gibi yerine konuyor.'],
      [N, '“112. Hasköy tersanesi. Bir adam suya düştü.”'],
      [N, 'Bir duraklama; kısa, bilinçli, bir cümleyi bitirmeden durduran bir duraklama.'],
      [N, '“Son vapurun kaptanı. Çabuk.”'],
      [N, 'Operatör adını ve yerini soruyor; kadın cevap vermiyor ve hat kapanıyor.'],
      [N, 'Son vapurun kaptanı; bir adın değil, bir unvanın sesi. Kaptan da onu telefonuna Rıza’nın kızı diye kaydetmişti. Unvanlar, unvanlar.'],
      [N, 'Sesi tanıyor musun? Yoksa tanıdığına mı inanıyorsun? Komiserin uyarısı kulaklığın içinde yankılanıyor.'],
      [N, 'Kulaklığı çıkarıyorsun; Komiser yüzüne bakıyor ve bir şey sormuyor.'],
      [N, 'Kaydın sonunda, hat kapanmadan hemen önce çok kısa bir ses daha vardı; bir kâğıdın katlanışı mı, rüzgârın bir şeye çarpışı mı?'],
      [N, 'Bir kez daha dinlemek istiyorsun ama Komiser bilgisayarı kapatıyor: “Bir kere yeter. İkincide kulağınız bir şey uydurmaya başlar.”']],
      next: 'g3' },

    g2b: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser kaşını kaldırıp indiriyor.'],
      ['komiser', 'Oyuncu. Her gün başka bir sesle konuşan biri. İyi fikir mi, kötü fikir mi, bilmiyorum.'],
      ['komiser', 'Bir oyuncu bir sesi taklit edebilir de. Tanıyabilir de. Ben ikisini birbirinden ayıramam; belki siz ayırırsınız.'],
      [N, 'Telefonunu alıp bir numara çeviriyor; Ece’nin numarası ifade gecesinden beri onda var.'],
      [N, '“Öğleden sonra emniyete gelin” diyor telefona, “bir şey dinleteceğim.” Ve kapatıyor.'],
      [N, 'Kulaklığı kilitlemeden çekmeceye koyuyor; çekmece aralık kalıyor ve bir kablonun ucu dışarı sarkıyor.'],
      ['komiser', 'Siz de gelin isterseniz. Ama dinlerken yanında oturmayın. Bir tanığın yanında biri otururken tanık kendi kulağıyla değil, yanındakinin yüzüyle dinler.']],
      next: 'g3' },

    g2c: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser bir an düşünüp başını sallıyor.'],
      ['komiser', 'Dul bir kadın. Kocasının yirmi yıllık senaristini tanır. Mantıklı.'],
      [N, 'Sevim’i arıyor; konuşma kısa sürüyor ve kapatıyor.'],
      ['komiser', 'Öğlen gelecek. “Kimin sesi olacak ki, Ece’nin” dedi. Daha dinlemeden.'],
      [N, 'Daha dinlemeden. Sevim’in bu hafta Ece’ye bakışını hatırlıyorsun; perşembe gecesi eldivenlerini çıkarıp ellerini dizlerinde bir mahkeme heyeti gibi birleştirdiği o an.'],
      ['komiser', 'Bazen bir tanık sesi değil, kendi kuşkusunu tanır. Bunu da not ederim.'],
      [N, 'Kulaklık masada kalıyor, kablosu bir yılan gibi kıvrılmış; kimsenin kulağına girmemiş bir ses bir bilgisayarın içinde, kırk saniye, bekliyor.']],
      next: 'g3' },

    // ---------- Adli Tıp ----------
    g3: { set: 'hastane', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Adli Tıp Kurumu: uzun, soğuk bir koridor, çelik kapılar, floresan ve dezenfektan. Bir yerde bir kapı açılıp kapanıyor, ardından bir ağlama sesi geliyor.'],
      [N, 'Komiser seni buraya getirdi; neden getirdiğini sormadın, belki o da bilmiyor.'],
      [N, 'Dr. Selma Kıray elinde bir dosyayla çıkıyor; kısa saçlı, gözlüklü, sesi koridorun soğuğu kadar düz.'],
      [N, 'Ölüm sebebi boğulma, ama boğulmadan önce bir kalp krizi; suyun içindeyken bilinci yarı açık olabilir, olmayabilir de.'],
      [N, 'Ölüm saati yirmi üçü otuz ile yirmi üçü kırk beş arası. Midede çay var, alkol yok; tırnakların altında pas, yosun ve başka bir şey.'],
      [N, 'Siyah, ince yün lifleri; kaşmir olabilir. Kaptanın ceketi kaşmir değil.'],
      [N, 'Pervazda iki bardak görmüştün, biri içilmemişti. Midede çay olduğuna göre kendi bardağını içmiş.', 'koske_baktin'],
      [N, 'Bileğindeki morlukları görmüştün: dört küçük oval, bir büyük. Doktor şimdi aynısını bir dosyadan okuyor.', 'bilege_baktin'],
      [N, 'Kalasın üstünde ortasına kadar gidip dönen topuksuz bir iz görmüştün.', 'kalasa_baktin'],
      [N, 'Koridorun ucunda, camlı bir kapının ardında bir sedye ve üstünde bir örtü; örtünün ucundan kalın parmaklı, kırk yıl dümen tutmuş bir el sarkıyor.'],
      [N, 'Komiser kapıya bakmıyor, sen bakıyorsun. Bir an Kaptanın sesini duyar gibi oluyorsun: “Sayın yolcularımız.” Umuyoruz; kaptanlar genelde umut etmez, söyler.'],
      [N, 'Doktor dosyayı kapatıp bir sorun olup olmadığını soruyor; Komisere değil, sana. Komiser seni “Tanık” diye tanıtmış.']],
      ipucu: 'Bir doktor sana üç şeyden birini anlatır: bir bilek, bir saat, bir cep. Hangisi senin defterinde boşsa onu sor.',
      choices: [
        { t: '“Bileğindeki morluklar. Nasıl bir el?”', to: 'g3a', set: 'doktora_bilek', delil: 'bilek_izi' },
        { t: '“Suya düştüğünde ölmüş müydü, yaşıyor muydu?”', to: 'g3b', set: 'doktora_saat' },
        { t: '“Ceplerinden ne çıktı?”', to: 'g3c', set: 'doktora_cep', guven: { komiser: +1 } }] },

    g3a: { set: 'hastane', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Doktor gözlüğünü düzeltip dosyadan bileğin yakın çekim fotoğrafını çıkarıyor.'],
      [N, 'Bileğin iç tarafında yan yana, biraz eğik dört oval iz; dış tarafta, başparmağın bastığı yerde daha büyük bir tane.'],
      [N, '“Sağ el” diyor doktor, “küçük bir el. Parmaklar ince ve uzun, tırnaklar kısa kesilmiş, iz bırakmamış. Bir kadın eli olabilir; bir genç eli de.”'],
      [N, '“Sıkıca tutmuş. Birkaç saniye değil, daha uzun; bir dakikaya yakın.”'],
      [N, 'Bir dakika; bir kadının ince eli, suyun üstünde ağır bir adamın bileğini bir dakika tutmuş. Sonra?'],
      [N, '“Bırakmış” diyor doktor, “ya da kayıp gitmiş. Islak bilek tutulmaz.”'],
      [N, 'Bir kadın eli, bir genç eli. Komiser iki ifadeyi defterine yazıyor; aralarına bir çizgi değil, bir virgül koyuyor.'],
      [N, 'Komiser önce fotoğrafa, sonra kendi eline bakıyor; kendi parmaklarının kısa ve kalın olduğunu fark ettiğini görüyorsun.']],
      next: 'g4' },

    g3b: { set: 'hastane', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Doktor bir an duraksıyor; bu soruyu sevmiyor gibi, ya da çok seviyor.'],
      [N, '“Yaşıyordu” diyor, “ciğerlerde su var, nefes almış. Kalbi tekliyordu ama durmamıştı.”'],
      [N, '“Kalas kaygan; kalbi sıkıştı, dengesini kaybetti, düştü. Ya da itildi. İtildiğini kanıtlayan bir şey yok, itilmediğini kanıtlayan bir şey de.”'],
      [N, '“Suya düştüğünde biri yanındaydı ve bileğinden tutmuş. Sonra...”'],
      [N, 'Sonra yirmi üçü kırkta bir kadın 112’yi aramış: son vapurun kaptanı, çabuk.'],
      [N, 'Ekip yirmi dakikada gelmiş ve kimseyi bulamamış. Kaptan suyun içinde, halatların arasında yarım saat daha yaşamış olabilir mi?'],
      [N, 'Komiserin kalemi defterin üstünde donmuş. Yirmi dakika; “çabuk” diyen ses telefonu kapattıktan sonra nereye gitti?'],
      [N, 'Doktor bu soruyu senin yüzünde görüyor: “Belki on dakika. Belki beş.” Gözlüğünü çıkarıp siliyor.']],
      next: 'g4' },

    g3c: { set: 'hastane', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Doktor Komisere bakıyor, Komiser başıyla izin veriyor ve doktor bir poşet listesi okuyor.'],
      [N, 'Bir cüzdan, bir anahtar destesi, kısa ve ucu kör bir kurşun kalem, katlanmış bir mendil.'],
      [N, 'Bir de dört gündür bir cepte taşınmış, kabuğu sertleşmiş, kurumuş bir mandalina.'],
      [N, 'Perşembe gecesi Fehime Teyze’nin filesinden kaçıp Kaptanın ayakkabısına çarpan mandalina; Kaptan onu alıp bir an bakmış ve cebine koymuştu.'],
      [N, 'Dört gün taşımış, atmamış; kırk yıllık bir kaptanın cebinde bir yolcunun mandalinası.'],
      [N, '“Bir şey daha” diyor doktor, “sol göğüs cebi boş ve düğmesi açık. Islanmadan önce açılmış; ipliği gerilmemiş.”'],
      ['komiser', 'Biri cebinden bir şey almış. Kaptan suya düşmeden önce.'],
      [N, 'Yırtık sayfa. Köşkteki defterde bu akşamın sayfasından sonrası yırtılmıştı; Kaptan onu göğüs cebine mi koymuştu?', 'koske_baktin']],
      next: 'g4' },

    // ---------- Adli Tıp’ın önü: Bora ----------
    g4: { set: 'sokak', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Adli Tıp’ın önünde gri bir gökyüzü, ıslak asfalt ve bir otobüs durağı var; durakta kravatsız, tıraşsız biri tek başına oturuyor.'],
      [N, 'Bora. Seni görünce kalkıyor; ellerini cebine sokuyor, çıkarıyor, yine sokuyor.'],
      ['bora', 'İfade verdim. Sabah altıda aldılar beni. Arabam tersanenin kamerasında. Yirmi üçten yirmi üçü yirmi beşe kadar.'],
      [N, 'Gri, eski bir Alman arabası; ona nerede olacağını sormuştun, on bir, tersanenin kapısında, demişti.', 'bora_nerede'],
      [N, 'Onu uyarmıştın: Kaptana para teklif edersen ikinizi de yakarsın. Yine de gitmiş.', 'bora_uyardin'],
      ['bora', 'Kaptanla konuştum. Köşkte. Para vermedim; yemin ederim vermedim. Teklif ettim; güldü.'],
      ['bora', '“Ben bir kere para aldım” dedi. “Yirmi iki yıl önce. Bir daha almam. Ama sana tanıklık ederim, parasız. On biri kırkta seni gördüm.”'],
      [N, 'Bunu söylerken sesi kırılıyor; bir yabancının bedavaya verdiği şey, babasının otuz bir yılda vermediği şey.'],
      ['bora', 'Sonra yirmi üçü yirmi gibi biri geldi. Kalasın başında. Kaptan beni gönderdi. “Git” dedi, “misafirim var.”'],
      ['bora', 'Bir kadındı. Kalasın dibinde duruyordu. Yüzünü görmedim. Projektör arkasındaydı.'],
      ['bora', 'Uzun, koyu bir palto. Şemsiyesi yoktu. Yağmur yoktu ama, o yüzden mi bilmiyorum.'],
      [N, 'Polise de anlatmış ve Komiser defterine yazmış: bir kadın, bir palto, bir projektör.'],
      ['bora', 'Bana inanmıyorlar. Ben de olsam inanmazdım. Borçlu oğul, tanık kaptan, ölü tanık.'],
      [N, 'Cebinden boş gümüş matarasını çıkarıp kapağını açıyor, kokluyor ve kapatıyor; içinde içecek bir şey yok, yalnızca alışkanlık.'],
      ['bora', 'Dün gece eve dönünce bir şey yaptım. Bütün bahis uygulamalarını sildim. Saçma. Borç yine borç. Ama sildim.']],
      ipucu: 'Bora doğruyu söylüyor olabilir. Ya da işine gelen doğruyu. İnanırsan yanında bir adam kazanırsın; sıkıştırırsan bir ayrıntı.',
      choices: [
        { t: '“Sana inanıyorum.”', to: 'g4a', set: 'boraya_inandin', toast: 'Bora bir an gözlerini kapattı.' },
        { t: '“Kadın. Boyu? Yürüyüşü? Kokusu? Bir şey hatırla.”', to: 'g4b', set: 'borayi_sikistirdin' },
        { t: '“Bunu Komisere bir daha anlat. Benim yanımda.”', to: 'g4c', set: 'bora_komisere', guven: { komiser: +1 } }] },

    g4a: { set: 'sokak', mood: 'gergin', on: ['bora'], lines: [
      [N, 'İnandığını söylüyorsun. Bora bir an gözlerini kapatıyor, açınca durağın camındaki kendi yansımasına bakıyor.'],
      ['bora', 'Biri bana inanıyor. Yazmam lazım bunu bir yere.'],
      [N, 'Bu sefer gerçekten gülüyor; kısa, ama gerçek.'],
      ['bora', 'Annem de inanmıyor. Annem bu sabah bana ilk kez “oğlum” demedi; “Bora” dedi. Otuz bir yılda ilk.'],
      [N, 'Otobüs geliyor, binmiyor; otobüs gidiyor.'],
      ['bora', 'Bir şey daha. Kaptan beni gönderirken bana bir şey söyledi. “Babana benzemiyorsun” dedi. “Bu iyi bir şey, bil.”'],
      [N, 'Bunu söyleyip duraktan kalkıyor ve yürüyor; arkasından bakarken omuzlarının ilk kez dik olduğunu görüyorsun.']],
      next: 'g5' },

    g4b: { set: 'sokak', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Bora gözlerini kısıp hatırlamaya çalışıyor; yüzü acıyormuş gibi.'],
      ['bora', 'Boyu... benden kısa. Kaptandan kısa. İnce.'],
      ['bora', 'Yürüyüşü... ses çıkarmadı. Kalasa bastığında ses çıkmadı. Ben bastığımda tahta gıcırdadı, o bastığında çıkmadı.'],
      [N, 'Topuksuz; kalasın üstünde küçük, düz tabanlı bir iz görmüştün.', 'kalasa_baktin'],
      ['bora', 'Kokusu... yanından geçmedim. Uzaktaydı. Ama...'],
      [N, 'Duruyor ve başını eğiyor.'],
      ['bora', 'Bir şey vardı. Elinde. Bir defter mi, bir dosya mı. Göğsüne bastırıyordu. Kaptan ona bir şey uzattı, kâğıt gibi; o almadı.'],
      [N, 'Göğsüne bastırılmış bir dosya. Perşembe gecesi Karaköy’de şemsiyesiz bir kadın da dosyasını yağmurdan korumak için paltosunun altına saklamıştı.', 'izledin_karakoy'],
      [N, 'Bir kadın, bir dosya, uzatılan bir kâğıt. Defterine yazıyorsun; Bora yazdığını görüyor ve bu sefer itiraz etmiyor.']],
      next: 'g5' },

    g4c: { set: 'sokak', mood: 'gergin', on: ['bora', 'komiser'], lines: [
      [N, 'Komiser kapıdan çıkıyor; Bora onu görünce bir adım geri çekiliyor, sonra durup bekliyor.'],
      [N, 'Bora her şeyi yeniden, bu sefer daha yavaş anlatıyor; Komiser her cümlede saat, yer, ışık gibi bir şey soruyor.'],
      ['komiser', 'Kalasın dibindeki kadın. Kaptanla konuştunuz mu önünde?'],
      ['bora', 'Hayır. Kaptan beni hemen gönderdi. Ama onun adını söyledi. Adını değil; “misafirim” dedi. Sonra bir şey daha.'],
      ['bora', '“Rıza’nın kızı geldi” dedi. Kendi kendine. Ben arabaya yürürken.'],
      [N, 'Komiser defterine yazıp altını iki kez çiziyor.'],
      ['komiser', 'Bunu sabah söylemediniz.'],
      ['bora', 'Sabah sormadınız. Sabah herkes bana para sordu.'],
      [N, 'Komiser bir an Bora’ya, sonra sana bakıyor; yüzünde o çok kısa gülümseme, bir teşekkür.'],
      ['komiser', 'Bora Bey, bir dahaki sefere sormadığım şeyleri de söyleyin. Size soru sormayı unutan çok olmuş belli.']],
      next: 'g5' },

    // ---------- Cihangir: Ece ----------
    g5: { set: 'sokak', mood: 'gece', on: ['ece'], lines: [
      [N, 'Öğleden sonra Cihangir; basamaklarının kenarında saksılar, bir kedi ve bir bisiklet olan merdivenli bir sokak.'],
      [N, 'Ece basamakların ortasına oturmuş; siyah eşofman, beyaz spor ayakkabılar ve kimse tanımasın diye bir şapkanın altına sakladığı saçlar.'],
      [N, 'Yine de herkes tanıyor; aşağıdan geçen iki genç kız fısıldaşıp telefonlarını kaldırıyor, Ece görmezden geliyor. Şapka kamuflajı pek işe yaramadı.'],
      [N, 'Emniyetten yeni çıkmış; Komiser ona kaydı dinletmiş.', 'ece_dinlesin'],
      ['ece', 'Dinledim. Bir kere. İkinciye dayanamadım.', 'ece_dinlesin'],
      ['ece', 'Son vapurun kaptanı. Çabuk. Arada bir duraklama.', 'ece_dinlesin'],
      ['ece', 'Ben o duraklamayı biliyorum. Prova masasında yüz kere duydum. En ağır cümlede, cümleyi bitirmeden durur.', 'ece_dinlesin'],
      ['ece', 'Nazlı Abla. Yüzde yüz demiyorum. Ama yüzde yüz demediğim bir şeyi hiç bu kadar bilmemiştim.', 'ece_dinlesin'],
      [N, 'Komiser kaydı sana dinletmişti; Ece’ye kısa ve düz anlatıyorsun, o da dinlerken şapkasının siperini indiriyor.', 'kaydi_dinledin'],
      [N, 'Sevim kaydı dinlemiş ve Ece bunu duymuş; yüzü bembeyaz.', 'sevim_dinlesin'],
      ['ece', 'Sevim Hanım “Ece’nin sesi” demiş. Biliyor musun? Sesimi taklit edebileceğimi söylemiş. Oyuncuymuşum ya.', 'sevim_dinlesin'],
      ['ece', 'Dün gece set çekimindeydim. Kırk kişi beni gördü. Yine de.', 'sevim_dinlesin'],
      [N, 'Koridorda ona özür dilemiştin; bugün yanına oturduğunda omzunu omzuna hafifçe dokunduruyor, bir selam gibi.', 'ece_ozur'],
      [N, 'Koridorda bergamotu neden söylemediğini sormuştun; bugün o sorunun cevabını kendisi getirmiş gibi bakıyor.', 'ece_sordun4'],
      ['ece', 'Bir şey daha. Nazlı Abla hiç topuklu giymez. Yirmi yıldır. Setlerde ses çıkarmamak için, der. Yazar bir sette görünmez olmalı.'],
      ['ece', 'Ben de ondan öğrendim, sette ayakkabılarımı çıkarırım. Ondan öğrendim, her şeyi.'],
      [N, 'Sesini kısıp basamakların aşağısına, şerit gibi görünen denize bakıyor.'],
      ['ece', 'Ne yapmamı istiyorsun? Bir şey yapmak istiyorum. Yapmazsam bu hayatımın geri kalanında bu basamakta oturacağım.']],
      ipucu: 'Ece bir tanık olabilir, bir oyuncu olabilir ya da yalnızca güvende kalabilir. Ne istediğin, onun bu hikâyede nerede duracağını belirler.',
      choices: [
        { t: '“Komisere git. Her şeyi anlat: bergamotu, sesi, ayakkabıları.”', to: 'g5a', set: 'ece_tanik', guven: { komiser: +1 } },
        { t: '“Hiçbir şey yapma. Uzak dur. Güvende kal.”', to: 'g5b', set: 'ece_sus', guven: { ece: +1 } },
        { t: '“Onu ara. Pazartesi provasını sor. Neden iptal ettiğini.”', to: 'g5c', set: 'ece_tuzak', delil: 'ses_kaydi' }] },

    g5a: { set: 'sokak', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece bir süre sana bakıp kalkıyor ve şapkasını çıkarıyor; saçları omuzlarına dökülüyor.'],
      ['ece', 'Tamam. Gidiyorum. Kendi adımla. Kendi yüzümle.'],
      ['ece', 'Perşembe gecesi bir sandalda saklandım. Bir daha saklanmayacağım.'],
      [N, 'Basamakları iniyor; aşağıdaki iki kız telefonlarını kaldırınca Ece onlara el sallıyor. Kızlar önce şaşırıyor, sonra gülüp el sallıyor.'],
      [N, 'Bir oyuncu bir sahneye değil, bir karakola yürüyor; arkasından bakarken sırtının ilk kez dik olduğunu görüyorsun.']],
      next: 'g5x' },

    g5b: { set: 'sokak', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece’ye uzak durmasını, güvende kalmasını söylüyorsun.'],
      [N, 'Ece ağlamak üzere olan birinin gülüşüyle gülüyor.'],
      ['ece', 'Güvende. Bu hafta ilk kez biri bana güvende kal dedi. Herkes ya “konuş” dedi ya “sus”.'],
      ['ece', 'Güvende kal demek başka. Sağ ol.'],
      [N, 'Elini kısa ve sıkı bir şekilde bir saniyeliğine tutup bırakıyor.'],
      ['ece', 'Ama bir şey lazım olursa. Ararsın. Sandaldan çıktım; bir daha girmem.']],
      next: 'g5x' },

    g5c: { set: 'sokak', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece telefonunu çıkarıp ekrana bakıyor ve parmağı Nazlı’nın adının üstünde duruyor.'],
      ['ece', 'Hoparlöre alıyorum. Sesini sen de duy.'],
      [N, 'Bir, iki çalış, sonra açılıyor.'],
      ['nazli', 'Ece. Canım.'],
      ['ece', 'Abla, pazartesi provasını iptal ettin. Neden? Hiç iptal etmezdin.'],
      [N, 'Hattın öbür ucunda bir duraklama; kısa, bilinçli, bir cümleyi bitirmeden durduran bir duraklama.'],
      ['nazli', 'Yorgunum. Kaptanı duydun mu?'],
      [N, 'Bir duraklama daha; sonra ses alçalıp fısıltıya iniyor ve her kelime bir taş gibi yerine konuyor.'],
      ['nazli', 'Son vapurun kaptanı. Yirmi yıl bana bakmadı. Şimdi hiç bakmayacak.'],
      [N, 'Ece telefonu kapatıyor; elleri titriyor ve sana bakıyor.'],
      [N, 'Son vapurun kaptanı: aynı iki kelime, aynı duraklama, aynı taş taş kurulan fısıltı. Bir kez bir kayıtta, bir kez de şimdi, bir merdivenin ortasında.']],
      next: 'g5x' },

    // ---------- Cihangir’den iniş: Komiser ve Sevim ----------
    g5x: { set: 'sokak', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Cihangir’den Tophane’ye iniyorsun; merdivenler bitmek bilmiyor ve her basamakta biraz daha deniz, biraz daha rüzgâr var.'],
      [N, 'Telefon titriyor; Komiser, tek cümle: “Karaköy kameraları geldi.”'],
      [N, '“Yirmi üçten yarıma kadar iskelenin saçağının altında kimse yok. Bir balıkçı, bir simitçi, bir de siz, bankta, on ikiye yirmi kala.”', 'mesaji_gosterdin'],
      [N, '“Mesajı bana göstermediniz” diyor düz bir sesle, “ama kameralar bana sizi gösterdi. Bankta, yalnız. Ne beklediğinizi de artık biliyorum.”', '!mesaji_gosterdin'],
      [N, 'Komiser kapatıyor. Merdivenin dibinde camları karartılmış siyah, uzun bir araba duruyor ve arka cam iniyor.'],
      [N, 'Sevim Ulubay; bu sefer siyah gözlük yok, yüzü yine çıplak.'],
      ['sevim', 'Bin. Seni bir yere bırakırım. Konuşmamız lazım.'],
      [N, 'Biniyorsun. Arabanın içi deri ve soğuk parfüm kokuyor; şoför bir şey duymuyormuş gibi yapmayı yıllardır biliyor.'],
      ['sevim', 'Kaydı dinledim. Ece’nin sesi dedim. Sonra eve gidip bir saat oturdum. Ece’nin sesi değil.', 'sevim_dinlesin'],
      ['sevim', 'Ece’nin sesi olsun istedim. Bunu biliyorum artık. Otuz yaş küçük bir kızdan nefret etmek kolay.', 'sevim_dinlesin'],
      ['sevim', 'Polis Cemal’in çantasını bana geri verdi. Bilgisayar, bülten, avukat zarfı. Bir de bir anahtar.'],
      [N, 'Çantasından eski, küçük, pirinç bir anahtar çıkarıyor; ucunda solmuş mavi bir kurdele.'],
      ['sevim', 'Yirmi yıldır girmediğim odanın anahtarı. Cemal’in odası. Her şeyi sakladığı yer.'],
      ['sevim', 'Bir defter aradığını söylemiştin. Kahverengi. Belki orada. Belki hiçbir şey yok.', 'sevime_defter'],
      ['sevim', 'Yalnız açmak istemiyorum. Yanımda birinin olmasını istiyorum. Polis değil. Bora değil.'],
      [N, 'Anahtarı avucunda tutuyor; sana uzatmıyor, yalnızca avucunu ikinizin arasında açık tutuyor.']],
      ipucu: 'Bir kapının anahtarı şimdi bir kadının avucunda. Yanında olursan bir şey görürsün; polisle açtırırsan bir şey kanıtlarsın; açmamasını söylersen bir şey korursun.',
      choices: [
        { t: '“Yarın. Ben gelirim. Birlikte açarız.”', to: 'g5y', set: 'sevim_oda_evet', toast: 'Sevim avucunu kapattı.' },
        { t: '“Komiser Feride’yle açın. Ne çıkarsa delil olsun.”', to: 'g5y', set: 'sevim_oda_komiser', guven: { komiser: +1 } },
        { t: '“Açmayın. Yirmi yıl açmadınız; bir hafta daha bekleyin.”', to: 'g5y', set: 'sevim_oda_hayir' }] },

    g5y: { set: 'sokak', mood: 'gece', on: ['sevim'], lines: [
      ['sevim', 'Yarın. Öğleden sonra. Bebek’teki ev. Adresi yollarım.', 'sevim_oda_evet'],
      [N, 'Sevim anahtarı çantasına koymuyor; araba Tophane’nin trafiğinde ilerlerken bile avucunda tutmaya devam ediyor.', 'sevim_oda_evet'],
      ['sevim', 'Polis. Peki. Haklısın. Ne çıkarsa, kimin olursa olsun.', 'sevim_oda_komiser'],
      [N, 'Telefonunu çıkarıp Komiserin numarasını arıyor ve mesaj bırakıyor; sesi bir dul kadının değil, bir şirket yöneticisinin.', 'sevim_oda_komiser'],
      ['sevim', 'Bir hafta. Yirmi yıla bir hafta eklemek kolay. Haklısın.', 'sevim_oda_hayir'],
      [N, 'Ama bunu söylerken anahtarı avucunda daha sıkı tutuyor; bir haftanın kolay olmayacağını ikiniz de biliyorsunuz.', 'sevim_oda_hayir'],
      [N, 'Araba Karaköy’de duruyor ve iniyorsun; Sevim camı kapatmadan önce bir şey söylüyor.'],
      ['sevim', 'Kaptan Hayri’yi tanırdım. Her perşembe Cemal’e salonu açardı. Cemal ona hep parayı masaya bırakırdı; eline vermezdi.'],
      ['sevim', 'Bir kere sordum. “Eline vermeyi bir kere denedim” dedi. “Bir daha denemem.” Neden dediğini bugün anladım.'],
      [N, 'Yirmi iki yıl önce bir zarf, sonra yirmi iki yıl boyunca masaya bırakılan paralar; bir adam bir kez bir eli kirletmiş, sonra hep masayı.'],
      [N, 'Cam kapanıyor ve araba uzaklaşıyor. Kaldırımda duruyor ve bir dükkân camında kendi yansımanı görüyorsun: yorgun, saçları ıslak.']],
      next: 'g6' },

    // ---------- Emniyet, akşam: Metin ----------
    g6: { set: 'resmi_daire', mood: 'gergin', on: ['komiser', 'metin'], lines: [
      [N, 'Akşam altı. Komiser tek cümleyle aramış: “Emniyete gelin.” Hiçbir şey sormadan gidiyorsun.'],
      [N, 'Aynı linolyum koridor, aynı plastik sandalyeler; birinde iki polisin arasında biri oturuyor.'],
      [N, 'Lacivert tulum, avucunda dünkü kesiğin üstünde beyaz bir sargı, bileklerinde kelepçe.'],
      [N, 'Metin.'],
      [N, 'Seni görünce kalkmaya çalışıyor ama polis omzundan tutup oturtuyor. Yüzü kireç gibi; gözleri seninkileri arıyor, bulunca kaçıyor.'],
      ['komiser', 'Kaptanın telefonu. Üstünde onun parmak izleri var. Kenarlarda, ekranda, her yerde.'],
      ['komiser', 'Kendisi diyor ki telefonu her gün makine dairesinde şarj ederdi; Kaptanın telefonu eskiymiş, şarjı tutmazmış. Olabilir.'],
      ['komiser', 'Ama yirmi üçü kırkta nerede olduğunu söylemiyor. Akşam dokuzda vapurdan çıkmış. Gece yarısı tersaneye bekçi çağırmış. Arada üç saat.'],
      ['komiser', 'Üç saat boyunca nerede olduğunu soruyorum. “Söyleyemem” diyor. Başka bir şey demiyor.'],
      [N, 'Dün gece tersanede o ellere bir mendil sarmıştın; şimdi aynı ellerde kelepçe var.'],
      [N, 'Kuzguncuk yokuşunda bir balkon kapısı açılıp kapanmıştı; bundan sonra burada başka bir şey oldu diyeceğim, demişti.', 'yokusta_opustun'],
      [N, 'Kuzguncuk yokuşunda sana anlatsaydı o adamı onun öldürdüğünü düşüneceğini söylemişti.', 'yokusta_sordun'],
      [N, 'Koridorun ucundaki açık bir kapıda Yusuf Reis bastonuna dayanmış bir memura bir şey anlatıyor; sesini yükseltmiyor, ama memur ona dik dik bakamıyor.'],
      [N, 'Oğlunu görmek için gelmiş; yirmi iki yıl sonra, bir tayfanın inadıyla, bir karakola.'],
      [N, 'Komiser seni koridorda bırakıyor: “Beş dakika. Benim bu beş dakikayı görmemem lazım.”']],
      ipucu: 'Bir kelepçenin önünde ne dediğin, bir adamın sana neyi söyleyeceğini değil, neyi hiç söylemeyeceğini belirler.',
      choices: [
        { t: 'Yanına otur: “Sana inanıyorum. Nerede olduğunu sormayacağım.”', to: 'g6a', set: 'metine_inandim', guven: { metin: +1 }, toast: 'Metin’in omuzları indi.' },
        { t: '“Nerede olduğunu söyle. Bana söyle. Kimseye söylemem.”', to: 'g6b', set: 'metine_sordun' },
        { t: 'Bir şey söyleme. Yalnızca bak.', to: 'g6c', set: 'metine_sustun', guven: { metin: -1 } }] },

    g6a: { set: 'resmi_daire', mood: 'gergin', on: ['metin'], lines: [
      [N, 'Yanına oturuyorsun; polislerden biri bir adım geri çekiliyor, Komiser bir şey söylemiş olmalı.'],
      [N, 'İnandığını ve hiçbir şey sormayacağını söylüyorsun.'],
      [N, 'Metin’in omuzları iniyor; başını duvara yaslayıp gözlerini kapatıyor.'],
      ['metin', 'Sormaman... en kötüsü bu. Sormasan söylemek istiyorum.'],
      ['metin', 'Ama söyleyemem. Söylersem... söylersem çok saçma olur. Bir adam öldü ve ben...'],
      [N, 'Cümlesini bitirmiyor; kelepçeli ellerini dizlerinin üstünde birleştiriyor, bir dua gibi değil, bir utanç gibi.'],
      ['metin', 'Bir gün söylerim. Gülersin. Söz.'],
      [N, 'Koridorun ucunda Yusuf Reis önce oğluna, sonra sana bakıyor ve bastonunun çapa biçimli sapını yere bir kez vuruyor; bir selam, bir onay.']],
      next: 'g6x' },

    g6b: { set: 'resmi_daire', mood: 'gergin', on: ['metin'], lines: [
      [N, 'Soruyorsun ve kimseye söylemeyeceğine söz veriyorsun.'],
      [N, 'Metin sana uzun uzun bakıyor; dudakları bir şey söyleyecek gibi kıpırdıyor, sonra kızarıyor. Bu sefer is yok; kızarıklık çırılçıplak.'],
      ['metin', 'Sana söyleyemem. Herkese söylerim belki; sana söyleyemem.'],
      ['metin', 'Bu kadarını anla. Bu kadarı bir cevap.'],
      [N, 'Anlamıyorsun; ya da anlamaya başlıyorsun ama aklının bir köşesi buna izin vermiyor: bir adam öldü, kelepçeler var, saatler var.'],
      [N, 'Metin başını eğiyor; ensesinde, yakasının altında bir simit susamı var. Saçma bir ayrıntı, ama aklında kalıyor.']],
      next: 'g6x' },

    g6c: { set: 'resmi_daire', mood: 'gergin', on: ['metin'], lines: [
      [N, 'Hiçbir şey söylemiyor, yalnızca bakıyorsun.'],
      [N, 'Metin bakışını bir, iki saniye karşılıyor, sonra gözlerini indiriyor.'],
      ['metin', 'Sen de mi?'],
      [N, 'İki kelime; Ece’nin perşembe gecesi sana söylediği iki kelime: sen de.'],
      [N, 'Artık bir şey söylemek istiyorsun, ama koridorun ucundan Komiser geliyor; beş dakika bitmiş.'],
      [N, 'Polis Metin’i kaldırıyor ve yanından geçerken omuzlarınız değmiyor; aradaki mesafeyi ikiniz de koruyorsunuz, bir karış, bir yokuş, bir kelepçe.']],
      next: 'g6x' },

    g6x: { set: 'resmi_daire', mood: 'gece', on: ['yusuf'], lines: [
      [N, 'Emniyetin merdivenlerinde Yusuf Reis bastonuna dayanmış, basamakların ortasında duruyor; ne iniyor ne çıkıyor.'],
      [N, 'Seni görünce bastonunu sol eline alıp sağ elini uzatıyor; sıkıyorsun ve avucu kuru, sert, bir halatın hatırasını taşıyor.'],
      ['yusuf', 'Oğlum katil değil. Bunu sana söylemem gerekmez. Ama söylüyorum; ben söylemeye yeni başladım, alışamadım.'],
      ['yusuf', 'Dün akşam bana uğradı. Sekiz gibi. İki simit aldı fırından; birini bana bıraktı. Öbürünü poşete koydu.'],
      ['yusuf', '“Kime” dedim. “Birine” dedi. Kızardı. Yirmi iki yıldır görmediğim bir şey; oğlum kızardı.'],
      [N, 'Yaşlı adam bunu söylerken bıyığının altından gülümsüyor, sonra gülümsemesi gidiyor; bir karakolun merdivenindeler.'],
      ['yusuf', 'O birine sor. O biri biliyorsa, oğlum kurtulur. O biri bilmiyorsa, oğlum susmaya devam eder. Babasına çekmiş.'],
      [N, 'Merdivenleri yavaşça, her basamakta önce bastonu, sonra ayağını koyarak iniyor; bir tayfanın kalası inişi gibi.'],
      [N, 'Birine. Kim? Simit. Bu hafta herkes sana simit verdi. Kafanın içinde bir şey kıpırdıyor, ama henüz adını koyamıyorsun.']],
      next: 'g7' },

    // ---------- Moda sahili, gece ----------
    g7: { set: 'sokak', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Gece on, Moda sahili: rüzgâr, ıslak çimler, karanlıkta parlayan bir bank. Kalamış’ın ışıkları suyun üstünde titriyor.'],
      [N, 'Eve yürüyorsun; yürümek istedin, taksiye binmek bir şeyi bitirmek gibi geldi.'],
      [N, 'Sahildeki kapanmış çay bahçesinin masaları arasında koyu, uzun bir paltolu, yakası kalkık, elleri ceplerinde biri yürüyor.'],
      [N, 'Ses çıkarmıyor, çakılların üstünde bile; topuksuz.'],
      [N, 'Nazlı. Seni görmedi; ya da gördü ve görmemiş gibi yapıyor, Kaptanın yirmi yıl boyunca yaptığı gibi.'],
      [N, 'Kıyıya inip Moda iskelesinin eski, kapalı ahşap binasının önünde durup denize bakıyor.'],
      [N, 'Ona git, dinle demiştin. Dün gece bir kalasın başında bir kaptanı dinledi mi?', 'nazli_git'],
      [N, 'Bu sabah Komisere önce ona soracağını söylemiştin; şimdi soracak yerdesin.', 'nazliya_once'],
      [N, 'Telefonunda onun mesajı, Karaköy’de kalasın başında bekledim; ve senin kendi saatlerin: Karaköy, on ikiye yirmi kala, bomboş bir iskele.'],
      [N, 'Bir 112 kaydı, bir bilek, topuksuz bir iz ve yanlış bileklerde bir kelepçe.'],
      [N, 'Nazlı iskelenin eski ahşap korkuluğuna yaslanıyor; bir eli cebinde, öbürünün parmakları tahtanın üstünde görünmez bir cümle yazar gibi kıpırdıyor.'],
      [N, 'Rüzgâr paltosunun eteğini savurunca altından siyah, ince bir kazak görünüyor; yumuşak, mat bir yün. Kaşmir olabilir.']],
      ipucu: 'Yalanı yüzüne söylersen ne yapacağını görürsün. İnanmış gibi yaparsan ne yaptığını görürsün. Takip edersen ne sakladığını görürsün.',
      choices: [
        { t: 'Yanına in: “Dün gece Karaköy’deydim. Sen yoktun.”', to: 'g7a', set: 'nazli_yalan_yuz', guven: { nazli: -1 } },
        { t: 'Yanına in, yumuşak: “Kaptanı duydum. Üzgünüm. Sen iyi misin?”', to: 'g7b', set: 'nazli_inanmis', guven: { nazli: +1 } },
        { t: 'Görünme. Uzaktan izle.', to: 'g7c', set: 'nazli_takip' }] },

    g7a: { set: 'sokak', mood: 'gergin', on: ['nazli'], lines: [
      [N, 'Yanına iniyorsun; çakıllar senin ayağının altında ses çıkarıyor, onunkinin altında çıkarmamıştı.'],
      [N, 'Dün gece Karaköy’de olduğunu söylüyorsun; on ikiye yirmi kala, bomboş bir iskele.'],
      [N, 'Nazlı gözünü denizden ayırmadan bir süre hiçbir şey söylemiyor, sonra denize doğru gülümsüyor.'],
      ['nazli', 'Biliyorum. Seni gördüm.'],
      ['nazli', 'Bankta oturuyordun. Bankın tahtasında bir vapur çizili. Bacasından üç çizgi duman.'],
      [N, 'Kanın donuyor. O banka oturdun, o vapuru gördün ve kimse yoktu.'],
      ['nazli', 'Saçağın altındaydım. Karanlıkta. Sen bana bakmadın; ben sana baktım.'],
      ['nazli', 'Bir gazeteci bir iskelede kimseyi görmezse, orada kimse yok demek değildir. Bunu yaz bir yere.'],
      [N, 'Bankın üstündeki vapur çizimini nereden biliyor? Başka bir gece orada oturmuş olabilir; her perşembe Karaköy’e gider.'],
      [N, 'Ya da gerçekten oradaydı; ya da bu hafta senin her adımını biliyor. Hangisi daha korkunç?'],
      ['nazli', 'İyi geceler. Üşüme. Kazağın yok bu gece.']],
      next: 'g8' },

    g7b: { set: 'sokak', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Yanına inip Kaptanı duyduğunu, üzgün olduğunu söylüyorsun.'],
      [N, 'Nazlı başını sana çeviriyor; yüzünde gerçek, kısa bir şaşkınlık var. Bu hafta kimse ona iyi olup olmadığını sormamış.'],
      ['nazli', 'İyi miyim. Bilmiyorum. Yazarlar bunu bilmez; yazar, sonra okur, sonra anlar.'],
      ['nazli', 'Dün gece bekledim. Gelmedi. Bu sabah haberlerde gördüm.'],
      [N, 'Yalanı kolayca söylüyor, bir sahnenin bilinen satırı gibi; ama sesi bir yerde, “gelmedi” kelimesinde bir milim kayıyor.'],
      ['nazli', 'Yirmi iki yıl bana bakmadı. Dün gece bakacaktı. Bir şey söyleyecekti.'],
      ['nazli', 'Ne söyleyecekti, biliyor musun? Sen biliyorsun. Yüzünden okunuyor.'],
      [N, 'Babasının ölümünü ona sen anlatmıştın: para verdim, kalktı. Şimdi o parayı alan adam da öldü.', 'nazliya_soyledin'],
      [N, 'Elini koluna koyuyor; kuru, serin ve bergamot kokulu.'],
      ['nazli', 'Teşekkür ederim. Sordun. Bu hafta kimse sormadı.'],
      [N, 'Elini kolundan çekip paltosunun cebine sokuyor; cebin içinden bir kâğıt hışırtısı geliyor.'],
      [N, 'Kıyı boyunca yürüyüp gidiyor ve çakıllarda yine ses yok. Bir an dönüp gülümsüyor, sonra karanlıkta, Kadıköy’e doğru kayboluyor.']],
      next: 'g8' },

    g7c: { set: 'sokak', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Kapanmış çay bahçesinin tentesinin altında, karanlıkta duruyorsun; Nazlı seni görmüyor.'],
      [N, 'Paltosunun iç cebinden katlanmış bir kâğıt çıkarıyor; dört kez katlanmış, buradan bile görüyorsun.'],
      [N, 'Açıp sahilin tek lambasının ışığına tutuyor ve dudakları kıpırdayarak okuyor.'],
      [N, 'Kâğıdın kenarı tırtıklı, bir defterden koparılmış; seyir defterlerinin sayfası gibi mavi çizgili bir sayfa.'],
      [N, 'Rüzgâr kâğıdı bir an elinden çekince Nazlı iki eliyle tutuyor ve kâğıdın yüzü sana dönüyor: iri, yuvarlak, bastırılarak yazılmış bir el yazısı.'],
      [N, 'Kaptanın yazısı, seyir defterindeki gibi: yirmi üçü otuz sekiz, makine arızası, telsiz arızalı. Aynı el.'],
      [N, 'Nazlı kâğıdı yeniden dört kez katlayıp kenarlarını tırnağıyla bastırıyor ve iç cebine koyuyor.'],
      [N, 'Sonra elini cebin üstüne koyup denize bakarak bir süre öyle duruyor; göğsünde bir şeyi tutan biri gibi.'],
      [N, 'Kaptanın sol göğüs cebi boştu, düğmesi açıktı. Kim aldı, ne aldı; artık biliyorsun. Ama bildiğini kanıtlayamıyorsun.']],
      next: 'g8' },

    // ---------- Apartman: kapıcı ----------
    g8: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Apartmanın kapısında, giriş katındaki kapıcı dairesinin ışığı yanık; Nurettin Efendi terlikleriyle kapının önünde sigara içiyor.'],
      [N, 'Seni görünce sigarasını söndürüyor; bu saatte söndürmez, demek bir şey söyleyecek.'],
      [N, '“Evladım” diyor, “dün gece biri seni bekledi. Kapının önünde, şu basamakta.”'],
      [N, '“Genç bir adam, lacivert tulumlu. Elinde simit kokan bir poşet. On biri geçe geldi, gece yarısını geçe gitti.”'],
      [N, '“Zile basmadı. Basmadı ama gitmedi de. Bir ara poşetten bir simit çıkarıp yedi, sonra pişman oldu, poşeti katlayıp yine bekledi.”'],
      [N, '“Sonra telefonu çaldı, fırladı. Simidi basamakta unuttu.”'],
      [N, 'Nurettin Efendi’nin sesi utangaç; kiracıların özel işine karışmaz ve otuz yıldır bu apartmanda kimsenin kimseyi beklediğini anlatmamış.'],
      [N, 'Kapıcı içeri girip katlanmış, buruşmuş bir poşet getiriyor; içinde soğuk, sert, susamları dökülen bir simit var.'],
      [N, 'Ensesinde bir susam tanesi vardı, kelepçenin önünde; saçma bir ayrıntı diye düşünmüştün.', 'metine_sordun'],
      [N, 'Sana söyleyemem, demişti; herkese söylerim belki, sana söyleyemem.'],
      [N, '“Oğlan geçen ay kapının üstüne bir kamera taktı” diyor Nurettin Efendi, “hırsız var diye. Kaydediyor. Ben bakmasını bilmem; oğlan bilir.”'],
      [N, 'Yirmi üçü kırk. Bir kadının sesi Hasköy’de 112’yi ararken bir adam Moda’da bir basamakta simit yiyordu; ve kapının üstünde bir göz bunu görüyordu.']],
      ipucu: 'Bir kamera bir adamı kurtarabilir. Ama kurtardığı şey bir adamın utancı da olabilir. Kime, nasıl göstereceğin önemli.',
      choices: [
        { t: 'Kapıcının oğlunu çağır, kaydı birlikte izle.', to: 'g8a', set: 'kamera_izledin', guven: { metin: +1 } },
        { t: 'Hemen Komiseri ara: “Metin’in yirmi üçü kırkta nerede olduğunu biliyorum.”', to: 'g8b', set: 'kamera_komisere', guven: { komiser: +1 } },
        { t: '“Nurettin Efendi, bunu kimseye söylemeyin. Önce ben konuşacağım onunla.”', to: 'g8c', set: 'kamera_sakla' }] },

    g8a: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Kapıcının on altı yaşındaki, uykulu, kulağında kulaklıklı oğlu telefonunda bir uygulama açıp kaydı geri sarıyor.'],
      [N, 'Yirmi üç on iki: basamakta lacivert tulumlu bir gölge ve bir poşet.'],
      [N, 'Yirmi üç yirmi: Metin zile uzanıyor, duruyor, elini çekiyor ve basamağa oturuyor.'],
      [N, 'Yirmi üç otuz bir: kalkıp gidecek gibi oluyor, dönüp yeniden oturuyor.'],
      [N, 'Yirmi üç kırk: poşetten bir simit çıkarıp bir ısırık alıyor, sonra simide bakıp kendi kendine gülerek başını iki yana sallıyor.'],
      [N, 'Yirmi üç kırk: Hasköy’de bir kadın 112’yi arıyor, Moda’da bir adam simidine gülüyor.'],
      [N, 'On iki on yedi: telefonu çalıyor; fırlıyor, koşuyor ve simit basamakta kalıyor.'],
      [N, 'Oğlan kaydı telefonuna aktarıp sana yolluyor: “Abla mı, abi mi, ne diyeyim; bu adam seni çok seviyor galiba.” On altı yaşında, ama durumu senden iyi özetledi.'],
      [N, 'Kaydı bir daha, bu sefer yalnızca yirmi üçü kırkı izliyorsun: Metin’in ısırdığı simide bakıp gülüşü. Kendi kendine bir şey söylüyor; ses yok, ama dudakları okunuyor.'],
      [N, '“Aptal” diyor kendine, ya da “ayıp”, ya da adını. Emin olamıyorsun; üçünü de istiyorsun.'],
      [N, 'Oğlan bunu söyleyip kulaklığını takarak gidiyor; sen basamakta, ekranın ışığında, elinde soğumuş yarım bir simitle kalıyorsun.']],
      next: 'g9' },

    g8b: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Komiseri arıyorsun; hattın öbür ucunda bir sessizlik, sonra bir iç çekiş.'],
      [N, '“Kapıcınızın oğlunun kamerası” diyor, “bir saat önce öğrendik. Kapıcınız akşamüstü karakola gelip anlattı, siz yokken.”'],
      [N, 'Şaşırıyorsun; arkanda Nurettin Efendi başını kaşıyor, “Ben sana söylemedim mi” der gibi.'],
      [N, '“Kayıt elimizde” diyor Komiser, “ama bir sorun var. Bu gece Metin’in serbest kalması o kayıt yüzünden olmayacak.”'],
      [N, 'Ne demek istediğini soruyorsun ve Komiser bir süre susuyor.'],
      [N, '“Bir saat önce biri kendi isteğiyle karakola geldi” diyor, “ifade veriyor. Hâlâ.”'],
      [N, 'Kim olduğunu soruyorsun ama Komiser cevap vermiyor; hattın öbür ucundan bir kapının açılıp kapanışı, bir masa, bir sandalye.'],
      [N, '“Bekleyin” diyor, “size bir saat sonra ararım. Bu gece uyumayın.” Ve kapatıyor.']],
      next: 'g9' },

    g8c: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Nurettin Efendi’ye önce senin konuşacağını, kimseye söylememesini rica ediyorsun.'],
      [N, 'Kapıcı başını kaşıyor: “Söyledim ama. Akşamüstü karakola gittim. Bir genç adam içerideymiş, haberlerde gördüm, tanıdım.”'],
      [N, '“Vicdan” diyor, “simit yiyen adam katil olmaz. Ben öyle bilirim.” Hukuk fakültelerinde okutulmayan ama hiç yanılmayan bir ilke.'],
      [N, '“Bir de” diyor, “o genç adam gitmeden önce basamağa tebeşirle bir şey yazdı. Sabah sildim, temizlik günüydü. Bir kalp miydi, bir vapur muydu, bilmem.”'],
      [N, 'Gülüyorsun ve gözlerin yanıyor. Bir kapıcı, bir simit, bir vicdan; bu hafta seni en çok kurtaran şeyler bunlar.'],
      [N, 'Nurettin Efendi basamaktaki simit poşetini sana veriyor: “Al. Senin için alınmış. Sahibine sen götür.”'],
      [N, 'Poşeti alıyorsun; hafif, içinde yarım bir simit. Bir hafta önce bir simidin bu kadar ağır gelebileceğini bilmezdin.'],
      [N, 'Telefonun titriyor; Komiser.']],
      next: 'g9' },

    g9: { set: 'apartman', mood: 'gergin', on: ['komiser'], son: true, lines: [
      [N, 'Gece yarısını yirmi geçiyor; telefon kulağında ve Komiserin sesi bu hafta hiç duymadığın kadar yorgun.'],
      ['komiser', 'Metin serbest. Kapıcınızın kamerası doğruyu söylüyor; on bir buçukta Moda’daymış. Bir basamakta. Simit yiyormuş.'],
      [N, 'Kaydı izlemiştin, o gülüşü görmüştün; Komiser de izlemiş olmalı, sesinde bir şey yumuşuyor.', 'kamera_izledin'],
      ['komiser', 'Ama asıl haber o değil.'],
      ['komiser', 'Saat on birde Nazlı Erk karakola geldi. Kendi isteğiyle. Avukatsız. Bir saat yirmi dakika ifade verdi.'],
      [N, 'Elin telefonu sıkıyor.'],
      ['komiser', 'Pazar gecesi Hasköy’deymiş. Karaköy değil. Size yalan söylediğini kabul ediyor; korktuğu için, diyor.'],
      ['komiser', 'Kaptan onu tersaneye çağırmış. Köşkte konuşmuşlar. Kaptan ona bir şey itiraf etmiş.'],
      [N, 'Komiser duruyor; hattın içinden bir kâğıdın çevrilme sesi geliyor.'],
      ['komiser', 'İfadesine göre Kaptan Hayri, perşembe gecesi Cemal Ulubay’ı kendisinin öldürdüğünü söylemiş.'],
      ['komiser', '2003 yüzünden. Cemal basın toplantısında parayı, zarfı, Kaptanın adını söyleyecekmiş. Kaptan kırk yılını kaybedecekmiş.'],
      ['komiser', 'Perşembe gecesi motor durduğunda köşkten inip sürgülü kapıdan girmiş, demiş. Sonra telefonu kurmuş. Sonra Nazlı’ya bir şans vermek istemiş; Rıza’nın kızına, itiraf ederek.'],
      ['komiser', 'Sonra kalasa çıkmış. Atlamış. Nazlı Erk bileğinden tutmuş. Tutamamış. 112’yi aramış. Korkup kaçmış.'],
      [N, 'Bilekteki ince parmaklı el, bir 112 kaydı, kalasta topuksuz bir iz, dört kez katlanmış bir peçete; hepsi şimdi bir hikâyenin içinde, yerli yerinde.'],
      [N, 'Kendi delillerini kendi eliyle bir hikâyeye diziyor, ve hikâyenin katili ölü; itiraz edemez.'],
      [N, 'Moda sahilinde göğsüne bastırdığı kâğıt, Kaptanın yazısı; onu ifadesinde anlattı mı?', 'nazli_takip'],
      [N, 'Moda sahilinde sana seni gördüğünü söylemişti, bankta, vapur çiziminin üstünde. O zaman da bu hikâyeyi kuruyor muydu?', 'nazli_yalan_yuz'],
      ['komiser', 'İfadesini okurken bir kere ağladı. Bir kere. Babasından söz ederken değil; Kaptanın kasketinden söz ederken. Suya düşmüş, demiş, kasketi suyun üstünde kaldı.'],
      ['komiser', 'Bir de sürekli bir şey düzeltiyordu. Ceketinin yakasını, defterinin köşesini, kalemin kapağını. Her cümlenin sonunda.'],
      [N, 'Her cümlenin sonunda; kalemini kâğıttan kaldırıp bir an bekleyen, sonra işaretini koyan bir el, bu kez bir ifade masasında, bir polisin önünde.'],
      ['komiser', 'İfadenin sonunda imzasını attı. Altına bir şey ekledi. Kendi el yazısıyla. Okuyayım mı?'],
      [N, 'Evet diyorsun; sesin çıkmıyor, yine de duyuyor.'],
      ['komiser', '“Kaptan bana bir şans vermek istedi; ben de ona bir şans vermek istedim. Ölüler kendilerini savunamaz. Ben onu savundum; bu ifadeyle.”'],
      [N, 'Noktalı virgül. Komiser bunu okumuyor, ama sen duyuyorsun; bir yerde, cümlenin ortasında o minicik, kıvrık durak.'],
      ['komiser', 'Savcı memnun. İki dosya, bir katil, bir intihar. Basın memnun. Herkes memnun.'],
      ['komiser', 'Ben memnun değilim. Ama ben kimim ki.'],
      [N, 'Komiserin hattından bir çakmak sesi geliyor; sigara içmediğini sanmıştın. Belki içmiyordur, belki yalnızca çakmağı açıp kapatıyordur.'],
      [N, 'Bunu söylerken sesi bir an kırılıyor, sonra toparlanıyor.'],
      ['komiser', 'Kaptanın cenazesi çarşamba. Karaköy’den kalkacak. Vapurla, Kadıköy’e. Şirket bir vapur ayırmış. Nilüfer Hanım değil.'],
      ['komiser', 'Kaptan Hayri perşembe gecesi motor durduğunda neredeydi? Siz söyleyin. Ben size soruyorum; ilk kez.'],
      [N, 'Yirmi üçü otuz sekizde motor durdu ve Kaptan köşkteydi; camın arkasında, telsizin ahizesini ağzına dayamış, bağırıyordu. Sen gördün, Metin gördü.', 'guvertede'],
      [N, 'Yirmi üçü otuz sekizde motor durdu ve sen salondaydın. Kaptan neredeydi? Gözünle görmedin, ama biri gördü.', 'izledin'],
      [N, 'Ama Cemal yirmi üçü otuz civarında ölmüştü. O saatte Kaptan neredeydi? Kim biliyor?'],
      [N, 'Kaptanın yırtık sayfasında ne yazıyordu? Ve o sayfa şimdi kimin göğsünde?'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Kalem İzi. Bir ölüyü suçlu ilan eden bir şehir, Cihangir’de yirmi iki yıldır susan bir editör ve bir kalem izinin altından çıkan tek bir satır.' }
  }
};
