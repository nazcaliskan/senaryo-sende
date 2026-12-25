import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 3: "Kırk Dakika"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/RACON_KANON.md
// Mekânlar: iskele, mahzen, gazino, gazino_ust. KARAKTERLER: rustem, kadir, sahin, leyla, nejat, saniye, tahsin.
// Okunan önceki bayraklar: k2_rustem_evet / _hayir, k2_nejat_koru / _ver, k1_tane_sakla, saniye_dert, cevdet_dost, leyla_ambar.
// Büyük kararlar: k3_zarf_al / k3_zarf_ret (c7), k3_ezan_isim / k3_ezan_bekle (c9).
// Bölüm sonu: Eski Ambar yanıyor, tarifede olmayan beyaz bir vapur iskeleden ayrılıyor.

export const cast = {};

export const bolum3 = {
  start: 'c0',
  gorevler: [
    { id: 't3_kirk', ad: 'Kırk dakika', alt: 'Ezana kırk dakika var. Tespihi bul, delilleri topla, masada ne diyeceğine karar ver.',
      adimlar: [{ id: 'mahzen', ad: 'Mahzendeki sandıklara bak' }, { id: 'not', ad: 'Tahsin’in notunu al' }, { id: 'tespih', ad: 'Tespihi bul' },
        { id: 'anlat', ad: 'Masada anlatacağın hikâyeyi sırala' }], gerek: 3,
      odul: { guven: { sahin: +1 }, not: 'Şahin Reis sana daha çok güveniyor · ipucu: ambarın sabah açılmasını istemeyen tek kişi Tahsin değildi.' } }],
  onceki: [
    ['Eski Ambar’da sahte imzalı bir satış sözleşmesi buldun. Şahitler Tahsin ve Rüstem.'],
    ['Nejat’ı Şahin Reis’in adamlarından korudun.', 'k2_nejat_koru'],
    ['Nejat’ı Şahin Reis’e teslim ettin.', 'k2_nejat_ver'],
    ['Rüstem’in elini sıktın; seni ortağı sanıyor.', 'k2_rustem_evet'],
    ['Rüstem’in teklifini geri çevirdin.', 'k2_rustem_hayir']],
  nodes: {
    c0: { set: 'gazino', mood: 'safak', soguk: true, lines: [
      [N, 'Minareden ezanın ilk sesi geliyor. Elinde lacivert bir mendil var, mendilin içinde otuz iki kehribar tane.'],
      [N, 'Şahin Reis yüzüğünü çevirmeyi bırakmış. Kadir Baba’nın cevizleri susmuş.'],
      [N, '“Kim aldı?” diye soruyor Şahin Reis. Salondaki herkes senin ağzına bakıyor.'],
      [N, 'Kırk dakika önce iskelede bir tabancanın namlusuna bakıyordun.']],
      next: 'c1' },

    c1: { set: 'iskele', mood: 'gece', bolum: 'Bölüm 3 · Kırk Dakika', on: ['rustem', 'kadir', 'sahin'], sure: 8, lines: [
      [N, 'Rüstem’in tabancası sana dönük. Farların ışığında alnındaki teri görebiliyorsun.'],
      ['rustem', 'Ortak dedin bana! Elimi sıktın! Şimdi kâğıdı dayıma mı vereceksin?', 'k2_rustem_evet'],
      ['rustem', 'Elimi havada bıraktın. Şimdi bırakma sırası bende. Kâğıdı ver.', 'k2_rustem_hayir'],
      [N, 'Kadir Baba’nın adamları bir adım öne çıkıyor, Şahin Reis’inkiler de. Herkesin parmağı bir tetiğin üstünde.'],
      [N, 'İskelenin tahtaları çiyden kaygan. Farların önünden bir martı geçiyor; kimse başını çevirmiyor, yalnızca Rüstem’in gözü bir an ona kayıyor.']],
      ipucu: 'Rüstem korkuyor. Korkan adam ya bir sese döner ya bir harekete.',
      choices: [
        { t: '“Rüstem, dayına bak. Dayına bak ve indir şunu.”', to: 'c1b', set: 'rustem_dayiya', guven: { kadir: +1 } },
        { t: 'Ellerini açıp ona doğru bir adım at.', to: 'c1b', set: 'rustem_adim', guven: { sahin: +1 } },
        { t: 'Olduğun yerde kal.', to: 'c1b', set: 'ortada_kaldi', varsayilan: true }] },

    c1b: { set: 'iskele', mood: 'gece', on: ['rustem', 'kadir', 'sahin'], lines: [
      [N, 'Rüstem dayısına bakıyor. Bir an dudakları küçük bir çocuğunki gibi titriyor.', 'rustem_dayiya'],
      [N, 'Sen adım atınca Rüstem’in eli sarsılıyor ve namlu yana kayıyor.', 'rustem_adim'],
      [N, 'Kimse kıpırdamıyor. Rüstem’in nefesi gittikçe hızlanıyor.', 'ortada_kaldi'],
      [N, 'Kadir Baba arkasından gelip yeğeninin bileğine sert bir tokat indiriyor. Silah patlıyor; kurşun iskelenin kenarından denize gidiyor.'],
      [N, 'Kadir Baba tabancayı Rüstem’in elinden alıp ceketinin cebine koyuyor. Sonra hiçbir şey olmamış gibi cevizlerini çıkarıyor.'],
      ['kadir', 'Yirmi yıldır bu iskelede silah patlamadı. Bu gece sen patlattın. Bunun hesabını ezandan sonra konuşacağız.'],
      ['sahin', 'Ezana kırk dakika var. Herkes gazinoya. Kâğıt da gelecek.'],
      [N, 'Rüstem’i iki adam kollarından tutuyor. Giderken sana dönüp bakıyor ama bir şey söylemiyor.'],
      [N, 'Tahtaların üstünde boş bir kovan parlıyor. Kadir Baba’nın adamlarından biri onu ayağının ucuyla itip denize düşürüyor.']],
      next: 'c1c' },

    c1c: { set: 'iskele', mood: 'gece', on: ['sahin', 'kadir'], tepki: [{ satir: 2, secenekler: [{ t: 'Anlıyorum.', y: 1 }, { t: '(sus)', y: 0 }, { t: 'Emin misin?', y: -1 }] }], lines: [
      [N, 'Rüstem’i kimin götüreceği konusunda iki ailenin adamları birbirine giriyor. Biri “Bizim çocuk” diyor, öbürü “Silahı bizim Reis’e çekti” diye bağırıyor.'],
      [N, 'Yakalar tutuluyor, bir yumruk havada kalıyor. Kadir Baba ile Şahin Reis birbirine bakıyor; ikisi de önce öbürünün adamlarını durdurmasını bekliyor.'],
      ['sahin', 'Benim adamlarım kendi bildiğini yapar Kadir. Seninkiler gibi.'],
      [N, 'Kalabalığın ortasında, iki adamın arasında kalan Rüstem gözlerini kapatmış.'],
      [N, 'Arabalardan birinin radyosu hâlâ açık; ezandan önceki dinî program çalıyor. Biri uzanıp kapatıyor, kimse ona teşekkür etmiyor.']],
      ipucu: 'Bu kavgayı biri durdurmazsa ezanı beklemeden kan dökülür. Kimin adamlarına seslendiğin hatırlanacak.',
      choices: [
        { t: 'Kendi adamlarına bağır: “Bırakın! Rüstem’i Şahin Reis’in adamları götürsün.”', to: 'c1d', set: 'iskele_sahine', guven: { sahin: +1, kadir: -1 } },
        { t: 'İki grubun arasına gir: “İkiniz birlikte götürün. Biri sağından, biri solundan.”', to: 'c1d', set: 'iskele_ortak', guven: { sahin: +1, kadir: +1 } },
        { t: 'Kadir Baba’ya dön: “Baba, bir söz söyle.”', to: 'c1d', set: 'iskele_kadir', guven: { kadir: +1 } }] },

    c1d: { set: 'iskele', mood: 'gece', on: ['sahin', 'kadir', 'rustem'], lines: [
      [N, 'Kadir Baba’nın adamları duraksıyor, sonra geri çekiliyor. Şahin Reis’in adamları Rüstem’i arabalarına doğru götürüyor.', 'iskele_sahine'],
      [N, 'Önce kimse kıpırdamıyor. Sonra iki aileden iki adam Rüstem’in birer koluna giriyor. Yirmi yılda ilk kez aynı yöne yürüyorlar.', 'iskele_ortak'],
      ['kadir', 'Yeter. Rüstem benim yeğenim, benim yanımda yürüyecek. Şahin’in adamları da arkamızdan gelsin.', 'iskele_kadir'],
      [N, 'Kadir Baba bunu söyleyince herkes susuyor. Şahin Reis başını bir kez sallıyor.', 'iskele_kadir'],
      ['rustem', 'Sağ ol kuzum. Şimdilik.'],
      [N, 'Leyla yanına yetişip çantasının astarından sözleşmeyi çıkarıyor ve sana uzatıyor.', 'sozlesme_leylada'],
      [N, 'Denizden gelen rüzgâr mazot ve yosun kokuyor. Uzakta, ambarın iskelesinin önünde, karanlıkta bir motor sesi duyuluyor ve kesiliyor.'],
      [N, 'Motor sesi bir daha duyulmuyor. Leyla o yöne bakıyor, sonra bir şey demeden kalabalığın arkasından yürüyor.']],
      next: 'c2' },

    c2: { set: 'sokak', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Gazinoya yokuştan yürüyerek çıkıyorsunuz. Kadir Baba arabaya binmiyor; yürürken daha iyi düşünürmüş.'],
      [N, 'Sözleşmeyi gösterince sokak lambasının altında durup okuyor. K harfine gelince parmağını boşluğun üstünde tutuyor.'],
      ['kadir', 'Rüstem benim imzamı bilir. Noktayı da bilir, çocukken bana sorardı neden koyuyorsun diye. Bu imzayı o atmadı.'],
      ['kadir', 'Bunu, kırk yıllık imzamı yalnızca kâğıttan tanıyan biri atmış. Bir kâtip mesela.'],
      [N, 'Kâğıdı sana geri veriyor. Yokuşun başında gazinonun ışıkları görünüyor.'],
      ['kadir', 'Ezanda bu kâğıdı masaya koyarsan yeğenimin adı da çıkar. Onu biliyorsun, değil mi?'],
      [N, 'Yokuşta bir fırının ışığı yanmış. Fırıncı kapıda sigarasını içiyor; Kadir Baba’yı görünce sigarayı arkasına saklıyor.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Biliyorum Baba.', y: 1, cevap: 'Bilmen yetmez. Taşıman lazım.' }, { t: '(sus)', y: 0 }, { t: 'Kendi bilir.', y: -1, ifade: 'kizgin', cevap: 'O benim kız kardeşimin oğlu.' }] }],
      next: 'c2s' },

    c2s: { set: 'gazino', mood: 'gergin', on: ['sahin', 'tahsin'], lines: [
      [N, 'Salonda masa yeniden kurulmuş. Şahin Reis yerine oturmadan önce elini sana uzatıyor.'],
      ['sahin', 'Ambarda bir kâğıt buldun. Herkes biliyor. Göster.'],
      [N, 'Tahsin ağabeyinin arkasında duruyor. Gözlüğünün camında avizenin ışığı parlıyor, gözleri görünmüyor.'],
      ['tahsin', 'Ağabey, ezana yarım saat var. Kâğıtlar sabah noterde açılır. Gece okunan kâğıt insanı yanıltır.'],
      [N, 'Şahin Reis kardeşine dönmüyor. Eli hâlâ havada.'],
      [N, 'Masanın üstünde dünkü oyunun kâğıtları duruyor; biri yüzü yukarı, maça kızı. Kimse toplamamış.']],
      ipucu: 'Kâğıdı şimdi gösterirsen Şahin Reis kardeşinin adını ezandan önce okur. Göstermezsen ezanda sen okursun.',
      choices: [
        { t: 'Kâğıdı yalnızca imza kısmı görünecek şekilde katlayıp uzat.', to: 'c2t', set: 'sahin_imza_gordu', guven: { sahin: +1 } },
        { t: '“Ezanda Reis. Bütün kâğıtlar aynı anda masaya gelecek.”', to: 'c2t', set: 'sahin_bekle', guven: { kadir: +1 } }] },

    c2t: { set: 'gazino', mood: 'gergin', on: ['sahin', 'tahsin'], lines: [
      [N, 'Şahin Reis kâğıda bakıyor. Kendi imzasının taklidine uzun uzun bakıyor, sonra kâğıdı sana geri veriyor.', 'sahin_imza_gordu'],
      ['sahin', 'Benim S’mi kırk yıldır kim yazar, bilirim. Ezanda gerisini sen söyleyeceksin.', 'sahin_imza_gordu'],
      [N, 'Tahsin’in eli ceketinin cebine gidip geri geliyor.', 'sahin_imza_gordu'],
      [N, 'Şahin Reis elini indirip yüzüğünü bir tur çeviriyor.', 'sahin_bekle'],
      ['sahin', 'Ezanda o zaman. Ama ezanda eksik kâğıt istemem.', 'sahin_bekle'],
      [N, 'Masaya oturuyor. Mahzenin kapısı hâlâ aralık.'],
      [N, 'Tahsin masanın ucuna, ağabeyinin iki sandalye uzağına oturuyor. Kırk yıldır hep aynı sandalye.']],
      next: 'c3' },

    c3: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Oradan doğruca mahzene iniyorsun. Mavi dümen damgalı sandıklar hâlâ fıçıların arkasında duruyor.'],
      [N, 'Nejat mutfaktan seninle iniyor. Elinde bir fener, ayakları titriyor ama yanından ayrılmıyor.', 'k2_nejat_koru'],
      [N, 'Nejat mahzenin köşesinde bir sandalyeye oturtulmuş. Dudağı patlamış, gözünün altı morarmış. Seni görünce başını çeviriyor.', 'k2_nejat_ver'],
      ['nejat', 'Bu sandıkları bir hafta önce getirdiler. Tahsin Bey “emanet” dedi, ben de sormadım.', 'k2_nejat_koru'],
      ['nejat', 'Ne istiyorsun yine? Beni verdin ya. Daha ne var?', 'k2_nejat_ver'],
      [N, 'Mahzen rakı ve rutubet kokuyor. Tavandaki çıplak ampul, yukarıda biri yürüdükçe hafifçe sallanıyor.']],
      ipucu: 'Sandıklar dolu görünüyor. Bir sandık ağırsa içinde ne olduğunu açmadan anlamazsın.',
      oyun: { tur: 'ara', soru: 'Mahzende ne saklanıyor?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sandik', ad: 'Mavi damgalı sandık', t: 'Basamakların dibindeki sandığın kapağını levyeyle kaldırıyorsun. İçi samana sarılı taşlarla dolu. Kapağa bir not iğnelenmiş: “Ambar dolu görünsün.”' },
          { yer: 'sag_raf', ad: 'Taş duvarın oyuğu', t: 'Duvarın oyuğundaki Yakamoz etiketli gaz yağı şişelerinin arasında üç şişelik boşluk var. Tozdaki yuvarlak izler yeni.' },
          { yer: 'zemin', ad: 'Taş zemin', t: 'Yerdeki tozda iki çift ayak izi var: biri ince, sivri burunlu bir ayakkabı, öbürü kalın tabanlı bir çizme.' },
          { yer: 'mum', ad: 'Işık giren kemer', bos: true, t: 'Kemerin altında eriyip kısalmış bir mum. Nejat buraya her gece mum yakarak iniyor, elektriğe güvenmiyor.' },
          { yer: 'sol_raf', ad: 'Korkuluğun dibi', bos: true, t: 'Korkuluğun dibinde şarap şişeleri, hepsi tozlu. Yirmi yıldır kimse bu şişeleri açmamış.' },
          { yer: 'kemer_yani', ad: 'Kemerin yanı', bos: true, t: 'Kemerin dibinde bir fare kapanı var. Fare kazanmış, peynir yok.' }],
        sonucMetni: { tamam: 'Taş dolu sandıklar, eksik üç şişe ve iki çift ayak izi. Bu sandıklar ambarı dolu göstermek için getirilmiş.', eksik: 'Yukarıdan seni çağırıyorlar. Mahzenin her köşesine bakamadın.' } },
      choices: [
        { t: 'Sandıkların sırrını çözdün.', to: 'c4', sonuc: 'tamam', adim: 't3_kirk.mahzen', set: 'tas_sandik' },
        { t: 'Mahzene yarım baktın.', to: 'c4', set: 'mahzen_yarim' }] },

    c4: { set: 'mahzen', mood: 'gergin', on: ['nejat'], lines: [
      [N, 'Sandıklar taşla dolu. Ambar satılmış ve satılan ambarın içi dolu görünsün diye buraya taş taşınmış.', 'tas_sandik'],
      [N, 'Nejat önlüğünün cebinden katlanmış küçük bir kâğıt çıkarıyor. Tahsin’in yazısı: “İki öksürük. On bir saniye. Plak gece yarısı.”'],
      ['nejat', 'Bunu bir hafta önce verdi. Ezberle, sonra yak dedi. Yakamadım, korktum.', 'k2_nejat_koru'],
      ['nejat', 'Al bunu da. Bende ne kaldıysa al. Ama bil ki beni o adamlara sen verdin.', 'k2_nejat_ver'],
      [N, 'Kâğıdı alıyorsun. Nejat’ın elleri boşalınca ne yapacağını bilemiyor, önlüğünü düzeltiyor.'],
      [N, 'Kâğıdın bir köşesi kararmış. Demek Nejat bir kere yakmayı denemiş, sonra çakmağı söndürmüş.']],
      ipucu: 'Nejat’ın masada bir sözü olacak. Ona şimdi ne dediğin, o sözü kimin için söyleyeceğini belirler.',
      choices: [
        { t: '“Masada senin suçsuz olduğunu ben söyleyeceğim.”', to: 'c4m', set: 'nejat_temize', adim: 't3_kirk.not' },
        { t: '“Masada bu kâğıdı sen göstereceksin. Kendi ağzınla.”', to: 'c4m', set: 'nejat_tanik', adim: 't3_kirk.not' },
        { t: 'Kâğıdı cebine koy ve hiçbir şey söylemeden yukarı çık.', to: 'c4m', set: 'nejat_sessiz', adim: 't3_kirk.not' }] },

    c4m: { set: 'gazino', mood: 'gergin', on: ['nejat?nejat_tanik'], lines: [
      ['nejat', 'Ben mi? Peki. Peki. Elim titrese de gösteririm.', 'nejat_tanik'],
      [N, 'Nejat’ın gözleri doluyor. Başını çevirip önlüğünün ucuyla siliyor.', 'nejat_temize'],
      [N, 'Merdivenden çıkarken mutfağın önünden geçiyorsun. Aşçı Hamdi tezgâhın başında, sabaha karşı sigarasını içiyor.'],
      [N, 'Hamdi seni görünce sigarayı lavaboya atıyor. Gece yarısını yirmi geçe Rüstem Bey’in elinde bir ceketle mutfağa daldığını, kafesin arkasındaki küçük kapıdan çıkıp beş dakika sonra döndüğünü anlatıyor.'],
      [N, '“Ceket koltuğunun altındaydı” diyor Hamdi. “Bir de eli yem doluydu, kuşun yemi. Ne yapıyorsun bey dedim, bana göz kırptı.”'],
      [N, 'Hamdi bunu masada söyler mi? Önlüğünü sıkıp bırakıyor. Kırk yıldır bu mutfakta çalışıyor ve kimsenin kavgasına karışmamış.'],
      [N, 'Tezgâhta sabah için doğranmış soğanlar duruyor. Masada ne olursa olsun Hamdi kahvaltıyı çıkaracak.']],
      ipucu: 'Hamdi masada konuşursa Rüstem’in gecesi saat saat ortaya çıkar. Ama Hamdi bu ailelerin hiçbirine borçlu değil.',
      choices: [
        { t: '“Masada bunu söyler misin Hamdi Usta? Arkanda ben olacağım.”', to: 'c5', set: 'hamdi_tanik', guven: { kadir: +1 } },
        { t: '“Kimseye söyleme. Bunu ben bileyim yeter.”', to: 'c5', set: 'hamdi_sus' }] },

    c5: { set: 'gazino', mood: 'gergin', on: ['leyla'], lines: [
      [N, 'Hamdi başını sallıyor. “Kırk yılda bir kez konuşayım bari” diyor.', 'hamdi_tanik'],
      [N, 'Hamdi parmağını dudağına götürüp mutfağın kapısını kapatıyor.', 'hamdi_sus'],
      [N, 'Salonda Leyla sahnenin önünde bekliyor. Gözü kadife perdenin pirinç karnişinde.'],
      ['leyla', 'Cevdet bütün gece oraya baktı. Ezana yarım saat var. Şimdi değilse hiç.'],
      [N, 'Sahnenin yanında eski bir tahta merdiven duruyor. Şahin Reis’in adamları sizi izliyor ama kimse durdurmuyor.'],
      [N, 'Perdenin kıvrımlarında beyaz kuş tüyleri var. Cevdet kafesinde başını yana eğmiş, sizi izliyor.']],
      ipucu: 'Karnişe biri çıkacak. Kim çıkarsa tespihi ilk o görecek.',
      choices: [
        { t: 'Merdiveni karnişe daya ve kendin çık.', to: 'c5b', set: 'karnise_cikti', adim: 't3_kirk.tespih' },
        { t: 'Merdiveni tut, Leyla çıksın.', to: 'c5b', set: 'leyla_cikti', adim: 't3_kirk.tespih', guven: { leyla: +1 } },
        { t: 'Kafesin kapısını aç, Cevdet’e bir leblebi göster ve bekle.', to: 'c5b', set: 'cevdet_rehber', adim: 't3_kirk.tespih', if: 'cevdet_dost' }] },

    c5b: { set: 'gazino', mood: 'gergin', on: ['leyla'], lines: [
      [N, 'Merdiven gıcırdıyor. Karnişin ucunda tozla tüyden yapılmış bir yuva var.', 'karnise_cikti'],
      [N, 'Leyla ayakkabılarını çıkarıp merdivene tırmanıyor. Karnişin ucuna uzanıp bir şey çekiyor ve sana sesleniyor.', 'leyla_cikti'],
      [N, 'Cevdet kafesten çıkıp bir tur atıyor, sonra karnişin ucuna konup gagasıyla bir şey çekiştirmeye başlıyor.', 'cevdet_rehber'],
      [N, 'Yuvanın içinde kehribar taneler parlıyor. Tespih orada; ipi kesik, taneleri yumak gibi birbirine dolanmış.'],
      [N, 'Tanelerin arasında küçük, gümüş bir küpe var. Leyla küpeyi görünce eli kulağına gidiyor.'],
      ['leyla', 'Annemin küpesi. Geçen hafta kaybettim. Demek bu kuş ikisini de aynı yere saklamış.'],
      [N, 'Salonun öbür ucunda Tahsin bir adım geri çekiliyor. Rüstem’in yüzü ise rahatlıyor; tespih bulununca ilk gülen o oluyor.'],
      [N, 'Taneleri sayıyorsun. Otuz iki tane. Bir tane eksik: yirmi ikinci, Sabır.'],
      [N, 'Kuş tüyleri parmaklarına yapışıyor. Leyla merdivenin dibinde eteğini tutmuş bekliyor, gözü hâlâ kendi küpesinde.'],
      [N, 'Eksik tane, halının kenarında senin bıraktığın yerde duruyor.', 'k1_tane_sakla']],
      delil: 'leyla_kupe', next: 'c6' },

    c6: { set: 'gazino', mood: 'gergin', on: ['saniye'], lines: [
      [N, 'Taneleri mendile sararken vestiyerden Saniye Hanım’ın sesi geliyor. Seni yanına çağırıyor.'],
      ['saniye', 'Ezanda defterimi masaya koyacak mısın? Söyle bana. Kırk yıldır o defter bu tezgâhtan çıkmadı.', '!saniye_dert'],
      ['saniye', 'Az önce bana emir verdin. Şimdi de defterime mi ihtiyacın var? Söyle bakalım.', 'saniye_dert'],
      [N, 'Defter tezgâhın üstünde, kapağı kapalı. Saniye Hanım’ın eli yine kapağın üstünde.'],
      [N, 'Arkada, askılarda numaralı paltolar sıralanmış. On dört numaralı askı boş; yalnızca naftalin kokusu kalmış.']],
      ipucu: 'Defter masaya gelirse Saniye Hanım’ın adı da masaya gelir. Ona ne söz verdiğin önemli.',
      choices: [
        { t: '“Defter tezgâhta kalacak. Masada ben söylerim, sen yalnızca yerinde dur.”', to: 'c6b', set: 'saniye_korudu', guven: { kadir: +1 }, if: '!saniye_dert' },
        { t: '“Defteri masaya getir. Gerçeği sen göster.”', to: 'c6b', set: 'saniye_masaya', guven: { sahin: +1 }, if: '!saniye_dert' },
        { t: '“Kusura bakma teyze. Sana emir vermemeliydim.”', to: 'c6b', set: 'saniye_ozur', delil: 'vestiyer_defteri', if: 'saniye_dert' },
        { t: 'Hiçbir şey söyleme, tezgâhın önünden geç.', to: 'c6b', set: 'saniye_gecti' }] },

    c6b: { set: 'gazino', mood: 'gergin', on: ['saniye', 'tahsin'], lines: [
      [N, 'Saniye Hanım defteri çekmeceye kilitleyip anahtarı göğsündeki zincire takıyor. “Sen bilirsin” diyor.', 'saniye_korudu'],
      [N, 'Saniye Hanım defteri koltuğunun altına alıyor. “Ezanda masanın üç adım gerisinde olacağım” diyor.', 'saniye_masaya'],
      [N, 'Saniye Hanım bir süre bakıyor, sonra defteri açıp on dört numaranın satırını gösteriyor: “00.20. Rüstem Bey aldı.”', 'saniye_ozur'],
      ['saniye', 'Özür dileyen insan az gördüm. Al bak, yaz aklına.', 'saniye_ozur'],
      [N, 'Saniye Hanım başını eğip defterine dönüyor. Yanından geçerken bakmıyor bile.', 'saniye_gecti'],
      [N, 'Merdivenin başında Tahsin duruyor. Ceketinin cebinden kalın bir zarfın köşesi görünüyor.']],
      next: 'c7' },

    c7: { set: 'gazino_ust', mood: 'gergin', on: ['tahsin'], soru: 'Zarfı alacak mısın?', tepki: [{ satir: 4, secenekler: [{ t: 'Devam et.', y: 1 }, { t: '(dinle)', y: 0 }, { t: 'Yeter artık.', y: -1 }] }], lines: [
      [N, 'Tahsin seni üst kattaki koridora çekiyor. Gözlüğünü çıkarmış; gözlüksüz yüzü yaşlı ve yorgun.'],
      ['tahsin', 'Kırk yıldır bu ailenin hesabını tutuyorum evladım. Kimse bana teşekkür etmedi. Ağabeyim bile.'],
      ['tahsin', 'Ezanda adımı ağzına alma. Bu zarfta yokuşta bir ev alacak kadar para var.'],
      [N, 'Zarfı uzatıyor. Eli titremiyor, sesi de titremiyor. Bu konuşmayı daha önce kafasında defalarca yapmış.'],
      ['tahsin', 'Ambar sabah açılmamalıydı, o kadar. Kimseye zarar gelsin istemedim. Tespih de bulundu işte, değil mi?'],
      [N, 'Aşağıdan Şahin Reis’in sesi geliyor: “Ezana yirmi dakika.”']],
      ipucu: 'Zarfı alırsan Tahsin sana borçlanır, sen de ona. Almazsan bu gece bir düşman daha kazanırsın.',
      choices: [
        { t: 'Zarfı al ve iç cebine koy.', to: 'c7b', set: 'k3_zarf_al', guven: { sahin: -1 },
          buyuk: 'Tahsin’in zarfını aldın. Tahsin bunu bir anlaşma sayacak.' },
        { t: 'Zarfı geri it: “Paranı sakla Tahsin Bey. Ezanda konuşacağız.”', to: 'c7b', set: 'k3_zarf_ret', guven: { sahin: +1 },
          buyuk: 'Tahsin’in zarfını geri çevirdin. Tahsin bunu unutmayacak.' }] },

    c7b: { set: 'gazino_ust', mood: 'gergin', on: ['tahsin'], lines: [
      [N, 'Tahsin gözlüğünü takıp gülümsüyor. Omzunu bir kez sıvazlıyor.', 'k3_zarf_al'],
      ['tahsin', 'Akıllısın. Kadir Bey’in yanında yıllarını harcama. Bu aile sana bir sandalye bile vermedi.', 'k3_zarf_al'],
      [N, 'Tahsin zarfı yavaşça cebine geri koyuyor. Yüzündeki gülümseme yerinde duruyor ama gözlerine çıkmıyor.', 'k3_zarf_ret'],
      ['tahsin', 'Yazık. Ben sana iyilik etmek istemiştim. Herkes iyiliği bir kez reddeder.', 'k3_zarf_ret'],
      [N, 'Koridorun sonundaki kapının önünde Rüstem duruyor. Kadir Baba’nın iki adamı onu bekliyor.'],
      [N, 'Koridorun duvarlarında eski gazino afişleri asılı. Birinde genç bir Kadir Baba ile genç bir Şahin Reis aynı sahnede, kol kola.']],
      next: 'c8' },

    c8: { set: 'gazino_ust', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'Rüstem’in kravatı gevşemiş, saçı alnına düşmüş. Bir nane şekerini dişlerinin arasında kırıyor.'],
      ['rustem', 'Masada adımı söyleyecek misin? Dayımın önünde?'],
      ['rustem', 'Çocukken yokuşta saklambaç oynardık, hatırlıyor musun? Hep aynı yere saklanırdım. Bulunmak isterdim çünkü.'],
      [N, 'Şekerin kâğıdını buruşturup yere atıyor. Ellerine bakıyor, sonra sana.'],
      ['rustem', 'Ben bulunmak istemiyorum bu sefer. Ama sen de beni saklamazsın. Biliyorum.'],
      [N, 'Aşağıdan bir bardak şıngırtısı geliyor. Rüstem irkiliyor; yirmi dakikadır her sesten irkiliyor.']],
      ipucu: 'Rüstem’e verdiğin söz, masada dayısının yüzüne kimin bakacağını belirler.',
      choices: [
        { t: '“Kendi adını kendin söyle Rüstem. Daha iyi olur.”', to: 'c8k', set: 'rustem_kendisi', guven: { kadir: +1 } },
        { t: '“Sana söz veremem.”', to: 'c8k', set: 'rustem_soz_yok' },
        { t: 'Yerdeki şeker kâğıdını al ve cebine koy.', to: 'c8k', set: 'rustem_sustu', toast: 'Rüstem’in şeker kâğıdı cebinde.' }] },

    c8k: { set: 'gazino_ust', mood: 'gergin', on: ['kadir', 'rustem?rustem_kendisi'], lines: [
      ['rustem', 'Kendim mi? Dayımın yüzüne bakarak mı? Bilmiyorum kuzum. Bilmiyorum.', 'rustem_kendisi'],
      [N, 'Kadir Baba koridorun ucundaki küçük balkonda, denize bakıyor. Seni duyunca dönmeden konuşuyor.'],
      ['kadir', 'Benim adım senin cebinde {evlat}. Ezanda ne dersen de arkandayım. Ama söylediğini geri alamazsın, bunu bil.', 'k1_kefil_kadir'],
      ['kadir', 'Kefilsiz yürüdün. Ezanda da kendi sözünle duracaksın. Ben yalnızca seyredeceğim.', 'k1_kefil_kendin'],
      [N, 'Uzakta ambarın siyah çatısı görünüyor. Bir an iskelede bir fener yanıp sönüyor gibi geliyor, sonra her yer yine karanlık.'],
      ['kadir', 'Yirmi yıl önce o masa devrildiğinde ben bir şey söylemedim. Bazen susmak da bir kelimedir. Ama pahalı bir kelimedir.'],
      [N, 'Balkonun demirinde pas izleri var. Kadir Baba elini tam oraya dayamış; belli ki yıllardır hep aynı yere.']],
      next: 'c8l' },

    c8l: { set: 'gazino', mood: 'gergin', on: ['leyla'], lines: [
      [N, 'Merdivenin dibinde Leyla bekliyor. Avucunu açıp annesinin küpesine bakıyor; tek küpe kulağında, öbürü elinde.'],
      ['leyla', 'Bir ömür bu küpeleri takmaya korktum. Kaybederim diye. Sonunda bir kuş aldı.'],
      [N, 'Ezana on dakika var. Salonda herkes yerine geçmeye başlamış.'],
      [N, 'Leyla küpeyi avucunda çeviriyor. Kilidi bükülmüş; Cevdet gagasıyla çekiştirmiş olmalı.']],
      ipucu: 'Küpe bir delil. Ama bir annenin hatırası da.',
      choices: [
        { t: 'Küpeyi alıp Leyla’nın kulağına tak.', to: 't3sira', set: 'kupe_takti', guven: { leyla: +1 } },
        { t: '“Masada lazım olabilir. Şimdilik bende kalsın.”', to: 't3sira', set: 'kupe_sende', guven: { leyla: -1 } },
        { t: 'Avucunu kapat: “Senin. Sen sakla.”', to: 't3sira', set: 'kupe_leylada' }] },

    t3sira: { set: 'gazino', mood: 'gergin', lines: [
      [N, 'Leyla gözlerini kapatıp başını hafifçe eğiyor. Küpeyi takarken parmakların boynuna değiyor.', 'kupe_takti'],
      [N, 'Leyla küpeyi sana uzatıyor ama yüzüne bakmıyor.', 'kupe_sende'],
      [N, 'Leyla küpeyi avucunda sıkıp çantasına koyuyor.', 'kupe_leylada'],
      [N, 'Merdivenden inerken masaya ne anlatacağını kafanda sıraya diziyorsun. Ezana beş dakika var.']],
      ipucu: 'Önce satış oldu, sonra karanlık. Tespih makastan sonra kimin eline geçti, kuş onu nereye taşıdı?',
      oyun: { tur: 'sira', soru: 'Masada anlatacağın hikâye. Sırayla.', hata: 3, kartlar: [
        'Ambar üç hafta önce sahte imzayla satıldı',
        'Tahsin iki kez öksürdü, Nejat şalteri indirdi',
        'Karanlıkta ip makasla kesildi',
        'Rüstem senin ceketini alıp tespihi yem kabına sakladı',
        'Bir tane senin ceketinin cebine kondu',
        'Cevdet tespihi karnişteki yuvasına taşıdı'],
        sonucMetni: { dogru: 'Hikâye yerine oturuyor. Her parçanın bir delili var.', yanlis: 'Parçalar elinde ama sırası karışık. Masada bunu toparlaman gerekecek.' } },
      choices: [
        { t: 'Hikâyeyi sıraladın.', to: 'c9', sonuc: 'dogru', adim: 't3_kirk.anlat', set: 't3_sirali' },
        { t: 'Hikâyeyi kabaca topladın.', to: 'c9', set: 't3_karisik' }] },

    c9: { set: 'gazino', mood: 'safak', on: ['sahin', 'kadir', 'tahsin', 'rustem'], soru: 'Kim aldı?', lines: [
      [N, 'Minareden ezanın ilk sesi geliyor. Mendili açıp otuz iki taneyi masanın ortasına bırakıyorsun.'],
      [N, 'Halının kenarına eğilip yirmi ikinci taneyi alıyor ve onları yan yana koyuyorsun.', 'k1_tane_sakla'],
      ['sahin', 'Tespih masada. Şimdi söyle. Kim aldı?'],
      [N, 'Tahsin gözlüğünü düzeltiyor. Rüstem iki adamın arasında, yere bakıyor. Kadir Baba’nın cevizleri duruyor.'],
      [N, 'Cebinde sözleşme, Tahsin’in notu ve aklında vestiyer defterinin satırı var. Bir adı şimdi söylersen bu masada bir aile kendi kanını teslim eder.']],
      ipucu: 'Adları şimdi söylersen herkes duyar ve kimse geri alamaz. Beklersen hırsızlar bir gün daha masada oturur.',
      choices: [
        { t: '“Tahsin ipi kesti, Rüstem sakladı. İkisi ambarı sahte imzayla sattı.”', to: 'c9r', set: 'k3_ezan_isim', guven: { sahin: +1, kadir: -1 },
          buyuk: 'Ezanda iki adı herkesin önünde söyledin. İki aile de bunu unutmayacak.' },
        { t: '“Tespih yerinde. Adları ambarın kâğıtları açıldığında söyleyeceğim.”', to: 'c9b', set: 'k3_ezan_bekle', guven: { kadir: +1 },
          buyuk: 'Adları söylemedin. Tahsin ve Rüstem bir gün daha masada oturacak.' }] },

    c9b: { set: 'gazino', mood: 'safak', on: ['sahin', 'kadir', 'tahsin', 'rustem'], lines: [
      [N, 'Tahsin’in yüzü bembeyaz oluyor. Rüstem bir anda kollarını kurtarıp mutfak kapısına koşuyor; Kadir Baba’nın adamları peşinden atılıyor.', 'k3_ezan_isim'],
      [N, 'Şahin Reis kardeşinin yakasına yapışıyor. Yirmi yıldır kimse onun böyle sesini yükselttiğini duymadı.', 'k3_ezan_isim'],
      [N, 'Tahsin nefesini bırakıyor. Rüstem başını kaldırıp sana bakıyor, bir şey söylemiyor.', 'k3_ezan_bekle'],
      ['sahin', 'Ezan okundu, tespih masada. Ama hesap kapanmadı. Kâğıtlar açılınca adları duymak istiyorum.', 'k3_ezan_bekle'],
      [N, 'Kadir Baba cevizlerini yeniden çevirmeye başlıyor. Ezanın son sesi minarede dağılıyor.'],
      [N, 'Saniye Hanım vestiyerin kapısında, elleri önlüğünün cebinde. Ezan bitince bu gece ilk kez oturuyor.']],
      next: 'c10' },

    c9r: { route: [['k3_zarf_al', 'c9z'], ['', 'c9b']] },

    c9z: { set: 'gazino', mood: 'safak', on: ['tahsin', 'kadir', 'sahin'], lines: [
      ['tahsin', 'Paramı aldın, adımı verdin! Herkes duysun, bu adam benden zarf aldı!'],
      [N, 'Tahsin titreyen parmağını sana uzatıyor. Zarf hâlâ senin iç cebinde; herkesin gözü ceketinin şişkinliğinde.'],
      [N, 'Kadir Baba sana dönüp bakıyor. Şahin Reis bakmıyor bile.'],
      [N, 'Garsonlardan biri tepsisini yavaşça yere bırakıyor; bardaklar yine de şıngırdıyor.']],
      next: 'c9b' },

    c10: { set: 'gazino', mood: 'safak', on: ['sahin', 'kadir', 'tahsin', 'leyla'], lines: [
      [N, 'Kapıdan bir garson koşarak giriyor. Nefes nefese, eliyle iskeleyi gösteriyor.'],
      [N, '“Yangın! Eski Ambar yanıyor!”'],
      [N, 'Bir an kimse kıpırdamıyor. Sonra Kadir Baba’nın cevizleri yere düşüyor ve salon birden ayağa kalkıyor.'],
      [N, 'Herkes kapıya koşuyor; sandalyeler devriliyor, birinin bardağı yerde kırılıyor. Masada otuz üç kehribar tane, kesik bir ip ve gümüş bir lale imame kalıyor.']],
      ipucu: 'Tespih masada tek başına kalacak. Ya da sen kalacaksın.',
      choices: [
        { t: 'Tespihi mendile sar, cebine koy ve kapıya koş.', to: 'c10b', set: 'tespih_cepte' },
        { t: 'Tespihi masada bırak, herkesle birlikte koş.', to: 'c10b', set: 'tespih_masada' }] },

    c10b: { set: 'gazino', mood: 'safak', on: ['sahin', 'kadir', 'tahsin', 'leyla'], son: true, lines: [
      [N, 'Kapıdan çıkarken Şahin Reis cebindeki tespihin şişkinliğine bakıp başını sallıyor.', 'tespih_cepte'],
      [N, 'Kapıdan çıkarken arkana bakıyorsun. Tespih masada; Saniye Hanım vestiyerden çıkıp yanına yürüyor.', 'tespih_masada'],
      [N, 'Yokuşun dibinde, denizin kıyısında ambarın çatısından turuncu alevler yükseliyor. Duman sabahın soluk ışığına karışıp yokuşa doğru yayılıyor.'],
      [N, 'Tahsin yanından geçerken kulağına eğiliyor: “Ben yakmadım.” Sesi ilk kez korkmuş geliyor.'],
      [N, 'Leyla kolunu tutuyor ve iskeleyi gösteriyor. Tarifede olmayan beyaz bir vapur, ışıksız, iskeleden ayrılıyor.'],
      [N, 'Vapurun güvertesinde krem rengi takım elbiseli bir adam duruyor. Uzaktan yüzü seçilmiyor ama elini kaldırıp gazinoya doğru selam veriyor.'],
      [N, 'Kadir Baba ile Şahin Reis kapının eşiğinde yan yana duruyor. Yirmi yıl sonra ilk kez aynı yöne bakıyorlar.'],
      [N, 'Yokuştan aşağı bir itfaiye sireni iniyor. Mahalleli pencerelere çıkmış; kimi terlikle, kimi elinde çay bardağıyla.']],
      gelecek: 'Ambar yanıyor ve onu yakan vapur, sabahın ilk ışığında gözden kayboluyor.' }
  }
};
