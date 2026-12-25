import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 4: "Yabancının İzi"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı. Kanon ve sezon planı: docs/GECE_KANON.md.
// Bir hafta bitti; ikinci hafta başlıyor. Şafakta basamaktaki yabancı iz, Tayfun Sabuncuzade'nin gelişi, tapu dairesinde 1951 şerhi
// (satış durur, imza on beş kasıma kalır), Tayfun'un teklifi (bir hafta daha bekçilik), Nermin'in "bir hafta daha" ricası, kutunun çift
// dibinden 1971 notu (L.), Feride'nin sofrası ve annesinin kutusundaki fotoğraf, Kerem kapıda.
// Bitiş: gece yarısı Nermin yanındayken bile yirmi bir vuruş gelir, aceleyle, bahçenin altından (`son: true`, delil aceleci_vurus).
// YENİ KARAKTER: tayfun (Tayfun Sabuncuzade, index.js ortak cast'ında). Mekânlar: mahzen, yali, resmi_daire (tapu), kuzguncuk_oda.
// Önceki bölümlerden okunan bayraklar: plan_tapu, plan_sir, plan_deniz, yaninda_feride, yaninda_kerem, yaninda_salih, cuzdani_okudu,
//   kerem_ortak, salihi_savundu, feride_davet, feride_uzak, gul_yapragi, deftere_bakti, zorladi, not_kaydirdi, dosyayi_okudu, keremi_sordu,
//   haliya_bakti, carpiya_bakti, basamagi_kaldirdi, iz_birakmadi, feridede_kaldi, el_ele, keremle_kaldi, mektubu_verdi, salihe_soyledi.
// Bu bölümün bayrakları (sonraki bölümler okur):
//   izi_cekti / dehlize_girdi / kapiyi_kapadi     şafakta yabancı izle ne yapıldı (izi_cekti: telefonla fotoğraf, ölçü)
//   tayfuna_yumusak / tayfuna_sert / tayfunu_yokladi   Tayfun'u nasıl karşıladın
//   kereme_iz / kereme_sustu / kerem_eli          arabada Kerem'e geceyi anlattın mı (kereme_iz: Kerem yabancı izi biliyor)
//   serh_kopya / tayfunu_izledi / kereme_destek   tapu dairesinde
//   tayfun_anahtar / kilide_hayir / kerem_sozlesme    Tayfun'un teklifi (hepsinde bekçilik bir hafta uzar)
//   nermine_soz / nermini_zorladi / lemani_sordu  Nermin'in "bir hafta daha"sı
//   notu_saliha / notu_nermine / notu_sakladi     çift dipteki 1971 notu kime gösterildi
//   feride_l / feride_yakin / anneyi_sordu        Feride'nin sofrasında
//   kerem_sofra / kerem_disarida / keremi_gonderdi    Kerem Feride'nin kapısında
// Gizli sayaçlar: sir (tayfunu_yokladi, tayfunu_izledi, izi_cekti), iz (serh_kopya, lemani_sordu, feride_l).
//
// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış d0soguk (gece yarısı, Nermin yanındayken vuruş); görev g4_iz, yan g4_yan.
//   d3 süreli karar (8 sn, varsayılan kerem_eli: bir şey dememek).
//   d4 bölündü (ilk iki satır d4’te) -> g4sira (sıra, koşullardan plan; bölümün uzun konuşması): sabah bahçede saçılan dosyayı memurun,
//     Kerem’in ve Tayfun’un avukatının kurallarıyla sırala -> g4sira_iyi / g4sira_kotu -> d4k (şerh, kararlar, delil serh); g4_dosya_dogru /
//     g4_dosya_karisik d9’da Kerem.
//   d6 bölündü -> g4ara (ara, mahzen plakası): tepsiyi ilk kez sen indiriyorsun, Salih’in otuz yıllık yerleri (rafta tozsuz dikdörtgen,
//     mumun dibinde “YAK, SONRA İN”, sandıkta Nermin’in teşekkür peçetesi) -> g4ara_iyi / g4ara_kotu -> d6k; g4_tepsi_yerinde /
//     g4_tepsi_yanlis d6k’da Nermin.
//   d7a/b/c -> g4feride (sohbet): akşam Feride yazıyor (aklından tatlı, Çengelköy kutusu) -> g4feride_iyi / _kotu -> d8;
//     g4_feride_birlikte / _sonra / _kapali d8’de Feride. Bayraklar bölüm içinde kalır; gizemin ipuçlarına dokunulmaz.

