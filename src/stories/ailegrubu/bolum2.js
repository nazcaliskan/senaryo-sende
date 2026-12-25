import { N } from '../_ortak.js';

// Aile Grubundan Çıkılmaz · Bölüm 2: "Eşikte Yedi Yıl"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/AILEGRUBU_KANON.md
// Bayramın ilk günü Kuzguncuk'ta anneannenin evi: parmaklıkta "Satılık" levhası, Turgut Dayı'nın emlakçısı, Ege yedi yıl sonra.
// Mekânlar: kuzguncuk (bahçe, sokak), kuzguncuk_oda (alt kat), iskele (gece).
// KARAKTERLER: anneanne, anne, baba, selin, onur, turgut, sevim, ege, alaz, arda.
// Okunan önceki bayraklar: k1_baba_ort / k1_baba_soyle, k1_foto_alaz / k1_foto_fethi, g1_gorudu, a8_ege_yaz, a4_alaz_bayram, g1_hamur, arda_koz.
// Büyük kararlar: k2_tabela_sok / k2_tabela_birak (b0), k2_gece_ege / k2_gece_alaz (b6).
// Sonraki bölümlerin okuduğu küçük bayraklar: g2_defter (alt kattaki mavi defteri gördün), hile_ortak.

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  gorevler: [
    { id: 'a2_esik', ad: 'Eşikte yedi yıl', alt: 'Anneannenin evi satılık, Ege kapıda. Bayramı kimse kırılmadan bitir.',
      adimlar: [{ id: 'defter', ad: 'Alt katta saklanan şeyi bul' }, { id: 'okey', ad: 'Okey masasından sağ çık' }, { id: 'selin', ad: 'Selin’in gece mesajına cevap ver' }], gerek: 2,
      odul: { guven: { selin: +1 }, not: 'Selin sana daha çok güveniyor · ipucu: Ege yedi yıl önce birine bir zarf verdi.' } }],
  onceki: [
    ['Babanın fırın mesajını sildin. Annen fırını iki aydır biliyormuş ama o mesajı hiç görmedi.', 'k1_baba_ort'],
    ['Annene babanın mesajını gösterdin. Evde bayram soğuk başladı.', 'k1_baba_soyle'],
    ['Düğünün fotoğrafçısı Alaz oldu.', 'k1_foto_alaz'],
    ['Fethi Bey’i seçtin; Alaz onun ikinci makinesi.', 'k1_foto_fethi'],
    ['Ege’nin mesajını yine Görüldü’de bıraktın.', 'g1_gorudu']],
  nodes: {
    g2soguk: { set: 'kuzguncuk', soguk: true, lines: [
      [N, 'Kuzguncuk’ta yokuşun tepesinde mavi ahşap bir ev. Parmaklığa kırmızı bir levha asılmış.'],
      [N, 'Levhada kocaman harflerle “SATILIK” yazıyor. Birisi onu bir çamaşır mandalıyla tutturmuş.'],
      [N, 'Rüzgâr çıktıkça levha parmaklığa çarpıyor. Evin içinde kimse bunu duymuyor ya da duymamış gibi yapıyor.']],
      next: 'b0' },

    b0: { set: 'kuzguncuk', bolum: 'Bölüm 2 · Eşikte Yedi Yıl', on: ['anne', 'baba', 'turgut'], soru: 'Levhayı ne yapacaksın?', lines: [
      [N, 'Bayramın ilk günü, saat üç. Elinizde baklava tepsisi ve çiçekle yokuşu çıkıyorsunuz.'],
      [N, 'Annenle baban yan yana yürüyor ama aralarında bir kişi sığacak kadar boşluk var.', 'k1_baba_soyle'],
      [N, 'Baban ikide bir telefonuna bakıyor. Gruptaki “Bu mesaj silindi” satırı hâlâ orada.', 'k1_baba_ort'],
      [N, 'Kapıya varınca levhayı görüyorsunuz. Annen olduğu yerde duruyor.'],
      [N, 'Bahçe kapısında Turgut Dayı bekliyor: gri ceket, kırmızı kravat, elinde bir kutu lokum. Yanında takım elbiseli bir adam var.'],
      ['turgut', 'Bayramınız kutlu olsun! Bu Cemil Bey, eski bir dostum. Bayram ziyaretine geldi.'],
      [N, 'Cemil Bey’in elinde bayram şekeri yok, bir dosya var. Dosyanın kapağında “Kuzguncuk, müstakil, 3 kat” yazıyor.'],
      ['anne', 'Turgut. Bu levhayı annem mi astı, sen mi?']],
      ipucu: 'Levha bir evin kaderini değil, kimin söz hakkı olduğunu soruyor.',
      choices: [
        { t: 'Mandalı aç, levhayı indir ve Turgut Dayı’nın eline tutuştur.', to: 'b0b', set: 'k2_tabela_sok', guven: { aile: +1 },
          buyuk: 'Levhayı herkesin önünde indirdin. Turgut Dayı bunu unutmayacak.' },
        { t: '“Levhaya dokunmayalım. Önce anneannem ne diyor, onu dinleyelim.”', to: 'b0b', set: 'k2_tabela_birak', guven: { selin: +1 },
          buyuk: 'Levha yerinde kaldı. Kararı anneanneye bıraktın.' }] },

    b0b: { set: 'kuzguncuk', on: ['anne', 'turgut', 'anneanne'], lines: [
      [N, 'Levha elinde biraz ağır geliyor. Turgut Dayı onu alıyor ama ne yapacağını bilemiyor; sonunda ceketinin altına sıkıştırıyor.', 'k2_tabela_sok'],
      ['turgut', 'Gençler hep böyle. Sonra pişman olursunuz, ben söyleyeyim.', 'k2_tabela_sok'],
      [N, 'Annen bir an sana bakıyor. Sonra hafifçe başını sallıyor.', 'k2_tabela_sok'],
      [N, 'Levha parmaklıkta kalıyor. Cemil Bey sana minnettar bir gülümsemeyle bakıyor ve dosyasını koltuğunun altına alıyor.', 'k2_tabela_birak'],
      [N, 'Annen dudaklarını büzüyor ama itiraz etmiyor. “Annem ne derse o” diyor. “Şimdilik.”', 'k2_tabela_birak'],
      [N, 'Kapı açılıyor. Anneannen saçında mavi bir tarak, yakasında eski bir broşla eşikte duruyor.'],
      ['anneanne', 'Hoş geldiniz. Ayakkabıları çıkarın, terlikler orada. Yeşil iplikli olan senin, kuzum, unutmadım.']],
      next: 'b0c' },

    b0c: { set: 'kuzguncuk', on: ['anneanne', 'turgut'], lines: [
      [N, 'Anneannen seni mutfağa çekiyor. Ocakta iki cezve var, tezgâhta bir tuzluk ve bir şekerlik yan yana duruyor.'],
      ['anneanne', 'Cemil Bey’in kahvesini sen yap. Biz eskiden istemediğimiz misafirin kahvesine tuz atardık. Sonra bir daha gelmezdi.'],
      [N, 'Kapı aralığından bahçe görünüyor. Cemil Bey bir metreyle erik ağacının gövdesini ölçüyor, Turgut Dayı da not alıyor.'],
      ['anneanne', 'Ben bir şey demedim ama. Kahve senin elinden çıkacak.']],
      ipucu: 'Bir fincan kahve bu bahçede kimin misafir, kimin ev sahibi olduğunu söyleyebilir.',
      choices: [
        { t: 'Cemil Bey’in fincanına bir tutam tuz at.', to: 'b1', set: 'g2_kahve_tuz' },
        { t: 'Bol köpüklü, orta şekerli yap. Misafir misafirdir.', to: 'b1', set: 'g2_kahve_seker' },
        { t: 'İki fincanı da tuzsuz yap, tuzluğu Turgut Dayı’nın fincanının yanına koy.', to: 'b1', set: 'g2_kahve_turgut' }] },

    b1: { set: 'kuzguncuk', on: ['anneanne', 'anne', 'baba', 'selin', 'turgut'], lines: [
      [N, 'Bahçede erik ağacının altına bayram masası kurulmuş. Örtüde yıllar önce dökülmüş bir kahvenin lekesi duruyor; anneannen hiç değiştirmemiş.'],
      [N, 'Ağacın dalında dedenin çaktığı bir çivi var, çiviye bir kova asılı. Kovanın içine bir kuş yuva yapmış.'],
      [N, 'Baban baklava tepsisini masaya koyuyor. Anneannen bir dilim alıyor, ısırıyor ve bir süre çiğnemeden duruyor.'],
      ['anneanne', 'Bu Zafer’in fırınının baklavası. Bunu kırk yıl sonra yedim. Nihat, nereden buldun bunu?'],
      [N, 'Masada kimse kıpırdamıyor. Baban sana bakıyor.', 'k1_baba_ort'],
      [N, 'Annen çatalını bırakıyor. Bu hikâyeyi biliyor ama ilk kez başkasının ağzından duyuyor.', 'k1_baba_soyle']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Nereden bildin?', y: 0, cevap: 'Ben o hamurun kokusunu kırk yıl unutmadım.' }, { t: '(babana bak)', y: 0 }] }],
      ipucu: 'Baklava kimin elinden çıktıysa, bu sofrada bir sırrın yarısı ortaya çıktı.',
      choices: [
        { t: 'Babanın yerine sen söyle: “Fırın yeniden açıldı anneanne. Babam açtı.”', to: 'b1b', set: 'b1_sen_soyle', guven: { aile: +1, koz: +1 } },
        { t: 'Babana başınla işaret et: anlat.', to: 'b1b', set: 'b1_baba_anlat', guven: { aile: +1 } },
        { t: 'Konuyu değiştir: “Erik bu yıl çok olmuş ha?”', to: 'b1b', set: 'b1_degistir' }] },

    b1b: { set: 'kuzguncuk', on: ['anneanne', 'baba', 'turgut'], lines: [
      [N, 'Baban kızarıyor. Anneannen ise gülüyor; bu evde yıllardır duyulmamış bir kahkaha.', 'b1_sen_soyle'],
      ['baba', 'Emekli ikramiyesiyle, Saniye Hanım. Kırk yıl kapalı kaldı. Yeter dedim.', 'b1_baba_anlat'],
      [N, 'Anneannen erikleri saymaya başlıyor. Kimse bir şey sormuyor ama herkes babana bakıyor.', 'b1_degistir'],
      ['turgut', 'Fırın ha? Nihat enişte, sen bu işlere girdiysen biz de bir şeyler konuşuruz, değil mi?'],
      [N, 'Kapının önünden bir motor sesi geliyor. Ardından bir kadının yüksek sesle konuştuğu duyuluyor: “Evet canlarım, şu an dünürlerdeyiz!”'],
      [N, 'Sevim Hanım, Onur’un annesi, elinde çubuğa takılı bir telefonla bahçe kapısından giriyor. Arkasından Onur, onun arkasından da Ege giriyor.']],
      next: 'b2' },

    b2: { set: 'kuzguncuk', on: ['sevim', 'onur', 'ege'], lines: [
      ['sevim', 'Yüz on dört kişi izliyor! Herkes el sallasın! Saniye Hanım, siz de!'],
      [N, 'Anneannen kameraya bakmıyor. Gözü kapıda duran uzun boylu, kısa saçlı adamda.'],
      [N, 'Ege. Boynunda siyah bir kulaklık var. Kulak yastığında lisede senin yapıştırdığın yarım bir kaset çıkartması hâlâ duruyor.'],
      ['ege', 'Merhaba. Bayramın kutlu olsun?'],
      [N, 'Her cümlesinin sonunu hâlâ bir soruymuş gibi kaldırıyor. Sol ayağını içe basıyor. Yedi yıl hiçbir şeyi değiştirmemiş.'],
      [N, 'Elinde bir kutu var. Kutunun üstünde “lokum değil” yazıyor.', 'a8_ege_yaz'],
      [N, 'Elleri boş. Seninle göz göze gelince bakışını hemen yere indiriyor.', 'g1_gorudu']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hoş geldin.', y: 1, ifade: 'gulumse', cevap: 'Hoş buldum. Değil mi?' }, { t: '(başınla selam ver)', y: 0 }, { t: 'Geç kaldın.', y: -1, cevap: 'Yedi yıl mı?' }] }],
      next: 'b2k' },

    b2k: { set: 'kuzguncuk', on: ['onur', 'sevim', 'anneanne'], lines: [
      [N, 'Komşunun sarman kedisi duvardan atlıyor ve dosdoğru Onur’un kucağına yerleşiyor. Onur kıpırdamıyor.'],
      ['onur', 'Ne tatlı efendim. Çok tatlı.'],
      [N, 'Gözleri sulanmaya başlamış. Bir elini cebindeki mendile atıyor, öbür eliyle kediyi sevmeye devam ediyor.'],
      ['sevim', 'Onur, kediyle bir poz! Veteriner oğlum, hayvanlar ona bayılır!'],
      [N, 'Telefon Onur’a dönüyor. Onur hapşırığını tutmaya çalışıyor ve kulakları kıpkırmızı oluyor.']],
      ipucu: 'Onur bir şey saklıyor ve kamera tam üstünde. Ona yardım etmek senin elinde.',
      choices: [
        { t: 'Kediyi Onur’un kucağından al: “Bu benim kedim, kıskanırım.”', to: 'b3', set: 'g2_onur_kedi' },
        { t: 'Sevim Hanım’ın önüne geç: “Önce anneannemle çekin, bayram!”', to: 'b3', set: 'g2_onur_yayin' },
        { t: 'Karışma. Onur kendi başının çaresine baksın.', to: 'b3', set: 'g2_onur_bos' }] },

    b3: { set: 'kuzguncuk', on: ['alaz', 'selin', 'ege'], lines: [
      [N, 'Kapıdan biri daha giriyor. Alaz, iki makinesiyle ve ter içinde. Yokuşu koşarak çıkmış.'],
      ['alaz', 'Aile portresi! Söz verdim, geldim. Kimse kıpırdamasın, ışık tam şimdi güzel.', 'a4_alaz_bayram'],
      ['alaz', 'Ablan form doldurttu, gelmesem ayıp olurdu. Aile portresi, tablonun on ikinci satırı.', '!a4_alaz_bayram'],
      [N, 'Fethi Bey de arkasından yavaş yavaş geliyor. Titreyen eliyle bir sandalyeye tutunup oturuyor ve Alaz’a “Sen çek” diyor.', 'k1_foto_fethi'],
      [N, 'Alaz herkesi erik ağacının altına diziyor. Herkes bir yandan telefonuna bakıyor; yalnızca anneannen dosdoğru makineye bakıyor.'],
      [N, 'Ön sırada iki boşluk kalmış: biri Ege’nin yanında, biri anneannenin yanında. Alaz da makinenin arkasından “Bir kişi bana yardım etse, reflektörü tutacak” diye sesleniyor.']],
      ipucu: 'Bir aile fotoğrafında nerede durduğun, yıllar sonra o fotoğrafa bakan herkese bir şey söyler.',
      choices: [
        { t: 'Ege’nin yanına geç.', to: 'b3f', set: 'g2_foto_ege' },
        { t: 'Anneannenin yanına otur, elini tut.', to: 'b3f', set: 'g2_foto_anneanne' },
        { t: 'Reflektörü al, Alaz’ın yanına geç.', to: 'b3f', set: 'g2_foto_alaz' }] },

    b3f: { set: 'kuzguncuk', on: ['alaz', 'anneanne', 'ege'], lines: [
      [N, 'Ege’nin yanında durunca omzu omzuna değiyor. İkiniz de bir santim kenara çekiliyorsunuz ve yine değiyor.', 'g2_foto_ege'],
      [N, 'Anneannen elini sıkıca tutuyor. Parmakları soğuk, yüzüğü gevşek; kameraya bakarken başparmağıyla elinin üstünü okşuyor.', 'g2_foto_anneanne'],
      [N, 'Reflektörü tutuyorsun. Alaz “Biraz sola, biraz daha” diyor, sonra fısıldıyor: “Işık tam senin yüzüne düşüyor ama sen karede yoksun.”', 'g2_foto_alaz'],
      [N, 'Deklanşör sesi geliyor. Sonra bir daha, bir daha. Alaz makinenin ekranına bakıp kaşlarını kaldırıyor.'],
      [N, 'Fotoğraftan sonra anneannen seni kolundan çekiyor. “Alt kattan kolonyayı getir” diyor. “Dedenin odasında. Merdivenlere dikkat.”']],
      next: 'g2ara' },

    g2ara: { set: 'kuzguncuk_oda', lines: [
      [N, 'Alt kat dedenin odasıymış. Kırk yıldır kimse oturmamış; eşyaların üstünde beyaz çarşaflar var.'],
      [N, 'Yedinci basamak gıcırdıyor. Duvarda yaprağı hiç koparılmamış eski bir takvim asılı.']],
      ipucu: 'Bu odada bir şey kolonyadan daha çok saklanıyor. Kilitli olmayan ama açılmayan bir yerde.',
      oyun: { tur: 'ara', soru: 'Alt katta kolonyayı bul. Gözüne başka ne takılıyor?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'tablo', ad: 'Duvardaki tablo', t: 'Tablonun altındaki çıkıntıda dedenin kolonyası duruyor. Kapağını açınca tütün kokusu odaya yayılıyor.' },
          { yer: 'sandik', ad: 'Ahşap raf', t: 'Ahşap rafın alt gözünde tozlu bir kutu. İçinde mavi bir okul defteri; kapağında titrek harflerle “SANİYE” yazıyor. İçi baştan sona A harfleriyle dolu.' },
          { yer: 'kilim', ad: 'Kırmızı abajur', bos: true, t: 'Abajurun kenarında küçük bir yanık izi var. Dede burada sigara içermiş galiba.' },
          { yer: 'kiris', ad: 'Duvar lambası', bos: true, t: 'Duvar lambasının yanına bir gitar askısı çakılmış. Askı boş.' },
          { yer: 'afis', ad: 'Lambader', bos: true, t: 'Lambaderin direğine eski bir konser bileti bantlanmış. Arkasında küçük harflerle “Hikmet, ikinci gitar” yazıyor.' }],
        sonucMetni: { tamam: 'Kolonyayı aldın. Mavi defteri de gördün ama kimseye söylemedin.', eksik: 'Yukarıdan annen sesleniyor. Kolonyayı kapıp çıkıyorsun.' } },
      choices: [
        { t: 'Kolonyayı ve mavi defteri buldun.', to: 'b3m', sonuc: 'tamam', adim: 'a2_esik.defter', set: 'g2_defter' },
        { t: 'Kolonyayı buldun.', to: 'b3m', set: 'g2_kolonya' }] },

    b3m: { set: 'kuzguncuk', on: ['anneanne'], lines: [
      [N, 'Kolonyayı mutfağa bırakırken buzdolabında bir kâğıt gözüne çarpıyor. Mıknatısın altında, takvimin arkasına yarı saklanmış.'],
      [N, 'Halk Eğitim Merkezi’nin bir duyurusu. Bir satırın etrafına kırmızı kalemle üç kez daire çizilmiş: “Çarşamba, 19.00.”'],
      [N, 'Satırın ne olduğu yazmıyor; kâğıdın üst yarısı yırtılmış. Alttaki boşluğa biri titrek, büyük harflerle “GİT” yazmış.'],
      [N, 'Bahçeden anneannenin sesi geliyor: “Kuzum, kolonya bulunmadı mı?”']],
      ipucu: 'Kâğıdı birisi hem saklamış hem de her gün göreceği yere asmış.',
      choices: [
        { t: 'Kâğıdın fotoğrafını çek, sonra yerine as.', to: 'b4', set: 'g2_bros_foto' },
        { t: 'Kâğıdı alıp bahçeye götür: “Anneanne, bu ne?”', to: 'b4', set: 'g2_bros_sor' },
        { t: 'Takvimi kâğıdın üstüne iyice çek. Kimse görmesin.', to: 'b4', set: 'g2_bros_sakla' }] },

    b4: { set: 'kuzguncuk', on: ['anneanne', 'turgut', 'sevim'], lines: [
      [N, 'Yukarıda okey masası kurulmuş. Anneannen, Turgut Dayı, Sevim Hanım ve sen.'],
      [N, 'Anneannen taşlarını dizerken kırmızı bir yediyi ıstakanın altından avucuna alıyor. Ojesi tam o taşın renginde.'],
      [N, 'Otuz yıldır hile yaptığı söylenir ama kimse yakalayamamış. Göz göze geliyorsunuz. Anneannen hafifçe göz kırpıyor.', 'g2_defter'],
      [N, 'Otuz yıldır hile yaptığı söylenir ama kimse yakalayamamış. Şimdi sen yakaladın.', '!g2_defter'],
      ['sevim', 'Saniye Hanım, şansınız hep böyle mi? Canlı yayında göstereyim mi?'],
      ['anneanne', 'Göster kızım. Şansa yayın yetmez.']],
      ipucu: 'Anneannenin küçük hilesi bir sır. Sırlar bu ailede ya ortaklık ya kavga çıkarır.',
      choices: [
        { t: 'Masanın altından ona bir kırmızı yedi daha uzat.', to: 'b4b', set: 'hile_ortak', adim: 'a2_esik.okey', guven: { aile: +1 } },
        { t: 'Gülerek: “Anneanne, o yedi senin avucunda!”', to: 'b4b', set: 'hile_yakala', guven: { koz: +1 } },
        { t: 'Hiçbir şey görmemiş gibi oyna.', to: 'b4b', set: 'hile_sus', adim: 'a2_esik.okey' }] },

    b4b: { set: 'kuzguncuk', on: ['anneanne', 'turgut', 'sevim', 'alaz'], lines: [
      [N, 'Anneannen el açıyor. Kazanırken bile sana bakmıyor; ama masanın altında senin dizine iki kez vuruyor.', 'hile_ortak'],
      [N, 'Masa kahkahaya boğuluyor. Sevim Hanım canlı yayında “Yüz kırk izleyici bunu gördü!” diye bağırıyor. Anneannen sana ters ters bakıyor, sonra o da gülüyor.', 'hile_yakala'],
      [N, 'Anneannen kazanıyor, her zamanki gibi. Turgut Dayı taşlarını masaya fırlatıyor.', 'hile_sus'],
      [N, 'Masadan kalktığında Alaz yanına geliyor. Makinenin ekranını sana doğru çeviriyor.'],
      ['alaz', 'Dört karede de aynı şey var. Bak.'],
      [N, 'Dört aile portresinin dördünde de Ege sana bakıyor. Sen ise dördünde de Alaz’ın makinesine bakıyorsun.', '!g2_foto_alaz'],
      [N, 'Dört karenin hiçbirinde yoksun. Ama dördünde de Ege kadrajın dışına, reflektörün tuttuğu yere bakıyor.', 'g2_foto_alaz'],
      ['alaz', 'Sözleşmenin on dördüncü maddesi aile bireylerini kapsıyor. Damadın kardeşi de aile sayılır mı? Hukuken soruyorum.']],
      next: 'b4t' },

    b4t: { set: 'kuzguncuk', on: ['turgut'], lines: [
      [N, 'Turgut Dayı seni bahçenin dibine, erik ağacının arkasına çağırıyor. Elinde yarım kalmış bir lokum var; bir ısırıyor, bir bakıyor.'],
      ['turgut', 'Sen akıllısın. Annem seni dinler. Bu ev ona fazla, görmüyor musun? Merdiven, bahçe, kış gelince soba.'],
      [N, 'Arkadan anneannenin kahkahası geliyor. Okey masasında Sevim Hanım’a bir şey anlatıyor.'],
      ['turgut', 'Müteahhit iki daire veriyor. Biri asansörlü. Annem orada rahat eder. Ben de rahat ederim.'],
      [N, 'Son cümleyi söylerken sesi kısılıyor. Lokumu bitirmeden cebine koyuyor ve kravatını düzeltiyor.'],
      ['turgut', 'Pazartesi gel. Yanımda dur. Bir şey söyleme, yeter.']],
      ipucu: 'Turgut Dayı bir şey saklıyor. Ama ne olduğunu sormak için daha erken olabilir.',
      choices: [
        { t: '“Sen neden bu kadar rahat edeceksin dayı?”', to: 'b4u', set: 'b4_dayi_sor', guven: { aile: +1 } },
        { t: '“Gelmem dayı. Anneannemin evi bu.”', to: 'b4u', set: 'b4_dayi_red' },
        { t: '“Bir düşüneyim.”', to: 'b4u', set: 'b4_dayi_dusun' }] },

    b4u: { set: 'kuzguncuk', on: ['turgut', 'arda'], lines: [
      [N, 'Turgut Dayı bir an duraksıyor. “Benim de bir evim var” diyor, “o da kalsın istiyorum.” Daha fazlasını söylemeden içeri giriyor.', 'b4_dayi_sor'],
      [N, 'Turgut Dayı başını sallıyor. “Sen de annene çekmişsin” diyor ve arkasını dönüyor.', 'b4_dayi_red'],
      [N, 'Turgut Dayı omzuna vurup “Akıllı çocuk” diyor. Dudağındaki pudra şekerini silmeyi unutmuş.', 'b4_dayi_dusun'],
      [N, 'Bahçe duvarının üstünden Arda’nın başı görünüyor. Elinde telefon, yüzünde aptal bir gülümseme.'],
      ['arda', 'Defne bu evi biliyormuş. Kemal Bey’in kuzeninin karısı Nurten Teyze varmış ya, o karşı sokakta oturuyormuş.'],
      [N, 'Arda bunu söyler söylemez dilini ısırıyor. Defne’nin adını yüksek sesle ilk kez söylüyor.'],
      [N, 'Annen mutfak penceresinden bakıyor. Duydu mu duymadı mı, anlamak imkânsız.', 'arda_koz'],
      [N, 'Arda sana yalvaran gözlerle bakıyor. Sen de ona hafifçe başını sallıyorsun.', '!arda_koz']],
      next: 'b4m' },

    b4m: { set: 'kuzguncuk', on: ['anne', 'baba'], lines: [
      [N, 'Mutfakta annen bulaşık yıkıyor, baban kurulamak için havluyu almış. Aynı tezgâhın iki ucundalar.'],
      [N, 'Annen bir tabağı babana uzatıyor ama bırakmıyor. Baban tabağı çekiyor, annen bırakmıyor.', 'k1_baba_soyle'],
      ['anne', 'Kırk yıl önce kapanan fırını açmak için bana sormadın. Ben neymişim bu evde?', 'k1_baba_soyle'],
      [N, 'Annen bir tabağı babana uzatıyor. “Fırını iki aydır biliyorum” diyor. “İkramiyeyi bilmiyordum. Dün sabah gruba ne attın da sildin Nihat?”', 'k1_baba_ort'],
      [N, 'Baban havluyla aynı tabağı üçüncü kez kuruluyor. Sana bakıyor.'],
      ['baba', 'Çocuk bir şey bilmez Gülten.']],
      ipucu: 'İki kişi aynı tezgâhta ama ayrı yerlerde duruyor. Araya girersen birinin tarafını tutmuş olursun.',
      choices: [
        { t: 'Babanın elinden havluyu al: “Baba, sen anlat. Ben kurularım.”', to: 'b5', set: 'g2_mutfak_anlat' },
        { t: 'Annene: “Babam bunu senin için yaptı anne. Dedemin fırını.”', to: 'b5', set: 'g2_mutfak_savun' },
        { t: 'Bir bardak su al, hiçbir şey duymamış gibi çık.', to: 'b5', set: 'g2_mutfak_cik' }] },

    b5: { set: 'kuzguncuk', on: ['turgut', 'anneanne', 'anne'], lines: [
      [N, 'Akşam üstü Cemil Bey gitmek için kalkıyor. Kapıda Turgut Dayı’nın kulağına bir şey fısıldıyor.'],
      [N, 'Cemil Bey kahvesinin yarısını saksıya dökmüş. Giderken dudaklarını mendille siliyor; anneannen ona en tatlı gülümsemesiyle el sallıyor.', 'g2_kahve_tuz'],
      [N, 'Cemil Bey kahvesini sonuna kadar içmiş, fincanı kapatıp falına bakılmasını istiyor. Anneannen fincana bakıp “Yol görünüyor” diyor. “Senin yolun.”', 'g2_kahve_seker'],
      [N, 'Turgut Dayı tuzluğu görmüş. Fincanını eline alıp bir an tuzluğa, bir an sana bakmış; sonra kahvesini tek yudumda içmiş.', 'g2_kahve_turgut'],
      ['turgut', 'Pazartesi saat on birde alıcı geliyor anne. Müteahhit. Bir bakacak, o kadar.'],
      ['anneanne', 'Bakacak. Neye bakacak? Erik ağacına mı?'],
      [N, 'Annen bir şey söyleyecek gibi oluyor, sonra vazgeçip masadaki bardakları toplamaya başlıyor. Bardaklar zaten temiz.'],
      [N, 'Ege kapının yanında bekliyor. Kulaklığını takıp çıkarıyor, takıp çıkarıyor.'],
      [N, 'Alaz makinelerini çantasına koyuyor. Son vapur dokuzu yirmi geçe kalkıyor; Alaz saate bakıp sana dönüyor.'],
      ['ege', 'İskeleye inecek misin? Biraz konuşmak istiyorum. Yedi yıldır istiyorum, aslında?']],
      ipucu: 'Bu gece ya yedi yıl geriye dönersin ya da yeni bir şeye doğru bir adım atarsın. İkisi aynı vapura sığmaz.',
      soru: 'Bu gece kiminle?',
      choices: [
        { t: 'Ege’yle iskeleye in.', to: 'b6e', set: 'k2_gece_ege', guven: { ege: +1 },
          buyuk: 'Ege’yle iskeleye indin. Yedi yıllık konu açıldı.' },
        { t: 'Alaz’la son vapura koş.', to: 'b6a', set: 'k2_gece_alaz', guven: { alaz: +1, ege: -1 },
          buyuk: 'Ege’yi kapıda bırakıp Alaz’la vapura bindin.' }] },

    b6e: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Kuzguncuk iskelesinde kimse yok. Ege bakkaldan son kalan simidi almış, ikiye bölüyor ve yarısını sana uzatıyor.'],
      ['ege', 'Berlin’de bir stüdyoda çalıştım. Başkalarının kayıtlarındaki nefes seslerini siliyordum. Yedi yıl boyunca.'],
      [N, 'Yüzük parmağında solmuş bir iz var. Fark ettiğini görünce elini cebine sokuyor.'],
      ['ege', 'Sana gitmeden önce “Gitmemi ister misin?” diye yazmıştım. Görüldü. Sonra bir mektup yazdım. Elden verdim.'],
      ['ege', 'Selin’e verdim. Sana verecekti. Okudun mu?'],
      [N, 'Hiçbir mektup almadın. Ege bunu yüzünden okuyor ve simidi elinde unutuyor.']],
      ipucu: 'Ege bir cevap bekliyor ama asıl soru Selin’in elinde.',
      choices: [
        { t: '“Hiçbir mektup almadım Ege. Hiç.”', to: 'b7', set: 'b6_mektup_yok', guven: { ege: +1 } },
        { t: '“Korktum. Mektup gelse de korkardım.”', to: 'b7', set: 'b6_korktum', guven: { ege: +1 } },
        { t: '“Sen gittin. Mektup neyi değiştirirdi?”', to: 'b7', set: 'b6_sen_gittin', guven: { ege: -1 } }] },

    b6a: { set: 'iskele', mood: 'gece', on: ['alaz'], lines: [
      [N, 'Vapura son anda yetişiyorsunuz. Alaz nefes nefese iskele tahtalarına tutunuyor, sonra arka güverteye geçip boş bir sıraya oturuyor.'],
      [N, 'Ege’yi kapıda bıraktın. Vapur iskeleden ayrılırken kıyıda kulaklığı elinde bir siluet görüyorsun.'],
      ['alaz', 'Bir fotoğraf göstereyim mi? Kimseye göstermedim.'],
      [N, 'Telefonunda bugünkü aile portresi var. Karenin bir köşesine kırmızı bir daire çizmiş. Dairenin içinde sen varsın ve hiçbir yere bakmıyorsun.'],
      ['alaz', 'Herkes ya telefona ya kameraya bakıyor. Sen başka bir şeye bakıyorsun. Neye bakıyordun?']],
      ipucu: 'Alaz bir şeyi görmüş. Ona doğruyu mu söyleyeceksin, yoksa bir şaka mı yapacaksın?',
      choices: [
        { t: '“Anneanneme. Bu ev satılırsa ona bir şey olur diye korkuyorum.”', to: 'b7', set: 'b6_alaz_ev', guven: { alaz: +1 } },
        { t: '“Sana. Makinenin arkasındaki sana.”', to: 'b7', set: 'b6_alaz_sen', guven: { alaz: +1 } },
        { t: '“Hiçbir şeye. Ben hep böyle bakarım.”', to: 'b7', set: 'b6_alaz_kac' }] },

    b7: { set: 'iskele', mood: 'gece', on: ['ege?k2_gece_ege', 'alaz?k2_gece_alaz'], lines: [
      [N, 'Ege simidin yarısını suya atıyor. Martılar yok; simit bir süre yüzüp batıyor. “Bunu Selin’e sormam lazım” diyor.', 'b6_mektup_yok'],
      [N, 'Ege uzun süre denize bakıyor. “Ben de korktum” diyor. “O yüzden gittim zaten.”', 'b6_korktum'],
      [N, 'Ege ayağa kalkıyor. “Haklısın” diyor. “Ben gittim.” Kulaklığını takıp yokuşa doğru yürüyor.', 'b6_sen_gittin'],
      [N, 'Alaz telefonu cebine koyuyor. “Ben de korkuyorum” diyor. “Benim annem bir evi kaybetti. Bir daha toparlanamadı.”', 'b6_alaz_ev'],
      [N, 'Alaz bir şey diyemiyor. Kulakları kızarıyor ve vapurun düdüğü çalana kadar başka bir yere bakıyor.', 'b6_alaz_sen'],
      [N, 'Alaz gülüyor ama inanmıyor. “Peki” diyor. “Ben yine de daireyi silmiyorum.”', 'b6_alaz_kac'],
      [N, 'Yokuşu yeniden çıkıyorsun. Anneannenin penceresinde ışık yanıyor; perdenin arkasında bir gölge masaya eğilmiş, bir şey yazıyor gibi.'],
      [N, 'Telefonun titriyor. Selin yazıyor.']],
      next: 'g2sohbet' },

    g2sohbet: { set: 'iskele', mood: 'gece', lines: [
      [N, 'Selin’in mesajları birbiri ardına geliyor. Saat on bire geliyor ve Selin bu saatte hiç yazmaz.']],
      ipucu: 'Selin’in bir şey söylemesi zor. Ona kolaylık mı göstereceksin, yoksa üstüne mi gideceksin?',
      oyun: { tur: 'sohbet', kim: 'selin', soru: 'Selin özelden yazıyor.', akis: [
        ['selin', 'neredesin'],
        ['selin', 'iskelede ege ile olduğunu biliyorum. sevim hanım canlı yayın yaptı', 'k2_gece_ege'],
        ['selin', 'vapurdasın. alaz arka güvertede. sevim hanım çekmiş, yayında', 'k2_gece_alaz'],
        { secenek: [
          { t: 'Evet. Bir şey mi oldu?', y: 1, cevap: [['selin', 'olmadı. olacak']] },
          { t: 'Sevim Hanım her şeyi mi yayınlıyor?', y: 0, cevap: [['selin', 'her şeyi. babasının ameliyatını bile']] }] },
        ['selin', 'sana bir gün bir şey anlatacağım. düğünden önce'],
        { secenek: [
          { t: 'Şimdi anlat.', y: -1, cevap: [['selin', 'şimdi olmaz. tablom hazır değil']] },
          { t: 'Hazır olunca. Bekliyorum.', y: 1, cevap: [['selin', 'teşekkür ederim']] }] },
        ['ben', 'İyi geceler abla.']] },
      choices: [
        { t: 'Selin’e kolaylık gösterdin.', to: 'b9', sonuc: 'iyi', adim: 'a2_esik.selin', guven: { selin: +1 } },
        { t: 'Selin’in üstüne gittin.', to: 'b9', sonuc: 'kotu', guven: { selin: -1 } },
        { t: 'Selin’le konuştun.', to: 'b9', adim: 'a2_esik.selin', set: 'g2_selin_orta' }] },

    b9: { set: 'kuzguncuk', mood: 'gece', on: ['anneanne'], lines: [
      [N, 'Anneannen kapıyı sen çalmadan açıyor. Sırtında hırka, elinde kalın camlı gözlüğü var. Gözlüğü takmıyor, yalnızca elinde tutuyor.'],
      ['anneanne', 'Gelsene. Ayakta durma. Bu merdivenler bana artık bir çukur gibi görünüyor, sana nasıl görünüyor bilmem.'],
      [N, 'Mutfak masasının üstünde bir şey var ama anneannen senden önce davranıp üstüne bir bayram örtüsü örtüyor. Örtünün altından mavi bir köşe görünüyor.'],
      [N, 'Kolonya şişesini çıkarıp avucuna döküyor, sonra senin avucuna. Dedenin kolonyası; tütün kokuyor.'],
      [N, 'Buzdolabındaki kâğıt yerinde yok. Gündüz bahçede sorduğunda anneannen “Muhtarlığın kâğıdı” demiş, kâğıdı önlüğünün cebine sokmuştu.', 'g2_bros_sor'],
      [N, 'Telefonundaki fotoğrafta “Çarşamba, 19.00” hâlâ duruyor. Anneannen buzdolabına bakıyor, sonra sana; kâğıdın yerinin değiştiğini fark etmiş.', 'g2_bros_foto'],
      [N, 'Buzdolabındaki takvim gündüz bıraktığın gibi duruyor. Anneannen takvimi düzeltirken altındaki kâğıda dokunuyor ve sana bakıp bir şey demiyor.', 'g2_bros_sakla'],
      ['anneanne', 'Turgut evi satsın istiyor. Ben de bazen istiyorum. Sonra bahçeye çıkıyorum, istemiyorum.'],
      [N, 'Masanın altında elleri birbirini ovuşturuyor. Bir şey söylemeni bekliyor ama ne söyleyeceğini sana bırakıyor.']],
      ipucu: 'Anneannen bir cevap istemiyor belki. Belki yalnızca biri kalsın istiyor.',
      choices: [
        { t: 'Bu gece burada kal. Divana uzan.', to: 'b8', set: 'b9_kal', guven: { aile: +1 } },
        { t: '“Ne karar verirsen yanındayım anneanne.” Sonra eve dön.', to: 'b8', set: 'b9_yanindayim' },
        { t: 'Örtünün altındaki mavi köşeye bak: “O ne anneanne?”', to: 'b8', set: 'b9_defter_sor', guven: { koz: +1 } }] },

    b8: { set: 'kuzguncuk', mood: 'gece', on: ['anneanne'], son: true, lines: [
      [N, 'Divanda kolonya kokan bir yorganın altına giriyorsun. Anneannen ışığı söndürmeden önce bir süre kapıda durup sana bakıyor.', 'b9_kal'],
      [N, 'Anneannen elini yanağına koyuyor. “Biliyorum” diyor. “Sen sözünü az verirsin ama verdin mi tutarsın.”', 'b9_yanindayim'],
      [N, 'Anneannen örtüyü daha sıkı çekiyor. “Bir gün” diyor. “O da bir gün.” Gülümsüyor ama gözleri gülmüyor.', 'b9_defter_sor'],
      [N, 'Onur’dan bir mesaj geliyor: “Kedi için teşekkür ederim efendim. Siz anlamadınız ama yine de.”', 'g2_onur_kedi'],
      [N, 'Sevim Hanım’ın yayınının kaydı gruba düşüyor. Onur kayıtta hiç yok; anneannen on dakika boyunca yayının yıldızı. Onur kayda bir gül atıyor.', 'g2_onur_yayin'],
      [N, 'Sevim Hanım’ın yayınının kaydı gruba düşüyor. Onur’un kıpkırmızı gözleri tam ortada; altına “Oğlum duygusallaştı, bayram!” yazılmış.', 'g2_onur_bos'],
      [N, 'Gece yarısına doğru aile grubuna Turgut Dayı’dan bir mesaj düşüyor: “Pazartesi on birde alıcıyla görüşme. Herkes orada olsun. Paylaşmayan kalmasın.”'],
      [N, 'Mesajın altına kimse bir şey yazmıyor. Sonra anneannenden bir sesli mesaj geliyor. Bir saniye sürüyor.'],
      [N, 'Dinliyorsun. Tek kelime: “Hayır.”'],
      [N, 'Parmaklıktaki levha yerinde değil. Turgut Dayı onu ceketinin altında götürdü.', 'k2_tabela_sok'],
      [N, 'Parmaklıktaki levha hâlâ orada. Rüzgâr esince mandal çıtırdıyor.', 'k2_tabela_birak'],
      [N, 'Bir dakika sonra grupta bir kalp beliriyor. Babandan. Hayatında ilk kez gruba kalp atıyor.'],
      [N, 'Annen kalbin altına bir şey yazmıyor ama dakikalar sonra o da bir kalp atıyor. Mutfakta babanın elinden havluyu aldığın an aklına geliyor.', 'g2_mutfak_anlat'],
      [N, 'Annen yazıyor: “Dedenin fırını. Biliyorum.” Sonra siliyor. Ama sen okudun.', 'g2_mutfak_savun'],
      [N, 'Annen kalbe hiçbir şey yazmıyor. Mutfakta duymamış gibi çıktığın an hâlâ aklında.', 'g2_mutfak_cik']],
      gelecek: 'Ertesi gün Moda’da gelinlik provası var. Annen dünürüyle kavga etmemeye yemin etti ve bu yemin öğlene kadar dayanmayacak.' }
  }
};
