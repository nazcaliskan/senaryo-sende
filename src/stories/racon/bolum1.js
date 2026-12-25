import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 1: "Yirmi Yıl Sonra"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/RACON_KANON.md
// Mekânlar: gazino, mahzen, sokak, gazino_ust. KARAKTERLER: kadir, rustem, nejat, sahin, tahsin, leyla.
// Ölçerler: kadir, sahin (güven), leyla (kalp).
// Büyük kararlar: k1_kefil_kadir / k1_kefil_kendin (a6), k1_tane_masaya / k1_tane_sakla (a10).
// Sonraki bölümlerin okuduğu küçük bayraklar: cevdet_dost (Cevdet'le dostluk), nejat_konustu.

export const cast = {};

export const bolum1 = {
  start: 't1soguk',
  gorevler: [
    { id: 't1_masa', ad: 'Barış masası', alt: 'Yirmi yıl sonra iki aile aynı masada. Ortada bir tespih var. Işıklar sönerse herkes önce sana bakacak.',
      adimlar: [{ id: 'kafes', ad: 'Cevdet’le dost ol' }, { id: 'senet', ad: 'Senedi satır satır oku' }, { id: 'salon', ad: 'Karanlıktan sonra salona bak' },
        { id: 'salter', ad: 'Şalteri kimin indirdiğini öğren' }, { id: 'karanlik', ad: 'On bir saniyeyi sırala' }], gerek: 3,
      odul: { guven: { kadir: +1 }, not: 'Kadir Baba sana daha çok güveniyor · ipucu: ışığı söndüren, tespihi alan olmak zorunda değil.' } }],
  nodes: {
    t1soguk: { set: 'gazino', mood: 'gergin', soguk: true, lines: [
      [N, 'Gece yarısını yirmi beş geçiyor. Elini ceketinin cebine sokuyorsun ve parmakların küçük, pürüzsüz bir taneye değiyor.'],
      [N, 'Bal rengi bir kehribar. Az önce masanın ortasında duran tespihin tanelerinden biri.'],
      [N, 'Salonda on iki kişi var ve on ikisi de birazdan ceplerini boşaltacak.'],
      [N, 'Bir saat önce her şey çok daha basitti.']],
      next: 'a1' },

    a1: { set: 'gazino', mood: 'gergin', bolum: 'Bölüm 1 · Yirmi Yıl Sonra', on: ['kadir', 'rustem', 'nejat'], tepki: [{ satir: 6, secenekler: [{ t: 'Anlıyorum.', y: 1 }, { t: '(sus)', y: 0 }, { t: 'Emin misin?', y: -1 }] }], lines: [
      [N, 'Gece yarısına çeyrek var. Yakamoz Gazinosu’nun kapısı yirmi yıl sonra ilk kez iki aileye birden açılıyor.'],
      [N, 'On iki yıldır Kadir Baba’nın sağ kolusun. Bu gece işin belli: barış imzalanana kadar kimse kimseye kafa tutmayacak.'],
      [N, 'Salondaki masaların hepsi toplanmış, ortada tek bir masa kurulmuş. Üstünde beyaz bir örtü, bir hokka mürekkep ve lacivert kadife bir mendil var.'],
      [N, 'Kadir Baba masanın başında, yüzü kapıya dönük oturuyor. Avucunda iki ceviz dönüyor.'],
      ['kadir', 'Cevizlerin sesini duyuyor musun {evlat}? Bu ses kesilirse canım sıkılmış demektir. Bu gece kesilmesin.'],
      [N, 'Kapının yanında yeğeni Rüstem duruyor; bileğinde babasından kalma eski bir saat, ağzında nane şekeri. Sahnenin dibindeki pirinç kafeste yaşlı papağan Cevdet tek gözüyle seni süzüyor.'],
      ['nejat', 'Kadir Bey, her şey hazır. Mutfak hazır, pikap hazır. Ben de hazırım. Galiba.'],
      [N, 'Gazinocu Nejat yeleğinin düğmelerini ikinci kez ilikliyor. Şahin Reis’in arabası on dakikaya kapıda olur. Önce kime gidiyorsun?']],
      ipucu: 'Bu gece herkes bir şey görecek. Önce kiminle konuştuğun, sonra kimin sana konuşacağını belirler.',
      choices: [
        { t: 'Nejat’a git: “Bu gece içeride kimler var, tek tek say.”', to: 'a2', set: 'nejat_konustu', guven: { kadir: +1 } },
        { t: 'Kafesin önünde dur, cebindeki leblebiyi Cevdet’e uzat.', to: 'a2', set: 'cevdet_dost', adim: 't1_masa.kafes', toast: 'Cevdet seni gözüne kestirdi.' },
        { t: 'Rüstem’le arka kapıyı ve mahzen merdivenini dolaş.', to: 'a2', set: 'rustem_kapi' }] },

    a2: { set: 'gazino', mood: 'gergin', on: ['nejat', 'rustem'], lines: [
      [N, 'Nejat parmaklarıyla sayıyor: iki garson, mutfakta aşçı Hamdi, vestiyerde Saniye Hanım. Pikaba kendisi bakacakmış.', 'nejat_konustu'],
      ['nejat', 'Bir de karşı taraftan bir rica geldi. Gece yarısı bir plak çalacakmışım. Sürpriz olacakmış.', 'nejat_konustu'],
      [N, '“Kimden geldi bu rica?” diye soruyorsun. Nejat cevap vermek yerine kapıya bakıyor.', 'nejat_konustu'],
      [N, 'Cevdet leblebiyi gagasıyla alıp kafesin dibine bırakıyor, yemiyor. Sonra başını eğip alnını parmaklarına dayıyor.', 'cevdet_dost'],
      ['nejat', 'Vay be. O kuş bunu kırk yıldır yalnızca Mualla Hanım’a yapardı. Halama.', 'cevdet_dost'],
      [N, 'Arka kapı kilitli, mahzen merdiveninin ışığı yanıyor. Rüstem merdivenin başında durup aşağıya uzun uzun bakıyor.', 'rustem_kapi'],
      ['rustem', 'Temiz. Aşağıda şalterden, şarap fıçılarından başka bir şey yok. Hadi kuzum, dayım bekliyor.', 'rustem_kapi'],
      [N, 'Vestiyerden yaşlı bir kadın sesi seni çağırıyor: “Ceketini ver evladım, sırtında kırışacak.”'],
      [N, 'Salonun köşesinde iki garson masa örtülerini değiştiriyor; biri kırmızıyı, öbürü beyazı istiyor. Sonunda ikisini üst üste seriyorlar.']],
      next: 'a2v' },

    a2v: { set: 'gazino', mood: 'gergin', on: ['saniye'], lines: [
      [N, 'Vestiyerdeki Saniye Hanım kırk yıldır bu tezgâhın arkasında. Gümüş saçlarını sıkı bir topuz yapmış, önünde kalın, kareli bir defter açık duruyor.'],
      [N, 'Ceketini alıp on dört numaralı askıya asıyor, sonra deftere bir satır yazıyor: saat, numara, senin adın.'],
      ['saniye', 'Bu gazinoya kırk yılda kim girdiyse bu defterde yazar. Kim çıktıysa o da yazar.'],
      ['saniye', 'Barış güzel şey. Ama ben barış görmedim, hep ara verilmiş kavga gördüm. Sen dikkat et, olur mu?'],
      [N, 'Kalemi kulağının arkasına sıkıştırıp başka bir askıya, on bir numaraya bakıyor. Orada eski, kahverengi bir kürk asılı.'],
      [N, '“O kimin?” diye soruyorsun. Saniye Hanım cevap vermeden defteri kapatıyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Dikkat ederim.', y: 1, ifade: 'gulumse', cevap: 'Aferin. Kadir Bey iyi seçmiş.' }, { t: '(başını salla)', y: 0 }, { t: 'Korkutma beni teyze.', y: -1, cevap: 'Korkan iyi bakar evladım.' }] }],
      next: 'a2w' },

    a2w: { set: 'gazino', mood: 'gergin', on: ['kadir', 'rustem'], lines: [
      [N, 'Kadir Baba’nın yanına döndüğünde Rüstem sana bir nane şekeri uzatıyor. Almadığını görünce kendi ağzına atıyor.'],
      ['rustem', 'Kuzum, ne bu surat? Barış yapacağız, cenaze kaldırmıyoruz. Gülsene biraz.'],
      ['kadir', 'Barış cenazeden zordur Rüstem. Cenazede kimse yalan söylemez.'],
      [N, 'Dışarıda bir araba duruyor. Kapılar açılıp kapanıyor ve salonun bütün sesi kesiliyor.']],
      next: 'a3' },

    a3: { set: 'gazino', mood: 'gergin', on: ['sahin', 'tahsin', 'leyla', 'kadir'], lines: [
      [N, 'Önce Şahin Reis giriyor. Altmışlarında, uzun boylu, siyah paltolu. Parmağındaki gümüş yüzüğü durmadan çeviriyor.'],
      [N, 'Arkasından kardeşi Tahsin geliyor. Ailenin kâtibi o; gözlüklü, kravatı sıkı bağlı, koltuğunun altında deri bir çanta var.'],
      [N, 'En son Şahin Reis’in kızı Leyla giriyor. Yıllarca yurt dışında yaşadığını herkes biliyor; döndüğünü bu gece öğreniyorsun.'],
      ['sahin', 'Kadir.'],
      ['kadir', 'Şahin.'],
      [N, 'Yirmi yıllık düşmanlık iki kelimeyle selamlaşıyor. Şahin Reis paltosunu çıkarmadan oturuyor. Leyla ise masaya değil, sana doğru yürüyor.'],
      ['leyla', 'Ateşin var mı?'],
      [N, 'Babasının masasında mum yakılmadan konuşulmazmış. Çakmağını uzatıyorsun; Leyla alevi fitile götürürken elinin hafifçe titrediğini görüyorsun.']],
      tepki: [{ satir: 6, secenekler: [{ t: 'Var, buyur.', y: 1, ifade: 'gulumse', cevap: 'Teşekkür ederim. Bu gece biri kibar olsun.' }, { t: '(çakmağı uzat)', y: 0 }, { t: 'Mum mu? Ciddi misin?', y: -1, cevap: 'Babamın şakası olmaz.' }] }],
      next: 'a3b' },

    a3b: { set: 'gazino', mood: 'gergin', on: ['leyla', 'sahin'], lines: [
      [N, 'Mum yanıyor. Leyla çakmağını sana geri vermeden bir an elinde tartıyor.'],
      ['leyla', 'Sen Kadir Baba’nın gölgesisin, değil mi? Babam senden bahsetti. “Bakışı sağlam” dedi. Babam kimseye öyle demez.'],
      [N, 'Şahin Reis kızına bakıyor, bir şey demiyor. Yüzüğünü bir tur daha çeviriyor.']],
      ipucu: 'Leyla bu gece kimseye güvenmiyor. İlk cümlen onu ya yaklaştırır ya uzaklaştırır.',
      choices: [
        { t: 'Çakmağı ona bırak: “Sende kalsın. Bu gece bir mum daha lazım olur.”', to: 'a4', set: 'cakmak_leylada', guven: { leyla: +1 } },
        { t: '“Gölge değilim. Gölge karanlıkta kaybolur, ben kaybolmam.”', to: 'a4', set: 'leyla_espri' },
        { t: 'Çakmağı geri al ve Kadir Baba’nın arkasındaki yerine dön.', to: 'a4', set: 'leyla_mesafe', guven: { kadir: +1, leyla: -1 } }] },

    a4: { set: 'gazino', mood: 'gergin', on: ['tahsin', 'kadir', 'sahin', 'rustem'], lines: [
      [N, 'Leyla çakmağı cebine koyup gülümsüyor.', 'cakmak_leylada'],
      [N, 'Leyla kısa bir kahkaha atıyor, babası dönüp bakınca hemen susuyor.', 'leyla_espri'],
      [N, 'Leyla omuz silkip babasının arkasındaki sandalyeye oturuyor.', 'leyla_mesafe'],
      [N, 'Tahsin deri çantasından iki sayfalık bir senet çıkarıyor. Sonra Şahin Reis cebinden bir tespih alıp masadaki kadife mendilin üstüne koyuyor.'],
      [N, 'Otuz üç bal rengi kehribar tane, ucunda gümüş bir lale imame. Şahin Reis’in rahmetli babası Hüsnü Reis’in tespihi bu.'],
      ['sahin', 'Rahmetli babam derdi ki: bu tespih masadaysa o masada yalan konuşulmaz. Bu gece şahidimiz o.'],
      ['kadir', 'Hüsnü Reis’e saygım vardı. Kavgamız da vardı, saygımız da. Şahidinizi kabul ediyorum.'],
      ['tahsin', 'Yedinci madde: Eski Ambar iki ailenin ortak malı olacak. Sekizinci madde: ambarın kâğıtları yarın sabah iki ailenin önünde açılacak.'],
      [N, 'Tahsin bunu okurken gözlüğünü bir kez düzeltiyor. Rüstem’in elindeki nane şekeri yere düşüyor, eğilip almıyor.']],
      ipucu: 'Senedi okuyan da dinleyen de bir şey saklıyor. Nereye bakacağını sen seçiyorsun.',
      choices: [
        { t: 'Senedi Kadir Baba’nın omzunun üstünden satır satır oku.', to: 'a5', set: 'senet_okudu', adim: 't1_masa.senet', delil: 'imza_noktasi' },
        { t: 'Senede değil, masadakilerin ellerine bak.', to: 'a5', set: 'salonu_izledi' },
        { t: '“Ambarın kâğıtları neden yarın? Neden bu gece değil?”', to: 'a5', set: 'ambar_soru', guven: { sahin: +1 } }] },

    a5: { set: 'gazino', mood: 'gergin', on: ['kadir', 'sahin', 'tahsin'], lines: [
      [N, 'Kadir Baba imza atarken K harfinin içine küçük bir nokta koyuyor. Kırk yıldır böyle yapar; biri imzasını taklit ederse anlaşılsın diye.', 'senet_okudu'],
      [N, 'Tahsin’in sağ eli ceketinin iç cebinde duruyor. Rüstem ise saatine iki kez bakıp geri geri lavabo koridoruna doğru yürüyor.', 'salonu_izledi'],
      ['tahsin', 'Kâğıtlar noterde, noter de sabah dokuzda açılıyor. Bu kadar basit.', 'ambar_soru'],
      [N, 'Tahsin bunu söylerken sana değil ağabeyine bakıyor. Şahin Reis bir an kardeşini süzüyor.', 'ambar_soru'],
      [N, 'Şahin Reis kalemi alıyor. Kâğıda eğildiği anda Tahsin iki kez öksürüyor.'],
      [N, 'Avizeler sönüyor ve salon zifiri karanlığa gömülüyor.'],
      [N, 'Karanlıkta bir sandalye devriliyor. Biri ceketinden metal bir şey çekiyor. Sonra pikabın iğnesi plağa iniyor ve eski bir kadın sesi şarkı söylemeye başlıyor.'],
      [N, 'Masanın tam ortasından küçük bir çıt sesi geliyor. Işıklar on bir saniye sonra yanıyor; kadife mendilin üstü bomboş.']],
      next: 'a5b' },

    a5b: { set: 'gazino', mood: 'gergin', on: ['kadir', 'sahin', 'rustem'], sure: 8, tepki: [{ satir: 3, secenekler: [{ t: 'Haklısın.', y: 1 }, { t: '(başını salla)', y: 0 }, { t: 'Bilmiyorum ki.', y: -1 }] }], lines: [
      [N, 'Şahin Reis’in iki adamının silahı Kadir Baba’ya, Rüstem’in silahı Şahin Reis’e dönük. Plak hâlâ dönüyor.'],
      [N, 'Leyla babasının kolunu tutmuş. Tahsin ise yerinden hiç kalkmamış, gözlüğünü çıkarıp mendiliyle siliyor.'],
      ['sahin', 'Tespih nerede Kadir?'],
      ['kadir', 'Ben de sana soracaktım.'],
      [N, 'Namlularla masa arasında iki adım var. Birinin parmağı kayarsa bu gece burada biter.']],
      ipucu: 'Önce bir şey yap, sonra düşün. Ama ne yaptığını herkes görecek.',
      choices: [
        { t: 'Silahların arasına gir, ellerini kaldır: “Kimse ateş etmiyor!”', to: 'a6', set: 'araya_girdi', guven: { sahin: +1, kadir: +1 } },
        { t: 'Kadir Baba’nın önüne geç ve onu sandalyesiyle birlikte geri çek.', to: 'a6', set: 'kadiri_korudu', guven: { kadir: +1 } },
        { t: 'Olduğun yerde donup kal.', to: 'a6', set: 'donup_kaldi', varsayilan: true }] },

    a6: { set: 'gazino', mood: 'gergin', on: ['sahin', 'kadir', 'leyla'], soru: 'Kefil kim olacak?', lines: [
      [N, 'Silahlar yavaş yavaş iniyor.', 'araya_girdi'],
      [N, 'Kadir Baba sandalyesiyle birlikte geri kayarken bir an kolunu tutuyor. Sonra silahlar yavaş yavaş iniyor.', 'kadiri_korudu'],
      [N, 'Leyla yerden bir şey alıp babasına uzatıyor. Gümüş lale imame bu; ucunda tespihin ipek ipinden bir parça kalmış.', 'donup_kaldi'],
      [N, 'Masanın altında gümüş lale imame duruyor. Leyla eğilip alıyor; ucunda tespihin ipek ipinden bir parça kalmış ve ip tek hamlede kesilmiş.', '!donup_kaldi'],
      ['sahin', 'Bu kapıdan kimse çıkmayacak. Sabah ezanına kadar o tespih bu masaya dönecek.'],
      [N, 'Şahin Reis yüzüğünü çeviriyor ve gözlerini sana dikiyor.'],
      ['sahin', 'Masayı korumak senin işindi. Ezana kadar hırsızı sen bulacaksın. Bulamazsan hırsız sensin. Racon bu.'],
      ['kadir', 'Benim masamda hırsızlık olmaz Şahin. Adamlarıma kefilim.']],
      ipucu: 'Kadir Baba adını ortaya koyuyor. Kabul edersen yük ikinizin olur, etmezsen yalnız senin.',
      choices: [
        { t: 'Sus ve Kadir Baba’nın sözünü kabul et.', to: 'a6k', set: 'k1_kefil_kadir', delil: 'kesik_ip', guven: { kadir: +1 },
          buyuk: 'Kadir Baba senin için adını ortaya koydu. Bunu ikiniz de unutmayacaksınız.' },
        { t: '“Kefile gerek yok Reis. Bulamazsam hesabı ben veririm.”', to: 'a6k', set: 'k1_kefil_kendin', delil: 'kesik_ip', guven: { sahin: +1, kadir: -1 },
          buyuk: 'Kefil istemedin. Şahin Reis bunu not etti, Kadir Baba da.' }] },

    a6k: { set: 'gazino', mood: 'gergin', on: ['kadir', 'tahsin'], lines: [
      [N, 'Şahin Reis adamlarına kapıları göstermek için kalkınca Kadir Baba seni bileğinden tutup yanına çekiyor.'],
      ['kadir', 'Benim adım artık seninle aynı ipte. Koparsa ikimiz birden düşeriz. Acele etme ama yavaş da kalma.', 'k1_kefil_kadir'],
      ['kadir', 'Herkesin önünde benim sözümü geri çevirdin. Olsun. Ama bu gece tek başına olduğunu unutma.', 'k1_kefil_kendin'],
      [N, 'Masanın öbür ucunda Tahsin senedi çantasına geri koyuyor. Elleri titremiyor, ama çantanın tokasını üç kez açıp kapatıyor.'],
      ['tahsin', 'Ağabey, sakin. Hesap ortada. Bu salondan kimse çıkmadı. Tespih de çıkmadı. Bulunur.'],
      [N, 'Kimse ona cevap vermiyor. Plak çoktan bitmiş, iğne son çizgide cızırdayıp duruyor.'],
      [N, 'Avizenin kristallerinden biri hafifçe sallanıyor. Üst katta biri yürüyor; adımlar koridorun sonunda duruyor.']],
      next: 't1ara' },

    t1ara: { set: 'gazino', mood: 'gergin', lines: [
      [N, 'Kadir Baba sana bir şey demiyor ama cevizlerin sesi bir an kesiliyor. Sonra yeniden başlıyor.', 'k1_kefil_kendin'],
      [N, 'Kadir Baba başını bir kez sallıyor. Cevizler dönmeye devam ediyor.', 'k1_kefil_kadir'],
      [N, 'Herkes yerinde dururken salona bir kez daha bakıyorsun. On bir saniyede biri bir şey yaptıysa arkasında bir iz bırakmıştır.']],
      ipucu: 'Karanlıkta kim ne yaptıysa arkasında bir şey kaldı. Basamaklara, perdeye, sahneye bak.',
      oyun: { tur: 'ara', soru: 'On bir saniyelik karanlıktan geriye ne kaldı?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sandalye', ad: 'Basamaklar', t: 'Basamağın dibinde taze bir puro ucu var. Çakıyla değil, makasla kesilmiş. Oysa bu gece kimse puro yakmadı.' },
          { yer: 'duvar', ad: 'Sahne perdesi', t: 'Perdenin karnişi hizasında yeni kopmuş yeşil bir tüy duruyor. Karanlıkta Cevdet kafesinden çıkmış.' },
          { yer: 'mum', ad: 'Sahne ışıkları', t: 'Işıklardan biri yana çevrilmiş. Karanlıkta biri sahneye çok yakın geçmiş.' },
          { yer: 'ortu', ad: 'Sahne', bos: true, t: 'Sahnenin tahtasında mürekkep lekesi var. Barış daha imzalanmadan leke bırakmış.' },
          { yer: 'ayak', ad: 'Sahnenin önü', bos: true, t: 'Sahnenin önünde bir leblebi kabuğu var. Cevdet’in işi.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede yalnızca bu gece gelenlerin getirdiği çakıl tozu var.' }],
        sonucMetni: { tamam: 'Makasla kesilmiş bir puro ucu, karnişte bir tüy, yana çevrilmiş bir ışık. Karanlıkta bu salon boş durmamış.', eksik: 'Şahin Reis’in adamı omzuna dokunuyor. Bakma süren doldu.' } },
      choices: [
        { t: 'Salonu dikkatle taradın.', to: 'a7', sonuc: 'tamam', adim: 't1_masa.salon', set: 't1_makas_gordu' },
        { t: 'Salona şöyle bir göz attın.', to: 'a7', set: 't1_makas_yok' }] },

    a7: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Mahzenin merdivenleri ıslak. Duvardaki şalter kolu aşağıda duruyor; sigorta atmamış, biri kolu elle indirmiş.'],
      [N, 'Şalteri kaldırdığın anda arkandan bir ses geliyor. Nejat fıçıların arasına saklanmış, elinde bir plak kabı tutuyor.'],
      ['nejat', 'Ben bir şey yapmadım. Yani yaptım ama kötü bir şey değil. Bana sürpriz dediler!'],
      ['nejat', 'Gece yarısı ışıkları on bir saniyeliğine indireceğim, plak çalacak, sonra ışıklar yanacak. Barışın şerefine bir sürpriz. Ben ne bileyim tespih kaybolacağını?'],
      [N, 'Plak kabının üstünde genç bir kadının fotoğrafı var. Saçında kehribar bir toka, altında “Mualla” yazıyor.'],
      [N, 'Mahzenin dibinde, şarap fıçılarının arkasında yeni sandıklar duruyor; tahtalarına mavi bir dümen damgalanmış. Bunları burada daha önce hiç görmedin.'],
      [N, 'Tavandan su damlıyor. Damlalar bir kovanın kenarına düşüp sayar gibi tıkırdıyor.'],
      [N, '“Kim istedi bunu senden?” diye soruyorsun. Nejat yutkunuyor ve merdivene bakıyor.']],
      ipucu: 'Nejat korkuyor. Korkan adam ya bağırınca konuşur ya da güvenince.',
      choices: [
        { t: 'Yakasına yapış: “Adını söyle, yoksa yukarı seni çıkarırım.”', to: 'a7b', set: 'nejat_sikisti', adim: 't1_masa.salter', delil: 'sigorta', guven: { kadir: +1 } },
        { t: 'Yanına otur: “Kimse sana bir şey yapmayacak. Ama bana söyle.”', to: 'a7b', set: 'nejat_yumusak', adim: 't1_masa.salter', delil: 'sigorta' },
        { t: 'Plak kabını elinden al ve arkasını çevir.', to: 'a7b', set: 'plak_bakti', delil: 'sigorta' }] },

    a7b: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      ['nejat', 'Tamam, tamam! Tahsin Bey! Tahsin Bey istedi. Ama yemin ederim plak için istedi!', 'nejat_sikisti'],
      ['nejat', 'Tahsin Bey. Bir hafta önce geldi, sürpriz dedi. Ben de ona borçluyum zaten, hayır diyemedim.', 'nejat_yumusak'],
      [N, 'Kabın arkasında kurşun kalemle bir not var: “00.00. Tahsin Bey’in ricası.” Altında şarkının adı yazıyor: “Mavi Körfez.”', 'plak_bakti'],
      ['nejat', 'Ne yaptığını bilmiyordum. Bak, Tahsin Bey işaret verecekti. İki öksürük. Ben şalteri indirdim, saydım, kaldırdım.'],
      [N, 'Yukarıdan Şahin Reis’in sesi geliyor: “Bir kişi daha eksik!” Nejat titremeye başlıyor.'],
      ['nejat', 'Beni yukarıda söyleme. Gazino rehinde, senetler Tahsin Bey’de. Beni söylersen her şeyim gider.'],
      [N, 'Fıçıların arasından bir fare koşup merdivene kaçıyor. Nejat ondan bile korkup bir adım geri çekiliyor.']],
      next: 'a8', delil: 'plak' },

    a8: { set: 'sokak', mood: 'gece', on: ['leyla'], tepki: [{ satir: 5, secenekler: [{ t: 'Devam et.', y: 1 }, { t: '(dinle)', y: 0 }, { t: 'Yeter artık.', y: -1 }] }], lines: [
      [N, 'Eksik olan Leyla çıkıyor. Mutfak kapısından arka sokağa çıkmış, duvara yaslanmış; yakmadığı bir sigarayı parmaklarında çeviriyor.'],
      ['leyla', 'Babam görmesin. Sigarayı on yıl önce bıraktım, ama gergin gecelerde yine elime alırım.'],
      ['leyla', 'Bu ip kopmaz. Babaannemin ipeği bu. Düğümlerini ben attım. Bunu biri kesti.'],
      [N, 'Sokağın dibinde bir çakmak yanıyor. Alevin ışığında Tahsin’in yüzü görünüyor; birinin sigarasını yakıyor.'],
      [N, 'Sigarayı alan elin bileğinde eski bir saat parlıyor. Alev sönünce iki gölge de karanlığa karışıyor.'],
      ['leyla', 'Amcam sigara içmez. Kimin sigarasını yakıyor bu saatte?']],
      ipucu: 'Gölge kayboldu ama Leyla hâlâ burada. Peşinden gidersen Leyla’yı sokakta bırakırsın.',
      choices: [
        { t: 'Gölgenin peşinden koş.', to: 'a8b', set: 'golge_takip', delil: 'arka_sokak' },
        { t: 'Leyla’nın yanında kal: “İpi kim keser, onu bul, tespihi de bulursun.”', to: 'a8b', set: 'leyla_yakin1', delil: 'leyla_ip', guven: { leyla: +1 } },
        { t: 'Sokağın dibine yürü ve Tahsin’e seslen.', to: 'a8b', set: 'tahsin_soru', delil: 'arka_sokak' }] },

    a8b: { set: 'sokak', mood: 'gece', on: ['leyla', 'tahsin?tahsin_soru'], lines: [
      [N, 'Köşeyi döndüğünde kimse yok. Kaldırımda yarım içilmiş bir sigara ve yere düşmüş bir nane şekeri kâğıdı duruyor.', 'golge_takip'],
      [N, 'Leyla ipin ucunu cebinden çıkarıp sana gösteriyor. Uçlar dümdüz, tek hamlede kesilmiş.', 'leyla_yakin1'],
      ['leyla', 'Bunu yapan makasını yanında taşıyor. Sen bul onu. Ben de babamı oyalarım.', 'leyla_yakin1'],
      ['tahsin', 'Hava almaya çıktım evladım. Yirmi yıllık düşmanla aynı masada oturmak kolay değil.', 'tahsin_soru'],
      [N, 'Tahsin gözlüğünü siliyor. Sigarayı kime yaktığını soruyorsun; “Bir garsona” deyip içeri giriyor.', 'tahsin_soru'],
      [N, 'İçeriden biri adını çağırıyor. Kadir Baba seni üst katta bekliyor.']],
      next: 't1sira' },

    t1sira: { set: 'gazino_ust', mood: 'gergin', lines: [
      [N, 'Merdiveni çıkarken karanlığı kafanda geri sarıyorsun. Kadir Baba soracak, saniye saniye anlatman gerekecek.']],
      ipucu: 'Önce bir ses, sonra karanlık. Karanlıkta önce ne kıpırdadı, şarkı ne zaman başladı?',
      oyun: { tur: 'sira', soru: 'On bir saniyelik karanlık. Sırayla anlat.', hata: 3, kartlar: [
        'Tahsin iki kez öksürüyor',
        'Işıklar sönüyor',
        'Biri ceketinden metal bir şey çekiyor',
        'Pikabın iğnesi plağa iniyor',
        'Masanın ortasında bir çıt sesi',
        'Işıklar yanıyor, mendil boş'],
        sonucMetni: { dogru: 'Öksürük, karanlık, metal, şarkı, çıt, ışık. Bu bir kaza değil, önceden kurulmuş bir plan.', yanlis: 'Saniyeler birbirine karışıyor. Ama aklında bir şey kalıyor: o öksürük.' } },
      choices: [
        { t: 'Karanlığı sıraladın.', to: 'a9', sonuc: 'dogru', adim: 't1_masa.karanlik', set: 't1_sira_tam' },
        { t: 'Karanlığı kabaca hatırladın.', to: 'a9', set: 't1_sira_eksik' }] },

    a9: { set: 'gazino_ust', mood: 'gergin', on: ['kadir', 'rustem'], sure: 12, lines: [
      [N, 'Nejat’ın üst kattaki odası küçük; duvarda solmuş afişler, köşede yeşil çuhalı eski bir oyun masası var.'],
      [N, 'Kadir Baba pencerenin önünde duruyor. Rüstem kapının yanında, bileğindeki saati kurmakla meşgul.'],
      ['rustem', 'Dayı, ben söyledim sana. Nejat. Borç boğazına kadar. Savaş çıkarsa semtin bütün mekânları ona kalır. Kim kazanır bu işten? O kazanır.'],
      ['kadir', 'Sen sus. {Kh} söylesin.'],
      [N, 'Karanlığı saniye saniye anlatıyorsun: öksürük, sönen ışık, metal, şarkı, çıt. Kadir Baba her saniyede bir başını sallıyor.', 't1_sira_tam'],
      [N, 'Karanlığı anlatmaya çalışıyorsun ama saniyeler birbirine giriyor. Kadir Baba sabırla dinliyor; yalnızca öksürüğü iki kez soruyor.', 't1_sira_eksik'],
      [N, 'Basamağın dibindeki, makasla kesilmiş puro ucunu anlatınca Rüstem’in eli saatinin üstünde kalıyor.', 't1_makas_gordu'],
      [N, 'Kadir Baba cevizlerden birini avucundan alıp sana uzatıyor.'],
      ['kadir', 'Bunu tut. Kimden şüphelendiğini söyle. Ama emin değilsen ağzını açma; bu gece yanlış ad can yakar.']],
      ipucu: 'Bir ad söylersen Kadir Baba o adın peşine düşer. Söylemezsen zaman kazanırsın ama kimseyi korkutamazsın.',
      choices: [
        { t: '“Nejat şalteri indirdi ama tespihi o almadı.”', to: 'a9b', set: 'supheli_nejat' },
        { t: '“Tahsin. İki öksürük, sokaktaki çakmak. Ama daha kanıtım yok.”', to: 'a9b', set: 'supheli_tahsin', guven: { kadir: +1 } },
        { t: '“Daha bilmiyorum.”', to: 'a9b', set: 'supheli_yok', varsayilan: true }] },

    a9b: { set: 'gazino', mood: 'gergin', on: ['nejat', 'sahin'], lines: [
      [N, 'Merdivenden inerken salon yine kalabalık. Şahin Reis’in adamları kapıları tutuyor, garsonlar duvar dibinde dizilmiş bekliyor.', 'supheli_yok'],
      [N, 'Kadir Baba sana bir şey demeden arkandan iniyor. Ceviz avucunda, ağır geliyor.'],
      [N, 'Sahnenin dibindeki kafeste Cevdet huzursuz. Bir tünekten ötekine geçiyor, yem kabını gagasıyla itiyor.'],
      ['nejat', 'Akşam doldurdum o kabı. Bu kuş hiç böyle huysuzlanmazdı.'],
      ['sahin', 'Arama birazdan başlıyor. Kimse yerinden kıpırdamasın.'],
      [N, 'Aramaya bir iki dakika var. Bu iki dakikayı nereye harcıyorsun?'],
      [N, 'Saniye Hanım vestiyerin camını indirip anahtarı göğsündeki zincire takıyor. Gözü bir an sende kalıyor.']],
      ipucu: 'Kuş bir şeyi saklıyor olabilir. Ama arama başlamadan sana kimin baktığını görmek de bir şeydir.',
      choices: [
        { t: 'Kafesin kapısını arala, yem kabının dibini parmağınla yokla.', to: 'a10', set: 'kafese_bakti', delil: 'kafes_tozu', if: 'cevdet_dost' },
        { t: 'Kafese uzan; Cevdet gagasını kapatsa da yem kabına bak.', to: 'a10', set: 'kafes_gagaladi', if: '!cevdet_dost' },
        { t: 'Rüstem’in yanına git ve ne yaptığını izle.', to: 'a10', set: 'rustem_sordu' },
        { t: 'Masanın başına dön, kesik ipin ucuna bir daha bak.', to: 'a10', set: 'masaya_dondu' }] },

    a10: { set: 'gazino', mood: 'gergin', on: ['sahin', 'kadir', 'rustem', 'leyla'], soru: 'Taneyi ne yapacaksın?', lines: [
      [N, 'Yem kabının dibinde kehribar kırıntıları ve bal rengi bir ipek parçası var. Cevdet parmağını hafifçe ısırıp bırakıyor; “sus” der gibi.', 'kafese_bakti'],
      [N, 'Cevdet gagasını kapatıp parmağını sertçe ısırıyor. Elini çekiyorsun; kabın içini göremedin.', 'kafes_gagaladi'],
      [N, 'Rüstem kapının yanında, elleri cebinde duruyor. Bir ara kafese doğru bakıp gözünü hemen kaçırıyor.', 'rustem_sordu'],
      [N, 'İpin ucu dümdüz kesilmiş. Bu kesiği bir çakı yapmaz, bir makas yapar.', 'masaya_dondu'],
      [N, 'O sırada kafesten bir ses geliyor. Cevdet tellerine tutunmuş, bir kadın sesiyle bağırıyor: “Sus kuzum, sus!”'],
      [N, 'Bu sözü daha önce hiç söylemediğini Nejat’ın yüzünden anlıyorsun. Karanlıkta biri birine fısıldamış, Cevdet de duymuş.'],
      ['sahin', 'Ceplerinizi boşaltın. Herkes. Önce masayı koruyan.'],
      [N, 'Saniye Hanım vestiyerdeki ceketleri sahiplerine dağıtıyor; on dört numarayı sırtına geçiriyorsun. Elini cebine sokunca parmakların küçük, pürüzsüz bir taneye değiyor: bal rengi bir kehribar.'],
      [N, 'Rüstem’in nane şekerini çiğneyişi duruyor. Senin yüzüne bakıyor, bekliyor.'],
      [N, 'Şahin Reis’in adamı sana doğru iki adım atıyor. Taneyi oraya sen koymadın.']],
      ipucu: 'Taneyi biri senin cebine koydu ve şimdi ne yapacağını izliyor. Göstermek de saklamak da bir cevap.',
      choices: [
        { t: 'Taneyi kendin masaya koy: “Bu benim cebimdeydi. Ben koymadım.”', to: 'a11', set: 'k1_tane_masaya', delil: 'cepteki_tane', guven: { sahin: +1 },
          buyuk: 'Taneyi herkesin önünde masaya koydun. Şahin Reis bunu unutmayacak.' },
        { t: 'Taneyi avucuna al, adam gelmeden yere, halının kenarına bırak.', to: 'a11', set: 'k1_tane_sakla', delil: 'cepteki_tane', guven: { kadir: +1 },
          buyuk: 'Taneyi sakladın. Bunu yalnızca sen, Leyla ve taneyi cebine koyan biliyor.' }] },

    a11: { set: 'gazino', mood: 'gergin', on: ['sahin', 'kadir', 'rustem', 'leyla'], son: true, lines: [
      [N, 'Kehribar tane beyaz örtünün üstünde bir kez dönüp duruyor. Salondaki herkes önce ona, sonra sana bakıyor.', 'k1_tane_masaya'],
      ['sahin', 'Birinin cebine tespih tanesi kendi kendine girmez. Ama kendi cebini kendi boşaltan adam da az görülür.', 'k1_tane_masaya'],
      [N, 'Şahin Reis’in adamı ceplerini çeviriyor, astarını yokluyor ve hiçbir şey bulamıyor. Halının kenarındaki taneyi kimse görmüyor.', 'k1_tane_sakla'],
      [N, 'Kimse görmüyor, yalnızca iki kişi hariç. Leyla bakışını yere indirip kaldırıyor. Rüstem ise boş cebine bakıp kaşlarını çatıyor.', 'k1_tane_sakla'],
      ['kadir', 'Benim adamımın cebinden bir şey çıkmaz Şahin. Bu gece de çıkmadı.', 'k1_tane_sakla'],
      ['sahin', 'Ezana dört saat var. Ya hırsızı getirirsin ya da hesap seninle kapanır.'],
      [N, 'Kadir Baba cevizlerini yeniden çevirmeye başlıyor. Rüstem bir nane şekeri daha açıyor, kâğıdını avucunda buruşturuyor.'],
      [N, 'Vestiyerin tezgâhında Saniye Hanım defterini açmış, kalemini kulağının arkasından alıyor. Sana bakıp bir sayfayı parmağıyla işaret ediyor, sonra defteri kapatıyor.']],
      gelecek: 'Ezana dört saat var. Tane senin cebinden çıktı ve onu oraya koyan kişi bu salonda.' }
  }
};
