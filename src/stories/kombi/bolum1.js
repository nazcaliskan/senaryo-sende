import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 1: "Kombi Öldü"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/KOMBI_KANON.md
// Mekânlar: ev (Cihangir'deki dairen), apartman (merdiven), sokak (yokuş, minibüs).
// KARAKTERLER: arda, bulent (grupta), selin (telefonda), anne (telefonda), ceren, yigit.
// Ölçerler: ceren, arda (kalp), selin, yigit, hesap (güven).
// Büyük kararlar: k1_tweet_at / k1_tweet_sil (a0), k1_video_bul / k1_video_unut (a6, süreli).
// Sonraki bölümlerin okuduğu küçük bayraklar: arda_yardim, ceren_kahve, ceren_izle, ceren_laf.

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'k1_sicak', ad: 'Bu gece donma', alt: 'Eksi yedi derece, ölü bir kombi ve tavanından su damlatan bir komşu. Sabaha sıcak çıkmak senin elinde.',
      adimlar: [{ id: 'vana', ad: 'Üst kattaki sızıntıyı durdur' }, { id: 'usta', ad: 'Aynı gün bir usta bul' }, { id: 'alet', ad: 'Ustaya aletleri doğru sırayla uzat' }],
      gerek: 2,
      odul: { guven: { yigit: +1 }, not: 'Yiğit sana daha çok güveniyor · sezon ipucu: kombiler hep İstanbul’da, ev sahipleri hep Antalya’da.' } }],
  nodes: {
    g1soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Sekiz ay önce, bir telefon ekranında titrek bir video dönüyor. Bir mutfakta, açık bir kombinin önünde iş tulumlu genç bir kadın telefona bağırıyor.'],
      [N, '“Parça yok diyorum, yok! Babam olsa bulurdu!” Videonun üstünde tek bir cümle var: “Babasının dükkânını kızı batırıyor.”'],
      [N, 'Video dört milyon kez izleniyor. Paylaşan hesabın yüzü yok, yalnızca bir adı var: KiraciGunlugu.'],
      [N, 'O hesabı yöneten kişi bu gece kendi evinde donuyor ve sabah kapısını kimin çalacağını henüz bilmiyor.']],
      next: 'a0' },

    a0: { set: 'ev', mood: 'gece', bolum: 'Bölüm 1 · Kombi Öldü', soru: 'Bu tweet gidecek mi?', lines: [
      [N, 'Saat ikiyi kırk geçiyor. Dışarıda eksi yedi derece var, içerisi de pek farklı değil; Cihangir’deki 1962 yapımı apartmanın üçüncü katında iki battaniyenin altındasın.'],
      [N, 'Başında bere var. Banyodaki kombinin ekranında kırmızı bir E04 yanıp sönüyor. Kılavuz “yetkili servisi arayınız” diyor, yetkili servis de gece üçte telefon açmıyor.'],
      [N, 'Gündüzleri serbest metin yazarısın. Bu hafta bir yoğurt markasına “sabahın en beyaz hâli” cümlesini sattın.'],
      [N, 'Geceleri ise kimsenin bilmediği bir hesabın var: dört yüz bin takipçili @KiraciGunlugu. Ev sahiplerini, ustaları, aidat toplantılarını tiye alıyorsun. Annen bile bilmiyor.'],
      [N, 'Ekranda gönderilmeyi bekleyen bir cümle duruyor: “Kombim öldü, ev sahibim Antalya’da güneşleniyor. Beni beş bin yıl sonra Ötzi gibi buzun içinde bulursanız müzeye koyun.”'],
      [N, 'Komik olduğunu biliyorsun. Ama ev sahibin Nadir Bey de seni takip ediyor olabilir; hesabın kimin olduğunu kimse bilmiyor, o da bilmiyor.']],
      ipucu: 'Bu cümleyi okuyanlardan biri, yakında kapında olacak.',
      choices: [
        { t: 'Gönder. Bu gece dört yüz bin kişi seninle birlikte üşüsün.', to: 'a0b', set: 'k1_tweet_at', guven: { hesap: +1 },
          buyuk: 'Ötzi tweet’i yayında. Takipçilerin bunu unutmayacak.' },
        { t: 'Sil. Bu gece kimse senin donduğunu bilmesin.', to: 'a0b', set: 'k1_tweet_sil',
          buyuk: 'Tweet’i sildin. Hesap bu gece sessiz kaldı.' }] },

    a0b: { set: 'ev', mood: 'gece', lines: [
      [N, 'Tweet gidiyor. Beş dakika içinde bin beğeni geliyor; biri “Ötzi kardeşim dayan” yazmış, biri kendi kombisinin de E04 verdiğini söylüyor. Battaniyenin altında gülüyorsun ama ısınmıyorsun.', 'k1_tweet_at'],
      [N, 'Cümleyi siliyorsun. Hesap sessiz kalıyor, bildirimler susuyor. Kendini biraz yalnız hissediyorsun ama bu gece üşümeyi bile yazmak istemiyorsun.', 'k1_tweet_sil'],
      [N, 'Tam o sırada tavandan bir damla düşüyor, yatağın hemen yanındaki parkeye. Sonra bir tane daha.'],
      [N, 'Telefonun fenerini yukarı tutuyorsun. Tavanın köşesinde kahverengi bir leke büyüyor ve ortasından su sızıyor. Üst kattan, dört numaradan geliyor.'],
      [N, 'Dört numaraya altı ay önce biri taşındı. Yüzünü hiç görmedin ama sesini her gece duyuyorsun: bir çello, hep aynı parça, hep aynı notada kesiliyor.'],
      [N, 'Şimdi de çalıyor. Montunu giyip battaniyeyi omzuna alıyorsun ve merdivenden yukarı çıkıp zile basıyorsun.']],
      next: 'a1' },

    a1: { set: 'apartman', mood: 'gece', on: ['arda'], lines: [
      [N, 'Çello tam o notada susuyor. Kapıyı otuzlarının başında, saçı dağınık, iki ayağında iki ayrı renk çorap olan bir adam açıyor. Elinde hâlâ yayı var.'],
      ['arda', 'Çok mu yüksek çaldım? Kusura bakmayın. Bu apartmanda kimse kimseye bir şey demiyor, ben de kimseyi rahatsız etmiyorum sanıyordum.'],
      [N, 'Tavanını, lekeyi, damlayan suyu anlatıyorsun. Adamın yüzü önce boş kalıyor, sonra gözleri büyüyor ve içeri koşuyor. Arkasından giriyorsun.'],
      [N, 'Daire seninkinin aynısı, yalnızca her yer nota ve kitap dolu. Salonun köşesindeki peteğin vanasından ince bir su fışkırıyor; altına konan tencere çoktan taşmış.'],
      ['arda', 'Kombi durunca peteğin havasını almak istedim, bir videoda gördüm. Vana elimde kaldı. Sonra ne yapacağımı bilemedim, çalmaya devam ettim.'],
      [N, 'Adının Arda olduğunu, bir orkestrada çello çaldığını söylüyor. Elini uzatırken yayı uzattığını fark edip kızarıyor. Su senin tavanına akmaya devam ediyor.']],
      ipucu: 'Gece üçte bir yabancıyla tanışıyorsun. Nasıl tanıştığınızı ikiniz de hatırlayacaksınız.',
      choices: [
        { t: 'Bezi kap, mutfaktaki ana vanayı bul ve kapat.', to: 'a1b', set: 'arda_yardim', guven: { arda: +2 }, adim: 'k1_sicak.vana' },
        { t: '“Videoyla petek mi açılır? Tavanım çürüdü!”', to: 'a1b', set: 'arda_kiz', guven: { arda: -1 } },
        { t: '“Çellon güzel ama tavanım ağlıyor. İkisini aynı anda dinlemek zorunda mıyım?”', to: 'a1b', set: 'arda_saka', guven: { arda: +1 } }] },

    a1b: { set: 'apartman', mood: 'gece', on: ['arda'], lines: [
      [N, 'Bezi vanaya sarıyorsun, sonra mutfak tezgâhının altında ana vanayı bulup kapatıyorsun. Fışkırma duruyor. Arda “Nereden bildin?” diye soruyor. “Kiracıyım” diyorsun, “kiracılar bilir.” İlk kez gülüyor.', 'arda_yardim'],
      [N, 'Arda başını önüne eğiyor. “Haklısın” diyor, “tavanının boyasını ben öderim.” Mutfaktan bir havlu getirip vanaya sarıyor. Su azalıyor ama durmuyor, Arda da yüzüne bakmıyor.', 'arda_kiz'],
      [N, 'Arda bir an duruyor, sonra kahkahayı basıyor. “Tavanın ağlıyor” diye tekrarlıyor, “bunu bir yere yazmalıyım.” Sonra ciddileşip vanayı havluyla sarıyor ve ana vanayı birlikte buluyorsunuz.', 'arda_saka']],
      next: 'a1c' },

    a1c: { set: 'apartman', mood: 'gece', on: ['arda'], lines: [
      [N, 'Su duruyor. Arda ıslak çoraplarıyla kapının önündeki basamağa oturuyor, sen de yanına oturuyorsun. Merdivenin soğuğu montun içinden geçiyor.'],
      ['arda', 'Her gece aynı parçayı çalıyorum, biliyorum. Duvardan duyuyorsundur.'],
      [N, '“Hep aynı yerde duruyorsun” diyorsun. “Tam güzelleşecekken.”'],
      ['arda', 'Fark ettin mi? Herkes “yine mi” der, kimse “neden orada duruyorsun” demez.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Neden peki?', y: 1, cevap: 'Anlatırım. Bir gün.' }, { t: '(sus)', y: 0 }, { t: 'Uykum var ama.', y: -1, cevap: 'Haklısın. Gece üç.' }] }],
      next: 'g1arda' },

    g1arda: { set: 'apartman', mood: 'gece', on: ['arda'], lines: [
      ['arda', 'Hocam ölmeden önce bu parçanın sonunu bana vermedi. “Bir gün birine çalarsın, o zaman bitirirsin” dedi.'],
      ['arda', 'Ben de kimseye çalmadım. On iki yıl oldu.'],
      [N, 'Merdivenin otomatik ışığı bir tık sesiyle sönüyor. Karanlıkta ikiniz de kıpırdamıyorsunuz. Arda’nın gülmeye çalıştığını sesinden anlıyorsun.'],
      ['arda', 'Taşındığımdan beri bu apartmanda kimse o düğmeye basmıyor. Ben de karanlıkta oturmaya alıştım.'],
      [N, 'Elini duvarda gezdirip düğmeyi buluyorsun. Işık yanınca Arda gözlerini kısıyor, sonra sana bakıyor. Çorabından hâlâ su damlıyor.'],
      ['arda', 'Yarın sana bir çay borçluyum. Tavanın borcunu da sonra konuşuruz.'],
      [N, 'Kendi kapına inerken cebinde telefonun titriyor. Saat üç buçuk ve ekranda Selin’in adı var.']],
      next: 'g1selin' },

    g1selin: { set: 'ev', mood: 'gece', lines: [
      [N, 'Selin en yakın arkadaşın, bir fenomen ajansında menajer. Hesabın şifresini senden başka bilen tek kişi o; iki yıl önce bir şarap gecesinde kendin vermiştin.']],
      ipucu: 'Selin her şeyi bir fırsat olarak görür. Ona neyi gösterdiğine dikkat et.',
      oyun: { tur: 'sohbet', kim: 'selin', soru: 'Selin gece üç buçukta yazıyor.', akis: [
        ['selin', 'uyumadığını biliyorum. hesap hareketlendi', 'k1_tweet_at'],
        ['selin', 'uyumadığını biliyorum. bu gece neden hiç yazmadın', 'k1_tweet_sil'],
        ['selin', 'kombi mi bozuldu yoksa yine ev sahibi mi'],
        { secenek: [
          { t: 'Kombi öldü. Eksi yedi. Bereyle yatıyorum.', y: 1, cevap: [['selin', 'bereli bir selfie at, içerik bu'], ['selin', 'şaka şaka. iki yorgan al üstüne']] },
          { t: 'Bir şey yok, uyu sen.', y: 0, cevap: [['selin', 'gece üçte bir şey yok diyen uyumaz']] },
          { t: 'Hesabı bırakmayı düşünüyorum galiba.', y: -1, cevap: [['selin', 'DUR'], ['selin', 'gece üçte hayati karar verilmez. sabah konuşuruz']] }] },
        ['selin', 'bu arada bir marka yazdı. iş birliği istiyorlar'],
        ['selin', 'büyük marka. sabah anlatırım'],
        { secenek: [
          { t: 'Hangi marka?', y: 0, cevap: [['selin', 'sabah dedim. ama büyük, çok büyük']] },
          { t: 'Marka işine girmem, biliyorsun.', y: 1, cevap: [['selin', 'kombin bozukken söylemesi kolay']] },
          { t: 'Kaç para?', y: -1, cevap: [['selin', 'işte benim yazarım'], ['selin', 'sabah']] }] }],
        sonucMetni: { iyi: 'Selin bir yorgan emojisi yolluyor, sonra bir tane daha.', orta: 'Selin “sabah” yazıp çevrimdışı oluyor.', kotu: 'Selin uzun süre “yazıyor” görünüyor, sonra hiçbir şey yazmadan çıkıyor.' } },
      choices: [
        { t: 'Selin’le iyi bir yazışma oldu.', to: 'a2', sonuc: 'iyi', guven: { selin: +1 } },
        { t: 'Selin’le yazıştın.', to: 'a2', set: 'g1_selin_yazisti' }] },

    a2: { set: 'ev', mood: 'gece', on: ['bulent'], lines: [
      [N, 'Selin çıkar çıkmaz apartmanın WhatsApp grubu canlanıyor. Yazan, yönetici Bülent Abi.'],
      ['bulent', 'Arkadaşlar uyanık olan var mı? Benim kombi E04 veriyor.'],
      ['bulent', 'Bu tesadüf değil. Doğalgaz şirketi basıncı düşürüyor, sayaçları değiştirmek için. Haberlerde söylemezler.'],
      ['bulent', 'Kimse usta çağırmasın. Ben sabah şirketi arayıp dilekçe vereceğim.'],
      [N, 'Bülent Abi elli beş yaşında, emekli bir trafik polisi. Asansör bozulsa da kedisi kaybolsa da arkasında doğalgaz şirketini görür.'],
      [N, 'Grupta on iki daire var, mesajlar okunuyor ama kimse cevap yazmıyor. Seninki de E04, Arda’nınki de bozuk, Bülent Abi’ninki de. Belki gerçekten bir şey vardır, belki de yalnızca eksi yedi derecedir.']],
      ipucu: 'Bu grubu herkes okuyor ama kimse yazmıyor. İlk yazan sen olabilirsin.',
      choices: [
        { t: 'Yaz: “Benimki de E04. Sabah birlikte usta çağıralım mı?”', to: 'a2b', set: 'grup_yaz', guven: { arda: +1 } },
        { t: 'Hiçbir şey yazma. Gece dörtte doğalgaz komplosu tartışılmaz.', to: 'a2b', set: 'grup_sus', guven: { hesap: +1 } },
        { t: 'Yaz: “Bülent Abi, şirket kombinin içine nasıl giriyor?”', to: 'a2b', set: 'grup_bulent', guven: { hesap: +1, arda: +1 } }] },

    a2b: { set: 'ev', mood: 'safak', on: ['bulent', 'arda'], lines: [
      ['arda', 'Petek benim suçum, masrafını ben öderim. Ama evet, usta çağıralım. Birlikte belki ucuza gelir.', 'grup_yaz'],
      ['bulent', 'Usta mı? Sakın! Ama yetkili servis olursa olur, yetkili servis devlete bağlı.', 'grup_yaz'],
      [N, 'Bülent Abi üç mesaj daha atıyor, cevapsız. Sonra kırk saniyelik bir ses kaydı geliyor; açmıyorsun.', 'grup_sus'],
      ['bulent', 'Borudan giriyorlar! Akıllı kombilere sinyal gönderiyorlar, haberin yok mu?', 'grup_bulent'],
      [N, 'Arda altına gülen bir yüz atıp hemen siliyor. İki numaradan biri de gülen bir yüz atıyor ve silmiyor. Bülent Abi “Gülün siz” yazıyor, “sonra ben demiştim dersiniz.”', 'grup_bulent'],
      [N, 'Bir saat kadar uyuyorsun, belki daha az. Sabah yedide telefon çalıyor: annen, İzmir’den, görüntülü.'],
      [N, 'Ekranda annenin yüzü var, arkasında güneş. Seni görünce kaşları kalkıyor. “Sen neden bereyle yatıyorsun?”']],
      next: 'a3' },

    a3: { set: 'ev', mood: 'safak', on: ['anne'], soru: 'Kimi çağıracaksın?', lines: [
      ['anne', 'Kombi mi bozuldu? Ben sana demedim mi, o eski apartmanda oturulmaz. Gel İzmir’e, burada kombiye bile gerek yok.'],
      ['anne', 'Yetkili servisi ara ama. Sakın merdiven altı birine verme. Komşunun oğlununkini bir usta yapmış, ertesi gün patlamış!'],
      [N, 'Annenin her hikâyesinde bir şey patlar. Yetkili servisi arıyorsun; yirmi dakika bekleme müziğinden sonra bir kadın sesi ilk randevunun dokuz gün sonra olduğunu söylüyor.'],
      [N, 'Kapının altından bir el ilanı sıkıştırılmış, sararmış, köşesi yırtık: “Usta Kemal Isı · Kombi, Petek, Tesisat · Aynı Gün Servis · 1987’den beri.”', '!k1_tweet_at'],
      [N, 'Gece tweet’inin altına biri yazmış: “Bağımsız usta çağır, aynı gün gelir. Cihangir’de Usta Kemal Isı var, çok iyi.” Kapının altında da aynı dükkânın sararmış bir ilanı duruyor.', 'k1_tweet_at'],
      [N, 'Annen ekranda bekliyor. Yetkili servis dokuz gün sonra gelecek, ilandaki usta bugün.']],
      ipucu: 'Garanti mi, sıcak su mu? İkisini birden bugün bulamazsın.',
      choices: [
        { t: 'İlandaki numarayı ara. Eksi yedide garanti beklenmez.', to: 'a3b', set: 'usta_bagimsiz', adim: 'k1_sicak.usta' },
        { t: '“Anne, madem bu kadar biliyorsun, İzmir’den bana bir usta bul.”', to: 'a3b', set: 'usta_anne', adim: 'k1_sicak.usta', guven: { hesap: +1 } },
        { t: 'Dokuz gün sonrasına randevu al. Annen haklı, garanti önemli.', to: 'a3b', set: 'usta_yetkili', guven: { arda: +1 } }] },

    a3b: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Numarayı arıyorsun. İkinci çalışta sert, kısa bir kadın sesi açıyor; arkada bir motor çalışıyor. “Usta Kemal Isı. Adres, marka, hata kodu?” Söylüyorsun. “E04, ateşleme. Kırk dakikaya oradayım.” Telefon kapanıyor.', 'usta_bagimsiz'],
      [N, 'Annen önce şaşırıyor, sonra gözleri parlıyor. On dakika sonra mesaj atıyor: “Komşunun kızının kayınbiraderi Cihangir’de usta! Kemal Usta. Ama artık kızı bakıyormuş. Aradım, geliyorlar.”', 'usta_anne'],
      [N, 'Randevuyu alıyorsun: dokuz gün sonra, sabah dokuz ile akşam altı arası. Annen “Aferin” deyip kapatıyor.', 'usta_yetkili'],
      [N, 'Yarım saat sonra kapı çalıyor. Arda, elinde aynı ilanla. “Bunu benim kapıma da atmışlar” diyor. “Aradım, ikimizinkine de bakacaklarmış. Senin de bakılsın mı?” Başını sallıyorsun.', 'usta_yetkili'],
      [N, 'Kırk dakika sonra sokaktan bir korna sesi geliyor. Pencereden bakıyorsun: dar yokuşta, iki arabanın arasına sıkışmış eski, beyaz bir minibüs duruyor.']],
      next: 'a4' },

    a4: { set: 'sokak', mood: 'safak', on: ['ceren', 'yigit'], lines: [
      [N, 'Minibüsten tulumunun üstüne mont giymiş, kısa saçlı bir kadın iniyor. Elinde kocaman, kırmızı bir alet çantası var; bir eldiveni ağzında, öbürünü giymeye çalışıyor.'],
      [N, 'Arkasından on dokuz yaşlarında, sırık gibi, bereli bir çocuk iniyor. Bir elinde boru anahtarı, öbüründe telefon; ekrana bakarak yürürken kaldırıma takılıyor ama düşmüyor.'],
      ['ceren', 'Yiğit, telefon cebe. Kombinin içine telefona bakarak girersen kombi seni yer.'],
      ['yigit', 'Ustam bir saniye, bir hesap var, gece kombiyle ilgili bir şey atmış, Ötzi falan, çok komik...', 'k1_tweet_at'],
      ['yigit', 'Ustam bir saniye, takip ettiğim hesap bu gece hiç yazmadı, merak ettim...', 'k1_tweet_sil'],
      [N, 'Kadın çırağının telefonunu elinden alıp kendi cebine koyuyor. Çocuk itiraz etmiyor, alışmış belli. Sonra kapına yürüyüp seni baştan aşağı süzüyor: bere, mont, mor gözaltları.'],
      ['ceren', 'E04 siz misiniz? Ben Ceren, ustayım. Çay varsa iyi olur, yoksa da olur. Kombi nerede?'],
      [N, 'Elleri nasırlı, tırnakları kısa, birinin kenarında siyah bir yağ izi var. Koridordan geçerken tavandaki lekeye bir saniye bakıyor ve hiçbir şey sormuyor.']],
      next: 'a4b' },

    a4b: { set: 'apartman', mood: 'safak', on: ['ceren', 'bulent'], lines: [
      [N, 'Tam içeri girecekken üst kattan terlik sesleri geliyor. Bülent Abi pijamasının üstüne geçirdiği kabanla merdivenden iniyor, kucağında tekir bir kedi var.'],
      ['bulent', 'Hanımefendi, siz kimsiniz? Yetkili misiniz? Bu binaya yetkisiz kimse girmez, doğalgaz şirketi bunu bekliyor.'],
      ['ceren', 'Yetkili değilim amca, ustayım. Kombiniz E04 veriyorsa kapınızı açık bırakın, çıkışta bakarım.'],
      [N, 'Bülent Abi ağzını açıyor ama bir şey söyleyemiyor. Kedisi kucağından atlayıp Ceren’in alet çantasını kokluyor, sonra yanına oturuyor.'],
      ['bulent', 'Paşa, gel buraya. Paşa kimseye gitmez normalde.'],
      [N, 'Ceren kediye bakmadan çantasını alıp içeri giriyor. Bülent Abi bir süre sahanlıkta kalıyor, sonra kapısını aralık bırakıp yukarı çıkıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Çok iyi usta, abi.', y: 1, cevap: 'Göreceğiz bakalım.' }, { t: '(gül)', y: 0 }, { t: 'Haklı aslında abi.', y: -1, cevap: 'Tabii haklıyım.' }] }],
      next: 'g1sira' },

    g1sira: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      ['ceren', 'Yiğit, dinle. Önce gaz, sonra elektrik, sonra kapak. Fener, en son da yedilik. Siz de dinleyin, yardım edecekseniz.']],
      ipucu: 'Ceren önce güvenliği düşünür, aleti sonra.',
      oyun: { tur: 'sira', soru: 'Ceren’e aletleri ve adımları sırayla uzat.', hata: 3,
        kartlar: ['Gaz vanasını kapat', 'Kombinin fişini çek', 'Kapağı aç', 'Feneri uzat', 'Yedilik anahtarı ver'],
        sonucMetni: { dogru: 'Ceren bir an sana bakıp “Fena değil” diyor.', yanlis: 'Yiğit yedilik yerine sekizliği uzatıyor, sen de feneri gazdan önce. Ceren derin bir nefes alıyor.' } },
      choices: [
        { t: 'Ceren’e aletleri doğru sırayla uzattın.', to: 'a5', sonuc: 'dogru', guven: { ceren: +1 }, adim: 'k1_sicak.alet' },
        { t: 'Aletleri karıştırdın.', to: 'a5', set: 'g1_alet_karisik' }] },

    a5: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren kombinin kapağını açıp fenerini dişlerinin arasına alıyor. İçeriden küçük, metal bir çubuk söküp ışığa tutuyor.'],
      ['ceren', 'İyonizasyon elektrodu kirlenmiş, alevi göremiyor. Bu kombi on beş yaşında, hiç bakım görmemiş. Ev sahibi kim?'],
      [N, '“Nadir Bey” diyorsun. “Antalya’da.” Ceren’in dudağının kenarı kıvrılıyor. “Ev sahipleri hep Antalya’da oluyor” diyor. “Kombiler hep İstanbul’da.”'],
      [N, 'Elektrodu ince bir zımparayla sabırla temizleyip yerine takıyor. Kombiyi çalıştırınca önce bir tık geliyor, sonra küçük, mavi bir alev yanıyor.'],
      ['ceren', 'Bu geçici. Elektrot değişmeli, eşanjör de kireç tutmuş. Bir haftaya yine durur, parçayı yarın getiririm.'],
      [N, 'İki saattir banyonun kapısındasın. Ceren çalışırken Yiğit alet çantasını göğsüne bastırmış bekliyor, ikisinin de burnu soğuktan kızarmış.']],
      ipucu: 'Bu ustayı ilk kez görüyorsun. İlk izlenim kolay silinmez.',
      choices: [
        { t: 'Hiçbir şey sormadan iki kahve yap, birini Ceren’e, birini Yiğit’e ver.', to: 'a5b', set: 'ceren_kahve', guven: { ceren: +1, yigit: +1 } },
        { t: '“Bunu nereden öğrendin? Baban mı öğretti?”', to: 'a5b', set: 'ceren_izle', guven: { ceren: +1 } },
        { t: '“Hiç kadın usta görmemiştim. Gerçekten tamir ettin.”', to: 'a5b', set: 'ceren_laf', guven: { ceren: -2 } }] },

    a5b: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren fincanı alıp kokluyor ve bir yudum içince bir an gözlerini kapatıyor. “İyi” diyor, o kadar. Ama fincanı bitiriyor; Yiğit ikinciyi istiyor.', 'ceren_kahve'],
      [N, 'Ceren başını kombinin içinden çıkarıp sana bakıyor. “Babam” diyor. “Kemal Usta. Kırk yıl bu mahallede çalıştı, ben on iki yaşımdan beri çantasını taşıdım. Geçen yıl öldü, dükkân bana kaldı.” Sonra yine kombiye dönüyor.', 'ceren_izle'],
      [N, 'Ceren başını kombiden yavaşça çıkarıyor. Yiğit bir adım geri çekiliyor. “Şimdi gördünüz” diyor Ceren. “Fatura altı yüz lira. Kadın usta indirimi yok.”', 'ceren_laf']],
      next: 'a5c' },

    a5c: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Faturayı elle, bir koçana yazıyor: altı yüz lira. Yetkili servis bunun üç katını isterdi. Ödüyorsun; Ceren parayı iki kez sayıp tulumunun cebine koyuyor.'],
      ['ceren', 'Yarın öğleden sonra parçayla gelirim. Üst kattaki de aradı, ona da bakacağım. Bu apartmanda herkes aynı gece donmaya mı karar verdi?'],
      [N, 'Yiğit telefonunu ustasının cebinden çaktırmadan geri almış. Kapıda ekrana bakıp kendi kendine gülüyor: “Ustam bak, Ötzi diyor.” Ceren dönüp bakmıyor bile.', 'k1_tweet_at'],
      [N, 'Ceren kapıda durup tavandaki lekeye bakıyor. “Kuruyunca boya tutmaz” diyor. “Ev sahibine söyleyin. Gerçi Antalya’da, duymaz.”']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Başka gün donsak bari.', y: 1, ifade: 'gulumse', cevap: 'Keşke. Kış hepsini aynı gün vuruyor.' }, { t: '(başını salla)', y: 0 }, { t: 'Üst kat benim derdim mi.', y: -1, cevap: 'Tavanınız öyle demiyor.' }] }],
      next: 'a6' },

    a6: { set: 'sokak', mood: 'safak', on: ['ceren', 'yigit'], sure: 10, soru: 'O minibüsü tanıyor musun?', lines: [
      [N, 'Pencereden bakıyorsun. Ceren önde, Yiğit arkada yokuştan minibüse iniyorlar.'],
      [N, 'Minibüsün yan kapısında elle boyanmış, yer yer dökülmüş kırmızı harfler var: “Usta Kemal Isı · 1987”. Altına daha yeni, siyah bir boyayla eklenmiş: “Kızı Ceren.”'],
      [N, 'Kafanın içinde bir şey kıpırdıyor. Sekiz ay önce bir takipçinin yolladığı video: bir mutfakta bağıran bir kadın usta ve pencerenin arkasında bulanık, beyaz bir minibüs.'],
      [N, 'O videoyu sen paylaşmıştın. Altına “Babasının dükkânını kızı batırıyor” yazmıştın. Yorumların çoğu “Bunu bir daha çağırmam” diyordu.'],
      [N, 'Ceren minibüse binmeden önce yokuşun başına, senin pencerene bakıyor. El sallamıyor, yalnızca bakıyor.']],
      ipucu: 'Bazı şeyleri bir kez öğrenince bir daha bilmezden gelemezsin.',
      choices: [
        { t: 'Hesabını aç, sekiz ay önceki videoyu bul.', to: 'a7', set: 'k1_video_bul', guven: { hesap: -1 },
          buyuk: 'Videoyu buldun. Artık ne yaptığını biliyorsun.' },
        { t: 'Perdeyi çek. Belki aynı minibüs değildir.', to: 'a7', set: 'k1_video_unut', varsayilan: true,
          buyuk: 'Perdeyi çektin. O minibüsü görmemiş gibi yapacaksın.' }] },

    a7: { set: 'ev', on: ['selin'], lines: [
      [N, 'Hesabında “kombi” diye aratıyorsun. Video orada: Ceren bir mutfakta telefona bağırıyor, pencerede bulanık kırmızı harfler okunuyor: “...sta Kemal Is...”', 'k1_video_bul'],
      [N, 'En çok beğenilen yorum iki bin beğeni almış: “Bu dükkân Cihangir’de, babası geçen ay ölmüş, kızı devralmış. Artık kimse çağırmıyor, iyi oldu.”', 'k1_video_bul'],
      [N, 'Perdeyi çekiyorsun. Kombi çalışıyor, ev yavaş yavaş ısınıyor. Bereni, montunu çıkarıyorsun ama kırmızı harfler aklından çıkmıyor.', 'k1_video_unut'],
      [N, 'Akşama doğru telefon çalıyor. Arayan Selin.'],
      ['selin', 'Oturuyor musun? Sabah dediğim teklif. Marka IsıPlus, yetkili servis zinciri. Tek bir paylaşım için iki yüz bin lira.'],
      ['selin', 'Metni bile hazırlamışlar, senin tarzında: “Merdiven altı ustaya kombini emanet edersen, kombin de seni emanet eder.” Altına bir link, o kadar.'],
      [N, 'Merdiven altı usta. Bu sabah kombini zımparayla, sabırla tamir eden kadını düşünüyorsun; minibüsünde “Kızı Ceren” yazan ustayı.']],
      ipucu: 'Selin cevabı yarın da bekleyebilir. Ama ilk tepkini unutmaz.',
      choices: [
        { t: '“Selin, bu metin bugün evime gelen ustaya laf atıyor.”', to: 'a7c', set: 'selin_ilk_itiraz', guven: { selin: -1, ceren: +1 } },
        { t: '“İki yüz bin mi? Yarın yüz yüze konuşalım.”', to: 'a7c', set: 'selin_ilk_merak', guven: { selin: +1 } },
        { t: '“Kombim yeni çalıştı Selin, sonra konuşalım.”', to: 'a7c', set: 'selin_ilk_erte' }] },

    a7c: { set: 'ev', mood: 'gece', on: ['arda'], lines: [
      [N, 'Selin “Peki” diyor. “Ama böyle teklif her gün gelmez, bunu da bil.” Telefonu kapatıyorsun.', 'selin_ilk_itiraz'],
      [N, 'Selin sevinçle “Yarın akşam Beyoğlu’nda, ben ısmarlıyorum” diyor. Arkada ajansın gürültüsü var.', 'selin_ilk_merak'],
      [N, 'Selin “Tamam ama çok bekletme” deyip kapatıyor.', 'selin_ilk_erte'],
      [N, 'Telefonu bırakır bırakmaz kapı çalıyor. Arda bir elinde iki bardak çay, öbüründe katlanmış bir havluyla kapıda duruyor. Bu sefer çorapları aynı renk, ikisi de lacivert.'],
      ['arda', 'Söz vermiştim. Bir de havlunu getirdim, dün gece bende kalmış. Yıkadım ama tam kurumadı.'],
      [N, 'Çayları alırken gözü koridordaki lekeye kayıyor. Leke sabahtan beri biraz daha büyümüş, kenarları sararmış.'],
      ['arda', 'Bunu ben yaptım, değil mi? Ev sahibin kızacak.'],
      [N, '“Ev sahibim Antalya’da” diyorsun. “Kızmak için önce görmesi lazım.” Arda gülüyor ama elindeki havluyu bırakmıyor.']],
      ipucu: 'Arda’nın bir çayı, bir de söyleyemediği bir şeyi var.',
      choices: [
        { t: '“Gel, çayı içeride içelim. Kombi çalışıyor artık.”', to: 'a8', set: 'arda_cay_iceri', guven: { arda: +1 } },
        { t: 'Çayı kapıda iç, “Yarın erken kalkacağım” de.', to: 'a8', set: 'arda_cay_kapi' }] },

    a8: { set: 'ev', mood: 'gece', son: true, on: ['arda'], lines: [
      [N, 'Arda içeri girip kombinin önünde, ellerini ısıtan biri gibi duruyor. Çaylarınızı mutfakta, ayakta içiyorsunuz; giderken “Bu gece daha alçak çalarım” diyor.', 'arda_cay_iceri'],
      [N, 'Çayı kapıda içip bardağı geri veriyorsun. Arda “Tabii” diyor ve merdivenden yavaşça çıkıyor.', 'arda_cay_kapi'],
      [N, 'Kombi çalışıyor; küçük, mavi alev titreyerek yanıyor. Tavandan yine çello sesi geliyor ve parça yine aynı notada kesiliyor.'],
      [N, 'Yarın Ceren parçayla gelecek. Sen hâlâ ona o hesabın kimin olduğunu söylemedin.']],
      gelecek: 'Ceren parçayla geliyor, ev sahibi Antalya’dan “kombi kiracıya aittir” diyor ve Yiğit sekiz ay önceki bir videodan bahsetmeye başlıyor.' }
  }
};
