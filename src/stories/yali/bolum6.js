import { N } from '../_ortak.js';

// Yalı mı Yâr mı? · 1. Sezon · Bölüm 6: "Tanıdık İmza" (2026-12 yeniden yazım)
// Tespitten sonra Selim bahçe kapısında: "Gel, sana bir yer göstereceğim." BÜYÜK KARAR yol ayrımı:
//   k6_selim_dinle -> Tarabya, Nevzat'ın 1985'te alıp hiç açmadığı gazino (gazino_bugun): Selim'in planı, kurutma kâğıdı, yeşil kasa;
//                     BÜYÜK: k6_kasa_dekont (Perihan'a ödenen danışmanlık dekontları) / k6_kasa_mektup (Müzeyyen'in mor mektup destesi).
//   k6_selim_sil   -> yalıda gece: Balıkçı Yaşar Kenan'ın notunu getirir ("Bekir'in senedini oku. Sigorta."); BÜYÜK: nerede uyuyacaksın:
//                     k6_gece_kulube (iskelede ışıksız motor, kırmızı çakmak: delil cakmak) / k6_gece_salon (mutfak kapısında bidonlu adam,
//                     kırk üç numara iz: delil iz43).
// Bitiş (iki yolda da): 00.01, yalıdan duman yükselir.
// Kanon: Sarıyer'deki derin 43 numara iz Şahin'in; suyun kenarında biten iz Kenan'ın (Yaşar'ın teknesine yüzdü). Yangını Bekir'in
//   adamı Şahin çıkarır (9. bölümde açılır: Kenan'ın senedinde menkullerin sigortası alacaklıya devredilmişti).
// Yalnızca bu bölümde: f_plan_inan / f_plan_sor, f_uyar_hatice / f_uyar_kenan, f_yasar_sor / f_yasar_gonder.

export const cast = {
  nevzat: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0xb9b6b0, ek: ['kravat'] },
  perihan: { ad: 'Av. Perihan Sayar', renk: 0x2e3440, sac: 0x6e6862, ek: ['ceket', 'pantolon'] },
  balikci: { ad: 'Balıkçı Yaşar', renk: 0x3d4a3a, sac: 0x8a857e, ek: ['sapka', 'biyik', 'pantolon'] },
  krupiye: { ad: 'Krupiye Vahap', renk: 0x141418, sac: 0x1c1410, ek: ['kravat'] },
  sahin: { ad: 'Şahin', renk: 0x18181c, sac: 0x1c1410, ek: ['ceket'] }
};

