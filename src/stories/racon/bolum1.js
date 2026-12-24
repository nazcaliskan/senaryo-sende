import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 1: "Yirmi Yıl Sonra"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Eski kısa hikâyenin (racon.js) açılışı bu bölümün tohumudur.
// Yapı: gazino salonu, gece yarısına çeyrek var (Kadir Baba, Rüstem, Nejat, kafesteki papağan Cevdet) -> Şahin Reis'in
//   ailesi gelir (Şahin, Tahsin, Leyla) -> masa, senet, Eski Ambar maddesi -> ışıklar söner, plak çalar, tespih kaybolur ->
//   masanın altı (kesik ip) -> mahzen (şalter, Nejat) -> arka sokak (Leyla; gölgelerde bir çakmak alevi) ->
//   üst kat, Nejat'ın odası (Kadir Baba, Rüstem; şüpheli kim) -> salon (Cevdet: "Sus kuzum") -> arama: ceketinden tane düşer.
// Bölüm sonu (kriz): Şahin Reis'in adamı ceketini kaldırınca cebinden kehribar bir tane yere düşer.
//
// Mekânlar: gazino, mahzen, sokak, gazino_ust. YENİ MEKÂN YOK.
// Karakterler: kadir, sahin, nejat (eski hikâyeden), leyla, tahsin, rustem (yeni; index.js'te).
// Bölümün bayrakları (sonraki bölümler kullanır):
//   nejat_konustu / cevdet_dost / rustem_kapi   masadan önce kime gittin
//   cakmak_leylada / leyla_espri / leyla_mesafe  Leyla'ya ilk cevap (çakmağın Leyla'da kaldı mı)
//   senet_okudu / ambar_soru / salonu_izledi     senedi okurken ne gördün
//   arayan / blofcu / kapilar                    tespih kaybolunca ilk hamlen
//   leyla_ortak / imame_sende / imame_sahinde    imameyi kiminle paylaştın
//   nejat_sikisti / nejat_yumusak / mavi_korfez_gordu   mahzende
//   leyla_yakin1 / golge_takip / tahsin_soru     arka sokakta
//   supheli_nejat / supheli_tahsin / supheli_yok Kadir Baba'ya kimin adını verdin (ve Kadir'in cevizi sende)
//   kafese_bakti / rustem_sordu / masaya_dondu   Cevdet "Sus kuzum" deyince
// Ölçerler: kadir, sahin, leyla.

