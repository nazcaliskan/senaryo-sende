import { N } from '../_ortak.js';

// Telve Yalan Söylemez · Mini dizi · Bölüm 1: "Bakır Cezve"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Tohum: eski kısa hikâye (src/stories/fal.js). Yaş günü, bakır cezve, ilk dilek, Ece'nin seçmesi, matematik sınavı.
// Bitiş (son: true): büyünün beklenmedik yan etkisi. İlk dileğin bedeli olarak fincan oyuncunun ağzından
// "hayır" kelimesini almıştır; Kaan cezveyi ödünç istediğinde oyuncu "hayır" diyemez.
//
// YENİ MEKÂN GEREKİYOR: okul — sınıf, koridor, dolap sırası ve konferans salonu (sahne, perde, kulis).
//   Şimdilik okul bahçesi 'bahce', konferans salonu (sınav ve seçme) 'gazino' ile oynanıyor.
// YENİ KARAKTERLER: kaan (Kaan, yeni öğrenci), defne (Defne Aksoy, gösteri sorumlusu, ikiz fincanın sahibi) index.js'te;
//   hoca (Nurhan Hoca, matematik öğretmeni) bu bölümün cast'ında.
//
// Büyünün kuralları (dizi boyunca): 1) Fincana söylenen kelimesi kelimesine olur. 2) Bir fincan, bir dilek.
// 3) Telve kurumadan fincan ters çevrilirse dilek geri döner; bedel dönmez. 4) Her dilek, dileyenin ağzından
// o gün en çok kullandığı kelimeyi alır. 5) İki mineli fincan ikizdir: birine söylenen ötekinin telvesinde görünür;
// söylenen olur, yazılan gider. 6) Kurumuş bir dilek ancak iki fincan aynı cezveden doldurulup aynı anda
// ters çevrilince çözülür. (5 ve 6 sonraki bölümlerde açılır.)
//
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   bedeli_sordu / inanmadi / harfleri_gordu      cezveye ilk tepki
//   ece_biliyor / ece_bilmiyor                     Ece büyüyü biliyor mu
//   dilek_sinav / dilek_ses / dilek_dikkatli        ilk dilek
//   tasinma_acik / ters_cevirdi                    sınav dileğinden sonra
//   pencere / anne_ayar                            ses dileğinden sonra
//   kaan_flort / kaan_supheli / ece_tanisti        Kaan'la ilk karşılaşma
//   defne_soruldu / defneden_kacti / kuzen_ogrendi Defne'yle ilk karşılaşma
//   durust / hepsini_yazdi / kaana_not             sınav kâğıdı
//   duet / isaret / kaan_pesinde                   seçme
//   foto_sende / anneye_sadik                      Kaan'ın fotoğrafı
// Güven/ilişki: anne, ece, kaan, defne.

export const cast = {
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] }
};

