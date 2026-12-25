import { N } from '../_ortak.js';

// Yalı mı Yâr mı? · 1. Sezon · Bölüm 3: "Dedenin Defteri" (2026-12 yeniden yazım)
// Hastane sabahı -> dedenin 1984 defteri -> oyuncu Cevdet olur: yalı, gazinonun üst katı, gazinonun bahçesi -> masa.
// Bitiş: "Masada üçüncü bir sandalye var ve o sandalyede Müzeyyen oturuyor."
// Geçmiş sahnelerinde oyuncu Cevdet Karahanlı'dır; {ad} ve hitaplar yalnızca bugünkü sahnelerde geçer.
//
// Büyük kararlar (sonraki bölümler okur):
//   k3_senet_ciz / k3_senet_bos      senedin ikinci nüshasındaki imza boşluğu çizildi mi (5. bölüm: sonradan yazılan satır çizginin üstüne biner)
//   k3_rifat_mektup / k3_rifat_ret   Rıfat'ın teklifi: "öldükten sonra bir mektupla öğrensin" / gururla reddedip Rıfat'ı tek başına bırakmak
//                                    (k3_rifat_mektup: 4. bölümde Kuzguncuk'taki ikiz sandıkta mektubun ikinci nüshası çıkar)
// Yalnızca bu bölümde: c_basucu / c_kenan, gercegi_soyledi / yalan_soyledi, c_kiz_soyle / c_kiz_sus, hile_gordu / hile_sustu.
// Önceki bölümlerden okunanlar: kagit_*, nevzat_*, anahtar, duydu_sen, selim.

export const cast = {
  cevdet: { ad: 'Cevdet Karahanlı', renk: 0x2e2a36, sac: 0x2a1c14, ek: ['biyik'] },
  muzeyyen84: { ad: 'Müzeyyen', renk: 0x22305a, sac: 0x3a2418, ek: ['topuz'] },
  nevzat84: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0x1c1410, ek: ['kravat', 'biyik'] },
  rifat: { ad: 'Rıfat Efendi', renk: 0x5a4a32, sac: 0xb9b6b0, ek: ['biyik'] },
  hatice_kucuk: { ad: 'Hatice', renk: 0x3f7a5a, sac: 0x2a1c14, ek: ['uzun', 'onluk'] },
  krupiye: { ad: 'Krupiye Vahap', renk: 0x141418, sac: 0x1c1410, ek: ['kravat'] },
  doktor: { ad: 'Dr. Aylin', renk: 0xf2f4f6, sac: 0x2a1c14, ek: ['uzun'] }
};

