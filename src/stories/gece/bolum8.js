import { N } from '../_ortak.js';

// Yirmi Bir Vuruş · Bölüm 8: "Piyanonun İçi"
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
  h1: { set: 'yali', bolum: 'Bölüm 8 · Piyanonun İçi', mood: 'safak', on: ['feride'], lines: [
    [N, 'Biri Feride’nin annesini çaldı. Bu sabah Feride yalının kanepesinde, battaniyeye sarınmış, annesinin yüzünü hatırlamaya çalışıyor.'],
    [N, 'Gece boyunca ne o uyudu ne sen. Salonun lambası yanık, piyano kapalı, mahzen kapısı kapalı; her kapı kapalı ve hiçbirinin kapalı olması artık bir şey ifade etmiyor.'],
    ['feride', 'Gözlerimi kapatınca yüzünü göremiyorum. Burnunu görüyorum. Gülerken kırışan burnunu. Sonra yüzü dağılıyor. Bir fotoğrafa bakmadan bir yüzü kaç gün hatırlarsın?'],
    [N, 'Mavi defter de sözlüklerin arkasından gitti. Feride’nin evinde annesinin elinden tek bir kelime bile kalmadı, yalnızca karnesindeki dalgalar ve küçük L’ler.', 'feride_gizli'],
    [N, 'Mavi defter Nermin’in tezgâhının üstünde güvendeydi. Feride sabaha karşı mahzene inip onu aldı ve göğsüne bastırıp kanepeye geri yattı; şimdi battaniyenin altında, kalbinin üstünde.', '!feride_gizli'],
    [N, 'Dün akşam bir kuzenle tanışmıştı. Bu sabah, bir hırsızlığın ortasında, o kuzenin odasından elinde kenarına bir dal lavanta iliştirilmiş bir çay bardağıyla çıkıyor.', 'kuzen_bulusma'],
    [N, 'Mutfakta çaydanlık ıslık çalıyor; Feride kalkmıyor, sen kalkıyorsun. Pencereden yokuşun başında Kerem’in arabası görünüyor: gece hiç gitmemiş, koltuğu geriye yatırıp uyuyakalmış.'],
    [N, 'Kerem’i dün gece kapıda soğuk bırakmıştın, yine de gitmemiş. Bütün gece yokuşta, bir arabanın içinden bir evin ışığına bakmış.', 'kerem_soguk'],
    [N, 'Telefonunda Kerem’den sabah altıda gelmiş bir mesaj var: “Zeynep dokuzda bekliyor. Annem de öğleden sonra. Bu gece uyudum mu bilmiyorum. Sanırım uyudum. Rüyamda bir piyano vardı.”'],
    [N, 'Annesinin koyu kırmızı, el örgüsü hırkası sandalyenin arkasında duruyor; dün akşam bir kuzenin karşısında giydiği hırka. Feride bu sabah onu giymeye cesaret edemiyor.', 'kuzen_bulusma'],
    [N, 'Bir piyano. Hırsız fotoğrafları ve defteri aldı, ama Leman’ın asıl kâğıdı şimdilik yerinde. Biri Leman’ın her izini sırayla topluyorsa, sıradaki yer bu salon.'],
    [N, 'Feride kanepeden doğrulurken battaniye omzundan kayıyor. Pencereden kendi evine bakıyor: perdesi açık, odası dağınık, aynasında mavi bir daire.']],
    ipucu: 'Bu sabah ne yaparsan, bugün kim yalıda kalacak ve kim neyi öğrenecek, o belli olacak.',
    choices: [
      { t: '“Bugün burada kal Feride. Evine dönme. Piyanonun yanında ol.”', to: 'h1a', set: 'feride_yalida', guven: { feride: +1 } },
      { t: 'Mahzene in, Nermin’e geceyi anlat.', to: 'h1a', set: 'nermine_anlatti8', guven: { salih: +1 } },
      { t: 'Tayfun’u ara: “Feride Hanım’ın evine girildi. Haberiniz var mı?”', to: 'h1a', set: 'tayfunu_aradi', guven: { sir: +1 } }] },

  h1a: { set: 'yali', mood: 'safak', on: ['feride'], lines: [
    ['feride', 'Piyanonun yanında. Bekçinin bekçisi. Olur. Hem burada daha güvende hissediyorum. Garip. Otuz yıl bu evden korktum.', 'feride_yalida'],
    [N, 'Feride piyanonun taburesine oturuyor ama kapağı açmıyor. Ellerini dizlerinin üstüne koyup öğretmenini bekleyen bir öğrenci gibi duruyor.', 'feride_yalida'],
    [N, 'Nermin tezgâhın başında, kirkit elinde ama dokumuyor. Fotoğrafları, defteri, aynayı anlatırken bir kez bile gözünü kırpmıyor.', 'nermine_anlatti8'],
    ['nermin', 'Halamın fotoğraflarını almış. Halamın yüzünü. Benim yüzümü almaya da gelecek mi? Benim fotoğrafım yok. Otuz yıldır kimse beni çekmedi. Belki bu yüzden hâlâ buradayım.', 'nermine_anlatti8'],
    [N, 'Nermin kirkiti bırakıp tezgâhın kenarından kırmızı bir yumak alıyor ve sana uzatıyor: “Feride’ye ver. Annesinin kırmızısı. Elinde bir şey olsun.”', 'nermine_anlatti8'],
    [N, 'Telefon üçüncü çalışta açılıyor ve Tayfun’un sesi sakin, hiç uykulu değil. Saat yedi ve Tayfun çoktan uyanık.', 'tayfunu_aradi'],
    ['tayfun', 'Girildi mi? Ne kötü. Eski mahalleler. Hırsızlık çok. Bir şey alınmış mı? Eski fotoğraflar mı? Kim eski fotoğraf çalar ki? Belki bir kedi.', 'tayfunu_aradi'],
    [N, 'Sen fotoğraf demedin. O ise bir şey alınmış mı diye sormadan ne alındığını söyledi. Telefonu kapatırken çakmağının sesini duyuyorsun: tık, bir kez, iki kez.', 'tayfunu_aradi'],
    [N, 'Nermin’e bir hafta için söz vermiştin ve bugün beşinci gün. Bileğindeki kırmızı ip bu sabah biraz gevşemiş; düğümü yokluyorsun, yerinde.', 'nermine_soz'],
    [N, 'Camda sabahın ilk ışığı: kuru havuzun ızgarası, gül ağacı, kulübenin kapalı kapısı. Salih bugün dönüyor ve kulübenin bacası ikinci sabahtır tütmüyor.'],
    [N, 'Kerem kapıyı çalıyor; saçı bir yana yatmış, ceketi buruşuk, gözleri kıpkırmızı, elinde iki simit.'],
    ['kerem', 'Simit. Kahve yapamam bu sabah. Elim titrer. Zeynep dokuzda. Hadi. Bir avukat bir sabahı nasıl kurtarır, göreceğiz.']],
    next: 'h2' },

  h2: { set: 'avukat_burosu', bolum: 'Avukat Zeynep, saat 09.00', on: ['zeynep', 'kerem'], delil: 'sirket_kaydi', lines: [
    [N, 'Büro Kadıköy’de, eski bir hanın üçüncü katında; merdiven dar ve gıcırtılı. Kapıdaki pirinç levhada Av. Zeynep Aral yazıyor ve ardında kitap, kâğıt ve gereğinden fazla kahve var.'],
    [N, 'Kerem her basamakta bir şey anlatıyor: Zeynep okulda en iyi öğrenciymiş, Kerem’in ödevlerini yaparmış, Kerem de karşılığında ona her sabah simit getirirmiş. Üçüncü kata varınca “Hâlâ borçluyum” diyor, “bir simit kaç yılda faiziyle bir dava eder?”'],
    [N, 'Zeynep otuzlarında, kısa saçlı, gözlüklü ve siyah ceketli. Telefonla konuşurken bir eliyle dosya karıştırıyor, öbürüyle size oturun diyor ve konuşmayı bitirince gözlüğünü alnına itiyor.'],
    ['zeynep', 'Kerem. Seni okul gezisinden beri bu kadar kötü görmemiştim. O zaman da otobüste bir kedi yavrusu saklıyordun. Şimdi ne saklıyorsun?'],
    ['kerem', 'Bir kadın. Yani bir kadını değil. Bir kadının saklandığını. Yani... uzun hikâye. Sen anlat, Zeynep. Ne buldun?'],
    [N, 'Bir dakika Kerem’i, bir dakika seni dinleyip elini kaldırıyor: “Yeter. Bana belgelerden konuşun. Hikâyeyi akşam rakıda anlatırsınız.” Sesi sert ama gözleri gülüyor.'],
    [N, 'Zeynep masaya bir ticaret sicili dosyası bırakıyor: Teras Mimarlık Limited Şirketi, iki yıl önce kurulmuş. Kurucu ortaklar Orhan Tekin yüzde kırk, Tayfun Sabuncuzade yüzde altmış.'],
    [N, 'Şirket adresi Nişantaşı’nda bir büro ve Zeynep onun altını kırmızı kalemle çizmiş; Tayfun’un kartvizitindeki, Kerem’in dosyasındaki adres.'],
    ['zeynep', 'Alıcının mimarı dediğiniz adam satıcının ortağı. Satıcının çoğunluk hissesi olan şirketin, ki bu da onu satıcının çalışanı yapar, kâğıt üstünde. Bir de tekne. TERAS. Ruhsatı şirkete kayıtlı. Bağlama yeri Çengelköy.'],
    [N, 'Çengelköy. Leman’ın İsmail’in kayığıyla kaçtığı kıyı ve Orhan’ın teknesinin şimdi bağlı olduğu yer.'],
    [N, 'İskele meydanında çektiğin fotoğrafı gösteriyorsun. Zeynep büyütüyor ve Tayfun’un eli Orhan’ın göğsünde. “Güzel” diyor. “Yetmez. Ama güzel.”', 'ikisini_cekti'],
    [N, 'Orhan’ın planındaki, havuzun altındaki odayı anlatıyorsun. “Resmî planda yok mu?” Yok. “O zaman nereden biliyor? Babasından mı? Ortağının babasından mı?”', 'plani_gordu'],
    [N, 'İsmail’in defterinin fotoğraflarını gösteriyorsun. Zeynep telefonu elinden bırakmadan okuyor, gözlüğünü indiriyor: “Bu bir tanık beyanı. Ölü bir tanığın.”', 'defteri_cekti'],
    ['zeynep', 'Şimdi asıl mesele. Şerh. Duruşma on üç kasımda, yani yarın değil öbür gün. Tayfun’un avukatı diyecek ki vasiyetin aslı yok, şerh hükümsüz. Aslı yoksa haklı.'],
    ['zeynep', 'Aslı varsa, ve yaşayan bir kız evlat varsa, bu ev satılamaz. Nokta. Ne Tayfun satar, ne bir mahkeme. Ama ikisi de lazım. Kâğıt ve kız. Biri olmadan öbürü havada kalır.']],
    ipucu: 'Zeynep’in bir saati var. Ona neyi sorduğun, mahkemeye neyi götürebileceğini belirleyecek.',
    choices: [
      { t: '“Şirket kaydının onaylı suretini alalım. Tekne ruhsatını da.”', to: 'h2a', set: 'kayit_onayli', guven: { sir: +1 } },
      { t: '“Feride. Annesi Leman’sa Feride’nin hakkı ne?”', to: 'h2a', set: 'feride_hakki', delil: 'sevim_kimligi', guven: { iz: +1 } },
      { t: '“Nermin yaşıyor. Gaiplik kararı nasıl düşer?”', to: 'h2a', set: 'gaiplik_sordu', guven: { iz: +1 } }] },

  h2a: { set: 'avukat_burosu', on: ['zeynep', 'kerem'], lines: [
    ['zeynep', 'Aferin. Kanıt kâğıtla olur. Ben de bunu seviyorum. Sicil müdürlüğüne öğlen giderim. Tekne ruhsatı için liman başkanlığı. Onaylı, mühürlü, imzalı. Bir hâkim mühür sever.', 'kayit_onayli'],
    [N, 'Zeynep birine mesaj atıp sana dönüyor: “Orhan Tekin’in teknesi geçen ay üç gece Kuzguncuk açıklarında motor arızası bildirmiş. Sahil güvenlik kaydı. Gece, saat bir ile üç arası.” Gülümsüyor. “Ne tesadüf.”', 'kayit_onayli'],
    ['zeynep', 'Feride Hanım. Annesi Sevim. Sevim’in kaydı... dur.', 'feride_hakki'],
    [N, 'Zeynep bilgisayarında bir şeyler yazıp ekranı size çeviriyor. Bir nüfus kaydı: Sevim; baba adı, ana adı, doğum yeri boş. Kayıt tarihi bin dokuz yüz yetmiş iki, mahkeme kararıyla geç tescil, tahminî yaşı on yedi.', 'feride_hakki'],
    ['zeynep', 'Leman Sabuncuzade, bin dokuz yüz yetmiş birde kaybolmuş, on yedi yaşında. Bin dokuz yüz yetmiş ikide, on yedi yaşında, geçmişi olmayan bir Sevim doğuyor. Bunu bir hâkime anlatırsam güler. Sonra düşünür. Sonra gülmez.', 'feride_hakki'],
    ['zeynep', 'Feride Hanım Leman’ın kızıysa, Leman’ın payının mirasçısı. Ve senede göre bir kız evlat. Tayfun’un oturduğu bütün dal o zaman kırılır. Ama bir kan bağı lazım. Bir tanık. Bir şey.', 'feride_hakki'],
    ['zeynep', 'Gaiplik kararı. Kişi sağsa, mahkemeye başvurur, kendini gösterir, karar kalkar. Kolay. Kâğıt üstünde kolay. Bizzat. Bir hâkimin karşısında, gün ışığında, kimliğiyle.', 'gaiplik_sordu'],
    [N, 'Gün ışığında. Zeynep bu kelimeyi sıradan bir kelime gibi söylüyor, oysa senin için bu hafta o kelime bir duvara dönüştü.', 'gaiplik_sordu'],
    ['zeynep', 'Ne var? Hasta mı? Yatalak mı? Yurt dışında mı? Mahkeme evine gelebilir, istisnai durumda. Ama gelmesi için bir sebep lazım. “Gün ışığından korkuyor” yazabilir miyim dilekçeye? Yazarım. Ama bir doktor raporuyla.', 'gaiplik_sordu'],
    [N, 'Kerem bütün konuşma boyunca sessiz; telefonu masada, Tayfun’un mesajları ekranda açık. Zeynep bir göz atıp kaşını kaldırıyor ve telefonu Kerem’e geri itiyor.'],
    ['zeynep', 'Bunları silmemişsin. Akıllılık mı, korkaklık mı, bilmiyorum. Ama işe yarar. Bir avukat silinmemiş mesajı sever.']],
    next: 'h3' },

  h3: { set: 'avukat_burosu', on: ['zeynep', 'kerem'], lines: [
    [N, 'Zeynep kalkıp pencereyi açıyor ve içeri Kadıköy’ün gürültüsü doluyor: vapur düdükleri, bir satıcının bağırışı, bir otobüsün freni. Sigara yakmıyor ama yakmak istiyormuş gibi duruyor.'],
    ['zeynep', 'Kerem anlattı, bir hafta önce. Telefonda. Bir yalı, bir bekçi, bir piyano. Sesinden bir şey anlamıştım. Senden de bahsetti. Çok bahsetti.'],
    [N, 'Kerem kızarıyor ve Zeynep bunu görüp gülüyor; kötü değil, bir sırrı bilip ifşa etmeyen eski bir arkadaşın gülüşü.'],
    [N, 'Bir gece Kerem kapının önünde kıskançlığını söylemişti. Zeynep o geceyi de biliyor gibi; sana bakarken gözlerinde küçük, eğlenen bir pırıltı var.', 'kerem_disarida'],
    [N, 'Bir akşam üçünüz bir sofrada kestane soymuştunuz ve Kerem bunu Zeynep’e anlatmış olmalı. Zeynep sebepsizce “Kestane” diyor ve Kerem ona bir kalem fırlatıyor.', 'kerem_sofra'],
    ['zeynep', 'Şimdi. Ben bu işi alırım. Ama müvekkil lazım. Kim? Kâğıtta bir isim yazmam gerek. Mahzendeki kadın mı, yan evdeki kadın mı, yoksa bu evin anahtarı cebinde olan sen mi?'],
    [N, 'Üç isim, her biri mahkemeye başka bir kapıdan girer: Nermin kendi adıyla, Feride annesinin adıyla, sen bekçinin sözleşmesiyle.'],
    ['kerem', 'Bekçilik sözleşmesinde bir madde var. Taşınmazın aleyhine bir durumu bildirme yükümlülüğü. Ben yazmıştım. Neden yazdığımı bilmiyordum. Şimdi biliyorum.', 'kerem_sozlesme'],
    [N, 'Zeynep kalemini havada tutup bekliyor; kâğıdın üstünde bir isim için bir boşluk var.']],
    ipucu: 'Mahkemeye kimin adı girecek? O ad, bu davanın yüzü olacak. Ve o kişi, bu yüzü gün ışığında taşımak zorunda kalacak.',
    choices: [
      { t: '“Nermin. Kendi evi için kendi adıyla.”', to: 'h3a', set: 'vekil_nermin' },
      { t: '“Feride. Leman’ın kızı.”', to: 'h3a', set: 'vekil_feride', guven: { feride: +1 } },
      { t: '“Ben. Bekçi olarak. Kerem’in sözleşmesiyle.”', to: 'h3a', set: 'vekil_sen', guven: { kerem: +1 } }] },

  h3a: { set: 'avukat_burosu', on: ['zeynep', 'kerem'], lines: [
    ['zeynep', 'Nermin Sabuncuzade. Kâğıtta ölü bir kadın, kendi avukatını tutuyor. Hukuk fakültesinde böyle bir örnek okumadım. İmzasını nasıl alacağım?', 'vekil_nermin'],
    [N, 'Bir vekâletnameyi gün ışığına çıkmadan imzalamanın bir yolu var mı? Zeynep düşünüyor: “Noter evine gelir. Gece gelmez ama, akşamüstü, güneş batarken.” Alacakaranlık, bir pencere aralığı.', 'vekil_nermin'],
    ['zeynep', 'Feride Hanım. Annesinin adıyla. Bir kan bağı, bir tanık, bir belge. Tanık bulursanız ben gerisini hallederim. Bulamazsanız da hallederim, ama daha yavaş.', 'vekil_feride'],
    ['zeynep', 'Sen mi? Bekçi olarak? Bu çok yaratıcı. Hâkim güler. Ama sözleşmede o madde varsa, gülerken dinler. Kerem, sen bu maddeyi nereden buldun?', 'vekil_sen'],
    ['kerem', 'Kendim yazdım. Bir gece. Uyuyamadığım bir gece.', 'vekil_sen'],
    [N, 'Zeynep önce Kerem’e, sonra sana uzun uzun bakıyor ve bir dosya açıyor. Kapağına büyük harflerle SABUNCUZADE YALISI, altına küçük harflerle üçüncü basamak yazıyor.'],
    ['zeynep', 'Bir şey daha. Mahkemeden önce o kâğıdı, o vasiyetin aslını bulun. Ya da Tayfun’dan önce. Hangisi önce gelirse. Bunu da biliyorsunuz, değil mi? O adam da arıyor.'],
    [N, 'Dışarıda Kerem dar, eski merdivenden inerken üçüncü basamakta bir an bekliyor, sonra basıp iniyor ve sana dönüp utanarak gülümsüyor.'],
    ['kerem', 'Alışkanlık. Bir haftada bütün merdivenlerin üçüncü basamağı bana bir şey söylüyor. Annemin apartmanı dört kat. On altı tane üçüncü basamak. Hadi. Annem bekliyor. Seni görmek istiyor. Hazırlıklı ol.']],
    next: 'h4' },

  h4: { set: 'apartman', bolum: 'Üsküdar, öğle', on: ['nazan', 'kerem'], lines: [
    [N, 'Üsküdar’da, bir ara sokakta, asansörsüz, dört katlı eski bir apartman. Kerem her katta sen yetiş diye bekliyor ve dördüncü kattaki açık kapıdan bir radyo ve bir öksürük sesi geliyor.'],
    [N, 'Nazan Hanım bir koltukta battaniyeye sarınmış oturuyor; altmışlarının sonunda, kır saçlı, topuzlu, yanında bir oksijen makinesi ve burnunda ince bir hortum. Gözleri ise canlı, keskin ve alaycı.'],
    ['nazan', 'Bu mu? Bir haftadır telefonda adını söyleyip söyleyip kızaran oğlumun bekçisi bu mu? Gel bakayım. Yakına gel. Gözlerim iyi görmez, ama iyi görürüm.'],
    [N, 'Yaklaşınca Nazan Hanım seni baştan aşağı süzüp Kerem’e dönüyor.'],
    ['nazan', 'Fena değil. Ayakkabıları temiz. Bir yalıda bir hafta kalmış, ayakkabıları temiz. Demek ki ayağını yere sağlam basıyor. Kerem, çay koy. Bardağı ısıt. Soğuk bardağa çay koyan adamı ben büyütmedim.'],
    [N, 'Kerem mutfağa koşuyor ve Nazan Hanım yanındaki sandalyeyi gösteriyor. Oturuyorsun; pencereden Üsküdar’ın çatıları, bir cami kubbesi ve bir dilim deniz görünüyor.'],
    ['nazan', 'Bir adam geldi geçen hafta. Pahalı paltolu. Çakmağıyla oynayan. Kerem’in patronuymuş. Bana bir kâğıt getirdi. Bir dairenin kaporası. Deniz manzaralı. “Oğlunuzun hediyesi” dedi. “Satıştan sonra.”'],
    ['nazan', 'Ben de dedim ki: oğlum bana hediye alacaksa kendi elleriyle alır, sizin çakmağınızla değil. Bir de ben denizi sevmem. Denize bakan evde insan hep birini bekler. Ben kimseyi beklemek istemem.'],
    [N, 'Duvardaki çocukluk fotoğraflarından birinde yedi sekiz yaşında bir Kerem, bir çadırın önünde gözlerini kısmış, elindeki el fenerini kameraya tutuyor. Işık tutmak benim yeteneğim, demişti.'],
    [N, 'Kerem mutfaktan iki bardakla dönüyor; annesinin son cümlesini duymuş ve bardakları bırakırken eli titriyor.'],
    ['kerem', 'Anne. Sen bana söylemedin. Tayfun Bey gelmiş, sen bana söylemedin.'],
    ['nazan', 'Söyleseydim ne yapacaktın? Satışı bırakacak mıydın? Bırakmayacaktın. Bırakmanı ben istemezdim de. Ama o adamın kâğıdını yırttım. Bunu bil yeter.'],
    [N, 'Nazan Hanım çayından bir yudum alıp kaşını kaldırıyor: “Bardak ısınmış. Aferin.” Kerem’in yüzüne otuz yıllık bir gülümseme yayılıyor.'],
    ['nazan', 'Şimdi anlat bakalım. O yalı. Hangi yalı? Kerem söylemiyor, “iş sırrı” diyor. Bana iş sırrı. Ben bu çocuğun altını değiştirdim.']],
    ipucu: 'Nazan Hanım her şeyi bilmek istiyor ve her şeyi anlayacak kadar akıllı. Ona ne anlatırsan, o da sana bir şey anlatacak.',
    choices: [
      { t: 'Her şeyi anlat. Yalıyı, Nermin’i, Tayfun’u.', to: 'h4a', set: 'nazana_anlatti', guven: { kerem: +1 } },
      { t: '“Kuzguncuk’ta bir Sevim Hanım tanıdınız mı? Kerem Çengelköy’den bir tatlı anlattı.”', to: 'h4a', set: 'nazan_tanik', guven: { iz: +1 } },
      { t: '“Feride diye bir komşu var. Annesi Sevim Hanım’mış. Çengelköylü.”', to: 'h4a', set: 'nazana_feride', guven: { feride: +1 } }] },

  h4a: { set: 'apartman', on: ['nazan', 'kerem'], lines: [
    [N, 'Anlatıyorsun ve Nazan Hanım hiç sözünü kesmiyor. Yalnızca mahzen dediğinde oksijen hortumunu burnundan alıp bir nefes çekiyor, sonra geri takıyor.', 'nazana_anlatti'],
    ['nazan', 'Otuz yıl. Bir mahzende. Ben otuz yıldır bu apartmanda dört kat çıkıp iniyorum, şikâyet ediyorum. Ayıp bana.', 'nazana_anlatti'],
    ['nazan', 'Kerem. Bu adamın kâğıdını yırttım dedim ya. Şimdi bir şey daha yapacaksın. O kadının evini satmayacaksın. Komisyon falan. Ben denizi sevmem zaten.', 'nazana_anlatti'],
    [N, 'Kerem önce annesine, sonra sana bakıp bir şey diyemiyor ve annesinin elini tutuyor. Nazan Hanım elini çekmiyor ama “Bırak, terliyor” diyor.', 'nazana_anlatti'],
    [N, 'Nazan Hanım bir an susup bardağı bırakıyor ve pencereden sevmediği denize bakıyor.'],
    ['nazan', 'Sevim. Sevim mi dedin? Çengelköy. Yetmiş dokuz. Ben yeni gelin. Kocam balıkçıydı. Rıza’nın arkadaşı. Sevim Rıza’nın karısı. Benden on yaş büyük. Bana o tatlıyı o öğretti. Elinde hep kırmızı bir kurdele.'],
    ['nazan', 'Bir gece. Fırtına. Kocalarımız denizde. İkimiz benim mutfakta oturuyoruz, sabaha kadar. Korkuyoruz. Sevim bana bir şey söyledi. Bir kere. Sonra hiç söylemedi.'],
    ['nazan', '“Bir zamanlar bir yalıda Leman diye bir kız vardı” dedi. “O bendim.” Sonra güldü. Burnu kırıştı. “Şaka” dedi. Ama şaka değildi. Ben anladım. Kimseye söylemedim. Kırk yedi yıl.'],
    [N, 'Odada yalnızca oksijen makinesinin sesi var; bir nefes, bir nefes daha. Kerem ayakta, kıpırdamıyor.'],
    ['nazan', 'Bunu bir hâkime söylerim. İsterseniz. Dört kat inerim, söylerim. Kerem beni taşır.', 'nazan_tanik'],
    ['nazan', 'Kızı mı var? Feride? Sevim’in kızı? Ben onu bebekken gördüm, bir kere, Kuzguncuk’ta. Sonra hiç. Kerem, ben o kızı görmek istiyorum. Kerem, beni oraya götür.', 'nazana_feride'],
    [N, 'Nazan Hanım sessiz, kuru bir ağlayışla ağlıyor ve gözyaşları oksijen hortumunun üstünden süzülüyor. Kerem mendil uzatıyor, annesi almayıp kolunun yeniyle siliyor.', 'nazana_feride'],
    [N, 'Kapıdan çıkarken Nazan Hanım seni yanına çağırıp kulağına fısıldıyor.'],
    ['nazan', 'Oğlum karanlıktan korkar. Ama senin için ışık tutar. Bunu bil. Kötüye kullanma.']],
    next: 'h4b' },

  h4b: { set: 'apartman', on: ['nazan', 'kerem'], lines: [
    [N, 'Tam çıkacakken Nazan Hanım bir el işaretiyle seni geri çağırıp Kerem’e dolabın üstündeki kutuyu indirmesini söylüyor. Kerem sandalyeye çıkıyor, sallanıyor, ama kutuyu indiriyor.'],
    [N, 'Fotoğraf dolu bir ayakkabı kutusu bu. Nazan Hanım hortumu çıkarıp gözlüğünü takıyor ve fotoğrafları kucağında bir iskambil destesi gibi tek tek karıştırıyor.'],
    ['nazan', 'Kerem’in sünneti. Kerem’in ilk okulu. Kerem’in babası, rahmetli, bir lüferle. Lüfer babasından büyük. Ha, işte.'],
    [N, 'Bir fotoğraf uzatıyor; yetmişlerin solmuş turuncusunda bir mutfak ve masanın başında iki genç kadın. Biri yirmilerinde, gülen Nazan; öbürü uzun boylu, kısa saçlı, elinde bir tepsi tatlı ve bileğinde kırmızı bir kurdele.'],
    [N, 'Kadın gülüyor ve burnu kırışıyor; gözleri kameraya değil, pencerenin ardındaki denize bakıyor.'],
    ['nazan', 'Sevim. Yetmiş dokuz. O tatlıyı ilk yaptığı gün. Kocam çekti. Ben bunu hep sakladım. Neden sakladım bilmiyordum. Şimdi biliyorum. Al. Kızına götür.'],
    [N, 'Bir hırsızın Feride’nin evinden götürdüğü bütün fotoğrafların yerine, Üsküdar’da, dört katlı bir apartmanda, bir ayakkabı kutusundan çıkan tek bir fotoğraf şimdi avucunda.'],
    [N, 'Arkasında Nazan Hanım’ın kurşun kalem yazısı var: “Sevim abla. Fırtınalı gecenin sabahı.”'],
    ['kerem', 'Anne. Bunu ben hiç görmedim.'],
    ['nazan', 'Sen hiç sormadın. Bu evde herkes soru sormayı bilmiyor sanırdım. Meğer bütün İstanbul öyleymiş.'],
    [N, 'Kerem annesinin elini öpüyor. Nazan Hanım elini çekip “Git hadi, yemek yapacağım, akşam gelirsin götürürsün” diyor, hortumu burnuna takıyor ve kapı kapanırken radyonun sesini açıyor.'],
    [N, 'Merdivenlerden inerken Kerem her üçüncü basamakta bir an duruyor, tam on altı kez, sen de duruyorsun. Gülmüyorsunuz; bir şey öğrenmiş iki insan gibi bir apartmanın merdivenini iniyorsunuz.']],
    next: 'h5' },

  h5: { set: 'yali', bolum: 'İkindi', on: ['salih', 'nermin'], lines: [
    [N, 'İkindi. Kerem Salih’i hastaneden getiriyor ve Salih arabadan inerken kimsenin yardımını kabul etmiyor. Sonra bahçe kapısında durup pervaza tutunarak yalıya bakıyor.'],
    ['salih', 'İki gün. Kırk yılda bu bahçeden iki gün ayrı kaldım. Gül ağacı ne yaptı? Budandı mı? Budanmadı. Biliyorum. Bakmadan biliyorum.'],
    [N, 'Doktor merdiven yok demişti ve kulübede merdiven yok, iyi. Ama Salih kulübenin kapısında durup mahzen kapısına bakıyor; merdiven orada.'],
    [N, 'Tepsiyi söz verdiğin gibi her sabah indirdin ve Salih bunu biliyor; Nermin hastaneye telefonla senin yazdığın havayı söylemiş. “Bulutlu. Lodos geliyor” diye tekrar edip gülümsüyor.', 'tepsi_sozu'],
    [N, 'Kulübenin kapısının yanındaki taşın üstünde, içinde bir avuç kurumuş lavanta olan eski bir teneke duruyor. Salih tenekeyi alıp kokluyor, sonra sana bakıyor.'],
    ['salih', 'İki gün yoktum. Bu bahçe beni beklemedi. Gül açmaya başlamış. Ben yokken. Bekleyen gül, ama beni beklememiş. Garip. Kıskanıyorum.'],
    [N, 'Salih’e Feride’nin kim olduğunu söylemiştin. Bahçe duvarının üstünde Feride’yi görünce Salih şapkasını çıkarıyor; bir hanıma, bir küçük hanıma selam verir gibi.', 'saliha_feride'],
    [N, 'Kerem Salih’in üç kutu ilacını, şurubunu ve doktorun yazdığı uzun listeyi kulübeye taşıyor. Salih listeyi okumadan katlayıp otuz yıldır yaptığı gibi gömleğinin cebine, kalbinin üstüne koyuyor.'],
    [N, 'Güneş batmaya yakın ve bahçe turuncu; gül ağacının uzayan gölgesi kayıkhanenin kapısına kadar varıyor.'],
    [N, 'Kayıkhanenin kapısında, gölgenin içinde Nermin duruyor ve gülün gölgesi ayaklarına değiyor. Güneş henüz batmadı ama Nermin geri çekilmiyor.'],
    ['nermin', 'Bir hafta, demiştim. Bugün beşinci gün. Alacakaranlık. Annem derdi ki alacakaranlık ne gündür ne gecedir. Kimseye ait değildir. Belki bana da ait değildir. O yüzden belki çıkabilirim.'],
    [N, 'Senin bileğindeki söz düğümü, Nermin’in bileğindeki de. Beşinci gün.', 'nermine_soz'],
    [N, 'Bir gece denize çıkıp Nermin bütün pencerelere bakmıştı. Şimdi bir pencereye değil, turuncu bir gökyüzüne bakmak istiyor.', 'nermin_kayik'],
    [N, 'Salih kulübesinin kapısında, Feride duvarın üstünde nefesini tutuyor; herkes Nermin’in ayağına bakıyor.']],
    ipucu: 'Nermin gölgenin ucunda. Elini tutarsan bir dayanak, onu kendine bırakırsan bir cesaret, bir şarkı çaldırırsan bir hatıra olursun.',
    choices: [
      { t: 'Yanına git. Elini tut. Gül ağacına kadar birlikte yürü.', to: 'h5a', set: 'alacakaranlik', guven: { salih: +1 } },
      { t: 'Kımıldama. Onu kendi başına bırak.', to: 'h5a', set: 'kendi_basina', guven: { iz: +1 } },
      { t: 'Feride’ye işaret et: salonun penceresini aç, şarkıyı çal.', to: 'h5a', set: 'sarki_calindi', guven: { feride: +1 } }] },

  h5a: { set: 'bahce', bolum: 'Alacakaranlık', mood: 'safak', on: ['nermin', 'salih', 'feride'], lines: [
    [N, 'Elini uzatıyorsun. Nermin bir an elinin üstündeki kırmızı ipe bakıyor, sonra elini elinin içine koyuyor; soğuk, nasırlı, parmak uçları kök boyasından kızarmış bir el.', 'alacakaranlik'],
    [N, 'Bir adım atıp gölgeden çıkıyor ve turuncu ışık önce ayaklarına, sonra dizlerine, sonra yüzüne vuruyor. Gözlerini kısıyor, elin elinde sıkılıyor, ama yürüyor.', 'alacakaranlik'],
    [N, 'Kımıldamıyorsun. Nermin sana bakıp bir yardım bekliyor, gelmiyor. Gözlerini kapatıp bir adım atıyor ve gözleri kapalı, gölgeden çıkıyor.', 'kendi_basina'],
    [N, 'Işığın yüzüne değdiğini gözleri kapalıyken yanaklarının ısınmasından anlıyor. Gözlerini açmadan bir adım daha, bir daha atıyor ve gülün dibine kadar ezbere yürüyor.', 'kendi_basina'],
    [N, 'Feride duvardan inip salona koşuyor ve pencereyi açıyor. Piyanonun kapağı kalkıyor ve basit, eski, bir çocuğun öğreneceği türden bir şarkı başlıyor.', 'sarki_calindi'],
    [N, 'Nermin ilk notada donuyor, ikincisinde gözleri doluyor, üçüncüsünde gölgeden çıkıyor; şarkının içinden yürür gibi, şarkı onu ışığa taşır gibi.', 'sarki_calindi'],
    [N, 'Feride şarkının son notasına gelince duruyor, çünkü son nota o sessiz tuş. Basıyor ve ses gelmiyor. Gülün dibindeki Nermin gülümsüyor: “Hep öyle biter.”', 'sarki_calindi'],
    [N, 'Alacakaranlıkta, gül ağacının önündesiniz. Güneş Boğaz’ın öbür yakasındaki tepelerin ardına inerken Nermin’in yüzü önce turuncu, sonra pembe, sonra mor oluyor.'],
    [N, 'Ağaçtaki tek kıpkırmızı gonca bu akşam bir parmak açılmış ve bir yaprağının ucu dışarı kıvrılmış. Nermin ona bakıyor.'],
    ['nermin', 'Bekleyen gül. Açıyor. Kasımda. Kimse beklemezken.'],
    [N, 'Salih kulübesinin kapısında elini ağzına bastırmış. Otuz yıldır her şafakta onun kaçışını izleyen adam, bir akşam onun gelişini izliyor.'],
    [N, 'Güneş battı ama Nermin geri dönmüyor. Gecenin ilk dakikalarını gülün dibinde, hiç bakmadığı yukarıya bakarak geçiriyor: bir yıldız, sonra bir tane daha.'],
    ['nermin', 'Yarın bir adım daha. Söz düğümüm çözülmedi. Daha iki gün var.']],
    next: 'h6' },

  h6: { set: 'yali', bolum: 'Akşam', mood: 'gergin', on: ['orhan'], lines: [
    [N, 'Akşam yemeğinden önce kapıyı Orhan çalıyor; elinde bir dosya, kolunun altında lazer ölçer. Yüzündeki gülümseme bu akşam ince, gergin ve kenarlarından çatlamış.'],
    ['orhan', 'Rahatsız etmeyeyim. Teslim listesi. Tayfun Bey istedi. On beşinde teslim; her şeyin yerinde olduğunu kontrol etmem lazım. Avizeler, piyano, pencereler. Envanter.'],
    [N, 'Piyano, söylediği ilk şeylerden biri; bir listede, avizelerle pencerelerin arasına sıkıştırılmış.'],
    [N, 'Ayaklarında yine lacivert güverte ayakkabıları var ve kenarlarında taze tuz. Ya akşamüstü teknesiyle gelmiş, ya da bu bir önceki gecenin tuzu.'],
    [N, 'İlk sabah basamaktaki izin fotoğrafını çekmiştin; ölçüsü ve deseniyle telefonun cebinde.', 'izi_cekti'],
    [N, 'Merdivenin tozundaki izlerde ökçenin önünde bir çentik vardı; bir çiviye mi basmış, bir taşa mı.', 'izleri_aradi'],
    [N, 'Yokuşta ayakkabısının ökçesinden düşen mavi tebeşir kırıntısı cebindeki zarfın içinde.', 'tabani_gordu'],
    [N, 'Basamaktan kazıdığın mavi tebeşir zarfta, Orhan’ın kartvizitinin yanında duruyor.', 'tebesir_aldi'],
    ['orhan', 'Piyanoya bir bakayım. Eski bir alet. Değerli. Tayfun Bey satmayı düşünüyor, ayrıca. Bir koleksiyoncu var. Tuşları, çekiçleri, iç mekanizması. Hepsini not etmem lazım.'],
    [N, 'Orhan piyanonun kapağına uzanıyor, ama yanında duran Feride bir adım atıp elini kapağın üstüne koyuyor ve Orhan’ın eli havada kalıyor.'],
    ['feride', 'Piyanoyu ben kontrol ederim. Ben çalıyorum. Ne eksik ne fazla. Listenize “tamam” yazın.', 'feride_yalida'],
    ['feride', 'Piyano yerinde. Listenize yazın. Kapağını açmadan da görebilirsiniz.', '!feride_yalida']],
    ipucu: 'Orhan bir listeyle geldi ve bir şeyi arıyor. Sen de bir şeyi arıyorsun. Ayakkabısı, eli, ya da yalnızca kapı.',
    choices: [
      { t: 'Bahçede, çamurda, onun izinin yanına telefonundaki izi koy.', to: 'h6a', set: 'ayakkabi_karsilasti', delil: 'ayakkabi', guven: { sir: +1 } },
      { t: '“Listeyi siz yazın, ben imzalayayım. Başlığı da büyük harfle lütfen.”', to: 'h6a', set: 'yazdirdi', guven: { sir: +1 } },
      { t: 'Kapıyı göster: “Salih Usta yeni geldi. Bu akşam olmaz. Teslim on beşinde.”', to: 'h6a', set: 'orhani_kovdu8', guven: { salih: +1 } }] },

  h6a: { set: 'yali', mood: 'gergin', on: ['orhan'], lines: [
    [N, 'Orhan’ı pencerelerin ölçüsü bahanesiyle bahçeye çağırıyorsun. Gül ağacının dibindeki ıslak toprağa basıyor ve sen arkasından telefonunu çıkarıyorsun.', 'ayakkabi_karsilasti'],
    [N, 'Toprakta Orhan’ın izi var ve yanına basamaktaki izin fotoğrafını tutuyorsun: balık kılçığı desen, aynı genişlik, aynı uzunluk ve ökçenin hemen önünde, ikisinde de, aynı küçük çentik.', 'ayakkabi_karsilasti'],
    [N, 'Bir desen binlerce ayakkabıda olabilir ama bir çentik tek bir ayakkabıda olur. Bu ayakkabı ilk sabah üçüncü basamağa bastı ve sarnıcın merdivenini indi.', 'ayakkabi_karsilasti'],
    [N, 'Orhan dönüp telefonu görüyor ama ekranı görmüyor. “Manzara mı çekiyorsunuz?” diye gülümsüyor. Manzara, diyorsun; toprağın manzarası.', 'ayakkabi_karsilasti'],
    [N, 'Orhan listeyi masaya koyup cebinden kulağının arkasındakini değil, ince uçlu siyah bir kalem çıkarıyor ve hiç düşünmeden başlığı büyük harflerle yazıyor.', 'yazdirdi'],
    [N, '“TESLİM TUTANAĞI.” Harfler köşeli, cetvelle çizilmiş gibi eşit aralıklı; T’nin şapkası sağa hafifçe uzun, R’nin ayağı düz. Tehdit notundaki, kutudaki “GERİ ALIR”ın R’si bu.', 'yazdirdi'],
    [N, 'Kâğıdı alıp imzalıyorsun ve Orhan’ın el yazısı artık senin cebinde; bir mimarın mesleği yüzünden değiştiremeyeceği bir yazı.', 'yazdirdi'],
    [N, 'Kapıyı açıp gösteriyorsun. Orhan bir an duruyor, listeyi ilk gün Kerem’in dosyasını bastırdığı gibi göğsüne bastırıp gidiyor; bahçe yolunda bir kez dönüp pencereden piyanoya bakıyor.', 'orhani_kovdu8'],
    [N, 'Salih kulübesinin kapısından Orhan’ın gidişini izliyor. Orhan çıkınca kulübeden bir sandalye getirip bahçede piyanonun göründüğü pencerenin önüne koyuyor ve oturuyor; bu gece de nöbet var.', 'orhani_kovdu8'],
    [N, 'Orhan gittikten sonra Feride piyanonun kapağını açıp sessiz tuşa bakıyor. Çekiç, tel, pirinç levha yerinde; şimdilik.'],
    [N, 'Feride’ye Nazan Hanım’ın fotoğrafını uzatıyorsun. Yetmişlerin turuncusunda, elinde bir tepsi tatlıyla gülen annesine bakıyor ve fotoğrafı göğsüne bastırıyor; bir şey söylemesine gerek yok.'],
    ['feride', 'Bir tane. Hepsini aldılar, biri kaldı. Bir komşunun ayakkabı kutusunda. Annem bunu bilseydi güler miydi? Gülerdi. Burnu kırışırdı.'],
    ['feride', 'Piyanoyu satmayı düşünüyormuş. Bir koleksiyoncuya. Taşıyıcılar gelir, kaldırır, götürür. Annemin kâğıdı bir kamyonun içinde, bir depoya. Bir daha kimse bulamaz.']],
    next: 'h6b' },

  h6b: { set: 'bahce', bolum: 'Kulübe', mood: 'gece', on: ['salih'], lines: [
    [N, 'Yemekten önce kulübeye uğruyorsun. Salih sırtı duvara dayalı sedirde oturuyor, soba yanıyor ve duvardaki Kasım 1996 takviminin yaprağının köşesi bu akşam kıvrılmış; Salih koparmaya kalkmış ama koparamamış.'],
    ['salih', 'Kutuya baktın mı? Hastaneden gelince ilk iş baktım. En eski kâğıt yok. “Bir hafta, dedin. Bugün sekizinci gün.” Otuz yıl o kâğıt orada durdu. Ben ona hiç cevap yazamadım.'],
    ['salih', 'Şimdi bir yabancının cebinde. Neye yarar ona? Hiçbir şeye. Ama bana yarardı. Bir gün cevap yazacaktım. “Bugün on bin dokuz yüz otuz beşinci gün. Hâlâ buradayım.”'],
    [N, 'Salih gülüyor, kısık sesi öksürüğe dönüyor. Bir bardak su uzatıyorsun, içiyor ve bardağı bırakırken eli elinin üstünde bir an kalıyor.'],
    ['salih', 'Bir şey diyeceğim. On beşinde ne olursa olsun, kayık hazır olmalı. Babam derdi ki bir kızı kurtarmanın iki yolu var: kapıyı açmak ya da kayığı hazırlamak. İkisini birden yapan, kızı kendi seçimine bırakır.'],
    ['salih', 'Yarın lodos var. Lodosta kayık hazırlanmaz. Bu gece hazırlamak lazım. Benim kalbim izin vermez. Senin ellerin verir. Hazırlayayım mı diyorsun? Yoksa kimse kaçmayacak mı?'],
    [N, 'Kayık, bir kaçış. Bir haftadır her şey ya bir kapıya ya bir kayığa çıkıyor: kapı açılırsa Nermin gün ışığına çıkar, kayık çözülürse merdivensiz bir eve gider.']],
    ipucu: 'Salih bir kayığı hazırlamak istiyor. Evet dersen bir kapı açık kalır, hayır dersen bir kapı kapanır, Nermin’e bırakırsan kapıyı o seçer.',
    choices: [
      { t: '“Hazırlayalım. Ben çekerim halatı, sen söyle.”', to: 'h6c', set: 'kayik_hazir', guven: { salih: +1 } },
      { t: '“Kimse kaçmayacak, Salih Usta. Bu sefer kapı açılacak.”', to: 'h6c', set: 'kacis_yok', guven: { iz: +1 } },
      { t: '“Nermin karar versin. Kayığı da kapıyı da o seçsin.”', to: 'h6c', set: 'nermin_karar' }] },

  h6c: { set: 'bahce', mood: 'gece', on: ['salih'], lines: [
    [N, 'Kayıkhanede, fener ışığında, Salih’in tarifiyle çalışıyorsun: küreklerin sapını yağla, halatı ikiye katla, kıçtaki battaniyeyi muşambaya sar. Salih kapıda bir taburede oturup tek tek söylüyor.', 'kayik_hazir'],
    ['salih', 'Babam bunu yetmiş birde yaptı. Bir gece. Tek başına. Ben bunu bir gece, bir yabancıya yaptırıyorum. Babam görse kızardı. Sonra gülerdi.', 'kayik_hazir'],
    [N, 'Salih başını uzun süre iki yana sallıyor; kızmıyor, hayret ediyor. Sonra gözleri doluyor.', 'kacis_yok'],
    ['salih', 'Kapı açılacak. Otuz yıldır bunu bir kere bile sesli söylemedim. Kimse de söylemedi. Söyleyen ilk sen oldun. Söyleyen ilk sen olsun.', 'kacis_yok'],
    [N, 'Salih otuz yılın ağırlığıyla yavaşça başını sallıyor.', 'nermin_karar'],
    ['salih', 'Haklısın. Otuz yıl ben karar verdim sanıyordum. Tepsi, kâğıt, hava. Meğer hep o karar vermiş. Ben yalnızca tutmuşum. Kayığı da kapıyı da o seçsin. Ben ikisinin yanında dururum.', 'nermin_karar'],
    [N, 'Kulübeden çıkarken Salih seni çağırıyor; elinde sobanın üstündeki raftan aldığı eski, pirinç, cebe sığacak kadar küçük bir fener var.'],
    ['salih', 'Babamın. Yetmiş birde o gece bunu tutmuş. Feride Hanım’ın sekiz yaşında gördüğü fener bu. Ben tuttum o gece. Babamınkini. Sende dursun. On beşine kadar. Sonra kime vereceğini sen bilirsin.']],
    next: 'h7' },

  h7: { set: 'yali', bolum: 'Gece', mood: 'gece', on: ['feride', 'kerem'], lines: [
    [N, 'Gece Kerem geri geliyor; annesini yatırmış ve Nazan Hanım’ın oksijen hortumuyla kalkıp oturarak yaptığı bir tencere yemek getirmiş. Kapağında bir not var: “Soğuk tabağa koymayın.”'],
    [N, 'Salonun, mutfağın, terasın lambaları; bu gece bütün lambalar yanık. Kerem girer girmez fark edip rahat bir nefes veriyor, çünkü karanlıktan korkan biri için aydınlık bir ev bir armağan.'],
    [N, 'Feride mutfakta. Kerem tencereyi uzatınca bir an duraksıyor, sonra burnu kırışarak gerçek bir gülümsemeyle gülümsüyor.'],
    ['feride', 'Annen mi yaptı? Annemin komşusu? Bu tencerenin içinde annemin tarifi mi var?'],
    ['kerem', 'Bilmiyorum. Belki. Annem bir haftadır hiç bu kadar uzun konuşmadı. Bana senden bahsetti, Feride. Bebekken seni görmüş. Bir kere. Sen ağlıyormuşsun. Annen seni susturmak için bir şarkı söylüyormuş.', 'nazana_feride'],
    [N, 'Masada üç tabak var. Salih doktorun yasağıyla kulübesinde, Nermin tepsisiyle mahzende; masada sen, Feride ve Kerem.'],
    [N, 'Feride de Kerem de bir haftadır sana yakın ve bu gece ikisi aynı masada, aynı tencereden yiyor. Bir ara göz göze gelip ikisi de gülümsüyor, sonra ikisi de sana bakıyor; ne yalan söyleyeyim, mercimekten daha sıcak bir an bu.'],
    [N, 'Bir öğleden sonra annesinin kutularının arasında Feride’ye sarılmıştın ve o bunu hatırlıyor; masada elini bilerek senin elinin yanına koyuyor.', 'feride_sarildi'],
    [N, 'Kerem’e dün gece verdiğin işi bugün bitirdi. Şimdi yemek yerken sana öğretmenine bakan bir öğrencinin gururuyla bakıyor.', 'kerem_gorev'],
    [N, 'Dün gece Kerem’i affetmiştin ve o bu akşam o affın ağırlığını taşıyor; tabağını iki kez dolduruyor, sana iki kez daha ekmek uzatıyor.', 'kerem_affedildi'],
    [N, 'Yemek bitiyor. Feride terasın kapısına, Kerem piyanonun taburesine bakıyor; ikisi de sana bakmıyor, ikisi de seni bekliyor.']],
    ipucu: 'Bu gece iki kişi aynı odada seni bekliyor. Birinin yanına gidersen, öteki bunu görecek. Üçünüz kalırsanız, kimse bir şey kazanmaz ama kimse bir şey kaybetmez.',
    choices: [
      { t: 'Feride’yle terasa çık.', to: 'h7a', set: 'feride_teras', guven: { feride: +1 } },
      { t: 'Kerem’in yanına, piyano taburesine otur.', to: 'h7a', set: 'kerem_piyano', guven: { kerem: +1 } },
      { t: 'Bulaşığa geç: “Üçümüz yıkarız.”', to: 'h7a', set: 'uclu_sofra' }] },

  h7a: { set: 'yali', mood: 'gece', on: ['feride', 'kerem'], lines: [
    [N, 'Teras soğuk; Boğaz karanlık, karşı kıyı ışıl ışıl. Feride paltosunu sırtına atmış, korkuluğa yaslanmış ve sen yanındasın.', 'feride_teras'],
    ['feride', 'Bir haftada bir annem, bir kuzenim, bir halam, bir hırsızım, bir de sen oldun. Hangisinden başlayacağımı bilmiyorum.', 'feride_teras'],
    [N, 'Feride başını omzuna yaslayıp kaldırıyor ve yüzüne bakıyor; yakın, çok yakın. Nefesi buhar olup ikinizin arasında asılı kalıyor.', 'feride_teras'],
    ['feride', 'Annem hiç kimseyi öpmedi. Babamı bile, önümde. Ben de öyle büyüdüm sanırdım. Değilmişim.', 'feride_teras'],
    [N, 'Alnını alnına dayayıp bir süre öyle kalıyor, sonra geri çekilip burnunu kırıştırarak gülüyor. İçeride bulaşık yıkayan Kerem’in tabak sesleri biraz fazla yüksek geliyor.', 'feride_teras'],
    [N, 'Piyanonun taburesi bir haftadır olduğu gibi iki kişilik değil. Kerem kenara kayıp sana yer açıyor ve omuzlarınız değiyor.', 'kerem_piyano'],
    ['kerem', 'Bir şey çalayım mı? Çalamam. Hiç çalamam. Annem ders aldırdı, iki ay. Öğretmen bıraktı. “Bu çocuğun elleri başka işe” dedi. Ne işe, söylemedi.', 'kerem_piyano'],
    [N, 'Kerem tek parmağıyla bir tuşa, sonra bir başkasına basıyor; bir melodi değil, ama iki notanın arasında bir şey var. Sana bakıp bir nota daha çalıyor, bu sefer elinin üstünde senin elin.', 'kerem_piyano'],
    ['kerem', 'Karanlıktan korkuyorum, söylemiştim. Ama bu hafta karanlığa her girişimde sen öndeydin. Bir de... galiba artık o kadar korkmuyorum. Bu da senin suçun.', 'kerem_piyano'],
    [N, 'Terasın kapısında bir gölge, Feride, bir an bakıp mutfağa dönüyor ve bir bardağı biraz fazla sert bırakıyor.', 'kerem_piyano'],
    [N, 'Üçünüz lavabonun başındasınız: Kerem yıkıyor, Feride duruluyor, sen kuruluyorsun. Kerem bir tabağı düşürüyor, kırılmıyor; önce Feride, sonra Kerem gülüyor ve bir haftadır bu evde bu kadar gülen olmamıştı.', 'uclu_sofra'],
    ['feride', 'Annem derdi ki bulaşık yıkayan iki insan kavga etmez. Üç insan hiç etmez.', 'uclu_sofra'],
    ['kerem', 'Benim annem de derdi ki bulaşığı kim yıkarsa yemeği o seçer. Yarın yemeği ben seçiyorum.', 'uclu_sofra'],
    [N, 'Saat on bire geliyor. Yarın on üç kasım, duruşma; öbür gün on dört kasım. Elli beş yıl, otuz yıl, hepsi aynı geceye düşüyor.']],
    next: 'h8' },

  h8: { set: 'bahce', bolum: 'Gece yarısına doğru', mood: 'gece', on: ['feride', 'kerem', 'salih'], lines: [
    [N, 'Bahçede Salih sandalyesinde uyuyakalmış; battaniyesi omzundan kaymış, şapkası dizinde, yüzü piyanonun penceresine dönük.'],
    [N, 'Feride ile Kerem bir adım arayla, soğuktan ellerini ceplerine sokmuş duruyor. Kerem Feride’ye bir şey söylüyor ve Feride gülüyor; ne dediğini duymuyorsun, ama ikisinin aynı anda sana bakması söylüyor.'],
    [N, 'Battaniyesini düzeltiyorsun ve Salih uyanmıyor, yalnızca eli şapkasının kenarını sıkıp bırakıyor. Belki rüyasında bir tepsi taşıyor.'],
    [N, 'Feride bahçe duvarının yanında evine bakıyor ama dönmek istemiyor; Kerem arabasının yanında ama binmek istemiyor.'],
    [N, 'Gece yarısına on dakika var. Nermin bu gece tezgâhın başında olacak: gerçek vuruşlar, sonra tel, sonra nota; Feride’nin yarım bıraktığı şarkının son notası aşağıdan çalınacak.'],
    [N, 'Nermin alacakaranlıkta gülün dibine kadar yürümüştü. Bu gece onun sesini dinlemek başka; bir adım atmış birinin sesi bu.', 'alacakaranlik'],
    [N, 'Nermin gülün dibine gözleri kapalı yürümüştü. Bu gece belki gözleri kapalı vuracak ve sen yalnızca dinleyeceksin.', 'kendi_basina'],
    [N, 'Feride şarkıyı çalmış, son nota ses vermemişti. Bu gece o nota aşağıdan gelecek ve bir şarkı iki kattan, iki kuzenin elinden tamamlanacak.', 'sarki_calindi'],
    [N, 'Bir saat önce terasta alnı alnındaydı. Feride şimdi duvarın yanından sana bakıyor ve bakışında o bir saat var.', 'feride_teras'],
    [N, 'Bir saat önce piyanonun taburesinde elinin üstünde elin vardı. Kerem şimdi arabasının yanında, o elini ceketinin cebine sokmuş, orada tutuyor.', 'kerem_piyano']],
    ipucu: 'Gece yarısına dakikalar var. Kimin yanında beklediğin, bu gecenin kime ait olduğunu söyleyecek.',
    choices: [
      { t: 'Feride’nin yanına git. Elini tut.', to: 'h8a', set: 'feridenin_eli', guven: { feride: +1 } },
      { t: 'Kerem’in yanına git. Omzuna yaslan.', to: 'h8a', set: 'keremin_omzu', guven: { kerem: +1 } },
      { t: 'İkisine de iyi geceler de. Salih’in yanında, yalnız bekle.', to: 'h8a', set: 'yalniz_kaldi', guven: { salih: +1 } }] },

  h8a: { set: 'bahce', mood: 'gece', on: ['feride', 'kerem', 'salih'], lines: [
    [N, 'Feride’nin soğuk eli seninkiyle ısınıyor. İki evin arasında, duvarın yanında yalının piyanosunun penceresine bakıyorsunuz ve Feride “Kal” diye fısıldıyor; bu hafta için mi, bu gece için mi, söylemiyor.', 'feridenin_eli'],
    [N, 'Kerem arabasının yanında bakıp başını eğiyor. Kapıyı açmıyor; dirseklerini kapının üstüne dayayıp yalıya bakmaya devam ediyor.', 'feridenin_eli'],
    [N, 'Kerem’in omzu sıcak ve bir beden büyük ceketi içine iki kişi sığacak kadar geniş. Kımıldamıyor, nefesini tutuyor gibi; sonra yavaşça kolunu omzuna koyuyor.', 'keremin_omzu'],
    ['kerem', 'Bu kötü bir fikir. Yani zamanlama olarak. Yani her açıdan. Kımıldama ama.', 'keremin_omzu'],
    [N, 'Feride duvarın yanında bakıyor, sonra kendi tarafına geçiyor. Perdesi kapanmıyor; pencerenin önünde, karanlıkta, bir gölge oturuyor.', 'keremin_omzu'],
    [N, 'Feride’ye iyi geceler diyorsun; bir an bakıp anlıyormuş gibi gülümsüyor. Kerem’e de diyorsun; anlamıyormuş gibi, ama başını sallıyor.', 'yalniz_kaldi'],
    [N, 'Salih’in yanındaki taşa oturuyorsun. Salih bir gözünü açıp kimden söz ettiğini söylemeden “Doğru seçim” diyor ve gözünü yeniden kapatıyor.', 'yalniz_kaldi'],
    [N, 'Saat on ikiye bir dakika var. Bahçe sessiz, rüzgâr yok, yaprak bile kımıldamıyor; yalnızca deniz yalının temellerini yalıyor.']],
    next: 'h9' },

  h9: { set: 'yali', bolum: 'Gece yarısı', mood: 'gece', on: ['feride', 'kerem'], son: true, lines: [
    [N, 'Bahçeden içeri girerken kapının eşiğinde bir an duruyorsun. Bu evde bir haftadır her gece yarısı bir şey oldu ve bu gece de bekleyişin kendisi, salonun ortasında oturan bir misafir gibi ağır.'],
    [N, 'Salona giriyorsunuz. Piyanonun lambası yanık, kapağı kapalı ve herkes onun etrafında; Salih bile bahçeden gelip kapının pervazına dayanmış.'],
    [N, 'Saat on iki.'],
    [N, 'Tak. Ayaklarının altından, mahzenden, doğru yerden. Tak. Tak. Arası eşit, nefes gibi; Nermin’in vuruşları.'],
    [N, 'Bir haftadır bu sesi korkuyla dinledin, ama bu gece içini rahatlatıyor. Bir insanın orada, aşağıda, kendi sesiyle konuştuğunu bilmek.'],
    [N, 'Nermin’in yanında oturup yirmi bir vuruşu birlikte vurmuştun ve şimdi her vuruşta parmakların kendiliğinden kıvrılıyor.', 'dokudu'],
    [N, 'On dokuz. Yirmi. Yirmi bir.'],
    [N, 'Sessizlik. Herkes piyanoya bakıyor; şimdi tel çekilecek, o tuş kendi kendine inecek ve şarkının son notası salonu dolduracak.'],
    [N, 'Feride’nin eli kapağın kenarında, Kerem’in eli Feride’nin omzunun hemen üstünde havada, Salih’in eli pervazda. Herkesin eli bir yerde, bir şeyi tutuyor.'],
    [N, 'Bir saniye. İki. Üç.'],
    [N, 'Nota gelmiyor; bir haftadır, otuz yıldır her gece gelen nota.'],
    [N, 'Feride kapağı kaldırıp tuşa bakıyor; tuş kımıldamıyor. Feneri piyanonun içine tutuyorsun: çekiç, oluk ve tel.'],
    [N, 'Tel kesilmiş. Çekicin hemen altından, bir pensenin temiz kesiğiyle; ucu oluğun içinde gevşek, ölü bir solucan gibi kıvrılmış.'],
    [N, 'Aşağıda Nermin teli çekiyor; telin öbür ucunun deliğin içinde kıpırdayıp boşluğa çekildiğini hissediyorsun. Hiçbir şeye bağlı değil ve otuz yılda ilk kez Nermin’in sesi yukarı çıkmıyor.'],
    [N, 'S.H. levhasının çevresi de kazınmış; ince, taze çizikler. Bir maket bıçağının ucu levhanın kenarında dolaşmış, bir aralık aramış, bulamamış, ya da bulup açamamış.'],
    [N, 'Orhan bu akşam piyanoya uzanmış ama kapağa elini koyamamıştı. Oysa bu çizikler bu akşamdan eski; dün gece mi, hırsızlığın gecesi mi? Feride’nin evinden çıkıp bu salona mı girdi?'],
    [N, 'Mahzenden bir ses geliyor; bir çığlık değil, bir isim. Nermin merdivenin dibinden seni çağırıyor ve sesi korkmuş değil, öfkeli.'],
    ['feride', 'Annemin şarkısı. Son notası. Kesmişler. Bir şarkının sonunu kesmişler.'],
    [N, 'Basamağın tozundaki iz, zarfın kesiği, tehdit notunun R’si, Feride’nin aynasındaki daire ve bu gece bir tel. Bir haftadır aynı el, aynı gece saatlerinde, aynı sabırsızlıkla hep bir adım geride kaldı; bu gece bir adım öne geçti.'],
    [N, 'Salih kapının pervazında elini göğsüne bastırmış; doktor heyecan yok demişti. Başını sallıyor, iyiyim diyor başı, ama iyi değil.'],
    [N, 'Kerem telefonunu çıkarıp Zeynep’e yazmaya başlıyor, sonra duruyor ve pencereye bakıyor. Bahçenin dibinde, kayıkhanenin yanında bir ışık sönüyor.']],
    gelecek: 'Gelecek bölüm: Fırtına Öncesi. Yarın duruşma. Öbür gün on dört kasım. Tayfun piyanoyu satıyor, Orhan kâğıdı arıyor, ve bu gece Boğaz’a bir fırtına geliyor.' }
} };
