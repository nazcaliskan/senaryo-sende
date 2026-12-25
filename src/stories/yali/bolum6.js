import { N } from '../_ortak.js';

// Yalı mı Yâr mı? · 1. Sezon · Bölüm 6: "Tanıdık İmza"
// Biçim: bolum2.js'in başındaki açıklamayla aynı.
// Yapı: yalı (soğuk açılış: 5. bölümün son cümlesinden devam; tespit tutanağını oyuncu da imzalayacak) -> yalı
// (misafirler gider; kapıda kime yürünür) -> AYRIM: 'selim>=3' ise Selim'in yolu, değilse Kenan'ı arama yolu.
//   Selim'in yolu: Tarabya'daki eski gazinonun üst katı (Nevzat'ın kasası; kurutma kâğıdı ve ayna: bilgi kırılması,
//   satır üç hafta önce yazılmış, Selim imzayı babasına karşı attı; kasada Perihan'ın Arslan'dan aldığı ücretin
//   dekontları) -> gazinonun arka bahçesinden inilen küçük iskele.
//   Kenan'ın yolu: yalı (Selim'e ulaşılamaz; komiserin telefonu; dedenin çalışma odasında Kenan'ın kilitli
//   çekmecesi: bilgi kırılması, Kenan üç aydır bankanın parasıyla Perihan'ı izletiyormuş) -> Sarıyer balıkçı
//   barınağı (Yaşar: ışıksız tekne; kayadaki demir halkada Kenan'ın atkısı) -> Yaşar'ın teknesi.
// İki yol da gece yarısı suyun üstünde, yalıdan yükselen dumanla biter (`son: true`).
//
// YENİ KARAKTER (bu bölümün cast'ında): balikci (Balıkçı Yaşar, Sarıyer barınağı; 5. bölümde adı verilmeden
//   görünen balıkçı). nevzat, perihan, komiser, memur 5. bölümden aynen alındı.
// MEKÂN (yapıldı): gazino_bugun — Tarabya'daki gazinonun bugünkü hâli: tabelasının harfleri sökülmüş, üst katta
//   çarşafla örtülü yeşil çuhalı masa, üç sandalye, sırrı dökülmüş büyük ayna, duvara gömülü yeşil kasa, kapalı
//   panjurlar; arka bahçeden denize inen basamaklar — s1, s2, s3, s4 (şimdilik 'gazino_ust'; masadaki kartlar,
//   fişler ve duman bu bölümde görünmemeli).
// MEKÂN (yapıldı): sariyer_barinak — Sarıyer'de gece balıkçı barınağı: tek ışığı yanan tekne, ağ yığınları,
//   ters çevrilmiş balık kasaları, otoparkın altındaki kayalık ve kayaya çakılı paslı demir halka; Kenan'ın arabası
//   çekilmiş, polis şeridinin bir ucu direkte — k4, k5 (şimdilik 'iskele'; 'sariyer_sahil'de araba durduğu için
//   kullanılmadı).
//
// Önceki bölümlerden okunan bayraklar: selim, tapu_perihanda / tapu_sakli / tapu_inkar, kagit_haticede,
// cizgi_tutanakta / ipotek_tutanakta / defter_tutanakta / perihan_konustu / nevzata_soru, selime_bak / selime_sirt,
// selim_el / selimden_kactin, senet_foto / senet_cizdi, vekalet_tam / vekalet_dosya / vekalet_yok, suret_alindi,
// sahil_otopark / sahil_bekir / sahil_sustun, hatice_mart, defter_kenanda, kenan_cekmece, kenan_sozu, borc_sende /
// kenan_yalniz, anahtar.
// Güven koşulları: 'selim>=3' (yol ayrımı), 'selim<3', 'hatice>=3'.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   tutanak_serh / tutanak_red / tutanak_sustun     oyuncu tespit tutanağına ne yaptı
//   perihana_na / nevzata_kapi / selime_kostun      misafirler giderken kimin önüne çıkıldı
//   Selim'in yolu:
//   selim_neden / selime_sert / masa_ortusu         gazinoda Selim'le ilk an
//   kalem_soruldu / bedel_soruldu / sumen_foto      kurutma kâğıdı karşısında (sumen_foto: aynadaki satırın
//                                                   fotoğrafı oyuncunun telefonunda)
//   senet_sende / senet_selimde / senet_kasada      senedin aslı bu gece kimde
//   dugun_soruldu / selim_yakin / selime_kenan      iskelede Selim'e son soru
//   Kenan'ın yolu:
//   sifre_dogum / cekmece_kirildi / hatice_sifre    Kenan'ın çekmecesi nasıl açıldı
//   perihan_arandi / foto_polise / foto_sakli       Kenan'ın fotoğraflarıyla ne yapıldı
//   tekneyle_arama / kayalik_arama / komisere_tekne Sarıyer'de ışıksız teknenin izi
//   haticeye_umut / atki_sende / atki_polise        kayadaki atkı
// Güven: selim, kenan, hatice, muzeyyen oynar; Müzeyyen bu bölümde de uyuyor.

