import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Bölüm 4: "Ada Vapuru"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/MASA_KANON.md
// Pazartesi sabahı Nermin Teyze kapıda, valiz hazır. Aile grubuna "Martı Hesabı" katılır. Kabataş'ta Deniz (zarfı 3. bölümdeki
// cevabına göre değişir), iki kahveli Toprak, davetsiz Saadet Hanım. Vapurda Bora'nın sırrı (işten çıkarılmış), üst güverteden
// gelen ikinci gizli fotoğraf, Toprak'ın karesinde martının yuvası. Büyükada'da "Balayı Çifti" tabelası ve rakip çöpçatan Şükran Hanım.
// Mekânlar: apartman (oyuncunun evi), iskele (Kabataş, Büyükada), vapur, vapur_guverte, sokak (Büyükada).
// Okunan önceki bayraklar: k3_teyze_*, k3_soz_*, k2_kina_*, k1_yalan_evet, kahve_sozu, ayakkabi_yalniz yok.
// Büyük kararlar: k4_bora_soyle / k4_bora_sakla (p3), k4_guverte_kos / k4_guverte_kal (p4).
// Delil: ust_guverte (iki yolda da: koşarsan kendin görürsün, kalırsan Toprak anlatır).
// Mini oyunlar: m4grup aile grubu (sohbet) · m4kanit Kabataş turnikesi (kanıt).
// Genişletme (2026-12): g4ezgi adaya yaklaşırken Ezgi, k4_bora_* okunur (g4_ezgi_bora / _ada / _el -> p4f)
//   · g4fayton hangi faytona binilecek (g4_fayton_teyze / _sukran / _yuru -> p6k; resepsiyon satırı p6'dan p6k'ye taşındı).

export const cast = {};

