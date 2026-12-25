import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 3: "Kuyruk"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKMEK_KANON.md
// Mekânlar: mahzen/yangin (taş fırın), sokak/gece (kuyruk), kafe/safak (tezgâh), sokak/safak (belediye aracı), kafe (öğlen), ev/gece.
// KARAKTERLER: hamdi, gamze, doruk, tuna, anne.
// Okunan önceki bayraklar: k2_reklam_evet / _hayir, k2_kart_al / _yirt, ucu_firina, tezgah_yardim / tezgah_git, doruk_suc,
//   anne_ders_evet / _hayir, sahte_siparis, tezgah_al.
// Büyük kararlar: k3_kuyruk_kural / k3_kuyruk_uc / k3_kuyruk_imza (c3), k3_ucu_eve / k3_ucu_belediye (c5b).
// Sonraki bölümlerin okuduğu küçük bayraklar: altin_soyle.

export const cast = {};

export const bolum3 = {
  start: 'c0',
  gorevler: [
    { id: 'e3_firin', ad: 'Fırını ayakta tut', alt: 'Kuyruk sabah dörtte başladı. Hamdi Usta kırk beş yıldır böyle bir sabah görmedi.',
      adimlar: [{ id: 'maya', ad: 'Mayayı bul' }, { id: 'ucu', ad: 'Ucu’yu belediyeye savun' }, { id: 'gamze', ad: 'Gamze’ye doğruyu söyle' }],
      gerek: 2,
      odul: { guven: { hamdi: +1 }, not: 'Hamdi Usta sana fırının anahtarını gösterdi. Bir gün belki verir.' } }],
  onceki: [
    ['Necdet Bey’e evet dedin: cuma Sarıyer’de reklam çekilecek.', 'k2_reklam_evet'],
    ['Necdet Bey’in reklam teklifini reddettin. Pijamanı bir dublör giyecek.', 'k2_reklam_hayir'],
    ['Tuna Ergin’in kartını aldın.', 'k2_kart_al'],
    ['Tuna Ergin’in kartını yüzüne yırttın.', 'k2_kart_yirt'],
    ['Gece yarısı fırının önünde kuyruk köşeyi döndü.']],
  nodes: {
    c0: { set: 'mahzen', mood: 'yangin', soguk: true, on: ['hamdi'], lines: [
      [N, 'Taş fırının ağzında odun çıtırdıyor. Hamdi Usta küreği ateşe sürüp ilk somunları içeri itiyor.'],
      ['hamdi', 'Kırk beş yıldır bu fırında ekmek pişer. Kuyruk pişmez.'],
      [N, 'Yukarıdan, sokaktan, iki yüz kişinin uğultusu geliyor. Saat sabahın dördü.']],
      next: 'c1' },

    c1: { set: 'sokak', mood: 'gece', bolum: 'Bölüm 3 · Kuyruk', on: ['gamze'], lines: [
      [N, 'Telefon üçü elli geçe çalıyor. Gamze, uykulu ama sinirli: “Çadır kurmuşlar. Çadır! Fırının önüne. Gel, babamı tutamıyorum.”'],
      [N, 'Çarşıya indiğinde sokak başka bir sokak olmuş. Fırının kapısından köşeye kadar insanlar dizilmiş; kimi termosla, kimi katlanır sandalyeyle, kimi ördekli pijamayla.'],
      [N, 'Kuyruğun en başında bir genç, telefonunu kaldırmış canlı yayın yapıyor: “Sabahın dördü, Hamdi Fırını, ilk ekmeği ben alacağım!”'],
      ['gamze', 'Sen geldin, şimdi daha beter olacak. Hadi, arkadan gir.'],
      [N, 'Gamze’nin saçı dağınık, kaşındaki un bu sabah sağ kaşında. Arka kapıya giden dar aralıkta kolunu tutup duruyor.'],
      ['gamze', 'Dün gece poşet tuttun, babam sabaha kadar seni anlattı. “Elin hafif” dedi. Bunu kimseye demez.', 'tezgah_yardim'],
      ['gamze', 'Dün gece gittin. Neyse. Bugün gitme.', 'tezgah_git']],
      ipucu: 'Gamze kolunu tutuyor. Ne yapacağını görmek istiyor.',
      choices: [
        { t: '“Bugün gitmiyorum. Ne lazımsa söyle.”', to: 'c1b', set: 'c3_kal', guven: { gamze: +1 } },
        { t: '“Kuyruğa bir konuşayım, belki dağılırlar.”', to: 'c1b', set: 'c3_konus' }] },

    c1b: { set: 'sokak', mood: 'gece', on: ['gamze'], lines: [
      [N, 'Kuyruğa “Lütfen evinize gidin” diyorsun. Bir kahkaha kopuyor, biri “Ekmek almaya çıktık abi!” diye bağırıyor. Kuyruk bir adım bile kıpırdamıyor.', 'c3_konus'],
      [N, 'Gamze’nin peşinden arka kapıya yürürken kuyruktan biri kolunu tutuyor. Otuzlarında, elinde bir yüzük kutusu olan bir adam; yanındaki kadın uyuklamış, başı onun omzunda.'],
      [N, '“Kardeşim, bir dakika” diye fısıldıyor. “İlk buluşmamızda ikimiz de ekmeğin ucunu kavga ederek yemiştik. Ona burada evlenme teklif edeceğim. Şahit olur musun? Sen olursan hiç unutmaz.”'],
      ['gamze', 'Hayır. Hayır, babam bunu görürse kalp krizi geçirir. Fırının önünde nişan olmaz.'],
      [N, 'Adamın gözleri dolu dolu. Kadın uyanmak üzere.']],
      ipucu: 'Bir yabancının en önemli sabahı senin bir cevabına bağlı.',
      choices: [
        { t: '“Olurum. Ama ekmek gelince, kalabalığı kızdırmadan.”', to: 'c1c', set: 'nisan_sahit', guven: { doruk: +1 } },
        { t: '“Gamze haklı. Bunu sakin bir yerde yap, kardeşim.”', to: 'c1c', set: 'nisan_ret', guven: { gamze: +1 } }] },

    c1c: { set: 'sokak', mood: 'gece', on: ['gamze'], lines: [
      [N, 'Adam yüzüğü bir ekmek ucunun içine saklıyor. Kadın uyanıp ucu ısırınca dişi metale çarpıyor; bir an sessizlik, sonra çığlık. Kuyruk alkışlıyor, yirmi telefon havaya kalkıyor.', 'nisan_sahit'],
      [N, 'Gamze yüzünü avuçlarına gömüyor ama gülüyor. “Bunu babama sen anlatacaksın” diyor.', 'nisan_sahit'],
      [N, 'Adam başını sallıyor, kutuyu cebine koyuyor. “Haklısın” diyor. “Vapurda yaparım.” Kadın uyanıp “Ne oldu?” diye soruyor; adam “Hiç” diyor, gülümseyerek.', 'nisan_ret'],
      [N, 'Arka kapıdan içeri giriyorsunuz. Merdivenden aşağıdan, bodrumdan sıcak bir hava vuruyor yüzüne.']],
      next: 'c2' },

    c2: { set: 'mahzen', mood: 'yangin', on: ['hamdi'], lines: [
      [N, 'Fırının bodrumu sıcak ve karanlık. Taş fırının ışığı duvarlarda titriyor, un çuvalları köşede üst üste yığılmış.'],
      ['hamdi', 'Mayayı getir evlat. Rafta, kavanozda. Bu kalabalığa yeni hamur lazım.'],
      [N, 'Raflar kavanoz dolu. Hepsi birbirine benziyor. Hamdi Usta küreğiyle ateşi karıştırıyor; arkasını dönmüyor.']],
      next: 'g3ara' },

    g3ara: { set: 'mahzen', mood: 'yangin', lines: [
      [N, 'Fırının ışığında rafların arasında el yordamıyla arıyorsun.']],
      ipucu: 'Hamdi Usta’nın mayası kırk beş yaşında. Kimse dokunmasın diye bir şey yazılmıştır.',
      oyun: { tur: 'ara', soru: 'Hamdi Usta’nın mayasını bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sol_raf', ad: 'Eski kavanoz', t: 'Kapağında soluk bir kâğıt: “Dokunma. Saniye.” İçinde kabarmış, ekşi kokulu bir maya.' },
          { yer: 'kemer_yani', ad: 'Çerçeve', t: 'Duvarda solmuş bir fotoğraf: genç Hamdi ve yanında gülen bir kadın, fırının önünde. Arkasında “Saniye’yle, 1979” yazıyor.' },
          { yer: 'sag_raf', ad: 'Sağ raf', bos: true, t: 'Turşu kavanozları. Biri “Gamze, 2009, açma” diye etiketlenmiş.' },
          { yer: 'mum', ad: 'Mum', bos: true, t: 'Elektrik kesilince yakılan bir mum. Yanında kibrit yok.' },
          { yer: 'sandik', ad: 'Sandık', bos: true, t: 'İçinde eski bir radyo. Hâlâ çalışıyor, maç anlatıyor.' }] },
      choices: [
        { t: 'Mayayı buldun.', to: 'c2b', sonuc: 'tamam', set: 'g3_maya', adim: 'e3_firin.maya', guven: { hamdi: +1 } },
        { t: 'Mayayı bulamadın.', to: 'c2b', set: 'g3_maya_yok' }] },

    c2b: { set: 'mahzen', mood: 'yangin', on: ['hamdi'], lines: [
      [N, 'Kavanozu iki elinle getiriyorsun. Hamdi Usta kâğıda bakıyor, bir şey demiyor; ama kavanozu elinden alırken parmakları bir an seninkilere değiyor.', 'g3_maya'],
      ['hamdi', 'Saniye koymuştu o kâğıdı. Ben her sabah okurum. Kırk beş yıl.', 'g3_maya'],
      [N, 'Kavanozu bulamıyorsun. Hamdi Usta küreği bırakıp hiç bakmadan soldaki raftan doğru kavanozu alıyor. “Gözle bulunmaz” diyor. “Burunla bulunur.”', 'g3_maya_yok'],
      [N, 'Hamdi Usta mayayı hamura yediriyor, iki eliyle, ağır ağır. Sonra doğrulup sana bakıyor.'],
      ['hamdi', 'Sen hesap bilirsin. Söyle bakalım. Bu kalabalığa ne yapacağız?']],
      next: 'c3' },

    c3: { set: 'kafe', mood: 'safak', on: ['hamdi', 'gamze'], soru: 'Kuyruğu nasıl çözeceksiniz?', lines: [
      [N, 'Yukarı çıktığınızda güneş doğuyor. Kapının camına yüzlerini dayamış insanlar var. Gamze tezgâhın üstüne kira defterini açmış, kırmızı soru işaretlerine bakıyor.'],
      ['gamze', 'Bir sabahlık kuyruk iki aylık kira eder. Ama her sabah böyle olursa babam dayanamaz.'],
      ['hamdi', 'Ben kimseye fazla ekmek satmam. Herkes ne kadar yiyecekse o kadar.'],
      [N, 'İkisi de sana bakıyor. Kuyruğun başındaki genç camı tıklatıp “Ucunu da yedim!” diye bağırıyor; arkasındakiler gülüyor.'],
      [N, 'Kafandan üç hesap geçiyor. Hamdi Usta’nın usulü. Senin aklına gelen tuhaf bir fikir: herkes ucu istiyor, uçları ayrı satmak. Bir de yüzünün para ettiği gerçeği.']],
      ipucu: 'Bu sabah verdiğin karar bu fırının neyle anılacağını belirleyecek.',
      choices: [
        { t: '“Kişi başı bir ekmek. Ustanın usulü. Fiyat aynı.”', to: 'c3b', set: 'k3_kuyruk_kural', guven: { hamdi: +2 },
          buyuk: 'Hamdi Usta’nın usulünü seçtin. Fırın kalabalığa boyun eğmedi.' },
        { t: '“Uçları ayrı satalım. Kalanından ekmek kadayıfı yaparız. Hiçbir şey çöpe gitmez.”', to: 'c3b', set: 'k3_kuyruk_uc', guven: { gamze: +1 },
          buyuk: 'Ekmeğin ucunu ayrı sattırdın. Fırın bir fikir kazandı.' },
        { t: '“Torbaları ben imzalayayım. İmzalı torba iki katı fiyata. Kira bir haftada çıkar.”', to: 'c3b', set: 'k3_kuyruk_imza', guven: { gamze: +1, hamdi: -1 },
          buyuk: 'Ekmek torbalarına adını yazdın. Yüzün artık bir fiyatı olan şey.' }] },

    c3b: { set: 'kafe', mood: 'safak', on: ['hamdi', 'gamze'], lines: [
      [N, 'Gamze kapının camına bir kâğıt yapıştırıyor: “Kişi başı bir ekmek. Usta böyle istiyor.” Kuyruktan homurtu yükseliyor ama kimse gitmiyor.', 'k3_kuyruk_kural'],
      ['hamdi', 'İşte böyle. Ekmek herkese yetecek kadar yapılır, fazlası değil.', 'k3_kuyruk_kural'],
      [N, 'Hamdi Usta somunun ucunu bıçakla kesip avucunda tartıyor. “Uç” diyor, sanki ilk kez görüyormuş gibi. Gamze bir kartona kocaman harflerle yazıyor: “Uç: 15 TL.”', 'k3_kuyruk_uc'],
      ['gamze', 'Kadayıfı annemin tarifiyle yaparım. Babam yıllardır yapmadı, ağlar ama yer.', 'k3_kuyruk_uc'],
      [N, 'Önüne bir yığın kesekâğıdı ve bir keçeli kalem konuyor. İlk torbaya adını yazdığında kuyruk alkışlıyor. Hamdi Usta tezgâhın öbür ucuna geçip arkasını dönüyor.', 'k3_kuyruk_imza'],
      ['hamdi', 'Ekmeğe isim yazılmaz evlat. Ekmek zaten herkesindir.', 'k3_kuyruk_imza'],
      [N, 'Kapı açılıyor ve kalabalık içeri akıyor.']],
      next: 'c4' },

    c4: { set: 'sokak', mood: 'safak', on: ['doruk'], lines: [
      [N, 'Kuyruğun ortasında bir tüylü mikrofon görüyorsun. Doruk, elinde termosla, sırayla insanlara aynı soruyu soruyor: “Neden buradasınız?”'],
      [N, 'Seni görünce yaklaşıyor ama bir adım uzakta duruyor. Dünkü vapuru unutmamış.', 'doruk_suc'],
      [N, 'Seni görünce termosun kapağına çay doldurup uzatıyor.', '!doruk_suc'],
      ['doruk', 'Bak, bu kuyrukta Kadıköy’den gelen var, Esenyurt’tan gelen var. Bir kadın kocasıyla barışmak için gelmiş, “ucunu ona yedireceğim” diyor.'],
      ['doruk', 'Berk bugün gelmedi. Telefonu kapalı. Ben de kamerayı kendim tutuyorum, kadraj biraz kayık.'],
      [N, 'Mikrofonu sana doğru çeviriyor. Kırmızı ışık yanıyor.']],
      ipucu: 'Doruk kendi kanalını kurtarmaya çalışıyor. Sen de bir parça olabilirsin.',
      choices: [
        { t: 'Mikrofona konuş: “Gelen herkese teşekkürler. Bu fırın kırk beş yıllık.”', to: 'c4b', set: 'c3_doruk_konus', guven: { doruk: +1, hamdi: +1 } },
        { t: '“Kanalına çıkmam Doruk. Ama çayın için sağ ol.”', to: 'c4b', set: 'c3_doruk_ret' }] },

    c4b: { set: 'sokak', mood: 'safak', on: ['mujgan'], lines: [
      [N, 'Doruk’un kanalındaki video bir saatte yüz bin izleniyor. Altına biri “Sonunda orijinal kaynaktan” yazmış.', 'c3_doruk_konus'],
      [N, 'Doruk başını sallayıp mikrofonu indiriyor. Kuyruğa döndüğünde sesi yine neşeli ama omuzları biraz düşük.', 'c3_doruk_ret'],
      [N, 'Saat sekiz kırk. Telefon çalıyor ve ekranda Müjgan Hanım’ın adını görünce midene bir şey oturuyor. Bugün çarşamba. Kapanışın son günü.'],
      ['mujgan', 'Neredesiniz? Sekiz buçuk dedim. Doruk adlı birinin kanalında sizi canlı izliyorum şu an. Arkanızda bir fırın var.'],
      ['mujgan', 'Necdet Bey sormadı. Ben soruyorum.'],
      [N, 'Arkandan Gamze sesleniyor: “Poşetler bitti! Biri depodan getirsin!” Kuyruk büyüyor, Hamdi Usta tezgâhta tek başına.']],
      ipucu: 'Müjgan Hanım iki kez soru sormaz. Bu da bir şey sayılır.',
      choices: [
        { t: '“Geliyorum. Kırk dakikaya masamdayım.”', to: 'c5', set: 'is_git', guven: { mujgan: +1, gamze: -1 } },
        { t: '“Müjgan Hanım, bugün fırına lazımım. Yarım gün izin yazın, lütfen.”', to: 'c5', set: 'is_izin', guven: { gamze: +1 } },
        { t: '“Migren yine tuttu.”', to: 'c5', set: 'is_yalan', guven: { mujgan: -1 } }] },

    c5: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Müjgan Hanım “Bekliyorum” deyip kapatıyor. Önlüğü Gamze’ye uzatırken çarşının girişinden bir kamyonet sesi geliyor; işe gitmen biraz gecikecek.', 'is_git'],
      [N, 'Müjgan Hanım bir süre susuyor. “Yarım gün” diyor. “Yazıyorum. Kayda geçer.” Telefon kapanıyor.', 'is_izin'],
      [N, 'Müjgan Hanım hiçbir şey söylemeden kapatıyor. Hemen ardından ekrana bir mesaj düşüyor: “Canlı yayında migren görünmüyor.”', 'is_yalan'],
      [N, 'Dokuza doğru çarşının girişinde beyaz bir belediye kamyoneti duruyor. Yanında “Veteriner İşleri Müdürlüğü” yazıyor. İçinden önlüklü bir kadın ve elinde kafes taşıyan bir görevli iniyor.'],
      [N, 'Ucu fırının eşiğinde uzanmış güneşleniyor. Kadın elindeki kâğıda bakıyor: “Saldırgan sokak köpeği şikâyeti. Sarı, küpeli. Toplanacak.”'],
      [N, 'Gamze kapıdan fırlıyor. “Saldırgan mı? O köpek kırk yıllık müşterimizden daha kibar!”'],
      [N, 'Veteriner sana dönüyor; videodan tanıdığı belli. “Ekmeğinizi alan köpek bu mu?” diye soruyor. “Şikâyet dün gece gelmiş. Bir şirket adına.”']],
      next: 'g3kanit' },

    g3kanit: { set: 'sokak', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Görevli kafesin kapağını açıyor. Ucu kuyruğunu sallayarak kafese bakıyor; ne olduğunu anlamıyor.']],
      ipucu: 'Belediyenin küpesi taşıyan bir köpek zaten kayıtlıdır.',
      oyun: { tur: 'kanit', kim: 'gamze', soru: 'Veterinere ne gösteriyorsun?', esyalar: [
        { id: 'kupe', ad: 'Küpe numarası', t: 'Sarı küpe: 3417. Belediyenin kendi kaydı.', sonuc: 'dogru', tepki: 'Veteriner tabletine numarayı yazıyor. “Aşıları tam, kısır, sakin diye not düşülmüş” diyor. “Bizim kayıtta saldırgan değil.”' },
        { id: 'video', ad: 'İskele videosu', t: 'Ucu ekmeği kapıp kaçıyor.', sonuc: 'yanlis', tepki: 'Veteriner videoyu izleyip gülüyor ama kâğıdı bırakmıyor. “Hırsız ama saldırgan mı, bilemem.”' },
        { id: 'kurdele', ad: 'Kurdele', t: 'Şükran Teyze’nin yazdığı “Ucu”.', sonuc: 'komik', tepki: 'Veteriner kurdeleyi okuyor. “Adı da var” diyor. “Adı olan köpek sokak köpeği sayılır mı, bakalım.”' }],
        sonucMetni: { dogru: 'Kayıt temiz. Şikâyetin sahibi bir şirket: “Viral Medya, Maslak, kat on dört.”', yanlis: 'Veteriner kâğıdı imzalamak üzere.', komik: 'Gamze gülmemek için dudağını ısırıyor.' } },
      choices: [
        { t: 'Ucu’nun kaydını gösterdin.', to: 'c5b', sonuc: 'dogru', set: 'g3_kayit', adim: 'e3_firin.ucu' },
        { t: 'Veteriner seni dinledi.', to: 'c5b', set: 'g3_kayit_yok' }] },

    c5b: { set: 'sokak', mood: 'safak', on: ['gamze'], soru: 'Ucu nereye gidecek?', lines: [
      [N, 'Veteriner tabletini kapatıyor. “Şikâyeti yapan Viral Medya diye bir şirket” diyor. “Maslak, on dördüncü kat. Köpeğin bir videonuzda olduğu yazılmış. Garip, değil mi?”', 'g3_kayit'],
      [N, 'Veteriner kâğıdı katlıyor. “Kanun kanun” diyor. “Şikâyet varsa götürürüz, ya da biri geçici bakım formu imzalar.”', 'g3_kayit_yok'],
      [N, 'Veteriner sana bir form uzatıyor. “Ya geçici bakımı siz üstlenirsiniz ya da Sarıyer’deki bakımevine gider. Orası iyidir, ama kalabalıktır.”'],
      [N, 'Ucu kafesin önünde oturmuş, başını yana eğip seni izliyor.'],
      ['gamze', 'Fırına alamam. Babam hijyen der, gece de çarşıda bekçi yok. Ama sen…']],
      ipucu: 'Bu karar Ucu’nun birkaç haftasını belirleyecek. Belki daha fazlasını.',
      choices: [
        { t: 'Formu imzala. “Benimle kalsın. Annem bayılır.”', to: 'c6', set: 'k3_ucu_eve', guven: { gamze: +1, anne: -1 },
          buyuk: 'Ucu’nun geçici bakımını üstlendin. Artık evde bir köpek var.' },
        { t: '“Bakımevine gitsin. Orada güvende olur. Ben ziyaret ederim.”', to: 'c6', set: 'k3_ucu_belediye',
          buyuk: 'Ucu Sarıyer’deki bakımevine gitti. Ona söz verdin.' }] },

    c6: { set: 'kafe', on: ['tuna', 'hamdi'], lines: [
      [N, 'Formu imzalıyorsun. Veteriner Ucu’nun boynuna yeni bir tasma takıyor. Ucu tasmayı koklayıp başını senin dizine yaslıyor.', 'k3_ucu_eve'],
      [N, 'Görevli Ucu’yu kucaklayıp kafese koyuyor. Ucu itiraz etmiyor, yalnızca kamyonet kalkarken camdan sana bakıyor. Gamze arkasını dönüp fırına giriyor.', 'k3_ucu_belediye'],
      [N, 'Öğleye doğru fırına beyaz spor ayakkabılı biri giriyor. Tuna, yanında lacivert takım elbiseli, yaka kartında başak logosu olan bir kadınla.'],
      ['tuna', 'Hamdi Usta! Sizinle tanışmak bir onur. Altın Başak’tan Leyla Hanım, kendisi zincirin pazarlama direktörü.', 'k2_kart_al'],
      ['tuna', 'Hamdi Usta! Kartımı yırtan arkadaşımız da burada, harika. Altın Başak’tan Leyla Hanım, zincirin pazarlama direktörü.', 'k2_kart_yirt'],
      [N, 'Leyla Hanım bir dosya açıyor. İçinde parlak bir reklam taslağı var: paketli, dilimli bir ekmeğin üstünde “Ucunu Da Yedim Ekmeği · Hamdi Usta Tarifiyle” yazıyor.'],
      ['tuna', 'Fırının adı, tarifin adı, sizin bıyığınız. Karşılığında yüksek bir bedel. Kira sorunu da kalmaz, değil mi Gamze Hanım?'],
      [N, 'Gamze’nin yüzü bembeyaz oluyor. Kira meselesini kimseye anlatmadığını biliyorsun.']],
      next: 'c6b' },

    c6b: { set: 'kafe', on: ['hamdi', 'tuna', 'gamze'], lines: [
      [N, 'Hamdi Usta dosyaya bakmıyor bile. Ellerini önlüğüne siliyor.'],
      ['hamdi', 'Benim tarifim yok. Un, su, tuz, maya. Bir de Saniye. Onu satamam.'],
      [N, 'Tuna gülümsüyor, gülümsemesi biraz geç geliyor. Kartını tezgâhın üstüne bırakıp çıkıyor. Kapıda sana dönüyor: “Bu teklif yükselecek. Hep yükselir.”'],
      [N, 'Kapı kapanınca Gamze sana dönüyor. “Kirayı nereden biliyor?” diye soruyor, sesi titreyerek. “Bunu babama bile söylemedim.”']],
      ipucu: 'Gamze sana bir sır vermişti. Şimdi o sırrın nereye gittiğini soruyor.',
      choices: [
        { t: '“Ben söylemedim. Ama Hamdi Usta’ya söyleme vakti geldi.”', to: 'c6c', set: 'altin_soyle', guven: { gamze: +1, hamdi: +1 }, adim: 'e3_firin.gamze' },
        { t: '“Ben söylemedim. Babana da söylemeyelim, bir yolunu buluruz.”', to: 'c6c', set: 'altin_sakla', guven: { gamze: +1 } }] },

    c6c: { set: 'kafe', on: ['hamdi', 'gamze'], lines: [
      [N, 'Gamze uzun bir süre sana bakıyor, sonra defteri babasının önüne koyuyor. Hamdi Usta kırmızı soru işaretlerini tek tek okuyor. Hiçbir şey demeden fırına iniyor.', 'altin_soyle'],
      ['gamze', 'Bir saat sonra çıkar. Hep böyle yapar. Aşağıda hamura konuşur.', 'altin_soyle'],
      [N, 'Gamze başını sallıyor, defteri çekmeceye kilitliyor. “Bir yolunu bulursan söyle” diyor. “Benim aklım bitti.”', 'altin_sakla'],
      [N, 'Akşama doğru kuyruk eriyor. Son ekmek beşte satılıyor. Gamze kapının camındaki kâğıdı indirip katlıyor, cebine koyuyor.']],
      next: 'c6d' },

    c6d: { set: 'kafe', on: ['gamze', 'hamdi'], lines: [
      [N, 'Gamze tezgâhın üstüne bir tepsi ekmek kadayıfı koyuyor. Uçlardan kalan içler kaymakla buluşmuş. Hamdi Usta bir çatal alıp yiyor, sonra pencereye dönüp uzun süre dışarı bakıyor.', 'k3_kuyruk_uc'],
      [N, 'Önündeki son torbaya adını yazıyorsun; bu yüz yirmi yedinci. Parmakların keçeli kalemden mor olmuş. Gamze kasadaki parayı sayıyor, Hamdi Usta saymıyor.', 'k3_kuyruk_imza'],
      [N, 'Hamdi Usta son tepsiyi fırından çıkarıp tezgâha bırakıyor. Kişi başı bir ekmek; altı yüz kişi, altı yüz ekmek. Bir tane bile artmamış.', 'k3_kuyruk_kural'],
      ['gamze', 'Bugün iki aylık kirayı çıkardık. Ama yarın yine böyle olursa ben ölürüm.'],
      ['hamdi', 'Ölmezsin. Annen de ilk yıl böyle derdi.'],
      [N, 'Gamze babasına bakıyor; annesinden en son ne zaman bahsettiklerini hatırlamaya çalışıyor gibi. Sonra sana dönüyor.'],
      ['gamze', 'Yarın da gelir misin? Saat dörtte.']],
      ipucu: 'Saat dört, muhasebecinin uyuduğu saat.',
      choices: [
        { t: '“Gelirim. Alarmı üçe kurarım.”', to: 'c7', set: 'yarin_gel', guven: { gamze: +1 } },
        { t: '“Yarın işe gitmem lazım. Ama akşam uğrarım.”', to: 'c7', set: 'yarin_aksam' }] },

    c7: { set: 'ev', mood: 'gece', son: true, on: ['anne'], lines: [
      [N, 'Eve girdiğinde Ucu salonun ortasında, sırtüstü yatıyor. Annen kanepede, bir eli köpeğin karnında, öbür elinde tebeşir.', 'k3_ucu_eve'],
      ['anne', 'Bir köpek getirdin ve bana sormadın. Neyse ki iyi dinliyor. “De” bağlacını iki dakikada anladı.', 'k3_ucu_eve'],
      [N, 'Eve girdiğinde annen kanepede, telefonunda Sarıyer bakımevinin sayfasına bakıyor. Bir fotoğrafta, bir kafesin köşesinde, sarı bir köpek kıvrılmış yatıyor.', 'k3_ucu_belediye'],
      [N, 'Annenin üstünde lacivert bir tişört var: “UCUNU DA YEDİM”. Kargodan çıkmış, katlanma izleri duruyor.', 'sahte_siparis'],
      [N, 'Annenin üstünde lacivert bir tişört var: “UCUNU DA YEDİM”. Tezgâhtan aldığın; bir beden büyük.', 'tezgah_al'],
      [N, 'Annen telefonunu sana çeviriyor. Senin cümlen üzerine anlattığı ders, sahte resmi hesapta dört saniyelik bir video olarak paylaşılmış. Annenin sesi kesilmiş, üstüne müzik konmuş, köşede “@ucunudayedim.resmi” logosu var.', 'anne_ders_evet'],
      [N, 'Annen telefonunu sana çeviriyor. Sahte resmi hesap bu akşam yeni bir video koymuş: kuyruğun dört saniyelik bir görüntüsü, altında “Resmi ekmeğimiz yakında marketlerde.”', 'anne_ders_hayir'],
      ['anne', 'Bu benim sesim değil. Bu benim dersim de değil. Kim bunlar?'],
      [N, 'Annen gözlüğünü çıkarıp masaya bırakıyor. Otuz yıl sınıfta kopya çekenleri yakalamış birinin yüzüyle ekrana bakıyor.'],
      ['anne', 'Yarın bir ders daha çekeceğim. Konusu “intihal.” Başkasının cümlesini kendininmiş gibi kullanmak. Kimin hakkında olduğunu söylemem, ama anlayan anlar.'],
      [N, 'Tam o sırada Necdet Bey’den mesaj geliyor: “Cuma Sarıyer. Sabah yedi. Pijamanı unutma.”', 'k2_reklam_evet'],
      [N, 'Tam o sırada Necdet Bey’den mesaj geliyor: “Dublörü bulduk. Cuma Sarıyer’de çekim. Gelip bir bakar mısın? Kendini görmek istersin.”', 'k2_reklam_hayir']],
      gelecek: 'Sarıyer’de havaya yastıklar uçacak, bir yatak devrilecek ve bir çatı katında kablosu bantlı bir kulaklık bulacaksın.' }
  }
};
