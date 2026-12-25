import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 6: "Dokuzuncu Kat"
// Kanon: docs/CANTA_KANON.md
// Mekânlar: ev/safak, resmi_daire (pazar akşamı, Rüstem), sokak (Mecidiyeköy, plazanın önü), ofis (12. kat), ofis/gergin (9. kat, Duru'nun
//   kulaklığından), apartman/gergin (plazanın yangın merdiveni), sokak/gergin (otopark rampası), ofis/gergin (baskın), sokak/gece (üst geçit), ev/gece.
// KARAKTERLER: duru, kuzey, rustem, serkan, cuneyt.
// Okunan önceki bayraklar: serkan_soru, izin_dogru, cagri_uzun / cagri_kisa, delil_muzik, delil_kart, hat_kur, set_yagmur, masa_duru.
// Bu bölümün bayrakları:
//   liste_foto / liste_al / liste_rustem         yazıcıdaki liste (foto ve al: delil liste)
//   serkan_takip / serkan_kuzey / serkan_masa    Serkan Bey USB'yle asansöre yürüyünce
//   nevin_sen / nevin_kod / nevin_kotu           Cüneyt, Duru'ya Nevin Hanım'ı aratınca (sen: cagri_uzun'la güven)
//   duru_saril / duru_kuzey / duru_sus           baskından sonra üst geçitte

export const cast = {};

