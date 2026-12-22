import { N } from '../_ortak.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 8: "Saat Kaç Babaanne?"
// Kanon: docs/FIRAR_KANON.md
// Mekânlar: hastane (köy sağlık ocağı), sokak (Edremit yolu, noterin önü), resmi_daire (nöbetçi noter), ev (akşamüstü).
// KARAKTERLER: nebahat, doktor, turan, gonul, husnu, nehir, baris, baba, memur (telefonda).
// Okunan önceki bayraklar: kayit_al, delil_banka / zarf_sakla, delil_tapu / tapu_bak, delil_epikriz / nabiz_bak, delil_kooperatif,
//   kimlik_babada / kimlik_birak, nehir_yakin, gunbatimi_flort, gonul_dost / gonul_soz, muayene_destek, pasa_kacir, sifre_sor.
// Bu bölümün bayrakları:
//   refakat_sen / refakat_gonul / refakat_husnu   muayeneye kim girdi
//   sinan_vicdan / sinan_kayit / sinan_sus        doktorla baş başa (rapor_temiz / rapor_supheli sonucu ayrı kararda)
//   rapor_temiz / rapor_supheli                   raporun yazılışı
//   noter_nehir / noter_baris / noter_ikisi       Edremit'e kiminle
//   katip_nazik / katip_kanit / katip_nebahat     noter kâtibini konuşturmak (hepsi: delil vekalet)
//   rusvet_red / rusvet_oyun / rusvet_kabul       Turan'ın teklifi

export const cast = {};

