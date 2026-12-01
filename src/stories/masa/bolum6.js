import { N } from '../_ortak.js';

// Yanlış Masa · Sezon uzatması · Bölüm 6: "Masa 7 Kulübü"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Adadan dönüşün üçüncü günü. Ezgi annesinin evinde, çocukluk odasında. Telefonunun ekranı çatlak ama kamerası sağlam.
// Nermin Teyze rakibini yenmek için evinde "Masa 7 Kulübü" kuruyor: bütün bekârlar bir akşam yemeğinde. Toprak'la
// karada ilk kahve; Ceren sergi teklifiyle gelir. Martı Hesabı yuvanın fotoğrafını atar. Gece gazinonun çatısında
// yüzükler bulunur; aynı anda Deniz'in peçetesi (Madde 4) rüzgârla martının gagasına gider.
//
// Mekânlar: apartman (Nermin Teyze'nin apartman dairesi; Ezgi'nin çocukluk odası), kafe (sahil yolunda bir kafe),
//   gazino (düğünün yapıldığı eski gazino, boş salon), bahce (gazinonun terası ve çatısı, gece; 'gece' ışığı).
// Karakterler: Melis, mimar, dişçi, gazino bekçisi anlatıcı ağzından.
// Önceki bölümlerden okunan bayraklar: ezgi_dur, ezgi_saril, ezgi_bilet, bora_simdi, bora_defter, bora_sen, bahis_kabul,
//   bahis_karsi, bahis_melis, izmir_sor, gemi_git, gemi_kal, gemi_sus, yuva_toprak, yuva_deniz, yuva_sir, kahve_sonra,
//   kahve_iskele, sukran_hikaye, ceren_masa, madde4_ceren, haritasiz, harita_sende, foto_cuzdan.
// Bu bölümün bayrakları:
//   ezgi_affet / ezgi_bekle / ezgi_kendin        Ezgi'nin "Affetmeli miyim?" sorusu
//   tel_bak / tel_sor / tel_guven                Ezgi'nin çatlak telefonu
//   plan_ceren / plan_melis / plan_serbest       Masa 7 Kulübü'nün oturma planı
//   kahve_gercek / kahve_arkadas / kahve_ceren   karada ilk kahve (8. bölüm okur)
//   sergi_evet / sergi_kendin / sergi_sus        Toprak'ın sergisi ve otoportresi (8. bölüm okur)
//   oyun_deniz / oyun_toprak / oyun_teyze        teyzenin "doğru masa" oyunu
//   balkon_it / balkon_bira / balkon_sen         Ezgi ile Bora balkonda
//   hilmi_adres / hilmi_kese / hilmi_davet       nikâh memuru Hilmi Bey'in tokası (7. bölüm okur)
//   cati_deniz / cati_toprak / cati_yalniz       çatıya kiminle çıkılır
//   yuzuk_sen / yuzuk_deniz / yuzuk_cebe         yüzükler kimde kalır (10. bölüm okur)

export const cast = {};

const K = 'gece'; // gece çatısı