export const bolum6 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk; görev c6_dokuz, yan c6_yan. f8 süreli karar (varsayılan duru_sus).
  //   f0 -> g6kanit (kanıt): Rüstem “savcıyı öne almaya ne götüreyim?” diyor; santral videosu ya da Tayfun’un kartı ->
  //     g6_savci_ikna / g6_savci_bos (f6’da “savcı kararı öne aldı”) -> f1
  //   f7 -> g6sira (sıra): baskından sonra Rüstem günü saat saat istiyor -> g6_rustem_saat / g6_rustem_karisik (f9’da Rüstem’in mesajı) -> f8
  start: 'g6soguk',
  onceki: [
    ['Kapıda bir kargocu: “Kargoyol.” Sol kaşında bir yara. Rüstem’in kırk ikinci fotoğrafı.'],
    ['Kapıyı sen açtın. “Hangi şubeden geldin arkadaşım?”', 'kapi_sen'],
    ['Kapıyı Sabahat Teyze açtı. Zincirsiz.', 'kapi_sabahat'],
    ['Kapıyı Füsun Hanım açtı. İki yıl bekledi.', 'kapi_fusun'],
    ['Teyzelerin telefon zincirinin ucuna kendi numaranı yazdın.', 'hat_kur'],
    ['Setteki sahte çeyreklerin mor ışıkta S verdiğini gördün.', 'g5_set_uv'],
    ['Paketin içinde bir kâğıt: “Teslim noktası: Kat 9.”']],
  gorevler: [
    { id: 'c6_dokuz', ad: 'Dokuzuncu kat', alt: 'Pazartesi sabah dokuz. Duru içeride, Kuzey yangın merdiveninde, sen üç kat yukarıda.',
      adimlar: [{ id: 'savci', ad: 'Rüstem’e savcı için bir şey ver' }, { id: 'liste', ad: 'Listeyi kayda geçir' }, { id: 'serkan', ad: 'Serkan Bey’in USB’sini gözden kaçırma' },
        { id: 'nevin', ad: 'Nevin Hanım’ı onlardan önce koru' }, { id: 'sira', ad: 'Rüstem’e günü saat saat ver' }], gerek: 3,
      odul: { set: 'c6_dokuz', guven: { duru: +1 }, not: 'Duru kulaklığını sana geri verdi. Üstüne bir yapışkan not yapıştırmış: “İlk baskınım. Alkış yok mu?”' } },
    { id: 'c6_yan', ad: 'Köprünün korkuluğu', yan: true, alt: 'Bütün gün başkasının sesiyle konuşan biri, akşam kendi sesini arıyor.',
      adimlar: [{ id: 'duru', ad: 'Duru’nun yanında ol' }], gerek: 1,
      odul: { not: 'Duru korkuluğa yaslanıp kendi sesiyle bir şey söyledi. Kimseyi taklit etmeden. Sonra “bu kimin sesiydi?” dedi.' } }],
  nodes: {
    g6soguk: { set: 'ofis', mood: 'gergin', soguk: true, lines: [
      [N, 'Üç kâğıt öğütücü aynı anda çalışıyor. Ağızlarında mavi bir logo, yarım.'],
      [N, 'Otuz genç ellerini kaldırmış. Havada kâğıt tozu, kar gibi.'],
      [N, 'Gri bir yazıcının üstünde bir kaktüs. Tepsisi boş.'],
      [N, 'Bu tozdan önce bir yelek bir gecede dikilecek. Pazar akşamı. Vatan.']],
      next: 'f0' },

    f0: { set: 'resmi_daire', mood: 'gece', bolum: 'Bölüm 6 · Dokuzuncu Kat', on: ['rustem', 'duru', 'kuzey'], lines: [
      [N, 'Pazar akşamı. Vatan. Rüstem’in odası. Panoda kırk ikinci fotoğraf artık bir yüz. Bıyıklı, kalın kaşlı, sol kaşında bir yara. Altında bir isim. Ağzını hâlâ açmamış.'],
      [N, 'Rüstem’in masasında bir kâğıt. Mühürlü. Arama kararı. “Kat 9, Netiş Çağrı Hizmetleri. Pazartesi, saat on dört.”'],
      ['rustem', 'Savcı imzaladı. Ama on dörtte. Sabah adliyede başka bir dosyası varmış. On dörde kadar o katta ne olur, bilmiyorum. Cumartesi kuryeleri yakalandı. Savcı Bey biliyor. Bilen adam temizlik yapar.'],
      ['duru', 'O yüzden dokuzda içeride olacağım. İşbaşı. Kimliğim çantamda. Bir de bir kulaklık.'],
      ['rustem', 'Yasal olarak seni içeri sokamam. Sen kendi işine gidiyorsun. Ben bir şey bilmiyorum. Bir şey görürsen bana söylersin. Dokunmazsın. Kahramanlık yapmazsın. Tiyatro yapabilirsin.'],
      [N, 'Kuzey masanın kenarında. Kucağında bir poşet. Poşetin içinde bir yelek. Lacivert, arkasında beyaz harflerle: “SesNet Teknik Servis.” Setin kostüm bölümü bir gecede dikmiş.'],
      ['kuzey', 'Dokuzuncu katın santral dolabı yangın merdiveninin yanında. Duru’nun anlattığı krokiye göre. Bir teknisyen orada durursa kimse sormaz. Merdivenli adamı kimse durdurmaz.'],
      [N, 'Duru yeleğin yakasını yokluyor. Bir dikiş. Düzgün, gizli. “Bunu kim dikti?” diyor. Kuzey omuz silkiyor. “Kostümcüler dikti. Ama yakayı babaannem düzeltti. Dün gece. Gözlüğünü takıp.”'],
      [N, 'Rüstem yeleğe bakıyor. Sonra Kuzey’e. Sonra tavana. “Ben bu yeleği görmedim” diyor. “Kimse görmedi. Kimse kimseyi görmedi. On dörtte görüşürüz.”']],
      next: 'g6kanit' },

    // Mini oyun (kanıt): Rüstem savcıya ne götürecek?
    g6kanit: { set: 'resmi_daire', mood: 'gece', on: ['rustem', 'duru', 'kuzey'], lines: [
      ['rustem', 'Bir şey daha. Sabah savcıyı bir daha arayacağım. On dört geç. Elimde “ilginç”ten fazlası olmalı.'],
      ['duru', 'Ben ona Sabahat Teyze sesiyle bir sesli mesaj atayım. Ağlarım.'],
      ['rustem', 'Savcıya kimse ağlamaz. Savcı ağlatır.'],
      ['kuzey', 'Ben ona ışık tutarım. Savcılar iyi ışıkta daha hızlı imzalar.'],
      ['rustem', 'Işıkçı. Bu bir dizi değil.'],
      ['kuzey', 'Her şey bir dizi. Kimse ışığa bakmıyor, o kadar.'],
      ['duru', 'Kuzey haklı. Bu sezonun finali pazartesi.'],
      ['rustem', 'Pazartesi on dört. Final on dörtte.'],
      [N, 'Rüstem dürümünün kâğıdını katlıyor. Sana bakıyor. Ne vereceksin?']],
      ipucu: 'Bir savcı hisse değil, kayda bakar. Bir satır, bir sayaç, bir saat. Ya da bir kuryenin her sabah aynı turnikeden geçtiğini gösteren bir kart.',
      oyun: { tur: 'kanit', kim: 'rustem', soru: 'Rüstem’e savcı için ne veriyorsun?', esyalar: [
        { id: 'muzik', delil: 'muzik', sonuc: 'dogru', tepki: 'Videoyu açıyorsun. Satır, sayaç, dört nota. Rüstem sesi sonuna kadar açıyor. “Savcı bu müziği sabah yedide dinlesin” diyor.' },
        { id: 'kart', delil: 'kart', sonuc: 'dogru', tepki: 'Kartın son binişleri. Her sabah dokuzu çeyrek geçe Mecidiyeköy. Rüstem kartı ışığa tutuyor. “Kurye her sabah işe gidiyormuş” diyor. “Dokuzuncu kata.”' },
        { id: 'script', delil: 'script', sonuc: 'yanlis', tepki: 'Metni uzatıyorsun. Rüstem okuyor. “Bu metin herkeste var. Savcıda da var. Savcı da bunu okuyunca ilginç dedi.”' },
        { id: 'pecete', ad: 'Kanaryalı peçete', t: 'Kafede çizilen kroki. Dokuzuncu katın kapısında bir çarpı, yanında bir kanarya.', sonuc: 'komik', tepki: 'Rüstem peçeteye bakıyor. Kanaryaya. Sonra Duru’ya. “Savcıya kanarya mı götüreyim?” Duru “Uğur için” diyor.' }],
        sonucMetni: { dogru: 'Rüstem telefonuna bir not yazıyor: “Sabah yedi. Savcı.” Dürüm kâğıdını çöpe atıyor, ıskalıyor.', yanlis: 'Rüstem metni dosyaya geri koyuyor. “On dört” diyor. “On dört on dörttür.”', komik: 'Kuzey peçeteyi geri alıp cebine koyuyor. Rüstem bir şey demiyor. Bıyığının altında bir şey kıpırdıyor.' } },
      choices: [
        { t: 'Rüstem’e savcı için bir kayıt verdin.', to: 'g6kanit_iyi', sonuc: 'dogru', set: 'g6_savci_ikna', guven: { rustem: +1 }, adim: 'c6_dokuz.savci' },
        { t: 'Rüstem’in elinde yeni bir şey yok.', to: 'g6kanit_kotu', set: 'g6_savci_bos' }] },

    g6kanit_iyi: { set: 'resmi_daire', mood: 'gece', on: ['rustem', 'duru', 'kuzey'], lines: [
      ['rustem', 'Kırk bir fotoğraf, bir müzik. Bu panoya ilk defa bir ses asacağım.'],
      ['kuzey', 'Ses asılmaz. Ses kaydedilir.'],
      ['rustem', 'Işıkçı. Sen ışığına bak.']],
      next: 'f1' },

    g6kanit_kotu: { set: 'resmi_daire', mood: 'gece', on: ['rustem', 'duru', 'kuzey'], lines: [
      ['rustem', 'Peki. On dört. On dörde kadar kimse kahramanlık yapmıyor.'],
      [N, 'Duru yeleğin yakasını bir daha yokluyor. Kimse kahramanlık yapmayacak. Herkes yapacak.']],
      next: 'f1' },
    f1: { set: 'sokak', on: ['duru', 'kuzey'], tepki: [{ satir: 3, secenekler: [{ t: 'Sesin harika, Duru.', y: 1, ifade: 'utangac', cevap: 'Titriyor ama. Duyuyor musun?' }, { t: '(kulaklığı düzelt)', y: 0 }, { t: 'Vazgeçebilirsin hâlâ.', y: -1, cevap: 'Vazgeçersem kendime kızarım.' }] }], lines: [
      [N, 'Pazartesi. Sekizi elli. Mecidiyeköy. Plazanın önü. Turnikeler, kahve kuyrukları, sigara içen bir güvenlik görevlisi.'],
      [N, 'Duru bir ceket giymiş, gri, düz, sıkıcı. Saçlarını toplamış. Hırka yok. Mor şal yok. Yirmi yedi yaşında bir telesatış adayı. Yakasının içinde ten rengi bir kulaklık.'],
      [N, 'Kuzey lacivert yelekte. Elinde bir merdiven, belinde bir alet çantası, yakasında bir kart. Kart bir dizi setinin kartı ama ters takılmış. Kimse ters kartı okumaz.'],
      ['duru', 'Ses kontrol. Bir, iki. Bugün hava çok güzel. Netiş’te çalışmak benim hayalimdi. Teyzeleri aramaya bayılırım. Kusmak istiyorum.'],
      [N, 'Kulaklığında Duru’nun sesi. Sen on ikinci katta olacaksın, masanda, kendi kulaklığının yanında bir kulaklık daha. İki hat. Bir müşteri, bir arkadaş.'],
      [N, 'Kuzey merdiveni omzuna alıyor. Duru’ya bakıyor. Sonra sana. “Bir şey olursa” diyor, “yangın merdiveni. Dokuzla onun arası. Ben oradayım.”'],
      [N, 'Duru turnikeden geçiyor. Ziyaretçi kartı. Büyük bir rakam: 9. Asansör. Kapı kapanmadan önce dönüp sana bakıyor. Bir göz kırpıyor. Göz kırpması titriyor.']],
      next: 'f2' },

    f2: { set: 'ofis', on: ['serkan'], lines: [
      [N, 'On ikinci kat. Dokuz. Masan. Kulaklığın bir kulağında. Öbür kulağında Duru’nun hattı. Ekranında şikâyet hattının ilk çağrısı yanıp sönüyor.', 'serkan_soru'],
      [N, 'On ikinci kat. Dokuz. Masan. Kulaklığın bir kulağında. Öbür kulağında Duru’nun hattı. Ekranında ilk çağrı yanıp sönüyor.', '!serkan_soru'],
      [N, 'Bir müşteri bağırıyor. “Kargom üç gündür aktarma merkezinde! Aktarma merkezi nerede? Mars’ta mı?” Öbür kulağında Duru’nun ayak sesleri. Bir koridor. Bir cam kapı.'],
      [N, 'Yanındaki masaya yeni bir stajyer oturmuş. Duru’nun masası boş. Duru’nun yapışkan notları hâlâ ekranının kenarında. Biri yeni bir not eklemiş, kalemle: “Hasta mı?”'],
      [N, 'Cam bölmenin arkasında Serkan Bey. Bu sabah kravatı yok. Gömleğinin yakası açık. Masasının üstünde bir kahve, dokunulmamış. Ekranına bakıyor. Bir şey yazıyor, siliyor.'],
      [N, 'Duru’nun kulaklığından bir kadın sesi: “Hoş geldiniz, Duru Hanım. Ben Pelin. İnsan kaynakları. Şu masa sizin. Kulaklığınız, metniniz. Bugün sadece dinleyeceksiniz.”'],
      [N, 'Duru fısıldıyor, öksürür gibi: “Otuz dört masa. Hepsi genç. Hepsi kulaklıklı. Metinler masada, plastik dosyalarda. Duvarda bir pano. Pano değil. Bir tablo. Bugünün hedefi. Altı yüz bin.”'],
      [N, '“Altı yüz bin.” Altı yüz bin lira. Bir pazartesi. Bir katta. Otuz dört kulaklık.'],
      [N, 'Müşteri hâlâ bağırıyor. “Duyuyor musunuz beni?” Duyuyorsun. Bir de başka bir şey duyuyorsun. Duru’nun kulaklığından, uzaktan, cam bir kabinin içinden. Kibar, düzgün bir ses. “Görüşmemiz kayıt altındadır.”']],
      next: 'f3' },

    f3: { set: 'ofis', mood: 'gergin', on: ['duru'], lines: [
      [N, 'Saat on. Duru’nun kulaklığı senin kulağında. Dokuzuncu kat, üç kat aşağıda, kafanın içinde.'],
      [N, 'Duru anlatıyor. Fısıltıyla, metni okur gibi yaparak. Katın ortasında cam bir kabin. Ses yalıtımlı. İçinde tek bir masa, tek bir mikrofon. Kabinin kapısında bir yazı: “Hukuk Birimi.”'],
      ['duru', 'Kabinin içinde o. Asansördeki adam. Kömür grisi takım. Kulaklıkla konuşuyor. Gülümsüyor. Önünde bir kâğıt, bir isim listesi. İsimlerin yanında yaşlar. Yetmiş sekiz. Seksen bir. Yetmiş dört.'],
      [N, 'Duru bir yazıcının önünden geçiyor. Bir çıktı alıyormuş gibi yapıyor. Yazıcının tepsisinde bir tomar kâğıt. Sıcak. Yeni basılmış.'],
      ['duru', 'Bir liste. Sütunlar. Ad, soyad, yaş, telefon, adres, “son kargo tarihi”. Son kargo tarihi. En üstte bir logo. Mavi. Bir yol çizgisi. Bizim logomuz. Kargoyol.'],
      [N, 'Kargoyol’un logosu. Sizin müşterileriniz. Sizin aradığınız, sizi arayan, “kargom nerede” diyen yaşlılar. Bir başka katta, bir başka kulaklıkta.'],
      ['duru', 'Otuz yedinci satır. Sabahat Aydın. Yetmiş dört. Yeldeğirmeni. Son kargo tarihi: on dört kasım.'],
      [N, 'On dört kasım. Sabahat Teyze bir kargo için aramış. Kargoyol’u. On ikinci katı. Bir kulaklığı. Belki seninkini.'],
      [N, 'Duru bekliyor. Yazıcının önünde. Bir on saniye daha durursa biri fark edecek.']],
      ipucu: 'Bir liste bir yazıcıda. Ne yaptığın, bu listenin bir başkomiserin elinde mi yoksa bir öğütücünün ağzında mı biteceğini belirler.',
      choices: [
        { t: '“Telefonunla çek. Sadece ilk sayfayı ve otuz yedinci satırı. Hızlı.”', to: 'f3b', set: 'liste_foto', adim: 'c6_dokuz.liste', delil: 'liste', guven: { rustem: +1 } },
        { t: '“Bir sayfasını al. Metninin arasına koy.”', to: 'f3b', set: 'liste_al', adim: 'c6_dokuz.liste', delil: 'liste', guven: { duru: +1, rustem: -1 } },
        { t: '“Dokunma. Yerini söyle, Rüstem on dörtte alsın.”', to: 'f3b', set: 'liste_rustem', guven: { duru: +1 } }] },

    f3b: { set: 'ofis', mood: 'gergin', on: ['duru'], lines: [
      [N, 'Duru telefonunu metin dosyasının arkasına alıyor. Bir klik. İki. Yazıcı bir sayfa daha basıyor, gürültüyle. Kimse bakmıyor. Duru telefonunu cebine koyuyor. Sana bir fotoğraf geliyor. Otuz yedinci satır. Bulanık ama okunur.', 'liste_foto'],
      [N, 'Duru bir sayfayı çekiyor. Metin dosyasının arasına sokuyor. Dosyayı göğsüne bastırıyor. Biri yanından geçiyor. Durmuyor. Duru’nun nefesi kulağında, hızlı. “Aldım” diyor. “Bir sayfa. Kâğıdın sıcaklığı hâlâ elimde.”', 'liste_al'],
      [N, 'Duru yazıcıdan uzaklaşıyor. Masasına dönüyor. “Yazıcının sağ tepsisi” diyor. “Gri yazıcı. Üstünde bir kaktüs var.” Rüstem’e yazıyorsun. Rüstem’den bir kelime: “Kaktüs?”', 'liste_rustem'],
      [N, 'Yan masadaki genç Duru’ya dönüyor. Yirmi bir, yirmi iki. Bir küpe, bir dövme, yorgun gözler. “İlk gün mü?” diyor. Duru başını sallıyor.'],
      [N, 'Genç fısıldıyor: “Bir tavsiye. Hukuk Birimi kabinine çağırırlarsa gülümse. Cüneyt Bey gülümseyeni sever. Gülümsemeyeni kuryeliğe yollar. Kuryelik kötü. Kurye yakalanır.”'],
      [N, '“Cüneyt Bey.” Bir isim. Kulaklığında, üç kat aşağıdan. Asansördeki adamın adı.'],
      [N, 'Rüstem’e yazıyorsun. Bir isim. Cevap bir dakika sonra geliyor: “Cüneyt. Soyadı lazım. Bir de bir yüz. Bir de bir yer. Sonra bir de bir kelepçe.”']],
      next: 'f3c' },

    f3c: { set: 'kafe', on: ['cuneyt'], tepki: [{ satir: 2, secenekler: [{ t: 'Limon iyi gelir.', y: 1, ifade: 'notr', cevap: 'Her şeye. Bir tek yalana gelmez.' }, { t: '(kahveni al)', y: 0 }, { t: 'Sizi tanıyor muyum?', y: -1, cevap: 'Asansörden. Hep asansörden.' }] }], lines: [
      [N, 'On bir. Plazanın zemin katı. Bir kahveci. Cam bir vitrin, kurabiyeler, kulaklıklı insanlar. Nefes almak için indin. Beş dakika.'],
      [N, 'Kasada bir adam. Kömür grisi takım. Limonata söylüyor. Taze sıkılmış. “Buzsuz” diyor. Kolonyası limon. Limonatası limon. Sesi radyo.'],
      ['cuneyt', 'Günaydın. On ikinci kattansınız değil mi? Kargoyol. Asansörde görüyorum sizi. Hep yorgun. Çağrı merkezi zor iş. Sesinizi korumanız lazım. Limonlu bir şey için.'],
      [N, 'Elin bardağında. Kahven sıcak. Elin soğuk. Adam limonatasını alıyor. Pipetle bir yudum. Gözleri vitrinde, kurabiyelerde.'],
      ['cuneyt', 'Ben de çağrı merkezinde başladım. Yıllar önce. Bir sigorta şirketi. Bir şey öğrendim orada. İnsanlar seni görmüyorsa, sesine inanır. Sesin iyiyse, her şeye inanır.'],
      [N, 'Adam bir kurabiye seçiyor. Fıstıklı. Kasiyere uzatıyor. Sonra sana dönüyor. Kurabiyeyi sana uzatıyor. “Sabır kurabiyesi” diyor. “Bugün hak ettiniz.”'],
      [N, 'Sabır lokumu. Duru’nun lokumu. İlk günün son çağrısından sonra, masanın altından.', 'cagri_uzun'],
      [N, 'Sabır. Duru’nun ekranındaki yapışkan not. “Sabır. Nefes. İstifa yok.”', 'cagri_kisa'],
      [N, 'Adam gidiyor. Asansörlerin önünde bir an duruyor. Dokuzuncu katın düğmesine basıyor. Kapı kapanmadan önce limonatasını kaldırıyor. Bir kadeh gibi.'],
      [N, 'Kurabiye elinde. Fıstıklı. Yemiyorsun. Kulağında Duru’nun sesi: “Neredesin? Kabin boşaldı bir dakika. Şimdi döndü. Limonata içiyor.”']],
      next: 'f4' },
    f4: { set: 'ofis', on: ['serkan'], lines: [
      [N, 'On bir buçuk. On ikinci kat. Serkan Bey cam bölmesinden çıkıyor. Elinde tablet yok. Elinde bir şey var, küçük. Avucunun içinde.'],
      [N, 'Serkan Bey masaların arasından geçiyor. Senin masanın yanından. Bir an duruyor. Ekranına bakıyor. Şikâyet hattı ya da normal hat. Ortalaman. Yüzüne bakmıyor.'],
      [N, 'Avucunun içindeki şey bir an görünüyor. Bir USB bellek. Mavi. Kargoyol’un promosyon belleklerinden. Üstünde logo.'],
      [N, 'Serkan Bey asansörlere yürüyor. Bir asansörün düğmesine basıyor. Aşağı oku. Bekliyor. Ayağını yere vuruyor.'],
      [N, 'Kulağında Duru: “Ne oluyor? Sesin değişti.” Kulağında müşteri: “Alo? Hâlâ orada mısınız?” Kulağında kalbin.']],
      ipucu: 'Bir takım lideri, bir bellek, bir asansör. Onu nasıl izlediğin, bu adamın nereye gittiğini kimin göreceğini belirler.',
      choices: [
        { t: 'Müşteriyi beklemeye al. Kalk. Merdivenlerden in, dokuzuncu katın kapısına.', to: 'f4b', set: 'serkan_takip', adim: 'c6_dokuz.serkan', guven: { duru: +1 } },
        { t: 'Kuzey’e yaz: “Serkan Bey iniyor. Mavi USB. Yangın kapısının camından bak.”', to: 'f4b', set: 'serkan_kuzey', adim: 'c6_dokuz.serkan', guven: { kuzey: +1, rustem: +1 } },
        { t: 'Kalk. Serkan Bey’in boş masasına bak. Ekranı kilitli mi?', to: 'f4b', set: 'serkan_masa', guven: { rustem: +1 } }] },

    f4b: { set: 'apartman', mood: 'gergin', on: ['kuzey', 'serkan'], lines: [
      [N, 'Yangın merdiveni. Gri basamaklar, yeşil bir çıkış işareti, bir sigara izmariti. Üç kat aşağı. Koşmuyorsun, koşarsan duyulur. Dokuzuncu katın yangın kapısı. Küçük, telli bir cam.', 'serkan_takip'],
      [N, 'Camın öbür yanında koridor. Asansör açılıyor. Serkan Bey iniyor. Cam kapıya yürüyor. Netiş’in kapısı. Biri içeriden açıyor. Kömür grisi takım. Serkan Bey belleği uzatıyor. Cüneyt Bey alıyor. İkisi de gülümsemiyor.', 'serkan_takip'],
      [N, 'Yangın merdiveninde, bir basamak aşağıda, lacivert yelekli biri. Kuzey. Seni görünce yerinden sıçrıyor. Elindeki tornavidayı düşürüyor. Tornavida basamaklardan aşağı, tıngır mıngır, üç kat.', 'serkan_takip'],
      [N, 'Kuzey’in cevabı on saniyede geliyor: “Gördüm. Asansörden indi. Netiş’in kapısı. Kömür grisi takımlı adam açtı. Belleği verdi. Fotoğrafı çektim. İkisinin yüzü de görünüyor. Ellerim titriyor, bulanık olabilir.”', 'serkan_kuzey'],
      [N, 'Bir fotoğraf geliyor. Telli bir camın arkasından. Bulanık. Ama bir mavi bellek, iki el, iki yüz. Biri senin takım liderin.', 'serkan_kuzey'],
      [N, 'Serkan Bey’in cam bölmesi. Kapı açık. Ekranı açık. Kilitli değil. Ekranda Kargoyol’un müşteri sistemi. Bir filtre: “Yaş: 65+. İletişim tercihi: telefon.” Altında bir buton: “Dışa aktar.” Butonun yanında bir saat. On bir otuz iki. Bugün.', 'serkan_masa'],
      [N, 'Ekranın fotoğrafını çekiyorsun. Elin titriyor. Cam bölmenin dışından bir stajyer bakıyor. Gülümsüyorsun. Stajyer de gülümsüyor. Masana dönüyorsun. Kulaklığında hâlâ bekleme müziği. Kendi müşterin, beklemede, dört nota dinliyor.', 'serkan_masa'],
      [N, 'Kulağında Duru’nun sesi, ilk defa titreyerek: “Kabinden çıktı. Bana bakıyor. Bana doğru geliyor.”']],
      next: 'f5' },

    f5: { set: 'ofis', mood: 'gergin', on: ['cuneyt', 'duru'], lines: [
      [N, 'Duru’nun kulaklığından Cüneyt Bey’in sesi. Asansördeki ses. Savcı Bey’in sesi. Bu sefer yakından. Duru’nun yanında.'],
      ['cuneyt', 'Duru Hanım. Hoş geldiniz. Sesinizi telefonda dinledim, çok beğendim. Güven veren bir ses. Bir deneme yapalım mı? Benim kabinimde. Bir arama. Gerçek.'],
      [N, 'Kabinin kapısı kapanıyor. Duru’nun kulaklığı hâlâ açık. Sesler daha net. Cam bir kabin. İki kişi. Bir mikrofon.'],
      ['cuneyt', 'Metin önünüzde. Sadece okuyacaksınız. Siz “Emniyetten arıyorum” diyeceksiniz, sonra bana aktaracaksınız. Gerisini ben yaparım. Yetmiş sekiz yaşında bir hanımefendi. Ankara’da bir torunu var, askerde.'],
      [N, 'Yetmiş sekiz. Ankara’da bir torun. Askerde.'],
      ['cuneyt', 'Nevin Hanım. Çok tatlı bir kadın. Geçen hafta kargo şirketine bir kazak için aramış. Lavantalı bir kazak. Biz de onu arayacağız.'],
      [N, 'Nevin Hanım. Lavanta. Kars. Çimen yeşili. Yedi dakika kırk iki saniye ya da iki dakika on bir.'],
      [N, 'Duru’nun nefesi kulağında. Hızlı. Önünde bir telefon. Yanında Cüneyt Bey. Bir numara tuşlanıyor. Çalıyor. Senin ne diyeceğini bekliyor. Bir saniyen var.']],
      ipucu: 'Bir dolandırıcı, bir arkadaşının ağzından seninle konuştuğun bir kadını arıyor. O bir saniyede ne yaptığın, Nevin Hanım’ın o telefonu nasıl kapatacağını belirler.',
      choices: [
        { t: 'Kendi telefonunla Nevin Hanım’ı ara. Şimdi. Onlardan önce. “Ben Kargoyol’dan. Lavantayı konuşmuştuk.”', to: 'f5r', set: 'nevin_sen', adim: 'c6_dokuz.nevin', guven: { sabahat: +1 } },
        { t: 'Duru’ya fısılda: “Metni oku ama yanlış oku. ‘Savcı’ yerine ‘sahte’ de.”', to: 'f5b', set: 'nevin_kod', adim: 'c6_dokuz.nevin', guven: { duru: +2 } },
        { t: 'Duru’ya fısılda: “Kötü oku. Kekele. Kapattır kendini.”', to: 'f5b', set: 'nevin_kotu', guven: { duru: +1 } }] },

    f5r: { set: 'ofis', on: [], lines: [
      [N, 'Kendi telefonundan arıyorsun. Kargoyol’un sisteminden numara. Bir çalış. İki. Nevin Hanım açıyor. “Alo?” Arkada kanarya.'],
      [N, '“Nevin Hanım, Kargoyol’dan arıyorum. Lavantayı konuşmuştuk. Torununuz Kars’ta.” Bir sessizlik.']],
      route: [['cagri_uzun', 'f5u'], ['', 'f5k']] },

    f5u: { set: 'ofis', on: [], lines: [
      [N, '“Sen misin kızım, oğlum? Çorap giydin mi?” Tanıdı. Yedi dakika kırk iki saniye. Hatırladı.'],
      [N, '“Nevin Hanım, şimdi biri arayacak. Savcıyım diyecek. Kapatın. Sonra kimseye kapıyı açmayın.” Nevin Hanım: “Kapatırım. Sana inanırım. Lavantayı konuşan yalan söylemez.”'],
      [N, 'Kapatıyorsun. Duru’nun kulaklığından bir çalma sesi. Nevin Hanım’ın hattı. Bir kere. İki. Açılıyor. “Alo” bile demeden kapanıyor.']],
      next: 'f5b' },

    f5k: { set: 'ofis', on: [], lines: [
      [N, '“Kimsin sen? Kargo mu? Kargocular yalan söyler. Hep yarın derler.” Hat kapanıyor. İki dakika on bir saniye. Seni hatırlamıyor. Neden hatırlasın.'],
      [N, 'Bir daha arıyorsun. Meşgul. Duru’nun kulaklığından bir ses: Nevin Hanım’ın hattı bağlandı. Öbür tarafa. Duru metni okumaya başlıyor, titrek.'],
      [N, 'Nevin Hanım bir şey soruyor. Duru kekeliyor. Cüneyt Bey hattı devralıyor. Kibar, düzgün. Sonra Nevin Hanım’ın sesi: “Torunuma bir şey mi oldu?” Sonra kanarya. Sonra hat kapanıyor. Nevin Hanım kapattı. Neden kapattığını kimse bilmiyor.']],
      next: 'f5b' },

    f5b: { set: 'ofis', mood: 'gergin', on: ['cuneyt', 'duru'], lines: [
      [N, 'Duru okuyor. Metni. Titrek ama düzgün. “Nevin Hanım, Emniyet Müdürlüğü’nden arıyorum. Sizi sahte...” Duraksıyor. “...Savcı Bey’e bağlıyorum.” Bir saniyelik kayma. Nevin Hanım’ın sesi: “Sahte mi dedin kızım?” Hat kapanıyor. Nevin Hanım kapattı.', 'nevin_kod'],
      [N, 'Duru kekeliyor. Metni ters okuyor. Bir satırı iki kere. Bir kelimeyi yanlış. Nevin Hanım: “Kızım, ne diyorsun anlamıyorum. Kargo için mi?” Duru: “Hayır, şey, ben...” Nevin Hanım: “Ben sonra ararım.” Hat kapanıyor.', 'nevin_kotu'],
      [N, 'Kabinde bir sessizlik. Uzun. Duru’nun nefesi. Cüneyt Bey’in nefesi. Bir kalem bir masaya bırakılıyor.'],
      ['cuneyt', 'İlk gün. Olur. Herkes ilk gün korkar. Ben de korkmuştum. Bir avukatlık bürosunda stajyerdim. Bir müvekkili ilk aradığımda kekelemiştim. Sonra alıştım. İnsan her şeye alışır.'],
      [N, 'Cüneyt Bey kalkıyor. Kabinin kapısını açıyor. Duru’ya yol veriyor. Duru çıkarken bir şey daha söylüyor, alçak sesle. “Hırkanız yok bugün Duru Hanım. Mor hırkanız.”'],
      [N, 'Duru’nun kulaklığında bir şey çatırdıyor. Duru elini yakasına götürüyor. Kulaklığın kablosu. Görünmüş mü?']],
      next: 'f6' },

    f6: { set: 'apartman', mood: 'gergin', on: ['kuzey'], lines: [
      [N, 'Saat bir on. Cüneyt Bey’in telefonu çalıyor. Duru’nun kulaklığından duyuyorsun. Kısa bir konuşma. Üç kelime. Sonra Cüneyt Bey’in sesi, katın ortasında, yüksek, ilk defa yüksek: “Temizlik. Hemen.”'],
      [N, 'Kat bir anda değişiyor. Duru anlatıyor, nefes nefese. Kâğıt öğütücüler çalışıyor. Üç tane. Gençler metin dosyalarını öğütücülere yediriyor. Biri bilgisayarların kablolarını söküyor.'],
      [N, 'Rüstem’e yazıyorsun. “Temizlik başladı. Biri haber verdi.” Rüstem’in cevabı: “On üç kırk beşte oradayız. Savcı kararı öne aldı. Beş dakika. Dayanın.”'],
      [N, 'Dün gece Rüstem’e verdiğin kayıt sabah yedide savcının masasındaymış. Karar o yüzden öne alındı. Ama beş dakika, beş dakikadır.', 'g6_savci_ikna'],
      [N, 'Dün gece Rüstem’in eline yeni bir şey vermemiştin. Karar yine de öne alındı, kuryeler yakalandığı için. Beş dakika geç.', 'g6_savci_bos'],
      [N, 'Kuzey’den bir mesaj, büyük harflerle: “BİRİ YANGIN MERDİVENİNDEN İNİYOR. GRİ TAKIM. ÇANTASI VAR.”'],
      [N, 'Yangın merdiveni. Kuzey dokuzuncu katın sahanlığında, lacivert yeleğiyle, merdiveninin yanında. Kapı açılıyor. Cüneyt Bey çıkıyor. Elinde deri bir çanta. Kuzey’i görüyor.'],
      [N, 'Bir teknisyen. Bir merdiven. Merdivenli adamı kimse durdurmaz. Ama merdivenli adam birini durdurabilir.'],
      [N, 'Kuzey merdiveni yan çeviriyor. Basamakların önüne. Cüneyt Bey bir an duruyor. Kuzey’in yeleğine bakıyor. “SesNet” diyor. Gülümsüyor. “Santral arızası mı? Kötü zamanlama.”'],
      [N, 'Cüneyt Bey merdivenin üstünden geçmeye çalışıyor. Kuzey bir adım atıyor. Cüneyt Bey çantasını Kuzey’in göğsüne savuruyor. Kuzey merdivenle birlikte basamaklara düşüyor.']],
      next: 'f6b' },

    f6b: { set: 'sokak', mood: 'gergin', on: ['kuzey'], lines: [
      [N, 'Yangın merdiveninden koşuyorsun. On ikiden dokuza. Dokuzdan aşağı. Kuzey sahanlıkta, merdivenin altında, kolunu tutuyor. Yüzü bembeyaz. “İyiyim” diyor. “Git. Otopark.”'],
      [N, 'Eksi iki. Otopark. Beton, floresan, bir yağ kokusu. Bir rampa. Rampanın başında beyaz bir araba. Motoru çalışıyor. Farları kapalı.'],
      [N, 'Beyaz araba. İlk gecenin arabası. Yağmurun altında, sokağın karşısında, iki kere yanıp sönen farlar.'],
      [N, 'Cüneyt Bey arka kapıyı açıyor. Biniyor. Kapı kapanmadan önce seni görüyor. Rampanın dibinde, nefes nefese. Gülümsüyor. Bir el sallıyor. Kibar.'],
      [N, 'Araba rampadan çıkıyor. Bariyer kalkıyor. Bariyerin görevlisi selam veriyor.'],
      [N, 'Telefonunu kaldırıyorsun. Plakayı çekiyorsun. Arka cam. Bulanık. Bir harf, iki rakam. Belki.'],
      [N, 'Yukarıdan siren sesleri. On üç kırk beş. Rüstem geldi. Beş dakika geç.']],
      next: 'f7' },

    f7: { set: 'ofis', mood: 'gergin', on: ['rustem', 'duru'], lines: [
      [N, 'Dokuzuncu kat. Cam kapı açık. Otuz dört masa. Otuz genç, ayakta, elleri havada. Kâğıt öğütücülerin ağzı dolu. Yerde metin dosyaları, yarısı kıyılmış. Havada bir kâğıt tozu.'],
      [N, 'Rüstem katın ortasında. Elinde arama kararı. Yanında altı polis. Etrafına bakıyor. Cam kabine. Boş. Masada bir mikrofon, kablosu sökülmüş.'],
      [N, 'Duru bir köşede, ellerini kaldırmış, diğerleri gibi. Rüstem onu görüyor. Bir şey demiyor. Bir polise başıyla bir işaret yapıyor. Polis Duru’yu da kelepçesiz bir şekilde kenara alıyor. Herkes gibi. Kimse fark etmesin diye.'],
      ['rustem', 'Hukuk Birimi. Hukuk. Birimi. Bir dolandırıcılık şebekesinin hukuk birimi. Otuz yıldır bu işi yapıyorum, ilk defa hukuk birimi gördüm.'],
      [N, 'Gençlerden biri ağlıyor. Yirmi yaşında. Bir polis ona su veriyor. Genç suyu içmeden konuşmaya başlıyor. “Ben sadece metni okudum. Hukuk Birimi’ne aktardım. Hep aktardım. Sonrasını bilmiyordum.” Polis başını sallıyor. Hepsi aynı şeyi söylüyor.'],
      [N, 'Rüstem gri yazıcının yanına gidiyor. Üstünde bir kaktüs. Tepsiye bakıyor. Boş. Öğütücünün ağzına bakıyor. Mavi bir logonun yarısı. Bir yol çizgisi.'],
      [N, 'Rüstem’in yüzü sana dönüyor. “Kaktüs” diyor. “Kaktüs burada. Liste yok.”', 'liste_rustem'],
      [N, 'Rüstem’in telefonu titriyor. Bakıyor. Duru’nun gönderdiği ya da Duru’nun dosyasından çıkan bir sayfa. Otuz yedinci satır. Rüstem bir süre bakıyor. “Kaktüsün listesi bu” diyor. “Bunu öğütemediler.”', '!liste_rustem'],
      ['duru', 'Biri aradı. Saat bir on. Cüneyt Bey üç kelime dinledi. Sonra “temizlik” dedi. Biri ona haber verdi. Arama kararını bilen biri. Ya da birinin bildiğini bilen biri.'],
      [N, 'Rüstem bir şey söylemiyor. Ama sana bakıyor. Sonra tavana. On ikinci kata.']],
      next: 'g6sira' },

    // Mini oyun (sıra): Rüstem günü saat saat istiyor.
    g6sira: { set: 'ofis', mood: 'gergin', on: ['rustem', 'duru'], lines: [
      ['rustem', 'Tutanak lazım. Saat saat. Kim neyi ne zaman gördü. Sen on ikinci kattan her şeyi duydun.'],
      ['duru', 'Ben de oradaydım ama ben metin okuyordum. Ben hep metin okuyorum.']],
      ipucu: 'Yazıcı sabah on, USB on bir buçuk. Nevin Hanım’ın araması temizlikten önce. Telefon bir on, merdiven ondan sonra, araba en son.',
      oyun: { tur: 'sira', soru: 'Bugünü Rüstem’in tutanağına sırayla yaz.', hata: 3, kartlar: [
        'Saat on: Duru yazıcıda otuz yedinci satır.',
        'On bir buçuk: Serkan Bey’in avucunda mavi USB.',
        'Cüneyt Bey Nevin Hanım’ı aratıyor.',
        'Bir on: üç kelimelik telefon. “Temizlik.”',
        'Yangın merdiveninde Kuzey düşüyor.',
        'Beyaz araba rampadan çıkıyor.'] },
      choices: [
        { t: 'Günü Rüstem’in tutanağına sırayla yazdın.', to: 'g6sira_iyi', sonuc: 'dogru', set: 'g6_rustem_saat', guven: { rustem: +1 }, adim: 'c6_dokuz.sira' },
        { t: 'Tutanakta saatler birbirine girdi.', to: 'g6sira_kotu', set: 'g6_rustem_karisik' }] },

    g6sira_iyi: { set: 'ofis', mood: 'gergin', on: ['rustem', 'duru'], lines: [
      ['rustem', 'Bir on. Üç kelime. Bir telefon. O telefonu kim açtı, onu bulacağım.'],
      [N, 'Rüstem tutanağın üstüne bir şey yazıp daire içine alıyor. Okuyamıyorsun. Kalemi tavana doğru tutuyor bir an.']],
      next: 'f8' },

    g6sira_kotu: { set: 'ofis', mood: 'gergin', on: ['rustem', 'duru'], lines: [
      ['duru', 'USB önceydi. Ben yazıcıdayken Serkan Bey daha inmemişti. Ben de karıştırdım ama.'],
      ['rustem', 'Herkes karıştırır. Ben düzeltirim. Otuz yıldır tutanak düzeltiyorum.']],
      next: 'f8' },
    f8: { sure: 10, set: 'sokak', mood: 'gece', on: ['duru', 'kuzey'], lines: [
      [N, 'Akşam yedi. Mecidiyeköy metrobüs durağının üst geçidi. Aşağıda stop lambaları, bir nehir. Kuzey’in kolu askıda. Çıkık değil, burkulma. Bir sette çalışan biri için kötü haber.'],
      [N, 'Duru korkuluğa yaslanmış. Gri ceket hâlâ üstünde. Saçları dağılmış. Bütün gün emniyette ifade verdi. Bir tanık olarak. Bir aday olarak. Bir ilk gün çalışanı olarak.'],
      ['duru', 'Altı yüz bin. Bir günün hedefi. Otuz dört kişi. Hepsi benim yaşımda. Biri bana tavsiye verdi. “Gülümse.” Gülümseyeni severmiş. Ben gülümsedim. Kabinin içinde. Nevin Hanım’ı ararken.'],
      [N, 'Duru gülmeye başlıyor. Sonra gülmesi değişiyor. Elleriyle yüzünü kapatıyor. Omuzları titriyor.'],
      [N, 'Kuzey bir adım atıyor. Sonra duruyor. Sana bakıyor. Sağlam kolu havada, yarı yolda.']],
      ipucu: 'Duru ağlıyor ve Kuzey’in eli havada. Kimin ne yaptığı, bu üçlünün bu geceden sonra nasıl duracağını belirleyebilir.',
      choices: [
        { t: 'Duru’ya sarıl. Uzun.', to: 'f8b', set: 'duru_saril', adim: 'c6_yan.duru', guven: { duru: +2 } },
        { t: 'Kuzey’e başınla işaret et. “Sen.”', to: 'f8b', set: 'duru_kuzey', guven: { kuzey: +1, duru: +1 } },
        { t: 'Bir şey yapma. Duru’nun yanında dur. Korkuluğa yaslan. Aşağıya bak.', to: 'f8b', set: 'duru_sus', varsayilan: true, adim: 'c6_yan.duru', guven: { duru: +1 } }] },

    f8b: { set: 'sokak', mood: 'gece', on: ['duru', 'kuzey'], lines: [
      [N, 'Duru’ya sarılıyorsun. Duru bir an kaskatı, sonra bırakıyor. Yüzü omzunda. Gri ceketi seninkine sürtünüyor. Bir metrobüs geçiyor altınızdan, bir rüzgâr. Duru bırakmıyor.', 'duru_saril'],
      ['duru', 'Bir gün bunu da bir oyuna yazacağım. Ama sen oynayacaksın. Ben değil. Ben bir daha o kabine giremem.', 'duru_saril'],
      [N, 'Kuzey sağlam koluyla Duru’nun omzuna dokunuyor. Duru dönüp ona bakıyor. Sonra başını Kuzey’in göğsüne yaslıyor. Kuzey sana bakıyor, Duru’nun saçının üstünden. Bir teşekkür. Bir soru. İkisi birden.', 'duru_kuzey'],
      [N, 'Korkuluğa yaslanıyorsun. Duru’nun yanında. Bir şey demiyorsun. Duru bir süre ağlıyor, sonra burnunu çekiyor. Sonra omzunu omzuna yaslıyor. “Sağ ol” diyor. “Bir şey demediğin için.”', 'duru_sus'],
      [N, 'Aşağıda metrobüsler. Kırmızı, beyaz, kırmızı. Bir yerlerde bir beyaz araba, plakasının bir harfi, iki rakamı.'],
      [N, 'Kuzey telefonunu çıkarıyor. Yangın kapısının camından çektiği fotoğraf. İki el, bir bellek, iki yüz.', 'serkan_kuzey'],
      [N, 'Telefonunda Serkan Bey’in ekranı. Bir filtre. “65+.” Bir buton. “Dışa aktar.” Bir saat. On bir otuz iki.', 'serkan_masa'],
      [N, 'Gözlerinin önünde hâlâ telli bir cam. Bir koridor. Bir mavi bellek. Bir el uzanıyor, bir el alıyor.', 'serkan_takip'],
      [N, 'Takım liderin. Ortalama görüşme süresi üç dakikanın altına inecek. Gülümseyerek konuşun. Karşı taraf duyar.']],
      next: 'f9' },

    f9: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Gece on bir. Evin. Kombi tıkırdıyor. Lokum kutusu boş. Mutfak masasında sahte bir çeyrek. Kuzey’in cebinden çıkmış.', 'set_yagmur'],
      [N, 'Gece on bir. Evin. Kombi tıkırdıyor. Lokum kutusu boş. Mutfak masasında bir yapışkan not. Duru’nun. “Sabır. Nefes. İstifa yok.”', '!set_yagmur'],
      [N, 'Kendi telefonun titriyor. Bir e-posta. İş adresinden.'],
      [N, 'Serkan Bey’den bir e-posta: “Yarın sabah dokuzda odama gel. Konuşalım. Sadece ikimiz. Kimseye söyleme. Senin için önemli. S.”'],
      [N, 'Bir dakika sonra bir mesaj daha. Bilinmeyen bir numara.'],
      [N, 'Bilinmeyen bir numaradan bir mesaj: “Ben Tayfun. Bugün bir katı bastılar dediler. Ben orada değildim. Kuryeleri başka yere aldılar. Bir düğün salonu. Bayrampaşa. Annemin evine yakın. Ayın on yedisi emekli maaşı günü. Hepsi orada olacak. Ben de.”'],
      [N, 'Rüstem’den bir mesaj: “Bir on. Senin tutanağın. O telefonu kimin açtığını bulacağım. Sen uyu.”', 'g6_rustem_saat'],
      [N, 'Rüstem’den bir mesaj: “Tutanağını düzelttim. Bir on. Yarın konuşuruz.”', 'g6_rustem_karisik'],
      [N, 'Tuşlu telefon masada. Sessiz. Bütün gün sessiz.'],
      [N, 'Sonra çalıyor. Ekranda bir isim değil. Bir numara. Başında artı kırk dört. Bir yurt dışı kodu. Açıyorsun. Müzik yok. Dört nota yok. Sadece bir nefes. Sonra o ses.'],
      [N, 'Cüneyt Bey: “Pencereye üç masa uzak. Ortalaman üç dakika elli. Yarın Serkan Bey’e iyi davran. O seni çok seviyor. Ben de sevmeye başladım.”']],
      gelecek: 'Serkan Bey bir kapıyı kapatıyor ve sana bir terfi uzatıyor, sistemde on dört kasımda senin açtığın bir kayıt ertesi sabah biri tarafından dışarı aktarılmış ve Tayfun bir çay bahçesinde seni bekliyor.' }
  }
};
