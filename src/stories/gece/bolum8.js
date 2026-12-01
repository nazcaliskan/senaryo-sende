import { N } from '../_ortak.js';

// Üçüncü Basamak · Bölüm 8: "Kerem’in Annesi"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/GECE_KANON.md.
// On ikinci gün. Hırsızlığın sabahı. Avukat Zeynep'in bürosunda Teras Mimarlık kaydı (Orhan %40, Tayfun %60, adres Tayfun'un bürosu; TERAS
// teknesi şirketin), şerh davası 13 Kasım, kız evlat ve gaiplik. Kerem'in annesi Nazan Hanım: Tayfun'un "hediye" kaporası; Nazan 1979'da
// Çengelköy'de Sevim'in komşusuymuş ve bir gece Sevim ona "Yalıda Leman diye bir kız vardı, o bendim" demiş. Salih eve döner; Nermin ilk kez
// alacakaranlıkta bahçeye çıkar. Orhan "teslim listesi"yle gelir (ayakkabı, yazı). Gece Feride ve Kerem.
// Bitiş: gece yarısı Nermin'in teli çektiği an piyano susar; tel piyanonun içinde kesilmiş, S.H. levhasının çevresi kazınmış (`son: true`).
// YENİ KARAKTERLER (ortak cast): zeynep (Avukat Zeynep), nazan (Nazan Hanım). Mekânlar: yali, avukat_burosu, apartman, bahce.
// Önceki bölümlerden okunan bayraklar: feride_gizli, kuzen_bulusma, feride_sarildi, kerem_affedildi, kerem_soguk, kerem_gorev, kerem_arastir,
//   kerem_yuzles, keremi_izledi, kereme_guven, izi_cekti, tabani_gordu, izleri_aradi, kesigi_inceledi, tebesir_aldi, plani_gordu,
//   ikisini_cekti, defteri_cekti, sevim_geldi, sevimi_sordu, anneyi_sordu, saliha_feride, tepsi_sozu, nermine_soz, nermin_kayik, dokudu,
//   piyano_tahmin, zil_tahmin, tezgah_tahmin, kerem_sofra, kereme_destek, keremi_sordu, keremle_kaldi, el_ele.
// Bu bölümün bayrakları (sonraki bölümler okur):
//   feride_yalida / nermine_anlatti8 / tayfunu_aradi   hırsızlık sabahı
//   kayit_onayli / feride_hakki / gaiplik_sordu   Zeynep'in bürosunda (feride_hakki: delil sevim_kimligi)
//   vekil_nermin / vekil_feride / vekil_sen       Zeynep'in müvekkili kim
//   nazana_anlatti / nazan_tanik / nazana_feride  Nazan Hanım'la (nazan_tanik: tanıklık edecek)
//   alacakaranlik / kendi_basina / sarki_calindi  Nermin'in ilk alacakaranlığı
//   ayakkabi_karsilasti / yazdirdi / orhani_kovdu8   Orhan teslim listesiyle (ilkinde delil ayakkabi)
//   feride_teras / kerem_piyano / uclu_sofra      gece kimle
//   feridenin_eli / keremin_omzu / yalniz_kaldi   gecenin sonunda
// Gizli sayaçlar: sir (tayfunu_aradi, kayit_onayli, ayakkabi_karsilasti, yazdirdi), iz (feride_hakki, gaiplik_sordu, nazan_tanik).