export const bolum8 = {
  start: 'h0',
  nodes: {
    h0: { set: 'hastane', bolum: 'Bölüm 8 · Saat Kaç Babaanne?', on: ['nebahat', 'doktor', 'turan'], lines: [
      [N, 'Sabah dokuza on var. Kozluca Sağlık Ocağı. Tek katlı, beyaz boyalı, kapısında “Bayramda acil hizmet verilir” yazan bir kâğıt. Bekleme salonunda altı plastik sandalye. On iki kişi.'],
      [N, 'Babaannen ortada oturuyor. En iyi elbisesiyle, saçları yapılmış, inci küpeleri takılı. Muayeneye değil, bir davete gelmiş gibi. Elinde lokum kutusu. Bekleme salonundakilere ikram ediyor.'],
      [N, 'Turan Amca kapının yanında, ayakta. Takım elbise, gülümseme, telefon. Arada bir koridorun sonuna, doktorun odasına bakıyor. Doktor Sinan iki kere kapıyı açıp kapattı. Terliyor. Bayram sabahı, klimalı bir odada terliyor.'],
      [N, 'Gönül Hala babaannenin yanında. Dün akşamdan beri yanından ayrılmıyor. Hüsnü Kaptan öbür yanında, kasketi dizinde. Baban ayakta, Turan Amca’nın karşısında. İki kardeş birbirine bakmıyor.'],
      [N, 'Doktor Sinan kapıyı açıyor. “Nebahat Teyze, buyurun” diyor. Sesi titriyor. Sonra ekliyor: “Bir refakatçi girebilir. Bir kişi.”'],
      [N, 'Turan Amca bir adım atıyor. “Ben girerim” diyor. Babaannen elini kaldırıyor. Turan Amca duruyor.'],
      ['nebahat', 'Sen girmezsin Turan. Kimin gireceğini ben seçerim. Ama ben seçmeyeceğim. Torunum seçsin. Facebook’u açan seçsin.'],
      [N, 'Bütün bekleme salonu sana dönüyor. Turan Amca’nın gülümsemesi bir an kayıyor. Gönül Hala doğruluyor. Hüsnü kasketini sıkıyor.']],
      ipucu: 'Odaya kim girerse, doktorun karşısında kimin gözlerinin olacağına karar vermiş olursun. Doktor da o gözlere göre yazacak.',
      choices: [
        { t: '“Ben girerim.”', to: 'h0b', set: 'refakat_sen', guven: { nebahat: +1 } },
        { t: '“Gönül Hala girsin. Doktora ‘vasi’ diyen kişi, raporu da görsün.”', to: 'h0b', set: 'refakat_gonul' },
        { t: '“Hüsnü Kaptan girsin. Nikâh onun nikâhı.”', to: 'h0b', set: 'refakat_husnu', guven: { baris: +1 } }] },

    h0b: { set: 'hastane', on: ['nebahat', 'doktor'], lines: [
      [N, 'Muayene odası. Bir masa, bir sedye, bir tansiyon aleti, duvarda bir göz tablosu. Pencereden zeytinlik görünüyor. Doktor Sinan masanın arkasında, önünde bir form. Formun başlığı: “Mini Mental Test.”'],
      [N, 'Sen babaannenin yanındaki sandalyede oturuyorsun. Doktor sana bakmamaya çalışıyor. Babaannen sana bakıyor, göz kırpıyor.', 'refakat_sen'],
      [N, 'Gönül Hala babaannenin yanındaki sandalyede oturuyor, kollarını kavuşturmuş. Kapıdan çıkarken sana bir bakış attı: “Göreceğiz.” Ama elleri titriyor. Dün zeytinlikte okuduğu zarf hâlâ aklında.', 'refakat_gonul'],
      [N, 'Hüsnü Kaptan babaannenin yanındaki sandalyede oturuyor, kasketi dizinde. Doktora bakıyor. Hiç kırpmadan. Bir kaptanın fırtınaya bakışı. Doktor Sinan bu bakıştan rahatsız oluyor.', 'refakat_husnu'],
      [N, 'Kapı aralık kalıyor. Sen bekleme salonundasın ama her şeyi duyuyorsun. Bekleme salonundaki herkes duyuyor. Turan Amca kulağını kapıya yaklaştırmış.', '!refakat_sen'],
      [N, 'Önce tansiyon. Normal. Şeker. Normal. Nabız. Biraz hızlı. Babaannen “Damat yanımda oturuyor, hızlanmasın da ne yapsın” diyor. Doktor gülmemek için öksürüyor.'],
      [N, 'Sonra sorular. Doktor formdan okuyor, sesi resmi.'],
      [N, 'Bugün günlerden ne? Babaannen gülümsüyor: “Bayramın ikinci günü. Perşembe. Yarın cuma, Hüsnü cuma namazına gidecek, ben de ona ütülü gömlek hazırlayacağım. Bir de Necati’nin tansiyon ilacı bitti, eczane bayramda kapalı, nöbetçiye gideceğiz.”'],
      [N, 'Doktor bir an duruyor. Formda sadece “gün” diye bir kutu var. Babaannen ona bir haftalık program vermiş.'],
      [N, 'Üç kelime söyleyeceğim, tekrar edin: elma, masa, kalem. Babaannen tekrar ediyor. Sonra ekliyor: “Elma Amasya, masa ceviz, kalem kurşun. Sonra soracaksın, biliyorum. Hazırım.”'],
      [N, 'Yüzden geriye yedişer sayın. Doksan üç, seksen altı, yetmiş dokuz. Babaannen duruyor. “Yetmiş dokuz” diyor. “Benim yaşım. Devam edeyim mi, yoksa yaşımla mı ilgileniyorsunuz?”'],
      [N, 'Bekleme salonunda biri kıkırdıyor. Efe. Yayında. Sesi kapalı ama ekranda altyazı yazıyor: “Babaanne doktoru yeniyor.”']],
      next: 'h1' },

    h1: { set: 'hastane', on: ['nebahat', 'doktor'], lines: [
      [N, 'Sonra en önemli soru. Doktor Sinan önüne boş bir kâğıt koyuyor. Bir kalem. Sesi biraz daha titriyor.'],
      ['doktor', 'Nebahat Teyze, bu kâğıda bir saat çizin. Bütün rakamlarıyla. Sonra akrep ve yelkovanla saati on biri on geçe gösterin.'],
      [N, 'Babaannen kalemi alıyor. Terzi kalemi tutar gibi tutuyor, iki parmağının arasında, bileği gevşek. Bir daire çiziyor. Pergelle çizilmiş gibi. Kusursuz.'],
      [N, 'Rakamları yerleştiriyor. On iki tepede, altı aşağıda, üç ve dokuz yanlarda. Aralar eşit. Sonra akrep ve yelkovan. On biri on geçe. Yelkovan ikide, akrep on birin biraz ötesinde. Doğru.'],
      [N, 'Ama babaannen durmuyor. Saatin altına bir şey daha çiziyor. Küçük, dalgalı çizgiler. Deniz. Denizin üstünde bir vapur. Bacası, güvertesi, pruvasında küçük bir halat. Halatın ucunda bir çocuk.'],
      ['nebahat', 'Saati sordun, çizdim. Vapuru sormadın, ama hediye. Bir de yaz şunu: on biri on geçe, yarın, bu saatte, ben nikâh masasında olacağım.'],
      [N, 'Doktor Sinan kâğıda bakıyor. Uzun uzun. Bir saat ve bir vapur. Sonra başını kaldırıyor, babaanneye bakıyor. Gözleri dolmuş gibi. Ya da sadece klima.'],
      [N, 'Doktor bir şey söylemeden kâğıdı dosyaya koyuyor. “Raporu yazmam on beş dakika sürer” diyor. “Lütfen dışarıda bekleyin.” Babaannen kalkıyor. Çıkarken doktorun kulağına bakıyor, sol kulağına, eski bir dikiş izine.'],
      [N, 'Herkes bekleme salonuna dönüyor. Turan Amca doktorun odasına girmek istiyor, “bir şey soracağım” diye. Baban önüne geçiyor. Kırk yılda ilk defa. Turan Amca durup kardeşine bakıyor.'],
      [N, 'Sonra Turan Amca telefonu çıkarıp bir mesaj yazıyor. Doktor Sinan’ın telefonu odanın içinde titriyor. Duyuyorsun.'],
      [N, 'On beş dakika. Doktor Sinan yalnız. Turan Amca’nın mesajı önünde. Babaannenin saati önünde. Bir saat, bir vapur, yedi yaşında dikilmiş bir kulak.'],
      [N, 'Koridorun sonunda, tuvaletin yanında, doktorun odasının ikinci bir kapısı var. Personel kapısı. Aralık.']],
      ipucu: 'Doktor yalnız ve bir karar veriyor. Bu odaya girip girmemek, girersen ne söyleyeceğin, raporun dilini değiştirir.',
      choices: [
        { t: 'Personel kapısından gir. “Doktor Bey, babaannem kulağınızı dikmişti. Siz ona ne dikeceksiniz?”', to: 'h1b', set: 'sinan_vicdan' },
        { t: 'Gir. Telefonunu masaya koy: “Turan Amca’nın sesi kayıtlı. ‘Sinan halleder’ diyor.”', to: 'h1b', set: 'sinan_kayit', if: 'kayit_al', guven: { nehir: +1 } },
        { t: 'Girme. Doktor kendi kararını versin.', to: 'h1b', set: 'sinan_sus' }] },

    h1b: { set: 'hastane', on: ['doktor'], lines: [
      [N, 'Personel kapısını itiyorsun. Doktor Sinan irkiliyor, telefonu masaya ters çeviriyor. Söylüyorsun. Sesin sakin. Doktor bir süre sana bakıyor.', 'sinan_vicdan'],
      ['doktor', 'Yedi yaşındaydım. Köpek ısırdı. Annem bayıldı. Nebahat Teyze beni kucakladı, evine götürdü, kulağımı dikti. Dikiş iğnesiyle. Sonra lokum verdi. Hiç ağlamadım.', 'sinan_vicdan'],
      ['doktor', 'Turan Bey benim okey arkadaşım. Sağlık ocağının boyasını o yaptırdı, belediyeyle o konuştu. Ama bu başka bir şey.', 'sinan_vicdan'],
      [N, 'Doktor Sinan kalemini alıyor. Bakışları senden kâğıda, kâğıttan pencereye kayıyor. Bir karar veriyor ama ne olduğunu söylemiyor.', 'sinan_vicdan'],
      [N, 'Telefonunu masaya koyuyorsun. Kaydı oynatıyorsun. Turan Amca’nın sesi odayı dolduruyor, net: “Doktor da gelecek. Sinan halleder.” Doktor Sinan’ın yüzü önce kızarıyor, sonra bembeyaz oluyor.', 'sinan_kayit'],
      ['doktor', 'Ben hiçbir şeyi halletmem. Ben doktorum. Turan Bey benden rapor istedi, evet. “Yaşına göre unutkan” yaz dedi. “Bir cümle, kimse bakmaz” dedi. Ben de düşünürüm dedim.', 'sinan_kayit'],
      ['doktor', 'Ama bu kayıt... bu kayıtla ben de suçlu olurum. Kapat şunu. Lütfen.', 'sinan_kayit'],
      [N, 'Kaydı kapatıyorsun. Doktor Sinan derin bir nefes alıyor. Kâğıda dönüyor. Bu sefer kalemi sıkı tutuyor.', 'sinan_kayit'],
      [N, 'Kapıya dokunmuyorsun. Bekleme salonunda oturuyorsun. On beş dakika. Kimse konuşmuyor. Sadece Efe’nin parmakları ekranda tıkırdıyor, babaannen lokum dağıtıyor, Turan Amca saatine bakıyor.', 'sinan_sus'],
      [N, 'Doktor odasından bir ses gelmiyor. Kalem sesi. Kâğıt sesi. Bir kere telefon titriyor, sonra susuyor. Doktor Sinan neye karar veriyor, bilmiyorsun.', 'sinan_sus'],
      [N, 'On dakika sonra doktor kapıyı açıyor. Elinde bir kâğıt. Rapor. Henüz imzalamamış. Masaya koyuyor, kalemi elinde. Herkes nefesini tutmuş.'],
      [N, 'Doktor Sinan son cümleyi yazmak üzere. Turan Amca’ya bakıyor. Sonra babaanneye. Sonra sana.', '!sinan_sus'],
      [N, 'Doktor Sinan son cümleyi yazmak üzere. Turan Amca’ya bakıyor. Sonra babaanneye. Bekleme salonunun ortasında, herkesin gözü önünde.', 'sinan_sus']],
      ipucu: 'Rapor yazılıyor. Bu ana kadar yaptıkların, doktorun kalemini hangi yöne çekeceğini belirledi.',
      choices: [
        { t: 'Doktora başınla hafifçe işaret et: doğruyu yaz.', to: 'h2', set: 'rapor_temiz', if: 'sinan_vicdan' },
        { t: 'Telefonu cebinden yarım çıkar. Doktor görsün, yeter.', to: 'h2', set: 'rapor_temiz', if: 'sinan_kayit' },
        { t: 'Babaannenin elini tut. Doktor ikinizi birlikte görsün.', to: 'h2', set: 'rapor_temiz', if: 'nebahat>=4' },
        { t: 'Turan Amca’ya bak. Bakalım o ne yapacak.', to: 'h2', set: 'rapor_supheli' }] },

    h2: { set: 'hastane', on: ['doktor', 'turan', 'nebahat'], lines: [
      [N, 'Doktor Sinan yazıyor. Sonra yüksek sesle okuyor, herkes duysun diye.', 'rapor_temiz'],
      ['doktor', '“Hasta Nebahat Hanım, yetmiş dokuz yaş. Bilişsel değerlendirmede tam puan. Saat çizme testi kusursuz. Karar verme yetisi tamdır. Evlenmesine tıbbi engel yoktur.” Bir de not düştüm: “Test sırasında hekimine vapur çizmiştir.”', 'rapor_temiz'],
      [N, 'Bekleme salonu alkışa boğuluyor. Efe yayında bağırıyor. Gönül Hala ağlıyor. Hüsnü kasketini havaya atıyor. Turan Amca kıpırdamıyor. Gülümsüyor. Ama bir dişi gıcırdıyor, sen duyuyorsun.', 'rapor_temiz'],
      [N, 'Doktor Sinan yazıyor. Kısa bir cümle. Okumuyor. Raporu katlayıp zarfa koyuyor, zarfı Turan Amca’ya uzatıyor. Turan Amca zarfı açıp okuyor, gülümsüyor.', 'rapor_supheli'],
      ['turan', '“Hasta yaşına göre bilişsel olarak iyi durumda. Ancak son dönemdeki ani karar değişiklikleri nedeniyle uzman görüşü önerilir.” Uzman görüşü. Duydunuz mu? Uzman görüşü!', 'rapor_supheli'],
      [N, 'Babaannen hiçbir şey söylemiyor. Sadece doktora bakıyor. Doktor Sinan gözlerini kaçırıyor. Sol kulağı kıpkırmızı. Eski dikiş izi beyaz bir çizgi gibi duruyor.', 'rapor_supheli'],
      ['nebahat', 'Uzman görüşü. Peki. Ben de kırk yıl uzman terziydim. Kimse bana “uzman görüşü al” demedi. Ama senin kulağını dikerken de kimseye sormadım, Sinan.', 'rapor_supheli'],
      [N, 'Tam o sırada babanın telefonu çalıyor. Nikâh memuru. Edremit’ten Fikret Bey. Baban açıyor, hoparlöre alıyor. Bu ailede artık her şey hoparlörde.'],
      ['memur', 'Necati Bey, bayramınız mübarek. Bana bir dilekçe geldi, gelinin akli melekeleri hakkında. Kurallar gereği raporu görmem ve dilekçeyi değerlendirmem lazım. Bugün olmaz. Yarın on birde gelirim, raporu orada incelerim.'],
      [N, 'Yarın. Bir gün daha. Hüsnü Kaptan’ın yüzünden bir şey geçiyor. Elli dokuz yıl beklemiş bir adam için bir gün daha. Ama başını sallıyor. “Bir gün” diyor. “Fazlası değil.”'],
      [N, 'Kim yazdı o dilekçeyi? Herkes Turan Amca’ya bakıyor. Turan Amca omuz silkiyor. “Ben değilim” diyor. “Köyde herkes bir şey yazar.” Sonra Gönül Hala’ya bakıyor. Gönül Hala kızarıyor. Ama başını iki yana sallıyor. Yazmamış. Ya da yazdığını şimdi pişmanlıkla inkâr ediyor.'],
      [N, 'Nehir kapıdan giriyor. Nefes nefese, elinde arabanın anahtarı. Muhtarlığın arabası değil, kendi arabası, eski bir pikap.'],
      ['nehir', 'Nöbetçi noter Edremit’te, saat on ikiye kadar açık. Şimdi gidersek yetişiriz. Kim geliyor?']],
      next: 'h3' },

    h3: { set: 'sokak', on: ['nehir', 'baris'], lines: [
      [N, 'Pikabın önünde iki kişi duruyor. Nehir, anahtarı elinde, sabırsız. Barış, kollarını kavuşturmuş, “ben de geliyorum” bakışıyla. Pikap iki kişilik. Ön koltuk üç kişiyi zor alır. Arka kasa var ama arka kasada yolculuk yasak, Nehir muhtar, yasakları sever.'],
      ['nehir', 'Sürücü benim. Bir kişi yanıma. Kim?'],
      ['baris', 'Ben noterden anlarım. Uçakta yolcuların vekâletnamelerini kontrol ederiz bazen. Çocuklu yolcular için.'],
      ['nehir', 'Ben de muhtarım. Noterlerle her hafta yazışırım.'],
      [N, 'İkisi birbirine bakıyor. Sonra ikisi birden sana bakıyor. Bu bir noter yolculuğu, evet. Ama aynı zamanda başka bir şey. Sen de biliyorsun, onlar da biliyor.'],
      [N, 'Babaannen sağlık ocağının kapısından sesleniyor: “Hadi! Saat on! Noter kaçmaz ama Turan kaçar!”']],
      ipucu: 'Edremit yolu kırk dakika. Yanında kim olursa, o kırk dakika onunla geçecek. Kimse unutmayacak.',
      choices: [
        { t: '“Nehir, sen sür. Ben yanına. Barış, sen babaanneme bak.”', to: 'h3b', set: 'noter_nehir', guven: { nehir: +1, baris: -1 } },
        { t: '“Barış benimle gelsin. Nehir, sen köyde kal, Turan Amca’yı izle.”', to: 'h3b', set: 'noter_baris', guven: { baris: +1, nehir: -1 } },
        { t: '“Üçümüz. Sıkışırız. Kimse kasaya binmiyor.”', to: 'h3b', set: 'noter_ikisi' }] },

    h3b: { set: 'sokak', on: ['nehir', 'baris'], lines: [
      [N, 'Pikabın ön koltuğuna oturuyorsun. Nehir vitesi atıyor, pikap homurdanarak çıkıyor. Barış kapının önünde kalıyor, elini kaldırıyor, indiriyor. Dönüp sağlık ocağına giriyor.', 'noter_nehir'],
      [N, 'Yol boyu Nehir konuşuyor. Zeytinlik, kooperatif, köyün okulu, kapanmak üzere olan muhtarlık bütçesi. Sonra bir anda susuyor. “Ben bu köyden hiç gitmedim” diyor. “Üniversite hariç. Herkes gitti. Ben kaldım. Delilik mi?”', 'noter_nehir'],
      ['nehir', 'Nebahat Hanım bana “Kalmak da bir cesarettir” dedi. Ama sonra kalktı, kaçtı, evlenmeye geldi. Hem kalmanın hem kaçmanın cesaret olduğunu gösterdi.', 'noter_nehir'],
      [N, 'Barış’ın yanına geçiyorsun. Nehir anahtarı Barış’a uzatıyor, gözlerini kısarak. “Çizdirirseniz parasını ödersiniz” diyor. Sonra arkasını dönüp muhtarlığa yürüyor.', 'noter_baris'],
      [N, 'Barış pikabı uçak kalkışı gibi kaldırıyor. Bir kere stop ettiriyor, bir kere vitesi kaçırıyor. “Uçakta vites yok” diyor. Gülüyorsunuz. Yol boyu güldüğünüz için Edremit kırk değil, otuz beş dakika sürüyor.', 'noter_baris'],
      ['baris', 'Biliyor musun, dedemin hayatı boyunca beklediği bir iskele vardı. Benim hiç yok. Ama bu pikapta, bu yolda, ilk defa bir yere varmak istiyorum. Garip.', 'noter_baris'],
      [N, 'Üçünüz pikabın ön koltuğuna sıkışıyorsunuz. Nehir sürüyor, sen ortada, Barış kapının dibinde. Her virajda biri ötekinin üstüne düşüyor. Kimse şikâyet etmiyor.', 'noter_ikisi'],
      [N, 'Yol boyu Nehir ile Barış seni ortada bırakıp birbiriyle tartışıyor: noter usulü, vekâletname türleri, hangi yolun daha kısa olduğu. Sonra ikisi aynı anda “Sen ne dersin?” diye sana dönüyor. Bir hakem gibisin.', 'noter_ikisi'],
      ['baris', 'Muhtar Hanım, siz hep böyle hızlı mı sürersiniz?', 'noter_ikisi'],
      ['nehir', 'Kabin Bey, siz hep böyle çok mu soru sorarsınız?', 'noter_ikisi'],
      [N, 'Edremit. Bayram öğleni. Sokaklar boş, dükkânlar kapalı, bir tek fırınlar ve eczaneler açık. Bir apartmanın ikinci katında, camında: “Nöbetçi Noter. Bayram boyunca 09.00-12.00.”'],
      [N, 'Saat on bir buçuk. Yarım saat var.']],
      next: 'h4' },

    h4: { set: 'resmi_daire', on: ['nehir'], lines: [
      [N, 'Noterlik. Bir bekleme salonu, iki masa, arkada kalın kapılı bir oda. Duvarda bir Atatürk portresi ve “Lütfen sıranızı bekleyiniz” yazısı. Sıra yok. Bayram.'],
      [N, 'Masada bir kâtip. Altmışlarında, gözlüklü, kravatı gevşek. Çay içiyor, bulmaca çözüyor. Önünde bir kalem, bir silgi. Bulmacanın yarısı dolu.'],
      [N, 'Ona soruyorsun. Bir vekâletname. 2021, mart. Vekil eden Nebahat Hanım. Vekil Turan. Kâtip gözlüğünün üstünden bakıyor.'],
      [N, 'Kâtip kibar ama net. Vekâletname kayıtları gizli. Sadece vekâlet verenin kendisi ya da avukatı isteyebilir. Kimlikle. Bizzat.'],
      [N, 'Nehir bir şey söyleyecek, kâtip elini kaldırıyor. Kurallar kurallar. Bulmacasına dönüyor. Yedi harfli bir kelime arıyor, “denizci” diye. Yazamıyor.'],
      [N, 'Telefonun titriyor. Babaannen: “Ne oldu? Gelmem mi lazım? Hüsnü’nün torununun arabası burada. Hüsnü kullanır. Kırk dakikada gelirim.”', '!noter_baris'],
      [N, 'Telefonun titriyor. Babaannen: “Ne oldu? Gelmem mi lazım? Nehir’in muhtarlık arabası burada, Nehir sürer. Kırk dakikada gelirim.”', 'noter_baris'],
      [N, 'Kırk dakika. Noter on ikide kapanıyor. Yarım saat var. Babaannen gelse de yetişemez. Ama belki kâtibi bir şekilde ikna edersen, kayda bir göz atar, en azından bir tarih söyler.'],
      [N, 'Kâtibin bulmacası masada. Yedi harfli, “denizci”. Duvarda bir fotoğraf, kâtibin gençliği, bir vapurun güvertesinde. Kâtip de bir zamanlar denizciymiş.']],
      ipucu: 'Kâtibin kapısı kurallarla kilitli. Ama her kilidin bir anahtarı var: bir nezaket, bir kanıt ya da sahibinin sesi.',
      choices: [
        { t: 'Bulmacaya eğil: “Yedi harf, denizci... Gemici. Ya da lostromo, sekiz olur ama.”', to: 'h4b', set: 'katip_nazik', delil: 'vekalet' },
        { t: 'Telefonu çıkar, hastane kaydını göster: “O gün babaannemin iki gözü bantlıydı.”', to: 'h4b', set: 'katip_kanit', delil: 'vekalet', if: 'delil_epikriz' },
        { t: 'Babaanneni görüntülü ara, telefonu kâtibe uzat.', to: 'h4b', set: 'katip_nebahat', delil: 'vekalet', guven: { nebahat: +1 } }] },

    h4b: { set: 'resmi_daire', on: ['nehir'], lines: [
      [N, 'Kâtip kalemi bırakıyor. Sana bakıyor. “Gemici” yazıyor. Tutuyor. Gülümsüyor. Duvardaki fotoğrafı gösteriyor. “Ayvalık-Midilli hattı” diyor. “Altmışlarda. Tayfaydım.”', 'katip_nazik'],
      [N, 'Hüsnü Kaptan’ın adını söylüyorsun. Kâtibin gözleri büyüyor. “Hüsnü mü? Halatçı Hüsnü mü? Benim lostromomdu!” Kâtip ayağa kalkıyor. Arkadaki odaya gidiyor. Bir dosyayla dönüyor.', 'katip_nazik'],
      [N, 'Telefonunu kâtibe çeviriyorsun. E-Nabız ekranı. On dört Mart 2021, Balıkesir Devlet Hastanesi. “Bilateral katarakt. İki gözü kapalı. Taburcu 18.00.” Kâtip ekrana bakıyor, gözlüğünü düzeltiyor.', 'katip_kanit'],
      [N, 'Kâtip bir süre bir şey söylemiyor. Sonra arkadaki odaya gidiyor. Bir dosyayla dönüyor. “Size gösteremem” diyor. “Ama okuyabilirim. Yüksek sesle. Duyarsanız duyarsınız.”', 'katip_kanit'],
      [N, 'Babaannen görüntülü aramayı ilk çalışta açıyor. Ekranda yüzü, arkasında Hüsnü, Gönül Hala, bir de Efe’nin kapüşonu. Telefonu kâtibe uzatıyorsun.', 'katip_nebahat'],
      ['nebahat', 'Beyefendi, ben Nebahat. Kimliğim yok yanımda çünkü biri saklıyor. Ama yüzüm burada. Vekâletnamemi okuyun bana. Benim vekâletnamem. Hakkım değil mi?', 'katip_nebahat'],
      [N, 'Kâtip ekrana bakıyor, yaşlı kadının yüzüne. Bir şey diyecek. Sonra arkadaki odaya gidiyor. Bir dosyayla dönüyor. “Usulen size veremem” diyor. “Ama okuyabilirim. Hanımefendi duysun.”', 'katip_nebahat'],
      [N, 'Kâtip dosyayı açıyor. Okuyor. On dört Mart 2021. Saat on altı kırk. Edremit İkinci Noterliği. Genel vekâletname. Vekil eden Nebahat Hanım. Vekil Turan. Yetkiler: her türlü tapu işlemi, ipotek, satış, kira, banka.'],
      [N, 'Saat on altı kırk. Edremit. Ama babaannen o gün saat on sekize kadar Balıkesir’deydi. Hastanede. İki gözü kapalı. Balıkesir’le Edremit arası bir buçuk saat.'],
      [N, 'Nehir’le göz göze geliyorsunuz. Aynı anda düşünüyorsunuz: babaannen o saatte burada olamazdı.'],
      [N, 'Kâtip bir şey daha okuyor, dosyanın kenarındaki bir notu. Kendi el yazısı. “Vekil eden koyu gözlüklü, konuşmadı. Oğlu konuştu. İmza titrek. Kimlik kontrol edildi.” Kâtip gözlüğünü çıkarıyor.'],
      [N, 'Kâtip o günü hatırlıyor. Bir kadın gelmiş, koyu gözlüklü, başörtülü, hiç konuşmamış. Oğlu her şeyi anlatmış. “Annem ameliyattan çıktı, gözleri hassas” demiş. Kimlik vermiş. Fotoğraf eski, kırk yaşında bir kadın. Kâtip yüze bakmış, bir şey dememiş.'],
      [N, 'Babaannenin kimliği. Turan Amca’nın elinde olan kimlik. O gün de onun elindeymiş. Kırk yıllık bir vesikalık, koyu bir gözlük ve bir başörtüsü. Babaannen o masaya hiç oturmamış. Başka biri oturmuş.'],
      [N, 'Saat on ikiye beş var. Kâtip dosyayı kapatıyor. “Bunu söylemedim” diyor. “Ama bir gün bir savcı sorarsa, hatırlarım.”']],
      next: 'h5' },

    h5: { set: 'sokak', mood: 'gergin', on: ['turan'], lines: [
      [N, 'Noterliğin önü. Sokak boş, güneş tepede. Bir kedi apartmanın gölgesinde uyuyor. Nehir arabaya gitti, telefonla birini arıyor. Belki bir avukat, belki bir savcı.'],
      [N, 'Arkandan bir ses. Tanıdık. Kolonyalı. Gür.'],
      ['turan', 'Yeğenim. Burada mıydın? Ben de bir arkadaşı ziyarete gelmiştim. Bayram.'],
      [N, 'Turan Amca. Takım elbiseli, gülümseyen, terli. Arabası köşede, Mercedes değil, köyün kamyoneti. Sizi takip etmiş. Köyden çıktığınızdan beri.'],
      [N, 'Yanına geliyor. Kolunu omzuna atıyor. Sıkıca. Sesini alçaltıyor.'],
      ['turan', 'Bak yeğenim. Sen akıllı birisin. Ben de akıllıyım. Akıllı insanlar anlaşır. Zeytinliğin yarısı senin. Tapuyu sana devrederim, bayramdan sonra. Yarısı. Yetmiş ağaç. Her yıl iki ton zeytin.'],
      ['turan', 'Karşılığında hiçbir şey istemiyorum. Annem evlensin, mutlu olsun. Sen de bu noter işini unut. Ben borcu kapatırım, ipotek kalkar, kimse üzülmez. Annem hiçbir şey öğrenmez. Ne güzel.'],
      [N, 'Turan Amca gülümsüyor. Sonra gülüşünü siliyor. Sesi bir ton aşağı iniyor.'],
      ['turan', 'Ama unutmazsan, ben de bir şey unutmam. Facebook’u kim açtı? Annemi kim kaçırdı? Bir vasi davası açılırsa, mahkemede ilk sorulacak soru bu. Babanın yüzüne nasıl bakarsın? Annenin?'],
      [N, 'Kolunu omzundan çekiyor. Bir adım geri atıyor. Elini uzatıyor. Kalın, yüzüklü, zeytinyağı kokan bir el. Anlaşma eli.'],
      [N, 'Nehir arabanın yanında telefonla konuşuyor, sırtı dönük. Duymuyor. Kimse duymuyor. Sadece sen, Turan Amca ve uyuyan kedi.']],
      ipucu: 'Turan Amca bir kapı açıyor, bir kapı kapatıyor. Hangisinden geçeceğin, bu hikâyenin nasıl biteceğini belki de en çok belirleyecek karar.',
      choices: [
        { t: 'Elini sıkma. “Zeytinlik babaannemin, amca. Yarısı bile değil, hepsi.”', to: 'h5b', set: 'rusvet_red', guven: { nebahat: +1, baba: +1 } },
        { t: 'Elini sık. Gülümse. Cebindeki telefon kayıtta.', to: 'h5b', set: 'rusvet_oyun' },
        { t: 'Elini sık. Gerçekten. Yetmiş ağaç, iki ton zeytin. Herkes mutlu olur.', to: 'h5b', set: 'rusvet_kabul', guven: { nebahat: -2, baba: -1 } }] },

    h5b: { set: 'sokak', mood: 'gergin', on: ['turan', 'nehir'], son: true, lines: [
      [N, 'Elini sıkmıyorsun. Turan Amca’nın eli havada kalıyor. Bir saniye. İki. Sonra elini indiriyor, cebine sokuyor. Gülüşü geri gelmiyor bu sefer.', 'rusvet_red'],
      ['turan', 'Peki. Sen bilirsin. Ama yarın on birde nikâh memuru gelecek. Bir rapor, bir dilekçe, bir de kimlik. Kimlik bende, unutma. Kimlik olmadan nikâh yok.', 'rusvet_red'],
      [N, 'Turan Amca kamyonetine biniyor. Kapıyı çarparak kapatıyor. Gidiyor. Egzozunun dumanı sokakta asılı kalıyor bir süre.', 'rusvet_red'],
      [N, 'Elini sıkıyorsun. Gülümsüyorsun. Cebindeki telefon her şeyi kaydediyor. Turan Amca’nın teklifini, tehdidini, “annem hiçbir şey öğrenmez” cümlesini.', 'rusvet_oyun'],
      ['turan', 'İşte benim yeğenim! Akıllı! Babana çekmemişsin, bana çekmişsin. Yarın on birden önce noterde kâğıtları hazırlarız. Kimseye söyleme.', 'rusvet_oyun'],
      [N, 'Turan Amca sırtına üç kere vuruyor ve kamyonetine biniyor. Gidiyor. Telefonu çıkarıp kaydı durduruyorsun. İki dakika on yedi saniye. Elin titriyor.', 'rusvet_oyun'],
      [N, 'Elini sıkıyorsun. Turan Amca’nın eli sıcak, sıkı. Yetmiş ağaç. İki ton zeytin. Bir ömür sessizlik.', 'rusvet_kabul'],
      ['turan', 'Akıllısın. Yarın noterde imzalarız. Annem hiçbir şey öğrenmeyecek. Evlenecek, mutlu olacak, hepimiz mutlu olacağız.', 'rusvet_kabul'],
      [N, 'Turan Amca gidiyor. Sen sokakta kalıyorsun. Elinde hâlâ onun elinin sıcaklığı. Ve bir zeytinyağı kokusu. Yıkasan da çıkmayacak gibi.', 'rusvet_kabul'],
      [N, 'Nehir arabadan sesleniyor. Kapatmış telefonu. Yüzü ciddi.'],
      ['nehir', 'Balıkesir’de bir avukat tanıdığım var. Selda Hanım. Gönül Hanım’ın avukatıymış meğer, tesadüfe bak. Vekâletname sahteyse, ipotek de geçersiz olabilir. Ama kanıt lazım. Bir de Turan Bey’in itirafı. Ya da birinin şahitliği.'],
      [N, 'Nehir sana bakıyor. Yüzündeki ifadeyi görüyor. “Ne oldu? Turan Bey mi geldi?” Bir şey söylemiyorsun. Ya da söylüyorsun.', '!rusvet_kabul'],
      [N, 'Nehir sana bakıyor. Yüzündeki ifadeyi görüyor. “Ne oldu? Bembeyazsın.” Bir şey söylemiyorsun. Söyleyemiyorsun.', 'rusvet_kabul'],
      [N, 'Telefonun titriyor. Babaannen: “Bu akşam kına gecesi. Köyün bütün kadınları gelecek. Nehir’i de getir. Bir de söyle Barış’a, kına erkeklere de yakılır bu sefer. Hüsnü istiyor.”'],
      [N, 'Ve bir mesaj daha. Bu sefer baban. Hayatında ilk defa sana uzun bir mesaj yazmış.'],
      [N, 'Baban yazıyor: “Abim bana kimliği vermiyor. ‘Yarın on birde veririm’ diyor. Ben ona kırk yıl güvendim. Bu akşam kına gecesinde onunla konuşacağım. Yanımda olur musun?”'],
      [N, 'Pikap Kozluca’ya dönerken güneş Kaz Dağları’nın arkasına iniyor. Yarın on birde bir nikâh. Bu gece bir kına. Ve arada bir yerde, bir ailenin kırk yıllık bütün sırları bir masaya dökülecek.']],
      gelecek: 'Kına gecesinde köyün bütün kadınları türkü söylüyor, Hüsnü’nün avucuna kına yakılıyor ve kırk yıllık iki kardeş zeytinliğin ortasında karşı karşıya geliyor.' }
  }
};
