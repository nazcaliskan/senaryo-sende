import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 6: "Noterde Saat On"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/DONUSUM_KANON.md
// Pazartesi sabahı Şişli 14. Noterliği: ablan Tülay, eniştin Hakan, Tuncay Bey. Koridorda ablanın sırrı: boşanıyor,
// avukatı Sezin Hanım; satıştan gelen para ortak hesaba girerse Hakan'ın borcuna gider. Hissenin akıbeti burada belirlenir.
// Öğlen kafede annenin son telefonu. Öğleden sonra Baran'la Kuzguncuk'ta kiralık ev ve İzmir teklifi. Akşam kapılara
// altmış günlük tahliye tebligatı; kira yardımı formları. Son: Doğan Bey valizle kapıda.
// NOTER NOTU: noterlik 'resmi_daire' mekânıyla.
// Mekânlar: resmi_daire, kafe, kuzguncuk, apartman.
// Akış: f0 bekleme salonu > f1 koridor > f2 imza masası > f3 kapı önü > f4 kafe > f5 Kuzguncuk ev > f6 İzmir > f7 tebligat
//   > f8 formlar > f9 son.
// Bayraklar:
//   noter_abla_yan / noter_tuncay / noter_hakan     bekleme salonunda kimin yanına
//   abla_taksit / abla_bekle_net / abla_sat_destek  koridorda ablana ne önerdin
//   tulay_sana / tulay_bekledi / tulay_satti        hissenin akıbeti (sonraki bölümler okur)
//   koridor_abla / koridor_birak / koridor_hakan    Hakan patlayınca
//   tehdit_hesap / tehdit_kayit / tehdit_sus        koridorda Tuncay'ın tehdidi
//   abla_makine / abla_kal / abla_tablo             kafede ablanla
//   ev_baran / ev_uclu / ev_yalniz                  Kuzguncuk'taki ev
//   izmir_sor / izmir_git_de / izmir_kal_de         Baran'ın İzmir teklifi
//   tebligat_teyze / tebligat_grup / tebligat_ipek  tahliye tebligatı
//   form_herkes / form_kiraci / form_kendin         kira yardımı formları

export const cast = {};

