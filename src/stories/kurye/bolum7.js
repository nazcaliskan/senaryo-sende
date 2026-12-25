import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 7: "Kırmızı Ceket"
// Mekânlar: ev (merdiven, oda), apartman (Saadet Hanım), kafe (Lezzet Durağı), resmi_daire (karakol, Hülya Komiser).
// Kanon: docs/KURYE_KANON.md
// Bu bölümün bayrakları:
//   volkan_dogru / volkan_not / volkan_tel        merdivende doğruyu söylemek (delil: telegram)
//   volkan_birlikte / volkan_bekle / volkan_esra  Volkan'a ne önerdin
//   cengiz_kal / cengiz_git / cengiz_saadet       pazar, Saadet Hanım'ın çay masası
//   santral_evet / santral_hayir / santral_kod    mahalle kuryesinin santrali (sezon sonu sapma)
//   hulya_saadet / hulya_volkan / hulya_delil     karakolda
//   eylem_konus / eylem_lojistik / eylem_geri     cuma eylemi hazırlığı
//   aksam_mert / aksam_selin / aksam_anne         pazartesi akşamı
//   mert_kayit_hazir / mert_sarki / mert_yok      (aksam_mert)
//   selin_annene / selin_yagmur_ev / selin_yok    (aksam_selin)

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g7soguk (kaktüs ve üç parmak); görev k7_halka, yan k7_yan.
//   g1 süreli karar (varsayılan volkan_bekle). g1b'deki Cemo telefonu anlatıcıya alındı.
//   g7sohbet (sohbet): pazar sabahı Volkan yazıyor; 5. bölümün g5_volkan_iz'i akışta -> g7_volkan_sakin / g7_volkan_korku (g4'te anılır)
//   g4 bölündü (g4b: Hülya'nın üç ayağı). g4'te 5. bölümün g5_usta_ikna'sı (limonsuz çorba). g7kanit (kanıt): Hülya'ya mağdurun evinden bir şey
//   -> g7_hulya_ikna / g7_hulya_suphe (g5'te anılır). g5 bölündü (g5b: üç iş). g7sira (sıra): Cemo'nun kurallarıyla cuma akşamı -> g7_plan_tam / g7_plan_yok (g6'da anılır).
export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Volkan gece yarısı kapına geldi. Kırmızı ceketiyle.'],
    ['Burak’ın katında cuma akşamı için bir tablo gördün: yirmi-yirmi iki, üç kat bonus.', 'g6_karsi_bonus'],
    ['Plazada güvenlik seni Burak’ın katında yakaladı.', 'g6_guvenlik'],
    ['Cemo’nun dilekçesi için perşembeyi sıraladın. Annen okudu.', 'g6_sira_tam'],
    ['Kolun alçıda. Altı hafta motor yok.']],
  gorevler: [
    { id: 'k7_halka', ad: 'Zincirin halkası', alt: 'Volkan bir halka. Zincirin başı gri bir arabada. Hülya Komiser üç şey istiyor.',
      adimlar: [{ id: 'volkan', ad: 'Volkan’ı kaçırma' }, { id: 'santral', ad: 'Santral için bir cevap ver' }, { id: 'hulya', ad: 'Hülya Komiser’e mağdurun evinden bir şey göster' }, { id: 'plan', ad: 'Cuma akşamını sırala' }], gerek: 3,
      odul: { set: 'k7_halka', not: 'Hülya Komiser’in dosyasına bir sayfa daha eklendi. Başlığı: “Kurye, gönüllü.”' } },
    { id: 'k7_yan', ad: 'Pazar sofrası', yan: true, alt: 'Saadet Hanım’ın çay masası, annenin dikiş makinesi.',
      adimlar: [{ id: 'cengiz', ad: 'Cengiz’e bir cevap ver' }, { id: 'aksam', ad: 'Pazartesi akşamını birine ayır' }],
      odul: { not: 'Annen dikiş makinesinin çekmecesine bir not koydu: “Askı. Bir tane daha.”' } }],
  nodes: {
    g7soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Bir kaktüsün üstünde üç yapışkan not. Sulama. Sulandı. Fazla sulama.'],
      [N, 'Bir komiser üç parmak kaldırıyor. Bir mağdur. Bir kurye. Bir ses.'],
      [N, 'Parmaklardan biri sensin. Ama önce gece yarısı, bir merdiven ve kırmızı bir ceket.']],
      next: 'g0' },

    g0: { set: 'ev', mood: 'gece', bolum: 'Bölüm 7 · Kırmızı Ceket', on: ['volkan'], lines: [
      [N, 'Gece yarısı, merdiven boşluğu. Volkan basamakta oturuyor, sen kapının eşiğinde. Alçılı kolun askıda. Merdiven otomatiği yeniden sönüyor. Kimse düğmeye basmıyor.'],
      [N, 'Kapının deliğinden onu görüp açmıştın. Volkan bunu biliyor. Kapıyı açman bile bir cevap onun için.', 'gece_kapi'],
      [N, 'Telefonla aramıştın. Volkan telefonu hâlâ elinde tutuyor, ekranı açık, sanki hat kapanmamış gibi.', 'gece_telefon'],
      [N, 'Kapının altından kâğıt kaydırmıştı. O ıslak kâğıt şimdi senin elinde. “Konuşmamız lazım.” Volkan’ın el yazısı bir ilkokul çocuğunun yazısı gibi. Büyük, yuvarlak, titrek.', 'gece_sus'],
      ['volkan', 'Söyle. Ne taşıyorum ben? Söyle. Ben dayanırım. Ben iki yüz elli teslimat yaptım bir haftada. Ben her şeye dayanırım.'],
      [N, 'Volkan’ın sesi bunu söylerken çatlıyor. İki yüz elli teslimat yapan bir adam bir cümleye dayanamayacak gibi görünüyor.'],
      [N, 'Kafanın içinde her şey dizili. Saadet Hanım’ın buzdolabındaki not. Bankanın zarfı. “Ankara.” Perşembe saat iki kırk, üç zil. Biberonlu motor.'],
      [N, 'Volkan’ın motoru aşağıda, sokak lambasının altında. Siyah, arkası sepetli. Çamurluğunda mavi biberon. Yağmur damlaları biberonun üstünde parlıyor.'],
      [N, 'Ve Volkan’ın elinde bir telefon. Bir Telegram kanalı. İçinde ne varsa, bir zincirin halkaları orada.'],
      [N, 'Ona doğruyu söylemenin birkaç yolu var. Hepsi doğru. Ama hepsi aynı yere çarpmaz.']],
      ipucu: 'Bir doğru, bir kâğıt ya da bir soru. Volkan bu gece hangisini duyarsa, yarın kimin yanında duracağını da ona göre seçecek.',
      choices: [
        { t: '“Evrak değil Volkan. Yaşlıların parası. Altınları. Dolandırıcılara taşıyorsun.”', to: 'g0b', set: 'volkan_dogru', delil: 'telegram', guven: { cemo: +1 } },
        { t: 'Telefonunu aç, buzdolabındaki notun fotoğrafını göster.', to: 'g0b', set: 'volkan_not', delil: 'telegram', if: 'delil_dolap_notu', guven: { saadet: +1 } },
        { t: '“Önce sen göster. Telegram’ı aç. Beraber okuyalım.”', to: 'g0b', set: 'volkan_tel', delil: 'telegram' }] },

    g0b: { set: 'ev', mood: 'gece', on: ['volkan'], lines: [
      [N, 'Volkan sana bakıyor. Bir saniye. İki. Sonra başını iki elinin arasına alıyor. Sesi çıkmıyor. Omuzları sallanıyor. Merdivende, gece yarısı, kırmızı ceketli bir adam sessizce ağlıyor.', 'volkan_dogru'],
      [N, 'Fotoğrafı gösteriyorsun. “Savcı Kemal Bey. Kimseye söyleme. Perşembe saat üç. Altınlar da. Görevli gelecek. Şifre: Ankara.” Volkan okuyor. “Ankara” diyor. “Bana da Ankara dediler.” Telefonu elinden düşüyor.', 'volkan_not'],
      [N, 'Volkan telefonu uzatıyor. Kanalın adı “VIP Özel Teslimat.” Üye sayısı on iki. Mesajlar bir yıl öncesine kadar gidiyor. Her mesaj aynı kalıpta: saat, semt, şifre, “paketi açma, sorma.”', 'volkan_tel'],
      [N, 'Volkan’ın parmağı ekranın üstünde titriyor. Kanalın en üstünde sabitlenmiş bir mesaj: “Kurallar. Bir: paketi açma. İki: soru sorma. Üç: polis yok. Dört: kimseye anlatma. Beş: ödeme teslimattan sonra.” Beş kural. Kapıda’nın sözleşmesi gibi. Daha kısa.'],
      [N, 'Telefonu alıp kaydırıyorsun. Tek elle, yavaş. Kanalda Volkan’dan başka on bir kişi var. Hepsinin profil resmi bir motor. Biri yeşil çantalı. Biri mor. Biri senin tanıdığın bir yüz, iskelede görmüştün.'],
      [N, 'Son mesajlar: “Perşembe 14.40. Kurtuluş. Sarı apartman, kat 4. Şifre Ankara. Paket: nakit + takı. Kapıdan al, Feriköy Mezarlığı yanında gri araca ver.”'],
      [N, 'Bir önceki: “Çarşamba 15.00. Kurtuluş, Bozkurt Caddesi. Şifre Sivas. Paket: nakit. Gri araç.” Bir önceki: “Cumartesi 15.00. Kurtuluş. Şifre Bursa.” Bir önceki: “Bomonti. Şifre İzmir.”'],
      [N, 'Mesajların arasında ses kayıtları var. Volkan hiç açmamış belli, çoğu gri. Birine basıyorsun. Kibar bir ses: “Volkan Bey, teşekkür ederiz, müvekkilimiz memnun.” Aynı ses. Saadet Hanım’ın telefonundaki ses. Savcı Kemal.'],
      [N, 'Şehir isimleri. Her kurbanın bir şifresi var, bir memleketi. Her memleketin bir zarfı. Volkan bir yılda altı zarf taşımış. Altı yaşlı. Altı kapı.'],
      [N, 'En son mesaj bugün gelmiş: “Perşembe işi bozuldu. Banka önünde fotoğrafı olan kurye kim? Onu tanıyor musun? Tanıyorsan uzak tut. Yeni tarih bildirilecek. Sakın polis yok. Senin adresini biliyoruz.”'],
      [N, 'Volkan ekrana bakıp susuyor. Merdivenin otomatiği yeniden yanıyor, biri aşağıda düğmeye basmış. Sonra yine sönüyor.'],
      ['volkan', 'Adresimi biliyorlar. Esra’nın adresini. Bebeğin odasını. Mavi boyadık. Onlar biliyor.'],
      [N, 'Volkan ekranın ışığında yüzünü siliyor. Kırmızı ceketin kolu ıslanıyor. Bir yıldır herkese evrak diyordu. Kendine de.'],
      [N, 'Volkan bir şey mırıldanıyor. “Ankara” diyor. “Ben Ankara’ya hiç gitmedim. Ordu’dan İstanbul’a geldim, başka yere gitmedim. Ankara bana bir şifreydi sadece.” Saadet Hanım’ın yeğeni Ankara’da. Volkan bunu bilmiyor.'],
      [N, 'Ekranın görüntüsünü alıyorsun. Bir, iki, on iki. Bütün kanal. Volkan izin veriyor. Hiçbir şey demeden.']],
      next: 'g1' },

    g1: { set: 'ev', mood: 'gece', on: ['volkan'], lines: [
      [N, 'Saat bir. İkiniz merdivende oturuyorsunuz. Annenin kapısı kapalı. Bir kedi merdivenin aşağısından bakıyor, sonra gidiyor.'],
      ['volkan', 'Ben hapse mi gireceğim? Bebek doğduğunda ben içeride mi olacağım?'],
      [N, 'Bilmiyorsun. Hukuk okumadın. Ama Tuba’nın gösterdiği haberi hatırlıyorsun. Çete çökertildi, kuryeler de gözaltına alınmış. Bazıları serbest bırakılmış. Bilmediklerini ispatlayanlar.'],
      [N, 'Cemo onunla konuşacaktı. Ama Volkan Cemo’ya değil, sana geldi. Cemo’nun yüzüne bakmaya utanıyor. Bunu söylemiyor ama ceketinin cebinde Cemo’nun aldığı ilk kaskın faturası var. Altı yıllık bir fatura.', 'volkan_cemo'],
      [N, 'Polise gitmeyi önermiştin akşam. Volkan bunu bilmiyor. Ama şimdi polis kelimesi aranızda bir kâğıt gibi duruyor.', 'volkan_polis'],
      [N, 'Yüz yüze konuşacaktın. İşte. Yüz yüzesiniz. Merdivenin karanlığında, bir metre arayla.', 'volkan_yuzles'],
      ['volkan', 'Bir şey söyle. Ne yapayım? Kaçayım mı? Esra’yı alıp Ordu’ya, annesinin yanına mı gideyim? Telefonu denize mi atayım?'],
      [N, 'Volkan’ın telefonunda bir zincir var. Zincirin bir ucu Saadet Hanım’ın gardırobunda. Öbür ucu gri bir arabada, Feriköy Mezarlığı’nın yanında. Volkan ortada, bir halka.'],
      [N, 'Merdivenin aşağısından bir kapı açılıyor. İkinci kattaki komşu, pijamalı, başını uzatıyor. “Gece yarısı ne konuşuyorsunuz” diyor. Sonra Volkan’ın yüzünü görüyor. Bir şey demiyor. Kapıyı yavaşça kapatıyor. Bazı yüzler soru sormaz, sadece kapı kapatır.'],
      [N, 'Bir halka kopunca zincir düşer mi? Yoksa yeni bir halka mı takarlar? Yeşil çantalı biri, mor çantalı biri, iskelede gördüğün o yüz.']],
      sure: 10,
      ipucu: 'Volkan bu gece bir yol seçecek; ama senin ağzından çıkan yolu. Hangi yolun onun bebeğini, hangisinin Saadet Hanım’ın gardırobunu koruyacağını tart.',
      choices: [
        { t: '“Pazartesi beraber karakola gidelim. Sen anlatırsın, ben yanında olurum.”', to: 'g1b', set: 'volkan_birlikte', guven: { cemo: +1, saadet: +1 }, adim: 'k7_halka.volkan' },
        { t: '“Hiçbir şey yapma. Kanala cevap verme. Bekle. Ben düşüneyim.”', to: 'g1b', set: 'volkan_bekle', varsayilan: true },
        { t: '“Önce Esra’ya söyle. Bu gece. Sonra karar ver.”', to: 'g1b', set: 'volkan_esra', guven: { anne: +1 }, adim: 'k7_halka.volkan' }] },

    g1b: { set: 'ev', on: ['anne'], lines: [
      [N, 'Volkan başını sallıyor. “Pazartesi” diyor. “Sabah. Cemo’yu da çağır. Ona ben söyleyemem. Sen söyle.” Kalkıyor. Merdivenden iniyor. Yavaş. Her basamakta durarak.', 'volkan_birlikte'],
      [N, 'Volkan “Tamam” diyor. Sonra kanalı sessize alıyor. Telefonu cebine koyuyor. “Düşün” diyor. “Hızlı düşün. Onlar düşünmüyor, hesaplıyor.” Merdivenden iniyor.', 'volkan_bekle'],
      [N, 'Volkan bir süre konuşmuyor. Sonra “Esra” diyor. “Esra bana ilk günden dedi, bu iş kokuyor. Ben dinlemedim.” Kalkıyor. “Söyleyeceğim. Bu gece. Kızacak. Kızsın.” Merdivenden iniyor.', 'volkan_esra'],
      [N, 'Pazar sabahı. Annen kahvaltı hazırlıyor, sen tek elle domates doğramaya çalışıyorsun. Domates kazanıyor. Annen bıçağı elinden alıyor, “Sen zeytinleri say” diyor. Zeytin saymak da bir iş.'],
      [N, 'Cemo’yu arıyorsun. Ona her şeyi anlatıyorsun. Kanalı, şifreleri, gri arabayı, Volkan’ın merdivende ağlamasını. Cemo hiç konuşmuyor. Bir ara telefonun öbür ucunda bir şey kırılıyor. Bir bardak galiba.'],
      [N, '“Ben ona ilk kaskını aldım” diyor Cemo. “Altı yıl önce. Sarı bir kask. Üstüne ‘Acemi’ yazdım. O kaskı hâlâ saklıyor. Dolabının üstünde.”'],
      [N, '“Kızgın değilim. Yalan, kızgınım” diyor. “Ama ona değil, bu şehre. Bir bebeğin sezaryeni için bir kurye bir teyzenin bileziklerini taşıyor. Kazanan tek şey gri bir araba.”'],
      [N, 'Cemo bir süre susuyor. Sonra sesini toparlıyor. “Tamam” diyor. “Ne yapacaksak beraber.” Telefon kapanıyor. Annen zeytin tabağını önüne koyuyor. On iki zeytin. Saymışsın.'],
      [N, 'Annen sana bakıyor. “Cemo mu?” diyor. Başını sallıyorsun. “İyi çocuk” diyor annen. “Gözleri iyi. Bir insanın gözleri iyiyse kalbi de iyidir, mide de iyidir. Bu benim tıbbım.”']],
      next: 'g7sohbet' },

    // Mini oyun (sohbet): pazar sabahı Volkan yazıyor.
    g7sohbet: { set: 'sokak', lines: [
      [N, 'Kurtuluş yokuşu. Tek kolla yürüyorsun, askı omzunu kesiyor. Telefon titriyor. Volkan. Saat dokuz, uyumamış belli.']],
      ipucu: 'Volkan kaçmakla kalmak arasında. Ona bir iş ver. Korkan adam işi olunca durur.',
      oyun: { tur: 'sohbet', kim: 'volkan', soru: 'Volkan yazıyor. Onu yerinde tut.', akis: [
        ['volkan', 'uyudun mu'],
        ['volkan', 'ben uyumadım. tavana baktım. tavan mavi değil, bebeğin odası mavi'],
        ['volkan', 'esraya söyledim. bir saat ağladı. sonra bir tokat. sonra sarıldı', 'volkan_esra'],
        ['volkan', 'hani sormuştun. perşembe üçte neredesin diye. cevap vermedim. sarı apartmanın kapısında olacaktım', 'g5_volkan_iz'],
        { secenek: [
          { t: 'Biliyorum. Şimdi oradasın, burada. Kal.', y: 1, cevap: [['volkan', 'kalıyorum. nereye gideyim zaten']] },
          { t: 'Telefonu kapat Volkan. Kanalı da.', y: 0, cevap: [['volkan', 'kapatırsam anlarlar. açık tutuyorum. okumuyorum']] },
          { t: 'Ordu’ya git istersen. Esra’yı al.', y: -1, cevap: [['volkan', 'ordu. adresimi biliyorlarsa orayı da bilirler']] }] },
        ['volkan', 'kanala bir mesaj geldi. “yeni tarih bildirilecek.” o kadar'],
        { secenek: [
          { t: 'Ekran görüntüsü al. Bana at. Cevap verme.', y: 1, cevap: [['volkan', 'attım. elim titredi ama attım']] },
          { t: 'Boş ver. Bakma.', y: 0, cevap: [['volkan', 'bakmamak zor. telefon cebimde yanıyor']] },
          { t: 'Cevap yaz, oyala onları.', y: -1, cevap: [['volkan', 'ne yazayım. iyiyim mi yazayım. yazamam']] }] },
        ['volkan', 'cemoya söyledin mi. ne dedi. söyleme. söyle']],
      sonucMetni: { iyi: 'Volkan bir motor emojisi atıyor. Park etmiş bir motor.', orta: 'Volkan çevrimdışı. Son mesajı okunmuş.', kotu: 'Volkan “ordu” yazıp siliyor. Sonra hiçbir şey yazmıyor.' } },
      choices: [
        { t: 'Volkan yerinde.', to: 'g7sohbet_iyi', sonuc: 'iyi', set: 'g7_volkan_sakin' },
        { t: 'Volkan’ın aklı başka yerde.', to: 'g7sohbet_kotu', set: 'g7_volkan_korku' }] },

    g7sohbet_iyi: { set: 'sokak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Fırıncı Rıza camın arkasından el sallıyor. Elinde bir simit, sana ayırmış.']],
      next: 'g2' },

    g7sohbet_kotu: { set: 'sokak', lines: [
      [N, 'Ekran kararıyor. Bir motor yanından geçiyor, kırmızı bir ceket. Volkan değil. Bir an öyle sanıyorsun.']],
      next: 'g2' },

    g2: { set: 'apartman', on: ['saadet', 'cengiz'], lines: [
      [N, 'Pazar sabahı Kurtuluş’a yürüyorsun. Motor yok, kol yok. Yürümek tuhaf. Dört aydır bu sokakları hep kırk kilometreyle gördün. Şimdi her kapının numarası, her balkondaki saksı, her pencerede bir kedi. Şehir yavaşlayınca başka bir şehir.'],
      [N, 'Fırıncı Rıza sana el sallıyor. Kapıcı Hasan başını sallıyor. Çiçekçi Zehra Abla bir karanfil uzatıyor, “Hocaya götür” diyor. Cemo’nun haritasındaki herkes. Cemo hepsine haber vermiş. Bu sokakta artık yalnız yürümüyorsun.'],
      [N, 'Pazar öğleden sonra. Saadet Hanım’ın salonu. Dantel örtünün üstünde üç bardak çay, bir tabak kurabiye. Bir de Cengiz. Kırk yaşında, takım elbiseli, bir kravatı gevşetmiş. Ankara’da bir bakanlıkta şube müdürü.'],
      [N, 'Saadet Hanım’a “Siz söyleyin, ben başlarım” demiştin. Şimdi Saadet Hanım sana bakıyor. Sen başlayacaksın. Cengiz kurabiyeyi ikiye bölüyor, yarısını bırakıyor.', 'cengiz_ikna'],
      [N, 'Cengiz’e halasının dolandırıldığını yazmıştın. Saadet Hanım iki gündür seninle konuşmuyordu. Bugün çağırdı. Kapıyı açarken “Sen başladın, sen bitir” dedi. Sesi buz gibi.', 'cengiz_soyle'],
      [N, 'Cengiz’e sadece teşekkür etmiştin. Cengiz seni “halamın kuryesi” diye çağırmış. Bir veda çayı. Saat altıda otobüsü var.', 'cengiz_sakla'],
      ['cengiz', 'Halam sizden çok bahsediyor. Nazmi’nin çocuğu. Kırk yıldır öğrencilerinden böyle bahsederdi. Şimdi bir kuryeden. Bilmem, iyi mi kötü mü.'],
      [N, 'Zehra Abla’nın karanfilini Saadet Hanım’a uzatıyorsun. Saadet Hanım çiçeği alıp kokluyor. “Zehra mı verdi?” diyor. “Kırk yıl önce öğrencimdi. Fransızcası berbattı. Ama çiçekten anlardı.” Karanfili bir su bardağına koyuyor, masanın ortasına.'],
      [N, 'Pamuk Cengiz’in pantolonuna sürtünüyor. Cengiz pantolonuna bakıyor, kedi tüylerine. Bir şey demiyor ama yüzünde Ankara’nın bütün ciddiyeti.'],
      [N, 'Saadet Hanım çayını karıştırıyor. Kaşık bardağın kenarına çarpmıyor. Gözleri sende. Gardırobun kapısı yarı açık, içeride çarşafların arasında bir kadife kutu, bir zarf.'],
      [N, 'Cengiz saatine bakıyor. Altıya iki saat var. Otobüs bileti cebinde. Bir bakanlık, bir eş, iki çocuk, Ankara’da bekliyor.'],
      [N, 'Cengiz’in telefonu üç kere çalıyor. Üçünde de bakmadan reddediyor. Ankara bekleyebilir. Ama Ankara beklemeyi sevmez.'],
      ['cengiz', 'Halam iyi. Görüyorum, iyi. Ama komşu teyze telefonda bir şey anlattı, bir savcı falan. Halam inkâr ediyor. Siz ne biliyorsunuz? Doğrudan sorayım. Ben bürokratım, dolambaçtan hoşlanmam.']],
      ipucu: 'Bir yeğen, bir otobüs bileti ve bir hala. Söylediğin şey Cengiz’i bu şehirde tutabilir ya da Ankara’ya rahat yollayabilir; Saadet Hanım ise ikisini de duyacak.',
      choices: [
        { t: 'Volkan’ın kanalının ekran görüntülerini Cengiz’e göster. Hepsini.', to: 'g3', set: 'cengiz_kal', guven: { saadet: -1, anne: +1 }, adim: 'k7_yan.cengiz' },
        { t: '“Halanız iyi. Ben buradayım. Siz gidin.”', to: 'g3', set: 'cengiz_git', guven: { saadet: +1 }, adim: 'k7_yan.cengiz' },
        { t: 'Saadet Hanım’a dön. “Siz anlatın. Ben bir şey demeyeceğim.”', to: 'g3', set: 'cengiz_saadet', guven: { saadet: +2 }, adim: 'k7_yan.cengiz' }] },

    g3: { set: 'kafe', on: ['nazmi', 'tuba', 'cemo'], lines: [
      [N, 'Cengiz ekranı kaydırıyor. Bir. İki. On iki. Yüzü değişiyor. Şube müdürü gidiyor, bir yeğen kalıyor. Halasına dönüyor. “Hala” diyor. Saadet Hanım ayağa kalkıp mutfağa gidiyor. Cengiz bileti cebinden çıkarıp yırtıyor.', 'cengiz_kal'],
      [N, 'Cengiz rahatlıyor. Omuzları iniyor. “İyi” diyor. “Halam iyi.” Saadet Hanım sana bakıyor. Teşekkür mü, suçlama mı, bilmiyorsun. Cengiz saat altıda gidiyor. Kapıda halasını öpüyor. Gardırobun kapısı kapanıyor.', 'cengiz_git'],
      [N, 'Saadet Hanım çay bardağını bırakıyor. Uzun bir sessizlik. Sonra konuşuyor. Bir ders anlatır gibi. Başı, ortası, sonu. Savcı, banka, şifre, gardırop. Cengiz hiç sözünü kesmiyor. Sonunda halasının ellerini tutuyor. “Hala” diyor. “Neden bana söylemedin?” Saadet Hanım: “Utandım.”', 'cengiz_saadet'],
      [N, 'Cengiz otobüsünü iptal ediyor. Bir hafta izin alacağını söylüyor. Saadet Hanım bunu duyunca ağlıyor, sonra kızıyor, “Bakanlık ne olacak” diyor. Bakanlık bir hafta idare eder. Hala etmez.', 'cengiz_saadet'],
      [N, 'Pazartesi sabahı, dokuz. Lezzet Durağı. Mutfakta bir değişiklik var. Kapının yanındaki duvara bir harita asılmış. Cemo’nun elle çizdiği Kurtuluş haritası, büyütülmüş, renkli kalemlerle.'],
      [N, 'Haritanın üstünde iğneler. Kırmızı iğneler lokantalar: Lezzet Durağı, Bozkurt’taki pideci, Ergenekon’daki köfteci, bir börekçi, bir mantıcı, bir çorbacı. Altı lokanta. Yeşil iğneler kuryeler: Cemo, iki eski Kapıda kuryesi, bir de Bangladeşli genç, Rahim.'],
      ['cemo', 'Kardeşim, bir hafta oldu. Altı lokanta. Dört motor. Komisyon yok. Lokanta kuryeye direkt ödüyor. Müşteri telefonla söylüyor. Teyzeler, amcalar, emekliler. Kimse uygulama indirmiyor.', 'koop_evet'],
      ['cemo', 'Kardeşim, sen “uygulamasız dönmez” demiştin. Döndü. Bir haftada altı lokanta. Ama haklıydın da. Kâğıt yetmiyor. Siparişler karışıyor. Dün iki kişiye aynı pideyi götürdük.', 'koop_suphe'],
      ['tuba', 'Logoyu da ben yaptım. Kanatlı kristal küre. Herkes beğendi. Dayım hariç.', 'koop_tuba'],
      ['nazmi', 'Beğenmedim demedim. Küre fazla. Kanat yeter.'],
      [N, 'Telefon durmadan çalıyor. Lokantanın eski telefonu, kablolu, duvarda. Tuba açıyor, not alıyor, bir kâğıda yazıyor, kâğıdı bir mandala takıyor. Mandallar iple asılı, mutfağın bir ucundan öbürüne. Çamaşır gibi siparişler.'],
      ['cemo', 'Sorun şu. Kim hangi siparişi alacak, kim nereye gidecek, kimse bilmiyor. Bir merkez lazım. Bir santral. Biri telefonun başında oturacak, haritaya bakacak, siparişi en yakın motora verecek. Algoritma gibi. Ama insan.'],
      [N, 'Cemo sana bakıyor. Alçılı koluna. Masanın üstündeki eski telefona. Haritaya. Sonra yine sana.'],
      ['cemo', 'Altı hafta motor süremezsin. Ama bir kolla telefon tutulur. Bir de kafa. Kafan sağlam. Mühendis kafası.']],
      ipucu: 'Bir harita, bir telefon, bir ip dolusu mandal. Bir insan algoritma olabilir mi? Cevabın bu mutfağın geleceğini de, senin baharını da etkiler.',
      choices: [
        { t: '“Tamam. Santral benim. Altı hafta. Sonra bakarız.”', to: 'g3b', set: 'santral_evet', guven: { cemo: +2 }, adim: 'k7_halka.santral' },
        { t: '“Abi ben baharda okula döneceğim. Bunu kurayım ama başında oturamam.”', to: 'g3b', set: 'santral_hayir', guven: { anne: +1 }, adim: 'k7_halka.santral' },
        { t: '“Kâğıt yetmez. Bir tablo yapalım, sonra basit bir uygulama. Kodunu ben yazarım.”', to: 'g3b', set: 'santral_kod', guven: { cemo: +1, anne: +1 }, adim: 'k7_halka.santral' }] },

    g3b: { set: 'kafe', on: ['nazmi', 'tuba', 'saadet'], lines: [
      [N, 'Cemo seni kucaklıyor. Alçıya dikkat ederek. Tuba hemen bir sandalyeyi telefonun yanına çekiyor. “Santral sandalyesi” diyor. Nazmi Usta sandalyeye bir minder koyuyor. Bu mutfakta bir terfi böyle olur.', 'santral_evet'],
      [N, 'Cemo başını sallıyor. “Haklısın” diyor. “Okul önce.” Ama bir kâğıda bir şey çiziyor. Bir masa, bir telefon, bir sandalye, sandalyenin üstünde bir soru işareti. “Sen kur. Biz otururuz.”', 'santral_hayir'],
      [N, 'Cemo sana bakıyor. “Uygulama mı? Biz de mi?” diyor. Sesinde bir korku var. Sonra Nazmi Usta’ya bakıyor. Nazmi Usta “Kapıda gibi olmasın” diyor. “Kurye çorbası olsun içinde.” Gülüyorsunuz. Ama bir tabloyu o gece açıyorsun.', 'santral_kod'],
      [N, 'Öğlene doğru kablolu telefon yine çalıyor. Tuba açıyor. Yüzü değişiyor. Ahizeyi kapatıp sana fısıldıyor: “Saadet Hoca! Sipariş vermiyor. Seni istiyor.”'],
      [N, 'Ahizeyi alıyorsun. Saadet Hanım’ın sesi. Büyük harflerle konuşan bir ses. “EVLADIM” diyor, sonra sesini düzeltiyor. “Evladım. Bugün lokantaya geleceğim. On yıldır gelmedim. Rauf’tan sonra gelmedim. Bugün geleceğim.”'],
      [N, 'Nazmi Usta bunu duyunca kepçeyi bırakıyor. Dolabın en üst rafından bir tabak indiriyor. Eski, kenarı çiçekli, bir tane. “İki kişiye bir tabak” diyor. “Rauf Bey’in tabağı.” Tabağı yıkıyor. Kurulamıyor. Elleri titriyor.'],
      [N, 'Saat bir. Saadet Hanım kapıdan giriyor. Lacivert elbise, gümüş saçlar toplanmış, gözlüğü boynunda. Kolunda Cengiz, ya da bastonu, ya da hiçbir şey. Mutfak susuyor. Hamza musluğu kapatıyor.'],
      [N, 'Saadet Hanım pencere kenarındaki masaya oturuyor. Otuz yıl önce oturduğu masa. Nazmi Usta önüne çiçekli tabağı koyuyor. Kuru fasulye. Pilav. Bir kaşık. Bir kaşık daha, karşıya.'],
      ['saadet', 'Nazmi. Sen bu tabağı saklamışsın.'],
      ['nazmi', 'Sakladım Hocam. Sevgi bölünmez dedi Rauf Bey. Ben de tabağı bölmedim.'],
      [N, 'Saadet Hanım tabağa bakıyor. Sonra karşıdaki boş kaşığa. Sonra sana. Elini uzatıp seni çağırıyor. Karşısına oturuyorsun. Boş kaşığın önüne. Bir tabak, iki kişi. Kuru fasulye soğuyor. Kimse acele etmiyor.'],
      [N, 'Yemekten sonra Saadet Hanım bir şey söylüyor, alçak sesle, Fransızca. Sonra çeviriyor: “Korkunun çaresi, onu söylemektir.” Bunu kim söylemiş, bilmiyorsun. Belki Saadet Hanım uydurdu. Ama kalkıp seninle karakola gelmeyi kabul ediyor. Yarın değil. Ama yakında.']],
      next: 'g4' },

    g4: { set: 'resmi_daire', on: ['hulya', 'volkan?volkan_birlikte'], lines: [
      [N, 'Öğleden sonra üç. Şişli. Bir karakol. Dolandırıcılık bürosu, ikinci kat. Nazmi Usta’nın elinden bir termos çorba, senin elinde. Kapının üstünde: “Hülya Aydın, Komiser Yardımcısı.”'],
      [N, 'Volkan yanında. Kırmızı ceket yok bugün. Düz, gri bir mont giymiş. Bir şeyi çıkarmış gibi. Elleri cebinde değil, dizlerinin üstünde.', 'volkan_birlikte'],
      [N, 'Volkan gelmedi. Bekleyecekti. Bekliyor. Ama ekran görüntüleri senin telefonunda.', 'volkan_bekle'],
      [N, 'Sabahki mesajları aklında. Volkan yazarken titremiyordu. Bekleyen bir adam için iyi işaret.', 'g7_volkan_sakin'],
      [N, 'Sabahki mesajlarında Volkan iki kere “Ordu” yazdı, iki kere sildi. Kaçmayı düşünen biri böyle yazar.', 'g7_volkan_korku'],
      [N, 'Volkan gelmedi. Esra’ya söylemiş. Esra bir gece ağlamış, bir sabah konuşmuş. “Polise gitsin” demiş. “Ama bugün değil, doktor kontrolü var.” Ekran görüntüleri senin telefonunda.', 'volkan_esra'],
      [N, 'Hülya Komiser kırk beşlerinde. Kısa saç, kalın çerçeveli gözlük, masasında üç dosya yığını ve bir kaktüs. Kaktüsün üstüne bir yapışkan not yapıştırılmış: “Sulama.” Altında başka bir el yazısı: “Sulandı.” Altında: “Fazla sulama.”'],
      ['hulya', 'Nazmi’nin çorbası mı o? Ver. Otur. Kolun ne oldu? Kurye misin? Kurye kılığında dolandırıcılar mı? Hepsini biliyorum. Bu ay on yedinci dosya.'],
      [N, 'Hülya Komiser termosun kapağını açmadan kokluyor. “Limonsuz” diyor. Nazmi Usta’nın sözünü ettiği çorba müşterisi buymuş.', 'g5_usta_ikna'],
      [N, 'Koridorda bir bankta iki yaşlı kadın oturuyor. Biri elinde bir dosya, öbürü bir mendil. Birinin oğlu aranmış, “kaza yaptı” denmiş. Öbürünün kendisi aranmış, “savcıyım” denmiş. İkisi de konuşmuyor. İkisi de aynı yere bakıyor.'],
      [N, 'Hülya Komiser kapıdan başını uzatıp onlara “Sıradaki siz misiniz teyzeler, beş dakika” diyor. Sonra sana dönüyor. “Bu ay on yedi dediysem, on yedi kadın. Bir kadın daha olmasın diye çalışıyoruz. Olmuyor. Her gün bir kadın daha.”'],
      [N, 'Hülya Komiser çorbayı bir dikişte içiyor. Sonra dinliyor. Sen anlatıyorsun. Saadet Hanım, savcı, banka, gardırop. Ekran görüntülerini gösteriyorsun. On iki tane.'],
      [N, 'Hülya Komiser ekranı kaydırırken kaşları kalkıyor. Bir şey not alıyor. “Gri araç” diyor. “Feriköy Mezarlığı. Bunu biliyorum. Üç dosyada geçiyor. Hep o araç, hep o mezarlık. Plakası hep sahte.”']],
      next: 'g7kanit' },

    g4b: { set: 'resmi_daire', on: ['hulya', 'volkan?volkan_birlikte'], lines: [
      ['hulya', 'Bak. Kurye benim için bir halka. Ben zincirin başını istiyorum. Telefondaki kibar sesi. Gri aracın sürücüsünü. Bunun için kontrollü teslimat lazım. Bilir misin ne demek?'],
      [N, 'Bilmiyorsun. Hülya Komiser anlatıyor. Kurban her şeyi normal yapar. Görevli gelir. Paket teslim edilir. Ama paketin içinde para değil, işaretli kâğıt. Polis izler. Paket gri araca gider. Gri araç başka bir yere. O yer zincirin başı.'],
      ['hulya', 'Bunun için üç şey lazım. Bir: mağdur. Saadet Hanım kabul edecek, ifade verecek, bizimle çalışacak. İki: kurye. Volkan, ya da kanala yeni giren biri. Üç: kanıt. Telefondaki sesin kaydı. Savcıyım diyen adamın sesi.'],
      [N, 'Hülya Komiser kaktüse bakıyor. “Bunu bana kızım verdi” diyor. “Anne, sen her şeyi öldürürsün, bunu öldüremezsin, dedi. Üç kere öldü. Dördüncüsü bu. Ekip sırayla suluyor. Çok suluyorlar. Ölecek.”'],
      ['hulya', 'Dolandırıcılar da böyle. Bir tanesini yakalarsın, bir başkası çıkar. Ama bazen kökü bulursun. Kökü bulunca saksı boşalır.'],
      [N, 'Hülya Komiser parmaklarını sayıyor. Üç parmak. Kaktüs arkasında, sulanmış.']],
      ipucu: 'Bir kontrollü teslimatın üç ayağı var. Hangisini önce sağlam basacağını seçeceksin; Hülya Komiser hepsini bekliyor, ama birinden başlayacak.',
      choices: [
        { t: '“Saadet Hanım’ı ben getiririm. İkna ederim.”', to: 'g5', set: 'hulya_saadet', guven: { saadet: +1 } },
        { t: '“Volkan’ı ben getiririm. İfade verir. Kanalda kalır.”', to: 'g5', set: 'hulya_volkan', guven: { cemo: +1 } },
        { t: '“Kayıt. Telefondaki sesi ben kaydettiririm. Bir arkadaşım ses mühendisi.”', to: 'g5', set: 'hulya_delil', guven: { mert: +1 } }] },

    g5: { set: 'kafe', on: ['cemo', 'ali', 'tuba', 'nazmi'], lines: [
      [N, 'Hülya Komiser başını sallıyor. “Yaşlılar polise güvenmez” diyor. “Ama kuryesine güveniyor. Garip zamanlar.” Bir kartvizit uzatıyor. “Getir. Çarşambaya kadar.”', 'hulya_saadet'],
      [N, 'Hülya Komiser başını sallıyor. “Kurye kanalda kalırsa çok iyi” diyor. “Ama korkarsa kaçar. Korkan kurye en tehlikeli kuryedir. Ona söyle, bebeğini düşünsün. Bebeği için doğruyu yapsın.”', 'hulya_volkan'],
      [N, 'Hülya Komiser kaşını kaldırıyor. “Ses mühendisi” diyor. “Bizim teknik ekip üç hafta sonraya randevu veriyor. Arkadaşın yarın yapabilir mi? Mahkemede geçerli olması için bizim cihazla da paralel kayıt alırız.”', 'hulya_delil'],
      [N, 'Ve Hülya Komiser bir şey daha söylüyor, sen kalkarken: “Telefonda numarayı gördüm dedin mi? Sıfır sekiz yüz elli. Son dört dört, dört, bir, yedi. Bu numarayı biliyorum. Kapatılmış bir hat. Ama başka dosyada da var. Aferin. Hafızan iyi.”', 'numara_gordu'],
      [N, 'Karakoldan çıkarken merdivende o iki yaşlı kadın hâlâ oturuyor. Biri sana bakıyor, alçına. “Sen de mi dolandırıldın evladım?” diyor. Hayır diyorsun. “Ben kuryeyim.” Kadın başını sallıyor. “Kurye” diyor. “Benim kapıma da bir kurye gelmişti.” Sonra susuyor.'],
      [N, 'Telefonuna Hülya Komiser’den tek satır düşüyor: “Not iyi. Şimdi kadını getir.”', 'g7_hulya_ikna'],
      [N, 'Telefonuna Hülya Komiser’den tek satır düşüyor: “Ekran yetmez. Kadının kendisi lazım.”', 'g7_hulya_suphe'],
      [N, 'Pazartesi akşamı. Lezzet Durağı kapanmış ama mutfak dolu. Yirmi kurye. Taburelerde, tezgâhın kenarında, soğuk hava deposunun önünde. Cuma eylemine dört gün var.'],
      [N, 'Ali Sivas’tan yine gelmiş. Alçısı çıkmış. Kolunu sallıyor, “bak, kaynadı” diyor. Senin alçına dokunuyor. “Seninki de kaynar.”'],
      ['cemo', 'Kardeşlerim. Kapıda bugün bir duyuru yaptı. Okuyorum.'],
      [N, 'Cemo telefonunu kaldırıyor. Kapıda’nın resmi e-postası. Kurye ortaklarının hepsine gitmiş.'],
      ['cemo', '“Değerli kurye ortaklarımız. Cuma akşamı saat yirmi ile yirmi iki arasında platformumuzda olağanüstü yoğunluk bekliyoruz. Bu saatlerde her teslimata üç kat bonus! Ayrıca bu saatlerde çevrimdışı olan ortaklarımızın hesapları topluluk kurallarımız gereği değerlendirmeye alınacaktır.”'],
      [N, 'Mutfakta bir uğultu. Üç kat bonus. Bir de tehdit. Aynı e-postada, aynı paragrafta. Kapıcık iki eliyle iki ayrı şey tutuyor: bir para kesesi, bir sopa.'],
      ['ali', 'Üç kat! Bazıları dönecek abi. Ben tanıyorum. Üç kat duyan döner.'],
      ['tuba', 'Biz de üç kat çorba veririz. Kurye çorbası. Cuma akşamı herkes bedava. Dayım söz verdi. Değil mi dayı?'],
      ['nazmi', 'Ben söz vermedim. Ama veriyorum.'],
      [N, 'Rahim, Bangladeşli genç, elini kaldırıyor. Türkçesi kırık ama net. “Ben üç kat istemem” diyor. “Ben bir kat istiyorum. Ama sigortalı bir kat.” Mutfak bir an susuyor, sonra yirmi kişi birden alkışlıyor. Rahim kızarıyor.'],
      [N, 'Ali Rahim’in omzuna vuruyor. “Sözcü o olsun” diyor. Rahim “Hayır hayır” diyor, “Türkçe kötü.” Cemo “Senin Türkçen Burak’ınkinden iyi” diyor. “Burak yarım İngilizce konuşur.” Kahkahalar.'],
      [N, 'Kahkahalar. Sonra Cemo ciddileşiyor. Sana bakıyor. Bütün mutfak sana bakıyor.'],
      [N, 'İskelede sözcü olmayı kabul etmiştin. Cuma akşamı bir kamera varsa, karşısında sen olacaksın. Alçılı kolunla.', 'sozcu_evet'],
      [N, 'Sözcü Ali olacaktı. Ali şimdi alçısız koluyla sana dönüyor. “Sen de yanımda dur” diyor. “Benim kolum iyileşti. Seninki hikâye.”', 'sozcu_ali'],
      [N, 'Sözcü olmayı reddetmiştin. Cemo bunu hiç anmadı. Ama şimdi yine soruyor, gözleriyle.', 'sozcu_hayir'],
      [N, 'Tuba bir kâğıda bir şey çiziyor: bir telefon, üstünde bir çarpı. Altına yazıyor: “Uygulamayı kapat, kapıyı aç.” Kimse ne demek istediğini tam anlamıyor ama herkes beğeniyor. Cemo kâğıdı alıp duvara asıyor. Slogan bulundu.']],
      next: 'g7sira' },

    g5b: { set: 'kafe', on: ['cemo', 'ali', 'tuba', 'nazmi'], lines: [
      [N, 'Cemo kâğıdı çevirip planın altına bir çizgi çekiyor. Çizgi dümdüz.', 'g7_plan_tam'],
      [N, 'Planın kâğıdında iki ok birbirine giriyor. Cemo kâğıdı katlayıp cebine koyuyor. “Sonra” diyor.', 'g7_plan_yok'],
      ['cemo', 'Cuma için üç iş var. Biri konuşacak. Biri organize edecek, kim nerede, hangi meydanda. Biri de evde duracak, çünkü Burak’ın listesinde adı var ve onu korumamız lazım. Sen hangisisin?']],
      ipucu: 'Cuma akşamı üç kat bonus ve bir tehdit aynı ekranda olacak. Hangi rolü alırsan Burak’ın haritasındaki noktan ona göre renk değiştirir.',
      choices: [
        { t: '“Ben konuşurum. Alçıyla. Kapıcık’ın bandajı benim kolumda.”', to: 'g6', set: 'eylem_konus', guven: { cemo: +2, puan: -2 } },
        { t: '“Ben organize ederim. Santralden. Kim nerede, ben bilirim.”', to: 'g6', set: 'eylem_lojistik', guven: { cemo: +1, puan: -1 } },
        { t: '“Ben evde dururum. Annem bir işini kaybetti. Ben ikincisini kaybettirmem.”', to: 'g6', set: 'eylem_geri', guven: { anne: +1, puan: +1 } }] },

    // Mini oyun (kanıt): Hülya Komiser mağdurun evinden bir şey istiyor.
    g7kanit: { set: 'resmi_daire', on: ['hulya'], lines: [
      ['hulya', 'Ekran güzel. Ama ekran bir kuryenin telefonu. Bana o kadının evinden bir şey göster. Kandığını gösteren.'],
      [N, 'Hülya Komiser termosu kenara itiyor, avucunu masaya açıyor. Bekliyor.']],
      ipucu: 'Hülya Komiser kuryeyi değil mağduru soruyor. Saadet Hanım’ın evinde ne gördün, bugün öğlen ne söyledi?',
      oyun: { tur: 'kanit', kim: 'hulya', soru: 'Hülya Komiser’e ne gösteriyorsun?', esyalar: [
        { id: 'not', delil: 'dolap_notu', sonuc: 'dogru', tepki: 'Hülya Komiser notu sesli okuyor. “Şifre Ankara.” Gözlüğünü çıkarıyor. “Kendi eliyle yazmış. İyi.”' },
        { id: 'zarf', delil: 'zarf', sonuc: 'dogru', tepki: 'Hülya Komiser banka saatini not ediyor. “Memur üç kere sormuş. Memuru da çağırırız.”' },
        { id: 'soz', ad: 'Saadet Hanım’ın sözü', t: 'Bugün öğlen, çiçekli tabağın başında: “Korkunun çaresi, onu söylemektir.” Karakola gelecek.', sonuc: 'dogru', tepki: 'Hülya Komiser başını sallıyor. “Kendi geliyorsa yarısı bitti. Gerisi benim.”' },
        { id: 'sms', delil: 'sms', sonuc: 'yanlis', tepki: 'Hülya Komiser ekrana bakmıyor bile. “Bu mesajdan bu ay bin tane geldi. Bütün teyzelere.”' },
        { id: 'termos', ad: 'Çorba termosu', t: 'Nazmi Usta’nın. Boş.', sonuc: 'komik', tepki: 'Hülya Komiser termosu çalkalıyor. “Bunu da tutanağa yazarım. Boş termos. Şüpheli.”' }] },
      choices: [
        { t: 'Hülya Komiser’i ikna ettin.', to: 'g7kanit_iyi', sonuc: 'dogru', set: 'g7_hulya_ikna', adim: 'k7_halka.hulya' },
        { t: 'Hülya Komiser bir şey yazmadı.', to: 'g7kanit_kotu', set: 'g7_hulya_suphe' }] },

    g7kanit_iyi: { set: 'resmi_daire', on: ['hulya'], lines: [
      [N, 'Hülya Komiser kaktüsün yanındaki dosyayı açıyor, yeni bir sayfaya Saadet Hanım’ın adını yazıyor. Harfler büyük.']],
      next: 'g4b' },

    g7kanit_kotu: { set: 'resmi_daire', on: ['hulya'], lines: [
      [N, 'Hülya Komiser kalemi kapatıyor. Kaktüse bakıyor, sana değil. Bir komiserin kaktüse bakması iyiye işaret değil.']],
      next: 'g4b' },

    // Mini oyun (sıra): Cemo’nun kurallarıyla cuma akşamının sırası.
    g7sira: { set: 'kafe', on: ['cemo', 'tuba', 'nazmi'], lines: [
      ['cemo', 'Kurallar şu. Lokantalar önceden bilecek, sipariş sekizden önce kapanacak. Sekizde herkes kapatır, onda açar.'],
      ['tuba', 'Çorba kapattıktan sonra. Aç kurye kalabalıkta kavga çıkarır.'],
      ['nazmi', 'Kamera da çorbadan sonra. Aç adam kameraya konuşmaz, homurdanır.']],
      ipucu: 'Önce lokantalar, sonra karanlık ekranlar. Çorba kapattıktan sonra, kamera çorbadan sonra. Saat on en son.',
      oyun: { tur: 'sira', soru: 'Cuma akşamını Cemo’nun kurallarıyla sırala.', hata: 2,
        kartlar: ['Lokantalara haber, siparişler sekizden önce', 'Saat sekiz: ekranlar kararır', 'Nazmi Usta’nın kurye çorbası dağıtılır', 'Kamera gelir, sözcü konuşur', 'Saat on: uygulamalar açılır'],
        sonucMetni: { dogru: 'Beş satır. Cemo kâğıdı Tuba’nın sloganının altına asıyor.', yanlis: 'Kamera çorbadan önceye kaçtı. Nazmi Usta kepçeyi masaya vuruyor.' } },
      choices: [
        { t: 'Cuma akşamı sırayla kâğıtta.', to: 'g5b', sonuc: 'dogru', set: 'g7_plan_tam', adim: 'k7_halka.plan' },
        { t: 'Plan karıştı.', to: 'g5b', set: 'g7_plan_yok' }] },

    g6: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Mutfak alkışlıyor. Ali “Kolumu ben, alçını sen” diyor. Cemo bir şey demiyor, sadece kaskını çıkarıp içini gösteriyor. Hakan. Yavaş git. Altına başka bir şey eklemiş: “Yalnız gitme.”', 'eylem_konus'],
      [N, 'Cemo haritayı duvardan söküp sana veriyor. “Santral” diyor. “Cuma akşamı da santral. Kim hangi köşede, kim hangi meydanda. Sen bilirsin.”', 'eylem_lojistik'],
      [N, 'Kimse itiraz etmiyor. Cemo omzuna vuruyor. “Doğru” diyor. “Annen önce gelir.” Ama Ali’nin yüzünde bir şey kırılıyor. Küçük, ama kırılıyor.', 'eylem_geri'],
      [N, 'Gece on. Feriköy. Annen salonda, dikiş makinesinin başında. Yirmi yıldır dolapta duran makine. Bugün çıkarmış.'],
      [N, 'Telefonda Cemo’nun attığı fotoğraf: plan kâğıdı, mutfak duvarında, Tuba’nın sloganının altında. Beş satır.', 'g7_plan_tam'],
      [N, 'Annen bir şey dikiyor. Ne olduğunu sorduğunda “Görürsün” diyor. Makinenin tıkırtısı odayı dolduruyor. Çocukken bu sesle uyurdun.'],
      [N, 'Annen baharda okula dönmeni istiyordu. Sen de söz verdin. Makine tıkırdarken annen bir defter açıyor, bir hesap yapıyor. Dikiş siparişleri. Mahalleden. Paça, fermuar, bir gelinlik.', 'okul_don'],
      [N, 'Sen “başka türlü çalışmak” istediğini söylemiştin. Annen o gece hiç uyumamış, sabah Nazmi Usta’yı aramış. Mahallenin kuryesi ne kazanır, diye sormuş. Usta da anlatmış.', 'okul_calis'],
      [N, 'Sen bilmiyorum demiştin. Annen de makineyi çıkarmış. Bilmemek iyi bir başlangıç, demişti. Kendisi de bir şey başlatıyor şimdi.', 'okul_bilmiyorum'],
      [N, 'Makine duruyor. Annen bir iplik koparıyor, dişleriyle. Yirmi yıl önce de böyle yapardı. Sana bakıyor. “Karakola gitmişsin” diyor. Nereden bildiğini sormuyorsun. Nazmi Usta söylemiştir. Ya da Tuba. Ya da mahallenin kanalizasyonu.'],
      ['anne', 'Hülya Komiser’i tanırım. Hastaneye geldiği oldu, bir kadını getirmişti. Sert kadın. Ama kadını kucağına alıp taşıdı merdivenden. Asansör bozuktu. İyi biri.'],
      [N, 'Telefonun titriyor. İki mesaj. Biri Mert’ten: “Hülya Komiser’le konuştum, telefonda. Bana kayıt cihazını anlattı. Yarın gece hazırım. Ama bu gece müsaitim. Bir şarkı kaydettim. Kimseye dinletmedim.”'],
      [N, 'Biri Selin’den: “Yağmur artık kocaman. Annene getirmek istiyorum. Duydum ki annen kedi sever. Tuba söyledi. Tuba her şeyi söylüyor.”'],
      [N, 'Annen makinenin başından sana bakıyor. “Kim o” diyor. Sonra kendi sorusuna gülüyor. “Kimse kim. Çağır. Evimiz küçük ama kapımız var.”'],
      [N, 'Pencereden aşağı bakıyorsun. Sokakta bir kurye geçiyor, turuncu çantalı. Kapıda. Cuma akşamı onun telefonu da yanacak mı, sönecek mi? Üç kat bonus mu, bir kat sigorta mı?'],
      [N, 'Makine yeniden tıkırdıyor. Kapı orada. Bir de akşam.']],
      ipucu: 'Bir şarkı, bir kedi, bir dikiş makinesi. Bu akşamı kiminle geçirirsen, cuma gecesi sokakta kimin aklına geleceğini de seçmiş olursun.',
      choices: [
        { t: 'Mert’e yaz: “Gel. Şarkıyı da getir.”', to: 'g7m', set: 'aksam_mert', guven: { mert: +1 }, adim: 'k7_yan.aksam' },
        { t: 'Selin’e yaz: “Gel. Yağmur’u da getir.”', to: 'g7s', set: 'aksam_selin', guven: { selin: +1 }, adim: 'k7_yan.aksam' },
        { t: 'İkisine de “Yarın” yaz. Bu akşam annenin yanında otur.', to: 'g8', set: 'aksam_anne', guven: { anne: +2 }, adim: 'k7_yan.aksam' }] },

    g7m: { set: 'ev', mood: 'gece', on: ['mert', 'anne'], lines: [
      [N, 'Mert yarım saat sonra geliyor. Elinde bir kutu, kutunun içinde bir mikrofon, kulaklıklar, kablolar. Bir de limon. Annene uzatıyor. Annen gülüyor. “Bağışıklık” diyor. Mert “Bağışıklık” diye tekrarlıyor, kızararak.'],
      [N, 'Annen makinenin başına geri dönüyor, sizi salonda bırakıyor. Ama makine tıkırdamıyor. Annen dikiyor gibi yapıyor, kulağı salonda.'],
      [N, 'Mert kulaklıkları sana takıyor. Alçılı kolun yüzünden yardım ediyor. Parmakları kulaklarına değiyor. Bir saniye. Ölçülebilir bir süre.'],
      [N, 'Şarkı başlıyor. Gitar değil, piyano değil. Sesler. Fıstık’ın motoru, yağmur, merdivende bir nefes, bir vapur düdüğü, Nazmi Usta’nın kepçesi tencereye üç kere, bir martı. Bir de bir gülüş. Senin gülüşün. Cihangir’de, gece ikide.'],
      ['mert', 'Adı “Siparişin Yolda.” Kötü bir isim. Biliyorum. Ama ilk aklıma gelen buydu. Bir de şu: ne zaman telefonuma bu bildirim gelse, kapıda sen olacakmışsın gibi hissediyorum. Olmasan bile.'],
      [N, 'Mert bunu söyleyip susuyor. Kulaklığın içinde şarkı bitiyor. Son ses bir kapı gıcırtısı. Mert’in kapısı. Yedinci kat.'],
      [N, 'Mutfaktan makine sesi gelmiyor. Annen dinliyor. Mert de biliyor annenin dinlediğini. İkisi de bilmiyormuş gibi yapıyor.']],
      ipucu: 'Mert sana kalbini bir ses dosyasına koyup verdi. Cevabın bir dosyaya sığmayabilir; ama bir şey söylemen lazım.',
      choices: [
        { t: 'Kulaklığı çıkar. Mert’in elini tut. “İyi bir isim.”', to: 'g8', set: 'mert_sarki', guven: { mert: +2 } },
        { t: '“Yarın geceki kayıt için de bir isim lazım. ‘Savcı Bey, Son Ses’ olsun.”', to: 'g8', set: 'mert_kayit_hazir', guven: { mert: +1, saadet: +1 } },
        { t: '“Mert, şu an kafamda bir yaşlı kadın, bir eylem, bir alçı var. Yer yok.”', to: 'g8', set: 'mert_yok', guven: { mert: -1 } }] },

    g7s: { set: 'ev', mood: 'gece', on: ['selin', 'anne'], lines: [
      [N, 'Selin kırk dakika sonra geliyor. Elinde bir taşıma çantası. Çantanın içinden iki göz bakıyor. Yağmur. Ya da Kapıcık. Ya da adı Selin’de kalan kedi. Büyümüş. Gözleri artık mavi değil, sarı.'],
      [N, 'Annen makinenin başından kalkıyor. Selin’e bakıyor. Sonra çantaya. Kedi çantadan çıkıp doğruca annenin terliğine gidiyor, kokluyor, sonra annenin dizine atlıyor.'],
      [N, 'Annen yirmi iki yıldır eve kedi sokmadı. Baban alerjikti. Şimdi bir kedi annenin dizinde. Annen elini kaldırıyor, bir an duruyor, sonra kedinin başını okşuyor. Kedi mırlıyor.'],
      ['selin', 'Teyze, bunun bir eve ihtiyacı var. Klinikte büyüyemez. Bu eve. Bu ev biraz sessiz, Tuba öyle dedi. Kedi sessiz evleri sever. Sonra sessiz bırakmaz.'],
      [N, 'Annen Selin’e bakıyor. Uzun uzun. Bir hasta bakıcının tarayıcısı. Uykusuzluk, kedi tüyü, yeşil önlüğün kolunda bir leke. Gece nöbetçisi. Annen tanıyor bu bakışı. Aynada görüyor her sabah.'],
      ['anne', 'Gece nöbeti mi? Kaç yıldır?'],
      ['selin', 'Üç yıl.'],
      ['anne', 'Ben yirmi. İyi dayanıyorsun. Ama göz altların kötü. Kahve değil, ıhlamur iç.'],
      [N, 'Selin gülüyor. Sonra sana bakıyor. Annen kediyi dizinden indirmiyor. Selin sana fısıldıyor: “Annen beni beğendi galiba. Kedi sayesinde. Kedi rüşvet.”']],
      ipucu: 'Bir kedi bu eve girdi; Selin de bir adım girdi. Onu nasıl karşılayacağın, kapının ne kadar açık kalacağını belirler.',
      choices: [
        { t: '“Kedi kalsın. Sen de biraz daha kal.”', to: 'g8', set: 'selin_yagmur_ev', guven: { selin: +2, anne: +1 } },
        { t: 'Annene dön: “Anne, Selin hasta bakıcılığı senden öğrensin, kedileri bana öğretsin.”', to: 'g8', set: 'selin_annene', guven: { selin: +1, anne: +1 } },
        { t: '“Selin, bu kedi bir söz gibi. Ben şu an söz veremem.”', to: 'g8', set: 'selin_yok', guven: { selin: -1 } }] },

    g8: { set: 'ev', mood: 'gece', on: ['anne?aksam_anne'], lines: [
      [N, 'Mert’in elini tutuyorsun. Mert hiçbir şey demiyor. Sonra kulaklığı yeniden takıyor, ama müzik yok. Sadece takıyor. “Bu anı kaydetmiyorum” diyor. “İlk defa bir şeyi kaydetmiyorum.”', 'mert_sarki'],
      [N, 'Mert gülüyor. “Savcı Bey, Son Ses” diyor. “Albüm adı gibi.” Sonra ciddileşiyor. Kabloları kutudan çıkarıyor, sana gösteriyor. “Telefona bunu takacağız. Kibar sesin her nefesini alacağız.”', 'mert_kayit_hazir'],
      [N, 'Mert başını sallıyor. “Anladım” diyor. “Yer açılınca haber ver.” Kulaklıkları toplayıp gidiyor. Kapıda annene “İyi geceler teyze” diyor. Annen “Limon için sağ ol” diyor. Kapı kapanıyor. Annen sana bakıyor. Bir şey demiyor.', 'mert_yok'],
      [N, 'Selin bir saat daha kalıyor. Annenle kedi mamaları üzerine konuşuyorlar, sonra nöbetler üzerine, sonra uykusuzluk üzerine. Sen aranızda oturuyorsun, alçılı kolunla, iki gece nöbetçisinin arasında.', 'selin_yagmur_ev'],
      [N, 'Annen “Olur” diyor. Selin önlüğünün cebinden bir kalem çıkarıyor, annenin defterine bir şey yazıyor: bir telefon numarası. “Gece klinik. Gece hastane. Komşuyuz sayılır.”', 'selin_annene'],
      [N, 'Selin bir süre susuyor. Sonra kediyi annenin dizinden alıyor. Kedi itiraz ediyor. Annen de. “Kalsın” diyor annen. Selin kediyi geri bırakıyor. “Kedi kalır” diyor. “Ben giderim.” Gidiyor. Annen kediye bakıyor, sonra sana.', 'selin_yok'],
      [N, 'Annenle ikiniz salonda oturuyorsunuz. Makine susmuş. Annen dikilen şeyi kaldırıp gösteriyor. Bir askı. Alçılı kolun için. Babanın eski gömleğinden. Lacivert, ince çizgili.', 'aksam_anne'],
      ['anne', 'Hastanenin askısı çirkin. Bu senin babanın cuma gömleğiydi. Camiye giderken giyerdi. Şimdi senin kolunu taşısın.', 'aksam_anne'],
      [N, 'Gece yarısı. Herkes gitti ya da uyudu. Sen odanda, tavana bakıyorsun. Telefonun titriyor. Volkan.'],
      [N, '“Kanaldan mesaj geldi. Yeni tarih. Gelecek salı. Saat on beş. Kurtuluş, sarı apartman, kat dört. Şifre Ankara. Bu sefer görevli ben değilim. Dediler ki sen o kuryeyi tanıyorsun, sen gitme. Yeni biri gidecek.”'],
      [N, '“Yeni biri.” Kanalda yeni biri var. Senin tanımadığın biri. Volkan’ın yerine. Zincire yeni bir halka takılmış.'],
      [N, 'Volkan’a yazıyorsun: “Yeni kurye kim?” Cevap hemen geliyor: “Bilmiyorum. Kanala dün biri katıldı. Profil resmi yok. Adı sadece bir harf: K.” K. Kibar. Kemal. Kim bilir.'],
      [N, 'Ekran görüntülerini Hülya Komiser’e yolluyorsun. Gece yarısı. Bir dakika sonra cevap geliyor: “Gördüm. Salı. Çok iyi. Şimdi uyu. Polisler de uyur bazen.” Hülya Komiser uyumuyor belli.'],
      [N, 'Bir dakika sonra bir mesaj daha: “Dosyana bir sayfa açtım. Başlığı: Kurye, gönüllü. Gönüllüler de uyur.”', 'k7_halka'],
      [N, 'Sonra bir e-posta. Kapıda’dan. Burak imzalı. Konu satırı: “Kişisel bir not.”'],
      [N, '“Cuma akşamı yirmi ile yirmi iki arasında çevrimdışı olursan hesabın kapanır. Bunu biliyorsun. Ama sana son bir kapı açıyorum. Cuma akşamı saat yedide ofise gel. Kimseye söyleme. Kaptan teklifi değil bu sefer. Daha büyük bir şey. B.”']],
      son: true,
      gelecek: 'Gelecek bölüm: Uygulamayı Kapat. Cuma akşamı saat sekiz. Beş yüz kurye, üç kat bonus ve kapanmayı bekleyen bir uygulama. Saat yedide Maslak’ta seni bekleyen bir kapı. Ve kanalda adını bilmediğin yeni bir kurye.' }
  }
};