export const bolum8 = { start: 'h1', nodes: {
  h1: { set: 'yali', bolum: 'Bölüm 8 · Kerem’in Annesi', mood: 'safak', on: ['feride'], lines: [
    [N, 'Biri Feride’nin annesini çaldı. Bu sabah Feride yalının kanepesinde, battaniyeye sarınmış, annesinin yüzünü hatırlamaya çalışıyor.'],
    [N, 'Gece boyunca uyumadı. Sen de uyumadın. Salonun lambası yanık kaldı. Piyano kapalı. Mahzen kapısı kapalı. Her kapı kapalı, ve hiçbirinin kapalı olması artık bir şey ifade etmiyor.'],
    ['feride', 'Gözlerimi kapatınca yüzünü göremiyorum. Burnunu görüyorum. Gülerken kırışan burnunu. Sonra yüzü dağılıyor. Bir fotoğrafa bakmadan bir yüzü kaç gün hatırlarsın?'],
    [N, 'Mavi defter de gitti. Sözlüklerin arkasından. Annesinin elinden bir kelime bile kalmadı Feride’nin evinde. Yalnızca karnesindeki dalgalar ve küçük L’ler.', 'feride_gizli'],
    [N, 'Mavi defter Nermin’in tezgâhının üstünde, güvende. Feride sabaha karşı mahzene inip onu aldı, göğsüne bastırıp kanepeye geri yattı. Şimdi battaniyenin altında, kalbinin üstünde.', '!feride_gizli'],
    [N, 'Dün akşam bir kuzenle tanışmıştı. Bu sabah bir hırsızlığın ortasında o kuzenin odasından bir çay bardağıyla yukarı çıkıyor. Nermin ona bir bardak koymuş, kenarına bir dal lavanta iliştirmiş.', 'kuzen_bulusma'],
    [N, 'Mutfaktan çaydanlığın ıslığı. Feride kalkmıyor. Sen kalkıyorsun. Pencereden bahçeye bakarken yokuşun başında Kerem’in arabası görünüyor. Gece hiç gitmemiş. Koltuğu geriye yatırmış, uyuyakalmış.'],
    [N, 'Kerem’i dün gece kapıda soğuk bırakmıştın. Yine de gitmemiş. Bütün gece yokuşta, bir arabanın içinde, bir evin ışığına bakmış.', 'kerem_soguk'],
    [N, 'Telefonunda bir mesaj, Kerem’den, sabah altıdan: “Zeynep dokuzda bekliyor. Annem de öğleden sonra. Bu gece uyudum mu bilmiyorum. Sanırım uyudum. Rüyamda bir piyano vardı.”'],
    [N, 'Feride’nin hırkası sandalyenin arkasında. Koyu kırmızı, el örgüsü. Annesinin. Dün akşam bir kuzenin karşısında giydiği. Bu sabah giymeye cesaret edemiyor.', 'kuzen_bulusma'],
    [N, 'Bir piyano. Hırsız fotoğrafları, defteri aldı. Ama Leman’ın asıl kâğıdı hâlâ yerinde. Şimdilik. Biri Leman’ın her izini sırayla topluyorsa, sıradaki yer bu salon.'],
    [N, 'Feride kanepeden doğruluyor. Battaniye omzundan kayıyor. Pencereye, kendi evine bakıyor. Perdesi açık, odası dağınık, aynasında mavi bir daire.']],
    ipucu: 'Bu sabah ne yaparsan, bugün kim yalıda kalacak ve kim neyi öğrenecek, o belli olacak.',
    choices: [
      { t: '“Bugün burada kal Feride. Evine dönme. Piyanonun yanında ol.”', to: 'h1a', set: 'feride_yalida', guven: { feride: +1 } },
      { t: 'Mahzene in, Nermin’e geceyi anlat.', to: 'h1a', set: 'nermine_anlatti8', guven: { salih: +1 } },
      { t: 'Tayfun’u ara: “Feride Hanım’ın evine girildi. Haberiniz var mı?”', to: 'h1a', set: 'tayfunu_aradi', guven: { sir: +1 } }] },

  h1a: { set: 'yali', mood: 'safak', on: ['feride'], lines: [
    ['feride', 'Piyanonun yanında. Bekçinin bekçisi. Olur. Hem burada daha güvende hissediyorum. Garip. Otuz yıl bu evden korktum.', 'feride_yalida'],
    [N, 'Feride piyanonun taburesine oturuyor. Kapağı açmıyor. Ellerini dizlerinin üstüne koyuyor. Bir öğrenci gibi. Öğretmenini bekler gibi.', 'feride_yalida'],
    [N, 'Nermin tezgâhın başında. Kirkit elinde, ama dokumuyor. Anlatıyorsun. Fotoğraflar. Defter. Ayna. Nermin dinlerken bir kez bile gözünü kırpmıyor.', 'nermine_anlatti8'],
    ['nermin', 'Halamın fotoğraflarını almış. Halamın yüzünü. Benim yüzümü almaya da gelecek mi? Benim fotoğrafım yok. Otuz yıldır kimse beni çekmedi. Belki bu yüzden hâlâ buradayım.', 'nermine_anlatti8'],
    [N, 'Nermin kirkiti bırakıyor. Tezgâhın kenarından bir yumak alıp sana uzatıyor. Kırmızı. “Feride’ye ver” diyor. “Annesinin kırmızısı. Elinde bir şey olsun.”', 'nermine_anlatti8'],
    [N, 'Telefon üçüncü çalışta açılıyor. Tayfun’un sesi sakin, uykulu değil. Saat yedi ve Tayfun uyanık.', 'tayfunu_aradi'],
    ['tayfun', 'Girildi mi? Ne kötü. Eski mahalleler. Hırsızlık çok. Bir şey alınmış mı? Eski fotoğraflar mı? Kim eski fotoğraf çalar ki? Belki bir kedi.', 'tayfunu_aradi'],
    [N, 'Fotoğraf demedin. Bir şey alınmış mı diye sormadan, ne alındığını söyledi. Telefonu kapatırken çakmağının tık sesini duyuyorsun. Bir kez. İki kez.', 'tayfunu_aradi'],
    [N, 'Nermin’e bir hafta için söz vermiştin. Bugün beşinci gün. Bileğindeki kırmızı ip bu sabah biraz gevşemiş. Düğümü yokluyorsun. Yerinde.', 'nermine_soz'],
    [N, 'Pencerenin camında sabahın ilk ışığı. Bahçede kuru havuzun ızgarası, gül ağacı, kulübenin kapalı kapısı. Salih bugün dönüyor. Kulübenin bacası bu sabah da tütmüyor; ikinci sabah.'],
    [N, 'Kerem kapıyı çalıyor. Saçı bir yana yatmış, ceketi buruşuk, gözleri kıpkırmızı. Elinde iki simit.'],
    ['kerem', 'Simit. Kahve yapamam bu sabah. Elim titrer. Zeynep dokuzda. Hadi. Bir avukat bir sabahı nasıl kurtarır, göreceğiz.']],
    next: 'h2' },

  h2: { set: 'avukat_burosu', bolum: 'Avukat Zeynep, saat 09.00', on: ['zeynep', 'kerem'], delil: 'sirket_kaydi', lines: [
    [N, 'Büro Kadıköy’de, eski bir hanın üçüncü katında. Merdiven dar, gıcırdıyor. Kapıda pirinç bir levha: Av. Zeynep Aral. Kapının ardında kitap, kâğıt ve çok fazla kahve.'],
    [N, 'Kerem merdivenin her basamağında bir şey anlatıyor. Zeynep okulda en iyi öğrenciymiş. Kerem’in ödevlerini yaparmış. Karşılığında Kerem ona her sabah bir simit getirirmiş. “Hâlâ borçluyum” diyor, üçüncü kata vardığınızda. “Bir simit kaç yılda faiziyle bir dava eder?”'],
    [N, 'Zeynep otuzlarında, kısa saçlı, gözlüklü, siyah bir ceket. Telefonla konuşurken bir eliyle dosya karıştırıyor, öbür eliyle size oturun diyor. Konuşmayı bitirince gözlüğünü alnına itiyor.'],
    ['zeynep', 'Kerem. Seni okul gezisinden beri bu kadar kötü görmemiştim. O zaman da otobüste bir kedi yavrusu saklıyordun. Şimdi ne saklıyorsun?'],
    ['kerem', 'Bir kadın. Yani bir kadını değil. Bir kadının saklandığını. Yani... uzun hikâye. Sen anlat, Zeynep. Ne buldun?'],
    [N, 'Bir dakika Kerem’i dinliyor, bir dakika seni. Sonra elini kaldırıyor. “Yeter. Bana belgelerden konuşun. Hikâyeyi akşam rakıda anlatırsınız.” Sesi sert, ama gözleri gülüyor.'],
    [N, 'Zeynep masaya bir dosya bırakıyor. Ticaret sicili. Teras Mimarlık Limited Şirketi. Kuruluş: iki yıl önce. Kurucu ortaklar: Orhan Tekin, yüzde kırk. Tayfun Sabuncuzade, yüzde altmış.'],
    [N, 'Şirket adresi: Nişantaşı’nda bir büro. Zeynep o adresin altını kırmızı kalemle çizmiş. Tayfun’un kartvizitindeki adres. Kerem’in dosyasındaki adres.'],
    ['zeynep', 'Alıcının mimarı dediğiniz adam satıcının ortağı. Satıcının çoğunluk hissesi olan şirketin, ki bu da onu satıcının çalışanı yapar, kâğıt üstünde. Bir de tekne. TERAS. Ruhsatı şirkete kayıtlı. Bağlama yeri Çengelköy.'],
    [N, 'Çengelköy. Leman’ın İsmail’in kayığıyla kaçtığı kıyı. Orhan’ın teknesi şimdi orada bağlı.'],
    [N, 'İskele meydanında iki adamı fotoğraflamıştın. Fotoğrafı Zeynep’e gösteriyorsun. Zeynep büyütüyor, Tayfun’un eli Orhan’ın göğsünde. “Güzel” diyor. “Yetmez. Ama güzel.”', 'ikisini_cekti'],
    [N, 'Orhan’ın planını görmüştün, havuzun altındaki odayı. Zeynep’e anlatıyorsun. “Resmî planda yok mu?” diyor. Yok. “O zaman nereden biliyor? Babasından mı? Ortağının babasından mı?”', 'plani_gordu'],
    [N, 'İsmail’in defterini fotoğraflamıştın. Sayfaları Zeynep’e gösteriyorsun. Zeynep telefonu elinden bırakmıyor. Okuyor. Gözlüğünü indiriyor. “Bu bir tanık beyanı” diyor. “Ölü bir tanığın.”', 'defteri_cekti'],
    ['zeynep', 'Şimdi asıl mesele. Şerh. Duruşma on üç kasımda, yani yarın değil öbür gün. Tayfun’un avukatı diyecek ki vasiyetin aslı yok, şerh hükümsüz. Aslı yoksa haklı.'],
    ['zeynep', 'Aslı varsa, ve yaşayan bir kız evlat varsa, bu ev satılamaz. Nokta. Ne Tayfun satar, ne bir mahkeme. Ama ikisi de lazım. Kâğıt ve kız. Biri olmadan öbürü havada kalır.']],
    ipucu: 'Zeynep’in bir saati var. Ona neyi sorduğun, mahkemeye neyi götürebileceğini belirleyecek.',
    choices: [
      { t: '“Şirket kaydının onaylı suretini alalım. Tekne ruhsatını da.”', to: 'h2a', set: 'kayit_onayli', guven: { sir: +1 } },
      { t: '“Feride. Annesi Leman’sa Feride’nin hakkı ne?”', to: 'h2a', set: 'feride_hakki', delil: 'sevim_kimligi', guven: { iz: +1 } },
      { t: '“Nermin yaşıyor. Gaiplik kararı nasıl düşer?”', to: 'h2a', set: 'gaiplik_sordu', guven: { iz: +1 } }] },

  h2a: { set: 'avukat_burosu', on: ['zeynep', 'kerem'], lines: [
    ['zeynep', 'Aferin. Kanıt kâğıtla olur. Ben de bunu seviyorum. Sicil müdürlüğüne öğlen giderim. Tekne ruhsatı için liman başkanlığı. Onaylı, mühürlü, imzalı. Bir hâkim mühür sever.', 'kayit_onayli'],
    [N, 'Zeynep telefonunu açıp birine mesaj atıyor. Sonra sana dönüyor. “Orhan Tekin’in teknesi geçen ay üç gece Kuzguncuk açıklarında motor arızası bildirmiş. Sahil güvenlik kaydı. Gece, saat bir ile üç arası. Arıza.” Gülümsüyor. “Ne tesadüf.”', 'kayit_onayli'],
    ['zeynep', 'Feride Hanım. Annesi Sevim. Sevim’in kaydı... dur.', 'feride_hakki'],
    [N, 'Zeynep bilgisayarında bir şeyler yazıyor. Ekranı size çeviriyor. Bir nüfus kaydının dökümü. Sevim. Baba adı boş. Ana adı boş. Doğum yeri boş. Kayıt tarihi: bin dokuz yüz yetmiş iki. Geç tescil. Mahkeme kararıyla. Yaşı tahminî: on yedi.', 'feride_hakki'],
    ['zeynep', 'Leman Sabuncuzade, bin dokuz yüz yetmiş birde kaybolmuş, on yedi yaşında. Bin dokuz yüz yetmiş ikide, on yedi yaşında, geçmişi olmayan bir Sevim doğuyor. Bunu bir hâkime anlatırsam güler. Sonra düşünür. Sonra gülmez.', 'feride_hakki'],
    ['zeynep', 'Feride Hanım Leman’ın kızıysa, Leman’ın payının mirasçısı. Ve senede göre bir kız evlat. Tayfun’un oturduğu bütün dal o zaman kırılır. Ama bir kan bağı lazım. Bir tanık. Bir şey.', 'feride_hakki'],
    ['zeynep', 'Gaiplik kararı. Kişi sağsa, mahkemeye başvurur, kendini gösterir, karar kalkar. Kolay. Kâğıt üstünde kolay. Bizzat. Bir hâkimin karşısında, gün ışığında, kimliğiyle.', 'gaiplik_sordu'],
    [N, 'Gün ışığında. Zeynep bu kelimeyi sıradan bir kelime gibi söylüyor. Senin için bu hafta bir duvar oldu o kelime.', 'gaiplik_sordu'],
    ['zeynep', 'Ne var? Hasta mı? Yatalak mı? Yurt dışında mı? Mahkeme evine gelebilir, istisnai durumda. Ama gelmesi için bir sebep lazım. “Gün ışığından korkuyor” yazabilir miyim dilekçeye? Yazarım. Ama bir doktor raporuyla.', 'gaiplik_sordu'],
    [N, 'Kerem bütün konuşma boyunca sessiz. Telefonunu masaya bırakmış. Tayfun’un mesajları ekranda açık. Zeynep bir göz atıyor, bir kaşını kaldırıyor, telefonu Kerem’e geri itiyor.'],
    ['zeynep', 'Bunları silmemişsin. Akıllılık mı, korkaklık mı, bilmiyorum. Ama işe yarar. Bir avukat silinmemiş mesajı sever.']],
    next: 'h3' },

  h3: { set: 'avukat_burosu', on: ['zeynep', 'kerem'], lines: [
    [N, 'Zeynep kalkıp pencereyi açıyor. Kadıköy’ün gürültüsü içeri doluyor; vapur düdükleri, bir satıcının bağırışı, bir otobüsün freni. Bir sigara yakmıyor. Yakmak istiyor gibi.'],
    ['zeynep', 'Kerem anlattı, bir hafta önce. Telefonda. Bir yalı, bir bekçi, bir piyano. Sesinden bir şey anlamıştım. Senden de bahsetti. Çok bahsetti.'],
    [N, 'Kerem kızarıyor. Zeynep bunu görüyor ve gülüyor. Kötü değil. Eski bir arkadaşın gülüşü. Bir sırrı bilip ifşa etmeyen.'],
    [N, 'Kerem’le kapının önünde konuşmuştunuz bir gece. Kıskançlığını söylemişti. Zeynep o geceyi de biliyor gibi; sana bakarken gözlerinde küçük, eğlenen bir pırıltı var.', 'kerem_disarida'],
    [N, 'Bir akşam üçünüz bir sofrada kestane soymuştunuz. Kerem Zeynep’e o akşamı anlatmış olmalı; Zeynep “Kestane” diyor, sebepsiz, ve Kerem ona bir kalem fırlatıyor.', 'kerem_sofra'],
    ['zeynep', 'Şimdi. Ben bu işi alırım. Ama müvekkil lazım. Kim? Kâğıtta bir isim yazmam gerek. Mahzendeki kadın mı, yan evdeki kadın mı, yoksa bu evin anahtarı cebinde olan sen mi?'],
    [N, 'Üç isim. Her biri başka bir kapıdan girer mahkemeye. Nermin kendi adıyla. Feride annesinin adıyla. Sen bekçinin sözleşmesiyle.'],
    ['kerem', 'Bekçilik sözleşmesinde bir madde var. Taşınmazın aleyhine bir durumu bildirme yükümlülüğü. Ben yazmıştım. Neden yazdığımı bilmiyordum. Şimdi biliyorum.', 'kerem_sozlesme'],
    [N, 'Zeynep kalemini bekliyor. Kâğıdın üstünde bir boşluk. Bir isim için.']],
    ipucu: 'Mahkemeye kimin adı girecek? O ad, bu davanın yüzü olacak. Ve o kişi, bu yüzü gün ışığında taşımak zorunda kalacak.',
    choices: [
      { t: '“Nermin. Kendi evi için kendi adıyla.”', to: 'h3a', set: 'vekil_nermin' },
      { t: '“Feride. Leman’ın kızı.”', to: 'h3a', set: 'vekil_feride', guven: { feride: +1 } },
      { t: '“Ben. Bekçi olarak. Kerem’in sözleşmesiyle.”', to: 'h3a', set: 'vekil_sen', guven: { kerem: +1 } }] },

  h3a: { set: 'avukat_burosu', on: ['zeynep', 'kerem'], lines: [
    ['zeynep', 'Nermin Sabuncuzade. Kâğıtta ölü bir kadın, kendi avukatını tutuyor. Hukuk fakültesinde böyle bir örnek okumadım. İmzasını nasıl alacağım?', 'vekil_nermin'],
    [N, 'Bir vekâletnameyi gün ışığına çıkmadan imzalamanın bir yolu var mı? Zeynep düşünüyor. “Noter evine gelir” diyor. “Gece gelmez ama. Akşamüstü. Güneş batarken.” Alacakaranlık. Bir pencere aralığı.', 'vekil_nermin'],
    ['zeynep', 'Feride Hanım. Annesinin adıyla. Bir kan bağı, bir tanık, bir belge. Tanık bulursanız ben gerisini hallederim. Bulamazsanız da hallederim, ama daha yavaş.', 'vekil_feride'],
    ['zeynep', 'Sen mi? Bekçi olarak? Bu çok yaratıcı. Hâkim güler. Ama sözleşmede o madde varsa, gülerken dinler. Kerem, sen bu maddeyi nereden buldun?', 'vekil_sen'],
    ['kerem', 'Kendim yazdım. Bir gece. Uyuyamadığım bir gece.', 'vekil_sen'],
    [N, 'Zeynep Kerem’e uzun uzun bakıyor. Sonra sana. Sonra kâğıda bir şey yazıyor. Bir dosya açıyor. Dosyanın kapağına büyük harflerle: SABUNCUZADE YALISI. Altına küçük harflerle: üçüncü basamak.'],
    ['zeynep', 'Bir şey daha. Mahkemeden önce o kâğıdı, o vasiyetin aslını bulun. Ya da Tayfun’dan önce. Hangisi önce gelirse. Bunu da biliyorsunuz, değil mi? O adam da arıyor.'],
    [N, 'Dışarıda Kerem merdivenden inerken duruyor. Basamaklar dar, eski. Üçüncü basamakta bir an bekliyor. Sonra basıp iniyor. Sana dönüp gülümsüyor; utanarak.'],
    ['kerem', 'Alışkanlık. Bir haftada bütün merdivenlerin üçüncü basamağı bana bir şey söylüyor. Annemin apartmanı dört kat. On altı tane üçüncü basamak. Hadi. Annem bekliyor. Seni görmek istiyor. Hazırlıklı ol.']],
    next: 'h4' },

  h4: { set: 'apartman', bolum: 'Üsküdar, öğle', on: ['nazan', 'kerem'], lines: [
    [N, 'Üsküdar’da, bir ara sokakta, dört katlı eski bir apartman. Asansör yok. Kerem her katta bekliyor, sen yetişesin diye. Dördüncü katta bir kapı açık. İçeriden bir radyo ve öksürük.'],
    [N, 'Nazan Hanım bir koltukta, battaniyeye sarılmış. Altmışlarının sonunda, kır saçlı, topuzlu. Yanında bir oksijen makinesi, ince bir hortum burnunda. Gözleri ise canlı, keskin, alaycı.'],
    ['nazan', 'Bu mu? Bir haftadır telefonda adını söyleyip söyleyip kızaran oğlumun bekçisi bu mu? Gel bakayım. Yakına gel. Gözlerim iyi görmez, ama iyi görürüm.'],
    [N, 'Yakına gidiyorsun. Nazan Hanım seni baştan aşağı süzüyor. Sonra Kerem’e dönüyor.'],
    ['nazan', 'Fena değil. Ayakkabıları temiz. Bir yalıda bir hafta kalmış, ayakkabıları temiz. Demek ki ayağını yere sağlam basıyor. Kerem, çay koy. Bardağı ısıt. Soğuk bardağa çay koyan adamı ben büyütmedim.'],
    [N, 'Kerem mutfağa koşuyor. Nazan Hanım sana yanındaki sandalyeyi gösteriyor. Oturuyorsun. Pencereden Üsküdar’ın çatıları, bir cami kubbesi, bir dilim deniz.'],
    ['nazan', 'Bir adam geldi geçen hafta. Pahalı paltolu. Çakmağıyla oynayan. Kerem’in patronuymuş. Bana bir kâğıt getirdi. Bir dairenin kaporası. Deniz manzaralı. “Oğlunuzun hediyesi” dedi. “Satıştan sonra.”'],
    ['nazan', 'Ben de dedim ki: oğlum bana hediye alacaksa kendi elleriyle alır, sizin çakmağınızla değil. Bir de ben denizi sevmem. Denize bakan evde insan hep birini bekler. Ben kimseyi beklemek istemem.'],
    [N, 'Duvarda Kerem’in çocukluk fotoğrafları. Bir tanesinde yedi sekiz yaşında, elinde bir el feneri, bir çadırın önünde. Feneri kameraya tutmuş, gözlerini kısmış. Işık tutmak, demişti. Benim yeteneğim.'],
    [N, 'Kerem mutfaktan iki bardakla dönüyor. Annesinin son cümlesini duymuş. Bardakları bırakırken eli titriyor.'],
    ['kerem', 'Anne. Sen bana söylemedin. Tayfun Bey gelmiş, sen bana söylemedin.'],
    ['nazan', 'Söyleseydim ne yapacaktın? Satışı bırakacak mıydın? Bırakmayacaktın. Bırakmanı ben istemezdim de. Ama o adamın kâğıdını yırttım. Bunu bil yeter.'],
    [N, 'Nazan Hanım çayını alıyor. Bir yudum. Bir kaşını kaldırıyor. “Bardak ısınmış” diyor. “Aferin.” Kerem’in yüzünde bir gülümseme, otuz yılın gülümsemesi.'],
    ['nazan', 'Şimdi anlat bakalım. O yalı. Hangi yalı? Kerem söylemiyor, “iş sırrı” diyor. Bana iş sırrı. Ben bu çocuğun altını değiştirdim.']],
    ipucu: 'Nazan Hanım her şeyi bilmek istiyor ve her şeyi anlayacak kadar akıllı. Ona ne anlatırsan, o da sana bir şey anlatacak.',
    choices: [
      { t: 'Her şeyi anlat. Yalıyı, Nermin’i, Tayfun’u.', to: 'h4a', set: 'nazana_anlatti', guven: { kerem: +1 } },
      { t: '“Kuzguncuk’ta bir Sevim Hanım tanıdınız mı? Kerem Çengelköy’den bir tatlı anlattı.”', to: 'h4a', set: 'nazan_tanik', guven: { iz: +1 } },
      { t: '“Feride diye bir komşu var. Annesi Sevim Hanım’mış. Çengelköylü.”', to: 'h4a', set: 'nazana_feride', guven: { feride: +1 } }] },

  h4a: { set: 'apartman', on: ['nazan', 'kerem'], lines: [
    [N, 'Anlatıyorsun. Nazan Hanım hiç sözünü kesmiyor. Yalnızca bir yerde, mahzen dediğinde, oksijen hortumunu burnundan alıp bir nefes çekiyor, sonra geri takıyor.', 'nazana_anlatti'],
    ['nazan', 'Otuz yıl. Bir mahzende. Ben otuz yıldır bu apartmanda dört kat çıkıp iniyorum, şikâyet ediyorum. Ayıp bana.', 'nazana_anlatti'],
    ['nazan', 'Kerem. Bu adamın kâğıdını yırttım dedim ya. Şimdi bir şey daha yapacaksın. O kadının evini satmayacaksın. Komisyon falan. Ben denizi sevmem zaten.', 'nazana_anlatti'],
    [N, 'Kerem annesine bakıyor. Sonra sana. Bir şey diyecek. Diyemiyor. Annesinin elini tutuyor. Nazan Hanım elini çekmiyor ama “Bırak, terliyor” diyor.', 'nazana_anlatti'],
    [N, 'Nazan Hanım bir an susuyor. Bardağı bırakıyor. Pencereden denize bakıyor. Sevmediği denize.'],
    ['nazan', 'Sevim. Sevim mi dedin? Çengelköy. Yetmiş dokuz. Ben yeni gelin. Kocam balıkçıydı. Rıza’nın arkadaşı. Sevim Rıza’nın karısı. Benden on yaş büyük. Bana o tatlıyı o öğretti. Elinde hep kırmızı bir kurdele.'],
    ['nazan', 'Bir gece. Fırtına. Kocalarımız denizde. İkimiz benim mutfakta oturuyoruz, sabaha kadar. Korkuyoruz. Sevim bana bir şey söyledi. Bir kere. Sonra hiç söylemedi.'],
    ['nazan', '“Bir zamanlar bir yalıda Leman diye bir kız vardı” dedi. “O bendim.” Sonra güldü. Burnu kırıştı. “Şaka” dedi. Ama şaka değildi. Ben anladım. Kimseye söylemedim. Kırk yedi yıl.'],
    [N, 'Odada yalnızca oksijen makinesinin sesi. Bir nefes. Bir nefes daha. Kerem ayakta, kıpırdamıyor.'],
    ['nazan', 'Bunu bir hâkime söylerim. İsterseniz. Dört kat inerim, söylerim. Kerem beni taşır.', 'nazan_tanik'],
    ['nazan', 'Kızı mı var? Feride? Sevim’in kızı? Ben onu bebekken gördüm, bir kere, Kuzguncuk’ta. Sonra hiç. Kerem, ben o kızı görmek istiyorum. Kerem, beni oraya götür.', 'nazana_feride'],
    [N, 'Nazan Hanım ağlıyor. Sessiz, kuru. Gözyaşları oksijen hortumunun üstünden süzülüyor. Kerem mendil uzatıyor; annesi almıyor, kolunun yeniyle siliyor.', 'nazana_feride'],
    [N, 'Kapıdan çıkarken Nazan Hanım seni çağırıyor. Yakına gel diyor. Kulağına fısıldıyor.'],
    ['nazan', 'Oğlum karanlıktan korkar. Ama senin için ışık tutar. Bunu bil. Kötüye kullanma.']],
    next: 'h4b' },

  h4b: { set: 'apartman', on: ['nazan', 'kerem'], lines: [
    [N, 'Kapıdan tam çıkacakken Nazan Hanım bir el işaretiyle seni geri çağırıyor. Kerem’e “Şu dolabın üstündeki kutuyu indir” diyor. Kerem sandalyeye çıkıyor, sallanıyor, kutuyu indiriyor.'],
    [N, 'Bir ayakkabı kutusu. İçinde fotoğraflar. Nazan Hanım hortumu burnundan çıkarıp gözlüğünü takıyor. Fotoğrafları tek tek, bir iskambil destesi gibi, kucağında karıştırıyor.'],
    ['nazan', 'Kerem’in sünneti. Kerem’in ilk okulu. Kerem’in babası, rahmetli, bir lüferle. Lüfer babasından büyük. Ha, işte.'],
    [N, 'Bir fotoğraf uzatıyor. Renkleri solmuş, yetmişlerin turuncusu. Bir mutfak. Bir masa. Masanın başında iki genç kadın. Biri Nazan, yirmilerinde, gülüyor. Öbürü uzun boylu, kısa saçlı, elinde bir tepsi tatlı. Bileğinde kırmızı bir kurdele.'],
    [N, 'Kadın gülüyor. Burnu kırışıyor. Gözleri kameraya değil, pencereye, pencerenin ardındaki denize bakıyor.'],
    ['nazan', 'Sevim. Yetmiş dokuz. O tatlıyı ilk yaptığı gün. Kocam çekti. Ben bunu hep sakladım. Neden sakladım bilmiyordum. Şimdi biliyorum. Al. Kızına götür.'],
    [N, 'Fotoğraf avucunda. Bir hırsızın Feride’nin evinden götürdüğü bütün fotoğrafların yerine, Üsküdar’da, dört katlı bir apartmanda, bir ayakkabı kutusundan çıkan tek bir fotoğraf.'],
    [N, 'Arkasına bakıyorsun. Kurşun kalemle, Nazan Hanım’ın yazısıyla: “Sevim abla. Fırtınalı gecenin sabahı.”'],
    ['kerem', 'Anne. Bunu ben hiç görmedim.'],
    ['nazan', 'Sen hiç sormadın. Bu evde herkes soru sormayı bilmiyor sanırdım. Meğer bütün İstanbul öyleymiş.'],
    [N, 'Kerem annesinin elini öpüyor. Nazan Hanım elini çekiyor, “Git hadi, yemek yapacağım, akşam gelirsin götürürsün” diyor. Oksijen hortumunu burnuna takıyor. Kapı kapanırken radyonun sesini açıyor.'],
    [N, 'Merdivenlerden inerken Kerem her üçüncü basamakta bir an duruyor. On altı kez. Sen de duruyorsun. Gülmüyorsunuz. Bir şey öğrenmiş iki insan gibi, bir apartmanın merdivenini iniyorsunuz.']],
    next: 'h5' },

  h5: { set: 'yali', bolum: 'İkindi', on: ['salih', 'nermin'], lines: [
    [N, 'İkindi. Kerem Salih’i hastaneden getiriyor. Salih arabadan inerken kimsenin yardımını kabul etmiyor. Sonra bahçe kapısında duruyor, kapının pervazına tutunup yalıya bakıyor.'],
    ['salih', 'İki gün. Kırk yılda bu bahçeden iki gün ayrı kaldım. Gül ağacı ne yaptı? Budandı mı? Budanmadı. Biliyorum. Bakmadan biliyorum.'],
    [N, 'Doktor merdiven yok demişti. Salih kulübesine gidiyor. Kulübede merdiven yok. İyi. Ama kulübenin kapısında durup mahzen kapısına bakıyor. Merdiven orada.'],
    [N, 'Tepsiyi her sabah indirdin. Söz verdiğin gibi. Salih bunu biliyor; Nermin hastaneye telefonla havayı söylemiş, senin yazdıklarını. “Bulutlu. Lodos geliyor.” Salih tekrar ediyor, gülümsüyor.', 'tepsi_sozu'],
    [N, 'Salih kulübesinin önünde duruyor. Kapının yanında bir taş, üstünde eski bir teneke. İçinde bir avuç kurumuş lavanta. Salih tenekeyi alıp kokluyor. Sonra sana bakıyor.'],
    ['salih', 'İki gün yoktum. Bu bahçe beni beklemedi. Gül açmaya başlamış. Ben yokken. Bekleyen gül, ama beni beklememiş. Garip. Kıskanıyorum.'],
    [N, 'Salih’e Feride’nin kim olduğunu söylemiştin. Bahçe duvarının üstünde Feride’yi görünce Salih şapkasını çıkarıyor. Bir hanıma selam verir gibi. Bir küçük hanıma.', 'saliha_feride'],
    [N, 'Kerem Salih’in ilaçlarını kulübeye taşıyor. Üç kutu, bir şurup, bir de doktorun yazdığı uzun bir liste. Salih listeyi alıp okumadan katlıyor, gömleğinin cebine, kalbinin üstüne koyuyor. Otuz yıldır kâğıtları oraya koyuyor.'],
    [N, 'Güneş batmaya yakın. Bahçe turuncu. Gül ağacının gölgesi uzamış, kayıkhanenin kapısına kadar varıyor.'],
    [N, 'Kayıkhanenin kapısında Nermin. Gölgenin içinde. Gülün gölgesi onun ayaklarına değiyor. Güneş henüz batmadı. Ama Nermin geri çekilmiyor.'],
    ['nermin', 'Bir hafta, demiştim. Bugün beşinci gün. Alacakaranlık. Annem derdi ki alacakaranlık ne gündür ne gecedir. Kimseye ait değildir. Belki bana da ait değildir. O yüzden belki çıkabilirim.'],
    [N, 'Bileğindeki söz düğümü. Nermin’in bileğinde de. Beşinci gün.', 'nermine_soz'],
    [N, 'Bir gece denize çıkmıştınız. Nermin bütün pencerelere bakmıştı. Şimdi bir pencereye değil, bir gökyüzüne bakmak istiyor. Turuncu bir gökyüzüne.', 'nermin_kayik'],
    [N, 'Salih kulübesinin kapısında. Nefesini tutuyor. Feride duvarın üstünde. Nefesini tutuyor. Herkes Nermin’in ayağına bakıyor.']],
    ipucu: 'Nermin gölgenin ucunda. Elini tutarsan bir dayanak, onu kendine bırakırsan bir cesaret, bir şarkı çaldırırsan bir hatıra olursun.',
    choices: [
      { t: 'Yanına git. Elini tut. Gül ağacına kadar birlikte yürü.', to: 'h5a', set: 'alacakaranlik', guven: { salih: +1 } },
      { t: 'Kımıldama. Onu kendi başına bırak.', to: 'h5a', set: 'kendi_basina', guven: { iz: +1 } },
      { t: 'Feride’ye işaret et: salonun penceresini aç, şarkıyı çal.', to: 'h5a', set: 'sarki_calindi', guven: { feride: +1 } }] },

  h5a: { set: 'bahce', bolum: 'Alacakaranlık', mood: 'safak', on: ['nermin', 'salih', 'feride'], lines: [
    [N, 'Elini uzatıyorsun. Nermin bir an bakıyor. Elinin üstündeki kırmızı ipe. Sonra elini elinin içine koyuyor. Eli soğuk, nasırlı, kök boyasından kızarmış parmak uçları.', 'alacakaranlik'],
    [N, 'Bir adım. Gölgeden çıkıyor. Turuncu ışık ayaklarına, sonra dizlerine, sonra yüzüne vuruyor. Gözlerini kısıyor. Elin elinde sıkılıyor. Ama yürüyor.', 'alacakaranlik'],
    [N, 'Kımıldamıyorsun. Nermin sana bakıyor. Bir yardım bekliyor. Gelmiyor. Gözlerini kapatıyor. Bir adım atıyor. Gözleri kapalı, gölgeden çıkıyor.', 'kendi_basina'],
    [N, 'Işığın yüzüne değdiğini gözleri kapalıyken anlıyor. Yanakları ısınıyor. Gözlerini açmıyor. Bir adım daha. Bir daha. Gülün dibine kadar, gözleri kapalı, ezbere.', 'kendi_basina'],
    [N, 'Feride duvardan inip salona koşuyor. Pencereyi açıyor. Piyanonun kapağı kalkıyor. Bir şarkı. Basit, eski, çocukça. Bir çocuğun öğreneceği türden.', 'sarki_calindi'],
    [N, 'Nermin şarkının ilk notasında donuyor. İkincisinde gözleri doluyor. Üçüncüsünde gölgeden çıkıyor. Şarkının içinden yürür gibi. Şarkı onu ışığa taşır gibi.', 'sarki_calindi'],
    [N, 'Şarkının son notasına gelince Feride duruyor. Son nota o tuş. Sessiz tuş. Feride basıyor. Ses yok. Nermin gülün dibinde, gülümsüyor. “Hep öyle biter” diyor.', 'sarki_calindi'],
    [N, 'Gül ağacının önünde. Alacakaranlıkta. Güneş Boğaz’ın öbür yakasının tepelerinin ardına iniyor. Son ışık. Nermin’in yüzü turuncu, sonra pembe, sonra mor.'],
    [N, 'Ağaçta tek bir gonca. Kıpkırmızı. Nermin ona bakıyor. Gonca bu akşam bir parmak açılmış. Bir yaprağının ucu dışarı kıvrılmış.'],
    ['nermin', 'Bekleyen gül. Açıyor. Kasımda. Kimse beklemezken.'],
    [N, 'Salih kulübesinin kapısında. Elini ağzına bastırmış. Otuz yıldır her şafakta onun kaçışını izleyen adam, bir akşam onun gelişini izliyor.'],
    [N, 'Güneş battı. Nermin geri dönmüyor. Gecenin ilk dakikalarını gülün dibinde, yukarı bakarak geçiriyor. Hiç bakmadığı yukarıya. Bir yıldız. Sonra bir tane daha.'],
    ['nermin', 'Yarın bir adım daha. Söz düğümüm çözülmedi. Daha iki gün var.']],
    next: 'h6' },

  h6: { set: 'yali', bolum: 'Akşam', mood: 'gergin', on: ['orhan'], lines: [
    [N, 'Akşam yemeğinden önce kapı çalıyor. Orhan. Elinde bir dosya, kolunun altında bir lazer ölçer. Yüzünde gülümseme. Ama gülümseme bu akşam ince, gergin, kenarlarından çatlak.'],
    ['orhan', 'Rahatsız etmeyeyim. Teslim listesi. Tayfun Bey istedi. On beşinde teslim; her şeyin yerinde olduğunu kontrol etmem lazım. Avizeler, piyano, pencereler. Envanter.'],
    [N, 'Piyano. İlk söylediği şeylerden biri. Bir listeye, avizelerle pencerelerin arasına sıkıştırılmış.'],
    [N, 'Ayaklarına bakıyorsun. Lacivert güverte ayakkabıları. Yine. Kenarlarında taze tuz. Akşamüstü teknesiyle gelmiş. Ya da bir önceki gecenin tuzu.'],
    [N, 'Basamaktaki izi fotoğraflamıştın ilk sabah. Telefonun cebinde. Ölçüsü, deseni.', 'izi_cekti'],
    [N, 'Merdivenin tozundaki izlerde ökçenin önünde bir çentik vardı. Bir çiviye mi basmış, bir taşa mı.', 'izleri_aradi'],
    [N, 'Yokuşta ayakkabısının ökçesinden bir mavi tebeşir kırıntısı almıştın. Cebinde, zarfın içinde.', 'tabani_gordu'],
    [N, 'Basamaktan kazıdığın mavi tebeşir. Zarfta. Orhan’ın kartvizitinin yanında.', 'tebesir_aldi'],
    ['orhan', 'Piyanoya bir bakayım. Eski bir alet. Değerli. Tayfun Bey satmayı düşünüyor, ayrıca. Bir koleksiyoncu var. Tuşları, çekiçleri, iç mekanizması. Hepsini not etmem lazım.'],
    [N, 'Piyanonun kapağına uzanıyor. Feride piyanonun yanında. Bir adım atıp kapağın üstüne elini koyuyor. Orhan’ın eli havada kalıyor.'],
    ['feride', 'Piyanoyu ben kontrol ederim. Ben çalıyorum. Ne eksik ne fazla. Listenize “tamam” yazın.', 'feride_yalida'],
    ['feride', 'Piyano yerinde. Listenize yazın. Kapağını açmadan da görebilirsiniz.', '!feride_yalida']],
    ipucu: 'Orhan bir listeyle geldi ve bir şeyi arıyor. Sen de bir şeyi arıyorsun. Ayakkabısı, eli, ya da yalnızca kapı.',
    choices: [
      { t: 'Bahçede, çamurda, onun izinin yanına telefonundaki izi koy.', to: 'h6a', set: 'ayakkabi_karsilasti', delil: 'ayakkabi', guven: { sir: +1 } },
      { t: '“Listeyi siz yazın, ben imzalayayım. Başlığı da büyük harfle lütfen.”', to: 'h6a', set: 'yazdirdi', guven: { sir: +1 } },
      { t: 'Kapıyı göster: “Salih Usta yeni geldi. Bu akşam olmaz. Teslim on beşinde.”', to: 'h6a', set: 'orhani_kovdu8', guven: { salih: +1 } }] },

  h6a: { set: 'yali', mood: 'gergin', on: ['orhan'], lines: [
    [N, 'Orhan’ı bahçeye, pencerelerin ölçüsüne çağırıyorsun. Gül ağacının dibindeki ıslak toprağa basıyor. Sen arkasından, telefonunu çıkarıyorsun.', 'ayakkabi_karsilasti'],
    [N, 'Toprağın üstünde Orhan’ın izi. Yanına ekranı tutuyorsun. Basamaktaki iz. Balık kılçığı desen. Aynı genişlik. Aynı uzunluk. Ve ökçenin hemen önünde, ikisinde de, aynı küçük çentik.', 'ayakkabi_karsilasti'],
    [N, 'Bir ayakkabının deseni binlerce ayakkabıda olabilir. Bir çentik bir ayakkabıda olur. Bu ayakkabı ilk sabah üçüncü basamağa bastı. Bu ayakkabı sarnıcın merdivenini indi.', 'ayakkabi_karsilasti'],
    [N, 'Orhan dönüyor. Telefonu görüyor. Ekranı görmüyor. Gülümsüyor. “Manzara mı çekiyorsunuz?” Manzara, diyorsun. Toprağın manzarası.', 'ayakkabi_karsilasti'],
    [N, 'Orhan listeyi masaya koyup kalemini çıkarıyor. Kulağının arkasındaki kalem değil; cebinden ince uçlu, siyah bir kalem. Başlığı yazıyor. Büyük harflerle. Hiç düşünmeden.', 'yazdirdi'],
    [N, '“TESLİM TUTANAĞI.” Harfler köşeli, eşit aralıklı, bir cetvelle çizilmiş gibi. T’nin şapkası sağa hafifçe uzun. R’nin ayağı düz. Tehdit notundaki R. Kutudaki “GERİ ALIR”ın R’si.', 'yazdirdi'],
    [N, 'Kâğıdı alıp imzalıyorsun. Orhan’ın el yazısı artık senin cebinde. Bir mimarın el yazısı. Mesleği yüzünden değiştiremeyeceği bir yazı.', 'yazdirdi'],
    [N, 'Kapıyı açıp gösteriyorsun. Orhan bir an duruyor. Listeyi göğsüne bastırıyor, ilk gün Kerem’in dosyasını bastırdığı gibi. Sonra gidiyor. Bahçe yolunda bir kez dönüp piyanoya, pencereden, bakıyor.', 'orhani_kovdu8'],
    [N, 'Salih kulübesinin kapısında, Orhan’ın gidişini izliyor. Orhan bahçe kapısından çıkınca Salih kulübeden bir sandalye getirip piyanonun göründüğü pencerenin önüne, bahçeye koyuyor. Oturuyor. Bu gece de nöbet.', 'orhani_kovdu8'],
    [N, 'Orhan gittikten sonra Feride piyanonun kapağını açıyor. Sessiz tuşa bakıyor. Çekiç yerinde. Tel yerinde. Pirinç levha yerinde. Şimdilik.'],
    [N, 'Feride’ye Nazan Hanım’ın fotoğrafını uzatıyorsun. Feride alıyor. Bakıyor. Yetmişlerin turuncusunda annesi, bir tepsi tatlıyla, gülüyor. Feride fotoğrafı göğsüne bastırıyor. Hiçbir şey söylemiyor. Bir şey söylemesine gerek yok.'],
    ['feride', 'Bir tane. Hepsini aldılar, biri kaldı. Bir komşunun ayakkabı kutusunda. Annem bunu bilseydi güler miydi? Gülerdi. Burnu kırışırdı.'],
    ['feride', 'Piyanoyu satmayı düşünüyormuş. Bir koleksiyoncuya. Taşıyıcılar gelir, kaldırır, götürür. Annemin kâğıdı bir kamyonun içinde, bir depoya. Bir daha kimse bulamaz.']],
    next: 'h6b' },

  h6b: { set: 'bahce', bolum: 'Kulübe', mood: 'gece', on: ['salih'], lines: [
    [N, 'Yemekten önce kulübeye uğruyorsun. Salih sedirde, sırtı duvara dayalı. Soba yanıyor. Kasım 1996 takvimi duvarda. Ama bu akşam takvimin önünde bir şey değişmiş: yaprağın köşesi kıvrılmış. Salih koparmaya kalkmış, koparamamış.'],
    ['salih', 'Kutuya baktın mı? Hastaneden gelince ilk iş baktım. En eski kâğıt yok. “Bir hafta, dedin. Bugün sekizinci gün.” Otuz yıl o kâğıt orada durdu. Ben ona hiç cevap yazamadım.'],
    ['salih', 'Şimdi bir yabancının cebinde. Neye yarar ona? Hiçbir şeye. Ama bana yarardı. Bir gün cevap yazacaktım. “Bugün on bin dokuz yüz otuz beşinci gün. Hâlâ buradayım.”'],
    [N, 'Salih gülüyor. Sesi kısık. Gülüşü öksürüğe dönüyor. Bir bardak su uzatıyorsun. İçiyor. Bardağı bırakırken elin elinin üstünde bir an kalıyor.'],
    ['salih', 'Bir şey diyeceğim. On beşinde ne olursa olsun, kayık hazır olmalı. Babam derdi ki bir kızı kurtarmanın iki yolu var: kapıyı açmak ya da kayığı hazırlamak. İkisini birden yapan, kızı kendi seçimine bırakır.'],
    ['salih', 'Yarın lodos var. Lodosta kayık hazırlanmaz. Bu gece hazırlamak lazım. Benim kalbim izin vermez. Senin ellerin verir. Hazırlayayım mı diyorsun? Yoksa kimse kaçmayacak mı?'],
    [N, 'Kayık. Bir kaçış. Bir haftadır her şey ya bir kapıya ya bir kayığa çıkıyor. Kapı açılırsa Nermin gün ışığına çıkar. Kayık çözülürse Nermin merdivensiz bir eve gider.']],
    ipucu: 'Salih bir kayığı hazırlamak istiyor. Evet dersen bir kapı açık kalır, hayır dersen bir kapı kapanır, Nermin’e bırakırsan kapıyı o seçer.',
    choices: [
      { t: '“Hazırlayalım. Ben çekerim halatı, sen söyle.”', to: 'h6c', set: 'kayik_hazir', guven: { salih: +1 } },
      { t: '“Kimse kaçmayacak, Salih Usta. Bu sefer kapı açılacak.”', to: 'h6c', set: 'kacis_yok', guven: { iz: +1 } },
      { t: '“Nermin karar versin. Kayığı da kapıyı da o seçsin.”', to: 'h6c', set: 'nermin_karar' }] },

  h6c: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Kayıkhanede, fener ışığında, Salih’in sözleriyle çalışıyorsun. Küreklerin sapını yağla. Halatı ikiye katla. Kıçtaki battaniyeyi muşambaya sar. Salih kayıkhanenin kapısında bir taburede oturup tarif ediyor.', 'kayik_hazir'],
    ['salih', 'Babam bunu yetmiş birde yaptı. Bir gece. Tek başına. Ben bunu bir gece, bir yabancıya yaptırıyorum. Babam görse kızardı. Sonra gülerdi.', 'kayik_hazir'],
    [N, 'Salih başını uzun süre iki yana sallıyor. Kızmıyor. Hayret ediyor. Sonra gözleri doluyor.', 'kacis_yok'],
    ['salih', 'Kapı açılacak. Otuz yıldır bunu bir kere bile sesli söylemedim. Kimse de söylemedi. Söyleyen ilk sen oldun. Söyleyen ilk sen olsun.', 'kacis_yok'],
    [N, 'Salih başını sallıyor. Yavaşça. Otuz yılın ağırlığıyla.', 'nermin_karar'],
    ['salih', 'Haklısın. Otuz yıl ben karar verdim sanıyordum. Tepsi, kâğıt, hava. Meğer hep o karar vermiş. Ben yalnızca tutmuşum. Kayığı da kapıyı da o seçsin. Ben ikisinin yanında dururum.', 'nermin_karar'],
    [N, 'Kulübeden çıkarken Salih seni çağırıyor. Elinde, sobanın üstündeki rafta duran bir şey. Eski, pirinç, cebe sığacak kadar küçük bir fener.'],
    ['salih', 'Babamın. Yetmiş birde o gece bunu tutmuş. Feride Hanım’ın sekiz yaşında gördüğü fener bu. Ben tuttum o gece. Babamınkini. Sende dursun. On beşine kadar. Sonra kime vereceğini sen bilirsin.']],
    next: 'h7' },

  h7: { set: 'yali', bolum: 'Gece', mood: 'gece', on: ['feride', 'kerem'], lines: [
    [N, 'Gece. Kerem geri geliyor. Annesini yatırmış, bir tencere yemek getirmiş. Nazan Hanım yapmış; oksijen hortumuyla, kalkıp kalkıp oturarak. Kapağında bir not: “Soğuk tabağa koymayın.”'],
    [N, 'Salonun lambası, mutfağın lambası, terasın lambası. Bu gece bütün lambalar yanık. Kerem girer girmez fark ediyor ve rahat bir nefes veriyor. Karanlıktan korkan biri için aydınlık bir ev bir armağan.'],
    [N, 'Feride mutfakta. Kerem tencereyi uzatınca bir an duraksıyor. Sonra gülümsüyor. Gerçek bir gülümseme. Burnu kırışıyor.'],
    ['feride', 'Annen mi yaptı? Annemin komşusu? Bu tencerenin içinde annemin tarifi mi var?'],
    ['kerem', 'Bilmiyorum. Belki. Annem bir haftadır hiç bu kadar uzun konuşmadı. Bana senden bahsetti, Feride. Bebekken seni görmüş. Bir kere. Sen ağlıyormuşsun. Annen seni susturmak için bir şarkı söylüyormuş.', 'nazana_feride'],
    [N, 'Salon. Masada üç tabak. Salih kulübesinde, doktorun yasağıyla; Nermin mahzende, tepsisiyle. Ama üç tabak var. Sen, Feride, Kerem.'],
    [N, 'Feride bir haftadır sana yakın. Kerem bir haftadır sana yakın. Bu gece ikisi aynı masada, aynı tencereden yiyor. Bir ara göz göze geliyorlar. İkisi de gülümsüyor. İkisi de sana bakıyor.'],
    [N, 'Feride’ye sarılmıştın, bir öğleden sonra, annesinin kutularının arasında. Feride bunu hatırlıyor. Masada elini senin elinin yanına koyuyor. Bilerek.', 'feride_sarildi'],
    [N, 'Kerem’e dün gece bir iş vermiştin. Kerem bugün o işi bitirdi. Şimdi yemek yerken sana bakıyor; bir öğretmenine bakan öğrencinin gururuyla.', 'kerem_gorev'],
    [N, 'Kerem’i dün gece affetmiştin. Kerem bu akşam o affın ağırlığını taşıyor; tabağını iki kez doldurup, sana iki kez daha ekmek uzatıyor.', 'kerem_affedildi'],
    [N, 'Yemek bitiyor. Feride terasın kapısına doğru bakıyor. Kerem piyanonun taburesine. İkisi de sana bakmıyor. İkisi de seni bekliyor.']],
    ipucu: 'Bu gece iki kişi aynı odada seni bekliyor. Birinin yanına gidersen, öteki bunu görecek. Üçünüz kalırsanız, kimse bir şey kazanmaz ama kimse bir şey kaybetmez.',
    choices: [
      { t: 'Feride’yle terasa çık.', to: 'h7a', set: 'feride_teras', guven: { feride: +1 } },
      { t: 'Kerem’in yanına, piyano taburesine otur.', to: 'h7a', set: 'kerem_piyano', guven: { kerem: +1 } },
      { t: 'Bulaşığa geç: “Üçümüz yıkarız.”', to: 'h7a', set: 'uclu_sofra' }] },

  h7a: { set: 'yali', mood: 'gece', on: ['feride', 'kerem'], lines: [
    [N, 'Teras soğuk. Boğaz karanlık, karşı kıyı ışıl ışıl. Feride paltosunu sırtına atmış, korkuluğa yaslanmış. Sen yanında.', 'feride_teras'],
    ['feride', 'Bir haftada bir annem, bir kuzenim, bir halam, bir hırsızım, bir de sen oldun. Hangisinden başlayacağımı bilmiyorum.', 'feride_teras'],
    [N, 'Feride başını omzuna yaslıyor. Sonra kaldırıyor. Yüzüne bakıyor. Yakın. Çok yakın. Nefesi buhar olup ikinizin arasında asılı kalıyor.', 'feride_teras'],
    ['feride', 'Annem hiç kimseyi öpmedi. Babamı bile, önümde. Ben de öyle büyüdüm sanırdım. Değilmişim.', 'feride_teras'],
    [N, 'Alnını alnına dayıyor. Bir süre öyle. Sonra geri çekiliyor. Gülüyor. Burnu kırışıyor. İçeride Kerem bulaşıkları yıkıyor; tabak sesi biraz fazla yüksek.', 'feride_teras'],
    [N, 'Piyanonun taburesi iki kişilik değil. Bir haftadır değil. Kerem kenara kayıyor, sana yer açıyor. Omuzlarınız değiyor.', 'kerem_piyano'],
    ['kerem', 'Bir şey çalayım mı? Çalamam. Hiç çalamam. Annem ders aldırdı, iki ay. Öğretmen bıraktı. “Bu çocuğun elleri başka işe” dedi. Ne işe, söylemedi.', 'kerem_piyano'],
    [N, 'Kerem tek parmağıyla bir tuşa basıyor. Bir nota. Sonra bir tane daha. Bir melodi değil. Ama iki notanın arasında bir şey. Sana bakıyor. Bir nota daha. Bu sefer elinin üstünde senin elin.', 'kerem_piyano'],
    ['kerem', 'Karanlıktan korkuyorum, söylemiştim. Ama bu hafta karanlığa her girişimde sen öndeydin. Bir de... galiba artık o kadar korkmuyorum. Bu da senin suçun.', 'kerem_piyano'],
    [N, 'Terasın kapısında bir gölge. Feride. Bir an bakıyor, sonra mutfağa dönüyor. Bir bardağı biraz fazla sert bırakıyor.', 'kerem_piyano'],
    [N, 'Üçünüz lavabonun başındasınız. Kerem yıkıyor, Feride duruluyor, sen kuruluyorsun. Kerem bir tabağı düşürüyor; kırılmıyor. Feride gülüyor. Kerem gülüyor. Bir haftadır bu evde bu kadar gülen olmamıştı.', 'uclu_sofra'],
    ['feride', 'Annem derdi ki bulaşık yıkayan iki insan kavga etmez. Üç insan hiç etmez.', 'uclu_sofra'],
    ['kerem', 'Benim annem de derdi ki bulaşığı kim yıkarsa yemeği o seçer. Yarın yemeği ben seçiyorum.', 'uclu_sofra'],
    [N, 'Saat on bire geliyor. Yarın on üç kasım. Duruşma. Öbür gün on dört kasım. Elli beş yıl. Otuz yıl. Hepsi aynı gece.']],
    next: 'h8' },

  h8: { set: 'bahce', bolum: 'Gece yarısına doğru', mood: 'gece', on: ['feride', 'kerem', 'salih'], lines: [
    [N, 'Bahçede Salih’in sandalyesi. Salih uyuyakalmış, battaniyesi omzundan kaymış. Şapkası dizinde. Piyanonun penceresine dönük.'],
    [N, 'Feride ile Kerem bir adım arayla duruyor, ikisi de soğuktan ellerini ceplerine sokmuş. Bir ara Kerem Feride’ye bir şey söylüyor, Feride gülüyor. Ne dediğini duymuyorsun. İkisinin aynı anda sana bakması, ne dediğini söylüyor.'],
    [N, 'Battaniyesini düzeltiyorsun. Salih uyanmıyor. Ama eli şapkasının kenarını sıkıyor, bırakıyor. Rüyasında bir tepsi taşıyor belki.'],
    [N, 'Feride bahçe duvarının yanında. Evine bakıyor. Evine dönmek istemiyor. Kerem arabasının yanında. Arabasına binmek istemiyor.'],
    [N, 'Gece yarısına on dakika. Nermin bu gece tezgâhın başında olacak. Gerçek vuruşlar. Sonra tel. Sonra nota. Feride’nin yarım bıraktığı şarkının son notası, aşağıdan çalınacak.'],
    [N, 'Nermin alacakaranlıkta gülün dibine kadar yürümüştü. Bu gece onun sesini dinlemek başka. Bir adım atmış birinin sesi.', 'alacakaranlik'],
    [N, 'Nermin gözleri kapalı gülün dibine yürümüştü. Bu gece belki gözleri kapalı vuracak. Sen yalnızca dinleyeceksin.', 'kendi_basina'],
    [N, 'Feride şarkıyı çalmıştı. Son nota ses vermemişti. Bu gece o nota aşağıdan gelecek. Bir şarkı iki kattan, iki kuzenin elinden tamamlanacak.', 'sarki_calindi'],
    [N, 'Terasta alnı alnındaydı bir saat önce. Feride şimdi duvarın yanından sana bakıyor; bakışında o bir saat.', 'feride_teras'],
    [N, 'Piyanonun taburesinde elinin üstünde elin vardı bir saat önce. Kerem şimdi arabasının yanında, elini ceketinin cebine sokmuş, orada tutuyor.', 'kerem_piyano']],
    ipucu: 'Gece yarısına dakikalar var. Kimin yanında beklediğin, bu gecenin kime ait olduğunu söyleyecek.',
    choices: [
      { t: 'Feride’nin yanına git. Elini tut.', to: 'h8a', set: 'feridenin_eli', guven: { feride: +1 } },
      { t: 'Kerem’in yanına git. Omzuna yaslan.', to: 'h8a', set: 'keremin_omzu', guven: { kerem: +1 } },
      { t: 'İkisine de iyi geceler de. Salih’in yanında, yalnız bekle.', to: 'h8a', set: 'yalniz_kaldi', guven: { salih: +1 } }] },

  h8a: { set: 'bahce', mood: 'gece', on: ['feride', 'kerem', 'salih'], lines: [
    [N, 'Feride’nin eli soğuk. Seninkiyle ısınıyor. Duvarın yanında, iki evin arasında, yalının piyanosunun penceresine bakıyorsunuz. Feride bir şey fısıldıyor. “Kal.” Bu hafta için mi, bu gece için mi, söylemiyor.', 'feridenin_eli'],
    [N, 'Kerem arabasının yanında. Bakıyor. Sonra başını eğiyor. Arabanın kapısını açmıyor. Kapının üstüne dirseklerini dayayıp yalıya bakmaya devam ediyor.', 'feridenin_eli'],
    [N, 'Kerem’in omzu sıcak. Ceketinin kumaşı kalın, bir beden büyük, içine iki kişi sığacak gibi. Kerem kımıldamıyor. Nefesini tutuyor gibi. Sonra yavaşça kolunu omzuna koyuyor.', 'keremin_omzu'],
    ['kerem', 'Bu kötü bir fikir. Yani zamanlama olarak. Yani her açıdan. Kımıldama ama.', 'keremin_omzu'],
    [N, 'Feride duvarın yanında. Bakıyor. Sonra duvardan kendi tarafına geçiyor. Perdesi kapanmıyor. Pencerenin önünde, karanlıkta, bir gölge oturuyor.', 'keremin_omzu'],
    [N, 'Feride’ye iyi geceler diyorsun. Feride bir an bakıyor, sonra gülümsüyor; anlıyormuş gibi. Kerem’e iyi geceler diyorsun. Kerem başını sallıyor; anlamıyormuş gibi, ama sallıyor.', 'yalniz_kaldi'],
    [N, 'Salih’in yanındaki taşa oturuyorsun. Salih bir gözünü açıyor. “Doğru seçim” diyor, kime dair olduğunu söylemeden. Sonra gözünü kapatıyor.', 'yalniz_kaldi'],
    [N, 'Saat on ikiye bir dakika. Bahçe sessiz. Rüzgâr yok. Yaprak bile kımıldamıyor. Deniz yalının temellerini yalıyor.']],
    next: 'h9' },

  h9: { set: 'yali', bolum: 'Gece yarısı', mood: 'gece', on: ['feride', 'kerem'], son: true, lines: [
    [N, 'Salona giriyorsunuz. Piyanonun lambası yanık. Kapağı kapalı. Herkes onun etrafında. Salih bile, kapının pervazına dayanmış, bahçeden gelmiş.'],
    [N, 'Saat on iki.'],
    [N, 'Tak. Ayaklarının altından. Mahzenden. Doğru yerden. Tak. Tak. Arası eşit. Nefes gibi. Nermin’in vuruşları.'],
    [N, 'Bir haftadır bu sesi korkuyla dinledin. Bu gece içini rahatlatıyor. Bir insanın orada, aşağıda, kendi sesiyle konuştuğunu bilmek.'],
    [N, 'Kirkitle Nermin’in yanında oturmuş, yirmi bir vuruşu birlikte vurmuştun. Şimdi her vuruşta parmakların kendiliğinden kıvrılıyor.', 'dokudu'],
    [N, 'On dokuz. Yirmi. Yirmi bir.'],
    [N, 'Sessizlik. Herkes piyanoya bakıyor. Şimdi tel çekilecek. Şimdi o tuş kendi kendine inecek ve şarkının son notası salonu dolduracak.'],
    [N, 'Feride’nin eli kapağın kenarında. Kerem’in eli Feride’nin omzunun hemen üstünde, havada, dokunmadan. Salih’in eli pervazda. Herkesin eli bir yerde, bir şeyi tutuyor.'],
    [N, 'Bir saniye. İki. Üç.'],
    [N, 'Nota gelmiyor. Bir haftadır her gece gelen nota. Otuz yıldır her gece gelen nota.'],
    [N, 'Feride kapağı kaldırıyor. Tuşa bakıyor. Tuş kımıldamıyor. Feneri piyanonun içine tutuyorsun. Çekiç. Oluk. Ve tel.'],
    [N, 'Tel kesilmiş. Çekicin hemen altında. Temiz bir kesik, bir pense ile. Telin ucu oluğun içinde, gevşek, ölü bir solucan gibi kıvrılmış.'],
    [N, 'Aşağıda Nermin teli çekiyor. Hissediyorsun; telin öbür ucu deliğin içinde kıpırdıyor, boşluğa çekiliyor. Hiçbir şeye bağlı değil. Otuz yılın ilk gecesi, Nermin’in sesi yukarı çıkmıyor.'],
    [N, 'Ve S.H. levhasının çevresi kazınmış. İnce, taze çizikler. Bir maket bıçağının ucu levhanın kenarında dolaşmış, bir aralık aramış. Bulamamış. Ya da bulmuş, açamamış.'],
    [N, 'Orhan bu akşam piyanoya uzanmıştı. Kapağa elini koyamamıştı. Ama bu çizikler bu akşamdan eski. Dün gece mi? Hırsızlığın gecesi mi? Feride’nin evinden çıkıp bu salona mı girdi?'],
    [N, 'Aşağıdan, mahzenden, bir ses. Bir çığlık değil. Bir isim. Nermin merdivenin dibinden seni çağırıyor. Sesi korkmuş değil. Öfkeli.'],
    ['feride', 'Annemin şarkısı. Son notası. Kesmişler. Bir şarkının sonunu kesmişler.'],
    [N, 'Basamağın tozundaki iz. Zarfın kesiği. Tehdit notunun R’si. Feride’nin aynasındaki daire. Bu gece bir tel. Bir haftadır aynı el, aynı gece saatlerinde, aynı sabırsızlıkla. Ama hep bir adım geride. Bu gece bir adım öne geçti.'],
    [N, 'Salih kapının pervazında. Elini göğsüne bastırmış. Doktor heyecan yok demişti. Salih başını sallıyor sana: iyiyim, diyor başı. İyi değil.'],
    [N, 'Kerem telefonunu çıkarıyor. Zeynep’e yazıyor. Sonra duruyor. Pencereye bakıyor. Bahçenin dibinde, kayıkhanenin yanında, bir ışık sönüyor.']],
    gelecek: 'Gelecek bölüm: Lodos. Yarın duruşma. Öbür gün on dört kasım. Tayfun piyanoyu satıyor, Orhan kâğıdı arıyor, ve bu gece Boğaz’a bir fırtına geliyor.' }
} };
