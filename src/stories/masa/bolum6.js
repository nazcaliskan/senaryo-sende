import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Sezon uzatması · Bölüm 6: "Kuruluş Yemeği"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış m6soguk (çatıda rüzgâr, peçete ve martı); görev m6_kulup, yan m6_yan.
//   m2 bölündü (plan satırları m2’de) -> m6sira (sıra, koşullardan plan): teyzen Kuruluş Yemeği’nin sırasını söylüyor, Ezgi laf sokuyor
//     (mum, kolonya, çorba ilk zilde, kâse tatlıdan önce, tatlı) -> m6sira_iyi / m6sira_kotu -> m2k; m6_aksam_dogru / _karisik m3’te.
//   m2c -> m6deniz (sohbet): Deniz davetiyeyi okuyor (“kıyafet: yeşil çorap”), ne götüreyim -> m6deniz_iyi / _kotu -> m3;
//     m6_deniz_kendin / _kayik / _harita m3’te Deniz’in ağzından.
//   m3b süreli karar (10 sn, varsayılan balkon_sen).
//   m4 bölündü (ilk kısım m4’te) -> m6kanit (kanıt): bekçi çatıyı açmıyor (“orada yüzük ne arar?”): Martı Hesabı’nın karesi her yolda
//     doğru, Toprak’ın düğün karesi (yuva_sir değilse) doğru, teyzenin defteri yanlış, kuru pasta komik -> m6kanit_iyi / _kotu -> m4k;
//     m6_bekci_acti / m6_bekci_kizgin m5’te. Bayraklar bölüm içinde kalır.

const K = 'gece'; // gece çatısı

