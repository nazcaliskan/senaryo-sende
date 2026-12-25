import { N } from '../_ortak.js';

// Aşk-ı Mandal · 1. Sezon · Bölüm 2: "Yanlış Pencere"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/PENCERE_KANON.md
// Mekânlar: apartman (yedi numara), kafe (Telve), iskele/safak (Moda sahili), kafe/gergin (apartman toplantısı), sokak/yagmur, apartman/gece.
// KARAKTERLER: aras, deniz, ege, nermin, husnu, bayram.
// Büyük kararlar: k2_ege_dinle / k2_ege_kov (b2: Ege konuşmak istiyor), k2_oy_hayir / k2_oy_evet (b6: toplantıda yedi numaranın sesi).
// Okunan önceki bayraklar: k1_ege_soyle, k1_ege_sakla, k1_not_eski, k1_not_yeni, k1_kutu_kapali.
// Mini oyunlar: p2grup (apartmanın yazışma grubu), p2ara (fırtına gecesi karanlıkta). Süreli karar: b8.

export const cast = {
  husnu: { ad: 'Kapıcı Hüsnü', renk: 0x5a4a32, sac: 0x3a3a3a, ek: ['biyik'] },
  bayram: { ad: 'Kaptan Bayram', renk: 0x1c2a48, sac: 0xe0ddd8, aks: 'kaptan', ek: ['biyik'] }
};