export const bolum6 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk; görev d6_noter, yan d6_yan. f3 süreli karar (varsayılan koridor_birak).
  //   f3b bölündü -> g6kanit (kanıt): Tuncay Bey’in “hesap yap”ına karşı bir şey göster (1971 sözleşmesi, Melek Teyze; tapu onun hesabını
  //     doğrular) -> g6_hesap_bozuk / g6_hesap_tam (f4’te arabasında telefonla) -> f3c
  //   f4 bölündü -> g6sira (sıra): Sezin Hanım dilekçe için sabahı saat saat istiyor, peçeteye sırala -> g6_tablo_dogru / g6_tablo_karisik (f9’da) -> f4b
  //   f5 bölündü -> g6ara (ara): Baran fırına gömülünce evin dışı; temiz oluk, yeni kilit, duvar dibinde kedi kabı ->
  //     g6_ev_saglam / g6_ev_bakilmadi (f8’de formdaki boş adres kutusunda) -> f5b
  start: 'g6soguk',
  onceki: [
    ['Akşam yedide bahçede Hayriye Teyze 1971 sözleşmesini çıkardı: üç daire sözü, iki daire.'],
    ['Bahçede Baran’ın yanında durdun.', 'bahce_savun'],
    ['Bahçede Baran kendi anlattı. Bir kere bile “babam” demedi.', 'bahce_baran_konus'],
    ['Melek Teyze’nin beş yılını peçeteye doğru sıraladın.', 'g5_sira_dogru'],
    ['Teyzeye “Kooperatif gibi, kendimiz yaptırsak?” dedin.', 'kooperatif_fikri'],
    ['Teyzeye yedi numaranın oyunu Baran’a sormasını söyledin.', 'oy_baran_sor'],
    ['Necati Bey’e “Kal abi, bu sefer bizim için” dedin.', 'necati_kal'],
    ['Pazar gecesi ablan yazdı: “Yarın saat on. Karar benim.”']],
  gorevler: [
    { id: 'd6_noter', ad: 'Noterde saat on', alt: 'Annenin evinin yarısı, bir altın uçlu kalem, beş dakika. Sonra altmış gün.',
      adimlar: [{ id: 'yan', ad: 'Bekleme salonunda ablanın yanında ol' }, { id: 'oneri', ad: 'Ablana kendi hesabını göster' }, { id: 'hesap', ad: 'Tuncay Bey’in hesabını boz' },
        { id: 'tablo', ad: 'Sezin Hanım’a sabahı sırala' }, { id: 'form', ad: 'Formları kimse eksik kalmadan doldur' }], gerek: 3,
      odul: { set: 'd6_noter', guven: { tulay: +1 }, not: 'Ablan buzdolabındaki peçeteye bir satır ekledi: “Kardeşime sordum.” Altını iki kere çizdi.' } },
    { id: 'd6_yan', ad: 'Taşınılacak adres', yan: true, alt: 'Formda bir kutu var. Kimse dolduramıyor.',
      adimlar: [{ id: 'ev', ad: 'Kuzguncuk’taki evi dışarıdan da gör' }, { id: 'baran', ad: 'Baran’a ne yapacağını sor' }, { id: 'teyze', ad: 'Teyzeyle tebligatı birlikte oku' }], gerek: 2,
      odul: { not: 'Teyze formun “taşınılacak adres” kutusuna kurşun kalemle bir şey yazdı, sonra sildi. Silginin izi hâlâ okunuyor: “Kuzguncuk?”' } }],
  nodes: {
    g6soguk: { set: 'apartman', mood: 'gergin', soguk: true, lines: [
      [N, 'Yedi kapı. Yedi sarı kâğıt. Kırmızı mühür.'],
      [N, 'Bir taksici sarı kâğıdı katlayıp cebine koyuyor. Seksen bir yaşında bir kadın kâğıdın üstüne oturuyor.'],
      [N, 'Bir kedi kâğıdı kokluyor ve mamaya dönüyor. Bu binada kararını ilk veren o.'],
      [N, 'Bu kâğıtlardan önce bir altın uçlu kalem bir masada bekleyecek. Pazartesi, saat on. Şişli.']],
      next: 'f0' },

    f0: { set: 'resmi_daire', mood: 'resmi_daire', bolum: 'Bölüm 6 · Noterde Saat On', on: ['tulay', 'hakan', 'tuncay'], lines: [
      [N, 'Pazartesi, dokuzu elli geçe. Şişli 14. Noterliği. Bir bekleme salonu, on iki plastik sandalye, bir su sebili, bir de duvarda dev bir saat. Saat yüksek sesle tıkırdıyor.'],
      [N, 'Ablan en köşede oturuyor. Lacivert tayyör, topuz, kucağında çanta. Çantayı iki eliyle tutuyor. Sanki biri kapacakmış gibi.'],
      [N, 'Hakan ayakta, sebilin yanında. Üçüncü bardak suyunu içiyor. Gömleği yine bir numara küçük. Telefonu elinde, ekranında bir hesap makinesi.'],
      [N, 'Tuncay Bey kapının yanında, takım elbiseli, elinde ince bir dosya. Seni görünce gülümsüyor. Gecikmesiz. Hazırlıklı. “Hoş geldin ortağım” der gibi bir gülümseme.'],
      [N, 'Dün gece telefonuna bir fotoğraf gelmişti: bu kapı. Altında “Ablan yarın imzalarsa ortağız.” Şimdi o kapının içindesin.'],
      [N, 'Ablana her şeyi anlatmıştın. Yetmiş sekiz. Kırmızı alan. Yirmi üçüncü sayfa. Ablan yine de burada. Demek ki onu buraya getiren şey bir tablo değil.', 'abla_hile_anlat'],
      [N, 'Ablana “Ben de orada olacağım” demiştin. Geldin. Ablan seni görünce bir saniye gözlerini kapatıyor. Rahatlama mı, endişe mi, ikisi aynı anda.', 'abla_noter_dur'],
      [N, 'Ablanın telefonunu açmamıştın. Ablan seni görünce şaşırıyor. Gelmeyeceğini sanmış. Yüzünde bir öfke, altında bir sevinç. İkisi de saklanmıyor.', 'abla_kapat'],
      [N, 'Tuncay Bey’in ofisinde ablanın hissesine “Ben karşıyım” demiştin. Hakan o gün de sana kızmıştı. Bugün sana hiç bakmıyor.', 'satis_itiraz'],
      [N, 'Ablana “Sen karar ver” demiştin. Ablan bugün karar vermeye gelmiş. Ve sen de buradasın. Yani belki o kadar emin değil.', 'satis_serbest'],
      [N, 'Gişede bir kâtip: “Tülay Karaca, Tuncer Yapı, hisse devri. Saat on. Beş dakika.” Beş dakika. Annenin evinin yarısı için beş dakika.'],
      [N, 'Ablanın çantasının fermuarı yarım açık. İçinde bir zarf görünüyor. Beyaz, kalın. Üstünde bir logo: “Avukat Sezin Ateş.” Kafedeki telefon. Ablan zarfı içeri itiyor.'],
      [N, 'Bekleme salonunda başka insanlar da var. Bir çift, ellerinde bir araba ruhsatı, birbirine bakmıyorlar. Yaşlı bir adam, elinde vekâletname, torunu yanında telefonuyla oynuyor. Noterlik, insanların birbirine imzayla veda ettiği yer.'],
      [N, 'Hakan’ın gömleğinin cebinde bir kalem. Pahalı, parlak. Tuncay Bey’in kalemine benziyor. Belki aynı yerden alınmış. Belki bir hediye. Belki bir ön ödeme.'],
      [N, 'Su sebili guruldayarak bir hava kabarcığı çıkarıyor. Salondaki herkes irkiliyor. Bu salonda en ufak ses bile bir imza gibi.'],
      [N, 'Salonda üç boş sandalye var. Biri ablanın yanında. Biri Tuncay Bey’in yanında. Biri Hakan’ın sebilinin önünde.']],
      ipucu: 'Bekleme salonunda nereye oturduğun, beş dakika sonra masada kimin sesini duyacağını belirler.',
      choices: [
        { t: 'Ablanın yanına otur; elini çantanın üstüne koy', to: 'f1', set: 'noter_abla_yan', guven: { tulay: 1 }, adim: 'd6_noter.yan', toast: 'Ablan elini çekmedi. Çantayı biraz gevşetti.' },
        { t: 'Tuncay Bey’in yanına git: “Versiyon beşte madde on dört hâlâ aynı.”', to: 'f1', set: 'noter_tuncay', toast: 'Tuncay Bey: “Burası noter, burada iş konuşmayalım.” İş konuşmak için gelmişti.' },
        { t: 'Hakan’ın yanına git: “Enişte, bir su da bana.”', to: 'f1', set: 'noter_hakan', toast: 'Hakan şaşırdı. Bardak doldurdu. Eli titriyordu.' }] },

    f1: { set: 'resmi_daire', mood: 'gergin', on: ['tulay'], lines: [
      [N, 'Ablanın yanına oturuyorsun. Elini çantanın üstüne koyuyorsun. Ablan bir şey demiyor ama çantayı biraz gevşetiyor. Zarf görünüyor. Saklamıyor bu sefer.', 'noter_abla_yan'],
      [N, 'Tuncay Bey sana gülümsüyor: “Burada iş konuşmayalım.” Sonra ablana dönüp göz kırpıyor. Ablan karşılık vermiyor. Hakan veriyor.', 'noter_tuncay'],
      [N, 'Hakan suyu uzatıyor. Eli titriyor. “Hayırlı bir iş” diyor, sana değil, bardağa. “Herkes için hayırlı.” Herkes. Hakan bu kelimeyi çok kullanıyor; içinde kendisi var mı, belli değil.', 'noter_hakan'],
      ['hakan', 'Borçlar kapanacak, işte bu kadar. Ablan da rahatlayacak. Sen de rahatla. Altyazı işine dön.', 'noter_hakan'],
      [N, 'Ablan kalkıyor. “Lavabo” diyor. Sana bakıyor. Bir saniye. Bu bir davet. Kalkıyorsun.'],
      [N, 'Noterliğin koridoru dar. Bir yanda dosya dolapları, bir yanda bir pencere. Pencereden Şişli’nin trafiği. Kornalar. Ablan pencerenin önünde duruyor, sırtı sana dönük.'],
      ['tulay', 'Ben boşanıyorum. Hakan bilmiyor. Avukatım Sezin. Üç aydır görüşüyoruz.'],
      [N, 'Ablan bunu söylerken pencereye bakıyor. Camda yansıması var; yansıma ağlıyor, ablan ağlamıyor.'],
      ['tulay', 'Bu satıştan gelecek para ortak hesaba girerse, Hakan’ın borcuna gider. Benim hiçbir şeyim kalmaz. Satmazsam, hiçbir şeyim yok zaten. İki seçenek, ikisi de sıfır.'],
      ['tulay', 'Sezin diyor ki, parayı kendi adıma açacağım bir hesaba al. Ama Hakan yanımda. Hakan banka bilgisini zaten yazdırmış. Tuncay Bey’e.'],
      [N, 'Ablan kafede “Benim başka bir hesabım var” demişti. Bu hesapmış. Kendi hayatının hesabı.', 'abla_sor'],
      [N, 'Ablan kafede “Hakan bilmesin” demişti, sarıldığınızda. Sarılmayı değil, bunu demek istemiş.', 'abla_saril'],
      [N, 'Kafede ona annenle son konuşmayı sormuştun. “Şimdi değil” demişti. Şimdi koridorda, pencerenin önünde, belki şimdi.', 'abla_telefon'],
      [N, 'Dışarıda bir korna uzun uzun çalıyor. Kimse susturmuyor. Ablanın elleri pencerenin pervazında. Muhasebecinin elleri. Hep düzenli. Şimdi titriyor.'],
      [N, 'Koridorun sonunda bir kadın telefonla konuşuyor, “Anneciğim, imzaladım, bitti” diyor ve ağlıyor. Ablan ona bakıyor, sonra bakışını kaçırıyor. Herkesin bir annesi, bir imzası var.'],
      [N, 'Ablan çantasını açıp zarfı çıkarıyor. Avukat Sezin Ateş. İçinde bir dilekçe taslağı, bir de banka hesap cüzdanı. Ablanın adına, tek başına. İlk sayfada tek bir para yatırılmış: annenin cenazesinden sonra gelen sigorta.'],
      ['tulay', 'Bu hesabı annemin parasıyla açtım. Annemin son parası. Hakan bilmiyor. Bunu bilmesini istemiyorum. Bu para benim kaçış biletim.'],
      [N, 'Ablanın sesi koridorda yankılanmıyor. Fısıltı gibi. Yıllardır bu cümleyi kafasında kurmuş, kimseye söyleyememiş. Şimdi söylerken sesi kendine bile yabancı.'],
      ['tulay', 'Söyle. Ne yapayım? Hayatımda ilk kez sana soruyorum. Normalde ben sana söylerdim.']],
      ipucu: 'Ablan ilk kez sana soruyor. Neyi önerdiğin, hissenin kime gideceğini ve ablanın bundan sonra kime güveneceğini belirler.',
      choices: [
        { t: '“Hisseni bana sat abla. Taksitle. Para senin hesabına, Hakan’ın değil.”', to: 'f2', set: 'abla_taksit', guven: { tulay: 1 }, adim: 'd6_noter.oneri', toast: 'Ablan döndü. “Sen? Altyazıyla mı?” Ama gülümsedi.' },
        { t: '“Bugün satma. Sözleşme düzelince değeri artar. Önce boşan, sonra sat.”', to: 'f2', set: 'abla_bekle_net', guven: { tulay: 1 }, adim: 'd6_noter.oneri', toast: 'Ablan bir tablo çizdi kafasında. Gözlerinden belli.' },
        { t: '“Sat. Senin hayatın. Ama parayı kendi hesabına iste. Burada, herkesin önünde.”', to: 'f2', set: 'abla_sat_destek', toast: 'Ablan derin bir nefes aldı. “Herkesin önünde mi?”' }] },

    f2: { set: 'resmi_daire', mood: 'gergin', on: ['tulay', 'hakan', 'tuncay'], lines: [
      ['tulay', 'Sen? Altyazıyla mı? Ayda kaç bölüm çeviriyorsun ki? Ama… taksit. Noter senedi. Ben bunu hesaplayabilirim. Ben hesap yaparım.', 'abla_taksit'],
      ['tulay', 'Düzelince değeri artar. Doğru. Net doksan bir, brüt doksan beş değil. Bu fark yüzde on dört. Ben muhasebeciyim, nasıl göremedim?', 'abla_bekle_net'],
      ['tulay', 'Herkesin önünde. Hakan’ın önünde. Tamam. Belki de zamanı geldi.', 'abla_sat_destek'],
      [N, 'Kâtip sesleniyor: “Tülay Karaca!” Odaya giriyorsunuz. Noter Bey orta yaşlı, gözlüklü, masası tertemiz. Önünde hazırlanmış bir metin. Hisse devri.'],
      [N, 'Tuncay Bey masanın bir ucunda. Hakan ablanın arkasında, ayakta. Sen kapının yanında. Noter Bey seni görüp soruyor: “Siz?” “Kardeşi” diyorsun. “Öbür hissedar.”'],
      ['tuncay', 'Değerli kardeşimiz de burada. Ne güzel. Biz aileyiz zaten.'],
      [N, 'Noter Bey metni okumaya başlıyor. Monoton bir ses. “Feriköy Mahallesi, şu pafta, şu ada, şu parsel… beş numaralı bağımsız bölümün yarı hissesi…” Annenin evi bir pafta numarasına dönüşüyor.'],
      [N, 'Noter Bey bir yerde duruyor: “Bedel, satıcının şu hesabına yatırılacaktır.” Hesap numarası. Ablan eğilip bakıyor. Hesap Hakan’ın adına. Ortak değil. Hakan’ın.'],
      [N, 'Ablan Hakan’a dönüyor. Hakan omuz silkiyor: “Pratik olsun diye. Hepsi bizim zaten.” Hepsi bizim. Ablanın gözleri kısılıyor; annenin kısılan gözleri.'],
      [N, 'Tuncay Bey kalemi ablana uzatıyor. Pahalı bir kalem, altın uçlu. Uzatırken parmağı bir saniye ablanın parmağına bastırıyor. Sana da öyle yapmıştı, ilk gece.'],
      [N, 'Noter Bey sana dönüyor: “Diğer hissedar olarak sizin bir itirazınız var mı? Hukuken engel olamazsınız, ama sormak âdettir.” Âdettir. Annenin evi bir âdete takılmış.'],
      [N, 'Ablan kalemi tutuyor. Tutuyor. Yazmıyor. Sana bakıyor. Hakan arkasından eğilip “Hadi Tülay” diyor. “Hadi.”'],
      [N, 'Noter Bey’in masasında bir ataş kutusu. Ataşların hepsi aynı yöne dizilmiş. Ablan ataş kutusuna bakıyor. Ablan düzeni sever. Ama bu sabah bir şeyi bozmak üzere.'],
      [N, 'Hakan ablanın arkasında, eli ablanın sandalyesinin arkasında. Tutmuyor. Ama orada. Bir el, bir sandalye, on beş yıl.'],
      [N, 'Odanın köşesinde bir saksı. Plastik bir çiçek. Toz tutmuş. Noterliklerin bütün çiçekleri plastik olur; burada hiçbir şey canlı kalmak zorunda değil, sadece onaylanmak zorunda.'],
      [N, 'Masanın üstünde annenin evinin pafta numarası. Ablanın elinde altın uçlu kalem. Senin ağzında son bir cümle.']],
      ipucu: 'Kalem ablanın elinde ama son sözü bekliyor. Senin sözün hissenin kime geçeceğini belirler: sana, kimseye ya da müteahhide.',
      choices: [
        { t: '“Abla, bu senedi yırt. Hisseni bana sat; bugün, burada, senin adına.”', to: 'f3', set: 'tulay_sana', guven: { tulay: 1 }, toast: 'Noter Bey gözlüğünü çıkardı. “Yeni bir metin mi hazırlayalım?”' },
        { t: '“Abla, bugün imzalama. Hesap senin değil.”', to: 'f3', set: 'tulay_bekledi', guven: { tulay: 1 }, toast: 'Ablan kalemi masaya bıraktı. Altın uç tak etti.' },
        { t: '“Benim itirazım yok. Ama para ablamın kendi hesabına yatsın.”', to: 'f3', set: 'tulay_satti', guven: { komsu: -1 }, toast: 'Noter Bey hesap numarasını çizdi. Ablan yenisini yazdı.' }] },

    f3: { set: 'resmi_daire', mood: 'gergin', on: ['tulay', 'hakan', 'tuncay'], lines: [
      [N, 'Ablan kalemi bırakıyor. Noter Bey gözlüğünü çıkarıyor: “Yeni bir metin mi hazırlayalım? Kardeşler arası hisse satışı, vadeli. Yarım saat sürer.” Yarım saat. Annenin evi için yarım saat.', 'tulay_sana'],
      [N, 'Tuncay Bey ayağa kalkıyor. “Bu bir saygısızlık” diyor. Kimse ona bakmıyor. Noter Bey bilgisayarına yeni bir başlık yazıyor: Hisse satış vaadi. Alıcı: senin adın.', 'tulay_sana'],
      [N, 'Ablan imzalıyor. Sen imzalıyorsun. Yirmi dört ay, yirmi dört senet. Her biri ablanın kendi adına açtığı hesaba. Sezin Hanım’ın zarfındaki hesap numarası.', 'tulay_sana'],
      [N, 'Ablan kalemi masaya bırakıyor. Altın uç masaya tak ediyor. “Bugün değil” diyor ablan. Noter Bey dosyayı kapatıyor. Tuncay Bey’in gülümsemesi yüzünde donup kalıyor.', 'tulay_bekledi'],
      [N, 'Noter Bey hesap numarasını çiziyor. Ablan çantasından Sezin Hanım’ın zarfını çıkarıp yeni bir numara yazıyor: kendi adına. Hakan “Ne yapıyorsun?” diyor. Ablan imzalıyor.', 'tulay_satti'],
      [N, 'Hisse Tuncer Yapı’ya geçiyor. Annenin evinin yarısı artık bir şirketin. Tuncay Bey sana elini uzatıyor: “Ortağım.” Elini sıkmıyorsun. Eli havada kalıyor; bu sefer onun eli.', 'tulay_satti'],
      [N, 'Koridor. Hakan arkanızdan çıkıyor. Yüzü kıpkırmızı, gömleğinin en üst düğmesi kopmuş. Ne zaman koptu, kimse görmedi.'],
      ['hakan', 'Tülay! Bu ne demek? Bu ne demek? Hesap? Senin hesabın mı var? Ne zamandan beri?'],
      ['tulay', 'Üç aydan beri. Avukatım da var. Sezin Hanım. Seni arayacak. Boşanıyoruz Hakan.'],
      [N, 'Koridorda iki kâtip donup kalıyor. Bir dosya yere düşüyor. Kimse almıyor. Noterlikte bu sahneyi her gün görüyorlar ama yine de donuyorlar.'],
      [N, 'Hakan bir an ne diyeceğini bilmiyor. Elindeki telefon hâlâ hesap makinesinde. Ekranda bir rakam yanıp sönüyor; ne rakamı olduğu artık önemli değil.'],
      ['hakan', 'Sen… kardeşin yüzünden mi? Bu altyazıcı yüzünden mi?'],
      [N, 'Hakan sana dönüyor. Bir adım atıyor. Koridor dar. Tuncay Bey arkada, kapının ağzında, sahneyi izliyor; müdahale etmiyor. Müteahhitler başkasının kavgasına girmez, sonucunu satın alır.'],
      [N, 'Tuncay Bey arkada, kapının pervazına yaslanmış. Dosyasını koltuğunun altına sıkıştırmış. Telefonu titriyor; bakmıyor. Bugün sahnenin seyircisi olmayı seçmiş.'],
      [N, 'Ablan sana bakıyor. Hakan sana bakıyor. Bu koridorda herkes bir kez daha sana bakıyor.']], sure: 10,
      ipucu: 'Hakan öfkeli, ablan cesur, koridor dar. Nerede durduğun, ablanın bu kapıdan nasıl çıkacağını belirler.',
      choices: [
        { t: 'Ablanın önüne geç: “Enişte, bir adım daha atma.”', to: 'f3b', set: 'koridor_abla', guven: { tulay: 1 }, toast: 'Hakan durdu. Ablan elini sırtına koydu.' },
        { t: 'Bir adım geri çekil; bu onların konuşması', to: 'f3b', set: 'koridor_birak', varsayilan: true, toast: 'Ablan Hakan’la konuştu. Kısa. Net. Bir muhasebeci gibi.' },
        { t: 'Hakan’ı kenara çek: “Enişte, gel bir çay içelim. İkimiz.”', to: 'f3b', set: 'koridor_hakan', toast: 'Hakan şaşırdı. Sonra omuzları düştü. “Çay” dedi. “Tamam.”' }] },

    f3b: { set: 'resmi_daire', mood: 'gergin', on: ['tuncay'], lines: [
      [N, 'Ablanın ve Hakan’ın sesleri koridorun ucunda kısılıyor. Sen bir an yalnız kalıyorsun, dosya dolaplarının arasında. Arkanda bir öksürük. Tuncay Bey.'],
      [N, 'Tuncay Bey kravatını düzeltiyor. Bu sabah ikinci kez. Gülümsemiyor. İlk kez seninle gülümsemeden konuşuyor.'],
      ['tuncay', 'Sen bu işi zorlaştırıyorsun. Biliyorsun değil mi? Ben zor işleri severim ama zorlaştıranları sevmem.'],
      ['tuncay', 'Bak, hukuk açık. Üçte iki imza tamamlanırsa, imza vermeyenin payı için teklif yapılır. Kabul etmezse açık artırma. Bakanlık satar. Önce diğer maliklere, sonra bize. Biliyorsun bunu, avukatın söylemiştir.'],
      [N, 'İpek söylemişti. Ama İpek “hemen olmaz” demişti. “Süreç var, değerleme var.” Tuncay Bey sürecin sonunu anlatıyor, başını atlıyor.'],
      ['tuncay', 'Doğan Bey’le konuştum dün. Antalya’da. Çok anlayışlı bir adam. Dairesini bana satıyor. Peşin. O zaman benim iki dairem olur. Hayriye Hanım’ın da iki dairesi var biliyorsun. Hesap yap.'],
      [N, 'Cumartesi Doğan Bey sana “SEN NE DERSEN” yazmıştı. Pazar Tuncay Bey’e “peşin” mi demiş? Antalya’da portakallar hızlı olgunlaşıyor.', 'g5_dogan_vekil'],
      [N, 'Cumartesi Doğan Bey’e “önce dinle” demiştin. Dinlemiş. Yalnız yanlış adamı.', 'g5_dogan_dinler'],
      [N, 'Hesap yapıyorsun. Tuncer: 2 ve 6. Necati: 1. Bu üç. Teyzenin iki oyu gelirse beş. Sen, Gülşen, Haldun; hiçbiriniz gerekmiyorsunuz. Tuncay Bey bütün binayı iki kapıdan geçirebilir.']],
      next: 'g6kanit' },

    // Mini oyun (kanıt): Tuncay Bey’in hesabını neyle bozarsın?
    g6kanit: { set: 'resmi_daire', mood: 'gergin', on: ['tuncay'], lines: [
      ['tuncay', 'Hesap yaptın mı? Yaptın. Yüzünden belli. Beş eder.'],
      [N, 'Tuncay Bey dosyasını koltuğunun altından çıkarıp dizine vuruyor. Her vuruşta bir oy sayıyor gibi. Cebinde ne var?']],
      ipucu: 'Onun hesabı tapuya dayanıyor. Tapuyu ona gösterirsen hesabını doğrularsın. Teyzenin oyunu tapu değil, hafıza belirler.',
      oyun: { tur: 'kanit', kim: 'tuncay', soru: 'Tuncay Bey’e ne gösteriyorsun?', esyalar: [
        { id: 's1971', delil: 's1971', sonuc: 'dogru', tepki: '“Üç daire dendi, iki verildi. Ortak alana gitti dendi. Teyze bu oyunu elli beş yıl önce gördü.” Tuncay Bey dosyayı dizine vurmayı bırakıyor.' },
        { id: 'bahce', delil: 'bahcelievler', sonuc: 'dogru', tepki: '“Melek Teyze’nin sesi cumartesi bütün bahçede dolaştı. Teyze de dinledi. Baldızınızın dördüncü katını.” Tuncay Bey bir an pencereye bakıyor.' },
        { id: 'tapu', delil: 'tapu7', sonuc: 'yanlis', tepki: 'Tapu kaydını gösteriyorsun. 3 ve 7, aynı isim. Tuncay Bey gülümsüyor: “Ben de okudum. İki oy. Benim hesabım tam olarak bu.”' },
        { id: 'pogaca', ad: 'Cebindeki poğaça', t: 'Baran pazar sabahı kapına bıraktı. Biri hâlâ cebinde.', sonuc: 'komik', tepki: 'Poğaça elinde. Tuncay Bey bakıyor. Yüzünden bir şey geçiyor. “Fazla tereyağı” diyor. “Hep fazla koyar.”' }],
        sonucMetni: { dogru: 'Tuncay Bey hesap yapmayı bırakıyor. İlk kez başka birinin hesabını dinliyor.', yanlis: 'Tuncay Bey dosyasını koltuğunun altına geri sıkıştırıyor. Hesabı sende de doğru çıktı.', komik: 'Poğaçayı cebine geri koyuyorsun. Tuncay Bey’in gözü bir saniye cebinde kalıyor.' } },
      choices: [
        { t: 'Tuncay Bey’in hesabını bozdun.', to: 'g6kanit_iyi', sonuc: 'dogru', set: 'g6_hesap_bozuk', adim: 'd6_noter.hesap' },
        { t: 'Tuncay Bey’in hesabı tuttu.', to: 'g6kanit_kotu', set: 'g6_hesap_tam' }] },

    g6kanit_iyi: { set: 'resmi_daire', mood: 'gergin', on: ['tuncay'], lines: [
      ['tuncay', 'Hafıza. Hafıza mahkemede geçmez.'],
      [N, 'Ama sesi bir ton düşük. Noterlikte herkes bilir: bir şey mahkemede geçmezse, önce kahvede geçer.']],
      next: 'f3c' },

    g6kanit_kotu: { set: 'resmi_daire', mood: 'gergin', on: ['tuncay'], lines: [
      ['tuncay', 'Gördün mü? Rakamlar yalan söylemez. İnsanlar söyler.'],
      [N, 'Tuncay Bey kravatını üçüncü kez düzeltiyor. Bu sefer gülümseyerek.']],
      next: 'f3c' },

    f3c: { set: 'resmi_daire', mood: 'gergin', on: ['tuncay'], lines: [
      [N, 'Ve 5 numara. Hissenin yarısı onda olursa, senin oyun bile yarım kalır. Yarım oy ile yarım itiraz.', 'tulay_satti'],
      ['tuncay', 'Ben sana bir dostluk teklif ettim. Güneye bakan daire. Hâlâ masada. Ama masa sonsuza kadar kurulu kalmaz.'],
      [N, 'Gece kapında “Düşüneyim” demiştin ve kayıt almıştın. Tuncay Bey bunu bilmiyor. Telefonunda iki dakika kırk saniye, aynı teklif.', 'rusvet_kayit'],
      [N, 'Gece kapını yüzüne kapatmıştın. Tuncay Bey bunu unutmamış. Bu koridorda o kapının sesi hâlâ yankılanıyor.', 'rusvet_kapi'],
      [N, 'Dosya dolaplarından birinin üstünde bir etiket: “Kentsel Dönüşüm 2024-2026.” Dolap tıka basa dolu. Kapağı kapanmıyor. Bu şehirde imzalar dolaplara sığmıyor artık.'],
      [N, 'Koridorun ucunda bir kapı açılıyor. Noter Bey çıkıyor, ikinize bakıyor, “Burası noterlik beyler, pazarlık yeri değil” deyip geçiyor. Tuncay Bey ona da gülümsüyor. Sana dönünce gülümseme siliniyor.']],
      ipucu: 'Müteahhit ilk kez açık açık tehdit etti. Nasıl karşılık verdiğin, onun sana karşı bundan sonra hangi silahı kullanacağını belirler.',
      choices: [
        { t: '“Hesabı ben de yaptım Tuncay Bey. Teyzenin oyu sizin cebinizde değil.”', to: 'f4', set: 'tehdit_hesap', guven: { komsu: 1 }, toast: 'Tuncay Bey: “Göreceğiz.” Ve gitti.' },
        { t: 'Telefonu çıkar, ekranı ona göster: kırmızı nokta yanıyor', to: 'f4', set: 'tehdit_kayit', toast: 'Tuncay Bey ekrana baktı. Bir adım geri çekildi. İlk kez.' },
        { t: 'Cevap verme; ablanın yanına git', to: 'f4', set: 'tehdit_sus', guven: { tulay: 1 }, toast: 'Tuncay Bey arkandan bir şey söyledi. Duymadın. Duymak istemedin.' }] },

    f4: { set: 'kafe', mood: 'kafe', on: ['tulay'], lines: [
      [N, 'Ablanın önüne geçiyorsun. Hakan duruyor. Ablan elini sırtına koyuyor. On beş yaşındayken, baban gittiği gece, ablan da böyle yapmıştı. Sen yedi yaşındaydın. Şimdi sıra sende.', 'koridor_abla'],
      [N, 'Geri çekiliyorsun. Ablan Hakan’la konuşuyor. Kısa, net, bir muhasebeci gibi. “Evden eşyalarımı Sezin Hanım aldıracak. Arabanı al. Borç senin.” Hakan dinliyor. Hiç dinlemediği kadar.', 'koridor_birak'],
      [N, 'Hakan’ı kenara çekiyorsun. Noterliğin altındaki büfede iki çay. Hakan bir yudum alıp ağlıyor. Sessiz, utanmış. “Galeri” diyor. “Galeri gidince her şey gitti.” Sen dinliyorsun. Hakan da insanmış.', 'koridor_hakan'],
      [N, 'Öğlen bir. Ablanla bir kafede. Noterliğin karşı köşesinde, cam önünde. Ablan latte sipariş ediyor. Bu sefer geri çağırmıyor. Latte geliyor. İçiyor.'],
      ['tulay', 'On beş yıl. On beş yıl kahvemi bile o seçti. Bugün latte içiyorum. İnanmıyorum.'],
      [N, 'Ablan gülüyor. Gülerken ağlıyor. Peçete arıyor, bulamıyor. Annenin çantasında hep peçete olurdu. Senin cebinden bir peçete çıkıyor; annenin alışkanlığı sende de kalmış.'],
      ['tulay', 'Annemle son pazar. Kırk dakika. Ona söyledim. Boşanmak istiyorum dedim. Annem hiç şaşırmadı. Biliyordu. Hep bilirdi.'],
      ['tulay', 'Bir tek şunu dedi: “Evi satma demeyeceğim. Ama kardeşine sor. Ne yaparsan yap, ona sor. O sana hiç sormaz, sen ona sor.”'],
      [N, 'Kardeşine sor. Annen ablana bunu söylemiş, son pazar. On dört ay ablan sana bir şey sormadı. Bugün, noterde, ilk kez sordu.'],
      [N, 'Ablan peçeteyi katlıyor. Dörde. Sekize. Kafenin penceresinden noterlik görünüyor. Kapıdan Tuncay Bey çıkıyor, arabasına biniyor; telefonda biriyle konuşuyor, kızgın.'],
      [N, 'Koridorda 1971’i duyunca hesabını bırakmıştı. Şimdi arabada başka bir hesabı kimseye anlatıyor. Eli havada, durmadan.', 'g6_hesap_bozuk'],
      [N, 'Koridorda hesabı tutmuştu. Ama yine de kızgın. Tutan hesaplar da bazen birini kızdırır.', 'g6_hesap_tam'],
      ['tulay', 'Annem bir şey daha dedi. “Dikiş makinesini Tülay alsın. Çünkü o hep bir şeyleri dikmek ister. Sökemiyorsa dikmek ister.” Ne demek istedi, hâlâ bilmiyorum.'],
      [N, 'Kafede bir saat. Ablanın lattesi bitiyor, bir tane daha istiyor. Garson gülüyor. “Bugün özel bir gün mü?” “Evet” diyor ablan. “Bugün özel bir gün.” Doğum günü değil. Ama bir doğum.']],
      next: 'g6sira' },

    // Mini oyun (sıra): Sezin Hanım dilekçe için sabahı saat saat istiyor.
    g6sira: { set: 'kafe', mood: 'kafe', on: ['tulay'], lines: [
      [N, 'Ablanın telefonuna bir mesaj düşüyor. Avukat Sezin Ateş: “Bu sabahı saat saat yazın. Dilekçeye lazım. Hesap numarası anı özellikle.”'],
      ['tulay', 'Sen yaz. Benim elim titriyor. Sen altyazıcısın, sen her şeyi sırayla duyarsın.']],
      ipucu: 'Önce salon, sonra koridor, sonra masa. Hesap numarası masada okundu; Hakan’ın sorusu ondan sonra koridorda geldi.',
      oyun: { tur: 'sira', soru: 'Sezin Hanım için sabahı sırayla yaz.', hata: 3, kartlar: [
        'Bekleme salonu: Hakan üçüncü bardak suyu içiyor.',
        'Koridor: ablan “Boşanıyorum” diyor.',
        'Noter Bey hesap numarasını okuyor: Hakan’ın.',
        'Ablan altın uçlu kalemi tutuyor, yazmıyor.',
        'Koridorda Hakan: “Ne zamandan beri?”',
        'Öğlen bir: kafede latte.'] },
      choices: [
        { t: 'Sabahı dakikası dakikasına yazdın.', to: 'g6sira_iyi', sonuc: 'dogru', set: 'g6_tablo_dogru', adim: 'd6_noter.tablo' },
        { t: 'Peçetede saatler birbirine girdi.', to: 'g6sira_kotu', set: 'g6_tablo_karisik' }] },

    g6sira_iyi: { set: 'kafe', mood: 'kafe', on: ['tulay'], lines: [
      ['tulay', 'Altyazıcı dedim ya. Bir de bunu dizi gibi yazmışsın. “Ne zamandan beri?” Tırnak bile koymuşsun.'],
      [N, 'Ablan fotoğrafını çekip gönderiyor. Peçeteyi katlayıp çantasına, zarfın yanına koyuyor.']],
      next: 'f4b' },

    g6sira_kotu: { set: 'kafe', mood: 'kafe', on: ['tulay'], lines: [
      ['tulay', 'Dur. Hesap numarası koridordan önceydi. Ver şunu. Ben düzeltirim, ben muhasebeciyim.'],
      [N, 'Ablan peçetedeki okları çiziyor, yeniden yazıyor. Eli titremiyor artık. Düzeltmek ona iyi geliyor.']],
      next: 'f4b' },

    f4b: { set: 'kafe', mood: 'kafe', on: ['tulay'], lines: [
      [N, 'Ablanın telefonu masada titriyor. Hakan. Ablan reddediyor. Tekrar titriyor. Hakan. Reddediyor. Üçüncüde telefonu sessize alıyor. Gülşen’in grubu sessize alışı gibi değil; bir kapıyı kapatır gibi.'],
      [N, 'Annenin çantasındaki peçeteleri ablan hatırlıyor: “Hep bir paket peçete, bir paket kolonyalı mendil, bir de nane şekeri.” Sen ekliyorsun: “Bir de bir tükenmez kalem. Mavi.” Ablan: “Fatura kontrol etmek için.” İkiniz aynı anda gülüyorsunuz.'],
      [N, '“Göreceğiz” demişti Tuncay Bey. Kafenin camından onun arabasının gidişini izliyorsun. Göreceğiz. Bir müteahhidin en kısa sözleşmesi.', 'tehdit_hesap'],
      [N, 'Telefondaki kırmızı noktayı gördüğünde Tuncay Bey bir adım geri çekilmişti. Bir müteahhidin geri adımı. Kafede bunu ablana anlatıyorsun. Ablan “Aferin” diyor. Ablan hayatında sana iki kez aferin dedi.', 'tehdit_kayit'],
      [N, 'Ablanın yanına gitmiştin, Tuncay Bey’i koridorda bırakıp. Ablan bunu fark etmişti. Kafede latte içerken “Beni seçtin” diyor. “Bir müteahhit yerine.” Gülüyor ama ciddi.', 'tehdit_sus'],
      [N, 'Sökemiyorsa dikmek ister. Ablanın tabloları. Ablanın listeleri. Ablanın her şeyi kontrol etme hâli. Annen bunu bir dikiş makinesiyle anlatmış.']],
      ipucu: 'Ablan sana annenin son sözünü verdi. Karşılığında ne verdiğin, ablanın bu şehirde bir sonraki gecesini nerede geçireceğini belirler.',
      choices: [
        { t: '“Dikiş makinesi senin. Bu akşam gel, al. Annemin evinden.”', to: 'f5', set: 'abla_makine', guven: { tulay: 1 }, toast: 'Ablan peçeteyi bıraktı. “Bu akşam” dedi.' },
        { t: '“Ankara’ya dönme hemen. Birkaç gün bende kal.”', to: 'f5', set: 'abla_kal', guven: { tulay: 1 }, toast: 'Ablan: “Kanepen yamukmuş diyorlar.” Gülşen anlatmış.' },
        { t: '“Gel, bir tablo yapalım. İkimiz. Hayatın tablosu.”', to: 'f5', set: 'abla_tablo', toast: 'Ablan peçeteye ilk satırı çizdi: Gelir. Gider. Ben.' }] },

    f5: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['baran'], lines: [
      [N, '“Bu akşam” diyor ablan. “Gelip alırım.” Sonra ekliyor: “Ama bir gece kalırım. Makineyle aynı evde son gece.”', 'abla_makine'],
      [N, '“Kanepen yamukmuş” diyor ablan. Gülşen anlatmış; Gülşen herkese her şeyi anlatır. “Kalırım ama yatakta yatarım, sen kanepede.” Ablan hâlâ ablan.', 'abla_kal'],
      [N, 'Ablan peçetenin üstüne bir tablo çiziyor. Üç sütun. Gelir. Gider. Ben. “Ben” sütunu boş. “Buraya ne yazacağım?” diyor. “Bilmiyorum” diyorsun. “Ama boş olması iyi.”', 'abla_tablo'],
      [N, 'Öğleden sonra dört. Üsküdar’dan Kuzguncuk’a. Baran mesaj atmıştı: “Bir ev var. Arkadaşımın teyzesinin. Bakalım mı? Kira yardımı yetmez ama bakmak bedava.”'],
      [N, 'Kuzguncuk. Ahşap evler, dar sokak, sonda deniz. Feriköy’ün tozundan sonra burası başka bir şehir gibi. Bir kedi kaldırımda uyuyor. Muhtar’dan daha şişman.'],
      [N, 'Ev küçük. İki oda, bir mutfak, arka tarafta minicik bir bahçe. Bahçede bir incir ağacı. Duvarlar eğri, tavan alçak, ama ışık giriyor. Her yerden ışık giriyor.'],
      [N, 'Baran mutfağa giriyor. Fırını açıp içine bakıyor. Bir pastacı bir eve girdiğinde önce fırına bakar. “Eski ama sağlam” diyor. “Bu fırında ekmek olur.”']],
      next: 'g6ara' },

    // Mini oyun (ara): Baran fırına gömülünce evin dışı.
    g6ara: { set: 'kuzguncuk', mood: 'kuzguncuk', on: [], lines: [
      [N, 'Baran başını fırına sokmuş, contayı yokluyor. “Beş dakika” diyor. Fırının içinden sesi boğuk geliyor.'],
      [N, 'Dışarı çıkıyorsun. İçeriyi Baran’a bırak. Bir evin asıl huyu dışarıdan belli olur: çatısından, kapısından, duvar dibinden.']],
      ipucu: 'Akan bir ev saçağından, güvensiz bir ev kilidinden belli olur. Bir de kediye kapı açan ev, kediyi önceden bekler.',
      oyun: { tur: 'ara', soru: 'Baran fırından çıkmadan evin dışına bak.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'sacak', ad: 'Saçak', t: 'Oluk tertemiz. Biri her sonbahar yaprakları elle almış. Bu ev akıtmaz.' },
          { yer: 'kapi', ad: 'Ahşap kapı', t: 'Kilit yepyeni. Eski anahtar deliği macunla kapatılmış. Sabahattin Hoca anahtarları atamamış ama kilidi değiştirmiş.' },
          { yer: 'duvar', ad: 'Duvar dibi', t: 'Duvar dibinde bir kedi kabı, ağzına kadar su dolu. Ev sahibi kediye çoktan hazır.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Camda kendi yansıman. Arkanda deniz yok, denizin sesi var.' },
          { yer: 'zemin', ad: 'Toprak zemin', bos: true, t: 'Ayağının altında ezilmiş bir incir. Ayakkabın artık Kuzguncuk kokuyor.' }],
        sonucMetni: { tamam: 'İçeriden Baran sesleniyor: “Conta sağlam!” Sen de dışarıdan bağırıyorsun: “Oluk da!”', eksik: 'İçeriden Baran sesleniyor: “Conta sağlam!” Sen ayakkabındaki inciri siliyorsun.' } },
      choices: [
        { t: 'Evin dışını da gördün.', to: 'g6ara_iyi', sonuc: 'tamam', set: 'g6_ev_saglam', adim: 'd6_yan.ev' },
        { t: 'Evin dışına doğru dürüst bakamadın.', to: 'g6ara_kotu', set: 'g6_ev_bakilmadi' }] },

    g6ara_iyi: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['baran'], lines: [
      ['baran', 'Dışarı mı baktın? Ben hep içeri bakarım. Fırın, tezgâh, un. İkimiz bir ev ederiz galiba.'],
      [N, 'Baran ellerindeki isi önlüğüne değil pantolonuna siliyor. Önlüğünü pastanede bırakmış.']],
      next: 'f5b' },

    g6ara_kotu: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['baran'], lines: [
      ['baran', 'İncire mi bastın? Kuzguncuk’a hoş geldin. Herkes ilk gün basar.'],
      [N, 'Baran fırının kapağını kapatıyor. Menteşe gıcırdıyor. Sen evin dışında ne olduğunu hâlâ bilmiyorsun.']],
      next: 'f5b' },

    f5b: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['baran'], lines: [
      [N, 'Ev sahibi kapıda: yaşlı bir adam, emekli öğretmen. “Kentsel dönüşümden misiniz?” diye soruyor. Baran “Evet” diyor. Adam “Ben de oradan geldim” diyor. “Beş yıl önce. Burada kaldım. Binam bitmedi.”'],
      [N, 'Kira yazıyor bir kâğıda. Yüksek. Tuncay Bey’in kira yardımından fazla. Ama Murat Bey’in Bomonti’sinden az. Bir de adam “Kedi olabilir” diyor. Bu şehirde bu cümle bir hazine.'],
      [N, 'Emlakçıda Gülşen’le birlikte bir ev tutmayı konuşmuştunuz. “Kanepe benim” demişti. Şimdi bu evin salonunda bir kanepe yok, ama bir divan var. Gülşen sevmezdi. Sen seviyorsun.', 'kira_paylas'],
      [N, 'Baran bahçeye çıkıyor, incir ağacının altında duruyor. İki oda. Bir mutfak. Bir fırın. Sana bakıyor; söylemeden bir şey soruyor.'],
      ['baran', 'İki oda. Biri benim, biri senin. Yani… ev arkadaşı. Teklif değil. Sadece… hesap. Kira yarı yarıya. Fırın benim. Kahve senin. Sütlü.'],
      [N, 'Kuzguncuk’un sokaklarında bir bakkal, bir fırın, bir de eski bir berber. Berberin camında bir yazı: “Burası da riskli. Ama tıraş riskli değil.” İstanbul’da her mahalle aynı şakayı yapmış.'],
      [N, 'Baran yürürken arada durup ahşap evlerin pencerelerine bakıyor. “Annem bu evleri severdi” diyor. “Bir gün bir ahşap evde yaşarız derdi. Babam hep beton derdi.”'],
      [N, 'Ev sahibinin adı Sabahattin Hoca. Elinde tespih değil, bir anahtar destesi. On iki anahtar. “Hepsi eski evimin” diyor. “Atamadım. Kapıları yok artık. Ama anahtarlar var.”'],
      [N, 'Evin duvarında eski bir takvim asılı. Geçen yılın. Sabahattin Hoca indirmemiş. Takvimde bazı günlere kırmızı kalemle daire çizilmiş. “Torunlarımın gelişleri” diyor. Annenin takvimi gibi; başka bir evde, başka bir hafıza.'],
      ['baran', 'Bak, bu kapı kendiliğinden kapanıyor. Menteşe eğri. Sabah çıkarken kimse kapatmayı unutmaz. Benim gibi biri için ideal.'],
      [N, 'Mutfak penceresinden deniz görünmüyor. Ama denizin sesi geliyor. Bir vapur düdüğü. Baran “Bu bile yeter” diyor.'],
      [N, 'Baran “sütlü” derken gülüyor. Kafede sütlü kahve yüzünden tartışmıştınız. Bir yıllık bir tartışmanın ilk mutfağı burası olabilir.']],
      ipucu: 'İki oda, bir fırın, bir incir ağacı. Kiminle paylaştığın, yıkım ile anahtar arasındaki o uzun zamanı kiminle geçireceğini belirler.',
      choices: [
        { t: '“Ev arkadaşı. Tamam. Ama sütlü kahveye laf yok.”', to: 'f6', set: 'ev_baran', guven: { baran: 1 }, toast: 'Baran incir ağacının dalına tutundu. Dal sallandı.' },
        { t: '“Hayriye Teyze ne olacak? Muhtar? Üçüncü oda olsaydı…”', to: 'f6', set: 'ev_uclu', guven: { komsu: 1 }, toast: 'Baran güldü. “Teyze divanda yatmaz. Taburede uyur o.”' },
        { t: '“Ben tek yaşamalıyım bir süre. Annemin evinden sonra.”', to: 'f6', set: 'ev_yalniz', toast: 'Baran başını salladı. “Haklısın.” Ama sesi biraz düştü.' }] },

    f6: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['baran'], lines: [
      [N, 'Baran incir ağacının dalına tutunuyor. Dal sallanıyor, bir incir düşüyor. Baran yakalıyor. “Bu bir işaret” diyor. Sonra inciri ısırıyor. “Ham. Kötü bir işaret. Ama işaret.”', 'ev_baran'],
      [N, 'Baran gülüyor. “Teyze divanda yatmaz. Taburesinde uyur.” Sonra ciddileşiyor: “Ama haklısın. Teyze nereye gidecek? Kimse onu düşünmüyor. Biz düşünelim.”', 'ev_uclu'],
      [N, 'Baran başını sallıyor. “Haklısın.” Sesi biraz düşüyor. Sonra bahçenin kapısını açık tutuyor senin için. “Ama kahvaltıya gelirim. Fırın bende.”', 'ev_yalniz'],
      [N, 'Kuzguncuk iskelesi. Akşamüstü. Vapur gelmek üzere. Baran iki simit almış, birini sana uzatıyor. Martılar simidi senden daha çok istiyor.'],
      ['baran', 'Bir şey söyleyeceğim. Söyleme günüm bitmedi galiba. İzmir’den bir teklif var. Büyük bir otel. Pasta şefi. Ayda… burada kazandığımın üç katı.'],
      [N, 'Martı simidin yarısını kapıp gidiyor. Baran fark etmiyor. Yarım simit elinde.'],
      ['baran', 'Bir yıl önce gelseydi hemen giderdim. Ne binayı düşünürdüm, ne teyzeyi, ne… merdiveni. Şimdi düşünüyorum. Çok düşünüyorum.'],
      [N, 'Baran iki yıldır pastaneden yarım saat erken çıkıp kaldırımda oyalanıyormuş. Senin için. Şimdi İzmir bir vapur mesafesinde değil. Bir uçak, bir hayat mesafesinde.', 'flort_el'],
      [N, 'Kafede yanağını öpmüştün. Fincan devrilmişti. Şimdi iskelede Baran’ın elinde yarım bir simit ve bütün bir teklif var.', 'flort_yanak'],
      [N, 'Kafede “Önce bina, sonra biz” demiştin. Baran sıra beklemeyi bildiğini söylemişti. Şimdi sıra bir teklifle bozuluyor.', 'flort_bina'],
      ['baran', 'Ayın sonuna kadar cevap vermem lazım. Ayın sonu… sizin tahliye tarihine yakın bir yer. Tesadüf mü? Babam tesadüf sevmez. Ama bu tesadüf.'],
      [N, 'İskelenin yanında bir balıkçı, oltasını atıyor. Hiçbir şey çekmiyor. Ama sabırla bekliyor. Baran ona bakıyor. “Ben de böyleyim” diyor. “Bekliyorum. Ama ne beklediğimi bilmiyorum.”'],
      [N, 'Martılar vapurun etrafında dönüyor. Biri iskelenin direğine konuyor, ikinize bakıyor. Gözleri sarı. Muhtar gibi. Bu şehirde her hayvan bir şey biliyor gibi bakıyor.'],
      ['baran', 'Teyzeme söyledim. “Git” dedi. Sonra “Ama gitme” dedi. Sonra “Annen ne derdi bilmiyorum” dedi. Teyzem de bilmiyor. Ben de bilmiyorum.'],
      [N, 'Vapur yanaşıyor. Halat atılıyor. İnsanlar iniyor. Baran inenlerin yüzlerine bakıyor; hepsi bir yerden geliyor, bir yere gidiyor.']],
      ipucu: 'Baran bir teklifi sana söyledi, karar vermeden önce. Ne dediğin, ayın sonunda bu şehirde kimin kalacağını etkiler.',
      choices: [
        { t: '“Ne yapacaksın, sen söyle. Ben sonra söylerim.”', to: 'f7', set: 'izmir_sor', adim: 'd6_yan.baran', toast: 'Baran: “Bilmiyorum. Bilmediğimi sana söylemek bile yeni.”' },
        { t: '“Git. Böyle bir teklif bir kere gelir. Burası bekler.”', to: 'f7', set: 'izmir_git_de', guven: { baran: -1 }, toast: 'Baran simidin kalanını martıya attı. “Bekler mi?”' },
        { t: '“Kal. Burada bir binan var. Bir teyzen var. Bir merdiven var.”', to: 'f7', set: 'izmir_kal_de', guven: { baran: 1 }, toast: 'Baran vapura bindi. Sonra indi. “Yanlış vapur” dedi.' }] },

    f7: { set: 'apartman', mood: 'gergin', on: ['hayriye'], lines: [
      [N, '“Bilmiyorum” diyor Baran. “Bilmediğimi sana söylemek bile yeni. Bugüne kadar her şeyi bilerek yaptım. Babamdan kaçmayı bile.”', 'izmir_sor'],
      [N, '“Git” diyorsun. Baran simidin kalanını martıya atıyor. “Bekler mi?” diyor. “Burası bekler mi? Sen bekler misin?” Cevap vermiyorsun. Vapur kalkıyor.', 'izmir_git_de'],
      [N, '“Kal” diyorsun. Baran vapura biniyor. Sonra iniyor. “Yanlış vapur” diyor. Doğru vapur o. Ama Baran inmiş. Gülüyorsun. O da.', 'izmir_kal_de'],
      [N, 'Akşam yedi. Feriköy. Apartmanın kapısında bir kâğıt. Beyaz değil bu sefer. Sarı. Belediye logolu, kırmızı mühürlü.'],
      [N, '“Tahliye Tebligatı. Riskli yapı olarak tespit edilen binanızın altmış gün içinde boşaltılması gerekmektedir. Süre sonunda elektrik, su ve doğalgaz hizmetleri durdurulacaktır.”'],
      [N, 'Altmış gün. Her kapıda bir tane. 1, 2, 3, 4, 5, 6, 7. 6 numaranın kapısındaki tebligat bile asılmış; Tuncer Yapı kendine tebligat almış.'],
      [N, 'Birinci kat sahanlığı. Hayriye Teyze taburesinde. Tebligat elinde. Okuyamıyor; gözlüğü içeride. Ama okumasına gerek yok. Sarı kâğıdın ne olduğunu biliyor.'],
      ['hayriye', 'Altmış gün mü yazıyor? Ben bu binada elli beş yıldır oturuyorum. Altmış gün. Bir gün için bir yıl. Hesap tutmuyor.'],
      [N, 'Muhtar sarı kâğıdı kokluyor. Teyze kâğıdı katlayıp taburenin altına koyuyor. Sanki üstüne oturunca kaybolacakmış gibi.'],
      [N, 'Yukarıdan Gülşen iniyor, elinde kendi tebligatı. Saçı bugün kahverengi. Doğal rengi. Gülşen’in doğal saç rengini ilk kez görüyorsun. Bir yas gibi.'],
      [N, 'Necati Bey kapısını açıyor. Elinde tebligat ve yönetim defteri. Defteri açıp tarihi yazıyor. Sonra altını çiziyor. Bir kez. Sadece bir kez. Yorgun.'],
      [N, 'Bahçede teyzeye kooperatiften bahsetmiştin. Necati Bey defterinde hesap yapmıştı. Altmış gün. Bir kooperatif altmış günde kurulur mu?', 'kooperatif_fikri'],
      [N, 'Haldun taksiyle geliyor, kapının önünde frene basıyor. Tebligatı görüyor. Taksiden inmiyor. Camı açıp uzun uzun bakıyor. Sonra motoru kapatıyor ve öyle oturuyor, direksiyonun başında.'],
      [N, '2 numaranın öğrencileri kapıdan çıkıyor. Biri tebligatın fotoğrafını çekiyor, “Ev sahibine atayım” diyor. Ev sahibi Doğan Bey. Antalya’da. Büyük harflerle cevap verecek.'],
      [N, 'Teyzenin yanında, tebligatın altında, Tuncay Bey’in sabahki sepeti hâlâ duruyor. Lokum kutusu açılmamış. Kedi maması açılmış. Muhtar kendi kararını vermiş.'],
      [N, 'Necati Bey’in kapısında da tebligat. Altına kurşun kalemle biri bir şey yazmış: “Yönetici de riskli.” Kim yazdı? Öğrenciler mi? Gülşen mi? Necati Bey kâğıda bakıyor, silmiyor.'],
      [N, 'Haldun sonunda taksiden iniyor. Tebligatı kapıdan alıyor, katlıyor, cebine koyuyor. “Bunu çerçeveletirim” diyor. “Yirmi iki yılın son kâğıdı.” Kimse gülmüyor. Haldun da gülmüyor; ilk kez espri yapmıyor.'],
      [N, 'Bütün bina sahanlıkta. Herkesin elinde sarı bir kâğıt. Kimse konuşmuyor. Bir şey yapılması lazım ama ne?']],
      ipucu: 'Altmış gün başladı. İlk kime gittiğin, binanın bu son iki ayı nasıl geçireceğini belirler.',
      choices: [
        { t: 'Teyzenin yanına çök: “Gözlüğünü getireyim teyze. Birlikte okuyalım.”', to: 'f8', set: 'tebligat_teyze', guven: { komsu: 1 }, adim: 'd6_yan.teyze', toast: 'Teyze gözlüğü taktı. Okudu. Sonra gözlüğü çıkardı.' },
        { t: 'Gruba yaz: “Herkes yarın akşam bahçeye. Altmış günü planlayalım.”', to: 'f8', set: 'tebligat_grup', guven: { komsu: 1 }, toast: 'Doğan Bey: “BEN DE GELİYORUM.” Kimse ciddiye almadı.' },
        { t: 'İpek’i ara: “Tebligat geldi. Neyi durdurabiliriz?”', to: 'f8', set: 'tebligat_ipek', toast: 'İpek: “Tebligatı durduramayız. Ama imzaları durdurabiliriz.”' }] },

    f8: { set: 'apartman', mood: 'apartman', on: ['hayriye', 'gulsen', 'necati'], lines: [
      [N, 'Gözlüğü getiriyorsun. Teyze takıyor. Okuyor, dudakları kıpırdıyor. Sonra gözlüğü çıkarıyor. “Babam da böyle bir kâğıt okumuştu” diyor. “Yıkım değil, teslim. Mutluydu. Ben ağlamıştım. Şimdi tersi.”', 'tebligat_teyze'],
      [N, 'Gruba yazıyorsun. Gülşen kalp atıyor. Haldun artı bir. Necati Bey “Katılıyorum” yazıyor, büyük harf kullanmadan. Doğan Bey: “BEN DE GELİYORUM.” Kimse ciddiye almıyor.', 'tebligat_grup'],
      ['ipek', 'Tebligatı durduramayız. Riskli yapı kesinleşmiş. Ama imzaları durdurabiliriz. Kimse altmış gün baskısıyla kötü bir sözleşme imzalamasın. Bu sürenin asıl amacı o: korkutmak.', 'tebligat_ipek'],
      [N, 'Belediyeden aldığın kira yardımı formları çantanda. Yedi sayfa. Malikler için ayrı, kiracılar için ayrı. İki tane fazla almıştın; biri Baran’a, biri öğrencilere.', 'belediye_kira'],
      [N, 'Formlar. Devletin kira yardımı. İpek demişti: başvurmayan alamaz. Kimse başvurmamış. Kimse bilmiyor.'],
      [N, 'Teyze formlara bakıyor. “Ben bunları dolduramam” diyor. “Yazım güzel ama gözüm görmüyor.” Gülşen “Ben doldururum” diyor. “Benim yazım kötü ama gözüm görüyor.”'],
      [N, 'Necati Bey formların yarısını alıyor. “Ben bankacıyım” diyor. “Form benim işim.” Kırk yıl önceki gibi. Kravatsız ama yönetici gibi.'],
      [N, 'Necati Bey defteri bırakmıştı, istifa ediyordu. Şimdi bir form tutarken eli titremiyor. İstifa bir defteri bırakmak; yardım, bir kalemi almak.', 'necati_istifa_kabul'],
      [N, 'Necati Bey bu sefer “bizim için” demişti. Şimdi formu alırken sana bakıyor. Bu ilk iş, diyor bakışı.', 'necati_kal'],
      [N, 'Seçim yapalım demiştin. Necati Bey formu uzatırken gülüyor: “Seçim kampanyan bu mu? Form doldurmak?” “Evet” diyorsun. “İyi kampanya” diyor.', 'secim_oner'],
      [N, 'Sahanlıkta bir masa yok. Merdiven var. Herkes bir basamağa oturuyor. Teyze taburesinde. Formlar dizlerin üstünde. Kalem az, insan çok.'],
      [N, 'Merdivenin ışığı otuz saniyede bir sönüyor. Bu gece her söndüğünde biri düğmeye basıyor. Bazen Gülşen, bazen Necati Bey, bazen öğrencilerden biri. Bina ilk kez ışığı birlikte yakıyor.'],
      [N, 'Gülşen formdaki “meslek” kutusuna “kuaför” yazıyor, sonra siliyor, “güzellik uzmanı” yazıyor. Haldun okuyup gülüyor. Gülşen kalemi ona fırlatıyor. Kalem Haldun’un bıyığına çarpıyor. Herkes gülüyor.'],
      [N, 'Formun bir kutusu: “Taşınılacak adres.” Kimse yazmıyor. Kimsenin yazacak bir adresi yok. Kutular boş kalıyor. Bir binanın bütün geleceği boş bir kutuda.'],
      [N, 'Kuzguncuk’taki evin oluğu temizdi, kilidi yeniydi, duvar dibinde bir kedi kabı vardı. Kalemin ucu boş kutunun üstünde bir an duruyor.', 'g6_ev_saglam'],
      [N, 'Kuzguncuk’taki evin içini Baran gördü, dışını kimse görmedi. Kalemin ucu boş kutunun üstünde bekliyor, bir şey yazmıyor.', 'g6_ev_bakilmadi'],
      [N, 'Teyze “Benim adresim burası” diyor. “Başka adres yazmam.” Gülşen kutuya “Hayriye Teyze’nin kalbi” yazmak istiyor, Necati Bey izin vermiyor. “Resmi belge bu” diyor. Sonra kendisi gülüyor.'],
      [N, 'Bir sorun var. Formu doldurmak için tapu, kimlik, ikametgâh lazım. Bir de kiracılar için kira sözleşmesi. Baran’ın kira sözleşmesi Hayriye Teyze ile. Ve teyze iki yıldır kimseye göstermedi.']],
      ipucu: 'Formlar az, insan çok, zaman sınırlı. Kime öncelik verdiğin, kimin kirasını devletin ödeyeceğini belirler.',
      choices: [
        { t: '“Herkesinkini birlikte dolduralım. Bu gece. Kimse eksik kalmasın.”', to: 'f9', set: 'form_herkes', guven: { komsu: 1 }, adim: 'd6_noter.form', toast: 'Gece ikiye kadar merdivende. Kırk dokuz imza, yedi fotokopi, bir şişe kolonya.' },
        { t: '“Önce kiracılar. Baran ve öğrenciler. Onları kimse düşünmüyor.”', to: 'f9', set: 'form_kiraci', guven: { baran: 1 }, adim: 'd6_noter.form', toast: 'Teyze kira sözleşmesini sandıktan çıkardı. “Al” dedi. “Artık sır değil.”' },
        { t: '“Ben kendiminkini dolduruyorum. Herkes kendininkini.”', to: 'f9', set: 'form_kendin', toast: 'Herkes kendi kapısına döndü. Merdiven boşaldı.' }] },

    f9: { set: 'apartman', mood: 'gece', son: true, on: ['tulay?abla_kal'], lines: [
      [N, 'Gece ikiye kadar merdivende. Kırk dokuz imza, yedi fotokopi, bir şişe kolonya. Teyze her imzadan sonra herkesin eline kolonya döküyor. Bir bayram gibi. Yıkım bayramı.', 'form_herkes'],
      [N, 'Teyze sandıktan kira sözleşmesini çıkarıyor. Elle yazılmış, tek sayfa. “Kiracı: Baran Tuncer. Kira: Nevin’in hatırına.” Rakam değil, bir isim yazıyor. Teyze “Al” diyor. “Artık sır değil.”', 'form_kiraci'],
      [N, 'Herkes kendi kapısına dönüyor. Merdiven boşalıyor. Sen formunu dolduruyorsun, mutfakta, tek başına. Annenin takviminin altında. Aşağıdan teyzenin televizyonu, yalnız.', 'form_kendin'],
      [N, 'Ablan akşam dikiş makinesini almaya gelmişti. Makineyi alamıyor; ağır. Bu gece kalıyor. Makineyle aynı odada uyuyor. Sabah götürecek. Belki.', 'abla_makine'],
      [N, 'Ablan kanepende değil, annenin yatağında uyuyor. On dört aydır kimse o odaya girmedi. Bu gece ablan girdi. Kapıyı aralık bırakıyor. Annen gibi.', 'abla_kal'],
      [N, 'Ablanın tablosu buzdolabında, mıknatısla. Peçeteye çizilmiş. Gelir. Gider. Ben. “Ben” sütununa bu gece bir şey yazılmış: “Latte.”', 'abla_tablo'],
      [N, 'Hisse artık senin; yirmi dört senetle. Annenin evinin tamamı artık sende. Ama yirmi dört ay boyunca ablana borçlusun. Bir altyazıcı için uzun bir dizi.', 'tulay_sana'],
      [N, 'Hisse ablanda kaldı. Satılmadı. Ama ablanın boşanması bitince ne olacağı belli değil. Annenin evi bir duraksamada; bir virgülde.', 'tulay_bekledi'],
      [N, 'Annenin evinin yarısı Tuncer Yapı’nın. Karşı kapın zaten onun. Şimdi kendi kapın da yarısıyla onun. Bu binada senin oyun artık yarım.', 'tulay_satti'],
      [N, 'Ablandan bir mesaj: “Sezin Hanım peçeteyi okudu. Dakikası dakikasına dedi. Annemin çocuğusun.”', 'g6_tablo_dogru'],
      [N, 'Ablandan bir mesaj: “Sezin Hanım saatleri bir daha sordu. Ben düzelttim. Sen altyazıcısın, muhasebeci değil.”', 'g6_tablo_karisik'],
      [N, 'Gece ikiyi on geçe. Sokak kapısı. Bir zil, uzun. Bu saatte kim? Baran işte. Teyze uyuyor. Necati Bey uyuyor.'],
      [N, 'Merdivenden aşağı bakıyorsun. Kapının camının arkasında bir gölge. Şapkalı. Elinde bir valiz. Valizin üstünde bir file dolusu portakal.'],
      [N, 'Kapıyı aşağıdan Necati Bey açıyor, pijamalı. Gölge içeri giriyor. Şapka, portakal, valiz. Ve o ses, büyük harflerle:'],
      ['dogan', 'BEN GELDİM ARKADAŞLAR! SÜRPRİZ!'],
      [N, 'Doğan Bey. Antalya’dan. Gece ikide. 2019’dan beri ilk kez. Necati Bey ağzı açık bakıyor. Doğan Bey portakal filesini ona veriyor.'],
      [N, 'Doğan Bey içeri girerken basamaklara bakıyor. Üçüncü basamaktaki oyuk. “Hâlâ duruyor!” diye bağırıyor. “Necati, kırk yıldır bütçe yok mu şuna?” Necati Bey pijamasıyla, cevap veremiyor.'],
      [N, 'Doğan Bey’in valizinde bir de çerçeve. Eski bir fotoğraf: Nilüfer Apartmanı, 1972, yeni boyanmış. Önünde gençler. Biri Doğan Bey. Biri Necati Bey, siyah saçlı. Biri Hayriye Teyze, yirmilerinde, elinde bir makas.'],
      ['dogan', 'Necati! Tuncay Bey aradı beni. Dairemi satın almak istiyor, peşin. Yarın imzalıyoruz! Ben de dedim gelip bir son kez göreyim binayı!'],
      [N, 'Cumartesi sana “SEN NE DERSEN” yazmıştı. Gece ikide, sana sormadan, “imzalıyoruz” diyor.', 'g5_dogan_vekil'],
      [N, 'Cumartesi “önce dinlerim” demişti. Tuncay Bey’i dinlemiş. Şimdi merdivende, portakal filesinin arkasından, bir de seni dinleyecek mi?', 'g5_dogan_dinler']],
      gelecek: 'Doğan Bey satarsa Tuncer Yapı’nın elinde iki daire olacak. Beşinci imzaya giden yol kısalıyor. Ve sabah Doğan Bey, Hayriye Teyze’nin kapısını çalıyor: “Hayriye Abla, sen beni hatırlıyor musun?”' }
  }
};
