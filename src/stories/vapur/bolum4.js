import { N } from '../_ortak.js';
import { komiser, fehime } from './kadro.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 4: "Manşetteki Şüpheli"
// Biçim: src/stories/yali/bolum2.js başındaki açıklamayla aynı. Kanon ve sezon planı: docs/VAPUR_KANON.md.
// Yapı: Kadıköy Emniyeti, sorgu odası (sabah) -> koridor (Ece) -> emniyetin önü, sokak (öğle; Metin) -> iskele çay
// bahçesi (manşet, Tarık’ın telefonu, Bora) -> oyuncunun Moda’daki evi (gece; pano) -> kapıda bergamot (bölüm sonu).
// MEKÂNLAR: resmi_daire (Kadıköy Emniyet Müdürlüğü: sorgu odası, koridor), sokak (emniyetin önü, Kadıköy çarşısı),
//   kafe (Kadıköy iskelesinin karşısındaki çay bahçesi; Metin’in sabah altıda açılır dediği yer), apartman (oyuncunun
//   Moda’daki eski apartman dairesi: üçüncü kat, kitap yığınları, duvarda mantar pano, balkondan deniz görünür).
// YENİ KARAKTERLER: komiser (3. bölümden), fehime (Fehime Teyze, emniyette ifade verirken; sahnede).
//   Sahnede olmayanlar: Tarık Abi (Kıyı Haber’in sahibi ve editörü; yalnızca telefonda, anlatıcı aktarır),
//   Av. Suat Demirel (yalnızca anılır).
//
// Önceki bölümlerden okunan bayraklar: teslim_ettin / telefona_baktin / aramalara_baktin, ece_suclandi / ece_sakladin /
//   ece_teslim, metinle_gittin, reddettin / nazliyla_ciktin, komisere_gittin / teslim_oldun / sahne_senin, tanistin,
//   kapiyi_caldin / mesaj_attin, canta, roman_sordun, nazli_yaninda, odayi_aradin.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   feride_anlattin / sadece_saatler / avukat_istedin   sorguda ne anlattın
//   rapor_okudun / foto_baktin / ece_ifade              Komiserin üç dosyasından hangisine baktın
//   anlasma / yazacagim / pazarlik                      Komiserin şartı: zarf birlikte açılacak, yazmayacaksın
//   ece_ozur / ece_sordun4 / ece_gectin                 koridorda Ece
//   metinle_yurudun / eve_kostun / baba_sordun          emniyetin önünde Metin
//   tarik_soz / istifa / uc_gun                         Tarık Abi’nin telefonu
//   bora_ret / bora_soz / bora_kapi_sordun              Bora’nın teklifi
//   pano_nazli / pano_vakif / pano_telefon              panonun ortasına ne iğneledin
//   kapiyi_actin / kapidan_konustun / komiseri_aradin   gece yarısı kapıda Nazlı
// Güven: metin, ece, nazli, komiser (bu bölümden itibaren değişir).
// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk (gece yarısına on kala kapıda bergamot); görev v4_sorgu, yan v4_yan.
//   d1 bölündü -> g4saat (sıra): Komiser’e perşembe gecesini sırayla anlat -> g4_saat_dogru / g4_saat_karisik (d3’te Komiser’in defteri) -> g4d1 (d1’in kararı)
//   d5 bölündü -> g4koridor: emniyet koridorunda çay makinesi kavgası (Kemal Usta, Fehime Teyze, Ece; uzun konuşma) -> d5x süreli karar (8 sn, varsayılan ece_gectin)
//   d7 bölündü -> g4ara (ara, kafe plakası): Metin çay söylerken çay bahçesindeki manşetleri topla -> g4_gazete_toplandi / g4_gazete_kaldi (d8’de Bora) -> d7t (Tarık Abi)
//   d9 bölündü -> g4ece (sohbet): gece Ece yazıyor, bergamot -> g4_ece_iskele / g4_ece_durust / g4_ece_uzak (5. bölüm e8x’te) -> d9p (panonun ortası)

