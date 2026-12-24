import { N } from '../_ortak.js';

// Telve Yalan Söylemez · Mini dizi · Bölüm 2: "Bedeli Olan Dilek"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: bahçede Kaan'ın isteği ("hayır" diyememe bulmacası) -> eve yürüyüş -> anneannenin yarım itirafı (1974) ->
// pazartesi okulda "hayır"sız bir gün ve Defne -> seçme sonuçları, Ece'nin dileği -> evde ikinci dilek ve ikiz fincanın
// telvesinde Defne'nin yazısı -> genel prova -> yeşil kapılı evde Nermin -> cezve kaybolur.
// Bitiş (son: true): büyü yanlış kişinin eline geçer. Defne cezveyi ve oyuncunun fincanını almıştır; gösteri için dileğini tutar.
//
// YENİ MEKÂN GEREKİYOR: okul — koridor, ilan panosu, kulis, ışık kabini. Şimdilik okul bahçesi 'bahce', salon 'gazino'.
//   Nermin'in yeşil kapılı evinin bahçe kapısı 'sokak' (gece) ile oynanıyor.
// YENİ KARAKTER: nermin (Nermin Hanım, Kaan ile Defne'nin babaannesi, 1974'teki N) bu bölümün cast'ında.
//
// Bölüm 1'den okunan bayraklar: bedeli_sordu, inanmadi, harfleri_gordu, ece_biliyor, ece_bilmiyor, dilek_sinav, dilek_ses,
// dilek_dikkatli, tasinma_acik, ters_cevirdi, pencere, anne_ayar, kaan_flort, kaan_supheli, ece_tanisti, defne_soruldu,
// defneden_kacti, kuzen_ogrendi, durust, hepsini_yazdi, kaana_not, duet, isaret, kaan_pesinde, foto_sende, anneye_sadik.
// Bu bölümün bayrakları (3. bölüm kullanır):
//   olmaz / sahte_cezve / nermin_sozu             Kaan'a "hayır"sız cevap
//   ceket / kaan_neden / ece_aradi                eve yürüyüş
//   anne_kelime / anneye_kizdi / sarildi          anneannenin itirafına tepki
//   defne_takas / ece_kalkan / sustu              Defne'nin isteğine cevap
//   dilek_titreme / dilek_korku / dileksiz        Ece için ikinci dilek (ilk ikisinde oyuncu "Ece" kelimesini kaybeder)
//   defneye_yazdi / izi_sildi / kaana_gosterdi    ikiz fincandaki yazı
//   geri_aldi / birakti / kabin                   provada
//   nermine_soz / bulusma_fikri / kaan_sorgu      Nermin'in bahçe kapısında
//   anneye_anlatti / kaana_yazdi / eceye_yazdi    cezve kaybolunca ilk iş
// Güven/ilişki: anne, ece, kaan, defne.

export const cast = {
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0ddd6, ek: ['topuz', 'baston'] }
};

