import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 4: "TostLab’den Teklif Var"
// Kanon: docs/DUKKAN_KANON.md
// Mekânlar: kafe (dükkân, sabah), ofis (Maslak, TostLab'in yirminci katı), sokak (dükkân önü), kafe (gece).
// KARAKTERLER: riza, tuncay, emre, sevgul, cansu, melis, kerem.
// Okunan önceki bayraklar: kart_al / kart_yirt / kart_riza, kuyruk_tuncay, kerem_karsiya, kasar_ortak, fenomen_red / fenomen_mutfak,
//   yorum_incele, kerem_yardim, melis_fikir, emre_isci / emre_staj / emre_yok, menu_avokado / menu_klasik / menu_hibrit.
// Bu bölümün bayrakları:
//   makine_tuncay / makine_tava / makine_kapat      makinesiz sabah
//   teklif_rakam / teklif_emekli / teklif_kalk      TostLab sunumunda
//   melis_git / melis_sus / melis_saka              asansörde Melis
//   riza_anlat / riza_sakla / riza_sor              teklifi Rıza Dayı'ya
//   kerem_dinle / kerem_sor / kerem_gec             Kerem'in uyarısı

export const cast = {};

export const bolum4 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev d4_teklif, yan d4_yan. d2 süreli karar (varsayılan melis_sus).
  //   d0c -> g4sohbet (sohbet): gece Melis yazıyor, yarınki sunum -> g4_melis_hazir / g4_melis_tek (d1’de lobide anılır) -> d1
  //   d4b -> g4ara (ara): denetimden önce gece temizlik; tezgâhın altında turuncu plastik fare kapanı, tuğlada yeni açılmış delik ->
  //     g4_tuzak / g4_temiz_ama (d5’te anılır) -> d4c
  start: 'g4soguk',
  onceki: [
    ['Cansu’nun kartını yırttın. TostLab’e kapıyı kapattın.', 'kart_yirt'],
    ['Cansu’nun kartını cebine koydun.', 'kart_al'],
    ['Fenomenin teklifini geri çevirdin.', 'fenomen_red'],
    ['Menüye avokado girdi. Rıza Dayı bıyığının altından küfretti.', 'menu_avokado'],
    ['Menüde avokado yok. Emekli tostu otuz lira, klasik.', 'menu_klasik'],
    ['Gece kırk yıllık tost makinesi yandı. Rıza Dayı taburesinde uyuyakaldı.']],
  gorevler: [
    { id: 'd4_teklif', ad: 'Teklifi tart', alt: 'Makine yandı, kuyruk seksen kişi, Maslak’ta turuncu bir teklif bekliyor.',
      adimlar: [{ id: 'makine', ad: 'Makinesiz sabahı kurtar' }, { id: 'rakam', ad: 'Teklifin rakamını öğren' }, { id: 'riza', ad: 'Rıza Dayı’yı karanlıkta bırakma' }, { id: 'tuzak', ad: 'Denetimden önce dükkânı tara' }], gerek: 3,
      odul: { set: 'd4_teklif', guven: { riza: +1 }, not: 'Rıza Dayı yeni makineye bir ad koydu: “Çırak.” Kaşarı hâlâ tanımıyor.' } },
    { id: 'd4_yan', ad: 'Maslak’tan sağ dön', yan: true, alt: 'Altı yıl her sabah gittiğin bina. Bu sefer yaka kartın yok.',
      adimlar: [{ id: 'melis', ad: 'Melis’le sözleş' }, { id: 'asansor', ad: 'Asansörde Melis’e bir yol göster' }, { id: 'kerem', ad: 'Kerem’den bir gece nöbeti iste' }], gerek: 2,
      odul: { not: 'Melis dükkâna bir yaka kartı bırakacak, boş. Üstünde kalemle: “Rıza’nın Yeri. Kadrolu.”' } }],
  nodes: {
    g4soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Yirminci kat. Her yer turuncu. Duvarlar, koltuklar, fincanlar.'],
      [N, 'Ekranda bir slayt. Bıyıklı bir dedenin yüzü bir tost paketinin üstünde, çizgi film gibi.'],
      [N, 'Masanın altında biri telefonunda hesap makinesi açmış. Bir, beş, sıfır, sıfır, sıfır, sıfır, sıfır.'],
      [N, 'Bu slayttan önce kırk yıllık bir makine soğuyacak. Sabah beş buçuk, Feriköy.']],
      next: 'd0' },

    d0: { set: 'kafe', mood: 'safak', bolum: 'Bölüm 4 · TostLab’den Teklif Var', on: ['riza', 'emre'], lines: [
      [N, 'Sabah beş buçuk. Kuyrukta seksen kişi. Üç çadır. Biri termosla çay dağıtıyor, kendi getirdiği. Biri gitar çalıyor. Bir tost kuyruğu bir festivale dönmüş. Ve senin tost makinen yok.'],
      [N, 'Makine tezgâhın üstünde, beyaz tozun altında, kömür. Rıza Dayı gece eve gitmemiş. Taburesinde uyuyakalmış. Sen gelince uyanıyor, makineye bakıyor, sonra sana.'],
      ['riza', 'Yeni makine bin dolar. Almanya malı. Türkiye’de yenisini alırsın ama aynı olmaz. Benim makinem kırk yıl kaşar yedi. Yeni makine kaşarı tanımaz.'],
      [N, 'Kuyruk bekliyor. Tost makinesi yok. Seçenekler: Tuncay’ın kokoreç ızgarası, karşıda, demir, büyük, alevi gürül gürül. Ya da Rıza Dayı’nın annesinin usulü: tava tost, iki tava arasında, ocakta. Yavaş ama tarihi. Ya da bugün kepengi açmazsın.'],
      [N, 'Tuncay karşıda kepengi açıyor. Kuyruğu görüyor. Makineyi görüyor, camdan. Kaşlarını kaldırıyor. Bir şey anlamış.', '!kerem_karsiya'],
      [N, 'Tuncay karşıda kepengi açıyor. Kuyruğu görüyor. Dün kendi kaldırımına cezasını sen yazdırdın. Sana bakmıyor. Ama makineyi camdan görüyor. Bir şey anlamış.', 'kerem_karsiya'],
      [N, 'Emre yanında. Halka ışığı bu sefer kapalı. “Abi/abla, kuyruğa ne diyeceğiz?” diye fısıldıyor.', '!emre_yok']],
      ipucu: 'Makinesiz bir sabah. Kimin kapısını çaldığın, ya da hangi eski usule döndüğün, kuyruğun ve mahallenin seni nasıl hatırlayacağını belirler.',
      choices: [
        { t: 'Karşıya geç. “Tuncay abi, ızgaranı bir sabahlığına ödünç verir misin?”', to: 'd0b', set: 'makine_tuncay', guven: { mahalle: +1 }, adim: 'd4_teklif.makine' },
        { t: 'Ocağı yak, iki tava al. “Rıza Dayı, anneannemin usulünü göster.”', to: 'd0b', set: 'makine_tava', guven: { riza: +2 }, adim: 'd4_teklif.makine' },
        { t: 'Kuyruğa çık: “Bugün kapalıyız. Makine yandı. Herkese yarın bir çay borcumuz var.”', to: 'd0b', set: 'makine_kapat', guven: { kasa: -1 } }] },

    d0b: { set: 'kafe', mood: 'safak', on: ['tuncay', 'riza'], lines: [
      [N, 'Karşıya geçiyorsun. Tuncay seni dinliyor. Kollarını kavuşturmuş.', 'makine_tuncay'],
      ['tuncay', 'Izgaramı mı istiyorsun? Benim kokoreç ızgaramı? Tostçuya mı vereyim? Yirmi beş yıl Rıza bir kere bile istemedi.', 'makine_tuncay'],
      [N, 'Sonra Tuncay gülüyor. “Isterse vermezdim” diyor. “Sen istedin. Vereceğim.” Izgarasını kendi tezgâhından ayırıp, iki çırağıyla senin dükkânına taşıyor. Kuyruğun ortasından. Kuyruk alkışlıyor. Rıza Dayı taburesinden kalkıp Tuncay’ın elini sıkıyor. Yirmi beş yılda ilk defa.', 'makine_tuncay'],
      [N, 'Kokoreç ızgarasında tost. Kaşar daha çok eriyor, ekmek daha çıtır, bir de hafif bir kokoreç kokusu. Kuyruk bayılıyor. Biri yorum yazıyor: “Tost-oreç diye bir şey icat etmişler.”', 'makine_tuncay'],
      [N, 'Rıza Dayı kepengin altından eğilip giriyor. Doktorun kuralını çiğneyerek. Ocağın başına geçiyor. İki demir tava. Birinin içine ekmek, kaşar, ekmek. Öbür tavayı üstüne, ağırlık olsun diye üstüne bir de havan.', 'makine_tava'],
      ['riza', 'Annem böyle yapardı. Elli yedi, elli sekiz. Elektrik yoktu evde. Ocakta. Havanı üstüne koyardı, “tost ağırlık ister” derdi. Ben de makineyi alınca annem küstü. “Makine tostu ruhsuz” dedi.', 'makine_tava'],
      [N, 'Tava tost. Yavaş. Saatte yirmi tost. Kuyruk uzuyor. Ama kuyruğun önündekiler Rıza Dayı’yı ocağın başında, havanla tost bastırırken görüyor. Telefonlar kalkıyor. “Amca ocakta tost yapıyor.” Kuyruk sabırlı. Bir şeye tanık olduğunu biliyor.', 'makine_tava'],
      [N, 'Kuyruğa çıkıp söylüyorsun. Bir inilti. Biri “Çadır kurdum ben!” diye bağırıyor. Biri “Yarın da gelirim” diyor. Kuyruk dağılıyor, yavaş yavaş. Bazıları Tuncay’a gidiyor. Bazıları evlerine. Kaldırım boşalıyor. Kasa boş.', 'makine_kapat'],
      [N, 'Ama Sevgül Teyze kuyruktakilere çay dağıtıyor, kendi termosundan. “Rıza’nın yeğeni dürüst” diyor herkese. “Yanık tostu satmaz. Kırk yılda Rıza da bir kere kapadı. Annesi öldüğünde.”', 'makine_kapat'],
      [N, 'Saat on. Telefonun titriyor. Bir mesaj. Cansu: “Günaydın! Saat on birde sizi Maslak’ta bekliyoruz. Aşağıdan aldıracağım. Makinenizi duydum, çok üzüldüm. Belki bu konuşmamız için iyi bir zamanlama.”', 'kart_al'],
      [N, 'Saat on. Telefonun titriyor. Bir mesaj. Bilinmeyen numara. Cansu: “Günaydın! Kartımı yırttığınızı biliyorum. Ama makinenizi duydum. Çok üzüldüm. Bugün saat on birde Maslak’tayız. Sadece bir kahve. Belki fikriniz değişir.”', 'kart_yirt'],
      [N, 'Saat on. Telefonun titriyor. Bir mesaj. Rıza Dayı’nın telefonuna değil, seninkine. Cansu: “Günaydın! Rıza Amca kartımı size vermiş, kendisi aradı. ‘Çocuk gitsin dinlesin, karar onun’ dedi. Saat on birde Maslak’tayız.”', 'kart_riza'],
      [N, 'Makinenin yandığını nereden biliyor? Kimseye söylemedin. Emre’nin yayınından mı? Yoksa başka bir yerden?']],
      next: 'd0c' },

    d0c: { set: 'kafe', mood: 'gece', on: ['riza', 'emre'], lines: [
      [N, 'Akşam. Yanık makinenin başında Rıza Dayı. Elini makinenin soğumuş kapağına koymuş. Bir hastanın alnına koyar gibi. Emre yanında, telefonu cebinde, ilk defa kapalı.'],
      ['riza', 'Bu makineyi 1984’te Almanya’dan getirdim. Bir arkadaşım gurbetçiydi. Getir dedim, getirdi. Gümrükte üç gün bekledi. Gümrük memuru sordu, “Bu ne?” Dedim “tost makinesi.” “Türkiye’de tost makinesi mi yok?” dedi. Dedim “bu Alman. Kırk yıl çalışır.”'],
      ['riza', 'Kırk yıl çalıştı. Kırk bir yıl oldu. Bir gün fazla. Alman malı da kırk yıldan fazlasını garanti etmiyormuş demek.'],
      ['emre', 'Rıza dede, tamir edilemez mi? İnternette bir usta var, eski makine tamir ediyor, Kocamustafapaşa’da.'],
      [N, 'Rıza Dayı başını sallıyor. “Rezistans yandı” diyor. “Parçası yok. Almanya’da da yok. Fabrika kapandı. 1998’de. Ben öğrendim. Ağladım. Bir fabrika için ağlanır mı? Ağladım.”'],
      [N, 'Emre telefonunu çıkarıyor. Bir şey arıyor. Bir dakika. İki. Sonra ekranı Rıza Dayı’ya gösteriyor. Bir forum. Almanca. Bir fotoğraf. Aynı makine. Aynı model. Bir koleksiyoncu. Münih’te. Yedek rezistans satıyor. Üç yüz euro.'],
      ['riza', 'Üç yüz euro mu? Kırk yıl önce makinenin kendisi iki yüz marktı.'],
      ['emre', 'Dede, bu artık antika. Antikalar pahalı olur. Siz de antikasınız. Yani... değerlisiniz.'],
      [N, 'Rıza Dayı Emre’ye bakıyor. Sonra gülüyor. Emre de gülüyor, kızararak. Rıza Dayı sana dönüyor. “Yarın Maslak’a gidiyorsun değil mi?” diyor. “O turuncu kıza. Git. Dinle. Ama imza atma. Bir esnaf ilk teklife imza atmaz. İlk teklif bir selamdır.”']],
      next: 'g4sohbet' },

    // Mini oyun (sohbet): gece Melis yazıyor. Yarın Maslak.
    g4sohbet: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Gece yarısı. Telefonun titriyor. Melis. Altı yıl aynı asansörde susmuştunuz. Şimdi gece yarısı yazıyor.']],
      ipucu: 'Melis teklifi değil seni merak ediyor. Ona ne söylersen yarın lobide elinde kaç kahve olacağı değişir.',
      oyun: { tur: 'sohbet', kim: 'melis', soru: 'Melis yarın için yazıyor.', akis: [
        ['melis', 'yarın onda lobideyim. yaka kartım var. seninki yok artık. güvenlik seni tanır mı acaba'],
        ['melis', 'ne giyeceksin. takım elbise mi önlük mü'],
        { secenek: [
          { t: 'Önlük. Üstünde kaşar lekesi var. Gururla.', y: 1, cevap: [['melis', 'tamam. ben de bir leke bulurum. dayanışma']] },
          { t: 'Takım elbise. Ciddi görünmem lazım.', y: 0, cevap: [['melis', 'altı yıl ciddi göründün. ne oldu']] },
          { t: 'Bilmiyorum Melis, makine yandı.', y: -1, cevap: [['melis', 'makine mi yandı? bunu neden şimdi söylüyorsun']] }] },
        ['melis', 'bir şey soracağım. teklif iyiyse alacak mısın'],
        { secenek: [
          { t: 'Önce Rıza Dayı’nın yüzüne bakacağım.', y: 1, sonuc: 'hazir', cevap: [['melis', 'iyi cevap. ben de yarın birinin yüzüne bakacağım. aynaya']] },
          { t: 'Para paradır Melis.', y: -1, sonuc: 'tek', cevap: [['melis', 'altı yıl ben de öyle dedim']] }] }],
        sonucMetni: { hazir: 'Melis bir kahve fincanı atıyor. Sonra bir tane daha.', tek: 'Melis “iyi geceler” yazıyor. Noktalı.' } },
      choices: [
        { t: 'Melis’le yarın için sözleştin.', to: 'g4sohbet_iyi', sonuc: 'hazir', set: 'g4_melis_hazir', guven: { melis: +1 }, adim: 'd4_yan.melis' },
        { t: 'Melis’e para paradır dedin.', to: 'g4sohbet_kotu', set: 'g4_melis_tek' }] },

    g4sohbet_iyi: { set: 'kafe', mood: 'gece', on: ['riza'], lines: [
      [N, 'Telefonu cebine koyuyorsun. Rıza Dayı hâlâ makinenin başında, kapağını okşuyor.'],
      ['riza', 'Kiminle yazışıyorsun gece yarısı? Gülüyorsun. Tost yapan adam gece gülmez, uyur. Git uyu.']],
      next: 'd1' },

    g4sohbet_kotu: { set: 'kafe', mood: 'gece', on: ['riza'], lines: [
      [N, 'Telefonu ters çeviriyorsun. Rıza Dayı makinenin kapağını kapatıyor, son kere.'],
      ['riza', 'Para paradır. Doğru. Ama kaşar kaşardır. O da doğru. Git yat.']],
      next: 'd1' },
    d1: { set: 'ofis', on: ['cansu', 'melis'], lines: [
      [N, 'Maslak. Altı yıl her sabah geldiğin bina. Cam cephe, turnikeler, güvenlikler. Yaka kartın artık yok. Güvenlik seni tanımıyor. “Misafir” kartı veriyor. Altı yıl, misafir.'],
      [N, 'Melis lobide bekliyor. Kendi yaka kartıyla. On sekizinci katta çalışıyor. TostLab yirminci katta. İki kat yukarıda. Asansörde Melis sessiz. Sonra fısıldıyor: “Altı yıl bu asansöre bindim. Yirminci kata hiç çıkmadım.”'],
      [N, 'Elinde iki kahve. Biri senin. Önlüğünde de, söz verdiği gibi, bir kaşar lekesi.', 'g4_melis_hazir'],
      [N, 'Elinde tek kahve. Kendi kahvesi. Dün gece son mesajın aklında kalmış, belli.', 'g4_melis_tek'],
      [N, 'Yirminci kat. Turuncu. Her yer turuncu. Duvarlar, koltuklar, kahve fincanları. Bir duvarda kocaman bir yazı: “We Don’t Make Toast. We Make Moments.” Tost yapmıyoruz, an yapıyoruz.'],
      [N, 'Bir toplantı odası. Cam duvarlar. Masada bir ekran, bir tabak tost. Ekşi maya, trüf yağı, artisan kaşar. Ortadan kesilmiş, kenarları tırtıklı, bir dergi kapağı gibi. Cansu tabağı sana itiyor.'],
      ['cansu', 'Deneyin. Bizim imza tostumuz. Yüz seksen lira. Şubelerimizde günde iki bin tane satıyoruz.'],
      [N, 'Tostu deniyorsun. İyi. Gerçekten iyi. Ama bir şey eksik. Bir şey yok. Kırk yıllık bir makinenin hafızası, bir Galatasaray takviminin gölgesi, Sevgül Teyze’nin yorumu. Tost iyi. Ama bir an değil.'],
      [N, 'Cansu ekranı açıyor. Bir sunum. Slayt bir: “Rıza’nın Yeri: Organik Viral Başarı Hikâyesi.” Videonun ekran görüntüsü. Rıza Dayı’nın yüzü. Slayt iki: “Fırsat.” Slayt üç: rakamlar.'],
      ['cansu', 'Teklifimiz şu. Rıza’nın Yeri markası, Rıza Amca’nın imajı, emekli tostu tarifi, bir de lokasyon. Bir buçuk milyon lira. Siz de Feriköy şubemizin “Brand Ambassador”ı olursunuz. Maaşlı. Sigortalı. Yan haklarla.'],
      [N, 'Bir buçuk milyon. Melis yanında, sessiz. Ama parmakları masanın altında, telefonunda bir hesap makinesi. Bir buçuk milyon, kırk beş bin liralık kiranın otuz üç ayı.'],
      [N, 'Ve slayt dört: Rıza Dayı’nın yüzü bir tost paketinin üstünde. Çizgi film gibi. Bıyığı, kaşları, “Avokado ne lan?” yazısı bir konuşma balonunda. Altında: “TostLab · Rıza’nın Klasikleri · Limited Edition.”']],
      ipucu: 'Bir teklif ne kadar parlaksa, altındaki küçük harfler o kadar önemlidir. Hangi soruyu sorduğun, bu odadan ne öğreneceğini belirler.',
      choices: [
        { t: '“Rakamları konuşalım. Bir buçuk milyon, peşin mi? Taksit mi? Hikmet Bey’le ne konuştunuz?”', to: 'd1b', set: 'teklif_rakam', guven: { kasa: +1, melis: +1 }, adim: 'd4_teklif.rakam' },
        { t: '“Emekli tostu ne olacak? Otuz lira mı kalacak?”', to: 'd1b', set: 'teklif_emekli', guven: { mahalle: +1, riza: +1 } },
        { t: 'Kalk. “Rıza Dayı’nın yüzü bir tost paketi değil.” Odadan çık.', to: 'd1b', set: 'teklif_kalk', guven: { riza: +1, kasa: -1 } }] },

    d1b: { set: 'ofis', on: ['cansu', 'melis'], lines: [
      [N, 'Cansu gülümsüyor. Rakamları seven biri. Bir sayfa daha açıyor. Ödeme planı. Yüzde yirmi peşin, gerisi on iki ayda. Ve bir madde: “Satış, lokasyonun TostLab’e devri şartına bağlıdır.”', 'teklif_rakam'],
      ['cansu', 'Hikmet Bey’le ayrıca anlaştık. Lokasyon bizim. Kira sözleşmesi bizim. Sizin satacağınız şey marka. Zaten kirayı ödeyemeyeceksiniz, değil mi? Kırk beş bin. Gerçekçi olalım.', 'teklif_rakam'],
      [N, 'Hikmet Bey’le ayrıca anlaşmışlar. Kira mektubu, üç katı zam, tahliye. Hepsi bir planın parçası. Melis’in parmakları masanın altında durdu.', 'teklif_rakam'],
      [N, 'Cansu bir an duraksıyor. Bu soruyu beklemiyordu, belli. Sonra ekrana dönüyor, bir slayt arıyor. Bulamıyor. Sana dönüyor.', 'teklif_emekli'],
      ['cansu', 'Emekli tostu... nostaljik bir ürün olarak menüde olacak. “Rıza’nın Emekli Tostu.” Yüz yirmi lira. Hikâyesiyle birlikte satılacak. Kutusunda Rıza Amca’nın fotoğrafı. Hedef kitle emekliler değil tabii. Nostalji seven genç profesyoneller.', 'teklif_emekli'],
      [N, 'Yüz yirmi lira. Emekli tostu. Emeklilerin alamayacağı emekli tostu. Melis sana bakıyor. Bir şey diyecek. Demiyor. Ama yüzündeki ifade yeterli.', 'teklif_emekli'],
      [N, 'Kalkıyorsun. Sandalye turuncu, sessizce geri kayıyor. Cansu gülümsemesini koruyor. Bir şey söylemiyor. Sadece kapıyı gösteriyor, kibarca. “Teklif bir hafta geçerli” diyor arkandan. “Hikmet Bey’in mektubundaki süre üç ay. Bizimki bir hafta.”', 'teklif_kalk'],
      [N, 'Melis seninle kalkıyor. Ya da kalkmıyor, bir an duruyor, sonra kalkıyor. Koridorda, turuncu duvarların arasında, “İyi yaptın” diyor. “Ama bir buçuk milyon. Bunu da unutma.”', 'teklif_kalk'],
      [N, 'Asansör. Yirminci kattan aşağı. Melis yanında. On dokuzuncu katta asansör duruyor. Kapı açılıyor. İçeri biri giriyor.'],
      [N, 'Takım elbise, mavi kravat, yaka kartı, gümüş saat. Elinde bir tablet. Senin eski müdürün. “Sinerji” diyen adam. Seni görüyor. Bir saniye tanımıyor. Sonra tanıyor.']],
      next: 'd2' },

    d2: { set: 'ofis', on: ['melis'], sure: 10, lines: [
      [N, 'Eski müdürün gülümsüyor. Kocaman. “Vay! Hoş geldin! Duydum, duydum, tost dükkânı açmışsın! Videoyu gördüm! Ofiste herkes izledi! Çok cesursun! Ben de bir gün... yani emekli olunca...”'],
      [N, 'Melis’e dönüyor. “Melis, saat ikideki toplantıya sunum hazır mı? Sinerji slaytını güncelledin mi?” Melis başını sallıyor. “Hazır” diyor. Sesi düz.'],
      [N, 'Müdür on sekizinci katta iniyor. Kapı kapanmadan önce dönüp sana el sallıyor. “Bir gün gelirim tostuna!” Gelmeyecek. İkiniz de biliyorsunuz.'],
      [N, 'Asansör aşağı iniyor. On yedi, on altı, on beş. Melis sessiz. Sonra telefonunu çıkarıyor. Bir ekran açıyor. E-posta. Taslaklar. Bir taslak. Konu: “İstifa.” Tarih: senin istifa ettiğin gün.'],
      ['melis', 'Her gün açıyorum. Bir kelime değiştiriyorum. Bir virgül. Sonra kapatıyorum. Altı yıl. Ben de bu asansörde altı yıl. Bugün yirminci kata çıktım ilk defa. Turuncu. Hepsi turuncu. Ben gri kalmak istemiyorum.'],
      [N, 'Asansör zemin kata geliyor. Kapı açılıyor. Melis çıkmıyor. Telefon elinde, parmağı “Gönder” tuşunun üstünde. Sana bakıyor.']],
      ipucu: 'Melis bir uçurumun kenarında. Ona ne dediğin, onun hayatını ve senin hayatındaki yerini değiştirebilir.',
      choices: [
        { t: '“Gönder Melis. Ben de gönderdim. Bak, hâlâ yaşıyorum. Tost satıyorum ama yaşıyorum.”', to: 'd2b', set: 'melis_git', guven: { melis: +2 }, adim: 'd4_yan.asansor' },
        { t: 'Bir şey söyleme. Bu onun kararı.', to: 'd2b', set: 'melis_sus', varsayilan: true },
        { t: '“Önce bir tost ye. Sonra karar ver. Aç karnına istifa edilmez.”', to: 'd2b', set: 'melis_saka', guven: { melis: +1 }, adim: 'd4_yan.asansor' }] },

    d2b: { set: 'sokak', on: ['melis'], lines: [
      [N, 'Melis sana bakıyor. Bir saniye. İki. Sonra parmağını bastırıyor. “Gönderildi.” Asansör kapısı kapanmak üzere. Melis dışarı fırlıyor. Lobide durup tavana bakıyor. Sonra gülüyor. Sonra ağlıyor. Sonra yaka kartını boynundan çıkarıyor, turnikeye bırakıyor.', 'melis_git'],
      ['melis', 'Ne yaptım ben? Kira? Kredi kartı? Annem? Ne yaptım?', 'melis_git'],
      [N, 'Bir şey diyemiyorsun. Sadece kolunu tutuyorsun. Melis kolunu çekmiyor. İkiniz binadan çıkıyorsunuz. Maslak’ın rüzgârı. Melis derin bir nefes alıyor. “Gri değil” diyor. “Hava gri değil.”', 'melis_git'],
      [N, 'Bir şey söylemiyorsun. Melis telefona bakıyor. Uzun uzun. Sonra ekranı kapatıyor. Telefonu cebine koyuyor. Asansör kapısı kapanmadan dışarı çıkıyor. Sana dönüyor. “Bugün değil” diyor. “Ama yakında.” Sonra turnikeye, on sekizinci kata, gri slaytlara dönüyor.', 'melis_sus'],
      [N, 'Melis kahkahayı basıyor. Asansörde. Bir güvenlik görevlisi dönüp bakıyor. Melis telefonu kapatıyor. “Tamam” diyor. “Önce tost. Bu akşam. Feriköy’e geliyorum. Sonra karar.” Turnikeye yürüyor. Ama adımları farklı. Hafif.', 'melis_saka'],
      [N, 'Feriköy’e dönüyorsun. Metro. Kırk dakika. Telefonunda Cansu’nun mesajı: “Görüşmemiz çok verimliydi. Teklif bir hafta geçerli. Hikmet Bey de bilgilendirildi.” Hikmet Bey bilgilendirildi. Her şey bir plan.'],
      [N, 'Dükkânın önüne geldiğinde Sevgül Teyze taburesinde değil, ayakta. Bastonunu sallıyor. Mahallenin dört kadını yanında. Hepsi sana bakıyor.'],
      ['sevgul', 'Doğru mu? Doğru mu duyduklarım? Rıza’nın Yeri satılıyormuş! Turuncu bir zincire! Kırk yıllık dükkân! Komşunun torunu internette okumuş!'],
      [N, 'Komşunun torunu internette okumuş. Ne okumuş? Kim yazmış? Telefonunu açıyorsun. Bir haber sitesi. Başlık: “Viral tostçu milyonluk teklife ‘evet’ diyor: Rıza’nın Yeri, TostLab oluyor.” Kaynak: “Şirket yetkilileri.” Daha sen bir şey demeden.']],
      next: 'd2c' },

    d2c: { tel: { ad: 'Feriköy Esnaf Dayanışma 🥙', tur: 'grup' }, set: 'sokak', on: ['tuncay', 'sevgul'], lines: [
      ['tuncay', 'ARKADAŞLAR HABERİ GÖRDÜNÜZ MÜ??? RIZA ABİNİN YERİ SATILIYORMUŞ 😱😱'],
      ['sevgul', 'Yalan. Ben dün oradaydım. Kimse bir şey satmıyor.'],
      ['tuncay', 'Haber sitesinde yazıyor teyze. “Şirket yetkilileri.”'],
      ['sevgul', 'Şirket yetkilisi kim? Benim yeğenimin kızı da şirket yetkilisi. Bir kozmetik firmasında. Ruj satıyor.'],
      [N, 'Grupta bir mesaj daha. Manav Hilmi: “Rıza abi satarsa ben de satarım. Kırk yıl yan yana durduk.” Kasap Necati: “Turuncu tost mu? Tost turuncu olur mu?” Eczacı Nermin Hanım: “Herkes sakin olsun. Tansiyonlarınız.”'],
      ['tuncay', 'Ben yeğene sordum. Cevap vermedi. Görüldü attı. Bu iyi bir işaret değil arkadaşlar.'],
      ['sevgul', 'Tuncay sen neden bu kadar meraklısın? Satılsın istiyorsun değil mi? Karşın boşalsın?'],
      ['tuncay', 'TEYZE ASLA. Rıza abi gitsin, karşıma turuncu bir şey gelsin, ben ne yaparım? Kiminle kavga ederim? Turuncuyla mı?'],
      [N, 'Grup bir dakika susuyor. Sonra fırıncı Kemal: “Tuncay haklı. Rıza abi gitmesin. Kavgasız mahalle olmaz.” Sonra on iki kalp. Sonra bir sticker: bir tost, ağlıyor.'],
      [N, 'Telefonunun ekranında grup. Kırk yedi esnaf. Kimse seni eklememiş. Rıza Dayı’nın telefonunda okuyorsun. Rıza Dayı yanında, omzunun üstünden bakıyor. Gözlüğünü takmış. Bir şey yazmak istiyor. Parmakları büyük, ekran küçük. Yazıyor. Yanlış harfler. Gönderiyor: “Satmyrz. Rza.”'],
      [N, 'Bir saniye sessizlik. Sonra grup patlıyor. Kalpler. Alkışlar. Tuncay: “RIZA ABİ YAZDI 😭😭😭 YİRMİ BEŞ YILDA İLK MESAJ.” Rıza Dayı telefonu bırakıyor. “Bu ne?” diyor. “Neden ağlıyor bu Tuncay?”']],
      next: 'd3' },

    d3: { set: 'sokak', on: ['riza', 'sevgul'], lines: [
      [N, 'Rıza Dayı taburesinde. Telefonu elinde. Haberi görmüş. Gözlüğünü takmış, haberi okuyor. Bir kere, iki kere. Sonra telefonu dizine bırakıyor. Sana bakmıyor.'],
      [N, 'Sevgül Teyze yanında. Mahallenin kadınları arkada. Tuncay karşıdan bakıyor, kollarını kavuşturmuş. Emekliler tezgâhın başında, tostsuz, bekliyor. Bütün sokak bir cevap bekliyor.'],
      [N, 'Bir buçuk milyon. Kira kırk beş bin. Tost makinesi yok. Bir haftalık teklif. Bir yalan haber. Ve Rıza Dayı’nın yüzü bir tost paketinin üstünde, çizgi film gibi.'],
      [N, 'Rıza Dayı’ya ne söyleyeceksin? Her şeyi mi? Hiçbir şeyi mi? Ya da ona soracak mısın, ne yapmak istediğini?']],
      ipucu: 'Rıza Dayı bu dükkânın kırk yılı. Ona ne kadar dürüst olduğun, kararı birlikte mi yoksa tek başına mı vereceğini belirler.',
      choices: [
        { t: 'Her şeyi anlat. Bir buçuk milyon, kira, slaytlar, paketin üstündeki yüzü.', to: 'd3b', set: 'riza_anlat', guven: { riza: +2 }, adim: 'd4_teklif.riza' },
        { t: '“Haber yalan dayı. Bir şey kabul etmedim. Merak etme.” Fazlasını söyleme.', to: 'd3b', set: 'riza_sakla', guven: { riza: -1 } },
        { t: 'Yanına otur. “Dayı, sen ne istersin? Gerçekten. Bir buçuk milyon da olsa, ne istersin?”', to: 'd3b', set: 'riza_sor', guven: { riza: +1, mahalle: +1 }, adim: 'd4_teklif.riza' }] },

    d3b: { set: 'sokak', on: ['riza', 'sevgul'], lines: [
      [N, 'Anlatıyorsun. Her şeyi. Rıza Dayı dinliyor. Slayt dört’e gelince, paketin üstündeki yüzüne gelince, kahkahayı basıyor. Gerçekten. Bütün sokak dönüp bakıyor.', 'riza_anlat'],
      ['riza', 'Bıyığımı çizmişler mi? Kaşlarımı? “Avokado ne lan” mı yazmışlar? Kırk yıl tost yaptım, bir kere bile fotoğrafımı tabelaya koymadım. Şimdi bir paketin üstündeyim. Çizgi film gibi. Annem görse gülerdi.', 'riza_anlat'],
      ['riza', 'Bak sana bir şey diyeyim. Bir buçuk milyon çok para. Ben seksen dörtte bu dükkânı yüz bine açtım. Satarsan anlarım. Kızmam. Ama bu tabure benim. Bunu satmazsın. Bunu bana bırakırsın.', 'riza_anlat'],
      [N, 'Rıza Dayı başını sallıyor. “İyi” diyor. “İyi.” Ama gözlerini kaçırıyor. Telefonu cebine koyuyor. Bir şey okudu ve bir şey duydu. İkisi birbirini tutmuyor. Rıza Dayı bunu biliyor.', 'riza_sakla'],
      [N, 'Sevgül Teyze Rıza Dayı’ya bakıyor, sonra sana. “Yalan haber” diye tekrarlıyor. “Peki. Ama yalan haberde senin adın var. Rıza’nın adı var. Adı olan bir haber bu mahallede yalan değildir.”', 'riza_sakla'],
      [N, 'Rıza Dayı sana bakıyor. Uzun uzun. Kırk yılda kimse ona bunu sormamış belki. Ne istediğini.', 'riza_sor'],
      ['riza', 'Ne isterim? Bu taburede otururum. Her sabah. Kepenk açılır. Emekliler gelir. Sevgül çay ister, ödemez. Tuncay arabesk açar. Kerem ceza yazar. Ben ölünce de... ben ölünce de biri bu taburede oturur. Kim olursa. Ben bunu isterim. Bir buçuk milyon değil.', 'riza_sor'],
      [N, 'Sevgül Teyze Rıza Dayı’nın omzuna elini koyuyor. Kırk yıldır ilk defa. Mahallenin kadınları sessiz. Tuncay karşıda, kollarını indiriyor.', 'riza_sor'],
      [N, 'Öğleden sonra beyaz araba geliyor. Zabıta Kerem. Ama bugün güzergâhı değil. Kerem arabayı biraz ileride park ediyor, yürüyerek geliyor. Üniforması üstünde ama kaskeyi elinde. Gözleri etrafı tarıyor, sonra sana.']],
      next: 'd4' },

    d4: { set: 'kafe', on: ['kerem'], lines: [
      [N, 'Kerem tezgâha yaslanıyor. Sesini alçaltıyor. Sevgül Teyze taburesinden kulak kabartıyor. Kerem onun duymadığından emin olmak için bir adım daha yaklaşıyor.'],
      ['kerem', 'Bunu size söylememem lazım. Bu resmi değil. Bu sabah belediyeye bir ihbar geldi. Gıda hijyeni. İşletmenizde haşere olduğu iddiası. Fare. Fotoğraflı. Yarın sabah dokuzda ilçe tarım müdürlüğüyle ortak denetim var. Habersiz.'],
      [N, 'Fare. Fotoğraflı. Dükkânda bir fare görmedin hiç. Kırk yıllık dükkân, temiz. Rıza Dayı her akşam paspas atardı, sen de atıyorsun. Bir fotoğraf? Nereden?'],
      ['kerem', 'İhbar anonim. Ama ihbarı yapanın e-postası... bir şirket alan adından. Söyleyemem hangisi. Söylersem işimi kaybederim. Ama yarın sabah dokuzda kapınızda olacağım. Resmi olarak. Ve dükkânınızda bir fare bulursam, kapatmak zorundayım.'],
      [N, 'Kerem bunu söylerken gözlerini kaçırmıyor. Bir kuralın insanı, kuralı çiğniyor. Senin için. Ya da dükkân için. Ya da Rıza Dayı için. Ya da babası için, o tabureye otuz yıl ceza yazıp cenazesinde ilk ağlatan adam için.'],
      [N, 'Dün kuyruğu birlikte dizdiniz. Bir planla. Bir düdükle.', 'kerem_yardim'],
      [N, 'Kerem bekliyor. Bir şey söylemeni. Ya da söylememeni.']],
      ipucu: 'Kerem bir kuralı senin için büktü. Ona nasıl karşılık verdiğin, yarın sabah dokuzda onun kimin tarafında duracağını değil, ama nasıl duracağını belirler.',
      choices: [
        { t: '“Teşekkür ederim Kerem. Bunu unutmam.” Sadece dinle.', to: 'd4b', set: 'kerem_dinle', guven: { kerem: +1 } },
        { t: '“Kerem, şirket alan adı turuncu bir logoyla mı başlıyor?”', to: 'd4b', set: 'kerem_sor', guven: { kerem: -1 } },
        { t: '“Kerem, bu gece dükkânın önünden geçer misin? Güzergâhında değil ama. Bir kere.”', to: 'd4b', set: 'kerem_gec', guven: { kerem: +2 }, adim: 'd4_yan.kerem' }] },

    d4b: { set: 'kafe', on: ['kerem', 'melis'], lines: [
      [N, 'Kerem başını sallıyor. Bir şey söylemiyor. Kaskeyi başına geçiriyor. Kapıda duruyor. “Tost” diyor. “Bir tane. Tam fiyat.” Makine yok. Tava tost ya da kokoreç ızgarası ya da hiçbiri. Kerem ne olursa yiyor. Tam fiyat ödüyor.', 'kerem_dinle'],
      [N, 'Kerem’in yüzü kapanıyor. Bir zabıta yüzü. “Söyleyemem dedim” diyor. “Bir daha sormayın.” Kaskeyi takıp gidiyor. Ama kapıda bir an duruyor. Arkasını dönmeden başını bir kere sallıyor. Evet. Ya da hayır. Bir zabıtanın başı sallanınca ne demek, belli değil.', 'kerem_sor'],
      [N, 'Kerem bir an duruyor. Güzergâhında değil. Bir zabıta, gece, güzergâhı dışında, bir tost dükkânının önünden geçecek. Bir kuralın daha dışına çıkacak.', 'kerem_gec'],
      ['kerem', 'Gece on ikide nöbetim bitiyor. Eve giderken... evim Kurtuluş’ta. Feriköy yolumun üstünde. Sayılır. Geçerim. Bir kere. Belki iki.', 'kerem_gec'],
      [N, 'Akşam Melis geliyor. Elinde bir kutu. İçinde bir tost makinesi. Yeni değil. İkinci el. Bir internet sitesinden, Kadıköy’de bir öğrenciden almış. “Almanya malı” diyor. “Doksanlardan. Rıza Amca’nınki kadar eski değil ama yakın.”', 'melis_git'],
      [N, 'Akşam Melis geliyor, işten sonra. Elinde bir kutu. İçinde bir tost makinesi. İkinci el. Bir internet sitesinden almış, öğle arasında. “Almanya malı” diyor. “Doksanlardan.”', '!melis_git'],
      [N, 'Rıza Dayı makineye bakıyor. Eğiliyor, kokluyor. Fişe takıyor. Makine ısınıyor. Rıza Dayı kaşar koyuyor, ekmek koyuyor, kapatıyor. Dört dakika. Açıyor. Tost. Bir ısırık alıyor.'],
      ['riza', 'Kaşarı tanımıyor. Ama öğrenir. Makineler de insanlar gibi. Öğrenir.'],
      [N, 'Gece. Dükkânı temizliyorsun. Yarın sabah dokuzda denetim. Her köşeyi, her rafı, buzdolabının arkasını, tezgâhın altını. Fare yok. Hiçbir yerde yok. Sabaha karşı ikide kepengi indiriyorsun.']],
      next: 'g4ara' },

    // Mini oyun (ara): denetimden önce gece temizlik.
    g4ara: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Gece biri geçiyor. Rıza Dayı gitti. Paspas kovası yanında, bez elinde. Fotoğraflı bir fare ihbarı. Bu dükkânda fare yok. Olmamalı.'],
      [N, 'Sabah dokuzda denetim. Her yere bak. Bir fare değilse bile, fareyi kimin getirdiğine dair bir şey.']],
      ipucu: 'Bir ihbarı uyduran, izini en karanlık yere bırakır. Bir delik ise hep yeni sıvanın yanında açılır.',
      oyun: { tur: 'ara', soru: 'Denetimden önce dükkânı tara.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Tezgâhın altında bir fare kapanı. Yepyeni, plastik, turuncu. Sizin değil. İçinde fare yok, peynir var. Kaşar bile değil.' },
          { yer: 'duvar', ad: 'Tuğla duvar', t: 'İki tuğlanın arasında yeni açılmış bir delik. Yanında taze sıva tozu. Fare deliği gibi. Fare yok.' },
          { yer: 'menu', ad: 'Menü tahtası', bos: true, t: 'Tahtada “Avokadolu tost” yazısının üstü çizilmiş. Altında Rıza Dayı’nın el yazısı: “Yok.”' },
          { yer: 'tablo', ad: 'Küçük tablo', bos: true, t: 'Tabloda 1984, dükkânın açılışı. Genç bir Rıza, bıyıklı, makineye sarılmış. Makine de genç.' },
          { yer: 'fanus', ad: 'Pasta fanusu', bos: true, t: 'Fanusun altında Sevgül Teyze’nin unuttuğu bir poğaça. Üç günlük. Fare olsa bile bunu yemez.' },
          { yer: 'tabure', ad: 'Bar taburesi', bos: true, t: 'Taburede Rıza Dayı’nın şekli kalmış. Kırk yıl aynı yere oturan bir adamın izi.' }],
        sonucMetni: { tamam: 'Kapanı bir poşete koyuyorsun, deliğin fotoğrafını çekiyorsun. Saat iki.', eksik: 'Saat iki. Dükkân tertemiz. Tezgâhın altına bakmadın.' } },
      choices: [
        { t: 'Dükkânda bir tuzak buldun.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_tuzak', adim: 'd4_teklif.tuzak' },
        { t: 'Dükkânı temizledin ama bir şey bulamadın.', to: 'g4ara_kotu', set: 'g4_temiz_ama' }] },

    g4ara_iyi: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Poşetin içinde turuncu kapan. Turuncu. Yirminci katın rengi. Bir tesadüf olabilir. Turuncu bir tesadüf.'],
      [N, 'Kepengin dışında bir ayak sesi. Durup bekliyorsun. Ayak sesi de duruyor.']],
      next: 'd4c' },

    g4ara_kotu: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Paspası son kez geçiriyorsun. Dükkân parlıyor. Kırk yıldır hiç bu kadar parlamamıştı.'],
      [N, 'Tezgâhın altında bir şey tıkırdıyor mu? Yorgunsun. Duymuyorsun. Kepengi indiriyorsun.']],
      next: 'd4c' },
    d4c: { set: 'sokak', mood: 'gece', on: ['kerem'], lines: [
      [N, 'Gece iki. Kepengi indiriyorsun. Kaldırımda biri. Kerem. Üniforması yok. Kot pantolon, bir hırka. Elinde iki bardak çay, gece açık olan tek çay ocağından. Bir sivil zabıta.'],
      ['kerem', 'Fare bulamadın değil mi? Ben de bulamadım. Sabaha kadar aradım dedim kendime, sen de aramışsındır.'],
      [N, 'Kaldırımın kenarına oturuyorsunuz. Feriköy’ün gecesi. Bir kedi. Bir taksi. Kerem çayını içiyor. Sıcak. Ağustos ama gece serin.'],
      ['kerem', 'Bir şey itiraf edeyim mi? Bu fotoğraf bana da geldi. İhbar hattından. Anonim. Ama fotoğrafın meta verisine baktım. Fotoğraf bu akşam saat yedide çekilmiş. Dükkân kapalıydı yedide. Sen yediye kadar açıktın, Sevgül Teyze söyledi. Yani biri kapattıktan sonra içeride.'],
      [N, 'Kerem bunu söyledikten sonra susuyor. Bir zabıta. Kurallara âşık. Bir kuralı esnetiyor gibi bir yüz ifadesi.'],
      ['kerem', 'Bunu sana söylemem lazım değildi. İhbar gizli. Ama... babam derdi ki “kural insanı korumak için var. İnsan kuralı korumak için değil.” Babam zabıtaydı. Otuz yıl. Bu sokakta.'],
      ['kerem', 'Rıza amcanın dükkânına her gün ceza yazdı. Masa, tabela, fiyat listesi. Her gün. Sonra her gün bir tost yedi. Parasını ödedi. Tam. Rıza amca indirim yapmak istedi, babam “zabıta indirim almaz” dedi.'],
      [N, 'Kerem çayını bitiriyor. Bardağı kaldırımın kenarına koyuyor. Sana bakıyor. Gece ikide, sokak lambasının altında. Bir zabıta değil. Otuz bir yaşında bir adam. Babasının sokağında.'],
      ['kerem', 'Yarın sabah denetim gelirse ben de geleceğim. Üniformayla. Ama bu geceyi bilmeni istedim. Seni korumak için değil. Doğru olanı bilesin diye.'],
      [N, 'Kerem kalkıyor. Bardakları alıyor. Gidiyor. Köşede dönüyor. El sallıyor. Sonra kayboluyor. Sen kaldırımda, kepengin önünde. Bir fotoğraf, bir saat, bir zabıtanın babası.']],
      next: 'd5' },

    d5: { set: 'sokak', mood: 'gece', on: ['kerem'], son: true, lines: [
      [N, 'Gece ikiyi yirmi geçe. Evdesin, yatakta. Uyuyamıyorsun. Fare. Fotoğraf. Bir şirket alan adı. Bir buçuk milyon. Bir hafta.'],
      [N, 'Telefonun titriyor. Kerem. Gece ikide. Bir zabıta, gece ikide, bir mesaj.', 'kerem_gec'],
      [N, 'Kerem yazıyor: “Dükkânın önünden geçtim. Bir kere. Her şey yolunda. Ama arka sokakta, avlu kapınızın orada, siyah bir araba park etmişti. Motoru çalışıyordu. İçinde biri vardı. Ben yaklaşınca gitti. Plakayı aldım.”', 'kerem_gec'],
      [N, 'Kerem bir plaka daha yazıyor. Sonra: “Bu benim işim değil. Ama sabah dokuzda kapınızda olacağım. Resmi olarak. Ve gözlerim açık olacak.”', 'kerem_gec'],
      [N, 'Telefonun titriyor. Emre. Gece ikide. Bir video.', '!kerem_gec'],
      [N, 'Emre yazıyor: “Abi/abla, gece yayın yapıyordum, dükkânın arka sokağından geçtim, eve giderken. Bir araba vardı. Siyah. Motoru çalışıyordu. Videoda var, bulanık. Önemli mi bilmiyorum.”', '!kerem_gec'],
      [N, 'Video. On saniye. Karanlık bir sokak. Bir araba, siyah, parlak. Ve camında, sokak lambasının ışığında bir an parlayan bir şey. Turuncu bir logo. Bir tost dilimi.', '!kerem_gec'],
      [N, 'Siyah araba. Dükkânın arka sokağında. Gece ikide. Arka avlu kapısının önünde. Arka kapı. Dükkânın arka kapısı avluya açılır. Anahtarı kimde var? Rıza Dayı’da bir tane. Sende bir tane. Ve bir de...'],
      [N, 'Rıza Dayı’yı arıyorsun. Gece ikide. Açıyor, uykulu.'],
      ['riza', 'Arka kapının anahtarı mı? Bende bir tane, sende bir tane. Bir de kırk yıldır ev sahibinde. Hikmet’te. Kontratta yazar. Mal sahibinin yedek anahtarı. Neden sordun? Gece ikide?'],
      [N, 'Hikmet Bey. Ve Hikmet Bey’in yeğeni Ozan. Ve Ozan’ın yaka kartında turuncu bir logo.'],
      [N, 'Cebinde turuncu plastik bir fare kapanı. Tezgâhın altından çıktı. Fare yok, kapan var. Turuncu.', 'g4_tuzak'],
      [N, 'Dükkânı tertemiz bıraktın. Ama tezgâhın altına bir kere bile eğilmedin. Şimdi aklın orada.', 'g4_temiz_ama'],
      [N, 'Sabah dokuzda denetim. Bir zabıta, bir tarım müdürlüğü, bir fotoğraflı ihbar. Ve gece ikide arka kapının önünde motoru çalışan bir araba.'],
      [N, 'Ayakkabılarını giyiyorsun. Gece ikide. Feriköy’e gidiyorsun.']],
      gelecek: 'Gece yarısı dükkânın arka kapısında beklemek mi, sabah dokuzda denetimde bir fareyle yüz yüze gelmek mi; bu dükkânın kaderi bir pet shop fişinde yazılı olabilir.' }
  }
};
