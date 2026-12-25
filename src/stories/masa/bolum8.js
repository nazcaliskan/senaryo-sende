import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Bölüm 8: "Martının Yuvası"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/MASA_KANON.md
// Deniz'in haritalarla dolu evi; gemi sözleşmesinin süresi saat beşte doluyor. Saadet Hanım her cumartesiki sefer tasıyla gelir;
// örgü çantası naftalin ve kuru lavanta kokar (adadaki zarfın kokusu). Kafede Ezgi töreni geri ister, Melis ile dişçi el ele,
// Hilmi Bey kır çiçekleriyle. Akşam sahil yolunda Şükran Hanım'ın bankı ve defterinin ilk sayfası; dokuzda teyzen iskelede
// Martı Hesabı'yla buluşur. Tören geri gelir. Bacada Madde 4, bankta gazeteden harflerle bir not.
// Mekânlar: apartman (Deniz'in evi, 'bahce' ışığı), kafe, sokak (sahil yolu, gece), iskele (gece).
// Okunan önceki bayraklar: k7_hilmi_*, k7_defter_*, k6_yuzuk_*, k3_soz_bitir, k5_bahis_*.
// Büyük kararlar: k8_gemi_git / k8_gemi_kal / k8_gemi_sart (y1), k8_iskele_izle / k8_iskele_saygi (y5).
// Delil: zarf_koku (y0'da sorarsan ya da Deniz'e söylersen).
// Mini oyunlar: m8ara Deniz'in evi (ara) · m8sohbet teyzen yazıyor (sohbet).
// Genişletme (2026-12, yalnızca bayrak): g8tramvay Deniz dosyayı tramvayda unutuyor (g8_dosya_atla / _bagir / _sessiz -> y1c)
//   · g8buket teyzenin kapısında Hilmi Bey'in buketi, hilmi_buket okunur (g8_buket_ver / _birak / _sonbahar -> g8buket2).

export const cast = {};

const B = 'bahce';

