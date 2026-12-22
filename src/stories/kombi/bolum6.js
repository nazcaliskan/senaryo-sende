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

export const cast = {};

export const bolum6 = {
  start: 'f0',
  nodes: {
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
        { t: '“Ceren. O hesap benim. Bu tweet’i ben atmadım ama hesap benim. Sekiz ay önceki video da.”', to: 'f0b', set: 'sabah_itiraf', guven: { yigit: +2, ceren: -2 } },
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
      [N, 'Bir saat sonra Beyoğlu. Selin’in her zamanki kahvecisi. Selin köşede, bir masada. Kırmızı ruj yok bugün. Telefonu masada, ters çevrilmiş. Selin telefonunu hiç ters çevirmez.']],
      next: 'f1' },

    f1: { set: 'kafe', on: ['selin'], lines: [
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
        { t: '“Bir düzeltme tweet’i yazacağız. Birlikte. Şimdi. Kaan Bey’in yalanını, Ceren’in rakorunu.”', to: 'f1b', set: 'selin_duzelt', guven: { selin: +2, hesap: +1 } }] },

    f1b: { set: 'kafe', on: ['selin'], lines: [
      [N, 'Selin şifreyi bir kâğıda yazıp uzatıyor. Sonra kâğıdı geri çekiyor, yırtıyor. “Değiştir” diyor. “Ben bilmeyeyim. Bilirsem bir gün yine yaparım.” Sana sarılıyor. Uzun. Kahvecinin garsonu başka masaya gidiyor.', 'selin_affet'],
      [N, 'Telefonunu çıkarıyorsun. Şifreyi değiştiriyorsun. Selin’in önünde. Selin izliyor. Bir şey demiyor. Sonra kalkıyor. Çantasını alıyor. Kapıda dönüp bakıyor. “İki yıl” diyor. “Ben bu hesabı büyüttüm. Sen sadece yazdın.” Gidiyor.', 'selin_kopar'],
      [N, 'Selin gözlerini siliyor. Telefonunu alıyor. Laptop açılıyor. İkiniz bir masada, bir düzeltme yazıyorsunuz. Selin’in menajer kafası, senin kalemin. “Bu sabah bu hesaptan atılan bir paylaşım, bu hesabın sahibinin onayı olmadan bir reklam anlaşmasıyla yayınlandı. Gerçek şu: o gece gaz kaçağına bir yetkili servisin montaj hatası sebep oldu. Bir bağımsız usta, Ceren Usta, binayı kurtardı.”', 'selin_duzelt'],
      [N, 'Selin “gönder” tuşunun üstünde parmağını tutuyor. “Bu anlaşmayı bozar” diyor. “IsıPlus dava açar. Müdürüm beni kovar.” Sonra basıyor. “Kovsun” diyor. “Bir kere de doğru şeyi yapayım.”', 'selin_duzelt'],
      [N, 'Düzeltme yayında. Bir saatte bir milyon. Ama bir şey daha oluyor: herkes soruyor. “Hesabın sahibi kim? Neden onaysız? Reklam ajansı mı yönetiyor?” Dört yüz bin kişi maskeye bakıyor. Maske titriyor.', 'selin_duzelt'],
      [N, 'Telefonun titriyor. Yiğit. “Abi/abla, dükkâna gelebilir misin? Ustam burada. Bir şey oldu. Kötü.”']],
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
        { t: '“Siteye yazalım. Şikâyetlerin IP kayıtlarını isteyelim. Resmi yazıyla. Ben metni yazarım.”', to: 'f2b', set: 'sikayet_ip', delil: 'sikayet', guven: { yigit: +1 } },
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
      [N, 'Yiğit bunu söylediğine kendisi de şaşırıyor. Kızarıyor. “Neyse” diyor. “Ben gideyim. Ustam tek başına kepengi indiremez. İnatçı ama kepenk ağır.” Yokuştan aşağı koşuyor. Bir kere düşüyor. Kalkıyor. Koşmaya devam ediyor.']],
      next: 'f2d' },


    f2d: { set: 'vapur', mood: 'gece', on: [], lines: [
      [N, 'Eve dönmüyorsun. Karaköy. Son vapur. Kadıköy’e. Hiçbir işin yok Kadıköy’de.'],
      [N, 'Güverte boş. Soğuk. Bir simitçi, bir martı, bir sen.'],
      [N, 'Telefonun açık. Taslaklar. Bir taslak var, sekiz aydır orada. Başlığı yok. Tek cümle: “Bir videoyu sildim ama ...”'],
      [N, 'Cümle yarım. Sekiz aydır yarım.'],
      [N, 'Bir martı simidini kapıyor. Elinden. Gidiyor. Simitçi gülüyor. “Martı da bir şey kapmak ister” diyor. “Herkes gibi.”'],
      [N, 'Kadıköy’de inmiyorsun. Aynı vapurla geri dönüyorsun. Kaptan seni görüyor. Bir şey demiyor. Bir çay getiriyor.'],
      [N, 'Taslağı silmiyorsun. Ama kaydediyorsun. Bir kelime ekleyerek: “...Ceren”.']],
      next: 'f3' },

    f3: { set: 'apartman', mood: 'gece', on: ['arda'], lines: [
      [N, 'Gece. Apartman. Merdivende Arda oturuyor, senin kapının önünde, basamakta. Bir şişe şarap, iki bardak. Çello yok. Seni bekliyor.'],
      ['arda', 'Konser önümüzdeki cuma. Yeni tarih. Gelir misin? Yine ön sıra?'],
      [N, 'Oturuyorsun. Arda şarabı dolduruyor. Bir süre konuşmuyorsunuz. Merdiven boşluğu. Mermer. Dün gece bir çello, bir sessizlik, bir alkış.'],
      ['arda', 'Bir şey taşıyorsun. Yüzünden belli. Bir haftadır. Ceren’e bakarken bir şey kayıyor yüzünden. Bir sır gibi. Ben müzisyenim. Yüzlere bakmayı bilirim. Bir nota yanlış çıkınca orkestradaki herkesin yüzü aynı şeyi yapar.', '!sabah_itiraf'],
      ['arda', 'Ceren bugün ağladı. Bülent Abi gördü, merdivende. Ceren hiç ağlamaz, dedi. Ne oldu? Sen biliyorsun. Yüzünden belli.', 'sabah_itiraf'],
      [N, 'Arda bekliyor. Şarap bardağını tutuyor, içmiyor. Bir çellist bir sırrı dinlemeye hazır.']],
      ipucu: 'Arda bir kapı açıyor. Ona söylersen bir yükü paylaşırsın. Söylemezsen o yükü tek başına taşırsın, ama Arda’yla aranda bir mesafe kalır.',
      choices: [
        { t: 'Anlat. Her şeyi. Hesabı, videoyu, sekiz ayı, Selin’i.', to: 'f3b', set: 'arda_anlat', guven: { arda: +2 } },
        { t: '“Yok bir şey Arda. Yoruldum sadece.” Şarabından bir yudum al.', to: 'f3b', set: 'arda_sakla', guven: { arda: -1 } }] },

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