export const bolum4 = {
  start: 'm4soguk',
  onceki: [
    ['Nikâhta martı yüzük kutusunu yine kaptı. Nikâh yüzüksüz kıyıldı.'],
    ['Düğün sabahı teyzenden özür diledin.', 'k3_teyze_ozur'],
    ['Teyzene kendi yüzük oyununu hatırlattın.', 'k3_teyze_koz'],
    ['Teyzenle konuşmayı düğünden sonraya bıraktın.', 'k3_teyze_ertele'],
    ['Deniz’e “Sözleşme bitti ama ben bitmedim” dedin.', 'k3_soz_devam'],
    ['Deniz’den cezai şart olarak bir dans istedin. Ayağına iki kere bastı.', 'k3_soz_saka'],
    ['Deniz’e sözleşmenin bittiğini söyledin: pazartesi ayrılık.', 'k3_soz_bitir']],
  gorevler: [
    { id: 'm4_ada', ad: 'Adaya sağ salim', alt: 'Teyzen herkesi bir adaya topladı. Aile grubunda adı olmayan biri fotoğraf atıyor.',
      adimlar: [{ id: 'grup', ad: 'Aile grubunu yatıştır' }, { id: 'bilet', ad: 'Deniz’i vapura bindir' }, { id: 'bora', ad: 'Bora’yı dinle' },
        { id: 'guverte', ad: 'Fotoğrafın nereden çekildiğini bul' }], gerek: 3,
      odul: { guven: { deniz: +1 }, not: 'Deniz bunu beğendi · ipucu: gizli fotoğrafların hepsinde aynı köşede aynı ışık var. Bak.' } }],
  nodes: {
    m4soguk: { set: 'iskele', mood: 'bahce', soguk: true, lines: [
      [N, 'Büyükada iskelesinde bir otel görevlisi elinde tabela tutuyor. Tabelada iki ad yazıyor; biri senin, biri Deniz’in. Altında: “Balayı Çifti.”'],
      [N, 'İskelenin ucunda açık yeşil, dantel bir şemsiye açılıyor.'],
      [N, 'Şemsiyenin altından biri, sana değil teyzene, “Bu ada iki çöpçatana küçük gelir” diyor.']],
      next: 'p0' },

    p0: { set: 'apartman', bolum: 'Bölüm 4 · Ada Vapuru', on: ['nermin'], soru: 'Teyzenin hazırladığı valizi alacak mısın?', lines: [
      [N, 'Pazartesi sabahı, altıyı kırk geçe. Kapın çalınmıyor, açılıyor. Nermin Teyze’de yedek anahtarın varmış; bunu da şimdi öğreniyorsun.'],
      [N, 'Teyzen elinde senin valizinle duruyor. Hazırlamış: beyaz keten gömlek, güneş kremi, üç aşk romanı.'],
      ['nermin', 'Özür diledin ya, ben de affettim. Affettiğim insanın valizini ben hazırlarım.', 'k3_teyze_ozur'],
      ['nermin', 'Martıyı hesaba katmamıştım, haklısın. Bu sefer kattım. Vapurda simit yasak.', 'k3_teyze_koz'],
      ['nermin', 'Hani düğünden sonra konuşacaktık? Konuşuyoruz. Vapurda. Üç saat yol var, kaçacak yerin yok.', 'k3_teyze_ertele'],
      [N, 'Valizin üstünde yeni bir peçete: “Madde 1: Balayına herkes gidiyor. N.”'],
      ['nermin', 'Deniz’le aranızda ne var, bilmiyorum. Kimse bilmiyor galiba, siz de dahil. Bir adada bir haftada öğrenirsiniz.']],
      ipucu: 'Teyzen bu valizi senin için değil, bir hikâye için hazırladı. Ama hikâye senin.',
      choices: [
        { t: 'Valizi al: “Peki teyze. Ama romanları çıkarıyorum.”', to: 'p0b', set: 'valiz_al', guven: { nermin: +1 } },
        { t: '“Gelmiyorum teyze. Bu sefer gelmiyorum.”', to: 'p0b', set: 'valiz_ret', guven: { nermin: -1 } }] },

    p0b: { set: 'apartman', on: ['nermin'], lines: [
      [N, 'Romanları çıkarıyorsun; teyzen birini geri koyuyor. Aşk romanı değil bu; haritalı, eski bir ada rehberi.', 'valiz_al'],
      [N, 'Teyzen hiçbir şey demeden telefonunu çıkarıp hoparlöre alıyor. Ezgi’nin uykulu sesi: “Gelmezsen ben de gitmem. Bir hafta, bir adada, yalnız Bora’yla mı? Olmaz.”', 'valiz_ret'],
      [N, 'İç çekip valizi alıyorsun. Teyzen başarısını belli etmemeye çalışıyor; beceremiyor.', 'valiz_ret'],
      [N, 'Taksiye binerken telefonun titriyor. Aile grubu iki yüz on dört kişi olmuş. Gece biri katılmış: adı yok, yalnızca bir nokta. Profil fotoğrafı genç bir martı.'],
      [N, 'Martı Hesabı tek bir mesaj atmış: “Dokuz vapuru. Arka taraf.”']],
      next: 'm4grup' },

    // Mini oyun (sohbet): aile grubu Martı Hesabı'nı tartışıyor.
    m4grup: { set: 'apartman', lines: [
      [N, 'Grup sabahın köründe uyanmış. Herkes aynı şeyi soruyor ve kimse cevabı bilmiyor.']],
      ipucu: 'Bu grupta panik bulaşıcıdır. Bir kişi sakin kalırsa herkes sakinleşir.',
      oyun: { tur: 'sohbet', kim: 'ezgi', baslik: 'Ezgi’nin Nişanı · Aile', grup: true, soru: 'Aile grubu yine yanıyor.', akis: [
        ['nermin', 'Bu numara kimin? Kim ekledi bunu?'],
        ['ezgi', 'davet bağlantısıyla girmiş anne. bağlantıyı herkese sen attın'],
        ['nermin', 'Ben düğün için attım! Martı için değil!'],
        { secenek: [
          { t: 'Belki bir misafirdir. Fotoğrafı güzel çekmiş.', y: 1, cevap: [['ezgi', 'güzel çekmiş evet'], ['ezgi', 'nikâh masası. martının kanadı. bayıldım']] },
          { t: 'Grubu kapatın, bitsin.', y: -1, cevap: [['nermin', 'Kırk yıllık aileyi kapatamam yavrum.']] },
          { t: 'Dokuz vapurunda bakarız.', y: 0, cevap: [['ezgi', 'dokuz vapuru. arka taraf. dedektif gibiyiz']] }] },
        ['deniz', 'günaydın. vapurdayım. yani iskeledeyim. yani yoldayım'],
        { secenek: [
          { t: 'Biletin yanında mı?', y: 1, cevap: [['deniz', 'bilet'], ['deniz', 'bir dakika']] },
          { t: 'Günaydın.', y: 0, cevap: [['deniz', 'günaydın. bir kere daha yazdım. pardon']] }] }],
      sonucMetni: { iyi: 'Grup biraz sakinleşiyor. Teyzen bir kalp atıyor, sonra bir martı, sonra kendi mesajını siliyor.', orta: 'Grup akmaya devam ediyor. Bir dayı sabah çiçeği atıyor.', kotu: 'Grubu sessize alıyorsun. Martı Hesabı bir şey daha yazmıyor.' } },
      choices: [
        { t: 'Aile grubunu yatıştırdın.', to: 'p1', sonuc: 'iyi', set: 'grup_sakin', adim: 'm4_ada.grup', guven: { nermin: +1 } },
        { t: 'Grubu sessize aldın.', to: 'p1', set: 'grup_sessiz' }] },

    p1: { set: 'iskele', on: ['ezgi', 'bora'], soru: 'Ezgi’ye ne diyeceksin?', lines: [
      [N, 'Kabataş iskelesi sabahın sekizinde martı, simit ve egzoz kokuyor. Ezgi taksiden iniyor; güneş gözlüğü takmış ama gözlüğün altından uykusuzluğu belli.'],
      ['ezgi', 'Bora bu sabah üç kere telefonunu kapattı. Üç kere. Beni uyuyor sanıyordu. Kiminle konuşuyor bu adam sabahın altısında?'],
      [N, 'Bora arkada, iki valizi birden taşıyor. Takım elbise giymiş; balayına takım elbiseyle gelen ilk damat.'],
      ['ezgi', 'Annem “Ünlemsiz yazıyorsa tehlikelidir” der. Bora bugün bana üç mesaj attı. Üçü de ünlemsiz.'],
      [N, 'Ezgi gözlüğünü indirip sana bakıyor. Ağzını açmadan bir şey bilip bilmediğini soruyor.']],
      ipucu: 'Ezgi bir şey seziyor. Bildiğin bir şey yok; ama bir şeyler hissediyorsun.',
      choices: [
        { t: '“Bilmiyorum. Ama vapurda ona sorarım.”', to: 'p1b', set: 'ezgi_sor', guven: { durust: +1 } },
        { t: '“Balayı heyecanıdır. Erkekler öyle olur.”', to: 'p1b', set: 'ezgi_teselli' },
        { t: '“Telefonunu denize at, bitsin.”', to: 'p1b', set: 'ezgi_saka', guven: { nermin: +1 } }] },

    p1b: { set: 'iskele', on: ['ezgi'], lines: [
      [N, 'Ezgi başını sallıyor. “Sor” diyor. “Sana söyler. Herkes sana söylüyor bu aralar; sende bir şey var.”', 'ezgi_sor'],
      [N, 'Ezgi gözlüğünü yeniden takıyor. “Erkekler” diyor. “Tamam.” İnanmıyor ama bu sabah inanmak istiyor.', 'ezgi_teselli'],
      [N, 'Ezgi gülüyor. “Annem duysa sevinir” diyor. “Bora’nın telefonu yok, Bora’nın sırrı yok.” Gülüşü çabuk bitiyor.', 'ezgi_saka'],
      [N, 'Turnikelerin önünde Deniz bekliyor: mavi keten gömlek, ıslak ayakkabılar, kulağının arkasında bir kalem. Ayakkabılar neden ıslak, kimse sormuyor.']],
      next: 'p2' },

    p2: { set: 'iskele', on: ['deniz', 'toprak', 'saadet'], soru: 'Toprak’ın getirdiği kahveyi kime vereceksin?', lines: [
      [N, 'Deniz sana beyaz bir zarf uzatıyor. Üstünde kendi yazısıyla tek kelime: “Ayrılık.” Madde 3 için hazırlamış.', 'k3_soz_bitir'],
      [N, 'Deniz sana bir peçete kayık uzatıyor. İyi gün kayığı. Kanadında küçük harflerle: “Bitmedi.”', 'k3_soz_devam'],
      [N, 'Deniz sana bir peçete uzatıyor. Üstünde: “Cezai şartın ikinci taksiti: adada bir dans daha.”', 'k3_soz_saka'],
      [N, 'Toprak elinde iki kâğıt bardak kahveyle geliyor. Teyzen onu da tutmuş: balayı fotoğrafçısı, parası peşin ödenmiş.'],
      [N, 'Arkasından, kimsenin çağırmadığı biri: Saadet Hanım. Kolunda örgü çantası, elinde kapaklı telefonu.'],
      ['saadet', 'Elli sekiz yıldır bu şehirdeyim, adaya hiç gitmedim. Oğlum balayına gidiyormuş. Sahtesi de olsa ben de gelirim.'],
      ['toprak', 'Bir kahve fazla aldım. Hesapta değildi. Ya da hesaptaydı.']],
      ipucu: 'Bir kâğıt bardak kahve, bu iskelede üç kişiye üç ayrı şey söyler.',
      choices: [
        { t: 'Kahveyi al, Toprak’a teşekkür et.', to: 'p2k', set: 'kahve_toprak', guven: { toprak: +1 } },
        { t: 'Kahveyi Saadet Hanım’a uzat.', to: 'p2k', set: 'kahve_saadet', guven: { deniz: +1 } },
        { t: '“Vapurda içerim.” De ve Deniz’in yanına geç.', to: 'p2k', set: 'kahve_sonra', guven: { deniz: +1, toprak: -1 } }] },

    p2k: { set: 'iskele', on: ['deniz', 'toprak', 'saadet'], lines: [
      [N, 'Kahveyi alıyorsun. Toprak bardağın üstüne kalemle küçük bir martı çizmiş. Sen fark edince o fark etmemiş gibi yapıyor.', 'kahve_toprak'],
      [N, 'Kahveyi Saadet Hanım’a uzatıyorsun. Saadet Hanım şaşırıyor, sonra iki eliyle alıyor. “Oğlum bana hiç kahve getirmez” diyor. Deniz kızarıyor.', 'kahve_saadet'],
      [N, 'Deniz’in yanına geçiyorsun. Toprak kahveyi bir süre elinde tutuyor, sonra kendisi içiyor; iki bardak birden.', 'kahve_sonra'],
      [N, 'Deniz zarfı eline tutuşturup “Vapurda aç” diyor. “Ya da hiç açma. İkisi de olur.”', 'k3_soz_bitir'],
      [N, 'Dokuz vapuru düdük çalıyor. Herkes turnikeye yürüyor.'],
      [N, 'Deniz ceplerini yokluyor: iç cep, arka cep, gömlek cebi. Sonra baştan, daha hızlı. Bileti yok.']],
      next: 'm4kanit' },

    // Mini oyun (kanıt): turnikedeki görevliye ne gösterirsin?
    m4kanit: { set: 'iskele', on: ['deniz'], lines: [
      [N, 'Görevli turnikenin önünde kollarını kavuşturmuş. Vapur kalkmak üzere; Deniz’in yüzü bembeyaz.']],
      ipucu: 'Bir çöpçatan her ihtimali düşünür. Çantasında her şeyin yedeği vardır.',
      oyun: { tur: 'kanit', kim: 'deniz', soru: 'Görevliye ne gösteriyorsun?', esyalar: [
        { id: 'canta', ad: 'Teyzenin rugan çantası', t: 'Fermuarı yarı açık.', sonuc: 'dogru', tepki: 'Çantanın iç gözünde altı tane bilet var. Teyzen herkesin biletini iki kere almış. Görevli bir tanesini kesip Deniz’e uzatıyor.' },
        { id: 'zarf', ad: 'Deniz’in zarfı', t: 'Beyaz, ince bir zarf.', sonuc: 'yanlis', tepki: 'Görevli zarfı açıp okuyor, sonra Deniz’e acıyarak bakıyor. “Bilet değil bu, kardeşim” diyor.' },
        { id: 'harita', ad: 'Deniz’in haritası', t: 'Bütün vapur hatları çizili.', sonuc: 'komik', tepki: 'Görevli haritaya bakıp hayranlıkla ıslık çalıyor. “Çok güzel olmuş” diyor. “Bilet yine de lazım.”' }],
        sonucMetni: { dogru: 'Deniz turnikeden geçiyor. Vapurun rampası tam arkanızdan kalkıyor.', yanlis: 'Vapur düdük çalıyor. Teyzen sonunda kendi çantasını açıyor.', komik: 'Görevli gülüyor. Teyzen arkadan bileti uzatıyor.' } },
      choices: [
        { t: 'Deniz’i vapura bindirdin.', to: 'p3a', sonuc: 'dogru', set: 'bilet_sen', adim: 'm4_ada.bilet', guven: { deniz: +1 } },
        { t: 'Bileti teyzen buldu.', to: 'p3a', set: 'bilet_teyze', guven: { nermin: +1 } }] },

    p3a: { set: 'vapur', on: ['deniz', 'nermin'], lines: [
      [N, 'Deniz bileti avucunda sıkıyor. “Yedi yaşında okul gezisinde biletimi kaybettim” diyor. “Herkes adaya gitti, ben iskelede kaldım. Bugün kalmadım.”', 'bilet_sen'],
      [N, 'Teyzen bileti Deniz’in eline tutuşturup “Kaybetme” diyor. Deniz bileti cüzdanına, cüzdanı iç cebine koyuyor; sonra cebine iki kez vuruyor.', 'bilet_teyze']],
      next: 'p3' },

    p3: { set: 'vapur', on: ['nermin', 'deniz', 'bora'], lines: [
      [N, 'Vapurun içi tahta sıralar, çay tepsileri, simit kokusu. Teyzen herkesi oturtmuş: Sıra 7’de sen, ortada teyzen, sonra Deniz, en uçta Toprak.'],
      [N, 'Gelinle damat Sıra 8’de. Ezgi başını Bora’nın omzuna koymuş, uyuyor. Bora uyumuyor; telefonuna bakıyor, kapatıyor, yine bakıyor.'],
      ['nermin', 'Şimdi beni dinle. Martı Hesabı kim, ben bulacağım. Bir liste yaptım: Toprak, Ceren, bir de dişçi. Dişçi her şeyi fotoğraflıyor.'],
      [N, 'Teyzen defterinin arkasına üç ad yazmış, birinin altını çizmiş. Hangisi olduğunu görmüyorsun.'],
      [N, 'Çaycı tepsiyle geçiyor. Teyzen dört çay alıp kaptanın bekâr bir kızı olup olmadığını soruyor. Varmış. Defterine yazıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Dişçi mi?', y: 0, cevap: 'Dişçi. Kim her şeyi fotoğraflar? Dişçi.' }, { t: 'Toprak değil.', y: -1, cevap: 'Göreceğiz yavrum. Ben karışmam.' }] }],
      next: 'p3s' },

    p3s: { set: 'vapur', on: ['saadet', 'nermin'], soru: 'Saadet Hanım’ın yanına oturacak mısın?', lines: [
      [N, 'Saadet Hanım tek başına, pencere kenarında oturuyor. Örgü çantasından bir paket kuru simit çıkarıp kırıntıları avucunda topluyor.'],
      ['saadet', 'Martılar için. Vapurda martılara simit atmak istedim hep. Kırk yıl istedim, bugün atacağım.'],
      [N, 'Teyzen iki sıra öteden Saadet Hanım’a bakıyor; bakışında hem merak hem eski bir şey var. İkisi birbirine hiç kızgın görünmüyor, ama hiç konuşmuyorlar da.'],
      ['saadet', 'Nermin Hanım’ı nişanda ilk kez gördüm sanıyor herkes. İlk kez görmedim. Bir düğünde görmüştüm, çok eskiden. O beni hatırlamaz.'],
      [N, 'Kapaklı telefonu dizinin üstünde duruyor. Kapağın kenarında, kameranın olduğu yerde şeffaf bir bant parıldıyor; Saadet Hanım telefonu hemen çantasına koyuyor.']],
      ipucu: 'Saadet Hanım az konuşur. Konuştuğunda dinleyen olursa biraz daha konuşur.',
      choices: [
        { t: 'Yanına otur: “Hangi düğündü?”', to: 'p3t', set: 'saadet_sor', guven: { deniz: +1 } },
        { t: 'Simitten bir parça al: “Birlikte atalım.”', to: 'p3t', set: 'saadet_simit', guven: { deniz: +1 } },
        { t: 'Gülümse ve Bora’nın peşinden arka güverteye çık.', to: 'p3t', set: 'saadet_gec' }] },

    p3t: { set: 'vapur', on: ['saadet', 'bora'], lines: [
      ['saadet', 'Çok eski bir düğün. Masalar karışmıştı. Herkes yanlış yere oturmuştu, bir ben doğru yere. Sonra ben de kalktım.', 'saadet_sor'],
      [N, 'Saadet Hanım başka bir şey söylemiyor; avucundaki kırıntılara bakıyor. Gözlüğünü zincirinden çıkarıp siliyor.', 'saadet_sor'],
      [N, 'Kırıntıları ikiniz birden pencereden atıyorsunuz. Bir martı havada kapıyor. Saadet Hanım çocuk gibi gülüyor: “Gördün mü? Yakaladı.”', 'saadet_simit'],
      [N, 'Saadet Hanım arkandan bakıyor. Sonra telefonunu çantadan çıkarıp kapağını açıyor, kapatıyor.', 'saadet_gec'],
      [N, 'Bora yerinden kalkıp vapurun arkasına, açık güverteye çıkıyor. Kapıda dönüp sana bakıyor; gel der gibi.']],
      next: 'p3b' },

    p3b: { set: 'vapur_guverte', mood: 'bahce', on: ['bora'], soru: 'Bora’nın sırrını ne yapacaksın?', lines: [
      [N, 'Arka güvertede martılar vapurun izini takip ediyor. Bora korkuluğa yaslanmış, elinde düğünde gördüğün antetli zarf.'],
      ['bora', 'Bunu açtım. Sana gösteriyorum çünkü birine göstermezsem denize atacağım.'],
      [N, 'Kâğıdın başında kalın harflerle: “İş Akdinizin Feshi.” Tarih, düğünden üç hafta önce.'],
      ['bora', 'Üç haftadır her sabah takım elbiseyle evden çıkıyorum. Bir parka gidiyorum. Güvercinlerle konuşuyorum. Akşam eve dönüyorum.'],
      ['bora', 'Ezgi bilmiyor. Yüzükleri on iki taksitle aldım, üçünü ödedim. Adada söyleyeceğim. Kendim. Galiba.'],
      [N, 'Vapur bir dalgaya biniyor, Bora kâğıdı iki eliyle tutuyor. Gözleri kırmızı.']],
      ipucu: 'Bir sırrı saklamak da bir karardır. Ezgi bunu bir gün öğrenecek; kimden ve ne zaman öğreneceği senin elinde.',
      choices: [
        { t: '“Bugün söyle. Vapurdan inmeden. Ben yanında dururum.”', to: 'p3c', set: 'k4_bora_soyle', adim: 'm4_ada.bora', guven: { durust: +1 },
          buyuk: 'Bora’yı Ezgi’ye bugün söylemeye ikna ettin.' },
        { t: '“Sana söz, kimseye demem. Ne zaman hazırsan.”', to: 'p3c', set: 'k4_bora_sakla', adim: 'm4_ada.bora', guven: { durust: -1 },
          buyuk: 'Bora’nın sırrını Ezgi’den saklamaya söz verdin.' }] },

    p3c: { set: 'vapur', on: ['bora', 'ezgi'], lines: [
      [N, 'Bora derin bir nefes alıp Sıra 8’e dönüyor. Ezgi’yi uyandırıyor, zarfı kucağına koyuyor. Sen iki sıra geride duruyorsun, söz verdiğin gibi.', 'k4_bora_soyle'],
      [N, 'Ezgi kâğıdı okuyor. Bir şey demiyor. Kâğıdı katlıyor, Bora’ya geri veriyor ve pencereden denize bakıyor.', 'k4_bora_soyle'],
      ['ezgi', 'Üç hafta. Üç hafta her sabah kravat bağladın. Ben de sana kahvaltı hazırladım.', 'k4_bora_soyle'],
      [N, 'Bora Ezgi’nin elini tutmaya cesaret edemiyor; Ezgi de elini çekmiyor. Bora başını öne eğmiş, bekliyor.', 'k4_bora_soyle'],
      [N, 'Bora zarfı iç cebine koyup başparmağını kaldırıyor; sana teşekkür, kendine bir gün daha. Sıra 8’e dönüp Ezgi’nin başını omzuna geri koyuyor.', 'k4_bora_sakla'],
      [N, 'Ezgi uykusunda gülümsüyor. Sen de gülümsüyorsun ama midende bir şey düğümleniyor.', 'k4_bora_sakla'],
      [N, 'Deniz yanına gelip “Açık güverteye çıkalım mı?” diyor. “Burada teyzen beni sorguya çekecek.”']],
      next: 'p4' },

    p4: { set: 'vapur_guverte', mood: 'bahce', on: ['deniz'], soru: 'Fotoğrafın peşinden mi gideceksin, Deniz’in yanında mı kalacaksın?', lines: [
      [N, 'Açık güvertede rüzgâr saçlarını dağıtıyor. Deniz korkuluğa yaslanmış; ufukta adaların silueti beliriyor.'],
      ['deniz', 'Madde 3’ü düşünüyordum. Pazartesi ayrılık. Bugün pazartesi.'],
      ['deniz', 'Zarfı yazarken bir şey fark ettim: olgun ve medeni bir ayrılık için önce olgun ve medeni bir buluşma gerekir. Bizde hiç olmadı.', 'k3_soz_bitir'],
      ['deniz', 'Sence olgun ve medeni bir buluşma nasıl olur? Benim hiç olmadı. Ceren’le bir sinema kuyruğunda tanıştık, ikimiz de yanlış filme girmiştik.', '!k3_soz_bitir'],
      [N, 'Telefonun titriyor. Martı Hesabı yeni bir fotoğraf atmış: açık güverte, korkuluk, sen ve Deniz. Altında: “Olgun ve medeni.”'],
      [N, 'Fotoğraf yukarıdan çekilmiş. Üst güverteden, vapurun kıçından. Merdiven üç adım ötede.'],
      ['deniz', 'Bırak. Bir fotoğraf daha. Kimse bizi bu kadar güzel çekmedi zaten.']],
      ipucu: 'Merdiven seni bir cevaba götürebilir. Ama Deniz bir şey söylemek üzere.',
      choices: [
        { t: 'Merdivene koş. Kim çekiyorsa şimdi yukarıda.', to: 'p4b', set: 'k4_guverte_kos', adim: 'm4_ada.guverte', delil: 'ust_guverte', guven: { deniz: -1 },
          buyuk: 'Gizli fotoğrafçının peşinden üst güverteye koştun.' },
        { t: 'Kal. Deniz’e dön: “Anlat. Olgun ve medeni bir buluşma nasıl olur?”', to: 'p4c', set: 'k4_guverte_kal', guven: { deniz: +1 },
          buyuk: 'Fotoğrafın peşine düşmedin; güvertede Deniz’in yanında kaldın.' }] },

    p4b: { set: 'vapur_guverte', mood: 'bahce', on: ['bora', 'saadet'], lines: [
      [N, 'Merdiveni ikişer ikişer çıkıyorsun. Üst güvertede rüzgâr daha sert.'],
      [N, 'Kıçta üç şey görüyorsun: telefonla konuşan Bora, martılara simit atan Saadet Hanım, bir de bankın üstünde boş bir kâğıt bardak.'],
      [N, 'Bora seni görünce telefonu kapatıp “Bankayla konuşuyordum” diyor. Saadet Hanım dönmüyor bile; simidin son parçasını en yaşlı martıya uzatıyor.'],
      ['saadet', 'Bunlar her vapurda aynı martılar mı, yoksa her seferinde başkası mı? Kırk yıl bakıyorum, hâlâ bilmiyorum.'],
      [N, 'Kâğıt bardağın üstünde kalemle çizilmiş küçük bir martı var. Toprak’ın bardağı. Toprak burada değil.'],
      [N, 'Aşağı indiğinde Deniz hâlâ korkulukta. Seni görünce gülümsüyor ama gülümsemesi yarım.']],
      next: 'p4d' },

    p4c: { set: 'vapur_guverte', mood: 'bahce', on: ['deniz', 'toprak'], lines: [
      ['deniz', 'Bilmiyorum. Herhalde iki kişi aynı yere bakar. Bir şey söylemezler. Sonra biri öbürüne kahve ısmarlar.'],
      [N, 'Deniz korkuluktan bir adım uzaklaşıp sana dönüyor. Bir şey diyecek; vapurun düdüğü onu bastırıyor. Gülüyorsunuz.'],
      [N, 'Bir süre ikiniz de aynı yere bakıyorsunuz. Hiçbir şey söylemiyorsunuz.'],
      [N, 'Toprak merdivenden iniyor, elinde makinesi. “Yukarı baktım” diyor. “Üst güvertede üç kişi vardı: Bora, Saadet Hanım, bir de benim boş kahve bardağım.”'],
      ['toprak', 'Fotoğraf oradan çekilmiş, açı belli. Ama ben çekmedim. Benim makinem bende.'],
      [N, 'Toprak telefonunu açıp Martı Hesabı’nın karesini büyütüyor. Sol üst köşede ince, çapraz bir ışık çizgisi var.']],
      next: 'p4d' },

    p4d: { set: 'vapur', on: ['toprak', 'deniz'], delil: 'ust_guverte', tepki: [{ satir: 1, secenekler: [{ t: 'Sabaha kadar mı?', y: 1, cevap: 'Uyuyamadım. Kuş beni uyutmadı.' }, { t: '(ekrana eğil)', y: 0 }] }], soru: 'Toprak’ın bulduğunu kime söyleyeceksin?', lines: [
      [N, 'Toprak makinesinin ekranını sana çeviriyor: düğün gecesinden bir kare.'],
      ['toprak', 'Nikâhta martı kutuyu alıp çıktığında ben teras kapısındaydım. Bu kareyi çektim. Sonra sabaha kadar baktım.'],
      [N, 'Karede martı, gagasında kutu, gazinonun çatısındaki eski tuğla bacaya doğru gidiyor. Bacanın ağzında bir şey parlıyor.'],
      ['toprak', 'Orada bir yuva var. Yüzükler büyük ihtimalle orada. Bunu kime söyleyeceğimi bilmiyorum.'],
      [N, 'Deniz iki sıra ötede, dürbününü çantasına koyuyor; konuşmayı duymamış.']],
      ipucu: 'Yüzüklerin yeri bir sırdır. Kime söylersen o çatıya ilk o çıkar.',
      choices: [
        { t: '“Deniz’e söyle. Yüzükleri o kaybetti, o bulsun.”', to: 'p4e', set: 'yuva_deniz', guven: { deniz: +1 } },
        { t: '“Şimdilik ikimizin arasında kalsın.”', to: 'p4e', set: 'yuva_sir', guven: { toprak: +1 } },
        { t: '“Teyzeme söyle. Planı o yapar.”', to: 'p4e', set: 'yuva_teyze', guven: { nermin: +1 } }] },

    p4e: { set: 'vapur', on: ['deniz', 'nermin', 'toprak'], lines: [
      [N, 'Deniz’in gözleri parlıyor. “Bir yuva” diyor. “Martının bir adresi var. Adresi olan her şey bulunur.”', 'yuva_deniz'],
      [N, 'Toprak makinesini kapatıp “Tamam” diyor. “İkimizin arasında.” Bunu söylerken bir an fazla gülümsüyor.', 'yuva_sir'],
      [N, 'Teyzen defterini açıp bir şey yazıyor. “Çatı. Merdiven. Bekçi” diyor. Planın ilk üç kelimesi.', 'yuva_teyze'],
      [N, 'Vapur Kınalı’yı, Burgaz’ı, Heybeli’yi geçiyor. Her iskelede birkaç kişi iniyor; teyzen her inen bekâra bir kere bakıyor.'],
      [N, 'Büyükada göründüğünde Ezgi Sıra 8’den kalkıp pencereye yapışıyor. Bora arkasında duruyor.']],
      next: 'g4ezgi' },

    // Ek sahne (büyük kararın karşılığı, k4_bora_*): adaya yaklaşırken Ezgi seni çağırıyor. Karşılığı p4f'de, rampada.
    g4ezgi: { set: 'vapur', on: ['ezgi', 'bora'], soru: 'Ezgi’ye ne diyeceksin?', lines: [
      [N, 'Ezgi seni pencere kenarına çağırıyor. Elinde kâğıt bardakta yarısı soğumuş bir çay.'],
      ['ezgi', 'Üç hafta. Sen biliyor muydun? Bana doğru söyle, bugün herkes doğru söylesin.', 'k4_bora_soyle'],
      ['ezgi', 'Bora’nın gözleri kıpkırmızı. Rüzgâr dedi. Rüzgâr kimsenin gözünü o kadar kızartmaz.', 'k4_bora_sakla'],
      [N, 'Bora iki sıra arkada oturuyor, iki eliyle valizinin sapını tutuyor. Bu tarafa bakmıyor.']],
      ipucu: 'Ezgi adaya ne düşünerek ineceğini senden duymak istiyor.',
      choices: [
        { t: '“Ona sor, bana değil. Yanına otur.”', to: 'p4f', set: 'g4_ezgi_bora' },
        { t: '“Bugün kimse kimseye kızmasın. Adaya varıyoruz.”', to: 'p4f', set: 'g4_ezgi_ada' },
        { t: 'Elini tut. Bir şey deme.', to: 'p4f', set: 'g4_ezgi_el' }] },

    p4f: { set: 'iskele', mood: 'bahce', on: ['ezgi', 'bora'], tepki: [{ satir: 1, secenekler: [{ t: 'Ne güzel, değil mi?', y: 1, cevap: 'Güzel. Güzel olmasa daha kolaydı.' }, { t: '(sus)', y: 0 }] }], lines: [
      [N, 'Vapur iskeleye yanaşıyor. Halatlar atılıyor, rampanın demiri tahtalara çarpıyor.'],
      ['ezgi', 'Adaya ilk kez on yaşında gelmiştim. Annem beni bir faytona bindirdi, “Bir gün balayına buraya geleceksin” dedi. Haklı çıktı. Annem hep haklı çıkıyor.'],
      [N, 'Ezgi valizini kendisi taşıyor; Bora’nın uzattığı eli görmüyor. Bora iki adım arkasından yürüyor.', 'k4_bora_soyle'],
      [N, 'Ezgi Bora’nın koluna giriyor, rampadan birlikte iniyorlar. Bora’nın iç cebindeki zarf her adımda biraz daha ağırlaşıyor.', 'k4_bora_sakla'],
      [N, 'Ezgi son on dakikayı Bora’nın yanında oturarak geçirdi. Konuşmadılar ama Ezgi kalkmadı da.', 'g4_ezgi_bora'],
      [N, 'Ezgi rampanın ucunda gözlüğünü takıyor. “Ada” diyor kendi kendine. “Bugün yalnızca ada.”', 'g4_ezgi_ada'],
      [N, 'Ezgi rampadan inerken elini bir kez daha sıkıyor, sonra bırakıyor.', 'g4_ezgi_el']],
      next: 'p5' },

    p5: { set: 'iskele', mood: 'bahce', on: ['nermin', 'sukran', 'deniz'], soru: 'Şükran Hanım’a ne diyeceksin?', lines: [
      [N, 'Büyükada iskelesi. Bir otel görevlisi elinde tabela tutuyor: “Balayı Çifti.” Altında senin ve Deniz’in adı.'],
      [N, 'Deniz tabelaya bakıp boğazını temizliyor. Teyzen görevlinin elini sıkıyor, sanki tabelayı kendisi yazmış. Yazmış.'],
      [N, 'İskelenin ucunda açık yeşil, dantel bir şemsiye açılıyor. Altında zincirli gözlüklü, kırmızı rugan çantalı bir kadın; yanında gözlüklü, kısa saçlı genç bir kadın.'],
      ['nermin', 'Şükran. Kırk yıldır görmedim, bugün görmek zorunda kaldım. Bu ailenin öbür çöpçatanı.'],
      ['sukran', 'Nermin. Bu ada iki çöpçatana küçük gelir. Bir haftan var. Yeğenim Melis’le tanışın; haritacı.']],
      ipucu: 'Şükran Hanım’ın gözü Deniz’de, yeğeni de haritacı. Bu bir selam değil, bir hamle.',
      choices: [
        { t: 'Gülümse: “Hoş geldiniz. Ada büyük, herkese yeter.”', to: 'p6', set: 'sukran_selam', guven: { nermin: -1 } },
        { t: 'Teyzenin koluna gir: “Biz hep birlikteyiz, Şükran Hanım.”', to: 'p6', set: 'sukran_meydan', guven: { nermin: +1 } },
        { t: 'Deniz’in elini tut. Bir şey söyleme.', to: 'p6', set: 'sukran_el', guven: { deniz: +1 } }] },

    p6: { set: 'sokak', mood: 'bahce', on: ['sukran', 'nermin', 'deniz'], lines: [
      [N, 'Şükran Hanım kaşlarını kaldırıyor. “Herkese yetmez yavrum” diyor. “Hiçbir ada yetmez.”', 'sukran_selam'],
      [N, 'Şükran Hanım koluna giren eline bakıp gülüyor. “Nermin’in yeğeni” diyor. “Tabii. Aynı topuz, başka bir baş.”', 'sukran_meydan'],
      [N, 'Deniz’in elini tutuyorsun. Deniz bir an donuyor, sonra parmaklarını seninkilere geçiriyor. Şükran Hanım bunu not ediyor; yeşil kapaklı bir deftere.', 'sukran_el'],
      [N, 'Melis Deniz’e elini uzatıyor. “Ege kıyılarını çiziyorum” diyor. “Bir yıllık bir gemi projesi. Sizin adınızı çok duydum.”'],
      [N, 'Deniz elini sıkıyor ve bir an fazla tutuyor; harita konuşan biriyle ilk kez karşılaşmış gibi.'],
      [N, 'Faytonlar yokuşa dizilmiş. Teyzen bir faytona biniyor, Şükran Hanım öbürüne. İki fayton aynı otele gidiyor.']],
      next: 'g4fayton' },

    // Ek sahne (komik): hangi faytona bineceksin? Karşılığı p6k'de, resepsiyonda.
    g4fayton: { set: 'sokak', mood: 'bahce', on: ['nermin', 'sukran', 'deniz'], soru: 'Hangi faytona bineceksin?', lines: [
      [N, 'Faytoncu kırbacını omzuna atıp sana bakıyor. “İki faytonda da bir kişilik yer kaldı” diyor. “Hangisine bineceksin?”'],
      [N, 'Teyzen faytonun içinden yanındaki minderi pat pat vuruyor. Öbür faytonda Şükran Hanım şemsiyesini kapatıp yer açıyor; Melis yanında.'],
      [N, 'Deniz valizini yere bırakmış, yokuşa bakıyor. “Ben yürürüm” diyor. “Atlara yazık.”']],
      ipucu: 'İki çöpçatan aynı yokuşu çıkıyor. Hangisinin yanında olduğun ikisi tarafından da not edilecek.',
      choices: [
        { t: 'Teyzenin yanına bin.', to: 'p6k', set: 'g4_fayton_teyze' },
        { t: 'Şükran Hanım’ın faytonuna bin.', to: 'p6k', set: 'g4_fayton_sukran' },
        { t: 'Deniz’le yokuşu yürü.', to: 'p6k', set: 'g4_fayton_yuru' }] },

    p6k: { set: 'sokak', mood: 'bahce', on: ['ezgi', 'nermin', 'deniz'], tepki: [{ satir: 3, secenekler: [{ t: 'Haklısın.', y: 1, cevap: 'Biliyorum. Annem de biliyor, sorun o.' }, { t: '(anahtara bak)', y: 0 }] }], soru: 'Süitin anahtarını ne yapacaksın?', lines: [
      [N, 'Otelin resepsiyonunda Ezgi ile Bora’ya avluya bakan standart bir oda veriliyor; iki ayrı yatak. Sana ve Deniz’e bir anahtar uzatılıyor: “Balayı süiti.”'],
      [N, 'Ezgi anahtara bakıyor, sonra annesine. Teyzen başka tarafa, çok uzaklara bakıyor.'],
      [N, 'Resepsiyondaki genç “Başka oda yok” diyor. “Son iki odayı da bir hanımefendi tuttu. Yeşil şemsiyeli.” Teyzenin yüzü bir an kararıyor.'],
      ['ezgi', 'Anne. Balayı benim balayım. Süit neden onlara?'],
      ['nermin', 'Çünkü sizin evliliğiniz kâğıtta, yavrum. Onlarınki daha kâğıtta bile değil. Yardıma ihtiyaçları var.'],
      [N, 'Yokuş boyunca teyzen Şükran Hanım’ın kırk yıllık rekorunu saydı: on yedi çift, üçü boşandı. “Benimkilerden hiçbiri boşanmadı” dedi, iki kere.', 'g4_fayton_teyze'],
      [N, 'Şükran Hanım faytonda Melis’in haritalarını anlattı; resepsiyonda da yeşil defterine bir şey yazıyor. Teyzen seni görünce dudaklarını büzüyor.', 'g4_fayton_sukran'],
      [N, 'Deniz’le yokuşu yürüyerek çıktınız; ikiniz de terli, ayakkabılarınız tozlu. Deniz yolda iki kere durup haritaya bakmadan doğru sokağı buldu.', 'g4_fayton_yuru'],
      [N, 'Deniz anahtara bakıyor, sonra sana. Kulakları kızarmış. Anahtarlığın ucunda kocaman, kırmızı, kalp biçimli bir plastik sallanıyor.']],
      ipucu: 'Bir anahtar bir haftanın kimin olacağını belirler. Ezgi de bekliyor.',
      choices: [
        { t: 'Anahtarı Ezgi’ye uzat: “Al. Balayı senin.”', to: 'p7', set: 'anahtar_ezgi', guven: { nermin: -1 } },
        { t: 'Anahtarı al. Teyzenin planı, teyzenin süiti.', to: 'p7', set: 'anahtar_sen', guven: { nermin: +1 } },
        { t: 'Anahtarı Deniz’e uzat: “Sen kaybetme yeter.”', to: 'p7', set: 'anahtar_deniz', guven: { deniz: +1 } }] },

    p7: { set: 'sokak', mood: 'bahce', on: ['ezgi', 'nermin', 'deniz'], lines: [
      [N, 'Ezgi anahtarı alıyor ve bir saniye sonra geri veriyor. “Annem bu süiti ölse bize vermez” diyor. “Ama teşekkürler. Bunu unutmam.”', 'anahtar_ezgi'],
      [N, 'Anahtarı alıyorsun. Teyzen başını sallıyor, bir şey demiyor; ama topuzu biraz daha dik duruyor.', 'anahtar_sen'],
      [N, 'Deniz anahtarı alıp hemen cebine koyuyor, cebine iki kez vuruyor. “Kaybetmem” diyor. Kimse ona inanmıyor; sen bile.', 'anahtar_deniz'],
      [N, 'Merdivenleri çıkarken telefonun titriyor. Martı Hesabı üçüncü fotoğrafı atmış: iskele, tabela, iki çöpçatan. Sol üst köşede aynı ince ışık çizgisi.']],
      next: 'p8' },

    p8: { set: 'oda', on: ['deniz'], soru: 'Deniz’in peçetesine ne katlayacaksın?', tepki: [{ satir: 1, secenekler: [{ t: 'Yine mi peçete?', y: 1, cevap: 'Her akşam dokuzda. Sözleşmede yazmıyor ama.' }, { t: '(saate bak)', y: 0 }] }], lines: [
      [N, 'Saat dokuz. Süitin balkonunda Deniz, elinde otelin beyaz peçetesi, denize bakıyor. Aşağıda faytonların nalları taşlarda tıkırdıyor.'],
      ['deniz', 'Bir aydır her akşam dokuzda sana bir peçete yolladım. Bu akşam yanındayım. Fotoğraf çekmeye gerek yok galiba.'],
      [N, 'Deniz peçeteyi sana uzatıyor. “Bu akşam sen katla” diyor. “Ben hep katladım, sen hiç katlamadın.”'],
      [N, 'Peçete elinde, ince ve beyaz. Saadet Hanım’ın kuğusunu, Deniz’in kayıklarını, nişandaki uçağı düşünüyorsun.']],
      ipucu: 'Bir peçetenin ne olacağı katlayanın gününe bağlıdır. Deniz bunu bilir.',
      choices: [
        { t: 'Bir kayık katla. İyi gün kayığı.', to: 'p9', set: 'pecete_kayik', guven: { deniz: +1 } },
        { t: 'Bir uçak katla, kanadına yaz: “Acil durum çıkışı: sağda.”', to: 'p9', set: 'pecete_ucak', guven: { deniz: +1 } },
        { t: 'Peçeteyi katlamadan geri ver: “Ben bilmem, sen öğret.”', to: 'p9', set: 'pecete_ogret' }] },

    p9: { set: 'oda', son: true, on: ['deniz'], lines: [
      [N, 'Kayık biraz yamuk çıkıyor. Deniz onu avucuna alıp balkonun demirine, denize bakacak şekilde koyuyor. “İyi gün” diyor. “Bugün iyi gündü.”', 'pecete_kayik'],
      [N, 'Uçağın kanadına yazıyorsun. Deniz okuyunca burnundan kısa bir gülüşle gülüyor. “Nişandaki” diyor. “Hatırlıyorsun.” Uçağı cebine koyuyor.', 'pecete_ucak'],
      [N, 'Deniz peçeteyi alıp ellerini senin ellerinin üstüne koyuyor ve ilk katı birlikte yapıyorsunuz. Bir kuğu çıkıyor; kötü gün kuğusu, ama iki kişinin.', 'pecete_ogret'],
      [N, 'İçeride küçücük bir kanepe, yatağın üstünde gül yapraklarından bir kalp ve iki şişe ayran bekliyor. Deniz kanepeye bakıp derin bir nefes alıyor.'],
      [N, 'Yastığın üstünde bej bir zarf duruyor. Odaya girdiğinizde orada değildi.']],
      gelecek: 'Gelecek bölüm: İki Kişilik Süit. Zarfın gönderen adresi yok, kokusu var; Şükran Hanım’ın da teyzene bir teklifi.' }
  }
};
