import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 6: "Merdiven Altı"
// Kanon: docs/KOMBI_KANON.md
// Mekânlar: ev (mutfak, sabah), kafe (Selin'le), sokak (Tophane, Usta Kemal Isı'nın dükkânı), apartman (Arda'yla merdivende), ev (gece).
// KARAKTERLER: ceren, selin, yigit, arda, kaan.
// Okunan önceki bayraklar: yigit_itiraf / yigit_inkar / yigit_sir, kar_ceren / kar_arda / kar_ucu, defter_cesaret / defter_dost / defter_itiraf,
//   nota_sen / nota_ceren, selin_hayir / selin_zaman / selin_metin, post_at / post_isimsiz / post_yok, delil_kayit, delil_fatura.
// Bu bölümün bayrakları:
//   sabah_itiraf / sabah_sil / sabah_selin       Ceren tweet'i okurken
//   selin_affet / selin_kopar / selin_duzelt     Selin'le kafede
//   sikayet_ip / sikayet_tweet / sikayet_arda    otuz sahte şikâyet (ip: delil sikayet)
//   arda_anlat / arda_sakla                      Arda "bir sır taşıyorsun" deyince
// Okunan (5. bölümden): selin_kar_ara / selin_kar_sessiz (kafede Selin'in ilk sözü).
// Akış: ev/safak → sokak/safak (yokuş, durak) → kafe (Selin) → sokak (IsıPlus bayisi, Kaan, misafir Wi-Fi çıkartması) → sokak (dükkân) → sokak/gece (Yiğit) → iskele/gece (mesaj kutusu)
//   → vapur/gece → ev/gece (Nadir Bey'in sesli mesajı, annenin görüntülü araması) → apartman/gece (Arda).

export const cast = {};

