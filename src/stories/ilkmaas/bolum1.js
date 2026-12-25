import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Bölüm 1: "Seksen Altı Basamak"
// Kanon ve karar omurgası: docs/ILKMAAS_KANON.md. Ofis 'ofis', ev 'ev', Karaköy sokakları 'sokak', Köşe Kahve 'kafe'.
// Büyük kararlar (sonraki bölümler okur):
//   k1_anne_dogru / k1_anne_sakla      Annene deneme süresini söylemek
//   k1_defne_ortak / k1_defne_rakip    Defne'yle ortak mı rakip mi
// Küçük kararlar yalnızca bu bölümde okunur.
// Mini oyunlar: a1 süreli karar · g1ara ofisi tanı (ara) · g1arda gece Arda yazıyor (sohbet).

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'i1_ilk', ad: 'İlk günü atlat', alt: 'Üç ay deneme, iki stajyer, tek kadro. Bugün herkes sana bakıyor.',
      adimlar: [{ id: 'merdiven', ad: 'Seksen altı basamağı çık' }, { id: 'ofis', ad: 'Ofisi tanı' }, { id: 'kaan', ad: 'Kaan’a bir cümle sat' }, { id: 'defne', ad: 'Defne’yle anlaş' }], gerek: 3,
      odul: { not: 'İlk gün bitti. Kimse ağlamadı.' } }],
  nodes: {
    g1soguk: { set: 'ofis', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısı, boş bir ajans. Yazıcının üstünde gri bir kedi uyuyor, pencerenin önündeki masada tek bir lamba yanıyor.'],
      [N, 'Biri masanın alt çekmecesini açıyor. İçi kâğıt dolu; hepsinin köşesine kırmızı kalemle aynı kelime yazılmış: “Satmaz.”'],
      [N, 'El, bugünkü kâğıdı da en üste koyup çekmeceyi kapatıyor. Yarın sabah bu ofise iki yeni stajyer gelecek.']],
      next: 'a0' },

    a0: { set: 'ev', bolum: 'Bölüm 1 · Seksen Altı Basamak', lines: [
      [N, 'Pazartesi sabahı, saat yedi. Bugün ilk iş günün: Karaköy’deki Kavanoz Reklam’a stajyer olarak başlıyorsun.'],
      [N, 'Mutfaktan çaydanlığın sesi ve kızaran ekmeğin kokusu geliyor. Çantanı açtığında içinde kocaman, turuncu bir kitap buluyorsun: KPSS Genel Kültür.'],
      ['anne', 'Ben koydum, bakma öyle. Öğle arası boş durursun, iki test çözersin.'],
      [N, 'Annen elinde bir saklama kabıyla kapıda duruyor. Kapağa sarı bir not yapıştırmış: “Altı dolma. Biri kimseye.”'],
      ['anne', 'Dayın aradı dün akşam. Tapuda sözleşmeli kadro açılacakmış, puanın tutarsa konuşurmuş. Ben bir şey demiyorum, aklında olsun.'],
      [N, 'Baban koltukta gazetesini katlıyor; gözlüğü burnunun ucunda, terliğinin biri ayağından çıkmış. Kırk yıl postacılık yapmış, emekli olalı üç yıl oldu. Sana bakmıyor ama dinliyor.'],
      ['baba', 'Bırak hanım, çocuğun ilk günü.'],
      [N, 'Kabı sığdırmak için kitabı yerinden oynatman gerekiyor.']],
      ipucu: 'Bu kitap bu evde bir kitaptan fazlası. Nereye koyduğuna annen de baban da bakıyor.',
      choices: [
        { t: 'Kitabı çantada bırak.', to: 'a0b', set: 'kpss_canta', guven: { anne: +1 } },
        { t: 'Kitabı çıkarıp masaya koy.', to: 'a0b', set: 'kpss_masa' },
        { t: 'Annen dönünce kitabı babanın gazetesinin altına kaydır.', to: 'a0b', set: 'kpss_baba' }] },

    a0b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Kitap çantada kalıyor. Annen rahatlıyor, yakanı düzeltiyor.', 'kpss_canta'],
      [N, 'Kitabı ekmek sepetinin yanına koyuyorsun. Annen bir şey demiyor, çayını biraz uzun karıştırıyor.', 'kpss_masa'],
      [N, 'Kitabı gazetenin altına itiyorsun. Baban gazeteyi hiç kaldırmadan üstüne bir de bardak koyuyor. Bıyığının altında bir şey kıpırdıyor.', 'kpss_baba'],
      [N, 'Annen ayakkabını bağlarken birden duruyor, yüzüne bakıyor.'],
      ['anne', 'Bir şey soracağım. Bu iş kadrolu, değil mi? Sigortası, maaşı, her şeyi tam?'],
      [N, 'Kabul mailini dün gece belki on kere okudun. “Deneme süresi üç ay. İki stajyerden biri kadroya alınacaktır.” Bu cümleyi annene hiç okumadın.']],
      ipucu: 'Annene söyleyeceğin şey bu sabahı kolaylaştırabilir. Ama üç ay sonra ne olacağını da bugün seçiyorsun.',
      choices: [
        { t: '“Değil anne. Üç ay deneme var, iki kişiden biri kalacak.”', to: 'a0c', set: 'k1_anne_dogru', guven: { anne: -1 },
          buyuk: 'Annen gerçeği bugün öğrendi. Bundan sonra her şeyi seninle konuşacak.' },
        { t: '“Kadrolu sayılır anne, merak etme.”', to: 'a0c', set: 'k1_anne_sakla', guven: { anne: +1 },
          buyuk: 'Annen işin kadrolu olduğunu sanıyor. Bu yalanı üç ay taşıyacaksın.' }] },

    a0c: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Annen bağcığı bırakıp doğruluyor. Bir an mutfağa bakıyor, sanki ocakta bir şey unutmuş gibi.', 'k1_anne_dogru'],
      ['anne', 'Biri mi kalacak? Öbürü ne olacak peki? Sokağa mı?', 'k1_anne_dogru'],
      ['baba', 'Öbürü de başka yere gider hanım. Dünya bir ajanstan ibaret değil.', 'k1_anne_dogru'],
      [N, 'Annen kitabı çantadan alıp yeniden içine koyuyor, bu sefer en üste. Bir şey demeden.', 'k1_anne_dogru'],
      [N, 'Annen gülümsüyor, saçını düzeltiyor. “Aferin” diyor. “Devlet de olsa özel de olsa kadro kadrodur.”', 'k1_anne_sakla'],
      [N, 'Baban gazetenin üstünden sana bir kez bakıyor. Sonra sayfayı çeviriyor.', 'k1_anne_sakla'],
      [N, 'Kapı kapanırken ikisi aynı anda “Hayırlı olsun” diyor. Merdivenlerde telefonun titriyor. Annen: “Kabı unutma. Kimseye verme.”']],
      next: 'a1' },

    a1: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Karaköy, sabah sekiz. Rıhtım Han dört katlı, taş bir bina; kapısının üstünde 1911 yazıyor. Giriş katında bir hırdavatçı kepenk açıyor, kaldırımda simitçi tablasını kuruyor.'],
      [N, 'Asansörün kapısına sararmış bir kâğıt yapıştırılmış: “Bakımdadır. Mart 2019.” Kavanoz Reklam dördüncü katta.'],
      [N, 'Merdivene adım attığın anda arkandan hızlı topuk sesleri geliyor. Elinde çelik bir termos olan, saçını sıkı sıkı toplamış bir kız sana yetişiyor.'],
      ['defne', 'Kavanoz’a mı? Ben de. Defne. Stajyer.'],
      ['defne', 'Seksen altı basamak, dün gelip saydım. Kim önce çıkarsa ilk kahveyi o seçer.'],
      [N, 'Gülüyor ama gözleri seni tartıyor. Basamaklar yüz yılda ortasından çukurlaşmış, iki kişi ancak yan yana sığıyor.']],
      sure: 8,
      ipucu: 'İlk on dakika, üç ayın havasını belirler.',
      choices: [
        { t: 'Koş. Bir basamak bile verme.', to: 'a1b', set: 'merdiven_yaris', guven: { defne: -1 }, adim: 'i1_ilk.merdiven' },
        { t: '“Yarışmayalım, birlikte çıkalım.”', to: 'a1b', set: 'merdiven_birlikte', guven: { defne: +1 }, adim: 'i1_ilk.merdiven' },
        { t: 'Kenara çekil. “Buyur, önden.”', to: 'a1b', set: 'merdiven_once', varsayilan: true, adim: 'i1_ilk.merdiven' }] },

    a1b: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Koşuyorsun. Defne bir an şaşırıyor, sonra o da hızlanıyor. Dördüncü kata bir basamak önde varıyorsun; ikiniz de nefes nefesesiniz.', 'merdiven_yaris'],
      ['defne', 'Bir sıfır. Not ettim.', 'merdiven_yaris'],
      [N, 'Yan yana çıkıyorsunuz. Defne her kattaki tabelayı yüksek sesle okuyor: avukat, mali müşavir, dövmeci, bir de terzi.', 'merdiven_birlikte'],
      ['defne', 'Babam eczacı. Bu işe girdim diye üç gün benimle konuşmadı. Seninkiler ne dedi?', 'merdiven_birlikte'],
      [N, 'Kenara çekiliyorsun. Defne teşekkür etmeden ikişer ikişer çıkıyor. Sen vardığında kapının önünde termosundan çay içiyor.', 'merdiven_once'],
      ['defne', 'Sağ ol. Ama bir dahakine verme, burada kibarlığa not vermiyorlar.', 'merdiven_once'],
      [N, 'Mavi boyalı bir kapının üstünde bir kavanoz çıkartması var. İtip içeri giriyorsunuz.']],
      next: 'a2' },

    a2: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'İçeri girince ilk gözüne çarpan, resepsiyondaki kocaman cam kavanoz. İçi katlanmış kâğıtlarla dolu, önündeki tabelada “Fikir Kavanozu” yazıyor.'],
      [N, 'Tabelanın altında daha küçük harflerle bir not var: “Aklına geleni yaz, at. Kimse okumayacak. Ya da herkes okuyacak.”'],
      [N, 'Ofis tek, uzun bir oda. Taş duvarlar, büyük pencereler, camın ardında Haliç. Pervazda kurumuş bir fesleğen, duvarlarda eski kampanyaların çerçeveli afişleri var. Köşedeki yazıcının üstünde gri, tombul bir kedi uyuyor.'],
      ['nurten', 'O Brif. Ofisin kedisi. Yazıcı ısınınca üstüne yatar, bir şey basacaksanız önce onu kaldırın.'],
      [N, 'Kapının dibindeki masada oturan kadın Nurten Abla. Yirmi altı yıldır burada muhasebeci; maaşlar, sigortalar, mesai çizelgesi onda. Önüne bir yığın kâğıt koyuyor.'],
      ['nurten', 'Sigorta, banka, gizlilik sözleşmesi. Hepsini imzalayacaksın evladım.'],
      [N, 'Sonra bir lokum kutusunu sana doğru itiyor ve sesini alçaltıyor.'],
      ['nurten', 'Ben bir şey demiyorum ama geçen yılki stajyer buradan ağlayarak çıktı. Kaan Bey yüzünden.']],
      ipucu: 'Nurten Abla her şeyi bilir. Ondan ne kadar dinlediğin, ona ne kadar yakın olacağını belirler.',
      choices: [
        { t: 'Bir lokum al. “Anlat Nurten Abla.”', to: 'a2b', set: 'nurten_dinle' },
        { t: 'Lokumu al, kâğıtlara dön.', to: 'a2b', set: 'nurten_lokum', guven: { defne: +1 } },
        { t: '“Kaan Bey nasıl biri peki?”', to: 'a2b', set: 'nurten_kaan' }] },

    a2b: { set: 'ofis', on: ['nurten', 'tolga'], lines: [
      ['nurten', 'Selma Hanım kurdu burayı, iki masayla. Ben üçüncü masaydım. Bu kavanozu yirmi beş yılda üç kere yıkadık, düşün.', 'nurten_dinle'],
      [N, 'Nurten Abla omuz silkiyor ama kutuyu geri çekmiyor. Defne öbür masadan sana küçük bir baş selamı veriyor.', 'nurten_lokum'],
      ['nurten', 'Bir gün çok iyi, bir gün kırmızı kalem. Ama kimseyi kayırmaz. Bu ofiste ondan başka öyle biri yok.', 'nurten_kaan'],
      ['nurten', 'Bir de şunu yaz bir yere: yazıcıyı daha kendi adınla kullanamazsın, hesabın açılmadı. Misafir girişiyle basarsın, şifresi 1907.'],
      [N, 'Kapı açılıyor, önce simit kokusu giriyor, sonra elinde koca bir poşetle bıyıklı bir adam. Kırk yaşlarında, gömleğinin kolları sıvalı.'],
      ['tolga', 'Günaydın Kavanoz! Simitler benden. Aa, yeni yüzler. Hoş geldiniz çıraklar, ben Tolga. Metin yazarıyım, on dört yıldır buradayım.'],
      [N, 'Tolga herkese simit dağıttıktan sonra kendi kupasına çay dolduruyor. Kupanın üstünde kırmızı harflerle “DÜNYANIN EN İYİ ABİSİ” yazıyor, kulpu kırılıp yapıştırılmış.'],
      ['tolga', 'Yeğenim almıştı. Ben düşürdüm, ayıp ettim, sonra oturup yapıştırdık. Neyse. Ben kâğıtsız düşünemem, her şeyi basarım. Yazıcıyla aram iyidir.'],
      [N, 'Kapı bir kez daha açılıyor. Bu sefer kimse günaydın demiyor.']],
      next: 'a3' },

    a3: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'İçeri giren adam otuz yaşlarında. Siyah ceket, siyah tişört, boyası atmış spor ayakkabılar; kolunun altında bir dizüstü bilgisayar. Kimseye bakmadan pencerenin önündeki masaya gidiyor.'],
      ['kaan', 'Stajyerler. İkiniz de gelin.'],
      [N, 'Defne’yle masanın önünde ayakta duruyorsunuz. Adam cebinden kırmızı bir keçeli kalem çıkarıp kapağını dişleriyle açıyor.'],
      ['kaan', 'Kaan. Kreatif grup başkanıyım. Mutfakta bir çay ocağı var; kapağı kırık, bir gözü çalışmıyor.'],
      ['kaan', 'Bana o ocağı satın. Tek cümle. On dakikanız var.'],
      [N, 'Mutfak dar. Ocağın düğmesinde yılların çay lekesi var ama demlikteki çay ofisin en sıcak şeyi. Defne tezgâha renk renk yapışkan notlar diziyor.'],
      ['defne', 'Ben güvenilirlikten gideceğim. Bozuk ama çalışıyor. Sen?'],
      [N, 'Defne’nin notlarından biri yere düşüyor. Mavi bir not; üstünde tek kelime yazıyor: “Ortak.” Defne eğilip almıyor.']],
      ipucu: 'Kaan kolay cümle sevmez. Ama riskli cümlenin de bir bedeli var.',
      choices: [
        { t: 'Cesur olanı yaz: “Bu ofiste bozuk olmayan tek şey sabah çayı.”', to: 'a3b', set: 'slogan_cesur', guven: { kaan: +1 }, adim: 'i1_ilk.kaan' },
        { t: 'Sağlam olanı yaz: “Yıllardır her sabah aynı sıcaklıkta.”', to: 'a3b', set: 'slogan_guvenli' },
        { t: 'Mavi notu alıp Defne’ye uzat: “Birlikte yazalım.”', to: 'a3b', set: 'slogan_ortak', guven: { defne: +1 }, adim: 'i1_ilk.kaan' }] },

    a3b: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'Kaan kâğıdını ışığa tutup okuyor. Kaşı bir milim kalkıyor.', 'slogan_cesur'],
      ['kaan', 'Ofise laf sokarak ocak satıyorsun. Biraz kaba. Ama aklımda kaldı.', 'slogan_cesur'],
      [N, 'Kaan kâğıdı okuyup başını sallıyor, sonra köşesine kırmızı kalemle bir şey yazıyor.', 'slogan_guvenli'],
      ['kaan', 'Doğru cümle. Sigorta şirketi bayılır. Ben sigorta şirketi değilim.', 'slogan_guvenli'],
      [N, 'Defne mavi notu bir an elinde tutuyor. Sonra kaleminin kapağını açıyor. İkiniz tek kâğıda tek cümle yazıyorsunuz: “Bozuk ama bizim.”', 'slogan_ortak'],
      ['kaan', 'İki kişi, tek cümle. Bu iyi. Ama burada iki kişi kadroya girmiyor, bunu da bilin.', 'slogan_ortak'],
      [N, 'Kaan kâğıtları alt çekmeceye atıyor. Çekmece bir an açık kalıyor; içi tıka basa kâğıt dolu.'],
      ['kaan', 'Öğleden sonra ofisi öğrenin. Kim nerede oturur, ne nerede durur. Burada her şey bir yerde saklanır.']],
      next: 'g1ara' },

    g1ara: { set: 'ofis', lines: [
      [N, 'Öğle arasından dönüyorsun. Kaan camlı odada telefonda, Nurten Abla hesap makinesinin başında. Herkesin bir köşesi var; seninki henüz yok.']],
      ipucu: 'Bir ofiste insanlar en çok saklamaya çalıştıkları şeyleri ortada bırakır.',
      oyun: { tur: 'ara', soru: 'Ofisi tanı. Kim neyi nerede saklıyor?', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'buyuk_saksi', ad: 'Siyah sepet', t: 'Siyah sepete kâğıtlar tıkıştırılmış. Hepsinin köşesinde kırmızı kalemle “Satmaz.” yazıyor.' },
          { yer: 'kolon', ad: 'Kolon', t: 'Kolona bantlanmış bir çay listesi var: “Tolga: demli. Nurten: açık. Kaan: içmez. Selma Hanım: ne bulursa.”' },
          { yer: 'cam_oda', ad: 'Tezgâhın yanındaki oda', t: 'Mutfak tezgâhının yanındaki camlı odanın kapısında bir kâğıt asılı: “Demlik.” Toplantı odasının adı buymuş.' },
          { yer: 'saksi', ad: 'Sarkıt lamba', bos: true, t: 'Sarkıt lambanın altındaki masada bir kaktüs var. Biri dibine çay dökmüş, kaktüs bundan pek memnun görünmüyor.' },
          { yer: 'pencere', ad: 'Koridorun ucu', bos: true, t: 'Koridorun ucundaki pencereden Galata Köprüsü görünüyor. Köprüdeki balıkçılar senden daha çok balık tutmuş.' },
          { yer: 'hali', ad: 'Fayans zemin', bos: true, t: 'Fayansın ortasında bir kedi tüyü yumağı duruyor. Brif burada da imzasını atmış.' }],
        sonucMetni: { tamam: 'Reddedilen fikirler, çay listesi, Demlik. Ofisi biraz tanıdın.', eksik: 'Kaan camlı odadan çıkıyor. Sen hâlâ kaktüsün başındasın.' } },
      choices: [
        { t: 'Ofisi tanıdın.', to: 'g1defne', sonuc: 'tamam', set: 'g1_ofis_tamam', adim: 'i1_ilk.ofis' },
        { t: 'Masana döndün.', to: 'g1defne', set: 'g1_ofis_yarim' }] },

    g1defne: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Fotokopi makinesi bir sayfayı yutuyor, geri vermiyor. Defne makinenin kapağını açmış, içine bakıyor.', 'g1_ofis_yarim'],
      [N, 'Fotokopi makinesi bir sayfayı yutuyor. Siyah sepetteki “Satmaz” yığınını gördükten sonra makinenin bile bir şey saklamasına şaşırmıyorsun.', 'g1_ofis_tamam'],
      [N, 'Sıkışan kâğıdı birlikte çekiyorsunuz. Kâğıt Kaan’ın yarım kalmış bir taslağı. Defne hemen katlayıp makinenin üstüne koyuyor.'],
      ['defne', 'Okumadık. Bir kural bu.'],
      ['defne', 'İkinci kural, birbirimizin ayağına basmayacağız. Üç ay sonra kim kalırsa kalsın, temiz kalsın.'],
      [N, 'Termosunun kapağını açıyor; termosun üstünde kenarı ezilmiş bir eczane logosu var. Tarçınlı bir çay kokusu yayılıyor.'],
      ['defne', 'Peki biz neyiz? Rakip mi, ortak mı? Söyle, ona göre çayı paylaşırım.']],
      ipucu: 'Defne ne cevap verirsen ona göre davranacak. Üç ay boyunca.',
      choices: [
        { t: '“Ortağız. Kadroya kadar her şeyi paylaşırız.”', to: 'g1defne2', set: 'k1_defne_ortak', guven: { defne: +1 }, adim: 'i1_ilk.defne',
          buyuk: 'Defne’yle ortak oldun. Ne bulursa seninle paylaşacak.' },
        { t: '“Rakibiz. Temiz ama rakip.”', to: 'g1defne2', set: 'k1_defne_rakip', guven: { defne: -1 }, adim: 'i1_ilk.defne',
          buyuk: 'Defne’yle rakip oldunuz. Bundan sonra seni de hesaba katacak.' }] },

    g1defne2: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Defne termosun kapağına çay döküp sana uzatıyor. Ilık. Kadıköy’den buraya kadar soğumuş.', 'k1_defne_ortak'],
      ['defne', 'Tamam. Ortağız. Ama sunumda ağlarsan seni tanımıyorum.', 'k1_defne_ortak'],
      [N, 'Defne başını sallıyor, kapağı kapatıyor. Yapışkan notlarından birine bir şey yazıp cebine koyuyor.', 'k1_defne_rakip'],
      ['defne', 'Dürüst olduğun için sağ ol. Ben de dürüst olayım, ben kazanmaya geldim.', 'k1_defne_rakip'],
      [N, 'Ofisin kapısından terlik sesi geliyor. Defne’nin yüzü bir anda ciddileşiyor.']],
      next: 'a5' },

    a5: { set: 'ofis', on: ['selma', 'kaan', 'tolga', 'nurten'], lines: [
      [N, 'İçeri giren kadın altmışlarında. Kısa, gümüş rengi saçları var, gözlüğü başının üstünde, ayağında yün terlikler. Herkes ayağa kalkıyor.'],
      [N, 'Selma Hanım, Kavanoz’un kurucusu. Elinde yarısı içilmiş bir bardak çay, bileğinde ince bir bilezik var. Kavanozun önünde durup içinden rastgele bir kâğıt çekiyor, okuyup geri atıyor.'],
      ['selma', 'Yeni müşterimiz Yalınkat Çay. Rizeli, altmış yıllık bir aile şirketi, gençlere ulaşmak istiyorlar. Final sunumu beş hafta sonra, ayın on dokuzunda.'],
      ['selma', 'İki stajyerimiz var, deneme süresi bitince biri kalacak. Bunu saklamayacağım, siz de saklamayın.'],
      [N, 'Sonra gözlüğünü indirip sana bakıyor.'],
      ['selma', 'Sen neden buradasın?']],
      ipucu: 'Selma Hanım az soru sorar. Verdiğin cevabı unutmaz.',
      choices: [
        { t: '“Bilmiyorum. Öğrenmek için.”', to: 'a5b', set: 'selma_durust' },
        { t: '“Kalmak için.”', to: 'a5b', set: 'selma_iddiali', guven: { defne: -1 } },
        { t: '“Annem KPSS’ye girmemi istiyor. Ondan kaçmak için.”', to: 'a5b', set: 'selma_saka' }] },

    a5b: { set: 'ofis', on: ['selma', 'tolga'], lines: [
      ['selma', 'İyi cevap. Çoğu kişi bildiğini sanır.', 'selma_durust'],
      ['selma', 'Herkes kalmak için buradadır. Bakalım neyle kalacaksın.', 'selma_iddiali'],
      [N, 'Tolga kahkahayı basıyor. Selma Hanım gülmüyor ama gözlüğünü başına kaldırıyor.', 'selma_saka'],
      ['selma', 'Kötü bir sebep değil. Benim annem de hemşire olmamı istiyordu.', 'selma_saka'],
      [N, 'Selma Hanım terliklerini sürüyerek odasına gidiyor. Tolga sana göz kırpıp simitlerin kalanını poşete dolduruyor.'],
      ['tolga', 'Öğlen aşağıya, Köşe Kahve’ye in. Barista çocuk iyidir, akşamları Parlak Reklam’a çizim yapıyor ama kahvesi temiz.']],
      next: 'a6' },

    a6: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Köşe Kahve hanın tam altında. Küçük bir yer; dört masa, bir tezgâh, camda tebeşirle yazılmış bir menü. Kahve makinesinin buharı camı buğulamış.'],
      [N, 'Tezgâhın arkasındaki çocuğu tanıyorsun. Arda. Üniversitede iki yıl birlikteydiniz. Eskişehir’den sonra İstanbul’a birlikte gelecektiniz, otobüs kalkarken o peronda kalmıştı.'],
      [N, 'İki yıldır konuşmadınız. Şimdi elinde bir bardak, kulağının arkasında ucu kemirilmiş bir kalemle sana bakıyor.'],
      ['arda', 'Sütlü, şekersiz, çok sıcak. Hâlâ öyle mi?']],
      ipucu: 'Arda’yla aranda yarım kalan bir şey var. Bugün ona ne kadar yaklaşacağını sen seçiyorsun.',
      choices: [
        { t: '“Hâlâ öyle. Sen burada ne yapıyorsun Arda?”', to: 'a6b', set: 'arda_konus', guven: { arda: +1 } },
        { t: '“Pardon, tanışıyor muyuz?”', to: 'a6b', set: 'arda_tanimaz', guven: { arda: -1 } },
        { t: 'Bir şey deme. Kahveni al, çık.', to: 'a6b', set: 'arda_kac' }] },

    a6b: { set: 'kafe', on: ['arda'], lines: [
      ['arda', 'İki aydır buradayım. Akşamları da serbest çizim yapıyorum, kirayı ancak öyle çıkarıyorum.', 'arda_konus'],
      [N, 'Arda bir an duruyor, sonra gülüyor. “Tanışmıyoruz” diyor. “Ben sütlü şekersiz çok sıcak içen herkese böyle bakarım.”', 'arda_tanimaz'],
      [N, 'Kahveni alıp kapıya yürüyorsun. Arda arkandan bir şey demiyor.', 'arda_kac'],
      [N, 'Bardağın üstüne kalemle küçük bir tilki çizilmiş. Üniversitede de her şeyin kenarına tilki çizerdi.'],
      [N, 'Merdivenleri çıkarken fark ediyorsun: seksen altı basamağı bu sefer saymadın.']],
      next: 'a6c' },

    a6c: { set: 'ofis', on: ['tolga', 'kaan'], lines: [
      [N, 'Masana dönüp çantanı açtığın anda turuncu kitap kayarak yere düşüyor. Kapağı açılıyor, içindeki deneme sınavı kâğıtları yere dağılıyor.'],
      [N, 'Tolga eğilip kitabı alıyor, kapağını yüksek sesle okuyor: “KPSS Genel Kültür.” Ofiste birkaç kafa kalkıyor.'],
      ['tolga', 'Vay, çırağın bir B planı var.'],
      [N, 'Kaan camlı odanın kapısında duruyor. Kitaba bir an bakıyor, sonra sana.']],
      ipucu: 'Bu kitabı nasıl sahiplendiğin, bu ofiste seni nasıl göreceklerini değiştirebilir.',
      choices: [
        { t: '“Annemin. Ben sınava girmiyorum.”', to: 'a6d', set: 'kitap_anne' },
        { t: '“Benim. Her ihtimale karşı.”', to: 'a6d', set: 'kitap_benim', guven: { kaan: -1 } },
        { t: 'Bir şey deme. Kitabı alıp çekmecene koy.', to: 'a6d', set: 'kitap_sus' }] },

    a6d: { set: 'ofis', on: ['tolga', 'kaan'], lines: [
      ['tolga', 'Bizimki de hâlâ “Gel bankaya gir” diyor, kırk iki yaşındayım. Annelerin işi bu.', 'kitap_anne'],
      [N, 'Kaan kaşını kaldırıyor. “Dürüst” diyor ve kapıyı kapatıyor. Bunun iyi mi kötü mü olduğunu çıkaramıyorsun.', 'kitap_benim'],
      [N, 'Kitabı alt çekmecene koyuyorsun. Tolga omzuna bir kez vurup masasına dönüyor, kimse bir daha sormuyor.', 'kitap_sus'],
      [N, 'Yerde kalan son kâğıdı Defne alıp sana uzatıyor. Annenin el yazısıyla bir soru kâğıdı: “Türkiye’nin en uzun nehri?” Altına “Kızılırmak” yazılmış ve üç kere çizilmiş.'],
      [N, 'Defne kâğıdı verirken gülmemek için dudağını ısırıyor.']],
      next: 'a7' },

    a7: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Saat yedi. Ofiste Defne’yle senden başka kimse kalmamış. Kaan masasının başında, sabahki kâğıtları tek tek geri veriyor.'],
      [N, 'Seninkinin köşesine kırmızı kalemle iki satır yazmış: “Bana satamadın. K.”'],
      [N, 'Defne kendi kâğıdına bakıp çantasını topluyor. Onunkinde de aynı cümle var.'],
      ['kaan', 'İlk fikir herkesin fikridir. Yarın daha iyisini getirin.'],
      [N, 'Kaan alt çekmeceyi açıp bugünkü kâğıtları içine bırakıyor. Çekmece tıka basa kâğıt dolu. Yüzlerce “Satmaz.”']],
      ipucu: 'Bu çekmecenin bir adı ve bir hikâyesi var. Sormak için geç saati beklemek gerekiyor.',
      choices: [
        { t: '“Kâğıtları neden atmıyorsunuz?”', to: 'a7b', set: 'mezarlik_sor', guven: { kaan: +1 } },
        { t: '“Yarın daha iyisini getireceğim.” Çık.', to: 'a7b', set: 'eve_git' },
        { t: '“Bu cümleyi kimden öğrendiniz? Bana satamadın.”', to: 'a7b', set: 'mezarlik_kim' }] },

    a7b: { set: 'ofis', mood: 'gece', on: ['kaan'], lines: [
      ['kaan', 'Buna Mezarlık diyorum. Reddedilen fikir ölmez, burada bekler. Bazıları yıllar sonra geri gelir.', 'mezarlik_sor'],
      [N, 'Kaan çekmeceyi kapatırken ilk kez sana doğrudan bakıyor. Sonra başını eğip ekranına dönüyor.', 'mezarlik_sor'],
      [N, 'Kaan başını kaldırmadan “Göreceğiz” diyor.', 'eve_git'],
      [N, 'Kaan bir an kalemin kapağıyla oynuyor. “Bir gün söylerim” diyor. “Bugün değil.”', 'mezarlik_kim'],
      [N, 'Çıkarken resepsiyondaki kavanozun önünde duruyorsun. Yanında bir deste boş kâğıt ve ipine bağlı bir kalem var.']],
      ipucu: 'Kavanoza atılan kâğıt kaybolmaz. Bir gün biri onu okur.',
      choices: [
        { t: 'İlk günü yaz: “Seksen altı basamak. Biri kalacak.”', to: 'a7c', set: 'kavanoz_gun' },
        { t: 'Bir fikir yaz, imzala.', to: 'a7c', set: 'kavanoz_imza', guven: { kaan: +1 } },
        { t: 'Hiçbir şey yazma.', to: 'a7c', set: 'kavanoz_bos' }] },

    a7c: { set: 'ofis', mood: 'gece', lines: [
      [N, 'Kâğıdı katlayıp kavanoza atıyorsun. Yüzlerce kâğıdın arasına karışıp kayboluyor.', 'kavanoz_gun'],
      [N, 'Aklına gelen ilk cümleyi yazıp altına adını koyuyorsun: “Çay bekler.” Kâğıt kavanozun dibine doğru kayıyor.', 'kavanoz_imza'],
      [N, 'Kalemi bırakıyorsun. Kavanozdaki kâğıtların bir kısmı sararmış; bazıları senden yaşlı.', 'kavanoz_bos'],
      [N, 'Merdivenden inerken Brif yazıcının üstünden başını kaldırıp seni izliyor. Seksen altı basamak inişte daha kısa geliyor.']],
      next: 'a8' },

    a8: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Eve döndüğünde masa kurulmuş: mercimek çorbası, bir tabak turşu, babanın sevdiği közlenmiş biber. Annen kabı açıp dolmaları sayıyor. Altı tane eksiksiz, çünkü yemeye vaktin olmadı.'],
      ['anne', 'Yemedin mi? Aç mı kaldın bütün gün?'],
      ['anne', 'Patron nasıl? Kadro konusu açıldı mı?', 'k1_anne_dogru'],
      ['anne', 'Kadro için bir kâğıt imzalattılar mı? Sigorta girişin yapıldı mı?', 'k1_anne_sakla'],
      [N, 'Baban sessizce önüne bir bardak çay koyuyor. Bıyığının altından soruyor: “Kedileri var mı?”'],
      [N, 'Çantandaki turuncu kitap hâlâ orada. Bütün gün bir kez bile açmadın.']],
      ipucu: 'Bu akşam annene anlattığın gün, onun bu işe nasıl bakacağını belirler.',
      choices: [
        { t: 'Her şeyi anlat: kavanozu, Kaan’ın kalemini, Defne’yi.', to: 'a8b', set: 'aksam_anlat', guven: { anne: +1 } },
        { t: '“İyiydi anne.” Yorgunum de, odana geç.', to: 'a8b', set: 'aksam_kisa' },
        { t: 'Babana kediyi anlat. Brif’i.', to: 'a8b', set: 'aksam_brif' }] },

    a8b: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Anlattıkça annenin yüzü bir yumuşuyor bir geriliyor. Kırmızı kalem kısmında kaşlarını çatıyor, kavanoz kısmında gülüyor.', 'aksam_anlat'],
      ['anne', 'Bir kavanoza kâğıt atıyorlar, öyle mi? Devlet dairesinde dilekçe var, burada kavanoz. Peki.', 'aksam_anlat'],
      [N, 'Odana geçiyorsun. Kapının arkasından annenin babana bir şeyler fısıldadığını duyuyorsun.', 'aksam_kisa'],
      [N, 'Kediyi anlatınca baban gazeteyi bırakıp dinliyor. Yazıcının üstünde uyuduğunu söyleyince gülüyor; bu sefer bıyığı da saklayamıyor.', 'aksam_brif'],
      ['baba', 'Bizim merkezde de bir kedi vardı. Mektup torbalarının üstünde uyurdu. Adı Pul’du.', 'aksam_brif'],
      [N, 'Saat on biri kırk yedi geçe telefonun titriyor. Kaydetmediğin bir numara.'],
      [N, 'Kaan’dan bir mesaj: “Yarın 08.30. Üçüncü hâlini getir. K.”']],
      next: 'g1arda' },

    g1arda: { set: 'ev', mood: 'gece', lines: [
      [N, 'Gece biri on iki geçe telefon yeniden titriyor. Bu numarayı kaydetmedin ama ezbere biliyorsun.']],
      ipucu: 'Arda bu saatte yazıyorsa uyuyamıyor demektir.',
      oyun: { tur: 'sohbet', kim: 'arda', soru: 'Arda yazıyor.', akis: [
        ['arda', 'uyudun mu'],
        ['arda', 'bugün kahveni kendim yaptım bu arada. stajyer kız sütü az koyuyor'],
        ['arda', 'özür dilerim. iki yıl önce için. peronda kalmam için', 'arda_konus'],
        ['arda', 'tamam tanışmıyoruz. ama tilkiyi gördün di mi', 'arda_tanimaz'],
        { secenek: [
          { t: 'Gördüm. Hâlâ aynı tilki.', y: 1, sonuc: 'iyi', cevap: [['arda', 'kulakları biraz büyüdü'], ['arda', 'iyi geceler. ilk gün nasıldı yarın anlatırsın']] },
          { t: 'Uyu Arda. Yarın işim var.', y: -1, sonuc: 'kotu', cevap: [['arda', 'haklısın. iyi geceler']] },
          { t: 'Neden şimdi yazıyorsun?', y: 0, cevap: [['arda', 'saat birde cesaret geliyor. sabah gidiyor'], ['arda', 'iyi geceler']] }] }] },
      choices: [
        { t: 'Arda’yla yazıştın.', to: 'a9', sonuc: 'iyi', set: 'g1_arda_iyi', guven: { arda: +1 } },
        { t: 'Arda’yı uyuttun.', to: 'a9', sonuc: 'kotu', set: 'g1_arda_soguk' },
        { t: 'Kısa yazıştın.', to: 'a9', set: 'g1_arda_kisa' }] },

    a9: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Telefonu ters çevirip tavana bakıyorsun. Arda’nın tilkisi gözünün önünden gitmiyor.', 'g1_arda_iyi'],
      [N, 'Telefonu sessize alıyorsun. Ekran bir kez daha yanıyor, sonra sönüyor.', 'g1_arda_soguk'],
      [N, 'Telefonu komodine bırakıyorsun. Ekran biraz daha yanık kalıyor.', 'g1_arda_kisa'],
      [N, 'Yarın sabah sekiz buçukta Kaan’ın önüne üçüncü bir cümle koyman gerekiyor. Elinde ilk ikisi bile yok.'],
      [N, 'Kalkıp çantandaki turuncu kitabı açıyorsun. İlk sayfaya, annenin el yazısıyla bir not yazılmış: “Bir kapı kapanırsa öbürü açık dursun.”']],
      gelecek: 'Gelecek bölümde: Yalınkat Çay’ın müdürü on iki ince belli bardakla geliyor ve fikir senden çıkıyor. Ama perşembe gecesi yazıcı bir sayfa fazla basıyor.' }
  }
};