export const cast = {
  nevzat: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0xb9b6b0, ek: ['kravat'] },
  perihan: { ad: 'Av. Perihan Sayar', renk: 0x2e3440, sac: 0x6e6862, ek: ['ceket', 'pantolon'] },
  komiser: { ad: 'Komiser Tuncay', renk: 0x2a3340, sac: 0x2a1c14, ek: ['ceket', 'biyik'] },
  memur: { ad: 'Nurten Hanım', renk: 0x5a5048, sac: 0x3a2a20, ek: ['topuz'] },
  balikci: { ad: 'Balıkçı Yaşar', renk: 0x3d4a3a, sac: 0x8a857e, ek: ['sapka', 'biyik', 'pantolon'] }
};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış y6soguk (Tarabya’da üç sandalyeli masa, Boğaz’da ışıksız bir tekne);
//   görev y6_imza, yan y6_yan. Oyunların üçü de iki yolun ayrıldığı yerden önce (her yolda oynanır).
//   f1 bölündü (ilk kısım f1’de) -> y6sira (sıra, koşullardan usul): memur Nurten tutanağın usulünü karışık anlatıyor, Perihan ve Nevzat
//     karışıyor -> y6sira_iyi / _kotu -> f1k (karar, süreli 10 sn, varsayılan tutanak_sustun); y6_usul_dogru / _karisik f2’de memur.
//   f3 -> y6hatice (sohbet): saat sekizde Hatice hastaneden (“bu gece yalıda kim kalacak?”, sabah için Hanımın eşyaları) -> y6hatice_iyi /
//     _kotu -> y6ara; y6_hatice_kal / _kenan / _bilmem son’da.
//   y6ara (ara, yalı plakası): Hatice’nin istediği yün şal, gözlük, gümüş yüksük -> y6ara_iyi / _kotu (yol ayrımı burada) ->
//     s1 / k1; y6_esya_tam / y6_esya_eksik son’da. Bayraklar bölüm içinde kalır; 7. bölümün yangın ipuçlarına dokunulmaz.
export const bolum6 = {
  start: 'y6soguk',
  onceki: [
    ['Tespit tutanağının altında Selim’in imzası: “Senette ekleme yoktur.”'],
    ['Tapunun aslını Perihan’ın çantasına koydun.', 'tapu_perihanda'],
    ['Tapu müdürlüğünde akit tablosunun fotoğrafını çektin.', 'suret_alindi'],
    ['Rıfat’ın ödeme defterini memurun önüne koydun.', 'defter_tutanakta'],
    ['Kenan hâlâ kayıp. Tahliyeye yedi gün.']],
  gorevler: [
    { id: 'y6_imza', ad: 'Tanıdık imza', alt: 'Bir tutanak, bir imza, bir gece. Selim’in neden imzaladığını ya da Kenan’ın nereye gittiğini bul.',
      adimlar: [{ id: 'usul', ad: 'Tutanağın usulünü sırala' }, { id: 'tutanak', ad: 'Tutanağa bir şey yap' }, { id: 'kapi', ad: 'Bir arabanın önüne çık' },
        { id: 'esya', ad: 'Hanımın eşyalarını topla' }, { id: 'gece1', ad: 'Gecenin ilk sorusunu sor' }, { id: 'gece2', ad: 'Gecenin kâğıdına karar ver' },
        { id: 'gece3', ad: 'Gecenin son kararını ver' }], gerek: 4,
      odul: { not: 'Gece yarısından önce memur Nurten tutanağın bir sayfasına kurşun kalemle küçük bir not düştü: “Kalfa Hatice Hanım da bu evde oturuyor.”' } },
    { id: 'y6_yan', ad: 'Bu gece kim kalacak', yan: true, alt: 'Hatice hastanede, Kenan kayıp. Yalıda bu gece kim var?',
      adimlar: [{ id: 'hatice', ad: 'Hatice’ye cevap yaz' }, { id: 'son', ad: 'Gece yarısından önce bir şey yap' }], gerek: 2,
      odul: { not: 'Hatice sabaha karşı tek bir mesaj attı: “Uyumadım. Siz de uyumayın. Bu ev uyurken bir şey olur.”' } }],
  nodes: {
    y6soguk: { set: 'gazino_bugun', mood: 'gece', soguk: true, lines: [
      [N, 'Gece. Eski bir gazinonun üst katı. Çarşafla örtülü bir masa, üç sandalye.'],
      [N, 'Duvarda yeşil bir kasa. Sırrı dökük bir aynada ters yazılmış bir satır.'],
      [N, 'Bundan önce bir salon var. Bir tutanak, bir imza, kurumamış mürekkep.']],
      next: 'f1' },

    // ---------- Yalı: soğuk açılış ----------
    f1: { set: 'yali', bolum: 'Bölüm 6 · Tanıdık İmza', mood: 'gece', on: ['memur', 'nevzat', 'selim', 'perihan'], lines: [
      [N, 'Kâğıdın en altında, babasının lehine verilmiş beyanın hemen altında, Selim’in imzası var.'],
      [N, 'Mürekkep daha kurumamış, lambanın altında parlıyor. Parmağını yaklaştırıyorsun, dokunmuyorsun.'],
      [N, 'Beyanı bir daha okuyorsun: “Senet üzerinde sonradan yapılmış bir ekleme ya da değişiklik yoktur. Senet asıldır.” Yani Selim, babasının sahte satırına “sahte değil” dedi. Bu kadar.'],
      [N, 'Salonda kimse konuşmuyor. Nevzat’ın bardağının dibinde iki parmak çay, Perihan’ın kalemi kapalı, memurun karbon kâğıdı masadan sarkıyor.'],
      [N, 'Avizenin bir ampulü titriyor. Babaannen haftalardır değiştirtmek istiyordu, Kenan “yarın” diyordu. Yarın hiç gelmedi.'],
      [N, 'Masanın başında babaannenin sandalyesi boş. Nevzat kalkalı beş dakika oldu, minder hâlâ onun ağırlığını taşıyor. Kimse düzeltmiyor.'],
      [N, 'Kenan’ın sandalyesine bütün akşam kimse oturmadı, memur bile başka sandalye çekti.'],
      [N, 'Tutanakta adlar yazılı: memur, Arslan Otelleri yetkilisi, avukat, sen. Kenan’ın adının yanında tek kelime: “bulunmadı.”'],
      [N, 'İmza dik, harfler birbirine yaslanmış. Doğum günü kartlarının altına attığı imza değil bu. Kimin eli?', 'selim>=3'],
      [N, 'İmza bir düz çizgi, bir kıvrım; bir çırpıda atılmış. Selim kâğıda bir daha bakmadı.', 'selim<3'],
      [N, 'İkinci sayfada memurun yuvarlak harfleri var: “İmza altındaki satırın altında çapraz bir çizgi görüldü.” Nevzat’ın “çizik olur”u yazılmamış.', 'cizgi_tutanakta'],
      [N, 'Senin cümlen de tutanakta: “Taşınmazın ipoteği, ölmüş bir malikin vekâletiyle kurulmuştur.” Perihan o sayfayı çevirirken hızlanıyor.', 'ipotek_tutanakta'],
      [N, 'Rıfat’ın siyah muşamba defteri memurun dosyasının üstünde ve memur onu sana geri uzatıyor. Kapağı tutanağa geçti, kendisi yine senin elinde.', 'defter_tutanakta'],
      [N, 'Tutanakta senin adına tek bir kelime var, “İtiraz edildi,” ve o da Perihan’ın kelimesi; senin ağzından çıkmadı.', 'perihan_konustu'],
      [N, 'Nevzat’a satırı kimin yazdığını sormuştun. Soru tutanakta yok; gülümsemesi de yok.', 'nevzata_soru'],
      [N, 'İmzalamadan önce sana bir nefes kadar bakmıştı, şimdi bakmıyor. Kalemin kapağını bir kere, iki kere kapatıyor; kapak oturmuyor mu?', 'selime_bak'],
      [N, 'Pencereden dönüyorsun; camdaki küçük salon kayboluyor, gerçeği büyüyor. Selim kalemi çoktan cebine koymuş.', 'selime_sirt'],
      [N, 'Memur tutanağın üç nüshasını ayırıp karbonları tek tek çekiyor. Ters harflerle dolu mavi kâğıtlar masada birikiyor.'],
      [N, 'Ters harfler. Bir kâğıda yazılan her şey altındakine de geçer. Ama kimse altındakine bakmaz.'],
      [N, 'Memur Nurten kalemi uzatmadan önce tutanağı kendine çekiyor. Bu kadın bir kâğıdı usulsüz imzalatmaz.']],
      next: 'y6sira' },

    // Mini oyun (sıra, koşullardan usul): memur tutanağın usulünü karışık anlatıyor.
    y6sira: { set: 'yali', mood: 'gece', on: ['memur', 'perihan', 'nevzat'], lines: [
      ['memur', 'Usul şöyle {Kh}. Karbonu ben ayırırım, ama imzalar bitmeden ayırmam. Bir nüsha size kalır, en son.'],
      ['perihan', 'İtiraz imzadan önce yazılır. İmzadan sonra yazılan itiraz olmaz, not olur. Notu kimse okumaz.'],
      ['memur', 'Avukat Hanım doğru söylüyor. Bir de önce ben okurum. Okunmamış kâğıda imza atılmaz. Ben attırmam.'],
      ['nevzat', 'Bir nüshayı da bana verin Nurten Hanım. Hatıra.'],
      ['memur', 'Size değil, taşınmazda bulunana. Siz misafirsiniz. Misafire hatıra çay verilir.'],
      [N, 'Nevzat gülümsüyor; bastonunun gümüş başını bir kere parmağıyla siliyor. Perihan gözünü tavana kaldırıyor.']],
      ipucu: 'Önce okuma, sonra itiraz, sonra imza. Karbon imzalardan sonra ayrılır. Size kalan nüsha en sona.',
      oyun: { tur: 'sira', soru: 'Memurun usulünü sırala.', hata: 3,
        kartlar: ['Memur beyanı yüksek sesle okur', 'İtirazını beyanın altına kendi cümlenle yazarsın', 'İmzanı atarsın', 'Memur karbonları ayırır', 'Bir nüsha sana kalır'],
        sonucMetni: { dogru: 'Memur başını sallıyor. “Usulü bilen müvekkil az görülür” diyor. Perihan bir şey demiyor.', yanlis: 'Memur kalemi geri çekiyor. “Önce ben okurum” diyor, ikinci kez, sabırla.' } },
      choices: [
        { t: 'Usulü sıraladın.', to: 'y6sira_iyi', sonuc: 'dogru', set: 'y6_usul_dogru', adim: 'y6_imza.usul' },
        { t: 'Usul karıştı.', to: 'y6sira_kotu', set: 'y6_usul_karisik' }] },

    y6sira_iyi: { set: 'yali', mood: 'gece', on: ['memur', 'perihan'], lines: [
      ['memur', 'Kırk yıldır tespit yazarım. Usulü bana anlatan ilk taşınmaz sakini siz oldunuz.'],
      [N, 'Perihan çantasını öbür omzuna alıyor. Senin bunu bilmeni beklemiyormuş.']],
      next: 'f1k' },

    y6sira_kotu: { set: 'yali', mood: 'gece', on: ['memur', 'perihan'], lines: [
      [N, 'Memur tutanağı bir daha kendine çevirip beyanı baştan okuyor. Okurken her virgülde duruyor.'],
      ['perihan', 'Önce dinleyin. Sonra yazın. Sonra imzalayın. Bu kadar.']],
      next: 'f1k' },

    f1k: { set: 'yali', mood: 'gece', on: ['memur', 'nevzat', 'selim', 'perihan'], sure: 10, lines: [
      ['memur', 'Şimdi siz. Taşınmazda bulunan kişi olarak. Okudunuz. İmzalayın. İtirazınız varsa altına yazın. Kendi cümlenizle. Ben düzeltmem.'],
      [N, 'Ucu dişlenmiş plastik bir tükenmez uzatıyor.'],
      [N, 'Nevzat kapının eşiğinde portreye bakmayı bırakmış, sana bakıyor. Bastonun gümüş başındaki eli öbür elinin üstünde.'],
      [N, 'Perihan çantası omzunda, ayakta. Gözü tutanakta değil, kalemi tutan elinde.'],
      [N, 'Selim deri dosya koltuğunun altında, kapıya bir adım atmış. İkincisini atmıyor.'],
      [N, 'Karbonun mavisi parmağına bulaşıyor. Saat yediyi yirmi geçiyor. Tahliyeye yedi gün. Neyin altına imza atıyorsun?']],
      ipucu: 'Bu kâğıda ne yazarsan yaz, bu gece onu okuyacak biri var. Sana nasıl bakacağı, ne yazıp ne yazmadığına bağlı.',
      choices: [
        { t: 'İmzala. Altına yaz: “Senedin son satırı sonradan yazılmıştır. Beyanı veren bunu biliyor.”', to: 'f2', set: 'tutanak_serh', adim: 'y6_imza.tutanak', toast: 'Memur satırını yüksek sesle okudu. Selim kapıda durdu.' },
        { t: 'İmzalama. Kalemi memura geri ver: “Bu kâğıdın altında benim adım olmayacak.”', to: 'f2', set: 'tutanak_red', adim: 'y6_imza.tutanak', toast: 'Memur “imzadan imtina etti” yazdı. Nevzat bastonunu yere bir kere vurdu.' },
        { t: 'İmzala. Hiçbir şey yazma. Kalemi bırakırken Selim’e bak.', to: 'f2', set: 'tutanak_sustun', adim: 'y6_imza.tutanak', varsayilan: true, toast: 'Selim gözünü kaçırmadı. Bu sefer.' }] },

    f2: { set: 'yali', mood: 'gece', on: ['memur', 'nevzat', 'perihan', 'selim'], lines: [
      ['memur', 'Usule göre oldu. İtiraz önce, imza sonra, nüsha sizde. Bu tutanak mahkemede okunur.', 'y6_usul_dogru'],
      [N, 'Memur nüshaları bir daha sayıyor. Senin sırana bir şey eksikti; o tamamlıyor, bir şey demeden.', 'y6_usul_karisik'],
      [N, 'Memur satırını sesli okurken bir kelimede duruyor, “biliyor”, sonra aynen yazıyor.', 'tutanak_serh'],
      ['nevzat', 'Bilmek. Güzel kelime. Mahkemede en zor ispat edilen şey.', 'tutanak_serh'],
      [N, 'Selim kapıda, sırtı sana dönük; omzu bir kere kalkıp iniyor. Gülüyor mu?', 'tutanak_serh'],
      [N, 'Memur kalemi geri alıp “Taşınmazda bulunan kişi imzadan imtina etmiştir” yazıyor. Bu cümleyi çok yazmış; eli hiç durmuyor.', 'tutanak_red'],
      ['nevzat', 'Dedeniz de önce imzalamazdı. Sonra imzalardı. Sıra meselesi.', 'tutanak_red'],
      [N, 'İmzanı atıp Selim’e bakıyorsun, o da sana. Bu sefer ne o gözünü indiriyor ne sen, ta ki Perihan aranızdan geçene kadar.', 'tutanak_sustun'],
      ['memur', 'Bitti. Nüshanızı bırakıyorum. Kimse bu gece bir şey taşımasın. Kimse kilit değiştirmesin. Yedi gün. Bunu ben söylemiyorum. Dosya söylüyor.'],
      [N, 'Dosyasını çantasına koyarken fermuar takılıyor; iki kere çekiyor, üçüncüde kapanıyor ve kendi kendine “her ev böyle” gibi bir şey mırıldanıyor.'],
      ['memur', 'Yirmi iki yıldır bu işi yapıyorum {Kh}. En zor tespitler boş evlerde olur. İnsan yokken eşya konuşur. Sizin eviniz çok konuşuyor.'],
      [N, 'Memur ayakkabılarını giyip kapıda dönüyor ve salona, piyanoya, portreye, merdivenin başındaki kapalı kapıya bir daha bakıyor.'],
      ['memur', 'Hanımefendinin odasında bir sandık dolusu defter vardı. Defter menkul sayılmaz. Yazmadım. Siz bilin.'],
      [N, 'Kapıyı kendi çekip çıkıyor. Bahçe kapısında durup çantasını öbür omzuna alıyor ve beyaz araba yokuşu ağır ağır iniyor.'],
      [N, 'Nevzat holde, portrenin önünde bastonuna iki eliyle yaslanmış, dedenin kadrajın dışına bakan gözlerinin gittiği yere, duvara bakıyor.'],
      ['nevzat', 'Bu resmi Cevdet yaptırdığında ben de buradaydım. Ressam iki hafta geldi gitti. Cevdet bir gün bile düz bakmadı. “Ben kimseye düz bakmam” dedi. Haklıydı.'],
      ['nevzat', 'Kırk iki yıl bu resim bu duvarda durdu. Duvar kimin, resim kimin. Ne garip.'],
      [N, 'Bastonunun ucuyla halının kimsenin fark etmediği katlanmış köşesini düzeltiyor; bir ev sahibi gibi, ya da ev sahibi olmak isteyen biri gibi.'],
      ['nevzat', 'Büyükanneniz uyandığında ona selamımı söyleyin. Eski bir dostunun selamı deyin. Anlar.'],
      [N, 'Eski bir dost. Babaannen bu adamın adı geçince odadan çıkardı; hangi dostluk böyle biter?'],
      [N, 'Nevzat ikinci gidiyor. Eşikte durup bastonunun ucuyla kapının pervazına eski bir arkadaşın omzuna dokunur gibi dokunuyor.'],
      ['nevzat', 'Bu kapıdan ilk kez simit sepetiyle girmiştim. Arka kapıdan. Mutfakta biri bana bir bardak çay vermişti. Şekerli. O günden beri şekersiz içerim.'],
      [N, 'Basamakları tek tek iniyor ve şoför arka kapıyı açıyor. Ama araba gitmiyor; yokuşun dibinde, motoru çalışır hâlde bekliyor. Kimi?'],
      [N, 'Perihan holde, aynanın önünde, saçını düzeltmeden aynadaki senin yüzüne bakıyor. Gözleri karşılaşınca bakışını akrebi sekize yakın erkek saatine indiriyor.'],
      ['perihan', 'Yarın sabah büroya gelin. Bugün gördüklerimizi konuşalım. İkimiz. Kimseyi getirmeyin.'],
      [N, 'Perihan çantasından tapuyu çıkarıp piyanonun kapağına, Kenan’ın parmak izinin yanına bırakıyor.', 'tapu_perihanda'],
      ['perihan', 'Aslı kendi evinde dursun. Bu gece benim çantam çok yere gidecek.', 'tapu_perihanda'],
      [N, 'Perihan ceketinin şişkinliğine bakıyor ve sen tapuyu iç cebinden çıkarıp konsolun kilidi olmayan çekmecesine koyuyorsun. Perihan bunu görüyor.', 'tapu_sakli'],
      [N, 'Perihan’a “hangi tapu” demiştin ve bütün akşam bir kere bile sormadı. Sormayan biri ne bilir?', 'tapu_inkar'],
      [N, 'Telefonuna Hatice’den bir mesaj düşüyor: “Tapu odamda, yastığın altında. Kimseye verme. Ben bu gece gelemem.”', 'kagit_haticede'],
      [N, 'Kapıda Perihan çantasından uzun, eski bir anahtar çıkarıyor; bu kapının anahtarı. Önce kilide, sonra anahtara bakıyor.'],
      ['perihan', 'Müzeyyen Hanım on beş yıl önce verdi. Sigortacı gelirse diye. Hiç kullanmadım. Kilitleyeyim mi?'],
      [N, 'Cevap vermiyorsun. Anahtarı çantasına geri koyarken telefonu çalıyor ve bu sefer açıp yalnızca “Evet” diyor; sonra arabasına yürüyor.'],
      [N, 'Selim en son çıkıyor. Holde portrenin önünden geçerken adımı kısalıyor ama durmuyor.'],
      [N, 'Kapının eşiğinde çözük olmayan ayakkabı bağını bağlamak için eğiliyor, sonra öbürünü de bağlıyor.'],
      [N, 'Doğrulup sana dönmeden konuşuyor; sesi hole, merdivene, portreye gidiyor.'],
      ['selim', 'Çayın için teşekkürler. Babam doğru söyledi. Yakındı.'],
      [N, 'Arabasının kapısını açıp deri dosyayı yolcu koltuğuna koyuyor ve emniyet kemerini, bir insanı bağlar gibi, dosyanın üstünden geçirip takıyor.'],
      [N, 'Öğlen adliyede elini tutmuştun ve şimdi arabanın camından el kaldırmıyor. Kaldıracak mı?', 'selim_el'],
      [N, 'Yokuşun başında, bahçe kapısının dibinde camları koyu, motoru çalışan siyah araba yeniden belirmiş.', 'borc_sende'],
      [N, 'Siyah araba yokuşun başında, ağaçların gölgesinde. Bekir “nerede olacağınızı ben bilirim” demişti; bu gece nerede olacaksın?', 'kenan_yalniz'],
      [N, 'Mutfakta Hatice’nin çaydanlığı hâlâ ocağın üstünde. Altını kapattın mı?'],
      [N, 'Üç araba, üç far: biri yokuşun dibinde bekliyor, ikisi çalışıyor. Hangisinin önüne çıkıyorsun?']],
      ipucu: 'Bu gece üç kişiden birinin yüzüne yakından bakabilirsin. Kime bakarsan, gecenin geri kalanında kimin peşinden gideceğin de değişebilir.',
      choices: [
        { t: 'Perihan’ın camına vur: “Telefonunuzda ‘N.A.’ yazıyordu. Kim o?”', to: 'f3', set: 'perihana_na', adim: 'y6_imza.kapi', toast: 'Perihan camı indirdi. Telefon hâlâ kulağındaydı.' },
        { t: 'Nevzat’ın arabasına yürü: “Babaannemin sandalyesine bir daha oturmayın.”', to: 'f3', set: 'nevzata_kapi', adim: 'y6_imza.kapi', guven: { muzeyyen: +1 }, toast: 'Nevzat camı indirdi. Şoför motoru durdurdu.' },
        { t: 'Selim’in arabasının önüne çık. Yokuşun ortasına.', to: 'f3', set: 'selime_kostun', adim: 'y6_imza.kapi', guven: { selim: +1 }, toast: 'Farlar yüzüne vurdu. Selim frene basacak mı?' }] },

    f3: { set: 'yali', mood: 'gece', on: ['perihan?perihana_na', 'nevzat?nevzata_kapi'], lines: [
      ['perihan', 'N.A. Nevzat Arslan. Bu şehirde her avukatın telefonunda bir kere kayıtlıdır. Benimkinde de. Başka?', 'perihana_na'],
      [N, 'Telefonunu ekranı yukarıda yolcu koltuğuna atıyor. Telefon bir daha çalıyor, açmıyor ve ekranda yine iki harf var.', 'perihana_na'],
      ['perihan', 'Kenan Bey’i bulun. Bu dosyayı bir tek o kapatabilir. Bunu Nevzat Bey de biliyor.', 'perihana_na'],
      [N, 'Cam kalkıyor ve araba yokuşu iniyor. Nevzat’ın arabasının yanından geçerken durmuyor, yalnızca yavaşlıyor.', 'perihana_na'],
      ['nevzat', 'Haklısınız. O sandalye benim değil. Henüz kimsenin değil.', 'nevzata_kapi'],
      ['nevzat', 'Büyükanneniz uyanınca ona söyleyin: Nevzat sandalyeden kalktı. Kendi isteğiyle. İlk kez.', 'nevzata_kapi'],
      [N, 'Şoföre bir şey söylüyor ve araba kalkıyor. Arka camda Nevzat’ın başı dönmüyor, yalnızca bastonun gümüş başı bir an parlıyor.', 'nevzata_kapi'],
      [N, 'Yokuşun ortasına çıkıyorsun. Farlar gözlerini alıyor, lastikler çakılda kayıyor ve motorun sesi değişiyor.', 'selime_kostun'],
      [N, 'Kapıyı arkandan çekip kilitliyorsun. Boynundaki pirinç anahtar ceketinin altında, göğsünde; yalının kapısını açmaz. Neyi açar?', 'anahtar'],
      [N, 'Salona dönüp on iki sandalyeye bakıyorsun; babaanneninki yerinden oynamış. Onu masaya, tam ortaya itiyorsun ama Kenan’ınkine dokunmuyorsun.'],
      [N, 'Nevzat’ın çay bardağını mutfağa götürürken tabağın kenarında bir limon kabuğu görüyorsun. Kimse limon istememişti; kendisi mi koydu, ne zaman?'],
      [N, 'Bardağı yıkayıp kuruluyor ve Hatice’nin dizdiği gibi, toz girmesin diye ters olarak rafa koyuyorsun.'],
      [N, 'Ocağın düğmelerinden biri hafif yamuk; düzeltiyorsun. Kapalıydı zaten, değil mi?'],
      [N, 'Mutfağın arka kapısı, Nevzat’ın bir zamanlar simit sepetiyle girdiği kapı, sürgülü. Bahçeye bakan camında senin yüzün var.'],
      [N, 'Bahçenin dibinde kulübe, çivide Rıfat’ın kasketi. Kâğıtta bu evin sahibi kırk iki yıldır o. Bu gece kulübede ışık yok.'],
      [N, 'Tutanağın nüshası masada: mavi karbon harfler, senin satırın, Selim’in imzası, memurun “bulunmadı”sı. Kâğıdı katlıyorsun; cebine mi, çekmeceye mi?'],
      [N, 'Hatice’den bir mesaj geliyor: “Doktor yarın uyandırmayı deneyecek. Belki. Gelirsen sabah gel. Gece burada beni bırakmazlar.”', 'hatice>=3'],
      [N, 'Hatice’den mesaj yok. Hastanenin bankosu “Hanımefendi uyuyor. Kalfası yanında” diyor. Kalfası; kimse Hatice’nin adını söylemiyor.', 'hatice<3'],
      [N, 'Saat sekize geliyor. Yalı karanlık, bütün kapılar kapalı. Telefonun cebinde titriyor mu, sana mı öyle geliyor?']],
      next: 'y6hatice' },

    // Mini oyun (sohbet): saat sekiz, Hatice hastaneden yazıyor.
    y6hatice: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, 'Titriyormuş. Hatice.']],
      ipucu: 'Hatice bu gece yalıya gelemiyor. Sana bir şey soruyor, bir de bir şey istiyor.',
      oyun: { tur: 'sohbet', kim: 'hatice', soru: 'Hatice yazıyor.', akis: [
        ['hatice', 'tutanak bitti mi'],
        ['hatice', 'kimse bir şey kırmadı değil mi. nevzat bey bardağını nereye koydu'],
        { secenek: [
          { t: 'Bitti. Bardağı yıkadım, ters koydum.', y: 1, cevap: [['hatice', 'ters. aferin. toz girmez']] },
          { t: 'Bitti. Sorma.', y: 0, cevap: [['hatice', 'sormam. ama bilirim']] },
          { t: 'Bardağı dert etme Hatice.', y: -1, cevap: [['hatice', 'ben bardağı dert ederim. başka şey dert edemiyorum']] }] },
        ['hatice', 'bu gece yalıda kim kalacak. ben gelemem. hanımım yalnız'],
        { secenek: [
          { t: 'Ben kalırım.', y: 1, sonuc: 'kal', cevap: [['hatice', 'sen kal. ışığı yak. karanlık ev hırsız çağırır']] },
          { t: 'Kenan’ı bulmaya gidiyorum.', y: 0, sonuc: 'kenan', cevap: [['hatice', 'git. bul. kapıyı iki kere kilitle']] },
          { t: 'Bilmiyorum Hatice.', y: -1, sonuc: 'bilmem', cevap: [['hatice', 'bilmiyorsan kal']] }] },
        ['hatice', 'sabah gelirken hanımımın şalını getir. yün olanı. gözlüğünü de. bir de gümüş yüksüğü. sorar']],
        sonucMetni: { kal: 'Hatice bir ev resmi yolluyor. Bir lamba, bir pencere.', kenan: 'Hatice bir anahtar resmi yolluyor. İki tane.', bilmem: 'Hatice “kal” yazıyor. Sonra hiçbir şey.' } },
      choices: [
        { t: 'Hatice’ye “ben kalırım” dedin.', to: 'y6hatice_iyi', sonuc: 'kal', set: 'y6_hatice_kal', adim: 'y6_yan.hatice' },
        { t: 'Hatice’ye Kenan’ı aramaya gideceğini yazdın.', to: 'y6hatice_iyi', sonuc: 'kenan', set: 'y6_hatice_kenan', adim: 'y6_yan.hatice' },
        { t: 'Hatice’ye cevap veremedin.', to: 'y6hatice_kotu', set: 'y6_hatice_bilmem' }] },

    y6hatice_iyi: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Şal, gözlük, yüksük. Hatice bir listeyle her şeyi taşır; bu gece listesini sana verdi.']],
      next: 'y6ara' },

    y6hatice_kotu: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, '“Bilmiyorsan kal.” Telefonu cebine koyuyorsun. Şal, gözlük, yüksük. Bari onları bul.']],
      next: 'y6ara' },

    // Mini oyun (ara): Hatice’nin istediği üç şey, salonda.
    y6ara: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, 'Salonun ışığını yakıyorsun; avizenin titrek ampulü yine titriyor. Babaannen bir şeyi nereye bırakırsa orada bırakır.']],
      ipucu: 'Babaannen şalını sandalyesinin arkasına atar, gözlüğünü mumun yanına koyar, yüksüğü pencerede güneşe bırakır.',
      oyun: { tur: 'ara', soru: 'Hatice’nin istediği şal, gözlük ve yüksüğü bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sandalye', ad: 'Babaannenin sandalyesi', t: 'Arkalığına atılmış yün bir şal, gri, kenarı el örgüsü. Lavanta kokuyor.' },
          { yer: 'mum', ad: 'Şamdan', t: 'Şamdanın yanında katlanmış bir gözlük. Camında bir parmak izi; babaannenin başparmağı.' },
          { yer: 'sag_pencere', ad: 'Sağdaki pencere', t: 'Pervazda gümüş bir yüksük, ağzı yukarı. İçinde kurumuş bir gül yaprağı.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının saçakları yine düz. Bu salonda her şey bir kadının yokluğunda bile düzgün.' },
          { yer: 'parke', ad: 'Parke', bos: true, t: 'Parkede misafirlerin ayakkabı izleri. Memurunki yok; o çıkarmıştı.' }],
        sonucMetni: { tamam: 'Şal kolunda, gözlük cebinde, yüksük avucunda. Hatice’nin listesi tamam.', eksik: 'Elinde yalnızca şal. Gerisi bu salonda bir yerde, sabaha kalsın.' } },
      choices: [
        { t: 'Hatice’nin istediklerini topladın.', to: 'y6ara_iyi', sonuc: 'tamam', set: 'y6_esya_tam', adim: 'y6_imza.esya' },
        { t: 'Yalnızca şalı buldun.', to: 'y6ara_kotu', set: 'y6_esya_eksik' }] },

    y6ara_iyi: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, 'Şalı katlayıp çantana koyuyorsun, gözlüğü ve yüksüğü de yanına. Salonun ışığını söndürüyorsun.']],
      route: [['selim>=3', 's1'], ['', 'k1']] },

    y6ara_kotu: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, 'Şalı çantana koyuyorsun. Avizenin ampulü bir kere daha titreyip sönüyor; ışığı sen söndürmedin.']],
      route: [['selim>=3', 's1'], ['', 'k1']] },

    // ---------- Selim'in yolu: Tarabya, eski gazino ----------
    s1: { set: 'gazino_bugun', bolum: 'Tarabya · Eski gazino · 22.00', mood: 'gece', on: ['selim'], lines: [
      [N, 'Selim frene basıyor ve tampon dizinden bir karış önde duruyor. Cam iniyor: “Bin.” Dosyayı arka koltuğa atıp kemeri senin için çözüyor.', 'selime_kostun'],
      [N, 'Yokuşun dibinde babasının arabasının yanından geçerken Selim başını çevirmiyor, sen çeviriyorsun; arka cam karanlık.', 'selime_kostun'],
      [N, 'Telefonun titriyor. Selim: “Tarabya. Eski gazino. Saat onda. Yalnız gel. Kimseye söyleme. Perihan Hanım’a hiç.”', '!selime_kostun'],
      [N, 'Taksi sahil yolundan gidiyor ve Yeniköy’ün ışıkları geride kalıyor. Koyun ucunda, kayalığın üstünde ışığı olmayan üç katlı bir bina var.', '!selime_kostun'],
      [N, 'Burayı tanıyorsun; hiç gelmedin ama tanıyorsun. Bir gece, dedenin defterinde, kırk iki yıl önce bu merdivenleri başka birinin bacaklarıyla çıktın.'],
      [N, 'Kapının önünde farları kapalı arabasının içinde Selim oturuyor. İnmeden önce iki eliyle direksiyonu tutuyor, bırakıyor, bir daha tutuyor.'],
      [N, 'Sonra inip arabayı kilitlemiyor, anahtarı kontakta bırakıyor. Kenan’ın arabası da öyle bulunmuştu; bunu biliyor mu?'],
      [N, 'Tabelanın harfleri sökülmüş ama güneş çevrelerini soldurup altlarını bıraktığı için ad duvarda gölgesinden hâlâ okunuyor.'],
      [N, 'Selim bir an yanında durup bir şey diyecekken binaya bakıyor, sen de bakıyorsun. Üst katın panjurlarından biri yarım açık ve rüzgârda tıkırdıyor.'],
      [N, 'Selim kapıdaki zinciri açarken anahtarı destenin içinden bakmadan buluyor. Buraya kaç kere geldi?'],
      ['selim', 'Babam burayı seksen beşte aldı. O geceden bir yıl sonra. Hiç açmadı. Kimseye kiralamadı. Her yıl boyattı. Yalnızca dışını.'],
      [N, 'İçerisi soğuk; rutubet ve kırk yıl önce sinmiş sigara kokusu. Selim telefonun ışığını yakıyor; merdiven halısının ortası basıla basıla incelmiş.'],
      [N, 'Alt kat bir salon. Masalar ters çevrilmiş ve sandalyeler üstlerine dizilmiş; garsonlar kırk iki yıl önce bir gece öyle dizip gitmiş ve kimse bir daha indirmemiş gibi.'],
      [N, 'Sahnede tuşları sökülmüş bir piyano iskeleti, duvarda on biri yirmi geçe durmuş bir saat var. Hangi gecenin on biri?'],
      ['selim', 'Babam her yıl bir gece buraya gelir. Tek başına. Şoförü aşağıda bekler. Bir saat kalır. Sonra iner. Hangi gece olduğunu tahmin edersin.'],
      [N, 'Yirmi iki eylül; takvimde kırmızı olmayan bir gün. Bir adam kırk iki yıl boyunca her yıl o gün buraya gelip ne yapar; kazandığı gecenin yıldönümünü mü kutlar?'],
      ['selim', 'Ben on iki yaşındayken bir kere beni de getirdi. Üst kata çıkmama izin vermedi. Merdivenin dibinde, şu basamakta oturdum. Bir saat boyunca yukarıda tek bir ses duymadım.'],
      [N, 'Selim üçüncü basamağı gösteriyor; halının o noktası ötekilerden daha az incelmiş. Bir çocuğun ağırlığı kaç kere taşır?'],
      [N, 'Üst katta panjurları kapalı tek bir oda var ve aralarından Boğaz’ın ışıkları çizgi çizgi giriyor.'],
      [N, 'Odanın ortasında üstüne beyaz bir çarşaf örtülmüş bir masa ve çarşafın altından çıkan üç sandalye arkalığı var. Üç.'],
      [N, 'Duvardaki büyük aynanın sırrı yer yer dökülmüş ve içinde ikiniz telefonun ışığında yarım yarım görünüyorsunuz.'],
      [N, 'Köşede duvara gömülü, pirinç çarklı yeşil bir kasa. Kırk iki yıldır bir kâğıdın uyuduğu yer. Kâğıt şimdi Selim’in koltuğunun altında.'],
      [N, 'Selim dosyadan tutanağın kendi nüshasını çıkarıp senin satırını parmağıyla buluyor, “Beyanı veren bunu biliyor,” ve kâğıdı katlıyor.', 'tutanak_serh'],
      ['selim', 'Haklısın. Biliyorum. Bunu yazan ilk kişi sen oldun. Son kişi olmayacaksın.', 'tutanak_serh'],
      ['selim', 'İmzalamadın. Memur “imtina” yazdı. Babam arabada bu kelimeyi üç kere tekrarladı. İmtina. Ağzında evirip çevirdi.', 'tutanak_red'],
      ['selim', 'İmzaladın ve bir şey yazmadın. Sonra bana baktın. Bütün gün kimse bana öyle bakmadı. Neden?', 'tutanak_sustun'],
      [N, 'Öğlen adliyede elinin tersi seninkine değmişti; şimdi elleri ceplerinde ve çıkarmıyor.', 'selim_el'],
      [N, 'Selim dosyayı kasanın önüne bırakıp ceketini bir sandalyeye asıyor; sonra fark edip alıyor, koluna atıyor. O sandalyeye bir şey asmak istemiyor.'],
      [N, 'Selim çarşafın bir ucunu tutuyor ama çekmiyor, sana bakıp bekliyor.']],
      ipucu: 'Selim anlatacak. Ama nereden başlayacağını sen seçiyorsun; başladığı yer, neyi sona saklayacağını değiştirir.',
      choices: [
        { t: '“Neden imzaladın?” Yalnızca bunu sor.', to: 's2', set: 'selim_neden', adim: 'y6_imza.gece1', guven: { selim: +1 }, toast: 'Selim çarşafı bıraktı. Cevap uzun olacak.' },
        { t: '“Babanın kasasının önünde mi konuşacağız? Hâlâ onun odasındasın.”', to: 's2', set: 'selime_sert', adim: 'y6_imza.gece1', guven: { selim: -1 }, toast: 'Selim kasaya döndü. Sırtını ona verdi.' },
        { t: 'Çarşafın öbür ucunu tut. Birlikte kaldırın.', to: 's2', set: 'masa_ortusu', adim: 'y6_imza.gece1', toast: 'Çarşaf kalkarken masadan ince bir toz bulutu yükseldi.' }] },

    s2: { set: 'gazino_bugun', mood: 'gece', on: ['selim'], lines: [
      ['selim', 'Çünkü imzalamazsam bu kâğıt kasadan çıkmayacaktı. Kırk iki yıl kimse çıkaramadı. Babam onu bir imza karşılığında elime verdi.', 'selim_neden'],
      [N, 'Selim elini kasanın çarkına koyuyor ama çevirmiyor. Aynadan sana bakıyor; yüzüne değil, aynadaki yüzüne.', 'selime_sert'],
      ['selim', 'Onun odasındayım. Hep onun odasındaydım. Bu gece son kez. Bu yüzden buradayız.', 'selime_sert'],
      [N, 'Çarşaf yere kayıyor: yeşil çuha, sigara yanıkları, üç sandalye. Birinin arkalığında, çuhanın hizasında bir koku arıyorsun; yalnızca toz var.', 'masa_ortusu'],
      [N, 'Selim çarşafı kendisi kaldırıyor: yeşil çuha, lekeler, sigara yanıkları.', '!masa_ortusu'],
      [N, 'Masanın ortasında, çuhanın üstünde bu odada yeni olan tek şey duruyor: kenarında her yaprağının köşesinde basılı bir tarih olan deri kaplı bir sumen.'],
      ['selim', 'Üç hafta önce babam beni buraya getirdi. Kasayı açtı. Senedi çıkardı. “Dışarıda bekle” dedi. Kapıyı kapatmadı. Hiç kapatmaz.'],
      ['selim', 'Merdivenin başında durdum. Bir ses okuyordu. Babamın sesi. Yavaş. Kelime kelime. “Borçlu... işbu yalının... ileride...” Biri de yazıyordu.'],
      ['selim', 'Kalem her kelimeden sonra hokkaya batıyordu. Tık. Kelime. Tık. Kelime. Eski usul bir el. Kırk yıl önce öğrenilmiş bir el.'],
      [N, '“Kimin eli?” diyorsun. Selim cevap vermeden sumenin en üst yaprağını koparıyor: ortasında ters dönmüş mavi harfler olan pembe bir kurutma kâğıdı.'],
      [N, 'Selim yaprağı aynaya tutuyor.'],
      [N, 'Telefonun ışığını kâğıdın arkasına tutuyorsun. Pembe kâğıt ışığı içine alıyor, mavi harfler kâğıdın içinden geçiyor ve ayna onları sana çeviriyor.'],
      [N, 'Aynada, dökülmüş sırrın arasından, harfler satır satır düzeliyor: “...ileride kimin adına kayıtlı olursa olsun, ilk satışında önceliğin Nevzat Arslan’a ait...”'],
      [N, 'Yaprağın köşesindeki basılı tarih üç hafta önceki bir salı.'],
      [N, 'Üç hafta önce salı. Sen ne yapıyordun? Babaannen manolyayı budatıyordu, Kenan geç gelmişti. Bu odada ise biri kalemini hokkaya batırıyordu.'],
      [N, 'Bu akşam Nevzat babaannenin sandalyesinde oturup “bu satır kırk iki yıldır burada” demişti. Satırın yaşı üç hafta.'],
      [N, 'Elini masanın kenarına koyuyorsun, kuru çuha parmağının altında sert. Bir gece bu çuhanın üstünde kartlar, fişler, bir kalem, bir senet vardı. Senin ellerin değildi ama hatırlıyorsun.'],
      [N, 'Kalem Vahap’ın elindeydi: güzel bir yazı, dedenin imzası ve üç parmak boşluk. Boşluk o gece de, kırk iki yıl boyunca da boş kaldı; üç hafta önce doldu.'],
      ['selim', 'Babam akşam yalıdan dönerken arabada hiçbir şey söylemedi. Yokuşun dibinde bir kere elimi tuttu. “Aferin” dedi. Bu yaşa geldim. İlk aferindi.'],
      [N, 'Selim bunu kurutma kâğıdına bakarak söylüyor. Elini cebine koyup çıkarıyor; ne yapacağını bilmeyen bir el.'],
      ['selim', 'Hastanede sana “o kâğıdı imzalama” dedim. Babamın kâğıdını. O gece babam koridordan çıkarken bana tek bir şey sordu: “Kimin tarafındasın?” Cevap vermedim. Bu gece verdim.'],
      [N, 'Aynada Selim’in yüzü sırrın döküldüğü bir yere denk geliyor; bir yanağı var, bir yanağı yok. Bir adım kayınca yüzü tamamlanıyor.'],
      [N, 'Adliyede çektiğin fotoğrafta satırın mürekkebi imzanınkinden bir ton koyuydu; taze mürekkep koyu olur.', 'senet_foto'],
      [N, 'O çizgiyi kırk iki yıl önce dedenin eliyle sen çekmiştin, satır üstüne yazılmıştı. Şimdi ne zaman yazıldığını biliyorsun: üç hafta önce.', 'senet_cizdi'],
      ['selim', 'Babam bu yaprağı atmamı söyledi. Sumeni de. Sumeni attım. Attığımı gördü. Yaprağı koparıp cebime koyduğumu görmedi.'],
      ['selim', 'Bu akşam “senet asıldır, ekleme yoktur” diye imzaladım. Bilerek. O yalanın altında benim adım var. Babamınki değil.'],
      ['selim', 'Yarın bu yaprak bir bilirkişinin masasında olacak. O gün tutanakta tek bir imza duracak: benimki. Babam ya “oğlum yaptı” diyecek ya “ben yaptırdım.” İkisini birden diyemez.'],
      [N, 'Bütün akşam bu imzanın sana, ailene, yalıya atıldığını sandın. Meğer babasına atılmış.'],
      [N, 'Selim aynaya bakıyor; aynada babasının odası, masası, kasası ve ortasında kendisi var.'],
      [N, 'İhanet. Sabahtan beri bu kelime Selim’in adıyla yan yana. Şimdi kayıyor: bir oğul senin önünde babasına ihanet ediyor. Senin için mi, kendisi için mi?'],
      ['selim', 'Babam kırk iki yıldır hiçbir şey kaybetmedi. Masada bile. Bu sefer kaybedecek. Ya yalıyı ya beni. Hangisini seçecek?'],
      [N, 'Kurutma kâğıdını ışığa bırakıyor, kâğıt nemde kıvrılıyor. Selim kenarını düzeltiyor, düzelmiyor. Elini çekecek mi?']],
      ipucu: 'Bu odada bir kanıt, bir soru ve bir bedel var. Hangisine uzanırsan, Selim sana ötekilerden o kadar az ya da çok verecek.',
      choices: [
        { t: '“O satırı kim yazdı Selim? Kimin eliydi?”', to: 's3', set: 'kalem_soruldu', adim: 'y6_imza.gece3', toast: 'Selim kasaya baktı. Sonra sana. Ağzını açtı, kapadı.' },
        { t: '“Bu imza seni hapse sokar. Biliyor musun?”', to: 's3', set: 'bedel_soruldu', adim: 'y6_imza.gece3', guven: { selim: +1 }, toast: 'Selim başını salladı. Bunu çoktan hesaplamış.' },
        { t: 'Telefonunu çıkar. Kurutma kâğıdının aynadaki hâlini fotoğrafla.', to: 's3', set: 'sumen_foto', adim: 'y6_imza.gece3', toast: 'Flaş aynada patladı. Selim gözlerini kapadı.' }] },

    s3: { set: 'gazino_bugun', mood: 'gece', on: ['selim'], lines: [
      ['selim', 'Onu babamın ağzından duyacaksın. Benden değil. O ad benden çıkarsa babam “oğlum yalan söylüyor” der. Herkes de inanır.', 'kalem_soruldu'],
      [N, 'Kasanın üstünde, tozun içinde bir şişenin dibi kadar yuvarlak bir iz var; bir hokkanın. Onu oradan kim kaldırdı?', 'kalem_soruldu'],
      ['selim', 'Biliyorum. Resmî tutanağa bile bile yanlış beyan. Adı var, maddesi var. Bu yüzden imzayı yavaş attım. Mahkemede “bu imza benim” diyeceğim. Her harfini tanımalıyım.', 'bedel_soruldu'],
      [N, 'Fotoğraf telefonunda. Aynanın sırrı dökülmüş yerlerde harfler kara delikler gibi, ama okunuyor; tarih de.', 'sumen_foto'],
      ['selim', 'İyi. Yaprak bir taneydi. Artık iki.', 'sumen_foto'],
      [N, 'Selim kasaya dönüp çarkı sağa, sola, sağa çeviriyor. Sayıları sesli söylemiyor ama dudakları kıpırdıyor: yirmi iki, dokuz, seksen dört.'],
      [N, 'Kasa açılıyor ve içinde para yok: klasörler, gümüş bir sigara tabakası ve ipe bağlı, kenarından açık mor bir kâğıt görünen bir deste mektup.'],
      [N, 'Ne Selim mektuplara dokunuyor ne sen. Dokunsan ne olur?'],
      [N, 'Sırtı boş, ince bir klasör çıkarıyor.'],
      [N, 'Klasörü masaya koymadan önce ağırlığına bakar gibi bir an tartıyor. Bir avukatın on bir ayı kaç gram eder?'],
      [N, 'Bu klasörü, ya da ikizini, bu sabah Nişantaşı’nda bir rafın en üstünde gördün; sırtı boştu.'],
      ['selim', 'Arslan Otelleri her ay bir danışmanlık ücreti öder. On bir aydır. Hep aynı gün, hep aynı rakam. Faturanın üstünde iki harf: P. S.'],
      [N, 'Klasörü açıyor: on bir banka dekontu, ilki on bir ay önce. İpotekten bir ay önce.'],
      ['selim', 'Muhasebede yirmi yıllık bir kadın var. Bir ay önce bana bir dekont getirdi. “Bu hangi danışmanlık Selim Bey? Bu kadın bizim avukatımız değil.”'],
      ['selim', 'Babama sordum. “Bilmen gerekmeyen bir iş” dedi. Ertesi gün kadını emekliye ayırdı, ikramiyesini ikiye katladı. Babam cömerttir. Susmaya para verir.'],
      [N, 'Dekontların arasında köşesinde kabartma A olan bir not kâğıdı; yeşil mürekkeple, yuvarlak bir yazı: “Malik hanesine kimse bakmadı. Tamam.”'],
      [N, 'Yeşil mürekkep. Sahildeki ıslak kartvizitin arkasında da bu yazı vardı: “Yarın 09.00. Aslını getirin.”'],
      ['selim', 'Perihan Hanım on beş yıl sizin avukatınızdı. On bir aydır bizim de. Babam iki kapıdan birden giren insanları sever. Onlara güvenmez. Ama sever.'],
      [N, 'Perihan sabah “ipotek işinde ben yoktum” demişti, öğleden sonra “Kenan Bey’e söz vermiştim”. Bu gece bir not kâğıdında “Tamam” diyor. Kaç kişiye söz verdi bu kadın?'],
      ['selim', 'Kenan’a bankayı kim önerdi biliyor musun? On ay önce. Banka on gün süre vermiş. On gün içinde bir ipotek. Kim hızlandırdı o işi? Ben bilmiyorum. Babam biliyor.'],
      [N, 'Not kâğıdını ışığa tutuyorsun; kabartma A parmağının altında. Aynı desteyi bu sabah Perihan’ın masasında bir dosyanın altında gördün. Saklanan şey hep bir dosyanın altında.'],
      ['selim', 'Bunu alamazsın. Kasadan bir kâğıt eksilirse babam sayar. Fotoğrafını çek. Ya da aklında tut. İkisi de mahkemede tutmaz ama sen bilirsin.'],
      [N, 'Bu sabah ona her şey için vekâlet verdin; her yerde, bu gece de senin adına konuşabilir. Kimin masasında?', 'vekalet_tam'],
      [N, 'Vekâletin altına “yalnızca bu icra dosyası için” yazmıştın ve Perihan o satırı iki kere okumuştu. Neden iki kere okuduğunu şimdi biliyorsun.', 'vekalet_dosya'],
      [N, 'Bu sabah ona imza vermedin ve kalemini kapatıp bir şey demedi; demesine gerek yoktu, ücreti başka yerden geliyordu.', 'vekalet_yok'],
      [N, 'Telefonunda akit tablosunun fotoğrafı, boydan boya geçen o S duruyor; şimdi bir de bu not, aynı yeşil.', 'suret_alindi'],
      [N, 'Selim deri dosyadan şeffaf zarfı çıkarıyor: içinde Vahap’ın güzel yazısı, dedenin imzası ve altında üç haftalık satırıyla senet.'],
      ['selim', 'Babam yarın sabah bunu kasada görmek isteyecek. Kasada olmazsa beni arar. Bende olmazsa...'],
      [N, 'Cümleyi bitirmeden zarfı yeşil çuhaya, kurutma kâğıdının yanına koyuyor. İkisi yan yana duruyor: satır ve satırın aynası.'],
      ['selim', 'Bu gece kimde durursa babam yarın onun kapısını çalar. Ben olabilirim. Sen olabilirsin. Ya da hiç kimse. Kasa.'],
      [N, 'Ellerini ceplerine koyup zarfa dokunmuyor. Sen dokunacak mısın?']],
      ipucu: 'Bu kâğıt bu gece kimin üstündeyse, sabah ilk kapısı çalınacak kişi o. Ve bu gece bir yerde kâğıtlar için iyi bir gece olmayacak.',
      choices: [
        { t: 'Zarfı al. Ceketinin iç cebine koy.', to: 's4', set: 'senet_sende', adim: 'y6_imza.gece2', guven: { selim: +1 }, toast: 'Selim uzun bir nefes verdi. Sonra telefonunu kapattı.' },
        { t: '“Senin planın. Sen taşı.” Zarfı ona geri it.', to: 's4', set: 'senet_selimde', adim: 'y6_imza.gece2', toast: 'Selim zarfı aldı. Dosyaya değil, gömleğinin altına koydu.' },
        { t: '“Kasaya geri koy. Kırk iki yıl orada durdu. Bir gece daha durur.”', to: 's4', set: 'senet_kasada', adim: 'y6_imza.gece2', toast: 'Kasa kapandı. Çark sağa, sola, sağa döndü.' }] },

    s4: { set: 'gazino_bugun', mood: 'gece', on: ['selim'], lines: [
      [N, 'Zarf göğsünde; tapuyu da iki gece orada taşımıştın. Bu evin kâğıtları hep birinin göğsünde uyuyor.', 'senet_sende'],
      [N, 'Selim zarfı gömleğinin altına, göğsüne koyup ceketini ilikliyor; babasının kâğıdı, oğlunun kalbinin üstünde.', 'senet_selimde'],
      [N, 'Selim zarfı ve klasörü kasaya koyup kapağı itiyor, çark dönüyor. Kasa eskisi gibi. Kurutma kâğıdı ise Selim’in cebinde.', 'senet_kasada'],
      [N, 'Telefon çuhada titriyor, ekranda tek kelime: “Babam.” Dokuzuncu arama. Selim telefonu ters çeviriyor. Bu sabah bu hareketi başka biri de yaptı.'],
      [N, 'Dar, dik basamaklı arka merdivenden inip bir kapıdan denize doğru basamak basamak inen, otları diz boyu bir bahçeye çıkıyorsunuz.'],
      [N, 'Kırk iki yıl önce bu bahçede bir bahçıvan dedene teklifini yapmıştı. Hangi ağacın altında durmuşlardı?'],
      ['selim', 'Babam bu bahçeye hiç inmez. Bir kere sordum. “Orada kaybettim” dedi. Masada kazandığı gece.'],
      [N, 'Bahçedeki yaşlı ıhlamurun gövdesine bir zamanlar bank çakılmış; bank çürümüş, çiviler kalmış. Selim paslı bir çiviye parmağını değdiriyor.'],
      [N, 'Rıfat belki tam bu ağacın altında, belki bu çivilere sırtını vererek “Yalıyı ben alırım” demişti ve kimse inanmamıştı, Nevzat bile.'],
      ['selim', 'Yarın sabah bilirkişi. Öğlen savcılık. Akşam babam bilecek. Belki daha önce. Babam her şeyi benden önce öğrenir.'],
      ['selim', 'Sana bir şey olmasın diye kimseye adını söylemeyeceğim. Kurutma kâğıdını ben buldum. Aynayı ben tuttum. Sen buraya hiç gelmedin.'],
      [N, '“Geldim” diyorsun. Selim’in kaşları bir an kalkıp iniyor ve başını sallıyor.'],
      ['selim', 'Geldin. Peki. O zaman ikimiz geldik.'],
      [N, 'Bahçenin alt basamağındaki bir kedi sizi görünce kaçmıyor. Selim eğilip başını okşuyor, kedi gidiyor ve Selim’in eli havada kalıyor.'],
      [N, 'Basamakların sonundaki tahtaları eksik küçük iskelenin ucunda paslı bir bank var. Ne Selim oturuyor ne sen.'],
      [N, 'Su iskelenin ayaklarına bir saat gibi ritimle vuruyor. Gazinonun içindeki saat on biri yirmi geçe durmuştu, bu saat ise durmuyor.'],
      [N, 'Karşıda Anadolu yakasının ışıkları, güneyde koyun öbür ucunda Yeniköy ve aranızda bir kıyı boyu karanlık. Yalının çatısı buradan görünür mü?'],
      ['selim', 'Kenan’dan haber var mı?'],
      [N, '“Yok” diyorsun. Selim başını sallıyor, bir şey söyleyecek gibi oluyor ama kıyıya vuran dalgaya bakıyor.'],
      [N, 'Telefonun titriyor. Hatice: “Hanımım uyuyor. Kenan Bey’den haber var mı? Sen neredesin?” Ne yazacağını bilemediğin için cevap yazmıyorsun.', 'hatice>=3'],
      [N, 'Üç yıl önce başka bir iskelede ayrılmıştınız; aynı su. Selim ellerini ceplerinden çıkarıyor ama nereye koyacağını bulamıyor.']],
      ipucu: 'Selim’e bu gece tek bir şey daha sorabilirsin. Cevabı sana ait olabilir, ya da ağabeyine.',
      choices: [
        { t: '“Üç yıl önce de babanın yüzünden mi gittin?”', to: 's5', set: 'dugun_soruldu', adim: 'y6_yan.son', toast: 'Selim cevap vermeden önce yerden bir taş aldı.' },
        { t: 'Elini tut. Bir şey söyleme.', to: 's5', set: 'selim_yakin', adim: 'y6_yan.son', guven: { selim: +1 }, toast: 'Selim elini çekmedi. Bu sefer bırakan da o olmadı.' },
        { t: '“Baban Kenan’ı tanır mı? Kenan ona hiç gitti mi?”', to: 's5', set: 'selime_kenan', adim: 'y6_yan.son', guven: { kenan: +1 }, toast: 'Selim bir süre sustu. Sonra bir tarih söyledi.' }] },

    s5: { set: 'iskele', bolum: 'Tarabya · İskele · 23.55', mood: 'gece', on: ['selim'], lines: [
      ['selim', 'Babaannen “o adamın oğlu bu eve damat giremez” dedi. Doğruydu. Sana bunu anlattım. Anlatmadığım yarısı da şu.', 'dugun_soruldu'],
      ['selim', 'Aynı hafta babam beni ofisine çağırdı. “Karahanlı torunuyla Arslan oğlu aynı masaya oturmaz” dedi. “Ya o ya şirket.” Şirketi seçtim.', 'dugun_soruldu'],
      ['selim', 'Sana bir mektup yazacaktım. Üç yıl yazdım. Bitiremedim.', 'dugun_soruldu'],
      [N, 'Taşı suya atıyor; taş batıyor ve halkalar sana kadar gelmiyor.', 'dugun_soruldu'],
      [N, 'Soğuk elini tutuyorsun ve Selim parmaklarını seninkilerin arasına geçiriyor. Hiçbir şey söylemeden ikiniz de suya bakıyorsunuz.', 'selim_yakin'],
      [N, 'Telefonu cebinde bir kere, iki kere titriyor. Çıkarmıyor, elini de çekmiyor.', 'selim_yakin'],
      ['selim', 'Dört ay önce. Babamın ofisine geldi. Bir iş için. Asansörde Perihan Hanım’la karşılaşmış.', 'selime_kenan'],
      ['selim', 'Ertesi gün beni aradı. “Perihan Sayar sizin avukatınız mı?” dedi. “Hayır” dedim. O gün doğru sanıyordum.', 'selime_kenan'],
      [N, 'Dört ay. Kenan’ın Sarıyer geceleri üç ay önce başlamıştı. O asansörden inerken ne düşünüyordu?', 'selime_kenan'],
      [N, 'Selim’in telefonu artık titremiyor; on bir arama, sonra hiç. Bir babanın aramayı bırakması ne demek?'],
      [N, 'Selim cebinden pembe, ters harfli kurutma kâğıdını çıkarıp bakıyor, geri koyuyor, sonra bir daha çıkarıp bir daha koyuyor.'],
      [N, 'Karşı kıyıda son vapur iskeleye yanaşmadan geçiyor ve ışıkları suda uzayıp kırılıyor.'],
      [N, 'Selim eksik tahtaların üstünden adım atarak iskelenin ucuna yürüyor ve bir yerde duruyor; aşağıda su, tahtaların arasından kara görünüyor.'],
      ['selim', 'Yarın sabah dokuzda bir bilirkişiyle randevum var. Kadıköy’de. Babamın tanımadığı biri. Beni de tanımıyor. İyi.'],
      ['selim', 'Babam beni küçükken bu iskeleye getirirdi. Balık tutmayı öğretmek için. Hiç tutamadım. Oltayı hep o çekerdi. “Sen bekle” derdi. Bekledim. Kırk yıla yakın.'],
      [N, 'Selim iskelenin kenarından çürük bir tahta parçası koparıp suya atıyor. Tahta batmıyor ve akıntı onu güneye, Yeniköy’e doğru götürüyor.'],
      [N, 'Selim’in arabası yukarıda, anahtar kontakta. Üst katta kasa kapalı, panjurlardan Boğaz’ın ışıkları giriyor. İçeride kimse yok. Değil mi?'],
      [N, 'Dokuz. Bu sabah da dokuzda bir randevun vardı; Nişantaşı’nda, ıslak bir kartvizitin arkasında. O kapı sana ne getirdi?'],
      [N, 'Kenan’ın numarası hâlâ hızlı aramada, ilk sırada. Bu gece bir kere daha deniyorsun; kapalı.'],
      [N, 'Selim birden başını kaldırıp güneye, Yeniköy’e bakıyor ve burnunu çekiyor; havada bir koku mu var?']],
      next: 'son' },

    // ---------- Kenan'ın yolu: yalı ----------
    k1: { set: 'yali', bolum: 'Yeniköy · Yalı · 20.10', mood: 'gece', on: [], lines: [
      [N, 'Farlar yüzüne vuruyor ve Selim direksiyonu kırıyor. Araba yanından geçerken çakıllar ayakkabına sıçrıyor; durmuyor.', 'selime_kostun'],
      [N, 'Stop lambaları yokuşun dibinde, babasının arabasının yanında bir kere yanıyor ve sonra iki araba birlikte gidiyor.', 'selime_kostun'],
      [N, 'Yalı boş. Tutanağın nüshası masada ve karbonun mavisi hâlâ parmağında.'],
      [N, 'Salondan mutfağa, mutfaktan hole yürüyüp her odanın ışığını yakıyor, sonra hepsini söndürüyorsun. Işıklı ev daha boş.'],
      [N, 'Kenan’ın odasının kapısı sabah bıraktığın gibi aralık. Dolabın dibindeki ayakkabılardan bir çift eksik; hangisiyle çıkmıştı?'],
      [N, 'Sandalyenin arkasında dünkü kravatı hâlâ asılı. Katlayıp çekmeceye koyacakken vazgeçiyor ve dönünce bulsun diye yerine asıyorsun.'],
      [N, 'Selim’i arıyorsun; bir kere çalıp kesiliyor. Bir daha arıyorsun: “Aradığınız kişiye şu anda ulaşılamıyor.”'],
      [N, '“Neden?” diye mesaj yazıyorsun; tek tik, ikincisi gelmiyor.'],
      [N, 'Öğlen asansörde ona sırtını dönmüştün, akşam o sana döndü. Hesap kapandı mı?', 'selimden_kactin'],
      [N, 'İmzalarken pencereye dönmüştün; şimdi telefon da sana dönmüyor.', 'selime_sirt'],
      [N, 'İskelede onu kovmuştun ve kovduğun adam bu gece senin kapını çalmıyor. Neden çalsın?', '!selim'],
      [N, 'Bir kez daha arıyorsun ve bu sefer çalmıyor bile, doğrudan o kadın sesi geliyor: “Ulaşılamıyor.” Numaranı mı engelledi, telefonunu mu kapattı?'],
      [N, 'Selim’in arabası şu an bir sahil yolunda, yanında emniyet kemeriyle bağlı bir dosya. Sen karanlık bir holdesin; aranızda kapalı bir telefon.'],
      [N, 'Telefon çalıyor ama arayan Selim değil, Komiser Tuncay.'],
      [N, 'Komiser telefonda: “Tuncay. Sahil güvenlik karanlıkta aramayı bıraktı. Şafakta yeniden başlayacak. Bir şey bulmadılar. Bu iyi haber de olabilir.”'],
      [N, 'Komiser telefonda: “Gri arabanın plakasını kameradan okuttuk. Bir kiralama şirketi. Üç aydır aynı adam kiralıyor. Nakit ödüyor. Kimliği sahte çıktı. Yüzünü kameraya hiç dönmemiş.”', 'sahil_otopark'],
      [N, 'Komiser telefonda: “Bekir bugün beni iki kere aradı. Ağabeyinizi o da arıyormuş. Alacaklı borçlusunu kaybetmez. Bu beni düşündürüyor.”', 'sahil_bekir'],
      [N, 'Komiser telefonda: “Kontörlü hattı sordum. Sarıyer’de bir büfeden alınmış. Üç ay önce. Büfeci “kravatlı bir adam” diyor. Ağabeyiniz kravat takar mı?”', 'sahil_sustun'],
      [N, 'Komiser telefonda: “Kırk bir dediniz. Kumdaki izlerden suyun kenarında biten kırk bir çıktı. Yola çıkan kırk üç. Biliyorsunuz.”', 'hatice_mart'],
      [N, 'Komiser telefonda: “Ağabeyinizin ayakkabı numarasını hâlâ bilmiyoruz. Neyse. Ben öğrenirim.”', '!hatice_mart'],
      [N, 'Komiser telefonda: “Telefonunuz açık olsun. Bir şey bulursanız bana getirin. Kendiniz bir şey yapmayın. Anlaştık mı?”'],
      [N, 'Komiserin sesinde yorgunluk değil, bir şey bilip söylemeyen birinin tınısı var. “Başka bir şey var mı?” diyorsun ve bir süre susuyor.'],
      [N, 'Komiser telefonda: “Ağabeyinizin son aradığı numara Perihan Sayar’ın. Dokuzu elli iki. Ondan önceki, akşam dokuz, kontörlü hat. Ondan önce, akşam sekiz, bir otel santrali. Tarabya’da. Hangi otel, siz söyleyin.”'],
      [N, '“Anlaştık” deyip kapatıyorsun.'],
      [N, 'Kenan akşam sekizde Tarabya’da bir otel santralini, dokuzda kontörlü bir hattı, dokuzu elli ikide Perihan’ı aramış. Üç arama, bir zincir. İlk halka hangisi?'],
      [N, 'Holdeki askıda Kenan’ın arabasının yedek anahtarı, şirketinki ve boş bir halka var. Yalının yedek anahtarı hep o halkadaydı; ne zamandan beri yok?'],
      [N, 'Merdivenden çıkıyorsun. Koridorun sonunda dedenin çalışma odası; son üç ay kapısının altından gece yarısı ışık sızardı. Fark etmiştin ama sormamıştın.']],
      next: 'k2' },

    k2: { set: 'yali', bolum: 'Dedenin çalışma odası', mood: 'gece', on: [], lines: [
      [N, 'Kapı gıcırdıyor ve oda soğuk. Yeşil abajurun düğmesine basınca ışık masanın üstüne, kırk iki yıl önce olduğu gibi yuvarlak düşüyor.'],
      [N, 'Masa dedenin, ama üstündeki her şey Kenan’ın: bir kalemlik, şirketin logolu bloknotu ve soğumuş bir kahve fincanının bıraktığı halka.'],
      [N, 'Bu masayı tanıyorsun. Bir gece dedenin elleriyle bu masanın başında oturup ajandaya tek bir kelime yazmış, Tarabya, sonra ajandayı sağ çekmeceye kilitlemiştin.'],
      [N, 'Kırk iki yıl sonra Kenan aynı masada, aynı abajurun altında oturmuş. Ne yazmış?'],
      [N, 'Pencereden iskele, halatlar ve gece suyun üstünde Anadolu yakasının ışıkları görünüyor. Kenan buradan her gece neye bakardı?'],
      [N, 'Masanın köşesinde ters bir çerçeve. Kaldırınca bir düğün provası: Kenan’ın yakasında karanfil, babaannen kravatını düzeltiyor. Senin olacak düğünün provası.'],
      [N, 'Kenan bu fotoğrafı ters çevirmiş; ne zaman, neden?'],
      [N, 'Fotoğrafı düz çeviriyor, sonra Kenan’ın bıraktığı gibi yeniden ters çeviriyorsun. Bu odada her şey bırakıldığı gibi kalmalı; Kenan dönünce bilmeli.'],
      [N, 'Duvardaki renkleri solmuş fotoğrafta yalının iskelesinde sırılsıklam iki çocuk ve arkalarında elinde havluyla Rıfat var.'],
      [N, 'Sekiz yaşındaydın ve Kenan seni sudan çıkarmak için yüzme bilmeden atlamıştı. Bu fotoğrafı kim çekti ve neden Kenan’ın masasının karşısında asılı?'],
      [N, 'Dün gece Kenan’ın odasındaki kilitsiz çekmecede otopark fişleri bulmuştun. Meğer Kenan asıl çekmecesini başka yerde tutuyormuş.', 'kenan_cekmece'],
      [N, 'Masada dedenin kahverengi, eski defterini arıyorsun ama yok; Kenan onu nereye gittiyse yanına almış.', 'defter_kenanda'],
      [N, 'Bloknotun ilk sayfasında Kenan’ın sert yazısıyla, altı iki kere çizili: “Babaanneme ben söyleyeceğim.” Sana verdiği sözü kendine de yazmış.', 'kenan_sozu'],
      [N, 'Kalemlikte kalemlerin arasında dünkü tarihli bir Sarıyer otopark fişi var: giriş saati 21.48, çıkış saati yok.'],
      [N, 'İkinci sayfada toplanıp çıkarılıp üstü çizilmiş rakamlar: şirketin borcu, banka, Bekir. En altta, çerçeve içinde tek kelime: “Yetmez.”'],
      [N, 'Masanın sağ çekmecesine sonradan bir kulp vidalanmış ve kulpta dört rakamı sıfırda duran küçük bir asma kilit var.'],
      [N, 'Kilidin çevresinde tahtada çizikler var. Biri daha önce açmaya mı çalışmış, yoksa Kenan aceleyle mi kapatmış?']],
      ipucu: 'Bu çekmece açılacak. Ama nasıl açıldığını Kenan bir gün öğrenecek; içindekini kime nasıl anlatacağın da buna bağlı.',
      choices: [
        { t: 'Kendi doğum gününü dene.', to: 'k3', set: 'sifre_dogum', adim: 'y6_imza.gece1', guven: { kenan: +1 }, toast: 'Kilit ilk denemede açıldı.' },
        { t: 'Kalemlikteki makası al. Çekmeceyi zorla.', to: 'k3', set: 'cekmece_kirildi', adim: 'y6_imza.gece1', guven: { kenan: -1 }, toast: 'Tahta çatladı. Kilit yerinde kaldı, çekmece kırıldı.' },
        { t: 'Hatice’yi ara: “Kenan şifre olarak ne kullanır?”', to: 'k3', set: 'hatice_sifre', adim: 'y6_imza.gece1', guven: { hatice: +1 }, toast: 'Hatice hiç düşünmeden söyledi.' }] },

    k3: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, 'Doğduğun günü ve ayı çeviriyorsun ve klik, kilit açılıyor. Kenan bütün şifrelerine seni koymuş; kaç yıldır?', 'sifre_dogum'],
      [N, 'Makasın ucu tahtaya giriyor, tahta çatlıyor ve çekmece yarısı kırık açılıyor. Kilidin dört rakamı hâlâ sıfırda.', 'cekmece_kirildi'],
      [N, 'Parmağına bir kıymık batıyor ve kanı emiyorsun. Kenan bu çatlağı görünce ne diyecek?', 'cekmece_kirildi'],
      [N, 'Hatice telefonda: “Senin doğum günün {kh}. Her şeyde. Telefonunda, bankada. Ben ezberletmiştim ona, unutmasın diye.”', 'hatice_sifre'],
      [N, 'Rakamları çeviriyorsun, klik. Hatice hattın öbür ucunda bekliyor: “Açıldı mı?” “Açıldı.” Ne o kapatıyor ne sen.', 'hatice_sifre'],
      [N, 'Çekmecede bankanın logolu üç zarf var ve her birinin üstünde Kenan’ın büyük K’siyle başlayan bir tarih: son üç ayın birinci günleri.'],
      [N, 'Zarflar boş ve birinin kenarında kurşun kalemle tek bir saat yazılı: “02.10.”'],
      [N, 'Zarfların içinde para kokusu yok, ama birinin dibinde 02.07 saatli bir Sarıyer otopark fişi var. Kenan üç dakika erken gelmiş; hep erken gelirdi.'],
      [N, 'Bankaya yatırılmamış üç taksit. Bekir “üç aydır bankaya ödeme yok” demişti; para bu çekmeceden çıkıp gece ikiyi on geçe Sarıyer’e gitmiş.'],
      [N, 'Zarfların altında Kenan’ın ajandası var ve üç ay öncesinin bir sayfası kıvrık. Tek satır: “P. kime çalışıyor?”'],
      [N, 'Üç gün sonrasının sayfasında “Sarıyer. 02.10. İlk gece.” yazıyor ve ondan sonraki her sayfada aynı saat ve yanında küçük bir işaret var: tik, tik, tik.'],
      [N, 'Ajandanın arka kapağına sıkıştırılmış kahverengi bir zarfın içinde telefondan basılmış, köşeleri bulanık fotoğraflar var.'],
      [N, 'Gece, bir otelin açık otoparkı, tabelanın yarısı: “...SLAN OTELLERİ · TARABYA.” Arabadan kısa kır saçlı, bileğinde iri saat olan bir kadın iniyor.'],
      [N, 'İkinci fotoğrafta aynı kadın otelin döner kapısında, koltuğunun altında sırtı boş, ince bir klasörle.'],
      [N, 'Üçüncüde kadının arabası siyah bir arabanın yanında duruyor; şoför siyah arabanın kapısını tutuyor ve arka koltukta gümüş bir baston başı görünüyor.'],
      [N, 'Fotoğrafların arkasında Kenan’ınki olmayan yatık, iri harflerle tarihler var ve her tarihin altında aynı saat: 02.10.'],
      [N, 'Tarihleri sayıyorsun: on dört gece Perihan gece yarısından sonra Tarabya’da, Arslan’ın otelinde. Avukat gece yarısı otelde ne yapar? Oda servisini denetlemiyor herhalde.'],
      [N, 'Fotoğrafları kim çekti? Gri arabadaki adam mı? Kenan üç ay ona para vermiş, o da Kenan’a bu kâğıtları. Gece ikiyi on geçe, yan yana iki araba, kimse inmiyor.'],
      [N, 'Bütün gün Kenan’ı borçtan kaçan, suyun kenarında biten bir iz sandın. Kaçmıyormuş. Üç aydır bankanın parasıyla birini avlıyormuş.'],
      [N, 'Hastanede sana simit uzatıp kendi simidini dizinde iki eliyle tutan Kenan; o sabah da cebinde bu fotoğraflar mı vardı?'],
      [N, 'Bekir’e “bankanın taksitleri” demişti ve yalan değilmiş. Taksitler gerçekten bir yere gitmiş; bankaya değil, bankayı kimin yönettiğini öğrenmeye.'],
      [N, 'Ajandanın kapağında Kenan’ın altın varak baş harfleri; babaannenin mezuniyet hediyesi. O gün Kenan ilk kez kravat bağlamıştı. Sen bağlamıştın.'],
      [N, 'Çekmecenin dibinde bir dosya daha: eskitilmiş kâğıda basılmış, mührü fazla parlak renkli bir tapu kopyası. Üstünde not: “P.’ye bu. Aslı değil.”'],
      [N, '“Aslını yarın getiremeyeceğim.” Kenan Perihan’a aslını hiç götürmeyecek, sahtesini götürecekmiş. Sahtesi nereye giderse...'],
      [N, 'Kenan’ın planı: sahteyi Perihan’a verip beklemek. Sahte tapu Arslan’ın masasında çıkarsa Perihan’ın kime çalıştığı belli olacaktı. Ama sahteyi götüremedi. Neden?'],
      [N, 'Sen bu sabah aslını Perihan’ın masasına, Kenan’ın sahtesini hazırladığı masaya koydun.', 'tapu_perihanda'],
      [N, 'Bu sabah sen de aslını değil fotokopisini verdin; Kenan’la birbirinizden habersiz aynı şeyi yapmışsınız.', 'tapu_sakli'],
      [N, 'Fotoğraflar abajurun ışığında, Kenan’ın sorusu ajandada ve cevabın yarısı artık sende. Kime götüreceksin?']],
      ipucu: 'Bu fotoğraflar Kenan’ın üç ayı. Kime gösterirsen Kenan’ın yarım bıraktığı av onun eline geçer; kimseye göstermezsen yükü sen taşırsın.',
      choices: [
        { t: 'Perihan’ı ara. Fotoğraflardan söz etme. Yalnızca sesini dinle.', to: 'k4', set: 'perihan_arandi', adim: 'y6_imza.gece2', toast: 'Perihan ikinci çalışta açtı.' },
        { t: 'Fotoğrafları çek, Komiser Tuncay’a gönder.', to: 'k4', set: 'foto_polise', adim: 'y6_imza.gece2', guven: { kenan: -1 }, toast: 'İki tik. Sonra “yazıyor...”' },
        { t: 'Fotoğrafları montunun astarına sakla. Kimseye bir şey söyleme.', to: 'k4', set: 'foto_sakli', adim: 'y6_imza.gece2', guven: { kenan: +1 }, toast: 'Kenan’ın üç aylık sırrı şimdi senin astarında.' }] },

    // ---------- Kenan'ın yolu: Sarıyer balıkçı barınağı ----------
    k4: { set: 'sariyer_barinak', bolum: 'Sarıyer · Balıkçı barınağı · 22.40', mood: 'gece', on: ['balikci'], lines: [
      [N, 'Perihan açıyor ve arkada bir piyano, kadeh sesleri, bir otel lobisinin uğultusu var.', 'perihan_arandi'],
      [N, 'Perihan telefonda: “Kenan Bey’den haber mi var? ...Yok. Peki. Ben de bekliyorum. Telefonum açık. Siz de dinlenin. Yarın uzun bir gün.”', 'perihan_arandi'],
      [N, 'Arkadan bir erkek sesi bir ad söylüyor ve yarısını duyuyorsun: “...zat Bey sizi...” Hat kapanıyor; Perihan mı kapattı, rüzgâr mı?', 'perihan_arandi'],
      [N, 'Komiser yirmi dakika sonra yazıyor: “Bu kadını tanıyorum. Sabah konuşacağız. Fotoğrafları kim çekmiş?” Bilmediğin için cevap yazmıyorsun.', 'foto_polise'],
      [N, 'Fotoğraflar montunun astarında ve taksi Sarıyer’e inerken her virajda kâğıtların hışırtısını duyuyorsun. Şoför radyoyu açıyor.', 'foto_sakli'],
      [N, 'Dün gece mavi ışıklarla dolu olan Sarıyer’de şimdi tek bir sokak lambası var. Polis şeridi sökülmüş, bir ucu hâlâ bir direkte rüzgârda sallanıyor.'],
      [N, 'Kenan’ın arabası çekilmiş; yerinde asfaltta çevresi çiğden ıslak, kuru bir dikdörtgen kalmış.'],
      [N, 'Barınakta tek bir teknenin ışığı yanıyor ve lastik çizmeli, yağmurluklu bir adam ağ söküyor: dünkü balıkçı.'],
      [N, 'Teknenin kıçına elle boyanmış adı, “Ümit,” taze değil; harflerden birinin kuyruğu akıp kurumuş.'],
      ['balikci', 'Kardeşi. Dün gece gördüm seni. Kumda yürüyordun, fener elinde. Otur.'],
      [N, 'Bir balık kasasını ters çevirip sana itiyor ve oturuyorsun. Elleri ağın düğümlerinde, hiç durmuyor.'],
      ['balikci', 'Yaşar. Kırk yıldır bu barınaktayım. Polise söylediğimi sana da söyleyeyim. Farlar saat ondu. Yolun sonunda bir araba daha. Farları kapalı.'],
      ['balikci', 'Polise söylemediğimi de söyleyeyim. Sormadılar. Teknemi bağlayıp yokuşu çıkıyordum, kahveye. On buçuk gibi kayalığın dibinden bir motor çalıştı. Küçük bir motor. Işıksız.'],
      [N, 'Yaşar bir sigara yakıyor, ilk nefesi denize üflüyor. Duman ışıksız suyun üstünde dağılmadan bir süre duruyor.'],
      ['balikci', 'Gece balığa ışıksız çıkan olmaz. Işıksız çıkan, balığa çıkmaz.'],
      ['balikci', 'Yokuştan kayalığa baktım. Karanlık. Bir el gördüm. Bir el daha. Biri uzattı, öbürü tuttu. Biri tekneye bindi. Kim kimi çekti, bilemem.'],
      [N, '“Bindi” diyorsun. “Düşmedi. Bindi.” Yaşar ağın bir düğümünü dişleriyle çözüyor.'],
      ['balikci', 'Düşen adam ses çıkarır. Ses çıkmadı.'],
      [N, '“Ağabeyimi tanır mıydınız?” diye soruyorsun. Yaşar bir süre cevap vermeden ağdan bir yosun parçası çekip suya atıyor.'],
      ['balikci', 'Tanımazdım. Görürdüm. Üç aydır, hemen her gece. Ben teknemi bağlarken o gelirdi. Gri arabanın yanına park ederdi. Bir saat otururlardı. Kimse inmezdi.'],
      ['balikci', 'Bir gece indi. Yağmur yağıyordu. Barınağa kadar yürüdü. Elinde bir simit. “Sabahçısınız, aç kalırsınız” dedi. Simidi bırakıp gitti. Kim bilir nereden almıştı o saatte.'],
      [N, 'Dün gece Kenan’ın torpidosunda açılmamış bir paket simit vardı. Kime götürecekti?'],
      ['balikci', 'Gri arabadaki adamı hiç görmedim. Camı hep kapalıydı. Yalnız bir kere, çakmağının ışığında, bir el gördüm. Sol elde kalın bir yüzük. O kadar.'],
      [N, 'Fotoğrafların arkasındaki yatık, iri harfler; onları kalın bir yüzük takan bir el mi yazdı?'],
      ['balikci', 'Dün gece ağabeyin tek başına geldi. Saat ondu. Erkendi. Hep ikide gelirdi. Arabadan inip suya baktı. Telefonla konuştu. Kısa. Sonra yolun sonundaki arabaya doğru yürüdü. Farları kapalı olana.'],
      ['balikci', 'Sonra geri geldi. Yanında biri vardı. Uzun boylu. Paltolu. İkisi kumdan suya indiler. Ben teknemi bağlıyordum. Yokuşu çıkarken bir daha baktım. Bir kişi yola çıkıyordu. Tek kişi. Kahveye gittim. Gece yarısı döndüm. Araba yoktu.'],
      [N, 'Kırk bir numara iz suyun kenarında bitmişti. Kenan yüzme bilmez ve yüzme bilmeyen adam suya yürümez, tekneye biner.', 'hatice_mart'],
      [N, 'Gri araba üç ay boyunca ikiyi on geçe geldi, dün gece ise onda. Kamera on biri çeyrek geçe kapandı, tekne on buçukta; saatler birbirine yaslanıyor.', 'sahil_otopark'],
      ['balikci', 'Bir şey daha. Sabah ağıma bir kâğıt takıldı. Eski. El yazısı. Sobanın üstünde kuruttum. Polise vermedim. Kâğıt dediğin...', 'defter_kenanda'],
      [N, 'Yaşar teknenin içinden kahverengi kenarlı bir sayfa getiriyor: dedenin yazısı, yayılmış mürekkep, okunan tek şey bir tarih: “22 Eylül.” Gerisi mavi bulut.', 'defter_kenanda'],
      [N, 'Defter Kenan’la gitmişti ve bir sayfası denizde. Geri kalanı Kenan’ın elinde mi, başkasının mı?', 'defter_kenanda'],
      [N, 'Yaşar ağı bırakıyor ve ellerine bakıyorsun; ipler parmaklarında ince çizikler bırakmış.'],
      ['balikci', 'Teknem hazır. Kayalık şurada. Komiserin numarası da bende. Ne istersen.'],
      [N, 'Rüzgâr dönüyor ve suyun üstünden yosun ve mazot kokusu geliyor. Nereye gidiyorsun?']],
      ipucu: 'Kenan’ın bıraktığı son iz bu kıyıda. Onu kendi gözünle mi, bir balıkçının feneriyle mi, bir polisin defteriyle mi bulacağın, yarın Kenan’ı kimin aradığını değiştirir.',
      choices: [
        { t: 'Yaşar’ın teknesine bin: “Kuzeye. Gittiği yöne.”', to: 'k5', set: 'tekneyle_arama', adim: 'y6_imza.gece3', toast: 'Yaşar motoru ilk çekişte çalıştırdı.' },
        { t: 'Kayalığa yürü. İzin bittiği yere.', to: 'k5', set: 'kayalik_arama', adim: 'y6_imza.gece3', toast: 'Feneri Yaşar verdi. “Kaygan” dedi. “Ayağına bak.”' },
        { t: 'Komiser Tuncay’ı ara: “Bir tekne varmış. Işıksız.”', to: 'k5', set: 'komisere_tekne', adim: 'y6_imza.gece3', guven: { kenan: -1 }, toast: 'Komiser bir süre konuşmadı. Sonra “geliyorum” dedi.' }] },

    k5: { set: 'sariyer_barinak', mood: 'gece', on: ['balikci', 'komiser?komisere_tekne'], lines: [
      [N, 'Tekne barınaktan çıkıyor ama Yaşar ışıkları yakmıyor: “Onun gördüğünü görelim.” Kıyı karanlık bir duvar gibi yanınızdan akıyor.', 'tekneyle_arama'],
      [N, 'Rumeli Kavağı’na, kalenin altındaki kayalara kadar çıkıyorsunuz. Hiçbir şey yok. Yaşar motoru rölantiye alıyor, tekne dalgada sallanıyor.', 'tekneyle_arama'],
      [N, 'Dönüşte Yaşar feneri otoparkın altındaki kayalığa tutuyor; ışık paslı bir demir halkaya takılıyor. Halkada bir düğüm var.', 'tekneyle_arama'],
      [N, 'Islak, yosunlu kayalarda fenerle önünü yoklarken iki kere kayıyor ve ikisinde de elinle tutunuyorsun; avucunda bir midye kabuğu kesiği kalıyor.', 'kayalik_arama'],
      [N, 'İzin bittiği yerden on adım ötede, en alçak kayanın dibinde paslı bir demir halka ve halkada bir düğüm var.', 'kayalik_arama'],
      [N, 'Komiser yarım saatte, yalnız ve paltosunun yakası yine kalkık geliyor. Yaşar’ı dinliyor ama bu sefer defterine yazmıyor.', 'komisere_tekne'],
      ['komiser', 'Işıksız tekne. Bunu dün gece neden söylemedin Yaşar?', 'komisere_tekne'],
      ['balikci', 'Sormadın Komiserim.', 'komisere_tekne'],
      [N, 'Komiser fenerini kayalığa çeviriyor ve ışık paslı bir demir halkaya takılıyor. Halkada bir düğüm var.', 'komisere_tekne'],
      [N, 'Düğüm halat değil, bir atkı: gri, yün, ıslak ve ağırlaşmış, halkaya iki kere dolanıp bağlanmış.'],
      [N, 'Bu atkıyı tanıyorsun; babaannen üç kış önce Kenan’a örmüştü. Kenan hiç sevmezdi ama her kış taktı.'],
      [N, 'Düğüm sıkı bir denizci düğümü ve Kenan düğüm bilmezdi. Kim bağladı, ya da kim öğretti?'],
      ['balikci', 'Bağlayan acele etmemiş. Çözen hiç uğraşmamış. Kesip gitmiş.'],
      [N, 'Atkının ucu tek seferde, bıçakla kesilmiş.'],
      [N, 'Halkanın dibindeki kayada bir teknenin burnu sürtünmüş gibi taze bir çizik var ve yanında, yosunun içinde kahverengi filtreli bir izmarit. Kenan sigara içmezdi.'],
      [N, 'Kenan kendi atkısını kayada bırakarak bir tekneye binmiş; isteyerek mi, istemeyerek mi, bilmiyorsun. Ama saat on buçukta Kenan yaşıyordu.'],
      [N, 'Kumda kırk üç numara bir iz ağır ağır, topuktan basarak yola çıkıyordu. Atkıyı kesen el o mu, yoksa teknedeki biri mi? Kaç kişiydiler?'],
      ['balikci', 'Bu halka benim babamdan kalma. Eskiden burada bir mavna bağlardı. Kırk yıldır kimse bağlamaz. Bilen bağlar.'],
      [N, 'Bilen bağlar. Bu kıyıyı kim bilir: bir balıkçı, bir kaptan, kırk yıl önce bu sularda bir motoru olan biri. Kenan bu kıyıyı nereden bilecekti?'],
      [N, 'Atkıya uzanıyorsun ve ıslak yün parmaklarına yapışıyor. Çözecek misin?']],
      ipucu: 'Kenan’ın yaşıyor olabileceğini bu gece kim öğrenirse, yarın onu başka türlü arayacak. Bu haberi kime taşıyacağını seç.',
      choices: [
        { t: 'Atkıyı çöz. Hatice’ye yaz: “Kenan yaşıyor olabilir.”', to: 'k6', set: 'haticeye_umut', adim: 'y6_yan.son', guven: { hatice: +1 }, toast: 'Mesaj gitti. Hemen “yazıyor...” belirdi.' },
        { t: 'Atkıyı çöz, montunun içine koy. Kimseye bir şey söyleme.', to: 'k6', set: 'atki_sende', adim: 'y6_yan.son', guven: { kenan: +1 }, toast: 'Atkı göğsünde, ıslak ve soğuk.' },
        { t: 'Atkıya dokunma. Komiser görsün; olduğu gibi kalsın.', to: 'k6', set: 'atki_polise', adim: 'y6_yan.son', guven: { kenan: -1 }, toast: 'Komiser halkanın fotoğrafını üç açıdan çekti.' }] },

    k6: { set: 'iskele', bolum: 'Boğaz · 23.50', mood: 'gece', on: ['balikci'], lines: [
      [N, 'Hatice’nin cevabı tek kelime: “Biliyordum.” Bir dakika sonra bir tane daha: “Hanımıma söylemeyeceğim. Uyanınca kendi görsün.”', 'haticeye_umut'],
      [N, 'Atkı montunun içinde ve ıslaklığı gömleğine geçiyor. Yaşar bir şey söylemeden, görmemiş gibi ağına dönüyor.', 'atki_sende'],
      [N, 'Komiser halkayı üç açıdan çekiyor ama atkıyı poşete koymuyor: “Sabah ekip gelsin.” Atkı halkada kalıyor ve dalga her gelişinde ucunu oynatıyor.', 'atki_polise'],
      ['balikci', 'Seni Yeniköy’e bırakayım. Kara yolu bu saatte uzun. Deniz kısa.'],
      [N, 'Teknenin içindeki termostan Yaşar sana sormadan şekerli bir bardak çay dolduruyor. Bardağı iki elinle tutuyorsun ve sıcaklığı avuçlarına geçiyor.'],
      ['balikci', 'Ağabeyini bulursan söyle: simidin borcu var bende. Ödemek isterim.'],
      [N, 'Kıyıda bir yalının bahçesinde düğün var; ışıklar, müzik. Tekne yanından geçerken bir kadın kahkahası suyun üstünden sana kadar geliyor, sonra arkada kalıyor.'],
      [N, 'Tekne barınaktan çıkıyor ve bu sefer Yaşar kırmızı, yeşil ışıkları yakıyor; tekne güneye, Boğaz’ın içine dönüyor.'],
      [N, 'Kıyı kayıyor: Büyükdere, Tarabya ve koyun ucunda, kayalığın üstünde ışığı olmayan üç katlı bir bina. Neden ona bakıyorsun?'],
      [N, 'Selim’den hiçbir şey yok; tek tik hâlâ tek tik.'],
      [N, 'Kenan’ın atkısı bir kayada, fotoğrafları bir çekmecede, sorusu bir ajandada; kendisi ise bir teknede, kuzeye ya da güneye, ya da hiçbir yere.'],
      [N, 'Su motorun altında köpürüyor. Yaşar’ın uzattığı balık kokulu battaniyeyi omuzlarına alıyorsun.'],
      [N, 'Yaşar dümeni kıyıya yakın tutuyor ve yalıların iskeleleri, her birinde bir lamba, bir halat, bir sandal, bir bir geçiyor. Sizinkinde lamba yanmıyor.'],
      [N, 'Yaşar elleri dümende “Ağabeyin iyi adam mı?” diye soruyor, sonra sen ne cevap vereceğini düşünürken soruyu unutmuş gibi yapıyor.'],
      [N, 'On ikiye beş var, Yaşar motoru kısıyor. Önünüzde Yeniköy’ün ışıkları, yalının iskelesi, karanlık pencereler. Karanlık bir pencereye neden bu kadar uzun bakıyorsun?']],
      next: 'son' },

    // ---------- Gece yarısı: iki yol burada birleşir ----------
    son: { set: 'iskele', bolum: 'Gece yarısı', mood: 'gece', on: [], son: true, lines: [
      [N, 'Saat on iki ve telefonun ekranında tarih değişiyor; yedi gün, altı gün.'],
      [N, 'Altı gün. Sabah bir icra mesajı bu sayıyı yazacak, babaannen hâlâ uyuyor olacak, Hatice yine başında, Kenan yine yok.'],
      [N, 'Önce bir koku geliyor; ıslak odun değil, eski bir şeyin kokusu: cila, kâğıt, yün.'],
      [N, 'Sonra uzaktan, bir camın çatlayışı gibi tek, kuru bir ses.'],
      [N, 'Kıyı boyunca yalılar uyurken birinin bahçesinde bir köpek havlamaya başlıyor, sonra bir tane daha, ve havlamalar güneyden kuzeye kıyı boyunca birbirine geçiyor.'],
      [N, 'Suyun üstünde uyumamış bir martı alçaktan Yeniköy’e doğru uçuyor.'],
      [N, 'Rüzgâr güneyden esiyor ve koku onunla geliyor. Bu bir şömine kokusu değil; soğuk ama o kadar değil ve kimse bu gece Yeniköy’de şömine yakmadı.'],
      [N, 'Yeniköy’ün ışıkları her zamanki gibi; sahil yolunda bir otobüs, bir pencerede televizyonun mavisi. Hiçbir şey değişmemiş gibi, ama bir şey değişmiş.'],
      [N, 'Selim’in parmakları parmaklarının arasında kasılıyor.', 'selim_yakin'],
      [N, 'Selim taşı attığı yerden kıyıya, güneye doğru bir adım atıyor.', 'dugun_soruldu'],
      [N, 'Selim “Kenan” diyecekken demiyor ve güneye bakıyor.', 'selime_kenan'],
      [N, 'Yaşar motoru stop ediyor ve tekne kendi hızıyla süzülüyor.', 'haticeye_umut'],
      [N, 'Yaşar motoru stop ediyor; montunun içinde Kenan’ın atkısı ıslak ve soğuk.', 'atki_sende'],
      [N, 'Yaşar motoru stop ediyor. Kenan’ın atkısı bir kayada, bir halkada, dalganın ucunda.', 'atki_polise'],
      [N, 'Piyanonun üstünde, Kenan’ın parmak izinin yanında Perihan’ın bıraktığı tapu duruyor.', 'tapu_perihanda'],
      [N, 'Konsolun kilitsiz çekmecesinde bir tapu duruyor.', 'tapu_sakli'],
      [N, 'Hatice’nin odasında, yastığın altında bir tapu duruyor.', 'kagit_haticede'],
      [N, 'Babaannenin odasında bir sandık dolusu defter, holde bir portre, salonda bir piyano ve hiç kimse.'],
      [N, 'Önce yalnızca bir gölge görüyorsun: çatının üstünde, gecenin karasından biraz daha açık bir şey. Bir bulut mu? Bulut bu kadar alçaktan geçmez.'],
      [N, 'Gölge kıpırdıyor, yükseliyor, inceliyor ve rüzgâr onu kuzeye, sana doğru eğiyor.'],
      [N, 'Yalının pencereleri karanlık, bütün kapılar kilitli. Yedek anahtarlardan biri bir avukatın çantasında, Kenan’ınki kim bilir nerede.'],
      [N, 'Elin cebine, telefonuna gidiyor. Kimi arayacaksın? Parmağın ekranın üstünde kalıyor.'],
      [N, 'Babaannen bir hastane yatağında, Hatice onun başında, Kenan bir teknede ya da hiçbir yerde, Selim’in kâğıdı bir kasada ya da bir göğüste. Ev bomboş.'],
      [N, 'Hatice’ye “ben kalırım” yazmıştın. Yalı karanlık ve sen denizdesin.', 'y6_hatice_kal'],
      [N, 'Hatice’ye Kenan’ı aramaya gideceğini yazmıştın. “Kapıyı iki kere kilitle” demişti. Kilitledin mi?', 'y6_hatice_kenan'],
      [N, '“Bilmiyorsan kal” demişti Hatice. Kalmadın.', 'y6_hatice_bilmem'],
      [N, 'Çantanda babaannenin yün şalı, gözlüğü ve gümüş yüksüğü. Yalıdan çıkan son üç şey.', 'y6_esya_tam'],
      [N, 'Çantanda babaannenin yün şalı. Gözlüğü ve yüksüğü salonda kaldı.', 'y6_esya_eksik'],
      [N, 'Gece yarısı, yalının çatısından ince, beyaz bir duman yükseliyor.']],
      gelecek: 'Gelecek bölümde: Alev Gecesi. Yanan evden yalnızca bir şeyi çıkarabileceksin; o kapının anahtarını kimin taşıdığını ise duman söyleyecek.' }
  }
};
