import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Sezonluk dizi · Bölüm 7: "Noterden Gelen Zarf"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/MASLAK_KANON.md
// Mekânlar: apartman (kapı önü, Cevdet Bey), avukat_burosu (Nermin Tok), resmi_daire (Çağlayan, Arabuluculuk Bürosu), ev.
// KARAKTERLER: cevdet, deniz, nermin, kerem, burcu, levent, eda (telefonda).
// Okunan önceki bayraklar: dosya_mail / dosya_foto / dosya_yok, ilan_alinti, delil_ilan, delil_prim, delil_kayit, delil_iptal, delil_soru_maili,
//   sarp_risk, sarp_guven, sarp_etik, sarp_yapma, sarp_kaydet, murat_kart, murat_sinir, cevdet_bilir, para_iste / geri_don / ortaya_cikar,
//   mail_ima, hakan_ret, eda_acikla / eda_kapat, secim_kafe, kafe_rakam.
// Bu bölümün bayrakları:
//   cevdet_ihtar / cevdet_kapat / deniz_oku    zarf kapıda
//   mail_sil / mail_teslim / foto_teslim / foto_tut / ihtar_cevap / ihtar_sessiz   ihtarnameye karşı (dosya bayrağına göre)
//   koz_sakla / koz_ilan / koz_hepsi           ilk toplantıda ne gösterilecek
//   sayi_sor / hakan_nerede / sessiz_masa      masada ilk söz
//   ikinci_toplanti / alti_maas / teklif_dinle masanın sonu
//   burcu_bask / burcu_insan / burcu_nermin    koridorda Burcu (burcu_*: listenin sonradan eklendiğini Burcu söyledi)
//   deniz_dur / deniz_yuru                     akşam Deniz'le
//   kapanis_dis / kapanis_uzak / kapanis_etik  30 Kasım planı

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g7soguk (adliyede çay makinesi); görev m7_masa, yan m7_yan.
//   g0'da 6. bölümün g6_cevdet_gece'si anılır. g7sira (sıra): ihtarnamenin kâğıtlarından kronoloji -> g7_kronoloji / g7_kronoloji_yok (g4'te Nermin'in dosyasında)
//   g7ara (ara): salı akşamı çanta (ihtarname kopyası, nane şekeri, şarj) -> g7_hazir / g7_daginik (g3'te X-ray kuyruğunda)
//   g5 süreli karar (varsayılan burcu_insan). g7kanit (kanıt): Deniz'in duvarındaki "imza" boşluğu -> g7_imza / g7_imza_yok (g6c ve g7'de anılır)
//   g6 ikiye bölündü (g6c: Bodrum konuşması). g7'deki Eda cevapları anlatıcıya alındı (telefon ekranı yok).
export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Sarp kravatsız geldi. Hakan Bey’in prim tablosunun ekran görüntüsünü aldın.', 'sarp_guven'],
    ['Sarp prim tablosunu gösterdi. Ona telefonunu ters çevirttin.', 'sarp_supheli'],
    ['Sarp’a tabloyu Hollanda’daki etik hattına göndermesini söyledin.', 'sarp_etik'],
    ['Cevdet Bey’in oğlu Murat salonu ölçtü. Nişanlısı sordu: “Siz ne zaman çıkıyorsunuz?”'],
    ['Deniz duvarın ortasına bir not yapıştırdı: “30 Kasım.”', 'm6_duvar'],
    ['Gece anahtarı Cevdet Bey’den aldın. Pijamayla verdi.', 'g6_cevdet_gece']],
  gorevler: [
    { id: 'm7_masa', ad: 'İlk masaya eli dolu otur', alt: 'Noterden zarf geldi, çarşamba arabulucu var. Hazırlıksız oturma.',
      adimlar: [{ id: 'zarf', ad: 'Zarfı kimle açacağını seç' }, { id: 'sira', ad: 'İhtarnamenin kronolojisini çıkar' }, { id: 'canta', ad: 'Salı akşamı çantanı hazırla' }, { id: 'burcu', ad: 'Burcu Hanım’ı kaçırma' }], gerek: 3,
      odul: { set: 'm7_masa', not: 'Nermin Hanım dosyasının kapağına küçük bir artı koydu. Kırmızı kalemle.' } },
    { id: 'm7_yan', ad: 'Evdekiler', yan: true, alt: 'Deniz’in bir haberi var. Eda gece yazacak.',
      adimlar: [{ id: 'deniz', ad: 'Deniz’in Bodrum’unu dinle' }, { id: 'eda', ad: 'Eda’ya otuz Kasım için bir cevap ver' }],
      odul: { not: 'Buzdolabının kapağına iki mıknatıs daha geldi. Biri Bodrum’dan, biri hiçbir yerden.' } }],
  nodes: {
    g7soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Bir çay makinesi bozuk parayı yutuyor. Hiçbir şey vermiyor.'],
      [N, 'Bir kadın makineye vuruyor. Önce hafif, sonra sert. Kolundaki saat camına çarpıyor.'],
      [N, 'Plastik bir bardağın arkasından fısıldıyor: “Senin adın yoktu.”'],
      [N, 'O fısıltıya iki gün var. Önce kapına bir noter zarfı gelecek.']],
      next: 'g0' },

    g0: { set: 'apartman', bolum: 'Bölüm 7 · Noterden Gelen Zarf', on: ['cevdet', 'deniz'], lines: [
      [N, 'Pazartesi, sabah dokuz. Kapının önünde, terlikle, bir noter zarfını yırtıyorsun. Cevdet Bey bir basamak aşağıda. Deniz arkanda. İki kişi zarfın içine bakıyor.'],
      [N, 'İçinden üç sayfa çıkıyor. Kalın kâğıt. Başlık büyük ve kalın: “İHTARNAME.” Altında: “Keşideci: Netra Ödeme Sistemleri A.Ş. Vekili: Av. Kerem Sayın. Muhatap: {ad}.”'],
      [N, 'Muhatap. Altı yıl çalışan, makro yazan, kaktüs besleyen biri, bugün bir muhatap.'],
      [N, 'İlk paragraf: “Müvekkil şirketten 02.11 tarihinde ayrılan muhatabın, ayrılış günü şirkete ait gizli ticari bilgileri kişisel e-posta adresine aktardığı bilgi güvenliği kayıtlarıyla tespit edilmiştir.”', 'dosya_mail'],
      [N, 'Tespit edilmiştir. Sunucu söylemişti. Burcu Hanım söylemişti. Hakan Bey vapurda söylemişti. Şimdi bir noter söylüyor. Bir şey kaç kişi söyleyince gerçek olur? Dört.', 'dosya_mail'],
      [N, 'İlk paragraf: “Müvekkil şirketten 02.11 tarihinde ayrılan muhatabın, şirkete ait gizli ticari bilgileri elinde bulundurduğu yönünde ciddi şüpheler mevcuttur.”', '!dosya_mail'],
      [N, 'Ciddi şüpheler. Tespit değil, şüphe. Kimse bir kayıt göstermiyor. Telefondaki fotoğrafları kimse bilmiyor. Ya da biliyorlar mı? Biri seni ekranın önünde görmüş müydü? Hatice Abla gülümsemişti sadece.', 'dosya_foto'],
      [N, 'Ciddi şüpheler. Hiçbir şey almadın. Laptopu kapattın, çıktın. Şüphe, tamamen boş bir kutuya yazılmış bir etiket.', 'dosya_yok'],
      [N, 'İkinci paragraf: “Ayrıca muhatabın sosyal medya hesabından müvekkil şirketi küçük düşürücü ve itibarını zedeleyici paylaşımlarda bulunduğu görülmüştür.”', 'ilan_alinti'],
      [N, 'İlanı alıntılamıştın. “Kaldırılan pozisyon dirildi.” Otuz bir beğeni. Bir de Netra Hukuk görüntülemişti. Şimdi o otuz bir beğeni bir ihtarnamenin ikinci paragrafı.', 'ilan_alinti'],
      [N, 'Son paragraf: “Muhatabın yedi gün içinde söz konusu bilgileri iade ve imha etmesi, aksi halde her türlü hukuki ve cezai yola başvurulacağı ihtar olunur.” Altında, küçük harfle: “Müvekkilin 16 Kasım tarihli teklifi ayrıca hatırlatılır.”'],
      [N, 'Hem tehdit, hem teklif. Bir elinde sopa, bir elinde havuç. Aynı kâğıtta. Kerem Sayın verimli bir avukat.'],
      ['cevdet', 'Ne yazıyor? Kötü bir şey mi? Ben kırk yıl öğretmenlik yaptım, bir kere bile noterden kâğıt almadım. Bir kere veliden ihtar aldım, o da notla ilgiliydi.'],
      [N, 'Cevdet Bey’in sırtında cuma gecesinin hırkası. Pijamalı yedek anahtar aranızda bir sır gibi duruyor. Kimse anmıyor.', 'g6_cevdet_gece'],
      [N, 'Cevdet Bey merakla bakıyor. Deniz arkanda nefesini tutuyor. Bir apartman merdiveni, iki meraklı, bir kâğıt. Bu kâğıdın ne olduğunu kime, nasıl söyleyeceksin?']],
      ipucu: 'Bir ev sahibine söylenen “noter” kelimesi nisanda bir kira sözleşmesine dönüşür. Ama sır olarak taşınan bir zarf da ağırdır.',
      choices: [
        { t: '“Eski şirketim beni korkutmaya çalışıyor, Cevdet Bey. Avukatım halledecek.”', to: 'g0b', set: 'cevdet_ihtar', adim: 'm7_masa.zarf' },
        { t: '“Banka işi. Önemli değil. Teşekkürler.” Kapıyı kapat.', to: 'g0b', set: 'cevdet_kapat', adim: 'm7_masa.zarf' },
        { t: 'Zarfı Deniz’e ver: “Sen oku. Ben okuyamıyorum.”', to: 'g0b', set: 'deniz_oku', guven: { deniz: +1 }, adim: 'm7_masa.zarf' }] },

    g0b: { set: 'apartman', on: ['cevdet', 'deniz'], lines: [
      [N, 'Cevdet Bey gözlüğünü indiriyor. Bir süre bakıyor. Sonra başını sallıyor. “Korkutmak” diyor. “Korkutan korkmuştur. Fizikte de öyle. Etki tepki.”', 'cevdet_ihtar'],
      ['cevdet', 'Bir şey söyleyeyim mi? Benim bir öğrencim avukat oldu. Şimdi büyük bir büroda. Lazım olursa ararım. Bana borcu var, lisede kopya çekerken yakalamıştım, kimseye söylememiştim.', 'cevdet_ihtar'],
      [N, 'Cevdet Bey “banka” kelimesini tartıyor. Noter mührüne bakıyor. “Banka” diyor, “peki.” Merdivenden iniyor ama yavaş. Her basamakta bir kere duruyor. Fizik öğretmeni inanmadığı bir deney sonucunu tekrar etmek ister.', 'cevdet_kapat'],
      [N, 'Kapıyı kapatıyorsun. İçeride Deniz kollarını kavuşturmuş. “Banka mı?” diyor. “Bu evde artık yarım cümle yoktu.” Haklı. Bir kapıyı kapatmak, bir yalanı da kapatmak değil.', 'cevdet_kapat'],
      [N, 'Deniz kâğıdı alıyor. Okuyor. Yüksek sesle değil, içinden. Ama dudakları kıpırdıyor. İç mimarlar teknik şartname okur gibi okur: her kelimeyi bir malzeme gibi tartar.', 'deniz_oku'],
      ['deniz', 'Tamam. Üç şey istiyorlar. Bilgileri geri ver, paylaşımı sil, teklifi kabul et. Üçü de aynı şey aslında: sus. Bunu tek cümleyle yazsalar ya. Üç sayfa harcamışlar.', 'deniz_oku'],
      [N, 'Cevdet Bey Deniz’in sesini duyup gülümsüyor. “Kız akıllı” diyor sana. “Sen dinle onu.” Sonra merdivenden iniyor, sulama kabını unutmuş, geri dönüp alıyor.', 'deniz_oku'],
      [N, 'Telefonu alıp Nermin Hanım’a yazıyorsun: “İhtarname geldi.” Cevap bir dakikada: “Biliyorum. Bana da bir kopyası geldi. Saat onda büroya gel. Kahvaltını yap. Aç karnına ihtarname okunmaz.”'],
      [N, 'Deniz kâğıtları zarfa geri koyuyor. Sonra zarfı duvardaki yapışkan notların yanına bantlıyor. Duvara. Kanıt duvarına. “Bu da bir kanıt” diyor. “Onların korktuğunun kanıtı.”'],
      [N, 'Metrobüs. Zincirlikuyu’da değil, Mecidiyeköy’de iniyorsun bu sefer. Şişli’ye yürüyorsun. Maslak’a bakmadan geçiyorsun. İlk defa bir sabah Maslak yönünde değil, başka bir yöne gidiyorsun.']],
      next: 'g1' },

    g1: { set: 'avukat_burosu', on: ['nermin'], lines: [
      [N, 'Şişli. Kafesli asansör. Beşinci kat. Nane kokusu. Nermin Hanım’ın masasında ihtarnamenin kopyası, kenarlarında kırmızı kalemle notlar. Bir öğretmen kompozisyon okumuş gibi.'],
      ['nermin', 'Otur. Nane şekeri. Al iki tane. Bugün iki tane lazım.'],
      ['nermin', 'Kerem Sayın. Biliyorum onu. Genç, kibar, iyi okulda okumuş. Babası büyük bir büronun sahibi. Ama kendisi babasından daha tehlikeli. Babası bağırır. Kerem gülümser.'],
      [N, 'Nermin Hanım ihtarnameyi masaya vuruyor. Hafifçe. Kâğıt bir ses çıkarıyor, “şap” gibi. İK’nın zarfı “şşş” demişti. Avukatın kâğıdı “şap” diyor.'],
      ['nermin', 'Şimdi. Kişisel mailine attığın dosya. Bu gerçek. Bu kayıtlı. Bunu inkâr edemeyiz. Edersek daha kötü olur. Peki ne yapacağız?', 'dosya_mail'],
      ['nermin', 'Sakın silme. Silersen “delil karartma” derler. Bana ver, ben tutanakla “iade ve imha” yaparım. Ama içeriğini bilirim. İçeriği ben bildikten sonra, kâğıt nerede olursa olsun.', 'dosya_mail'],
      [N, 'Nermin Hanım bunu söylerken bir an gözlerini kısıyor. Bir avukatın gözünde bir oyun. Kâğıdı geri vereceksin ama bildiğini geri vermeyeceksin.', 'dosya_mail'],
      ['nermin', 'Fotoğraflar. Telefonunda. Kimse bilmiyor. Şüphe diyorlar, tespit demiyorlar. Bu fotoğraflar senin hafızan gibi. Ama hafıza mahkemede biraz zayıf, fotoğraf güçlü. Ne yapacağız?', 'dosya_foto'],
      [N, 'Nermin Hanım ekranına bakıyor. Bir dosya açık: “Kerem Sayın’ın kazandığı davalar.” Uzun bir liste. Nermin Hanım rakibini çalışmış.', 'dosya_foto'],
      ['nermin', 'Hiçbir şey almadın. Güzel. Temizsin. O zaman bu ihtarname bir blöf. Blöfe ne yapılır? Ya “gör” dersin ya “çekil.” Poker oynar mısın? Oynamazsın, belli. Ben oynarım.', 'dosya_yok'],
      ['nermin', 'Paylaşım kısmı da var. İlan alıntısı. Hakaret yok, küfür yok, sadece alay. Alay suç değil. Ama gereksiz. Silmeni önermem, silersen kabul etmiş olursun. Bırak öyle dursun. Bir daha yapma.', 'ilan_alinti'],
      ['nermin', 'Bir şey daha söyleyeyim. Bu tür ihtarnameler şablondur. Kerem’in bürosunda bir klasör vardır, “Ayrılan çalışan, korkut.” Adını değiştirir, tarihi değiştirir, gönderir. Senin için özel yazılmadı. Bu seni rahatlatsın.'],
      [N, 'Rahatlatıyor. Biraz. Bir şablona korkmak, özel bir tehdide korkmaktan daha az onur kırıcı. Bu da bir teselli. Garip bir teselli ama.'],
      [N, 'Nermin Hanım arkasına yaslanıyor. Penceredeki sardunya. Geçen hafta bir yaprak çıkarmıştı, bu hafta iki. Nermin Hanım sardunyasını da bir dava gibi takip ediyor.']],
      ipucu: 'Bir delilin değeri bazen elinde tutmakla değil, doğru ellere teslim etmekle artar.',
      choices: [
        { t: 'Maili sil. Hemen. Telefondan, buluttan, her yerden.', to: 'g2', set: 'mail_sil', if: 'dosya_mail' },
        { t: '“Size veriyorum. Tutanakla. Ne gerekiyorsa.”', to: 'g2', set: 'mail_teslim', if: 'dosya_mail' },
        { t: 'Fotoğrafları Nermin Hanım’a gönder, telefondan sil.', to: 'g2', set: 'foto_teslim', if: 'dosya_foto' },
        { t: 'Fotoğraflar telefonda kalsın. Kimseye verme.', to: 'g2', set: 'foto_tut', if: 'dosya_foto' },
        { t: '“Cevap yazalım. Hiçbir şey almadım, yazılı olarak.”', to: 'g2', set: 'ihtar_cevap', if: 'dosya_yok' },
        { t: '“Hiç cevap vermeyelim. Blöf onlarınsa, sessizlik bizim.”', to: 'g2', set: 'ihtar_sessiz', if: 'dosya_yok' }] },

    g2: { set: 'avukat_burosu', on: ['nermin'], lines: [
      [N, 'Maili siliyorsun. Telefon, bulut, çöp kutusu, çöp kutusunun çöp kutusu. Nermin Hanım nane şekerini çatırdatmayı bırakıyor. Sana bakıyor. Sessizlik çok uzun.', 'mail_sil'],
      ['nermin', 'Sana ne dedim? Silme dedim. Şimdi onlar “dosyayı aldı, ihtardan sonra sildi” diyecekler. Sildiğin şeyin bir kopyası onların sunucusunda zaten. Seninki gitti, onlarınki duruyor. Tebrikler, kendi delilini yok ettin.', 'mail_sil'],
      [N, 'Nermin Hanım bir nane şekeri daha alıyor. İki tane. Sonra bir tane daha. Bu odada nane şekeri sayısı bir öfke ölçeği.', 'mail_sil'],
      [N, 'Telefonunu Nermin Hanım’a veriyorsun. Nermin Hanım maili açıyor, okuyor, yazdırıyor. Sonra bir tutanak hazırlıyor: “Müvekkilin elindeki belge vekiline teslim edilmiş, kişisel hesaptan silinmiştir.” İmzalıyorsun.', 'mail_teslim'],
      ['nermin', 'Tamam. Şimdi temizsin ve ben biliyorum. Bu en iyi kombinasyon. Kerem bunu bilmiyor. Bilmediği şeyden korkar. Bırak korksun.', 'mail_teslim'],
      [N, 'Fotoğrafları gönderiyorsun. Nermin Hanım bilgisayarında açıyor, büyütüyor. Eğri ama okunuyor. “İyi çekmişsin” diyor. “Titrek ama dürüst.” Sonra telefonundan siliyorsun. Nermin Hanım’ın bilgisayarında kalıyor.', 'foto_teslim'],
      [N, 'Fotoğraflar telefonunda kalıyor. Nermin Hanım bir şey demiyor. Sadece “bir gün lazım olursa” diyor, “bana sormadan kimseye gösterme.” Telefonun cebinde biraz daha ağır.', 'foto_tut'],
      [N, 'Nermin Hanım tek sayfalık bir cevap yazıyor. Üç cümle. “Müvekkilim hiçbir şirket bilgisini almamıştır. İddia ispat edilmelidir. Arabuluculuk sürecinde görüşmek üzere.” Bitti. Kerem üç sayfa yazdı, Nermin Hanım üç cümle.', 'ihtar_cevap'],
      ['nermin', 'Sessizlik. Güzel. Bazen en iyi cevap hiç cevap vermemek. Kerem bekleyecek. Bekledikçe düşünecek. Düşündükçe korkacak. Genç avukatlar sessizlikten korkar.', 'ihtar_sessiz'],
      [N, 'Nermin Hanım saatine bakıyor. Arabuluculuk toplantısı çarşamba, saat ikide. Çağlayan. Arabulucu Levent Ekinci. “Tanırım” diyor. “Eski avukat. Çay sever. Kızmaz. Çok iyi dinler. Kızmayan arabulucu tehlikelidir, her şeyi hatırlar.”'],
      ['nermin', 'İlk toplantıda karar vermemiz lazım. Elimizdeki kartlardan hangisini göstereceğiz? Hepsini göstersek, bir sonraki toplantıya bir şey kalmaz. Hiçbirini göstermezsek, ciddiye almazlar.'],
      [N, 'Elindeki kartları düşünüyorsun. Deniz’in duvarındaki yapışkan notlar. Turuncu, sarı, pembe.'],
      [N, 'İlan. Aynı pozisyon, iki gün sonra. Nermin Hanım’ın en sevdiği kart.', 'delil_ilan'],
      [N, 'Prim tablosu. Sarp’ın ekranından. Pembe not.', 'delil_prim'],
      [N, 'Vapur kaydı. Yirmi dört dakika. “Büyütürsen ben de büyütürüm.”', 'delil_kayit'],
      [N, 'İptal listesi. Kırk birin otuz sekizi. Bir de eylül maili, gülen yüzlü.', 'delil_iptal']],
      ipucu: 'İlk toplantıda gösterdiğin kart, ikinci toplantıda karşı tarafın hazırlanacağı karttır.',
      choices: [
        { t: '“Hiçbir şey göstermeyelim. Dinleyelim. Ne istediklerini görelim.”', to: 'g7sira', set: 'koz_sakla' },
        { t: '“Sadece ilanı gösterelim. Yeniden yapılanma yalanını yıkalım. Gerisi kalsın.”', to: 'g7sira', set: 'koz_ilan' },
        { t: '“Hepsini koyalım. Bir kerede. Korksunlar.”', to: 'g7sira', set: 'koz_hepsi' }] },

    g2b: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Salı gecesi. Toplantıdan önceki gece. Dolabın önündesin. Deniz yatağın üstünde oturmuş, sana kıyafet seçtiriyor. Bir iç mimar için bir arabuluculuk toplantısı bir sunumdur. Sunumun da bir dekoru olur.'],
      ['deniz', 'Takım elbise değil. Takım elbise onların kıyafeti. Sen onlardan biri değilsin artık. Ama eşofman da değil. Lacivert kazak. Altına gömlek. Yakası görünsün. Ciddi ama özgür.'],
      [N, 'Lacivert kazak. Annenin iki yıl önce ördüğü. Kolları biraz uzun. Annen her şeyi biraz uzun örer, “büyürsün” diye. Otuz yaşındasın, hâlâ büyüyeceğine inanıyor.'],
      [N, 'Telefonun titriyor. Annen. Saat dokuz buçuk, haberlerden sonra, normalden geç. “Yarın mahkeme mi var?” diye yazmış. “Mahkeme değil anne, arabulucu” yazıyorsun. Cevap: “Aynı şey. Allah yardımcın olsun. Bileziği düşündün mü?”', 'anne_bilir'],
      [N, 'Telefonun titriyor. Annen. “Nasılsın, iş nasıl?” Annen hâlâ bilmiyor. Ya da biliyor ve soruyor. Annenin sorularının yarısı bilgi toplamak, yarısı bilgi vermek içindir. Bunun hangisi olduğunu hiç bilemezsin.', '!anne_bilir'],
      [N, 'Bir mesaj daha. Yusuf. “Hocam yarın büyük gün di mi. Kafe senin için yarın sabah yedide açık, bedava çay. Bir de dayım aradı. İki hafta doluyor. Zincirci yine aramış. Ama sen önce yarını hallet.”', 'kafe_bekle'],
      [N, 'Bir mesaj daha. Yusuf. Bir Excel dosyası. “Hocam dayımın defterini fotoğrafladım, sen Excel’e dök dedin ya. Yirmi yıllık ciro. Bir sayfası kahve lekeli, o sayfa en iyi aydı.”', 'kafe_rakam'],
      [N, 'Bir mesaj daha. Yusuf. “Hocam yarın kolay gelsin. Ben buradayım. Kafe de burada. Şimdilik.” Şimdilik. Yusuf bu kelimeyi hiç kullanmazdı.', 'kafe_hayir'],
      [N, 'Bir mesaj daha. Sarp. Kısa. “Yarın arabuluculuk değil mi. Hakan Bey bugün çok gergindi. Kerem Bey’le iki saat telefonda. Bol şans. Gerçekten.”', 'sarp_affet'],
      [N, 'Deniz yatağa uzanıyor, tavana bakıyor. “Biliyor musun” diyor, “ilk defa senin işini anlıyorum. Altı yıl ne yaptığını hiç tam anlamamıştım. Excel, rapor, makro. Şimdi anlıyorum. Sen rakamların doğru olmasını istiyordun. O kadar.”'],
      [N, 'O kadar. Altı yıl, bir kutu, bir ihtarname ve bir arabulucu. Hepsi rakamların doğru olmasını istediğin için. Deniz bunu tek cümleyle söyledi. Kerem Sayın üç sayfada söyleyemezdi.'],
      [N, 'Işığı kapatıyorsun. Deniz’in nefesi yavaşlıyor. Senin kalbin hızlanıyor. Yarın saat ikide bir masada oturacaksın ve karşında, bir dosyanın arkasında, gülümseyen biri olacak.']],
      next: 'g3' },

    g3: { set: 'resmi_daire', on: ['nermin', 'levent', 'kerem', 'burcu'], lines: [
      [N, 'Çarşamba. Çağlayan Adliyesi. Bina devasa. Cam, beton, kuyruk. Girişte X-ray cihazı. Kemerini çıkarıyorsun, telefonunu sepete koyuyorsun, anahtarlarını. Bir havalimanı gibi, ama kimse tatile gitmiyor.'],
      [N, 'Ceketinin cebinden nane şekeri çıkıyor, X-ray bandında yuvarlanıyor. Görevli bir tanesini alıyor. “Ceza” diyor, ağzına atıyor.', 'g7_hazir'],
      [N, 'Telefonun yüzde on dört. Şarj aleti evde, kanepenin kolunda. Deniz’den mesaj: “Kopya da masada kaldı. Koşma. Nermin Hanım’da var.”', 'g7_daginik'],
      [N, 'Önündeki adam bir dosyayı X-ray’e sokuyor. Dosya kalın. Adamın yüzü dosyadan daha yorgun. Arkandaki kadın telefonda ağlıyor, “boşanma değil anne, nafaka” diyor. Adliye, şehrin bütün dertlerinin aynı kuyrukta beklediği yer.'],
      [N, 'Arabuluculuk bürosu. Uzun bir koridor. Kapılar numaralı. Önlerinde plastik sandalyeler. Her sandalyede bir hikâye. Biri kira, biri miras, biri işten çıkarma. Senin gibi.'],
      [N, 'Nermin Hanım’ın topukları koridorda tak tak ses çıkarıyor. Siyah ceket, gri saç, elinde tek bir dosya. İnce. Kerem Sayın’ınki kalındır, bilirsin. Nermin Hanım ince dosyayı sever. “Kalın dosya, korkak avukat” der.'],
      [N, 'Sandalyede yanına bir adam oturuyor. Altmış yaşlarında, elinde bir poşet. Bir tekstil fabrikasında yirmi iki yıl çalışmış. Fabrika kapanmış. Tazminat ödenmemiş. “Üç yıldır bekliyorum” diyor, sormadan. “Sen ne kadardır?” “Üç hafta” diyorsun. Adam gülüyor. “Daha bebeksin.”'],
      [N, 'Adam poşetten bir simit çıkarıp yarısını sana uzatıyor. Kuru, dünden kalma. Alıyorsun. Adliye koridorunda paylaşılan bir simit. Hakan Bey’in vapurdaki susamlı simidinden daha sıcak.'],
      [N, 'Oda dört. Küçük. Bir yuvarlak masa, altı sandalye, bir de köşede su ısıtıcısı ve bir kutu çay poşeti. Duvarda bir saat, doğru zamanda. Sıfırıncı Kat’ın saatinin tam tersi.'],
      [N, 'Arabulucu Levent Bey masanın başında. Altmış beş yaşlarında, beyaz bıyık, kalın çerçeveli gözlük. Önünde bir fincan çay, bir not defteri, bir kalem. Ayağa kalkıp elini sıkıyor. Sıcak bir el.'],
      ['levent', 'Hoş geldiniz. Çay? Ben yaptım. Buradaki makine kötü. Ben kendi çayımı getiririm. Rize. Kardeşimin bahçesinden.'],
      [N, 'Nermin Hanım çayını alıyor, kokluyor, bir yudum alıyor. “Rize” diyor. “Ama dağ tarafı.” Levent Bey gülümsüyor. İki eski avukat, bir çay üzerinden birbirini tanıyor. Sen tam ortadasın, hiçbir şey anlamadan, bardağını iki elinle tutarak.'],
      [N, 'Kapı açılıyor. Kerem Sayın. Otuz beş yaşlarında, lacivert takım, ince kravat, saçları kusursuz. Kolunun altında kalın bir dosya. Gülümsüyor. Nermin Hanım’ın dediği gibi: gülümsüyor.'],
      [N, 'Arkasından Burcu Hanım. Elinde bir not defteri. Seni görünce gözlerini kaçırıyor. İki hafta önce sana peçete uzatan kadın, şimdi senin yüzüne bakamıyor.'],
      [N, 'Hakan Bey yok. Bir sandalye boş. Kerem Sayın bunu fark ettiğini görüyor ve gülümsemesi bir milim genişliyor.'],
      ['kerem', 'Hakan Bey bir müşteri toplantısında, kusura bakmayın. Şirketi ben ve Burcu Hanım temsil ediyoruz. Yetkimiz tam.'],
      ['levent', 'Peki. Başlayalım. Burada kimse hâkim değil. Ben de değilim. Ben sadece dinlerim ve çay doldururum. Anlaşırsanız ne âlâ. Anlaşamazsanız mahkeme var. Ama mahkeme uzun. Çay soğur.'],
      [N, 'Kerem Sayın dosyasını masaya koyuyor ama açmıyor. Kalın dosya, kapalı. Nermin Hanım’ın ince dosyası da kapalı. İki kapalı dosya, bir yuvarlak masa, dört bardak çay. Satranç başlamadan önceki tahta gibi.'],
      ['kerem', 'Şirketimiz, çalışana yasal tüm haklarını ödemiştir. Kıdem, ihbar, izin. Ayrıca iyi niyetle iki brüt maaş ek ödeme teklif etmiştir. Bu teklif hâlâ geçerlidir. Bunun dışında bir talep yerinde değildir.'],
      ['kerem', 'Ayrıca müvekkilimiz, şirket bilgilerinin korunması konusunda ciddi endişeler taşımaktadır. Bu konu, bu masadaki teklifin geçerliliğini de etkileyebilir. Bunu bilmenizi isteriz.'],
      [N, 'Kerem Sayın bunu söylerken sana değil, Nermin Hanım’a bakıyor. Nermin Hanım çayından bir yudum alıyor. “Güzel çay” diyor Levent Bey’e. Kerem’in cümlesine hiç cevap vermiyor.'],
      [N, 'Levent Bey sana dönüyor. “Siz bir şey söylemek ister misiniz?” Nermin Hanım masanın altından dizine hafifçe dokunuyor. İlk söz senin.']],
      ipucu: 'Masada ilk cümleyi söyleyen, oyunun kurallarını koyar. Ama bazen en güçlü ilk cümle bir sorudur.',
      choices: [
        { t: '“İki maaş. Peki altı yıl kaç maaş eder Kerem Bey?”', to: 'g4', set: 'sayi_sor' },
        { t: '“Hakan Bey neden burada değil? Kararı o verdi.”', to: 'g4', set: 'hakan_nerede' },
        { t: 'Bir şey söyleme. Nermin Hanım’a bak, başını salla.', to: 'g4', set: 'sessiz_masa' }] },

    g4: { set: 'resmi_daire', on: ['kerem', 'nermin', 'levent'], lines: [
      [N, 'Kerem Sayın gülümsüyor. “Yasal hesap belli” diyor. “Altı yıl, kıdem tazminatı. Biz bunun üstüne iyi niyet ekledik.” Levent Bey not alıyor. “Altı yıl kaç maaş eder” yazıyor. Senin cümleni.', 'sayi_sor'],
      [N, 'Kerem Sayın’ın gülümsemesi bir an kayıyor. “Hakan Bey’in kararla bir ilgisi yok” diyor. “Liste ana şirketten geldi.” Burcu Hanım not defterine bakıyor. Kalemi kıpırdamıyor.', 'hakan_nerede'],
      [N, 'Levent Bey “Liste ana şirketten” yazıyor. Altını çiziyor. Bir kere. Levent Bey’in altını çizdiği her şey bir gün sorulur.', 'hakan_nerede'],
      [N, 'Sessizsin. Nermin Hanım başını sallıyor, sana. Sonra Kerem Sayın’a dönüyor. Sessizlik masada bir sandalye gibi oturuyor. Kerem kıpırdanıyor. Genç avukatlar sessizlikten korkar. Nermin Hanım haklıymış.', 'sessiz_masa'],
      ['nermin', 'Şimdilik bir şey göstermeyeceğiz. Müvekkilim teklifi dinledi. Düşünecek. Bir sonraki toplantıda konuşuruz. Bir de... şirket bilgisi meselesi. Bir şey varsa gösterin, biz de bakalım.', 'koz_sakla'],
      [N, 'Kerem Sayın bir şey göstermiyor. Dosyası kalın ama açmıyor. Nermin Hanım’ın gözünde küçük bir parıltı. Blöfün kokusunu almış.', 'koz_sakla'],
      ['nermin', 'Bir şey göstereceğim. Pozisyon kaldırıldı, deniyor. İşte o pozisyonun ilanı. Fesihten iki gün sonra. Aynı unvan, aynı görev tanımı. Şirket hangi pozisyonu kaldırdı, Kerem Bey?', 'koz_ilan'],
      [N, 'Nermin Hanım ilanın çıktısını masaya koyuyor. Kerem Sayın kâğıda bakıyor. Bir saniye. Sonra Burcu Hanım’a. Burcu Hanım kâğıda bakmıyor. Biliyor. Asistanı ilanı açmıştı.', 'koz_ilan'],
      ['kerem', 'Bu... yeni bir yapıda yeni bir rol. Unvanları aynı olabilir ama içerik farklıdır. Bunu inceleyeceğiz.', 'koz_ilan'],
      [N, 'İçerik farklı. Görev tanımında “VBA makro bilgisi” yazıyor. Senin makron. Kelimesi kelimesine. Kerem Sayın bunu biliyor mu? Bilmiyor. Henüz.', 'koz_ilan'],
      ['nermin', 'Peki. Hepsini koyalım. Fesih yazısı. İlan. Ve bir şey daha, ki müvekkilim eylülde bir soru sordu. Bir usulsüzlük hakkında. Ve soru sorduktan yedi hafta sonra çıkarıldı.', 'koz_hepsi'],
      [N, 'Nermin Hanım dosyadan ne varsa çıkarıp masaya diziyor. İlan, varsa. Prim tablosu, varsa. Eylül maili, varsa. Kayıttan bir döküm, varsa. Kerem Sayın’ın yüzü bir saniye boş kalıyor. Sonra hızla gülümsemeyi geri takıyor.', 'koz_hepsi'],
      ['kerem', 'Bunlar... çok ilginç. Bu belgelerin nasıl elde edildiği de ayrıca ilginç. Bu bir işe iade görüşmesi, bir soruşturma değil. Ama not aldım. Müvekkilime ileteceğim.', 'koz_hepsi'],
      [N, 'Levent Bey bir şey yazmıyor, sadece dinliyor. Bir ara gözlüğünü çıkarıp siliyor. Gözlüğü silerken herkesin yüzüne bakıyor. Gözlüksüz bir arabulucu, gözlüklü olandan daha çok görür.'],
      [N, 'Kerem Sayın’ın telefonu titriyor. Bakıyor. Bir mesaj. Kalkıyor, “bir dakika” diyor, koridora çıkıyor. Kapı kapanıyor. Masada Levent Bey, Nermin Hanım, Burcu Hanım ve sen.'],
      [N, 'Kerem dönüyor. Oturuyor. Kravatını bir milim düzeltiyor. “Müvekkilim üç maaşa kadar çıkabileceğini söyledi” diyor. “Şirket bilgisi meselesi saklı kalmak kaydıyla.” Üç. Hakan Bey koridordan, telefonla, bir maaş daha eklemiş.'],
      [N, 'Nermin Hanım’ın dosyasının en üstünde senin kronolojin. Beş satır, beş tarih. Kerem Sayın kâğıdı ters okumaya çalışıyor.', 'g7_kronoloji'],
      [N, 'Nermin Hanım tarihleri ezberden söylüyor. Senin karaladığın kronoloji çantasında duruyor. Ezberi senin kâğıdından iyi.', 'g7_kronoloji_yok'],
      ['levent', 'Güzel. Hareket var. Hareket iyidir. Bir sonraki toplantıyı belirleyelim. İki Aralık, çarşamba. Saat on. Bu arada herkes düşünsün. Çay da tazelensin.']],
      ipucu: 'Bir teklif yükseldiğinde ya bir kapı aralanmıştır ya bir tuzak kurulmuştur. Masadan kalkarken ne dediğin, iki hafta boyunca Kerem’in kulağında kalır.',
      choices: [
        { t: '“İki Aralık. Tamam. Düşüneceğiz.”', to: 'g5', set: 'ikinci_toplanti' },
        { t: '“Üç değil. Altı. Altı yıl, altı maaş.”', to: 'g5', set: 'alti_maas' },
        { t: '“Teklifi yazılı istiyoruz. Bugün.”', to: 'g5', set: 'teklif_dinle' }] },

    g5: { set: 'resmi_daire', on: ['burcu'], lines: [
      [N, 'Levent Bey tarihi defterine yazıyor. Kerem Sayın telefonuna. Nermin Hanım hiçbir yere yazmıyor. Nermin Hanım’ın tarihleri kafasında. Kafası en güvenli takvim.', 'ikinci_toplanti'],
      [N, 'Kerem Sayın gülümsüyor, bu sefer gerçekten. “Altı” diyor. “Güzel bir sayı. İletirim.” Levent Bey “altı” yazıp yanına bir soru işareti koyuyor. Nermin Hanım masanın altından dizine bir kere vuruyor. İyi mi kötü mü, anlamıyorsun.', 'alti_maas'],
      [N, 'Kerem Sayın bir an duraklıyor. “Yazılı” diyor. “Tabii. Bugün mail atarım.” Atmayacak, biliyorsun. Ama Levent Bey defterine “yazılı teklif istendi” yazıyor. Bu yeter. Bir arabulucunun defteri bir mailden daha uzun yaşar.', 'teklif_dinle'],
      [N, 'Levent Bey herkesin bardağına çay dolduruyor. Kerem Sayın’ınkine de. Kerem içmiyor ama teşekkür ediyor. Bir arabulucu masasında çay asla reddedilmez. Ama içilmek zorunda da değildir.'],
      [N, 'Toplantı bitiyor. Herkes kalkıyor. Nermin Hanım Levent Bey’le çayın markasını konuşuyor. Kerem Sayın telefonuyla koridorda. Sen tuvalete gidiyorsun. Dönüşte koridorun köşesinde bir çay makinesi var.'],
      [N, 'Koridorda bekleyenler değişmiş. Simitli adam gitmiş. Yerine genç bir çift oturuyor, aralarında bir boş sandalye. Bir kira davası mı, bir boşanma mı, belli değil. Boş sandalye her şeyi söylüyor.'],
      [N, 'Bir duyuru panosu. Üstünde bir kâğıt: “Arabuluculukta anlaşmak, iki tarafın da kazanmasıdır.” Altına biri kurşun kalemle yazmış: “İkisi de kaybedince ne oluyor?” Adliye mizahı. Kuru ama gerçek. Kim yazdıysa buradan bir kere geçmiş, bir daha geçmek istememiş.'],
      [N, 'Makinenin önünde Burcu Hanım. Elinde bozuk para, makineye atıyor, makine yutuyor, bir şey vermiyor. Burcu Hanım makineye vuruyor. Hafifçe. Sonra bir kere daha. Sert.'],
      [N, 'Seni görüyor. Donuyor. Sonra omuzları iniyor. İki haftalık bir yorgunluk bir anda yüzüne çıkıyor. İK yüzü düşüyor. Altında bir insan var.'],
      ['burcu', 'Bu makine para yiyor. Her seferinde. Adliyenin bütün makineleri böyle. Bir dilekçe vermek lazım. Kime verilir bilmiyorum.'],
      [N, 'Cebinden bozuk para çıkarıp makineye atıyorsun. Bir yumruk vuruyorsun, yan tarafa. Makine bir çay düşürüyor. Plastik bardak. Burcu Hanım’a veriyorsun.'],
      [N, 'Burcu Hanım bardağı alıyor. Bir süre bakıyor. Sonra etrafına bakıyor. Koridor boş. Kerem Sayın uzakta, telefonda. Burcu Hanım sesini alçaltıyor.'],
      ['burcu', 'Ben o listeyi hazırladım. Yeniden yapılanma listesi. Ana şirketten bir hedef geldi, doğru. Üç kişi. Ben üç isim yazdım. Senin adın yoktu.'],
      ['burcu', 'Eylülün sonunda Hakan Bey geldi. Bir isim çıkardı, seninkini ekledi. “Bu daha uygun” dedi. Neden diye sormadım. Sormam gerekirdi. Sormadım.'],
      [N, 'Eylülün sonunda. Senin mailin 12 Eylül. İki hafta sonra, adın listeye. Burcu Hanım bunu biliyor. Burcu Hanım bunu söylüyor. Bir çay makinesinin önünde, plastik bir bardağın arkasından.'],
      ['burcu', 'Bunu bir yere yazmam. Yazamam. Benim de kızım var, okul taksidi var. Ama bilmeni istedim. Peçete... Peçeteyi ben koymadım. Hakan Bey koydu. “Ağlarsa lazım olur” dedi.'],
      [N, 'Peçete. Hakan Bey koymuş. Ağlarsan diye. Burcu Hanım bardağı bırakıp gidiyor, hızlı adımlarla, Kerem Sayın’a doğru. Arkasından bakıyorsun. Plastik bardak makinenin üstünde, dolu, buharı tütüyor.']],
      sure: 8,
      ipucu: 'Bir itiraf kâğıda geçmediği sürece bir sırdır. Kâğıda geçerse bir delil. Ama itiraf eden kişi bir daha konuşmayabilir.',
      choices: [
        { t: 'Burcu Hanım’ın arkasından git: “Bunu arabulucuya söyler misiniz? Sadece bir cümle.”', to: 'g6', set: 'burcu_bask', adim: 'm7_masa.burcu' },
        { t: 'Bırak gitsin. Bir insanın bir kere dürüst olmasına izin ver.', to: 'g6', set: 'burcu_insan', varsayilan: true },
        { t: 'Hemen Nermin Hanım’ın yanına git. Her şeyi anlat.', to: 'g6', set: 'burcu_nermin', adim: 'm7_masa.burcu' }] },

    g6: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Burcu Hanım’a yetişiyorsun. Koluna dokunuyorsun. Burcu Hanım dönüyor, yüzü bembeyaz. “Hayır” diyor. “Asla. Ben bir şey söylemedim. Siz de bir şey duymadınız.” Sonra Kerem Sayın’ın yanına geçiyor ve bir daha sana bakmıyor.', 'burcu_bask'],
      [N, 'Burcu Hanım’ı zorladın ve kapı kapandı. Belki sonsuza kadar. Bir itirafı zorlamak, onu geri almaya zorlamaktır. Bunu şimdi öğrendin.', 'burcu_bask'],
      [N, 'Burcu Hanım’ın arkasından bakıyorsun. Gitmesine izin veriyorsun. Kerem Sayın’ın yanına geçmeden önce Burcu Hanım bir kere dönüp bakıyor. Bir şey demiyor. Ama bakışı bir teşekkür.', 'burcu_insan'],
      [N, 'Nermin Hanım’ın yanına koşuyorsun. Anlatıyorsun. Nermin Hanım çayını bırakıyor. “Eylül sonu” diyor. “Hakan ekledi.” Not defterine yazıyor ve iki kere altını çiziyor. “Burcu bunu masada asla söylemez” diyor. “Ama biz artık soruyu biliyoruz. Soruyu bilen avukat, cevabı bulur.”', 'burcu_nermin'],
      [N, 'Adliyeden çıkıyorsun. Çağlayan’ın merdivenleri. Nermin Hanım bir taksi çeviriyor, sana dönüp “iyi iş çıkardın” diyor. “Az konuştun. Az konuşan müvekkil, avukatın en sevdiği müvekkildir.” Taksi gidiyor.'],
      [N, 'Metrobüse yürüyorsun. Mecidiyeköy. Kalabalık. Akşam altı. Herkes işten çıkıyor. Sen bir arabulucudan çıkıyorsun. Ama yorgunluk aynı. Bütün bir şehir yorgun, aynı metrobüste.'],
      [N, 'Akşam. Ev. Deniz’in duvarına yeni bir yapışkan not ekliyorsun. Mavi. Deniz maviyi “insanlar” için ayırmış. Üstüne yazıyorsun: “Burcu. Adın sonradan eklendi. Hakan.”'],
      [N, 'Deniz notu okuyor. Sonra bir ok çiziyor, eylül mailinin notundan Burcu’nun notuna. İki not arasında iki hafta. Bir ok. Sebep ve sonuç. Duvar artık bir hikâye anlatıyor.'],
      [N, 'Duvarda artık bir sıra var. Eylül maili, Burcu’nun notu, fesih yazısı, ilan. Soldan sağa. Bir zaman çizelgesi. Deniz bir ara geri çekilip bakıyor, başını yana eğiyor. Bir iç mimarın en tehlikeli bakışı: “Bu duvarda bir şey eksik.”'],
      ['deniz', 'Eksik. Bir şey eksik. Bu duvarda bir ok var ama oku çeken kişinin imzası yok. Hakan’ın imzası. Bir yerde onun “evet, bunu ben yaptım” dediği bir şey lazım.']],
      next: 'g7kanit' },

    g6c: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Deniz kırmızı kalemin kapağını takıyor. Okun ucunda artık bir şey var. Eğri ama var.', 'g7_imza'],
      [N, 'Deniz okun ucuna bir soru işareti koyuyor. Kalemi duvarın dibine bırakıyor. Yarın bakarız der gibi.', 'g7_imza_yok'],
      [N, 'Vapur kaydında söylemişti. “Büyütürsen ben de büyütürüm.” Ama bu bir itiraf değil. Bir tehdit. Tehdit de bir imzadır belki. Eğri bir imza.', 'delil_kayit'],
      ['deniz', 'Bunu kimse yazmayacak, değil mi? Burcu Hanım? Söylemeyecek?'],
      [N, 'Söylemeyecek. Ama sen biliyorsun. Bilmek, bazen kanıttan daha fazla şey değiştirir. Uykunu mesela.'],
      [N, 'Deniz bir süre duvara bakıyor. Sonra sana dönüyor. Bugün işte bir şey olmuş, yüzünden belli. Bir şey söyleyecek ama bekliyor. Senin günün daha büyük diye beklemiş.'],
      ['deniz', 'Bugün patronum çağırdı. Bir proje var. Büyük. Bodrum’da bir otel. Üç ay. Orada kalmam lazım. Ocakta başlıyor. Gitmeyeceğim dedim, düşüneceğim dedim. Bilmiyorum.'],
      [N, 'Bodrum. Üç ay. Deniz’in kariyerinde en büyük iş. Ve sen burada, bir arabuluculuk, bir kafe, bir Fırat arasında. Deniz bunu sana söylemek için bütün gün beklemiş.'],
      ['deniz', 'Gidersem sen yalnız kalırsın. Gitmezsem... Ben de bir gün bir kutuyla çıkarım belki. Sen ne dersen. Sen ne dersen ama dürüst de.']],
      ipucu: 'Deniz sana sormuyor aslında. Senin ne kadar alan bırakabileceğini öğrenmek istiyor.',
      choices: [
        { t: '“Git. Bu senin işin. Ben buradayım, bir yere gitmiyorum.”', to: 'g6b', set: 'deniz_yuru', guven: { deniz: +1 }, adim: 'm7_yan.deniz' },
        { t: '“Kalsan... Şu an seni yanımda istiyorum. Bencilce ama dürüst.”', to: 'g6b', set: 'deniz_dur', adim: 'm7_yan.deniz' }] },

    // Mini oyun (sıra): ihtarnamenin ve dosyanın kâğıtlarından kronoloji.
    g7sira: { set: 'avukat_burosu', on: ['nermin'], lines: [
      [N, 'Nermin Hanım ihtarnameyi, fesih yazısını ve ilanın çıktısını masaya karışık atıyor. Bilerek.'],
      ['nermin', 'Kerem tarihleri karışık yazmış. Bunu da bilerek yapar. Sen düz yaz. Hangisi önce oldu?'],
      [N, 'Önünde boş bir kâğıt. Nermin Hanım kırmızı kalemi uzatıyor, kapağını kendisi açıyor.']],
      ipucu: 'Önce soru, sonra ceza. İlan cezadan iki gün sonra. Teklif ilandan sonra geldi, zarf bu sabah.',
      oyun: { tur: 'sira', soru: 'Kâğıtları olduğu sırayla diz. En eskisinden başla.', hata: 2,
        kartlar: ['Hakan Bey’e soru maili: “Prime dahil mi?”', 'Fesih yazısı: “Pozisyonunuz kaldırılmıştır.”', 'LinkedIn: “Satış Operasyon Uzmanı aranıyor.”', 'Kerem Sayın’dan iki maaşlık teklif', 'Kapıda noter zarfı: “İhtarname.”'],
        sonucMetni: { dogru: 'Beş satır. Soru, ceza, ilan, havuç, sopa. Nermin Hanım kâğıdı katlayıp dosyanın en üstüne koyuyor.', yanlis: 'İlan fesihten önceye düştü. Öyle olsa yalan olmazdı. Nermin Hanım kâğıdı çeviriyor.' } },
      choices: [
        { t: 'Kronolojiyi çıkardın.', to: 'g7sira_iyi', sonuc: 'dogru', set: 'g7_kronoloji', adim: 'm7_masa.sira' },
        { t: 'Tarihler birbirine girdi.', to: 'g7sira_kotu', set: 'g7_kronoloji_yok' }] },

    g7sira_iyi: { set: 'avukat_burosu', on: ['nermin'], lines: [
      ['nermin', 'Soru eylülde, ceza kasımda. Arada yedi hafta. Bu kâğıt konuşuyor, sen konuşma.'],
      [N, 'Nermin Hanım bir nane şekerini ikiye kırıyor. Yarısını sana veriyor. Ödül bu.']],
      next: 'g7ara' },

    g7sira_kotu: { set: 'avukat_burosu', on: ['nermin'], lines: [
      ['nermin', 'İlanı fesihten önce yazmışsın. Kerem bunu görse sevinçten kravatını çıkarır.'],
      [N, 'Nermin Hanım satırları kendi eliyle düzeltiyor. Kâğıt kırmızıya boğuluyor. Yine de çantasına koyuyor.']],
      next: 'g7ara' },

    // Mini oyun (ara): salı akşamı, yarın için çanta.
    g7ara: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Salı akşamı, saat dokuz. Nermin Hanım’ın listesi telefonunda: kopya, şarj, sakinlik.'],
      ['deniz', 'Sakinliği ben veremem. Gerisi bu salonda bir yerde. Ben ararsam bulurum ama sen bul. Alışkanlık olsun.'],
      [N, 'Deniz banyoya giriyor. Salonda sen, bir çanta ve dağınık bir hafta kalıyorsunuz.']],
      ipucu: 'Deniz kâğıtları güneş alan yere koyar. Nermin Hanım’ın şekerini cebinden çıkardığın yeri hatırla.',
      oyun: { tur: 'ara', soru: 'Yarın için üç şeyi bul: kopya, şarj, şeker.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'gunes', ad: 'Güneşli parke', t: 'Parkede, gündüz güneşin vurduğu yerde ihtarnamenin kopyası. Deniz kenarına kurşun kalemle yazmış: “Az konuş.”' },
          { yer: 'perde', ad: 'Tül perde', t: 'Tül perdenin dibinde şarj aleti. Prizde unutulmuş, ısınmış. Adliyede priz yok, Nermin Hanım öyle dedi.' },
          { yer: 'saksi', ad: 'Balkondaki saksı', t: 'Saksının dibinde bir nane şekeri. Nermin Hanım’ın kâsesinden cebine atmıştın, buraya düşmüş. Yarın lazım.' },
          { yer: 'balkon_kapi', ad: 'Balkon kapısı', bos: true, t: 'Kapının kolunda Deniz’in ıslak havlusu. Yarına kurumaz. Yarına bir şey kurumaz.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının altında tek bir terlik. Öteki yok. Yarın adliyeye bununla gidilmez.' }],
        sonucMetni: { tamam: 'Kopya, şarj, şeker. Çanta kapanıyor. Fermuar ilk defa takılmıyor.', eksik: 'Çanta yarım. Deniz banyodan çıkıyor, yüzündeki kremle sana bakıyor.' } },
      choices: [
        { t: 'Çantan hazır.', to: 'g7ara_iyi', sonuc: 'tamam', set: 'g7_hazir', adim: 'm7_masa.canta' },
        { t: 'Bir şey eksik kaldı.', to: 'g7ara_kotu', set: 'g7_daginik' }] },

    g7ara_iyi: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      ['deniz', 'Hepsini buldun mu? Şekeri de mi? Tamam. Nermin Hanım seni evlat edinecek.'],
      [N, 'Çantayı kapının yanına koyuyorsun. Deniz çantanın sapını bir kere düzeltiyor. Gereksiz ama yapıyor.']],
      next: 'g2b' },

    g7ara_kotu: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      ['deniz', 'Şarj nerede? Kopya nerede? Sen yarın masaya “hafızamda var” diye mi oturacaksın?'],
      [N, 'Sabah bakarsın diyorsun. Deniz bir şey demiyor. Sabahları ikiniz de bakmazsınız, ikiniz de biliyorsunuz.']],
      next: 'g2b' },

    // Mini oyun (kanıt): duvardaki oku kim çekti? Deniz’e bir imza göster.
    g7kanit: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Deniz kırmızı kalemi parmaklarının arasında çeviriyor. Okun ucu boş.'],
      ['deniz', 'Bana bir şey göster. Onun ağzından, onun elinden çıkmış bir şey. Ok oraya gidecek.']],
      ipucu: 'İmza her zaman kâğıdın altında olmaz. Bir tehdit de, gülen bir yüz de birinin elinden çıkar. Fesih yazısının altında kimin adı vardı?',
      oyun: { tur: 'kanit', kim: 'deniz', soru: 'Deniz okun ucuna ne asacak? Göster.', esyalar: [
        { id: 'kayit', delil: 'kayit', sonuc: 'dogru', tepki: 'Deniz notu okun ucuna yapıştırıyor. “Büyütürsen ben de büyütürüm. Tehdit de imza. Eğri ama onun.”' },
        { id: 'soru', delil: 'soru_maili', sonuc: 'dogru', tepki: 'Deniz gülen yüzü kırmızıyla daire içine alıyor. “Yüz yüze konuşalım. Bunu ondan başkası yazmaz.”' },
        { id: 'burcu', ad: 'Burcu Hanım’ın cümlesi', t: 'Çay makinesinin önünde: “Bir isim çıkardı, seninkini ekledi.”', sonuc: 'dogru', tepki: 'Deniz cümleyi mavi bir nota yazıp okun ucuna asıyor. “Kâğıtta yok ama sende var. Şimdilik yeter.”' },
        { id: 'fesih', delil: 'fesih', sonuc: 'yanlis', tepki: 'Deniz fesih yazısının altına bakıyor. “İmza Burcu Hanım’ın. Bu okun yanlış ucu.”' },
        { id: 'kaktus', ad: 'Bütçe', t: 'Pencerenin kenarındaki kaktüs. Altı yıl masandaydı.', sonuc: 'komik', tepki: 'Deniz Bütçe’yi duvarın dibine koyuyor. “Tanık. Konuşmuyor ama hep oradaydı.”' }] },
      choices: [
        { t: 'Okun ucuna Hakan Bey’in imzası asıldı.', to: 'g7kanit_iyi', sonuc: 'dogru', set: 'g7_imza' },
        { t: 'Ok boşta kaldı.', to: 'g7kanit_kotu', set: 'g7_imza_yok' }] },

    g7kanit_iyi: { set: 'ev', on: ['deniz'], lines: [
      ['deniz', 'Tamam. Şimdi duvar bir cümle kuruyor. Özne Hakan, yüklem ekledi.'],
      [N, 'Deniz iki adım geri çekiliyor, başını yana eğiyor. Bu sefer bir şey eksik demiyor.']],
      next: 'g6c' },

    g7kanit_kotu: { set: 'ev', on: ['deniz'], lines: [
      ['deniz', 'Bu olmaz. Bu kâğıt onun değil. Ok yine havada.'],
      [N, 'Deniz kalemi kulağının arkasına sıkıştırıyor. Kulağının arkasında kalem varsa iş bitmemiştir.']],
      next: 'g6c' },

    g6b: { tel: { ad: 'Eda', tur: 'dm' }, set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz bir an duruyor. Sonra gülümsüyor. Gözleri dolu. “Biliyordum böyle diyeceğini” diyor. “Ama duymak istedim.” Bodrum’dan bir otel, üç ay ve bir “git.” Bu evde iki kişi aynı anda büyüyebilir.', 'deniz_yuru'],
      [N, 'Deniz başını sallıyor. “Dürüst” diyor. “Teşekkürler.” Sonra bir süre sessiz. Kırgın değil. Ama bir şeyi bir kenara koyuyor. Bir projeyi. Belki. Deniz kendi şeylerini senin için bir kenara koymayı iyi bilir. Fazla iyi.', 'deniz_dur'],
      [N, 'Gece on bir. Telefon titriyor. Eda. Uzun mesajlar, arka arkaya. Eda’nın parmakları klavyede koşuyor.'],
      ['eda', 'bugün sarp hakanla 2 saat kapalı kapı. çıkınca yüzü kireç gibi. liste masasında. 60 isim. bayiler.'],
      ['eda', '30 kasım pazartesi gece kapanış. hakan bütün ekibi tutuyor gece 12ye kadar. pizza söyleyecekmiş. pizza!! dolandırıcılığa pizza'],
      ['eda', 'sarp dün hasta olacağım dedi bana. sonra bugün hakan “30unda kimse hasta olmaz” dedi. herkesin önünde. bakarak.', 'sarp_yapma'],
      ['eda', 'sarp telefonuna not alıyor sürekli. her toplantıdan sonra. kimseye göstermiyor. ne yazıyor bilmiyorum.', 'sarp_kaydet'],
      ['eda', 'sarp bugün bana etik hattının numarasını sordu. fısıldayarak. verdim. ne yapacak bilmiyorum', 'sarp_etik'],
      ['eda', 'bi de sana bir şey. arabulucuya gittin bugün di mi. hakan öğlen yemekten sonra çok sinirliydi. kerem aramış. “altı maaş mı” diye bağırdı odadan. herkes duydu', 'alti_maas'],
      ['eda', 'bi de sana bir şey. hakan öğlen telefonda bağırdı. “ilan” dedi. “o ilanı kim yayınladı” dedi. ik kızı ağladı', 'koz_ilan'],
      ['eda', 'bi de sana bir şey. hakan bugün çok sessizdi öğleden sonra. hakan sessizse fırtına geliyor demektir. dikkat et', '!koz_ilan'],
      ['eda', 'peki sen ne yapacaksın? 30unda? ben içerideyim. sarp içeride. sen dışarıdasın. ne yapalım?'],
      [N, 'Otuz Kasım. Pazartesi. Gece. Hakan Bey yılın son kapanışında altmış sözleşme girdirecek. Pizza söyleyecek. İki gün sonra, iki Aralık’ta, arabulucu masasında olacaksın.'],
      [N, 'Kafede Yusuf hep diyordu: plazanın ışıkları gece de yanar. Kim çalışıyor, kim çalışıyormuş gibi yapıyor, buradan belli olmaz. O gece o ışıklardan biri Hakan Bey’in ışığı olacak.']],
      ipucu: 'Otuz Kasım gecesi bir binanın içinde olacaklar. Dışında olmak, uzak durmak ya da başka birine haber vermek, her biri iki Aralık sabahını başka türlü kurar.',
      choices: [
        { t: '“O gece karşıdaki kafede olacağım. Yusuf’la. Bir şey olursa yazın.”', to: 'g7', set: 'kapanis_dis', guven: { yusuf: +1 }, adim: 'm7_yan.eda' },
        { t: '“Ben uzak duracağım. Siz de karışmayın. Kendinizi yakmayın.”', to: 'g7', set: 'kapanis_uzak', guven: { eda: -1 } },
        { t: '“Etik hattı. Hollanda. Kapanıştan önce. Kim bildirirse.”', to: 'g7', set: 'kapanis_etik', guven: { eda: +1 }, adim: 'm7_yan.eda' }] },

    g7: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Eda yazıyor: “tamam. ben camdan el sallarım. üç kere sallarsam bişey var demek. film gibi ama gerçek”', 'kapanis_dis'],
      [N, 'Eda yazıyor: “peki. ama ben karışırım. sen karışma, ben karışırım. benim de bir sınırım var”', 'kapanis_uzak'],
      [N, 'Eda yazıyor: “tamam. hollanda. ingilizcem iyi değil ama google çeviri iyi. sarpınki iyi. konuşurum onunla”', 'kapanis_etik'],
      [N, 'Telefonu bırakıyorsun. Deniz uyumuş. Duvarda yapışkan notlar, karanlıkta renkleri seçilmiyor. Ama hepsinin orada olduğunu biliyorsun. Bir dedektif panosu, bir iç mimar duvarı, bir hayatın son on altı günü.'],
      [N, 'Karanlıkta yalnızca kırmızı ok seçiliyor. Ucunda Hakan Bey’in kendi cümlesi.', 'g7_imza'],
      [N, 'Dosyanın kapağındaki kırmızı artı aklına geliyor. Nermin Hanım artıyı kolay koymaz.', 'm7_masa'],
      [N, 'Mutfağa gidip bir bardak su içiyorsun. Buzdolabının üstünde annenin bıraktığı tarhana kavanozu. Yarısı bitmiş. Kapağında annenin el yazısı: “Sınavdan önce.” Annen her kavanoza bir talimat yazar.'],
      [N, 'Balkon kapısını açıp dışarı bakıyorsun. Hasanpaşa’nın damları, uzakta bir martı, aşağıda Cevdet Bey’in salonunun ışığı. Cevdet Bey de uyumuyor. Belki o da bir şeyi düşünüyor. Murat’ın nisanını, senin kirasını, bir noter zarfını.'],
      [N, 'Bir mail daha geliyor. Gece on bir kırk. Pınar Hanım. Konu: “Teklif Mektubu.”'],
      [N, '“Sayın {ad}, Fırat Ödeme Sistemleri olarak size Satış Operasyon Uzmanı pozisyonu için iş teklifimizi sunmaktan memnuniyet duyarız. Başlangıç tarihi: 7 Aralık. Detaylar ektedir.”'],
      [N, 'Ekte bir PDF. Maaş. Netra’dakinden biraz az. Ya da aynı. Ya da biraz fazla. Ekranda rakama bakıyorsun ve rakam senin Pınar Hanım’a söylediğin cümleyle aynı yerde duruyor.'],
      [N, 'Mailin sonunda bir paragraf daha: “Not: Referans sürecimiz olumlu tamamlanmıştır. Genel müdürümüz, önceki işvereninizle süregelen herhangi bir hukuki ihtilafın iki Aralık’tan önce sonuçlandırılmasının, başlangıç sürecini kolaylaştıracağını belirtmiştir.”'],
      [N, 'İki Aralık’tan önce sonuçlandırılması. Yani: imzala. Yani: Hakan Bey’in arkadaşı genel müdür, Hakan Bey’in istediği şeyi bir iş teklifinin içine koymuş. Bir referans bir rehine olmuş. Hakan Bey vapurda söylemişti. Büyütürsen ben de büyütürüm.'],
      [N, 'Telefonun ışığı sönüyor. Odada sadece Bütçe’nin pencereden yansıyan gölgesi. Bir kaktüs, dikenleriyle, sokak lambasının önünde. Sabaha kadar uyumayacaksın. Bunu ikiniz de çok iyi biliyorsunuz, sen ve kaktüs.']],
      son: true,
      gelecek: 'Gelecek bölüm: Kapora. Fırat’ın teklifi masada, iki Aralık’a kadar. Rıza Bey’in iki haftası bitiyor, zincir kahveci kapıda. Deniz Bodrum’u düşünüyor. Ve Kadıköy iskelesinde, yağmurun altında, bir kapora bir kere daha yanmak üzere.' }
  }
};