export const bolum2 = {
  start: 'p2soguk',
  gorevler: [
    { id: 'p2_oy', ad: 'Ay sonu toplantısı', alt: 'Bir şirket binayı almak istiyor. İmzanın sahibi senin ilk aşkın. Herkes yedi numaranın ne diyeceğini bekliyor.',
      adimlar: [{ id: 'grup', ad: 'Apartmanın grubunda yaz' }, { id: 'bayram', ad: 'Kaptan Bayram’la tanış' }, { id: 'karanlik', ad: 'Fırtına gecesi karanlıkta yolunu bul' }], gerek: 2,
      odul: { guven: { nermin: +1 }, not: 'Nermin Hanım sana biraz daha güveniyor.' } }],
  onceki: [
    ['Ege’yi tanıdığını Deniz’e ve Nermin Hanım’a söyledin.', 'k1_ege_soyle'],
    ['Ege’yi tanıdığını sakladın.', 'k1_ege_sakla'],
    ['İpe bir not taktın. Gece üçte bir cevap geldi: “Karşıdan.”', 'k1_not_eski'],
    ['İpe yeni bir not taktın. Gece üçte bir cevap geldi: “Karşıdan.”', 'k1_not_yeni'],
    ['Teneke kutuyu kapattın. Yine de gece üçte bir not geldi: “Kutuyu kapatma.”', 'k1_kutu_kapali'],
    ['Notun altında başka bir el yazısı vardı: “Ona inanma.”']],
  nodes: {
    p2soguk: { set: 'sokak', mood: 'yagmur', soguk: true, lines: [
      [N, 'Gece on bir. Fırtına sokağın üstündeki ipi bir yay gibi geriyor.'],
      [N, 'Apartmanın dört kapısında dört ayrı ışık yanıyor. Biri senin kapın.'],
      [N, 'Bodrumun penceresinden bir el feneri ışığı geçiyor, sonra sönüyor.'],
      [N, 'Üç gün önce Telve’nin kapısında eski bir sevgili duruyordu.']],
      next: 'b1' },

    b1: { set: 'kafe', mood: 'kafe', bolum: 'Bölüm 2 · Yanlış Pencere', on: ['deniz', 'ege'], lines: [
      [N, 'Pazartesi, sabah sekiz. Telve’nin tahtasında “Bugünün kahvesi: Dikkat” yazıyor. Deniz tezgâhta, sana bakmadan bir fincan dolduruyor. Camekânda bir tepsi poğaça soğuyor, tavandaki şemsiye hâlâ açık.'],
      [N, 'Kapının zili çalıyor. İçeri uzun boylu, koyu ceketli bir adam giriyor. Kaşının üstünde ince bir yara izi, elinde bir çakıl taşı çeviriyor.'],
      [N, 'Ege. Dört yıl önce bir otobüs biletinin arkasına “Yarın konuşalım” yazıp ertesi sabah Lizbon’a uçan Ege.'],
      ['ege', 'Sade bir kahve. Şekersiz. Pencere kenarına oturabilir miyim?'],
      [N, 'Deniz cezveyi ocağa koyuyor. Ege masaya otururken seni görüyor ve çakıl taşı elinden kayıp yere düşüyor.'],
      ['ege', 'Sen. Burada. Bu binada mı oturuyorsun?'],
      ['deniz', 'Yedi numara. Geçen gün tavanımı su bastırdı. Bugün de bir mimar geldi, bütün binayı yıkmaya. Ne güzel bir hafta.', 'k1_ege_soyle'],
      ['deniz', 'Siz tanışıyor musunuz?', 'k1_ege_sakla']],
      ipucu: 'Ege dört yıl sonra karşında. İlk cümlen, Deniz’in sana nasıl bakacağını da değiştirir.',
      choices: [
        { t: '“Tanışıyoruz. Eskiden.”', to: 'b1b', set: 'b2_tanistik', guven: { deniz: +1 } },
        { t: '“Kahveni iç, Ege. Sonra konuşuruz.”', to: 'b1b', set: 'b2_sonra' },
        { t: 'Hiçbir şey söylemeden kafeden çık.', to: 'b1b', set: 'b2_ciktin', guven: { ege: -1 } }] },

    b1b: { set: 'sokak', mood: 'safak', on: ['ege'], lines: [
      [N, 'Deniz bir an ikinize bakıyor, sonra cezveyi Ege’nin önüne bırakıp tezgâhın arkasına çekiliyor. Bir şey söylemiyor; bardak silmeye girişiyor.', 'b2_tanistik'],
      [N, 'Ege kahvesine dokunmuyor. Deniz tezgâhtan ikinize bakıyor; bardak silmeyi bırakmış.', 'b2_sonra'],
      [N, 'Kapıdan çıkıp yokuşa yürüyorsun. Arkandan ayak sesleri geliyor; Ege kahvesini masada bırakıp peşinden çıkmış.', 'b2_ciktin'],
      [N, 'Yokuşun başında Ege yetişiyor. Duvarın üstünden bir kedi ikinize bakıyor. Nefes nefese değil ama sesi titriyor.'],
      ['ege', 'On iki mektup yazdım. Annenin adresine. Hiç cevap gelmedi. Ben de aramadım, çünkü cevap vermediysen bir sebebin vardır dedim.'],
      ['ege', 'Babam felç geçirdi, dört yıl önce. O sabah haber geldi, uçağa bindim. Sana “Yarın konuşalım” yazdım. O yarın hiç gelmedi.'],
      ['ege', 'Bir saat ver bana. Moda sahilinde. Sonra bir daha istemem.'],
      [N, 'On iki mektup. Annen hiç söylemedi. Ya da söyledi ve sen dinlemedin; telefonundaki sesli mesaj hâlâ açılmamış duruyor. Kaç kez dinlemeye kalktın, kaç kez vazgeçtin; artık saymıyorsun.']],
      soru: 'Ege’ye bir saat verecek misin?',
      ipucu: 'Dinlersen dört yılın bir kısmı geri gelir. Göndermek, bu sokakta yeni başlamak demek.',
      choices: [
        { t: '“Bir saat. Sahilde.”', to: 'b2', set: 'k2_ege_dinle', guven: { ege: +1 },
          buyuk: 'Ege’ye bir saat verdin.' },
        { t: '“Dört yıl geçti, Ege. Kahveni iç ve git.”', to: 'b2k', set: 'k2_ege_kov', guven: { ege: -1, deniz: +1 },
          buyuk: 'Ege’yi gönderdin.' }] },

    b2: { set: 'iskele', mood: 'safak', on: ['ege'], lines: [
      [N, 'Moda sahilinde, kayalıkların yanında bir bank. Hava yosun kokuyor; kıyıya bağlı bir kayık dalgayla bir o yana bir bu yana yatıyor. Ege bir çakıl taşını avucunda çeviriyor, sonra denize atmadan cebine koyuyor.'],
      ['ege', 'Lizbon’da ortağımla eski evleri yeniledik. Her birine bir pencere çizdim; makaralı bir pencere. Ne çizdiğimi bir yıl sonra anladım.'],
      ['ege', 'Bu binayı ben seçmedim. Şirket seçti. Tapuda adını görünce bir hafta uyuyamadım. Saniye Hanım’ın binası.'],
      [N, 'Ege babaannenin adını söylediğinde boğazın düğümleniyor. Bir yaz bu sahilde yengeç toplamıştın; Ege bunu bilmiyor.'],
      ['ege', 'Otel olursa dört numaraya ve bir numaraya iyi para verilecek. Senin gibi kiracılara bir şey kalmayacak. Bunu sana söylemem lazımdı.'],
      [N, 'Bankın önünden bir simitçi geçiyor. Ege iki simit alıp birini sana uzatıyor. Sen susamları tek tek ayıklıyorsun; Ege hâlâ simidin kenarından başlıyor. İkiniz de bunu fark ediyorsunuz.'],
      [N, 'Kayalıkların dibinde iki çocuk oltayla balık tutuyor. Biri taşın altından bir yengeç çıkarıp bağırıyor. Ege sana bakıyor ama bir şey sormuyor.'],
      ['ege', 'Bina dediğin yaşar. İçindekiler gidince ölür. Ben sana bunu bir kere söylemiştim. Şimdi içindekileri ben çıkarıyorum.']],
      ipucu: 'Ege bir şey itiraf ediyor. Ne cevap verdiğin, toplantıda onun nerede duracağını belirleyebilir.',
      choices: [
        { t: '“O zaman çıkarma. Şirkete hayır de.”', to: 'b2d', set: 'b2_ege_hayir', guven: { ege: +1 } },
        { t: '“Benim yüzümden mi bu binayı seçtin?”', to: 'b2d', set: 'b2_ege_neden' },
        { t: 'Ellerini cebine sok. “Toplantıda görüşürüz.”', to: 'b2d', set: 'b2_ege_toplanti' }] },

    b2k: { set: 'sokak', mood: 'safak', on: ['ege'], lines: [
      [N, 'Ege bir süre karşında duruyor. Sonra başını sallayıp çakıl taşını yeniden cebine koyuyor.'],
      ['ege', 'Haklısın. Dört yıl. Ama toplantıda olacağım. Kaçacak yerim yok, imza benim.'],
      [N, 'Yokuştan aşağı iniyor. Telve’nin camından Deniz’in seni izlediğini görüyorsun; göz göze gelince başını çeviriyor.'],
      [N, 'Fırından yeni çıkmış ekmeğin kokusu yokuşa yayılıyor. Remzi’nin bakkalının önünde iki kadın Ege’nin arkasından bakıp fısıldaşıyor.'],
      [N, 'Telve’nin önünde Hüsnü Efendi kaldırımı yıkıyor; hortumun suyu ayakkabılarının ucuna kadar geliyor. “Pardon” diyor, ama hortumu çevirmiyor.']],
      next: 'b2d' },

    b2d: { set: 'kafe', mood: 'kafe', on: ['deniz'], lines: [
      [N, 'Ege bir süre denize bakıyor. “Seni seçtiğim için değil” diyor. “Bir pencere çizdim, sonra o pencerenin nerede olduğunu buldum. Saçma, biliyorum.”', 'b2_ege_neden'],
      [N, 'Ege gülümsüyor. “Hayır demek kolay” diyor, “ortağıma söylemesi zor.” Ama çakıl taşını avucunda daha sıkı tutuyor.', 'b2_ege_hayir'],
      [N, 'Öğle üzeri Telve’ye dönüyorsun. Deniz tahtayı silmiş, yenisini yazıyor: “Bugünün kahvesi: Eski.” Sonra sileceğini biliyormuş gibi tebeşiri bırakıyor.'],
      [N, 'Kafede iki masa dolu. Pencere kenarında Ege’nin bitmemiş kahvesi hâlâ duruyor; Deniz fincanı kaldırmamış, üstüne bir peçete örtmüş.'],
      ['deniz', 'Mimar sabah kahvesini bitirmedi. Ben bitirmeyenleri unutmam. Kim bu adam?'],
      [N, 'Deniz bir fincanı üçüncü kez siliyor. Kahve makinesi Bülent arkada tıslıyor, sanki o da cevabı merak ediyor.'],
      [N, 'Tezgâhın arkasındaki rafta cezveler büyükten küçüğe dizili. Deniz en küçüğünü indirip yerine koyuyor, sonra yine indiriyor.'],
      ['deniz', 'Bana bir şey anlatmak zorunda değilsin. Ama bu binada yaşıyorsan, bu binayı yıkmak isteyen birini sevip sevmediğini bilmek isterim.']],
      ipucu: 'Deniz bir şey sordu ve cevabı onu ilgilendiriyor. Ne kadar açık olduğun, onun sana ne kadar açılacağını belirler.',
      choices: [
        { t: '“İlk aşkımdı. Yedi yıl. Sonra gitti. Hâlâ bilmiyorum ne hissettiğimi.”', to: 'b3', set: 'p2_deniz_anlat', guven: { deniz: +1 } },
        { t: '“Eskiden tanıdığım biri. Bitti.”', to: 'b3', set: 'p2_deniz_bitti' },
        { t: '“Bu seni neden bu kadar ilgilendiriyor?”', to: 'b3', set: 'p2_deniz_neden', guven: { deniz: -1 } }] },

    b3: { set: 'apartman', mood: 'apartman', on: ['aras'], lines: [
      [N, 'Deniz bir süre fincanı elinde tutuyor. “Yedi yıl” diyor. “Benim bu kafede on bir yılım var. Uzun süre, değil mi?” Sonra lokum tabağını önüne itiyor.', 'p2_deniz_anlat'],
      [N, 'Deniz başını sallıyor. “Bitti” diyor. “Tamam.” Ama kahveni bu sefer sormadan çift shot yapıyor.', 'p2_deniz_bitti'],
      [N, 'Deniz kaşlarını kaldırıyor. “İlgilendirmiyor” diyor ve tezgâhın arkasına dönüyor. Tahtadaki “Eski” kelimesini siliyor, yerine hiçbir şey yazmıyor.', 'p2_deniz_neden'],
      [N, 'Öğleden sonra eve çıkıp pencereden ipe bakıyorsun. Mandal yerinde. Karşıda yeşil perde açık; Aras piyanonun başında bir şey yazıyor.', '!b2_ege_hayir'],
      [N, 'Öğleden sonra eve çıkıp pencereye bakıyorsun. Mandal yerinde. Karşıda yeşil perde açık; Aras piyanonun başında bir şey yazıyor.', 'b2_ege_hayir'],
      [N, 'Makara gıcırdıyor. Mandal sana doğru kayıyor; ucunda bu sefer bir nota kâğıdı değil, bir kartvizit var: “Aras Yalın. Reklam müzikleri.” Arkasında: “Çay? Üçüncü kat. Kapı açık.”'],
      [N, 'Karşı binaya girip merdivenleri çıkıyorsun. Kapı gerçekten açık. İçeride bir piyano, yüzlerce nota kâğıdı ve buzdolabının kapağında küçük, sararmış bir kâğıt kuş. Rafta ağzına kadar sarı mandalla dolu bir kavanoz duruyor.'],
      ['aras', 'Gel. Çay demlendi. Kuşa bakma, o eski.'],
      [N, 'Kâğıt kuşun kanadında solak, yamuk bir el yazısı var. Senin el yazın.'],
      ['aras', 'Bir yaz biri bana bunu ipe asmıştı. Bacağım alçıdaydı. Kuşun kanadında “uç” yazıyordu. Ben uçamadım, ama kuşu atamadım.']],
      ipucu: 'Aras bir şey biliyor ama söylemiyor. Sormak bir kapıyı açabilir ya da kapatabilir.',
      choices: [
        { t: '“O kuşu ben yaptım, Aras. Değil mi?”', to: 'b3b', set: 'kus_gordu', guven: { aras: +1 } },
        { t: 'Piyanonun başına otur, bir tuşa bas.', to: 'b3b', set: 'piyano_el', guven: { aras: +1 } },
        { t: '“Notunun altındaki satır. ‘Ona inanma.’ Onu kim yazdı?”', to: 'b3b', set: 'neden_evet' }] },

    b3b: { set: 'apartman', mood: 'apartman', on: ['aras'], lines: [
      ['aras', 'Belki. Belki başka biri. O yaz karşıda iki çocuk vardı; biri sendin, biri ben. Gerisini sen hatırla.', 'kus_gordu'],
      [N, 'Bastığın tuşun sesi odada asılı kalıyor. Aras dönüp bakıyor; şarkının susan yerindeki notaya basmışsın.', 'piyano_el'],
      ['aras', 'O tuş. Şarkı hep o tuştan sonra susar. Nereden bildin?', 'piyano_el'],
      ['aras', '“Ona inanma” mı? O satırı ben yazmadım. Ama yazanın kim olduğunu tahmin ediyorum. Bu binada herkes birini korur.', 'neden_evet'],
      [N, 'Aras çayını bırakıp pencereye yürüyor. Aşağıda Telve’nin tentesi, karşıda senin pencerenin fesleğeni görünüyor. Piyanonun üstünde açık duran nota kâğıdında yine aynı başlık var: Karşı. Son ölçü boş.'],
      ['aras', 'Ay sonunda toplantı var. Ben dükkânın vekiliyim; Telve’nin bulunduğu yer dedemin. Dedem bakımevinde. Ona bakmak için paraya ihtiyacım var.'],
      ['aras', 'Yani şirkete evet diyebilirim. Bunu senden önce Deniz’e söylemem lazımdı. Söyleyemedim.']],
      next: 'p2grup' },

    p2grup: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Akşam telefonun titriyor. Biri seni “Leylak Apt. Yönetim” grubuna eklemiş. Grubun fotoğrafı Paşa.'],
      [N, 'Grupta on üç kişi var. Profil fotoğraflarının yarısı kedi, biri bir çay bardağı, biri bomboş.']],
      ipucu: 'Grupta herkes kendi derdini yazıyor. Sen ne yazarsan herkes okuyacak.',
      oyun: { tur: 'sohbet', kim: 'nermin', soru: 'Leylak Apt. Yönetim grubu.', akis: [
        ['nermin', 'Arkadaşlar perşembe akşam sekizde Telve’de toplantı. Şirketin teklifi konuşulacak. Herkes gelsin'],
        ['husnu', 'Ben gelirim. Sandalye taşırım'],
        ['bayram', 'Gemi su alıyorsa önce kim iner, o konuşulmalı'],
        ['nermin', 'Bayram Bey yine bilmece. Yedi numara, siz de gelin. Kâmil Bey kiracısının fikrini sordu'],
        { secenek: [
          { t: 'Gelirim. Binanın satılmasını istemiyorum.', y: 1, cevap: [['nermin', 'Not aldım'], ['bayram', 'İyi tayfa']] },
          { t: 'Önce teklifi okumak istiyorum.', y: 0, cevap: [['nermin', 'Dosya bende. Kapıma uğra']] },
          { t: 'Ben kiracıyım, oy hakkım yok.', y: -1, cevap: [['nermin', 'Kâmil Bey öyle düşünmüyor']] }] },
        ['husnu', 'Deniz de gelsin. Kafe onun'],
        ['deniz', 'Gelirim. Kahve benden. Bülent de geliyor'],
        { secenek: [
          { t: 'Bülent oy kullanabilir mi?', y: 1, cevap: [['deniz', 'Bülent her şeye hayır der'], ['nermin', 'Ciddi bir toplantı bu']] },
          { t: 'Teşekkürler Deniz.', y: 0 }] }],
        sonucMetni: { iyi: 'Grubun fotoğrafı Paşa, sana bakıyor gibi. Perşembe sekiz.', orta: 'Perşembe sekiz. Grup sessizleşiyor.', kotu: 'Nermin Hanım mesajını okuyup cevap vermiyor.' } },
      choices: [
        { t: 'Gruba yazdın.', to: 'b4', sonuc: 'iyi', set: 'p2_grup_iyi', adim: 'p2_oy.grup' },
        { t: 'Grupta kısa yazdın.', to: 'b4', set: 'p2_grup_kisa' }] },

    b4: { set: 'apartman', mood: 'safak', on: ['bayram', 'husnu'], lines: [
      [N, 'Perşembe sabahı beşte yine o düdükle uyanıyorsun. Gerçek bir vapur düdüğü. Bu sefer kalkıp bakıyorsun; ses merdiven boşluğundan geliyor.'],
      [N, 'Aşağı indiğinde bir numaranın kapısında yetmişlerinin sonunda bir adam duruyor; lacivert ceket, şapkasında sırma bir çapa. Elinde pirinç bir düdük var.'],
      [N, 'Merdiven boşluğu deniz kokuyor; adamın ceketinin omuzları sabah çiyinden ıslak. Şafaktan önce sahile inip dönmüş olmalı.'],
      ['bayram', 'Kaptan Bayram. Bir numara. Sabah beşte düdük çalarım, kırk yıldır. Hüsnü sana söylemiştir.'],
      ['husnu', 'Söyledim kaptanım. Alışır.'],
      [N, 'Bayram Bey merdivenin altındaki bodrum kapısına bakıyor. Kapının altından ince bir nem lekesi yayılıyor.'],
      [N, 'Hüsnü Efendi lekeye bakıp kırmızı kapaklı defterine bir şey not ediyor. “Tesisatçıyı ararım” diyor, ama sesi pek inançlı değil.'],
      ['bayram', 'Bu bina eski bir gemidir. Gemi su alıyorsa önce mürettebat bilir. Sonra yolcular. Sen yolcu musun, mürettebat mı?']],
      ipucu: 'Bayram Bey bir şey sezdiriyor. Cevabın, onun sana ne kadar açılacağını belirler.',
      choices: [
        { t: '“Mürettebat, kaptanım. Siz ne derseniz.”', to: 'b5', set: 'p2_bayram_duduk', adim: 'p2_oy.bayram', guven: { nermin: +1 } },
        { t: '“Bodrum mu su alıyor?”', to: 'b5', set: 'p2_bayram_bodrum', adim: 'p2_oy.bayram' }] },

    b5: { set: 'kafe', mood: 'gergin', on: ['nermin', 'ege', 'aras', 'deniz'], lines: [
      [N, 'Bayram Bey gülümsüyor. “Kırk yılda bir yolcu bana kaptanım dedi” diyor. “Bodruma gelme ama. Orası benim işim.”', 'p2_bayram_duduk'],
      [N, 'Bayram Bey cevap vermiyor. Düdüğünü cebine koyup kendi kapısını kapatıyor.', 'p2_bayram_bodrum'],
      [N, 'Akşam sekiz. Telve’nin masaları birleştirilmiş; Hüsnü Efendi on sandalye taşımış, yedisi dolu. Üniversiteli ikizler en köşede, Bayram Bey kapının yanında. Masanın ortasında bir tepsi çay ve Hüsnü Efendi’nin getirdiği tahinli çörekler var; kimse dokunmuyor.'],
      [N, 'Ege masanın başında, önünde şirketin dosyası. Aras dükkânın vekili olarak Deniz’in yanında oturuyor; ikisi birbirine bakmıyor. Aras’ın hırkasının dirseğindeki yama sökülmüş, bir iplik sarkıyor; Deniz iki kez elini uzatıp vazgeçiyor.'],
      ['ege', 'Teklif şu: binanın tamamı. Malikler için piyasanın üstünde bir fiyat. Kiracılara üç aylık kira. Altı ay içinde boşaltma.'],
      ['nermin', 'Hiçbir kat maliki satmak zorunda değil. Ama bugün herkesin fikrini almak istiyorum.'],
      ['nermin', 'Kâmil Bey, yedi numaranın sahibi, Almanya’dan aradı. “Kiracım ne derse o” dedi. Yedi numara, söz sizde.'],
      [N, 'Bütün masa sana dönüyor. Ege dosyasının kenarını parmağıyla düzeltiyor. Aras yere bakıyor. Deniz cezveyi elinde tutuyor ve kıpırdamıyor. Hüsnü Efendi kalemini kırmızı defterin üstünde havada tutuyor.']],
      soru: 'Yedi numaranın sesi ne olacak?',
      ipucu: 'Bu ilk oy bir şeyi bitirmez, ama herkes kimin yanında durduğunu öğrenir.',
      choices: [
        { t: '“Hayır. Bu bina satılmasın.”', to: 'b6', set: ['k2_oy_hayir', 'oy_hayir'], guven: { nermin: +1, deniz: +1, ege: -1 },
          buyuk: 'Toplantıda yedi numaranın sesi “hayır” oldu.' },
        { t: '“Evet. Kimse bu binada sonsuza kadar kalamaz.”', to: 'b6', set: ['k2_oy_evet', 'oy_evet'], guven: { ege: +1, nermin: -1 },
          buyuk: 'Toplantıda yedi numaranın sesi “evet” oldu.' }] },

    b6: { set: 'kafe', mood: 'gergin', on: ['nermin', 'ege', 'aras', 'deniz'], lines: [
      [N, 'Nermin Hanım başını bir kere sallıyor. Deniz cezveyi bırakıp sana ilk kez uzun uzun bakıyor. Ege dosyasını kapatıyor.', 'k2_oy_hayir'],
      [N, 'Masada bir sessizlik oluyor. Nermin Hanım gözlüğünü çıkarıp siliyor. Deniz cezveyi tezgâha bırakıp mutfağa giriyor. Ege sana bakmıyor.', 'k2_oy_evet'],
      ['aras', 'Ben… dükkân adına ertelemek istiyorum. Dedemle konuşmam lazım.'],
      ['deniz', 'Dedenle mi konuşacaksın, yoksa bana ne zaman söyleyeceğini mi düşüneceksin?'],
      [N, 'Aras bir şey söylemeden kalkıp çıkıyor. Kapının zili arkasından uzun süre sallanıyor. Deniz cezveyi tezgâha öyle sert bırakıyor ki kahve taşıp ocağı söndürüyor.'],
      [N, 'İkizler sandalyelerini toplarken birbirine bakıp omuz silkiyor. Hüsnü Efendi boş fincanları tepsiye diziyor; Bayram Bey pencereden gökyüzüne bakıp şapkasını düzeltiyor.'],
      ['nermin', 'Toplantı ertelendi. Bir ay sonra. Herkes evine. Fırtına geliyor, Bayram Bey öyle diyor.'],
      [N, 'Dışarıda rüzgâr ipi sallıyor; sarı mandal bir o yana bir bu yana savruluyor. İlk damlalar Telve’nin camına çarpıyor.']],
      next: 'b6e' },

    b6e: { set: 'sokak', mood: 'gece', on: ['ege'], lines: [
      [N, 'Kapının önünde Ege şemsiyesini açıyor ama başının üstüne kaldırmıyor. Yağmur omuzlarına, dosyasının kapağına yağıyor. Dosyanın köşesinden şirketin mavi logosu ıslanıp siliniyor.'],
      ['ege', 'Hayır dedin. Doğru olanı yaptın. Ortağım bana kızacak, ben de sana kızamayacağım. İyi bir gece.', 'k2_oy_hayir'],
      ['ege', 'Evet dedin. Bunu beklemiyordum. Sana teşekkür etmem lazım ama içim acıyor. Saniye Hanım’ın binası bu.', 'k2_oy_evet'],
      [N, 'Sokak lambalarının altında yağmur iplik iplik iniyor. Telve’nin tentesinden su şırıl şırıl kaldırıma dökülüyor.'],
      ['ege', 'Lizbon’dan döndüğümden beri ilk defa birinin bana karşı dürüst olduğunu görüyorum. Bir de şunu bil: yarın sabah iki numaraya bakmaya geleceğim. Şirket orayı geçen ay aldı.'],
      [N, 'Ege çakıl taşını cebinden çıkarıp avucunda çeviriyor. Gözlüğünün camına yağmur damlıyor; silmiyor.'],
      [N, 'İki numara. Senin bir kat altında, Nermin Hanım’ın karşısında. Ege bu binada yaşayacak.']],
      ipucu: 'Ege yakında komşun olacak. Ona ne söylediğin, merdivende karşılaştığınızda aranızda ne olacağını belirler.',
      choices: [
        { t: '“Merdivende selam ver, yeter.”', to: 'b7', set: 'p2_ege_selam' },
        { t: 'Şemsiyesini başının üstüne kaldır. “Islanma.”', to: 'b7', set: 'p2_ege_semsiye', guven: { ege: +1 } }] },

    b7: { set: 'sokak', mood: 'yagmur', on: ['deniz'], lines: [
      [N, 'Telve’nin tentesinin altında Deniz kapıyı kilitliyor. Yağmur yatay yağıyor; elindeki anahtarı iki kere düşürüyor.'],
      [N, 'Tentenin bir köşesi rüzgârla dolup boşalıyor; demir iskelet her seferinde inliyor.'],
      ['deniz', 'Aras bana hiçbir şey söylemez. Altı yaşından beri. Bacağı kırıldığında da söylemedi, dedesi düştüğünde de.'],
      ['deniz', 'Ben ona birikimimi verecektim. Bir zarfa koydum, kafenin çekmecesinde duruyor. Vermedim. Gururuna dokunur diye.'],
      [N, 'Önlüğü sırılsıklam olmuş, cebinden bir tebeşir parçası taşmış. Islandıkça beyaz bir iz bırakıyor.'],
      [N, 'Deniz anahtarı sonunda kilide sokuyor, çeviriyor ve kapıya alnını yaslıyor.'],
      ['deniz', 'Neyse. Sen git, ıslanma. Bu sokakta herkes birini bekler, ben de kafemi beklerim.']],
      ipucu: 'Deniz bir şey anlattı. Ona nasıl karşılık verdiğin, sabah tahtasına ne yazacağını değiştirir.',
      choices: [
        { t: 'Şemsiyeyi ikinizin üstüne aç, yanında dur.', to: 'b8', set: 'p2_semsiye', guven: { deniz: +1 } },
        { t: '“Zarfı ona ver, Deniz. Gururu senin dostluğundan büyük değil.”', to: 'b8', set: 'p2_zarf_ver', guven: { aras: +1 } }] },

    b8: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Şemsiyenin altında yokuşu birlikte çıkıyorsunuz. Deniz omzunu omzuna değdiriyor. Hiçbir şey demiyor, ama yokuşun sonuna kadar senden uzaklaşmıyor da.', 'p2_semsiye'],
      [N, 'Deniz uzun süre sana bakıyor. “Belki” diyor sonunda. “Belki yarın.” Sonra kafenin içindeki ışığı yakıp çekmeceye doğru yürüyor.', 'p2_zarf_ver'],
      [N, 'Eve çıktığında mutfağın penceresi rüzgârdan zangırdıyor. Fesleğen saksısını içeri alıyorsun; toprağı sırılsıklam, yaprakları rüzgârdan yırtılmış.'],
      [N, 'Gece on bir. Fırtına sokağın üstündeki ipi bir yay gibi geriyor. Elektrik bir yanıp bir sönüyor, sonra bütün sokak kararıyor.'],
      [N, 'Apartmanın dört kapısında dört ayrı ses var. Karşıda Aras’ın piyanosu susmuş. Telve’nin camında bir mum titriyor. İkinci katta Nermin Hanım Paşa’yı çağırıyor. Üç numaradan ikizlerin kahkahası geliyor; biri karanlıkta gitar çalıyor.'],
      [N, 'Bir de bodrumun penceresinden geçip sönen bir el feneri ışığı. Feneri kimin tuttuğunu göremiyorsun; ışık kolonların arasında bir an dolaşıp kayboluyor.']],
      sure: 10, soru: 'Karanlıkta hangi kapıya gidiyorsun?',
      ipucu: 'Fırtına gecesi kimin yanında olduğun, sabah kime ilk bakacağını belirler.',
      choices: [
        { t: 'Karşıya, Aras’ın kapısına.', to: 'p2ara', set: 'gece_aras', guven: { aras: +1 } },
        { t: 'Aşağı, Telve’ye. Deniz’in mumu yanıyor.', to: 'p2ara', set: 'gece_deniz', guven: { deniz: +1 } },
        { t: 'İkinci kata, Nermin Hanım’a.', to: 'p2ara', set: 'gece_nermin', guven: { nermin: +1 }, varsayilan: true }] },

    p2ara: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Önce mum lazım. Daire zifiri karanlık; telefonunun şarjı yüzde üç.']],
      ipucu: 'Babaannen bir mumu hep aynı yere koyardı. Şömineye, şamdana, rafa.',
      oyun: { tur: 'ara', soru: 'Karanlıkta mumu, kibriti, bir de battaniyeyi bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'lambader', ad: 'Gümüş şamdan', t: 'Şamdanın dibinde yarım bir mum. Babaannenin, eski bir bayram mumu.' },
          { yer: 'fincan', ad: 'Şöminedeki mumlar', t: 'Mumların arasında bir fincan, içinde üç kibrit çöpü. İkisi nemli, biri yanıyor.' },
          { yer: 'kalorifer', ad: 'Şömine', t: 'Şöminenin önünde katlanmış bir battaniye. Babaannenin kokusunu hâlâ taşıyor.' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halının içinde Paşa’nın bir tüyü. Kedi buraya da gelmiş.' },
          { yer: 'pencere', ad: 'Duvar pervazı', bos: true, t: 'Pervaza karşı binadan bir mum ışığı vuruyor. Kimin, bilmiyorsun.' }],
        sonucMetni: { tamam: 'Mum yanıyor, battaniye omzunda. Kapıdan çıkabilirsin.', eksik: 'Telefonun ışığıyla kapıyı buluyorsun. Şarj bitiyor.' } },
      choices: [
        { t: 'Karanlıkta yolunu buldun.', to: 'b9', sonuc: 'tamam', set: 'p2_mum', adim: 'p2_oy.karanlik' },
        { t: 'Telefonun ışığıyla çıktın.', to: 'b9', set: 'p2_karanlik' }] },

    b9: { set: 'apartman', mood: 'gece', on: ['aras', 'deniz', 'nermin'], lines: [
      [N, 'Karşı binanın merdivenlerini el yordamıyla çıkıyorsun. Aras kapıda, elinde bir el feneri; seni görünce feneri yere indiriyor.', 'gece_aras'],
      ['aras', 'Gel. Piyano karanlıkta daha iyi çalınır. Kimse bakmaz.', 'gece_aras'],
      [N, 'Telve’nin kapısı açık. Deniz tezgâhın üstüne mumlar dizmiş, Bülent’in üstüne bir battaniye örtmüş.', 'gece_deniz'],
      ['deniz', 'Bülent karanlıktan korkar. Ben korkmam. Sen? Otur, kahve kalmadı ama çay var.', 'gece_deniz'],
      [N, 'Nermin Hanım’ın kapısı aralık. İçeride yedi ayrı saat tıklıyor, hepsi başka saati gösteriyor. Paşa koltuğun altında.', 'gece_nermin'],
      ['nermin', 'Gel, {kh}. Karanlıkta kimse yalnız oturmasın. Otur, sana bir şey göstereceğim.', 'gece_nermin'],
      [N, 'Telefonunun şarjı bitmeden önce ekranda grubun son mesajı beliriyor. Hüsnü Efendi yazmış: “Herkes evde mi? Bodruma kimse inmesin, su var.”'],
      [N, 'Fırtına sabaha karşı diniyor. Bir ara merdiven boşluğundan ağır, ıslak ayak sesleri geçiyor ve bodrumun kapısı kapanıyor.'],
      [N, 'Sabaha karşı rüzgâr dönüyor. Sokağın bir yerinde bir kepenk sonuna kadar inip susuyor.']],
      next: 'b10' },

    b10: { set: 'apartman', mood: 'safak', son: true, on: ['nermin'], lines: [
      [N, 'Karanlıkta piyanonun başında yan yana oturuyorsunuz. Aras şarkıyı çalıyor ve susması gereken yerde susuyor. Sonra elini senin elinin yanına koyuyor, dokunmadan.', 'gece_aras'],
      [N, 'Sabaha kadar Telve’de çay içiyorsunuz. Deniz bir mumu söndürüp yenisini yakıyor ve bir kere bile susmuyor; on bir yılı bir gecede anlatıyor.', 'gece_deniz'],
      [N, 'Nermin Hanım çekmeceden pullu ama damgasız, sararmış bir zarf çıkarıyor. “Altmış yıl önce yazdım” diyor. “Göndermedim.” Zarfı açmadan geri koyuyor.', 'gece_nermin'],
      [N, 'Merdivende Hüsnü Efendi bodrumdan kovayla su taşıyor; pantolonunun paçaları dizine kadar ıslak. Seni görünce “Bir şey yok, bir şey yok” diyor.'],
      [N, 'Elektrik sabah altıda geliyor. Buzdolabı homurdanarak çalışıyor, sokağın bütün lambaları bir an birden yanıp sönüyor.'],
      [N, 'Sabah yedide pencereni açtığında ipte bir not sallanıyor. Aras’ın eğik yazısı: “Dairemi satıyorum. Dedem için. Sana söylemek istedim. Karşıdan.”'],
      [N, 'Notu iki kez okuyorsun. Kâğıdın köşesi ıslak, mürekkep bir yerde dağılmış; mandal bütün gece rüzgârda savrulmuş olmalı.'],
      [N, 'Aşağıda, bodrumun penceresinin önünde çamurlu, iri bir çizme izi var. Yağmur yarısını silmiş.'],
      [N, 'Telve’nin önünde Deniz tahtayı yeniden yazıyor. Tebeşir ıslak tahtada kayıyor; “Bugünün kahvesi” yazıyor, gerisini yazmıyor. Tebeşiri önlüğünün cebine koyup içeri giriyor.']],
      gelecek: 'Bir festival günü, eski bir sinema, dört kayıp nota ve kapında kırmızı bir mühür.' }
  }
};
