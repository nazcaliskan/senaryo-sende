import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 6: "Gece Kuşu"
// Kanon: docs/EKMEK_KANON.md
// Mekânlar: ev/safak (cumartesi sabahı), kafe (Beşiktaş’ta bir kahveci, Doruk), sokak/gece (stüdyonun önü), gazino_ust/gece (kulis),
//   gazino/disko (Gece Kuşu canlı yayını), gazino_ust/gergin (yayın sonrası kulis), sokak/gece (stüdyo çıkışı, Sevim Teyze),
//   vapur/gece (son vapur), iskele/gece (Beşiktaş).
// KARAKTERLER: anne, doruk, tuna, mujgan (mesajla), gamze (telefonla).
// Okunan önceki bayraklar: izin_*, doruk_*, sozlesme_*, mujgan_*, itiraz_*, gamze_*, delil_basvuru, anne_*.
// Bu bölümün bayrakları:
//   uyar_doruk / uyar_yok                Doruk’a “kurgu” tuzağını anlatmak
//   canli_dogru / canli_kurgu / canli_doruk   canlı yayındaki cevap (9, 10. bölüm; canli_kurgu karanlık yolun parçası)
//   halay_yardim / halay_gec             Sevim Teyze (9. bölümde festivalde geri döner)
//   vapur_el / vapur_dur                 son vapurda Doruk
//   takim_kisa / takim_bol               Terzi Rıza Usta’da babanın paçası (sahnede görünür)
// Ek sahneler (Aralık 2026): terzi (f0b-f0c), sanatçı girişinde sahte ‘sen’ (f2c), mikrofon ve guruldayan karın (f3c), reklam arasında Cem Yalaz (f4r), Kadıköy turnikesi ve simitçi (f6c).

export const cast = {};

