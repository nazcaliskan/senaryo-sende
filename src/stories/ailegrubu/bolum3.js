import { N } from '../_ortak.js';

// Aile Grubundan Çıkılmaz · Bölüm 3: "İğne İplik"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/AILEGRUBU_KANON.md
// Bayramın ikinci günü Moda'da terzi Melahat Hanım'ın evinde gelinlik provası; annenin dünür hakkındaki sesli mesajı yanlış gruba düşer.
// Mekânlar: apartman (terzinin salonu, Kayalar'ın merdiveni), kafe, sokak (akşam, fırının önü).
// KARAKTERLER: anne, selin, sevim, onur, ege, alaz, baba, kemal, defne, arda.
// Okunan önceki bayraklar: k1_baba_soyle, k2_gece_ege / k2_gece_alaz, k2_tabela_sok, b1_baba_anlat / b1_sen_soyle, hile_yakala, arda_koz.
// Büyük kararlar: k3_mesaj_ustlen / k3_mesaj_ozur (c1), k3_selin_kac / k3_selin_dur (c4).
// Sonraki bölümlerin okuduğu küçük bayraklar: g3_kalip (anneannenin parmak izi), fermuar_ege / fermuar_alaz, defne_tanis.

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  gorevler: [
    { id: 'a3_prova', ad: 'Son prova', alt: 'Gelinlik provası, iki anne, bir sesli mesaj. Bugünü kimse ağlamadan bitirsin.',
      adimlar: [{ id: 'kalip', ad: 'Terzinin çekmecesindeki eski kalıbı bul' }, { id: 'yemek', ad: 'Barış yemeğine iki anneyi oturt' }, { id: 'apartman', ad: 'Apartman grubunu sakin tut' }], gerek: 2,
      odul: { guven: { aile: +1 }, not: 'Ailen sana daha çok güveniyor · ipucu: anneannen hiçbir şeye imza atmıyor.' } }],
  onceki: [
    ['Kuzguncuk’taki “Satılık” levhasını kendi elinle indirdin.', 'k2_tabela_sok'],
    ['Levhayı yerinde bıraktın; karar anneannende.', 'k2_tabela_birak'],
    ['Ege’yle iskeleye indin. Ege, Selin’e bir mektup verdiğini söyledi.', 'k2_gece_ege'],
    ['Ege’yi kapıda bırakıp Alaz’la vapura bindin.', 'k2_gece_alaz']],
  nodes: {
    g3soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Moda’da eski bir apartman dairesi. Bir kadın ağzında dört toplu iğneyle beyaz bir kumaşın etrafında dönüyor.'],
      [N, 'Masada bir telefon titriyor. Ekranda “Karaca ve Aydın Düğün” yazıyor ve altında yeni bir sesli mesaj simgesi yanıp sönüyor.'],
      [N, 'Mesaj dört dakika on iki saniye. Gönderen annen.']],
      next: 'c0' },

    c0: { set: 'apartman', bolum: 'Bölüm 3 · İğne İplik', on: ['selin', 'anne', 'sevim'], lines: [
      [N, 'Bayramın ikinci günü, saat on. Terzi Melahat Hanım’ın salonu kumaş topları ve eski Burda dergileriyle dolu.'],
      [N, 'Melahat Hanım otuz iki yıl önce annenin gelinliğini de dikmiş. Pencerenin önünde hâlâ aynı makine duruyor.'],
      [N, 'Selin aynanın karşısında sade, ipek bir gelinlik içinde duruyor. Telefonundaki tabloda bir satır yeşile dönmüş: “Prova dört. Durum: son.”'],
      ['sevim', 'Çok güzel Selinciğim, çok sade. Biraz kabarık olsa? Prenses gibi? Fotoğraf ömür boyu kalıyor.'],
      [N, 'Annen çantasından bir cam bezi çıkarıp aynanın kenarını silmeye başlıyor. Yolda sana söz vermişti: “Dünürle kavga etmem.”'],
      ['anne', 'Bence böyle iyi Sevim Hanım. Selin sade sever.'],
      ['sevim', 'Tabii tabii. Ben karışmam. Ama prenses de güzel olurdu.'],
      [N, 'Annen telefonunu alıp mutfağa geçiyor. Kapıyı tam kapatmıyor ve aralıktan sesi duyuluyor; Nurten Teyze’ye sesli mesaj kaydediyor.']],
      next: 'c1' },

    c1: { set: 'apartman', on: ['anne', 'sevim', 'selin'], soru: 'Bu mesajın sahibi kim olacak?', lines: [
      [N, 'Beş dakika sonra Sevim Hanım’ın telefonu masada titriyor. Kendi kurduğu “Karaca ve Aydın Düğün” grubu; yirmi iki kişi.'],
      [N, 'Annen mutfaktan çıkıyor ve yüzü bembeyaz. Telefonunu sana uzatıyor. Mesaj Nurten Teyze’ye değil, o gruba gitmiş.'],
      [N, 'İlk cümlesi önizlemede görünüyor: “Bu dünür hanım kendini kraliçe sanıyor. Kendi oğlunun kedi tüyüne aksırdığını bile bilmiyor.”'],
      [N, 'Sevim Hanım telefonunu eline alıyor. Başparmağı oynat tuşunun üstünde.'],
      ['selin', 'Durun. Herkes bir dursun.'],
      [N, 'Annen sana bakıyor. Gözlerinde bir yalvarma var, bir de utanç. Senin telefonun da annenin telefonuyla aynı model.']],
      ipucu: 'Bir sesli mesajın sahibini değiştirmek bir yalan. Ama bazen bir annenin yüzünü kurtarır.',
      choices: [
        { t: '“Benim mesajım Sevim Hanım. Annemin telefonundan attım, özür dilerim.”', to: 'c1b', set: 'k3_mesaj_ustlen', guven: { aile: +1, ege: -1 },
          buyuk: 'Annenin mesajını üstlendin. Sevim Hanım seni öyle bilecek.' },
        { t: 'Annenin elini tut: “Anne, özrü sen dile. Ben yanındayım.”', to: 'c1b', set: 'k3_mesaj_ozur', guven: { selin: +1, aile: -1 },
          buyuk: 'Annen özrü kendi diledi. Dünürler ilk kez yüz yüze konuştu.' }] },

    c1b: { set: 'apartman', on: ['anne', 'sevim', 'selin'], lines: [
      [N, 'Sevim Hanım sana uzun uzun bakıyor. Sonra mesajı dinlemeden siliyor. “Gençler” diyor. “Siz de bir gün dünür olursunuz.”', 'k3_mesaj_ustlen'],
      [N, 'Ama sesi soğuk. Sana bir daha “canım” demiyor. Annen arkandan omzunu sıkıyor ve hemen bırakıyor.', 'k3_mesaj_ustlen'],
      [N, 'Annen bir adım öne çıkıyor. Cam bezini katlayıp çantasına koyuyor.', 'k3_mesaj_ozur'],
      ['anne', 'Sevim Hanım, o mesaj benim. Sinirle söyledim. Kusura bakmayın.', 'k3_mesaj_ozur'],
      [N, 'Sevim Hanım bir süre susuyor. Sonra telefonunu çevirip annene gösteriyor: yayın kapalı. “Ben de sizi Nurten’e anlattım” diyor. “Yazılı. Okumak ister misiniz?”', 'k3_mesaj_ozur'],
      [N, 'Selin gelinliğin içinde aynaya dönüyor. Kalem kapağını dişlerinin arasına almış; gelinliğin içinde bile çiğnemeden duramıyor.'],
      [N, 'Kapı zili çalıyor. İki kişi birden içeri girmeye çalışıyor ve kapı pervazında omuz omuza sıkışıyor.']],
      next: 'c2' },

    c2: { set: 'apartman', on: ['ege', 'alaz', 'selin'], lines: [
      [N, 'Ege elinde bir karton bardak kahve ve bir termos ıhlamurla duruyor. Alaz ise iki makinesiyle.'],
      ['ege', 'Selin’e ıhlamur getirdim. Stres olunca içiyor, değil mi?'],
      ['alaz', 'Prova arka sahnesi. Tablonun on dokuzuncu satırı. Ben de geldim.'],
      [N, 'İkisi birden kenara çekilmeye çalışıyor ve yine aynı tarafa çekiliyorlar. Melahat Hanım ağzındaki iğneleri çıkarıp kahkaha atıyor.'],
      [N, 'Ege kahveyi sana uzatıyor. Alaz makinesini kaldırıp o anı çekiyor; sonra fotoğrafı makineden çekip cebine koyuyor, ilk kez kendine saklıyor.', 'k2_gece_alaz'],
      [N, 'Ege kahveyi sana uzatıyor. Şekersiz; lisedeki gibi. Hatırlamış.', 'k2_gece_ege']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Hatırlamışsın.', y: 1, cevap: 'Unutmadım ki?' }, { t: '(termosu al)', y: 0 }] }],
      next: 'c2r' },

    c2r: { set: 'apartman', on: ['sevim', 'selin'], lines: [
      [N, 'Sevim Hanım barışmanın sevinciyle Selin’e sarılıyor. Geri çekildiğinde gelinliğin omzunda pembe bir ruj izi kalıyor.', 'k3_mesaj_ozur'],
      [N, 'Sevim Hanım herkese gösterir gibi Selin’e sarılıyor. Geri çekildiğinde gelinliğin omzunda pembe bir ruj izi kalıyor.', 'k3_mesaj_ustlen'],
      [N, 'Selin aynaya sırtı dönük; izi görmüyor. Sevim Hanım görüyor ve elini ağzına götürüyor.'],
      [N, 'Melahat Hanım sana bakıp başını iki yana sallıyor. İpek suyu sevmez, ruj da sevmez. Masada bir kutu talk pudrası duruyor.']],
      ipucu: 'Selin bunu şimdi duyarsa gün biter. Duymazsa bir gün daha sürer. Ama sonunda görecek.',
      choices: [
        { t: 'Talkı al, izin üstüne yavaşça vur. Kimse bir şey demesin.', to: 'c3', set: 'c2_ruj_talk' },
        { t: '“Abla, omzunda küçük bir iz var. Melahat Hanım çıkarır.”', to: 'c3', set: 'c2_ruj_soyle' },
        { t: 'Sevim Hanım’a göz kırp: “Siz çözün, ben görmedim.”', to: 'c3', set: 'c2_ruj_sevim' }] },

    c3: { set: 'apartman', on: ['ege', 'alaz'], lines: [
      [N, 'Sıra senin düğün kıyafetinin provasında. Yeşil ipek, sırtında upuzun bir fermuar var. Melahat Hanım iğnelerini toplarken “Birisi çeksin şunu” diyor.'],
      [N, 'Ege bir adım atıyor. Alaz da bir adım atıyor. İkisi de duruyor.'],
      [N, 'Aynanın içinden ikisine bakıyorsun. Selin arkadan kaşlarını kaldırmış, olanları tabloya yazacakmış gibi izliyor.']],
      ipucu: 'Bir fermuar sadece bir fermuar. Ama odadaki herkes kimin elini uzattığını görecek.',
      choices: [
        { t: 'Ege’ye sırtını dön.', to: 'c3b', set: 'fermuar_ege', guven: { ege: +1 } },
        { t: 'Alaz’a sırtını dön.', to: 'c3b', set: 'fermuar_alaz', guven: { alaz: +1 } },
        { t: '“Kendim çekerim.” Ve çek.', to: 'c3b', set: 'fermuar_kendim', guven: { selin: +1 } }] },

    c3b: { set: 'apartman', on: ['ege', 'alaz', 'selin'], lines: [
      [N, 'Ege fermuarı yavaşça çekiyor. Yarı yolda takılıyor; Ege parmaklarıyla kumaşı düzeltip yeniden çekiyor. Nefesini ensende duyuyorsun.', 'fermuar_ege'],
      [N, 'Alaz makineyi omzundan indirmeden fermuarı tek seferde çekiyor. “Bankada para çantası kapatırdım” diyor. “Aynı hareket.”', 'fermuar_alaz'],
      [N, 'Kolunu arkana kıvırıp fermuarı kendin çekiyorsun. Selin alkışlıyor; Ege ve Alaz birbirine bakıp gülüyor.', 'fermuar_kendim'],
      [N, 'Melahat Hanım iğneleri yastığa batırıp makinesinin başına oturuyor. Pedala basmadan önce sana dönüyor.']],
      next: 'c3c' },

    c3c: { set: 'apartman', on: ['anne', 'sevim'], lines: [
      [N, 'Melahat Hanım annenin gelinliğini anlatmaya başlıyor. Kumaşı anneannen Kapalıçarşı’dan almış, metresini pazarlıkla yarı fiyata indirmiş.'],
      [N, 'Dikiş gecesi elektrikler kesilmiş. Anneannenle Melahat Hanım gelinliğin etek ucunu gaz lambasının ışığında bitirmişler.'],
      ['anne', 'Annem iğneye iplik geçiremezdi. Ben geçirirdim, o dikerdi. Sabaha kadar.'],
      [N, 'Sevim Hanım telefonunu indiriyor. Yayın kapalı; sadece dinliyor.'],
      ['sevim', 'Benim gelinliğim kiralıktı. Annem alamadı. Fotoğraflarda bile bir yerinden iğne görünüyor.'],
      [N, 'İki kadın bir süre birbirine bakıyor. Sonra ikisi birden Selin’in sade gelinliğine dönüyor; kimse prensesten söz etmiyor.'],
      [N, 'Melahat Hanım makineyi çalıştırıyor. Pedalın tıkırtısı odayı dolduruyor. Sonra sana bir makas uzatıyor: “Şu ipliği kes, kuzum.”']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Sen de mi diktin?', y: 1, cevap: 'Ben ipliği tuttum. O da bir iş.' }, { t: '(makası al)', y: 0 }] }],
      ipucu: 'İki anne bir an aynı yere baktı. Bu anı uzatabilir ya da bozabilirsin.',
      choices: [
        { t: '“Anneanneme de bir şey diktirsek? Düğün için. Melahat Hanım’la beraber.”', to: 'c3d', set: 'c3_anneanne_dikis', guven: { aile: +1 } },
        { t: 'İpliği kes ve sus. Bu an onların.', to: 'c3d', set: 'c3_sus' }] },

    c3d: { set: 'apartman', on: ['anne', 'sevim', 'selin'], lines: [
      [N, 'Annen ilk kez bugün gülümsüyor. “Annem gözlükle bile iğne göremiyor” diyor. “Ama iplik tutar. Tutar o.”', 'c3_anneanne_dikis'],
      [N, 'Melahat Hanım defterine anneannenin adını yazıyor. Sevim Hanım da “Ben de gelirim” diyor; kimse ona hayır demiyor.', 'c3_anneanne_dikis'],
      [N, 'İpliği kesiyorsun. Makine bir süre daha tıkırdıyor, sonra duruyor. Annen Sevim Hanım’a bir çay koyuyor.', 'c3_sus'],
      [N, 'Selin gelinliğin eteğini toplayıp “Bir dakika gel” diyor ve seni yatak odasına çekiyor.']],
      next: 'c4' },

    c4: { set: 'oda', on: ['selin'], soru: 'Selin’e ne diyeceksin?', lines: [
      [N, 'Melahat Hanım’ın yatak odasında Selin yatağın kenarına oturuyor. Gelinlik etrafına bir bulut gibi yayılıyor.'],
      [N, 'Omzundaki talk izi aynada beyaz bir leke gibi duruyor. Selin bakmadan omzunu silkeliyor; ruj çoktan solmuş.', 'c2_ruj_talk'],
      [N, 'Omzundaki ruj izi gitmiş. Melahat Hanım sirkeli bir bezle çıkardı; Selin bunu tabloya “Kriz yönetildi” diye yazdı.', 'c2_ruj_soyle'],
      [N, 'Omzunda hâlâ soluk pembe bir iz var. Sevim Hanım iki kez “Ben hallederim” dedi, iki kez de unuttu.', 'c2_ruj_sevim'],
      ['selin', 'Ben Onur’u istiyorum. Ama bu düğünü istemiyorum.'],
      [N, 'Telefonunu açıp sana bir şey gösteriyor: Kadıköy Belediyesi’nin nikâh randevu sayfası. Boş bir perşembe sabahı.'],
      ['selin', 'On dakika. Belediye, iki şahit, bir simit. Dört yüz kişi, yayın, prenses gelinlik yok.'],
      ['selin', 'Annem yıkılır. Ama ben bu tabloyu her gece rüyamda görüyorum, satırlar kırmızı.'],
      [N, 'Kalem kapağı ikiye ayrılıyor. Selin parçaları avucunda tutuyor ve sana bakıyor; ilk kez senden bir şey istiyor.']],
      ipucu: 'Ablan ilk kez senden bir şey istiyor. Bu düğün kimin düğünü olacak?',
      choices: [
        { t: '“Kaç abla. Perşembe sabahı. Ben şahit olurum.”', to: 'c4b', set: 'k3_selin_kac', guven: { selin: +2, aile: -1 },
          buyuk: 'Selin’e kaç dedin. Gizli bir nikâhın şahidi olmaya söz verdin.' },
        { t: '“Annemi kırma. Bu düğün onun da düğünü. Ama ben yanındayım.”', to: 'c4b', set: 'k3_selin_dur', guven: { aile: +1 },
          buyuk: 'Selin’e dayan dedin. Büyük düğün sürüyor.' }] },

    c4b: { set: 'oda', on: ['selin'], lines: [
      [N, 'Selin gülüyor. Ağlıyor da biraz, ama gülüyor. Telefonuna bir satır ekliyor: “Plan B. Şahit: kardeşim.”', 'k3_selin_kac'],
      ['selin', 'Kimseye söyleme. Özellikle Onur’a. Onur her şeyi annesine söyler.', 'k3_selin_kac'],
      [N, 'Selin bir süre susuyor. Sonra kırık kapağı çöpe atıp yeni bir kalem çıkarıyor.', 'k3_selin_dur'],
      ['selin', 'Peki. Ama bir şartla: düğün günü bütün telefonlar sende. Kimse yayın yapmayacak.', 'k3_selin_dur'],
      ['selin', 'Teklifi biliyor musun? Onur klinikte bir kediye aşı yaparken etmiş. Yüzük kedinin altına düştü, kedi üstüne yattı, yarım saat bekledik.'],
      [N, 'Gülüyorsunuz. Selin “Bir de…” diyor ve susuyor. Cümlenin devamını getirmiyor; kapıda Melahat Hanım beliriyor.']],
      next: 'g3ara' },

    g3ara: { set: 'apartman', lines: [
      [N, 'Melahat Hanım çay koymaya gidince salon sana kalıyor. Makinenin yanındaki çekmeceler yarı açık; içleri kâğıt kalıplarla dolu.'],
      [N, 'Annen otuz iki yıl önce burada bir gelinlik giydi. O kalıp hâlâ bir yerde olmalı.']],
      ipucu: 'Eski kalıplar ateşten uzak saklanır. Bir de kimsenin dokunmadığı yerde.',
      oyun: { tur: 'ara', soru: 'Annenin otuz iki yıllık gelinlik kalıbını bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'pencere', ad: 'Pervazın altındaki makine', t: 'Duvar pervazının altındaki dikiş makinesinin çekmecesinde sararmış bir kalıp var. Üstünde kurşun kalemle “Gülten, 1994” yazıyor.' },
          { yer: 'vazo', ad: 'Aslan kabartması', t: 'Aslan kabartmasının arkasına bir kâğıt sıkıştırılmış: “Bel iki parmak daralt. Gelin heyecandan zayıfladı.” Altında mavi mürekkepli bir başparmak izi var.' },
          { yer: 'kalorifer', ad: 'Şömine', bos: true, t: 'Şöminenin önünde kurumaya bırakılmış bir çift yün çorap var. Melahat Hanım’ın kışlık hazırlığı.' },
          { yer: 'fincan', ad: 'Şöminedeki mumlar', bos: true, t: 'Mumların yanında yarım kalmış bir Türk kahvesi. Melahat Hanım iğneyi bırakmadan içmeye çalışmış.' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halının üstünde bir yığın kesik iplik. Melahat Hanım süpürmeyi sevmiyor, belli.' }],
        sonucMetni: { tamam: 'Kalıbı ve notu buldun. Başparmak izi anneanneninmiş; Melahat Hanım öyle diyor: “Saniye Hanım hiçbir şeye imza atmaz, parmak basar.”', eksik: 'Melahat Hanım çay tepsisiyle dönüyor. Çekmeceyi kapatıyorsun.' } },
      choices: [
        { t: 'Kalıbı ve anneannenin parmak izini buldun.', to: 'c4m', sonuc: 'tamam', adim: 'a3_prova.kalip', set: 'g3_kalip' },
        { t: 'Kalıbı bulamadın.', to: 'c4m', set: 'g3_kalip_yok' }] },

    c4m: { set: 'apartman', on: ['alaz', 'selin'], lines: [
      [N, 'Melahat Hanım çayı bırakıp makinenin başına geçiyor. Pedala basıyor; makine bir kez öksürüyor ve duruyor.'],
      [N, 'Pedalın deri kayışı ortadan kopmuş. Melahat Hanım kayışın iki ucunu havaya kaldırıp “Otuz iki yıl” diyor. “Bugünü mü buldun?”'],
      [N, 'Gelinliğin etek ucu yarım. Selin tablosuna bakıyor ve kırmızı bir satır ekliyor.'],
      ['alaz', 'Bankada para sayma makinelerini ben tamir ederdim. Kayış kayıştır.']],
      ipucu: 'Bir kayış kopunca herkes kendi yöntemini önerir. Hangisini seçtiğin, öğlene kimin yorgun yetişeceğini belirler.',
      choices: [
        { t: 'Alaz’a tornavidayı uzat: “Göster bakalım.”', to: 'c5', set: 'c4_kayis_alaz' },
        { t: 'Çarşıdaki hırdavatçıya koş, yeni kayış al.', to: 'c5', set: 'c4_kayis_kos' },
        { t: '“Elde dikelim Melahat Hanım. İğneye ipliği ben geçiririm.”', to: 'c5', set: 'c4_kayis_el' }] },

    c5: { set: 'kafe', on: ['ege', 'alaz', 'anne', 'selin'], lines: [
      [N, 'Öğlen hep birlikte kafeye geçiyorsunuz. Vitrinin camında yıllar önce birinin parmağıyla çizdiği bir kalp hâlâ duruyor; temizlikçi her seferinde atlamış.'],
      [N, 'Alaz suyuna bir dilim limon koyuyor ama sıkmıyor. “Annem çay yerine limon verirdi” diyor. “Sıkarsam bitecek gibi geliyor.”'],
      [N, 'Garson Selin’in her zamanki sade Türk kahvesini getiriyor. Selin fincanı koklar koklamaz geri itiyor. “Papatya alayım ben” diyor. Selin hayatında papatya içmedi.'],
      [N, 'Selin tablosunu açıyor: “İlk dans şarkısı. Durum: kavga.”'],
      ['ege', 'Taraf B, dördüncü şarkı. İlk kez el ele tutuştuğumuzda çalıyordu, hatırlıyor musun?'],
      ['alaz', 'Kemençe. Karadeniz. Herkes kalkar, kimse ağlamaz. Düğün dediğin böyle olur.'],
      ['anne', 'Bir Bahar Akşamı. Bizim düğün şarkımız. Baban ayağıma basmıştı, otuz iki yıldır anlatıyorum.'],
      [N, 'Selin bütün masanın sana döndüğünü görünce kalemi sana uzatıyor. “Sen yaz” diyor. “Sonra ben silerim.”']],
      ipucu: 'İlk dans şarkısı Selin’in. Ama yazan elin kime çalışacağını herkes görecek. Bir de kahve fincanına bak.',
      choices: [
        { t: 'Taraf B, dördüncü şarkı.', to: 'c5k', set: 'sarki_ege', guven: { ege: +1 } },
        { t: 'Kemençe.', to: 'c5k', set: 'sarki_alaz', guven: { alaz: +1 } },
        { t: 'Bir Bahar Akşamı.', to: 'c5k', set: 'sarki_aile', guven: { aile: +1 } }] },

    c5k: { set: 'kafe', on: ['selin', 'onur'], lines: [
      [N, 'Alaz’ın parmakları makine yağından simsiyah. Kayışı bir pantolon kemeriyle değiştirdi; Melahat Hanım ona bedava bir paça sözü verdi.', 'c4_kayis_alaz'],
      [N, 'Hırdavatçıdan koşarak döndün, kayış bir numara küçük çıktı. Yine de oldu; masaya sen en son ve terli geliyorsun.', 'c4_kayis_kos'],
      [N, 'Etek ucunun yarısını elde diktiniz. Melahat Hanım iplik geçirme işinde seni “ustam” diye çağırmaya başladı.', 'c4_kayis_el'],
      [N, 'Kalemi Selin’e geri verirken kahve fincanı hâlâ masanın kenarında duruyor. Selin ona bakmamaya çalışıyor; yüzü bir an soluyor.'],
      [N, 'Onur hemen bir bardak su itiyor önüne. “Sabahtan beri böyle efendim” diyor. “Heyecan.”'],
      ['selin', 'Heyecan değil. Kahve bozulmuş. Bütün kafenin kahvesi bozulmuş.'],
      [N, 'Kimse kahvenin bozulduğunu düşünmüyor. Onur da düşünmüyor ama başını sallıyor.']],
      ipucu: 'Selin’in bir şey saklaması yeni değil. Yeni olan, saklarken zorlanması.',
      choices: [
        { t: 'Fincanı alıp kendi önüne çek: “Ben içerim, bana bozuk gelmez.”', to: 'c6', set: 'c5_kahve_al' },
        { t: '“Abla, sen iyi misin? Yüzün bembeyaz.”', to: 'c6', set: 'c5_kahve_sor' },
        { t: 'Bir şey deme. Ama aklının bir köşesine yaz.', to: 'c6', set: 'c5_kahve_not' }] },

    c6: { set: 'kafe', on: ['sevim', 'anne', 'onur'], lines: [
      [N, 'Ege başını öne eğip gülümsüyor. Kulaklığını boynundan çıkarıp masaya koyuyor, sanki şarkı oradan çalmaya başlayacak.', 'sarki_ege'],
      [N, 'Alaz masaya vurup bir kemençe sesi taklit ediyor. Kafedeki iki teyze dönüp bakıyor; biri ona katılıyor.', 'sarki_alaz'],
      [N, 'Annen bir şey demiyor. Ama telefonunu çıkarıp babana tek satır yazıyor: “Ayağıma bastığın şarkı. Hatırladın mı?”', 'sarki_aile'],
      [N, 'Akşamüstü barış yemeği. Kazandibi geliyor ve garson yanlışlıkla tek tabakla iki kaşık getiriyor. Annenle Sevim Hanım aynı tabağa bakıyor.'],
      [N, 'Sevim Hanım tabağı ortaya itiyor. Annen ilk kaşığı alıyor. Sevim Hanım ikincisini.', 'k3_mesaj_ozur'],
      [N, 'Sevim Hanım tabağı annenin önüne itiyor ve kendisi yemiyor. Sana bakmadan konuşuyor.', 'k3_mesaj_ustlen'],
      ['sevim', 'Onur, oğlum. Kedi tüyüne aksırıyor musun sen?'],
      [N, 'Onur kaşığı bırakıyor. Cebindeki mendile uzanıyor ama mendili çıkarmıyor. Gözleri doluyor.'],
      ['onur', 'Yirmi yıldır efendim. Veteriner oldum, size söyleyemedim. Üzülürsünüz diye.']],
      ipucu: 'Bu masada biri yirmi yıllık bir şeyi itiraf etti. Ona ne vereceksin?',
      choices: [
        { t: 'Onur’a kendi mendilini uzat.', to: 'c6b', set: 'c6_mendil', adim: 'a3_prova.yemek', guven: { selin: +1 } },
        { t: 'Masaya: “Bu ailede herkes bir şey saklıyor zaten. Afiyet olsun.”', to: 'c6b', set: 'c6_saka', guven: { koz: +1 } },
        { t: 'Sus ve kazandibinden bir kaşık al.', to: 'c6b', set: 'c6_sus', adim: 'a3_prova.yemek' }] },

    c6b: { set: 'kafe', on: ['sevim', 'onur', 'anne'], lines: [
      [N, 'Onur mendili alıyor, iki eliyle tutuyor. “Teşekkür ederim efendim” diyor ve burnunu siliyor. Sevim Hanım oğlunun elini tutuyor.', 'c6_mendil'],
      [N, 'Masada bir an buz gibi bir sessizlik oluyor. Sonra annen gülmeye başlıyor; Sevim Hanım da. Ama Selin gülmüyor.', 'c6_saka'],
      [N, 'Kazandibinin dibi yanık, tam olması gerektiği gibi. Sevim Hanım kaşığı oğluna uzatıyor.', 'c6_sus'],
      ['sevim', 'Ben senin babanın ameliyatını yayınladım diye kızdın bana. Ama o yayın olmasa Berlin’deki Ege babasını hiç göremeyecekti.'],
      [N, 'Annen Sevim Hanım’a ilk kez başka gözle bakıyor. Cam bezini çantasında bırakıyor.']],
      next: 'c6t' },

    c6t: { set: 'kafe', on: ['anne'], lines: [
      [N, 'Kafeden çıkarken telefonun titriyor. Turgut Dayı özelden yazıyor; annene değil, sana.'],
      [N, 'Turgut Dayı’dan bir mesaj: “Levhayı kim indirdiyse bana bir levha borçlu. Cemil Bey yenisini bastırdı, yarın asacağız.”', 'k2_tabela_sok'],
      [N, 'Turgut Dayı’dan bir mesaj: “Levhayı bıraktığın için sağ ol. Cemil Bey sitede de ilan açtı. Fotoğrafı sen çeker misin? Senin telefon iyi çekiyor.”', 'k2_tabela_birak'],
      [N, 'Annen yanında yürüyor, ekranı göremiyor. Ama telefonuna bakışından bir şey olduğunu anlıyor.'],
      ['anne', 'Kim o? Turgut mu? Turgut sana niye yazıyor?']],
      ipucu: 'Dayın annene değil sana yazdı. Mesajı kime göstereceğin bu evin kavgasını büyütebilir.',
      choices: [
        { t: 'Telefonu annene uzat: “Oku anne.”', to: 'c7', set: 'c6_dayi_goster' },
        { t: 'Dayına yaz: “Evin fotoğrafını anneannem izin verirse çekerim.”', to: 'c7', set: 'c6_dayi_cevap' },
        { t: '“Bayram mesajı anne.” Telefonu cebine koy.', to: 'c7', set: 'c6_dayi_sakla' }] },

    c7: { set: 'sokak', mood: 'gece', on: ['anne', 'kemal', 'arda', 'defne'], lines: [
      [N, 'Akşam dokuz. Eve dönerken Moda’nın ara sokağında fırının ışığını görüyorsun. Karşı kaldırımda annen duruyor; elinde “Kayalar Un” yazan bir poşet var.', 'k1_baba_soyle'],
      [N, 'Akşam dokuz. Eve dönerken Moda’nın ara sokağında fırının ışığı yanıyor. Annen yanında, poşetini iki eliyle tutmuş, fırının camına bakıyor.', 'k1_baba_ort'],
      [N, 'Fırının kapısından Kemal Bey çıkıyor: gri bıyık, şapka, dirseklerinde un. Kolunun altında iki Karaca Fırını ekmeği.'],
      ['kemal', 'İyi akşamlar. Unu benden alıyorlar. Ekmeği de iyi, ne yalan söyleyeyim.'],
      [N, 'On iki yıldır babanla küs olan adam, babanın ekmeğini koltuğunun altında taşıyor.'],
      [N, 'Sokak lambasının altında iki kişi el ele duruyor. Arda ve uzun etekli, kızıl saçlı bir kız; elinde bir plak kabı var. Defne.'],
      [N, 'Kemal Bey başını çevirse kızını görecek. Arda seni görmüş, donup kalmış.']],
      ipucu: 'Kemal Bey arkasını dönmek üzere. Kimi koruyacaksın?',
      sure: 10,
      choices: [
        { t: 'Kemal Bey’i lafa tut: “Kemal Bey, un fiyatlarını sorsam?”', to: 'c7b', set: 'kemal_oyala', guven: { aile: +1 } },
        { t: 'Defne’nin yanına git: “Merhaba, ben Arda’nın kardeşiyim.”', to: 'c7b', set: 'defne_tanis' },
        { t: 'Hiçbir şey yapma.', to: 'c7b', set: 'c7_donup', varsayilan: true }] },

    c7b: { set: 'sokak', mood: 'gece', on: ['kemal', 'arda', 'defne'], lines: [
      [N, 'Kemal Bey unun kilosundan başlayıp on iki yıl önceki otopark kavgasına kadar her şeyi anlatıyor. Arkasında Arda ile Defne sessizce köşeyi dönüyor.', 'kemal_oyala'],
      [N, 'Defne sana gülümsüyor ve elini uzatıyor. “Biliyorum” diyor. “Arda seni anlatıyor. Plak dinler misin?”', 'defne_tanis'],
      [N, 'Kemal Bey dönüyor, kızını görüyor. Bir şey demiyor. Yalnızca ekmekleri biraz daha sıkı tutuyor ve yokuşu çıkıyor.', 'c7_donup'],
      ['arda', 'Sağ ol. Bunu unutmam.', 'kemal_oyala'],
      ['arda', 'Gördü. Bitti. Beni öldürecek.', 'c7_donup'],
      [N, 'Telefonun titriyor. Bir grup daha: “Moda Sokağı Apartmanı Sakinleri.” Yönetici Kemal Kaya.']],
      next: 'g3sohbet' },

    g3sohbet: { set: 'ev', mood: 'gece', lines: [
      [N, 'Apartman grubu gece on birde canlanıyor. Kapıcı Hasan Efendi’nin profil fotoğrafı bir kedi.']],
      ipucu: 'Apartman grubunda bir yanlış kelime, pazar akşamı on iki komşunun karşısına çıkmak demek.',
      oyun: { tur: 'sohbet', kim: 'kemal', soru: 'Apartman grubu kaynıyor.', akis: [
        ['kemal', 'Sayın sakinler. Pazar akşamı 20.00 olağanüstü toplantı. Gündem: balkon suyu, otopark, üçüncü kattan gece gürültüleri, yönetici seçimi'],
        ['kemal', 'Üçüncü katın aday olmasını bekliyorum. Nihat Bey gururludur, bilirim'],
        { secenek: [
          { t: 'Geleceğiz Kemal Bey. İyi geceler.', y: 1, cevap: [['kemal', 'Saygılar']] },
          { t: 'Gece gürültüsü bizden değil, borudan geliyor.', y: 0, cevap: [['kemal', 'Boru kendi kendine vurmaz']] },
          { t: 'Balkon suyunuz babamın çamaşırına damlıyor ama.', y: -1, cevap: [['kemal', 'Toplantıda konuşuruz']] }] },
        ['kemal', 'Hasan Efendi: Paşa’yı gören var mı. Kedi. Üç yıldır yok'],
        { secenek: [
          { t: 'Görürsek haber veririz Hasan Efendi.', y: 1 },
          { t: 'Üç yıl olmuş mu?', y: 0 }] },
        ['ben', 'Pazar görüşürüz.']] },
      choices: [
        { t: 'Apartman grubunu sakin tuttun.', to: 'c8', sonuc: 'iyi', adim: 'a3_prova.apartman', set: 'g3_apartman_sakin' },
        { t: 'Apartman grubunda tartıştın.', to: 'c8', sonuc: 'kotu', set: 'g3_kemal_kizgin' },
        { t: 'Apartman grubuna cevap verdin.', to: 'c8', set: 'g3_apartman' }] },

    c8: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Gece yarısı mutfakta annen hamur yoğuruyor. Hayatında ilk kez ekmek yapıyor; un tezgâhtan taşmış.'],
      [N, 'Baban kapının eşiğinde duruyor. Bir süre izliyor, sonra yanına gidiyor ve ellerini annenin ellerinin üstüne koyuyor.'],
      ['baba', 'Kızma hamura Gülten. Hamur kızgın eli bilir.'],
      [N, 'Annen hamuru tezgâha vuruyor. “Kardeşim çocuğuma mesaj atıyor, bana atmıyor” diyor. Turgut Dayı’nın mesajını gördüğünden beri hamuru dövüyor.', 'c6_dayi_goster'],
      [N, 'Turgut Dayı cevabına bir başparmak atmış, başka bir şey yazmamış. Anneannenin izin vermeyeceğini o da biliyor.', 'c6_dayi_cevap'],
      [N, 'Annen hamurun başında bir kez sana dönüyor. “Bayram mesajı” diyor. “Turgut kırk yıldır bayram mesajı atmadı.”', 'c6_dayi_sakla'],
      [N, 'Annen babana dönüp bakmıyor ama ellerini de çekmiyor.'],
      [N, 'Telefonun titriyor. Ege yazıyor: “Kulaklıkta eski kayıtlar var. Bir tanesi Selin’in sesi. Yedi yıl önceki. Dinlemek ister misin?”'],
      [N, 'Yukarıdan, kalorifer borusuna bir kez vuruluyor. Sonra Defne’nin odasından bir plak sesi geliyor.']],
      ipucu: 'Selin’in yedi yıl önceki sesi. Dinlemek mi, beklemek mi?',
      choices: [
        { t: 'Ege’ye yaz: “Şimdi değil. Selin anlatacak, söz verdi.”', to: 'c9', set: 'c8_bekle', guven: { selin: +1 } },
        { t: 'Ege’ye yaz: “Gönder.”', to: 'c9', set: 'c8_dinle', guven: { ege: +1, koz: +1 } }] },

    c9: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Ege bir kalp atıyor. Sonra yazıyor: “Tamam. Beklerim. Yedi yıl bekledim, bir hafta daha beklerim.”', 'c8_bekle'],
      [N, 'Bir ses dosyası geliyor. Beş saniye. Açıyorsun ve yedi yıl önceki Selin’in sesini duyuyorsun: “Ege, vereceğim. Söz.” Kayıt kesiliyor.', 'c8_dinle'],
      [N, 'Neyi vereceğini söylemiyor. Yedi yıl önce Ege, Selin’e bir şey mi emanet etti?', 'c8_dinle'],
      [N, 'Selin’in odasının ışığı hâlâ yanıyor. Kapının altından gelen ışıkta bir gölge bir aşağı bir yukarı yürüyor.'],
      [N, 'Kapının altından bir not kayıyor: “Kahve için sağ ol. Bir gün anlatırım.” Selin’in el yazısı, ama madde işareti yok.', 'c5_kahve_al'],
      [N, 'Kafede “İyi misin?” diye sorduğunda Selin “Tablom iyi” demişti. Şimdi mutfaktan bir bardak ıhlamurla geçerken yüzü hâlâ beyaz.', 'c5_kahve_sor'],
      [N, 'Mutfakta tezgâhın üstünde açılmamış bir kahve paketi duruyor. Selin onu dolabın en arkasına itmiş.', 'c5_kahve_not']],
      gelecek: 'Pazar akşamı apartmanın on iki sandalyesi dolacak. Ve Ege merdivende kimsenin bilmediği bir şeyi sana söyleyecek.' }
  }
};
