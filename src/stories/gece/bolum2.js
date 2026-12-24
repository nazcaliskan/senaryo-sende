import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 2: "Duvarın Ardındaki Ses"
// İkinci, üçüncü ve dördüncü gün. Basamaktaki nota cevap; Feride 1996 gecesini anlatır (Rüştü Bey'in borçları,
// imzası istenen Nermin, açık bulunan kayıkhane kapısı, gözaltına alınan Salih, paşa efsanesi); Kerem'in dosyası (tapu,
// gaiplik kararı, taklit imza); çiydeki yalınayak izler; Salih'in kulübesindeki mektup; tepsiyle yazışma.
// Bitiş: mahzenin arka duvarına vurulan üç vuruşa cevap gelir ve duvarın ardındaki ses oyuncunun adını söyler (`son: true`).
// YENİ KARAKTER (bu bölümün cast'ında): ses ("Duvarın ardındaki ses"; sahneye çıkmaz, 3. bölümde Nermin olur).
// Mekânlar: yali, kuzguncuk_oda (Feride'nin evi), bahce (gece, Salih'in kulübesi ve kayıkhane), mahzen.
// 1. bölümden okunan bayraklar: feride_tanik, soz_verdi, alay_etti, cay_koydu, ilk_gece_indi, ilk_gece_komsu,
//   feridede_kaldi, kerem_davet, kereme_anlatti, tel_buldu, basamagi_kaldirdi, iz_birakmadi.
// Bu bölümün bayrakları (3. bölüm okur):
//   adini_yazdi / soru_yazdi / bos_birakti         kutudaki nota cevap
//   haliya_bakti / salihi_sordu / gordugunu_sordu  Feride'nin anlattıklarında neye yönelindi
//   inandi / feride_suphe / el_ele                 Feride'nin "fener" anısına cevap
//   dosyayi_okudu / keremi_sordu / mimari_oyaladi  Kerem'in dosyası
//   kayikhaneye_gitti / kulubeye_gitti / gece_feride   çiydeki izler
//   mektubu_aldi / salihe_guvendi / polis_dedi     Salih'in kulübesi
//   davet_yazdi / ikinci_bardak / tepsiye_dokunmadi    tepsi
//   keremle_kaldi / ucu_birlikte / feridele_kaldi  dördüncü gece kiminle
//   duvara_vurdu / adini_soyledi / bekledi         arka duvar

export const cast = {
  ses: { ad: 'Duvarın ardındaki ses', renk: 0x5a4a5e, sac: 0xdcd8d2, ek: ['uzun'] }
};

