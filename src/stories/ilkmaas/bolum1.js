import { N } from '../_ortak.js';

// Demli Mesai · Sezonluk dizi · Bölüm 1: "Seksen Altı Basamak"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: ev (Kurtuluş'taki ev; gece odan da burada), sokak (Karaköy, gündüz), ofis (ofis), kafe (Köşe Kahve).
// KARAKTERLER (index.js cast): anne, baba, defne, nurten, kaan, tolga, selma, arda.
// Ölçerler: kaan, arda (kalp), defne, anne (güven).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   kpss_canta / kpss_birak / kpss_baba       annenin koyduğu KPSS kitabı
//   merdiven_yaris / merdiven_birlikte / merdiven_once   Defne'yle merdivende
//   nurten_dinle / nurten_lokum / nurten_kaan  Nurten Abla'nın ilk dedikodusu
//   slogan_cesur / slogan_guvenli / slogan_ortak   Kaan'ın çay ocağı sınavı
//   kaan_itiraz / kaan_kabul / kaan_saka       kırmızı kaleme tepki
//   ogle_tolga / ogle_defne / ogle_kedi        öğle arası
//   arda_konus / arda_tanimaz / arda_kac       eski sevgiliyle ilk karşılaşma
//   gec_kal / eve_git                          ilk akşam
//   mezarlik_ac / mezarlik_sor / mezarlik_birak  (gec_kal) Kaan'ın çekmecesi
//   anneye_durust / anneye_yalan / anneye_sus  deneme süresini anneye söyledin mi

export const cast = {};

