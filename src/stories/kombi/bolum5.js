import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 5: "Kar Tatili"
// Kanon: docs/KOMBI_KANON.md
// Mekânlar: ev (dairen, gece), sokak (karlı yokuş), apartman (merdiven boşluğu, mum ışığı), ev (sabah).
// KARAKTERLER: yigit, ceren, arda, selin.
// Okunan önceki bayraklar: post_at / post_isimsiz / post_yok, kaan_savun / kaan_kayit / kaan_sus2, yukari_ceren / yukari_komsu / yukari_cek,
//   konser_evet / konser_hayir / konser_ceren, gece_ceren / gece_arda / gece_dost, selin_hayir / selin_zaman / selin_metin, is_roman, dm_sil_ozur.
// Bu bölümün bayrakları:
//   yigit_itiraf / yigit_inkar / yigit_sir       Yiğit'in sorusuna
//   kar_ceren / kar_arda / kar_ucu               kar fırtınası gecesi nerede
//   defter_cesaret / defter_dost / defter_itiraf  Ceren babasının defterinden bahsedince
//   nota_sen / nota_sus / nota_ceren             merdiven boşluğunda Arda'nın yarım parçası

export const cast = {};

export const bolum5 = {
  start: 'e0',
  nodes: {
    e0: { set: 'ev', mood: 'gece', bolum: 'Bölüm 5 · Kar Tatili', on: ['yigit'], lines: [
      [N, 'Yiğit karşında. Bir boyoz poşeti, bir soru. “Sen misin?” On dokuz yaşında bir çırak, ustasının en büyük düşmanını bir boyozla bulmuş.'],
      [N, 'Yiğit’in gözleri doluyor. Kızgınlık değil. Bir şaşkınlık. Bir hayranlık ve bir kırgınlık aynı anda. İki yıldır takip ettiği hesap, ustasını üç milyon kişiye güldüren hesap, ustasının kombisini tamir ettirdiği kişi. Kahve ikram eden, fener tutan ya da tutmayan kişi.'],
      [N, 'Yiğit gece mesaj atmıştı. O hesaba. “Lütfen silin.” O hesap ya sildi ya silmedi. Ya cevap verdi ya vermedi. Şimdi Yiğit o hesabın yüzüne bakıyor.', '!dm_sil_ozur'],
      [N, 'Yiğit gece mesaj atmıştı. O hesaba. O hesap sildi, cevap yazdı: “Ustana özür dile, ya da dileme, ben bir gün dilerim.” Şimdi Yiğit o hesabın yüzüne bakıyor. O “bir gün” bugün mü?', 'dm_sil_ozur'],
      [N, 'Bir cevap. Evet ya da hayır. Ya da bir üçüncü şey.']],
      ipucu: 'Yiğit bir soru sordu. Cevabın, gerçeğin Ceren’e kimin ağzından ve ne zaman ulaşacağını belirler.',
      choices: [
        { t: '“Evet. Benim. Ustana kendim söyleyeceğim. Ama önce sana söylemem lazımdı.”', to: 'e0b', set: 'yigit_itiraf', guven: { yigit: +2 } },
        { t: '“Hayır. Ben de takip ediyorum, o kadar. Cümleyi Ceren’den duyup kendi tweet’ime koymuş olabilirim...”', to: 'e0b', set: 'yigit_inkar', guven: { yigit: -2 } },
        { t: '“Evet. Ama Ceren’e söyleme. Bana bir hafta ver. Kendim söyleyeceğim. Söz.”', to: 'e0b', set: 'yigit_sir', guven: { yigit: +1 } }] },

    e0b: { set: 'ev', mood: 'gece', on: ['yigit'], lines: [
      [N, 'Yiğit oturuyor. Kanepenin kenarına. Boyoz poşeti dizinde. Bir süre bir şey söylemiyor. Sonra boyozun birini çıkarıp ısırıyor. Çiğniyor. Uzun uzun.', 'yigit_itiraf'],
      ['yigit', 'Ben seni severim. Hesabını da severdim. İkisi aynı kişiymiş. Ustamı da severim. Şimdi kimi seveceğim bilmiyorum. Hepsini mi? Olur mu?', 'yigit_itiraf'],
      ['yigit', 'Ustama sen söyle. Ben söylemem. Ama çabuk söyle. Ustam yalandan kombi gazından daha çok nefret eder. Babası da öyleymiş.', 'yigit_itiraf'],
      [N, 'Yiğit sana bakıyor. Uzun uzun. Sonra laptopa. Sonra telefonuna. Bir şey diyecek, demiyor. Boyoz poşetini masaya bırakıyor.', 'yigit_inkar'],
      ['yigit', 'Tamam. Sen bilirsin. Ben bir çırağım, ne anlarım. Ama ustam derdi ki “kombi yalan söylemez, sadece arıza verir.” İnsanlar yalan söyler. Arıza vermez. Sonra birden patlar.', 'yigit_inkar'],
      [N, 'Yiğit kapıdan çıkıyor. Merdivende bir an duruyor. Dönmüyor. İniyor. Ayak sesleri. Sonra bir kapı. Gitti. Bir şey biliyor ve bir şey sakladı. Ama ne kadar dayanır, bilmiyorsun.', 'yigit_inkar'],
      [N, 'Yiğit bir an düşünüyor. Sonra başını sallıyor. Elini uzatıyor. Serçe parmağını kaldırıyor. Çocuk gibi. Serçe parmak sözü. Tutuyorsun.', 'yigit_sir'],
      ['yigit', 'Bir hafta. Bir gün fazla değil. Ustam benim ustam. Ona yalan söylersem kendime söylerim. Bir hafta sonra sen söylemezsen ben söylerim.', 'yigit_sir'],
      [N, 'Sabah. Pencereden bakıyorsun. İstanbul bembeyaz. Bir metre kar. Yokuşta arabalar gömülmüş. Belediye uyarı yayınlamış: “Zorunlu olmadıkça dışarı çıkmayın.” Okullar tatil. Köprüler kapalı. Süreyya Operası’nın sitesinde bir duyuru: “Bu akşamki oda müziği konseri ertelenmiştir.”'],
      [N, 'Arda’nın konseri. İlk solosu. Ertelendi. Tavandan çello sesi gelmiyor bu sabah.'],
      [N, 'Ve yokuşun aşağısında, karın içinde, yarısı gömülmüş eski, beyaz bir minibüs. Kapısında kırmızı harfler. Kapısı açık. Biri içinde, motoru çalıştırmaya çalışıyor. Motor öksürüyor, ölüyor.']],
      next: 'e1' },

    e1: { set: 'sokak', mood: 'gece', on: ['ceren', 'arda'], lines: [
      [N, 'Montunu, bereni giyip yokuşu iniyorsun. Diz boyu kar. Her adımda bir kere düşüyorsun. Minibüse vardığında Ceren direksiyona alnını dayamış. Seni görünce doğruluyor.'],
      ['ceren', 'Sabah altıda çıktım. Bir müşteri aradı, Tophane’de, yaşlı bir teyze, kombisi durmuş, ısıtıcısı yok. Yarı yolda motor öldü. Telefonum bitti. Şarj aleti dükkânda. Bir saattir burada oturuyorum.'],
      [N, 'Ceren’in dudakları morarmış. Elleri titriyor. Minibüsün içi dışarısı kadar soğuk. Bir saattir. Eksi beş derece.'],
      [N, 'Tophane’deki teyze. Ceren’in telefonundan arıyorsun. Teyzenin oğlu açıyor. Annesini kendi evine almış, sabah. Kombiyi kar kalkınca bakarız. Ceren telefonu kapatırken gözlerini kapatıyor. Rahatlıyor.'],
      [N, 'Yokuşun yukarısından Arda geliyor. Bir küreği var, nereden bulduysa. Kar küreyerek iniyor. Bir çellist bir kürekle. Minibüsün yanına geliyor, nefes nefese.'],
      ['arda', 'Konser ertelendi. Ben de bütün sabah oturup kar seyrettim. Sonra pencereden sizi gördüm. Ceren, minibüs bu karda kalkmaz. Akşama kadar yollar kapalı. Bende yer var. Piyanonun yanında bir kanepe. Ya da...'],
      [N, 'Arda sana bakıyor. Ceren de sana bakıyor. Bir kar fırtınası, bir gece, iki daire.']],
      ipucu: 'Bir kar gecesi. Ceren’in nerede kalacağı, bu gecenin kimin gecesi olacağını belirler.',
      choices: [
        { t: '“Ceren bende kalsın. Kombim onun eseri, bari ısınsın.”', to: 'e1b', set: 'kar_ceren', guven: { ceren: +1 } },
        { t: '“Arda’nın piyanosunun yanı daha rahat. Ben de gelirim çorbaya.”', to: 'e1b', set: 'kar_arda', guven: { arda: +1 } },
        { t: '“Üçümüz Arda’da. Piyano, çello, bir usta. Kar tatili.”', to: 'e1b', set: 'kar_ucu', guven: { ceren: +1, arda: +1 } }] },

    e1b: { set: 'ev', mood: 'gece', on: ['ceren', 'arda'], lines: [
      [N, 'Ceren sana bakıyor. Bir an. Sonra alet çantasını alıyor. “Kombine bakarım bu arada” diyor. “Boşuna kalmayayım.” Arda bir an duraksıyor. Sonra küreğini omzuna alıyor. “Çorba yaparım” diyor. “Akşam getiririm. İkinize.”', 'kar_ceren'],
      [N, 'Ceren Arda’nın dairesine çıkıyor. Sen de. Arda’nın salonu notalarla, kitaplarla, bir piyanoyla dolu. Ceren piyanonun yanındaki kanepeye çöküyor. Battaniyeye sarılıyor. Arda çorba ısıtıyor. Sen pencerede, karı izliyorsun.', 'kar_arda'],
      [N, 'Üçünüz Arda’nın dairesine çıkıyorsunuz. Arda çorbayı ısıtıyor. Ceren piyanonun yanındaki kanepeye, sen yere, Arda piyanonun taburesine. Kar pencereye vuruyor. Arda bir şey çalıyor, yavaş. Ceren gözlerini kapatıyor.', 'kar_ucu'],
      [N, 'Akşam. Kar devam ediyor. İstanbul’da elektrikler gidip geliyor. Ceren tulumunu çıkarmış. Altında eski bir kazak, babasının, belli, kolları uzun. Ellerini kollarının içine çekmiş.'],
      [N, 'Ceren bir şeyden bahsediyor. Kimseye değil, kara. Babasından.'],
      ['ceren', 'Babamın bir defteri var. Kırk yıl tuttu. Her kombiyi yazdı. Adres, marka, arıza, ne yaptığı. Bir de bazı sayfalarda kırmızı kalemle notlar. Okumadım hiç. Öldükten sonra açamadım. Dükkânda, çekmecede.'],
      ['ceren', 'Bir kere açtım, ilk sayfayı. Bir not vardı, kırmızı. “IsıPlus. Kaan. Sağlam kombi. ‘Bitti’ dediler. Sattılar.” Kapattım. Bir daha açmadım. Babam bunu neden yazdı? Ne yapacaktı?'],
      [N, 'Ceren ellerini kazağın kollarından çıkarıyor. Bakıyor. Nasırlar. Yağ izleri. Babasının elleri gibi.'],
      ['ceren', 'Bazen düşünüyorum, defteri okursam bir şey yapmak zorunda kalacağım. Babamın yarım bıraktığı bir şey. Ben de bir dükkân batırmışken.']],
      ipucu: 'Ceren bir defterden bahsetti. Ona nasıl bir şey söylediğin, defterin açılıp açılmayacağını ve gecenin nasıl biteceğini belirler.',
      choices: [
        { t: '“Defteri birlikte okuyalım. Yarın, kar kalkınca. Ben yanında olurum.”', to: 'e1c', set: 'defter_cesaret', guven: { ceren: +2 } },
        { t: '“Dükkânı batırmadın. Babanın dükkânı hâlâ açık. Sen açık tutuyorsun.”', to: 'e1c', set: 'defter_dost', guven: { ceren: +1 } },
        { t: '“Ceren, ben de sana bir şey söylemeliyim. Sekiz ay önce...”', to: 'e1c', set: 'defter_itiraf' }] },

    e1c: { set: 'ev', mood: 'gece', on: ['ceren', 'arda'], lines: [
      [N, 'Ceren sana bakıyor. Uzun uzun. Sonra başını sallıyor, yavaşça. “Birlikte” diyor. “Tamam. Birlikte.” Elini uzatıyor, sen tutuyorsun. Eli sıcak artık. Kombin ya da çorba ya da başka bir şey.', 'defter_cesaret'],
      [N, 'Ceren bir an bir şey söylemiyor. Sonra gülüyor, gözleri ıslak. “Açık tutuyorum” diye tekrarlıyor. “Dört metrekarelik bir dükkân. Bir minibüs. Bir çırak. Açık tutuyorum.” Başını omzuna koyuyor. Bir an. Sonra kaldırıyor, utanarak.', 'defter_dost'],
      [N, '“Sekiz ay önce” diyorsun. Ceren başını kaldırıyor. Bekliyor. Ve tam o anda bütün ışıklar sönüyor. Elektrik kesildi. Bütün Cihangir. Zifiri karanlık.', 'defter_itiraf'],
      [N, 'Ceren’in sesi karanlıkta: “Sekiz ay önce ne?” Ama Arda mutfaktan bağırıyor, bir şey düşürmüş, çorba tenceresi. Bir gürültü. Bir küfür. Bir kahkaha. Ceren gülmeye başlıyor. Cümlen karanlıkta kalıyor.', 'defter_itiraf'],
      [N, 'Elektrik kesildi. Bütün Cihangir karanlık. Kar ışığı pencerelerden, mavi, soluk. Kombiler durdu. Elektrikle çalışıyorlar, gaz olsa da. Ev yavaş yavaş soğuyacak.', '!defter_itiraf'],
      [N, 'Merdiven boşluğundan sesler. Kapılar açılıyor. Komşular, fenerler. Bülent Abi’nin sesi: “Elektrik şirketi! Doğalgaz şirketiyle işbirliği yaptılar!” Biri gülüyor. Birileri merdivene çıkmış, karanlıkta, birbirini arıyor.'],
      [N, 'Arda mumlarla geliyor. Bir kutu mum, nereden bulduysa. Bir de çello. “Merdiven boşluğunda çalayım mı?” diyor. “Konser iptal oldu ya. Bütün apartman dinlesin. Akustik iyi. Mermer.”']],
      next: 'e2' },

    e2: { set: 'apartman', mood: 'gece', on: ['arda', 'ceren', 'bulent'], lines: [
      [N, 'Merdiven boşluğu. Her sahanlıkta bir mum. On iki daire, kapılar açık, komşular basamaklarda, battaniyelere sarılmış. İki numaradaki teyze, dişleri yerinde. Bülent Abi kedisiyle. Çocuklar. Kar ışığı pencerelerden.'],
      [N, 'Arda üçüncü katın sahanlığında, senin kapının önünde, bir sandalyede. Çello dizlerinin arasında. Mumun ışığı yüzünde. Bir an gözlerini kapatıyor. Sonra yayı tellere koyuyor.'],
      [N, 'Aynı parça. Altı aydır her gece duyduğun parça. Ama merdiven boşluğunda, mermerde, beş kat yankılanınca başka. Daha büyük. Daha yalnız. Komşular susuyor. Bülent Abi’nin kedisi bile.'],
      [N, 'Parça ilerliyor. O notaya yaklaşıyor. Biliyorsun. Altı aydır o notada duruyor. Arda’nın yüzü geriliyor. Yay yavaşlıyor. O nota. Ve duruyor.'],
      [N, 'Sessizlik. Beş kat. Bir mum titriyor. Arda gözlerini açmıyor. Yayı tellerin üstünde, havada. Sonrasını bilmiyor. Bestecisi yazmamış ya da kaybolmuş.'],
      [N, 'Kimse bir şey söylemiyor. Ceren yanında, basamakta. Sana bakıyor. Arda’ya bakıyor. Sonra elindeki anahtara, cebinden çıkarmış, nedense.']],
      ipucu: 'Bir parça yarıda kaldı ve bütün apartman bekliyor. Sessizliği doldurmak bir cesaret, beklemek bir saygı.',
      choices: [
        { t: 'Bir nota mırıldan. Hiç bilmediğin, uydurduğun bir nota. Sonrası gibi.', to: 'e2b', set: 'nota_sen', guven: { arda: +2 } },
        { t: 'Sus. Bekle. Sessizlik de bir son olabilir.', to: 'e2b', set: 'nota_sus', guven: { arda: +1 } },
        { t: 'Ceren’in elindeki anahtara bak. “Bir ritim?” diye fısılda.', to: 'e2b', set: 'nota_ceren', guven: { ceren: +1, arda: +1 } }] },

    e2b: { set: 'apartman', mood: 'gece', on: ['arda', 'ceren'], lines: [
      [N, 'Mırıldanıyorsun. Bir nota. Sonra bir tane daha. Hiç bilmiyorsun. Uyduruyorsun. Sesin titrek, mermer onu büyütüyor. Arda gözlerini açıyor. Sana bakıyor. Yay hareket ediyor. Senin notanı çalıyor. Sonra bir sonrakini, kendisi. Parça devam ediyor.', 'nota_sen'],
      [N, 'Arda bir dakika daha çalıyor. Bilinmeyen bir sonla. Bitiriyor. Merdiven boşluğu alkışla yıkılıyor. Bülent Abi “bravo” diye bağırıyor. Arda sana bakıyor. Gözleri ıslak. “Sonrasını sen yazdın” diyor. “Altı aydır bekliyordum. Meğer sen yazacakmışsın.”', 'nota_sen'],
      [N, 'Susuyorsun. Herkes susuyor. Bir dakika. İki. Arda yayı indiriyor. Gözlerini açıyor. Sessizliğe bakıyor. Sonra gülümsüyor. “Belki sonu bu” diyor. “Sessizlik.” Merdiven boşluğu bir an daha sessiz kalıyor. Sonra alkış. Yavaş, sonra hızlı.', 'nota_sus'],
      [N, 'Fısıldıyorsun. Ceren bir an anlamıyor. Sonra anlıyor. Anahtarı merdivenin demir korkuluğuna vuruyor. Tın. Bir kere. İki kere. Bir ritim. Arda gözlerini açıyor. Yay hareket ediyor. Bir anahtarın ritmine bir çello. Parça başka bir yere gidiyor. Bir usta ve bir çellist.', 'nota_ceren'],
      [N, 'Bitiyor. Alkış. Ceren kızarıyor, anahtarı cebine sokuyor. Arda kahkahayı basıyor. “Bir kombi anahtarı!” diyor. “Bunu bir besteye koyacağım. ‘Ustaya Süit.’” Ceren gülüyor. Sen gülüyorsun.', 'nota_ceren'],
      [N, 'Gece. Elektrik gelmiyor. Komşular dairelerine dönüyor, mumlarla. Ceren senin dairende ya da Arda’nın. Kanepede, battaniyeyle, babasının kazağıyla. Uyuyor.'],
      [N, 'Sabah. Elektrik gelmiş. Kombi çalışıyor. Kar durmuş. Güneş. Ceren mutfakta, senin mutfağında ya da Arda’nın, ama sonra seninkine inmiş. Çay demliyor. Telefonu şarjda, senin şarj aletinde. Telefon açılıyor, bir sürü bildirim düşüyor.']],
      next: 'e2c' },

    e2c: { set: 'ev', mood: 'safak', on: ['ceren'], lines: [
      [N, 'Sabah yedi. Elektrik gelmiş. Kombi çalışıyor. Mutfakta Ceren, senin mutfağında. Babasının kazağıyla, kolları uzun. Tavada yumurta. Senin buzdolabında ne bulduysa: iki yumurta, bir domates, yarım bir peynir, bir de bir kavanoz bal, annenin İzmir’den gönderdiği.'],
      ['ceren', 'Buzdolabın bir kiracı buzdolabı. Üç şey var ve biri annenden. Sen ne yiyorsun bu evde?'],
      [N, 'Ceren menemen yapıyor, domatesle, peynirle. Babasının tarifi. “Babam soğansız yapardı” diyor. “Annem kızardı. Ben ikisinin ortasını yaparım. Yarım soğan.” Yarım soğan yok. Ceren omuz silkiyor. “O zaman babamın tarifi.”'],
      [N, 'Masada oturuyorsunuz. Menemen, ekmek, çay. Ceren ekmeği tavaya batırıyor, iştahla. Bir kış sabahı. Bir mutfak. Bir usta, yağ izi kalmamış ellerle. Ceren bir an duruyor, pencereye bakıyor.'],
      ['ceren', 'Biliyor musun, babam öldüğünden beri ilk defa birinin mutfağında kahvaltı ediyorum. Hep dükkânda, ayakta, bir simit. Bu güzel. Bunu söylediğimi unut.'],
      [N, 'Telefonu çalıyor. Yiğit. Ceren hoparlöre alıyor. Yiğit’in sesi uykulu, heyecanlı: “Ustam, minibüsü kardan çıkardık! Bülent Abi ile Arda abi kürekle! Bülent Abi doğalgaz şirketinin karı buraya yığdığını söylüyor!” Ceren gülmekten çay bardağını deviriyor.'],
      [N, 'Masada çay akıyor. Ceren bir peçeteyle siliyor, gülmeye devam ederek. Telefonunu şarjdan çekiyor. Ekran açılıyor. Bir sürü bildirim. Ceren bakmıyor henüz. Menemenin son lokmasını sana uzatıyor. “Ye” diyor. “Bu kış sana iyi bakmadılar. Kombi bile.”']],
      next: 'e3' },


    e3: { set: 'ev', mood: 'safak', on: ['ceren'], son: true, lines: [
      [N, 'Sabah sekiz. Mutfak. Ceren çayı demliyor. Telefonu tezgâhta, ekranı yukarı. Bildirimler birer birer düşüyor. Bir mesaj. Bir arama. Bir bildirim daha. Ceren bakmıyor. Çay.'],
      [N, 'Senin telefonun da titriyor. Bir kere. Beş kere. Yirmi kere. @KiraciGunlugu. Bildirimler. Etiketlenmeler. Yanıtlar. Bir şey oldu.'],
      [N, 'Açıyorsun. Hesabın. En üstte, bir saat önce atılmış bir tweet. Senin atmadığın bir tweet. Senin tarzında, senin hesabından.'],
      [N, '“Merdiven altı ustaya kombini emanet edersen, kombin de seni emanet eder. 🔥 Geçen hafta bir binada gaz kaçtı, sebep yetkisiz müdahale. Yetkili servis, gönül rahatlığı. #IsıPlus #reklam”'],
      [N, 'Selin. Şifre onda. İki yıldır. Selin attı. Ya anlaşmayı kurtarmak için. Ya sana kızgınlıkla. Ya da sen “bir hafta” dediğin için ve hafta dolmadan.', 'selin_zaman'],
      [N, 'Selin. Şifre onda. İki yıldır. Selin attı. Metni değiştirmeyi istemiştin. Selin değiştirmemiş. Belki marka ısrar etti. Belki Selin bir karar verdi.', 'selin_metin'],
      [N, 'Selin. Şifre onda. İki yıldır. Selin attı. Sen “hayır” demiştin. Selin yine de attı. Ya da IsıPlus’tan biri Selin’in bilgisayarından. Bilmiyorsun.', 'selin_hayir'],
      [N, '“Geçen hafta bir binada gaz kaçtı, sebep yetkisiz müdahale.” Bu bina. Bu gece. Bu usta. Kaan Bey’in karda kurduğu yalan, senin hesabından, dört yüz bin kişiye.'],
      [N, 'Tweet bir saatte iki yüz bin görüntülenmiş. Yorumlar: “Merdiven altı ustalar tehlikeli, haklı.” “Hangi bina?” “Cihangir’deki bina, Usta Kemal Isı’nın minibüsü vardı orada, gördüm.”'],
      [N, 'Ceren çayı iki bardağa dolduruyor. Birini sana uzatıyor. Sonra kendi telefonunu alıyor. Ekran açık. Yiğit’ten bir mesaj, en üstte: “Ustam bak. O hesap. Bu sabah. Bizi yazmışlar.”'],
      [N, 'Ceren tweet’i açıyor. Okuyor. Yüzü değişmiyor ilk anda. Sonra değişiyor. Çay bardağı elinde, havada.'],
      [N, 'Mutfağında, senin evinde, senin kombinin yanında, senin hesabının tweet’ini okuyor.']],
      gelecek: 'Ceren hesabın yeni tweet’ini mutfağında okuyor; Selin’in telefonu kapalı, Yiğit’in serçe parmak sözü titriyor ve dört yüz bin kişi bir ustanın adını konuşmaya başlıyor.' }
  }
};