export const bolum8 = {
  start: 'm8soguk',
  onceki: [
    ['Martı Hesabı teyzene yazdı: “Yarın akşam dokuzda gazinonun iskelesinde olacağım. Yalnız gelin.”'],
    ['Teyzenin formunu Hilmi Bey için gizlice sen doldurdun. Teyzen yazını tanıdı.', 'k7_hilmi_yardim'],
    ['Hilmi Bey’e teyzenin sırrını vermedin.', 'k7_hilmi_birak'],
    ['Teyzenin kapattığı defter şimdi sende.', 'k7_defter_al'],
    ['Teyzenin defterini kendi eline geri verdin: “Kapanmadı.”', 'k7_defter_geri']],
  gorevler: [
    { id: 'm8_yuva', ad: 'Dokuzdan önce', alt: 'Saat beşte bir gemi sözleşmesi, dokuzda bir iskele. Arada bir kafe, bir çanta, bir buket.',
      adimlar: [{ id: 'ev', ad: 'Deniz’in evine bak' }, { id: 'koku', ad: 'Çantanın kokusu' }, { id: 'imza', ad: 'Gemiye karar ver' },
        { id: 'ezgi', ad: 'Ezgi’nin teklifi' }, { id: 'teyze', ad: 'Teyzeni yalnız bırakma' }], gerek: 3,
      odul: { guven: { nermin: +1 }, not: 'Nermin Teyze bunu gördü · ipucu: Masa 12’nin ikinci sandalyesine bir kız ayrılmıştı. O kız bu hikâyede.' } }],
  nodes: {
    m8soguk: { set: 'iskele', mood: 'gece', soguk: true, lines: [
      [N, 'Gece dokuzu beş geçe bir iskele. Tahtaların ucunda kısa boylu bir siluet bekliyor.'],
      [N, 'Biri ona yaklaşıyor; topuzu sokak lambasının altında belli.'],
      [N, 'Siluetin elinde katlanmış beyaz bir şey var. Boynunda ince bir zincir parlıyor.']],
      next: 'y0' },

    y0: { set: 'apartman', mood: B, bolum: 'Bölüm 8 · Martının Yuvası', on: ['deniz'], lines: [
      [N, 'Cumartesi sabahı Deniz’in evindesin. Duvarlarda boya görünmüyor; her yer harita: şehir planları, eski vapur hatları, elle çizilmiş kıyılar. Pencereden gazinonun bacası görünüyor, arada bir martı.'],
      [N, 'Masanın üstünde imzasız bir sözleşme duruyor. Kenarına yeşil mürekkeple bir not iliştirilmiş: “Bugün saat beşe kadar. M.”'],
      ['deniz', 'Kahve yapıyorum. Şekerli mi? Sade mi? Bilmiyorum, bunu da bilmiyorum. Neredeyse iki ay oldu ve kahveni bilmiyorum.'],
      [N, 'Deniz mutfağa geçerken kutuyu çekmeceden çıkarıp sana gösteriyor: yerinde. Sonra çekmeceye geri koyuyor, kapatıyor, bir daha açıp bakıyor.', 'k6_yuzuk_deniz']],
      next: 'm8ara' },

    // Mini oyun (ara): Deniz'in evi.
    m8ara: { set: 'apartman', mood: B, lines: [
      [N, 'Mutfaktan su sesi geliyor; salonda yalnızsın. Bir haritacının evi her şeyi kayda geçirir.']],
      ipucu: 'Deniz’in evinde her şey bir yere iğnelenmiş. Kimin iğnelediğine bak.',
      oyun: { tur: 'ara', soru: 'Deniz’in evinde ne buluyorsun?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'pencere', ad: 'Duvar pervazı', t: 'Pervazda pencereye dönük bir dürbün, yanında kareli bir defter. Son satır: “Yuvaya döndü. 23.40. Gagasında beyaz bir şey.”' },
          { yer: 'kalorifer', ad: 'Şömine', t: 'Şöminenin üstündeki duvara otuz yıllık bir vapur bileti iğnelenmiş: Kabataş-Büyükada. Kenarında bir kadın el yazısı: “Annen buldu. Sakla.”' },
          { yer: 'fincan', ad: 'Şöminedeki mumlar', t: 'Mumların yanında yarım kalmış bir fincan, altında katlanmış bir peçete. Kırk birinci taslak: “Madde 4. Eğer biri...” Gerisi boş.' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halının üstünde bir harita, yarısı katlanmış. Deniz üstüne basmamak için her sabah etrafından dolaşıyor olmalı.' },
          { yer: 'lambader', ad: 'Gümüş şamdan', bos: true, t: 'Gümüş şamdanın koluna bir çift yeşil çorap asılmış. Yıkanmış, kurumaya bırakılmış.' }],
        sonucMetni: { tamam: 'Bir dürbün, otuz yıllık bir bilet, kırk birinci taslak. Deniz bu evde hiçbir şeyi atmıyor.', eksik: 'Deniz iki fincanla salona dönüyor.' } },
      choices: [
        { t: 'Deniz’in evine iyice baktın.', to: 'y0b', sonuc: 'tamam', set: 'ev_bakti', adim: 'm8_yuva.ev', guven: { deniz: +1 } },
        { t: 'Deniz döndü.', to: 'y0b', set: 'ev_yarim' }] },

    y0b: { set: 'apartman', mood: B, on: ['deniz', 'saadet'], soru: 'Saadet Hanım’ın çantasının kokusunu soracak mısın?', lines: [
      [N, 'Kapı çalınıyor. Deniz “Annem” diyor, saate bakmadan. “Her cumartesi on birde. Bir kere bile şaşmadı.”'],
      [N, 'Saadet Hanım elinde üç katlı bir sefer tasıyla giriyor. Örgü çantasını kanepeye bırakıyor, tası mutfağa taşıyor; geçerken oğlunun yakasını düzeltiyor, oğlu da her cumartesi olduğu gibi geri çekiliyor.'],
      ['saadet', 'Dolma, pilav, bir de ayva tatlısı. Oğlum kendine yemek yapmaz. Haritaya bakar, aç kalır.'],
      [N, 'Çanta kanepede, yanında duruyor. Belli belirsiz bir koku geliyor: naftalin, bir de kuru lavanta.'],
      [N, 'Adada yastığın üstündeki zarf da böyle kokuyordu. Bir dolabın içi, bir çekmece.'],
      [N, 'Saadet Hanım mutfaktan dönüp çantasını kucağına alıyor; kapaklı telefonunu çantadan hiç çıkarmıyor.']],
      ipucu: 'Bir koku bir zarfla bir çantayı birbirine bağlıyor. Sorarsan bir şey öğrenirsin; Deniz’e söylersen o da öğrenir.',
      choices: [
        { t: '“Çantanız ne güzel kokuyor. Lavanta mı?”', to: 'y0c', set: 'koku_sor', delil: 'zarf_koku', adim: 'm8_yuva.koku' },
        { t: 'Bir şey söyleme. Kokuyu aklında tut.', to: 'y0c', set: 'koku_sus', guven: { deniz: +1 } },
        { t: 'Deniz’i mutfağa çek: “Annenin çantası adadaki zarf gibi kokuyor.”', to: 'y0c', set: 'koku_deniz', delil: 'zarf_koku', adim: 'm8_yuva.koku', guven: { deniz: -1, durust: +1 } }] },

    y0c: { set: 'apartman', mood: B, on: ['saadet', 'deniz'], lines: [
      ['saadet', 'Lavanta. Annemin dolabından kalma. Peçetelerimi de orada saklarım, o yüzden kuğularım hep böyle kokar.', 'koku_sor'],
      [N, 'Saadet Hanım bunu söylerken gülümsüyor, sonra gözlüğünü takıp sana bakıyor. Bir süre bakıyor.', 'koku_sor'],
      [N, 'Bir şey söylemiyorsun. Saadet Hanım çantasını omzuna atıp bir kuğu katlamaya başlıyor; parmakları hiç bakmadan katlıyor.', 'koku_sus'],
      [N, 'Deniz mutfakta bir an donup kalıyor. “Annemin dolabı” diyor. “Bütün çocukluğum o dolabın kokusu.” Sonra başını sallıyor: “Olamaz. Annem telefonu bile kullanamaz.”', 'koku_deniz'],
      [N, 'Saadet Hanım sözleşmenin üstüne bir peçete bırakıyor: katlanmamış, dümdüz bir peçete. Ne kayık ne kuğu.'],
      ['saadet', 'Oğlum. İmzala ya da imzalama, ama bir karar ver. Baban hiç karar veremezdi. Ben onun yerine verirdim. Senin yerine vermeyeceğim.'],
      [N, 'Kapıdan çıkarken dönüp ekliyor: “Akşam işim var. Dokuzda. Beni arama.”']],
      next: 'y1' },

    y1: { set: 'apartman', mood: B, on: ['deniz'], tepki: [{ satir: 1, secenekler: [{ t: 'İnternet yok mu?', y: 0, ifade: 'saskin', cevap: 'Yok. Peçete fotoğrafı da yok. Mektup var.' }, { t: '(sözleşmeye bak)', y: 0 }] }], soru: 'Deniz gemiye binsin mi?', lines: [
      [N, 'Deniz dümdüz peçeteyi eline alıp bakıyor. Katlamıyor; parmaklarının arasında bir kere çevirip sözleşmenin üstüne geri koyuyor.'],
      ['deniz', 'Saat dörtte kaptana gideceğim. İmzalarsam bir yıl. Ege kıyıları, internet yok. Törenden bir hafta sonra kalkış.'],
      ['deniz', 'Madde 3 “pazartesi ayrılık” diyordu. Gemi pazartesi kalkıyor. Komik, değil mi? Haritacılar tesadüfe inanmaz.', 'k3_soz_bitir'],
      ['deniz', 'Hayatım boyunca başkalarının gittiği yerlerin haritasını çizdim. Bir kere de ben gideyim istiyorum. Ama...'],
      [N, 'Cümlesini bitirmiyor. Gözü şöminenin üstündeki otuz yıllık bilette.'],
      ['deniz', 'Adada sana sormadan karar vermeyeceğimi söylemiştim. Soruyorum.']],
      ipucu: 'Bir yıl uzun bir zaman. Ama bir hayat boyu iskelede kalmak daha uzun.',
      choices: [
        { t: '“İmzala. Git. Bir yıl kısa.”', to: 'y1b', set: 'k8_gemi_git', adim: 'm8_yuva.imza', guven: { deniz: +1 },
          buyuk: 'Deniz’e gemiye binmesini söyledin. Bir yıl.' },
        { t: '“Kal.”', to: 'y1b', set: 'k8_gemi_kal', adim: 'm8_yuva.imza', guven: { deniz: +1 },
          buyuk: 'Deniz’e kalmasını söyledin.' },
        { t: '“İmzala ama bir şartla: törenden sonra son kararı ver.”', to: 'y1b', set: 'k8_gemi_sart', adim: 'm8_yuva.imza',
          buyuk: 'Deniz sözleşmeyi bir şartla imzalayacak: son karar törenden sonra.' }] },

    y1b: { set: 'apartman', mood: B, on: ['deniz'], lines: [
      ['deniz', 'Git mi? Sen bana git mi diyorsun? Kimse bana bir yere git demedi. Hep “kal” dediler, hep “kaybolursun” dediler.', 'k8_gemi_git'],
      [N, 'Deniz sözleşmeyi alıp kalemi açıyor. İmzalamadan önce sana bakıyor; sonra imzalıyor, adını yavaş yavaş, harf harf yazarak.', 'k8_gemi_git'],
      ['deniz', 'Kal. Tek kelime. Kırk taslakta bulamadığım kelime.', 'k8_gemi_kal'],
      [N, 'Deniz sözleşmeyi katlayıp yeşil mürekkepli notun yanına koyuyor. Melis’e bir mesaj yazıyor, siliyor, yine yazıyor.', 'k8_gemi_kal'],
      ['deniz', 'Şart. Sözleşmeye şart koymak. Bunu sen bana öğrettin, bir peçetede.', 'k8_gemi_sart'],
      [N, 'Deniz sözleşmenin en altına küçük harflerle bir satır ekliyor: “Son karar yüzük töreninden sonra.” Sonra imzalıyor.', 'k8_gemi_sart'],
      [N, 'Saat dörde çeyrek var. Deniz sözleşmeyi bir dosyaya koyup ceketini giyiyor; düğmeyi yanlış iliğe takıyor.']],
      next: 'g8tramvay' },

    // Ek sahne (komik): tramvayda Deniz dosyayı koltukta unutuyor. Karşılığı y1c'de, kaptanın merdiveninde.
    g8tramvay: { set: 'sokak', on: ['deniz'], soru: 'Dosya koltukta kaldı. Ne yapacaksın?', lines: [
      [N, 'Karaköy’e tramvayla iniyorsunuz. Deniz bütün yol camdan dışarı bakıp dudaklarının arasında bir şey tekrarlıyor; kaptana söyleyeceği cümle.'],
      [N, 'Karaköy durağında kapılar açılıyor. Deniz fırlayıp iniyor. Dosya koltukta, onun oturduğu yerde kalıyor.'],
      [N, 'Kapıların kapanma sesi başlıyor. Deniz perondan sana el sallıyor, eli boş, hiçbir şeyden habersiz.']],
      ipucu: 'Deniz her şeyi kaybeder. Bu sefer kaybettiği şey bir yıl.',
      choices: [
        { t: 'Dosyayı kap, kapılar kapanmadan atla.', to: 'y1c', set: 'g8_dosya_atla' },
        { t: 'Bağır: “Deniz, dosya!”', to: 'y1c', set: 'g8_dosya_bagir' },
        { t: 'Dosyayı sessizce al, koltuğunun altına sıkıştır, in.', to: 'y1c', set: 'g8_dosya_sessiz' }] },

    y1c: { set: 'sokak', on: ['deniz'], soru: 'Kaptanın kapısında ne yapacaksın?', lines: [
      [N, 'Kaptanın ofisi Karaköy’de, bir gemi acentesinin üst katında. Merdivenin başında Deniz duruyor; dosya elinde, ceketi hâlâ yanlış iliklenmiş.'],
      ['deniz', 'Kaptan iyi adam. Karısının yüzüğünü de kırk yıl önce bir martı almış, biliyor musun? Bana ilk görüşmede anlattı. Bu şehirde herkesin bir martısı var.'],
      [N, 'Kapılar arkandan kapanırken montunun eteği sıkıştı; peronda Deniz seni kapıdan çekip çıkardı. Dosya göğsünde, ikiniz de nefes nefese.', 'g8_dosya_atla'],
      [N, 'Bağırdığında bütün vagon döndü. Deniz kapıdan elini uzatıp dosyayı kaptı; kapı koluna çarptı. Şimdi kolunu ovuşturuyor.', 'g8_dosya_bagir'],
      [N, 'Merdivenin başında Deniz eline bakıyor; dosya yok. Sonra senin koltuğunun altında görüyor. “Ben bir şey kaybetmeden önce sen mi buluyorsun?” diyor.', 'g8_dosya_sessiz'],
      ['deniz', 'Benimle içeri gelir misin? Yani gelme. Yani gel. Bilmiyorum.'],
      [N, 'Deniz’in elindeki dosya hafifçe titriyor. Merdivenden aşağıya gemi yağı ve çay kokusu geliyor. Yukarıdan bir telsiz cızırdıyor.']],
      ipucu: 'Bazı kapılara bir kişi girer. Bazılarına iki. Deniz bunu sana bırakıyor.',
      choices: [
        { t: 'Ceketinin düğmesini düzelt: “Gel. Birlikte gireriz.”', to: 'y1d', set: 'kaptan_gir', guven: { deniz: +1 } },
        { t: '“Burada beklerim. Çıkınca anlatırsın.”', to: 'y1d', set: 'kaptan_bekle' },
        { t: '“Bu senin kapın, Deniz. Ben kafeye gidiyorum.”', to: 'y1d', set: 'kaptan_git', guven: { durust: +1 } }] },

    y1d: { set: 'sokak', on: ['deniz'], lines: [
      [N, 'Düğmeyi düzeltiyorsun. Deniz kapıyı itip seni de içeri alıyor; kaptan ikinizi görünce gülümsüyor, ama bir şey sormuyor.', 'kaptan_gir'],
      [N, 'Merdivenin başında yirmi dakika bekliyorsun. Deniz çıktığında elinde dosya yok. “Tamam” diyor yalnızca. “Oldu.”', 'kaptan_bekle'],
      [N, 'Deniz başını sallıyor. “Benim kapım” diyor. “Doğru.” Merdivenleri tek başına çıkarken bir kere dönüp bakıyor.', 'kaptan_git'],
      [N, 'Telefonun titriyor. Ezgi: “Kafeye gel. Hemen. Annem bir şey yaptı.”']],
      next: 'y2' },

    y2: { set: 'kafe', on: ['ezgi', 'bora'], tepki: [{ satir: 1, secenekler: [{ t: 'Herkese mi?', y: 0, cevap: 'İki yüz on dört kişiye. Martı Hesabı dahil.' }, { t: '(iç çek)', y: 0 }] }], soru: 'Ezgi’nin teklifine ne diyeceksin?', lines: [
      [N, 'Sahil yolundaki kafede Ezgi ve Bora bir masada. Bora bu pazartesi mimarın şirketinde başlamış; yakasında yeni bir kart, elinde dördüncü taksidin zarfı.'],
      ['ezgi', 'Annem töreni aile grubunda iptal etti. Herkese yazdı. “Defter kapandı, tören yok.” Ben iptal etmiyorum.'],
      ['ezgi', 'Annemin töreni değil bu. Benim yüzüklerim. Kaporayı da ben verdim, düğünün ertesi günü. Makbuz çantamda.'],
      [N, 'Ezgi çantasından buruşuk bir makbuz çıkarıp masaya koyuyor. Gazino, yüzük töreni, kapora ödendi. Bora makbuza bakıp “Ben vermek istemiştim” diyor; Ezgi “Biliyorum” diyor, ilk kez gülümseyerek.'],
      ['ezgi', 'Annemin defteri sende mi? Annem onu kimseye vermezdi. Bana bile.', 'k7_defter_al'],
      ['ezgi', 'Bir organizatör lazım. Nişanda organizatör olmuştun ya, yalandan. Bu sefer gerçekten ol.', 'k1_yalan_evet'],
      ['ezgi', 'Bir organizatör lazım. Annemi tanıyan, martıyı tanıyan, beni tanıyan biri. Sen.', '!k1_yalan_evet']],
      ipucu: 'Bir tören bir ailenin barışmasıdır. Kimin elinde olacağını sen seçiyorsun.',
      choices: [
        { t: '“Tamam. Organizatör benim. Bu sefer gerçekten.”', to: 'y2b', set: 'organizator_ol', adim: 'm8_yuva.ezgi', guven: { durust: +1 } },
        { t: '“Önce annenle konuşalım. Onsuz olmaz.”', to: 'y2b', set: 'teyze_ikna', adim: 'm8_yuva.ezgi', guven: { nermin: +1 } },
        { t: '“Sen yap, Ezgi. Senin törenin.”', to: 'y2b', set: 'ezgi_kendi', adim: 'm8_yuva.ezgi' }] },

    y2b: { set: 'kafe', on: ['ezgi', 'bora'], lines: [
      [N, 'Ezgi makbuzu sana itiyor. “Organizatör” diyor. “Gerçek bir organizatör. Annem bayılacak; ya da bayılmayacak, göreceğiz.”', 'organizator_ol'],
      [N, 'Ezgi iç çekiyor. “Haklısın” diyor. “Onsuz olmaz. Ama annem beni dinlemez. Seni dinler belki.”', 'teyze_ikna'],
      [N, 'Ezgi makbuzu katlayıp çantasına koyuyor. “Ben yaparım” diyor. “Annemin kızıyım; nasıl yapılacağını biliyorum. Sadece yanımda dur.”', 'ezgi_kendi'],
      [N, 'Kafenin öbür ucunda tanıdık iki yüz: Melis ve dişçi. Masanın üstünde el ele. Dişçi bir şey söylüyor, Melis gülüyor; gülüşü dişçiden on üzerinden on bir alıyor olmalı.'],
      [N, 'Şükran Hanım’ın bahsi bir kafede, bir dişçinin elinde çökmüş. Şükran Hanım’ın bundan haberi var mı, bilmiyorsun.'],
      [N, 'Ezgi lavaboya kalkınca Bora masada seninle yalnız kalıyor. Dördüncü taksidin zarfını iki parmağıyla masada çeviriyor.']],
      next: 'y2bb' },

    y2bb: { set: 'kafe', on: ['bora'], soru: 'Bora’ya ne diyeceksin?', tepki: [{ satir: 0, secenekler: [{ t: 'Sekiz taksit mi?', y: 0, cevap: 'Sekiz. Mimar bey iyi maaş veriyor ama sekiz sekizdir.' }, { t: '(zarfa bak)', y: 0 }] }], lines: [
      ['bora', 'Yüzüklerin daha sekiz taksiti var. Ezgi bilmiyor. Bunu da söylemem lazım mı? Bir sırrı söyledim, ikincisine gücüm var mı bilmiyorum.'],
      [N, 'Bora zarfı cebine koyup Ezgi’nin gittiği yöne bakıyor. Yakasındaki yeni kartta adı ve altında bir unvan var: Proje Mühendisi.'],
      ['bora', 'Bu sefer sen karar ver. Geçen sefer vapurda sen söyledin, ben yaptım.']],
      ipucu: 'Bora artık sırlarını tek başına taşımak istemiyor. Ama hepsini de bir kerede bırakamaz.',
      choices: [
        { t: '“Söyle. Sekiz taksit, bir sır değil.”', to: 'y2bc', set: 'taksit_soyle', guven: { durust: +1 } },
        { t: '“Önce töreni geçirin. Taksit kaçmaz.”', to: 'y2bc', set: 'taksit_bekle' },
        { t: '“Ezgi’yle birlikte ödeyin. Bir kumbara alın.”', to: 'y2bc', set: 'taksit_kumbara', guven: { nermin: +1 } }] },

    y2bc: { set: 'kafe', on: ['bora', 'ceren'], lines: [
      [N, 'Ezgi masaya dönünce Bora zarfı çıkarıp önüne koyuyor. Ezgi okuyor, gülüyor. “Sekiz mi?” diyor. “Bunu da söyle bari, ben de sana pazartesi bir şey söyleyeyim.”', 'taksit_soyle'],
      [N, 'Bora başını sallıyor. “Töreni geçirelim” diyor. Ezgi masaya dönünce zarf cebinde, ama Bora’nın yüzü bu sefer rahat.', 'taksit_bekle'],
      [N, 'Bora gülüyor. “Kumbara” diyor. “Martı şeklinde bir kumbara.” Ezgi masaya dönünce Bora ona bir kumbara fotoğrafı gösteriyor; Ezgi hiçbir şey anlamıyor.', 'taksit_kumbara'],
      [N, 'Ceren bir dosyayla kafeye giriyor; sergi için duvarların ölçüsünü alacak. Seni görünce dosyayı masaya bırakıp yanına oturuyor.']],
      next: 'y2c' },

    y2c: { set: 'kafe', on: ['ceren'], soru: 'Ceren’e ne diyeceksin?', lines: [
      ['ceren', 'Toprak dün gece bana bir kare gösterdi. Karanlık odada çekmiş. Kapkaranlık, bir şey görünmüyor. Ama “ben oradaydım” dedi; ilk kez.'],
      ['ceren', 'Deniz de dün sergiye bir harita getirdi. Kemeraltı. Duvara asmamızı istemedi; Toprak’a verdi. İkisi el sıkıştı. Ben ikisini iki yıl tanıdım, ilk kez el sıkıştılar.'],
      [N, 'Ceren bileğine bakıyor; bilezik yok. Yerinde ince, beyaz bir iz kalmış.'],
      ['ceren', 'Sana bir şey sormayacağım. Kimi seçtiğini, kime ne dediğini. Ama biri bu ayın sonunda kırılacak. Bari bilerek kırılsın.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'El mi sıkıştılar?', y: 0, ifade: 'saskin', cevap: 'Sıkıştılar. İkisi de çok kötü sıkıyor.' }, { t: '(gülümse)', y: 1 }] }],
      ipucu: 'Ceren bir aydır herkesin ne hissettiğini senden önce görüyor. Ona doğruyu söylemek seni de rahatlatabilir.',
      choices: [
        { t: '“Haklısın. Bu hafta biriyle konuşacağım. Gerçekten.”', to: 'y2d', set: 'ceren_soz', guven: { durust: +1 } },
        { t: '“Kimse kırılmayacak, Ceren. Herkes bir masaya oturacak.”', to: 'y2d', set: 'ceren_umut' },
        { t: '“Sen kırıldın mı?”', to: 'y2d', set: 'ceren_sen' }] },

    y2d: { set: 'kafe', on: ['ceren', 'hilmi'], lines: [
      [N, 'Ceren başını sallıyor. “İyi” diyor. “Bilerek. Bu en iyisi.” Dosyasını alıp duvarın ölçüsüne dönüyor.', 'ceren_soz'],
      [N, 'Ceren gülüyor. “Teyzen gibi konuştun” diyor. “Herkes bir masaya. Umarım haklısın.”', 'ceren_umut'],
      [N, 'Ceren bir süre susuyor. “Kırıldım” diyor. “İki yıl önce. Şimdi yapıştı. Biraz eğri ama yapıştı.”', 'ceren_sen'],
      [N, 'Kafenin kapısı açılıyor. Hilmi Bey, elinde kocaman bir kır çiçeği buketi.']],
      next: 'y3' },

    y3: { set: 'kafe', on: ['hilmi'], tepki: [{ satir: 0, secenekler: [{ t: 'Üç kere mi?', y: 0, cevap: 'Üç. Dördüncüde komşu çıktı.' }, { t: '(buketi tut)', y: 1 }] }], soru: 'Hilmi Bey’e ne diyeceksin?', lines: [
      ['hilmi', 'Teyzeniz kapıyı açmıyor. Üç kere çaldım. Buketi kapıya bırakamadım; kır çiçeği kapıda solar.'],
      ['hilmi', 'Formu siz doldurdunuz. Biliyorum, yazınız teyzenizinkine benzemiyor. Teşekkür ederim. Ama bu, onu kızdırdı galiba.', 'k7_hilmi_yardim'],
      ['hilmi', 'Sordum. Sizin dediğiniz gibi. Kapının arkasından sordum. Cevap vermedi; ama kapının arkasında durduğunu biliyorum.', 'k7_hilmi_birak'],
      ['hilmi', 'Bir şey daha. O fotoğrafı ben çekmedim. Teyzeniz öyle sanıyor olabilir. Ben fotoğraf çekmeyi bilmem; kırk yıl başkalarının fotoğrafında arkada durdum.'],
      [N, 'Ceketinin cebinden kırmızı kadife, küçük bir kutu çıkıyor; bir broş kutusu gibi. Hilmi Bey kutuyu hemen geri koyuyor.'],
      ['hilmi', 'Tören gecesi teyzenize bir şey soracağım. Bir soru. Tören olacak mı, onu da bilmiyorum.']],
      ipucu: 'Hilmi Bey bir soruyu kırk yıl bekletmiş biri gibi. Bir gün daha bekleyebilir mi?',
      choices: [
        { t: '“Tören olacak. Gelin, sorunuzu orada sorun.”', to: 'm8sohbet', set: 'hilmi_toren', guven: { nermin: +1 } },
        { t: '“Biraz bekleyin. Teyzem acele sevmez.”', to: 'm8sohbet', set: 'hilmi_yavas' },
        { t: 'Buketi al: “Ben götürürüm. Kapıyı bana açar.”', to: 'm8sohbet', set: 'hilmi_buket', guven: { nermin: -1 } }] },

    // Mini oyun (sohbet): teyzen yazıyor.
    m8sohbet: { set: 'kafe', lines: [
      [N, 'Hilmi Bey gidince telefonun titriyor. Teyzen. Saat sekizi on beş geçiyor; dokuza kırk beş dakika var.']],
      ipucu: 'Teyzen “gelme” diyecek. Bir şey söylemen gerekmiyor; yalnızca orada olduğunu bilmesi yeter.',
      oyun: { tur: 'sohbet', kim: 'nermin', soru: 'Teyzen yazıyor.', akis: [
        ['nermin', 'Dokuzda iskeleye gidiyorum.'],
        ['nermin', 'Sen gelme. Yalnız gel dedi. Ben bir kere de söyleneni yapacağım.'],
        { secenek: [
          { t: 'Gelmem. Ama sahil yolundayım.', y: 1, cevap: [['nermin', 'Sahil yolu herkesin. Ben karışmam.']] },
          { t: 'Korkma teyze.', y: 1, cevap: [['nermin', 'Korkmuyorum. Kırk yıldır bu anı bekliyormuşum, şimdi anladım.']] },
          { t: 'Ya tehlikeliyse?', y: 0, cevap: [['nermin', 'Martı Hesabı özür diledi yavrum. Tehlikeli insan özür dilemez.']] }] },
        ['nermin', 'Bir de şu var. Hilmi Bey kapıma kır çiçeği getirmiş. Açmadım. Ama pencereden baktım.'],
        { secenek: [
          { t: 'Güzel miydi?', y: 1, cevap: [['nermin', 'Kır çiçeği güzel olur. Adamı sormuyorum.']] },
          { t: 'Açsaydın.', y: 0, cevap: [['nermin', 'Bir gün açarım. Belki.']] }] }],
      sonucMetni: { iyi: 'Teyzen bir kalp atıyor. Kırk yıldır ilk kez emojiyle cevap veriyor.', orta: 'Teyzen “Tamam” yazıyor. Sonuna nokta koymuş.', kotu: 'Teyzen çevrimdışı oluyor.' } },
      choices: [
        { t: 'Teyzeni yalnız bırakmadın.', to: 'y3n', sonuc: 'iyi', set: 'teyze_iyi', adim: 'm8_yuva.teyze', guven: { nermin: +1 } },
        { t: 'Teyzenle kısa yazıştın.', to: 'y3n', set: 'teyze_kisa' }] },

    y3n: { set: 'apartman', on: ['nermin'], soru: 'Teyzen hangi fuları taksın?', lines: [
      [N, 'Yine de teyzenin kapısını çalıyorsun. Teyzen açıyor; “Gelme dedim” diyor ve kapıyı ardına kadar açıyor.'],
      [N, 'Yatağın üstüne üç fular serilmiş: bordo, menekşe, bir de açık yeşil. Teyzen aynanın karşısında, topuzu yarım.'],
      ['nermin', 'Kırk yıl herkese ne giyeceğini ben söyledim. Bu akşam kendime söyleyemiyorum. Hangisi?'],
      [N, 'Açık yeşil fular teyzenin dolabına hiç uymuyor. Şükran Hanım’ın şemsiyesinin rengi.']],
      ipucu: 'Bir fular bir şey söylemez. Ama bu akşam teyzenin üstündeki her şey bir şey söyleyecek.',
      choices: [
        { t: 'Bordoyu uzat: “Defterinin rengi.”', to: 'y3o', set: 'fular_bordo', guven: { nermin: +1 } },
        { t: 'Menekşeyi uzat: “Parfümünle aynı.”', to: 'y3o', set: 'fular_menekse', guven: { nermin: +1 } },
        { t: 'Açık yeşili uzat: “Bunu kimden aldın teyze?”', to: 'y3o', set: 'fular_yesil', guven: { durust: +1 } }] },

    y3o: { set: 'apartman', on: ['nermin'], lines: [
      [N, 'Teyzen bordo fuları boynuna bağlıyor, düğümü iki kere çekiyor. “Defter gibi” diyor. “Kapalı ama sağlam.”', 'fular_bordo'],
      [N, 'Teyzen menekşe fuları alıyor, kokluyor. “Enişten bunu severdi” diyor. Sonra boynuna bağlıyor, çok yavaş.', 'fular_menekse'],
      [N, 'Teyzen açık yeşil fuları eline alıp uzun uzun bakıyor. “Kırk yıl önce Şükran örmüştü” diyor. “Hiç takmadım.” Boynuna bağlıyor.', 'fular_yesil'],
      [N, 'Teyzen topuzunu bitirip kapıdan çıkıyor. Dönmeden “Sahil yolu herkesin” diyor. “Ben karışmam.”']],
      next: 'y4' },

    y4: { set: 'sokak', mood: 'gece', on: ['sukran'], tepki: [{ satir: 1, secenekler: [{ t: 'Kırk yıl mı?', y: 0, ifade: 'saskin', cevap: 'Kırk yıl. Nişanında da buradaydım. Düğününde de.' }, { t: '(yanına otur)', y: 1 }] }], lines: [
      [N, 'Sekiz buçukta sahil yolu. Balıkçılar oltalarını topluyor, simitçi son simitlerini bir martıya atıyor. İskeleyi gören bankta yeşil bir şemsiye, kapalı; Şükran Hanım oturuyor, yalnız.'],
      ['sukran', 'Otur. Kırk yıldır Nermin’in önemli gecelerini bu banktan izlerim. Bu da onlardan biri.'],
      [N, 'Şükran Hanım yeşil defterini açıyor. İlk sayfaya eski, siyah beyaz bir fotoğraf yapıştırılmış.'],
      [N, 'Fotoğrafta iki genç kız var. Biri gür bir topuzla gülüyor; Nermin, başka kimse olamaz. Öbürünün elinde bir fotoğraf makinesi, boynunda ince bir zincir.'],
      ['sukran', 'Kuzenimdi. Masa 12’nin ikinci sandalyesine ayrılan kız. Fotoğrafı da o çekti, sonra bana verdi.'],
      ['sukran', 'Melis’le dişçiyi kafede gördün mü? Gördün. Bahis bitti, yavrum. Ben kaybettim. Nermin’e söyleme; tören gecesi ben söyleyeceğim.', 'k5_bahis_kabul'],
      ['sukran', 'Melis’le dişçiyi kafede gördün mü? Gördün. Bahis bitti. Sen zaten girmemiştin; akıllısın.', 'k5_bahis_ret']],
      next: 'y5' },

    y5: { set: 'sokak', mood: 'gece', on: ['sukran', 'nermin'], soru: 'Teyzenin peşinden iskeleye gidecek misin?', lines: [
      [N, 'Dokuza beş var. Sahil yolunun öbür ucundan teyzen geliyor; topuzu dimdik, rugan çantası kolunda, adımları sakin. Fuları rüzgârda bir kere uçuyor, teyzen eliyle bastırıyor.'],
      [N, 'Banka bakmıyor. Bakmadığı için seni gördüğünü biliyorsun.'],
      [N, 'İskelenin ucunda kısa boylu biri bekliyor. Bu mesafeden yalnızca bir siluet; lambanın ışığı arkasında.'],
      ['sukran', 'Gitme. Yalnız gel dedi. Nermin kırk yıldır bir kere bile yalnız gitmedi bir yere. Bırak bu sefer gitsin.']],
      ipucu: 'Yaklaşırsan siluetin kim olduğunu görebilirsin. Ama teyzen de seni görür.',
      choices: [
        { t: 'Kalk. Kayıkların arkasından iskeleye yaklaş.', to: 'y6a', set: 'k8_iskele_izle', adim: 'm8_yuva.teyze', guven: { nermin: -1 },
          buyuk: 'Teyzenin buluşmasını kayıkların arkasından gizlice izledin.' },
        { t: 'Bankta kal. Şükran Hanım’ın yanında bekle.', to: 'y6b', set: 'k8_iskele_saygi', adim: 'm8_yuva.teyze', guven: { nermin: +1, durust: +1 },
          buyuk: 'Teyzeni iskeleye yalnız bıraktın; bankta bekledin.' }] },

    y6a: { set: 'iskele', mood: 'gece', on: ['nermin'], tepki: [{ satir: 5, secenekler: [{ t: 'Özür dilerim.', y: 1, cevap: 'Diliyorsun. Biliyorum. Sonra.' }, { t: '(başını eğ)', y: 0 }] }], lines: [
      [N, 'Kayıkların arkasından, halatların arasından ilerliyorsun. İskelenin tahtaları ayağının altında hafifçe gıcırdıyor.'],
      [N, 'Siluet yakından da küçük. Dar omuzlu, ince bilekli, yaşlı bir el. Boynunda gözlüğünü taşıyan ince bir zincir; zincir lambanın ışığında parlıyor.'],
      [N, 'Yüzünü göremiyorsun; teyzene dönük. Teyzene katlanmış, beyaz bir şey uzatıyor. Bir fotoğraf.'],
      [N, 'Teyzen fotoğrafı açıyor, uzun uzun bakıyor. Sonra çeviriyor. Arkasında bir şey yazıyor; teyzen yüksek sesle okuyor: “Kırk yıl önce de ben çektim.”'],
      [N, 'Teyzen birden başını çeviriyor ve seni görüyor. Kayığın arkasında, halatın yanında.'],
      ['nermin', 'Yalnız gel demişti. Bir kere. Bir kere de dediğini yapamadın mı?'],
      [N, 'Teyzen sana döndüğü o bir saniyede siluet iskelenin karanlık ucundan, kayıkların arasından kayboluyor.']],
      next: 'y7' },

    y6b: { set: 'sokak', mood: 'gece', on: ['sukran', 'nermin'], tepki: [{ satir: 4, secenekler: [{ t: 'Kim, teyze?', y: 0, cevap: 'Söz verdim dedim yavrum. Söz sözdür.' }, { t: '(elini tut)', y: 1 }] }], lines: [
      [N, 'Bankta oturuyorsun. Uzakta teyzen iskelenin ucuna yürüyor, siluetin karşısında duruyor. İkisi de bir süre kımıldamıyor.'],
      [N, 'Siluet bir şey uzatıyor; teyzen alıyor. Siluet iskelenin karanlık ucundan, kayıkların arasından uzaklaşıyor. Kim olduğunu bu mesafeden göremiyorsun.'],
      [N, 'Teyzen elinde bir fotoğrafla geri dönüyor ve bankta, ikinizin arasına oturuyor. Kırk yılda ilk kez Şükran Hanım’ın yanına.'],
      [N, 'Fotoğraf eski, kenarları sararmış: bir düğün salonu, Masa 12, genç bir kadın ikinci sandalyede oturuyor. Topuzu gür. Arkasında: “Kırk yıl önce de ben çektim.”'],
      ['nermin', 'Tanıyorum. Söz verdim. Tören gecesi kendisi söyleyecek; benim mikrofonumla.'],
      ['sukran', 'Ben de tanıyorum, Nermin.'],
      [N, 'İki çöpçatan birbirine bakıyor. Kırk yıldır ilk kez aynı şeyi biliyorlar ve ikisi de söylemiyor.']],
      next: 'y7' },

    y7: { set: 'sokak', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Teyzen fotoğrafı çantasına koyuyor. Sana kızgın ama elini koluna geçiriyor; kızgınlığı yürümesine engel değil.', 'k8_iskele_izle'],
      [N, 'Teyzen telefonunu çıkarıp aile grubuna yazıyor: “İptal iptal edilmiştir. Yüzük töreni cumartesi akşamı, aynı gazino. Gelmeyen gelmesin.”'],
      [N, 'Grup kırk saniye susuyor. Sonra iki yüz on dört kişi aynı anda yazmaya başlıyor: dayılar, halalar, Masa 7’nin mimarı, bir de adı olmayan bir nokta. Martı Hesabı yalnızca bir kalp bırakıyor.'],
      [N, 'Ezgi ilk yazanlardan: “ANNE.” Sonra: “Organizatörümüz var.” Teyzen bunu okuyup sana bakıyor; bir şey demiyor.', 'organizator_ol'],
      [N, 'Ezgi ilk yazanlardan: “ANNE.” Sonra yalnızca bir kalp.', '!organizator_ol']],
      next: 'g8buket' },

    // Ek sahne (Hilmi Bey'in buketiyle verdiğin kararın karşılığı): teyzenin kapısında kır çiçekleri. Karşılığı g8buket2'de.
    g8buket: { set: 'apartman', mood: 'gece', on: ['nermin'], soru: 'Buketi ne yapacaksın?', lines: [
      [N, 'Teyzeni evine bırakıyorsun. Hilmi Bey’in buketi bütün akşam senin kolunun altındaydı; kâğıdı buruşmuş, bir papatyanın boynu kırılmış.', 'hilmi_buket'],
      [N, 'Teyzeni evine bırakıyorsun. Kapının önündeki paspasta bir kır çiçeği buketi duruyor; Hilmi Bey sonunda bırakıp gitmiş.', '!hilmi_buket'],
      [N, 'Teyzen bukete bakıyor, sonra sana. Anahtarı kilide sokmadan bekliyor.']],
      ipucu: 'Teyzen kırk yıldır başkalarının çiçeğini taşıdı. Bu buket onun.',
      choices: [
        { t: 'Buketi teyzene uzat: “Hilmi Bey’den.”', to: 'g8buket2', set: 'g8_buket_ver' },
        { t: 'Buketi kapının yanına bırak. Karar teyzenin.', to: 'g8buket2', set: 'g8_buket_birak' },
        { t: '“Kır çiçeği bunlar. Sonbaharı seversin.”', to: 'g8buket2', set: 'g8_buket_sonbahar' }] },

    g8buket2: { set: 'apartman', mood: 'gece', on: ['nermin'], lines: [
      [N, 'Teyzen buketi alıp kokluyor, bir şey demiyor. Kapı kapanınca mutfağın ışığı yanıyor; dolap kapakları açılıp kapanıyor, vazo arıyor.', 'g8_buket_ver'],
      [N, 'Teyzen içeri girip kapıyı kapatıyor. Bir dakika sonra kapı yeniden aralanıyor; bir el uzanıp buketi alıyor.', 'g8_buket_birak'],
      [N, 'Teyzen dönüp sana bakıyor. “Sonbaharı sevdiğimi kimden duydun?” diyor. Cevap vermene fırsat vermeden buketi alıp içeri giriyor.', 'g8_buket_sonbahar'],
      [N, 'Merdivenden inerken teyzenin penceresinde bir gölge görüyorsun; elinde bir şey var, bir pencereye bir vazoya bakıyor.']],
      next: 'y8a' },

    y8a: { set: 'sokak', mood: 'gece', on: ['deniz'], tepki: [{ satir: 1, secenekler: [{ t: 'Gelir birazdan.', y: 1, cevap: 'Gelir. Herhalde. Annem hep gelir.' }, { t: '(bacaya bak)', y: 0 }] }], soru: 'Deniz’e şüpheni söyleyecek misin?', lines: [
      [N, 'Yürürken telefonun çalıyor. Deniz. Sesi tuhaf.'],
      ['deniz', 'Annemi aradım. Evde yok. Komşu dokuza on kala çıktığını söyledi. Bir de... bu akşam dokuzda kuğu gelmedi. Her akşam bir kuğu yollar, bu akşam yollamadı.'],
      ['deniz', 'Annem dokuzda ne yapar? Kırk yıldır dokuzda evdedir. Bir tek babamın öldüğü gece evde değildi.'],
      [N, 'Teyzenin iskelesi dokuzdaydı. Saadet Hanım’ın çantası adadaki zarf gibi kokuyordu. Sen bunu biliyorsun; Deniz bilmiyor ya da bilmek istemiyor.']],
      ipucu: 'Bir oğula annesi hakkında bir şüphe söylemek kolay değil. Söylememek de.',
      choices: [
        { t: '“Deniz, annen bu gece iskeledeydi. Galiba.”', to: 'y8', set: 'deniz_suphe', guven: { durust: +1, deniz: -1 } },
        { t: '“Yarın ararsın. Belki bir komşudadır.”', to: 'y8', set: 'deniz_teselli', guven: { deniz: +1 } },
        { t: '“Geliyorum. Birlikte bekleyelim.”', to: 'y8', set: 'deniz_gel', guven: { deniz: +1 } }] },

    y8: { set: 'sokak', mood: 'gece', son: true, on: ['deniz'], lines: [
      [N, 'Telefonun öbür ucunda uzun bir sessizlik. “Annem mi?” diyor Deniz. “Annem telefonu bile... Peki. Yarın sorarım. Bugün soramam.”', 'deniz_suphe'],
      [N, 'Deniz “Belki” diyor. “Belki bir komşudadır.” İkiniz de inanmıyorsunuz; ikiniz de inanıyormuş gibi yapıyorsunuz.', 'deniz_teselli'],
      [N, 'Yarım saat sonra Deniz’le sahil yolundasınız; omuz omuza, bir şey demeden gazinonun bacasına bakıyorsunuz.', 'deniz_gel'],
      [N, 'Gazinonun bacasının ağzında beyaz bir şey rüzgârda kıpırdıyor: bir peçete. Madde 4. Martı onu yuvasına götürmüş.'],
      [N, 'Sahil yolundaki bankta, bir taşla tutturulmuş bir peçete kuğu duruyor. Kuğunun altında gazeteden kesilmiş harflerle bir not: “Tören gecesi her şey yerine oturur.”'],
      [N, 'Telefonun bir daha titriyor. Toprak: “Otoportre yoksa sergi yok. Açılış törenden bir gece önce. Bir de İzmir; ev sahibi tören sabahı yüz yüze cevap istiyor. Uçak sabah yedide.”'],
      [N, 'Kuğuyu bankın üstünden alıyorsun. Kâğıdı naftalin ve kuru lavanta kokuyor. Kuğunun kanadının içinde, kurşun kalemle tek bir harf var: S.']],
      gelecek: 'Gelecek bölüm: Boş Çerçeve. Sergi açılıyor, duvardaki çerçeve hâlâ boş ve sergide birinin eski, kapaklı telefonu yere düşüyor.' }
  }
};