export const bolum1 = {
  start: 'a0',
  nodes: {
    a0: { set: 'ev', bolum: 'Bölüm 1 · Seksen Altı Basamak', on: ['anne', 'baba'], lines: [
      [N, 'İlk maaşına otuz bir gün var, annen ise KPSS kitabını çantana çoktan koymuş. Bu evde planlar senden önce kalkar.'],
      [N, 'Saat yedi. Mutfakta çaydanlık ıslık çalıyor, salonda radyo haberleri okuyor, sen de Kurtuluş’taki evin dar koridorunda ayakkabını bağlıyorsun; üçünüz de aynı telaştasınız.'],
      [N, 'Çantan kapının yanındaki sandalyede bekliyor. Dün gece içine bir defter, iki kalem ve şarj aleti koymuştun; şimdi fermuarı yarıya kadar açık ve içinden kalın, turuncu bir kitabın sırtı sana el sallıyor.'],
      [N, 'Sırtında kocaman harflerle yazıyor: Kamu Personeli Seçme Sınavı, Genel Kültur, Tamamı Çözümlü. Kültür kelimesinin şapkası bile düşmüş; genel kültür kitabı için cesur bir başlangıç, ne yalan söyleyeyim.'],
      ['anne', 'Koydum, evet. Bakma öyle. Öğle arası boş durursun, iki test çözersin. Reklam dediğin bugün var, yarın yok, {evlat}.'],
      [N, 'Annen mutfak kapısında, elinde bir saklama kabıyla duruyor. Kapağa sarı bir kâğıt yapıştırmış, kâğıtta o yuvarlak el yazısı: “Öğlen. Hepsini ye. Kimseye verme.” Bir yemek kabı için fazla resmi bir tebligat.'],
      [N, 'Baban salondaki koltukta gazetesini, kırk yıl postacılık yapmış biri nasıl katlarsa öyle katlıyor: önce ortadan, sonra köşeden, sonra bir kez daha. Sana bakmıyor, ama kulağı sende.'],
      ['anne', 'Dayın aradı dün. Tapuda bir sözleşmeli kadro açılacakmış. Sınav puanı yeterse konuşurmuş. Ben bir şey demiyorum, yalnızca söylüyorum.'],
      [N, 'Annenin “ben bir şey demiyorum” cümlesi, bu evde söylenmiş en uzun konuşmaların açılış cümlesidir. Bunu ikiniz de biliyorsunuz; baban da biliyor, o yüzden gazetenin arkasına biraz daha gömülüyor.'],
      ['baba', 'Bırak çocuğu hanım. İlk günü.'],
      ['anne', 'İlk günü diye söylüyorum ya. İlk gün insanın aklı açıktır.'],
      [N, 'Kabı sığdırmak için kitabı yerinden oynatman gerekiyor ve elin kitabın sırtına değiyor. Annen bakıyor, baban bakmıyormuş gibi yapıyor, çaydanlık ise hâlâ kimsenin onu kurtarmasını beklemeden ıslık çalıyor.'],
      [N, 'Kavanoz Reklam’dan gelen kabul mailini dün gece on dört kez okudun ve “Deneme süresi üç aydır” cümlesini annene bir kez bile okumadın. Şimdi şu kitabı ne yapacaksın?']],
      ipucu: 'Bir kitap yalnızca bir kitap değil; bu evde bir söz. Kimin sözünü çantanda taşıyacağın akşam yemeğinde hatırlanacak.',
      choices: [
        { t: 'Kitabı çantada bırak. Annen rahat etsin.', to: 'a0b', set: 'kpss_canta', guven: { anne: +1 } },
        { t: 'Kitabı çıkarıp kibarca masaya koy.', to: 'a0b', set: 'kpss_birak', guven: { anne: -1 } },
        { t: 'Annen dönünce kitabı babanın gazetesinin altına kaydır.', to: 'a0b', set: 'kpss_baba' }] },

    a0b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Kitap çantanda kalıyor. Fermuarı kapatırken annenin omuzları bir parmak aşağı iniyor; yanağına bir öpücük konduruyor, saçını düzeltiyor, sonra kusursuz olduğundan emin olmak için bir kez daha düzeltiyor.', 'kpss_canta'],
      ['anne', 'Aferin. Kimseye gösterme ama. Reklamcılar gülmesin sana.', 'kpss_canta'],
      [N, 'Kitabı yemek masasının ortasına, ekmek sepetinin yanına koyuyorsun. Annen önce kitaba, sonra sana bakıyor ve tek kelime etmeden çayını karıştırıyor; kaşık bardağın kenarına üç kez çarpıyor, ki bu evde üç çarpma uzun bir nutuk demektir.', 'kpss_birak'],
      ['anne', 'Peki. Masada dursun. Akşam gelince çözeriz.', 'kpss_birak'],
      [N, 'Annen mutfağa döner dönmez kitabı yavaşça babanın gazetesinin altına kaydırıyorsun. Baban gazeteyi bir milim kaldırıp kitabı içeri alıyor ve hiçbir şey olmamış gibi spor sayfasını açıyor; kırk yıllık postacı, emanet nasıl teslim alınır bilir.', 'kpss_baba'],
      [N, 'Kapıdan çıkarken babanın bıyığının altında bir şey kıpırdıyor. Gülümseme mi? Muhtemelen; baban kırk yıldır gülümsemelerini bıyığının altında, faizsiz bir hesapta biriktirir.', 'kpss_baba'],
      [N, 'Annen kapıya kadar geliyor, ayakkabılarının bağcığına bakıyor ve bir tanesini eğilip yeniden bağlıyor. Yirmi üç yaşındasın, ama annenin takviminde bugün hâlâ ilkokulun ilk sabahı.'],
      ['anne', 'Adını sorarlarsa tam söyle. Soyadını da. Patronun gözüne bak. Çok gülme, ciddiye almazlar. Az da gülme, kibirli sanarlar.'],
      ['baba', 'Gül. Ne kadar gülmek istersen o kadar gül.'],
      [N, 'Baban bunu salondan, gazetenin arkasından söylüyor. Annen dönüp bakıyor ama gazete kılını kıpırdatmıyor. Kapı arkandan kapanırken ikisinin aynı anda “Hayırlı olsun” dediğini duyuyorsun; kırk yıllık bir koro, provasız ama hep uyumlu.'],
      [N, 'Merdivenden inerken telefonun titriyor. Annen: “Saklama kabını unutma.” Unutmadın, çantanın sapında sallanıyor. Hemen ardından ikinci mesaj geliyor: “Kimseye verme.” Belli ki dolmalar için ayrı bir güvenlik protokolü var.'],
      [N, 'Apartmanın kapısında kapıcının kedisi oturuyor ve sana öyle bir bakıyor ki sanki o da biliyor: deneme süresi üç ay, dolmalar altı tane.']],
      next: 'a1' },

    a1: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Karaköy sabahın sekizinde martı ve egzoz kokuyor. Simitçinin tablası, balıkçının tezgâhı, bir kafenin önünde ters çevrilmiş sandalyeler arasından Haliç’in serin rüzgârı geçip ensene kadar sokuluyor.'],
      [N, 'Metrodan çıkınca kalabalık seni bir dalga gibi alıp sahile taşıyor. Herkesin elinde karton bir bardak, kulağında bir kulaklık var ve kimse kimseye bakmıyor; sen ise herkese bakıyorsun, çünkü ilk gün insan turist gibi olur.'],
      [N, 'Bir vitrinin camında kendini görüyorsun: gömleğin düz, saçın tam annenin istediği gibi, çantanın sapında da saklama kabı sallanıyor. Kabı içeri sokmayı düşünüyorsun, sonra vazgeçiyorsun; dolmaların da hava almaya hakkı var.'],
      [N, 'Rıhtım Han dört katlı, taş bir bina ve kapısının üstünde yarısı silinmiş bir tarih duruyor: 1911. Yanında pirinç tabelalar sıralanmış; bir avukat, bir mali müşavir, bir dövme stüdyosu ve en üstte, yeni ve parlak: Kavanoz Reklam, Kat 4.'],
      [N, 'Asansörün kapısına bantlanmış kâğıt sararmış, köşeleri kıvrılmış: “Asansör bakımdadır. Anlayışınız için teşekkür ederiz. Yönetim, Mart 2019.” Anlayış belli ki yıllardır gösteriliyor.'],
      [N, 'Merdivene adım attığın anda arkandan hızlı, düzenli topuk sesleri geliyor. Biri sana yetişiyor ve belli ki yetişmeyi seviyor.'],
      ['defne', 'Sen de Kavanoz’a mı? Stajyer? Ben de. Defne.'],
      [N, 'Defne elini uzatıyor; avucu soğuk, sıkışı kısa ve sert. Saçları sıkı bir at kuyruğunda, omzunda kalın bir çanta, elinde çelik bir termos, ceketinin cebinden de renk renk yapışkan notlar taşıyor. Kırtasiye reyonu gibi bir insan.'],
      ['defne', 'On dakika erken geldim. Sen de erkencisin. İyi. İkimizden biri kalacakmış, biliyorsun değil mi? Üç ay sonra.'],
      [N, 'Bunu hava durumu okur gibi söylüyor ve gülümsüyor. Gülümsemesi gözlerine kadar çıkmıyor, dudaklarında durup bekliyor; biraz da seni tartıyor.'],
      [N, 'Merdiven dar ve dönemeçli, basamakların ortası yüz yılda incelip çukurlaşmış. Kaç basamak var acaba? Defne’ye bakıyorsun, Defne de sana; ikiniz aynı anda bir adım atıyorsunuz.'],
      ['defne', 'Seksen altı basamak. Dün gelip saydım. Kim önce çıkarsa ilk kahveyi o seçer. Şaka. Ya da değil.']],
      ipucu: 'Bu merdiven üç ay boyunca her sabah orada olacak. Defne de.',
      choices: [
        { t: 'Koş. Bir basamak bile verme.', to: 'a1b', set: 'merdiven_yaris', guven: { defne: -1 } },
        { t: '“Yarışmayalım. Birlikte çıkalım, nefesimiz kalsın.”', to: 'a1b', set: 'merdiven_birlikte', guven: { defne: +1 } },
        { t: 'Kenara çekil. “Buyur, önden.”', to: 'a1b', set: 'merdiven_once' }] },

    a1b: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Koşuyorsun. Defne bir an şaşırıyor, sonra o da koşmaya başlıyor. Ellinci basamakta bacakların yanıyor, altmışıncıda Defne termosunu kolunun altına sıkıştırıyor; ilk iş gününe kardiyo ile başlamak kimsenin planında yoktu.', 'merdiven_yaris'],
      [N, 'Dördüncü kata bir adım önde varıyorsun. Defne nefes nefese arkandan geliyor ama gülüyor; bu sefer gülüşü gözlerine kadar çıkıyor, sonra hemen geri çekilip yerine oturuyor.', 'merdiven_yaris'],
      ['defne', 'Tamam. Bir sıfır. Not ediyorum.', 'merdiven_yaris'],
      [N, 'Cebinden sarı bir yapışkan not çıkarıyor, üstüne bir şey yazıp katlıyor ve termosunun kapağına yapıştırıyor. Ne yazdığını göremiyorsun; ama skor tabelası tutan bir insanın yazısı olduğu kesin.', 'merdiven_yaris'],
      [N, 'Yan yana çıkıyorsunuz, dar merdivende omuzlarınız ara sıra değiyor. Defne her katta durup kapıdaki tabelaları okuyor; avukatın adını, müşavirin adını, dövmecinin telefon numarasını, sanki sonra sınavı varmış gibi.', 'merdiven_birlikte'],
      ['defne', 'Babam eczacı. Annem de. Ben bu işe girince ikisi de üç gün konuşmadı. Seninkiler?', 'merdiven_birlikte'],
      [N, 'Ne diyeceğini düşünürken dördüncü kata varıyorsunuz. Defne cevap beklemiyor, onun yerine pembe bir yapışkan not uzatıyor. Üstünde yalnızca bir kelime var: “Ortak?”', 'merdiven_birlikte'],
      [N, 'Kenara çekiliyorsun. Defne bir an duraksıyor, sonra teşekkür bile etmeden iki basamak birden çıkmaya başlıyor ve topuk sesleri yukarıda küçüle küçüle kayboluyor.', 'merdiven_once'],
      [N, 'Sen yavaş çıkıyorsun. Üçüncü katta dövme stüdyosunun kapısı aralık, içeriden vızıltılı bir makine sesiyle hafif bir müzik geliyor. Dördüncü kata vardığında Defne çoktan kapının önünde, termosundan çay içiyor; sanki asansörle çıkmış gibi taze.', 'merdiven_once'],
      ['defne', 'Teşekkürler. Ama bir dahakine verme. Kibarlık burada not almaz.', 'merdiven_once'],
      [N, 'Kavanoz Reklam’ın kapısı mavi boyalı bir ahşap, göz hizasında da bir kavanoz çıkartması var. Kapıyı itiyorsun ve içeriden kahve, toz ve yeni basılmış kâğıt kokusu yüzüne çarpıyor; reklamcılığın kokusu buymuş demek.']],
      next: 'a2' },

    a2: { set: 'ofis', on: ['nurten', 'defne'], lines: [
      [N, 'İlk gördüğün şey kavanoz. Resepsiyon masasının üstünde, bir insan kafası büyüklüğünde cam bir kavanoz duruyor ve içi yüzlerce katlanmış kâğıtla dolu; bazıları sararmış, bazıları bembeyaz.'],
      [N, 'Önünde küçük bir tabela var: “Fikir Kavanozu. Aklına geleni yaz, at. Kimse okumayacak. Ya da herkes okuyacak.” Rahatlatıcı mı, tehdit mi, karar veremiyorsun.'],
      [N, 'Ofis tek ve uzun bir oda; tavanı yüksek, duvarları çıplak taş. Pencerelerden Haliç ve Galata Köprüsü görünüyor, köprüdeki oltaların ucunda sabah güneşi parlıyor. Masalar uzun ve paylaşılmış; burada kimsenin kendi duvarı yok, saklanacak köşe de yok.'],
      [N, 'Köşedeki yazıcının üstünde gri, tombul bir kedi uyuyor ve kuyruğu kâğıt çıkışından sarkıyor. Kedi gözlerini bir milim açıp size bakıyor, sizi önemsiz buluyor ve yeniden kapatıyor.'],
      ['nurten', 'O Brif. Ofisin kedisi. Yazıcı ısınınca üstüne yatar. Bir şey basacaksanız önce onu kaldırın, yoksa çıktınız tüylü çıkar. Hoş geldiniz çocuklar, ben Nurten. Muhasebe. Abla deyin.'],
      [N, 'Nurten Abla’nın masası kapının hemen yanında, her gelenin önünden geçmek zorunda olduğu stratejik noktada. Gözlükleri burnunun ucunda, kırmızı yeleğini kendi ördüğü belli; masasında bir hesap makinesi, bir saksı ve kapağı açık bir kutu gül lokumu var.'],
      ['nurten', 'İmzalanacak bir dünya kâğıt var. Sigorta, banka, gizlilik sözleşmesi. Gizlilik sözleşmesini iki kez imzalayın. Burada gizli bir şey kalmaz ama sözleşme kalır.'],
      [N, 'Kâğıtları imzalarken Nurten Abla önce lokum kutusunu sana doğru itiyor, sonra sesini alçaltıyor. Defne öbür masada kendi kâğıtlarına dalmış; ya da dalmış gibi yapıyor, ki bu ofiste ikisi aynı şey olabilir.'],
      ['nurten', 'Ben bir şey demiyorum ama... Geçen yılki stajyer ağlayarak çıktı. Kaan Bey yüzünden. Kırmızı kalemle sloganının üstünü çizdi, altına “Bunu annen bile almaz” yazdı. Kız o kâğıdı çerçevelemiş, diyorlar.'],
      [N, 'Nurten Abla lokumu ağzına atıyor ve pudra şekeri kırmızı yeleğe kar gibi yağıyor. Gözleri kapıda; merdivenden ağır adım sesleri yaklaşıyor.'],
      ['nurten', 'Daha neler biliyorum, neler. Ama sen yenisin, bunlar sana ağır gelir. Ya da gelmez. Bilmiyorum. Lokum al.']],
      ipucu: 'Nurten Abla’nın bildikleri bir gün işine yarayabilir. Ya da bildiğin şeyler onun işine.',
      choices: [
        { t: 'Bir lokum al ve dinle. “Neler biliyorsun, anlat.”', to: 'a2b', set: 'nurten_dinle' },
        { t: 'Lokumu al ama konuyu kibarca kapat.', to: 'a2b', set: 'nurten_lokum', guven: { defne: +1 } },
        { t: '“Kaan Bey nasıl biri? Gerçekten.”', to: 'a2b', set: 'nurten_kaan', guven: { kaan: +1 } }] },

    a2b: { set: 'ofis', on: ['nurten', 'tolga'], lines: [
      [N, 'Nurten Abla iskemlesini sana doğru çekip sesini daha da alçaltıyor. Öbür masada Defne’nin kalemi bir an duruyor; demek dinliyormuş.', 'nurten_dinle'],
      ['nurten', 'Selma Hanım kurdu burayı. Yirmi beş yıl önce, iki masayla. Ben üçüncü masaydım. Tolga on dört yıldır burada. Kaan Bey geçen yıl grup başkanı oldu. Tolga’nın üstüne. Ben bir şey demiyorum.', 'nurten_dinle'],
      ['nurten', 'Bir de herkesin maaşını bilirim. Kimseye söylemem. Ama bilirim.', 'nurten_dinle'],
      [N, 'Lokumu alıyorsun, teşekkür ediyorsun ve kâğıtlarına dönüyorsun. Nurten Abla bir an bekliyor, sonra omuz silkiyor; ama kutunun kapağını kapatmıyor, çünkü dedikodu da lokum da bekleyebilir.', 'nurten_lokum'],
      [N, 'Defne başını kaldırıp sana küçük bir baş sallaması yolluyor. Dedikodudan uzak durduğunu o da bir yere not etmiş gibi; muhtemelen sarı bir yapışkana.', 'nurten_lokum'],
      ['nurten', 'Nasıl biri mi? Bir gün melek, bir gün kırmızı kalem. Ama bak sana bir şey söyleyeyim: o ağlayan stajyerin sloganını kimse hatırlamıyor. Kaan Bey hatırlıyor. Çekmecesinde saklıyor. Neden saklar insan beğenmediği şeyi?', 'nurten_kaan'],
      [N, 'Kapı açılıyor ve içeri önce simit kokusu, ardından elinde koca bir poşetle bir adam giriyor. Kırklarında, bıyıklı, gözleri gülüyor; ceketinin dirsekleri yamalı, ama o yamalar ona yakışıyor.'],
      ['tolga', 'Günaydın Kavanoz! Simit bendendir! Aa, yeni yüzler. Hoş geldiniz çıraklar. Ben Tolga. Metin yazarı. Burada en eski şeyim, kavanozdan sonra.'],
      [N, 'Tolga herkesin masasına bir simit bırakıyor, sana da, Defne’ye de. Sonra kendi masasına geçip bir kupaya çay dolduruyor. Kupanın üstünde büyük, kırmızı harflerle yazıyor: DÜNYANIN EN İYİ ABİSİ. İddialı bir unvan, ama simit dağıtan biri için haksız sayılmaz.'],
      [N, 'Kupanın kulpu bir kez kırılıp yapıştırılmış; yapıştırıcının izi dipte ince, sarımsı bir çizgi gibi duruyor. Tolga kupayı tutarken kulpa güvenmiyor, gövdeden kavrıyor.'],
      ['tolga', 'Yeğenim aldı. On yaşındaydı. Ben de onu düşürdüm, ayıp ettim. Sonra bir akşam oturup yapıştırdım. Şimdi kulpundan tutmuyorum, saygımdan.'],
      [N, 'Tam o anda kapı yeniden açılıyor ve bu sefer kimse günaydın demiyor. Bütün ofis bir milim dikleşiyor; Brif bile kulaklarını kaldırıyor, ki bu kedi deprem için kalkmaz.']],
      next: 'a3' },

    a3: { set: 'ofis', on: ['kaan', 'tolga', 'defne'], lines: [
      [N, 'Kaan içeri kimseye bakmadan giriyor. Siyah bir ceket, altında siyah bir tişört, kolunun altında bir laptop ve elinde kalın kalemle üstüne “Duble. Şekersiz. Konuşma.” yazılmış karton bir bardak. Bardak bile ondan daha sıcak.'],
      [N, 'Otuzlarının başında. Saçı dağınık, ama o dağınıklık bir toplantıda onaylanmış gibi. Bardağı masaya bırakıyor, laptopunu açıyor ve ancak ondan sonra başını kaldırıyor.'],
      ['kaan', 'Stajyerler. İkiniz de. Gelin.'],
      [N, 'Masası uzun masanın en ucunda, pencerenin önünde; arkasında Haliç parladığı için yüzü biraz karanlıkta kalıyor. Bu yeri bilerek mi seçti? Bilmiyorsun, ama sorgu odası etkisi gayet başarılı.'],
      ['kaan', 'Kaan. Grup başkanı. Size ne öğretmem gerektiğini biliyorum, ne öğrenebileceğinizi bilmiyorum. Hadi öğrenelim.'],
      [N, 'Cebinden kırmızı bir keçeli kalem çıkarıp kapağını dişleriyle açıyor ve kalemi parmaklarının arasında bir tur döndürüyor. Bu kalemin bir sicili olduğu her halinden belli.'],
      ['kaan', 'Mutfakta bir çay ocağı var. Kapağı kırık, düğmesi yapışık, bir gözü çalışmıyor. Bana o ocağı satın. On dakika. Bir cümle. Gidin.'],
      [N, 'Mutfak küçük ve dar, çay ocağı da gerçekten kırık: kapağın bir köşesi kopmuş, düğmenin üstünde yıllanmış bir çay lekesi var. Ama altındaki demlik buharlanıyor ve bütün mutfak tavşan kanı bir çay kokuyor; ocak kendi reklamını kendisi yapıyor.'],
      [N, 'Defne arkandan mutfağa girip yapışkan notlarını tezgâha diziyor: sarı, pembe, mavi. Her renge bir kelime yazıyor, kalemi hızlı, el yazısı küçük ve eğik.'],
      ['defne', 'Dokuz dakika kaldı. Ben “güvenilirlik” üstüne gidiyorum. Kırık ama çalışıyor. Sen?'],
      [N, 'Çay ocağına bakıyorsun: kırık kapak, yapışık düğme, çalışmayan göz. Yine de bu ofisteki herkes her sabah önce buraya geliyor. Kafanda biraz deli bir cümle beliriyor; arkasında da daha güvenlisi sırada bekliyor.'],
      [N, 'Defne’nin notlarından biri tezgâhtan kayıp yere düşüyor. Mavi, üstünde “ortak” yazıyor ve Defne eğilip onu almıyor.']],
      ipucu: 'Kaan cesareti mi sever, düzgünlüğü mü, yoksa takımı mı? Hangisini seçersen o gün kalemi o tarafa döner.',
      choices: [
        { t: 'Deli cümleyi yaz: “Bu ofiste kırık olmayan tek şey sabah çayı.”', to: 'a3b', set: 'slogan_cesur', guven: { kaan: +1 } },
        { t: 'Güvenliyi yaz: “Yıllardır her sabah aynı sıcaklıkta.”', to: 'a3b', set: 'slogan_guvenli' },
        { t: 'Yerdeki mavi notu al. Defne’ye uzat: “Birlikte yazalım.”', to: 'a3b', set: 'slogan_ortak', guven: { defne: +1, kaan: -1 } }] },

    a3b: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'On dakika doluyor ve ikiniz Kaan’ın masasının önündesiniz. Kaan önce kâğıtlara değil size bakıyor, sonra bardağından bir yudum alıp kâğıtları ışığa tutuyor, sanki sahte banknot arıyormuş gibi.'],
      [N, 'Kâğıdında tek bir cümle var: “Bu ofiste kırık olmayan tek şey sabah çayı.” Kaan okuyor, kaşı bir milim kalkıyor ve ofisin bir yerinden bir kıkırtı geliyor; Tolga olmalı.', 'slogan_cesur'],
      ['kaan', 'Ofise hakaret ederek ocak satıyorsun. Cesur. Biraz kaba. Ama aklımda kaldı. Bu iyi bir şey mi bilmiyorum.', 'slogan_cesur'],
      [N, 'Kâğıdında düzgün, temiz bir cümle var: “Yıllardır her sabah aynı sıcaklıkta.” Kaan okurken başını yana eğiyor, sanki cümle ona borçluymuş da taksitleri aksatıyormuş gibi.', 'slogan_guvenli'],
      ['kaan', 'Doğru. Düzgün. Bir sigorta şirketi bunu çok sever. Ben sigorta şirketi değilim.', 'slogan_guvenli'],
      [N, 'Defne’yle tek bir kâğıt getiriyorsunuz. Mavi notun üstünde iki farklı el yazısı: “Kırık ama bırakmıyor. Tıpkı bizim gibi.” Kaan iki yazıya da bakıyor ve yüzünde bir şey kıpırdıyor; beğeni mi, şüphe mi, yoksa ikisinin karışımı mı?', 'slogan_ortak'],
      ['kaan', 'Birlikte mi yazdınız? İlk günden? Burada iki kişiden biri kalacak, biliyorsunuz değil mi? Takım çalışması güzel. Kadro tek kişilik.', 'slogan_ortak'],
      [N, 'Defne’nin kâğıdında “Kırık değil, alışkın” yazıyor. Kaan okuyor, başını sallıyor ve kâğıdı masaya bırakıyor. Sonra kırmızı kalemi kaldırıyor.', '!slogan_ortak'],
      [N, 'Kalem kâğıdın üstüne iniyor; senin kâğıdının. Cümlenin ortasından soldan sağa düz ve kalın bir çizgi geçiyor, altına da küçük, eğik harflerle iki kelime: “Bana satamadın. K.”'],
      [N, 'Kâğıt sana geri dönüyor, kırmızı mürekkep ışıkta hâlâ ıslak ıslak parlıyor. Ofis susuyor: Tolga kupasını havada tutmuş ama içmiyor, Nurten Abla’nın hesap makinesi sessiz, Brif bile esnemesini yarıda bırakmış.'],
      ['kaan', 'İlk gün herkesinkini çizerim. Kişisel değil. Ya da kişisel. Sen söyle.'],
      [N, 'Kaan’ın koyu kahverengi gözleri seninkilerde, bekliyor. Bu bir sınavsa sınav henüz bitmedi. Ne yapacaksın?']],
      ipucu: 'Kırmızı kalemin karşısında susmak da bir cevaptır. Kaan’ın aklında ne kalacak?',
      choices: [
        { t: '“Neden satamadım? Bir cümleyle söyle, ben de anlayayım.”', to: 'a4', set: 'kaan_itiraz', guven: { kaan: +1 } },
        { t: 'Kâğıdı al. “Haklısın. Yarın daha iyisini getiririm.”', to: 'a4', set: 'kaan_kabul', guven: { anne: +1 } },
        { t: '“Bu kâğıdı çerçeveleyip anneme göstereceğim. Ocağı o alır.”', to: 'a4', set: 'kaan_saka', guven: { kaan: +1, defne: +1 } }] },

    a4: { set: 'ofis', on: ['kaan', 'tolga', 'nurten'], lines: [
      [N, 'Kaan kalemin kapağını kapatıyor, sandalyesinde geriye yaslanıyor ve sana ilk kez gerçekten bakıyormuş gibi bakıyor.', 'kaan_itiraz'],
      ['kaan', 'Çünkü bana bir şey söylemedin, bir şey gösterdin. Göstermek kolay. Söylemek zor. Sloganı söylemek, sonra susmak, sonra karşındakinin ağzından kendi cümleni duymak. İşte o satış.', 'kaan_itiraz'],
      [N, 'Ofiste birinin nefesi kaçıyor; Nurten Abla. Kaan’a soru soran bir stajyeri ilk kez görüyormuş gibi gözlüklerini burnuna itiyor, belli ki bu akşamın haberini çoktan hazırlıyor.', 'kaan_itiraz'],
      [N, 'Kâğıdı alıp katlıyorsun. Kaan başını hafifçe sallıyor; ne onay ne ret. “Yarın” diyor yalnızca. “Bakalım.”', 'kaan_kabul'],
      [N, 'Masana dönerken Tolga sana göz kırpıyor ve kupasını sessiz bir şerefe gibi kaldırıyor. “Herkes ilk gün kabul eder çırak” diye fısıldıyor. “İkinci gün itiraz edersin. Üçüncü gün kalem senin olur.”', 'kaan_kabul'],
      [N, 'Bir an kimse bir şey demiyor. Sonra Tolga kalın, kahkahası bol bir gülüşle patlıyor; Nurten Abla ağzını eliyle kapatıyor ama omuzları zıplayıp duruyor.', 'kaan_saka'],
      [N, 'Kaan gülmüyor, ama dudağının bir köşesi kaçıyor ve hemen yerine iade ediliyor. Kâğıdı alıp altına bir satır daha ekliyor: “Annene selam. Ocak satılık değil. K.”', 'kaan_saka'],
      [N, 'Defne bunu görüyor ve yapışkan notlarından birine bir şey yazıyor. Bu sefer okuyabiliyorsun: “Mizah. Not et.” Rakibin espri anlayışını istihbarat olarak kaydediyor.', 'kaan_saka'],
      [N, 'Saat on ikiye yaklaşırken güneş Haliç’in tepesine çıkıyor, köprüdeki oltalar artık parlamıyor ve ofis yavaş yavaş öğle sessizliğine gömülüyor.'],
      [N, 'Telefonun titriyor. Annen. On iki buçuğa daha var ama bugün erken mesaiye başlamış. Açmıyorsun ve hemen bir mesaj düşüyor: “Kabı açtın mı?”'],
      ['tolga', 'Çıraklar! Öğle yemeği. Aşağıda Köşe Kahve var, tost yaparlar, barmenleri yeni ama kahvesi iyi. Benden. İlk gün kimse kendi parasını ödemez.'],
      [N, 'Defne termosuna sarılıyor, masasında annesinin hazırladığı her halinden belli bir beslenme kutusu var. Brif yazıcının üstünden inip senin çantanı kokluyor; annenin kabı. Kediler bu işleri bilir.'],
      [N, 'Kaan kalkmıyor, laptopuna gömülmüş. Ama kulağının odada olduğunu hissediyorsun; kimin nereye gittiğini aklının bir köşesine yazıyor gibi.']],
      ipucu: 'Öğle arası küçük bir karar gibi görünür. Ama bu ofiste kimin yanında oturduğun, kimin yanında görüldüğün demek.',
      choices: [
        { t: 'Tolga’yla aşağıya, Köşe Kahve’ye in.', to: 'a5', set: 'ogle_tolga' },
        { t: 'Annenin kabını aç, Defne’yle masada ye.', to: 'a5d', set: 'ogle_defne', guven: { defne: +1, anne: +1 } },
        { t: 'Masada kal, Brif’le dolmayı paylaş.', to: 'a5d', set: 'ogle_kedi', guven: { kaan: +1 } }] },

    a5d: { set: 'ofis', on: ['defne', 'kaan'], lines: [
      [N, 'Annenin kabını açıyorsun: zeytinyağlı biber dolması, altı tane, her birinin üstünde birer limon dilimi. Dilimlerin arasında küçük bir kâğıt daha var: “Biri kimseye.” Annen kuralına bir istisna maddesi eklemiş.'],
      [N, 'Defne beslenme kutusunu açıyor; dört üçgen tost ve dörde bölünmüş bir elma. Gözü dolmalarına kayıyor, senin de onun tostuna baktığını görüyor.', 'ogle_defne'],
      ['defne', 'Takas? Bir dolma, iki tost. Bu dolma kokusu üç masa öteden geliyor. Annen mi yaptı? Benimki de annem. Eczaneden çıkıp tost yapıyor, düşünebiliyor musun?', 'ogle_defne'],
      [N, 'Takas ediyorsunuz. Defne dolmayı ağzına atıp gözlerini kapatıyor ve ilk kez yüzündeki her şey gevşiyor. Sonra gözlerini açıp yeniden rakibin oluyor; ama biraz daha yavaş, biraz daha tok.', 'ogle_defne'],
      [N, 'Ofis boşalıyor. Brif yazıcıdan inip masanın altından geçiyor ve sandalyenin yanına oturuyor, gözleri dolmada. Annenin notu aklında: “Biri kimseye.” Bir kedi kimse sayılır mı? Hukuken tartışmalı.', 'ogle_kedi'],
      [N, 'Bir dolmanın içinden pirinci ayırıp kediye uzatıyorsun. Brif kokluyor, burun kıvırıyor, ama yine de yiyor ve sonra kafasını dizine sürtüyor; teşekkür değil bu, yeni bir sözleşme.', 'ogle_kedi'],
      ['kaan', 'Brif kimseden yemek almaz. Sekiz yıldır.', 'ogle_kedi'],
      [N, 'Kaan bunu masasından kalkmadan, gözünü ekrandan ayırmadan söylüyor. Ama bir dakika sonra kalkıp mutfaktan iki çay getiriyor, birini senin masana koyuyor ve tek kelime etmeden geri dönüyor.', 'ogle_kedi'],
      [N, 'Kapının zili çalıyor. Nurten Abla öğle arasında olduğu için kimse kılını kıpırdatmıyor; zil bir kez daha çalınca kapıyı sen açıyorsun.'],
      [N, 'Kapının camı buzlu ve arkasında bir gölge bir ayağından ötekine basıp duruyor. Sabırsız ama kibar biri bekliyor. Kapının koluna uzanırken elin bir an duruyor; nedenini bilmiyorsun.'],
      [N, 'Kapıda elinde karton bir tepsiyle biri duruyor, tepside dört kahve var. Yeşil bir önlük, cebinde ucu kemirilmiş bir kalem; başı eğik, bardaklardaki isimleri okuyor.'],
      [N, 'Sonra başını kaldırıyor ve ikiniz aynı anda donup kalıyorsunuz. İki yıl önce bir otogar peronunda, yağmurda bıraktığın yüz bu. Arda.'],
      [N, 'Tepsideki bardaklardan birinin üstüne siyah kalemle küçük bir tilki çizilmiş. Bunu yıllar önce de yapardı; her bardağa, her peçeteye, her fişe. O tilkiler senin için çizilirdi.']],
      next: 'a6' },

    a5: { set: 'kafe', on: ['tolga', 'arda'], lines: [
      [N, 'Köşe Kahve hanın tam altında, eski bir dükkânın içinde. Duvarlar kırmızı tuğla, tavanda çıplak ampuller, tezgâhta bir kavanoz kurabiye var; kavanozun yukarıdaki Kavanoz’a selam verdiğini düşünüp kendi kendine gülüyorsun.'],
      [N, 'Tolga pencerenin yanındaki masaya oturuyor ve buradaki herkesi tanıyor; garsona adıyla sesleniyor, dükkân sahibinin kızının sınavını soruyor. Bu adam her yerde biraz evinde, belki biraz da muhtar.'],
      ['tolga', 'Kaan’a takılma. İyi çocuk. Hırslı. Ben de hırslıydım onun yaşında. Sonra bir sabah uyandım, kırk iki yaşındaydım ve hâlâ simit alıyordum. Ama güzel simit alıyorum, değil mi?'],
      [N, 'Gülüyor, ama parmaklarının arasında boş bir şeker paketini katlayıp duruyor; paket incele incele bir çubuğa dönüşüyor.'],
      ['tolga', 'Sana bir şey öğreteyim çırak. Bedava. İlk fikir herkesin fikridir. İkincisi zekânın. Üçüncüsü senindir. Kaan hep ilk fikri çizer. Sen üçüncüye kadar git.'],
      [N, 'Tezgâhın arkasından siparişleri okuyan bir ses geliyor: “İki tost, bir filtre, bir de...” Ve ses yarıda kalıyor.'],
      [N, 'Başını çeviriyorsun. Tezgâhın arkasında, yeşil önlüklü, elinde ucu kemirilmiş bir kalemle biri duruyor. İki yıl önce bir otogar peronunda, yağmurda bıraktığın yüz bu. Arda.'],
      [N, 'Arda’nın elindeki karton bardağın üstünde yarım bir tilki var; kulakları bitmiş, kuyruğu bitmemiş. O tilkiler senin için çizilirdi, her bardağa, her peçeteye, her fişe.'],
      [N, 'Arda henüz seni görmedi, başı eğik, siparişin ismini yazıyor. Kaçmak için hâlâ vaktin var; Tolga’nın masasından kapıya on adım. Ama ayakların sandalyenin ayağına dolanmış gibi, bir de kalbin.'],
      [N, 'Tolga bakışını takip ediyor; bir sana, bir tezgâha bakıyor, kaşlarını kaldırıp indiriyor. Kırk iki yılın tecrübesi o bakışta: bir şey anladı, ama soru sormayacak. Şimdilik.'],
      ['tolga', 'Ne oldu çırak? Hayalet mi gördün? O yeni barmen. Çizer, diyorlar. Parlak Reklam’a falan çizim yapıyormuş akşamları.']],
      next: 'a6' },

    a6: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda bardağı yavaşça bırakıyor. Kalemi önlüğünün cebine sokuyor, sonra yeniden çıkarıyor; ellerini ne yapacağını bilemiyor. Bu da tıpkı eskisi gibi.'],
      ['arda', '{ad}. Burada. Gerçekten burada.'],
      [N, 'Sesi biraz kalınlaşmış, saçı kısalmış, kolunda yeni bir saat var; eskisinin kayışını kemirmişti. Ama gülümsemesi aynı: önce sol tarafı, sonra sağ, sanki yüzünün iki yarısı oylama yapıyormuş gibi.'],
      ['arda', 'Kavanoz’da mı başladın? Yukarıda? Her sabah buradan geçiyorsun yani. Her sabah.'],
      [N, 'İki yıl önce Eskişehir otogarındaki son konuşmanız on dakika sürmüştü; sen İstanbul’a dönüyordun, o kalıyordu. Kim kimi bıraktı? İkiniz de hâlâ ötekinin bıraktığına yemin edersiniz.'],
      [N, 'Arda bardağı sana doğru itiyor ve tilkinin kuyruğunu tek bir hareketle bitiriyor. Kuyruk bardağın kenarına kadar uzanıyor, sanki kaçmak istiyormuş gibi.'],
      ['arda', 'Kahven benden. Her zaman benden olur. Ne istiyorsun? Hâlâ sütlü, şekersiz, çok sıcak mı?'],
      [N, 'Hâlâ. Bunu nasıl hatırlıyor? Asıl soru şu: sen neden hâlâ aynı kahveyi içiyorsun? Tezgâhın yıllanmış ahşap kenarına tutunuyorsun; birinin oraya adını kazıdığı yere.']],
      ipucu: 'Geçmişin kapısı bir bardak kahve kadar açık. Ne kadar açık tutacağına sen karar ver.',
      choices: [
        { t: '“Hâlâ öyle. Ve sen hâlâ tilki çiziyorsun.” Gülümse.', to: 'a6b', set: 'arda_konus', guven: { arda: +1 } },
        { t: 'Bardağı al. “Tanışıyor muyuz?” de, ciddi yüzle.', to: 'a6b', set: 'arda_tanimaz', guven: { arda: -1 } },
        { t: 'Bardağı almadan dön. “Geç kalıyorum.”', to: 'a6b', set: 'arda_kac' }] },

    a6b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda gülüyor ve bu sefer yüzünün iki yarısı aynı anda karar veriyor. Kalemi kulağının arkasına sıkıştırıyor, tıpkı eskiden yaptığı gibi.', 'arda_konus'],
      ['arda', 'Tilkiler bitmez. Bir ara konuşalım mı? Mesai bitince. Ya da mesai ortasında. Ben buradayım. Hep buradayım.', 'arda_konus'],
      [N, 'Arda’nın gülümsemesi bir an donup kalıyor, sonra yavaşça eriyor. Başını sallıyor. “Haklısın” diyor. “Tanışmıyoruz. Yeni tanışalım o zaman. Ben Arda. Kahve yaparım.”', 'arda_tanimaz'],
      [N, 'Bardağı alıp kapıya yürürken arkandan bir ses daha geliyor: “Tilkiyi de beğenmedin mi?” Cevap vermiyorsun. Ama bardağı çöpe de atmıyorsun; bu da bir cevap sayılır.', 'arda_tanimaz'],
      [N, 'Arkanı dönüp çıkıyorsun, kapının çanı arkandan çalıyor. Merdivene kadar yürüyüp duruyorsun; kalbin sabahki seksen altı basamağı bir daha koşmuş gibi atıyor.', 'arda_kac'],
      [N, 'Telefonun titriyor; bilinmeyen bir numara. “Kahven tezgâhta. Soğumasın. Ya da soğusun, istersen. A.” Numarayı kaydetmiyorsun. Silmiyorsun da; teknik olarak bu kararsızlığın bir dosya adı var.', 'arda_kac'],
      [N, 'Yukarı çıkarken bardağın sıcaklığı ya avucunda ya aklında, hangisi olduğunu bilemiyorsun. Seksen altı basamak bu sefer daha uzun ve dördüncü katın kapısında bir an soluklanıyorsun.']],
      next: 'a6c' },

    a6c: { set: 'ofis', on: ['nurten', 'defne', 'tolga'], lines: [
      [N, 'Öğleden sonra ofis ağırlaşıyor. Güneş Haliç’in üstünden yana kaymış, uzun masaya pencere pencere sarı kareler düşürüyor; klavye tıkırtısı, bir telefon zili ve bir yerlerde fokurdayan çay birbirine karışıyor.'],
      [N, 'Kaan size ilk gerçek işi veriyor: Fikir Kavanozu’nu boşaltıp okumak. “Yirmi beş yıllık kâğıt” diyor. “İçinde bir tane iyi fikir varsa bulun. Yoksa kavanozu yıkayın.” Reklamcılığa hoş geldin; ilk görevin bulaşık olabilir.'],
      [N, 'Kavanozu ikiniz birden kaldırıyorsunuz, düşündüğünden ağır. Kâğıtları masaya döktüğünüzde bir çığ gibi akıyorlar, bazıları yere uçuyor ve Brif yazıcının üstünden bir pati uzatıp birini havada yakalıyor.'],
      [N, 'Kâğıtların çoğu şaka: “Daha çok lokum.” “Asansör ne zaman?” “Kaan gülsün.” Biri on beş yıl önceden tarihli: “Bir gün bu ofiste bir kedi olacak.” İmza yok ama el yazısı yuvarlak ve sıkı; Nurten Abla’nınkine fena benziyor.'],
      ['defne', 'Bak bu: “Fikirler kavanozda değil, merdivende gelir.” Altında T var. Tolga mı?'],
      ['tolga', 'Benim! Ben attım onu, dokuz yıl önce. Hâlâ doğru. Asansör çalışsaydı bu ajans batardı.'],
      [N, 'Tolga kalkıp yazıcıya gidiyor, Brif’i kucaklayıp yere indiriyor ve kedinin yerine bir deste kâğıt koyuyor. Bir sayfa basıyor, sonra bir sayfa daha; yazıcı yokuş çıkan bir tren gibi homurdanıyor.'],
      ['tolga', 'Ben kâğıtsız düşünemem çıraklar. Ekranda yazdığım şey bana yabancı gelir. Basarım, okurum, kalemle karalarım. Eski kafa. Nurten de kızar bana, toner pahalıymış.'],
      ['nurten', 'Pahalı tabii. Bir de herkes misafir girişinden basıyor, kim ne bastı belli olmuyor. Şifresi 1907. Yirmi yıldır değişmedi. Kimse kendi adıyla basmaz bu ofiste, yazarım da kime yazacağımı bilemem.'],
      [N, 'Nurten Abla bunu söyleyip hesap makinesine dönüyor ve kimse ona cevap vermiyor. Yazıcı susunca Brif yeniden yerine kıvrılıyor, kâğıtların bıraktığı sıcaklığa.'],
      [N, 'Defne kavanozun dibinde bir kâğıt daha buluyor; yeni, bembeyaz, bugünün tarihiyle. Üstünde tek kelime var: “Hoş geldin.” Kime? İkinize de bakıyor, sonra kâğıdı katlayıp cebine koyuyor.'],
      [N, 'Kavanozu yıkayıp kuruluyorsunuz ve şakalarla imzasız kâğıtların bir kısmını geri koyuyorsunuz. Kalanı Kaan’ın masasına bırakıyorsunuz; Kaan başını kaldırmadan hepsini alt çekmeceye yerleştiriyor.'],
      [N, 'Saat altıya gelirken kapının önünde terlik sesleri duyuluyor ve ofis bir anda susuyor. Biri geldi; terlikle gelen biri, ki bu daha da korkutucu.']],
      next: 'a7' },

    a7: { set: 'ofis', on: ['selma', 'kaan', 'defne', 'tolga'], lines: [
      [N, 'Ofisin ortasında kısa, gümüş saçlı, gözlüğü başının üstünde bir kadın duruyor. Ayağında lacivert, kadife, burnu yuvarlak ev terlikleri var ve bütün ofis onun etrafında yarım daire olmuş.'],
      ['selma', 'Selma. Burayı ben kurdum. Kavanoz’u da ben getirdim. Bir de terlikleri. Ofiste ayakkabı giyilmez bende; fikir ayaktan girer.'],
      [N, 'Selma Hanım’ın sesi alçak ama odanın her köşesine ulaşıyor. Konuşurken elleri hiç kıpırdamıyor; gözleri yüzlerin üstünden tek tek geçip seninkinde bir saniye fazla duruyor.'],
      ['selma', 'Haber şu. Yalınkat Çay. Rizeli, altmış yıllık aile şirketi. Gençlere ulaşmak istiyorlar. Yedi hafta sonra büyük sunum var. Parlak Reklam da yarışta. Bu müşteriyi alırsak iki yıl rahat ederiz. Almazsak iki yıl çay içeriz, kendi paramızla.'],
      [N, 'Tolga gülüyor ama kimse ona katılmıyor ve gülüşü yavaşça kısılıyor. Kupasını masaya bırakırken yine kulpundan değil, gövdesinden tutuyor.'],
      ['selma', 'Stajyerler de bu işte. İkiniz de. Üç ay sonra biriniz kalacak. Kim kalacak, bu sunum gösterecek. Kaan size yol gösterecek. Kaan?'],
      ['kaan', 'Brif yarın gelecek. Bu gece kim kalırsa ilk fikir panosunu birlikte kuracağız. Zorunlu değil. Ama ilk gece hep hatırlanır.'],
      [N, 'Defne’nin eli hemen kalkıyor, sonra yavaşça iniyor. Sana bakıyor; sen kalırsan o da kalacak, sen gidersen o da gidecek gibi. Rakip olmak buysa, bu iş birbirini aynada izlemekten ibaret.'],
      [N, 'Selma Hanım terliklerini sürüye sürüye kavanozun yanına gidiyor ve yıkanmış, yarıya kadar dolu kavanoza bakıyor. Bir kâğıt çıkarıp okuyor, gülümsüyor ve geri atıyor.'],
      ['selma', 'Kavanozu yıkamışsınız. Yirmi beş yılda üçüncü kez yıkanıyor. İlkinde ajans iflastan döndü, ikincisinde Kaan geldi. Bakalım üçüncüsünde ne olacak.'],
      [N, 'Kaan masasında hiç kıpırdamıyor, ama kulaklarının ucu kızarıyor. Bunu yalnızca sen görüyorsun, çünkü yalnızca sen ona bakıyorsun; ya da öyle sanıyorsun, çünkü Defne de bakıyor.'],
      [N, 'Telefonun yeniden titriyor; annen, bu sefer fotoğraf yollamış. Mutfak masası, iki tabak, iki çatal ve ortada fırından yeni çıkmış bir tepsi. Altında: “Babanın en sevdiği. Saat yedide sofrada.”'],
      [N, 'İlk günün akşam yemeği; annen sabahtan beri hazırlamış. Baban emekli olduğundan beri saat yedide sofraya oturur, bir dakika sonra değil. Telefon elinde ısınıyor ve Kaan cevabını bekliyor.']],
      ipucu: 'İlk gecenin bir bedeli var, iki tarafta da. Kimin sofrasında olacağın, kimin aklında kalacağın demek.',
      choices: [
        { t: 'Kal. Anneye mesaj at: “Geç kalacağım, bana ayırın.”', to: 'a8k', set: 'gec_kal', guven: { kaan: +1, anne: -1 } },
        { t: 'Git. “Bu akşam ailemle yemek var. Yarın erkenden buradayım.”', to: 'a8e', set: 'eve_git', guven: { anne: +1 } }] },

    a8k: { set: 'ofis', mood: 'gece', on: ['kaan', 'defne'], lines: [
      [N, 'Saat dokuz ve ofis yarı karanlık. Yalnızca Kaan’ın masasındaki lamba ile panoya tuttuğunuz el feneri yanıyor; Haliç’te vapurların ışıkları yavaşça kayıp gidiyor.'],
      [N, 'Defne de kalmış. Panonun öbür ucunda yapışkan notlarını renklerine göre diziyor ve arada bir sana, arada bir Kaan’a bakıyor.'],
      [N, 'Pano bir duvar boyunda: çay bardakları, Rize’nin yamaçları, bir köy kahvesi, bir üniversite kantini ve gece yarısı bir mutfakta yalnız bir çay bardağı. Hepsi dergilerden kesilmiş, hepsi bir şey anlatmaya çalışıyor.'],
      ['kaan', 'Gençler çaydan hoşlanmıyor değil. Çayı annelerinin içtiğini düşünüyorlar. Biz onlara çayın kendilerinin olduğunu söyleyeceğiz. Nasıl? Bilmiyorum. Burası o yüzden boş.'],
      [N, 'Panonun ortasında kocaman bir boşluk var ve Kaan oraya bakıyor. Lambanın ışığı yüzünün yarısında, öbür yarısı karanlıkta; sabahki adama hiç benzemiyor şimdi, yorgun ve biraz da genç.'],
      [N, 'Kaan bir kâğıdı panoya iğneliyor, sonra söküp bir başkasını iğneliyor. Sabah o kırmızı kalemi tutan eller şimdi raptiyelerle uğraşıyor, sabırsız ama dikkatli.'],
      ['kaan', 'Bir çay bardağı düşün. İnce belli. Elinde tutuyorsun ama bir şey bekliyorsun. Ne bekliyorsun? Bu soruya cevap verirsen kampanyayı yazarsın.'],
      [N, 'Cevap vermiyorsun, Kaan da beklemiyor. Soruyu sorup panoya dönüyor; sanki soruyu sana değil, Haliç’e sormuş gibi.'],
      [N, 'Defne saat onda “Annem bekler” diyerek kalkıyor ve kapıda durup sana bakıyor. “Sen kalıyor musun?” Başını sallıyorsun. Defne bir şey demeden çıkıyor ve topuk sesleri merdivende inip inip kayboluyor.'],
      [N, 'Kaan masasının ağır alt çekmecesini açıp bir dosya almak için eğiliyor. Çekmece ağzına kadar dolu: buruşuk, katlanmış, üstü kırmızıyla çizilmiş yüzlerce kâğıt.'],
      [N, 'En üstte eğri bir el yazısıyla yazılmış bir slogan var, altında kırmızı kalemle: “Bunu annen bile almaz. K.” Geçen yılki stajyerin kâğıdı bu; Nurten Abla’nın anlattığı meşhur kâğıt.'],
      ['kaan', 'Mezarlık. Öyle diyorum buraya. Reddettiğim her şey burada. Hiçbirini atamıyorum.'],
      [N, 'Kaan çekmeceyi kapatmadan dosyayı alıp masaya dönüyor. Kâğıtlar lambanın ışığında beyaz beyaz duruyor ve en üsttekinin altından bir köşe görünüyor: bugünün tarihi, senin el yazın.']],
      ipucu: 'Bir insanın attığı şeylerden çok, atamadığı şeyler anlatır onu. Ama her çekmece açılmak için açık kalmaz.',
      choices: [
        { t: 'Çekmeceden kendi kâğıdını çıkar ve oku.', to: 'a8k2', set: 'mezarlik_ac', guven: { kaan: -1 } },
        { t: '“Neden atamıyorsun?” diye sor.', to: 'a8k2', set: 'mezarlik_sor', guven: { kaan: +1 } },
        { t: 'Çekmeceye dokunmadan panoya dön.', to: 'a8k2', set: 'mezarlik_birak' }] },

    a8k2: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kâğıdını çıkarıyorsun: kırmızı çizgi ve “Bana satamadın. K.” Ama arkasında da bir şey var; kurşun kalemle, silik ve çok küçük harflerle: “Üçüncü fikri bekle.”', 'mezarlik_ac'],
      [N, 'Kaan dönüyor ve elindeki kâğıdı görünce yüzü bir kapı gibi kapanıyor. “Mezarlıklar ziyaret edilir” diyor. “Kazılmaz.” Kâğıdı elinden alıp yerine koyuyor ve çekmeceyi kapatıyor.', 'mezarlik_ac'],
      [N, 'Kaan bir süre cevap vermiyor, dosyanın kapağını açıp kapatıyor. Sonra omuz silkiyor.', 'mezarlik_sor'],
      ['kaan', 'Çünkü bir gün biri gelip bunlardan birini benden daha iyi söyleyecek. O gün o kâğıdı çıkarıp “Ben bunu biliyordum” demek istiyorum. Ya da “Ben bunu öldürdüm, yanılmışım” demek. İkisi de lazım.', 'mezarlik_sor'],
      [N, 'Sonra sana uzun uzun bakıyor. “Bunu kimse sormadı” diyor. “Sekiz yıldır.” Brif’in kimseden yemek almadığı süre; belli ki bu ofiste sekiz yıl pek çok şeyin süresi.', 'mezarlik_sor'],
      [N, 'Panoya dönüp boşluğun kenarına bir not iğneliyorsun: “Çay acele etmez.” Kaan arkandan bakıyor ama bir şey söylemiyor. Çekmeceyi kapatırken ses çıkarmıyor; yavaşça, sanki içinde uyuyan biri varmış gibi.', 'mezarlik_birak'],
      [N, 'Bir saat daha konuşmadan çalışıyorsunuz. Kaan bir kesik uzatıyor, sen iğneliyorsun; sen bir kelime yazıyorsun, o başını sallıyor ya da sallamıyor. Panonun boşluğu biraz küçülüyor, ama ortası hâlâ bembeyaz.'],
      [N, 'Saat on bir buçukta ışıkları kapatıp merdivenden yan yana iniyorsunuz. Kaan her katta durup ışığı yakıyor, sen geçince kapatıyor ve hiçbir şey söylemiyor. Hanın kapısında ellerini ceplerine gömüyor.'],
      ['kaan', 'Eve nasıl gideceksin? Kurtuluş mu? Taksi çağırayım. Para benden değil; şirketten. Ama çağırma benden.'],
      [N, 'Taksinin arka koltuğunda telefonuna bakıyorsun: annenden yedi cevapsız arama. Bir mesaj: “Tabağın fırında.” On dakika sonra bir mesaj daha: “Baban yemedi. Seni bekledi.” Kaan’ın kırmızı kalemi bile bu kadar keskin değil.']],
      next: 'a9' },

    a8e: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Saat yediyi iki geçe kapıdan giriyorsun. Baban peçetesi boynunda sofrada oturuyor; seni görünce peçeteyi düzeltip ilk lokmayı alıyor. İki dakikalık gecikme, istisnai olarak affedilmiş.'],
      [N, 'Masada babanın en sevdiği var: patatesli tavuk, kenarları kızarmış, üstünde kekik. Annen bir tabağı ağzına kadar doldurup önüne koyuyor; tabağın bitmesi beklenmiyor, fethedilmesi bekleniyor.'],
      ['anne', 'Anlat bakalım. Nasıldı? Patronun kim? Kaç kişisiniz? Masan pencere kenarında mı? Kadro ne zaman?'],
      [N, 'Annen soruları peş peşe sıralıyor ve cevapları beklemiyor. Baban çatalını bırakıp ekmeğini sosa banıyor ve günün tek önemli sorusunu soruyor.'],
      ['baba', 'Kedileri var mı?'],
      [N, 'Annen babana dönüyor: “Kedi mi soruyorsun Recep?” Baban omuz silkiyor. “Her iyi iş yerinin bir kedisi olur. Postanede de vardı.”'],
      [N, 'Brif’i, yazıcının üstünde uyuyan kediyi anlatıyorsun. Baban gülüyor ve bıyığının altındaki gülümseme bu sefer dışarı taşıyor; annen de istemeden gülüyor.'],
      [N, 'Seksen altı basamağı, kavanozu, Selma Hanım’ın terliklerini anlatıyorsun. Kırmızı kalemi anlatmıyorsun, Arda’yı hiç anlatmıyorsun. Annen her cümlede başını sallıyor, bir yerden sonra sallamayı bırakıp yalnızca bakıyor.'],
      ['anne', 'Terlikle mi geziyor patron? Ayakkabısız? Ofiste? Recep, duydun mu?'],
      ['baba', 'Duydum. Akıllı kadın. Ayak rahat olunca kafa çalışır. Postanede de müdür terlikle gezseydi mektuplar zamanında giderdi.'],
      [N, 'Annen babana bir bakış atıyor; o bakışta kırk yılın bütün münakaşaları arşivli. Baban tavuğun kanadını tabağına alıyor ve konu kapanıyor. Kapanmış gibi görünüyor, en azından.'],
      [N, 'Sonra annen sofranın ortasındaki tepsiyi düzeltip sesini alçaltıyor ve gülüş bir anda masadan çekiliyor.']],
      next: 'a9' },

    a9: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Mutfakta saat on ikiye çeyrek var. Annen hâlâ ayakta, tabağın fırından çıkmış önünde bekliyor. Baban yatmış ama yatak odasının kapısı aralık, ışığı da yanık; yani resmi olarak uyuyor.', 'gec_kal'],
      [N, 'Annen karşına oturuyor, önlüğünü çıkarmamış. Ellerini masanın üstünde birleştiriyor; bu, annenin “önemli bir şey konuşacağız” duruşu ve sen bu duruşu ilkokuldan beri tanıyorsun.', 'gec_kal'],
      ['anne', 'İlk günden gece yarısı. Bu iş böyle mi olacak? Dayın sordu bugün. Kadro var mıymış, sigorta tam mıymış. Ne diyeyim dayına?', 'gec_kal'],
      ['anne', 'Dayın aradı yemekten önce. Kadro var mıymış, sigorta tam mıymış, diye sordu. Ben de “akşam sorarım” dedim. Soruyorum. Ne diyeyim dayına?', 'eve_git'],
      [N, 'Annenin gözleri yorgun ama keskin. Cevabı biliyormuş gibi bakıyor; belki biliyor, belki yalnızca senden duymak istiyor.'],
      [N, 'Çantanın içindeki kitabın ağırlığı hâlâ yerinde, bütün gün omzunu çekti. Annen bunu biliyor; kitabı oraya o koydu.', 'kpss_canta'],
      [N, 'Masada, ekmek sepetinin yanında, sabah bıraktığın kitap duruyor; annen onu hiç kaldırmamış. Bir sayfası kıvrık, demek gün içinde bir yerini açıp okumuş.', 'kpss_birak'],
      [N, 'Baban yatak odasından sesleniyor: “Kitap bende hanım. Gazetenin içinden çıktı. Ben de üç soru çözdüm, ikisini bildim.” Annen sana dönüyor ve bakışı her şeyi çoktan anlamış.', 'kpss_baba'],
      [N, 'Kabul mailinin son cümlesi gözlerinin önünde: deneme süresi üç aydır. Üç ay sonra iki kişiden biri. Annen bunu bilirse ne olur? Ya bilmezse?']],
      ipucu: 'Bu evde söylenmeyen şeyler büyür. Söylenenler de. Hangisinin büyümesine izin vereceksin?',
      choices: [
        { t: 'Doğruyu söyle: “Üç ay deneme. İkimizden biri kalacak.”', to: 'a9b', set: 'anneye_durust', guven: { anne: +1 } },
        { t: '“Kadrolu, anne. Sigorta da tam.”', to: 'a9b', set: 'anneye_yalan' },
        { t: '“Yorgunum anne. Yarın konuşalım.”', to: 'a9b', set: 'anneye_sus', guven: { anne: -1 } }] },

    a9b: { tel: { ad: 'Kaan', tur: 'dm' }, set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Annen bir süre hiçbir şey söylemiyor. Sonra elini uzatıp saçını bir kez, yalnızca bir kez düzeltiyor.', 'anneye_durust'],
      ['anne', 'Üç ay. Peki. Üç ay bekleriz. Ama sınav da üç ay sonra. Bir gözün orada olsun. Ben bir şey demiyorum.', 'anneye_durust'],
      [N, 'Annen rahatlıyor; omuzları iniyor, kaşları açılıyor. Kalkıp sana bir bardak süt ısıtıyor ve bardağı önüne koyarken “Dayına söylerim” diyor. “Sevinir.”', 'anneye_yalan'],
      [N, 'Yatağına uzanırken yalanın tadı ağzında, sütten daha uzun kalıyor. Annen yarın dayına söyleyecek, dayın kuzen Sevgi’ye, Sevgi de bütün aileye; aile içi haber ajansı yarın sabah yayında.', 'anneye_yalan'],
      [N, 'Annen bir şey demiyor. Kalkıp tabağını buzdolabına koyuyor ve kapıda dönüyor. “Yarın da yorgun olursun” diyor. “Bu iş seni hep yoracak.” Sonra ışığı kapatıyor.', 'anneye_sus'],
      [N, 'Odan karanlık; karşı apartmanda bir televizyon mavi mavi yanıyor. Tavana bakarken bütün gün gözünün önünden geçiyor: seksen altı basamak, kavanoz, kırmızı bir çizgi ve bir tilki.'],
      [N, 'Telefonun titriyor; saat on bir kırk yedi ve Kaan sana ilk kez yazıyor. Numaranı nereden bulduğunu düşünüyorsun, sonra hatırlıyorsun: Nurten Abla’nın formları. O formlar her şeyi bilir.'],
      [N, 'Mesaj kısa: “Yarın 08.30. Sloganını getir. Düzeltilmiş hâlini değil. Üçüncü hâlini. K.”'],
      [N, 'Mesajı üç kez okuyorsun. Kaan’ın mesajları da konuşması gibi: kısa, keskin ve sonunda bir boşluk bırakan. Cevap yazıyorsun, siliyorsun, bir daha yazıyorsun ve sonunda yalnızca “Tamam” gönderiyorsun; edebiyat tarihi bu sabrı yazacak.'],
      [N, 'İki dakika sonra ekranın üstünde “yazıyor” beliriyor, sonra kayboluyor, sonra yeniden beliriyor ve sonra hiçbir şey gelmiyor. Kaan bir şey yazıp silmiş. Ne?'],
      [N, 'Telefonu göğsüne koyup gözlerini kapatıyorsun. Üçüncü hâl. Tolga da aynı şeyi söylemişti; bu ofiste herkes üçüncüyü bekliyor. Neden?'],
      [N, 'Tam uyumak üzereyken telefon bir kez daha titriyor. Saat 01.12 ve ekranda kaydetmediğin bir numara var. Ama o numarayı ezbere biliyorsun.'],
      [N, 'İki yıl önce de bu saatte yazardı; tam bu saatte, bir dakika önce değil. Sen o zamanlar uyumuyormuş gibi yapardın. Şimdi gerçekten uyumuyorsun, ki bu daha kötü.'],
      [N, 'Mesajda tek bir soru var ve sonuna, tilki emojisi yerine klavyeyle beceriksizce çizilmiş iki kulak eklenmiş: “Uyudun mu?”']],
      son: true,
      gelecek: 'Gelecek bölüm: Üçüncü Fikir. Brif geliyor, kavanoz doluyor ve senin üçüncü fikrin birinin çekmecesinde değil, herkesin ağzında. Ama gece yarısı basılan bir sunumun bir sayfasında küçük bir hata var.' }
  }
};
