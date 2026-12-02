import { N } from '../_ortak.js';

// İlk Maaş · Sezonluk dizi · Bölüm 1: "İlk Gün"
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
    a0: { set: 'ev', bolum: 'Bölüm 1 · İlk Gün', on: ['anne', 'baba'], lines: [
      [N, 'İlk maaşına otuz bir gün var. Annen ise KPSS kitabını çantana çoktan koymuş.'],
      [N, 'Saat yedi. Mutfaktan çaydanlığın ıslığı geliyor, salondan radyonun haberleri. Kurtuluş’taki evin dar koridorunda ayakkabını bağlıyorsun.'],
      [N, 'Çantan kapının yanında, sandalyenin üstünde duruyor. Dün gece içine yalnızca bir defter, iki kalem ve şarj aleti koymuştun. Şimdi fermuarı yarıya kadar açık ve içinden kalın, turuncu bir kitabın sırtı görünüyor.'],
      [N, 'Kitabın sırtında kocaman harflerle yazıyor: Kamu Personeli Seçme Sınavı, Genel Kültur, Tamamı Çözümlü. Kültür kelimesinin şapkası bile yok.'],
      ['anne', 'Koydum, evet. Bakma öyle. Öğle arası boş durursun, iki test çözersin. Reklam dediğin bugün var, yarın yok, {evlat}.'],
      [N, 'Annen mutfak kapısında, elinde bir saklama kabı. Kabın kapağına sarı bir kâğıt yapıştırılmış. Kâğıtta annenin yuvarlak el yazısı: “Öğlen. Hepsini ye. Kimseye verme.”'],
      [N, 'Baban salondaki koltukta gazetesini katlıyor. Kırk yıl postacılık yapmış biri gibi katlıyor: önce ortadan, sonra köşeden, sonra bir kez daha. Sana bakmıyor ama kulağı sende.'],
      ['anne', 'Dayın aradı dün. Tapuda bir sözleşmeli kadro açılacakmış. Sınav puanı yeterse konuşurmuş. Ben bir şey demiyorum, yalnızca söylüyorum.'],
      [N, 'Annenin “ben bir şey demiyorum” cümlesi, bu evde söylenen en uzun cümlelerin başlangıcıdır. Bunu ikiniz de biliyorsunuz.'],
      ['baba', 'Bırak çocuğu hanım. İlk günü.'],
      ['anne', 'İlk günü diye söylüyorum ya. İlk gün insanın aklı açıktır.'],
      [N, 'Kabı çantana sığdırmak için kitabı yerinden oynatmak gerekiyor. Elin kitabın sırtına değiyor. Annen bakıyor, baban bakmıyormuş gibi yapıyor, çaydanlık hâlâ ıslık çalıyor.'],
      [N, 'Kavanoz Reklam’dan gelen kabul mailini dün gece on dört kez okudun. “Deneme süresi üç aydır.” Bu cümleyi annene hiç okumadın. Şimdi kitabı ne yapacaksın?']],
      ipucu: 'Bir kitap yalnızca bir kitap değil; bu evde bir söz. Kimin sözünü çantanda taşıyacağın akşam yemeğinde hatırlanacak.',
      choices: [
        { t: 'Kitabı çantada bırak. Annen rahat etsin.', to: 'a0b', set: 'kpss_canta', guven: { anne: +1 } },
        { t: 'Kitabı çıkarıp kibarca masaya koy.', to: 'a0b', set: 'kpss_birak', guven: { anne: -1 } },
        { t: 'Annen dönünce kitabı babanın gazetesinin altına kaydır.', to: 'a0b', set: 'kpss_baba' }] },

    a0b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Kitap çantanda kalıyor. Fermuarı kapatırken annenin omuzları bir parmak aşağı iniyor. Yanağına bir öpücük konduruyor, saçını düzeltiyor, sonra bir kez daha düzeltiyor.', 'kpss_canta'],
      ['anne', 'Aferin. Kimseye gösterme ama. Reklamcılar gülmesin sana.', 'kpss_canta'],
      [N, 'Kitabı yemek masasının ortasına, ekmek sepetinin yanına koyuyorsun. Annen kitaba bakıyor, sana bakıyor, sonra hiçbir şey demeden çayını karıştırıyor. Kaşık bardağın kenarına üç kez çarpıyor.', 'kpss_birak'],
      ['anne', 'Peki. Masada dursun. Akşam gelince çözeriz.', 'kpss_birak'],
      [N, 'Annen mutfağa dönünce kitabı yavaşça babanın gazetesinin altına kaydırıyorsun. Baban gazeteyi bir milim kaldırıyor, kitabı içine alıyor ve hiçbir şey olmamış gibi spor sayfasını açıyor.', 'kpss_baba'],
      [N, 'Kapıdan çıkarken babanın bıyığının altında bir şey kıpırdıyor. Gülümseme mi? Baban kırk yıldır gülümsemesini bıyığının altına saklar.', 'kpss_baba'],
      [N, 'Annen kapıya kadar geliyor. Ayakkabılarının bağcığına bakıyor, bir tanesini eğilip yeniden bağlıyor. Sen yirmi üç yaşındasın; annen için hâlâ ilk sınıfın ilk sabahı.'],
      ['anne', 'Adını sorarlarsa tam söyle. Soyadını da. Patronun gözüne bak. Çok gülme, ciddiye almazlar. Az da gülme, kibirli sanarlar.'],
      ['baba', 'Gül. Ne kadar gülmek istersen o kadar gül.'],
      [N, 'Baban bunu salondan söylüyor, gazetenin arkasından. Annen dönüp bakıyor ama gazete hiç kıpırdamıyor. Kapı arkandan kapanırken ikisinin birden “Hayırlı olsun” dediğini duyuyorsun. Aynı anda. Kırk yıllık bir koro.'],
      [N, 'Merdivenden inerken telefonun titriyor. Annen. “Saklama kabını unutma.” Unutmadın. Çantanda, sapında asılı. İkinci mesaj: “Kimseye verme.”'],
      [N, 'Apartmanın kapısında kapıcının kedisi oturuyor. Sana bir bakış atıyor, sanki o da biliyor: deneme süresi üç ay.']],
      next: 'a1' },

    a1: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Karaköy sabahın sekizinde martı ve egzoz kokuyor. Simitçinin tablası, balıkçının tezgâhı, bir kafenin önünde ters çevrilmiş sandalyeler. Haliç’ten serin bir rüzgâr geliyor.'],
      [N, 'Metrodan çıkınca kalabalık seni bir dalga gibi alıp sahile taşıyor. Herkesin elinde bir karton bardak, herkesin kulağında bir kulaklık. Kimse kimseye bakmıyor. Sen herkese bakıyorsun; ilk gün böyle bir şey.'],
      [N, 'Bir vitrinin camında kendini görüyorsun. Gömleğin düz, saçın annenin istediği gibi. Çantanın sapında saklama kabı sallanıyor. Bir an kabı çantanın içine sokmayı düşünüyorsun. Sonra vazgeçiyorsun.'],
      [N, 'Rıhtım Han dört katlı, taş bir bina. Kapısının üstünde yarısı silinmiş bir yazı: 1911. Kapının yanında pirinç tabelalar sıralanmış. Bir avukat, bir mali müşavir, bir dövme stüdyosu. En üstte, yeni ve parlak: Kavanoz Reklam, Kat 4.'],
      [N, 'Asansörün kapısında bir kâğıt bantlanmış. Kâğıt sararmış, köşeleri kıvrılmış. “Asansör bakımdadır. Anlayışınız için teşekkür ederiz. Yönetim, Mart 2019.”'],
      [N, 'Merdivene adım attığın anda arkandan bir ses geliyor. Hızlı, düzenli topuk sesleri. Biri sana yetişiyor.'],
      ['defne', 'Sen de Kavanoz’a mı? Stajyer? Ben de. Defne.'],
      [N, 'Defne elini uzatıyor. Avucu soğuk, sıkışı kısa ve sert. Saçları sıkı bir at kuyruğunda, omzunda kalın bir çanta, elinde çelik bir termos. Ceketinin cebinden renk renk yapışkan not kâğıtları taşıyor.'],
      ['defne', 'On dakika erken geldim. Sen de erkencisin. İyi. İkimizden biri kalacakmış, biliyorsun değil mi? Üç ay sonra.'],
      [N, 'Bunu öyle söylüyor ki hava durumunu söylüyor sanırsın. Gülümsüyor. Gülümsemesi gözlerine çıkmıyor; dudaklarında duruyor, bekliyor.'],
      [N, 'Merdiven dar ve dönemeçli. Basamakların ortası yüz yılda incelmiş, çukurlaşmış. Kaç basamak var? Defne’ye bakıyorsun. Defne de sana bakıyor. İkiniz de aynı anda bir adım atıyorsunuz.'],
      ['defne', 'Seksen altı basamak. Dün gelip saydım. Kim önce çıkarsa ilk kahveyi o seçer. Şaka. Ya da değil.']],
      ipucu: 'Bu merdiven üç ay boyunca her sabah orada olacak. Defne de.',
      choices: [
        { t: 'Koş. Bir basamak bile verme.', to: 'a1b', set: 'merdiven_yaris', guven: { defne: -1 } },
        { t: '“Yarışmayalım. Birlikte çıkalım, nefesimiz kalsın.”', to: 'a1b', set: 'merdiven_birlikte', guven: { defne: +1 } },
        { t: 'Kenara çekil. “Buyur, önden.”', to: 'a1b', set: 'merdiven_once' }] },

    a1b: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Koşuyorsun. Defne bir an şaşırıyor, sonra o da koşuyor. Seksen altı basamak. Ellinci basamakta bacakların yanıyor. Altmışıncıda Defne termosunu kolunun altına sıkıştırıyor.', 'merdiven_yaris'],
      [N, 'Dördüncü kata bir adım önce sen varıyorsun. Defne arkandan geliyor, nefes nefese, ama gülüyor. Bu sefer gülüşü gözlerine çıkıyor. Sonra yeniden ciddileşiyor.', 'merdiven_yaris'],
      ['defne', 'Tamam. Bir sıfır. Not ediyorum.', 'merdiven_yaris'],
      [N, 'Cebinden sarı bir yapışkan not çıkarıyor, üstüne bir şey yazıyor, katlayıp termosunun kapağına yapıştırıyor. Ne yazdığını göremiyorsun.', 'merdiven_yaris'],
      [N, 'Yan yana çıkıyorsunuz. Dar merdivende omuzlarınız ara sıra değiyor. Defne her katta duruyor ve kapıdaki tabelaları okuyor; avukatın adını, müşavirin adını, dövmecinin telefon numarasını.', 'merdiven_birlikte'],
      ['defne', 'Babam eczacı. Annem de. Ben bu işe girince ikisi de üç gün konuşmadı. Seninkiler?', 'merdiven_birlikte'],
      [N, 'Ne diyeceğini düşünürken dördüncü kata varıyorsunuz. Defne cevabı beklemiyor; ama bir yapışkan not çıkarıp sana uzatıyor. Pembe. Üstünde yalnızca bir kelime: “Ortak?”', 'merdiven_birlikte'],
      [N, 'Kenara çekiliyorsun. Defne bir an duraksıyor, sonra teşekkür bile etmeden, iki basamak birden çıkmaya başlıyor. Topuk sesleri yukarıda küçülüyor.', 'merdiven_once'],
      [N, 'Sen yavaş çıkıyorsun. Üçüncü katta dövme stüdyosunun kapısı aralık; içeriden vızıltılı bir makine sesi ve hafif bir müzik. Dördüncü kata vardığında Defne çoktan kapının önünde, termosundan çay içiyor.', 'merdiven_once'],
      ['defne', 'Teşekkürler. Ama bir dahakine verme. Kibarlık burada not almaz.', 'merdiven_once'],
      [N, 'Kavanoz Reklam’ın kapısı ahşap ve mavi boyalı. Kapının ortasında, göz hizasında, bir kavanoz çıkartması. Kapıyı itiyorsun. İçeriden kahve, toz ve yeni basılmış kâğıt kokusu geliyor.']],
      next: 'a2' },

    a2: { set: 'ofis', on: ['nurten', 'defne'], lines: [
      [N, 'İlk gördüğün şey kavanoz. Resepsiyon masasının üstünde, bir insan kafası büyüklüğünde, cam bir kavanoz. İçi katlanmış kâğıtlarla dolu. Yüzlerce kâğıt. Bazıları sararmış, bazıları bembeyaz.'],
      [N, 'Kavanozun önünde küçük bir tabela: “Fikir Kavanozu. Aklına geleni yaz, at. Kimse okumayacak. Ya da herkes okuyacak.”'],
      [N, 'Ofis tek, uzun bir oda. Tavanı yüksek, duvarları çıplak taş. Pencerelerden Haliç ve Galata Köprüsü görünüyor; köprünün üstünde oltalar, oltaların ucunda sabah güneşi. Masalar uzun ve paylaşılmış. Kimsenin kendi duvarı yok.'],
      [N, 'Köşedeki yazıcının üstünde gri, tombul bir kedi uyuyor. Kuyruğu kâğıt çıkışından sarkıyor. Kedi gözlerini bir milim açıyor, size bakıyor ve yeniden kapatıyor.'],
      ['nurten', 'O Brif. Ofisin kedisi. Yazıcı ısınınca üstüne yatar. Bir şey basacaksanız önce onu kaldırın, yoksa çıktınız tüylü çıkar. Hoş geldiniz çocuklar, ben Nurten. Muhasebe. Abla deyin.'],
      [N, 'Nurten Abla’nın masası kapının hemen yanında, her gelenin önünden geçmek zorunda olduğu yerde. Gözlükleri burnunun ucunda, yeleği kendi ördüğü belli, kırmızı. Masasında bir hesap makinesi, bir saksı ve kapağı açık bir kutu gül lokumu.'],
      ['nurten', 'İmzalanacak bir dünya kâğıt var. Sigorta, banka, gizlilik sözleşmesi. Gizlilik sözleşmesini iki kez imzalayın. Burada gizli bir şey kalmaz ama sözleşme kalır.'],
      [N, 'Kâğıtları imzalarken Nurten Abla önce lokum kutusunu sana doğru itiyor, sonra sesini alçaltıyor. Defne öbür masada, kendi kâğıtlarına dalmış. Ya da dalmış gibi yapıyor.'],
      ['nurten', 'Ben bir şey demiyorum ama... Geçen yılki stajyer ağlayarak çıktı. Kaan Bey yüzünden. Kırmızı kalemle sloganının üstünü çizdi, altına “Bunu annen bile almaz” yazdı. Kız o kâğıdı çerçevelemiş, diyorlar.'],
      [N, 'Nurten Abla lokumu ağzına atıyor, pudra şekeri yeleğinin üstüne dökülüyor. Gözleri kapıda. Kapının arkasından, merdivenden ağır adım sesleri geliyor.'],
      ['nurten', 'Daha neler biliyorum, neler. Ama sen yenisin, bunlar sana ağır gelir. Ya da gelmez. Bilmiyorum. Lokum al.']],
      ipucu: 'Nurten Abla’nın bildikleri bir gün işine yarayabilir. Ya da bildiğin şeyler onun işine.',
      choices: [
        { t: 'Bir lokum al ve dinle. “Neler biliyorsun, anlat.”', to: 'a2b', set: 'nurten_dinle' },
        { t: 'Lokumu al ama konuyu kibarca kapat.', to: 'a2b', set: 'nurten_lokum', guven: { defne: +1 } },
        { t: '“Kaan Bey nasıl biri? Gerçekten.”', to: 'a2b', set: 'nurten_kaan', guven: { kaan: +1 } }] },

    a2b: { set: 'ofis', on: ['nurten', 'tolga'], lines: [
      [N, 'Nurten Abla iskemlesini sana doğru çekiyor. Sesini daha da alçaltıyor. Defne’nin kalemi bir an duruyor.', 'nurten_dinle'],
      ['nurten', 'Selma Hanım kurdu burayı. Yirmi beş yıl önce, iki masayla. Ben üçüncü masaydım. Tolga on dört yıldır burada. Kaan Bey geçen yıl grup başkanı oldu. Tolga’nın üstüne. Ben bir şey demiyorum.', 'nurten_dinle'],
      ['nurten', 'Bir de herkesin maaşını bilirim. Kimseye söylemem. Ama bilirim.', 'nurten_dinle'],
      [N, 'Lokumu alıyorsun, teşekkür ediyorsun ve kâğıtlarına dönüyorsun. Nurten Abla bir an bekliyor, sonra omuz silkiyor. Kutunun kapağını kapatmıyor ama.', 'nurten_lokum'],
      [N, 'Defne başını kaldırıp sana bakıyor. Küçük bir baş sallaması. Dedikodudan uzak durmayı o da not etmiş gibi.', 'nurten_lokum'],
      ['nurten', 'Nasıl biri mi? Bir gün melek, bir gün kırmızı kalem. Ama bak sana bir şey söyleyeyim: o ağlayan stajyerin sloganını kimse hatırlamıyor. Kaan Bey hatırlıyor. Çekmecesinde saklıyor. Neden saklar insan beğenmediği şeyi?', 'nurten_kaan'],
      [N, 'Kapı açılıyor. İçeri önce bir simit kokusu giriyor, sonra elinde koca bir poşetle bir adam. Kırklarında, bıyıklı, gülen gözlü. Ceketinin dirsekleri yamalı.'],
      ['tolga', 'Günaydın Kavanoz! Simit bendendir! Aa, yeni yüzler. Hoş geldiniz çıraklar. Ben Tolga. Metin yazarı. Burada en eski şeyim, kavanozdan sonra.'],
      [N, 'Tolga herkesin masasına bir simit bırakıyor. Sana da, Defne’ye de. Sonra kendi masasına geçiyor ve bir kupaya çay dolduruyor. Kupanın üstünde büyük, kırmızı harfler: DÜNYANIN EN İYİ ABİSİ.'],
      [N, 'Kupanın kulpu bir kez kırılmış ve yapıştırılmış. Yapıştırıcının izi kulpun dibinde ince, sarımsı bir çizgi gibi duruyor. Tolga kupayı tutarken kulpu değil, gövdeyi kavrıyor.'],
      ['tolga', 'Yeğenim aldı. On yaşındaydı. Ben de onu düşürdüm, ayıp ettim. Sonra bir akşam oturup yapıştırdım. Şimdi kulpundan tutmuyorum, saygımdan.'],
      [N, 'Tam o anda kapı yeniden açılıyor. Bu sefer kimse günaydın demiyor. Bütün ofis bir milim dikleşiyor. Brif bile kulaklarını kaldırıyor.']],
      next: 'a3' },

    a3: { set: 'ofis', on: ['kaan', 'tolga', 'defne'], lines: [
      [N, 'Kaan içeri girerken kimseye bakmıyor. Siyah bir ceket, altında siyah bir tişört, kolunun altında bir laptop. Elinde karton bir bardak; üstünde kalın kalemle yazılmış: “Duble. Şekersiz. Konuşma.”'],
      [N, 'Otuzlarının başında. Saçı dağınık ama sanki dağınıklığı bir yerde planlanmış. Masasına bardağı bırakıyor, laptopunu açıyor ve ancak o zaman başını kaldırıyor.'],
      ['kaan', 'Stajyerler. İkiniz de. Gelin.'],
      [N, 'Masası uzun masanın en ucunda, pencerenin önünde. Arkasında Haliç parlıyor. Kaan’ın yüzü güneşin önünde biraz karanlık kalıyor. Bunu bilerek mi seçti bu yeri? Bilmiyorsun.'],
      ['kaan', 'Kaan. Grup başkanı. Size ne öğretmem gerektiğini biliyorum, ne öğrenebileceğinizi bilmiyorum. Hadi öğrenelim.'],
      [N, 'Cebinden kırmızı bir keçeli kalem çıkarıyor. Kapağını dişleriyle açıyor. Kalemi parmaklarının arasında bir tur döndürüyor.'],
      ['kaan', 'Mutfakta bir çay ocağı var. Kapağı kırık, düğmesi yapışık, bir gözü çalışmıyor. Bana o ocağı satın. On dakika. Bir cümle. Gidin.'],
      [N, 'Mutfak küçük ve dar. Çay ocağı tezgâhın üstünde. Gerçekten kırık. Kapağın bir köşesi kopmuş, düğmenin üstünde yıllanmış bir çay lekesi var. Ama altındaki demlik buharlanıyor ve bütün mutfak tavşan kanı bir çay kokuyor.'],
      [N, 'Defne arkandan mutfağa giriyor. Yapışkan notlarını tezgâha diziyor. Sarı, pembe, mavi. Her renge bir kelime yazmaya başlıyor. Kalemi hızlı, el yazısı küçük ve eğik.'],
      ['defne', 'Dokuz dakika kaldı. Ben “güvenilirlik” üstüne gidiyorum. Kırık ama çalışıyor. Sen?'],
      [N, 'Çay ocağına bakıyorsun. Kırık kapak. Yapışık düğme. Çalışmayan göz. Ve yine de bu ofisteki herkes her sabah önce buraya geliyor. Kafanda bir cümle beliriyor. Biraz deli bir cümle. Bir de daha güvenlisi var.'],
      [N, 'Defne’nin notlarından biri tezgâhtan kayıp yere düşüyor. Mavi. Üstünde “ortak” yazıyor. Defne eğilip almıyor.']],
      ipucu: 'Kaan cesareti mi sever, düzgünlüğü mü, yoksa takımı mı? Hangisini seçersen o gün kalemi o tarafa döner.',
      choices: [
        { t: 'Deli cümleyi yaz: “Bu ofiste kırık olmayan tek şey sabah çayı.”', to: 'a3b', set: 'slogan_cesur', guven: { kaan: +1 } },
        { t: 'Güvenliyi yaz: “Yıllardır her sabah aynı sıcaklıkta.”', to: 'a3b', set: 'slogan_guvenli' },
        { t: 'Yerdeki mavi notu al. Defne’ye uzat: “Birlikte yazalım.”', to: 'a3b', set: 'slogan_ortak', guven: { defne: +1, kaan: -1 } }] },

    a3b: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'On dakika doluyor. Kaan’ın masasının önündesiniz. Kaan iki kâğıda da bakmıyor önce. Size bakıyor. Sonra bardağından bir yudum alıyor ve kâğıtları ışığa tutuyor.'],
      [N, 'Kâğıdında tek bir cümle var: “Bu ofiste kırık olmayan tek şey sabah çayı.” Kaan cümleyi okuyor. Kaşı bir milim kalkıyor. Ofiste biri kıkırdıyor; Tolga mı?', 'slogan_cesur'],
      ['kaan', 'Ofise hakaret ederek ocak satıyorsun. Cesur. Biraz kaba. Ama aklımda kaldı. Bu iyi bir şey mi bilmiyorum.', 'slogan_cesur'],
      [N, 'Kâğıdında düzgün, temiz bir cümle var: “Yıllardır her sabah aynı sıcaklıkta.” Kaan okuyor, başını yana eğiyor, sanki cümle ona bir şey borçluymuş da ödemiyormuş gibi.', 'slogan_guvenli'],
      ['kaan', 'Doğru. Düzgün. Bir sigorta şirketi bunu çok sever. Ben sigorta şirketi değilim.', 'slogan_guvenli'],
      [N, 'Defne’yle tek bir kâğıt getiriyorsunuz. Mavi notun üstünde iki farklı el yazısı: “Kırık ama bırakmıyor. Tıpkı bizim gibi.” Kaan iki el yazısına da bakıyor. Yüzünde bir şey kıpırdıyor; beğeni mi, şüphe mi?', 'slogan_ortak'],
      ['kaan', 'Birlikte mi yazdınız? İlk günden? Burada iki kişiden biri kalacak, biliyorsunuz değil mi? Takım çalışması güzel. Kadro tek kişilik.', 'slogan_ortak'],
      [N, 'Defne’nin kâğıdında “Kırık değil, alışkın” yazıyor. Kaan onu okuyor, başını sallıyor ve kâğıdı masaya bırakıyor. Sonra kırmızı kalemi kaldırıyor.', '!slogan_ortak'],
      [N, 'Kalem kâğıdın üstüne iniyor. Senin kâğıdının. Bir çizgi. Cümlenin ortasından, soldan sağa, düz ve kalın. Altına küçük, eğik harflerle iki kelime yazıyor: “Bana satamadın. K.”'],
      [N, 'Kâğıt sana geri dönüyor. Kırmızı mürekkep henüz kurumamış, ışıkta parlıyor. Ofis susuyor. Tolga kupasını havada tutmuş, içmiyor. Nurten Abla’nın hesap makinesi sustu. Brif bile esnemeyi yarıda bırakıyor.'],
      ['kaan', 'İlk gün herkesinkini çizerim. Kişisel değil. Ya da kişisel. Sen söyle.'],
      [N, 'Kaan’ın gözleri seninkilerde. Koyu kahverengi. Bekliyor. Bu bir sınavsa sınav hâlâ bitmedi. Ne yapacaksın?']],
      ipucu: 'Kırmızı kalemin karşısında susmak da bir cevaptır. Kaan’ın aklında ne kalacak?',
      choices: [
        { t: '“Neden satamadım? Bir cümleyle söyle, ben de anlayayım.”', to: 'a4', set: 'kaan_itiraz', guven: { kaan: +1 } },
        { t: 'Kâğıdı al. “Haklısın. Yarın daha iyisini getiririm.”', to: 'a4', set: 'kaan_kabul', guven: { anne: +1 } },
        { t: '“Bu kâğıdı çerçeveleyip anneme göstereceğim. Ocağı o alır.”', to: 'a4', set: 'kaan_saka', guven: { kaan: +1, defne: +1 } }] },

    a4: { set: 'ofis', on: ['kaan', 'tolga', 'nurten'], lines: [
      [N, 'Kaan kalemin kapağını kapatıyor. Bir an susuyor. Sonra sandalyesinde geriye yaslanıyor ve ilk kez gerçekten sana bakıyor gibi.', 'kaan_itiraz'],
      ['kaan', 'Çünkü bana bir şey söylemedin, bir şey gösterdin. Göstermek kolay. Söylemek zor. Sloganı söylemek, sonra susmak, sonra karşındakinin ağzından kendi cümleni duymak. İşte o satış.', 'kaan_itiraz'],
      [N, 'Ofiste birinin nefesi çıkıyor. Nurten Abla. Kaan’a soru soran stajyeri ilk kez görüyormuş gibi gözlüklerini burnuna itiyor.', 'kaan_itiraz'],
      [N, 'Kâğıdı alıp katlıyorsun. Kaan başını hafifçe sallıyor. Ne onay ne ret. “Yarın” diyor yalnızca. “Bakalım.”', 'kaan_kabul'],
      [N, 'Masana dönerken Tolga sana göz kırpıyor. Kupasını kaldırıyor, sessiz bir şerefe gibi. “Herkes ilk gün kabul eder çırak” diye fısıldıyor. “İkinci gün itiraz edersin. Üçüncü gün kalem senin olur.”', 'kaan_kabul'],
      [N, 'Bir an kimse bir şey demiyor. Sonra Tolga gülmeye başlıyor; kalın, kahkahası bol bir gülüş. Nurten Abla ağzını eliyle kapatıyor ama omuzları sallanıyor.', 'kaan_saka'],
      [N, 'Kaan gülmüyor. Ama dudağının bir köşesi kaçıyor. Hemen yerine döndürüyor. Kâğıdı alıp altına bir satır daha ekliyor: “Annene selam. Ocak satılık değil. K.”', 'kaan_saka'],
      [N, 'Defne bunu görüyor. Yapışkan notlarından birine bir şey yazıyor. Bu sefer görüyorsun: “Mizah. Not et.”', 'kaan_saka'],
      [N, 'Saat on ikiye geliyor. Haliç’in üstünde güneş tepede, köprüdeki oltalar parlamıyor artık. Ofis yavaş yavaş öğle sessizliğine giriyor.'],
      [N, 'Telefonun titriyor. Annen. On iki buçuğa daha var ama annen bugün erken arıyor. Açmıyorsun. Bir mesaj düşüyor: “Kabı açtın mı?”'],
      ['tolga', 'Çıraklar! Öğle yemeği. Aşağıda Köşe Kahve var, tost yaparlar, barmenleri yeni ama kahvesi iyi. Benden. İlk gün kimse kendi parasını ödemez.'],
      [N, 'Defne termosuna sarılıyor. Masasında annesinin hazırladığı belli olan bir beslenme kutusu var. Brif yazıcının üstünden inip senin çantanın kokusunu alıyor. Annenin kabı. Kedi bunu biliyor.'],
      [N, 'Kaan kalkmıyor. Laptopuna gömülmüş. Ama kulağı odada, bunu hissediyorsun. Kimin nereye gittiğini aklına yazıyor gibi.']],
      ipucu: 'Öğle arası küçük bir karar gibi görünür. Ama bu ofiste kimin yanında oturduğun, kimin yanında görüldüğün demek.',
      choices: [
        { t: 'Tolga’yla aşağıya, Köşe Kahve’ye in.', to: 'a5', set: 'ogle_tolga' },
        { t: 'Annenin kabını aç, Defne’yle masada ye.', to: 'a5d', set: 'ogle_defne', guven: { defne: +1, anne: +1 } },
        { t: 'Masada kal, Brif’le dolmayı paylaş.', to: 'a5d', set: 'ogle_kedi', guven: { kaan: +1 } }] },

    a5d: { set: 'ofis', on: ['defne', 'kaan'], lines: [
      [N, 'Annenin kabını açıyorsun. Zeytinyağlı biber dolması. Altı tane. Her birinin üstünde birer limon dilimi, dilimlerin arasında küçük bir kâğıt: “Biri kimseye.”'],
      [N, 'Defne beslenme kutusunu açıyor. İçinde dört üçgen kesilmiş tost ve bir elma. Elma da dörde bölünmüş. Dolmalarına bakıyor. Senin de onun tostuna baktığını görüyor.', 'ogle_defne'],
      ['defne', 'Takas? Bir dolma, iki tost. Bu dolma kokusu üç masa öteden geliyor. Annen mi yaptı? Benimki de annem. Eczaneden çıkıp tost yapıyor, düşünebiliyor musun?', 'ogle_defne'],
      [N, 'Takas ediyorsunuz. Defne dolmayı ağzına atıyor ve gözlerini kapatıyor. İlk kez yüzündeki her şey gevşiyor. Sonra gözlerini açıyor ve yeniden rakip oluyor. Ama biraz daha yavaş.', 'ogle_defne'],
      [N, 'Ofis boşalıyor. Brif yazıcıdan iniyor, masanın altından geçiyor ve sandalyenin yanına oturuyor. Gözleri dolmada. Annenin notu aklında: “Biri kimseye.” Brif kimse sayılır mı?', 'ogle_kedi'],
      [N, 'Bir dolmanın içinden pirinci ayırıp kediye uzatıyorsun. Brif kokluyor, burun kıvırıyor, ama yine de yiyor. Sonra kafasını dizine sürtüyor.', 'ogle_kedi'],
      ['kaan', 'Brif kimseden yemek almaz. Sekiz yıldır.', 'ogle_kedi'],
      [N, 'Kaan masasından kalkmadan söylüyor bunu. Ekrandan başını kaldırmıyor. Ama bir dakika sonra kalkıyor, mutfağa gidiyor ve iki çay getiriyor. Birini senin masana koyuyor. Tek kelime etmeden geri dönüyor.', 'ogle_kedi'],
      [N, 'Kapının zili çalıyor. Nurten Abla öğle arasında olduğu için kimse kalkmıyor. Zil bir kez daha çalıyor. Kapıyı sen açıyorsun.'],
      [N, 'Kapının camı buzlu; arkasında bir gölge kıpırdıyor, bir ayağından ötekine basıyor. Bekleyen biri. Sabırsız ama kibar. Kapının koluna uzanırken elin bir an duruyor; neden bilmiyorsun.'],
      [N, 'Kapıda elinde karton bir tepsiyle biri duruyor. Tepside dört kahve. Yeşil bir önlük, önlüğün cebinde bir kalem, kalemin ucu kemirilmiş. Başı eğik, bardaklardaki isimleri okuyor.'],
      [N, 'Sonra başını kaldırıyor. İkiniz de aynı anda donuyorsunuz. İki yıl önce, bir otogar peronunda, yağmurda bıraktığın yüz bu. Arda.'],
      [N, 'Elindeki tepside, bardaklardan birinin üstünde, siyah kalemle çizilmiş küçük bir tilki var. Bunu yıllar önce de yapardı. Her bardağa, her peçeteye, her fişe. Tilki senin için çizilirdi.']],
      next: 'a6' },

    a5: { set: 'kafe', on: ['tolga', 'arda'], lines: [
      [N, 'Köşe Kahve hanın tam altında, eski bir dükkânın içinde. Duvarlar kırmızı tuğla, tavanda çıplak ampuller, tezgâhın üstünde bir kavanoz kurabiye. Kavanozun Kavanoz’a selam verdiğini düşünüyorsun. Gülüyorsun, kendi kendine.'],
      [N, 'Tolga pencerenin yanındaki masaya oturuyor. Herkesi tanıyor. Garsona adıyla seslenip, dükkân sahibinin kızının sınavını soruyor. Bu adam her yerde biraz evinde.'],
      ['tolga', 'Kaan’a takılma. İyi çocuk. Hırslı. Ben de hırslıydım onun yaşında. Sonra bir sabah uyandım, kırk iki yaşındaydım ve hâlâ simit alıyordum. Ama güzel simit alıyorum, değil mi?'],
      [N, 'Gülüyor ama kupasını unutmuş gibi parmaklarının arasında boş bir şeker paketini katlayıp duruyor. Paket incelip incelip bir çubuk oluyor.'],
      ['tolga', 'Sana bir şey öğreteyim çırak. Bedava. İlk fikir herkesin fikridir. İkincisi zekânın. Üçüncüsü senindir. Kaan hep ilk fikri çizer. Sen üçüncüye kadar git.'],
      [N, 'Tezgâhın arkasından bir ses geliyor. Biri siparişleri okuyor. “İki tost, bir filtre, bir de...” Ses yarıda kalıyor.'],
      [N, 'Başını çeviriyorsun. Tezgâhın arkasında, yeşil bir önlükle, elinde bir kalemle biri duruyor. Kalemin ucu kemirilmiş. İki yıl önce, bir otogar peronunda, yağmurda bıraktığın yüz bu. Arda.'],
      [N, 'Arda’nın elindeki karton bardağın üstünde yarım bir çizim var. Küçük bir tilki. Kulakları bitmiş, kuyruğu bitmemiş. Tilki senin için çizilirdi. Her bardağa, her peçeteye, her fişe.'],
      [N, 'Arda henüz seni görmedi. Başı eğik, siparişin ismini yazıyor. Kaçmak için hâlâ zaman var. Tolga’nın masasından kapıya on adım. Ama ayakların sandalyenin ayağına dolanmış gibi.'],
      [N, 'Tolga bakışını takip ediyor. Bir sana bakıyor, bir tezgâha. Kaşlarını kaldırıyor, sonra indiriyor. Kırk iki yılın hepsi o bakışta; bir şeyi anladı ama sormayacak. Şimdilik.'],
      ['tolga', 'Ne oldu çırak? Hayalet mi gördün? O yeni barmen. Çizer, diyorlar. Parlak Reklam’a falan çizim yapıyormuş akşamları.']],
      next: 'a6' },

    a6: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda bardağı yavaşça bırakıyor. Kalemi önlüğünün cebine sokuyor, sonra yeniden çıkarıyor. Ellerini ne yapacağını bilemiyor. Bu da eskisi gibi.'],
      ['arda', '{ad}. Burada. Gerçekten burada.'],
      [N, 'Sesi biraz kalınlaşmış. Saçı kısalmış. Kolunda yeni bir saat var, eskisi kayışını kemirmişti. Ama gülümsemesi aynı: önce sol tarafı, sonra sağ, sanki yüzünün iki yarısı karar vermeye çalışıyormuş gibi.'],
      ['arda', 'Kavanoz’da mı başladın? Yukarıda? Her sabah buradan geçiyorsun yani. Her sabah.'],
      [N, 'İki yıl önce Eskişehir otogarında son konuşmanız on dakika sürmüştü. Sen İstanbul’a dönüyordun, o kalıyordu. Kim kimi bıraktı? İkiniz de hâlâ diğerinin bıraktığını söylersiniz.'],
      [N, 'Arda bardağı sana doğru itiyor. Tilkinin kuyruğunu bitiriyor. Bir çizgiyle, tek hareketle. Kuyruk bardağın kenarına kadar uzanıyor.'],
      ['arda', 'Kahven benden. Her zaman benden olur. Ne istiyorsun? Hâlâ sütlü, şekersiz, çok sıcak mı?'],
      [N, 'Hâlâ. Bunu nasıl hatırlıyor? Ya sen neden hâlâ aynı kahveyi içiyorsun? Tezgâhın kenarına tutunuyorsun. Ahşap, yıllanmış, bir yerinde biri adını kazımış.']],
      ipucu: 'Geçmişin kapısı bir bardak kahve kadar açık. Ne kadar açık tutacağına sen karar ver.',
      choices: [
        { t: '“Hâlâ öyle. Ve sen hâlâ tilki çiziyorsun.” Gülümse.', to: 'a6b', set: 'arda_konus', guven: { arda: +1 } },
        { t: 'Bardağı al. “Tanışıyor muyuz?” de, ciddi yüzle.', to: 'a6b', set: 'arda_tanimaz', guven: { arda: -1 } },
        { t: 'Bardağı almadan dön. “Geç kalıyorum.”', to: 'a6b', set: 'arda_kac' }] },

    a6b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda gülüyor. Bu sefer iki yarısı da aynı anda karar veriyor. Kalemi kulağına sıkıştırıyor, eskiden yaptığı gibi.', 'arda_konus'],
      ['arda', 'Tilkiler bitmez. Bir ara konuşalım mı? Mesai bitince. Ya da mesai ortasında. Ben buradayım. Hep buradayım.', 'arda_konus'],
      [N, 'Arda’nın yüzündeki gülümseme dondurulmuş gibi kalıyor. Sonra yavaşça eriyor. Başını sallıyor. “Haklısın” diyor. “Tanışmıyoruz. Yeni tanışalım o zaman. Ben Arda. Kahve yaparım.”', 'arda_tanimaz'],
      [N, 'Bardağı alıp kapıya yürürken arkandan bir ses daha geliyor: “Tilkiyi de beğenmedin mi?” Cevap vermiyorsun. Ama bardağı çöpe de atmıyorsun.', 'arda_tanimaz'],
      [N, 'Arkanı dönüp çıkıyorsun. Kapının çanı çalıyor. Merdivene kadar yürüyorsun, sonra duruyorsun. Kalbin yarış merdivenini koşmuş gibi atıyor.', 'arda_kac'],
      [N, 'Telefonun titriyor. Bilinmeyen bir numara. “Kahven tezgâhta. Soğumasın. Ya da soğusun, istersen. A.” Numarayı kaydetmiyorsun. Silmiyorsun da.', 'arda_kac'],
      [N, 'Yukarı çıkarken bardağın sıcaklığı ya avucunda ya aklında. Seksen altı basamak bu sefer daha uzun. Dördüncü katın kapısında bir an duruyorsun.']],
      next: 'a6c' },

    a6c: { set: 'ofis', on: ['nurten', 'defne', 'tolga'], lines: [
      [N, 'Öğleden sonra ofis ağırlaşıyor. Güneş Haliç’in üstünden yana kaymış, uzun masanın üstüne pencere pencere sarı kareler düşüyor. Klavyeler, bir telefon, bir yerde fokurdayan çay.'],
      [N, 'Kaan size ilk gerçek işi veriyor: Fikir Kavanozu’nu boşaltıp okumak. “Yirmi beş yıllık kâğıt” diyor. “İçinde bir tane iyi fikir varsa bulun. Yoksa kavanozu yıkayın.”'],
      [N, 'Kavanozu ikiniz birden kaldırıyorsunuz. Ağır. Kâğıtları masanın üstüne döküyorsunuz; bir çığ gibi akıyorlar, bazıları yere uçuyor. Brif yazıcının üstünden bir pati uzatıp birini yakalıyor.'],
      [N, 'Kâğıtların çoğu şaka. “Daha çok lokum.” “Asansör ne zaman?” “Kaan gülsün.” Biri tarihli, on beş yıl önce: “Bir gün bu ofiste bir kedi olacak.” Altında imza yok ama el yazısı yuvarlak ve sıkı. Nurten Abla’nınkine benziyor.'],
      ['defne', 'Bak bu: “Fikirler kavanozda değil, merdivende gelir.” Altında T var. Tolga mı?'],
      ['tolga', 'Benim! Ben attım onu, dokuz yıl önce. Hâlâ doğru. Asansör çalışsaydı bu ajans batardı.'],
      [N, 'Tolga kalkıp yazıcıya gidiyor. Brif’i kucaklayıp yere indiriyor, kedinin yerine bir deste kâğıt koyuyor. Bir sayfa basıyor, sonra bir sayfa daha. Yazıcı bir tren gibi homurdanıyor.'],
      ['tolga', 'Ben kâğıtsız düşünemem çıraklar. Ekranda yazdığım şey bana yabancı gelir. Basarım, okurum, kalemle karalarım. Eski kafa. Nurten de kızar bana, toner pahalıymış.'],
      ['nurten', 'Pahalı tabii. Bir de herkes misafir girişinden basıyor, kim ne bastı belli olmuyor. Şifresi 1907. Yirmi yıldır değişmedi. Kimse kendi adıyla basmaz bu ofiste, yazarım da kime yazacağımı bilemem.'],
      [N, 'Nurten Abla bunu söyleyip hesap makinesine dönüyor. Kimse ona cevap vermiyor. Yazıcı susuyor; Brif yeniden yerine kıvrılıyor, kâğıtların sıcaklığına.'],
      [N, 'Defne kavanozun dibinde bir kâğıt daha buluyor. Yeni, bembeyaz, bugünün tarihiyle. Üstünde yalnızca tek kelime: “Hoş geldin.” Kime? İkinize de bakıyor, sonra kâğıdı katlayıp cebine koyuyor.'],
      [N, 'Kavanozu yıkıyorsunuz. Kurulayıp kâğıtların bir kısmını içine geri koyuyorsunuz; şakaları ve imzasızları. Kalanı Kaan’ın masasına bırakıyorsunuz. Kaan başını kaldırmadan hepsini alt çekmeceye koyuyor.'],
      [N, 'Saat altıya geliyor. Kapının önünde terlik sesleri. Ofis bir anda susuyor. Biri geldi.']],
      next: 'a7' },

    a7: { set: 'ofis', on: ['selma', 'kaan', 'defne', 'tolga'], lines: [
      [N, 'Ofisin ortasında bir kadın duruyor. Kısa, gümüş saçlı, gözlüğü başının üstünde. Ayağında ev terlikleri var; lacivert, kadife, burnu yuvarlak. Bütün ofis onun etrafında yarım daire olmuş.'],
      ['selma', 'Selma. Burayı ben kurdum. Kavanoz’u da ben getirdim. Bir de terlikleri. Ofiste ayakkabı giyilmez bende; fikir ayaktan girer.'],
      [N, 'Selma Hanım’ın sesi alçak ama odanın her köşesine ulaşıyor. Konuşurken elleri hiç kıpırdamıyor. Gözleri bir bir yüzlerin üstünden geçiyor, seninkinde bir saniye fazla duruyor.'],
      ['selma', 'Haber şu. Yalınkat Çay. Rizeli, altmış yıllık aile şirketi. Gençlere ulaşmak istiyorlar. Yedi hafta sonra büyük sunum var. Parlak Reklam da yarışta. Bu müşteriyi alırsak iki yıl rahat ederiz. Almazsak iki yıl çay içeriz, kendi paramızla.'],
      [N, 'Tolga gülüyor. Kimse ona katılmıyor. Tolga’nın gülüşü yavaşça kısılıyor; kupasını masaya bırakırken kulpundan değil gövdesinden tutuyor.'],
      ['selma', 'Stajyerler de bu işte. İkiniz de. Üç ay sonra biriniz kalacak. Kim kalacak, bu sunum gösterecek. Kaan size yol gösterecek. Kaan?'],
      ['kaan', 'Brif yarın gelecek. Bu gece kim kalırsa ilk fikir panosunu birlikte kuracağız. Zorunlu değil. Ama ilk gece hep hatırlanır.'],
      [N, 'Defne’nin eli hemen kalkıyor. Sonra yavaşça iniyor. Sana bakıyor; sen kalırsan o da kalacak, sen gidersen o da gidecek gibi. Rakip olmak böyle bir şey mi? Birbirini aynada izlemek?'],
      [N, 'Selma Hanım terliklerini sürüye sürüye kavanozun yanına gidiyor. Yıkanmış, yarıya kadar doldurulmuş kavanoza bakıyor. Bir kâğıt çıkarıp okuyor, gülümseyip geri atıyor.'],
      ['selma', 'Kavanozu yıkamışsınız. Yirmi beş yılda üçüncü kez yıkanıyor. İlkinde ajans iflastan döndü, ikincisinde Kaan geldi. Bakalım üçüncüsünde ne olacak.'],
      [N, 'Kaan masasında hiç kıpırdamıyor. Ama kulaklarının ucu kızarıyor. Bunu yalnızca sen görüyorsun, çünkü yalnızca sen ona bakıyorsun. Ya da öyle sanıyorsun; Defne de bakıyor.'],
      [N, 'Telefonun yeniden titriyor. Annen. Bu sefer mesaj değil, fotoğraf. Mutfak masası. İki tabak, iki çatal, ortada fırından yeni çıkmış bir tepsi. Üstünde: “Babanın en sevdiği. Saat yedide sofrada.”'],
      [N, 'İlk gün akşam yemeği. Annen sabahtan beri hazırlamış. Baban emekli olduğundan beri saat yedide sofraya oturur; bir dakika sonra değil. Telefon elinde ısınıyor. Kaan cevabını bekliyor.']],
      ipucu: 'İlk gecenin bir bedeli var, iki tarafta da. Kimin sofrasında olacağın, kimin aklında kalacağın demek.',
      choices: [
        { t: 'Kal. Anneye mesaj at: “Geç kalacağım, bana ayırın.”', to: 'a8k', set: 'gec_kal', guven: { kaan: +1, anne: -1 } },
        { t: 'Git. “Bu akşam ailemle yemek var. Yarın erkenden buradayım.”', to: 'a8e', set: 'eve_git', guven: { anne: +1 } }] },

    a8k: { set: 'ofis', mood: 'gece', on: ['kaan', 'defne'], lines: [
      [N, 'Saat dokuz. Ofis yarı karanlık. Yalnızca Kaan’ın masasının üstündeki lamba ve panonun üstüne tuttuğunuz el feneri yanıyor. Haliç’te vapurların ışıkları kayıyor.'],
      [N, 'Defne de kaldı. Panonun öbür ucunda, yapışkan notlarını renklerine göre diziyor. Arada bir sana bakıyor. Arada bir Kaan’a.'],
      [N, 'Pano bir duvar boyunda. Üstünde çay bardakları, Rize’nin yamaçları, bir köy kahvesi, bir üniversite kantini, bir de gece yarısı mutfakta yalnız bir çay bardağı. Hepsi dergilerden kesilmiş.'],
      ['kaan', 'Gençler çaydan hoşlanmıyor değil. Çayı annelerinin içtiğini düşünüyorlar. Biz onlara çayın kendilerinin olduğunu söyleyeceğiz. Nasıl? Bilmiyorum. Burası o yüzden boş.'],
      [N, 'Panonun ortasında kocaman bir boşluk var. Kaan oraya bakıyor. Lambanın ışığı yüzünün yarısında, öbür yarısı karanlıkta. Sabahki adama hiç benzemiyor şimdi; yorgun, biraz da genç.'],
      [N, 'Kaan bir kâğıdı panoya iğneliyor, sonra söküyor. Bir başkasını iğneliyor. Elleri hiç durmuyor. Sabah o kalemi tutan eller şimdi raptiyelerle uğraşıyor, sabırsız ve dikkatli.'],
      ['kaan', 'Bir çay bardağı düşün. İnce belli. Elinde tutuyorsun ama bir şey bekliyorsun. Ne bekliyorsun? Bu soruya cevap verirsen kampanyayı yazarsın.'],
      [N, 'Cevap vermiyorsun. Kaan da beklemiyor. Soruyu sorup panoya dönüyor, sanki soruyu sana değil Haliç’e sormuş gibi.'],
      [N, 'Defne saat onda gidiyor. “Annem bekler” diyor. Kapıda duruyor, sana bakıyor. “Sen kalıyor musun?” Başını sallıyorsun. Defne bir şey demeden çıkıyor. Topuk sesleri merdivende iniyor, iniyor.'],
      [N, 'Kaan masasının alt çekmecesini açıyor. Ağır bir çekmece. İçinden bir dosya almak için eğiliyor. Çekmece ağzına kadar dolu. Buruşuk, katlanmış, üstü kırmızıyla çizilmiş kâğıtlar. Yüzlercesi.'],
      [N, 'En üstte, eğri bir el yazısıyla bir slogan. Altında kırmızı kalemle: “Bunu annen bile almaz. K.” Geçen yılki stajyerin kâğıdı. Nurten Abla’nın anlattığı kâğıt.'],
      ['kaan', 'Mezarlık. Öyle diyorum buraya. Reddettiğim her şey burada. Hiçbirini atamıyorum.'],
      [N, 'Kaan çekmeceyi kapatmıyor. Dosyayı alıp masaya dönüyor. Çekmece açık kalıyor, kâğıtlar lambanın ışığında beyaz beyaz duruyor. En üstteki kâğıdın altından bir köşe görünüyor; bugünün tarihi, senin el yazın.']],
      ipucu: 'Bir insanın attığı şeylerden çok, atamadığı şeyler anlatır onu. Ama her çekmece açılmak için açık kalmaz.',
      choices: [
        { t: 'Çekmeceden kendi kâğıdını çıkar ve oku.', to: 'a8k2', set: 'mezarlik_ac', guven: { kaan: -1 } },
        { t: '“Neden atamıyorsun?” diye sor.', to: 'a8k2', set: 'mezarlik_sor', guven: { kaan: +1 } },
        { t: 'Çekmeceye dokunmadan panoya dön.', to: 'a8k2', set: 'mezarlik_birak' }] },

    a8k2: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kâğıdını çıkarıyorsun. Kırmızı çizgi, “Bana satamadın. K.” Ama kâğıdın arkasında da bir şey var. Kurşun kalemle, silik, çok küçük: “Üçüncü fikri bekle.”', 'mezarlik_ac'],
      [N, 'Kaan dönüyor. Elindeki kâğıdı görüyor. Yüzü kapanıyor, bir kapı gibi. “Mezarlıklar ziyaret edilir” diyor. “Kazılmaz.” Kâğıdı elinden alıp yerine koyuyor, çekmeceyi kapatıyor.', 'mezarlik_ac'],
      [N, 'Kaan bir süre cevap vermiyor. Dosyanın kapağını açıp kapatıyor. Sonra omuz silkiyor.', 'mezarlik_sor'],
      ['kaan', 'Çünkü bir gün biri gelip bunlardan birini benden daha iyi söyleyecek. O gün o kâğıdı çıkarıp “Ben bunu biliyordum” demek istiyorum. Ya da “Ben bunu öldürdüm, yanılmışım” demek. İkisi de lazım.', 'mezarlik_sor'],
      [N, 'Sonra sana bakıyor, uzun uzun. “Bunu kimse sormadı” diyor. “Sekiz yıldır.” Brif’in kimseden yemek almadığı süre. Bu ofiste sekiz yıl çok şeyin süresi.', 'mezarlik_sor'],
      [N, 'Panoya dönüyorsun. Boşluğun kenarına bir not iğneliyorsun: “Çay acele etmez.” Kaan arkandan bakıyor. Bir şey söylemiyor. Ama çekmeceyi kapatırken ses çıkarmıyor; yavaşça, sanki içinde uyuyan biri varmış gibi.', 'mezarlik_birak'],
      [N, 'Bir saat daha çalışıyorsunuz. Konuşmadan. Kaan bir kesik uzatıyor, sen iğneliyorsun. Sen bir kelime yazıyorsun, o başını sallıyor ya da sallamıyor. Panonun boşluğu biraz küçülüyor; ama ortası hâlâ bembeyaz.'],
      [N, 'Saat on bir buçukta ışıkları kapatıyorsunuz. Merdivende yan yana iniyorsunuz. Kaan her katta duruyor, ışığı yakıyor, sen geçince kapatıyor. Bir şey söylemiyor. Hanın kapısında ellerini cebine sokuyor.'],
      ['kaan', 'Eve nasıl gideceksin? Kurtuluş mu? Taksi çağırayım. Para benden değil; şirketten. Ama çağırma benden.'],
      [N, 'Taksinin arka koltuğunda telefonuna bakıyorsun. Annenden yedi cevapsız arama. Bir mesaj: “Tabağın fırında.” Bir mesaj daha, on dakika sonra: “Baban yemedi. Seni bekledi.”']],
      next: 'a9' },

    a8e: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Saat yediyi iki geçe kapıdan giriyorsun. Baban sofrada, peçetesi boynunda. Seni görünce peçeteyi düzeltiyor, ilk lokmayı alıyor. Bir dakika gecikmeyi bağışlamış.'],
      [N, 'Fırından yeni çıkmış bir tepsi. Babanın en sevdiği: patatesli tavuk, kenarları kızarmış, üstünde kekik. Annen bir tabağı ağzına kadar dolduruyor ve senin önüne koyuyor.'],
      ['anne', 'Anlat bakalım. Nasıldı? Patronun kim? Kaç kişisiniz? Masan pencere kenarında mı? Kadro ne zaman?'],
      [N, 'Annen soruları peş peşe sıralıyor, cevapları beklemiyor. Baban çatalını bırakıyor, ekmeğini sosa banıyor ve bir tek şey soruyor.'],
      ['baba', 'Kedileri var mı?'],
      [N, 'Annen babana dönüyor. “Kedi mi soruyorsun Recep?” Baban omuz silkiyor. “Her iyi iş yerinin bir kedisi olur. Postanede de vardı.”'],
      [N, 'Brif’i anlatıyorsun. Yazıcının üstünde uyuyan kediyi. Baban gülüyor. Bıyığının altındaki gülümseme bu sefer dışarı taşıyor. Annen de gülüyor, istemeden.'],
      [N, 'Seksen altı basamağı anlatıyorsun, kavanozu, Selma Hanım’ın terliklerini. Kırmızı kalemi anlatmıyorsun. Arda’yı hiç anlatmıyorsun. Annen her cümlede başını sallıyor, ama bir yerden sonra sallamayı bırakıyor ve yalnızca bakıyor.'],
      ['anne', 'Terlikle mi geziyor patron? Ayakkabısız? Ofiste? Recep, duydun mu?'],
      ['baba', 'Duydum. Akıllı kadın. Ayak rahat olunca kafa çalışır. Postanede de müdür terlikle gezseydi mektuplar zamanında giderdi.'],
      [N, 'Annen babana bir bakış atıyor, o bakışın içinde kırk yılın bütün münakaşaları var. Baban tavuğun kanadını tabağına alıyor. Konu kapanıyor. Kapanmış gibi görünüyor.'],
      [N, 'Sonra annen sofranın ortasındaki tepsiyi düzeltiyor ve sesini alçaltıyor. Gülüş bir anda masadan çekiliyor.']],
      next: 'a9' },

    a9: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Mutfakta, saat on ikiye çeyrek var. Annen hâlâ ayakta. Tabağın fırından çıkmış, önünde. Baban yatmış ama yatak odasının kapısı aralık; ışığı yanık.', 'gec_kal'],
      [N, 'Annen karşına oturuyor. Önlüğünü çıkarmamış. Ellerini masanın üstünde birleştiriyor. Bu, annenin “önemli bir şey konuşacağız” duruşu.', 'gec_kal'],
      ['anne', 'İlk günden gece yarısı. Bu iş böyle mi olacak? Dayın sordu bugün. Kadro var mıymış, sigorta tam mıymış. Ne diyeyim dayına?', 'gec_kal'],
      ['anne', 'Dayın aradı yemekten önce. Kadro var mıymış, sigorta tam mıymış, diye sordu. Ben de “akşam sorarım” dedim. Soruyorum. Ne diyeyim dayına?', 'eve_git'],
      [N, 'Annenin gözleri yorgun ama keskin. Cevabı biliyormuş gibi bakıyor. Belki biliyor. Belki yalnızca senden duymak istiyor.'],
      [N, 'Çantanın içinde kitabın ağırlığı hâlâ duruyor. Bütün gün omzunu çekti. Annen bunu biliyor; kitabı oraya o koydu.', 'kpss_canta'],
      [N, 'Masada, ekmek sepetinin yanında, sabah bıraktığın kitap duruyor. Annen onu hiç kaldırmamış. Bir sayfası kıvrık; annen gün içinde bir yerini açıp okumuş.', 'kpss_birak'],
      [N, 'Baban yatak odasından sesleniyor. “Kitap bende hanım. Gazetenin içinden çıktı. Ben de üç soru çözdüm. İkisini bildim.” Annen sana dönüyor. Bakışı her şeyi anlamış.', 'kpss_baba'],
      [N, 'Kabul mailinin son cümlesi gözlerinin önünde: deneme süresi üç aydır. Üç ay sonra iki kişiden biri. Annen bunu bilirse ne olur? Bilmezse ne olur?']],
      ipucu: 'Bu evde söylenmeyen şeyler büyür. Söylenenler de. Hangisinin büyümesine izin vereceksin?',
      choices: [
        { t: 'Doğruyu söyle: “Üç ay deneme. İkimizden biri kalacak.”', to: 'a9b', set: 'anneye_durust', guven: { anne: +1 } },
        { t: '“Kadrolu, anne. Sigorta da tam.”', to: 'a9b', set: 'anneye_yalan' },
        { t: '“Yorgunum anne. Yarın konuşalım.”', to: 'a9b', set: 'anneye_sus', guven: { anne: -1 } }] },

    a9b: { tel: { ad: 'Kaan', tur: 'dm' }, set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Annen bir süre hiçbir şey söylemiyor. Sonra elini uzatıp saçını düzeltiyor. Bir kez.', 'anneye_durust'],
      ['anne', 'Üç ay. Peki. Üç ay bekleriz. Ama sınav da üç ay sonra. Bir gözün orada olsun. Ben bir şey demiyorum.', 'anneye_durust'],
      [N, 'Annen rahatlıyor. Omuzları iniyor, kaşları açılıyor. Kalkıp sana bir bardak süt ısıtıyor. Bardağı önüne koyarken “Dayına söylerim” diyor. “Sevinir.”', 'anneye_yalan'],
      [N, 'Yatağına uzanırken yalanın tadı ağzında. Sütten daha uzun kalıyor. Annen yarın dayına söyleyecek. Dayın kuzen Sevgi’ye. Sevgi de bütün aileye.', 'anneye_yalan'],
      [N, 'Annen bir şey demiyor. Kalkıyor, tabağını alıyor, buzdolabına koyuyor. Kapıda dönüyor. “Yarın da yorgun olursun” diyor. “Bu iş seni hep yoracak.” Işığı kapatıyor.', 'anneye_sus'],
      [N, 'Odan karanlık. Pencerenin karşısındaki apartmanda bir televizyon mavi mavi yanıyor. Tavana bakıyorsun. Bütün gün gözünün önünden geçiyor: seksen altı basamak, kavanoz, kırmızı çizgi, bir tilki.'],
      [N, 'Telefonun titriyor. Saat on bir kırk yedi. Kaan. İlk kez sana yazıyor. Numaranı nereden bulduğunu düşünüyorsun; sonra hatırlıyorsun, Nurten Abla’nın formları.'],
      [N, 'Mesaj kısa: “Yarın 08.30. Sloganını getir. Düzeltilmiş hâlini değil. Üçüncü hâlini. K.”'],
      [N, 'Mesajı üç kez okuyorsun. Bir nokta, bir harf. Kaan’ın mesajları da konuşması gibi: kısa, keskin, sonunda bir boşluk bırakan. Cevap yazmaya başlıyorsun. Siliyorsun. Bir daha yazıyorsun. Yalnızca “Tamam” gönderiyorsun.'],
      [N, 'İki dakika sonra ekranın üstünde bir yazı beliriyor: yazıyor. Sonra kayboluyor. Sonra yeniden beliriyor. Sonra hiçbir şey gelmiyor. Kaan bir şey yazıp silmiş. Ne?'],
      [N, 'Telefonu göğsüne koyup gözlerini kapatıyorsun. Üçüncü hâl. Tolga da aynı şeyi söylemişti. Herkes üçüncüyü bekliyor. Neden?'],
      [N, 'Uyumak üzereyken telefon bir kez daha titriyor. Saat 01.12. Kaydetmediğin bir numara. Ama numarayı biliyorsun. Ezbere.'],
      [N, 'İki yıl önce de bu saatte yazardı. Tam bu saatte, bir dakika önce değil. Sen o zamanlar uyumuyor olurdun; uyumuyormuş gibi yapardın. Şimdi gerçekten uyumuyorsun.'],
      [N, 'Mesajda tek bir kelime var, bir soru işareti ve küçük, beceriksiz bir tilki emojisi yerine klavyeyle çizilmiş iki kulak: “Uyudun mu?”']],
      son: true,
      gelecek: 'Gelecek bölüm: Fikir Kavanozu. Brif geliyor, kavanoz doluyor ve senin üçüncü fikrin birinin çekmecesinde değil, herkesin ağzında. Ama gece yarısı basılan bir sunumun bir sayfasında küçük bir hata var.' }
  }
};
