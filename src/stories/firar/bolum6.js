import { N } from '../_ortak.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 6: "Arife Akşamı"
// Kanon: docs/FIRAR_KANON.md
// Mekânlar: ev (muhtarlık sabah, babaannenin köy evi), sokak (köy meydanı), kafe (kahvehane), bahce (arife sofrası, gece).
// KARAKTERLER: nehir, nebahat, husnu, turan, baba, anne, gonul, efe, baris, haluk.
// Okunan önceki bayraklar: kimlik_al / baba_verdi / kimlik_babada / kimlik_birak, nehir_yakin / nehir_resmi, gece_baba, yorum_kalsin,
//   turan_soru / turan_mesafe / turan_saril, delil_kooperatif, defter_kopya, is_itiraf, efe_baba_yaz, haluk_turan, mektup_foto, soz_imza.
// Bu bölümün bayrakları:
//   anons_nehir / anons_sen / anons_efe          köy anonsunu kim yapıyor
//   karsila_sarul / karsila_baba / karsila_cek   babaanne meydana girerken
//   ev_kal / ev_cik / ev_turan                   babaannenin evinde baba-oğul
//   kayit_al / kayit_yuz / kayit_nehir           kahvehanede Turan'ın telefonu
//   muayene_karsi / muayene_sus / muayene_destek sofrada doktor teklifi
//   karanlik_kapi / karanlik_canta / karanlik_turan   elektrik kesilince

export const cast = {};

