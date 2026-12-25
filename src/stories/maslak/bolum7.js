import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Bölüm 7: "Noterden Gelen Zarf" (2026-12 yeniden yazım). Kanon ve karar omurgası: docs/MASLAK_KANON.md
// Mekânlar: apartman, avukat_burosu (Şişli), ev, resmi_daire (Çağlayan, Arabuluculuk Bürosu).
// Okunan: k1_dosya_mail, k3_ilan_paylas, k4_kayit_ac, delil_prim, k6_sarp_affet, m1_bonus, k4_dugun_ertele, cevdet_bilir, strateji_iade.
// Büyük kararlar: k7_delil_teslim / k7_delil_sakla / k7_mail_sil · k7_burcu_birak / k7_burcu_bask
// Öteki bayraklar: deniz_bodrum_git / deniz_bodrum_kal, g7_hazir.
// Mini oyunlar: g7ara (ara), g2 (süreli). Görev m7_masa.

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Sarp’ı affettin.', 'k6_sarp_affet'],
    ['Sarp’la arana mesafe koydun.', 'k6_sarp_mesafe'],
    ['Hakan Bey’in prim tablosunun fotoğrafını çektin.', 'k6_prim_al'],
    ['Prim tablosuna dokunmadın; Sarp’ı korudun.', 'k6_sarp_koru'],
    ['Sarp anlattı: kasım kapanışında altmış sahte sözleşme girilecek.'],
    ['Pazartesi sabahı Cevdet Bey noterden gelen bir zarf getirdi.']],
  gorevler: [
    { id: 'm7_masa', ad: 'İlk masaya hazır otur', alt: 'Çarşamba arabulucunun karşısına oturacaksın. Eli boş gitme, ağzından da kaçırma.',
      adimlar: [{ id: 'dosya', ad: 'Belgelerine bir karar ver' }, { id: 'canta', ad: 'Çantanı hazırla' }, { id: 'burcu', ad: 'Burcu Hanım’la konuş' }], gerek: 2,
      odul: { not: 'Masaya hazır oturdun.' } }],
  nodes: {
    g7soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Adliyenin koridorunda bir çay makinesi var. İki lira atıyorsun, makine parayı yutuyor ve hiçbir şey vermiyor.'],
      [N, 'Yanında Burcu Hanım duruyor. İlk kez topuzu dağınık. “Listede,” diyor, “ilk başta senin adın yoktu.”']],
      next: 'g0' },

    g0: { set: 'apartman', bolum: 'Bölüm 7 · Noterden Gelen Zarf', on: ['deniz'], soru: 'İhtarnameyi kime okuyorsun?', lines: [
      [N, 'Pazartesi sabahı. Zarfı merdivende açıyorsun. İçinden iki sayfalık bir ihtarname çıkıyor.'],
      [N, '“Müvekkil şirkete ait gizli belgeleri kişisel e-posta adresinize ilettiğiniz tespit edilmiştir.”', 'k1_dosya_mail'],
      [N, '“Müvekkil şirkete ait gizli belgeleri izinsiz elinizde bulundurduğunuza dair ciddi şüphe bulunmaktadır.”', '!k1_dosya_mail'],
      [N, '“Ayrıca sosyal medyada müvekkil şirketi itibarsızlaştırmaya yönelik paylaşımınız hakkında her türlü hukuki hakkımız saklıdır.”', 'k3_ilan_paylas'],
      [N, 'Son paragraf: “Yedi gün içinde söz konusu belgeleri iade etmenizi, aksi hâlde yasal yollara başvurulacağını ihtar ederiz. Size sunulan teklif hâlen geçerlidir.”'],
      [N, 'IT’ye imzaladığın beyan da ekte: “Kişisel cihazlarımda Netra’ya ait hiçbir belge bulunmamaktadır.” Altında senin e-imzan.', 'beyan_imza'],
      [N, 'Bir cümle daha: “Kişisel cihaz beyanını imzalamayı reddettiğiniz kayıt altındadır.”', 'beyan_yok'],
      [N, 'Altında bir imza: Av. Kerem Sayın. Deniz kapıda ayakkabısını giyiyor; Ataşehir’e geç kalmak üzere.']],
      ipucu: 'Bazı kâğıtları yalnız okumak daha kolaydır. Ama yalnız kalırsın.',
      choices: [
        { t: '“Deniz, beş dakika. Bunu birlikte okuyalım.”', to: 'g1', set: 'deniz_oku', guven: { deniz: +1 } },
        { t: 'Zarfı katla. “Bir şey yok, git sen.”', to: 'g1', set: 'ihtar_kapat' }] },

    g1: { set: 'avukat_burosu', on: ['nermin'], soru: 'Belgelerini ne yapıyorsun?', lines: [
      [N, 'Deniz ihtarnameyi okuyup “Bunlar seni korkutmaya çalışıyor,” diyor ve elini sıkıyor. Ataşehir’e geç kalıyor.', 'deniz_oku'],
      [N, 'Aynı gün öğleden sonra Şişli. Nermin Hanım ihtarnameyi okurken bir nane şekeri açıyor, ağzına atmadan masaya bırakıyor.'],
      [N, 'Masanın köşesinde bir poşet duruyor. “Lahmacun,” diyor Nermin Hanım. “Bu sefer ben ısmarladım. Asansör de çalışıyor, şaşırmayın.”', 'lahmacun_tasi'],
      ['nermin', 'Kerem Sayın. Genç, kibar, babasının büyük bir bürosu var. Bu ihtarnamelerin hepsi şablon; ben yirmi yıldır aynı cümleyi okuyorum.'],
      ['nermin', 'Ama bir şablondan korkmamak, onu ciddiye almamak demek değil. Elinizde ne varsa bana tutanakla teslim edin. Bundan sonra o belgeler benim dosyamda durur.'],
      ['nermin', 'Kasım planı için de tarihler dosyada. Otuzunu bekliyoruz.', 'nermin_plan'],
      [N, 'Nermin Hanım bir an susuyor, sonra masaya bir kâğıt bırakıyor.', 'nermin_plan'],
      ['nermin', 'Vapur kaydı tartışmalı. Hâkim dinlemeyebilir. Ama Hakan Bey bunun varlığını bilirse, o masada başka türlü oturur.', 'k4_kayit_ac'],
      [N, 'Kişisel mailinde hâlâ duruyorlar: eylül maili ve iptal listesi. İhtarnamenin dayandığı tek şey o mail.', 'k1_dosya_mail'],
      ['nermin', 'Beyanı imzalamışsınız. Telefonunuzda fotoğraf varsa, imzaladığınız şey yalan olur. Bunu masada kullanırlar.', 'beyan_imza'],
      [N, 'Masada Gül Hanım’ın ifadesi duruyor, el yazısıyla, iki sayfa. Kenarında bir mandalina lekesi.', 'gul_numara'],
      [N, 'Prim tablosunun fotoğrafı da dosyada. Nermin Hanım onu en alta koyuyor. “Bu en son çıkar,” diyor. “Önce onlar konuşsun.”', 'k6_prim_al'],
      [N, 'Tülin Hanım’ın sözü aklına geliyor: belgelerini kimseye verme, avukatına bile tutanakla ver.']],
      ipucu: 'Belgeyi teslim etmek onu korur. Saklamak seni özgür bırakır. Silmek ise izi de belgeyi de götürür.',
      choices: [
        { t: 'Hepsini Nermin Hanım’a tutanakla teslim et.', to: 'g1b', set: 'k7_delil_teslim', adim: 'm7_masa.dosya',
          buyuk: 'Belgelerin artık Nermin Hanım’ın dosyasında, tutanakla.' },
        { t: 'Kendinde tut. Masada ne zaman çıkaracağına sen karar ver.', to: 'g1b', set: 'k7_delil_sakla', adim: 'm7_masa.dosya',
          buyuk: 'Belgeleri kendinde tuttun. Masada ne zaman çıkacaklarına sen karar vereceksin.' },
        { t: 'Kişisel mailindeki her şeyi sil. İhtarnamenin elinde bir şey kalmasın.', to: 'g1b', set: 'k7_mail_sil', if: 'k1_dosya_mail',
          buyuk: 'Maili sildin. İz gitti, ama kendi kopyan da gitti.' }] },

    g1b: { set: 'avukat_burosu', on: ['nermin'], lines: [
      [N, 'Nermin Hanım belgeleri tek tek sayıyor, her birine numara verip tutanağı imzalatıyor. “İşte şimdi korkmayın,” diyor.', 'k7_delil_teslim'],
      [N, 'Nermin Hanım kaşlarını kaldırıyor. “Sizin bileceğiniz iş,” diyor. “Ama masada kâğıt çıkarırken eliniz titremesin.”', 'k7_delil_sakla'],
      [N, 'Telefonda “Silinsin mi?” sorusuna evet diyorsun. Nermin Hanım ekrana bakıp gözlüğünü çıkarıyor.', 'k7_mail_sil'],
      ['nermin', 'Bunu bir daha yapmadan önce beni arayın. Silinen şey onların elinden gitmez, sizin elinizden gider.', 'k7_mail_sil'],
      [N, 'Çıkarken Nermin Hanım bir şey ekliyor: “Çarşamba saat ikide, Çağlayan. Arabuluculuk Bürosu, dört numaralı oda. Gömleğinizi ütüleyin.”']],
      next: 'g1k' },

    g1c: { set: 'kafe', on: ['eda', 'yusuf'], soru: 'Eda’dan ne istiyorsun?', lines: [
      [N, 'Salı öğlen Eda Sıfırıncı Kat’a her zamankinden hızlı giriyor ve oturmadan konuşmaya başlıyor.'],
      ['eda', 'Kerem Sayın dün Netra’daydı. Hakan’la iki saat kapalı kapı. Çıkınca Burcu tuvalette ağladı, ben duydum.'],
      ['eda', 'Burcu’yla altı yıldır aynı asansöre biniyoruz. Konuşursam belki anlatır. Ama bir şey çıkarsa ikimizin de başı yanar.'],
      [N, 'Yusuf tezgâhtan iki çay getirip Eda’nın önüne koyuyor; Eda ilk kez kahve yerine çay içiyor.'],
      [N, 'Burcu Hanım yarın masada olacak. Peçete kutusunu senin önüne o itmişti.']],
      ipucu: 'Eda Burcu Hanım’a ulaşabilir. Ama Burcu Hanım konuşacaksa, bunu kendi istemeli.',
      choices: [
        { t: '“Konuş onunla Eda. Ama zorlama.”', to: 'g1d', set: 'eda_burcu', guven: { eda: +1 } },
        { t: '“Karışma. Burcu Hanım kendi kararını versin.”', to: 'g1d', set: 'eda_burcu_yok' }] },

    g7ara: { set: 'ev', mood: 'gece', lines: [
      [N, 'Salı gecesi. Annenin ördüğü lacivert kazak sandalyenin arkasında asılı. Yarın onu giyeceksin.'],
      [N, 'Çantanı hazırlıyorsun. Yarın masada aradığın bir şeyi bulamazsan, Kerem Sayın bunu görür.']],
      ipucu: 'Belgeler, şarj ve bir şey daha: Nermin Hanım’ın sana verdiği.',
      oyun: { tur: 'ara', soru: 'Yarın için çantanı hazırla.', gerek: 2, hak: 4, noktalar: [
        { yer: 'gunes', ad: 'Ocağın yanı', t: 'Belgelerinin kopyaları ocağın yanında, Deniz’in sıraladığı gibi duruyor. Tencereye yağ sıçramadan hepsini dosyaya koyuyorsun.' },
        { yer: 'perde', ad: 'Tuğla duvar', t: 'Şarj aleti tuğla duvardaki prize takılı kalmış. Telefon yarın sabaha kadar dolar.' },
        { yer: 'saksi', ad: 'Saksı', t: 'Saksının kenarında Nermin Hanım’ın verdiği nane şekeri duruyor. “Ağzınız kurursa,” demişti.' },
        { yer: 'hali', ad: 'Mutfak adası', bos: true, t: 'Adanın üstünde Deniz’in kaybettiği küpe çıkıyor. Bu da bir şey.' },
        { yer: 'balkon_kapi', ad: 'Davlumbaz', bos: true, t: 'Davlumbaz homurdanarak çalışıyor. Kimse yemek yapmıyor, kimse de kapatmıyor.' }] },
      choices: [
        { t: 'Çanta hazır.', to: 'g7d', sonuc: 'tamam', set: 'g7_hazir', adim: 'm7_masa.canta' },
        { t: 'Bir şeyler eksik kaldı.', to: 'g7d', set: 'g7_daginik' }] },

    g2s: { set: 'resmi_daire', soru: 'Simitçiye ne diyorsun?', lines: [
      [N, 'Çarşamba, saat bire çeyrek var. Çağlayan Adliyesi’nin X-ray kuyruğunda yirmi dakika bekliyorsun. Önündeki adam kemerini üç kez çıkarıp takıyor.'],
      [N, 'Annenin verdiği nazar boncuğunun iğnesi kapıdaki dedektörü öttürüyor. Görevli yakana bakıp gülüyor: “Geç, geç. Burada herkesin lazım.”', 'nazar_tak'],
      [N, 'Çantanı bantta arıyorlar. Belgelerin dosyada, şarjın cebinde, nane şekeri avucunda.', 'g7_hazir'],
      [N, 'Çantanı bantta arıyorlar. Dosyanın köşesi buruşmuş, şarj aleti evde kalmış. Telefonun yüzde on dokuz.', 'g7_daginik'],
      [N, 'Dördüncü katın koridorunda, arabuluculuk odalarının önünde, elinde bir tepsi simitle yaşlıca bir adam bekliyor. Simit satmıyor; tepsiyi kucağında tutuyor.'],
      [N, '“Hasan,” diyor, sen ona bakınca. “Fabrikam kapandı, üç yıl oldu. Üç yıldır bu koridora geliyorum. Alacağım hâlâ masada.”'],
      [N, '“Sen yenisin,” diyor. “Yüzünden belli. Bir simit al, ilk gün açlıkla masaya oturulmaz.”']],
      ipucu: 'Bu koridorda yıllarca bekleyenler var. Onlardan biri sana bir şey söylemek istiyor.',
      choices: [
        { t: 'Bir simit al. “Üç yıl nasıl dayandınız Hasan Bey?”', to: 'g2s2', set: 'simit_hasan' },
        { t: 'Gülümse, yürü. Odaya geç kalma.', to: 'g2t', set: 'simit_yok' }] },

    g2s2: { set: 'resmi_daire', lines: [
      [N, 'Hasan Bey simidi bir peçeteye sarıp uzatıyor, para almıyor. “Dayanmadım,” diyor. “İlk yıl imzalasaydım evim olurdu. İmzalamadım, hakkım olurdu. İkisi de olmadı.”'],
      [N, '“Sana bir şey söyleyeyim,” diye ekliyor. “Ne istediğini masaya oturmadan bil. Ben bilmiyordum, onlar bildi.”'],
      [N, 'Koridorun sonunda Deniz bir bankta oturuyor, elinde iki simit. Hasan Bey ona bakıp başını sallıyor: “Yanındaki iyi.”', 'deniz_caglayan'],
      [N, 'Hasan Bey kravatına bakıyor. “Bankacı kravatı,” diyor. “Bunu takan adam rakamı bilir. Belli et.”', 'nevzat_kravat'],
      [N, 'Kapı açılıyor ve Nermin Hanım başını uzatıyor. “Gelin,” diyor. “Başlıyoruz.”']],
      next: 'g2t' },

    g2: { set: 'resmi_daire', on: ['levent', 'kerem', 'burcu', 'nermin'], sure: 10, soru: 'Ne diyorsun?', lines: [
      [N, 'Çarşamba, on sekiz Kasım, saat iki. Çağlayan’daki Arabuluculuk Bürosu’nun dört numaralı odası. Masada termos, yanında bardaklar.'],
      [N, 'Arabulucu Levent Bey altmış beşinde, beyaz bıyıklı bir adam. Çayını kendisi getirmiş, Rize’den. Herkese birer bardak koyuyor.'],
      [N, 'Boynunda Nevzat Bey’in lacivert kravatı var. Düğümü üç kere attın; Deniz sonunda “Bırak, böyle güzel,” dedi.', 'nevzat_kravat'],
      [N, 'Hakan Bey gelmemiş. Netra adına Av. Kerem Sayın ve Burcu Hanım oturuyor. Kerem Sayın otuzunda bile değil; kravatı çok yeni.'],
      ['kerem', 'Müvekkilimiz iyi niyetle iki brüt maaş ek ödeme teklif ediyor. Karşılığında karşılıklı ibra ve gizlilik.'],
      ['levent', 'Sizi dinliyorum. Acelemiz yok, çay da var.'],
      [N, 'Kerem Sayın seni görünce bir an duraksıyor. Sabahki kafeyi hatırlıyor; kravatını düzeltiyor.', 'kerem_tanis'],
      [N, 'Kerem Sayın’ın önündeki dosyada sarı bir yapışkan not var: “3 → 4.” Peçetedeki rakamlar.', 'kerem_dinle'],
      [N, 'Babanın sözü aklında: çayını içme.', 'baba_konus'],
      [N, 'Nermin Hanım masanın altından dizine hafifçe vuruyor. Bu, “sen konuş” demek.']],
      ipucu: 'İlk toplantıda ne istediğini söylemezsen, ikinci toplantıda sana ne vereceklerini onlar söyler.',
      choices: [
        { t: '“İki maaş az. Ve Hakan Bey nerede?”', to: 'g3', set: 'hakan_nerede' },
        { t: '“Haksız yere çıkarıldım. Bunu tutanağa yazmanızı istiyorum.”', to: 'g3', set: 'haksiz_soyle' },
        { t: '“Prim konusu masaya gelirse ertelemeyi mi düşünüyorsunuz Kerem Bey?”', to: 'g3', set: ['hakan_nerede', 'kerem_vur'], if: 'kerem_dinle' },
        { t: 'Bir şey deme. Çayını iç.', to: 'g3', set: 'sessiz_masa', varsayilan: true }] },

    g3: { set: 'resmi_daire', on: ['levent', 'kerem', 'burcu', 'nermin'], lines: [
      [N, 'Kerem Sayın’ın kulakları kızarıyor. Nermin Hanım sana dönüp bakıyor; ilk kez şaşırmış.', 'kerem_vur'],
      ['kerem', 'Hakan Bey’in bugün başka bir toplantısı var. Netra’yı ben temsil ediyorum.', 'hakan_nerede'],
      ['levent', 'Tutanağa her şeyi yazarım evladım. Ama önce iki taraf da bir şeye razı olacak.', 'haksiz_soyle'],
      [N, 'Sessizliğin odayı dolduruyor. Kerem Sayın bunu beklemiyordu; iki kez saatine bakıyor.', 'sessiz_masa'],
      [N, 'Kerem Sayın gözünü ceketinin cebine dikiyor. “Telefonunuz kayıtta mı?” diye soruyor. Levent Bey “Söz verdi,” diyor, ama o da cebine bakıyor.', 'tel_cep'],
      [N, 'Sepetteki telefonlar arada bir titriyor. Seninki susuyor; ekranı aşağıda.', 'tel_sepet'],
      [N, 'Kerem Sayın izin isteyip koridora çıkıyor. Camın arkasından telefonla konuştuğunu görüyorsun; elini sallıyor, bir şeye itiraz ediyor.'],
      ['kerem', 'Müvekkilimiz teklifini üç brüt maaşa çıkarıyor. Bu bugün için son rakamımız.'],
      ['nermin', 'Biz düşüneceğiz. İkinci toplantıyı isteriz.'],
      [N, 'Levent Bey takvimine bakıyor. “İki Aralık, çarşamba, saat on,” diyor. “Bir dahakine Hakan Bey de gelsin. Ben kalabalığı severim.”'],
      [N, 'Kerem Sayın koridora çıkarken kapıda sana dönüyor: “Sabahki kahve güzeldi.” Nermin Hanım kaşını kaldırıyor.', 'kerem_tanis'],
      [N, 'Kerem Sayın Levent Bey’in uzattığı çayı içmeden önce şekerliği kokluyor.', 'kerem_tuz'],
      [N, 'Ara veriliyor. Burcu Hanım koridordaki çay makinesine doğru yürüyor, yalnız.']],
      next: 'g4' },

    g4: { set: 'resmi_daire', on: ['burcu'], soru: 'Burcu Hanım’a ne diyorsun?', lines: [
      [N, 'Burcu Hanım makineye iki lira atıyor, makine parayı yutuyor. Tekrar atıyor, yine yutuyor. Senin attığın paralar da içerde bir yerde.'],
      ['burcu', 'Eda dün asansörde yanıma geldi. Hiçbir şey sormadı. Sadece “Sen iyi misin?” dedi.', 'eda_burcu'],
      [N, 'Burcu Hanım makineye bakıyor, sana değil.', 'eda_burcu'],
      ['burcu', 'Listede ilk başta senin adın yoktu. Üç isim vardı. Eylül sonunda Hakan Bey bir ismi çıkarıp seninkini ekledi. “Bu daha uygun,” dedi.'],
      ['burcu', 'Peçete kutusunu da o koydurdu. “Ağlarsa lazım olur,” dedi. Ben de koydum.'],
      [N, 'Cüzdanındaki buruşuk kâğıt geliyor aklına; Hatice Abla’nın çöpten çıkardığı, üstü çizilmiş isim. Burcu Hanım onu görünce yüzü bembeyaz oluyor.', 'm1_bonus'],
      ['burcu', 'Bunu yazılı olarak veremem. İki çocuğum var, Netra’dan başka bir yerde çalışmadım. Ama bilmeni istedim.'],
      [N, 'Makine nihayet bir bardak çay veriyor. Burcu Hanım bardağı sana uzatıyor.']],
      ipucu: 'Burcu Hanım’ı zorlarsan kapıyı kapatır. Bırakırsan belki bir gün kendisi açar.',
      choices: [
        { t: '“Sizden bir şey yazmanızı istemeyeceğim. Ama ne olduğunu biliyorsunuz.”', to: 'g4b', set: 'k7_burcu_birak', adim: 'm7_masa.burcu',
          buyuk: 'Burcu Hanım’ı zorlamadın. Bunu unutmayacak.' },
        { t: '“Bunu masada siz söyleyeceksiniz. Yoksa ben söylerim, adınızla.”', to: 'g4b', set: 'k7_burcu_bask', adim: 'm7_masa.burcu',
          buyuk: 'Burcu Hanım’ı köşeye sıkıştırdın.' }] },

    g4b: { set: 'resmi_daire', on: ['levent'], soru: 'Levent Bey’e ne diyorsun?', lines: [
      [N, 'Deniz koridorun öbür ucundan Burcu Hanım’ı izliyor. Bir şey söylemiyor, ama simidin birini Burcu Hanım’ın yanındaki banka bırakıp uzaklaşıyor.', 'deniz_caglayan'],
      [N, 'Burcu Hanım çayı alıp yürüyor. Koridorun sonunda dönüp sana bakıyor, ama bir şey demiyor.', 'k7_burcu_birak'],
      [N, 'Burcu Hanım bardağı makinenin üstüne bırakıp odaya dönüyor. Kerem Sayın’ın kulağına bir şey fısıldadığını görüyorsun.', 'k7_burcu_bask'],
      [N, 'Levent Bey elinde termosuyla koridora çıkıyor. Makinenin yanına gelip yan tarafına avucuyla bir kez vuruyor. Makine iki bardak çay veriyor.'],
      ['levent', 'Kırk yıl bu binalarda çalıştım. Makinenin nereden vurulacağını bilmeyen, buradan hakkını alamaz.'],
      ['levent', 'Bak evladım, ben kimsenin tarafı değilim. Ama ikinci toplantıya şunu bil: masaya kâğıtla gelen kalkarken de kâğıtla kalkar.'],
      [N, 'Bardaklardan birini sana uzatıyor. Çay Rize çayı değil, ama sıcak.']],
      ipucu: 'Arabulucu taraf tutmaz. Ama kime güvendiğini hatırlar.',
      choices: [
        { t: '“Kâğıtla geleceğim Levent Bey.”', to: 'g5', set: 'levent_soz' },
        { t: '“Kâğıt bazen yetmiyor. Bazen birinin konuşması lazım.”', to: 'g5', set: 'levent_tanik' }] },

    g5: { set: 'ev', on: ['deniz'], soru: 'Deniz’e ne diyorsun?', lines: [
      [N, 'Levent Bey bıyığını sıvazlıyor. “Konuşan da kâğıda geçer,” diyor. “Ben yazarım.”', 'levent_tanik'],
      [N, 'Yusuf’tan bir mesaj: “Banka dosyayı aldı hocam. İş planına bakan kadın ‘bunu kim yazdı’ dedi.”', 'yusuf_kredi'],
      [N, 'Akşam Deniz eve geç geliyor. Ceketini çıkarmadan oturuyor.', '!deniz_caglayan'],
      [N, 'Çağlayan’dan sonra Deniz ofisine dönmüştü. Akşam eve geç geliyor, ceketini çıkarmadan oturuyor.', 'deniz_caglayan'],
      [N, 'Deniz koridorda Hasan Bey’le konuştuğunu anlatıyor. “Üç yıldır bekliyormuş,” diyor. “Biz üç yıl bekleyemeyiz.”', 'deniz_caglayan'],
      [N, 'Deniz sabahtan beri telefonuna bakmış, belli. Çantasını bırakmadan “Nasıl geçti?” diye soruyor.', 'deniz_isine'],
      ['deniz', 'Bugün patron çağırdı. Bodrum’da bir otel projesi var, üç ay. Ocakta başlıyor. Beni istiyorlarmış, başka kimseyi değil.'],
      ['deniz', 'Hayatımın projesi bu. Ama sen buradasın, düğün...'],
      [N, 'Düğün tarihini ertelemiştiniz. Ocakla nisan arası Deniz’in takvimi boş.', 'k4_dugun_ertele'],
      ['deniz', 'Ne düşünüyorsun? Dürüst ol.']],
      ipucu: 'Deniz senin için bir şeyden vazgeçmeye hazır. Ondan bunu isteyip istemeyeceğin senin elinde.',
      choices: [
        { t: '“Git. Böyle bir fırsat bir daha gelmez.”', to: 'g6', set: 'deniz_bodrum_git', guven: { deniz: +1 } },
        { t: '“Şimdi mi Deniz? Her şey bu kadar karışıkken?”', to: 'g6', set: 'deniz_bodrum_kal', guven: { deniz: -1 } }] },

    g6: { set: 'ev', mood: 'gece', lines: [
      [N, 'Deniz sana sarılıyor. “Daha kabul etmedim,” diyor. “Ama sen böyle deyince kabul etmek kolaylaştı.”', 'deniz_bodrum_git'],
      [N, 'Deniz bir süre susuyor. “Haklısın,” diyor. Ama telefondaki maili silmiyor.', 'deniz_bodrum_kal'],
      [N, 'Gece Eda yazıyor: “Otuz Kasım pazartesi gece kapanış var. Hakan pizza söyleyecekmiş. Altmış bayi. Sarp da orada olacak.”'],
      [N, 'Ardından Sarp: “Pazartesi gece. Benim kullanıcı adımla. Bilmeni istedim.”', 'k6_sarp_affet'],
      [N, 'Sarp’tan ses yok. LinkedIn’deki “bugün öğrendiklerim” paylaşımlarını da silmiş.', 'k6_sarp_mesafe'],
      [N, 'Annen bir mesaj atıyor: “Baban ‘haksız yazılsın’ lafını akşam yemeğinde üç kere söyledi.”', 'baba_konus'],
      [N, 'Yusuf’tan bir mesaj: “Perşembe sabah yedi buçuk. Kredi. Unutmayın hocam.”', 'yusuf_kredi_sonra'],
      [N, 'Saat on bire doğru Pınar Hanım’dan bir mail geliyor. Ekinde bir teklif mektubu: Fırat Ödeme, operasyon uzmanı, başlangıç yedi Aralık.'],
      [N, 'Kerem Sayın’ın peçetesindeki rakamlar aklına geliyor: “3 → 4.” Dördüncü maaş henüz masaya gelmedi; gelecek.', 'kerem_dinle'],
      [N, 'Mektubun altına bir not eklenmiş: “Genel müdürümüz, devam eden hukuki ihtilafınızın iki Aralık’tan önce sonuçlandırılmasını rica etmektedir.”'],
      [N, 'İki Aralık. İkinci arabuluculuk toplantısının günü. Fırat’ın genel müdürü Orhan Bey, Hakan Bey’in arkadaşı.']],
      next: 'g6h' },

    g6h: { set: 'ev', mood: 'gece', soru: 'Mesaja ne yapıyorsun?', lines: [
      [N, 'Gece yarısını on geçe telefon bir kez daha titriyor. Kayıtlı olmayan numara. Vapurdan sonra gelen o numara.'],
      [N, '“İkiden üçe çıktı. Dördü için ne yapman gerektiğini biliyorsun. İki Aralık. H.”'],
      [N, 'Vapurdaki çizik kapaklı telefon gözünün önüne geliyor. Bu numara o telefon.', 'g4_iki_telefon'],
      [N, 'Nermin Hanım “Eski patronunuzla konuşmayın,” demişti. Mesaj ekranda, imleç yanıp sönüyor.']],
      ipucu: 'Bu mesajı kimseye göstermezsen yalnızca sende kalır. Gösterirsen bir delil olur.',
      choices: [
        { t: 'Ekran görüntüsünü al, Nermin Hanım’a gönder.', to: 'g6z', set: 'h_nermin' },
        { t: 'Cevap yaz: “Hayır.”', to: 'g6z', set: 'h_cevap' },
        { t: 'Mesajı sil.', to: 'g6z', set: 'h_sil' }] },

    g6z: { set: 'ev', mood: 'gece', lines: [
      [N, 'Nermin Hanım’dan bir dakika içinde cevap geliyor: “Uyumuyordum zaten. Bunu sakladım. Bir daha cevap vermeyin.”', 'h_nermin'],
      [N, 'Mesajın altında iki mavi tik beliriyor. Sonra numara çevrim dışı oluyor; bir daha da çevrim içi olmuyor.', 'h_cevap'],
      [N, 'Mesajı siliyorsun. Ama numarayı ezberlemişsin, bunu ancak silerken fark ediyorsun.', 'h_sil'],
      [N, 'Deniz yatakta dönüp sana bakıyor. “Kim?” diye soruyor. “Kimse,” diyorsun. Bu kez yalan söylemiyorsun; o numaranın sahibi artık senin için kimse.']],
      son: true, gelecek: 'Perşembe Fırat’ın genel müdürüyle görüşeceksin. O notu kimin yazdırdığını öğreneceksin.' },

    // ---- genişletme (2026-12): kafedeki avukat, Yusuf'un kredi dosyası, babanın telefonu
    g1k: { set: 'kafe', on: ['yusuf'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Salı sabahı Sıfırıncı Kat’a lacivert takımlı genç bir adam giriyor. Kravatı o kadar yeni ki katlama izi duruyor.'],
      [N, 'Yusuf’tan sütsüz bir americano istiyor, cama en yakın masaya oturuyor. Telefonu çalınca açıyor: “Kerem Sayın, buyurun.”'],
      [N, 'Netra’nın avukatı, ihtarnamenin altındaki imza. Seni tanımıyor; aranızda iki masa var.'],
      [N, '“Evet Hakan Bey,” diyor alçak sesle. “Gizlilik maddesi olmadan imza yok, anladım. Adınızın tutanağa geçmemesi için elimden geleni yaparım.”'],
      ['yusuf', 'Hocam, americanosuna şeker koyayım mı? Bir kaşık. İki kaşık. Siz söyleyin.']],
      ipucu: 'Karşı tarafın avukatı seni tanımıyor. Bu, bir kere işe yarar.',
      choices: [
        { t: 'Arkanı dön, kulak ver. Sonuna kadar dinle.', to: 'g1k2', set: 'kerem_dinle' },
        { t: 'Kalk, masasına git. “Yarın görüşüyoruz galiba. Ben {ad}.”', to: 'g1k2', set: 'kerem_tanis' },
        { t: 'Yusuf’a fısılda: “İki kaşık tuz.”', to: 'g1k2', set: 'kerem_tuz' }] },

    g1k2: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Kerem Sayın bir süre daha dinliyor. “Prim konusu masaya gelirse ikinci toplantıyı erteleriz,” diyor. “Ama bunu kimse bilmesin.” Kapatıyor, americanosunu bitirmeden çıkıyor.', 'kerem_dinle'],
      [N, 'Kerem Sayın kalkıp elini sıkıyor, kibarca. “Yarın masada her şeyi konuşuruz,” diyor. Çıkarken telefonuna bir şey yazıyor, iki kez dönüp kafeye bakıyor.', 'kerem_tanis'],
      [N, 'Kerem Sayın americanosundan bir yudum alıyor ve yüzünü buruşturuyor. Bardağı masada bırakıp çıkıyor. Yusuf tezgâhın arkasında iki büklüm.', 'kerem_tuz'],
      ['yusuf', 'Hocam ben bunu yapmadım. Siz de görmediniz.', 'kerem_tuz'],
      [N, 'Yusuf masayı silmeye gidiyor, sonra bezi bırakıp bir şeye eğiliyor.'],
      [N, 'Kerem Sayın’ın masasında bir peçete kalmış, üstünde tükenmezle yazılmış iki rakam: “3 → 4.”'],
      [N, 'Yusuf peçeteyi kasanın çekmecesine koyuyor. “Delil,” diyor, ciddi ciddi.']],
      next: 'g1c' },

    g1d: { set: 'kafe', on: ['yusuf'], soru: 'Yusuf’un dosyasına yardım ediyor musun?', lines: [
      [N, 'Eda gittikten sonra Yusuf tezgâhın altından bir naylon dosya çıkarıyor. İçinde bir banka başvuru formu, yarısı doldurulmuş.'],
      [N, '“Küçük işletme kredisi,” diyor. “Dayımın istediği kaporanın yarısı. İş planı istiyorlar, nakit akışı istiyorlar. Ben bunları duydum ama hiç yazmadım.”', '!k5_ortak_hayir'],
      [N, '“Küçük işletme kredisi,” diyor. “Ortak bulamadım ya, bari bankayla deneyeyim. İş planı istiyorlar. Ben bunu hiç yazmadım.”', 'k5_ortak_hayir'],
      [N, 'Yarın saat ikide masadasın. Bu gece çantanı hazırlaman, belgelerine bir kez daha bakman lazım.'],
      ['yusuf', 'Biliyorum, yarın büyük gün. Başka zaman da olur. Sadece... banka cuma kapatıyor başvuruları.']],
      ipucu: 'Bir gece. Ya Yusuf’un dosyası ya seninki.',
      choices: [
        { t: 'Laptopu aç. “İki saat. Sonra eve giderim.”', to: 'g7ara', set: 'yusuf_kredi', guven: { yusuf: +1 } },
        { t: '“Perşembe sabah ilk iş bunu yaparız Yusuf. Söz.”', to: 'g7ara', set: 'yusuf_kredi_sonra' }] },

    g2b: { set: 'resmi_daire', soru: 'Annene ne diyorsun?', lines: [
      [N, 'Adliyenin önünde telefonun çalıyor. Annen; arkada babanın öksürüğü.'],
      ['anne', 'Kuzum, baban bir şey söylememi istedi. Kendisi söylemez ya, biliyorsun.'],
      ['anne', '“Masada çayını içme,” diyor. “İçersen rahatlarsın, rahatlayan verir.” Bir de soruyor: ne istiyormuş bu çocuk?'],
      [N, 'Telefonun öbür ucunda televizyonun sesi kısılıyor. Baban dinliyor.']],
      ipucu: 'Babanın sorusu annenin ağzından geliyor. Cevabını ikisi birden duyacak.',
      choices: [
        { t: '“Haksız çıkarıldığım yazılsın istiyorum. Babama söyle.”', to: 'g2s', set: 'baba_konus', guven: { anne: +1 } },
        { t: '“Bilmiyorum anne. Masada anlarım.”', to: 'g2s', set: 'baba_bilmem7' },
        { t: '“Sonra anlatırım anne, giriyorum.”', to: 'g2s', set: 'baba_kisa' }] },

    g7d: { set: 'ev', mood: 'gece', on: ['deniz'], soru: 'Deniz’e ne diyorsun?', lines: [
      [N, 'Çanta kapının önünde. Deniz yatağın kenarında oturmuş, telefonundan Çağlayan’a giden otobüslere bakıyor.'],
      ['deniz', 'Yarın ben de geleyim mi? Patrondan izin alırım. İçeri girmem, koridorda beklerim.'],
      ['deniz', 'Ya da gelmeyeyim. Gelirsem sen beni düşünürsün, masayı değil. Sen söyle.'],
      [N, 'Deniz’in sesinde bir şey var, bir şey söyleyecek ama söylemiyor.']],
      ipucu: 'Koridorda biri seni bekliyorsa masadan kalkmak kolaylaşır. Ama Deniz’in de bir işi var.',
      choices: [
        { t: '“Gel. Koridorda olman yeter.”', to: 'g2b', set: 'deniz_caglayan', guven: { deniz: +1 } },
        { t: '“Sen işine git. Akşam her şeyi anlatırım.”', to: 'g2b', set: 'deniz_isine' }] },

    g2t: { set: 'resmi_daire', on: ['levent'], soru: 'Telefonunu ne yapıyorsun?', lines: [
      [N, 'Odaya girmeden Levent Bey kapıda herkese küçük bir sepet uzatıyor. “Telefonlar burada durur,” diyor. “Kayıt yok, mesaj yok. Ben kâğıda yazarım.”'],
      [N, 'Kerem Sayın telefonunu sepete bırakıyor, ekranı yukarı. Burcu Hanım da.'],
      [N, 'Seninki elinde. Yüzde on dokuz, ya da dolu; ama içinde vapur var, Hakan Bey’in gece mesajları var.']],
      ipucu: 'Sepete bırakmak güven verir. Cebinde tutmak, masadaki herkesi tedirgin eder.',
      choices: [
        { t: 'Telefonu sepete bırak, ekranı aşağı.', to: 'g2', set: 'tel_sepet' },
        { t: '“Kapalı, söz.” Cebine koy.', to: 'g2', set: 'tel_cep' }] }
  }
};
