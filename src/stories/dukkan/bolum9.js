import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 9: "Kırk Yıllık Ortak"
// 2026-12 yeniden yazım; bu bölüme ilk kez görev ve mini oyunlar eklendi (g9sira, g9sohbet). Kanon: docs/DUKKAN_KANON.md
// Mekânlar: apartman (Bomonti), sokak, kafe, resmi_daire (noter).
// KARAKTERLER: riza, hikmet, cansu, melis, emre, anne, tuncay, sevgul, kerem.
// Okunan önceki bayraklar: k8_cansu_guven / k8_cansu_guvenme, k7_kavanoz_ortak / borc / red, k6_yardim_kabul / k6_yardim_red,
//   k4_riza_anlat, g8_muhur, ozan_dinle, k2_emre_al, k8_plaza_dusun.
// Büyük kararlar: k9_ifsa_yayin / k9_ifsa_avukat / k9_ifsa_hikmet (i1), k9_kampanya_tuncay / anne / mahalle / yok (i2).
// Sonraki bölümlerin okuduğu küçük bayraklar: gece_melis / gece_kerem / gece_riza.

export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  gorevler: [
    { id: 'd9_imza', ad: 'Islak imza', alt: 'Hikmet Bey kapıyı açtı. Noter randevusu yarın. Peşinat için son bir tur kaldı.',
      adimlar: [{ id: 'hikmet', ad: 'İki ortağı aynı masaya oturt' }, { id: 'noter', ad: 'Noterin evrakını eksiksiz hazırla' }, { id: 'gece', ad: 'Son gece Hikmet Bey’in mesajına cevap ver' }], gerek: 2,
      odul: { guven: { riza: +1 }, not: 'Rıza Dayı sana daha çok güveniyor · sezon ipucu: TostLab son bir hamle yapacak; adliyede tanık lazım olabilir.' } }],
  onceki: [
    ['Gece festivalinde elektrikler kesildi. Rıza Dayı hastane önlüğüyle geldi.'],
    ['Cansu’ya güvendin. Bütün mesajları sana gönderdi.', 'k8_cansu_guven'],
    ['Cansu’nun mesajlarını aldın ama ona güvenmedin.', 'k8_cansu_guvenme'],
    ['Ozan’ın anahtarını aldın. Elektriği haber veren oydu.', 'ozan_dinle'],
    ['Gaz vanasının mührü kesilmişti. Fotoğrafını çektin.', 'g8_muhur'],
    ['Rıza Dayı kırk yıl sonra Hikmet Bey’in kapısını çalmaya karar verdi.']],
  nodes: {
    g9soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Bomonti’de bir asansör on dördüncü kata çıkıyor. İçeride hafif bir caz çalıyor ve bastonuna dayanmış yaşlı bir adam kaşlarını çatıyor.'],
      [N, 'Adamın gömleğinin cebinde siyah beyaz bir fotoğraf var: iki bıyıklı genç, bir dükkânın önünde.'],
      [N, 'Asansörün kapısı açılıyor. Koridorun sonunda bir kapı zaten aralık; biri bekliyormuş.']],
      next: 'i0a' },

    i0a: { set: 'apartman', on: ['riza', 'ozan'], lines: [
      [N, 'Lobideki yapay şelalenin önünde biri oturuyor: Ozan. Montunun fermuarını çenesine kadar çekmiş, dizinde bir poşet simit.'],
      [N, 'Seni görünce ayağa kalkıyor. “Dayıma çıkmaya cesaretim yok” diyor. “Sizinle gelirsem belki.”', 'ozan_dinle'],
      [N, 'Seni görünce ayağa kalkıyor ama yaklaşmıyor. “Bana inanmadığınızı biliyorum” diyor. “Ben de dayımı görmeye geldim.”', '!ozan_dinle'],
      [N, 'Rıza Dayı bastonuna dayanıp Ozan’a uzun uzun bakıyor. Ozan’ın gözü Rıza Dayı’nın cebindeki fotoğrafta.']],
      ipucu: 'Ozan bu kapının önünde senin kadar suçlu, senin kadar akraba. Onu nereye koyacağın yukarıdaki konuşmayı değiştirir.',
      choices: [
        { t: '“Gel Ozan. Bu kapıyı birlikte çalalım.”', to: 'i0e', set: 'ozan_yukari', guven: { mahalle: +1 } },
        { t: '“Burada bekle. Önce iki eski ortak konuşsun.”', to: 'i0e', set: 'ozan_bekle', guven: { riza: +1 } },
        { t: 'Rıza Dayı’ya dön: “Sen bilirsin dayı.”', to: 'i0e', set: 'ozan_riza', guven: { riza: +1 } }] },

    i0e: { set: 'apartman', on: ['riza', 'ozan'], lines: [
      [N, 'Asansörde Ozan köşeye sıkışıyor. Caz çalıyor; kimse konuşmuyor.', 'ozan_yukari'],
      [N, 'Ozan başını sallayıp şelalenin önüne geri oturuyor. Simit poşetini iki eliyle tutuyor.', 'ozan_bekle'],
      ['riza', 'Simitleri getir. Kırk yıl önce Hikmet’e ben simit götürürdüm. Bu sefer sen götür.', 'ozan_riza'],
      [N, 'Asansörün kapısı on dördüncü katta açılıyor. Koridorun sonundaki kapı aralık.']],
      next: 'i0' },

    i0: { set: 'apartman', bolum: 'Bölüm 9 · Kırk Yıllık Ortak', on: ['riza', 'hikmet'], lines: [
      [N, 'Kapıyı Hikmet Bey açıyor. Rıza Dayı’yı görünce kıpırdamıyor; Rıza Dayı da kıpırdamıyor. İki yaşlı adam kırk yıl sonra bir kapı eşiğinde karşı karşıya.'],
      ['hikmet', 'Rıza.'],
      ['riza', 'Hikmet. Yaşlanmışsın.'],
      ['hikmet', 'Sen de. Bıyığın beyazlamış.'],
      [N, 'Hikmet Bey kenara çekiliyor. Salonda duvardaki fotoğrafın altında bir masa var; çay hazırlanmış, iki bardak.'],
      [N, 'Rıza Dayı oturuyor, Hikmet Bey karşısına. Sen ayaktasın. Çantanda Cansu’nun mesajları, kontratın kopyası ve fişler var.']],
      ipucu: 'Bu masada iki eski ortak var. Masaya ne koyacağın, aralarındaki kırk yılı da belirler.',
      choices: [
        { t: 'Bir şey koyma. “Ben dışarıda bekliyorum.” İki ortağı yalnız bırak.', to: 'i0b', set: 'hikmet_riza', guven: { riza: +1 }, adim: 'd9_imza.hikmet' },
        { t: 'Masaya her şeyi diz: mesajlar, fiş, mühür, yedinci madde.', to: 'i0b', set: 'hikmet_delil', guven: { kasa: +1 }, adim: 'd9_imza.hikmet' },
        { t: '“Hikmet Bey, bir teklifim var. Peşin beş milyon, kalanı taksitle. Mahalle kefil.”', to: 'i0b', set: 'hikmet_taksit', guven: { mahalle: +1 } }] },

    i0b: { set: 'apartman', on: ['riza', 'hikmet'], lines: [
      [N, 'Koridorda yarım saat bekliyorsun. İçeriden önce sesler yükseliyor, sonra kesiliyor. Sonra iki yaşlı adamın kahkahası duyuluyor.', 'hikmet_riza'],
      [N, 'Hikmet Bey mesajları tek tek okuyor. Ozan’ın adını her gördüğünde gözlüğünü çıkarıp siliyor. Okumayı bitirince telefonu ters çevirip masaya bırakıyor.', 'hikmet_delil'],
      [N, 'Hikmet Bey teklifini dinliyor, bir kâğıda rakamları yazıyor. “Beş milyon peşin” diyor. “Kalan beş buçuk iki yılda. Kefil mahalle.” Kâğıdı katlıyor.', 'hikmet_taksit'],
      [N, 'Hikmet Bey kalkıp bir çekmeceden dosya çıkarıyor. TostLab’le imzaladığı ön satış sözleşmesi; sayfalardan birinin köşesi kıvrılmış.'],
      ['hikmet', 'Madde on iki. Önalım hakkı kullanılırsa satış bedeli bağımsız ekspertize göre belirlenir. TostLab’in avukatları bunu gözden kaçırmış.'],
      ['hikmet', 'Ekspertiz sekiz milyon dedi. On buçuk değil. Sekiz. Peşinat beş.'],
      [N, 'Elif’in festivalde fotokopinin kenarına yazdığı not geliyor aklına: şişirilmiş fiyata itiraz edilir, bağımsız ekspertiz istenir. Kız haklı çıkmış.', 'elif_oku'],
      [N, 'Ozan simit poşetini masaya bırakıp kapının yanına çekiliyor. Hikmet Bey poşete, sonra yeğenine bakıyor; bir şey söylemiyor ama poşeti açıyor.', 'ozan_yukari'],
      [N, 'Ozan simit poşetini masaya bırakıp kapının yanına çekiliyor. Hikmet Bey poşete, sonra yeğenine bakıyor; bir şey söylemiyor ama poşeti açıyor.', 'ozan_riza'],
      ['riza', 'Neden yapıyorsun bunu Hikmet? Kırk yıl küs durduk.'],
      ['hikmet', 'Torunum hasta Rıza. Ameliyat parası lazım, onun için satıyorum. Ama kime sattığımı da bilmem lazım.']],
      next: 'i0d' },

    i0d: { set: 'apartman', on: ['riza'], lines: [
      [N, 'Asansörde aynı caz çalıyor. Rıza Dayı bu kez kaşlarını çatmıyor; gözleri kapalı, bastonuna dayanmış, ritme hafifçe başını sallıyor.'],
      ['riza', 'Kavganın sebebini sordum ona. O da hatırlamıyor. Kırk yıl hatırlamadığımız bir şey için küs kaldık.'],
      [N, 'Lobide Ozan hâlâ şelalenin önünde. Asansörün kapısı kapanırken Hikmet Bey’in aşağı indiğini, yeğeninin omzuna dokunduğunu görüyorsun.', 'ozan_bekle'],
      [N, 'Rıza Dayı gömlek cebinden Nermin Hanım’ın kâğıdını çıkarıyor. Dünkü rakam on üç. “İyiye gidiyor” diyor, kâğıdı geri koyuyor.', 'tansiyon_olc'],
      [N, 'Dokuzuncu katta bir kadın köpeğiyle biniyor. Köpek Rıza Dayı’nın bastonunu kokluyor; Rıza Dayı eğilip başını okşuyor.'],
      ['riza', 'Bu köpek tost kokusunu aldı. Kırk yıl, insanın üstünden çıkmıyor.']],
      next: 'i0c' },

    i0c: { set: 'sokak', on: ['riza', 'sevgul', 'tuncay'], lines: [
      [N, 'Feriköy’e döndüğünüzde Sevgül Teyze taburesinden fırlıyor. Rıza Dayı’nın yüzüne bakıp ne olduğunu sormadan anlıyor.'],
      ['sevgul', 'Barıştınız mı? Kırk yıl sonra? Ben bunu ölmeden göreceğimi sanmazdım.'],
      ['riza', 'Barışmadık. Kavganın ne olduğunu hatırlayamadık, o kadar. Hatırlamadığın kavga da kavga sayılmaz.'],
      [N, 'Tuncay karşıdan gelip Rıza Dayı’nın elini sıkıyor. Elini bırakmadan “Hikmet abi nasıl?” diye soruyor; yirmi beş yılda bu adı ilk kez abi diye anıyor.'],
      ['tuncay', 'Ben hep sizin bir gün barışacağınızı söylerdim. Sevgül de “Tuncay sus” derdi.'],
      ['sevgul', 'Yine de sus. Rıza yorgun.'],
      [N, 'Hayri Amca’nın köpeği Paşa koşup Rıza Dayı’nın ayağının dibine yatıyor. Rıza Dayı cebinden bir parça sade ekmek çıkarıp veriyor; ne zamandır cebinde taşıdığını kimse bilmiyor.', 'kopek_ekmek'],
      [N, 'Rıza Dayı taburesine oturup gömleğinin cebinden fotoğrafı çıkarıyor ve kepengin üstüne, tabelanın altına bantla yapıştırıyor.']],
      next: 'i0f' },

    i0f: { set: 'sokak', on: ['riza', 'sevgul'], lines: [
      [N, 'Sevgül Teyze fotoğrafa bakarken Rıza Dayı Hikmet Bey’in torununu anlatıyor: Selin, on bir yaşında, Çapa’da yatıyor. Ameliyatı gelecek hafta.'],
      ['sevgul', 'Hikmet’in torunu mu? Bizim Hikmet’in? Kırk yıl küs kaldınız diye çocuk küs mü kalacak?'],
      [N, 'Sevgül Teyze telefonunu çıkarmış, mahalle grubunu açmış bile. Parmağı “gönder” tuşunun üstünde bekliyor.']],
      ipucu: 'Hikmet Bey yarın noterde olacak. Selin’e ne gittiği, o masada kimin yüzüne bakacağını değiştirir.',
      choices: [
        { t: '“Selin’e bir kutu hazırlayalım: tost, lokum, bir de Rıza Dayı’dan mektup.”', to: 'i0g', set: 'selin_kutu', guven: { riza: +1 } },
        { t: '“Gruba yaz teyze. Selin için de bir zarf açalım.”', to: 'i0g', set: 'selin_zarf', guven: { mahalle: +1, kasa: -1 } },
        { t: '“Önce kendi işimizi bitirelim. Selin’i Hikmet Bey düşünür.”', to: 'i0g', set: 'selin_yok', guven: { kasa: +1, riza: -1 } }] },

    i0g: { set: 'sokak', on: ['riza', 'sevgul'], lines: [
      [N, 'Rıza Dayı mektubu tezgâhta, gözlüğünü burnunun ucuna indirip yazıyor. Üç satır; son satırı “Kaşar bol olacak” diye bitiyor.', 'selin_kutu'],
      [N, 'Sevgül Teyze mesajı gönderiyor. Bir saatte gruptan kırk bin lira geliyor; Nuri Bey de lokum göndermeyi teklif ediyor.', 'selin_zarf'],
      [N, 'Sevgül Teyze telefonu cebine koyuyor ama bir şey demiyor. Rıza Dayı fotoğrafa bakmaya devam ediyor.', 'selin_yok'],
      [N, 'Kepengin üstündeki fotoğraf rüzgârda bir köşesinden kalkıyor. Rıza Dayı bandı parmağıyla yeniden bastırıyor.']],
      next: 'i1' },

    i1: { set: 'sokak', on: ['cansu', 'melis', 'emre'], soru: 'Mesajları nasıl ortaya çıkaracaksın?', lines: [
      [N, 'Feriköy’e döndüğünde dükkânın önünde Cansu bekliyor. Kot pantolon, tişört, sırt çantası; takım elbise yok.'],
      [N, 'Festivalde çektiğin fotoğrafı görünce Cansu’nun yüzü değişiyor. “Güvenlik danışmanımız” diyor. “Panoyu o kesti, mesajlarda adı geçiyor.”', 'askili_foto'],
      ['cansu', 'İstifa ettim. Bu sabah, e-postayla. Müdürüm aradı, “seni dava ederiz” dedi. Edemezler, mesajlar elimde.', 'k8_cansu_guven'],
      ['cansu', 'İstifa ettim. Bana güvenmediğinizi biliyorum. Ama mesajlar sizde ve bir şey yapılması lazım.', 'k8_cansu_guvenme'],
      [N, 'Melis Cansu’nun yanına geliyor. İki eski plaza çalışanı birbirine bakıyor; biri turuncu kattan, biri on sekizinci kattan.'],
      ['melis', 'Bu mesajlarla üç şey yapabiliriz. Herkese gösteririz, savcılığa veririz ya da Hikmet Bey’e bırakırız, sözleşmeyi o iptal eder.'],
      ['emre', 'Yayın açarım. İki yüz bin kişi izler. Bir saat içinde herkes bilir.', 'k2_emre_al'],
      [N, 'Her yolun bir bedeli var. Gürültü TostLab’i korkutur ama Hikmet Bey’i de utandırır. Sessizlik sağlam ama yavaş.']],
      ipucu: 'Gerçeği nasıl anlattığın, kimin yüzünün kızaracağını da seçer.',
      choices: [
        { t: 'Emre’nin yayınında, herkesin önünde mesajları oku.', to: 'i1b', set: 'k9_ifsa_yayin', guven: { mahalle: +1, kasa: +1 },
          buyuk: 'Mesajları herkesin önünde okudun. TostLab’in adı artık her yerde.' },
        { t: 'Avukata götür, savcılığa resmî şikâyet. Sessiz ve sağlam.', to: 'i1b', set: 'k9_ifsa_avukat', guven: { kerem: +1 },
          buyuk: 'Mesajları savcılığa götürdün. Artık bu bir dava.' },
        { t: 'Hikmet Bey’e bırak. Sözleşmeyi o iptal etsin, gürültüsüz.', to: 'i1b', set: 'k9_ifsa_hikmet', guven: { riza: +1 },
          buyuk: 'Mesajları Hikmet Bey’e bıraktın. Kararı iki eski ortak verecek.' }] },

    i1b: { set: 'kafe', on: ['melis', 'cansu', 'emre'], lines: [
      [N, 'Emre halka ışığını kapının önüne kuruyor. Mesajları sen okuyorsun, Cansu yanında duruyor. Yayının izleyicisi on dakikada üç yüz bine çıkıyor.', 'k9_ifsa_yayin'],
      [N, 'Akşam haber siteleri TostLab’in adını manşete taşıyor. Şirketin hesabından tek cümlelik bir açıklama geliyor: “Konuyu inceliyoruz.”', 'k9_ifsa_yayin'],
      [N, 'Annenin tanıdığı avukatla savcılığa gidiyorsunuz. Dilekçe on bir sayfa, ekleri kırk. Görevli dosyayı damgalayıp bir numara veriyor.', 'k9_ifsa_avukat'],
      [N, 'Mesajları Hikmet Bey’e gönderiyorsun. Bir saat sonra cevap geliyor: “Avukatıma ilettim. Sözleşmenin feshi için ihtar çekiyoruz.”', 'k9_ifsa_hikmet'],
      [N, 'Melis’in telefonuna marka başvurusunun sonucu düşüyor: itiraz süresi başladı. “Rıza’nın Klasikleri” askıya alınmış.', 'marka_basvuru'],
      [N, 'Akşam Melis tahtayı güncelliyor. Yeni hedef sekiz milyon, peşinat beş. Sayaç beş milyon iki yüz binde.'],
      ['melis', 'Peşinat tamam gibi görünüyor ama değil. Noter masrafı, harç, ekspertiz. İki yüz bin daha lazım. Bir de taksitler için bir güvence.'],
      [N, 'Cansu dükkânda kalıyor. Kolları sıvalı, önlüğü bağlı, hayatının ilk tostunu yapıyor. Kaşarı fazla koyuyor; Rıza Dayı bir şey demiyor.']],
      next: 'i1c' },

    i1c: { set: 'kafe', on: ['cansu', 'riza'], lines: [
      ['cansu', 'Altı yıl TostLab’de çalıştım ve bir kere bile tost yapmadım. Sunumunu yaptım, maliyetini çıkardım, ama yapmadım.'],
      ['riza', 'Kapağı bastırma kızım. Makine kendi bastırır. Sen sadece bekle.'],
      [N, 'Cansu kapağı bırakıp bekliyor. Makine cızırdıyor; kaşar kenarlardan taşıp kızarıyor. Cansu tostu tabağa alırken elleri titriyor.'],
      ['cansu', 'Bunu bir slayta koysam kimse inanmaz. Bir dakika on saniye. Hiçbir “süreç” yok.'],
      [N, 'Rıza Dayı tostun bir köşesini koparıp tadına bakıyor. Uzun süre çiğniyor.'],
      ['riza', 'Fena değil. Kaşarı az koy, sabrı çok koy. Seksen dörtte ben de böyle yapardım.'],
      [N, 'Cansu gülüyor; bu dükkâna girdiğinden beri ilk kez gözleri de gülüyor.']],
      next: 'i1f' },

    i1f: { set: 'kafe', on: ['cansu', 'riza'], lines: [
      [N, 'Cansu’nun telefonu tezgâhta titriyor. Ekranda “Annem” yazıyor; açmıyor, telefonu ters çeviriyor.'],
      [N, 'Bir süre sonra kendi kendine konuşur gibi anlatıyor: Kadıköy’de bir ev, ayın beşinde kira; şirket telefonu ve şirket kartı bu sabah kapatılmış.'],
      ['cansu', 'Bir şey istemiyorum. Sadece söylüyorum. Tost yapmayı öğrendim ya, bir yerde iş bulurum.']],
      ipucu: 'Cansu bu dükkânın kapısına ilk geldiğinde elinde bir kartvizit vardı. Şimdi önlük var.',
      choices: [
        { t: '“Haftada üç gün, sabah vardiyası. Rıza Dayı’nın kuralları geçerli.”', to: 'i1g', set: 'cansu_is', guven: { kasa: -1, mahalle: +1 } },
        { t: '“Selçuk Bey’e senin için yazayım. Plazada iş bulursun.”', to: 'i1g', set: 'cansu_selcuk', guven: { kasa: +1 } },
        { t: '“Kusura bakma Cansu. Şu an kendi kiramı ödeyemiyorum.”', to: 'i1g', set: 'cansu_yok', guven: { kasa: +1 } }] },

    i1g: { set: 'kafe', on: ['cansu', 'riza'], lines: [
      [N, 'Rıza Dayı taburesinden “Sabah altı” diyor. “Bir dakika geç kalırsan kepenk seni beklemez.” Cansu önlüğünün ipini yeniden bağlıyor.', 'cansu_is'],
      [N, 'Selçuk Bey’e iki satır yazıyorsun. Beş dakikada cevap geliyor: “Sinerji! Gelsin.” Cansu ekrana bakıp ilk kez kahkaha atıyor.', 'cansu_selcuk'],
      [N, 'Cansu başını sallıyor. “Haklısın” diyor. Önlüğü çıkarıp katlıyor ve tezgâhın köşesine bırakıyor.', 'cansu_yok'],
      [N, 'Melis kapıdan başını uzatıyor: “Noter beşte kapanıyor, sıra da uzun. Hadi!”']],
      next: 'i1d' },

    i1d: { set: 'resmi_daire', on: ['melis', 'anne'], lines: [
      [N, 'Aynı gün ikindi vakti Şişli’de bir noterdesiniz. İkinci kat, bir sıra numarası makinesi, bir televizyon, bir de su sebili.'],
      [N, 'Sıra numaran yüz on yedi, ekranda yetmiş dört. Melis numaraya bakıp iç çekiyor, annen çantasından örgüsünü çıkarıyor.'],
      [N, 'Kapıdan Elif giriyor, sırtında kitap çantası. Fakülteden kaçmış; yedinci maddenin fotokopisini ve kendi notlarını bir dosyaya dizmiş.', 'elif_oku'],
      [N, 'Melis dosyaya gaz şirketinin mühür tutanağını da ekliyor. “Fazla kâğıt göz çıkarmaz” diyor.', 'vana_tutanak'],
      [N, 'Sıra gelince kâtip sana bir liste uzatıyor. Yarın sabah onda imza için hangi evrakın hangi sırayla verilmesi gerektiği yazıyor; sıra yanlışsa randevu iptal.']],
      next: 'g9sira' },

    g9sira: { set: 'resmi_daire', on: ['melis'], lines: [
      [N, 'Kâtip saatine bakıyor. Kapanmaya yarım saat var ve arkada on kişi bekliyor.'],
      ['melis', 'Ben listeyi okuyayım, sen dosyaları diz. Yanlış sıra yarın bir saat demek.']],
      ipucu: 'Önce kim olduğun, sonra neyin hakkını aldığın, en son da parasını ödediğin.',
      oyun: { tur: 'sira', soru: 'Noterin evrakını doğru sırayla diz.', hata: 3, kartlar: [
        'Kimlik fotokopileri', 'Kooperatif kuruluş kararı', '1998 kira sözleşmesi, madde 7', 'Ekspertiz raporu', 'Harç makbuzu'],
        sonucMetni: { dogru: 'Kâtip dosyayı zımbalıyor ve kapağına “Yarın 10.00” yazıyor. “Islak imza” diyor. “Kalem getirin, mürekkepli.”', yanlis: 'Kâtip iki evrakın yerini değiştirip iç çekiyor. “Yarın erken gelin” diyor.' } },
      choices: [
        { t: 'Noterin evrakını eksiksiz hazırladın.', to: 'i1e', sonuc: 'dogru', adim: 'd9_imza.noter', set: 'g9_evrak_tam' },
        { t: 'Evrak karıştı ama kâtip düzeltti.', to: 'i1e', set: 'g9_evrak_eksik' }] },

    i1e: { set: 'resmi_daire', on: ['melis', 'anne'], lines: [
      ['melis', 'Islak imza. Bende bir dolma kalem var. Babamın. İlk iş gününde vermişti, hiç kullanmadım.'],
      [N, 'Melis çantasından eski, siyah bir dolma kalem çıkarıyor. Kapağını açıp ucuna bakıyor; mürekkep hâlâ var.'],
      ['anne', 'Babanın kalemiyle mi? O zaman yarın o kalemle imzalanır.'],
      [N, 'Noterden çıkarken akşam ezanı okunuyor. Şişli’nin trafiği kornalarla dolu; annen kalabalığın içinde bileğine bakıyor, bilezik orada değil.']],
      next: 'i1h' },

    i1h: { set: 'sokak', on: ['melis', 'anne'], lines: [
      [N, 'Dükkânın önüne döndüğünüzde kepengin dibinde turuncu kurdeleli büyük bir kutu duruyor. Üstünde TostLab’in logosu var.'],
      [N, 'İçinde pırıl pırıl, iki gözlü yeni bir tost makinesi ve bir kart: “Rıza Bey’e geçmiş olsun. Yarın her şey daha kolay olabilir.”'],
      [N, 'Annen kartı okuyup dudaklarını büzüyor. Melis kutunun içindeki faturaya bakıyor: kırk bin lira.']],
      ipucu: 'Bu makine bir hediye gibi geldi. Nereye koyduğun, yarın kimin tarafında durduğunu gösterecek.',
      choices: [
        { t: 'Kutuyu kapat, TostLab’in genel merkezine kargoyla geri gönder.', to: 'i1i', set: 'makine_iade', guven: { riza: +1 } },
        { t: 'Makineyi Feriköy’deki aşevine bağışla. Kartı Melis saklasın.', to: 'i1i', set: 'makine_bagis', guven: { mahalle: +1 } },
        { t: 'Tezgâha kur. “Makine makinedir.”', to: 'i1i', set: 'makine_kur', guven: { kasa: +1, turuncu: +1 } }] },

    i1i: { set: 'sokak', on: ['melis', 'anne'], lines: [
      [N, 'Kargocu kutuyu alırken gönderici adresine bakıp “Bunlar geri almaz abi” diyor. “Olsun” diyorsun. “Biz göndermiş olalım.”', 'makine_iade'],
      [N, 'Aşevinin sorumlusu makineyi görünce iki elini başına koyuyor. Melis kartı bir dosyaya kaldırıyor; “Yarın lazım olabilir” diyor.', 'makine_bagis'],
      [N, 'Yeni makineyi eskisinin yanına koyuyorsun. Rıza Dayı ikisine bir süre bakıyor, sonra eskisinin kapağını okşayıp taburesine dönüyor.', 'makine_kur'],
      [N, 'Sokağın lambaları yanıyor. Kaldırıma bir masa kuruluyor.']],
      next: 'i2' },

    i2: { set: 'sokak', mood: 'gece', on: ['tuncay', 'anne', 'sevgul', 'melis'], soru: 'Son iki yüz bini kimden isteyeceksin?', lines: [
      [N, 'Gece dükkânın önünde kaldırıma bir masa kurulmuş. Etrafında sen, annen, Tuncay, Sevgül Teyze ve Melis varsınız. Rıza Dayı taburesinde, battaniyeye sarılı.'],
      [N, 'İki yüz bin lira eksik peşinat ve taksitler için bir güvence. Aylık iki yüz binin üstünde, iki yıl.'],
      [N, 'Selin’e giden kırk bin tablonun dışında; Sevgül Teyze ayrı bir zarf açmış, “O başka hesap” diyor.', 'selin_zarf'],
      ['tuncay', 'Kavanoz hâlâ benim tezgâhta. Kapağı açık.', 'k7_kavanoz_red'],
      ['tuncay', 'Kavanozu verdim zaten. Kızımın düğünü bekler.', '!k7_kavanoz_red'],
      [N, 'Tuncay gömleğinin cebine dokunuyor. Elif’in peçeteye yazdığı senet hâlâ orada, katlanmış.', 'elif_senet'],
      ['anne', 'Benim evim var. Teminat gösterilir. Bankada otuz yıl çalıştım, bunun nasıl yapılacağını bilirim.'],
      ['sevgul', 'Bir tur daha atarız. Ama bu sefer sen de geleceksin. Her kapıda sen konuşacaksın.'],
      [N, 'Herkes sana bakıyor. Yorgunsun. Yirmi yedi gündür her gün birinden bir şey istedin.']],
      ipucu: 'Son yardımı kimden istediğin, sonunda kiminle kalacağını söyler. Kimseden istememek de bir cevap.',
      choices: [
        { t: '“Tuncay abi, kavanozu açalım. Tabelaya adın yazılsın. Gerçekten ortak.”', to: 'i2b', set: 'k9_kampanya_tuncay', guven: { mahalle: +1 },
          buyuk: 'Son yardımı Tuncay’dan istedin. Ortaklık kesinleşti.' },
        { t: '“Anne, evin teminat olsun. İki yılda öderim, söz.”', to: 'i2b', set: 'k9_kampanya_anne', guven: { kasa: +1 },
          buyuk: 'Annenin evini teminat gösterdin. Bu bir söz.' },
        { t: '“Sevgül Teyze, son tur. Bu sefer her kapıda ben konuşacağım.”', to: 'i2b', set: 'k9_kampanya_mahalle', guven: { mahalle: +2 },
          buyuk: 'Son turu mahalleyle birlikte attın. Her kapı seni tanıyor artık.' },
        { t: '“Kimseden bir şey istemeyeceğim artık. Yeterince istedim. Gerisini kendim bulurum.”', to: 'i2b', set: 'k9_kampanya_yok', guven: { mahalle: -1 },
          buyuk: 'Son yardımı kimseden istemedin. Kendi başınasın.' }] },

    i2b: { set: 'sokak', mood: 'gece', on: ['tuncay', 'kerem', 'melis'], lines: [
      [N, 'Tuncay kavanozu getirip masanın ortasına koyuyor ve kapağını herkesin önünde açıyor. “Rıza’nın Yeri ve Tuncay” diyor. “Sarı harflerle.” Rıza Dayı “Kırmızı” diyor.', 'k9_kampanya_tuncay'],
      [N, 'Annen evinin tapusunu çantasından çıkarıp masaya koyuyor. Elini tapunun üstünde tutuyor; titremiyor.', 'k9_kampanya_anne'],
      [N, 'Sevgül Teyzeyle gece onda yeniden yola çıkıyorsunuz. Her kapıda sen konuşuyorsun; kimi yüz lira, kimi bir dua veriyor.', 'k9_kampanya_mahalle'],
      [N, 'Masadakiler bir süre susuyor. Annen bir şey söyleyecekken vazgeçiyor. Tuncay kalkıp kepengini indirmeye gidiyor.', 'k9_kampanya_yok'],
      [N, 'Sokağın başında bir zabıta arabası duruyor. Kerem iniyor; üniformalı, elinde bir zarf.'],
      ['kerem', 'Zabıta müdürlüğü. Bütün ekip. Kimse emir vermedi, kendiliğinden toplandı. Kırk iki bin. Resmî değil.'],
      [N, 'Arka koltuktan göbekli müdür de iniyor. Festivalde yediği tostun parasını zarfa kendisi koyduğunu söylüyor, iki kere.', 'kerem_mudur'],
      [N, 'Kerem zarfı uzatırken gülümsüyor. “Dilekçeniz müdürün masasında, çerçeveli” diyor. “Güzergâhım değişmedi.”', 'kerem_dilekce'],
      [N, 'Kerem zarfı uzatıp hemen geri çekiliyor. “Ben burada değilim” diyor. “Bu zarfı ekip gönderdi, ben getirdim, o kadar.”', 'kerem_uzak'],
      [N, 'Melis zarfı açıp sayıyor, tahtaya yazıyor. Tebeşir kırılıyor; yenisini almıyor, parmağıyla yazıyor.'],
      [N, 'Arkadan manav Hilmi geliyor, elinde bir zarf. “Kırk yıl yan yana durduk” diyor. “Rıza bir kere bile domates pazarlığı yapmadı. Bu da benden.”'],
      [N, 'Ardından berber Kâmil, fırıncı Cevdet ve eczacı Nermin Hanım geliyor. Kimse büyük bir şey söylemiyor; zarfları masaya bırakıp birer çay içiyorlar.'],
      ['melis', 'Peşinat tamam. Harç da tamam. Bir tek yarın kalıyor.']],
      next: 'g9sohbet' },

    g9sohbet: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Gece yarısına doğru telefonun titriyor. Hikmet Bey yazıyor; mesajlar tek parmakla yazılmış gibi, yavaş yavaş geliyor.']],
      ipucu: 'Hikmet Bey kırk yıl susmuş. Şimdi bir şey sormak istiyor.',
      oyun: { tur: 'sohbet', kim: 'hikmet', soru: 'Hikmet Bey gece yarısı yazıyor.', akis: [
        ['hikmet', 'İyi akşamlar. Rıza uyudu mu'],
        { secenek: [
          { t: 'Taburesinde uyuyakaldı. Battaniye üstünde.', y: 1, cevap: [['hikmet', 'Kırk yıl önce de dükkânda uyurdu']] },
          { t: 'Bilmiyorum, eve gitti.', y: 0 }] },
        ['hikmet', 'Yarın noterde yeleğini giysin. Kırk yıl önce de giymişti'],
        { secenek: [
          { t: 'Söylerim. Siz de fotoğrafı getirin.', y: 1, cevap: [['hikmet', 'Getiririm. Masaya koyarız']] },
          { t: 'Yelek mi? Peki.', y: 0 }] }] },
      choices: [
        { t: 'Hikmet Bey’e cevap verdin.', to: 'i3', sonuc: 'iyi', adim: 'd9_imza.gece', set: 'g9_hikmet_yazdi', guven: { riza: +1 } },
        { t: 'Hikmet Bey’le kısa yazıştın.', to: 'i3', set: 'g9_hikmet_kisa' }] },

    i3: { set: 'sokak', mood: 'gece', on: ['riza', 'melis', 'kerem'], lines: [
      [N, 'Noterden önceki son gece. Kepenk yarıda, kaldırım boş, yorgun bir kedi rögar kapağında uyuyor.'],
      [N, 'Rıza Dayı taburesinde uyuyor. Melis kaldırımın kenarında bir termostan çay içiyor; Kerem sokağın başında, nöbeti bitmiş ama gitmemiş.'],
      [N, 'Tezgâhın arkasında Cansu bulaşık yıkıyor. İlk mesaisi sabah altıda; gitmeyip burada kalmış.', 'cansu_is'],
      [N, 'Tezgâhta yeni makinenin turuncu ışığı yanıp sönüyor. Rıza Dayı uyumadan önce fişini çekmiş, kablosunu da düğümlemiş.', 'makine_kur'],
      [N, 'Avlunun yeni kilidi sokak lambasında parlıyor. Anahtarı yalnızca sende ve Rıza Dayı’da var.', 'kilit_degis'],
      [N, 'Avluda Albay vananın yanındaki taburede uyukluyor, gazetesi kucağında.', 'vana_albay'],
      [N, 'Yarın ya her şey bitecek ya da her şey başlayacak. Bu geceyi kiminle geçireceğine karar vermelisin.']],
      ipucu: 'Son gece kimin yanına oturduğun, sabah kimin elini tutacağını da gösterir.',
      choices: [
        { t: 'Melis’in yanına otur. Çayından bir yudum al.', to: 'i3b', set: 'gece_melis', guven: { melis: +2 } },
        { t: 'Sokağın başına yürü, Kerem’in yanına: “Nöbetin bitti, neden gitmedin?”', to: 'i3b', set: 'gece_kerem', guven: { kerem: +2 } },
        { t: 'Rıza Dayı’nın taburesinin yanına, kaldırıma otur.', to: 'i3b', set: 'gece_riza', guven: { riza: +2 } }] },

    i3b: { set: 'sokak', mood: 'gece', on: ['melis?gece_melis', 'kerem?gece_kerem', 'riza'], son: true, lines: [
      ['melis', 'Altı yıl yan masandaydım ve bir kere bile bu kadar konuşmadık. Yarın imzadan sonra sana bir şey söyleyeceğim.', 'gece_melis'],
      ['kerem', 'Nöbetim bitti, evet. Ama bu sokak benim güzergâhım. Bu gece de öyle.', 'gece_kerem'],
      [N, 'Rıza Dayı uykusunda “Kepenk okşayarak açılır” diye mırıldanıyor. Battaniyesini çenesine kadar çekiyorsun.', 'gece_riza'],
      [N, 'Gece yarısı telefonun çalıyor. Arayan Hikmet Bey; sesi gergin, nefes nefese.'],
      [N, '“Kötü bir haber var” diyor. “TostLab mahkemeye gitti. Sözleşmenin feshine itiraz ettiler, satışın durdurulmasını istiyorlar.”'],
      [N, '“Duruşma yarın sabah dokuzda, Çağlayan’da” diye ekliyor. “Noter saat onda. İkisine de yetişmemiz lazım.”'],
      [N, 'Telefonu kapatıyorsun. Rıza Dayı gözlerini açmış, sana bakıyor. Her şeyi duymuş.']],
      gelecek: 'Final: sabah dokuzda adliyede bir hâkim, onda noterde bir imza; kepenk ya iner ya da kırk yıl daha açık kalır.' }
  }
};
