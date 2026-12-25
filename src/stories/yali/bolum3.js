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
      [N, 'Dr. Aylin’in “Maalesef”i yarım kalmıyor: babaannen sabaha karşı bir kriz daha geçirmiş, atlatmış. Birkaç gün uyutacaklar.'],
      ['doktor', 'Kötü haber değil, ama iyi de değil. Konuşamaz, ziyaretçi de istemiyoruz. Bir tek bunu bıraktı.'],
      [N, 'Elinde kahverengi, deri kaplı bir defter var. Babaannenin merdivende göğsüne bastırdığı defter.'],
      [N, 'Kapağında solmuş bir mürekkeple 1984 yazıyor. İçindeki el yazısını tanıyorsun; mahzendeki mektup da aynı elden çıkmıştı.'],
      ['doktor', 'Ambulansta bile bırakmadı. Hemşire parmaklarını zor açtı. Size önemli bir şeydir herhalde.'],
      [N, 'Hatice’nin boş sandalyesi duruyor, Kenan’ın ceketi hâlâ öbür sandalyenin sırtında. Bu sabah koridorda bir tek sen varsın.'],
      [N, 'Telefonun titriyor. Kenan yazıyor. Defteri nerede okuyacaksın?']],
      ipucu: 'Yalnız okursan defter sana konuşur. Kenan’la okursan o da bir şey anlatır.',
      choices: [
        { t: 'Camın önündeki sandalyeye otur. Babaannenin yanında oku.', to: 'c2', set: 'c_basucu', guven: { muzeyyen: +1 }, toast: 'Camın ardında yeşil bir ışık yanıp sönüyor.' },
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
        { t: 'Kenan’a defteri anlattın.', to: 'c2', sonuc: 'iyi', adim: 'y3_masa.kenan', guven: { kenan: +1 } },
        { t: 'Kenan’la kısa yazıştın.', to: 'c2', set: 'c_kenan_kisa' }] },

    c2: { set: 'yali', bolum: '21 Eylül 1984 · Yalı', mood: 'gece', on: [], tepki: [
      { satir: 4, secenekler: [{ t: '(tapuyu katla)', y: 0 }, { t: '(portreye bak)', y: 0 }, { t: '(kasayı kapat)', y: 0 }] }],
      lines: [
      [N, 'İlk sayfayı çeviriyorsun ve satırlar seni içine çekiyor. Artık defteri okuyan değil, yazan adamsın.'],
      [N, 'Kırk beş yaşındasın. Çalışma odasında kasanın önünde duruyorsun. Kasanın kapağı açık, avucunda yalının tapusu var.'],
      [N, 'Kumkapı’daki Halim Efendi’ye olan borcun üç ayda ikiye katlandı. Adamları geçen hafta bahçe kapısına kadar geldi; Rıfat onları sessizce yolladı.'],
      [N, 'Bu gece Tarabya’da bir masa kurulacak. Bir gecede hepsini kapatırsın, ya da hiçbir şeyin kalmaz.'],
      [N, 'Tapuyu dörde katlayıp ceketinin iç cebine koyuyorsun. Duvardaki portrende ressam yüzünü olduğundan daha sakin çizmiş.'],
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
        { t: '“Sağ ol kızım.” Kızım lafının ağzından nasıl çıktığını anlamadan kapıdan çık.', to: 'c3b', set: 'c_kiz_sus', toast: 'Hatice “kızım” lafına bir an takıldı.' }] },

    c3b: { set: 'bahce', mood: 'gece', on: ['rifat'], lines: [
      [N, 'Bahçede Rıfat çalıların dibine bir şey gömüyor gibi eğilmiş. Seni görünce doğruluyor, ellerini önlüğüne siliyor.'],
      ['rifat', 'Beyim. Bu gece Sarıyer’e balığa çıkacağım, Martı’yla. Sabaha dönerim.'],
      [N, 'Rıfat hiç gece balığına çıkmaz. Ama soru sormayan adama soru sorulmaz; bu evin kuralı bu.'],
      ['rifat', 'Kapıyı kilitlemeyin. Hatice mutfakta bekler, uyumaz.'],
      [N, 'Taksi yokuşun başında bekliyor. Şoföre “Tarabya” diyorsun. Dikiz aynasında yalının ışıkları bir bir sönüyor.'],
      [N, 'Yolda cebindeki tapuyu iki kere yokluyorsun. Bir kâğıt, bütün bir ev, bütün bir aile. Hepsi bir ceket cebinde.']], next: 'c4' },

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
          { yer: 'abajur', ad: 'Abajur', t: 'Abajurun altında yarım bir kahve fincanı duruyor. Kenarında ruj izi var. Bu odada az önce bir kadın oturmuş.' },
          { yer: 'sandalye', ad: 'Boş sandalye', t: 'Boş sandalyenin minderi çökük ve hâlâ ılık. Arkasına bir kadın şalının kokusu sinmiş: lavanta.' },
          { yer: 'perde', ad: 'Perde', t: 'Perdenin arkasında duvarda bir ayna var. Aynadan masanın bütün kartları görünüyor.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halı eski ve sigara yanıklarıyla dolu. Burada çok kişi kaybetmiş.' },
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
      [N, 'Ne anlatmak istediğini çıkaramıyorsun. Vahap yeni eli dağıtıyor.']], next: 'c5' },

    c5: { set: 'gazino_ust', mood: 'gece', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Dokuzuncu elde Vahap’ın başparmağı yine destenin köşesinde duruyor. Kart sana düşüyor; tam istediğin kart.'],
      [N, 'Bu kadar şans olmaz. Biri seni kazandırıyor. Ama neden?'],
      ['nevzat84', 'Bu gece sizin geceniz Cevdet Bey. Kalkmak isterseniz kimse ayıplamaz. Tapunuzu alır, fişlerinizi bozdurur, evinize gidersiniz.'],
      ['nevzat84', 'Tek şartım var: bir daha hiçbir masaya oturmayacaksınız.'],
      [N, 'Garip bir şart bu. Kazanan adam neden kaybedenin bir daha oynamamasını istesin?']],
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
        { t: 'Saatler birbirine karıştı.', to: 'c10' }] },

    c10: { set: 'gazino_ust', bolum: 'Tarabya · 03.20', mood: 'gergin', on: ['nevzat84', 'krupiye'], son: true, lines: [
      [N, 'Üst katın kapısını itiyorsun. Bir saniye önce konuşan oda aynı anda susuyor.'],
      [N, 'Vahap desteleri topluyor, seni görünce elleri duruyor. Nevzat ayakta; gülümsemiyor.'],
      ['nevzat84', 'Cevdet Bey. Dönmeyeceğinizi sanıyorduk.'],
      [N, 'Sanıyorduk, diyor. Biri değil, birkaç kişi.'],
      [N, 'Masada senin kadehinin yanında az önce olmayan bir kahve fincanı var. Kenarında ruj izi, dumanı hâlâ tütüyor.'],
      [N, 'Rıfat’ın sözünü söylemen lazım: sabah dokuzda parayı getirecek. Ağzını açıyorsun ama sigara dumanının altında başka bir koku var.'],
      [N, 'Bütün gece peşini bırakmayan lavanta kokusu.'],
      [N, 'Elin göğüs cebine gidiyor. Mendil orada; koku cebinden mi geliyor odadan mı, ayırt edemiyorsun.', 'c_mendil'],
      [N, 'Akşam ona doğruyu söylemiştin. “Geç kalma” demişti.', 'gercegi_soyledi'],
      [N, 'Akşam ona yalan söylemiştin. “Tarabya yolunda dikkat et” demişti.', 'yalan_soyledi'],
      [N, 'Masada üçüncü bir sandalye var ve o sandalyede Müzeyyen oturuyor.']],
      gelecek: 'Gelecek bölümde: Hatice’nin izi Kuzguncuk’taki eski bahçıvan evine çıkıyor. O evin kapısı kırk yıldır ilk kez içeriden sürgülü.' }
  }
};