export const bolum6 = {
  start: 'm6soguk',
  onceki: [
    ['Ezgi yağmurda son vapurla annesinin evine döndü. Peçete yüzük eridi.'],
    ['Ezgi’ye kendi biletini verdin: “Şahidin bileti. Dönüşü de geçerli.”', 'ezgi_bilet'],
    ['Dilek ağacının altında Deniz’e “Git” dedin. Gemi bir yıllık.', 'gemi_git'],
    ['Dilek ağacının altında Deniz’e tek kelime dedin: “Gitme.”', 'gemi_kal'],
    ['Teyzen bahse girdi: yüzük töreninde kimin çifti el ele dans ederse.'],
    ['Vapurdan yeni bir gizli kare düştü.']],
  gorevler: [
    { id: 'm6_kulup', ad: 'Masa 7 Kulübü', alt: 'Teyzen üç gün sustu, şimdi bir kulüp kuruyor. Bir de bir çatıda iki yüzük bekliyor.',
      adimlar: [{ id: 'ezgi', ad: 'Ezgi’ye cevap ver' }, { id: 'tel', ad: 'Ezgi’nin telefonuna karar ver' }, { id: 'plan', ad: 'Kulübün masasını kur' },
        { id: 'aksam', ad: 'Akşamın sırasını yaz' }, { id: 'kahve', ad: 'Ceren’e kahveyi söyle' }, { id: 'sergi', ad: 'Toprak’ın duvarına bir şey söyle' },
        { id: 'hilmi', ad: 'Hilmi Bey’in kesesine karar ver' }, { id: 'oyun', ad: 'Kâseden çektiğin soruyu sor' }, { id: 'bekci', ad: 'Bekçiye çatıyı açtır' },
        { id: 'cati', ad: 'Çatıya kiminle çıkacağını seç' }], gerek: 5,
      odul: { not: 'Kulübün ilk tutanağını mimar yazdı, cetvelle. Altına herkes imza attı. Bora garson olarak imzaladı, Ezgi gelin olarak.' } },
    { id: 'm6_yan', ad: 'Bir sözün anahtarı', yan: true, alt: 'Deniz, Ezgi ve Bora. Bu akşam herkes bir kapıyı açacak ya da kapatacak.',
      adimlar: [{ id: 'deniz', ad: 'Deniz’in sorusuna cevap ver' }, { id: 'balkon', ad: 'Balkonun kapısına karar ver' }, { id: 'yuzuk', ad: 'Yüzükleri kim taşıyacak, karar ver' }], gerek: 2,
      odul: { not: 'Ertesi sabah teyzenin kapısının altında yeni bir not vardı. Bu sefer teyzen yazmamıştı. “Çorba güzeldi. B.”' } }],
  nodes: {
    m6soguk: { set: 'bahce', mood: K, soguk: true, lines: [
      [N, 'Gece yarısı. Bir gazinonun çatısı. Yosunlu kiremitler, eğri bir baca.'],
      [N, 'Bir el bir peçeteyi açıyor. Madde 4. İlk iki kelime.'],
      [N, 'Rüzgâr. Bir martı havada. Bir peçete Boğaz’a doğru.'],
      [N, 'Bundan önce üç gündür kapalı bir kapı var. Altında tek satırlık bir not: “Çorba soğuyor.”']],
      next: 'm0' },

    m0: { set: 'apartman', bolum: 'Bölüm 6 · Kuruluş Yemeği', on: ['ezgi'], lines: [
      [N, 'Adadan döneli üç gün oldu. Ezgi üç gündür çocukluk odasından çıkmıyor. Kocasına küs.'],
      [N, 'Neden mi? Bora üç hafta önce işten çıkarılmış ve kimseye söylememiş. Her sabah takım giyip parka gitmiş. Ezgi bunu adada öğrendi, son vapurla annesinin evine kaçtı.'],
      [N, 'Kapıda on iki yaşında yapıştırdığı çıkartma hâlâ duruyor: “Girmeden önce düşün.” Düşünüyorsun. Giriyorsun.'],
      [N, 'Ezgi yatakta, sırtı duvarda, kucağında teyzenin kurabiyeleri. Kurabiyeleri ikiye bölüp yalnızca yarısını yiyor. Heyecanlanınca bir şeyleri ikiye ayırır bu kız.'],
      [N, 'Pervazdaki saksıların hepsi kurumuş, bir fesleğen hariç. Ezgi onu üç gündür bir bardak suyla suluyor. Odada hayatta kalan tek şey o.'],
      ['ezgi', 'Annem üç gündür kapının önünde. Sabah çorba bırakıyor, öğlen börek, akşam tatlı. Konuşmuyor. Nermin Hanım konuşmuyor. Dünyanın sonu geliyor herhalde.'],
      [N, 'Kapının altından bir kâğıt girmiş. Teyzenin el yazısı: “Çorba soğuyor.” Altında bir saat, üstü çizilmiş, yeniden yazılmış.'],
      ['ezgi', 'Bunu bu sabah attı. Saati üç kere değiştirmiş. Annem hayatında hiçbir şeyi üç kere değiştirmedi. Bir oturma planını bile.'],
      [N, 'Vapurda kolundan tutmuştun, Bora da yağmurun içinden taksitleri bağırmıştı. Ezgi bunu hatırlayınca gülmemek için kurabiye ısırıyor.', 'ezgi_dur'],
      [N, 'İskelede ona sarılmıştın. Ezgi şimdi de yanına kayıp başını omzuna koyuyor.', 'ezgi_saril'],
      [N, 'Ona şahidin biletini vermiştin. Ezgi bileti aynanın kenarına sıkıştırmış, senin cümleni tekrarlıyor: “Dönüşü de geçerli.”', 'ezgi_bilet'],
      [N, 'Komodindeki telefonun ekranı örümcek ağı gibi çatlak. Çatlakların arasından Bora’nın bu sabahki mesajı görünüyor. Okunmuş, cevapsız.'],
      ['ezgi', 'Her sabah yazıyor. Saat yedide. Annemin defterinden iş ilanlarına bakıyormuş. Annemin defterinden! Kırk yıllık rehber.', 'bora_defter'],
      ['ezgi', 'Her sabah yazıyor. Saat yedide. O akşam bana koşmuş, vapuru kaçırmış. Yokuşu takımıyla koşarak inmiş, dizini yaralamış. Fotoğrafını yolladı. Yarası güvercine benziyor.', 'bora_simdi'],
      ['ezgi', 'Her sabah yazıyor. Saat yedide. Sen bana söyledin diye sana kızgın değil. Sana teşekkür ediyor. Bu beni daha çok kızdırıyor.', 'bora_sen'],
      [N, 'Ezgi ekranı sana çeviriyor. Bora: “Bugün bir iş görüşmem var. Takım giyiyorum. Bu sefer gerçekten.” Altında aynada çekilmiş bir fotoğraf, kravat yamuk.'],
      ['ezgi', 'Söyle bana. Kuzenim olarak. Şahidim olarak. Yalan söyleyeni affetmeli miyim? Üç hafta, bir martı, dokuz taksit. Affetmeli miyim?']],
      ipucu: 'Ezgi bu soruyu herkese sordu ama yalnızca senin cevabını bekliyor. Cevabın bu akşamki sofraya kadar taşınacak.',
      choices: [
        { t: '“Affet. Ama ona bir taksit de sen ödet.”', to: 'm0b', set: 'ezgi_affet', adim: 'm6_kulup.ezgi', guven: { nermin: +1 } },
        { t: '“Bekle. Biraz daha. Yüzükler bulunana kadar.”', to: 'm0b', set: 'ezgi_bekle', adim: 'm6_kulup.ezgi', guven: { deniz: +1 } },
        { t: '“Bunu bana sorma. Aynaya sor. Hep aynaya sorarsın.”', to: 'm0b', set: 'ezgi_kendin', adim: 'm6_kulup.ezgi', toast: 'Ezgi aynaya döndü.' }] },

    m0b: { set: 'apartman', on: ['ezgi'], lines: [
      [N, 'Ezgi gülmeye başlıyor. “Bir taksit” diyor, “en pahalısını.” Kurabiyenin öbür yarısını da yiyor; bütün bir kurabiye, üç günde ilk kez.', 'ezgi_affet'],
      [N, 'Ezgi başını sallıyor: “Yüzükler bulunana kadar. Martı izin verirse.” Telefonu ters çevirip komodine koyuyor, ama elini üstünden çekmiyor.', 'ezgi_bekle'],
      [N, 'Ezgi gardırobun kapağındaki boy aynasına dönüp uzun süre bakıyor. Sonra aynadaki kendine bir şey fısıldıyor; sen duymuyorsun, ayna duyuyor.', 'ezgi_kendin'],
      [N, 'Telefon komodinin üstünde, çatlak ekranı tavana bakıyor. Bora iskelede, yağmurda söylemişti: Ezgi’nin telefonunun camı çatlak. Martı Hesabı’nın fotoğraflarının köşesinde de bir çizgi var.'],
      [N, 'Ama ekran çatlağı ile kamera çatlağı aynı şey değil. Fotoğrafın köşesindeki çizgi ancak arkadaki küçük camın çatlağından gelir; Toprak böyle demişti, ya da sen böyle anlamıştın.'],
      [N, 'Kalkış vapurunda üç kişi vardı: Ezgi, Saadet Hanım, Şükran Hanım. Ezgi’nin telefonu şimdi bir kol boyu ötende ve arkası komodine dönük.'],
      [N, 'Bora’nın dediğine göre Ezgi vapurda tek başına oturmuş. Saadet Hanım yanına gelip eline bir kuğu tutuşturmuş, Şükran Hanım en arkada şemsiyesini kurutmuş. Kim kimi görmüş, bilinmez.'],
      [N, 'Ezgi’nin fotoğraf çekmeyi sevdiği doğru; çocukken plastik, sarı bir makinesi vardı ve her doğum gününde herkesi çekerdi. Ama kendini hep, makineyi ters çevirerek, kadrajın ortasına koyardı.'],
      [N, 'Ezgi aynanın önünden dönüyor; gözleri önce telefonda, sonra sende. Senin yüzünü yirmi beş yıldır okuyor ve şu an da okuyor.'],
      ['ezgi', 'Ne? Neye bakıyorsun öyle? Telefonuma mı? Annem de üç gündür aynı şekilde bakıyor. Sanki içinde bir şey saklıyormuşum gibi.'],
      ['ezgi', 'Aile grubundaki fotoğraflar mı? Sen de mi? Annem beni sorguladı. Sabah çorbayla. Kaşığı ağzıma götürürken sordu: “Kızım, sen misin?” Ben miyim?'],
      [N, 'Ezgi gülüyor ama yarım. Bir eli telefonun, bir eli gelinlik kutusunun kapağının üstünde; bir an ikisinden birini sana uzatacakmış gibi duruyor. Ne yapacaksın?']],
      ipucu: 'Bir telefonun arkasına bakmak bir şüpheyi bitirir ama bir güveni çizer. Sormak ikisinin arası. Hiç bakmamak da bir cevaptır.',
      choices: [
        { t: 'Telefonu al, ters çevir, kameraya bak', to: 'm1', set: 'tel_bak', adim: 'm6_kulup.tel', toast: 'Ezgi kaşlarını kaldırdı.' },
        { t: '“Sen misin, Ezgi? Bir kere sor, bir kere cevap ver.”', to: 'm1', set: 'tel_sor', adim: 'm6_kulup.tel', guven: { nermin: +1 } },
        { t: 'Telefona dokunmadan gelinlik kutusunu aç: “Bana gelinliği göster.”', to: 'm1', set: 'tel_guven', adim: 'm6_kulup.tel', guven: { deniz: +1 } }] },

    m1: { set: 'apartman', on: ['nermin', 'ezgi'], lines: [
      [N, 'Telefonu ters çeviriyorsun: arkadaki kamera camı pırıl pırıl. Ekran çatlak, kamera sağlam. Ezgi kollarını kavuşturuyor: “Memnun musun dedektif?” Bir kurabiyeyi bölüp küçük yarısını sana veriyor.', 'tel_bak'],
      [N, 'Ezgi yirmi beş yıllık bir bakışla bakıyor. “Ben değilim. Ben fotoğraf çeksem kendimi de kadraja koyardım, biliyorsun.” Telefonu çevirip kamerayı gösteriyor. Cam pırıl pırıl.', 'tel_sor'],
      [N, 'Kutuyu açıyorsun; içinde kâğıtlara sarılı gelinlik var. Ezgi dantel kolu çıkarıp gösteriyor; kolun ucunda senin avucundan geçmiş kınanın turuncu gölgesi duruyor. “Silmedim” diyor; telefonu umursamadığını görüyor.', 'tel_guven'],
      [N, 'Kapı çarpılarak açılıyor: önlüklü, elinde tahta kaşık, saçında un, Nermin Teyze. Üç gündür konuşmayan kadın bütün gücüyle konuşmaya başlıyor. Baraj kapakları açıldı.'],
      ['nermin', 'Bu akşam burada bir yemek var. Masa 7 Kulübü. Kuruluş yemeği. Bütün bekârlar gelecek. Şükran’ın Asıl Masa’sına karşı benim Yanlış Masa’m.'],
      ['ezgi', 'Anne, ben de mi bekârım şimdi?'],
      ['nermin', 'Sen evlisin kızım. Kanunen. Annene göre yarım. Kocan da geliyor. Garson olarak. İş buldum ona.'],
      [N, 'Ezgi yataktan fırlıyor, kurabiye kutusu halıya devriliyor. “Bora buraya mı geliyor?” Teyzen kaşığı indirmiyor: “Garson olarak. Kocan olarak değil. Henüz.”'],
      [N, 'Teyzen kaşığı asa gibi kaldırıyor. “Yarı zamanlı. Benim evimde, bu akşam. Yemeği servis edecek, bulaşığı yıkayacak, parasını da vereceğim. Damadıma iş bulamazsam kime bulurum?”'],
      [N, 'Bora’ya defteri önermiştin. Teyzen defterden ona kırk yıllık bir rehber çıkarmamış; kendi mutfağını çıkarmış. Teyzen bir şeyi kendi masasında halletmeyi sever.', 'bora_defter'],
      [N, 'Teyzenin salonu düğün salonu gibi: uzun masa, iki uzatma, on dört sandalye, her tabakta kart. Ortada kalp aranjmanı. Çiçekçi aynı. Çiçekçi artık teyzenin kadrolu personeli.'],
      [N, 'Teyzen elindeki oturma planını sana uzatıyor; listede mimar, dişçi, dayı oğlu ve Ceren var. Bir de kırmızı kalemle eklenmiş yeni bir isim: Melis.'],
      [N, 'Kâğıdın kenarında oklar, çarpılar ve üstü çizilmiş küçük bir martı. Altında: “Fotoğrafçı da gelsin mi? Kim olduğunu bilsem davet ederdim.”'],
      ['nermin', 'Aile grubundaki o numaraya da yazdım. Davetiye gönderdim. Masa 7 Kulübü, saat sekiz, adres. Cevap vermedi. Ama mesajı okudu. İki mavi tik. Okudu ve sustu.'],
      ['nermin', 'Melis’i de çağırdım. Şükran’ın yeğenini. Düşmanını tanımak istersen onu sofrana oturt, derdi annem. Şimdi onu Deniz’den uzaklaştıracak birinin yanına koyacağız.'],
      [N, 'Bahsi teyzenin defterinin üstüne elini koyarak kabul etmiştin. Teyzen bunu unutmamış; kâğıdı sana bir ordu komutanının haritası gibi uzatıyor.', 'bahis_kabul'],
      [N, 'Adada iki defteri de kapatın demiştin, ama teyzen yine de kâğıdı uzatıyor. “Bahis değil bu” diyor, “sadece bir yemek.” Yalan söylerken gözlerini kırpmaz; bu sefer kırpıyor.', 'bahis_karsi'],
      [N, 'Adada Melis’in haritasına gitmiştin ve teyzen bunu unutmamış. “Sen onu tanıyorsun” diyor, “kimin yanında güleceğini bilirsin.”', 'bahis_melis'],
      [N, 'Kâğıtta mimarın ve dişçinin yanında iki sandalye boş. Teyzen kalemi sana uzatıyor, Ezgi de yataktan omzunun üstünden bakıyor; kimi nereye oturtacaksın?']],
      ipucu: 'Bir oturma planı bir gecelik bir haritadır. Bu masada kimin kimin yanında oturduğu, bahsin kaderini de değiştirebilir.',
      choices: [
        { t: 'Ceren’i mimarın yanına yaz', to: 'm2', set: 'plan_ceren', adim: 'm6_kulup.plan', guven: { nermin: +1 } },
        { t: 'Melis’i mimarın yanına yaz', to: 'm2', set: 'plan_melis', adim: 'm6_kulup.plan', guven: { nermin: +1, deniz: -1 } },
        { t: 'Kartları topla: “Bu akşam herkes istediği yere otursun teyze.”', to: 'm2', set: 'plan_serbest', adim: 'm6_kulup.plan', guven: { nermin: -1, deniz: +1 }, toast: 'Nermin Teyze tahta kaşığı bıraktı.' }] },

    m2: { set: 'kafe', on: ['toprak'], lines: [
      [N, 'Teyzen kartı mimarın yanına koyuyor. “Ceren. Mimar kırmızıdan korkardı, Ceren artık lacivert giyiyor. Uyar.” Ezgi: “Anne, bu bir bilim mi?” Teyzen: “Bilimden eski.”', 'plan_ceren'],
      [N, 'Teyzen kartı alıp mimarın yanına koyuyor. “Melis” diyor, “mimar bina çizer, Melis harita; ikisi de cetvel sever.” Gözleri parlıyor; Şükran’ın satranç tahtasında ilk hamleyi yaptı.', 'plan_melis'],
      [N, 'Kartları topluyorsun. Teyzen ellerine, kartlara, boş tabaklara bakıyor. Sonra kartları alıp önlüğünün cebine koyuyor: “Peki. Bir gece.” Bu iki kelime ona çok pahalıya patlıyor.', 'plan_serbest'],
      [N, 'Teyzen kalemi bırakıp parmaklarıyla saymaya başlıyor. “Akşamın sırası” diyor. “Bunu da sen yaz yavrum.”']],
      next: 'm6sira' },

    // Mini oyun (sıra, koşullardan plan): teyzen Kuruluş Yemeği’nin sırasını karışık söylüyor.
    m6sira: { set: 'apartman', on: ['nermin', 'ezgi'], lines: [
      ['nermin', 'Mumlar en başta yanar. Işık misafirden önce gelir; yoksa misafir karanlıkta yanlış sandalyeye oturur. Bilirim.'],
      ['ezgi', 'Anne, sen yanlış sandalyeye oturdun diye evlendin.'],
      ['nermin', 'O yüzden bilirim kızım. Kolonya kapıya, ilk zilden önce. Çorba ilk zilde ocağa. Erken koyarsan kaynar, geç koyarsan misafir aç kalır.'],
      [N, 'Ezgi yataktan doğrulup annesine bakıyor. Üç gündür ilk kez bir şeye gülümsemek üzere.'],
      ['nermin', 'Kâse oyunu tatlıdan önce. Tatlıdan sonra kimse doğru söylemez, ağzı tatlanır. Tatlı en son.'],
      ['ezgi', 'Ben de oynayacak mıyım?'],
      ['nermin', 'Sen de sofraya oturacaksın. Odadan çıkmak da bir sıra.'],
      [N, 'Kâğıt elinde. Mum, kolonya, çorba, kâse, tatlı. Teyzen kalemi bekliyor; Ezgi de.']],
      ipucu: 'Işık misafirden önce, kolonya ilk zilden önce, çorba ilk zilde. Kâse tatlıdan önce, tatlı en son.',
      oyun: { tur: 'sira', soru: 'Kuruluş Yemeği’nin sırasını yaz.', hata: 3,
        kartlar: ['Mumları yak', 'Kapıya kolonyayı koy', 'İlk zilde çorbayı ocağa koy', 'Kâse oyununu başlat', 'Tatlıyı getir'],
        sonucMetni: { dogru: 'Teyzen listeyi buzdolabına mıknatısla yapıştırıyor. Mıknatıs bir martı.', yanlis: 'Teyzen listeye bakıp bir oku siliyor, bir oku çiziyor. “Ben karışmam” diyor. Karışıyor.' } },
      choices: [
        { t: 'Akşamın sırasını yazdın.', to: 'm6sira_iyi', sonuc: 'dogru', set: 'm6_aksam_dogru', adim: 'm6_kulup.aksam' },
        { t: 'Liste karıştı.', to: 'm6sira_kotu', set: 'm6_aksam_karisik' }] },

    m6sira_iyi: { set: 'apartman', on: ['nermin', 'ezgi'], lines: [
      [N, 'Ezgi listeye bakıp bir kurabiyeyi ikiye bölüyor, yarısını annesine uzatıyor. Teyzen alıyor. Üç gün sonra ilk lokma.'],
      ['ezgi', 'Kuzenim senin gibi sıralıyor anne. Korkmalı mıyım?'],
      ['nermin', 'Korkma. Sevin.']],
      next: 'm2k' },

    m6sira_kotu: { set: 'apartman', on: ['nermin', 'ezgi'], lines: [
      [N, 'Teyzen kalemi alıp listeyi kendisi düzeltiyor, dudakları kıpırdıyor.'],
      ['ezgi', 'Anne, çorbayı tatlıdan sonra mı koymuş? Bence güzel. Çorbalı tatlı.'],
      ['nermin', 'Kızım, sen odana dön. Hayır, dönme. Otur.']],
      next: 'm2k' },

    m2k: { set: 'kafe', on: ['toprak', 'ceren'], lines: [
      [N, 'Öğleden sonra sahil yolundaki küçük bir kafedesin; camları denize bakıyor, masalar mermer, sandalyeler hasır. Tezgâhın arkasındaki kahve makinesi bir lokomotif gibi buhar çıkarıyor.'],
      [N, 'Toprak cam kenarındaki masada; fötrü masanın üstünde, makinesi yok. Onu ilk kez makinesiz görüyorsun; elleri ne yapacağını bilmiyor, peçeteyi katlıyor, açıyor.'],
      [N, 'Karada içilecek kahve, adada söz verdiğin kahve; sahil yolu, asfalt, bir kafe, kara burası. Toprak seni görünce ayağa kalkıp sandalyeni çekiyor ve bunu yaparken biraz utanıyor.', 'kahve_sonra'],
      [N, 'İskelede onun yanında sade bir kahve içmiştin. Bugün masada iki fincan daha var ve ikisi de sade; Toprak artık biliyor.', 'kahve_iskele'],
      ['toprak', 'Makineyi evde bıraktım. Bir kez bıraktım ve bütün yol boyunca bin kare kaçırdım. Bir çocuk martıya ekmek attı. Bir yaşlı adam simidini denize düşürdü. Hiçbirini çekmedim. Hepsini gördüm.'],
      [N, 'Kahveler geliyor ve Toprak fincanını iki eliyle tutuyor; buhar yüzüne vuruyor. Bir süre konuşmuyorsunuz; kafenin radyosunda eski bir şarkı çalıyor, belki de gazinonun afişindeki şarkıcınınki.'],
      [N, 'Pencerenin önünden bir martı geçiyor. İkiniz aynı anda başınızı çeviriyor, aynı anda gülüyorsunuz. Bu şehirde artık hiçbir martıya rahat bakamıyorsunuz.'],
      ['toprak', 'Sana bir şey söyleyeyim mi? Ben de aile grubundayım. Teyzen ekledi. Martı Hesabı’nın her karesine bakıyorum. Kıskanıyorum. Fotoğraflarını değil. Cesaretini. Kimseden izin almadan çekiyor.'],
      ['toprak', 'Kemeraltı’nı sormuştun adada. Karar verdim. Stüdyoyu satın alacağım. Param yok. Ama bir yolu var. Bir sergi.', 'izmir_sor'],
      ['toprak', 'Babamın stüdyosu satılıyor, biliyor musun? Kemeraltı’nda. Ev sahibi bir ay verdi. Karar verdim. Satın alacağım. Param yok. Ama bir yolu var. Bir sergi.', '!izmir_sor'],
      ['toprak', 'Üç yüz düğün. Çektiğim ama kimseye vermediğim kareler. Gelinin değil, gelinin annesinin yüzü. Damadın değil, damadın ayakkabısının bağı. Bir galeri istiyor onları. Satılırsa stüdyo benim.'],
      [N, 'Kafenin kapısı açılıyor ve rüzgârla birlikte lacivert elbiseli, bileğinde ince altın bir bilezik, elinde dizüstü bilgisayarla Ceren giriyor.'],
      [N, 'Ceren masanıza gelip bir sana, bir Toprak’a bakıyor. “Kötü bir zamanlama mı?” diye soruyor ve cevap beklemeden oturup bilgisayarını açıyor.'],
      ['ceren', 'Sergiyi ben kuracağım. Toprak bana sordu. Kına gecesinde bir gösteriyi berbat ettim; bu sefer düzgün yapacağım. Kimsenin peçetesi perdeye yansımayacak.'],
      [N, 'Ceren düğünde seninle Masa 7’ye dönmüştü ve elini tutmuştun. Şimdi masaya oturup sana göz kırpıyor; o geceden kalma bir köprü.', 'ceren_masa'],
      [N, 'Ceren düğünde sana Madde 4’ün ilk yarısını okumuştu. Şimdi bilgisayarına bakarken bir an duraksıyor; o yarım cümle ikinizin arasında hâlâ asılı.', 'madde4_ceren'],
      [N, 'Ceren’in bileziği mermere değip tınlıyor, Toprak fincanını bırakıyor. Ceren sana dönüyor: bu kahve buluşma mıydı, iş toplantısı mı? Herkes senden cevap bekliyor.']],
      ipucu: 'Karadaki ilk kahve. Ona ne ad verirsen, Toprak o adı bir film rulosunun üstüne yazacak.',
      choices: [
        { t: '“Ceren, bize on dakika ver. Bu kahve bir buluşma.”', to: 'm2b', set: 'kahve_gercek', adim: 'm6_kulup.kahve', guven: { toprak: +1 } },
        { t: '“Otur Ceren. Bu bir arkadaş kahvesi. Serginin ilk toplantısı.”', to: 'm2b', set: 'kahve_arkadas', adim: 'm6_kulup.kahve', guven: { deniz: +1 } },
        { t: '“Ceren, sen de bir kahve al. Bu sergiyi üçümüz kuracağız.”', to: 'm2b', set: 'kahve_ceren', adim: 'm6_kulup.kahve', guven: { toprak: +1, nermin: +1 } }] },

    m2b: { set: 'kafe', on: ['toprak', 'ceren'], lines: [
      [N, 'Ceren bilgisayarını yavaşça kapatıp “On dakika” diyor, “saatime bakıyorum.” Kalkıp tezgâha gidiyor, sırtı size, yüzü cama dönük; camda ikinizin yansıması var ve Ceren camdan bakıp gülümsüyor.', 'kahve_gercek'],
      [N, 'Toprak fincanını yeniden eline alıp bir şey diyor, ama sesi bir an kayboluyor. Sonra yeniden başlıyor: “Buluşma. Not ettim; bir rulonun üstüne yazacağım.”', 'kahve_gercek'],
      [N, 'Ceren oturuyor. Toprak’ın bakışında küçük bir şey sönüp yerine başka bir şey yanıyor. “Arkadaş. İyi kelime. Sağlam. Kolay kırılmaz.”', 'kahve_arkadas'],
      [N, 'Ceren bir kahve alıyor, masada üç fincan oluyor. Toprak kompozisyona bakar gibi bakıyor: “Üçgen. En sağlam biçim. Mimar öyle der.”', 'kahve_ceren'],
      [N, 'Ceren bilgisayarı açıyor ve ekranda bir galeri planı beliriyor: duvarlar, numaralar, her duvarda bir fotoğraf. Fotoğrafların hepsi düğünlerden; gelinin değil, kenardakilerin yüzleri.'],
      ['ceren', 'Bir sorun var. Galeri bir otoportre istiyor. Serginin adı bu çünkü: “Kadrajın Arkası.” Fotoğrafçının kendisi olmadan bir kadrajın arkası olmaz, diyorlar.'],
      [N, 'Toprak fincanı bırakıyor; elleri masanın üstünde, açık, hiçbir şey tutmuyor. Bir fotoğrafçının en çıplak hâli.'],
      ['toprak', 'Üç yüz düğünde hiçbir karede olmadım. Kendimi hiç çekmedim. Babam da çekmedi kendini. Stüdyosunun duvarında bütün şehrin fotoğrafı var; onunki yok.'],
      ['toprak', 'Bir kere denedim. Aynanın karşısında. Deklanşöre basamadım. Elim gitmedi. Makinenin arkasında durmayı bıraktığımda ne olacağını bilmiyorum.'],
      [N, 'Kafenin camında üçünüzün yansıması var: Ceren, sen, Toprak. Toprak kendi yüzüne değil yansımanın kenarına bakıyor; bir fotoğrafçı kendine bakarken bile kadrajın kenarına bakar.'],
      ['toprak', 'Babamın stüdyosunda bir ayna vardı. Müşteriler poz vermeden önce saçlarını düzeltsin diye. Babam o aynanın önünden geçerken başını hep öbür tarafa çevirirdi. Ben de çeviriyorum. Kalıtsal.'],
      [N, 'Ceren bilgisayarın ekranını sana çeviriyor. Planın en sonunda, giriş kapısının tam karşısında boş bir duvar var; altındaki etikette “Otoportre. Henüz yok” yazıyor.'],
      ['ceren', 'Galerici dün beni aradı. Otoportre yoksa sergi yok, dedi. Kibar bir adam. Ama kibar adamlar en sert kuralları koyar. Deniz’in sözleşmeleri gibi.'],
      [N, 'Ceren bunu söylerken bileziğine dokunuyor; Deniz’in adını ağzına alınca hep bunu yapar. Ama bu sefer bileziği çevirmiyor, dokunup bırakıyor.'],
      [N, 'Toprak’ın fotoğrafı cüzdanında; gümüşün içinde ikinizin yüzü. O karede Toprak da var, yansıtıcının içinde, çarpık ve küçük; belki bir otoportre o kadar da zor değildir.', 'foto_cuzdan'],
      [N, 'Kafenin radyosunda şarkı değişiyor ve masadaki üç fincandan biri soğumuş. Toprak boş duvara bakıyor; sen ne diyeceksin?']],
      ipucu: 'Bir fotoğrafçıyı kadraja sokmak kolay değil. İtersen kaçabilir, beklersen hiç gelmeyebilir. Ya da sen de kadraja girersin.',
      choices: [
        { t: '“O duvar seni bekliyor Toprak. Yap. Sergiden önce yap.”', to: 'm2c', set: 'sergi_evet', adim: 'm6_kulup.sergi', guven: { toprak: +1 } },
        { t: '“Tek başına zorsa birlikte gireriz kadraja. Ben de olurum.”', to: 'm2c', set: 'sergi_kendin', adim: 'm6_kulup.sergi', guven: { toprak: +2, deniz: -1 }, toast: 'Toprak fincanı ikinci kez bıraktı.' },
        { t: '“Duvar boş kalsın. Bazı şeyler yalnızca çekilmediği için güzeldir.”', to: 'm2c', set: 'sergi_sus', adim: 'm6_kulup.sergi', guven: { nermin: +1 } }] },

    m2c: { set: 'kafe', on: ['hilmi', 'toprak'], lines: [
      [N, 'Toprak başını sallıyor: “Sergiden önce. On dokuz gün var. Açılış yüzük töreninden bir gün önce.” Ceren ekrana tarihi yazıyor. Toprak o tarihe sınav gününe bakar gibi bakıyor.', 'sergi_evet'],
      [N, 'Toprak sana uzun uzun bakıyor. Ceren kimse istemeden bilgisayarını kapatıyor. “Birlikte” diyor Toprak, fincanını kaldırıyor. Elleri bu sefer bir şey tutuyor.', 'sergi_kendin'],
      [N, 'Toprak gülümsüyor, acısız. “Bunu bir yerde duymuştum” diyor, “babam derdi: bazı fotoğraflar yalnızca çekilmediği için güzeldir.” Şapkasını alıp astarındaki kâğıda bir an bakıyor.', 'sergi_sus'],
      [N, 'Kapının çanı çalıyor. Yaşlı bir adam giriyor: gri ceket, ütülü pantolon, özenle taranmış beyaz bıyık, elinde eski bir evrak çantası. Düğündeki nikâh memuru.'],
      [N, 'Adam kapının eşiğinde durup kafeyi bir nikâh salonu gibi süzüyor; masaları, sandalyeleri, kimin kimin yanında oturduğunu. Sonra gözlüğünü burnunun ucuna indiriyor ve seni görüyor.'],
      [N, 'Tanıyorsun: düğünün nikâh memuru; martıyı ilk gören, gözlüğünü yerden alan, “Kanunen yüzük şart değildir” diyen adam. Gözlüğünün bir sapı, düğün gecesinden kalma, bantlanmış.'],
      ['hilmi', 'Affedersiniz. Siz o düğünün şahidi değil miydiniz? Ya da şahidin yanındaki. Kırk yıldır nikâh kıyıyorum, yüzleri unutmam. Martıları da artık unutmayacağım.'],
      [N, 'Masanıza gelip sandalye çekmeden önce izin istiyor. Toprak sandalyeyi çekiyor, adam oturup evrak çantasını dizlerinin üstüne koyuyor ve iki eliyle tutuyor.'],
      ['hilmi', 'Hilmi. Hilmi Bey derler. Evlendirme dairesindeyim. Otuz dokuz yıl. Gelecek ay emekliyim. Bir şey soracağım ama önce bir şey göstermem lazım.'],
      [N, 'Evrak çantasını açıyor, ama içinden kalın, siyah kapaklı nikâh defteri değil, küçük, kırmızı bir kadife kese çıkarıyor. Kesenin ağzını açıp masanın üstüne boşaltıyor.'],
      [N, 'Masaya siyah, sedefli, eski usul bir saç tokası düşüyor; teyzenin topuzundaki tokaların aynısı. Nikâh masasının altında bulmuş olmalı; teyzen o gece tokalarından ikisini düşürmüştü.'],
      ['hilmi', 'Gelinin annesinin. Nikâh masasının altındaydı. Ertesi sabah buldum. Ona vermem lazım. Adresini bilmiyorum. Dairede adres sormak yasak değil ama, nasıl desem, uygun değil.'],
      [N, 'Tokaya, sonra sana bakıyor; bıyığının altında dudakları bir şey söylemeye hazırlanıp vazgeçiyor. Otuz dokuz yıl başkalarına “Evet” dedirten bir adam, bir tokanın önünde kelime arıyor.'],
      ['hilmi', 'O gece mikrofonda bir şey söyledi. Yanlış masa diye bir şey yokmuş, yanlış zaman varmış. Otuz dokuz yılda bir sürü konuşma dinledim. Bunu unutamadım.'],
      [N, 'Toprak masanın altından ayağıyla ayağına dokunuyor ve gözleri parlıyor; bir fotoğrafçının, kadrajın kenarında beklenmedik bir şey görünce gözlerinin parladığı gibi.'],
      [N, 'Teyzenin; her şeyi bilen, her şeyi yöneten, kırk yıldır bütün mahallenin masasını kuran, rahmetli eniştenin peçetesini çatalla tabağa tutturan teyzenin. Hilmi Bey tokayı keseye geri koyuyor.'],
      [N, 'Kesenin ağzını bir nikâh defterinin sayfasını çevirir gibi dikkatle büzüyor. Otuz dokuz yıl, binlerce imza, binlerce evet ve bir tokanın önünde titreyen iki el.'],
      ['hilmi', 'Siz yeğeni misiniz? Ona bunu verir misiniz? Ya da... Bilmiyorum. Bir de bir mesaj. Ya da mesaj yok. Siz karar verin. Ben kırk yıl karar verdim, artık başkası versin.'],
      [N, 'Ceren bilgisayarının arkasından önce Hilmi Bey’e, sonra sana bakıyor. Gözlerinde bir sergi küratörünün, bir duvara hangi fotoğrafın asılacağını bilen birinin parıltısı var.'],
      [N, 'Kırmızı kadife kese masanın ortasında, Hilmi Bey de ellerini çantasının üstüne koymuş bekliyor. Teyzenin kendi masasına bir gün birinin oturacağını hiç düşünmemiştin; ne yapacaksın?']],
      ipucu: 'Bir tokanın kime, nasıl gideceği bir masa kurmaktır. Bu sefer masayı kuran sen olabilirsin.',
      choices: [
        { t: 'Teyzenin adresini bir peçeteye yaz, Hilmi Bey’e uzat: “Kendiniz götürün.”', to: 'm6deniz', set: 'hilmi_adres', adim: 'm6_kulup.hilmi', guven: { nermin: +1 } },
        { t: 'Keseyi al: “Ben veririm. Ama mesajı siz yazın.”', to: 'm6deniz', set: 'hilmi_kese', adim: 'm6_kulup.hilmi', guven: { toprak: +1 } },
        { t: '“Pazar günü teyzemin evinde bir yemek var. Siz de gelin. Masa 7’ye.”', to: 'm6deniz', set: 'hilmi_davet', adim: 'm6_kulup.hilmi', guven: { nermin: +1, deniz: +1 }, toast: 'Hilmi Bey gözlüğünü çıkarıp sildi.' }] },

    // Mini oyun (sohbet): akşamüstü Deniz davetiyeyi okuyor.
    m6deniz: { set: 'sokak', on: [], lines: [
      [N, 'Kafeden çıkınca sahil yolunda rüzgâr. Telefonun titriyor: Deniz.']],
      ipucu: 'Deniz eli boş gitmek istemiyor. Ona ne götürmesini söylersen, kapıda onu taşıyacak.',
      oyun: { tur: 'sohbet', kim: 'deniz', soru: 'Deniz yazıyor.', akis: [
        ['deniz', 'teyzen davetiye yollamış. altında “kıyafet: yeşil çorap” yazıyor'],
        ['deniz', 'benim zaten başka çorabım yok. teyzen bunu nereden biliyor'],
        { secenek: [
          { t: 'Teyzem her şeyi bilir.', y: 1, cevap: [['deniz', 'korkutucu. ama pratik']] },
          { t: 'Ben de yeşil mi giyeyim?', y: 0, cevap: [['deniz', 'giyme. biri renkli kalsın']] },
          { t: 'Gelme o zaman.', y: -1, cevap: [['deniz', 'gelirim. çoraplarım gelmek istiyor']] }] },
        ['deniz', 'annemin başı ağrıyor, gelemeyecek. kuru pasta yolluyor. ben de bir şey götürmek istiyorum. ne götüreyim'],
        { secenek: [
          { t: 'Kendini getir. Yeter.', y: 1, sonuc: 'kendin', cevap: [['deniz', 'kendimi getiririm. kaybetmeden']] },
          { t: 'Bir kayık kat. Kutunun üstüne.', y: 0, sonuc: 'kayik', cevap: [['deniz', 'kayık. iyi günlerde katlarım. bugün iyi bir gün mü']] },
          { t: 'Bir harita çiz.', y: -1, sonuc: 'harita', cevap: [['deniz', 'teyzenin evinin haritası mı. tamam. çizerim. yanlış çizerim']] }] },
        ['deniz', 'yedide oradayım. ya da yediyi on geçe. kaybolursam ara']],
        sonucMetni: { kendin: 'Deniz bir el sallayan emoji atıyor. Ters eliyle.', kayik: 'Deniz bir kayık emojisi arıyor. Bulamayınca bir gemi atıyor, sonra siliyor.', harita: 'Deniz “ölçek?” diye soruyor. Cevap vermiyorsun.' } },
      choices: [
        { t: 'Deniz’e kendini getirmesini söyledin.', to: 'm6deniz_iyi', sonuc: 'kendin', set: 'm6_deniz_kendin', adim: 'm6_yan.deniz' },
        { t: 'Deniz’e bir kayık katlattın.', to: 'm6deniz_iyi', sonuc: 'kayik', set: 'm6_deniz_kayik', adim: 'm6_yan.deniz' },
        { t: 'Deniz’e bir harita çizdirdin.', to: 'm6deniz_kotu', set: 'm6_deniz_harita' }] },

    m6deniz_iyi: { set: 'sokak', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Sahil yolunda bir martı tam önüne konup sana bakıyor. Sen de ona. Bu şehirde artık martılarla göz göze geliyorsun.']],
      next: 'm3' },

    m6deniz_kotu: { set: 'sokak', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Deniz şu an bir yerde teyzenin mutfağını yanlış yere çiziyor. Bunu biliyorsun, çünkü sen istedin.']],
      next: 'm3' },

    m3: { set: 'apartman', on: ['nermin', 'deniz', 'ceren', 'bora'], lines: [
      [N, 'Akşam teyzenin salonu ışıl ışıl: avize, mumlar, kristal kadehler. Kapı her çaldığında teyzen “Masa 7’ye hoş geldiniz!” diye bağırıyor; yarışma sunucusu gibi.'],
      ['nermin', 'Mumlar yanık, kolonya kapıda, çorba ilk zilde ocakta. Sırayı yeğenim yazdı!', 'm6_aksam_dogru'],
      [N, 'İlk zilde çorba zaten kaynıyor, taşmak üzere. Listede bir şey yanlış yerdeydi; teyzen ocağa koşarken bile misafirlere gülümsüyor.', 'm6_aksam_karisik'],
      [N, 'Hilmi Bey’e adresi yazdığın peçete şimdi bir yerde, bir evrak çantasının içinde ve teyzen bunu bilmiyor. Kapı her çaldığında kalbin teyzeninkinden bir an daha hızlı atıyor.', 'hilmi_adres'],
      [N, 'Kırmızı kadife kese cebinde; içinde bir toka ve Hilmi Bey’in kafede bir peçeteye yazdığı tek satır var. Okumadın. Teyzen mutfakta, kesenin varlığından habersiz, bir şarkı mırıldanıyor.', 'hilmi_kese'],
      [N, 'Masanın ucunda fazladan bir tabak. Teyzen saymış, bir fazla bulmuş, “Fazla olan iyi” demiş. Kim gelecek, o bilmiyor; sen biliyorsun. Hilmi Bey’e bu akşamın adresini sen verdin.', 'hilmi_davet'],
      [N, 'Önce kravatsız mimar: elinde buket ve cetvel. Cetveli neden getirdiğini kimse sormuyor. Sonra hediye olarak bir kutu diş ipiyle dişçi, sonra dayı oğlu, sonra Ceren.'],
      [N, 'Sonra saçları ıslak, gözlüğü buğulu Melis. Kapıda düşman topraklarına geçmiş casus gibi duruyor. Teyzen ona sarılıyor. Melis şaşırıyor.'],
      [N, 'En son lacivert takımı, yeşil çorabı ve elinde bir kutu kuru pastayla Deniz geliyor; kutunun üstüne peçeteden bir kayık iliştirilmiş. Kapıda seni görünce adımı yarıda kalıyor.'],
      ['deniz', 'Annem gelemedi. Başı ağrıyormuş. Bu pastayı yolladı. Kayığı ben ekledim. Kuğu yapamadım. İyi bir gündü.'],
      ['deniz', 'Kendimi de getirdim. Söylediğin gibi. Kaybetmeden, ama kıl payı.', 'm6_deniz_kendin'],
      ['deniz', 'Kayığı sen söylemiştin. Bugün iyi bir gün mü diye sormuştum. Cevabı kayık.', 'm6_deniz_kayik'],
      ['deniz', 'Bir de harita çizdim, teyzenin evinin. Mutfağı yanlış yere koymuşum. Teyzen düzeltir.', 'm6_deniz_harita'],
      [N, 'Adada haritasız yürüyen adam bu akşam yine haritalı; göğüs cebinde, peçetenin yanında. Bunu görüyorsun, çünkü cebinden iki köşe taşıyor, biri beyaz, biri sarı.', 'haritasiz'],
      [N, 'Haritası adadan beri hâlâ sende. Deniz önce senin cebine, sonra kendi boş cebine bakıyor: “Kayboluyorum. Ama kayboluşumu seviyorum. Geri verme henüz.”', 'harita_sende'],
      [N, 'Masanın başında beyaz gömlek, siyah yelek, kolunda peçeteyle bir garson: Bora. Kapıyı Deniz açınca bakışıyorlar. Bora ciddi ciddi: “Montunuzu alabilir miyim efendim?”'],
      [N, 'Masa dolup taşıyor. Mimar statik anlatıyor, dişçi diş ipinin tarihini. Dayı oğlu herkesin tabağına bakıyor, Ceren her şeyi aklına yazıyor.'],
      [N, 'Bora önce soldan servis ediyor, fark edip sağdan. Teyzen her yanlışta boğazını temizliyor, Bora her seferinde tabağı yeniden koyuyor. Dans gibi.'],
      [N, 'Mimar Bora’ya mesleğini soruyor. “Garson.” “Ondan önce?” “Mühendis.” Mimar cetvelini bırakıp kartvizit uzatıyor. Bora kartı titreyen eliyle yeleğine koyuyor.'],
      [N, 'Ceren mimarın yanında. Mimar statiği anlatırken Ceren mimarın hiç beklemediği bir yerde gülüyor; mimar duruyor, sonra statiği bırakıp ona çizdiği ilk evi anlatmaya başlıyor.', 'plan_ceren'],
      [N, 'Melis mimarın yanında; ikisi de cetvel seviyor. On dakikada peçeteye birinin haritasından öbürünün binasına bir köprü çiziyorlar. Deniz öbür uçtan bakıyor; kıskançlık değil, meslek merakı.', 'plan_melis'],
      [N, 'Herkes istediği yere oturmuş, ortada boş bir yer kalmış. Teyzen o boşluğa bakıp bir şey anlıyor gibi. Sen Deniz’in yanındasın. Kimse seni oturtmadı.', 'plan_serbest'],
      [N, 'Teyzen kadehine bir çatalla vuruyor ve masa susuyor. Ayağa kalkıyor; elinde içi katlanmış kâğıtlarla dolu bir kâse var.'],
      [N, 'Kapı yine çalıyor, teyzen bakmadan “Masa 7’ye hoş geldiniz!” Kimse girmiyor. Bora açıyor: eşikte kimse yok, paspasta üstüne peçete kuğu iliştirilmiş bir kuru pasta kutusu.'],
      [N, 'Deniz kutuya bakıyor: “Annem. Başı ağrıyor ama kuğu katlamış. Merdiven çıkacak gücü yok ama paspasa kadar gelmiş.” Kuğuyu alıp kalbin içine koyuyor.'],
      ['nermin', 'Masa 7 Kulübü’nün ilk oyunu. Doğru Masa. Herkes bir kâğıt çekecek. Kâğıtta bir soru var. Soruyu masadaki birine soracaksınız. Cevap dürüst olacak. Yoksa bulaşığı Bora yıkamaz; siz yıkarsınız.'],
      [N, 'Kâse sana geliyor: “Bu masada en son kime kızdın?” Bütün gözler sende. Deniz yanında, Toprak yok; serginin fotoğraflarını seçiyor. Teyzen karşından gözünün içine bakıyor. Kime soracaksın?']],
      ipucu: 'Bu oyunun cevapları masadan kalkınca da sürecek. Kime soracağını seçmek, kimin cevabını duymaya hazır olduğunu seçmektir.',
      choices: [
        { t: 'Deniz’e dön ve sor', to: 'm3b', set: 'oyun_deniz', adim: 'm6_kulup.oyun', guven: { deniz: +1 } },
        { t: 'Kâğıdı katla, cebine koy: “Toprak burada değil. Ona sonra soracağım.”', to: 'm3b', set: 'oyun_toprak', adim: 'm6_kulup.oyun', guven: { toprak: +1 } },
        { t: 'Teyzene dön ve sor', to: 'm3b', set: 'oyun_teyze', adim: 'm6_kulup.oyun', guven: { nermin: +1 } }] },

    m3b: { set: 'apartman', on: ['nermin', 'deniz', 'ezgi', 'bora'], sure: 10, lines: [
      [N, 'Deniz düşünüyor. “Kendime. Bu sabah bir haritayı yanlış katladım. Sonra anladım; yanlış katlamamışım, harita yanlışmış. Bir ada eksikti ve ben o adaya gitmiştim.” Masa gülüyor. Sen gülmüyorsun.', 'oyun_deniz'],
      [N, 'Kâğıdı cebine koyuyorsun. Teyzen kaşlarını kaldırıyor ama itiraz etmiyor. Ceren öbür uçtan bu soruyu kimin yerine sakladığını biliyor gibi bakıyor.', 'oyun_toprak'],
      [N, 'Teyzen çatalını bırakıyor. “Kendime. Kızımın odasının kapısında üç gün bekledim, bir kere bile çalmadım. Kapı çalmam ben; ama açamadım da.” Masa susuyor.', 'oyun_teyze'],
      [N, 'Koridordan kapı sesi. Ezgi eşofmanla, saçı dağınık, elinde kurabiye kutusu, salonun eşiğinde. Önce masaya, sonra garsona bakıyor. Bora tepsiyi bırakmayı unutuyor.'],
      [N, 'Ezgi’ye affet ve bir taksit ödet demiştin. Ezgi şimdi kutuyu masaya bırakıp Bora’ya dönüyor: “Bulaşığı birlikte yıkarız. Taksitin bu.”', 'ezgi_affet'],
      [N, 'Ezgi’ye beklemesini söylemiştin ve eşikte kıpırdamadan bekliyor. Ama Bora’ya bakışı bekleyen birinin bakışı değil.', 'ezgi_bekle'],
      [N, 'Ezgi aynaya sormuştu ve ayna ne dediyse, Ezgi şimdi onu yüzünde taşıyor; bir karar, ama ne karar olduğu belli değil.', 'ezgi_kendin'],
      [N, 'Salonun balkon kapısı açık; balkonda iki sandalye, bir saksı fesleğen ve Boğaz’ın ışıkları var. Bir balkon iki kişi için ne kadar küçükse, o kadar büyüktür.'],
      [N, 'Balkondaki fesleğen Ezgi’nin odasındakinin ikizi. Teyzen her yıl iki fesleğen alır: biri kızına, biri kendine. Ezgi bilmiyor. Sen biliyorsun; teyzen bir düğünde ağzından kaçırmıştı.'],
      [N, 'Teyzen Ezgi’ye, Bora’ya, balkona bakıyor. Elini kaldırıp bir şey yapacak gibi oluyor. Sonra indirip sana bakıyor. Bu sefer sen.'],
      [N, 'Masa 7 Kulübü susmuş. Mimar cetvelini, dişçi diş ipini bırakmış. Melis daha iyi görmek için gözlüğünü siliyor. Dayı oğlu bile çatalını bırakmış.'],
      [N, 'Deniz masanın altından bir an elini dizine koyup çekiyor; kimse görmüyor. Teyzen görüyor, çünkü teyzen her şeyi görür, ama bu sefer defterine bir şey yazmıyor.'],
      [N, 'Bora tepsiyi, Ezgi kurabiye kutusunu tutuyor; aralarında bir masa, on dört sandalye ve bir balkon kapısı var. Ne yapacaksın?']],
      ipucu: 'Teyzen ilk kez bir masayı sana bıraktı. Bu iki kişiyi nasıl yan yana getirirsen, o da bir gün seni öyle getirecek.',
      choices: [
        { t: 'Bora’nın tepsisini al, onu nazikçe balkona doğru it', to: 'm4', set: 'balkon_it', adim: 'm6_yan.balkon', guven: { nermin: +1 } },
        { t: 'Ezgi’ye bir kadeh uzat: “Balkonda iki sandalye var. Biri senin.”', to: 'm4', set: 'balkon_bira', adim: 'm6_yan.balkon', guven: { deniz: +1 } },
        { t: 'Kendin balkona çık, kapıyı açık bırak. Bekle.', to: 'm4', set: 'balkon_sen', adim: 'm6_yan.balkon', varsayilan: true, toast: 'Ezgi ile Bora aynı anda sana baktı.' }] },

    m4: { set: 'gazino', on: ['deniz', 'toprak'], lines: [
      [N, 'Bora’yı balkona itiyorsun. Ezgi bir an durup peşinden çıkıyor. Kapı kapanıyor. Camdaki iki gölge önce uzak, sonra yakın. Teyzen kadehini kaldırıp kimseye bakmadan içiyor.', 'balkon_it'],
      [N, 'Ezgi kadehi alıp balkona çıkıyor, Bora tepsiyi bırakıp arkasından. Kapı aralık. Salona fesleğen kokusu doluyor. Teyzen kapıyı kapatacakmış gibi yürüyor, kapatmıyor.', 'balkon_bira'],
      [N, 'Balkona çıkıp kapıyı açık bırakıyorsun. Bir dakika sonra Ezgi, bir dakika sonra Bora. Üç kişi, iki sandalye. Sen kalkıyorsun. Kapıdan girerken bakıyorsun: Bora Ezgi’nin elini tutuyor.', 'balkon_sen'],
      [N, 'Tam o sırada salondaki bütün telefonlar aynı anda titriyor: aile grubu, Martı Hesabı.'],
      [N, 'Bir fotoğraf: kiremitler, eğri bir tuğla baca, bacanın ağzında dallardan bir yuva. Yuvada lacivert kadife bir kutu. Sol üst köşede ince, beyaz, çapraz bir çizgi.'],
      [N, 'Kulübün davetiyesini okuyup susan numara yemeğin ortasında konuştu. Bu evin kapısına kadar geldi mi bilinmez. Ama bu evin ne zaman bir fotoğrafa ihtiyacı olduğunu biliyor.'],
      [N, 'Altında bir cümle var: “Yuva burada. Bu gece martı denizde.”'],
      [N, 'Teyzen telefonu düşürüyor. Mimar: “Bu bir gazino çatısı. Kiremit tipinden anlarım, altmışlardan.” Dişçi: “Martının yuvaya yüzük koyması, diş fırçasına macun koymak gibi.” Kimse anlamıyor. Dişçi de anlamıyor olabilir.'],
      [N, 'Gece yarısına yakın eski gazinodasınız; düğünün yapıldığı salon şimdi boş ve karanlık. Sandalyeler masaların üstüne ters dizilmiş, avize sönmüş, kristalleri sokak lambasının ışığını tek tek yakalıyor.'],
      [N, 'Salon hâlâ o gecenin kokusunu taşıyor: kuru çiçek, şarap, pasta kreması. Terasın tülleri yerde birikmiş, gelinlik eteği gibi.'],
      [N, 'Terlikli, elinde fener, yaşlı bekçi kapıyı açıyor; teyzenin bir telefonuyla kalkıp gelmiş. “Nermin Hanım’ın hatırına” diyor, “bir kere de onun kızının düğününde yüzük kaybettik. Ayıp oldu.”'],
      [N, 'Teyzen arkanda, rugan çantası kolunda. Kulübün yarısı da gelmiş: mimar kiremitler için, dişçi martı için, Ceren sergiye bir fotoğraf daha diye.'],
      [N, 'Bekçinin feneri duvarlarda gezinirken eski afişler bir bir aydınlanıyor: kabarık saçlı şarkıcılar, smokinli orkestralar, bir sahne, bir mikrofon. Hepsinin üstünde bir kat toz.'],
      [N, 'Nikâh masasının durduğu yerde parkede küçük bir çizik. Deniz’in masadan atladığı gece topuğu bırakmış. Teyzen başını sallıyor: “Bu salonun da bir hatırası oldu.”'],
      [N, 'Adada iskelede bacanın fotoğrafını Toprak’la paylaşmıştın ve çatıya birlikte çıkacaktınız. Toprak salonun ortasında, fenerin ışığında, makinesi boynunda bekliyor.', 'yuva_toprak'],
      [N, 'Adada iskelede Deniz’e seslenip bacayı ona göstermiştin; bugün o bacanın altındasınız. Deniz salonun ortasında bir sandalyenin ayağına takılıp tökezliyor; martıdan önce mobilyalarla savaşı var.', 'yuva_deniz'],
      [N, 'Adada fotoğrafı silmiştin; yüzükler sen söyleyene kadar kayıp kalacaktı. Sen söylemedin, Martı Hesabı söyledi; şimdi buradasın ve herkes peşinden gelmiş.', 'yuva_sir'],
      [N, 'Deniz salonun ortasında, nikâh masasının olduğu yerde duruyor ve alışkanlıkla göğüs cebine, peçeteye dokunuyor. “Yüzükler bulununca” diyor, ama cümlenin gerisini söylemiyor.'],
      [N, 'Deniz’e adada “Git” demiştin ve gemi kartı hâlâ cüzdanında, kenarı kayık gibi kıvrık. Deniz onu fenerin ışığında bir kez çıkarıp bakıyor, sonra yeniden koyuyor.', 'gemi_git'],
      [N, 'Deniz’e adada “Gitme” demiştin; tek bir kelime. Deniz bu salonda, nikâh masasının yerinde o kelimeyi hatırlıyor olmalı; sana bakışı o kelime kadar kısa ve sıcak.', 'gemi_kal'],
      [N, 'Dilek ağacına iki kurdele bağlamıştınız ve Deniz adadan getirdiği bir kurdele parçasını bileğine dolamış. Fenerin ışığında beyaz bir iz gibi duruyor.', 'gemi_sus'],
      [N, 'Toprak da gelmiş; kapının eşiğinde, fenerin dışındaki karanlıkta. Deniz’e bakıyor, Deniz ona. Bir avizenin altında iki adam, bir çatıda yüzükler.'],
      [N, 'Bekçi fenerini kaldırıp demir merdivenin önüne geçiyor. “Salon Nermin Hanım’ın hatırına” diyor. “Çatı benim sigortamın hatırına. Orada yüzük ne arar?”']],
      next: 'm6kanit' },

    // Mini oyun (kanıt): bekçi çatıyı açmıyor. Martı Hesabı’nın karesi bu akşam herkesin telefonuna düştü.
    m6kanit: { set: 'gazino', on: ['deniz', 'toprak'], lines: [
      [N, 'Teyzen arkadan “Ben karışmam” diyor. Bekçi teyzeye bakıyor; kırk yıldır bu cümlenin ne demek olduğunu biliyor.'],
      [N, 'Bekçinin feneri sende. Bir kanıt istiyor. Bir yüzüğün bir bacada olabileceğine dair.']],
      ipucu: 'Bekçi bir hatıra için değil, bir yer için kapıyı açar. Ona bacasını göster.',
      oyun: { tur: 'kanit', soru: 'Bekçiye ne gösteriyorsun?', esyalar: [
        { id: 'kare', ad: 'Martı Hesabı’nın karesi', t: 'Bir saat önce aile grubuna düştü: eğri bir baca, bir yuva, lacivert kadife bir kutu.', sonuc: 'dogru', tepki: 'Bekçi ekrana eğiliyor, gözlüğünü alnına itiyor. “Benim bacam bu” diyor. “Kırk yıldır tütmüyor, kuş evi olmuş.” Merdivenin önünden çekiliyor.' },
        { id: 'dugun', if: '!yuva_sir', ad: 'Toprak’ın düğün karesi', t: 'Adada Toprak’ın gönderdiği kare: martı, gagasında kutu, arkada baca.', sonuc: 'dogru', tepki: 'Bekçi kareyi büyütüyor. “Düğün gecesi” diyor. “Ben o gece pasta tabaklarını sayıyordum. Martıyı saymadım.”' },
        { id: 'defter', ad: 'Teyzenin bordo defteri', t: 'Üç kuşaklık. Bir dakikalığına teyzenin çantasından senin eline geçti.', sonuc: 'yanlis', tepki: 'Bekçi defteri görünce geri çekiliyor. “Benim adım da var mı orada?” diyor. “Varsa çatıya değil, eve çıkarım. Kırk yıl önce de beni evlendirmeye kalktı.”' },
        { id: 'pasta', ad: 'Kuru pasta kutusu', t: 'Deniz’in getirdiği, kapağında peçeteden bir kayık.', sonuc: 'komik', tepki: 'Bekçi bir kurabiye alıyor. “Rüşvet” diyor. “Kabul. Ama çatı yine kapalı.”' }],
        sonucMetni: { dogru: 'Bekçi feneri çatıya doğru tutuyor. Işık demir basamaklarda bir bir yanıyor.', yanlis: 'Bekçi merdivenin önünde, kollarını kavuşturmuş.', komik: 'Bekçi kurabiyeyi yiyor, merdivenden çekilmiyor.' } },
      choices: [
        { t: 'Bekçi bacasını tanıdı.', to: 'm6kanit_iyi', sonuc: 'dogru', set: 'm6_bekci_acti', adim: 'm6_kulup.bekci' },
        { t: 'Bekçi ikna olmadı.', to: 'm6kanit_kotu', set: 'm6_bekci_kizgin' }] },

    m6kanit_iyi: { set: 'gazino', on: ['deniz', 'toprak'], lines: [
      [N, 'Bekçi merdivenin ilk basamağını terliğiyle siliyor. Kırk yıllık tozu bir hamlede.'],
      ['toprak', 'Martı Hesabı bize bir kapı açtı. İlk kez birine bir iyiliği oldu.'],
      ['deniz', 'İyilik değil. Haritada bir yer gösterdi. Gerisini bize bıraktı.']],
      next: 'm4k' },

    m6kanit_kotu: { set: 'gazino', on: ['deniz', 'toprak'], lines: [
      [N, 'Teyzen bekçinin yanına gidip kulağına bir şey fısıldıyor. Bekçi kızarıyor, bozarıyor, sonra kenara çekiliyor.'],
      ['deniz', 'Ne dedi?'],
      ['toprak', 'Bilmiyorum. Ama ne dediyse, bir kere söylemiş. İki kere söylemesine gerek kalmamış.']],
      next: 'm4k' },

    m4k: { set: 'gazino', on: ['deniz', 'toprak'], lines: [
      [N, 'Terasa çıkan merdivenin başında çatıya çıkan dar, demir bir merdiven daha var. Bekçi “İki kişi” diyor, “fazlası kiremidi kırar.” Kiminle çıkacaksın?']],
      ipucu: 'Çatıya iki kişi sığar. Yanına aldığın kişi, yüzükleri ilk gören ikinci kişi olacak.',
      choices: [
        { t: 'Deniz’le çık: “Yüzükler senin sözün. Birlikte bulalım.”', to: 'm5', set: 'cati_deniz', adim: 'm6_kulup.cati', guven: { deniz: +1 } },
        { t: 'Toprak’la çık: “Bacayı ilk sen gördün.”', to: 'm5', set: 'cati_toprak', adim: 'm6_kulup.cati', guven: { toprak: +1 } },
        { t: 'Yalnız çık: “İkiniz de aşağıda kalın. Düşersem birinize düşerim.”', to: 'm5', set: 'cati_yalniz', adim: 'm6_kulup.cati', guven: { nermin: +1 } }] },

    m5: { set: 'bahce', mood: K, on: ['deniz?!cati_toprak', 'toprak?cati_toprak'], lines: [
      [N, 'Demir merdiven soğuk, basamaklar paslı ve her adımda merdiven inliyor. Yukarıda gökyüzü, aşağıda fenerin halkası ve o halkanın içinde yukarı bakan yüzler var.'],
      [N, 'Aşağıda bekçi fenerini yukarı tutuyor. Kendi bacasının karesini görünce “benim bacam” demişti; şimdi ona bir yabancı yollamış gibi bakıyor.', 'm6_bekci_acti'],
      [N, 'Aşağıda bekçi hâlâ söyleniyor: “Sigorta yok. Düşerseniz Nermin Hanım’ın defterine yazarım.” Feneri yine de yukarı tutuyor.', 'm6_bekci_kizgin'],
      [N, 'Deniz bir basamak aşağıdan geliyor ve elini bileğine koyuyor; tutmak için değil, düşersen orada olmak için. Haritacılar yüksekten korkmaz derler, ama Deniz’in eli terli.', 'cati_deniz'],
      [N, 'Toprak makinesini sırtına çevirmiş, arkandan geliyor ve bir fotoğrafçının pozlamayı sayması gibi basamakları fısıltıyla sayıyor: on iki, on üç.', 'cati_toprak'],
      [N, 'Yalnız çıkıyorsun. Aşağıdan Deniz: “Sağ ayağını sola koy. Hayır, sağa; senin sağına.” Toprak: “Bakma aşağı. Yukarı bak, kadraj yukarıda.” İkisi aynı anda. Şefsiz orkestra.', 'cati_yalniz'],
      [N, 'Çatıdasın: eski, yosun tutmuş kiremitler ve üstlerine ince bir ışık seren ay. Sahil yolunun lambaları aşağıda bir kolye gibi duruyor; Boğaz kara ve parlak.'],
      [N, 'Rüzgâr burada sert, saçın gözüne giriyor. Yosun kaygan, dizlerinin üstünde ilerliyorsun. Bir kiremit kayıyor, aşağıdan teyzen: “Yavrum!”'],
      [N, 'Baca çatının ucunda: eğri, tuğladan, bir dişi eksik. Ağzında bir yuva: dallar, iplikler, bir şerit, bir şişe kapağı, bir çocuk tokası. Martılar şehrin kaybettiklerini toplar.'],
      [N, 'Yuvanın kenarında lacivert, ipek bir kumaş parçası daha var: bir kravatın ucu. Düğün gecesi Deniz’in omzundan uçup giden kravat; martı bu düğünden ne bulduysa almış.'],
      [N, 'Kravatın ucunu çektiğinde yuvanın içinden taş gibi yarım bir simit çıkıyor. Martı simidi yememiş, saklamış; bir hatıra gibi, ya da bir pazarlık payı gibi.'],
      [N, 'Kiremitlerin üstünde, bacanın dibinde beyaz, nemli bir şey parlıyor: katlanmış bir peçete, bir kuğu. Boynu hafifçe eğri, gagası düzeltilmiş; gecenin çiyini emmiş, kenarları yumuşamış.'],
      [N, 'Kuğuyu alıyorsun; burada ne arıyor bir peçete kuğu? Yuvanın içinde değil, dışında, bacanın dibinde; sanki biri bir fotoğraf çekmek için eğilirken cebinden kaymış gibi duruyor.'],
      [N, 'Martı Hesabı yuvayı buradan, bu kiremidin üstünden çekmiş olmalı; açı tutuyor. Biri bu çatıya senden önce çıktı ve bir kuğu bıraktı.'],
      [N, 'Kuğuyu cebine koyuyorsun ve ıslaklığı kumaşın ardından küçük bir soğukluk bırakıyor. Masa 7 Kulübü’nde kalbin içindeki kuğu aklına geliyor; kuğular bu şehirde her yerde.'],
      [N, 'Yuvanın ortasında, dalların arasına gömülmüş, kapağı kapalı lacivert kadife bir kutu var; kadifenin üstünde martının gagasının izleri. Kutuyu alıyorsun; ağır. Açıyorsun.'],
      [N, 'İki yüzük: altın, sade, ince; içlerinde kazınmış iki harf ve bir tarih, Ezgi’nin ve Bora’nın. Ay ışığında bir an parlıyor, sonra kutunun karanlığına geri çekiliyorlar.'],
      [N, 'Aşağıdan, salondan bir alkış sesi geliyor ve fener sallanıyor. Teyzen “Buldu! Yavrum buldu!” diye bağırıyor, bekçi “Kiremit!” diye; kimse bekçiye kulak vermiyor.'],
      [N, 'Yüzükler avucunda, kutunun kadifesi bir martının göğsünün sıcaklığıyla ılık. Bu yüzükler artık bir sözün anahtarı, Deniz’in sözünün; bunları kim taşıyacak?']],
      delil: 'cati_kugu',
      ipucu: 'Yüzükler bulundu. Ama tören yirmi gün sonra. O güne kadar onları kim taşırsa, martıya karşı da o duracak.',
      choices: [
        { t: 'Kutuyu kapatıp kendi cebine koy', to: 'm6', set: 'yuzuk_sen', adim: 'm6_yan.yuzuk', guven: { nermin: +1 } },
        { t: 'Kutuyu Deniz’e uzat: “Sen kaybettin, sen taşı. Bu sefer kaybetmeyeceksin.”', to: 'm6', set: 'yuzuk_deniz', adim: 'm6_yan.yuzuk', guven: { deniz: +1 } },
        { t: 'Yüzükleri kutudan çıkar, ikisini ayrı ceplere koy: “Martı bir kutuyu kapar. İki cebi kapamaz.”', to: 'm6', set: 'yuzuk_cebe', adim: 'm6_yan.yuzuk', guven: { toprak: +1 } }] },

    m6: { set: 'bahce', mood: K, son: true, on: ['deniz', 'toprak'], lines: [
      [N, 'Kutuyu kapatıp cebine koyuyorsun ve üstüne hafifçe, iki kez vuruyorsun; Deniz’in nişanda peçeteyi cebine koyduğu gibi.', 'yuzuk_sen'],
      [N, 'Kutuyu Deniz’e uzatıyorsun; Deniz bakıyor, sonra iki eliyle alıp göğüs cebine, peçetenin yanına koyuyor. “Bu sefer kaybetmeyeceğim” diyor ve sesi titremiyor.', 'yuzuk_deniz'],
      [N, 'Yüzükleri kutudan çıkarıp iki ayrı cebe koyuyor, boş kutuyu Toprak’a veriyorsun. Toprak kutuya bakıp gülüyor: “Yem. Martıya bir yem. İyi düşünce.”', 'yuzuk_cebe'],
      [N, 'Demir merdiven inliyor; bekçinin uyarısına rağmen Deniz ve Toprak da yukarıda. Üç kişi bir çatıda. Bir kiremit çatırdıyor. Kimse kıpırdamıyor.'],
      [N, 'Deniz bacanın yanında duruyor ve ay ışığında yüzünde bir şey değişiyor: yüzükler bulundu, sözün koşulu doldu. Elini göğüs cebine götürüp peçeteyi çıkarıyor.'],
      ['deniz', 'Yüzükler bulununca okuyacağım demiştim. Haritacı sözü. Buldun. Burada okuyabilirim. Çatı, ay, Boğaz. Daha iyi bir yer yok haritada.'],
      [N, 'Peçeteyi kat kat açıyor; bir ay boyunca her gün başka bir cebe girmiş, kenarları kumaş gibi yumuşamış. Başparmağı hâlâ en alttaki satırın üstünde.'],
      [N, 'Toprak kiremitlerin kenarına kadar bir adım geri çekiliyor ve makinesine uzanmıyor; bu kareyi çekmeyeceğini yüzünden okuyorsun. Ama gözlerini de kaçırmıyor.'],
      ['deniz', 'Madde 4. Eğer biri...'],
      [N, 'Rüzgâr esiyor; Boğaz’dan gelen, insanın ensesine yapışan, kına gecesinde bakkal yokuşunda esen o rüzgâr. Bir anda, hiç uyarmadan.'],
      [N, 'Peçete Deniz’in parmaklarının arasından kayıp bir an havada asılı kalıyor; beyaz, küçük, bir kuğunun kanadı gibi. Deniz uzanıyor ve parmaklarının ucu kenarına değiyor.'],
      [N, 'Ve karanlığın içinden gri bir kanat, sarı bir göz çıkıyor: yuvasına dönen martı. Peçeteyi havada, gagasıyla, bir simit kapar gibi kapıyor.'],
      [N, 'Martı çatının üstünde, ay ışığında bir tur atıyor; gagasında Madde 4. Sonra Boğaz’ın karanlığına doğru süzülüp gidiyor.'],
      [N, 'Deniz’in ağzından bir kelime değil, bir ses çıkıyor; bir çocuğun vapuru kaçırdığında çıkardığı ses. Yedi yaşında, bir iskelede, elinde bir harita; Saadet Hanım’ın anlattığı çocuk.'],
      [N, 'Deniz çatının kenarında, eli hâlâ uzanmış, kıpırdamıyor. Toprak düşmesin diye bileğinden tutmuş ve Deniz bunu fark etmiyor bile.'],
      ['deniz', 'Bir ay. Her gün başka bir cep. Bir kere bile kaybetmedim. Hayatımda kaybetmediğim tek şeydi.'],
      [N, 'Aşağıdan teyzen: “Ne oldu? Ne uçtu? Yavrum, cevap ver!” Mimar: “Bir peçete uçtu.” Dişçi: “Yüzükler mi?” Ceren kimseye duyurmadan: “Madde 4.”'],
      [N, 'Sesi bir fısıltı. Elini indiriyor ve Toprak bileğini bırakıyor; üçünüz çatıda, bir yuvanın yanında, ellerinizde yüzükler ve hiçbir şey.'],
      [N, 'Bir aydır aradığınız yüzükler avucunda ya da bir cepte. Bir sözü açacak anahtar. Ama kilit şimdi bir martının gagasında, Boğaz’ın üstünde.'],
      ['toprak', 'Martılar yuvalarına döner. Bu da dönecek. Yirmi gün var. Ben her gün bu çatıya bakarım. Makineyle. Sen de bak, Deniz. Haritayla.'],
      [N, 'Cebindeki telefon titriyor, aşağıda salonda teyzeninki de. Sahil yolundan geçen bir arabanın farları bacanın üstünden kayıp gidiyor.'],
      [N, 'Bir fotoğraf: bu çatı, bir dakika önce. Üç kişi, bir baca, havada beyaz bir peçete ve bir martı. Aşağıdan, sahil yolundan çekilmiş. Sol üst köşede, ayın yanında ince bir çizgi.'],
      [N, 'Altında bir cümle: “Madde 4 artık bir martıda. Yirmi gün.”'],
      [N, 'Toprak fotoğrafa uzun uzun bakıyor, sonra telefonunu kapatıp sana dönüyor. “İyi kare” diyor, sesinde ne hayranlık var ne öfke; “aşağıdaydı, biz yukarıdayken. Bütün bu süre boyunca.”'],
      [N, 'Kiremitlerin kenarından aşağı bakıyorsun; sahil yolu boş: bir lamba, bir bank, bir çöp kutusu. Bankın üstünde katlanmış, beyaz, küçük bir şey rüzgârda kıpırdıyor; bir kuğu mu?']],
      gelecek: 'Gelecek bölüm: Kırmızı Işık. Toprak otoportresini çekmeye çalışıyor, Deniz Madde 4’ü hatırlamıyor, Nermin Teyze’nin kapısını nikâh memuru Hilmi Bey çalıyor.' }
  }
};
