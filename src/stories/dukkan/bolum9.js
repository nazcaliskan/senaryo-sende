import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 9: "Kırk Yıllık Ortak"
// Kanon: docs/DUKKAN_KANON.md
// Mekânlar: apartman (Hikmet Bey'in sitesi), sokak (dükkân önü), kafe (dükkân), sokak (gece).
// KARAKTERLER: riza, hikmet, cansu, melis, tuncay, sevgul, kerem, emre, anne.
// Okunan önceki bayraklar: cansu_guven / cansu_guvenme, delil_vana, delil_fare, delil_anahtar, delil_yorum, delil_madde7, ozan_dinle,
//   kavanoz_ortak / kavanoz_borc / kavanoz_red, plan_hisse / plan_kredi / plan_cansu, koridor_melis / koridor_kerem, karanlik_kerem.
// Akış: apartman (Hikmet’in salonu) → apartman (asansör, lobi) → sokak (tabure, su) → sokak (Cansu) → kafe (ifşa, Cansu’nun ilk tostu)
//   → resmi_daire (noter randevusu, ıslak imza) → sokak/gece (son iki yüz bin) → sokak (şartlar) → sokak/gece.
// Bu bölümün bayrakları:
//   hikmet_riza / hikmet_delil / hikmet_taksit     Hikmet'in salonunda
//   ifsa_yayin / ifsa_avukat / ifsa_hikmet         TostLab'in mesajlarını ne yapacaksın
//   son_kampanya_tuncay / son_kampanya_anne / son_kampanya_mahalle / son_kampanya_yok   son iki yüz bin (yok: peşinat eksik kalır)
//   gece_melis / gece_kerem / gece_riza            noterden önceki gece

