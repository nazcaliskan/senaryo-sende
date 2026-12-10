import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 7: "Yarım Hisse"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/DONUSUM_KANON.md
// Doğan Bey Antalya'dan geldi, dairesini satacak. Sabah Hayriye Teyze'nin kapısında elli üç yıllık bir hikâye: 1973'te Doğan
// teyzeye evlenme teklif etmiş. Bahçede Doğan'ın kararı. Kafede İpek: ikinci teklif, kooperatif ya da versiyon altı.
// Necati Bey'in protokolünün sonu. Haldun'un yarım hissesine Tuncay teklif. Ablanın boşanması ve miras. Gece mahallede elektrik
// kesintisi, merdivende mum ışığında Baran. Teyzeye Tuncay'ın teklifi: 7 numarayı Baran'ın adına tapu. Yanlış gruba mesaj.
// Son: teyzenin kapısında not.
// Mekânlar: apartman, bahce, kafe, ev.
// Akış: g0 teyzenin kapısı > g1 bahçede Doğan > g2 İpek > g3 protokol > g4 Haldun'un yarısı > g5 abla > g6 karanlık merdiven
//   > g7 teyzenin ikilemi > g8 yanlış grup > g9 son.
// Bayraklar:
//   dogan_ikna / dogan_hayriye / dogan_foto        sabah teyzenin kapısında
//   dogan_kal / dogan_sat / dogan_koop             Doğan Bey'in dairesi (sonraki bölümler okur)
//   ikinci_teklif / kooperatif_arastir / v6_pazarlik  İpek'le hangi yol
//   protokol_yirt / protokol_koz / protokol_ortak  Necati'nin protokolü
//   haldun_satma / haldun_gulsen_konus / haldun_serbest  Haldun'un yarım hissesi
//   abla_ipek / abla_davet / abla_dinlen           ablanın telefonu
//   ozlem_mutfak / ozlem_merdiven / ozlem_komsu    mum ışığında "en çok neyi özleyeceksin"
//   opucuk / el_ele / karanlik_espri               karanlık merdivende Baran
//   hayriye_kabul_de / hayriye_ret_de / hayriye_baran_sor  "7 numara Baran'ın adına"
//   yanlis_grup_espri / yanlis_grup_sahiplen / yanlis_grup_sil  Gülşen'in yanlış grup mesajı

export const cast = {};

