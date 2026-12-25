import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 5: "Bostan"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/SANDIK_KANON.md
// Hayriye Teyze'nin kedi kamerası, vapurda Ayşen Hanım, Ataşehir'de Kuzguncuk Yapı'nın ofisi, Deniz'in kafesinin arka kapısı, gece bostanda kazıklar, gece ikide mutfak.
// Büyük kararlar: k5_plan_foto / k5_plan_birak (e1), k5_baba_bilsin / k5_baba_bilmesin (e3, süreli).
// Sonraki bölümlerin okuduğu küçük bayraklar: kamera_al (delil foto), aysen_liste, is_cevap, gece_yakin / gece_dost.

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  gorevler: [
    { id: 's5_bostan', ad: 'Bostanın sırrı', alt: 'Tel örgünün arkasında ne planlandığını öğren ve kanıtla.',
      adimlar: [{ id: 'kamera', ad: 'Bülbül’ün kamerasını al' }, { id: 'plan', ad: 'Ofisteki planı belgele' }, { id: 'deniz', ad: 'Deniz’i ikna et' },
        { id: 'kazik', ad: 'Konuşan kazığı bul' }, { id: 'baba', ad: 'Babana anlat' }], gerek: 3,
      odul: { guven: { baba: +1 }, not: 'Elinde artık bir dosya var. Baban o dosyayı teslim defterinin arasına koyuyor.' } },
    { id: 's5_yan', ad: 'İncirin dibinde', yan: true, alt: 'Oğuz bu gece bostanda yalnız kalmasın.',
      adimlar: [{ id: 'oguz', ad: 'Gece Oğuz’un yanında kal' }], odul: { not: 'Oğuz o gece incirin dibinde uyuyakaldı. Uyandığında omzunda senin ceketin vardı.' } }],
  onceki: [
    ['Münazarada babana “bilmiyorum, öğreneceğim” dedirttin.', 'k4_cevap_durust'],
    ['Münazarada babana tel örgünün hesabını Cevdet’e sordurdun.', 'k4_cevap_saldir'],
    ['Münazarada babana incir ağacını anlattırdın.', 'k4_cevap_incir'],
    ['Cevdet’in tespih tanesini ona verdin. “Ödeştik” dedi.', 'k4_tane_ver'],
    ['Cevdet’in bostanda düşürdüğü taneyi kendine sakladın.', 'k4_tane_sakla'],
    ['Deniz sana Kuzguncuk Yapı’nın genel müdürünün kartvizitini verdi: Murat Kaya, Ataşehir.']],
  nodes: {
    g5soguk: { set: 'bahce', mood: 'gece', soguk: true, lines: [
      [N, 'Bir fenerin ışığında turuncu bir kazık görünüyor. Sonra bir tane daha, sonra on sekiz tane daha.'],
      [N, 'Yüz yaşındaki incirin dibine de bir kazık çakılmış. İpine bir etiket bağlanmış, rüzgârda dönüyor.'],
      [N, 'Bir el kazığı tek hamlede söküp çıkarıyor.'],
      [N, 'O ele gelmeden önce bir kedinin gece çektiklerini izlemen ve Ataşehir’de otuz ikinci kata çıkman gerekiyor.']],
      next: 'e0' },

    e0: { set: 'kuzguncuk', mood: 'safak', bolum: 'Bölüm 5 · Bostan', on: ['hayriye'], lines: [
      [N, 'Sabah yedide Hayriye Teyze penceresinden iple bir sepet sarkıtıyor. Sepetin içinde torununun tableti ve bir not var: “Yukarı gel.”'],
      [N, 'Hayriye Teyze’nin salonunda tablet bir çay bardağına dayanmış duruyor. Ekranda Bülbül’ün tasma kamerasından gece görüntüleri oynuyor.'],
      ['hayriye', 'Torunum Ankara’dan açtı, uzaktan. Ben bakamadım, sen bak. Gece yarısı bostan.'],
      [N, 'Görüntü sarsıntılı. Tel örgünün içinde iki adam var; biri üç ayaklı bir ölçüm aleti kuruyor, öteki fenerle toprağı aydınlatıyor.'],
      [N, 'Fener tutan adamın öbür elinde bir tespih sallanıyor. Kehribar taneler fenerin ışığında parlıyor.'],
      ['hayriye', 'O tespihi on sekiz yıldır duyuyorum. Bakkalda, camide, cenazede. Şimdi de bostanda.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Bakayım teyze.', y: 1, cevap: 'Bak, gözün benden iyi.' }, { t: 'Torununuz iyi mi?', y: 0, cevap: 'İyi. Ankara soğuk diyor.' }] }],
      ipucu: 'Bir kedinin gördüğü, bir mahkemenin görmek isteyeceği şey olabilir.',
      choices: [
        { t: '“Kaydı bana atın teyze. Bülbül’ün adıyla saklarım.”', to: 'e0g', set: 'kamera_al', guven: { oy: +1 }, delil: 'foto', adim: 's5_bostan.kamera' },
        { t: '“Kediyi bu işe karıştırmayalım. Sizde kalsın.”', to: 'e0g', set: 'kamera_birak', guven: { cevdet: +1 } }] },

    e0g: { set: 'kuzguncuk', mood: 'safak', on: ['hayriye'], lines: [
      [N, 'Hayriye Teyze tabletin ekranına parmağıyla iki kez dokunuyor ve telefonun titriyor. Dosyanın adı “Bülbül gece.”', 'kamera_al'],
      [N, 'Hayriye Teyze tableti kucağına alıyor. “Peki” diyor. “Ama silmem.”', 'kamera_birak'],
      [N, 'Fener tutan adamın yürüyüşü sana tanıdık geliyor. Kehribar taneyi geri verdiğin akşam Cevdet kahvehanenin kapısından tam böyle, omzu düşük çıkmıştı.', 'k4_tane_ver'],
      [N, 'Cebindeki kehribar tane parmaklarının arasında ılık duruyor.', 'k4_tane_sakla']],
      next: 'e0f' },

    e0f: { set: 'kuzguncuk', mood: 'safak', on: ['hayriye'], lines: [
      [N, 'Duvarda bıyıklı, gözlüklü bir adamın fotoğrafı asılı. Elinde bir incir tutuyor, gülüyor.'],
      ['hayriye', 'Kocam İsmail. Bana o incirin altında evlenme teklif etti. Kırk iki yıl önce, ağustosta. İncirin biri dalından düştü, kafama.'],
      ['hayriye', 'Ben “evet” dedim. İncir için mi dedim, onun için mi, bilmiyorum hâlâ.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Çok tatlı.', y: 1, cevap: 'Tatlı değildi, sertti incir.' }, { t: '(gülümse)', y: 0 }] }],
      next: 'e0n' },

    e0n: { set: 'iskele', lines: [
      [N, 'İskelede Necati amca seni kolundan yakalıyor. Kırık ekranlı telefonunu iki eliyle tutuyor, yüzü kıpkırmızı.'],
      [N, '“Kızıma sesli mesaj atacaktım” diyor. “Bastım, konuştum. Mahalle grubuna gitmiş.”'],
      [N, 'Mesajı açıyorsun. Necati amcanın sesi: “Kızım, Cevdet’in ekmeği yine bayat. Babana söyle, oyumu Tahsin’e vereceğim, kimse duymasın.”'],
      [N, 'Altında şimdiden on iki gülen yüz var. Vapurun kalkmasına üç dakika.']],
      ipucu: 'Necati amcanın sırrı artık bütün mahallenin. Ne kadarını geri alabileceğin sana bağlı.',
      choices: [
        { t: 'Mesajı herkesten sil. Hızlı ol.', to: 'e0b', set: 'necati_sil' },
        { t: 'Bırak kalsın: “Amca, bundan iyi kampanya olmaz.”', to: 'e0b', set: 'necati_birak' },
        { t: 'Kızına doğru göndermeyi öğret, bir de özür mesajı kaydet.', to: 'e0b', set: 'necati_ogret', guven: { baba: +1 } }] },

    e0b: { set: 'vapur', lines: [
      [N, 'Mesaj siliniyor ama yedi kişi çoktan dinlemiş. Necati amca “Yedi kişi bir şey değil” diyor, vapurun kapısına kadar arkandan el sallıyor.', 'necati_sil'],
      [N, 'Necati amca bir süre telefonuna bakıyor, sonra gülmeye başlıyor. “Kimse duymasın dedim ama” diyor. “Duysunlar.”', 'necati_birak'],
      [N, 'Necati amca kızına ilk kez doğru kişiye sesli mesaj atıyor. Vapur kalkarken iskeleden bağırıyor: “Görüldü! Görüldü yazıyor!”', 'necati_ogret'],
      [N, 'Kartvizitteki adres Ataşehir. Kuzguncuk’tan Kadıköy’e vapur, oradan otobüs. Güvertede bir simitçi dolaşıyor, martılar vapurun peşinde.'],
      [N, 'Telefonuna iş e-postaları düşüyor. Kaan iki haftalık iznini “anlayışla” karşıladığını yazmış, altına da üç toplantı daveti eklemiş.'],
      [N, 'Son e-posta beş dakika önce gelmiş: “Pazartesi müşteri sunumu var. Sensiz olmaz. Dönüşünü netleştirelim mi?”']],
      ipucu: 'Levent seni bekliyor. Ne kadar beklemesini istiyorsun?',
      choices: [
        { t: 'Cevap yaz: “Pazartesi oradayım Kaan. Merak etme.”', to: 'e0c', set: 'is_cevap', guven: { sehir: +1 } },
        { t: 'Telefonu sessize al. Kaan bekleyebilir.', to: 'e0c', set: 'is_sessiz', guven: { sehir: -1, baba: +1 } }] },

    e0c: { set: 'vapur', lines: [
      [N, 'Kaan bir dakika içinde başparmak gönderiyor. Bir dakika sonra bir toplantı daveti daha.', 'is_cevap'],
      [N, 'Ekran kararıyor. İlk kez bir sabah e-posta okumadan denize bakıyorsun.', 'is_sessiz']],
      next: 'e0d' },

    e0d: { set: 'vapur', on: ['aysen'], lines: [
      [N, 'İç salonda pencere kenarında tanıdık bir gözlük görüyorsun. Elinde bir dosya ve bir termos ıhlamur: Ayşen Hanım, işe gidiyor.'],
      ['aysen', 'Kampanya müdürü. Bugün dosya yok mu? Bu sefer sıra numarası almadan da oturabilirsiniz.'],
      [N, 'Karşısına oturuyorsun. Ayşen Hanım ıhlamurundan bir yudum alıp pencereden Kız Kulesi’ne bakıyor.'],
      ['aysen', 'Bir şey söyleyeyim, tarafsız olarak. Seçmen listeleri bu hafta askıda. İtiraz süresi kısa, üç gün.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Oturuyorum.', y: 1, cevap: 'Oturun. Ihlamur da var.' }, { t: 'Günaydın.', y: 0 }] }],
      ipucu: 'Tarafsız bir memurun söylediği her şey bir şey söyler.',
      choices: [
        { t: '“Bir adreste fazla insan kayıtlıysa ne olur?”', to: 'e0e', set: 'aysen_liste', guven: { oy: +1 } },
        { t: '“Siz Kuzguncuk’ta mı oturuyorsunuz?”', to: 'e0e', set: 'aysen_sohbet', guven: { anne: +1 } }] },

    e0e: { set: 'vapur', on: ['aysen'], lines: [
      ['aysen', 'Belgeyle itiraz edilir. Dilekçe, adres, isim. Kurul bakar. Belgesiz itiraz rüzgârdır, geçer.', 'aysen_liste'],
      [N, 'Ayşen Hanım dosyasını kucağına çekiyor. “Bunu ben söylemedim” demiyor; söylemesine gerek yok.', 'aysen_liste'],
      ['aysen', 'Çengelköy. Annenizin gözlemesini her pazar iskelede yerim. Bunu da kimseye söylemeyin, tarafsızlığım bozulur.', 'aysen_sohbet'],
      [N, 'Vapur Kadıköy’e yanaşıyor. Ayşen Hanım termosunu kapatıp kalkıyor ve kalabalığın arasında kayboluyor.']],
      next: 'e0x' },

    e0w: { set: 'ofis', lines: [
      [N, 'Ataşehir’de cam bir kulenin lobisinde turnikelerin başında bir güvenlik görevlisi kime geldiğini soruyor. Murat Bey diyorsun.'],
      [N, 'Görevli yüzüne dikkatle bakıyor. Sonra sesini alçaltıyor: “Sen Tahsin amcanın çocuğu değil misin? Ben Hamdi’nin yeğeniyim. Fırının.”'],
      [N, 'Kuzguncuk’ta herkes herkesi tanır; Ataşehir’de de tanıyormuş. Görevli turnikeye bakıyor, sonra sana.'],
      [N, '“Randevun yoksa giremezsin” diyor. “Ama ben öğle arasındayım, beş dakika kimseyi görmem.”']],
      ipucu: 'Hamdi’nin yeğeni sana bir kapı aralıyor. Onu yakmamak da senin elinde.',
      choices: [
        { t: '“Sağ ol. Seni görmedim, sen de beni.”', to: 'e0v', set: 'guvenlik_yardim', guven: { oy: +1 } },
        { t: '“Başın yanmasın. Ben resepsiyondan sorarım.”', to: 'e0v', set: 'guvenlik_koru', guven: { baba: +1 } }] },

    e0v: { set: 'ofis', lines: [
      [N, 'Görevli başını çevirip telefonuna bakmaya başlıyor. Turnike tıkırdıyor; içeridesin.', 'guvenlik_yardim'],
      [N, 'Resepsiyondaki kadın bir listeye bakıyor, bir telefon ediyor. Hamdi’nin yeğeni arkandan başparmağını kaldırıyor.', 'guvenlik_koru']],
      next: 'e0x' },

    e0x: { set: 'ofis', lines: [
      [N, 'Kat görevlisi ne iş için geldiğini soruyor.'],
      [N, 'Lobide bir maket duruyor: cam, beyaz, havuzlu. Altında “Kuzguncuk Rezidans · 48 daire · otopark” yazıyor. Maketin ortasında plastik bir palmiye var.']],
      ipucu: 'Bir kuleye girmek için doğru kılık lazım.',
      choices: [
        { t: '“Satış uygulaması için geldim. Yazılımcıyım. Sunum var.”', to: 'e1a', set: 'kilik_yazilim', guven: { sehir: +1 } },
        { t: '“Deniz Hanım’ın yerine geldim. Sponsorluk görüşmesi.”', to: 'e1a', set: 'kilik_deniz', guven: { deniz: +1 } }] },

    e1a: { set: 'ofis', on: ['murat'], lines: [
      [N, 'Otuz ikinci katta cam duvarlı bir odadasın. Murat Bey kırk beşlerinde, lacivert takımlı, turuncu kravatlı; masasında bir kutu fıstıklı baklava açık duruyor.'],
      ['murat', 'Uygulama! Çok iyi. İnsanlar artık daireyi telefondan alıyor. Kuzguncuk’u bir tıkla satalım.', 'kilik_yazilim'],
      ['murat', 'Deniz Hanım gelemedi demek. Yazık. Biz onun takipçilerini çok seviyoruz.', 'kilik_deniz']],
      next: 'e1' },

    e1: { set: 'ofis', on: ['murat'], soru: 'Masada imar taslağı açık duruyor. Ne yapacaksın?', lines: [
      [N, 'Murat Bey baklava kutusunu sana doğru itiyor. “Buyurun, Karaköy’den” diyor.'],
      ['murat', 'Kuzguncuk’ta bir postacı aday olmuş, duydunuz mu? Balkondan kepçeyle. Çok komik adam.'],
      ['murat', 'Kuzguncuk bir cevher. Ama işlenmemiş. Yüz yıllık bir bostan, düşünün. Otopark bile yok.'],
      [N, 'Telefonu çalıyor. “Bir dakika” deyip odadan çıkıyor. Kapı yarı aralık kalıyor.'],
      [N, 'Masada açık bir dosya var: Kuzguncuk Bostanı’nın yerine kırk sekiz daire ve otopark. Altta bir onay kutusu, içinde “Muhtarlık kaşesi” yazan boş bir kare.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Duydum.', y: 0, cevap: 'Herkes duydu. Kırk bin izlenme.' }, { t: '(yutkun)', y: 0 }] }, { satir: 2, secenekler: [{ t: 'Cevher mi?', y: -1, cevap: 'Cevher. Ben öyle görüyorum.' }, { t: '(not al)', y: 0 }] }],
      ipucu: 'Bir fotoğraf sonradan çok şey anlatır. Yakalanırsan da çok şey anlatır.',
      choices: [
        { t: 'Telefonu çıkar. Sessiz. Bir fotoğraf.', to: 'e1b', set: 'k5_plan_foto', delil: 'plan', adim: 's5_bostan.plan',
          buyuk: 'Murat’ın masasındaki imar taslağının fotoğrafını çektin.' },
        { t: 'Dosyaya dokunma. Bir baklava al, gülümse.', to: 'e1b', set: 'k5_plan_birak', guven: { sehir: +1 },
          buyuk: 'İmar taslağına dokunmadın; ofisten bir baklavayla çıktın.' }] },

    e1b: { set: 'ofis', mood: 'gergin', on: ['murat', 'cevdet'], lines: [
      [N, 'Deklanşörün sesi kapalı ama elin titriyor. Fotoğraf bulanık değil; kaşe kutusu bile okunuyor.', 'k5_plan_foto'],
      [N, 'Baklava ağzında dağılıyor. Dosyaya bakmamaya çalışıyorsun ama gözün yine de onay kutusuna kayıyor.', 'k5_plan_birak'],
      [N, 'Sekreter kapıyı açıyor: “Murat Bey, Cevdet Bey geldi.”'],
      [N, 'Kalbin bir an duruyor. Kuzguncuk’ta herkes herkesi tanır. Cevdet de seni tanır.'],
      [N, 'Koridordan tespihin şıkırtısı yaklaşıyor.']],
      ipucu: 'Cevdet seni burada görürse bütün mahalle duyar.',
      choices: [
        { t: 'Lavaboya kaç. Kapıyı arkandan kilitle.', to: 'e1h', set: 'ofis_lavabo' },
        { t: 'Başını eğ, telefonla konuşur gibi yaparak asansöre yürü.', to: 'e1h', set: 'ofis_asansor', guven: { cevdet: -1 } }] },

    e1h: { set: 'ofis', mood: 'gergin', on: ['murat', 'cevdet'], lines: [
      [N, 'Lavabonun havalandırmasından yan odanın sesleri geliyor. Murat Bey gülüyor, Cevdet gülmüyor.', 'ofis_lavabo'],
      [N, 'Asansörün kapısı kapanırken Cevdet’le göz göze geliyorsunuz. Kapı kapanıyor. Belki görmedi. Görmüştür.', 'ofis_asansor'],
      ['murat', 'Seçimden sonra kaşe, Cevdet Bey. Söz verdiniz. Postacıyı kafaya takmayın, emekli adam.', 'ofis_lavabo'],
      ['cevdet', 'Murat Bey, bu iş beni aşıyor. Mahalle konuşuyor. Hayriye Hanım bile soruyor.', 'cevdet>=4'],
      ['cevdet', 'Takmıyorum. Ama oğlu, kızı, her neyse, o çocuk her yerde. Bostanda bile.', 'cevdet<=3'],
      [N, 'Kulede bir kapı kapanıyor. Bir dakika sonra kendini kaldırımda buluyorsun; bacakların titriyor.']],
      next: 'e1c' },

    e1c: { set: 'sokak', lines: [
      [N, 'Ataşehir’in caddesinde bir büfeden ayran alıp bir banka oturuyorsun. Karşıda cam kule güneşi yansıtıyor.'],
      [N, 'Deniz’e yazıyorsun: “Gittim. Akşam anlatırım.” Üç nokta beliriyor, kayboluyor, yeniden beliriyor.'],
      [N, 'Sonunda cevap geliyor: “Kafeye gel. Arka kapıdan. Ön kapıyı biri izliyor.”'],
      [N, 'Telefon çalıyor: Kaan. “Ataşehir’de misin? Konumunu gördüm. Bizim yeni ofis iki durak ötede. Gelsene, bir kahve.”'],
      [N, 'Babandan da bir mesaj var, büyük harflerle: “AKŞAM KAPI KAPI. GÖZLEME. NEREDESİN?”']],
      ipucu: 'Akşam iki yer seni bekliyor. Biri önce.',
      choices: [
        { t: 'Babana yaz: “Önce sana geliyorum.”', to: 'e1e', set: 'once_baba', guven: { baba: +1 } },
        { t: 'Kaan’a git, bir kahve iç. Sonra Kuzguncuk.', to: 'e1j', set: 'kaan_kahve', guven: { sehir: +1, baba: -1 } },
        { t: 'Babana yaz: “Geç gelirim baba.” Doğru kafeye.', to: 'e1d', set: 'once_deniz', guven: { deniz: +1, baba: -1 } }] },

    e1j: { set: 'sokak', lines: [
      [N, 'Kaan’ın yeni ofisinin lobisinde bir kahve makinesi, bir ağaç ve bir duvar ekranı var. Ekranda şirketin yeni sloganı dönüyor: “Geleceği birlikte kodluyoruz.”'],
      [N, 'Kaan seni görünce sarılıyor. Projeleri, müşterileri, terfiyi anlatıyor. “Kuzguncuk mu?” diyor gülerek. “Orası tatil yeri değil mi?”'],
      [N, 'Kahveni bitirip kalkarken Kaan elini omzuna koyuyor. “Masan seni bekliyor” diyor. “Ama sonsuza kadar beklemez.”'],
      [N, 'Vapura bindiğinde güneş batmış. Babanın mesajı hâlâ okunmamış duruyor.']],
      next: 'e1d' },

    e1e: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin'], lines: [
      [N, 'Akşam Kuzguncuk’un merdivenli sokağında bir kapı aralık. Önünde baban duruyor; bir elinde gözleme tabağı, omzunda postacı çantası.'],
      [N, 'Kapıdaki yaşlı kadın babana sarılıyor. Baban tabağı uzatıp çantasından bir kâğıt çıkarıyor: “Bostan dilekçesi. İmzalar mısınız?”'],
      ['tahsin', 'Kırk iki imza oldu. Hayriye Hanım, Hamdi, Necati, Rıza. Cevdet’in komşusu bile imzaladı.'],
      [N, 'Dilekçenin başında babanın el yazısı var: “Kuzguncuk Bostanı halkındır. Tel örgü sökülsün.”'],
      ['tahsin', 'Sen nerelerdeydin bütün gün? Yüzün ofis gibi.'],
      [N, 'Kapıdaki kadın dilekçeyi imzalayıp babana bir kavanoz reçel uzatıyor. Baban reçeli çantasına, dilekçeyi göğüs cebine koyuyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Kırk iki mi?', y: 1, cevap: 'Kırk iki. Yarın yüz.' }, { t: 'Helal baba.', y: 1 }] }],
      next: 'e1d' },

    e1d: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Rota Coffee’nin arka kapısından mutfağa giriyorsun. Deniz önlüklü, kendi kafesinde bulaşık yıkıyor.'],
      ['deniz', 'Elemanlarımı gönderdim, maaşlarını ödeyemiyorum. Kampanya çok pahalı bir şeymiş.'],
      [N, 'Tezgâhta yarısı yenmiş bir tost duruyor. Deniz sabahtan beri onu yiyormuş gibi bir hâli var.'],
      ['deniz', 'Kira ödendi ama sponsor bu sabah bir toplantı daha istedi. İçimde bir şey kıpırdıyor.', 'deniz_sponsor_al'],
      [N, 'Ofisi, maketi, palmiyeyi anlatmaya başlıyorsun. Deniz eldivenlerini çıkarıp elini kaldırıyor.'],
      ['deniz', 'Dur. Anlatma, göster. Ben bir influencer’ım, anlatılana değil gösterilene inanırım.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Yardım edeyim.', y: 1, cevap: 'Sen göster, ben yıkarım.' }, { t: 'Zor iş.', y: 0 }] }],
      next: 'g5kanit' },

    g5kanit: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz önlüğünü tezgâha atıp kollarını kavuşturuyor. Bulaşık suyu damlıyor.']],
      ipucu: 'Deniz bir kaşe görmek istiyor, ya da kaşeyi bekleyen birini.',
      oyun: { tur: 'kanit', kim: 'deniz', soru: 'Deniz’e ne gösteriyorsun?', esyalar: [
        { id: 'plan', delil: 'plan', sonuc: 'dogru', tepki: 'Deniz fotoğrafı büyütüyor. “Onay: muhtarlık kaşesi.” Parmağını boş kareye koyuyor. “Seçimden sonra. Kim kazanırsa onun kaşesi.”' },
        { id: 'foto', delil: 'foto', sonuc: 'dogru', tepki: 'Bülbül’ün gece görüntüsü. İki adam, bir ölçüm aleti, bir tespih. Deniz tespihi tanıyor: “On sekiz yıldır o sesi duyuyorum.”' },
        { id: 'maket', ad: 'Lobideki maketin fotoğrafı', t: 'Turnikelerin yanında çektin. Ortasında plastik bir palmiye var.', sonuc: 'dogru', tepki: 'Deniz palmiyeye bakıyor. “Bostanın yerine palmiye” diyor. “Bunu herkes görmeli.”' },
        { id: 'baklava', ad: 'Murat Bey’in baklavası', t: 'Ofisten çıkarken cebine koydun. Fıstıklı, biraz ezik.', if: 'k5_plan_birak', sonuc: 'komik', tepki: 'Deniz baklavayı ısırıyor. “Rezidansın baklavası” diyor. “Fıstıklı. Bunu da mı benim kafemden aldılar?”' },
        { id: 'kartvizit', ad: 'Murat’ın kartviziti', t: 'Deniz’in verdiği kart. Arkasında Ataşehir yazıyor.', sonuc: 'yanlis', tepki: 'Deniz kartı çeviriyor. “Bunu ben sana verdim zaten” diyor.' }],
        sonucMetni: { dogru: 'Deniz telefonunu çıkarıyor, sonra geri koyuyor. “Paylaşmayacağım” diyor. “Önce kendi sloganımı sileceğim.”', yanlis: 'Deniz tezgâha yaslanıyor. “Kartvizit herkeste var” diyor.', komik: 'Deniz baklavayı bitiriyor. “Delil yedim” diyor. Sonra gülüyor.' } },
      choices: [
        { t: 'Deniz gördü.', to: 'g5kanit_iyi', sonuc: 'dogru', adim: 's5_bostan.deniz', set: 'g5_deniz_gordu', guven: { deniz: +1 } },
        { t: 'Deniz’e bir şey gösteremedin.', to: 'g5kanit_kotu', set: 'g5_deniz_inanmadi' }] },

    g5kanit_iyi: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      ['deniz', 'Benim kafemin kirası bu kaşeye bağlıymış. Ben seçilsem bu kaşeyi basmamı bekliyorlarmış.'],
      ['deniz', 'Sponsor parasını iade edeceğim. Nasıl, bilmiyorum. Ama edeceğim.', 'deniz_sponsor_al'],
      [N, 'Neon tabelanın fişini çekiyor. “Kuzguncuk’u Kuzguncuklulara” yazısı karanlıkta griye dönüyor.']],
      next: 'e1f' },

    g5kanit_kotu: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      ['deniz', 'Kartvizit, maket, palmiye. Herkes bir maket görmüştür. Ben bir kaşe görmek isterdim.'],
      [N, 'Deniz bulaşığa dönüyor. Su sıcak, elleri kızarıyor. Bir şey düşünüyor ama söylemiyor.']],
      next: 'e1f' },

    e1f: { set: 'kafe', mood: 'gergin', on: ['deniz'], lines: [
      [N, 'Arka kapının önünde bir araba duruyor, motoru çalışıyor. Kapı iki kez vuruluyor; kibar ama sert.'],
      [N, 'Deniz kapının camından bakıyor ve yüzü değişiyor. “Murat’ın adamı” diye fısıldıyor. “Lacivert takım.”'],
      [N, 'Espresso makinesinin arkasında bir kişilik boşluk var. Kapının yanında da bir tabure.']],
      ipucu: 'Saklanmak da görünmek de bir mesajdır.',
      choices: [
        { t: 'Makinenin arkasına geç. Nefesini tut.', to: 'e1g', set: 'kafe_saklan', guven: { deniz: +1 } },
        { t: 'Saklanma. Bir ıhlamur al, kapının yanındaki tabureye otur.', to: 'e1g', set: 'kafe_goster', guven: { oy: +1, deniz: -1 } }] },

    e1g: { set: 'kafe', mood: 'gergin', on: ['deniz'], lines: [
      [N, 'Makinenin buharı yüzüne vuruyor. Deniz kapıyı aralıyor; adam “Murat Bey toplantıyı yarına aldı” diyor ve içeri bakmadan gidiyor.', 'kafe_saklan'],
      [N, 'Adam kapıyı açınca seni görüyor. Bir an susuyor, sonra gülümsüyor. “Kampanya müdürü. Ataşehir’i beğendiniz mi?” diyor ve gidiyor.', 'kafe_goster'],
      [N, 'Araba uzaklaşıyor. Deniz kapıya yaslanıyor ve ikiniz aynı anda nefes veriyorsunuz.'],
      ['deniz', 'Git. Bostana git, Oğuz orada olur. Bu gece kimse yalnız kalmasın.'],
      ['deniz', 'Bir de… Oğuz’a selam söyle. Benden hoşlanmıyor, biliyorum. Kafem bostanın karşısında diye.']],
      ipucu: 'Deniz’le Oğuz arasında duran kim?',
      choices: [
        { t: '“Oğuz kimseden hoşlanmaz. Domatesten başka.”', to: 'e1k', set: 'deniz_oguz_takil', guven: { deniz: +1 } },
        { t: '“Haklı da olabilir Deniz. Bostanın karşısına kafe açtın.”', to: 'e1k', set: 'deniz_oguz_savun', guven: { oguz: +1, deniz: -1 } }] },

    e1k: { set: 'kafe', mood: 'gergin', on: ['deniz'], lines: [
      [N, 'Deniz gülüyor ve elindeki bezle sana vuruyor. “Domates” diyor. “Bunu da kaydettim, aklıma.”', 'deniz_oguz_takil'],
      [N, 'Deniz bir süre susuyor. “Haklısın” diyor. “Ama ben de oraya domates için geldim. Sonra kafe oldu.”', 'deniz_oguz_savun'],
      [N, 'Arka kapıdan çıkarken Deniz ışığı söndürüyor. Bostanın karanlığında incirin tepesi seçiliyor.']],
      next: 'e2a' },

    e2a: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Gece bostanın tel örgüsündeki delikten geçiyorsun. Oğuz incirin dibinde; yanında bir fener, bir kazma ve bir şişe çay var.'],
      ['oguz', 'Söz verdin, geldin. Çayı annenin bardağına koydum, sayarsa söyleme.', 'g4_oguz_gel'],
      ['oguz', 'Gelmezsin sanmıştım. Bardak getirmedin, şişeden iç.', 'g4_oguz_uzak']],
      next: 'e2' },

    e2: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Ona ofisi, maketi, palmiyeyi anlatıyorsun. Oğuz hiçbir şey demiyor, yalnızca kazmasını toprağa saplayıp sapına yaslanıyor.'],
      ['oguz', 'Palmiye. Bu toprakta yüz yıldır domates biter. Palmiye bitecekmiş.'],
      ['oguz', 'Bak. Akşam geldiğimde bunlar vardı.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Plastik ama.', y: 1, ifade: 'gulumse', cevap: 'Plastik. Daha da kötü.' }, { t: '(sus)', y: 0 }] }],
      next: 'g5ara' },

    g5ara: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      ['oguz', 'Fenerle dolaş. Ben kuyudan su çekeyim. Kazıkların biri konuşur, hep biri konuşur.']],
      ipucu: 'Etiketi olan kazık, kimin kazığı olduğunu söyler.',
      oyun: { tur: 'ara', soru: 'Fenerle kazıkları dolaş.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'sag_saksi', ad: 'Kırmızı çiçekler', t: 'Kırmızı çiçeklerin arasına bir kazık çakılmış, ipinde bir etiket: “Kuzguncuk Yapı · aplikasyon · kaşe bekleniyor.”' },
          { yer: 'sol_tarh', ad: 'Çiçek tarhı', t: 'Tarhın ortasında bir kazık. Üstüne kalemle yazılmış: “Havuz köşesi.” Domatesler havuzun içinde kalacak.' },
          { yer: 'kapi', ad: 'Taş duvar', bos: true, t: 'Taş duvarın dibinde eski bir bahçe kapısının paslı kilidi duruyor. Kapı çoktan yok, kilit hâlâ kilitli.' },
          { yer: 'sol_saksi', ad: 'Mor çiçekler', bos: true, t: 'Mor çiçeklerin arasından bir kurbağa fenere bakıyor. İkiniz de seçmen değilsiniz.' },
          { yer: 'yol', ad: 'Toprak yol', bos: true, t: 'Toprak yolda ayak izleri. Biri lastik çizme, Oğuz’un. Biri parlak bir ayakkabı, çamura batmış.' },
          { yer: 'sacak', ad: 'Ağaç', bos: true, t: 'Ağacın dalında bir yarasa asılı. Fenerden rahatsız oluyor; haklı.' }],
        sonucMetni: { tamam: 'Etiketi kazıktan çözüp cebine koyuyorsun. Oğuz su kovasıyla dönüyor.', eksik: 'Oğuz su kovasıyla dönüyor. “Konuşan yok mu?” diyor. Kazıklar susuyor.' } },
      choices: [
        { t: 'Kazıklardan biri konuştu.', to: 'g5ara_iyi', sonuc: 'tamam', adim: 's5_bostan.kazik', set: 'g5_kazik_etiket', guven: { oguz: +1 } },
        { t: 'Kazıklar sustu.', to: 'g5ara_kotu', set: 'g5_kazik_bos' }] },

    g5ara_iyi: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      ['oguz', 'Kaşe bekleniyor. Kazığı kaşeden önce çakmışlar. Kaşeyi kimin basacağını biliyorlar demek.'],
      [N, 'Oğuz kovayı incirin dibine boşaltıyor. Su toprağa hızla çekiliyor; toprak susuzmuş.']],
      next: 'e2r' },

    g5ara_kotu: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      ['oguz', 'Kazık konuşmazsa sökülür. Sökülen kazık da bir şey söyler.'],
      [N, 'Oğuz kovayı incirin dibine boşaltıyor. Fener elinde titriyor; pili bitmek üzere.']],
      next: 'e2r' },

    e2r: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Oğuz incirin dibindeki kazığı tek hamlede söküp çıkarıyor ve sana uzatıyor.'],
      ['oguz', 'Bunu sök. Biri söken ilk kişi olsun. Ben söktüm diye kimse yeniden çakmaz; herkes söktü derse çakamaz.'],
      [N, 'Kazıkları teker teker söküyorsunuz. Yirmi turuncu kazık incirin dibinde bir yığın oluyor.'],
      ['oguz', 'Yorgo’nun inciri bu. Rum bir bahçıvan dikmiş, yüz yıl önce. Gidince ağacı mahalleye bırakmış.'],
      [N, 'Oğuz yığının yanına oturup sırtını incire veriyor. Yanında bir kişilik yer var.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Sökelim.', y: 1, cevap: 'Hepsini.' }, { t: 'Ya yakalanırsak?', y: -1, cevap: 'Yakalanırız. Kazıklar da yakalanır.' }] }],
      ipucu: 'İncirin dibinde bir kişilik yer var.',
      choices: [
        { t: 'İncirin dibine, Oğuz’un yanına otur. Omzun omzuna.', to: 'e2b', set: 'gece_yakin', guven: { oguz: +2 }, adim: 's5_yan.oguz' },
        { t: 'Kazıkları topla: “Yarın sabah bunları muhtarlığa götürelim.”', to: 'e2b', set: 'gece_dost', guven: { oguz: +1, oy: +1 } }] },

    e2b: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Oğuz bir şey demiyor. Bir süre sonra başını incirin gövdesine yaslıyor; omzu omzuna değiyor.', 'gece_yakin'],
      ['oguz', 'Çocukken seni hep ilk ben bulurdum. Şimdi sen beni buldun. Sıra değişti.', 'gece_yakin'],
      ['oguz', 'Muhtarlığa mı? Kazığın sahibi muhtarlıkta oturuyor zaten.', 'gece_dost'],
      [N, 'Telefonun titriyor. Deniz: “Bostanda mısın? İyi misin? Bu gece uyuyamıyorum.” Oğuz ekrana bakıyor, adı görüyor ve kazmasını alıyor.']],
      next: 'e2c' },

    e2c: { set: 'bahce', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Uzaktan bir motor sesi geliyor. Farlar kapalı. Tel örgünün öbür tarafında iki gölge beliriyor ve bir fener yanıyor.'],
      [N, 'Oğuz kendi fenerini söndürüp seni kolundan incirin arkasına çekiyor. Çocukken saklandığın yer.'],
      [N, 'Gölgeler telin kesik köşesinden içeri giriyor ve kazık yığınını görünce duruyor. Biri küfrediyor.'],
      [N, 'Öteki elindeki tespihi bir kez sallıyor. Sonra ikisi de telefonla bir yeri arayıp geri çekiliyor.']],
      next: 'e2x' },

    e2x: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Gece birde eve dönerken köşede bir polis aracı yavaşlıyor. Cam iniyor; iki polis önce ellerine, sonra yüzüne bakıyor.'],
      [N, 'Yaşlı olanı bu saatte toprak ellerle ne yaptığını soruyor.']],
      ipucu: 'Gece yarısı toprak ellerle verilen cevap.',
      choices: [
        { t: '“Bostanda domates diktik memur bey.”', to: 'e2y', set: 'polis_durust', guven: { oy: +1 } },
        { t: '“Annemin saksılarını değiştiriyordum.”', to: 'e2y', set: 'polis_saksi', guven: { anne: +1 } }] },

    e2y: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Yaşlı polis gülüyor. “Babam da orada domates dikerdi” diyor. “Tel örgü çekildi, bir daha gitmedi.” Cam kapanıyor.', 'polis_durust'],
      [N, 'Genç polis “Gece ikide mi?” diye soruyor. Yaşlı olanı “Annelerin saksısı beklemez” deyip gaza basıyor.', 'polis_saksi'],
      [N, 'Caminin avlusundaki çeşmede ellerini yıkıyorsun. Toprak suya karışıp gidiyor.']],
      next: 'e2z' },

    e2z: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Avlunun kapısında imam elinde bir kap mamayla duruyor. Etrafında beş kedi var; ikisi kilisenin bahçesinden geçip gelmiş.'],
      [N, 'İmam ellerine bakıyor, bir şey sormuyor. “Bostandan mı?” diyor sadece. “Bizim cemaatin yarısı oradan domates alırdı.”'],
      [N, '“Papaz efendi de dün sordu” diyor. “Tel örgünün kimin imzasıyla çekildiğini. İkimiz de bilmiyoruz. Sen biliyor musun?”']],
      ipucu: 'Gece yarısı bir imama ne kadarını söylersin?',
      choices: [
        { t: '“Biliyorum hocam. Ama henüz söyleyemem.”', to: 'e2w', set: 'imam_sabir', guven: { oy: +1 } },
        { t: '“Pazar günü sandıkta öğrenirsiniz.”', to: 'e2w', set: 'imam_sandik', guven: { baba: +1 } }] },

    e2w: { set: 'kuzguncuk', mood: 'gece', lines: [
      [N, 'Yokuşu çıkarken bakkalın yanındaki dar kapının önünde bir sigaranın ucu yanıyor. Selçuk merdivene oturmuş.'],
      [N, 'Seni görünce sigarayı söndürmüyor. “Amcam bu gece bostana gitti” diyor. “Bana gelme dedi. Hep beni götürürdü.”'],
      [N, 'Sesi yorgun. Ellerine bakıyor; senin ellerinde de toprak var, onunkilerde makine yağı.']],
      ipucu: 'Selçuk sana ilk kez kendiliğinden bir şey söylüyor. Ne sorarsan, o kadarını söyleyecek.',
      choices: [
        { t: '“Kiminle gitti Selçuk?”', to: 'e3', set: 'selcuk_kim' },
        { t: '“Söylediğini kimseye söylemem. Git yat.”', to: 'e3', set: 'selcuk_soz' },
        { t: 'Bir şey deme. Yanına otur, bir dakika.', to: 'e3', set: 'selcuk_otur' }] },

    e3: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin'], sure: 10, soru: 'Babana ne diyeceksin?', lines: [
      [N, 'Gece ikide eve giriyorsun. Mutfağın ışığı yanık; baban masada, teslim defteri açık, gözlüğü burnunun ucunda.'],
      ['tahsin', 'Neredeydin? Ellerin hâlâ toprak kokuyor.'],
      [N, 'Masada babanın bostan dilekçesi duruyor. Kırk iki imzanın en altında kendi imzası, en üstünde Hayriye Teyze’ninki.'],
      [N, 'Baban sana bakıyor. Bir mektubun zarfını açmadan içeriğini tahmin eden bir postacı gibi.']],
      ipucu: 'Babana anlatırsan yükü o da taşır. Anlatmazsan sen tek başına.',
      choices: [
        { t: 'Anlat. Ofisi, planı, kazıkları, palmiyeyi.', to: 'e3a', set: 'k5_baba_bilsin', guven: { baba: +2 }, adim: 's5_bostan.baba',
          buyuk: 'Gece ikide babana Kuzguncuk Yapı’nın planını anlattın.' },
        { t: '“Oğuz’a yardım ettim, domates dikiyoruz.” Yatmaya git.', to: 'e3a', set: 'k5_baba_bilmesin', varsayilan: true,
          buyuk: 'Babana bostanda olanları anlatmadın.' }] },

    e3a: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin'], lines: [
      [N, 'Baban sonuna kadar dinliyor, araya hiç girmiyor. Bitirince gözlüğünü çıkarıp masaya bırakıyor.', 'k5_baba_bilsin'],
      ['tahsin', 'Kaşe. Hep o kaşe. Üç yıl önce de aynı kaşe yüzünden bir zarfı teslim etmedim. Bir gün anlatacağım.', 'k5_baba_bilsin'],
      [N, 'Baban başını sallıyor. “Domates iyidir” diyor. Sonra deftere dönüyor ama sayfayı çevirmiyor.', 'k5_baba_bilmesin'],
      [N, 'Mutfak kapısında annen beliriyor; elinde iki bardak ıhlamur var.']],
      next: 'e3c' },

    e3c: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin', 'nuran'], lines: [
      ['nuran', 'Gece ikide ne fısıldaşıyorsunuz? Bu evin duvarları kâğıt gibi, bütün ev duyuyor.'],
      [N, 'Annen bardakları masaya bırakıp babanın omzuna bir hırka atıyor. Baban hırkayı düzeltmiyor, öylece bırakıyor.'],
      ['nuran', 'İçin, yatın. Yarın da bir gün. Seçime yirmi gün var, bostan bir gecede gitmez.'],
      ['tahsin', 'Bostan bir gecede gitmez ama bir kaşeyle gider Nuran.'],
      ['nuran', 'O zaman kaşeden önce sen git. Sabah. Uykunu al da git.'],
      [N, 'Baban ıhlamurunu bir dikişte içiyor. Sana bakmadan “İyi geceler” diyor; sesi her zamankinden yumuşak.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Haklısın anne.', y: 1, cevap: 'Ben hep haklıyım.' }, { t: '(ıhlamuru iç)', y: 0 }] }],
      next: 'e3b' },

    e3b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['tahsin'], son: true, lines: [
      [N, 'Yatağına uzanıyorsun. Tavandaki çatlağı çocukken bir haritaya benzetirdin; şimdi bir tel örgüye benziyor.'],
      [N, 'Selçuk’un cevabı aklından çıkmıyor: “Lacivert takımlı adamla. Ben şoförüm, bu sefer beni almadılar. Bir şey oluyor.”', 'selcuk_kim'],
      [N, 'Pencereden bakkalın üstüne bakıyorsun. Odanın ışığı yanıyor; Selçuk da uyumamış.', 'selcuk_soz'],
      [N, 'Selçuk’un yanında oturduğun bir dakika aklına geliyor. Kalkarken “Sağ ol” demişti, neye olduğunu söylemeden.', 'selcuk_otur'],
      [N, 'Mahalle grubunda Necati amcanın sesli mesajı hâlâ duruyor. Altında kırk gülen yüz ve Cevdet’in tek satırı: “Ekmek taze Necati abi.”', 'necati_birak'],
      [N, 'Gece üçte Semih’ten bir ekran görüntüsü geliyor: seçmen listesinin Kuzguncuk sayfası.'],
      [N, 'Kurulda çektiğin fotoğraftan büyütmüş. Bakkalın adresi kırmızıyla işaretli.', 'liste_foto'],
      [N, 'Semih altına yazmış: “Saydım. Bakkalın üstüne kırk bir kişi kayıtlı. Orada tek bir oda var.”'],
      [N, 'Bir mesaj daha: “Geçen seçimde Cevdet kırk iki oyla kazanmıştı. Kırk bir hayalet artı bir Cevdet.”']],
      gelecek: 'Kırk bir hayalet: bir bakkalın deposunda yaşayan tek gerçek kişi, Karacaahmet’te üç mezar taşı, bir kangal ve itiraz için yalnızca üç gün.' }
  }
};
