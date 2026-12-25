import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 2: "Kapıya Bırakıldı"
// Kanon ve karar omurgası: docs/KURYE_KANON.md.
// Önceki bölümden okunan: k1_saadet_uyar / k1_saadet_gec, k1_dilekce_imza / k1_dilekce_ret.
// Büyük kararlar:
//   k2_savci_polis / k2_savci_cengiz / k2_savci_sus   "Savcı Kemal Bey" telefonu kapanınca
//   k2_anne_dogru / k2_anne_yalan                     annene kayıt dondurmayı söylemek
// Mini oyunlar: b1 süreli karar · g2sohbet annen hastaneden yazıyor (sohbet).

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Saadet Hanım’a telefonundaki mesajın dolandırıcılık olduğunu söyledin. “Bir daha ararlarsa seni ararım” dedi.', 'k1_saadet_uyar'],
    ['Saadet Hanım telefonunu sana uzattı, senin acelen vardı.', 'k1_saadet_gec'],
    ['Cemo’nun dilekçesine imza attın. Aynı gece puanın düştü.', 'k1_dilekce_imza'],
    ['Cemo’nun dilekçesine imza atmadın. Puanın yine de düştü.', 'k1_dilekce_ret'],
    ['Volkan Telegram’dan “avukat evrakı” taşıyor, tanesi bin beş yüz lira.'],
    ['Gece dört onda Saadet Hanım’dan bir not geldi: “SAVCI OLDUĞUNU SÖYLEDİ. KORKTUM.”']],
  gorevler: [
    { id: 'k2_hafta', ad: 'Saadet Hanım’ı yalnız bırakma', alt: 'Biri ona savcı olduğunu söylüyor. Sen kapısına her gün çıkan tek kişisin.',
      adimlar: [{ id: 'kapi', ad: 'Sabah Saadet Hanım’ın kapısına git' }, { id: 'numara', ad: 'Arayan numarayı gör' }, { id: 'anne', ad: 'Annenin anlattığını dinle' }], gerek: 2,
      odul: { not: 'Saadet Hanım’ın kapısındaki zincirlerden birini artık senin için açıyor.' } }],
  nodes: {
    g2soguk: { set: 'ev', soguk: true, mood: 'gece', lines: [
      [N, 'Sabahın dördü. Feriköy’de bir evde, yatağın kenarındaki telefon titriyor; ekranda bilmediğin bir sabit hat var.', 'k1_saadet_uyar'],
      [N, 'Sabahın dördü. Feriköy’de bir evde, yatağın kenarındaki telefonda bir lokantanın sipariş notu açık duruyor.', 'k1_saadet_gec'],
      [N, 'Kurtuluş’ta bir salonda ise bir ev telefonu çalıyor. Kibar bir ses, arkada telsiz cızırtısı: “Hanımefendi, ben Savcı Kemal. Sizi korumak için arıyorum.”'],
      [N, 'Feriköy’deki yatak boşalıyor. Biri montunu giyip merdivenlere koşuyor.']],
      next: 'b0' },

    b0: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 2 · Kapıya Bırakıldı', on: ['saadet'], lines: [
      [N, 'Saat dört yirmi. Seksen iki basamağı nefes nefese çıkıyorsun. Saadet Hanım kapıyı zinciri takılıyken aralıyor, seni görünce zinciri çözüyor.'],
      ['saadet', 'Geldin mi? Geldin. Allah razı olsun. Sesimiz çıkmasın, duvarların kulağı var dedi.', 'k1_saadet_uyar'],
      ['saadet', 'Nazmi Usta mı yolladı seni? O adam hiç uyumaz zaten. Gir, sesimiz çıkmasın.', 'k1_saadet_gec'],
      [N, 'Sabahlığının üstüne hırkasını giymiş. Ev telefonu sehpada, yine çalıyor. Saadet Hanım ahizeyi kaldırıp yanlışlıkla hoparlöre basıyor.']],
      next: 'b1', adim: 'k2_hafta.kapi' },

    b1: { set: 'apartman', mood: 'gece', on: ['saadet'], lines: [
      [N, 'Salona o kibar ses doluyor: “Hanımefendi, telefonu kapatmanızı istemiyoruz. Adınıza bir banka hesabı açılmış, bu hesaptan terör örgütüne para gönderilmiş.”'],
      [N, '“Kimseye söylemeyin. Polisin içinde de onların adamları var. Yeğeninize bile söylemeyin.” Arkada telsiz cızırdıyor, biri “Merkez, merkez” diyor.'],
      [N, 'Saadet Hanım parmağını dudağına götürüyor. Gözleri sana yalvarıyor.']],
      sure: 8,
      ipucu: 'Bu sesi şimdi bölersen kimin korkacağını düşün. Susarsan ne öğreneceğini de.',
      choices: [
        { t: 'Ahizeyi al. “Siz kimsiniz?”', to: 'b1b', set: 'telefon_al', guven: { saadet: -1 } },
        { t: 'Saadet Hanım’a “kapatın” diye işaret et.', to: 'b1b', set: 'telefon_isaret' },
        { t: 'Sessizce dinle, ekrana bak.', to: 'b1b', set: 'telefon_dinle', adim: 'k2_hafta.numara', varsayilan: true }] },

    b1b: { set: 'apartman', mood: 'gece', on: ['saadet'], lines: [
      [N, 'Ahizeyi alıp “Siz kimsiniz?” diyorsun. Bir saniye sessizlik oluyor, sonra hat kapanıyor. Saadet Hanım ahizeyi elinden çekip alıyor.', 'telefon_al'],
      ['saadet', 'Ne yaptın? Şimdi beni de şüpheli sayacaklar!', 'telefon_al'],
      [N, 'Ekranda arayan numara bir saniye görünüp kayboluyor. Sıfır sekiz yüz elliyle başladığını görüyorsun, gerisini göremiyorsun.', 'telefon_al'],
      [N, 'İşaret ediyorsun. Saadet Hanım başını sallayıp “Bir dakika efendim, kapıda biri var” diyor ve telefonu kapatıyor. Ellerinin titrediğini görüyorsun.', 'telefon_isaret'],
      [N, 'Hiç kıpırdamadan dinliyorsun. Ekranda arayan numara görünüyor: sıfır sekiz yüz elli ile başlıyor, son dört hanesi 4417. Numarayı aklına yazıyorsun.', 'telefon_dinle'],
      [N, 'Savcı “Pazartesi bankaya gideceksiniz. Banka memurlarına da güvenmeyin” diyor ve kapatıyor.', 'telefon_dinle'],
      [N, 'Kapanmadan önce arkadaki telsiz bir saniye susuyor ve bir metrobüs anonsu duyuluyor. Savcılık binasında metrobüs anonsu olmaz.', 'telefon_dinle'],
      [N, 'Salonda sadece Pamuk’un tırnaklarının halıda çıkardığı ses kalıyor. Saadet Hanım koltuğa oturup ellerini dizlerine bastırıyor.'],
      ['saadet', 'Sen ne biliyorsun ki yavrum? Adam savcı. Telsizi var, sicili var. Neden yalan söylesin?']],
      next: 'g2kanit' },

    g2kanit: { set: 'apartman', mood: 'gece', on: ['saadet'], lines: [
      [N, 'Saadet Hanım gözlüğünü takıp bekliyor. Bir öğretmen gibi; kanıt istiyor.']],
      ipucu: 'Bir öğretmeni ancak somut bir şeyle ikna edersin. Bir yazı, bir numara.',
      oyun: { tur: 'kanit', kim: 'saadet', soru: 'Saadet Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'sms', delil: 'sms', sonuc: 'dogru', tepki: 'Saadet Hanım mesajdaki iki yazım hatasını parmağıyla gösteriyor. “Devlet ‘hesabınız’ı yanlış yazmaz” diyor, sesi yavaşlıyor.' },
        { id: 'numara', ad: 'Arayan numara', t: 'Ekranda sıfır sekiz yüz elli ile başlayan bir numara.', sonuc: 'dogru', tepki: 'Saadet Hanım numaraya uzun uzun bakıyor. “Savcılık sekiz yüz elliden mi arar?” diye soruyor, kendine.' },
        { id: 'tuba', ad: 'Tuba’nın annesi', t: 'Geçen ay aynı mesaj, üç bin lira.', sonuc: 'yanlis', tepki: 'Saadet Hanım başını sallıyor. “O kızın annesi her şeye inanır” diyor. “Ben inanmam.”' }] },
      choices: [
        { t: 'Saadet Hanım’ın içine kurt düştü.', to: 'b1c', sonuc: 'dogru', set: 'g2_kurt' },
        { t: 'Saadet Hanım ikna olmadı.', to: 'b1c', set: 'g2_kurt_yok' }] },

    b1c: { set: 'apartman', mood: 'gece', on: ['saadet'], lines: [
      [N, 'Saadet Hanım bir süre susuyor. Gözlüğünü çıkarıp hırkasının ucuyla siliyor, sonra yeniden takıyor.', 'g2_kurt'],
      [N, 'Saadet Hanım gözlüğünü çıkarıp sehpaya bırakıyor. “Gençler her şeyden şüphelenir” diyor.', 'g2_kurt_yok'],
      ['saadet', 'Yavrum, ne olur kimseye söyleme. Bunlar devlet. Başıma bir iş gelirse de kimse duymasın.'],
      ['saadet', 'Bir hafta idare et. Bir hafta sonra her şey düzelecekmiş.'],
      [N, 'Pencereden sabahın ilk ışığı giriyor. Saadet Hanım’ın gözlerinin altı mor; bütün gece uyumamış.']],
      ipucu: 'Saadet Hanım senden bir söz istiyor. O sözü tutmak da bozmak da bir yerden geri dönecek.',
      choices: [
        { t: 'Kapının önüne çık, 155’i ara. “Bir yaşlı kadını dolandırmaya çalışıyorlar.”', to: 'b2', set: 'k2_savci_polis', guven: { saadet: -1 },
          buyuk: 'Polis Saadet Hanım’ın adını bir dosyaya yazdı. Saadet Hanım da senin adını.' },
        { t: 'Takvimdeki numaradan yeğeni Cengiz’i ara.', to: 'b2', set: 'k2_savci_cengiz',
          buyuk: 'Cengiz’e haber verdin. Ankara’dan biri artık bu kapıyı düşünüyor.' },
        { t: '“Söz Saadet Hanım. Kimseye söylemeyeceğim. Ama her gün geleceğim.”', to: 'b2', set: 'k2_savci_sus', guven: { saadet: +1 },
          buyuk: 'Saadet Hanım sana bir sır verdi. Sırrı tuttukça sana her şeyi anlatacak.' }] },

    b2: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Merdiven boşluğunda fısıltıyla polise anlatıyorsun. Memur adresi alıyor, “Ekip yönlendiriyoruz” diyor. Kapıyı açtığında Saadet Hanım her şeyi duymuş.', 'k2_savci_polis'],
      ['saadet', 'Sana güvenmiştim. Gelsinler bakalım, ben bir şey bilmiyorum.', 'k2_savci_polis'],
      [N, 'Takvimin kenarındaki numarayı arıyorsun. Cengiz uykulu bir sesle açıyor, dinliyor, uzun uzun esniyor.', 'k2_savci_cengiz'],
      [N, 'Cengiz “Halam biraz abartır, ama ben öğlen bir arayayım” diyor. Saadet Hanım konuşmanın yarısını duyup başını iki yana sallıyor, sonra yine de “Cengiz mi?” diye soruyor. Sesi biraz yumuşuyor.', 'k2_savci_cengiz'],
      [N, 'Saadet Hanım elini avucuna alıp sıkıyor. Elleri buz gibi.', 'k2_savci_sus'],
      ['saadet', 'Rauf da böyleydi. Söz verdi mi, tutardı. Hadi git, işine geç kalma.', 'k2_savci_sus'],
      [N, 'Saadet Hanım mutfağa gidip iki fincan çay koyuyor. Kendi fincanına üç şeker atıyor, sonra bir tane daha. Elleri hâlâ titriyor.'],
      ['saadet', 'Kırk yıl öğretmenlik yaptım. Çocuklara “Korkunca konuşun” derdim. Şimdi bak, ben susuyorum.'],
      [N, 'Kapıdan çıkarken Saadet Hanım sana yine bir zarf veriyor. Bu sefer içinde yirmi lira var, üstünde “Merci” yazıyor. Zarfı cebine koyuyorsun; harcamayacağını biliyorsun.'],
      [N, 'Merdivenden inerken telefonun titriyor. Uygulama sabah vardiyasının başladığını haber veriyor: “Günaydın şampiyon!”']],
      next: 'b3' },

    b3: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      [N, 'Öğlen Lezzet Durağı tıklım tıklım. Bulaşıkçı Hamza kolları sıvalı, buharın içinde kayboluyor. Nazmi Usta seni görünce kepçeyi bırakıyor.'],
      [N, 'Saat dokuzda Saadet Hanım’ın kapısına iki polis gelmiş. Saadet Hanım “Yanlış anlaşılma, torunum şaka yaptı” deyip kapıyı kapatmış. Haberi Tuba bigudili komşu teyzeden almış.', 'k2_savci_polis'],
      [N, 'Cengiz öğlen halasını aramış, beş dakika konuşmuşlar. Saadet Hanım lokantaya telefon açıp “Yeğenim aradı, beni sen mi ispiyonladın?” diye sormuş. Sonra da “İyi ettin” demiş.', 'k2_savci_cengiz'],
      [N, 'Saadet Hanım her zamanki siparişini vermiş. Notuna bu sefer küçük harflerle yazmış: “Bugün de sen gel.”', 'k2_savci_sus'],
      ['nazmi', 'Hoca’nın derdi ne aslanım? Sabah dörtte sipariş sistemine yazmış. Ben otuz yıldır bu kadının kapısına çorba yolluyorum.'],
      ['tuba', 'Benim annemi de aramışlardı geçen ay. Kart şifresini sordular, verdi. Üç bin lira gitti. Hâlâ kimseye söylemiyor, utanıyor.'],
      [N, 'Nazmi Usta sana bakıyor. Saadet Hanım’ın sırrını burada anlatırsan, akşama kadar bütün Kurtuluş duyar.']],
      ipucu: 'Nazmi Usta mahalledir. Ona söylediğin her şeyi mahalle de bilir, mahalle de korur.',
      choices: [
        { t: 'Her şeyi anlat. “Usta, ona savcıyım diyen biri var.”', to: 'b3b', set: 'nazmiye_soyle', guven: { cemo: +1 } },
        { t: '“Bir şey yok usta, yaşlılık. Korkmuş.”', to: 'b3b', set: 'nazmiye_sakla', guven: { saadet: +1 } },
        { t: '“Tuba, annenin aldığı mesaj neydi tam olarak?”', to: 'b3b', set: 'tuba_ogren' }] },

    b3b: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      [N, 'Nazmi Usta dinledikçe kepçenin sapını daha sıkı kavrıyor. Sonunda kepçeyi tencereye bir kere vuruyor. Bu, onun “tamam” demesi.', 'nazmiye_soyle'],
      ['nazmi', 'Ben bu kadının çorbasına on yıldır limon koyuyorum. Kimse onu korkutamaz. Mahalleye söylerim, gözümüz üstünde olur.', 'nazmiye_soyle'],
      ['nazmi', 'Yaşlılık zor iş aslanım. Ama yalnızlık daha zor. Sen yine de gözünü ayırma.', 'nazmiye_sakla'],
      ['tuba', 'Önce e-Devlet mesajı geldi. Sonra biri aradı, “Bankadan arıyoruz” dedi. Annem sesinden polis sandı. Bu adamlar kibar konuşuyor, mesele bu.', 'tuba_ogren'],
      ['tuba', 'Bir de Volkan geçen hafta Bomonti’de yaşlı bir adamdan zarf alıp plakasız bir arabaya vermiş. Komşum gördü.', 'tuba_ogren'],
      [N, 'Nazmi Usta bir kâse çorba daha koyup önüne itiyor. “Ye de git” diyor. “Aç kuryeden iyilik çıkmaz.”'],
      [N, 'Paketini alıp çıkarken Tuba arkandan sesleniyor: “Bugün ay akrepte, yalanlar ortaya çıkar!” Nazmi Usta da “Kız, sus!” diye bağırıyor.']],
      next: 'b3x' },

    b3x: { set: 'sokak', on: ['tuba'], lines: [
      [N, 'Lokantanın önünde Fıstık’a biniyorsun. Marşa basıyorsun; motor bir öksürüyor, sonra susuyor.'],
      [N, 'Bir daha basıyorsun, hiç ses yok. Çantadaki çorba soğuyor, uygulamada teslim süresi kırmızıya dönmek üzere.'],
      ['tuba', 'Ay, Fıstık da mı akrep? Bugün herkes inat ediyor.'],
      [N, 'Bulaşıkçı Hamza önlüğüyle kapıya çıkıyor, kollarını sıvayıp sana itme işareti yapıyor.']],
      ipucu: 'Motorun derdi büyük olmayabilir. Ama kimden yardım istediğin akşamı değiştirir.',
      choices: [
        { t: 'Hamza’yla Fıstık’ı yokuş aşağı it, ikinci viteste bırak.', to: 'b3y', set: 'fistik_it' },
        { t: 'Cemo’ya sesli mesaj at: “Abi, Fıstık ölüyor.”', to: 'b3y', set: 'fistik_cemo', guven: { cemo: +1 } },
        { t: 'Siparişi yaya götür. Adres iki sokak ötede.', to: 'b3y', set: 'fistik_yaya', guven: { puan: -1 } }] },

    b3y: { set: 'sokak', on: ['tuba'], lines: [
      [N, 'Hamza arkadan itiyor, sen debriyajı bırakıyorsun. Fıstık yokuşun ortasında hırlayarak uyanıyor. Dönüp baktığında Hamza iki kolunu birden kaldırmış, Tuba onu videoya çekiyor.', 'fistik_it'],
      [N, 'Cemo’nun cevabı otuz saniyede geliyor: “Kardeşimmm, koltuğun altını aç. Akünün kablosu gevşemiştir, Fıstık hep yapar.” Kabloyu parmağınla bastırıyorsun, Fıstık ilk marşta çalışıyor.', 'fistik_cemo'],
      [N, 'Çorbayı koltuğunun altına alıp yürüyorsun. Müşteri kapıda saatine bakıyor; iki dakika geç kaldın, bir yıldız eksik.', 'fistik_yaya'],
      [N, 'Döndüğünde Fıstık’ın koltuğunu kaldırıyorsun. Akünün kablosu yerinden çıkmış, sallanıyor. Parmağınla bastırınca motor çalışıyor.', 'fistik_yaya'],
      [N, 'Akşama kadar her ışıkta Fıstık’ı rölantide tutuyorsun. Kapatmaya korkuyorsun.', 'fistik_it']],
      next: 'g2sohbet' },

    g2sohbet: { set: 'sokak', lines: [
      [N, 'Öğleden sonra iki teslimat arasında telefon titriyor. Annen hastaneden yazıyor; gece nöbetinden sonra gündüze de kalmış.']],
      ipucu: 'Annen her gün böyle hikâyeler görüyor. Ne kadar dinlersen o kadar anlatır.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Annen yazıyor.', akis: [
        ['anne', 'yavrum yemek yedin mi'],
        ['anne', 'acile seksen yaşında bir teyze geldi. telefonda “oğlunuz kaza yaptı, para lazım” demişler'],
        ['anne', 'altınlarını bozdurup kapıya gelen birine vermiş. oğlu evdeymiş, hiçbir şeyi yokmuş'],
        { secenek: [
          { t: 'Anne, bizim mahallede de biri var. Saadet Hanım.', y: 1, sonuc: 'iyi', cevap: [['anne', 'kim arıyor onu, ne diyorlar'], ['anne', 'utandırma kadını. ama susma da. susarsan onlar kazanır']] },
          { t: 'Kötü olmuş. İnsanlar çok saf.', y: 0, cevap: [['anne', 'saf değil yavrum, yalnız. ikisi aynı şey değil']] },
          { t: 'Anne, şu an yoldayım, sonra yazarım.', y: -1, sonuc: 'kotu', cevap: [['anne', 'tamam. kaskını tak']] }] },
        ['anne', 'akşam erken gelirim. konuşalım biraz'] ] },
      choices: [
        { t: 'Annen ne dediyse kulağına küpe ettin.', to: 'b3c', sonuc: 'iyi', set: 'g2_anne_iyi', guven: { anne: +1 }, adim: 'k2_hafta.anne' },
        { t: 'Annenle kısa yazıştın.', to: 'b3c', set: 'g2_anne_kisa' }] },

    b3c: { set: 'apartman', lines: [
      [N, 'Sıradaki sipariş Bomonti’de, ikinci katta bir eve. Müşteri notu uzun: “Zili çalmayın. Kapıyı çalmayın. Mesaj atmayın. Bebek uyuyor. Kapının önüne bırakın ama bırakmayın, kedi var.”'],
      [N, 'Kapının önünde gerçekten bir kedi oturuyor. Turuncu, şişman, gözü poşette.'],
      [N, 'Kapının ardından bir ninni sesi geliyor, sonra kesiliyor. Bir yetişkin fısıltıyla “Uyudu” diyor.'],
      [N, 'Kedi bir adım yaklaşıyor. Uygulama titremeye başlıyor; telefonu sessize almayı unuttun.']],
      ipucu: 'Bu kapıda yapacağın hiçbir şey doğru değil. Sadece biri daha az yanlış.',
      choices: [
        { t: 'Poşeti kapının üstündeki elektrik panosuna koy, fotoğrafını çek, git.', to: 'b3d', set: 'bebek_pano' },
        { t: 'Kapının dibine otur, kediyle birlikte bekle.', to: 'b3d', set: 'bebek_bekle', guven: { puan: -1 } },
        { t: 'Kapının altından bir not kaydır: “Pano. Kedi aşağıda.”', to: 'b3d', set: 'bebek_not' }] },

    b3d: { set: 'sokak', lines: [
      [N, 'Poşeti panonun üstüne yerleştirip fotoğrafını çekiyorsun. Kedi arkandan miyavlıyor. Merdivenlerin başında telefonun yine titriyor, bu sefer sesi kısık.', 'bebek_pano'],
      [N, 'On iki dakika kapının dibinde oturuyorsun. Kedi kucağına çıkıyor. Sonunda kapı aralanıyor, uykusuz bir baba poşeti alıp başparmağını kaldırıyor. Hiçbir şey demiyor.', 'bebek_bekle'],
      [N, 'Notu kapının altından itiyorsun. İçeriden kâğıdın hışırtısı geliyor, sonra küçük bir kıkırtı. Bir kalem sesi. Not geri geliyor: “Teşekkürler. Kedi bizim değil.”', 'bebek_not'],
      [N, 'Yine de bir saat sonra uygulamaya düşen bildirim aynı: müşteri “teslim edilmedi” işaretlemiş. Belki bebek uyurken biri telefona yanlış dokundu.', '!bebek_bekle'],
      [N, 'Bir saat sonra uygulamaya düşen bildirim seni şaşırtmıyor: “Kurye bekletti.” Bebek uyusun diye beklediğin on iki dakika sistemde gecikme sayılmış.', 'bebek_bekle']],
      next: 'b3e' },

    b3e: { set: 'apartman', lines: [
      [N, 'Akşamüstü Kurtuluş’tan geçerken Saadet Hanım’ın sokağına sapıyorsun. Sipariş yok; sadece camında ışık var mı, ona bakacaksın.'],
      [N, 'Apartmanın kapısında takım elbiseli genç bir adam duruyor. Telefonuyla zillerin üstündeki isimleri tek tek çekiyor.'],
      [N, 'Seni görünce telefonu indiriyor. “Kardeşim, dördüncü kattaki öğretmen hanım hâlâ burada mı oturuyor?” diyor. “Avukatıyım, evrak getirdim.”'],
      [N, 'Elinde evrak yok. Ayakkabıları yeni, ama çamurlu.']],
      ipucu: 'Bu adamın kim olduğunu bugün öğrenemezsin. Ama seni ne kadar hatırlayacağını seçebilirsin.',
      choices: [
        { t: 'Telefonunu kaldır, adamın fotoğrafını çek.', to: 'b3f', set: 'adam_foto' },
        { t: '“Taşındı abi. Geçen ay.”', to: 'b3f', set: 'adam_yalan' },
        { t: 'Bir şey deme. Adam gidince peşine takıl.', to: 'b3f', set: 'adam_takip' }] },

    b3f: { set: 'sokak', lines: [
      [N, 'Flaş patlıyor. Adam elini yüzüne kaldırıyor, ama geç kalıyor. “Sen kimsin lan?” diye söylenip köşeye doğru hızlı hızlı yürüyor.', 'adam_foto'],
      [N, 'Adam bir süre sana bakıyor. “Taşınmış ha” diyor, telefonuna bir şey yazıp gidiyor. Sana inanmadığını yürüyüşünden anlıyorsun.', 'adam_yalan'],
      [N, 'Adam köşeyi dönüp gri bir arabaya biniyor. Arkasından Ergenekon’a kadar iniyorsun. Araba mezarlığın yanında duruyor; sen durmadan geçip gidiyorsun, plakanın ilk harflerini aklına yazıyorsun.', 'adam_takip'],
      [N, 'Dördüncü katın camında ışık yanıyor. Saadet Hanım’ın gölgesi perdenin arkasında bir gidip bir geliyor.']],
      next: 'b4' },

    b4: { set: 'sokak', lines: [
      [N, 'Akşamüstü Ergenekon’da bir ışıkta duruyorsun. Uygulama yeni bir bildirim atıyor: puanın 4,74, hesabına da kırk lira ceza kesilmiş. Bebeğin uyuduğu evin siparişi yüzünden.'],
      [N, 'Aynı anda bir e-posta: “Sayın iş ortağımız, pazartesi saat onda Maslak ofisimizde görüşmek istiyoruz. Aile olarak sizi dinlemek istiyoruz. Burak Yılmaz.”'],
      [N, 'Dilekçedeki imzanın üzerinden bir gün bile geçmedi. Kâğıt plazaya senden hızlı ulaşmış.', 'k1_dilekce_imza'],
      [N, 'Dilekçeye imza atmadın, ama çağrılanlar listesinde yine de varsın. Belki onlar da senin hangi tarafta olduğunu merak ediyor.', 'k1_dilekce_ret'],
      [N, 'Kuryeler grubunda Cemo bir liste paylaşıyor: pazartesi Maslak’a çağrılan on bir kişi. Adın sekizinci sırada.'],
      [N, 'Eve dönerken mutfağın ışığının yandığını görüyorsun. Annen erken gelmiş.']],
      next: 'b5' },

    b5: { set: 'ev', on: ['anne'], lines: [
      [N, 'Annen mutfak masasında uyuyakalmış. Önünde babanın kredi dosyası açık, kenarlarına kurşun kalemle rakamlar yazılmış. Çayı soğumuş.'],
      [N, 'Dosyanın üstünde üniversitenin logolu bir zarf duruyor. Açılmamış. Üstünde senin adın var.'],
      [N, 'Babanın hırkasını koltuktan alıp annenin omzuna örtüyorsun. Annen gözlerini açıyor.'],
      ['anne', 'Geldin mi? Okuldan bir mektup gelmiş, açmadım. Senin adına.'],
      ['anne', 'Pazartesi akşam beraber yemek yiyelim, sana anlatacaklarım var. Ama önce sen söyle. Bir şey mi oldu?'],
      [N, 'Zarfın içinde ne yazdığını biliyorsun: kayıt dondurma onayı. Dört ay gecikmeyle gelmiş.']],
      ipucu: 'Bu zarf bugün açılmasa da bir gün açılacak. Kimin elinde açılacağı senin kararın.',
      choices: [
        { t: 'Zarfı aç, annenin önüne koy. “Kaydımı dondurdum anne. Dört ay oldu.”', to: 'b5b', set: 'k2_anne_dogru', guven: { anne: +1 },
          buyuk: 'Annen artık biliyor. Bundan sonra yalanı ikiniz birden taşımayacaksınız.' },
        { t: 'Zarfı al. “Harç kâğıdı anne, ben hallederim.”', to: 'b5b', set: 'k2_anne_yalan', guven: { anne: -1 },
          buyuk: 'Zarf senin cebinde. Annen bir gün başka bir masada öğrenecek.' }] },

    b5b: { set: 'ev', on: ['anne'], lines: [
      [N, 'Annen kâğıdı iki kere okuyor. Gözlüğünü çıkarıp masaya bırakıyor ve bir süre pencereye bakıyor.', 'k2_anne_dogru'],
      ['anne', 'Babanın kredisi için, değil mi? Benim belim için, harç için.', 'k2_anne_dogru'],
      ['anne', 'Kızmıyorum. Ama bir daha benden bir şey saklama. İkimiz bu evde başka başka yalanlarla yaşayamayız.', 'k2_anne_dogru'],
      [N, 'Annen zarfı uzatıyor, sen alıp cebine koyuyorsun. Annen dosyayı kapatırken bir rakamın üstünü çiziyor.', 'k2_anne_yalan'],
      ['anne', 'Harç mı? Yine mi? Neyse, hallet. Babanın istediği tek şey senin o okulu bitirmendi.', 'k2_anne_yalan'],
      [N, 'Annen bir süre susuyor, sonra kalkıp çaydanlığı ocağa koyuyor. Sırtı sana dönük, “Ben de sana bir şey söyleyeceğim” diyor. “Pazartesi.”', 'k2_anne_dogru'],
      [N, 'Annen başını dosyaya eğiyor. Senin yalanını hiç sorgulamadan bir rakamın daha üstünü çiziyor.', 'k2_anne_yalan'],
      [N, 'Annen yatmaya giderken mutfağın ışığını söndürmeyi unutuyor. Sen de söndürmüyorsun. Cuma gecesi, saat on bir.'],
      [N, 'Telefonda üç mesaj var. Mert: “Bu gece çatıda yağmur sesi kaydediyorum. Mercimek getiren olursa kapı açık.” Selin: “Sokak kedisi sabaha çıktı. Ad koyacak biri lazım.” Volkan: “Gece primi var, yağmur bonusu. Gel beraber çıkalım, iki yüzü görürsün.”']],
      ipucu: 'Cuma gecesi kime gidersen, o da senin kapını bir gün çalar.',
      choices: [
        { t: 'Cihangir. Yedinci kat.', to: 'b6', set: 'cuma_mert', guven: { mert: +1 } },
        { t: 'Feriköy. Gece kliniği.', to: 'b6', set: 'cuma_selin', guven: { selin: +1 } },
        { t: 'Volkan’la gece primine çık.', to: 'b6', set: 'cuma_prim', guven: { puan: +1 } }] },

    b6: { set: 'apartman', mood: 'gece', on: ['mert?cuma_mert', 'selin?cuma_selin', 'volkan?cuma_prim'], lines: [
      [N, 'Yedi katı çıkıp kapıyı çalmadan Mert açıyor. “Merdivende saydım, seksen dokuzuncu basamakta yavaşladın” diyor. Çatıya çıkıyorsunuz.', 'cuma_mert'],
      [N, 'Mert mikrofonu bir kovanın içine koymuş, yağmur kovaya damladıkça kulaklığından sana dinletiyor. Aşağıda bir vapur düdüğü, bir ambulans, uzakta bir kurye motoru.', 'cuma_mert'],
      ['mert', 'Şehir hiç susmuyor. Ben de sustuğu bir an yakalamaya çalışıyorum. Bir kere bile olmadı.', 'cuma_mert'],
      [N, 'Mercimeği iki kaşıkla paylaşıyorsunuz. Mert limonu sıkarken kulaklığın bir tekini sana uzatıyor; içinde senin motorunun öksürüğü var, perşembe gecesinden.', 'cuma_mert'],
      [N, 'Kliniğin camında yine o kelime var: “Gerçekten.” Selin seni kafeslerin olduğu odaya götürüyor. Kuyruğu yarım kedi ayağa kalkmış, mamasını yiyor.', 'cuma_selin'],
      ['selin', 'Doktorlar sabaha çıkmaz demişti. Ben de doktorum, onlara inat ettim. Şimdi ad lazım.', 'cuma_selin'],
      [N, 'Selin serumu kontrol ederken bir yandan simidini yiyor. Kahve makinesi köşede hırıldıyor; Selin ona bir tekme atıyor, makine susuyor.', 'cuma_selin'],
      [N, 'Volkan’la Şişli’den Beşiktaş’a, oradan Ortaköy’e iniyorsunuz. Yağmur başlıyor. Volkan kırmızı ışıkları senden çok daha cesur yorumluyor.', 'cuma_prim'],
      ['volkan', 'Bak, bu hafta Esra’ya bebek arabası alacağım. Sen de iki yüzü gör, kimse sana ders vermesin.', 'cuma_prim'],
      [N, 'Bir benzinlikte mola veriyorsunuz. Volkan telefonunda bir Telegram bildirimine bakıp ekranı hemen kapatıyor. Kanalın adı bir saniye görünüyor: “VIP Özel Teslimat.”', 'cuma_prim'],
      [N, 'Saat gece yarısını geçiyor. Bir şey söylemenin tam sırası.']],
      ipucu: 'Gece yarısı verilen cevaplar sabah unutulmaz.',
      choices: [
        { t: 'Mert’e: “Benim nefesimi de kaydet. Susmuyor ama gerçek.”', to: 'b7', set: 'mert_nefes', guven: { mert: +1 }, if: 'cuma_mert' },
        { t: 'Mert’e: “Ben susarım istersen. Bir dakika.”', to: 'b7', set: 'mert_sus', guven: { mert: +1 }, if: 'cuma_mert' },
        { t: 'Selin’e: “Fıstık İki. Benim motorun adı Fıstık, bu da onun kardeşi.”', to: 'b7', set: 'selin_fistik', guven: { selin: +1 }, if: 'cuma_selin' },
        { t: 'Selin’e: “Sen koy. Onu sen kurtardın.”', to: 'b7', set: 'selin_sen', guven: { selin: +1 }, if: 'cuma_selin' },
        { t: 'Volkan’a: “Abi, o Telegram işi neyin nesi?”', to: 'b7', set: 'prim_sor', if: 'cuma_prim' },
        { t: 'Volkan’a hiçbir şey sorma, sür.', to: 'b7', set: 'prim_sur', guven: { puan: +1 }, if: 'cuma_prim' },
        { t: 'Hiçbir şey deme.', to: 'b7', set: 'gece_sus' }] },

    b7: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Mert bir an bakıp kayıt tuşuna basıyor. İkiniz de bir şey demiyorsunuz. Kayıtta yalnızca yağmur ve senin nefesin var.', 'mert_nefes'],
      [N, 'Sustuğun bir dakika boyunca Mert kayıt yapmıyor, sadece dinliyor. Sonra “İlk defa oldu” diyor, sesi kısık.', 'mert_sus'],
      [N, 'Selin gözlerini deviriyor ama kafesin üstüne bir bant yapıştırıp yazıyor: “Fıstık İki.” Sonra bandı düzeltiyor, iki kere.', 'selin_fistik'],
      [N, 'Selin bir süre kediye bakıyor. “Yaşar” diyor sonunda. “Yaşasın diye.” Sonra sana dönüp gülümsüyor; bu sefer hemen başını çevirmiyor.', 'selin_sen'],
      [N, 'Volkan bir ışıkta duruyor. “Abi dediğin şey evrak” diyor. “Bir avukat bürosu. Adresi veriyorlar, zarfı alıyorum, arabaya veriyorum. Sormuyorum. Esra’ya mama lazım.”', 'prim_sor'],
      [N, 'Sabaha karşı yüz doksan yedide kalıyorsun. Volkan iki yüz otuz bire ulaşmış, kaskının içinden kahkaha atıyor.', 'cuma_prim'],
      [N, 'Gece üç buçukta eve dönüyorsun. Cumartesi bütün gün yağmur yağıyor, sen de bütün gün sipariş taşıyorsun.']],
      next: 'b7c' },

    b7c: { set: 'sokak', mood: 'yagmur', on: ['cemo', 'volkan'], lines: [
      [N, 'Cumartesi akşamı benzinliğin arkası kalabalık. Çay ocağının sundurmasının altına on beş kurye sığışmış, motorlar yağmurun altında sıra sıra duruyor.'],
      [N, 'Cemo bir bidonun üstüne çıkmış, telefonu hoparlörde. Sivas’tan Ali bağlanmış, sesi cızırtılı geliyor: “Kolum altı hafta daha alçıda. Kapıda bana bir mesaj daha attı. Hesabım pasife alınmış.”'],
      ['cemo', 'Duydunuz mu? Adam kolunu kırdı, hesabı da kırıldı. Pazartesi Maslak’a çağrılan on bir kişi var. Dokuzu dilekçede imzası olanlar.'],
      ['volkan', 'Ben söylemiştim abi. Kâğıt plazaya gidiyor, sonra puan gidiyor.'],
      ['cemo', 'Kâğıt gitsin. Ama tek tek gitmeyin. Kim ne teklif ederse etsin, akşam buraya gelip anlatın.'],
      [N, 'Herkes başını sallıyor. Cemo bidondan inip yanına geliyor, yağmurda ıslanmış sigarasını kulağının arkasına koyuyor.'],
      ['cemo', 'Sana da bir şey teklif edecekler kardeşim. Genç, temiz, puanı yüksek kuryelere hep edilir. Ne dersen de, ama bana söyle.'],
      [N, 'Volkan uzaktan bakıyor. Cemo da cevabını bekliyor.']],
      ipucu: 'Cemo sana bir şey sormuyor aslında, bir söz istiyor.',
      choices: [
        { t: '“Ne teklif ederlerse sana anlatacağım abi.”', to: 'b7d', set: 'cemo_soz', guven: { cemo: +1 } },
        { t: '“Önce bir dinleyeyim abi, sonra bakarız.”', to: 'b7d', set: 'cemo_bakariz' },
        { t: '“Abi, belki beni hiç çağırmamışlardır, karıştırmışlardır.”', to: 'b7d', set: 'cemo_saka' }] },

    b7d: { set: 'sokak', mood: 'yagmur', on: ['cemo'], lines: [
      ['cemo', 'Tamam. Sana inanıyorum. Bu işte güven kask gibidir kardeşim; takmazsan, lazım olduğu gün yanında olmaz.', 'cemo_soz'],
      [N, 'Cemo bir an susuyor, sonra “Bakarız iyidir” diyor. “Bakmayan kuryeyi minibüs görür.” Yine de gözü bir süre üstünde kalıyor.', 'cemo_bakariz'],
      [N, 'Cemo gülüyor. “Kapıda hiçbir şeyi karıştırmaz kardeşim” diyor. “Ne zaman yağmur yağacağını bile senden önce bilir.”', 'cemo_saka'],
      [N, 'Cemo giderken Fıstık’ın koltuğunu kaldırıp akünün kablosunu anahtarıyla sıkıyor. “İterek yaşayan motor bir gün yolda bırakır” diyor.', 'fistik_it'],
      [N, 'Cemo giderken Fıstık’ın koltuğunu kaldırıp akünün kablosunu anahtarıyla sıkıyor. “Bir sonraki sefere yürüme, beni ara” diyor.', 'fistik_yaya'],
      [N, 'Cemo Fıstık’ın aküsüne bir parça kırmızı bant sarıyor. “Kablo bir daha oynarsa bant kopar, anlarsın” diyor.', 'fistik_cemo'],
      [N, 'Gece eve dönerken telefonda Saadet Hanım’ın adı beliriyor. Büyük harflerle bir mesaj.']],
      next: 'b8' },

    b8: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Saadet Hanım’ın mesajı tek satır: “PAZARTESİ BANKAYA GİDECEĞİM. SEN GELME.”'],
      [N, 'Polis kapısına geldiğinden beri seni aramıyordu. Bu mesajı yine de sana atmış.', 'k2_savci_polis'],
      [N, 'Demek ki Cengiz’in araması bir işe yaramamış. Savcı Cengiz’den önce davranmış.', 'k2_savci_cengiz'],
      [N, 'Söz verdin, kimseye söylemedin. Saadet Hanım da sana söylüyor, ama gelmemeni istiyor.', 'k2_savci_sus'],
      [N, 'Telefonundaki fotoğrafa bir daha bakıyorsun. Avukat dediği adamın elinde evrak yoktu, ama telefonunda bu apartmanın bütün zilleri vardı.', 'adam_foto'],
      [N, 'Takım elbiseli adama Saadet Hanım’ın taşındığını söyledin. Adam inanmadı; bu kapıya yine gelecek.', 'adam_yalan'],
      [N, 'Gri arabanın mezarlığın yanında durduğu an gözünün önünden gitmiyor.', 'adam_takip'],
      [N, 'Buzdolabının kapağında annenin yeni notu var: “Pazartesi akşam beraber yemek. Sana anlatacaklarım var.”'],
      [N, 'Pazartesi saat onda Maslak’ta Burak, öğlen Saadet Hanım bankada. Aynı gün, aynı saatler.']],
      gelecek: 'Pazartesi sabahı plazanın yirmi ikinci katında biri sana bir teklif yapacak. Saadet Hanım da bankanın kapısında.' }
  }
};