export const cast = {};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'apartman', bolum: 'Bölüm 9 · Kırk Yıllık Ortak', on: ['riza', 'hikmet'], lines: [
      [N, 'Bomonti. On dördüncü kat. Asansörde Rıza Dayı bastonuna dayanmış. Bir haftalık ameliyatlı, ama bıyığı taranmış, yeleği ütülü. Asansörün müziğine kaşlarını çatıyor. “Bu ne?” diyor. “Caz” diyorsun. “Caz mı? Kırk yıl önce Hikmet arabesk dinlerdi.”'],
      [N, 'Kapıyı Hikmet Bey açıyor. Rıza Dayı’yı görüyor. Bir an. Kıpırdamıyor. Rıza Dayı da kıpırdamıyor. İki yaşlı adam, bir kapının iki yanında. Kırk yıl.'],
      ['hikmet', 'Rıza.'],
      ['riza', 'Hikmet.'],
      [N, 'Sonra Hikmet Bey kenara çekiliyor. Rıza Dayı içeri giriyor. Salonda duvardaki fotoğrafın önünde duruyor. İkisi, seksenlerde, dükkânın önünde, bıyıklı, gülüyorlar.'],
      ['riza', 'Bu fotoğrafı ben çektirmiştim. Açılış günü. Sen ilk tostu yakmıştın. Kaşar her yere akmıştı. Gülsüm kızmıştı.'],
      ['hikmet', 'İlk tostu sen yaktın Rıza. Ben ikinciyi yaktım. İkinci daha az yanıktı.'],
      [N, 'İkisi gülüyor. Sonra Rıza Dayı öksürüyor, göğsünü tutuyor. Hikmet Bey hemen koluna giriyor, koltuğa oturtuyor. Bir bardak su getiriyor. Kırk yıl. Hiçbir şey unutulmamış.'],
      [N, 'Masanın üstüne koyacağın şeyler var. Cansu’nun telefonundaki mesajların fotoğrafları. Kesik bir mühür. Bir pet shop fişi. Bir kontratın yedinci maddesi. Ya da hiçbir şey koymazsın, iki yaşlı adamı konuşmaya bırakırsın.']],
      ipucu: 'Bu odada iki eski ortak var. Konuşmanın nasıl yürüyeceği, senin ne kadar konuşup ne kadar susacağına bağlı.',
      choices: [
        { t: 'Bir şey koyma. “Ben dışarıda bekliyorum.” İki ortağı yalnız bırak.', to: 'i0b', set: 'hikmet_riza', guven: { riza: +1 } },
        { t: 'Masaya her şeyi diz. Mesajlar, mühür, fiş, madde yedi.', to: 'i0b', set: 'hikmet_delil', guven: { kasa: +1 } },
        { t: '“Hikmet Bey, bir teklifim var. Peşin beş milyon. Kalanını taksitle. Mahalle kefil.”', to: 'i0b', set: 'hikmet_taksit', guven: { mahalle: +1 } }] },

    i0b: { set: 'apartman', on: ['riza', 'hikmet'], lines: [
      [N, 'Kapıdan çıkıyorsun. Koridorda, asansörün önünde bekliyorsun. Kapı aralık. Sesler geliyor. Önce sessizlik. Sonra Rıza Dayı’nın sesi. Sonra Hikmet Bey’in. Sonra bir gülüş. Sonra uzun bir sessizlik. Sonra ikisi birden ağlıyor gibi. Ya da gülüyor. Yaşlı adamlarda ikisi aynı sesi çıkarır.', 'hikmet_riza'],
      [N, 'Yarım saat sonra Hikmet Bey kapıyı açıyor. Gözleri kırmızı. Seni içeri çağırıyor. Rıza Dayı koltukta, elinde bir çay. Hikmet Bey masaya oturuyor. “Anlattı” diyor. “Her şeyi. Fareyi, vanayı, şalteri. Ozan’ı. Cansu’yu. Ben bilmiyordum. Hiçbirini.”', 'hikmet_riza'],
      [N, 'Masaya diziyorsun. Fotoğraflar, telefon, fiş, kâğıt. Hikmet Bey gözlüğünü takıyor. Tek tek bakıyor. Mesajlarda duruyor. “Kiracı pes ederse fiyatı geri çekeriz.” Bir kere okuyor. İki kere.', 'hikmet_delil'],
      ['hikmet', 'Geri çekeriz. Yani bana on buçuk demediler. Yani sözleşmede bir madde var, ben görmedim. Avukatım görmedi mi? Avukatımı onlar önermişti. Ozan önermişti.', 'hikmet_delil'],
      [N, 'Hikmet Bey teklife bakıyor. Bir süre. Sonra Rıza Dayı’ya dönüyor. “Bu çocuk senin gibi” diyor. “Seksen dörtte sen de bana böyle teklif yapmıştın. ‘Hikmet, yarısını peşin veririm, yarısını taksitle.’ Taksitleri hiç bitirmedin.”', 'hikmet_taksit'],
      ['riza', 'Bitirmedim çünkü sen “bırak Rıza” dedin. Hatırlıyor musun? “Bırak, sen kalırsan ben rahat ederim.”', 'hikmet_taksit'],
      [N, 'Hikmet Bey bir süre susuyor. Sonra kalkıyor. Bir çekmeceyi açıyor. Bir dosya çıkarıyor. TostLab’le imzaladığı ön satış sözleşmesi. Okuyor. Bir sayfada duruyor. Kaşları çatılıyor.'],
      ['hikmet', 'Madde on iki. “Önalım hakkı kullanılmazsa, satış bedeli bağımsız ekspertiz raporuna göre yeniden belirlenir.” Ekspertizi kim yapar? Onların ekspertizi. Yani on buçuk değil. Belki yedi. Belki altı. Ben bunu okumamışım. Kırk yıl muhasebecilik yaptım, okumamışım.'],
      [N, 'Hikmet Bey dosyayı masaya bırakıyor. Rıza Dayı’ya bakıyor. Sonra sana.'],
      ['hikmet', 'Ben bu dükkânı bir zincire satmak istemedim aslında. Para lazımdı. Kızım Amerika’da, torunum hasta, ameliyat. Dolar. Ozan dedi ki TostLab en iyi fiyatı verir. Ben de inandım. Yeğenim.'],
      ['hikmet', 'Sekiz milyon. Gerçek değeri. Ekspertizini ben yaptırırım, bağımsız. Sekiz milyon olursa sekiz milyon. Bir de... torunumun ameliyatı için beş milyon peşin lazım. Kalanını taksitle alırım. Rıza’ya güveniyorum. Rıza’nın yeğenine de.']],
      next: 'i0d' },

    i0d: { set: 'apartman', on: ['riza'], tepki: [{ satir: 3, secenekler: [{ t: 'Caz güzelmiş dayı.', y: 1, ifade: 'gulumse', cevap: 'Söyleme kimseye.' }, { t: '(asansöre bak)', y: 0 }, { t: 'Arabesk koyalım.', y: -1, cevap: 'Tuncay’a söylerim.' }] }], lines: [
      [N, 'Asansör. On dört kat aşağı. Aynı caz. Rıza Dayı bu sefer kaşlarını çatmıyor. Gözleri kapalı. Ayağı ritim tutuyor, belli belirsiz.'],
      [N, 'Dokuzuncu katta bir kadın biniyor, bir köpekle. Köpek Rıza Dayı’nın bastonunu kokluyor. Rıza Dayı köpeğe bakıyor. “Senin de kalbin mi?” diyor. Kadın gülüyor.'],
      [N, 'Kadın beşte iniyor. Asansör yine sizin. Rıza Dayı gözlerini açıyor. Aynada kendine bakıyor. Bıyığını düzeltiyor.'],
      ['riza', 'Kırk yıl bu adama küstüm. Bir asansörde barıştık. Doktor duysa ilaç yazar.'],
      [N, 'Zemin kat. Lobide bir kapıcı değil, bir masa, bir genç adam. “İyi günler efendim” diyor. Rıza Dayı duruyor. “Sen kimin oğlusun?” diyor. Genç şaşırıyor. “Karaköylü” diyor. Rıza Dayı başını sallıyor. “Tost yer misin?” Genç yine şaşırıyor. “Yerim” diyor. “Feriköy” diyor Rıza Dayı. “Rıza’nın Yeri. Söyle, benden.”'],
      [N, 'Dışarıda Bomonti’nin rüzgârı. Rıza Dayı bastonunu kaldırıp bir taksi çeviriyor. Taksi duruyor. Rıza Dayı binmeden önce dönüp binaya bakıyor. On dördüncü kat. Bir pencerede bir siluet. El sallıyor. Rıza Dayı da sallıyor. Bastonla.']],
      next: 'i0c' },
    i0c: { set: 'sokak', on: ['riza'], lines: [
      [N, 'Rıza Dayı hastaneden taburcu oldu. Sabah. Doktor “evde dinlenecek” dedi. Rıza Dayı taksiyle önce dükkâna geldi. Sonra eve. Önce dükkân. Hep önce dükkân.'],
      [N, 'Taburesinde oturuyor. Bir battaniye dizinde, ağustosta. Elinde bir bardak ılık su, doktor çay yasakladı. Rıza Dayı suya bakıyor. Bir bardak suya kırk yıllık bir esnaf tiksintisiyle.'],
      ['riza', 'Su. Kırk yıl bu dükkânda çay içtim. Şimdi su. Bir tostçu su içer mi? İçer. Ölmemek için içer.'],
      [N, 'Hikmet Bey’in teklifini anlatıyorsun. Torununun ameliyatı. Beş milyon peşin. Rıza Dayı dinliyor. Suyunu içmeden.'],
      ['riza', 'Hikmet’in torunu. Küçükken buraya gelirdi. Annesiyle. Hikmet’in kızıyla. Tost yemezdi, kaşara alerjisi vardı. Ben ona ayrıca peynirsiz bir şey yapardım. Domatesli. Kimse bilmezdi.'],
      ['riza', 'Şimdi hasta mı? Kalbi mi? Benim gibi mi?'],
      [N, 'Rıza Dayı bir süre bir şey demiyor. Sonra bardağı yere koyuyor. Battaniyeyi dizinden atıyor. Sana bakıyor.'],
      ['riza', 'Hikmet bir pislik. Kırk yıl kirayı geç topladı, ben her ay zamanında ödedim. Bir kere teşekkür etmedi. Yeğenine fare getirtti. Ama torunu hasta. Bir çocuğun kalbi hasta. Bunu pazarlık yapma. Beş milyon peşin istiyorsa, beş milyon peşin. Kalanı Allah’a kalmış.'],
      [N, 'Rıza Dayı bunu söyledikten sonra yorgun düşüyor. Gözlerini kapatıyor. Taburede. Sevgül Teyze battaniyeyi tekrar dizine örtüyor. Rıza Dayı gözlerini açmadan: “Bir de Cansu’yu çağır” diyor. “O kız bir şey biliyor. Gözlerinden belli. İstifa eden insanın gözleri öyle olur. Senin gözlerin de öyleydi.”']],
      next: 'i1' },

    i1: { set: 'sokak', on: ['cansu', 'melis'], lines: [
      [N, 'Feriköy. Öğlen. Dükkânın önü. Cansu bekliyor. Kot, tişört, bir sırt çantası. Tableti yok.', 'cansu_guven'],
      [N, 'Feriköy. Öğlen. Dükkânın önü. Cansu bekliyor. Gelmeyecek sanıyordun. Kot, tişört, bir sırt çantası.', 'cansu_guvenme'],
      ['cansu', 'İstifa ettim. Bu sabah. E-postayla. Müdürüm aradı, bağırdı, “seni dava ederiz” dedi. Gizlilik sözleşmesi. Ama bir avukata sordum. Suç teşkil eden bir şeyi ihbar etmek gizlilik ihlali sayılmazmış.'],
      [N, 'Melis Cansu’nun yanına geliyor. İkisi birbirine bakıyor. İki eski plaza çalışanı. Biri on sekizinci kattan, biri yirminci kattan. Melis elini uzatıyor. Cansu sıkıyor.'],
      ['melis', 'Bunu ben de yaşadım. Bir sabah. Mail. Gönder. Sonra midem bulandı. Sonra geçti. Gri değil artık hava.', 'melis_git'],
      [N, 'Elinde mesajların fotoğrafları. Bir sabotaj zinciri. Bir şirket, bir yönetim, bir başparmak emojisi. Bunu ne yapacaksın?'],
      [N, 'Emre’nin yayını yirmi bin kişiye ulaşıyor her gün. Bu mesajları canlı yayında okursan, bir saat içinde bütün internet bilir. TostLab’in on iki şubesi bir gecede boşalır. Ama bir dava açılır. Hakaret, ifşa, gizlilik.', '!emre_yok'],
      [N, 'Emre’nin hesabı yirmi bin takipçili. Bu mesajları paylaşırsa, bir saat içinde bütün internet bilir. Ama bir dava açılır.', 'emre_yok'],
      [N, 'Ya da avukat beye götürürsün. Savcılık, resmi şikâyet, yavaş, kesin. Ya da Hikmet Bey’e bırakırsın. Ön satış sözleşmesini o iptal etsin, gerekçesiyle. TostLab sessizce çekilsin.']],
      ipucu: 'Bir telefon dolusu mesaj bir silah. Nereden ateşlediğin, kimin yaralanacağını ve gürültünün ne kadar süreceğini belirler.',
      choices: [
        { t: 'Emre’nin yayınında, herkesin önünde oku. Bütün mesajları.', to: 'i1b', set: 'ifsa_yayin', guven: { mahalle: +1, kasa: +1 } },
        { t: 'Avukat beye götür. Savcılığa resmi şikâyet. Sessiz ve sağlam.', to: 'i1b', set: 'ifsa_avukat', guven: { kerem: +1 } },
        { t: 'Hikmet Bey’e bırak. Sözleşmeyi o iptal etsin. Gürültüsüz.', to: 'i1b', set: 'ifsa_hikmet', guven: { riza: +1 } }] },

    i1b: { set: 'kafe', on: ['cansu', 'emre', 'tuncay'], lines: [
      [N, 'Emre yayını açıyor. Otuz bin kişi. Mesajları okuyorsun. Tek tek. “21.00 şalter.” “Vana tamam.” “Kiracı pes ederse fiyatı geri çekeriz.” Başparmak emojisi. Cansu yanında, başını sallıyor, doğruluyor.', 'ifsa_yayin'],
      [N, 'Bir saat sonra TostLab’in sosyal medya hesabı yorumlara boğuluyor. “Fare mi koydunuz?” “Elektrik mi kestiniz?” “Bir daha asla.” Bomonti şubesinin önünde bir video: boş masalar. İki saat sonra TostLab bir açıklama yapıyor: “İddiaları ciddiyetle inceliyoruz.” Üç saat sonra bir başka açıklama: “Feriköy lokasyonu için süreç durdurulmuştur.”', 'ifsa_yayin'],
      [N, 'Avukatın odası. Kedi pencerenin önünde. Avukat mesajları okuyor, fotoğrafları, tutanakları. Kerem’in tutanağı, gaz şirketinin tutanağı ya da senin fotoğrafların, pet shop fişi. Bir dosya oluşuyor. Kalın.', 'ifsa_avukat'],
      [N, 'Avukat bir dilekçe yazıyor. Savcılığa. “Mala zarar verme, tehlikeli madde ile kamu güvenliğini tehlikeye atma, haksız rekabet.” Bir hafta içinde TostLab’in yönetimine ifade çağrısı gidecek. Sessiz. Ama kesin.', 'ifsa_avukat'],
      [N, 'Mesajların fotoğraflarını Hikmet Bey’e gönderiyorsun. Bir saat sonra Hikmet Bey arıyor. Sesi sert. “TostLab’in avukatına yazdım” diyor. “Ön satış sözleşmesini feshediyorum. Gerekçesiyle. Bir de Ozan’ın getirdiği avukatı kovdum. Kemal’in stajyerini tuttum. Annenin bankadan tanıdığı.”', 'ifsa_hikmet'],
      [N, 'TostLab sessizce çekiliyor. Ne bir açıklama, ne bir haber. Sadece Hikmet Bey’e bir e-posta: “Feriköy lokasyonundan çekilmeyi değerlendiriyoruz.” İki saat sonra: “Çekildik.” Gürültüsüz. Bir zincirin bir halkası kopuyor, kimse duymuyor.', 'ifsa_hikmet'],
      [N, 'Akşam. Melis tahtayı güncelliyor. Yeni hedef: sekiz milyon. Hikmet Bey’in bağımsız ekspertizi. Beşi peşin, torununun ameliyatı için. Üçü taksitle.'],
      [N, 'Sayaç: beş milyon iki yüz bin. Peşin için iki yüz bin eksik. Ama taksit planı için bir de kefil, bir de güvence lazım. Avukat dedi ki noterde, imza anında, beş milyon nakit ya da teminat mektubu.'],
      [N, 'Ve noter randevusu yarından sonra. Saat on.']],
      next: 'i1c' },

    i1c: { set: 'kafe', on: ['cansu', 'emre'], lines: [
      [N, 'Cansu dükkânda kalıyor. Öğleden sonra. Kot, tişört, sırt çantası. Bir büyüme müdürü değil artık. Bir tezgâhın önünde, bir tost bekleyen biri. Emre yapıyor. Cansu izliyor.'],
      ['cansu', 'Altı yıl TostLab’de çalıştım. Bir kere bile tost yapmadım. Biliyor musun? Yapmadım. Sunum yaptım. “Tost deneyimi.” “Tost yolculuğu.” Bir kere bile bir tost makinesinin kapağını kaldırmadım.'],
      ['emre', 'Gel, yap. Ben öğretirim. Üç dakika.'],
      [N, 'Cansu tezgâhın arkasına geçiyor. Emre bir önlük veriyor. Cansu takıyor. Emre gösteriyor: ekmek, tereyağı, kaşar, bir tutam kekik, Sevgül Teyze’nin icadı. Kapak. Bekle. Cansu bekliyor. Makineye bakıyor. Gözleri dolu.'],
      ['cansu', 'Bu çok... bu çok basit. Biz bunu on iki adımlık bir süreçle yapıyoruz. Bir tabletten. Her adım kronometreli. Personel kaşarı tartıyor. Yirmi iki gram. Bir gram fazla olursa uyarı.'],
      [N, 'Tost hazır. Cansu çıkarıyor. Kenarı biraz yanık. Necmettin Bey’in sevdiği gibi. Cansu tostu ikiye kesiyor. Bir yarısını sana, bir yarısını Emre’ye uzatıyor. Kendisi yemiyor.'],
      ['cansu', 'Siz yiyin. Ben yapmak istedim sadece. Bir kere. Bir şey yapmak. Elimle.'],
      [N, 'Tostu yiyorsun. Emre de. Fena değil. Biraz fazla kekik. Ama iyi. Emre “ilk tostun mu bu?” diyor. Cansu başını sallıyor. Emre telefonunu çıkarıyor. Bir fotoğraf. Cansu, önlüklü, tezgâhın arkasında. “TostLab’in eski büyüme müdürü ilk tostunu yaptı” diye paylaşmıyor. Cansu’ya gönderiyor sadece. “Hatıra” diyor.'],
      [N, 'Cansu fotoğrafa bakıyor. Uzun. Sonra önlüğü çıkarıyor. Katlıyor. Tezgâha bırakıyor. “Yarın gelirim” diyor. “Bir tane daha yapmak için. Ücretsiz çalışırım. Altı yıl sunum yaptım, biraz tost yapayım.”']],
      next: 'i1d' },

    i1d: { set: 'resmi_daire', on: ['melis'], tepki: [{ satir: 4, secenekler: [{ t: 'Islak imza, Melis!', y: 1, ifade: 'kahkaha', cevap: 'Kalemi suya mı batırayım?' }, { t: '(listeye bak)', y: 0 }, { t: 'Bunu okudun mu?', y: -1, cevap: 'Üç kere. Sen okumadın.' }] }], lines: [
      [N, 'Aynı gün, ikindi. Şişli. Noterlik. İkinci kat. Bir sıra numarası makinesi, bir televizyon, kimsenin izlemediği bir yemek programı.'],
      [N, 'Sıra numarası yüz on yedi. Ekranda yetmiş dört. Melis numaraya bakıyor, sonra ekrana. Laptopunu açıyor. Bir tablo. “Ortalama işlem süresi dört dakika” diyor. “Üç saat yirmi dakika.”'],
      [N, 'Bir buçuk saat sonra masa. Bir katip, gözlükleri burnunun ucunda. Bir liste uzatıyor. Randevu için gerekenler. On iki madde.'],
      [N, 'Kimlik aslı. Kimlik fotokopisi. Tapu fotokopisi. Ekspertiz raporu. Kontratın aslı, 1998. Önalım bildirimi. Ödeme belgesi. Bir de “satıcının ıslak imzalı muvafakati.”'],
      ['melis', 'Islak imza. Plazada altı yıl dijital imza attım. Bir kere bile ıslak bir şey imzalamadım. Kalemin mürekkebi mi ıslak oluyor?'],
      [N, 'Katip Melis’e bakıyor. Gözlüğünün üstünden. “Mavi kalem” diyor. “Siyah olmaz. Tükenmez olmaz. Dolma kalem olursa iyi olur.” Melis not alıyor. Laptopuna. Katip laptopa bakıyor. Bir şey demiyor.'],
      [N, 'Kontratın aslı. Rıza Dayı’nın 1998 kontratı. Katip sararmış kâğıdı ışığa tutuyor. Yedinci maddeyi okuyor. Dudakları kıpırdıyor. Sonra sana bakıyor.'],
      [N, '“Bunu kim yazdırmış?” diyor. Söylüyorsun. Rıza Dayı. Avukat bir yeğen, 1998. Katip kontratı masaya bırakıyor, avucuyla düzeltiyor. “Böyle madde artık kimse yazdırmıyor” diyor. “Yazık.”'],
      [N, 'Randevu kâğıdı çıkıyor yazıcıdan. Yarından sonra. Saat on. Katip kâğıdı uzatırken bir şey daha söylüyor, alçak sesle. “Feriköy’deki tostçu siz misiniz? Kızım yayından iki hisse aldı. Bana sormadan.”']],
      next: 'i2' },
    i2: { set: 'sokak', mood: 'gece', on: ['tuncay', 'anne', 'sevgul'], lines: [
      [N, 'Gece. Dükkânın önü. Kaldırımda bir masa. Etrafında sen, annen, Tuncay, Sevgül Teyze, Melis. Rıza Dayı taburesinde. Masada Melis’in laptopu, bir tablo, bir de bir tencere dolma, annenin. Kimse yemiyor.'],
      [N, 'İki yüz bin eksik peşinat. Ve taksitler için bir güvence. Aylık yüz yirmi beş bin, iki yıl. Bir tost dükkânından.'],
      [N, 'Tuncay’ın kavanozu çoktan sayaçta. Dört yüz on iki bin. Ortak olarak ya da borç olarak.', '!kavanoz_red'],
      [N, 'Tuncay’ın kavanozu hâlâ tezgâhın üstünde. Kapağı kapalı. Dört yüz on iki bin. “Fikrin değişirse” demişti. Değişti mi?', 'kavanoz_red'],
      [N, 'Annen bileziğini çoktan vermiş. Ya da kredi için evini teminat göstermeye hazır. Babanın evini.', 'plan_kredi'],
      [N, 'Annen bileziğini çoktan vermiş. Bir hisse olarak.', 'plan_hisse'],
      [N, 'Sevgül Teyze mahalleyi bir kez daha dolaşmaya hazır. Her kapıyı. Bir hafta önce çaldığı kapıları bir daha.'],
      [N, 'Masadaki herkes sana bakıyor. Son bir hamle. Kimden? Nasıl?']],
      ipucu: 'Son iki yüz bin ve bir güvence. Hangi kapıyı çalacağın, bu dükkânın sonunda kimin dükkânı olacağını belirler.',
      choices: [
        { t: '“Tuncay abi, kavanozu açalım. Tabelaya adın yazılsın. Gerçekten ortak.”', to: 'i2b', set: 'son_kampanya_tuncay', guven: { mahalle: +1 } },
        { t: '“Anne, evin teminatı. Ben iki yılda öderim. Söz.”', to: 'i2b', set: 'son_kampanya_anne', guven: { kasa: +1 } },
        { t: '“Sevgül Teyze, son tur. Ama bu sefer ben de geliyorum. Her kapıda ben konuşacağım.”', to: 'i2b', set: 'son_kampanya_mahalle', guven: { mahalle: +2 } },
        { t: '“Kimseden bir şey istemeyeceğim artık. Yeterince istedim. Gerisini kendim bulurum.”', to: 'i2b', set: 'son_kampanya_yok', guven: { mahalle: -1 } }] },

    i2b: { set: 'sokak', mood: 'gece', on: ['tuncay', 'anne', 'sevgul', 'kerem'], lines: [
      [N, 'Tuncay kavanoza bakıyor. Sonra sana. Sonra Rıza Dayı’ya. Rıza Dayı başını sallıyor. Tuncay kavanozun kapağını açıyor. Dibinde, kırmızı kumaşın altında, bir şey daha var. Bir zarf. “Bunu da saymamıştım” diyor. “Kızımın burs fazlası. İki yüz bin. Kızım dedi ki ‘baba, Rıza amcanın dükkânına.’”', 'son_kampanya_tuncay'],
      [N, 'Melis tahtaya yazıyor. Beş milyon dört yüz bin. Peşin tamam. Tuncay mikrofonunu alıyor. “Feriköy! Tuncay Kokoreç ile Rıza’nın Yeri ortak oldu! Kokoreç-tost geliyor!” Gece yarısı, ama birkaç pencere açılıyor, birkaç alkış.', 'son_kampanya_tuncay'],
      [N, 'Annen bir süre bir şey söylemiyor. Sonra çantasından bir zarf çıkarıyor. Tapu fotokopisi. Babanın evi, Şişli, üçüncü kat. Masaya koyuyor. “Baban bu evi bana bıraktı” diyor. “Şimdi Rıza’nın dükkânına kefil olsun. Baban da Rıza’nın tostunu severdi. Pazar sabahları.”', 'son_kampanya_anne'],
      [N, 'Bir teminat. Bir ev. Bir aile. Melis tabloya yazıyor. Güvence tamam. Peşin için iki yüz bin hâlâ eksik. Ama annen omuz silkiyor. “Bankayı ben ararım” diyor. “Otuz yıl o gişede oturdum. Bir iki yüz bin bulurum.”', 'son_kampanya_anne'],
      [N, 'Gece yarısı. Sevgül Teyze ile kapı kapı. Kırk yıllık mahalle. Uyuyan kapılar. Ama ışıklar yanıyor, birer birer. Sen konuşuyorsun. Her kapıda. Plaza’dan, istifadan, Rıza Dayı’dan, tabureden, fareden, mumlardan.', 'son_kampanya_mahalle'],
      [N, 'Sabah dörtte sayaç: beş milyon dört yüz bin. İki yüz kapı. Bir kapı bile kapanmadı yüzüne. Biri on lira verdi, biri on bin. Bir çocuk kumbarasını kırdı. Sevgül Teyze sabah dörtte taburesine çöktü. “Kırk yıl” dedi. “Rıza bile bunu yapamadı.”', 'son_kampanya_mahalle'],
      [N, 'Masadakiler birbirine bakıyor. Tuncay kavanozun kapağını açmıyor. Annen tapuyu çantasından çıkarmıyor. Sevgül Teyze listesini katlıyor. “Peki” diyor. “Kendin bul.” Kimse kızmıyor. Ama kimse de kalmıyor. Masa boşalıyor. Sabaha kadar bankaları arıyorsun, kredi kartlarını, eski plaza arkadaşlarını. Gece dörtte sayaç: dört milyon sekiz yüz bin.', 'son_kampanya_yok'],
      [N, 'Ve sabah altıda bir araba duruyor dükkânın önünde. Beyaz. Belediyenin logosu. Kerem iniyor. Sivil. Arkasında dört zabıta daha. Hepsi sivil. Ellerinde bir zarf.', '!son_kampanya_yok'],
      [N, 'Ve sabah altıda bir araba duruyor dükkânın önünde. Beyaz. Belediyenin logosu. Kerem iniyor. Tek başına. Elinde bir zarf. Zabıta ekibi bir şey toplamış, ama zarfı sana uzatırken gözlerini kaçırıyor. Kimse ondan istememiş. Kendisi getirmiş.', 'son_kampanya_yok'],
      ['kerem', 'Zabıta müdürlüğü. Bütün ekip. Kimse emir vermedi. Kendiliğinden toplandı. Kırk iki hisse. Her biri bin lira. Bir de bir not, müdürümüzden: “Rıza’nın tostunu yemeyen zabıta yoktur.”'],
      [N, 'Kırk iki bin. Melis tahtaya yazıyor. Tebeşir kırılıyor. Yenisini almıyor. Parmağıyla yazıyor.']],
      next: 'i2c' },

    i2c: { set: 'sokak', on: ['sevgul', 'tuncay'], lines: [
      [N, 'Ertesi gün. Noterden önceki gün. Dükkânda bir hareket. Melis’in tablosu kara tahtada. Rakamlar. Sayaç. Kavanoz. Zabıta zarfı. Mahalle zarfı. Annenin birikimi. Bir rakam eksik hâlâ. Her saat biraz azalıyor.'],
      [N, 'Öğlen manav Hilmi geliyor. Bir zarf. “Dün akşam düşündüm” diyor. “Kırk yıl yan yana durduk Rıza’yla. Ben de bir hisse alayım. Ama bir şartım var. Tostta benim domatesim olacak. Başkasınınki değil.” Melis tahtaya yazıyor. Bir rakam daha.'],
      [N, 'İkindi kasap Necati. Bir zarf. Bir şart: “Sucuklu tost menüde kalacak. Benim sucuğumla.” Fırıncı Kemal. Bir zarf. Bir şart: “Ekmek benden.” Herkesin bir şartı var. Hepsi aynı şart: “Ben de burada olayım.”'],
      [N, 'Sevgül Teyze taburesinde bir liste tutuyor. Kimin ne verdiği değil. Kimin ne şart koyduğu. “Bu bir kooperatif değil” diyor. “Bu bir mahalle sözleşmesi. Kırk yıl sonra torunlar okusun. Kim ne istemiş.”'],
      ['sevgul', 'Benim şartım ne biliyor musun? Taburem. Bir de çayım. Bedava değil. Ben her gün ödeyeceğim. Kırk yıl bedava içtim. Rıza vermedi parayı almaya. Artık hissedarım. Hissedar çayını öder.'],
      [N, 'Tuncay karşıdan geliyor. Elinde bir şey yok. Kavanozu zaten verdi ya da vermedi. Ama elinde bir kâğıt. Bir müzik kâğıdı. Bir şarkı sözü. Kendi yazmış.'],
      ['tuncay', 'Yarın noterden sonra söyleyeceğim. Ne olursa olsun. Kazansak da kaybetsek de. Adı “Feriköy’de Bir Tabure.” Arabesk. Gözyaşı garantili.'],
      [N, 'Tuncay kâğıdı Sevgül Teyze’ye uzatıyor. Sevgül Teyze okuyor. Dudakları kıpırdıyor. Gözleri doluyor. Sonra kâğıdı geri veriyor. “Kafiye bozuk” diyor. “Ama güzel. Söyle.”'],
      [N, 'Akşamüstü bir rakam hâlâ eksik. Melis tahtaya bakıyor. Sonra sana. “Sabaha kadar” diyor. “Sabaha kadar bir şey olur. Bu mahallede her zaman sabaha kadar bir şey olur.”']],
      next: 'i3' },

    i3: { set: 'sokak', mood: 'gece', on: ['melis', 'kerem', 'riza'], lines: [
      [N, 'Ertesi gece. Noterden önceki son gece. Dükkânın önü. Kepenk yarıda. Kaldırım boş. Yorgunluk, sessizlik. Yarın saat on. Noter. Hikmet Bey. İmza. Beş milyon peşin, üç milyon taksit.'],
      [N, 'Rıza Dayı taburesinde. Uyumak için evine gitmesi lazım ama gitmiyor. Doktor “dinlen” dedi. Rıza Dayı “taburede dinlenirim” dedi.'],
      [N, 'Melis kaldırımın kenarında, laptopu kapalı. İlk defa kapalı. Elinde bir çay.'],
      [N, 'Tezgâhın üstünde bir dolma kalem. Mavi mürekkepli. Melis bugün kırtasiyeden almış, katibin dediği gibi. Kapağında küçük bir etiket: “Islak imza için.”'],
      [N, 'Tuncay’ın dükkânı kapalı. Ama içeride bir ışık. Camdan bir gölge görünüyor, bir ileri bir geri. Şarkısını çalışıyor. Ara ara bir nota kayıyor, sonra bir öksürük, sonra yine baştan.'],
      [N, 'Kerem sokağın başında, arabasının yanında. Nöbeti bitmiş. Ama gitmemiş. Bekliyor. Kime, neye?'],
      [N, 'Bir hafta, iki hafta, bir ay. Plazadan bir tostçuya. Bir dükkân, bir mahalle, bir dava, bir kavanoz, bir fare, bir zincir. Ve yarın sabah onda bir imza.'],
      [N, 'Bu gece kimin yanında olmak istiyorsun?']],
      ipucu: 'Son gece. Kimin yanına oturduğun, yarın imzadan sonra kimin yanında duracağını belirleyebilir.',
      choices: [
        { t: 'Melis’in yanına otur. Çayından bir yudum al.', to: 'i3b', set: 'gece_melis', guven: { melis: +2 } },
        { t: 'Sokağın başına yürü, Kerem’in yanına. “Nöbetin bitti, neden gitmedin?”', to: 'i3b', set: 'gece_kerem', guven: { kerem: +2 } },
        { t: 'Rıza Dayı’nın taburesinin yanına, kaldırıma otur. Bu gece onun gecesi.', to: 'i3b', set: 'gece_riza', guven: { riza: +2 } }] },

    i3b: { set: 'sokak', mood: 'gece', on: ['melis', 'kerem', 'riza'], son: true, lines: [
      [N, 'Melis’in yanına oturuyorsun. Melis çayı uzatıyor. Bir yudum. Melis başını omzuna yaslıyor. “Altı yıl yan masandaydım” diyor. “Hiç böyle oturmadık. Şimdi yarın bir dükkân alıyoruz. Biz. Ben de bir hisse aldım biliyor musun? Yirmi tane. İstifa tazminatımla.”', 'gece_melis'],
      ['melis', 'Bir de bir şey söyleyeceğim. Ya da söylemeyeceğim. Yarın imzadan sonra söylerim. Belki.', 'gece_melis'],
      [N, 'Kerem’in yanına yürüyorsun. Kerem arabasına yaslanmış. Seni görünce doğruluyor. “Nöbet” diyor. “Bitti. Ama ben... ben bir aydır her gün bu sokaktan geçiyorum. Güzergâhımda olduğu için. Sonra güzergâhımda olmasa da geçtim. Şimdi nöbetim bitti ve hâlâ buradayım. Bu bir yönetmeliğe girer mi bilmiyorum.”', 'gece_kerem'],
      [N, 'Kerem cebinden bir şey çıkarıyor. Bir makbuz. Bir ceza makbuzu. Boş. Üstüne bir şey yazmış, el yazısıyla: “Uyarı: Yarın imzadan sonra bir kahve. Tam fiyat.” Uzatıyor. Kulakları kızarmış.', 'gece_kerem'],
      [N, 'Rıza Dayı’nın taburesinin yanına, kaldırıma oturuyorsun. Rıza Dayı elini başına koyuyor. Saçını karıştırıyor. Çocukken yaptığı gibi.', 'gece_riza'],
      ['riza', 'Seksen dörtte bu taburede oturdum ilk defa. Gülsüm getirmişti. “Ayakta durma” dedi. “Bir dükkânın sahibi oturur.” Kırk yıl oturdum. Yarın sen oturacaksın. Ben de yanında. Kaldırımda. Yer değiştiriyoruz.', 'gece_riza'],
      [N, 'Saat gece yarısı. Telefonun çalıyor. Hikmet Bey. Gece yarısında. Sesi gergin.'],
      ['hikmet', 'Kötü bir haber var. TostLab mahkemeye gitti. Bu akşam. Ön satış sözleşmesinin feshine itiraz ettiler. İhtiyati tedbir istediler. Satış durdurulsun diye. Yarın sabah dokuzda hâkim karar verecek. Tedbir çıkarsa noterde imza atamayız.'],
      ['hikmet', 'Avukatım diyor ki hâkim mesajları görürse tedbir vermez. Ama mesajlar bir dosyada olmalı. Resmi. Yarın sabah dokuzda. Noterden bir saat önce. Adliyede.'],
      [N, 'Yarın sabah dokuz. Bir hâkim. On. Bir noter. Arada bir saat. Ve Rıza Dayı taburesinde, uyuyor, bıyığı her nefeste kıpırdıyor.']],
      gelecek: 'Final: sabah dokuzda adliyede bir hâkim, onda noterde bir imza; kepenk ya iner ya da kırk yıl daha açık kalır.' }
  }
};
