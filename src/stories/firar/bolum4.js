import { N } from '../_ortak.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 4: "Cunda'da Kimse Yok"
// Kanon: docs/FIRAR_KANON.md
// Mekânlar: sokak (Cunda, mavi panjurlu ev), kafe (iskeledeki Kaptan Kahvesi, balıkçı), iskele (gün batımı), ev (Hüsnü'nün evi, gece).
// KARAKTERLER: haluk, gonul, baris, baba, anne, efe, nehir (telefonda), turan (telefonda).
// Okunan önceki bayraklar: tavla_yen, mektup_okuma, delil_mektup, gece_baba, sabah_itiraf / sabah_yalan / sabah_efe, vasi_uyar / vasi_karsi,
//   soz_imza, pazarlik_saat, haluk_ara, sikayet_et / sikayet_etme, baris_on.
// Bu bölümün bayrakları:
//   kavga_gonul / kavga_ara / kavga_kac          kapı önündeki kavga
//   haluk_anla / haluk_kars / haluk_turan        Haluk Bey'le iskelede
//   nehir_evet / nehir_hayir / nehir_pazarlik     muhtarın ricası (kimliği getir)
//   turan_engel / turan_birak / turan_once        Gönül, Turan'ı arıyor
//   gunbatimi_flort / gunbatimi_dost / gunbatimi_yalniz   iskelede gün batımı
//   yorum_sil / yorum_kalsin                     Efe'nin yayınındaki "Kozluca" yorumu (yorum_kalsin: sizinti)

export const cast = {};