export const bolum6 = {
  start: 'm0',
  nodes: {
    m0: { set: 'apartman', bolum: 'Bölüm 6 · Masa 7 Kulübü', on: ['ezgi'], lines: [
      [N, 'Adadan döneli üç gün oldu. Ezgi üç gündür çocukluk odasından çıkmıyor. Odanın kapısında hâlâ on iki yaşında yapıştırdığı bir çıkartma var: “Girmeden önce düşün.”'],
      [N, 'Düşünüyorsun. Sonra giriyorsun. Ezgi yatağında, sırtı duvara dayalı, dizlerinin üstünde bir kutu kurabiye. Kurabiyeler teyzenin. Ezgi onları tek tek ikiye bölüp yalnızca yarısını yiyor.'],
      [N, 'Odada her şey yirmi yıl önceki gibi. Duvarda bir şarkıcının posteri, rafta bir sıra porselen bebek, masada kalem kutusu. Bir tek yatağın ucunda yeni bir şey var: bir gelinlik kutusu. Kapağı kapalı.'],
      [N, 'Pencerenin pervazında bir sıra saksı. Hepsi kurumuş, biri hariç: bir fesleğen. Ezgi onu üç gündür suluyormuş. Odadan çıkmadan, bir bardak suyla. Fesleğen bu odada hayatta kalan tek şey.'],
      [N, 'Ezgi seni görünce kurabiye kutusunu uzatıyor. Kutuda yarım kurabiyeler. Bütün kurabiyelerin öbür yarısı nerede, sormuyorsun. Ezgi’nin heyecanlanınca bir şeyleri ikiye ayırdığını biliyorsun.'],
      ['ezgi', 'Annem üç gündür kapının önünde. Sabah çorba bırakıyor, öğlen börek, akşam tatlı. Konuşmuyor. Nermin Hanım konuşmuyor. Dünyanın sonu geliyor herhalde.'],
      [N, 'Ezgi kapıyı gösteriyor. Kapının altından bir kâğıt girmiş, yarısı içerde, yarısı dışarıda. Teyzenin el yazısı: “Çorba soğuyor.” Altına bir saat yazılmış. Sonra üstü çizilmiş. Sonra yeniden yazılmış.'],
      ['ezgi', 'Bunu bu sabah attı. Saati üç kere değiştirmiş. Annem hayatında hiçbir şeyi üç kere değiştirmedi. Bir oturma planını bile.'],
      [N, 'Vapurda kolundan tutmuştun. Bora o yağmurun içinden taksitleri bağırmıştı. Ezgi bunu hatırlayınca dudağının kenarı kıvrılıyor; gülmemek için kurabiye ısırıyor.', 'ezgi_dur'],
      [N, 'İskelede ona sarılmıştın. Ezgi şimdi de yanına kayıp başını omzuna koyuyor. Yağmur yok ama kokusu hâlâ saçlarında gibi.', 'ezgi_saril'],
      [N, 'Ona biletini vermiştin. Şahidin bileti. Ezgi bileti aynanın kenarına sıkıştırmış; teyzenin fotoğraflarının yanına. “Dönüşü de geçerli” demiştin. Ezgi bunu tekrarlıyor, sesli.', 'ezgi_bilet'],
      [N, 'Komodinin üstünde telefonu duruyor. Ekranı bir örümcek ağı gibi çatlak. Çatlakların arasından bir mesaj görünüyor: Bora’dan. Bugün sabah gelmiş. Okunmuş. Cevaplanmamış.'],
      ['ezgi', 'Her sabah yazıyor. Saat yedide. Takım giyip parka gitmediğini söylüyor. Annemin defterinden iş ilanlarına bakıyormuş. Annemin defterinden! Kırk yıllık rehber.', 'bora_defter'],
      ['ezgi', 'Her sabah yazıyor. Saat yedide. O akşam koşarak bana gelmiş, vapuru kaçırmış. Yokuşu koşarak inmiş; takımıyla. Bir dizini yaralamış. Fotoğrafını yolladı. Yarası güvercine benziyor.', 'bora_simdi'],
      ['ezgi', 'Her sabah yazıyor. Saat yedide. Sen bana söyledin diye bana kızgın değil. Sana teşekkür ediyor. Bu beni daha çok kızdırıyor.', 'bora_sen'],
      [N, 'Ezgi telefonu alıp ekranı sana çeviriyor. Bora’nın bu sabahki mesajı: “Bugün bir iş görüşmem var. Takım giyiyorum. Bu sefer gerçekten.” Altında bir fotoğraf: Bora, aynada, kravatı yamuk.'],
      ['ezgi', 'Söyle bana. Kuzenim olarak. Şahidim olarak. Yalan söyleyeni affetmeli miyim? Üç hafta, bir martı, dokuz taksit. Affetmeli miyim?']],
      ipucu: 'Ezgi bu soruyu herkese sordu ama yalnızca senin cevabını bekliyor. Cevabın bu akşamki sofraya kadar taşınacak.',
      choices: [
        { t: '“Affet. Ama ona bir taksit de sen ödet.”', to: 'm0b', set: 'ezgi_affet', guven: { nermin: +1 } },
        { t: '“Bekle. Biraz daha. Yüzükler bulunana kadar.”', to: 'm0b', set: 'ezgi_bekle', guven: { deniz: +1 } },
        { t: '“Bunu bana sorma. Aynaya sor. Hep aynaya sorarsın.”', to: 'm0b', set: 'ezgi_kendin', toast: 'Ezgi aynaya döndü.' }] },

    m0b: { set: 'apartman', on: ['ezgi'], lines: [
      [N, 'Ezgi gülmeye başlıyor. “Bir taksit” diyor. “En pahalısını.” Kurabiyenin öbür yarısını da yiyor. Bütün bir kurabiye. Üç günde ilk kez.', 'ezgi_affet'],
      [N, 'Ezgi başını sallıyor. “Yüzükler bulunana kadar” diyor. “Martı izin verirse.” Telefonu ters çevirip komodine koyuyor. Ama elini üstünden çekmiyor.', 'ezgi_bekle'],
      [N, 'Ezgi aynaya dönüyor. Gardırobun kapağındaki boy aynası. Uzun süre bakıyor. Sonra aynadaki kendine bir şey fısıldıyor; duymuyorsun. Ayna duyuyor.', 'ezgi_kendin'],
      [N, 'Telefon komodinin üstünde. Çatlak ekran tavana bakıyor. Bora iskelede, yağmurda bunu söylemişti: Ezgi’nin telefonunun camı çatlak. Martı Hesabı’nın fotoğraflarının köşesinde bir çizgi var.'],
      [N, 'Ama ekran çatlağı ile kamera çatlağı aynı şey değil. Fotoğrafın köşesindeki çizgi ancak arkadaki küçük camın çatlağından gelir. Toprak böyle demişti; ya da sen böyle anlamıştın.'],
      [N, 'Kalkış vapurunda üç kişi vardı. Ezgi, Saadet Hanım, Şükran Hanım. Ezgi’nin telefonu şimdi bir kol boyu ötende. Arkası komodine dönük.'],
      [N, 'Ezgi o vapurda tek başına bir sıraya oturmuştu, diye anlatmıştı Bora. Saadet Hanım yanına gelmiş, eline bir kuğu tutuşturmuş. Şükran Hanım ise en arkada, şemsiyesini kurutmuş. Kim kimi görmüş, bilmiyorsun.'],
      [N, 'Ezgi’nin fotoğraf çekmeyi sevdiği doğru. Çocukken bir makinesi vardı, plastik, sarı. Her doğum gününde herkesi çekerdi. Ama kendini hep kadrajın ortasına koyardı; makineyi ters çevirerek.'],
      [N, 'Ezgi aynanın önünden dönüyor. Gözleri telefonda, sonra sende. Senin yüzünü yirmi beş yıldır okuyor. Okuyor.'],
      ['ezgi', 'Ne? Neye bakıyorsun öyle? Telefonuma mı? Annem de üç gündür aynı şekilde bakıyor. Sanki içinde bir şey saklıyormuşum gibi.'],
      ['ezgi', 'Aile grubundaki fotoğraflar mı? Sen de mi? Annem beni sorguladı. Sabah çorbayla. Kaşığı ağzıma götürürken sordu: “Kızım, sen misin?” Ben miyim?'],
      [N, 'Ezgi gülüyor ama yarım. Bir eli telefonun üstünde, bir eli gelinlik kutusunun kapağında. Bir an ikisinden birini sana uzatacakmış gibi duruyor. Ne yapacaksın?']],
      ipucu: 'Bir telefonun arkasına bakmak bir şüpheyi bitirir ama bir güveni çizer. Sormak ikisinin arası. Hiç bakmamak da bir cevaptır.',
      choices: [
        { t: 'Telefonu al, ters çevir, kameraya bak', to: 'm1', set: 'tel_bak', toast: 'Ezgi kaşlarını kaldırdı.' },
        { t: '“Sen misin, Ezgi? Bir kere sor, bir kere cevap ver.”', to: 'm1', set: 'tel_sor', guven: { nermin: +1 } },
        { t: 'Telefona dokunmadan gelinlik kutusunu aç: “Bana gelinliği göster.”', to: 'm1', set: 'tel_guven', guven: { deniz: +1 } }] },

    m1: { set: 'apartman', on: ['nermin', 'ezgi'], lines: [
      [N, 'Telefonu ters çeviriyorsun. Arkadaki kamera camı pırıl pırıl. Tek bir çizik yok. Ekran çatlak, kamera sağlam. Ezgi kollarını kavuşturuyor. “Memnun musun dedektif?” Kurabiyeyi ikiye bölüyor. Sana küçük yarısını veriyor.', 'tel_bak'],
      [N, 'Ezgi sana bakıyor. Yirmi beş yıllık bakış. “Ben değilim” diyor. “Ben fotoğraf çeksem kendimi de kadraja koyardım. Biliyorsun.” Telefonu ters çevirip kamerayı gösteriyor. Cam pırıl pırıl.', 'tel_sor'],
      [N, 'Kutuyu açıyorsun. İçinde gelinlik, kâğıtlara sarılı. Ezgi dantel kolunu çıkarıp sana gösteriyor. Kolun ucunda kınanın turuncu gölgesi; senin avucundan geçmiş. Ezgi “Silmedim” diyor. Telefonu umursamıyorsun. Ezgi bunu görüyor.', 'tel_guven'],
      [N, 'Kapı çarpılarak açılıyor. Nermin Teyze eşikte. Önlüğü belinde, elinde bir tahta kaşık, saçında un. Üç gündür konuşmayan kadın, birden, bütün gücüyle konuşmaya başlıyor.'],
      ['nermin', 'Bu akşam burada bir yemek var. Masa 7 Kulübü. Kuruluş yemeği. Bütün bekârlar gelecek. Şükran’ın Asıl Masa’sına karşı benim Yanlış Masa’m.'],
      ['ezgi', 'Anne, ben de mi bekârım şimdi?'],
      ['nermin', 'Sen evlisin kızım. Kanunen. Annene göre yarım. Kocan da geliyor. Garson olarak. İş buldum ona.'],
      [N, 'Ezgi yataktan fırlıyor. Kurabiye kutusu halıya devriliyor; yarım kurabiyeler bir çember çizerek yuvarlanıyor. “Bora buraya mı geliyor?” Teyzen kaşığı indirmiyor. “Garson olarak” diyor. “Kocan olarak değil. Henüz.”'],
      [N, 'Ezgi’nin ağzı açık kalıyor. Teyzen tahta kaşığı bir asa gibi kaldırıyor. “Yarı zamanlı” diyor. “Benim evimde. Bu akşam. Yemeği servis edecek, bulaşığı yıkayacak. Para da vereceğim. Damadıma iş bulamazsam kime bulurum?”'],
      [N, 'Bora’ya defteri önermiştin. Teyzen defterden ona kırk yıllık bir rehber çıkarmamış; kendi mutfağını çıkarmış. Teyzen bir şeyi kendi masasında halletmeyi sever.', 'bora_defter'],
      [N, 'Teyzenin salonu bir düğün salonu gibi hazırlanmış. Uzun bir masa, iki uzatma, on dört sandalye. Her tabakta bir kart. Masanın ortasında kalp biçimli bir aranjman; çiçekçi aynı, kalp aynı, kurdele aynı.'],
      [N, 'Teyzen elindeki kâğıdı sana uzatıyor. Oturma planı. Listede tanıdık isimler: mimar, dişçi, dayı oğlu, Ceren. Bir de yeni bir isim, kırmızı kalemle eklenmiş: Melis.'],
      [N, 'Kâğıdın kenarında teyzenin karalamaları. Oklar, çarpılar, bir köşede küçük bir martı çizimi. Martının üstü çizilmiş. Altına yazılmış: “Fotoğrafçı da gelsin mi? Kim olduğunu bilsem davet ederdim.”'],
      ['nermin', 'Aile grubundaki o numaraya da yazdım. Davetiye gönderdim. Masa 7 Kulübü, saat sekiz, adres. Cevap vermedi. Ama mesajı okudu. İki mavi tik. Okudu ve sustu.'],
      ['nermin', 'Melis’i de çağırdım. Şükran’ın yeğenini. Düşmanını tanımak istersen onu sofrana oturt, derdi annem. Şimdi onu Deniz’den uzaklaştıracak birinin yanına koyacağız.'],
      [N, 'Bahsi teyzenin defterinin üstüne elini koyarak kabul etmiştin. Teyzen bunu hatırlıyor; kâğıdı sana bir ordu komutanının haritası gibi uzatıyor.', 'bahis_kabul'],
      [N, 'Adada iki defteri de kapatın demiştin. Teyzen yine de kâğıdı sana uzatıyor. “Bahis değil bu” diyor. “Sadece bir yemek.” Yalan söylerken gözlerini kırpmıyor; bu sefer kırpıyor.', 'bahis_karsi'],
      [N, 'Adada Melis’in haritasına gitmiştin. Teyzen bunu unutmamış. “Sen onu tanıyorsun” diyor. “Kimin yanında güleceğini bilirsin.”', 'bahis_melis'],
      [N, 'Kâğıtta iki sandalye boş. Mimarın yanı ve dişçinin yanı. Teyzen kalemi sana uzatıyor. Ezgi yataktan omzunun üstünden bakıyor. Kimi nereye oturtacaksın?']],
      ipucu: 'Bir oturma planı bir gecelik bir haritadır. Bu masada kimin kimin yanında oturduğu, bahsin kaderini de değiştirebilir.',
      choices: [
        { t: 'Ceren’i mimarın yanına yaz', to: 'm2', set: 'plan_ceren', guven: { nermin: +1 } },
        { t: 'Melis’i mimarın yanına yaz', to: 'm2', set: 'plan_melis', guven: { nermin: +1, deniz: -1 } },
        { t: 'Kartları topla: “Bu akşam herkes istediği yere otursun teyze.”', to: 'm2', set: 'plan_serbest', guven: { nermin: -1, deniz: +1 }, toast: 'Nermin Teyze tahta kaşığı bıraktı.' }] },

    m2: { set: 'kafe', on: ['toprak'], lines: [
      [N, 'Teyzen kartı alıp mimarın yanına koyuyor. “Ceren” diyor. “Mimar kırmızıdan korkardı. Ceren artık lacivert giyiyor. Uyar.” Ezgi yataktan “Anne, bu bir bilim mi?” diye soruyor. “Bilimden eski” diyor teyzen.', 'plan_ceren'],
      [N, 'Teyzen kartı alıp mimarın yanına koyuyor. “Melis” diyor. “Mimar bina çizer, Melis harita. İkisi de cetvel sever.” Gözleri parlıyor. Şükran’ın satranç tahtasında ilk hamleyi yaptı.', 'plan_melis'],
      [N, 'Kartları topluyorsun. Teyzen ellerine bakıyor; kartlara, sana, boş tabaklara. Bir an konuşmuyor. Sonra kartları senden alıp önlüğünün cebine koyuyor. “Peki” diyor. “Bir gece.” Bu kelimeyi söylemek ona çok pahalıya patlıyor.', 'plan_serbest'],
      [N, 'Öğleden sonra. Sahil yolunda küçük bir kafe. Camları denize bakıyor. Masalar mermer, sandalyeler hasır. Tezgâhın arkasında bir kahve makinesi buhar çıkarıyor; bir lokomotif gibi.'],
      [N, 'Toprak cam kenarındaki masada. Fötrü masanın üstünde, makinesi yok. İlk kez makinesiz görüyorsun onu. Elleri ne yapacağını bilmiyor; peçeteyi katlıyor, açıyor.'],
      [N, 'Karada içilecek kahve. Adada söz verdiğin kahve. Kara burası; sahil yolu, asfalt, bir kafe. Toprak seni görünce ayağa kalkıyor. Sandalyeni çekiyor. Bunu yaparken biraz utanıyor.', 'kahve_sonra'],
      [N, 'İskelede sade bir kahve içmiştin onun yanında. Bugün masada iki fincan daha var. İkisi de sade. Toprak artık biliyor.', 'kahve_iskele'],
      ['toprak', 'Makineyi evde bıraktım. Bir kez bıraktım ve bütün yol boyunca bin kare kaçırdım. Bir çocuk martıya ekmek attı. Bir yaşlı adam simidini denize düşürdü. Hiçbirini çekmedim. Hepsini gördüm.'],
      [N, 'Kahveler geliyor. Toprak fincanını iki eliyle tutuyor. Kahvenin buharı yüzüne vuruyor. Bir süre konuşmuyorsunuz. Kafenin radyosunda eski bir şarkı çalıyor; gazinonun afişindeki şarkıcınınki olabilir.'],
      [N, 'Pencerenin önünden bir martı geçiyor. İkiniz de başınızı çeviriyorsunuz; aynı anda. Sonra aynı anda gülüyorsunuz. Bu şehirde artık hiçbir martıya rahat bakamıyorsunuz.'],
      ['toprak', 'Sana bir şey söyleyeyim mi? Ben de aile grubundayım. Teyzen ekledi. Martı Hesabı’nın her karesine bakıyorum. Kıskanıyorum. Fotoğraflarını değil. Cesaretini. Kimseden izin almadan çekiyor.'],
      ['toprak', 'Kemeraltı’nı sormuştun adada. Karar verdim. Stüdyoyu satın alacağım. Param yok. Ama bir yolu var. Bir sergi.', 'izmir_sor'],
      ['toprak', 'Babamın stüdyosu satılıyor, biliyor musun? Kemeraltı’nda. Ev sahibi bir ay verdi. Karar verdim. Satın alacağım. Param yok. Ama bir yolu var. Bir sergi.', '!izmir_sor'],
      ['toprak', 'Üç yüz düğün. Çektiğim ama kimseye vermediğim kareler. Gelinin değil, gelinin annesinin yüzü. Damadın değil, damadın ayakkabısının bağı. Bir galeri istiyor onları. Satılırsa stüdyo benim.'],
      [N, 'Kafenin kapısı açılıyor. Rüzgârla birlikte biri giriyor. Lacivert bir elbise, bileğinde ince altın bir bilezik, elinde bir dizüstü bilgisayar. Ceren.'],
      [N, 'Ceren masanıza geliyor. Bir sana, bir Toprak’a bakıyor. “Kötü bir zamanlama mı?” diye soruyor. Cevap beklemeden oturuyor. Bilgisayarını açıyor.'],
      ['ceren', 'Sergiyi ben kuracağım. Toprak bana sordu. Kına gecesinde bir gösteriyi berbat ettim; bu sefer düzgün yapacağım. Kimsenin peçetesi perdeye yansımayacak.'],
      [N, 'Ceren düğünde Masa 7’ye seninle dönmüştü. Elini tutmuştun. Şimdi masaya oturup sana göz kırpıyor; o geceden kalma bir köprü.', 'ceren_masa'],
      [N, 'Ceren düğünde sana Madde 4’ün ilk yarısını okumuştu. Şimdi bilgisayarına bakarken bir an duraksıyor; o yarım cümle ikinizin arasında hâlâ asılı.', 'madde4_ceren'],
      [N, 'Ceren’in bileziği masanın mermerine değip küçük bir ses çıkarıyor. Toprak fincanını bırakıyor. Ceren sana dönüyor. Bu kahve bir buluşma mıydı, bir iş toplantısı mı? Herkes senden bir cevap bekliyor.']],
      ipucu: 'Karadaki ilk kahve. Ona ne ad verirsen, Toprak o adı bir film rulosunun üstüne yazacak.',
      choices: [
        { t: '“Ceren, bize on dakika ver. Bu kahve bir buluşma.”', to: 'm2b', set: 'kahve_gercek', guven: { toprak: +1 } },
        { t: '“Otur Ceren. Bu bir arkadaş kahvesi. Serginin ilk toplantısı.”', to: 'm2b', set: 'kahve_arkadas', guven: { deniz: +1 } },
        { t: '“Ceren, sen de bir kahve al. Bu sergiyi üçümüz kuracağız.”', to: 'm2b', set: 'kahve_ceren', guven: { toprak: +1, nermin: +1 } }] },

    m2b: { set: 'kafe', on: ['toprak', 'ceren'], lines: [
      [N, 'Ceren bilgisayarını kapatıyor. Yavaşça. “On dakika” diyor. “Saatime bakıyorum.” Kalkıp tezgâha gidiyor. Bir sırtı size dönük duruyor, bir de yüzü cama dönük; camda ikinizin yansıması var. Ceren camdan bakıyor ve gülümsüyor.', 'kahve_gercek'],
      [N, 'Toprak fincanını yeniden eline alıyor. Bir şey diyor ama sesi bir an kayboluyor. Sonra yeniden başlıyor: “Buluşma. Not ettim. Bir rulonun üstüne yazacağım.”', 'kahve_gercek'],
      [N, 'Ceren oturuyor. Toprak bir an sana bakıyor; bakışında küçük bir şey sönüyor, sonra hemen yerine başka bir şey yanıyor. “Arkadaş” diyor. “İyi bir kelime. Sağlam. Kolay kırılmaz.”', 'kahve_arkadas'],
      [N, 'Ceren tezgâha gidip bir kahve alıyor. Üç fincan bir masada. Toprak üçüne birden bakıyor; bir kompozisyona bakar gibi. “Üçgen” diyor. “En sağlam biçim. Mimar öyle der.”', 'kahve_ceren'],
      [N, 'Ceren bilgisayarı açıyor. Ekranda bir galeri planı. Duvarlar, numaralar, her duvarda bir fotoğraf. Fotoğrafların hepsi düğünler. Gelinin değil, kenardakilerin yüzleri.'],
      ['ceren', 'Bir sorun var. Galeri bir otoportre istiyor. Serginin adı bu çünkü: “Kadrajın Arkası.” Fotoğrafçının kendisi olmadan bir kadrajın arkası olmaz, diyorlar.'],
      [N, 'Toprak fincanı bırakıyor. Elleri masanın üstünde, açık. Bir şey tutmuyor. Bir fotoğrafçının en çıplak hâli.'],
      ['toprak', 'Üç yüz düğünde hiçbir karede olmadım. Kendimi hiç çekmedim. Babam da çekmedi kendini. Stüdyosunun duvarında bütün şehrin fotoğrafı var; onunki yok.'],
      ['toprak', 'Bir kere denedim. Aynanın karşısında. Deklanşöre basamadım. Elim gitmedi. Makinenin arkasında durmayı bıraktığımda ne olacağını bilmiyorum.'],
      [N, 'Kafenin camında üçünüzün yansıması var. Ceren, sen, Toprak. Toprak yansımaya bakıyor; kendi yüzüne değil, yansımanın kenarına. Bir fotoğrafçı kendine bakarken bile kadrajın kenarına bakar.'],
      ['toprak', 'Babamın stüdyosunda bir ayna vardı. Müşteriler poz vermeden önce saçlarını düzeltsin diye. Babam o aynanın önünden geçerken başını hep öbür tarafa çevirirdi. Ben de çeviriyorum. Kalıtsal.'],
      [N, 'Ceren bilgisayarın ekranını sana çeviriyor. Planın en sonunda, giriş kapısının tam karşısında, boş bir duvar. Altında bir etiket: “Otoportre. Henüz yok.”'],
      ['ceren', 'Galerici dün beni aradı. Otoportre yoksa sergi yok, dedi. Kibar bir adam. Ama kibar adamlar en sert kuralları koyar. Deniz’in sözleşmeleri gibi.'],
      [N, 'Ceren bunu söylerken bileziğine dokunuyor. Deniz’in adını ağzına alınca hep yapıyor bunu. Ama bu sefer bileziği çevirmiyor; sadece dokunup bırakıyor.'],
      [N, 'Toprak’ın fotoğrafı cüzdanında. Gümüşün içinde ikinizin yüzü. O karede Toprak var; yansıtıcının içinde, çarpık, küçük. Belki bir otoportre o kadar zor değildir.', 'foto_cuzdan'],
      [N, 'Kafenin radyosunda şarkı değişiyor. Masadaki üç fincandan biri soğumuş. Toprak boş duvara bakıyor. Sen ne diyeceksin?']],
      ipucu: 'Bir fotoğrafçıyı kadraja sokmak kolay değil. İtersen kaçabilir, beklersen hiç gelmeyebilir. Ya da sen de kadraja girersin.',
      choices: [
        { t: '“O duvar seni bekliyor Toprak. Yap. Sergiden önce yap.”', to: 'm2c', set: 'sergi_evet', guven: { toprak: +1 } },
        { t: '“Tek başına zorsa birlikte gireriz kadraja. Ben de olurum.”', to: 'm2c', set: 'sergi_kendin', guven: { toprak: +2, deniz: -1 }, toast: 'Toprak fincanı ikinci kez bıraktı.' },
        { t: '“Duvar boş kalsın. Bazı şeyler yalnızca çekilmediği için güzeldir.”', to: 'm2c', set: 'sergi_sus', guven: { nermin: +1 } }] },

    m2c: { set: 'kafe', on: ['hilmi', 'toprak'], lines: [
      [N, 'Toprak başını sallıyor. Bir kez. “Sergiden önce” diyor. “Bir ay var. Yüzük töreninden bir gün önce açılış.” Ceren ekrana bir tarih yazıyor. Toprak tarihe bakıyor; bir sınav gününe bakar gibi.', 'sergi_evet'],
      [N, 'Toprak sana bakıyor. Uzun. Ceren bilgisayarını kapatıyor; bu sefer kimse ondan istemeden. “Birlikte” diyor Toprak. Fincanını üçüncü kez kaldırıyor. Elleri bu sefer bir şey tutuyor.', 'sergi_kendin'],
      [N, 'Toprak gülümsüyor. Acı değil. “Bunu bir yerde duymuştum” diyor. “Babam derdi. Bazı fotoğraflar yalnızca çekilmediği için güzeldir.” Şapkasını alıyor. Astarındaki kâğıda bir an bakıyor.', 'sergi_sus'],
      [N, 'Kafenin kapısının üstündeki çan bir kez daha çalıyor. İçeri yaşlı bir adam giriyor. Gri bir ceket, ütülü bir pantolon, beyaz, özenle taranmış bir bıyık. Elinde kahverengi, eski bir evrak çantası.'],
      [N, 'Adam kapının eşiğinde duruyor ve kafeyi bir nikâh salonu gibi süzüyor; masaları, sandalyeleri, kimin kimin yanında oturduğunu. Sonra gözlüğünü burnunun ucuna indiriyor. Seni görüyor.'],
      [N, 'Tanıyorsun. Düğünün nikâh memuru. Martıyı ilk gören, gözlüğünü yerden alan, “Kanunen yüzük şart değildir” diyen adam. Gözlüğünün bir sapı bantlanmış; düğün gecesinden kalma.'],
      ['hilmi', 'Affedersiniz. Siz o düğünün şahidi değil miydiniz? Ya da şahidin yanındaki. Kırk yıldır nikâh kıyıyorum, yüzleri unutmam. Martıları da artık unutmayacağım.'],
      [N, 'Masanıza geliyor. Sandalye çekmeden önce izin istiyor. Toprak sandalyeyi çekiyor. Adam oturuyor, evrak çantasını dizlerinin üstüne koyuyor ve iki eliyle tutuyor.'],
      ['hilmi', 'Hilmi. Hilmi Bey derler. Evlendirme dairesindeyim. Otuz dokuz yıl. Gelecek ay emekliyim. Bir şey soracağım ama önce bir şey göstermem lazım.'],
      [N, 'Evrak çantasını açıyor. İçinden kalın, siyah kapaklı nikâh defteri değil, küçük, kırmızı bir kadife kese çıkarıyor. Kesenin ağzını açıp masanın üstüne boşaltıyor.'],
      [N, 'Masaya bir toka düşüyor. Saç tokası. Siyah, sedefli, eski usul. Teyzenin topuzundaki tokaların aynısı. Nikâh masasının altında bulmuş olmalı; teyzen o gece tokalarından ikisini düşürmüştü.'],
      ['hilmi', 'Gelinin annesinin. Nikâh masasının altındaydı. Ertesi sabah buldum. Ona vermem lazım. Adresini bilmiyorum. Dairede adres sormak yasak değil ama, nasıl desem, uygun değil.'],
      [N, 'Tokaya bakıyor. Sonra sana. Bıyığının altında dudakları bir şey söylemeye hazırlanıyor ve vazgeçiyor. Otuz dokuz yıl başkalarına “Evet” dedirten bir adam, bir tokanın önünde kelime arıyor.'],
      ['hilmi', 'O gece mikrofonda bir şey söyledi. Yanlış masa diye bir şey yokmuş, yanlış zaman varmış. Otuz dokuz yılda bir sürü konuşma dinledim. Bunu unutamadım.'],
      [N, 'Toprak masanın altından ayağıyla ayağına dokunuyor. Gözleri parlıyor. Bir fotoğrafçının, kadrajın kenarında beklenmedik bir şey görünce gözlerinin parladığı gibi.'],
      [N, 'Teyzenin her şeyi bilen, her şeyi yöneten, kırk yıldır bütün mahallenin masasını kuran teyzenin. Rahmetli eniştenin peçetesini çatalla tabağa tutturan teyzenin. Hilmi Bey tokayı keseye geri koyuyor.'],
      [N, 'Kesenin ağzını büzerken parmakları dikkatli. Bir nikâh defterinin sayfasını çevirir gibi. Otuz dokuz yıl, binlerce imza, binlerce evet. Ve bir tokanın önünde titreyen iki el.'],
      ['hilmi', 'Siz yeğeni misiniz? Ona bunu verir misiniz? Ya da... Bilmiyorum. Bir de bir mesaj. Ya da mesaj yok. Siz karar verin. Ben kırk yıl karar verdim, artık başkası versin.'],
      [N, 'Ceren bilgisayarının arkasından Hilmi Bey’e bakıyor; sonra sana. Gözlerinde bir sergi küratörünün parıltısı. Bir duvara hangi fotoğrafın asılacağını bilen birinin parıltısı.'],
      [N, 'Kese masanın ortasında. Kırmızı kadife. Hilmi Bey ellerini çantasının üstüne koymuş, bekliyor. Teyzenin kendi masasına bir gün birinin oturacağını hiç düşünmemiştin. Ne yapacaksın?']],
      ipucu: 'Bir tokanın kime, nasıl gideceği bir masa kurmaktır. Bu sefer masayı kuran sen olabilirsin.',
      choices: [
        { t: 'Teyzenin adresini bir peçeteye yaz, Hilmi Bey’e uzat: “Kendiniz götürün.”', to: 'm3', set: 'hilmi_adres', guven: { nermin: +1 } },
        { t: 'Keseyi al: “Ben veririm. Ama mesajı siz yazın.”', to: 'm3', set: 'hilmi_kese', guven: { toprak: +1 } },
        { t: '“Pazar günü teyzemin evinde bir yemek var. Siz de gelin. Masa 7’ye.”', to: 'm3', set: 'hilmi_davet', guven: { nermin: +1, deniz: +1 }, toast: 'Hilmi Bey gözlüğünü çıkarıp sildi.' }] },

    m3: { set: 'apartman', on: ['nermin', 'deniz', 'ceren', 'bora'], lines: [
      [N, 'Akşam. Teyzenin salonu ışıl ışıl. Avize, mumlar, kristal kadehler, her tabakta katlanmış bir peçete. Kapı her çaldığında teyzen “Masa 7’ye hoş geldiniz!” diye bağırıyor.'],
      [N, 'Hilmi Bey’e adresi yazdığın peçete şimdi bir yerde, bir evrak çantasının içinde. Teyzen bilmiyor. Kapı her çaldığında kalbin bir an teyzeninkinden hızlı atıyor.', 'hilmi_adres'],
      [N, 'Kırmızı kadife kese cebinde. İçinde bir toka ve Hilmi Bey’in kafede bir peçeteye yazdığı tek satır. Okumadın. Teyzen mutfakta bir şarkı mırıldanıyor; kesenin varlığından habersiz.', 'hilmi_kese'],
      [N, 'Masanın en ucunda bir tabak fazladan duruyor. Teyzen saymış, bir fazla bulmuş, “Fazla olan iyi” demiş. Kimin geleceğini bilmiyor. Sen biliyorsun. Pazar değil bugün; ama Hilmi Bey’e bu akşamın adresini de verdin.', 'hilmi_davet'],
      [N, 'Önce mimar geliyor. Kravatsız. Elinde bir buket ve bir cetvel; cetveli neden getirdiğini kimse sormuyor. Sonra dişçi. Elinde bir kutu diş ipi; hediye. Sonra dayı oğlu, sonra Ceren.'],
      [N, 'Sonra Melis. Kısa saçları ıslak, gözlüğü buğulu. Kapıda bir an duruyor; teyzenin evine girerken Şükran Hanım’ın topraklarından çıkıp düşman topraklarına geçen bir casus gibi. Teyzen ona sarılıyor. Melis şaşırıyor.'],
      [N, 'En son Deniz geliyor. Lacivert takım, yeşil çorap, elinde bir kutu kuru pasta. Kutunun üstüne peçeteden bir kayık iliştirilmiş. Kapıda seni görünce adımı yarıda kalıyor.'],
      ['deniz', 'Annem gelemedi. Başı ağrıyormuş. Bu pastayı yolladı. Kayığı ben ekledim. Kuğu yapamadım. İyi bir gündü.'],
      [N, 'Adada haritasız yürüyen adam bu akşam yine haritalı. Göğüs cebinde, peçetenin yanında. Bunu görüyorsun çünkü cebinden iki köşe taşıyor; biri beyaz, biri sarı.', 'haritasiz'],
      [N, 'Haritası hâlâ sende. Adadan beri. Deniz senin cebine bakıyor, sonra kendi boş cebine. “Kayboluyorum” diyor fısıltıyla. “Ama kayboluşumu seviyorum. Geri verme henüz.”', 'harita_sende'],
      [N, 'Masanın başında bir garson. Beyaz gömlek, siyah yelek, kolunun üstünde bir peçete. Bora. Kapıyı Deniz açtığında ikisi bir an bakışıyorlar. Sonra Bora ciddi bir sesle “Montunuzu alabilir miyim efendim?” diyor.'],
      [N, 'Masa dolup taşıyor. Mimar bir yerden bir binanın statiğini anlatıyor, dişçi diş ipinin tarihini. Dayı oğlu herkesin tabağına bakıyor. Ceren her şeyi aklına yazıyor; bir sergi kurmaya alışkın bir göz.'],
      [N, 'Bora tabakları tek tek koyuyor. Önce sol taraftan servis ediyor, sonra fark edip sağdan. Teyzen her yanlışında boğazını temizliyor. Bora her boğaz temizleyişinde bir tabağı yeniden koyuyor. Bir dans gibi.'],
      [N, 'Mimar bir ara Bora’ya dönüp mesleğini soruyor. Bora “Garson” diyor. Mimar “Ondan önce?” diye soruyor. “Mühendis.” Mimar cetvelini masaya bırakıp bir kartvizit çıkarıyor. Bora kartı yeleğinin cebine koyuyor; eli titreyerek.'],
      [N, 'Ceren mimarın yanında. Mimar ona statiği anlatıyor; Ceren dinliyor ve bir yerde, mimarın beklemediği bir yerde gülüyor. Mimar duruyor. Sonra statiği bırakıp ona kendi çizdiği ilk evi anlatmaya başlıyor.', 'plan_ceren'],
      [N, 'Melis mimarın yanında. İkisi de cetvel sever. On dakika içinde peçetenin üstüne bir köprü çiziyorlar; birinin haritası, birinin binası. Deniz masanın öbür ucundan bakıyor. Kıskançlık değil; meslek merakı.', 'plan_melis'],
      [N, 'Herkes istediği yere oturmuş. Masanın ortasında bir boşluk kalmış; kimse oturmamış. Teyzen o boşluğa bakıyor ve bir şey anlıyor gibi. Melis dişçinin yanında. Ceren dayı oğlunun. Sen Deniz’in. Kimse seni oturtmadı.', 'plan_serbest'],
      [N, 'Teyzen kadehine bir çatalla vuruyor. Masa susuyor. Teyzen ayağa kalkıyor. Elinde bir kâse. Kâsenin içinde katlanmış kâğıtlar.'],
      [N, 'Kapı bir kez daha çalıyor. Teyzen bakmadan “Masa 7’ye hoş geldiniz!” diye bağırıyor. Kimse girmiyor. Bora kapıyı açıyor; eşikte kimse yok. Paspasın üstünde bir kuru pasta kutusu daha. Üstünde peçeteden bir kuğu.'],
      [N, 'Deniz kutuya bakıyor. “Annem” diyor. “Başı ağrıyor ama kuğu katlamış. Merdiven çıkacak gücü yok ama paspasa kadar gelmiş.” Gülüyor. Kuğuyu alıp masanın ortasına, kalbin içine koyuyor.'],
      ['nermin', 'Masa 7 Kulübü’nün ilk oyunu. Doğru Masa. Herkes bir kâğıt çekecek. Kâğıtta bir soru var. Soruyu masadaki birine soracaksınız. Cevap dürüst olacak. Yoksa bulaşığı Bora yıkamaz; siz yıkarsınız.'],
      [N, 'Kâse sana geliyor. Bir kâğıt çekiyorsun. Teyzenin el yazısı: “Bu masada en son kime kızdın?” Masanın bütün gözleri sana. Deniz yanında. Toprak? Toprak yok; serginin fotoğraflarını seçiyor. Teyzen karşında, gözlerinin içine bakıyor. Kime soracaksın?']],
      ipucu: 'Bu oyunun cevapları masadan kalkınca da sürecek. Kime soracağını seçmek, kimin cevabını duymaya hazır olduğunu seçmektir.',
      choices: [
        { t: 'Deniz’e dön ve sor', to: 'm3b', set: 'oyun_deniz', guven: { deniz: +1 } },
        { t: 'Kâğıdı katla, cebine koy: “Toprak burada değil. Ona sonra soracağım.”', to: 'm3b', set: 'oyun_toprak', guven: { toprak: +1 } },
        { t: 'Teyzene dön ve sor', to: 'm3b', set: 'oyun_teyze', guven: { nermin: +1 } }] },

    m3b: { set: 'apartman', on: ['nermin', 'deniz', 'ezgi', 'bora'], lines: [
      [N, 'Deniz’e soruyorsun. Deniz bir an düşünüyor. “Kendime” diyor. “Bu sabah. Bir haritayı yanlış katladım. Sonra fark ettim ki yanlış katlamamışım; harita yanlışmış. Bir ada eksikti. Ben o adaya gitmiştim.” Masa gülüyor. Sen gülmüyorsun.', 'oyun_deniz'],
      [N, 'Kâğıdı cebine koyuyorsun. Teyzen kaşlarını kaldırıyor ama itiraz etmiyor. Ceren masanın öbür ucundan sana bakıyor; Toprak’a bu soruyu kimin yerine soracağını biliyor gibi. Deniz pastasından bir parça alıyor; yemiyor.', 'oyun_toprak'],
      [N, 'Teyzene soruyorsun. Teyzen bir an hiçbir şey söylemiyor. Sonra çatalını tabağa bırakıyor. “Kendime” diyor. “Kızımın odasının kapısında üç gün bekledim. Bir kere bile çalmadım. Kapıları çalmam ben. Ama açamadım da.” Masa susuyor.', 'oyun_teyze'],
      [N, 'Koridordan bir kapı sesi. Ezgi’nin odasının kapısı. Ezgi salonun eşiğinde. Eşofmanla, saçları dağınık, elinde kurabiye kutusu. Masaya bakıyor, sonra garsona. Bora elindeki tepsiyi bir an bırakmayı unutuyor.'],
      [N, 'Ezgi’ye affet demiştin. Bir taksit ödet. Ezgi şimdi kutuyu masaya bırakıyor ve Bora’ya dönüp “Bulaşığı birlikte yıkarız” diyor. “Taksitin bu.”', 'ezgi_affet'],
      [N, 'Ezgi’ye beklemesini söylemiştin. Ezgi bekliyor; eşikte, kıpırdamadan. Ama Bora’ya bakışı bekleyen birinin bakışı değil.', 'ezgi_bekle'],
      [N, 'Ezgi aynaya sormuştu. Ayna ne dediyse, Ezgi şimdi onu yüzünde taşıyor: bir karar, ama ne karar olduğu belli değil.', 'ezgi_kendin'],
      [N, 'Salonun balkon kapısı açık. Balkonda iki sandalye, bir saksı fesleğen ve Boğaz’ın ışıkları. Bir balkon iki kişi için ne kadar küçükse o kadar büyük.'],
      [N, 'Fesleğen saksısı Ezgi’nin odasındakinin ikizi. Teyzen her yıl iki fesleğen alır; biri kızına, biri kendine. Ezgi bunu bilmiyor. Sen biliyorsun; teyzen bir gece, bir düğünde, yanlışlıkla söylemişti.'],
      [N, 'Teyzen Ezgi’ye bakıyor. Bora’ya bakıyor. Balkona bakıyor. Elini kaldırıp bir şey yapacak gibi oluyor; onları itecek, kapatacak, bir sandalye çekecek. Sonra elini indiriyor. Sana bakıyor. Bu sefer sen.'],
      [N, 'Masa 7 Kulübü susmuş. Mimar cetvelini, dişçi diş ipini bırakmış. Melis gözlüğünü çıkarıp siliyor; görmemek için değil, daha iyi görmek için. Dayı oğlu bile çatalını tabağına koymuş.'],
      [N, 'Deniz masanın altından elini dizine koyuyor. Bir an. Sonra çekiyor. Kimse görmüyor. Teyzen görüyor; teyzen her şeyi görür. Ama bu sefer defterine bir şey yazmıyor.'],
      [N, 'Bora tepsiyi tutuyor. Ezgi kurabiye kutusunu. Aralarında bir masa, on dört sandalye ve bir balkon kapısı. Ne yapacaksın?']],
      ipucu: 'Teyzen ilk kez bir masayı sana bıraktı. Bu iki kişiyi nasıl yan yana getirirsen, o da bir gün seni öyle getirecek.',
      choices: [
        { t: 'Bora’nın tepsisini al, onu nazikçe balkona doğru it', to: 'm4', set: 'balkon_it', guven: { nermin: +1 } },
        { t: 'Ezgi’ye bir kadeh uzat: “Balkonda iki sandalye var. Biri senin.”', to: 'm4', set: 'balkon_bira', guven: { deniz: +1 } },
        { t: 'Kendin balkona çık, kapıyı açık bırak. Bekle.', to: 'm4', set: 'balkon_sen', toast: 'Ezgi ile Bora aynı anda sana baktı.' }] },

    m4: { set: 'gazino', on: ['deniz', 'toprak'], lines: [
      [N, 'Bora’yı balkona itiyorsun. Ezgi bir an duruyor, sonra peşinden çıkıyor. Kapı kapanıyor. Masa susuyor. Cama yansıyan iki gölge önce uzak duruyor, sonra yaklaşıyor. Teyzen kadehini kaldırıp kimseye bakmadan içiyor.', 'balkon_it'],
      [N, 'Ezgi kadehi alıyor ve balkona çıkıyor. Bora tepsiyi masaya koyup arkasından gidiyor. Kapı aralık kalıyor. Fesleğen kokusu salona doluyor. Teyzen kapıya yürüyor, kapatacak gibi; kapatmıyor.', 'balkon_bira'],
      [N, 'Balkona çıkıyorsun. Kapıyı açık bırakıyorsun. Bir dakika sonra Ezgi geliyor. Bir dakika sonra Bora. Siz üçünüz, iki sandalye. Sen kalkıyorsun. Kapıdan girerken arkana bakıyorsun: Bora, Ezgi’nin elini tutuyor.', 'balkon_sen'],
      [N, 'Tam o sırada salondaki bütün telefonlar aynı anda titriyor. Aile grubu. Martı Hesabı.'],
      [N, 'Bir fotoğraf. Kiremitler, eğri bir tuğla baca. Bacanın ağzında dallardan, ipliklerden bir yuva. Yuvanın içinde kadife, lacivert bir kutu. Fotoğrafın sol üst köşesinde ince, beyaz, çapraz bir çizgi.'],
      [N, 'Masa 7 Kulübü’nün davetiyesini okuyup susan numara, yemeğin tam ortasında konuşmuş. Kim olursa olsun, bu akşam bu evin kapısına kadar gelmiş mi, bilinmiyor. Ama bu evin ne zaman bir fotoğrafa ihtiyacı olduğunu biliyor.'],
      [N, 'Altında bir cümle: “Yuva burada. Bu gece martı denizde.”'],
      [N, 'Teyzen telefonunu düşürüyor. Mimar “Bu bir gazino çatısı” diyor. “Kiremit tipinden anlarım. Altmışlardan.” Dişçi “Martının yuvasına yüzük koyması diş fırçasına diş macunu koyması gibi bir şey” diyor. Kimse anlamıyor.'],
      [N, 'Gece yarısına yakın. Eski gazino. Düğünün yapıldığı salon şimdi boş ve karanlık. Sandalyeler masaların üstüne ters dizilmiş. Avize sönmüş; kristalleri sokak lambasının ışığını tek tek yakalıyor.'],
      [N, 'Salonun havası hâlâ o gecenin kokusunu taşıyor. Kuru çiçek, şarap, bir parça da pasta kreması. Terasın kapısı kapalı ama tülleri içeride; bir gelinliğin eteği gibi yerde birikmiş.'],
      [N, 'Bekçi kapıyı açıyor. Yaşlı, terlikli, elinde bir fener. Teyzenin bir telefonuyla kalkıp gelmiş. “Nermin Hanım’ın hatırına” diyor. “Bir kere de onun kızının düğününde yüzük kaybettik. Ayıp oldu.”'],
      [N, 'Teyzen arkanda, rugan çantası kolunda, ceketini omzuna atmış. Masa 7 Kulübü’nün yarısı da peşinden gelmiş: mimar kiremitleri görmek için, dişçi martıyı görmek için, Ceren ise sergiye bir fotoğraf daha diye.'],
      [N, 'Bekçinin feneri salonun duvarlarında geziniyor. Eski afişler bir bir aydınlanıyor; kabarık saçlı şarkıcılar, smokinli orkestralar, bir sahne, bir mikrofon. Hepsinin üstünde bir kat toz.'],
      [N, 'Nikâh masasının durduğu yerde parkede küçük bir çizik var. Deniz’in masanın üstünden atladığı gece ayakkabısının topuğu bırakmış olmalı. Teyzen çiziğe bakıp başını sallıyor. “Bu salonun da bir hatırası oldu” diyor.'],
      [N, 'Adada iskelede bacanın fotoğrafını Toprak’la paylaşmıştın. Çatıya birlikte çıkacaktınız. Toprak salonun ortasında, fenerin ışığında, makinesi boynunda bekliyor.', 'yuva_toprak'],
      [N, 'Adada iskelede Deniz’e seslenmiştin, bacayı ona göstermiştin. Bugün o bacanın altındasınız. Deniz salonun ortasında, bir sandalyenin ayağına takılıp tökezliyor.', 'yuva_deniz'],
      [N, 'Adada fotoğrafı silmiştin. Yüzükler sen söyleyene kadar kayıp kalacaktı. Söylemedin. Martı Hesabı söyledi. Şimdi buradasın ve herkes peşinden gelmiş.', 'yuva_sir'],
      [N, 'Deniz salonun ortasında duruyor. Nikâh masasının olduğu yerde. Göğüs cebine dokunuyor; alışkanlık. Peçete orada. “Yüzükler bulununca” diyor. Cümlenin gerisini söylemiyor.'],
      [N, 'Deniz’e adada “Git” demiştin. Gemi kartı hâlâ cüzdanında; kenarı kayık gibi kıvrık. Deniz bunu fenerin ışığında bir kez çıkarıp bakıyor, sonra yeniden koyuyor.', 'gemi_git'],
      [N, 'Deniz’e adada “Gitme” demiştin. Bir kelime. Deniz bu salonda, nikâh masasının yerinde, o kelimeyi hatırlıyor olmalı; sana bakışı o kelime kadar kısa ve sıcak.', 'gemi_kal'],
      [N, 'Dilek ağacına iki kurdele bağlamıştınız. Deniz bileğine bir kurdele parçası dolamış; adadan getirmiş. Fenerin ışığında beyaz bir iz gibi duruyor.', 'gemi_sus'],
      [N, 'Toprak da gelmiş. Kapının eşiğinde, fenerin dışında kalan karanlıkta. Makinesi boynunda. Deniz’e bakıyor, Deniz ona. İki adam bir salonda, bir avizenin altında, yüzükler bir çatıda.'],
      [N, 'Terasa çıkan merdivenin başında bir merdiven daha var. Demir, dar, çatıya çıkıyor. Bekçi “İki kişi” diyor. “Fazlası kiremidi kırar.” Kiminle çıkacaksın?']],
      ipucu: 'Çatıya iki kişi sığar. Yanına aldığın kişi, yüzükleri ilk gören ikinci kişi olacak.',
      choices: [
        { t: 'Deniz’le çık: “Yüzükler senin sözün. Birlikte bulalım.”', to: 'm5', set: 'cati_deniz', guven: { deniz: +1 } },
        { t: 'Toprak’la çık: “Bacayı ilk sen gördün.”', to: 'm5', set: 'cati_toprak', guven: { toprak: +1 } },
        { t: 'Yalnız çık: “İkiniz de aşağıda kalın. Düşersem birinize düşerim.”', to: 'm5', set: 'cati_yalniz', guven: { nermin: +1 } }] },

    m5: { set: 'bahce', mood: K, on: ['deniz?!cati_toprak', 'toprak?cati_toprak'], lines: [
      [N, 'Demir merdiven soğuk. Basamaklar paslı. Her adımda merdiven bir inliyor. Yukarıda gökyüzü, aşağıda fenerin halkası ve o halkanın içinde yukarı bakan yüzler.'],
      [N, 'Deniz arkandan geliyor. Bir basamak aşağıda. Elini bileğine koyuyor; tutmak için değil, düşersen orada olmak için. Haritacılar yüksekten korkmaz derler. Deniz’in eli terli.', 'cati_deniz'],
      [N, 'Toprak arkandan geliyor. Makinesini sırtına çevirmiş. Basamakları sayıyor, fısıltıyla; bir fotoğrafçının pozlamayı sayması gibi. On iki basamak. On üç.', 'cati_toprak'],
      [N, 'Yalnız çıkıyorsun. Aşağıdan Deniz’in sesi: “Sağ ayağını sola koy. Hayır, sağa. Yani senin sağına.” Toprak’ın sesi: “Bakma aşağı. Yukarı bak. Kadraj yukarıda.” İkisi aynı anda konuşuyor. Bir orkestra gibi.', 'cati_yalniz'],
      [N, 'Çatı. Eski kiremitler, yosun tutmuş. Ay kiremitlerin üstüne ince bir ışık seriyor. Sahil yolunun lambaları aşağıda, bir kolye gibi. Boğaz kara ve parlak.'],
      [N, 'Rüzgâr burada daha sert. Saçın gözüne giriyor. Kiremitlerin arasındaki yosun kaygan; dizlerinin üstünde ilerliyorsun. Bir kiremit ayağının altında kayıyor ve aşağıdan teyzenin “Yavrum!” diye bağırdığını duyuyorsun.'],
      [N, 'Baca çatının ucunda. Eğri, tuğladan, bir dişi eksik. Ağzında bir yuva. Dallar, iplikler, bir şerit, bir şişe kapağı, bir çocuk tokası. Martılar bir şehrin kaybettiklerini toplar.'],
      [N, 'Yuvanın kenarında bir kumaş parçası daha var. Lacivert, ipek. Bir kravatın ucu. Düğün gecesi Deniz’in omzundan uçup giden kravat. Martı onu da almış. Martı bu düğünden ne bulduysa almış.'],
      [N, 'Kravatın ucunu çekiyorsun. Yuvanın içinden yarım bir simit çıkıyor. Taş gibi. Martı simidi yememiş; saklamış. Bir hatıra gibi. Ya da bir pazarlık payı gibi.'],
      [N, 'Kiremitlerin üstünde, bacanın dibinde, bir şey parlıyor. Beyaz. Nemli. Bir peçete. Katlanmış. Bir kuğu. Boynu hafifçe eğri, gagası düzeltilmiş. Gecenin çiyini emmiş; kenarları yumuşamış.'],
      [N, 'Kuğuyu alıyorsun. Burada ne arıyor bir peçete kuğu? Martı onu da mı toplamış? Ama yuvanın içinde değil; yuvanın dışında, bacanın dibinde, biri onu düşürmüş gibi duruyor. Bir fotoğraf çekmek için eğilirken cebinden kaymış gibi.'],
      [N, 'Martı Hesabı yuvayı buradan, bu kiremidin üstünden çekmiş olmalı. Açı tutuyor. Biri bu çatıya senden önce çıktı. Ve bir kuğu bıraktı.'],
      [N, 'Kuğuyu cebine koyuyorsun. Islak. Cebinin içinde, kumaşın ardından, küçük bir soğukluk bırakıyor. Masa 7 Kulübü’nde kalbin içindeki kuğu aklına geliyor. Kuğular bu şehirde her yerde.'],
      [N, 'Yuvanın ortasında, dalların arasına gömülmüş, kadife lacivert bir kutu. Kapağı kapalı. Martının gagasının izleri kadifenin üstünde. Kutuyu alıyorsun. Ağır. Açıyorsun.'],
      [N, 'İki yüzük. Altın, sade, ince. İçlerinde kazınmış iki harf ve bir tarih. Ezgi’nin ve Bora’nın. Ay ışığında bir an parlıyorlar; sonra kutunun karanlığına geri çekiliyorlar.'],
      [N, 'Aşağıdan, salondan bir alkış sesi. Fener sallanıyor. Teyzenin sesi: “Buldu! Yavrum buldu!” Bekçi “Kiremit!” diye bağırıyor. Kimse ona kulak vermiyor.'],
      [N, 'Yüzükler avucunda. Kutunun kadifesi ılık; bir martının göğsünün sıcaklığı. Bu yüzükler artık bir sözün anahtarı. Deniz’in sözü. Bunları kim taşıyacak?']],
      delil: 'cati_kugu',
      ipucu: 'Yüzükler bulundu. Ama tören yirmi gün sonra. O güne kadar onları kim taşırsa, martıya karşı da o duracak.',
      choices: [
        { t: 'Kutuyu kapatıp kendi cebine koy', to: 'm6', set: 'yuzuk_sen', guven: { nermin: +1 } },
        { t: 'Kutuyu Deniz’e uzat: “Sen kaybettin, sen taşı. Bu sefer kaybetmeyeceksin.”', to: 'm6', set: 'yuzuk_deniz', guven: { deniz: +1 } },
        { t: 'Yüzükleri kutudan çıkar, ikisini ayrı ceplere koy: “Martı bir kutuyu kapar. İki cebi kapamaz.”', to: 'm6', set: 'yuzuk_cebe', guven: { toprak: +1 } }] },

    m6: { set: 'bahce', mood: K, son: true, on: ['deniz', 'toprak'], lines: [
      [N, 'Kutuyu kapatıp cebine koyuyorsun. Bir kere üstüne vuruyorsun; hafifçe, iki kez. Deniz’in nişanda peçeteyi cebine koyduğu gibi.', 'yuzuk_sen'],
      [N, 'Kutuyu Deniz’e uzatıyorsun. Deniz bakıyor. Sonra alıyor. İki eliyle. Göğüs cebine, peçetenin yanına koyuyor. “Bu sefer kaybetmeyeceğim” diyor. Sesi titremiyor.', 'yuzuk_deniz'],
      [N, 'Yüzükleri kutudan çıkarıp iki ayrı cebe koyuyorsun. Boş kutuyu Toprak’a veriyorsun. Toprak kutuya bakıp gülüyor. “Yem” diyor. “Martıya bir yem. İyi düşünce.”', 'yuzuk_cebe'],
      [N, 'Çatıya bir ayak sesi daha geliyor. Demir merdiven inliyor. Bekçinin uyarısına rağmen Deniz de, Toprak da yukarıda artık. Üç kişi bir çatıda. Kiremitlerden biri çatırdıyor; kimse kıpırdamıyor.'],
      [N, 'Deniz bacanın yanında duruyor. Ay ışığında yüzünde bir şey değişiyor. Yüzükler bulundu. Sözün koşulu doldu. Elini göğüs cebine götürüyor. Peçeteyi çıkarıyor.'],
      ['deniz', 'Yüzükler bulununca okuyacağım demiştim. Haritacı sözü. Buldun. Burada okuyabilirim. Çatı, ay, Boğaz. Daha iyi bir yer yok haritada.'],
      [N, 'Peçeteyi açıyor. Katlarını teker teker. Bir ay boyunca her gün başka bir cebe girmiş peçete; kenarları kumaş gibi yumuşamış. Başparmağı en alttaki satırın üstünde. Hâlâ.'],
      [N, 'Toprak bir adım geri çekiliyor. Kiremitlerin kenarına kadar. Makinesine uzanmıyor. Bu kareyi çekmeyecek; bunu yüzünden okuyorsun. Ama gözlerini de kaçırmıyor.'],
      ['deniz', 'Madde 4. Eğer biri...'],
      [N, 'Rüzgâr. Boğaz’dan gelen, insanın ensesine yapışan o rüzgâr. Kına gecesinde bakkal yokuşunda esen rüzgâr. Bir anda, hiç uyarmadan.'],
      [N, 'Peçete Deniz’in parmaklarının arasından kayıyor. Bir an havada asılı kalıyor; beyaz, küçük, bir kuğunun kanadı gibi. Deniz uzanıyor. Parmaklarının ucu kenarına değiyor.'],
      [N, 'Ve karanlığın içinden gri bir kanat. Sarı bir göz. Martı. Yuvasına dönen martı. Peçeteyi havada, gagasıyla, bir simit kapar gibi kapıyor.'],
      [N, 'Martı bir tur atıyor. Çatının üstünde. Ay ışığında. Gagasında Madde 4. Sonra Boğaz’ın karanlığına doğru süzülüyor ve gidiyor.'],
      [N, 'Deniz’in ağzından bir ses çıkıyor; bir kelime değil. Bir çocuğun vapuru kaçırdığında çıkardığı ses. Yedi yaşında, bir iskelede, elinde bir harita. Saadet Hanım’ın anlattığı çocuk.'],
      [N, 'Deniz çatının kenarında, eli hâlâ uzanmış, kıpırdamıyor. Toprak bileğinden tutmuş; düşmesin diye. Deniz bunu fark etmiyor bile.'],
      ['deniz', 'Bir ay. Her gün başka bir cep. Bir kere bile kaybetmedim. Hayatımda kaybetmediğim tek şeydi.'],
      [N, 'Aşağıdan teyzenin sesi geliyor. “Ne oldu? Ne uçtu? Yavrum, cevap ver!” Kimse cevap vermiyor. Mimar “Bir peçete” diyor. “Bir peçete uçtu.” Dişçi “Yüzükler mi?” Ceren, kimseye duyurmadan, “Madde 4” diyor.'],
      [N, 'Sesi bir fısıltı. Elini indiriyor. Toprak bileğini bırakıyor. Üçünüz çatıda, bir yuvanın yanında, ellerinizde yüzükler ve hiçbir şey.'],
      [N, 'Yüzüklerin ağırlığını hissediyorsun. Bir ay boyunca aradığınız şey avucunda ya da bir cepte. Bir sözü açacak anahtar. Kilit ise şimdi bir martının gagasında, Boğaz’ın üstünde bir yerde.'],
      ['toprak', 'Martılar yuvalarına döner. Bu da dönecek. Yirmi gün var. Ben her gün bu çatıya bakarım. Makineyle. Sen de bak, Deniz. Haritayla.'],
      [N, 'Cebindeki telefon titriyor. Aşağıda, salonda, teyzenin telefonu da. Sahil yolundan bir araba geçiyor; farlarının ışığı bacanın üstünden kayıp gidiyor.'],
      [N, 'Bir fotoğraf. Bu çatı. Bir dakika önce. Üç kişi, bir baca, havada beyaz bir peçete ve bir martı. Fotoğraf aşağıdan çekilmiş. Sahil yolundan. Sol üst köşede, ayın yanında, ince bir çizgi.'],
      [N, 'Altında bir cümle: “Madde 4 artık bir martıda. Yirmi gün.”'],
      [N, 'Toprak fotoğrafa bakıyor. Uzun. Sonra telefonunu kapatıp sana dönüyor. “İyi kare” diyor. Sesinde ne hayranlık var ne öfke. “Aşağıdaydı. Biz yukarıdayken. Bütün bu süre boyunca.”'],
      [N, 'Kiremitlerin kenarından aşağı bakıyorsun. Sahil yolu boş. Bir lamba, bir bank, bir çöp kutusu. Bankın üstünde katlanmış, beyaz, küçük bir şey. Rüzgârda kıpırdıyor. Bir kuğu mu?']],
      gelecek: 'Gelecek bölüm: Karanlık Oda. Toprak otoportresini çekmeye çalışıyor, Deniz Madde 4’ü hatırlamıyor, Nermin Teyze’nin kapısını nikâh memuru Hilmi Bey çalıyor.' }
  }
};
