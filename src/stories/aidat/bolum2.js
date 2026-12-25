import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 2: "Kaza Süsü"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/AIDAT_KANON.md
// Mekânlar: mahzen (sığınak merdiveni), apartman (lobi, merdiven), ev (7 numara), resmi_daire (Moda Karakolu).
// KARAKTERLER: nalan, remzi, ferruh, gulseren, kaya, lal, hulusi.
// Okunan önceki bayraklar: k1_kayit_ac / k1_soru_sor / k1_sus, k1_kapi_ac / k1_kapi_delik / k1_kapi_kulaklik, mesaj_dinle, gece_remzi.
// Büyük kararlar: k2_mesaj_herkes / k2_mesaj_nalan / k2_mesaj_sakla (b0a), k2_lal_dogru / k2_lal_teselli / k2_lal_sakla (b3, süreli).
// Küçük bayraklar: ampul_vida / ampul_nalan, kaya_yalan / kaya_dogru / kaya_numara, ferruh_yalan / ferruh_baston / ferruh_sor.

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  gorevler: [
    { id: 'a2_kaza', ad: 'Kaza mı?', alt: 'Herkes “kaza” diyor. Ampul, sığınak ve bir komiser var.',
      adimlar: [{ id: 'ampul', ad: 'Ampule bak' }, { id: 'siginak', ad: 'Sığınağı kolaçan et' }, { id: 'komiser', ad: 'Komiser Nalan’ı ikna et' }], gerek: 2,
      odul: { guven: { nalan: +1 }, not: 'Komiser Nalan sana daha çok güveniyor · sezon ipucu: sığınakta bir klasörlük boşluk var.' } }],
  onceki: [
    ['Lale Apartmanı’na taşındın. İlk toplantıda yönetici Necdet Bey dört yüz bin liranın eksik olduğunu söyledi.'],
    ['Necdet Bey’in “denetim kurulu da dahil” sözlerini telefonuna kaydettin.', 'k1_kayit_ac'],
    ['Herkesin önünde faturaların nerede durduğunu sordun. Cevap: sığınaktaki dolap.', 'k1_soru_sor'],
    ['Toplantıda sustun. Necdet Bey birinin ayağa kalkmasını bekledi.', 'k1_sus'],
    ['Gece on bir elli ikide kapını açtın. Yukarı çıkan bir hırka gördün.', 'k1_kapi_ac'],
    ['Gece on bir elli ikide kapı deliğinden baktın. Biri kapının önünde durdu.', 'k1_kapi_delik'],
    ['Gece merdivenden gelen sesi kulaklığınla bastırdın.', 'k1_kapi_kulaklik'],
    ['Sabah Necdet Bey sığınak merdiveninin dibinde ölü bulundu.']],
  nodes: {
    g2soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Bir ekranda yeşil bir ses dalgası var. Saat yirmi üç otuz sekiz, Necdet Bey’in sesi: “Şahit ol.”'],
      [N, 'Dalganın sonunda iki küçük diken duruyor. Biri bunları büyütüp dinleyene kadar sıradan bir cızırtıdan farksızlar.'],
      [N, 'Birkaç saat sonra o sesi bir komisere dinletip dinletmeyeceğine karar vermen gerekecek.']],
      next: 'b00' },

    b00: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 2 · Kaza Süsü', on: ['kaya'], lines: [
      [N, 'Saat yedi buçuk. Ambulans gelip gitti, polis henüz yolda. Lobinin basamağına oturmuşsun; pijamanın üstüne birinin montunu almışsın, kimin olduğunu bilmiyorsun.'],
      [N, 'Kaya yanına iki karton bardak kahveyle oturuyor. Birini sana uzatıyor, kendi bardağını içmeden elinde döndürüp duruyor.'],
      ['kaya', 'Benim misafirlerimin plakalarını yazardı biliyor musun? Belediyeye yollayacaktı. Dün gece ona çok kızdım.'],
      ['kaya', 'Şimdi kimse plaka yazmayacak diye bir an sevindim. Bir saniye. Sonra kendimden iğrendim.'],
      [N, 'Kahve acı ve sıcak. Merdivenin aşağısından Remzi Efendi’nin hıçkırıkları geliyor, sonra kapıda bir polis arabasının frenini duyuyorsun.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'İnsan öyle düşünür.', y: 1, cevap: 'Düşünür mü? İyi. Bir tek ben sandım.' }, { t: '(kahveni iç)', y: 0 }, { t: 'Bunu komisere söyleme.', y: 0, cevap: 'Deli miyim?' }] }],
      next: 'b0' },

    b0: { set: 'mahzen', mood: 'gergin', on: ['nalan', 'remzi'], lines: [
      [N, 'Sabah sekiz, Necdet Bey’in seni beklediği saat. Ama lobide değil, sığınak merdiveninin başındaki sarı polis şeridinin önündesin.'],
      [N, 'Merdivenden sakız çiğneyen, kırklarında bir kadın iniyor. Siyah montunun altında gri bir kazak var, saçı sıkı bir topuz.'],
      ['nalan', 'Komiser Nalan, Moda. Cesedi kim buldu? Siz misiniz amca? Tamam, oturun bir yere, elleriniz titriyor.'],
      [N, 'Remzi Efendi basamağa çöküyor. Komiser fenerini yanmayan ampule tutuyor, sonra merdivenin dibine.'],
      ['nalan', 'Ampul yanmış, yaşlı adam karanlıkta basamağı kaçırmış. Burada her ay bir tane böyle dosya açarım.'],
      [N, 'Sakızını bir yanağından ötekine alırken lobideki kalabalığa dönüyor; gözleri bir an sende takılıyor.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Emin misiniz?', y: 1, cevap: 'Hayır. O yüzden buradayım.' }, { t: '(sus)', y: 0 }, { t: 'Yazık olmuş.', y: 0, cevap: 'Olmuş.' }] }],
      next: 'b0a' },

    b0a: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Komiser lobide herkese aynı soruyu soruyor: Dün gece kim ne duydu?'],
      [N, 'Sen bir hırkanın ucunu ve kolun altındaki kalın bir şeyi hatırlıyorsun. Ama yüz yoktu, hiçbir şey yoktu.', 'k1_kapi_ac'],
      [N, 'Kapının önünde bir an duran ayak seslerini hatırlıyorsun. Biri seni dinlemişti.', 'k1_kapi_delik'],
      [N, 'Hiçbir şey hatırlamıyorsun. Kulaklığında bir deterjan reklamı vardı, o kadar.', 'k1_kapi_kulaklik'],
      [N, 'Ferruh Bey ön sırada, iki eli bastonunun başında. “Necdet bu yaşa geldi, merdiven inmeyi öğrenemedi” diyor kimseye bakmadan.'],
      [N, 'Cebindeki telefonda kırk iki saniyelik bir mesaj var: “Şimdi aşağı iniyorum, klasörü alacağım.” Komiser not defterini kapatmak üzere.']],
      ipucu: 'Bu kaydı kimin duyduğu çok şeyi değiştirir. Özellikle de duyan bir hâkimse.',
      choices: [
        { t: 'Telefonu kaldır, mesajı herkesin önünde hoparlörden çal.', to: 'b0b', set: 'k2_mesaj_herkes', guven: { gulseren: +1, remzi: +1 },
          buyuk: 'Necdet Bey’in son mesajını bütün lobiye dinlettin.' },
        { t: 'Komiseri kenara çek, mesajı yalnızca ona dinlet.', to: 'b0b', set: 'k2_mesaj_nalan', guven: { nalan: +2 },
          buyuk: 'Mesajı yalnızca Komiser Nalan’a dinlettin.' },
        { t: 'Telefonu cebinde tut. Önce kendin anla.', to: 'b0b', set: 'k2_mesaj_sakla', guven: { nalan: -1 },
          buyuk: 'Necdet Bey’in mesajını kendine sakladın.' }] },

    b0b: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Necdet Bey’in sesi lobide yankılanınca Gülseren Hanım ağlamaya başlıyor. “İkinci anahtar” cümlesinde Ferruh Bey’in bastonu mermerde hafifçe kayıyor.', 'k2_mesaj_herkes'],
      ['ferruh', 'Necdet son aylarda böyleydi, her yerde hırsız görürdü. Allah rahmet eylesin, kuruntuları da onunla gitsin.', 'k2_mesaj_herkes'],
      [N, 'Komiser sana dönüyor. “Bunu bana önce getirseydin daha iyi olurdu” diyor alçak sesle. Yine de telefonunu uzatıp kaydı kendine yolluyor.', 'k2_mesaj_herkes'],
      [N, 'Merdiven boşluğunda, kimse duymadan dinletiyorsun. Komiser sakızını çiğnemeyi bırakıyor ve mesajı iki kez daha açıyor.', 'k2_mesaj_nalan'],
      ['nalan', 'Klasör. İkinci anahtar. Tamam, kulak. Bunu kimseye dinletme, bana yolla. Dosyayı biraz daha açık tutarım.', 'k2_mesaj_nalan'],
      [N, 'Telefon cebinde ağırlaşıyor. Komiser yanından geçerken bir an duruyor. “Bir şey mi diyecektin?” diye soruyor. “Yok” diyorsun.', 'k2_mesaj_sakla'],
      [N, 'Komiser fenerini tekrar ampule tutuyor. Remzi Efendi elinde yeni bir ampul ve bir sandalyeyle geliyor; “Değiştireyim de kimse düşmesin” diyor.']],
      ipucu: 'Bir ampulü değiştirmek bir şeyi düzeltir, bir şeyi de siler.',
      choices: [
        { t: '“Bir saniye Remzi Efendi.” Sandalyeye çık, eski ampulü sökmeden sık.', to: 'b1', set: 'ampul_vida', delil: 'ampul', adim: 'a2_kaza.ampul' },
        { t: 'Komiserin kulağına eğil: “Ampulü sökmeden önce bir bakın.”', to: 'b1', set: 'ampul_nalan', delil: 'ampul', adim: 'a2_kaza.ampul', guven: { nalan: +1 } }] },

    b1: { set: 'mahzen', mood: 'gergin', on: ['nalan', 'remzi'], lines: [
      [N, 'Sandalyeye çıkıp ampulü saat yönünde bir tur çeviriyorsun. Ampul yanıyor; merdiven bir anda sarı bir ışıkla doluyor.', 'ampul_vida'],
      [N, 'Komiser eldivenini takıp ampulü kendisi çeviriyor. Bir tur dönünce merdiven aydınlanıyor.', 'ampul_nalan'],
      ['nalan', 'Yanmamış. Gevşetilmiş. Bak, camın tozu bir yerden silinmiş, parmakla silinmiş gibi. Kimse ampule elini sürmesin.'],
      [N, 'Remzi Efendi’nin elindeki yeni ampul titriyor. “Ben dokunmadım” diyor. “Dün gece hep yanıyordu, on bire kadar ben baktım.”'],
      ['nalan', 'Olay yeri ekibini çağırıyorum. Sen kulak, gel bir dakika. Ekip gelene kadar aşağıda dur, hiçbir şeye dokunma. Ama bak.'],
      [N, 'Komiser telefonla merdivenin başına çıkıyor ve sen sığınağın açık kapısının önünde yalnız kalıyorsun. Kapının kilidi kırılmamış; biri onu anahtarla açmış.']],
      next: 'g2ara' },

    g2ara: { set: 'mahzen', mood: 'gergin', lines: [
      [N, 'Sığınak 1974’ten kalma; duvarda solmuş bir “Sivil Savunma” tabelası, köşede sıra sıra turşu kavanozları var. Ekip gelmeden bir iki dakikan var.']],
      ipucu: 'Bir dolapta eksik olan şey, dolu olanlardan daha çok şey anlatır.',
      oyun: { tur: 'ara', soru: 'Ekip gelmeden sığınağa bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'sag_raf', ad: 'Duvardaki oyuk', t: 'Taş duvarın oyuğunda klasörler yan yana diziliyor. Sıranın ortasında bir klasörlük boşluk var; tozda dikdörtgen bir iz kalmış.' },
          { yer: 'zemin', ad: 'Merdivenin dibi', t: 'Merdivenin dibinde, taşın kenarında taze, ince bir çizik var. Sivri ve sert bir şey sürtünmüş.' },
          { yer: 'kemer_yani', ad: 'Anahtar çivisi', t: 'Kemerin yanındaki çivinin altında küçük bir etiket: “İkinci anahtar: Denetim.” Çivi boş.' },
          { yer: 'sandik', ad: 'Taş basamaklar', bos: true, t: 'Basamağın kenarında 1999 depreminden kalma iki battaniye ve bir radyo duruyor. Radyo hâlâ çalışıyor.' },
          { yer: 'sol_raf', ad: 'Korkuluk', bos: true, t: 'Korkuluğa bir file asılmış; içinde Gülseren Hanım’ın etiketli turşuları var: “Lahana, 2023, dokunma.”' },
          { yer: 'mum', ad: 'Kemerin altı', bos: true, t: 'Işığın düştüğü taşta elektrik kesintileri için bırakılmış bir mum. Yarısı yanmış, üstünde de bir kibrit kutusu.' }] },
      choices: [
        { t: 'Sığınağa baktın.', to: 'b2', sonuc: 'tamam', adim: 'a2_kaza.siginak', set: 'g2_siginak_bakti' },
        { t: 'Sığınağa dalgın baktın.', to: 'b2', set: 'g2_siginak_yarim' }] },

    b2: { set: 'apartman', on: ['nalan', 'ferruh', 'gulseren'], lines: [
      [N, 'Olay yeri ekibi gelince lobi bir anda beyaz tulumlarla doluyor. Komiser bir sandalyeye oturup herkesi tek tek dinliyor.'],
      ['ferruh', 'Onda yattım komiserim. Uykum hafiftir ama hiçbir şey duymadım. Necdet’le kırk yıllık komşuyduk, bilirsiniz.'],
      [N, 'Komiser deftere bir şey yazıyor. Ferruh Bey kalkarken bastonunu mermere vuruyor: tık, tık. Ses merdiven boşluğunda bir süre asılı kalıyor.'],
      ['gulseren', 'Ben de erken yattım. On gibi. Yaşlıyız biz, gece yarısı ne işimiz olur?'],
      [N, 'Gülseren Hanım’ı dün gece on bir buçukta, bahçede, elinde mama kabıyla gördün. Sana bakmıyor; madalyonunu çevirip duruyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Başınız sağ olsun.', y: 1, cevap: 'Dostlar sağ olsun.' }, { t: '(bastona bak)', y: 0 }, { t: 'Hiçbir şey mi?', y: -1, cevap: 'Hiçbir şey, efendim.' }] },
        { satir: 3, secenekler: [{ t: 'Tabii, haklısınız.', y: 1, cevap: 'Haklıyım tabii.' }, { t: '(kaşını kaldır)', y: 0 }, { t: 'On mu? Emin misiniz?', y: -1, cevap: 'Emin olmaz mıyım evladım?' }] }],
      next: 'b2g' },

    b2g: { set: 'apartman', on: ['gulseren'], lines: [
      [N, 'İfadeler bitince Gülseren Hanım seni posta kutularının önünde yakalıyor. Kauçuk uçlu bastonu mermerde hiç ses çıkarmıyor; yanına geldiğini ancak kolunu tuttuğunda anlıyorsun.'],
      ['gulseren', 'Dün gece beni bahçede gördün, biliyorum. Balkonda duruyordun. Komisere söylemedin, sağ ol.'],
      ['gulseren', 'Belediye gece besleyeni yazıyor evladım. Bir şikâyet daha gelirse kedilerimi toplarlar. On dört kedi, on dört can.'],
      [N, '“Ben de sizi gördüm, siz de bir şey gördünüz mü?” diye soruyorsun. Gülseren Hanım’ın eli madalyonuna gidiyor.'],
      ['gulseren', 'Ben kedilere bakarım, insanlara bakmam. Ama bu apartmanda kim ne zaman iner çıkar, kediler bilir. Onlar hiç uyumaz.'],
      [N, 'Sonra kolunu bırakıp kapısına yürüyor. Arkasından bakarken kapının üstündeki pirinç “2” rakamının yamuk durduğunu fark ediyorsun.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Kimseye söylemem.', y: 1, cevap: 'Biliyordum. Yüzün iyi.' }, { t: '(başını salla)', y: 0 }, { t: 'Neden yalan söylediniz?', y: -1, cevap: 'Yalan değil. Eksik.' }] }],
      next: 'b2c' },

    b2k: { set: 'apartman', on: ['kaya'], lines: [
      [N, 'Merdivende Kaya seni kolundan tutup bir kat yukarı çekiyor. Arkasında iki Norveçli, bavullarıyla kapının önünde bekliyor.'],
      ['kaya', 'Bunların uçağı öğlen. Polis alıkoyarsa teyzem duyar, ben biterim. Sen üstteydin, sesleri duymuşsundur.'],
      ['kaya', 'Komiser sorarsa “saat birde gittiler, sessizce” de. Yalan bile değil aslında, birde çıktılar. Sonra geri geldiler, o kadar.'],
      [N, 'Norveçlilerden biri “sorry” diyor, ne için olduğunu bilmeden. Kaya’nın gözü merdivenin altındaki komiserde.']],
      ipucu: 'Kaya bugün kimin ona yardım ettiğini unutmayacak. Komiser de kimin ona yalan söylediğini.',
      choices: [
        { t: '“Tamam. Sorarsa birde gittiler derim.”', to: 'b2l', set: 'kaya_yalan', guven: { kaya: +2, nalan: -1 } },
        { t: '“Ne gördüysem onu söylerim Kaya. Fazlasını değil.”', to: 'b2l', set: 'kaya_dogru', guven: { kaya: -1, nalan: +1 } },
        { t: '“Numaralarını komisere ver, gitsinler. Gerekirse ararlar.”', to: 'b2l', set: 'kaya_numara', guven: { kaya: +1, nalan: +1 } }] },

    b2l: { set: 'apartman', on: ['kaya'], lines: [
      [N, 'Kaya rahatlayıp omzuna vuruyor. “Sana bir şarap borcum var” diyor. Komiser sana sorunca “birde gittiler” diyorsun; komiser bir an uzun bakıyor ama yazıyor.', 'kaya_yalan'],
      [N, 'Kaya’nın yüzündeki gülümseme siliniyor. “Peki” diyor, “sen bilirsin.” Norveçliler yarım saat sonra komiserin masasında oturuyor, uçakları da kaçıyor.', 'kaya_dogru'],
      [N, 'Kaya bir an düşünüyor, sonra telefonundan iki numarayı komisere yolluyor. Komiser “Akıllıca” diyor, Norveçliler de taksiye biniyor.', 'kaya_numara'],
      [N, 'Lobinin kapısı birden açılıyor ve içeri yirmilerinin sonunda, montunun altında veteriner önlüğü olan bir kadın koşarak giriyor.']],
      next: 'b3' },

    b3: { set: 'apartman', on: ['lal', 'nalan'], sure: 12, lines: [
      ['lal', 'Dedem nerede? Necdet Aydın. Ben torunuyum. Dedem nerede?'],
      [N, 'Komiser ayağa kalkıp ona doğru yürüyor, bir şey söylüyor. Kadın merdivenin ilk basamağına oturup kalıyor, önlüğünün cebinden bir kedi maması paketi düşüyor.'],
      [N, 'Adı Lal. Necdet Bey dün akşam toplantıda ondan bahsetmişti: “Torunum veteriner, bahçenin kedilerini o kısırlaştırdı.”'],
      [N, 'Lal başını kaldırıp sana bakıyor. Senin kim olduğunu bilmiyor ama yüzünde bir şey arıyor.'],
      ['lal', 'Merdivenden düşmüş diyorlar. Dedem bu merdiveni kırk yıl inip çıktı. Gözü kapalı inerdi.'],
      [N, 'Ampulün gevşetildiğini biliyorsun. Telefonundaki mesajı da. Lal’in elleri dizlerinin üstünde titriyor.']],
      ipucu: 'Lal’e ilk gün ne söylediğin, onun seni dost mu yoksa bir yabancı mı sayacağını belirler.',
      choices: [
        { t: 'Yanına otur, alçak sesle söyle: “Bence kaza değil.”', to: 'b3b', set: 'k2_lal_dogru', guven: { lal: +2 },
          buyuk: 'Lal’e ilk gün “kaza değil” dedin.' },
        { t: 'Yanına otur, bir şey söyleme. Mendil uzat.', to: 'b3b', set: 'k2_lal_teselli', guven: { lal: +1 }, varsayilan: true,
          buyuk: 'Lal’in yanına oturup sustun.' },
        { t: 'Şüpheni ona söyleme. Önce emin ol, sonra konuş.', to: 'b3b', set: 'k2_lal_sakla', guven: { nalan: +1 },
          buyuk: 'Lal’den şüpheni sakladın.' }] },

    b3b: { set: 'apartman', on: ['lal', 'hulusi'], lines: [
      [N, 'Lal dönüp sana bakıyor; ağlamayı bir anda bırakıyor. “Nereden biliyorsun?” diye fısıldıyor. Ona ampulü ve mesajı anlatıyorsun.', 'k2_lal_dogru'],
      ['lal', 'Dün gece beni de aradı. Açmadım, nöbetteydim. Bir daha arayacağını sandım.', 'k2_lal_dogru'],
      [N, 'Mendili alıp yüzünü siliyor. Bir süre yan yana oturuyorsunuz. Sonra “Teşekkür ederim” diyor, “kimse yanıma oturmadı.”', 'k2_lal_teselli'],
      [N, '“Başınız sağ olsun” diyorsun ve kalkıyorsun. Lal başını sallıyor. Gözleri seni merdivenin başına kadar takip ediyor.', 'k2_lal_sakla'],
      [N, 'Kapıdan emlakçı Hulusi giriyor, elinde bir dosya, yüzünde yas tutmaya çalışan bir ifade.'],
      ['hulusi', 'Başımız sağ olsun. Lal Hanım, çok üzgünüm. Bu arada on iki numarayı satmayı düşünürseniz, şimdi değil tabii, ilerde, ben buradayım.'],
      [N, 'Lal ona bakıyor, sonra yardım ister gibi sana dönüyor. Hulusi dosyasını göğsüne bastırıp geri çekiliyor.']],
      next: 'b3h' },

    b3c: { set: 'apartman', on: ['burak', 'ezgi'], lines: [
      [N, 'Yukarı çıkarken ikinci kat sahanlığında Burak’la karşılaşıyorsun. Eşofmanını değiştirmemiş, elinde soğumuş bir çay var. Ezgi kapının aralığından onu izliyor.'],
      ['burak', 'Polis sığınağa girecek mi sence? Yani her yere bakacaklar mı? Turşulara falan?'],
      [N, '“Neden sordun?” diyorsun. Burak çayından bir yudum alıp yüzünü buruşturuyor; çay buz gibi.'],
      ['burak', 'Hiç. Merak. Orada bizim de eşyalarımız var, tadilattan kalan. Karışmasınlar diye.'],
      ['ezgi', 'Burak, içeri gel. Hemen.'],
      [N, 'Kapı kapanıyor. İçeriden Ezgi’nin alçak ama sert sesi geliyor, sonra Burak’ın tek bir cümlesi: “Ben bir şey yapmadım ki!”']],
      ipucu: 'Burak bir şey saklıyor. Kimin bunu bildiğini kimin bilmediğini de o merak ediyor.',
      choices: [
        { t: 'Komisere yaz: “Dokuz numara sığınağı çok soruyor.”', to: 'b4', set: 'burak_ihbar', guven: { nalan: +1 } },
        { t: 'Bir şey yapma. Burak’ın derdi ne ise kendi söyleyecek.', to: 'b4', set: 'burak_bekle' }] },

    b4: { set: 'ev', on: ['remzi'], lines: [
      [N, 'Öğlen kapın çalıyor. Remzi Efendi elinde bir tabakla duruyor; tabakta Sivas usulü kıymalı bir hamur işi var. “Hatice yaptı” diyor. “Bugün kimse yemek yemedi.”'],
      [N, 'İçeri girmiyor, kapının eşiğinde kalıyor. Bir şey söylemek istediği ellerinden belli.'],
      ['remzi', 'Dün gece Necdet Bey bana bir şey sordu, toplantıdan sonra. “Sığınağın ikinci anahtarı kimde Remzi?” dedi.'],
      ['remzi', 'Ben de “denetimde beyim” dedim, “altı yıldır.” Başka bir şey demedi. Ben söyledim diye mi oldu bu iş?'],
      [N, 'Remzi Efendi bu ayın aidatlarını bir zarfta topluyor; ceketinin iç cebi şişkin. Gözü komşuların kapısında.', 'gece_remzi'],
      [N, 'Komiserin sana karakoldan mesaj attığını görüyorsun: “Saat üçte ifadeye gel. Yalnız.”']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Senin suçun değil.', y: 1, cevap: 'Allah razı olsun. Ama içim rahat değil.' }, { t: '(tabağı al)', y: 0 }, { t: 'Komisere söyledin mi?', y: 0, cevap: 'Sormadı ki. Sorsa söylerim.' }] }],
      next: 'b5' },

    b5: { set: 'resmi_daire', on: ['nalan'], lines: [
      [N, 'Moda Karakolu’nun ikinci katında küçük bir oda. Masada bir dosya, bir sakız paketi ve kurumuş bir sardunya var.'],
      ['nalan', 'Otur. Dosyayı resmen kaza diye kapatmamı istiyorlar. Yaşlı adam, merdiven, ampul. Bana kapatmamam için bir sebep ver.'],
      ['nalan', 'Otopsi ön raporu geldi. Başında iki darbe var. Biri basamaktan, biri başka bir şeyden. Düz, sert, köşeli. Merdivende öyle bir köşe yok.'],
      [N, 'Sabahki mesajı ondan sakladığını biliyor gibi bakıyor. Sakızını çiğnemeyi bırakmış.', 'k2_mesaj_sakla'],
      [N, 'Sabahki kayıt masada, kendi telefonunda açık duruyor. Komiser seni bekliyor.', 'k2_mesaj_nalan'],
      [N, 'Komiser sana kim olduğunu soruyor: ne iş yaptığını, ne zamandır burada olduğunu, Necdet Bey’i nereden tanıdığını. Hepsine kısa cevaplar veriyorsun.'],
      ['nalan', 'Ses kurgucusu. İnsanların nefesini siliyorsun yani. İlginç. O zaman nefes almayı da duyarsın.'],
      ['nalan', 'Podcast anlatma bana. Elinde ne var, göster.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'İki darbe mi?', y: 1, cevap: 'İki. Sayıyı bilmen yeter.' }, { t: '(yutkun)', y: 0 }, { t: 'Belki düşerken çarptı.', y: -1, cevap: 'Belki. Ben belkiyle yaşamam.' }] }],
      next: 'g2kanit' },

    g2kanit: { set: 'resmi_daire', on: ['nalan'], lines: [
      [N, 'Telefonunu, notlarını ve cebindeki her şeyi masaya koyuyorsun.']],
      ipucu: 'Bir komiseri bir hikâye ikna etmez. Bir ses, bir iz, bir saat eder.',
      oyun: { tur: 'kanit', kim: 'nalan', soru: 'Komiser Nalan’a ne gösteriyorsun?', esyalar: [
        { id: 'mesaj', delil: 'sesli_mesaj', sonuc: 'dogru', tepki: 'Komiser son iki saniyeyi üç kez dinliyor. “Bu tık” diyor. “Bu bir ayakkabı değil.”' },
        { id: 'ampul', delil: 'ampul', sonuc: 'dogru', tepki: 'Komiser parmak izi raporunun gelmesini bekleyecek. “Ampul kendi kendine gevşemez” diyor. “Bunu ben de söyledim.”' },
        { id: 'tutanak', delil: 'tutanak', sonuc: 'dogru', tepki: 'Necdet Bey’in sesi odayı dolduruyor: “Denetim kurulu da dahil.” Komiser bir isim yazıp üstünü çiziyor.' },
        { id: 'kurabiye', ad: 'Annenin kurabiyesi', t: 'Cebinde kalmış bir kurabiye.', sonuc: 'komik', tepki: 'Komiser kurabiyeyi alıp ısırıyor. “Güzelmiş” diyor. “Ama delil değil.”' }] },
      choices: [
        { t: 'Komiseri ikna ettin.', to: 'b5b', sonuc: 'dogru', adim: 'a2_kaza.komiser', set: 'g2_nalan_ikna', guven: { nalan: +1 } },
        { t: 'Komiser kurabiyeyi yedi.', to: 'b5b', sonuc: 'komik', set: 'g2_nalan_kurabiye' },
        { t: 'Komisere bir şey gösteremedin.', to: 'b5b', set: 'g2_nalan_bos' }] },

    b5b: { set: 'resmi_daire', on: ['nalan'], lines: [
      ['nalan', 'Tamam. Dosya açık kalıyor. Resmen kaza, gayriresmî değil. Amirim bunu bilmeyecek.', 'g2_nalan_ikna'],
      ['nalan', 'Kurabiye için teşekkürler. Dosya yarın kapanıyor, elinde başka bir şey olursa getir.', 'g2_nalan_kurabiye'],
      ['nalan', 'Bir his yetmez. Ama ben de bir his taşıyorum. İki gün daha bekleyeceğim.', 'g2_nalan_bos'],
      [N, 'Çekmeceden bir kartvizit çıkarıp arkasına cep numarasını yazıyor.'],
      ['nalan', 'Bir şey duyarsan bana söyle. Duyduğun her şeyi, kulak. Adın bende artık bu, alış.'],
      [N, 'Karakoldan çıkarken saat beşi geçiyor. Moda’nın sokaklarında insanlar sahile iniyor; Lale Apartmanı ise bütün ışıkları kapalı, susmuş bir bina gibi duruyor.']],
      next: 'b5c' },

    b5c: { set: 'ev', mood: 'gece', lines: [
      [N, 'Eve dönünce apartman grubunu açıyorsun. Gülseren Hanım bir Fatiha paylaşmış, altında on bir kişi “Amin” yazmış.'],
      [N, 'Kaya bir siyah kalp bırakmış. Burak “Başımız sağ olsun” yazıp silmiş, yerine yine aynısını yazmış. Remzi Efendi bir karanfil fotoğrafı atmış.'],
      [N, 'Sonra Ferruh Bey’in mesajı geliyor: “Yöneticimizin vefatı nedeniyle yönetim görevini geçici olarak üstleniyorum. Pazar akşamı olağan toplantı yapılacaktır. Tutanaklar tarafımdan tutulacaktır. F.”'],
      [N, 'Biraz önce Gülseren Hanım bir fotoğraf daha atmış: Paşa, pencerenin önünde, tüyleri yağ lekeli. Altında: “Yedi numaraya teşekkür ederiz.”', 'pasa_kurtar'],
      [N, 'Mesajın altında kimse bir şey yazmıyor. Grup bir dakika kadar susuyor; ekranda yalnızca “Ferruh Bey yazıyor” uyarısı yanıp sönüyor, sonra o da kayboluyor.']],
      ipucu: 'Bir apartman grubunda kimse bir şey yazmadığında, ilk yazan çok şey söyler.',
      choices: [
        { t: 'Yaz: “Toplantıyı Necdet Bey’in kırkından sonraya alalım.”', to: 'b6', set: 'grup_erte', guven: { gulseren: +1, lal: +1 } },
        { t: 'Bir şey yazma. Mesajın ekran görüntüsünü al.', to: 'b6', set: 'grup_ekran', guven: { nalan: +1 } }] },

    b6: { set: 'apartman', mood: 'gece', on: ['ferruh'], lines: [
      [N, 'Akşam sekiz buçukta kapın çalıyor. Kapıda Ferruh Bey duruyor; elinde bir şişe kolonya ve bastonu var, kravatı hâlâ boğazında.'],
      ['ferruh', 'Rahatsız ettim. Yeni komşuya taziye olmaz ama bu apartmanda herkes herkesin akrabasıdır. Necdet sizi şahit istemiş, öyle duydum.'],
      [N, 'Mesajı lobide çaldığını hatırlıyorsun. Bütün apartman duydu, o da duydu.', 'k2_mesaj_herkes'],
      ['ferruh', 'Dün gece kapınız açıldı, ışık yandı. Ben uyumadım aslında, yaşlılık. Siz bir şey gördünüz mü?', 'k1_kapi_ac'],
      ['ferruh', 'Dün gece bir şey duydunuz mu? Ben hiçbir şey duymadım, uykum ağırdır.', '!k1_kapi_ac'],
      [N, 'Gümüş saç, kravat, baston. Hulusi’nin “hafızası” kapının önünde duruyor.', 'hulusi_ode'],
      [N, 'Bastonunun pirinç ucu kapının eşiğinde duruyor. Sabah komisere “uykum hafiftir” dediğini hatırlıyorsun.']],
      ipucu: 'Ferruh Bey sorduğu sorunun cevabını zaten biliyor olabilir. Asıl merak ettiği, senin ne kadar bildiğin.',
      choices: [
        { t: '“Uyuyordum Ferruh Bey. Hiçbir şey duymadım.”', to: 'b6b', set: 'ferruh_yalan' },
        { t: '“Bir baston sesi duydum. Merdivenden yukarı çıkıyordu.”', to: 'b6b', set: 'ferruh_baston', guven: { nalan: +1 } },
        { t: '“Siz o saatte neden uyanıktınız?”', to: 'b6b', set: 'ferruh_sor', guven: { gulseren: +1 } }] },

    b6b: { set: 'apartman', mood: 'gece', on: ['ferruh'], lines: [
      ['ferruh', 'İyi. Uyku iyidir. Bu apartmanda uyuyan, uzun yaşar.', 'ferruh_yalan'],
      ['ferruh', 'Baston mu? Bu binada iki baston var efendim. Biri benim, biri Gülseren Hanım’ın. Gülseren Hanım da gece kedi besler, bilirsiniz.', 'ferruh_baston'],
      ['ferruh', 'Yaşlılar uyumaz evladım. Uyumak gençlerin lüksüdür. İyi geceler.', 'ferruh_sor'],
      [N, 'Gitmeden kapının yanındaki masada duran toplantı davetine gözü takılıyor. Asansör teklifinin fotokopisi de arkasında.'],
      ['ferruh', 'Yüz seksen bin. Gereksiz. O asansör altı yıldır her ay bakımdan geçti, ben imzaladım. Necdet her şeyi yenilemek isterdi.'],
      [N, 'Kolonyayı eline tutuşturup merdivene dönüyor. Her basamakta pirinç uç mermere vuruyor ve sen sesi saymadan duramıyorsun.'],
      [N, 'Asansör dün akşam tamir edilmişti: Remzi Efendi’nin elinde bir tornavidayla. Bakım ekibi hiç gelmemişti.']],
      next: 'b7' },

    b7: { set: 'ev', mood: 'gece', son: true, on: ['lal'], lines: [
      [N, 'Gece on. Kapı bir kez daha çalıyor. Bu kez Lal; gözleri kızarmış, kucağında yeşil kaplı bir defter var.'],
      ['lal', 'Dedemin masasında açık duruyordu. Gözlüğünü almış, defterini bırakmış. O defteri hiç bırakmazdı.'],
      [N, 'Defterin son sayfasında, mavi kalemle, Necdet Bey’in düzgün yazısı var: “Yükselen Asansör, 2019-2024. Dört yüz bin. Hepsi F. imzalı. Sabah göster.”'],
      ['lal', 'F. kim? Yükselen Asansör ne? Bana bunu sen söyleyeceksin, değil mi? Dedem seni şahit istemiş.'],
      [N, 'Cevap vermeden önce merdiven boşluğundan bir ses geliyor. Yukarı kattan, çok uzaktan: tık.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Gel, içeri gir.', y: 1, cevap: 'Koliye oturabilir miyim?' }, { t: '(defteri al)', y: 0 }, { t: 'Komisere vermeliyiz.', y: 0, cevap: 'Önce sen bak.' }] }],
      gelecek: 'Bir defter, bir harf, dört yüz bin lira. Bu apartmanda biri sesini çıkarmadan merdiven çıkıyor.' },

    // ---- genişletme (2026-12): polis arabasının altındaki kedi, Hulusi'nin komisyonu
    b2c: { set: 'sokak', on: ['gulseren'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Apartmanın önünde Gülseren Hanım polis arabasının yanında diz çökmüş, bastonunu tampona dayamış. “Paşa,” diye fısıldıyor. “Paşa, gel kuzum.”'],
      [N, 'Sarman bir kedi arabanın altına, motorun içine kadar girmiş. Şoför koltuğundaki polis kontağa uzanıyor.'],
      [N, '“Çalıştırırsa ölür,” diyor Gülseren Hanım, sana bakmadan. “Benim dizim yere inmiyor artık.”']],
      ipucu: 'Gülseren Hanım insanlara değil kedilere bakar. Kedisine bakanı ama unutmaz.',
      choices: [
        { t: 'Yere yat, kolunu motora uzat.', to: 'b2c2', set: 'pasa_kurtar', guven: { gulseren: +1 } },
        { t: 'Polise el salla: “Bir dakika, çalıştırmayın!”', to: 'b2c2', set: 'pasa_polis' },
        { t: 'Başını çevir. Bugün yeterince şey oldu.', to: 'b2c2', set: 'pasa_birak' }] },

    b2c2: { set: 'sokak', on: ['gulseren'], lines: [
      [N, 'Kolunu motorun arkasına sokuyorsun. Paşa önce tıslıyor, sonra kendiliğinden elinin üstüne çıkıyor. Pijamanın dizi kapkara oluyor.', 'pasa_kurtar'],
      ['gulseren', 'Bak, sana geldi. Bu kedi kimseye gelmez. Sen iyi insansın, kediler bilir.', 'pasa_kurtar'],
      [N, 'Polis kontaktan elini çekip iniyor, homurdanarak eğiliyor. Paşa onun eline değil, Gülseren Hanım’ın bastonuna doğru kaçıyor.', 'pasa_polis'],
      [N, 'Merdivene döndüğünde arkandan motorun çalıştığını duyuyorsun. Sonra Gülseren Hanım’ın sesini: “Paşa!” Kedi son anda kaldırıma fırlıyor.', 'pasa_birak'],
      [N, 'Gülseren Hanım kediyi kucağına alıp kapısına yürüyor. Madalyonu kedinin tüylerine takılıyor.']],
      next: 'b2k' },

    b3h: { set: 'apartman', on: ['hulusi'], soru: 'Hulusi’ye ne diyorsun?', lines: [
      [N, 'Hulusi lobinin kapısında seni yakalıyor, sesini alçaltıyor. “Daireyi beğendiniz mi? Kontratta bir anahtar teslim bedeli unutmuşuz, iki bin lira. Acelesi yok.”'],
      [N, '“Bu arada,” diye ekliyor, “sizden önce o daireyi bir bey daha gezdi. Kiralamadı. Bastonlu bir bey. Daireye değil, sığınağın anahtar panosuna baktı.”'],
      [N, 'Hulusi dosyasını açıyor, sonra kapatıyor. “Adını şimdi hatırlayamadım,” diyor. “İki bin lira olunca hafızam açılır gibi oluyor.”']],
      ipucu: 'Hulusi her şeyi satar, bilgiyi de. Ama sattığı her şey doğru değildir.',
      choices: [
        { t: 'İki bini havale et. “Hatırla bakalım.”', to: 'b3h2', set: 'hulusi_ode' },
        { t: '“Kontratta öyle bir madde yok Hulusi Bey. Ama komiser sorar, ona söylersiniz.”', to: 'b3h2', set: 'hulusi_komiser', guven: { nalan: +1 } },
        { t: 'Gül, geç git.', to: 'b3h2', set: 'hulusi_gec' }] },

    b3h2: { set: 'apartman', on: ['hulusi'], lines: [
      [N, 'Telefon “Havale gerçekleşti” diye titriyor. Hulusi gülümsüyor. “Bastonlu, gümüş saçlı, kravatlı. On bir numaradan olabilir. Ya da olmayabilir. Hafıza bu.”', 'hulusi_ode'],
      [N, 'Hulusi’nin yüzü bir an soluyor. “Komiser mi? Yok canım, ben şaka yaptım,” diyor. “Bastonlu biri. Bu binada iki baston var zaten.” Dosyasını alıp çıkıyor.', 'hulusi_komiser'],
      [N, 'Hulusi arkandan sesleniyor: “İki bin! Unutmayın!” Lobinin kapısı yavaşça kapanıyor.', 'hulusi_gec'],
      [N, 'Sığınağın anahtar panosu. Sabah çivinin altındaki etiketi görmüştün: “İkinci anahtar: Denetim.”']],
      next: 'b3c' }
  }
};