export const bolum7 = {
  start: 'g0',
  nodes: {
    g0: { set: 'apartman', mood: 'apartman', bolum: 'Bölüm 7 · Yarım Hisse', on: ['dogan', 'hayriye'], lines: [
      [N, 'Sabah dokuz. Birinci kat. Doğan Bey Hayriye Teyze’nin kapısını çalıyor. Elinde portakal filesi, kafasında şapka, ayağında Antalya terliği.'],
      [N, 'Teyze kapıyı açıyor. Muhtar önce çıkıyor, Doğan Bey’in terliğini kokluyor, beğeniyor. Bu kedi ilk kez birinin ayakkabısını beğeniyor.'],
      ['dogan', 'Hayriye Abla! Hatırlıyor musun beni? Doğan! İkinci katın Doğan’ı! Sen bana pantolon dikmiştin, düğüne giderken!'],
      [N, 'Doğan Bey yüz yüze de büyük harflerle konuşuyor. Bu bir yazım tarzı değilmiş meğer; adamın sesi böyle.'],
      ['hayriye', 'Hatırlıyorum Doğan. Pantolonu ben diktim, sen düğüne gitmedin. Kızın biri seni bırakmıştı. Pantolon dolabımda kaldı. Hâlâ duruyor.'],
      [N, 'Doğan Bey’in yüzü bir an değişiyor. Şapkasını çıkarıyor. Saçı bembeyaz, seyrek. 1972 fotoğrafındaki siyah saçlı genç bir anda gözünün önünde yaşlanıyor.'],
      [N, 'Dün gece valizinden çıkan fotoğraf. Genç Hayriye, elinde makas. Genç Doğan, yanında, ona bakıyor. Fotoğrafa değil, ona.'],
      [N, 'Merdivenin yukarısından izliyorsun. Gülşen de kapısını aralamış. Necati Bey aşağıdan bakıyor. Bütün bina bu sahneye seyirci.'],
      ['dogan', 'Abla, ben daireyi satıyorum. Tuncay Bey’e. Bugün öğleden sonra. Seni görmeden imzalamak istemedim. Bilmem neden.'],
      ['hayriye', 'Bilirsin neden. Ama söyleme. Bu yaşta söylenmez.'],
      [N, 'Doğan Bey satarsa Tuncer’in elinde iki daire olur. 2 ve 6. Tuncay Bey bunu noterde koridorda sana anlatmıştı. Hesap yap demişti.', 'tehdit_hesap'],
      [N, 'Necati Bey arkadan sesleniyor: “Doğan, bir çay iç önce. İmza kaçmaz.” Necati Bey kırk yıldır ilk kez birini imzadan alıkoyuyor.', 'necati_kal'],
      [N, 'Doğan Bey teyzenin kapısının eşiğinde. İçeri girmiyor. Bu binada eşik önemli. Elli üç yıldır bu eşikte duruyor sanki.'],
      [N, 'Doğan Bey dün gece Necati Bey’in salonunda, kanepede uyudu. Sabah Necati Bey’in terliklerinden birini giymiş, öbürünü kendi terliğinden. Numaralı terliklerin düzeni bir gecede bozulmuş.'],
      [N, 'Doğan Bey’in elindeki file ağır. Portakallar Antalya’dan, dalından, yaprağıyla. Bir tanesini teyzeye uzatıyor. Teyze almıyor. Doğan Bey portakalı kapının önüne, Muhtar’ın mama kabının yanına bırakıyor.'],
      [N, 'Teyzenin yüzünde bir şey var. Kızgınlık değil. Utanç değil. Elli üç yıllık bir dosyanın yeniden açılmasının yorgunluğu.'],
      [N, 'Doğan Bey’in telefonu çalıyor. Ekranda “Tuncay Bey.” Doğan Bey reddediyor. Bir daha çalıyor. Reddediyor. Teyze bunu görüyor ve bir an gözleri kısılıyor; annenin kısılan gözleri gibi.'],
      [N, 'Herkes bekliyor. Ve herkes yine sana bakıyor. Sen de bu sefer gözünü kaçırmıyorsun.']],
      ipucu: 'Doğan Bey öğleden sonra imzalayacak. Onu kimin durduracağı, ya da durdurmayacağı, binadaki hesabı değiştirir.',
      choices: [
        { t: 'İn: “Doğan Bey, satmadan önce benimle bir kahve içer misiniz?”', to: 'g1', set: 'dogan_ikna', toast: 'Doğan Bey: “KAHVE Mİ? İÇERİM! ANTALYA’DA KAHVE YOK!”' },
        { t: 'Karışma; teyzeyle Doğan Bey’i bahçeye yönlendir', to: 'g1', set: 'dogan_hayriye', guven: { komsu: 1 }, toast: 'Teyze taburesini aldı. Doğan Bey portakalları.' },
        { t: '“Doğan Bey, o fotoğraf. Aynı yerde bir tane daha çekelim mi?”', to: 'g1', set: 'dogan_foto', guven: { komsu: 1 }, toast: 'Doğan Bey güldü. Ağlamaya yakın bir gülüş.' }] },

    g1: { set: 'bahce', mood: 'bahce', on: ['dogan', 'hayriye'], lines: [
      [N, 'Bahçede kahve. Doğan Bey’e annenin fincanlarından birini getirdin. Doğan Bey fincanı tanıyor: “Bu Saadet’in fincanı değil mi? Annenin? Bu fincanla bana fal bakmıştı. Uzun yol demişti. Antalya çıktı.”', 'dogan_ikna'],
      [N, 'Teyze taburesini dut ağacının dibine koyuyor. Doğan Bey ters çevrilmiş bir tenekeye oturuyor. Ayçiçek Yağı 1998. İkisi de bu tenekenin yaşından yaşlı.', 'dogan_hayriye'],
      [N, 'Telefonunu çıkarıyorsun. Doğan Bey teyzenin yanına geçiyor. Teyze makas tutmuyor bu sefer; Muhtar’ı tutuyor. Çek. Elli dört yıl sonra aynı bahçe, aynı iki kişi, bir kedi fazla.', 'dogan_foto'],
      [N, 'Doğan Bey konuşmaya başlıyor. Sesi bahçede alçalıyor. Büyük harfler küçülüyor.'],
      ['dogan', '1973’te ben bu bahçede Hayriye’ye evlenme teklif ettim. Dut ağacının altında. Ağaç o zaman küçüktü, ben de.'],
      ['hayriye', 'Ben de hayır dedim. Babam hastaydı. Cevat binayı yeni bitirmişti, bir daire eksik. Babam dava açacaktı. Ben babamı bırakamazdım. Doğan da bekleyemezdi.'],
      ['dogan', 'Bekleyemezdim. Antalya’da bir iş buldum. Gittim. Evlendim. Karım öldü, sekiz yıl oldu. Daireyi hiç satmadım. Öğrencilere verdim. Dönerim belki diye.'],
      [N, 'Dönerim belki diye. Elli üç yıl bir daire tutmuş, dönerim belki diye. Ve şimdi, dönmek için tam zamanı geldiğinde satıyor.'],
      ['dogan', 'Neden satıyorum biliyor musun? Dizlerim. Asansör yok. Yeni binada asansör var ama üç yıl. Ben üç yıl yaşar mıyım bilmiyorum. Tuncay Bey peşin veriyor. Antalya’da asansörlü bir yer alırım.'],
      [N, 'Teyze bir şey demiyor. Muhtar’ı okşuyor. Doğan Bey de bir şey demiyor. Dut ağacının yaprakları hışırdıyor. İki yaşlı insan, bir ağaç, elli üç yıl.'],
      [N, 'Bahçede kooperatiften bahsetmiştin. Necati Bey hesap yapmıştı. Doğan Bey’in dairesi bir müteahhide değil, binaya kalsa?', 'kooperatif_fikri'],
      [N, 'Dut ağacının gövdesinde bir çentik var. Eski, kararmış. İki harf: D ve H. Doğan Bey eliyle yokluyor. Teyze görmezden geliyor. Ama Muhtar çentiğin altında tırnaklarını biliyor.'],
      [N, 'Doğan Bey bir portakal soyuyor. Kabuğu tek parça, uzun bir spiral. “Hayriye öğretti bunu” diyor. “Tek parça soyarsan dileğin olur derdi.” Teyze “Ben öyle bir şey demedim” diyor. Dedi.'],
      ['dogan', 'Biliyor musun, Antalya’da her sabah balkona çıkarım. Portakal ağacına bakarım. Ama aklım hep bu duttaydı. Dut lekesi çıkmaz derler. Doğru.'],
      [N, 'Teyze kahvesini bitiriyor. Fincanı ters çeviriyor. Fal için. Sonra kimse bakmasın diye hemen düzeltiyor. Bazı falları bilmek istemezsin.'],
      [N, 'Bahçenin duvarının üstünden karşı şantiyenin vinci görünüyor. Horoz. Bugün çalışmıyor. Sanki o da bu iki yaşlı insanın konuşmasını dinliyor.'],
      [N, 'Doğan Bey sana dönüyor. “Sen söyle” diyor. “Gençsin. Annen gibi akıllısın derler. Satayım mı?”']],
      ipucu: 'Doğan Bey kararı sana bıraktı. Ne söylediğin, Tuncer Yapı’nın bu binada kaç oya sahip olacağını belirler.',
      choices: [
        { t: '“Satmayın. Yeni binaya dönün. Asansörlü. Teyzenin karşı dairesine.”', to: 'g2', set: 'dogan_kal', guven: { komsu: 1 }, toast: 'Doğan Bey teyzeye baktı. Teyze başka yere baktı. Ama gülümsedi.' },
        { t: '“Sizin dizleriniz, sizin kararınız. Satın.”', to: 'g2', set: 'dogan_sat', toast: 'Doğan Bey öğleden sonra Mecidiyeköy’e gitti. Akşam portakalsız döndü.' },
        { t: '“Satın. Ama Tuncay’a değil. Binaya. Kooperatif kurarsak hissenizi biz alırız.”', to: 'g2', set: 'dogan_koop', guven: { komsu: 1 }, toast: 'Doğan Bey: “BİNAYA MI? HAHA! OLUR! AMA ÇABUK!”' }] },

    g2: { set: 'kafe', mood: 'kafe', on: ['ipek'], lines: [
      [N, 'Doğan Bey teyzeye bakıyor. Teyze başka yere bakıyor ama gülümsüyor. Doğan Bey şapkasını takıyor. “Tamam” diyor. “Satmıyorum. Dönüyorum. Üç yıl beklerim. Elli üç yıl bekledim, üç yıl ne ki.”', 'dogan_kal'],
      [N, 'Doğan Bey öğleden sonra Mecidiyeköy’e gidiyor. Akşam portakalsız dönüyor. Portakalları Tuncay Bey’in sekreterine vermiş. Tuncer Yapı artık iki dairenin sahibi.', 'dogan_sat'],
      [N, 'Doğan Bey kahkaha atıyor: “BİNAYA MI? OLUR! AMA ÇABUK! DİZLERİM BEKLEMEZ!” Teyze “Sesini alçalt” diyor. Doğan Bey alçaltmıyor. Ama teyzenin elini tutuyor.', 'dogan_koop'],
      [N, 'Öğlen. Köşedeki kafe. İpek’le. İpek bu sefer simit değil, poğaça yiyor. Baran’ın pastanesinden. “Bu adam pasta yapmakta iyi” diyor. “Müteahhitlikte babası gibi olmasa yeter.”'],
      [N, 'İpek dosyasını açıyor. Üç sekme. Üç yol. Bir avukat her zaman üç yol gösterir, demişti. Biri iyi, biri kötü, biri ücretli.'],
      ['ipek', 'Bir: ikinci teklif. Başka müteahhitler. Ben iki tane buldum. Biri küçük, aile şirketi, Kurtuluş’ta iki bina bitirmiş, zamanında. Adı Ayaz Yapı. Teminat mektubu verir, diyor.'],
      ['ipek', 'İki: kooperatif. Siz yaptırırsınız. Malikler bir yükleniciyle götürü bedel sözleşmesi yapar. Kredi çekersiniz. Daireleri siz satarsınız. Zor. Uzun. Ama her şey sizin elinizde.'],
      ['ipek', 'Üç: Tuncay. Versiyon altı. Teminat, ceza, net metrekare, süre yıkımdan. Hepsini yazdırırız. İmzalamazsa, gitsin. İmzalarsa… belki o kadar kötü değildir.'],
      [N, 'İpek’le avukat bürosunda teminat mektubunu konuşmuştunuz. “Bu adamı en çok bu korkutur” demişti. Hâlâ aynı yerde duruyor.', 'talep_teminat'],
      [N, 'Belediyede memur Bahçelievler dosyasını göstermişti. İpek “Bu dosya ikinci teklif için güzel bir argüman” diyor. “Neden bu adamla devam edelim?”', 'belediye_bahce'],
      [N, 'Kafenin sahibi İpek’i tanıyor artık. “Avukat Hanım” diyor, “her zamankinden mi?” İpek bir haftada bu mahallenin müdavimi olmuş. Bu bina herkesi kendine çekiyor.'],
      [N, 'İpek’in dosyasında Ayaz Yapı’nın broşürü. Broşürde gülen aileler yok, maket yok. Sadece bitmiş iki binanın fotoğrafı ve teslim tarihleri. Biri bir ay erken. İpek “Sıkıcı” diyor. “Güzel sıkıcı.”'],
      ['ipek', 'Bir şey söyleyeyim mi? Benim babam da müteahhitti. Küçük. Üç bina yaptı. Hepsini zamanında bitirdi. Hiç zengin olmadı. Müteahhitlikte zamanında bitirip zengin olmak zor bir ikili.'],
      [N, 'İpek’in kalemi kâğıdın kenarında daireler çiziyor. Yedi daire. Birinin içine bir kedi çiziyor. “Muhtar” diyor. “Onun da oyu olmalı.”'],
      [N, 'Kafenin penceresinden apartmanın kapısı görünüyor. Doğan Bey kapıdan çıkıyor, elinde boş file. Teyze kapının önünde taburesinde, Muhtar dizinde. İkisi bir şey konuşuyor. Buradan duyulmuyor ama teyze gülüyor.'],
      ['ipek', 'Hangisini seçersen seç, bir şeyi unutma. Toplantıda kimse kâğıt okumaz. Herkes yüzlere bakar. Yüzün inandırıcı olsun. Kâğıdı ben hallederim.'],
      [N, 'İpek poğaçayı bitiriyor, parmaklarını yalıyor. “Hangisi?” diyor. “Bina toplantısına hangisini götürelim? Üçünü birden götürürsek kafalar karışır.”']],
      ipucu: 'Üç yol, bir toplantı. Hangisini araştırdığın, son toplantıda masada hangi kâğıdın duracağını belirler.',
      choices: [
        { t: '“Ayaz Yapı. İkinci teklifi alalım. Rekabet olsun.”', to: 'g3', set: 'ikinci_teklif', toast: 'İpek: “Yarın Ayaz Bey’i ararım. Teklif bir haftada gelir.”' },
        { t: '“Kooperatif. Bu sefer bina bizim.”', to: 'g3', set: 'kooperatif_arastir', guven: { komsu: 1 }, toast: 'İpek: “Delisin. Ama güzel bir delilik. Hesabı Necati Bey yapsın.”' },
        { t: '“Tuncay. Ama versiyon altı. Her şart yazılı.”', to: 'g3', set: 'v6_pazarlik', toast: 'İpek: “O zaman ben bir mektup yazarım. Şartlı kabul. Kırmızı kalemle.”' }] },

    g3: { set: 'apartman', mood: 'apartman', on: ['necati'], lines: [
      [N, 'İpek telefonunu açıyor, bir numara arıyor. “Ayaz Bey? İpek Sarı. Feriköy’de bir bina var. Yedi daire. Evet, riskli. Evet, Tuncer Yapı da var. Hayır, korkmayın.”', 'ikinci_teklif'],
      [N, 'İpek gülüyor: “Delisin.” Sonra ciddileşiyor: “Ama bu ülkede binaların yarısını müteahhitler değil, maliklerin inadı bitirdi. Hesabı Necati Bey yapsın. O bankacıydı.”', 'kooperatif_arastir'],
      [N, 'İpek kırmızı kalemini çıkarıyor. “Şartlı kabul mektubu” diyor. “Teminat, ceza, net, süre. Dört madde. İmzalarsa tamam, imzalamazsa yol yok.”', 'v6_pazarlik'],
      [N, 'Akşamüstü. Apartman. Necati Bey’in kapısı açık. İçeride Necati Bey telefonda. Sesi yüksek. Bu adam kırk yıldır telefonda sesini yükseltmedi.'],
      ['necati', 'Hayır Tuncay! Hayır! Protokolü yırtıyorum! Dükkân istemiyorum! Oğlumun borcunu kendim öderim!'],
      [N, 'Telefonun öbür ucundan Tuncay Bey’in sesi, cızırtılı ama net: “Abi, sen yırtarsan oğlunun borcunu kim öder? Banka mı? Banka evine haciz koyar. Sen bilirsin.”'],
      [N, 'Necati Bey telefonu kapatıyor. Elinde Ek Protokol. Tek sayfa. Yönetici seni görüyor. Kapının eşiğinde. Bir an utanıyor, sonra el ediyor: “Gel.”'],
      [N, 'Necati Bey İpek’in kartvizitini almıştı. Yapılandırma demişti İpek. Necati Bey aramış. Borç kırk sekiz aya bölünebilirmiş. Ama ilk taksit büyük.', 'necati_yardim'],
      [N, 'Protokolü gruba sen atmıştın. Necati Bey o günden beri merdivende başını eğerek geçiyordu. Bugün başı dik ama elleri titriyor.', 'necati_ifsa'],
      [N, 'Necati Bey seçim yapalım demiştin. Necati Bey bunu kafasında tartmış. “Seçimden önce temizlenmek lazım” diyor. “Aday olacaksam.”', 'secim_oner'],
      ['necati', 'Bu kâğıdı yırtarsam evim gidebilir. Yırtmazsam, şerefim gitti zaten. Annen olsa ne derdi?'],
      [N, 'Necati Bey’in salonunda eşinin fotoğrafı. Duvarda. Gülümsüyor. Necati Bey fotoğrafa bakıp konuşuyor: “Sen olsan bunu yırtardın. Biliyorum.” Fotoğraf cevap vermiyor ama Necati Bey cevabı duymuş gibi başını sallıyor.'],
      [N, 'Yönetim Defteri açık masada. Son sayfada bir tablo: Serkan’ın borcu. Aylık taksit. Necati Bey’in emekli maaşı. İki sütun birbirini tutmuyor. Altta kırmızı kalemle bir soru işareti.'],
      ['necati', 'Oğlum dün aradı. “Baba, protokol ne oldu?” dedi. Bilmiyormuş. Ben ona söylememişim. Kendi borcunun bedelini benim şerefimle ödediğini bilmiyor. Bilmesin.'],
      [N, 'Necati Bey’in kapısının önünde, numaralı terliklerin yanında, Doğan Bey’in Antalya terlikleri duruyor. Numarasız. Kırk yıllık bir düzenin ortasında iki yabancı terlik.'],
      [N, 'Necati Bey kâğıdı ışığa tutuyor. Arkasından Tuncay Bey’in imzası görünüyor, ters. Ters bir imza, düz bir imzadan daha dürüst görünüyor.'],
      [N, 'Annen olsa ne derdi. Bu binada herkes bu soruyu sana soruyor. Sen annen değilsin. Ama annenin takviminde her ayın on beşi “Necati — tansiyon” yazıyor.']],
      ipucu: 'Protokol yırtılırsa bir yük kalkar, bir borç kalır. Ne önerdiğin, Necati Bey’in son toplantıda kimin yanında oturacağını belirler.',
      choices: [
        { t: '“Yırt abi. Borcu birlikte çözeriz. Bina sana sırtını dönmez.”', to: 'g4', set: 'protokol_yirt', guven: { komsu: 1 }, toast: 'Kâğıt ikiye. Dörde. Necati Bey parçaları defterinin arasına koydu.' },
        { t: '“Yırtma. Sakla. Tuncay’a karşı bir koz bu; kayıtla birlikte.”', to: 'g4', set: 'protokol_koz', toast: 'Necati Bey kâğıdı katladı, defterin kapağının içine soktu.' },
        { t: '“Dükkânı binaya ver. Ortak dükkân. Kirası aidata gitsin, bir kısmı senin borcuna.”', to: 'g4', set: 'protokol_ortak', guven: { komsu: 1 }, toast: 'Necati Bey hesap makinesini aldı. Bu sefer gülümseyerek.' }] },

    g4: { set: 'ev', mood: 'ev', on: ['gulsen', 'haldun'], lines: [
      [N, 'Necati Bey kâğıdı yırtıyor. İkiye. Dörde. Sekize. Parçaları yönetim defterinin arasına koyuyor. “Kayıtlara geçsin” diyor. “Burada bir protokol vardı. Yırtıldı.”', 'protokol_yirt'],
      [N, 'Necati Bey kâğıdı katlıyor, defterin kapağının içine sokuyor. “Koz” diyor, kelimeyi tadına bakar gibi. “Kırk yıl bankacılık yaptım, ilk kozum bu.”', 'protokol_koz'],
      [N, 'Necati Bey hesap makinesini alıyor. Dükkânın tahmini kirası. Yedi daireye bölünüyor. Bir kısmı aidata, bir kısmı borca. “Olur” diyor. “Tuhaf ama olur. Ben bunu neden düşünmedim?”', 'protokol_ortak'],
      [N, 'Akşam sekiz. Kapın çalıyor. Gülşen. Arkasında Haldun. İkisi birden. Gülşen’in saçı bugün turuncu; alarm rengi.'],
      ['gulsen', 'Söyle ona! Bu adam yarım hissesini Tuncay’a satacakmış! Yarısını! Bizim evin yarısını!'],
      ['haldun', 'Satacağım demedim. Teklif geldi dedim. Teklif ayrı, satmak ayrı.'],
      [N, 'Mutfakta oturuyorlar. Annenin sandalyelerinde. Annen bu mutfakta bu ikisini çok barıştırdı. Çayla, kurabiyeyle, bir de “yeter artık” diye.'],
      ['haldun', 'Tuncay dedi ki, yarını al, plaka al. Taksi plakası. Benim plakam yok. Yirmi yıldır başkasının plakasında çalışıyorum. Kendi plakam olsa…'],
      [N, 'Kendi plakam olsa. Haldun bunu söylerken masaya bakıyor. Yirmi yıllık bir hayal, bir müteahhidin teklifinde.'],
      ['gulsen', 'Sen yarını satarsan ben Tuncay’la ortak olurum! Yeni evde bir odada ben, bir odada Tuncay mı olacak?'],
      [N, 'Ablanın hissesi noterde. Senin evin de şu an yarım hisselerin ortasında. Bu binada herkesin bir yarısı birinde.', 'tulay_satti'],
      [N, 'Ablanın hissesini sen aldın. Yirmi dört senetle. Bu mutfakta Haldun’a “yarını satma” diyecek en az haklı kişi sensin; çünkü yarım hisse almanın ne demek olduğunu biliyorsun.', 'tulay_sana'],
      [N, 'İki kapılı bir ev konuşmuştunuz bahçede. Haldun gece geç geldiğinde Gülşen uyanmasın diye. Şimdi o kapılardan birinin arkasında Tuncay Bey olabilir.', 'cift_iki_kapi'],
      [N, 'Gülşen masaya bir dosya koyuyor. Kuaförün hesap defteri. Her sayfada boya numaraları, müşteri isimleri, borçlular. En çok borçlu: Murat Bey. Emlakçı. Saç boyası.'],
      ['haldun', 'Ben yirmi yıldır plakasız taksi sürüyorum. Plaka sahibi Cevdet Bey, her ay kirasını alır. Ben direksiyonda, o yatakta. Bir gün benim de bir plakam olsun istiyorum. Çok mu?'],
      [N, 'Annenin şekerliğinin kapağında bir çatlak. Haldun’un taksisinin camındaki çatlak gibi. Gülşen ikisine birden bakıyor; çatlak şeyleri ayırmayı bilmiyor, sadece tutmayı biliyor.'],
      ['gulsen', 'Biliyor musun, ben bu adamla boşandım ama hiç ayrılmadım. Bunu kimse anlamaz. Avukat bile anlamadı. Kâğıtta boşanmışız, mutfakta evliyiz.'],
      [N, 'Haldun “Ben anlıyorum” diyor. Sessizce. Gülşen ona bakıyor. Mutfakta bir saniye kimse nefes almıyor. Sonra Gülşen “Sen hiçbir şey anlamazsın” diyor, ama sesi yumuşak.'],
      [N, 'Gülşen ile Haldun mutfak masasının iki ucunda. Aralarında annenin şekerliği. Kimse şekere dokunmuyor.']],
      ipucu: 'Yarım bir hisse, yarım bir hayal, iki yarım insan. Ne söylediğin, 4 numaranın oyunun bölünüp bölünmeyeceğini belirler.',
      choices: [
        { t: '“Satma abi. Plaka parasını başka yerden buluruz. Yarın İpek’e soralım.”', to: 'g5', set: 'haldun_satma', guven: { komsu: 1 }, toast: 'Haldun bir şeker aldı, çayına attı. Hiç şeker kullanmaz.' },
        { t: '“Gülşen Abla, sen Haldun Abi’nin yarısını alsan? Taksitle?”', to: 'g5', set: 'haldun_gulsen_konus', guven: { komsu: 1 }, toast: 'Gülşen: “Ben mi?” Haldun: “O mu?” İkisi aynı anda.' },
        { t: '“Bu sizin kararınız. Ben karışmam.”', to: 'g5', set: 'haldun_serbest', toast: 'İkisi de sana kızgın baktı. Sonra birbirlerine. Sonra çıktılar.' }] },

    g5: { tel: { ad: 'Tülay', tur: 'dm' }, set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Haldun bir şeker alıp çayına atıyor. Haldun hayatında şeker kullanmaz. “Bugün kullanıyorum” diyor. “Tatlı bir şey lazım.” Gülşen onun omzuna vuruyor. Hafifçe.', 'haldun_satma'],
      [N, '“Ben mi?” diyor Gülşen. “O mu?” diyor Haldun. Aynı anda. Sonra Gülşen hesap yapıyor: kuaförün geliri, taksit, faiz. “Olur” diyor. “Zor ama olur. Bir şartla: yeni evde balkon benim.”', 'haldun_gulsen_konus'],
      [N, 'İkisi de sana kızgın bakıyor. Sonra birbirlerine. Sonra kalkıp çıkıyorlar. Merdivende hâlâ tartışıyorlar. Saat dokuz değil, sekiz buçuk. Kavga saatleri kaymış.', 'haldun_serbest'],
      [N, 'Gece on. Telefon. Ablan. Ankara’dan. Sesi yorgun ama sağlam.'],
      ['tulay', 'Hakan avukat tuttu. Diyor ki, evin yarısı evlilik içinde edinilmiş mal. Benim hissemin yarısı onun. Yani evin dörtte biri. Hakan’ın.'],
      [N, 'Evin dörtte biri Hakan’ın. Annenin mutfağının dörtte biri. Lazer metreyle ölçtüğü evin.'],
      [N, 'İpek’in bir sözü aklına geliyor. Bir gün geçerken söylemişti: miras, evlilikte bile kişisel maldır. Eşin hakkı olmaz.'],
      ['tulay', 'Sezin Hanım da öyle diyor, miras kişisel mal. Ama Hakan’ın avukatı diyor ki, ben hissemi satsaydım ve parayı ortak hesaba koysaydım, o zaman olurdu. Koymadım. Yani… koymadım.'],
      [N, 'Ablan noterde parayı kendi hesabına istemişti. Senin sözünle. O söz şimdi Hakan’ın avukatının önünde bir duvar.', 'tulay_satti'],
      [N, 'Ablanın hissesi artık sende. Yirmi dört senet. Hakan’ın avukatı senetlerin parasına itiraz ediyor; ama senetler ablanın kendi hesabına. Bir duvar daha.', 'tulay_sana'],
      [N, 'Ablan hissesini satmadı. Hâlâ onun. Miras. Kişisel mal. Hakan’ın elinde bir şey yok. Ablan bunu bilerek beklemiş olabilir mi? Ablan muhasebeci.', 'tulay_bekledi'],
      [N, 'Ablanın arkasında bir ses var. Televizyon değil. Bir dikiş makinesi. Ablan Ankara’daki evde, annenin makinesinin ikizi, eski bir makinede bir şey dikiyor. “Perde” diyor. “Yeni evim için. Henüz evim yok ama perdem var.”'],
      ['tulay', 'Hakan bugün evden eşyalarını topladı. Bir tek televizyonu aldı. Ve lazer metreyi. Gülmeyeceğim. Ama gülüyorum.'],
      [N, 'Ablan sesini alçaltıyor, sanki Ankara’daki boş evde biri dinliyormuş gibi. Kimse dinlemiyor. Ama on beş yıllık bir alışkanlık bir günde bitmiyor.'],
      ['tulay', 'Yorgunum. Annem öldüğünden beri yorgunum. Ama bu yorgunluk farklı. Bu sefer kendi işim için yorgunum.']],
      ipucu: 'Ablan yorgun ama ayakta. Ona ne verdiğin, finalde onun nerede duracağını belirler.',
      choices: [
        { t: '“İpek’i arayacağım. Sezin Hanım’la konuşsunlar. Sen uyu.”', to: 'g5b', set: 'abla_ipek', guven: { tulay: 1 }, toast: 'Ablan: “İki avukat. Hakan’ın bir avukatı var. İki bir.”' },
        { t: '“Gel İstanbul’a. Binanın son günlerinde burada ol. Annemin evinde.”', to: 'g5b', set: 'abla_davet', guven: { tulay: 1 }, toast: 'Ablan: “Son gün. Tamam. Makineyi de o gün alırım.”' },
        { t: '“Dinlen abla. Bu hafta hiçbir şey yapma. Telefonu kapat.”', to: 'g5b', set: 'abla_dinlen', toast: 'Ablan: “Telefonu kapatmayı bilmiyorum.” Sonra kapattı.' }] },

    g5b: { set: 'apartman', mood: 'gece', on: ['hayriye', 'dogan', 'necati', 'gulsen', 'haldun'], lines: [
      [N, 'Gece on bir. Pat. Işıklar gidiyor. Bütün mahalle. Sokak lambası, karşı binanın pencereleri, vincin kırmızı ışığı. Her şey.'],
      [N, 'Merdiven boşluğu zifiri. Aşağıdan Gülşen’in sesi: “Tebligat erken mi geldi?” Necati Bey’in sesi: “Hayır, arıza. Trafo.” Doğan Bey: “ANTALYA’DA BU OLMAZ!”'],
      [N, 'Kapılar açılıyor. Önce teyzeninki. Elinde bir mum, şamdanı pirinç, düğünlerden kalma. Sonra Gülşen, telefon feneriyle. Sonra Necati Bey, pilli bir fenerle; kırk yıldır deprem çantasında duran fener.'],
      [N, 'Kimse evine geri girmiyor. Birinci kat sahanlığında toplanıyorlar. Sen de iniyorsun. Elinde annenin çekmecesinden çıkan bir mum: doğum günü mumu, üstünde “3” yazıyor.'],
      [N, 'Gülşen mumu görünce gülüyor: “Kimin üç yaşı?” “Bilmiyorum” diyorsun. “Annem hep saklardı.” Teyze “Senin” diyor. “Senin üç yaşın. Bu merdivende üfledin. Ben de oradaydım.”'],
      [N, 'Üç yaş. Bu merdivende. Hatırlamıyorsun. Ama teyze hatırlıyor. Bu binanın bir hafızası var; sen onun içinde yaşadın ve haberin yok.'],
      [N, 'Doğan Bey basamağa oturuyor, dizlerini ovarak. “1972’de de elektrik kesilirdi” diyor. “Her hafta. Hayriye mum dikerdi, ben gitar çalardım. Necati şikâyet ederdi.” Necati Bey: “Hâlâ ederim.”'],
      [N, 'Haldun aşağıdan termosla çıkıyor. Çay. Taksicinin termosu her zaman doludur. Bardak yok; herkes kendi kupasını getiriyor. Teyze bir fincan, Necati Bey bir bardak, Gülşen bir saç boyası kabı. Temiz, diyor.'],
      [N, 'Mumun ışığında herkesin yüzü daha yaşlı ve daha genç görünüyor aynı anda. Gülşen birden soruyor: “Siz bu binanın en çok neyini özleyeceksiniz?”'],
      ['necati', 'Ben üçüncü basamaktaki oyuğu. Kırk yıl tamir ettirmedim. Bir bütçe hep vardı ama… ona basmamak hepimizin ortak bir şeyiydi.'],
      ['gulsen', 'Ben dokuzdaki kavgaları. Yalandı ama. Yine de. Bina bizi dinlerdi. Dinlenmek güzel bir şey.'],
      ['haldun', 'Ben balkonu. On buçukta. Biri “Üşüme” derdi.'],
      [N, 'Haldun bunu söylüyor ve Gülşen’e bakmıyor. Gülşen de ona bakmıyor. Ama Gülşen elini uzatıp Haldun’un montunun yakasını düzeltiyor.'],
      ['dogan', 'Ben hiç burada değildim ki özleyeyim. Elli üç yıl. Ama her gece buraya döndüm. Rüyamda. Bu merdivene.'],
      ['hayriye', 'Ben her şeyi. Ama en çok… bahçeyi. Babamın bostanını. Ondan geriye bir dut ağacı kaldı. Yeni binada dut olacak mı? Maketin ağaçları plastik.'],
      [N, 'Öğrencilerden biri gitarla iniyor. Doğan Bey gitarı istiyor. Akort ediyor, uzun uzun. Sonra bir şarkı çalıyor. Eski. Teyze ilk notada başını kaldırıyor; şarkıyı tanıyor. 1972’nin elektrik kesintilerinin şarkısı.'],
      [N, 'Muhtar mumun etrafında dolaşıyor. Kuyruğu bir an aleve yaklaşıyor. Beş kişi aynı anda “Muhtar!” diye bağırıyor. Kedi oturup yalanıyor. Hiçbir şey olmamış gibi. Bu binada kediler bile riskli yapıyla barışık.'],
      [N, 'Herkes sana dönüyor. Mumun ışığı senin yüzünde. Sıra sende.']],
      ipucu: 'Mumun ışığında herkes bir şey söyledi. Senin söylediğin, bu binada kime ne kadar ait olduğunu gösterir.',
      choices: [
        { t: '“Annemin mutfağını. Takvimi. Çaydanlığın kulpundaki bezi.”', to: 'g6', set: 'ozlem_mutfak', guven: { tulay: 1 }, toast: 'Teyze: “Takvimi sakla. Yeni evde as.”' },
        { t: '“Merdiveni. Sabah altı buçuğu. Poğaça kokusunu.”', to: 'g6', set: 'ozlem_merdiven', guven: { baran: 1 }, toast: 'Gülşen kahkaha attı. “Merdiven mi, merdivendeki mi?”' },
        { t: '“Sizi. Hepinizi. Bu sahanlığı. Bu geceyi.”', to: 'g6', set: 'ozlem_komsu', guven: { komsu: 1 }, toast: 'Necati Bey gözlüğünü çıkardı. Silmedi. Öyle tuttu.' }] },

    g6: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      [N, 'Gece yarısına doğru herkes evine çekiliyor. Mumlar kapı önlerinde kalıyor. Elektrik hâlâ yok. Sen son mumu toplamak için çıkıyorsun.'],
      [N, 'Telefonunun feneri. Merdivende biri oturuyor. Üçüncü katın basamağında. Baran. Elinde bir mum, yakmaya çalışıyor, çakmak tutmuyor.'],
      ['baran', 'Pastaneye gidecektim. Usta aradı, orada da elektrik yokmuş. Fırın çalışmıyor. Bu gece izinliyim. Elektrik idaresinden bir hediye.'],
      [N, 'Çakmağı ondan alıyorsun. Bir kere. İki kere. Üçüncüde yanıyor. Mum yanıyor. Baran’ın yüzü turuncu.'],
      [N, 'Yanına oturuyorsun. Merdiven dar. Omuz omuza. Aşağıdan kapı önlerinde unutulmuş mumların ışığı yükseliyor. Bina hâlâ biraz aydınlık; az önceki kalabalıktan kalan bir aydınlık.'],
      [N, 'İskelede “Kal” demiştin. Baran yanlış vapurdan inmişti. Şimdi bu basamakta, mumun ışığında, bir şey söylemiyor ama hâlâ burada.', 'izmir_kal_de'],
      [N, 'İskelede “Git” demiştin. Baran o gün sana “Bekler misin?” diye sormuştu. Cevap vermemiştin. Bu gece o soru basamağın üstünde, ikinizin arasında oturuyor.', 'izmir_git_de'],
      [N, 'İskelede “Ne yapacaksın?” diye sormuştun. Baran bilmediğini söylemişti. Bu gece hâlâ bilmiyor gibi. Ama bilmediğini sana söylemeyi seviyor.', 'izmir_sor'],
      [N, 'Kuzguncuk’taki ev. İki oda, bir fırın, bir incir. “Ev arkadaşı” demiştin. Baran şimdi bunu hatırlıyor: “O fırın sağlamdı” diyor. “Elektrik kesilse bile tüple çalışır.”', 'ev_baran'],
      ['baran', 'Biliyor musun, bu merdivende iki yıl geçti. Sabah altı buçuk. Bazen yedi. Ben poşet, sen uykusuzluk. Hiç karanlıkta oturmamıştık. Hep ışık sönünce biri düğmeye basardı.'],
      [N, 'Bu gece düğme çalışmıyor. Kimse basamaz. Işık gelene kadar karanlık. Mum yanıyor.'],
      ['baran', 'Bu sabah teyze bana bir şey anlattı. Annemin gelinliğini o dikmiş. Ben bilmiyordum. Fotoğrafını hiç görmedim. Babam bütün fotoğrafları kaldırdı, annem ölünce.'],
      [N, 'Mumun alevi Baran’ın yanık izinin üstünde titriyor. İz turuncu, sonra gölge, sonra yine turuncu. Bir izin bu kadar canlı görünmesi tuhaf.'],
      [N, 'Aşağıdan Doğan Bey’in gitarı hâlâ çalıyor. Yavaş. Aynı şarkı. Baran başını eğip dinliyor. “Bu annemin şarkısı” diyor. “Kafede de çalmıştı.” Bu şehirde bazı şarkılar insanı takip eder.'],
      [N, 'Baran’ın eli basamakta, senin elinin yanında. Bir parmak mesafe. Elektrik idaresinin bu gece ne kadar süreceği belli değil.']],
      ipucu: 'Bu gece ışık düğmesi çalışmıyor; karanlık sizin. Ne yaptığın, merdivendeki iki yılın neye dönüşeceğini belirler.',
      choices: [
        { t: 'Ona doğru eğil; mumun ışığında öp', to: 'g7', set: 'opucuk', guven: { baran: 1 }, toast: 'Mum titredi. Söndü. Kimse yeniden yakmadı.' },
        { t: 'Elini tut; parmaklarını parmaklarına geçir', to: 'g7', set: 'el_ele', guven: { baran: 1 }, toast: 'Baran gözlerini kapattı. Elini bırakmadı.' },
        { t: '“Bu bina karanlıkta daha güzel. Yıkılmadan önce bunu bilmek iyi.” Gül', to: 'g7', set: 'karanlik_espri', toast: 'Baran güldü. Mum güldü. Aşağıdan teyze “Sus!” dedi.' }] },

    g7: { set: 'apartman', mood: 'gece', on: ['hayriye'], lines: [
      [N, 'Eğiliyorsun. Baran da. Mum titriyor, söner. Karanlıkta, merdivenin üçüncü katında, iki yılın sonunda, bir öpücük. Kısa. Sonra uzun. Aşağıdan teyzenin sesi: “Mum söndü mü orada?” Kimse cevap vermiyor.', 'opucuk'],
      [N, 'Elini tutuyorsun. Parmakların onun parmaklarının arasına giriyor. Baran gözlerini kapatıyor. Un kokusu yok bu gece. Sadece mum, ve tavandan bir damla rutubet.', 'el_ele'],
      [N, 'Gülüyorsun. Baran gülüyor. Mum titriyor ama sönmüyor. Aşağıdan teyze “Sus!” diyor. “Gece yarısı gülünmez!” Siz daha çok gülüyorsunuz. Teyze de gülüyor; kapısının arkasında.', 'karanlik_espri'],
      [N, 'Bir saat sonra elektrik geliyor. Bütün ışıklar bir anda. Herkes gözünü kısıyor. Baran yukarı çıkıyor; “Yarın” diyor, “yarın kahvaltı.” Sen aşağı iniyorsun. Teyzenin kapısı aralık.'],
      [N, 'Teyze salonunda. Elektrik gelmiş ama o hâlâ mum ışığında oturuyor. Masada bir zarf. Tuncer Yapı logolu.'],
      ['hayriye', 'Gel. Otur. Bunu okumanı istiyorum. Bugün Tuncay getirdi. Elden.'],
      [N, 'Zarfta bir mektup. Tuncay Bey’in el yazısı. Kısa. “Hayriye Abla. İki oyunuz binanın kaderi. Sizden tek ricam: imzalayın. Karşılığında yeni binadaki yedi numaranın tapusunu Baran’ın adına yaparım. Nevin’in hatırına.”'],
      [N, 'Nevin’in hatırına. Tuncay Bey, karısının adını teyzeye karşı kullanıyor. Teyzenin kira sözleşmesinde yazan aynı iki kelime. Teyzenin en derin yerine dokunmuş.'],
      ['hayriye', 'Bu çocuğa bir ev. Kendi evi. Ben öldükten sonra da. Nevin bunu isterdi. Bilmiyorum yavrum. Ben de bir kere istemiştim babama bir ev. Cevat vermedi.'],
      [N, 'Teyze ağlamıyor. Ama mumun alevi gözlerinde titriyor. Muhtar dizinde uyuyor. Duvar saati on biri on yedi geçeyi gösteriyor; Nevin’in saati.'],
      [N, 'Bahçede teyzeye “karar senin” demiştin. Teyze şimdi kararın ağırlığını taşıyamıyor. Senden yine bir şey bekliyor.', 'oy_hayriye_karar'],
      [N, 'Mektubun altında Tuncay Bey’in imzası. Süslü, eğik. Melek Teyze’nin dosyasındaki imza, 1971’deki Cevat Altan’ın imzası. Hepsi aynı eğimde. Müteahhit imzası diye bir yazı türü var galiba.'],
      [N, 'Teyzenin masasında Baran’ın kira sözleşmesi de duruyor. El yazısı, tek sayfa. “Kira: Nevin’in hatırına.” Tuncay Bey’in mektubu da “Nevin’in hatırına” diye bitiyor. İki kâğıt, aynı iki kelime, iki ayrı hatıra.'],
      [N, 'Teyzenin yanında, sehpada, Tuncay Bey’in getirdiği yarım lacivert ceket katlı duruyor. Mankenden indirilmiş. Teyze bugün ona bakmış, belki son dikişi atmayı düşünmüş. İğne hâlâ yakasında takılı.'],
      ['hayriye', 'Bu çocuk babasından hiçbir şey almadı. Ne para, ne ev, ne soyadı… soyadı aldı ama kullanmıyor. Şimdi babası, benim elimden ona bir ev vermek istiyor. Ben aracı oluyorum. Terzi aracı.'],
      [N, 'Bahçede “yedi numaranın oyunu Baran’a sor” demiştin. Teyze şimdi o fikri hatırlıyor: “Baran’a sorsam, ne der biliyorum. Ama babasının hediyesi olduğu için hayır der. Doğru mu, bilmiyorum.”', 'oy_baran_sor']],
      ipucu: 'Bir ev, bir oğul, bir annenin hatırı. Teyzeye ne söylediğin, iki oyun kime gideceğini belirler.',
      choices: [
        { t: '“Kabul et teyze. Baran’ın bir evi olsun. Gerisini sonra konuşuruz.”', to: 'g8', set: 'hayriye_kabul_de', guven: { komsu: -1 }, toast: 'Teyze mektubu katladı. Çok dikkatli. Çok yavaş.' },
        { t: '“Reddet teyze. Bu bir rüşvet. Nevin olsa ‘Hayır’ derdi.”', to: 'g8', set: 'hayriye_ret_de', guven: { komsu: 1 }, toast: 'Teyze mumu üfledi. “Nevin hep hayır derdi” dedi. “Ben diyemezdim.”' },
        { t: '“Baran’a sor. Bu onun evi. Kendi kararı.”', to: 'g8', set: 'hayriye_baran_sor', guven: { baran: 1 }, toast: 'Teyze telefonu aldı. Baran’ın numarasını çevirdi. Kapattı. “Yarın” dedi.' }] },

    g8: { tel: { ad: 'Nilüfer Apt. Kat Malikleri', tur: 'grup' }, set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Teyze mektubu katlıyor. Çok dikkatli. Bir kumaşı katlar gibi. “Yarın Tuncay’la konuşurum” diyor. “Ama bu gece uyuyacağım. Uyuyabilirsem.”', 'hayriye_kabul_de'],
      [N, 'Teyze mumu üflüyor. “Nevin hep hayır derdi. Ben diyemezdim. Belki bu sefer derim.” Mektubu masaya koyuyor, üstüne Muhtar’ın mama kabını.', 'hayriye_ret_de'],
      [N, 'Teyze telefonu alıyor. Baran’ı arayacak. Arıyor. Bir çalış. Kapatıyor. “Yarın” diyor. “Bu gece çocuk mutlu. Merdivende gülüyordunuz. Bozmayayım.”', 'hayriye_baran_sor'],
      [N, 'Gece yarısı. Eve çıkıyorsun. Telefonun titriyor. Ana grup. Nilüfer Apartmanı Kat Malikleri. Tuncay Bey de bu grupta.'],
      [N, 'Gülşen bir mesaj yazmış. Uzun. Belli ki gizli grup için: “Arkadaşlar yarın sabah sekizde İpek’e gidiyoruz, Tuncay’ı bu hafta bitiriyoruz, kimse ona bir şey sızdırmasın, özellikle Necati.”'],
      [N, 'Ana gruba. Gizli değil. Tuncay Bey’in de olduğu gruba. Gece yarısını beş geçe.'],
      [N, 'Mavi tikler. Bir, iki, üç. Tuncay Bey: okundu. Necati Bey: okundu. Doğan Bey: “NE OLUYOR, BU HANGİ GRUP?”'],
      [N, 'Gülşen siliyor. “Bu mesaj silindi.” Ama Tuncay Bey okudu. Bir müteahhit bir mesajı okuduysa, silmek bir işe yaramaz.'],
      [N, 'Gülşen sana özelden yazıyor: “ÖLDÜM. YANLIŞ GRUP. NAPCAM.” Sonra bir ağlayan yüz. Sonra bir kuaför makası emojisi. Ne anlama geliyor, bilmiyorsun.'],
      [N, 'Gizli grubu sen kurmuştun. Gerçek Nilüfer. İki grup arasında bir parmak mesafe. Gülşen o parmağı yanlış yere basmış.', 'grup_gizli'],
      [N, 'Tuncay Bey yazıyor… Tuncay Bey yazıyor… Durdu. Bir şey yazmadı. Ama yazıyordu. Grup bunu gördü.'],
      [N, 'Necati Bey yazıyor: “Ben sızdırmam.” Sonra: “Artık.” Bu iki kelime kırk yıllık bir yöneticinin en kısa itirafı.'],
      [N, 'Gülşen bir ses kaydı daha atıyor, özelden sana. Ağlıyor mu gülüyor mu belli değil. “Dokuz yıldır o grup var, bir kere yanlış yazmadım. Bir kere! Bugün mü buldum?”'],
      [N, 'Ablan Ankara’dan, ana grupta: “Bu mesaj silindi ama ben okudum.” Sonra: “Gülşen Hanım, merak etmeyin, ben de dün Hakan’a yanlış mesaj attım. ‘Sevgili avukatım’ diye başlıyordu.”'],
      [N, 'Haldun yazıyor: “Gülşen bunu bilerek yaptı bence. Tuncay korksun diye.” Gülşen: “Ben o kadar zeki değilim.” Haldun: “Sen o kadar zekisin.” Grup bir an susuyor. Bu, iki yılın ilk iltifatı.'],
      [N, 'Herkes yine bir şey bekliyor. Gece yarısı. Bir altyazıcının işi tam da bu: herkes konuştuktan sonra son satırı yazmak.']],
      ipucu: 'Yanlış gruba düşen mesaj silindi ama okundu. Ne yazdığın, Tuncay Bey’in bu gece ne yapacağını etkiler.',
      choices: [
        { t: 'Yaz: “Gülşen Abla kuaför randevularını karıştırdı. Tuncay diye bir müşterisi varmış. Saç bitirme hizmeti.”', to: 'g9', set: 'yanlis_grup_espri', guven: { komsu: 1 }, toast: 'Doğan Bey: “HAHAHA.” Haldun: “Saç bitirme. Hahaha.” Tuncay Bey: sessiz.' },
        { t: 'Yaz: “Evet. Yarın avukata gidiyoruz. Tuncay Bey, siz de davetlisiniz.”', to: 'g9', set: 'yanlis_grup_sahiplen', guven: { komsu: 1 }, toast: 'Tuncay Bey: “Teşekkürler. Gelemeyeceğim. Başka randevum var.”' },
        { t: 'Hiçbir şey yazma; Gülşen’e özelden “Uyu abla” de', to: 'g9', set: 'yanlis_grup_sil', toast: 'Gülşen: “Uyuyamam.” Sonra: “Tamam.” Sonra çevrimdışı.' }] },

    g9: { set: 'apartman', mood: 'safak', son: true, on: [], lines: [
      [N, 'Grup kahkahaya boğuluyor. Doğan Bey: “HAHAHA SAÇ BİTİRME.” Haldun: “Saç bitirme. Ölüyorum.” Gülşen bir gülme emojisi. Tuncay Bey sessiz. Ama sessizliği gülünç değil; hesaplı.', 'yanlis_grup_espri'],
      [N, 'Tuncay Bey cevap veriyor: “Teşekkürler. Gelemeyeceğim. Başka bir randevum var.” Başka bir randevu. Kiminle? Saat gece yarısı. Bu adam randevularını gece ayarlar.', 'yanlis_grup_sahiplen'],
      [N, 'Gülşen çevrimdışı oluyor. Grup sessizleşiyor. Ama Tuncay Bey hâlâ çevrimiçi. Ekranda yeşil bir nokta. Bir saat. İki saat. Uyumuyor.', 'yanlis_grup_sil'],
      [N, 'Sabah altı. Uyuyamadın. Merdivenden ayak sesi. Baran. Bu sefer elinde iki poşet. Biri senin için, biri teyze için.'],
      [N, 'Baran poşeti kapı koluna asmıyor. Zile basıyor. Açıyorsun. Bir şey söylemiyor; gülümsüyor. Dün geceki karanlık hâlâ gözlerinde, ama aydınlık bir karanlık.'],
      [N, 'Dün gece merdivende bir mum sönmüştü. Baran bu sabah poşetin içine küçük bir mum koymuş. Yanına bir kâğıt: “Yedek.”', 'opucuk'],
      [N, 'Dün gece parmakları parmaklarının arasındaydı. Bu sabah poşeti uzatırken elleri yine aynı yere gidiyor. Kimse çekmiyor.', 'el_ele'],
      [N, 'Dün gece karanlıkta gülmüştünüz. Bu sabah Baran poşetin üstüne kalemle bir şey çizmiş: bir merdiven, bir mum, iki gülen surat.', 'karanlik_espri'],
      [N, 'Baran teyzenin poşetini almak için aşağı iniyor. Sen de iniyorsun. Birinci kat. Teyzenin kapısı.'],
      [N, 'Kapı kapalı. Ama kilitli değil. Üstünde bir kâğıt. Bantla yapıştırılmış. Titrek, büyük harflerle; bir terzinin harfleriyle.'],
      [N, '“Tuncay Bey’le görüşmeye gittim. Tapularımı da aldım. İkisini. Muhtar’a mama verin. Akşam dönerim. Belki. H.”'],
      [N, 'Baran kâğıdı okuyor. Poşet elinden kayıyor. Poğaçalar merdivene dökülüyor. Muhtar kapının arkasından miyavlıyor.'],
      [N, 'Merdivendeki poğaçalardan biri üçüncü basamaktaki oyuğa yuvarlanıp duruyor. Necati’nin bütçesi. Kırk yıldır orada. Bir poğaça bile oraya düşmeyi seçmiş.'],
      [N, 'Baran yere eğilip poğaçaları topluyor. Tek tek. Elleri titriyor. Bir tanesini Muhtar’a, kapının altından itiyor. Muhtar almıyor. Kedi teyzeyi bekliyor.'],
      [N, 'Baran telefonunu çıkarıyor. Bir isim arıyor. Rehberde “Baba” yok. “Tuncay Tuncer” var. On yıldır hiç aranmamış bir numara. Baran’ın başparmağı ekranın üstünde.'],
      [N, 'Tapularımı da aldım. İkisini. Saat altıyı beş geçiyor. Teyze ne zaman çıktı? Kimse görmedi. Bu binada ilk kez bir şey kimse görmeden oldu.']],
      gelecek: 'Hayriye Teyze iki tapusuyla Mecidiyeköy’deki plazaya gitti. Üçte iki onun çantasında. Ve Baran, babasının ofisine on yıldır ilk kez gitmek zorunda.' }
  }
};
