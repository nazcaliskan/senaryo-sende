import { N } from '../_ortak.js';

// Üçüncü Basamak · Bölüm 3: "Yedinci Gece"
// Beşinci, altıncı ve yedinci gün. Kerem'in kırmızı ringası (Salih'in banka cüzdanı: "kızı esir tutup halılarını satıyor"),
// Feride'nin son hatırası, mahzenin arka duvarındaki taş kaplı kapı (sürgü içeriden), yedinci gece Nermin, gerçek ve sonlar.
//
// ÇÖZÜM: 14 Kasım 1996'da Rüştü Bey yalıyı satmak için kızının imzasını taklit eder; satış ancak Nermin tapuda bizzat
// görünürse tamamlanacaktır. Nermin "bir haftalığına" annesinin halı tezgâhının durduğu, kayıkhaneye bitişik eski kiler odasına
// saklanır; Salih (bahçıvanın oğlu) tezgâhı içeri taşır, kapının yüzünü taşla kaplar, kayıkhane kapısını açık bırakıp
// herkesi denize baktırır. Rüştü Bey baharda kalpten ölür; Nermin, babasının kolunu son tuttuğu üçüncü basamağa bir daha
// basamaz ve gün ışığına çıkamaz hâle gelir. Otuz yıl gece dışarı çıkar (kayıkhane, bahçe, mutfak), gündüz halı dokur.
// Salih halıları Kapalıçarşı'da satar, parayı Nermin'in kendi hesabına yatırır. Sesler: kirkitle her sıranın sonunda yirmi bir
// vuruş; piyanoya giden tel (babasına "buradayım" demek için çaldığı nota); üçüncü basamağın altındaki zil teli ve posta kutusu.
// Gaiplik kararı, kişi sağ çıkarsa hükümsüz kalır: Nermin'in gün ışığına çıkması satışı durdurur.
// Kırmızı ringa: Salih'in 1996 ifadesi ve banka cüzdanı (esaret şüphesi) — içeriden sürgü ve hesabın sahibi bunu çürütür.
//
// YENİ KARAKTER (bu bölümün cast'ında): nermin (Nermin Sabuncuzade, 49). Mekânlar: yali, bahce, mahzen, iskele.
// 1. bölümden okunan: soz_verdi, cay_koydu, alay_etti, feride_tanik, kerem_davet, el_salladi.
// 2. bölümden okunan: mektubu_aldi, salihe_guvendi, polis_dedi, davet_yazdi, ikinci_bardak, tepsiye_dokunmadi, adini_yazdi,
//   soru_yazdi, dosyayi_okudu, keremi_sordu, keremle_kaldi, mimari_oyaladi, inandi, feride_suphe, el_ele, feridele_kaldi,
//   gordugunu_sordu, haliya_bakti, salihi_sordu, ucu_birlikte.
// Sonlar (hepsi bu bölümde; anahtarlar `sonlar` sözlüğünde):
//   e_gunisigi  Gün Işığı (yeni, tam çözüm)        iz>=4: altı kilit delilden en az dördü
//   e_kayikhane Kayıkhane (yeni, Kaptan Şapkası)   salih>=4
//   e_misafir   Mahzendeki Misafir (eski)          her zaman
//   e_basamak   Canlı Yayın (eski, sapma)          her zaman
//   e_vapur     İlk Vapur (eski, karanlık)         her zaman

export const cast = {
  nermin: { ad: 'Nermin', renk: 0x5a4a5e, sac: 0xdcd8d2, ek: ['uzun'] }
};

export const sonlar = {
  e_gunisigi: { end: 'klasik', ad: 'Gün Işığı', set: 'bahce', on: ['nermin', 'salih', 'feride', 'kerem'], odul: { ad: 'Kirkit' },
    t: 'Delilleri salonun masasına diziyorsun: piyanonun teli, Feride’nin halısı, taklit imzalı sözleşme, Salih’e yazılmış mektup, içeriden sürgülenen kapı, otuz yılı düğüm düğüm tutan defter. Kerem dosyadaki paragrafı yüksek sesle okuyor: kayıp kişi sağ çıkarsa karar hükümsüz kalır. Sonra mahzenden ince bir zil sesi geliyor. Nermin, otuz yıl sonra ilk kez, üçüncü basamağa bütün ağırlığıyla basıyor ve merdiveni çıkıyor. Bahçede güneş var. Gözlerini kısıyor, Salih’in koluna giriyor, annesinin gül ağacının önünde duruyor. Pazartesi sabahı tapuya gidiyor; satış için değil, kimliği için. Gaiplik kararı düşüyor, beton dökülmüyor. Feride o akşam piyanoda Nermin’in öğrettiği tek şarkıyı çalıyor. Gece yarısı Nermin kendi odasında uyuyor. Saat on ikide uyanıp parmaklarıyla komodine yirmi bir kez vuruyor. Otuz yıl bir insanın içinden bir haftada çıkmıyor. Sabah kahvaltıya iniyor, gün ışığına çıkıyor, Feride’ye el sallıyor. Merdivenden inerken üçüncü basamakta yine bir an duruyor. Sonra basıyor.' },
  e_kayikhane: { end: 'buruk', ad: 'Kayıkhane', set: 'iskele', mood: 'gece', on: ['nermin', 'salih'], odul: { ad: 'Kaptan Şapkası', aks: 'kaptan' },
    t: 'Kayıkhanenin demir kapısını ardına kadar açıyorsun. Salih beyaz kayığın halatını çözüyor, Nermin’i kolundan tutup bindiriyor. Nermin otuz yıldır bu kayıkla yalnızca geceleri, ışıkları sönük kıyılar boyunca açılıp dönmüştü. Bu sefer dönmeyecek. Salih’in Marmara’daki köyünde bir ev, bir tezgâh ve denize bakan bir pencere var; o evin hiç merdiveni yok. Yalı satılıyor. Nermin kâğıtta ölü kalmayı seçiyor; yaşadığını yalnızca üç kişi bilecek. Salih küreklere geçmeden önce eski kaptan şapkasını çıkarıp senin başına koyuyor: “Bekçi artık sensin. Bir hafta için değil.” Kayık şafakta gri suya karışıyor. Arkandaki yalıda piyanonun tuşu son bir kez çalıyor. Tel artık hiçbir yere bağlı değil. Salih sabah gidip bakıyor, sen gidip bakıyorsun. Çekicin ucunda, tuşun altında, kopuk bir tel. Kimse çekmemiş. Kimse.' },
  e_misafir: { end: 'klasik', ad: 'Mahzendeki Misafir', set: 'mahzen', on: ['nermin', 'salih'], odul: { ad: 'Yarım Kalmış Halı' },
    t: 'Sırrı saklıyorsun. Pazar akşamı alıcının mimarı ölçü almak için mahzene iniyor; saat on ikide taşın ardından gelen yirmi bir vuruşu ve yukarıda kendi kendine çalan notayı dinledikten sonra hiçbir şey ölçmeden çıkıyor. Feride’nin paşa efsanesi iki gün içinde bütün sahile yayılıyor. Alıcı çekiliyor, satış düşüyor. Ev yine kimsenin olmuyor; yani yine onun. Bir haftalık işin bir yıla uzuyor. Her sabah tepsiyi artık sen indiriyorsun, üçüncüyü atlayarak. Mahzenin dibinde, mum ışığında, Nermin yarım kalmış halının başında kirkitini bırakıp başını kaldırıyor ve otuz yıldır yalnızca bir kişiye sorduğu soruyu sana soruyor: “Yukarıda hava nasıl?” Sen de her sabah, kocaman büyük harflerle, bir kâğıda yazıyorsun: AÇIK.' },
  e_basamak: { end: 'sapma', ad: 'Canlı Yayın', set: 'mahzen', mood: 'disko', on: ['salih'], odul: { ad: 'Altın Basamak' },
    t: 'Üçüncü basamağa bütün ağırlığınla basıyorsun. Aşağıda bir zil değil, bir gong çalıyor. Işıklar yanıyor, mahzenin duvarları iki yana açılıyor ve kendini bir televizyon stüdyosunda buluyorsun. Seyirciler ayakta alkışlıyor. Kerem kulaklık takmış, yönetmen koltuğunda oturuyor; Feride sunucunun kartlarını tutuyor. Bekçi Salih smokin giymiş, elinde mikrofon: “Tebrikler! Yedi gecedir hiçbir yarışmacı üçüncü basamağa basmaya cesaret edememişti!” Nermin perdenin arkasından el sallıyor; programın yapımcısıymış. Gerilim dizisi bitti. Büyük ödülün: yalının bir yıllık doğal gaz faturası.' },
  e_vapur: { end: 'karanlik', ad: 'İlk Vapur', set: 'iskele', mood: 'gece', on: ['salih'], odul: { ad: 'Paslı Anahtarlık' },
    t: 'Anahtarları Salih’in avucuna bırakıyor ve şafakta iskeleye iniyorsun. İlk vapuru beklerken yalıya son kez bakıyorsun: üst kattaki genç kız odasının penceresinde biri duruyor ve sana el sallıyor. Beyaz saçlı, ince, kımıldamadan. Bekçi Salih yanında, iskelede. “Anahtarları geri getirdiğin iyi oldu” diyor. “Yalnız bir şey soracağım: mahzen kapısını sen mi açık bıraktın? Otuz yıldır o kapı hiç açık kalmadı.” Hayır. Sen o kapıya hiç dokunmadın. Vapur yanaşıyor. Pazartesi imza atılıyor, salı beton dökülüyor. Yalının yeni sahipleri o pencerede kimseyi görmüyor. Feride görüyor. Her gece.' }
};

