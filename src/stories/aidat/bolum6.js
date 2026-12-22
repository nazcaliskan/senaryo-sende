import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 6: "İkinci Toplantı"
// Kanon: docs/AIDAT_KANON.md
// Mekânlar: apartman (lobi, gece), ev (senin dairen, gece).
// KARAKTERLER: ferruh, gulseren, burak, ezgi, kaya, lal, remzi, nalan.
// Okunan önceki bayraklar: teklif_kabul / teklif_red / teklif_kayit, remzi_savun / remzi_sus / remzi_burak, burak_savun, delil_fatura,
//   kamera_sakla / kamera_nalan, lal_yakin, kaya_flort, gulseren_rahat / gulseren_kayit, kedi_lal.
// Bu bölümün bayrakları:
//   mik_saksi / mik_yaka / mik_kaya                mikrofonu nereye sakladın
//   burak_kalk / burak_otur / burak_ferruh         Burak suçlanırken
//   mektup_lal / mektup_bekle / mektup_sen         Necdet'in yarım mektubu toplantıda
//   oy_ferruh / oy_lal / oy_sen                    yönetici seçimi
//   gece_kamera / gece_kapi                        dönüşte kapın

export const cast = {};

export const bolum6 = {
  start: 'f0',
  nodes: {
    f0: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 6 · İkinci Toplantı', on: ['kaya'], lines: [
      [N, 'Saat sekiz buçuk. Toplantıya yarım saat var. Lobi boş. Plastik sandalyeler dizilmiş. Masanın üstünde Necdet Bey’in zili. Kimse kaldırmamış. Kimse dokunmamış.'],
      [N, 'Elinde küçük, siyah, düğme büyüklüğünde bir mikrofon. Kablosuz. Bir podcast kaydında konuğun yakasına takılan türden. Telefonuna bağlı, kayıt uygulaması hazır.'],
      [N, 'Plan basit. Ferruh Bey beşinci kattan inecek. Asansör bozuk. Merdivenden. Mermerden. Tık, tık. Gülseren Hanım giriş katından gelecek, kauçuk ucuyla, sessiz. İki ses, aynı merdiven, aynı mermer. Kayıttaki sesle karşılaştıracaksın.'],
      [N, 'Kaya yanında. Bir bardak çay elinde, gözcülük yapıyor. Merdivenin başına bakıyor, biri iner mi diye.'],
      ['kaya', 'Bunu nereye saklayacaksın? Herkes seni izliyor artık. Ferruh Bey kayıt cihazını ceketin cebinden tanırım dedi ya.', 'teklif_kayit'],
      ['kaya', 'Bunu nereye saklayacaksın? Ferruh Bey hâkim. Mahkemede gizli mikrofonları bulan adamlarla otuz yıl çalışmış.', '!teklif_kayit'],
      [N, 'Merdivenin dibinde bir saksı. Yorgun bir kauçuk ağacı. Yaprakları tozlu. Mikrofonu bir yaprağın arkasına sıkıştırırsan merdivenin son beş basamağını en yakından duyar.'],
      [N, 'Ya da yakana takarsın, ceketin altına. Seninle hareket eder. Ama Ferruh Bey sana yakın durursa, görebilir.'],
      [N, 'Ya da Kaya’nın kapı zilindeki kamera. Zaten mikrofonu var. Birinci katın sahanlığını kaydediyor. Ferruh Bey oradan da geçecek. Ama kalitesi düşük, bir kapı zili mikrofonu.']],
      ipucu: 'Mikrofonun yeri, ne kadar temiz bir ses alacağını ve kimin onu fark edeceğini belirler. Temiz ses, sağlam delil demek.',
      choices: [
        { t: 'Saksıya, merdivenin dibine. En temiz ses oradan gelir.', to: 'f0b', set: 'mik_saksi' },
        { t: 'Yakana, ceketin altına. Seninle olsun.', to: 'f0b', set: 'mik_yaka' },
        { t: '“Kaya, kapı zilinin kaydını bu gece bana ver.” Güvenli ama bulanık.', to: 'f0b', set: 'mik_kaya', guven: { kaya: +1 } }] },

    f0b: { set: 'apartman', mood: 'gece', on: ['ferruh', 'gulseren'], lines: [
      [N, 'Mikrofonu saksıdaki yaprağın arkasına sıkıştırıyorsun. Yeşil yaprak, siyah mikrofon, toz. Kimse fark etmez. Telefonda kayıt başlıyor. Ses seviyesi çubukları kıpırdıyor.', 'mik_saksi'],
      [N, 'Mikrofonu yakana, gömleğinin altına takıyorsun. Ceketin düğmesini kapatıyorsun. Telefonda kayıt başlıyor. Kendi kalp atışını duyuyorsun kulaklıkta. Hızlı.', 'mik_yaka'],
      [N, 'Kaya telefonundan kapı zilinin ayarlarını açıyor. “Ses kaydı: yüksek kalite” diyor. “Bunu hiç açmamıştım. Misafirler şarkı söylerken kim dinler?” Bir düğmeye basıyor.', 'mik_kaya'],
      [N, 'Saat dokuza on var. Komşular gelmeye başlıyor. Burak ve Ezgi, yan yana ama birbirine değmeden. Burak’ın gözlerinin altı mosmor. Kaya, şarap şişesiz bu sefer. Lal, siyahlar içinde, dedesinin yeşil defteri koltuğunun altında.'],
      [N, 'Remzi Efendi kapının yanında, çay tepsisiyle. Karakoldan dönmüş. Kasketi yamuk. Kimseye bakmıyor. Çay dağıtıyor. Ellerinde hafif bir titreme.', '!remzi_sus'],
      [N, 'Remzi Efendi yok. Kapının yanındaki çay tepsisinin başında kimse yok. Karakolda. Pazartesi tutuklanabilir. Kimse çay dağıtmıyor. Bu apartmanda ilk defa.', 'remzi_sus'],
      [N, 'Sonra giriş katından Gülseren Hanım. Lobiye doğru yürüyor. Bastonu mermerde. Kauçuk uç. Ses yok. Sadece bir sürtünme, terliklerin hışırtısı. Yetmiş bir yaşında bir kadın hayalet gibi geçiyor.'],
      [N, 'Ve saat tam dokuzda, yukarıdan. Beşinci kat. Bir kapı açılıyor. Kilitleniyor, iki kere tıkırdayarak. Sonra merdivenden aşağı. Tık. Tık. Tık.'],
      [N, 'Ses her katta biraz daha yaklaşıyor. Dördüncü. Üçüncü, senin katın. İkinci. Birinci, Kaya’nın kapı zilinin önü. Son beş basamak. Tık. Tık. Tık. Tık. Tık.'],
      [N, 'Ferruh Bey lobiye giriyor. Takım elbise, papyon, cebinde pipo. Masaya yürüyor. Necdet Bey’in zilini alıyor. Bir kere basıyor. Ding.'],
      ['ferruh', 'Toplantı açılmıştır. Rahmetli Necdet’in anısına bir dakikalık saygı duruşu.']],
      next: 'f1' },

    f1: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'burak', 'ezgi'], lines: [
      [N, 'Bir dakika. Herkes ayakta. Kimse konuşmuyor. Lal’in gözleri kapalı. Gülseren Hanım kedi madalyonunu sıkıyor. Ferruh Bey başını eğmiş, saatine bakıyor. Bir dakikayı saniyesi saniyesine sayıyor.'],
      ['ferruh', 'Teşekkürler. Gündem tek madde. Yeni yönetici. Ama önce bilmeniz gereken bir şey var. Apartmanımızda son bir haftada yaşananlar ortada. Bir ölüm. Bir polis soruşturması. Ve iki komşumuzun, bu apartmanın kaynaklarını kötüye kullandığı ortaya çıktı.'],
      [N, 'Ferruh Bey Burak’a dönüyor. Yavaşça. Bir hâkimin sanığa dönüşü.'],
      ['ferruh', 'Dokuz numara. Sığınakta bir yıl boyunca apartmanın elektriğiyle bir makine çalıştırdınız. Bunun bedeli bütün kat maliklerine fatura edildi. Kapıcımız da buna göz yumdu, karşılığında para aldı.'],
      [N, 'Lobide bir uğultu. Biri “Ayıp!” diyor. Biri “Ben de diyordum fatura niye bu kadar” diyor. Burak yerinde küçülüyor. Ezgi dimdik oturuyor, ama elleri dizinde yumruk.'],
      ['ferruh', 'Ben yönetici olursam, ilk iş bu iki kişi hakkında hukuki süreç başlatacağım. Bir de... Necdet’in ölüm gecesi sığınakta bulunan tek kişinin Burak Bey olduğunu da hatırlatayım. Polis ifadesinde kendisi söylemiş.'],
      [N, 'Lobi donuyor. Herkes Burak’a bakıyor. Burak ağzını açıyor, kapatıyor. Ezgi ayağa kalkıyor. Ferruh Bey eliyle onu oturtuyor. “Söz sizde değil Ezgi Hanım.”'],
      [N, 'Ferruh Bey sığınaktaki ifadeyi biliyor. Burak’ın orada olduğunu. Nereden biliyor? Komiser Nalan bunu kimseye söylemedi. Ferruh Bey’in amirlerin amirlerini tanıdığını söylemişti.'],
      [N, 'Burak sana bakıyor. Yardım istiyor. Sığınakta sen onun yanındaydın. Makinenin fişini çeken, ya da onu tanık gibi dinlenmesini isteyen sendin. Ezgi de sana bakıyor.']],
      ipucu: 'Burak suçlanıyor ve Ferruh Bey bunu herkesin önünde yapıyor. Şimdi kalkmak, bir savaş ilan etmek demek. Oturmak, bir müttefik kaybetmek.',
      choices: [
        { t: 'Ayağa kalk: “Burak o gece sığınaktaydı, evet. Ve orada başka birinin sesini duydu. Bir tık sesi.”', to: 'f1b', set: 'burak_kalk', guven: { nalan: -1 } },
        { t: 'Otur. Bir şey söyleme. Ferruh Bey konuştukça kayıt devam ediyor.', to: 'f1b', set: 'burak_otur' },
        { t: '“Ferruh Bey, bir polis ifadesinin içeriğini nereden biliyorsunuz?”', to: 'f1b', set: 'burak_ferruh', guven: { nalan: +1 } }] },

    f1b: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'burak', 'ezgi'], lines: [
      [N, 'Ayağa kalkıyorsun. Söylüyorsun. Lobi sana dönüyor. “Tık sesi mi?” diye fısıldıyor biri. Ferruh Bey kıpırdamıyor. Ama bastonu yere vuruyor, bir kere. Tık. Herkes o sesi duyuyor. Bir sessizlik.', 'burak_kalk'],
      ['ferruh', 'Tık sesi. Yedi numara, bu apartmanda bir sürü ses var. Kalorifer boruları tıkırdar. Saatler tıkırdar. Ben tıkırdarım, evet, bastonumla. Bir ses bir delil değildir. Otuz bir yıl. Bunu bilirim.', 'burak_kalk'],
      [N, 'Ferruh Bey seni hedef aldı artık. Herkesin önünde. Ama Burak sana bakıyor, ilk defa başını kaldırıyor. Ezgi masanın altından elini tutuyor.', 'burak_kalk'],
      [N, 'Oturuyorsun. Ferruh Bey konuşmaya devam ediyor. Burak hakkında, Remzi hakkında, kat maliklerinin hakları hakkında. Her cümlesi mikrofona gidiyor. Her tık sesi de.', 'burak_otur'],
      [N, 'Burak sana bakıyor. Bir şey bekliyor. Sen gözlerini kaçırıyorsun. Burak başını öne eğiyor. Ezgi sana bakıyor, uzun uzun. Bir şey kırılıyor gözlerinde. Toplantıdan sonra seninle konuşmayacak, belli.', 'burak_otur'],
      [N, 'Soruyu soruyorsun. Lobi susuyor. Ferruh Bey sana dönüyor. Bir saniye. İki. Sonra gülümsüyor.', 'burak_ferruh'],
      ['ferruh', 'Bir hâkim emekli olur, yedi numara. Ama dostları emekli olmaz. Bir komşum polise ifade verdiyse, kat maliki olarak bilmeye hakkım var. Usule uygun.', 'burak_ferruh'],
      [N, 'Ama “usule uygun” değil. Bir polis ifadesi gizlidir. Ezgi bunu biliyor, hukuk bürosunda çalışıyor. Ezgi ayağa kalkıyor, bu sefer kimse oturtamıyor. “Usule aykırı” diyor. “Bunu bir hâkim bilir.” Lobide bir uğultu. Bu sefer Ferruh Bey’e doğru.', 'burak_ferruh'],
      [N, 'Ferruh Bey zile basıyor. Ding. “Adaylık” diyor. “Benden başka aday var mı?”'],
      [N, 'Lobi susuyor. Sonra Lal kıpırdıyor. Koltuğunun altındaki yeşil deftere dokunuyor. Dedesinin yarım mektubu içinde, katlanmış. “Denetim kurulu başkanı...” Lal sana bakıyor. Şimdi mi?']],
      next: 'f2' },

    f2: { set: 'apartman', mood: 'gergin', on: ['lal', 'ferruh'], lines: [
      [N, 'Lal’in elinde mektup. Necdet Bey’in son mektubu. “Sayın komşularım. Yedek akçemizden dört yüz bin lira...” Herkesin önünde okunursa, Ferruh Bey seçilemez belki. Kimse ona oy vermez.'],
      [N, 'Ama Ferruh Bey de bilir o zaman. Her şeyi. Kasadaki kopyaları, damadını, şirketi. Ve bir hâkim, bir şey bildiğinde hızlı hareket eder. Belgeleri yok eder. Avukatını arar. Bodrum’a taşınır.'],
      [N, 'Komiser Nalan’ın mesajı aklında: “Pazartesiden önce somut bir şey.” Mektup bir şey. Ama somut mu? Bir cinayeti ispat ediyor mu?'],
      [N, 'Lal mektubu açmış, gözleri satırlarda. Sesi titriyor. Kararını vermek üzere. Sana bakıyor bir daha.']],
      ipucu: 'Bir mektup bir silah. Şimdi ateşlenirse herkes duyar, Ferruh da. Beklersen, onu doğru anda kullanabilirsin. Ya da kendin tutarsın.',
      choices: [
        { t: 'Başınla onayla. “Oku Lal. Dedenin sesi bu lobide son kez duyulsun.”', to: 'f2b', set: 'mektup_lal', guven: { lal: +1 } },
        { t: 'Elini mektubun üstüne koy, fısılda: “Şimdi değil. Bir hâkim bunu duyarsa her şeyi yok eder.”', to: 'f2b', set: 'mektup_bekle', guven: { nalan: +1 } },
        { t: 'Mektubu Lal’den nazikçe al: “Ben okuyayım. Sen okursan Ferruh Bey sana dava açar. Ben yeniyim, kaybedecek bir şeyim yok.”', to: 'f2b', set: 'mektup_sen', guven: { lal: +1, kaya: +1 } }] },

    f2b: { set: 'apartman', mood: 'gergin', on: ['lal', 'ferruh', 'gulseren'], lines: [
      [N, 'Lal ayağa kalkıyor. Mektubu okuyor. Sesi önce titrek, sonra sağlam. “Yedek akçemizden dört yüz bin lira, 2019’dan bu yana Yükselen Asansör Limited Şirketi’ne ödenmiştir. Asansörümüz bu süre içinde hiç bakım görmemiştir.”', 'mektup_lal'],
      [N, 'Lal son satıra geliyor. “Denetim kurulu başkanı...” Duruyor. Herkes bekliyor. Lal mektubu katlıyor. “Dedem burada bitirmiş” diyor. “Yazamadan öldü.” Bütün lobi Ferruh Bey’e dönüyor.', 'mektup_lal'],
      ['ferruh', 'Yükselen Asansör. Faturalar. Ben denetledim, evet. Bakım yapıldığı söylendi, ben de onayladım. Necdet de onayladı, her ay ödemeyi o yaptı. Sorumluluk ortaktır, kızım. Rahmetli bunu yazmamış.', 'mektup_lal'],
      [N, 'Ama Ferruh Bey’in sesi bir milim değişmiş. Bir milim. Mikrofon bunu duyuyor. Senin kulağın da.', 'mektup_lal'],
      [N, 'Lal’in elini tutuyorsun, mektubun üstünde. Lal bir an direniyor. Sonra mektubu katlayıp deftere geri koyuyor. Oturuyor. Ferruh Bey bunu görüyor. Bir şey görüyor ama ne olduğunu bilmiyor. Bir kâğıt. Bir an.', 'mektup_bekle'],
      [N, 'Lal fısıldıyor: “Haklısın. Ama dedem bunu bir lobide okumak için yazmıştı.” Haklı. İkiniz de haklısınız. Biri bugün için, biri yarın için.', 'mektup_bekle'],
      [N, 'Mektubu alıyorsun. Ayağa kalkıyorsun. Okuyorsun. Sesin bir reklam seslendirmesi gibi net, ölçülü. Her kelime lobinin mermerine çarpıp dönüyor. “Faturalar denetim kurulunca onaylanmıştır.”', 'mektup_sen'],
      [N, 'Ferruh Bey sana bakıyor. Bir hâkimin, bir tanığa bakışı. Tartıyor. Bir sonraki hamleyi düşünüyor. “Yedi numara” diyor sonra, sakin. “Siz bu apartmanda iki haftalık birisiniz. Ama iyi okuyorsunuz. Seslendirme mi yapıyordunuz?”', 'mektup_sen'],
      [N, 'Gülseren Hanım ayağa kalkıyor. Bastonu mermerde, sessiz. “Ben denetim kurulundaydım” diyor. “İki yıl önce istifa ettim. Gözlerim görmüyor dedim. Yalan. Gözlerim görüyordu. O faturaları imzalamak istemedim. Necdet’e söyleyemedim. Korktum.”', 'gulseren_rahat'],
      [N, 'Lobi bir kere daha donuyor. Ferruh Bey Gülseren Hanım’a dönüyor. Yavaşça. Gülseren Hanım dimdik duruyor. Yetmiş bir yaşında, on üç kedisi, bir kauçuk uçlu bastonu ve sonunda bir cesareti olan bir kadın.', 'gulseren_rahat'],
      [N, 'Ferruh Bey zile basıyor. Ding. Sesi ilk defa sert. “Oylama” diyor. “Aday benim. Başka aday var mı?”']],
      next: 'f3' },

    f3: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'lal', 'kaya'], lines: [
      [N, 'Oylama. On iki daire. Necdet Bey’in oyu Lal’de, varis olarak. Remzi Efendi’nin oyu yok, kapıcı kat maliki değil. Kaya’nın oyu teyzesinden vekâleten. Senin oyun yok, kiracısın. Ama ev sahibin Hulusi’ye vekâlet bırakmış, Hulusi de sana devretti telefonda. “Kardeşim, sen ver oyu, nasılsa aynı şey.”'],
      [N, 'Ferruh Bey sayıyor. Kendisi bir. Damadının Kartal’dan gelen vekâleti, üç numara, iki. Birkaç komşu daha, baklavalı söz verilmiş. Beş. Altıya ihtiyacı var. Altı olursa kazanır.'],
      [N, 'Bir aday daha lazım. Lal olabilir. Necdet Bey’in torunu. Ya da biri kendini aday gösterebilir. Bir yeni gelen. Kaybedecek bir şeyi olmayan.'],
      [N, 'Kaya sana bakıyor. Lal sana bakıyor. Ferruh Bey sana bakıyor. Oyun senin elinde. Ya da adaylık senin ağzında.']],
      ipucu: 'Bu oy apartmanın anahtarlarını kime vereceğini belirliyor. Ama aynı zamanda Ferruh Bey’in bir sonraki hamlesini de.',
      choices: [
        { t: 'Ferruh Bey’e oy ver. Bırak kazansın. Yakın dursun, gözünün önünde.', to: 'f3b', set: 'oy_ferruh' },
        { t: '“Lal’i aday gösteriyorum. Necdet Bey’in torunu. Oyum onun.”', to: 'f3b', set: 'oy_lal', guven: { lal: +2 } },
        { t: 'Elini kaldır: “Ben adayım. İki haftalık kiracıyım ama kulağım iyi.”', to: 'f3b', set: 'oy_sen', guven: { kaya: +1 } }] },

    f3b: { set: 'apartman', mood: 'gergin', on: ['ferruh', 'lal', 'gulseren'], lines: [
      [N, 'Elini kaldırıyorsun, Ferruh Bey için. Lal sana dönüyor, gözleri inanmaz. Kaya kaşlarını kaldırıyor. Ferruh Bey sana bakıyor. Bir an. Bir hâkim, bir tanığın neden yalan söylediğini anlamaya çalışıyor.', 'oy_ferruh'],
      [N, 'Altı oy. Ferruh Bey kazanıyor. Zile basıyor. Ding. “Yönetici seçildim” diyor. “Teşekkürler.” Lal masadan kalkıp çıkıyor, merdivenden yukarı, ağlamadan. Ama sana bakmadan.', 'oy_ferruh'],
      [N, 'Kaya yanına eğiliyor, fısıldıyor: “Ne yaptın sen?” Ona fısıldıyorsun: “Yönetici olunca yeşil defteri isteyecek. Sığınağın anahtarlarını teslim alacak. Herkesin önünde. Bir hâkim, bir yönetici gibi hareket ederse, iz bırakır.” Kaya gülümsüyor. Yavaşça.', 'oy_ferruh'],
      [N, 'Lal’i aday gösteriyorsun. Lal şaşırıyor, sonra doğruluyor. Oylama. Gülseren Hanım Lal’e. Burak ve Ezgi Lal’e. Kaya Lal’e. Sen Lal’e. Ferruh Bey beş. Lal beş. İki daire boş.', 'oy_lal'],
      [N, 'Sonra Gülseren Hanım çantasından bir kâğıt çıkarıyor. Altı numaranın sahibi, Almanya’daki yaşlı bir kadın, yıllar önce kapıcıya vekâlet bırakmış, “acil durumlar için”. Remzi Efendi kâğıdı Gülseren Hanım’a emanet etmiş. “Altı numara Lal Hanım’a” diyor Gülseren Hanım. Altıya beş.', 'oy_lal'],
      [N, 'Ferruh Bey kâğıdı inceliyor. Uzun uzun. Bir hâkim, bir belgenin geçerliliğine bakıyor. Sonra bırakıyor. “Geçerli” diyor. Sesi soğuk. Lal yönetici seçiliyor. Zile Lal basıyor. Ding. Dedesinin zili.', 'oy_lal'],
      [N, 'Elini kaldırıyorsun. Lobi kahkahaya boğuluyor. Kaya alkışlıyor. Gülseren Hanım “Ben ona veriyorum!” diye bağırıyor. Burak gülüyor, ilk defa. Ferruh Bey kaşlarını kaldırıyor.', 'oy_sen'],
      [N, 'Oylama. Ferruh Bey beş. Sen beş. Lal sana veriyor. Altı. Ferruh Bey beş. İki haftalık kiracı, emekli hâkimi yeniyor. Lobide bir şaşkınlık, sonra alkış. Sen zile basıyorsun. Ding. Bu sesi bir reklamda kullanmalısın.', 'oy_sen'],
      ['ferruh', 'Tebrik ederim. Yönetici. İki haftalık. Ama yöneticiliğin yükünü bilmezsiniz. Defterler, faturalar, anahtarlar. Bir apartman insanı ezebilir, yedi numara. Merdivenleri bile.', 'oy_sen'],
      [N, 'Toplantı dağılıyor. Ferruh Bey merdivenden çıkıyor. Tık, tık. Saksının önünden geçerken bir an duruyor. Bir yaprağa bakıyor. Sonra devam ediyor.', 'mik_saksi'],
      [N, 'Toplantı dağılıyor. Ferruh Bey merdivenden çıkıyor. Tık, tık. Senin yanından geçerken bir an duruyor, ceketinin yakasına bakıyor. Sonra devam ediyor. Mikrofon kalp atışını kaydediyor. Hızlı.', 'mik_yaka'],
      [N, 'Toplantı dağılıyor. Ferruh Bey merdivenden çıkıyor. Tık, tık. Birinci katta Kaya’nın kapı zilinin önünde duruyor. Kameraya bakıyor. Doğrudan. Bir saniye. Sonra devam ediyor.', 'mik_kaya']],
      next: 'f4' },

    f4: { set: 'apartman', mood: 'gece', on: ['kaya', 'lal'], lines: [
      [N, 'Saat on bir. Lobi boş. Sandalyeler dağınık. Baklava tepsisi yarı boş. Necdet Bey’in zili masada.'],
      [N, 'Mikrofonu saksıdan çıkarıyorsun. Yaprak titriyor. Mikrofon sağlam. Telefonda iki saat on dört dakikalık bir kayıt.', 'mik_saksi'],
      [N, 'Mikrofonu yakandan çıkarıyorsun. Ter içinde. Telefonda iki saat on dört dakikalık bir kayıt. Arka planda sürekli bir ses: senin kalbin.', 'mik_yaka'],
      [N, 'Kaya kapı zilinin kaydını sana gönderiyor. Birinci katın sahanlığı, iki saat. Ses kalitesi bir telefon görüşmesi gibi ama tık sesleri orada.', 'mik_kaya'],
      [N, 'Merdivenden yukarı çıkıyorsunuz. Kaya ve sen. Lal önden gitmiş, ya da hâlâ lobide, dedesinin zilini koltuğunun altına almış.'],
      [N, 'Üçüncü kat. Senin kapın. Kaya bir şey söyleyecek, iyi geceler gibi, ama durup kapıya bakıyor. Kapının kilidinin etrafında çizikler. Yeni. Parlak. Biri kilidi açmaya çalışmış. Bir tornavida, ya da bir tel.'],
      ['kaya', 'Bu sabah yoktu bunlar. Ben geçerken bakmıştım. Toplantıdayken biri gelmiş.'],
      [N, 'Toplantıdayken. Bütün apartman lobideydi. Ferruh Bey de. Burak, Ezgi, Gülseren Hanım, Lal, Kaya, sen. Kim?'],
      [N, 'Kapıyı açıyorsun. Kilit dönüyor, sağlam. Açamamışlar. İçerisi aynı. Koliler, mikrofon standı, ses kabini, bilgisayar masada. Kimse girmemiş.'],
      [N, 'Ama Kaya telefonunu çıkarıyor. Kapı zili kamerası. Toplantı saatleri. Birinci katın sahanlığı. İleri sarıyor. Dokuz buçuk. Dokuz kırk.']],
      ipucu: 'Biri kapını zorladı. Kim olduğunu bulmak bu gece bir şey değiştirebilir, ama bir başka şeyi kaçırmana da sebep olabilir.',
      choices: [
        { t: '“Kaya, kaydı aç. Şimdi bakalım.”', to: 'f4b', set: 'gece_kamera', guven: { kaya: +1 } },
        { t: '“Önce kapıyı fotoğrafla, Komiser’e gönder. Kayda sonra bakarız.”', to: 'f4b', set: 'gece_kapi', guven: { nalan: +1 } }] },

    f4b: { set: 'ev', mood: 'gece', on: ['kaya'], son: true, lines: [
      [N, 'Kaya kaydı oynatıyor. Dokuz kırk iki. Apartmanın ana kapısı açılıyor. Biri giriyor. Genç, otuzlarında, takım elbiseli, jöleli saç. Lobideki toplantının sesini duyuyor, duruyor. Sonra merdivenden yukarı çıkıyor. Hızlı, sessiz.', 'gece_kamera'],
      [N, 'Kameranın önünden geçerken yüzü bir an görünüyor. Kendinden emin, jöleli, otuzlarında. Necdet Bey’in duvarındaki düğün fotoğrafındaki damat. Selim Aksoy.', 'gece_kamera'],
      [N, 'Dokuz elli beş. Selim aşağı iniyor. Elinde bir şey yok. Yüzünde bir sinir. Ana kapıdan çıkıyor. On dakika. Senin kapında, ya da beşinci katta, kayınpederinin dairesinde.', 'gece_kamera'],
      [N, 'Kapının fotoğrafını çekip Komiser’e gönderiyorsun. Cevap bir dakikada geliyor: “Kimseyi içeri alma. Yarın sabah parmak izi ekibi gelir. Kapıyı iki kere kilitle. Bu sefer ciddiyim.”', 'gece_kapi'],
      [N, 'Kaya kaydı sonra açıyor. Dokuz kırk iki. Biri giriyor. Takım elbiseli, otuzlarında. Yüzü kameraya dönmüyor. Merdivenden yukarı. On dakika sonra aşağı. Kim? Bilmiyorsun. Ama Komiser’e de gönderiyorsun.', 'gece_kapi'],
      [N, 'Kaya gidiyor. Kapıyı iki kere kilitliyorsun. Sandalyeyi kapının koluna dayıyorsun. Film gibi. Ama işe yarar.'],
      [N, 'Ses programını açıyorsun. Bu gecenin kaydı. Dalga formu. Bölüm bölüm işaretliyorsun. Saat dokuz: Ferruh Bey merdivenden iniyor. Tık. Tık. Dikenler. Keskin, yüksek, yankılı. Saat sekiz elli: Gülseren Hanım. Hiçbir diken yok. Sadece bir sürtünme, düz bir çizgi.'],
      [N, 'Kapı zili kaydını açıyorsun. Salı gecesi, on biri elli iki. Gece görüşü. Bir figür, bir klasör, bir baston. Ses: tık, tık. Dikenler.'],
      [N, 'İki dosyayı üst üste koyuyorsun. Salı gecesinin dikenleri ve bu gecenin dikenleri. Frekans. Yükselme süresi. Yankı. Mermerden yansıma. Ekranda iki şekil. Neredeyse aynı.'],
      [N, 'Neredeyse. Ama bir ses kurgucusu “neredeyse”yi mahkemeye götüremez. Bir mahkeme “aynı” ister. Aynı merdiven, aynı basamak, aynı baston, aynı mikrofon. Kontrollü bir kayıt. Bir deney.'],
      [N, 'Bastonu ödünç alman lazım. Ferruh Bey’in bastonunu. Bir gece. Merdivende, aynı basamaklarda, kendin yürüyerek.'],
      [N, 'Telefonun titriyor. Komiser Nalan: “Amirim pazartesi Remzi’yi tutuklayacak. Ya da Burak’ı. Hangisi kolaysa. Somut bir şey getir. Pazartesiye üç gün var.”'],
      [N, 'Ve beşinci kattan, gece yarısında, bir koku. Vişne. Pipo. Ferruh Bey balkonda. Uyumuyor. Sen de uyumayacaksın.']],
      gelecek: 'Bir pipo tütünü, bir alibi ve bir uyku ilacı: Ferruh Bey’in o gece uyuduğunu söylediği saatte, Moda’da bir eczane başka bir şey hatırlıyor.' }
  }
};