// GÖREVLER VE MİNİ OYUNLAR: f1soguk soğuk açılış (akşamüstü çınarın altında, söylenemeyen kelime) -> a1
//   a2 -> f1ara Ece gelmeden anneannenin hediyesini incele (ara; oda plakası) -> a3
//   a6 -> f1mesaj gece Ece yazıyor (sohbet) -> a6b · a8b -> f1kaan sınavdan önce kapıda Kaan (uzun konuşma) -> f1kaan2 -> a9
//   a10 süreli karar (varsayılan: arka sıradan işaret). Yeni bayraklar (sonraki bölümler kullanmaz): f1_kaan_hayir / f1_kaan_tamam / f1_kaan_sir
export const bolum1 = {
  start: 'f1soguk',
  gorevler: [
    { id: 'f1_cezve', ad: 'Bakır cezvenin ilk günü', alt: 'On altı yaşındasın. Elinde bir cezve, bir fincan, bir dilek. Bir de anneannenin söylemediği bir bedel.',
      adimlar: [{ id: 'harf', ad: 'Cezvenin sırrına bak' }, { id: 'oda', ad: 'Hediyeyi incele' }, { id: 'dilek', ad: 'Dileğini kelimesi kelimesine kur' },
        { id: 'ece', ad: 'Gece Ece’yle yazış' }, { id: 'secme', ad: 'Seçmede Ece’nin yanında ol' }], gerek: 3,
      odul: { guven: { anne: +1 }, not: 'Anneannen sana daha çok güveniyor · ipucu: her dilek bir kelime alır. Bugün en çok hangisini söylediğine dikkat et.' } }],
  nodes: {
    f1soguk: { set: 'bahce', mood: 'gece', soguk: true, lines: [
      [N, 'Akşamüstü. Bir okul bahçesi, bir çınar, bir bank. Biri senden bir şey istiyor.'],
      [N, 'Cevap çok kolay. İki hece. Ağzını açıyorsun.'],
      [N, 'Kelime gelmiyor. Dilinin ucunda bile değil. Hiç olmamış gibi.'],
      [N, 'Yirmi saat önce on altı yaşına girdin. Ve anneannen sana bir cezve verdi.']],
      next: 'a1' },

    // Mini oyun (ara): Ece gelmeden anneannenin hediyesi.
    f1ara: { set: 'oda', mood: 'normal', lines: [
      [N, 'Ece merdivenleri hep yavaş çıkar: üç kat, iki dakika. Kese masada. Elini bu sefer çekmiyorsun.']],
      ipucu: 'Anneannen hiçbir şeyi anlatmaz, bırakır. Bıraktıklarına bak.',
      oyun: { tur: 'ara', soru: 'Anneannenin hediyesi sana ne anlatıyor?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'cezve', ad: 'Bakır cezve', t: 'Cezvenin içinde, dipte, ince bir telve halkası. Bu cezve en son çok uzun zaman önce kullanılmış. Ve hiç yıkanmamış.' },
          { yer: 'sehpa', ad: 'Sehpa', t: 'Sehpada kadife kese. İçinde mineli bir fincan, yanında fincan biçiminde boş bir yuva. İkinci fincan nerede?' },
          { yer: 'pencere', ad: 'Pencere', t: 'Camın buğusunda içeriden çizilmiş küçük bir fincan. Anneannen sabah buradaydı. Bir şey bekliyormuş gibi.' },
          { yer: 'pervaz', ad: 'Pencere pervazı', bos: true, t: 'Pervazda babandan bir kart. “Hafta sonu kutlarız.” Geçen yıl da öyle yazmıştı.' },
          { yer: 'perde', ad: 'Mor perde', bos: true, t: 'Perdenin arkasında matematik notların. Sınav yarın dokuzda. Notlar sana bakıyor, sen onlara bakmıyorsun.' },
          { yer: 'hali', ad: 'Yuvarlak halı', bos: true, t: 'Halıda bir saç tokası. Ece’nin. Her gelişinde bir tane bırakır, hiç geri almaz.' }],
        sonucMetni: { tamam: 'Yıkanmamış bir cezve, eksik bir fincan, camda bir çizim. Bu hediye yarım. Öbür yarısı bir yerde.', eksik: 'Kapı tıklıyor. İki kısa, bir uzun. Ece geldi.' } },
      choices: [
        { t: 'Hediyeyi inceledin.', to: 'a3', sonuc: 'tamam', adim: 'f1_cezve.oda' },
        { t: 'Keseye şöyle bir baktın.', to: 'a3' }] },

    // Mini oyun (sohbet): gece Ece yazıyor.
    f1mesaj: { set: 'oda', mood: 'gece', lines: [
      [N, 'Tam uyuyacakken telefon titriyor. Ece. Saat bir. Ece bu saatte ya ağlar ya şarkı söyler.']],
      ipucu: 'Ece yarın sahneye çıkacak ve korkuyor. Ne yazdığın, yarın sahnede onun yanında kimin duracağını değiştirir.',
      oyun: { tur: 'sohbet', kim: 'ece', soru: 'Gece Ece yazıyor.', akis: [
        ['ece', 'uyudun mu'],
        ['ece', 'yarın seçme var. nakaratın yüksek yerinde sesim çatlarsa ölürüm'],
        { secenek: [
          { t: 'Çatlamaz. Çatlarsa ben de çatlarım, düet olur.', y: 1, cevap: [['ece', 'hahaha'], ['ece', 'çatlak düet. gösterinin yıldızları']] },
          { t: 'Uyu Ece, sabah konuşuruz.', y: 0, cevap: [['ece', 'uyuyamıyorum ki'], ['ece', 'kafamda o nakarat dönüyor']] },
          { t: 'Çatlarsa ne olur ki?', y: -1, cevap: [['ece', 'ölürüm dedim ya'], ['ece', 'dinlemiyorsun beni']] }] },
        ['ece', 'taşındığımı nasıl bildin hala anlamadım. neyse. kimseye söyleme', 'tasinma_acik'],
        ['ece', 'bir şey söyleyecektim bugün. söyleyemedim. sonra', '!tasinma_acik'],
        ['ece', 'bir de şu bizim işaret. iki kısa bir uzun. yarın unutma'],
        { secenek: [
          { t: 'Unutmam. Arka sıradan yaparım.', y: 1, cevap: [['ece', 'tamam. o zaman korkmam'], ['ece', 'biraz korkarım ama']] },
          { t: 'Ben sahneye çıkarım yanına.', y: 1, cevap: [['ece', 'sen mi? sahneye mi?'], ['ece', 'tamam. delisin ama tamam']] },
          { t: 'Bakarız.', y: -1, cevap: [['ece', 'bakarız ne demek']] }] },
        ['ece', 'iyi geceler. on altı yaşındasın artık. yaşlandın'],
        { secenek: [
          { t: 'İyi geceler, çatlak ses.', y: 1, cevap: [['ece', 'iyi geceler, yaşlı']] },
          { t: 'İyi geceler.', y: 0 }] }],
      sonucMetni: { iyi: 'Ece son bir mesaj atıyor: bir kek resmi, üstünde tek mum. Sonra yeşil nokta sönüyor.', orta: 'Ece “görüldü” oluyor. Cevap gelmiyor.', kotu: 'Ece çevrimdışı. Telefonu yastığın altına sokuyorsun.' } },
      choices: [
        { t: 'Ece’yle yazıştın.', to: 'a6b', sonuc: 'iyi', adim: 'f1_cezve.ece' },
        { t: 'Telefonu yastığın altına koydun.', to: 'a6b' }] },

    // Uzun, karşılıklı konuşma: sınavdan önce kapıda Kaan.
    f1kaan: { set: 'bahce', mood: 'normal', on: ['kaan'], tepki: [
      { satir: 3, secenekler: [{ t: 'Merak ettim.', y: 1, cevap: 'Biliyordum. Herkes eder. Kimse sormaz.' }, { t: '(omuz silk)', y: 0 }, { t: 'Etmedim.', y: -1, ifade: 'saskin', cevap: 'Ettin. Gözün kulaklıkta.' }] },
      { satir: 9, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Belki iyi bir kelimedir.' }, { t: '(gülümse)', y: 0 }, { t: 'Saçma bu.', y: -1, cevap: 'Belki. Belki değil.' }] }],
      lines: [
      [N, 'Konferans salonunun kapısında kuyruk. Kaan duvara yaslanmış, tek kulaklığı takılı, bileğindeki boncuğu parmaklarının arasında çeviriyor.'],
      ['kaan', 'Matematikten korkuyor musun? Ben korkuyorum. Rakamlar bana hiç yalan söylemedi ama hep bir şey sakladı.'],
      [N, '“Sabah dokuzda felsefe mi yapıyoruz?” diyorsun.'],
      ['kaan', 'Felsefe öğleden sonra. Sabah sadece korku. Kulaklıkta ne var, merak ettin. Biliyorum.'],
      [N, 'Kulaklığı çıkarıp sana uzatıyor. İçinden eski bir radyo şarkısı geliyor. Anneannenin radyosundaki nakarat.'],
      ['kaan', 'Babaannemin. Her sabah açar. Bu şarkıyı bilen bir tek o kaldı sanıyordum.'],
      [N, 'Boncuk saat yönünde dönmeye başlıyor. Hızlı.'],
      ['kaan', 'Bir şey soracağım. Garip bir soru. Bugün en çok hangi kelimeyi söyledin?'],
      [N, '“Ne alaka?” diyorsun. Kaan gülümsüyor ama boncuk durmuyor.'],
      ['kaan', 'Hiç. Merak. Bazıları hep “tamam” der. Bazıları “hayır.” Ben “belki” derim. Belki.'],
      [N, 'Kapı açılıyor. Nurhan Hoca başını uzatıp kâğıtlarını sallıyor: “Konuşan sınava girmez.”'],
      ['kaan', 'Söyle hadi. Bir kelime. Kimse duymadan.']],
      ipucu: 'Kaan sıradan bir soru sormuyor. Kelimelerin bu hafta ne kadar değerli olduğunu belki o senden iyi biliyor.',
      choices: [
        { t: '“Hayır. Bugün herkese hayır dedim.”', to: 'f1kaan2', set: 'f1_kaan_hayir' },
        { t: '“Tamam. Ben hep tamam derim.”', to: 'f1kaan2', set: 'f1_kaan_tamam' },
        { t: '“Söylemem. Kelimelerim bende kalsın.”', to: 'f1kaan2', set: 'f1_kaan_sir', guven: { anne: +1 } }] },

    f1kaan2: { set: 'bahce', mood: 'normal', on: ['kaan'], lines: [
      [N, 'Kaan’ın boncuğu bir an duruyor. Sonra ters yöne dönmeye başlıyor.', 'f1_kaan_hayir'],
      ['kaan', 'Hayır mı? Hm. İyi kelime. Bu hafta onu cebinde sakla.', 'f1_kaan_hayir'],
      ['kaan', 'Tamam mı? Emin misin? Bence bugün başka bir kelimeyi çok söyledin. Neyse.', 'f1_kaan_tamam'],
      [N, 'Kaan defterini açacak gibi oluyor, sonra kapatıyor. Kapağında bir kahve lekesi.', 'f1_kaan_tamam'],
      ['kaan', 'Akıllısın. Babaannem de öyle der: kelimeni cebinde taşı, ağzında değil.', 'f1_kaan_sir'],
      [N, 'Kaan kulaklığını geri takıyor ve sana el sallayıp salona giriyor. Boncuğu durmuş.', 'f1_kaan_sir'],
      [N, 'Kuyruk ilerliyor. Kapıdan girerken Kaan’ın kulaklığından o nakaratın son notası taşıyor.']],
      next: 'a9' },

    a1: { set: 'oda', bolum: 'Bölüm 1 · Bakır Cezve', on: ['anne'], lines: [
      [N, 'Gece yarısını bir geçiyor ve resmen on altı yaşındasın. Kapının eşiğinde anneannen, elinde kadife bir kese. Bu saatte? Ne alaka?'],
      [N, 'Olay şu: yokuşun başındaki evde annen, anneannen ve sen yaşıyorsunuz. Anneannen mor hırkasıyla, gecelik topuzuyla, ışığı bile yakmadan odana girmiş.'],
      [N, 'Kesenin ağzı eski bir iple bağlı. Anneannen düğümü dişleriyle çözüyor. Yetmiş yaşında, valla takdire şayan.'],
      ['anne', 'İyi ki doğdun kuzum. Saat on ikiyi geçmeden veremezdim. Kural böyle.'],
      [N, 'Keseden kararmış, bir avuç kadar bakır bir cezve çıkıyor. Mutfaktaki cezvelere hiç benzemiyor. Onlar bu kadar gizemli bakmaz.'],
      [N, 'Cezve beklediğinden ağır ve ılık. Sanki biri az önce içinde kahve pişirmiş. Oysa evde herkes uyuyor.'],
      [N, 'Lamba ışığı bakırın üstünde kayarken içinde bir şey kıpırdıyor gibi. Gözünü kırpıyorsun. Boş. Boş tabii. Değil mi?'],
      ['anne', 'Bu cezve ailemizde yedi kuşaktır elden ele geçer. On altıncı yaş gününde. Bana da annem böyle, gece yarısı, kapının eşiğinde verdi.'],
      ['anne', 'İçinde pişen kahvenin falı çıkmaz kuzum. Falı gerçek olur.'],
      [N, 'Gülmek üzeresin, ama anneannen gülmüyor. Gözlüğünü hırkasının ucuyla siliyor. Bunu sadece ciddi bir şey diyeceği zaman yapar. Bu evde gözlük silmek alarm demek.'],
      ['anne', 'Üç şeyi aklına yaz. Bir fincan, bir dilek. Fincana ne söylersen kelimesi kelimesine o olur. Ne eksik ne fazla.'],
      ['anne', 'Bir de, beğenmezsen telve kurumadan fincanı ters çevir. Dilek geri döner. Telve kuruduysa iş işten geçmiştir.'],
      [N, 'Üç şey dedi ama iki şey saydı. Parmakları cezvenin sapında, dudakları üçüncüsü için aralanıyor ve öyle kalıyor.']],
      ipucu: 'Anneannen bir şeyi eksik bıraktı. Sorarsan cevabı bu gece değil, ileride işine yarar.',
      choices: [
        { t: 'Üçüncüsünü sor: “Bunun bir bedeli var, değil mi?”', to: 'a1b', set: 'bedeli_sordu', guven: { anne: +1 } },
        { t: 'Gül: “Anneanne, bu bir cezve. İçinde kahve pişiyor, o kadar.”', to: 'a1b', set: 'inanmadi', guven: { anne: -1 }, toast: 'Anneannen gözlüğünü geri taktı.' },
        { t: 'Hiçbir şey sorma, cezvenin sapını lambanın ışığına tut', to: 'a1b', set: 'harfleri_gordu', adim: 'f1_cezve.harf', delil: 'harfler' }] },

    a1b: { set: 'oda', on: ['anne'], lines: [
      [N, 'Anneannen bir süre sana bakıyor, sonra dizleri gıcırdayarak kapının pervazına yaslanıyor.', 'bedeli_sordu'],
      ['anne', 'Var. Her dilek bir şey alır. Ne aldığını kimse sana söylemez. Kendin bulursun.', 'bedeli_sordu'],
      ['anne', 'Benimkini sorma. Bu gece senin gecen, benim değil.', 'bedeli_sordu'],
      [N, 'Anneannen omuz silkiyor, kesenin ipini parmağına dolayıp çözüyor. Tartışmaya ip bile katılmak istiyor.', 'inanmadi'],
      ['anne', 'Ben de senin yaşında öyle demiştim. Annem tek kelime etmedi. Sabah olunca ben de ona tek kelime edemedim.', 'inanmadi'],
      [N, 'Sapın iç yüzünde, ışığın değdiği yerde iki harf parlıyor, bir S ve bir N. Aralarına küçücük bir kalp kazınmış ve kalbin tam ortasından derin bir çizik geçiyor.', 'harfleri_gordu'],
      [N, 'S, anneannenin adı: Saniye. N kim peki? Anneannen elini sapın üstüne koyuyor. Anneanne dilinde “bu konu kapanmıştır.”', 'harfleri_gordu'],
      [N, 'Cezveyi keseye geri koyuyor. Kesenin astarında iki yuva var: birinde yaldızlı küçük bir fincan, öteki boş.'],
      [N, 'Boş yuvanın kadifesi hâlâ fincan biçiminde çökük. Ama tozlu. Yani o fincan buradan yıllar önce çıkmış.'],
      ['anne', 'Uyu artık. Yarın kalabalık bir gün. On altı yaş her zaman kalabalıktır.'],
      [N, 'Kapıyı kapatırken bir an duraksıyor ve “Bir fincan, bir dilek” diye fısıldıyor. Sana değil. Sanki kendine, ya da çok eskiden birine.'],
      [N, 'Karanlıkta yatıyorsun, kese yastığının yanında. Aklındaki son şey o boş yuva: ikinci fincan nerede?']],
      next: 'a2' },

    a2: { set: 'oda', bolum: 'Akşam · Doğum günü', on: [], lines: [
      [N, 'Doğum gününün akşamı. Kese bütün gün masada durdu. Okuldan döndüğünden beri üç kere elini uzattın, üç kere çektin. Masayla soğuk savaştasınız.'],
      [N, 'Annen işten geç gelecek, baban telefonda “İyi ki doğdun, hafta sonu kutlarız” diyor. Anneannenin kapısının altından eski bir şarkının hep aynı nakaratı sızıyor.'],
      [N, 'Zil iki kısa bir uzun: Ece. En yakın arkadaşın. İlkokulda uydurduğunuz şifre, hâlâ aynı. Bankalar bile bu kadar sadık değil.'],
      [N, 'Bugün okulda kafan hep oradaydı. Biyoloji hocası iki soru sordu, iki kere boş baktın. Defterin kenarına bir fincan çizmişsin, silmedin.'],
      [N, 'Keseyi çekmeceye mi koysan, masada mı bıraksan? Masada bırakıyorsun. Kararı sen mi verdin kese mi, emin değilsin.']],
      next: 'f1ara' },

    a3: { set: 'oda', on: ['ece'], lines: [
      [N, 'Ece elinde tek mumlu bir kekle giriyor. Eli o kadar titriyor ki mumu ancak üçüncü denemede yakıyor. Doğum günü değil, itfaiye tatbikatı.'],
      ['ece', 'İyi ki doğdun! Dilek tut. Ama büyük tut, bu kek pahalıydı. Pastanenin en küçüğü ve en pahalısı. Bir felsefesi var herhalde.'],
      [N, 'Mumu üflüyorsun ve duman kıvrılarak tavana gidiyor. Gözün masadaki keseye kayıyor. Ece bunu görmüyor, çünkü o kendi ellerine bakıyor.'],
      ['ece', 'Yarın seçme var. Gösteri solosu için. Defne de giriyor. Defne Aksoy. Hani şu her şeyi kazanan, saçına kurdele takan, teneffüste termosundan çay içen.'],
      ['ece', 'Bugün koridorda prova yaptım. Nakarattaki yüksek yerde sesim çatladı. Defne duydu. Gülmedi bile. Gülse daha iyiydi.'],
      [N, 'Ece kekin kremasını parmağıyla alıyor ama yemiyor, parmağını havada tutuyor. Bir şey daha söyleyecek. Ağzını açıyor, kapatıyor ve sonunda kremayı yalayıp cümleyi yutuyor.'],
      [N, 'Bir de senin sabah dokuzda matematik sınavın var: türev. Tek satır çalışmadın. Defter çantanın dibinde, o da senden umudu kesmiş.'],
      ['ece', 'Bu arada, yeni bir çocuk geldi. Kaan. Bizim şubeye. Teneffüste beni durdurdu, senin adını sordu. Adını ve doğum gününü.'],
      ['ece', 'Ben de söyledim tabii. Sonra düşündüm, neden sordu ki? Sonra düşünmeyi bıraktım çünkü gözleri çok güzeldi. Bu bir savunma değil, bir tespit.'],
      [N, 'Kaan. Kimse tanımıyor ama o senin adını ve doğum gününü biliyor. Bu ya çok romantik ya çok korkunç. Ece’nin kaşları tam ortada bir yerde.'],
      [N, 'Gülüyorsun, Ece de gülüyor, ama gülüşü yarıda kalıyor. Bakışı keseye, kadifenin ağzından görünen bakır sapa takılıyor.'],
      [N, 'Ece’nin telefonu çantasında iki kez titriyor, bakmıyor. Üçüncüsünde ekrana bir göz atıp ters çeviriyor. Bir an “Annem” yazısını ve altında bir ev ilanının küçük resmini görüyorsun.'],
      ['ece', 'O ne? Anneannenin kokusu var onda. Lavanta ile kahve.']],
      ipucu: 'Ece’ye anlatırsan bir sırrı ikiye bölersin. Saklarsan, Ece’yi de kendi sırrıyla baş başa bırakırsın.',
      choices: [
        { t: 'Keseyi aç, her şeyi anlat: “Ece, inanmayacaksın.”', to: 'a4', set: 'ece_biliyor', guven: { ece: +1 }, toast: 'Ece kekini bıraktı.' },
        { t: 'Geçiştir: “Anneannemden eski bir cezve. Antika merakı, bilirsin.”', to: 'a4', set: 'ece_bilmiyor', guven: { ece: -1 } }] },

    a4: { set: 'oda', mood: 'sihir', on: ['ece?ece_biliyor'], lines: [
      [N, 'Ece cezveyi iki eliyle tutup kulağına götürüyor, deniz kabuğunu dinler gibi. Sonra sana bakıp fısıldıyor: “Hadi dene. Ben şahidim.” Her büyük hatanın bir şahidi olmalı.', 'ece_biliyor'],
      [N, 'Ece lavaboya gidiyor. Su sesinin arasından hep aynı yüksek yerde kırılan bir şarkının mırıltısı geliyor. Mutfakta yalnızsın. Cezve ocakta, fincan tezgâhta bekliyor.', 'ece_bilmiyor'],
      [N, 'Bir kaşık kahve, bir kaşık şeker, bir fincan su. Cezve ısındıkça bakırın kokusu değişiyor. Eski bir kitabın, yağmurdan sonraki toprağın kokusuna dönüyor.'],
      [N, 'Köpük kabarıyor, tam taşacakken duruyor, sanki biri onu tutuyor. Hayatında ilk kez taşmayan bir kahve pişirdin ve bunun senin becerinle hiç ilgisi yok.'],
      [N, 'Fincanın yaldızlı kenarında küçük bir ışık bir tur atıp duruyor. Sipariş bekleyen garson gibi.'],
      [N, 'Aklında iki şey var: sabah dokuzdaki sınav ve Ece’nin titreyen elleri, havada kalan kreması, yarım kalan cümlesi.'],
      [N, 'Anneannenin sesi kulağında, kelimesi kelimesine, ne eksik ne fazla. Fincanın üstüne eğiliyorsun ve buhar yüzüne değiyor. Sıcak, tatlı, biraz da yanık.']],
      ipucu: 'Fincan her şeyi kelimesi kelimesine alır. Ne kadar geniş dilersen, o kadar geniş olur.',
      choices: [
        { t: 'Fincana fısılda: “Yarınki sınavın bütün cevaplarını bileyim”', to: 'a5s', set: 'dilek_sinav' },
        { t: 'Fincana fısılda: “Ece’nin sesi dünyanın en güzel sesi olsun”', to: 'a5h', set: 'dilek_ses', guven: { ece: +1 } },
        { t: 'Kelimeleri tart: “Yarın dokuzdaki sınavda, kendi kâğıdımdaki soruların cevabını bileyim. Başka hiçbir şeyi değil.”', to: 'a5d', set: 'dilek_dikkatli', adim: 'f1_cezve.dilek', guven: { anne: +1 } }] },

    a5s: { set: 'oda', mood: 'sihir', on: ['ece'], lines: [
      [N, 'Fincan ısınıyor ve kafanın içinde bir kapı açılıyor. İçeri cevaplar doluşuyor. Ama yalnızca matematik değil, bütün cevaplar.'],
      [N, 'Türevin kuralları sıraya diziliyor. Arkasından komşunun internet şifresi, kedinin neden üç kere döndüğü, anneannenin bu gece neden uyuyamayacağı. Beynin arama motoru oldu ve kapatma tuşu yok.'],
      [N, 'Sonra sormadığın bir cevap daha geliyor: yeni çocuk Kaan’ın senin adını neden sorduğu. Cevap tek kelime: cezve.'],
      ['ece', 'Niye öyle bakıyorsun? Yüzümde krema mı var?'],
      [N, 'Ece’ye bakıyorsun ve onun cevabı da geliyor: gösteriden sonra ailesiyle İzmir’e taşınacak. Bavullar çoktan dolabın üstünde ve sana söylemeye cesaret edemiyor.'],
      [N, 'Ece’nin her sabah okul yolunda aldığı simit, her teneffüs ikiye bölüp büyüğünü sana verdiği tost, her pazar aynı saatte çalan zil. Hepsinin bir son kullanma tarihi varmış ve sen bilmiyormuşsun.'],
      [N, 'Bu bilgi avucunda sıcak bir taş gibi duruyor. Bırakırsan düşecek, tutarsan yakacak. Telve hâlâ ıslak ve fincan hâlâ ters çevrilebilir.']],
      ipucu: 'Bilmek ile söylemek aynı şey değil. Hangisini seçersen seç, Ece yarın bir şeyi hatırlayacak.',
      choices: [
        { t: 'Bildiğini söyle: “Taşınıyorsun, değil mi?”', to: 'a6', set: 'tasinma_acik', guven: { ece: +1 }, toast: 'Ece önce dondu. Sonra sana sarıldı.' },
        { t: 'Fincanı ters çevir, büyüyü geri al', to: 'a6', set: 'ters_cevirdi', guven: { anne: +1 } }] },

    a5h: { set: 'oda', mood: 'sihir', on: ['ece'], lines: [
      [N, 'Fincan ısınıyor ve Ece hapşırıyor. Ağzından havada asılı duran, parlak, sarı bir nota çıkıyor, gerçek bir la. Dünyanın en müzikal hapşırığı bu.'],
      ['ece', 'Bu... Bu benden mi çıktı?'],
      [N, 'Ece konuştukça oda notalarla doluyor, her hece başka bir renk. Abajurun etrafında küçük sekizlikler dönüyor, perdeye çarpıp çan gibi çınlıyor.'],
      [N, 'Ece gülüyor ve gülüşü bir akor oluyor. Camlar titriyor, alt kattaki komşunun köpeği tam aynı tonda uluyor. Mahallenin yeni korosu kuruldu, solistini de sen seçtin.'],
      ['ece', 'Dur, bir şey söyleyeceğim. Ciddi bir şey. Gösteriden sonra biz...'],
      [N, 'Cümlesi bir triller dizisine dönüşüyor ve anlamı yolda kayboluyor. Ece ağzını eliyle kapatıyor. Gözleri dolu.'],
      [N, 'Ece bir kez daha deniyor ve bu sefer yalnızca adını söylüyor, {ad}. Adın havada kocaman, altın bir harf gibi dönüyor, sonra yavaşça yere iniyor. Kimse adını daha önce böyle söylememişti.'],
      [N, 'Pencerenin kolu kendi kendine titriyor. Notalar dışarı çıkmak istiyor. Kelimesi kelimesine, dünyanın en güzel sesi, ve dünya onu duymak istiyor.']],
      ipucu: 'Pencereyi açarsan bu ses mahallenin olur. Anneanneni çağırırsan ayarı ona bırakırsın.',
      choices: [
        { t: 'Pencereyi aç, bütün mahalle duysun', to: 'a5p', set: 'pencere', guven: { ece: +1 }, toast: 'Mahalle bu gece uyumayacak.' },
        { t: 'Anneanneni çağır, büyüyü ayarlamasını iste', to: 'a5a', set: 'anne_ayar', guven: { anne: +1 } }] },

    a5p: { set: 'sokak', mood: 'sihir', on: ['ece'], lines: [
      [N, 'Pencereyi açıyorsun ve notalar bir sürü serçe gibi dışarı fırlıyor. Sokak lambalarının etrafında dönüp balkonlara konuyorlar.'],
      [N, 'Karşı apartmanda bir ışık yanıyor, sonra bir tane daha. Bakkal kepengi yarıya kadar indirmişken donup kalıyor, çöp kamyonunun şoförü motoru susturuyor. Bütün mahalle aynı anda kulak kesiliyor.'],
      [N, 'Ece pencereye çıkıp yalnızca “Merhaba” diyor ve sokak bir koro gibi, aynı tonda, aynı uzunlukta “Merhaba” diye cevap veriyor.'],
      [N, 'Ece’nin yüzü ışıyor, sonra ışık bir anda sönüyor ve elini yine ağzına götürüyor. Pencereyi kapatıyorsun. Sokak bir süre daha mırıldanıp yavaş yavaş susuyor.'],
      [N, 'Telefonun titriyor: mahallenin mesaj grubu ayakta. Biri “Bu ses nereden geliyor?” diye yazıyor, biri “Ağladım, neden ağladım bilmiyorum”, biri de kırk kez arka arkaya bir nota resmi atıyor.'],
      [N, 'Ece telefona bakıp gülüyor, gülüşü yine akor oluyor, köpek yine uluyor. İkiniz yere yığılıp gülüyorsunuz. Sessiz gülmeye çalışıyorsunuz, hiç beceremiyorsunuz.'],
      [N, 'Fincandaki telve kuruyor. Kenarlarından çatlıyor, ortası parlak bir kabuk bağlıyor. Artık geri dönüş yok.']],
      next: 'a6' },

    a5a: { set: 'oda', mood: 'sihir', on: ['anne', 'ece'], lines: [
      [N, 'Anneannen terlikleriyle içeri girip havada asılı bir notayı iki parmağıyla tutuyor ve mum söndürür gibi sıkıyor. Nota cız diye sönüyor. Bu kadın belli ki bunu ilk kez yapmıyor.'],
      ['anne', 'Kuzum. Ben sana kelimesi kelimesine dedim. Dünyanın en güzel sesi dünyanın en yüksek sesi gibi davranır. Dünya duymak ister.'],
      [N, 'Anneannen fincanın üstüne bir tabak kapatıp tabağın üstüne bir çay kaşığı koyuyor. Kaşık bir süre titriyor, sonra uslu uslu duruyor.'],
      ['anne', 'Dileği ben değiştiremem, sahibi değilim artık. Ama kapağını kapatabilirim. Bu ses yalnızca şarkı söylerken çıksın. Konuşurken değil.'],
      ['ece', 'Teşekkür ederim teyze. Ben... ben az önce bir şey söyleyecektim.'],
      [N, 'Ece konuşuyor ve sesi yine kendi sesi. Hafif kısık, biraz titrek, alışık olduğun ses. Anneannen ikinize birden bakıyor, bir şeyi tartar gibi.'],
      ['anne', 'Bazı şeyler fincansız söylenir kızım. En zoru da onlardır.'],
      [N, 'Ece’nin yüzü kızarıyor. Bir şey söyleyecek gibi oluyor, sonra kekini alıp mutfağa kaçıyor. Anneannen arkasından bakıp gözlüğünü siliyor. Yine o alarm.'],
      [N, 'Sana bir şey diyecek, vazgeçiyor. Tabağı parmağıyla düzeltiyor. “Bu fincanın bir ikizi vardı. Neyse. Yat artık.” Terlikleri koridorda bir an durup uzaklaşıyor.']],
      next: 'a6' },

    a5d: { set: 'oda', mood: 'sihir', on: ['ece?ece_biliyor'], lines: [
      [N, 'Fincan ısınıyor ve kafanın içinde tam on iki cevap beliriyor. Ne bir eksik ne bir fazla, sırayla dizilmiş, numaralı, tertemiz.'],
      [N, 'Ece Defne’yi, seçmeyi, yüksek notayı soruyor ve cevabını bilmiyorsun. Bir şeyi bilmemek garip bir şekilde rahatlatıcı geliyor.'],
      [N, 'Fincanın dibine bakıyorsun. Telve kendi kendine bir şekil alıyor. Önce bir fincan, yanında ters dönmüş ikinci bir fincan ve arkalarında şapkalı bir çocuk profili.'],
      [N, 'Dilinin ucunda tuhaf bir karıncalanma var, sanki bir kelime ağzından çıkmak üzereymiş de vazgeçmiş. Su içiyorsun ama geçmiyor.'],
      [N, 'Ece seni izliyor: “Ne oldu? Bir şey oldu mu? Bir şey olmadı mı?” Omuz silkiyorsun. On iki cevap, on iki temiz rakam ve gösterilecek hiçbir şey yok. Belki de en iyisi bu.'],
      [N, 'Telve kuruyor, kenarları çatlıyor. Bir fincan, bir dilek. Anneannenin üçüncü kuralını hâlâ bilmiyorsun ve fincan seni beklemiyor.']],
      next: 'a6' },

    a6: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Ece gidiyor. Kapıda iki kez geri dönüp iki kez bir şey söylemekten vazgeçiyor. Merdiven ışığı söndüğünde basamaklarda hâlâ ayak sesi var.'],
      [N, 'Ece taşınıyor. Bütün gece konuştunuz: İzmir’de bir ev, deniz gören bir oda, yeni bir okul. Kapıdan çıkarken “Kimseye söyleme” dedi. Kime söyleyecektin ki, kediye mi?', 'tasinma_acik'],
      [N, 'Fincanı ters çevirdiğin an cevaplar kafandan su gibi akıp gitti. Türev, şifre, kedi, hepsi. Geriye yalnızca bir his kaldı, Ece’nin bir derdi var, bir de tek bir kelime: cezve.', 'ters_cevirdi'],
      [N, 'Sokak hâlâ susmuyor. Bir balkonda biri sabaha karşı tek başına aynı nakaratı mırıldanıyor. Ece’nin nakaratını.', 'pencere'],
      [N, 'Tabağın altındaki fincan bütün gece bir kovanın içindeki arı gibi hafifçe uğulduyor. Anneannen odasına giderken tabağın üstüne bir kaşık daha koydu. Ağırlık her zaman işe yarar.', 'anne_ayar'],
      [N, 'Ece’nin bilmediği bir şeyi taşıyorsun artık, ya da Ece’nin sana söylemediği bir şeyi bilmiyorsun. İkisi de aynı ağırlıkta. Yastığın altına koyup uyumaya çalışıyorsun.', 'ece_bilmiyor'],
      [N, 'Ece kapıdan çıkarken cezveye son bir kez bakıp “Bunu kimseye gösterme. Ben bile unutacağım. Söz” dedi. Unutmayacağını ikiniz de biliyorsunuz.', 'ece_biliyor'],
      [N, 'Fincanı yıkamadan önce telveye bakıyorsun. Tortunun içinde şekiller var: bir taç, bir otobüs, kulpu kırık bir fincan.'],
      [N, 'Uzun bakınca şekiller kıpırdıyor. Taç bir an nota, otobüs bir an kapı oluyor. Gözünü kırpınca yerlerine dönüyorlar. Fal bakmayı bilmiyorsun, ama bu fal bilmeyenle de konuşuyor.'],
      [N, 'Ve kenarda minicik iki harf duruyor: biri senin adının baş harfi, öteki tanımadığın bir K.'],
      [N, 'Annen kapıyı aralıyor: “Uyumadın mı hâlâ? Sabah sınavın yok mu?” Cevap vermek için ağzını açıyorsun ama boğazına bir şey takılıyor ve öksürüyorsun. Annen kapıyı kapatıyor.'],
      [N, 'Ne diyecektin? Hatırlamıyorsun. Işığı söndürüyorsun. Tavanda sokak lambasının yansıması bir fincan ağzı gibi yuvarlak, bekliyor.']],
      next: 'f1mesaj' },

    a6b: { set: 'oda', bolum: 'Sabah · Kahvaltı', on: ['anne'], lines: [
      [N, 'Sabah yedi, çaydanlık fokurduyor. Anneannen zeytin yiyip çekirdekleri tabağın kenarına diziyor. Hep dokuz tane. Neden dokuz, hiç söylemedi.'],
      [N, 'Annen bir eli ceketinin kolunda, öteki kapı kolunda koşarak çıkıyor ve merdivenden “Kahvaltını yap” diye bağırıyor. Kapı çarpıyor ve mutfakta yalnızca ikiniz kalıyorsunuz.'],
      ['anne', 'Gece mutfakta ışık yanıyordu. Bakır kokusu hâlâ perdede.'],
      [N, 'Cevap vermiyorsun, anneannen de bir şey sormuyor. Çayını tabağa döküp eski usul üflüyor ve gözü bir an tezgâhta cezvenin durduğu yere kayıyor.'],
      ['anne', 'Bedelini sordun ya dün gece. Söylemedim. Kusura bakma. Bazı şeyleri insanın ağzı söylemiyor.', 'bedeli_sordu'],
      ['anne', 'Dün gece güldün ya. İyi ki güldün. Ben de gülmüştüm. Bu sabah sen de gülmüyorsun, bak.', 'inanmadi'],
      ['anne', 'Saptaki harflere baktın, gördüm. Bakma deme hakkım yok. Ama bugün sorma. Bugün okulun var.', 'harfleri_gordu'],
      [N, 'Anneannen hiçbir zaman özür dilemez. Hep “kusura bakma” der, hep “öyle oldu” der. Bunu ilk kez fark ediyorsun ve neden şimdi fark ettiğini bilmiyorsun.'],
      [N, 'Radyoda dünkü şarkı çalıyor, yine aynı nakarat. Anneannen sesi biraz açıp kapatıyor, sonra yine açıyor. Şarkının sözlerinde bir okul, bir sahne ve bir veda var.'],
      [N, 'Zeytin çekirdeklerinden birini parmağıyla itiyor ve sekiz kalıyor. Sonra geri koyuyor: dokuz.'],
      ['anne', 'Bir şey diyeceğim kuzum. Okulda biri sana cezveyi sorarsa, kim olursa olsun, ona tatlı bir yüz göster ama kesenin ağzını açma.'],
      [N, 'Ağzındaki lokma birden kuruyor ve “Kim sorabilir ki?” diyorsun. Anneannen çay bardağını tabağına koyarken bardak tabağa değmeden bir an havada kalıyor.'],
      ['anne', 'Kimse. Kimse sormaz. Ben yaşlıyım, kuruntu yapıyorum. Hadi, geç kalma.'],
      [N, 'Kapıdan çıkarken dönüp bakıyorsun. Anneannen pencereden yokuşun sonuna, yeşil kapılı evin olduğu yere bakıyor. Elindeki çay bardağının buharı çoktan bitmiş.']],
      next: 'a7' },

    a7: { set: 'sokak', bolum: 'Sabah · Okul yolu', on: ['ece', 'kaan'], lines: [
      [N, 'Sabah serin ve simitçinin camı buğulu. Ece seni sokağın köşesinde, eczanenin önünde, atkısını burnuna kadar çekmiş bekliyor.'],
      [N, 'Ece’nin gözleri şiş ve ilk cümlesi “Kimseye söylemedin, değil mi?” oluyor. Başını sallıyorsun. Koluna giriyor, bu sabah her zamankinden sıkı.', 'tasinma_acik'],
      [N, 'Ece ağzını açmamaya çalışıyor ama açınca ilk heceden bir nota sızıp kaldırımda tıngırdıyor. Karşıdan gelen bir teyze durup sesin geldiği yer sanarak çantasını karıştırıyor.', 'pencere'],
      [N, 'Ece’nin sesi sıradan, ama yokuşta bir an farkında olmadan mırıldanınca havaya ince, altın bir nota yükseliyor. Hemen susuyor. Kimse görmedi, sen gördün.', 'anne_ayar'],
      [N, 'Ece dünkü cezveyi soruyor, sesi alçak, gözleri parlak: “Ne diledin? Söyle. Yoksa sınav mı? Kopya mı bu?” Ona tam cevap vermiyorsun, bilmediğin için değil.', 'ece_biliyor'],
      [N, 'Bakkalın duvarına kulağında tek kulaklık, elinde kapağı kahve lekeli bir defterle bir çocuk yaslanmış. Bileğinde kahverengi bir ipe dizilmiş tek bir mavi boncuk var.'],
      [N, 'Saçı alnına düşmüş, ceketinin yakası bir tarafta içe kıvrılmış. Bu sabah aynaya bakmadan çıktığı belli. Bunu fark etmen hoşuna gitmiyor, ama fark etmeye devam ediyorsun.'],
      [N, 'Sizi görünce doğrulup kulaklığı cebine koyuyor. Bir şarkı mırıldanıyormuş, siz yaklaşınca yarıda kesiyor.'],
      ['kaan', 'Günaydın. Sen {ad} olmalısın. İyi ki doğdun. Bir gün geç oldu, kusura bakma.'],
      ['ece', 'Bu Kaan. Hani dün söylediğim. Gözler. Tespit.'],
      [N, 'Ece bunu fısıldadığını sanıyor ama fısıldamıyor, mahalle duyacak kadar yüksek söylüyor. Kaan gülümsemesini dudağını ısırarak saklamaya çalışıyor ve hiç başaramıyor.'],
      ['kaan', 'Aynı yoldan gidiyoruz sanırım. Ben buraya yeni taşındım. Babaannemin yanına. Şu yokuşun sonundaki yeşil kapılı ev.'],
      [N, 'Yeşil kapılı evi biliyorsun, bütün mahalle bilir. Bahçesinden hiç çıkmayan, perdesi hiç açılmayan yaşlı bir kadın yaşar orada.'],
      [N, 'Ece dirseğiyle seni dürtüyor ve yüzünde koca bir “ben demiştim” var. Neyi demişti, onu bilmiyorsun, ama kesinlikle bir şeyi demişti ve haklıydı.'],
      [N, 'Kaan defterini koltuğunun altına sıkıştırırken bakışı bir an çantana, kesenin durduğu yere kayıyor, sonra yeniden yüzüne dönüyor.']],
      ipucu: 'Kaan’la ilk adımın, ona nasıl bakacağını belirler. Ne kadar yaklaşırsan, o kadar az soru sorarsın.',
      choices: [
        { t: 'Flört et: “Doğum günümü ezberlemişsin. Korkmalı mıyım, sevinmeli mi?”', to: 'a7b', set: 'kaan_flort', guven: { kaan: +1 } },
        { t: 'Şüphelen: “Adımı ve doğum günümü neden sordun?”', to: 'a7b', set: 'kaan_supheli', guven: { anne: +1 } },
        { t: 'Ece’yi öne çıkar: “Bu Ece. Bugün gösteri solosu için seçmeye giriyor.”', to: 'a7b', set: 'ece_tanisti', guven: { ece: +1 } }] },

    a7b: { set: 'sokak', on: ['ece', 'kaan'], lines: [
      ['kaan', 'Sevinmeli. Bence. Ama ben taraflıyım.', 'kaan_flort'],
      [N, 'Kaan yanında yürümeye başlıyor, kolları neredeyse koluna değiyor. Ece arkanızda kalıyor ve sen bunu fark etmemiş gibi yapıyorsun. Ece ise fark etmemiş gibi yapmıyor, hem de hiç.', 'kaan_flort'],
      ['kaan', 'Neden sordum? Güzel soru. Sen neden cevap aradın?', 'kaan_supheli'],
      [N, 'Sorulara soruyla cevap veriyor. Gözlerini kaçırmıyor, ama bileğindeki boncuğu parmağıyla durmadan, saat yönünde çeviriyor.', 'kaan_supheli'],
      ['kaan', 'Sınıfta herkesin adını öğreniyorum. Sırayla. Senin sıran gelmişti. Bu kadar.', 'kaan_supheli'],
      [N, 'Yalan söylüyor. Nereden bildiğini bilmiyorsun ama biliyorsun. Bir de şunu biliyorsun: hiç iyi yalan söyleyemiyor.', 'kaan_supheli'],
      ['kaan', 'Solo mu? Ne söyleyeceksin?', 'ece_tanisti'],
      [N, 'Ece’nin yanakları al al oluyor ve şarkının adını söylüyor. Kaan nakaratı mırıldanıyor ve tam Ece’nin sesinin çatladığı yerde o da duruyor, gülüyor: “Orası zor.” Ece ona ilk kez doğrudan bakıyor.', 'ece_tanisti'],
      [N, 'Yokuşu birlikte çıkıyorsunuz ve Kaan her vitrinin önünde bir an yavaşlıyor. Camlara değil, camlardaki yansımalara bakıyor, arkasından birinin gelip gelmediğini kontrol eder gibi.'],
      [N, 'Eczanenin camında eski, sıradan bir porselen fincan var. Kaan duruyor, bir süre bakıyor, sonra kendi kendine başını sallayıp yürüyor.'],
      [N, 'Kaan bir ara dönüp “Kahveyi nasıl içersin?” diye soruyor. “Orta” diyorsun. “Ben sade. Anlaşamayacağız demek” diyor, ama sesi bunun tam tersini söylüyor.'],
      [N, 'Okulun demir kapısına geldiğinizde Kaan bir adım geride kalıp defterini açıyor, bir şey yazıp kapatıyor.'],
      ['kaan', 'Teneffüste görüşürüz. Bu arada bir şey sorabilir miyim? Anneannen, kahveyi hâlâ bakır cezvede mi pişiriyor?'],
      [N, 'Sen cevap veremeden okul zili çalıyor ve Kaan merdivenlerde kalabalığa karışıyor. Ece kolunu çekiştiriyor: “Bu çocuk anneanneni nereden tanıyor?”']],
      next: 'a8' },

    a8: { set: 'bahce', bolum: 'Okul bahçesi · Sınavdan önce', on: ['defne', 'ece'], lines: [
      [N, 'Okul bahçesindeki çınarın altında, bankta Defne Aksoy oturuyor. Saçında bordo bir kurdele, kucağında bir termos. Herkes ona bakıyor, o kimseye bakmıyor. Bu bir yetenek ve Defne bunu çok iyi biliyor.'],
      [N, 'Termostan çay değil kahve dolduruyor ve kahveyi bir karton bardağa değil, kenarı yaldızlı, mineli küçük bir fincana koyuyor.'],
      [N, 'Fincanı tanıyorsun. Desenini, kulpunun kıvrımını, yaldızın aşındığı yeri. Kesendeki fincanın ikizi bu, kadifedeki boş yuvanın şekli.'],
      [N, 'Defne fincanı dudağına götürmeden önce içine bakıyor, sonra başını kaldırıp doğrudan sana bakıyor. Bütün bahçede yalnızca sana.'],
      ['defne', 'Günaydın. İyi ki doğdun, bu arada. Dün gece çok güzel bir dilek tuttun.'],
      [N, 'Ece donup kalıyor, sen de. Defne fincanı tabağına bırakıyor ve o küçük tıkırtı bahçenin bütün gürültüsünü bastırıyor.'],
      ['defne', 'Kelimesi kelimesine, değil mi? Ben de öyle duydum. Babaannem hep öyle derdi.'],
      ['ece', 'Sen neden bahsediyorsun?'],
      ['defne', 'Seçmeden, Ece. Seçmeden bahsediyorum. Bol şans. Gerçekten.'],
      [N, 'Defne gülümsemiyor ama kızgın da değil. Yüzünde bir satranç oyuncusunun ifadesi var: hamlesini yapmış, sıra sende ve ne yapacağını aşağı yukarı biliyor.'],
      [N, 'Defne termosunu kapatıp fincanını bir mendile sarıyor ve çantasına koyuyor. Çok dikkatli, çok yavaş, bir yara sarar gibi.'],
      [N, 'Yaldızın aşındığı yer bile aynı: kulpun dibinde, başparmağın her gün değdiği yerde. Senin fincanında o başparmak anneannenin. Defne’ninkinde kimin?'],
      [N, 'Bahçenin öteki ucunda Kaan duruyor ve Defne’ye bakıyor, Defne de ona. Aralarından geçen bakış iki yabancının bakışı değil.']],
      ipucu: 'Defne bir şey biliyor. Ona doğrudan sorarsan bir kapı açılır. Kaçarsan Ece’yle kalırsın.',
      choices: [
        { t: 'Fincanını sor: “Güzel fincan. Nereden aldın?”', to: 'a8b', set: 'defne_soruldu', guven: { defne: +1 }, delil: 'ikiz_fincan' },
        { t: 'Ece’nin koluna gir, Defne’yi duymamış gibi yürü', to: 'a8b', set: 'defneden_kacti', guven: { ece: +1 } },
        { t: 'Kaan’ın yanına git: “Bu kızı tanıyor musun?”', to: 'a8b', set: 'kuzen_ogrendi', guven: { kaan: -1 } }] },

    a8b: { set: 'bahce', on: ['defne?defne_soruldu', 'kaan?kuzen_ogrendi', 'ece'], lines: [
      ['defne', 'Babaannemden. O da kendi arkadaşından almış, çok eskiden. Arkadaşı ona bir şey borçluymuş. Hâlâ borçlu.', 'defne_soruldu'],
      ['defne', 'Seninki de anneannenden, değil mi? İkisi aynı fırından çıkmış. Biri ne duyarsa öteki de duyar.', 'defne_soruldu'],
      [N, 'Defne ayağa kalkıp yanından geçerken omzuna toz silker gibi dokunuyor. Üstünde kahve ve kalem silgisi kokusu var.', 'defne_soruldu'],
      [N, 'Ece’yle merdivenleri koşarak çıkıyorsunuz. Ece soluk soluğa “O kız deli” diyor, sonra “Ama nereden biliyor?”, sonra hiçbir şey demiyor. Kolu hâlâ kolunda.', 'defneden_kacti'],
      [N, 'Merdivenin başında dönüp bakıyorsun. Defne bankta, fincanı yeniden çıkarmış. İçine bir şey mi fısıldıyor yoksa sadece üflüyor mu, buradan görünmüyor.', 'defneden_kacti'],
      ['kaan', 'Defne mi? Tanıyorum. Kuzenim. Babalarımız kardeş.', 'kuzen_ogrendi'],
      ['kaan', 'Ona bakma. Yani bak, ama dikkatli bak. Bizim ailede herkes bir şeyler bilir. Defne biraz fazlasını.', 'kuzen_ogrendi'],
      [N, 'Kaan kuzenini anlatırken bir kez bile gülümsemiyor. Boncuğu çevirmeyi bırakmış, elini cebine sokup orada tutuyor.', 'kuzen_ogrendi'],
      [N, 'Defne’nin kalktığı yerde, bankın altında kahve lekeli, buruşturulmuş bir peçete duruyor. Lekenin şekli bir fincan ağzı gibi yuvarlak ve ortasında bir harf var: senin adının baş harfi.'],
      [N, 'Zil ikinci kez çalıyor: matematik, konferans salonunda, bütün şubeler birlikte. Nurhan Hoca sınavlarını hep orada yaptırır, “Kimse kimsenin kâğıdını göremesin diye.”']],
      next: 'f1kaan' },

    a9: { set: 'gazino', bolum: 'Konferans salonu · Matematik', mood: 'gergin', on: ['hoca', 'kaan'], lines: [
      [N, 'Konferans salonunda sahnenin kırmızı perdesi kapalı ve önüne aralarında boşluk bırakılmış sıralar dizilmiş. Tavandaki lambalardan biri cızırdıyor, sanki o da sınava girmiş ve heyecanlı.'],
      [N, 'Öğrenciler sıralara dağılıyor. Biri son dakika formül tekrar ederken dudakları kıpırdıyor, biri kalemlerini boy sırasına diziyor. Ece başka şubede, kapıdan geçerken sana iki parmağını çapraz yapıyor.'],
      ['hoca', 'Telefonlar kutuya. Kalemler masaya. Konuşan, bakan, iç çeken kâğıdını verir çıkar. İç çekmek de kopyanın bir türüdür, bilmiş olun.'],
      [N, 'Nurhan Hoca kâğıtları dağıtıyor ve topuklarının sesi parkede bir saat gibi tıkırdıyor. Kaan iki sıra önünde, çaprazında oturuyor.'],
      [N, 'Kâğıdı çeviriyorsun. On iki cevap kafanda hazır. Ama sadece onlar değil: arka sıradaki çocuk dördüncüde takılacak, Nurhan Hoca öğlen mercimek yiyecek, kâğıtların kenarına şiir yazıyor.', 'dilek_sinav'],
      [N, 'Kâğıdı çeviriyorsun ve kafan bembeyaz. Fincanı dün gece ters çevirdin, cevaplar gitti. Yalnızca dördüncü sorunun ilk satırı bir şarkının ilk notası gibi aklında kalmış.', 'ters_cevirdi'],
      [N, 'Kâğıdı çeviriyorsun: on iki soru, on iki cevap, kafanda tam yerlerinde, ne bir fazla ne bir eksik. Kalemin kendiliğinden yürümek istiyor.', 'dilek_dikkatli'],
      [N, 'Kâğıdı çeviriyorsun: türev, ve kafan bembeyaz. Dün gece cevapları değil, Ece’nin sesini diledin. Pişman mısın? Pencereden içeri ince, altın bir nota süzülüyor, aşağıda müzik odasında Ece ısınıyor.', 'dilek_ses'],
      [N, 'Kaan kalemini masaya bırakıp hiç yazmıyor. Kâğıdının köşesine bir fincan, fincanın içine küçük bir kalp ve kalbin ortasından geçen bir çizik çiziyor.'],
      [N, 'Sapın üstündeki kalbin aynısı bu, S ile N’nin arasındaki. Sen o kalbi dün gece gördün. Kaan’ın nereden gördüğünü bilmiyorsun.', 'harfleri_gordu'],
      [N, 'Kaan’ın çizdiği kalp fotoğraflardan, masallardan, çok eskiden kalmış bir işaret gibi duruyor. Neden buraya, bu kâğıda, tam senin göreceğin yere çizdi?', '!harfleri_gordu'],
      [N, 'Salonun sessizliği kalınlaşıyor. Kalemlerin cızırtısı, birinin burnunu çekişi, dışarıda bir karganın inatçı sesi. Saatin yelkovanı bir çentik ilerliyor.'],
      [N, 'Kalemini sıkıyorsun. Nurhan Hoca sıranın tarafına yürüyor. Topuk sesleri yaklaşıyor, yavaşlıyor ve tam arkanda duruyor.']],
      ipucu: 'Kâğıda ne yazarsan yaz, salon bunu görecek. Bazıları kâğıdın köşesine bakar, bazıları sonucuna.',
      choices: [
        { t: 'Yalnızca kendi bildiğini yaz, kalanını boş bırak', to: 'a9b', set: 'durust', guven: { anne: +1 } },
        { t: 'Ne biliyorsan yaz, hepsini, hiçbir boşluk bırakmadan', to: 'a9b', set: 'hepsini_yazdi', guven: { defne: -1 } },
        { t: 'Kâğıdın köşesine yaz, Kaan’a göster: “Bu kalbi nereden biliyorsun?”', to: 'a9b', set: 'kaana_not', guven: { kaan: +1 } }] },

    a9b: { set: 'gazino', on: ['hoca', 'kaan'], lines: [
      [N, 'Kalemin kâğıtta yalnızca bildiğin yerlerde yürüyor ve kalanı bembeyaz kalıyor. Boşluklar sana bakıyor, ama tuhaf bir şekilde hepsi senin.', 'durust'],
      [N, 'Kalemin durmadan yürüyor. On iki soru, on iki temiz çözüm, tek bir silinti yok. Bitirdiğinde salonun yarısı hâlâ ikinci sorudaydı.', 'hepsini_yazdi'],
      ['hoca', 'Bitti mi? Bu kadar çabuk? Ver bakayım.', 'hepsini_yazdi'],
      [N, 'Nurhan Hoca kâğıdına bakıyor, bir daha bakıyor ve gözlüğünü indiriyor. “Çok ilginç” diyor. Bir öğretmen bunu söylediğinde hiçbir zaman iyi bir şey olmaz.', 'hepsini_yazdi'],
      [N, 'Kâğıdın köşesine yazıp yırtıyorsun ve kalemle iki sıra öteye itiyorsun. Kaan okuyor ve kulakları kızarıyor.', 'kaana_not'],
      [N, 'Cevabını kendi kâğıdının köşesine yazıp gösteriyor: “Babaannemin cezvesinde de vardı. Teneffüste anlatırım. Söz.” Söz kelimesinin altını iki kez çizmiş.', 'kaana_not'],
      ['hoca', 'Sen. Bir şey mi gördün? Kâğıdına bak lütfen.', 'kaana_not'],
      [N, 'Zil çalıyor ve kâğıtlar toplanıyor. Sıralar çekilip duvara dayanıyor, sahne perdesi açılıyor. Aynı salon öğleden sonraki seçmeye hazırlanıyor.'],
      [N, 'Nurhan Hoca kapıda durup arkandan “Sonuçlar pazartesi” diye sesleniyor, sonra daha alçak sesle, kendi kendine ekliyor: “Bazıları daha erken.”']],
      next: 'a9c' },

    a9c: { set: 'bahce', bolum: 'Öğle teneffüsü', on: ['defne', 'ece'], lines: [
      [N, 'Öğle teneffüsünde kantinin önünde kuyruk, bahçede top sesleri, bir köşede kâğıttan uçak yarışı var. Ece bir tost alıp ikiye bölüyor ve büyük yarısını, her zamanki gibi, sana uzatıyor.'],
      [N, 'Nurhan Hoca öğretmenler odasının penceresinden seni işaretle çağırıyor. İçeri girdiğinde masasında tek bir kâğıt duruyor: seninki.', 'hepsini_yazdi'],
      ['hoca', 'Bütün dönem dördüncü sorunun tipini bir kere bile çözemedin. Bugün üç farklı yoldan çözmüşsün. Üçüncü yolu ben de bilmiyordum. Açıklar mısın?', 'hepsini_yazdi'],
      [N, 'Açıklayamıyorsun. Bildiğin şey, bildiğin bir şey değil, kafanda duruyor ama kökü yok. Nurhan Hoca kâğıdı katlayıp çekmecesine koyuyor: “Pazartesi tekrar konuşacağız.”', 'hepsini_yazdi'],
      [N, 'Kafada başka cevaplar da dönüyor: kantinci neden hep para üstünü eksik verir, müdür yardımcısı hangi şarkıda ağlar, Nurhan Hoca’nın çekmecedeki şiirinin son dizesi. Kafan susmayan bir kalabalık, sen de yorgun ev sahibi.', 'dilek_sinav'],
      [N, 'Kafanda yalnızca on iki cevap vardı ve onlar da sınav kâğıdıyla birlikte gitti. Kafan bomboş ve tertemiz. Bir tek dilinin ucundaki o karıncalanma geçmiyor.', 'dilek_dikkatli'],
      [N, 'Kantinin camında yansımana bakıyorsun. Yüzün aynı, ağzın aynı. Ama sabahtan beri bir şey söylemek istediğinde ağzın bir kelimeyi aramaya gidiyor ve eli boş dönüyor.'],
      [N, 'Defne bahçenin ortasından geçerken kantin kuyruğu ona kimse istemeden yol açıyor. Elinde termos, kolunun altında gösteri programı, kulağının arkasında bir kalem var.'],
      ['defne', 'Ece. Seçme listesi. Sen dördüncüsün. Ben birinciyim. Sıra değişmez, sorma.'],
      ['ece', 'Sormadım ki.'],
      ['defne', 'Soracaktın.'],
      [N, 'Defne listeyi Ece’nin tostunun yanına bırakıp bankına dönüyor, fincanını çıkarıp içine bakıyor. Bir şey görüyor ve kaşları çatılıyor.'],
      [N, 'Sonra başını kaldırıp sana bakıyor ve parmağıyla fincanın içini gösteriyor, burada sen varsın der gibi.'],
      ['ece', 'Bu kız bana bakmıyor, biliyor musun. Bütün gün sana bakıyor. Bir şey mi yaptın ona?'],
      [N, 'Bir şey yapmadın. Ya da yaptın ve bilmiyorsun. Tostun yarısı elinde soğuyor, zil çalıyor ve seçme başlıyor.']],
      next: 'a10' },

    a10: { set: 'gazino', bolum: 'Seçme · Öğleden sonra', on: ['ece', 'defne', 'kaan'], lines: [
      [N, 'Sahnede tek bir mikrofon var. Ön sırada müzik öğretmeni, yanında elinde kalem iki öğretmen daha oturuyor. Salonun arkası meraklılarla dolu. Bu okulda bir seçme, bir maçtan daha çok izleyici topluyor.'],
      [N, 'İlk Defne çıkıyor. Kurdelesini çözüp mikrofonun ayağına bağlıyor, sonra söylüyor.'],
      [N, 'Söylemeden önce gözlerini kapatıyor ve dudakları bir şey fısıldıyor. Uzaktan bir dua gibi, ya da bir dilek gibi görünüyor. Ama elinde fincan yok. Fincan çantasında, çanta ön sırada.'],
      [N, 'Sesi temiz, keskin, ölçülü. Her nota bir cetvelle çizilmiş gibi tam yerinde. Kimse kıpırdamıyor ve bitirdiğinde kimse alkışlamayı akıl edemiyor, sonra herkes birden alkışlıyor.'],
      [N, 'Defne sahneden inerken senin sırana bakıyor, gülümsemiyor. Fincanı çantasında ve çantanın ağzı açık.'],
      [N, 'Ece’nin adı okunuyor. Yanında oturuyorsun ve bir an elini elinin üstüne koyuyor. Avucu buz gibi. Kalkarken fısıldıyor: “Yüksek yerde bana bak. Sadece bana bak. Başka hiçbir yere değil.”'],
      [N, 'Ece mikrofona yürürken ayakkabısının bağcığına basıp sendeliyor ve arka sıralardan bir kıkırtı yükseliyor.'],
      [N, 'Ece ilk notayı veriyor ve salonun camları zangırdıyor. Dünyanın en güzel sesi. Öğretmenlerin kalemleri elinden düşüyor, arka sırada kıkırdayan çocuk neden ağladığını bilmeden ağlamaya başlıyor.', 'dilek_ses'],
      [N, 'Açık pencereden mahallenin sesi Ece’ye eşlik ediyor. Bakkal, postacı, bir apartman dolusu insan aynı nakaratı uzaktan, kusursuz bir koro gibi söylüyor.', 'pencere'],
      [N, 'Ece’nin sesi yalnızca şarkıda büyüyor. Altın, sıcak, kusursuz. Anneannenin koyduğu kapak yerinde ve Ece’nin yüzünde kendi şaşkınlığı var.', 'anne_ayar'],
      [N, 'Ece’nin sesi titriyor. İlk kıtayı geçip nakarata yaklaşıyor ve yüksek yere geldiğinde gözlerini kapatıp nefesini tutuyor.', '!dilek_ses'],
      [N, 'Ece nakaratın başında, mikrofonun önünde duruyor. Gözleri salonun ortasında seni arıyor. Defne en ön sırada bacak bacak üstüne atmış, bekliyor.']],
      sure: 10,
      ipucu: 'Ece’nin yanında durmak da, yanından ayrılmak da bir şey söyler. Kaan’ın peşine düşersen bir cevaba yaklaşırsın.',
      choices: [
        { t: 'Sahneye çık, Ece’nin yanında ikinci sesi tut', to: 'a10b', set: 'duet', adim: 'f1_cezve.secme', guven: { ece: +1 }, toast: 'Ece elini tuttu.' },
        { t: 'En arka sıradan ona işaretinizi yap: iki kısa, bir uzun', to: 'a10b', set: 'isaret', varsayilan: true, adim: 'f1_cezve.secme', guven: { ece: +1 } },
        { t: 'Ece’yi bırak, salondan sessizce çıkan Kaan’ın peşine takıl', to: 'a10b', set: 'kaan_pesinde', guven: { kaan: +1, ece: -1 }, toast: 'Ece seni sahneden gördü.' }] },

    a10b: { set: 'gazino', on: ['ece', 'defne'], lines: [
      [N, 'Sahneye çıkıyorsun ve kimse seni durdurmuyor. Ece’nin yanına geçip nakaratın altındaki sesi tutuyorsun. Sesin kötü, ama oradasın.', 'duet'],
      [N, 'Ece’nin omzu omzuna değiyor ve yüksek yere birlikte tırmanıyorsunuz. Bitirdiğinizde müzik öğretmeni gülüyor: “Bu bir düet seçmesi değildi.” Sonra kalemiyle bir şey not ediyor.', 'duet'],
      [N, 'Arka sıradan iki elinle masaya vuruyorsun: iki kısa, bir uzun. Ece’nin gözleri seni buluyor, nefesini bırakıyor ve nakarata giriyor.', 'isaret'],
      [N, 'Yüksek yerde sesi yine çatlıyor, ama bu sefer durmuyor. Çatlağın içinden geçip devam ediyor. Bitirdiğinde salonun alkışı umurunda değil, yalnızca sana bakıyor.', 'isaret'],
      [N, 'Kapıdan çıkarken arkandan Ece’nin sesi geliyor. Nakaratın başı, sonra bir sessizlik, sonra bir ses daha. Dönüp bakmıyorsun ve bakmadığını sonradan çok düşüneceksin.', 'kaan_pesinde'],
      [N, 'Koridorda Kaan yok, yalnızca yere düşmüş bir mavi boncuk var. Avucuna alıyorsun. Hâlâ ılık.', 'kaan_pesinde'],
      [N, 'Salonun arka kapısında bir gölge kıpırdıyor. Kaan gitmemiş, kapının camından izliyor. Göz göze geliyorsunuz ve başını hafifçe eğiyor, selam verir gibi, özür diler gibi.', '!kaan_pesinde'],
      [N, 'Diğer adaylar birer birer söylüyor. Biri sözleri unutup kalanını uydurarak bitiriyor, biri öyle kısık söylüyor ki ön sıra bile eğiliyor. Kimse Defne gibi değil, kimse Ece gibi değil.'],
      [N, 'Seçme bitiyor ve müzik öğretmeni sonuçları pazartesi asacağını söylüyor. Defne çantasını omzuna atıp önce Ece’ye, sonra sana bakıyor.'],
      ['defne', 'Pazartesi görürüz. Ya da ondan önce. Kelimeler bazen erken gelir.'],
      [N, 'Defne salondan çıkıyor. Ece ellerini dizlerine koyup sahnenin kenarına çöküyor: “Kızlar tuvaletinde ağlayacağım. Sen bahçeye çık. Biri seni bekliyor.”']],
      next: 'a10c' },

    a10c: { set: 'gazino', bolum: 'Kulis', on: ['ece'], lines: [
      [N, 'Bahçeye çıkmıyorsun, önce kulise gidiyorsun. Perdenin arkasında toz, eski dekor parçaları ve bir köşede yarısı boyanmış karton bir ay var.'],
      [N, 'Ece karton ayın önündeki sandalyede oturuyor ve ağlamıyor. Ayakkabısının bağcığını bağlıyor, çözüyor, yeniden bağlıyor.'],
      ['ece', 'Tuvalet çok kalabalıktı. Ağlamaya da sıra var. Bu okulda her şeye sıra var.'],
      ['ece', 'Duydun mu? Herkes duydu. Ben bile duydum ve hâlâ inanmıyorum. O ses benden çıkmadı. Benim içimden bir başkası söyledi.', 'dilek_ses'],
      ['ece', 'Yine çatladı. Ama bu sefer bitirdim. İlk defa bitirdim. Biliyor musun, çatlak yerden sonra sesin daha bir kendin oluyor.', '!dilek_ses'],
      ['ece', 'Bunu sen mi yaptın? Fincanla? Bana söylemeden mi?', 'ece_biliyor'],
      [N, 'Sesi kızgın değil, daha kötüsü, kırgın. Bağcığı son bir kez çekiyor, bağcık kopuyor ve ipin ucunu avucunda tutuyor.', 'ece_biliyor'],
      [N, 'Ece taşınacağını söylediğinden beri her cümlenin sonunda bir an susuyor, sanki her cümle bir vedanın provası.', 'tasinma_acik'],
      [N, 'Ece bir şey söyleyecek gibi oluyor. Dün geceki yarım cümle yine dudaklarında. “Gösteriden sonra...” diyor ve gerisini bağcığa bağlıyor.', '!tasinma_acik'],
      [N, 'Karton ayın arkasından bir ses geliyor, biri ayağını sürüyerek kapıdan çıkıyor. Ece irkiliyor, gidip bakıyorsun. Kimse yok, yalnızca kapının kolu hâlâ sallanıyor ve havada kahve kokusu var.'],
      [N, 'Döndüğünde Ece yerden küçük, bordo bir kurdele parçası alıyor. Defne’nin kurdelesinin rengi. İkiniz de bir şey söylemiyorsunuz. Ece onu karton ayın üstüne bırakıyor, sanki ay saklayacakmış gibi.'],
      ['ece', 'Sen git. Ben biraz daha burada kalacağım. Karton ayla konuşacak çok şeyimiz var.'],
      [N, 'Ece sana kopan bağcığın yarısını uzatıyor: “Al. Bunu ben bağlayamıyorum zaten. Sen bir şey bağlarsın belki.” Ne demek istediğini sormadan cebine koyuyorsun.'],
      [N, 'Kapıdan çıkarken Ece’nin nakaratı mırıldandığını duyuyorsun. Yüksek yerde duruyor ve bekliyor. Kimi?']],
      next: 'a11' },

    a11: { set: 'bahce', bolum: 'Okul bahçesi · Akşamüstü', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Akşamüstü bahçe boşalmış ve çınarın gölgesi bankın üstüne uzanmış. Kaan bankta oturuyor, defteri kapalı, dizlerinin üstünde.'],
      [N, 'Boncuğu avucunda tutup ona uzatıyorsun. Kaan önce boncuğa, sonra sana bakıyor: “Bunu kaybetmeyi hiç düşünmemiştim.” Bileğine geri bağlarken parmakları titriyor.', 'kaan_pesinde'],
      ['kaan', 'Notunu cebimde taşıdım bütün gün. Söz vermiştim. Anlatacağım.', 'kaana_not'],
      ['kaan', 'Otur. Lütfen. Kısa sürecek. Yani uzun sürecek ama kısa anlatacağım.'],
      [N, 'Yanına oturuyorsun, aranızda bir karış kalıyor. Kaan defterini açıp sayfalarının arasından bir fotoğraf çıkarıyor.'],
      [N, 'Köşeleri kıvrılmış, siyah beyaz bir fotoğraf bu: okul önlüklü iki kız bir sahnenin önünde kol kola duruyor. Biri elinde bakır bir cezve, öteki mineli bir fincan tutuyor.'],
      [N, 'Cezveyi tutan kızı tanıyorsun. Gözlüğü yok, saçı kısa, ama o. On altı yıldır her sabah kahvaltıda karşına oturan yüz: anneannen.'],
      ['kaan', 'Arkasında yazıyor. Saniye ve Nermin. Okul gösterisi. 1974.'],
      ['kaan', 'Nermin benim babaannem. Yokuşun sonundaki yeşil kapılı evde oturan. Elli yıldır o bahçe kapısından dışarı adım atamayan.'],
      [N, 'Kaan bunu söylerken sesi değişmiyor, çok kez prova etmiş gibi. Ama fotoğrafı tutan elleri bembeyaz.'],
      ['kaan', 'Elli yıl önce bir dilek tutuldu. O günden beri babaannem bahçe kapısına her yürüdüğünde bir şey oluyor. Ayağı burkuluyor, başı dönüyor. Bir kere taksi kapıda bekliyordu, eşikte bayıldı. Doktorlar bir şey bulamadı.'],
      ['kaan', 'Çocukken ona masal anlattırırdım. Hep aynı masal: bir cezve, iki fincan, iki kız. Masalın sonunu hiç anlatmadı.'],
      [N, 'Kaan fotoğrafı ikinizin arasına koyuyor, rüzgâr köşesini kaldırıyor. İkiniz aynı anda bastırıyorsunuz. Parmaklarınız üst üste, anneannenle Nermin’in arasında.'],
      [N, 'Elinin sıcaklığı fotoğrafın içinden geçip parmaklarına ulaşıyor. Elli yıllık bir kâğıdın üstünde iki el. Çok saçma, çok güzel, ikisi birden.'],
      [N, 'Kaan elini çekmiyor, sen de çekmiyorsun. Bir otobüs daha geçiyor ve bu sefer ikiniz de bakmıyorsunuz. Otobüs biraz alınmış olabilir.'],
      ['kaan', 'Biliyor musun, buraya gelmeden önce seni bir aptal sanıyordum. Elinde dünyanın en tehlikeli şeyi, haberin yok. Sonra seni sabah kaldırımda gördüm. Simitçinin camına bakıp saçını düzeltiyordun.'],
      [N, 'Yüzün yanıyor. Kaan da bunu söylediğine pişman, kulakları kıpkırmızı. Boncuğu bu sefer ters yöne, saat yönünün tersine çeviriyor.']],
      ipucu: 'Fotoğrafı alırsan Kaan’ın hikâyesini de alırsın. Geri itersen anneannenin hikâyesini önce ondan dinlemek istersin.',
      choices: [
        { t: 'Fotoğrafı al, ışığa tut, iki kızın yüzüne uzun uzun bak', to: 'a12', set: 'foto_sende', guven: { kaan: +1 }, delil: 'eski_fotograf', toast: 'Kaan fotoğrafı sana bıraktı.' },
        { t: 'Fotoğrafı geri it: “Anneanneme sormadan seni dinlemem.”', to: 'a12', set: 'anneye_sadik', guven: { anne: +1, kaan: -1 } }] },

    a12: { set: 'bahce', mood: 'gece', on: ['kaan'], son: true, lines: [
      [N, 'Fotoğrafı ışığa tutuyorsun. Anneannenin on altı yaşındaki yüzü gülüyor, Nermin’inki de. İkisinin arasında, fincanın içinde minicik bir kalp parlıyor.', 'foto_sende'],
      [N, 'Fotoğrafı ona geri itiyorsun ve Kaan itiraz etmiyor. Fotoğrafı defterine koyarken bir an duraksıyor, sonra sayfayı çok yavaş kapatıyor.', 'anneye_sadik'],
      [N, 'Kaan bir süre susuyor. Bahçenin öteki ucunda kapıcı süpürgesiyle yaprakları topluyor, sokaktan bir otobüs geçiyor ve Kaan arkasından bakıyor.'],
      [N, 'Kaan’ın dizindeki defter açık kalmış. Sayfalarda fincanlar, cezveler, ok işaretleri ve üstü çizilmiş cümleler var. Bir sayfanın başında büyük harflerle yazıyor: KELİMESİ KELİMESİNE NE DEMEK?'],
      ['kaan', 'Kurumuş bir dilek ancak o cezveyle bozulur. Babaannem öyle diyor. Sahibinin eliyle.'],
      ['kaan', 'Biliyorum, sormaya hakkım yok. Daha bu sabah tanıştık. Ama soracağım.'],
      [N, 'Sana dönüyor ve aranızdaki karış kapanıyor. Nefesinde nane şekeri ve kahve kokusu var.'],
      ['kaan', 'Cezveyi bana bir günlüğüne verir misin?'],
      [N, 'Cevabı biliyorsun. Anneannenin yüzü gözünün önünde, kadifedeki boş yuva, saptaki çizik kalp. Kısa, kolay bir kelime. Bu sabah annene, öğlen Ece’ye, dün gece fincana söyleyecektin.'],
      [N, 'Ağzını açıyorsun, hayır diyeceksin. Dudakların kıpırdıyor, dilin damağına değiyor, ama ses çıkmıyor.'],
      [N, 'Bir daha deniyorsun. Kelime boğazında, tam orada, fincanın dibine yapışmış telve gibi duruyor ve çıkmıyor.'],
      [N, 'Başka kelimeler var, ağzında hazır, sıra sıra: bekle, dur, sonra. Ama hiçbiri o değil. O kelimenin yerinde kadifedeki boş yuva gibi bir boşluk var, şekli duruyor, kendisi yok.'],
      [N, 'Telve kuruyunca bir şey alıyor. Anneannen bunu söylemişti, ya da söylemeye çalışmıştı. Bir fincan, bir dilek ve bir kelime.'],
      [N, 'Kaan’ın yüzündeki ifade değişiyor. Gözleri önce dudaklarına, sonra boğazına iniyor. Bir şeyi tanıyor gibi, çok iyi bildiği bir yerden tanıyor gibi.'],
      ['kaan', 'Bir şey söyleyecek misin?'],
      [N, 'Bahçenin demir kapısı rüzgârda gıcırdıyor. Okulun penceresinden bir gölge bakıyor, kurdeleli bir saç, bir fincan. Sonra perde kapanıyor.'],
      [N, 'Kaan bekliyor. Gözleri önce umutlu, sonra şaşkın, sonra korkmuş. Sen de kendi ağzından ne çıkacağını bekliyorsun.'],
      [N, 'Ve tam burada, cümlenin ortasında, devam edecek.']],
      gelecek: 'Gelecek bölümde: Bedeli Olan Dilek. “Hayır” diyemeyen birinden her şey istenebilir.' }
  }
};