export const bolum6 = {
  start: 'f0',
  nodes: {
    f0: { set: 'ev', bolum: 'Bölüm 6 · Arife Akşamı', on: ['nehir', 'baris'], lines: [
      [N, 'Sabah sekiz. Muhtarlık. Bir oda, bir masa, bir bayrak, bir de duvarda köyün haritası. Masanın üstünde bir mikrofon. Mikrofonun kablosu pencereden çıkıp caminin minaresine, oradan da köyün bütün hoparlörlerine gidiyor.'],
      [N, 'Nehir planını anlatıyor. Hızlı, net, ziraat mühendisi gibi. Turan Bey meydana adam dikti. İki adam, iki sandalye, bir termos çay. Ağacın altına sandalye kurulmasın diye.'],
      ['nehir', 'Ama köy meydanı köyündür. Turan Bey’in değil. Öğlen Nebahat Hanım geldiğinde bütün köy meydanda olursa, iki adam ne yapacak? Kırk kişiyi kovamazlar.'],
      ['nehir', 'O yüzden anons yapacağız. Köyde herkes anonsa gelir. Cenaze, düğün, kayıp inek. Hepsi anonsla duyurulur.'],
      [N, 'Barış muhtarlığın kapısında duruyor. Sabah erkenden seni aramış, “Ne yapıyorsunuz?” diye sormuş. Sen de “Gel” demişsin. Şimdi Nehir’e bakıyor, Nehir ona. İkisi birbirini tartıyor. Sen ortadasın.'],
      ['baris', 'Merhaba. Barış. Hüsnü Kaptan’ın torunu. Kabin memuruyum. Anonsları severim.'],
      ['nehir', 'Nehir. Muhtar. Ben de severim. Ama burada anonsun bir usulü var.'],
      [N, 'Nehir mikrofonu masanın ortasına koyuyor. Kimin yapacağı belli değil. Bir köy anonsu, bir bayram arifesi, bir babaannenin dönüşü. Bunu yapan kişi bu köyde unutulmaz.'],
      [N, 'Efe de kapıda beliriyor, telefonu elinde. “Abi, bunu canlı yayına verelim. Kırk bin kişi izler. Köy anonsu! Kimse görmedi böyle bir şey!”']],
      ipucu: 'Anonsu kim yaparsa, köy babaanneyi onun sesiyle karşılayacak. Bu ses, bayramın geri kalanında kimin yanında kimin duracağını belirler.',
      choices: [
        { t: '“Nehir yapsın. Köyün muhtarı o.”', to: 'f0b', set: 'anons_nehir', guven: { nehir: +1 } },
        { t: 'Mikrofonu sen al. Babaannenin torunu olarak.', to: 'f0b', set: 'anons_sen', guven: { nebahat: +1 } },
        { t: '“Efe yapsın, yayında. Bütün Türkiye duysun.”', to: 'f0b', set: 'anons_efe', guven: { efe: +2, nehir: -1 } }] },

    f0b: { set: 'ev', on: ['nehir', 'efe'], lines: [
      [N, 'Nehir mikrofona eğiliyor. Önce üç kere vuruyor, tık tık tık. Köyün her yerinde hoparlörler cızırdıyor. Sonra sesi, net ve kararlı.', 'anons_nehir'],
      ['nehir', 'Kozluca halkının dikkatine! Duyduk duymadık demeyin! Nebahat Teyzemiz bugün öğlen köyüne dönüyor! Bütün köy halkı saat on ikide meydana davetlidir! Çay muhtarlıktan, lokum Nebahat Teyze’den!', 'anons_nehir'],
      [N, 'Mikrofonu alıyorsun. Elin titriyor. Hayatında hiç köy anonsu yapmadın. Tık tık tık. Hoparlörler cızırdıyor. Köpekler havlamaya başlıyor.', 'anons_sen'],
      [N, 'Sesin bütün köye yayılıyor, biraz titrek, biraz fazla yüksek. “Kozluca halkı! Ben Nebahat Hanım’ın torunuyum! Babaannem öğlen geliyor! Gelin! Lütfen! Lokum var!” Son kısım biraz yalvarır gibi çıkıyor. Ama köy buna bayılıyor.', 'anons_sen'],
      [N, 'Efe mikrofona eğiliyor, telefonu öbür elinde, yayında. Önce yayına, sonra mikrofona, sonra yine yayına konuşuyor.', 'anons_efe'],
      ['efe', 'Kozluca halkı ve canlı yayındaki kırk bin takipçim! Hashtag Babaanne Firarda finale geliyor! Saat on ikide meydanda! Gelemeyen yayından izlesin! Takip etmeyi unutmayın!', 'anons_efe'],
      [N, 'Köyün hoparlörlerinden “takip etmeyi unutmayın” cümlesi yankılanıyor. Kahvehanedeki amcalar birbirine bakıyor. Bir tanesi “Neyi takip edeceğiz?” diye soruyor. Nehir elini alnına koyuyor.', 'anons_efe'],
      [N, 'Anons biter bitmez köyde bir hareketlilik başlıyor. Kapılar açılıyor. Kadınlar başörtülerini bağlayarak sokağa çıkıyor. Çocuklar koşuyor. Bir dede bastonuyla meydana doğru yürümeye başlıyor, saat daha dokuz olmasına rağmen.'],
      [N, 'Pencereden Turan Amca’nın evi görünüyor. Kapısı açılıyor. Turan Amca pijamalı, elinde telefon, bahçeye çıkıyor. Hoparlöre bakıyor. Sonra telefonuna. Birini arıyor.'],
      [N, 'Meydandaki iki adam, Turan Amca’nın adamları, birbirlerine bakıyor. Biri termostaki çayı içmeyi bırakıyor. Kırk kişi geliyor. Belki yüz. Belki bütün köy.']],
      next: 'f1' },

    f1: { set: 'sokak', on: ['nebahat', 'husnu', 'turan'], lines: [
      [N, 'Saat on ikiyi beş geçiyor. Meydan dolu. Yüz kişi var, belki fazlası. Kadınlar ağacın gölgesinde, erkekler kahvehanenin önünde, çocuklar çeşmenin başında. Herkes yola bakıyor.'],
      [N, 'Uzaktan bir motor sesi. Traktör. Kırmızı, yıkanmış, pırıl pırıl. Nehir sabah altıda yıkamış. Babaannenin dediği gibi.'],
      [N, 'Traktörü kullanan kişi Hüsnü Kaptan. Kaptan kasketi başında, lacivert ceketi üstünde, direksiyonu bir vapur dümeni gibi tutuyor. Seksen bir yaşında, ilk defa traktör kullanıyor, belli. Ama iyi kullanıyor.'],
      [N, 'Arkasında römork. Römorkta saman balyaları. Balyaların üstünde, bir kraliçe gibi, babaannen. Lila bir elbise giymiş. Saçları yapılmış. İnci küpeleri güneşte parlıyor. Elinde bir sepet, sepette lokum.'],
      [N, 'Meydan bir an susuyor. Sonra biri alkışlamaya başlıyor. Sonra ikinci, üçüncü. Bir kadın zılgıt çekiyor. Sonra bir dede “Nebahat!” diye bağırıyor. Bütün meydan alkışa boğuluyor.'],
      [N, 'Babaannen römorktan lokum atıyor. Çocuklar havada yakalıyor. Bir lokum gidip Turan Amca’nın adamlarından birinin kucağına düşüyor. Adam ne yapacağını bilemiyor. Yiyor.'],
      [N, 'Traktör Kocazeytin’in altında duruyor. Hüsnü iniyor, römorkun arkasına geçiyor, elini uzatıyor. Babaannen elini tutup iniyor. Yere ayak bastığında bütün köy bir ağızdan “Hoş geldin!” diyor.'],
      [N, 'Ve kalabalık ikiye ayrılıyor. Ortadan Turan Amca geliyor. Pijamasını değiştirmiş, takım elbise giymiş. Saçları taranmış, bıyığı düzeltilmiş. Kollarını açmış. Kocaman, sıcak, kalabalığın önünde.'],
      ['turan', 'Anne! Anneciğim! Hoş geldin! Bizi ne kadar merak ettirdin! Gel, gel, sarılayım!'],
      [N, 'Babaannen Turan Amca’ya bakıyor. Gülümsüyor. Ama sarılmıyor. Elini uzatıyor. Turan Amca bir saniye duraksıyor, sonra eli öpüyor, alnına götürüyor. Bütün köyün önünde.'],
      [N, 'Ve babaannen sana bakıyor. Kalabalığın içinde seni buluyor. Gözlerinde bir şey var. Bir soru. Yanıma gelecek misin?']],
      ipucu: 'Bütün köy bakıyor. Babaanneye nasıl yaklaştığın, köyün senin hangi tarafta durduğunu nasıl hatırlayacağını belirler.',
      choices: [
        { t: 'Kalabalığı yar, babaannene koş, sarıl. Herkesin önünde.', to: 'f1b', set: 'karsila_sarul', guven: { nebahat: +1 } },
        { t: 'Babanın yanına git, onu da al, birlikte yaklaşın.', to: 'f1b', set: 'karsila_baba', guven: { baba: +1, nebahat: +1 } },
        { t: 'Yerinden kıpırdama. Efe’nin telefonunu al, her şeyi kaydet.', to: 'f1b', set: 'karsila_cek', guven: { efe: +1 } }] },

    f1b: { set: 'sokak', on: ['nebahat', 'husnu', 'baba'], lines: [
      [N, 'Kalabalığı yarıp koşuyorsun. Babaannen kollarını açıyor. Sarılıyorsunuz. Naftalin, kolonya, lokum ve bir de yeni bir koku, deniz. Babaannen kulağına fısıldıyor: “Geç kaldın. Ama geldin.”', 'karsila_sarul'],
      [N, 'Köy alkışlıyor. Hüsnü kasketini çıkarıp sana selam veriyor. Turan Amca kenarda, gülümsüyor, ama gülümsemesi yüzüne yapıştırılmış gibi.', 'karsila_sarul'],
      [N, 'Babanın koluna giriyorsun. Baban bir an direniyor, sonra yürüyor. İkiniz kalabalığı yarıyorsunuz. Babaannen oğlunu görüyor. Yüzünde bir şey kırılıyor, bir şey açılıyor.', 'karsila_baba'],
      [N, 'Baban annesinin önünde duruyor. Elli sekiz yaşında bir adam, yetmiş dokuz yaşında bir kadın, altı yüz yaşında bir ağacın altında. Baban eğilip annesinin elini öpüyor. Babaannen oğlunun başını göğsüne bastırıyor. Köy susuyor. Sonra alkış.', 'karsila_baba'],
      [N, 'Ekranda her şey var. Traktör, römork, lokumlar, Turan Amca’nın el öpmesi. Efe yanında, ekranı izliyor. Yayında altmış bin kişi. Yorumlar: “AĞLADIM”, “Türkiye’nin en güzel düğünü olacak”, “kaptan dede traktör kullanıyor ya”.', 'karsila_cek'],
      [N, 'Ama ekranda başka bir şey de var. Kalabalığın arka tarafında, Turan Amca’nın adamlarından biri telefonla konuşuyor ve parmağıyla Hüsnü’yü gösteriyor. Kime konuşuyor? Neden gösteriyor?', 'karsila_cek'],
      [N, 'Babaannen herkese tek tek sarılıyor. Gönül Hala’ya da. Gönül Hala bir an kaskatı duruyor, sonra annesinin omzuna gömülüyor ve hıçkırarak ağlamaya başlıyor. Bir yıllık kırgınlık, bir sarılmada akıyor.'],
      [N, 'Annene sarılıyor, Efe’ye sarılıyor. Barış’a sarılıyor, “Torunumun torunu gibisin” diyor, kimse ne demek istediğini anlamıyor. Haluk Bey’e elini uzatıyor. Haluk Bey bir an bekliyor, sonra sıkıyor.'],
      [N, 'Sonra babaannen kalabalığa dönüyor. Eliyle susturuyor. Köy susuyor. Babaannen konuşuyor, yüksek sesle, bir terzinin müşteriye ölçü söylediği sesle.'],
      ['nebahat', 'Köylüm! Ben evleniyorum! Bayramın ikinci günü, saat on birde, bu ağacın altında! Hepiniz davetlisiniz! Sandalye getirin, çünkü birileri sandalyelerimizi götürmüş!'],
      [N, 'Köy gülüyor. Herkes Turan Amca’nın adamlarına bakıyor. Adamlar yere bakıyor. Turan Amca gülümsemeye devam ediyor ama bir eli cebinde, sıkı sıkıya.'],
      ['nebahat', 'Turan. Oğlum. Kimliğim sende mi?', 'kimlik_babada'],
      ['nebahat', 'Turan. Oğlum. Kimliğim sende mi?', 'kimlik_birak'],
      ['turan', 'Bende anne. Emanet. Bayramdan sonra noterde lazım. Sonra veririm.', 'kimlik_babada'],
      ['turan', 'Bende anne. Emanet. Bayramdan sonra noterde lazım. Sonra veririm.', 'kimlik_birak'],
      [N, 'Babaannen bir an Turan Amca’ya bakıyor. Uzun uzun. Sonra gülümsüyor. “Peki” diyor. Sadece “peki”. Ama Kapalıçarşı’da kırk yıl “peki” diyen bir kadının “peki”si, “bekle sen” demektir.', 'kimlik_babada'],
      [N, 'Babaannen bir an Turan Amca’ya bakıyor. Uzun uzun. Sonra gülümsüyor. “Peki” diyor. Sadece “peki”. Ama Kapalıçarşı’da kırk yıl “peki” diyen bir kadının “peki”si, “bekle sen” demektir.', 'kimlik_birak']],
      next: 'f2' },

    f2: { set: 'ev', on: ['nebahat', 'baba'], lines: [
      [N, 'Babaannenin köy evi. Tek katlı, taş, avlulu. Bir yıldır kapalı. Kapıyı açınca toz, naftalin ve eski zeytinyağı kokusu yüzüne çarpıyor. Duvarda dedenin vesikalığı. Köşede bir dikiş makinesi. Singer, ayaklı.'],
      [N, 'Hüsnü Kaptan avluda, kuyunun başında, kovayı çekmeye çalışıyor. Barış yardım ediyor. Annen ile Gönül Hala mutfakta, bir yıllık tozu siliyor, ikisi aynı anda konuşarak.'],
      [N, 'Babaannen dikiş makinesinin başına oturuyor. Makinenin kapağını açıyor, ayağıyla pedala basıyor. Makine gıcırdıyor, sonra tıkırdıyor. Çalışıyor. Babaannen gülüyor.'],
      [N, 'Baban kapı eşiğinde duruyor. İçeri girmiyor. Annesine bakıyor. Motelde ya da meydanda, bir şekilde karşılaştılar. Ama şimdi, bu odada, ilk defa baş başalar. Ve sen de oradasın.', 'gece_baba'],
      [N, 'Baban kapı eşiğinde duruyor. İçeri girmiyor. Annesine bakıyor. Tesisteki o andan beri ilk defa bu kadar yakın. Meydanda kalabalık vardı. Şimdi kimse yok. Bir sen varsın.', '!gece_baba'],
      ['nebahat', 'Gel Necati. Eşikte durma. Eşikte durulmaz, uğursuzluk.'],
      ['baba', 'Anne, ben...'],
      [N, 'Baban cümlesini bitiremiyor. Babaannen pedalı bırakıyor. Makine duruyor. Odada sadece dışarıdan gelen ağustos böceklerinin sesi var.'],
      [N, 'İkisi bir şey konuşacak. Kırk sekiz yıllık bir şey. Mutfaktaki gece yarısı, lokum kutusu, “soğan doğradım”. Bu konuşma burada olacak. Ama sen burada olmalı mısın?']],
      ipucu: 'Bazı konuşmalar tanık ister, bazıları yalnızlık. Bir de bazıları, ortaya çıkması gereken birini.',
      choices: [
        { t: 'Kal. Babanın yanında dur. Elini omzuna koy.', to: 'f2b', set: 'ev_kal', guven: { baba: +1 } },
        { t: '“Ben avluya çıkıyorum, kuyuya yardım edeceğim.” Onları yalnız bırak.', to: 'f2b', set: 'ev_cik', guven: { nebahat: +1, baba: +1 } },
        { t: '“Turan Amca’yı da çağırayım mı? O da babaannemin oğlu.”', to: 'f2b', set: 'ev_turan', guven: { nebahat: -1 } }] },

    f2b: { set: 'ev', on: ['nebahat', 'baba'], lines: [
      [N, 'Babanın omzuna elini koyuyorsun. Baban bir an kasılıyor, sonra gevşiyor. İçeri adım atıyor. Babaannenin karşısındaki tabureye oturuyor. Sen ayakta, ikisinin arasında, bir köprü gibi.', 'ev_kal'],
      ['baba', 'Anne. Yedi yaşındaydım. Mutfakta gördüm seni. Kutuyla. Ağlıyordun. Soğan dedin.', 'ev_kal'],
      ['nebahat', 'Biliyorum. Gördüğünü biliyordum. Kırk sekiz yıl bekledim, sorarsın diye. Sormadın. Ben de söylemedim. Ben de korktum, Necati.', 'ev_kal'],
      [N, 'Avluya çıkıyorsun. Kapıyı arkandan aralık bırakıyorsun. İçeriden sesler geliyor, belli belirsiz. Babanın sesi. Babaannenin sesi. Sonra uzun bir sessizlik. Sonra bir ağlama. Hangisinin, bilmiyorsun.', 'ev_cik'],
      [N, 'Kuyunun başında Hüsnü sana bakıyor. Kovayı çekmeyi bırakmış. Kulağı evde. “Oğlu mu?” diye fısıldıyor. Başını sallıyorsun. Hüsnü kasketini çıkarıyor, göğsüne bastırıyor. “İyi” diyor. “Bu iyi.”', 'ev_cik'],
      [N, 'Yarım saat sonra baban kapıdan çıkıyor. Gözleri kıpkırmızı. Hüsnü’nün önünde duruyor. İki adam birbirine bakıyor. Baban elini uzatıyor. “Necati” diyor. Hüsnü sıkıyor. “Hüsnü.” Sadece bu. Yeter.', 'ev_cik'],
      [N, 'Babaannenin yüzü kararıyor. Baban sana dönüyor, kaşlarını çatıyor. “Şimdi değil” diyor sert bir sesle.', 'ev_turan'],
      ['nebahat', 'Turan gelmesin. Turan’a ben sonra söylerim ne söyleyeceğimi. Şimdi Necati’yle konuşacağım. Sen de çık.', 'ev_turan'],
      [N, 'Kapıdan çıkıyorsun. Arkandan kapı kapanıyor. Tık. Babaannen kapıyı kapattı. İçeriden kimse ses vermiyor. Avluda Hüsnü sana bakıyor, başını iki yana sallıyor. “Yanlış zamanda doğru soru” diyor. “Ben de çok sordum hayatımda.”', 'ev_turan'],
      [N, 'Akşama doğru babaannen avluya çıkıyor. Elinde dikiş makinesinden yeni çıkmış bir şey. Bir yaka. Küçük, işlemeli, papatyalı. Elli dokuz yıl önceki elbisenin yakasının aynısı.'],
      ['nebahat', 'Gelinliğe takacağım. Eskisi gibi. Bir de sana bir şey söyleyeceğim. Turan bu akşam bir şey yapacak. Bilmiyorum ne. Ama yapacak. Gözünü dört aç.'],
      [N, 'Kahvehanenin önünden bir kahkaha sesi geliyor. Turan Amca’nın kahkahası. Bütün köyü dolduran, gür, sahte bir kahkaha.']],
      next: 'f3' },

    f3: { set: 'kafe', on: ['turan', 'husnu', 'haluk'], lines: [
      [N, 'Köy kahvehanesi. Duvarda bir televizyon, bir saat, bir takvim. Masalarda okey, tavla, iskambil. Duman, çay, çekirdek kabuğu. Arife akşamı, bütün köyün erkekleri burada.'],
      [N, 'Hüsnü Kaptan bir masada okey oynuyor, köyün üç amcasıyla. İlk elden kazanıyor. Amcalar şaşkın. Hüsnü “kırk yıl vapurda tayfalarla oynadım” diyor. Amcalar ikinci eli ciddiye alıyor.'],
      [N, 'Haluk Bey köşede Turan Amca’yla oturuyor. İkisi alçak sesle konuşuyor. Haluk Bey’in kravatı gevşek, Turan Amca’nın gülüşü sık. Barış sana bakıyor, babasını gösteriyor, omuz silkiyor.'],
      [N, 'Tuvaletin yanındaki dar koridora geçiyorsun. Kahvehanenin arka kapısı burada, avluya açılıyor. Kapı aralık. Avludan bir ses geliyor. Turan Amca. Telefonla konuşuyor. Haluk Bey’in yanından kalkmış, buraya gelmiş.'],
      ['turan', 'Evet, Ferhat Bey. Biliyorum, biliyorum. Bayramdan sonra. Annem buraya geldi, imzayı alırım. Hayır, vekâletname geçerli. Ama yenilemek lazım dediniz ya, yenileriz. Annemin imzası lazım. Alırım.'],
      ['turan', 'Taksit mi? Bu ay da gecikti, biliyorum. İhracat parası gelince... Hayır, hayır, zeytinliğe icra gelmez. Ben hallederim. Annem bir şey bilmiyor. Bilmeyecek.'],
      [N, 'Turan Amca telefonu kapatıyor. Bir sigara yakıyor. Avlunun karanlığında, sigaranın ucu kırmızı bir göz gibi yanıyor. Kapının aralığında, sen, nefesini tutmuş duruyorsun.'],
      [N, 'Zeytinliğe icra. Vekâletname. Yenilemek. Annem bir şey bilmiyor. Bilmeyecek. Her kelime bir taş gibi oturuyor yerine.'],
      [N, 'Elinde telefonun var. Kayıt tuşu bir parmak uzakta. Turan Amca sigarasını içiyor, henüz içeri dönmedi. Belki bir telefon daha açacak. Belki dönüp seni görecek.']],
      ipucu: 'Duyduğun şey bir sırrın ucu. Onu tutmanın üç yolu var: kaydetmek, yüzleşmek ya da güvendiğin birine taşımak.',
      choices: [
        { t: 'Kayıt tuşuna bas. Bir telefon daha açarsa her şeyi al.', to: 'f3b', set: 'kayit_al' },
        { t: 'Kapıyı aç, avluya çık. “Amca, ne icrası?”', to: 'f3b', set: 'kayit_yuz', guven: { baba: -1 } },
        { t: 'Sessizce geri çekil. Nehir’e her şeyi yaz.', to: 'f3b', set: 'kayit_nehir', guven: { nehir: +1 } }] },

    f3b: { set: 'kafe', on: ['turan', 'baris'], lines: [
      [N, 'Kayıt tuşuna basıyorsun. Turan Amca sigarasını bitirip bir telefon daha açıyor. Bu sefer biri onu arıyor. Turan Amca kısa konuşuyor: “Evet. Ağacın altına bir şey kurulmayacak. Sabah sandalyeleri yine toplayın. Doktor da gelecek. Sinan halleder.”', 'kayit_al'],
      [N, 'Kaydı durduruyorsun. Kırk saniye. Turan Amca’nın sesi, net. Doktor da gelecek. Sinan halleder. Telefonunda kırk saniyelik bir bomba.', 'kayit_al'],
      [N, 'Kapıyı itiyorsun. Turan Amca dönüyor. Bir saniye yüzü bomboş, sonra gülümseme geri geliyor, bir maske takılır gibi.', 'kayit_yuz'],
      ['turan', 'Yeğenim! Ne icrası? Ne dinledin sen? İş telefonu. Zeytinyağı işi. Bankalar, taksitler, bilirsin. Şehirde de öyle değil mi? Herkesin borcu var.', 'kayit_yuz'],
      ['turan', 'Ama bunu annene söyleme. Yani babaannene. Yaşlı kadın, telaşlanır. Bayramı zehir etmeyelim. Değil mi?', 'kayit_yuz'],
      [N, 'Turan Amca sırtına üç kere vuruyor. Sigarasını söndürüp içeri giriyor. Ama artık biliyor. Senin bildiğini biliyor. Bundan sonra sana farklı bakacak.', 'kayit_yuz'],
      [N, 'Geri çekiliyorsun. Koridorda, tuvaletin kapısının önünde, Nehir’e yazıyorsun: “Turan Amca bankayla konuştu. Vekâletname, icra, zeytinlik. ‘Annem bilmeyecek’ dedi.”', 'kayit_nehir'],
      [N, 'Nehir’in cevabı on saniyede geliyor: “Biliyordum. Tapu kaydına bakmam lazım. Bayramda tapu kapalı. Ama e-Devlet açık. Nebahat Hanım’ın şifresi var mı?”', 'kayit_nehir'],
      [N, 'Babaannenin e-Devlet şifresi. Facebook şifresi “Nebahat1945”. E-Devlet şifresi de muhtemelen aynı. Babaannen şifre değiştirmeyi sevmez.', 'kayit_nehir'],
      [N, 'Barış masanın başında seni bekliyor. Yüzünü görünce bir şey anlıyor. “Ne oldu?” diye fısıldıyor. Sen başını sallıyorsun. Sonra. Şimdi değil.'],
      [N, 'Hüsnü Kaptan okeyde dördüncü eli de kazanıyor. Amcalar artık ona hayran. Biri “Kaptan, bir el daha” diyor. Hüsnü kalkıyor, kasketini takıyor. “Yarın akşam” diyor. “Bu akşam arife sofrası var. Gelinin evinde.”'],
      [N, 'Gelin. Köyde artık babaannene gelin diyorlar. Yetmiş dokuz yaşında, gelin.']],
      next: 'f4' },

    f4: { set: 'bahce', mood: 'gece', on: ['nebahat', 'turan', 'gonul', 'baba'], lines: [
      [N, 'Babaannenin avlusu. Asma, iki ceviz ağacı, bir uzun masa. Masa üç masanın birleşmesiyle yapılmış, üstünde üç farklı örtü. Lambalar asmanın dallarına asılmış, sarı sarı yanıyor.'],
      [N, 'Masada herkes var. Babaannen başta. Sağında Hüsnü Kaptan. Solunda baban. Sonra annen, Gönül Hala, Efe, Barış, Haluk Bey. Masanın öbür başında Turan Amca. Arife sofrası. İki aile, bir masa, on bir kişi.'],
      [N, 'Yemekler: annenin sarmaları, Haluk Bey’in Cunda’dan getirdiği balık, babaannenin eliyle yaptığı keşkek, Turan Amca’nın Turanoil’i. Turanoil şişesi masanın ortasında, Turan Amca’nın gülen fotoğrafı herkese bakıyor.'],
      [N, 'Yemek bitiyor. Çaylar geliyor. Ve Gönül Hala boğazını temizliyor. Herkes Gönül Hala’nın boğaz temizlemesinin ne demek olduğunu bilir.'],
      ['gonul', 'Anne. Sana bir şey söyleyeceğim. Kızma. Ben seni seviyorum. Ama yetmiş dokuz yaşındasın. Bir hafta önce Bakırköy’deydin, şimdi bir adamla evleniyorsun. Bu kararı... sağlıklı mı veriyorsun?'],
      [N, 'Masada bir sessizlik. Babaannen çayını karıştırıyor. Kaşık bardağa çarpıyor. Bir kere. İki kere. Üç kere. Bu evde üç çarpma uzun bir nutuk demek.'],
      ['turan', 'Gönül haklı anne. Ben de düşündüm. Benim arkadaşım var, Doktor Sinan. Köyün sağlık ocağında. Yarın bayram sabahı bir kontrol etsin seni. Tansiyon, şeker, bir de hafıza. Yaşın gereği. Kötü bir şey yok.'],
      [N, 'Hafıza. Turan Amca bu kelimeyi en sona saklamış. Kahvehanedeki telefonu hatırlıyorsun: “Doktor da gelecek. Sinan halleder.”', 'kayit_al'],
      [N, 'Hafıza. Turan Amca bu kelimeyi en sona saklamış. Avlunun karanlığındaki telefonu hatırlıyorsun. Vekâletname, icra, annem bilmeyecek.', '!kayit_al'],
      [N, 'Babaannen kaşığı bırakıyor. Turan Amca’ya bakıyor. Sonra Gönül Hala’ya. Sonra sana. Masada herkes nefesini tutmuş. Hüsnü Kaptan’ın eli masanın altında babaannenin dizinde.'],
      [N, 'Babaannen bir şey söylemeden önce sana bakıyor. Bir şey diyecek misin, merak ediyor. Bu masada kim kimin yanında, şimdi belli olacak.']],
      ipucu: 'Doktor muayenesi bir tuzak olabilir, bir fırsat da olabilir. Senin sesin, babaannenin buna nasıl cevap vereceğini değiştirecek.',
      choices: [
        { t: '“Babaannemin aklı hepimizden yerinde. Muayeneye gerek yok.”', to: 'f4b', set: 'muayene_karsi', guven: { nebahat: +1 } },
        { t: 'Bir şey deme. Babaannen ne diyecek, dinle.', to: 'f4b', set: 'muayene_sus' },
        { t: '“Olsun. Gitsin muayeneye. Tavlada beni yendi, doktoru da yener. Herkes görsün.”', to: 'f4b', set: 'muayene_destek', guven: { nebahat: +1, baba: +1 } }] },

    f4b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'turan', 'husnu', 'gonul'], lines: [
      [N, 'Turan Amca sana dönüyor. Gülümsemesi var ama gözleri gülmüyor. “Tabii yeğenim, tabii. Ama sağlık işi şakaya gelmez.”', 'muayene_karsi'],
      ['nebahat', 'Gerek yok ama gideceğim. Yoksa Turan her bayram bunu konuşur. Bir kere gideyim, bitsin.', 'muayene_karsi'],
      ['nebahat', 'Gideceğim. Neden gitmeyeyim? Yetmiş dokuz yaşındayım, saklayacak bir şeyim yok. Sinan’ı da tanırım. Küçükken kulağını ben dikmiştim, köpek ısırmıştı.', 'muayene_sus'],
      [N, 'Babaannen kahkaha atıyor. Sana göz kırpıyor. Haklısın, diyor gözleri. Tavlada yendim, doktoru da yenerim.', 'muayene_destek'],
      ['nebahat', 'Gideceğim. Ama bir şartla. Ben muayene olursam sen de olacaksın Turan. Senin de hafızana bakılsın. Mesela kooperatifin defterini hatırlıyor musun? Benim zeytinlerim nereye gidiyor?', 'muayene_destek'],
      [N, 'Turan Amca’nın yüzünden bir şey geçiyor. Kısa, hızlı, bir sinek gibi. Sonra gülüyor. “Annem hep böyle şakacıdır” diyor masaya. Kimse gülmüyor.', 'muayene_destek'],
      [N, 'Babaannen ayağa kalkıyor. Çay bardağını kaldırıyor. Masadaki herkes susuyor.'],
      ['nebahat', 'Ben şimdi bir şey söyleyeceğim, sonra tatlıya geçeceğiz. Elli dokuz yıl bir mektup bekledim. Mektup gelmedi çünkü annem sakladı. Ben de sizden bir şeyler sakladım. Ama artık saklamıyorum.'],
      ['nebahat', 'Hüsnü’yle evleniyorum. Bayramın ikinci günü, Kocazeytin’in altında. Gelen gelir, gelmeyen fotoğraf görür. Vasi mi atarsınız, doktor mu getirirsiniz, ne yaparsanız yapın. Ama benim mektubumu bir daha kimse saklayamaz.'],
      [N, 'Hüsnü ayağa kalkıyor. Kasketini çıkarıyor. “Elli dokuz yıl” diyor. “Bekledim. Bir gün daha beklerim. Ama bir gün. Fazlası değil.”'],
      [N, 'Masada önce sessizlik, sonra Efe alkışlamaya başlıyor. Sonra Barış. Sonra annen. Sonra, en son, gözleri yaşlı, baban. Gönül Hala alkışlamıyor ama ağlıyor. Haluk Bey çayına bakıyor.'],
      [N, 'Turan Amca da alkışlıyor. Yavaş, düzenli, gülümseyerek. Bir saniye sonra elini cebine sokuyor. Telefonunu çıkarıyor. Bir mesaj yazıyor. Kısa. Gönderiyor.'],
      [N, 'Ve tam o anda, köyün bütün ışıkları sönüyor.']],
      next: 'f5' },

    f5: { set: 'bahce', mood: 'gece', on: ['nebahat', 'baris'], lines: [
      [N, 'Karanlık. Zifiri. Asmadaki lambalar, köyün sokak lambaları, kahvehanenin ışığı, caminin minaresi, hepsi aynı anda. Köpekler havlamaya başlıyor. Uzaktan biri “Elektrik kesildi!” diye bağırıyor. Sanki kimse fark etmemiş gibi.'],
      [N, 'Masada bir kargaşa. Biri çay bardağını deviriyor. Annen “Necati, neredesin?” diyor. Baban “Buradayım hanım” diyor ama yanlış taraftan. Efe telefonunun fenerini açıyor, ama ışık sadece masanın yarısını aydınlatıyor.'],
      [N, 'Bir sandalye gıcırdıyor. Bir ayak sesi avlunun taşlarında, hızlı. Bir kapı. Avlu kapısı mı, ev kapısı mı? Karanlıkta her ses her yerden geliyor.'],
      [N, 'Babaannenin sesi: “Hüsnü?” Hüsnü’nün sesi: “Buradayım Nebo.” Gönül Hala’nın sesi: “Mum! Mum nerede?” Turan Amca’nın sesi... Turan Amca’nın sesi gelmiyor.'],
      [N, 'Bir saniyen var. Belki iki. Ne yapacağına karar vermelisin. Karanlıkta en önemli şey neyse onu korumalısın.']],
      ipucu: 'Karanlıkta herkes bir şey kaybeder. Ne kaybedileceğini, sen neyi koruduğunla belirliyorsun.',
      choices: [
        { t: 'Avlu kapısına koş. Kimse çıkmasın.', to: 'f5b', set: 'karanlik_kapi', guven: { baba: +1 } },
        { t: 'Babaannenin yanına atıl. Çantası sandalyenin arkasındaydı.', to: 'f5b', set: 'karanlik_canta', guven: { nebahat: +1 } },
        { t: 'Telefonunun fenerini aç, masanın ucuna, Turan Amca’nın sandalyesine tut.', to: 'f5b', set: 'karanlik_turan' }] },

    f5b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'turan', 'gonul', 'baris'], son: true, lines: [
      [N, 'Avlu kapısına koşuyorsun. Karanlıkta bir sandalyeye takılıyorsun, düşmüyorsun. Kapının önünde duruyorsun. Kimse geçmiyor. Ya da sen öyle sanıyorsun. Kapının kanadı hafifçe sallanıyor. Biri az önce geçti mi?', 'karanlik_kapi'],
      [N, 'Babaannenin sandalyesine atılıyorsun. Elin sandalyenin arkasına uzanıyor. Çantanın kulpunu hissediyorsun. Bir saniye. Sonra kulp elinden kayıyor, biri çekiyor. Karanlıkta bir el. Nasırsız, yumuşak, yüzüklü mü? Bilemiyorsun.', 'karanlik_canta'],
      [N, 'Fenerini açıp masanın ucuna tutuyorsun. Turan Amca’nın sandalyesi. Boş. Sandalyenin arkasında Turanoil şişesi devrilmiş, yağ masa örtüsüne yayılıyor. Turan Amca yok.', 'karanlik_turan'],
      [N, 'Ama fenerin ucunda başka bir şey de var. Gönül Hala. Ayakta, masanın yanında, elleri arkasında. Fenerle göz göze geliyor. Yüzü bembeyaz. Bir şey saklıyor mu? Hemen ellerini öne getiriyor. Boş.', 'karanlik_turan'],
      [N, 'Kırk saniye. Elektrik kırk saniye sonra geri geliyor. Lambalar sarı sarı yanıyor. Herkes birbirine bakıyor, gözlerini kırpıştırarak.'],
      [N, 'Turan Amca masanın başında oturuyor. Elinde bir mum, yanık değil. “Mum aramaya gitmiştim” diyor. “Bulamadım.” Kimse bir şey sormuyor. Herkes bir şey düşünüyor.'],
      [N, 'Gönül Hala yerinde, oturuyor. Elleri dizinde. Kıpırdamıyor. Gözlerini masaya dikmiş.'],
      [N, 'Ve babaannen sandalyesinin arkasına dönüyor. Elini uzatıyor. Kocaman siyah el çantası. Yetmiş dokuz yıldır yanından ayırmadığı çanta.'],
      [N, 'Yok.'],
      ['nebahat', 'Çantam. Çantam nerede?'],
      [N, 'Herkes masanın altına bakıyor. Sandalyelerin arkasına. Asmanın dibine. Kuyunun başına. Çanta yok.'],
      ['nebahat', 'İçinde mektubum vardı. Lokum kutusu. Bir de bir zarf. Bankadan gelmişti, açmadım, gözlüğümü bulamamıştım. Bir de... bir de nikâh evrakları. Nehir’in verdiği.'],
      [N, 'Bankadan gelen bir zarf. Açılmamış. Turan Amca’nın kahvehanedeki telefonu kulağında çınlıyor: “Zeytinliğe icra gelmez. Annem bir şey bilmiyor.”', 'kayit_al'],
      [N, 'Bankadan gelen bir zarf. Açılmamış. Avludaki telefon kulağında çınlıyor: “Annem bir şey bilmiyor. Bilmeyecek.”', '!kayit_al'],
      [N, 'Hüsnü Kaptan ayağa kalkıyor. Kasketini başına geçiriyor. Ağır ağır masanın etrafında dolaşıyor, herkesin yüzüne bakarak. Bir kaptanın gemide kayıp eşya araması gibi. Sonra durup sana bakıyor.'],
      ['husnu', 'Bu masada biri çanta aldı. Ve bu masada biri onu bulacak. Sabah bayram. Bayram sabahı herkes el öper. El öperken herkesin elini görürsün, evlat. Ellere bak.'],
      [N, 'On bir kişi. Bir masa. Kırk saniyelik bir karanlık. Ve bir çanta, içinde elli dokuz yıllık bir mektup ile açılmamış bir zarf.'],
      [N, 'Yarın bayram. Yarın herkes el öpecek. Ve sen, her elin altında bir sır arayacaksın.']],
      gelecek: 'Bayram sabahı el öpülürken çantayı kimin aldığını bulmaya çalışıyorsun; şüpheliler bir masa dolusu, içinden çıkan zarf ise bütün bayramı değiştirecek.' }
  }
};