export const bolum4 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev r4_cunda, yan r4_yan. d6 süreli karar (varsayılan yorum_kalsin).
  //   d4e -> g4sohbet (sohbet): babaanne Kozluca yolundan yazıyor -> g4_babaanne_soz / g4_babaanne_kus (d7’de anılır) -> d5
  //   d6c -> g4ara (ara): gece Hüsnü’nün odası; perdede “14 Mart” etiketli kuru papatya, şapkanın astarında lila bir düğme -> g4_papatya / g4_papatya_yok (d7’de) -> d7
  start: 'g4soguk',
  onceki: [
    ['Gece motelin bahçesine babanı da götürdün. Babaannen oradaydı.', 'gece_baba'],
    ['Hüsnü Kaptan’la tavla oynadın ve onu yendin.', 'tavla_yen'],
    ['1965’ten kalma mektubu okumadın. Babaanneye bıraktın.', 'mektup_okuma'],
    ['Kahvaltıda yakalanınca her şeyi itiraf ettin.', 'sabah_itiraf'],
    ['Gönül Hala avukat aradı. Vasiliğe karşı çıktın.', 'vasi_karsi'],
    ['Cunda’ya geldiniz. Mavi panjurlu ev kilitli. Kapıda Hüsnü Kaptan’ın oğlu.']],
  gorevler: [
    { id: 'r4_cunda', ad: 'Cunda’da iz sür', alt: 'Ev kilitli, kaçaklar yok, iki aile kapıda. Bir muhtar telefonda kimlik istiyor.',
      adimlar: [{ id: 'kavga', ad: 'Kapıdaki kavgayı bitir' }, { id: 'nehir', ad: 'Muhtar Nehir’e söz ver' }, { id: 'turan', ad: 'Turan Amca’ya haber sızdırma' }, { id: 'yorum', ad: 'Yayındaki Kozluca yorumunu sil' }, { id: 'oda', ad: 'Kaptanın odasında izi bul' }], gerek: 3,
      odul: { set: 'r4_cunda', guven: { nebahat: +1 }, not: 'Rıfat Ağabey yarın sabah iskeleye bir papatya bırakacak. On dört Mart değil ama olsun.' } },
    { id: 'r4_yan', ad: 'Kimse yalnız kalmasın', yan: true, alt: 'Efe’nin bir sırrı, Barış’ın bir iskelesi, babaannenin bir yolu var.',
      adimlar: [{ id: 'efe', ad: 'Efe’nin sırrını taşı' }, { id: 'baris', ad: 'Gün batımında Barış’ın yanında kal' }, { id: 'babaanne', ad: 'Babaanneye moral ver' }], gerek: 2,
      odul: { not: 'Efe yayının sonunda bir şey yazacak: “Bugünlük bu kadar. Ailemle yemekteyim.” On iki bin kişi bunu da beğenecek.' } }],
  nodes: {
    g4soguk: { set: 'kafe', mood: 'gece', soguk: true, lines: [
      [N, 'Gece, iskelenin üstünde bir balıkçı. Bir telefonda bir yayın: on iki bin kişi.'],
      [N, 'Bir yorum düşüyor: “Muhtar bugün Kocazeytin’in altına sandalye diziyordu. Düğün mü var?”'],
      [N, 'Üç beğeni. Dört. Beş. On yedi yaşında bir parmak ekranın üstünde, havada.'],
      [N, 'Bu yorumdan önce iki yetişkin kırk saniye bağıracak. Cunda, öğlen.']],
      next: 'd0' },

    d0: { set: 'sokak', bolum: 'Bölüm 4 · Cunda’da Kimse Yok', on: ['haluk', 'gonul', 'baris'], lines: [
      [N, 'Kırk saniye. Haluk Bey ile Gönül Hala’nın birbirine bağırmaya başlaması tam kırk saniye sürüyor. Efe kronometre tutuyor, yayında.'],
      [N, 'Haluk Bey takım elbiseli, kravatlı, ağustosun sonunda, Cunda’da. Elli yedi yaşında, saçları jöleli, saatini sık sık kontrol eden bir adam. Bir sigorta şirketinde bölge müdürüymüş. Belli.'],
      ['haluk', 'Babam bunadı. Seksen bir yaşında. Geçen ay hastanede adımı unuttu. Şimdi de bir kadının peşine takılmış, ortadan kaybolmuş. Sizin anneniz kim, ne istiyor babamdan?'],
      ['gonul', 'Ne istiyor mu? Benim annem kimseden bir şey istemez! Senin baban benim annemi kaçırdı. Bagajdan bavul çaldı. Kamerada var!'],
      ['haluk', 'Babam kimseyi kaçıramaz hanımefendi. Babam merdiven çıkamıyor.'],
      ['gonul', 'Merdiven çıkamayan adam benim annemi tesisin arka kapısından nasıl kaçırdı o zaman?'],
      [N, 'Bu soru Haluk Bey’i bir an susturuyor. Sonra kravatını düzeltip yeniden başlıyor. Komşular pencerelerden bakıyor. Bir balıkçı kayığından iki adam dönüp seyrediyor. Bir kedi bile duvarın üstünde oturmuş, izliyor.'],
      [N, 'Baban araya girmeye çalışıyor, “Beyler, hanımlar” diye başlıyor, kimse dinlemiyor. Annen Bozkurt’tan bir tabak sarma çıkarıyor, kimseye ikram edemiyor. Barış dedesinin kapısının önünde, iki tarafın ortasında, ellerini havaya kaldırmış duruyor.'],
      ['baris', 'Baba lütfen. Gönül Hanım lütfen. Komşular...'],
      ['haluk', 'Sen karışma. Sen arabanı bile koruyamadın.'],
      [N, 'Barış susuyor. Yüzü kızarıyor. Otuz bir yaşında bir adam, babasının karşısında yine on iki yaşında.'],
      [N, 'Telefonun cebinde bir şey hatırlatıyor: babaannenin mesajı. “Hüsnü, evin anahtarını aldığı yerde bir şey unuttu.” Ve evin yan tarafında, begonvillerin arasından, iskeleye inen dar bir sokak.']],
      ipucu: 'Bu kavgayı durdurmak, seçmek ya da fırsat bilmek. Hangisini yaparsan yap, iki ailenin seni nasıl göreceği değişecek.',
      choices: [
        { t: 'Gönül Hala’nın yanında dur: “Babaanneme ‘o kadın’ deme Haluk Bey.”', to: 'd0b', set: 'kavga_gonul', guven: { baris: -1 }, adim: 'r4_cunda.kavga' },
        { t: '“Bir dakika! İkiniz de aynı şeyi istiyorsunuz. Düğün olmasın. Neden kavga ediyorsunuz?”', to: 'd0b', set: 'kavga_ara', guven: { baba: +1, baris: +1 }, adim: 'r4_cunda.kavga' },
        { t: 'Barış’ın kolundan tut, sessizce sokaktan aşağı süzül. Anahtarın yerini bul.', to: 'd0b', set: 'kavga_kac', guven: { baris: +1 } }] },

    d0b: { set: 'sokak', on: ['haluk', 'gonul', 'baris'], lines: [
      [N, 'Gönül Hala’nın yanına geçiyorsun. Haluk Bey’e dönüp söylüyorsun. Sesin titremiyor. Gönül Hala sana bakıyor. Gözleri dolu. İlk defa bu ailede biri onun yanında durdu.', 'kavga_gonul'],
      ['gonul', 'Duydun mu? Benim yeğenim söylüyor. Bizim ailede saygı vardır.', 'kavga_gonul'],
      [N, 'Haluk Bey bir an duraksıyor. Sonra Barış’a dönüyor, “Bu insanlarla mı geziyorsun?” diyor. Barış sana bakıyor. Gözlerinde bir şey var. Kırgınlık değil tam. Ama yakın.', 'kavga_gonul'],
      [N, 'Herkes susuyor. Haluk Bey ağzını açıyor, kapatıyor. Gönül Hala ağzını açıyor, kapatıyor. İkisi birbirine bakıyor. Haklısın ve bunu ikisi de biliyor. Bu en kötüsü.', 'kavga_ara'],
      ['haluk', 'Peki. Evet. Ben bu evliliği istemiyorum.', 'kavga_ara'],
      ['gonul', 'Ben de istemiyorum.', 'kavga_ara'],
      [N, 'Ve böylece, Cunda’da, mavi panjurlu bir evin önünde, iki düşman ortaklık kuruyor. Komşular hayal kırıklığıyla pencerelerini kapatıyor. Efe yayına yazıyor: “Kötü adamlar birleşti. Sezon ikiye giriyoruz.”', 'kavga_ara'],
      [N, 'Barış’ın koluna giriyorsun, gözünle sokağı gösteriyorsun. Barış bir saniyede anlıyor. İkiniz geri geri yürüyorsunuz, begonvillerin arasına dalıyorsunuz. Kimse fark etmiyor. Haluk Bey ile Gönül Hala şu an kimseyi fark edecek durumda değil.', 'kavga_kac'],
      ['baris', 'Hayatımda hiç babamdan kaçmamıştım. Otuz bir yıl. İlk defa.', 'kavga_kac'],
      [N, 'Barış gülüyor. Sokağın sonunda deniz parlıyor. Ve sen Barış’ın kolunu hâlâ bırakmadın.', 'kavga_kac'],
      [N, 'Barış sana fısıldıyor: dedesinin yedek anahtarı hep aynı yerde durur. İskeledeki kahvede, Rıfat Ağabey’in tezgâhının altında, eski bir vapur zilinin içinde. Kırk yıldır.'],
      ['baris', 'Dedem anahtarı oradan almıştır. Kendi anahtarını yanında taşımaz, kaybeder. Rıfat Ağabey her şeyi bilir. Kırk yıldır o kahveyi işletiyor.']],
      next: 'd1' },

    d1: { set: 'kafe', on: ['baris'], lines: [
      [N, 'Kaptan Kahvesi. İskelenin tam ucunda, denize sıfır. Mavi boyalı tahta sandalyeler, duvarlarda eski vapur fotoğrafları, tavanda bir balık ağı, içinde deniz kabukları.'],
      [N, 'Tezgâhın arkasında Rıfat Ağabey. Yetmişinde var. Göbekli, gözlüklü, tespihli. Barış’ı görünce kollarını açıyor, sonra seni görüyor, kollarını kapatıyor, bir kaşını kaldırıyor.'],
      [N, 'Rıfat Ağabey bütün sabahı anlatıyor, sormadan. Hüsnü Kaptan sabah sekizde gelmiş. Yanında lila hırkalı bir kadın. İkisi de çay içmiş. Kadın kahvenin bütün fotoğraflarına bakmış, tek tek.'],
      [N, 'Hüsnü Kaptan vapur zilinin içinden yedek anahtarı almış. Sonra gitmişler. Rıfat Ağabey sadece bir şey söylüyor, gözlerini kısarak: “Hüsnü otuz yıldır bu kadar gülmedi.”'],
      [N, 'Duvarda bir fotoğraf. Siyah beyaz. Bir vapurun güvertesi. Genç tayfalar sıra olmuş, poz veriyor. En sağda, halat elinde, gülen bir çocuk. Barış parmağıyla gösteriyor: dedesi.'],
      [N, 'Fotoğrafın camının köşesinde küçük bir yansıma. Fotoğrafa değil, camına bir şey sıkıştırılmış. Bir kâğıt. Katlanmış.'],
      [N, 'Barış kâğıdı çıkarıyor. Bir zeytinyağı etiketi. Kozluca Zeytincilik Kooperatifi. Arkasında, kurşun kalemle, Hüsnü’nün kalın yazısı: “Nehir Hanım. İkinci gün, on bir. Kocazeytin. Sandalyeler bizden.”'],
      ['baris', 'Kozluca. Bu sizin köyünüz değil mi? Babaannenin köyü?'],
      [N, 'Kozluca. Kocazeytin. Köyün meydanındaki dev zeytin ağacı. Altı yüz yaşında diyorlar. Çocukken altında saklambaç oynardın, gövdesinin kovuğuna girerdin. Babaannen nikâhını oraya kuruyor.'],
      [N, 'Ve Turan Amca o meydana bakan evde oturuyor. Babaannen Turan’ın burnunun dibinde evleniyor. Ya delilik ya dahilik. Babaannen için bu ikisi hep aynı şey oldu.'],
      [N, 'Kahvenin kapısından bir gölge giriyor. Haluk Bey. Tek başına. Gönül Hala yok. Kravatını gevşetmiş, ceketi kolunda. Terlemiş. Sana ve Barış’a bakıyor, sonra Rıfat Ağabey’e.'],
      [N, 'Barış kâğıdı hızla cebine sokuyor. Haluk Bey görmüyor. Ya da görüp sesini çıkarmıyor. Tezgâha yaslanıyor, bir çay istiyor. Rıfat Ağabey çayı koyarken Haluk Bey’e uzun uzun bakıyor. Bir şey biliyormuş gibi.']],
      next: 'd1c' },

    d1c: { set: 'kafe', on: ['baris'], lines: [
      [N, 'Kahvenin sahibi Yaşar Reis. Yetmişlerinde, kollarında solmuş çapa dövmeleri, ağzında söndürülmüş bir sigara, yakmıyor, sadece tutuyor. Barış’ı görünce masanın arkasından çıkıyor.'],
      [N, 'Yaşar Reis Barış’ın yanaklarını sıkıyor, otuz bir yaşındaki adamın. “Küçük kaptan!” diye bağırıyor. Bütün kahve dönüp bakıyor. Barış’ın kulakları kızarıyor.'],
      ['baris', 'Yaşar Amca, lütfen. İnsanlar var.'],
      [N, 'Yaşar Reis sana dönüyor. Anlatıyor, sormadan: Bu çocuk sekiz yaşında dedesinin vapuruna binmiş, Midilli’ye. Yarım saatte üç kere kusmuş. Dedesi onu köprüüstüne almış, dümeni tutturmuş, kusmak geçmiş. “Kaptan olacak” demişler. Kabin memuru olmuş. Yine de havada.'],
      ['baris', 'Yükseklikte mide bulantısı olmuyor. Dalga yok. Bilimsel.'],
      [N, 'Yaşar Reis kahkahayı basıyor. Sonra ciddileşiyor, sesini alçaltıyor. Dün akşam Hüsnü buradaymış. Yanında beyaz saçlı, lila hırkalı bir hanım. İki çay, bir boyoz. Hanım boyozu ortadan bölmüş, büyük yarısını Hüsnü’ye vermiş.'],
      [N, 'Hüsnü bir de bir şey sormuş: Kozluca’ya en kestirme yol hangisi? Yaşar Reis Kaz Dağları’nın arkasından, orman yolunu tarif etmiş. Hanım bir kâğıda not almış. Terzi titizliğiyle, kenarına çizgi çekerek.'],
      ['baris', 'Kozluca. Senin babaannenin köyü değil mi?'],
      [N, 'Başını sallıyorsun. Barış bir an düşünüyor. Sonra Yaşar Reis’e dönüyor: “Başka bir şey dediler mi?” Yaşar Reis sigarasını ağzının öbür köşesine alıyor.'],
      [N, 'Demişler. Hanım gülmüş, “Bu sefer vapuru kaçırmıyoruz” demiş. Hüsnü de “Vapur değil, traktör” demiş. İkisi de gülmüş. Yaşar Reis anlamamış. Sen de anlamıyorsun. Traktör mü?'],
      [N, 'Barış kahvesini bitiriyor, fincanı ters çeviriyor. Yaşar Reis falına bakmıyor. “Senin falın belli” diyor ona. “Yine havada.” Sonra sana göz kırpıyor. Ne demek istediği belli değil. Ya da çok belli.']],
      next: 'd2' },

    d2: { set: 'kafe', on: ['haluk', 'baris'], lines: [
      [N, 'Haluk Bey çayını iki şekerle içiyor. Kaşığı uzun uzun karıştırıyor. Sonra bakmadan konuşmaya başlıyor. Barış’a değil, sana.'],
      ['haluk', 'Ben babamı severim. Bunu bilin. Annem öldüğünde ben babamın yanındaydım. Bir yıl onun evinde kaldım. İşi bıraktım, İstanbul’u bıraktım. Kimse bilmez bunu.'],
      ['baris', 'Ben biliyorum baba.'],
      ['haluk', 'Sen o sırada Dubai uçuşlarındaydın. Bilmezsin.'],
      [N, 'Barış susuyor. Haluk Bey çayına bakıyor.'],
      ['haluk', 'İki yıl önce bir yatırıma girdim. Batırdım. Bankaya borcum var. Babamın bu evi... bu evi satsak, borç kapanır. Babam razı değil. Şimdi bir kadınla evlenirse, ev yarı yarıya onun olur. Satamam. Batarım.'],
      [N, 'Kahvede bir sessizlik. Rıfat Ağabey bardakları yıkıyor, çok sessiz. Denizden bir vapur düdüğü geliyor, uzaktan. Barış babasına bakıyor, ilk defa duyuyor bu hikâyeyi.'],
      ['baris', 'Neden söylemedin baba?'],
      ['haluk', 'Söylesem ne olacaktı? Uçakta bir maaşla benim borcumu mu ödeyecektin?'],
      [N, 'Haluk Bey gerçek bir kötü adam değil. Sadece batmış, korkmuş, babasını evinden etmek üzere olan bir adam. Ve bunun farkında. Ve bundan utanıyor. Ama yine de yapacak.'],
      [N, 'Aklına Turan Amca geliyor. Feribottaki telefon. “Tapu işlerini konuşalım.” Bir adam daha, bir anne daha, bir mülk daha.']],
      ipucu: 'Haluk Bey’in sırrı bir silah olabilir, bir köprü olabilir ya da bir ayna. Ona nasıl karşılık verdiğin, Barış’la aranı da belirleyecek.',
      choices: [
        { t: '“Anlıyorum. Ama dedeye söyleseydin, belki bir yolunu bulurdu.”', to: 'd2b', set: 'haluk_anla', guven: { baris: +1 } },
        { t: '“Yani babanın mutluluğunu bir banka borcuna mı satıyorsun?”', to: 'd2b', set: 'haluk_kars', guven: { baris: -1, nebahat: +1 } },
        { t: '“Benim de bir amcam var. O da tapuları çok seviyor. Sizi tanıştırayım mı?”', to: 'd2b', set: 'haluk_turan' }] },

    d2b: { set: 'kafe', on: ['haluk', 'baris'], lines: [
      [N, 'Haluk Bey sana bakıyor. Uzun uzun. Gözleri bir an yumuşuyor, sonra yine sertleşiyor. Ama artık tam sert değil.', 'haluk_anla'],
      ['haluk', 'Babam yol bulur. Hep bulurdu. Fırtınada vapuru limana sokardı, kimse sokamazken. Ama ben ona “battım baba” diyemedim. Elli yedi yaşında bir adam babasına “battım” der mi?', 'haluk_anla'],
      ['baris', 'Der baba. Der. Ben derim. Dün dedim. “Arabamı çaldı” dedim ya, o da bir “battım”dı.', 'haluk_anla'],
      [N, 'Haluk Bey çay bardağını bırakıyor. Cam masaya çarpıyor, ses çıkarıyor. Ayağa kalkıyor.', 'haluk_kars'],
      ['haluk', 'Sen kimsin de bana ahlak dersi veriyorsun? Kendi babaannen kendi oğlunun arabasından kaçmış, sen bana mı...', 'haluk_kars'],
      [N, 'Barış babasının koluna dokunuyor. Haluk Bey kolunu çekiyor. Dışarı çıkıyor. Barış arkasından bakıyor, sonra sana. “Haklıydın” diyor. “Ama keşke söylemeseydin.” Bu iki cümle aynı anda doğru.', 'haluk_kars'],
      [N, 'Haluk Bey kaşlarını kaldırıyor. “Tapuları seven bir amca mı?” diyor. Yüzünde bir merak. Bir adam, başka bir adamın da aynı şeyi yaptığını duyunca hep merak eder.', 'haluk_turan'],
      ['haluk', 'Turan mı? Turan Bey mi? Kozluca’daki zeytinyağcı? Turanoil? Ben onu tanıyorum. Sigortasını bizim şirket yaptı. Geçen yıl deposu su bastı, tazminat istedi. Biz ödemedik. Depo hiç su basmamıştı.', 'haluk_turan'],
      [N, 'Barış ile göz göze geliyorsunuz. Turanoil. Turan Amca’nın marka adı bu. Köyde herkes bilir, etiketinde Turan Amca’nın kendi fotoğrafı var, bıyıklı, gülümseyen.', 'haluk_turan'],
      ['haluk', 'Neyse. Bana ne. Ben kendi derdimdeyim. Ama o adama dikkat edin. Sigortacılar insanları tanır. O adam her şeyi “hallederim” der ama hallettiği şey hep kendi cebidir.', 'haluk_turan'],
      [N, 'Tam o sırada telefonun çalıyor. Bilinmeyen bir numara. Alan kodu 266. Balıkesir.'],
      [N, 'Açıyorsun. Bir kadın sesi. Genç, net, biraz nefes nefese. Arkada bir traktör motoru gürüldüyor.']],
      next: 'd3' },

    d3: { set: 'kafe', on: ['nehir'], lines: [
      ['nehir', 'Alo? {ad} mi? Nebahat Hanım’ın torunu? Ben Nehir. Kozluca muhtarı. Numaranızı Nebahat Hanım verdi. Bir saniye, traktörü durduruyorum.'],
      [N, 'Traktör sesi kesiliyor. Bir kuş cıvıldıyor. Sonra Nehir tekrar konuşuyor, bu sefer daha sakin.'],
      ['nehir', 'Kısa keseyim. Nebahat Hanım bayramın ikinci günü Kocazeytin’in altında nikâh kıyacak. Edremit’ten nikâh memurunu ben ayarladım. Köyün sandalyelerini, masasını, hepsini ben ayarladım. Ama bir sorun var.'],
      ['nehir', 'Nüfus cüzdanı. Nebahat Hanım’ın kimliği yok yanında. Babanız almış. Her yolculukta ailenin bütün kimliklerini torpidoya koyuyormuş, kontrol olursa diye. Gümrük alışkanlığı herhalde.'],
      [N, 'Bu doğru. Baban her yolculukta herkesin kimliğini toplar, bir plastik dosyaya koyar, torpidoya kilitler. “Jandarma çevirirse beş saniyede veririm” der. Kırk yıldır bir kere bile çevirilmedi.'],
      ['nehir', 'Kimlik olmadan nikâh yok. Yarın akşama kadar o kimliği bana getirmeniz lazım. Kimseye söylemeden. Özellikle Turan Bey’e.'],
      [N, 'Sesi Turan Amca’nın adını söylerken değişiyor. Bir sertlik giriyor. Köyün muhtarı, köyün en zengin adamından bahsediyor ve hiç de sevgiyle bahsetmiyor.'],
      ['nehir', 'Bir de şunu bilin. Ben bu işi sadece Nebahat Hanım için yapmıyorum. Turan Bey üç yıldır köyde kooperatife bir şeyler yapıyor. Ben ziraat mühendisiyim, rakamları okurum. Rakamlar tutmuyor. Nebahat Hanım’ın zeytinliği de o rakamların içinde.'],
      ['nehir', 'Neyse. Bunları sonra konuşuruz. Kimliği getirecek misiniz?'],
      [N, 'Karşı tarafta bir saniye sessizlik. Bir de bir horoz. Köyde horozlar öğlen de öter.']],
      ipucu: 'Nehir’e verdiğin cevap, babanın torpidosunu ve bir sonraki gün kimin kime güveneceğini belirler.',
      choices: [
        { t: '“Getireceğim. Bir yolunu bulurum.”', to: 'd3b', set: 'nehir_evet', guven: { nehir: +1, nebahat: +1 }, adim: 'r4_cunda.nehir' },
        { t: '“Babamın torpidosunu karıştıramam. Bu bizim aile meselemiz.”', to: 'd3b', set: 'nehir_hayir', guven: { nehir: -1, baba: +1 } },
        { t: '“Getiririm. Ama önce bana Turan Amca’nın rakamlarını anlatacaksınız.”', to: 'd3b', set: 'nehir_pazarlik', guven: { nehir: +1 }, adim: 'r4_cunda.nehir' }] },

    d3b: { set: 'kafe', on: ['nehir', 'baris'], lines: [
      ['nehir', 'Biliyordum. Nebahat Hanım “o getirir” dedi. “Tavlada bile hile yapmaz ama kimlik çalar.” Bilmem ne demek istedi.', 'nehir_evet'],
      [N, 'Nehir gülüyor. Kısa, net bir gülüş. Traktör yeniden çalışıyor. “Yarın akşam görüşürüz” diyor ve kapatıyor. Barış sana bakıyor. “Kimdi?” “Muhtar.” “Muhtar mı?” Barış’ın yüzünde bir ifade. Tanıdık. Kıskançlığın uzaktan akrabası.', 'nehir_evet'],
      ['nehir', 'Anlıyorum. Gerçekten anlıyorum. Ben de babamın cüzdanını karıştıramazdım. Ama o zaman nikâh olmaz. Nebahat Hanım’a ne diyeyim?', 'nehir_hayir'],
      [N, 'Bir cevap veremiyorsun. Nehir bekliyor, sonra iç çekiyor. “Bir yolunu bulurum” diyor. “Ben muhtarım. Muhtarlar her zaman bir yolunu bulur.” Kapatıyor. Sesinde kırgınlık yok ama sıcaklık da yok artık.', 'nehir_hayir'],
      [N, 'Nehir bir an susuyor. Sonra gülüyor. “Nebahat Hanım haklıymış” diyor. “Pazarlıkçıymışsın.”', 'nehir_pazarlik'],
      ['nehir', 'Kısaca: üç yıldır Nebahat Hanım’ın zeytinliğinden gelen zeytin kooperatife Turan Bey’in adıyla teslim ediliyor. Parası onun hesabına yatıyor. Nebahat Hanım’ın haberi yok. Defterde yazıyor. Gelince gösteririm.', 'nehir_pazarlik'],
      [N, 'Telefon kapanıyor. Defter. Kooperatif. Turan Amca’nın adı. Elindeki zeytinyağı etiketine bakıyorsun. Kozluca Zeytincilik Kooperatifi. Etiketin köşesinde küçük bir logo: bir zeytin dalı ve bıyıklı bir yüz. Turanoil.', 'nehir_pazarlik'],
      [N, 'Barış seni izliyor. Telefonu kapattığında yüzündeki ifadeye bakıyor. Bir şey soracak. Sormuyor. Sadece çayını bitiriyor.'],
      [N, 'Haluk Bey çoktan çıkmış. Kahvenin önünde, iskelenin taşlarına oturmuş, telefonla konuşuyor. Kiminle konuştuğunu duyamıyorsun. Ama bir kelime rüzgârla geliyor: “Kozluca.”'],
      [N, 'Barış da duyuyor. İkiniz birbirinize bakıyorsunuz. Haluk Bey kâğıdı gördü mü? Yoksa başka bir yerden mi biliyor?']],
      next: 'd3c' },

    d3c: { set: 'sokak', on: ['baris'], lines: [
      [N, 'Telefonu kapatıyorsun. Barış yanında, Cunda’nın taş sokaklarında yürüyorsunuz. Bir dondurmacı. Maraş usulü, uzun sopalı. Dondurmacı Barış’ı görünce külahı uzatıyor, Barış uzanıyor, külah kaçıyor. Üç kere.'],
      ['baris', 'Bu oyun beni her sene yener. Otuz bir yıldır.'],
      [N, 'Dördüncüde külahı yakalıyor. Dondurmacı alkışlıyor. Barış külahı sana uzatıyor. “Senin” diyor. “Ben kazandım, sen ye.” Bu bir jest mi, yoksa sakızlı dondurmayı sevmediği için mi, anlamıyorsun.'],
      ['baris', 'Telefondaki kimdi? Yüzün değişti.'],
      [N, 'Anlatıyorsun. Ya hepsini ya bir kısmını. Muhtar Nehir. Nikâh köyde. Bayramın ikinci günü. Kimlik babanın torpidosunda. Barış dinliyor. Dondurma eriyor, parmaklarına akıyor.'],
      ['baris', 'Yani bir muhtar, bir yetmiş dokuz yaşında terzi ve bir seksen bir yaşında kaptan, bir köyde gizli bir nikâh planlıyor. Bizim aileler de Cunda’da birbirini yiyor.'],
      ['baris', 'Ben uçakta acil durum anonsu yaparken bu kadar heyecanlanmadım.'],
      [N, 'Bir kedi ayağına sürünüyor. Barış eğilip okşuyor. Kedi tıslıyor, kaçıyor. Barış omuz silkiyor: “Cunda kedileri de dedem gibi. Kendi bildiklerini okurlar.”'],
      [N, 'Sokağın ucunda Efe görünüyor, telefonu havada, bir çatıdan çekim yapmaya çalışıyor. Bir teyze pencereden bağırıyor: “Oğlum o benim çatım!” Efe özür diliyor, inmiyor.'],
      [N, 'Barış sana bakıyor. “Babana ne diyeceksin?” diyor. “Torpido.” Bilmiyorsun. Henüz. Mavi panjurlu eve doğru yürüyorsunuz. İçeriden bağırış sesleri geliyor. İki aile hâlâ ısınıyor.']],
      next: 'd4' },

    d4: { set: 'sokak', on: ['gonul', 'haluk', 'baba', 'efe'], lines: [
      [N, 'Mavi panjurlu evin önüne döndüğünüzde manzara değişmiş. Gönül Hala ile Haluk Bey artık bağırmıyor. Yan yana, evin basamaklarına oturmuşlar. Gönül Hala Haluk Bey’e sarma ikram ediyor. Haluk Bey yiyor.'],
      [N, 'Annen kenarda, elinde boş tabak, yüzünde zafer. Sarmalar savaşı bitirmiş. Bu ailede her savaş bir sarmayla biter.'],
      ['gonul', 'Haluk Bey çok mantıklı bir adammış. Biz konuştuk. Aynı şeyi düşünüyoruz. Bu nikâh olmamalı. En azından bayramda değil. Önce bir aile toplantısı.'],
      ['haluk', 'Gönül Hanım’ın abisi Turan Bey köyde oturuyormuş. Mantıklı biriymiş. Onu arayalım. Babam ve anneniz eninde sonunda köye gidecek. Bayramda herkes köye gider.'],
      [N, 'Gönül Hala telefonunu çıkarıyor. Ekranda “Turan Abim” yazıyor. Parmağı aramaya basmak üzere.'],
      [N, 'Baban bir şey diyecek gibi oluyor. Dün akşam motelde Turan’a “kimseye söylemiyoruz” diyen oydu. Ama bugün mektubu okudu ya da okumadı, annesini gördü ya da görmedi. Baban da bilmiyor ne diyeceğini.'],
      [N, 'Turan Amca bilirse babaannenin köye geleceğini kesin bilir. Kocazeytin’in altında bir nikâh masası kurulduğunu da birkaç saatte öğrenir. Köy küçük. Haber çabuk yayılır.'],
      [N, 'Gönül Hala’nın parmağı ekranın üstünde, havada. Efe yayında, Haluk Bey sarma çiğniyor, annen bekliyor. Sen de bir adım uzaktasın.']],
      ipucu: 'Bu telefon açılırsa Turan Amca oyuna erken girer. Açılmazsa sen de bir şey saklamış olursun.',
      choices: [
        { t: 'Telefonu nazikçe elinden al: “Hala, şimdi değil. Önce babaannemle konuşalım.”', to: 'd4b', set: 'turan_engel', guven: { nebahat: +1 }, adim: 'r4_cunda.turan' },
        { t: 'Bırak arasın. Turan Amca sonuçta babaannenin oğlu.', to: 'd4b', set: 'turan_birak', guven: { baba: +1 } },
        { t: 'Önce sen ara Turan Amca’yı: “Amca, biz Ayvalık’ta tatil yapıyoruz, köye yarın akşam geliriz.”', to: 'd4b', set: 'turan_once', adim: 'r4_cunda.turan' }] },

    d4b: { set: 'sokak', on: ['gonul', 'haluk', 'efe'], lines: [
      [N, 'Telefonu yavaşça Gönül Hala’nın elinden alıyorsun. Gönül Hala bir an şaşırıyor, sonra kızıyor, sonra bir şey görüyor gözlerinde. Ne görüyor, bilmiyorsun. Ama telefonu geri istemiyor.', 'turan_engel'],
      ['gonul', 'Peki. Ama akşama kadar. Akşama kadar annem aramazsa, ben ararım. Kimse beni durduramaz.', 'turan_engel'],
      [N, 'Haluk Bey bir şey söylemiyor. Ama bir an seni süzüyor. Bir sigortacının bakışı: risk hesaplıyor.', 'turan_engel'],
      [N, 'Gönül Hala arıyor. Turan Amca ilk çalışta açıyor. Gönül Hala her şeyi anlatıyor, sıra sıra, motel dahil, tavla dahil, “annem evleniyor” dahil. Telefonun öbür ucunda uzun bir sessizlik.', 'turan_birak'],
      [N, 'Sonra Turan Amca’nın sesi geliyor, her zamankinden daha yumuşak, daha tatlı. “Merak etmeyin. Annemi bulurum. Köye gelirse ben ilgilenirim. Siz yavaş yavaş gelin.” Yavaş yavaş. Neden yavaş?', 'turan_birak'],
      [N, 'Turan Amca’yı arıyorsun. İkinci çalışta açıyor. Sesi neşeli. “Yeğenim! Yoldasınız değil mi? Annem nasıl?” Ayvalık’tasınız, diyorsun, biraz deniz, biraz balık, yarın akşam köydesiniz. Babaannen de iyi. Arkada uyuyor.', 'turan_once'],
      [N, 'Turan Amca bir an susuyor. Sonra gülüyor. “Annem arkada uyuyor mu? Gönül dün de öyle demişti. Annem hep uyuyor bu yolculukta.” Gülüşü biraz uzun sürüyor. Bir şey sezmiş ama bilmiyor neyi.', 'turan_once'],
      ['gonul', 'Sen ne yaptın şimdi? Abime yalan mı söyledin? Hem de benim önümde?', 'turan_once'],
      [N, 'Gönül Hala telefonunu cebine koyuyor. Ama sana bakışı değişmiş. Bir ortak bulamadığı için kızgın, bir rakip bulduğu için heyecanlı.', 'turan_once'],
      [N, 'Efe yayında, kameranın önünde. Sesini kısıp fısıldıyor: “Durum raporu. Kötü adamlar telefonla birleşmeye çalıştı. Sonuç belirsiz. Bu akşam balık yiyoruz. Herkes aç.”'],
      [N, 'Barış yanına geliyor. Akşam olmak üzere. Güneş adaların arkasına doğru iniyor, deniz turuncuya dönüyor. Barış iskeleyi gösteriyor.'],
      ['baris', 'Dedem her akşam buraya inerdi. Son vapuru izlemeye. Gelir misin? Beş dakika. Kafamı toplamam lazım.'],
      [N, 'Tam yürüyecekken biri kolundan çekiyor. Efe. Kapüşonu inik, telefonu kapalı. Telefonu kapalı Efe. Bu bir ilk.']],
      next: 'd4c' },

    d4c: { set: 'sokak', on: ['efe'], lines: [
      [N, 'Efe seni evin yan sokağına çekiyor, begonvillerin altına. Etrafına bakıyor, kimse yok. Sonra telefonunu açıp sana bir ekran gösteriyor.'],
      ['efe', 'Babam. Yayına yorum yazıyor. Her gün. Bak.'],
      [N, 'Ekranda bir kullanıcı adı: “Hakan_1979”. Eniştenin doğum yılı. Yorumları kısa: “Aferin oğlum.” “Annene iyi bak.” “Bozkurt’un radyatörüne çay koymayın, bozulur.” Bir de bu sabahki: “Babaanneni bulursanız benden de selam söyleyin. Bana hep iyi davrandı.”'],
      ['efe', 'Annem bilmiyor. Bilse yayını kapattırır. Babam bir yıldır beni aramıyor. Ama yayına yazıyor. Her gün. Ben de bu yüzden yayını kapatmıyorum.'],
      [N, 'Efe bunu söylerken sana bakmıyor. Begonvillere bakıyor. On yedi yaşında, kapüşonlu, her şeyi kameraya çeken bir çocuk. Meğer kameranın öbür tarafında tek bir kişiyi bekliyormuş.'],
      ['efe', 'Sana söyledim çünkü... bilmiyorum. Babaanne sana söylemiş, sen de kimseye söylememişsin. Sen sır tutuyorsun.'],
      [N, 'Uzaktan Gönül Hala’nın sesi: “Efe! Neredesin? Sarma soğuyor!” Efe irkiliyor, telefonu kapatıyor. Sana bakıyor, bir cevap bekliyor.']],
      ipucu: 'Efe sana ilk defa bir sır verdi. Onu nasıl tutacağın, Efe’nin bu bayram kime güveneceğini belirler.',
      choices: [
        { t: '“Kimseye söylemem. Ama babana bir gün sen yaz. Sadece bir kelime.”', to: 'd4d', set: 'efe_baba_yaz', guven: { efe: +2 }, adim: 'r4_yan.efe' },
        { t: '“Annene söylemelisin Efe. Bunu tek başına taşıma.”', to: 'd4d', set: 'efe_anneye', guven: { efe: -1 } },
        { t: 'Bir şey deme. Omzuna kolunu at, birlikte sarmaya yürü.', to: 'd4d', set: 'efe_sessiz', guven: { efe: +1 }, adim: 'r4_yan.efe' }] },

    d4d: { set: 'sokak', on: ['efe', 'baris'], lines: [
      [N, 'Efe bir an duruyor. Sonra telefonu açıyor. Babasının son yorumunun altına bir şey yazıyor, siliyor, yazıyor. Sonunda tek kelime gönderiyor: “Tamam.”', 'efe_baba_yaz'],
      [N, 'Dört saniye sonra cevap geliyor. Bir kalp. Kırmızı. Efe telefonu cebine koyuyor, kapüşonunu çekiyor. Ama kapüşonun altında gülüyor.', 'efe_baba_yaz'],
      [N, 'Efe yüzünü buruşturuyor. “Söylerim” diyor. “Bir gün.” Ama bu “bir gün” bu ailede kırk yıl demek. Kapüşonunu çekiyor, önden yürüyor. Sana sır verdiğine pişman, belli.', 'efe_anneye'],
      [N, 'Kolunu Efe’nin omzuna atıyorsun. Efe bir an kasılıyor, sonra bırakıyor. On yedi yaşındaki biri için büyük bir şey bu. İkiniz yan yana, hiç konuşmadan, sarma sesine doğru yürüyorsunuz.', 'efe_sessiz'],
      [N, 'Barış iskelenin başında bekliyor. Sizi görünce el sallıyor. Efe sana dönüp kaşlarını kaldırıyor, “Git hadi, bekletme” der gibi. Sonra Gönül Hala’nın sesine doğru koşuyor.'],
      [N, 'Barış’ın yanına yürürken yolda iskele kahvesinin önünden geçiyorsun. Rıfat Ağabey kapının önünde oturmuş, tespih çekiyor. Seni görünce eliyle çağırıyor.'],
      [N, 'Rıfat Ağabey anlatıyor, sesini alçaltarak. On yaşındaymış, babasının çırağı. Bir mart sabahı genç bir asker gelmiş iskeleye, elinde bir demet papatya. Akşama kadar oturmuş. Son vapur gelmiş, gitmiş. Asker papatyaları denize atmış.'],
      [N, 'Ertesi yıl yine gelmiş. Bu sefer asker değil, tayfa. Sonra kaptan. Sonra evli bir kaptan. Sonra dede bir kaptan. Her on dört Mart. Papatyalar her yıl denize.'],
      [N, 'Rıfat Ağabey tespihi bir kere daha çekiyor. “Bu sabah papatya yoktu elinde” diyor. “Ama yanında kadın vardı. Elli dokuz yıl, evlat. Bir mektup yüzünden. Mektupların suçu yok ama. Mektubu saklayanların suçu var.”']],
      next: 'd4e' },

    d4e: { set: 'ev', on: ['anne', 'gonul'], lines: [
      [N, 'Kaptan evinin mutfağı. Annen buraya on dakikada yerleşmiş. Haluk Bey’in buzdolabında üç yumurta, bir kavanoz turşu ve bir şişe rakı var. Annen bunu bir hakaret olarak algılamış. Markete gidip dönmüş. Şimdi tencere kaynıyor.'],
      [N, 'Mutfak duvarı vapur maketleriyle dolu. Ve bir dolabın üstünde bir defter. Kareli, kenarları yıpranmış. Annen tozunu almak için kaldırıyor. Defter açılıyor. İlk sayfada büyük harflerle: “NEBAHAT’A SÖYLENECEKLER.”'],
      ['anne', 'Gönül. Gel. Bak.'],
      [N, 'Gönül Hala geliyor. İkisi defterin başına eğiliyor. Okumamaları lazım. Okuyorlar. Annen her satırda “ayıp ayıp” diyor. Sonraki satırı okuyor.'],
      [N, 'Birinci madde: “İskeleye neden inmedin?” Üstü çizili. Altına: “Sorma. Kendin de inmedin.” İkinci madde: “Mektupları kim aldı?” Üstü çizili. Altına: “Fark etmez artık.”'],
      [N, 'Üçüncü madde: “Seni hâlâ...” Yarım. Dördüncü madde: “Midilli’ye gidelim mi? Bir kere. Vapurla. Ben kullanmam, yolcu oluruz.” Beşinci madde: “Börek mi seversin, poğaça mı? Öğren.”'],
      ['gonul', 'Börek. Annem börek sever. Poğaçadan nefret eder. Yazsana bunu adama.'],
      [N, 'Altıncı madde, en son, mürekkebi taze: “Torununa teşekkür et. Facebook’u o açtı.” Annen sana bakıyor. Kapı eşiğinde duruyorsun. Gönül Hala defteri kapatıyor, hızlıca, suçüstü yakalanmış iki kız gibi.'],
      ['anne', 'Biz bir şey görmedik. Tencere taşıyor.'],
      [N, 'Tencere taşmıyor. Annen yine de koşuyor. Gönül Hala defteri dolabın üstüne geri koyuyor, tam aynı açıyla, tozun izine göre. Terzinin kızı. Sonra sana dönüyor, fısıldıyor, Gönül Hala fısıltısıyla: “Bu adam annemi gerçekten seviyor galiba. Altı madde. Kenan bana bir madde bile yazmadı on dokuz yılda.”']],
      next: 'g4sohbet' },

    // Mini oyun (sohbet): mutfaktan çıkarken babaanne Kozluca yolundan yazıyor.
    g4sohbet: { set: 'ev', lines: [
      [N, 'Mutfaktan çıkarken telefonun titriyor. Babaannen. Babaannen yazarken noktalama kullanmaz, ünlem kullanır. Bugün ikisi de yok.']],
      ipucu: 'Babaannen kötü haberi sevmez ama yalanı hiç sevmez. Ona ne verirsen, yarın Kozluca’ya o moralle girer.',
      oyun: { tur: 'sohbet', kim: 'nebahat', soru: 'Babaannen yoldan yazıyor.', akis: [
        ['nebahat', 'ben iyiyim. hüsnü traktör sürüyo ben arkada üzüm yiyorum'],
        ['nebahat', 'kimliği getirdin mi'],
        { secenek: [
          { t: 'Getireceğim babaanne. Bir yolunu bulacağım.', y: 1, cevap: [['nebahat', 'bilirim. sen babanın torpidosunu benden iyi bilirsin']] },
          { t: 'Babaanne, neredesiniz tam olarak?', y: 0, cevap: [['nebahat', 'söylemem. turan duyar. telefonların gözü var']] },
          { t: 'Babaanne, bu çok çılgınca.', y: -1, cevap: [['nebahat', 'seksen yaşında çılgınlık yapmayacağım da ne zaman yapacağım']] }] },
        ['nebahat', 'haluk geldi mi. hüsnü oğlundan korkuyor. ben korkmuyorum'],
        { secenek: [
          { t: 'Haluk Bey annemin sarmasını yedi. Yumuşadı.', y: 1, sonuc: 'soz', cevap: [['nebahat', 'o sarmayla savaş biter. annene selam söyle']] },
          { t: 'Haluk Bey evi satacakmış. Borcu var.', y: -1, sonuc: 'kus', cevap: [['nebahat', 'hüsnüye söylemeyeceğim. bu gece değil']] }] }],
        sonucMetni: { soz: 'Babaannen bir üzüm salkımı fotoğrafı atıyor. Arkada bir traktör tekerleği.', kus: 'Babaannen çevrimdışı. Traktör sesi kesilmiş olmalı.' } },
      choices: [
        { t: 'Babaanneye moral verdin.', to: 'g4sohbet_iyi', sonuc: 'soz', set: 'g4_babaanne_soz', guven: { nebahat: +1 }, adim: 'r4_yan.babaanne' },
        { t: 'Babaanneye kötü haberi verdin.', to: 'g4sohbet_kotu', set: 'g4_babaanne_kus' }] },

    g4sohbet_iyi: { set: 'ev', on: ['anne'], lines: [
      [N, 'Mesajı annene gösteriyorsun. Annen ekrana bakıp tenceresinin kapağını kapatıyor.'],
      ['anne', 'Selam söylemiş. Seksen yaşında kaçan kadın bana selam söylüyor. Sarma tutar bunu.']],
      next: 'd5' },

    g4sohbet_kotu: { set: 'ev', lines: [
      [N, 'Telefonu cebine koyuyorsun. Babaannen bir daha yazmıyor.'],
      [N, 'Mutfakta annen tencerenin kapağını kaldırıyor, kapatıyor. Sarma her derdi çözmüyor.']],
      next: 'd5' },
    d5: { set: 'iskele', mood: 'safak', on: ['baris'], lines: [
      [N, 'Cunda iskelesi. Taşlar güneşten hâlâ sıcak. Balıkçı kayıkları sallanıyor, ipleri gıcırdıyor. Uzakta bir vapur, Midilli’ye gidiyor ya da dönüyor.'],
      [N, 'Barış iskelenin ucuna oturuyor, ayaklarını sallandırıyor. Ütülü pantolonu, temiz ayakkabıları, denizin üstünde sallanıyor. Bir an kabin memuru değil. Sadece bir torun.'],
      ['baris', 'Ben her hafta başka bir şehirdeyim. Dubai, Londra, Tokyo. Bir otel odası, bir kahvaltı büfesi, bir uçak. Hiçbir yerde iki geceden fazla kalmam. Dedem buna gülerdi. “Kaptanın torunu ama limanı yok” derdi.'],
      ['baris', 'Ama dedem elli dokuz yıl bir iskeleye bağlı kaldı. Bir mektup için. Ben elli dokuz saat bir yerde kalamıyorum.'],
      [N, 'Deniz turuncu, sonra pembe, sonra mor oluyor. Bir martı iskelenin direğine konuyor, Barış’a bakıyor, sonra sana. Martılar her şeyi bilir.'],
      ['baris', 'Neyse. Sen? Senin limanın nerede?'],
      [N, 'Barış sana bakıyor. Güneş yüzünün yarısında, öbür yarısı gölgede. Soruyu sorduğuna pişman gibi değil. Cevabı merak ediyor.'],
      [N, 'Telefonun cebinde bir kere titriyor. Muhtar Nehir’den bir mesaj olabilir. Babaanneden olabilir. Bakmıyorsun. Ya da bakıyorsun.']],
      ipucu: 'Gün batımında söylenen sözler unutulmaz. Barış’la aranda ne kuracağına sen karar veriyorsun.',
      choices: [
        { t: '“Limanım şu an bu iskele galiba. Yanında.”', to: 'd5b', set: 'gunbatimi_flort', guven: { baris: +2 }, adim: 'r4_yan.baris' },
        { t: '“Benim limanım bir minibüs. Adı Bozkurt. Halısı bile var.”', to: 'd5b', set: 'gunbatimi_dost', guven: { baris: +1 }, adim: 'r4_yan.baris' },
        { t: 'Telefona bak. Mesaj Nehir’den: “Yarın akşam. Kooperatifin önünde bekliyorum.” Barış’a “Pardon, iş” de.', to: 'd5b', set: 'gunbatimi_yalniz', guven: { baris: -1, nehir: +1 } }] },

    d5b: { set: 'iskele', mood: 'safak', on: ['baris'], lines: [
      [N, 'Barış bir an sana bakıyor. Sonra başını çeviriyor, denize. Ama yüzünün güneşli yarısı kızarmış. Güneşten değil.', 'gunbatimi_flort'],
      ['baris', 'Bunu bir kabin memuruna söyleme. Bir dahaki uçuşa kadar kafasında döner.', 'gunbatimi_flort'],
      [N, 'Elini iskelenin taşına koyuyor. Seninkinin yanına. Değmiyor. Bir parmak arası. Martı havalanıyor. Bir parmak arası uzun bir mesafe ama martı bile anlıyor neler olduğunu.', 'gunbatimi_flort'],
      [N, 'Barış kahkahayı basıyor. Gerçek bir kahkaha, iskelede yankılanıyor. Balıkçı kayığındaki bir adam dönüp bakıyor.', 'gunbatimi_dost'],
      ['baris', 'Bozkurt. Halılı liman. Bunu dedeme anlatacağım. Bayılır. Kendi teknesine de bir isim koymuştu: Nebo. Hiç kimse ne demek olduğunu bilmiyordu. Şimdi biliyorum.', 'gunbatimi_dost'],
      [N, 'Telefonuna bakıyorsun. Mesaj Nehir’den. Kısa, net. Barış göz ucuyla ekranı görüyor. İsmi görüyor. Bir şey demiyor. Ayağa kalkıyor, pantolonunu silkeliyor.', 'gunbatimi_yalniz'],
      ['baris', 'Tabii. İş. Muhtar işi. Ben gidip babamın kravatını gevşeteyim. Biri yapmalı.', 'gunbatimi_yalniz'],
      [N, 'Barış uzaklaşıyor. Sen iskelede yalnız kalıyorsun, telefonla. Nehir’in mesajının altında yeni bir satır beliriyor: “Bu arada sesiniz telefonda iyiydi. Muhtarlık işi değil bu, söyleyeyim dedim.”', 'gunbatimi_yalniz'],
      [N, 'Uzaktan Gönül Hala’nın sesi geliyor: “Balık! Herkes balıkçıya!” Annen de arkasından: “Kimse sarmaları unutmasın, balıkçıya da götürüyoruz!” Balıkçıya sarma götürmek. Bu aile her yere sarma götürür.']],
      next: 'd5c' },

    d5c: { set: 'sokak', mood: 'gece', on: ['gonul', 'haluk', 'baba'], lines: [
      [N, 'Akşam. Balıkçının önünde bir kriz. Masa kimin adına ayrılacak? Gönül Hala “Yılmazlar” diyor. Haluk Bey “Kaptanoğulları” diyor. Garson ikisine de bakıyor, sonra defterine “Kalabalık Masa” yazıyor.'],
      ['haluk', 'Hesabı ben ödeyeceğim. Cunda benim memleketim. Misafirsiniz.'],
      ['gonul', 'Hiç olur mu Haluk Bey? Annemizi babanız kaçırdı, hesap bizden. Kaçıranın ailesi yedirmez.'],
      ['haluk', 'Kaçırmadı. Birlikte kaçtılar. Hukuken müşterek fiil.'],
      ['gonul', 'Avukat mısınız siz?'],
      ['haluk', 'Mali müşavirim. Daha kötüsü.'],
      [N, 'Baban araya giriyor. “Yarı yarıya” diyor, bir gümrük memurunun adaletiyle. İkisi de “olmaz” diyor. Aynı anda. Aynı tonda. Sonra birbirlerine bakıyorlar, aynı tonda konuştukları için rahatsız.'],
      [N, 'Garson araya giriyor: Levrek mi, çipura mı? Gönül Hala levrek diyor. Haluk Bey çipura. Garson ikisini de yazıyor. Rakı? Haluk Bey “Bir büyük” diyor. Gönül Hala “Bir büyük daha” diyor. Garson iki büyük yazıyor ve bu akşamın uzun olacağını anlıyor.'],
      ['baba', 'Annem olsa ne derdi biliyor musunuz? “Paranızı bana verin, ben dikerim.”'],
      [N, 'Gönül Hala gülüyor. Haluk Bey gülmüyor ama ağzının kenarı titriyor. Sonra Haluk Bey cebinden telefonunu çıkarıyor, babasının bir fotoğrafını gösteriyor: Hüsnü Kaptan, kırk yaşında, vapurun köprüüstünde.'],
      ['haluk', 'Babam da derdi ki “Hesabı ödeyen, sofrada en son kalkandır.” Ben hep en son kalkarım. Hesabı ben öderim.'],
      [N, 'Gönül Hala fotoğrafa bakıyor. Uzun. Sonra kendi telefonunu çıkarıyor, babaannenin bir fotoğrafını gösteriyor: Nebahat, kırk yaşında, dikiş makinesinin başında, ağzında toplu iğneler. İki fotoğraf, iki telefon, bir masa. Garson rakıları getiriyor.']],
      next: 'd6' },

    d6: { set: 'kafe', mood: 'gece', on: ['haluk', 'baba', 'gonul', 'efe'], sure: 8, lines: [
      [N, 'Balıkçı. İskelenin üstünde, denize sıfır. Masada rakı, meze, ızgara levrek, bir de annenin getirdiği sarmalar. Garson sarmalara bakıp bir şey demiyor. Ayvalık’ta her şeyi görmüşler.'],
      [N, 'İki aile tek masada. Haluk Bey babanın karşısında. İkisi de elli yaşın üstünde, ikisi de bıyıklı ya da bıyıksız ama aynı kaşlarla, ikisi de annesi ya da babası tarafından terk edilmiş.'],
      ['haluk', 'Benim babam hiç kural tanımazdı. Fırtınada vapuru çıkarırdı. Annem ağlardı. Ben ağlardım. O gülerdi.'],
      ['baba', 'Benim annem tam tersi. Her şey kuralla. Saat yedide yemek, dokuzda yatak. Bir kere bile geç kalmazdı. Şimdi yetmiş dokuz yaşında, bir motelin arka kapısından kaçıyor.'],
      [N, 'İkisi birbirine bakıyor. Sonra gülüyorlar. Aynı anda. Rakı kadehlerini kaldırıyorlar. “Kaçan anne babalara” diyor Haluk Bey. Baban “Kaçan anne babalara” diye tekrarlıyor. Kadehler çınlıyor.'],
      [N, 'Gönül Hala bunu görünce yüzünü buruşturuyor. Kötü adamlar ittifakının üyeleri birbirine ısınıyor. Bu iyiye işaret değil, en azından Gönül Hala için.'],
      [N, 'Efe masanın ucunda yayında. Yorumlar akıyor. Ama bir yorum dikkatini çekiyor, çünkü Efe donup kalıyor ve telefonu sana uzatıyor.'],
      ['efe', 'Abi bak. Biri yazmış: “Ben Kozluca’danım. Muhtar bugün köy meydanına sandalye diziyordu. Kocazeytin’in altına. Düğün mü var dedim, söylemedi. Teyzeniz orada mı evlenecek yoksa?”'],
      [N, 'Yorumun altında üç beğeni. Dört. Beş. Yayında on iki bin kişi var. Gönül Hala masanın öbür ucunda, kendi telefonuyla oynuyor. Efe’nin yayınını izliyor mu? Bilmiyorsun. İzliyorsa bu yorumu görmek üzere.'],
      [N, 'Efe sana bakıyor, parmağı ekranın üstünde. Yorumu silebilir, kullanıcıyı engelleyebilir. Ya da bırakır, yorum diğerlerinin arasında kaybolur. Belki.']],
      ipucu: 'Bir yorum, bir köyün adı. Silinirse sır biraz daha yaşar. Kalırsa birileri onu okur.',
      choices: [
        { t: '“Sil Efe. Hemen. Kimse görmeden.”', to: 'd6b', set: 'yorum_sil', guven: { efe: +1, nebahat: +1 }, adim: 'r4_cunda.yorum' },
        { t: '“Bırak. On iki bin yorumun arasında kimse görmez.”', to: 'd6b', set: 'yorum_kalsin', varsayilan: true }] },

    d6b: { set: 'kafe', mood: 'gece', on: ['efe', 'gonul', 'haluk'], lines: [
      [N, 'Efe yorumu siliyor. Kullanıcıyı engelliyor. Sonra yayına yazıyor: “Konum tahmini yapanlar engellenecek. Babaannemin mahremiyetini koruyoruz.” Takipçiler alkış emojisi yağdırıyor.', 'yorum_sil'],
      ['efe', 'Abi biliyor musun, ben bu işten para kazanacağım. Ama babaannemi satarak değil. Bunu sen bana öğrettin.', 'yorum_sil'],
      [N, 'Yorum orada kalıyor. Altındaki beğeni sayısı artıyor. Yedi. On. On beş. Gönül Hala masanın öbür ucunda telefonunu indiriyor. Gözleri bir an parlıyor. Bir şey okudu.', 'yorum_kalsin'],
      [N, 'Gönül Hala bir şey söylemiyor. Ama tuvalete gitmek için kalkıyor ve telefonunu yanında götürüyor. Gönül Hala telefonunu hiç tuvalete götürmez, saçına su sıçrar diye.', 'yorum_kalsin'],
      [N, 'Hesap geliyor. Haluk Bey ile baban aynı anda uzanıyor. Bir çekişme. “Ben ödeyeceğim.” “Hayır, ben.” “Siz misafirsiniz.” “Siz ev sahibisiniz ama evinize kilit vurdunuz.”'],
      [N, 'Sonunda annen hesabı kapıyor, ikisinin elinden. “Kırk yıl önce biri ödemedi, şimdi ben ödüyorum” diyor. Susurluk’taki tostçunun hikâyesini nereden biliyor? Barış anlatmış olmalı.'],
      [N, 'Haluk Bey saatine bakıyor. Gece yarısına yaklaşıyor. Sizi süzüyor, ailenin yorgun yüzlerini, Efe’nin uykusuz gözlerini, Bozkurt’un kapısında asılı duran halıyı.'],
      ['haluk', 'Gece yolu yapmayın. Babamın evinde kalın. Kilidi ben taktım, anahtarı da bende. Babam yoksa da ev ev. Misafir kapıda kalmaz. Annem öyle derdi.'],
      [N, 'Gönül Hala şaşırıyor. Annen şaşırıyor. Baban şaşırıyor. Barış en çok şaşırıyor. Babası, otuz bir yıl sonra ilk defa, bir şeyi kurala değil kalbe göre yapıyor.']],
      next: 'd6c' },

    d6c: { set: 'kafe', mood: 'gece', on: ['baba', 'haluk'], lines: [
      [N, 'Gece on bir. Masada iki kişi kalıyor. Baban ve Haluk Bey. Rakı şişesinin dibinde bir parmak. Gönül Hala Efe’yi götürdü, annen sarmaları paketledi, Barış kayıkçılarla konuşuyor. Sen yan masada, telefonunla, ama kulağın onlarda.'],
      ['haluk', 'Annen zeki kadın. Babamı ikna etti. Babam kimseye ikna olmaz.'],
      ['baba', 'Annem kimseyi ikna etmez. Annem karar verir, siz ikna olduğunuzu sanırsınız.'],
      [N, 'Haluk Bey gülüyor. İlk defa sesli. Bir mali müşavirin gülüşü, kısa, hesaplı, ama gerçek. Kadehleri tokuşturuyorlar. Su katılmamış, buz yok. İki emekli değil ama emekliye yakın adam.'],
      ['haluk', 'Ben bu evliliğe neden karşıyım biliyor musun? Cunda’daki ev. Babamın evi. Bir bankaya teminat gösterdim. Babam bilmiyor. Evlenirse miras konuşulur. Konuşulursa...'],
      [N, 'Haluk Bey cümleyi bitirmiyor. Bitirmesine gerek yok. Baban kadehini bırakıyor. Yüzünde bir şey kıpırdıyor. Bir benzerlik. Bir tanıdıklık. Feribotta Turan Amca’nın sesi. “Tapu işlerini konuşalım.”'],
      ['baba', 'Bizim de bir abimiz var. O da tapuları çok seviyor.'],
      ['haluk', 'Herkesin bir abisi vardır. Ya da kendisi abidir.'],
      [N, 'Baban bir süre denize bakıyor. Kayıkların ışıkları suda titriyor. Sonra Haluk Bey’e dönüyor, gümrük memuru sesiyle, bir kaçakçıya bakar gibi.'],
      ['baba', 'Babana söyle. Bayramdan önce. Kendisi bir bankadan duymasın. Annem bir bankadan duyarsa... ben bilmem ne olur.'],
      [N, 'Haluk Bey başını sallıyor. Kadehini kaldırıyor, boş. Baban da kaldırıyor, boş. İki boş kadeh tokuşuyor. Garson ışıkları söndürmeye başlıyor. Yan masada sen, bu konuşmayı duymamış gibi yapıyorsun. Ama duydun.']],
      next: 'g4ara' },

    // Mini oyun (ara): gece, Hüsnü Kaptan’ın odası. Baban kapıyı çalmadan.
    g4ara: { set: 'ev', mood: 'gece', lines: [
      [N, 'Haluk Bey’in anahtarıyla girdiniz. Herkes bir odaya dağıldı. Sana kaptanın balkona açılan odası düştü.'],
      [N, 'Ev uyuyor ama oda uyumuyor. Elli dokuz yıllık bir hikâye bu duvarlarda bir yere asılı olmalı.']],
      ipucu: 'Bir denizci hatırasını rüzgârın girdiği yere asar. Bir aşığın hatırası ise başının üstünde durur.',
      oyun: { tur: 'ara', soru: 'Baban gelmeden kaptanın odasına bak.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'perde', ad: 'Tül perde', t: 'Perdenin kıvrımına iğneyle tutturulmuş kuru bir papatya. Sapında bir etiket: “14 Mart.” Yıl yazmıyor.' },
          { yer: 'balkon_kapi', ad: 'Balkon kapısı', t: 'Kapının arkasındaki çivide bir kaptan şapkası. Astarın altında lila bir hırka düğmesi.' },
          { yer: 'korkuluk', ad: 'Balkon korkuluğu', bos: true, t: 'Korkulukta bir martı uyuyor. Seni görünce bir gözünü açıyor. Kaptan evinin bekçisi.' },
          { yer: 'gunes', ad: 'Parke', bos: true, t: 'Parkede ay ışığı. Bir de vapur maketinden düşmüş minicik bir can simidi.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının altında bir tavla zarı. Altı. Babaannen tavlada hile yapmaz. Ama zar saklar mı?' }],
        sonucMetni: { tamam: 'Papatyayı perdede, düğmeyi şapkada bırakıyorsun. Kapı çalıyor.', eksik: 'Kapı çalıyor. Oda hâlâ sırrını saklıyor.' } },
      choices: [
        { t: 'Kaptanın odasında elli dokuz yılın izini buldun.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_papatya', adim: 'r4_cunda.oda' },
        { t: 'Odada bir şey bulamadın.', to: 'g4ara_kotu', set: 'g4_papatya_yok' }] },

    g4ara_iyi: { set: 'ev', mood: 'gece', lines: [
      [N, 'Elli dokuz yıl her on dört Mart bir papatya. Bu yıl papatya yerine bir kadın götürmüş.'],
      [N, 'Lila düğmeyi avucunda tartıyorsun. Babaannenin hırkasında bir düğme eksik miydi? Hatırlamaya çalışıyorsun. Eksikti.']],
      next: 'd7' },

    g4ara_kotu: { set: 'ev', mood: 'gece', lines: [
      [N, 'Martı balkondan uçuyor. Perde kıpırdıyor, bir şey hışırdıyor ama sen dönüp bakmıyorsun.'],
      [N, 'Kaptan evleri sırlarını misafire hemen vermez. Kapı çalıyor.']],
      next: 'd7' },
    d7: { set: 'ev', mood: 'gece', on: ['baba'], son: true, lines: [
      [N, 'Mavi panjurlu ev. İçerisi serin, taş duvarlar, ahşap tavan. Her yerde vapur maketleri. Duvarlarda haritalar, pusulalar, bir dümen. Bir kaptanın evi.'],
      [N, 'Sana dedenin çalışma odası düşüyor. Dar bir divan, bir masa, masanın üstünde bir lamba. Duvarda fotoğraflar. Bir düğün fotoğrafı: Hüsnü Kaptan ve rahmetli eşi, genç, mutlu. Hüsnü onu da sevmiş. Bunu fotoğraftan anlıyorsun.'],
      [N, 'Ama masanın çekmecesi yarım açık. İçinde bir defter. Bir takvim defteri. Her yılın on dört Mart’ı işaretlenmiş. Kırmızı kalemle. Elli dokuz yıl. Elli dokuz kırmızı daire.'],
      [N, 'En son sayfada, bu yılın on dört Mart’ında, dairenin yanına bir not düşülmüş: “Facebook. Bir torun. Nebahat yazdı. Bu sefer gidiyorum.”'],
      [N, 'Perdedeki kuru papatya geliyor aklına. Elli dokuz on dört Mart. Bu yılki papatya perdede değil, bir kadının elinde.', 'g4_papatya'],
      [N, 'Odada bir şey eksik gibi geldi. Ne olduğunu bulamadın. Belki de eksik olan Hüsnü Kaptan’ın kendisi.', 'g4_papatya_yok'],
      [N, 'Kapı çalıyor. Baban. Pijamalı, bu sefer ceketsiz. Elinde iki bardak çay. Haluk Bey’in mutfağından.'],
      ['baba', 'Uyuyamadım. Sen de uyuyamazsın diye düşündüm.'],
      [N, 'Divanın kenarına oturuyor. Bir süre konuşmuyor. Çayını üflüyor. Sonra cebinden telefonunu çıkarıyor, sana gösteriyor.'],
      ['baba', 'Abim aradı. Bir saat önce. Açmadım. Sonra mesaj attı.'],
      [N, 'Ekranda Turan Amca’nın mesajı: “Necati, annemin kimliği sende mi? Bayramda bir noter işlemi yapacağız, zeytinlik için. Kimliği yanında getir. Kimseye verme. Önemli.”'],
      [N, 'Baban telefonu kapatıyor. Sana bakıyor. Gözleri yorgun, ama bir şey soruyor.'],
      ['baba', 'Kimlik torpidoda. Annemin kimliği. Ben bayramda abime mi vereyim, sence? Kırk yıl abimin her dediğini yaptım.'],
      [N, 'Babaannenin akşamki mesajı aklında: “O sarmayla savaş biter.” Bu gece bir savaş daha var, pijamalı.', 'g4_babaanne_soz'],
      [N, 'Babaannenin son mesajı aklında: “Bu gece değil.” O Hüsnü’ye söylemedi. Sen babana ne söyleyeceksin?', 'g4_babaanne_kus'],
      [N, 'Bir yanda Nehir: “Kimlik olmadan nikâh yok. Yarın akşama kadar.” Bir yanda Turan Amca: “Kimseye verme. Önemli.” Ortada babanın torpidosu. İçinde plastik bir dosya. Dosyanın içinde babaannenin kimliği. Fotoğrafında gülümsemiyor, çünkü vesikalıkta gülümsemek yasaktı o zamanlar.'],
      [N, 'Ve torpidonun anahtarı babanın anahtarlığında. Şu an babanın pijamasının cebinde.'],
      [N, 'Yarın bayram arifesi. Yarın Kozluca. Yarın akşama kadar bir kimlik, iki talip ve senin vermen gereken bir karar.']],
      gelecek: 'Kozluca yolunda babanla baş başa kalıyorsun; torpido kilitli, anahtar onun cebinde ve sana kırk yıldır sormadığı bir şeyi soruyor.' }
  }
};