// GÖREVLER VE MİNİ OYUNLAR: g2soguk soğuk açılış (gece yarısına iki dakika, taşın öbür yanında nefes) -> b1
//   b4a / b4b / b4c -> g2kerem kapıda Kerem ve karanlık korkusu (uzun konuşma) -> g2kerem2 -> b5
//   b7d -> g2kanit duvarın üstünden Feride’ye ne bulduğunu göster (kanıt) -> b8
//   b8b / b8c -> g2ara Feride’nin evinde annesinin izleri (ara; kuzguncuk_oda plakası) -> b8f · b9 süreli karar (varsayılan: bekle)
//   Yeni bayraklar (sonraki bölümler kullanmaz): g2_kerem_isik / g2_kerem_anne / g2_kerem_ceket
export const bolum2 = { start: 'g2soguk',
  onceki: [
    ['Bekçi Salih’e söz verdin: mahzene inmeyeceksin.', 'soz_verdi'],
    ['Piyanonun içinde bir tel buldun. Döşemeden aşağı, mahzene iniyordu.', 'tel_buldu'],
    ['İlk gece mahzene indin. Üçüncü basamakta tebeşirle bir çarpı vardı.', 'ilk_gece_indi'],
    ['İlk gece yan eve, Feride’nin kapısına koştun.', 'ilk_gece_komsu'],
    ['Üçüncü basamağın altında bir teneke kutu vardı. İçinde taze bir not: “Yeni gelen basmadı. İyi. Adı ne?”']],
  gorevler: [
    { id: 'g2_ses', ad: 'Duvarın ardındaki ses', alt: 'Basamağın altındaki biri senin adını soruyor. Komşun bir şey biliyor, bekçi bir şey saklıyor, emlakçı bir şey imzalatacak.',
      adimlar: [{ id: 'cevap', ad: 'Kâğıda cevap yaz' }, { id: 'hali', ad: 'Halıdaki harfi bul' }, { id: 'dosya', ad: 'Kerem’in dosyasını oku' },
        { id: 'iz', ad: 'Çiydeki izleri takip et' }, { id: 'tepsi', ad: 'Tepsiyle yazış' }, { id: 'feride', ad: 'Feride’ye bir delil göster' }], gerek: 3,
      odul: { guven: { kerem: +1 }, not: 'Kerem bunu beğendi · ipucu: tepsi her sabah dolu iniyor. Ya akşam?' } }],
  nodes: {
  g2soguk: { set: 'mahzen', mood: 'gergin', soguk: true, lines: [
    [N, 'Gece yarısına iki dakika var. Elin soğuk bir taşın üstünde. Taş nemli, taş yaşlı.'],
    [N, 'Taşın öbür yanında biri nefes alıyor. Çok yavaş. Seni dinliyor.'],
    [N, 'Arkanda merdiven, on üç basamak. Üçüncüsüne yine basmadın.'],
    [N, 'Dört gün önce bu evde yalnız olduğunu sanıyordun.']],
    next: 'b1' },

  // Uzun, karşılıklı konuşma: üçüncü gün kapıda Kerem.
  g2kerem: { set: 'yali', mood: 'gergin', on: ['kerem'], tepki: [
    { satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Otuz yaşındayım, hâlâ koridor lambasını açık bırakıyorum.' }, { t: '(kahveni iç)', y: 0 }, { t: 'Karanlıktan mı?', y: -1, ifade: 'saskin', cevap: 'Karanlıktan değil. Karanlıkta ne olduğundan.' }] },
    { satir: 9, secenekler: [{ t: 'Yakışıyor.', y: 1, cevap: 'Yakışıyor mu? Annem de öyle diyor. Annem her şeye yakışıyor der.' }, { t: '(gülümse)', y: 0 }, { t: 'Gerçekten büyük.', y: -1, cevap: 'Biliyorum. Herkes söylüyor. Bir sen söyleme diye umuyordum.' }] }],
    lines: [
    [N, 'Kerem gitmiyor. Kapının eşiğinde duruyor, karton bardağı iki eliyle tutuyor. Salona bir adım atmıyor.'],
    ['kerem', 'Mimar öğleden sonra gelecek. Ölçü alacak. Mahzeni de ölçmek isteyecek. Sen ne dersin?'],
    [N, '“Sen neden içeri girmiyorsun?” diyorsun.'],
    ['kerem', 'Girmiyorum çünkü bu ev karanlık. Ben karanlıktan korkarım. Çocukluktan beri. Emlakçıya yakışmıyor, biliyorum.'],
    [N, 'Eşikten içeri bakıyor. Salonun dibi gün ortasında bile koyu.'],
    ['kerem', 'Bu evi ilk gördüğümde bir kere girdim. Bir kere. Piyanonun yanından geçerken bir tuş kendi kendine bastı.'],
    [N, '“Hangi tuş?” diyorsun.'],
    ['kerem', 'Bilmem. Piyano bilmem. Kaçtım. Fotoğrafları da arabadan çektim.'],
    [N, 'Ceketinin kolunu çekiştiriyor. Kol yine eline kadar iniyor. Ceket bir beden büyük, belki iki.'],
    ['kerem', 'Ceket babamın. İlk büyük satışımda onu giyeyim dedim. Uğur getirsin.'],
    [N, 'Yokuştan bir araba geçiyor. Kerem irkiliyor, sonra kendine gülüyor.'],
    ['kerem', 'Sen bu evde nasıl uyuyorsun? Gerçekten soruyorum. Bir sır varsa söyle.']],
    ipucu: 'Kerem korkusunu ilk kez birine söylüyor. Cevabın, bu satışta senin yanında mı karşında mı duracağını değiştirebilir.',
    choices: [
      { t: '“Salonun ışığını hiç söndürmüyorum. Sır bu.”', to: 'g2kerem2', set: 'g2_kerem_isik', guven: { kerem: +1 } },
      { t: '“Annene deniz gören ev. Ben de yardım ederim, ama dürüstçe.”', to: 'g2kerem2', set: 'g2_kerem_anne', guven: { kerem: +1 } },
      { t: '“Uyumuyorum. Ama ceketin güzel, babana söyle.”', to: 'g2kerem2', set: 'g2_kerem_ceket' }] },

  g2kerem2: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    ['kerem', 'Işığı söndürmüyorsun. Tamam. Ben de söndürmüyorum. İkimiz de korkağız o zaman. İyi.', 'g2_kerem_isik'],
    [N, 'Kerem ilk kez eşikten bir adım içeri atıyor. Sonra geri çekiliyor, ama bir adım attı.', 'g2_kerem_isik'],
    ['kerem', 'Dürüstçe. Peki. Bu satışta dürüst olmayan bir şey varsa, ilk sen bil. Söz.', 'g2_kerem_anne'],
    [N, 'Kerem karton bardağı ezip cebine koyuyor. Çöpü bile bu eve bırakmıyor.', 'g2_kerem_anne'],
    ['kerem', 'Babam yok ki. Yani var, ama yok. Neyse. Ceket güzel. Sağ ol.', 'g2_kerem_ceket'],
    [N, 'Kerem arabasına yürüyor. Kapıyı açmadan dönüp yalının üst katına bakıyor, sonra hızla biniyor.']],
    next: 'b5' },

  // Mini oyun (kanıt): duvarın üstünden Feride.
  g2kanit: { set: 'bahce', mood: 'normal', on: ['feride'], lines: [
    ['feride', 'Sen bu dört günde bir şey buldun. Yüzünden belli. Göster bana. Ben de sana bir şey söyleyeyim.']],
    ipucu: 'Feride otuz yıl önce bir şey gördü ama kimse ona inanmadı. Hangi delil ona yalnız olmadığını gösterir?',
    oyun: { tur: 'kanit', kim: 'feride', soru: 'Duvarın üstünden Feride’ye ne gösteriyorsun?', esyalar: [
      { id: 'mektup', delil: 'mektup', sonuc: 'dogru', tepki: 'Feride kâğıdı tutarken eli titriyor. “Bu yazı. Bana erik atan elin yazısı. Otuz yıl.”' },
      { id: 'kupur', delil: 'kupur', sonuc: 'dogru', tepki: '“Aramayın” diye okuyor Feride. “Kurşun kalem solmamış. Biri bunu yeni yazmış.” Duvarın taşına yaslanıyor.' },
      { id: 'hali', delil: 'hali', sonuc: 'dogru', tepki: 'Feride halının fotoğrafına bakıyor. “Üçüncü basamak eksik. Bu halıyı biri bu merdiveni bilerek dokumuş.”' },
      { id: 'tebesir', delil: 'tebesir', sonuc: 'yanlis', tepki: '“Tebeşiri Salih çizer” diyor Feride. “Her sabah. Bunu bilmeyen yok.”' },
      { id: 'erik', ad: 'Kuru erik', t: 'Az önce duvarın öbür yanından düşen, buruşmuş eski bir erik.', sonuc: 'komik', tepki: 'Feride eriği alıp kokluyor. Gülmüyor. “Kasımda erik. Bu bahçede otuz yıldır erik ağacı yok.”' }] },
    choices: [
      { t: 'Feride’ye bir delil gösterdin.', to: 'b8', sonuc: 'dogru', adim: 'g2_ses.feride', guven: { feride: +1 } },
      { t: 'Feride’ye bir şey gösteremedin.', to: 'b8' }] },

  // Mini oyun (ara): Feride’nin evinde annesinin izleri.
  g2ara: { set: 'kuzguncuk_oda', mood: 'gece', lines: [
    [N, 'Feride mutfakta ayakkabı kutusunu arıyor. Annesinin odası, yıllardır olduğu gibi. Bir bak.']],
    ipucu: 'Bir anne eşyalarına bir şey saklar. Sandığa, kilimin altına, duvara bak.',
    oyun: { tur: 'ara', soru: 'Feride’nin annesinin odası ne saklıyor?', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'sandik', ad: 'Sandık', t: 'Sandıkta düzgünce katlanmış halılar. Hepsinin köşesinde, desenin içine gizlenmiş küçük bir düğüm: L.' },
        { yer: 'kilim', ad: 'Kilim', t: 'Kilimin altında demir bir tarak. Halıcıların kirkiti. Bu evde biri halı dokurmuş.' },
        { yer: 'afis', ad: 'Eski afiş', t: 'Duvarda eski bir okul konseri afişi. Piyano: Nermin Sabuncuzade. Feride bunu saklamış.' },
        { yer: 'kiris', ad: 'Tavan kirişi', bos: true, t: 'Kirişte boş bir kuş yuvası. Bu ev de yalı gibi eski, o kadar sessiz değil.' },
        { yer: 'tablo', ad: 'Küçük tablo', bos: true, t: 'Çerçevede bir Boğaz kartpostalı. Arkası boş. Kimse kimseye yazmamış.' },
        { yer: 'zemin', ad: 'Ahşap zemin', bos: true, t: 'Zeminde Feride’nin terliklerinden biri ters dönmüş. Anneler bunu uğursuz sayar. Düzeltiyorsun.' }],
      sonucMetni: { tamam: 'L düğümlü halılar, bir kirkit, bir afiş. Feride’nin annesi bu yalıyı uzaktan değil, yakından tanıyormuş.', eksik: 'Feride kutuyla dönüyor. Odadan çıkıyorsun.' } },
    choices: [
      { t: 'Odaya baktın.', to: 'b8f', sonuc: 'tamam' },
      { t: 'Odaya şöyle bir baktın.', to: 'b8f' }] },

  b1: { set: 'mahzen', bolum: 'Bölüm 2 · Duvarın Ardındaki Ses', mood: 'gergin', on: ['feride?feride_tanik'], lines: [
    [N, 'Kâğıt avucunda, “Adı ne?” sorusu karşında, kalem senin elinde. Aşağıdaki biri senin adını istiyor.'],
    [N, 'Mahzenden soğuk hava ensene değiyor ama aşağıdan çıt yok. Bu sessizlik gece yarısı vuruşlarından beter.'],
    [N, 'Feride feneri tutuyor, ışık titriyor çünkü eli titriyor. Bir şey diyecek, dudağını ısırıp susuyor.', 'feride_tanik'],
    [N, 'Kalbin kulaklarında atıyor ve yanında kimse yok. Okuyan da, yazacak olan da, korkan da sensin.', '!feride_tanik'],
    [N, 'Alttaki sararmış kâğıtlarda hep aynı yazı, hep kısa sorular: “Yağmur yağdı mı?” “Erik çiçek açtı mı?” “Annemin gülünü budadın mı?” Ne tarih var ne imza.'],
    [N, 'Bazılarının altında başka bir el, kocaman büyük harflerle cevap vermiş: “YAĞDI.” “AÇTI.” “BUDADIM.”'],
    [N, 'Birinde soru yok, tek kelime var: “Üşüyorum.” Altında büyük harflerle: “YORGAN GETİRDİM.” Kâğıt katlana açıla yıpranmış.'],
    [N, 'Tebeşir çarpısının bir kolunu silmiştin. Salih bunu görecek.', 'basamagi_kaldirdi'],
    [N, 'Tahtaya iz bırakmadın ama kâğıtların katını, kalemin yönünü Salih fark eder mi? Sen fark etmezsin. O eder.', 'iz_birakmadi'],
    [N, 'En alttaki, en eski kâğıtta tek satır: “Bir hafta, dedin. Bugün sekizinci gün.” Altı boş.'],
    [N, 'Salih çarşıdan dönünce ilk iş kutuya bakacak. Boşluk seni bekliyor.']],
    ipucu: 'Kutuya ne yazarsan, aşağıdaki seni öyle tanıyacak. Hiçbir şey yazmamak da bir cevap.',
    choices: [
      { t: 'Adını yaz: “{ad}.”', to: 'b1b', set: 'adini_yazdi', adim: 'g2_ses.cevap' },
      { t: 'Adının yerine bir soru yaz: “Sen kimsin?”', to: 'b1b', set: 'soru_yazdi', adim: 'g2_ses.cevap' },
      { t: 'Hiçbir şey yazma. Kutuyu kapat, tahtayı yerine koy.', to: 'b1b', set: 'bos_birakti', guven: { salih: +1 } }] },

  b1b: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Adını yazıyorsun. O eğik, titiz yazının altında okul defteri gibi duruyor.', 'adini_yazdi'],
    [N, '“Sen kimsin?” yazıyorsun. Soru işaretinde kalemin ucu kırılıyor, kâğıtta siyah bir nokta kalıyor.', 'soru_yazdi'],
    [N, 'Kâğıdı katlıyorsun, kutuyu kapatıyorsun, tahtayı yerine oturtuyorsun. Hiçbir şey olmamış gibi. Ama oldu.', 'bos_birakti'],
    [N, 'İkindi üstü Salih fileyle dönüyor: soğan, ekmek, bir demet lavanta. Kasımda lavantayı hangi pazarda buluyor, kimse bilmiyor.'],
    [N, 'Fileyi mutfağa bırakıp dosdoğru mahzen kapısına gidiyor, merdivenin başında eğiliyor. Uzun sürüyor. Doğrulunca yüzü bembeyaz.'],
    [N, 'Bir eli pervazda, öbürü göğsünde. Nefesi kesilmiş; yokuştan değil.'],
    ['salih', 'Adını yazmışsın.', 'adini_yazdi'],
    ['salih', 'Yazacak bir şey bulamamışsın. İyi. Bazen en doğru cevap budur. Ama kutuyu açtığını biliyorum {kh}. Kâğıtlar ters katlanmış.', 'bos_birakti'],
    ['salih', 'Kim olduğunu soruyorsun. Kim olduğunu bilsen ne yapacaksın?', 'soru_yazdi'],
    [N, 'Sana kızgın değil, korkmuş bakıyor. Koca adamın senden korkması kızmasından daha çok ürpertiyor.'],
    ['salih', 'O kutu otuz yıldır iki kişinin arasında. Şimdi üç kişinin arasında. Bu ev üçüncü kişiyi kaldırır mı, bilmiyorum.'],
    [N, 'İki kişiden biri Salih. Öbürü kim? Soru dilinin ucunda ama Salih’in yüzü “sorma” diyor.'],
    [N, 'Cevap beklemeden bahçeye çıkıyor. Bu sefer kulübenin sürgüsünü çektiğini duyuyorsun.'],
    [N, 'Akşamüstü Feride’den mesaj: “Akşam yemeğe gel. Anlatacaklarım var. Bu sefer hepsini.”']],
    next: 'b2' },

  b2: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Bahçe duvarını aşarken arkana bakıyorsun. Kulübenin perdesi aralık, aralıkta bir göz. Perde kapanıyor.'],
    [N, 'Feride sofrayı kurmuş: iki tabak, mercimek çorbası, bir kâse turşu, masanın yarısında sözlükler. Elektrik var ama bir de mum yakmış.'],
    ['feride', 'Mum mu? Bilmem. Annem hikâye anlatırken hep mum yakardı. Elektrikle anlatılan hikâye inandırıcı olmazmış.'],
    [N, 'Senin yattığın gecenin battaniyesi sandalyenin arkasında katlı duruyor. Kaldırmamış.', 'feridede_kaldi'],
    ['feride', 'İlk gece kapımı çaldığında yüzün kâğıt gibiydi. Bu akşam daha iyisin. Biraz.', 'ilk_gece_komsu'],
    ['feride', 'Demek ilk gece aşağı indin. Kimse inmez. Kerem o kapıyı açmak zorunda kalınca gözünü kapatıp açıyor.', 'ilk_gece_indi'],
    ['feride', 'Otur. Çorba soğumadan anlatayım. Yoksa ikisi de soğur, hem çorba hem ben.'],
    [N, 'Ayağının altında eski, koyu kırmızı bir halı var. Feride’nin terlikleri halının yanında; üstüne basmamaya özen gösteriyor belli ki.'],
    ['feride', 'Doksan altı. Kasımın on dördü. Fırtına vardı. Nermin’in babası Rüştü Bey salonda avukatıyla oturuyordu, yanında takım elbiseli iki adam.'],
    ['feride', 'Annem diyordu ki Rüştü Bey her şeyini kaybetmiş. Kumar değil, daha sıkıcı: kötü yatırım, kefil olduğu arkadaşlar. Yalıyı satmaktan başka çaresi yokmuş.'],
    ['feride', 'Ama yalı onun değildi, Nermin’indi. Annesi ölürken kızına bırakmıştı. Satmak için Nermin’in imzası lazımdı.'],
    [N, 'Feride kaşığı bırakıp yalıya bakıyor. Salonda senin lamban yanıyor.'],
    ['feride', 'O gece bağırış duydum. Nermin: “İmzalamayacağım!” Sonra bir kapı çarptı. Sonra mahzen kapısı. Onu tanırım, o kapı başka türlü çarpar, tok ve alçak.'],
    ['feride', 'Sabah polis geldi. Nermin yok. Mahzende kayıkhaneye açılan eski kapı ardına kadar açık. Deniz kudurmuştu. Herkes suya düştü dedi.'],
    [N, 'Feride kaşığı tabağın kenarına bırakıyor. Tabağın içinde hiçbir şey kalmamış, yine de bakıyor.'],
    ['feride', 'Bir hafta denizi taradılar. Dalgıçlar geldi gitti. Hiçbir şey. Bir ayakkabı bile.'],
    ['feride', 'Rüştü Bey her sabah iskelenin ucunda dururdu. Bir hafta, iki hafta. Sonra bıraktı. Annem derdi ki adam kızını değil, imzasını arıyordu.'],
    [N, 'Son cümleyi annesinin sesiyle söylüyor sanki; bir an sertleşip yumuşuyor.'],
    [N, 'Soba çıtırdıyor. Feride çorbasını karıştırıp duruyor, bir kaşık bile içmiyor.'],
    [N, 'Sen de içmiyorsun. İki tabak soğuyor. Camda ikinizin yansıması, arkada yalının kara gövdesi.']],
    ipucu: 'Feride sana o geceyi anlatıyor. Neye bakarsan, o gecenin o köşesi aydınlanacak; öteki köşeler karanlıkta kalacak.',
    choices: [
      { t: 'Ayağının altındaki halıya eğil, köşesini düzelt.', to: 'b2a', set: 'haliya_bakti', adim: 'g2_ses.hali', delil: 'hali', guven: { iz: +1 } },
      { t: '“Salih o gece neredeydi?”', to: 'b2b', set: 'salihi_sordu', delil: 'ifade' },
      { t: '“Sen ne gördün, Feride? Sekiz yaşındaydın ama bir şey gördün.”', to: 'b2c', set: 'gordugunu_sordu', guven: { feride: +1 } }] },

  b2a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Kıvrık köşeyi düzeltirken elin desenin içine gizlenmiş küçük, beyaz bir düğüme takılıyor. Bir harf: N.'],
    [N, 'Desene dikkatle bakınca görüyorsun: dar, uzun, aşağı inen bir merdiven. Basamaklardan biri farklı renk. Üçüncüsü. Bembeyaz.'],
    [N, 'Merdivenin dibinde minicik bir figür oturuyor, elinde tarak mı kirkit mi, seçemiyorsun.'],
    ['feride', 'Kapalıçarşı’dan aldım, yedi yıl önce. Satıcı “Anadolu işi, eski” dedi. Ama yünü yeniydi. O zaman anlamazdım.'],
    ['feride', 'Merdiveni ben de gördüm tabii. Gördüm, aldım. Neden aldım bilmiyorum. Eve serdim ve bir daha üstüne basamadım.'],
    [N, 'Düğümler sık, sağlam. Bir insanın aylarını yemiş bu halı.'],
    ['feride', 'Satıcı, malı hep aynı adam getiriyor demişti. Her mevsim bir halı. Bıyıklı, şapkalı, yaşlıca. Hiç pazarlık etmezmiş.'],
    ['feride', 'Bir de şunu demişti: “Bu halıları dokuyan dünyayı görmüyor ama her şeyi biliyor. Bakın, her halıda bir deniz var.”'],
    [N, 'Kenar bordürü baştan sona dalga. Bir yerinde, dalgaların arasında, küçük beyaz bir kayık.'],
    [N, 'Bıyıklı, şapkalı... İkiniz aynı anda pencereye bakıyorsunuz. Bahçenin ucunda Salih’in kulübesinin ışığı yanıyor.']],
    next: 'b3' },

  b2b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    ['feride', 'Salih. O zaman yirmi yaşındaydı. Bahçıvanın oğlu. Nermin’e âşıktı, bütün mahalle bilirdi. Bir Nermin bilmezdi. Ya da bilir, belli etmezdi.'],
    [N, 'Feride çekmeceden annesinin sakladığı sararmış bir gazete sayfası çıkarıyor: “Bahçıvanın oğlu üç gün gözaltında kaldı.”'],
    ['feride', 'İfadesinde tek bir cümle varmış. Annem ezberlemişti: “Onu mahzene ben indirdim. Kapıda ben bekledim. Ondan sonrasını kimseye söylemem.”'],
    ['feride', 'Delil yok diye bıraktılar. Rüştü Bey ertesi bahar kalpten öldü. Salih o günden beri o evden bir gece bile ayrılmadı. Otuz yıl. Bir gece bile.'],
    [N, 'Gazeteyi katlıyor. Kenarları parmak izinden kararmış; çok okunmuş bu sayfa.'],
    ['feride', 'Mahallede iki türlü konuşulur. Biri der ki Salih onu öldürdü, vicdanından gidemiyor. Öbürü der ki Salih onu bekliyor. Ben hangisine inandığımı bilmiyorum.'],
    [N, 'Fotoğrafta iki polisin arasında yirmi yaşında bir delikanlı, başı dik. Kameraya değil, arkasındaki yalıya bakıyor.'],
    ['feride', 'Ben Salih’ten hiç korkmadım. Ama ona hiçbir şey de sormadım. Bu ikisi aynı şey olabilir mi sence?']],
    next: 'b3' },

  b2c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride uzun süre susuyor. Kaşık tabağın dibini kazıyor.'],
    ['feride', 'Işık gördüm. O gece, fırtınanın ortasında, kayıkhanenin yanında. Bir fener. Ama denize doğru gitmiyordu. Denizden eve doğru geliyordu.'],
    ['feride', 'Polise söyledim. Sekiz yaşındaydım, kimse dinlemedi. Annem “rüya gördün” dedi. Ben de büyüdükçe rüya gördüğüme inandım.'],
    [N, 'Bir an sesi çocuk sesine dönüyor, sonra kendine geliyor.'],
    ['feride', 'Yıllar sonra annem öldü, ben bu eve döndüm. Ve ilk gece... ilk gece o feneri yine gördüm. Aynı yerde. Aynı saatte. Kayıkhaneden eve doğru.'],
    [N, 'Gözleri parlıyor. Ağlayacağından değil; biri sonunda o soruyu sordu diye.'],
    ['feride', 'Bunu kimseye anlatmadım. Psikoloğuma bile. Ya bir gün gelip o yalıyı satın alırsa?'],
    [N, 'Gülüyor, sen de gülüyorsun. Mumun alevi bir an yalıya doğru eğiliyor, sonra doğruluyor.']],
    next: 'b3' },

  b3: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    ['feride', 'Annem başka bir şey de anlatırdı. Çok eski bir şey. Yalının ilk sahibi bir paşaymış. Kızını yalının altına kapattırmış.'],
    ['feride', 'Ölü değil. Diri. Kız sevdiği adamla kaçmak istemiş. Paşa da “Bu ev kızlarını bırakmaz” demiş. O günden beri yalının her kuşağında bir kız kaybolurmuş.'],
    [N, 'Gülüyor ama gülüşü çabuk bitiyor.'],
    ['feride', 'Saçma, değil mi? Ben de öyle diyorum. Gündüz.'],
    ['feride', 'Ama gece... Gece annemin sesini duyuyorum: “Pencereden çekil, Feride. O ev kızları sever.” Ben de çekilmiyorum. Otuz yıldır çekilmiyorum.'],
    [N, 'Mum kısalıyor, Feride yenisini yakmıyor. Yarı karanlıkta yüzü sekiz yaşında bir kızın, gözleri otuz sekiz yaşında bir kadının.'],
    [N, 'Gece yarısına az kaldı. Feride saate bakmadan biliyor; sandalyesini pencereye çeviriyor, yanındakini de.'],
    ['feride', 'Her gece yirmi bir vuruş. Saymayı bıraktım sanıyordum. Sonra fark ettim, saymayı bırakamamışım.'],
    [N, 'Yan yana oturuyorsunuz. Dizleriniz değmesin diye ikiniz de biraz uğraşıyorsunuz.'],
    ['feride', 'O tel, piyanodaki. Bulduğundan beri aklımdan çıkmıyor. Biri aşağıdan nota çalıyor. Kime çalıyor?', 'tel_buldu'],
    ['feride', 'Kerem’le konuştun mu bugün? Bana da aradı. Senin numaranı verdiği için özür diledi. Sonra seni sordu. İki kere.', 'kerem_davet']],
    ipucu: 'Feride’ye ne dersen, otuz yıldır kimseye söyleyemediği bir şeye cevap vermiş olacaksın.',
    choices: [
      { t: '“Ben sana inanıyorum. O feneri gördün.”', to: 'b3a', set: 'inandi', guven: { feride: +1 } },
      { t: '“Belki gerçekten rüyaydı. Sekiz yaşındaydın.”', to: 'b3a', set: 'feride_suphe', guven: { feride: -1 } },
      { t: 'Bir şey deme. Elini, pervazın üstünde, onun elinin yanına koy.', to: 'b3a', set: 'el_ele', guven: { feride: +1 } }] },

  b3a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride başını sallıyor ve omuzları ilk kez gevşiyor. Otuz yıllık yükün bir ucunu sen tuttun sanki.', 'inandi'],
    [N, '“Haklısın” diyor ama inanmadığı sesinden belli. Aranızdaki sandalye bir karış uzaklaşıyor sanki.', 'feride_suphe'],
    [N, 'Elinin kenarı onunkine değiyor. Feride çekmiyor. Camdaki yansımasında gülümsediğini görüyorsun.', 'el_ele'],
    [N, 'Saat on iki. Yalının altında ilk vuruş. Tak.'],
    [N, 'Feride parmaklarıyla sayıyor, dudakları sessiz kıpırdıyor. On dokuz. Yirmi. Yirmi bir.'],
    [N, 'Sonra karşıdan, yalının salonundan o tek nota geliyor. Bu evin camından bile duyuluyor, havada soru gibi asılı kalıyor.'],
    ['feride', 'Yirmi bir. Hep yirmi bir. Bir eksik değil, bir fazla değil. Hayaletler bu kadar düzenli olur mu?'],
    [N, 'Kalkıp fincanları topluyor. Seninkini alırken elin hâlâ pervazda; fincanı alıyor, elini orada bırakıyor.'],
    ['feride', 'Yarın Kerem gelecek, değil mi? Dosyalarıyla. Ona da anlat bunları. Emlakçılar hayalete inanmaz ama sayılara inanır.']],
    next: 'b4' },

  b4: { set: 'yali', bolum: 'Üçüncü gün', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Üçüncü gün sabahı Kerem kapıda: elinde iki karton kahve, koltuğunun altında kalın bir dosya, gözlerinin altı mosmor.'],
    [N, 'Girerken ayakkabılarını siliyor, bir daha siliyor. Ev onu tartıyormuş gibi.'],
    ['kerem', 'Dün gece geldim ama kapıyı çalmadım. Arabada oturup dinledim. Haklıymışsın. Boru değil bu. Borular saymayı bilmez.', 'kerem_davet'],
    ['kerem', 'Anlattıklarını düşündüm bütün gece. Uyuyamadım. Bu yüzden erkenden geldim.', 'kereme_anlatti'],
    ['kerem', 'Borular, demiştin. Ben de inandım. Sonra dün gece buradan geçerken arabanın camını açtım. Borular hiç bu kadar düzenli konuşmaz.', 'kereme_yalan'],
    ['kerem', 'Tayfun Bey aradı. Alıcı acele ediyor. Mimar bugün öğleden sonra geliyor. Mahzene inip ölçü alacak.'],
    [N, 'Mahzen kapısına bakıyorsun, Kerem de bakıyor. Sonra ikiniz de bakmamaya çalışıyorsunuz.'],
    ['kerem', 'Tapuda bir şey ters giderse iş yatar. O yüzden her kâğıt bende: tapu kaydı, mahkeme kararı, eski sözleşmeler. İstersen bak. Sıkıcıdır.'],
    ['kerem', 'Bir de Tayfun Bey’in avukatı aradı. Satış günü mahzen boş ve kilitli teslim edilecekmiş. Kilidi olmayan kapıyı nasıl kilitli teslim edeyim, bilmiyorum.'],
    [N, 'Kahveni uzatırken parmakları seninkine değiyor, az kalsın bardağı düşürüyor. Gülüyorsunuz; gülüş tavanda biraz fazla uzun yankılanıyor.'],
    [N, 'Kerem elini dosyanın kapağına koyuyor ama açmıyor. İçinde uyuyan bir şey var sanki.']],
    ipucu: 'Bir dosyada otuz yıl var, bir bakışta tek bir öğleden sonra. Hangisine bakarsan, ötekini o gün kaçıracaksın.',
    choices: [
      { t: 'Dosyayı aç. Tapuyu ve mahkeme kararını oku.', to: 'b4a', set: 'dosyayi_okudu', adim: 'g2_ses.dosya', delil: 'tapu', guven: { iz: +1 } },
      { t: 'Kerem’e sor: “Bu satış senin için neden bu kadar önemli?”', to: 'b4b', set: 'keremi_sordu', guven: { kerem: +1 } },
      { t: '“Mimarı oyala. Mahzen su aldı, bugün inilmez.”', to: 'b4c', set: 'mimari_oyaladi', guven: { salih: +1, kerem: -1 } }] },

  b4a: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Tapu kaydı: malik Nermin Sabuncuzade, edinme sebebi miras, tarih annesinin öldüğü yıl.'],
    [N, 'Altında gaiplik kararı. Davacı kuzen Tayfun Sabuncuzade. Karar tarihi geçen ayın on dördü. Yine bir on dört kasım, ne tesadüf.'],
    [N, 'Bir paragrafı iki kere okuyorsun: “Gaip sayılan kişinin sağ olduğu anlaşılırsa karar hükümsüz kalır, kişi mallarını geri isteyebilir.”'],
    ['kerem', 'O paragraf her kararda var, formalite. Otuz yıl kayıp birinin çıkıp gelmesi... olmaz yani. Olmuşu yok.'],
    [N, 'Arka kapağa iliştirilmiş bir kâğıt daha: doksan altı tarihli, sararmış bir satış sözleşmesi. Altında Nermin’in imzası.'],
    [N, 'İmza kocaman, gösterişli bir N. Kutudaki eğik, titiz N’ye hiç ama hiç benzemiyor.'],
    ['kerem', 'O eski sözleşme geçersiz zaten, Rüştü Bey ölünce düştü. Neden hâlâ dosyada, bilmiyorum. Avukatlar hiçbir şeyi atmaz.'],
    [N, 'Sözleşmenin tarihi on beş kasım. Yani kızın kaybolduğu gecenin sabahı. Kaybolan kız kaybolduğu sabah satış imzalamış. Ne alaka?'],
    [N, 'Olay şu: kızın imzasını başkası atmış. Ama satamamış, bir şey eksik kalmış.'],
    [N, 'Bunu Kerem’e henüz söylemiyorsun. Dosyayı geri verirken parmakların kâğıtlarda bir an fazla kalıyor.']],
    next: 'g2kerem' },

  b4b: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    ['kerem', 'Annem hasta. Ona bir ev almak istiyorum. Deniz görsün diye. Bu satıştan alacağım komisyon o evin peşinatı.'],
    [N, 'Söylerken sana bakmıyor, kahvenin kapağıyla oynuyor. Kapak çıtır çıtır ötüyor.'],
    ['kerem', 'Ayıp bir sebep değil, değil mi? Para. Herkesin bir mahzeni var işte. Benimki banka hesabım.'],
    [N, 'Gülüyor. Bu sefer kendine değil, sana.'],
    ['kerem', 'Bunu kimseye söylemedim. Tayfun Bey’e hiç. Sana neden söyledim, bilmiyorum. Bu ev insanı konuşturuyor galiba. Ya da sen.'],
    [N, 'Dosyayı açmadan çantasına koyuyor, fermuarı yarıda bırakıyor.'],
    ['kerem', 'Mimar yine de gelecek. Ama ben de yanında olacağım. Mahzene ben inmem, söylemiştim. Ama kapıda ışık tutarım.'],
    [N, 'Çıkarken ceplerini yokluyor, bir şey unutmuş gibi. Unutmamış. Biraz daha kalmak istemiş sadece.']],
    next: 'g2kerem' },

  b4c: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    ['kerem', 'Su mu aldı? Dün su yoktu.'],
    [N, 'Gözünün içine bakıyorsun. Kerem bir saniye tartıyor, sonra mimarı arıyor.'],
    ['kerem', 'Hocam merhaba. Bugün olmuyor maalesef. Mahzende bir su meselesi. Evet. Evet, eski evler. Pazar olur mu? Olur. Sağ olun.'],
    [N, 'Telefonu kapatıp uzun uzun bakıyor. Yüzünde kırgınlık da var, merak da.'],
    ['kerem', 'Bir şey saklıyorsun. Ben de saklıyorum. Ama yalan söyleyeceğin tek kişi alıcının mimarı olsun, tamam mı? Bana söyleme.'],
    [N, 'Bahçede Salih çapayı bırakıp doğruluyor; duymuş. Başını belli belirsiz eğiyor. Salih dilinde bu “sağ ol” demek.'],
    [N, 'Kerem görmüyor, sen görüyorsun. Salih’in yüzünde şaşkınlık var: yıllardır tek başına taşıdığı yükün ucunu bir yabancı sormadan tuttu.']],
    next: 'g2kerem' },

  b5: { set: 'bahce', bolum: 'Üçüncü gece', mood: 'gece', on: [], delil: 'ayak_izi', lines: [
    [N, 'Üçüncü gece de uyku yok. Saat üçte bahçeye çıkıyorsun. Çimen ıslak, çiy ayaklarını üşütüyor.'],
    [N, 'Vuruşlar bitti, nota çaldı, ama ev uyumuyor. Duvarların içinde bir şey yürüyor; fareden ağır, fareden sabırlı.'],
    [N, 'Ay bulutun arkasında. Bahçenin dibinde kayıkhanenin taş kemeri kara bir ağız gibi açılmış.'],
    [N, 'Çimende küçük, çıplak ayak izleri var. Çiyin içinde koyu yeşil lekeler.'],
    [N, 'İzler kayıkhaneden çıkıp bahçenin ortasındaki gül ağacına gidiyor, dibinde bir tur atıp geri dönüyor.'],
    [N, 'Gülün dibinde yeni kazılmış toprak, üstünde taşla bastırılmış bir tutam lavanta.'],
    [N, 'Kutudaki kâğıt geliyor aklına: “Annemin gülünü budadın mı?”'],
    [N, 'Feride’nin sekiz yaşında gördüğü fener: denizden eve doğru.', 'gordugunu_sordu'],
    [N, 'Halıdaki merdiven ve dibinde oturan o minicik figür.', 'haliya_bakti'],
    [N, 'Dosyadaki sahte imza. Kaybolduğu sabah satış imzalayan bir kız. Ve otuz yıl sonra gülün dibine biri lavanta bırakıyor.', 'dosyayi_okudu'],
    [N, 'Arkanda salonda ışık yok ama camın ardında piyanonun kapağı açık. Sen kapatmıştın.']],
    ipucu: 'İzler bir kapıya, bahçe bir adama, telefon bir pencereye çıkar. Hangisine gidersen, bu gecenin sonunda aynı adamın karşısında olacaksın; ama elin boş olmayabilir.',
    choices: [
      { t: 'İzleri kayıkhanenin kapısına kadar izle.', to: 'b5a', set: 'kayikhaneye_gitti', adim: 'g2_ses.iz' },
      { t: 'Salih’in kulübesinin kapısını çal.', to: 'b6', set: 'kulubeye_gitti', guven: { salih: -1 } },
      { t: 'Feride’yi ara. Penceresinden ne görüyor, sor.', to: 'b5c', set: 'gece_feride', guven: { feride: +1 } }] },

  b5a: { set: 'bahce', mood: 'gece', on: [], lines: [
    [N, 'İzler kayıkhanenin demir kapısında bitiyor. Kapı bir karış aralık; içeriden su sesi, yağ kokusu.'],
    [N, 'Fenerle bakınca denizin girdiği taş bir rıhtım görüyorsun. Suyun üstünde boyası yeni, kürekleri yağlı, küçük beyaz bir kayık.'],
    [N, 'Rıhtımın ucundaki gaz lambasının camı sıcak. Biri birkaç dakika önce söndürmüş.'],
    [N, 'Kayıkhanenin yalıya bakan duvarında alçak bir tahta kapı var. Öbür yüzünde bir şey sürtünerek uzaklaşıyor.'],
    [N, 'İtiyorsun, kımıldamıyor. Ne kilit deliği var ne kulp. Bu kapı sadece öbür taraftan açılıyor.'],
    [N, 'Kayığın kıçında katlı bir battaniye, pruvada bir sepet: yarım simit, bir şişe su, kapağında bu ayın tarihi olan bir dergi.'],
    [N, 'Hayaletler dergi okumaz, diye gülmek istiyorsun. Gülemiyorsun.'],
    [N, 'Kapının dibinde, kapıya dönük ıslak bir ayak izi daha. Senden bir dakika önce girmiş.'],
    [N, 'Tam o an arkanda biri kalın, kısık bir öksürükle boğazını temizliyor.']],
    next: 'b6' },

  b5c: { set: 'bahce', mood: 'gece', on: [], lines: [
    [N, 'Feride ilk çalışta açıyor, sesi hiç uykulu değil. Uyanık olduğunu biliyordun ama yine de içini ısıtıyor.'],
    ['feride', 'Uyumuyorum. Görüyorum seni. Bahçenin ortasında ayakta duruyorsun. Çıplak ayaklısın, delirdin mi?'],
    ['feride', 'Bir şey daha. Bir dakika önce kayıkhanenin kapısı kapandı. Senden önce. Sen bahçeye çıkmadan hemen önce.'],
    [N, 'Arkana bakıyorsun. Kayıkhanenin kapısı kapalı. Önündeki çiyde bir çift ayak izi parlıyor; seninkilerden küçük.'],
    ['feride', 'Eve gir {ad}. Lütfen. Sabah konuşuruz. Ben buradayım, bakıyorum.'],
    [N, 'İkiniz de kapatmıyorsunuz. Bir süre karşılıklı nefes alıyorsunuz. Uzakta bir vapur geçiyor.'],
    [N, 'Eve dönerken kulübenin kapısı açılıyor. Eşikte, hiç uyumamış belli, Salih duruyor.']],
    next: 'b6' },

  b6: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih seni içeri alıyor. Kulübe küçük, sıcak; sigara ve gazyağı kokuyor. Sedir, soba ve yine Kasım 1996’da duran bir takvim.'],
    ['salih', 'Gecenin üçünde bahçede ne arıyorsun {kh}?'],
    ['salih', 'İlk akşam Kerem’e hayalet var mı diye sormuştun. Hâlâ merak ediyor musun? Bak, bu saatte merak, sağlığa zararlıdır.', 'alay_etti'],
    ['salih', 'Bana söz vermiştin. Ben de sana bir söz vereyim. Bu ev sana bir şey yapmaz. Yeter ki sen ona bir şey yapma.', 'soz_verdi'],
    ['salih', 'O sabah bana çay koymuştun. Unutmadım. Otur bakalım. Bu sefer ben koyarım.', 'cay_koydu'],
    ['salih', 'Feride Hanım sana o geceyi anlattı. Yüzünden belli. Bir şeyi de mutlaka anlatmıştır: onu mahzene ben indirdim.'],
    [N, 'Sobaya bir odun atıyor. Alev yüzünü kızıla boyuyor, dudakları kıpırdamıyor.'],
    [N, 'Köşedeki dikiş kutusunda yumak yumak kırmızı, lacivert, safran sarısı yün var. Bahçıvan neden yün biriktirir?'],
    ['salih', 'Doğru. Ben indirdim. Kapıda ben bekledim. Polis üç gün sordu, ben üç gün aynı şeyi söyledim. Otuz yıl sonra sana başka bir şey söyleyecek değilim.'],
    ['salih', 'Sen pazartesi gideceksin. Arkandan kapıyı kapatacaksın. Ben otuz yıldır bu kapının arkasındayım. Bırak, ben kapatayım.'],
    [N, 'Sedirde, yastığın altından sararmış bir zarfın köşesi görünüyor. Üstünde o eğik, titiz yazı: “Salih’e.”']],
    ipucu: 'Salih bir şey saklıyor ve bir şey anlatmak istiyor. Hangisine uzanırsan, öteki sende eksik kalacak.',
    choices: [
      { t: 'O sobaya eğilirken zarfı al, cebine koy.', to: 'b6a', set: 'mektubu_aldi', delil: 'mektup', guven: { iz: +1, salih: -1 } },
      { t: '“Seni suçlamıyorum, Salih Usta. Sadece anlat.”', to: 'b6b', set: 'salihe_guvendi', guven: { salih: +1 } },
      { t: '“Bunu polise anlatmam gerekecek.”', to: 'b6c', set: 'polis_dedi', guven: { salih: -1 } }] },

  b6a: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih sobaya eğilirken zarf çoktan cebinde. Kalbin göğsünü yumrukluyor. Salih fark etmiyor. Ya da ediyor da susuyor.'],
    [N, 'Yalıya dönünce zarfı mutfak masasında açıyorsun. Tek bir kâğıt; mürekkep solmuş ama okunuyor.'],
    [N, '“Salih, babam imzamı taklit etti. Sabah beni tapuya götürecekler, imzaladım diyecekler. Beni bulamazlarsa satamazlar. Bir hafta. Kimseye söyleme. Tepsiyi unutma. Üçüncüye basma. N.”'],
    [N, 'Köşeye sonradan, iri büyük harflerle bir not düşülmüş: “BİR HAFTA DEMİŞTİN.”'],
    [N, 'Okuyorsun, bir daha okuyorsun. Bir hafta, bir tepsi, bir basamak. Kelimeler yerine oturmuyor.'],
    [N, 'On dokuz yaşında bir kız, babası satamasın diye bir haftalığına saklanmış. Peki bir hafta nasıl otuz yıl oldu?'],
    [N, 'Dosyadaki sahte imza, kaybolduğu sabahın tarihi, bir hafta saklanacak bir kız. Parçalar yan yana diziliyor.', 'dosyayi_okudu'],
    [N, 'Mektubu gömleğinin cebine, kalbinin üstüne koyuyorsun. Salih’in bir sabah kulübe kapısında yaptığı gibi.']],
    next: 'b7' },

  b6b: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih uzun süre sobaya bakıyor. Sonra yastığın altındaki zarfı çekip açmadan avuçlarında tutuyor.'],
    ['salih', 'Yirmi yaşındaydım. Babam bu bahçenin bahçıvanıydı. Gül budamayı ondan öğrendim. O gül ağacını Nermin’in annesi dikmişti. Ben otuz yıldır budarım.'],
    ['salih', 'Bir söz verdim. Bir hafta, dedi. Bir hafta sakla beni. Ben de sakladım.'],
    [N, 'Ne dediğini fark edip duruyor. Zarfı yastığın altına geri itip üstüne bastırıyor.'],
    ['salih', 'Herkes bana sordu. Polis, Rüştü Bey, mahalle. Kimse “anlat” demedi. Hep “itiraf et” dediler. Sen ilk “anlat” diyen oldun.'],
    ['salih', 'Sakladım derken... sırrını. Sırrını sakladım. Git yat {kh}. Sabah ola hayrola.'],
    [N, 'Çıkarken dönüp bakıyorsun. Salih zarfı yine çıkarmış, okumadan, bir insanın elini tutar gibi tutuyor.']],
    next: 'b7' },

  b6c: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih kısa, sesli gülüyor. İçinde neşe yok.'],
    ['salih', 'Git. Polis otuz yıl önce de geldi. Mahzeni aradılar. Denizi taradılar. Beni üç gün tuttular. Hiçbir şey bulamadılar. Neden, biliyor musun?'],
    [N, 'Cevap vermiyorsun. Salih ayağa kalkıyor, başı tavana değecek.'],
    ['salih', 'Çünkü aranmak istemeyeni kimse bulamaz {kh}. Bunu bir yere yaz.'],
    ['salih', 'Polise git. Git de onlara benim üç gün söylediğimi söyle. Onu mahzene ben indirdim. Kapıda ben bekledim. Otuz yıldır da bekliyorum.'],
    [N, 'Kapıyı açıyor. Dışarıda çiy, ayaz. Bu sefer arkandan sürgü çekilmiyor. Gel de bak der gibi.']],
    next: 'b7' },

  b7: { set: 'yali', bolum: 'Dördüncü gün', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Dördüncü gün sabahı Salih tepsiyle geliyor. Yüzü gri, gece uyumamış.'],
    [N, 'Mektubu aldığını biliyor. Sana bakmıyor, tepsiyi tutan parmakları bembeyaz.', 'mektubu_aldi'],
    [N, 'Sana bakıp hafifçe başını sallıyor. Dün gece ikinizin arasında sessizce duruyor.', 'salihe_guvendi'],
    [N, 'Tepsiyi mutfak masasına bırakıp çay demlemeye gidiyor. Çaydanlık ısınırken tepsiyle bir dakika baş başasın.'],
    [N, 'Kenarına gül ağacından tek bir yaprak iliştirilmiş. Kasımda gül yaprağı. Nereden buldu bunu?'],
    [N, 'Örtünün altında bir tas tarhana, iki dilim ekmek, beyaz peynir, ince belli bir bardak ve büyük harflerle bir kâğıt: “BUGÜN LODOS. DENİZ BULANIK.”'],
    [N, 'Hava raporu bu. Otuz yıldır her sabah biri aşağıya yukarının havasını yolluyor. Aşağıdaki merak ediyor ama çıkmıyor.'],
    [N, 'Lodos, bulanık deniz, ne önemi var? Pencereden bakamayan biri için var. Ya da geceleri denize açılan biri için.'],
    [N, 'Salih sırtı sana dönük bardak yıkıyor. Eli bardakta, kulağı sende.']],
    ipucu: 'Tepsiye ne koyarsan aşağı iner ve bir cevapla geri döner. Neyi gönderirsen, öyle bir cevap gelir.',
    choices: [
      { t: 'Kâğıdın altına yaz: “Yukarıda hava güzel. Çıkmak ister misin?”', to: 'b7a', set: 'davet_yazdi', adim: 'g2_ses.tepsi' },
      { t: 'Tepsiye ikinci bir bardak koy.', to: 'b7b', set: 'ikinci_bardak', adim: 'g2_ses.tepsi', guven: { salih: +1 } },
      { t: 'Hiçbir şeye dokunma. Salih’in çayını bekle.', to: 'b7c', set: 'tepsiye_dokunmadi', guven: { salih: +1 } }] },

  b7a: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Kalem kâğıdı çiziyor. Salih çaydanlıkla döndüğünde kâğıt çoktan örtünün altında.'],
    [N, 'Salih tepsiyle iniyor, üçüncüyü atlıyor. Bir dakika, iki, üç. Bu sefer uzun sürüyor.'],
    [N, 'Öğlen tepsi geri geliyor. Tas boş, bardak boş, senin cümlenin altında yeni bir satır var.'],
    [N, '“Yukarıda hava hiç güzel olmadı ki.”'],
    [N, 'Harfler titrek değil, sakin. Biri bunu çok önce düşünmüş, şimdi temize çekmiş.'],
    [N, 'Arkasında daha küçük, aceleyle bir satır daha: “Ama sor yine de. Her sabah sor.”'],
    [N, 'Salih kâğıdı görmüyor, ya da görmemiş gibi yapıyor. Bardakları yıkarken ilk kez türkü mırıldanıyor.']],
    next: 'b7d' },

  b7b: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Dolaptan ikinci bir ince belli bardak alıp örtünün altına koyuyorsun.'],
    [N, 'Salih örtüyü kaldırıp iki bardağa bakıyor. Bir şey diyecek, vazgeçiyor. İkisini de doldurup aşağı iniyor.'],
    [N, 'Öğlen tepsi geri geliyor. İki bardak da boş, yıkanmış. Birinin içinde kıvrılmış ince, kırmızı bir yün ipliği.'],
    [N, 'İpliğin ucunda sıkı bir halıcı düğümü, altında bir kâğıt parçası.'],
    [N, '“Çok oldu kimse benimle çay içmeyeli. Bir dahakine sıcak olsun. Sen de iç.”'],
    [N, 'Sen de iç, demiş. Yani seninle mi içti? Bardağın kenarında kök boyasından ince, kırmızı bir iz.']],
    next: 'b7d' },

  b7c: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Elini çekip örtüyü düzeltiyorsun. Salih çaydanlıkla dönüp önce tepsiye, sonra sana bakıyor.'],
    ['salih', 'Dokunmadın.'],
    [N, 'Bunu soru gibi değil, teşekkür gibi söylüyor. Ve ilk kez sana çay koyuyor.'],
    ['salih', 'Bu gece Feride Hanım’ın evine git. Burada yatma. Yarın anlatırım. Belki.'],
    [N, 'Tepsiyle iniyor. Üçüncüyü atlarken koca gövdesine hiç yakışmayan bir hafiflikle sıçrıyor. Otuz yıllık alışkanlık.']],
    next: 'b7d' },

  b7d: { set: 'bahce', bolum: 'Öğleden sonra', on: ['feride'], lines: [
    [N, 'Öğleden sonra güneş çıkıyor, lodos dinmiş, deniz hâlâ bulanık. Bahçe duvarının üstünden bir ses: “Pst.”'],
    [N, 'Feride duvarın öbür yanında sandalyeye çıkmış, iki bardak çaydan birini duvarın üstünden uzatıyor.'],
    ['feride', 'Kapıdan gelseydim Salih görürdü. Duvar daha kısa yol. Çocukken hep buradan geçerdim. Nermin bana duvarın bu tarafından erik atardı.'],
    ['feride', 'İlk sabah kanepemden kalkıp giderken battaniyeni katlamışsın. Kimse katlamaz. Beni utandırdın.', 'feridede_kaldi'],
    ['feride', 'O ilk akşam pencereden el sallamıştın ya. Ben de sana fincan kaldırdım. Sonra bütün gece kendime kızdım. Neden bir el sallamadım ki?', 'el_salladi'],
    [N, 'Çaylarınızı içiyorsunuz. Göğüs hizasında duvar, taşın üstünde iki bardak, iki çift dirsek.'],
    ['feride', 'Kerem sabah yine aradı. Senin iyi olup olmadığını sordu. Ben de “Kendisine sor” dedim. Sesinden kızardığını duydum. Telefonda kızaran adam görmemiştim.'],
    [N, 'Bunu söylerken bardaktaki çay yaprağına bakıyor. Şaka mı kıskançlık mı, ikisinin arası bir şey.'],
    ['feride', 'Bu gece benim evime gel. Saat on ikiden önce. Annemin kutularını karıştırıyorum. Bir şey bulacağım, hissediyorum.'],
    [N, 'Senin tarafına bir şey düşüyor: buruşmuş, kurumuş eski bir erik. Kasımda erik. Feride de en az senin kadar şaşkın.'],
    ['feride', 'Ben atmadım. Yemin ederim ben atmadım.'],
    [N, 'İkiniz de yalının üst katındaki kapalı pencereye bakıyorsunuz. Perde kıpırdamıyor. Rüzgâr da yok.']],
    next: 'g2kanit' },

  b8: { set: 'yali', bolum: 'Dördüncü gece', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Akşam Kerem elinde bir şişe şarap ve kestane şekeriyle geliyor. Kapıda derin bir nefes alıyor; yalıya girmek ona suya girmek gibi.'],
    ['kerem', 'Söz verdiğim gibi geldim. Dinlemek için. Sesleri yani. Bir de seni. Yani... sesleri.', 'kerem_davet'],
    ['kerem', 'Kötü bir haberim var. Mimar planı gönderdi. Mahzeni tamamen dolduracaklar. Beton. Yerine bir asansör boşluğu, bir de spa. Pazartesi imza, salı inşaat.'],
    [N, '“Beton” kelimesi salonun ortasına ağır ağır düşüyor ve orada kalıyor.'],
    ['kerem', 'Tapudaki o paragraf. Kayıp kişi sağ çıkarsa... O paragrafı her gece okuyorum artık. Senin yüzünden.', 'dosyayi_okudu'],
    ['kerem', 'Annemin evi yine olur. Başka bir satış, başka bir ev. Ama bu evde bir şey var, değil mi? Sen de biliyorsun.', 'keremi_sordu'],
    ['kerem', 'Mimara su aldı demiştin. Pazar günü gelecek. Pazar günü su yoksa, ne diyeceğiz?', 'mimari_oyaladi'],
    [N, 'Telefonun titriyor. Feride: “Işığınızı görüyorum. Misafirin mi var? On ikiden önce gel. Bir şey buldum.”'],
    [N, 'Kerem ekrana bakmamaya çalışıyor, tirbuşonu iki kere ters takıyor. Tirbuşon bu gece onun tarafında değil.'],
    [N, 'Saat on bire yirmi var. Bir saat yirmi dakika sonra o tuş yine çalacak. Bu gece kimin yanında duyacaksın?']],
    ipucu: 'Bu gece yanında yalnızca bir kişiyi tutabilirsin ya da ikisini birden ve ikisinin de canını biraz sıkarak. Kimi seçersen, o, mahzen kapısının önünde seninle olacak.',
    choices: [
      { t: 'Kerem’le kal: “Feride bekleyebilir. Mantarı ben açarım.”', to: 'b8a', set: 'keremle_kaldi', guven: { kerem: +1, feride: -1 } },
      { t: 'Feride’ye git. Kerem’i de götür.', to: 'b8b', set: 'ucu_birlikte' },
      { t: 'Kerem’i nazikçe gönder, Feride’ye yalnız git.', to: 'b8c', set: 'feridele_kaldi', guven: { feride: +1, kerem: -1 } }] },

  b8a: { set: 'yali', mood: 'gece', on: ['kerem'], lines: [
    [N, 'Mantar küçük bir iç çekişle çıkıyor. İki kadeh dolduruyorsun. Kerem kadehi kaldırıyor ama neye kaldıracağını bilemiyor.'],
    ['kerem', 'Satılmayan evlere mi? Yok, olmaz. Satılan evlere? O da olmaz bu gece.'],
    ['kerem', 'Sana. Bu evde bir hafta kalmayı kabul eden tek insana.'],
    [N, 'Kerem’in bir tırnağı yenmiş. Ya ilk büyük satışın gerginliği ya bu evin.'],
    [N, 'Kadehler tınlıyor ve piyanonun bir teli titreşimle belli belirsiz cevap veriyor. İkiniz de biraz fazla yüksek sesle gülüyorsunuz.'],
    [N, 'Kerem piyanonun taburesine oturuyor, sen yanına. Tabure iki kişilik değil, omuzlar değiyor, kimse kıpırdamıyor.'],
    ['kerem', 'Ben çocukken karanlıktan korkardım. Hâlâ korkuyorum. Emlakçı olmamın sebebi bu galiba. Gösterdiğim bütün evlerin ışıklarını ben yakıyorum.'],
    ['kerem', 'Telefonun titredi. Feride, değil mi? Git istersen. Ben burada piyanoyla konuşurum. O da beni pek sevmiyor ama.'],
    [N, 'Gitmiyorsun. Kerem fark ediyor. Kadehini bir daha dolduruyor, elleri artık titremiyor.'],
    [N, 'On ikiye beş var. Kerem’in gözü mahzen kapısında. Elini senin elinin üstüne koyuyor, çekecek oluyor, çekmiyor.'],
    ['kerem', 'İnersen ben de inerim. Kapıda durmam. Söz.'],
    [N, 'Sesi titremiyor, gözleri titriyor. Emlakçının en zor satışı: kendini karanlığa satmak.']],
    next: 'b9' },

  b8b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['kerem', 'feride'], lines: [
    [N, 'Feride kapıyı açıp Kerem’i görüyor. Bir saniyeliğine yüzünden bir şey geçiyor. Sonra gülümsüyor.'],
    ['feride', 'Emlakçı da gelmiş. Ne güzel. Evi bana mı satacaksınız?'],
    ['kerem', 'Yok, ben... Şarap getirdim. Yani size değil. Yani size de. Buyurun.'],
    [N, 'Feride etikete bakıp kaşını kaldırıyor, Kerem’in kulakları kızarıyor. Sen eşikte, ikisinin arasında, nereye bakacağını bilemiyorsun.'],
    ['feride', 'Gelin içeri. İkiniz de. Yeterince büyük bir şey buldum; bir kişiye fazla gelir.'],
    [N, 'Kerem halıyı görünce üstüne basmamak için sıçrayıp kenardan dolaşıyor. Feride ona ilk kez gerçekten gülümsüyor.'],
    ['kerem', 'Ne? Pahalı bir halıya benziyor. Emlakçılar halıya basmaz. Halı kaçar, müşteri kaçar.']],
    next: 'g2ara' },

  b8c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Kerem’i kapıya kadar geçiriyorsun. Şarabı bırakıp “Sonra içeriz” diyor. Sesi neşeli, gözleri değil.'],
    [N, 'Feride yalnız geldiğini görünce gülümsemesi bir an gecikiyor, sonra bütün yüzüne yayılıyor.'],
    ['feride', 'Emlakçıyı göndermişsin. Zavallı çocuk. Yarın bana kızacak.'],
    [N, 'Kapıyı kapatırken omzu omzuna değiyor. Bu sefer ikiniz de çekilmiyorsunuz.'],
    ['feride', 'Gel. Sana bir şey göstereceğim. Bütün gün bunu bekledim. Yani... bunu göstermeyi.']],
    next: 'g2ara' },

  b8f: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'kerem?ucu_birlikte'], lines: [
    [N, 'Feride masaya annesinin eski ayakkabı kutusunu koyuyor. İçi fotoğraf dolu.'],
    [N, 'Birini ayırıyor: doksan altı, mahzen. Lambanın altında koca bir ahşap halı tezgâhı ve önünde, elinde kirkit, uzun boylu çekingen bir kız.'],
    ['feride', 'Annem çekmiş. Nermin’e dikiş öğretmeye giderdi, o da annemi mahzene indirirdi. Tezgâh oradaydı. Mahzende. Annesinden kalma.'],
    ['feride', 'Şimdi dinle. Polis tutanağında mahzen için ne yazıyor, biliyor musun? “Boş. Fıçılar, eski eşya.” Tezgâh yok.'],
    [N, 'Fotoğraftaki tezgâh oda kadar büyük. Kapıdan geçmez, bir gecede de kaybolmaz.'],
    [N, 'Tezgâhın arkasındaki duvar taş değil. Kapı gibi çerçevelenmiş koyu, eski bir ahşap.'],
    [N, 'Oysa bugün mahzenin arka duvarı dümdüz taş. Ahşap falan yok.'],
    ['kerem', 'Tezgâh demek. Bir tezgâh nereye gider? Bir kayıkla bile gitmez o.', 'ucu_birlikte'],
    ['feride', 'Kızın kaybolduğu gece onunla birlikte bir oda dolusu tezgâh da kayboldu. Hayaletler halı tezgâhı taşımaz, değil mi?'],
    [N, 'On ikiye on var. Feride fotoğrafı sana uzatıyor. Kerem bir şey diyecek, susuyor.', 'ucu_birlikte'],
    [N, 'On ikiye on var. Feride fotoğrafı uzatıyor, sonra vazgeçip kendi cebine koyuyor ve paltosunu alıyor.', 'feridele_kaldi'],
    ['feride', 'Bu gece yalnız inme. Ben de geliyorum. Otuz yıldır o merdivene bakıyorum. Bir kere de inmek istiyorum.'],
    [N, 'Bahçede Feride koluna giriyor. Yalının kapısı aralık; sen kapatmıştın. Bu artık seni şaşırtmıyor. En çok da bu korkutuyor.']],
    next: 'b9' },

  b9: { set: 'mahzen', mood: 'gece', on: ['kerem?keremle_kaldi', 'feride?feridele_kaldi', 'kerem?ucu_birlikte', 'feride?ucu_birlikte'], lines: [
    [N, 'Gece yarısına iki dakika var. Mahzen kapısı, fener, birinci basamak, ikinci.'],
    [N, 'Üçüncüyü atlıyorsun. Ayakların artık kendiliğinden biliyor; dört günde bu evin alışkanlıkları sana da sinmiş.'],
    [N, 'Kerem arkanda, eli omzunda. Üçüncüyü atlarken az kalsın düşüyor, kolundan yakalıyorsun.', 'keremle_kaldi'],
    [N, 'Feride ilk basamakta durup ikinciye iniyor. Otuz yıldır baktığı merdiven bu. Üçüncüyü atlarken eteğini çocuk gibi topluyor.', 'feridele_kaldi'],
    [N, 'Kerem’le Feride ikisi de feneri tutmak istiyor. Sonunda ikisi birden tutuyor, ışık aralarında sallanıyor.', 'ucu_birlikte'],
    [N, 'Arka duvardasınız. Fıçıların ardında sadece taş. Fotoğraftaki tezgâh tam burada olmalıydı.'],
    [N, 'İlk gece de buraya kadar gelmiştin. Taş yine ılık; öbür yüzünde soba yanıyor sanki.', 'ilk_gece_indi'],
    [N, 'Lavanta kokusu ağırlaşıyor. Fenerle bakınca harcın arasında kıl kadar ince, dümdüz bir çizgi görüyorsun. Taş böyle düz çatlamaz.'],
    [N, 'Saat on iki. İlk vuruş: Tak. Ama bu sefer ayağının altından değil, bir karış önündeki taşın öbür yüzünden.'],
    [N, 'Her vuruşta taştan ince bir toz dökülüyor. Öbür yüzde ağır, tahta bir şey sallanıyor.'],
    [N, 'On, on beş, yirmi, yirmi bir. Sessizlik.'],
    [N, 'Yukarıdan o tek nota geliyor, tel duvarın içinde titriyor. Artık nereden geçtiğini biliyorsun.', 'tel_buldu']],
    sure: 10, ipucu: 'Duvarın öbür yüzündeki seni duydu. Ne yaparsan yap, bu gece bir cevap alacaksın; nasıl bir cevap, sana bağlı.',
    choices: [
      { t: 'Taşa üç kez vur.', to: 'b10', set: 'duvara_vurdu' },
      { t: 'Fısılda: “Nermin?”', to: 'b10', set: 'adini_soyledi' },
      { t: 'Avucunu taşa koy ve bekle.', to: 'b10', set: 'bekledi', varsayilan: true, guven: { salih: +1 } }] },

  b10: { set: 'mahzen', mood: 'gece', on: ['kerem?keremle_kaldi', 'feride?feridele_kaldi', 'kerem?ucu_birlikte', 'feride?ucu_birlikte'], son: true, lines: [
    [N, 'Öbür yüzden aynı aralıkla, aynı güçle üç vuruş geliyor. Yankı değil bu. Yankı bekleyip cevap vermez.', 'duvara_vurdu'],
    [N, 'Ad ağzından çıkar çıkmaz taşın öbür yüzünde tahta bir şey düşüyor. Sonra uzun, çok uzun bir sessizlik.', 'adini_soyledi'],
    [N, 'Avucunun altındaki taş ısınıyor. Öbür yüzde biri de avucunu koymuş, yemin edebilirsin.', 'bekledi'],
    [N, 'Sonra bir nefes. Harcın arasından sızan, çok yakın bir nefes.'],
    ['ses', '{ad}.'],
    [N, 'Adını kutuya yazmıştın. Okumuş.', 'adini_yazdi'],
    [N, 'Kim olduğunu sormuştun. Cevap yerine sana kendi adını veriyor.', 'soru_yazdi'],
    [N, 'Adını hiçbir kâğıda yazmadın. Ama Kerem telefonda kaç kere söyledi, Feride kaç kere seslendi? Bu evde duvarların kulağı var. Tellerin de.', 'bos_birakti'],
    ['ses', 'Üçüncüye basmadın. Dört gecedir basmadın. Teşekkür ederim.'],
    [N, 'Kerem’in omzundaki eli kaskatı. Fener titriyor, çünkü fener artık onun elinde.', 'keremle_kaldi'],
    [N, 'Arkanda Feride, piyanoda öğrendiği o tek şarkıyı mırıldanıyor.', 'feridele_kaldi'],
    [N, 'Kerem bir adım geri, Feride bir adım ileri. Fener aralarında yere düşüyor ama sönmüyor.', 'ucu_birlikte'],
    [N, 'Taşın tam ortasında avuç büyüklüğünde ıslak, ılık bir leke beliriyor. İçeriden sızmış gibi. Senin avucun değil.'],
    [N, 'Yalnız değilsin, bu evde hiç olmadın. İlk geceden beri biri seni dinliyor: adını, nefesini, üçüncü basamakta duran ayağını.'],
    [N, 'Ses ne yaşlı ne genç. Uzun süre açılmamış bir kapı gibi; her kelimede biraz gıcırdıyor, sonra açılıyor.'],
    ['ses', 'Üç gece kaldı. Yedinci gece beni çağır. Ama Salih’e söyleme. Salih’in kalbi kaldırmaz.'],
    [N, 'Taşın ardında ayak sesleri uzaklaşıyor, çok uzakta, denizin olduğu yerde bir kapı kapanıyor. Yukarıda piyano bir daha çalıyor. Bu sefer iki nota. İyi geceler der gibi.']],
    gelecek: 'Gelecek bölüm: Bir Haftanın Sonu. Duvarın ardındaki ses senin adını biliyor. Sen de onunkini öğreneceksin. Ama önce, otuz yıldır neden orada olduğunu.' }
} };
