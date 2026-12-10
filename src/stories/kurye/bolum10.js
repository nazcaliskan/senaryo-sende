import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Dört Dakikada Kapındayım · Bölüm 10 (sezon finali): "Son Teslimat"
// Mekânlar: ev, ofis (Kapıda plazası), kafe (Lezzet Durağı), sokak. Sonlar sonlar.js'te (bu dosya nodes'a yayar).
// Kanon: docs/KURYE_KANON.md
// Bu bölümün bayrakları:
//   saat_bes_evet / saat_bes_bilmem / saat_bes_hayir   annenin sorusu: saat beşte okulda mısın?
//   fistik_kerem / fistik_cemo / fistik_bekle           tamirden dönen Fıstık
//   reklam_evet / burak_evet / ikisi_ret                Kapıda'nın öğlen teklifleri (sonları açar)
//   koop_imza / koop_tanik / koop_yok                   kooperatif imzası
//   rom_mert / rom_selin / rom_yok                      akşamüstü
//   mert_cati_son / mert_limon_son (rom_mert), selin_kahve_son / selin_kedi_son (rom_selin)
//   sandik_emin / sandik_cemo / sandik_paris            Saadet Hanım'ın açıklaması
//   son_yol: son_yagmur / son_mert / son_selin / son_koop / son_reklam / son_burak / son_okul

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'ev', bolum: 'Bölüm 10 · Son Teslimat', on: ['anne'], lines: [
      [N, 'Cuma, sabah sekiz. Kapının önünde bir motor sesi. Tanıdık. Biraz astımlı. Mert’in deyişiyle mükemmel. Pencereye koşuyorsun.'],
      [N, 'Aşağıda Fıstık. Kırmızı. Yeni ayna, yeni far, düzeltilmiş ön çatal. Çamurluğunda Tuba’nın yapıştırdığı kanatlı bir kristal küre. Fıstık’ın üstünde Cemo, el sallıyor.'],
      [N, 'Kumbara dolmuş. Lezzet Durağı’nın kasasının yanındaki kumbara. Hamza’nın yirmi lirası, Rahim’in elli lirası, Kapıcık kostümündeki çocuğun elli lirası, mahallenin teyzelerinin bozuklukları. Altı bin lira. Sanayideki usta iki yüz lira da indirim yapmış. “Kurye motoruna” demiş.'],
      [N, 'Annen arkanda, mutfak kapısında. Elinde bir tabak, tabakta sıcak bir simit. Fırıncı Rıza sabah getirmiş. Babanın fırınından değil ama babanın saatinde.'],
      [N, 'Annen gece nöbetine gitmemişti. İzin almıştı. Dün de, bugün de uyumuş. Yirmi yılın en uzun uykusu. Yüzü başka biri gibi.', 'anneye_izin'],
      [N, 'Annen gece nöbetten döndü. Koridorun ucundaki sivil polis sabaha kadar kalmış. Annen ona üç çay götürmüş. Polisin adını öğrenmiş: Serkan. Annesi de hasta bakıcıymış.', '!anneye_izin'],
      ['anne', 'Bugün cuma. Saat beşte kayıt kapanıyormuş. E-postayı gördüm. Ben açmadım, ekranda kaldı, gördüm.'],
      [N, 'Baharda okula döneceğine söz vermiştin. Annen bunu hatırlatmıyor. Sadece simidi önüne koyuyor.', 'okul_don'],
      [N, 'Başka türlü çalışmak istediğini söylemiştin. Annen bunu unutmadı. Simidi önüne koyarken Cemo’ya bakıyor pencereden.', 'okul_calis'],
      [N, 'Bilmiyorum demiştin. Annen “bilmemek iyi bir başlangıç” demişti. Bugün başlangıcın son günü.', 'okul_bilmiyorum'],
      ['anne', 'Bugün çok şey var. Öğlen plaza. Öğleden sonra imza. Akşam Saadet Hanım. Saat beşte okul. Ben bir şey demiyorum. Sadece soruyorum. Saat beşte okulda mısın?']],
      ipucu: 'Annen bir saati sordu. Cevabın bugün bir yer, bu akşam bir masa, sezonun sonunda bir yol olacak; ama son kapıyı bu sabah kapatmıyor.',
      choices: [
        { t: '“Evet anne. Saat beşte okuldayım.”', to: 'j0b', set: 'saat_bes_evet', guven: { anne: +1 } },
        { t: '“Bilmiyorum anne. Akşama kadar bilirim.”', to: 'j0b', set: 'saat_bes_bilmem' },
        { t: '“Hayır anne. Ben başka bir yoldayım. Ama kapı kapanmıyor, söz.”', to: 'j0b', set: 'saat_bes_hayir', guven: { cemo: +1 } }] },

    j0b: { set: 'ev', on: ['anne', 'cemo'], lines: [
      [N, 'Annen başını sallıyor. “Kimliğini al” diyor. “Fotoğraf da lazım olur. Vesikalık. Çantanın ön gözünde dört tane var. Ben koydum. Dört ay önce.” Dört ay önce. Kayıt dondurmayı öğrenmeden önce mi? Annen gülümsüyor. Cevap vermiyor.', 'saat_bes_evet'],
      [N, 'Annen bir şey demiyor. Simidin yarısını koparıp yiyor. “Akşama kadar” diyor. “Akşam bir annenin en uzun zamanıdır.”', 'saat_bes_bilmem'],
      [N, 'Annen uzun süre bakıyor. Sonra mutfağa dönüyor. Bir şey alıp geliyor. Babanın lacivert cuma gömleğinden dikilmiş askı. Kolunun askısını değiştiriyor. “Başka yol” diyor. “Baban da başka yoldaydı. Fırıncı oldu, mühendis olacaktı. Pişman değildi. Bir tek ekmeği yaktığı günler pişmandı.”', 'saat_bes_hayir'],
      [N, 'Aşağı iniyorsun. Cemo Fıstık’ın anahtarını uzatıyor. Sonra geri çekiyor. Alçına bakıyor. “Altı hafta motor yok, doktor dedi” diyor. “Annen de dedi. Ben de diyorum. Üç kişi dedi, olmaz.”'],
      ['cemo', 'Ama Fıstık boş durmaz. Motor durursa paslanır. Kurye durursa da. Birisi binsin. Sen kime istersen.'],
      [N, 'Fıstık’ın kaskının arkasında “Yavaş, Fıstık.” Cemo’nun ilk haftanda yapıştırdığı etiket. Kaskı alıyorsun. Etiketin kenarları kalkmış. Bir yağmur daha görse düşecek.'],
      [N, 'Kerem’i karakolun koridorunda görmüştün. Lezzet Durağı’na gelmesini söylemiştin. Gelmiş. Dün santralde bütün gün telefonu açmış. Yürüyerek dağıtım yapmış. Motoru yok. Hesabı yok.', 'kerem_davet'],
      [N, 'Kerem’in hesabı kapalı, kendisi hâlâ bir dosyada. Ama Cemo onu dün Lezzet Durağı’nın önünde görmüş. Tabureye oturmuş, kurye çorbası içiyormuş. Kimse çağırmadan.', '!kerem_davet'],
      [N, 'Volkan’ın motoru biberonlu. Ama Volkan bu ay babalık izninde, Mahalle Kuryesi’nde değil. Cemo’nun lokanta motoru eski, her gün bir yeri dökülüyor.'],
      [N, 'Fıstık’ın anahtarı Cemo’nun avucunda. Avucunu sana doğru açık tutuyor. Karar senin.']],
      ipucu: 'Bir motorun anahtarı bir söz gibi. Kime verirsen o sözü o taşır; kendinde tutarsan söz bekler.',
      choices: [
        { t: '“Kerem’e ver. Bir naneli şekerin borcu var bende.”', to: 'j1', set: 'fistik_kerem', guven: { cemo: +1 } },
        { t: '“Sen bin abi. Hesabın yok ama mahallenin hesabı var.”', to: 'j1', set: 'fistik_cemo', guven: { cemo: +2 } },
        { t: '“Bende kalsın. Altı hafta bekler. Ben de beklerim.”', to: 'j1', set: 'fistik_bekle', guven: { anne: +1 } }] },

    j1: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Cemo anahtarı cebine koyuyor. “Tamam” diyor. Sonra Fıstık’ın selesine bir kere vuruyor, bir atın boynuna vurur gibi. “Yavaş” diyor ona. Fıstık’a. Motorlar da duyar.'],
      [N, 'Öğlen on iki. Maslak. Yirmi ikinci kat. Bu sefer turnikede kimse seni durdurmuyor. Güvenlik görevlisi seni tanıyor. Televizyondan. “Hoş geldin” diyor, Kapıcık gibi değil, insan gibi.'],
      [N, 'Toplantı odası farklı. Duvarda Kapıcık’ın dev bir fotoğrafı ve yanında senin. Mecidiyeköy’de. Ya alçılı kolun ya da Kapıcık’la dansın. Fotoğrafın altında bir yazı: “Taslak.”'],
      [N, 'Masada pazarlama müdürü, kırklarında bir kadın, kırmızı gözlüklü. Yanında Burak. Burak bugün yine tişört giymiş. “Hustle” değil. Düz beyaz. Yorgun görünüyor.'],
      [N, 'Pazarlama müdürü anlatıyor. Hızlı, slaytlarla. Kapıda’nın imajı zarar görmüş. Bandajlı Kapıcık, eylem, milletvekili soru önergesi. Şimdi yeni bir kampanya. Yüzü sen olacaksın. “Gerçek kurye, gerçek hikâye.” Bir rakam söylüyor. Fıstık’ın bütün kredisinin beş katı.'],
      ['burak', 'Bir de benim teklifim hâlâ geçerli. Saha Deneyimi Analisti. Masa, sigorta, maaş. Kamera değil, ekran. Ama içeride. Algoritmanın içinde.'],
      [N, 'Burak’ın sözleşmesini imzalamıştın. Kameraya “askıya alıyoruz” demiştin. Bu sözleşme hâlâ geçerli. Burak bugün imzayı hatırlatmıyor bile. Sadece bir masayı gösteriyor, yirmi ikinci katın köşesinde.', 'kamera_askiya'],
      [N, 'Burak’la sözleşme imzalayıp kamerada sözünü bozmuştun. Burak bunu biliyor. Yine de teklif ediyor. “Ben de senin yaşında böyle yapardım” demişti. Belki kendi yaşına bir teklif ediyor.', 'burak_bozuldu'],
      [N, 'Burak sana pilot sigortayı imzalatmıştı, üç ay. Bugün yanında bir kâğıt daha var. “Pilot program uzatıldı. Altı ay. Bütün Türkiye.” Burak kâğıdı sana doğru itiyor. “Bunun yarısı senin” diyor. “Yarısı benim. Bilmiyorum hangi yarısı.”', 'burak_pazarlik'],
      ['burak', 'Bak. Sana bir şey söyleyeceğim, kayıt dışı. Pilot sigortayı yönetim aslında eylemden önce de düşünüyordu. Ama eylem olmasaydı bir yıl daha düşünürlerdi. Bunu bil.'],
      [N, 'Pazarlama müdürü saatine bakıyor. “Bugün cevap lazım” diyor. “Pazartesi çekim.” Burak sana bakmıyor. Pencereye bakıyor. Aşağıda Maslak’ta küçük motorlar.']],
      ipucu: 'Bir reklam, bir masa ve bir kapı. İkisini de reddetmek bir şey, birini almak başka bir şey; ama hangisini alırsan sezonun sonu oraya açılır.',
      choices: [
        { t: '“Reklamı yaparım. Bir şartla: Kapıcık kostümündeki çocuk sigortalı olacak. Slogan da sigorta.”', to: 'j1b', set: 'reklam_evet', guven: { puan: +2 } },
        { t: 'Burak’ın masasına bak. “Analist olurum. İçeriden değiştiririm.”', to: 'j1b', set: 'burak_evet', guven: { puan: +3, cemo: -2 } },
        { t: '“İkisine de hayır. Ama pilot sigorta için teşekkürler Burak Bey.”', to: 'j1b', set: 'ikisi_ret', guven: { cemo: +1 } }] },

    j1b: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Pazarlama müdürü gözlüğünü çıkarıyor. “Kostüm mü?” diyor. Anlatıyorsun. On dokuz yaşında bir çocuk, günlük üç yüz lira, sigortasız. Pazarlama müdürü bir not alıyor. “Kabul” diyor. “Slogan da tartışılır.” Burak bir an gülümsüyor. Gerçekten.', 'reklam_evet'],
      [N, 'Burak sana dönüyor. Bir saniye. Yüzünde ne olduğunu okuyamıyorsun. Sevinç mi, üzüntü mü, bir ayna mı. “Pazartesi dokuz” diyor. “Beyaz spor ayakkabı önerilir.” Bu sefer şaka yapmıyor.', 'burak_evet'],
      [N, 'Burak başını sallıyor. Pazarlama müdürü dosyasını kapatıyor, “Anlaşılan” diyor, çıkıyor. Burak masada kalıyor. “Biliyordum” diyor. “Ama sormam lazımdı. İşim bu.” Elini uzatıyor. Sıkıyorsun. Bu sefer kuru değil. Islak. Terlemiş.', 'ikisi_ret'],
      [N, 'Asansöre yürürken koridorda bir temizlik arabası. Arabanın yanında Hatice ve Nebahat. Annenin üç gecelik iş arkadaşları. Seni görüyorlar. Hatice fısıldıyor: “Gülten’e selam söyle. Yazıyı yine sildik. Lekeliydi.”'],
      [N, 'Asansörün aynasında kendi yüzün. Alçılı kol, babanın gömleğinden askı, bir de dört ay önce bu aynada göremeyeceğin bir şey. Ne olduğunu bilmiyorsun. Ama orada.'],
      [N, 'Telefonunda saat on iki elli. Saat beşe dört saat on dakika. Saadet Hanım’ın yemeğine yedi saat. Kooperatifin imzasına iki saat. Siparişler yolda.']],
      next: 'j2' },

    j2: { set: 'kafe', on: ['cemo', 'nazmi', 'tuba', 'volkan'], lines: [
      [N, 'Öğleden sonra üç. Lezzet Durağı. Masalar birleştirilmiş. Masanın üstünde dantel bir örtü, Saadet Hanım’dan ödünç. Örtünün üstünde bir dosya. Kâğıtlı. Gerçek. “Mahalle Kuryesi Motorlu Kurye Kooperatifi Ana Sözleşmesi.”'],
      [N, 'Masanın etrafında on iki lokantanın sahibi. Pideci, köfteci, börekçi, mantıcı, çorbacı. Nazmi Usta başta. Kuryeler: Cemo, Rahim, iki eski Kapıda kuryesi, Ali Sivas’tan gelmiş, kolu kaynamış. Bir de Volkan. Kucağında bir bebek. Üç kilo iki yüz.'],
      [N, 'Bebeğin adı Hakan Cemal. Cemo bebeği bir dakika bile kucağından bırakmak istemiyor. Volkan “Abi, baba benim” diyor. Cemo “Kâğıtta” diyor.', 'bebek_hakan'],
      [N, 'Bebeğin adı Osman. Annen dün hastanede bebeği kucağına almış, bir dakika, sonra geri vermiş. Bir şey dememiş. Bugün Volkan bebeği sana uzatıyor. “Osman” diyor. “Tanış.”', 'bebek_osman'],
      [N, 'Bebeğin adı Umut. Volkan “Mert’e söyle” diyor, “her dosyasına umut yazıyormuş, bu da onun gibi.”', 'bebek_volkan'],
      [N, 'Kerem kapının yanında, bir taburede. Kooperatifin üyesi değil. Henüz değil. Ama gelmiş. Elinde bir kâse çorba. Nazmi Usta’nın.'],
      [N, 'Fıstık kapının önünde. Kerem’e vermiştin anahtarı. Kerem sabah Fıstık’la on dört sipariş götürmüş, santralden. Teslim ettiği her kapıda beş dakika durmuş. Cemo’nun kuralı. Kerem anahtarı masanın üstüne, Fıstık’ın kaskının yanına koymuş. Kaskı hâlâ almaya çekiniyor.', 'fistik_kerem'],
      [N, 'Fıstık kapının önünde, Cemo’nun motoru olarak. Cemo sabahtan beri bir kere bile “Fıstık” demedi, hep “kardeşimin motoru” dedi.', 'fistik_cemo'],
      ['cemo', 'Kardeşlerim. Bir kooperatif kurmak için yedi kurucu ortak lazım. Altı tane var. Bir tane eksik. Ben, Rahim, Ali, iki arkadaş, Nazmi Usta lokantalar adına. Bir kişi daha.'],
      ['tuba', 'Ben olurum! Ben astroloji danışmanıyım!'],
      ['nazmi', 'Kız, sen garsonsun.'],
      ['tuba', 'Garson da kurucu olur dayı. Burçlar demokratiktir.'],
      [N, 'Kahkahalar. Sonra Cemo kalemi uzatıyor. Sana. Kalem bir Kapıda kalemi. Turuncu. Kapıcık’lı. Cemo’nun cebinden çıkmış, dört yıllık bir kalem. “Onların kalemiyle imzalayalım” diyor. “Hatıra olsun.”'],
      [N, 'Masa susuyor. On iki lokanta, yedi kurye, bir bebek. Bir de kalem.']],
      ipucu: 'Bir imza bir şirket kurar, bir tanıklık bir dostluk; imzalamamak da bir kapıyı açık bırakır. Sezonun sonunda hangi masaya oturacağını bu kalem bilecek.',
      choices: [
        { t: 'Kalemi al. İmzala. Kurucu ortak ol.', to: 'j3', set: 'koop_imza', guven: { cemo: +2 } },
        { t: '“Ben tanık olayım abi. Yedinci ortak Kerem olsun.”', to: 'j3', set: 'koop_tanik', guven: { cemo: +1 } },
        { t: '“İmzalayamam. Yolum belli değil. Ama santrale bakarım, söz.”', to: 'j3', set: 'koop_yok', guven: { anne: +1 } }] },

    j3: { set: 'sokak', on: [], lines: [
      [N, 'İmzalıyorsun. Turuncu kalemle. Tek elle. İmzan bu sefer titremiyor. Cemo kâğıdı alıp havaya kaldırıyor, öpüyor. İlk dilekçeyi de böyle öpmüştü. On iki lokanta alkışlıyor. Bebek ağlıyor. Tuba bebeğin burcunu hesaplıyor.', 'koop_imza'],
      [N, 'Kerem’e dönüyorsun. Kerem donuyor. “Ben mi?” diyor. “Ben bir dosyadayım.” Hülya Komiser’in sesi aklında: bilmemek dosyayı kapatmaz. Cemo “Dosya kapanır kardeşim” diyor. “Kooperatif açık.” Kerem kalemi alıyor. İmzalıyor. Elleri titriyor. Senin tanık imzan onunkinin altında.', 'koop_tanik'],
      [N, 'Cemo kalemi geri cebine koyuyor. “Anlıyorum” diyor. “Yolun belli değil. Benim de belli değildi altı yıl önce.” Kâğıdı Tuba’ya uzatıyor. Tuba imzalıyor, burç işaretiyle. Nazmi Usta itiraz etmiyor bu sefer.', 'koop_yok'],
      [N, 'Saat dört. Lezzet Durağı’ndan çıkıyorsun. Kurtuluş Caddesi. Güneş batıya eğilmiş. Saat beşe bir saat var. Saadet Hanım’ın yemeğine üç saat.'],
      [N, 'Kaldırımda iki kişi seni bekliyor. Biri kapının solunda, biri sağında. Ayrı ayrı gelmişler. Aynı anda varmışlar. Tuba camın arkasından izliyor, elinde patlamış mısır yerine bir pide.'],
      [N, 'Mert. Kulaklıkları boynunda, elinde bir file limon. Bugün bir oyunun son kaydını teslim etmiş. Jeneriğe senin adını yazdırmış. Sana göstermek için bir ekran görüntüsü.'],
      [N, 'Selin. Yeşil önlüğün üstünde mont. Nöbetten önce gelmiş. Elinde bir kâğıt bardak, içinde ıhlamur. Klinikte kahve makinesi yine bozulmuş. Bilimsel.'],
      [N, 'Mert, iki gece önce kaydın bir kopyasını sakladığını yazmıştı. “Senin sesin var içinde.” Mert şimdi bunu hatırlıyor. Sana bakarken o sesi duyuyor gibi.', 'gece_mert'],
      [N, 'Selin iki gece önce kahve makinesinin bozulacağını yazmıştı. Senin cevabın hâlâ telefonunda. Selin şimdi ıhlamuru sana uzatırken o mesajı hatırlıyor.', 'gece_selin'],
      [N, 'Mert ve Selin birbirine bakıyor. Hastane otoparkında bir gece birlikte beklemişlerdi. Şimdi bir kaldırımda. Mert “Sen önce” diyor Selin’e. Selin “Yok, sen” diyor.', 'ikili_ekip'],
      [N, 'Saat beşe bir saat var. Saadet Hanım’ın yemeğine üç. Bu bir saat bir şeyin başlangıcı olabilir. Ya da bir bitişi.']],
      ipucu: 'Bir saat. İki kişi. Birinin yanına gidersen o saat onundur; ikisine de dönmezsen o saat başka bir şeyin. Bu akşamın sonunda bir kapı daha açılacak.',
      choices: [
        { t: 'Mert’in yanına git. “Cihangir’e yürüyelim mi? Yedi kat. Bu sefer saymadan.”', to: 'j3m', set: 'rom_mert', guven: { mert: +2 } },
        { t: 'Selin’in yanına git. Ihlamuru al. “Kliniğe kadar yürütürüm. Kahve makinesine bakarım.”', to: 'j3s', set: 'rom_selin', guven: { selin: +2 } },
        { t: 'İkisine de gülümse. “Akşam Saadet Hanım’da görüşürüz. Şimdi bir yere yetişmem lazım.”', to: 'j4', set: 'rom_yok', guven: { anne: +1 } }] },

    j3m: { set: 'sokak', on: ['mert'], lines: [
      [N, 'Cihangir’e yürüyorsunuz. Mert limon filesini sallıyor. Taksim’in arka sokakları, Cihangir’in yokuşları. Bir kedi önünüzden geçiyor, sonra bir kedi daha, sonra bir köpek, kedileri kovalamıyor, onlarla yürüyor.'],
      [N, 'Mert durup telefonunu çıkarıyor. Ekran görüntüsü. Bir jenerik. “Ses Tasarımı: Mert Aksoy.” Altında: “Motor sesi, nefes, gülüş: {ad}.” Bir de en altta: “Teşekkürler: Saadet K., Pamuk, Nazmi Usta’nın kepçesi.”'],
      ['mert', 'Yönetmen kepçeyi sordu. Ne kepçesi dedi. Ben de dedim ki bir tencereye üç kere vurulan bir kepçe. Bir aşçının “geldin mi” demesi. Yönetmen anlamadı. Ama satırı sildirmedim.'],
      [N, 'Apartmanın önüne varıyorsunuz. Kapının yanındaki kâğıt: “Zil bozuk. Merdivenden seslenin. Yedinci kattan duyarım.” Mert kâğıda bakıyor, sonra sana.'],
      ['mert', 'Saat beşte kaydın kapanıyormuş. Tuba söyledi. Tuba her şeyi söylüyor. Ben seni tutmayayım. Ama bir şey söyleyeyim. Sen gelmeden önce bu merdivenleri her gün tek başıma çıkıyordum. Yedi kat. Şimdi her basamakta bir ses var.'],
      [N, 'Mert bunu söylerken sana bakmıyor. Merdivene bakıyor. Kulakları kızarmış. Ses mühendisleri de utanınca kulaklarından belli eder. Selin’in teorisi doğruymuş.']],
      ipucu: 'Bir merdiven, bir saat, bir söz. Mert seni tutmuyor; ama ne bıraktığını bilmek istiyor.',
      choices: [
        { t: '“Yedi kat çıkalım. Kayıt bekler. Ama sen beklemezsin.”', to: 'j4', set: 'mert_cati_son', guven: { mert: +1 } },
        { t: 'Bir limonu alıp cebine koy. “Bu benim. Akşam Saadet Hanım’da geri veririm. Ya da vermem.”', to: 'j4', set: 'mert_limon_son', guven: { mert: +1 } }] },

    j3s: { set: 'sokak', on: ['selin'], lines: [
      [N, 'Feriköy’e yürüyorsunuz. Selin ıhlamuru sana veriyor, kendisi yürürken önlüğünün cebinden bir kedi maması çıkarıp yolda gördüğü her kediye bir tane bırakıyor. Kırk metrede yedi kedi.'],
      [N, 'Kliniğin camında “Gerçekten.” Selin camın önünde duruyor. Kapıyı açmıyor. Sana dönüyor.'],
      ['selin', 'Kahve makinesi bozuk değil aslında. Bu sabah çalışıyordu. Ben bozdum. Fişini çektim. Bilimsel değil. Bunu sana söylemem lazımdı.'],
      [N, 'Selin bunu kuru kuru söylüyor ama yüzü kıpkırmızı. Gece nöbetçileri utandığında kulaklarından belli eder. Bu sefer bütün yüzünden.'],
      ['selin', 'Saat beşte kaydın kapanıyormuş. Tuba söyledi. Git. Ben seni tutmam. Ben kimseyi tutmam. Hayvanları tutarım, onlar kaçar. İnsanlar zaten kaçar.'],
      [N, 'Kliniğin içinden bir miyavlama. Fıstık İki. Ya da başka bir kedi. Selin başını çeviriyor, sonra sana dönüyor. Bekliyor.']],
      ipucu: 'Selin bir kapının önünde duruyor ve ilk defa bir şeyi itiraf etti. Ona ne vereceğin bir cevap değil, bir gece olabilir.',
      choices: [
        { t: 'Kapıyı aç. Fişi tak. “Çalışıyor. Bilimsel.”', to: 'j4', set: 'selin_kahve_son', guven: { selin: +1 } },
        { t: '“Kaçmıyorum. Akşam yemeğinden sonra nöbetine geleceğim. Kedi maması getiririm.”', to: 'j4', set: 'selin_kedi_son', guven: { selin: +1 } }] },

    j4: { set: 'kafe', mood: 'gece', on: ['saadet', 'nazmi', 'anne', 'cemo', 'tuba'], lines: [
      [N, 'Mert’in kapısında bir süre duruyorsunuz. Sonra merdivenleri çıkıyorsunuz. Yedi kat. Kimse saymıyor. Çatıda Mert mikrofonu getirmiyor. On dakika şehri dinliyorsunuz. Sonra Mert “Git” diyor. “Biri bir yere yetişmeye çalışıyor.”', 'mert_cati_son'],
      [N, 'Limonu cebine koyuyorsun. Mert gülüyor. “Hırsız” diyor. “Limon hırsızı.” Sonra merdivenden sana seslenmeden önce bir şey daha söylüyor: “Akşam geri verme.” Saat beşe yirmi var. Koşuyorsun.', 'mert_limon_son'],
      [N, 'Fişi takıyorsun. Makine öksürüyor, sonra çalışıyor. Selin bir fincan dolduruyor, sana uzatıyor. “Yarım mühendis” diyor. “Tam kahve.” Bir yudum. Sonra Selin kapıyı gösteriyor. “Git” diyor. “Ama dön.”', 'selin_kahve_son'],
      [N, 'Selin başını sallıyor. “Kedi maması” diyor. “Böbrek dostu.” Sonra kapıyı açıp içeri giriyor. Camın arkasından el sallıyor. Saat beşe yirmi var. Koşuyorsun.', 'selin_kedi_son'],
      [N, 'Saat beşe on kala bir yerdesin. Kampüste ya da Lezzet Durağı’nın santral sandalyesinde ya da bir çatıda ya da bir klinikte. Saat beş oluyor. Bir kapı kapanıyor ya da açılıyor. Bunu bir tek sen biliyorsun. Akşam söyleyeceksin.'],
      [N, 'Kayıt yenileme formunu imzalamışsın. Saat dördü elli beş geçe. Memur mühür basarken annen yanındaydı; Lezzet Durağı’ndan çıkıp kampüse koşmuştu, hırkasıyla.', 'saat_bes_evet'],
      [N, 'Akşam sekiz. Lezzet Durağı. Masalar yine birleştirilmiş. Örtü Saadet Hanım’ın danteli. Masada çiçekli bir tabak, Rauf Bey’in tabağı, ortada. Etrafında herkes.'],
      [N, 'Nazmi Usta, Tuba, Hamza ilk defa önlüksüz. Cemo, Rahim, Ali, Kerem. Volkan, Esra, bebek. Hülya Komiser, kaktüsü yanında, “Yalnız bırakamadım” diyor. Nermin Teyze bigudisiz. Annen hırkasıyla. Mert ve Selin yan yana, bir limon ve bir ıhlamur arasında.'],
      [N, 'Cengiz de gelmiş. Ankara’dan, akşam uçağıyla. Takım elbisesi yok, kazak var. Halasının yanında oturuyor.', 'cengiz_git'],
      [N, 'Cengiz halasının yanında. Bir haftadır İstanbul’da. Bakanlık iki kere aradı, iki kere de açmadı. Saadet Hanım ona kurye çorbasını kendi eliyle koyuyor.', '!cengiz_git'],
      [N, 'Saadet Hanım ayağa kalkıyor. Lacivert elbise. Gözlüğü boynunda. Bir çatal alıp bardağına vuruyor. Bir kere. Kırk yıllık sınıf zili.'],
      ['saadet', 'Çocuklar. Hepiniz benim çocuklarımsınız, yaşınız kaç olursa olsun. Ben bir açıklama yapacağım. Kısa. Öğretmenler kısa konuşamaz ama deneyeceğim.'],
      ['saadet', 'Bankadan dört yüz bin lira çektim. Bir savcıya vermek için. Savcı yokmuş. Para hâlâ bende. Rauf’un ikramiyesi. Biz bununla Paris’e gidecektik. Rauf gidemedi.'],
      ['saadet', 'Bu paranın yarısıyla bir sandık kuruyorum. Rauf Bey Dayanışma Sandığı. Bu mahallenin kuryeleri kaza yaparsa, kolu kırılırsa, motoru çekiciye giderse, bu sandık öder. Hülya Hanım avukatını buldu. Cengiz kâğıtlarını yazdı. Nazmi muhasebesini tutacak.'],
      ['saadet', 'Ama bir sandığın bir emini olur. Anahtarı taşıyan. Ben yetmiş dokuz yaşındayım. Anahtar ağır gelir. Bu anahtarı kim taşıyacak?'],
      [N, 'Saadet Hanım sana bakıyor. Bütün masa sana bakıyor. Bir de diğer yarısı. Paris. Saadet Hanım onu söylemedi.']],
      ipucu: 'Bir anahtar, bir sandık ve söylenmemiş bir yarım. Bu masada verdiğin cevap, sezonun son kapısından önceki son kapı.',
      choices: [
        { t: '“Ben taşırım Saadet Hanım. Anahtar bende.”', to: 'j5', set: 'sandik_emin', guven: { saadet: +2 } },
        { t: '“Anahtar Cemo abinin hakkı. Altı yıl. Hakan’ın adına.”', to: 'j5', set: 'sandik_cemo', guven: { cemo: +2, saadet: +1 } },
        { t: '“Önce öbür yarısını söyleyin. Paris’e gidiyor musunuz?”', to: 'j5', set: 'sandik_paris', guven: { saadet: +2 } }] },

    j5: { set: 'kafe', mood: 'gece', on: ['saadet', 'nazmi', 'cemo', 'anne'], lines: [
      [N, 'Saadet Hanım çantasından bir anahtar çıkarıyor. Küçük, pirinç, eski. Bir kurdeleye bağlı. Kurdelenin ucunda bir bilezik. Bin dokuz yüz seksen yedi. Rauf’un ilk bileziği. Anahtarı sana uzatıyor. “İkisi bir arada” diyor. “Anahtar ağır gelmesin diye. Bilezik hafif gelmesin diye.”', 'sandik_emin'],
      [N, 'Cemo kalkıyor. Konuşamıyor. Saadet Hanım anahtarı ona uzatıyor. Anahtarın kurdelesine Cemo kendi kaskından bir şey bağlıyor: “Hakan. Yavaş git.” yazan bir parça. Kaskın içinden kesmiş. Hakan’ın adı bir anahtarla birlikte artık bir sandığı koruyor.', 'sandik_cemo'],
      [N, 'Saadet Hanım gülüyor. Kırk yılın gülüşü. “Gidiyorum” diyor. “Nermin’le. Öbür yarısıyla. Nermin hiç uçağa binmedi. Ben hiç Paris görmedim. İki yaşlı kadın, bir Fransızca öğretmeni, bir bigudi. Eyfel’i göreceğiz.” Nermin Teyze ağlamaya başlıyor. “Bigudilerimi götürürüm” diyor.', 'sandik_paris'],
      [N, 'Masada alkış. Nazmi Usta kepçeyi tencereye üç kere vuruyor. Bu sefer ne demek olduğunu herkes biliyor. Hoş geldiniz. Hepiniz.'],
      [N, 'Gece yarısına doğru herkes dağılmaya başlıyor. Volkan bebeği Esra’ya veriyor, Cemo’ya sarılıyor. Hülya Komiser kaktüsünü koltuğunun altına alıyor. Annen Nazmi Usta’yla babanı anlatıyor, fırını, sıcak ekmeği.'],
      [N, 'Sen kapının önüne çıkıyorsun. Kurtuluş Caddesi. Gece. Bir kurye geçiyor, turuncu çantalı. Kapıda. Telefonu gidonda, ekranı yanık. Kırmızı ışıkta duruyor. Kaldırıma çıkmıyor. Bekliyor.'],
      [N, 'Telefonun titriyor. Bir bildirim. Hangi uygulamadan, bilmiyorsun. Belki eski bir alarm. Belki yeni bir sipariş. Ekranda tek bir cümle: “Siparişin yolda.”'],
      [N, 'Dört ay önce bu cümleyi her gün yüz kere görürdün ve hep bir başkasının siparişiydi. Bu gece ilk defa senin.'],
      [N, 'Kafanda bütün sezon: dört virgül sekiz yedi, kırk iki teslimat, bir bandajlı paket, bir kibar ses, bir kadife kutu, bir sarı kask, bir biberon çıkartması, dört yüz karanlık ekran, bir çiçekli tabak. Bir de yedi kat merdiven ve camda bir kelime.'],
      [N, 'Annen kapıda belirip yanına geliyor. Hırkasının cebinden bir not çıkarıyor. Buzdolabından sökmüş olmalı. “Kaskını tak, aklını da tak.” Altına yeni bir satır yazmış: “Ve kalbini.”'],
      [N, 'Son bir teslimat kaldı. Kendine. Nereye götüreceksin?']],
      ipucu: 'Sezonun son kapısı. Bazı yollar ancak sezon boyunca gerçekten yakın olduğun birinin kapısına açılır; bazıları bugün verdiğin bir sözün; bazıları her zaman açıktır.',
      choices: [
        { t: 'Alçı çıkınca Fıstık’a bin. Sandık, dernek, ders. Aynı yağmurda, herkesle.', to: 'e_ayni_yagmur', set: 'son_yagmur' },
        { t: 'Cihangir. Yedinci kat. Mert seslenmeden önce kapıda ol.', to: 'e_yedinci', set: 'son_mert', if: 'mert>=4' },
        { t: 'Feriköy. Gece nöbeti. Camda “Gerçekten.”', to: 'e_nobet', set: 'son_selin', if: 'selin>=4' },
        { t: 'Santral sandalyesi. Kodun ilk satırı: “Kurye çorbası, her siparişte bir.”', to: 'e_mahalle', set: 'son_koop', if: '!kamera_askiya' },
        { t: 'Pazartesi çekim var. Kapıcık seni bekliyor. Dans.', to: 'e_kapicik', set: 'son_reklam', if: 'reklam_evet' },
        { t: 'Pazartesi dokuz. Yirmi ikinci kat. Beyaz spor ayakkabı.', to: 'e_bes_yildiz', set: 'son_burak', if: 'burak_evet' },
        { t: 'Kampüs. Otobüs. Defterin kenarında bir cümle. Yoldan in.', to: 'e_kayit', set: 'son_okul' }] },

    ...sonlar
  }
};