export const cast = { komiser, fehime };

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Perşembe gecesi son vapurda Cemal Ulubay öldü. Telefonu senin montunun cebinden çıktı.'],
    ['Kadıköy’de Komiser Feride’ye kendin gittin: “23.50 mesajına bakın.”', 'komisere_gittin'],
    ['Kadıköy’de herkesi büfeye topladın: “Kimin yaptığını söyleyeceğim.”', 'sahne_senin'],
    ['Kadıköy’de bileklerini uzattın: “Beni alın. Ama önce dinleyin.”', 'teslim_oldun'],
    ['Nazlı’nın peşinden yağmurlu güverteye çıktın.', 'nazliyla_ciktin'],
    ['Nazlı’nın güverte davetine gitmedin; Metin’in yanında kaldın.', 'reddettin'],
    ['Şafakta avukat aradı: vasiyet bir vakfa kalacaktı. Başkanı Nazlı Erk.']],
  gorevler: [
    { id: 'v4_sorgu', ad: 'Manşetteki şüpheli', alt: 'Şüpheli sensin. Bir komiser, bir koridor, bir manşet ve bir pano. Akşama kadar adını temize çıkar.',
      adimlar: [{ id: 'saat', ad: 'Komiser’e saatleri sırala' }, { id: 'dosya', ad: 'Üç dosyadan birini aç' }, { id: 'manset', ad: 'Manşetleri topla' },
        { id: 'tarik', ad: 'Tarık Abi’ye cevap ver' }, { id: 'pano', ad: 'Panonun ortasını seç' }], gerek: 3,
      odul: { set: 'v4_sorgu', guven: { komiser: +1 }, not: 'Komiser Feride defterine küçük bir not düştü: “Şüpheli saatleri benden iyi biliyor.”' } },
    { id: 'v4_yan', ad: 'Vapur dağıldı, yolcular kaldı', yan: true, alt: 'Ece, Kemal Usta, Fehime Teyze, Metin. Herkes bir yerde bir çay bekliyor.',
      adimlar: [{ id: 'ece', ad: 'Ece’ye bir cümle söyle' }, { id: 'metin', ad: 'Metin’le yürü' }, { id: 'mesaj', ad: 'Ece’nin mesajına cevap ver' }], gerek: 2,
      odul: { not: 'Kemal Usta emniyetin çay makinesine bir kâğıt yapıştırdı: “Bozuk. Para değil, kalp.”' } }],
  nodes: {
    g4soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısına on var. Moda’da bir apartmanın üçüncü katı. Merdiven ışığı söndü.'],
      [N, 'Kapının ardında birinin nefesi. Aralıktan ince bir koku sızıyor: bergamot.'],
      [N, 'Duvardaki mantar panonun ortası boş. Bir iğne masada bekliyor.'],
      [N, 'Bundan on beş saat önce iki plastik bardak çay var. Kadıköy Emniyeti. Sabah sekiz.']],
      next: 'd1' },

    // ---------- Sorgu odası ----------
    d1: { set: 'resmi_daire', bolum: 'Bölüm 4 · Manşetteki Şüpheli', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Bir gece önce bir cinayeti çözmeye çalışıyordun. Bu sabah o cinayetin şüphelisi olarak bir masanın önünde oturuyorsun. Kariyerinde hızlı bir rota değişikliği.'],
      [N, 'Kadıköy Emniyeti, sorgu odası, saat sekizi yirmi geçiyor.'],
      [N, 'Masada şeffaf bir poşet, içinde siyah, ince, ekranı çatlak bir telefon. Arkasındaki çıkartma okunuyor: Ulubay Yapım.'],
      [N, 'Gece boyunca montunun cebinde yatan telefon artık bir delil. Bir de senin hakkında kurulmuş bir cümle.'],
      [N, 'Kapı açılıyor ve Komiser Feride elinde iki plastik bardakla giriyor. Birini senin önüne koyuyor.'],
      ['komiser', 'Makine çayı. Vapurdakinin yanında içilmez, biliyorum. Ama sıcak.'],
      [N, 'Karşına oturup şapkasını masanın kenarına bırakıyor. Saçı sıkı bir topuz, gece boyunca tek bir tel bile kımıldamamış.'],
      [N, 'Defterini açıyor. Sayfa dolu, senin el yazından daha düzenli ve daha küçük harflerle.'],
      ['komiser', 'Telefonun üstünde üç kişinin parmak izi var. Cemal Ulubay’ın. Sevim Ulubay’ın. Bir de...'],
      [N, 'Bir de seninki: telefonu Sevim’in elinden çekip mesajlara girdin. Komiser bunu söylerken sesini yükseltmiyor, yalnızca kalemini masaya bırakıyor.', 'telefona_baktin'],
      [N, 'Bir de seninki: arama kaydına bakıp ekranı kaydırdın. Komiser bunu söylerken sesini yükseltmiyor, yalnızca kalemini masaya bırakıyor.', 'aramalara_baktin'],
      [N, 'Bir de kimsenin değil: telefona dokunmadın, ellerini kaldırdın. Komiser bunu söylerken kalemini ilk kez masaya değil, kulağının arkasına koyuyor.', 'teslim_ettin'],
      ['komiser', 'Sizinki çıkmadı. Bunu not ettim. Telefonu cebinize koyan kişi de eldiven giymiş ya da çok dikkatli tutmuş.', 'teslim_ettin'],
      ['komiser', 'Telefona dokunmak suç değil. Aptallık bile değil. Yalnızca benim işimi zorlaştırıyor.', '!teslim_ettin'],
      [N, 'Vapura binmeden önce herkesin önünde Cemal Ulubay’ın karşısına çıktın. Komiser bunu da biliyor, çünkü Bora üç kez anlatmış.', 'tanistin'],
      [N, 'Saat yirmi üçü yirmi dörtte kapısını çaldın, Kemal Usta görmüş. Komiser bunu da biliyor.', 'kapiyi_caldin'],
      [N, 'Saat yirmi üçü yirmi dörtte ona mesaj attın ve mesajın Cemal’in telefonunda iki mavi tikle okunmuş duruyor. Komiser bunu da biliyor.', 'mesaj_attin']],
      next: 'g4saat' },

    // Mini oyun (sıra): Komiser önce saatleri ister. (Saat yazılmaz; oyuncu geceyi hatırlar.)
    g4saat: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      ['komiser', 'Önce saatler. Sırayla. Benim defterimdeki sırayla aynı mı, bakacağım.'],
      [N, 'Kalemini masaya dik tutuyor. Bir saat ibresi gibi.']],
      ipucu: 'Gece bir e-postayla başladı, bir kapının açılmasıyla bitti. Ortada bir çay, bir fırtına, bir motor ve bir mesaj var.',
      oyun: { tur: 'sira', soru: 'Perşembe gecesini Komiser’e sırayla anlat.', hata: 3,
        kartlar: ['İsimsiz e-posta geliyor', 'Vapur Karaköy’den kalkıyor', 'Kemal Usta Birinci Mevki’ye çay götürüyor', 'Fırtına bastırıyor', 'Motor duruyor', '“Kapıyı kilitledim” mesajı düşüyor'],
        sonucMetni: { dogru: 'Komiser defterine bakıyor, sonra sana. Bir şey demiyor. Kalemini yatırıyor.', yanlis: 'Komiser iki satırın yerini değiştiriyor. “Yorgunsunuz” diyor. “Ya da bir şey karışmış.”' } },
      choices: [
        { t: 'Saatleri doğru sıraladın.', to: 'g4saat_iyi', sonuc: 'dogru', set: 'g4_saat_dogru', adim: 'v4_sorgu.saat' },
        { t: 'Saatler birbirine girdi.', to: 'g4saat_kotu', set: 'g4_saat_karisik' }] },

    g4saat_iyi: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      ['komiser', 'Aynı. Benimkiyle aynı. Bu ya iyi bir hafıza ya da iyi bir prova.'],
      [N, 'Hangisi olduğunu sormuyor. Defterine bir tik atıyor, küçük.']],
      next: 'g4d1' },

    g4saat_kotu: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      ['komiser', 'Motor çaydan önce durmadı. Kemal Usta çayı götürdüğünde ışıklar yanıyordu.'],
      [N, 'Defterine bir ok çiziyor. Senin yanlışından onun doğrusuna.']],
      next: 'g4d1' },

    g4d1: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      ['komiser', 'Size bir şey soracağım ve cevabınız bu dosyanın kalınlığını belirleyecek.'],
      ['komiser', 'Bu gece ne gördünüz? Ne düşündünüz değil. Ne gördünüz.'],
      [N, 'Çay bardağı avucunda yumuşuyor. Koridordan bir telsiz cızırtısı geçiyor, bir kapı çarpıyor.'],
      [N, 'Elinde saatler, bir koku, bir işaret ve adı söylenmemiş bir şüphe var. Ne kadarını vereceksin?']],
      ipucu: 'Bir komisere her şeyi anlatmak seni ona yaklaştırır ama seni de onun hikâyesine yazar. Susmak seni korur; yalnız da bırakır.',
      choices: [
        { t: 'Her şeyi anlat. Saatleri, kokuyu, noktalı virgülü. Ve aklındaki ismi.', to: 'd2a', set: 'feride_anlattin', guven: { komiser: +1 }, toast: 'Komiser Feride kalemini bıraktı ve yalnızca dinledi.' },
        { t: 'Yalnızca saatleri anlat. İsim verme.', to: 'd2b', set: 'sadece_saatler' },
        { t: '“Avukatım gelmeden konuşmayacağım.”', to: 'd2c', set: 'avukat_istedin', guven: { komiser: -1 }, toast: 'Komiser defterini kapattı.' }] },

    d2a: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Anlatıyorsun: Karaköy, kalası geçen yedi yolcu, yirmi üçü yirmi ikide götürülen çay.'],
      [N, 'Yirmi üçü yirmi sekizde lavaboya gidip saçları ıslak dönen bir kadın. Yirmi üçü ellide bir noktalı virgül.'],
      [N, 'Sonra bir isim söylüyorsun. Sesin söylemeden önce bir an duruyor, tıpkı bir kalemin kâğıttan kalkıp beklemesi gibi.'],
      [N, 'Nazlı Erk.'],
      [N, 'Komiser hiçbir şey yazmıyor. Kalemini bırakmış, ellerini birleştirmiş seni dinliyor ve gözleri bir kez bile saatine kaymıyor.'],
      ['komiser', 'Babası bu vapurun kaptanıymış. Kızı her perşembe arkasından binermiş. Romanı çalınmış.'],
      ['komiser', 'Dün gece de bir vakfın başkanı olacağını öğrendi. Önünde milyonlar duran bir kadın neden o milyonları verecek adamı öldürsün?'],
      [N, 'Bunu sana soruyor, ama aslında kendine soruyor. Sesi bir an yumuşayıp bir an sertleşiyor.'],
      ['komiser', 'Bilmiyordu, diyeceksiniz. Yüzünü gördüm. Gerçekten bilmiyordu.'],
      ['komiser', 'O zaman güdüsü para değil. Başka bir şey. Neydi?'],
      [N, 'Ad, diyorsun. Bir romanın kapağındaki ad.'],
      [N, 'Komiser uzun uzun yüzüne bakıyor, sonra defterini açıp tek bir kelime yazıyor. Ne yazdığını göremiyorsun.'],
      ['komiser', 'Bir ad için kimse öldürmez, derdim. Yirmi yıldır bu işi yapıyorum; artık demiyorum.']],
      next: 'd3' },

    d2b: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Saatleri anlatıyorsun, yalnızca saatleri. Kimin ne yaptığını değil, neyin ne zaman olduğunu.'],
      [N, 'Yirmi üçü on beş, kapı içeriden kilitlenir. Yirmi üçü yirmi iki, çay. Yirmi üçü yirmi sekiz, fırtına.'],
      [N, 'Yirmi üçü otuz sekiz, motor durur. Yirmi üçü elli, iki telefona aynı mesaj. Gece yarısını beş geçe, bir tepsinin yere düşüşü.'],
      [N, 'Komiser yazıyor. Senin her saatinin yanına başkalarının ifadesinden gelen başka bir saat ekliyor.'],
      ['komiser', 'Kimin adını söylemiyorsunuz? Söylemediğiniz bir ad var. Yüzünüzden okunuyor.'],
      [N, 'Hiçbir şey söylemiyorsun. Gazeteciliğin ilk dersi: sen sus, karşındaki sessizliği doldurur.'],
      [N, 'Ama Komiser Feride bu dersi senden önce almış ve o da susuyor. İki kişilik bir masada sessizlik çok uzun sürüyor.'],
      ['komiser', 'Peki. Kanıtı olmayan adı söylememek bir erdemdir. Ya da bir taktik.'],
      ['komiser', 'Hangisi olduğunu sonra anlarım.']],
      next: 'd3' },

    d2c: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, '“Avukatım gelmeden konuşmayacağım” diyorsun ve cümle odada büyüyüp duvara çarparak geri dönüyor.'],
      [N, 'Komiser defterini kapatıyor. Ne kızgın ne hayal kırıklığına uğramış, yalnızca beklediği bir şeyin gerçekleştiğini gören biri gibi.'],
      ['komiser', 'Hakkınız. Avukatınız var mı?'],
      [N, 'Yok. Kıyı Haber’in avukatı yok. Bir odası, iki bilgisayarı ve Tarık Abi’si var. Bunu söylemiyorsun.'],
      ['komiser', 'Baro birini yollar. Öğleden önce gelmez. Bu arada siz burada oturursunuz, ben de dışarıda başkalarını dinlerim.'],
      ['komiser', 'Ve bu vapurdaki herkes size dair bir şey söyleyecek. Siz kendinize dair hiçbir şey söylemeyeceksiniz.'],
      [N, 'Kalkıp kapıda duruyor.'],
      ['komiser', 'Bir şey söyleyeyim mi? Suçlular genelde ilk soruda avukat ister. Masumlar üçüncü soruda.'],
      ['komiser', 'Siz ilkinde istediniz. Bu bir şey kanıtlamaz. Ama not ederim.'],
      [N, 'Kapı kapanıyor ve bir saat boyunca kimse gelmiyor. Sonra kapı yeniden açılıyor. Komiser elinde üç dosyayla dönüyor, avukat yok.'],
      ['komiser', 'Baro meşgul. Ben de meşgulüm. Konuşmayın; yalnızca bakın. Bakmak hakkınızı ihlal etmez.']],
      next: 'd3' },

    d3: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser defterindeki saat sütununa bakıyor. Seninkiyle aynı sıra. “Saatleriniz düzgün” diyor. “Bu odada nadir.”', 'g4_saat_dogru'],
      [N, 'Komiser defterindeki saat sütununda iki ok çizili duruyor. Seninle onun arasında. Bir şey demiyor.', 'g4_saat_karisik'],
      [N, 'Komiser masaya kartonları solmuş, köşeleri kıvrık üç dosya koyuyor. Birinin üstünde kırmızı kalemle bir saat, birinde bir fotoğraf numarası, öbüründe bir isim yazıyor.'],
      ['komiser', 'Size bir şey göstereceğim. Neden gösterdiğimi sormayın; ben de bilmiyorum.'],
      ['komiser', 'Belki yirmi yıldır bu masada oturanların hiçbiri bu dosyaları benden önce görmeyi istemedi. Siz istiyorsunuz. Gözünüzden belli.'],
      [N, 'Birinci dosya telefon inceleme raporu: Cemal Ulubay’ın telefonundan çıkan her şey, satır satır.'],
      [N, 'İkinci dosya olay yeri fotoğrafları: Birinci Mevki ışıkta ve yakından. Ödül, halı, masa.'],
      [N, 'Üçüncü dosya üstünde Ece Dalgıç adı yazan, saat dördü kırk geçe alınmış bir ifade tutanağı.'],
      [N, 'Planlandı: 23.31. O satırı zaten görmüştün, birinci dosya sana yeni bir şey söylemeyebilir.', 'telefona_baktin'],
      [N, 'Ece’nin sandalda, brandanın altında sana anlattıkları aklında. Ama polise ne anlattığını bilmiyorsun.', 'ece_sakladin'],
      ['komiser', 'Birine bakın. Hepsine bakmanıza izin veremem; ben bile hepsine bakmaya korkuyorum.'],
      [N, 'Bunu söylerken yüzü hiç oynamıyor. Şaka mı itiraf mı, anlayamıyorsun. Galiba ikisi birden.']],
      ipucu: 'Her dosya başka bir kapıyı aralar. Bir saat, bir iz, bir ses; hangisi senin elinde eksikse onu seç.',
      choices: [
        { t: 'Telefon raporunu aç.', to: 'd3a', set: 'rapor_okudun', adim: 'v4_sorgu.dosya', delil: 'zamanli' },
        { t: 'Olay yeri fotoğraflarına bak.', to: 'd3b', set: 'foto_baktin', adim: 'v4_sorgu.dosya', delil: 'pecete' },
        { t: 'Ece’nin ifadesini oku.', to: 'd3c', set: 'ece_ifade', adim: 'v4_sorgu.dosya', delil: 'bergamot', guven: { ece: +1 } }] },

    d3a: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Rapor on iki sayfa: saatler, numaralar, mesajlar. Cemal Ulubay’ın son gecesi bir tablonun satırlarına dökülmüş.'],
      [N, 'Yirmi üçü yirmi iki: giden arama, rehberde tek harf, N, iki dakika on saniye.'],
      [N, 'Yirmi üçü yirmi dört: gelen mesaj. Senin mesajın, okundu.', 'mesaj_attin'],
      [N, 'Yirmi üçü otuz bir: bir uygulama açılmış, bir mesaj yazılmış, bir zaman seçilmiş.'],
      [N, 'Planlandı: 23.31. Gönderildi: 23.50. İki alıcı: Sevim ve N.'],
      [N, 'Yirmi üçü otuz birden sonra telefonun ekranı bir daha açılmamış. Ne bir arama ne bir dokunuş, on dokuz dakika boyunca karanlık bir ekran.'],
      [N, 'Sonra yirmi üçü ellide kendi kendine uyanmış, mesajı yollamış ve yeniden kararmış.'],
      [N, 'Bir şey daha: telefonun ekran kilidi yok, yıllardır yokmuş. Komiser parmağıyla o satırın altını çiziyor.'],
      ['komiser', 'Kilitsiz bir telefon. Bir masanın üstünde. Odaya giren herkes onu kullanabilirdi.'],
      ['komiser', 'Ölü bir adam, ölümünden yirmi dakika sonra mesaj yolluyor. Ya kendisi kurdu ya da başkası. Kendisi kurduysa neden noktalı virgül koydu?'],
      [N, 'Bu soruyu sana sormuyor, ama noktalı virgülü ondan önce sen söylemiştin ve gözleri sana dönüyor.', 'feride_anlattin'],
      [N, 'Raporu kapatıyorsun. On dokuz dakika. Bir ölüyü yaşatmak için yeter.']],
      next: 'd4' },

    d3b: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Fotoğraflar ışıkta, bütün çirkinlikleriyle duruyor. Gece göremediğin şeyleri şimdi görüyorsun.'],
      [N, 'Halıda Cemal Ulubay’ın bir eli, parmakları masanın ayağına uzanmış. Bir yüzük ve bir saat. Saat durmamış, ölümden habersiz işliyor.'],
      [N, 'Bronz vapur ödülünün yakın çekimi. Kaidesinin köşesinde koyu bir leke.'],
      [N, 'Sonra çok yakın bir çekim daha: kaidenin pürüzlü pirinç yüzeyinde beyaz, incecik iplikler. Pamuk gibi, kâğıt gibi.'],
      ['komiser', 'Peçete. Kâğıt peçete. Biri ödülü silmiş. Ödülün üstünde tek bir parmak izi yok; Cemal Ulubay’ınki bile yok.'],
      ['komiser', 'Kendi ödülüne dokunmayan bir yapımcı. Olur mu? Olmaz. Geçen ay aldı; herkese gösteriyordu.'],
      [N, 'Peçete. Sobanın yanında ıslak boynunu bir peçeteyle silen, sonra peçeteyi dört kez katlayıp kenarlarını tırnağıyla bastırarak cebine koyan bir kadın.', 'nazli_yaninda'],
      [N, 'Peçete. Uzaktan gördüğün bir kadın, ensesini silip peçeteyi dikkatle katlayarak cebine koyuyordu.', '!nazli_yaninda'],
      [N, 'Fotoğrafı bir süre elinde tutuyorsun ve Komiser seni izliyor.'],
      ['komiser', 'Bir şey mi hatırladınız?'],
      [N, 'Hatırladığını söylersen bir peçete bir kadına dönüşecek. Söylemezsen bir peçete, yalnızca bir peçete olarak kalacak.']],
      next: 'd4' },

    d3c: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Tutanak üç sayfa. Ece’nin sözleri bir memurun düz cümlelerine çevrilmiş, ama aralarından yine de onun sesi duyuluyor.'],
      [N, '“Yirmi üçü yirmide güverte kapısından girdim. Sözleşmem için yalvardım. Bardağı devirdim. Çıktığımda sağdı.”'],
      [N, '“Karanlıkta küpemi bulmak için yedek anahtarı aldım. İçeride biri daha vardı. Masanın yanında. Kâğıt hışırtısı.”'],
      [N, '“Yüzünü görmedim. Kokusunu aldım. Bergamot. Acı, keskin.”'],
      [N, 'Son satırın altında memurun notu: “İfade veren bu kokuyu daha önce bir yerden bildiğini, ama nereden bildiğini hatırlamadığını söyledi.”'],
      [N, 'Hatırlıyor. Sana güvertede, koridorun ucunda söyledi: Nazlı Abla’nın parfümü. Ama polise söylememiş.', 'delil_bergamot'],
      [N, 'Ece’yi salonun ortasında herkese gösterdin, ama ifadesinde senin adın hiçbir yerde geçmiyor. Seni anmamış bile.', 'ece_suclandi'],
      ['komiser', 'Bu kız ya çok iyi bir oyuncu ya da gerçekten korkmuş. Ben ikisinin farkını yirmi yıldır öğrenmeye çalışıyorum.'],
      ['komiser', 'Bergamot. Siz bu kokuyu bir yerden biliyor musunuz?'],
      [N, 'Ece’nin söylemediği adı sen söylersen onun yerine konuşmuş olursun. Komiser sana bakıyor ve bekliyor.'],
      [N, 'Tutanağı kapatmadan önce son sayfadaki imzaya bakıyorsun. Ece adının ilk harfini öyle büyük yazmış ki geri kalanı küçücük kalmış.']],
      next: 'd4' },

    d4: { set: 'resmi_daire', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser dosyaları toplayıp kenarlarını masaya vurarak hizalıyor ve ellerini üstlerine koyuyor.'],
      ['komiser', 'Sizi bırakacağım. Adli kontrol. Haftada iki gün imza, yurt dışına çıkış yok.'],
      ['komiser', 'Telefon cebinizden çıktı ama bu bir şey kanıtlamaz. Savcı da öyle düşünüyor. Şimdilik.'],
      ['komiser', 'Bir şey daha var. Avukat Suat Demirel’in elinde bir zarf duruyor. Üstünde sizin için yazılmış bir cümle.'],
      [N, '“Bana bir şey olursa, perşembe gecesi vapurdaki gazeteciye verin.” Sevim’in iskelede tekrarladığı cümle aklına geliyor.'],
      ['komiser', 'Savcılık zarfı yarın sabah açtıracak. Avukatın bürosunda. Siz de orada olacaksınız; muhatap sizsiniz.'],
      ['komiser', 'Benim şartım şu: O zarfta ne yazıyorsa, ben izin vermeden tek kelimesi bir sitede çıkmayacak.'],
      [N, 'Sesi sakin. Pazarlık eden birinin değil, kural koyan birinin sesi.'],
      [N, 'Altı aydır bu adam hakkında yazıyorsun ve şimdi o adam, ölmeden bir gün önce sana bir şey yazmış.']],
      ipucu: 'Komisere söz verirsen kapılar açılır ama kalemin bağlanır. Söz vermezsen kalemin serbest kalır; kapılar da kapanır.',
      choices: [
        { t: '“Söz veriyorum. Sizin izniniz olmadan tek kelime yok.”', to: 'd4a', set: 'anlasma', guven: { komiser: +1 }, toast: 'Komiser Feride elini uzattı. Sıkı bir el.' },
        { t: '“Ben gazeteciyim. Gerçeği yazarım; ne zaman yazacağıma ben karar veririm.”', to: 'd4b', set: 'yazacagim', guven: { komiser: -1 }, toast: 'Komiser bir şey demedi. Yalnızca not aldı.' },
        { t: '“Yazmam. Ama zarfın bir kopyası bende kalacak.”', to: 'd4c', set: 'pazarlik', toast: 'Komiser ilk kez gülümsedi. Çok kısa.' }] },

    d4a: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Elini uzatıyor ve sıkıyorsun. Eli kuru, sıcak, tırnakları kısa. Bir saniye fazla tutuyor, tartar gibi.'],
      ['komiser', 'İyi. Ben de size bir şey vereyim, karşılıklı olsun.'],
      ['komiser', 'Kaptan Hayri seyir defterini bize verdi. Bir sayfası eksik. Perşembe gecesinin sayfası değil; ondan sonraki.'],
      ['komiser', 'Yırtılmış. Kenarı düzgün değil; aceleyle. Kendisine sordum. “Çay döktüm, attım” dedi.'],
      [N, 'Kırk yıldır her şeyi yazan bir adam bir sayfayı çay döktü diye atar mı? Komiser bunu söylemiyor ama yüzünden okuyorsun.'],
      ['komiser', 'Bunu size neden söyledim, bilmiyorum. Belki siz de onun yüzüne bakıp yalan söyleyip söylemediğini anlarsınız.']],
      next: 'd5' },

    d4b: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser kalemini bir an havada tutup defterine kısa bir şey yazıyor.'],
      ['komiser', 'Haklısınız. Siz gazetecisiniz. Ben de polisim.'],
      ['komiser', 'Siz ne zaman yazacağınıza karar verirsiniz. Ben de ne zaman size bir şey anlatacağıma karar veririm.'],
      ['komiser', 'Şimdilik cevabım: hiçbir zaman.'],
      [N, 'Kapıyı açıp koridordaki memura imza kâğıtlarını ve adli kontrol tutanağını istiyor. Sesinde kızgınlık yok, yalnızca bir kapının kapanma sesi.'],
      [N, 'Masadan kalkarken bir an duruyor: “Yine de zarf açılırken orada olacaksınız. Bu sizin hakkınız, benim değil.”']],
      next: 'd5' },

    d4c: { set: 'resmi_daire', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiserin dudağının kenarı bir milim kalkıyor. Bu, bütün gece boyunca gördüğün en büyük gülümseme olabilir.'],
      ['komiser', 'Pazarlık. Gazeteciler pazarlık etmez, alır; polisler pazarlık etmez, verir. Siz ikisi de değilsiniz.'],
      ['komiser', 'Peki. Kopyası sizde kalsın. Ama o kopyayı bir kasaya koyacaksınız, masanıza değil.'],
      [N, 'Defterine yazıp sayfayı çevirerek sana gösteriyor. Altında senin adın ve bir çizgi, imza yeri.'],
      [N, 'İmzalıyorsun. Bir dakika önce şüpheliydin, şimdi bir anlaşmanın tarafısın. Bu odada iki şey arasındaki mesafe bir imza kadar.']],
      next: 'd5' },

    // ---------- Koridor ----------
    d5: { set: 'resmi_daire', mood: 'resmi_daire', on: ['ece', 'fehime'], lines: [
      [N, 'Koridor uzun ve linolyum, bir hastane koridoru gibi kokuyor. Duvar boyunca dizili plastik sandalyelerden birinde filesi kucağında Fehime Teyze oturuyor.'],
      [N, 'Sana el sallıyor: “Evladım, sen de mi? Bana dört saattir aynı şeyi soruyorlar. Ben uyuyordum diyorum, inanmıyorlar.”'],
      [N, 'Bir mandalina uzatıyor ve alıyorsun. Kabuğu hâlâ serin.'],
      [N, '“Uyuyordum” diyor bir daha, sana değil, mandalinaya, “kırk yıldır o vapurda uyurum, kimse inanmaz.” Gözlerini kapatmadan önce sana bir an çok uyanık bir bakış atıyor.']],
      next: 'g4koridor' },

    // Uzun karşılıklı konuşma: koridorun ucunda çay makinesi. Kemal Usta, Fehime Teyze, sonra Ece.
    g4koridor: { set: 'resmi_daire', mood: 'resmi_daire', on: ['kemal', 'fehime', 'ece'],
      tepki: [{ satir: 4, secenekler: [{ t: 'Hahaha, Migros!', y: 1, ifade: 'kahkaha', cevap: 'Gülme evladım, doğru söylüyorum.' }, { t: '(mandalinayı soy)', y: 0 }, { t: 'Teyze, sakin.', y: -1, cevap: 'Sakinim. Telsize vurmuyorum ben.' }] }], lines: [
      [N, 'Koridorun ucunda bir çay makinesi hırıldıyor. Önünde Kemal Usta. Sağ elinde plastik bardak, sol eliyle makineye vuruyor. Sağ elinin iki parmağı yok; vurmak sol elin işi.'],
      ['kemal', 'Otuz yıl vapurda çay demledim. Bu makine bana çay vermiyor. Bozuk para istiyor.'],
      ['fehime', 'Kemal, o telsiz. Polisin telsizine vurma, seni de içeri alırlar.'],
      ['kemal', 'Telsiz değil teyze, çay makinesi. Üstünde çay yazıyor.'],
      ['fehime', 'Bu devirde her şeyin üstünde bir şey yazıyor. Benim filemin üstünde Migros yazıyor. Ben Migros muyum?'],
      [N, 'Makine boş bir bardak düşürüyor. Sonra bir tane daha. Kemal Usta iki boş bardağa bakıyor, sonra sana.'],
      ['kemal', 'Sen nasıl içersin? Söyleme. Burada nasıl içersen iç, bu makine tek tip veriyor. Hiç tip vermiyor aslında.'],
      [N, 'Koridorun öbür ucunda bir kapı açılıyor. Bir memurun yanında Ece çıkıyor. Montunun kolları ellerinin üstüne çekilmiş.'],
      ['ece', 'Kemal Usta, o makineye vurma. Ben vurdum, bir saat fazladan ifade verdim.'],
      ['fehime', 'Gördün mü? Telsiz.'],
      ['kemal', 'Ece kızım, iyi misin? Çay ister misin? Yok, çay yok. Mandalina var. Teyze, ver bir tane.'],
      ['fehime', 'Mandalinalar sayılı. Biri hâlâ kayıp. Kimseye fazladan yok.'],
      [N, 'Fehime Teyze filesini göğsüne bastırıyor. Ece gülmemek için dudağını ısırıyor. Sonra gözleri seninkileri buluyor ve orada kalıyor.']],
      next: 'd5x' },

    d5x: { set: 'resmi_daire', mood: 'resmi_daire', on: ['ece', 'fehime'], sure: 8, lines: [
      [N, 'Ece’nin adımları yavaşlıyor. Kemal Usta makineyle kavgasına geri dönüyor; bu sefer daha sessiz.'],
      [N, '“Sen de” diye fısıldamıştı. Şimdi o iki kelimeyi yeniden söyleyecekmiş gibi duruyor, ama söylemiyor, yalnızca çenesini kaldırıyor.', 'ece_suclandi'],
      [N, 'Sandalda, brandanın altında ona montunu vermiştin. Şimdi bakışında bir teşekkür var, bir de senin için bir korku.', 'ece_sakladin'],
      [N, 'Kaptana “Buldum!” diye bağırmıştın. Ece bunu unutmamış, ama yüzünde kin yok, yalnızca yorgunluk.', 'ece_teslim'],
      [N, 'İlk harfi kocaman, gerisi küçücük imzasını atıp döner kapıya doğru yürüyor. Birazdan yanından geçecek.']],
      ipucu: 'Ece’ye ne dediğin, bu şehirde yanında kimin duracağını belirleyecek. Bir yalnızlık bazen bir cümleyle biter.',
      choices: [
        { t: 'Önüne geç: “Özür dilerim. Vapurda. Her şey için.”', to: 'd5a', set: 'ece_ozur', adim: 'v4_yan.ece', guven: { ece: +1 }, toast: 'Ece durdu.' },
        { t: '“Polise bergamotu neden söylemedin?”', to: 'd5b', set: 'ece_sordun4', adim: 'v4_yan.ece' },
        { t: 'Yol ver. Bir şey deme.', to: 'd5c', set: 'ece_gectin', guven: { ece: -1 }, varsayilan: true, toast: 'Ece kapıdan çıktı, dönmedi.' }] },

    d5a: { set: 'resmi_daire', mood: 'gece', on: ['ece'], lines: [
      [N, 'Önüne geçip özür diliyorsun. Cümle beklediğinden kısa çıkıyor, daha uzun olsun istiyorsun ama uzatacak kelime bulamıyorsun.'],
      [N, 'Ece bir süre sana bakıyor. Gözleri doluyor ve gözlerinin dolmasını istemediği için sinirleniyor.'],
      ['ece', 'Özür. Vapurda herkes özür diliyordu. Sen bir şey yapmadın ki.', '!ece_suclandi'],
      ['ece', 'Kâğıdı okudun. Herkesin önünde. Ben de olsam okurdum belki. Bilmiyorum.', 'ece_suclandi'],
      ['ece', 'Bu sabah menajerim aradı. Platform sözleşmeyi askıya almış. “Soruşturma bitene kadar.” Bitene kadar.'],
      ['ece', 'Bitmezse? Ben yirmi altı yaşındayım. İki yıl beklemek bana yirmi yıl gibi geliyor.'],
      [N, 'Burnunu çekip montunun koluyla siliyor, sonra ağlayan birinin gülüşüyle gülüyor.'],
      ['ece', 'Bak. Sen bu işi çözeceksin, değil mi? Yüzünden belli. Bırakmayacaksın.'],
      ['ece', 'Ben de bırakmayacağım. Numaramı al. Bir şey lazım olursa ara. Gece de olsa.'],
      [N, 'Telefonunu alıp numarasını kendisi yazıyor ve kaydederken adını “Ece” değil, “Sandal” yazıyor.', 'ece_sakladin'],
      [N, 'Telefonunu alıp numarasını kendisi yazıyor ve kaydederken adını yazmıyor, yalnızca bir yıldız koyuyor.', '!ece_sakladin']],
      next: 'd6' },

    d5b: { set: 'resmi_daire', mood: 'gece', on: ['ece'], lines: [
      [N, 'Soruyu sesini alçaltarak soruyorsun. Memur birkaç adım ötede telefonuna bakıyor.'],
      [N, 'Ece’nin yüzü bir an kapanıyor, sonra kızgın bir şekilde yeniden açılıyor.'],
      ['ece', 'Ne söyleyecektim? Bir parfüm. Bir koku. Yirmi yıldır bana ablalık yapan bir kadının kokusu.'],
      ['ece', 'Polise “Nazlı Abla” desem, ilk sorulacak şey ne biliyor musun? “Sen o odada ne arıyordun?” Ben o odadaydım. O değil, ben.'],
      ['ece', 'Koku bir delil değil. Ben bir deliliğim. Küpem, çizmem, rujum. Hepsi benim.'],
      [N, 'Sesi titriyor ama kırılmıyor. Bir sahneyi yüz kez prova etmiş birinin onu ilk kez gerçekten oynaması gibi.'],
      ['ece', 'Hem belki yanılıyorum. Belki herkes bergamot sürüyordur. Belki o koku başka birinin.'],
      ['ece', 'Ben kimseyi asmak istemiyorum. Bana yaptıklarını bir başkasına yapmak istemiyorum.'],
      [N, 'Bunu söylerken sana bakmıyor, ama cümle senin için. Vapurdaki o salonun ortası için.', 'ece_suclandi'],
      [N, 'Kapıya yürüyor ve döner kapının içinde bir an dönüp sana bakıyor. Cam onu ikiye bölüyor, yarısı içeride, yarısı sokakta.']],
      next: 'd6' },

    d5c: { set: 'resmi_daire', mood: 'gece', on: ['ece'], lines: [
      [N, 'Kenara çekiliyorsun ve Ece yanından geçiyor. Omuzlarınız değmiyor, aradaki boşluğu ikiniz de özenle koruyorsunuz.'],
      [N, 'Döner kapı dönüyor ve Ece dışarıda. Sokağın gürültüsü bir an içeri doluyor, sonra kapı onu da alıp götürüyor.'],
      [N, 'Fehime Teyze mandalinasını soyarken sana bakıyor ve kabuğu filesine koyuyor.'],
      [N, '“Kızcağız” diyor, “bütün gece kimse onun yanına oturmadı.” Bu bir sitem mi, bir gözlem mi, anlayamıyorsun.']],
      next: 'd6' },

    // ---------- Emniyetin önü ----------
    d6: { set: 'sokak', mood: 'safak', on: ['metin'], lines: [
      [N, 'Döner kapıdan çıkınca öğle güneşi gözlerini alıyor. Bir gece ve bir sabah boyunca gün ışığı görmemişsin. Şehir fazla parlak, fazla gürültülü, fazla normal.'],
      [N, 'Merdivenin dibinde, lacivert tulumunun üstüne eski bir mont geçirmiş biri kaldırıma oturmuş. Yanında bir poşet var.'],
      [N, 'Metin. Seni görünce kalkıyor, elinde poşetle ne yapacağını bilemiyor.'],
      ['metin', 'Simit. Sabah aldım. Soğudu tabii. Dört saattir buradayım.', 'metin>=3'],
      ['metin', 'Sen içerideydin, ben dışarıdaydım. Kaptan beni vapurdan yolladı, “git uyu” dedi. Uyuyamadım.', 'metin>=3'],
      ['metin', 'Kemal Abi’nin ifadesi bitince onu evine bıraktım. Sonra buraya geldim. Neden geldim, bilmiyorum.', 'metin<3'],
      ['metin', 'Yani biliyorum. Bir şey soracaktım. Unuttum.', 'metin<3'],
      [N, 'Makine dairesine inen merdivende on dört basamak boyunca elini tutmuştun. O sıcaklığı hâlâ hatırlıyorsun ve bu sabah aynı sıcaklıkla sana simit uzatıyor.', 'metinle_gittin'],
      [N, 'İskelenin karşısındaki çay bahçesinde bir çay sözü vermişti. Sabah altıda açar ve saat on iki. Altı saat geç kaldın.', 'reddettin'],
      [N, 'Güvertede Nazlı’yla tek başına kaldığını biliyor; “Bir daha tek başına çıkma” demişti ve yüzünde o cümlenin gölgesi var.', 'nazliyla_ciktin'],
      ['metin', 'Vapuru polis mühürledi. Karaköy’de bekliyor. Şirket “bakım” diyor, Kaptan “cenaze” diyor.'],
      ['metin', 'Kaptan bu sabah bir şey dedi bana. “Ben o kıza yirmi yıl bakmadım. Dün gece baktım.” Başka bir şey demedi.'],
      [N, 'Metin bunu söyleyip susuyor, sen de susuyorsun. O kızın kim olduğunu ikiniz de biliyorsunuz.'],
      [N, 'Telefonunun ekranı bildirimlerle titriyor, onlarca. Henüz bakmıyorsun.']],
      ipucu: 'Metin’le biraz yürürsen bu şehir sana daha yumuşak gelecek. Eve koşarsan hikâyeye yetişeceksin. Babasını sorarsan bir kapı aralanır ama başka biri kapanır.',
      choices: [
        { t: '“Yürüyelim. İskeleye kadar. Çayı şimdi içeriz.”', to: 'd7', set: 'metinle_yurudun', adim: 'v4_yan.metin', guven: { metin: +1 }, toast: 'Metin poşeti katladı, cebine koydu. Gülümsedi.' },
        { t: '“Sağ ol. Eve gitmem lazım; yazmam lazım.”', to: 'd6b', set: 'eve_kostun', guven: { metin: -1 }, toast: 'Metin başını salladı. Poşeti sana verdi.' },
        { t: '“Baban o vapurda tayfaymış. Yirmi yıl önce. O gece de orada mıydı?”', to: 'd6c', set: 'baba_sordun', toast: 'Metin’in yüzünden bir şey geçti.' }] },

    d6b: { set: 'sokak', mood: 'safak', on: ['metin'], lines: [
      [N, 'Teşekkür edip yazman gerektiğini söylüyorsun. Sesin kendi kulağına bile bahane gibi geliyor.'],
      [N, 'Metin bir şey demeden poşeti sana veriyor. İçinde iki simit daha var.'],
      ['metin', 'Peki. Yaz. Ama doğrusunu yaz.'],
      ['metin', 'İskele karşısındaki çay bahçesi. Bilirsin artık.'],
      [N, 'Taksiye binip arka camdan bakıyorsun. Metin ellerini montunun ceplerine sokmuş, kaldırımda duruyor.'],
      [N, 'Taksi köşeyi dönmeden fikrini değiştirip şoföre iskeleye gitmesini söylüyorsun. Eve gitmeden önce bir çay, yalnız.']],
      next: 'd7' },

    d6c: { set: 'sokak', mood: 'safak', on: ['metin'], lines: [
      [N, 'Metin’in yüzü bir an kapanıyor. Rüzgârla değil, birinin eliyle kapanan bir kapı gibi.'],
      ['metin', 'Babam mı? Kim söyledi?'],
      [N, 'Kendisi söylemişti, makine dairesinde, karanlıkta: “Babam bu vapurda tayfaydı.”', 'metinle_gittin'],
      [N, 'Mürettebat odasının duvarında bir kaptan ve bir kız çocuğunun fotoğrafı vardı. Tayfaları sormak senin işin.', 'odayi_aradin'],
      ['metin', 'Tayfaydı. On iki yıl. Rıza Kaptan’ın yanında.'],
      ['metin', 'O gece... o gece ben de vapurdaydım. On yaşındaydım. Babam beni yanına almıştı, cuma okul yoktu.'],
      [N, 'Duruyor. Bir şey söyleyecek, söylemiyor. Bunu kaçıncı kez yaptığını saymayı bırakmıştın. Şimdi yeniden saymaya başlıyorsun.'],
      ['metin', 'Kaptanın düştüğünü görmedim. Bir şey gördüm ama. Sonra anlatırım.'],
      ['metin', 'Ya da hiç anlatmam. Bilmiyorum. Babam yaşıyor; ona sor.'],
      ['metin', 'Gel. Çay. Bu konuyu da orada kapatırız.'],
      [N, 'Kapatırız. Kapatmak istediği bir konu. Bunu defterine yazmıyorsun, ama aklının bir köşesine iğneliyorsun.']],
      next: 'd7' },

    // ---------- İskele çay bahçesi ----------
    d7: { set: 'kafe', mood: 'kafe', on: ['metin'], lines: [
      [N, 'İskelenin karşısındaki çay bahçesinde plastik sandalyeler, sarı masa örtüleri ve martılar var. Kadıköy vapuru yanaşıyor ve insanlar kalası koşarak iniyor.'],
      [N, 'Garson iki bardak çay koyuyor. Metin senin bardağının yanına iki şeker diziyor, kendisininkine hiç koymuyor.', 'metinle_yurudun'],
      [N, 'Gülüyorsun. Şekerleri bu sefer o mu dizdi, sen mi istedin, hatırlamıyorsun, ama iki tane.', 'metinle_yurudun'],
      [N, 'Masada yalnızsın, garson tek bardak çay koyuyor ve iki şekeri sen atıyorsun. Karşındaki boş sandalyenin arkalığına bir martı konuyor. En azından biri sana eşlik ediyor.', 'eve_kostun'],
      [N, 'Sonra telefonunun ekranına bakıyorsun: yüz yirmi yedi bildirim.'],
      [N, 'En üstte bir haber sitesinin başlığı. Kıyı Haber değil, daha büyük, daha gürültülü bir site.'],
      [N, '“Son vapurda cinayet: Cemal Ulubay’ı takip eden gazeteci gözaltında.” Altında senin fotoğrafın.'],
      [N, 'Fotoğraf eski. Bir basın toplantısında elinde ses kaydediciyle Cemal Ulubay’a bir şey soruyorsun. Arkada Cemal’in yüzü bulanık, seninki pırıl pırıl net. Kader bazen fotoğrafçıdır.'],
      ['metin', 'Bakma onlara. Kimse senin yüzünü tanımıyor. Ben de tanımıyordum, iskelede. Bir kere gördüm, şimdi tanıyorum.', 'metin>=3']],
      next: 'g4ara' },

    // Mini oyun (ara): çay bahçesinde senin manşetin her masada. Garson gelmeden topla.
    g4ara: { set: 'kafe', mood: 'kafe', on: [], lines: [
      [N, 'Yan masadaki adam gazetesini katlıyor. Kapakta yüzün. Adam sana bakıyor, sonra gazeteye, sonra yine sana.'],
      [N, 'Çay bahçesi seni okuyor. Kalkıp manşetleri toplamak bir fikir. Kötü bir fikir. Ama bir fikir.']],
      ipucu: 'Gazete en çok oturulan yerde unutulur. Bir de çaycılar her şeyi tezgâha saklar.',
      oyun: { tur: 'ara', soru: 'Çay bahçesindeki manşetlerini topla.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Tezgâhın altında katlı bir gazete. Çaycı kenarına “şüpheli” yazıp çay hesabı tutmuş. Sen şüpheli, o iki çay.' },
          { yer: 'tabure', ad: 'Bar taburesi', t: 'Taburenin üstünde açık bir gazete. Fotoğrafının üstünde bir simit halkası. Yüzün susamlı.' },
          { yer: 'menu', ad: 'Menü tahtası', t: 'Tebeşirle yazılmış: “Bugün: simit, çay, şüpheli.” Elinle siliyorsun. Geriye “simit, çay” kalıyor. Daha iyi.' },
          { yer: 'tablo', ad: 'Küçük tablo', bos: true, t: 'Eski bir vapur resmi. Bacasından çıkan duman bir martıya benziyor. Martı sana benzemiyor. İyi.' },
          { yer: 'fanus', ad: 'Pasta fanusu', bos: true, t: 'Fanusun içinde dünkü revani. Dünkü revani de seni tanıyor gibi bakıyor.' },
          { yer: 'duvar', ad: 'Tuğla duvar', bos: true, t: 'Duvarda bir afiş: “Kayıp kedi: Pamuk.” Bugün kayıp olan sadece sen değilsin.' }],
        sonucMetni: { tamam: 'Üç manşet koltuğunun altında. Bahçe bir an seni okumayı bırakıyor. Çaycı sana bir bardak fazladan koyuyor.', eksik: 'Manşetler masadan masaya dolaşıyor. Sen topladıkça biri yenisini açıyor.' } },
      choices: [
        { t: 'Manşetleri topladın.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_gazete_toplandi', adim: 'v4_sorgu.manset' },
        { t: 'Manşetler bahçede kaldı.', to: 'g4ara_kotu', set: 'g4_gazete_kaldi' }] },

    g4ara_iyi: { set: 'kafe', mood: 'kafe', on: ['metin'], lines: [
      [N, 'Masana dönüyorsun, koltuğunun altında üç gazete. Metin çaylarla geliyor ve gazetelere bakıyor.', 'metinle_yurudun'],
      [N, 'Masana dönüyorsun, koltuğunun altında üç gazete. Bir martı onları senden almak istiyor.', '!metinle_yurudun'],
      ['metin', 'Bütün Kadıköy’ü mü toplayacaksın? Kadıköy büyük.', 'metinle_yurudun']],
      next: 'd7t' },

    g4ara_kotu: { set: 'kafe', mood: 'kafe', on: [], lines: [
      [N, 'Masana eli boş dönüyorsun. Yan masadaki adam gazetesini bu sefer ters tutuyor. Yüzün masaya bakıyor.'],
      [N, 'Kalabalık bir şehirde saklanmanın tek yolu, saklanmaya çalışmamakmış.']],
      next: 'd7t' },

    d7t: { set: 'kafe', mood: 'kafe', on: [], lines: [
      [N, 'Telefon çalıyor. Ekranda Tarık Abi.'],
      [N, 'Kıyı Haber’in sahibi, editörü, muhasebecisi ve bazen de çaycısı. Altı aydır dosyanı ona anlatıyorsun, o da altı aydır “Sabret” diyor.'],
      [N, 'Açıyorsun. Tarık Abi bağırmıyor ve bu, bağırmasından çok daha kötü.'],
      [N, '“Reklam veren iki şirket aradı. Avukatları aradı. Ulubay Yapım’ın avukatları aradı. Herkes aradı, sen hariç.”'],
      [N, '“Seni bir süre izne çıkarıyorum. Ücretli. Şimdilik. Senin için de iyi olur. Ne dersin?”']],
      ipucu: 'Tarık Abi’ye ne söylediğin, bu dosyanın senin adınla mı, başkasının adıyla mı yazılacağını belirler.',
      choices: [
        { t: '“Abi, bana güven. Gerçek haberi ben yazacağım. Senin sitende.”', to: 'd7a', set: 'tarik_soz', adim: 'v4_sorgu.tarik', toast: 'Tarık Abi uzun uzun sustu. Sonra “Peki” dedi.' },
        { t: '“İzin değil, istifa ediyorum. Seni bu işe karıştırmam.”', to: 'd7b', set: 'istifa', adim: 'v4_sorgu.tarik', guven: { metin: +1 }, toast: 'Bir kapı kapandı. Metin elini masanın üstüne, seninkinin yanına koydu.' },
        { t: '“Üç gün ver. Üç gün sonra ya bir haber ya bir istifa.”', to: 'd7c', set: 'uc_gun', adim: 'v4_sorgu.tarik', toast: 'Tarık Abi: “Üç gün. Dördüncü gün yoksun.”' }] },

    d7a: { set: 'kafe', mood: 'safak', on: [], lines: [
      [N, 'Tarık Abi bir süre hiçbir şey demiyor. Hattın öbür ucundan bir çakmak sesi geliyor, yıllardır bıraktığını söylediği o şey.'],
      [N, 'Sonunda “Peki” diyor, “yaz. Ama kanıtla yaz. Yarım haber, haber değildir, dedikodudur. Biz dedikodu sitesi değiliz.”'],
      [N, '“Biz her şey sitesiyiz ama dedikodu sitesi değiliz.” Bunu söylerken güldüğünü duyuyorsun. On yıllık, yorgun bir gülüş.'],
      [N, 'Telefonu kapatıyorsun. Bir söz verdin. Komisere de bir söz vermiştin ve ikisinin aynı masada nasıl oturacağını şimdilik bilmiyorsun.', 'anlasma'],
      [N, 'Telefonu kapatıyorsun. Bir söz verdin. Kalem hâlâ senin, ama Komiserin sana bütün kapıları kapattığını biliyorsun.', 'yazacagim'],
      [N, 'Telefonu kapatıyorsun. Bir söz verdin. Kasada duracak bir kopya, sitede duracak bir haber ve arada bir imza.', 'pazarlik']],
      next: 'd8' },

    d7b: { set: 'kafe', mood: 'safak', on: [], lines: [
      [N, 'İstifa ediyorsun ve cümle ağzından çıkarken kendi sesini tanımıyorsun.'],
      [N, 'Tarık Abi bir süre susuyor, sonra “Saçmalama” diyor, sonra “Peki”, sonra yine “Saçmalama.”'],
      [N, 'Sonunda “Bilgisayarın masanda duruyor” diyor, “ben kimseyi oturtmuyorum. Haberin olsun.” Ve kapatıyor.'],
      [N, 'Ellerin masanın üstünde. Artık bir işin yok. Bir basın kartın var, ama arkasında yazan site seni artık tanımıyor.'],
      [N, 'Metin elini masanın üstüne, seninkinin yanına koyuyor. Dokunmuyor, aradaki mesafe bir parmak.', 'metinle_yurudun'],
      [N, '“Benim de işim yok artık galiba” diyor, “vapur mühürlü; makinistsiz bir makine dairesi. İkimiz de işsiziz.” Gülüyor ve gülüşü sana da geçiyor.', 'metinle_yurudun']],
      next: 'd8' },

    d7c: { set: 'kafe', mood: 'safak', on: [], lines: [
      [N, '“Üç gün” diyor Tarık Abi, “üç gün sonra ya bana bir haber getirirsin ya da bir istifa mektubu.”'],
      [N, '“İkisini birden getirme. Ben ikisini birden okuyacak yaşta değilim.”'],
      [N, 'Telefonu kapatıyorsun. Üç gün. Bir cinayeti çözmek için kısa, bir istifa mektubu yazmak için uzun.'],
      [N, 'Defterini açıp bir sayfanın tepesine büyük harflerle ÜÇ GÜN yazıyorsun, sonra kendi büyük harflerine bakıp bir an Cemal Ulubay’ı düşünüyorsun.']],
      next: 'd8' },

    d8: { set: 'kafe', mood: 'gergin', on: ['bora', 'metin?metinle_yurudun'], lines: [
      [N, 'Masanın üstüne bir gölge düşüyor. Pahalı bir parfüm ve bayat bir konyak kokusu. Bora Ulubay.'],
      [N, 'Üstünde dün geceki takımı var, kravatı yok. Süet ayakkabıları kurumuş ama lekeleri kalmış.'],
      [N, 'Sormadan karşına oturup garsona bir işaret yapıyor. Garson gelmiyor, Bora’nın soyadı burada işe yaramıyor.'],
      [N, 'Bora koltuğunun altındaki gazetelere bakıyor. “Hepsini mi aldın?” diyor. “Benim fotoğrafım daha kötüydü. Kimse toplamadı.”', 'g4_gazete_toplandi'],
      [N, 'Bora masaya bir gazete bırakıyor. Senin manşetin, kahve lekeli. “Yan masada duruyordu” diyor. “Sana yakışmış.”', 'g4_gazete_kaldi'],
      ['bora', 'Seni aradım. Açmadın. Ben de buldum. Bu şehirde herkes bu çay bahçesine gelir; bir gün, bir yerden.'],
      [N, 'Metin ayağa kalkıp Bora’ya bakıyor. Bora ona bakmıyor bile.', 'metinle_yurudun'],
      ['metin', 'Ben şuradayım. İskelede.', 'metinle_yurudun'],
      [N, 'Metin uzaklaşıyor ama iskelenin korkuluğuna yaslanıp yüzünü bu tarafa çeviriyor.', 'metinle_yurudun'],
      ['bora', 'Babam sana bir zarf bırakmış. Bana bir şey bırakmadı. Anneme de. Bir vakfa.'],
      ['bora', 'Rıza Erk Vakfı. Biliyor musun ne demek bu? Babam, ömründe bir gün bir şey bağışlamadı. Bir garsona bahşiş bile.'],
      [N, 'Sesi yüksek ve etraftaki masalardan başlar dönüyor. Bora umursamıyor, ya da umursamamaya alışmış.'],
      ['bora', 'Vasiyet imzalanmadı. Cuma imzalanacaktı. Ölünce imzalanmadı.'],
      ['bora', 'Yani her şey annemle bana kalıyor. Ne şanslıyım, değil mi? Herkes bunu düşünüyor. Sen de düşünüyorsun.'],
      [N, 'Düşünüyorsun: bir vasiyet bir gün sonra değişecekti ve adam bir gün önce öldü. Bunu düşünmemek mümkün değil.'],
      ['bora', 'Sana bir teklifim var. O zarfta ne yazıyorsa bana söyle. Önce bana.'],
      ['bora', 'Borçlarım var. Kötü insanlara. Mirasa el koyacaklar. Zarfta beni kurtaracak ya da batıracak bir şey varsa, bilmem lazım.'],
      [N, 'Cebinden içinde para olduğu belli, kalın bir zarf çıkarıp masaya koyuyor.'],
      [N, 'Bora on biri kırkta babasının kapısını çaldığını ve cevap gelmediğini sana anlatmıştı. Bunu hatırlıyorsun ve o da hatırladığını biliyor.', 'delil_bora_kapi']],
      ipucu: 'Bora’nın parası bir kapı açar ama arkasında bir borç bırakır. Reddedersen bir düşman, sorarsan bir tanık kazanabilirsin.',
      choices: [
        { t: 'Zarfı geri it: “Param var. Ölen babanın mektubunu satmam.”', to: 'd8a', set: 'bora_ret', toast: 'Bora zarfı aldı. Gülmedi.' },
        { t: 'Parayı alma ama söz ver: “Sana haber vereceğim.”', to: 'd8b', set: 'bora_soz', toast: 'Bora ilk kez sana teşekkür etti.' },
        { t: '“Sana bir şey söylerim, sen de bana bir şey söyle: on biri kırkta sürgülü kapıdan ne gördün?”', to: 'd8c', set: 'bora_kapi_sordun', delil: 'bora_kapi', toast: 'Bora yutkundu.' }] },

    d8a: { set: 'kafe', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Zarfı parmağının ucuyla masanın öbür ucuna itiyorsun ve zarf bir şekerliğe çarpıp duruyor.'],
      [N, 'Bora önce zarfa, sonra sana bakıyor ve gülmüyor. Bütün gece ve bu sabah hep güldü, şimdi gülmüyor.'],
      ['bora', 'Tamam. Ölen babanın mektubu. Güzel cümle. Yaz onu da.'],
      ['bora', 'Benim babam bana hiç mektup yazmadı. Sana yazdı. Bunu düşün biraz.'],
      [N, 'Zarfı cebine koyup kalkıyor ve giderken sana değil, rüzgâra bir şey söylüyor.'],
      [N, '“Borç insanı öldürmez” diyor, “borçlu insanı öldürür.” Sonra kalabalığa karışıyor.']],
      next: 'd9' },

    d8b: { set: 'kafe', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Zarfı almıyorsun, ama Bora’ya söz veriyorsun: zarfta onu ilgilendiren bir şey varsa haber vereceksin.'],
      [N, 'Bora’nın omuzları bir an iniyor. Sanki dün geceden beri omuzlarını kulaklarında taşıyormuş.'],
      ['bora', 'Teşekkür ederim.'],
      [N, 'Bunu söylediğine kendisi de şaşırıyor. Kelime ağzında yabancı, otuz bir yılda kaç kez söylediğini hesaplıyor gibi.'],
      ['bora', 'Annem söylemez ama o da korkuyor. Babam ölmeden önce bize bir şey hazırlıyordu. Vasiyetten başka bir şey.'],
      ['bora', 'Bir mektup. Basın toplantısında okuyacaktı. “Herkes öğrenecek” diyordu. Neyi, bilmiyorum.'],
      [N, 'Herkes öğrenecek. Bu gece Cemal Ulubay her şeyi anlatacak. İsimsiz e-postanın cümlesi kafanın içinde bir çan gibi çalıyor.'],
      [N, 'Bora kalkıp zarfını cebine koyuyor: “Ararsın.” Soru değil. Emir kılığına girmiş bir rica.']],
      next: 'd9' },

    d8c: { set: 'kafe', mood: 'gergin', on: ['bora'], lines: [
      [N, 'Bora yutkunup gözünü zarftan ayırarak sana dikiyor.'],
      ['bora', 'Sürgülü kapı. Perde çekiliydi, dedim. Işık yanıyordu.'],
      ['bora', 'Bir şey daha var. Polise söylemedim. Kimseye.'],
      [N, 'Sesini alçaltıp masaya eğiliyor ve konyak kokusu yüzüne çarpıyor.'],
      ['bora', 'Kapının önündeki tahtalarda bir şey vardı. Bir peçete. Islak, buruşmamış. Katlanmış. Dört kere.'],
      ['bora', 'Rüzgâr onu almamıştı çünkü kapının pervazına sıkışmıştı. Ben eğildim, aldım. Sonra korktum, denize attım.'],
      ['bora', 'Neden attım bilmiyorum. Babamın kapısının önünde bir peçete. Kimin, neden. Kafam çalışmadı.'],
      [N, 'Güvertede Metin’le halat tutarken korkuluğun dibinde beyaz bir şey görmüştün ve rüzgâr senden önce kapmıştı. Demek bir değil, iki peçete.', 'guvertede'],
      [N, 'Dört kez katlanmış bir peçete. Bu katlayışı daha önce gördün, sobanın yanında ıslak bir boynu silen bir elde.', 'nazli_yaninda'],
      [N, 'Bora boş çay bardağını parmaklarının arasında çeviriyor. Bir tur. Bir tur daha.'],
      ['bora', 'Şimdi sen söyle. Zarfta ne var?'],
      [N, 'Bilmediğini söylüyorsun ve bu doğru. Bora sana ilk kez inanıyor, zarfını alıp kalkıyor.'],
      ['bora', 'Yarın öğrenirsin. Sonra bana söylersin. Bir peçete karşılığı.']],
      next: 'd9' },

    // ---------- Ev ----------
    d9: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Moda’da eski bir apartmanın üçüncü katı. Merdivenlerde kedi maması ve sabun kokusu, kapının önünde iki günlük gazete.'],
      [N, 'Balkondan deniz görünüyor. Kalamış’ın ışıkları, uzakta Haydarpaşa’nın karanlık kulesi. Bir vapur geçiyor ve ışıkları suda titriyor.']],
      next: 'g4ece' },

    // Mini oyun (sohbet): gece Ece yazıyor.
    g4ece: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Telefonun titriyor. Bilinmeyen bir numara. Sonra bir isim yerine bir yıl. Ece.']],
      ipucu: 'Ece bir şey soruyor ama asıl korktuğu başka. Cevabın, yarın onu nerede bulacağını belirler.',
      oyun: { tur: 'sohbet', kim: 'ece', soru: 'Ece yazıyor.', akis: [
        ['ece', 'numaranı kıyı haber’in sitesinden buldum. künyede yazıyor. dikkat et, herkes bulur', '!ece_ozur'],
        ['ece', 'ben. adımı yazmadım, yılı yazdım. kaydettin mi bari', 'ece_ozur'],
        ['ece', 'manşeti gördüm. fotoğrafın kötü çıkmış'],
        { secenek: [
          { t: 'Fotoğrafı Tarık Abi seçmedi. Daha kötüsü var.', y: 1, cevap: [['ece', 'daha kötüsü olamaz. kayıt cihazını öpüyor gibisin']] },
          { t: 'Manşet umurumda değil.', y: 0, cevap: [['ece', 'yalan. üç kere baktın, biliyorum']] },
          { t: 'Bunu söylemek için mi yazdın?', y: -1, cevap: [['ece', 'hayır. başka bir şey için']] }] },
        ['ece', 'emniyette bana bergamotu sordular. ben söylemedim. sen söyledin mi'],
        { secenek: [
          { t: 'Söyledim. Komiser’e her şeyi anlattım.', y: 0, sonuc: 'durust', if: 'feride_anlattin', cevap: [['ece', 'her şeyi. tamam. bari benden duyduğunu söyleme']] },
          { t: 'Söylemedim. Seninle konuşmadan söylemem.', y: 1, sonuc: 'yakin', if: '!feride_anlattin', cevap: [['ece', 'yarın vapur yok ama ben iskeledeyim. dörtte']] },
          { t: 'Bu bir ifade mi Ece?', y: -1, sonuc: 'uzak', cevap: [['ece', 'unut gitsin']] }] }],
        sonucMetni: { yakin: 'Ece bir vapur emojisi atıyor. Sonra bir çapa.', durust: 'Ece “tamam” yazıyor. Sonra bir şey daha yazıp siliyor.', uzak: 'Ece çevrimdışı. Ekranda yalnızca bir yıl.' } },
      choices: [
        { t: 'Ece yarın iskelede olacak.', to: 'g4ece_iyi', sonuc: 'yakin', set: 'g4_ece_iskele', guven: { ece: +1 }, adim: 'v4_yan.mesaj' },
        { t: 'Ece’ye doğruyu söyledin.', to: 'g4ece_iyi', sonuc: 'durust', set: 'g4_ece_durust', adim: 'v4_yan.mesaj' },
        { t: 'Ece’yi uzakta bıraktın.', to: 'g4ece_kotu', set: 'g4_ece_uzak' }] },

    g4ece_iyi: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Telefonu masaya ters koyuyorsun. Bergamot. İki kişi aynı kokuyu susuyor; biri artık susmuyor.']],
      next: 'd9p' },

    g4ece_kotu: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Telefonu masaya ters koyuyorsun. Ekranda bir yıl kalıyor, bir de “unut gitsin”. Unutmuyorsun.']],
      next: 'd9p' },

    d9p: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Çalışma masanın üstündeki mantar panoda altı aydır Cemal Ulubay dosyası duruyor: makbuzlar, fotoğraflar, iğneler, kırmızı ipler.'],
      [N, 'İğneleri tek tek söküyorsun: ışıkçılar, davalar, ödenmemiş yevmiyeler. Hepsi hâlâ doğru, ama hepsi artık başka bir hikâyenin dipnotu.'],
      [N, 'Defterinden yeni kâğıtlar koparıp her saati ayrı bir kâğıda yazıyorsun: yirmi üçü on beş, yirmi üçü yirmi iki, yirmi üçü otuz bir.'],
      [N, 'Sonra isimler: Nazlı, Ece, Sevim, Bora, Kemal, Hayri, Metin, Fehime Teyze, Fikret.'],
      [N, 'Cemal’in çantasındaki basın bülteni aklında: bir Cemal Ulubay hikâyesi, danışman Nazlı Erk. Bunu da bir kâğıda yazıyorsun.', 'canta'],
      [N, 'Nazlı’nın anlattığı roman aklında: yirmi iki yıl, babamın daktilosuyla. Bunu da bir kâğıda yazıyorsun.', 'roman_sordun'],
      [N, 'Panonun ortası boş. Her şeyin etrafında döneceği tek bir iğnelik yer.'],
      [N, 'Saat on biri geçiyor, perşembe gecesinden tam bir gün sonra. Ortaya neyi koyacaksın?']],
      ipucu: 'Panonun ortasına ne koyarsan, yarın her şeye onun gözüyle bakacaksın. Bir kişi, bir para, bir telefon.',
      choices: [
        { t: 'Ortaya Nazlı Erk’in adını iğnele.', to: 'd9a', set: 'pano_nazli', adim: 'v4_sorgu.pano', guven: { nazli: -1 } },
        { t: 'Ortaya “Rıza Erk Vakfı” yaz. Ölen adam neden her şeyini bıraktı?', to: 'd9b', set: 'pano_vakif', adim: 'v4_sorgu.pano', delil: 'vakif' },
        { t: 'Ortaya telefonu koy: neden senin cebin?', to: 'd9c', set: 'pano_telefon', adim: 'v4_sorgu.pano', guven: { komiser: +1 } }] },

    d9a: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Kâğıda adını yazıyorsun. Büyük harflerle değil, küçük, dik ve düzenli, tıpkı onun yazdığı gibi, fark etmeden.'],
      [N, 'İğneyi batırıyorsun. Mantar bir an direniyor, sonra kabul ediyor.'],
      [N, 'Kırmızı ipleri bağlıyorsun: lavaboya bir ip, ıslak saça bir ip, noktalı virgüle bir ip, Rıza Kaptan’ın sözüne bir ip.'],
      [N, 'Her ip ortadaki ada gidiyor ve pano bir örümcek ağına dönüyor. Ortasında bir isim, kımıldamadan bekliyor.'],
      [N, 'Bir şey eksik: vakıf, önünde milyonlar duran bir kadın. Bu ip hiçbir yere bağlanmıyor ve elinde sallanıyor.'],
      [N, 'İpi masanın kenarına bırakıyorsun. Bir dahaki sefere, diyorsun, bir dahaki sefere nereye bağlandığını bileceksin.']],
      next: 'd10' },

    d9b: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Kâğıda “Rıza Erk Vakfı” yazıp altına bir soru işareti, sonra bir tane daha koyuyorsun.'],
      [N, 'Cemal Ulubay: Bora’ya göre bahşiş vermeyen adam, senin dosyana göre ışıkçıların yevmiyesini ödemeyen adam.'],
      [N, 'Bu adam ölmeden bir gün önce, romanını çaldığı kadının babasının adına bir vakıf kuruyor ve her şeyini ona bırakıyor.'],
      [N, 'Suçluluk mu? Bir pazarlık mı? Bir kadının susmasının bedeli mi?'],
      [N, 'Ya da başka bir şey. Senin bilmediğin, yirmi yıl önce bir kasım gecesinde kalmış bir şey.'],
      [N, '“Yirmi yıl oldu, kimse hatırlamıyor.” Kemal Usta’nın kapıda duyduğu cümle. Vakfın hemen yanına, ikinci bir kâğıda iğneyi batırıyorsun: 2003.'],
      [N, 'Rıza Kaptan’ın öldüğü yıl. Bir adam bir yılı unutmak için her şeyini verir mi?']],
      next: 'd10' },

    d9c: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Kâğıda kötü bir telefon çiziyorsun. Ekranı çatlak bir dikdörtgen. Ortaya iğneliyorsun.'],
      [N, 'Neden senin cebin? Bora’nın sorusu. Salonda yedi cep vardı.'],
      [N, 'Çünkü sen yabancıydın, çünkü altı aydır onun hakkında yazıyordun, çünkü kapısını çaldın ya da ona yazdın.'],
      [N, 'Çünkü seni o vapura biri çağırdı. Biri seni o geceye hem tanık hem şüpheli olarak yazdı.'],
      [N, 'Telefonun yanına isimsiz e-postayı iğneliyorsun: saat 21.12, son vapur kimseyi beklemez.'],
      [N, 'İki kâğıt yan yana. Biri seni çağırdı, öbürü seni suçladı. Aynı el olabilir mi?'],
      [N, 'Komiser bu soruyu sorarken yüzünü hiç oynatmamıştı: ya çok şanssızsınız ya da biri sizi çok iyi tanıyor. Şimdi aynı soruyu, yüzünü oynatmadan sen soruyorsun.']],
      next: 'd10' },

    // ---------- Gece yarısı ----------
    d10: { set: 'apartman', mood: 'gergin', on: [], lines: [
      [N, 'Saat yirmi üçü elli. Balkondan uzaktan, Kadıköy’den son vapurun düdüğü geliyor. Bir gece önce sen o vapurdaydın.'],
      [N, 'Kapı çalıyor. İki kez, yumrukla değil, parmak boğumlarıyla, nazikçe.'],
      [N, 'Bu çalışı tanıyorsun. Bir gece önce bir kapıyı sen böyle çalmıştın.', 'kapiyi_caldin'],
      [N, 'Kalkıp kapıya yürüyorsun, ama gözetleme deliğinden bakmadan önce bir şey seni durduruyor.'],
      [N, 'Bir koku. Kapının altından, eşiğin aralığından içeri sızıyor. Limon kabuğu gibi, ama daha keskin.'],
      [N, 'Gözetleme deliğinden bakıyorsun. Merdiven ışığı sönük. Koyu renk bir palto, kalkık bir yaka ve elde kalın, kahverengi bir zarf.'],
      [N, 'Nazlı Erk.'],
      [N, 'Kapının öbür yanında sakince duruyor ve zile bir daha basmıyor. Bekliyor. Bekleyebilir. Yirmi yıl bekledi.'],
      [N, 'Adresini kimden aldı? Kıyı Haber’in sitesinde yazmıyor, rehberde yok, kimse bilmiyor.'],
      [N, 'Panonun ortasındaki isim seni izliyor ve elin kapı kolunda.', 'pano_nazli'],
      [N, 'Telefonunun ekranında Komiser Feride’nin numarası var. Akşam imza kâğıdının köşesine yazmıştı.']],
      ipucu: 'Kapıyı açarsan elindekini görürsün ama o da senin panonu görür. Kapının ardından konuşursan güvende kalırsın; bir şey eksik kalır.',
      choices: [
        { t: 'Kapıyı aç.', to: 'd10a', set: 'kapiyi_actin', guven: { nazli: +1 } },
        { t: 'Açma. Kapının ardından konuş: “Ne istiyorsun?”', to: 'd10b', set: 'kapidan_konustun' },
        { t: 'Önce Komiseri ara. Sonra kapıyı aç.', to: 'd10c', set: 'komiseri_aradin', guven: { komiser: +1, nazli: -1 } }] },

    d10a: { set: 'apartman', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Kapıyı açıyorsun ve Nazlı eşikte duruyor. Merdiven ışığı tam o anda sönüyor ve yüzü yarı karanlıkta kalıyor.'],
      ['nazli', 'Geç oldu, biliyorum. Ama sen de geç yatıyorsun. Işığın yanıyordu.'],
      [N, 'İçeri girmiyor, eşikte duruyor. Gözü omzunun üstünden içeriye, masaya, balkona, panoya kayıyor.'],
      [N, 'Panoyu, ortasındaki kâğıdı görüyor: kendi adı, kendi el yazısına benzeyen bir yazıyla.', 'pano_nazli'],
      [N, 'Gülümsüyor. Kızgın değil, bir yazarın birinin kendi kitabını okuduğunu gördüğündeki gülümsemesi.', 'pano_nazli'],
      [N, 'Panoyu görüyor. Ortasındaki kâğıtta babasının adı var ve bir an gözlerini kapatıyor.', 'pano_vakif'],
      [N, 'Panoyu görüyor. Ortasında bir telefon çizimi. Bir an, çok kısa, dudağı bir şey söyleyecekmiş gibi kıpırdıyor.', 'pano_telefon']],
      next: 'd11' },

    d10b: { set: 'apartman', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Kapıyı açmıyorsun. Alnını tahtaya dayayıp ne istediğini soruyorsun.'],
      [N, 'Bir süre ses gelmiyor, sonra tahtanın öbür yüzüne bir avuç dayanıyor ve tahta hafifçe gıcırdıyor.'],
      [N, 'Bir gece önce bir kapının iki yanında iki kişi daha böyle durmuştu, sen ve Metin. Şimdi aynı şeyin karanlık aynası.', 'metin_kapida'],
      ['nazli', 'Akıllısın. Açma. Ben de açmazdım.'],
      ['nazli', 'Sana bir şey getirdim. Kapının önüne bırakacağım. Ben merdivenden inince alırsın.'],
      [N, 'Zarfın eşiğe bırakıldığını duyuyorsun. Sonra ayak sesi değil, yalnızca bir nefes. Hâlâ orada.']],
      next: 'd11' },

    d10c: { set: 'apartman', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Telefonu kulağına götürüyorsun ve ikinci çalışta açılıyor. Komiser Feride uyumuyormuş.'],
      [N, 'Fısıldıyorsun: kim, nerede, saat kaç. Komiser hiçbir şey sormadan yalnızca dinliyor.'],
      [N, '“Kapıyı açın” diyor, “hattı kapatmayın. Telefonu cebinize koyun. Ben dinliyorum.”'],
      [N, 'Ekranı açık telefonu cebine koyup kapıyı açıyorsun.'],
      [N, 'Nazlı eşikte. Gözü önce sana, sonra cebine kayıyor ve gülümsüyor, bir öğretmenin iyi cevap veren öğrencisine gülümsemesi.'],
      ['nazli', 'Komiser Hanım’a iyi geceler. Ben uzun kalmayacağım.']],
      next: 'd11' },

    d11: { set: 'apartman', mood: 'gergin', on: ['nazli'], son: true, lines: [
      ['nazli', 'Romanımın bir kopyası. Daktilo yazısı. İlk bölümü.'],
      ['nazli', 'Polis Cemal’in çantasındakini aldı. Bu benim. Yirmi iki yıldır yatağımın altında duruyordu.'],
      [N, 'Zarf ağır ve kenarları yumuşamış. Üstünde dik, düzenli bir el yazısıyla tek bir kelime: Okuyucuya.'],
      ['nazli', 'Herkes benim yaptığımı düşünecek. Sen de düşünüyorsun. Yüzünden okunuyor; hep okunuyordu.'],
      ['nazli', 'Düşün. Ama önce oku. Bir insanı yargılamadan önce onun yazdığını oku. Bunu Cemal hiç yapmadı.'],
      [N, 'Kapının altından gelen not artık cebinde değil, panoda bir iğnenin ucunda: sen değilsin. Biliyorum. Aynı el şimdi sana bir roman uzatıyor.'],
      ['nazli', 'Vakfı bilmiyordum.'],
      [N, 'Bunu söylerken sesi değişiyor. Bütün gece hiç değişmeyen ses bir kelimede kırılıyor: vakıf.'],
      ['nazli', 'Yemin ederim bilmiyordum. Babamın adını taşıyacak bir vakıf. Başkanı ben. Yirmi yıl bana adımı vermeyen adam...'],
      [N, 'Cümlesini bitirmiyor, bitiremiyor. Yakasını düzeltiyor.'],
      ['nazli', 'Yarın zarf açılacakmış. Senin zarfın. Avukatın bürosunda.'],
      ['nazli', 'Bir şey söyleyeyim mi? Cemal mektup yazamazdı. Ömründe tek bir mektup yazmadı. Kâğıda bağırırdı.'],
      ['nazli', 'O zarfta ne yazıyorsa, onu yazdırmak için birine çok ihtiyacı olmuş demektir. Sana.'],
      [N, 'Merdivene dönüp ilk basamakta duruyor ve arkasını dönmeden konuşuyor.'],
      ['nazli', 'İyi geceler. Okuduğun zaman bana bir cümle söyle. Yalnızca bir cümle. Hangisini sevdiğini.'],
      [N, 'Ayak sesleri iniyor, apartmanın dış kapısı kapanıyor ve koku merdivende bir süre daha kalıyor.'],
      [N, 'Telefon cebinde ve hattın öbür ucunda Komiser Feride: “Kokuyu ben de duydum sanki.” Şaka mı yapıyor, bilmiyorsun. Komiserin şakaları da ifadesiz.', 'komiseri_aradin'],
      [N, 'Masaya oturup zarfı açıyorsun: sararmış kâğıtlar, daktilonun hafif yamuk harfleri, e harfi her seferinde biraz yukarıda.'],
      [N, 'İlk sayfa: Son Vapur. Roman. Nazlı Erk. 2004. Bir alt satırda: Babama.'],
      [N, 'İlk cümleyi okumak için sayfayı çeviriyorsun, ama okumadan önce gözün sayfanın kenarına takılıyor.'],
      [N, 'Kenara kurşun kalemle, yeni, dik, düzenli, küçük bir el yazısıyla, bu gece yazılmış bir not düşülmüş.'],
      [N, '“Bu romanın son bölümünü babam yaşadı. Ben hayal ettim. Biri ise gördü. O kişi hâlâ o vapurda.”'],
      [N, 'Kim? Ve bunu sana, bir cinayetin ertesi gecesi, neden kendi eliyle getirdi?'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Noktasız Mektup. Mühürlü zarf açılıyor. Büyük harflerle, tek bir noktalama olmadan, ölü bir adam sana yirmi yıllık bir geceyi anlatıyor.' }
  }
};