export const bolum3 = { start: 'c1', nodes: {
  c1: { set: 'yali', bolum: 'Bölüm 3 · Yedinci Gece', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Sabah tepsi geliyor. Örtüyü kaldırıyorsun. Tepside iki bardak var. İkisinin de dibinde kök boyası.'],
    [N, 'Aşağıdan gelen tepsi bu. Yukarıya. Otuz yılda ilk kez tepsi ters yöne gitmiş. Biri sana çay ikram etmiş. Bardağın biri hâlâ ılık.'],
    [N, 'Beşinci günün sabahı. Bütün gece gözünü kırpmadın. Kanepede oturup duvarın ardındaki sesin söylediği üç kelimeyi tekrarladın durdun: adın, teşekkür, yedinci gece.'],
    [N, 'Duvarın ardındaki ses adını söyledi. Bütün gece o tek kelime kulağında döndü durdu. Şimdi gün ışığında, mutfakta, Salih’in karşısındasın ve o kelime hâlâ orada.'],
    [N, 'Salih ikinci bardağı görünce bir şey söylemiyor. Dün tepsiye sen koymuştun. Bugün aşağıdan, kendiliğinden, iki bardak gelmiş.', 'ikinci_bardak'],
    [N, 'Salih tepsiyi masaya bırakırken bir kâğıt kayıyor. Senin yazdığın cümle. Altında bir satır daha: “Bugün de sordu. İyi.”', 'davet_yazdi'],
    [N, 'Dün tepsiye dokunmamıştın. Salih bunu unutmamış. Bugün sana bir bardak çay koyuyor, sonra bir tane daha, kendine.', 'tepsiye_dokunmadi'],
    [N, 'Mektup hâlâ gömleğinin cebinde. Salih’in gözü bir an cebine kayıyor. Sonra yere.', 'mektubu_aldi'],
    [N, 'Salih sana kulübede “anlat” diyen ilk kişi olduğunu söylemişti. Bu sabah sana bakarken bunu hatırlıyor; bıyığının altında bir şey yumuşuyor.', 'salihe_guvendi'],
    [N, 'Polise gideceğini söylemiştin. Gitmedin. Salih bunu da biliyor. Sana bakışında bir sual var: neden?', 'polis_dedi'],
    ['salih', 'Gece aşağıdaydın. Feneri merdivende unutmuşsun.'],
    [N, 'Feneri senin unuttuğun yerde değil, üçüncü basamağın tam üstünde bulmuş. Bunu söylemiyor. Ama yüzü söylüyor. Biri ona feneri o basamağa koyduran bir şey yaşatmış.'],
    [N, 'Fener masanın üstünde. Salih onu getirmiş. Camı silinmiş, fitili düzeltilmiş.'],
    [N, 'Salih otuz yıldır her şeyi böyle yapıyor herhalde. Sessizce. Silerek, düzelterek, yağlayarak. Bir evi değil, bir sırrı bakımda tutarak.'],
    ['salih', 'Üç gün kaldı {kh}. Pazartesi gidiyorsun. Ondan sonra bu ev bir başkasının. Beton, asansör, ne derlerse. Ben de giderim. Benim için burada iş kalmaz.']],
    ipucu: 'Duvarın ardındaki ses Salih’e söylememeni istedi. Söylersen ona güvenmiş olursun, söylemezsen ona; ikisi de bir şeyi değiştirir.',
    choices: [
      { t: 'Söyle: “Onu duydum. Adımı söyledi.”', to: 'c1a', set: 'salihe_soyledi', guven: { salih: +1 } },
      { t: 'Sus. Duvarın ardındaki ses istemedi.', to: 'c1a', set: 'sir_tuttu' },
      { t: 'Mektubu masaya koy: “Bir hafta demiştin.”', to: 'c1a', if: 'mektubu_aldi', set: 'mektubu_verdi', guven: { salih: +2 } }] },

  c1a: { set: 'yali', mood: 'gergin', on: ['salih'], lines: [
    [N, 'Salih’in eli çaydanlığın kulpunda donup kalıyor. Kaynar su bardağın kenarından taşıyor, tepsiye yayılıyor. Fark etmiyor.', 'salihe_soyledi'],
    ['salih', 'Adını söyledi. Otuz yıldır benden başka kimsenin adını söylemedi.', 'salihe_soyledi'],
    [N, 'Bir sandalye çekip oturuyor. Altmış yaşında bir adam, bir mutfak masasında, iki elinin arasına başını alıyor.', 'salihe_soyledi'],
    [N, 'Hiçbir şey söylemiyorsun. Salih sana bakıyor, bekliyor. Sonra bir şey anlıyor. Sustuğunu anlıyor ve kimin için sustuğunu.', 'sir_tuttu'],
    ['salih', 'Seni bana söyleme diye mi tembihledi? Tembihler. Benim kalbimi kendininkinden çok korur.', 'sir_tuttu'],
    [N, 'Mektubu masaya koyuyorsun. Salih’in büyük harfleri yukarı bakıyor: BİR HAFTA DEMİŞTİN.', 'mektubu_verdi'],
    [N, 'Salih mektubu almıyor. Parmağının ucuyla kendi yazısına dokunuyor. Gözleri doluyor, dökülmüyor.', 'mektubu_verdi'],
    ['salih', 'Bunu bir gece yazdım. Yirminci yılında. Sarhoştum, bir kere sarhoş oldum hayatımda. Ertesi sabah utancımdan tepsiyi götüremedim. O gün ilk ve son kez aç kaldı.', 'mektubu_verdi'],
    [N, 'Salih bir süre susuyor. Sonra çayını içiyor. Senin koyduğun çayı değil; kendi koyduğunu. Ama sana da bir bardak koymuş.', 'cay_koydu'],
    [N, 'Bir zamanlar ona hayalet var mı diye sormuştun, gülerek. Şimdi gülmüyorsun. O da fark ediyor.', 'alay_etti'],
    ['salih', 'Sana bir şey söyleyeceğim ve bir daha söylemeyeceğim. O kızı ben saklamadım. O kendini sakladı. Ben yalnızca kapıyı tuttum. Otuz yıl. Bir kapıyı otuz yıl tutmak, onu kilitlemekten zordur.'],
    [N, 'Kalkıyor. Tepsiyi alıyor. Kapıda duruyor.'],
    ['salih', 'Yedinci gece, dedi değil mi? Hep öyle der. Her şeyi yedinci geceye bırakır. Annesinin âdetiymiş.'],
    [N, 'Kapı kapanıyor. Masada iki bardak, bir fener ve bir cümle kalıyor. “Dedi değil mi?” Salih kim olduğunu söylemedi. Söylemesine gerek kalmadı.']],
    next: 'c2' },

  c2: { set: 'yali', bolum: 'Beşinci gün', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Öğleden sonra Kerem geliyor. Bu kez elinde ne kahve var ne şarap. Bir zarf var. Yüzü gergin, gözleri uykusuz.'],
    [N, 'Kapıdan girer girmez piyanoya bakıyor. Sonra mahzen kapısına. Sonra sana. Bir haftada bu evin bakış sırasını o da ezberlemiş.'],
    ['kerem', 'Dün geceden sonra uyuyamadım. Duvardaki o ses... Sabah Tayfun Bey’in avukatını aradım. Salih Usta’yı araştırmışlar. Satıştan önce “evde hak iddia edecek biri var mı” diye.', 'keremle_kaldi'],
    ['kerem', 'Dün gece ne oldu bilmiyorum. Feride’nin evinde ne bulduğunuzu da bilmiyorum. Ama ben de bir şey buldum.', 'feridele_kaldi'],
    ['kerem', 'O ses. Ben duvarın ardındaki o sesi duydum. Hâlâ duyuyorum. Feride’nin yüzünü gördüm. Ve sabah bunu buldum.', 'ucu_birlikte'],
    [N, 'Zarfı masaya boşaltıyor. Eski, mavi kapaklı bir banka cüzdanı. Sayfaları dolu.'],
    ['kerem', 'Salih Usta’nın hesabı. Otuz yıldır, her mevsim, Kapalıçarşı’daki bir halıcıdan para yatmış. Halı satıyor. Kimin halılarını? Bir bahçıvan halı dokumaz.'],
    ['kerem', 'Şimdi bir düşün. Kaybolan bir kız. Halı dokuyan bir kız. Her sabah mahzene inen bir tepsi. Ve bir adam, otuz yıldır kızın halılarını satıyor.'],
    [N, 'Kerem’in sesi kısılıyor. Söylemek istemediği bir şeyi söylüyor.'],
    ['kerem', 'Ya kız orada kendi isteğiyle değilse? Ya Salih Usta onu otuz yıldır orada tutuyorsa?'],
    [N, 'Kelimeler mutfakta bir süre asılı kalıyor. Kerem kendi söylediğinden korkmuş gibi bardağını iki eliyle tutuyor.'],
    [N, 'Aklına ilk sabah geliyor. Salih’in “kediye gidiyor” deyişi. Kulübedeki yün yumakları. Feride’nin gazetesinde, polislerin arasında başı dik bir delikanlı. Hepsi başka bir resim de çizebilir. Daha karanlık bir resim.'],
    ['kerem', 'Tapudaki paragrafı biliyorsun. Kız sağsa satış biter. Annemin evi biter. Ama ben bir insanın bir duvarın ardında esir olduğunu bilerek pazartesi imza attıramam.', 'dosyayi_okudu'],
    ['kerem', 'Bana annemin evini anlatırken bana inandın. Şimdi sen bana inan. Bu adam tehlikeli olabilir.', 'keremi_sordu'],
    ['kerem', 'Mimarı oyalamıştın. Su aldı demiştin. Neyi koruduğunu biliyor muydun?', 'mimari_oyaladi'],
    [N, 'Pencereden bahçeye bakıyorsun. Salih gül ağacının dibinde diz çökmüş, toprağı düzeltiyor. Elleri yavaş, dikkatli. Bir yarayı sarar gibi.']],
    ipucu: 'Kerem bir şey görüyor ve yanlış okuyor olabilir. Cüzdanın içine bakarsan bir rakam, Salih’i savunursan bir dost, Kerem’e hak verirsen bir ortak kazanırsın.',
    choices: [
      { t: 'Cüzdanı al, satır satır oku.', to: 'c2a', set: 'cuzdani_okudu', delil: 'banka' },
      { t: '“Salih bunu yapmaz.”', to: 'c2b', set: 'salihi_savundu', guven: { salih: +1, kerem: -1 } },
      { t: '“Haklı olabilirsin. Gözümüzü ondan ayırmayalım.”', to: 'c2b', set: 'kerem_ortak', guven: { kerem: +1, salih: -1 } }] },

  c2a: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Cüzdanın sayfalarını çeviriyorsun. Kerem haklı: her üç dört ayda bir yatırılan para. Gönderen hep aynı halıcı.'],
    [N, 'Ama her yatırımın yanında, aynı gün, bir çıkış var. Bütün para. Kuruşu kuruşuna. Bir başka hesaba havale.'],
    [N, 'Havale satırındaki alıcının adı küçük, silik harflerle basılmış. Gözlerini kısıyorsun. Nermin Sabuncuzade. Hesap açılış yılı: bin dokuz yüz doksan beş.'],
    ['kerem', 'Ne? Ver bakayım.'],
    [N, 'Bir hapishane bekçisi. Bir mahkûm. Kerem’in çizdiği resim bir anda yırtılıyor. Altında başka bir resim var ama henüz tam göremiyorsun.'],
    [N, 'Kerem cüzdanı elinden alıyor. Okuyor. Bir daha okuyor. Yüzündeki öfke yavaş yavaş başka bir şeye dönüşüyor. Utanca. Ve meraka.'],
    ['kerem', 'Kızın kendi hesabı. Kaybolmadan bir yıl önce açılmış. Otuz yıldır her kuruş oraya gitmiş.'],
    ['kerem', 'Bir gardiyan mahkûmun hesabına para yatırmaz. Bu adam... bu adam onun için çalışıyor.'],
    ['kerem', 'Otuz yıl. Her mevsim. Ben bir ayda bir kere annemi aramayı unutuyorum.'],
    [N, 'Kerem cüzdanı kapatıyor. Pencereden bahçeye, diz çökmüş adama bakıyor. Bir şey söylemiyor. Ama ceketini çıkarıp sandalyenin arkasına asıyor. Kalacak.']],
    next: 'c3' },

  c2b: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    [N, 'Kerem sana bakıyor. Bir şey diyecek, yutkunuyor.', 'salihi_savundu'],
    ['kerem', 'Ona güveniyorsun. Peki. Ben de sana güveniyorum. Bu yüzden susuyorum. Ama bu cüzdanı Tayfun Bey’in avukatı da gördü. Pazartesi sabahı tapuda bunu sorarlar.', 'salihi_savundu'],
    [N, 'Bahçede Salih doğruluyor. Konuşmayı duymamış. Ama sana bakıyor ve başını bir kez sallıyor. Arkasında bir avukat, bir kuzen, bir mahalle var. Önünde yalnızca sen.', 'salihi_savundu'],
    [N, 'Kerem rahat bir nefes alıyor. Yalnız olmadığını duymak istemiş belli ki.', 'kerem_ortak'],
    ['kerem', 'Tamam. Ben arabada dururum. Bütün gece. Bir şey olursa kornaya basarım. Kahraman değilim ama korna çalabilirim.', 'kerem_ortak'],
    [N, 'Bahçede Salih doğruluyor. Kerem’in arabasına bakıyor, sonra sana. Gözlerinde bir şey sönüyor. Küçük, eski bir ışık.', 'kerem_ortak'],
    [N, 'Kerem cüzdanı zarfa geri koyup masada bırakıyor. Sen ona dokunmuyorsun. Mavi kapağı akşam güneşinde parlıyor.'],
    ['kerem', 'Bu evin bana yaptığına bak. Ben eskiden yalnızca metrekare hesaplardım.'],
    [N, 'Gülüyor ama gülüşü yarıda kalıyor. Kapıya kadar yürüyüp duruyor. Elini kapının koluna koyuyor, sonra senin omzuna.', 'kerem>=4'],
    ['kerem', 'Pazartesi ne olursa olsun, sana bir kahve borcum var. Hani ilk sabahki dökülen kahve. Onu ödeyeceğim. Tapudan sonra. Ya da tapu yerine.', 'kerem>=4']],
    next: 'c3' },

  c3: { set: 'bahce', bolum: 'Altıncı gün', on: ['feride'], lines: [
    [N, 'Altıncı günün sabahı Feride bahçe duvarının üstünde oturuyor. Ayakları senin tarafa sarkıyor. Elinde bir fincan, saçında bir gül yaprağı.'],
    [N, 'Ona inandığını söylemiştin. Bunun bir izi kalmış yüzünde; daha az yorgun, daha az ihtiyatlı.', 'inandi'],
    [N, 'Ona rüya gördüğünü söylemiştin. Bu sabah gözlerini senden kaçırıyor. Ama yine de duvarda, senin tarafında oturuyor.', 'feride_suphe'],
    [N, 'Pencerenin pervazında elinin yanına koyduğun el şimdi fincanı tutuyor. Fincanı bırakıp o eli sana uzatıyor. Duvardan inmesine yardım ediyorsun.', 'el_ele'],
    ['feride', 'Dün gece tekrar düşündüm. O feneri. Sekiz yaşında gördüğüm feneri.'],
    ['feride', 'Fener iki kişinin elindeydi. Şimdi hatırlıyorum. Biri uzun boyluydu, saçları uçuşuyordu. Öbürü feneri tutuyordu, iri bir delikanlı. Denizden eve yürüyorlardı. Kaçmıyorlardı. Dönüyorlardı.', 'gordugunu_sordu'],
    ['feride', 'Fener iki kişinin elindeydi. Bunu hiç söylemedim. Kendime bile. Biri uzun boylu bir kızdı, öbürü feneri tutan iri bir delikanlı. Denizden eve yürüyorlardı.', '!gordugunu_sordu'],
    ['feride', 'Kaybolan bir kız denizden eve yürümez. Saklanan bir kız yürür.'],
    [N, 'Söylediği cümle bahçede bir süre duruyor. Gül ağacının dalları rüzgârda kıpırdıyor. Salih’in kulübesinin bacasından ince bir duman yükseliyor.'],
    ['feride', 'İlk gece kapıma geldiğinde yüzünü görünce anlamıştım. Sen de o ışığı göreceksin. Ben görmüştüm, kimse inanmamıştı. Sana inanacaklar.', 'feride_tanik'],
    [N, 'Feride gül yaprağını saçından alıp parmaklarının arasında çeviriyor.'],
    ['feride', 'Kerem dün akşam bana geldi. Salih’le ilgili bir şey söyledi. Ben inanmadım. Ama gece boyu kulübenin ışığına baktım. Otuz yıldır baktığım gibi değil. Başka türlü.'],
    [N, 'Ona yukarıda, salonda, Kerem’in mavi cüzdanını anlatıyorsun. Feride dinliyor. Bir yerde başını iki yana sallıyor. Bir yerde sallamıyor.'],
    ['feride', 'Yarın gece yedinci gece. Senin son gecen. Pazartesi gidiyorsun, değil mi? Bavulunu topladın mı?', 'feride>=4'],
    [N, 'Bunu söylerken sesi hafifçe kırılıyor. Sonra kendini toparlıyor, fincanından bir yudum alıyor, sıcak olmadığı hâlde dudağını yakmış gibi yapıyor.', 'feride>=4']],
    ipucu: 'Feride yedinci gecenin neresinde olacak? Bunu sen söyleyeceksin ve o, söyleyişinden başka bir şey de duyacak.',
    choices: [
      { t: '“Yarın gece yanımda ol.”', to: 'c3a', set: 'feride_davet', guven: { feride: +1 } },
      { t: '“Yarın gece evinde kal. Tehlikeli olabilir.”', to: 'c3a', set: 'feride_uzak', guven: { feride: -1 } },
      { t: 'Bir şey deme. Gül yaprağını parmaklarından al.', to: 'c3a', set: 'gul_yapragi', guven: { feride: +1 } }] },

  c3a: { set: 'bahce', on: ['feride'], lines: [
    ['feride', 'Olurum. Otuz yıldır o evin yanındayım zaten. Bir gece de içinde olayım.', 'feride_davet'],
    ['feride', 'Ama bir şartım var. Bu iş bitince, ne olursa olsun, bir akşam benim evimde yemek yiyeceksin. Mercimek değil. Düzgün bir yemek. Mum da yakmayacağım.', 'feride_davet'],
    [N, 'Bunu söylerken gülümsüyor. Sekiz yaşında bir kızın gülümsemesi. Biri onu nihayet oyuna çağırmış.', 'feride_davet'],
    ['feride', 'Tehlikeli mi? Ben otuz yıldır her gece o evin tehlikesini pencereden izliyorum. Beni korumak istiyorsun. Tatlı. Ama gereksiz.', 'feride_uzak'],
    [N, 'Duvardan kendi tarafına iniyor. Sandalyesi sallanıyor. Bir an sana sırtı dönük duruyor, sonra dönüp bakmadan elini kaldırıyor.', 'feride_uzak'],
    [N, 'Yaprağı parmaklarından alıyorsun. Feride kımıldamıyor. Parmaklarınız yaprağın iki ucunda. Yaprak kasım güneşinde yarı saydam; damarları görünüyor.', 'gul_yapragi'],
    ['feride', 'Annesinin gülü. Nermin’in annesinin. Bu ağaç her yıl bir kez daha açıyor, mevsimi şaşırıyor. Annem buna “bekleyen gül” derdi.', 'gul_yapragi'],
    [N, 'Bahçenin öbür ucunda Salih kulübesinin kapısında duruyor. Sizi izliyor. Göz göze gelince içeri giriyor.'],
    [N, 'Bir an sonra kulübeden çıkıyor, elinde bir makas. Gül ağacına gidip tek bir dalı kesiyor. Goncası kapalı bir dal. Sana bakmadan kulübesine geri dönüyor.'],
    [N, 'Feride duvarın üstünden son bir kez dönüp bakıyor. “Feneri unutma” diyor. “Hep fener unutulur bu hikâyelerde.”'],
    [N, 'Gece iniyor. Altıncı gece. Mahzene bugün inmen gerekiyor; yarın gece çok geç olabilir. Arka duvardaki o düz çizgi aklından çıkmıyor.']],
    next: 'c4' },

  c4: { set: 'mahzen', bolum: 'Altıncı gece', mood: 'gergin', on: [], lines: [
    [N, 'Mahzen. Fener. Birinci, ikinci, üçüncüyü atla. Ayakların artık saymıyor bile.'],
    [N, 'Yukarıda ev sessiz. Salih kulübesinde. Feride penceresinde. Kerem kim bilir nerede; belki yokuşun başında, arabasında, kornanın üstünde bir parmak.'],
    [N, 'Arka duvara gidiyorsun. Fıçıları tek tek kenara çekiyorsun. Ağırlar ama dipleri yağlanmış kızakların üstünde; bir itişte kayıyorlar.'],
    [N, 'Feneri harca yaklaştırıyorsun. O düz çizgi. Yukarıdan aşağı iniyor, sonra yere paralel dönüyor, sonra yeniden yukarı çıkıyor. Bir dikdörtgen. Bir kapı büyüklüğünde.'],
    [N, 'Taşa vuruyorsun. Tok değil. Taşın ardında tahta var. Bu bir duvar değil. Bu, yüzüne taş kaplanmış bir kapı.'],
    [N, 'Fotoğraftaki ahşap duvar. Tezgâhın arkasındaki. İşte burada, taşın altında.', 'ucu_birlikte'],
    [N, 'Fotoğraftaki ahşap duvar. Tezgâhın arkasındaki. İşte burada, taşın altında.', 'feridele_kaldi'],
    [N, 'Kapının sağ kenarında, harcın içinde gizlenmiş iki menteşe. Sol kenarında ince bir aralık. Bıçak ağzı kadar. İçeriden ılık bir hava ve lavanta kokusu sızıyor.'],
    [N, 'Kulp yok. Kilit deliği yok. Bu yüzde tutulacak hiçbir şey yok.'],
    [N, 'Kapının dibinde, taşın üstünde, aşınmış bir yarım ay. Bir kapının otuz yıl boyunca açılıp kapanırken taşta bıraktığı iz. Bu kapı açılıyor. Hem de sık sık.'],
    [N, 'Bütün hikâye bir anda başka bir yöne dönüyor. Feride’nin efsanesi, paşa, diri diri kapatılan kız. Bir kapı arkasında bir kız. Ama kim kimi kapatmış?'],
    [N, 'Bu gece vuruş gelmiyor. Saat on ikiyi geçiyor. Tak yok. Nota yok. Otuz yılda ilk kez. Taşın ardında biri, nefesini tutmuş, seni dinliyor.']],
    ipucu: 'Bu kapı senden bir şey istiyor. Ne kadar sabırlı olursan, o kadar çok şey göreceksin; acele edersen kapı da sana kapanır.',
    choices: [
      { t: 'Feneri aralığa tut. İçeriye bak.', to: 'c4a', set: 'araliga_bakti', delil: 'surgu', guven: { iz: +1 } },
      { t: 'Kapının altından bir not kaydır: “Yarın gece. Söz.”', to: 'c4a', set: 'not_kaydirdi', guven: { salih: +1 } },
      { t: 'Omzunla yüklen, kapıyı zorla.', to: 'c4a', set: 'zorladi', guven: { salih: -1 } }] },

  c4a: { set: 'mahzen', mood: 'gergin', on: ['salih?zorladi'], lines: [
    [N, 'Diz çöküp gözünü aralığa yaklaştırıyorsun. İçeriden sıcak bir hava yüzüne çarpıyor; soba, yün ve lavanta.', 'araliga_bakti'],
    [N, 'Feneri aralığa tutuyorsun. Işık ince bir şerit hâlinde içeri sızıyor. Kapının öbür yüzünde, göz hizasında, pirinç bir sürgü. Kalın, eski, parlak. Ardına kadar sürülmüş.', 'araliga_bakti'],
    [N, 'Sürgü bu taraftan açılmaz. Bu taraftan kilitlenmez de. Bu kapıyı kilitleyen, içeride olan.', 'araliga_bakti'],
    [N, 'Kerem’in sorusu aklına geliyor: ya Salih onu orada tutuyorsa? Bir gardiyan sürgüyü mahkûmun tarafına takmaz.', 'araliga_bakti'],
    [N, 'Cebinden kâğıdı çıkarıp dizinin üstünde yazıyorsun. Kapının altındaki aralığa kaydırıyorsun. Kâğıt bir an takılıyor. Sonra öbür taraftan biri onu çekiyor. Nazikçe.', 'not_kaydirdi'],
    [N, 'Kâğıt geri gelmiyor. Ama bir dakika sonra aralıktan bir şey uzanıyor: ince, kırmızı bir yün ipliği. Ucunda bir düğüm. Bir söz düğümü.', 'not_kaydirdi'],
    [N, 'Omzunla yükleniyorsun. Kapı bir milim bile kımıldamıyor. İkinci kez yükleniyorsun. Öbür taraftan bir ses: kısa, keskin bir nefes. Korku.', 'zorladi'],
    ['salih', 'Yapma!', 'zorladi'],
    [N, 'Salih merdivenin başında. Üçüncüyü atlayıp iniyor; öyle hızlı ki neredeyse düşüyor. Kolundan tutup seni kapıdan çekiyor.', 'zorladi'],
    ['salih', 'Zorla açılan kapının ardındaki, bir daha hiç açmaz. Otuz yıldır bunu bekliyorum. Senin yüzünden bir otuz yıl daha mı bekleyeyim?', 'zorladi'],
    [N, 'Mahzenden çıkıyorsun. Gece uzun. Salonda oturup sabahı bekliyorsun. Yarın yedinci gece.'],
    [N, 'Pazar günü bütün gün yalı nefesini tutuyor. Kerem’in mimarı gelmiyor; Kerem ona bir bahane daha bulmuş. Salih bahçede, gül ağacının dibinde, durmadan toprağı düzeltiyor. Feride’nin perdesi bütün gün aralık.'],
    [N, 'Akşam yemeğini yemiyorsun. Saat on bire doğru valizini topluyorsun. Neden topladığını bilmiyorsun. Belki pazartesi sabahı bir yere gitmen gerekir diye. Belki gitmemek için.'],
    [N, 'Telefonun titriyor. Feride: “Bu gece ses gelmedi. Otuz yılda ilk kez. Korkuyorum.” Hemen ardından bir mesaj daha: “Hayır. Korkmuyorum. Bekliyorum.”'],
    [N, 'Sabaha karşı, gece yarısı gelmeyen vuruşlar geliyor. Yirmi bir değil. Tek bir vuruş. Sonra uzun bir sessizlik. Sonra bir tane daha. Biri tek başına bir halıyı bitirmeye çalışıyor.']],
    next: 'c5' },

  c5: { set: 'mahzen', bolum: 'Yedinci gece', mood: 'gece', on: [], lines: [
    [N, 'Yedinci gece. Saat on ikiye beş var. Mahzende, taşla kaplı kapının önündesin. Fenerin alevi dimdik; hava kıpırdamıyor.'],
    [N, 'Feride yukarıda, merdivenin başında bekliyor. Ona “ben çağırınca in” dedin. Elinde mum var. Mumun ışığı merdivenden aşağı süzülüyor.', 'feride_davet'],
    [N, 'Kerem arabada. Feneri kapalı, motoru kapalı. Ama korna orada, parmağının altında.', 'kerem_ortak'],
    [N, 'Yalnızsın. İstediğin gibi. Belki de duvarın ardındaki sesin istediği gibi.', '!feride_davet'],
    [N, 'Saat on iki. Vuruş gelmiyor. Nota gelmiyor. Sessizlik.'],
    [N, 'Bu sessizliğin içinde kendi kalbini sayıyorsun. On. On beş. Yirmi. Yirmi bir. Kalbin yirmi ikinciyi atıyor. Otuz yıldır bu evde yirmi birden sonra hiçbir şey gelmemişti.'],
    [N, 'Taşa üç kez vuruyorsun. Sonra fısıldıyorsun. Kutuya yazdığın adı, Salih’in söylemediği adı, Feride’nin otuz yıldır içinden geçirdiği adı.'],
    [N, 'Nermin.'],
    [N, 'Taşın ardında bir sürgü kayıyor. Pirinç taşa sürtünüyor; ince, uzun bir çığlık gibi. Kapı içeri doğru açılıyor. Menteşeler ses çıkarmıyor. Yağlanmışlar.'],
    [N, 'Lavanta kokusu bir duvar gibi yüzüne çarpıyor. Arkasında sıcak bir ışık. Ve ışığın içinde, kapının eşiğinde, biri duruyor.'],
    [N, 'Bir an hiçbir şey göremiyorsun; gözlerin ışığa alışmıyor. Yalnızca bir siluet. Uzun, ince, kımıldamayan. Feride’nin annesinin efsanesindeki kız. Diri diri kapatılan.'],
    [N, 'Uzun boylu, ince bir kadın. Beyaz saçları beline kadar iniyor. Yüzü solgun, ama hasta değil; güneş görmemiş bir yüz. Gözleri koyu ve berrak. Elinde bir kirkit.'],
    [N, 'Kaç yaşında olduğunu kestiremiyorsun. Yüzü elli, elleri yetmiş, gözleri on dokuz.'],
    [N, 'Üstünde koyu kırmızı, kendi dokuduğu bir yün hırka. Ayakları çıplak. Ayak bileklerinde, ayakkabı yerine, ince bir kırmızı iplik dolanmış. Annesinin âdeti belki. Belki bir uğur.'],
    [N, 'Doğaüstü bir şey bekliyordun. Bir hayalet, bir gölge, bir efsane. Karşında bir kadın var. Yorgun, utangaç, burnunun ucu üşümüş bir kadın. Bu, bir hayaletten çok daha ürkütücü.'],
    ['nermin', 'Yukarıda hava nasıl?'],
    [N, 'Sesi ince, kısık, biraz paslı. Duvarın ardından duyduğun ses. Ama şimdi bir yüzü var, bir nefesi, bir burnunun ucunda üşümenin kızıllığı.'],
    [N, 'Bunu sana soruyor. Otuz yıldır her sabah Salih’e sorduğu soruyu. Sesinde bir titreme var; yeni birine ilk kez soruyor.'],
    ['nermin', 'Adını yazmıştın. Ben de seni o adla çağırdım. Kusura bakma. Çok uzun zamandır kimseyi adıyla çağırmadım.', 'adini_yazdi'],
    ['nermin', 'Kim olduğumu sormuştun. İşte. Pek bir şey değil, değil mi?', 'soru_yazdi'],
    ['nermin', 'Notunu aldım. Yarın gece, söz, diye yazmışsın. Sözünü tuttun. Bu evde sözünü tutanlara bir şey olmaz; Salih hep öyle der.', 'not_kaydirdi'],
    ['nermin', 'Dün gece kapımı zorladın. Korktum. Sonra düşündüm. Otuz yılda kapımı zorlayan ilk insan sendin. Kimse beni bu kadar merak etmemişti.', 'zorladi']],
    ipucu: 'Nermin her soruya cevap verecek ama her cevap başka bir kapıyı açacak. Ona ne sorduğun, onun hakkında ne düşündüğünü de söyleyecek.',
    choices: [
      { t: '“Neden? Neden otuz yıl?”', to: 'c5a', set: 'neden_sordu' },
      { t: '“Salih seni burada mı tutuyor?”', to: 'c5b', set: 'esaret_sordu', guven: { salih: -1 } },
      { t: 'Bir şey sorma. Odaya gir, raftaki defterlere bak.', to: 'c5c', set: 'deftere_bakti', delil: 'dugum_defteri', guven: { iz: +1 } }] },

  c5a: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    ['nermin', 'Bir hafta diye girdim. Babam satamasın diye. Bir hafta yetecekti; alıcı vazgeçecekti, babam aklını başına toplayacaktı.'],
    ['nermin', 'Sonra babam hastalandı. Baharda öldü. Ben buradaydım. Duvarın bu tarafında. Cenazesini bu aralıktan dinledim.'],
    [N, 'Kapının aralığını gösteriyor. Bıçak ağzı kadar. Otuz yıllık bir dünya.'],
    ['nermin', 'Salih her gün bir şey anlattı. Mahallede kim öldü, kim evlendi, hangi vapur kalktı. Ben buradan dünyayı dinledim. Dünyayı dinlemek, içinde yaşamaktan kolaydır.'],
    ['nermin', 'Çıkmak istedim. Her gece. Merdivenin dibine kadar geldim. İki basamak çıktım. Üçüncüde durdum.'],
    ['nermin', 'O gece babam beni üçüncü basamakta yakaladı. Kolumu tuttu. “İmzalayacaksın” dedi. Kolumu çektim. Kaçtım. Onun bana dokunduğu son yer o basamak.'],
    ['nermin', 'Her denediğimde orada bir el kolumu tutuyor. Biliyorum, kimse yok. Ama orada bir el var. Basamağın üstündeki çentikler... Her biri bir deneme. Saymadım. Sen saydın mı?'],
    [N, 'Saymıştın. Otuzda bırakmıştın. Yüzlercesi vardı. Yüzlerce gece, yüzlerce kez, iki basamak çıkıp üçüncüde durmuş bir kadın.'],
    ['nermin', 'Gece dışarı çıkabiliyorum ama. Kayıkhaneden. Merdivensiz. Bahçeye, mutfağa, bazen odama. Gün ışığında hiç. İnsanların gözü... Gözler merdivenden daha diktir.']],
    next: 'c6' },

  c5b: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin gülüyor. Otuz yıldır gülmemiş biri gibi değil; otuz yıldır yalnızca kendine gülmüş biri gibi. Sessiz, içe dönük.'],
    ['nermin', 'Salih mi? Salih beni tutamaz. Salih kendini bile tutamaz; otuz yıldır ağlamamaya çalışıyor, beceremiyor.'],
    [N, 'Kapının iç yüzündeki pirinç sürgüyü gösteriyor. Avucuyla sürgünün başını okşuyor. Parlamış; otuz yılın avuç izi.'],
    ['nermin', 'Bu sürgüyü ben istedim. Salih taktı. İçeriden. Anahtarı yok. Kapının senin tarafında hiçbir şey yok, gördün. Bu kapıyı ben açarım, ben kapatırım.'],
    ['nermin', 'Halıları ben dokurum. Salih götürür, satar, parayı benim hesabıma yatırır. Bir kuruşuna dokunmaz. Ben ona maaş vermeye kalktım, bir hafta küstü.'],
    ['nermin', 'Burada kimse kimseyi tutmuyor. Ben kendimi tutuyorum. En sağlam gardiyan odur.'],
    [N, 'Kerem’in mavi cüzdanı geliyor aklına. Kendi hesabına giden paralar. Şimdi her şey yerli yerine oturuyor. Ve yerli yerine oturan şey, beklediğinden daha üzücü.', 'cuzdani_okudu'],
    ['nermin', 'Bir hafta diye girmiştim. Babam satamasın diye. Sonra babam öldü. Sonra her gece bir sonraki geceye kaldı. Otuz yıl böyle geçer. Bir gece, bir gece daha.']],
    next: 'c6' },

  c5c: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin kenara çekilip sana yol veriyor. Eşikten geçerken başını eğmen gerekiyor. Kapı alçak. Bir çocuğun boyunda bir kapı.'],
    [N, 'Odaya giriyorsun. Taş duvarlı, alçak tavanlı, sıcak bir oda. Bir köşede bir soba. Bir yatak, düzgün toplanmış. Tavana asılmış lavanta demetleri.'],
    [N, 'Odanın ortasında fotoğraftaki tezgâh. Bir oda kadar büyük. Üstünde yarım kalmış bir halı: koyu kırmızı zemin, ortasında bir merdiven. Merdivenin başında, ışığın içinde, bir figür. Elinde fener.'],
    [N, 'Sen. Halıda sen varsın. Son sıralar taze. Yün daha parlak.'],
    [N, 'Duvar boyunca raflar. Raflarda defterler. Onlarca. Her defterin sırtında bir yıl. Birini açıyorsun.'],
    [N, 'Sayfalar düğümlerle dolu. Her sayfa bir halı. Her satır bir gün. Her günün sonunda yirmi bir küçük çentik. Ve her sayfanın kenarında, kurşun kalemle, aynı cümle: “Bir düğüm daha, bir gün daha.”'],
    [N, 'İlk geceki fısıltı. Durmadan tekrarlanan o cümle. Bu.'],
    ['nermin', 'Annem öğretti. Her sıranın sonunda kirkitle yirmi bir kez vur ki sıra otursun. Halı sağlam olsun. Ben de vurdum. Otuz yıl. Her gece yarısı.'],
    ['nermin', 'Sonra yukarıdaki notaya giden teli çekerim. Babama “buradayım” demek için başlamıştım, çocukken. Sonra Salih’e demek için. Sonra kendime.'],
    ['nermin', 'Bir hafta diye girmiştim buraya. Babam satamasın diye. Sonra babam baharda öldü. Ben bu duvarın ardından cenazesini dinledim. Sonra her gece bir sonraki geceye kaldı.'],
    [N, 'Defterin son sayfasında yarım bir satır. Bugünün tarihi. Altında küçük bir not: “Yeni gelen yedinci gece çağıracak. Çağırırsa açacağım. Açabilirsem.”']],
    next: 'c6' },

  c6: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin odasının ortasında, tezgâhın önündeki alçak taburede oturuyor. Sana da bir tabure gösteriyor. Oturuyorsun. Arada yarım kalmış halı, merdiven ve fenerli figür.'],
    ['nermin', 'Pazartesi sabahı evimi satıyorlar. Kâğıtta ben ölüyüm. Ölüler ev isteyemez.'],
    [N, 'Bunu ağlamadan söylüyor. Bir hava raporu okur gibi.'],
    ['nermin', 'Salih bana kâğıtları getirdi. Gaiplik kararı. Okudum. Bir paragraf var, biliyor musun? Kişi sağ çıkarsa...'],
    [N, 'Cümleyi bitirmiyor. Gözleri kapıya, oradan merdivene, merdivenin üçüncü basamağına kayıyor.'],
    ['nermin', 'Sağ çıkmak. Ne güzel söylemişler. Çıkmak.'],
    [N, 'Halıyı görmüştün. Feride’nin halısını. Merdiveni, beyaz basamağı. Şimdi anlıyorsun: o halı bir harita değildi. Bir mektuptu. Kimsenin okumadığı bir mektup.', 'haliya_bakti'],
    [N, 'Feride’nin gazetesindeki ifade: “Ondan sonrasını kimseye söylemem.” Salih otuz yıl önce de doğruyu söylemiş. Yalnızca yarısını.', 'salihi_sordu'],
    ['nermin', 'Bana ne yapmamı söylersin? Otuz yıldır kimse bana ne yapacağımı söylemedi. Salih yalnızca havayı söyler.'],
    [N, 'Sobanın içinde bir odun çatırdıyor. Tezgâhın tellerinden biri titriyor, ince bir ses veriyor. Bu odada her şey ses veriyor. Yıllardır yalnızca birine.']],
    ipucu: 'Nermin’e ne önerirsen, o öneri bu gecenin sonunda masada duracak. Ama karar, en son, onun ve senin elindekilerle verilecek.',
    choices: [
      { t: '“Pazartesi tapuya benimle gel. Yaşadığını göster.”', to: 'c6a', set: 'plan_tapu' },
      { t: '“Sırrını saklarım. Satışı başka bir yoldan durdururuz.”', to: 'c6a', set: 'plan_sir' },
      { t: '“Bu ev seni otuz yıl tuttu. Salih’le git, merdivensiz bir yere.”', to: 'c6a', set: 'plan_deniz', guven: { salih: +1 } }] },

  c6a: { set: 'mahzen', mood: 'gece', on: ['nermin', 'salih'], lines: [
    ['nermin', 'Tapuya. Gün ışığında. İnsanların arasında. Bir masaya oturup adımı söyleyeceğim. Söyleyebilir miyim? Bilmiyorum. Ama bunu ilk soran sensin.', 'plan_tapu'],
    [N, 'Ellerine bakıyor. Halı düğümlerinden nasırlaşmış, kök boyasından parmak uçları kızarmış eller. Bu ellerle bir kalem tutacak. Kendi adını yazacak. Otuz yıl sonra ilk imzası.', 'plan_tapu'],
    ['nermin', 'Bir yol daha. Feride’nin anlattığı paşa hikâyesi... Annesi uydurmuştu, biliyor musun? Ben dinledim, çocukken. Belki şimdi işe yarar.', 'plan_sir'],
    [N, 'Nermin bunu söylerken Salih’e bakmıyor. Ama Salih’in yüzü, merdivenin dibindeki fenerin ışığında, otuz yıl gençleşiyor.', 'plan_deniz'],
    ['nermin', 'Salih’in köyü. Hep anlatır. Denize bakan bir ev, hiç merdiveni yok. Otuz yıldır anlatıyor. Ben otuz yıldır dinliyorum. Gitmeyi hiç düşünmedim. Neden düşünmedim?', 'plan_deniz'],
    [N, 'Tam o anda mahzenin merdiveninden ince, berrak bir zil sesi geliyor. Tıng. Biri üçüncü basamağa bastı.'],
    [N, 'Nermin’in yüzü bembeyaz. Elindeki kirkit yere düşüyor. Sırtını duvara yapıştırıyor.'],
    [N, 'Ayak sesleri. Ağır, yavaş. Dördüncü basamak. Beşinci. Ve merdivenin dibinde, fenerin ışığında, Salih.'],
    ['salih', 'Benim. Korkma. Otuz yıldır bu basamağa hiç basmadım. Bu gece bastım. Gelen ben olduğum için. Artık saklanacak bir şey yok.'],
    [N, 'Nermin’in sırtı duvardan ayrılıyor. Omuzları iniyor. Zil sesi, otuz yıldır bir tehlikenin habercisiydi. Bu gece yalnızca bir kapı zili.'],
    [N, 'Nermin bir an kımıldamıyor. Sonra kapının eşiğinden çıkıp Salih’e iki adım atıyor. Duruyor. Salih de duruyor. Aralarında üç adım, otuz yıl.'],
    [N, 'Salih’in elinde tepsi yok. Otuz yılda ilk kez bu merdiveni elleri boş inmiş. Ne yapacağını bilmiyor o ellerle. Ceplerine sokuyor, çıkarıyor, şapkasını alıyor başından.'],
    ['salih', 'Bana söylememesini tembihlemişsin. Söyledi. İyi ki söyledi. Benim otuz yılda sana söyleyemediğimi, bu evde başka biri de var demeyi, o bir sabahta söyledi.', 'salihe_soyledi'],
    ['salih', 'Mektubu masaya koydu bu sabah. Bir hafta demiştin, diye. Kırk yaşında bir adamın sarhoş yazısı. Utandım. Ama iyi ki koydu.', 'mektubu_verdi'],
    ['nermin', 'Salih. Yukarıda hava nasıl?'],
    ['salih', 'Açık. Yıldız var. Yarın güneşli olacak.'],
    [N, 'Nermin başını kaldırıyor. Tavana, tavanın ardındaki salona, salonun ardındaki gökyüzüne bakar gibi.'],
    [N, 'Salih’e bakıyorsun. Salih sana bakıyor. Otuz yıldır bu cümleyi bekliyor gibi. Ya da otuz yıldır bu cümleden korkuyor gibi.'],
    ['nermin', 'Yıldızları görmek istiyorum. Şimdi. Gün doğmadan.']],
    next: 'c6b' },

  c6b: { set: 'bahce', bolum: 'Gece 02.00', mood: 'gece', on: ['nermin', 'salih'], lines: [
    [N, 'Kayıkhanenin kapısından çıkıyorsunuz. Merdivensiz yoldan. Önde Nermin, yalınayak; arkasında Salih, elinde fener; en arkada sen.'],
    [N, 'Çimen ıslak. Nermin’in ayakları çiyin içinde iz bırakıyor. Üçüncü gece gördüğün o küçük izler. Şimdi sahibini görüyorsun. Yürüyüşünü. Her adımda yeri yoklayışını.'],
    [N, 'Gül ağacının önünde duruyor. Elini bir dalın üstünde gezdiriyor; dikenlere değmeden, ezbere.'],
    ['nermin', 'Annem bu ağacı ben doğduğum yıl dikti. Her yıl iki kez açar. Bir ilkbaharda, bir de kasımda, kimse beklemezken.'],
    [N, 'Ağaçta tek bir gonca var. Kapalı. Kıpkırmızı. Nermin ona bakıyor, dokunmuyor.'],
    [N, 'Yukarı bakıyor. Gökyüzü açık. Salih doğru söylemiş. Yıldızlar Boğaz’ın üstünde, şehrin ışıklarına rağmen, inatla parlıyor.'],
    ['nermin', 'Otuz yılda kaç gece buraya çıktım, bilmiyorum. Ama hiç yukarı bakmadım. Hep yere baktım. İz bırakmayayım diye.'],
    [N, 'Yan evin üst kat penceresinde bir ışık yanıyor. Perde aralık. Bir yüz. Bu sefer perde kapanmıyor.'],
    ['nermin', 'Feride. Küçük Feride. Her gece o pencerede. Ben onu otuz yıldır izliyorum, o beni. Hiç el sallamadık.']],
    ipucu: 'Bu bahçede Nermin’e bir kapı daha açabilirsin: bir pencereye, bir piyanoya ya da yalnızca sessizliğe. Hangisini açarsan, birinin sana bakışı değişecek.',
    choices: [
      { t: 'Feride’nin penceresine el salla. Nermin de görsün.', to: 'c6c', set: 'pencereye_el', guven: { feride: +1 } },
      { t: '“Notayı bu gece kendi elinle çal. Yukarıda.”', to: 'c6c', set: 'nota_elle', guven: { salih: +1 } },
      { t: 'Bir şey deme. Yanında dur, yıldızlara bak.', to: 'c6c', set: 'sessiz_yildiz', guven: { salih: +1 } }] },

  c6c: { set: 'bahce', mood: 'gece', on: ['nermin', 'salih'], lines: [
    [N, 'Elini kaldırıyorsun. Pencerede Feride donup kalıyor. Sonra yavaşça, çok yavaşça, o da elini kaldırıyor. Nermin yanında kıpırdamadan duruyor. Sonra, otuz yılda ilk kez, o da el sallıyor.', 'pencereye_el'],
    [N, 'Perde kapanıyor. Bir dakika sonra yan evin kapısı açılıyor. Feride bahçe duvarına doğru koşuyor, sonra duruyor. Duvarın öbür yanında, göğsüne kadar taşın arkasında, kalıyor. Ağlıyor mu, gülüyor mu, buradan anlayamıyorsun.', 'pencereye_el'],
    [N, 'Nermin bahçe kapısından salona giriyor. Piyanonun önünde duruyor. Parmağını ortadaki tuşa koyuyor. Basmıyor. Bir nefes. Sonra basıyor.', 'nota_elle'],
    [N, 'Nota çalmıyor. Tuş ses vermiyor. Tel aşağıda bir yere bağlı, çekiç yukarıda bekliyor. Nermin gülüyor. “Doğru ya” diyor. “Bu tuş yalnızca aşağıdan çalar.” Gülüşü salonda ilk kez yankılanıyor.', 'nota_elle'],
    [N, 'Yanında duruyorsun. Kimse konuşmuyor. Salih feneri söndürüyor. Üçünüz karanlıkta, yıldızların altında, gül ağacının yanında duruyorsunuz.', 'sessiz_yildiz'],
    [N, 'Bir süre sonra Nermin’in eli koluna dokunuyor. Hafifçe. Kuş konması gibi. Sonra çekiliyor. Otuz yıldır kimseye dokunmamış bir el.', 'sessiz_yildiz'],
    ['salih', 'Saat dört olacak. Kayıkhaneye gidelim. Gün doğmadan bir karar vermek lazım. Pazartesi beklemez.']],
    next: 'c7' },

  c7: { set: 'iskele', bolum: 'Gece 04.00', mood: 'gece', on: ['salih', 'feride', 'kerem?kerem_ortak'], lines: [
    [N, 'Saat dört. İskele. Deniz kapkara ve sakin. Karşı kıyının ışıkları suyun üstünde titriyor. Kayıkhanenin demir kapısı ardına kadar açık.'],
    [N, 'Mahzenden kayıkhaneye inen alçak bir dehliz var; Nermin’in otuz yıldır kullandığı yol. Hepiniz oradan geldiniz. Tavanı alçak, duvarları ıslak, ama bir tek basamağı yok.'],
    [N, 'Beyaz kayık rıhtımda sallanıyor. Salih halatın ucunu tutuyor, çözmüyor. Nermin kayıkhanenin içinde, gölgede, gün ışığının gelmeyeceği yerde oturuyor.'],
    [N, 'Feride yanında. Merdivenden indiğini, Nermin’i ilk gördüğü anı hiçbiriniz konuşmuyorsunuz. Feride yalnızca bir şey dedi: “Sen bana piyano öğretmiştin.” Nermin de: “Hâlâ çalıyor musun?”', 'feride_davet'],
    [N, 'Feride de gelmiş. Kimse çağırmadan. Penceresinden kayıkhanenin ışığını görmüş, otuz yıldır gördüğü gibi; bu sefer pencereden çekilip aşağı inmiş.', '!feride_davet'],
    [N, 'Kerem arabasından inmiş. Sana bakıyor, Nermin’e bakıyor, cüzdana bakıyor. Bir şey anlamaya çalışıyor; anlıyor; susuyor.', 'kerem_ortak'],
    ['feride', 'Bu gece sana bir şey söyleyeceğim, sonra ne olursa olsun pişman olmayacağım. Pazartesi gitme.', 'feride>=4'],
    [N, 'Telefonun titriyor. Kerem: “Arabadayım. Yokuşun başında. Ne olduğunu bilmiyorum ama buradayım. Gitmeden önce bir kahve borcun var.”', 'kerem>=4'],
    [N, 'Doğu tarafı ağarmaya başlıyor. Bir saat sonra ilk vapur. Üç saat sonra tapu dairesinin kapıları açılacak.'],
    [N, 'Nermin kayıkhanenin gölgesinden suya bakıyor. Su ağarıyor, o geri çekiliyor. Bir adım. Sonra bir adım daha. Işık ilerledikçe o geriliyor; bir saatin yelkovanı gibi düzenli.'],
    ['salih', 'Bir şey söylemem lazım {kh}. Bu iskelede otuz yıl önce bir gece ben bir kıza fener tuttum. Bir hafta, dedi. Ben de tuttum. Şimdi fener senin elinde.'],
    ['salih', 'O gece kayıkhanenin kapısını ben açık bıraktım. Herkes denize baksın diye. Polise yalan söylemedim. Yalnızca denize bakmalarına izin verdim.'],
    [N, 'Feneri sana uzatıyor. Fener eski, pirinç, otuz yılın elleriyle parlamış. Avucunda ağır.']],
    ipucu: 'Şafak yaklaşırken kimin yanında durduğun, son kararında kimin sana güveneceğini belirleyecek.',
    choices: [
      { t: 'Feride’nin yanına geç, omzunu omzuna daya.', to: 'c7a', set: 'yaninda_feride', guven: { feride: +1 } },
      { t: 'Kerem’i ara: “Gel. Bu sabah sana ihtiyacım var.”', to: 'c7a', set: 'yaninda_kerem', guven: { kerem: +1 } },
      { t: 'Salih’in yanında kal. Halatın öbür ucunu tut.', to: 'c7a', set: 'yaninda_salih', guven: { salih: +1 } }] },

  c7a: { set: 'iskele', mood: 'gece', on: ['salih', 'feride', 'kerem?yaninda_kerem'], lines: [
    [N, 'Feride’nin omzu omzuna değiyor. Ürperiyor ama çekilmiyor. Elini cebinde arıyor; bulduğunda parmakların arasına bir şey bırakıyor. O gül yaprağı.', 'yaninda_feride'],
    ['feride', 'Ne olursa olsun, bu sabah bu iskeleden ayrılırken arkana bak. Ben pencerede olacağım. Bu sefer el sallayacağım.', 'yaninda_feride'],
    [N, 'Kerem yokuştan koşarak iniyor. Ayakkabıları çakıllarda kayıyor. Yanına geldiğinde nefes nefese, ama gülüyor.', 'yaninda_kerem'],
    [N, 'Kayıkhanenin karanlığında Nermin’i görünce duruyor. Gözleri büyüyor. Sonra, emlakçı terbiyesiyle, elini uzatıyor: “Memnun oldum. Kerem. Evinizi satıyordum.”', 'yaninda_kerem'],
    ['kerem', 'Geldim. Ne yapıyoruz? Söyleme, tahmin edeyim. Bir satışı mahvediyoruz. Komisyonuma veda ediyorum. İyi. Annem de zaten denizi pek sevmez.', 'yaninda_kerem'],
    [N, 'Halatın öbür ucunu tutuyorsun. Salih başını çeviriyor. Bir şey diyecek; diyemiyor. Elinin sırtıyla bıyığını siliyor.', 'yaninda_salih'],
    ['salih', 'Babam derdi ki halatı iki kişi tutarsa kayık kaçmaz. Biri tutarsa kayık da kaçar, adam da.', 'yaninda_salih'],
    [N, 'Salih halatı rıhtımdaki demir halkaya bir kez daha dolayıp sıkıyor. Kayık bekleyecek. Ne olursa olsun, kayık hazır.'],
    [N, 'Hepiniz yalıya dönüyorsunuz. Nermin bahçe kapısından giriyor, merdivensiz yoldan, otuz yıldır yaptığı gibi. Salonda piyanonun önünde duruyor. Tuşa dokunmuyor.'],
    [N, 'Mahzen kapısı açık. Merdivenin başından üçüncü basamak görünüyor. Tebeşir çarpısı. Çentikler.'],
    [N, 'Kerem’in mavi cüzdanı hâlâ yalının masasında. Feride’nin fotoğrafı hâlâ cebinde. Salih’in mektubu, Nermin’in defteri, piyanonun teli. Bir haftanın bütün parçaları bu salonda bekliyor.'],
    [N, 'Bütün ev o basamağa bakıyor gibi. Perdeler, piyano, fotoğraflardaki yüzler. Bir haftadır her şey ona doğru akıyor. Bir girdabın ortası gibi.']],
    next: 'c8' },

  c8: { set: 'yali', bolum: 'Şafak', mood: 'gergin', on: ['nermin', 'salih', 'feride', 'kerem?yaninda_kerem'], lines: [
    [N, 'Salonda şafak. Perdeler açık. Gri bir ışık halının üstüne yayılıyor, piyanonun kapağında duruyor. Nermin ışığın bir adım gerisinde, gölgede.'],
    [N, 'Bir haftadır bu salonda uyudun. İlk gece bu kanepede kitabın aynı satırını beş kez okudun. Şimdi aynı kanepenin kenarında otuz yıl önce kaybolmuş bir kız oturuyor ve ışığa bakamıyor.'],
    [N, 'Masada, sabaha kadar biriktirdiğin her şey duruyor. Defterine baktıkça liste uzuyor.'],
    [N, 'Piyanodaki tel. Notanın kime çaldığını artık biliyorsun.', 'delil_piyano_teli'],
    [N, 'Kerem’in dosyasından tapu, gaiplik kararı ve o taklit imza.', 'delil_tapu'],
    [N, 'Salih’e yazılmış mektup. Bir hafta.', 'delil_mektup'],
    [N, 'İçeriden sürgülenen kapı. Kimsenin esir olmadığının kanıtı.', 'delil_surgu'],
    [N, 'Düğüm defteri. Otuz yılın her gecesi, yirmi bir vuruşla.', 'delil_dugum_defteri'],
    [N, 'Ve Feride’nin halısı. Merdiven, beyaz basamak, bir mektup gibi.', 'delil_hali'],
    [N, 'Bunlar yeter. Bir avukata da, bir hâkime de, bir kuzene de. Gerçeği yüksek sesle söylemek için yeter.', 'iz>=4'],
    [N, 'Ellerin yarım. Bir kâğıt eksik, bir kanıt eksik. Bir hâkim “olmaz” der, bir kuzen güler. Ama gerçeği biliyorsun. Bilmek, göstermek değil.', 'iz<4'],
    [N, 'Salih sana bakıyor. Halatı tutan, feneri tutan, otuz yıl kapıyı tutan eller şimdi bomboş. Sana bir şey verecek gibi.', 'salih>=4'],
    ['nermin', 'Karar senin. Bu gece kapımı sen açtırdın. Ne dersen onu yapacağım. Bir haftalığına değil. Gerçekten.'],
    [N, 'Feride piyanonun yanında duruyor, eli kapağın üstünde. Salih kapının ağzında, şapkası elinde. İlk kez başı açık görüyorsun; saçları bembeyaz, seyrek, rüzgârda kıpırdıyor.'],
    ['nermin', 'Pazartesi ne derse o olacak. Yedinci gece hep böyle biter. Annem öyle derdi: yedinci gece ya kapı açılır ya bir daha açılmaz.', 'plan_tapu'],
    [N, 'Kerem’in dosyası masada açık. Gaiplik kararı en üstte. O paragrafın altı kurşun kalemle çizilmiş. Kerem çizmiş. Bir gece, uyuyamadığı bir gece.', 'dosyayi_okudu'],
    [N, 'Mahzenin dibinden, kimse çekmediği hâlde, tel bir kez titriyor. Piyano çalmıyor. Yalnızca titriyor. Sanki ev de cevabını bekliyor.']],
    ipucu: 'Elindeki deliller yetiyorsa gerçeği herkesin önüne koyabilirsin; Salih sana yeterince güveniyorsa kayığını verir. Basamak ise her zaman orada, bastırılmayı bekliyor.',
    choices: [
      { t: 'Delilleri masaya diz: “Nermin yaşıyor. Satış duracak.”', to: 'e_gunisigi', if: 'iz>=4', set: 'son_cozum' },
      { t: 'Kayıkhanenin kapısını aç. Nermin’i Salih’le denize çıkar.', to: 'e_kayikhane', if: 'salih>=4', set: 'son_deniz' },
      { t: 'Sırrı sakla. Alıcıyı Feride’nin paşa efsanesiyle korkut.', to: 'e_misafir', set: 'son_sir' },
      { t: 'Mahzene in ve üçüncü basamağa bilerek bas.', to: 'e_basamak', set: 'son_basamak' },
      { t: 'Anahtarları Salih’e bırak. İlk vapura yetiş.', to: 'e_vapur', set: 'son_vapur' }] },

  ...sonlar
} };
