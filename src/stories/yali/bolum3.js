import { N } from '../_ortak.js';

// Yalı mı Yâr mı? · 1. Sezon · Bölüm 3: "Dedenin Defteri"
// Biçim: bolum2.js'in başındaki açıklamayla aynı.
// Yapı: bugünde, hastane sabahında kısa bir çerçeve (dedenin 1984 defteri) -> 1984'e geçiş (yalı, gazino) ->
// ortada bugüne kısa bir dönüş (bilgi kırılması: hile dedenin lehineydi) -> gazino, gazinonun bahçesi, gazino.
// Bölüm geçmişte biter: "Masada üçüncü bir sandalye var ve o sandalyede Müzeyyen oturuyor."
// Geçmiş sahnelerinde oyuncu Cevdet Karahanlı'dır; {ad} ve hitaplar yalnızca bugünkü sahnelerde geçer.
//
// 8. bölüm için bırakılan ipuçları (açık edilmez): Müzeyyen'in lavanta kokulu mektup kâğıdı ve açık dolma kalemi,
// Tarabya'yı ona kimse söylemeden bilmesi, "Geç kalma" demesi, Nevzat'ın Kandilli'yi bilmesi, boş üçüncü sandalye ve
// Nevzat'ın ona bakışı, Nevzat'ın "bir daha masaya oturmayacaksınız" şartı (Müzeyyen'in istediği), bahçedeki lavanta
// mendil, Rıfat'a "bu gece burada ol" diyen kişi, son sahnede Nevzat'ın "sanıyorduk" demesi.
// 5. bölüm için: senedin ikinci nüshasında imzanın altındaki boşluk (Selim'in sakladığı hileli senet).
//
// YENİ KARAKTERLER (bu bölümün cast'ında): cevdet (Cevdet Karahanlı, 1984; bugünkü sahnelerde defterin sesi),
// muzeyyen84 (Müzeyyen, 1984), nevzat84 (Nevzat Arslan, 1984), rifat (Rıfat Efendi, 1984), hatice_kucuk (Hatice, 17 yaşında),
// krupiye (Vahap, gazinonun krupiyesi; yalnızca bu bölümde). doktor 2. bölümden aynen alındı.
// MEKÂN (yapıldı): gazino_ust — Tarabya'da bir gazinonun üst katı, 1984: yeşil çuhalı tek masa, üç sandalye,
//   tavandan sarkan tek lamba, sigara dumanı, Boğaz'a bakan pencere — g1, g1b, g2, g3, g4, g5, g5b, g6, g7, g8; koridor/lavabo/telefon g4a, merdiven dibi
//   ve mutfak kapısı g7b (şimdilik hepsi 'gazino').
// MEKÂN (yapıldı): gazino_bahce — aynı gazinonun denize inen arka bahçesi, gece: çakıllı basamaklar, bir bank,
//   sahil duvarı, duvara bağlı küçük bir motor — b1, b2, b3 (şimdilik 'bahce' + 'gece' ruh hâli).
//
// Önceki bölümlerden okunan bayraklar: anahtar, kagit_sende / kagit_haticede / kagit_kul, duydu_sen / duydu_hatice /
// duydu_kenan, nevzat_red / nevzat_oyala / nevzat_sordu, demir_kapi, acik, selim.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   basucunda / kenan_cagrildi / selim_arandi   defteri kiminle okudun (Kenan hastaneye döndü mü, Selim'le konuştun mu)
//   gercegi_soyledi / yalan_soyledi             Cevdet o akşam Müzeyyen'e doğruyu mu söyledi
//   anahtar_verdi / anahtar_cepte               pirinç anahtar Hatice'ye o akşam mı verildi, masaya mı gitti
//   anahtar_masada                              Cevdet anahtarı masaya koydu; anahtarın başındaki çapayı Nevzat gördü
//   hile_gordu / hile_sustu / nevzat_izledi      hile karşısında ne yaptı
//   sayfa_cepte / sayfa_yerinde                 "M. bilmemeli" sayfası oyuncunun cüzdanında mı, defterde mi
//   gurur / nevzat_sartini_sordu               Nevzat'ın "bir daha oturmayın" teklifine cevap
//   senet_cizdi / senet_bos                     senedin ikinci nüshasındaki boşluk çizildi mi, boş mu kaldı
//   mendil_cepte / mendil_birakti               bahçedeki lavanta mendil Cevdet'in cebine mi girdi
//   rifat_soz / rifat_mektup / rifat_ret        Rıfat'ın teklifine cevap (mektup: dedenin mektupları bu sözden doğdu)
// Güven: dört ölçerin hepsi oynar (muzeyyen, hatice, kenan, selim).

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
  // GÖREVLER VE MİNİ OYUNLAR: g3soguk soğuk açılış (1984, yeşil çuha) -> c1 · g3kenan Kenan'la yazışma (sohbet)
  //   g3ara 1984'te üst kat odası, ara verilmişken (ara; gazino_ust plakası) · g3nev pencerede Nevzat'la (uzun konuşma)
  //   g6 süreli karar (varsayılan: bakma, imzala). Yeni bayraklar (sonraki bölümler kullanmaz): g3_iskele / g3_sandalye / g3_sus
  start: 'g3soguk',
  onceki: [
    ['Babaannen yoğun bakımda bir dakika gözlerini açtı: “Sofra kuruldu mu?”'],
    ['Tapuyu da mektubu da sen tuttun. Kenan’ın bileğini yakaladın.', 'kagit_sende'],
    ['Kâğıtları Hatice’ye uzattın: “Karar senin.”', 'kagit_haticede'],
    ['Mektubu yaktın, tapuyu sakladın. Sır gitsin, ev kalsın dedin.', 'kagit_kul'],
    ['Nevzat Arslan hastanede bir kâğıt uzattı. İkiye yırttın.', 'nevzat_red'],
    ['Nevzat Arslan hastaneye geldi. 1984’ü ona sen sordun.', 'nevzat_sordu'],
    ['Sabaha karşı Hatice’nin anahtarını boynuna geçirdin.', 'anahtar']],
  gorevler: [
    { id: 'y3_masa', ad: 'Masadaki el', alt: 'Dedenin defteri seni 1984’e götürüyor. O gece masada kim kimi oynattı?',
      adimlar: [{ id: 'kenan', ad: 'Kenan’a defteri anlat' }, { id: 'oda', ad: 'Üst kattaki odayı kolaçan et' }, { id: 'hile', ad: 'Masadaki tuhaflığı fark et' },
        { id: 'sandalye', ad: 'Üçüncü sandalyeyi sor' }, { id: 'senet', ad: 'Senedin boşluğunu çiz' }], gerek: 3,
      odul: { guven: { hatice: +1 }, not: 'Hatice sana daha çok güveniyor · sezon ipucu: o masada üç sandalye vardı, iki oyuncu.' } }],
  nodes: {
    g3soguk: { set: 'gazino_ust', mood: 'gece', soguk: true, lines: [
      [N, '21 Eylül 1984. Yeşil bir çuha, tavandan sarkan tek bir lamba, mührü yeni koparılmış bir deste.'],
      [N, 'Uzun parmaklı bir krupiye kartları dağıtıyor. Başparmağı destenin köşesinde bir an fazla kalıyor.'],
      [N, 'Masanın etrafında üç sandalye. Biri boş. Biri bir dosta ayrılmış.'],
      [N, 'Bu masaya oturacak adam senin deden. Ama önce bir hastane koridorunda onun defterini açman gerekecek.']],
      next: 'c1' },

    // Mini oyun (sohbet): Kenan yazıyor.
    g3kenan: { set: 'hastane', mood: 'safak', lines: [
      [N, 'Defterin ilk sayfasını çevirmeden telefon titriyor. Kenan. Bu saatte uyanık olan tek kişi o değil demek.']],
      ipucu: 'Kenan yazarken de kısa konuşur. Ne kadar uzun cevap verirsen o kadar çok şey anlatır.',
      oyun: { tur: 'sohbet', kim: 'kenan', soru: 'Kenan yazıyor. Dedenin defterini duymuş.', akis: [
        ['kenan', 'hatice söyledi. defter sende'],
        ['kenan', 'geliyorum. kapıda bekle', 'kenan_cagrildi'],
        ['kenan', 'babaannem nasıl', '!kenan_cagrildi'],
        { secenek: [
          { t: 'Uyuyor. Ritmi düzeldi.', y: 1, cevap: [['kenan', 'tamam'], ['kenan', 'tamam tamam tamam']] },
          { t: 'Sen ne zamandan beri soruyorsun?', y: -1, cevap: [['kenan', 'hak ettim. biliyorum']] },
          { t: 'Bilmiyorum ağabey.', y: 0, cevap: [['kenan', 'kimse bilmiyor zaten']] }] },
        ['kenan', 'defterde 1984 var mı'],
        { secenek: [
          { t: 'Var. Tarabya. Bir kumar masası.', y: 1, cevap: [['kenan', 'dedem kumar oynamazdı ki'], ['kenan', 'yani biz öyle sanıyorduk']] },
          { t: 'Önce ben okuyacağım.', y: 0, cevap: [['kenan', 'tamam. ama bana da oku']] },
          { t: 'Senin işin ne 1984’le?', y: -1, cevap: [['kenan', 'ipotek benim işim. 1984 de onun işi olabilir']] }] },
        ['kenan', 'bi şey daha. çocukken mahzende saklanırdık ya'],
        ['kenan', 'sen hep on dokuzuncu basamakta yakalanırdın. ben hiç yakalanmadım. biliyor musun neden'],
        { secenek: [
          { t: 'Neden?', y: 1, cevap: [['kenan', 'hiç saklanmadım. hep yukarıda seni bekledim'], ['kenan', 'neyse. oku defteri']] },
          { t: 'Hile yapıyordun.', y: 0, cevap: [['kenan', 'hile değil strateji'], ['kenan', 'karahanlıların kanında var galiba']] }] }],
        sonucMetni: { iyi: 'Kenan bir fotoğraf atıyor: iki çocuk, bir mahzen merdiveni, flaşta parlayan gözler.', orta: 'Kenan “sonra konuşuruz” yazıyor. Sonra hiç gelmez bu evde.', kotu: 'Kenan çevrimdışı. Son mesajı okunmamış kalıyor.' } },
      choices: [
        { t: 'Kenan’a defteri anlattın.', to: 'y1', sonuc: 'iyi', adim: 'y3_masa.kenan' },
        { t: 'Kenan’la kısa yazıştın.', to: 'y1' }] },

    // Mini oyun (ara): 1984, ara verilmişken üst kattaki oda.
    g3ara: { set: 'gazino_ust', mood: 'gece', lines: [
      [N, 'Vahap yeni deste almaya aşağı iniyor. Nevzat pencereyi açmış, sırtı sana dönük, Boğaz’a bakıyor.'],
      [N, 'Oda bir dakikalığına senin. Yirmi yıllık kumarbaz gözün masadan önce odayı okur.']],
      ipucu: 'Masaya değil, masanın etrafına bak. Bu odada biri bu gece senden önce de bulunmuş.',
      oyun: { tur: 'ara', soru: 'Bir dakikan var. Bu odada masadan başka ne konuşuyor?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'perde', ad: 'Kadife perdenin dibi', t: 'Perdenin dibinde ince bir kadın eldiveni. Açık renk. Portmantodaki trençkotun teki gibi.' },
          { yer: 'masa', ad: 'Çuhanın kenarı', t: 'Vahap’ın oturduğu yerde çuhaya tırnakla açılmış ince bir çentik. Kart köşeleri tam buraya sürtünüyor.' },
          { yer: 'abajur', ad: 'Abajurun altı', t: 'Kül tablası dolmuş. Her kaybedişte bir sigara, hepsi yarısında söndürülmüş. Bu adam sigara içmiyor, sigara yakıyor.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Beykoz’un ışıkları. Bir vapur düdüğünü çalıyor. Seni çağırmıyor.' },
          { yer: 'sandalye', ad: 'Boş sandalye', bos: true, t: 'Üçüncü sandalye hâlâ boş, hâlâ masaya özenle yanaştırılmış. Bir sandalye bu kadar sabırlı olur mu?' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının desenleri kare kare. Kumarbazın halısı; her karesinde bir el kaybedilmiş.' }],
        sonucMetni: { tamam: 'Bir eldiven, bir çentik, yarım sigaralar. Bu oda bir oyun için hazırlanmış. Senin oyunun değil.', eksik: 'Merdivende Vahap’ın ayak sesleri. Masaya dönüyorsun, gözün hâlâ perdede.' } },
      choices: [
        { t: 'Odayı okudun.', to: 'g3nev', sonuc: 'tamam', adim: 'y3_masa.oda' },
        { t: 'Masaya döndün.', to: 'g3nev' }] },

    // Uzun, karşılıklı konuşma: pencerede Nevzat.
    g3nev: { set: 'gazino_ust', mood: 'gece', on: ['nevzat84'], tepki: [
      { satir: 3, secenekler: [{ t: '(gül)', y: 1, ifade: 'kahkaha', cevap: 'Gülün gülün. Sizin babanız gülmezdi.' }, { t: '(sigarayı reddet)', y: 0 }, { t: 'Simitçiye yalı yok.', y: -1, ifade: 'kizgin', cevap: 'Görürüz Cevdet Bey. Simitçiler sabırlıdır.' }] }],
      lines: [
      [N, 'Pencerenin önüne geçiyorsun. Nevzat bir sigara uzatıyor; almıyorsun. O da yakmıyor, parmaklarında çeviriyor.'],
      ['nevzat84', 'Güzel gece. Boğaz böyle gecelerde kimseye ait değildir. Ertesi sabah yine birinin olur.'],
      [N, '“Simitçi çocuk hâlâ iskeleye mi bakıyor?” diyorsun.'],
      ['nevzat84', 'Simitçi çocuk büyüdü. Artık simit almıyor, fırın alıyor.'],
      [N, '“Bu gece neden kaybediyorsun Nevzat?” diyorsun. “Sen kaybetmeyi sevmezsin.”'],
      ['nevzat84', 'Kim söyledi kaybettiğimi? Fişler gider gelir. Ben fişlere bakmam, insanlara bakarım.'],
      [N, '“Ne görüyorsun bana bakınca?”'],
      ['nevzat84', 'Kazandıkça korkan bir adam. İyi kumarbazlar kazanırken korkar. Siz iyi bir kumarbazsınız Cevdet Bey. Ne yazık.'],
      [N, 'Aşağıda orkestra susuyor. Bir kadın kahkahası, bir kadeh şıngırtısı, sonra yine tango.'],
      ['nevzat84', 'Bazı geceler insanı kendi eli kazandırmaz. Başka bir el kazandırır. Hiç düşündünüz mü?'],
      [N, '“Hangi el?” diyorsun. Sesin istediğinden yüksek çıkıyor.'],
      ['nevzat84', 'Bilmem. Ben yalnızca masaya otururum. Masayı başkaları kurar.'],
      [N, 'Nevzat sigarayı pencereden atıyor, yakmadan. Sigara karanlıkta düşüyor, Boğaz’a kadar gidemiyor. Sana dönüyor.']],
      ipucu: 'Nevzat soruya soruyla cevap verir. Ama sorduğun şey ona bir şey söyler.',
      choices: [
        { t: '“O iskeleye bir gün gelirsen, ben seni kovmam. Simit alırım.”', to: 'g3nev2', set: 'g3_iskele' },
        { t: '“Üçüncü sandalye kimin Nevzat?”', to: 'g3nev2', set: 'g3_sandalye', adim: 'y3_masa.sandalye' },
        { t: 'Bir şey deme. Masaya dön.', to: 'g3nev2', set: 'g3_sus' }] },

    g3nev2: { set: 'gazino_ust', mood: 'gece', on: ['nevzat84'], lines: [
      ['nevzat84', 'Simit mi? Siz benden simit mi alacaksınız? Bu gecenin en güzel blöfü bu oldu Cevdet Bey.', 'g3_iskele'],
      [N, 'Nevzat gülüyor. Bu sefer gerçekten. Sonra gülmeyi bırakıyor; sanki gülmek ona bir şeyi hatırlatmış.', 'g3_iskele'],
      ['nevzat84', 'Bir dostun. Sözünü tutan birinin. Ya kendisi gelir ya bir şey gönderir. Bu gece bir şey gönderdi.', 'g3_sandalye'],
      [N, 'Eli göğüs cebine gidiyor, orada bir kâğıdı yokluyor, bırakıyor. Ne gönderildiğini sormana fırsat vermiyor.', 'g3_sandalye'],
      [N, 'Masaya dönüyorsun. Nevzat pencerede bir süre daha kalıyor; arkasından bakınca omuzları kırk yaşından yaşlı.', 'g3_sus'],
      [N, 'Merdivende Vahap’ın ayak sesleri. Elinde mühürlü yeni bir deste. Oyun yeniden başlıyor.']],
      next: 'g4' },
    // ---------- Bugün: hastane sabahı ----------
    c1: { set: 'hastane', bolum: 'Bölüm 3 · Dedenin Defteri', mood: 'safak', on: ['doktor'], lines: [
      [N, 'Doktorun ilk kelimesi koridorda asılı kalıyor: “Maalesef.” Nefesini tuttuğunu fark etmiyorsun bile.'],
      ['doktor', 'Maalesef sabaha karşı bir kriz daha geçirdi. Atlattı. Ama onu bir süre uyutmamız gerekiyor. Kalbi dinlenmeli.'],
      ['doktor', 'Kaç gün sürer, bilmiyorum. Konuşamaz. Duyar mı, onu da bilmiyorum. Ben her hastama duyuyormuş gibi konuşurum. Siz de öyle yapın.'],
      [N, 'Başını sallıyorsun. Doktor bir şey daha diyecek gibi duruyor, demiyor, gidiyor.'],
      [N, 'Telefonundaki icra mesajı hâlâ açık: tahliyeye dokuz gün. Ekranı kapatıyorsun. Bir şey değişmiyor tabii.'],
      [N, 'Koridora sabah giriyor. Çay arabası tıkırdıyor, bir hasta yakını bankta ağzı açık uyuyor. Hayat senin gecenden habersiz.'],
      [N, 'Dün bu saatte sofradaydınız: gümüş çatallar, kristal bardaklar, “bu gece açıklayacağım”. On iki saat. Bir ev on iki saatte bu kadar uzağa gidebiliyormuş.'],
      [N, 'Bir hemşire şeffaf bir torba getiriyor: babaannenin terlikleri, gözlüğü, yüzüğü ve köşesi aşınmış, kahverengi deri bir defter.'],
      ['doktor', 'Bir dakika. Bu da sizin. Ambulansa binerken bu defteri göğsüne bastırıyormuş. Görevliler parmaklarını tek tek açarak almışlar.'],
      [N, 'Defterin kapağında tek bir sayı: 1984. Altında dedenin eğri imzası. Kapağın arasına bir kâğıt iliştirilmiş.'],
      [N, 'Dedeni hatırlamıyorsun, öldüğünde çok küçüktün. Salondaki portreden bilirsin sadece. Ne düşündüğünü hiç merak etmedin. Şimdi elinde.'],
      [N, 'Kâğıtta babaannenin el yazısı; harfler titrek, satırlar yamuk. Dün akşam, merdivenden inmeden yazmış olmalı.'],
      [N, '“{ad}, {evlat}. Bunu sana ben okumalıydım. Okuyamazsam sen oku. Sonra beni affet. Ya da etme. İkisini de hak ediyorum.”'],
      [N, 'Hatice’nin pirinç anahtarı göğsünde, zincir ağırlaşıyor. Bütün gece hiç ısınmamış.', 'anahtar'],
      [N, 'Hatice’nin sandalyesinde pirinç anahtar hâlâ duruyor. Kimse dokunmamış, temizlikçi bile etrafından silmiş.', '!anahtar'],
      [N, 'Ceketinin iç cebinde asıl tapu ve dedenin mektubu. Sabahtan beri elin iki kere oraya gitti; yerindeler.', 'kagit_sende'],
      [N, 'Tapu ceketinin iç cebinde. Mektuptan geriye parmak uçlarındaki is kaldı. Yıkadın, çıkmadı.', 'kagit_kul'],
      [N, 'Tapu da mektup da Hatice’yle gitti. Şu an elindeki tek kâğıt bu defter.', 'kagit_haticede'],
      [N, 'Hatice’nin notundaki son satır: “Hanımım yolda bana her şeyi söyledi.” Her şey ne? Bu defterde mi yazıyor?', 'duydu_hatice'],
      [N, 'Ambulansta tuttuğun o kâğıt gibi hafif el hâlâ avucunda gibi. Babaannen aynı cümleyi üç kere söyledi; üçüncüde sesi çocuk sesine döndü.', 'duydu_sen'],
      [N, 'Selim’in lafı aklında: “Babam kırk yıldır bu ailenin en zayıf gecesini bekliyor.” O gece geldi geçti. Şimdi ne bekliyor?', 'selim'],
      [N, 'Sofrada Selim’e neden gittiğini sormuştun, cevabı bir kumar masasıydı. Şimdi o masanın dibine sen iniyorsun.', 'yuzles'],
      [N, 'Kenan’ın ceketi sandalyede, telefonu kapalı. Hatice “babasının evine” gitti. Peki Kenan nereye gitti?']],
      ipucu: 'Defteri kiminle okursan, geçmişten döndüğünde yanında o olacak. Yalnız okumak da bir seçimdir.',
      choices: [
        { t: 'Yoğun bakıma gir, defteri babaannenin başucunda aç.', to: 'c2', set: 'basucunda', guven: { muzeyyen: +1 }, toast: 'Babaannenin parmakları bir kere kıpırdadı.' },
        { t: 'Kenan’a yaz: “Dedemin defteri bende. Gel, birlikte okuyalım.”', to: 'c2', set: 'kenan_cagrildi', guven: { kenan: +1 }, toast: 'Mesaj gitti. Henüz okunmadı.' },
        { t: 'Selim’i ara: “Baban o geceyi nasıl anlatıyor?”', to: 'c2', if: 'selim', set: 'selim_arandi', guven: { selim: +1 }, toast: 'Selim ilk çalışta açtı.' }] },

    c2: { set: 'hastane', mood: 'hastane', on: [], lines: [
      [N, 'Yoğun bakımda makinelerden başka ses yok; babaannenin yüzü yastığın içinde küçücük. Bir sandalye çekip defteri dizinde açıyorsun.', 'basucunda'],
      [N, 'Koridordaki plastik sandalyeye oturuyorsun. Mesajın tek tik. Telefonu ters çevirip defteri açıyorsun.', 'kenan_cagrildi'],
      [N, 'Selim’in sesi uykulu ama hemen toparlanıyor. “Babam o geceyi hiç anlatmaz. Sen oku. Ben hattayım. Kapatma.”', 'selim_arandi'],
      [N, 'Hatice’nin mahzendeki sesi kulağında: “{Kh}, benim elim titriyor. Sen çevir.” Şimdi de senin elin titriyor ve kapağı çeviriyorsun.'],
      [N, 'Kapağın iç yüzüne pirinçten küçük bir çapa gömülmüş. Mahzendeki demir kapının çapasının aynısı.', 'demir_kapi'],
      [N, 'Sayfaların arasından kuru bir lavanta dalı kucağına düşüyor. Nevzat’ın sesi kulağında: “O lavanta kokulu kâğıdı ben Karahanlı Yalısı’nda çok gördüm.”', 'nevzat_sordu'],
      [N, 'Nevzat’ın kâğıdı hâlâ çantanda. Ne imzaladın ne attın. Neden atmadın? Sorma; cevabı sevmeyeceksin.', 'nevzat_oyala'],
      [N, 'Nevzat’ın kâğıdını yırttığın elin hâlâ mürekkep lekeli ve o gülümseme gözünün önünden gitmiyor; kızmasından çok daha kötüydü.', 'nevzat_red'],
      ['cevdet', 'Bu defteri kimse okumasın diye yazıyorum. Unutmayayım diye yazıyorum. İkisi birden olmaz, biliyorum.'],
      ['cevdet', '19 Eylül. Kumkapı’dan yine adam geldi. Bahçe kapısında bekledi. Rıfat onu yolladı. Rıfat bir şey sormadı. Rıfat hiç sormaz; ben de bu yüzden ona hiçbir şey anlatmak zorunda kalmam.'],
      [N, 'Sayfanın kenarında bir kahve halkası. Dedenin el yazısı burada sıklaşıyor, harfler birbirine yaslanıyor.'],
      ['cevdet', '20 Eylül. Nevzat Arslan’dan haber. Yarın gece, Tarabya. Tek masa, iki oyuncu. Kim ayarladı, bilmiyorum. Sormadım. Masa kurulmuşsa oturulur.'],
      ['cevdet', '21 Eylül 1984. Bu gece masaya oturacağım. Bu sefer son. Her sefer son.'],
      [N, 'Dedenin yazısı sıkışık ve sağa yatık; satırlar sayfanın sonuna doğru hızlanıyor, kelimeler birbirine değiyor.'],
      [N, 'Bu yazıyı tanıyorsun; cebindeki mektuptaki yazının aynısı. Ama orada harfler sakin ve yavaş, burada koşuyorlar.', 'kagit_sende'],
      [N, 'Bu yazıyı tanıyorsun; mumun alevinde kıvrılıp kararan mektubun yazısı. O harfleri sen yaktın, bunlar hâlâ duruyor.', 'kagit_kul'],
      [N, 'İlk sayfalar sıradan: hava durumu, vapur tarifesi, bahçeye dikilen manolya, üstü çizilip büyütülen borç rakamları. Sonra boş bir sayfa. Sonra o gece.'],
      [N, 'Okudukça koridorun sesi çekiliyor; hemşire bankosu, floresan, otomatik kapı birbiri ardına siliniyor.'],
      [N, 'Artık torun değilsin. Kırk iki yıl önce, bir eylül akşamı, kırk beş yaşındaki Cevdet Karahanlı’sın, yani deden. Kasanın önündesin, parmakların çarkta.']],
      next: 'g3kenan' },

    // ---------- 1984: yalı ----------
    y1: { set: 'yali', bolum: 'Eylül 1984 · Karahanlı Yalısı · Akşam', mood: 'gece', on: [], lines: [
      [N, 'Çalışma odası, saat dokuzu çeyrek geçiyor. Boğaz’dan bir şilep geçerken pencerelerin camları ince ince titriyor.'],
      [N, 'Masada babandan kalan yeşil abajur, altında ajandan. Bugünün sayfasına tek kelime yazdın: Tarabya. Sonra ajandayı çekmeceye kilitledin.'],
      [N, 'Önceki sayfalar rakam ve kısaltma dolu. Kimse çözemesin diye kendine bir dil uydurdun; bazen sen de çözemiyorsun. Güvenlik açısından başarı sayılır.'],
      [N, 'Kasanın şifresini parmakların biliyor: sağa üç, sola bir, sağa yedi. Kapak tok bir sesle açılıyor.'],
      [N, 'İçeride mücevher kutuları, faturalar ve yukarıda uyuyan on yaşındaki oğlunun nüfus kâğıdı var. En altta da kurdeleyle bağlı tapu.'],
      [N, 'Kurdeleyi çözüyorsun ve kâğıt beklediğinden hafif çıkıyor; dedenden babana, babandan sana geçmiş bir ev, dört kat kâğıt.'],
      [N, 'Baban bu odada, pencerenin önündeki koltukta öldü; son sözü “eve iyi bak” oldu. Yirmi beş yaşındaydın. Bir hafta sonra ilk kez masaya oturdun ve kazandın. O karıncalanma hâlâ parmaklarında.'],
      [N, 'Sonra yirmi yıl: kazandığın geceler, kaybettiğin geceler; satılan bir köşk, bir arsa, annenden kalan küpeler. Her seferinde “son” dedin.'],
      [N, 'Bu ev hiç masaya çıkmadı, bu evin kâğıdına hiç dokunmadın. Bu gece dokunuyorsun.'],
      [N, 'Neden bu gece? Nevzat’ın davetinde tek şart vardı: “Büyük oynayacağız.” Büyük oynamak için büyük bir şey lazım. Bu evden geriye büyük bir şeyin kalmadı. Bir tek ev.'],
      [N, 'Tapuyu ceketinin iç cebine koyuyorsun ve cebin hafifçe şişiyor. Aynaya bakıyorsun, belli olmuyor; bir daha bakıyorsun.'],
      [N, 'Borçların artık bir deftere sığmıyor: Kumkapı’daki tefeci, Beyoğlu’ndaki kulüp ve biri artık selam bile vermeyen iki eski arkadaş.'],
      [N, 'Bu gece kazanırsan hepsi kapanır. Kazanmazsan...'],
      [N, 'Cümlenin sonunu düşünmüyorsun; yirmi yıldır düşünmüyorsun ve bu konuda gerçekten çok iyisin.'],
      [N, 'Kasanın kapağını itiyorsun. Tam kapanırken koridordan bir ses geliyor; terlik değil, topuklu ayakkabı. Kapının kolu aşağı iniyor.']],
      next: 'y2' },

    y2: { set: 'yali', mood: 'gece', on: ['muzeyyen84'], lines: [
      [N, 'Kapıda Müzeyyen duruyor; üstünde dışarı çıkacakmış gibi lacivert bir döpiyes, saçları topuz ve elinde kapağı açık dolma kalemi.'],
      ['muzeyyen84', 'Sana kahve getirecektim. Sonra vazgeçtim. Akşam akşam kahve içen adam sabaha kadar uyumaz.'],
      [N, 'Kalemin ucundan halıya bir damla mürekkep düşüyor. Fark etmiyor, ya da fark etmemiş gibi yapıyor.'],
      [N, 'Odaya Müzeyyen’in mektup kâğıtlarının lavanta kokusu yayılıyor. Yazı masasının çekmecesinde deste deste durur; kime yazdığını hiç sormadın.'],
      ['muzeyyen84', 'Ben bu gece Kandilli’ye, ablamlara gidiyorum. Ablam yine hasta. Oğlan uyudu. Hatice’ye söyledim, sabah kahvaltısını o verecek.'],
      [N, '“Ablan geçen hafta da hastaydı” diyorsun. “Ablam hep hasta Cevdet” diyor. “Sen hep meşgulsün. Herkes bir şey.”'],
      [N, 'Kapının pervazına yaslanıyor ve gözleri odayı dolaşıyor: masa, kilitli çekmece, sen. Sonra kasada duruyor.'],
      ['muzeyyen84', 'Kasayı açmışsın Cevdet.'],
      [N, 'Kasanın kapağı kapalı, ama çark sıfırda değil. Sen onu her zaman sıfırda bırakırsın; yirmi yıllık evlilikte bunu öğrenmiş.'],
      ['muzeyyen84', 'Ne aldın?']],
      ipucu: 'Ne söylersen söyle, o gece yine olacak. Ama babaannenin o akşam neyi bildiğini senin cevabından öğreneceksin.',
      choices: [
        { t: 'Doğruyu söyle: “Tapuyu. Bu gece masaya oturuyorum.”', to: 'y3', set: 'gercegi_soyledi', guven: { muzeyyen: -1 }, toast: 'Müzeyyen seni durdurmadı. Bunu bir kenara yazıyorsun.' },
        { t: 'Yalan söyle: “Bankaya götüreceğim. Sabah imza var.”', to: 'y3', set: 'yalan_soyledi', guven: { muzeyyen: +1 }, toast: 'Babaannene kırk iki yıl önce yalan söylendi. Artık biliyorsun.' }] },

    y3: { set: 'yali', mood: 'gece', on: ['muzeyyen84'], lines: [
      ['muzeyyen84', 'Masaya.', 'gercegi_soyledi'],
      [N, 'Bir şey daha söylemesini, bağırmasını, ağlamasını, geçen seferki gibi vazoyu duvara atmasını bekliyorsun. Bu sefer hiçbirini yapmıyor.', 'gercegi_soyledi'],
      ['muzeyyen84', 'O hâlde gel, kravatını düzelteyim. Karahanlı Yalısı’nı masaya koyacak adam eğri kravatla oturmasın.', 'gercegi_soyledi'],
      [N, 'Kravatını düzeltiyor; parmakları soğuk. Düğümü bir kere sıkıp gevşetiyor ve gözleriniz buluşmuyor.', 'gercegi_soyledi'],
      ['muzeyyen84', 'Bankaya.', 'yalan_soyledi'],
      [N, 'Kalemin kapağını kapatıyor, tık, ve gözlerini senden ayırmıyor.', 'yalan_soyledi'],
      ['muzeyyen84', 'Banka Tarabya’da şube mi açtı Cevdet? Gazinonun üst katında?', 'yalan_soyledi'],
      [N, 'Tarabya’yı ona söylemedin, kimseye söylemedin. Adresi dün akşam Nevzat’ın adamı kulağına fısıldadı ve ajanda kilitli çekmecede.', 'yalan_soyledi'],
      [N, 'Bir adım yaklaşıp soğuk parmaklarıyla kravatını düzeltiyor. Sana kızgın değil ve bu, kızgın olmasından çok daha kötü.', 'yalan_soyledi'],
      ['muzeyyen84', 'Git. Ama bu gece son olsun. Bana söz verme; sözlerinden yoruldum. Kendine ver.'],
      [N, 'Bunu daha önce birkaç kere söyledi. Ama bu akşam sesi başka; bir şey isteyen birinin değil, bir şeyi çoktan ayarlamış birinin sesi.'],
      [N, 'Kapıya yürüyüp eşikte duruyor, bir şey söyleyecek gibi. Bileğindeki saate bakıyor: dokuz buçuk.'],
      ['muzeyyen84', 'Geç kalma.'],
      [N, 'Bu iki kelimeyi yirmi yılda kaç kere duydun? Hep kapı kapanırken, hep sırtı dönükken söylenirdi; bu akşam yüzüne bakarak söylüyor.'],
      [N, 'Koridorda topuk sesleri uzaklaşıyor. Geç kalma; eve dönmeye mi, masaya gitmeye mi? Sormak için kapıya çıkıyorsun ama koridor boş.'],
      [N, 'Yazı masasının üstünde bir deste lavanta kokulu kâğıt duruyor ve en üsttekinin kenarı yırtılmış; bir sayfa eksik.'],
      [N, 'Bir önceki sayfanın izlerini lambaya tutuyorsun. Okunmuyor; sadece büyük harfle başlayan kısa bir kelimenin şekli. Bir isim belki.'],
      [N, 'Kâğıdı yerine bırakıyorsun. Bu gece başkasının mektubuyla uğraşacak vaktin yok.'],
      [N, 'Merdivenlerden iniyorsun. Mutfağın kapısı aralık, içeriden ışık sızıyor ve kapının önünde elinde senin paltonu tutan biri bekliyor.']],
      next: 'y4' },

    y4: { set: 'yali', mood: 'gece', on: ['hatice_kucuk'], lines: [
      [N, 'Hatice: on yedi yaşında, bahçıvan Rıfat’ın evinde büyüyen, iki yıldır yalının mutfağında çalışan kız. Saçı örgülü, önlüğü unlu.'],
      ['hatice_kucuk', 'Beyim, paltonuz. Hanımım “gece serin olur, Bey paltosuz çıkmasın” dedi.'],
      [N, 'Paltoyu alırken parmakların onunkine değiyor ve elini fazla hızlı çekiyorsun. Hatice bunu fark edip kızarıyor, başını eğiyor.'],
      [N, 'Kaşları senin kaşların ve bunu senden başka kimse görmüyor. Rıfat görüyor; Rıfat her şeyi görür ve hiçbir şey söylemez.'],
      [N, 'On sekiz yıl önce Rıfat’ın kızı bu mutfakta çalışıyordu. Sonra hastalandı, geriye bir bebek kaldı. Sen o gün sustun. O günden beri susuyorsun.'],
      [N, 'Mutfaktan sabahın hamurunun taze ekmek kokusu geliyor. Masada üstü bezle örtülü bir tabak var: senin için ayrılmış, yemediğin akşam yemeği.'],
      ['hatice_kucuk', 'Yemediniz Beyim. Isıtayım mı? Hanımım da yemedi. Bu evde bu akşam kimse yemek yemedi.'],
      [N, '“Sonra” diyorsun ve Hatice itiraz etmeden tabağı geri itiyor. Bu evde kimse sana itiraz etmez; belki de bu yüzden buradasın.'],
      ['hatice_kucuk', 'Babam bu gece kayıkla Sarıyer’e balığa çıkacakmış. Size söylememi istedi. Neden size söylüyorum, onu da bilmiyorum. Söyle dedi, söylüyorum.'],
      [N, 'Elin yeleğinin cebine, başında çapa biçiminde bir kabartma olan küçük pirinç anahtara gidiyor. Babandan kalan, mahzendeki sandığın anahtarı.'],
      [N, 'Yıllardır kimseye vermedin ama bu akşam, nedenini bilmeden, avucunda tartıyorsun. Hatice yüzüne bakıyor.'],
      ['hatice_kucuk', 'Beyim? İyi misiniz?']],
      ipucu: 'Anahtarı bu gece verirsen masaya onsuz oturursun. Vermezsen masada biri onu görecek.',
      choices: [
        { t: 'Anahtarı avucuna bırak: “Sakla. Neyi açtığını sorma. Günü gelince anlarsın.”', to: 'y5', set: 'anahtar_verdi', guven: { hatice: +1 }, toast: 'Hatice anahtarı hiç sormadan önlüğünün cebine koydu.' },
        { t: 'Anahtarı cebinde tut: “İyiyim kızım. Yat sen. Geç oldu.”', to: 'y5', set: 'anahtar_cepte', toast: 'Anahtar cebinde, tapunun yanında.' }] },

    y5: { set: 'yali', mood: 'gece', on: ['hatice_kucuk'], lines: [
      [N, 'Hatice önce avucundaki anahtara, sonra sana bakıyor. Bir şey soracak, sormuyor. Anahtarı önlüğünün cebine koyup elini üstüne bastırıyor.', 'anahtar_verdi'],
      ['hatice_kucuk', 'Saklarım Beyim. Kimseye göstermem. Babama bile.', 'anahtar_verdi'],
      [N, 'Anahtar avucunda kalıyor; Hatice’nin gözü bir an takılıp kaçıyor. “İyi geceler Beyim.” Mutfak kapısını yavaşça çekiyor.', 'anahtar_cepte'],
      [N, 'Anahtarı yeleğinin cebine geri koyup paltonun düğmelerini ilikliyorsun ve ön kapıya yürürken yarı yolda duruyorsun.', 'anahtar_cepte'],
      [N, 'Merdivenden yeniden yukarı çıkıyorsun. Oğlunun odasının kapısı aralık ve yatağın ucundan bir ayak sarkıyor; battaniyeyi yine tekmelemiş, hep tekmeler.'],
      [N, 'Battaniyeyi örtüyorsun. Oğlun uykusunda “Baba, yarın vapura...” diye mırıldanıyor. Yarın onu vapura götürecektin. Unutmuştun.'],
      [N, 'Salondan geçerken Müzeyyen’in düğün hediyesi piyanonun kapağına dokunuyorsun; her sabah silindiği için toz tutmamış.'],
      [N, 'Manolyanın altından, kulübenin önünden geçiyorsun. Rıfat’ın penceresi karanlık; iskelede motoru yok, halatı suda sallanıyor.'],
      [N, 'Rıfat balığa erken çıkmış, bu saatte, bulutlu bir gecede. Oysa Rıfat bulutlu gecede balığa çıkmaz.'],
      [N, 'Eğilip halatın ucunu tutuyorsun; ıslak değil ve düğüm yeni çözülmüş. Rıfat on dakika önce, sen kasanın önündeyken buradaymış.'],
      [N, 'Kapıda taksi bekliyor. Yeniköy’den Tarabya’ya on dakika; sahil yolu boş, sağda su, solda karanlık yalılar.'],
      [N, 'Şoför aynadan bakıyor: “Gazinoya mı Beyim? Bu saatte?” Cevap yok; elin iç cebinde, tapunun kenarında.']],
      next: 'g1' },

    // ---------- 1984: gazino ----------
    g1: { set: 'gazino_ust', bolum: 'Tarabya · Gazinonun üst katı · 23.00', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Aşağıda orkestra bir tango çalıyor; masalarda rakı, sahnede tüllü bir şarkıcı. Kimse sana bakmıyor, çünkü bakmamak için para alıyorlar.'],
      [N, 'Merdivenin başındaki iri adam kapıyı açıp kenara çekiliyor. Üst kat sigara dumanından, kolonyadan ve sessizlikten ibaret.'],
      [N, 'Odanın ortasında yeşil çuhalı bir masa ve tavandan sarkan tek bir lamba var. Pencereden Boğaz’ın öbür yakasında Beykoz’un ışıkları görünüyor.'],
      [N, 'Duvarda solmuş bir İstanbul haritası, köşede portmanto. İki palto asılı: bir erkek paltosu, bir de açık renkli, ince bir kadın trençkotu. Bakmadan geçiyorsun. Bakmadığını sonra hatırlayacaksın.'],
      [N, 'Masanın etrafında üç sandalye var.'],
      [N, 'Birinde Nevzat Arslan oturuyor; kırk yaşında, bıyıkları özenle kesilmiş, gömleğinin kolları kıvrık ve önündeki kül tablasında tek bir izmarit var.'],
      ['nevzat84', 'Cevdet Bey. Geldiniz. Bahse girerdim, ama kimse benimle girmedi.'],
      [N, 'Ayağa kalkıp elini uzatıyor; eli kuru, sıcak, sıkışı kısa. Bu eli Beyoğlu’nda birkaç kere sıktın; hep birinin bir şey kaybettiği gecelerin sonunda.'],
      [N, 'Masanın başında zayıf, uzun parmaklı, kel kafası lambada parlayan bir krupiye. Yeni destelerin mührünü senin önünde koparıyor.'],
      ['krupiye', 'Vahap, Beyim. Hizmetinizdeyim. Desteler yeni. Mühürleri sizin gözünüzün önünde.'],
      [N, 'Üçüncü sandalye boş; arkasına ceket asılmamış, önünde ne fiş ne kadeh var. Ama biri oturacakmış gibi masaya özenle yanaştırılmış.'],
      ['nevzat84', 'O sandalye bir dostum için. Belki gelir, belki gelmez. Gelmezse sandalyeye bakarız. O da bir şeydir.'],
      ['nevzat84', 'Müzeyyen Hanım bu gece Kandilli’deymiş, öyle duydum. Ablası yine rahatsızmış. Selamımı söyleyin.', 'gercegi_soyledi'],
      [N, 'Kandilli’yi sana bir buçuk saat önce Müzeyyen söyledi. Nevzat bunu nereden duydu?', 'gercegi_soyledi'],
      ['nevzat84', 'Müzeyyen Hanım bu gece nerede sanıyor sizi? Söylemeyin. Kadınlar her şeyi bilir Cevdet Bey. Hem de bizden önce.', 'yalan_soyledi'],
      [N, 'Paltonu çıkarırken pirinç anahtar cebinden kayıp çuhanın üstüne düşüyor ve Nevzat’ın gözü bir saniye anahtarda kalıyor.', 'anahtar_cepte'],
      ['nevzat84', 'Güzel anahtar. Başında çapa var. Denizci bir dedeniz mi vardı? Neyi açar?', 'anahtar_cepte'],
      [N, '“Hiçbir şeyi” deyip anahtarı cebine geri koyuyorsun. Nevzat bir şey demeden gülümsüyor.', 'anahtar_cepte'],
      [N, 'Elin yeleğin cebine gidiyor; boş. Bir dakika sonra yine; yine boş. Anahtar Hatice’de. Elini masaya koyuyorsun.', 'anahtar_verdi'],
      [N, 'Oturuyorsun ve Vahap ilk kartları dağıtıyor; kâğıt çuhanın üstünde ses çıkarmadan kayıyor.'],
      ['nevzat84', 'Küçük mü başlayalım, yoksa ikimiz de vakit kaybetmeyi sevmiyor muyuz?']],
      next: 'g1b' },

    g1b: { set: 'gazino_ust', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Küçük başlamayı seçiyorsun ve Nevzat doğru cevabı vermişsin gibi başıyla onaylıyor.'],
      [N, 'İlk eller yavaş geçiyor ve fişler bir sana, bir ona gidiyor. Kumarbazlar genelde konuşmaz, ama Nevzat oynarken konuşuyor.'],
      ['nevzat84', 'Çocukken sizin iskelenize simit satmaya gelirdim, biliyor musunuz? On yaşındaydım. Rahmetli babanız beni bir kere kovmuştu. “Bu iskeleye her önüne gelen yanaşamaz” demişti.'],
      ['nevzat84', 'Haklıydı. O gün iskelenin ucunda durdum ve yalıya baktım. Pencerelerinizde avizeler yanıyordu. Salonda biri piyano çalıyordu.'],
      ['nevzat84', 'O piyano hâlâ salonda mı? Müzeyyen Hanım hâlâ çalıyor mu?'],
      [N, 'Elindeki kartlar kötü ve bırakıyorsun. Nevzat kendi kartlarını açmadan fişleri topluyor; neyle kazandığını göstermek zorunda değil, kurallar böyle.'],
      [N, 'Müzeyyen’in piyano çaldığını nereden biliyor? Kadın yıllardır misafir önünde çalmıyor; yalnızca sabahları, ev uyurken.'],
      [N, '“Çalıyor” diyorsun ve bir el kaybediyorsun; önemli değil, küçük bir el.'],
      ['nevzat84', 'Ben o gün kendime söz verdim Cevdet Bey. Bir gün o iskeleye kimse beni kovamayacak. Otel aldım, ikinci oteli aldım. Kimse kovamıyor artık. Ama iskele hâlâ sizin.'],
      [N, 'Kartlarını bırakıp gülümsüyor, ama gülümsemesi gözlerine çıkmıyor.'],
      ['nevzat84', 'Korkmayın. Ben o çocuğu çoktan unuttum. Siz hatırlayın diye anlattım. Oynayalım.'],
      ['krupiye', 'Yeni el, Beyler. Bahisler?'],
      [N, 'Vahap desteyi karıştırırken kartlar ellerinde su gibi akıyor. Sen kartlara değil onun ellerine bakıyorsun; neden baktığını henüz bilmiyorsun.']],
      next: 'g2' },

    g2: { set: 'gazino_ust', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'On bir buçuk; bahisler büyüyor ve bir şey değişiyor. Bir eli, sonrakini de sen alıyorsun. Üçüncüde elinde çift papaz varken Nevzat çekiliyor.'],
      [N, 'Nevzat konuşmuyor; sigarası dudağında, fişlerini sayıyor. Kalkıp pencereyi aralıyor; Boğaz’dan giren rüzgâr lambanın zincirini sallıyor.'],
      [N, 'Gece yarısı geçiyor, senin fiş yığının büyüyor, Nevzat’ınki küçülüyor. Her kaybedişte Nevzat gülümsüyor ve yeni bir sigara yakıyor.'],
      [N, 'Aşağıda orkestra eski bir şarkıya geçiyor; biri eşlik ediyor, sonra susturuluyor.'],
      [N, 'Dördüncü elde Vahap’ın başparmağı destenin üstünde bir an fazla duruyor. Bir an. Sonra sana gelen kart tam istediğin kart.'],
      [N, 'Beşincide yine, altıncıda yine. Kartlar sana yıllardır gelmediği gibi, sırayla, kibarca, kapı çalarak geliyor.'],
      [N, 'Yedinci elde elinde hiçbir şey yokken blöf yapıyorsun. Nevzat yüzüne bakıp kartlarını bırakıyor; seninkileri açmanı bile istemeden fişleri itiyor.'],
      [N, 'Nevzat Arslan blöfe gelmez, bunu Beyoğlu’nda herkes bilir. Bu gece geliyor, hem de üst üste.'],
      [N, 'Kumarbaz şansına inanır, ama sen yirmi yıldır masadasın ve şans böyle gelmez. Şans kapı çalmaz; kapıyı kırar, sonra kaçar.'],
      ['nevzat84', 'Bu gece sizin gecenizmiş Cevdet Bey. Kader. Kadere itiraz edilmez.'],
      ['krupiye', 'Bir el daha, Beyler?'],
      [N, 'İkiniz de onaylıyorsunuz. Fişleri düzeltirken parmakların titriyor. Kazanırken titremez, kaybederken titrer. Ama bu gece kazanıyorsun ve titriyor.'],
      [N, 'Vahap desteyi toplamak için uzanıyor ve uzun parmakları yine aynı yerde, başparmağı yine destenin köşesinde.']],
      ipucu: 'Gördüğünü söylersen masadaki herkes bilir. Susarsan bu gece yalnız sen bilirsin. Bir de bakmadığın biri var.',
      choices: [
        { t: 'Eli masaya vur: “Desteyi değiştirin. Mühürlüsünü ben açacağım.”', to: 'g3', set: 'hile_gordu', adim: 'y3_masa.hile', toast: 'Vahap’ın elleri bir an havada kaldı.' },
        { t: 'Sus ve oyna. Kartlar senden yanaysa sana ne?', to: 'g3', set: 'hile_sustu', toast: 'Fiş yığının büyümeye devam etti.' },
        { t: 'Kartlara değil, Nevzat’a bak. Kaybeden adam neden gülümsüyor?', to: 'g3', set: 'nevzat_izledi', adim: 'y3_masa.hile', toast: 'Nevzat’ın gözleri bir kez daha üçüncü sandalyeye kaydı.' }] },

    g3: { set: 'gazino_ust', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Oda susuyor; aşağıdaki orkestra bile bir an susmuş gibi. Vahap Nevzat’a bakıyor, Nevzat omuz silkiyor.', 'hile_gordu'],
      ['nevzat84', 'Elbette. Yeni deste. Kendi elinizle açın. Kendi elinizle karın. Vahap yalnızca dağıtsın.', 'hile_gordu'],
      [N, 'Mühürü sen koparıyor, desteyi üç kere, sonra bir kere daha sen karıyorsun; Vahap yalnızca dağıtıyor. Kartlar yine sana geliyor.', 'hile_gordu'],
      [N, 'Vahap’ın parmakları bu sefer kıpırdamıyor bile, ama kartlar yine de sana geliyor. Hile destede değilse nerede?', 'hile_gordu'],
      [N, 'Nevzat gülümsüyor. “Şüpheci adamı severim. Şüpheci adam kazandığına da inanmaz. Siz inanıyor musunuz Cevdet Bey?”', 'hile_gordu'],
      [N, 'Susuyor, oynuyor, kazanıyorsun ve fiş yığının dirseğine kadar yükseliyor.', 'hile_sustu'],
      [N, 'Bir ara Vahap’la göz göze geliyorsunuz ve hafifçe başını eğiyor; selam verir gibi, ya da emri yerine getirdiğini bildirir gibi.', 'hile_sustu'],
      [N, 'Yirmi yıl önce ilk masanda da sana iyi kart veren böyle bir krupiye vardı. Sonra bir gece vermedi, bir köşk gitti. Hatırlıyorsun. Yine de elini fişlerden çekmiyorsun.', 'hile_sustu'],
      [N, 'Kartlarını bırakıp Nevzat’a bakıyorsun. O kendi kartlarına değil önce kapıya, sonra duvardaki saate, sonra üçüncü sandalyeye bakıyor.', 'nevzat_izledi'],
      [N, 'Kaybettiği her elde Nevzat’ın sağ eli göğüs cebine gidip katlı bir kâğıdı yokluyor, bırakıyor. Bir el daha, yine yokluyor.', 'nevzat_izledi'],
      [N, 'O kâğıdın kenarı cebinden bir an açık mor görünüyor; ya da sana öyle geliyor, çünkü lamba her şeyi sarıya boyuyor.', 'nevzat_izledi'],
      [N, 'Lavanta kokulu kâğıtlar da açık mordur. Bu düşünceyi bir sinek gibi kovuyorsun; İstanbul’da mor kâğıda yazan bin kişi var.', 'nevzat_izledi'],
      [N, 'Saat bire doğru önündeki fişler Kumkapı’daki borcu, kulübün borcunu, iki arkadaşınkini kapatıyor. İlk kez rakamlar senin lehine çıkıyor.'],
      [N, 'Garson Nevzat’ın önüne kahve, seninkine istemediğin bir konyak bırakıyor. Giderken Vahap’ın kulağına bir şey fısıldıyor; Vahap başını sallıyor.'],
      [N, 'Fiş yığınının ardında bir şeyi anlıyorsun ve elin soğuyor.'],
      [N, 'Bu masada hile var, ama hile Nevzat’ın lehine değil.'],
      [N, 'Hile senin lehine.'],
      [N, 'Biri bu gece seni kazandırıyor, sana yirmi yıldır gelmeyen kartları gönderiyor. Neden? Kim kazanan bir adamı masada tutmak ister?']],
      next: 'a1' },

    // ---------- Bugün: koridor ----------
    a1: { set: 'hastane', bolum: 'Bugün · Yoğun bakım', mood: 'hastane', on: ['kenan?kenan_cagrildi'], lines: [
      [N, 'Defterin sayfası burada bitiyor. Dedenin kalemi son kelimenin üstünden iki kere geçmiş ve kâğıdı yırtmış: “lehime.”'],
      ['cevdet', 'O gece kazanıyordum. Kazanıyordum ve bu yüzden kaybettim. Bunu o gece anlamadım. Anlamam yıllar sürdü.'],
      [N, 'Defteri dizinin üstüne kapatıyorsun. Bütün hayatın boyunca tek bir şey bildin: deden yalıyı kumarda, hırsından, kendi eliyle kaybetti.'],
      [N, 'Bunu sana kim anlattı? Kimse. Evde herkes biliyordu, kimse anlatmıyordu; yalının duvarlarına sinmiş bir bilgiydi. Selim de iskelede aynı hikâyeyi anlatmıştı: bir masa, bir kayıp.'],
      [N, 'Öyle değilmiş. Deden o masada kaybetmedi; ona kaybettirildi, hem de önce kazandırılarak.'],
      [N, 'Ambulanstaki ses yeniden kulağında: “Masayı ben kurdurdum. Nevzat söz vermişti.” Dün gece anlamamıştın; şimdi anlamaktan korkuyorsun.', 'duydu_sen'],
      [N, 'Kenan ambulanstan inince çok hızlı bir şekilde “bir şey demedi” demişti. Babaannen ona ne söyledi; bu defterdeki şeyi mi?', 'duydu_kenan'],
      [N, 'Nevzat’ın anlattığı mektup aklında: “Kazan ki bir daha oynamasın.” Nevzat’a kazanmasını söylemişler; peki dedeni kim kazandırıyordu?', 'nevzat_sordu'],
      [N, '“Lehime” kelimesini okuduğun an monitördeki yeşil çizgi bir an sıklaşıp yatışıyor. Bir hemşire bakıp bir şey yazıyor, çıkıyor.', 'basucunda'],
      [N, 'Soğuk parmaklarını tutup “Duyuyor musun?” diye fısıldıyorsun. Cevap yok, yalnızca monitörün düzenli sesi: bip, bip, bip.', 'basucunda'],
      [N, 'Koridorun ucunda dünkü gömleğiyle, tıraşsız Kenan beliriyor; elindeki iki simitten birini sana uzatıyor.', 'kenan_cagrildi'],
      ['kenan', 'Gece Sarıyer’e kadar gittim. Arabada oturdum, sahile baktım. Nereye gideceğimi bilmeden. Sonra mesajını gördüm.', 'kenan_cagrildi'],
      ['kenan', 'Ne yazıyor? Bizi kurtaracak bir şey yazıyorsa söyle {ad}. Yazmıyorsa da söyle. Artık hiçbir şeyi yarım duymak istemiyorum.', 'kenan_cagrildi'],
      [N, 'Defteri uzatıyorsun; çocukken olduğu gibi dudakları kıpırdayarak okuyor. “Lehime”de durup sana bakıyor, sormuyor, sayfayı çeviriyor.', 'kenan_cagrildi'],
      [N, 'Selim hattın öbür ucunda susuyor. Sonra: “Babam bir kere sarhoşken ‘Cevdet kazanıyordu’ demişti. ‘Kazanırken kalkmasını bekledim. Kalkmadı.’ O zaman anlamamıştım.”', 'selim_arandi'],
      [N, 'Kenan sandığı biliyordu, levyeyle inmişti. Bu defteri de biliyor muydu? Babaannen bunu kimden saklıyordu?', 'acik'],
      [N, 'Zarfı kimseye göstermeden cebine atmıştın; sırrı tek başına taşımak o gece doğru gelmişti. Babaannen de kırk yıl böyle mi düşündü?', '!acik'],
      [N, 'Kenan yanına oturuyor, omzu omzuna değiyor. Çocukken hiçbir şeyi birlikte okumadınız. Şimdi bunu okuyorsunuz.', 'kenan_cagrildi'],
      [N, 'Çantadan Nevzat’ın teklifini çıkarıyorsun: daktilo, imza yeri boş, altında üç parmak boşluk. Neden bu kadar boşluk?', 'nevzat_oyala'],
      [N, 'Kâğıdı yırttığında Nevzat gülümsemişti. Belki o kâğıt önemli değildi. Belki önemli olan kâğıt kırk yıldır başka bir kasadaydı.', 'nevzat_red'],
      [N, 'Hatice tapuyu ve mektubu alıp gitti. Bu defterde yazanları biliyor mu? Bilmiyorsa, kimden öğrenecek?', 'kagit_haticede'],
      [N, 'Torbadaki yüzük gözüne takılıyor: babaannenin alyansı. İçinde bir tarih, Haziran 1964, ve bir ad, Cevdet, kazılı. O gece yirmi yıllık evliydiler.'],
      [N, 'Koridorda birkaç adım atıyorsun. Bankodaki saat sekiz. Dokuz gün, yani sekiz gün yirmi üç saat. Yeniden oturuyorsun.'],
      [N, 'Pencereye bakınca boynundaki anahtarın camdaki yansımasını, başındaki küçük çapayı görüyorsun. Dedenin cebindeki anahtar bu muydu?', 'anahtar'],
      [N, 'Sayfayı çevirirken kenarda, kurşun kalemle sonradan yazılmış bir not görüyorsun; dedenin yazısı, ama daha titrek, daha yaşlı.'],
      ['cevdet', 'M. bilmemeli. Bu sayfa M. için değil.'],
      [N, 'M., Müzeyyen. Ama defter kırk yıl Müzeyyen’in elindeydi. Bu sayfayı okudu mu? Okuduysa neden sustu, okumadıysa neden ambulansa kadar göğsüne bastırdı?']],
      ipucu: 'Bir sayfayı defterden ayırırsan o sayfa artık senin sırrın olur. Bırakırsan babaannen uyandığında defter bütün olur.',
      choices: [
        { t: 'Sayfayı dikkatle kopar, dörde katla, cüzdanına koy.', to: 'g4a', set: 'sayfa_cepte', toast: 'Defter bir sayfa eksik. Bunu yalnızca sen biliyorsun.' },
        { t: 'Sayfayı yerinde bırak: “Okuduysa okudu. Bu onun da hikâyesi.”', to: 'g4a', set: 'sayfa_yerinde', guven: { muzeyyen: +1 }, toast: 'Defter bütün kaldı.' }] },

    // ---------- 1984: gazino, gecenin ikinci yarısı ----------
    g4a: { set: 'gazino_ust', bolum: 'Tarabya · Gece 01.40', mood: 'gece', on: [], lines: [
      [N, 'Sayfayı çeviriyorsun ve yeniden o gecedesin. “Beş dakika” deyip masadan kalkıyorsun ve Nevzat buyurun der gibi elini kaldırıyor.'],
      [N, 'Koridorun sonundaki küçük lavaboda yüzüne su çarpıyorsun. Aynadaki adam kırk beş yaşında, gözlerinin altı mor, kravatı hâlâ düzgün.'],
      [N, 'Koridorda duvara asılı siyah bir telefon var. Cebinden bir jeton çıkarıp ezbere bildiğin Kandilli numarasını çeviriyorsun.'],
      [N, 'Çalıyor, çalıyor, çalıyor. Müzeyyen’in ablası uykusu hafif bir kadındır ve telefon ikinci çalışta açılır; bu gece açılmıyor.'],
      [N, 'Ahizeyi yerine koyuyorsun; jeton geri düşmüyor, makine yutuyor. Bu gece masa da makine de aynı şeyi yapıyor.'],
      [N, 'Bir jeton daha atıp yalıyı arıyorsun. Hatice uykulu açıyor: “Karahanlı Yalısı, buyurun.” Kapatıyorsun. Ne diyecektin? Hanım evde mi? Hanım Kandilli’de; öyle söyledi.'],
      [N, 'Aşağı bakıyorsun; orkestra molada. Loş bir köşedeki boş masada dumanı tüten bir fincan kahve, kenarında ruj izi.'],
      [N, 'Masayı toplamaya gelen garson seni görünce duruyor, sonra fincanı alıp fazla hızlı bir şekilde mutfağa götürüyor.'],
      [N, 'Geri dönüyorsun. Kapıyı açmadan önce içeriden Nevzat’ın alçak sesle konuştuğunu duyuyorsun; kime, Vahap’a mı? Kapıyı itiyorsun.'],
      [N, 'Nevzat yalnız, Vahap köşede desteleri sayıyor. Nevzat gülümseyerek “Kendi kendime konuşurum Cevdet Bey. Yaşlanıyorum” diyor; kırk yaşında.']],
      next: 'g3ara' },

    g4: { set: 'gazino_ust', bolum: 'Tarabya · Gece 02.10', mood: 'gergin', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Yeniden masadasın, saat ikiyi on geçiyor ve önündeki fişler bütün borçlarını fazlasıyla kapatmaya yetiyor.'],
      [N, 'Kalk, diyor içinden bir ses. Şimdi kalk, paltonu al, merdivenleri in, bir taksi çevir, eve git ve sabah kahvaltıda Müzeyyen’e anlat.'],
      [N, 'Kalkmıyorsun. Yirmi yıldır kalkmadın.'],
      [N, 'Saatlerdir aynı soru: biri seni neden kazandırıyor? Cevap bulamadıkça soruyu itiyorsun. Fişler soruyu susturuyor; fişler her şeyi susturur.'],
      [N, 'Vahap bir ara yerini başka birine bırakıp aşağı iniyor ve on dakika sonra ceketinin cebi giderken olmadığı kadar dolgun dönüyor. Kimse bir şey sormuyor.'],
      [N, 'Son birkaç küçük, önemsiz eli kaybettin; kartlar sana gelmeyi bıraktı. Ama yığın hâlâ yüksek ve kalkarsan zengin kalkarsın.'],
      ['nevzat84', 'Bu gidişle sabaha otelimi de alırsınız Cevdet Bey. O zaman büyük oynayalım. Bir el. Ben otelin yarısını koyuyorum.'],
      [N, 'Ceketinin iç cebinden bir zarf çıkarıp çuhanın üstüne bırakıyor: damgalı, imzalı hisse senetleri, Arslan Oteli’nin yarısı.'],
      ['nevzat84', 'Siz de tapuyu koyun. Cebinizde, biliyorum. Az önce paltonuzu asarken gördüm.'],
      [N, 'Görmüş olamaz; tapu paltonun değil, ceketinin iç cebinde. Bunu söylemek için ağzını açıyorsun, sonra kapatıyorsun.'],
      [N, 'Tapunun cebinde olduğunu kim biliyordu? Kasayı sen açtın ve odada bir kişi daha vardı: kapının pervazında, elinde dolma kalemiyle.'],
      [N, 'Tapuyu çıkarıp hisse senetlerinin yanına koyuyorsun; biri bir ev, biri bir otel, iki kâğıt yan yana.'],
      [N, 'Tapunun köşesindeki babanın kırmızı mum mührü çatlamış ve lambanın altında kan gibi parlıyor. Bakmamaya çalışıyorsun ama gözün hep oraya dönüyor.'],
      [N, 'Vahap dağıtıyor ve kartlarının köşesini kaldırıyorsun: as, as, as. Yirmi yıllık masa hayatında bu kadar iyi bir eli iki kere gördün.'],
      [N, 'Nevzat kartlarına bakıp onları yüzü aşağı çuhaya bırakıyor ve sana uzun uzun bakıyor.'],
      ['nevzat84', 'Size bir teklifim var. Bir kere söyleyeceğim. Tapunuzu alın, cebinize koyun, kalkın gidin. Kazandığınız fişler de sizin. Bu gece hiç olmamış olsun.'],
      ['nevzat84', 'Tek şartım var. Bir daha hiçbir masaya oturmayacaksınız. Ne benim masama ne başkasınınkine. Ömrünüz boyunca.'],
      [N, 'Elinde üç as var ve karşındaki adam sana kapıyı gösteriyor. Hangi adam kazanacağı bir eli böyle bırakır, ya da kaybedeceği bir eli?']],
      ipucu: 'Bu masanın nasıl biteceğini biliyorsun; Cevdet bilmiyor. Değişecek olan, Nevzat’ın ağzından ne kaçıracağı.',
      choices: [
        { t: '“Kartını aç Nevzat. Karahanlılar kazanırken masadan kalkmaz.”', to: 'g5', set: 'gurur', toast: 'Nevzat iç çekti ve kartlarına uzandı.' },
        { t: '“Kaybedecek adam şart koşmaz. Bu şartı sana kim söyletiyor?”', to: 'g5', set: 'nevzat_sartini_sordu', toast: 'Nevzat cevap vermeden önce üçüncü sandalyeye baktı.' },
        { t: 'Tapunun yanına anahtarı da koy: “Kapıyı da veriyorum. Aç kartını.”', to: 'g5', if: 'anahtar_cepte', set: 'anahtar_masada', toast: 'Pirinç anahtar çuhanın üstünde parladı.' }] },

    g5: { set: 'gazino_ust', mood: 'gergin', on: ['nevzat84', 'krupiye'], lines: [
      ['nevzat84', 'Peki. Sizin bileceğiniz iş. Ben söyleyeceğimi söyledim. Bir kere söyleyecektim; söyledim.', 'gurur'],
      ['nevzat84', 'Kimse söyletmiyor Cevdet Bey. Size acıyorum, o kadar.', 'nevzat_sartini_sordu'],
      [N, 'Yalan söylerken gözünü kırpmayan adamlar tanıdın; Nevzat onlardan biri değil. Üç kere kırpıyor.', 'nevzat_sartini_sordu'],
      ['nevzat84', 'Size acıyan bir tek ben değilim. Ama bu gece bu masada ben oturuyorum. Öbürleri... Öbürleri oturamaz.', 'nevzat_sartini_sordu'],
      ['nevzat84', 'Anahtarınızı alın. Ben kapı istemem Cevdet Bey; ev isterim. Kapının ardında ne olduğu sizin derdiniz.', 'anahtar_masada'],
      [N, 'Anahtarı cebine koyuyorsun ama avucunda çapanın izi kalıyor. Nevzat bir şey hatırlamaya çalışır gibi o ize bakıyor.', 'anahtar_masada'],
      [N, 'Nevzat kartlarını tek tek çeviriyor: papaz, papaz, papaz.'],
      [N, 'Dördüncü kartı çevirmeden duruyor. Sigarasını kül tablasına bastırıyor, bir kere daha bastırıyor, sonra çeviriyor.'],
      [N, 'Papaz.'],
      [N, 'Üç as dört papaza yenilir; hesap basit, çocuk bile yapar. Sen yapamıyorsun. Kartlara bakıyorsun, yeniden bakıyorsun, ama sayılar yerinden oynamıyor.'],
      [N, 'Aşağıda orkestra yeniden çalmaya başlıyor; neşeli bir şarkı, biri alkışlıyor. Hayat bir kat aşağıda devam ediyor.'],
      [N, 'Desteyi sen açmış, sen karmış, mühürü sen koparmıştın. Dört papaz senin elinden geçti.', 'hile_gordu'],
      [N, 'Bütün gece sana gelen kartlar şimdi tek bir elde Nevzat’a gidiyor. Vahap’ın başparmağı yine destede ve bu sefer sana bakmıyor.', 'hile_sustu'],
      [N, 'Nevzat kazandığı ele bakmıyor bile; yine bir şey bekler gibi, bir izin bekler gibi üçüncü sandalyeye bakıyor.', 'nevzat_izledi'],
      [N, 'Vahap tapuyu çuhanın üstünden Nevzat’ın önüne kaydırıyor ve kâğıt ses çıkarmıyor. Bütün gece hiçbir kâğıt ses çıkarmadı.'],
      [N, 'Nevzat tapuya dokunmuyor; hisse senetlerini alıp ceketinin iç cebine geri koyuyor. Tapu sahipsiz bir köpek gibi çuhanın üstünde, onun önünde öylece kalıyor.'],
      ['nevzat84', 'Senet yazalım. Bu işler kâğıtsız olmaz. Kâğıtsız olursa ikimiz de yarın sabah başka hatırlarız.']],
      next: 'g5b' },

    g5b: { set: 'gazino_ust', mood: 'gergin', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Kalkmak istiyorsun ama bacakların kalkmıyor. Sandalyenin kenarını tutuyorsun; tahta bütün gece senin sıcaklığını emmiş, parmaklarının altında ılık.'],
      [N, 'Konyak kadehine uzanıyorsun; boş. Ne zaman içtiğini hatırlamıyorsun.'],
      ['nevzat84', 'Bir şey söyleyeyim mi Cevdet Bey? Size kızgın değilim. Hiç olmadım. Bu gece benim için bir hesap değil. Bir kapanış.'],
      ['nevzat84', 'Yalıyı yarın almayacağım. Öbür gün de almayacağım. Acele etmem dedim ya. O evde biraz daha oturun. Pencerelerden bakın. Bakarken bilin.'],
      [N, 'Masanın etrafında yürüyüp üçüncü sandalyenin arkasında duruyor, elini arkalığa koyuyor. Bir an sonra, sıcak bir şeye dokunmuş gibi çekiyor.'],
      ['nevzat84', 'Bu sandalye bütün gece boş kaldı. Görüyorsunuz. Bazı dostlar gelmez. Bazıları geldiği hâlde oturmaz.'],
      [N, 'Ne demek istediğini sormuyorsun; sorarsan cevap verecek ve cevabı duymak istemiyorsun.'],
      [N, 'Vahap senin bütün gece kazandığın fişleri sayıp kutulara yerleştiriyor. Bir saat önce bir hayatın borcunu kapatıyorlardı, şimdi yalnızca plastik.'],
      ['krupiye', 'Beyim, kâğıtları hazırlıyorum. Kaleminiz var mı, yoksa benimkini mi kullanırsınız?'],
      [N, 'Göğüs cebine dokunuyorsun; Müzeyyen’in nişanda sana aldığı dolma kalem orada. Çıkarıyor musun?']],
      next: 'g6' },

    g6: { set: 'gazino_ust', mood: 'gergin', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Kalemi çıkarmıyor, elini cebin üstüne bastırıyorsun. Müzeyyen’in kalemi o kâğıda değmeyecek; bu gece kendi verdiğin ilk karar bu.'],
      [N, 'Vahap çekmeceden iki boş senet çıkarıp kendi dolma kalemiyle dolduruyor. Yazısı güzel; fazla güzel. Bu işi çok yapmış bir el.'],
      [N, '“Boğaziçi, Yeniköy. Karahanlı Yalısı ve müştemilatı. Borç sebebi: oyun.” Altında tarih, onun altında senin adın.'],
      [N, 'Müştemilatı: bahçe, iskele, kayıkhane, Rıfat’ın kulübesi, mahzen ve mahzendeki sandık. Hepsi kâğıtta tek bir kelimeye sığıyor.'],
      [N, 'Tarih satırında 22 Eylül yazıyor, çünkü saat gece yarısını geçti ve yarın oldu bile. Bu senedi yazan el günün değiştiğini senden önce fark etmiş.'],
      ['krupiye', 'İki nüsha, Beyim. Biri sizde kalır, biri Nevzat Bey’de. Usul budur.'],
      [N, 'Birinci nüshayı okuyup imzalıyorsun ve elin titremiyor. Bunu tuhaf buluyorsun; bütün gece titremesini bekledin.'],
      [N, 'İkinci nüsha önüne geliyor ve Vahap kalemi uzatıyor. Nevzat ayağa kalkmış, sırtı sana dönük, pencereden Boğaz’a bakıyor.'],
      [N, 'İkinci nüshanın alt kısmı biraz uzun; imza yerinin altında üç parmak boşluk var ve birinci nüshada bu boşluk yoktu.'],
      [N, 'Vahap kalemi uzatmış bekliyor ve ucundan bir damla mürekkep düşmek üzere. Akşam Müzeyyen’in kaleminden halıya düşen damla geliyor aklına.'],
      [N, 'Ya da vardı da sen mi görmedin?']],
      sure: 8,
      ipucu: 'İmzanın altında kalan boşluk bir gün dolabilir. Kimin elinde dolacağı, şimdi ne yaptığına bağlı.',
      choices: [
        { t: 'İmzayı at ve boşluğa çapraz bir çizgi çek. Bastırarak.', to: 'g7', set: 'senet_cizdi', adim: 'y3_masa.senet', toast: 'Vahap çizgiye baktı. Bir şey demedi.' },
        { t: 'Bakma. İmzala ve kalk. Bu odada bir dakika daha duramazsın.', to: 'g7', set: 'senet_bos', varsayilan: true, toast: 'İmzanın altındaki boşluk boş kaldı.' }] },

    g7: { set: 'gazino_ust', mood: 'gergin', on: ['nevzat84', 'krupiye'], lines: [
      [N, 'Çizgiyi kâğıdı yırtacak kadar bastırarak çekiyorsun. Nevzat pencereden dönmüyor ama camdaki yansımasında kaşları kalkıyor.', 'senet_cizdi'],
      ['nevzat84', 'Dikkatli adamsınız Cevdet Bey. Keşke bütün gece öyle olsaydınız.', 'senet_cizdi'],
      [N, 'İmzanı atıp kalemi Vahap’a geri veriyorsun. Vahap ikinci nüshayı katlayıp Nevzat’ın sandalyesine asılı ceketin iç cebine koyuyor.', 'senet_bos'],
      ['nevzat84', 'Teşekkür ederim. Yarın kimseye bir şey söylemeyin. Benim adamlarım konuşmaz; sizinkiler de konuşmasın.', 'senet_bos'],
      ['nevzat84', 'Sabah dokuza kadar düşünün. Yalının anahtarlarını kime, nasıl teslim edeceğinizi. Ben acele etmem. Kırk yaşındayım; vaktim çok.'],
      [N, 'Vahap senin nüshanı dörde katlayıp eline tutuşturuyor. Kâğıt ılık, bütün gece lambanın altında bekleyen her şey gibi.'],
      [N, 'Paltonu alıp kapıya yürürken üçüncü sandalyenin yanından geçiyorsun. Boş, ama arkalığında, çuhanın hizasında ince bir koku var: lavanta.'],
      [N, 'Portmantoya bakıyorsun. Kendi paltonu aldın, ama öbür palto, açık renkli kadın trençkotu da yerinde yok. Ne zaman alındı; sen masadayken mi, lavabodayken mi?'],
      [N, 'Durmuyorsun, çünkü durursan düşeceksin. Merdivenleri iniyorsun; orkestra hâlâ çalıyor ve şarkıcı aynı nakaratı üçüncü kez söylüyor.'],
      [N, 'Merdivenin dibinde gazinonun iri, yaşlı kapıcısı seni bekliyor. Yıllardır sana kapı açar, bahşişini alır ama adını bilmez; bu gece biliyor.']],
      next: 'g7b' },

    g7b: { set: 'gazino_ust', mood: 'gece', on: [], lines: [
      [N, 'Kapıcı kolundan tutup sesini alçaltıyor; nefesi anason kokuyor.'],
      [N, '“Ön kapıdan çıkmayın Cevdet Bey. Kumkapı’dan iki adam gelmiş. Arabada bekliyorlar. Sizi soruyorlar.”'],
      [N, 'Kumkapı, tefeci. Bu gece o borcu kapatacaktın ve bir saat önce kapatacak paran vardı; şimdi cebinde yalnızca bir senet var.'],
      [N, '“Buraya geleceğimi nereden bildiler?” diye soruyorsun. Kapıcı omuz silkiyor: “Bu gece herkes biliyordu Beyim. Bir siz bilmiyordunuz galiba.”'],
      [N, 'Herkes: Nevzat, Vahap, garsonlar, tefeci. Sen ise bu masaya kendi kararınla oturduğunu sanıyordun.'],
      [N, 'Müzeyyen bile: “Banka Tarabya’da şube mi açtı Cevdet?” Bunu ona kimin söylediğini sormadın; neden sormadın?', 'yalan_soyledi'],
      [N, 'Müzeyyen’e “masaya oturuyorum” diye kendin söylemiştin ve o seni durdurmak yerine kravatını düzeltmişti. Neden durdurmadı?', 'gercegi_soyledi'],
      [N, 'Kapıcının yüzüne bakıyorsun; bir şey daha biliyor. Ağzının kenarı kıpırdıyor, sonra vazgeçiyor; bahşişi olmayan adama fazlası söylenmez.'],
      [N, 'Kapıcı seni mutfağa doğru itiyor: bulaşık kokusu, buhar, tezgâhta uyuklayan bir çırak ve mutfağın ucunda boyası dökülmüş dar bir kapı.'],
      [N, '“Arkadan çıkın. Bahçeden denize iner, kıyıdan Yeniköy’e yürürsünüz. Beni de görmediniz.” Bahşiş için cebine uzanıyorsun, cebin boş. Kapıcı gülüyor; bekliyormuş.'],
      [N, 'Dar kapıyı itiyorsun ve gece ıslak, tuzlu yüzüne çarpıyor.'],
      [N, 'Kapı arkandan kapanıyor, mandal sesi. İçeride orkestra, kahkaha, kadeh; dışarıda sadece su.'],
      [N, 'Karanlık bir bahçe, denize inen basamaklar ve aşağıda, suyun kenarında, birinin elinde sallanan bir fener.']],
      next: 'b1' },

    // ---------- 1984: gazinonun arka bahçesi ----------
    b1: { set: 'gazino_bahce', bolum: 'Gazinonun arka bahçesi · 02.50', mood: 'gece', on: [], lines: [
      [N, 'Bahçe denize doğru basamak basamak iniyor ve çakıllar ayağının altında çatırdıyor: bir çınar, kurumuş bir havuz, budanmamış güller.'],
      [N, 'Fener aşağıda, iskelenin ucunda sabit duruyor ve kimin elinde olduğu görünmüyor. Sana doğru gelmiyor; bekliyor.'],
      [N, 'Sahil duvarına kadar yürüyorsun ve su siyah, çok yakın. Elini ceketinin iç cebine atıyorsun; tapu yok, yerinde katlanmış bir senet var.'],
      [N, 'Suya bakmaya devam ediyorsun. Bir adım daha atsan ne olur? Hiçbir şey; bu gece olacak her şey zaten oldu.'],
      [N, 'Karşıda Beykoz’un ışıkları, uzakta Yeniköy kıyısı. Oralarda bir yerde artık Nevzat’ın olan yalın duruyor. Bir penceresi yanık: oğlunun odası mı, Hatice’nin mutfağı mı?'],
      [N, 'Rüzgâr ceketinin yakasını kaldırıyor ve cebindeki senedin kenarı hışırdıyor; bütün gece ses çıkarmayan kâğıtlardan ilki.'],
      [N, 'Geri çekilince arkandaki bankın üstünde beyaz bir şeyin parladığını görüp eğilip alıyorsun.'],
      [N, 'Bir kadın mendili bu; köşesinde işlenmiş küçük bir menekşe var ve içine bütün gece peşini bırakmayan koku sinmiş: lavanta.'],
      [N, 'Menekşe işlemesini tanıyor gibisin; çeyiz sandığında bunlardan bir düzine vardı. Ama hangi kadının çeyizinde yoktu ki?'],
      [N, 'Biri bu bankta az önce oturmuş, çünkü mendil denizin nemini henüz çekmemiş; kupkuru.'],
      [N, 'Bankın önündeki çakılda iki izmarit: biri ruj lekeli, öbürü Nevzat’ın markası. Ya da bu gece herkes aynı markayı içiyor.'],
      [N, 'Başını kaldırınca üst katın penceresini görüyorsun; lamba hâlâ yanıyor ve perdenin arkasında önce bir, sonra iki gölge kıpırdıyor.'],
      [N, 'Müzeyyen Kandilli’de, ablasının evinde uyuyor. Öyle söyledi. Öyle söyledi, değil mi?']],
      ipucu: 'Mendil bir kanıt da olabilir, bir tesadüf de. Cebine koyarsan bu gece bitmeden onu bir kez daha hatırlayacaksın.',
      choices: [
        { t: 'Mendili katla, göğüs cebine koy.', to: 'b2', set: 'mendil_cepte', toast: 'Lavanta kokusu artık senin cebinde.' },
        { t: 'Mendili banka geri bırak: “İstanbul’da lavanta kokan bin kadın var.”', to: 'b2', set: 'mendil_birakti', guven: { muzeyyen: +1 }, toast: 'Mendil bankta kaldı.' }] },

    b2: { set: 'gazino_bahce', mood: 'gece', on: ['rifat'], lines: [
      [N, 'Fener basamakları çıkıyor. Arkasında, sahil duvarına bağlı küçük bir motor sallanıyor ve burnuna beyaz boyayla adı yazılmış: Martı.'],
      [N, 'Fenerin altındaki yüz Rıfat’ın; altmışını geçmiş, elleri toprak, yüzü güneş. Kasketini çıkarıp göğsüne bastırıyor.'],
      [N, 'Motorun içinde bir brandanın altında bir çanta, bir kutu var. Rıfat bu gece balığa çıkmamış; bir şey taşımış.'],
      ['rifat', 'Akşamlar hayrolsun Beyim. Balığa çıkmıştım. Balık yok. Ben de buraya yanaştım.'],
      [N, 'Rıfat’ın sesinde ne kızgınlık var ne acıma; bahçedeki bir ağacın hastalandığını haber verirken de böyle konuşur, sonra makasını alıp işe koyulur.'],
      [N, '“Sarıyer’e gidecektin” diyorsun. “Tarabya Sarıyer’in yolu üstünde” diyor ve gözlerini senden ayırmıyor.'],
      ['rifat', 'Kaybettiniz.'],
      [N, 'Bu bir soru değil, çünkü Rıfat soru sormaz; otuz yıldır bahçende çalışıyor ve sana bir kere bile soru sormadı.'],
      ['rifat', 'Nereden bildiğimi sormayın. Söylemem. Biri bana bu gece burada olmamı söyledi. Ben de buradayım.'],
      [N, 'Feneri bankın kenarına koyuyor; ışık ikinizin arasında, yerde, ve yüzü şimdi yarı karanlık.'],
      ['rifat', 'Dinleyin şimdi. Benim kırk yıllık birikimim var. Bankaya güvenmem; yastığın altında durur. Bu tekne var. Bir de Sarıyer’de babamdan kalma bir bağ.'],
      ['rifat', 'Hepsi bir araya gelirse Nevzat Bey’in istediğini karşılar. Sordum, ettim. Karşılar.'],
      [N, 'Sordum, ettim; kime, ne zaman? Yalıyı yarım saat önce kaybettin ve Rıfat Nevzat’ın ne isteyeceğini senden önce biliyor.'],
      ['rifat', 'Yalıyı ben geri alırım Beyim. Senedi ben öderim. Ama tapu benim adıma olacak. Siz o evde oturacaksınız. Hanımınız, oğlunuz, hepiniz. Kira yok. Hesap yok.'],
      ['rifat', 'Karşılığında tek bir şey istiyorum. Sessizlik.'],
      [N, 'Rıfat şapkasını iki eliyle tutuyor. Tekne iskelenin taşına sürtünüyor, halat geriliyor.'],
      ['rifat', 'Hatice hiçbir zaman bilmeyecek. Kimin kızı olduğunu. Benim neyim olduğunu. Hiçbir zaman. Siz söylemeyeceksiniz; ben söylemeyeceğim.'],
      ['rifat', 'Bir de masalar susacak. Bir daha kart tutmayacaksınız. Tutarsanız tapu benim adıma ya, ben de sizi o evden çıkarırım. Allah şahidim olsun.'],
      [N, '“Neden?” diye soruyorsun ve sesin kendi kulağına yabancı geliyor. Rıfat bir süre denize bakıyor.'],
      ['rifat', 'Kızım öldüğünde Hatice bir yaşındaydı Beyim. Kızım hastanede yatarken doktorlar ilaç yazdı, alamadım. Siz parayı gönderdiniz. Adınızı yazmadan. Ben yine de bildim.'],
      ['rifat', 'O gün size bir borcum olduğunu sandım. Sonra anladım ki borç sizde. Parayla ödenmeyecek bir borç. Ama ben parayla ödüyorum. Çünkü elimde başka bir şey yok.'],
      ['rifat', 'Hatice o evin mutfağında büyüdü. O evin bahçesinde ilk adımını attı. O evin merdivenlerini o siliyor. Siz o evi bir masada kaybedemezsiniz. Onun evini kaybedemezsiniz.'],
      [N, 'Rıfat’ın elleri kasketin kenarında ve titremiyor. Seninkiler ise ellerinde hiçbir şey olmadığı hâlde titriyor.'],
      ['rifat', 'Bu ev bir gün onun olacak Beyim. Siz bilmeden, o bilmeden, kimse bilmeden. Ben öldükten sonra. Ben bunun için veriyorum. Sizin için değil.'],
      [N, 'Toprak çatlaklarıyla dolu kocaman elini uzatıyor ve el havada bekliyor.']],
      ipucu: 'Rıfat’a vereceğin söz kırk yıl tutulacak. Ama nasıl verdiğin, Hatice’nin bu geceyi bir gün nasıl öğreneceğini değiştirir.',
      choices: [
        { t: 'Elini sık: “Söz. Hatice bilmeyecek. Ben de bir daha kart tutmayacağım.”', to: 'b3', set: 'rifat_soz', guven: { hatice: -1 }, toast: 'Kırk yıllık sessizlik bu el sıkışmayla başladı.' },
        { t: 'Elini sık ama pazarlık et: “Sen öldükten sonra öğrenecek. Bir mektupla. Bu kadarını bana bırak.”', to: 'b3', set: 'rifat_mektup', guven: { hatice: +1 }, toast: 'Rıfat uzun süre sustu. Sonra başını salladı.' },
        { t: 'Elini sıkma: “Senin kırk yılını alamam Rıfat. Bu benim borcum.”', to: 'b3', set: 'rifat_ret', guven: { hatice: +1 }, toast: 'Rıfat elini indirdi. Gitmedi.' }] },

    b3: { set: 'gazino_bahce', mood: 'gece', on: ['rifat'], lines: [
      ['rifat', 'Siz sözünüzü tutun Beyim. Ben tutacağım. Mezara kadar.', 'rifat_soz'],
      [N, 'Elini sıkıyor; avucu kuru ve sert. Bırakmıyor, bir süre daha bırakmıyor, sonra bırakıyor.', 'rifat_soz'],
      ['rifat', 'Ben öldükten sonra. Ben toprağa girdikten sonra ne yazarsanız yazın. Ama ben yaşarken tek kelime yok. Tek kelime.', 'rifat_mektup'],
      [N, 'Elini sıkarken kafanda kime yazacağını bilmediğin bir mektubun ilk cümlesi beliriyor: “Bu yalıyı 1984’te bir gecede kaybettim.”', 'rifat_mektup'],
      ['rifat', 'Size sormadım Beyim. Haber veriyorum. Siz reddedin, ben yine yaparım. Fark, sizin bunu kabul edip etmemeniz. Ona da sonra bakarız.', 'rifat_ret'],
      [N, 'Elini indiriyor ama gitmiyor; konu kapanmış gibi kasketini yeniden başına geçiriyor.', 'rifat_ret'],
      ['rifat', 'Gururunuzu bu gece masaya koydunuz Beyim. Onu da kaybettiniz. Şimdi bana gurur satmayın. Ben bahçıvanım. Kuru dalı keser, kökü kurtarırım.', 'rifat_ret'],
      [N, 'Cevap veremiyorsun; Rıfat haklı olduğunda hep böyle olur. O toprağa bakar, sen de bakarsın ve konu kapanır; yirmi yıldır böyle.', 'rifat_ret'],
      [N, 'Hatice hakkında bir şey diyecek, on yedi yıldır yaptığın gibi ağzını kapatıyorsun. Rıfat başını hafifçe sallıyor; anlıyormuş gibi değil, alışmış gibi.', 'rifat_soz'],
      ['rifat', 'Mektubu Hatice’ye değil, yalıya yazın Beyim. Yalıda kim kalırsa o okusun. Belki Hatice olur. Belki sizin torununuz. Allah bilir.', 'rifat_mektup'],
      ['rifat', 'Bir de o anahtar. Cebinizde taşımayın onu. Hatice’ye verin. Sormadan saklar. Benden öğrendi.', 'anahtar_cepte'],
      ['rifat', 'Hatice’ye bir anahtar vermişsiniz. Akşam gösterdi. “Baba, Bey bana bunu verdi, neyi açar?” dedi. “Sorma” dedim. Sormadı.', 'anahtar_verdi'],
      [N, 'Rıfat’ın gözü bir an göğüs cebinden görünen mendilin beyaz ucuna gidiyor. Bir şey söylemeden bakışını Boğaz’a çeviriyor.', 'mendil_cepte'],
      [N, 'Rıfat bankın üstündeki mendile uzun uzun bakıyor, sonra feneri kaldırıp ışığı başka yöne çeviriyor.', 'mendil_birakti'],
      ['rifat', 'Şimdi içeri girin. Nevzat Bey’e söyleyin: sabah dokuzda bahçıvan Rıfat parayı getirecek. Senet benim adıma çevrilecek.'],
      ['rifat', 'Bunu sizin ağzınızdan duymalı. Benim ağzımdan değil. Yalı sizin elinizden çıktı; geri dönüşü de sizin ağzınızdan olsun.'],
      [N, '“Ya kabul etmezse?” Rıfat ilk kez güler gibi. “Eder Beyim. Bu gece eder. Nevzat Bey sabırlı adamdır. Bugün parayı alır, yalıyı yarına bırakır. O yarın kırk yıl sürse de.”'],
      [N, 'Ne demek istiyor? Soruyu soramadan Rıfat sırtını dönüp basamakları iniyor.'],
      [N, 'Halatı çözerken omzunun üstünden sesleniyor: “Hanımınıza bu gece bir şey söylemeyin Beyim. Sabah ben söylerim. Ya da hiç söylemem. Göreceğiz.”'],
      [N, 'Hanımınız. Rıfat otuz yıldır Müzeyyen’e “Hanımım” der ve bu gece “Hanımınız” diyor; arada bir mesafe açılmış. Ne zaman?'],
      [N, 'Motor öksürerek çalışıyor ve fener suyun üstünde küçülüyor. Bir süre arkasından bakıp dönüyorsun.'],
      [N, 'Basamakları yeniden çıkıp bahçe kapısından içeri giriyorsun. Orkestra susmuş ve garsonlar sandalyeleri ters çevirip masaların üstüne diziyor.'],
      [N, 'Üst kata çıkan merdivende tek bir lamba yanıyor ve basamaklar her biri bir öncekinden yüksek sesle gıcırdıyor.'],
      [N, 'Kapı aralık ve içeriden Nevzat’a ait olmayan bir kahkaha geliyor. Elini kapının tokmağına koyuyorsun.']],
      next: 'g8' },

    // ---------- 1984: gazino, son ----------
    g8: { set: 'gazino_ust', bolum: 'Tarabya · 03.20', mood: 'gergin', on: ['nevzat84', 'krupiye'], son: true, lines: [
      [N, 'Kapıyı itiyorsun.'],
      [N, 'Menteşe gıcırdıyor ve bir saniye önce konuşan odadakiler aynı anda susuyor.'],
      [N, 'Lamba hâlâ yanıyor, çuhanın üstünde fişler dağınık. Vahap desteleri topluyor ve seni görünce elleri duruyor.'],
      [N, 'Nevzat ayakta ve yüzünde gece boyunca görmediğin bir şey var. Gülümsemiyor, sigara içmiyor; bir şeyi açıklamaya hazırlanan bir adam gibi duruyor.'],
      ['nevzat84', 'Cevdet Bey. Dönmeyeceğinizi sanıyorduk.'],
      [N, '“Sanıyorduk.” Çoğul.'],
      [N, 'Vahap destesini masaya bırakıp duvara çekiliyor ve ellerini arkasında kavuşturuyor; bir garson gibi, ya da bir şahit gibi.'],
      [N, 'Masada bıraktığın konyak kadehi hâlâ duruyor ve yanında az önce olmayan bir kahve fincanı var. Kenarında ruj izi, dumanı hâlâ tütüyor.'],
      [N, 'Pencere açık; Rıfat’ın motoru Yeniköy’e dönüyor. Sabah dokuzda geri gelecek. Bunu Nevzat’a söylemen lazım. Ağzını açıyorsun.'],
      [N, 'Ama söyleyemiyorsun, çünkü odada sigara dumanının, konyağın, kolonyanın altında başka bir koku var. Bütün gece peşini bırakmayan.'],
      [N, 'Elin göğüs cebine gidiyor ve mendil orada. Lavanta kokusu cebinden mi geliyor odadan mı, artık ayırt edemiyorsun.', 'mendil_cepte'],
      [N, 'Odada lavanta kokusu var. Bahçedeki bank, bıraktığın mendil ve o bin kadın geliyor aklına.', 'mendil_birakti'],
      [N, 'Akşam Müzeyyen’e doğruyu söylemiştin, “Masaya oturuyorum”, o da kravatını düzeltmişti.', 'gercegi_soyledi'],
      [N, 'Akşam Müzeyyen’e “Bankaya” diye yalan söylemiştin, o da sana “Tarabya’da mı?” diye sormuştu.', 'yalan_soyledi'],
      [N, 'Masaya bakıyorsun.'],
      [N, 'Masada üçüncü bir sandalye var ve o sandalyede Müzeyyen oturuyor.']],
      gelecek: 'Gelecek bölümde: Hatice’nin izi Kuzguncuk’taki eski bahçıvan evine çıkıyor ve o evin kapısı kırk yıldır ilk kez içeriden kilitli.' }
  }
};