export const bolum6 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk; görev k6_hesap, yan k6_yan. f3 süreli karar (varsayılan arda_sakla).
  //   f0c -> g6sohbet (sohbet): apartman grubunda Bülent Abi “hesabın sahibi bu binada olabilir” -> g6_imza / g6_imzasiz (g6dukkan’da anılır) -> f1
  //   f2b -> g6dukkan: Tophane’de dört metrekare; Yiğit otuz şikâyeti sesli okuyor, Ceren “arızaya bağırma, arıza duyar” -> f2g
  //   f2d -> g6ara (ara): eve dönerken karanlık merdivende Ceren’in eldiveni ve conta kutusu -> g6_eldiven / g6_eldivensiz (f3’te anılır) -> f2e
  start: 'g6soguk',
  onceki: [
    ['Yiğit’e doğruyu söyledin: KiraciGunlugu sensin.', 'yigit_itiraf'],
    ['Yiğit’ten bir hafta istedin. Ceren’e kendin söyleyeceksin.', 'yigit_sir'],
    ['Kar gecesi Ceren senin evinde kaldı. Kombin onun eseri.', 'kar_ceren'],
    ['Ceren’e babasının defterini birlikte okumayı teklif ettin.', 'defter_cesaret'],
    ['Merdiven boşluğunda Arda’nın yarım notasını sen tamamladın.', 'nota_sen'],
    ['Sabah hesabında senin atmadığın bir tweet vardı. Ceren mutfağında okuyordu.']],
  gorevler: [
    { id: 'k6_hesap', ad: 'Hesabın sahibi', alt: 'Senin atmadığın bir tweet, otuz sahte şikâyet ve bir usta. Bu hesap kimin?',
      adimlar: [{ id: 'itiraf', ad: 'Ceren’e hesabı söyle' }, { id: 'duzelt', ad: 'Selin’le düzeltme yaz' }, { id: 'ip', ad: 'Şikâyetlerin izini resmi yoldan iste' }, { id: 'imza', ad: 'Binayı Ceren’in arkasına diz' }, { id: 'arda', ad: 'Arda’ya her şeyi anlat' }], gerek: 3,
      odul: { set: 'k6_hesap', guven: { hesap: +1 }, not: 'Taslaklarda sekiz aylık cümle hâlâ duruyor. Sonuna bir kelime daha eklendi.' } },
    { id: 'k6_yan', ad: 'Ustanın izleri', yan: true, alt: 'Ceren bu binada bir eldiven, bir conta, bir menemen bıraktı.',
      adimlar: [{ id: 'eldiven', ad: 'Ceren’in eldivenini bul' }], gerek: 1,
      odul: { not: 'Eldivenin parmak uçlarını annenin yolladığı iple örüyorsun. Beceremiyorsun. Örüyorsun yine de.' } }],
  nodes: {
    g6soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece. Merdivende biri oturuyor, senin kapının önünde. Bir şişe şarap, iki bardak.'],
      [N, 'Yanında katlanmış bir afiş. Bir oda müziği akşamı. Solistin adının üstünde bir kahve lekesi.'],
      [N, '“Bir şey taşıyorsun” diyor çellist. “Yüzünden belli. Bir haftadır.”'],
      [N, 'Bu merdivenden önce bir usta, bir mutfakta, senin hesabının tweet’ini okuyacak. Sabah sekiz.']],
      next: 'f0' },

    f0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 6 · Merdiven Altı', on: ['ceren'], lines: [
      [N, 'Ceren tweet’i okuyor. Bir kere. İki kere. Üçüncüde çay bardağını tezgâha bırakıyor. Yavaşça. Ses çıkarmadan. Kombiler bile böyle sessiz bırakılmaz.'],
      ['ceren', '“Geçen hafta bir binada gaz kaçtı, sebep yetkisiz müdahale.” Bu bina. Bu gece. Ben. Rakoru ben sıktım. Conta ben taktım. Şimdi bu hesap benim yüzümden gaz kaçtı diyor. Dört yüz bin kişiye.'],
      ['ceren', 'Yine o hesap. Sekiz ay önce babamın cenazesi. Şimdi bu. Bu hesap beni neden bu kadar seviyor? Ben bu hesaba ne yaptım?'],
      [N, 'Ceren telefonu tezgâha bırakıyor. Ellerini yüzüne kapatıyor. Ağlamıyor. Ellerinin arkasında nefes alıyor, derin, kesik kesik. Bir usta, bir kombi, bir sabah, bir mutfak.'],
      ['ceren', 'Bu hesap dün gece buradaydı sanki. Bu binayı biliyor. Rakoru biliyor. Kim? Bülent Abi mi? Kaan mı? Biri bu apartmandan bu hesaba bilgi veriyor.'],
      [N, 'Ceren ellerini indiriyor. Sana bakıyor. Bir soru yok gözlerinde. Sadece bir yorgunluk. Bir güven. Senin mutfağında, senin evinde.'],
      [N, 'Telefonun elinde. Hesabın açık. Tweet orada. Silebilirsin, bir tıkla. Ya da Selin’i arayabilirsin, şimdi. Ya da Ceren’e bakıp, şimdi, burada, bir cümle kurabilirsin.']],
      ipucu: 'Gerçek mutfakta, iki adım ötende. Şimdi söylemek her şeyi yıkabilir. Sonra söylemek daha çok şeyi.',
      choices: [
        { t: '“Ceren. O hesap benim. Bu tweet’i ben atmadım ama hesap benim. Sekiz ay önceki video da.”', to: 'f0b', set: 'sabah_itiraf', guven: { yigit: +2, ceren: -2 }, adim: 'k6_hesap.itiraf' },
        { t: 'Ceren görmeden tweet’i sil. Sonra bir şey söyleme.', to: 'f0b', set: 'sabah_sil', guven: { ceren: +1 } },
        { t: '“Bir dakika.” Balkona çık, Selin’i ara.', to: 'f0b', set: 'sabah_selin' }] },

    f0b: { set: 'ev', mood: 'safak', on: ['ceren'], lines: [
      [N, 'Söylüyorsun. Mutfakta. Bir çay bardağının yanında. Ceren ilk anda anlamıyor. Sonra anlıyor. Yüzünde bir şey kırılıyor, sessizce, bir rakorun conta olmadan gevşemesi gibi.', 'sabah_itiraf'],
      ['ceren', 'Sen mi? Sen. Kahve yapan. Fener tutan. Kombimi... benim kombimi... Sekiz ay önce. Babamın cenazesi. Sen miydin?', 'sabah_itiraf'],
      [N, 'Ceren bir adım geri çekiliyor. Bir adım daha. Tezgâha çarpıyor. Çay bardağı devriliyor, çay tezgâhtan yere akıyor. Ceren eğilip silmiyor. Bakmıyor bile.', 'sabah_itiraf'],
      ['ceren', 'Biliyor musun, dün gece ilk defa birine babamın defterinden bahsettim. Sana. Babamın cenazesiyle dalga geçen hesaba. Defterimi anlattım.', 'sabah_itiraf'],
      [N, 'Ceren alet çantasını alıyor. Montunu. Kapıya yürüyor. Kapıda duruyor, dönmeden. “Kombinin faturası” diyor. “Altı yüz lira. Bir de dört yüz. Bin lira. Onu öde. Gerisi yok.” Kapı kapanıyor. Yavaşça. Ses çıkarmadan.', 'sabah_itiraf'],
      [N, 'Ceren lavaboda yüzünü yıkıyor. Sen tweet’i siliyorsun. Bir tık. Gitti. Bir saatte iki yüz bin görüntülenmişti, ekran görüntüleri kim bilir nerede. Ama hesapta yok artık.', 'sabah_sil'],
      [N, 'Ceren dönüyor. Telefonuna bakıyor. Yiğit’in mesajı: “Ustam, tweet silinmiş!” Ceren bir an duruyor. “Silinmiş” diyor. “Yine. Sekiz ay önce de silmişti. Bu hesap yazıyor, siliyor, yazıyor, siliyor. Bir vicdanı var galiba. Ama yavaş çalışıyor.”', 'sabah_sil'],
      [N, 'Ceren çayını alıyor. Pencereye bakıyor. “Bir gün bu hesabın sahibini bulacağım” diyor. “Bir gün.” Sonra sana dönüp gülümsüyor. Yorgun. “Sen de yardım et. Sen internetten anlarsın. Yazarsın ya.”', 'sabah_sil'],
      [N, 'Balkon. Soğuk. Selin’i arıyorsun. Bir kere, iki kere. Kapalı. Üçüncüde açıyor. Sesi kısık, uykusuz.', 'sabah_selin'],
      ['selin', 'Biliyorum. Biliyorum ne yaptığımı. Konuşalım. Ama telefonda değil. Kahvede. Bir saate. Lütfen gel.', 'sabah_selin'],
      [N, 'Balkondan içeri giriyorsun. Ceren mutfakta, telefonunda tweet’e bakıyor hâlâ. “Kimi aradın?” diyor. “Bir arkadaşı” diyorsun. Ceren başını sallıyor. Sormuyor. Güveniyor.', 'sabah_selin'],
      [N, 'Bir saat sonra Beyoğlu’na iniyorsun. Selin’in her zamanki kahvecisi. Kapıdaki zil bu sabah çalmıyor, donmuş.']],
      next: 'f0c' },

    f0c: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Cihangir yokuşu. Kar eriyor. Saçaklardan damla damla su. Her adımda bir damla ensene.'],
      [N, 'Ceren’in minibüsü yanından geçiyor. Yavaşlamıyor. Kırmızı harfler, “Usta Kemal Isı.” Bir su birikintisinden geçerken paçalarını ıslatıyor. Kazara değil gibi.', 'sabah_itiraf'],
      [N, 'Telefonun titriyor. Ceren’den bir mesaj: “Bardağını kırdım galiba. Kusura bakma. Bir de, sağ ol. Kahvaltı için.” Altında bir kombi emojisi. Ceren emoji kullanmaz.', '!sabah_itiraf'],
      [N, 'Otobüs durağında iki genç. Biri telefonunu öbürüne gösteriyor, yüksek sesle okuyor: “Merdiven altı ustaya kombini emanet edersen...”'],
      [N, 'Öbürü gülüyor. “Bu hesap efsane ya” diyor. “Hep haklı.” Durağın camında bir IsıPlus afişi. Aynı slogan, aynı turuncu.'],
      [N, 'Ekran görüntüsü her yerde. Silsen de her yerde. Apartmanın grubunda, bir yemek grubunda, eski iş arkadaşlarının grubunda.'],
      [N, 'Eski iş arkadaşın yazıyor: “Bu hesabın sahibi kim acaba? Bir tanışsam, ortak iş yaparız.” Telefonu cebine koyuyorsun. Bir tramvay çanı. Bir martı. Beyoğlu.']],
      next: 'g6sohbet' },
    // Mini oyun (sohbet): durakta apartman grubu. Bülent Abi araştırma başlatıyor.
    g6sohbet: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Durakta telefonun titriyor. Apartman grubu. Bülent Abi. Bülent Abi sabah yedide yazar, dokuzda tutanak tutar.']],
      ipucu: 'Bülent Abi bir şeyi araştırmaya başladı mı bitirir. Ona bir iş ver, araştırmayı unutur.',
      oyun: { tur: 'sohbet', kim: 'bulent', soru: 'Bülent Abi apartman grubuna yazıyor.', akis: [
        ['bulent', 'günaydın. bu tweet bizim bina hakkında. herkes gördü mü'],
        ['bulent', 'hesabın sahibi bu binada olabilir. yönetim olarak araştıracağım'],
        { secenek: [
          { t: 'Bülent Abi, araştırmayın. Kimse kimseyi ispiyonlamasın.', y: 1, cevap: [['bulent', 'ispiyon değil, yönetim. ama peki']] },
          { t: 'Belki karşı binadır.', y: 0, cevap: [['bulent', 'karşı bina karını bile küremiyor. tweet mi atacak']] },
          { t: 'Bence Arda.', y: -1, cevap: [['bulent', 'arda mı? çellist tweet atmaz. atsa nota atar']] }] },
        ['bulent', 'ceren usta için ne yapalım. bina olarak'],
        { secenek: [
          { t: 'Bir imza listesi. Ustamıza güveniyoruz diye.', y: 1, sonuc: 'imza', cevap: [['bulent', 'yaparım. tutanak gibi. on iki daire on iki imza']] },
          { t: 'Bir şey yapmayalım. Kendi halleder.', y: -1, sonuc: 'yok', cevap: [['bulent', 'peki. ben yine de kapısına tuz dökerim']] }] }],
        sonucMetni: { imza: 'Bülent Abi bir kâğıt fotoğrafı atıyor: “Ustamıza güveniyoruz.” Altında ilk imza: kendi.', yok: 'Bülent Abi bir tuz çuvalı fotoğrafı atıyor. Başka bir şey yazmıyor.' } },
      choices: [
        { t: 'Bina Ceren’in arkasında duracak.', to: 'g6sohbet_iyi', sonuc: 'imza', set: 'g6_imza', adim: 'k6_hesap.imza' },
        { t: 'Bina bir şey yapmayacak.', to: 'g6sohbet_kotu', set: 'g6_imzasiz' }] },

    g6sohbet_iyi: { set: 'sokak', mood: 'safak', lines: [
      [N, 'İki numaradaki teyze gruba ilk kez yazıyor: “İmza bende.” Bir de bir kurabiye.'],
      [N, 'Otobüs geliyor. Camında IsıPlus’ın gülümseyen ailesi. Biniyorsun.']],
      next: 'f1' },

    g6sohbet_kotu: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Grup susuyor. Biri bir sabah çiçeği atıyor. Konu kapanıyor.'],
      [N, 'Otobüs geliyor. Camında IsıPlus’ın gülümseyen ailesi. Biniyorsun.']],
      next: 'f1' },
    f1: { set: 'kafe', on: ['selin'], lines: [
      [N, 'Selin köşede, bir masada. Kırmızı ruj yok bugün. Telefonu masada, ters çevrilmiş. Selin telefonunu hiç ters çevirmez.'],
      [N, 'Önünde iki fincan. Biri senin için. Soğumuş. Bir saattir bekliyor.'],
      ['selin', 'Dün sabah sana “sen düşün, ben hallederim” dedim. Hallettim işte. Kötü hallettim.', 'selin_kar_ara'],
      ['selin', 'Dün sabah “sonra konuşalım” yazdın. Ben de “peki” dedim. Peki. Sonra gece ikide Kaan aradı. Sonrayı beklemedim.', 'selin_kar_sessiz'],
      ['selin', 'Ben attım. Evet. Şifre bende. Dün gece IsıPlus’tan Kaan Bey aradı, gece ikide. “Hesabınız yarın bir şey paylaşacakmış, gaz kaçağıyla ilgili, bizi karalayacakmış. Önce biz paylaşalım. Anlaşma şimdi geçerli. Beş yüz bin.”', '!post_yok'],
      ['selin', 'Ben attım. Evet. Şifre bende. Dün gece IsıPlus’tan Kaan Bey aradı, gece ikide. “Bir binada kaçak oldu, sizin hesap bir şey yazmadan önce bizim versiyonumuz çıksın. Anlaşma şimdi geçerli. Beş yüz bin.”', 'post_yok'],
      ['selin', 'Beş yüz bin. Benim müdürüm beni bu ay kovacaktı. Hedef tutmadı. Bu anlaşma kurtaracaktı. Sen “hayır” dedin. Sen “bir hafta” dedin. Sen metni değiştirmek istedin. Hep sen. İki yıldır bu hesabın bütün işini ben yaptım. Yorumlar, mesajlar, gece yarıları.'],
      ['selin', 'Ben de bir kere sormadan bir şey yaptım. Bir kere. Kaan Bey metni gönderdi, ben bastım. Gaz kaçağını bilmiyordum. Ustayı bilmiyordum. Sonra sabah tweet’i okudum, sonra yorumları, sonra o minibüsü. Sonra telefonu kapattım.'],
      [N, 'Selin ağlıyor. Selin hiç ağlamaz. İki yıl önce, şarap gecesinde, şifreyi verdiğinde ağlamıştı. O zaman mutluluktan. Şimdi başka bir şeyden.'],
      [N, 'Selin telefonunu çeviriyor. Ekranda bir e-posta. Müdüründen. “Tebrikler Selin. IsıPlus anlaşması kapandı. Bu ayın yıldızısın.” Selin ekranı kapatıyor.'],
      ['selin', 'Ne yapmamı istersin? Söyle. Yaparım. Bir kere sen söyle, ben yapayım.']],
      ipucu: 'Selin bir hata yaptı ve senden bir cümle bekliyor. Ona ne söylediğin, iki yıllık bir dostluğun ve bir hesabın kaderini belirler.',
      choices: [
        { t: '“Seni affediyorum Selin. Ama şifreyi bana ver. Bundan sonra hesap sadece benim.”', to: 'f1b', set: 'selin_affet', guven: { selin: +1 } },
        { t: '“Şifreyi değiştiriyorum. Şimdi. Bir daha konuşmayalım bir süre.”', to: 'f1b', set: 'selin_kopar', guven: { selin: -2 } },
        { t: '“Bir düzeltme tweet’i yazacağız. Birlikte. Şimdi. Kaan Bey’in yalanını, Ceren’in rakorunu.”', to: 'f1b', set: 'selin_duzelt', guven: { selin: +2, hesap: +1 }, adim: 'k6_hesap.duzelt' }] },

    f1b: { set: 'kafe', on: ['selin'], lines: [
      [N, 'Selin şifreyi bir kâğıda yazıp uzatıyor. Sonra kâğıdı geri çekiyor, yırtıyor. “Değiştir” diyor. “Ben bilmeyeyim. Bilirsem bir gün yine yaparım.” Sana sarılıyor. Uzun. Kahvecinin garsonu başka masaya gidiyor.', 'selin_affet'],
      [N, 'Telefonunu çıkarıyorsun. Şifreyi değiştiriyorsun. Selin’in önünde. Selin izliyor. Bir şey demiyor. Sonra kalkıyor. Çantasını alıyor. Kapıda dönüp bakıyor. “İki yıl” diyor. “Ben bu hesabı büyüttüm. Sen sadece yazdın.” Gidiyor.', 'selin_kopar'],
      [N, 'Selin gözlerini siliyor. Telefonunu alıyor. Laptop açılıyor. İkiniz bir masada, bir düzeltme yazıyorsunuz. Selin’in menajer kafası, senin kalemin. “Bu sabah bu hesaptan atılan bir paylaşım, bu hesabın sahibinin onayı olmadan bir reklam anlaşmasıyla yayınlandı. Gerçek şu: o gece gaz kaçağına bir yetkili servisin montaj hatası sebep oldu. Bir bağımsız usta, Ceren Usta, binayı kurtardı.”', 'selin_duzelt'],
      [N, 'Selin “gönder” tuşunun üstünde parmağını tutuyor. “Bu anlaşmayı bozar” diyor. “IsıPlus dava açar. Müdürüm beni kovar.” Sonra basıyor. “Kovsun” diyor. “Bir kere de doğru şeyi yapayım.”', 'selin_duzelt'],
      [N, 'Düzeltme yayında. Bir saatte bir milyon. Ama bir şey daha oluyor: herkes soruyor. “Hesabın sahibi kim? Neden onaysız? Reklam ajansı mı yönetiyor?” Dört yüz bin kişi maskeye bakıyor. Maske titriyor.', 'selin_duzelt'],
      [N, 'Kalkmadan önce Selin telefonunu bir kere daha çeviriyor. Kaan Bey’in gece ikide attığı mesaj, ekranda duruyor.'],
      [N, 'Kaan Bey’den bir mesaj: “Metin ektedir. Sabah yedide yayında olsun. Gaz kaçağına özellikle değinin. Usta adı geçmesin, minibüs fotoğrafı yeter.”'],
      [N, '“Minibüs fotoğrafı yeter.” Selin ekranı kapatıyor. “Ekran görüntüsünü al” diyor. “Bir gün lazım olur. Ben bu adamı tanıdım artık.”'],
      [N, 'Garson hesabı getiriyor. İki kahve, biri hiç içilmemiş. Selin ikisini de ödüyor. “Bu benden” diyor. “Bugün her şey benden.”'],
      [N, 'Telefonun titriyor. Yiğit. “Abi/abla, dükkâna gelebilir misin? Ustam burada. Bir şey oldu. Kötü.”']],
      next: 'f1c' },

    f1c: { set: 'sokak', on: ['kaan'], tepki: [{ satir: 5, secenekler: [{ t: 'Sizin rakorunuz ama.', y: -1, cevap: 'Kanıtınız var mı?' }, { t: '(gülümse)', y: 0 }, { t: 'Geçti, sağ olun.', y: 1, cevap: 'Yetkiliyle hep geçer.' }] }], lines: [
      [N, 'Yiğit’in mesajıyla yokuşa koşuyorsun. Kestirme: İstiklal’in yan sokağı. Kar çamura dönmüş. Ayakkabın su alıyor.'],
      [N, 'Turuncu bir tabela. “IsıPlus Beyoğlu Bayisi.” Camda dev bir afiş: gülümseyen bir aile, bir kombi, bir slogan. “Yetkili servis, gönül rahatlığı.”'],
      [N, 'Kapının önünde Kaan Bey. Parlak takım, altında kar botları. Elinde karton bardak kahve. Telefonla konuşuyor.'],
      ['kaan', 'Kırk değişim dedim, otuz bir var. Kar var diye hedef düşmez. Karda kombi daha çok bozulur, sevinin.'],
      [N, 'Kaan Bey seni görüyor. Telefonu kapatıyor. Dişleri karın beyazından beyaz.'],
      ['kaan', 'Ooo, Cihangir! Gaz kaçağı olan bina, değil mi? Geçmiş olsun. Bu sabahki paylaşımı gördünüz mü? Herkes konuşuyor. Yetkisiz müdahale. Yazık.'],
      [N, 'Kaan Bey bir kartvizit uzatıyor. Altın yaldızlı. “Kombiniz eskiyse bir arayın” diyor. “Anakarttır. Hep anakarttır.”'],
      [N, 'Kartviziti alıyorsun. Cebine koyuyorsun, Bülent Abi’nin tuzunun yanına.'],
      [N, 'Camın içinde bir pano. “Ayın Yıldızı: Kaan Bey · 31 değişim.” Altında bir fotoğraf, aynı dişler. Yanında bir kupa, plastik, altın renkli.'],
      [N, 'İçeride bir masa, bir bilgisayar, önünde bir tabela: “Müşterilerimizin kullanımına açıktır.” Bilgisayarın başında kimse yok. Ekranı açık.'],
      [N, 'Camın alt köşesinde küçük bir çıkartma gözüne takılıyor. “Misafir Wi-Fi: IsiPlus_Misafir · şifre yok.”'],
      [N, 'Kaan Bey içeri giriyor. Kapının zili çalıyor, neşeli bir melodi. Arkasından bakıyorsun. Kahvesini kapının önündeki kara dökmüş. Kar kahverengi.']],
      next: 'f2' },
    f2: { set: 'sokak', on: ['ceren', 'yigit'], lines: [
      [N, 'Tophane. Bir yokuşun dibinde, bir apartmanın zemin katında, dört metrekarelik bir dükkân. Camında kırmızı harfler: “Usta Kemal Isı · 1987.” İçeride bir tezgâh, raflarda parçalar, duvarda bir fotoğraf: Kemal Usta, bıyıklı, gülümseyen, bir alet çantasıyla.'],
      [N, 'Ceren tezgâhın arkasında. Bilgisayarın başında. Yiğit yanında. İkisi de ekrana bakıyor. Seni görünce Ceren başını kaldırmıyor.', 'sabah_itiraf'],
      [N, 'Ceren tezgâhın arkasında. Bilgisayarın başında. Yiğit yanında. İkisi de ekrana bakıyor. Seni görünce Ceren bir an gülümsüyor, sonra ekrana dönüyor.', '!sabah_itiraf'],
      [N, 'Ekranda bir tüketici şikâyet sitesi. Usta Kemal Isı’nın sayfası. Bir haftada otuz şikâyet. “Kombimi bozdu.” “Kaçak parça taktı.” “Gaz kaçırdı.” “Sigortasız usta.” Hepsi aynı hafta. Hepsi bir yıldız.'],
      ['yigit', 'Bir de bu. Tüketici hakem heyetinden bir yazı. Biri resmi şikâyette bulunmuş. “Gaz kaçağına sebep olan yetkisiz müdahale.” Duruşma gelecek hafta. Ustamın ruhsatını askıya alabilirler.'],
      [N, 'Ceren bir şey söylemiyor. Ekrana bakıyor. Şikâyetleri tek tek okuyor. Bir müşterinin adı. Bir başka müşterinin adı. Hiçbiri tanıdık değil. “Bu insanların hiçbirinin kombisine dokunmadım” diyor. “Hiçbirini tanımıyorum.”'],
      [N, 'Otuz şikâyet. Bir hafta. Hepsi aynı cümle yapısında. Senin işin bu: metinler. Bir metnin kim tarafından yazıldığını bilirsin. Bu otuz şikâyet tek bir elden çıkmış. Belki tek bir bilgisayardan.']],
      ipucu: 'Otuz sahte şikâyet bir el izi bırakır. Onu nasıl bulduğun, bir hakem heyetinin masasında ne kadar ağır basacağını belirler.',
      choices: [
        { t: '“Siteye yazalım. Şikâyetlerin IP kayıtlarını isteyelim. Resmi yazıyla. Ben metni yazarım.”', to: 'f2b', set: 'sikayet_ip', delil: 'sikayet', guven: { yigit: +1 }, adim: 'k6_hesap.ip' },
        { t: '@KiraciGunlugu’ndan bir tweet: “Bir ustaya bir haftada otuz sahte şikâyet. Kim yazdı acaba?”', to: 'f2b', set: 'sikayet_tweet', guven: { hesap: +1 } },
        { t: '“Arda’nın bir avukat arkadaşı var. Onu arayayım.”', to: 'f2b', set: 'sikayet_arda', guven: { arda: +1 } }] },

    f2b: { set: 'sokak', on: ['ceren', 'yigit'], lines: [
      [N, 'Bir dilekçe yazıyorsun. Tezgâhın üstünde, Ceren’in bilgisayarında. Resmi, kısa, net. Site iki saat içinde cevap veriyor, beklenmedik bir hızla. Otuz şikâyetin yirmi sekizi aynı IP adresinden. Bir adres. Beyoğlu’nda bir işyeri. Misafir Wi-Fi ağı.', 'sikayet_ip'],
      [N, 'Yiğit adresi haritaya yazıyor. Bir mağaza çıkıyor. İstiklal’in yan sokağında. Turuncu bir tabela. “IsıPlus Beyoğlu Bayisi.” Yiğit ekrana bakıyor. Ceren ekrana bakıyor. Ceren gülüyor. Acı acı. “Misafir Wi-Fi’si” diyor. “Bari şifreli yapsaydınız.”', 'sikayet_ip'],
      [N, 'Tweet’i atıyorsun. Ceren’in dükkânında, Ceren’in yanında, Ceren görmeden, telefonundan. Bir saat sonra Yiğit telefonuna bakıyor. “Ustam!” diyor. “O hesap! Seni savunmuş! Otuz sahte şikâyet diyor!”', 'sikayet_tweet'],
      [N, 'Ceren bakıyor. Bir şey söylemiyor ilk anda. Sonra “bu hesap” diyor. “Bu sabah beni suçladı. Şimdi savunuyor. Bu hesabın sahibi kafayı yemiş.”', '!sabah_itiraf'],
      [N, 'Ceren bakıyor. Sana bakıyor. Bu sabah mutfağında itiraf ettiğin hesap. Şimdi onu savunuyor, onun dükkânında, onun yanında. Ceren telefonu tezgâha bırakıyor. “Kendini mi temize çıkarıyorsun?” diyor. “Bir tweet’le?”', 'sabah_itiraf'],
      [N, 'Arda’yı arıyorsun. Arda bir saat sonra geliyor, yanında bir kadın. Kırklarında, takım elbiseli, sert. Avukat Nur Hanım. Arda’nın konservatuvardan arkadaşı, avukat olmuş. “Müzik yapamadım” diyor. “Dava yapıyorum.” Şikâyetlere bakıyor. On dakika.', 'sikayet_arda'],
      [N, 'Avukat Nur Hanım bir dilekçe hazırlıyor. Siteye, hakem heyetine. “IP kayıtlarını isteyeceğiz” diyor. “Yetkili servislerin bu oyununu biliyorum. Annemin kombisini de böyle değiştirdiler.” Ceren ona bakıyor. Bir avukat, bir çellist, bir müşteri. Dükkânında. İçinde bir şey yumuşuyor.', 'sikayet_arda'],
      [N, 'Yiğit tezgâhın altındaki küçük tüpü yakıyor. Bir cezve, üç bardak. Dükkânın içi çay kokuyor, bir de yağ.']],
      next: 'g6dukkan' },

    // Tophane, dört metrekare: ortasından başlayan bir okuma.
    g6dukkan: { set: 'sokak', on: ['ceren', 'yigit'], lines: [
      [N, 'Öğlen. Dükkânın içinde üç kişi, dört metrekare. Yiğit şikâyetleri tek tek, sesli okuyor.'],
      ['yigit', '“Usta kaba davrandı.” Ustam kimseye kaba davranmaz. Sadece konuşmaz.'],
      ['ceren', 'Konuşmamak kabalık sayılıyormuş demek.'],
      ['yigit', '“Usta kombiye tekme attı.” Ustam tekme atmaz. Bir kere vurdu, kombi de çalıştı.'],
      ['ceren', 'O vurmak değildi. Teknik bir dokunuştu.'],
      ['yigit', 'Her birine cevap yazayım mı? Bir kalp, bir boru anahtarı.'],
      ['ceren', 'Yazma. Şikâyete emoji yazılmaz. Babam derdi: arızaya bağırma, arıza duyar.'],
      [N, 'Yiğit telefonu bırakıyor. Sonra yeniden alıyor. Sonra bırakıyor. Ceren tezgâhın altından bir cezve çıkarıyor.'],
      ['yigit', 'Ustam, otuzunun da cümlesi aynı. Kopyala yapıştır.'],
      ['ceren', 'Otuz müşteri aynı cümleyi kurmaz. Otuz müşteri aynı kombiyi bile almaz.'],
      [N, 'Ceren sana bakıyor. Metin senin işin. Bir metnin kim tarafından yazıldığını sen bilirsin.'],
      [N, 'Yiğit telefonunu uzatıyor: apartman grubunda Bülent Abi’nin listesi. On iki daire, on iki imza. Ceren bakmıyor. Sonra bakıyor.', 'g6_imza'],
      [N, 'Yiğit apartman grubuna bakıyor. Bülent Abi bir tuz fotoğrafı atmış, o kadar.', 'g6_imzasiz']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Ciddi bir teklifti.' }, { t: '(telefonu al)', y: 0 }, { t: 'Yiğit, bırak.', y: -1, cevap: 'Bırakıyorum. Kalp hariç.' }] }],
      next: 'f2g' },
    f2g: { set: 'sokak', on: ['ceren', 'yigit'], tepki: [{ satir: 2, secenekler: [{ t: 'Anakart kırk yaşında!', y: 1, ifade: 'kahkaha', cevap: 'Benden sağlam, benden.' }, { t: '(poşete bak)', y: 0 }, { t: 'Ceren, meşgulüz.', y: -1, cevap: 'Müşteriye meşgul denmez.' }] }], lines: [
      [N, 'Öğleden sonra kapı açılıyor. Kasketli, yaşlı bir adam. Elinde bir market poşeti. Poşetin içinde yeşil bir elektronik kart.'],
      [N, 'Adam poşeti tezgâha bırakıyor. “Kızım, bunu IsıPlus söktü” diyor. “Anakart bitti dediler. On dört bin aldılar. Atmaya kıyamadım. Bu bitmiş mi?”'],
      ['ceren', 'Bakalım amca. Anakartın kalbi bitmez, sadece küser. Yiğit, test cihazını ver.'],
      [N, 'Ceren kartı cihaza bağlıyor. Bir ışık yanıyor. Yeşil. Bir ışık daha. Yeşil. Ceren kaşlarını kaldırıyor.'],
      ['ceren', 'Amca, bu kart sağlam. Turp gibi. Sana yeni bir kombi satmışlar, eskisi çalışıyormuş.'],
      [N, 'Amca kasketini çıkarıyor. Bir süre kartına bakıyor. Sonra kasketini geri takıyor. “Biliyordum” diyor. “Rahmetli Kemal Usta da derdi. ‘Turuncu tabelalılara açma kapıyı.’”'],
      [N, 'Ceren donup kalıyor. Babasının adı. Bir yabancının ağzından, bir anakartın üstünde.'],
      [N, 'Amca kartı poşete koyup gidiyor. Kapıda dönüyor. “Sen onun kızısın, değil mi?” diyor. “Gözlerin onun. İnadın da.” Kapı kapanıyor.'],
      [N, 'Ceren tezgâhın altındaki çekmeceye bakıyor. Kilitli. Anahtarı boynunda, bir zincirde. Eli zincire gidiyor. Duruyor.'],
      [N, 'Akşam. Dükkândan çıkıyorsun. Ceren kapıda. Kepengi indiriyor, yarıya. Babasının fotoğrafına bakıyor bir an.'],
      ['ceren', 'Yarın babamın defterini açacağım. Kararımı verdim. Bu hakem heyeti, bu şikâyetler, bu tweet’ler. Babam bir şey biliyordu. Yazmış. Okuyacağım.', '!sabah_itiraf'],
      ['ceren', 'Yarın babamın defterini açacağım. Yalnız. Sen gelme. Sen... sen geldin, sen gittin. Babamın defteri başka.', 'sabah_itiraf']],
      next: 'f2c' },

    f2c: { set: 'sokak', mood: 'gece', on: ['yigit'], lines: [
      [N, 'Dükkândan çıkınca Yiğit seni yokuşun başına kadar geçiriyor. Elleri cebinde, berenin altından kulakları kırmızı. Bir şey söyleyecek gibi. Söylemiyor. Sonra söylüyor.'],
      ['yigit', 'Biliyor musun, ustamın babası beni işe aldığında on beş yaşındaydım. Okulu bırakmıştım. Annem ağlıyordu. Kemal Usta bana bir boru anahtarı verdi, ilk gün. “Bunu tut” dedi. “Bu anahtarı tutmayı öğrenirsen her şeyi tutmayı öğrenirsin.”'],
      ['yigit', 'Sonra öldü. Ustam bana “gitmek istersen git” dedi. Ben kaldım. Boru anahtarını tutmayı öğrenmemiştim daha. Hâlâ öğrenmedim tam. Ama ustamı tutuyorum. Bir çırak bir ustayı tutar.'],
      [N, 'Yiğit bir taşa tekme atıyor. Taş yokuştan aşağı yuvarlanıyor, bir arabanın tekerine çarpıyor, duruyor.'],
      ['yigit', 'Sen de birini tutuyorsun galiba. Hesabını. Dört yüz bin kişi. Ama hesap seni tutmuyor. Fark ettin mi? Sen düşsen hesap kimseye söylemez. Ama ustam düşerse ben söylerim. Herkese.'],
      [N, 'Yiğit telefonunu çıkarıyor. Ekranı sana gösteriyor. @KiraciGunlugu’nun profili. Takip butonu mavi. Takipte.'],
      [N, 'Yiğit başparmağını butonun üstünde tutuyor. Bir saniye. İki. Basıyor. “Takibi bırak.” Buton beyaza dönüyor.'],
      ['yigit', 'İki yıl takip ettim. Her tweet’e kalp attım. Ustamın videosuna bile. O gün de attım. Sonra sildim kalbimi. Kalp silinince bildirim gitmez, biliyor musun? Kimse bilmez sildiğini.'],
      [N, 'Yiğit bunu söylediğine kendisi de şaşırıyor. Kızarıyor. “Neyse” diyor. “Ben gideyim. Ustam tek başına kepengi indiremez. İnatçı ama kepenk ağır.” Yokuştan aşağı koşuyor. Bir kere düşüyor. Kalkıyor. Koşmaya devam ediyor.']],
      next: 'f2f' },

    f2f: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Karaköy iskelesi. Rüzgâr denizden geliyor, tuzlu. Vapurun kalkmasına on dakika var.'],
      [N, 'Bankta oturup hesabın mesaj kutusunu açıyorsun. Bu sabahtan beri dört yüz mesaj.'],
      [N, 'Biri yazmış: “Bir ustaya iftira attınız, sizi takipten çıkıyorum. Ama önce, ustanın numarası ne? Kombim bozuk.”'],
      [N, 'Bir başkası: “Ben IsıPlus’tan değiştirdim kombimi, on dört bin verdim, eskisi çalışıyordu bence. Bunu yazsanıza.”'],
      [N, 'Bir başkası, sadece: “Siz kimsiniz?”'],
      [N, 'İskelenin panosunda dev bir afiş. Gülümseyen bir aile, bir kombi, turuncu. Biri afişin üstüne keçeli kalemle yazmış: “Anakarttır.”'],
      [N, 'Gülüyorsun. Yalnız, bir iskelede, bir afişe. Sonra vapurun düdüğü. Biniyorsun.']],
      next: 'f2d' },
    f2d: { set: 'vapur', mood: 'gece', on: [], lines: [
      [N, 'Son vapur. Kadıköy’e. Hiçbir işin yok Kadıköy’de.'],
      [N, 'Güverte boş. Soğuk. Bir simitçi, bir martı, bir sen.'],
      [N, 'Telefonun açık. Taslaklar. Bir taslak var, sekiz aydır orada. Başlığı yok. Tek cümle: “Bir videoyu sildim ama ...”'],
      [N, 'Cümle yarım. Sekiz aydır yarım.'],
      [N, 'Bir martı simidini kapıyor. Elinden. Gidiyor. Simitçi gülüyor. “Martı da bir şey kapmak ister” diyor. “Herkes gibi.”'],
      [N, 'Kadıköy’de inmiyorsun. Aynı vapurla geri dönüyorsun. Kaptan seni görüyor. Bir şey demiyor. Bir çay getiriyor.'],
      [N, 'Taslağı silmiyorsun. Ama kaydediyorsun. Bir kelime ekleyerek: “...Ceren”.']],
      next: 'g6ara' },

    // Mini oyun (ara): eve dönerken karanlık merdiven. Ceren’in izleri.
    g6ara: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Apartmanın kapısı. Otomatik ışık yine bozuk. Telefonunun feneri. Merdivende dün geceden kalma mum kokusu.'],
      [N, 'Ceren bu binada bir gece kaldı. Bir ustanın izi hep bir yerde kalır.']],
      ipucu: 'Bir usta eldivenini ısındığı yerde çıkarır. Kutularını ise göz hizasında bir yere bırakır.',
      oyun: { tur: 'ara', soru: 'Karanlık merdivende Ceren’in izlerini bul.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'kalorifer', ad: 'Kalorifer', t: 'Kaloriferin üstünde bir eldiven. Avucu yağlı, parmak uçları delik. Ceren’in. Dün gece mumları yakarken çıkarmış.' },
          { yer: 'vazo', ad: 'Pervazdaki vazo', t: 'Vazonun dibinde boş bir conta kutusu. Üstünde kurşun kalemle: “Üçüncü kat. İki tur.”' },
          { yer: 'isik', ad: 'Işık zinciri', bos: true, t: 'Otomatik ışık bozuk. Bülent Abi bir not yapıştırmış: “Bakımda. Sabır.”' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda dün geceden kalma mum damlaları. Biri kalp şeklinde akmış. Tesadüf.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Pencereden Cihangir. Karşı çatıda kar eriyor, damla damla. Başka bir şey yok.' }],
        sonucMetni: { tamam: 'Eldiven cebinde, kutu elinde. Kapına varıyorsun.', eksik: 'Fenerin titriyor. Kapına varıyorsun, eli boş.' } },
      choices: [
        { t: 'Ceren’in eldivenini buldun.', to: 'g6ara_iyi', sonuc: 'tamam', set: 'g6_eldiven', adim: 'k6_yan.eldiven' },
        { t: 'Karanlıkta bir şey bulamadın.', to: 'g6ara_kotu', set: 'g6_eldivensiz' }] },

    g6ara_iyi: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Eldiveni cebine koyuyorsun. Parmak uçları delik. Kırk yıllık bir dükkânda kırk eldiven eskir.'],
      [N, 'Kutunun üstündeki yazıya bakıyorsun: “İki tur.” Yarım değil.']],
      next: 'f2e' },

    g6ara_kotu: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Fenerini indiriyorsun. Merdiven karanlık. Kaloriferin üstünde bir şey var mıydı? Bakmadın.'],
      [N, 'Yukarıdan bir kapı açılıp kapanıyor. Çello sesi yok. Arda bu gece çalmıyor.']],
      next: 'f2e' },
    f2e: { set: 'ev', mood: 'gece', on: ['anne'], tepki: [{ satir: 6, secenekler: [{ t: 'Anne, örtü yanar!', y: 1, ifade: 'saskin', cevap: 'Yanmaz, pamuk o.' }, { t: '(gül)', y: 0 }, { t: 'Kaldır onu lütfen.', y: -1, cevap: 'Sen bana karışma.' }] }], lines: [
      [N, 'Gece on bir. Eve dönüyorsun. Paspasın üstünde hâlâ Bülent Abi’nin tuzu.'],
      [N, 'Telefonda bir sesli mesaj. Nadir Bey. Antalya’dan. Arkada bir televizyon, bir de çaydanlık.'],
      [N, 'Nadir Bey’in sesi: “Haberlerde bizim bina! Gaz mı kaçmış? Bak evladım, kombi kiracıya aittir. Gaz da kiracıya aittir. Damlaya damlaya göl olur, kaça kaça fatura olur.”'],
      [N, 'Sesli mesaj bitmeden görüntülü arama düşüyor. Annen. İzmir. Ekranın yarısı annenin burnu.'],
      ['anne', 'Haberde gördüm! Cihangir! Bizim çocuk Cihangir’de oturuyor! Kombiyi kapat. Gazı da kapat. Vana hangisi biliyor musun?'],
      [N, 'Annen telefonu çeviriyor. Kendi mutfağı. Yirmi yıllık kombi. Üstünde bir dantel örtü, örtünün üstünde bir saksı fesleğen.'],
      ['anne', 'Bak, ben örtü koydum, yirmi yıldır bir kere bozulmadı. Kombi de insan gibi. Üşütmeyeceksin.'],
      [N, 'Annen sesini alçaltıyor. Ekranı yüzüne yaklaştırıyor. “O usta kız” diyor. “Ceren. Haberde onun minibüsü vardı. İyi mi?”'],
      [N, 'Ne diyeceğini bilmiyorsun. “Bilmiyorum anne” diyorsun. Bu gece söylediğin en doğru cümle.', 'sabah_itiraf'],
      [N, '“İyi” diyorsun. Annen başını sallıyor. “Bir gün benim kombime de baksın” diyor. “Örtüyü kaldırmam ama.”', '!sabah_itiraf'],
      [N, 'Annen kapatmadan önce fesleğeni ekrana tutuyor. “Bunu da gör” diyor. “Bu da yirmi yaşında. Kombinin üstünde büyüdü. Sıcağı sever.”'],
      [N, 'Annen kapatıyor. Ev sessiz. Kombin çalışıyor, alçak sesle. Ceren’in taktığı conta.'],
      [N, 'Kapının dışından bir ses geliyor. Bir şişe, mermere bırakılıyor. Sonra iki bardak. Biri basamağa oturuyor.']],
      next: 'f3' },
    f3: { set: 'apartman', mood: 'gece', on: ['arda'], sure: 10, lines: [
      [N, 'Gece. Apartman. Merdivende Arda oturuyor, senin kapının önünde, basamakta. Bir şişe şarap, iki bardak. Çello yok. Seni bekliyor.'],
      ['arda', 'Konser önümüzdeki cuma. Yeni tarih. Gelir misin? Yine ön sıra?'],
      [N, 'Arda’nın yanında katlanmış bir afiş. Süreyya Operası. “Oda Müziği Akşamı · Solist: Arda.” Yeni tarih kalemle düzeltilmiş. Eski tarihin üstü çizik.'],
      [N, 'Cebinde Ceren’in eldiveni. Arda eldivene bakıyor, bir şey demiyor. Bardağı dolduruyor.', 'g6_eldiven'],
      [N, 'Merdivende bir eldiven kaloriferin üstünde kalmış. Arda’nın sırtı ona dönük. Sen de bakmıyorsun.', 'g6_eldivensiz'],
      [N, 'Arda afişi sana uzatıyor. “Sana” diyor. “İlk afiş. Bir tane bastırdılar, ben de çaldım.”'],
      [N, 'Oturuyorsun. Arda şarabı dolduruyor. Bir süre konuşmuyorsunuz. Merdiven boşluğu. Mermer. Dün gece bir çello, bir sessizlik, bir alkış.'],
      ['arda', 'Bir şey taşıyorsun. Yüzünden belli. Bir haftadır. Ceren’e bakarken bir şey kayıyor yüzünden. Bir sır gibi. Ben müzisyenim. Yüzlere bakmayı bilirim. Bir nota yanlış çıkınca orkestradaki herkesin yüzü aynı şeyi yapar.', '!sabah_itiraf'],
      ['arda', 'Ceren bugün ağladı. Bülent Abi gördü, merdivende. Ceren hiç ağlamaz, dedi. Ne oldu? Sen biliyorsun. Yüzünden belli.', 'sabah_itiraf'],
      [N, 'Arda bekliyor. Şarap bardağını tutuyor, içmiyor. Bir çellist bir sırrı dinlemeye hazır.']],
      ipucu: 'Arda bir kapı açıyor. Ona söylersen bir yükü paylaşırsın. Söylemezsen o yükü tek başına taşırsın, ama Arda’yla aranda bir mesafe kalır.',
      choices: [
        { t: 'Anlat. Her şeyi. Hesabı, videoyu, sekiz ayı, Selin’i.', to: 'f3b', set: 'arda_anlat', guven: { arda: +2 }, adim: 'k6_hesap.arda' },
        { t: '“Yok bir şey Arda. Yoruldum sadece.” Şarabından bir yudum al.', to: 'f3b', set: 'arda_sakla', guven: { arda: -1 }, varsayilan: true }] },

    f3b: { set: 'apartman', mood: 'gece', on: ['arda'], son: true, lines: [
      [N, 'Anlatıyorsun. Merdivende. Arda dinliyor. Hiç sözünü kesmeden. Şarap bardağı elinde, dolu. Anlattıkça bardağın içindeki şarap titriyor, Arda’nın elinden.', 'arda_anlat'],
      ['arda', 'Dört yüz bin kişi. Ben bir salonda iki yüz kişiye çalacağım diye bir haftadır uyuyamıyorum. Sen her gün dört yüz bin kişiye yazıyorsun. Ve kimse senin kim olduğunu bilmiyor. Bu çok yalnız olmalı.', 'arda_anlat'],
      ['arda', 'Ceren’e söyle. Söylediysen bir daha söyle. Bir kere yetmez. Bir parçayı bir kere çalarsan kimse ezberlemez. Ama söyle.', 'arda_anlat'],
      [N, 'Arda başını sallıyor. “Tamam” diyor. “Yorgunluk.” Ama inanmıyor. Şarabını bitiriyor. Kalkıyor. “Cuma” diyor. “Ön sıra. Gelirsen.” Merdivenden çıkıyor. Tavandan bir süre sonra çello sesi geliyor. Yeni bir parça. Bilmediğin bir parça.', 'arda_sakla'],
      [N, 'Gece yarısı. Telefonun titriyor. Yiğit.'],
      [N, 'Yiğit yazıyor: “Bir hafta doldu. Yarın ustama söyleyeceğim. Sen söylemezsen. Ustam defteri açacak yarın. O defterin yanında bir yalan olmasın.”', 'yigit_sir'],
      [N, 'Yiğit yazıyor: “Ustam yarın defteri açacak. Sen söyledin, biliyorum. Ustam bütün gün konuşmadı. Ama bir şey dedi akşam. ‘Defteri o olmadan açamam galiba. Ne garip.’ Ben bir şey demedim. Gel. Yarın saat onda dükkânda.”', 'sabah_itiraf'],
      [N, 'Yiğit yazıyor: “Ustam yarın babasının defterini açacak. Saat onda, dükkânda. Senin de gelmeni istiyor, söylemedi ama istiyor. Bir de... ben hâlâ biliyorum. Sen biliyorsun ki biliyorum. Yarın o defterin yanında bir yalan olmasın.”', 'yigit_inkar'],
      [N, 'Yiğit yazıyor: “Ustam yarın babasının defterini açacak. Saat onda, dükkânda. Senin de gelmeni istiyor. Ben sana kızmıyorum artık. Ama ustam bilmeli. Defterden önce.”', 'yigit_itiraf'],
      [N, 'Yarın saat on. Tophane. Dört metrekarelik bir dükkân. Bir defter. Kırk yıl. Kırmızı kalemle notlar. Ve bir hesap, dört yüz bin takipçi, bir sır, artık bir sır olmayabilir.']],
      gelecek: 'Usta Kemal’in defteri açılıyor: kırmızı kalemle yazılmış yirmi üç adres, bir firmanın adı ve Ceren’in hiç bilmediği bir hikâye; bir de defterin arasından düşen bir fotoğraf.' }
  }
};
