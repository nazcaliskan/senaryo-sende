import { N } from '../_ortak.js';

// Telve Yalan Söylemez · Bölüm 1: "Bakır Cezve"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/FAL_KANON.md
// {ad} on altı yaşına girdiği gece anneannesinden bakır cezveyi alır. Ece'yle ilk dilek; sabah Kaan ve Defne; matematik
// sınavı; seçme; akşam bahçede Kaan'ın 1974 fotoğrafı. Bitiş: oyuncu "hayır" diyemez.
// Mekânlar: oda (ev), sokak (yokuş), bahce (okul bahçesi), gazino (okulun konferans salonu).
// Seslendirilmiş eski satırların cümleleri olduğu gibi korundu (ses arşivi cümle cümle çalar); espriler atıldı.
// Büyük kararlar (sonraki bölümler okur):
//   k1_ece_anlat / k1_ece_sakla                     cezveyi Ece'ye anlat ya da sakla (a3)
//   k1_dilek_sinav / k1_dilek_ses / k1_dilek_dikkatli   ilk dilek (a4)
// Küçük bayraklar (yalnızca bu bölümde): bedeli_sordu / inanmadi / harfleri_gordu; tasinma_acik / ters_cevirdi;
//   pencere / anne_ayar; kaan_flort / kaan_supheli / ece_tanisti; defne_soruldu / kuzen_ogrendi; durust / hepsini_yazdi /
//   kaana_not; duet / isaret / kaan_pesinde. foto_sende / anneye_sadik 2. bölümde okunur.
// Mini oyunlar: f1ara hediyeyi incele (ara) · a10 seçme (süreli karar).

export const cast = {
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] }
};