export const bolum6 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk; görev e6_canli, yan e6_yan. f6 süreli karar (varsayılan halay_gec).
  //   f0c -> g6sohbet (sohbet): Gamze fırından, “bu akşam radyoyu değil televizyonu açacağız” -> g6_gamze_izler / g6_gamze_kus (f6’da anılır) -> f1
  //   f2c -> g6ara (ara): kuliste Tuna gelmeden; masada yayın akışı (“Soru: Video kurgu mu? Cevap: Tuna’dan”), sandalyede imzasız sözleşme ->
  //     g6_akis / g6_akis_yok (f4b’de anılır) -> f3
  //   f3c -> g6makyaj: makyaj odasında Doruk’un burnu, Tuna “planlı sürpriz” -> f4
  start: 'g6soguk',
  onceki: [
    ['Kat on dörtte kalemi masaya bıraktın: “Hayır.”', 'sozlesme_yok'],
    ['Sözleşmeyi kırk sekiz saat okumak için eve götürdün.', 'sozlesme_oku'],
    ['Kat on dörtte ekranın fotoğrafını çektin.', 'kanit_foto'],
    ['Marka itirazını annenle doldurdun. Annen tanık.', 'itiraz_anne'],
    ['Memur Bey delilini not aldı, altını çizdi.', 'g5_memur_not'],
    ['Kadraj Dışı yazdı: “Kesilmemiş kayıt bende. Doruk olmadan konuşalım.”']],
  gorevler: [
    { id: 'e6_canli', ad: 'Gece Kuşu', alt: 'Canlı yayın. Bir sunucu, bir soru, iki kamera. “Video kurgu mu?”',
      adimlar: [{ id: 'uyar', ad: 'Doruk’u tuzağa karşı uyar' }, { id: 'akis', ad: 'Kulisteki yayın akışını gör' }, { id: 'canli', ad: 'Canlı yayında doğruyu söyle' }, { id: 'halay', ad: 'Sevim Teyze’yi yolda bırakma' }], gerek: 3,
      odul: { set: 'e6_canli', guven: { doruk: +1 }, not: 'Doruk iskele kanalına bir video yükleyecek: on saniyelik siyah ekran. Altında: “Kurgu yok.”' } },
    { id: 'e6_yan', ad: 'Fırın izliyor', yan: true, alt: 'Hamdi Usta televizyon izlemez. Bu akşam izleyecek.',
      adimlar: [{ id: 'gamze', ad: 'Gamze’ye yayını haber ver' }, { id: 'vapur', ad: 'Son vapurda Doruk’un elini tut' }], gerek: 1,
      odul: { not: 'Hamdi Usta ertesi sabah tezgâha bir ekmek ayıracak. Ucu kopuk. “Televizyondaki çocuğa” diyecek.' } }],
  nodes: {
    g6soguk: { set: 'gazino', mood: 'disko', soguk: true, lines: [
      [N, 'Bir stüdyo. Masalarda seyirciler, tavanda ışıklar. Kırmızı bir lamba yanıyor: CANLI.'],
      [N, 'Sunucu mikrofonu önce sana uzatıyor. Sonra bir an yanındakine. Sonra yine sana.'],
      [N, '“Video kurgu mu?” Stüdyoda bir öksürük bile yok.'],
      [N, 'Bu sorudan önce bir terzi babanın pantolonunun paçasını tutturacak. Sabah, Beşiktaş.']],
      next: 'f0' },

    f0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 6 · Gece Kuşu', on: ['anne'], lines: [
      [N, 'Cumartesi. Sabah sekiz. Altı milyon iki yüz bin. Sayı artık yavaş artıyor. Bir tepeye varmış gibi. Ya da bir uçurumun kenarına.'],
      [N, 'Annen salonda, ütü masasının başında. Babanın eski lacivert takımını ütülüyor. Ceketin cebinden bir otobüs bileti çıkıyor, bin dokuz yüz doksan sekizden.'],
      ['anne', 'Gece Kuşu’na çıkıyorsun. Baban bu takımla nikâha gitti. Bir de bir mülakata. İkisinde de kazandı. Biri bendim, biri bir müdürlüktü. Ben daha iyiydim.'],
      [N, 'Gamze’den bir mesaj: “Gece yarısı internetten başvurduk. Hamdi Fırını, 1979, bizim adımıza. Babam e-devlet şifresini ilk kez kullandı. Üç kere yanlış girdi, bloke oldu, sonra açıldı.”', 'gamze_tescil'],
      [N, 'Gamze’den bir mesaj: “Babam bugün de fırında. Elinin titremesi geçmedi. Saklıyor. Bir hafta dedin. Altı gün kaldı.”', 'gamze_dayan'],
      [N, 'Gamze’den bir mesaj: “Pazartesi imzalayacağız. Babam konuşmuyor. Fırına inmiyor. Ucu’yu da yanına almış, salonda oturuyorlar.”', 'gamze_sat'],
      [N, 'Annen ütüyü bırakıyor. Takımı askıya asıyor. Askıyı sana uzatıyor. “Canlı yayında neye ‘evet’ deyip neye ‘hayır’ diyeceğini önceden bil” diyor. “Canlı yayın bir sınav gibidir. Silgi yoktur.”']],
      next: 'f0b' },

    f0b: { set: 'sokak', on: ['anne'], tepki: [{ satir: 3, secenekler: [{ t: 'İki kere mi bastı?', y: 1, ifade: 'kahkaha', cevap: 'İki. Üçüncüde ben bastım.' }, { t: '(paçaya bak)', y: 0 }, { t: 'Anne, terzi bekliyor.', y: -1, cevap: 'Beklesin. Ben kırk yıl bekledim.' }] }], lines: [
      [N, 'Saat on bir. Beşiktaş Çarşı. Terzi Rıza Usta’nın dükkânı, bir merdiven altı. Vitrinde soluk bir gelinlik, yanında bir polis üniforması. İkisi de yirmi yıldır sahibini bekliyor.'],
      [N, 'Babanın takımını giyiyorsun. Ceket omuzdan düşüyor. Paçalar yerde, iki parmak fazla. Aynada babasının elbisesini giymiş bir çocuk var.'],
      [N, 'Rıza Usta’nın ağzında on iki toplu iğne. Konuşuyor. İğneler de konuşuyor. “Şşu paçça kıssalır” diyor. Bir yılan gibi.'],
      ['anne', 'Kısaltmasın. O paça kırk yıl önce de yerdeydi. Baban nikâhta iki kere bastı, yine de evlendik.'],
      [N, 'Rıza Usta iğnelerin arasından gülüyor. Bir iğne düşüyor. Annen eğilip alıyor, iğnedenliğe takıyor. Kırk yıllık öğretmen refleksi. Yerde bir şey bırakılmaz.'],
      [N, 'Rıza Usta telefonunu gösteriyor. Ekranda sen, pijamayla. İğneleri bir anlığına çıkarıyor. “Bunu torunum gösterdi.” İğneler geri giriyor. “Ammma bu ceket o pijjamadan iyyi.”'],
      [N, 'Paçalar yerde. Rıza Usta tebeşiri havada bekliyor. Annen kollarını kavuşturmuş. Ne yapacaksın?']],
      ipucu: 'Babanın paçası, terzinin tebeşiri, annenin bakışı. Seçtiğin, bu gece ışıkların altında nasıl yürüyeceğini değiştirir.',
      choices: [
        { t: '“Kısaltın usta. Canlı yayında paçama basmayayım.”', to: 'f0c', set: 'takim_kisa' },
        { t: '“Kalsın. Babamınki gibi kalsın.”', to: 'f0c', set: 'takim_bol', guven: { anne: +1 } }] },

    f0c: { set: 'sokak', on: ['anne'], lines: [
      [N, 'Tebeşir paçada bir çizgi. Makine on dakika tıkırdıyor. Rıza Usta paçayı içine kıvırıyor, kesmiyor. “Kesmedim” diyor, iğnesiz. “Babanın paçası kesilmez. Yarın açarsın.”', 'takim_kisa'],
      [N, 'Rıza Usta tebeşiri kulağına takıyor. Paçaya bir kere vuruyor, toz kalkıyor. “Bol paça cesaret ister” diyor. “Baban da cesurdu. Bana bir pantolon borcuyla gitti ama cesurdu.” Annen gülüyor, sesli.', 'takim_bol'],
      [N, 'Para almıyor. Ellerini önlüğüne siliyor. “Bu gece bir selam söyle” diyor. “Rıza Usta de. Yirmi yıldır kimse benim adımı televizyonda söylemedi.”'],
      [N, 'Kapıdan çıkarken annen dönüp bakıyor. Vitrindeki gelinliğe. Bir saniye. Sonra koluna giriyor. “Yürü” diyor. “Doruk bekler. Bekleyen insan soğur. Çay gibi.”']],
      next: 'g6sohbet' },

    // Mini oyun (sohbet): terziden çıkınca Gamze yazıyor.
    g6sohbet: { set: 'sokak', lines: [
      [N, 'Terziden çıkarken telefonun titriyor. Gamze. Fırından. Arkada hamur makinesinin sesi.']],
      ipucu: 'Gamze bu akşamı fırında izlemek istiyor. Ona saati söylemek, Hamdi Usta’yı ekranın başına oturtmak demek.',
      oyun: { tur: 'sohbet', kim: 'gamze', soru: 'Gamze fırından yazıyor.', akis: [
        ['gamze', 'bu akşam televizyondaymışsın. herkes konuşuyor'],
        ['gamze', 'hamdi usta televizyon izlemez. ekmek kabarırken ekran bakılmaz der'],
        { secenek: [
          { t: 'Saat on bir buçuk. Açın. Hamdi Usta da izlesin.', y: 1, cevap: [['gamze', 'ikna ederim. ekmeği o saate kadar fırına koymam']] },
          { t: 'İzlemeyin. Ben de izlemek istemiyorum.', y: 0, cevap: [['gamze', 'sen izlemezsin, sen oradasın zaten']] },
          { t: 'Gamze, şu an çok gerginim.', y: -1, cevap: [['gamze', 'gergin ekmek kabarmaz. sen de kabarmazsın']] }] },
        ['gamze', 'bir şey diyeyim mi. ne sorarlarsa sor, ucunu söyle. ucu senin'],
        { secenek: [
          { t: 'Söyleyeceğim. Ucu benim.', y: 1, sonuc: 'izler', cevap: [['gamze', 'tamam. radyoyu kapattım. televizyonu açtım. daha akşam ama']] },
          { t: 'Bilmiyorum Gamze. Belki susarım.', y: -1, sonuc: 'kus', cevap: [['gamze', 'susarsan ben de kapatırım']] }] }],
        sonucMetni: { izler: 'Gamze bir fotoğraf atıyor: fırının köşesinde eski bir televizyon, üstünde un. Ucu önünde oturuyor.', kus: 'Gamze “görüldü”. Fırının ışığı yanık kalıyor.' } },
      choices: [
        { t: 'Gamze fırında yayını açacak.', to: 'g6sohbet_iyi', sonuc: 'izler', set: 'g6_gamze_izler', guven: { gamze: +1 }, adim: 'e6_yan.gamze' },
        { t: 'Gamze’ye bir şey söz vermedin.', to: 'g6sohbet_kotu', set: 'g6_gamze_kus' }] },

    g6sohbet_iyi: { set: 'sokak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Paçası yeni tutturulmuş bir pantolon, babanın kravatı. Bir fırında bir televizyon açık.'],
      [N, 'Bu akşam en az bir ekranda biri seni bir somunun yanında izleyecek.']],
      next: 'f1' },

    g6sohbet_kotu: { set: 'sokak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Terzinin vitrininde kendi yüzün, kravatlı. Gergin.'],
      [N, 'Susarsan ben de kapatırım. Gamze bunu şaka diye yazmadı.']],
      next: 'f1' },
    f1: { set: 'kafe', on: ['doruk'], lines: [
      [N, 'Öğlen. Beşiktaş’ta küçük bir kahveci. Dört masa, bir kedi, bir kahve makinesi. Makinenin adı Fatma. Barista öyle söylüyor.'],
      [N, 'Doruk köşede. Önünde üç boş fincan. Pamuk masanın üstünde, tüyleri biraz dağınık. Doruk da biraz dağınık.'],
      ['doruk', 'Tuna dün gece aradı. Saat ikide. “Kurgu de” dedi. “Kurgu dersen sen dahi olursun. Sokağın kanalı değil, sokağın yönetmeni.” Bir de yüz bin lira. Sadece o cümle için.'],
      ['doruk', 'Kurgu değil ki. Biliyorsun. Ama kanal… Kanal “şanslı bir adam” kanalı olarak kalırsa altı ayda biter. Dahi olursam biri bana dizi verir belki.'],
      [N, 'Doruk fincanı çeviriyor. Telveye bakıyor. Fal mı bakıyor, saklanıyor mu, anlamıyorsun.'],
      [N, 'Kafanın içinde bir ekran. Memur Bey’in ekranı. “Başvuru sahibi: Viral Medya.” Bir de Tuna’nın cümlesi: “Cümleni tescil ettirdik, çünkü sen uyuyordun.”', 'delil_basvuru'],
      [N, 'Eğer video kurguysa, cümle de bir senaryonun cümlesidir. Senaryonun hakkı da kimdeyse… Kayıt kimdeyse… Berk’in sattığı ham kayıt kimdeyse.', 'delil_basvuru'],
      [N, 'Doruk başını kaldırıyor. Sana bakıyor. Bir şey söylemeni bekliyor. Ne söyleyeceksin?']],
      ipucu: 'Bir cümle, yüz bin lira, bir tuzak. Doruk’a ne söylediğin, bu gece kameraların önünde kimin cümlesinin kimin ağzından çıkacağını belirler.',
      choices: [
        { t: '“Kurgu dersen cümle onların olur. Tescil, ham kayıt, hepsi. Bu bir tuzak.”', to: 'f1b', set: 'uyar_doruk', guven: { doruk: +1 }, adim: 'e6_canli.uyar' },
        { t: '“Sen bilirsin. Senin kanalın. Ben kendi cevabımı vereceğim.”', to: 'f1b', set: 'uyar_yok' }] },

    f1b: { set: 'kafe', on: ['doruk'], lines: [
      [N, 'Doruk’un yüzü yavaş yavaş değişiyor. Önce anlamıyor. Sonra anlıyor. Sonra kızarıyor, boynundan başlayarak. “Beni de mi kullanacaktı?” diyor. “Beni yönetmen yapıp seni de dekora mı çevirecekti?”', 'uyar_doruk'],
      [N, 'Doruk Pamuk’u alıp göğsüne bastırıyor. “Söylemem” diyor. “Kurgu demem. Yüz bin lira da… Yüz bin lira da bir şey değil. Bir şey ama. Bir şey değil.”', 'uyar_doruk'],
      [N, 'Doruk başını sallıyor. Bir şey söylemiyor. Fincanı ters çeviriyor tabağın üstüne. Fal gibi. “Bakalım ne çıkacak” diyor. Neyin ne çıkacağını söylemiyor.', 'uyar_yok'],
      [N, 'Barista yanınıza geliyor. Fatma bir kere tıslıyor. “Bu gece sizi izleyeceğim” diyor barista. “Annem de izleyecek. Annem sizi çok seviyor. Ekmek almaya çıkmak ne demek, annem çok iyi biliyor.”'],
      [N, 'Müjgan Hanım’dan mesaj: “Bu gece izleyeceğim. Bir milyon yüz bin kişi de benimle. Ne derseniz onu paylaşacağım. Kelimesi kelimesine.”']],
      next: 'f2b' },

    f2: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Akşam on. Ataşehir. Bir stüdyo binası. Kapıda dev bir afiş: “GECE KUŞU · Canlı.” Afişte sunucunun yüzü, kocaman bir gülümseme, dişleri bir piyano gibi.'],
      [N, 'Kapının önünde kalabalık. Yüz kişi belki. Ellerinde pankartlar. “UCUNU DA YEDİK.” “UCU’YA ÖZGÜRLÜK.” Bir tane de: “MİGRENİM VAR AMA BURADAYIM.”'],
      [N, 'Kalabalığın içinde bir kadın kendi ekmeğini getirmiş. Ucunu koparıyor, havaya kaldırıyor. Yüz kişi alkışlıyor. Bir dini tören gibi. Ya da bir maç.'],
      [N, 'Kapıda Tuna. Bugün takım beyaz, ayakkabılar beyaz. Bir melek gibi giyinmiş. Kolunu açıyor. “Yıldızlarım!” diyor. Seni ve Doruk’u aynı anda kucaklamaya çalışıyor. Kolları yetmiyor.']],
      next: 'f2c' },

    f2c: { set: 'sokak', mood: 'gece', on: ['doruk'], tepki: [{ satir: 2, secenekler: [{ t: 'Sahtemiz çıktı!', y: 1, ifade: 'kahkaha', cevap: 'Benim Pamuk’um orijinal ama.' }, { t: '(listeye bak)', y: 0 }, { t: 'Bağırma Doruk.', y: -1, cevap: 'Bağırmıyorum, tanıtıyorum.' }] }], lines: [
      [N, 'Tuna içeri dalıp kayboluyor. Sanatçı girişi. Demir bir kapı, bir güvenlik görevlisi, bir liste. Görevli listeye bakıyor, sana bakıyor, listeye bakıyor.'],
      [N, '“Ucunu da yedim” diyor. “Bir kişi. Girdi.” Parmağı listede bir satıra vuruyor. Tik atılmış. “Yarım saat önce. Pijamalıydı.”'],
      ['doruk', 'Abi bu o. Asıl o. Ben de Doruk. Sokak Ne Diyor.'],
      [N, 'Görevli Doruk’a bakıyor. Pamuk’a bakıyor. “Doruk da girdi” diyor. “Tüylü mikrofonuyla.” Doruk Pamuk’u göğsüne bastırıyor. Kendi sahtesi de varmış.'],
      [N, 'Kapı açılıyor. İçeriden iki kişi çıkarılıyor. Biri ördekli pijamalı. Öbürünün elinde tüylü bir toz alıcısı. Liseli iki çocuk. Gülmekten yürüyemiyorlar.'],
      [N, '“Abi sadece makyaj masasını görmek istedik” diyor pijamalı olan. Sana bakıyor. Donuyor. “Ucunu da yedim” diyor, fısıltıyla. Sonra koşuyorlar. Toz alıcısından tüyler uçuşuyor.'],
      [N, 'Görevli listedeki tiki siliyor. Yeniden atıyor. “Geçin” diyor. “Ama söyleyeyim. Pijamalı olan size sizden çok benziyordu.”']],
      next: 'g6ara' },

    f2b: { set: 'sokak', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Akşam dokuz buçuk. Beşiktaş’tan Ataşehir’e bir taksi. Arka koltukta sen ve Doruk. Pamuk aranızda, emniyet kemerine takılı.'],
      [N, 'Taksici dikiz aynasından bakıyor. Bir kere. İki kere. Üçüncüde konuşuyor. “Kırk kere izledim” diyor. “Kırk. Hanım da izledi. Hanım güldü. Hanımın güldüğünü üç yıldır görmemiştim.”'],
      [N, '“Bir tavsiye vereyim mi?” diyor taksici. Cevap beklemiyor. “Ben yirmi yıl önce bir yarışmaya çıktım. Televizyonda. İlk soruda elendim. Ertesi gün herkes beni tanıyordu. Üç gün sonra kimse.”'],
      [N, '“Ama o üç gün” diyor. “O üç günde hanımla tanıştım. Kahvede. Elendiğim soruyu o biliyordu.” Ayna. Göz kırpma. “Önemli olan elenmek değil. Elenince kimin kahvede oturduğu.”'],
      ['doruk', 'Abi o soru neydi?'],
      [N, '“Türkiye’nin en uzun nehri” diyor taksici. “Hâlâ bilmiyorum. Hanım biliyor. Sorma, kızar.” Köprüde trafik yok, şaşırtıcı. Pamuk’un tüyleri klimadan dalgalanıyor.']],
      next: 'f2' },


    // Mini oyun (ara): kuliste Tuna gelmeden.
    g6ara: { set: 'gazino_ust', mood: 'gece', lines: [
      [N, 'Kulisin yan odası. Yeşil abajur, çuha bir masa. Tuna “iki dakika” deyip telefonla koridora çıktı. İki dakikan var.'],
      [N, 'Canlı yayın planlıysa, plan bir yerde yazılıdır. Plan yapan herkes kâğıda yazar.']],
      ipucu: 'Bir yayının akışı masada durur, başkasının ceketi ise hep bir sandalyede.',
      oyun: { tur: 'ara', soru: 'Tuna dönmeden yan odaya bak.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'masa', ad: 'Yeşil çuha masa', t: 'Masada yayın akışı. “21.40 · Konuklar. Soru: Video kurgu mu? Cevap: Tuna’dan.” Cevap da yazılmış. Senin yerine.' },
          { yer: 'sandalye', ad: 'Sağdaki sandalye', t: 'Sandalyede Tuna’nın ceketi. Cebinden bir sözleşme sarkıyor. İmzasız. Senin adın yazılı.' },
          { yer: 'abajur', ad: 'Yeşil abajur', bos: true, t: 'Abajurun altında bir kahve lekesi. Kalp şeklinde. Burada bile her şey bir reklam.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Pencereden stüdyonun otoparkı. Siyah bir araba. Kimse yok içinde. Şimdilik.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda bir kulaklık süngeri. Kablolusunun süngeri. Kimin olduğunu düşünmek istemiyorsun.' }],
        sonucMetni: { tamam: 'Akışın fotoğrafını çekiyorsun. Ceketi sandalyeye geri asıyorsun. Koridorda Tuna’nın sesi.', eksik: 'Koridorda Tuna’nın sesi. Kapı açılıyor. Eline bir şey almadın.' } },
      choices: [
        { t: 'Yayın akışını gördün.', to: 'g6ara_iyi', sonuc: 'tamam', set: 'g6_akis', adim: 'e6_canli.akis' },
        { t: 'Yan odada bir şey bulamadın.', to: 'g6ara_kotu', set: 'g6_akis_yok' }] },

    g6ara_iyi: { set: 'gazino_ust', mood: 'gece', on: ['doruk'], lines: [
      ['doruk', 'Ne buldun? Yüzün değişti. Söyle. Canlı yayından önce yüzün değişmesin, kamera görür.'],
      [N, 'Telefonu ona gösteriyorsun. Doruk akışı okuyor. “Cevap: Tuna’dan.” Gülmüyor.']],
      next: 'f3' },

    g6ara_kotu: { set: 'gazino_ust', mood: 'gece', on: ['doruk'], lines: [
      ['doruk', 'Neredeydin? Makyaj seni arıyor. Burnun parlıyormuş.'],
      [N, 'Yan odanın kapısı arkandan kapanıyor. Masada bir kâğıt kalıyor. Okumadın.']],
      next: 'f3' },
    f3: { set: 'gazino_ust', mood: 'gece', on: ['tuna', 'doruk'], lines: [
      [N, 'Kulis. Dar bir koridor, ışıklı aynalar, makyaj masaları. Duvarda bir saat. Canlı yayına yirmi iki dakika.'],
      [N, 'Makyöz yüzüne pudra sürüyor. Fazla. “Ekranda soluk görünmeyin” diyor. Aynada bir başka sen. Biraz turuncu.'],
      [N, 'Yan masada yaşlı bir kadın. Altmış beş, yetmiş. Renkli bir başörtüsü, elinde bir mendil. Mendil halay mendili, ucu püsküllü. Kadın aynaya bakmıyor. Yere bakıyor.'],
      [N, 'Tanıyorsun. Mezarlık duvarındaki yüz. “Halay Teyze · 11 gün.” Kırmızı çarpı yok onda. Sözleşmesi bitmemiş.'],
      ['tuna', 'Sevim Teyze! Isınma bölümünde halay çekeceksiniz. Seyirci ısınsın. Sonra yıldızlarımız. Sonra büyük soru. Sonra ikinci dalga.'],
      [N, 'Sevim Teyze başını kaldırıyor. Gülümsüyor. Bir saniye. Sonra gülümseme yere düşüyor. Mendilini katlıyor. Bir kere. İki kere.'],
      ['tuna', 'Sunucuya söyledim. İlk soru kolay: “Ekmek nereden?” İkinci soru: “Köpek nerede?” Üçüncü: “Kurgu mu?” Doruk biliyor cevabı. Sen de biliyorsun. Değil mi?'],
      [N, 'Tuna’nın telefonu çalıyor. Ekrana bakıyor. Yüzü bir an kararıyor. “Marka İtiraz Bildirimi” yazıyor ekranda, görüyorsun. Tuna telefonu cebine sokuyor. Gülümsemesi geri geliyor.', 'itiraz_anne'],
      [N, 'Bir asistan koşarak geliyor. Kulaklıklı. “Beş dakika!” Herkes aynı anda ayağa kalkıyor. Sevim Teyze en son.']],
      next: 'f3c' },

    f3c: { set: 'gazino_ust', mood: 'gece', on: ['doruk'], tepki: [{ satir: 2, secenekler: [{ t: 'Karnım da sanatçı.', y: 1, ifade: 'kahkaha', cevap: 'Karnın benden doğal.' }, { t: '(karnını tut)', y: 0 }, { t: 'Hiç komik değil.', y: -1, cevap: 'Biraz komik ama.' }] }], lines: [
      [N, 'Ses teknisyeni yakana bir mikrofon tutturuyor. Küçük, siyah, bir böcek gibi. “Ses verin” diyor. Sen bir şey diyemeden karnın veriyor. Uzun, derin bir guruldama.'],
      [N, 'Teknisyen irkiliyor. Masadaki ışıklar kırmızıya çıkıyor. “Bu siz miydiniz?” diyor. Sabahtan beri bir poğaça. O da annenin.'],
      ['doruk', 'Canlı yayında açlık sesi. Bunu kim kurgulayabilir? Kimse. Bu belgesel.'],
      [N, 'Sevim Teyze çantasını açıyor. Bir mendile sarılı lokum. Gül lokumu. Sana uzatıyor, bir de Doruk’a. Doruk iki tane birden alıyor.'],
      [N, '“Halaydan önce hep bir lokum” diyor Sevim Teyze. “Ağız tatlı olursa ayak şaşmaz.” Lokumun pudrası babanın ceketine dökülüyor. Makyöz koşarak geliyor. Pudrayı pudrayla siliyor.'],
      [N, 'Asistan bağırıyor: “Bir dakika!” Teknisyen ses masasına bakıyor. Karnın sustu. Şimdilik.']],
      next: 'g6makyaj' },

    // Makyaj odası: yayından beş dakika önce.
    g6makyaj: { set: 'gazino_ust', mood: 'gece', on: ['doruk', 'tuna'], lines: [
      [N, 'Makyaj odası. Ayna, ampuller, bir pudra fırçası. Makyöz Doruk’un burnuna üçüncü kere pudra sürüyor.'],
      ['doruk', 'Burnum parlıyor mu? Parlıyorsa söyle. Dört milyon kişi burnuma bakacak.'],
      [N, 'Parlamıyor diyorsun. Parlıyor.'],
      ['doruk', 'Yalan söylüyorsun. Gözün kayıyor. İskelede de kayıyordu, soruyu sorarken.'],
      ['tuna', 'Çocuklar, beş dakika. Rahat olun. Doğal olun. Ama soruya hazır olun.'],
      ['doruk', 'Hangi soruya?'],
      ['tuna', 'Hangisi gelirse. Canlı yayın bu. Her şey sürpriz. Planlı sürpriz.'],
      [N, 'Tuna kapıyı kapatıyor. Makyöz fırçayı indiriyor, aynada size bakıyor. Bir şey biliyor, söylemiyor.'],
      ['doruk', 'Planlı sürpriz. Bunu kim söyler? Ancak sürprizi planlayan söyler.'],
      [N, 'Doruk aynada kendi yüzüne, sonra sana bakıyor. Koridorda kırmızı bir ışık yanıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Bu ciddi bir burun.' }, { t: '(pudrayı al)', y: 0 }, { t: 'Doruk, sakin.', y: -1, cevap: 'Sakinim. Burnum değil.' }] }],
      next: 'f4' },
    f4: { set: 'gazino', mood: 'disko', on: ['doruk'], lines: [
      [N, 'Stüdyo. Masalarda seyirciler, her masada bir mum, bir sürahi, bir tabak ekmek. Ekmekler yapımcının fikri. Uçları önceden koparılmış.'],
      [N, 'Sahnede ışıklar dönüyor. Mavi, mor, kırmızı. Bir orkestra bir şey çalıyor, bir düğünle bir haber bülteni arasında bir şey.'],
      [N, 'Sevim Teyze sahneye çıkıyor. Mendil havada. Davul. Teyze ilk adımı atıyor. Ve bir anda bütün yüzü değişiyor. On bir gün değil, kırk yıl halay çekmiş bir yüz.'],
      [N, 'Seyirciler kalkıyor. Halay bir masadan bir masaya. Ama yayın yönetmeni el işareti yapıyor. Müzik kesiliyor. Teyze havada, mendil havada, bir adım yarıda. Reklam.'],
      [N, 'Sonra sunucu. Cem Yalaz. Piyano dişleri. Mikrofon elinde, bir kılıç gibi. “Ve bu gecenin konuğu! Bütün Türkiye’nin ekmeğinin ucunu yiyen kişi!”'],
      [N, 'Sahneye çıkıyorsun. Babanın takımı. Turuncu pudra. Doruk arkanda, Pamuk elinde. Alkış. Işık gözüne giriyor, salon görünmüyor, sadece sesler.'],
      [N, 'Paçalar tam. Rıza Usta’nın kıvırdığı yerde unutulmuş bir iğne bileğine batıyor. Yüzünü bozmuyorsun. Canlı yayın. Rıza Usta da izliyor.', 'takim_kisa'],
      [N, 'Paçalar yerde. Son basamakta birine basıyorsun, sendeliyorsun. Sunucu kolundan tutuyor. Salon seni sarhoş sanıp alkışı ikiye katlıyor.', 'takim_bol'],
      [N, 'Sunucu bir tabak uzatıyor. Tabakta bir ekmek, ucu yerinde. “Lütfen” diyor. “Bütün Türkiye için.” Ucunu koparıyorsun. Yiyorsun. Salon çıldırıyor.'],
      [N, 'Sunucu Doruk’a dönüyor. “Sen de sokağın sesi! Söyle bakalım, bu videoyu nasıl buldun?”'],
      ['doruk', 'Ben bulmadım. O beni buldu. Sabahın sekizi, iskele. Üç yıl boyunca her sabah. Üç yıl boyunca hiçbir şey. Sonra bir pijama.'],
      [N, 'Sunucu Doruk’a eğiliyor. “Peki izin aldın mı? Yoksa izinsiz mi yayınladın?”', 'izin_yok'],
      ['doruk', 'Ben yayınlamadım. Bana “sil” denildi, sildim. O videoyu başka biri yayınladı. İkinci bir kamera. Bunu bu gece ilk defa söylüyorum.', 'izin_yok'],
      [N, 'Salonda bir uğultu. Kulis kapısının aralığında beyaz bir takım kıpırdıyor.', 'izin_yok']],
      next: 'f4r' },

    f4r: { set: 'gazino', mood: 'disko', on: ['doruk'], lines: [
      [N, 'Reklam arası. İki dakika. Işıklar yarıya iniyor. Sunucu Cem Yalaz’ın piyano dişleri bir anda kapanıyor. Masadan bir ekmek kapıp ucunu arıyor. Uç yok. Ortasından ısırıyor.'],
      [N, 'Sonra sana eğiliyor. Sesi bambaşka. Kısık, utangaç. “Annem için bir fotoğraf olur mu? Annem sizi benden çok seviyor. Beni hiç izlemiyor.”'],
      [N, 'Telefonu çıkarıyor. Arka kapağında bir çıkartma: “Dünyanın En İyi Oğlu.” Annesi yapıştırmış belli. Fotoğrafta sen ve o. O gülmüyor. Sen gülüyorsun.'],
      [N, 'Doruk yanında Pamuk’u yeniden tarıyor. Parmaklarıyla. Sahne amiri kollarını açıyor, parmaklarını kapatıyor. Beş. Dört. Üç.'],
      [N, 'Cem Yalaz telefonu cebine atıyor. Dişler geri geliyor. Piyano yeniden açılıyor. “Ve döndük!”']],
      next: 'f4b' },

    f4b: { set: 'gazino', mood: 'disko', on: ['doruk'], lines: [
      [N, 'Sunucu kartına bakıyor. Kartta üç soru. Üçüncüsünün altı çizilmiş. İki kere.'],
      [N, '“Ve şimdi” diyor. Davul. “Bütün Türkiye’nin merak ettiği soru. Bu video bir kurgu muydu? Senaryo var mıydı? Hepsi planlı mıydı?”'],
      [N, 'Salon susuyor. Mumlar titriyor. Orkestra şefi bagetini havada tutuyor.'],
      [N, 'Kulis aralığında Tuna. Başparmağını kaldırıyor. Sana değil, Doruk’a.'],
      [N, 'Telefonun cebinde titriyor. Görmüyorsun ama biliyorsun. Müjgan Hanım. Bir milyon yüz bin kişi. Ve bir de annen, salondaki koltuğunda, gözlüğü burnunda.'],
      [N, 'Kulisteki akış kâğıdı aklında: “Cevap: Tuna’dan.” Kimse sana cevabını sormadı.', 'g6_akis'],
      [N, 'Kulisi aramış, bir şey bulamamıştın. Soru geliyor ve sen hazırlıksızsın.', 'g6_akis_yok'],
      [N, 'Sunucu mikrofonu önce sana uzatıyor. Sonra bir an Doruk’a. Sonra yine sana. Ne diyeceksin?']],
      ipucu: 'Canlı yayın, silgi yok. Ne söylediğin, cümlenin kime ait olduğunu bütün Türkiye’nin önünde belirler. Bir de Doruk’un kim olduğunu.',
      choices: [
        { t: '“Kurgu değil. Ben sadece ekmek almaya çıkmıştım. Hâlâ da öyle.”', to: 'f5', set: 'canli_dogru', guven: { mujgan: +1 }, adim: 'e6_canli.canli' },
        { t: '“Kurgu. Hepsi planlıydı. Doruk bir dahi.”', to: 'f5', set: 'canli_kurgu', guven: { doruk: -1, anne: -1 } },
        { t: 'Mikrofonu Doruk’a ver. “Kanal onun. Cevap da onun.”', to: 'f4c', set: 'canli_doruk', adim: 'e6_canli.canli' }] },

    f4c: { set: 'gazino', mood: 'disko', on: ['doruk'], lines: [
      [N, 'Doruk mikrofonu alıyor. Elleri terli, mikrofon kayıyor. Pamuk öbür elinde. Kulis aralığına bakıyor. Tuna’ya. Sonra sana.'],
      [N, 'Bir saniye. İki. Bir milyon yüz bin kişi, bir stüdyo, bir orkestra şefi bagetle havada.']],
      route: [['uyar_doruk', 'f4d'], ['doruk>=4', 'f4d'], ['', 'f4e']] },

    f4d: { set: 'gazino', mood: 'disko', on: ['doruk'], lines: [
      ['doruk', 'Kurgu değil. Kurgu olsaydı ben yazardım, ben de bu kadar iyi yazamam. Kimse yazamaz. Köpeği kim yazar? Ördekleri kim yazar?'],
      [N, 'Salon gülüyor. Sonra alkışlıyor. Doruk mikrofonu sunucuya geri veriyor. Kulis aralığında beyaz takım kayboluyor.'],
      [N, 'Doruk sana dönüyor. Kameraların dışında, sadece sana. Bir şey söylemiyor. Gözleri söylüyor. Yüz bin lirayı orada, sahnede, bıraktı.']],
      next: 'f5d' },

    f5d: { set: 'gazino_ust', mood: 'gergin', on: ['tuna'], lines: [
      [N, 'Yayın bitiyor. Kulis. Işıklar söndükçe herkesin yüzü eski hâline dönüyor. Turuncu pudra yerinde kalıyor.'],
      [N, 'Tuna kapıda. Doruk’a bakıyor, uzun. İnce bir gülümseme. “Dahi değilmişsin” diyor. “Ama sadıksın. Sadakat pahalıdır. Kimse ödemez.”'],
      [N, 'Sonra sana dönüyor. “Mikrofonu ona verdin. Akıllıca. Kendi elini kirletmedin.” Telefonunu cebine koyuyor. “Pazartesi reklamın çıkıyor. Salı herkes başka bir şeyi konuşur. Çarşamba bana gelirsin.”'],
      [N, 'Doruk aynanın önünde, pudrasını siliyor. Elleri hâlâ titriyor. Tuna’nın sesi koridorda uzaklaşıyor.']],
      ipucu: 'Doruk yüz bin lirayı sahnede bıraktı. Ona ve Tuna’ya ne yaptığın, bu sadakatin karşılığının ne olacağını belirler.',
      choices: [
        { t: 'Doruk’un omzuna dokun. “İyi ki sen.”', to: 'f5d2', set: ['doruk_sadik', 'sadik_dokun'], guven: { doruk: +1 } },
        { t: 'Tuna’nın arkasından seslen: “Çarşamba gelmeyeceğim.”', to: 'f5d2', set: ['doruk_sadik', 'sadik_tuna'] }] },

    f5d2: { set: 'gazino_ust', mood: 'gergin', on: ['doruk'], lines: [
      [N, 'Doruk elini omzundaki elinin üstüne koyuyor. Bir saniye. “Sen de” diyor. Sonra ikiniz de aynaya bakıyorsunuz, turuncu iki yüz, gülüyorsunuz.', 'sadik_dokun'],
      [N, 'Tuna koridorun sonunda duruyor. Dönmüyor. “Herkes öyle der” diyor, sırtı dönük. “Çarşamba gelince hatırlatırım.” Doruk aynadan sana bakıp kaşını kaldırıyor.', 'sadik_tuna'],
      [N, 'Koridorun sonunda Sevim Teyze. Paltosunu giymiş, mendili cebinde. Kimseye veda etmeden çıkıyor. Tuna onu görmüyor bile.']],
      next: 'f6' },

    f4e: { set: 'gazino', mood: 'disko', on: ['doruk'], lines: [
      ['doruk', 'Kurgu… Kurgu diyebiliriz. Her şey bir kurgudur aslında. Hayat bir kurgu. Sabah sekizde iskelede olmak bile bir karar. Yani evet. Bir anlamda. Planlıydı.'],
      [N, 'Salon bir an kararsız. Sonra sunucu alkışlıyor, seyirciler alkışa katılıyor. Kulis aralığında beyaz takım iki başparmağını kaldırıyor.'],
      [N, 'Doruk sana bakmıyor. Mikrofonu bırakıyor. Pamuk’u da bırakıyor, sandalyenin üstüne. Unutuyor.'],
      [N, 'Telefonun titriyor. Müjgan Hanım: “Paylaşıyorum. Kelimesi kelimesine. Söz verdim.”']],
      next: 'f5k' },

    f5k: { set: 'gazino_ust', mood: 'gergin', on: ['tuna', 'doruk'], lines: [
      [N, 'Yayın bitiyor. Kulis. Tuna Doruk’u kucaklıyor. Doruk kollarını açmıyor. Tuna yine de kucaklıyor. “Dahi!” diyor. “Sokağın yönetmeni! Yarın sabah yüz bin hesabında.”'],
      ['tuna', 'Kurgu dedi. Bütün Türkiye duydu. Senaryonun bir yazarı olur, bir de sahibi. Yazar Doruk. Sahibi, ham kayıt kimdeyse. Sen de oyuncusun. Oyuncular kira alır.'],
      [N, 'Doruk duvara yaslanıyor. Pudralı yüzünde iki çizgi. Ter mi, başka bir şey mi. Sana bakmıyor. Tuna sana bakıyor. Bir şey söylemeni bekliyor.']],
      ipucu: 'Bir yalan canlı yayında söylendi, senin ağzından değil. Şimdi ne söylediğin, o yalanın kimin üstüne kalacağını belirler.',
      choices: [
        { t: '“Kurgu değildi. Ben söylüyorum. O cümle benim.”', to: 'f5k2', set: ['doruk_kurgu', 'kurgu_itiraz'], guven: { doruk: +1 } },
        { t: 'Hiçbir şey söyleme. Pudranı sil, çık.', to: 'f5k2', set: ['doruk_kurgu', 'kurgu_sus'] }] },

    f5k2: { set: 'gazino_ust', mood: 'gergin', on: ['tuna', 'doruk'], lines: [
      [N, 'Tuna gülüyor. “Kulis canlı değil” diyor. “Burada söylediğin hiçbir yere gitmez.” Ama Doruk başını kaldırıyor. Sana bakıyor. İlk defa yayından beri.', 'kurgu_itiraz'],
      [N, 'Islak mendil. Turuncu pudra kâğıda geçiyor. Aynada eski yüzün çıkıyor. Doruk aynada senin arkanda, kendi yüzüne bakmıyor.', 'kurgu_sus'],
      [N, 'Koridorun sonunda Sevim Teyze. Paltosunu giymiş, mendili cebinde. Kimseye veda etmeden çıkıyor. Tuna onu görmüyor bile.']],
      next: 'f6' },

    f5: { set: 'gazino_ust', mood: 'gergin', on: ['tuna'], lines: [
      [N, 'Yayın bitiyor. Kulis. Işıklar söndükçe herkesin yüzü eski hâline dönüyor. Turuncu pudra yerinde kalıyor.'],
      [N, 'Tuna kapıda. Yüzü kıpkırmızı. Ama sesi sakin. “Canlı yayında doğruyu söyleyen ilk insansın” diyor. “Reyting yüzde dört düştü. Tebrikler.”', 'canli_dogru'],
      [N, '“Bir şey söyleyeyim mi?” diyor. “Doğrular bir gün sürer. Pazartesi reklamın çıkıyor. Salı herkes başka bir şeyi konuşur. Çarşamba bana gelirsin.”', 'canli_dogru'],
      [N, 'Tuna kollarını açıyor. Sarılıyor. Limon kolonyası değil, çok pahalı bir şey kokuyor. “İkinci dalga!” diyor kulağına. “Kurgu! Senaryo! Yarın herkes senaryoyu konuşacak. Senaryonun sahibini de.”', 'canli_kurgu'],
      [N, '“Senaryonun sahibi kim biliyor musun?” diye fısıldıyor. “Ham kayıt kimdeyse.” Geri çekiliyor. Sana göz kırpıyor. Ham kayıt kimde, ikiniz de biliyorsunuz.', 'canli_kurgu'],
      [N, 'Koridorun sonunda Sevim Teyze. Paltosunu giymiş, mendili cebinde. Kimseye veda etmeden çıkıyor. Tuna onu görmüyor bile.']],
      next: 'f6' },

    f6: { set: 'sokak', mood: 'gece', on: [], sure: 10, lines: [
      [N, 'Gece yarısı. Stüdyonun arka kapısı. Kalabalık dağılmış. Yerde pankartlar, ekmek kırıntıları, bir tane çiğnenmiş “UCUNU DA YEDİK.”'],
      [N, 'Telefonda Gamze’den mesaj: “İzledik. Hamdi Usta ağladı. Söylemedi ama ağladı. Ucu da izledi.”', 'g6_gamze_izler'],
      [N, 'Telefonda Gamze’den mesaj yok. Fırın erken kapanır. Hamdi Usta televizyon izlemez.', 'g6_gamze_kus'],
      [N, 'Sevim Teyze bir otobüs durağında oturuyor. Tek başına. Paltosunun yakası kalkık. Yanına oturuyorsun.'],
      [N, '“On bir gün” diyor teyze, sana bakmadan. “Torunumun düğünü. Halay çektim, biri çekti, yüklendi. On bir gün herkes beni aradı. Sonra telefon sustu.”'],
      [N, '“Bir de sözleşme imzaladım. O Tuna. Beyaz ayakkabılı. Üç yıl. Halay benim değil artık. Geçen ay yeğenimin kınasında halay çekemedim. Çekseydim ceza.”'],
      [N, 'Sevim Teyze cebinden mendili çıkarıyor. Püsküllü ucunu parmaklarıyla düzeltiyor. “Sen genç adamsın, genç kızsın, her neysen. Akıllı ol.”'],
      [N, 'Otobüs geliyor. Teyze kalkmıyor. Otobüs gidiyor. “Bir sonrakine binerim” diyor. “Acelem yok. On bir günden beri acelem yok.” Ne yapacaksın?']],
      ipucu: 'Bir mendil, bir sözleşme, on bir gün. Bu kadına ne verdiğin, bir gün bir meydanda kimin yanında duracağını belirler.',
      choices: [
        { t: 'Numaranı ver. “Sözleşmenizi bana gönderin. Ben muhasebeciyim, bir bakarım.”', to: 'f6b', set: 'halay_yardim', guven: { anne: +1 }, adim: 'e6_canli.halay' },
        { t: '“Kusura bakmayın teyze.” Kalk, bir taksi çevir.', to: 'f6b', set: 'halay_gec', varsayilan: true }] },

    f6b: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Sevim Teyze numaranı telefonuna yazıyor, tek parmakla, yavaş. “Muhasebeci” diye kaydediyor. Sonra bir otobüse biniyor, el sallıyor. Camın arkasından mendilini bir kere sallıyor. Halay gibi.', 'halay_yardim'],
      [N, 'Taksi duruyor. Biniyorsun. Arka camdan bakıyorsun. Sevim Teyze durakta, tek başına, mendili elinde. Taksici “Ucunu da yedim” diyor dikiz aynasından. Gülmüyorsun.', 'halay_gec'],
      [N, 'Kadıköy’e iniyorsun. İskelede son vapurun düdüğü. Koşuyorsun. Koşmak bu hafta senin hobin oldu.']],
      next: 'f6c' },

    f6c: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Kadıköy iskelesi. Turnikeye kartını basıyorsun. Kırmızı. “Bakiye yetersiz.” Bakiye. Gözünün önüne Müjgan Hanım’ın kupası geliyor. Evren de muhasebe yapıyor.'],
      [N, 'Arkanda bir simitçi, son simitleriyle eve dönüyor. Tablası başında. Kendi kartını uzatıyor, senin yerine basıyor. Yeşil.'],
      [N, '“Ucunu da yedim’e benden” diyor. Tabladan bir simit uzatıyor. “Son simit. Simidin ucu olmaz. Ama ortası var. Ortası da bir şeydir.”'],
      [N, 'Düdük ikinci kere çalıyor. Simit ağzında koşuyorsun. Halat çözülürken atlıyorsun. Görevli başını sallıyor. “Her gece biri” diyor. “Bu gece sen.”']],
      next: 'f7' },

    f7: { set: 'vapur', mood: 'gece', on: ['doruk'], tepki: [{ satir: 2, secenekler: [{ t: 'Pamuk’u unutmuşsun.', y: 1, ifade: 'gulumse', cevap: 'Unutmadım. Bıraktım. Fark var.' }, { t: '(denize bak)', y: 0 }, { t: 'Konuşmasak.', y: -1, cevap: 'Tamam. Konuşmayalım.' }] }], lines: [
      [N, 'Gece biri. Kadıköy’den son vapur. Kapalı salon neredeyse boş. Bir uyuyan adam, bir öpüşen çift, bir de Doruk. Köşede. Pamuk’suz.'],
      [N, 'Yanına oturuyorsun. Doruk başını kaldırmıyor. Kucağında Pamuk var. Biri getirmiş. Sen getirmişsin. Sandalyenin üstünden almıştın, fark etmemiştin bile.'],
      ['doruk', 'Pamuk’u getirdin.'],
      [N, 'Doruk Pamuk’un tüylerini düzeltiyor. Uzun bir süre. Vapurun motoru konuşuyor. Haydarpaşa’nın ışıkları geride kalıyor.'],
      ['doruk', 'Bu gece sahnede bir şey anladım. Ben üç yıldır insanlara soru soruyorum. Kimse bana bir soru sormadı. Sen sordun. Kafede. Ne yapacağımı.', 'uyar_doruk'],
      ['doruk', 'Bu gece sahnede bir şey anladım. Kimse benim cevabımı merak etmiyor. Herkes bir cevap bekliyor. Hangisi olursa.', 'uyar_yok'],
      [N, 'Doruk’un eli koltuğun kenarında. Seninki de. Aralarında bir parmak boşluk. Vapur bir dalgaya biniyor. Boşluk kısalıyor mu?']],
      ipucu: 'Bir parmak boşluk, son vapur, uzun bir gece. Ne yaptığın, bu hikâyenin sonunda kimin elinin kimin elinde olacağına bir adım daha.',
      choices: [
        { t: 'Elini Doruk’un eline koy. Bir şey söyleme.', to: 'f8', set: 'vapur_el', guven: { doruk: +1 }, adim: 'e6_yan.vapur' },
        { t: 'Elini çek. “Bu gece çok uzun oldu.”', to: 'f8', set: 'vapur_dur' }] },

    f8: { set: 'iskele', mood: 'gece', on: [], son: true, lines: [
      [N, 'Elin Doruk’un elinin üstünde. Doruk elini çevirmiyor, ama çekmiyor da. Beşiktaş’a kadar öyle kalıyor. Vapur yanaşınca Doruk “Teşekkürler” diyor. Neye, söylemiyor.', 'vapur_el'],
      [N, 'Elini çekiyorsun. Doruk başını sallıyor. “Uzun oldu” diyor. “Yarın kısa olsun.” Beşiktaş’a kadar ikiniz de denize bakıyorsunuz. Deniz bir şey söylemiyor.', 'vapur_dur'],
      [N, 'Gece bir buçuk. Beşiktaş iskelesi. Her şeyin başladığı yer. Rıhtımda kimse yok. Sadece balıkçının bıraktığı bir kova.'],
      [N, 'Telefonun çalıyor. Gamze. Gece bir buçukta Gamze aramaz.'],
      [N, 'Sesi titriyor. Arkada bir siren. “Babam” diyor. “Fırının başında. Bayıldı. Gece siparişleri için inmiş. Hastaneye gidiyoruz.”'],
      [N, 'Telefonda bir havlama. “Ucu ambulansın peşinden koşuyor” diyor Gamze. “Durduramıyorum.”', 'ucu_sakla'],
      [N, 'Telefon kapanıyor. Telefonun ekranında bir bildirim: “Hesap Kitap Mizah yeni bir gönderi paylaştı.” Gönderide bu gecenin bir karesi. Senin yüzün. Altında bir kelime. Okumuyorsun. Koşuyorsun.']],
      gelecek: 'Bir hastane koridoru sabaha karşı, bir vapurla Kadıköy, kablolu kulaklıklı bir çocuk ve kesilmemiş dokuz saniye; bir de bir barınakta sıra numarası.' }
  }
};
