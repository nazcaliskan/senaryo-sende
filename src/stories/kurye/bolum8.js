import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 8: "Uygulamayı Kapat"
// Kanon ve karar omurgası: docs/KURYE_KANON.md.
// Önceki bölümlerden okunan: k7_santral_*, k7_aksam_*, k3_kaptan_kayit, k4_sozcu_evet, k5_kaza_paylas, k6_fon_imza, unlu.
// Büyük kararlar:
//   k8_burak_imza / k8_burak_ret / k8_burak_pazarlik (if k3_kaptan_kayit)   Burak'ın son teklifi
//   k8_kamera_kol / k8_kamera_askiya / k8_kamera_cemo                       canlı yayında
// Yerel ama 9. bölümün okuduğu: sali_mutfak / sali_sokak / sali_balkon (salı günü nerede duracaksın).
// Mini oyunlar: h0 süreli karar · g8ara eylem gecesi santrali hazırla (ara).

export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  onceki: [
    ['Mahalle Kuryesi’nin santraline oturdun. Telefonlar sende.', 'k7_santral_evet'],
    ['Santrale oturmadın. Alçı çıkınca Kapıda’ya döneceksin.', 'k7_santral_hayir'],
    ['Pazartesi gecesini Mert’le, onun şarkısını dinleyerek geçirdin.', 'k7_aksam_mert'],
    ['Pazartesi gecesi Selin’le Yağmur’u annene götürdün.', 'k7_aksam_selin'],
    ['Pazartesi gecesi annenle babanın gömleğinden pankart askısı yaptınız.', 'k7_aksam_yalniz'],
    ['Dolandırıcıların yeni tarihi salı saat üç. Görevli yeni biri: K.']],
  gorevler: [
    { id: 'k8_kapat', ad: 'Uygulamayı kapat', alt: 'Cuma akşamı saat sekizde ekranlar kararacak. Ondan önce Saadet Hanım’ın ifadesi, santral ve Burak var.',
      adimlar: [{ id: 'saadet', ad: 'Saadet Hanım’ın ifadesinde yanında ol' }, { id: 'santral', ad: 'Santrali cumaya hazırla' }, { id: 'burak', ad: 'Burak’ın odasından çık' }], gerek: 2,
      odul: { not: 'Cuma akşamı hazır.' } }],
  nodes: {
    g8soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Mecidiyeköy, cuma akşamı, saat sekiz. Dört yüz kuryenin gidonundaki dört yüz ekran aynı anda kararıyor.'],
      [N, 'Meydanda bir an sadece motorların rölanti sesi kalıyor. Sonra biri kornaya basıyor, sonra hepsi.'],
      [N, 'Kalabalığın ortasında bir kamera ışığı yanıyor ve birinin yüzüne dönüyor.']],
      next: 'h0' },

    h0: { set: 'resmi_daire', bolum: 'Bölüm 8 · Uygulamayı Kapat', on: ['saadet', 'hulya'], lines: [
      [N, 'Çarşamba sabahı dolandırıcılık bürosunda Saadet Hanım ifade veriyor. Hülya Komiser yazıyor, kaktüs masanın köşesinde duruyor.'],
      [N, 'Saadet Hanım bilezikleri tek tek masaya diziyor. Her birinin yılını sesli söylüyor: bin dokuz yüz seksen yedi, seksen sekiz, seksen dokuz.'],
      [N, 'İki bin bire gelince duruyor. O yıl bir bilezik yok. Rauf o yıl hastanedeymiş.'],
      [N, 'Saadet Hanım’ın sesi kesiliyor. Hülya kalemini bırakıp bekliyor. Herkes sana bakıyor.']],
      sure: 10,
      ipucu: 'Bazen birinin cümlesini tamamlamak, bazen de onun yerine susmak gerekir.',
      choices: [
        { t: 'Saadet Hanım’ın elini tut.', to: 'h0b', set: 'ifade_el', guven: { saadet: +1 }, adim: 'k8_kapat.saadet' },
        { t: '“Rauf Bey o yıl ne derdi Saadet Hanım?”', to: 'h0b', set: 'ifade_rauf', guven: { saadet: +1 }, adim: 'k8_kapat.saadet' },
        { t: 'Sus, bekle.', to: 'h0b', set: 'ifade_sus', adim: 'k8_kapat.saadet', varsayilan: true }] },

    h0b: { set: 'resmi_daire', on: ['saadet', 'hulya'], lines: [
      [N, 'Saadet Hanım elini sıkıyor, sonra bırakıyor. “İki bin iki” diye devam ediyor. Sesi yerine gelmiş.', 'ifade_el'],
      ['saadet', '“Hatayı saklamak utanılacak şey” derdi. “Hatanın kendisi değil.” Ben bu cümleyi bir yıl ezberledim.', 'ifade_rauf'],
      [N, 'Kimse konuşmuyor. Saadet Hanım derin bir nefes alıp “İki bin iki” diyor. Hülya kalemini yeniden alıyor.', 'ifade_sus'],
      [N, 'İfade bitince Hülya Komiser salı gününün planını anlatıyor. Saadet Hanım’ın evine işaretli kâğıtlarla dolu bir zarf ve sahte bir bilezik kutusu konacak.'],
      ['hulya', 'Yan dairede iki ekip, merdivende bir, sokakta iki araç. Görevli zarfı alıp gri araca gidecek, biz de onun peşinden.'],
      ['hulya', 'Sen kapıda görünmeyeceksin. Yüzünü biliyorlar. Nerede duracaksın?'],
      [N, 'Saadet Hanım’ın karşı apartmanında bigudili Nermin Teyze oturuyor; balkonundan sokağın tamamı görünüyor.']],
      ipucu: 'Salı günü nerede durursan, orada ne olacağını o kadar yakından göreceksin.',
      choices: [
        { t: '“Mutfakta. Saadet Hanım’ın yanında, kapının görmediği yerde.”', to: 'h0c', set: 'sali_mutfak', guven: { saadet: +1 } },
        { t: '“Sokakta. Fırıncı Rıza’nın önünde, kuryelerle.”', to: 'h0c', set: 'sali_sokak', guven: { cemo: +1 } },
        { t: '“Karşıda. Nermin Teyze’nin balkonunda.”', to: 'h0c', set: 'sali_balkon' }] },

    h0c: { set: 'resmi_daire', on: ['saadet', 'volkan'], lines: [
      [N, 'Koridora çıktığınızda bankta Volkan oturuyor, yanında karnı burnunda Esra. Hülya Komiser Volkan’ı da çağırmış; kanaldaki her mesajı tek tek anlatacak.'],
      [N, 'Volkan Saadet Hanım’ı görünce ayağa kalkıyor. Ne yapacağını bilemiyor; elleri bir cebine, bir kaskına gidiyor. Bomonti’de zarfını taşıdığı amca da bu yaşlardaydı.'],
      [N, 'Saadet Hanım çantasından bir akide şekeri çıkarıp Volkan’ın avucuna koyuyor. “Bilmemek suç değil evladım” diyor. “Öğrenmemek suç.”'],
      [N, 'Esra kocasına bakıyor, sonra sana. Soruyu ona değil, sana soruyor: “O kadının zarfını taşıyan kocam mıydı?”']],
      ipucu: 'Bir sorunun cevabını bilen tek kişi sensin. Ne kadarını söyleyeceğin, bir evin içine ne gireceğini belirler.',
      choices: [
        { t: '“Hayır. Volkan o kapıyı hiç çalmadı. Çalmadan döndü.”', to: 'h0d', set: 'esra_hayir' },
        { t: '“Bunu ona sorun abla. Benden duymayın.”', to: 'h0d', set: 'esra_sor' },
        { t: 'Volkan’a bak, cevabı ona bırak.', to: 'h0d', set: 'esra_volkan', guven: { cemo: +1 } }] },

    h0d: { set: 'resmi_daire', on: ['volkan'], lines: [
      [N, 'Esra derin bir nefes alıp karnına dokunuyor. Volkan sana utançla bakıyor. Söylediğin şey yalan değil, ama gerçeğin ancak yarısı; bunu ikiniz de biliyorsunuz.', 'esra_hayir'],
      [N, 'Esra başını sallıyor ve Volkan’ın elini tutuyor. “Eve gidince” diyor. “Hepsini.” Volkan “Hepsini” diye tekrarlıyor.', 'esra_sor'],
      [N, 'Volkan uzun süre konuşmuyor. Sonra “Üç tane taşıdım” diyor, sesi koridorda yankılanıyor. “Bu kadınınkini değil. Ama üç tane.” Esra elini çekmiyor.', 'esra_volkan'],
      [N, 'Volkan ifade odasına girerken sarı acemi kaskını Esra’nın kucağına bırakıyor.']],
      next: 'h0e' },

    h0e: { set: 'apartman', on: ['saadet', 'hulya'], lines: [
      [N, 'Perşembe sabahı Hülya Komiser Saadet Hanım’ın salonunda bir prova yapıyor. Kendisi savcı oluyor, ev telefonunu mutfaktan arıyor; Saadet Hanım salonda açıyor.'],
      ['hulya', 'Hanımefendi, ben Savcı Kemal. Paranız hazır mı? Kimseye söylemediniz, değil mi?'],
      ['saadet', 'Söylemedim efendim. Kime söyleyeyim, kimsem yok ki.'],
      [N, 'Cümle o kadar doğal çıkıyor ki Hülya bile bir an susuyor. Sonra mutfaktan çıkıp sana dönüyor: “Kapıda şifreyi söyleyince ne olacak? Sen söyle, sen gördün bu kapıyı.”']],
      ipucu: 'Planın en zayıf yeri kapı. Kapıyı en iyi tanıyan da sensin.',
      choices: [
        { t: '“Zinciri çıkarmasın. Zarfı zincirin aralığından versin.”', to: 'h0f', set: 'prova_zincir', guven: { saadet: +1 } },
        { t: '“Pamuk’u içeri kapatın. Kapı açılınca kaçar.”', to: 'h0f', set: 'prova_pamuk' },
        { t: '“Saadet Hanım bir şey sormasın. Ne olursa olsun.”', to: 'h0f', set: 'prova_sorma' }] },

    h0f: { set: 'apartman', on: ['saadet', 'hulya'], lines: [
      [N, 'Hülya defterine not alıyor: “Zincir takılı kalacak.” Saadet Hanım zinciri parmağıyla şıkırdatıp “Kırk yıldır takılı zaten” diyor.', 'prova_zincir'],
      [N, 'Hülya gülüyor. “Kedi” diye yazıyor defterine. “Bunu hiçbir planda düşünmemiştik.” Pamuk koltuğun altından ona tıslıyor.', 'prova_pamuk'],
      [N, 'Saadet Hanım gözlüğünün üstünden sana bakıyor. “Kırk yıl soru sordum yavrum” diyor. “Bir günde nasıl susayım?” Hülya bir şey demiyor, ama “sormasın” diye not alıyor.', 'prova_sorma'],
      [N, 'Prova bitince Hülya montunu giyip kapıdan çıkıyor. Akşama santralde işin var.']],
      next: 'h0x' },

    h0x: { set: 'sokak', lines: [
      [N, 'Apartmandan çıkarken karşı balkondan bir ıslık geliyor. Nermin Teyze, bigudileriyle, elinde bir fincan kahve.'],
      [N, '“Kurye! Gel buraya!” diye sesleniyor. “O takım elbiseli çocuk yine geldi. Dün fırının önünde iki saat simit yedi. Gözü hep hocanın camındaydı.”'],
      [N, '“Kimseye söylemedim” diyor, sonra ekliyor: “Sana söylüyorum ama. Sen kimseye söyleme.”']],
      ipucu: 'Salı günü o kapının önünde kimlerin olacağını bilen kişi sayısı az. Biri daha olabilir.',
      choices: [
        { t: 'Hülya Komiser’e hemen yaz: “Sokakta bir gözcü var.”', to: 'h1', set: 'gozcu_hulya' },
        { t: '“Teyze, bir daha gelirse fotoğrafını çek.”', to: 'h1', set: 'gozcu_foto' },
        { t: '“Müşteridir teyze. Simitçi bol bu sokakta.”', to: 'h1', set: 'gozcu_gec' }] },

    h1: { set: 'kafe', on: ['tuba', 'anne'], lines: [
      [N, 'Hülya’nın cevabı kısa: “Biliyoruz artık. Salı ona da bir ekip ayırdım. Teyzeye teşekkür et.”', 'gozcu_hulya'],
      [N, 'Öğleden sonra Nermin Teyze bir fotoğraf yolluyor: bulanık, ama takım elbiseli çocuk fırının önünde, telefonunda bir harita açık. Fotoğrafı Hülya’ya iletiyorsun.', 'gozcu_foto'],
      [N, 'Öğleden sonra Nermin Teyze lokantayı arayıp santrale bağırıyor: “O çocuk yine geldi! Kimse beni dinlemiyor!” Tuba telefonu kulağından uzak tutuyor.', 'gozcu_gec'],
      [N, 'Perşembe akşamı Lezzet Durağı’nın mutfağı bir harekât merkezine dönmüş. Cemo’nun haritası beyaz duvara iğnelenmiş, mandallı ipte yüze yakın sipariş kâğıdı var.'],
      [N, 'Santralin başındasın. Telefonlar susmuyor. Biri az pişmiş ama yanık bir pide istiyor, biri sadece konuşmak istiyor. Ona ikram bir kâse mercimek yolluyorsun.', 'k7_santral_evet'],
      [N, 'Santralde Cemo’nun kuzeni oturuyor, telefonlar birbirine giriyor. Cemo üç kere seni arayıp “Şu adres nereydi?” diye soruyor.', 'k7_santral_hayir'],
      [N, 'Annen köşede dikiş makinesinin başında, eylemin pankartını dikiyor. Mahallede adı “kuryelerin terzisi” olmuş.'],
      [N, 'Tuba bir kutu dolusu pil getirmiş. “Astrolojik acil durum” diyor. Cuma için eksikleri toplamak sana düşüyor.']],
      next: 'h1p' },

    h1p: { set: 'kafe', mood: 'gece', on: ['anne', 'tuba'], lines: [
      [N, 'Annen pankartın kumaşını tezgâhın üstüne seriyor. Babanın lacivert gömleğinden yaptığı askı bir köşede duruyor. Kumaş hazır, yazı yok.'],
      ['anne', 'Üç madde yazacağım dedim ama bir de en altta bir cümle olsun. Herkes onu okusun. Ne yazayım?'],
      [N, 'Tuba elini kaldırıyor: “Uygulamayı kapat, kapıyı aç!” Nazmi Usta mutfağın içinden bağırıyor: “Çorba bekler, insan beklemez!”'],
      [N, 'Annen iğnesini kumaşın kenarına takıp sana bakıyor.']],
      ipucu: 'Pankartın en altındaki cümle, o gece en çok fotoğrafı çekilen cümle olacak.',
      choices: [
        { t: '“Tuba’nınki. Uygulamayı kapat, kapıyı aç.”', to: 'h1q', set: 'pankart_tuba' },
        { t: '“Yavaş git. Yalnız gitme.”', to: 'h1q', set: 'pankart_cemo', guven: { cemo: +1 } },
        { t: '“Kaskını tak, aklını da tak. Senin sözün anne.”', to: 'h1q', set: 'pankart_anne', guven: { anne: +1 } }] },

    h1q: { set: 'kafe', mood: 'gece', on: ['anne', 'tuba'], lines: [
      [N, 'Tuba sevinçten tabureye çıkıp dans ediyor. Annen harfleri tebeşirle kumaşa çiziyor, sonra makineye geçiyor.', 'pankart_tuba'],
      [N, 'Annen cümleyi yazarken Cemo mutfağın kapısında duruyor. Bir şey demiyor, kaskını çıkarıp kapının yanına asıyor.', 'pankart_cemo'],
      [N, 'Annen gülüyor, ama gözleri doluyor. “Benim buzdolabı notum Mecidiyeköy’e mi çıkacak?” diyor. Sonra harfleri büyük büyük dikmeye başlıyor.', 'pankart_anne'],
      [N, 'Makinenin tıkırtısı gece yarısına kadar sürüyor. Sen de santralin son hazırlıklarına bakıyorsun.']],
      next: 'g8ara' },

    g8ara: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Mutfakta cuma akşamı için üç şey lazım: harita, pil, ses.']],
      ipucu: 'Cuma akşamı telefonlar kapalıyken mahalle sesini, ışığını ve yolunu kendi bulacak.',
      oyun: { tur: 'ara', soru: 'Santralden cuma için üç şeyi topla.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'duvar', ad: 'Beyaz duvar', t: 'Cemo’nun haritası beyaz duvara iğnelenmiş. İğneleri tek tek çıkarıp haritayı katlıyorsun. Mecidiyeköy’e giden yol kırmızıyla çizilmiş.' },
          { yer: 'raf', ad: 'Asma kattaki masa', t: 'Asma kattaki masada, peçetelik arkasında iki yedek pil. Tuba saklamış, “Kriz anına” diye.' },
          { yer: 'tezgah', ad: 'Gri sandalye', t: 'Gri sandalyenin altında bir megafon. Nazmi Usta’nın doksanlardan kalma megafonu, hâlâ çalışıyor.' },
          { yer: 'menu', ad: 'Askılık', bos: true, t: 'Askılıkta Nazmi Usta’nın önlüğü asılı. Cebinden bir kâğıt sarkıyor: “Kurye çorbası: cuma akşamı herkese.” Altına biri bir kalp çizmiş.' },
          { yer: 'tabela', ad: 'Asma kat korkuluğu', bos: true, t: 'Korkuluğa dolanmış ışık zincirinin fişi sarkıyor. Cuma akşamı belki onu da kapatırlar.' },
          { yer: 'tabure', ad: 'Kanepe', bos: true, t: 'Kanepenin üstünde Rahim’in kaskı. İçinde bir paket kraker var.' }],
        sonucMetni: { tamam: 'Harita, pil, megafon. Cuma hazır.', eksik: 'Tuba elinde bir pille koşarak geliyor. “Ben buldum!”' } },
      choices: [
        { t: 'Santrali hazırladın.', to: 'h1c', sonuc: 'tamam', set: 'g8_santral_hazir', adim: 'k8_kapat.santral' },
        { t: 'Eksik kaldı.', to: 'h1c', set: 'g8_santral_eksik' }] },

    h1c: { set: 'kafe', mood: 'gece', on: ['nazmi', 'tuba'], lines: [
      [N, 'Gece on bire doğru santral telefonu bir kez daha çalıyor. Arayan yaşlı bir adam, sesi kısık. Sipariş vermiyor; Kapıda’nın kuryesinin bugün kapısına gelmediğini, üç gündür kimseyle konuşmadığını anlatıyor.'],
      [N, 'Adamın adı Fikret. Bomonti’de oturuyor, karısı geçen yıl ölmüş. “Bir çorba olur mu?” diyor, sonra “Parası yok ama” diye ekliyor.'],
      [N, 'Nazmi Usta tezgâhın arkasından dinliyor. Tuba elindeki pili bırakmış.']],
      ipucu: 'Santral bir sipariş defteri değil sadece. Kimi zaman bir kapının ziliymiş gibi çalar.',
      choices: [
        { t: '“Fikret Bey, çorbanız yolda. İkram.”', to: 'h1d', set: 'fikret_ikram', guven: { cemo: +1 } },
        { t: '“Telefonu kapatmayın, biraz konuşalım.”', to: 'h1d', set: 'fikret_konus' },
        { t: 'Fikret Bey’in adresini Saadet Hanım’a ver. “Sizin gibi yalnız biri var.”', to: 'h1d', set: 'fikret_saadet', guven: { saadet: +1 } }] },

    h1d: { set: 'kafe', mood: 'gece', on: ['nazmi', 'tuba'], lines: [
      [N, 'Nazmi Usta bir kâse doldurup kapağını kapatıyor. Rahim kaskını takıp çıkarken “Fikret amca benim yeni dedem oldu” diyor.', 'fikret_ikram'],
      [N, 'Yirmi dakika konuşuyorsunuz. Fikret Bey karısının nasıl börek açtığını anlatıyor. Kapatırken “Yarın yine ararım” diyor. Arıyor da.', 'fikret_konus'],
      [N, 'Saadet Hanım ertesi sabah Fikret Bey’i arıyor. İki emekli öğretmen bir saat dilbilgisi tartışıyor, sonunda ikisi de gülüyor.', 'fikret_saadet'],
      [N, 'Tuba santral defterine bir sütun ekliyor: “Sadece konuşmak isteyenler.” Altında daha şimdiden üç isim var.'],
      [N, 'Cuma geliyor.']],
      next: 'h1x' },

    h1x: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      [N, 'Cuma öğleden sonra lokantanın kapısında iki zabıta beliriyor. Biri elindeki dosyayı açıp okuyor: “Ruhsatsız kurye işletmeciliği. Şikâyet var.”'],
      [N, 'Şikâyetin kimden geldiğini kimse sormuyor. Mandallı ipteki kâğıtlar vantilatörün rüzgârında sallanıyor.'],
      ['nazmi', 'Ben çorba satıyorum efendim. Çorbayı da komşuma yolluyorum. Bunun neresi işletme?'],
      [N, 'Zabıta tutanağı tezgâha koyup kalemi uzatıyor. Tuba arkadan telefonunu çıkarmış, sana bakıyor.']],
      ipucu: 'Bu tutanak bugün bir kâğıt. Ama bu akşam dört yüz kişinin önünde bir hikâyeye dönüşebilir.',
      choices: [
        { t: '“Saadet Hanım’ı arayın. Kırk yıl bu mahallenin çocuklarını okuttu.”', to: 'h1y', set: 'zabita_saadet' },
        { t: 'Telefonunla kayda başla. Tutanağı yüksek sesle okumasını iste.', to: 'h1y', set: 'zabita_kayit' },
        { t: '“Usta, imzala geçsin. Cezayı sonra konuşuruz.”', to: 'h1y', set: 'zabita_imza' }] },

    h1y: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      [N, 'Saadet Hanım on dakikada geliyor, mantosuyla. Zabıtalardan büyüğüne bakıp “Erdal, sen misin?” diyor. “Seksen dokuz mezunu. Kompozisyonların hep yarımdı.”', 'zabita_saadet'],
      [N, 'Erdal Bey kızarıyor. Tutanağı katlayıp cebine koyuyor, bir kâse çorba içip gidiyor. Çıkarken hocasının elini öpüyor.', 'zabita_saadet'],
      [N, 'Zabıta tutanağı yüksek sesle okurken kekeliyor. Sonunda “Şimdilik uyarı” yazıp gidiyor. Tuba videoyu “Çorbaya ruhsat” başlığıyla paylaşıyor.', 'zabita_kayit'],
      [N, 'Nazmi Usta tutanağı imzalıyor. İki bin lira ceza. Kâğıdı katlayıp kasanın yanındaki kavanozun altına sıkıştırıyor.', 'zabita_imza'],
      [N, 'Saat altı. Burak’ın randevusuna bir saat var.']],
      next: 'h2' },

    h2: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Cuma akşamı saat yedi. Yirmi ikinci kat neredeyse boş. Burak masasında yalnız, ceketsiz; beyaz ayakkabıları masanın altında çıkarılmış duruyor.'],
      ['burak', 'Bir saat sonra dört yüz kişi uygulamayı kapatacak. Bunu ikimiz de biliyoruz. Ben de sana bir iş teklif ediyorum. Gerçek bir iş.'],
      [N, 'Masada bir sözleşme var: “Saha Deneyimi Analisti.” Maaşlı, sigortalı, masa başı. Alçı çıkana kadar da evden çalışabilirsin.'],
      ['burak', 'Tek bir şartım var. Kamera geldiğinde, “Kapıda bizi dinledi, eylemi askıya alıyoruz” diyeceksin. Bir cümle.'],
      ['burak', 'Bir milletvekili soru önergesi verdi, bandajlı Kapıcık her yerde. Bana bir cümle lazım.', 'unlu'],
      [N, 'Cebindeki telefonda kırk iki dakikalık bir kayıt duruyor. Burak’ın sesi, Burak’ın cümleleri: “Kim konuşuyor, kim örgütlüyor.”', 'k3_kaptan_kayit'],
      [N, 'Burak sözleşmeyi önüne itiyor. Altında bir kalem.']],
      ipucu: 'Bu masada bir iş, bir cümle ve bir kayıt var. Hangisinin daha ağır geldiğine sen karar vereceksin.',
      choices: [
        { t: 'Sözleşmeyi imzala. Maaş, sigorta, masa.', to: 'h2b', set: ['k8_burak_imza', 'burak_kapisi'], guven: { puan: +2, cemo: -1 }, adim: 'k8_kapat.burak',
          buyuk: 'Sözleşmeyi imzaladın. Kamera geldiğinde Burak bir cümle bekleyecek.' },
        { t: '“Benim bir cümlem var Burak Bey, ama sizin cümleniz değil.”', to: 'h2b', set: 'k8_burak_ret', guven: { cemo: +1, puan: -1 }, adim: 'k8_kapat.burak',
          buyuk: 'Burak’a ikinci kez hayır dedin. Kapıda bir kapıyı daha kapattı.' },
        { t: 'Kaydı aç, Burak’ın kendi sesini dinlet. “Herkese kaza sigortası. Yoksa bu kayıt da kameraya gider.”', to: 'h2b', set: 'k8_burak_pazarlik', guven: { cemo: +2 }, if: 'k3_kaptan_kayit', adim: 'k8_kapat.burak',
          buyuk: 'Burak’la pazarlık ettin, kendi sesiyle. Bütün kuryeler bunun karşılığını görecek.' }] },

    h2b: { set: 'ofis', on: ['burak'], lines: [
      [N, 'İmzanı atıyorsun. Burak sözleşmeyi alıp “Hoş geldin” diyor. Elini sıkarken öbür eliyle telefonunu çıkarıp birine yazıyor: “Tamam.”', 'k8_burak_imza'],
      [N, 'Burak sözleşmeyi çekmecesine koyuyor. “Babam taksiciydi” diyor, bu sefer daha alçak sesle. “Ona da bir gün böyle bir cümle söylemişlerdi. Söylemedi. Ruhsatını kaybetti.”', 'k8_burak_ret'],
      ['burak', 'Sana kızmıyorum. Ama yarın sabah bu katta senin için yer kalmayacak.', 'k8_burak_ret'],
      [N, 'Kayıt odada yankılanıyor. Burak kendi sesini dinlerken yüzü beyazlıyor. Kaydı durdurduğunda uzun bir süre sessiz kalıyor.', 'k8_burak_pazarlik'],
      ['burak', 'Üç aylık pilot. Kaza sigortası. Herkese, bütün İstanbul’a. Yazılı veririm. Ama bu kayıt bu odadan çıkmayacak.', 'k8_burak_pazarlik'],
      [N, 'Burak kâğıdı yazıp imzalıyor, sana uzatıyor. Kaydı silmiyorsun, ama telefonu cebine koyuyorsun.', 'k8_burak_pazarlik'],
      [N, 'Asansör aşağı inerken saat yediyi kırk geçiyor. Mecidiyeköy on beş dakika uzakta.']],
      next: 'h3' },

    h3: { set: 'sokak', mood: 'gece', on: ['cemo', 'anne', 'tuba'], lines: [
      [N, 'Mecidiyeköy meydanı motor dolu. Dört yüze yakın kurye gelmiş; bandajlı Kapıcık’ı gören herkes gelmiş gibi. Kaldırımlarda insanlar telefonlarıyla çekiyor.', 'k5_kaza_paylas'],
      [N, 'Mecidiyeköy meydanında yüz elli kadar kurye var. Az, ama Cemo “Yüz elli kişi bir şehri durdurur” diyor.', 'k5_kaza_sus'],
      [N, 'Annenin diktiği pankart iki direğin arasına gerilmiş: “Kaza sigortası. Kabul oranı cezası yok. Kapanan hesaplar açılsın.”'],
      [N, 'En altta, kocaman harflerle: “Uygulamayı kapat, kapıyı aç.”', 'pankart_tuba'],
      [N, 'En altta, kocaman harflerle: “Yavaş git. Yalnız gitme.”', 'pankart_cemo'],
      [N, 'En altta, kocaman harflerle: “Kaskını tak, aklını da tak.”', 'pankart_anne'],
      [N, 'Tuba’nın “Çorbaya ruhsat” videosu da dönmüş. Kalabalıktan biri “Ruhsatın var mı usta?” diye bağırıyor, herkes gülüyor.', 'zabita_kayit'],
      [N, 'Kalabalığın arasında Kapıcık kostümü giymiş biri dolaşıyor. Kafayı çıkarınca on dokuz yaşında bir üniversiteli çıkıyor; bir ajans ona günlüğü üç yüz lira vermiş, sigortasız.'],
      [N, 'Kapıcık kostümlü öğrenci kafayı koltuğunun altına alıp yanına oturuyor. “Bana hiç kimse sigortan var mı diye sormadı” diyor. “Sizin pankartı görünce aklıma geldi.”'],
      [N, 'Saat sekiz. Cemo elini kaldırıyor. Dört yüz telefonun ekranı aynı anda kararıyor.'],
      [N, 'Meydanda motorların rölanti sesinden başka bir şey kalmıyor. Sonra biri kornaya basıyor, sonra hepsi. Nazmi Usta’nın megafonundan Tuba bağırıyor: “Kurye çorbası geldi!”', 'g8_santral_hazir'],
      [N, 'Bir televizyon kanalının kamerası kalabalığın içinden geçip pankartın önünde duruyor.']],
      next: 'h4' },

    h4: { set: 'sokak', mood: 'gece', on: ['cemo'], lines: [
      [N, 'Muhabir mikrofonu sana uzatıyor. İskelede söz verdin; kırk kişi bunu hatırlıyor.', 'k4_sozcu_evet'],
      [N, 'Muhabir mikrofonu Ali’ye uzatıyor. Ali alçılı kolunu gösterip bir cümle kuruyor, sonra mikrofonu sana çeviriyor. “Sen de söyle” diyor. “Kaza senin de başına geldi.”', 'k4_sozcu_hayir'],
      [N, 'Burak’ın sözleşmesi cebinde. Burak bir cümle bekliyor.', 'k8_burak_imza'],
      [N, 'Kamera ışığı gözüne vuruyor. Alçılı bileğin ceketinin kolunun altında. Cemo yanında, bir adım arkada.'],
      [N, 'Mikrofon ağzının önünde. Muhabir “Ne istiyorsunuz?” diye soruyor.']],
      ipucu: 'Kameraya söyleyeceğin cümle bu gece milyonlarca telefonda dönecek. Senden sonra kimin konuşacağını da o cümle belirler.',
      choices: [
        { t: 'Ceketinin kolunu sıyır, alçıyı kameraya göster. “Bunu istemiyoruz.”', to: 'h4b', set: ['k8_kamera_kol', 'unlu'], guven: { cemo: +2, puan: -1 }, if: '!k8_burak_imza',
          buyuk: 'Alçını bütün ülke gördü. Bu yüz artık eylemin yüzü.' },
        { t: 'Ceketinin kolunu sıyır, alçıyı kameraya göster. “Bunu istemiyoruz.”', to: 'h4b', set: ['k8_kamera_kol', 'unlu', 'burak_bozuldu'], guven: { cemo: +2, puan: -1 }, if: 'k8_burak_imza',
          buyuk: 'Alçını bütün ülke gördü, Burak’ın sözleşmesi de o anda yırtıldı.' },
        { t: '“Kapıda bizi dinledi. Eylemi askıya alıyoruz.”', to: 'h4b', set: 'k8_kamera_askiya', guven: { cemo: -3, puan: +2 },
          buyuk: 'Kamerada eylemi askıya aldın. Dört yüz kişi bunu unutmayacak.' },
        { t: 'Mikrofonu Cemo’ya ver. “Bu adamın hesabını kapattılar. Bir de onu dinleyin.”', to: 'h4b', set: 'k8_kamera_cemo', guven: { cemo: +2 }, if: '!k8_burak_imza',
          buyuk: 'Mikrofonu Cemo’ya verdin. Altı yıllık bir kuryenin sesi ilk kez duyuldu.' },
        { t: 'Mikrofonu Cemo’ya ver. “Bu adamın hesabını kapattılar. Bir de onu dinleyin.”', to: 'h4b', set: ['k8_kamera_cemo', 'burak_bozuldu'], guven: { cemo: +2 }, if: 'k8_burak_imza',
          buyuk: 'Mikrofonu Cemo’ya verdin. Burak’ın beklediği cümle hiç gelmedi.' }] },

    h4b: { set: 'sokak', mood: 'gece', on: ['cemo'], lines: [
      [N, 'Kolunu sıyırıyorsun. Alçının üstünde Tuba’nın kalpleri, Cemo’nun imzası, Selin’in kedisi var. Muhabir bir saniye susuyor. Kamera alçıya yaklaşıyor.', 'k8_kamera_kol'],
      [N, 'Telefonun titriyor. Burak tek satır yazmış: “Anlaşmamız bitti.”', 'burak_bozuldu'],
      [N, 'Cümleyi söylüyorsun. Arkanda bir sessizlik oluyor. Sonra biri ıslık çalıyor, sonra biri “Satıldı!” diye bağırıyor.', 'k8_kamera_askiya'],
      [N, 'Cemo kamera kapandıktan sonra sana bakıyor. Bir şey demiyor. Kaskını takıp kalabalığın içine yürüyor.', 'k8_kamera_askiya'],
      [N, 'Cemo mikrofonu alıyor. Önce susuyor, sonra konuşuyor: Hakan’ı, çelengi, altı yılı anlatıyor. Kamera hiç kesmiyor.', 'k8_kamera_cemo'],
      [N, 'Saat on. Ekranlar açılıyor. Uygulamalar herkesin telefonunda “Seni özledik şampiyon!” diye titriyor.']],
      next: 'h4c' },

    h4c: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Kamera gittikten sonra Kapıcık kostümlü öğrenci yanına geliyor. Kostümün kafası koltuğunun altında, yüzü ter içinde. “Ajans beni aradı” diyor. “Kostümü burada çıkarırsam paramı vermeyeceklermiş.”'],
      [N, 'Etrafta yüzlerce telefon kamerası var. Öğrencinin turuncu kanatları rüzgârda kıpırdıyor; arkasında pankart, önünde kalabalık.'],
      [N, 'Çocuk sana bakıyor; ne yapacağını senin söylemeni bekliyor.']],
      ipucu: 'Bu meydanda en zor durumdaki kişi kostümün içindeki. Ona ne dersen o gece onun da kararı olur.',
      choices: [
        { t: '“Çıkar o kafayı. Paranı ben veririm, kumbaradan.”', to: 'h5', set: 'kostum_cikar', guven: { cemo: +1 } },
        { t: '“Giy kafayı, bizimle dans et. Ajans da izlesin.”', to: 'h5', set: 'kostum_dans' },
        { t: '“Git abi. Bu senin kavgan değil.”', to: 'h5', set: 'kostum_git' }] },

    h5: { set: 'kafe', mood: 'gece', on: ['mert?k7_aksam_mert', 'selin?k7_aksam_selin', 'anne?k7_aksam_yalniz', 'nazmi'], lines: [
      [N, 'Santral o iki saatte seksen dört sipariş almış; altmış yedisinin notunda “Allah razı olsun” yazıyor.', 'k7_santral_evet'],
      [N, 'Öğrenci kostümün kafasını yere bırakıyor. Kalabalık alkışlıyor; biri kafayı alıp pankartın direğine geçiriyor. Bandajlı Kapıcık’ın yanına bir de başsız Kapıcık ekleniyor.', 'kostum_cikar'],
      [N, 'Öğrenci kafayı takıp meydanın ortasında dans etmeye başlıyor; dört yüz kurye kornayla ritim tutuyor. Video gece yarısına kadar bir milyon kez izleniyor.', 'kostum_dans'],
      [N, 'Öğrenci başını sallayıp kalabalığın arasında kayboluyor. Bir saat sonra onu metroda, kostümün kafası kucağında, uyurken gören biri fotoğrafını paylaşıyor.', 'kostum_git'],
      [N, 'Gece yarısı Lezzet Durağı’nda kutlama var.'],
      [N, 'Kimse sana bakmıyor. Kutlamanın ortasında masanın bir ucunda tek başınasın. Nazmi Usta önüne bir kâse çorba koyup gidiyor.', 'k8_kamera_askiya'],
      [N, 'Mert köşede, kulaklığı boynunda. Meydanın sesini kaydetmiş; dört yüz kornayı sana dinletmek istiyor.', 'k7_aksam_mert'],
      [N, 'Selin nöbetten kaçıp gelmiş, önlüğü üstünde. Çorbasına limon sıkıp senin çorbana da sıkıyor.', 'k7_aksam_selin'],
      [N, 'Annen masanın başında, dikiş makinesinin yanında bir sandalyede. Pankartın ucunu katlayıp kucağına almış.', 'k7_aksam_yalniz'],
      [N, 'Nazmi Usta kavanozun altındaki ceza kâğıdını çıkarıp herkese gösteriyor. “Bu da bizim ilk ruhsatımız” diyor.', 'zabita_imza'],
      [N, 'Kapının önünde Erdal Bey’in bıraktığı bir paket var: bir kutu baklava, üstünde “Hocama” yazıyor.', 'zabita_saadet']],
      ipucu: 'Bu gece bir şey söylersen yarın da hatırlanır.',
      choices: [
        { t: 'Mert’e: “Bu kaydın adı ne olacak?”', to: 'h5b', set: 'kutlama_mert', guven: { mert: +1 }, if: 'k7_aksam_mert' },
        { t: 'Selin’e: “Nöbetten kaçtın. Benim için mi?”', to: 'h5b', set: 'kutlama_selin', guven: { selin: +1 }, if: 'k7_aksam_selin' },
        { t: 'Annene: “Pankartın her yerde, biliyor musun?”', to: 'h5b', set: 'kutlama_anne', guven: { anne: +1 }, if: 'k7_aksam_yalniz' },
        { t: 'Kalk, santral defterine bu geceyi yaz.', to: 'h5b', set: 'kutlama_santral', guven: { cemo: +1 } }] },

    h5b: { set: 'ev', on: ['anne'], lines: [
      [N, 'Mert gülüyor. “Ters yağmur” diyor. “Yağmur yukarı yağsa böyle ses çıkarırdı.”', 'kutlama_mert'],
      [N, 'Selin omuz silkiyor. “Kediler için kaçtım” diyor. Sonra çorbasına bakıp “Biraz da senin için” diye ekliyor.', 'kutlama_selin'],
      [N, 'Annen gülüyor. “Babanın gömleği de her yerde” diyor.', 'kutlama_anne'],
      [N, 'Defterin bir sayfasına bu gecenin tarihini ve “Seksen dört” yazıyorsun. Altına da Cemo’nun cümlesini: “Yüz elli kişi bir şehri durdurur.”', 'kutlama_santral'],
      [N, 'Cumartesi sabahı telefonunda Ali’den bir video var. Sivas’ta annesinin mutfağında, televizyonda Mecidiyeköy’ün görüntüleri dönüyor. Annesi ekrandaki pankartı gösterip bir şey söylüyor, Ali gülüyor.'],
      [N, 'Aynı sabah bir milletvekilinin ofisinden e-posta geliyor: “Yaşadıklarınızı yazılı olarak iletir misiniz? Meclis’e soru önergesi olarak vereceğiz.”'],
      [N, 'Annen kahvaltı masasında e-postayı omzunun üstünden okuyor. “Yazacak mısın?” diyor.']],
      ipucu: 'Yazdığın her cümle bir kâğıtta kalır. Kimin adıyla yazdığın da.',
      choices: [
        { t: 'Kendi kazanı yaz. Bandajlı Kapıcık’ı, SGK’nın kâğıdını, Burak’ın maddesini.', to: 'h6', set: 'vekil_ben', guven: { anne: +1 } },
        { t: 'Cemo’yla birlikte yaz. Hakan’ı da, Ali’yi de.', to: 'h6', set: 'vekil_cemo', guven: { cemo: +1 } },
        { t: '“Yazmayacağım anne. Bir kâğıt daha yeter.”', to: 'h6', set: 'vekil_yok' }] },

    h6: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'İki gece boyunca yazıyorsun. Üç sayfa çıkıyor. Annen yazım hatalarını kırmızı kalemle, hastane formlarına yazdığı o düzgün el yazısıyla düzeltiyor.', 'vekil_ben'],
      [N, 'Cemo pazar akşamı geliyor. Sen yazıyorsun, o anlatıyor. Hakan’ın adı ilk sayfanın ilk satırında.', 'vekil_cemo'],
      [N, 'Annen başını sallıyor, e-postayı kapatıyor. “Sen yeterince yazdın zaten” diyor. “Alçının üstüne.”', 'vekil_yok'],
      [N, 'Pazartesi gece. Kapıda eyleme katılan otuz iki sözcü ve organizatörün hesabını kapatıyor. Senin hesabın da onların arasında.', '!k8_kamera_askiya'],
      [N, 'Pazartesi gece. Kapıda otuz iki organizatörün hesabını kapatıyor. Senin hesabın ise “kurumsal hesap” olarak yükseltiliyor.', 'k8_kamera_askiya'],
      [N, 'Gece yarısı telefonun çalıyor. Volkan: “Esra’nın sancısı başladı, erkenden. Annenin hastanesine gidiyoruz.”'],
      [N, 'Hemen ardından Saadet Hanım arıyor, sesi titriyor: “Savcı aradı. Kurye arkadaşınızın annesi Gülten Hanım, dedi. Gece nöbetlerinde dikkat etsin, dedi.”']],
      gelecek: 'Salı saat üçte K, Saadet Hanım’ın kapısını çalacak. Aynı gün saat yedide annen gece nöbetine gidecek.' }
  }
};