export const bolum1 = {
  start: 'f1soguk',
  gorevler: [
    { id: 'f1_cezve', ad: 'Bakır cezvenin ilk günü', alt: 'On altı yaşındasın. Elinde bir cezve, bir fincan, bir dilek. Bir de anneannenin söylemediği bir bedel.',
      adimlar: [{ id: 'harf', ad: 'Cezvenin sırrına bak' }, { id: 'oda', ad: 'Hediyeyi incele' }, { id: 'dilek', ad: 'Dileğini kelimesi kelimesine kur' },
        { id: 'secme', ad: 'Seçmede Ece’nin yanında ol' }],
      gerek: 3,
      odul: { guven: { anne: +1 }, not: 'Anneannen sana daha çok güveniyor · ipucu: her dilek bir kelime alır.' } }],
  nodes: {
    f1soguk: { set: 'bahce', mood: 'gece', soguk: true, lines: [
      [N, 'Akşamüstü. Bir okul bahçesi, bir çınar, bir bank. Biri senden bir şey istiyor.'],
      [N, 'Cevap çok kolay. İki hece. Ağzını açıyorsun.'],
      [N, 'Kelime gelmiyor. Dilinin ucunda bile değil. Hiç olmamış gibi.'],
      [N, 'Dün gece yarısı on altı yaşına girdin. Ve anneannen sana bir cezve verdi.']],
      next: 'a1' },

    a1: { set: 'oda', bolum: 'Bölüm 1 · Bakır Cezve', on: ['anne'], lines: [
      [N, 'Gece yarısını bir geçiyor ve resmen on altı yaşındasın. Kapının eşiğinde anneannen, elinde kadife bir kese.'],
      [N, 'Yokuşun başındaki evde annen, anneannen ve sen yaşıyorsunuz. Anneannen mor hırkasıyla, gecelik topuzuyla, ışığı bile yakmadan odana girmiş.'],
      ['anne', 'İyi ki doğdun kuzum. Saat on ikiyi geçmeden veremezdim. Kural böyle.'],
      [N, 'Keseden kararmış, bir avuç kadar bakır bir cezve çıkıyor. Cezve beklediğinden ağır ve ılık.'],
      ['anne', 'Bu cezve ailemizde yedi kuşaktır elden ele geçer. On altıncı yaş gününde. Bana da annem böyle, gece yarısı, kapının eşiğinde verdi.'],
      ['anne', 'İçinde pişen kahvenin falı çıkmaz kuzum. Falı gerçek olur.'],
      [N, 'Gülmek üzeresin, ama anneannen gülmüyor. Gözlüğünü hırkasının ucuyla siliyor. Bunu sadece ciddi bir şey diyeceği zaman yapar.'],
      ['anne', 'Bir fincan, bir dilek. Fincana ne söylersen kelimesi kelimesine o olur. Ne eksik ne fazla.'],
      ['anne', 'Bir de, beğenmezsen telve kurumadan fincanı ters çevir. Dilek geri döner. Telve kuruduysa iş işten geçmiştir.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Ciddi misin?', y: 0, cevap: 'Hiç bu kadar ciddi olmadım.' }, { t: '(cezveyi tart)', y: 0 }, { t: 'Anneanne...', y: 1, cevap: 'Dinle beni. Bir kere söyleyeceğim.' }] }],
      next: 'a1s' },

    a1s: { set: 'oda', on: ['anne'], soru: 'Anneannene ne diyeceksin?', lines: [
      [N, 'Parmakları cezvenin sapında, dudakları bir şey daha söylemek için aralanıyor ve öyle kalıyor.']],
      ipucu: 'Anneannen her şeyi söylemedi. Neyi soracağın, neyi göreceğini belirler.',
      choices: [
        { t: 'Sor: “Bunun bir bedeli var, değil mi?”', to: 'a1b', set: 'bedeli_sordu', guven: { anne: +1 } },
        { t: 'Gül: “Anneanne, bu bir cezve. İçinde kahve pişiyor, o kadar.”', to: 'a1b', set: 'inanmadi', guven: { anne: -1 }, toast: 'Anneannen gözlüğünü geri taktı.' },
        { t: 'Bir şey sorma. Cezvenin sapını lambanın ışığına tut.', to: 'a1b', set: 'harfleri_gordu', adim: 'f1_cezve.harf', delil: 'harfler' }] },

    a1b: { set: 'oda', on: ['anne'], lines: [
      ['anne', 'Var. Her dilek bir şey alır. Ne aldığını kimse sana söylemez. Kendin bulursun.', 'bedeli_sordu'],
      ['anne', 'Benimkini sorma. Bu gece senin gecen, benim değil.', 'bedeli_sordu'],
      ['anne', 'Ben de senin yaşında öyle demiştim. Annem tek kelime etmedi. Sabah olunca ben de ona tek kelime edemedim.', 'inanmadi'],
      [N, 'Sapın iç yüzünde, ışığın değdiği yerde iki harf parlıyor, bir S ve bir N. Aralarına küçücük bir kalp kazınmış ve kalbin tam ortasından derin bir çizik geçiyor.', 'harfleri_gordu'],
      [N, 'S, anneannenin adı: Saniye. N kim peki? Anneannen elini sapın üstüne koyuyor.', 'harfleri_gordu'],
      [N, 'Cezveyi keseye geri koyuyor. Kesenin astarında iki yuva var: birinde yaldızlı küçük bir fincan, öteki boş.'],
      [N, 'Boş yuvanın kadifesi hâlâ fincan biçiminde çökük. Ama tozlu. Yani o fincan buradan yıllar önce çıkmış.'],
      [N, 'Kapıyı kapatırken bir an duraksıyor ve “Bir fincan, bir dilek” diye fısıldıyor. Sana değil.']],
      next: 'a2' },

    a2: { set: 'oda', lines: [
      [N, 'Doğum gününün akşamı. Kese bütün gün masada durdu. Okuldan döndüğünden beri üç kere elini uzattın, üç kere çektin.'],
      [N, 'Annen işten geç gelecek, baban telefonda “İyi ki doğdun, hafta sonu kutlarız” diyor. Anneannenin kapısının altından eski bir şarkının hep aynı nakaratı sızıyor.'],
      [N, 'Zil iki kısa bir uzun: Ece. En yakın arkadaşın. İlkokulda uydurduğunuz şifre, hâlâ aynı.']],
      next: 'f1ara' },

    // Mini oyun (ara): Ece merdiveni çıkarken hediyeye bak.
    f1ara: { set: 'oda', mood: 'normal', lines: [
      [N, 'Ece merdivenleri hep yavaş çıkar: üç kat, iki dakika. Kese balkonun önünde duruyor. Elini bu sefer çekmiyorsun.']],
      ipucu: 'Cezvenin, kesenin ve camın sana söyleyeceği bir şey var.',
      oyun: { tur: 'ara', soru: 'Anneannenin hediyesi sana ne anlatıyor?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'cezve', ad: 'Bakır cezve', t: 'Kapının eşiğinde bakır bir cezve. Dibinde ince bir telve halkası var. En son çok uzun zaman önce kullanılmış ve hiç yıkanmamış.' },
          { yer: 'sehpa', ad: 'Balkondaki kese', t: 'Balkonun döşemesinde kadife bir kese. İçinde mineli bir fincan, yanında fincan biçiminde boş bir yuva. İkinci fincan nerede?' },
          { yer: 'pencere', ad: 'Balkon kapısının camı', t: 'Camın buğusunda içeriden çizilmiş küçük bir fincan. Anneannen sabah buradaydı. Bir şey bekliyormuş gibi.' },
          { yer: 'pervaz', ad: 'Balkon korkuluğu', bos: true, t: 'Korkuluğa babandan gelen bir kart sıkıştırılmış. “Hafta sonu kutlarız.” Geçen yıl da öyle yazmıştı.' },
          { yer: 'perde', ad: 'Kapının kenarı', bos: true, t: 'Kapının kenarına matematik notların yapıştırılmış. Sınav yarın dokuzda.' },
          { yer: 'hali', ad: 'Kırmızı karo', bos: true, t: 'Karonun üstünde bir saç tokası. Ece’nin. Her gelişinde bir tane bırakır, hiç geri almaz.' }],
        sonucMetni: { tamam: 'Yıkanmamış bir cezve, eksik bir fincan, camda bir çizim. Bu hediye yarım. Öbür yarısı bir yerde.', eksik: 'Kapı tıklıyor. İki kısa, bir uzun. Ece geldi.' } },
      choices: [
        { t: 'Hediyeyi inceledin.', to: 'a3', sonuc: 'tamam', adim: 'f1_cezve.oda' },
        { t: 'Keseye şöyle bir baktın.', to: 'a3' }] },

    a3: { set: 'oda', on: ['ece'], soru: 'Ece’ye cezveyi anlatacak mısın?', lines: [
      [N, 'Ece elinde tek mumlu bir kekle giriyor. Eli o kadar titriyor ki mumu ancak üçüncü denemede yakıyor.'],
      ['ece', 'İyi ki doğdun! Dilek tut. Ama büyük tut, bu kek pahalıydı.'],
      ['ece', 'Yarın seçme var. Gösteri solosu için. Defne de giriyor. Defne Aksoy.'],
      ['ece', 'Bugün koridorda prova yaptım. Nakarattaki yüksek yerde sesim çatladı. Defne duydu. Gülmedi bile. Gülse daha iyiydi.'],
      [N, 'Ece’nin telefonu çantasında iki kez titriyor, bakmıyor. Üçüncüsünde ekrana bir göz atıp ters çeviriyor. Bir an “Annem” yazısını ve altında bir ev ilanının küçük resmini görüyorsun.'],
      ['ece', 'O ne? Anneannenin kokusu var onda. Lavanta ile kahve.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Çatlamasın o zaman.', y: 1, cevap: 'Söylemesi kolay.' }, { t: '(elini tut)', y: 1 }, { t: 'Defne’yi boş ver.', y: 0, cevap: 'Veremiyorum ki.' }] }],
      ipucu: 'Bir sırrı paylaşmak onu hafifletir mi, yoksa ikiye mi böler?',
      choices: [
        { t: 'Keseyi aç, her şeyi anlat: “Ece, inanmayacaksın.”', to: 'a4', set: 'k1_ece_anlat', guven: { ece: +1 },
          buyuk: 'Ece’ye cezveyi anlattın. Bu sır artık ikinizin.' },
        { t: 'Geçiştir: “Anneannemden eski bir cezve. Antika merakı, bilirsin.”', to: 'a4', set: 'k1_ece_sakla',
          buyuk: 'Cezveyi Ece’den sakladın. Ece bir gün bunu soracak.' }] },

    a4: { set: 'oda', mood: 'sihir', on: ['ece?k1_ece_anlat'], soru: 'Fincana ne fısıldayacaksın?', lines: [
      [N, 'Ece cezveyi iki eliyle tutup kulağına götürüyor, deniz kabuğunu dinler gibi. Sonra sana bakıp fısıldıyor: “Hadi dene. Ben şahidim.”', 'k1_ece_anlat'],
      [N, 'Ece lavaboya gidiyor. Su sesinin arasından hep aynı yüksek yerde kırılan bir şarkının mırıltısı geliyor. Mutfakta yalnızsın.', 'k1_ece_sakla'],
      [N, 'Bir kaşık kahve, bir kaşık şeker, bir fincan su. Cezve ısındıkça bakırın kokusu değişiyor. Eski bir kitabın, yağmurdan sonraki toprağın kokusuna dönüyor.'],
      [N, 'Köpük kabarıyor, tam taşacakken duruyor, sanki biri onu tutuyor.'],
      [N, 'Aklında iki şey var: sabah dokuzdaki sınav ve Ece’nin titreyen elleri.'],
      [N, 'Anneannenin sesi kulağında, kelimesi kelimesine, ne eksik ne fazla. Fincanın üstüne eğiliyorsun ve buhar yüzüne değiyor.']],
      ipucu: 'Kelimesi kelimesine. Ne kadar geniş dilersen, fincan o kadar geniş anlar.',
      choices: [
        { t: 'Fısılda: “Yarınki sınavın bütün cevaplarını bileyim.”', to: 'a5s', set: 'k1_dilek_sinav', adim: 'f1_cezve.dilek',
          buyuk: 'İlk dileğini sınav için tuttun. Fincan senden ne alacak, henüz bilmiyorsun.' },
        { t: 'Fısılda: “Ece’nin sesi dünyanın en güzel sesi olsun.”', to: 'a5h', set: 'k1_dilek_ses', adim: 'f1_cezve.dilek', guven: { ece: +1 },
          buyuk: 'İlk dileğini Ece’nin sesi için tuttun.' },
        { t: 'Kelimeleri tart: “Yarın dokuzdaki sınavda, kendi kâğıdımdaki soruların cevabını bileyim. Başka hiçbir şeyi değil.”', to: 'a5d', set: 'k1_dilek_dikkatli', adim: 'f1_cezve.dilek', guven: { anne: +1 },
          buyuk: 'Kelimelerini tartıp yalnızca kendi kâğıdını diledin.' }] },

    a5s: { set: 'oda', mood: 'sihir', on: ['ece'], soru: 'Bildiğini söyleyecek misin, fincanı mı çevireceksin?', lines: [
      [N, 'Fincan ısınıyor ve kafanın içinde bir kapı açılıyor. İçeri cevaplar doluşuyor. Ama yalnızca matematik değil, bütün cevaplar.'],
      [N, 'Sonra sormadığın bir cevap daha geliyor: yeni çocuk Kaan’ın senin adını neden sorduğu. Cevap tek kelime: cezve.'],
      ['ece', 'Niye öyle bakıyorsun? Yüzümde krema mı var?'],
      [N, 'Ece’ye bakıyorsun ve onun cevabı da geliyor: gösteriden sonra ailesiyle İzmir’e taşınacak. Bavullar çoktan dolabın üstünde ve sana söylemeye cesaret edemiyor.'],
      [N, 'Telve hâlâ ıslak ve fincan hâlâ ters çevrilebilir.']],
      ipucu: 'Bir şeyi bildiğini söylemek, onu yeniden yaşamaktır.',
      choices: [
        { t: 'Bildiğini söyle: “Taşınıyorsun, değil mi?”', to: 'a6', set: 'tasinma_acik', guven: { ece: +1 } },
        { t: 'Fincanı ters çevir, büyüyü geri al.', to: 'a6', set: 'ters_cevirdi' }] },

    a5h: { set: 'oda', mood: 'sihir', on: ['ece', 'anne'], soru: 'Bu sesi kime duyuracaksın?', lines: [
      [N, 'Fincan ısınıyor ve Ece hapşırıyor. Ağzından havada asılı duran, parlak, sarı bir nota çıkıyor, gerçek bir la.'],
      ['ece', 'Bu... Bu benden mi çıktı?'],
      [N, 'Ece konuştukça oda notalarla doluyor, her hece başka bir renk.'],
      ['ece', 'Dur, bir şey söyleyeceğim. Ciddi bir şey. Gösteriden sonra biz...'],
      [N, 'Cümlesi bir triller dizisine dönüşüyor ve anlamı yolda kayboluyor. Ece ağzını eliyle kapatıyor. Gözleri dolu.'],
      [N, 'Pencerenin kolu kendi kendine titriyor. Notalar dışarı çıkmak istiyor.']],
      ipucu: 'Dünyanın en güzel sesi dünyayı ister. Ya da biri ona bir kapak bulur.',
      choices: [
        { t: 'Pencereyi aç, bütün mahalle duysun.', to: 'a6', set: 'pencere', guven: { ece: +1 } },
        { t: 'Anneanneni çağır, büyüyü ayarlamasını iste.', to: 'a6', set: 'anne_ayar', guven: { anne: +1 } }] },

    a5d: { set: 'oda', mood: 'sihir', on: ['ece?k1_ece_anlat'], lines: [
      [N, 'Fincan ısınıyor ve kafanın içinde tam on iki cevap beliriyor. Ne bir eksik ne bir fazla, sırayla dizilmiş, numaralı, tertemiz.'],
      [N, 'Fincanın dibine bakıyorsun. Telve kendi kendine bir şekil alıyor. Önce bir fincan, yanında ters dönmüş ikinci bir fincan ve arkalarında şapkalı bir çocuk profili.'],
      [N, 'Dilinin ucunda tuhaf bir karıncalanma var, sanki bir kelime ağzından çıkmak üzereymiş de vazgeçmiş. Su içiyorsun ama geçmiyor.'],
      [N, 'Telve kuruyor, kenarları çatlıyor.']],
      next: 'a6' },

    a6: { set: 'oda', mood: 'gece', lines: [
      [N, 'Ece taşınıyor. Bütün gece konuştunuz: İzmir’de bir ev, deniz gören bir oda, yeni bir okul. Kapıdan çıkarken “Kimseye söyleme” dedi.', 'tasinma_acik'],
      [N, 'Fincanı ters çevirdiğin an cevaplar kafandan su gibi akıp gitti. Geriye yalnızca bir his kaldı, Ece’nin bir derdi var, bir de tek bir kelime: cezve.', 'ters_cevirdi'],
      [N, 'Pencereyi açıyorsun ve notalar bir sürü serçe gibi dışarı fırlıyor. Bütün mahalle aynı anda kulak kesiliyor. Ece pencereden yalnızca “Merhaba” diyor; sokak aynı tonda “Merhaba” diye cevap veriyor.', 'pencere'],
      [N, 'Anneannen terlikleriyle içeri girip havada asılı bir notayı iki parmağıyla tutuyor ve mum söndürür gibi sıkıyor. “Bu ses yalnızca şarkı söylerken çıksın” diyor. “Konuşurken değil.”', 'anne_ayar'],
      [N, 'Ece kapıdan çıkarken cezveye son bir kez bakıp “Bunu kimseye gösterme. Ben bile unutacağım. Söz” dedi.', 'k1_ece_anlat'],
      [N, 'Fincanı yıkamadan önce telveye bakıyorsun. Tortunun içinde şekiller var: bir taç, bir otobüs, kulpu kırık bir fincan.'],
      [N, 'Ve kenarda minicik iki harf duruyor: biri senin adının baş harfi, öteki tanımadığın bir K.'],
      [N, 'Annen kapıyı aralıyor: “Uyumadın mı hâlâ? Sabah sınavın yok mu?” Cevap vermek için ağzını açıyorsun ama boğazına bir şey takılıyor ve öksürüyorsun.']],
      next: 'a6b' },

    a6b: { set: 'oda', on: ['anne'], lines: [
      [N, 'Sabah yedi, çaydanlık fokurduyor. Anneannen zeytin yiyip çekirdekleri tabağın kenarına diziyor. Hep dokuz tane. Neden dokuz, hiç söylemedi.'],
      ['anne', 'Gece mutfakta ışık yanıyordu. Bakır kokusu hâlâ perdede.'],
      ['anne', 'Bedelini sordun ya dün gece. Söylemedim. Kusura bakma. Bazı şeyleri insanın ağzı söylemiyor.', 'bedeli_sordu'],
      ['anne', 'Dün gece güldün ya. İyi ki güldün. Ben de gülmüştüm. Bu sabah sen de gülmüyorsun, bak.', 'inanmadi'],
      ['anne', 'Saptaki harflere baktın, gördüm. Bakma deme hakkım yok. Ama bugün sorma. Bugün okulun var.', 'harfleri_gordu'],
      [N, 'Anneannen hiçbir zaman özür dilemez. Hep “kusura bakma” der, hep “öyle oldu” der.'],
      ['anne', 'Bir şey diyeceğim kuzum. Okulda biri sana cezveyi sorarsa, kim olursa olsun, ona tatlı bir yüz göster ama kesenin ağzını açma.'],
      [N, 'Kapıdan çıkarken dönüp bakıyorsun. Anneannen pencereden yokuşun sonuna, yeşil kapılı evin olduğu yere bakıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Uyuyamadım.', y: 1, cevap: 'Ben de.' }, { t: '(çayını iç)', y: 0 }, { t: 'Ne olmuş?', y: -1, cevap: 'Hiç. Kokusu kalmış, o kadar.' }] }],
      next: 'a7' },

    a7: { set: 'sokak', on: ['ece', 'kaan'], soru: 'Kaan’a ne diyeceksin?', lines: [
      [N, 'Sabah serin ve simitçinin camı buğulu. Ece seni sokağın köşesinde, eczanenin önünde, atkısını burnuna kadar çekmiş bekliyor.'],
      [N, 'Bakkalın duvarına kulağında tek kulaklık, elinde kapağı kahve lekeli bir defterle bir çocuk yaslanmış. Bileğinde kahverengi bir ipe dizilmiş tek bir mavi boncuk var.'],
      [N, 'Saçı alnına düşmüş, ceketinin yakası bir tarafta içe kıvrılmış. Bu sabah aynaya bakmadan çıktığı belli.'],
      ['kaan', 'Günaydın. Sen {ad} olmalısın. İyi ki doğdun. Bir gün geç oldu, kusura bakma.'],
      ['ece', 'Bu Kaan. Hani dün söylediğim. Gözler. Tespit.'],
      ['kaan', 'Aynı yoldan gidiyoruz sanırım. Ben buraya yeni taşındım. Babaannemin yanına. Şu yokuşun sonundaki yeşil kapılı ev.'],
      [N, 'Ece ağzını açmamaya çalışıyor ama açınca ilk heceden bir nota sızıp kaldırımda tıngırdıyor.', 'pencere'],
      [N, 'Kaan defterini koltuğunun altına sıkıştırırken bakışı bir an çantana, kesenin durduğu yere kayıyor, sonra yeniden yüzüne dönüyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Günaydın.', y: 1, cevap: 'Günaydın. Yine.' }, { t: '(Ece’ye bak)', y: 0 }, { t: 'Sen kimsin?', y: -1, cevap: 'Kaan. Yeni geldim.' }] }],
      ipucu: 'Bu çocuk senin hakkında senin bilmediğin bir şey biliyor.',
      choices: [
        { t: 'Gülümse: “Doğum günümü ezberlemişsin. Korkmalı mıyım, sevinmeli mi?”', to: 'a7b', set: 'kaan_flort', guven: { kaan: +1 } },
        { t: 'Şüphelen: “Adımı ve doğum günümü neden sordun?”', to: 'a7b', set: 'kaan_supheli' },
        { t: 'Ece’yi öne çıkar: “Bu Ece. Bugün gösteri solosu için seçmeye giriyor.”', to: 'a7b', set: 'ece_tanisti', guven: { ece: +1 } }] },

    a7b: { set: 'sokak', on: ['ece', 'kaan'], lines: [
      ['kaan', 'Sevinmeli. Bence. Ama ben taraflıyım.', 'kaan_flort'],
      [N, 'Kaan yanında yürümeye başlıyor, kolları neredeyse koluna değiyor. Ece arkanızda kalıyor.', 'kaan_flort'],
      ['kaan', 'Sınıfta herkesin adını öğreniyorum. Sırayla. Senin sıran gelmişti. Bu kadar.', 'kaan_supheli'],
      [N, 'Yalan söylüyor. Nereden bildiğini bilmiyorsun ama biliyorsun. Bir de şunu biliyorsun: hiç iyi yalan söyleyemiyor.', 'kaan_supheli'],
      ['kaan', 'Solo mu? Ne söyleyeceksin?', 'ece_tanisti'],
      [N, 'Ece şarkının adını söylüyor. Kaan nakaratı mırıldanıyor ve tam Ece’nin sesinin çatladığı yerde o da duruyor, gülüyor: “Orası zor.”', 'ece_tanisti'],
      [N, 'Kaan bir ara dönüp “Kahveyi nasıl içersin?” diye soruyor. “Orta” diyorsun. “Ben sade. Anlaşamayacağız demek” diyor.'],
      ['kaan', 'Teneffüste görüşürüz. Bu arada bir şey sorabilir miyim? Anneannen, kahveyi hâlâ bakır cezvede mi pişiriyor?']],
      next: 'a8' },

    a8: { set: 'bahce', on: ['defne', 'ece', 'kaan'], soru: 'Defne’ye ne yapacaksın?', lines: [
      [N, 'Sen cevap veremeden okul zili çalıyor ve Kaan merdivenlerde kalabalığa karışıyor.'],
      [N, 'Okul bahçesindeki çınarın altında, bankta Defne Aksoy oturuyor. Saçında bordo bir kurdele, kucağında bir termos.'],
      [N, 'Termostan çay değil kahve dolduruyor ve kahveyi bir karton bardağa değil, kenarı yaldızlı, mineli küçük bir fincana koyuyor.'],
      [N, 'Fincanı tanıyorsun. Desenini, kulpunun kıvrımını, yaldızın aşındığı yeri. Kesendeki fincanın ikizi bu, kadifedeki boş yuvanın şekli.'],
      ['defne', 'Günaydın. İyi ki doğdun, bu arada. Dün gece çok güzel bir dilek tuttun.'],
      ['ece', 'Sen neden bahsediyorsun?'],
      ['defne', 'Seçmeden, Ece. Seçmeden bahsediyorum. Bol şans. Gerçekten.'],
      [N, 'Bahçenin öteki ucunda Kaan duruyor ve Defne’ye bakıyor, Defne de ona. Aralarından geçen bakış iki yabancının bakışı değil.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Ne dileği?', y: 0, cevap: 'Sen bilirsin.' }, { t: '(yutkun)', y: 0 }, { t: 'Sana ne?', y: -1, cevap: 'Bana çok şey.' }] }],
      ipucu: 'İkiz fincan, ikiz sorular. Kime soracaksın?',
      choices: [
        { t: 'Fincanını sor: “Güzel fincan. Nereden aldın?”', to: 'a8b', set: 'defne_soruldu', delil: 'ikiz_fincan', guven: { defne: +1 } },
        { t: 'Kaan’ın yanına git: “Bu kızı tanıyor musun?”', to: 'a8b', set: 'kuzen_ogrendi', guven: { kaan: +1 } },
        { t: 'Ece’nin koluna gir, Defne’yi duymamış gibi yürü.', to: 'a8b', guven: { ece: +1, defne: -1 } }] },

    a8b: { set: 'bahce', on: ['defne?defne_soruldu', 'kaan?kuzen_ogrendi', 'ece'], lines: [
      ['defne', 'Babaannemden. O da kendi arkadaşından almış, çok eskiden. Arkadaşı ona bir şey borçluymuş. Hâlâ borçlu.', 'defne_soruldu'],
      ['defne', 'Seninki de anneannenden, değil mi? İkisi aynı fırından çıkmış. Biri ne duyarsa öteki de duyar.', 'defne_soruldu'],
      ['kaan', 'Defne mi? Tanıyorum. Kuzenim. Babalarımız kardeş.', 'kuzen_ogrendi'],
      ['kaan', 'Ona bakma. Yani bak, ama dikkatli bak. Bizim ailede herkes bir şeyler bilir. Defne biraz fazlasını.', 'kuzen_ogrendi'],
      [N, 'Defne’nin kalktığı yerde, bankın altında kahve lekeli, buruşturulmuş bir peçete duruyor. Lekenin şekli bir fincan ağzı gibi yuvarlak ve ortasında bir harf var: senin adının baş harfi.'],
      [N, 'Zil ikinci kez çalıyor: matematik, konferans salonunda, bütün şubeler birlikte.']],
      next: 'f1kaan' },

    f1kaan: { set: 'bahce', mood: 'normal', on: ['kaan'], soru: 'Kaan’a hangi kelimeyi söyleyeceksin?', lines: [
      [N, 'Konferans salonunun kapısında kuyruk. Kaan duvara yaslanmış, tek kulaklığı takılı, bileğindeki boncuğu parmaklarının arasında çeviriyor.'],
      [N, 'Kulaklığı çıkarıp sana uzatıyor. İçinden eski bir radyo şarkısı geliyor. Anneannenin radyosundaki nakarat.'],
      ['kaan', 'Babaannemin. Her sabah açar. Bu şarkıyı bilen bir tek o kaldı sanıyordum.'],
      ['kaan', 'Bir şey soracağım. Garip bir soru. Bugün en çok hangi kelimeyi söyledin?'],
      [N, '“Ne alaka?” diyorsun. Kaan gülümsüyor ama boncuk durmuyor.'],
      ['kaan', 'Söyle hadi. Bir kelime. Kimse duymadan.']],
      ipucu: 'Kaan bir kelimenin peşinde. Ona doğrusunu mu söyleyeceksin, hiçbirini mi?',
      choices: [
        { t: '“Hayır. Bugün herkese hayır dedim.”', to: 'f1kaan2', set: 'f1_kaan_hayir', guven: { kaan: +1 } },
        { t: '“Tamam. Ben hep tamam derim.”', to: 'f1kaan2', set: 'f1_kaan_tamam' },
        { t: '“Söylemem. Kelimelerim bende kalsın.”', to: 'f1kaan2', set: 'f1_kaan_sir', guven: { anne: +1 } }] },

    f1kaan2: { set: 'bahce', mood: 'normal', on: ['kaan'], lines: [
      [N, 'Kaan’ın boncuğu bir an duruyor. Sonra ters yöne dönmeye başlıyor.', 'f1_kaan_hayir'],
      ['kaan', 'Hayır mı? Hm. İyi kelime. Bu hafta onu cebinde sakla.', 'f1_kaan_hayir'],
      ['kaan', 'Tamam mı? Emin misin? Bence bugün başka bir kelimeyi çok söyledin. Neyse.', 'f1_kaan_tamam'],
      ['kaan', 'Akıllısın. Babaannem de öyle der: kelimeni cebinde taşı, ağzında değil.', 'f1_kaan_sir'],
      [N, 'Kuyruk ilerliyor. Kapıdan girerken Kaan’ın kulaklığından o nakaratın son notası taşıyor.']],
      next: 'a9' },

    a9: { set: 'gazino', mood: 'gergin', on: ['hoca', 'kaan'], soru: 'Kâğıda ne yazacaksın?', lines: [
      [N, 'Konferans salonunda sahnenin kırmızı perdesi kapalı ve önüne aralarında boşluk bırakılmış sıralar dizilmiş.'],
      ['hoca', 'Telefonlar kutuya. Kalemler masaya. Konuşan, bakan, iç çeken kâğıdını verir çıkar.'],
      [N, 'Kâğıdı çeviriyorsun. On iki cevap kafanda hazır. Ama sadece onlar değil: arka sıradaki çocuk dördüncüde takılacak, Nurhan Hoca öğlen mercimek yiyecek, kâğıtların kenarına şiir yazıyor.', 'k1_dilek_sinav'],
      [N, 'Kâğıdı çeviriyorsun ve kafan bembeyaz. Fincanı dün gece ters çevirdin, cevaplar gitti.', 'ters_cevirdi'],
      [N, 'Kâğıdı çeviriyorsun: on iki soru, on iki cevap, kafanda tam yerlerinde, ne bir fazla ne bir eksik.', 'k1_dilek_dikkatli'],
      [N, 'Kâğıdı çeviriyorsun: türev, ve kafan bembeyaz. Dün gece cevapları değil, Ece’nin sesini diledin.', 'k1_dilek_ses'],
      [N, 'Kaan kalemini masaya bırakıp hiç yazmıyor. Kâğıdının köşesine bir fincan, fincanın içine küçük bir kalp ve kalbin ortasından geçen bir çizik çiziyor.'],
      [N, 'Sapın üstündeki kalbin aynısı bu, S ile N’nin arasındaki. Sen o kalbi dün gece gördün. Kaan’ın nereden gördüğünü bilmiyorsun.', 'harfleri_gordu'],
      [N, 'Nurhan Hoca sıranın tarafına yürüyor. Topuk sesleri yaklaşıyor, yavaşlıyor ve tam arkanda duruyor.']],
      ipucu: 'Bildiğin her şey senin mi?',
      choices: [
        { t: 'Yalnızca kendi bildiğini yaz, kalanını boş bırak.', to: 'a9b', set: 'durust', guven: { anne: +1 } },
        { t: 'Ne biliyorsan yaz, hepsini, hiçbir boşluk bırakmadan.', to: 'a9b', set: 'hepsini_yazdi' },
        { t: 'Kâğıdın köşesine yaz, Kaan’a göster: “Bu kalbi nereden biliyorsun?”', to: 'a9b', set: 'kaana_not', guven: { kaan: +1 } }] },

    a9b: { set: 'gazino', on: ['hoca', 'kaan'], lines: [
      [N, 'Kalemin kâğıtta yalnızca bildiğin yerlerde yürüyor ve kalanı bembeyaz kalıyor.', 'durust'],
      [N, 'Kalemin durmadan yürüyor. On iki soru, on iki temiz çözüm, tek bir silinti yok. Bitirdiğinde salonun yarısı hâlâ ikinci sorudaydı.', 'hepsini_yazdi'],
      ['hoca', 'Bitti mi? Bu kadar çabuk? Ver bakayım.', 'hepsini_yazdi'],
      [N, 'Nurhan Hoca kâğıdına bakıyor, bir daha bakıyor ve gözlüğünü indiriyor. “Çok ilginç” diyor.', 'hepsini_yazdi'],
      [N, 'Kâğıdın köşesine yazıp yırtıyorsun ve kalemle iki sıra öteye itiyorsun. Kaan okuyor ve kulakları kızarıyor.', 'kaana_not'],
      [N, 'Cevabını kendi kâğıdının köşesine yazıp gösteriyor: “Babaannemin cezvesinde de vardı. Teneffüste anlatırım. Söz.”', 'kaana_not'],
      [N, 'Zil çalıyor ve kâğıtlar toplanıyor. Sıralar çekilip duvara dayanıyor, sahne perdesi açılıyor. Aynı salon öğleden sonraki seçmeye hazırlanıyor.'],
      [N, 'Nurhan Hoca kapıda durup arkandan “Sonuçlar pazartesi” diye sesleniyor, sonra daha alçak sesle, kendi kendine ekliyor: “Bazıları daha erken.”']],
      next: 'a10' },

    a10: { set: 'gazino', on: ['ece', 'defne', 'kaan'], sure: 10, soru: 'Ece nakaratın başında. Ne yapacaksın?', lines: [
      [N, 'Sahnede tek bir mikrofon var. İlk Defne çıkıyor. Kurdelesini çözüp mikrofonun ayağına bağlıyor, sonra söylüyor.'],
      [N, 'Sesi temiz, keskin, ölçülü. Kimse kıpırdamıyor ve bitirdiğinde kimse alkışlamayı akıl edemiyor, sonra herkes birden alkışlıyor.'],
      [N, 'Ece’nin adı okunuyor. Kalkarken fısıldıyor: “Yüksek yerde bana bak. Sadece bana bak. Başka hiçbir yere değil.”'],
      [N, 'Ece ilk notayı veriyor ve salonun camları zangırdıyor. Dünyanın en güzel sesi. Öğretmenlerin kalemleri elinden düşüyor.', 'k1_dilek_ses'],
      [N, 'Ece’nin sesi titriyor. İlk kıtayı geçip nakarata yaklaşıyor ve yüksek yere geldiğinde gözlerini kapatıp nefesini tutuyor.', '!k1_dilek_ses'],
      [N, 'Ece nakaratın başında, mikrofonun önünde duruyor. Gözleri salonun ortasında seni arıyor. Defne en ön sırada bacak bacak üstüne atmış, bekliyor.']],
      ipucu: 'Ece’nin yanında durmak da, yanından ayrılmak da bir şey söyler.',
      choices: [
        { t: 'Sahneye çık, Ece’nin yanında ikinci sesi tut.', to: 'a10b', set: 'duet', adim: 'f1_cezve.secme', guven: { ece: +1 }, toast: 'Ece elini tuttu.' },
        { t: 'En arka sıradan işaretinizi yap: iki kısa, bir uzun.', to: 'a10b', set: 'isaret', varsayilan: true, adim: 'f1_cezve.secme', guven: { ece: +1 } },
        { t: 'Ece’yi bırak, salondan sessizce çıkan Kaan’ın peşine takıl.', to: 'a10b', set: 'kaan_pesinde', guven: { kaan: +1, ece: -1 }, toast: 'Ece seni sahneden gördü.' }] },

    a10b: { set: 'gazino', on: ['ece', 'defne'], lines: [
      [N, 'Sahneye çıkıyorsun ve kimse seni durdurmuyor. Ece’nin yanına geçip nakaratın altındaki sesi tutuyorsun. Sesin kötü, ama oradasın.', 'duet'],
      [N, 'Arka sıradan iki elinle masaya vuruyorsun: iki kısa, bir uzun. Ece’nin gözleri seni buluyor, nefesini bırakıyor ve nakarata giriyor.', 'isaret'],
      [N, 'Yüksek yerde sesi yine çatlıyor, ama bu sefer durmuyor. Çatlağın içinden geçip devam ediyor.', 'isaret'],
      [N, 'Kapıdan çıkarken arkandan Ece’nin sesi geliyor. Nakaratın başı, sonra bir sessizlik, sonra bir ses daha. Dönüp bakmıyorsun.', 'kaan_pesinde'],
      [N, 'Koridorda Kaan yok, yalnızca yere düşmüş bir mavi boncuk var. Avucuna alıyorsun. Hâlâ ılık.', 'kaan_pesinde'],
      [N, 'Seçme bitiyor ve müzik öğretmeni sonuçları pazartesi asacağını söylüyor. Defne çantasını omzuna atıp önce Ece’ye, sonra sana bakıyor.'],
      ['defne', 'Pazartesi görürüz. Ya da ondan önce. Kelimeler bazen erken gelir.'],
      [N, 'Ece sana kopan bağcığın yarısını uzatıyor: “Al. Bunu ben bağlayamıyorum zaten. Sen bir şey bağlarsın belki.”']],
      next: 'a11' },

    a11: { set: 'bahce', mood: 'gece', on: ['kaan'], soru: 'Fotoğrafı alacak mısın?', lines: [
      [N, 'Akşamüstü bahçe boşalmış ve çınarın gölgesi bankın üstüne uzanmış. Kaan bankta oturuyor, defteri kapalı, dizlerinin üstünde.'],
      [N, 'Kaan defterini açıp sayfalarının arasından bir fotoğraf çıkarıyor. Köşeleri kıvrılmış, siyah beyaz bir fotoğraf bu: okul önlüklü iki kız bir sahnenin önünde kol kola duruyor. Biri elinde bakır bir cezve, öteki mineli bir fincan tutuyor.'],
      [N, 'Cezveyi tutan kızı tanıyorsun. Gözlüğü yok, saçı kısa, ama o.'],
      ['kaan', 'Arkasında yazıyor. Saniye ve Nermin. Okul gösterisi. 1974.'],
      ['kaan', 'Nermin benim babaannem. Yokuşun sonundaki yeşil kapılı evde oturan. Elli yıldır o bahçe kapısından dışarı adım atamayan.'],
      ['kaan', 'Elli yıl önce bir dilek tutuldu. O günden beri babaannem bahçe kapısına her yürüdüğünde bir şey oluyor. Bir kere taksi kapıda bekliyordu, eşikte bayıldı. Doktorlar bir şey bulamadı.'],
      [N, 'Kaan fotoğrafı ikinizin arasına koyuyor, rüzgâr köşesini kaldırıyor. İkiniz aynı anda bastırıyorsunuz. Parmaklarınız üst üste, anneannenle Nermin’in arasında.'],
      [N, 'Boncuğu avucunda tutup ona uzatıyorsun. Kaan önce boncuğa, sonra sana bakıyor: “Bunu kaybetmeyi hiç düşünmemiştim.”', 'kaan_pesinde']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Anneannem mi?', y: 0, cevap: 'O. On altı yaşında.' }, { t: '(fotoğrafa dokun)', y: 1 }] }],
      ipucu: 'Bu fotoğraf iki ailenin elli yıllık sırrı. Hangisinin yanında duracaksın?',
      choices: [
        { t: 'Fotoğrafı al, ışığa tut, iki kızın yüzüne uzun uzun bak.', to: 'a12', set: 'foto_sende', delil: 'eski_fotograf', guven: { kaan: +1 } },
        { t: 'Fotoğrafı geri it: “Anneanneme sormadan seni dinlemem.”', to: 'a12', set: 'anneye_sadik', guven: { anne: +1 } }] },

    a12: { set: 'bahce', mood: 'gece', on: ['kaan'], son: true, lines: [
      [N, 'Fotoğrafı ışığa tutuyorsun. Anneannenin on altı yaşındaki yüzü gülüyor, Nermin’inki de. İkisinin arasında, fincanın içinde minicik bir kalp parlıyor.', 'foto_sende'],
      [N, 'Fotoğrafı ona geri itiyorsun ve Kaan itiraz etmiyor. Fotoğrafı defterine koyarken bir an duraksıyor, sonra sayfayı çok yavaş kapatıyor.', 'anneye_sadik'],
      ['kaan', 'Kurumuş bir dilek ancak o cezveyle bozulur. Babaannem öyle diyor. Sahibinin eliyle.'],
      ['kaan', 'Biliyorum, sormaya hakkım yok. Daha bu sabah tanıştık. Ama soracağım.'],
      ['kaan', 'Cezveyi bana bir günlüğüne verir misin?'],
      [N, 'Ağzını açıyorsun, hayır diyeceksin. Dudakların kıpırdıyor, dilin damağına değiyor, ama ses çıkmıyor.'],
      [N, 'Başka kelimeler var, ağzında hazır, sıra sıra: bekle, dur, sonra. Ama hiçbiri o değil. O kelimenin yerinde kadifedeki boş yuva gibi bir boşluk var, şekli duruyor, kendisi yok.'],
      [N, 'Telve kuruyunca bir şey alıyor. Anneannen bunu söylemişti, ya da söylemeye çalışmıştı. Bir fincan, bir dilek ve bir kelime.'],
      ['kaan', 'Bir şey söyleyecek misin?']],
      gelecek: 'Gelecek bölümde: Bedeli Olan Dilek. “Hayır” diyemeyen birinden her şey istenebilir.' }
  }
};