export const bolum6 = {
  // GÖREVLER VE MİNİ OYUNLAR: f0 soğuk açılış · t3 gazinonun alt salonu (ara; gazino plakası) · y2 Hatice'yle yazışma (sohbet)
  //   t5 kasanın önünde süreli karar (varsayılan: dekontlar).
  start: 'f0',
  onceki: [
    ['Kenan’ın arabası Sarıyer’de boş bulundu. Kumda iki iz vardı.'],
    ['Tapunun aslını Perihan Sayar’a verdin.', 'k5_tapu_perihan'],
    ['Tapuyu kimseye vermedin.', 'k5_tapu_aile'],
    ['Perihan’ın ölü bir adamın vekâletini kullandığını herkesin önünde söyledin.', 'k5_perihan_ifsa'],
    ['Perihan’ın sırrını sakladın. Artık senin için çalışıyor.', 'k5_perihan_sus'],
    ['Selim tespit tutanağına “Ekleme yoktur” diye imza attı.']],
  gorevler: [
    { id: 'y6_imza', ad: 'Selim’in imzası', alt: 'Selim babasının yalanının altına imza attı. Neden?',
      adimlar: [{ id: 'dinle', ad: 'Selim’in ne dediğini duy ya da Kenan’ın izini sür' }, { id: 'iz', ad: 'Gecenin izini bul' }, { id: 'haber', ad: 'Birini uyar' }],
      gerek: 2, odul: { guven: { selim: +1 }, not: 'Selim’in imzası kime atılmıştı? Bunu artık biraz daha iyi biliyorsun.' } }],
  nodes: {
    f0: { set: 'yali', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısını bir dakika geçiyor.'],
      [N, 'Boğaz’ın üstünde, suya yansıyan turuncu bir ışık var. Yalının üst katının penceresi.'],
      [N, 'Ama o pencerede bu gece lamba yanmamalıydı.']],
      next: 'f0b' },

    f0b: { set: 'yali', bolum: 'Bölüm 6 · Tanıdık İmza', mood: 'gece', on: [], lines: [
      [N, 'Akşam sekiz. Tespit bitmiş, icra memurunun listesi piyanonun üstünde duruyor. Eşyaların her birine bir numara verilmiş.'],
      [N, 'Yalı hiç bu kadar sessiz olmamıştı. Hatice hastanede, babaannen yoğun bakımda, Kenan dünden beri yok.'],
      [N, 'Selim’in imzası listenin altında duruyor: “Ekleme yoktur. Selim Arslan.” Harfleri tek tek, yavaş yavaş atılmış.'],
      [N, 'Listeyi katlayıp cebine koyuyorsun. Mutfakta Hatice’nin sabah bıraktığı demlik soğumuş.'],
      [N, 'Bahçenin ucundaki kulübe karanlık. Döşemenin altındaki çarşafta Hanımın gümüşleri yatıyor; listede yoklar.', 'e_gumus_sakla'],
      [N, 'Cebindeki kol düğmesini çıkarıp bir süre avucunda tutuyorsun. Üstündeki K harfi parmağına batıyor.', 'e_dugme_cep'],
      [N, 'Kenan’ın odasının kapısı aralık. Komiser Tuncay öğleden sonra aramış, sesli mesaj bırakmış: “Yeni bir şey yok. Siz de bir şey duyarsanız arayın.”']],
      ipucu: 'Kenan’ın izini polisten de odasından da sürebilirsin.',
      choices: [
        { t: 'Komiseri geri ara.', to: 'f0n', set: 'f_komiser_ara', guven: { kenan: -1 }, toast: 'Komiser ikinci çalışta açtı.' },
        { t: 'Kenan’ın odasına gir.', to: 'f0n', set: 'f_kenan_oda', guven: { kenan: +1 }, toast: 'Oda Kenan’ın kolonyası kokuyor.' }] },

    f0n: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, 'Saat dokuz. Hatice hastaneden arıyor, sesi fısıltı. Hanımı uyuyor, monitörün sesi arkadan duyuluyor; asıl derdi başka.'],
      [N, 'Nadide Hanım onu aramış: biri akşam ezanından sonra Kuzguncuk’taki mavi kapının kilidini kurcalamış. Nadide Hanım pencereden bağırınca kaçmış.'],
      [N, 'Hatice “Ben gidemem {kh}, Hanımı bırakamam” diyor. “Nadide Hanım ne yapsın?”']],
      ipucu: 'Rıfat’ın sandığı o evde. Nadide Hanım kırk yıldır o kapıya bakıyor.',
      choices: [
        { t: '“Nadide Hanım polisi arasın. Komiser Tuncay’ın adını versin.”', to: 'f0p', set: 'f_nadide_polis', guven: { kenan: -1 } },
        { t: '“Kapının arkasına bir sandalye dayasın, ışığı açık bıraksın. Sabah ben giderim.”', to: 'f0p', set: 'f_nadide_bekle', guven: { hatice: +1 } },
        { t: '“Sandığı bu gece Nadide Hanım’ın evine taşısınlar. Komşular yardım etsin.”', to: 'f0p', set: 'f_nadide_tasi', guven: { hatice: +1, muzeyyen: -1 } }] },

    f0p: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, 'Hatice Nadide Hanım’ı arayıp söylüyor. On dakika sonra yazıyor: “Ekip geliyormuş. Nadide Hanım sabahlığını değiştirmiş, misafir bekler gibi.”', 'f_nadide_polis'],
      [N, 'Hatice yazıyor: “Sandalyeyi dayamış. Işığı da açık. Bir de bastonunu kapının yanına koymuş, ‘Gelsinler’ diyormuş.”', 'f_nadide_bekle'],
      [N, 'Hatice yazıyor: “Bakkalın oğluyla berber taşımışlar. Sandık Nadide Hanım’ın salonunda, üstüne dantel örtmüş.”', 'f_nadide_tasi'],
      [N, 'Telefonu bırakıyorsun. Yalının duvar saati dokuzu çeyrek geçiyor; Hatice’nin fısıltısı hâlâ kulağında.']], next: 'f0c' },

    f0c: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, 'Komiser Sarıyer’deki balıkçılarla konuşmuş. “Biri ağabeyinizi o gece bir teknede görmüş olabilir” diyor. “Kim olduğunu söylemiyorlar.”', 'f_komiser_ara'],
      [N, 'Komiser kapatmadan önce bir şey daha ekliyor: “Kumdaki büyük iz kırk üç numara. Ağabeyiniz kaç giyiyor?” Kırk bir.', 'f_komiser_ara'],
      [N, 'Kenan’ın yatağı toplu, yastığın üstünde katlanmış bir gömlek var. Komodinin çekmecesinde bir sigorta poliçesinin ilk sayfası duruyor; gerisi yok.', 'f_kenan_oda'],
      [N, 'Poliçenin üstünde Kenan’ın el yazısıyla tek kelime: “Neden?”', 'f_kenan_oda'],
      [N, 'Bahçeden bir arabanın sesi geliyor. Pencereden bakınca farların bahçe kapısında yanıp söndüğünü görüyorsun.']], next: 'f1' },

    f1: { set: 'bahce', bolum: 'Bahçe kapısı · 21.30', mood: 'gece', on: ['selim'], lines: [
      [N, 'Saat dokuz buçuk. Bahçe kapısının önünde farları yanıp sönen araba Selim’in; motoru hâlâ çalışıyor.'],
      [N, 'Selim bugün öğleden sonra hastanedeydi, babaannenin yanında. Yüzünde o odanın yorgunluğu hâlâ duruyor.', 'e_refakat_selim'],
      [N, 'Selim arabadan inip kapının demirine yaslanıyor. Ceketini çıkarmış, gömleğinin kolları sıvalı.'],
      ['selim', 'Biliyorum, şu an yüzüme bakmak istemiyorsun. O imzayı neden attığımı bu akşam göstermem lazım.'],
      ['selim', 'Tarabya’ya gidiyoruz. Babamın kırk yıldır kimseyi sokmadığı bir yere.'],
      [N, 'Telefonun titriyor. Kenan’dan değil; tanımadığın bir numaradan tek satır: “Bu gece yalıdan ayrılma.”']],
      ipucu: 'Selim’le gidersen bir sırrı görürsün. Kalırsan yalının gecesini görürsün.',
      choices: [
        { t: 'Arabaya bin: “Göster o zaman.”', to: 't0', set: 'k6_selim_dinle', adim: 'y6_imza.dinle', guven: { selim: +1 }, toast: 'Selim kapıyı açtı.',
          buyuk: 'Selim’le Tarabya’ya gittin. Yalıyı bu gece boş bıraktın.' },
        { t: 'Kapıyı kapat: “İmzanı attın Selim. Git.”', to: 'y1', set: 'k6_selim_sil', guven: { selim: -2 }, toast: 'Farlar yokuşta kayboldu.',
          buyuk: 'Selim’e kapıyı kapattın ve yalıda kaldın. Bu gece evin başında sen varsın.' }] },

    // ---------- Tarabya ----------
    t0: { set: 'sokak', bolum: 'Sahil yolu', mood: 'gece', on: ['selim'], lines: [
      [N, 'Selim sahil yolundan yavaş sürüyor. Radyoyu açıp hemen kapatıyor. Camlar buğulanıyor.'],
      [N, 'Rumeli Hisarı’nın ışıkları suya düşüyor. Üç yıl önce bu yoldan düğün salonuna gidecektiniz.'],
      ['selim', 'O gün bu yoldan geçerken arabayı durdurdum. Babam telefondaydı. “Karahanlı’nın torunuyla evlenirsen o yalıyı sana düğün hediyesi alırım” dedi.'],
      ['selim', 'Sana bir ev için evleniyormuşum gibi gelsin istemedim. Gittim. Aptalca, biliyorum.'],
      [N, 'Bunu üç yıldır bekliyordun. Şimdi duyunca ne yapacağını bilmiyorsun.']],
      ipucu: 'Selim üç yıl sonra açıklama yaptı. Kabul etmek ya da etmemek senin elinde.',
      choices: [
        { t: '“Bana sorabilirdin.”', to: 't1', set: 'f_selim_sorabilirdin', guven: { selim: +1 }, toast: 'Selim “Biliyorum” dedi. Sesi kırıldı.' },
        { t: '“Bunu sonra konuşuruz. Önce şu yeri göster.”', to: 't1', set: 'f_selim_sonra', toast: 'Selim gaza bastı.' }] },

    t1: { set: 'gazino_bugun', bolum: 'Tarabya · 22.00', mood: 'gece', on: ['selim'], lines: [
      [N, 'Gazinonun önü sahil yolundan bakınca yeni boyanmış gibi duruyor. Kapısında paslı bir zincir var.'],
      ['selim', 'Babam burayı 1985’te aldı. Hiç açmadı. Her yıl yalnızca dışını boyatır.'],
      ['selim', 'Her 22 Eylül’de bir saatliğine tek başına buraya gelir, üst katta oturur. Ne yaptığını kimse bilmez.'],
      [N, 'Selim cebinden bir anahtar çıkarıyor. “Babamın anahtarlığından aldım” diyor. “Üç hafta önce. Fark etmedi.”'],
      [N, 'İçerisi toz ve rutubet kokuyor. Çarşaflarla örtülmüş masalar, köşede bir orkestra sahnesi var.'],
      [N, 'Sahnenin önünde kırk yıl önce bırakılmış bir mikrofon ayağı duruyor. Selim telefonunun ışığıyla yolu gösteriyor.'],
      [N, 'Duvarlarda solmuş fotoğraflar asılı: gazinonun açılışı, şarkıcılar, dolu masalar. Bir tanesinde yüzler tanıdık.']], next: 't1f' },

    t1f: { set: 'gazino_bugun', mood: 'gece', on: ['selim'], lines: [
      [N, 'Fotoğrafta genç bir Nevzat Arslan bir masanın başında ayakta duruyor. Masada oturan kadın kameraya değil, ona bakıyor.'],
      [N, 'Kadının saçları topuz, boynunda ince bir zincir. Babaannen. Kırk yaşında, gülümsemiyor.'],
      ['selim', 'Bu fotoğrafı ilk kez görüyorum. Babam buraya hiç kimseyi sokmazdı, ben de dahil.'],
      [N, 'Fotoğrafın altında kurşun kalemle bir tarih yazılı: Ağustos 1984. Masadan bir ay önce.']],
      ipucu: 'Fotoğrafı alırsan babaannenin o yazını yanında taşırsın. Bırakırsan Nevzat’ın duvarında kalır.',
      choices: [
        { t: 'Fotoğrafı çerçevesinden çıkarıp cebine koy.', to: 't1v', set: 'f_foto_al', guven: { muzeyyen: -1, selim: +1 }, toast: 'Selim bir şey demedi.' },
        { t: 'Fotoğrafı yerinde bırak.', to: 't1v', set: 'f_foto_birak', guven: { muzeyyen: +1 }, toast: 'Kadın duvarda gülümsemeden kaldı.' }] },

    t1v: { set: 'gazino_bugun', mood: 'gece', on: ['selim'], lines: [
      [N, 'Barın arkasındaki duvarda daha küçük bir fotoğraf var: yeşil çuhanın başında bir krupiye, uzun parmakları destenin köşesinde.'],
      [N, 'Rıfat’ın küpüründeki adam. Kelepçesiz, gülümsüyor.', 'd_kupur_al'],
      [N, 'Selim’in sana yazdığı ad geliyor aklına: Vahap. Babasının şoförü.', 'd_kupur_selim'],
      [N, 'Bu yüzü bir yerde gördün. Rıfat’ın kulübesinde, faturaların altına geri bıraktığın küpürde.', 'd_kupur_birak'],
      [N, 'Selim fotoğrafa senin baktığın kadar uzun bakmıyor. Gözü kapıda; dışarıda bir araba sesi var mı diye dinliyor.']],
      ipucu: 'Bu krupiye kırk yıl önce de oradaydı. Bu gece nerede olduğunu Selim biliyor olabilir.',
      choices: [
        { t: '“Selim, bu adam kim?”', to: 't2', set: 'f_krupiye_sor', guven: { selim: +1 } },
        { t: 'Telefonunla fotoğrafın fotoğrafını çek. Bir şey sorma.', to: 't2', set: 'f_krupiye_foto' },
        { t: 'Fotoğrafı ters çevir, duvara dayalı bırak.', to: 't2', set: 'f_krupiye_cevir', guven: { selim: -1 } }] },

    t2: { set: 'gazino_bugun', mood: 'gece', on: ['selim'], tepki: [
      { satir: 1, secenekler: [{ t: 'Neden bana söylemedin?', y: 0, cevap: 'Söyleseydim imza atabilir miydim?' }, { t: '(dinle)', y: 1 }, { t: 'Yalan söylüyorsun.', y: -1, cevap: 'Göreceksin.' }] }],
      lines: [
      ['selim', 'Üç hafta önce merdivenin başında beklerken babamın birine bir satır dikte ettiğini duydum. Kelime kelime.'],
      ['selim', 'Yazan adam her kelimeden sonra kalemi hokkaya batırıyordu. Eski usul. Kırk yıl önce öğrenilmiş bir el.'],
      [N, 'Selim masanın üstündeki çarşafı çekiyor. Altından yeşil çuha çıkıyor; kırk yıl önceki masanın aynısı.'],
      ['selim', 'Satır senedin altındaki boşluğa yazıldı. Tutanağa imzamı atmasaydım senedin aslı kasadan çıkmazdı.'],
      ['selim', 'Yarın sabah dokuzda Kadıköy’de bir bilirkişi bekliyor. Öğlen savcılık. Babam ya “oğlum yaptı” diyecek ya “ben yaptırdım”.'],
      [N, 'Selim imzayı yavaş atmıştı. Mahkemede kendi imzasını tanıyabilmek için.'],
      [N, 'Babasının elinden bir ev alacak, karşılığında babasını kaybedecek. Bunu sana anlatırken sesi hiç titremiyor.']],
      ipucu: 'Selim’in planına inanırsan yanında yürürsün. Sorarsan bir şey daha öğrenirsin.',
      choices: [
        { t: '“Sana inanıyorum. Ne lazım?”', to: 't3', set: 'f_plan_inan', guven: { selim: +1 }, toast: 'Selim ilk kez gülümsedi.' },
        { t: '“Baban ya seni seçecek ya yalıyı. Sen hangisini istiyorsun?”', to: 't3', set: 'f_plan_sor', toast: 'Selim cevap veremedi.' }] },

    t3: { set: 'gazino', mood: 'gece', lines: [
      [N, 'Selim üst kata çıkıp kasanın şifresini deniyor. Sen alt salonda kalıyorsun; burada birileri bir şey bırakmış olmalı.']],
      ipucu: 'Satırı yazan el burada bir iz bırakmış olabilir.',
      oyun: { tur: 'ara', soru: 'Gazinonun salonunda satırı yazan elin izini ara.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'ortu', ad: 'Sahne', t: 'Sahnenin kenarında bir kurutma kâğıdı var. Mürekkep tersine geçmiş; aynada okunursa o satır çıkıyor.' },
          { yer: 'mum', ad: 'Sahne ışıkları', t: 'Sahne ışıklarının dibinde bir hokka duruyor. Mürekkebi taze, üç haftadan eski değil.' },
          { yer: 'sandalye', ad: 'Basamaklar', t: 'Basamağın kenarına bir krupiye yeleği bırakılmış. Cebinde bir kartvizit: “Vahap. Emekli.”' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkenin desenleri aşınmış. Burada en son kırk yıl önce dans edilmiş.' },
          { yer: 'duvar', ad: 'Sahne perdesi', bos: true, t: 'Perdenin yanında solmuş bir afiş var. Kırk yıl önceki bir şarkıcının adı, gülümseyen bir yüz.' }],
        sonucMetni: { tamam: 'Kurutma kâğıdı ve Vahap’ın kartı. Satırı yazan el belli.', eksik: 'Bir tek kurutma kâğıdını buluyorsun. Yine de bir şey.' } },
      choices: [
        { t: 'Kurutma kâğıdını buldun.', to: 't4', sonuc: 'tamam', adim: 'y6_imza.iz', delil: 'sumen', set: 'f_sumen' },
        { t: 'Kurutma kâğıdının bir parçasını aldın.', to: 't4', delil: 'sumen', set: 'f_sumen_yarim' }] },

    t4: { set: 'gazino_ust', bolum: 'Gazinonun üst katı · 23.10', mood: 'gece', on: ['selim'], lines: [
      [N, 'Üst kat kırk yıl önceki gibi duruyor. Çarşaflı bir masa, üç sandalye, sırrı dökülmüş bir ayna.'],
      [N, 'Masanın üstünde boş bir kahve fincanı duruyor. Kenarındaki ruj izi kırk yıl önce kurumuş.'],
      [N, 'Selim duvara gömülü yeşil kasanın önünde. Şifreyi tek seferde çeviriyor: 22-09-84.'],
      [N, 'Kasanın içinde senedin aslı, bir zarf dekont ve iple bağlanmış, kenarından mor bir kâğıt görünen bir mektup destesi var.'],
      [N, 'Dekontlar on bir ay boyunca her ay aynı adrese yapılmış: P.S. Danışmanlık. İlki ipotekten bir ay önce.'],
      [N, 'Destenin üstündeki kâğıt lavanta kokuyor. Babaannenin el yazısı: “Nevzat’a.”'],
      [N, 'Aşağıda bir arabanın kapısı kapanıyor. Selim pencereye koşuyor: “Babamın şoförü.”'],
      ['selim', 'Senedi ben alıyorum. Sen birini al, çabuk. Üçünü birden saklayamayız.']],
      ipucu: 'Dekontlar Perihan’ı yakar. Mektuplar babaannenin kırk yılını açar. Yalnızca birini götürebilirsin.',
      sure: 10,
      choices: [
        { t: 'Dekontları al.', to: 't4b', set: 'k6_kasa_dekont', varsayilan: true, guven: { kenan: +1 }, toast: 'Zarfı ceketinin içine soktun.', delil: 'dekont',
          buyuk: 'Perihan’a yapılan ödemelerin dekontlarını aldın. Arslan’ın avukatı kim, artık biliyorsun.' },
        { t: 'Mor mektup destesini al.', to: 't4b', set: 'k6_kasa_mektup', guven: { muzeyyen: +1 }, toast: 'Lavanta kokusu ceketine sindi.', delil: 'mor_mektup',
          buyuk: 'Babaannenin Nevzat’a yazdığı mektupları aldın. Kırk yılın sırrı ceketinde.' }] },

    t4b: { set: 'gazino_ust', mood: 'gergin', on: ['selim'], lines: [
      [N, 'Merdivenden ağır ayak sesleri geliyor. Bir fenerin ışığı kapının altından süzülüyor.'],
      [N, 'Selim kasanın kapağını sessizce kapatıyor. Odada saklanacak bir tek perde var, bir de pencere.'],
      [N, 'Şoförün sesi merdivenin başında: “Selim Bey? Siz misiniz?”'],
      [N, 'Selim dudaklarıyla bir ad söylüyor, sesi çıkmadan: Vahap. Barın arkasındaki fotoğraftaki adam bu kapının önünde.', 'f_krupiye_sor']],
      ipucu: 'Saklanırsan şoför bir şey görmez. Karşısına çıkarsan Nevzat bu gece öğrenir.',
      sure: 8,
      choices: [
        { t: 'Perdenin arkasına geç.', to: 't5', set: 'f_saklan', varsayilan: true, toast: 'Fener odada dolaşıp çıktı.' },
        { t: 'Kapıyı aç: “Benim. Babama söyle, burada oğlu var.”', to: 't5', set: 'f_karsi', guven: { selim: +1 }, toast: 'Şoför bir şey demeden indi.' }] },

    t5: { set: 'gazino_bugun', mood: 'gece', on: ['selim'], lines: [
      [N, 'Fener odada bir tur atıp sönüyor. Şoförün ayak sesleri merdivenden iniyor.', 'f_saklan'],
      [N, 'Şoför Selim’i görünce başını eğiyor ve tek kelime etmeden iniyor. Selim derin bir nefes alıyor.', 'f_karsi'],
      ['selim', 'Artık biliyor. İyi. Yarın sabah zaten bilecekti.', 'f_karsi'],
      [N, 'Arka bahçenin basamaklarından iniyorsunuz. Şoförün feneri üst katın penceresinde dolaşıyor.'],
      [N, 'Selim’in arabası sahil yolunda. Motoru çalıştırırken senedin aslını göğsüne bastırıyor.'],
      [N, 'Ceketinin iç cebinde aldığın şeyin ağırlığını hissediyorsun. Bir zarf bu kadar ağır olmamalı.'],
      ['selim', 'Yarın sabah dokuzda Kadıköy. Gelir misin?'],
      [N, 'Telefonun titriyor. Gece kimi uyaracaksın?']],
      ipucu: 'Bu gece biri yalıdan uzakta olmalı, biri de yakın.',
      choices: [
        { t: 'Hatice’ye yaz: “Bu gece hastanede kal.”', to: 't6', set: 'f_uyar_hatice', adim: 'y6_imza.haber', guven: { hatice: +1 } },
        { t: 'Kenan’ın kapalı telefonuna sesli mesaj bırak: “Neredeysen dön.”', to: 't6', set: 'f_uyar_kenan', adim: 'y6_imza.haber', guven: { kenan: +1 } }] },

    // ---------- Yalı ----------
    y1: { set: 'iskele', bolum: 'Yalının iskelesi · 22.00', mood: 'gece', on: ['balikci'], lines: [
      [N, 'Gece iskelede oturuyorsun. Su siyah ve sakin. Bir motor ışıklarını yakıp iskeleye yanaşıyor.'],
      [N, 'Motorun içinde kasketli, yaşlı bir balıkçı var. Halatı babaya atıp sana bakıyor.'],
      ['balikci', 'Ben Yaşar. Sarıyer’den. Kenan Bey’in kardeşisiniz, değil mi? Yüzünüz benziyor.'],
      ['balikci', 'Deden bir gece bana kefil olmuştu. Tarabya’da, ben on altı yaşında bir garsondum. Onun torununa bir borcum var.', 'c_yasar_kefil'],
      ['balikci', 'Deden bir gece tepsime bir fiş bırakmıştı. Tarabya’da. O fişle annemin kirasını ödedim.', 'c_yasar_bahsis'],
      ['balikci', 'Dün gece Kenan Bey denizden çıkıp teknemin yanına geldi. Sırılsıklam. Karşıya geçirdim.'],
      ['balikci', 'Bir şey bırakmamı istedi. Size verecekmişim, başkasına değil.'],
      [N, 'Yaşar’ın ellerinde balık ağı yaraları var. Cebinden ıslanmış, katlanmış bir kâğıt çıkarıyor.']],
      ipucu: 'Yaşar bildiğinden fazlasını söylemez. Ama sorarsan bir şey daha söyler.',
      choices: [
        { t: '“Kenan nereye gitti Yaşar Usta?”', to: 'y1b', set: 'f_yasar_sor', adim: 'y6_imza.dinle', guven: { kenan: +1 } },
        { t: 'Kâğıdı al, teşekkür et ve Yaşar’ı gönder.', to: 'y2', set: 'f_yasar_gonder', adim: 'y6_imza.dinle' }] },

    y1b: { set: 'iskele', mood: 'gece', on: ['balikci'], lines: [
      [N, 'Yaşar halatı elinde tutup yalıya bakıyor. Bütün pencereler karanlık, bir tek mutfağın küçük lambası yanıyor.'],
      ['balikci', 'Bu gece burada tek misiniz? Motorumu iskelenin önüne demirleyebilirim. Uyumam zaten, ağ örerim.']],
      ipucu: 'Yaşar denizden bakar. Karadan bakamadığın bir şeyi görebilir.',
      choices: [
        { t: '“Demirle Yaşar Usta. Sağ ol.”', to: 'y2', set: 'f_yasar_nobet', guven: { kenan: +1 } },
        { t: '“Gerek yok. Kapıları kilitledim.”', to: 'y2', set: 'f_yasar_git' }] },

    y2: { set: 'iskele', mood: 'gece', on: ['balikci'], lines: [
      [N, 'Yaşar başını sallayıp motorunu iskelenin on metre açığına demirliyor. Halatı bağlarken alçak sesle bir türkü mırıldanıyor, sözlerini yutarak.', 'f_yasar_nobet'],
      [N, 'Yaşar omuz silkiyor. “Siz bilirsiniz” diyor ama motorunu çalıştırmadan önce yalıya uzun uzun bakıyor.', 'f_yasar_git'],
      ['balikci', 'Söylemedi. Sadece “Bekir’in adamı beni bulmasın” dedi. Kumdaki büyük ayak izi o adamınmış.', 'f_yasar_sor'],
      [N, 'Yaşar halatı çözüp gidiyor. Motorunun ışığı Rumeli kıyısına doğru küçülüyor.', 'f_yasar_gonder'],
      [N, 'Katlanmış kâğıtta Kenan’ın aceleyle yazılmış satırı var: “Bekir’in senedini oku. Sigorta.”'],
      [N, 'Sigorta. Bekir’in senedinde teminat yalının eşyalarıydı. Eşyaların sigortası kime yazılıydı?'],
      [N, 'Telefonun çalıyor. Ekranda Perihan Sayar’ın adı var. Saat on buçuk.']], next: 'y2p' },

    y2p: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Perihan’ın sesi kibar ama acele: “Geç oldu, kusura bakmayın. Yalıda mısınız? Yarın sabah için bir evrak lazım.”'],
      [N, 'Arkadan bir arabanın sinyal sesi geliyor. Perihan dışarıda, bir yerde, yolda.'],
      [N, 'Kenan’ın notu hâlâ elinde. Sigorta.']],
      ipucu: 'Perihan’a nerede olduğunu söylersen o da bilir. Söylemezsen kimse bilmez.',
      choices: [
        { t: '“Evet, yalıdayım. Sabah gelin.”', to: 'y2q', set: 'f_perihan_bilir', guven: { kenan: +1 } },
        { t: '“Hastanedeyim. Yalıda kimse yok.”', to: 'y2q', set: 'f_perihan_yalan', guven: { hatice: +1 } }] },

    y2q: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Perihan “Tamam, sabah ararım” deyip kapatıyor. Kapatmadan önce bir an susuyor, sanki birine bir şey söylüyor.', 'f_perihan_bilir'],
      [N, 'Perihan “Ya, iyi. Geçmiş olsun” deyip kapatıyor. Sesinde rahatlamaya benzer bir şey var.', 'f_perihan_yalan'],
      [N, 'Kimin rahatladığını düşünürken telefon yine titriyor. Bu sefer Hatice yazıyor.']], next: 'y3' },

    y3: { set: 'iskele', mood: 'gece', lines: [
      [N, 'Ekranda Hatice’nin adı. Bu saatte hiç yazmazdı.']],
      ipucu: 'Hatice’nin nerede olduğunu sor. Sesi sakin ama yazısı acele.',
      oyun: { tur: 'sohbet', kim: 'hatice', soru: 'Hatice yazıyor.', akis: [
        ['hatice', 'yalıda mısın {kh}'],
        { secenek: [
          { t: 'Evet. Sen neredesin?', y: 1, cevap: [['hatice', 'kuzguncuktayım. dayanamadım, kapıya bakmaya geldim'], ['hatice', 'hanımım uyuyor. bir saate dönerim']] },
          { t: 'Neden soruyorsun?', y: 0, cevap: [['hatice', 'kapıyı kilitle diye']] },
          { t: 'Seni ilgilendirmez.', y: -1, cevap: [['hatice', 'peki']] }] },
        ['hatice', 'mutfakta ocağın düğmesi gevşek. bak bir'],
        { secenek: [
          { t: 'Bakarım. Merak etme.', y: 1, cevap: [['hatice', 'iyi geceler']] },
          { t: 'Sen hiç uyumaz mısın?', y: 0, cevap: [['hatice', 'kırk yıldır az']] }] }],
        sonucMetni: { iyi: 'Hatice Kuzguncuk’ta. Bir saate hastaneye dönecek.', orta: 'Hatice kısa yazıyor, nerede olduğunu söylemiyor.', kotu: 'Hatice çevrimdışı.' } },
      choices: [
        { t: 'Hatice’yle yazıştın.', to: 'y3s', sonuc: 'iyi', adim: 'y6_imza.haber', set: 'f_hatice_kuzguncuk', guven: { hatice: +1 } },
        { t: 'Kısa yazıştın.', to: 'y3s', set: 'f_hatice_kisa' }] },

    y3s: { set: 'bahce', bolum: 'Bahçe kapısı · 23.00', mood: 'gece', on: ['sahin'], lines: [
      [N, 'Bahçe kapısının demiri tıngırdıyor. Siyah ceketli genç adam yine orada; Şahin. Sigarasını kapının taşına bastırıp söndürüyor.'],
      ['sahin', 'Kenan Bey hâlâ yok mu? Bekir Bey merak ediyor. Ev de çok sessiz bu gece.'],
      [N, 'Ayakkabıları büyük, ucu çamurlu. Bakışları senin arkandan yalının pencerelerine kayıyor; hangisinin ışığı yanıyor, hangisinin sönük.'],
      ['sahin', 'Siz bu gece burada mı yatacaksınız?']],
      ipucu: 'Şahin evin boş olup olmadığını öğrenmek istiyor. Ona ne söylersen kendi gecen de değişir.',
      choices: [
        { t: '“Buradayım. Gece boyunca uyumayacağım.”', to: 'y3t', set: 'f_sahin_burada', guven: { muzeyyen: +1 } },
        { t: 'Telefonu çıkar: “Komiser Tuncay’ı arıyorum.”', to: 'y3t', set: 'f_sahin_polis', guven: { kenan: -1 } },
        { t: '“Yok, hastaneye gidiyorum.”', to: 'y3t', set: 'f_sahin_yalan', guven: { hatice: +1 } }] },

    y3t: { set: 'bahce', mood: 'gece', on: ['sahin'], lines: [
      ['sahin', 'İyi. Bu evde birinin uyanık olması iyi.', 'f_sahin_burada'],
      [N, 'Şahin gülümseyip ellerini kaldırıyor. “Arayın” diyor. “Ben bir şey yapmadım ki.” Sonra yokuştan iniyor.', 'f_sahin_polis'],
      [N, 'Şahin başını sallıyor. “Geçmiş olsun” diyor. Sonra kapının önünde biraz daha duruyor.', 'f_sahin_yalan'],
      [N, 'Yokuşun dibinde bir motor çalışıyor ama far yanmıyor.'],
      [N, 'Bahçe kapısını kilitleyip zinciri iki kez dolaştırıyorsun. Ellerin buz gibi.']], next: 'y3u' },

    y3u: { set: 'bahce', mood: 'gece', on: [], lines: [
      [N, 'Bahçe duvarının üstünden sahil yoluna bakıyorsun. Otobüs durağının yanında gri bir araba park etmiş; farları kapalı, içinde bir sigara ateşi.'],
      [N, 'Plakanın yanındaki baro çıkartmasını sabah Nişantaşı’nda görmüştün. Perihan “dışarıdayım” demişti; bu kadar yakında olduğunu söylememişti.'],
      [N, 'Sigaranın ateşi bir parlıyor, bir sönüyor. Araba hiç kıpırdamıyor.']],
      ipucu: 'Perihan bu gece neyi bekliyor? Sormak da, sormamak da bir şey anlatır.',
      choices: [
        { t: 'Yokuşu in, arabanın camına vur.', to: 'y3v', set: 'f_perihan_cam', guven: { kenan: +1 } },
        { t: 'Perihan’ı ara. Arabanın içinde telefonun yanıp yanmadığına bak.', to: 'y3v', set: 'f_perihan_ara' },
        { t: 'Perdeyi çek. Görmemiş ol.', to: 'y3v', set: 'f_perihan_bos', guven: { hatice: +1 } }] },

    y3v: { set: 'bahce', mood: 'gece', on: [], lines: [
      [N, 'Perihan camı yarısına kadar indiriyor. Yüzü yorgun. “Bekir’in adamı yokuşta” diyor. “Gitmesini bekliyorum. Gidince ben de giderim.”', 'f_perihan_cam'],
      [N, 'Arabanın içinde bir ekran yanıyor ama Perihan açmıyor. Telefon susunca araba çalışıyor ve Rumeli Hisarı’na doğru gidiyor.', 'f_perihan_ara'],
      [N, 'Perdeyi çekiyorsun. Kumaşın arkasında sigaranın ateşi bir süre daha görünüyor, sonra kayboluyor.', 'f_perihan_bos'],
      [N, 'Saat on bire on var. Yokuşun dibindeki motor da susmuş.']], next: 'y4' },

    y4: { set: 'bahce', mood: 'gece', on: [], lines: [
      [N, 'Saat on biri geçiyor. Yalının bütün ışıkları sönük; bir tek senin telefonunun ekranı yanıyor.'],
      [N, 'Mutfakta ocağın düğmesine bakıyorsun; gerçekten gevşek. Sıkıştırıp kapatıyorsun.'],
      [N, 'Kenan’ın odasındaki poliçeyi hatırlıyorsun; ilk sayfasında “Teminat: menkuller” yazıyordu.', 'f_kenan_oda'],
      [N, 'Bahçede rüzgâr çıkıyor, manolya hışırdıyor. İskelede bir halat babaya sürtünüp gıcırdıyor.'],
      [N, 'İskelenin önünde Yaşar’ın motorunun küçük ışığı yanıp sönüyor. Suyun üstünde bir kibrit çakılıyor, sonra sönüyor.', 'f_yasar_nobet'],
      [N, 'Uyku gözünden akıyor. Bu gece nerede yatacaksın?']],
      ipucu: 'Kulübeden iskele görünür. Salondan mutfak kapısı duyulur.',
      choices: [
        { t: 'Rıfat’ın kulübesinde yat. Kapısını açık bırak.', to: 'y5', set: 'k6_gece_kulube', guven: { hatice: +1 }, adim: 'y6_imza.iz', delil: 'cakmak',
          buyuk: 'O gece Rıfat’ın kulübesinde yattın. İskeleyi gören tek pencere seninkiydi.' },
        { t: 'Salonda, piyanonun yanındaki kanepede yat.', to: 'y5', set: 'k6_gece_salon', guven: { kenan: +1 }, adim: 'y6_imza.iz', delil: 'iz43',
          buyuk: 'O gece salonda, evin göbeğinde yattın. Mutfak kapısı birkaç adım ötendeydi.' }] },

    y5: { set: 'bahce', mood: 'gece', on: [], lines: [
      [N, 'Kulübenin penceresinden iskele görünüyor. Bir motor ışıklarını kapatıp iskeleye yanaşıyor; sesi rölantide, alçak.', 'k6_gece_kulube'],
      [N, 'Kalkıp çıkana kadar motor uzaklaşmış. İskelenin tahtasında kırmızı, plastik bir çakmak duruyor.', 'k6_gece_kulube'],
      [N, 'Mutfak kapısının menteşesi gıcırdıyor. Doğrulduğunda kapının camında bir gölge, elinde bir bidon.', 'k6_gece_salon'],
      [N, '“Kim o?” diye bağırınca gölge kaçıyor. Mutfağın eşiğinde çamurlu, büyük bir ayakkabı izi kalmış.', 'k6_gece_salon'],
      [N, 'Rıfat’ın kulübesinin yanında duvara yaslı duran el merdiveni yerinde yok.'],
      [N, 'Burnuna bir koku geliyor. Mazot. Ve yukarıdan, üst kattan, bir şeyin çatırdadığı duyuluyor.']],
      next: 'f9b' },

    f9b: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, 'İskelede çakmağı alıp cebine koyuyorsun. Merdiveni çıkarken üst katın penceresinden turuncu bir ışık sızıyor.', 'k6_gece_kulube'],
      [N, 'İzin fotoğrafını çekiyorsun. Kırk üç numara olmalı; Sarıyer’deki iz gibi derin.', 'k6_gece_salon'],
      [N, 'Telefonuna sarılıp 112’yi tuşluyorsun. Parmakların titriyor.'],
      [N, 'Merdivenin başına koşuyorsun ama duman yüzüne çarpıp seni geri itiyor. Babaannenin kapısının altından turuncu bir ışık sızıyor.'],
      [N, 'Bahçeye çıkıyorsun. Yalının bütün pencereleri karanlık, bir tek üst kat yanıyor.']], next: 'f10' },

    t6: { set: 'gazino_bahce', bolum: 'Gazinonun arka bahçesi', mood: 'gece', on: ['krupiye', 'selim'], lines: [
      [N, 'Arabaya binmeden önce arka bahçenin basamaklarında bir gölge görüyorsun. Bankta yaşlı bir adam oturuyor, bastonu dizinde.'],
      [N, 'Uzun parmakları bastonun başında. Parmaklarının ucu mavi; mürekkep lekesi.'],
      ['krupiye', 'Selim Bey. Babanız beni buraya bu gece bekçilik için yolladı. Ben de denizi seyrediyordum.'],
      ['selim', 'Vahap Usta. Üç hafta önce salı günü babam size bir satır yazdırdı.'],
      [N, 'Yaşlı adam bir süre susuyor. Sonra ellerine bakıyor; kırk yıl önce bir destenin köşesinde duran başparmağa.'],
      ['krupiye', 'Ben yazarım Selim Bey. Kırk yıldır ne söylenirse onu yazarım. Söyleyeni sorun.']],
      ipucu: 'Vahap’ı sıkıştırırsan bir şey söyleyebilir. Bırakırsan belki yarın söyler.',
      choices: [
        { t: '“Yarın bilirkişinin önünde bunu söyler misiniz?”', to: 't6b', set: 'f_vahap_soz', guven: { selim: +1 }, toast: 'Vahap başını salladı. Bir kere.' },
        { t: 'Ellerinin fotoğrafını çek: “Mürekkep yalan söylemez.”', to: 't6b', set: 'f_vahap_foto', guven: { kenan: +1 }, toast: 'Vahap ellerini cebine soktu.' },
        { t: 'Bırak: “Gidelim Selim.”', to: 't6b', set: 'f_vahap_birak', guven: { muzeyyen: +1 } }] },

    t6b: { set: 'gazino_bahce', mood: 'gece', on: ['krupiye'], lines: [
      ['krupiye', 'Söylerim. Kırk yıl önce de bir şey söylemem gerekiyordu, söylemedim. İkisi bir olsun.', 'f_vahap_soz'],
      [N, 'Fotoğrafta mavi parmak uçları net çıkıyor. Vahap’ın yüzünde ne öfke var ne korku.', 'f_vahap_foto'],
      [N, 'Vahap arkanızdan bir şey söylüyor ama rüzgâr sözünü götürüyor.', 'f_vahap_birak'],
      [N, 'Selim arabanın kapısını açıyor. Saat on bir buçuğu geçiyor.']], next: 'f9' },

    f9: { set: 'gazino_bugun', mood: 'gece', on: ['selim'], lines: [
      [N, 'Sahil yolunda Selim’in arabası Yeniköy’e doğru ilerliyor. Saat gece yarısına yaklaşıyor.'],
      [N, 'Selim aniden frene basıyor. Karşı kıyıda, suyun üstünde turuncu bir ışık titriyor.'],
      ['selim', 'O sizin yalı.'],
      [N, 'Selim arabayı ters yöne çeviriyor. Karşıya geçmek için köprüye değil, Yeniköy iskelesine sürüyor; oradan bir motor bulacak.'],
      [N, 'Telefonunla 112’yi arıyorsun. Ses adresi tekrar ettiriyor, sonra “Ekip yolda” diyor.'],
      [N, 'İskelede yaşlı bir balıkçı motorunu çalıştırıyor. Selim ona para uzatıyor, adam almıyor: “Yangına para alınmaz.”'],
      [N, 'Fenerin ışığında balıkçının yüzünü görüyorsun. “Ben Yaşar” diyor. “Deden bir gece bana kefil olmuştu. Binin.”', 'c_yasar_kefil'],
      [N, 'Fenerin ışığında balıkçının yüzünü görüyorsun. “Ben Yaşar” diyor. “Deden bir gece tepsime bir fiş bırakmıştı. Binin.”', 'c_yasar_bahsis']], next: 'f10' },

    f10: { set: 'iskele', mood: 'gece', on: [], son: true, lines: [
      [N, 'Gece yarısını bir dakika geçiyor.'],
      [N, 'Yalının üst katından kalın, siyah bir duman yükseliyor. Babaannenin odasının penceresi turuncu.'],
      [N, 'Karşı kıyıdaki evlerin ışıkları bir bir yanıyor. Sudan bir motorun sesi uzaklaşıyor.'],
      [N, 'İçeride kırk yıllık her şey var: babaannenin defterleri, dedenin portresi, piyano.'],
      [N, 'Rıfat’ın sandığı ise bu gece Kuzguncuk’ta, Nadide Hanım’ın salonunda, dantel bir örtünün altında.', 'f_nadide_tasi'],
      [N, 'Tapu da içeride. Çalışma odasının çekmecesinde, sen koydun.', 'k5_tapu_aile']],
      gelecek: 'Gelecek bölümde: Alev Gecesi. Yanan evden yalnızca bir şey kurtarabileceksin.' }
  }
};