export const bolum4 = { start: 'd0soguk',
  onceki: [
    ['Şafakta tel titredi. Nermin: “O tel benim değil.”'],
    ['Duvarın ardındaki sesin adını kimseye söylemedin.', 'sir_tuttu'],
    ['Feride’nin penceresine el salladın. Nermin de gördü.', 'pencereye_el'],
    ['Üçüncü basamakta büyük, tuzlu bir erkek ayakkabısı izi. Yanında yeni bir tebeşir dairesi.'],
    ['Yokuşta siyah bir araba: kuzen Tayfun, tapudan üç saat önce gelmiş.']],
  gorevler: [
    { id: 'g4_iz', ad: 'Yabancının izi', alt: 'Bir hafta bitti, kimse gitmiyor. Basamaktaki iz kimin, tapuda ne yazıyor, kutunun dibinde ne var?',
      adimlar: [{ id: 'iz', ad: 'Basamaktaki ize bir şey yap' }, { id: 'tayfun', ad: 'Tayfun’u karşıla' }, { id: 'dosya', ad: 'Kerem’in dosyasını sırala' },
        { id: 'serh', ad: 'Tapuda şerhe bir şey yap' }, { id: 'kilit', ad: 'Tayfun’un teklifine cevap ver' }, { id: 'soz', ad: 'Nermin’in bir haftasına cevap ver' },
        { id: 'kutu', ad: 'Çift dipteki notu birine götür' }], gerek: 4,
      odul: { not: 'Gece Salih kulübenin kapısına tebeşirle değil, kömürle bir işaret çizdi: bir basamak, üstünde bir çarpı. Kendi işareti.' } },
    { id: 'g4_yan', ad: 'Ev senin', yan: true, alt: 'Salih hasta, tepsi sende. Bir sofra, bir kese kestane, bir kapı. Bu akşam kim içeri girecek?',
      adimlar: [{ id: 'kerem', ad: 'Arabada Kerem’e bir şey söyle' }, { id: 'tepsi', ad: 'Tepsiyi Salih’in yerine koy' }, { id: 'feride', ad: 'Feride’nin mesajına cevap ver' },
        { id: 'sofra', ad: 'Feride’nin sofrasında bir şey söyle' }, { id: 'kapi', ad: 'Kerem’e kapıyı aç ya da kapat' }], gerek: 3,
      odul: { not: 'Ertesi sabah tepside Nermin’in bir notu vardı: “Mercimek tuzluydu. Yine getir.”' } }],
  nodes: {
  d0soguk: { set: 'yali', mood: 'gece', soguk: true, lines: [
    [N, 'Gece yarısı. Salonda tek lamba. Kanepenin iki ucunda iki kişi, aralarında bir battaniye.'],
    [N, 'Bahçenin altından vuruşlar geliyor. Yirmi bir. Aceleyle.'],
    [N, 'Kirkit Nermin’in elinde değil. Nermin buradayken vuran kim?'],
    [N, 'Bundan önce bir şafak var. Üçüncü basamakta kuruyan yabancı bir iz.']],
    next: 'd1' },
  d1: { set: 'mahzen', bolum: 'Bölüm 4 · Yabancının İzi', mood: 'gergin', on: ['salih', 'nermin'], lines: [
    [N, 'Bir hafta bitti ama kimse gitmiyor. Üçüncü basamakta senin ayağından iki numara büyük, ıslak bir ayakkabı izi kuruyor. Yabancı birinin izi.'],
    [N, 'İz önce topuktan, sonra burundan soluyor. Geriye tabandaki tuz kalıyor: beyaz, ince, balık kılçığı gibi çizgiler.'],
    [N, 'Yukarıda zil ikinci kez çalıyor. Kuzen Tayfun, yani evi satan mirasçı, bahçe kapısını kendi anahtarıyla açmış ama yalının kapısını çalıyor. Nezaket mi, uyarı mı?'],
    [N, 'Salih merdivenin dibinde, avucu duvarda. Göğsünü tutmamak için çabaladığı her hâlinden belli.'],
    ['salih', 'Ben yukarı çıkarım. Tayfun Bey’i ben karşılarım. Sen burada beş dakika kal. Beş dakika. Sonra çık.'],
    [N, 'Nermin kapısının eşiğinde, hırkasını göğsünde sıkmış, yabancı izin geçtiği taşlara bakıyor. Taşlar kirlenmiş gibi.'],
    ['nermin', 'Biliyorum, bir hafta dedim. Vazgeçtim. Bir hafta daha ver bana. Bu sefer gerçekten bir hafta.'],
    [N, 'Bu cümleyi otuz yıl önce bir başkası da duymuştu. Salih’e bakıyorsun, Salih başını çeviriyor.'],
    [N, 'Ona tapuya benimle gel demiştin. Şimdi tapu üç saat ötede, Nermin ise gün ışığından bir adım daha geri çekiliyor.', 'plan_tapu'],
    [N, 'Sırrı saklarız demiştin. Ama sır artık sizin değil; bir yabancı bu merdiveni ezbere inmiş.', 'plan_sir'],
    [N, 'Merdivensiz bir yere git demiştin, kayık hâlâ rıhtımda. Ama dehlizdeki su, bu gece rıhtımı başka bir kayığın kullandığını söylüyor.', 'plan_deniz'],
    [N, 'Şafakta Feride’nin omzuna yaslanmıştın. Şimdi o yukarıda, elinde cezve, ne yapacağını bilmeden bekliyor.', 'yaninda_feride'],
    [N, 'Dehlizden esen havada deniz kokusuna bir koku karışmış: tıraş losyonu. Bu mahzende otuz yıldır kimse tıraş olmadı.']],
    ipucu: 'Beş dakikan var. İzi saklarsan elinde bir kanıt kalır, peşine düşersen bir yol, kapıyı kapatırsan bir insan.',
    choices: [
      { t: 'Telefonunla izi fotoğrafla, yanına kendi ayağını koyup ölç.', to: 'd1a', set: 'izi_cekti', adim: 'g4_iz.iz', guven: { sir: +1 } },
      { t: 'İzi dehlize kadar takip et.', to: 'd1b', set: 'dehlize_girdi', adim: 'g4_iz.iz' },
      { t: 'Nermin’i odasına sok, kapısını kapat, sürgüyü çektir.', to: 'd1c', set: 'kapiyi_kapadi', adim: 'g4_iz.iz', guven: { salih: +1 } }] },

  d1a: { set: 'mahzen', mood: 'gergin', on: ['nermin'], lines: [
    [N, 'Flaş mahzeni bir an bembeyaz yapıyor. Nermin gözünü kapatıp yüzünü duvara dönüyor; otuz yıldır böyle ışık görmemiş.'],
    [N, 'Ayağını izin yanına koyuyorsun. İzin burnu iki parmak daha uzun. Kırk dört, belki kırk beş numara; tekne güvertesinde giyilen kaymaz tabanlı ayakkabı.'],
    [N, 'Bir fotoğraf daha çekip tebeşir dairesine yaklaşıyorsun. Ekranda daire çarpıdan farklı, beyaz değil gibi. Ama ekran da yalan söyler, fener de.'],
    ['nermin', 'Sil onları. Hayır. Silme. Bilmiyorum. Bir fotoğrafta olmak nasıl bir şey, onu da bilmiyorum.'],
    [N, 'Telefonu cebine koyuyorsun ve cebin bir anda ağırlaşıyor; içinde artık bir yabancının ayak izi var.']],
    next: 'd2' },

  d1b: { set: 'mahzen', mood: 'gergin', on: ['nermin'], lines: [
    [N, 'Dehliz o kadar alçak ki eğilerek yürüyorsun. Tavandan inen damla ensende soğuk bir parmak gibi.'],
    [N, 'İzler çamura karışıyor. Bir yerde biri duvara tutunmuş; yosun iri bir avuç biçiminde silinmiş.'],
    [N, 'Kayıkhanenin rıhtımında Salih’in beyaz kayığı yerinde. Ama öbür uçtaki halkada taze kesilmiş bir halat sallanıyor. Biri burada başka bir kayık bağlamış, çözemeyip kesmiş.'],
    [N, 'Suyun üstünde gökkuşağı renkli ince bir motor yağı lekesi var. Oysa Salih’in kayığının motoru yok.'],
    ['nermin', 'Ben buradan otuz yıl çıktım, girdim. Bir kere bile ip kesmedim. İp kesen, geri gelmeyi düşünmeyendir. Ya da çok acele edendir.'],
    [N, 'Nermin dehlizin ağzında, rıhtıma çıkmıyor. Doğu ağardıkça bir adım geri çekiliyor.']],
    next: 'd2' },

  d1c: { set: 'mahzen', mood: 'gergin', on: ['nermin', 'salih'], lines: [
    [N, 'Nermin’in koluna dokununca irkiliyor, sonra seni tanıyor. Odasına geri giriyor ve kapı kapanmadan önce bir an sana bakıyor.'],
    ['nermin', 'Sürgüyü çekeyim mi? Otuz yıldır kimseden saklanmak için çekmedim onu. Kendimden saklanmak için çektim.'],
    [N, 'Pirinç sürgü o ince sesi çıkarıyor, sonra sessizlik. Öbür yüzde biri sırtını kapıya dayıyor.'],
    [N, 'Salih merdivenin ortasında durmuş seni izliyor. Bir şey söylemiyor ama yukarı çıkmadan önce ağır, sıcak elini bir an omzuna koyuyor.'],
    ['salih', 'Otuz yıl o kapıyı ben tuttum. Bu sabah sen tuttun. İyi tuttun.']],
    next: 'd2' },

  d2: { set: 'yali', mood: 'gergin', on: ['tayfun', 'salih'], lines: [
    [N, 'Salonda bir yabancı: uzun boylu, kır saçlı, deve tüyü paltolu. Paltosunu çıkarmamış, piyanonun önünde durmuş, kapağa bakıyor.'],
    [N, 'Elindeki gümüş çakmağın kapağını açıp kapatıyor. Tık. Tık. Ortada sigara yok; hiç yakmıyor, yalnızca açıp kapatıyor.'],
    ['tayfun', 'Siz {ad} olmalısınız. Bir hafta evime göz kulak oldunuz. Teşekkür ederim. Tayfun. Sabuncuzade.'],
    [N, 'Soyadını unvan gibi söylüyor, elini uzatmıyor. Gözleri seni, salonu, masadaki iki kahve fincanını tartıyor.'],
    [N, 'Feride arka kapıdan gitmiş. Fincanlardan biri onun, biri Nermin’in; Nermin’inkinin kenarında ince bir kök boyası izi.'],
    ['tayfun', 'İki fincan. Misafiriniz mi vardı? Bekçiler misafir ağırlamaz diye bilirdim. Neyse. Ev artık sizin sorununuz değil.'],
    [N, 'Çakmak kapanıyor, tık. Tayfun mahzen kapısına dönüyor. Taşlıkta tuzlu, ince bir çizgi var; senin mi, başkasının mı, belli değil.'],
    ['tayfun', 'Mahzen kapısının önü ıslak. Bekçimiz geceleri denize mi giriyor, Salih Usta?'],
    [N, 'Salih cevap vermiyor. Tayfun’un gülümsemesi gözüne çıkmıyor. Bu evde ilk kez biri mahzene korkmadan, düpedüz mal gibi bakıyor.'],
    ['tayfun', 'Saat dokuzda tapudayız. Alıcı bekliyor, ben de bekliyorum. Babam bu evi hiç sevmezdi. Ben de sevmiyorum. Ama satmayı severim.'],
    [N, 'Piyanonun tozsuz kapağına bir parmağıyla dokunup parmağına bakıyor. Bir şey düşünüyor ve söylemiyor.'],
    [N, 'Duvardaki fotoğraflara dönüyor. Boş çerçevenin bıraktığı açık renkli izin önünde bir an duruyor.'],
    ['tayfun', 'Buradaki fotoğrafı babam kaldırtmıştı. Ben çocuktum. Kimin fotoğrafıydı, hiç söylemedi. Bu evde söylenmeyen şeyleri saymaya kalksan yirmi bir vuruş yetmez.'],
    [N, 'Yirmi bir sayısı ağzından kolayca çıkıyor. Kerem’den mi duydu, Salih’ten mi, başka birinden mi bilmiyorsun, ama biliyor.']],
    ipucu: 'Bu adam bu evin sahibi gibi konuşuyor. Ona nasıl davrandığın, onun sana ne kadar dikkat edeceğini belirleyecek.',
    choices: [
      { t: 'Kibar ol: “Hoş geldiniz. Kahve ister misiniz?”', to: 'd2a', set: 'tayfuna_yumusak', adim: 'g4_iz.tayfun' },
      { t: 'Soğuk ol: “Ev imzaya kadar bana emanet. Dokuzu dışarıda bekleyin.”', to: 'd2a', set: 'tayfuna_sert', adim: 'g4_iz.tayfun', guven: { salih: +1 } },
      { t: 'Yokla: “Gece biri mahzene girdi. Sizin bir haberiniz var mı?”', to: 'd2a', set: 'tayfunu_yokladi', adim: 'g4_iz.tayfun', guven: { sir: +1 } }] },

  d2a: { set: 'yali', mood: 'gergin', on: ['tayfun', 'salih'], lines: [
    ['tayfun', 'Kahve mi? Sağ olun. Ben kahveyi tapudan sonra içerim. Kazanılmış kahve daha güzel olur.', 'tayfuna_yumusak'],
    [N, 'Fincanlardan Nermin’inkini eline alıp kenarındaki kırmızı ize bakıyor, sonra fincanı yerine çok yavaş bırakıyor.', 'tayfuna_yumusak'],
    [N, 'Tayfun kaşını kaldırıyor; bir an kendi evinden kovulan adamın şaşkınlığı geçiyor yüzünden. Sonra gülüyor.', 'tayfuna_sert'],
    ['tayfun', 'Emanet. Ne güzel bir kelime. Babam da bu evi kendine emanet sanırdı. Peki. Dokuzda görüşürüz, bekçi.', 'tayfuna_sert'],
    [N, 'Salih’in bıyığı belli belirsiz kıpırdıyor; gülümseme değil bu, bir onay.', 'tayfuna_sert'],
    [N, 'Çakmak yarıda duruyor, kapak açık, Tayfun’un parmağı çarkın üstünde. İki saniye sonra kapak kapanıyor: tık, tık, iki kez.', 'tayfunu_yokladi'],
    ['tayfun', 'Biri mi girdi? Ne ilginç. Eski evler gece konuşur, emlakçımız öyle der. Belki bir kedi. Salih Usta’nın kedisi.', 'tayfunu_yokladi'],
    [N, 'Kedi. İlk sabah Salih de kedi demişti. Tayfun bunu nereden biliyor? Salih’in taş gibi yüzünden aynı şeyi düşündüğü belli.', 'tayfunu_yokladi'],
    [N, 'Tayfun kapıya yürüyor, eşikte durup mahzen kapısına son bir kez, sonra sana bakıyor.'],
    ['tayfun', 'Bir şey daha. Satış günü mahzen boş ve kilitli olacak. Kilit getirdim. Arabada. Salih Usta takar.'],
    [N, 'Kapı kapanıyor. Salih elini kapı koluna koyup bir süre öyle kalıyor, sonra sana değil, kapıya fısıldıyor.'],
    ['salih', 'Babası da böyle konuşurdu. Necdet Bey. Hiç bağırmazdı. Bağırmaya gerek duymazdı.']],
    next: 'd3' },

  d3: { set: 'yali', bolum: 'Sabah', mood: 'gergin', on: ['kerem'], sure: 8, lines: [
    [N, 'Sekizi çeyrek geçe Kerem geliyor: takım elbise, yamuk kravat, ıslak saç. Dosyayı düşürüyor, kâğıtlar bahçe yoluna konfeti gibi saçılıyor.'],
    [N, 'Toplamana yardım ediyorsun. Kerem’in elleri öyle titriyor ki bir kâğıdı iki kez yere düşürüyor.'],
    ['kerem', 'Uyumadım. Bu gece iskelede ne oldu, bilmiyorum. Bilmek istemiyorum. Yani istiyorum. Ama dokuzdan sonra.', 'yaninda_kerem'],
    ['kerem', 'Bu sabah dörtte yokuşun başındaydım. Arabada. Kornaya basmadım. Bir şey olmadı demek. Değil mi? Olmadı?', 'kerem_ortak'],
    ['kerem', 'Cüzdanı okumuştun. Salih Usta’ya yanlış bakmışım. Bu sabah ilk iş ondan özür dileyeceğim. Tapudan sonra. Ya da önce.', 'cuzdani_okudu'],
    ['kerem', 'Salih Usta’yı savunmuştun. Haklı mıydın, bilmiyorum. Ama bu sabah yüzüne bakınca haklı olduğunu düşündüm. Garip.', 'salihi_savundu'],
    ['kerem', 'Tayfun Bey seni de istiyor. Teslim tutanağı varmış. Bekçi olarak sen de imzalayacakmışsın. Evin sağlam teslim edildiğine dair.'],
    [N, 'Sağlam, öyle mi? Arka duvar kapı, basamağın altı posta kutusu, piyanonun içi zil. Bu ev saatin içi gibi; her şey bir şeye bağlı.'],
    [N, 'Arabaya biniyorsunuz. Kerem kontağı çevirecekken unutup ellerini direksiyonda bırakıyor ve sana dönüyor.'],
    ['kerem', 'Yüzün bembeyaz. Bir şey oldu. Bana söyle. Ya da söyleme. Ama bir şey oldu.']],
    ipucu: 'Kerem sana bakıyor. Ona ne anlatırsan, o bunu taşıyacak; kime taşıyacağını henüz bilmiyorsun.',
    choices: [
      { t: 'Anlat: “Bu sabah biri mahzene girdi. Bir yabancı. İzini gördüm.”', to: 'd3a', set: 'kereme_iz', adim: 'g4_yan.kerem', guven: { kerem: +1 } },
      { t: '“Tapudan sonra. Şimdi sür.”', to: 'd3a', set: 'kereme_sustu', adim: 'g4_yan.kerem' },
      { t: 'Bir şey deme. Elini direksiyondaki elinin üstüne koy.', to: 'd3a', set: 'kerem_eli', adim: 'g4_yan.kerem', varsayilan: true, guven: { kerem: +1 } }] },

  d3a: { set: 'yali', mood: 'gergin', on: ['kerem'], lines: [
    ['kerem', 'Bir yabancı mı? Mahzene mi? Nasıl? Kapı... Kapının kilidi yok. Tamam. Tamam. Bunu Tayfun Bey’e söylemeyelim. Ya da söyleyelim. Hayır. Söylemeyelim.', 'kereme_iz'],
    [N, 'Kerem bir an susuyor. Gözünü yoldan ayırmadan telefonuna bakıp ekranı ters çeviriyor; bir mesaj gelmiş olmalı, okumuyor.', 'kereme_iz'],
    [N, 'Kerem sorusunu geri almıyor, bekletiyor. Emlakçı sabrıyla. Bir de başka bir şeyle.', 'kereme_sustu'],
    [N, 'Kerem’in direksiyondaki eli önce kaskatı, sonra gevşiyor ve çekilmiyor. Vites değiştirirken bile bırakmıyor; vitesi senin elinle değiştiriyor.', 'kerem_eli'],
    ['kerem', 'Bu kötü bir fikir. Yani güvenlik açısından. Yani tamamen yanlış. Bırakma ama.', 'kerem_eli'],
    [N, 'Sahil sabah trafiğiyle dolu; iskelede simit, martı, korna. Bir haftada dünyanın bu kadar gürültülü olduğunu unutmuşsun.'],
    [N, 'Yan aynada yalı küçülüyor. Üst kattaki odanın perdesi aralık; bir an orada biri duruyor gibi. Sonra yokuş dönüyor.']],
    next: 'd4' },

  d4: { set: 'resmi_daire', bolum: 'Tapu, saat 09.00', on: ['tayfun', 'kerem'], lines: [
    [N, 'Tapu dairesi floresan ve kâğıt kokuyor: numaratör, plastik sandalyeler, köşede fokurdayan çay ocağı.'],
    [N, 'Tayfun en öndeki sandalyede bacak bacak üstünde. Yanında gri takımlı, hiç gülmeyen avukatı. Alıcının temsilcisi telefonda.'],
    [N, 'Numaratör kırk yediyi gösteriyor. Sizinki elli iki. Kerem dosyayı açıyor; sabah bahçe yolunda saçılan kâğıtlar şimdi kucağında karman çorman.']],
    next: 'g4sira' },

  // Mini oyun (sıra, koşullardan plan): saçılan dosyayı üç kişinin kuralıyla sırala. Bölümün uzun konuşması.
  g4sira: { set: 'resmi_daire', on: ['kerem', 'tayfun'], lines: [
    ['kerem', 'Sıra bozuldu. Sabah düştü. Memurlar sıra sever. Memurlar sıradan başka bir şey sevmez.'],
    [N, 'Gişedeki memur kimseye bakmadan sesleniyor: “Kimlikler en üstte. Harç makbuzu en altta. Parası ödenmemiş kâğıda bakmam.”'],
    ['kerem', 'Vekâletname kimlikten hemen sonra. Hocam öyle öğretti. Hocam da emlakçıydı. Batırdı ama.'],
    [N, 'Tayfun’un gri takımlı avukatı başını çevirmeden konuşuyor: “Eski tapu DASK’tan önce. Poliçe tapuya bakılarak kesilir.”'],
    ['tayfun', 'Avukatım bedava konuşmaz Kerem Bey. Bunu da hesaba yazın.'],
    ['kerem', 'Yazarım. Hangi sayfaya, bilmiyorum.'],
    [N, 'Tayfun gülümseyip çakmağını bir kere açıp kapatıyor. Tık.'],
    [N, 'Numaratör kırk dokuz. Kerem dosyayı sana uzatıyor; elleri titrediği için kâğıtlar kendi kendine hışırdıyor.']],
    ipucu: 'Kimlik en üstte, vekâlet hemen altında. Makbuz en dipte. Eski tapu ile DASK arasında tek bir kural var: önce tapu.',
    oyun: { tur: 'sira', soru: 'Kerem’in dosyasını gişeye sırayla diz.', hata: 3,
      kartlar: ['Kimlik fotokopileri', 'Vekâletname', 'Eski tapu', 'DASK poliçesi', 'Harç makbuzu'],
      sonucMetni: { dogru: 'Dosya kapanıyor, kenarları hizalı. Numaratör elli iki. Kerem ayağa kalkarken dizi titremiyor.', yanlis: 'Makbuz ortada, kimlik dipte. Numaratör elli iki. Kerem dosyayı kalkan gibi göğsüne bastırıyor.' } },
    choices: [
      { t: 'Dosyayı sıraladın.', to: 'g4sira_iyi', sonuc: 'dogru', set: 'g4_dosya_dogru', adim: 'g4_iz.dosya' },
      { t: 'Dosya karman çorman kaldı.', to: 'g4sira_kotu', set: 'g4_dosya_karisik' }] },

  g4sira_iyi: { set: 'resmi_daire', on: ['kerem', 'tayfun'], lines: [
    ['kerem', 'Sıralı. Hayatımda ilk kez bir dosyam sıralı.'],
    [N, 'Tayfun bir an dosyaya, bir an sana bakıyor. Bir bekçinin kâğıttan anlamasını hesaba katmamış gibi.']],
    next: 'd4k' },

  g4sira_kotu: { set: 'resmi_daire', on: ['kerem', 'tayfun'], lines: [
    [N, 'Memur dosyayı açıyor, kapatıyor, yine açıyor. “Bu dosya mı, salata mı?”'],
    ['kerem', 'Salata. Özür dilerim. Sabah düştü.']],
    next: 'd4k' },

  d4k: { set: 'resmi_daire', on: ['tayfun', 'kerem'], delil: 'serh', lines: [
    [N, 'Sıra geliyor, yaşlı bir memurun masasına oturuyorsunuz. Memur gözlüğünü burnunun ucuna indirmiş, klavyeye düşman gibi bakıyor.'],
    [N, 'Ekrandaki bir satırda kaşlarını kaldırıp duruyor, arkasındaki dolaptan kalın, yeşil bir cilt çıkarıp tozunu üflüyor.'],
    [N, 'Cildin sayfaları el yazısı, mürekkep kahverengiye dönmüş. Memur parmağıyla bir satırı takip ederken dudakları kıpırdıyor.'],
    [N, 'Bin dokuz yüz elli bir tarihli bir şerh. Memur yavaş yavaş okuyor: “Saadet Hanım vasiyeti gereğince taşınmaz kız evlatta kalır. Erkek evlat oturur, satamaz. Vasiyetin aslı malikte.”'],
    [N, 'Salona bir sessizlik çöküyor; çay ocağı bile susmuş gibi.'],
    ['kerem', 'Ama... bu şerh sistemde yoktu. Ben her kaydı çektim. İki kez.'],
    [N, 'Memur gözlüğünün üstünden Kerem’e bir babanın oğluna bakışıyla bakıyor; sabırlı ve biraz acıyan.'],
    [N, 'Sistemde yok çünkü hiç girilmemiş. Cilt elli yıl dolapta kalmış. Doksan altıda Rüştü Bey satmaya kalktığında da kimse açmamış. Ya da açtırmamışlar.'],
    [N, 'Memur başını kaldırıyor: vasiyetin aslı olmadan bu satış olmaz. Ya aslı getirilecek ya mahkeme şerhi kaldıracak.'],
    [N, 'Tayfun’un avukatı bir şey fısıldıyor ama Tayfun kımıldamıyor; çakmak avucunda, kapalı.'],
    [N, 'Kerem’in dosyasındaki taklit imzalı sözleşme geliyor aklına. Rüştü Bey de bu satıra mı takıldı? Kızının imzası değil, kızının kendisi lazımdı belki.', 'dosyayi_okudu'],
    [N, 'Kerem’in annesinin evi bu satırın altında titriyor. Dosyayı tutan parmak uçları bembeyaz.', 'keremi_sordu'],
    [N, 'Kız evlat. Saadet Hanım kim? Kaybolan bir kız, kızlarını bırakmayan bir ev, kızlara kalan bir yalı. Feride’nin annesinin masalı bir tapu cildinden çıkıyor.']],
    ipucu: 'Bu salonda üç kişi aynı satırı duydu ve her biri başka bir şey anladı. Sen hangisine bakarsan, onu anlayacaksın.',
    choices: [
      { t: 'Memurdan şerhin onaylı bir sureti iste.', to: 'd4a', set: 'serh_kopya', adim: 'g4_iz.serh', guven: { iz: +1 } },
      { t: 'Gözünü Tayfun’dan ayırma. Yüzü ne söylüyor?', to: 'd4b', set: 'tayfunu_izledi', adim: 'g4_iz.serh', guven: { sir: +1 } },
      { t: 'Kerem’in yanında dur. Komisyonu gözünün önünde eriyor.', to: 'd4c', set: 'kereme_destek', adim: 'g4_iz.serh', guven: { kerem: +1 } }] },

  d4a: { set: 'resmi_daire', on: ['tayfun', 'kerem'], lines: [
    [N, 'Memur seni süzüyor ve bir bekçinin bu kâğıdı neden istediğini soracak sanıyorsun. Sormuyor, fotokopi makinesine gidiyor.'],
    [N, 'Makine ısınırken arkanda bir tık sesi duyuluyor; Tayfun’un çakmağı bir kez açılıp kapanıyor, sonra bir daha.'],
    [N, 'Sureti eline aldığında kâğıt hâlâ sıcak, altında memurun mührü ve imzası var: bin dokuz yüz elli bir, Saadet Hanım, kız evlat.'],
    [N, 'Şerhin kenarında memurun fotokopiye almadığı el yazısı küçük bir not var. Göz ucuyla okuyorsun: “1971’de malik değişikliği talebi, reddedildi.”'],
    [N, 'Bin dokuz yüz yetmiş bir; kimse sana bu yıldan söz etmedi. Kâğıdı katlayıp iç cebine koyarken Tayfun’un gözü cebinde.']],
    next: 'd5' },

  d4b: { set: 'resmi_daire', on: ['tayfun', 'kerem'], lines: [
    [N, 'Kerem’in yüzü bembeyaz, alıcının temsilcisi telefonu kapatmış, avukat kaşlarını çatmış. Herkes şaşkın.'],
    [N, 'Tayfun hariç. Memur satırı okurken başını bir kez bile kaldırmadı, oysa bir cümleyi ilk kez duyan biri başını kaldırır.'],
    [N, 'Çakmak avucunun içinde ve başparmağı kapağın kenarını sakin, ritmik okşuyor, tıpkı saydığın vuruşlar gibi.'],
    [N, 'Sonra avukatına eğilip bir şey söylüyor. Dudaklarını okuyamıyorsun ama kısa bir kelime seçiyorsun: aslı.'],
    [N, 'Tayfun bu şerhi biliyordu. Belki o yüzden bu kadar acele etti; cilt dolaptan çıkmadan satışı bitirmek istedi.'],
    [N, 'Göz göze geliyorsunuz ve Tayfun gülümsüyor. Bu sefer gülümsemesi gözlerine kadar çıkıyor ve o gözlerde zerre şaşkınlık yok.']],
    next: 'd5' },

  d4c: { set: 'resmi_daire', on: ['tayfun', 'kerem'], lines: [
    [N, 'Kerem dosyasını baştan sona, sonra sondan başa karıştırıyor; bulamayacağını bile bile şerhi arıyor.'],
    [N, 'Elini sırtına koyunca Kerem duruyor, derin bir nefes alıyor ve omuzlarının bir karış indiğini hissediyorsun.'],
    ['kerem', 'Annemin evinin peşinatı. Şu anda bir dolabın içinde, elli yıllık bir ciltte, bir satırın altında kaldı.'],
    ['kerem', 'Komik, değil mi? Ben bu evi satamadığım için üzülmem gerekirken içimde bir yer seviniyor. Bir yer “oh” diyor. Senin yüzünden. O evin yüzünden.'],
    [N, 'Kerem gözleri nemli gülüyor. Dosyayı yine kalkan gibi kucağına bastırıyor. Ama bu sefer kalkanın arkasında sen de varsın.']],
    next: 'd5' },

  d5: { set: 'resmi_daire', on: ['tayfun', 'kerem'], lines: [
    [N, 'Merdivenlerde Tayfun seni yakalıyor. Kerem birkaç basamak aşağıda, alıcıyla telefonda, elini havada sallıyor.'],
    ['tayfun', 'Bir aksilik. Eski evler eski kâğıt çıkarır. Avukatım bir haftada halleder. Mahkemeye başvuruyoruz bugün. Aslı olmayan şerh kalkar.'],
    ['tayfun', 'Yeni tarih on beş kasım. Sabah dokuz. Noteri yalıya getireceğim; tapu dairesinin floresanlarını bir daha görmek istemiyorum.'],
    [N, 'On beş kasım: taklit imzanın tarihi, Nermin’in kaybolduğu gecenin sabahı. Tayfun bu tarihi rastgele mi seçti?'],
    ['tayfun', 'Sizden bir ricam var. Bir hafta daha kalın. Sigorta evde birini istiyor. Ücretinizi iki katına çıkarırım. Salih Usta’ya güvenim tam değil. Size tam.'],
    [N, 'Bunu söylerken sana bakmıyor; Boğaz’ın öbür ucuna, yalının yönüne bakıyor, sanki buradan görebiliyormuş gibi.'],
    ['tayfun', 'Tek şartım şu: mahzen kilitli kalacak. Kilidi bugün taktırıyorum. Anahtarı bende, bir tanesi de sizde. Başkasında değil. Salih Usta’da hiç değil.'],
    [N, 'Bir hafta daha. Nermin de aynısını istemişti; iki ayrı insan, iki ayrı sebeple, aynı yedi günü senden istiyor.'],
    [N, 'Hayır dersen yerine Tayfun’un seçtiği biri gelir ve o biri de mahzen kapısına bir mal gibi bakar.']],
    ipucu: 'Kalacaksın, bu belli. Ama hangi anahtarı cebine koyduğun, kime karşı sorumlu olduğunu belirleyecek.',
    choices: [
      { t: 'Kabul et, Tayfun’un uzattığı anahtarı al.', to: 'd5a', set: 'tayfun_anahtar', adim: 'g4_iz.kilit' },
      { t: '“Kalırım. Ama mahzene kilit yok. Salih Usta’nın kuralı var.”', to: 'd5a', set: 'kilide_hayir', adim: 'g4_iz.kilit', guven: { salih: +1 } },
      { t: '“Kalırım. Ama sözleşmeyi Kerem’le yaparım, sizinle değil.”', to: 'd5a', set: 'kerem_sozlesme', adim: 'g4_iz.kilit', guven: { kerem: +1 } }] },

  d5a: { set: 'resmi_daire', on: ['tayfun', 'kerem'], lines: [
    [N, 'Tayfun cebinden parlak, yeni bir pirinç anahtar çıkarıyor. Avucuna bırakırken parmaklarına değmemeye özen gösteriyor.', 'tayfun_anahtar'],
    ['tayfun', 'Güzel. Akıllı insanlarla çalışmayı severim. Kilidi öğlen bir usta takacak. Siz de başında durursunuz.', 'tayfun_anahtar'],
    [N, 'Anahtar avucunda ağır. Açacağı kapının arkasında Tayfun’un bilmediği, ya da bildiği, bir insan yaşıyor.', 'tayfun_anahtar'],
    [N, 'Tayfun bir an sana bakıp kısa, kuru bir gülüşle gülüyor.', 'kilide_hayir'],
    ['tayfun', 'Bir bahçıvanın kuralı. Peki. Kilit yok. Ama mahzene bir şey olursa, sizden bilirim. Sizden ve Salih Usta’dan.', 'kilide_hayir'],
    [N, 'Kazandın mı kaybettin mi? Tayfun bir şeyi kolay bıraktı. Kolay bırakan, başka yerden alacağını bilendir.', 'kilide_hayir'],
    ['kerem', 'Ben mi? Benimle mi? Olur. Yani olur. Sözleşme yazarım. Öğlene. Kahveyle birlikte.', 'kerem_sozlesme'],
    [N, 'Tayfun kaşını kaldırıp Kerem’e bakıyor. Kerem önce küçülüyor, sonra bir santim dikleşiyor. Bir santim de olsa.', 'kerem_sozlesme'],
    ['tayfun', 'Emlakçımız bekçi de oldu. Ne güzel. Herkes terfi ediyor bu hafta.', 'kerem_sozlesme'],
    [N, 'Tayfun arabasına biniyor ve kapıyı kapatmadan önce durup sana sesleniyor.'],
    ['tayfun', 'Bu arada. Alıcının mimarı yarın gelecek. Orhan Bey. Bahçeye, temele bakacak. Ona yardımcı olun. Kayıkhaneyi de görmek istiyor. Çok meraklı bir adamdır.'],
    [N, 'Kayıkhane. İlk gün Kerem de söylemişti; mimar evi hiç görmeden kayıkhaneye açılan eski kapıyı soruyormuş.']],
    next: 'd5b' },

  d5b: { set: 'yali', bolum: 'Öğle', mood: 'gergin', on: ['salih', 'feride'], lines: [
    [N, 'Öğlen kapıda bir çilingir minibüsü. Çilingir genç, sakızlı, kulağında kulaklık; elinde ağır bir asma kilit, bir matkap.', 'tayfun_anahtar'],
    [N, 'Salih gülün dibinden izliyor. Matkap yeşil kapının pervazına girerken yüzü cenazedeki adam gibi. Otuz yıl kilitsiz kalan kapı on dakikada kilitleniyor.', 'tayfun_anahtar'],
    [N, 'Çilingir bir anahtarı sana veriyor, birini “Tayfun Bey’e” diye zarfa koyuyor. Üçüncüsünü kendi cebine atıyor: “Yedek, bizde durur.”', 'tayfun_anahtar'],
    [N, 'Öğlen kapıda bir çilingir minibüsü. Tayfun Bey’in vazgeçtiğini söylüyorsun, çilingir sakızını patlatıp gidiyor.', 'kilide_hayir'],
    [N, 'Salih minibüs gidince kulübesinin kapısına yaslanıp gözlerini kapatıyor. Bir iki dakika sonra tek kelime: “Sağ ol.”', 'kilide_hayir'],
    [N, 'Öğlen kapıda bir çilingir minibüsü. Kerem telefonda çilingire “Sözleşmede kilit yok, bekçinin onayı lazım” diyor. Çilingir bir şey anlamıyor ama gidiyor.', 'kerem_sozlesme'],
    [N, 'Salih başını iki yana sallıyor. Bir emlakçının bahçıvanın kapısını koruması, buna alışamamış.', 'kerem_sozlesme'],
    [N, 'Salih seni kulübesine çağırıyor. Soba yanıyor, içerisi sıcak ve sedirin üstünde ikisi yeni, eczane etiketli ilaç kutuları var.'],
    ['salih', 'Bugün tepsiyi sen indir. Ben inemem. Kalbim değil. Dizlerim. Kalbim de. İkisi birden.'],
    [N, 'Mutfaktan tepsiyi getirip örtüyü özenle örtüyor, kenarına lavanta iliştiriyor. Elleri tepsinin kenarında kalıyor; bırakmak istemiyor.'],
    ['salih', 'Mercimek. Ekmek. Lokum. Lokumu sever, söylemez. Bir de kâğıt yazdım. Okuma. Okusan da bir şey olmaz ya. Okuma yine de.'],
    [N, 'Feride duvarın üstünden boynunu uzatmış: önce başparmak yukarı, sonra aşağı, sonra omuz silkme. Tapu ne oldu, diyor.'],
    [N, 'Duvara gidip anlatıyorsun: şerh, Saadet Hanım, kız evlat, on beş kasım. Feride dinlerken parmakları taşın üstündeki yosunu kazıyor.'],
    ['feride', 'Kız evlat. Annem bu evin kızlarını hep söylerdi. Kızlarını bırakmaz derdi. Belki yanlış anlamışız. Belki ev kızlarını bırakmıyor değil, kızlarından başkasına gitmiyor.'],
    [N, 'Bunu söyledikten sonra kendi cümlesinden ürkmüş gibi susuyor, sonra duvardan inerken “Akşam yemekte” diyor. “Unutma.”']],
    next: 'd6' },

  d6: { set: 'mahzen', bolum: 'Öğleden sonra', mood: 'gergin', on: ['nermin'], lines: [
    [N, 'Öğleden sonra tepsiyi sen indiriyorsun. Salih sabahtan beri göğsünü ovarak kulübede uzanıyor; tepsiyi ilk kez sana verdi.'],
    [N, 'Birinci, ikinci, üçüncüyü atla. Tepside mercimek, ekmek, lokum ve Salih’in büyük harfleriyle: “BUGÜN TAPU YOK. EV SENİN.”'],
    [N, 'Mahzenin dibinde duruyorsun. Tepsiyi nereye koyacağını kimse söylemedi. Salih otuz yıldır bir yere koyuyordu.']],
    next: 'g4ara' },

  // Mini oyun (ara): Salih’in otuz yıllık tepsi düzeni. Gizemle ilgisi yok; bir bekçinin alışkanlıkları.
  g4ara: { set: 'mahzen', mood: 'gergin', on: [], lines: [
    [N, 'Mum titriyor. Otuz yıl aynı saatte aynı merdivenden inen bir adam bu taşlarda bir iz bırakmıştır.']],
    ipucu: 'Bir tepsi her gün aynı yere konunca orada toz tutmaz. Bir de Salih her şeyi yazar; büyük harflerle.',
    oyun: { tur: 'ara', soru: 'Tepsiyi Salih’in yerine koymak için onun izlerini bul.', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'sag_raf', ad: 'Sağ raf', t: 'Rafın kenarında tepsi genişliğinde tozsuz bir dikdörtgen. Otuz yıl aynı yer, aynı saat.' },
        { yer: 'mum', ad: 'Mum', t: 'Mumun dibinde yarım bir kibrit kutusu. Üstünde Salih’in büyük harfleri: “YAK. SONRA İN.”' },
        { yer: 'sandik', ad: 'Sandık', t: 'Sandığın üstünde dünden kalma boş bir tabak, yanında katlanmış bir peçete: “Teşekkür.” Nermin’in eğik yazısı.' },
        { yer: 'sol_raf', ad: 'Sol raf', bos: true, t: 'Turşu kavanozları. Birinin etiketinde 1998 yazıyor. Açmaya cesaret edemiyorsun.' },
        { yer: 'zemin', ad: 'Taş zemin', bos: true, t: 'Taşlar soğuk. Bir örümcek tepsiye senden önce varmak için koşuyor. Kazanıyor.' }],
      sonucMetni: { tamam: 'Tepsi rafta, tozsuz dikdörtgenin tam içinde. Mum yanık. Kapı aralık.', eksik: 'Tepsiyi taşa koyuyorsun. Mercimek bir kere sallanıyor.' } },
    choices: [
      { t: 'Tepsiyi Salih’in yerine koydun.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_tepsi_yerinde', adim: 'g4_yan.tepsi' },
      { t: 'Tepsiyi bir yere koydun.', to: 'g4ara_kotu', set: 'g4_tepsi_yanlis' }] },

  g4ara_iyi: { set: 'mahzen', mood: 'gergin', on: [], lines: [
    [N, 'Kibriti kutuya geri koyuyorsun, harfler yukarı bakacak şekilde. Salih yarın baktığında bir şeyin yerinden oynamadığını bilsin.']],
    next: 'd6k' },

  g4ara_kotu: { set: 'mahzen', mood: 'gergin', on: [], lines: [
    [N, 'Kapının ardından bir öksürük. Nermin tepsinin yere konduğunu sesinden anlamış; otuz yıldır tepsi yere inmemiş.']],
    next: 'd6k' },

  d6k: { set: 'mahzen', mood: 'gergin', on: ['nermin'], lines: [
    [N, 'Kapı aralık ve Nermin tezgâhın başında, kirkit elinde ama vurmuyor. Yarım halının merdiveninin başındaki fenerli figüre bakıyor.'],
    [N, 'Odayı ilk kez gündüz görüyorsun. Soba alçak yanıyor, tavandan sarkan lavanta demetleri dönüyor. Duvardaki saatin akrebi yok, sadece yelkovanı var.', 'deftere_bakti'],
    [N, 'Dün gece omuz attığın kapının iç yüzünde, sürgünün altında taze bir çizik. Nermin yünle silmeye çalışmış; silinmemiş, parlamış.', 'zorladi'],
    [N, 'Kaydırdığın kâğıt tezgâhın kenarına kırmızı bir iplikle bağlanmış: “Yarın gece. Söz.”', 'not_kaydirdi'],
    ['nermin', 'Salih’in yazısı bugün titrek. Ona bir şey olmuş. Söyleme. Biliyorum. Otuz yıldır yazısından hastalığını okurum.'],
    [N, 'Tepsiyi tezgâhın yanına bırakıyorsun. Nermin “Ev senin” yazısını okuyor, bir daha okuyor ve kâğıdı göğsüne bastırıyor.'],
    ['nermin', 'Tepsiyi önce Salih’in rafına koymuşsun, sonra içeri getirmişsin. Salih de öyle yapar. Bunu kimse bilmez.', 'g4_tepsi_yerinde'],
    ['nermin', 'Tepsi taşa inmiş. Sesinden bildim. Fark etmez. Ediyor ama, fark etmez.', 'g4_tepsi_yanlis'],
    ['nermin', 'Ev benim. Otuz yıldır kimse bunu bana yazmamıştı.'],
    [N, 'Ona tapudaki şerhi, Saadet Hanım’ı, kız evladı anlatıyorsun ve Nermin dinlerken kirkiti elinden bırakıyor.'],
    ['nermin', 'Saadet Hanım babaannemin annesi. Paşanın kızı. Bu evin hanımı. Evi kızlarına bırakmış, oğullarına değil. Bunu bilmiyordum. Babam da bilmiyordu, sanırım.'],
    ['nermin', 'Bilseydi o gece beni üçüncü basamakta yakalamazdı. Ya da daha sıkı yakalardı.'],
    [N, 'Yatağın ayak ucunda, duvara yarı gömülü, paslı, fırın kapağı kadar küçük demir bir kapak var.'],
    ['nermin', 'O mu? Halamın kapısı. Annem öyle derdi. Leman halam. Ben doğmadan boğulmuş. On yedi yaşındaymış. Annem o kapıyı hiç açtırmazdı. Ben de hiç açmadım. Otuz yılda bir kere bile.'],
    [N, 'Feride’nin “her kuşakta bir kız kaybolur” masalı şimdi bir duvarda, demir kapak olarak duruyor.'],
    ['nermin', 'Bir hafta. Sabah sana bir hafta dedim. Söz verir misin? Bir hafta sonra gün ışığına çıkacağım. Ya da çıkamayacağımı kabul edeceğim. Ama bir hafta.']],
    ipucu: 'Nermin bir söz istiyor. Ona söz verirsen bir güven, onu zorlarsan bir korku, halasını sorarsan bir kapı kazanırsın.',
    choices: [
      { t: '“Söz. Bir hafta. Bu sefer gerçekten.”', to: 'd6a', set: 'nermine_soz', adim: 'g4_iz.soz', guven: { salih: +1 } },
      { t: '“Bir hafta çok. Tayfun beklemeyecek. Yarın çık.”', to: 'd6a', set: 'nermini_zorladi', adim: 'g4_iz.soz', guven: { salih: -1 } },
      { t: '“Önce Leman’ı anlat. Halanı.”', to: 'd6a', set: 'lemani_sordu', adim: 'g4_iz.soz', guven: { iz: +1 } }] },

  d6a: { set: 'mahzen', mood: 'gergin', on: ['nermin'], lines: [
    [N, 'Nermin kırmızı bir yün ipliği koparıp kendi bileğine bağlıyor, bir tane de senin bileğine. Düğüm küçük, sıkı.', 'nermine_soz'],
    ['nermin', 'Söz düğümü. Annem öğretti. Çözülürse söz bozulmuş demektir. Çözülmez ama. Ben bağladım.', 'nermine_soz'],
    [N, 'Nermin’in yüzü bir pencerenin kepengi iner gibi bir anda kapanıyor; kirkiti alıp tezgâha dönüyor.', 'nermini_zorladi'],
    ['nermin', 'Yarın. Herkes yarın der. Babam da yarın demişti. Yarın imzalayacaksın. Ben otuz yıldır yarına inanmıyorum.', 'nermini_zorladi'],
    [N, 'Bir süre sırtı sana dönük oturuyor. Sonra kirkit iniyor, tak, bir sıra oturuyor ve konuşma bitiyor.', 'nermini_zorladi'],
    ['nermin', 'Leman halam. Fotoğrafını bir kez gördüm. Babamın masasında, ters çevrilmiş bir çerçevede. Uzun boylu, gülerken burnunu kırıştıran bir kız.', 'lemani_sordu'],
    ['nermin', 'Annem derdi ki halam da halı dokurmuş. Benden önce. Bu tezgâhı belki o da kullandı. Bin dokuz yüz yetmiş bir. Bir kasım gecesi. İskeleden düşmüş. Necdet amcam görmüş, öyle anlatmış.', 'lemani_sordu'],
    ['nermin', 'Ben doğduğumda o çoktan bir masaldı. Bu evde kızlar önce masal olur, sonra kaybolur. Ya da önce kaybolur, sonra masal olur. Hangisi, bilmiyorum.', 'lemani_sordu'],
    [N, 'Demir kapağın kenarında, pasın altında, tırnakla kazınmış bir harf var; bir L mi, yoksa bir çizik mi, seçemiyorsun.'],
    [N, 'Nermin tepsideki kâğıdı katlayıp hırkasının cebine koyuyor ve sana bakıyor.'],
    ['nermin', 'Kutuyu boşalttın mı hiç? Basamağın altındakini. Ben otuz yıldır yalnızca en üstteki kâğıdı alırım. Dibine hiç bakmadım. Salih de bakmaz. İkimiz de korkarız galiba. Ne korkusu, bilmem.']],
    next: 'd7' },

  d7: { set: 'mahzen', mood: 'gece', on: [], delil: 'l_notu', lines: [
    [N, 'Akşam üçüncü basamağın önünde diz çöküyorsun. Yabancı tebeşir dairesi biraz silinmiş; biri basmış. Belki de sen.'],
    [N, 'Tahtayı kaldırıyorsun, lokum kutusu yerinde. Otuz yılın soruları, cevapları: yağdı mı, açtı mı, üşüyorum, yorgan getirdim.'],
    [N, 'Kutu boşalınca elinde beklediğinden ağır kalıyor. Dibine vuruyorsun; ses tok değil.'],
    [N, 'Çift dip. Basamağın altında sır, sırrın altında bir sır daha. Bu ev soğan gibi; her kat göz yaşartıyor.'],
    [N, 'Bıçakla kutunun dibini kaldırınca altında sararmış, katlanmış tek bir kâğıt çıkıyor. Nermin’in kâğıtlarından da eski; katları neredeyse yırtılmış.'],
    [N, 'Açıyorsun. Bu kez kurşun kalem değil mürekkep var, yuvarlak, aceleci, genç bir el yazısıyla.'],
    [N, '“İsmail, gidiyorum. Senet sarnıçta. Kızlara basamağı öğret. L.”'],
    [N, 'Altında bir tarih: on dört kasım bin dokuz yüz yetmiş bir.'],
    [N, 'Silinen tebeşir kolu yeniden çizilmiş; Salih çizmiş. Ama bu kâğıdı Salih de hiç görmemiş.', 'basamagi_kaldirdi'],
    [N, 'İlk gün bu tahtayı iz bırakmadan kaldırmıştın, bugün de öyle. Elin artık bu basamağı kutu kapağı gibi tanıyor.', 'iz_birakmadi'],
    [N, 'Elin titriyor. On dört kasım, ama Nermin’den yirmi beş yıl önce. L. Leman. Boğuldu denen kız. Boğulan biri “gidiyorum” demez ki.'],
    [N, 'İsmail kim? Senet, bugün tapu dairesinde duyduğun o kelime mi? Ve sarnıç; bu evin bir sarnıcı mı var?'],
    [N, 'Kızlara basamağı öğret. Yani bu kural Nermin’den önce de vardı. Basamak Nermin için yapılmamış; Nermin onu miras almış.'],
    [N, 'Kâğıdın arkasında silik bir çocuk resmi: kare, üçgen, kapı, içinde bir nokta. İlk gece mahzen kapısının iç yüzünde gördüğün işaretin aynısı.', 'carpiya_bakti'],
    [N, 'Yukarıda bahçe kapısı gıcırdıyor. Salih kulübesinden çıkmış, bir eli göğsünde, ağır ağır yalıya doğru yürüyor.']],
    ipucu: 'Bu kâğıt elli beş yıldır biri tarafından bulunmayı bekledi. Kime gösterirsen, o kişi bu evi başka türlü görecek.',
    choices: [
      { t: 'Salih’e göster. İsmail adını o tanıyabilir.', to: 'd7a', set: 'notu_saliha', adim: 'g4_iz.kutu', guven: { salih: +1 } },
      { t: 'Nermin’e götür. Bu onun halası.', to: 'd7b', set: 'notu_nermine', adim: 'g4_iz.kutu' },
      { t: 'Şimdilik kimseye gösterme. Cebine koy.', to: 'd7c', set: 'notu_sakladi', adim: 'g4_iz.kutu', guven: { sir: +1 } }] },

  d7a: { set: 'mahzen', mood: 'gece', on: ['salih'], lines: [
    [N, 'Salih merdivenin başında duruyor ve kâğıdı uzatıyorsun. Gözlüğünü takıp okuyor, çıkarıp siliyor, yeniden takıyor.'],
    ['salih', 'İsmail benim babam.'],
    [N, 'Bunu öyle sessiz söylüyor ki mahzenin taş duvarları bile yankılamıyor.'],
    ['salih', 'Babam bu bahçenin bahçıvanıydı. Ben doğmadan beş yıl önce... Hep bir şey anlatacak gibi olurdu. Anlatmadı. Öldüğü gece bana yalnızca bir şey söyledi. Basamağa basma, oğlum. O kızlar basmaz.'],
    ['salih', 'Ben sandım ki Nermin’i kastediyor. Nermin daha o zaman küçücüktü. Kızlar dedi. Çoğul. Ben hiç sormadım.'],
    [N, 'Salih merdivenin ikinci basamağına, üçüncünün hemen üstüne oturuyor ve kâğıdı dizinin üstünde tutuyor.'],
    ['salih', 'Otuz yıldır bu kutuyu babamdan miras sandım. Babam da birinden miras almış. Bu ev bizi kuşaklar boyu aynı kapının önüne dikmiş.']],
    next: 'g4feride' },

  d7b: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin kâğıdı iki eliyle alıp okuyor ve uzun süre bir şey söylemiyor. Sonra kâğıdı yüzüne yaklaştırıp kokluyor.'],
    ['nermin', 'Lavanta. Elli beş yıl sonra hâlâ. Annem lavantayı halamdan öğrenmiş, derdi. Ben sanırdım annemin âdeti.'],
    ['nermin', 'Gidiyorum diye yazmış. Boğulmamış. Gitmiş. Kaçmış. Benim gibi. Benden önce.'],
    [N, 'Sesli, kısa bir gülüşle gülüyor; gülüşü bir hıçkırığa dönüyor, onu da yutuyor.'],
    ['nermin', 'Kızlara basamağı öğret. Bana kimse öğretmedi. Ben kendim öğrendim. Ya da öğrettiler de ben duymadım. Bir zil, bir kutu, bir kâğıt. Bunlar benden önce de vardı. Ben yalnızca devam ettim.'],
    [N, 'Kâğıdı göğsüne bastırıp demir kapağa, halasının kapısına bakıyor. Bakışı değişmiş; korku değil artık, merak.']],
    next: 'g4feride' },

  d7c: { set: 'mahzen', mood: 'gece', on: [], lines: [
    [N, 'Kâğıdı katlayıp gömleğinin iç cebine koyuyorsun. Çift dibi yerine oturtuyor, kutuyu kapatıyor, tahtayı yerleştiriyorsun.'],
    [N, 'Bu evde herkesin bir sırrı var. Şimdi seninki de var: kimseye göstermediğin elli beş yıllık bir kâğıt.'],
    [N, 'Çıkarken fark ediyorsun: zil teli duvara girdiği yerde yeni çizilmiş. Biri teli oynatmaya çalışmış, beceremeyip bırakmış.'],
    [N, 'Bu sabahki yabancı basamağa bastı, zili çaldırdı, sonra telle oynadı. Neden? Bir dahaki gelişinde kimse duymasın diye mi?'],
    [N, 'Salih kapının ağzında sana bakıyor. Cebinde bir şey taşıdığını biliyor ama sormuyor. Sormamanın ustası.']],
    next: 'g4feride' },

  // Mini oyun (sohbet): akşam Feride yazıyor.
  g4feride: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Mahzenden çıkınca bahçe karanlık. Feride’nin mutfak penceresi yanık. Telefonun titriyor.']],
    ipucu: 'Feride bu akşam bir kutu açacak. Yanında biri olsun istiyor. Ona ne dersen, kutuyu öyle açacak.',
    oyun: { tur: 'sohbet', kim: 'feride', soru: 'Feride yazıyor.', akis: [
      ['feride', 'yemek hazır sayılır. kabak fırında. pilav düşünüyor'],
      ['feride', 'bir şey itiraf edeyim. annemin tatlı tarifini bulamadım. aklımdan yapıyorum. kötü olursa bir şey deme'],
      { secenek: [
        { t: 'Kötü olursa yine yerim.', y: 1, cevap: [['feride', 'bu bir iltifat mı tehdit mi']] },
        { t: 'Tarifi soracak biri var belki.', y: 0, cevap: [['feride', 'biliyorum kimi diyorsun. adını yazınca elim titriyor. sonra']] },
        { t: 'Ben tatlı yemem.', y: -1, cevap: [['feride', 'o zaman ikimizin payını ben yerim. sorun yok']] }] },
      ['feride', 'bu akşam annemin kutularından birini açacağım. çengelköy yazan. yanımda biri olsun istiyorum'],
      { secenek: [
        { t: 'Ben olurum. Birlikte açarız.', y: 1, sonuc: 'birlikte', cevap: [['feride', 'tamam. kutu da seni bekliyor']] },
        { t: 'Acele etme. Yemekten sonra.', y: 0, sonuc: 'sonra', cevap: [['feride', 'tatlıdan sonra. annem de öyle derdi. her şey tatlıdan sonra']] },
        { t: 'Açma. Bazı kutular kapalı kalsın.', y: -1, sonuc: 'kapali', cevap: [['feride', 'açacağım. sen yine de gel']] }] },
      ['feride', 'kapıyı aralık bırakıyorum. zile basma. komşular sayıyor']],
      sonucMetni: { birlikte: 'Feride bir kutu emojisi atıyor. Sonra bir anahtar.', sonra: 'Feride bir tatlı emojisi atıyor. Pasta, baklava değil.', kapali: 'Feride “görürüz” yazıyor. Görüşürüz değil, görürüz.' } },
    choices: [
      { t: 'Kutuyu birlikte açacaksınız.', to: 'g4feride_iyi', sonuc: 'birlikte', set: 'g4_feride_birlikte', adim: 'g4_yan.feride' },
      { t: 'Kutu tatlıdan sonra açılacak.', to: 'g4feride_iyi', sonuc: 'sonra', set: 'g4_feride_sonra', adim: 'g4_yan.feride' },
      { t: 'Feride’ye kutuyu açmamasını söyledin.', to: 'g4feride_kotu', set: 'g4_feride_kapali' }] },

  g4feride_iyi: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Karşıda mutfak penceresinin perdesi bir kere aralanıp kapanıyor. Feride bakmış, sen de bakıyordun.']],
    next: 'd8' },

  g4feride_kotu: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Telefonu cebine koyuyorsun. Karşıdaki mutfak penceresinin ışığı bir an sönüp yanıyor. Bir kapak açılmış, bir kapak kapanmış.']],
    next: 'd8' },

  d8: { set: 'kuzguncuk_oda', bolum: 'Akşam', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride’nin evi bu akşam başka kokuyor: tarçın, tereyağı, kızarmış soğan. Masada mum yok, avize bütün ampulleriyle yanıyor.'],
    ['feride', 'Söz vermiştim. Mercimek değil. Mum da yok. Düzgün bir yemek. Fırında kabak, pilav, bir de annemin tarifiyle bir tatlı. Tarifini bulamadım, aklımdan yaptım.', 'feride_davet'],
    ['feride', 'Bu gece benimle yemek ye. Dün bana evinde kal demiştin. Tehlikeli diye. Ben de bu gece sana evimde kal diyorum. Tehlikeli değil diye.', 'feride_uzak'],
    [N, 'Feride’nin saçında yine bir gül yaprağı var, bu sefer kurumuş; dünkü yaprak, saklamış.', 'gul_yapragi'],
    [N, 'Halı yerinde ama Feride bu akşam üstüne senin sandalyeni koymuş. Üstüne basabilesin diye mi, basmayasın diye mi, anlamıyorsun.'],
    ['feride', 'Onu gördüm. Nermin’i. Merdivenden inip yüzünü gördüm. Sana anlatamam ne hissettiğimi. Kırkına merdiven dayamış bir kadın olarak sekiz yaşındaki kendimi gördüm.'],
    ['feride', 'Bana “Hâlâ çalıyor musun?” dedi. Şarkıyı. Evet dedim. Otuz yıldır her gece. Bilmeden ona çalıyormuşum.'],
    [N, 'Feride bu sefer çorbasını karıştırıp bırakmıyor, gerçekten yiyor. Sen de. Bir haftadır ilk kez bir sofradan doymuş kalkıyorsun.'],
    [N, 'Tatlıdan sonra Feride dolaptan annesinin kutularından birini çıkarıyor. Kapağında solmuş bir kalemle “Çengelköy” yazıyor.'],
    ['feride', 'Birlikte açalım demiştin. Aç o zaman. Benim elim titriyor.', 'g4_feride_birlikte'],
    ['feride', 'Tatlıdan sonra demiştin. Tatlı bitti. Kimse beğenmedi ama bitti.', 'g4_feride_sonra'],
    [N, 'Feride kutuyu açmadan önce sana bakıyor. Açma demiştin. Yine de açıyor.', 'g4_feride_kapali'],
    ['feride', 'Bütün gün bunları karıştırdım. Nermin’i gördükten sonra annemin her şeyine başka bakıyorum. Bak.'],
    [N, 'Siyah beyaz, kenarları tırtıklı bir fotoğraf: yalının iskelesinde on altı on yedi yaşlarında bir kız. Saçları uçuşuyor, gülerken burnunu kırıştırıyor.'],
    [N, 'Fotoğrafın arkasında mürekkeple yazılmış: “L. 1969.”'],
    ['feride', 'Annemin kutusunda neden Sabuncuzadelerin kızının fotoğrafı var? Annem o evi hiç sevmezdi. Kapısından bile geçmezdi. Sevmediği bir evin kızının fotoğrafını neden saklar insan?'],
    [N, 'Cebindeki kâğıdı düşünüyorsun; aynı L, aynı yıllar.', 'notu_sakladi']],
    ipucu: 'Feride’nin elinde bir fotoğraf, senin elinde bir isim. Ona ne verirsen, gece onunla başka bir yere varacaksınız.',
    choices: [
      { t: 'L’nin notunu anlat: “Leman. Boğulmamış. Gitmiş.”', to: 'd8a', set: 'feride_l', adim: 'g4_yan.sofra', guven: { iz: +1 } },
      { t: 'Fotoğrafı bırak. Elini tut: “Bu gece yalnızca sen ve ben.”', to: 'd8a', set: 'feride_yakin', adim: 'g4_yan.sofra', guven: { feride: +1 } },
      { t: '“Annen nasıl biriydi? Nereden gelmişti?”', to: 'd8a', set: 'anneyi_sordu', adim: 'g4_yan.sofra' }] },

  d8a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Feride fotoğraf elinde dinliyor ve her kelimede önce fotoğrafa, sonra sana bakıyor: Leman, gidiyorum, senet, sarnıç.', 'feride_l'],
    ['feride', 'Gitmiş. Boğulmamış. Peki nereye gitmiş? Elli beş yıl. İnsan bir yere gitse, bir gün geri gelir. Değil mi?', 'feride_l'],
    [N, 'Feride fotoğrafı masaya koyuyor. Yüzü bir an kararıyor; bir düşünceyi düşünmemeye çalışıyor, beceremiyor.', 'feride_l'],
    [N, 'Elini tutuyorsun ve Feride fotoğrafı bırakıyor. Kutu açık kalıyor, kimse kapatmıyor.', 'feride_yakin'],
    ['feride', 'Bir haftadır her şey o evle ilgili. Bir akşam da başka bir şeyle ilgili olsun. Seninle mesela.', 'feride_yakin'],
    [N, 'Feride gülüyor, sonra bırakıyor; parmakları seninkilerin arasında. Uzanıp avizenin yarısını söndürüyor. Yarısı yeter.', 'feride_yakin'],
    ['feride', 'Annem mi? Çengelköy’den gelmiş. Babamla, balıkçı Rıza’yla evlenmiş, buraya taşınmışlar. Ben doğmadan sekiz yıl önce. Ailesi yokmuş. Hiç kimsesi. Hiç bayram ziyaretimiz olmadı.', 'anneyi_sordu'],
    ['feride', 'Bir de... annem hep sol bileğini kapatırdı. Bilezikle, saatle, uzun kolla. Bir yara izi varmış. İp izi. Çocukken sorardım, “Bir kapı kapandı üstüme” derdi. Ben masal sanırdım.', 'anneyi_sordu'],
    [N, 'Bir kapı kapandı üstüme. Nermin’in odasındaki demir kapak geliyor gözünün önüne: halamın kapısı.', 'anneyi_sordu'],
    [N, 'Kapı üç kez, kısa kısa çalıyor ve Feride irkiliyor. Saat on bir; bu saatte bu kapıyı kimse çalmaz.'],
    [N, 'Kapının camında bir beden büyük ceketli bir silüet, elinde bir kese kâğıdı. Kerem.']],
    next: 'd9' },

  d9: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'kerem'], lines: [
    ['kerem', 'Rahatsız etmiyorum, değil mi? Yalıya gittim, ışıklar kapalıydı. Salih Usta kulübeden “Feride Hanım’dalar” diye seslendi. “Dalar” dedi. Çoğul.'],
    ['kerem', 'Tapuda dosyamı sen sıralamıştın. Memur bana “düzenli çocuk” dedi. Annem duysa ağlar.', 'g4_dosya_dogru'],
    ['kerem', 'Tapudaki memur dosyama salata dedi. Bütün gün aklımdan çıkmadı. Kestane aldım, unutmak için.', 'g4_dosya_karisik'],
    [N, 'Kerem kese kâğıdını uzatıyor; içinde sıcak kestane var ve kâğıdın dibi buharla ıslanmış.'],
    ['kerem', 'Sözleşmeyi getirdim. Bekçilik sözleşmesini. İmzalaman lazım. Bir de... kestane. Kestaneyi sözleşme için getirmedim.', 'kerem_sozlesme'],
    ['kerem', 'Bir şey söylemem lazım. Tapudan sonra Tayfun Bey beni yemeğe çağırdı. Gitmedim. Ama çağırdı. İlk kez.'],
    [N, 'Feride kapının yanında, kollar kavuşmuş; önce kestaneye, sonra Kerem’e, sonra sana bakıyor. Hesap mı kıskançlık mı, ikisinin arası.'],
    ['feride', 'Gelin içeri, Kerem Bey. Yemek bitti ama tatlı kaldı. Aklımdan yaptım, kimse beğenmedi. Siz de beğenmezsiniz.', 'keremle_kaldi'],
    ['feride', 'Kestane mi? Ne kibar. Bizim mahallede kestaneyi ancak birinin gönlünü almak için getirirler.', '!keremle_kaldi'],
    [N, 'Kerem kızarıyor. Kesesi elinde eşikte duruyor, içeri adım atmıyor ve senin bir şey söylemeni bekliyor.'],
    [N, 'Sabah arabada elini tutmuştun. Kerem de hatırlıyor; gözü bir an ellerine kayıyor.', 'kerem_eli']],
    ipucu: 'Bir kapı eşiğinde iki insan sana bakıyor. Kimi içeri alırsan, kim dışarıda kalırsa, bu gece o hatırlanacak.',
    choices: [
      { t: '“Gir Kerem. Üçümüz oturalım.”', to: 'd9a', set: 'kerem_sofra', adim: 'g4_yan.kapi' },
      { t: 'Kerem’le kapının önüne çık, biraz konuş.', to: 'd9a', set: 'kerem_disarida', adim: 'g4_yan.kapi', guven: { kerem: +1, feride: -1 } },
      { t: '“Yarın konuşalım Kerem. Bu gece olmaz.”', to: 'd9a', set: 'keremi_gonderdi', adim: 'g4_yan.kapi', guven: { feride: +1, kerem: -1 } }] },

  d9a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'kerem?kerem_sofra', 'kerem?kerem_disarida'], lines: [
    [N, 'Kerem bu sefer halıyı görünce sıçramıyor; sandalyesini halının kenarına çekiyor.', 'kerem_sofra'],
    [N, 'Kestaneler soyuluyor, kabuklar tabakta birikiyor. Feride Kerem’e tatlıdan bir kaşık veriyor; Kerem’in gözleri büyüyor.', 'kerem_sofra'],
    ['kerem', 'Bu... bu çok güzel. Annemin yaptığına benziyor. Annem bunu Çengelköy’de bir komşusundan öğrenmiş.', 'kerem_sofra'],
    [N, 'Feride’nin kaşığı yarı yolda duruyor. Çengelköy; bu akşam bu kelime masaya ikinci kez düştü.', 'kerem_sofra'],
    [N, 'Sokak lambasının altında Kerem keseyi sana veriyor; eli boşalınca ceplerine sokuyor.', 'kerem_disarida'],
    ['kerem', 'Ben kıskanç biri değilim. Hiç olmadım. Bu akşam ilk kez yokuşta arabada oturup bir pencereye baktım ve “Orada ne konuşuyorlar?” dedim. Bu çok kötü. Bunu söylemem de kötü.', 'kerem_disarida'],
    [N, 'Arkanda perde kıpırdıyor; Feride bakmıyormuş gibi bakıyor. Kerem de görüp sesini alçaltıyor.', 'kerem_disarida'],
    [N, 'Kerem bir an sana bakıp başını sallıyor, kestaneyi uzatıp eşikten geri çekiliyor.', 'keremi_gonderdi'],
    ['kerem', 'Haklısın. Geç oldu. Sözleşme yarına kalır. Kestane soğumasın ama.', 'keremi_gonderdi'],
    [N, 'Kapı kapanıyor. Feride bir şey demeden bir kestane soyup yarısını sana veriyor; kabuğu avucunda sıcacık.', 'keremi_gonderdi'],
    [N, 'On ikiye çeyrek var. Nermin söz verdi: gece yarısını ilk kez mahzende değil, yukarıda, seninle karşılayacak.'],
    [N, 'Yalıya dönerken arkana bakıyorsun. Feride pencerede elini kaldırıyor; bu sefer fincan yok, yalnızca bir el.']],
    next: 'd10' },

  d10: { set: 'yali', bolum: 'Gece yarısı', mood: 'gece', on: ['nermin'], delil: 'aceleci_vurus', son: true, lines: [
    [N, 'Salon karanlık, bir tek piyanonun yanındaki lamba yanıyor. Nermin kanepenin bir ucunda, sen öbüründe; arada o battaniye.'],
    [N, 'Nermin merdivensiz yoldan, bahçe kapısından geldi. Kirkitini tezgâhın üstüne bıraktı. Otuz yılda ilk kez gece yarısı tezgâhın başında olmayacak.'],
    ['nermin', 'Garip. Saat on ikiye yaklaştıkça ellerim kaşınıyor. Kirkiti arıyor. Otuz yıl. Eller unutmaz.'],
    [N, 'Elindeki kırmızı yün ipliğini parmaklarına dolayıp çözüyor, dolayıp çözüyor.'],
    [N, 'Bileğindeki söz düğümüne bakıyorsun, Nermin de bakıyor. Düğüm yerinde.', 'nermine_soz'],
    [N, 'Feride’nin penceresinde de, Salih’in kulübesinde de ışık var. Bu gece kimse uyumuyor.'],
    [N, 'Saat on iki.'],
    [N, 'Nermin nefesini tutuyor, sen de. Bu gece vuruş gelmeyecek, çünkü vuran burada, yanında, elinde bir yün ipliğiyle oturuyor.'],
    [N, 'Tak.'],
    [N, 'Nermin’in parmaklarındaki iplik gerilip kopuyor ve iri, kapkara gözleri sana dönüyor.'],
    [N, 'Tak. Tak. Tak. Aşağıdan, ayaklarının altından geliyor ama mahzenden değil; daha uzaktan, bahçenin altından, denize doğru bir yerden.'],
    ['nermin', 'Bu ben değilim. Ben buradayım. Bu ben değilim.'],
    [N, 'Sayıyorsun: sekiz, dokuz, on. Bir şey yanlış. İlk gece sabır gibi gelen ses şimdi sabırsız. Aralar bir uzuyor bir kısalıyor; biri acele ediyor.'],
    ['nermin', 'Benim vuruşlarımın arası hep aynıdır. Annem öyle öğretti. Kalp gibi değil, nefes gibi. Bu nefes değil. Bu biri koşarken vuruyor.'],
    [N, 'On dokuz. Yirmi. Yirmi bir. Sessizlik.'],
    [N, 'Sessizliğin altında başka bir ses: metalin taşa sürtünmesi. Bir keski. Bir, iki. Vuruşların örttüğü ses buymuş. Yirmi bir biter bitmez o da susuyor.'],
    [N, 'Sessiz tuş kıpırdamıyor; kimse teli çekmedi. Ama biri bu evin gece yarısı dilini öğrenmiş ve örtü gibi kullanıyor.'],
    [N, 'Nermin kalkıp pencereye gidiyor ve camı açıyor. İçeri tuz, yosun ve uzaklardan bir motor sesi doluyor.'],
    ['nermin', 'Halamın kapısı. Bahçenin altında. Annem “Orası sarnıç, orası Leman’ın” derdi. Biri oraya giriyor. Benim sesimle.'],
    [N, 'Bahçede bir fener sallanıyor. Salih göğsünü tutarak kuru havuza yürüyor, eğilip kulağını taşa dayıyor.'],
    [N, 'Feride’nin ışığı sönüyor, bir dakika sonra paltosunu sırtına atıp bahçe duvarına koşuyor. Yarı yolda önce Salih’e, sonra salonun penceresine, sana bakıyor.'],
    [N, 'Nermin pencereden çekilmiyor. Otuz yılda ilk kez gece yarısı açık bir pencerede; elleri pervazda, kopmuş ipliğin iki ucu parmaklarında.'],
    ['nermin', 'Otuz yıldır bu ses beni korudu. Kimse inmedi, çünkü herkes korktu. Şimdi biri bu korkuyu bana karşı kullanıyor. Kendi sesimden korkacağım bir geceyi hiç düşünmemiştim.']],
    gelecek: 'Gelecek bölüm: Kayıp Senet. Bahçenin altında bir oda var ve biri Nermin’in sesiyle o odanın kapısını açmaya çalışıyor. Yarın sabah bir mimar gelecek. Kayıkhaneyi görmek istiyor.' }
} };
