import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 6: "Merdiven Altı"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/KOMBI_KANON.md
// Mekânlar: ev (dairen), sokak (yokuş, durak, IsıPlus bayisinin önü, Tophane'deki dükkân), kafe (Beyoğlu'nda kahveci),
//   vapur (son vapur), apartman (karanlık merdiven).
// KARAKTERLER: ceren, yigit, bulent (grupta), selin, kaan, arda, nadir (sesli mesaj).
// Okunan önceki bayraklar: ceren_bilir, k5_ceren_sakla, k5_yigit_itiraf / _sir / _inkar, selin_kar_ara / _sessiz,
//   k2_teklif_red / _dusun / _metin, k2_nadir_tehdit, k3_anakart_al, k3_dm_yok, k4_ara_ceren, bulent_dava, g4_ceren_gizli.
// Büyük kararlar: k6_itiraf / k6_sakla (f0), k6_selin_affet / k6_selin_kopar / k6_selin_duzelt (f1).
// Genişletme (2026-12): f1d IsıPlus bayisinin camı ve yarım kalmış şikâyet sayfası (g6_bayi_foto / g6_bayi_gir -> f2b).
// Sonraki bölümlerin okuduğu küçük bayraklar: ceren_bilir (k6_itiraf ile), kaan_mesaj, sikayet_ip (delil sikayet) / sikayet_tweet /
//   sikayet_arda, g6_imza, g6_eldiven, arda_anlat / arda_sakla, fatura delili (k3_anakart_al ise).

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  gorevler: [
    { id: 'k6_hesap', ad: 'Hesap kimin?', alt: 'Hesabından senin atmadığın bir tweet çıktı. Ceren’in minibüsünün fotoğrafıyla. Bugün bu düğümü çözmen lazım.',
      adimlar: [{ id: 'itiraf', ad: 'Ceren’e gerçeği söyle' }, { id: 'duzelt', ad: 'Selin’le hesabı düzelt' }, { id: 'ip', ad: 'Sahte şikâyetlerin izini sür' }, { id: 'imza', ad: 'Binayı Ceren’in arkasında topla' }, { id: 'arda', ad: 'Arda’ya anlat' }],
      gerek: 3,
      odul: { guven: { hesap: +1 }, not: 'Takipçilerin sana daha çok güveniyor · sezon ipucu: Kemal Usta’nın defterinde kırmızı kalemle yazılmış yirmi üç adres var.' } },
    { id: 'k6_yan', ad: 'Ustanın izi', yan: true, alt: 'Ceren bu binada bir gece kaldı. Bir ustanın izi hep bir yerde kalır.',
      adimlar: [{ id: 'eldiven', ad: 'Ceren’in eldivenini bul' }],
      odul: { not: 'Eldivenin cebinde. Bir gün geri vermek için bir bahanen var.' } }],
  onceki: [
    ['Kar gecesinde Ceren’e o hesabın senin olduğunu söyledin. Sabah kapının altında bir not vardı: “Neden sen.”', 'k5_ceren_soyle'],
    ['Kar gecesinde Ceren’e gerçeği değil, bir teselli verdin.', 'k5_ceren_sakla'],
    ['Yiğit’e gerçeği söyledin. “Kendiniz söyleyin” dedi.', 'k5_yigit_itiraf'],
    ['Yiğit’ten bir hafta susmasını istedin.', 'k5_yigit_sir'],
    ['Yiğit’e yalan söyledin: “Panel açık kalmış.”', 'k5_yigit_inkar'],
    ['Arda merdivende çaldı, parça ilk kez bitti.', 'nota_sen'],
    ['Sabah hesabından senin atmadığın bir tweet çıktı: “Bağımsız ustalara güvenmeyin.” Altında Ceren’in minibüsü.']],
  nodes: {
    g6soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısı, senin kapının önündeki basamakta biri oturuyor. Yanında bir şişe şarap ve iki bardak var.'],
      [N, 'Yanında katlanmış bir afiş: bir oda müziği akşamı. Solistin adının üstünde kırmızı bir çarpı, yanına yeni bir tarih yazılmış.'],
      [N, '“Bir şey taşıyorsun” diyor çellist. “Bir haftadır yüzünden belli.” Ama bu geceye gelmeden önce, sabahın yedisinde bir mutfakta çay bardağı tezgâha bırakılıyor.']],
      next: 'f0' },

    f0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 6 · Merdiven Altı', on: ['ceren'], soru: 'Ceren’e ne diyeceksin?', lines: [
      [N, 'Ceren tweet’i mutfakta, menemen tavasının yanında okuyor. Bir kez, iki kez. Üçüncüde çay bardağını tezgâha bırakıyor.', 'k5_ceren_sakla'],
      ['ceren', 'Bu hafta bir binada gaz kaçmış, sebep yetkisiz müdahaleymiş. Bu bina. O gece. Benim minibüsüm.', 'k5_ceren_sakla'],
      ['ceren', 'Yine o hesap. Sekiz ay önce babamın cenazesinden sonra. Şimdi bu. Bu hesap beni neden bu kadar seviyor?', 'k5_ceren_sakla'],
      [N, 'Telefonun çalıyor. Ceren arıyor, dükkândan. Sesi hiç yükselmiyor, bu yüzden daha kötü.', 'ceren_bilir'],
      ['ceren', 'Gördüm. Senin hesabın. Benim minibüsüm. Dün gece sana kahve yapmayı düşünüyordum, biliyor musun?', 'ceren_bilir'],
      ['ceren', 'Bunu da sen mi attın?', 'ceren_bilir'],
      [N, 'Ceren bekliyor. Bu sefer söyleyeceğin her kelime aranızda kalacak.']],
      ipucu: 'Bir yalan bir hafta dayanır. Bir gerçek, ilk gün daha çok acıtır.',
      choices: [
        { t: '“Ceren, o hesap benim. Bu tweet’i ben atmadım ama hesap benim. Sekiz ay önceki video da.”', to: 'f0b', if: '!ceren_bilir', set: ['k6_itiraf', 'ceren_bilir', 'f0_m_itiraf'], guven: { ceren: -1, yigit: +1 }, adim: 'k6_hesap.itiraf',
          buyuk: 'Ceren’e hesabın senin olduğunu söyledin.' },
        { t: 'Ceren görmeden tweet’i sil. Sonra hiçbir şey söyleme.', to: 'f0b', if: '!ceren_bilir', set: ['k6_sakla', 'f0_m_sakla'], guven: { ceren: -1, hesap: -1 },
          buyuk: 'Tweet’i sildin ve yine sustun.' },
        { t: '“Ben atmadım. Ama hesap benim, sorumluluğu da benim.”', to: 'f0b', if: 'ceren_bilir', set: ['k6_itiraf', 'f0_t_itiraf', 'f0_tel'], guven: { ceren: +1 }, adim: 'k6_hesap.itiraf',
          buyuk: 'Ceren’e sorumluluğu üstlendiğini söyledin.' },
        { t: '“Selin attı. Benim haberim yoktu, şifre ondaydı.”', to: 'f0b', if: 'ceren_bilir', set: ['k6_sakla', 'f0_t_sakla', 'f0_tel'], guven: { ceren: -1, selin: -1 },
          buyuk: 'Suçu Selin’e attın.' }] },

    f0b: { set: 'ev', mood: 'safak', on: ['ceren'], lines: [
      [N, 'Ceren uzun uzun yüzüne bakıyor. Sonra tavanı, tavandaki lekeyi, banyonun kapısını görüyor; bu evdeki her şeyin bir anlamı değişmiş gibi.', 'f0_m_itiraf'],
      ['ceren', 'Benim kombimi tamir ettiğim ev. Kahve yaptığın gün. Defteri gösterdiğim gün. Hepsinde biliyordun.', 'f0_m_itiraf'],
      [N, 'Ceren montunu alıyor. Kapıda bir an duruyor ama dönmüyor. “Bugün işim var” diyor. “Tophane’de. Sen gelme.”', 'f0_m_itiraf'],
      [N, 'Tweet’i siliyorsun. Ceren telefonuna bakıyor, tweet ekranında kaybolmuş. “Silinmiş” diyor şaşkınlıkla. “Biri utanmış galiba.” Ellerini tulumuna silip menemeni bitirmeden kalkıyor.', 'f0_m_sakla'],
      [N, 'Telefonun öbür ucunda Ceren bir süre susuyor. “Tamam” diyor. “Sorumluluk. Bu kelimeyi kullanan insan genelde kaçmaz.” Sonra kapatıyor ama kapatmadan önce derin bir nefes alıyor.', 'f0_t_itiraf'],
      [N, 'Telefonda kısa bir sessizlik oluyor. “Selin” diyor Ceren. “Peki. Şifreyi ona kim verdi?” Cevap vermeden telefon kapanıyor.', 'f0_t_sakla'],
      [N, 'Telefonun bir daha titriyor. Yiğit: “Gördüm. Ustam gördü. Siz bilirsiniz ama ben artık susmayacağım.”', 'k5_yigit_sir'],
      [N, 'Telefonun bir daha titriyor. Yiğit: “Panel açık kalmış demiştiniz. Ustam bu sabah minibüsün fotoğrafını görünce ağladı. Bir daha bana yalan söylemeyin.”', 'k5_yigit_inkar']],
      next: 'f0c' },

    f0c: { set: 'sokak', on: [], lines: [
      [N, 'Bir saat sonra Beyoğlu’na iniyorsun. Cihangir yokuşunda kar eriyor; saçaklardan su damlıyor, her adımda bir damla ensene düşüyor.'],
      [N, 'Otobüs durağında iki genç var. Biri telefonunu öbürüne gösterip yüksek sesle okuyor: “Bağımsız ustalara güvenmeyin.” Öbürü gülüyor: “Bu hesap efsane ya, hep haklı.”', '!k6_sakla'],
      [N, 'Otobüs durağında iki genç var. Biri telefonunu öbürüne gösteriyor: “Bu sabah bir tweet vardı, silinmiş. Ekran görüntüsü her yerde ama.”', 'k6_sakla'],
      [N, 'Durağın camında bir IsıPlus afişi asılı: gülümseyen bir aile, sıcak bir salon, “Gönül Rahatlığı.” Telefonun titriyor. Apartman grubu, Bülent Abi.']],
      next: 'g6sohbet' },

    g6sohbet: { set: 'sokak', on: ['bulent'], lines: [
      [N, 'Bülent Abi sabahın yedisinden beri grupta. Yazım hataları her mesajda biraz daha artıyor.']],
      ipucu: 'Bir bina bir ustanın arkasında durabilir. Ama biri önce bunu istemeli.',
      oyun: { tur: 'sohbet', kim: 'bulent', soru: 'Bülent Abi apartman grubuna yazıyor.', akis: [
        ['bulent', 'günaydın. bu tweet bizim bina hakkında. herkes gördü mü'],
        ['bulent', 'yetkisiz müdahale diyorlar. o gece yetkili olan ben yetkimi kullandım. ceren ustayı ben seçtim', 'k4_ara_ceren'],
        ['bulent', 'dilekçemi yazdım zaten. bu tweet de dosyaya girer', 'bulent_dava'],
        ['bulent', 'hesabın sahibi bu binada olabilir. yönetim olarak araştıracağım'],
        { secenek: [
          { t: 'Bülent Abi, araştırmayın. Kimse kimseyi ispiyonlamasın.', y: 1, cevap: [['bulent', 'ispiyon değil, yönetim. ama peki']] },
          { t: 'Belki karşı binadır.', y: 0, cevap: [['bulent', 'karşı bina karını bile küremiyor. tweet mi atacak']] },
          { t: 'Bence Arda.', y: -1, cevap: [['bulent', 'arda mı? çellist tweet atmaz. atsa nota atar']] }] },
        ['bulent', 'ceren usta için ne yapalım. bina olarak'],
        { secenek: [
          { t: 'Bir imza listesi: “Ustamıza güveniyoruz.”', y: 1, sonuc: 'imza', cevap: [['bulent', 'yaparım. tutanak gibi. on iki daire on iki imza']] },
          { t: 'Bir şey yapmayalım. Kendi halleder.', y: -1, sonuc: 'yok', cevap: [['bulent', 'peki. ben yine de kapısına tuz dökerim']] }] }],
        sonucMetni: { imza: 'Bülent Abi bir kâğıdın fotoğrafını atıyor: “Ustamıza güveniyoruz.” Altındaki ilk imza kendisinin.', yok: 'Bülent Abi bir tuz çuvalı fotoğrafı atıyor ve başka bir şey yazmıyor.' } },
      choices: [
        { t: 'Bina Ceren’in arkasında duracak.', to: 'f1', sonuc: 'imza', set: 'g6_imza', guven: { ceren: +1 }, adim: 'k6_hesap.imza' },
        { t: 'Bina bir şey yapmayacak.', to: 'f1', sonuc: 'yok', set: 'g6_imzasiz' },
        { t: 'Bülent Abi’yle yazıştın.', to: 'f1', set: 'g6_imzasiz' }] },

    f1: { set: 'kafe', on: ['selin'], soru: 'Selin’le ne olacak?', lines: [
      [N, 'Selin köşedeki masada oturuyor. Bugün kırmızı ruj yok; telefonu masada ve ilk kez ters çevrilmiş. Önündeki iki fincandan biri senin için, soğumuş.'],
      ['selin', 'Ben attım. Saat yedide. Müdürüm sabah altıda aradı: “Bu anlaşma bugün olmazsa masanı topla” dedi.'],
      ['selin', 'Sen hayır demiştin. Ben de sana sormadım. Biliyorum.', 'k2_teklif_red'],
      ['selin', 'Bir hafta istemiştin. Bugün yedinci gündü. Bunu kendime söyleyip durdum.', 'k2_teklif_dusun'],
      ['selin', 'Yumuşak metni kabul ettiler sandım. Şifreyi ajanslarına ben verdim. Sabah yedide onların metni çıktı. Benim yazdığım değil.', 'k2_teklif_metin'],
      ['selin', 'Dün sana atmayacağım dedim. Doğruydu. Sonra sabah oldu.', 'selin_kar_ara'],
      [N, 'Selin fincanını iki eliyle tutuyor, sana bakmıyor. Kahvecinin radyosunda biri hava durumunu okuyor: kar bitiyor, ayaz geliyor.']],
      ipucu: 'Selin iki yıldır hesabın öbür yarısı. Bugün ya yarısı kalacak ya da hiç.',
      choices: [
        { t: '“Seni affediyorum Selin. Ama şifreyi şimdi birlikte değiştiriyoruz.”', to: 'f1b', set: ['k6_selin_affet', 'kaan_mesaj'], guven: { selin: +2 },
          buyuk: 'Selin’i affettin. Şifreyi birlikte değiştirdiniz.' },
        { t: '“Bir düzeltme yazacağız. Şimdi, birlikte. Kaan’ın yalanını, Ceren’in adını.”', to: 'f1b', set: ['k6_selin_duzelt', 'kaan_mesaj'], guven: { selin: +1, hesap: +1, ceren: +1 }, adim: 'k6_hesap.duzelt',
          buyuk: 'Selin’le birlikte bir düzeltme yazdınız.' },
        { t: '“Şifreyi değiştiriyorum. Bir süre konuşmayalım.”', to: 'f1b', set: 'k6_selin_kopar', guven: { selin: -2 },
          buyuk: 'Selin’le yollarını ayırdın.' }] },

    f1b: { set: 'kafe', on: ['selin'], lines: [
      [N, 'Selin başını kaldırıyor. Gözleri dolmuş ama ağlamıyor. Telefonunu çevirip sana uzatıyor; ikiniz birlikte yeni bir şifre yazıyorsunuz. “Bunu bilmeyeceğim” diyor Selin. “Söyleme bana.”', 'k6_selin_affet'],
      [N, 'Selin bir an şaşkın bakıyor, sonra laptopunu açıyor. İkiniz yarım saat boyunca tek bir paragraf yazıyorsunuz. Sonunda gönderiyorsunuz: “Bu sabahki paylaşım bize ait değil. Gaz gecesi bir yetkili servisin gevşek bıraktığı rakor yüzünden oldu. O binayı Ceren Usta kurtardı.”', 'k6_selin_duzelt'],
      [N, 'Düzeltme bir saatte yarım milyon kişiye ulaşıyor. Selin ekrana bakıp “İlk defa bir şeyi geri aldık” diyor.', 'k6_selin_duzelt'],
      [N, 'Selin başını sallıyor. Telefonunu alıp montunu giyiyor. “Haklısın” diyor kapıda. “Ama iki yılın hesabını bir sabahla kapatma.” Sonra çıkıyor; kahvecinin zili arkasından uzun uzun çalıyor.', 'k6_selin_kopar'],
      [N, 'Kalkmadan önce Selin telefonunu bir kez daha çeviriyor. Kaan Bey’in gece ikide yolladığı mesaj ekranda duruyor: “Metin ektedir. Sabah yedide yayında olsun. Minibüs fotoğrafı yeter.”', '!k6_selin_kopar'],
      [N, '“Ekran görüntüsünü al” diyor Selin. “Bir gün lazım olur.” Alıyorsun.', '!k6_selin_kopar'],
      [N, 'Telefonun titriyor. Yiğit: “Dükkâna gelebilir misiniz? Ustam burada. Bir şey oldu, kötü.”']],
      next: 'f1c' },

    f1c: { set: 'sokak', on: ['kaan'], lines: [
      [N, 'Tophane’ye kestirmeden, İstiklal’in yan sokağından iniyorsun. Köşede turuncu bir tabela var: “IsıPlus Beyoğlu Bayisi.”'],
      [N, 'Kapının önünde Kaan Bey duruyor; parlak takımının altında kar botları, elinde karton bir bardak. Seni görünce gülümsüyor, tanımadan.'],
      ['kaan', 'Günaydın. Kombi mi bakıyorsunuz? İçeri buyurun, kampanya devam ediyor.'],
      [N, 'Bayinin camında küçük bir çıkartma dikkatini çekiyor: “Misafir Wi-Fi: IsiPlus_Misafir · şifre yok.” Kapının hemen içinde iki bilgisayar, önlerinde kimse yok.'],
      [N, 'Kaan Bey bardağından bir yudum alıp telefonuna bakıyor. Ekranda bir tüketici sitesinin sayfası açık; sayfanın başlığını uzaktan okuyamıyorsun.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kombim iyi, sağ olun.', y: 0, cevap: 'Şimdilik. Kış uzun.' }, { t: '(yürü)', y: 0 }, { t: 'Gönlünüz rahat olsun.', y: -1, cevap: 'Teşekkürler, öyle.' }] }],
      next: 'f1d' },

    // Ek sahne (gizem): bayinin ekranında yarım kalmış bir şikâyet. Karşılığı f2b'de, dükkânda.
    f1d: { set: 'sokak', on: ['kaan'], soru: 'Bayinin önünde ne yapacaksın?', lines: [
      [N, 'Kaan Bey bir müşteriyle içeri dönünce camın önünde yalnız kalıyorsun. Kar suyu saçaktan ensene damlıyor. Misafir Wi-Fi çıkartması tam göz hizanda, köşesi kalkmış.'],
      [N, 'İçerideki iki bilgisayardan birinin ekranı açık kalmış, sandalyesi boş. Bir tüketici sitesinin “Şikâyet yaz” sayfası, yarısı doldurulmuş, imleç yanıp sönüyor.'],
      [N, 'Kaan Bey müşteriye broşür gösterirken arada bir camdan dışarı bakıyor; seni görüp görmediği belli değil. Gülümsemesi hiç bozulmuyor.']],
      ipucu: 'Bir ekran, bir çıkartma, bir saat. Bazı şeyleri bir kez görmek yetmez, saklamak gerekir.',
      choices: [
        { t: 'Camın, çıkartmanın ve ekranın fotoğrafını çek.', to: 'f2', set: 'g6_bayi_foto' },
        { t: 'İçeri gir, bir broşür iste. Kaan Bey’in yüzüne bak.', to: 'f2', set: 'g6_bayi_gir' },
        { t: 'Bir şey yapma. Başını eğ, yokuşa doğru yürü.', to: 'f2', set: 'g6_bayi_yuru' }] },

    f2: { set: 'sokak', on: ['ceren', 'yigit'], lines: [
      [N, 'Tophane’de bir yokuşun dibinde, bir apartmanın zemin katında dört metrekarelik bir dükkân. Kapının üstünde soluk bir tabela: “Usta Kemal Isı · 1987.” Kepenk yarıya kadar inik.'],
      [N, 'İçeride Ceren tezgâhın arkasında, önünde bir laptop. Seni görünce bir şey demiyor, sadece ekranı sana çeviriyor.', 'ceren_bilir'],
      [N, 'İçeride Ceren tezgâhın arkasında, önünde bir laptop. Seni görünce “Yiğit çağırdı herhalde” diyor, ekranı sana çeviriyor.', '!ceren_bilir'],
      [N, 'Ekranda bir tüketici şikâyet sitesi açık: Usta Kemal Isı’nın sayfası. Bir haftada otuz şikâyet gelmiş. Yirmi yılda üç şikâyet almış bir dükkâna.'],
      ['yigit', 'Bir de bu geldi. Tüketici hakem heyetinden bir yazı. Biri resmi şikâyette bulunmuş: “Gaz kaçağına sebep olan yetkisiz müdahale.” Duruşma iki hafta sonra.'],
      ['ceren', 'İmzası IsıPlus. Kaan.'],
      [N, 'Ceren bir şey daha söylemiyor. Ellerini tezgâhın kenarına dayamış, tırnaklarının ucu beyazlamış. Yiğit sana bakıyor.']],
      ipucu: 'Otuz şikâyet bir haftada. Bir bayinin camında şifresiz bir Wi-Fi çıkartması.',
      choices: [
        { t: '“Siteden şikâyetlerin IP kayıtlarını isteyelim. Resmi yazıyla. Metni ben yazarım.”', to: 'f2b', set: 'sikayet_ip', delil: 'sikayet', guven: { ceren: +1, yigit: +1 }, adim: 'k6_hesap.ip' },
        { t: '“Arda’nın avukat bir arkadaşı var. Onu arayayım.”', to: 'f2b', set: 'sikayet_arda', guven: { arda: +1, ceren: +1 } },
        { t: 'Hesaptan bir paylaşım: “Bir ustaya bir haftada otuz sahte şikâyet. Kim yapıyor?”', to: 'f2b', set: 'sikayet_tweet', guven: { hesap: +1, ceren: -1 } }] },

    f2b: { set: 'sokak', on: ['ceren', 'yigit'], lines: [
      [N, 'Metni tezgâhın üstünde yazıyorsun. Yiğit bayinin camındaki çıkartmayı anlatınca Ceren başını kaldırıyor. Akşama doğru siteden bir cevap geliyor: otuz şikâyetin hepsi aynı IP adresinden, bir misafir ağından yapılmış.', 'sikayet_ip'],
      [N, 'Arda telefonu ikinci çalışta açıyor, yarım saat sonra bir kadın avukatın numarasını yolluyor: Nur Hanım. Nur Hanım dosyayı alıyor; “Önce IP kayıtları” diyor. “Bana bir hafta verin.”', 'sikayet_arda'],
      [N, 'Paylaşımı yapıyorsun. Bir saat içinde yüz bin kişi görüyor; yorumlarda insanlar Usta Kemal Isı’yı savunuyor. Ama IsıPlus’ın avukatları da görüyor, ve hesabın ekran görüntüsü dosyaya giriyor.', 'sikayet_tweet'],
      [N, 'Telefonundaki fotoğrafı Ceren’e gösteriyorsun: çıkartma ve yarım kalmış şikâyet sayfası. Ceren fotoğrafı büyütüp uzun uzun bakıyor. “Saatini de not et” diyor. “On bir on yedi.” Yiğit saati defterin kenarına yazıyor.', 'g6_bayi_foto'],
      [N, 'Bayide aldığın broşürü tezgâha bırakıyorsun. Ceren arkasındaki küçük yazıyı yüksek sesle okuyup broşürü ikiye katlıyor. “Kaan Bey yüzüne baktığında ne yaptı?” diye soruyor. “Gülümsedi” diyorsun. “Hep gülümser” diyor Ceren.', 'g6_bayi_gir'],
      [N, 'Bayinin önünden geçip gittiğini anlatıyorsun. Yiğit “Keşke bir fotoğraf çekseydiniz” diyor, sonra utanıp cezveye dönüyor. Ceren omuz silkip “Bir dahakine” diyor. “Bir dahaki her zaman olur.”', 'g6_bayi_yuru'],
      [N, 'Yiğit tezgâhın altındaki küçük tüpü yakıp bir cezve koyuyor. Üç bardak. Dükkânın içi demir, yağ ve kahve kokuyor.']],
      next: 'g6dukkan' },

    g6dukkan: { set: 'sokak', on: ['yigit', 'ceren'], lines: [
      [N, 'Yiğit şikâyetleri tek tek, sesli okuyor. Her birinin altında bir yıldız var.'],
      ['yigit', '“Usta kaba davrandı.” Ustam kimseye kaba davranmaz. Sadece konuşmaz.'],
      ['ceren', 'Konuşmamak kabalık sayılıyormuş demek.'],
      ['yigit', '“Usta kombiye tekme attı.” Ustam kombiye tekme atmaz. Kombiye bağırır, o da arızaya bağırır.'],
      ['ceren', 'Arızaya bağırmazsın Yiğit. Arıza duyar.'],
      [N, 'Yiğit okumaya devam ediyor. Otuz şikâyetin hepsinde aynı cümle var: “Yetkisiz müdahale garantiyi bozar.” Virgülüne kadar aynı.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Arıza duyar mı?', y: 1, ifade: 'gulumse', cevap: 'Duyar. Babam öyle derdi.' }, { t: '(gülümse)', y: 0 }, { t: 'Bu kadar sakin olamam.', y: -1, cevap: 'Sakin değilim. Usta’yım.' }] }],
      next: 'f2g' },

    f2g: { set: 'sokak', on: ['ceren'], lines: [
      [N, 'Öğleden sonra kapı açılıyor. Kasketli, yaşlı bir adam elinde bir market poşetiyle içeri giriyor. Poşeti tezgâha bırakıyor.'],
      [N, '“Kızım, bunu IsıPlus söktü” diyor. “Anakart bitti dediler, kırk bin lira yeni kombi. Sen bir bak, gerçekten bitti mi?”'],
      ['ceren', 'Bakalım amca. Anakartın kalbi bitmez, sadece küser. Yiğit, test cihazını ver.'],
      [N, 'Ceren kartı test cihazına bağlıyor. Küçük bir yeşil ışık yanıyor. Kart sapasağlam. Adam kasketini çıkarıp tezgâha bırakıyor ve bir süre konuşamıyor.'],
      [N, 'Ceren alet çantasının en altından başka bir poşet çıkarıyor: Bülent Abi’nin konteynerin yanından aldığın anakartı. Onu da bağlıyor. Yeşil ışık yine yanıyor.', 'k3_anakart_al'],
      ['ceren', 'İki tane oldu. İki sağlam kart, iki “yanmış” fatura. Bunu kâğıda dökmek lazım.', 'k3_anakart_al'],
      [N, 'Adam ceketinin iç cebinden katlanmış bir fatura çıkarıp Ceren’e uzatıyor. “Al kızım” diyor. “Bende dursa ne olacak?”'],
      [N, 'Adam gidiyor, Yiğit onu yokuşun başına kadar geçirmeye çıkıyor. Dört metrekarelik dükkânda Ceren’le yalnız kalıyorsun.']],
      route: [['k3_anakart_al', 'f2gf'], ['', 'f2h']] },

    f2gf: { set: 'sokak', on: ['ceren'], delil: 'fatura', lines: [
      [N, 'Ceren Bülent Abi’nin kartını ve IsıPlus’ın Bülent Abi adına kestiği on dört bin liralık “anakart değişimi” faturasını aynı poşete koyup üstüne tarih yazıyor. “Bunu sen getirdin” diyor. “Konteynerin yanından.”']],
      next: 'f2h' },

    f2h: { set: 'sokak', on: ['ceren'], lines: [
      [N, 'Ceren test cihazının kablolarını sarıyor, sana bakmadan. Tezgâhın arkasındaki rafta Kemal Usta’nın siyah beyaz bir fotoğrafı duruyor; bıyıklı, gülmeyen bir adam.'],
      ['ceren', 'Neden geldin? Sen gelme demiştim.', 'f0_m_itiraf'],
      ['ceren', 'Neden geldin? Telefonda konuştuk ya.', 'f0_tel'],
      ['ceren', 'Siz hep geliyorsunuz. Gaz gecesi, kar günü, bugün. Neden?', '!ceren_bilir'],
      [N, 'Rafın üstündeki eski radyo kendi kendine cızırdıyor. Ceren uzanıp kapatıyor, eli bir süre düğmenin üstünde kalıyor.']],
      ipucu: 'Ceren kısa bir cevap istiyor. Kısa olduğu kadar doğru da olmalı.',
      choices: [
        { t: '“Yiğit çağırdı.”', to: 'f2i', set: 'f2_yigit_cagirdi', guven: { yigit: +1 } },
        { t: '“Ben gelmek istedim.”', to: 'f2i', set: 'f2_ben_istedim', guven: { ceren: +1 } }] },

    f2i: { set: 'sokak', on: ['ceren'], lines: [
      [N, 'Ceren başını sallıyor. “Yiğit herkesi çağırır” diyor. “Kedileri bile.” Ama sesi biraz yumuşuyor.', 'f2_yigit_cagirdi'],
      [N, 'Ceren bir süre sana bakıyor. Sonra rafın altından üçüncü bir bardak çıkarıp tezgâhın üstüne koyuyor. Bir şey demiyor, ama bardağı geri kaldırmıyor da.', 'f2_ben_istedim'],
      ['ceren', 'İki hafta sonra duruşma var. Babamın dükkânı orada kapanabilir. Ben bir defter açmaktan korkuyorum, onlar avukat tutuyor.'],
      [N, 'Yiğit nefes nefese dönüyor. “Amca anakartını unuttu” diyor ve poşeti kapıp yine koşuyor. Ceren gülüyor, kısa ve yorgun.']],
      next: 'f2c' },

    f2c: { set: 'sokak', mood: 'gece', on: ['yigit'], lines: [
      [N, 'Dükkândan çıkınca Yiğit seni yokuşun başına kadar geçiriyor. Elleri cebinde, beresi kulaklarına kadar inik.'],
      ['yigit', 'Ustamın babası beni işe aldığında on beş yaşındaydım. Okulu bırakmıştım. Bir boru anahtarı verip “Bunu tut, bırakma” dedi.'],
      ['yigit', 'Sonra öldü. Ustam bana “Gitmek istersen git” dedi. Ben kaldım. Anahtarı hâlâ tutuyorum.'],
      [N, 'Yiğit bir süre yürüyor. “Siz bize bir video yüzünden çok şey borçlusunuz” diyor. “Ama bugün buradaydınız. Bu da bir şey.”', '!k5_yigit_inkar'],
      [N, 'Yiğit bir süre yürüyor. “Bana yalan söylediniz” diyor yere bakarak. “Ama bugün buradaydınız. Bunu da unutmayacağım. İkisini birden.”', 'k5_yigit_inkar'],
      [N, 'Karaköy’e indiğinde iskelede son vapur kalkmak üzere. Hiçbir işin yok Kadıköy’de, ama biniyorsun.']],
      next: 'f2d' },

    f2d: { set: 'vapur', mood: 'gece', on: [], lines: [
      [N, 'Alt salon boş ve soğuk. Bir simitçi, camın dışında bir martı ve sen.'],
      [N, 'Hesabın mesaj kutusunda bu sabahtan beri dört yüz mesaj birikmiş. Biri yazmış: “Bir ustaya iftira attınız, sizi takipten çıkıyorum.” Bir başkası: “Bu hesap değişti.”'],
      [N, 'Taslaklara bakıyorsun. Birkaç gündür orada duran, başlığı olmayan tek cümlelik bir taslak var: “Usta Kemal Isı’nın kızından özür dilerim.” Hiç gönderilmemiş.'],
      [N, 'Vapur Haydarpaşa’nın önünden dönerken taslağı silmiyorsun. Göndermiyorsun da. Kadıköy’de inip bir sonraki vapurla geri dönüyorsun.']],
      next: 'g6ara' },

    g6ara: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Apartmanın otomatik ışığı yine bozuk. Telefonunun fenerini merdivene tutuyorsun; dün gecenin mumları hâlâ sahanlıklarda.'],
      [N, 'Ceren bu binada bir gece kaldı. Bir ustanın izi hep bir yerde kalır.']],
      ipucu: 'Ceren mumları yakarken eldivenini bir yere bırakmıştı. Mumların en çok yandığı yere.',
      oyun: { tur: 'ara', soru: 'Karanlık girişte Ceren’in izlerini bul.', gerek: 2, hak: 2, noktalar: [
        { yer: 'kalorifer', ad: 'Şömine', t: 'Şöminenin mermer kenarında bir eldiven var; avucu yağlı, parmak uçları delik. Ceren’in. Dün gece mumları şöminenin üstünde yakarken çıkarmış.' },
        { yer: 'vazo', ad: 'Aslan kabartması', t: 'Alçı aslanın dibinde boş bir conta kutusu. Üstünde kurşun kalemle: “Üçüncü kat. İki tur.”' },
        { yer: 'isik', ad: 'Duvar süslemesi', bos: true, t: 'Süslemenin altındaki ışık düğmesi bozuk. Bülent Abi bir not yapıştırmış: “Bakımda. Sabır.”' },
        { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halıda dün geceden kalma mum damlaları var. Biri kalp şeklinde akmış; tesadüf.' },
        { yer: 'pencere', ad: 'Duvar pervazı', bos: true, t: 'Pervazın üstündeki pencereden karşı çatıda eriyen kar görünüyor, başka bir şey yok.' }],
        sonucMetni: { tamam: 'Eldiven cebinde, kutu elinde. Kapına varıyorsun.', eksik: 'Fenerin titriyor. Kapına eli boş varıyorsun.' } },
      choices: [
        { t: 'Ceren’in eldivenini buldun.', to: 'f2e', sonuc: 'tamam', set: 'g6_eldiven', adim: 'k6_yan.eldiven', guven: { ceren: +1 } },
        { t: 'Karanlıkta bir şey bulamadın.', to: 'f2e', set: 'g6_eldivensiz' }] },

    f2e: { set: 'ev', mood: 'gece', on: ['nadir'], lines: [
      [N, 'Eldiveni cebine koyuyorsun. Kutunun üstündeki yazıya bir kez daha bakıyorsun: “İki tur.” Yarım değil.', 'g6_eldiven'],
      [N, 'Eve girdiğinde telefonda Nadir Bey’den bir sesli mesaj var, arkada bir televizyon açık.'],
      ['nadir', 'Evladım, dört yüz bin dediğin buymuş demek. Haberlerde gördüm, o hesabın adı geçiyor. Bizim bina, bizim kombi. Sen misin, değil misin, bilmiyorum. Ama Bülent dedi ki o kız binayı kurtarmış.', 'k2_nadir_tehdit'],
      ['nadir', 'Evladım, haberlerde bizim bina! Bir hesap ustaya iftira atmış diyorlar. Bülent dedi ki o kız binayı kurtarmış. Atalarımız ne demiş, usta iyiyse kombi kiracıya aittir. Yok, öyle değil. Neyse.', '!k2_nadir_tehdit'],
      [N, 'Mesajı kapatıyorsun. Tam o sırada kapı çalıyor.']],
      next: 'f2j' },

    f2j: { set: 'apartman', mood: 'gece', on: ['bulent'], lines: [
      [N, 'Bülent Abi kapıda, kucağında Paşa, elinde bir kâğıt. Kâğıdın üstünde on iki imza var; iki numaradaki teyze iki kez imzalamış.', 'g6_imza'],
      ['bulent', 'Yarın Ceren Usta’ya götüreceğim. Tutanak gibi. Bir de sana soracağım: o hesap, bu binadan mı?', 'g6_imza'],
      [N, 'Bülent Abi kapıda, kucağında Paşa, elinde bir tuz çuvalı. Paspasının önüne bir avuç tuz serpiyor, kar bitmiş olsa da.', 'g6_imzasiz'],
      ['bulent', 'Bir şey yapmayalım dedik ama içim rahat değil. O hesap, bu binadan mı? Sen bilirsin, sen hep evdesin.', 'g6_imzasiz'],
      [N, 'Paşa kucağından inip senin kapından içeri bakıyor, sonra kombinin olduğu banyoya doğru yürüyor. Bülent Abi gözünü senden ayırmıyor.']],
      ipucu: 'Bülent Abi her şeyin arkasında bir komplo arar. Bu sefer doğru yere bakıyor.',
      choices: [
        { t: '“Evet abi, bu binadan. Benim.”', to: 'f2k', set: 'bulent_bilir', guven: { hesap: -1, ceren: +1 } },
        { t: '“Bilmiyorum abi. Belki karşı binadır.”', to: 'f2k', set: 'bulent_bilmez' }] },

    f2k: { set: 'apartman', mood: 'gece', on: ['bulent'], lines: [
      [N, 'Bülent Abi bir süre sana bakıyor. Sonra Paşa’yı kucağına alıyor. “Ben biliyordum” diyor. “Doğalgaz şirketi değil, sen.” Gülmüyor ama kızmıyor da. “Yarın imzayı yine de götüreceğim.”', 'bulent_bilir'],
      [N, 'Bülent Abi gözlerini kısıyor. “Karşı bina karını bile küremiyor” diyor ve Paşa’yı alıp merdivenden çıkıyor.', 'bulent_bilmez'],
      [N, 'Bülent Abi’nin terlik sesleri yukarıda kayboluyor. Kapını kapatmak üzereyken merdivende, senin kapının önündeki basamakta biri oturuyor.']],
      next: 'f3' },

    f3: { set: 'apartman', mood: 'gece', on: ['arda'], sure: 10, soru: 'Arda’ya anlatacak mısın?', lines: [
      [N, 'Arda yanında bir şişe şarap, iki bardakla oturuyor. Bardaklardan birini sana uzatıyor.'],
      ['arda', 'Konser önümüzdeki cuma. Yeni tarih. Gelir misin? Yine ön sıra?'],
      [N, 'Yanına oturuyorsun. Arda şarabından bir yudum alıp sana bakıyor; gözlüklerinin ardında, merdiven ışığının yokluğunda bile bir şey görüyor.'],
      ['arda', 'Bir şey taşıyorsun. Bir haftadır yüzünden belli. Anlatmak istersen buradayım. İstemezsen de buradayım, sadece daha az konuşurum.']],
      ipucu: 'Arda kimseye bir şey söylemez. Ama bilmek ister.',
      choices: [
        { t: 'Anlat. Hesabı, videoyu, sekiz ayı, Selin’i, bu sabahı. Her şeyi.', to: 'f3b', set: 'arda_anlat', guven: { arda: +2 }, adim: 'k6_hesap.arda' },
        { t: '“Bir şey yok Arda. Yoruldum sadece.” Şarabından bir yudum al.', to: 'f3b', set: 'arda_sakla', varsayilan: true }] },

    f3b: { set: 'apartman', mood: 'gece', son: true, on: ['arda'], lines: [
      [N, 'Anlatıyorsun. Arda hiç sözünü kesmiyor. Bitince bir süre susuyor, sonra bardağını basamağa bırakıyor.', 'arda_anlat'],
      ['arda', 'Dört yüz bin kişi seni tanıyor ama kimse bilmiyor. Ben şimdi biliyorum. Bu biraz daha iyi, değil mi?', 'arda_anlat'],
      [N, 'Arda başını sallıyor, bir şey sormuyor. Ama bardağını doldururken elin titriyor ve o bunu görüyor.', 'arda_sakla'],
      [N, 'Gece yarısını geçe telefonun titriyor. Yiğit yazıyor: “Yarın saat on. Dükkân. Ustam babasının defterini açacak. Sizi de çağırdı.”', 'ceren_bilir'],
      [N, 'Gece yarısını geçe telefonun titriyor. Yiğit yazıyor: “Yarın saat on. Dükkân. Ustam babasının defterini açacak. Gelin. Ustam bilmiyor çağırdığımı.”', '!ceren_bilir'],
      [N, 'Kırk yıllık bir defter, kırmızı kalemle yazılmış sayfalar. Ceren hiç okumadığı o son sayfayı yarın açacak.']],
      gelecek: 'Kemal Usta’nın defteri açılıyor, kırmızı kalemle yazılmış yirmi üç adres çıkıyor ve doksan bir yaşında bir kadın kombisini gösteriyor.' }
  }
};