// GÖREVLER VE MİNİ OYUNLAR: f2soguk soğuk açılış (gece yarısı boş kese) -> k1 · k4 süreli karar (varsayılan: arkanı dön)
//   k4c -> f2grup gösteri ekibinin grubu, hayır demeden (sohbet) -> k5
//   k6c -> f2ara provadan önce boş kulis (ara; gazino plakası) -> k7
//   k7b -> f2kaan provadan sonra yokuşta Kaan (uzun konuşma) -> f2kaan2 -> k8
//   Yeni bayraklar (sonraki bölümler kullanmaz): f2_kaan_olur / f2_kaan_sart / f2_kaan_belki
export const bolum2 = {
  start: 'f2soguk',
  onceki: [
    ['Anneannen on altıncı yaşında sana bakır bir cezve verdi. Kesede bir fincan, bir de boş yuva.'],
    ['İlk dileğini sınav için tuttun. Cevaplar geldi, fazlasıyla.', 'dilek_sinav'],
    ['İlk dileğini Ece’nin sesi için tuttun. Sokak bütün gece şarkı söyledi.', 'dilek_ses'],
    ['İlk dileğini kelimesi kelimesine tarttın: yalnızca kendi kâğıdın.', 'dilek_dikkatli'],
    ['Kaan sana 1974’ten bir fotoğraf verdi: anneannen ve Nermin, aralarında bir fincan.', 'foto_sende'],
    ['Dilek bedelini aldı. Artık “hayır” diyemiyorsun.']],
  gorevler: [
    { id: 'f2_bedel', ad: 'Hayırsız bir hafta', alt: 'Ağzında bir kelime eksik. Herkes bir şey istiyor ve sen “hayır” diyemiyorsun. Başka yollar bul.',
      adimlar: [{ id: 'olmaz', ad: 'Hayır demeden reddet' }, { id: 'anne', ad: 'Anneannenin sırrını dinle' }, { id: 'grup', ad: 'Gösteri grubunda kendini koru' },
        { id: 'kulis', ad: 'Provadan önce kulise bak' }, { id: 'ece', ad: 'Ece için büyüsüz bir yol seç' }], gerek: 3,
      odul: { guven: { kaan: +1 }, not: 'Kaan bunu beğendi · ipucu: kayıp bir kelimenin yerini başka kelimeler tutabilir. “Olmaz” da bir kapıdır.' } }],
  nodes: {
    f2soguk: { set: 'oda', mood: 'gergin', soguk: true, lines: [
      [N, 'Gece yarısı. Kadife bir kesenin ipi çözük. İçinde ne cezve var ne fincan.'],
      [N, 'Masanın üstünde yalnızca bir telve lekesi, yarım ay biçiminde.'],
      [N, 'Yeşil kapılı bir evin önünden yeni döndün. Ayakkabıların hâlâ yokuşun tozunda.'],
      [N, 'Üç gün önce o kesenin ağzını açmaya cesaretin yoktu.']],
      next: 'k1' },

    // Mini oyun (sohbet): gösteri ekibinin grubu, hayır demeden.
    f2grup: { set: 'bahce', mood: 'normal', lines: [
      [N, 'Teneffüs bitmeden telefon titriyor. Bir grup: “Bahar Gösterisi · Ekip.” Seni kim ekledi, belli. Grubun yöneticisi Defne.']],
      ipucu: 'Bu grupta herkes senden bir şey isteyecek. Hayır diyemiyorsun ama başka kelimelerin var.',
      oyun: { tur: 'sohbet', kim: 'defne', soru: 'Gösteri ekibinin grubu.', akis: [
        ['defne', 'Bahar gösterisi ekibi. Genel prova yarın akşam. Yarım saat önce kuliste olmayan listeden çıkar.'],
        ['defne', 'Dekora iki kişi lazım. Karton ay ve merdiven. Gönüllü?'],
        ['ece', 'benim arkadaşım yapar. o artık her şeye evet diyor'],
        { secenek: [
          { t: 'Ece!', y: 0, cevap: [['ece', 'ne? doğru değil mi'], ['ece', 'tamam pardon']] },
          { t: 'Olmaz. Benim elim karton tutmaz.', y: 1, cevap: [['kaan', 'olmaz dedi. not edildi'], ['defne', 'Olmaz bir cevap değildir.']] },
          { t: 'Yaparım.', y: -1, cevap: [['defne', 'Harika. Ay senin. Gümüş boyası da.']] }] },
        ['defne', 'Seçme sonuçları öğlen panoda. Kimse bana sormasın.'],
        ['kaan', 'sormuyoruz. ama sen bize kahve getir'],
        ['defne', 'Termosum kimseyle paylaşılmaz.'],
        { secenek: [
          { t: 'Termosta ne var, Defne?', y: 0, cevap: [['defne', 'Kahve.'], ['defne', 'Ne olacaktı.']] },
          { t: 'Ben kahvemi kendim pişiririm.', y: 1, cevap: [['kaan', 'cezvede mi'], ['kaan', 'şaka şaka']] },
          { t: 'Ben de kahve istiyorum.', y: -1, cevap: [['defne', 'Hayır.'], ['defne', 'Bak. Ben söyleyebiliyorum.']] }] },
        ['ece', 'grup sessize alındı. ece’den sevgilerle'],
        { secenek: [
          { t: 'Ece, öğlen panoya beraber bakalım.', y: 1, cevap: [['ece', 'beraber. tamam. elimi tut ama']] },
          { t: 'Ben de sessize alıyorum.', y: 0 }] }],
      sonucMetni: { iyi: 'Grupta bir tek senin adının yanında “olmaz” yazıyor. Kaan bir kupa emojisi atıyor.', orta: 'Grup akıp gidiyor. Defne her mesaja bir saat yazıyor.', kotu: 'Karton ay artık senin. Gümüş boyası da.' } },
      choices: [
        { t: 'Grupta kendini korudun.', to: 'k5', sonuc: 'iyi', adim: 'f2_bedel.grup' },
        { t: 'Grubu sessize aldın.', to: 'k5' }] },

    // Mini oyun (ara): provadan önce boş kulis.
    f2ara: { set: 'gazino', mood: 'normal', lines: [
      [N, 'Koro gelmeden önce kulis senin. Defne’nin oturduğu masa hâlâ sıcak. Ne bıraktı, ne hazırladı?']],
      ipucu: 'Defne her şeyi saniyesine kadar planlar. Planını masasında bırakmış olabilir.',
      oyun: { tur: 'ara', soru: 'Defne kulise ne bırakmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'mum', ad: 'Masadaki mum', t: 'Mumun yanında Defne’nin kronometresi. Bir saat kurulu, programda kapanış şarkısının başladığı dakika.' },
          { yer: 'ortu', ad: 'Masa örtüsü', t: 'Örtünün altında katlanmış, boş bir kadife kese. Seninkine çok benziyor. İpi bile aynı renk.' },
          { yer: 'sandalye', ad: 'Sandalye', t: 'Sandalyede Defne’nin termosu. Kapağı sıkı, kendisi sıcak. Defne termosu hiç yanından ayırmaz. Bugün ayırmış.' },
          { yer: 'duvar', ad: 'Kadife duvar', bos: true, t: 'Duvarda eski bir gösteri afişi. 1974. Kenarı yırtık, yüzler solmuş.' },
          { yer: 'ayak', ad: 'Masanın ayağı', bos: true, t: 'Masanın ayağına bir sakız yapıştırılmış. Okulun en eski öğrencisi bu sakız olabilir.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede bordo bir kurdelenin yırtık ucu. Defne’nin. Bugün siyah takmıştı.' }],
        sonucMetni: { tamam: 'Bir kronometre, bir termos, boş bir kese. Defne bu akşam bir şey yapacak. Saatini bile kurmuş.', eksik: 'Koro kapıdan dolmaya başlıyor. Kulisten çıkıyorsun.' } },
      choices: [
        { t: 'Kulise baktın.', to: 'k7', sonuc: 'tamam', adim: 'f2_bedel.kulis' },
        { t: 'Kulise şöyle bir göz attın.', to: 'k7' }] },

    // Uzun, karşılıklı konuşma: provadan sonra yokuşta Kaan.
    f2kaan: { set: 'sokak', mood: 'gece', on: ['kaan'], tepki: [
      { satir: 3, secenekler: [{ t: 'Sağ ol.', y: 1, cevap: 'Teşekkür etme. Işık benim işim.' }, { t: '(sus)', y: 0 }, { t: 'Emin misin?', y: -1, ifade: 'saskin', cevap: 'Eminim. Belki. Hayır, eminim.' }] },
      { satir: 9, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Taşlar da beni sever.' }, { t: '(kolunu bırak)', y: 0 }, { t: 'Dikkat et.', y: -1, cevap: 'Ediyorum. Sana. Yani yola.' }] }],
      lines: [
      [N, 'Provadan sonra yokuş karanlık. Kaan yanında, elleri cebinde, boncuğu yine parmaklarının arasında.'],
      ['kaan', 'Ece’nin sesi bu akşam başkaydı. Herkes fark etti. Sen de.'],
      [N, '“Sen ışık kabininde ne yapıyordun?” diyorsun.'],
      ['kaan', 'Işık. Adı üstünde. Biri ışıkları yarım saniye kapattı. Ben değildim. Ben geri açtım.'],
      [N, 'Önünüzden bir kedi geçiyor, duruyor, size bakıyor. Kaan kediye başıyla selam veriyor. Kedi selamı almıyor.'],
      ['kaan', 'Babaannem seni görmek istiyor. Bu akşam. Elli yıldır bir şey bekliyor.'],
      [N, '“Elli yıl mı?” diyorsun. “Neyi?”'],
      ['kaan', 'Bilsem söylerdim. Belki. Babaannem kelimelerini benden de saklar.'],
      [N, 'Kaan bir taşa takılıyor. Senin koluna tutunuyor, sonra bırakıyor. Biraz geç.'],
      ['kaan', 'Bak, bir şey isteyeceğim. Hayır diyemediğini biliyorum. O yüzden soru değil bu. Rica.'],
      [N, 'Yokuşun sonunda yeşil bir kapı. Önünde bir lamba yanıyor.'],
      ['kaan', 'Babaannemin yanında anneanneni kötüleme. Ne duyarsan duy. Olur mu?']],
      ipucu: 'Hayır diyemiyorsun ama kelimeler bitmedi. Kaan’a verdiğin söz, yeşil kapının ardında nasıl duracağını değiştirir.',
      choices: [
        { t: '“Olur.”', to: 'f2kaan2', set: 'f2_kaan_olur', guven: { kaan: +1 } },
        { t: '“Duyduklarıma göre.”', to: 'f2kaan2', set: 'f2_kaan_sart', guven: { anne: +1 } },
        { t: '“Belki.”', to: 'f2kaan2', set: 'f2_kaan_belki' }] },

    f2kaan2: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      ['kaan', 'Olur. Güzel kelime. Hayır’dan iyidir bence. Hep iyiydi.', 'f2_kaan_olur'],
      [N, 'Kaan’ın boncuğu duruyor. Ellerini cebinden çıkarıyor, kapıya doğru yürüyor.', 'f2_kaan_olur'],
      ['kaan', 'Duyduklarına göre. Adil. Babaannem de adil olanı sever. Gerisini sen gör.', 'f2_kaan_sart'],
      [N, 'Kaan başını sallıyor ama boncuk daha hızlı dönüyor.', 'f2_kaan_sart'],
      ['kaan', 'Belki mi? O benim kelimem. Çaldın onu.', 'f2_kaan_belki'],
      [N, 'Kaan gülüyor, sesi yokuştan aşağı yuvarlanıyor. Bir pencerede ışık yanıyor, sonra sönüyor.', 'f2_kaan_belki'],
      [N, 'Yeşil kapının önünde Kaan duruyor. Kapıyı çalmıyor. İçeriden biri zaten bekliyor.']],
      next: 'k8' },

    k1: { set: 'bahce', bolum: 'Bölüm 2 · Bedeli Olan Dilek', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Bir kelimeyi kaybetmek diş kaybetmek gibi. Dilin durmadan o boşluğa gidiyor.'],
      [N, 'Bahçe kararmış. Çınarda bir karga tek bir notayı tekrarlıyor. Saat dokuzu geçmiş. Annen şimdiden üç kere pencereye bakmıştır.'],
      [N, 'Kaan hâlâ karşında, sorusu havada: “Cezveyi bana bir günlüğüne verir misin?” Hayır diyeceksin. Ağzını açıyorsun. Kelime yok.'],
      [N, 'Kaan’ın yüzündeki umut önce şaşkınlığa, sonra anlamaya dönüyor. En tuhafı: utanca.'],
      ['kaan', 'Diyemiyorsun. Değil mi? Bir kelime gitti.'],
      [N, 'Başını sallıyorsun. Bunu yapabiliyorsun en azından, başın hâlâ senin.'],
      ['kaan', 'Babaannemin masalında da vardı bu. Kız bir dilek tutar, sabah uyandığında bir kelimesi eksiktir. Ben masal sanıyordum. Bir masalın bu kadar ayrıntılı olacağını düşünmedim.'],
      [N, 'Kaan eliyle yüzünü kapatıp parmaklarının arasından konuşuyor.'],
      ['kaan', 'Özür dilerim. Bunu bilseydim sormazdım. Yani sorardım belki, ama böyle sormazdım. Bir çıkış kapısı bırakırdım.'],
      ['kaan', 'Bak, şunu bil. Az önce sorduğum soruyu geri alamam. Ama sen şimdi “evet” desen bile, ben bunu evet saymayacağım. Hayır diyemeyen birinin evetine güvenilmez.'],
      [N, 'Bunu söylemesi gerekmiyordu, ama söyledi. Bileğindeki boncuğu bu sefer durmadan değil, bir kez ve kararlı biçimde çeviriyor.'],
      [N, 'Dilin ağzının içinde, kaybolan kelimenin etrafında dolaşıyor. Etrafta başka kelimeler var, kısa, kolay ve hazır. Bunlardan biri sana bir fikir veriyor.'],
      [N, 'Kaybettiğin tek bir kelime, ama bu dil tek bir kelimeyle kurulmadı. Kelimesi kelimesine: fincan yalnızca o kelimeyi aldı, akrabalarını bırakmış.']],
      ipucu: 'Kaybolan kelimenin yerine ne koyarsan, Kaan seni ondan tanıyacak. Bazı cevaplar zaman kazandırır, bazıları güven.',
      choices: [
        { t: 'Gülümse ve söyle: “Olmaz.” Hayır yok ama olmaz var.', to: 'k1b', set: 'olmaz', adim: 'f2_bedel.olmaz', guven: { kaan: +1 }, toast: 'Kaan kahkahayı bastı.' },
        { t: 'Zaman kazan: “Yarın getiririm.” Aklında mutfaktaki sıradan cezve var.', to: 'k1b', set: 'sahte_cezve', guven: { kaan: -1 } },
        { t: 'Pazarlık et: “Önce babaanneni görmek istiyorum.”', to: 'k1b', set: 'nermin_sozu', adim: 'f2_bedel.olmaz', guven: { kaan: +1 } }] },

    k1b: { set: 'bahce', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan bir an sana bakıyor, sonra bahçenin boşluğunda yankılanan, çınarın yapraklarını titreten bir kahkaha patlatıyor.', 'olmaz'],
      ['kaan', 'Olmaz. Kelimesi kelimesine. Tamam. Anladım. Seninle tartışmak zor olacak.', 'olmaz'],
      [N, 'Kaan’ın yüzü aydınlanıyor ve bu aydınlıktan rahatsız oluyorsun. Aklındaki şey mutfaktaki alüminyum cezve. Sapı yarı erimiş, dibi kararmış, annenin sabah kahvesinin emektarı.', 'sahte_cezve'],
      ['kaan', 'Gerçekten mi? Sağ ol. Sağ ol. Babaanneme bu gece söyleyeceğim. Elli yıldır ilk defa.', 'sahte_cezve'],
      [N, 'Teşekkürü göğsüne bir taş gibi oturuyor. Kaan sevinçten boncuğunu iki kez çeviriyor. Senin dilin damağına yapışıyor, ama bu sefer kelime eksik olduğu için değil.', 'sahte_cezve'],
      [N, 'Kaan’ın kaşları kalkıyor, sonra yavaşça iniyor ve başını sallıyor.', 'nermin_sozu'],
      ['kaan', 'Adil. Bunu ben de isterdim. Kimden ne istediğini bilmeden kimse bir şey vermemeli.', 'nermin_sozu'],
      ['kaan', 'Yarın akşam. Provadan sonra. Yeşil kapı. Babaannem misafirleri pek sevmez ama sen misafir sayılmazsın. Sen bir cevapsın.', 'nermin_sozu'],
      [N, 'Kaan defterini sırt çantasına koyuyor. Fotoğrafın durduğu sayfayı kapatırken eli bir an kapağın üstünde kalıyor.'],
      [N, 'Kaan ayağa kalkıp çantasını omzuna atıyor. Yarıya kadar açık fermuarın arasından defterin yanında bir termos ve katlanmış bir harita görünüyor. Haritada yokuşun sonunda kırmızı bir daire var.'],
      ['kaan', 'Seni eve bırakayım. Karanlık oldu. Hem yolda sana bir şey daha anlatmam lazım. Defne hakkında.'],
      [N, 'Okulun demir kapısından çıkıyorsunuz. Bekçi kulübesinin camının ardındaki radyoda eski bir şarkı çalıyor. Anneannenin her akşam dinlediği nakarat.']],
      next: 'k2' },

    k2: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Sokak lambalarının yalnızca yarısı yanıyor. Yokuşun başında simitçinin tezgâhı örtülmüş, üstüne bir taş konmuş ve ayak sesleriniz kaldırımda yan yana yürüyor.'],
      ['kaan', 'Defne benim kuzenim. Biliyorsun ya da bilmiyorsun, ama öyle. Babalarımız kardeş.'],
      [N, 'Bunu sabah duymuştun zaten, ama Kaan bu sefer söylerken sesinde başka bir şey var: bir yorgunluk.', 'kuzen_ogrendi'],
      ['kaan', 'Defne o fincanı on iki yaşında babaannemin camlı dolabında buldu. Kimseye sormadan aldı. Babaannem fark etti ama bir şey demedi. Belki sevindi. Belki o fincanı görmekten yorulmuştu.'],
      [N, 'Kaan boncuğu saat yönünde bir tur çeviriyor, sonra bırakıyor. Sokak lambası cızırdıyor.'],
      ['kaan', 'Dört yıldır Defne her sabah o fincandan kahve içiyor ve içine bakıyor. Hiçbir şey görmüyordu. Fincan susuyordu.'],
      ['kaan', 'Senin doğum günün gecesi fincan konuştu. Defne gece yarısı beni aradı. Sesi titriyordu. “Öteki uyandı” dedi.'],
      [N, 'Kaan yokuşun ortasında, yanan lambanın altında durup sana bakıyor.'],
      ['kaan', 'Babaannem kurtulmak istiyor. Bu kadar. Bir kere denizi görmek, bir kere halamın mezarına gitmek. Defne ise başka bir şey istiyor.'],
      ['kaan', 'Defne istemek istiyor. Hep istedi. Ve şimdi istediğini alabileceği bir şey var.'],
      [N, 'Bunu söylerken Kaan’ın sesi kuzenine kızgın değil, üzgün. Bir yaranın yerini gösterir gibi. Defne’yi çocukken tanıdığını, aynı bahçede büyüdüklerini sesinden duyuyorsun.'],
      [N, 'Rüzgâr çıkıyor. Kaan ceketini çıkarıp bir an elinde tutuyor, ne yapacağını bilmiyormuş gibi. Romantik jestler de bazen kullanım kılavuzu ister.'],
      [N, 'Cebindeki telefon titriyor ve ekranda Ece’nin adı yanıp sönüyor. Bu saatte hiç aramaz. Kaan ceketi uzatıyor, telefon titremeye devam ediyor.']],
      ipucu: 'Bu yürüyüşte kime yaklaşırsan, yarın akşam yanında o olur. Bazı sorular yakınlığı bozar, bazıları sağlamlaştırır.',
      choices: [
        { t: 'Ceketi omzuna almasına izin ver, telefonu sustur', to: 'k2b', set: 'ceket', guven: { kaan: +1 }, toast: 'Kaan’ın ceketinde nane şekeri kokusu var.' },
        { t: 'Kaan’a dön: “Bana bu yüzden mi yaklaştın? Cezve yüzünden?”', to: 'k2b', set: 'kaan_neden', guven: { anne: +1 } },
        { t: 'Telefonu aç: “Ece? Ne oldu?”', to: 'k2b', set: 'ece_aradi', guven: { ece: +1, kaan: -1 } }] },

    k2b: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Ceket omzuna iniyor. Ağır, sıcak, içi biraz kahve biraz nane kokuyor. Cebinde bir şey hışırdıyor, bir nane şekeri kâğıdı ve katlanmış bir not.', 'ceket'],
      [N, 'Kaan elini ceketin yakasında bir saniye fazla tutup çekiyor. İkiniz de yürümeye devam ediyorsunuz, ama daha yavaş.', 'ceket'],
      ['kaan', 'Hem evet hem hayır. Pardon. Hayır demek istemedim. Yani evet.', 'kaan_neden'],
      [N, 'Kaan kendi cümlesinde boğuluyor, duruyor ve derin bir nefes alıyor.', 'kaan_neden'],
      ['kaan', 'Buraya cezve için geldim. Okula cezve için yazıldım. Adını cezve için sordum. Ama simitçinin camında saçını düzelttiğini görmem cezve için değildi.', 'kaan_neden'],
      ['ece', 'Neredesin? Annem bir şey söyledi. Telefonda değil. Gel. Hayır, gelme. Yarın konuşalım. Hayır, şimdi konuşalım.', 'ece_aradi'],
      [N, 'Ece’nin sesi bir dalganın üstündeymiş gibi inip çıkıyor. Arkada bir koli bandının cırtlak sesi geliyor. Ece bir şey paketliyor.', 'ece_aradi'],
      [N, 'Kaan bir adım geri çekilip ceketini yeniden giyiyor. Sen Ece’yle konuşurken o önden, lambadan lambaya yürüyor ve aranızda kibar bir mesafe bırakıyor.', 'ece_aradi'],
      [N, 'Evinin kapısına geldiğinizde yukarıda anneannenin penceresinde ışık yanıyor. Perde aralık ve ardında bir gölge var.'],
      ['kaan', 'İyi geceler, {ad}. Bir şey söyleyeyim mi? Hayır demeyi bilmeyen biri olarak, kendine dikkat et. Sana bir şey soran herkes iyi niyetli değil.'],
      [N, 'Kaan yokuşun sonuna doğru yürüyor ve yeşil kapılı evin önünde, bahçeye girmeden dönüp bakıyor. Sonra kapı kapanıyor, anneannenin penceresindeki perde de.']],
      next: 'k3' },

    k3: { set: 'oda', bolum: 'Gece · Anneannenin odası', on: ['anne'], lines: [
      [N, 'Anneannenin kapısı aralık, radyo kısık. Mor hırkası omuzlarında, elinde boş bir çay bardağıyla yatağının kenarında oturuyor.'],
      ['anne', 'Gel kuzum. Yeşil kapılı evin çocuğu seni bıraktı. Gördüm. Kapıda durup baktı. Dedesi de öyle bakardı.'],
      [N, 'Karşısına oturup ağzını açıyorsun, ama bir kelime eksik olduğu için cümleyi baştan kurmak zorunda kalıyorsun. Anneannen bunu görüyor.'],
      ['anne', 'Bir kelime gitti, değil mi?'],
      [N, 'Başını sallıyorsun. Anneannen gözlüğünü çıkarıp hırkasının ucuyla uzun uzun siliyor. Camlar zaten tertemiz.'],
      ['anne', 'Dün gece sordun, söylemedim. Kusura bakma. Her dilek dileyenin ağzından o gün en çok söylediği kelimeyi alır. Telve kuruyunca alır.', 'bedeli_sordu'],
      ['anne', 'Dün gece güldün. Şimdi gülmüyorsun. Her dilek dileyenin ağzından o gün en çok söylediği kelimeyi alır. Telve kuruyunca.', 'inanmadi'],
      ['anne', 'Saptaki harfleri gördün. Biliyorum. Her dilek dileyenin ağzından o gün en çok söylediği kelimeyi alır. Telve kuruyunca. Harflerin hikâyesi de oradan başlıyor.', 'harfleri_gordu'],
      ['anne', 'Fincanı ters çevirdin, dileği geri aldın. Aferin. Ama ters çevirmek dileği geri alır, bedeli değil. Fincan aldığını vermez.', 'ters_cevirdi'],
      [N, 'Ceketinden fotoğrafı çıkarıp yatağın üstüne koyuyorsun. Anneannen fotoğrafa değil, fotoğrafın yanındaki boşluğa bakıyor.', 'foto_sende'],
      [N, 'Kaan’ın fotoğrafını geri itmiş, anneanneme sormadan seni dinlemem demiştin. Şimdi soruyorsun ve anneannen bunu biliyormuş gibi bekliyor.', 'anneye_sadik'],
      ['anne', 'Nermin’le aynı sıradaydık. On altı yaşındaydık. Okul gösterisinde ikimiz birlikte söyleyecektik. Bir şarkı vardı, bir nakarat. Hâlâ her akşam dinlediğim.'],
      ['anne', 'Nermin’in sesi benimkinden güzeldi. Herkes bilirdi. Ben bilirdim. Yüksek yerde o tutardı, ben arkasından giderdim. Teneffüslerde merdivenin altında prova yapardık. Hademe bizi kovardı, biz geri gelirdik.'],
      [N, 'Anneannen gülümsüyor. Gülümseme yüzünde bir saniye kalıyor, sonra bir pencereden çekilen perde gibi kayboluyor.'],
      ['anne', 'Gösteriden bir hafta önce Nermin bana Ankara’ya taşınacaklarını söyledi. Babasının tayini çıkmış. Ben de o gece cezveyi ocağa koydum.'],
      ['anne', 'Fincana dedim ki: Nermin hiç gitmesin.'],
      [N, 'Radyodaki nakarat yüksek yere geliyor ve anneannen sesi kısıyor. Odada yalnızca saatin tıkırtısı kalıyor.'],
      ['anne', 'Kelimesi kelimesine. Hiç. Ailesi gitti, o kaldı. Teyzesinin yanında. Sonra evlendi, kocası öldü, çocukları büyüdü, gitti. O kaldı. Elli yıldır o yokuşun sonunda.'],
      ['anne', 'Gösteri gecesi bana fincanını fırlattı. Ben eğildim. Fincan duvara çarpmadı; havada döndü ve onun avucuna geri düştü. Sonra kesemdeki yuvayı boş bıraktı ve bir daha benimle konuşmadı.'],
      [N, 'Anneannen bir şey daha söyleyecek. Dudakları bir kelimenin şeklini alıyor ama kelime gelmiyor. Bunu tanıyorsun, bugün kendi ağzında tanıdın.'],
      ['anne', 'O gece ben de bir kelime kaybettim. Hangisi olduğunu sorma. Söyleyemem zaten.']],
      ipucu: 'Anneannenin kaybettiği kelimeyi bulursan, ona bir kapı açarsın. Kızarsan, o kapıyı bir süre kendin kaparsın.',
      choices: [
        { t: 'Yavaşça tahmin et: “Özür. Değil mi anneanne? Elli yıldır özür dileyemedin.”', to: 'k3b', set: 'anne_kelime', adim: 'f2_bedel.anne', guven: { anne: +1 }, toast: 'Anneannen başını salladı.' },
        { t: 'Kız: “Elli yıldır bir kadını bahçesine hapsetmişsin ve bana bir cezve verdin!”', to: 'k3b', set: 'anneye_kizdi', guven: { anne: -1 } },
        { t: 'Hiçbir şey söyleme, kalkıp ona sarıl', to: 'k3b', set: 'sarildi', adim: 'f2_bedel.anne', guven: { anne: +1, ece: -1 } }] },

    k3b: { set: 'oda', on: ['anne'], lines: [
      [N, 'Anneannen bir kez başını sallıyor, ikinci kez sallayamıyor. Çenesi titriyor. Gözlüğünü değil, elinin tersiyle gözünü siliyor.', 'anne_kelime'],
      ['anne', 'Kusura bakma diyorum. Öyle oldu diyorum. Bilmiyordum diyorum. Elli yıldır o kelimenin etrafında dolanıp duruyorum. Bir kere bile değemedim.', 'anne_kelime'],
      [N, 'Anneannen fotoğrafı ya da fotoğrafın boşluğunu bırakıp sana bakıyor. Yüzü sertleşmiyor. Daha kötüsü, kabul ediyor.', 'anneye_kizdi'],
      ['anne', 'Haklısın. Sana bu cezveyi vermemeliydim belki. Ama verilmeseydi başkasının eline geçecekti. Bu cezvenin sahipsiz kalması daha kötü.', 'anneye_kizdi'],
      [N, 'Kapıyı çarparak çıkmıyorsun, yavaşça kapatıyorsun. Bu daha çok ses çıkarıyor.', 'anneye_kizdi'],
      [N, 'Kalkıp sarılıyorsun. Anneannen önce kaskatı, sonra omuzları gevşiyor. Mor hırkası lavanta kokuyor. Seni bebekken de böyle tutmuş olmalı.', 'sarildi'],
      [N, 'Cebindeki telefon bir, iki kez titriyor, Ece. Açmıyorsun. Sarılmayı bırakmak istemiyorsun.', 'sarildi'],
      ['anne', 'Bir şey daha. Kese boş yuvayla verildi sana. Öteki fincan nerede biliyorsun artık. İki fincan ikizdir kuzum. Birine söylenen, ötekinin telvesinde görünür.'],
      ['anne', 'Bundan sonra cezveyi de fincanı da yanından ayırma. Evde bırakma. Hiçbir yerde bırakma.'],
      [N, 'Anneannen fotoğrafın arkasını çeviriyor. Saniye ve Nermin yazısının altında solmuş kurşun kalemle bir tarih daha var, gösteri gecesinin tarihi: bu cumartesiyle aynı gün, aynı ay, elli yıl arayla.', 'foto_sende'],
      [N, 'Anneannen camlı dolaptan sararmış eski bir gösteri programı çıkarıyor: “Kapanış şarkısı: Saniye ve Nermin.” İkinci adın üstü kurşun kalemle çizilmiş. Kim çizdi, sormuyorsun.', '!foto_sende'],
      [N, 'Odana dönüyorsun. Kese masanın üstünde, fincan yuvasında. Gece boyunca iki kez uyanıp yerinde mi diye bakıyorsun. Yerinde, şimdilik.']],
      next: 'k4' },

    k4: { set: 'bahce', bolum: 'Pazartesi · Okul bahçesi', on: ['ece', 'defne'], lines: [
      [N, 'Pazartesi. Hayır diyemeyen biri olarak okula girmek, kapısı olmayan bir evde yaşamaya benziyor. Herkes içeri girebilir ve çoğu ayakkabısını da çıkarmıyor.'],
      [N, 'Sınıf başkanı yanına gelip gösterinin dekoruna yardım edip edemeyeceğini soruyor. “Olur” diyorsun. Ağzından kayıp düşen, kimsenin tutmadığı bir kelime.'],
      [N, 'Arka sıradaki çocuk ödevini istiyor: “Bakarım” diyorsun, bakıyor. Kantinci son tostu arkandakine vermek için izin istiyor: “Tabii.” Tostsuz kalıyorsun. Kibarlık midene patlıyor.'],
      [N, 'Nurhan Hoca koridorda seni durdurup öğle arası kâğıdınla ilgili kendisine uğramanı istiyor. “Uğrarım” diyorsun ve ağzının içinde başka bir kelime arıyorsun. Bulamıyorsun.', 'hepsini_yazdi'],
      [N, 'Kaan’la koridorda karşılaşıyorsunuz. Sana bir şey soracak gibi olup vazgeçiyor. Hayır diyemeyen birine soru sormamayı seçiyor ve sen bunu fark ediyorsun. Kalbin tuhaf biçimde hızlanıyor.'],
      [N, 'Ece yanında yürüdükçe sana her seferinde biraz daha tuhaf bakıyor, sonunda kolundan tutup seni çınarın altına çekiyor.'],
      ['ece', 'Sende bir şey var. Bugün herkese evet diyorsun. Sen kimseye evet demezsin. Sen bana bile evet demezsin, iki kere sormam gerekir.'],
      ['ece', 'Fincan mı? Yine fincan mı? Bir şey mi kaybettin?', 'ece_biliyor'],
      ['ece', 'Hasta mısın? Biri seni tehdit mi ediyor? Kaan mı? Söyle, giderim, yüzüne söylerim.', 'ece_bilmiyor'],
      [N, 'Çınarın öbür tarafından ince bir tıkırtı geliyor, porselenin porselene değişi. Defne bankta oturmuş, fincanını tabağına bırakmış.'],
      ['defne', 'Hayır kaybolmuş. Fincanım bana söyledi. Elli yıldır ilk defa bir şey söyledi ve söylediği şey bu oldu.'],
      [N, 'Defne kalkıp yanınıza geliyor. Kurdelesi bugün siyah, elindeki gösteri programının kenarları kalemle dolmuş.'],
      [N, 'Defne’nin gözlerinin altı mor. Programın kenarında dakikalar, saniyeler, çizilip yeniden yazılmış. Bu kız gösteri değil, uzay fırlatması yönetiyor.'],
      ['defne', 'Ben dolandırmayı sevmem. Doğrudan soracağım. Hayır diyemediğini bile bile soracağım. Bu ayıp, biliyorum.'],
      ['defne', 'Bu akşam provaya cezveni getirir misin? Bana. Bir fincanlığına.'],
      [N, 'Ece’nin ağzı açılıyor, sen de ağzını açıyorsun ve kelime yine o boşluğa gidiyor. Defne bekliyor. Gözleri yorgun, bu sabah hiç uyumamış gibi.']],
      sure: 9,
      ipucu: 'Hayır diyemiyorsan başka bir kapı bul. Soruya soruyla cevap vermek de bir cevaptır. Susmak da.',
      choices: [
        { t: 'Soruyla cevap ver: “Sen bana fincanını verir misin?”', to: 'k4b', set: 'defne_takas', guven: { defne: +1 } },
        { t: 'Ece’ye bak. Senin yerine o cevap versin.', to: 'k4b', set: 'ece_kalkan', guven: { ece: +1 }, toast: 'Ece öne çıktı.' },
        { t: 'Hiçbir şey söyleme. Arkanı dön ve yürü.', to: 'k4b', set: 'sustu', varsayilan: true, guven: { defne: -1 } }] },

    k4b: { set: 'bahce', on: ['ece', 'defne'], lines: [
      [N, 'Defne bir an donup kalıyor, sonra gülüyor. Gerçekten, ilk kez gülüşü yüzüne kadar ulaşıyor.', 'defne_takas'],
      ['defne', 'Kelimesi kelimesine. İyisin. Hayır, vermem. Ben hayır diyebiliyorum. Sen diyemiyorsun. Ama güzel hamleydi.', 'defne_takas'],
      ['defne', 'Biliyor musun, babaannem bütün gün pencereden bakar. Yokuşun başına. Senin evinin olduğu yere. Elli yıl. Ben o pencerenin yanında büyüdüm. Bir kere de bana dönüp bakmadı.', 'defne_takas'],
      ['ece', 'Hayır. Getirmeyecek. Ben söylüyorum. Ben bu kişinin hayır kelimesiyim bugün.', 'ece_kalkan'],
      [N, 'Ece’nin sesi bir an titriyor, sonra sağlamlaşıyor. Defne kaşlarını kaldırıyor ve Ece’ye ilk kez bir rakibe değil, bir insana bakar gibi bakıyor.', 'ece_kalkan'],
      ['defne', 'Peki Ece. İyi. Arkadaşına sahip çık. Herkesin öyle biri yok.', 'ece_kalkan'],
      [N, 'Arkanı dönüp yürüyorsun ve Ece peşinden geliyor. Arkandan Defne’nin sesi gelmiyor. Gelmemesi daha kötü.', 'sustu'],
      [N, 'Merdivenin başında dönüp bakıyorsun. Defne bankta, parmağıyla fincanın içine, telveye bir şey yazıyor, sonra fincanı kapatıyor.', 'sustu'],
      [N, 'Defne programını koltuğunun altına alıp uzaklaşıyor. Arkasından bakarken kurdelesinin ucunun yırtık olduğunu, bir parçasının kesilmiş gibi eksik olduğunu görüyorsun.'],
      [N, 'Zil çalıyor ve Ece sana dönüyor: “Öğle arası salonun kapısında. Sonuçlar asılıyor. Elimi tut. Ama hayır deme. Zaten diyemiyorsun.” Gülümsemeye çalışıyor, başaramıyor.']],
      next: 'k4c' },

    k4c: { set: 'bahce', bolum: 'Teneffüs · Matematik sonuçları', on: ['ece'], lines: [
      [N, 'İkinci teneffüste Nurhan Hoca sınav kâğıtlarını sınıf sınıf dağıtıyor. Senin sınıfının kapısında durup kâğıtları sayıyor ve birini destenin en altına koyuyor.'],
      [N, 'Seninki en altta. Nurhan Hoca kâğıdı uzatırken bir an bırakmıyor: yüz, kırmızı kalemle, daire içinde. Altında küçük bir not var: “Cuma günü bir sınav daha. Yalnız ikimiz.”', 'hepsini_yazdi'],
      [N, 'Yüz almak bu kadar ağır olmamalıydı. Arka sıradaki çocuk soruyor: “Kopya mı çektin?” Hayır diyemiyorsun. “Çekmedim” diyorsun. O da oluyor ama hiç inandırıcı değil.', 'hepsini_yazdi'],
      [N, 'Kâğıdında altmış beş var. Bildiğin yerler dolu, bilmediğin yerler bembeyaz. Nurhan Hoca boşluklara küçük kırmızı soru işaretleri koymuş. Birinin yanına: “Bunu biliyordun, neden yazmadın?”', 'durust'],
      [N, 'Biliyordun, fincan söylemişti, ama yazmadın. Nedenini Nurhan Hoca’ya anlatamazsın. Yine de kâğıda bakınca içinde garip bir gurur var: altmış beşin hepsi senin.', 'durust'],
      [N, 'Kâğıdında kırk iki var. Dördüncü sorunun ilk satırı doğru, gerisi tamamen senin. Nurhan Hoca hiçbir şey yazmamış, yalnızca kırk ikinin altını bir kez çizmiş.', 'ters_cevirdi'],
      [N, 'Kâğıdında kırk. Ece’nin sesini dilediğin gece türevi unuttun. Ece “Benim yüzümden” diyor. “Senin değil, türevin yüzünden.” Gülüyor. Ağlamaya yakın bir gülüş.', 'dilek_ses'],
      [N, 'Kâğıdında yüz var: on iki soru, on iki temiz cevap. Nurhan Hoca kâğıdı verirken hiçbir şey demiyor, yalnızca kaşlarını kaldırıyor. Fincan dediğin her şeyi yaptı, fazlasını değil.', 'dilek_dikkatli'],
      [N, 'Kâğıdının köşesinde, yırttığın yerin hemen yanında Nurhan Hoca’nın kırmızı kalemle bir notu var: “Sınavda mektuplaşılmaz. Ama güzel kalp.” Yüzün yanıyor.', 'kaana_not'],
      [N, 'Kaan’ın sırası kapının yanında. Kâğıdını alıp katlamadan çantasına sokuyor. Kâğıdın üstünde not yok, yalnızca köşede o fincan, o kalp ve o çizik.'],
      ['ece', 'Benim notum otuz sekiz. Söyleme kimseye. İzmir’deki okul öğrenmesin. Bir de, iyi ki taşınıyormuşum, diyeceğim, ama demeyeceğim.'],
      [N, 'Ece kâğıdını ikiye, sonra dörde katlayıp bir uçak yapıyor ve pencereden fırlatıyor. Uçak bahçenin üstünde bir tur atıp çınarın dalına takılıyor. Otuz sekizin bile bir uçuş hakkı var.'],
      [N, 'İkiniz de dala bakıyorsunuz. Kâğıt uçak rüzgârda sallanıyor ama düşmüyor. Ece “Bir şey kalsın burada” diyor, sonra zil çalıyor ve salonun önüne koşuyorsunuz.']],
      next: 'f2grup' },

    k5: { set: 'gazino', bolum: 'Öğle arası · Salonun kapısı', on: ['ece', 'defne'], lines: [
      [N, 'Konferans salonunun kapısındaki ilan panosunun önünde bir kalabalık var. Müzik öğretmeni elinde raptiyelerle geliyor ve kalabalık ikiye ayrılıyor, bir peygamber edasıyla.'],
      [N, 'Listeyi asıyor: en üstte büyük harflerle “Solo: Ece”, altında küçük bir not, “Gösterinin kapanış şarkısı.” Sunucu: Defne Aksoy.', 'dilek_ses'],
      [N, 'Defne listeye bakıyor ve yüzü bembeyaz oluyor. Ece’ye dönüp yalnızca üçünüzün duyabileceği alçak bir sesle “O ses senin değil” diyor. Ece bir adım geri çekiliyor.', 'dilek_ses'],
      [N, 'Listeyi asıyor: “Solo: Defne Aksoy.” Altında: “Koro ve yedek solist: Ece.” Ece’nin parmakları elinin içinde kaskatı.', 'kaan_pesinde'],
      [N, 'Seçmede yarıda kalan nakarat ve kapıdan çıkarken arkanda bıraktığın sessizlik geliyor aklına. Ece sana bakmıyor, listeye bakıyor. Bir süre daha bakıyor.', 'kaan_pesinde'],
      [N, 'Listeyi asıyor: “Solo: Ece.” Altında müzik öğretmeninin el yazısıyla bir not var: “Çatlağın içinden geçip devam ettiği için.” Sunucu: Defne Aksoy.', 'isaret'],
      [N, 'Listeyi asıyor: “Solo: Ece”, ikinci ses olarak senin adın. Altında bir not: “Bu bir düet seçmesi değildi. Ama oldu.” Sunucu: Defne Aksoy.', 'duet'],
      [N, 'Defne listeye bir kez bakıp kurdelesinin yırtık ucunu parmağına doluyor, sonra kimseye bir şey demeden kalabalığın arasından çıkıp gidiyor.'],
      [N, 'Kalabalık dağılırken birkaç kişi Ece’yi tebrik ediyor. Biri omzuna vuruyor, biri “Defne’yi geçtin ha” diyor. Ece her birine teşekkür ediyor ama gözü hep sende, yardım ister gibi.', '!kaan_pesinde'],
      [N, 'Kalabalık dağılırken birkaç kişi Ece’nin omzuna dokunuyor ama kimse bir şey söylemiyor. Yedek solist. Ece bu kelimeyi ağzında evirip çeviriyor, bir şekerin tadını anlamaya çalışır gibi.', 'kaan_pesinde'],
      [N, 'Ece seni salonun boş koridoruna çekip sırtını duvara dayıyor. Kalabalığın sesi uzaktan geliyor.'],
      ['ece', 'Cumartesi. Gösteri cumartesi. Pazar sabahı da biz gidiyoruz. İzmir. Bunu biliyorsun zaten. Tekrar söylemek istedim. Söyledikçe gerçek oluyor.', 'tasinma_acik'],
      ['ece', 'Sana bir şey söylemem lazım. Dün akşam annem kesinleştirdi. Pazar sabahı taşınıyoruz. İzmir’e. Gösteriden bir gün sonra.', '!tasinma_acik'],
      [N, 'Ece’nin gözleri kuru. Bunu çok önceden, çok ağlayarak hazırlamış. Sen hazırlanmadın ve kelimeler yine o boşluğa gidiyor.', '!tasinma_acik'],
      ['ece', 'Son gösterim bu. Bu okulda, seninle. Bir şey istiyorum senden. Fincanına söyle. Sesim titremesin. Bir kere olsun titremesin.', 'ece_biliyor'],
      ['ece', 'Keşke bir sihir olsa. Bir gece için. Sesim titremese. Bir kere olsun.', 'ece_bilmiyor'],
      [N, 'Ece’nin isteği koridorda asılı kalıyor. Fincan evde, kesede, yuvasında. Akşam pişecek kahvede hangi kelimeleri söyleyeceğini şimdi seçmen gerekiyor, kelimesi kelimesine.']],
      ipucu: 'Fincan her kelimeyi tartar, sen tartmasan bile. Bir dilek daha bir kelime daha demek. Dilememek de bir cevap.',
      choices: [
        { t: 'Akşam fincana diyeceğin cümle: “Ece’nin sesi gösteride hiç titremesin.”', to: 'k5b', set: 'dilek_titreme' },
        { t: 'Akşam fincana diyeceğin cümle: “Ece gösteride hiç korkmasın.”', to: 'k5b', set: 'dilek_korku' },
        { t: 'Ece’ye dön: “Senin sesine büyü lazım değil.” Ve dileme.', to: 'k5b', set: 'dileksiz', adim: 'f2_bedel.ece', guven: { ece: +1 }, toast: 'Ece sana uzun uzun baktı.' }] },

    k5b: { set: 'sokak', bolum: 'Okul çıkışı · Yokuş', on: ['ece'], lines: [
      [N, 'Okul çıkışı yokuşu birlikte iniyorsunuz ve Ece her vitrinin önünde biraz duruyor: bakkal, kırtasiye, kuaför, eczane. Sanki hepsini ezberliyor, İzmir’de sınav olacakmış gibi.'],
      ['ece', 'İzmir’de deniz varmış. Her yerden görünüyormuş. Annem öyle diyor. Ben denizden korkarım, biliyorsun. Annem bunu unuttu galiba.'],
      [N, 'Yaşlı bakkal Ece’yi görünce kepengi yarıya indirmişken durup bir nakarat mırıldanıyor ve Ece kızarıyor. Mahalle o gecenin şarkısını unutmamış.', 'pencere'],
      [N, 'Karşı balkondan bir kadın bağırıyor: “Kızım, o gece sen miydin? Ben de söyledim, sesim hiç o kadar güzel olmamıştı!” Ece sana bakıyor. Sen omuz silkiyorsun. Hayır diyemiyorsun ki.', 'pencere'],
      [N, 'Ece yokuşta kendi kendine mırıldanıyor, havaya ince altın bir nota kaçıyor. Avucuyla yakalayıp cebine koyuyor.', 'anne_ayar'],
      [N, 'Ece’nin yanında yürürken bir kelimeyi hep ağzının ucunda tutuyorsun, söylemek için değil, unutmamak için. Hâlâ orada mı diye yokluyorsun. Orada, şimdilik.'],
      [N, 'Ece’nin evinin önüne geldiğinizde balkonda üst üste dizilmiş koliler görüyorsun. Birinin üstüne keçeli kalemle “Ece kitaplar” yazılmış, bir başkasına “Kırılacak.”'],
      ['ece', 'Hangi koliye seni koyayım? Kırılacak mı, kitaplar mı?'],
      [N, 'Şaka yapıyor ve gülmen gerekiyor, gülüyorsun. Ece kapıdan girip merdivende dönüp bakıyor.'],
      ['ece', 'Akşam gelmeyeyim mi? Gelsem mi? Sen söyle. Ama hayır deme. Ha, doğru, diyemiyorsun. O zaman geliyorum.', 'dileksiz'],
      ['ece', 'Akşam fincanla bir şey yapacaksan, bana söyleme. Sürpriz olsun. Ya da olmasın. Bilmiyorum. Kafam koli gibi.', '!dileksiz'],
      [N, 'Kapı kapanıyor ve balkondaki koliler rüzgârda hafifçe sallanıyor. Yokuşun sonunda, yeşil kapının önünde, uzakta, bastonlu biri seni izliyor.']],
      next: 'k6' },

    k6: { set: 'oda', bolum: 'Akşamüstü · Mutfak', mood: 'sihir', on: ['ece?dileksiz'], lines: [
      [N, 'Akşamüstü mutfakta bakır cezve ocakta duruyor. Anneannen odasında ve radyo kapalı. Ev hiç bu kadar sessiz olmamıştı, buzdolabının uğultusu bile kulağına konser gibi geliyor.', '!dileksiz'],
      [N, 'Bütün gün o cümleyi tarttın: sesi titremesin. Ama titreme ne demek, korku mu, heyecan mı, nefes mi, fincan hangisini anlayacak? Bilmiyorsun ve köpük kabarıyor.', 'dilek_titreme'],
      [N, 'Bütün gün o cümleyi tarttın: hiç korkmasın. Ama korku kötü bir şey mi, Ece’yi kenardan geri çeken şey de korku değil mi? Bilmiyorsun ve köpük kabarıyor.', 'dilek_korku'],
      [N, 'Ocağın başında anneannenin sesi kulağında: o gün en çok söylediğin kelime. Bugün en çok ne söyledin? Olur dedin, tabii dedin, bakarım dedin. Bir de bir ad. Bunu düşünmemeyi seçiyorsun.', '!dileksiz'],
      [N, 'Fincana eğilip cümleyi kelimesi kelimesine söylüyorsun. Yaldızın üstünde ışık bir tur atıyor ve telve çöküyor.', '!dileksiz'],
      [N, 'Sonra telefonu alıp Ece’yi arıyorsun. Tamam, oldu diyeceksin. Ağzını açıyorsun ve adı gelmiyor.', '!dileksiz'],
      [N, 'Bugün o adı kaç kere söyledin? Koridorda, listenin önünde, telefonda. En çok onu söyledin, fincan da onu aldı. Telefonda Ece “Alo? Alo?” diyor. Sen sadece nefes alıyorsun.', '!dileksiz'],
      [N, 'Ece mutfakta oturuyor ve sen bakır cezveyi değil, annenin alüminyum cezvesini ocağa koyuyorsun. Sıradan kahve, sıradan fincanlar. Ece fincanını ters çevirip tabağın üstünde soğumasını bekliyor.', 'dileksiz'],
      ['ece', 'Ben fal bakmayı bilmem ama bakıyorum. Burada bir yol var. Burada bir kuş. Burada, bak, boncuklu bir oğlan. Kulakları kızarmış. Çok net.', 'dileksiz'],
      ['ece', 'Burada da ben varım. Sahnede. Sesim titriyor. Ama sen ön sıradasın. Bu fal da gerçek olsun. Büyüsüz.', 'dileksiz'],
      [N, 'Gülüyorsunuz. Ece fincanını bırakıp seninkine uzanıyor, içine bakıp bir şey diyecekken susuyor. Tam o anda kesedeki mineli fincanın içinden bir tıkırtı geliyor.', 'dileksiz'],
      [N, 'Kesedeki mineli fincanı çıkarıyorsun. İçi temiz olmalıydı, dün yıkadın. Ama dibinde senin koymadığın ıslak bir telve tabakası var.'],
      [N, 'Telvenin üstünde parmakla yazılmış gibi harfler beliriyor. Biri yazıyor, şu anda, uzakta, başka bir fincanın dibinde.'],
      [N, '“Cezve benim olacak. Gösteride herkes beni dinleyecek.”'],
      [N, 'Harfler yavaşça siliniyor, sonra daha küçük, daha titrek bir satır beliriyor: “Söylersen olur. Yazarsan gider. Babaannem öyle derdi.”'],
      [N, 'Kelimesi kelimesine: fincana söylenen dilek olur, fincana yazılan ise ikizine gider. Defne bunu senden önce biliyordu. Parmağın yavaşça telveye yaklaşıyor.']],
      ipucu: 'Yazarsan Defne okur. Silersen bir kapıyı kapatırsın. Başkasına gösterirsen yükü paylaşırsın.',
      choices: [
        { t: 'Parmağınla telveye yaz: “Neden?”', to: 'k6b', set: 'defneye_yazdi', guven: { defne: +1 } },
        { t: 'Fincanı musluğun altına tut, izi sil', to: 'k6b', set: 'izi_sildi', guven: { defne: -1 } },
        { t: 'Telvenin fotoğrafını çek, Kaan’a gönder', to: 'k6b', set: 'kaana_gosterdi', guven: { kaan: +1 } }] },

    k6b: { set: 'oda', mood: 'sihir', on: [], lines: [
      [N, 'Telveye “Neden?” yazıyorsun. Harfler parmağının altında koyulaşıp kayboluyor. Gittiler. Bir süre hiçbir şey olmuyor.', 'defneye_yazdi'],
      [N, 'Sonra telve kıpırdıyor ve Defne’nin yazısı bu sefer yavaş, düzgün, bir ödev yazar gibi beliriyor: “Çünkü bir kere birinin bana bakmasını istiyorum. Bir kere. Bütün salon.”', 'defneye_yazdi'],
      [N, 'Bir satır daha geliyor, daha da küçük: “Sen bilmezsin. Sana herkes bakar.” Sonra telve kuruyor ve harfler bir daha gelmiyor.', 'defneye_yazdi'],
      [N, 'Musluğun suyu telveyi alıp götürüyor. Harfler giderken bir an daha parlıyor, sonra yok oluyor. Fincan tertemiz, ama içinde bir şey kırılmış gibi soğuk.', 'izi_sildi'],
      [N, 'Fincanı kurulayıp yuvasına koyuyor, kesenin ağzını sıkıca bağlıyorsun. Kesenin içinden bir süre daha ince bir tıkırtı geliyor, sonra o da susuyor.', 'izi_sildi'],
      [N, 'Fotoğraf gidiyor. Üç nokta beliriyor, kayboluyor, yine beliriyor. Sonunda Kaan’ın cevabı geliyor: “Bu Defne’nin el yazısı. Provada yanından ayrılmayacağım. Seninkinden de.”', 'kaana_gosterdi'],
      [N, 'Bir mesaj daha düşüyor: “Bu arada. Fotoğrafın köşesinde senin yüzün de çıkmış. Fincana yansımış. Silme.” Telefonu bırakıyorsun, yüzün yanıyor ve silmiyorsun.', 'kaana_gosterdi'],
      [N, 'Anneannen mutfak kapısında beliriyor ve kesenin bağını, fincanı, yüzünü görüyor. Hiçbir şey sormadan kesenin ipini bir kez daha sıkıp sana veriyor.'],
      ['anne', 'Provaya götür. Yanından ayırma. Telve sabah ezanına kadar kurumaz. Bir şey ters giderse fincanı ters çevir. Unutma.'],
      [N, 'Keseyi çantana koyuyorsun, çanta bir anda ağırlaşıyor: bir cezve, bir fincan, ıslak bir dilek. Okul yolunda çantayı bir kere bile indirmiyorsun. Bomba taşır gibi.']],
      next: 'k6c' },

    k6c: { set: 'gazino', bolum: 'Kulis · Provadan önce', on: ['defne'], lines: [
      [N, 'Salona herkesten önce varıyorsun. Kulisin kapısı aralık, içeride tek bir lamba yanıyor. Aynanın etrafındaki ampullerin yarısı yanmış, yarısı sönük.'],
      [N, 'Defne aynanın önünde oturmuş saçını örüyor, bozuyor, yeniden örüyor. Kurdele masanın üstünde, yırtık ucu sana dönük.'],
      [N, 'Seni aynada görüyor ama dönmüyor. Örgüsünü bitirip yalnızca aynadaki sana konuşuyor.'],
      ['defne', 'Biliyor musun, babaannemin evinde bir pencere var. Yokuşun başına bakar. Ben o pencerenin önünde ödev yaptım, oyun oynadım, şarkı söyledim. Babaannem hep pencereye baktı.'],
      ['defne', 'Bir kere gösteride söyledim, ilkokulda. Babaannem gelemedi tabii. Kapıdan çıkamaz. Kasete kaydettim, eve götürdüm. Dinledi. Bitince “Saniye de böyle söylerdi” dedi.'],
      [N, 'Defne kurdeleyi saçına parmak uçları beyazlayana kadar sıkı, çok sıkı bağlıyor.'],
      ['defne', 'Fincan bana elli yıldır susan bir şeyin sesini getirdi. Senin doğum günün gecesi. Babaannemin pencereden baktığı evden. Ve ben onu dinlerken bir şey anladım.'],
      ['defne', 'O cezve hep sizdeydi. Hep. Dilek hep sizindi. Biz yalnızca bekleyendik.'],
      [N, 'Çantanın askısını omzunda sıkıyorsun ve Defne bunu aynada görüyor. Gözleri çantaya kayıp yeniden yüzüne dönüyor.'],
      ['defne', 'Korkma. Ben hırsız değilim. Daha değil.'],
      [N, 'Kapıdan koronun sesleri geliyor. Defne kalkıp kulaklığını takıyor, programı alıyor ve yanından geçerken yine omzuna toz silker gibi dokunuyor. Bu sefer eli biraz daha uzun kalıyor.'],
      [N, 'Kulis boşalıyor ve aynada yalnızca sen kalıyorsun. Ampullerden biri cızırdayıp sönüyor. Çantan omzunda, ağır. Şimdilik ağır.']],
      next: 'f2ara' },

    k7: { set: 'gazino', bolum: 'Genel prova · Akşam', on: ['ece', 'defne', 'kaan'], lines: [
      [N, 'Konferans salonu ışıl ışıl: perdenin önünde merdivenler, sahnede bir projektör, kulis kapısında karton ay. Biri ayın kenarını sonunda gümüşe boyamış. Ay da gösteriye hazır.'],
      [N, 'Defne elinde program, başında kulaklıkla sahnenin önünde herkese bir yer, herkese bir saniye dağıtıyor. Önünden geçerken çantana bakıyor, bir saniye fazla.'],
      [N, 'Kaan ışık kabininin camının arkasında. Seni görünce elini kaldırıp bileğindeki boncuğu gösteriyor, yerinde.'],
      [N, 'Prova: önce koro, sonra sözleri kolunda yazılı bir şiir, sonra bir skeçte biri repliğini unutuyor, öbürü onunkini de söylüyor. Defne hepsini kronometreyle tutuyor. Zaman bile ona hesap veriyor.'],
      [N, 'Sonra sıra kapanış şarkısına geliyor.'],
      [N, 'Ece sahneye çıkıyor, müzik başlıyor ve Ece ağzını açınca şarkı çıkıyor. Kusursuz, dümdüz, titreşimsiz. Bir metro anonsu gibi, bir bilgisayarın okuduğu bir şiir gibi.', 'dilek_titreme'],
      [N, 'Hiç titremiyor. Kelimesi kelimesine. Ne korku, ne heyecan, ne o güzel dalgalanma. Müzik öğretmeni kulaklarını tıkıyor. Ece’nin yüzü bembeyaz, sesi dümdüz.', 'dilek_titreme'],
      [N, 'Ece sahneye çıkmıyor, sahnenin üstündeki ışık merdivenine tırmanıyor. En tepede, projektörün yanında, bir ayağı boşlukta, şarkının ilk kıtasını söylüyor.', 'dilek_korku'],
      [N, 'Ece aşağı inip müzik öğretmenine kravatının çok çirkin olduğunu söylüyor. Defne’ye dönüyor: “Senden korkmuyorum, hiç korkmadım.” Sonra sahnenin kenarından boşluğa bir adım atıyor. Hiç korkmuyor. Yer çekimi de ondan korkmuyor.', 'dilek_korku'],
      [N, 'Ece sahneye çıkıyor. Elleri titriyor, mikrofon titriyor, ilk notada sesi titriyor. İkinci notada sana bakıyor ve üçüncü notada sesi hâlâ titriyor ama artık umursamıyor.', 'dileksiz'],
      [N, 'Defne sahnenin kenarında kıpırdamadan izliyor. Bir an Ece’ye, bir an çantana bakıyor. Kulaklığından bir şey söylüyor ve ışıklar yarım saniye sönüp yanıyor.'],
      [N, 'Salonun arka kapısı açılıp kapanıyor. Biri girdi mi çıktı mı göremiyorsun. Işık kabininde Kaan telaşlı elleriyle sürgülerin arasında bir şey arıyor.'],
      [N, 'Çantan yanındaki sandalyenin üstünde duruyor. Her şey bir anda oluyor ve hepsi aynı anda senden bir şey istiyor.']],
      ipucu: 'Telve hâlâ ıslak. Fincanı ters çevirirsen dilek gider ama bedel kalır. Nereye koşarsan çantan orada kalır.',
      choices: [
        { t: 'Çantayı kap, kulise koş, fincanı ters çevir', to: 'k7b', if: '!dileksiz', set: 'geri_aldi', guven: { ece: +1 } },
        { t: 'Çantayı sandalyede bırak, sahneye çık, Ece’nin yanında dur', to: 'k7b', set: 'birakti', guven: { ece: +1 } },
        { t: 'Kaan’ın yanına, ışık kabinine koş', to: 'k7b', set: 'kabin', guven: { kaan: +1 } }] },

    k7b: { set: 'gazino', on: ['ece', 'kaan?kabin'], lines: [
      [N, 'Kulisin karanlığında keseyi açıyorsun. Fincanın telvesi hâlâ ıslak ve ters çeviriyorsun. Sahneden bir ses geliyor: Ece’nin kendi sesi, titreyerek ve gerçek olarak geri dönüyor.', 'geri_aldi'],
      [N, 'Fincanı tabağın üstünde ters bırakıp sahneye koşuyorsun. Çantan kulisteki sandalyede ağzı açık kalıyor ve arkana bakmıyorsun.', 'geri_aldi'],
      [N, 'Ece’nin adını söylemeye çalışıyorsun ama yine olmuyor. Dilek gitti, bedel kaldı. Anneannen söylemişti, fincan aldığını geri vermez.', 'geri_aldi'],
      [N, 'Sahneye çıkıp Ece’nin yanında duruyorsun. Bir şey yapmıyorsun, sadece duruyorsun ve Ece’nin omzu omzuna değiyor.', 'birakti'],
      [N, 'Ece’nin dümdüz sesi senin yanında ilk kez bir yerde, minicik, bir saç teli kadar kırılıyor. Ama kırılıyor. Fincanın bile bilmediği bir yer varmış.', 'dilek_titreme'],
      [N, 'Ece’yi sahnenin kenarından geri çekip kolunu sıkıca tutuyorsun. Ece gülüyor ve korkusuzluğu elinin ağırlığında bir an duraklıyor.', 'dilek_korku'],
      [N, 'Ece’nin titreyen elini tutuyor ve şarkının sonuna kadar bırakmıyorsun. Bitirdiğinde yerinde sallanıyor ama ayakta. Salonun arkasından biri ıslık çalıyor.', 'dileksiz'],
      [N, 'Kabinin merdivenini ikişer ikişer çıkıyorsun, Kaan kapıyı açıyor. Düğmeler, sürgüler, kırmızı ışıklar. Bir sürgüyü itiyor, sahne altına boyanıyor.', 'kabin'],
      ['kaan', 'Buradan her şey görünüyor. Herkesin nereye baktığı. Bak, Defne kimseye bakmıyor. Bir tek senin sandalyene.', 'kabin'],
      [N, 'Omuzlarınız arasında bir parmak boşluk. Sürgüyü beraber tutuyorsunuz, parmakları seninkinin üstünde. Sahne kararıp daha parlak yanıyor. Elektrik faturasına romantik katkı.', 'kabin'],
      [N, 'Arkadaki sandalyelerden biri gıcırdıyor, dönüp bakıyorsun. Boş. Yalnızca bir koltuğun altında bir şey parlıyor, bordo bir kurdele parçası mı, bir ışık yansıması mı, buradan anlaşılmıyor.'],
      [N, 'Prova bitiyor: alkış, sandalye gıcırtısı, biri bir kalem düşürüyor. Defne kulaklığını çıkarıp herkese teşekkür ediyor ve sesi her zamankinden yumuşak.'],
      [N, 'Çantanı alıp omzuna atıyorsun. Hafif, ama fark etmiyorsun.'],
      ['kaan', 'Hadi. Yeşil kapı. Babaannem uyanık. Hep uyanık zaten.']],
      next: 'f2kaan' },

    k8: { set: 'sokak', bolum: 'Gece · Yeşil kapı', mood: 'gece', on: ['nermin', 'kaan'], lines: [
      [N, 'Yokuşun sonundaki yeşil kapının boyası kat kat kalkmış, altından mavi, onun altından kırmızı çıkıyor. Bahçede bir limon ağacı, bir hasır sandalye ve bir lamba var.'],
      [N, 'Kapının arkasında, bahçenin içinde bastonuna yaslanmış yaşlı bir kadın duruyor, kapıdan bir adım mesafede. Elli yıldır o adımı atamamış bir kadın.'],
      ['nermin', 'Saniye’nin torunu. Aynı burun. Aynı inat. Gel, kapıya kadar gel. Ben gelemem, sen bilirsin.'],
      [N, 'Bahçe kapısının eşiğinde, toprakta kireçle çekilmiş gibi beyaz bir çizgi var. Kimse çekmemiş. Elli yılda, Nermin Hanım’ın her sabah durduğu yerde kendi kendine oluşmuş.'],
      [N, 'Kapıya yaklaşıyorsun. Nermin Hanım’ın elleri bastonunun üstünde ve bileğinde Kaan’ınkinin aynısı, kahverengi bir ipe dizilmiş mavi bir boncuk var.'],
      ['nermin', 'Kaan’a ben verdim o boncuğu. Gittiği yerde bana bir şey getirsin diye. Hep bir şey getirir. Bu sefer seni getirdi.'],
      ['nermin', 'Ben sizin cezveyi istemiyorum. Kaan yanlış anlattıysa onun suçu değil. Ben sadece bir kere yokuşun başına kadar yürümek istiyorum. Saniye’nin penceresinin altına.'],
      [N, 'Hasır sandalyenin üstünde yarım kalmış mavi bir örgü duruyor. Bir kolu bitmiş, öteki başlanmamış. Elli yıldır böyle mi diye düşünüyorsun, sonra kendine gülüyorsun. O kadar da değil herhâlde, umarım.'],
      [N, 'Kaan senin yanında, kapının dışında, ellerini ceplerine sokmuş duruyor. Babaannesine bakarken yüzü hiç görmediğin kadar genç.'],
      [N, 'Sabah sözünü tutmuşsun. Önce babaanneni göreyim demiştin ve işte. Nermin Hanım bunu biliyor gibi başını eğiyor.', 'nermin_sozu'],
      [N, 'Mutfaktaki alüminyum cezve geliyor aklına. Kaan’a yarın getiririm demiştin. Nermin Hanım’ın yüzüne bakınca o cezveyi aklından silip atmak istiyorsun.', 'sahte_cezve'],
      ['nermin', 'Biliyor musun, ben o gösteride söyleyecektim. Saniye’yle birlikte. Saniye birinci ses, ben ikinci. Gösteriden sonra trene binecektim. Bavulum kuliste hazırdı.'],
      ['nermin', 'Gösteri sabahı bavulun kilidi bozuldu. Öğlen trenin bileti kayboldu. Akşam babamın arabası yolda kaldı. Gece de anladım. Saniye bana bir şey yaptı.'],
      [N, 'Nermin Hanım limon ağacından bir yaprak koparıp parmaklarının arasında eziyor ve koku yayılıyor. Sesinde öfke yok. Bir hava durumu anlatır gibi konuşuyor.'],
      ['nermin', 'Saniye bana kızgın sanıyor. Değilim. Elli yıl çok uzun bir süre kızgın kalmak için. Ben sadece yoruldum.'],
      ['nermin', 'Bir de şunu söyle ona. O gece fincanı ona fırlattığımda, kendime dönsün diye fırlatmadım. Ona ulaşsın diye fırlattım. Fincan beni anlamadı. Kelimesi kelimesine anladı.'],
      [N, 'Nermin Hanım anneannenin radyosundaki nakaratı mırıldanmaya başlıyor. Yüksek yere geliyor ve tam orada, Ece’nin çatladığı yerde susuyor.']],
      ipucu: 'Bir söz verirsen yarın onu tutman gerekir. Bir buluşma önerirsen iki yaşlı kadını aynı kapıya getirirsin. Kaan’ı sorgularsan cevap alırsın ama bir şey kaybedebilirsin.',
      choices: [
        { t: 'Söz ver: “Sizi bu bahçeden çıkaracağım.”', to: 'k8b', set: 'nermine_soz', guven: { kaan: +1 } },
        { t: 'Öner: “Önce anneannemle yüz yüze konuşmalısınız.”', to: 'k8b', set: 'bulusma_fikri', guven: { anne: +1 } },
        { t: 'Kaan’a dön: “Bütün bunlar için mi bana yaklaştın?”', to: 'k8b', set: 'kaan_sorgu', guven: { kaan: -1 } }] },

    k8b: { set: 'sokak', mood: 'gece', on: ['nermin', 'kaan'], lines: [
      [N, 'Nermin Hanım’ın gözleri parlıyor. “Söz büyük kelime. Saniye de bana bir söz vermişti. Gösteride yanımda olacağına. Sonra fincana bir dilek söyledi.”', 'nermine_soz'],
      [N, 'Kaan sana dönüyor ve bir şey söylemiyor, ama elini kapının demirine, senin elinin yanına koyuyor. İki el, bir kapı.', 'nermine_soz'],
      ['nermin', 'Yüz yüze. Saniye’yle. Elli yıl. Belki. Belki gelir. O gösteri salonuna bir kere daha girersem, belki gelir.', 'bulusma_fikri'],
      [N, 'Nermin Hanım bunu söylerken bastonunu bırakıp iki eliyle kapının demirini tutuyor. Kaan şaşkınlıkla fısıldıyor: “Hiç bırakmazdı o bastonu.”', 'bulusma_fikri'],
      ['kaan', 'Evet. Başta evet. Cezve için geldim. Sana söylemiştim.', 'kaan_sorgu'],
      ['kaan', 'Ama şu an burada olmamın cezveyle hiçbir ilgisi yok. Bunu sana ispat edemem. Kelimesi kelimesine ispat edemem.', 'kaan_sorgu'],
      [N, 'Nermin Hanım önce torununa, sonra sana bakıyor ve bir şey söylemiyor, ama dudaklarının kenarında bir gülümseme var. Yaşlı bir kadın gençlerin kavgasını çok görmüştür.', 'kaan_sorgu'],
      [N, 'Nermin Hanım lambayı söndürmeden soruyor: “Saniye hâlâ zeytin çekirdeklerini dokuz dokuz mu diziyor?” Başını sallıyorsun. Gülüyor. “Dokuz yaşında tanıştık. Söylemedi değil mi? Söylemez.”'],
      [N, 'Kaan kapının kanadını yavaşça kapatıyor ve aranızda yeşil boyalı demir çubuklar kalıyor. Elini uzatıp boncuğunun ipini düzeltiyor ve yalnızca “Yarın” diyor.'],
      [N, 'Eve yalnız dönüyorsun. Kaan babaannesini içeri sokmak için kapıda kaldı. Yokuş aşağı inerken çantan omzunda, hafif.'],
      [N, 'Çok hafif.']],
      next: 'k9' },

    k9: { set: 'oda', bolum: 'Gece yarısı · Oda', mood: 'gergin', on: [], lines: [
      [N, 'Eve giriyorsun. Annen bulaşıkta. “Prova nasıldı?” “İyiydi.” “Yemek?” “Olur.” Aç değilsin. Makarnayı tabakta gezdirip odana kaçıyorsun. Kelimesiz hayat mideye de dokunuyor.'],
      [N, 'Odanda çantayı masanın üstüne boşaltıyorsun: defterler, kalem kutusu, prova programı, bir nane şekeri kâğıdı. Kese yok.'],
      [N, 'Bir daha bakıyorsun. Çantanın her gözünü, masanın altını, yatağın altını, merdiveni, kapının önünü. Kese yok, cezve yok, fincan yok.'],
      [N, 'Kulisin sandalyesi, ağzı açık çanta ve arkana bakmadan koşman geliyor gözünün önüne.', 'geri_aldi'],
      [N, 'Salonun sandalyesi, sahneye çıkarken arkanda bıraktığın çanta ve Ece’nin yanında geçen bir şarkılık süre geliyor gözünün önüne.', 'birakti'],
      [N, 'Kabinin merdiveni ve aşağıda, salonun sandalyesinde bıraktığın çanta geliyor gözünün önüne. Işıklar yarım saniye sönüp yandığında aşağıda kim vardı?', 'kabin'],
      [N, 'Defne’nin kulaklığından söylediği bir şey, ışıkların yarım saniye sönmesi, kurdelesinin kesik ucu, yumuşak sesle teşekkür etmesi. Hepsi bir anda yerine oturuyor.'],
      [N, 'Ece’ye yazacaksın, ama adını yazabilir misin? Ekrana parmağınla E harfini, sonra c’yi, sonra e’yi yazıyorsun ve yazılıyor. Söylenmiyor ama yazılıyor. Yazarsan gider.', '!dileksiz'],
      [N, 'Telefonda bir saat önce gelmiş, ikisi de Defne’den iki mesaj var ve hiçbirini açmamışsın. Ekran parmağının altında soğuk.'],
      [N, 'Kapının önünden yokuşa bakıyorsun. Lambanın biri yanıyor, biri sönük. Defne’nin sokağında ikinci kattaki pencerede ışık var. Perdenin arkasında masaya eğilmiş bir gölge.'],
      [N, 'Anneannenin kapısının altından ışık sızıyor. Radyo yine açık, nakarat ve saatin tıkırtısı duyuluyor.']],
      ipucu: 'Cezve gitti. Kime ilk koşarsan, yarın en zor anda yanında o olacak.',
      choices: [
        { t: 'Anneannenin kapısını çal, her şeyi anlat', to: 'k10', set: 'anneye_anlatti', guven: { anne: +1 } },
        { t: 'Kaan’a yaz: “Cezve gitti. Defne.”', to: 'k10', set: 'kaana_yazdi', guven: { kaan: +1 } },
        { t: 'Ece’ye yaz: “Bir şey oldu. Sana her şeyi anlatmam lazım.”', to: 'k10', set: 'eceye_yazdi', guven: { ece: +1 } }] },

    k10: { set: 'oda', mood: 'gergin', on: ['anne?anneye_anlatti'], son: true, lines: [
      [N, 'Anneannen kapıyı açıyor ve yüzüne bakınca ne olduğunu anlıyor. Sormuyor. Elini kapının kasasına koyup ağır ağır eşiğe oturuyor.', 'anneye_anlatti'],
      ['anne', 'Bir cezvenin iki fincanı, iki fincanın bir cezvesi var kuzum. Hepsi şimdi aynı elde. Ben bunu elli yıldır görmemiştim.', 'anneye_anlatti'],
      [N, 'Kaan’ın cevabı bir saniyede geliyor: “Geliyorum.” Sonra: “Hayır, gelmiyorum, Defne’nin evine gidiyorum.” Sonra: “Hayır. Babaannem kapıyı kilitlemiş. Kendi üstüne. Neden?”', 'kaana_yazdi'],
      [N, 'Ece yazıyor, siliyor, yazıyor ve sonunda tek bir kelime geliyor: “Geliyorum.” On dakika sonra zil çalıyor. İki kısa, bir uzun.', 'eceye_yazdi'],
      [N, 'Defne’nin mesajlarını açıyorsun. İlki bir fotoğraf: bir masanın üstünde bakır bir cezve ve yanında iki mineli fincan, biri onun, biri senin.'],
      [N, 'İkincisi bir ses kaydı. Defne’nin bir fincanın üstüne eğilmiş, fısıltıya yakın sesi: “Yarın gösteride herkes yalnızca beni dinlesin.”'],
      [N, 'Telefon bir kez daha titriyor. Gün ağarırken Defne’den yeni bir mesaj geliyor, tek satır, tuhaf bir cümle, bir kelimesi eksik gibi.'],
      [N, '“Yarın salonda görüşürüz. Bu kişi özür dilemez.”'],
      [N, 'Bu kişi. Defne kendinden bahsediyor ama o kelimeyi kullanmıyor. Kullanamıyor mu? Demek telve kurudu ve fincan Defne’den de bir şey aldı.'],
      [N, 'Ece mutfak masasına oturmuş, ellerini çay bardağına sarmış sana bakıyor: “Defne mi aldı?” Başını sallıyorsun. “O zaman yarın ona hayır diyeceğiz. Ben diyeceğim. Sen de bir yolunu bulursun.”', 'eceye_yazdi'],
      [N, 'Anneannen radyoyu kapatıyor. Elli yıldır ilk kez, nakaratın tam ortasında. Saatin tıkırtısı odayı dolduruyor.', 'anneye_anlatti'],
      [N, 'Pencerenin dışında gökyüzü ağarıyor ve bir yerlerde bir telve kuruyor, kelimesi kelimesine: herkes, yalnızca, onu.'],
      [N, 'Bir cezve, iki fincan, bir yokuş. Elli yıl önce bir kız bir fincana “hiç” dedi, bu gece bir başka kız “yalnızca” dedi. Kelimeler küçük, ama fincan küçük şeyleri sevmez. Her şeyi büyütür.'],
      [N, 'Ve sen, hayır diyemeyen biri olarak, ona hayır demenin bir yolunu bulmak zorundasın. Gösteriye on dört saat var.'],
      [N, 'Ve hikâye tam burada nefesini tutuyor. Devam edecek.']],
      gelecek: 'Gelecek bölümde: Perde Açılırken. Salondaki herkes yalnızca bir kişiyi dinleyecek. Ve iki eski arkadaş elli yıl sonra aynı sahnenin önünde.' }
  }
};
