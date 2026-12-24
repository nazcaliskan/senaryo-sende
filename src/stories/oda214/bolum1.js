import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 1: "Yurtta İlk Gece"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/ODA214_KANON.md.
// Eylül. Oyuncu Sivas'tan Kuzey Kampüs'e gelir, C Blok 214'e yerleşir, oda arkadaşı Ekin'le tanışır. Oryantasyonda Su, Barış,
// çocukluk arkadaşı Ilgaz ve Radyo Kuzey'in sesi Sarp. Fısıltı Kutusu ilk gönderisini atar. Haftalar geçer; vizelerden önceki
// gece 03:17'de hesap "214'te okumayan biri yatıyor" yazar, 04:12'de Ekin çantasını alıp gider.
//
// Mekânlar: apartman (C Blok girişi, danışma, merdivenler), oda (214), bahce (kampüs çimleri, oryantasyon), kafe (kantin, akşam kafesi).
// Bu bölümün bayrakları:
//   nurten_cay / soru_214 / saka_valiz          danışmada ilk konuşma
//   kural_tamam / dort_sordu / kendi_kural       Ekin'in kuralları
//   anne_iyi / anne_sikayet / anne_ekin          annenin ilk telefonu
//   ilgaz_sarildi / ilgaz_soguk / ilgaz_grup     Ilgaz'la karşılaşma
//   sarp_flort / sarp_soru / sarp_kacti          Sarp "214" deyince
//   takip / sikayet / itiraf_yolladi             Fısıltı Kutusu'nun ilk gönderisi
//   defter_gordu / gormezden / sir_paylasti      Ekin'in mavi defteri
//   kafe_ilgaz / kafe_sarp / kafe_ders           akşam kafesi
//   gece_sordu / gece_uyudu / gece_yaninda       03:17 gönderisi
//   durdurdu / birak / atki_verdi                04:12, Ekin giderken

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR: g1soguk soğuk açılış (04:12, 214) -> a0 · a5b -> g1ara ilk pazar 214'ü tanı (ara; oda plakası)
//   -> g1ilgaz çimlerde Ilgaz (uzun konuşma) -> a6 · a8 bölündü: g1grup vizeden önce grup (sohbet) -> a8b (süreli karar; varsayılan: uyuyor gibi yap)
//   Yeni bayraklar (sonraki bölümler kullanmaz): g1_ilgaz_anne / g1_ilgaz_sivas / g1_ilgaz_sus
export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'o1_oda', ad: '214’e yerleş', alt: 'Yeni yurt, yeni oda arkadaşı, üç maddelik bir anayasa. Üçüncü madde: sorma.',
      adimlar: [{ id: 'soru', ad: '214’ün geçmişini sor' }, { id: 'kural', ad: 'Anayasaya kendi maddeni ekle' }, { id: 'oda', ad: 'Odayı tanı' },
        { id: 'saygi', ad: 'Ekin’in defterine saygı göster' }, { id: 'grup', ad: 'Grubu vizeye hazırla' }], gerek: 3,
      odul: { guven: { ekin: +1 }, not: 'Ekin sana daha çok güveniyor · ipucu: altıyı yirmi geçe taze simit bulan biri gece uyumuyordur.' } }],
  nodes: {
    g1soguk: { set: 'oda', mood: 'gece', soguk: true, lines: [
      [N, 'Saat dördü on iki geçiyor. Bir yurt odası. İki yatak, biri boşalıyor.'],
      [N, 'Karanlıkta bir fermuar sesi. Bir çanta. Pencerenin önünde bir kaktüs.'],
      [N, 'Kapı çok yavaş açılıyor, çok yavaş kapanıyor. Koridorun ışığı bir an içeri düşüp kayboluyor.'],
      [N, 'O boşalan yatağın sahibini daha tanımıyorsun. Eylül, ilk gün, valizin elinde.']],
      next: 'a0' },

    // Mini oyun (ara): ilk pazar, 214'ü tanı.
    g1ara: { set: 'oda', lines: [
      [N, 'İlk pazar. Ekin sabah erkenden çıkmış, nereye, söylememiş. Üçüncü madde. Oda bir saatliğine senin.'],
      [N, 'Sormak yasak. Bakmak yasak değil. Anayasada öyle bir madde yok.']],
      ipucu: 'Bu odada iki kişi yaşıyor ama biri izini siliyor. Silemediği yerlere bak.',
      oyun: { tur: 'ara', soru: 'Ekin’in odası sana ne anlatıyor?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'pervaz', ad: 'Pencere pervazı', t: 'Pervazda Profesör, Ekin’in kaktüsü. Saksının dibinde bir tutam beyaz toz. Parmakla değiyorsun: un.' },
          { yer: 'perde', ad: 'Mor perde', t: 'Perdenin arkasında bir çift iş ayakkabısı. Kaymaz taban, beyaz, burnunda kurumuş bir hamur lekesi.' },
          { yer: 'cezve', ad: 'Bakır cezve', t: 'Cezvenin yanında yasak ısıtıcının kablosu, dolabın arkasına itilmiş. Yurt kuralı bir, Ekin’in kuralı sıfır.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Karşı blokta biri pencereden çamaşır sarkıtmış. Rüzgâr bir çorabı alıp götürüyor. Çorap da yurttan kaçıyor.' },
          { yer: 'sehpa', ad: 'Sehpa', bos: true, t: 'Sehpada senin valizinden çıkan pestil. Ekin bir dilim almış, yerine bir not koymuş: “Teşekkürler.”' },
          { yer: 'hali', ad: 'Yuvarlak halı', bos: true, t: 'Halıda senin çorabın. Yurdun ilk haftası: çorapların yarısı halıda, yarısı makinede.' }],
        sonucMetni: { tamam: 'Un, iş ayakkabısı, yasak ısıtıcı. Ekin gece bir yerde çalışıyor. Ama sormak yasak.', eksik: 'Kapıda anahtar sesi. Ekin dönüyor. Sen çok masum bir yüzle pestil yiyorsun.' } },
      choices: [
        { t: 'Odayı tanıdın.', to: 'g1ilgaz', sonuc: 'tamam', adim: 'o1_oda.oda' },
        { t: 'Odaya göz attın.', to: 'g1ilgaz' }] },

    // Uzun, karşılıklı konuşma: kampüs çimlerinde Ilgaz.
    g1ilgaz: { set: 'bahce', on: ['ilgaz'], tepki: [
      { satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Teyzem her gün arıyor. Her gün aynı soru.' }, { t: '(göz devir)', y: 0 }, { t: 'Bebek değilim.', y: -1, ifade: 'kizgin', cevap: 'Biliyorum. Teyzeme söyle bunu, bana değil.' }] },
      { satir: 9, secenekler: [{ t: 'Ben de özledim.', y: 1, cevap: 'Bak. Kimseye söyleme ama.' }, { t: '(gülümse)', y: 0 }, { t: 'Ben hiç özlemedim.', y: -1, cevap: 'Yalancı. Pestili kim getirdi o zaman?' }] }],
      lines: [
      [N, 'Pazar öğleden sonra, kampüs çimleri. Ilgaz elinde iki simitle geliyor, birini sormadan uzatıyor.'],
      ['ilgaz', 'Annen aradı. Senin annen değil, benim annem. Senin annen benim annemi aramış, benim annem beni.'],
      [N, '“Ne istiyorlar?” diyorsun.'],
      ['ilgaz', 'Yemek yiyor mu, üşüyor mu, oda arkadaşı nasıl. Göz kulak ol dediler. Ben de göz kulak oluyorum.'],
      [N, 'Ilgaz simidini ikiye bölüyor, yarısını bir güvercine atıyor. Güvercin simidi değil Ilgaz’ı izliyor.'],
      ['ilgaz', 'Oda arkadaşın nasıl gerçekten? Annem soracak, bir cümle lazım.'],
      [N, '“Kaktüsü var” diyorsun. “Adı Profesör. Bir de üç maddelik anayasası.”'],
      ['ilgaz', 'Anayasa mı? Bizim mahallede anayasa yoktu. Bir tek Nazmi Amca’nın bakkal defteri vardı.'],
      [N, 'İkiniz de gülüyorsunuz. Sivas geliyor aklınıza: bakkal defteri, kar, sobanın üstünde kestane.'],
      ['ilgaz', 'Özledim mi bilmiyorum. Ama burada kimse kestane kokusunu bilmiyor. Bunu kime anlatacaksın?'],
      [N, 'Bir an susuyorsunuz. Çimlerde biri gitar çalıyor, hep aynı üç akorla.'],
      ['ilgaz', 'Neyse. Annene ne diyeyim? İyi mi diyeyim, çok iyi mi?']],
      ipucu: 'Ilgaz yalnızca annelere değil, sana da göz kulak. Ne söylersen memlekete gider.',
      choices: [
        { t: '“De ki çok iyi. Ve sen de iyisin. Bunu da söyle.”', to: 'g1ilgaz2', set: 'g1_ilgaz_anne', guven: { ilgaz: +1 } },
        { t: '“De ki burada da kar yağıyor. Yalan ama güzel.”', to: 'g1ilgaz2', set: 'g1_ilgaz_sivas' },
        { t: 'Bir şey deme. Simidinin yarısını Ilgaz’a ver.', to: 'g1ilgaz2', set: 'g1_ilgaz_sus' }] },

    g1ilgaz2: { set: 'bahce', on: ['ilgaz'], lines: [
      ['ilgaz', 'Ben de mi iyiyim? Tamam. İkimiz de iyiyiz. Annem buna inanmaz ama.', 'g1_ilgaz_anne'],
      [N, 'Ilgaz telefonunu çıkarıp yazıyor: “İyi. Ben de iyiyim.” Gönder. Sonra telefonu ters çeviriyor, utanmış gibi.', 'g1_ilgaz_anne'],
      ['ilgaz', 'Kar mı? Eylülde mi? Annem inanır ama. Annem bizim her şeyimize inanır.', 'g1_ilgaz_sivas'],
      [N, 'Ilgaz gülüyor. Güvercin de bir adım yaklaşıyor, gülmeyi simit sanıyor.', 'g1_ilgaz_sivas'],
      [N, 'Ilgaz simidi alıyor, bir şey demiyor. Mahallede de böyleydi: bir simit, bir sessizlik, yeterdi.', 'g1_ilgaz_sus'],
      [N, 'Gitarcı dördüncü bir akor buluyor. Çimlerdeki herkes alkışlıyor. Eylül bitmek üzere.']],
      next: 'a6' },

    // Mini oyun (sohbet): vizeden önce grup.
    g1grup: { set: 'oda', mood: 'gece', lines: [
      [N, 'Vize gecesi, saat on bir. Telefon titriyor. Grup. Bu grubun adını Barış koydu ve kimse değiştiremiyor: “Kantin Patatesi Dondurulmuş.”']],
      ipucu: 'Gruptaki herkes vizeden korkuyor ama kimse söylemiyor. Sen söylersen herkes söyler.',
      oyun: { tur: 'sohbet', kim: 'su', soru: 'Vize gecesi grup uyanık.', akis: [
        ['baris', 'arz eğrisi neydi ya. sağa mı kayıyordu sola mı'],
        ['su', 'sağa. fiyat artınca. sanırım'],
        ['ilgaz', 'su yanlış. ama tatlı yanlış'],
        { secenek: [
          { t: 'Talep artınca sağa kayıyor. Bence.', y: 1, cevap: [['ilgaz', 'doğru'], ['baris', 'tamam ezberledim. unuttum']] },
          { t: 'Ben de bilmiyorum.', y: 0, cevap: [['baris', 'güzel. birlikte kalırız']] },
          { t: 'Gülay Hoca bizi yakacak.', y: -1, cevap: [['su', 'yakmaz. arz eder'], ['baris', 'bu espri vizede çıkar']] }] },
        ['su', 'yarın sabah kantinde buluşalım mı. ben erken kalkarım'],
        ['baris', 'su erken kalkıyor mu. kaçta'],
        ['su', 'altı. rutinim var'],
        { secenek: [
          { t: 'Altıda nereye gidiyorsun?', y: 0, cevap: [['su', 'pilates'], ['su', 'yani yürüyüş. yani karışık']] },
          { t: 'Buluşalım. Ekin’i de getiririm.', y: 1, cevap: [['su', 'ekin gelmez ki'], ['su', 'yani gelir belki. bilmiyorum']] },
          { t: 'Uyuyacağım. Rutinim bu.', y: -1, cevap: [['baris', 'en iyi rutin']] }] },
        ['baris', 'herkes yatsın. fısıltı kutusu bu gece bir şey atacakmış diyorlar'],
        { secenek: [
          { t: 'Kim diyor?', y: 0, cevap: [['baris', 'herkes'], ['baris', 'yani ben duydum. birinden']] },
          { t: 'İyi geceler herkese.', y: 1, cevap: [['ilgaz', 'iyi geceler'], ['su', 'iyi geceler']] }] }],
        sonucMetni: { iyi: 'Grup susuyor. Bu grubun sustuğu ilk gece. Ya da susmuş gibi yapıyor.', orta: 'Barış bir pilav fotoğrafı atıyor. Saat on bir buçuk. Pilav kimin?', kotu: 'Grubu sessize alıyorsun. Bildirimler yine de yanıp sönüyor.' } },
      choices: [
        { t: 'Grubu vizeye hazırladın.', to: 'a8b', sonuc: 'iyi', adim: 'o1_oda.grup' },
        { t: 'Grupla biraz yazıştın.', to: 'a8b' }] },
    a0: { set: 'apartman', bolum: 'Bölüm 1 · Yurtta İlk Gece', on: ['nurten'], lines: [
      [N, 'Olay şu: Sivas’tan İstanbul’a okumaya geldin. İktisat, birinci sınıf. On bir saat otobüs, tekerleği kırık bir valiz ve bir yurt odası.'],
      [N, 'Kuzey Yurtları, C Blok. Kapıya bantlı kâğıt: “Asansör sizi sevmiyor. Merdiveni kullanın.” Hoş geldin, daha içeri girmeden bir makine seni reddetti.'],
      [N, 'Planın basit valla: oku, vizeleri geç, annen rahat etsin. Sakin bir ilk yıl. Panoda biri sormuş: “Kim benim yoğurdumu yedi?” Sakin dediysek o kadar.'],
      [N, 'Danışmada topuzuna kalem sokmuş bir kadın oturuyor. Önünde iki telefon, bir kayıt defteri, ince belli bardakta çay.'],
      ['nurten', 'Hoş geldin. Ben Nurten. Herkes Nurten Abla der. Sen de dersin. Kimliğin?'],
      [N, 'Kimliğini cama dayıyorsun. Fotoğrafa bakıyor, sana bakıyor. Fotoğraftaki sen on beş yaşındasın ve saçın, ne yalan söyleyeyim, berbat.'],
      ['nurten', 'Sivas. İktisat. Birinci sınıf. Annen dün iki kere aradı, bilgin olsun. Yemek yiyip yemediğini soracakmış. Daha gelmedin ama.'],
      [N, 'Defterde adını bulup yanına bir tik atıyor. Çekmeceden bir anahtar çıkarıyor.'],
      [N, 'Anahtarın etiketinde kalın kalemle 214 yazıyor. Etiketin köşesi yanık. Ne alaka?'],
      ['nurten', 'İki yüz on dört. İkinci kat, koridorun sonu, köşe oda. Penceresi bahçeye bakar. Yurdun en güzel odasıdır. Herkes ister.'],
      [N, 'Anahtarı doğrudan avucuna bırakıyor.'],
      ['nurten', 'Oda arkadaşın Ekin. İkinci sınıf. Sessizdir. Gece geç gelir, sabah erken kalkar. Ya da tersi. Ben hangisi olduğunu hâlâ çözemedim.'],
      [N, 'Bunu derken gözü yandaki ekrana kayıyor: turnikenin giriş çıkış listesi. Bir satır sarı yanıyor. Nurten Abla ekranı, tamamen tesadüfen tabii, kendine çeviriyor.'],
      ['nurten', 'Kurallar basit. Gece on ikide kapı kapanır. Kart okutmadan giren olmaz. Mutfakta kimsenin yoğurdunu yeme. Bir şey olursa bana gelirsin. Bir şey olmazsa da gelirsin, çay var.'],
      [N, 'Telefonun cebinde titriyor. Bakmana gerek yok, annen. Nurten Abla da biliyor, dudağının kenarı kıpırdıyor.'],
      [N, 'Camda bir kâğıt: “Kayıt denetimi her dönem ortasında yapılır. Kartınız ve öğrenci belgeniz yanınızda olsun.” Köşesi kıvrılmış. Biri bunu çok okumuş.'],
      [N, 'Telefonlardan biri çalıyor. Nurten Abla açıyor: “Yok canım, burada kimse kaybolmaz. Sadece geç kalır.” Kapatıyor.'],
      [N, 'Anahtar avucunda ısınmış. Bi şey soracaksın. Ne?']],
      ipucu: 'Bu kadın bu yurtta olan biten her şeyi görüyor. Ona nasıl yaklaştığın, ileride sana ne anlatacağını değiştirir.',
      choices: [
        { t: 'Valizden memleket pestilini çıkar: “Çayınızın yanına, Sivas’tan.”', to: 'a1', set: 'nurten_cay', guven: { nurten: +1 }, toast: 'Nurten Abla pestili çekmeceye sakladı.' },
        { t: '“214’te daha önce kim kalıyordu? Etiket neden yanık?”', to: 'a1', set: 'soru_214', adim: 'o1_oda.soru' },
        { t: '“Asansör beni neden sevmesin? Daha tanışmadık bile.”', to: 'a1', set: 'saka_valiz', guven: { nurten: +1 } }] },

    a1: { set: 'oda', on: ['ekin'], lines: [
      [N, 'Nurten Abla pestili bir koklıyor. “On iki yıldır kimse bana pestil getirmedi” diyor. “Anneni artık ben ararım.” Topuzdaki kalemi çıkarıp bir şey not ediyor. Demek o kalem de yazıyormuş.', 'nurten_cay'],
      [N, '“Geçen kış bir kız mum yaktı, söndürmeyi unuttu” diyor Nurten Abla. “Etiket yandı, oda yanmadı. Önce kim kalıyordu dersen, o cevap uzun.” Ve uzun kısmını anlatmadan başka telefona uzanıyor.', 'soru_214'],
      [N, 'Nurten Abla gülmüyor ama gözleri gülüyor. “Asansör kimseyi tanımaz. Ben tanırım, sana ben yeterim.” Başıyla merdiveni gösteriyor. Asansörle küslüğünüz resmen onaylandı.', 'saka_valiz'],
      [N, 'İkinci kat, koridorun sonu. 214’ün kartında tek isim var: Ekin. Yanı boş, senin yerin.'],
      [N, 'Kapı kilitli değil. İçeriden kısık bir radyo geliyor, yorgun bir erkek sesi: “Bu bir ders değil. Ama siz yine de not alın.”'],
      [N, 'Oda küçük: iki yatak, iki dolap, iki masa, tek pencere. Yani kavga çıkarsa sebebi belli. Pencerenin önündeki yatak asker gibi toplanmış.'],
      [N, 'Pervazdaki saksıda, şapkasını yamuk takmış bir profesör gibi duran tombul bir kaktüs var. Saksının etiketi kısa ve net: “Profesör. Dokunma. Isırır.”'],
      [N, 'Masada gri kapüşonlu biri organik kimya kitabına eğilmiş. Kitabın kenarında üç renkli kalem dizili. Sen girince dönmüyor, önce kalemin kapağını kapatıyor.'],
      ['ekin', 'Sen yenisin. Ekin. Kapı açıktı çünkü anahtarımı kaybettim. Yarın yenisini alırım. Nurten Abla’ya söyleme ama.'],
      [N, 'Kapüşonu indiriyor. Gözleri yorgun, sanki hiç bitmeyen bir gece var içinde. Ama gülümsemesi hızlı ve sıcak.'],
      ['ekin', 'Pencere benim, kusura bakma. Geçen yıldan beri. Gece yarısı kalkıyorum, ışığa gerek yok, pencere yeter. Senin yatak kapının yanı. Kalorifer orada, kışın bana dua edersin.'],
      [N, 'Çekmeceden katlanmış bir A4 çıkarıyor. Başlık iddialı: “214 Anayasası.”'],
      ['ekin', 'Üç madde. Bir: Gece yarısı kalkarsam uyanma. Uyanırsan da uyuyor gibi yap. İki: Ben yokken Profesör’ü üç günde bir sula. Bir bardak, fazla değil. Üç: Masamdaki mavi deftere dokunma.'],
      [N, 'Masanın köşesinde gerçekten mavi bir defter var, kalın, lastikli. Ekin konuşurken gözü bir kere ona kayıyor, sonra hemen sana dönüyor.'],
      ['ekin', 'Senin de kuralın varsa yaz. Dördüncü maddeyi sana bırakıyorum. Demokrasi.'],
      [N, 'Valizin kırık tekerleği eşiğe takılmış. Ekin hiçbir şey sormadan kendi ayakkabısının bağcığını çıkarıp tekerleği bağlıyor. Sonra ellerini cebine sokuyor, hiçbir şey yapmamış gibi.'],
      [N, 'Anayasa elinde. Kafanda gece yarısı ve o mavi defter. Ekin kalemi uzatmış, bekliyor. Ne yapacaksın?']],
      ipucu: 'Ekin kurallarını açıklamıyor, sadece koyuyor. Soru sormak da bir cevap. Susmak da.',
      choices: [
        { t: 'Kâğıdın altına imzanı at: “Anayasa kabul edilmiştir.”', to: 'a2', set: 'kural_tamam', guven: { ekin: +1 }, toast: 'Ekin anayasayı dolabın içine bantladı.' },
        { t: '“Gece yarısı nereye gidiyorsun?”', to: 'a2', set: 'dort_sordu', guven: { ekin: -1 } },
        { t: 'Dördüncü maddeyi yaz: “Kimse kimseye yalan söylemeyecek.”', to: 'a2', set: 'kendi_kural', adim: 'o1_oda.kural' }] },

    a2: { set: 'oda', on: ['ekin'], lines: [
      [N, 'İmzanı atıyorsun. Ekin imzana bir süre bakıyor, taklit edilir mi diye hesaplar gibi. Sonra kâğıdı dolabın içine bantlıyor. “Resmî gazetede yayımlandı.”', 'kural_tamam'],
      [N, 'Ekin kalemi geri alıyor. “İşe” diyor, sonra duruyor. “Yani kütüphaneye. Gece açık bir salon var.” İkinci cümle birinciden uzun sürüyor. Kalemin kapağını kapatırken bir kere ıskalıyor.', 'dort_sordu'],
      [N, 'Ekin dördüncü maddeyi okuyor. Cümle kısa ama o uzun okuyor. “Güzel madde” diyor, kâğıdı dolaba yapıştırırken. “Zor madde.”', 'kendi_kural'],
      [N, 'Telefon yine titriyor, açıyorsun. Annenin sesi hoparlörsüz odaya yayılıyor, arkada tencere kapağı tıkırdıyor. Annen telefonda hep bir şey pişirir, ses efekti o.'],
      ['annen', 'Vardın mı? Varmışsın. Nurten Hanım söyledi. Çok tatlı bir kadın. Yemek yedin mi? Yemedin. Sesinden belli.'],
      ['annen', 'Odan nasıl? Oda arkadaşın nasıl? Temiz mi? Sigara içiyor mu? Gece geç mi yatıyor? Annesi babası ne iş yapıyor?'],
      [N, 'Ekin masasına dönmüş, kitabına bakıyor ama sayfayı çevirmiyor. Bir kulağı, açıkça belli, bu telefonda.'],
      ['annen', 'Bak, sana yolluk koydum. Valizin sol cebinde. Kuru köfte. Bozulmaz. Oda arkadaşına da ver. Yalnız yemek olmaz, İstanbul’da insan yalnız kalır.'],
      [N, 'Valizin sol cebinde folyoya sarılmış bir paket, üstünde keçeli kalemle: “214 için.” Annen oda numarasını senden önce öğrenmiş. İstihbarat bu kadının yanında amatör kalır.'],
      [N, 'Kimyon, soğan, ev kokusu yayılıyor. Ekin sonunda sayfayı çeviriyor. Yanlış sayfayı.'],
      ['annen', 'Ilgaz’ı da ara. O da orada. Annesiyle konuştum. Bir yıldır orada, her yeri biliyor. Sana göz kulak olacakmış. Ben istedim.'],
      [N, 'Ilgaz. Adı duyunca aklına sekizinci sınıf geliyor, okulun arkasındaki duvar, bir bisiklet. Çocukluk arkadaşın. Bir yıl önce senden önce İstanbul’a geldi, o zamandan beri mesajlaşmadan öteye geçmediniz.'],
      ['annen', 'Ver bakayım şu oda arkadaşını. Ver ver. Bir merhaba diyeceğim.'],
      [N, 'Ekin başını çeviriyor ama telefona değil, folyoya bakıyor. Bir aileden korkan biri gibi değil, bir aileyi çoktandır duymamış biri gibi.'],
      [N, 'Annen hatta bekliyor, tencere bir kez daha tıkırdıyor. Ne yapacaksın?']],
      ipucu: 'Annen herkesi tanımak istiyor. Ekin’in ailesi hakkında hiçbir şey söylemediğini fark ettin mi?',
      choices: [
        { t: '“Anne, çok iyi biri. Kaktüsü bile var.” Telefonu sende tut.', to: 'a3', set: 'anne_iyi', guven: { ekin: +1 } },
        { t: '“Anne, köfteyi bile kimseyle paylaşmadan bitireceğim, kapatıyorum.”', to: 'a3', set: 'anne_sikayet' },
        { t: 'Telefonu Ekin’e uzat.', to: 'a3', set: 'anne_ekin', guven: { ekin: +1 }, toast: 'Ekin telefonu iki eliyle tuttu.' }] },

    a3: { set: 'bahce', on: ['su', 'baris', 'ilgaz'], lines: [
      [N, 'Ekin telefonu iki eliyle, ağır bir şey taşır gibi alıyor. “Merhaba teyze” diyor. Annen bir şey soruyor, Ekin gülümsüyor: “Yedim teyze. Evet. Yiyeceğim.” Telefonu sana geri verirken bir an gözlerini kırpmıyor.', 'anne_ekin'],
      [N, 'Kapattıktan sonra Ekin hiçbir şey demiyor. Akşam kuru köftenin yarısı masasında, bir peçetenin üstünde duruyor. Ekin onu yememiş, saklamış.', 'anne_ekin'],
      [N, 'Annene Profesör’ü anlatıyorsun. Ekin arkadan, sesini hiç alçaltmadan, “Profesör seni de sevdi” diyor. Annen bunu duyuyor ve bu cümlenin akşama kadar bütün akraba grubunda dolaşacağını şimdiden biliyorsun.', 'anne_iyi'],
      [N, 'Telefonu kapatıyorsun ve Ekin bir şey demiyor. Ama gece yatağına uzandığında kuru köfteden bir parçanın sessizce onun masasına geçtiğini görüyorsun. O sormadan almış, sen de sormuyorsun.', 'anne_sikayet'],
      [N, 'Ertesi sabah kampüste oryantasyon. Çimlerde kulüp standları, broşürler, şeker kâseleri ve nedense bir akvaryum. Ne alaka, kimse bilmiyor.'],
      [N, 'Yanında dalgalı saçlı bir kız: bir elinde buzlu kahve, öbüründe telefon, ekranda kendi yüzü. Hem selfie çekiyor hem seninle konuşuyor, ikisinde de usta.'],
      ['su', 'İktisat mı? Gördüm, kayıt kâğıdın elinde. Ben de. Su. Ama bu gerçekten çok kritik: saçını bir de şöyle atarsan kadraja girersin, bütün bölüm bu hikâyeyi görecek.'],
      [N, 'Telefonu sana çeviriyor. Bir filtre seçiyor. Ağaç yeşilleniyor, sen daha uykulu görünüyorsun.'],
      [N, 'Kadraja bir kafa giriyor: sarı bere, sarı telefon kılıfı, ağzında simit. Fotoğrafa girerken simidi ısırmayı bırakmıyor. Öncelikler.'],
      ['baris', 'Barış. İktisat. Birinci sınıf. Ama ruhen emekliyim. Bu hikâyeyi atarsan beni etiketleme, annem takip ediyor. Annem herkezi takip ediyor.'],
      [N, 'Kalabalığın içinden biri adını söylüyor, Sivas aksanıyla, son heceyi uzatarak. Bu şehirde adını böyle söyleyen tek bir kişi var.'],
      [N, 'Ilgaz. Çocukluk arkadaşın, mahalleden. Bir yılda biraz uzamış, saçı kısalmış. Elinde iki simit. Birini sana uzatıyor, dün ayrılmışsınız gibi.'],
      [N, 'Ilgaz bu bir yılda biraz uzamış, saçı biraz kısalmış, elinde de iki simit var. Birini sana uzatıyor, sanki dün okul çıkışında ayrılmışsınız da bu sabah kaldığınız yerden devam ediyormuşsunuz gibi.'],
      ['ilgaz', 'Sol kaşının üstünde ince, yeni bir yara izi var. Baktığını görünce eliyle kaşına dokunuyor, sonra vazgeçiyor.'],
      [N, 'Sol kaşının üstünde ince, yeni bir yara izi görüyorsun. Sekizinci sınıfta bisikletten düştüğünde dizinde kalan izin küçük kardeşi gibi. Baktığını fark edip eliyle kaşına dokunuyor, sonra vazgeçiyor.'],
      [N, 'Su Ilgaz’a oryantasyonun tamamına yetecek kadar uzun bakıyor. Barış ikinci simidi çoktan kapmış: “Bu sahipsiz, di mi?” Cevabı beklemeden ısırıyor.'],
      [N, 'Ilgaz’ın simidi hâlâ havada. Bir yıl önce memlekette ona bir şey söyleyecektin, söylemedin. Şimdi ne yapacaksın?'],
      [N, 'Ilgaz’ın uzattığı simit hâlâ havada. Bir yıl önce memlekette onu son gördüğünde ona bir şey söylemek üzereydin. Ne olduğunu hatırlamıyorsun, belki de çok iyi hatırlıyorsun. Şimdi ne yapacaksın?']],
      ipucu: 'Ilgaz bir yıl önce senden önce gitti. Bugün onu nasıl karşıladığın, aranızdaki mesafeyi belirler.',
      choices: [
        { t: 'Simidi alma. Ona sarıl.', to: 'a4', set: 'ilgaz_sarildi', guven: { ilgaz: +1 }, toast: 'Ilgaz bir an ne yapacağını bilemedi.' },
        { t: 'Simidi al: “Göz kulak olmana gerek yok. Büyüdüm.”', to: 'a4', set: 'ilgaz_soguk', guven: { ilgaz: -1 } },
        { t: '“Su, Barış, bu Ilgaz. Bizim mahallenin dahisi.”', to: 'a4', set: 'ilgaz_grup', guven: { baris: +1 } }] },

    a4: { set: 'bahce', on: ['sarp', 'ilgaz?ilgaz_sarildi', 'su'], lines: [
      [N, 'Ilgaz kollarını nereye koyacağını bilemiyor, sonra simit poşeti hışırdayarak sarılıyor. Kokusu aynı: ucuz şampuan ve kâğıt. “Uzamışsın” diyor, kendisi uzamışken.', 'ilgaz_sarildi'],
      [N, '“Tamam” diyor Ilgaz, “büyüdün.” Simidi kendisi ısırıyor ama gitmiyor. Yanında, eskisi gibi yarım adım geride duruyor.', 'ilgaz_soguk'],
      [N, 'Barış Ilgaz’ın elini sıkıp bırakmıyor. “Dahi mi? Oda arkadaşım sensin galiba. D Blok, 108? Laptopun var mı? Benimki yandı. Ruhum gibi.” Ilgaz gülüyor, başına geleceklerden habersiz.', 'ilgaz_grup'],
      [N, 'Hoparlör cızırdıyor ve o ses geliyor: dün gece Ekin’in radyosundaki yorgun ses. Ama şimdi uyanık ve gülüyor.'],
      ['sarp', 'Kuzey Kampüs’e hoş geldiniz. Ben Sarp. Radyo Kuzey, doksan sekiz nokta dört. Gece yarısından sonra ders anlatırım. Ders değil. Ama siz yine de not alın.'],
      [N, 'Ön sıra çığlık atıyor, gerçekten. Sahnede lacivert ceketli, kolları sıvalı uzun boylu biri. Mikrofonu kahve bardağı gibi tutuyor.'],
      [N, 'Su kulağına eğiliyor: “Sarp. Son sınıf, İşletme, radyonun başı. Geçen yıl bütün kampüs onun sesiyle uyudu. Gerçekten çok kritik bilgi, not al.”'],
      [N, 'Sahneden inince doğru radyo standına geliyor, tam önündeki masaya. Masada bir kahve kavanozu ve bir kayıt listesi.'],
      ['sarp', 'Radyoya gönüllü lazım. Ses güzel olmasa da olur. Merak güzel olsun yeter. İsim, bölüm, yurt odası.'],
      [N, 'Uzattığı kalem çiğnenmiş, fark edip yenisini veriyor. Tırnakları kemirilmiş. Kampüsü uyutan adam kendisi pek uyumuyor galiba.'],
      [N, 'Adını, bölümünü, sonra oda numaranı yazıyorsun: iki, bir, dört.'],
      [N, 'Sarp kâğıda bakıyor ve gülümsemesi bir saniye donuyor. Kesilen bir kayıt gibi.'],
      ['sarp', 'İki yüz on dört. Köşe oda. Pencere bahçeye bakar. Oda arkadaşın Ekin, değil mi?'],
      [N, 'Ekin’in adını söylerken sesi alçalıyor, radyodaki gece sesine dönüyor.'],
      ['sarp', 'Ekin’e söyle, Sarp selam söyledi. Bir de... Söyle işte. O anlar.'],
      [N, 'Ilgaz arkanda bir adım öne çıkıyor, bir şey demeden duruyor. Su’nun telefonu sessizce Sarp’a dönmüş, kaydediyor. Bu kampüste hiçbir an kayıtsız kalmıyor.'],
      [N, 'Sarp sana bakıyor. Bir soru sormanı bekliyor. Ya da hiç sormamanı. Ne yapacaksın?']],
      ipucu: 'Sarp, oda numaranı duyunca başka biri oldu. Ona yakın durmak da, sorgulamak da, uzaklaşmak da bir kapı açar.',
      choices: [
        { t: 'Gülümse: “Selam taşırım ama ücreti var. Bir kahve.”', to: 'a5', set: 'sarp_flort', guven: { sarp: +1 }, toast: 'Sarp kalemi kulağının arkasına taktı.' },
        { t: '“Ekin’i nereden tanıyorsun? Neyi anlar?”', to: 'a5', set: 'sarp_soru' },
        { t: 'Kâğıdı bırak, Ilgaz’ın koluna gir: “Gidelim, karnım aç.”', to: 'a5', set: 'sarp_kacti', guven: { ilgaz: +1, sarp: -1 } }] },

    a5: { set: 'kafe', on: ['su', 'baris', 'ilgaz'], lines: [
      [N, 'Sarp güldüğünde gözlerinin kenarı kırışıyor. “Pahalı bir postacısın” diyor, kayıt listesinin köşesini yırtıp bir telefon numarası yazıyor ve altına ekliyor: “Kahve borcu. S.”', 'sarp_flort'],
      [N, 'Sarp bir an susuyor. “Geçen yıl aynı dersi aldık. İkimiz de sınıftaki en yorgun insandık. O beni geçti” diyor. Gülüyor ama cümlenin sonu gülmüyor. “Selamı söyle yeter.”', 'sarp_soru'],
      [N, 'Ilgaz’ın koluna giriyorsun. Önce şaşırıyor, sonra kolunu biraz kaldırıp seninkinin rahat oturmasını sağlıyor. Arkanızdan Sarp’ın sesi geliyor: “Kahveyi radyoda veriyoruz, bilgin olsun.”', 'sarp_kacti'],
      [N, 'Kantin: uzun masalar, plastik sandalyeler, koca bir semaver. Bütün kampüsün yorgunluğunu tek başına demliyor.'],
      [N, 'Dört kişisiniz: sen, Su, Barış, Ilgaz. Ortada sahipsiz bir tepsi patates. Herkes yiyor. Üniversitenin ilk dersi bu.'],
      ['su', 'Grup kuruyorum. İsim önerisi olan? Yok. Tamam, ben koydum: İktisat’ın Kayıp Çocukları. Ilgaz, sen İktisat değilsin ama kayıpsın, kabul.'],
      [N, 'Telefonun titriyor. Yeni grup, profil fotoğrafında Barış’ın yarısı kesik. Barış ilk mesajı atıyor: bir patates fotoğrafı.'],
      [N, 'Ilgaz laptopunu açmış. Barış ekrana eğiliyor: “Kanka bi dakka verir misin? Kayıt şifremi değiştireceğim. Barış sözü, hemen veririm.”'],
      [N, 'Barış iki parmakla ama çok hızlı yazıyor, ekranı geri çeviriyor. Ilgaz bir şey fark etmiyor. Sen ise bir an siyah bir profil fotoğrafı görüyorsun. Sonra pencere kapanıyor.'],
      [N, 'Önce Su’nun telefonu titriyor, sonra Barış’ınki, sonra seninki, sonra kantindeki bütün masalar. Bir köşeden kahkaha, öbüründen “Ne bu ya?”'],
      [N, 'Yeni bir hesap açılmış. Profil fotoğrafı simsiyah, adı Fısıltı Kutusu. Biyografide tek cümle: “Kuzey Kampüs. Sırlarınızı bize yazın. Kimse bilmeyecek.”'],
      [N, 'İlk gönderi siyah üstüne beyaz: “Herkez bir şey saklıyor. Biz sadece soruyoruz: sen neyi?” Yazım hatası da cabası.'],
      ['su', 'Bu gerçekten çok kritik. Yüz kişi takip etmiş bile. Bak, iki yüz. Bir saatte bütün kampüs burada olur.'],
      ['baris', 'Herkez. Zeki adam. Ya da kadın. Ya da yapay zekâ. Bence bir hoca. Bence Gülay Hoca. İntikam alıyor.'],
      [N, 'Barış bir patatesi havaya atıp ağzıyla yakalamaya çalışıyor. Iskalıyor, patates Ilgaz’ın klavyesine düşüyor. Ilgaz iç çekiyor. Bu iç çekişi çok duyacağız.'],
      ['ilgaz', 'Bunlar hep böyle başlar. Önce şaka, sonra birinin hayatı. Ben takip etmem.'],
      [N, 'Su çoktan takip etmiş. Barış takip etmiş, bırakmış, yine takip etmiş. Herkes sana bakıyor. Ekranda “Takip et” düğmesi ısrarla yanıyor.'],
      [N, 'Altta küçük bir zarf simgesi yanıp sönüyor: “Bize yaz.” Ne yapacaksın?']],
      ipucu: 'Bu hesap büyüyecek. İçinde olmak, karşısında olmak ya da ona bir şey vermek. Hepsinin bir bedeli var.',
      choices: [
        { t: 'Takip et. Ne olacağını görmek istiyorsun.', to: 'a5b', set: 'takip', guven: { su: +1 } },
        { t: 'Hesabı şikâyet et ve Ilgaz’a dön: “Haklısın.”', to: 'a5b', set: 'sikayet', guven: { ilgaz: +1 } },
        { t: 'Şaka bir itiraf yolla: “Kantinin patatesi dondurulmuş.”', to: 'a5b', set: 'itiraf_yolladi', guven: { baris: +1 }, toast: 'Mesaj “görüldü” oldu. Hemen.' }] },

    a5b: { set: 'apartman', mood: 'gece', on: ['nurten'], next: 'g1ara', lines: [
      [N, 'Takip ediyorsun. Su sana bir kalp atıyor. Ilgaz laptopundan başını kaldırmıyor ama klavyedeki parmakları bir an duruyor.', 'takip'],
      [N, 'Şikâyet ediyorsun. Ekranda kibar bir teşekkür çıkıyor, o kadar. Ilgaz tek kelime etmeden son patatesi sana doğru itiyor. Su gözlerini deviriyor.', 'sikayet'],
      [N, 'Mesajı yolluyorsun, bir saniyede “görüldü” oluyor. Tam o anda Barış telefonuna bakıp kıkırdıyor. Bir saat sonra gönderi düşüyor: “Kantinin patatesi dondurulmuş. Kaynak: güvenilir.”', 'itiraf_yolladi'],
      [N, 'Yurda döndüğünde saat on biri geçmiş. Yoğurt notunun altına biri cevap yazmış: “Ben yedim. Pişman değilim.” Bu yurdun da itiraf kutusu varmış.'],
      [N, 'Nurten Abla danışmada, önünde ayva dilimleri ve silgiyle hırpalanmış bir bulmaca. Seni görünce kalemi kaldırıyor. Yardım lazım belli ki.'],
      ['nurten', 'Gel bakayım. Altı harf. Gizli olan, saklanan. İlk harfi M.'],
      [N, 'Sen düşünürken o yazıyor: mahrem. Sonra siliyor. “Sığmadı” diyor. “Hiçbir şey ilk yazdığın yere sığmaz.”'],
      [N, 'Ayva tabağını cama itiyor, bir dilim alıyorsun. Nurten Abla bir yandan turnike listesini izliyor, bir isim gelince akışı durduruyor.'],
      ['nurten', 'Senin oda arkadaşın var ya. Ekin. Geçen yıl da buradaydı. Bu yurtta en geç çıkan, en erken dönen kim, bilir misin?'],
      [N, 'Başını iki yana sallıyorsun. Nurten Abla gözlüğünü çıkarıp hırkasının ucuyla siliyor.'],
      ['nurten', 'Gece on ikiye beş kala çıkar. Sabah altıyı yirmi geçe girer. Her gün. Bayramda bile. Girdiğinde üstü ekmek kokar. Sıcak ekmek. Ben sormam. Ekmek kokan bir çocuğa kötü bir şey olmaz diye düşünürüm.'],
      [N, 'Bi dakka. Ekin sana “gece yarısı kalkıyorum, kütüphaneye” demişti. Kütüphaneden sıcak ekmek kokusuyla mı dönülür abi?'],
      [N, 'Ekmek. Ekin’in kitabının kenarında bacası tüten küçük bir fırın resmi vardı. Bir şey diyeceksin ama Nurten Abla bulmacasına dönmüş bile.'],
      ['nurten', 'Kapı on ikide kapanır dedim sana. Ekin’e de dedim. Ama bazen kapı, kapanmasını gerçekten isteyen birine kapanmalı. Ötekilere aralık kalır.'],
      [N, 'Kendi kendine konuşur gibi. Sonra bir ayva dilimi daha uzatıyor: “Ekin’e de götür. Bu saatte ya uyanıktır ya hiç uyumamıştır.”'],
      [N, 'Merdiveni çıkıyorsun. Koridorda bütün kapılar kapalı, yalnızca 214’ün altından masa lambasının ışığı sızıyor.'],
      [N, 'Ekin masasında, kapüşonu başında. Ayvayı görünce “Nurten Abla” diyor, soru sormadan. Alıyor, yemiyor, mavi defterin yanına koyuyor.']] },

    a6: { set: 'oda', mood: 'gece', on: ['ekin'], lines: [
      [N, 'Haftalar akıp gidiyor, eylül ekime dönüyor. Çimler sararıyor, sabahlar soğuyor.'],
      [N, 'Fısıltı Kutusu her gece bir şey yazıyor: hangi hoca hep aynı gömlekle geliyor, hangi çift aynı gün iki ayrı kişiyle görülmüş. Takipçi altı bini geçiyor. Gönderiler hep gece, hep aynı saatte.'],
      [N, 'Gülay Hoca dersin sonunda uyarıyor: “Vize yirmi dört ekimde. Mazeret kabul etmem. Mazeret de bir talep eğrisidir, ben arz etmiyorum.” Sınıf gülüyor, sonra gülmek de mazeret mi diye susuyor.'],
      [N, '214’te Ekin’le bir düzeniniz oluyor. Sen kalktığında onun yatağı çoktan toplanmış. Akşam yediyle on bir arası ise küçük ama gerçek bir oda arkadaşlığı var.'],
      [N, 'Ekin dolabın arkasına sakladığı yasak ısıtıcıda çay demliyor. Seninkine bir şeker atıyor. Bir kere sordu, bir daha hiç sormadı.'],
      [N, 'Profesör’ü birlikte suluyorsunuz. Ekin sularken kaktüse bir şey fısıldıyor. Bir kere duydun: “Az kaldı.”'],
      [N, 'Ekin hiç ders çalışmıyor gibi. Organik kimya kitabı hep aynı sayfada açık, kenarında hep aynı çizim: bacası tüten bir fırın.'],
      [N, 'Bir akşam sana yurdun gizli haritasını çiziyor: hangi makine çorap yer, hangi duşun sıcak suyu üç dakikada biter. Köşeye imza yerine bir kaktüs.'],
      [N, 'Bir akşam Ekin’in telefonu çalıyor, koridora çıkıyor, kapı aralık kalıyor. “İyiyim anne. Dersler iyi. Burs yattı, para yolladım, baksana.” Döndüğünde gözleri kuru ama burnunun ucu kızarmış.'],
      [N, 'O akşam sen sormuyorsun, o anlatmıyor. Ertesi sabah masanda sıcak bir simit ve not: “Fırından. Taze.” Saat altıyı yirmi geçiyor.'],
      [N, 'Simidi yiyip notu çekmeceye koyuyorsun. Altıyı yirmi geçe. Fırından. Hangi fırın sabahın o saatinde kampüse taze simit yetiştirir, hiç düşünmüyorsun. Daha düşünmüyorsun.'],
      [N, 'Grup hiç susmuyor. Su her gün arkası Nişantaşı vitrini olan bir kombin atıyor, Barış her gece üçte bir pilav fotoğrafı. Ilgaz her mesajın altına bir nokta koyuyor. Onun dilinde “buradayım” demek.'],
      [N, 'Ekim sonunun ilk soğuk gecesi. Ekin masasında mavi defteri açmış, hesap makinesiyle sütun sütun rakam yazıyor.'],
      [N, 'Çay alırken arkasından geçiyorsun, sayfa gözüne çarpıyor. Bir sütunun başında “Yıldız”, altında tarihler ve her ay aynı rakam. En altta kalın kalemle: “Dokunulmadı.”'],
      [N, 'Ekin defteri kapatmıyor. Avucuyla rakamları örtüyor, sana değil çaydanlığa bakıyor.'],
      ['ekin', 'Üçüncü madde.'],
      [N, 'Sesi sert değil, yorgun. Radyoda Sarp bir dinleyici mesajı okuyor: “Birine bir şey söylemek istiyorum ama söylersem her şey değişecek.” Radyo da fazla iyi zamanlıyor ha.'],
      [N, 'Ekin radyoyu kapatıyor. İlk kez. Eli defterin üstünde. Ne yapacaksın?']],
      ipucu: 'Bir sırrın yanından geçiyorsun. Sorarsan bir şey öğrenirsin. Susarsan bir şey kazanırsın.',
      choices: [
        { t: '“Yıldız kim? Dokunulmayan ne?”', to: 'a7', set: 'defter_gordu', guven: { ekin: -1 } },
        { t: 'Hiçbir şey görmemiş gibi çayını doldur, Ekin’inkini de.', to: 'a7', set: 'gormezden', adim: 'o1_oda.saygi', guven: { ekin: +1 } },
        { t: 'Kendi sırrını anlat: “Ben de bir şey saklıyorum. Bölümümü annem seçti.”', to: 'a7', set: 'sir_paylasti', adim: 'o1_oda.saygi', guven: { ekin: +1 }, toast: 'Ekin defteri kapattı. Yavaşça.' }] },

    a7: { set: 'kafe', mood: 'gece', on: ['ilgaz', 'sarp?kafe_sarp'], lines: [
      [N, 'Ekin elini defterden çekmiyor. “Yıldız bir vakıf” diyor, “Bir hayırsever. Bir burs.” Sonra defteri kapatıp lastiğini takıyor: “Dokunulmayan da benim gururum.” Gülüyor, ama şaka mı değil mi, anlayamıyorsun.', 'defter_gordu'],
      [N, 'İki bardağı dolduruyorsun ve Ekin’inkini masasına, defterin yanına, ona hiç değmeden koyuyorsun. Ekin bardağa bakıp “Teşekkürler” diyor. Bu kelimeyi senden duyduğun en uzun hâliyle söylüyor.', 'gormezden'],
      [N, 'Ekin defteri kapatıyor. “Annen mi?” diye soruyor, sen başını sallıyorsun. Bir süre susuyor, sonra “Benimki seçmedi” diyor, “Benimki sadece inandı. Bazen o daha ağır.”', 'sir_paylasti'],
      [N, 'Ertesi akşam, vizeden üç gün önce, kampüsün dışındaki küçük kafedesin. Duvarlar kitap dolu, yarısı süs. Piyanonun üstünde kekler var. Çalan yok, yiyen çok.'],
      [N, 'Karşında Ilgaz. Ona iktisat anlatıyorsun, o anlamadığını belli etmemek için durmadan soru soruyor. Aranızda iki çay ve bir dilim havuçlu kek.'],
      ['ilgaz', 'Yani fiyat artınca talep düşüyor. Ama bu kek pahalandı ve ben hâlâ istiyorum. Demek ki ben iktisada aykırıyım.'],
      [N, 'Keki kesip havucun en çok olduğu köşeyi senin tarafına itiyor. Çocukken de simidin susamlı tarafını hep sana verirdi.'],
      [N, 'Ilgaz’ın telefonu yanıyor: “Barış: kanka şarj aletini aldım, sende ikinci var mı.” Ilgaz telefonu ters çeviriyor.'],
      ['ilgaz', 'Barış benim laptopumda yaşıyor artık. Kendi bilgisayarı yanmış. Gece üçte pilav yapıyor, gece üç buçukta benim klavyemde bir şeyler yazıyor. Sabah bakıyorum, tuşlarda pirinç.'],
      ['ilgaz', 'Hatırlıyor musun, sekizinci sınıfta matematik sınavından önce okulun arkasındaki duvara oturmuştuk. Sen bana kesirleri anlatmıştın. Ben senin saçına bakmıştım. Kesirleri hâlâ bilmiyorum.'],
      [N, 'Söyler söylemez çayını içiyor, çok sıcak, yüzünü buruşturuyor ama bırakmıyor. Kulakları kızarıyor. Çaydan mı cümleden mi, belli değil.'],
      [N, 'Ilgaz kalemini alıp senin talep eğrinin yanına küçük bir bisiklet çiziyor, ön tekeri yamuk. Sonra hiçbir şey olmamış gibi bir sonraki soruyu soruyor.'],
      [N, 'Kapı açılıyor, soğukla birlikte tanıdık bir ses giriyor. Lacivert ceket: Sarp, yanında iki radyocu.'],
      [N, 'Seni görünce masanıza geliyor. Ilgaz çatalını tabağın kenarına bırakıyor. İştahı bir anda, iktisada aykırı şekilde düşüyor.'],
      ['sarp', 'İki yüz on dört. Vize mi çalışılıyor? İstatistik değilse yardım edebilirim. İstatistikse kaçarım.'],
      [N, 'Kendi şakasına gülüyor ama kısa kesiyor. Ilgaz’a bakıyor, Ilgaz ona. Birbirlerine adlarını sormuyorlar. O da bir cevap.'],
      ['sarp', 'Ekin nasıl? Selamımı söyledin mi? Bir haftadır radyoya mesaj atmıyor. Eskiden her gece atardı. Hep aynı şarkıyı isterdi.'],
      [N, 'Ilgaz masanın altında bacağını sallıyor, sınav öncesi hep yapardı. Bacağı senin ayakkabına değiyor ve çekmiyor.'],
      [N, 'Sarp cebinden boş bir kâğıt bardak çıkarıyor, üstünde keçeli kalemle “214”. “Kahve borcunu unutma diye” diyor. “İstediğin zaman radyoya gel.”'],
      [N, 'Masada bir kek, iki çatal, bir boş bardak. İki ayrı kişinin bıraktığı iki ayrı şey. Ne yapacaksın?']],
      ipucu: 'İki kişi, iki ayrı geçmiş. Birini seçmek ötekini kaybettirmez ama sezdirir.',
      choices: [
        { t: 'Kekin son çatalını Ilgaz’a uzat: “Sen kal. Sarp, sonra konuşuruz.”', to: 'a8', set: 'kafe_ilgaz', guven: { ilgaz: +1 } },
        { t: 'Bardağı al: “Yarın radyodayım. Kahveyi sen yapacaksın.”', to: 'a8', set: 'kafe_sarp', guven: { sarp: +1 }, toast: 'Sarp bardağı sana bıraktı.' },
        { t: 'İkisine de: “Vize üç gün sonra. İkiniz de beni rahat bırakın.”', to: 'a8', set: 'kafe_ders', guven: { ilgaz: -1, sarp: -1 } }] },

    a8: { set: 'oda', mood: 'gece', on: ['ekin'], lines: [
      [N, 'Ilgaz çatalı alıyor. Sarp başını sallıyor, “Anlaşıldı” deyip gidiyor. Ilgaz yolda hiç konuşmuyor, ama kapıda atkısını boynuna sarıyor: “Soğuk.”', 'kafe_ilgaz'],
      [N, 'Bardağı alıyorsun. Sarp gülüp masasına dönüyor, Ilgaz keki bitirmiyor. Kapıda “İyi geceler” diyor. Bir yıldır duyduğun en resmî iyi geceler.', 'kafe_sarp'],
      [N, 'İkisi de susuyor. Önce Sarp gidiyor, sonra Ilgaz. Garson masayı topluyor. Kâğıt bardak çöpe giderken üstündeki 214 bir an parlıyor.', 'kafe_ders']],
      next: 'g1grup' },

    a8b: { set: 'oda', mood: 'gece', on: ['ekin'], lines: [
      [N, 'Vizeden önceki gece. Saat yarımı çoktan geçmiş. Masada arz eğrileri, talep eğrileri ve senin kadar yorgun, soğumuş bir çay.'],
      [N, 'Her gece yarısı çıkan Ekin bu gece çıkmadı. On birde yattı, yüzü duvara dönük. Nefesi uyuyan birinin nefesi değil.'],
      [N, 'Sen de yatıp tavana bakıyorsun. Fosforlu yıldızların yarısı sönmüş, yarısı inatla yanıyor.'],
      [N, 'Yastığının altında telefon titriyor. Aynı anda Ekin’inki de. Karanlıkta iki küçük mavi ışık.'],
      [N, 'Saat 03:17. Bildirim Fısıltı Kutusu’ndan.'],
      [N, '“Kuzey Yurtları. C Blok. 214. Orada okumayan biri yatıyor. Hem de bizim paramızla. Herkez biliyor mu? Biz söylemiş olalım.”'],
      [N, 'Herkez yine Z’yle. Bu hesap hep böyle yazıyor. Bunu şimdilik bir kenara yaz.'],
      [N, 'Bir saniye nefes almayı unutuyorsun. Okumayan biri. 214’te iki kişi var ve senin öğrenci belgen çekmecede duruyor. Yani kalan tek kişi...'],
      [N, 'Öbür yatakta Ekin’in ekranı sönmüyor. Gözünü kırpmadan bakıyor. Sonra doğrulup yatağın kenarına oturuyor, çıplak ayakları soğuk parkede.'],
      [N, 'Yorumlar akıyor: “Kim bu?” “Yeniymiş.” “Yok, eski olan.” “Ben biliyorum, söylemeyeceğim.”'],
      [N, 'Ekin telefonu ters çeviriyor, ellerini dizlerinin arasına sıkıştırıyor. Sokak lambası yüzünün yarısını aydınlatıyor.'],
      [N, 'İkiniz de öbürünün uyanık olduğunu biliyorsunuz. Ne yapacaksın?']],
      sure: 9,
      ipucu: 'Bu gece Ekin’in ne kadar yalnız kalacağını sen belirliyorsun. Ama her soru bir kapıyı da kapatabilir.',
      choices: [
        { t: 'Doğrul: “Ekin. Bu sen misin?”', to: 'a9', set: 'gece_sordu', guven: { ekin: -1 } },
        { t: 'Gözlerini kapat. Uyuyor gibi yap. Birinci madde.', to: 'a9', set: 'gece_uyudu', varsayilan: true },
        { t: '“Kim yazarsa yazsın. Ben buradayım. Hiçbir şey sormuyorum.”', to: 'a9', set: 'gece_yaninda', guven: { ekin: +1 }, toast: 'Ekin karanlıkta başını salladı.' }] },

    a9: { set: 'oda', mood: 'gece', on: ['ekin'], lines: [
      [N, 'Ekin bir süre cevap vermiyor. Sonra “Uyu” diyor, “Sabah sınavın var. Sabah anlatırım.” Sesi o kadar düz ki yalan söyleyip söylemediğini anlayamıyorsun.', 'gece_sordu'],
      [N, 'Gözlerini kapatıyorsun, birinci madde. Göz kapaklarının arkasında ekranın mavisi bir süre daha yanıyor. Ekin’in nefesini dinliyorsun, sonra o nefes ayağa kalkıyor.', 'gece_uyudu'],
      [N, 'Ekin sana dönüyor. Karanlıkta yüzü görünmüyor ama sesinde bir şey çatlıyor. “Biliyorum” diyor, “Sen sormuyorsun. O yüzden sana anlatmak istiyorum. Ama bu gece değil.”', 'gece_yaninda'],
      [N, 'Uyuyamıyorsun. 03:40. 04:00. Sonra Ekin’in yatağından bir hışırtı.'],
      [N, '04:12. Telefonun ekranı bir kez daha yanıyor ve o ışıkta Ekin’i görüyorsun.'],
      [N, 'Giyinmiş: gri kapüşonlu, kot, spor ayakkabı. Bir ayakkabının bağcığı yok. O bağcık şu an senin valizini tutuyor.'],
      [N, 'Sırt çantasına bir kazak, bir şarj aleti, bir diş fırçası koyuyor. Mavi defteri koymuyor.'],
      [N, 'Laptopu da, kitabı da almıyor. Pervaza gidip Profesör’e bir şey fısıldıyor. Bu sefer duyuyorsun.'],
      ['ekin', 'Üç günde bir. Bir bardak. Fazla değil. Sana iyi bakacak.'],
      [N, 'Aynanın kenarına sarı bir not yapıştırıyor, kapıya yürüyor. Bağcıksız ayakkabısı parkede sürtünüyor.'],
      [N, 'Masanın başında durup mavi defterin lastiğini bir kez çekip bırakıyor. Tık. Defteri almıyor.'],
      [N, 'Telefonu titriyor, bakmıyor. Bir daha titreyince tek bakışla telefonu tamamen kapatıyor.'],
      [N, 'Radyo çıkartması, kaktüs, dolaptaki anayasa, hepsi yerinde. Giden biri gibi değil, markete inen biri gibi gidiyor.'],
      [N, 'Kapı kolu elinde. Arkasına dönmeden duruyor.'],
      ['ekin', 'Uyanık olduğunu biliyorum. Bu sefer birinci maddeyi bozabilirsin.'],
      [N, 'Birazdan aşağıda turnikenin bip sesi duyulacak.'],
      [N, 'Yatağında doğruluyorsun. Son şansın bu. Ne yapacaksın?']],
      ipucu: 'Ekin gidiyor. Onu tutmaya çalışmak da, bırakmak da, yanına bir şey vermek de. Seni ona farklı bir yerden bağlar.',
      choices: [
        { t: 'Kalk, kapının önüne geç: “Gitme. Ne olursa olsun, burada çözeriz.”', to: 'a10', set: 'durdurdu', guven: { ekin: -1 } },
        { t: '“Dön ama. Profesör’ü sonsuza kadar sulayamam.”', to: 'a10', set: 'birak', guven: { ekin: +1 } },
        { t: 'Kalk, boynundaki atkıyı ya da telefon şarjını çıkar, eline tutuştur.', to: 'a10', set: 'atki_verdi', guven: { ekin: +1 }, toast: 'Ekin onu çantasına koymadı. Elinde tuttu.' }] },

    a10: { set: 'oda', mood: 'safak', on: [], son: true, delil: 'not_ayna', lines: [
      [N, 'Kapının önüne geçiyorsun. Ekin sana uzun uzun bakıyor, sonra elini omzuna koyup seni hiç güç kullanmadan, çok yavaşça kenara çekiyor. “Burada çözülmüyor” diyor ve gidiyor.', 'durdurdu'],
      [N, 'Ekin karanlıkta burnundan kısa bir gülüşle gülüyor. “Döneceğim” demiyor, “Sulayacaksın” diyor. Sonra kapıyı arkasından hiç ses çıkarmadan kapatıyor.', 'birak'],
      [N, 'Ekin önce elindekine, sonra sana bakıyor. Bir şey söyleyecek gibi oluyor, söylemiyor. Onu çantasına koymuyor, avucunda sıkarak çıkıyor ve kapı yavaşça kapanıyor.', 'atki_verdi'],
      [N, 'Koridorda adımlar, merdivende adımlar. Aşağıda turnikenin kısa bip sesi. Sonra hiçbir şey.'],
      [N, 'Ne zaman uyuduğunu bilmiyorsun. Uyandığında oda gri ve soğuk. Sabah ışığı doğrudan Ekin’in boş yatağına düşüyor.'],
      [N, 'Yatak toplanmış, köşeler askeri düzgünlükte. Burada kimse uyumamış gibi.'],
      [N, 'Mavi defter, laptop, aynı sayfada açık kimya kitabı. Profesör pervazda, şapkası yamuk.'],
      [N, 'Ekin’i arıyorsun. Bir, iki. “Aradığınız numaraya şu anda ulaşılamıyor.” Sinir bozucu bir sakinlikle.'],
      [N, 'Aynadaki sarı notta Ekin’in eğik el yazısı: “Profesör’ü sula. Kimseye söyleme. Defterime dokunma. Sınavında başarılar. E.”'],
      [N, 'Kimseye söyleme, ama neyi? Notun altında bastırılmış bir kalem izi var, yazılıp vazgeçilmiş bir kelime. Işığa tutunca okunuyor: “Özür.”'],
      [N, 'Özür. Neyin özrü? Ekin sana bir şey için özür dilemek istemiş, sonra vazgeçmiş. Ya da sana değil, birine.'],
      [N, 'Ekin’in dolabını açıyorsun. Anayasa bantlı, askılar yarı boş. Kolunun ucu sökük lacivert bir mont kalmış.'],
      [N, 'Aşağıda, yurdun önündeki bankta bir kedi var. Her sabah Ekin’in döndüğü saatte orada oturur. Kapıya bakıyor, bekliyor.'],
      [N, 'Annenden mesaj: “Sınavın bugün değil mi? Kahvaltı yap. Ekin’e selam söyle, köfteyi beğendi mi?” Cevap yazmaya başlıyorsun, siliyorsun.'],
      [N, 'Grup ayakta. Su: “Fısıltı’yı gördünüz mü?! 214! Senin oda!” Barış: “Ben uyuyordum, kim okumuyor, ben de okumuyorum.” Ilgaz: “İyi misin? Arıyorum.”'],
      [N, 'Yorumlar üç bini geçmiş. En çok beğenilen: “214’ün sessiz olanı. Hep gece çıkardı. Bu sabah çıkmış, dönmemiş.”'],
      [N, 'Ilgaz’dan bir mesaj daha: “Cevap verme, sorun değil. On dakikada oradayım.” Saat beşi yedi geçe atılmış.'],
      [N, 'Su arkasından bir mesaj daha atıyor: “Bu gerçekten çok kritik, iyi misin?” Barış bir pilav fotoğrafı atıp siliyor. Ilgaz’ın “yazıyor”su bir yanıp bir sönüyor.'],
      [N, 'Dokuzda vizen var, Gülay Hoca mazeret kabul etmiyor. Saat sekiz kırk. Ekin’in yastığında gri kapüşonlusundan kalma tek bir iplik.'],
      [N, 'Bi dakka. Profesör’ün saksısında, toprağa yarı gömülü katlanmış bir kâğıt. Dün gece orada değildi.']],
      gelecek: 'Ekin bırakıp gitti mi, yoksa bir şeyden mi kaçıyor? Saksıdaki kâğıt sana mı bırakıldı? Ve 03:17’de yazan kim?' }
  }
};