export const bolum3 = {
  // GÖREVLER VE MİNİ OYUNLAR: c0 soğuk açılış · c1k Kenan'la yazışma (sohbet) · c4ara üst kattaki oda (ara) · c9 geceyi sırala (sıra)
  //   c6 süreli karar (varsayılan: imzala, bakma).
  start: 'c0',
  onceki: [
    ['Babaannen yoğun bakımda bir dakikalığına gözünü açtı: “Sofra kuruldu mu?”'],
    ['Mahzende tapuyu da mektubu da sen tuttun.', 'kagit_sende'],
    ['Mahzende kâğıtları Hatice’ye verdin: “Karar senin.”', 'kagit_haticede'],
    ['Mahzende dedenin mektubunu yaktın, tapuyu sakladın.', 'kagit_kul'],
    ['Nevzat Arslan hastanede bir kâğıt uzattı, sen yırttın.', 'nevzat_red'],
    ['Nevzat Arslan’a 1984’ü sordun. Lavanta kokulu bir mektuptan söz etti.', 'nevzat_sordu'],
    ['Hatice anahtarını bırakıp “babasının evine” gitti. Anahtar şimdi boynunda.', 'anahtar']],
  gorevler: [
    { id: 'y3_masa', ad: 'Masadaki el', alt: 'Dedenin defteri seni 1984’e götürüyor. O gece masada kim kimi oynattı?',
      adimlar: [{ id: 'kenan', ad: 'Kenan’a defteri anlat' }, { id: 'oda', ad: 'Üst kattaki odayı kolaçan et' }, { id: 'hile', ad: 'Masadaki tuhaflığı fark et' },
        { id: 'sira', ad: 'Geceyi sıraya koy' }], gerek: 3,
      odul: { guven: { hatice: +1 }, not: 'Sezon ipucu: o masada üç sandalye vardı ama iki oyuncu.' } }],
  nodes: {
    c0: { set: 'gazino_ust', mood: 'gece', soguk: true, lines: [
      [N, '21 Eylül 1984. Yeşil çuhanın üstünde tavandan sarkan tek bir lamba yanıyor; mührü yeni koparılmış bir deste duruyor.'],
      [N, 'Uzun parmaklı bir krupiye kartları dağıtıyor. Başparmağı destenin köşesinde bir an fazla kalıyor.'],
      [N, 'Masanın etrafında üç sandalye var. Biri boş.'],
      [N, 'Bu masaya oturacak adam senin deden. Ama önce bir hastane koridorunda onun defterini açman gerekiyor.']],
      next: 'c1' },

    c1: { set: 'hastane', bolum: 'Bölüm 3 · Dedenin Defteri', mood: 'safak', on: ['doktor'], lines: [
      [N, 'Dr. Aylin’in “Maalesef”inin arkası korktuğun kadar kötü değil: babaannen sabaha karşı bir kriz daha geçirmiş ve atlatmış. Birkaç gün uyutacaklar.'],
      ['doktor', 'Kötü haber değil, ama iyi de değil. Konuşamaz, ziyaretçi de istemiyoruz. Bir tek bunu bıraktı.'],
      [N, 'Elinde kahverengi, deri kaplı bir defter var. Babaannenin merdivende göğsüne bastırdığı defter.'],
      [N, 'Kapağında solmuş bir mürekkeple 1984 yazıyor. İçindeki el yazısını tanıyorsun; mahzendeki mektup da aynı elden çıkmıştı.'],
      ['doktor', 'Ambulansta bile bırakmadı. Hemşire parmaklarını zor açtı. Sizin için önemli bir şey herhalde.'],
      [N, 'Hatice’nin boş sandalyesi duruyor, Kenan’ın ceketi hâlâ öbür sandalyenin sırtında. Bu sabah koridorda bir tek sen varsın.'],
      [N, 'Telefonun titriyor. Kenan yazıyor. Defteri nerede okuyacaksın?']],
      ipucu: 'Yalnız okursan defter sana konuşur. Kenan’la okursan o da bir şey anlatır.',
      choices: [
        { t: 'Camın önündeki sandalyeye otur. Babaannenin yanında oku.', to: 'c1s', set: 'c_basucu', guven: { muzeyyen: +1 }, toast: 'Camın ardında yeşil bir ışık yanıp sönüyor.' },
        { t: 'Kenan’a cevap yaz. Defteri ona da oku.', to: 'c1k', set: 'c_kenan' }] },

    c1k: { set: 'hastane', mood: 'safak', lines: [
      [N, 'Kenan bütün gece kayıptı. Şimdi yazıyor.']],
      ipucu: 'Kenan yazarken de az konuşur. Ne kadar sıcak cevap verirsen o kadar çok anlatır.',
      oyun: { tur: 'sohbet', kim: 'kenan', soru: 'Kenan yazıyor. Dedenin defterini duymuş.', akis: [
        ['kenan', 'hatice gitmeden yazmış. defter sende'],
        ['kenan', 'babaannem nasıl'],
        { secenek: [
          { t: 'Atlattı. Uyutuyorlar.', y: 1, cevap: [['kenan', 'tamam'], ['kenan', 'tamam tamam']] },
          { t: 'Sen neredesin?', y: -1, cevap: [['kenan', 'sorma. halledeceğim']] },
          { t: 'Bilmiyorum ağabey.', y: 0, cevap: [['kenan', 'kimse bilmiyor zaten']] }] },
        ['kenan', 'defterde ne var'],
        { secenek: [
          { t: 'Tarabya. Bir kumar masası.', y: 1, cevap: [['kenan', 'dedem kumar oynamazdı ki'], ['kenan', 'yani biz öyle sanıyorduk']] },
          { t: 'Önce ben okuyacağım.', y: 0, cevap: [['kenan', 'tamam. sonra bana da anlat']] }] },
        ['kenan', 'bi şey daha. kimse sorarsa beni görmedin']],
        sonucMetni: { iyi: 'Kenan bir fotoğraf atıyor: mahzen merdiveninde iki çocuk, flaşta parlayan gözler.', orta: 'Kenan “sonra konuşuruz” yazıp çevrimdışı oluyor.', kotu: 'Son mesajın okunmadan kalıyor.' } },
      choices: [
        { t: 'Kenan’a defteri anlattın.', to: 'c1s', sonuc: 'iyi', adim: 'y3_masa.kenan', guven: { kenan: +1 } },
        { t: 'Kenan’la kısa yazıştın.', to: 'c1s', set: 'c_kenan_kisa' }] },

    c1s: { set: 'hastane', mood: 'safak', on: [], lines: [
      [N, 'Bir mesaj daha düşüyor. Selim yazmış: “Hatice’yi Kuzguncuk’ta buldum, babasının evinde. Kapıyı açmıyor ama perdenin arkasında ışık var.”', 'selim'],
      [N, 'Bir mesaj daha düşüyor. Selim yazmış: “Bana kızgın olduğunu biliyorum. Ama Hatice Kuzguncuk’ta, babasının evinde. Kapıyı açmıyor.”', '!selim'],
      [N, 'Saat altı buçuk. Selim o kapının önünde, senden bir cevap bekliyor.']],
      ipucu: 'Hatice kapıyı kimseye açmıyor. Kapının önünde kimin, ne kadar beklediği onun aklında kalacak.',
      choices: [
        { t: '“Orada bekle. Kapıyı zorlama, yalnızca bekle.”', to: 'c1t', set: 'c3_selim_bekle', guven: { selim: +1 } },
        { t: '“Onu rahat bırak Selim. Kendisi gelir.”', to: 'c1t', set: 'c3_selim_birak', guven: { hatice: +1, selim: -1 } },
        { t: '“Kapının altından bir not at: Babaannem iyi, defter bende.”', to: 'c1t', set: 'c3_selim_not', guven: { hatice: +1 } }] },

    c1t: { set: 'hastane', mood: 'safak', on: [], lines: [
      [N, 'Selim bir başparmak gönderiyor. Yarım saat sonra bir fotoğraf geliyor: kapının önündeki basamakta oturuyor, dizinde iki simit.', 'c3_selim_bekle'],
      [N, 'Selim uzun süre yazmıyor. Sonra tek kelime geliyor: “Tamam.”', 'c3_selim_birak'],
      [N, 'Selim notu kapının altından itiyor. On dakika sonra yazıyor: “Perde aralandı. Sonra yine kapandı.”', 'c3_selim_not'],
      [N, 'Telefonu cebine koyup defteri açıyorsun. İlk sayfanın köşesi babaannenin parmaklarından kıvrılmış.']],
      next: 'c2' },

    c2: { set: 'yali', bolum: '21 Eylül 1984 · Yalı', mood: 'gece', on: [], lines: [
      [N, 'İlk sayfayı çeviriyorsun ve satırlar seni içine çekiyor. Artık defteri okuyan değil, yazan adamsın.'],
      [N, 'Kırk beş yaşındasın. Çalışma odasında kasanın önünde duruyorsun. Kasanın kapağı açık, avucunda yalının tapusu var.'],
      [N, 'Kumkapı’daki Halim Efendi’ye olan borcun üç ayda ikiye katlandı. Adamları geçen hafta bahçe kapısına kadar geldi; Rıfat onları sessizce yolladı.'],
      [N, 'Bu gece Tarabya’da bir masa kurulacak. Bir gecede hepsini kapatırsın, ya da hiçbir şeyin kalmaz.'],
      [N, 'Tapuyu dörde katlayıp ceketinin iç cebine koyuyorsun. Duvardaki portrende ressam yüzünü olduğundan daha sakin çizmiş.'],
      [N, 'Kasanın en dibinde, tapunun altında bir zarf daha var. Üstünde Müzeyyen’in yuvarlak el yazısı: “Cevdet, bunu açma.”']],
      ipucu: 'Müzeyyen bu zarfı kasaya kendisi koymuş. Açarsan bu geceyi başka gözle yaşarsın.',
      choices: [
        { t: 'Zarfı aç.', to: 'c2l', set: 'c_kasa_ac', guven: { muzeyyen: -1 } },
        { t: 'Zarfı yerine koy, kasayı kapat.', to: 'c2l', set: 'c_kasa_birak', guven: { muzeyyen: +1 } },
        { t: 'Açmadan tapuyla birlikte ceketinin cebine koy.', to: 'c2l', set: 'c_kasa_al' }] },

    c2l: { set: 'yali', mood: 'gece', on: [], lines: [
      [N, 'İçinden bir tren bileti çıkıyor: Sirkeci’den Edirne’ye, cumartesi sabahı, tek kişilik. Biletin arkasında bir şey yazmıyor.', 'c_kasa_ac'],
      [N, 'Zarfı tapunun eski yerine bırakıyorsun. Kasanın kapağı kapanırken içinde bir şeyin kaydığını duyuyorsun.', 'c_kasa_birak'],
      [N, 'Zarf tapunun yanında, göğsünde ikinci bir ağırlık gibi duruyor. Açmamak, açmaktan daha ağır geliyor.', 'c_kasa_al'],
      [N, 'Kasanın kapağını kapatıyorsun; kilidin sesi boş odada uzun süre yankılanıyor.'],
      [N, 'Koridordan topuk sesleri geliyor.']], next: 'c2b' },

    c2b: { set: 'yali', mood: 'gece', on: ['muzeyyen84'], lines: [
      [N, 'Kapı açılıyor. Müzeyyen eşikte duruyor, elinde açık bir dolma kalem var. Lavanta kokusu odaya doluyor.'],
      ['muzeyyen84', 'Bu saatte nereye Cevdet?']],
      ipucu: 'Doğruyu söylersen Müzeyyen bir şey yapacak. Yalan söylersen de yapacak, ama başka bir şey.',
      choices: [
        { t: '“Tarabya’ya. Masaya oturuyorum. Son kez.”', to: 'c3', set: 'gercegi_soyledi', guven: { muzeyyen: +1 }, toast: 'Müzeyyen hiçbir şey demedi. Kravatını düzeltti.' },
        { t: '“Bankaya. Bir müdürle akşam yemeği.”', to: 'c3', set: 'yalan_soyledi', guven: { muzeyyen: -1 }, toast: 'Müzeyyen bir an gözlerini kıstı.' }] },

    c3: { set: 'yali', mood: 'gece', on: ['muzeyyen84', 'hatice_kucuk'], lines: [
      [N, 'Müzeyyen yaklaşıp kravatını düzeltiyor. “Son kez” lafına ne güldüğü belli ne inandığı.', 'gercegi_soyledi'],
      ['muzeyyen84', 'Geç kalma.', 'gercegi_soyledi'],
      ['muzeyyen84', 'Bankalar gece mi açılıyor artık? Neyse. Tarabya yolunda dikkat et.', 'yalan_soyledi'],
      [N, 'Tarabya’yı ona kimse söylemedi. Soracak oluyorsun ama Müzeyyen çoktan merdivene dönmüş.', 'yalan_soyledi'],
      [N, 'Arka merdivende on yedi yaşında bir kız bekliyor; elinde paltoların var. Hatice, Rıfat’ın torunu. Herkes öyle biliyor.'],
      ['hatice_kucuk', 'Beyim, yağmur başlayacak. Paltonuz.'],
      [N, 'Paltoyu alırken parmakların cebindeki pirinç anahtara çarpıyor; mahzendeki sandığın anahtarı. Kızın gözleri senin gözlerin.'],
      [N, 'Ona bir şey söylemek istiyorsun. On yedi yıldır her akşam olduğu gibi.']],
      ipucu: 'Bu kıza bu gece söyleyeceğin cümle kırk yıl sonra bir mektupta karşına çıkabilir.',
      choices: [
        { t: 'Anahtarı avucuna bırak: “Bunu sakla. Sorma, sakla.”', to: 'c3b', set: 'c_kiz_soyle', guven: { hatice: +1 }, toast: 'Hatice anahtarı önlüğünün cebine koydu.' },
        { t: '“Sağ ol kızım.” Ne dediğini düşünmeden çık.', to: 'c3b', set: 'c_kiz_sus', toast: 'Hatice “kızım” lafına bir an takıldı.' }] },

    c3b: { set: 'bahce', mood: 'gece', on: ['rifat'], lines: [
      [N, 'Bahçede Rıfat çalıların dibine bir şey gömüyor gibi eğilmiş. Seni görünce doğruluyor, ellerini önlüğüne siliyor.'],
      ['rifat', 'Beyim. Bu gece Sarıyer’e balığa çıkacağım, Martı’yla. Sabaha dönerim.'],
      [N, 'Rıfat hiç gece balığına çıkmaz. Ama soru sormayan adama soru sorulmaz; bu evin kuralı bu.'],
      ['rifat', 'Kapıyı kilitlemeyin. Hatice mutfakta bekler, uyumaz.'],
      [N, 'Taksi yokuşun başında bekliyor. Şoföre “Tarabya” diyorsun. Dikiz aynasında yalının ışıkları bir bir sönüyor.'],
      [N, 'Yolda cebindeki tapuyu iki kere yokluyorsun. Bir kâğıt, bütün bir ev, bütün bir aile. Hepsi bir ceket cebinde.']], next: 'c3c' },

    c3c: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Bebek’i geçerken şoför sigarasını yakıyor. “Bu gece Tarabya’ya ikinci seferim” diyor. “Bir saat önce bir hanımı bıraktım, aynı gazinoya.”'],
      [N, 'Dikiz aynasından sana bakıyor. “Hanım yol boyu mendilini elinden bırakmadı. Araba lavanta kokuyordu, hâlâ kokuyor.”'],
      [N, 'Camı biraz aralıyorsun. Koku gerçekten arabada.']],
      ipucu: 'Şoför bu gece iki kişiyi aynı kapıya bıraktı. Ondan ne alacağına sen karar ver: bir tarif, bir sessizlik ya da bir bekleyiş.',
      choices: [
        { t: '“Nasıl bir hanımdı? Ne giymişti, nerede indi?”', to: 'c3d', set: 'c_taksi_sor', guven: { muzeyyen: -1 } },
        { t: 'Bir banknot uzat: “Bu gece ne beni gördün ne o hanımı.”', to: 'c3d', set: 'c_taksi_sus', guven: { muzeyyen: +1 } },
        { t: '“Gazinonun önünde bekle. Sabaha kadar paran benden.”', to: 'c3d', set: 'c_taksi_bekle' }] },

    c3d: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Şoför omuz silkiyor. “Başında bir eşarp vardı. Sesini hiç duymadım, yolu parmağıyla gösterdi. Arka kapıda indi, mutfak tarafında.”', 'c_taksi_sor'],
      [N, 'Şoför banknotu alıp torpidoya koyuyor. “Ben kimseyi görmem beyim” diyor. “Gece taksisi böyledir.”', 'c_taksi_sus'],
      [N, 'Şoför başını sallıyor. Gazinonun önünde motoru kapatıp radyoyu açıyor; bir Zeki Müren şarkısı başlıyor.', 'c_taksi_bekle'],
      [N, 'Gazinonun ışıkları suya vuruyor. Kapıdaki adam seni tanıyor ve hiçbir şey sormadan kenara çekiliyor. Merdivenden orkestranın sesi iniyor.']],
      next: 'c4' },

    c4: { set: 'gazino_ust', bolum: 'Tarabya · 22.30', mood: 'gece', on: ['nevzat84', 'krupiye'], tepki: [
      { satir: 3, secenekler: [{ t: 'Ben de sevinemedim.', y: 0, cevap: 'Göreceğiz Cevdet Bey.' }, { t: '(sigarasını yak)', y: 1, ifade: 'gulumseme' }, { t: 'Kes şunu.', y: -1, ifade: 'kizgin', cevap: 'Sinirli oynayan kaybeder.' }] }],
      lines: [
      [N, 'Gazinonun alt katında orkestra çalıyor. Üst kata çıkan merdiven her basamakta biraz daha sessizleşiyor.'],
      [N, 'Yeşil çuhalı masanın başında Nevzat Arslan oturuyor. Otuzunda, bıyıklı, yüzünde kendinden emin bir gülümseme var.'],
      [N, 'Krupiye Vahap desteyi açıyor. Masada üç sandalye var: biri senin, biri Nevzat’ın, üçüncüsü boş.'],
      ['nevzat84', 'Hoş geldiniz Cevdet Bey. Sizi masada görmek sevindirdi.'],
      [N, '“Üçüncü sandalye kimin?” diye soruyorsun. Nevzat omuz silkiyor: “Gelirse bir dostun.”'],
      [N, 'İlk el dağıtılmadan Vahap yeni bir deste almak için aşağı iniyor. Nevzat pencereyi açıp Boğaz’a dönüyor.'],
      [N, 'Elin ceketinin cebindeki tapuya gidiyor. Kâğıt hâlâ orada; ağırlığını ilk kez hissediyorsun.']],
      next: 'c4ara' },

    c4ara: { set: 'gazino_ust', mood: 'gece', lines: [
      [N, 'Oda bir dakikalığına senin. Yirmi yıllık kumarbaz gözün masadan önce odayı okur.']],
      ipucu: 'Bir kumarbaz önce masaya değil, masanın çevresine bakar.',
      oyun: { tur: 'ara', soru: 'Vahap dönmeden odayı kolaçan et.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'abajur', ad: 'Duvardaki fotoğraflar', t: 'Fotoğrafların altındaki rafta yarım bir kahve fincanı duruyor. Kenarında ruj izi var. Bu odada az önce bir kadın oturmuş.' },
          { yer: 'sandalye', ad: 'Deri kanepe', t: 'Kanepenin minderi çökük ve hâlâ ılık. Arkasına bir kadın şalının kokusu sinmiş: lavanta.' },
          { yer: 'perde', ad: 'Tül perde', t: 'Tülün arkasında duvarda bir ayna var. Aynadan masanın bütün kartları görünüyor.' },
          { yer: 'hali', ad: 'Parke', bos: true, t: 'Parke eski ve sigara yanıklarıyla dolu. Burada çok kişi kaybetmiş.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Aşağıda bir motor rölantide bekliyor. Martı adında küçük bir tekne. Rıfat’ın teknesine benziyor ama bu saatte ne işi olsun?' }],
        sonucMetni: { tamam: 'Bir fincan, ılık bir sandalye. Bu odada senden önce biri vardı.', eksik: 'Vahap merdivende. Yerine oturuyorsun.' } },
      choices: [
        { t: 'Odadaki izleri gördün.', to: 'c5a', sonuc: 'tamam', adim: 'y3_masa.oda', set: 'c_oda' },
        { t: 'Yerine oturdun.', to: 'c5a', set: 'c_oda_yok' }] },

    c5a: { set: 'gazino_ust', bolum: 'Gece yarısı', mood: 'gece', on: ['nevzat84', 'krupiye'], tepki: [
      { satir: 3, secenekler: [{ t: 'Hatırlamıyorum.', y: -1, cevap: 'Siz hatırlamazsınız. Ben hatırlarım.' }, { t: '(dinle)', y: 0 }, { t: 'Kim verdi çayı?', y: 1, cevap: 'Bir kız. Mutfakta. Adını sonra öğrendim.' }] }],
      lines: [
      [N, 'İlk iki saat kartlar sana geliyor. Kumkapı’daki borç fişlerin arasında eriyip gidiyor.'],
      [N, 'Nevzat kaybettikçe gülüyor. Kaybetmek ona dokunmuyor; sanki masada başka bir şey kazanıyor.'],
      ['nevzat84', 'Çocukken sizin yalıya simit getirirdim Cevdet Bey. Arka kapıdan, sepetle. Bir gün mutfakta biri bana şekerli çay verdi.'],
      ['nevzat84', 'O günden beri çayımı şekersiz içerim. Bir daha o tadı başka yerde aramayayım diye.'],
      [N, 'Ne anlatmak istediğini çıkaramıyorsun. Vahap yeni eli dağıtıyor.']], next: 'c5y' },

    c5y: { set: 'gazino_ust', mood: 'gece', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Elin arasında genç bir garson kadehini tazelemeye geliyor. On altısında var yok; tepsideki bardaklar elinde şıngırdıyor.'],
      [N, 'Nevzat’ın adamlarından biri çocuğun kolunu yakalıyor: masadan bir fiş eksikmiş. Çocuk “Ben almadım” diyor, sesi çatallanıyor.'],
      [N, 'Yakasındaki isimlikte “Yaşar” yazıyor. Fiş senin önünden kaybolmuş; herkes sana bakıyor.']],
      ipucu: 'Bu çocuk bu geceyi unutmayacak. Senin ne dediğini de.',
      choices: [
        { t: '“Fişi ben düşürdüm. Masanın altına bakın.”', to: 'c5z', set: 'c_yasar_kefil' },
        { t: '“Benim fişlerim tam. Bana sormayın.”', to: 'c5z', set: 'c_yasar_sus' },
        { t: 'Bir fişini çocuğun tepsisine bırak: “Al. Bahşiş. Kimse sormasın.”', to: 'c5z', set: 'c_yasar_bahsis' }] },

    c5z: { set: 'gazino_ust', mood: 'gece', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Adam masanın altına eğiliyor. Fiş orada değil, ama adam aramaktan vazgeçiyor. Yaşar sana bir kez bakıp aşağı iniyor.', 'c_yasar_kefil'],
      [N, 'Adam çocuğu merdivene doğru çekiyor. Aşağıdan bir tokat sesi geliyor, sonra orkestranın davulu.', 'c_yasar_sus'],
      [N, 'Nevzat kaşını kaldırıyor ama bir şey demiyor. Çocuk fişi cebine koyup merdivene koşuyor; adam peşinden gitmiyor.', 'c_yasar_bahsis'],
      [N, 'Vahap desteyi kesiyor. Nevzat garsonun arkasından bakıyor, sonra sana; dokuzuncu el dağıtılıyor.']],
      next: 'c5' },

    c5: { set: 'gazino_ust', mood: 'gece', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Dokuzuncu elde Vahap’ın başparmağı yine destenin köşesinde duruyor. Kart sana düşüyor; tam istediğin kart.'],
      [N, 'Bu kadar şans olmaz. Biri seni kazandırıyor. Ama neden?'],
      ['nevzat84', 'Bu gece sizin geceniz Cevdet Bey. Kalkmak isterseniz kimse ayıplamaz. Tapunuzu alır, fişlerinizi bozdurur, evinize gidersiniz.'],
      ['nevzat84', 'Tek şartım var: bir daha hiçbir masaya oturmayacaksınız.'],
      [N, 'Garip bir şart bu. Kaybeden bir adam, kazananın bir daha oynamamasını neden istesin?']],
      ipucu: 'Hile görürsen söyleyebilirsin. Ama hile senin lehine.',
      choices: [
        { t: 'Vahap’ın bileğini yakala: “Başparmağını destenin üstünden çek.”', to: 'c6', set: 'hile_gordu', adim: 'y3_masa.hile', toast: 'Vahap’ın yüzü bembeyaz oldu.' },
        { t: 'Hiçbir şey deme: “Kalkmıyorum. Bir el daha.”', to: 'c6', set: 'hile_sustu', guven: { muzeyyen: -1 }, toast: 'Nevzat iç çekti.' }] },

    c6: { set: 'gazino_ust', bolum: '02.10 · Büyük el', mood: 'gergin', on: ['nevzat84', 'krupiye'], lines: [
      ['nevzat84', 'Vahap, bırak. Cevdet Bey ellerini sever. Biz de onun ellerini seyrederiz.', 'hile_gordu'],
      [N, 'Nevzat oyunu durdurmuyor. Kartlar artık sana gelmiyor; şans döndü, ya da biri çevirdi.', 'hile_gordu'],
      [N, 'Nevzat “Peki” diyor ve Vahap’a başını sallıyor. Kartlar o andan sonra sana hiç gelmiyor.', 'hile_sustu'],
      [N, 'Saat ikiyi geçiyor. Fişlerin bitmiş, cebinde tapudan başka bir şey kalmamış.'],
      [N, 'Aşağıda orkestra son şarkıyı çalıyor. Kimse dans etmiyor; garsonlar sandalyeleri masaların üstüne diziyor.'],
      [N, 'Elinde üç kız var. Tapuyu masaya koyuyorsun. Nevzat kartlarını tek tek açıyor: dört papaz.'],
      [N, 'Vahap iki nüsha senet hazırlıyor. Birincisini imzalıyorsun. İkincisinde imzanın altında tuhaf, geniş bir boşluk kalmış.'],
      ['nevzat84', 'Kalemi bekletmeyin Cevdet Bey. Gece uzun ama bitiyor.']],
      ipucu: 'Bir boşluk, kırk yıl boyunca birinin bir şey yazmasını bekleyebilir.',
      sure: 10,
      choices: [
        { t: 'İmzanın altındaki boşluğu çapraz bir çizgiyle kapat.', to: 'c6t', set: 'k3_senet_ciz', guven: { kenan: +1 }, toast: 'Nevzat çizgiye baktı ve hiçbir şey demedi.',
          buyuk: 'Senedin boşluğunu çizdin. Kırk yıl sonra o çizgi bir şeyi kanıtlayabilir.' },
        { t: 'Bakma, imzala. Bir an önce bu odadan çık.', to: 'c6t', set: 'k3_senet_bos', varsayilan: true, toast: 'İkinci nüsha boşluğuyla Nevzat’ın cebine girdi.',
          buyuk: 'Senedin altında bir boşluk bıraktın. Biri bir gün oraya bir şey yazabilir.' }] },

    c6t: { set: 'gazino', bolum: 'Gazinonun koridoru · 02.30', mood: 'gece', on: [], lines: [
      [N, 'Merdivenin dibinde, vestiyerin yanında bir telefon var. Jetonu atarken elin titriyor; kime ne diyeceğini bilmiyorsun.'],
      [N, 'Şoförün torpidosuna koyduğun banknot aklına geliyor. Bu gece susturduğun tek kişi o değil.', 'c_taksi_sus'],
      [N, 'Vestiyerin camından taksinin hâlâ beklediğini görüyorsun. Şoför direksiyonun üstünde uyuyakalmış, radyo hâlâ açık.', 'c_taksi_bekle'],
      [N, 'Yalının numarasını çeviriyorsun. Üçüncü çalışta açılıyor ama karşıdaki ses Müzeyyen’in değil.'],
      [N, 'Hatice’nin ince sesi geliyor: “Beyim siz misiniz? Hanım evde değil. Akşam siz çıktıktan sonra o da çıktı.”'],
      [N, '“Kandilli’ye, ablasına gidiyorum dedi. Ama taksiye binerken şoföre başka bir yer söyledi, duyamadım.”'],
      [N, 'Ahizenin içinde hışırtı var. Kızın nefesini duyuyorsun; uyumamış, seni bekliyor.']],
      ipucu: 'Kıza ne dersen sabah onu öyle bulacaksın.',
      choices: [
        { t: '“Kapıyı kilitle, yat kızım. Ben gelirim.”', to: 'c7', set: 'c_tel_yat', guven: { hatice: +1 }, toast: 'Hatice “Peki Beyim” dedi ama kapatmadı.' },
        { t: '“Hanım dönünce bana haber ver. Hangi saatte geldiğini yaz.”', to: 'c7', set: 'c_tel_yaz', guven: { muzeyyen: -1 }, toast: 'Hatice bir kâğıda bir şey yazdı.' }] },

    c7: { set: 'hastane', bolum: 'Bugün · Hastane', mood: 'safak', on: ['doktor', 'kenan?c_kenan'], lines: [
      [N, 'Defterden başını kaldırıyorsun. Koridorda çay arabası tıkırdıyor, sabah olmuş.'],
      [N, 'Defterin kenarında, o geceye ait sayfada kurşun kalemle sonradan eklenmiş bir not var: “Hatice saati yazdı. 03.40.”', 'c_tel_yaz'],
      [N, 'Defterin kenarında kurşun kalemle bir not var: “Kız kapıyı kilitlemedi. Sabaha kadar mutfakta oturdu.”', 'c_tel_yat'],
      [N, 'Dedenin el yazısı o sayfada sıklaşıyor: “Kartları biri bana kazandırıyordu. Sonra biri kaybettirdi. İkisi aynı el değildi.”'],
      [N, 'Kumarbaz dedeyi bilirdin. Hileli bir masada kaybettiğini bilmezdin. Hile onun lehineydi; ta ki biri vazgeçene kadar.'],
      ['doktor', 'Hâlâ okuyor musunuz? Babaanneniz bir ara sayıkladı: “Kapı ikiydi, ben birini açtım” dedi. Anlamını siz bilirsiniz.'],
      [N, 'Kapı ikiydi. Babaannen hiçbir zaman boş konuşmazdı; sayıklarken bile.'],
      [N, 'Kenan koridorun ucunda beliriyor. Tıraşsız, gözleri kıpkırmızı. Kimse sorarsa onu görmemişsin.', 'c_kenan'],
      ['kenan', 'Bir dakika uğradım. Babaannemi gördüm, gidiyorum. Defteri kimseye verme.', 'c_kenan'],
      [N, 'Kenan’ın adımları koridorda hızlı hızlı uzaklaşıyor. Arkasından bakarken defterin sayfası parmaklarının arasında kıvrılıyor.', 'c_kenan'],
      [N, 'Camın ardında babaannenin monitörü düzenli ötüyor. Onun yanında okumak, onun duymadığı bir sırrı yüksek sesle söylemek gibi.', 'c_basucu'],
      [N, 'Koridorda çay arabası yeniden geçiyor. Defteri dizine kapatıp bir an gözlerini yumuyorsun.']], next: 'c7h' },

    c7h: { set: 'hastane', mood: 'safak', on: [], lines: [
      [N, 'Bir hemşire yanına gelip naylon bir torba uzatıyor: babaannenin ambulanstaki eşyaları. Bir terlik, bir tespih, bir de köşesine menekşe işlenmiş yıpranmış bir mendil.'],
      [N, 'Hemşire “Bunları siz mi alırsınız?” diye soruyor. Mendil torbanın ağzından sarkıyor.'],
      [N, 'Tespihin taneleri sedef; biri eksik, yerine bir düğüm atılmış. Babaannen bu tespihi hiç elinden bırakmazdı.']],
      ipucu: 'Bu mendil kırk yıldır babaannenin yanında. Nerede duracağına sen karar ver.',
      choices: [
        { t: 'Mendili al, defterin arasına koy.', to: 'c7m', set: 'c_bugun_mendil' },
        { t: '“Komodinine koyun. Uyanınca yanında olsun.”', to: 'c7m', set: 'c_bugun_komodin', guven: { muzeyyen: +1 } },
        { t: 'Mendili burnuna götür.', to: 'c7m', set: 'c_bugun_kokla' }] },

    c7m: { set: 'hastane', mood: 'safak', on: [], lines: [
      [N, 'Mendili defterin 1984 sayfasının arasına koyuyorsun. Sayfalar hafifçe kabarıyor.', 'c_bugun_mendil'],
      [N, 'Hemşire torbayı alıp gidiyor. Camın ardında mendili özenle katlayıp komodinin üstüne koyduğunu görüyorsun.', 'c_bugun_komodin'],
      [N, 'Mendil lavanta kokuyor. Kırk yıl geçmiş; babaannen hâlâ aynı lavantayı kullanıyor.', 'c_bugun_kokla'],
      [N, 'Telefonun titriyor. Selim yazmış: “Kapı açıldı. Bana bir çay verdi, içeri almadı. Yine de bir şey.”', 'c3_selim_bekle'],
      [N, 'Selim’den bir mesaj daha: “Notu okumuş. Kapının altından geri itti, arkasına tek kelime yazmış: Sağ ol.”', 'c3_selim_not'],
      [N, 'Selim’den yeni bir mesaj yok. Hatice’nin numarası hâlâ kapalı.', 'c3_selim_birak'],
      [N, 'Sayfayı çeviriyorsun. Defterin sonraki satırı bir bahçede, deniz kenarında başlıyor.']], next: 'c8' },

    c8: { set: 'gazino_bahce', bolum: 'Gazinonun arka bahçesi · 02.50', mood: 'gece', on: ['rifat'], tepki: [
      { satir: 4, secenekler: [{ t: 'Kim söyledi?', y: 0, cevap: 'Sormayın Beyim. Söylemem.' }, { t: '(sus)', y: 1 }, { t: 'Beni mi izliyorsun?', y: -1, cevap: 'Otuz yıldır izliyorum Beyim. Bahçenizi.' }] }],
      lines: [
      [N, 'Bahçe denize doğru basamak basamak iniyor. Sahil duvarına bağlı küçük bir motor sallanıyor; burnunda beyaz boyayla Martı yazıyor.'],
      [N, 'Fenerin altındaki yüz Rıfat’ın. Altmışını geçmiş, elleri topraktan nasırlı. Kasketini çıkarıp göğsüne bastırıyor.'],
      ['rifat', 'Akşamlar hayrolsun Beyim. Kaybettiniz.'],
      [N, 'Bu bir soru değil. Rıfat otuz yıldır bahçende çalışıyor ve sana bir kere bile soru sormadı.'],
      ['rifat', 'Biri bana bu gece burada olmamı söyledi. Ben de geldim.'],
      ['rifat', 'Kırk yıllık birikimim var, bu tekne var, Sarıyer’de babamdan kalma bir bağ var. Yetmezse gerisini bulurum. Yalıyı ben geri alırım.'],
      ['rifat', 'Ama tapu benim adıma olacak. Siz o evde oturacaksınız, kira yok, hesap yok. Karşılığında Hatice kimin kızı olduğunu benim sağlığımda bilmeyecek.'],
      [N, '“Neden?” diye soruyorsun. Rıfat bir süre denize bakıyor.'],
      ['rifat', 'Kızım Saliha öldüğünde Hatice bir yaşındaydı Beyim. Siz para gönderdiniz, adınızı yazmadan. Ben yine de bildim.'],
      ['rifat', 'Hatice o evin mutfağında büyüdü. Siz o evi bir masada kaybedemezsiniz. Onun evini kaybedemezsiniz.'],
      [N, 'Nasırlı elini uzatıyor. El havada bekliyor.']],
      ipucu: 'Rıfat’a vereceğin söz kırk yıl tutulacak. Ama nasıl verdiğin, Hatice’nin bu geceyi bir gün nasıl öğreneceğini değiştirir.',
      choices: [
        { t: 'Elini sık ama pazarlık et: “Sen öldükten sonra öğrenecek. Bir mektupla.”', to: 'c8b', set: 'k3_rifat_mektup', guven: { hatice: +1 }, toast: 'Rıfat uzun süre sustu, sonra başını salladı.',
          buyuk: 'Rıfat’la anlaştın: Hatice bir gün bir mektupla öğrenecek. O mektup bir yerde bekliyor olabilir.' },
        { t: 'Elini sıkma: “Senin kırk yılını alamam. Bu benim borcum.”', to: 'c8b', set: 'k3_rifat_ret', guven: { kenan: +1, hatice: -1 }, toast: 'Rıfat elini indirdi ama gitmedi.',
          buyuk: 'Rıfat’ın elini geri çevirdin. O yine de yalıyı alacak, ama bütün yükü tek başına taşıyacak.' }] },

    c8b: { set: 'gazino_bahce', mood: 'gece', on: ['rifat'], lines: [
      ['rifat', 'Ben toprağa girdikten sonra ne yazarsanız yazın. Mektubu Hatice’ye değil, yalıya yazın. Yalıda kim kalırsa o okusun.', 'k3_rifat_mektup'],
      [N, 'Elini sıkarken kafanda bir mektubun ilk cümlesi beliriyor: “Bu yalıyı 1984’te bir gecede kaybettim.”', 'k3_rifat_mektup'],
      ['rifat', 'Size sormadım Beyim, haber veriyorum. Siz reddedin, ben yine yaparım. Ben bahçıvanım; kuru dalı keser, kökü kurtarırım.', 'k3_rifat_ret'],
      [N, 'Rıfat kasketini başına geçiriyor. Konu onun için kapanmış.', 'k3_rifat_ret'],
      [N, 'Bankın üstünde beyaz bir şey parlıyor: köşesine menekşe işlenmiş bir kadın mendili. Lavanta kokuyor ve kupkuru.'],
      ['rifat', 'Şimdi içeri girin. Nevzat Bey’e söyleyin: sabah dokuzda bahçıvan Rıfat parayı getirecek.'],
      ['rifat', 'Hanımınıza bu gece bir şey söylemeyin. Sabah ben söylerim. Ya da hiç söylemem.'],
      [N, 'Motor öksürerek çalışıyor, fener suyun üstünde küçülüyor. Hanımınız, diyor. Otuz yıldır “Hanımım” derdi.'],
      [N, 'Bankın üstündeki mendil hâlâ orada. Lavanta kokusu rüzgârla geliyor.']], next: 'c8m' },

    c8m: { set: 'gazino_bahce', mood: 'gece', on: [], lines: [
      [N, 'Mendili alıyorsun. Köşesindeki menekşe işlemesini tanıyor gibisin; Müzeyyen’in çeyiz sandığında bunlardan bir düzine vardı.'],
      [N, 'Ama İstanbul’da kaç kadının çeyizinde menekşe işlemeli mendil yoktur ki?'],
      [N, 'Bankın önündeki çakılda iki izmarit var. Biri ruj lekeli.']],
      ipucu: 'Mendili cebine koyarsan bu gece bitmeden onu bir kez daha hatırlayacaksın.',
      choices: [
        { t: 'Mendili katla, göğüs cebine koy.', to: 'c9', set: 'c_mendil', guven: { muzeyyen: -1 }, toast: 'Lavanta kokusu artık cebinde.' },
        { t: 'Mendili banka geri bırak.', to: 'c9', set: 'c_mendil_yok', guven: { muzeyyen: +1 }, toast: 'Mendil bankta kaldı.' }] },

    c9: { set: 'gazino_bahce', mood: 'gece', lines: [
      [N, 'Basamakları yeniden çıkarken gecenin bütün parçaları kafanda dönüyor. Sıraya koyabilirsen belki bir anlamı olur.']],
      ipucu: 'Dedenin defteri saatleri tek tek yazmış. Evden çıktığın andan bahçeye kadar düşün.',
      oyun: { tur: 'sira', soru: 'Gecenin olaylarını sırayla diz.', hata: 3, kartlar: [
        'Müzeyyen kapıda “Bu saatte nereye?” diye sordu.',
        'Gazinonun üst katında üç sandalye vardı.',
        'Kartlar iki saat boyunca sana geldi.',
        'Nevzat dört papazı açtı.',
        'Rıfat bahçede yalıyı geri almayı teklif etti.'] },
      choices: [
        { t: 'Geceyi sıraya koydun.', to: 'c10', sonuc: 'dogru', adim: 'y3_masa.sira', set: 'c_sira' },
        { t: 'Saatler birbirine karıştı.', to: 'c10', set: 'c_sira_yok' }] },

    c10: { set: 'gazino_ust', bolum: 'Tarabya · 03.20', mood: 'gergin', on: ['nevzat84', 'krupiye'], son: true, lines: [
      [N, 'Üst katın kapısını itiyorsun. İçerideki konuşma bir anda kesiliyor.'],
      [N, 'Vahap desteleri topluyor, seni görünce elleri duruyor. Nevzat ayakta; gülümsemiyor.'],
      ['nevzat84', 'Cevdet Bey. Dönmeyeceğinizi sanıyorduk.'],
      [N, 'Sanıyorduk, diyor. Biri değil, birkaç kişi.'],
      [N, 'Masada senin kadehinin yanında az önce olmayan bir kahve fincanı var. Kenarında ruj izi, dumanı hâlâ tütüyor.'],
      [N, 'Rıfat’ın sözünü söylemen lazım: sabah dokuzda parayı getirecek. Ağzını açıyorsun ama sigara dumanının altında başka bir koku var.'],
      [N, 'Bütün gece peşini bırakmayan lavanta kokusu.'],
      [N, 'Elin göğüs cebine gidiyor. Mendil orada; koku cebinden mi geliyor odadan mı, ayırt edemiyorsun.', 'c_mendil'],
      [N, 'Akşam ona doğruyu söylemiştin. “Geç kalma” demişti.', 'gercegi_soyledi'],
      [N, 'Akşam ona yalan söylemiştin. “Tarabya yolunda dikkat et” demişti.', 'yalan_soyledi'],
      [N, 'Şoförün sözleri aklına geliyor: başında bir eşarp, arka kapı, mutfak tarafı.', 'c_taksi_sor'],
      [N, 'Kasadaki bilet aklına geliyor. Cumartesi sabahı, tek kişilik. Gitmek isteyen kimdi: Müzeyyen mi, yoksa gönderilmesi istenen sen mi?', 'c_kasa_ac'],
      [N, 'Ceketinin cebinde Müzeyyen’in açmadığın zarfı duruyor. Şimdi açmak için çok geç.', 'c_kasa_al'],
      [N, 'Masada üçüncü bir sandalye var ve o sandalyede Müzeyyen oturuyor.']],
      gelecek: 'Gelecek bölümde: Hatice’nin izi Kuzguncuk’taki eski bahçıvan evine çıkıyor. O evin kapısı kırk yıldır ilk kez içeriden sürgülü.' }
  }
};
