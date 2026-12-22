import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 8: "Emekli Maaşı Günü"
// Kanon: docs/CANTA_KANON.md
// Mekânlar: ev/safak, ev (Sabahat Teyze'nin salonu: Altın Günü Hattı merkezi), apartman/gergin (Füsun Hanım'ın kapısı), ev (mutfakta kurye kız),
//   ofis (Kargoyol, Duru'nun gözünden), sokak (Bayrampaşa), gazino (Altın Saray Düğün Salonu), sokak/gece (salonun önü).
// KARAKTERLER: sabahat, fusun, duru, kuzey, rustem, tayfun, serkan (telefonda), cuneyt (telefonda).
// Okunan önceki bayraklar: rustem_plan_sen / rustem_plan_teyze, hat_kur, nevin_sen, tayfun_rustem / tayfun_kart / tayfun_anne,
//   serkan_kabul / serkan_red / serkan_oyna, delil_kayit, delil_liste, kapi_fusun.
// Bu bölümün bayrakları:
//   hat_kayit / hat_yaris                       hattı nasıl yönetiyorsun
//   kiz_eve / kiz_rustem / kiz_ajan             Füsun Hanım'ın mutfağındaki kurye kız (ajan: 9. bölümde içeriden haber)
//   sabahat_nasihat / sen_cuneyt               Savcı Bey Sabahat Teyze'yi arayınca
//   takim_kuzey / takim_duru / takim_kendi      düğün salonuna ne giyiyorsun (kimin seçimi)

export const cast = {};