// GÖREVLER VE MİNİ OYUNLAR: t1soguk soğuk açılış (ceketinden düşen kehribar tane) -> a1
//   a6b -> t1ara mahzene inmeden karanlıktan sonra salon (ara; gazino plakası) -> a7
//   a7r -> t1nejat mahzende Nejat, Mualla’nın plağı ve Cevdet’in huyu (uzun konuşma) -> t1nejat2 -> a8
//   a8b -> t1sira Kadir Baba’ya çıkmadan on bir saniyeyi sırala (sıra) -> a9 (süreli karar; varsayılan: daha bilmiyorum)
//   Yeni bayraklar (sonraki bölümler kullanmaz): t1_nejat_cevdet / t1_nejat_yukari / t1_nejat_plak
export const bolum1 = {
  start: 't1soguk',
  gorevler: [
    { id: 't1_masa', ad: 'Barış masası', alt: 'Yirmi yıl sonra iki aile bir masada. Ortada bir tespih. Işıklar sönerse ilk sana bakacaklar.',
      adimlar: [{ id: 'kafes', ad: 'Cevdet’le dost ol' }, { id: 'senet', ad: 'Senedi satır satır oku' }, { id: 'salon', ad: 'Karanlıktan sonra salona bak' },
        { id: 'salter', ad: 'Şalteri kimin indirdiğini öğren' }, { id: 'karanlik', ad: 'On bir saniyeyi sırala' }, { id: 'cevdet', ad: 'Cevdet’in sözünün peşine düş' }], gerek: 3,
      odul: { guven: { kadir: +1 }, not: 'Kadir Baba sana daha çok güveniyor · ipucu: ışığı söndüren, tespihi alan olmak zorunda değil.' } }],
  nodes: {
    t1soguk: { set: 'gazino', mood: 'gergin', soguk: true, lines: [
      [N, 'Gece yarısını yirmi geçiyor. Biri bir ceketi kaldırıp silkeliyor.'],
      [N, 'Cepten kehribar bir tane düşüyor. Parkede bir kez sekiyor, iki kez, sonra duruyor.'],
      [N, 'Bütün salon o taneye bakıyor. Sonra sana. Ceket senin.'],
      [N, 'Kırk dakika önce bu salonda yirmi yıllık bir barış imzalanacaktı.']],
      next: 'a1' },

    // Mini oyun (ara): mahzene inmeden karanlıktan sonra salon.
    t1ara: { set: 'gazino', mood: 'gergin', lines: [
      [N, 'Mahzene inmeden salona bir daha bakıyorsun. On bir saniyelik karanlıkta biri bir şey yaptı. Masalar susuyor, eşyalar konuşur.']],
      ipucu: 'Karanlıkta kim ne yaptıysa arkasında bir şey bıraktı. Masaya, duvara, sandalyelere bak.',
      oyun: { tur: 'ara', soru: 'On bir saniyelik karanlıktan geriye ne kaldı?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sandalye', ad: 'Sandalye', t: 'Karşı masanın sandalyesinin altında taze bir puro kırpığı. Ucu dümdüz. Çakıyla değil, makasla kesilmiş.' },
          { yer: 'duvar', ad: 'Kadife duvar', t: 'Kadife duvarda, perde karnişinin hizasında yeni kopmuş yeşil bir tüy. Karanlıkta biri kanat çırpmış.' },
          { yer: 'mum', ad: 'Masadaki mum', t: 'Masadaki mumun alevi yan yatmış, mum bir yana akmış. Karanlıkta biri masaya çok yakından geçmiş.' },
          { yer: 'ortu', ad: 'Masa örtüsü', bos: true, t: 'Örtüde senedin mürekkep lekesi. Barış daha imzalanmadan leke bırakmış.' },
          { yer: 'ayak', ad: 'Masanın ayağı', bos: true, t: 'Masanın ayağının dibinde bir leblebi kabuğu. Cevdet beyefendi gibi tükürmüş.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede çakıl tozu. Bu gece herkes pahalı ayakkabıyla geldi, hepsi aynı tozu getirdi.' }],
        sonucMetni: { tamam: 'Makasla kesilmiş bir puro, karnişte bir tüy, yan yatmış bir mum. Karanlıkta bu salon boş durmamış.', eksik: 'Şahin Reis’in adamı omzuna dokunuyor. Tur bitti.' } },
      choices: [
        { t: 'Salona baktın.', to: 'a7', sonuc: 'tamam', adim: 't1_masa.salon' },
        { t: 'Salona şöyle bir göz attın.', to: 'a7' }] },

    // Uzun, karşılıklı konuşma: mahzende Nejat.
    t1nejat: { set: 'mahzen', mood: 'gergin', on: ['nejat'], tepki: [
      { satir: 3, secenekler: [{ t: 'Neden bıraktı?', y: 1, cevap: 'Sorma dedim ya. Ben de sormadım. Bu ailede kimse sormaz.' }, { t: '(sus)', y: 0 }, { t: 'İyi tutamamışsın.', y: -1, ifade: 'kizgin', cevap: 'Biliyorum! Bir de sen söyleme.' }] },
      { satir: 9, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Kuş beni sevmiyor. Ben onu seviyorum. Hayat bu.' }, { t: '(fenere bak)', y: 0 }, { t: 'Saçmalama.', y: -1, cevap: 'Saçmalamıyorum. Kuş benden akıllı.' }] }],
      lines: [
      [N, 'Nejat sigarayı söndürüp bir fıçının üstüne oturuyor. Plak kabını dizinde düzeltiyor, kadının yüzü yukarı baksın diye.'],
      ['nejat', 'Halam cumartesileri sahneye çıkardı. Salon dolardı. Kadir Bey de Şahin Bey de aynı gece gelirdi, ayrı masalara otururlardı.'],
      [N, '“Sonra?” diyorsun.'],
      ['nejat', 'Sonra halam sahneyi bıraktı. Gazino bana kaldı. Neden bıraktı, sorma. Ben de sormadım.'],
      [N, 'Yukarıdan bir sandalye sürünüyor. Nejat başını tavana kaldırıp sesi dinliyor, sonra omuzlarını indiriyor.'],
      ['nejat', 'Cevdet’i de halam aldı, yavruyken. Konuşmayı ona o öğretti. İlk kelimesi “Mualla” oldu. Sonra ne duyduysa.'],
      [N, 'Fenerin ışığı kırık kontrbasın teline vuruyor. Tel bir an parlıyor, sonra sönüyor.'],
      ['nejat', 'O kuş ne duyarsa söyler. Ne görürse alır. Parlak her şeyi. Ben ona hırsız demem ama. Koleksiyoncu derim.'],
      [N, '“Bu gece bir şey duydu mu?” diyorsun.'],
      ['nejat', 'Bilmem. Ona sor. Bana söylemez. Bana yirmi yıldır yalnızca “Nejat, yem” der.'],
      [N, 'Şahin Reis’in sesi tavandan bir daha iniyor: “Otuz beş dakika.” Nejat ayağa fırlıyor, plak kabı neredeyse elinden düşüyor.'],
      ['nejat', 'Ben yukarı çıkmam. Sen çık. Ama söyle bana, bu gece bu gazinoyu kim kurtaracak?']],
      ipucu: 'Nejat korkuyor ama bir şey biliyor. Ona verdiğin cevap, bu gece kime yaslanacağını değiştirir.',
      choices: [
        { t: '“Cevdet. Yukarı çıkınca ona soracağım.”', to: 't1nejat2', set: 't1_nejat_cevdet' },
        { t: '“Ben. Ama sen de benimle yukarı geleceksin.”', to: 't1nejat2', set: 't1_nejat_yukari', guven: { kadir: +1 } },
        { t: '“Plak kabını ver. Mualla Hanım bu gece de sahnede olsun.”', to: 't1nejat2', set: 't1_nejat_plak' }] },

    t1nejat2: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      ['nejat', 'Cevdet’e mi? Ona leblebi götür. Leblebisiz hiçbir şey söylemez. Bir de parlak bir şey göster, ama verme.', 't1_nejat_cevdet'],
      ['nejat', 'Ben mi? Yukarı mı? Tamam. Tamam. Arkandan gelirim. Biraz arkandan.', 't1_nejat_yukari'],
      [N, 'Nejat ceketini düzeltiyor, bir düğmesi yanlış iliklenmiş. Düzeltmiyor.', 't1_nejat_yukari'],
      [N, 'Nejat plak kabını sana uzatıyor. Kapaktaki kadın, saçında kehribar toka, sana gülümsüyor.', 't1_nejat_plak'],
      ['nejat', 'Kırma ama. Bu gazinoda kırılmayan tek şey o.', 't1_nejat_plak'],
      [N, 'Merdivenin başında bir gölge. Bir an duruyor, sonra çekiliyor. Mahzenin kapısı gıcırdıyor.']],
      next: 'a8' },

    // Mini oyun (sıra): Kadir Baba’ya çıkmadan on bir saniye.
    t1sira: { set: 'gazino_ust', mood: 'gergin', lines: [
      [N, 'Merdiveni çıkarken kafanda karanlığı geri sarıyorsun. On bir saniye. Kadir Baba soracak. Saniye saniye anlatmalısın.']],
      ipucu: 'Önce bir ses, sonra karanlık. Karanlıkta önce kim kımıldadı, şarkı ne zaman başladı?',
      oyun: { tur: 'sira', soru: 'On bir saniyelik karanlık. Sırayla.', hata: 3, kartlar: [
        'Tahsin iki kere öksürüyor',
        'Işıklar sönüyor',
        'Bir ceketten metal bir şey çekiliyor',
        'Pikabın iğnesi plağa iniyor',
        'Masanın üstünde makas gibi bir çıt',
        'Avize yanıyor, mendil bomboş'],
        sonucMetni: { dogru: 'Öksürük, karanlık, metal, şarkı, çıt, ışık. Bu karanlık bir kaza değil. Bir program.', yanlis: 'Saniyeler birbirine giriyor. Karanlık hep karışıktır. Yine de bir şey kafana takılıyor: o öksürük.' } },
      choices: [
        { t: 'Karanlığı sıraladın.', to: 'a9', sonuc: 'dogru', adim: 't1_masa.karanlik' },
        { t: 'Karanlığı kabaca hatırladın.', to: 'a9' }] },

    // ---------- Salon, gece yarısına çeyrek var ----------
    a1: { set: 'gazino', bolum: 'Bölüm 1 · Yirmi Yıl Sonra', on: ['kadir', 'rustem', 'nejat'], lines: [
      [N, 'Olay şu: bu gece bir tespih kaybolacak. Ve hırsız diye ilk senin yakana yapışacaklar.'],
      [N, 'Sen Kadir Baba’nın sağ koluysun. On iki yıldır arkasında, sandalyesinin bir adım gerisinde duruyorsun.'],
      [N, 'Bu gece işin belli: yirmi yıllık düşmanlık bitecek, barış imzalanacak, sen de imza atılana kadar kimse kimseye kafa tutmasın diye gözünü dört açacaksın.'],
      [N, 'Yer Yakamoz Gazinosu. Gece yarısına çeyrek var. Kapı yirmi yıl sonra ilk kez iki aileye birden açılıyor.'],
      [N, 'Salon bomboş abi. Masalar ters, sandalyeler üst üste. Ortada tek bir masa kurulu: beyaz örtü, iki sürahi su, bir hokka mürekkep, lacivert kadife bir mendil.'],
      [N, 'Kadir Baba masanın başında, yüzü kapıya dönük. Sırtını hiç kapıya vermez. Avucunda iki ceviz dönüyor, tık, tık.'],
      [N, 'Seni on iki yıl önce iskelede buldu. Ayakkabı boyuyordun. Ayakkabısını uzatmadı, “Okuma biliyor musun?” dedi. Biliyordun. O gün bugündür onun gözü sensin.'],
      [N, 'Yirmi yıl önce bu salonda bir masa devrildi. O geceden beri semt ikiye bölük: yokuşun üstü Kadir Baba’nın, iskelenin dibi Şahin Reis’in.'],
      [N, 'Arada iki yer kaldı. Bu gazino, bir de deniz kenarında yirmi yıldır kapısı zincirli Eski Ambar. Kimsenin değil ama herkes göz dikmiş.'],
      ['kadir', '{evlat}, cevizlerin sesini duyuyor musun? Bu ses kesilirse canım sıkılmış demektir. Bu gece kesilmesin.'],
      [N, 'Kapının yanında Rüstem var. Kadir Baba’nın yeğeni, kız kardeşinin oğlu. Bileğinde dayısının eski altın saati, ağzında nane şekeri, sana göz kırpıyor.'],
      ['rustem', 'Kuzum, ne bu surat? Barış yapacağız, cenaze kaldırmıyoruz. Gülsene biraz.'],
      [N, 'Gülmüyorsun. Rüstem omuz silkip saatini kulağına götürüyor. Valla saatin mi kalbinin mi çalıştığını dinliyor, belli değil.'],
      [N, 'Sahnenin dibinde pirinç bir kafes asılı. İçinde yeşil kanatlı, kırmızı başlı yaşlı bir papağan, tek gözüyle seni süzüyor.'],
      [N, 'Papağan kanatlarını açıp bağırıyor: “Hoş geldin! Hoş geldin!” Kimse gülmüyor. Ses boş salonda yankılanıp yere düşüyor.'],
      ['nejat', 'Kusura bakmayın Kadir Bey. Cevdet’tir o. Mualla Hanım’dan kaldı. Parlak ne görse kapar, ne duysa söyler.'],
      [N, 'Bu da gazinocu Nejat. Mekân onun, ama bu gece mekânın sahibi gibi değil, misafir gibi terliyor. Yeleğinin düğmeleri patlayacak gibi.'],
      ['kadir', 'Mualla burada son kez sahneye çıktığında ben otuz yaşındaydım. Şahin’in babası Hüsnü ön masadaydı, ben arka masada. O gece kavga yoktu. Bir gece olsun yine kavgasız geçsin.'],
      ['kadir', 'Karşı taraf gelmeden etrafa bir bak {evlat}. Ben tanımadığım yüzün önünde kâğıda imza atmam.'],
      [N, 'Saatine bakıyorsun. Şahin Reis on dakikaya burada. Bu on dakikada kime gideceksin?']],
      ipucu: 'Bu gece kim neyi gördüyse sonra birine anlatacak. Önce kiminle konuştuğun, kimin sana konuşacağını belirler.',
      choices: [
        { t: 'Nejat’ın yanına git: “Bu gece mutfakta, kapıda, sahnede kimler var?”', to: 'a2', set: 'nejat_konustu', guven: { kadir: +1 } },
        { t: 'Kafesin önünde dur, cebindeki leblebiyi Cevdet’e uzat', to: 'a2', set: 'cevdet_dost', adim: 't1_masa.kafes', toast: 'Cevdet seni gözüne kestirdi.' },
        { t: 'Rüstem’le birlikte arka kapıyı ve mahzen merdivenini dolaş', to: 'a2', set: 'rustem_kapi' }] },

    a2: { set: 'gazino', on: ['nejat', 'rustem'], lines: [
      [N, 'Nejat seni görünce bir adım geri kaçıyor, sonra toparlanıp tombul parmaklarıyla saymaya başlıyor.', 'nejat_konustu'],
      ['nejat', 'İki garson, mutfakta aşçı Hamdi, vestiyerde Saniye Hanım. Çalgıcıları gönderdim, Kadir Bey istemedi. Pikaba da ben bakıyorum.', 'nejat_konustu'],
      ['nejat', 'Tahsin Bey rica etti, pikaba Mualla Hanım’ın bir plağını koydum. Sürpriz olacakmış. Aman, söylemeyin.', 'nejat_konustu'],
      [N, 'Pikabın kapağı açık, iğnenin altında plak hazır. Bi dakka. Sürpriz dediğin bu kadar özenle, bu kadar erken hazırlanır mı?', 'nejat_konustu'],
      [N, 'Leblebiyi uzatıyorsun. Cevdet gagasıyla kibarca alıyor, kırıyor, kabuğunu beyefendi gibi yere tükürüyor.', 'cevdet_dost'],
      [N, 'Sonra gözü gümüş kol düğmene takılıyor, gagası parmaklıktan uzanıyor. Son anda elini çekiyorsun.', 'cevdet_dost'],
      ['nejat', 'Dedim size, parlak sever. Geçen ay garsonun nişan yüzüğü kayboldu, bütün mutfağı aradık. Perdenin karnişinde, bunun yuvasında çıktı.', 'cevdet_dost'],
      [N, 'Cevdet başını sallıyor, övüldüğünü anlamış gibi. Sonra yalnızca sana, alçak sesle: “Hoş geldin.” Bu gece duyacağın en samimi selam bu.', 'cevdet_dost'],
      [N, 'Rüstem’le arka koridora geçiyorsunuz. Lavabo, vestiyerin arkası, mahzene inen dar merdiven. Koridor o kadar dar ki omuz omuza yürüyorsunuz.', 'rustem_kapi'],
      ['rustem', 'Dayım yaşlandı kuzum. Bu barış onun son işi. Sonra kim? Sen mi, ben mi? Hiç düşündün mü?', 'rustem_kapi'],
      [N, 'Cevap vermiyorsun. Rüstem mahzenin kapı kolunu deniyor, kapı açık. Elini sanki yanmış gibi çekiyor.', 'rustem_kapi'],
      [N, 'Kapının yanında gri bir şalter kutusu var. Rüstem önünden geçerken üstüne iki kere vuruyor, tık, tık. Alışkanlık mı bu, ezber mi?', 'rustem_kapi'],
      ['rustem', 'Şaka kuzum, şaka. Sağ kol sensin, ben sol kolum. Sol kol da lazım, değil mi?', 'rustem_kapi'],
      [N, 'Salona dönüyorsun. Kadir Baba parmağıyla kadife mendilin boş duran yerini gösteriyor.'],
      ['kadir', 'Bu gece üç kural var {evlat}. Masaya kimse silahla oturmaz. Kimse sesini yükseltmez. Kimse izinsiz kalkmaz. Biri bozulursa öbür ikisi de bozulur.'],
      [N, 'Kurallar yeni değil ama Kadir Baba ilk kez yüksek sesle sayıyor. Sana mı hatırlatıyor, kendine mi?'],
      [N, 'Garsonun biri masanın altına kül tablası sürüyor. Kadir Baba ayağıyla geri itiyor. Bu gece masada ateş yok.'],
      [N, 'Dışarıdan araba sesleri geliyor. Kapılar açılıp kapanıyor, çakıllar pahalı ayakkabıların altında eziliyor.'],
      [N, 'Cevizler bir an duruyor, sonra yeniden dönüyor. Bu sefer biraz daha hızlı.'],
      [N, 'Rüstem kapıya koşup sürgüyü açıyor, saçını düzeltiyor. Karşı tarafın göreceği ilk yüz onunki olsun istiyor.'],
      [N, 'Kapı açılıyor. Yirmi yıl sonra bu eşikten önce kim geçecek?']],
      next: 'a3' },

    // ---------- Şahin Reis'in ailesi ----------
    a3: { set: 'gazino', on: ['sahin', 'tahsin', 'leyla', 'kadir'], lines: [
      [N, 'Önce Şahin Reis’in iki adamı giriyor, salonu tarıyor. Masaların altı, perdenin arkası, kafes bile. Cevdet onlara hoş geldin demiyor; papağanın da tarafı var yani.'],
      [N, 'Sonra Şahin Reis giriyor. İskelenin reisi. Uzun boylu, kır sakallı, paltosunu çıkarmıyor. Yirmi yıl önce bu kapıdan son çıkan da oydu.'],
      [N, 'Arkasında kardeşi Tahsin. Ailenin kâtibi, hesabı kitabı onda. İnce gözlük, kusursuz yelek, yelek zincirinde gümüş bir puro makası.'],
      [N, 'Ağzında yine yakılmamış bir puro. Tahsin puro yakmaz abi, ısırır. Hesap yaparken ısırır, düşünürken ısırır.'],
      [N, 'En son bir kadın giriyor. Siyah palto, kalkık yaka, kulağında tek bir gümüş küpe. Öbür kulak boş.'],
      [N, 'Leyla bu. Şahin Reis’in kızı. Yıllarca yurt dışında eski eşya onarmayı okumuş, üç ay önce dönmüş. Adını herkes biliyor, yüzünü ilk kez görüyorsun.'],
      ['sahin', 'Kadir.'],
      ['kadir', 'Şahin.'],
      [N, 'Bu kadar. Yirmi yılın selamı iki kelime. Şahin Reis karşıya oturuyor, kadehine yalnızca su koyduruyor, yüzüğünü parmağında çeviriyor.'],
      [N, 'Şahin Reis masada içki içmez. Yirmi yıl önceki gece bir kere içti, o kadar. Su kadehini Kadir Baba’ya doğru kaldırıyor; Kadir Baba cevizleri bir kere döndürüyor. Selam alındı.'],
      [N, 'Tahsin sandalyesini bir karış geri çekip oturuyor. Her masada herkesten tam bir karış uzakta durur bu adam.'],
      [N, 'Leyla’nın gözü kafese takılıyor. Cevdet onu görünce tüylerini kabartıp bir şarkının ilk notasını ıslıkla çalıyor.'],
      [N, 'Leyla notanın devamını mırıldanıyor, sonra suçüstü yakalanmış gibi susup babasının yanına geçiyor.'],
      [N, 'Kadife bir keseden bal rengi bir tespih çıkarıp lacivert mendilin üstüne bırakıyor. Salon nefesini tutuyor; masaya silah konmuş gibi.'],
      [N, 'Otuz üç kehribar tane, ucunda lale biçimli gümüş bir imame. Şahin Reis’in rahmetli babası Hüsnü Reis’in tespihi.'],
      ['sahin', 'Rahmetli babam derdi ki: bu tespih masadaysa o masada yalan konuşulmaz. Bu gece şahidimiz o.'],
      ['kadir', 'Hüsnü Reis’e saygım vardı. Kavgamız da vardı, saygımız da. Şahidinizi kabul ediyorum.'],
      [N, 'Tahsin çantasından üç sayfalık senedi çıkarıp masaya koyuyor. Gözlüğünü burnunun ucuna indiriyor, purosunu bir kere ısırıyor.'],
      [N, 'Leyla masadan kalkıp duvara doğru yürüyor ve tam önünde duruyor. Aranızda bir adım var.'],
      ['leyla', 'Ateşin var mı?'],
      [N, 'Elinde sigara yok, çantası kapalı, gözü gözünde. Arkanda cevizlerin sesi kesiliyor. Ne yapıyorsun?']],
      ipucu: 'Karşı masanın kızı sana bir şey soruyor ama sorduğu şey ateş değil. Verdiğin cevabı iki masa birden duyacak.',
      choices: [
        { t: 'Çakmağını çıkarıp uzat, gözünü ondan ayırma', to: 'a4', set: 'cakmak_leylada', guven: { leyla: +1, kadir: -1 } },
        { t: '“Sigara içmediğinizi biliyorum. Ne soracaksanız sorun.”', to: 'a4', set: 'leyla_espri', guven: { leyla: +1 } },
        { t: 'Başını iki yana salla: “Karşı masayla konuşmam.”', to: 'a4', set: 'leyla_mesafe', guven: { kadir: +1, leyla: -1 } }] },

    a4: { set: 'gazino', on: ['leyla', 'tahsin', 'kadir'], lines: [
      [N, 'Gümüş çakmağını avucuna bırakıyorsun. Leyla yakmıyor; kapağındaki çiziklere bakıp paltosunun cebine atıyor.', 'cakmak_leylada'],
      ['leyla', 'Teşekkür ederim. Geri isteyeceksin, değil mi? O zaman bir daha konuşmamız gerekecek.', 'cakmak_leylada'],
      [N, 'Arkanda cevizler yeniden ağır ağır dönmeye başlıyor. Kadir Baba her şeyi gördü, ve bunu cevizleriyle söylüyor.', 'cakmak_leylada'],
      [N, 'Leyla’nın dudağının kenarı kıpırdıyor. Gülmüyor ama az kalsın gülecek. Bu salonda bu gece bu bile zafer.', 'leyla_espri'],
      ['leyla', 'İyi. Demek dikkatlisin. Dikkatli birine ihtiyacım var.', 'leyla_espri'],
      [N, 'Leyla bir an bekliyor, sonra gözünü çekiyor. Çekerken bile seni tartıyor.', 'leyla_mesafe'],
      ['leyla', 'Peki. O zaman masaya söyleyeyim. Ama sen de duy.', 'leyla_mesafe'],
      ['leyla', 'Tespihin ipini geçen hafta ben değiştirdim. Babaannemin çeyiz sandığından bal rengi ipek. Otuz üç düğüm attım, her tanenin arasına bir tane. Gözünüz üstünde olsun.'],
      [N, '“Neden?” diye soramadan Leyla dönüp babasının arkasına oturuyor. Kulağındaki tek küpe ışığı yakalıyor.'],
      [N, 'Kadir Baba arkasını dönmeden, yalnızca sana duyulacak kadar alçak: “Kızın gözü sende. Gözünü onun gözünden ayır. Bu gece göz, el, dil; üçü de benim.”'],
      [N, 'Tahsin senedi okumaya başlıyor. Düz, alçak bir kâtip sesi. Sınırlar, iskeleler, hangi kahvenin hangi aileye çay vereceği. Yirmi yıllık kavga madde madde masaya diziliyor.'],
      ['tahsin', 'Yedinci madde. Eski Ambar ve önündeki iskele, imzadan sonra iki ailenin ortak malı sayılır. Ambarın bütün kâğıtları, imzanın ertesi sabahı iki tarafa birden gösterilir.'],
      [N, 'Kapının yanında Rüstem’in nane şekeri dişlerinin arasında çatırdıyor. Bir kere. Ama sessiz salonda silah sesi gibi.'],
      [N, 'Eski Ambar’ın kapısında yirmi yıldır paslı bir zincir, zincirde iki kilit var. Bir anahtar Kadir Baba’da, öbürü Şahin Reis’te. İkisi birden açılmadan kapı açılmaz.'],
      ['tahsin', 'Sekizinci madde. Bu senet imzalandıktan sonra iki aileden hiç kimse ambarın kapısını tek başına açamaz. Açarsa barışı bozmuş sayılır.'],
      [N, 'İki reis de başını sallıyor. Ambarın içinde ne var, kimse sormuyor. Bu semtte merak, sağlığa en zararlı alışkanlıktır abi.'],
      [N, 'Tahsin senedi Kadir Baba’ya uzatıyor. Kadir Baba almıyor, omzunun üstünden sana uzatıyor.'],
      ['kadir', 'Oku {evlat}. Benim gözüm artık küçük harfi seçmiyor. Seninki seçiyor.'],
      [N, 'Üç sayfa elinde, mürekkep taze, bütün salon seni bekliyor. Hangi satıra bakıyorsun?']],
      ipucu: 'Bir senedin en tehlikeli yeri her zaman yazılan yer değildir. Kâğıda mı bakarsın, okuyanın yüzüne mi?',
      choices: [
        { t: 'Her satırı yavaşça oku; yedinci maddede dur', to: 'a5', set: 'senet_okudu', adim: 't1_masa.senet', guven: { kadir: +1 } },
        { t: 'Tahsin’e dön: “Ambarın kâğıtları şu an kimin elinde?”', to: 'a5', set: 'ambar_soru', guven: { sahin: +1 } },
        { t: 'Senedi geri ver: “Siz okuyun Baba, ben salonu izliyorum.”', to: 'a5', set: 'salonu_izledi', guven: { kadir: -1 } }] },

    a5: { set: 'gazino', mood: 'gergin', on: ['tahsin', 'kadir', 'sahin', 'rustem'], lines: [
      [N, 'Satır satır okuyorsun. Yedinci maddede, “ertesi sabah” kelimesinin üstünde mürekkep hafifçe yayılmış. Kâtibin eli titremiş. Niye titresin ki?', 'senet_okudu'],
      [N, 'Başını kaldırıyorsun, Tahsin sana bakıyor. Gözleri kıpırdamıyor, purosu ağzının kenarında soru işareti gibi.', 'senet_okudu'],
      ['tahsin', 'Ambarın kâğıtları mı? Yerinde. Bende değil, kimsede değil. Hesap ortada evladım.', 'ambar_soru'],
      [N, '“Hesap ortada” derken purosunu masaya koyup hemen geri alıyor. Şahin Reis kardeşine bakıyor, yüzüğünü çevirmeyi bırakıyor.', 'ambar_soru'],
      ['sahin', 'Düz soru sordun. Severim düz soruyu. Kadir, bu sağ kolun kafası çalışıyor.', 'ambar_soru'],
      [N, 'Senedi geri verip salonu izliyorsun. Rüstem artık kapıda değil, lavabo koridorunun ağzında. Nejat pikabın başında. Tahsin’in eli yelek zincirinde.', 'salonu_izledi'],
      [N, 'Kadir Baba senedi dizine koyuyor, sana bakmıyor. Gözü küçük harfi seçmiyorsa bu gece onun yerine kim okuyacak?', 'salonu_izledi'],
      [N, 'Kadir Baba kalemi alıp imzaya başlıyor. Kocaman bir K. Her zamanki gibi içine nokta koymak için kalemi kaldırıyor.'],
      [N, 'Tam o anda Tahsin iki kere öksürüyor. Kısa, kuru iki öksürük.'],
      [N, 'Ve ışıklar sönüyor.'],
      [N, 'Zifiri karanlık. Perdeler kalın, sokak lambası bile buraya uğramıyor.'],
      [N, 'Bir sandalye gıcırdıyor. Bir ceketin içinden metal bir şey çekiliyor; o sesi uykunda bile tanırsın.'],
      [N, 'Elin Kadir Baba’nın omzunu buluyor. Kadir Baba elini elinin üstüne koyuyor. Karanlıkta yalnızca cevizlerin sesi.'],
      [N, 'Burnuna bir an, çok yakından nane kokusu geliyor. Sonra gidiyor.'],
      [N, 'Köşeden bir cızırtı: pikabın iğnesi plağa iniyor. Eski, kırık bir kadın sesi: “Kehribar gecelerde, bir tane düştü yere...”'],
      [N, 'Şarkının altında, masanın tam üstünde küçük, metalik bir ses: çıt. Makas gibi.'],
      [N, 'Cevdet çığlık atıyor, kanat çırpıyor. Biri “Kimse kıpırdamasın!” diye bağırıyor. Kadir Baba’nın sesi değil bu.'],
      [N, 'On bir saniye sonra avize titreyerek yanıyor. Herkes yerinde, eller ceketlerin içinde donmuş.'],
      [N, 'Masanın ortasındaki lacivert mendil bomboş.'],
      ['sahin', 'Kadir. El sıkışmadan önce bir mesele var. Rahmetli babamın kehribar tespihi az önce masadaydı. Şimdi yok.'],
      ['kadir', 'Benim masamda hırsızlık olmaz Şahin. Adamlarıma kefilim.'],
      [N, 'Plak dönmeye devam ediyor. Nejat koşup iğneyi kaldırıyor. Ardından gelen sessizlik şarkıdan beter.'],
      [N, 'Yüzlere bakıyorsun. Kadir Baba’nın K’si yarım, noktasız. Tahsin gözlüğünü siliyor. Leyla iki elini ağzına kapamış.'],
      [N, 'Rüstem kapıda yok. Lavabo koridorunun karanlığında bir gölge kıpırdayıp kayboluyor.'],
      ['tahsin', 'Ağabey, sakin. Hesap ortada. Bu salondan kimse çıkmadı. Tespih de çıkmadı. Bulunur.'],
      [N, 'Bütün eller yavaşça ceketlere uzanıyor, bütün gözler sana dönüyor. Sağ kol olmanın bedeli bu: herkes önce sana bakar. Ne yapıyorsun?']],
      ipucu: 'Aramak seni suçluya, blöf ise riske götürür. Kapıları kapatmak ise herkesi içeride, seninle birlikte tutar.',
      choices: [
        { t: 'Öne çık: “Kimse kıpırdamasın. Tespihi ben bulacağım.”', to: 'a6', set: 'arayan', guven: { sahin: +1 } },
        { t: 'Blöf yap: “Tespih bende. Emanet aldım.”', to: 'a6', set: 'blofcu', guven: { kadir: -1 }, toast: 'Salon dondu. Bu blöfü taşıman gerekecek.' },
        { t: 'Kadir Baba’ya eğil: “Kapıları kilitletiyorum. Kimse çıkmayacak.”', to: 'a6', set: 'kapilar', guven: { kadir: +1 } }] },

    // ---------- Masanın altı ----------
    a6: { set: 'gazino', mood: 'gergin', on: ['sahin', 'kadir', 'leyla'], delil: 'kesik_ip', lines: [
      [N, 'Sesin salonun ortasına düşüyor. Şahin Reis seni uzun uzun süzüp elini ceketinden çıkarıyor.', 'arayan'],
      ['sahin', 'Bir saat. Bir saat sonra herkes ceplerini bu masaya boşaltır. Senin ceplerin de evladım.', 'arayan'],
      [N, 'Salon donuyor. Kadir Baba yavaşça sana dönüyor; bakışında hem öfke hem merak.', 'blofcu'],
      ['sahin', 'Emanet mi aldın? O zaman emaneti masaya koy. Hemen.', 'blofcu'],
      [N, '“Sabah” diyorsun. “Helalleşince. Bu masa imzalanmadan o tespih kimsenin eline geçmeyecek.” Sesin titremiyor. Ceplerin bomboş ama bunu bir tek sen biliyorsun.', 'blofcu'],
      [N, 'Şahin Reis kuru bir gülüşle gülüyor. “Bir saat. Bir saatte imzalanmazsa emaneti zorla alırım.”', 'blofcu'],
      ['kadir', 'Ne yapıyorsun {evlat}? Kulağıma söyle. Yalnızca kulağıma.', 'blofcu'],
      [N, '“Zaman kazanıyorum Baba” diye fısıldıyorsun. Cevizler bir kere dönüyor. Kadir Baba başka bir şey sormuyor.', 'blofcu'],
      [N, 'Rüstem’e işaret ediyorsun, ön kapının sürgüsü iniyor. Nejat “Burası benim mekânım, beni kendi evime kilitleyemezsiniz!” diye bağırıyor. Kimse bakmıyor bile.', 'kapilar'],
      [N, 'Rüstem anahtarı atıyor, havada yakalıyorsun. Soğuk, ağır, eski bir anahtar.', 'kapilar'],
      ['sahin', 'Kapıları kilitlemek akıllıca. İçerideki hırsız da kilitlendi. Bir saat veriyorum Kadir. Sonra herkes ceplerini boşaltır.', 'kapilar'],
      [N, 'Diz çöküp masanın altına bakıyorsun. Örtünün altı karanlık, toz kokuyor.'],
      [N, 'Parmakların soğuk bir şeye değiyor: gümüş lale imame. Yanında üç kehribar tane. İmamenin deliğinden bir karış bal rengi ipek sarkıyor.'],
      [N, 'İpin ucunu ışığa tutuyorsun. Kopmamış. Tek hamlede, dümdüz kesilmiş.'],
      [N, 'Örtünün öbür ucu kalkıyor. Leyla da masanın altında, tam karşında, gözü ipin ucunda.'],
      ['leyla', 'Bu ip kopmaz. Babaannemin ipeği bu. Düğümlerini ben attım. Bunu biri kesti.'],
      [N, 'Masanın altında iki aile bir karış uzakta. Leyla’nın nefesi yüzüne değiyor, imame avucunda. Kime göstereceksin?']],
      ipucu: 'Bu küçük gümüş parça bir şahit. Onu kimin eline verdiğin, bu gecenin kimin gecesi olacağını değiştirir.',
      choices: [
        { t: 'İpin ucunu Leyla’ya göster: “Böyle kesebilecek bir şey kimde var?”', to: 'a6b', set: 'leyla_ortak', guven: { leyla: +1 }, delil: 'leyla_ip' },
        { t: 'İmameyi avucunda kapat; Leyla’ya bir şey söyleme', to: 'a6b', set: 'imame_sende', guven: { kadir: +1, leyla: -1 } },
        { t: 'Masanın altından çık, imameyi Şahin Reis’in önüne koy', to: 'a6b', set: 'imame_sahinde', guven: { sahin: +1 }, delil: 'leyla_ip' }] },

    a6b: { set: 'gazino', mood: 'gergin', on: ['leyla', 'tahsin', 'rustem'], lines: [
      [N, 'Leyla ipin ucuna bakıp “Makas” diyor. “Ya da çok keskin bir çakı. Benim makasım bile bu kadar düz kesmez.”', 'leyla_ortak'],
      [N, 'Sonra fısıldıyor: “Bunu kimseye söyleme. Kendi ailene bile.” Peki o kendi ailesine söyleyecek mi?', 'leyla_ortak'],
      [N, 'Avucunu kapatıyorsun. Leyla’nın gözü kapanan avucunda kalıyor, sonra tek kelime etmeden masanın altından çıkıyor.', 'imame_sende'],
      [N, 'Çıkarken başını örtüye çarpıyorsun, Leyla gülmüyor. Aradaki bir karış birden bir dünya oluyor.', 'imame_sende'],
      [N, 'İmameyi Şahin Reis’in önüne, boş mendilin üstüne bırakıyorsun. Leyla babasına “kesilmiş” diye fısıldıyor. Şahin Reis’in yüzü taş kesiyor.', 'imame_sahinde'],
      ['sahin', 'Kesilmiş. Demek ki kazara değil. Demek ki bu masada biri bıçak taşıyor ve bu bıçağı babamın tespihine çekti.', 'imame_sahinde'],
      [N, 'Kadir Baba bir şey diyecek oluyor, vazgeçiyor. İmameyi karşı tarafa sen verdin. Neden, biliyor musun?', 'imame_sahinde'],
      [N, 'Masanın altından çıkıyorsun, salon değişmiş. Herkes ayakta, adamlar ikişer ikişer duvarlara yaslanmış, birbirinin ellerini izliyor.'],
      [N, 'Lavabo koridorundan önce Tahsin çıkıyor, mendille ellerini parmak parmak kuruluyor.'],
      [N, 'Birkaç saniye sonra Rüstem çıkıyor, ağzına nane şekeri atıyor. “Ne bakıyorsun kuzum? Herkesin eli kirlendi bu gece.”'],
      ['tahsin', 'Kusura bakmayın. Mürekkep elime bulaşmıştı. Kâğıt adamıyım, ellerim hep kirlidir.'],
      [N, 'Tahsin oturup sandalyesini yine bir karış geri çekiyor. Yelek zincirindeki gümüş makas bir iki kere sallanıp duruyor.'],
      [N, 'Vestiyerde Saniye Hanım, elinde fişler, askıları izliyor. Bir paltoyu düzeltip yeniden asıyor. Kimsenin dokunmadığı palto niye düzeltilir?'],
      [N, 'Saat biri çeyrek geçiyor. Şahin Reis’in verdiği sürenin bitmesine kırk beş dakika var.'],
      [N, 'Işıklar kendi kendine sönmez. Mahzenin kapısı koridorun sonunda aralık. Kim açık bıraktı?']],
      next: 't1ara' },

    // ---------- Mahzen ----------
    a7: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Mahzene iniyorsun.'],
      [N, 'Merdiven dar, dik, kaygan. Aşağıda rakı fıçısı, ıslak tahta, eski yağ kokusu.'],
      [N, 'Fener ışığı boş kasaları, kırık bir kontrbası, tozdan grileşmiş eski bir sahne yıldızını buluyor.'],
      [N, 'Duvarda solmuş bir afiş: “Mualla Hanım, her cumartesi.”'],
      [N, 'Son basamakta tozun içinde taze ayak izleri. İki çift. Biri geniş, ökçesi aşınmış. Öbürü ince, sivri burunlu, pahalı.'],
      [N, 'Şalter kutusu merdivenin dibinde, kapağı aralık. Fenerini içine tutuyorsun.'],
      [N, 'Ana şalter yukarıda. Yanık yok, sigorta atmamış. Ama kolun üstündeki tozda taze bir el izi var.'],
      [N, 'Yani olay şu: ışıklar gitmedi. Biri söndürdü.'],
      [N, 'Kolu indirip hemen kaldırıyorsun. Yukarıda birkaç kişi aynı anda bağırıyor. Bir saniye buna yettiyse, on bir saniye neye yetmez?'],
      [N, 'Arkanda bir şişe tıngırdıyor. Kasaların arasında, dizlerini karnına çekmiş Nejat oturuyor, elinde bir plak kabı.'],
      [N, 'Nejat’ın gözü plak kabındaki kadına gidiyor, korkusu bir anlığına siliniyor.'],
      ['nejat', 'Halamdır o. Mualla. Bu gazinoyu bana o bıraktı. Ben de doğru dürüst tutamadım. Bak, mahzende sandık kokusundan başka bir şey kalmadı.'],
      ['nejat', 'Vurma! Vurma, ben bir şey yapmadım. Ben ev sahibiyim. Ev sahibi aşağı iner, şalterine bakar, değil mi? Değil mi?'],
      [N, 'Gömleği terden sırtına yapışmış, plak kabını kalkan gibi tutuyor. Kapakta genç bir kadın, saçında kehribar toka.'],
      [N, 'Arkasındaki kasaların üstünde yeni çakılmış, açık renk tahta sandıklar var. Mahzende her şey eski, onlar hariç.'],
      [N, 'Yukarıdan ayak sesleri. Şahin Reis’in sesi tavandan boğuk boğuk iniyor: “Kırk dakika.”'],
      [N, 'Nejat ya konuşacak ya kaçacak. Önce neye uzanıyorsun?']],
      ipucu: 'Korkan adam ya her şeyi söyler ya hiçbir şeyi. Bazen de asıl hikâyeyi, korkan adamın arkasındaki sandıklar anlatır.',
      choices: [
        { t: 'Nejat’ın yakasına yapış: “Şalteri sen indirdin. Kimin için?”', to: 'a7r', set: 'nejat_sikisti', adim: 't1_masa.salter', delil: 'sigorta', guven: { kadir: +1 } },
        { t: 'Yanına çömel, bir sigara uzat: “Sakin ol. Sürpriz kimin fikriydi?”', to: 'a7r', set: 'nejat_yumusak', adim: 't1_masa.salter', delil: ['sigorta', 'plak'] },
        { t: 'Nejat’ı bırak; fenerini yeni sandıklara çevir', to: 'a7r', set: 'mavi_korfez_gordu', guven: { sahin: +1 } }] },

    // ---------- Arka sokak ----------
    a7r: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Yakasından tutup duvara yaslıyorsun. Nejat’ın nefesi kesiliyor.', 'nejat_sikisti'],
      ['nejat', 'Sürpriz içindi! Bana dediler ki, ben öksürünce indir, plak karanlıkta çalsın, herkesin içi yumuşasın. Ben ne bileyim tespih...', 'nejat_sikisti'],
      [N, '“Kim dedi?” diyorsun. Nejat gözünü kapatıyor: “Kimse. Hiç kimse. Kendi kafamdan yaptım.” Yalan söylerken bile terliyor adam.', 'nejat_sikisti'],
      [N, 'Sigarayı alıyor ama eli öyle titriyor ki ateşi sen yakıyorsun. İlk nefeste öksürüyor. Bu gece öksürükler hayra alamet değil.', 'nejat_yumusak'],
      ['nejat', 'Plak. Karanlıkta çalsın istediler. Rahmetli Hüsnü Reis’in en sevdiği şarkı. Biri öksürünce indirecektim, on saniye sonra kaldıracaktım. Bana rica edildi.', 'nejat_yumusak'],
      ['nejat', 'Kim mi? Söyleyemem. Bu mekânın tapusu benim değil artık. Kimin olduğunu sorma bana.', 'nejat_yumusak'],
      [N, 'Fenerini sandıklara çeviriyorsun. Kapaklarında mavi harfler: “MAVİ KÖRFEZ. AMBARA TESLİM.” Altında bugünün tarihi.', 'mavi_korfez_gordu'],
      ['nejat', 'Onlar mı? Bir müşteri bıraktı. Yarın sabah Eski Ambar’a taşınacakmış. Ambar kimin, bana ne? Para peşin.', 'mavi_korfez_gordu'],
      [N, 'Eski Ambar. Yedinci madde, iki ailenin ortak malı olacak yer. Oraya şimdiden sandık taşınıyorsa kimin hesabına taşınıyor?', 'mavi_korfez_gordu']],
      next: 't1nejat' },

    a8: { set: 'sokak', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Nejat’ı mahzende bırakıp arka kapıdan çıkıyorsun. Biraz hava lazım.'],
      [N, 'Arka sokak dar ve ıslak, taşlarda sarı lamba ışığı titriyor. Deniz ve yosun kokusu.'],
      [N, 'Sokağın ucunda Eski Ambar’ın iskele ışıkları. Bir kedi çöp tenekesinden atlayıp kayboluyor. Bu gece akıllı davranan tek canlı o.'],
      [N, 'Arkanda kapı açılıyor. Leyla yakasını kaldırıp gelip duvara, tam yanına yaslanıyor.'],
      ['leyla', 'İçeride kimse nefes almıyor. Babam yüzüğünü çevirmeyi bıraktı. Bunu en son annem öldüğünde yapmıştı.'],
      ['leyla', 'Mahzende ne buldun? Yüzünden anlaşılıyor bir şey bulduğun. Söyleme istersen. Ama yüzün söylüyor zaten.'],
      [N, '“Bir el izi” diyorsun. “Şalterin kolunda. Işıkları biri söndürdü.” Leyla yutkunuyor.', 'nejat_sikisti'],
      [N, '“Bir plak” diyorsun. “Karanlıkta çalsın diye biri Nejat’tan rica etmiş.” Leyla’nın yüzü değişiyor: “O şarkı dedemin şarkısıydı. Onu bu masada kim çaldırır?”', 'nejat_yumusak'],
      [N, '“Sandıklar” diyorsun. “Mavi Körfez diye bir şirketin. Ambara gidiyorlar.” Leyla bu adı ilk kez duyuyor gibi. Ya da öyle yapmayı iyi biliyor.', 'mavi_korfez_gordu'],
      [N, 'Ceplerine bakıyor, sonra sana. Ödünç aldığı şeyi ne zaman geri vereceğini hesaplıyor.', 'cakmak_leylada'],
      ['leyla', 'Çakmağın bende. Hâlâ yakmadım. Yakarsam geri vermem gerekir mi diye düşünüyorum.', 'cakmak_leylada'],
      ['leyla', 'Sen dikkatli birisin dedim ya. Şimdi de dikkatli ol. Bu gece birileri bu masanın imzalanmasını istemiyor. Kim, bilmiyorum.', 'leyla_espri'],
      ['leyla', 'Karşı masayla konuşmazsın, biliyorum. Ben de seninle konuşmuyorum. Duvarla konuşuyorum. Duvar dinliyor mu?', 'leyla_mesafe'],
      [N, 'Leyla başını duvara yaslayıp gözünü kapatıyor. Tek küpesi lamba ışığında sallanıyor.'],
      [N, 'Öbür küpeyi soruyorsun. Gözünü açmadan, yorgun yorgun gülümsüyor.'],
      ['leyla', 'Geçen hafta tespihin ipini burada, bu gazinoda dizdim. Nejat Amca ışığı iyi diye sahnenin önündeki masayı verdi. Akşam eve gittiğimde bir küpem yoktu. Bütün salonu aradım. Yok.'],
      ['leyla', 'Annemin küpesiydi. Bu gece tespihi getirirken düşündüm, bu salon benden bir şey aldı, bir şey daha almasın. Aldı işte.'],
      [N, 'Sesinde ağlamaklı bir şey yok, yalnızca yorgunluk. Cebinde parmaklarının arasında bir şey çeviriyor.'],
      [N, 'Sokağın öbür ucunda, ambarın yokuşunda iki gölge. Birinin elinde çakmak alevi; karşısındakinin sigarasını yakıyor.'],
      [N, 'Alevin ışığında ince çerçeveli bir gözlük parlıyor. Öbür gölge sırtı dönük, bileğinde bir şey ışığı yakalıyor. Sonra alev sönüyor.'],
      [N, 'Leyla da görüyor, elini yavaşça koluna koyuyor. Gölgeler kımıldıyor. Ne yapıyorsun?']],
      ipucu: 'Gölgelerin peşine düşersen bir şey görürsün, ama yanındaki kişiyi bırakırsın. Kalırsan bir şey kazanırsın, ama ne kaybettiğini bilmezsin.',
      choices: [
        { t: 'Leyla’nın elini kolunda bırak: “Bu gece biterse yine düşman mı olacağız?”', to: 'a8b', set: 'leyla_yakin1', guven: { leyla: +1 } },
        { t: 'Kolunu çek, gölgelerin peşinden yokuşa koş', to: 'a8b', set: 'golge_takip', delil: 'arka_sokak', guven: { leyla: -1 } },
        { t: 'Leyla’ya dön: “Amcan Tahsin, ambara neden bu kadar meraklı?”', to: 'a8b', set: 'tahsin_soru', guven: { sahin: +1, leyla: -1 } }] },

    // ---------- Üst kat: Nejat'ın odası ----------
    // ---------- Sokaktan dönüş, vestiyer ----------
    a8b: { set: 'sokak', mood: 'gece', on: ['leyla?leyla_yakin1'], lines: [
      [N, 'Leyla elini çekmiyor. Bir süre ikiniz de karanlığa bakıyorsunuz. İki düşman ailenin çocukları için fazla rahat bir sessizlik.', 'leyla_yakin1'],
      ['leyla', 'Düşman mı? Bilmiyorum. Bu gece biterse sana çakmağını geri vermeye gelirim. O zaman düşündüğümü söylerim.', 'leyla_yakin1'],
      [N, 'Sonra elini çekip içeri giriyor. Kapı kapanırken bile eli hâlâ kolunda gibi.', 'leyla_yakin1'],
      [N, 'Yokuşa koşuyorsun, ayağın ıslak taşta kayıyor. Köşeyi dönüyorsun: sokak boş. Yerde hâlâ dumanı tüten bir izmarit.', 'golge_takip'],
      [N, 'Ama son anda gördün: sırtı dönük gölgenin bileğinde altın kasalı eski bir saat vardı. Tam o sırada gazinonun yan kapısı kapanıyor.', 'golge_takip'],
      [N, 'Geri dönüyorsun, Leyla gitmiş. Eşikte yalnızca parfümünün kokusu.', 'golge_takip'],
      [N, 'Leyla’nın yüzü kepenk iner gibi kapanıyor. Eli kolundan düşüyor.', 'tahsin_soru'],
      ['leyla', 'Amcam babamın kasasıdır. Her kâğıt onun elinden geçer. Bunu sorduğuna göre bir şey biliyorsun. Bilmiyorsan, susmayı öğren.', 'tahsin_soru'],
      [N, 'İçeri giriyor, kapıyı açık bırakıyor. Davet mi, uyarı mı? Leyla’da kapılar iki anlama birden açılıyor.', 'tahsin_soru'],
      [N, 'Sokakta bir süre yalnız kalıyorsun. Saat işliyor ve senin lehine işlemiyor.'],
      [N, 'Arka kapıdan, vestiyerin önünden giriyorsun. Numaralı askılar; paltolar, ceketler, bir şal. On dört numarada senin ceketin.'],
      [N, 'Tezgâhın arkasında Saniye Hanım. Altmışlarında, gözlüğü ipe bağlı, önünde kareli bir defter. Gazino açıldığından beri vestiyer onun.'],
      [N, 'Seni görünce defteri kapatıp elini üstüne koyuyor, kaçacakmış gibi.'],
      [N, '“Hayırlı geceler Saniye Hanım.” “Hayırlı olsun.” Sonra çok alçak sesle: “Bu gece askılarım karıştı evladım. Hiç karışmazdı.”'],
      [N, 'Ne demek istediğini soramadan merdivenden biri sesleniyor. Saniye Hanım defteri çekmeceye kilitliyor, anahtarı yakasındaki zincire takıyor. Bir defter niye bu kadar korunur?']],
      next: 't1sira' },

    a9: { set: 'gazino_ust', on: ['kadir', 'rustem'], lines: [
      [N, 'Merdivenden ses yeniden geliyor: “Kadir Baba yukarıda. Seni istiyor.”'],
      [N, 'Üst kat, Nejat’ın odası. Yeşil çuhalı tek bir kumar masası, tavanda tek lamba. Pencereden iskele ve kapkara deniz.'],
      [N, 'Kadir Baba pencerenin önünde, yüzü kapıya dönük. Rüstem masanın kenarına ilişmiş, bacağını sallıyor. Odada rahat görünen tek kişi o.'],
      ['kadir', 'Kapıyı kapat {evlat}. Bu odada üçümüz varız. Üçümüzden başkası duymayacak.'],
      [N, 'Kapıyı kapatıyorsun. Lamba hafifçe sallanıyor, gölgeler çuhanın üstünde gidip geliyor.'],
      ['kadir', 'Racon nedir bilirsin. Barış masasından bir şey kaybolursa, o şeyi kaybeden aile hırsızı ister. Bulunamazsa masayı kuranın adamını ister. Masayı ben kurdum.'],
      ['kadir', 'Yani bu gece hırsız bulunmazsa Şahin benden bir adam isteyecek. Ve en yakınımdakini isteyecek. Neden, biliyor musun? Çünkü ben de onun yerinde olsam öyle yapardım.'],
      [N, 'En yakınındaki sensin. Kadir Baba bunu söylemiyor. Gerek yok.'],
      ['kadir', 'Masanın altından ne çıktı? Herkes gördü, eğildin. Ne gördüysen bana söyle.'],
      [N, 'Avucunu açıyorsun: gümüş imame, ucunda kesik ipek. Kadir Baba almıyor. “İyi ettin” diyor. “Bunu bizim elimizde görmeleri daha iyi.” Gerçekten iyi mi?', 'imame_sende'],
      [N, 'Kadir Baba’nın gözleri kısılıyor: “İmameyi Şahin’e verdin. Benim masamdan çıkanı karşı tarafa verdin. Neden bana getirmedin?” Cevap beklemiyor.', 'imame_sahinde'],
      ['rustem', 'Bir de Leyla Hanım’la masanın altında fısıldaştın kuzum. Herkes gördü. Ne konuştunuz? Tespih mi, başka bir şey mi?', 'leyla_ortak'],
      [N, 'Kadir Baba yeğenine bir şey demiyor ama sorunun odada kalmasına izin veriyor. Bu da bir cevap.', 'leyla_ortak'],
      ['rustem', 'Dayı, ben söyledim sana. Nejat. Borç boğazına kadar. Savaş çıkarsa semtin bütün mekânları ona kalır. Kim kazanır bu işten? O kazanır.'],
      [N, 'Rüstem konuşurken saatini yine kulağına götürüyor. Saatinden de hikâyesinden de emin değil gibi.'],
      [N, 'Masada açık bir iskambil destesi, en üstte maça kızı. Kadir Baba onu parmağıyla çevirip kapatıyor.'],
      [N, 'Cevizlerden birini avucundan alıp sana uzatıyor. On iki yılda ilk kez çiftini bozuyor.'],
      ['kadir', 'Tut şunu. Sabaha kadar sende kalsın. Sabah bana geri getir. İki ceviz bir arada değilse ben uyuyamam, bilirsin.'],
      [N, 'Ceviz avucunda sıcak. Kadir Baba bunu sana hiç vermemişti. Şimdi vermesi seni sevindirmiyor, korkutuyor.'],
      ['kadir', 'Şimdi söyle. Ne gördün, ne buldun? Kimden şüpheleniyorsun?'],
      [N, 'Pencereden iskelede bir motorun ışığı Eski Ambar’ın paslı kapısına vurup geçiyor. Yirmi yıldır karanlık olan ambarın bir penceresinde bir an ışık yanıyor gibi. Ya da camdaki yansıma.'],
      [N, 'Rüstem’in bacağı sallanmayı kesiyor. Kimin adını veriyorsun?']],
      sure: 9,
      ipucu: 'Bu odada verdiğin ad, Kadir Baba’nın sabaha kadar kime güveneceğini değiştirecek. Bazen en doğru cevap, odadaki birini rahatsız edendir.',
      choices: [
        { t: '“Nejat. Şalteri o indirdi. Bunu biliyorum.”', to: 'a10', set: 'supheli_nejat', guven: { kadir: +1 } },
        { t: '“Karşı masadan biri. Tahsin’den şüpheleniyorum.”', to: 'a10', set: 'supheli_tahsin', guven: { kadir: +1, sahin: -1 } },
        { t: '“Daha bilmiyorum Baba. Ama bu gece bu binadaki herkes bir şey saklıyor.”', to: 'a10', set: 'supheli_yok', varsayilan: true, guven: { kadir: -1 } }] },

    // ---------- Salon: Cevdet konuşuyor ----------
    a10: { set: 'gazino', mood: 'gergin', on: ['kadir', 'rustem', 'nejat'], delil: 'papagan_sozu', lines: [
      ['rustem', 'Gördün mü dayı? Ben ne dedim. Kuzum da aynı şeyi diyor.', 'supheli_nejat'],
      [N, 'Kadir Baba başını sallıyor ama cevizini çevirmiyor. Elinde tek ceviz kaldı, tek ceviz dönmüyor.', 'supheli_nejat'],
      ['kadir', 'Tahsin mi? Bunu Şahin’in yüzüne söylersen bu gazinodan sabaha kimse çıkmaz. Kanıtın olmadan bir kere daha ağzına alma.', 'supheli_tahsin'],
      [N, 'Rüstem kahkahayı basıyor; fazla yüksek, fazla erken. “Kuzum, Tahsin puro bile yakamıyor, tespih mi çalacak?”', 'supheli_tahsin'],
      [N, 'Kadir Baba dönüp uzun uzun denize bakıyor. Deniz de cevap vermiyor.', 'supheli_yok'],
      ['kadir', 'Herkes mi? Ben de mi {evlat}? On iki yıl yanımda durdun. İlk kez bilmiyorum diyorsun. Bu iyi bir şey mi, kötü bir şey mi, ben de bilmiyorum.', 'supheli_yok'],
      [N, 'Rüstem’in yüzünden bir şey geçiyor. Rahatlama mı, korku mu, yakalayamıyorsun.', 'supheli_yok'],
      [N, 'Merdivende Rüstem kolunu omzuna atıyor, nane kokusu yüzüne çarpıyor. “Kuzum, dayım sana ceviz verdi, bana kırk yılda vermedi. Bunu unutma.” Tehdit mi, tebrik mi?'],
      [N, 'Salonda saat birine yirmi var. Şahin Reis’in verdiği sürenin yarısı gitti.'],
      [N, 'Herkes yerinde. Tahsin gözlüğünü siliyor, Şahin Reis su içiyor, Leyla babasının arkasında gözü yerde.'],
      [N, 'Leyla başını kaldırıp seni görüyor, bir an. Sonra elini cebine sokuyor; çakmağın orada, parmakları bırakmıyor.', 'cakmak_leylada'],
      [N, 'Leyla seni görünce başını çeviriyor ama yakasını düzeltirken parmakları bir an duruyor. Arka sokakta kolundaki parmaklar.', 'leyla_yakin1'],
      [N, 'Leyla gözünü yerden kaldırmıyor. Sokakta verdiği cevap hâlâ aranızda duruyor.', 'tahsin_soru'],
      [N, 'Cevdet kafeste bir uçtan öbür uca gidip geliyor, tüyleri kabarık. Bu salonda sinirini saklamayan tek kişi o.'],
      [N, 'Sonra durup salona dönüyor ve daha önce hiç duymadığın bir şey bağırıyor:'],
      [N, '“Sus kuzum! Sus! Sus kuzum!”'],
      [N, 'Birkaç kişi sinirden gülüyor. Nejat kafese örtü atmaya çalışıyor, Cevdet örtünün altından inatla bir kere daha bağırıyor: “Sus kuzum!”'],
      ['nejat', 'Bunu ondan önce hiç söylemezdi. Yemin ederim. Kırk yıldır “Hoş geldin” der, “Barış” der, bir de Mualla Hanım’ın adını. Bu yeni.'],
      [N, 'Cevdet örtünün altından başını çıkarıp seni görüyor, yalnızca sana “Hoş geldin” diyor. Sonra yine bütün salona: “Sus kuzum!”', 'cevdet_dost'],
      [N, 'Plağın etiketinde Mualla Hanım’ın adı ve el yazısıyla bir not: “Hüsnü Bey’e, kehribar gecesinin hatırasına.”'],
      [N, 'Bi dakka. Papağan yeni lafı nereden öğrenir? Biri kafesin dibinde o lafı sıkı sıkı söyleyince.'],
      [N, 'Rüstem’in çenesi kıpırdıyor, nane şekeri dişlerinin arasında çatırdıyor. Ona bakan bir tek sen varsın.'],
      [N, 'Şahin Reis’in önünde, mendilin üstünde senin getirdiğin imame. Herkes bakıyor, kimse dokunmuyor.', 'imame_sahinde'],
      [N, 'İç cebinde imamenin ağırlığı. Gümüş ısınmış, cevizin yanında yatıyor.', 'imame_sende'],
      [N, 'Kafesin önündeki yem kabından bal rengi bir kırıntı parlıyor. Şahin Reis saatine bakıyor. Neye uzanıyorsun?']],
      ipucu: 'Bir kuşun ağzındaki söz, bir sorunun cevabı olabilir. Ama soruyu yanlış kişiye sorarsan, cevabı da o kişi duyar.',
      choices: [
        { t: 'Kafese git, örtüyü kaldır, yem kabını parmaklarınla karıştır', to: 'a11', set: 'kafese_bakti', adim: 't1_masa.cevdet', delil: 'kafes_tozu', guven: { sahin: -1 } },
        { t: 'Rüstem’e dön: “Bu salonda en çok kim kuzum der?”', to: 'a11', set: 'rustem_sordu', guven: { kadir: -1 } },
        { t: 'Kafesi bırak, masaya dön: “Süre doldu sayın. Aramayı başlatalım.”', to: 'a11', set: 'masaya_dondu', guven: { sahin: +1 } }] },

    // ---------- Arama: masada yeni kriz ----------
    a11: { set: 'gazino', mood: 'gergin', on: ['sahin', 'kadir', 'leyla', 'tahsin', 'rustem'], son: true, delil: 'cepteki_tane', lines: [
      [N, 'Örtüyü kaldırıyorsun. Cevdet geri çekilip seni izliyor, parmakların yem kabına giriyor.', 'kafese_bakti'],
      [N, 'Ayçiçeği, leblebi, mısır, ve dipte bal rengi kırıntılar: kehribar tozu. Yanında kıvrılmış bir parmak ipek.', 'kafese_bakti'],
      [N, 'Tespih burada mıydı? Kim koydu, kim aldı? Cevdet gagasıyla parmağını çimdikliyor. Acıtmıyor, uyarıyor.', 'kafese_bakti'],
      [N, 'Arkandan Şahin Reis: “Kuş kafesinde ne arıyorsun Kadir’in sağ kolu? Tespihi orada mı sakladın?” Birkaç baş sana dönüyor.', 'kafese_bakti'],
      [N, 'Rüstem geniş geniş gülümsüyor: “Herkes kuzum der kuzum. Yarım İstanbul. Dayım bile der, değil mi dayı?”', 'rustem_sordu'],
      [N, 'Kadir Baba demez. Bunu sen de bilirsin, Rüstem de. Kadir Baba sana öyle bakıyor ki sorduğuna pişman oluyorsun.', 'rustem_sordu'],
      [N, 'Şahin Reis başını sallıyor: “Doğru. Bekleyecek bir şey kalmadı.” Adamlarına işaret ediyor, salon bir derece daha soğuyor.', 'masaya_dondu'],
      [N, 'Şahin Reis ayağa kalkıp su kadehini bırakıyor.'],
      ['sahin', 'Sen. Emanet aldım diyen. Sıra sende değil, sıra herkeste. Ama sende biraz daha fazla.', 'blofcu'],
      [N, 'Blöfün bir saat dayandı. Bu semtte fena rekor değil. Şimdi herkes ceplerinin boş olduğunu görecek.', 'blofcu'],
      [N, 'Kilitli kapının anahtarı hâlâ cebinde. Herkesi içeride tuttun. Hırsız da içeride, sen de.', 'kapilar'],
      ['sahin', 'Süre doldu. Racon belli. Herkes ceplerini bu masaya boşaltır. Benim adamlarım da, Kadir’in adamları da. Ben de boşaltırım.'],
      [N, 'İlk o boşaltıyor: bir mendil, bir yüzük kutusu, eski bir fotoğraf. Fotoğrafta elinde aynı tespihle genç bir adam. Babası.'],
      [N, 'Sonra herkes: çakmaklar, anahtarlar, cüzdanlar. Tabancalar namlusu yere bakacak şekilde masanın kenarına diziliyor. Barış masası pazar tezgâhına döndü.'],
      [N, 'Tahsin bir kalem, bir not defteri, gözlük bezi çıkarıyor. Gümüş puro makası zincirinde kalıyor. Kimse bakmıyor; zincir zincirdir sonuçta.'],
      [N, 'Rüstem ceplerini tersine çeviriyor: nane şekeri, bir tomar para, saatinin kurma anahtarı. “Temiz” diyor, gülüyor.'],
      [N, 'Nejat’ın elleri öyle titriyor ki bozukluklar yere saçılıyor. Mahzende yakasını tuttuğun adam sana bakmıyor bile.', 'nejat_sikisti'],
      [N, 'Nejat sana bir bakış atıyor; verdiğin sigaranın yarısı kulağının arkasında. Teşekkür mü, yardım mı istiyor? İkisi birden belki.', 'nejat_yumusak'],
      [N, 'Nejat’ın cebinden bir kâğıt çıkıyor, köşesinde mavi bir mühür: Mavi Körfez. Geri almaya uzanıyor, vazgeçiyor.', 'mavi_korfez_gordu'],
      [N, 'Sen de boşaltıyorsun. Ama Kadir Baba’nın cevizi avucunda kalıyor. Kimse istemiyor; ceviz cevizdir.'],
      [N, 'Saniye Hanım vestiyerden kucak dolusu paltoyla geliyor, ceketler tek tek masada silkeleniyor. Seninki de on dört numaradan geliyor.'],
      [N, 'O ceketi on dört numaraya astığından beri eline almadın. Ama yakası içe kıvrılmış. Sen hiç öyle kıvırmazsın.'],
      [N, 'Rüstem ceketlere değil saatine bakıyor. Arka sokakta alevin ışığında parlayan da bir saatti.', 'golge_takip'],
      [N, 'Saniye Hanım’ın gözü bir an Rüstem’in durduğu yere kayıp yere iniyor. Fişleri sayıyor, şaşırıyor, baştan başlıyor.'],
      [N, 'Şahin Reis’in adamlarından biri senin ceketini kaldırıp silkeliyor.'],
      [N, 'Yere bir şey düşüyor.'],
      [N, 'Küçük, yuvarlak, bal rengi bir şey parkede zıplıyor, yuvarlanıyor. Bütün salon sesini dinliyor: tık, tık, tık.'],
      [N, 'Ve tam Şahin Reis’in ayakkabısının ucunda duruyor.'],
      [N, 'Kehribar bir tane. Deliğinden bir parmak ipek sarkıyor.'],
      [N, 'Cevdet örtünün altından boğuk boğuk: “Barış! Barış!” Kimse gülmüyor.'],
      [N, 'Şahin Reis taneyi iki parmağıyla alıp ışığa tutuyor. Uzun uzun bakıyor. Sonra gözünü sana kaldırıyor.'],
      ['sahin', 'Kadir. Senin sağ kolunun cebinden babamın tespihi çıktı.'],
      [N, 'Kadir Baba’nın avucunda ceviz duruyor. Ses kesildi. Bu ses kesilirse canım sıkılmış demektir, demişti.'],
      [N, 'Leyla sana bakıyor; sormaya korktuğu bir soru var gözünde. Tahsin gözlüğünü itiyor, Rüstem bir nane şekeri daha atıyor.'],
      [N, 'Bütün eller aynı anda tabancalara gidiyor. Kadir Baba ayağa kalkıp sana dönüyor, ağzını açıyor.']],
      gelecek: 'Gelecek bölümde: Racon açık; hırsız, malı çalınan aileye teslim edilir. Kadir Baba sabah ezanına kadar seni kimin eline vereceğine karar verecek. Sen de o zamana kadar gerçek hırsızı.' }
  }
};
