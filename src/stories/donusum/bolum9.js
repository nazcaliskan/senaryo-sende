import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 9: "Boşaltma Gecesi"
// Kanon ve karar omurgası: docs/DONUSUM_KANON.md. Mekânlar: ev, apartman, bahce, sokak.
// Büyük kararlar (sonraki bölümler okur):
//   k9_aday_ol / k9_aday_gulsen / k9_aday_necati      Yeni binanın yöneticisi
//   k9_zarf_ret / k9_zarf_serbest / k9_zarf_al         Tuncay Bey'in son gece getirdiği yedi zarf (al ayrıca ruhsat_kapi koyar)
// Önceki bölümlerden okunanlar: k8_yol_*, k8_baba_*, k7_protokol_*, k7_dogan_*, k6_tulay_*, k6_izmir_git, k4_rusvet_kabul,
//   k3_haldun_soyle / k3_haldun_sakla, k3_necati_yardim.
// Mini oyunlar: g9ara annenin boş evi (ara) · i8 süreli karar (gece yarısı kaldırımda).

export const cast = {
  melek: { ad: 'Melek Teyze', renk: 0x5a6a8a, sac: 0x8a8680, ek: [] }
};

export const bolum9 = {
  start: 'g9soguk',
  onceki: [
    ['Bahçede bina Tuncay Bey’e şartlı bir şans verdi: Ayaz ortak olacak, teminatı o verecek.', 'k8_yol_tuncay'],
    ['Bahçede bina Ayaz Yapı’yı seçti.', 'k8_yol_ayaz'],
    ['Bahçede bina kooperatif kurmaya karar verdi.', 'k8_yol_koop'],
    ['Baran’a babasını dinlemesini söyledin.', 'k8_baba_konus'],
    ['Baran’a babasının borcunu taşımak zorunda olmadığını söyledin.', 'k8_baba_birak']],
  gorevler: [
    { id: 'd9_bosalt', ad: 'Boşaltma gecesi', alt: 'Son gün. Eşyalar kolilere, insanlar bahçeye. Gece yarısı elektrik kesilecek.',
      adimlar: [{ id: 'esya', ad: 'Annenin evinde son kez dolaş' }, { id: 'makine', ad: 'Dikiş makinesini ablana ver' }, { id: 'secim', ad: 'Yeni yöneticiyi seçin' }, { id: 'zarf', ad: 'Tuncay Bey’in zarflarına cevap ver' }], gerek: 3,
      odul: { guven: { komsu: +1 }, not: 'Komşular sana daha çok güveniyor.' } }],
  nodes: {
    g9soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısı. Bir apartmanın bütün ışıkları aynı anda sönüyor; sokak lambası yanmaya devam ediyor.'],
      [N, 'Kaldırımda yedi dairenin insanları yan yana duruyor. Bakkal Şükrü kepengini yarıya kadar indirmiş, elinde bir kasa gazoz.'],
      [N, 'Biri giriş kapısındaki belediye kâğıdına uzanıyor, kurşun kalemle bir satır daha ekliyor.']],
      next: 'i0' },

    i0: { set: 'ev', mood: 'ev', bolum: 'Bölüm 9 · Boşaltma Gecesi', on: [], lines: [
      [N, 'Altmışıncı gün. Sabah yedi. Annenin evinde son sabah; gece yarısı elektrik kesilecek, yarın sabah kamyon gelecek.'],
      [N, 'Annenin dolabını boşaltıyorsun. Bayramlık kıyafetlerinin hepsinin etiketinde aynı iki harf var: H.H. Hepsini Hayriye Teyze dikmiş.'],
      [N, 'Balkondaki sardunyalar ıslak. Saksının dibinde bir kolonya şişesi duruyor, içi su dolu; teyze bütün yıl sulamış.'],
      [N, 'Mutfakta üç şey kaldı: annenin takvimi, kulpuna bez bağlı çaydanlığı ve okuma gözlüğü. Kamyona girmeden önce birini yanında taşıyacaksın.']],
      ipucu: 'Annenin üç eşyasından biri bu geceyi seninle geçirecek. Hangisi olduğu, yarın sabah elinde ne tuttuğunu belirler.',
      choices: [
        { t: 'Takvimi duvardan indir.', to: 'g9ara', set: 'esya_takvim' },
        { t: 'Çaydanlığı al, bezini düzelt.', to: 'g9ara', set: 'esya_caydanlik' },
        { t: 'Gözlüğü katlayıp cebine koy.', to: 'g9ara', set: 'esya_gozluk' }] },

    g9ara: { set: 'ev', mood: 'ev', lines: [
      [N, 'Takvimi indirince arkasında annenin yazısını görüyorsun: “Komşular aile değildir. Ama bazen olur. S.”', 'esya_takvim'],
      [N, 'Çaydanlığın bezini çözünce içine işlenmiş küçük bir çiçek görüyorsun. Annen işlemiş; otuz yıl kimse fark etmemiş.', 'esya_caydanlik'],
      [N, 'Gözlüğün kılıfında katlanmış bir kâğıt var: bir pazar listesi. Son satırı “Hayriye’ye salça kavanozu geri ver.”', 'esya_gozluk'],
      [N, 'Ev boşaldıkça büyüyor. Kolilerin arasında son bir kez dolaşıyorsun.']],
      ipucu: 'Boş bir evde en çok şey, eşyaların kalktığı yerde kalır.',
      oyun: { tur: 'ara', soru: 'Annenin evinde son kez dolaş.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'balkon_kapi', ad: 'Davlumbazın yanı', t: 'Davlumbazın yanındaki dolap kapağında kurşun kalemle çizgiler var: senin boyun, ablanın boyu. En üstteki çizginin yanında annenin yazısı: “Tülay, 15. Son.”' },
          { yer: 'saksi', ad: 'Sardunya saksısı', t: 'Saksının altında bir not, naylona sarılmış: “Sardunyalar teyzenin. Ben ölünce o sulasın. S.” Teyze sulamış.' },
          { yer: 'perde', ad: 'Tuğla duvar', t: 'Tuğla duvarın çivisinde annenin diktiği bir önlük asılı. Kenarında Singer’ın iğne izleri var, dikişi yamuk.' },
          { yer: 'hali', ad: 'Mutfak adası', bos: true, t: 'Adanın çekmecesinden bir kurşun kalem çıkıyor. Kalemin ucu kırık.' },
          { yer: 'gunes', ad: 'Ocaktaki tencere', bos: true, t: 'Tencere boş ve soğuk. Bu ocakta otuz yıl her akşam bir şey kaynadı.' }],
        sonucMetni: { tamam: 'Pervazdaki çizgilerin fotoğrafını çekiyorsun. Notu cebine koyuyorsun. Kapı çalıyor.', eksik: 'Kapı çalıyor. Evin son kez dolaşılmayan köşelerine bakmadan kapıya gidiyorsun.' } },
      choices: [
        { t: 'Annenin evinde son kez dolaştın.', to: 'i0b', sonuc: 'tamam', set: 'g9_ev_tamam', adim: 'd9_bosalt.esya' },
        { t: 'Kapıya koştun.', to: 'i0b', set: 'g9_ev_yarim' }] },

    i0b: { set: 'apartman', mood: 'safak', on: ['baran'], lines: [
      [N, 'Kapıyı açtığında karşında Baran var. Elinde son bir poşet; pastanede son vardiyası bu sabah bitmiş.'],
      ['baran', 'Son poğaça. Bu binaya. Usta Arşak üstüne şekerden bir yedi yazdı, gör diye.'],
      [N, 'Poşette tek bir poğaça var, üstünde pudra şekerinden bir “7”. Baran merdivenin üçüncü basamağına bakıyor.'],
      ['baran', 'İki yıl her sabah bu kapıya bıraktım. Zile hep basmak istedim. Bugün basmadım, kapı zaten açıktı.']],
      ipucu: 'Son poğaça. Onu nasıl aldığın, Baran’ın bu sabahı nasıl hatırlayacağını belirler.',
      choices: [
        { t: 'Poğaçayı ikiye böl, yarısını ona ver.', to: 'i0c', set: 'pogaca_bol', guven: { baran: +1 } },
        { t: '“Bunu yemeyeceğim. Saklayacağım.”', to: 'i0c', set: 'pogaca_sakla' },
        { t: '“Yarın da gelecek misin? Yeni adrese?”', to: 'i0c', set: 'pogaca_yarin', guven: { baran: +1 } }] },

    i0c: { set: 'ev', mood: 'ev', on: [], lines: [
      [N, 'Poğaçayı ikiye bölüyorsun. Yedi yarıya bölünüyor; Baran kendi yarısındaki şekere bakıp gülüyor.', 'pogaca_bol'],
      [N, 'Baran kaşlarını kaldırıyor. “Bayatlar” diyor. “Ama sakla. Bayat poğaça da poğaçadır.”', 'pogaca_sakla'],
      [N, 'Baran bir süre cevap vermiyor. “Yeni adresin nerede, onu bile bilmiyorum” diyor. Telefonunu uzatıyor; adresini yazıyorsun.', 'pogaca_yarin'],
      [N, 'Baran yukarı çıkıyor, kendi kolilerine. Az sonra kapı yeniden çalıyor.']],
      next: 'i1' },

    i1: { set: 'ev', mood: 'ev', on: ['tulay'], lines: [
      [N, 'Kapıda ablan. Elinde bir valiz ve boş bir koli; makineyi almaya gelmiş.'],
      ['tulay', 'Boşanma kesinleşti dün. Anlaşmalı. Hakan televizyonu aldı, ben kendimi.'],
      ['tulay', 'Senetleri getirdim. Yirmi dört tane. İlkini bu ay ödeme, son geceden sonra öde.', 'k6_tulay_sana'],
      ['tulay', 'Payımı sattığım için sana bir açıklama borçluyum. Ama bu gece değil.', 'k6_tulay_sat'],
      ['tulay', 'Pay hâlâ ikimizin. Yeni binada yarısı benim olacak, biliyorum. Ne yapacağımı bilmiyorum.', 'k6_tulay_bekle'],
      [N, 'Ablan makinenin dantel örtüsünü kaldırıyor. Altında, makinenin yanında katlanmış bir elbise var: annenin dikip hiç vermediği bir elbise.'],
      [N, 'Elbisenin içinde bir kâğıt iğnelenmiş: “Tülay’ın ölçüleri, 2009.” Ablanın düğün yılı.'],
      ['tulay', 'Düğünüme gelinlik dikmek istemişti. Ben hazır aldım. Hiç söylemedi.']],
      ipucu: 'Ablan annenizin hiç söylemediği bir şeyi buldu. Ona şimdi ne verdiğin, bu evden ne götüreceğini belirler.',
      choices: [
        { t: '“Makine de elbise de senin abla. Ama bu gece kal, bahçeye in.”', to: 'i1b', set: 'makine_kal', guven: { tulay: +1 }, adim: 'd9_bosalt.makine' },
        { t: 'Elbiseyi ablanın omzuna tut. Bir şey söyleme.', to: 'i1b', set: 'makine_elbise', guven: { tulay: +1 }, adim: 'd9_bosalt.makine' },
        { t: '“Makineyi paketleyelim, kamyon sabah gelecek.”', to: 'i1b', set: 'makine_paket', adim: 'd9_bosalt.makine' }] },

    i1b: { set: 'apartman', mood: 'apartman', on: ['tulay', 'hayriye'], lines: [
      [N, 'Ablan bir süre elbiseye bakıyor. “Kalırım” diyor. “Bahçeye de inerim. Bu sefer inerim.”', 'makine_kal'],
      [N, 'Elbise ablanın omzunda, kolları sarkıyor. Ablan aynaya bakmıyor; sana bakıyor. On beş yıldır ilk kez ağlıyor.', 'makine_elbise'],
      [N, 'Makineyi birlikte koliye yerleştiriyorsunuz. Ablan her köşeye gazete kâğıdı tıkıyor, hiçbir yeri boş bırakmıyor.', 'makine_paket'],
      [N, 'Kapı açık kalmış. Hayriye Teyze eşikte duruyor, elinde dantel bir örtü daha.'],
      ['hayriye', 'O makine benim gençlik makinemdi. Annene ben verdim, evlenince. Şimdi sana gidiyor. Bu örtü de onunla gitsin, kızım.'],
      [N, 'Teyze ablana “kızım” diyor. Ablan örtüyü alıyor, ne diyeceğini bilemiyor, teyzeye sarılıyor.']],
      next: 'i1x' },

    i1x: { set: 'sokak', mood: 'sokak', on: [], lines: [
      [N, 'Öğleye doğru bakkal Şükrü merdivenin dibinden sesleniyor. Elinde kenarları kıvrılmış, yağlı bir veresiye defteri var.'],
      [N, '“Kapatıyorum ben de” diyor. “Defteri temizlemem lazım. Annenin bir sayfası var; on dört aydır açamadım.”'],
      [N, 'Sayfada annenin yazısıyla değil, Şükrü’nün iri harfleriyle bir liste: “Saadet Hanım: bir ekmek, yarım kilo şeker, Necati Bey’e tansiyon ilacı.” Altında: “37 lira. Sonra öder.”']],
      soru: 'Annenin bakkalda otuz yedi lira borcu kalmış. Ne yapıyorsun?',
      ipucu: 'Bir veresiye sayfası, bir komşuluğun son satırı olabilir.',
      choices: [
        { t: 'Otuz yedi lirayı say, sayfayı kapat.', to: 'i1y', set: 'v9_veresiye_ode' },
        { t: '“Sayfayı bana verir misin Şükrü Abi?”', to: 'i1y', set: 'v9_veresiye_sayfa' },
        { t: '“Necati Bey’in ilacı mı? Annem ona da mı alırdı?”', to: 'i1y', set: 'v9_veresiye_sor' }] },

    i1y: { set: 'sokak', mood: 'sokak', on: [], lines: [
      [N, 'Şükrü parayı alıyor, sayfanın üstüne kalemiyle büyük bir çarpı atıyor. Sonra çarpının yanına “Kapandı. Allah rahmet eylesin” yazıyor.', 'v9_veresiye_ode'],
      [N, 'Şükrü sayfayı dikkatle defterden koparıp uzatıyor. “Borç da hatıra” diyor. “Ama ödersen daha iyi hatıra.” Sayfa cebinde, parası tezgâhta.', 'v9_veresiye_sayfa'],
      [N, 'Şükrü başını sallıyor. “Her ay” diyor. “Necati Abi’ye söyleme dedi. Adam utanır.” Parayı almıyor; sayfayı kapatıp defteri koltuğunun altına sıkıştırıyor.', 'v9_veresiye_sor']],
      next: 'i2' },

    i2: { set: 'apartman', mood: 'apartman', on: ['haldun', 'gulsen'], lines: [
      [N, 'Öğleden sonra 4 numaranın kapısı ardına kadar açık. Haldun takım elbise giymiş, bıyığının yarısını kesmiş; öbür yarısını keserken vazgeçmiş.'],
      [N, 'Elinde küçük, kadife bir kutu var. Gülşen salonun ortasında, saçı bembeyaz; bugün hiç boyamamış, beyaz boyamış.'],
      ['haldun', 'Yirmi dört yıl önce aldığım yüzüğü rehinden çıkardım. Plaka parasıyla. Plaka bekler.'],
      ['haldun', 'Evlen benimle Gülşen. Yine. Bu sefer kavga etmeden.'],
      [N, 'Gülşen kutuya bakıyor, sonra Haldun’a. Sonra sana.'],
      ['gulsen', 'Evet. Tabii evet. İki sene önce de evet diyecektim, sen sormadın.', 'k3_haldun_soyle'],
      ['gulsen', 'Bana iki ayrı daire istedin ama Haldun. Şimdi bir yüzük. Hangisi doğru?', 'k3_haldun_sakla']],
      ipucu: 'Gülşen sana bakıyor. Senin sözün, bu yüzüğün parmağa girip girmeyeceğini etkileyebilir.',
      tepki: [{ satir: 3, secenekler: [{ t: 'Oha!', y: 1, cevap: 'Oha ne? Destek ol!' }, { t: '(alkışla)', y: 1 }] }],
      choices: [
        { t: '“Abla, iki kapı, bir daire, bir yüzük. Bence hepsi doğru.”', to: 'i2b', set: 'yuzuk_destek', guven: { komsu: +1 } },
        { t: '“Haldun Abi, yarım bıyığı da kes, o zaman konuşuruz.”', to: 'i2b', set: 'yuzuk_espri' },
        { t: 'Kapıyı yavaşça çekip çık. Bu onların anı.', to: 'i2b', set: 'yuzuk_cik' }] },

    i2b: { set: 'apartman', mood: 'apartman', on: ['necati'], lines: [
      [N, 'Gülşen gülüyor ve elini uzatıyor. Yüzük biraz dar geliyor; Haldun zorlamıyor, Gülşen kendi itiyor.', 'yuzuk_destek'],
      [N, 'Herkes gülüyor. Haldun lavaboya koşup bıyığının öbür yarısını da kesiyor. Döndüğünde Gülşen elini uzatmış bekliyor.', 'yuzuk_espri'],
      [N, 'Kapıyı çekiyorsun. Merdivende bir süre bekliyorsun. İçeriden Gülşen’in kahkahası geliyor, sonra sessizlik.', 'yuzuk_cik'],
      [N, 'Necati Bey seni sahanlıkta bekliyor. Kırmızı kaplı defter elinde, son sayfası açık.'],
      ['necati', 'Kasada iki bin dört yüz lira kaldı. Hepsini bu akşamki sofraya. Son satırı ben yazdım, imzasını sen at.'],
      [N, 'Buzdolabının üstündeki İCRA zarfı yok. Serkan borcu yapılandırmış; aylık bir taksit, dükkânın kirasından.', 'k7_protokol_ortak'],
      [N, 'Buzdolabının üstündeki İCRA zarfı yok. Serkan borcu yapılandırmış; babası bir daha Tuncay Bey’e baş eğmeyecek.', 'k7_protokol_yirt'],
      [N, 'Buzdolabının üstündeki İCRA zarfı hâlâ duruyor. Protokol de defterin kapağında, Necati Bey ikisine de dokunmuyor.', 'k7_protokol_koz'],
      ['necati', 'Yeni binanın bir yöneticisi lazım. Bu akşam seçeceğiz. Benim aday olmam doğru mu, sen söyle.']],
      ipucu: 'Bu binayı kimin yöneteceği bu akşam belli olacak. Senin önerin, yeni binada kimin defteri tutacağını belirler.',
      choices: [
        { t: '“Ben aday olacağım Necati Bey. Siz de yardımcım olun.”', to: 'i2c', set: 'k9_aday_ol', guven: { komsu: +1 }, adim: 'd9_bosalt.secim',
          buyuk: 'Yeni binanın yöneticiliğine adaysın. Bina sana oy verecek mi?' },
        { t: '“Gülşen Abla olsun. Bu binayı en iyi o tanıyor.”', to: 'i2c', set: 'k9_aday_gulsen', guven: { komsu: +1 }, adim: 'd9_bosalt.secim',
          buyuk: 'Yöneticiliğe Gülşen’i önerdin.' },
        { t: '“Siz devam edin. Ama defter herkesin önünde açık olsun.”', to: 'i2c', set: 'k9_aday_necati', adim: 'd9_bosalt.secim',
          buyuk: 'Necati Bey yönetici kalacak, defteri herkesin önünde.' }] },

    i2c: { set: 'apartman', mood: 'apartman', on: ['necati', 'gulsen'], lines: [
      [N, 'Necati Bey telefonunu çıkarıyor, grubun ayarlarını açıyor. “Grubun adını da değiştirelim” diyor. “Yeni bina, yeni ad.”'],
      ['gulsen', 'Ben bir şey önereyim: “Saç Bitirme Kooperatifi.” Bu binada kimsenin saçı kalmadı, benim boyalarım dahil.'],
      ['necati', 'Ciddi bir şey olsun. “Nilüfer Yeniden” mesela.'],
      [N, 'İkisi de sana bakıyor. Girişteki belediye kâğıdının altındaki kurşun kalem yazı aklına geliyor.']],
      ipucu: 'Grubun adı yeni binada her sabah ekrana düşecek. Ne koyduğun, binanın kendini nasıl gördüğünü söyleyecek.',
      choices: [
        { t: '“Nilüfer Yeniden.”', to: 'i2x', set: 'grup_yeniden' },
        { t: '“Biz de Riskliyiz.”', to: 'i2x', set: 'grup_riskli', guven: { komsu: +1 } },
        { t: '“Saç Bitirme Kooperatifi.”', to: 'i2x', set: 'grup_sac' }] },

    i2x: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      [N, 'Necati Bey grubun adını değiştiriyor. Doğan Bey anında yazıyor: “NİLÜFER YENİDEN! GÜZEL!”', 'grup_yeniden'],
      [N, 'Necati Bey bir an duraksıyor, sonra yazıyor. Grubun yeni adı ekranda beliriyor; Gülşen alkışlıyor.', 'grup_riskli'],
      [N, 'Necati Bey iç çekip yazıyor. Doğan Bey büyük harflerle soruyor: “BEN DE Mİ DAHİLİM?” Gülşen “Sen en başta” diyor.', 'grup_sac'],
      [N, 'Akşam altı. Mutfakta musluk bir hırıldıyor ve kuruyor. Su gece yarısı kesilecekti; altı saat erken kesilmiş.'],
      [N, 'Aşağıdan teyzenin sesi geliyor: dolmaların yarısı ocakta, yarısı tepside, pirinç daha ıslanmamış.'],
      ['hayriye', 'Yavrum! Su yok! Kırk sene bu binada dolma yaptım, bir kere su kesilmedi. Bugün mü?']],
      soru: 'Su erken kesildi. Ne yapıyorsun?',
      ipucu: 'Son sofra bir tencere suya bakıyor. Kime koştuğun, akşamın havasını belirler.',
      choices: [
        { t: '2 numaranın kapısını çal, öğrencilerin bidonlarını iste.', to: 'i2y', set: 'v9_su_ogrenci' },
        { t: 'Haldun’la taksiye atla, parktaki çeşmeden su taşı.', to: 'i2y', set: 'v9_su_cesme' },
        { t: 'Belediyeyi ara, şikâyet et.', to: 'i2y', set: 'v9_su_belediye' }] },

    i2y: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      [N, 'Öğrenciler dört bidonla iniyor; sınav haftası için doldurdukları sular. Biri teyzenin pirincini yıkarken “Anatomi bitti, dolma başladı” diyor.', 'v9_su_ogrenci'],
      [N, 'Haldun taksiyi çeşmenin dibine yanaştırıyor. On iki şişe dolduruyorsunuz; taksimetreyi açmıyor. Dönüşte bagajdan su sızıyor, Haldun “Kurur” diyor.', 'v9_su_cesme'],
      [N, 'Belediyenin hattında yirmi dakika bekliyorsun; arka planda aynı müzik. Sonunda biri açıp “Kentsel dönüşüm kapsamında planlı kesinti” diyor. Teyze bu arada komşulardan su toplamış bile.', 'v9_su_belediye'],
      [N, 'Dolmalar yetişiyor. Teyze son tencerenin kapağını kapatıp terini siliyor.']],
      next: 'i3' },

    i3: { set: 'bahce', mood: 'gece', on: ['hayriye', 'gulsen', 'haldun', 'necati'], lines: [
      [N, 'Necati Bey defterin yeni bir sayfasına yazıyor: “Aday: 5 numara. Yardımcı: N.A.” Altını bir kez çiziyor.', 'k9_aday_ol'],
      [N, 'Necati Bey defterin yeni bir sayfasına yazıyor: “Aday: Gülşen Kaya.” Sonra düzeltiyor: “Gülşen Yılmaz Kaya.”', 'k9_aday_gulsen'],
      [N, 'Necati Bey başını sallıyor. Defterin kapağını açıp herkesin görebileceği şekilde sehpaya bırakıyor.', 'k9_aday_necati'],
      [N, 'Akşam sekiz. Bahçede son sofra. Teyzenin dolmaları, Usta Arşak’ın gönderdiği pasta ve Necati Bey’in kırk yıllık bir şişesi.'],
      [N, 'Pastanın üstünde şekerden bir apartman var, yedi pencereli. Çatısında şekerden küçük bir kedi oturuyor.'],
      ['necati', 'Bu şişe Fatma’nın vişne likörü. Kırk yıl önce yaptı, “Önemli bir gün açarız” dedi. Önemli gün bugün.'],
      [N, 'Ablan sofranın ucunda, Hayriye Teyze’nin yanında oturuyor; dantel örtü dizinde.', 'tulay>=3'],
      ['hayriye', 'Konuşma yapsın biri. Yaşlılar ağlar, gençler konuşsun.']],
      ipucu: 'Bu sofrada söyleyeceğin birkaç cümle, bu binanın son gecesinde kalacak.',
      choices: [
        { t: 'Kadehini kaldır: “Anneme. Bu bahçede her perşembe kahve içen kadına.”', to: 'i3m', set: 'konusma_anne', guven: { komsu: +1 } },
        { t: '“Bu binaya. Riskliydik ama birbirimize yaslanmayı bildik.”', to: 'i3m', set: 'konusma_bina', guven: { komsu: +1 } },
        { t: '“Ben konuşamam. Muhtar konuşsun.” Kediyi kaldır.', to: 'i3m', set: 'konusma_muhtar' }] },

    i3m: { set: 'bahce', mood: 'gece', on: ['melek', 'hayriye'], lines: [
      [N, 'Teyze kadehini kaldırıyor ama içmiyor. “Perşembe” diyor. “Az şekerli.” Bütün sofra bir an susuyor.', 'konusma_anne'],
      [N, 'Haldun “Yaslanmayı bildik!” diye bağırıyor, kadehini Gülşen’inkine çarpıyor. Herkes kadeh tokuşturuyor.', 'konusma_bina'],
      [N, 'Muhtar havaya kalkınca miyavlıyor. Bütün sofra kahkahaya boğuluyor; Necati Bey bile.', 'konusma_muhtar'],
      [N, 'Bahçe kapısı gıcırdıyor. Melek Teyze elinde bir tencereyle duruyor; Yenibosna’dan iki otobüs değiştirip gelmiş.'],
      ['melek', 'Baran söyledi, son geceniz diye. Bizim binanın son gecesini kimse kutlamadı. Sizinkini kutlayalım bari.'],
      [N, 'Tencerede içli köfte var. Hayriye Teyze ayağa kalkıp Melek Teyze’ye kendi taburesini veriyor; bunu ilk kez yapıyor.'],
      ['melek', 'Kuzum, sen bana bir söz vermiştin. Peçeteyi hatırlıyor musun?']],
      ipucu: 'Melek Teyze’nin beş yılı bu sofraya oturdu. Ona ne söylediğin, iki binanın hikâyesini birbirine bağlayabilir.',
      choices: [
        { t: '“Hatırlıyorum teyze. Bu bina o kâğıdı böyle imzalamayacak.”', to: 'i4', set: 'melek_soz_tut', guven: { komsu: +1 } },
        { t: '“Bu gece kimse imza konuşmasın. Otur teyze, ye.”', to: 'i4', set: 'melek_otur' },
        { t: 'Baran’ı çağır: “Teyzen geldi.”', to: 'i4', set: 'melek_baran', guven: { baran: +1 } }] },

    i4: { set: 'bahce', mood: 'gece', on: ['hayriye', 'dogan?!k7_dogan_sat', 'gulsen'], lines: [
      [N, 'Melek Teyze başını sallıyor, içli köfteleri tabaklara dağıtmaya başlıyor. “Yemeden imza da olmaz zaten” diyor.', 'melek_soz_tut'],
      [N, 'Melek Teyze gülüyor. Hayriye Teyze’yle yan yana oturup ilk lokmayı birlikte alıyorlar; iki kadın aynı anda “Tuzu az” diyor.', 'melek_otur'],
      [N, 'Baran çatıdan koşarak iniyor. Teyzesine sarılınca Melek Teyze’nin tenceresi neredeyse devriliyor; Haldun son anda tutuyor.', 'melek_baran'],
      [N, 'Doğan Bey dut ağacının altında teyzenin yanına oturuyor. Cebinden 1972’nin pantolonunu değil, bir kâğıt çıkarıyor.', '!k7_dogan_sat'],
      [N, 'Doğan Bey Antalya’dan görüntülü arıyor. Telefonu teyzenin elinde, dut ağacına dayalı.', 'k7_dogan_sat'],
      [N, 'Doğan Bey teyzeye bir komşuluk teklifi okuyor: yeni binada aynı kata, yan yana iki daire. “Bu sefer evlenme teklifi değil” diyor. “Komşuluk.”'],
      ['hayriye', 'Komşuluk mu? Elli yıl bekledin, komşuluk mu? Tamam. Kabul. Ama kapını kapalı tutma.'],
      [N, 'Saat on bire geliyor. Bahçe kapısında bir siluet beliriyor: Tuncay Bey, elinde bir dosya ve bir torba.']],
      next: 'i5' },

    i5: { set: 'bahce', mood: 'gergin', on: ['tuncay', 'hayriye', 'necati', 'haldun'], lines: [
      ['tuncay', 'Kırk sekiz saat doldu. Ayaz ortaklık yazısını vermedi. Ben de veremem.', 'k8_yol_tuncay'],
      ['tuncay', 'Ayaz’ın devir belgesinde benim imzam eksik. Bu gece atmazsam sabah yok.', 'k8_yol_ayaz'],
      ['tuncay', 'Kooperatifin kredisi bir belge eksik dedi banka. Ben bir yol daha gösterebilirim.', 'k8_yol_koop']],
      next: 'i5_t' },

    i5_t: { set: 'bahce', mood: 'gergin', on: ['tuncay', 'hayriye', 'necati', 'haldun'], lines: [
      [N, 'Dosyayı açıyor: Versiyon beş, olduğu gibi. Yanına yedi zarf diziyor; her birinin üstünde bir daire numarası var.'],
      ['tuncay', 'İmza primi. Herkesin derdine göre. Haldun Abi’ye plaka. Necati Abi’ye borcun kalanı. Hayriye Ablaya yedi numaranın tapusu, Baran’ın adına.'],
      ['tuncay', 'Sabah sekizde kamyonlar geliyor. Ya bu gece imza, ya hiç.'],
      [N, 'Necati Bey defterin kapağından protokolü çıkarıyor, masaya koyuyor: “Bunu da okuyalım mı Tuncay Bey, herkesin önünde?”', 'k7_protokol_koz'],
      [N, 'Tuncay Bey sana dönüyor. “Seninki zaten cebinde” diyor, alçak sesle.', 'k4_rusvet_kabul']],
      ipucu: 'Yedi zarf, yedi dert. Bu gece verdiğin cevap, sabah kamyonların ne için geleceğini belirleyecek.',
      tepki: [{ satir: 1, secenekler: [{ t: '(zarflara bak)', y: 0 }, { t: 'Bu mu?', y: 0, cevap: 'Bu. Başka bir şeyim kalmadı.' }] }],
      choices: [
        { t: 'Zarfları toplayıp ona geri ver. “Bu bina zarfla imza atmaz.”', to: 'i5b', set: 'k9_zarf_ret', guven: { komsu: +1 }, adim: 'd9_bosalt.zarf',
          buyuk: 'Zarfları Tuncay Bey’e geri verdin. Bütün bahçenin önünde.' },
        { t: '“Herkes kendi zarfına kendisi karar versin. Sabah görürüz.”', to: 'i5b', set: 'k9_zarf_serbest', adim: 'd9_bosalt.zarf',
          buyuk: 'Zarfları herkese bıraktın. Sabaha kaç zarfın eksik olacağını bilmiyorsun.' },
        { t: 'Kendi zarfını al. “Sabah konuşalım Tuncay Bey.”', to: 'i5b', set: ['k9_zarf_al', 'ruhsat_kapi'], guven: { komsu: -1 }, adim: 'd9_bosalt.zarf',
          buyuk: 'Beş numaranın zarfını aldın. Tuncay Bey sabah imzanı bekliyor.' }] },

    i5b: { set: 'bahce', mood: 'gece', on: ['tuncay', 'hayriye', 'haldun'], lines: [
      [N, 'Zarfları üst üste koyup Tuncay Bey’in eline veriyorsun. Haldun kendi zarfına bir an bakıyor, sonra elini çekiyor. Teyze kendininkine bakmıyor bile.', 'k9_zarf_ret'],
      [N, 'Zarflar masada kalıyor. Kimse dokunmuyor; sonra Necati Bey kalkıp kendi zarfını alıyor, açmadan cebine koyuyor.', 'k9_zarf_serbest'],
      [N, 'Zarfı alıp cebine koyuyorsun. Gülşen sana bakıyor; bakışında hiçbir şey yok, bu en kötüsü.', 'k9_zarf_al'],
      ['hayriye', 'Baran’ın tapusunu zarfla mı vereceksin Tuncay? Nevin’in oğlunu bir zarfa mı koydun?'],
      [N, 'Tuncay Bey bir an teyzeye bakıyor. Sonra zarfları değil, dosyasını alıp bahçe kapısına yürüyor. Kapıda duruyor.'],
      ['tuncay', 'Sabah sekiz. Kaldırımda olacağım.']],
      next: 'i5c' },

    i5c: { set: 'bahce', mood: 'gece', on: ['haldun', 'gulsen'], lines: [
      [N, 'Tuncay Bey gittikten sonra Haldun dut ağacının altında tek başına kalıyor. Elinde bir zarf var; üstünde “4” yazıyor.', 'k9_zarf_serbest'],
      [N, 'Tuncay Bey gittikten sonra Haldun dut ağacının altında tek başına kalıyor. Zarfı geri vermiş, ama eli hâlâ cebinde.', 'k9_zarf_ret'],
      [N, 'Tuncay Bey gittikten sonra Haldun dut ağacının altında tek başına kalıyor. Senin zarfını aldığını görmüş; kendi zarfına bakıyor.', 'k9_zarf_al'],
      ['haldun', 'Yirmi yıl başkasının plakasında. Bir zarf, bir imza. Kendi taksim. Sen olsan ne yapardın?'],
      [N, 'Gülşen balkondan seslenmiyor, ama ışığı yanık. Bekliyor.']],
      ipucu: 'Haldun’un yirmi yıllık hayali bir zarfın içinde. Ona söyleyeceğin, sabah kimin elinde kalem olacağını etkileyebilir.',
      choices: [
        { t: '“Plakayı zarfla değil, kooperatifin dükkânından alırız abi. Bekle.”', to: 'i6', set: 'haldun_bekle', guven: { komsu: +1 } },
        { t: '“Gülşen Abla’ya sor. Yüzük takarken sormadın, şimdi sor.”', to: 'i6', set: 'haldun_gulsen' },
        { t: '“Sen bilirsin abi.”', to: 'i6', set: 'haldun_sen' }] },

    i6: { set: 'bahce', mood: 'gece', on: ['haldun', 'gulsen?haldun_gulsen'], lines: [
      [N, 'Haldun başını sallıyor, zarfı ağacın kovuğuna sokuyor. “Sabaha kadar burada dursun” diyor. “Ağaç karar versin.”', 'haldun_bekle'],
      [N, 'Haldun balkona bakıyor. “Gülşen!” diye sesleniyor. Gülşen iniyor. İkisi zarfı aralarına alıp konuşuyor; sesleri yükselmiyor.', 'haldun_gulsen'],
      [N, 'Haldun omuz silkiyor. Zarfı cebine koyup içeri giriyor; kapıyı yavaşça kapatıyor.', 'haldun_sen']],
      next: 'i6_t' },

    i6_t: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      [N, 'Gece yarısına yarım saat var. Çatı katına çıkıyorsun; Baran’ın kapısı açık, oda neredeyse boş.'],
      [N, 'Pencerenin pervazına bıçakla küçük harflerle kazınmış: “B. 2024.” Köşede ahşap bir hamur teknesi duruyor; Nevin’in teknesi.'],
      ['baran', 'Teknenin içinde annemin elinin izi var, bak. Hamuru hep aynı yerden yoğururmuş.'],
      ['baran', 'Pazartesi biletim var. İzmir. Dönüşü açık. Sana bir şey vereceğim.', 'k6_izmir_git'],
      [N, 'Baran cebinden ikinci bir bilet çıkarıyor: İstanbul–İzmir, aynı gün, aynı saat. Adına değil, açık.', 'k6_izmir_git'],
      ['baran', 'Kalıyorum, biliyorsun. Ama babam Yenibosna diyor, kooperatif mühendis diyor. Ben kendi binamı yapmak istiyorum.', 'k6_izmir_kal'],
      [N, 'Teknenin kenarına oturuyorsunuz. Aşağıdan bahçenin sesleri geliyor; biri Doğan Bey’in gitarını akort etmeye çalışıyor.']],
      ipucu: 'Baran sana bir şey uzattı ya da uzatmak üzere. Bu gece ne dediğin, sabah onun yanında nerede duracağını belirleyecek.',
      tepki: [{ satir: 2, secenekler: [{ t: '(teknenin izine dokun)', y: 1 }, { t: '(Baran’a bak)', y: 1 }] }],
      choices: [
        { t: '“Sabah, kaldırımda cevap vereceğim. Söz.”', to: 'i7', set: 'cati_soz', guven: { baran: +1 } },
        { t: 'Teknenin içine, annesinin elinin izine elini koy.', to: 'i7', set: 'cati_iz', guven: { baran: +1 } },
        { t: '“Önce bu gece. Sonra her şey.” Onu aşağı, bahçeye çek.', to: 'i7', set: 'cati_bahce' }] },

    i7: { set: 'sokak', mood: 'gece', on: ['hayriye', 'baran', 'gulsen', 'haldun'], lines: [
      [N, 'Baran başını sallıyor. Bileti teknenin içine koyuyor. “Burada dursun” diyor, “sabaha kadar.”', 'cati_soz'],
      [N, 'Elin teknenin içinde, Baran’ın eli seninkinin üstünde. Hamurun izleri parmaklarının altında pürüzlü.', 'cati_iz'],
      [N, 'Merdivenden koşarak iniyorsunuz. Bahçeye vardığınızda Doğan Bey gitarı akort etmiş; ilk şarkıyı Baran söylüyor, annesinin şarkısını.', 'cati_bahce'],
      [N, 'Gece yarısı. Işıklar sönüyor. Binada önce buzdolabının sesi kesiliyor, sonra merdivenin otomatiği.'],
      [N, 'Herkes kaldırıma çıkıyor. Bakkal Şükrü kepengini yarıya indirmiş, bir kasa gazozu kaldırıma koyuyor: “Benden.”'],
      [N, 'Giriş kapısında belediyenin kâğıdı hâlâ asılı. Altındaki kurşun kalem yazı: “Biz de riskliyiz.”'],
      ['hayriye', 'Onu ben yazdım. Altına bir şey yazın da tamam olsun.'],
      [N, 'Teyze kalemi sana uzatıyor. Arkanda yedi dairenin insanları, ellerinde gazoz şişeleri, bekliyor.']],
      sure: 10,
      ipucu: 'Bu binanın son gecesinde bir hareket yapacaksın. Kimse unutmayacak.',
      choices: [
        { t: 'Altına yaz: “Ve yeniden yapılırız.”', to: 'i8', set: 'son_duvar', guven: { komsu: +1 } },
        { t: 'Bahçeden bir dut yaprağı koparıp takvimin arasına koy.', to: 'i8', set: 'son_yaprak' },
        { t: 'Teyzenin taburesini kaldırıma getir, teyzeyi oturt.', to: 'i8', set: 'son_tabure', varsayilan: true }] },

    i8: { set: 'sokak', mood: 'safak', on: ['tuncay', 'hayriye', 'baran'], son: true, lines: [
      [N, 'Yazıyorsun. Gülşen arkadan okuyor, sesli: “Ve yeniden yapılırız.” Biri alkışlıyor, sonra herkes.', 'son_duvar'],
      [N, 'Yaprağı takvimin bugünkü sayfasına koyuyorsun. Teyze “Babam o ağacı bunun için dikti herhalde” diyor.', 'son_yaprak'],
      [N, 'Teyze taburesine oturuyor, kaldırımın ortasına. “Sabaha kadar buradayım” diyor. Kimse ona hayır demiyor.', 'son_tabure'],
      [N, 'Gece kaldırımda geçiyor. Kimse içeri girmiyor; girilecek bir içerisi kalmadı.'],
      [N, 'Doğan Bey gitarı akort ediyor, bu sefer doğru. Muhtar teyzenin kucağından inip kaldırımın ortasında uyuyor.'],
      [N, 'Saat üçte Şükrü kepengi tamamen indiriyor, sonra geri dönüp bir termos çay bırakıyor.'],
      [N, 'Termosun yanına bir de katlanmış kâğıt koyuyor: annenin veresiye sayfası, çarpısıyla. “Sende dursun” diyor.', 'v9_veresiye_ode'],
      [N, 'Sabah 07.50. Sokağın başında iki kamyon beliriyor, arkalarında siyah bir araba.'],
      [N, 'Kaldırımda insanlar birer birer doğruluyor. Teyze taburesinden kalkmıyor; Muhtar kucağında, gözleri açık.'],
      [N, 'Tuncay Bey arabadan iniyor. Gece uyumamış; kravatı yok, ceketi koluna asılı.'],
      ['tuncay', 'Bugün imza ya da hiç.']],
      gelecek: 'Kaldırımda iki kamyon, bir siyah araba ve bir taksi. Kalem kimin elinde?' }
  }
};
