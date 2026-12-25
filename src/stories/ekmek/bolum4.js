import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 4: "Uykunu Yeme"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKMEK_KANON.md
// Mekânlar: sariyer_sahil (reklam çekimi), sokak (dönüş), kuzguncuk/gece, kuzguncuk_oda/gece (Doruk'un çatı katı).
// KARAKTERLER: necdet, mujgan, anne, doruk, berk, tuna (mesajla).
// Okunan önceki bayraklar: k2_reklam_evet / _hayir, k3_ucu_eve / _belediye, k1_izin_ver / _yok, doruk_suc, mujgan_gordu,
//   g2_aci_buldu, k3_kuyruk_imza.
// Büyük kararlar: k4_mujgan_sakla / k4_mujgan_soyle (d3b), k4_berk_dinle / k4_berk_ifsa (d7).
// Delil: aci (d6, her yolda). Sonraki bölümlerin okuduğu küçük bayraklar: necdet_uyu, doruk_satma / doruk_sat.

export const cast = {};

export const bolum4 = {
  start: 'd0',
  gorevler: [
    { id: 'e4_cekim', ad: 'Kadrajın dışı', alt: 'Bugün iki çekim var: biri Sarıyer’de, bir yatağın üstünde; öbürü dört gün önce, iskelede, kimsenin görmediği bir açıdan.',
      adimlar: [{ id: 'sahne', ad: 'Reklamı ayakta tut' }, { id: 'oda', ad: 'Çatı katında ipucunu bul' }, { id: 'berk', ad: 'Berk’le yüzleş' }],
      gerek: 2,
      odul: { guven: { doruk: +1 }, not: 'Doruk sana her şeyi anlatabileceğini düşünüyor.' } }],
  onceki: [
    ['Fırında kişi başı bir ekmek kuralını koydun. Hamdi Usta’nın usulü.', 'k3_kuyruk_kural'],
    ['Ekmeğin uçlarını ayrı sattırdın, kalanından kadayıf yapıldı.', 'k3_kuyruk_uc'],
    ['Ekmek torbalarına adını yazdın. Hamdi Usta arkasını döndü.', 'k3_kuyruk_imza'],
    ['Ucu’nun geçici bakımını üstlendin. Annen köpeğe dilbilgisi öğretiyor.', 'k3_ucu_eve'],
    ['Ucu Sarıyer’deki bakımevine gitti. Şikâyeti yapan şirket Maslak’taydı.', 'k3_ucu_belediye']],
  nodes: {
    d0: { set: 'sariyer_sahil', soguk: true, on: ['necdet'], lines: [
      [N, 'Sahilde bir yatak duruyor, dalgaların iki metre gerisinde. Rüzgâr yastıkları birer birer havaya kaldırıyor.'],
      ['necdet', 'Bu bir mucize! Çekin! Çekin şunu!'],
      [N, 'Patron kumların üstünde koşuyor, ayakkabıları elinde.']],
      next: 'd1' },

    d1: { set: 'sariyer_sahil', bolum: 'Bölüm 4 · Uykunu Yeme', on: ['necdet'], lines: [
      [N, 'Cuma sabahı yedi. Sarıyer sahilinde yirmi kişilik bir ekip, iki kamyonet, bir vinç ve dalgaların hemen önüne kurulmuş bir çift kişilik yatak var.'],
      [N, 'Yatağın üstünde senin pijamanın aynısı katlanmış duruyor. Kostümcü üç tane almış; biri yırtılırsa diye.', 'k2_reklam_evet'],
      [N, 'Yatağın kenarında senin pijamanın aynısını giymiş bir genç oturuyor; adı Ufuk, oyuncu. Ellerini dizlerine koymuş, cümleyi kendi kendine tekrarlıyor.', 'k2_reklam_hayir'],
      [N, 'Ucu kumların üstünde dalgalara havlayıp her dalga gelişinde geri kaçıyor. Annen sabah “bir gün de deniz görsün” deyip tasmasını eline tutuşturmuştu.', 'k3_ucu_eve'],
      [N, 'Ekibin de bir köpeği var: Paşa. O da sarı, kulağına boyayla sahte bir küpe çizilmiş; ama ekmeği görünce kapmıyor, oturup bekliyor. Yönetmen “Paşa profesyonel” diyor.'],
      ['necdet', 'Çocuğum! Geldin! Bak, yatak denize karşı. Slogan şurada, vinçte.'],
      [N, 'Vinçten sarkan dev pankartta “UYKUNU YEME” yazıyor. Necdet Bey’in gözlerinin altı mor, ama ellerini ovuşturarak etrafta dolaşıp duruyor.']],
      next: 'd1a' },

    d1a: { set: 'sariyer_sahil', on: ['necdet'], lines: [
      [N, 'Kumların kenarında elinde bir kova balıkla bir adam bekliyor: ekibin martı çekicisi. Martılar çekimde uçsun diye balık atacak.'],
      [N, 'Ucu kovayı fark ediyor, Paşa da. İki sarı köpek önce kovaya, sonra birbirine bakıyor.', 'k3_ucu_eve'],
      [N, 'Paşa kovaya bakıyor ama yerinden kalkmıyor. Profesyonel.', 'k3_ucu_belediye'],
      [N, 'Yönetmen sana dönüyor: “Martılar sahnede uçarken sen ekmeği havaya kaldıracaksın. Martı ekmeği alırsa tekrar çekeriz. Almazsa da tekrar çekeriz.”'],
      ['necdet', 'Ben martılardan korkarım. Çocukken bir tanesi simidimi aldı. O gün bugündür simit yemem.']],
      ipucu: 'Bir martı, iki köpek, bir kova balık ve bir patron. Bu sahne bir şekilde dağılacak.',
      choices: [
        { t: '“Kovayı uzaklaştırın, köpekler var.”', to: 'd1b', set: 'kova_uzak', guven: { anne: +1 } },
        { t: 'Necdet Bey’e simit ısmarlamayı teklif et: “Çekimden sonra, martısız.”', to: 'd1b', set: 'necdet_simit', guven: { mujgan: +1 } }] },

    d1b: { set: 'sariyer_sahil', on: ['necdet'], lines: [
      [N, 'Martı çekicisi söylene söylene kovayı kamyonetin arkasına götürüyor.', 'kova_uzak'],
      [N, 'Necdet Bey gülüyor. “Martısız simit” diyor. “Otuz yıldır kimse bana bunu teklif etmedi.”', 'necdet_simit'],
      [N, 'Yönetmen megafonla bağırıyor: “Pijama yatağa! Ekmek koltuğun altına! Cümleyi kameraya!” Üstünü değiştirip yatağın üstüne çıkıyorsun. Rüzgâr ördekleri dalgalandırıyor.', 'k2_reklam_evet'],
      [N, 'Üç denemedir cümle bir türlü doğal çıkmıyor. Yönetmen “Bu sefer ekmeği gerçekten ısır!” diyor. Ağzın ekmekle dolu, kameranın kırmızı ışığına bakıyorsun.', 'k2_reklam_evet'],
      [N, 'Yönetmen megafonla bağırıyor: “Ufuk, yatağa! Ekmek koltuğun altına! Cümleyi kameraya!” Ufuk cümleyi söylüyor; “ucunu da” kısmında sesi her seferinde inceliyor.', 'k2_reklam_hayir'],
      [N, 'Üçüncü denemeden sonra Ufuk yanına geliyor. “Siz nasıl söylemiştiniz?” diye soruyor, mahcup. “Bütün gece videoyu izledim ama sizin gibi olmuyor.”', 'k2_reklam_hayir'],
      [N, 'Necdet Bey monitörün arkasından sana bakıyor. Ekip bekliyor.']],
      ipucu: 'Bu cümle bir kez söylendi, rastgele. Şimdi onu yirmi kişi tekrar ettirmeye çalışıyor.',
      choices: [
        { t: 'Cümleyi bu sefer yavaş ve yorgun söyle, o sabahki gibi.', to: 'd2', set: 'sahne_kendi', if: 'k2_reklam_evet', guven: { mujgan: +1 }, adim: 'e4_cekim.sahne' },
        { t: '“Kamerayı kapatın. Ben bunu oynayamam.”', to: 'd2', set: 'sahne_birak', if: 'k2_reklam_evet' },
        { t: 'Ufuk’a fısılda: “Söylemeye çalışma. Ağzın doluyken söyle.”', to: 'd2', set: 'ufuk_ders', if: 'k2_reklam_hayir', adim: 'e4_cekim.sahne' },
        { t: '“Kendi yolunu bul Ufuk. O cümle bir kere söylendi.”', to: 'd2', set: 'ufuk_kendi', if: 'k2_reklam_hayir' }] },

    d2: { set: 'sariyer_sahil', on: ['necdet'], lines: [
      [N, 'Ağzın ekmekle dolu, yavaşça söylüyorsun. Yönetmen bir saniye susup “Kestik! Bu!” diye bağırıyor. Ekip alkışlıyor.', 'sahne_kendi'],
      [N, 'Yönetmen kamerayı kapatıyor. Necdet Bey bir şey demiyor, yalnızca yanına gelip omzuna dokunuyor. “Peki” diyor. “Eksik reklam da reklamdır.”', 'sahne_birak'],
      [N, 'Ufuk ekmeği ağzına tıkıştırıp cümleyi geveliyor. Yönetmen “Bu!” diye bağırıyor. Ufuk sana dönüp başparmağını kaldırıyor.', 'ufuk_ders'],
      [N, 'Ufuk bir süre sana bakıyor, sonra yatağa dönüp cümleyi kendince, hiç benzetmeye çalışmadan söylüyor. Kötü değil; sadece başka.', 'ufuk_kendi'],
      [N, 'O sırada denizden sert bir rüzgâr geliyor. Yatak sallanıyor, yastıklar havalanıyor, pankart vinçte dönüyor. Yatak yana devriliyor, ekip kumların üstüne dağılıyor.'],
      [N, 'Ortalık durulduğunda devrik yatağın yanında, kumların üstünde Necdet Bey yatıyor. Gözleri kapalı. Göğsü düzenli inip kalkıyor.'],
      [N, 'Uyuyor. Ekip başına toplanmış, kimse ne yapacağını bilmiyor. Yönetmen saatine bakıp dişlerinin arasından “Işık gidiyor” diyor.']],
      sure: 8, soru: 'Necdet Bey’i uyandıracak mısın?',
      ipucu: 'Otuz yıldır uyumayan bir adam kumların üstünde uyuyor.',
      choices: [
        { t: 'Parmağını dudağına götür: “Uyusun. Çekim bekler.”', to: 'd3', set: 'necdet_uyu', guven: { mujgan: +1 } },
        { t: 'Omzuna dokun: “Efendim, ışık gidiyor.”', to: 'd3', set: 'necdet_uyandir' },
        { t: 'Bir şey yapma.', to: 'd3', set: 'necdet_bekle', varsayilan: true }] },

    d3: { set: 'sariyer_sahil', on: ['mujgan'], lines: [
      [N, 'Yönetmen homurdanarak çekimi öğlene bırakıyor. Ekip sessizce kahve kuyruğuna dağılıyor. Necdet Bey kumların üstünde, ceketini yastık yapmış, kırk dakika uyuyor.', 'necdet_uyu'],
      [N, 'Necdet Bey irkilerek uyanıyor. Bir an nerede olduğunu bilmiyor. “Uyudum mu?” diye soruyor. Sesinde bir çocuğun hayal kırıklığı var.', 'necdet_uyandir'],
      [N, 'Kimse bir şey yapmıyor. Necdet Bey on dakika sonra kendi kendine uyanıp “Kestik mi?” diye soruyor.', 'necdet_bekle'],
      [N, 'Kumların üstünden biri yaklaşıyor: topuklu ayakkabılarını eline almış, koltuğunun altında dosyalarla Müjgan Hanım. Necdet Bey’e kapanış evrakını imzalatmaya gelmiş.'],
      [N, 'Dosyaları uzatırken telefonu titriyor. Ekrana bakınca yüzü bir anda değişiyor ve olduğu yere, kumlara çöküyor. Müjgan Hanım’ı hiç böyle görmemiştin.'],
      ['mujgan', 'Gelir misiniz bir dakika? Burada değil. Şuraya, kayaların yanına.']],
      next: 'd3b' },

    d3b: { set: 'sariyer_sahil', on: ['mujgan'], soru: 'Müjgan Hanım’ın sırrını saklayacak mısın?', lines: [
      [N, 'Kayaların arkasında Müjgan Hanım telefonunu sana uzatıyor. Bir avukatlık bürosundan, Viral Medya adına gelmiş bir ihtar: “Hesap Kitap Mizah sayfasında paylaşılan iskele videosunun bütün hakları müvekkilimize aittir. Yirmi dört saat içinde kaldırmazsanız…”'],
      ['mujgan', 'O sayfa benim. Altı yıldır. Kimse bilmiyor. Muhasebeciler için şaka yapıyorum; patronlar, faturalar, mesailer.'],
      [N, 'Arşivdeki o gülüş ve ekrandaki hesap makinesi simgesi aklına geliyor.', 'mujgan_gordu'],
      ['mujgan', 'Videoyu bana “Kadraj Dışı” diye bir hesap gönderdi. İsimsiz. O akşam. Ben de paylaştım. Sizi tanıdım, yine de paylaştım. Özür dilerim.'],
      ['mujgan', 'Necdet Bey bilirse beni kovar. Sayfada onun bir eskizi var. “Yatağa Uzanan Patron.” Kırk iki bin beğeni.'],
      [N, 'Kumların öbür ucunda Necdet Bey, ayakkabıları elinde, kahve kuyruğunda bekliyor.']],
      ipucu: 'Müjgan Hanım altı yıldır kimseye bir şey söylemedi. Sana söyledi.',
      choices: [
        { t: '“Kimseye söylemem. Sayfa sizin, sır da sizin.”', to: 'd3c', set: 'k4_mujgan_sakla', guven: { mujgan: +2 },
          buyuk: 'Müjgan Hanım’ın sırrını sakladın. O bunu unutmayacak.' },
        { t: '“Necdet Bey’e şimdi, beraber söyleyelim. Yoksa Tuna söyleyecek.”', to: 'd3c', set: 'k4_mujgan_soyle', guven: { mujgan: -1 },
          buyuk: 'Müjgan Hanım’ı Necdet Bey’in karşısına çıkardın.' }] },

    d3c: { set: 'sariyer_sahil', on: ['mujgan', 'necdet'], lines: [
      [N, 'Müjgan Hanım telefonu geri alıyor, ekranını kapatıyor. “Teşekkür ederim” diyor, kısa. Sonra ceketini düzeltip Necdet Bey’e imzaları götürüyor; yüzü yine taş gibi.', 'k4_mujgan_sakla'],
      [N, 'Müjgan Hanım bir an kıpırdamıyor, sonra kalkıyor. Kahve kuyruğuna birlikte yürüyorsunuz. Necdet Bey ikinizi görünce “Ne oldu, kim öldü?” diye soruyor.', 'k4_mujgan_soyle'],
      [N, 'Müjgan Hanım telefonu uzatıyor. Necdet Bey ihtarı okuyor, sonra sayfayı açıyor, eskizini buluyor. Uzun bir süre bakıyor.', 'k4_mujgan_soyle'],
      ['necdet', 'Ayakkabılarımı doğru çizmişsiniz. Sol bağcık hep çözük.', 'k4_mujgan_soyle'],
      [N, 'Necdet Bey telefonu geri veriyor ve başka bir şey söylemeden kahvesini alıyor. Müjgan Hanım’ın kovulup kovulmadığını kimse bilmiyor; o da bilmiyor.', 'k4_mujgan_soyle'],
      [N, 'Öğleden sonra reklam bitiyor. Ekip yatağı kamyonete yüklerken kamyonetin arkasında bir genç kız telefonla çekim yapıyor: devrik yatağı, kumdaki pijamayı, seni.']],
      next: 'd3s' },

    d3s: { set: 'sariyer_sahil', lines: [
      [N, 'Kızın yaka kartında “Viral Medya” yazıyor. Seni görünce telefonu indiriyor. “Kamera arkası” diyor. “Resmi hesap için. Tuna Bey istedi.”'],
      [N, 'Yönetmen kızı kimin çağırdığını soruyor; kimse cevap vermiyor. Kız telefonu iki eliyle göğsüne bastırmış, bekliyor.']],
      ipucu: 'Bu kız yalnızca stajyer. Ama Tuna’nın bilgisayarına giden her şey onun telefonundan geçiyor.',
      choices: [
        { t: '“Sil onu. Burası benim değil ama yüz benim.”', to: 'd3t', set: 'stajyer_sil' },
        { t: '“Çek. Ama kimin için çektiğini bil.”', to: 'd3t', set: 'stajyer_birak' },
        { t: 'Ona kahve kuyruğundan bir kahve getir: “Kaç para veriyorlar sana?”', to: 'd3t', set: 'stajyer_kahve' }] },

    d3t: { set: 'sariyer_sahil', lines: [
      [N, 'Kız videoyu siliyor, sonra çöp kutusundan da. “Beni kovarlar” diyor, ama siliyor.', 'stajyer_sil'],
      [N, 'Kız bir an duruyor, sonra çekmeye devam ediyor. Kadrajın ortasında sen varsın, ağzın hâlâ ekmekle dolu.', 'stajyer_birak'],
      [N, 'Kız kahveyi iki eliyle tutuyor. “Hiç” diyor. “Staj. Sertifika verecekler.” Telefonunu cebine koyup kahvesini üflüyor.', 'stajyer_kahve'],
      [N, 'Dönüş minibüsünde telefonun titriyor. Gamze arıyor.']],
      next: 'd3d' },

    d3d: { set: 'sokak', on: ['gamze'], lines: [
      ['gamze', 'Babam reklamı sordu. “Ekmek yatakta yenmez” dedi, haberin olsun. Sonra gülmeye başladı, durduramadık.'],
      ['gamze', 'Bir de bugün kuyruk yoktu. İlk kez. İnsanlar sıkıldı galiba. Ya da Tuna’nın tişörtlerine geçtiler.'],
      [N, 'Minibüsün camından Boğaz akıp gidiyor. Gamze’nin sesinin arkasından fırının radyosu duyuluyor.']],
      ipucu: 'Kuyruk bitince Gamze rahatladı mı, korktu mu, anlayamıyorsun.',
      choices: [
        { t: '“Akşam uğrarım. Kuyruksuz fırını görmek istiyorum.”', to: 'd3e', set: 'gamze_aksam', guven: { gamze: +1 } },
        { t: '“Kuyruk bitince kira ne olacak?”', to: 'd3e', set: 'gamze_kira_sor', guven: { gamze: -1, hamdi: +1 } }] },

    d3e: { set: 'sokak', on: ['gamze'], lines: [
      ['gamze', 'Gel. Ama Kuzguncuk’a gidiyormuşsun, Doruk söyledi. Sonra gel o zaman.', 'gamze_aksam'],
      ['gamze', 'Bilmiyorum. Babama sor, o da bilmiyor. Defterde yazıyor, bak istersen.', 'gamze_kira_sor'],
      [N, 'Telefonu kapatınca Doruk’un mesajını görüyorsun: “Bu akşam Kuzguncuk’a gel. Ham dosyaları beraber açalım. Bir şey buldum galiba.”']],
      next: 'd3m' },

    d3m: { set: 'sokak', lines: [
      [N, 'Minibüs şoförü dikiz aynasından sana bakıp duruyor. İstinye ışıklarında sonunda dönüp soruyor: “Sen o musun? Ucunu da yiyen?”'],
      [N, '“Kızım Elif yarın on yaşına giriyor” diyor. “Bir video çeksen, doğum günü için. Benim yüzümü tanımaz, seninkini tanır.”'],
      [N, 'Telefonunu şimdiden uzatmış, kamerası açık. Arkadaki iki teyze de dönmüş, bakıyor.']],
      ipucu: 'Bir çocuğun doğum günü. Kimin yüzünü hatırlayacağı sana kaldı.',
      choices: [
        { t: 'Telefonu al: “Elif, iyi ki doğdun. Pastanın ucunu da ye.”', to: 'd3n', set: 'elif_sen' },
        { t: '“Abi, sen çek. Senin yüzünü tanısın.”', to: 'd3n', set: 'elif_baba' }] },

    d3n: { set: 'sokak', lines: [
      [N, 'Şoför videoyu kırmızı ışıkta üç kez izliyor. Yeşil yanıyor, bir kez daha izliyor. Arkadan korna çalıyorlar.', 'elif_sen'],
      [N, 'Şoför bir an susuyor, sonra telefonu kendine çevirip kıpkırmızı bir yüzle “İyi ki doğdun kızım” diyor. Kayıt dört saniye sürüyor. Arkadaki teyzeler alkışlıyor.', 'elif_baba'],
      [N, 'Beşiktaş’a kadar şoför radyoyu açmıyor, yalnızca ara ara aynadan sana bakıp gülümsüyor.']],
      next: 'd4' },

    d4: { set: 'sokak', on: ['anne'], lines: [
      [N, 'Minibüs seni Beşiktaş’ta bırakırken annen arıyor. Sesi ders anlatırken olduğu gibi ciddi.'],
      ['anne', 'İntihal dersini yükledim. Dört yüz bin izlendi. Altına biri yorum yazmış: “Hocam, cümleyi bir şirket tescil ettirmiş, haberiniz var mı?”'],
      ['anne', 'Tescil ne demek? Bir cümle tescil edilir mi? Ben otuz yıl Türkçe öğrettim, kimse benden izin almadı.'],
      [N, 'Telefonda annenin arkasından Ucu’nun havlaması geliyor.', 'k3_ucu_eve'],
      [N, 'Bakımevinin sayfasında bugün yeni bir fotoğraf var: Ucu bir gönüllünün elinden mama yiyor. Annen fotoğrafı sana az önce göndermiş.', 'k3_ucu_belediye']],
      ipucu: 'Annen bir şeyin peşine düşünce bırakmaz.',
      choices: [
        { t: '“Araştır anne. Sen bulursun.”', to: 'd5', set: 'anne_arastir', guven: { anne: +1 } },
        { t: '“Karışma anne. Ben hallederim.”', to: 'd5', set: 'anne_karisma', guven: { anne: -1 } }] },

    d5: { set: 'kuzguncuk', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Annen “Peki” diyor. “Ben de kütüphaneye giderim. Orada her şey yazılıdır.”', 'anne_arastir'],
      [N, 'Annen bir süre susuyor. “Hallet o zaman” diyor. Kapanırken bir kelimeyi yanlış vurguladığını fark ediyorsun; annen hiç yanlış vurgulamaz.', 'anne_karisma'],
      [N, 'Akşam Kuzguncuk sessiz. Doruk’un oturduğu ahşap ev yokuşun sonunda; çatı katına dik, gıcırdayan bir merdivenden çıkılıyor.'],
      [N, 'Doruk bahçe kapısında seni bekliyor. Yanında ev sahibi Nebahat Hanım hortumla sardunyaları suluyor. İkinizi görünce hortumu yere bırakıyor; su ayakkabılarınıza doğru akıyor.'],
      [N, '“İki ay oldu Doruk” diyor. “Ben de emekliyim evladım. Bu ay da olmazsa yeğenim taşınacak.”'],
      ['doruk', 'Bu hafta, Nebahat Teyze. Söz.'],
      [N, 'Nebahat Hanım gözlüğünün üstünden sana bakıyor. “Sen o televizyondaki misin? Onun arkadaşı?”']],
      ipucu: 'Doruk’un kirası birazdan konuşacağı paranın tam ortasında duruyor.',
      choices: [
        { t: '“Arkadaşıyım teyze. Bu ay olmazsa kefili benim.”', to: 'd5k', set: 'kira_kefil' },
        { t: 'Çantandaki simidi uzat: “Sarıyer’den aldım.”', to: 'd5k', set: 'kira_simit' },
        { t: 'Bir şey deme. Doruk’un işi.', to: 'd5k', set: 'kira_sus' }] },

    d5k: { set: 'kuzguncuk', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Nebahat Hanım bir sana, bir Doruk’a bakıyor. “Kefil ha” diyor. “Yazdım.” Gerçekten de cebinden bir kalem çıkarıp hortumun yanındaki deftere bir şey yazıyor.', 'kira_kefil'],
      [N, 'Nebahat Hanım simidi alıp kokluyor. “Sarıyer simidi” diyor. “Rahmetli beyim her pazar alırdı.” Hortumu açıp sardunyalara dönüyor; kiradan bir daha bahsetmiyor.', 'kira_simit'],
      [N, 'Nebahat Hanım hortumu yeniden açıyor. Doruk başını öne eğip kapıdan geçiyor; arkasından su sesi geliyor.', 'kira_sus'],
      [N, 'Merdivenden Doruk önden çıkıyor. Her basamak ayrı bir ses çıkarıyor; Doruk hangisine basacağını biliyor.'],
      ['doruk', 'Babam “her basamak bir nota” derdi. Ben hâlâ ezberleyemedim, iki yıldır burada oturuyorum.'],
      [N, 'Merdivenin yarısında duruyor. Yüzü bir an ciddileşiyor.'],
      ['doruk', 'Tuna bana yazdı. Kanalı satın almak istiyor. İki yüz elli bin. “Sokak Ne Diyor?” artık Viral Medya’nın olacakmış.'],
      ['doruk', 'Babamın mikrofonuyla başladım bu işe. Ama iki yüz elli bin bu. Kiramın dört yılı.'],
      ['doruk', 'Bir de sen kefil oldun. Satmazsam sana borçlanacağım.', 'kira_kefil'],
      [N, 'Aşağıdan Nebahat Hanım’ın sesi geliyor: “Doruk! Simit için teşekkür et arkadaşına!”', 'kira_simit'],
      [N, 'Merdivenin duvarındaki panoda kira makbuzları asılı. Son iki ayın yeri boş.', 'kira_sus'],
      ['doruk', 'Bu arada bir minibüsçünün videosu dönüyor. Sen “Pastanın ucunu da ye” diyorsun; yarım saatte iki yüz bin.', 'elif_sen'],
      ['doruk', 'Bir minibüsçünün videosu dönüyor: kızına “İyi ki doğdun” diyor, arkada sen alkışlıyorsun. Yorumlarda herkes babasını arıyor.', 'elif_baba']],
      ipucu: 'Doruk karar vermedi. Sana soruyor çünkü kendine soramıyor.',
      choices: [
        { t: '“Satma. Pamuk satılmaz.”', to: 'd6', set: 'doruk_satma', guven: { doruk: +1 } },
        { t: '“Sat. Dört yıllık kira bu, ben olsam hesabını yapardım.”', to: 'd6', set: 'doruk_sat', guven: { doruk: -1 } },
        { t: '“Önce videoyu kim çekti, onu bulalım. Sonra karar ver.”', to: 'd6', set: 'doruk_bekle' }] },

    d6: { set: 'kuzguncuk_oda', mood: 'gece', on: ['doruk'], delil: 'aci', lines: [
      [N, 'Doruk “Pamuk satılmaz” diye tekrarlıyor, gülüyor. Mikrofonun tüylerini düzeltip merdivenin son basamağına basıyor; bu basamak hiç ses çıkarmıyor.', 'doruk_satma'],
      [N, 'Doruk başını sallıyor ama bir şey demiyor. Son basamağa basarken merdiven ağlar gibi gıcırdıyor.', 'doruk_sat'],
      [N, 'Çatı odası küçük ve sıcak; duvar lambası yanıyor, köşede ahşap bir raf, duvarda çerçeveli bir tablo var. Doruk bilgisayarı açıp iki videoyu yan yana koyuyor: kendi yatay kaydı ve viral olan dik video.'],
      ['doruk', 'Bak. Benimki önden. Onunki soldan ve alçaktan. Şu anda, köpek atlarken, iskeleye bir gölge düşüyor.'],
      [N, 'Görüntüyü durduruyor. Tahta zeminde uzun bir gölge var: dik tuttuğu bir telefonu yüzüne kaldırmış biri. Kulağından aşağı ince bir çizgi sarkıyor; bir kablo.'],
      ['doruk', 'O sabah orada üç kişiydik. Sen, ben ve…'],
      [N, 'Doruk cümlesini bitirmiyor. Aşağıdan çaydanlığın düdüğü geliyor. “Çay” diyor ve gıcırdayan merdivenden iniyor.']],
      next: 'g4ara' },

    g4ara: { set: 'kuzguncuk_oda', mood: 'gece', lines: [
      [N, 'Odada yalnız kalıyorsun. Bilgisayar ekranında o gölge donmuş duruyor.']],
      ipucu: 'Gölgenin kulağından bir kablo sarkıyor. Doruk kablosuz kulaklık kullanır.',
      oyun: { tur: 'ara', soru: 'Doruk dönmeden çatı odasına bak.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sandik', ad: 'Ahşap raf', t: 'Ahşap rafın altında Berk’in yedek kamera çantası. Yan cebinde kablosu bantlı, ucu ezik bir kulaklık var. Kablonun bir ucu kopmuş.' },
          { yer: 'tablo', ad: 'Çerçeve', t: 'Doruk’un ilk videosundan bir kare. Kadrajın sol kenarında bir el var: dik bir telefonu tutan, bileğinde kırmızı bir ip.' },
          { yer: 'afis', ad: 'Lambader', bos: true, t: 'Lambaderin direğine eski bir konser bileti bantlanmış. Altına Doruk kurşun kalemle “bir gün ben de” yazmış.' },
          { yer: 'kilim', ad: 'Kırmızı abajur', bos: true, t: 'Abajurun dibinde ekmek kırıntıları. Fare mi, Doruk mu, belli değil.' },
          { yer: 'kiris', ad: 'Duvar lambası', bos: true, t: 'Duvar lambasının yanına kalemle çentikler atılmış: her biri bir abone binini gösteriyormuş. Üçte duruyor.' }] },
      choices: [
        { t: 'İpucunu buldun.', to: 'd7', sonuc: 'tamam', set: 'g4_kulaklik', adim: 'e4_cekim.oda' },
        { t: 'Doruk merdivende.', to: 'd7', set: 'g4_oda_bos' }] },

    d7: { set: 'kuzguncuk_oda', mood: 'gece', on: ['doruk', 'berk'], soru: 'Berk’e ne yapacaksınız?', lines: [
      [N, 'Doruk’un ayak seslerini duyunca rafın altındaki çantadan sarkan kabloyu son anda görüyorsun: kablosu bantlı, ucu kopuk bir kulaklık. Çekip avucuna alıyorsun.', 'g4_oda_bos'],
      [N, 'Kulaklığı avucunda tutuyorsun. İskelede, teknelerin arkasındaki halattan çözdüğün kopuk ucu cebinden çıkarıyorsun; iki parça birbirine tıpatıp uyuyor.', 'g2_aci_buldu'],
      [N, 'Merdivenden iki ayrı ayak sesi geliyor. Doruk çay tepsisiyle giriyor, arkasında Berk var. Kamera çantasını almaya gelmiş.'],
      ['berk', 'Abi, yedek çantam burada kalmıştı. Yarın düğün çekimim var da.'],
      [N, 'Berk’in gözü önce avucundaki kulaklığa, sonra bilgisayardaki donmuş gölgeye takılıyor. Bileğinde kırmızı bir ip var.'],
      [N, 'Doruk tepsiyi yavaşça yere bırakıyor. Kimse konuşmuyor. Aşağıda bir kedi miyavlıyor.'],
      ['berk', 'Ne var? Niye öyle bakıyorsunuz?']],
      ipucu: 'Berk şimdi kaçabilir de konuşabilir de. Hangisini yapacağı biraz sana bağlı.',
      choices: [
        { t: 'Kulaklığı uzat. “Otur Berk. Anlat, dinliyoruz.”', to: 'd8', set: 'k4_berk_dinle', guven: { doruk: +1 }, adim: 'e4_cekim.berk',
          buyuk: 'Berk’e konuşma fırsatı verdin. Bunu unutmayacak.' },
        { t: '“Videoyu sen çektin. Sen sattın. Herkes bilecek.”', to: 'd8', set: 'k4_berk_ifsa', guven: { doruk: -1 },
          buyuk: 'Berk’i Doruk’un önünde suçladın. Berk kapıyı çarpıp gitti.' }] },

    d8: { set: 'kuzguncuk_oda', mood: 'gece', on: ['doruk', 'berk'], lines: [
      [N, 'Berk kapının pervazına yaslanıp kayarak yere oturuyor. Kulaklığı elinden alıyor, ama takmıyor.', 'k4_berk_dinle'],
      ['berk', 'Çektim. Evet. Doruk abi röportajı çekerken ben de telefonla çekiyordum. Hep çekerim, kendime arşiv.', 'k4_berk_dinle'],
      ['berk', 'O akşam bir sayfaya gönderdim. “Kadraj Dışı” diye bir hesap açtım. Benim çektiğim bir şey bir kere görülsün istedim. Bir kere.', 'k4_berk_dinle'],
      [N, 'Berk susuyor. Söylemediği bir şey daha olduğu yüzünden belli. Çantasını alıp merdivene çıkıyor. “Özür dilerim abi” diyor Doruk’a. Sana bakmıyor.', 'k4_berk_dinle'],
      [N, 'Berk bir adım geri çekiliyor. “Sen ne biliyorsun?” diyor, sesi çatallanarak. Çantayı Doruk’un elinden çekip alıyor.', 'k4_berk_ifsa'],
      ['berk', 'Sizin için kolay. Sizin yüzünüz var. Benim adım hiçbir videonun altında yazmıyor. “Kamera: Berk” bile yazmıyor!', 'k4_berk_ifsa'],
      [N, 'Kapıyı çarpıp gidiyor. Merdivenin bütün notaları birbirine karışıyor.', 'k4_berk_ifsa'],
      [N, 'Doruk uzun bir süre kapıya bakıyor. Sonra bilgisayarı kapatıyor.'],
      ['doruk', 'Dört yıldır benimle. Annesi Bağcılar’da, tek başına. İlk kamerasını ben aldım ona.']],
      next: 'd8b' },

    d8b: { set: 'kuzguncuk', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Yokuşun başındaki bakkal hâlâ açık. Camında senin imzanı taşıyan bir kesekâğıdı çerçevelenmiş; altında “Orijinal. Satılık değildir.” yazıyor.', 'k3_kuyruk_imza'],
      [N, 'Yokuşun başındaki bakkalın camında bir karton var: “Ekmek ucu 20 TL. Beşiktaş’ta 15, burada taze.”', 'k3_kuyruk_uc'],
      [N, 'Yokuşun başındaki bakkalın camında bir karton var: “Kişi başı bir ekmek.” Rafta iki ekmek kalmış, kimse ikinciye uzanmıyor.', 'k3_kuyruk_kural'],
      [N, 'Bakkal kapıdan sesleniyor: “Sizin fırının usulü! Millet bayılıyor. Ekmeği de Merter’deki fabrikadan alıyorum ama kimse sormuyor.”'],
      ['doruk', 'Fikir senden, ekmek fabrikadan. Hamdi Usta duysa hamuru bırakır.']],
      ipucu: 'Hamdi Usta’nın adı Kuzguncuk’a kadar gelmiş. Ekmeği gelmemiş.',
      choices: [
        { t: '“Abi, ekmeği Hamdi Fırını’ndan al. Ben numarayı vereyim.”', to: 'd9', set: 'bakkal_hamdi' },
        { t: '“Güle güle sat abi.” Yürümeye devam et.', to: 'd9', set: 'bakkal_gec' }] },

    d9: { set: 'kuzguncuk', mood: 'gece', son: true, on: ['doruk'], lines: [
      [N, 'Bakkal numarayı kâğıda yazıp kasanın üstüne bantlıyor. “Sabah ararım” diyor. “Yirmi ekmek, olur mu?” Gamze’ye yazıyorsun; cevap bir dakikada geliyor: “Olur!!!”', 'bakkal_hamdi'],
      [N, 'Bakkal elini sallayıp içeri giriyor. Camdaki karton rüzgârda bir kez sallanıyor.', 'bakkal_gec'],
      [N, 'Doruk seni iskeleye kadar geçiriyor. Yokuştan inerken ikiniz de konuşmuyorsunuz; son vapurun ışıkları suyun üstünde titriyor.'],
      [N, 'İskelede telefon bir kez titriyor. Sahte resmi hesap bir video koymuş: devrik yatak, kumda sen, ağzın ekmekle dolu. Altında “Kamera arkası · resmi.”', 'stajyer_birak'],
      [N, 'İskelede bilinmeyen bir numaradan tek satır geliyor: “Kahve için teşekkürler. Bütün videolar Tuna Bey’in bilgisayarına gidiyor. Ben söylemedim.”', 'stajyer_kahve'],
      [N, 'İskelede sahte resmi hesaba bakıyorsun. Bugün hiçbir şey paylaşmamışlar; açıldığından beri ilk kez.', 'stajyer_sil'],
      ['doruk', 'Bir şey daha. Berk “sadece bir sayfaya gönderdim” dedi. Ama Tuna o videonun bütün haklarını nereden aldı? Müjgan Hanım’dan değil.', 'k4_berk_dinle'],
      ['doruk', 'Berk gitti. Ama Tuna o videonun haklarını bir yerden aldı. Berk bir sayfaya göndermekle kalmadı bence.', 'k4_berk_ifsa'],
      [N, 'Vapura binerken telefonun titriyor. Tuna: “Yarın sabah on, Maslak, kat on dört. Cümleniz artık resmi. Konuşmamız gereken bir sözleşme var.”', 'k2_kart_al'],
      [N, 'Vapura binerken telefonun titriyor. Bilinmeyen bir numara, bir bağlantı: Türk Patent ve Marka Kurumu’nun sayfası. “UCUNU DA YEDİM · Başvuru sahibi: Viral Medya İletişim.” Altında tek kelime: “Görüşelim. T.”', 'k2_kart_yirt']],
      gelecek: 'Kat on dörtte dönen bir sandalye, ördekli tişört kutuları, kırk üç sayfalık bir sözleşme ve sekizi on iki geçe atılmış bir imza seni bekliyor.' }
  }
};
