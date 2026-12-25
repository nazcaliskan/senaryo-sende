import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Bölüm 9: "Kapanış Gecesi" (2026-12 yeniden yazım). Kanon ve karar omurgası: docs/MASLAK_KANON.md
// Mekânlar: kafe, sokak (Kristal Kule önü), ofis (Netra, 23. kat), ev.
// Okunan: k8_kapora_ver / k8_kapora_deniz, k8_firat_*, eda_kasim, sarp (ölçer), k6_sarp_affet, delil_prim, k6_prim_al, k3_ilan_paylas.
// Büyük kararlar: k9_gece_gir / k9_gece_disarida · k9_ifsa_yayinla / k9_etik_bildir / k9_ifsa_sil
// Öteki bayraklar: sarp_red / sarp_girdi, acik_savas (ifşa), delil_kasim (Eda'nın fotoğrafları).
// Mini oyunlar: g9sohbet (sohbet), g9kanit (kanıt). Görev m9_gece.

export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  onceki: [
    ['Fırat’ı kabul ettin. Yedi Aralık’ta başlıyorsun.', 'k8_firat_kabul'],
    ['Fırat’ı reddettin.', 'k8_firat_ret'],
    ['Rıza Bey’e kaporayı Deniz’e sormadan gönderdin.', 'k8_kapora_ver'],
    ['Kaporayı Deniz’le birlikte gönderdiniz.', 'k8_kapora_deniz'],
    ['Kaporayı vermedin.', 'k8_kapora_yok'],
    ['Eda kapanış gecesi onay ekranlarının fotoğrafını çekecek.', 'eda_kasim'],
    ['Hakan Bey kapanış gecesi için Sıfırıncı Kat’tan on iki latte istedi.']],
  gorevler: [
    { id: 'm9_gece', ad: 'Gece yarısını kaçırma', alt: 'Kasım kapanışında ne olduğunu biri görmeli. Gördüğünü de kanıtlayabilmeli.',
      adimlar: [{ id: 'eda', ad: 'Eda’yla haberleş' }, { id: 'sarp', ad: 'Sarp’ın kararını gör' }, { id: 'deniz', ad: 'Deniz’e gecenin delilini göster' }], gerek: 2,
      odul: { not: 'Gece yarısını kaçırmadın.' } }],
  nodes: {
    g9soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gecenin on biri. Bir tepsinin üstünde on iki karton bardak hafifçe titriyor.'],
      [N, 'Kristal Kule’nin yirmi üçüncü katı, bütün binada ışığı yanan tek kat.']],
      next: 'i0' },

    i0: { set: 'kafe', bolum: 'Bölüm 9 · Kapanış Gecesi', mood: 'gece', on: ['yusuf'], soru: 'Tepsiyi kim götürüyor?', lines: [
      [N, 'Otuz Kasım, pazartesi, saat on biri yirmi geçiyor. Sıfırıncı Kat’ın kepengi yarıya kadar inik. Yusuf on iki latte hazırlıyor.'],
      ['yusuf', 'Hakan Bey’inki duble, sütü az. Kenarına bir şey yazayım mı, diye düşündüm. Yazmadım.'],
      [N, 'Siyah önlük senin üstünde. Kapora yattığından beri tezgâhın arkasına geçmek sana tuhaf gelmiyor.', 'k8_kapora_ver'],
      [N, 'Siyah önlük senin üstünde. Deniz sabah “Yakışıyor,” demişti.', 'k8_kapora_deniz'],
      [N, 'Kapının önünde sokak köpeği Müdür yatıyor. Karşıda, Kristal Kule’nin lobisinde gece güvenliği Ramazan Abi termosundan çay dolduruyor.'],
      [N, 'Tepsiyi biri götürecek. Ramazan Abi gelen herkesi ziyaretçi defterine tam adıyla yazar.'],
      ['yusuf', 'Ben götürürüm hocam. Ya da siz. Siz götürürseniz Hakan Bey sizi görür.']],
      ipucu: 'İçeri girersen her şeyi kendi gözünle görürsün. Ama adın deftere yazılır.',
      choices: [
        { t: '“Ben götürürüm.” Tepsiyi al.', to: 'i0b', set: 'k9_gece_gir', adim: 'm9_gece.sarp',
          buyuk: 'Kapanış gecesi yirmi üçüncü kata kendin çıktın. Adın ziyaretçi defterinde.' },
        { t: '“Sen götür Yusuf. Ben buradan bakacağım.”', to: 'i0b', set: 'k9_gece_disarida',
          buyuk: 'Kapanış gecesini kafenin camından izledin. Adın hiçbir defterde yok.' }] },

    i0b: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Lobide Ramazan Abi defteri sana çeviriyor. Tam adını yazıyorsun. Altı yıl boyunca bir kez bile “iyi akşamlar” dememişti; bu gece diyor.', 'k9_gece_gir'],
      [N, 'Asansörün aynasında önlüklü hâlini görüyorsun. Elin titrediği için bardaklar tepside tıkırdıyor.', 'k9_gece_gir'],
      [N, 'Yusuf tepsiyle karşıya geçiyor. Sen kafenin camının önüne bir tabure çekip yirmi üçüncü katın ışığına bakıyorsun.', 'k9_gece_disarida'],
      [N, 'Telefonun titriyor. Eda yazıyor.']],
      next: 'g9sohbet' },

    g9sohbet: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Eda yirmi üçüncü kattan, masasının altından yazıyor.']],
      ipucu: 'Eda korkuyor. Ona cesaret mi vereceksin, dikkat mi?',
      oyun: { tur: 'sohbet', kim: 'eda', soru: 'Eda yukarıdan yazıyor.', akis: [
        ['eda', 'pizza geldi. sucuklu söylemişler mantarlı gelmiş. hakan bağırıyor'],
        ['eda', 'sarp ekranın başında. sisteme giriş ekranı açık. 60 sözleşme hazır'],
        { secenek: [
          { t: 'Sen iyi misin?', y: 1, cevap: [['eda', 'elim titriyor ama iyiyim']] },
          { t: 'Ekranı görebiliyor musun?', y: 0, cevap: [['eda', 'yandan. sarpın arkasındayım']] },
          { t: 'Çabuk ol Eda.', y: -1, cevap: [['eda', 'tamam ya baskı yapma']] }] },
        ['eda', 'sarp hakana bir şey diyor. bekle']] },
      choices: [
        { t: 'Eda’yla aranızda ip var.', to: 'i1', sonuc: 'iyi', set: 'g9_eda_yakin', adim: 'm9_gece.eda' },
        { t: 'Eda gergin.', to: 'i1', set: 'g9_eda_gergin' }] },

    i1: { route: [['k9_gece_gir', 'i1g'], ['', 'i1d']] },

    i1g: { set: 'ofis', mood: 'gece', on: ['hakan', 'sarp', 'eda'], soru: 'Fotoğrafı çekiyor musun?', lines: [
      [N, 'Yirmi üçüncü kat pizza ve yorgunluk kokuyor. Halıda bir parça peynir; biri basmış.'],
      [N, 'Hakan Bey seni görünce gülümsemesi yüzünde donup kalıyor. Sonra önlüğüne bakıyor.'],
      ['hakan', 'Sen mi? Ha... Kafe senin mi oldu? Hayırlı olsun. Koy şuraya.'],
      [N, 'Tepsiyi Hakan Bey’in masasına bırakırken ekranına bakıyorsun. Açık bir tablo: “Yıllık Prim Simülasyonu. Brüt.” En üst satırda onun adı.'],
      [N, 'Telefonun önlüğünün cebinde. Hakan Bey bardakları dağıtmak için arkasını dönüyor.']],
      ipucu: 'Bu ekranı ikinci kez görmeyeceksin.',
      choices: [
        { t: 'Telefonu çıkar, ekranın fotoğrafını çek.', to: 'i2', set: 'sim_foto', delil: 'prim', if: '!delil_prim' },
        { t: 'Bakma. Bardakları dağıt.', to: 'i2', set: 'sim_birak' }] },

    i1d: { set: 'kafe', mood: 'gece', on: ['yusuf'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Camın arkasından yirmi üçüncü katın pencerelerini görebiliyorsun ama içerisini seçemiyorsun. Gölgeler bir oraya bir buraya gidiyor.'],
      [N, 'Sonra bir pencerede biri üç kez el sallıyor. Eda. Kararlaştırdığınız bir işaret yoktu, ama ne demek istediğini anlıyorsun: bir şey olmak üzere.'],
      [N, 'Yusuf tepsiyi bırakıp dönmüş, nefes nefese. “Hakan Bey bana bahşiş verdi,” diyor. “Sarp Bey de bana bir şey söyledi: Ona söyle, dedi. Kaydetmeyeceğim.”', 'sarp>=4']],
      ipucu: 'Uzaktan da bir şey yapabilirsin. Ama ne yaptığın Sarp’a ulaşır mı, bilemezsin.',
      choices: [
        { t: 'Sarp’a yaz: “Kaydetme. Ne olursa olsun yanındayım.”', to: 'i2', set: 'sarp_mesaj', guven: { sarp: +1 } },
        { t: 'Bir şey yapma. Bekle.', to: 'i2', set: 'bekle_cam' }] },

    i2: { route: [['sarp>=4', 'i2red'], ['k9_gece_gir', 'i2g'], ['', 'i2girdi']] },
    i2g: { route: [['sarp>=3', 'i2red'], ['', 'i2girdi']] },

    i2red: { set: 'ofis', mood: 'gece', on: ['hakan?k9_gece_gir', 'sarp?k9_gece_gir'], soru: 'Sarp’a ne yapıyorsun?', lines: [
      [N, 'Sarp ekranın başından kalkıyor. Elini klavyeden çekiyor ve Hakan Bey’e dönüyor.', 'k9_gece_gir'],
      ['sarp', 'Ben bunu kaydetmeyeceğim Hakan Bey. Benim adımla yalan ödemem.', 'k9_gece_gir'],
      [N, 'Odada kimse kımıldamıyor. Hakan Bey bir süre Sarp’a bakıyor, sonra kendi masasına geçip oturuyor.', 'k9_gece_gir'],
      [N, 'Eda’dan bir mesaj: “sarp reddetti!! hakan kendi kullanıcısıyla giriyor. hakan.akin. saat 23.06.”', 'k9_gece_disarida'],
      [N, 'Altmış sözleşme on beş dakikada sisteme giriyor. Her birinin altında aynı kullanıcı adı: hakan.akin.']],
      ipucu: 'Sarp bu gece bir şey kaybetti. Ne kazandığını ona sen söyleyebilirsin.',
      choices: [
        { t: 'Sarp’a başınla selam ver.', to: 'i3', set: 'sarp_red', guven: { sarp: +1 }, adim: 'm9_gece.sarp' },
        { t: 'Hiçbir şey yapma, olanı aklına kaydet.', to: 'i3', set: 'sarp_red' }] },

    i2girdi: { set: 'ofis', mood: 'gece', on: ['hakan?k9_gece_gir', 'sarp?k9_gece_gir'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Sarp bir an duraksıyor, Hakan Bey omzuna dokunuyor ve Sarp yazmaya başlıyor. Altmış sözleşme, Sarp’ın kullanıcı adıyla.', 'k9_gece_gir'],
      [N, 'Eda’dan bir mesaj: “sarp giriyor. kendi adıyla. ağlayacağım.”', 'k9_gece_disarida'],
      [N, 'Ama finansın onay ekranında her sözleşmenin altında bir satır daha beliriyor. Sistem kendisi yazıyor: “Talimat veren: hakan.akin.” Eda bunu biliyordu.'],
      [N, 'Sarp son sözleşmeyi girince başını masaya koyuyor. Kimse ona bakmıyor.']],
      ipucu: 'Sarp yaptı. Ama sistem kimin istediğini yazdı.',
      choices: [
        { t: 'Sarp’a yaz: “Talimat satırını gördüm. Suç senin değil.”', to: 'i3', set: 'sarp_girdi', guven: { sarp: +1 } },
        { t: 'Bir şey yazma.', to: 'i3', set: 'sarp_girdi' }] },

    i3: { route: [['eda_kasim', 'i3e'], ['', 'i4']] },

    i3e: { set: 'sokak', mood: 'gece', delil: 'kasim', lines: [
      [N, 'Eda’dan art arda on iki fotoğraf geliyor. Onay ekranları, saatleri ve talimat satırları. Fotoğrafların birinde Eda’nın dizi görünüyor.'],
      [N, 'Son mesaj: “bitti. çıkıyorum. bir daha bunu yapmam.”']],
      next: 'i4' },

    i4: { set: 'kafe', mood: 'gece', on: ['yusuf'], lines: [
      [N, 'Gece yarısına doğru Hakan Bey on iki latte’yi kendi kartıyla ödüyor. Yusuf fişi sana uzatıyor: “Hakan Akın, 23.09.”'],
      [N, 'Kapanıştan yarım saat sonra Hakan Bey LinkedIn’de bir fotoğraf paylaşıyor: “Gece yarısı bile birlikteyiz! Rekor kapanış.” Saati kendi yazmış.'],
      [N, 'Fotoğrafın köşesinde siyah bir önlüğün yarısı görünüyor. Senin önlüğün.', 'k9_gece_gir'],
      [N, 'Yusuf kepengi indiriyor. Müdür kalkıp eve kadar peşinden geliyor, sonra köşede vazgeçiyor.']],
      next: 'g9kanit' },

    g9kanit: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Gece yarısını yirmi geçe eve giriyorsun. Deniz uyumamış, mutfak masasında seni bekliyor.'],
      ['deniz', 'Ne oldu? Bana bir şey göster. Bu geceden elinde ne var?']],
      ipucu: 'Bu gecenin delili Hakan Bey’in kendi eliyle yazdığı saat.',
      oyun: { tur: 'kanit', kim: 'deniz', soru: 'Deniz’e gecenin delilini göster.', esyalar: [
        { id: 'fis', ad: 'Latte fişi', t: '“Hakan Akın, 23.09.” Kendi kartıyla ödemiş.', sonuc: 'dogru', tepki: 'Deniz fişi ışığa tutuyor. “Saat on bir dokuzda oradaymış. Kendi kartıyla. Kendi adıyla.”' },
        { id: 'paylasim', ad: 'Hakan Bey’in paylaşımı', t: '“Gece yarısı bile birlikteyiz!”', sonuc: 'dogru', tepki: '“Gece yarısı ofisteydi ve bunu kendisi herkese duyurdu,” diyor Deniz. “Bunu silemez.”' },
        { id: 'kasim', delil: 'kasim', sonuc: 'dogru', tepki: 'Deniz fotoğrafları tek tek büyütüyor. “Talimat veren: hakan.akin. Eda’ya bir pasta borçluyuz.”' },
        { id: 'pizza', ad: 'Pizza kutusunun fotoğrafı', t: 'Mantarlı.', sonuc: 'komik', tepki: 'Deniz gülmemek için dudağını ısırıyor. “Mantarlı mı? Hakan Bey’in en kötü gecesi.”' }] },
      choices: [
        { t: 'Deniz ikna oldu.', to: 'i5', sonuc: 'dogru', set: 'g9_kanit', adim: 'm9_gece.deniz' },
        { t: 'Deniz’in kafası karıştı.', to: 'i5', set: 'g9_kanit_yok' }] },

    i5: { set: 'ev', mood: 'gece', on: ['deniz'], soru: 'Taslağı ne yapıyorsun?', lines: [
      [N, 'Saat bir on dört. Deniz yatağa geçti; sen hâlâ mutfaktasın. Telefonunda bir LinkedIn taslağı açık.'],
      [N, '“Netra’da kasım kapanışında altmış sözleşme girildi. Aralıkta iptal edilecekler. Peçeteyi kim koydu, biliyorum.”'],
      [N, 'Yayınla tuşuna basarsan sabaha kadar binlerce kişi okur. Netra’nın Hollanda’daki ana şirketinin de bir etik hattı var; adınla ve İngilizce yazarsan, oraya gider.'],
      [N, 'Ya da hiçbir şey yapmazsın. Yarından sonra o masaya oturacaksın.'],
      [N, 'Bütçe pencerenin önünde duruyor. Altı yıldır ilk kez bir şey olmuş: tepesinde küçük, pembe bir tomurcuk var.']],
      ipucu: 'Herkes duyarsa sen de dava edilebilirsin. Hollanda duyarsa, bunu Hakan Bey’den başkası çözer.',
      choices: [
        { t: 'Yayınla.', to: 'i6', set: ['k9_ifsa_yayinla', 'acik_savas'], guven: { deniz: -1 },
          buyuk: 'Her şeyi herkesin önünde anlattın. Geri dönüşü yok.' },
        { t: 'Taslağı sil. Hollanda’daki etik hattına kendi adınla yaz.', to: 'i6', set: 'k9_etik_bildir',
          buyuk: 'Netra’nın Hollanda’daki etik hattına kendi adınla yazdın.' },
        { t: 'Taslağı sil. Hiçbir şey yazma.', to: 'i6', set: 'k9_ifsa_sil', guven: { deniz: +1 },
          buyuk: 'Taslağı sildin. Bu hikâye o masada anlatılacak.' }] },

    i6: { set: 'ev', mood: 'safak', on: ['deniz'], lines: [
      [N, 'Paylaşım beş dakikada yüz kişiye ulaşıyor. Nermin Hanım saat ikide arıyor; uyanık olduğunu bilmiyordun. “Hemen kaldırın,” diyor. Kaldırıyorsun.', 'k9_ifsa_yayinla'],
      [N, 'Ama ekran görüntüleri çoktan alınmış. Eda’dan bir mesaj: “netrada herkes ss almış. hakan da.”', 'k9_ifsa_yayinla'],
      [N, 'Deniz yataktan kalkıp mutfağa geliyor ve İngilizce mailini okuyor. Bir kelimeyi düzeltiyor: “bonus” yazmışsın, “premium” değil.', 'k9_etik_bildir'],
      [N, 'Mail saat ikiyi dört geçe gidiyor. Otomatik bir cevap geliyor: “Bildiriminiz alınmıştır. Gizli tutulacaktır.”', 'k9_etik_bildir'],
      [N, 'Taslağı siliyorsun. Telefonu ters çevirip Deniz’in yanına uzanıyorsun. Deniz uykusunun içinden elini arıyor.', 'k9_ifsa_sil'],
      [N, 'Sabah Kerem Sayın’dan bir mail geliyor: “Hakan Akın yarınki toplantıya bizzat katılacaktır. Yeni bir önerimiz olacak.”'],
      [N, '“Paylaşımınızın ekran görüntüleri dosyaya eklenmiştir,” diye bitiyor mail.', 'k9_ifsa_yayinla']],
      son: true, gelecek: 'Yarın sabah on. Çağlayan, dört numaralı oda. Hakan Bey de orada olacak.' }
  }
};