export const bolum8 = {
  start: 'h0',
  nodes: {
    h0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 8 · Emekli Maaşı Günü', on: [], lines: [
      [N, 'Perşembe. Ayın on yedisi. Sabah altı. Türkiye’de bir buçuk milyon emeklinin hesabına maaş yatacak. Bankaların önünde kuyruk olacak. Telefonlar çalacak.'],
      [N, 'Telefonunda gece gelen mesajlar. Rüstem’den bir mesaj: “Altın Saray’ın bodrumunu gece izledik. Işık yanıyor. Kimse çıkmadı. Bugün akşam yedide bir düğün var orada. Gerçek bir düğün. Gelin, damat, davul.”'],
      [N, 'Kuzey’den bir mesaj: “Kolum çıktı askıdan. Tek kolla da takım giyilir mi? Setten iki takım aldım. Biri sana. Düğün varsa düğün kıyafeti.”'],
      [N, 'Duru’dan bir mesaj: “Sabahat Teyze’nin salonu sabah sekizde çağrı merkezi oluyor. Kulaklıklarımızı getiriyorum. On iki teyze, on iki kulaklık. Sen de gel. Sen zincirin ucusun.”', 'hat_kur'],
      [N, 'Duru’dan bir mesaj: “Sabahat Teyze’nin salonu sabah sekizde çağrı merkezi oluyor. Kulaklıklarımızı getiriyorum. On iki teyze, on iki kulaklık. Zincir benim fikrimdi, ama sen de gel.”', '!hat_kur'],
      [N, 'Tuşlu telefon masada. Gece çalmadı. Sabah yedide çalıyor. Bir mesaj. Savcı Bey’den bir mesaj: “Günaydın Sabahat Hanım. Bugün maaş günü. Hayırlı olsun.”'],
      [N, 'Aynaya bakıyorsun. Bir hafta önce bir metrobüste bir çanta. Bugün bir düğün salonu. Arada yüz kırk dört teyze.']],
      next: 'h1' },

    h1: { set: 'ev', on: ['sabahat', 'duru', 'fusun'], lines: [
      [N, 'Sabah sekiz. Huzur Apartmanı, üçüncü kat. Sabahat Teyze’nin salonu bir çağrı merkezi. Dantel örtülerin üstünde on iki telefon. Fincanların yanında on iki kulaklık. Kargoyol’un logolu kulaklıkları.'],
      [N, 'Duru duvara bir kâğıt asmış. Bir tablo. El yazısıyla. “Arayan · Saat · Ne dedi · Kaç dakika oyalandı.” En üstte bir başlık: “Altın Günü Hattı · Ortalama Oyalama Süresi.”'],
      [N, 'Teyzeler yerlerinde. Nermin Hanım tülbentli, kulaklığı tülbendin üstünden takmış. Saadet Hanım bastonu dizinde. Neriman ve Nesrin aynı kanepede, aynı anda kulaklık takıyorlar, aynı anda çıkarıyorlar.'],
      [N, 'Füsun Hanım dikiş makinesinin yanında. Lacivert elbisesiyle. Önünde kendi telefonu. Saat on birde kapısına bir kız gelecek. Füsun Hanım telefonuna bakmıyor. Kapıya bakıyor.'],
      ['sabahat', 'Kızlar. Dinleyin. Biri arayıp savcıyım derse kapatmıyoruz. Oyalıyoruz. Fasulye, kanarya, tansiyon. Duru kız öğretti. Ne kadar oyalarsak o kadar az kişiyi arar. Bir saat oyalarsak bir saat başka bir teyze kurtulur.'],
      ['duru', 'Bir de kural. Hiç para yok. Hiç banka yok. Hiç kapı yok. Bir tek ses. Sesiniz sizin silahınız. Siz yetmiş yıllık sesler. Onlar bir haftalık.'],
      [N, 'Telefonlardan biri titriyor. Nevin Hanım. Ankara’dan değil, Kadıköy’den, Moda’dan. Zincire dün akşam eklenmiş. “Lavantalı teyze hazır” diyor hoparlörden. “Bir kargocu çocuk bana tanıttı sizi.”', 'nevin_sen'],
      [N, 'Pencerenin önünde dikiş makinesi açık. Sabahat Teyze bir yandan telefonlara bakıyor, bir yandan bir şey dikiyor. Siyah bir kumaş. Ne olduğunu sormuyorsun. Sabahat Teyze de söylemiyor.'],
      [N, 'Füsun Hanım kurabiye dağıtıyor. Herkese iki. Kendine bir. “Bel” diyor, kimse sormadan.'],
      [N, 'Saat dokuz. Bankalar açılıyor. Emekli maaşları yatıyor. Salonda bir sessizlik. On iki teyze, on iki telefon. Bekliyorlar.']],
      next: 'h1b' },

    h1b: { set: 'ev', on: ['sabahat', 'duru'], tepki: [{ satir: 4, secenekler: [{ t: 'Saadet Teyze efsane!', y: 1, ifade: 'kahkaha', cevap: 'Daha başlamadı bile!' }, { t: '(tabloya yaz)', y: 0 }, { t: 'Çok uzattı bence.', y: -1, cevap: 'Uzun olsun, uzun!' }] }], lines: [
      [N, 'Dokuzu on geçe. İlk telefon. Saadet Hanım’ın. Saadet Hanım bir parmağını kaldırıyor. Salon susuyor. Saadet Hanım hoparlörü açıyor.'],
      [N, 'Bir kadın sesi: “Emniyet Müdürlüğü’nden arıyorum Saadet Hanım. Hesabınız bir soruşturmada...” Saadet Hanım: “Bir dakika kızım, gözlüğüm. Gözlüğümü bulayım. Sonra kulaklığımı. Sonra dişlerimi.”'],
      [N, 'Kadın bekliyor. Saadet Hanım gözlüğünü buluyor. Sonra kaybediyor. Sonra kanepenin altında arıyor. Bastonla. On dakika. Kadın hâlâ bekliyor.'],
      [N, 'Sonra Savcı Bey’e aktarılıyor. Dört nota. Hıçkırık. Saadet Hanım müziği dinlerken başını sallıyor. “Güzel müzik” diyor. “Bunu cenazemde çalsınlar.”'],
      ['sabahat', 'Saadet, savcı geldi. Sıra sende. Torunlarını anlat. Hepsini. Yedi tane. Doğum sırasıyla.'],
      [N, 'Saadet Hanım anlatıyor. Birinci torun. Hukuk okuyor. İkinci torun. Okumuyor. Üçüncü torun. Evlendi, boşandı, yeniden evlendi, aynı kişiyle. Savcı Bey bir şey söylemeye çalışıyor. Saadet Hanım izin vermiyor.'],
      [N, 'Duru duvardaki tabloya yazıyor: “Saadet · 09.10 · Savcı · 34 dakika.” Salonda bir alkış. Sessiz bir alkış. Avuç içleri birbirine değmeden.']],
      next: 'h1c' },

    h1c: { set: 'ev', on: ['sabahat', 'duru', 'fusun'], lines: [
      [N, 'Saat on. Telefonlar çalıyor. Birbiri ardına. Nermin Hanım’ın. Neriman’ın. Nesrin’in. Aynı dakikada. Aynı savcı iki kız kardeşi aynı anda arıyor. Neriman ve Nesrin birbirlerine bakıyor. Aynı anda “fasulye” diyorlar.'],
      [N, 'Telefonun titriyor. Zincirin dışından. Bursa’dan Saadet Hanım’ın kızkardeşi. “Bizi de aradılar. Mudanya’da yirmi teyze oyalıyor. Bir tanesi savcıya türkü söyledi. Savcı kapattı.”'],
      [N, 'Moda’dan Nevin Hanım. “Beni de aradılar. Kanaryamı anlattım. Benim gerçekten kanaryam var. Adı Paşa. Savcı Bey kanaryamın adını sordu. Söyledim. Bir de şarkı söylettim. Kanaryaya.”', 'nevin_sen'],
      [N, 'Duvardaki tablo doluyor. Saatler, isimler, dakikalar. Kırk iki dakika. On dokuz dakika. Bir saat dört dakika. Bir teyze savcıyı bir saat dört dakika bir pilav tarifinde tuttu.'],
      [N, 'Duru tablonun önünde duruyor. Kalemi elinde. Bir şeyi fark ediyor. Sana dönüyor.'],
      ['duru', 'Ortalama oyalama süresi otuz bir dakika. Kargoyol’da ortalama görüşme süresi üç dakika. Burada teyzeler on kat. Bunu Serkan Bey’e göstermek isterdim.'],
      [N, 'Salonun ortasında Sabahat Teyze. Ayakta. Kulaklığı takılı. Kimse onu aramadı. Kasa olarak, ilk arananın onun olması gerekirdi. Kimse aramadı. Beklemek, aranmaktan zor.'],
      [N, 'Tablonun bir de bir sütunu eksik. Duru kalemi sana uzatıyor. “Sen söyle” diyor. “Bu tabloyu nasıl tutalım?”']],
      ipucu: 'Bir salon dolusu teyze bir dolandırıcılık şebekesini oyalıyor. Bu günü nasıl tuttuğun, akşam bir başkomiserin elinde ne olacağını belirler.',
      choices: [
        { t: '“Her çağrının saatini, numarasını, cümlesini yazalım. Rüstem’e bir dosya.”', to: 'h2', set: 'hat_kayit', guven: { rustem: +2 } },
        { t: '“Bir yarışma yapalım. En uzun oyalayana Sabahat Teyze’den bir elbise.”', to: 'h2', set: 'hat_yaris', guven: { sabahat: +1, duru: +1 } }] },

    h2: { set: 'apartman', mood: 'gergin', on: ['fusun', 'sabahat'], lines: [
      [N, 'Duru tabloya iki sütun daha ekliyor: “Numara” ve “Cümle.” Teyzeler her çağrıdan sonra bir kâğıda yazıyor. Saadet Hanım’ın el yazısı titrek ama okunur. Nermin Hanım her cümleyi tırnak içine alıyor.', 'hat_kayit'],
      [N, 'Duru tablonun en üstüne yazıyor: “Ödül: Terzi Sabahat’tan bir elbise.” Salon bir anda canlanıyor. Neriman bir savcıyı on iki dakika daha tutuyor, sırf Nesrin’i geçmek için.', 'hat_yaris'],
      [N, 'Saat on bire beş var. Füsun Hanım kalkıyor. Lacivert elbisesini düzeltiyor. Sabahat Teyze de kalkıyor. Merdivenden iniyorlar. Sen arkalarından.'],
      [N, 'İkinci kat. Füsun Hanım’ın kapısı. Füsun Hanım içeri giriyor. Sabahat Teyze de. Kapı aralık kalıyor. Sen merdivenin dönemecinde, bir basamak yukarıda.'],
      [N, 'Komşu dairede Rüstem’in iki adamı. Kapının bir parmak aralığında bir göz. Kulaklığında Rüstem: “Bu sefer kapıyı biz açacağız. Kimse kahramanlık yapmasın. Kimse.”'],
      [N, 'On bir. Zil çalıyor. Bir kere. Kısa. Kibar.'],
      [N, 'Merdivenin aşağısında genç bir kadın. Yirmi üç, yirmi dört. Mavi bir kargo kıyafeti. Göğsünde “Kargoyol.” Saçları sımsıkı toplanmış. Elinde bir el terminali. Eli titriyor.'],
      [N, 'Füsun Hanım kapıyı açıyor. Tamamen. Kızın yüzüne bakıyor. Kız da ona. Füsun Hanım bir adım geri çekiliyor. Kapıyı kapatmıyor. Daha da açıyor.'],
      ['fusun', 'Gel kızım. Gel içeri. Çay demledim. Kurabiye var. Bel seksen altı yapan kurabiyeler. Gel.']],
      next: 'h2b' },

    h2b: { set: 'ev', on: ['fusun', 'sabahat'], lines: [
      [N, 'Füsun Hanım’ın mutfağı. Yirmi menekşe. Bir masa. Bir demlik. Kurye kız bir sandalyede. El terminalini kucağında tutuyor. Bir kalkan gibi.'],
      [N, 'Sabahat Teyze karşısında. Füsun Hanım çay dolduruyor. Kızın önüne bir fincan, bir kurabiye. Kız kurabiyeye bakıyor. Uzun uzun.'],
      ['sabahat', 'Kaç yaşındasın kızım?'],
      [N, 'Kız cevap vermiyor. Sonra veriyor. “Yirmi üç.” Bir isim de söylüyor. Kendi adını. Sonra korkuyor, söylediğine. Elleri fincanın etrafında.'],
      ['fusun', 'İki yıl önce senin gibi bir çocuk benim kapıma geldi. Kırk bin lira aldı. Ben iki yıl kimseye söylemedim. Utandım. Sen de utanıyorsun şimdi. Biliyorum. Yüzünden belli. Utanç bulaşıcıdır. Ama geçer.'],
      [N, 'Kız ağlamaya başlıyor. Sessizce. Fincanın içine. Sabahat Teyze bir peçete uzatıyor. Dantel değil. Kâğıt. Kız peçeteyi alıyor. Burnunu siliyor. Kurabiyeyi alıyor. Yiyor. Ağlayarak yiyor.'],
      [N, 'Kız konuşuyor. Bir ilan. Günlük nakit. Bir otel odası, üç kız birlikte. Bugün akşam yedide bütün toplananlar Altın Saray’a gidecek. Bodrum kata. Bir düğünün arasından. Kimse kimseye bakmaz bir düğünde.'],
      [N, 'Kızın telefonu çalıyor. Ekranda bir isim. “C. Bey.” Kız telefona bakıyor. Sonra Füsun Hanım’a. Sonra sana, kapının ağzında duran sana.']],
      ipucu: 'Bir kurye kız bir telefona bakıyor. Ona ne söylediğin, bu akşam bir düğün salonunun bodrumunda kimin neyi bileceğini belirler.',
      choices: [
        { t: '“Açma. Evine git. Annen var mı? Annene git.”', to: 'h2c', set: 'kiz_eve', guven: { sabahat: +1, tayfun: +1 } },
        { t: '“Açma. Aşağıda bir başkomiser var. Ona anlat.”', to: 'h2c', set: 'kiz_rustem', guven: { rustem: +1 } },
        { t: '“Aç. ‘Teslim aldım, akşam getiriyorum’ de. Sonra bize yardım et.”', to: 'h2c', set: 'kiz_ajan', guven: { rustem: +2, tayfun: -1 } }] },

    h2c: { set: 'ev', on: ['fusun', 'sabahat', 'rustem'], lines: [
      [N, 'Kız telefonu kapatıyor. Çalmaya devam ediyor. Kapatıyor. Sonra telefonu kapatıyor, tamamen. Siyah ekran. Kalkıyor. Füsun Hanım’a sarılıyor. Bir yabancıya. İki yıl önceki bir yabancının yerine.', 'kiz_eve'],
      [N, 'Füsun Hanım kızı kapıya kadar geçiriyor. Bir poşet kurabiye veriyor. “Annene” diyor. Rüstem’in adamları kapıda bir şey demiyor. Rüstem kulaklıkta bir şey demiyor. Sonra bir şey diyor: “İyi. Bir kişi eksik bu akşam.”', 'kiz_eve'],
      [N, 'Kız telefonu kapatıyor. Merdivenden iniyorsunuz, Füsun Hanım’la. Rüstem karşı dairenin kapısında. Kız Rüstem’e bakıyor. Rüstem ona bir dürüm uzatıyor. “Ye” diyor. “Sonra anlat.”', 'kiz_rustem'],
      [N, 'Kız telefonu açıyor. Sesi titriyor ama tutuyor. “Teslim aldım C. Bey. Akşam getiriyorum.” Hattın öbür ucunda bir şey söyleniyor. Kız “tamam” diyor. Kapatıyor. Elleri titriyor. Füsun Hanım ellerini tutuyor.', 'kiz_ajan'],
      [N, 'Rüstem karşı daireden çıkıyor. Kıza bakıyor. “Akşam yedide” diyor. “Sen getireceksin. Bir zarf. İçinde bizim paralarımız, işaretli. Sen bodruma ineceksin. Biz arkandayız.” Kız başını sallıyor. Bir kere.', 'kiz_ajan'],
      [N, 'Merdivende Sabahat Teyze duruyor. Bir elinde tırabzan, öbüründe kızın boş fincanı. Kurabiye yenmiş. Fincan boş.'],
      [N, 'Yukarıdan, üçüncü kattan, salondan bir alkış sesi geliyor. Avuç içleri birbirine değmeden değil. Gerçek bir alkış. Duru’nun sesi: “Nermin Hanım! Bir saat on dakika! Yeni rekor!”']],
      next: 'h2d' },

    h2d: { set: 'ev', on: ['sabahat', 'duru'], lines: [
      [N, 'Saat iki. Salon. Kırk dokuzuncu çağrı bitmiş. Ellinci çağrı. Bir telefon titriyor. Bu sefer Sabahat Teyze’nin kendi telefonu değil. Tuşlu telefon. O marş.'],
      [N, 'Ekranda: “SAVCI BEY.” Bütün salon susuyor. On iki teyze, on iki kulaklık. Hepsi aynı anda çıkarıyor kulaklıkları.'],
      [N, 'Sabahat Teyze tuşlu telefona bakıyor. Bir hafta. Bir hafta önce bu telefonun arkasına kendi eliyle yazdı: “SAVCI BEY ARARSA AÇ.”'],
      [N, 'Sabahat Teyze telefonu alıyor. Hoparlöre. Dört nota. Hıçkırık. Salon dinliyor. Saadet Hanım başını sallıyor yine. “Cenazemde” diye fısıldıyor.'],
      [N, 'Savcı Bey: “Sabahat Hanım. Bugün bütün arkadaşlarınız beni aradı. Daha doğrusu, ben onları aradım, onlar beni bekletti. Yüz yirmi kere. Bu sizin işiniz, değil mi?”'],
      [N, 'Sabahat Teyze gözlüğünü indiriyor. Salonun ortasında. Dimdik. Yanında Duru. Senin elin cebinde, telefonun kayıtta. Bir an. Kim konuşacak?']],
      ipucu: 'Bir hafta önce bu ses bir kadını korkuttu. Şimdi aynı kadın, aynı salonda, aynı telefonu tutuyor. Kimin konuştuğu, bu sesin bu gece neyi bildiğini belirler.',
      choices: [
        { t: 'Sabahat Teyze konuşsun. Kırk sekiz dakika. Bir dakikası nasihat.', to: 'h2e', set: 'sabahat_nasihat', guven: { sabahat: +2 } },
        { t: 'Telefonu al. Kendi sesinle: “Benimle konuşun Cüneyt Bey.”', to: 'h2e', set: 'sen_cuneyt', guven: { kuzey: +1, rustem: -1 } }] },

    h2e: { set: 'ev', on: ['sabahat', 'duru'], tepki: [{ satir: 0, secenekler: [{ t: 'Söyle teyze!', y: 1, ifade: 'kahkaha', cevap: 'Söylüyorum evladım!' }, { t: '(kaydı kontrol et)', y: 0 }, { t: 'Yeter, kapatın.', y: -1, cevap: 'Daha bir dakikam var.' }] }], lines: [
      ['sabahat', 'Oğlum. Sen bir annenin oğlusun. Annen mor bir hırka örmüş. Ben duydum. Bir hırka örmek iki ay sürer. İki ay bir kadın senin için düğüm attı. Sen de onun gibi kadınların düğümünü çözüyorsun.'],
      [N, 'Hat sessiz. Kibar bir ses bile değil. Sadece bir nefes.', 'sabahat_nasihat'],
      [N, 'Sabahat Teyze devam ediyor. Kırk yıl. Gelinlikler. Kayınvalideler. Bir torun, bir tokat. Dokuz yıllık bir defter. Kırk yedinci dakikada salonda kimse kıpırdamıyor. Kırk sekizinci dakikada Sabahat Teyze bir nefes alıyor.', 'sabahat_nasihat'],
      [N, '“Son bir dakika” diyor Sabahat Teyze. “Nasihat. Bu akşam bir düğüne gidiyorsun. Gelin mutlu olsun. Ona bir şey yapma. Bir gelinin günü bozulursa kırk yıl unutulmaz. Ben bilirim.” Hat kapanıyor. Cüneyt Bey kapattı. Kırk sekiz dakika.', 'sabahat_nasihat'],
      [N, 'Telefonu Sabahat Teyze’nin elinden alıyorsun. “Benimle konuşun Cüneyt Bey.” Bir sessizlik. Sonra bir gülüş. Gerçek bir gülüş, ilk defa. “Sonunda” diyor. “Pencereye üç masa uzak. Ortalaman üç dakika elli. Bu konuşmayı uzatalım mı?”', 'sen_cuneyt'],
      [N, '“Uzatalım” diyorsun. “Bu akşam uzatalım. Gelin hanım, damat bey.” Bir sessizlik. Çok kısa. Hattın öbür ucunda bir şey düşüyor, bir kalem belki. Sonra ses yine kibar: “Bilmediğim bir şeyi biliyorsunuz. Bu hoşuma gitti.” Hat kapanıyor.', 'sen_cuneyt'],
      [N, 'Düğünü biliyorsun. Tayfun söyledi. Cüneyt Bey bunu bilmiyordu. Şimdi biliyor ki sen biliyorsun. Bir adam bunu öğrenince ne yapar? Planını değiştirir mi, yoksa seni bekler mi?', 'sen_cuneyt'],
      [N, 'Salonda bir alkış. Bu sefer gerçek. On iki teyze, bir Duru. Duru tabloya yazıyor: “Sabahat · 14.02 · Savcı · Kapattı.” Altını iki kere çiziyor.']],
      next: 'h3' },
    h3: { set: 'ev', on: ['serkan'], tel: { ad: 'Serkan Bey', tur: 'dm' }, lines: [
      [N, 'Saat üç. Salonun balkonu. Teyzelerin sesinden bir nefes. Telefonunda Serkan Bey’in adı. Bir mesaj.'],
      ['serkan', 'Bugün işe gelmedin. Sözleşme imzalandı. Pazartesi bölge takım liderisin. Tebrikler. C. Bey bir şey sordu. Bu akşam nerede olacağını. Ben bilmiyorum dedim. Bilmiyorum değil mi?', 'serkan_kabul'],
      ['serkan', 'Bugün işe gelmedin. Denetçiler yine geldi. Benim odamda. İki saattir. Bir şey mi söyledin? Söylemedin değil mi? Kızımın kreşi saat beşte kapanıyor. Ben almalıyım.', 'serkan_red'],
      ['serkan', 'Bugün işe gelmedin. Ben de sözleşmeni imzaya gönderdim. Bölge takım lideri. Bugün çok güzel bir gün. C. Bey de memnun. Akşam bir düğüne davetliyim. Sen de gel istersen.', 'serkan_oyna'],
      [N, 'Bir mesaj daha. Duru’dan. Bir fotoğraf. Kargoyol’dan bir arkadaşının attığı. On ikinci kat. Serkan Bey’in cam bölmesi. Kapı açık. İki polis. Serkan Bey ortada, ceketi kolunda, başı önde.', 'delil_kayit'],
      [N, 'Duru’dan bir mesaj: “Az önce. Bilgi güvenliğinden biri polisle geldi. Bir ekran görüntüsü varmış. Biri vermiş. Sen mi?” Altında bir yüz. Gülen değil. Sadece bir yüz.', 'delil_kayit'],
      [N, 'Bir mesaj daha. Duru’dan. “Serkan Bey bugün çok sakin. Kravatını bağlamış. Ütülü. Gülümsüyor. Herkese kurabiye dağıttı. Fıstıklı. Korkunç.”', '!delil_kayit'],
      [N, 'Telefonu cebine koyuyorsun. Salonda teyzeler bir savcıyı daha oyalıyor. Kırk dördüncü çağrı.']],
      next: 'h4' },

    h4: { set: 'sokak', on: ['kuzey', 'tayfun'], lines: [
      [N, 'Öğleden sonra dört. Bayrampaşa. Bir ana cadde, bir pazar yeri, bir tramvay. Kocaman bir tabela: “Altın Saray Düğün Salonu · Kına · Nikâh · Sünnet.” Tabelanın altın harflerinden biri sönük. “Alın Saray.”'],
      [N, 'Kuzey bir otobüs durağında. Kolu askıdan çıkmış, ama hâlâ ona dikkat ediyor. Elinde iki askı, iki takım elbise, naylon kılıflı. Bir de bir poşet.'],
      [N, 'Tayfun Kuzey’in yanında. Kapüşonu indirmiş. Rüstem’in izniyle burada, bir sivil polisin yanında. Ya da Rüstem’in izni olmadan, kendi kararıyla.', 'tayfun_rustem'],
      [N, 'Tayfun Kuzey’in yanında. Kapüşonu indirmiş. Cebinden mavi bir kart sarkıyor. Kendi kartı. Kendi adıyla. Bir saat önce dolum yaptırmış. “Annemi görmeye geldim” diyor. “Sonra sizi.”', 'tayfun_kart'],
      [N, 'Tayfun Kuzey’in yanında. Kapüşonu indirmiş. Elinde bir poğaça poşeti. Annesinin evinden geliyor. “Annem bilmiyor nereye gittiğimi” diyor. “Biliyor. Bir şey demiyor.”', 'tayfun_anne'],
      ['tayfun', 'Salonun arka kapısı şu sokakta. Mutfaktan iner. Bodrumda bir koridor, iki oda. Biri depo. Biri onun. Kasa onun odasında. Bir de bir arka çıkış var, otoparka. Beyaz araba orada durur.'],
      [N, 'Karşıda bir apartman. Üçüncü katta bir balkon. Bir kadın çamaşır asıyor. Ellilerinde. Bir mendil, bir gömlek, bir pijama.'],
      [N, 'Tayfun balkona bakıyor. Bir şey demiyor. Kadın bir an aşağı bakıyor. Sonra çamaşırlarına dönüyor. Tayfun’u görmedi. Ya da gördü ve bir şey demedi.']],
      next: 'h4b' },

    h4b: { set: 'gazino', on: ['kuzey'], lines: [
      [N, 'Altın Saray. İçerisi. Kristal avizeler, kırmızı halılar, yüz masa, her masada bir mum, bir peçete kuğusu. Sahnede bir orkestra ses kontrolü yapıyor. “Bir, iki. Bir, iki. Gelin hanım, damat bey.”'],
      [N, 'O ses. Tuşlu telefondan duyduğun ses kontrolü. Dün gece. Cüneyt Bey’in arkasından.'],
      [N, 'Kuzey bir masanın yanında duruyor. Avizelere bakıyor. Bir ışıkçının gözüyle. “Bu ışıklar korkunç” diyor. “Hepsi sarı. Gelin sararmış görünecek. Bir de şurada bir kör nokta var. Merdivenin başı. Oraya ışık düşmüyor.”'],
      [N, 'Salonun garsonları masaları kuruyor. Biri Kuzey’e bir şey soruyor. Kuzey omuz silkiyor. “Işık” diyor. Garson başını sallıyor. Işıkçıyı kimse durdurmaz.'],
      [N, 'Bir garson bir kasa kadeh taşıyor. Kadehler şıngırdıyor. Mutfak kapısı açılıyor, kapanıyor. İçeriden bir pilav kokusu, bir de kızarmış soğan. Bir aşçı birine bağırıyor: “Etler bodrumdan çıkmadı mı hâlâ?”'],
      [N, 'Bodrumdan. Kuzey sana bakıyor. Bir kaşını kaldırıyor. Bir düğünün eti de bodrumda, bir dolandırıcının kasası da.'],
      [N, 'Sahnenin yanında bir pano. Bu akşamın düğünü. İki isim, bir kalp, bir tarih. Bugün. Saat yedi. Yüz yirmi davetli. Bir gelin, bir damat. Bir de altın takılacak. Takı töreni saat dokuz.'],
      [N, 'Takı töreni. Bir düğün salonunda herkes altın taşır. Bir dolandırıcı için bundan güzel bir saklanma yeri olmaz. Bir kese daha, bir zarf daha, kimse sormaz.'],
      [N, 'Mutfak kapısının yanında aşağı inen bir merdiven. Merdivenin başında bir zincir, zincirde bir levha: “Personel.” Kuzey’in dediği kör nokta. Işık düşmüyor.']],
      next: 'h4c' },

    h4c: { set: 'apartman', on: ['tayfun'], lines: [
      [N, 'Karşıdaki apartmanın kapısı aralık. Tayfun bir an duruyor. Sonra içeri giriyor. Merdivenleri çıkıyor. Sen aşağıda, girişte, kapının yanında bekliyorsun.'],
      [N, 'Üçüncü kat. Bir kapı açılıyor. Bir kadın sesi. Yükselmiyor. Alçalıyor. Bir şey soruyor. Tayfun bir şey söylüyor. Kısa.'],
      [N, 'Bir sessizlik. Uzun. Sonra kadının sesi: “Yemek yedin mi?” Tayfun’un cevabı duyulmuyor. Bir kapı kapanıyor. Yavaşça.'],
      [N, 'Beş dakika sonra Tayfun iniyor. Elinde bir sefer tası. Üç katlı, alüminyum, kapağı bir lastikle bağlı. Yüzü ıslak. Gülüyor.'],
      ['tayfun', 'Annem dolma koymuş. Bodruma ineceğim, bir dolandırıcıyı tutacağım, annem dolma koymuş. Bir de kâğıt. “Akşama gel.” Akşama geleceğim. Bodrumdan sonra.'],
      [N, 'Tayfun sefer tasını Kuzey’in poşetine koyuyor, takım elbiselerin yanına. Kuzey bakıyor. Bir şey demiyor. Poşetin ağzını kapatıyor, dikkatle. Dolma dökülmesin.']],
      next: 'h5' },
    h5: { set: 'sokak', on: ['kuzey', 'duru'], tepki: [{ satir: 3, secenekler: [{ t: 'İkiniz de haklısınız.', y: 1, ifade: 'gulumse', cevap: 'Diplomasi! Plazadan kalma!' }, { t: '(askılara bak)', y: 0 }, { t: 'Ben kendim seçerim.', y: -1, cevap: 'Tabii. Tabii ki.' }] }], lines: [
      [N, 'Akşam altı. Salonun arka sokağında Rüstem’in gri arabası. Yanında bir minibüs, beyaz, üstünde bir çiçekçi logosu. Çiçekçi değil.'],
      [N, 'Duru bir taksiden iniyor. Kulaklığı hâlâ boynunda. Sabahat Teyze’nin salonundan geliyor. “Yüz yirmi bir çağrı” diyor. “Hepsi oyalandı. Hiç kimse para vermedi. Hiç kimse. Yüz yirmi bir.”'],
      [N, 'Kuzey iki askıyı kaldırıyor. Biri lacivert, dar kesim, bir dizi galasından. Biri bordo, kadife, bir düğün sahnesinden. Duru’nun poşetinden bir şey daha çıkıyor. Bir elbise. Ya da bir gömlek. Siyah, sade, Sabahat Teyze’nin makinesinden.'],
      ['kuzey', 'Bir düğüne gidiyoruz. Davetli gibi görünmemiz lazım. Lacivert. Kimse lacivertten şüphelenmez. Bordo dikkat çeker.'],
      ['duru', 'Bordo dikkat çeker ama düğünde herkes dikkat çeker. Asıl dikkat çekmeyen siyah. Sabahat Teyze dikti. Dün gece. “Kimse fark etmesin ama herkes baksın” dedi. İkisi aynı anda nasıl olur bilmiyorum. Ama dikti.'],
      [N, 'İkisi de sana bakıyor. Bir askı, bir askı, bir poşet. Bir de üstündeki, sabahtan beri giydiğin, bir çağrı merkezi temsilcisinin kıyafeti.'],
      [N, 'Rüstem arabanın camını indiriyor. “Ne giyerseniz giyin” diyor. “Yedide içeride olun. Kıyafet değil, zamanlama.”']],
      ipucu: 'Bir düğüne ne giydiğin, o salonda kimin göz ucuyla seni arayacağını belirleyebilir.',
      choices: [
        { t: 'Kuzey’in laciverti. Dar kesim, gala.', to: 'h5b', set: 'takim_kuzey', guven: { kuzey: +1 } },
        { t: 'Sabahat Teyze’nin siyahı. Duru’nun poşetinden.', to: 'h5b', set: 'takim_duru', guven: { duru: +1, sabahat: +1 } },
        { t: 'Kendi kıyafetin. Bir çağrı merkezi temsilcisi düğüne de böyle gider.', to: 'h5b', set: 'takim_kendi', guven: { rustem: +1 } }] },

    h5b: { set: 'sokak', mood: 'gece', on: ['kuzey', 'duru', 'rustem'], son: true, lines: [
      [N, 'Lacivert. Dar. Omuzlar biraz geniş, Kuzey’in ölçüsü. Kuzey kravatını bağlıyor, tek kolla, beceremiyor. Sen bağlıyorsun onunkini. Kuzey nefesini tutuyor. Duru başka yere bakıyor.', 'takim_kuzey'],
      [N, 'Siyah. Sade. Tam oturuyor. Sabahat Teyze ölçünü nereden aldı? Bir kere sarılmıştı merdivende. Bir kere. Terzi eli. Duru seni görünce bir şey demiyor. Sonra diyor: “Herkes bakıyor ama kimse fark etmiyor. Tamam. Anladım.”', 'takim_duru'],
      [N, 'Kendi kıyafetin. Yakanda hâlâ Kargoyol’un kartı. Çıkarıyorsun. Cebine koyuyorsun. Duru güldü mü ağladı mı belli değil. “Çağrı merkezi düğüne gidiyor” diyor. “Bir dizi adı gibi.”', 'takim_kendi'],
      [N, 'Rüstem’in çiçekçi minibüsünün arka kapısı açılıyor. İçeride dört polis, sivil, takım elbiseli, ellerinde birer düğün hediyesi paketi. Biri paketi sallıyor. İçinde bir telsiz şıkırdıyor.'],
      [N, 'Yedi. Salonun önünde davul zurna. Gelin arabası. Kurdeleler. Yüz yirmi davetli bir kapıya sığmaya çalışıyor. Bir çocuk bir balonu kaçırıyor.'],
      [N, 'Kuryeler de geliyor. Birer birer. Davetliler gibi giyinmiş. Ellerinde zarflar, poşetler, birinin elinde bir çiçek buketi. Kimse kimseye bakmıyor. Bir düğünde kimse kimseye bakmaz.'],
      [N, 'Kurye kız da onların arasında. Füsun Hanım’ın kurabiyesini yiyen kız. Elinde bir zarf. Rüstem’in işaretli paraları. Sana bakmıyor. Ama kapıdan girerken bir an duruyor, saçını düzeltiyor. Bir işaret.', 'kiz_ajan'],
      [N, 'Rüstem arabadan iniyor. Ceketinin altında bir yelek. Kulaklığına bir şey fısıldıyor. Sonra sana: “Bodrum. Saat dokuzda takı töreni. Hepsi o saatte toplanacak. Sen salonda olacaksın. Bir davetli gibi.”', 'rustem_plan_teyze'],
      [N, 'Rüstem arabadan iniyor. Sana bir zarf uzatıyor. İşaretli paralar. “Kurye sensin” diyor. “Bodruma ineceksin. Yüzünü biliyor ama kuryenin yüzüne bakmaz o. Bakarsa da, biz arkandayız.”', 'rustem_plan_sen'],
      [N, 'Telefonun titriyor. Kendi telefonun. Bilinmeyen bir numara. Artı kırk dört. Bir mesaj.'],
      [N, 'Cüneyt Bey’den bir mesaj: “Yüz yirmi bir. Tebrikler. Sizin teyzeleriniz bugün beni çok yordu. Gelin sağdaki masada bir yer ayırdım size. Masa on dört. Kart yazdırdım. Adınızla.”']],
      gelecek: 'Masa on dört, takı töreni, bir bodrum merdiveninin kör noktası: Savcı Bey ilk defa kendi sesiyle, yüz yüze konuşacak ve bir düğün salonunda kimin kimi beklemeye aldığı bu gece belli olacak.' }
  }
};
