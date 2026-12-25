import { N } from '../_ortak.js';

// Aile Grubundan Çıkılmaz · Bölüm 4: "Olağanüstü Toplantı"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/AILEGRUBU_KANON.md
// Pazar: Kemal Bey'in apartman grubuna düşen yanlış mesajı, akşam olağanüstü toplantı. Pazartesi Kuzguncuk'ta müteahhit ve Turgut Dayı'nın borcu.
// Mekânlar: ev, apartman (giriş katı, merdiven), kuzguncuk, kuzguncuk_oda.
// KARAKTERLER: baba, anne, arda, kemal, defne, ege, turgut, anneanne, alaz, selin.
// Okunan önceki bayraklar: kemal_oyala / defne_tanis / c7_donup, g3_kemal_kizgin, k3_selin_kac, k2_tabela_sok / k2_tabela_birak, g2_defter, g3_kalip, b4_dayi_sor, k1_foto_alaz.
// Büyük kararlar: k4_kemal_soyle / k4_kemal_sakla (d0), k4_dayi_soyle / k4_dayi_sakla (d6).
// Sonraki bölümlerin okuduğu küçük bayraklar: oy_baba / oy_kemal / oy_defne, d4_ege_kal, d7_oku_dogru.

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  gorevler: [
    { id: 'a4_toplanti', ad: 'Olağanüstü toplantı', alt: 'On iki yıllık küslük, on iki sandalye. Toplantıdan apartman ayakta çıksın.',
      adimlar: [{ id: 'gurultu', ad: 'Gece gürültüsünün kaynağını göster' }, { id: 'oy', ad: 'Oyunu kullan' }, { id: 'sozlesme', ad: 'Anneannene sözleşmeyi oku' }], gerek: 2,
      odul: { guven: { aile: +1 }, not: 'Ailen sana daha çok güveniyor · ipucu: Ege bir şeyi ailesinden saklıyor.' } }],
  onceki: [
    ['Annenin sesli mesajını üstlendin. Sevim Hanım sana mesafeli.', 'k3_mesaj_ustlen'],
    ['Annen özrü kendi diledi. Dünürler aynı tabaktan kazandibi yedi.', 'k3_mesaj_ozur'],
    ['Selin’e kaç dedin. Gizli nikâhın şahidi sensin.', 'k3_selin_kac'],
    ['Selin’e dayan dedin. Büyük düğün sürüyor.', 'k3_selin_dur']],
  nodes: {
    g4soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Apartmanın giriş katında bir turşu kavanozu. İçinde katlanmış kâğıtlar var.'],
      [N, 'Kavanozun kapağına bantla bir etiket yapıştırılmış: “Oy sandığı. Dokunmayın. Nebahat.”'],
      [N, 'Kâğıtlardan birinde kurşun kalemle tek kelime yazıyor: “Un.”']],
      next: 'd0' },

    d0: { set: 'ev', bolum: 'Bölüm 4 · Olağanüstü Toplantı', on: ['baba', 'anne'], soru: 'Kemal Bey’in mesajını babana gösterecek misin?', lines: [
      [N, 'Pazar sabahı dokuzu yirmi geçe apartman grubuna Kemal Bey’den bir mesaj düşüyor. Belli ki karısına yazmış.'],
      [N, 'Kemal Bey’den bir mesaj: “Hanım, Rıza Usta’ya söyle, Karaca’nın oğlunun unu yine yarı fiyatına. Ama Nihat duymasın, gururludur.”'],
      [N, 'Hemen altına ikinci bir mesaj geliyor: “Zafer Abi bana ilk unumu veresiye vermişti. Kırk yıl önce.”'],
      [N, 'Bir dakika sonra yukarıdan bir tabak kırılma sesi geliyor. Defne gruba yazıyor: “Babamın telefonu çorbaya düştü. Pirince koyduk.”'],
      [N, 'Baban mutfakta gazetesini okuyor. Apartman grubunda değil; yıllardır “Kemal’in grubuna girmem” diyor.'],
      [N, 'Annen sana bakıyor. O da okumuş; iki elini birden ağzına götürmüş.']],
      ipucu: 'Kemal Bey yıllardır babana sessizce bir iyilik yapıyor. Bu iyiliğin adını koymak onu bitirir mi, büyütür mü?',
      choices: [
        { t: 'Telefonu babana uzat: “Baba, bunu okuman lazım.”', to: 'd0b', set: 'k4_kemal_soyle', guven: { aile: +1, koz: +1 },
          buyuk: 'Babana Kemal Bey’in sırrını gösterdin. Artık iki adam birbirini biliyor.' },
        { t: 'Annene başınla işaret et: söylemeyelim. Bu Kemal Bey’in iyiliği.', to: 'd0b', set: 'k4_kemal_sakla', guven: { aile: +1 },
          buyuk: 'Kemal Bey’in sırrını sakladın. İyiliği hâlâ gizli.' }] },

    d0b: { set: 'ev', on: ['baba', 'anne'], lines: [
      [N, 'Baban mesajı iki kez okuyor. Gözlüğünü çıkarıp masaya koyuyor ve uzun süre pencereden dışarı bakıyor.', 'k4_kemal_soyle'],
      ['baba', 'Yarı fiyatına. On iki yıldır. Ben ona selam bile vermedim.', 'k4_kemal_soyle'],
      [N, 'Kalkıp kapıya yürüyor. Kapının kolunu tutuyor, sonra bırakıyor. “Akşam toplantıda” diyor. “Herkesin önünde.”', 'k4_kemal_soyle'],
      [N, 'Annen telefonunu ters çevirip masaya koyuyor. “Kemal Bey’in telefonu pirinçte” diyor. “Belki mesajlar da pirinçte kalır.”', 'k4_kemal_sakla'],
      [N, 'Baban gazetesinden başını kaldırıyor. “Ne oldu?” diye soruyor. Annen “Hiç” diyor ve çay koymaya kalkıyor.', 'k4_kemal_sakla'],
      [N, 'Arda odasından çıkıyor. Kulaklığı boynunda, yüzü bembeyaz.'],
      ['arda', 'Akşamki toplantıda gece gürültüleri de var. Üçüncü kattan. Yani benden. Yani borudan.']],
      next: 'd1' },

    d1: { set: 'ev', on: ['arda'], lines: [
      [N, 'Arda yatağının kenarına oturup ellerini dizlerinin arasına sıkıştırıyor.'],
      ['arda', 'Üç vuruş balkona çık demek. Bir vuruş iyi geceler. İki vuruş… iki vuruşu henüz kullanmadık.'],
      [N, 'Arda gülmeye çalışıyor ama gülemiyor. Telefonu elinde, “Defter” yazan bir ekrana bakıyor.'],
      ['arda', 'Kemal Bey biliyor. Fırının önünde gördü bizi.', 'c7_donup'],
      ['arda', 'Kemal Bey bilmiyor. Daha. Sen oyaladın onu, sağ ol.', 'kemal_oyala'],
      ['arda', 'Defne seni sevdi bu arada. “Arda’nın kardeşi iyi biri” dedi.', 'defne_tanis']],
      tepki: [{ satir: 1, secenekler: [{ t: 'İki ne demek?', y: 0, cevap: 'Bilmiyorum. Daha karar vermedik.' }, { t: '(gül)', y: 1, ifade: 'gulumse' }] }],
      next: 'd1h' },

    d1h: { set: 'apartman', on: ['arda'], lines: [
      [N, 'Akşama doğru çöpü indirirken kapıcı dairesinin önünde Hasan Efendi’yi görüyorsun. Elinde buruşmuş bir kâğıt, gözlüğü alnında.'],
      [N, 'Kâğıt bir dilekçe. Kalorifer kazanı her gece ikide bir sesle duruyor; Hasan Efendi her gece kalkıp yeniden yakıyor. Yönetimden bir ustanın gelmesini istiyor.'],
      [N, 'Dilekçenin yarısı karalanmış. “Ben iyi yazamam” diyor. “Akşam okuyacaklar, gülerler.”'],
      [N, 'Merdivenden Arda sesleniyor: “Toplantıya yarım saat var, gel artık! Annem börek yaptı, kimse dokunmasın diyor!”']],
      ipucu: 'Bir kapıcının dilekçesi toplantının en kısa maddesi olabilir. Ya da kimsenin dinlemediği madde.',
      choices: [
        { t: 'Dilekçeyi al, merdivende baştan temize çek.', to: 'd1i', set: 'd1_hasan_yaz' },
        { t: '“Toplantıda sizin yerinize ben söylerim Hasan Efendi.”', to: 'd1i', set: 'd1_hasan_soz' },
        { t: '“Kemal Bey’e verin, o halleder.” Çöpü bırakıp yukarı çık.', to: 'd1i', set: 'd1_hasan_gec' }] },

    d1i: { set: 'apartman', on: ['anne', 'baba', 'kemal', 'defne'], lines: [
      [N, 'Annen toplantıya bir tepsi börekle iniyor. “Ellerim boş gitmem” diyor. Kemal Bey’in karısı da bir tepsi börekle inmiş; aynı börek, aynı tepsi.'],
      [N, 'İki tepsi masanın iki ucuna konuyor. Kimse ikisinden birine uzanmıyor.'],
      [N, 'Geriye üç boş sandalye kalmış: biri babanla Kemal Bey’in arasında, biri arkada Defne’nin yanında, biri Nebahat Hanım’ın yanında, tutanak defterinin dibinde.']],
      ipucu: 'Bir toplantıda nereye oturduğun, kimin sözünü keseceğini belirler.',
      choices: [
        { t: 'Babanla Kemal Bey’in arasına otur. İki börekten birer dilim al.', to: 'd2', set: 'd1_otur_orta' },
        { t: 'Arkaya, Defne’nin yanına geç.', to: 'd2', set: 'd1_otur_defne' },
        { t: 'Nebahat Hanım’ın yanına otur: “Tutanakta yardım edeyim mi?”', to: 'd2', set: 'd1_otur_nebahat' }] },

    d2: { set: 'apartman', on: ['kemal', 'baba', 'defne'], lines: [
      [N, 'Akşam sekiz. Giriş katına on iki plastik sandalye dizilmiş; dördü kırmızı, sekizi beyaz. Kırmızılar hep aynı ailelere düşüyor.'],
      [N, 'Kapıcı Hasan Efendi kapının yanında ayakta duruyor. İkinci kattan emekli öğretmen Nebahat Hanım tutanak defterini dizine yaslamış.'],
      [N, 'Beşinci katın yeni evlileri sandalyelerini birbirine yaklaştırıp el ele oturuyor. Her şeye gülüyorlar.'],
      [N, 'Kemal Bey başköşede. Telefonu yok; pirinçte. Defne arkada, bir duvara yaslanmış.'],
      ['kemal', 'Gündem maddesi bir: balkon suyu. Saksılarımın suyu Nihat Bey’in çamaşırına damlıyormuş. On iki yıldır.'],
      [N, 'Baban sandalyesinde dimdik oturuyor, bıyığını sıvazlıyor. Kemal Bey’e bakmıyor.', 'k4_kemal_sakla'],
      [N, 'Baban Kemal Bey’e bakıyor. Yıllardır ilk kez dosdoğru yüzüne bakıyor ve Kemal Bey bunu fark edip boğazını temizliyor.', 'k4_kemal_soyle']],
      ipucu: 'Balkon suyu on iki yıllık bir kavganın bahanesi. Bahaneyi ortadan kaldırırsan geriye ne kalır?',
      choices: [
        { t: '“Saksılara altlık alalım. Parasını ben veririm.”', to: 'd2b', set: 'su_altlik', guven: { aile: +1 } },
        { t: '“Babam çamaşırı başka yere asar. Değil mi baba?”', to: 'd2b', set: 'su_baba' },
        { t: '“Defne’ye soralım. Saksıları o suluyor.”', to: 'd2b', set: 'su_defne' }] },

    d2b: { set: 'apartman', on: ['kemal', 'baba', 'defne'], lines: [
      [N, 'Nebahat Hanım deftere yazıyor: “Altlık alınacak. Bedeli üçüncü kattan.” Kemal Bey bir şey diyemiyor; bu kadar kolay biteceğini beklememiş.', 'su_altlik'],
      [N, 'Baban sana dönüp bakıyor ve bir süre düşünüyor. “Asarım” diyor. “Mandal da benden.” Beşinci katın yeni evlileri alkışlıyor.', 'su_baba'],
      [N, 'Defne arkadan öne çıkıyor. “Ben suluyorum” diyor. “Bundan sonra az sularım.” Kemal Bey kızına ilk kez şaşkın şaşkın bakıyor.', 'su_defne'],
      [N, 'Nebahat Hanım araya bir madde ekliyor. “Kapıcımızın dilekçesi var” diyor ve senin temize çektiğin kâğıdı okuyor. Kazan ustası oybirliğiyle kabul ediliyor.', 'd1_hasan_yaz'],
      [N, 'Elini kaldırıp Hasan Efendi’nin kazanını anlatıyorsun. Kemal Bey “Kazan da benim işim” diyor ve deftere yazdırıyor. Hasan Efendi kapıda ellerini ovuşturuyor.', 'd1_hasan_soz'],
      [N, 'Hasan Efendi dilekçesini Kemal Bey’e uzatıyor. Kemal Bey kâğıdı katlayıp cebine koyuyor; madde gündeme hiç gelmiyor.', 'd1_hasan_gec'],
      ['kemal', 'Gündem maddesi iki: üçüncü kattan gece gürültüleri. Saat birde, ikide boruya vuruluyor. Tak, tak, tak.'],
      [N, 'Herkes üçüncü kata, yani size dönüyor. Arda sandalyesinde küçülüyor.']],
      next: 'g4kanit' },

    g4kanit: { set: 'apartman', on: ['kemal', 'arda'], lines: [
      [N, 'Nebahat Hanım kalemini kaldırmış bekliyor. Gürültünün kaynağını birinin göstermesi lazım.']],
      ipucu: 'Gerçeği göstermek kardeşini satmak demek değil. Bir boru kendi başına vurmaz ama bir sebebi olabilir.',
      oyun: { tur: 'kanit', kim: 'kemal', soru: 'Kemal Bey’e gece gürültüsünün kaynağı olarak ne gösteriyorsun?', esyalar: [
        { id: 'boru', ad: 'Kalorifer borusu', t: 'Eski demir boru, gece soğuyunca tıkırdıyor.', sonuc: 'dogru', tepki: 'Kemal Bey gençliğinde kalorifercilik yapmış. Boruya kulağını dayıyor, “Hava yapmış bu” diyor. “Yarın açarım.” Arda nefesini bırakıyor.' },
        { id: 'arda', ad: 'Arda', t: 'Kardeşin. Gece boruya vuran o.', sonuc: 'yanlis', tepki: 'Arda’yı gösterince Kemal Bey kaşlarını çatıyor. Defne arkada başını eğiyor. Arda sana bir daha bakmıyor.' },
        { id: 'pasa', ad: 'Hasan Efendi’nin kedisi', t: 'Üç yıldır kayıp. Belki de değil.', sonuc: 'komik', tepki: 'Tam o sırada boru tıkırdıyor ve kalorifer peteğinin arkasından bir kedi çıkıyor. Hasan Efendi “Paşa!” diye bağırıyor. Üç yıldır bodrumun borularında yaşıyormuş.' }] },
      choices: [
        { t: 'Boruyu gösterdin.', to: 'd3', sonuc: 'dogru', adim: 'a4_toplanti.gurultu', set: 'gurultu_boru' },
        { t: 'Arda’yı gösterdin.', to: 'd3', sonuc: 'yanlis', set: 'gurultu_arda', guven: { koz: +1 } },
        { t: 'Paşa çıktı.', to: 'd3', sonuc: 'komik', adim: 'a4_toplanti.gurultu', set: 'gurultu_pasa' },
        { t: 'Kimse bir şey göstermedi.', to: 'd3', set: 'gurultu_yok' }] },

    d3: { set: 'apartman', on: ['kemal', 'baba', 'defne', 'arda'], lines: [
      [N, 'Paşa toplantının geri kalanını Hasan Efendi’nin kucağında geçiriyor. Nebahat Hanım tutanağa yazıyor: “Kedi bulundu. Kedi kiracıdır.”', 'gurultu_pasa'],
      [N, 'Arda sandalyesinden kalkıp çıkıyor. Merdivende ayak sesleri hızlanıyor; kapı çarpıyor.', 'gurultu_arda'],
      ['kemal', 'Gündem maddesi son: yönetici seçimi. Adaylar ben ve Nihat Bey. Oylar kavanoza.'],
      [N, 'Defne elini kaldırıyor: “Ben de adayım. Hukuk okuyorum, tutanakları ben düzenlerim.” Nebahat Hanım memnun memnun başını sallıyor.'],
      [N, 'Kemal Bey kızına bakıyor, sonra babana. Baban bıyığını sıvazlıyor.'],
      [N, 'Ortada oturduğun için iki börekten de yiyorsun. Annen de Kemal Bey’in karısı da sana bakıyor; ikisinin de gözü “Hangisi daha güzel?” diye soruyor.', 'd1_otur_orta'],
      [N, 'Defne yanında fısıldıyor: “Arda oy pusulasını bana verdi, babamı yazmamı istedi.” Sonra gülerek kâğıdı gösteriyor: kendi adını yazmış.', 'd1_otur_defne'],
      [N, 'Nebahat Hanım tutanağın kenarına senin için bir not düşüyor: “Genç, düzgün yazı.” Sonra kalemini sana veriyor; oyları sen sayacaksın.', 'd1_otur_nebahat'],
      [N, 'Nebahat Hanım sana bir kâğıt uzatıyor. Kalemi ağzında, gözü sende.']],
      ipucu: 'Bir oy, bir apartmanın on iki yılı. Kimin adını yazarsan o kapı açılır.',
      choices: [
        { t: 'Kâğıda yaz: “Nihat Karaca.” Altına küçük bir ekmek çiz.', to: 'd3b', set: 'oy_baba', adim: 'a4_toplanti.oy' },
        { t: 'Kâğıda yaz: “Kemal Kaya.”', to: 'd3b', set: 'oy_kemal', adim: 'a4_toplanti.oy', guven: { aile: +1 } },
        { t: 'Kâğıda yaz: “Defne Kaya.”', to: 'd3b', set: 'oy_defne', adim: 'a4_toplanti.oy' }] },

    d3b: { set: 'apartman', on: ['kemal', 'baba', 'defne'], lines: [
      [N, 'Oylar sayılıyor. Baban bir oy farkla kazanıyor. Kemal Bey ayağa kalkıp elini uzatıyor; baban bir saniye bekleyip o eli sıkıyor.', 'oy_baba'],
      [N, 'Kemal Bey bir oy farkla kazanıyor. Baban kalkıp elini uzatıyor. “Yarın sabah dörtte fırında bir çay?” diyor. Kemal Bey’in bıyığı titriyor.', 'oy_kemal'],
      [N, 'Defne yedi oyla kazanıyor. Kemal Bey ile baban aynı anda kızın arkasından alkışlıyor ve birbirlerini fark edip duruyorlar.', 'oy_defne'],
      ['baba', 'Kemal. Unun parası. Bundan sonra tam fiyat.', 'k4_kemal_soyle'],
      ['kemal', 'Tam fiyat olmaz Nihat. Zafer Abi’nin oğlusun sen. Yarım olur.', 'k4_kemal_soyle'],
      [N, 'Toplantı dağılırken merdivende biri sana el sallıyor. Ege. Basamakların ortasına oturmuş, kulaklığı boynunda.']],
      next: 'd4' },

    d4: { set: 'apartman', mood: 'gece', on: ['ege'], lines: [
      [N, 'Ege elindeki zarfı sana gösteriyor. Almanca bir mektup; köşesinde kurşun kalemle bir kaset çizilmiş.'],
      ['ege', 'Üç hafta önce istifa ettim. Stüdyodan. Evi kapattım, eşyalar bir arkadaşın bodrumunda.'],
      ['ege', 'Dönüş biletim yok. Annem düğünden sonra döneceğimi sanıyor. Onur da. Kimse bilmiyor?'],
      [N, 'Basamakta yanına oturuyorsun. Merdiven ışığı otomatik; bir dakika sonra sönüyor ve ikiniz karanlıkta kalıyorsunuz.'],
      [N, 'Ege ışığı yakmak için kalkmıyor.']],
      ipucu: 'Ege bir sırrı sana verdi. Ona ne söyleyeceğin bu merdivenden çok daha uzağa gidecek.',
      choices: [
        { t: '“Kal o zaman. Burada da kayıt yapılır.”', to: 'd4b', set: 'd4_ege_kal', guven: { ege: +1 } },
        { t: '“Neden döndün Ege?”', to: 'd4b', set: 'd4_ege_neden', guven: { ege: +1 } },
        { t: '“Onur’a söylemen lazım. Abin o senin.”', to: 'd4b', set: 'd4_ege_onur', guven: { aile: +1 } }] },

    d4b: { set: 'apartman', mood: 'gece', on: ['ege'], lines: [
      [N, 'Ege karanlıkta gülüyor. “Kal” diyor. “Yedi yıl önce de bu kelimeyi bekliyordum.” Elini uzatıp ışığı yakıyor.', 'd4_ege_kal'],
      ['ege', 'Bilmiyorum. Bir gün stüdyoda birinin kaydındaki nefesi silerken kendi nefesimi duydum. Sonra bilet aldım?', 'd4_ege_neden'],
      [N, 'Ege başını sallıyor. “Düğünden sonra” diyor. “Abimin düğününü benim yüzümden kimse hatırlamasın.”', 'd4_ege_onur'],
      [N, 'Ege kalkarken senin telefonuna bir mesaj düşüyor. Turgut Dayı: “Yarın on bir. Kuzguncuk. Alıcı geliyor. Gelmezsen gelme.”']],
      next: 'd4s' },

    d4s: { set: 'iskele', on: ['selin'], lines: [
      [N, 'Pazartesi sabahı, Üsküdar vapuru. Kuzguncuk’a giderken telefonun çalıyor. Selin; saat dokuzda, iş yerinden.'],
      ['selin', 'Belediyeye başvurdum. Perşembe sabahına yer açılınca haber verecekler. Nüfus cüzdanını hazır tut; fotokopi değil, aslı.', 'k3_selin_kac'],
      ['selin', 'Onur’a söylemedim. Sen de söyleme. Bir de… bugün dayının işine karışma. Bu hafta olay istemiyorum.', 'k3_selin_kac'],
      ['selin', 'Salon menüyü değiştirmiş. Zeytinyağlı yaprak sarma çıkmış, yerine “füzyon başlangıç” gelmiş. Ne demek bu?', 'k3_selin_dur'],
      ['selin', 'Annem sinirden cam siliyor. Sevim Hanım füzyonu sevdi. Bugün dayının işi de var, biliyorum. Sen hangisine yetişirsin?', 'k3_selin_dur'],
      [N, 'Vapurun arkasında bir martı simit kapmak için bir çocuğun elinin üstünde bekliyor. Kuzguncuk iskelesi görünüyor bile.']],
      ipucu: 'Selin bugün kendi işini düşünüyor. Ona ne söz vereceğin, akşam sofrasında yüzüne bakışını değiştirir.',
      choices: [
        { t: '“Hangi perşembe olursa orada olacağım abla. Söz.”', to: 'd5', set: 'd4_selin_soz', if: 'k3_selin_kac' },
        { t: '“Sarmayı ben hallederim. Salonu akşam ararım.”', to: 'd5', set: 'd4_selin_soz', if: 'k3_selin_dur' },
        { t: '“Abla, şu an dayımla anneannem var. Sonra konuşalım mı?”', to: 'd5', set: 'd4_selin_sonra' }] },

    d5: { set: 'kuzguncuk', on: ['turgut', 'anneanne'], lines: [
      [N, 'Pazartesi saat on bir. Anneannenin bahçesine mavi plastik bir masa örtüsü serilmiş; Turgut Dayı sabah erkenden getirmiş.'],
      [N, 'Müteahhit Bülent Bey deri ceketli, güneş gözlüklü. Erik ağacına bakıp “Bu kesilir” diyor. Kovadaki kuş yuvasına bakıp “Kuşlar da taşınır” diyor.'],
      [N, 'Parmaklıkta levha yok. Bülent Bey levhayı sorunca Turgut Dayı sana bakıyor.', 'k2_tabela_sok'],
      [N, 'Levha parmaklıkta duruyor. Bülent Bey onu fotoğraflıyor, “Güzel, resmi” diyor.', 'k2_tabela_birak'],
      [N, 'Turgut Dayı sözleşmeyi masaya koyuyor. Anneannen gözlüğünü takıyor, kâğıda uzun uzun bakıyor, sonra gözlüğünü çıkarıyor.'],
      ['turgut', 'İmzala anne. Ben her şeyi okudum. Sorun yok.'],
      [N, 'Bülent Bey kovayı daldan indirmek için uzanıyor. Kuşlar kaçıyor; yuvanın dibinden katlanmış, sararmış bir kâğıt düşüyor.']],
      next: 'd5y' },

    d5y: { set: 'kuzguncuk', on: ['turgut', 'anneanne'], lines: [
      [N, 'Kâğıt ayağının dibine düşüyor. Açıyorsun: çizgili bir defter yaprağı, kurşun kalemle yazılmış titrek, büyük harfler.'],
      [N, 'Tek cümle, üç kez yazılmış. Her seferinde harfler biraz daha düzgün: “BU EV BENİM. BU EV BENİM. BU EV BENİM.”'],
      [N, 'Kimin yazdığını bilmiyorsun. Ama yuvaya bir kuştan başka kimse uzanmaz; bir de kovayı asan.'],
      [N, 'Bülent Bey “Ne o, tapu mu?” diye gülüyor. Anneannen uzaktan sana bakıyor, gözlüğü elinde.']],
      ipucu: 'Bu kâğıt bir mülk belgesi değil. Ama yazan için ondan daha önemli olabilir.',
      choices: [
        { t: 'Kâğıdı katla, Bülent Bey görmeden cebine koy.', to: 'd5z', set: 'd5_kagit_cep' },
        { t: 'Kâğıdı yuvaya geri koy, kovayı Bülent Bey’in elinden alıp dala as.', to: 'd5z', set: 'd5_kagit_yuva' },
        { t: 'Kâğıdı yüksek sesle oku: “Bu ev benim.”', to: 'd5z', set: 'd5_kagit_oku' }] },

    d5z: { set: 'kuzguncuk', on: ['turgut', 'anneanne'], lines: [
      [N, 'Kâğıt cebinde, göğsüne yakın duruyor. Bülent Bey çoktan ağacı ölçmeye dönmüş.', 'd5_kagit_cep'],
      [N, 'Kovayı dala asıyorsun. Bülent Bey omuz silkiyor. Kuşlardan biri hemen geri dönüp kovanın kenarına konuyor.', 'd5_kagit_yuva'],
      [N, 'Bahçede bir an kimse konuşmuyor. Turgut Dayı kravatını gevşetiyor. Anneannen ise başını dikleştirip gülümsüyor, sanki biri ona alkış tutmuş.', 'd5_kagit_oku'],
      [N, 'Kahve fincanını almak için mutfağa girdiğinde Turgut Dayı’nın telefonu tezgâhta titriyor. Ekranda bir banka bildirimi: “Kefil olduğunuz krediden 4. taksit gecikmiştir.”']],
      next: 'd6' },

    d6: { set: 'kuzguncuk', on: ['turgut'], soru: 'Turgut Dayı’nın borcunu ne yapacaksın?', lines: [
      [N, 'Turgut Dayı mutfağa giriyor ve telefonun ekranını senin elinde görüyor. Kapıyı arkasından kapatıyor.'],
      ['turgut', 'Bir arkadaşın lokantasına kefil oldum. Arkadaş kaçtı. Ev satılmazsa benim evim gidiyor.', 'b4_dayi_sor'],
      ['turgut', 'Bir arkadaşın lokantasına kefil oldum. Kaçtı. Annem bilirse kendi evini satar, bana verir. Bunu istemem.', '!b4_dayi_sor'],
      [N, 'Turgut Dayı’nın kravatı yamuk. Bu sabah ilk kez kravatını düzeltmeyi unutmuş.'],
      ['turgut', 'Bilirsen bil. Ama anneme söyleme. Ben bir yol bulurum.'],
      [N, 'Bahçeden Bülent Bey’in sesi geliyor: “Saniye Hanım, kalem burada!”']],
      ipucu: 'Bir sırrı saklamak dayını korur. Söylemek anneanneni. İkisini birden korumak mümkün mü?',
      choices: [
        { t: 'Bahçeye çık ve herkesin önünde söyle: “Dayımın borcu var anneanne. Ev o yüzden satılıyor.”', to: 'd6b', set: 'k4_dayi_soyle', guven: { koz: +1, aile: -1 },
          buyuk: 'Turgut Dayı’nın borcunu herkesin önünde söyledin.' },
        { t: '“Söylemem dayı. Ama bugün imza yok. Bir yol bulacağız, beraber.”', to: 'd6b', set: 'k4_dayi_sakla', guven: { aile: +1 },
          buyuk: 'Dayının sırrını sakladın ve imzayı durdurdun.' }] },

    d6b: { set: 'kuzguncuk', on: ['turgut', 'anneanne'], lines: [
      [N, 'Bahçede kimse kıpırdamıyor. Bülent Bey güneş gözlüğünü çıkarıyor. Anneannen kalemi masaya bırakıyor.', 'k4_dayi_soyle'],
      ['anneanne', 'Turgut. Doğru mu?', 'k4_dayi_soyle'],
      [N, 'Turgut Dayı cevap vermiyor. Arkasını dönüp bahçe kapısından çıkıyor. Lokum kutusu masada kalıyor.', 'k4_dayi_soyle'],
      [N, 'Turgut Dayı bir süre sana bakıyor. Sonra başını sallıyor ve bahçeye çıkıyor: “Bülent Bey, bugün imza yok. Annemin okuması lazım.”', 'k4_dayi_sakla'],
      [N, 'Bülent Bey omuz silkiyor. “Bir hafta” diyor. “Sonra teklif biter.”', 'k4_dayi_sakla'],
      [N, 'Anneannen sözleşmeyi önüne çekiyor. Parmağını ilk satırın üstünde gezdiriyor ve bir süre sonra durduruyor.'],
      ['anneanne', 'Kuzum, gel. Bunu bana sen oku. Benim gözüm…']],
      next: 'd7' },

    d7: { set: 'kuzguncuk', on: ['anneanne'], lines: [
      [N, 'Anneannen cümlesini bitirmiyor. Gözü değil mesele; sen bunu biliyorsun.', 'g2_defter'],
      [N, 'Alt kattaki rafta gördüğün mavi defter aklına geliyor: sayfalar dolusu A harfi.', 'g2_defter'],
      [N, 'Terzinin çekmecesindeki başparmak izi aklına geliyor. “Saniye Hanım hiçbir şeye imza atmaz.”', 'g3_kalip'],
      [N, 'Sözleşmenin üçüncü sayfasında küçük harflerle bir madde var: “Satıcı yapım süresince, yaklaşık iki yıl, kendi konutunu kendisi temin eder.”'],
      [N, 'Yani anneannen iki yıl evsiz kalacak. Turgut Dayı bu maddeyi okumamış olabilir. Ya da okumuş.']],
      ipucu: 'Anneannen sana güvendi. Sözleşmeyi nasıl okuyacağın evin de, anneannenin de kaderini değiştirir.',
      choices: [
        { t: 'Maddeyi yüksek sesle, olduğu gibi oku.', to: 'd7b', set: 'd7_oku_dogru', adim: 'a4_toplanti.sozlesme', guven: { aile: +1 } },
        { t: 'Kâğıdı ona geri ver: “Sen oku anneanne. Ben yanındayım.”', to: 'd7b', set: 'd7_sen_oku', adim: 'a4_toplanti.sozlesme' },
        { t: 'Üçüncü sayfayı atla. Bugün daha fazla yıkılmasın.', to: 'd7b', set: 'd7_atla' }] },

    d7b: { set: 'kuzguncuk', on: ['anneanne', 'alaz?k1_foto_alaz'], lines: [
      [N, 'Anneannen dinliyor. “İki yıl” diyor. “İki yıl ben nerede otururum? Erik ağacının yanında mı?” Sözleşmeyi ikiye katlıyor.', 'd7_oku_dogru'],
      [N, 'Anneannen kâğıda bakıyor. Uzun bir süre. Sonra parmağını bir kelimenin üstünde durduruyor ve yavaş yavaş heceliyor: “SA-TI-CI.”', 'd7_sen_oku'],
      [N, 'Heceyi bitirince sana bakıyor. Utanmıyor; gururlu bir şey var yüzünde.', 'd7_sen_oku'],
      [N, 'Sayfaları çeviriyorsun. Anneannen başını sallıyor ama elleri dizinde kenetli.', 'd7_atla'],
      ['anneanne', 'Bir yıldır çarşamba akşamları okula gidiyorum. Kuzguncuk İlkokulu. Halk eğitim kursu. On iki kişiyiz, ben sondan ikinciyim.'],
      ['anneanne', 'Deden okurdu. Bana hep o okurdu. Kırk yıldır kimse okumadı.'],
      [N, 'Cebindeki kâğıdı çıkarıp ona uzatıyorsun. Anneannen kâğıdı tanıyor. “İlk düzgün yazdığım cümle” diyor. “Kime göstereceğimi bilemedim, kuşlara verdim.”', 'd5_kagit_cep'],
      [N, 'Anneannen erik ağacına bakıyor. “Kuşlar benim kâğıdımı sakladı” diyor. “Sen de geri verdin. İkiniz de iyi ettiniz.”', 'd5_kagit_yuva'],
      [N, 'Anneannen gülümsüyor. “Bülent Bey’in yüzünü gördün mü?” diyor. “Kırk yıldır kimse benim yazdığımı yüksek sesle okumadı.”', 'd5_kagit_oku'],
      [N, 'Bahçenin kapısında Alaz duruyor. Kovayı ve içindeki yuvayı çekmiş, şipşak fotoğrafı sallaya sallaya kurutuyor. Fotoğrafı sana veriyor.', 'k1_foto_alaz'],
      [N, 'Telefonun titriyor. Selin yazıyor: “Cumartesi bekârlığa veda. Organizatör sensin. Şart: kimse telefona dokunmayacak. Özellikle ben.”']],
      next: 'd7c' },

    d7c: { set: 'ev', mood: 'gece', on: ['anne', 'baba', 'selin'], lines: [
      [N, 'Akşam yemeğinde annen kuru fasulye pişirmiş. Masada herkes var ama kimse ekmeğe uzanmıyor.'],
      [N, 'Aile grubu bütün gün Turgut Dayı’yı konuştu. Annen telefonunu sessize almış ama ekran her dakika yanıyor.', 'k4_dayi_soyle'],
      [N, 'Annen kaşığını bırakıyor. “Turgut bugün beni aradı” diyor. “Ağladı. Turgut hiç ağlamaz.”', 'k4_dayi_sakla'],
      ['anne', 'Bir şey biliyorsan söyle. Annemle ilgiliyse benim de bilmem lazım.'],
      [N, 'Selin tabağının kenarına bir liste yazıyor gibi çatalıyla çizgiler çekiyor. Baban ekmeği bölüyor, yarısını sana uzatıyor.'],
      [N, 'Selin masanın altından ayağıyla ayağına dokunuyor; sabahki sözün için teşekkür ediyor.', 'd4_selin_soz'],
      [N, 'Selin sabah telefonu kapattığından beri sana tek kelime söylemedi. Tuzu bile annenden istiyor.', 'd4_selin_sonra'],
      ['baba', 'Gülten, çocuğun üstüne gitme. Ne bildiyse kendisi söyler.'],
      ['anne', 'Bu ailede herkes kendisi söyleyecek diye bekliyoruz. Kimse söylemiyor.']],
      ipucu: 'Annenin bir kardeşi, bir annesi var. Ve ikisi de bu masada değil.',
      choices: [
        { t: '“Anneannem okuma kursuna gidiyor anne. Bir yıldır.”', to: 'd7d', set: 'd7c_okuma_soyle', guven: { koz: +1 } },
        { t: '“Anneannem sözleşmeyi imzalamadı. Şimdilik bu kadarını bil.”', to: 'd7d', set: 'd7c_imza_yok', guven: { aile: +1 } },
        { t: 'Ekmeği al ve sus.', to: 'd7d', set: 'd7c_sus' }] },

    d7d: { set: 'ev', mood: 'gece', on: ['anne', 'selin'], lines: [
      [N, 'Annen bir süre hiçbir şey demiyor. Sonra kalkıp telefonunu alıyor, balkona çıkıyor ve anneanneni arıyor. Camın arkasından ağladığını görüyorsun.', 'd7c_okuma_soyle'],
      [N, 'Annen başını sallıyor. “İmzalamadı” diye tekrarlıyor. “Annem hiçbir şeye imza atmaz zaten.” Gülüyor, ama sesi çatlıyor.', 'd7c_imza_yok'],
      [N, 'Annen yemeğini bitirmeden kalkıp bulaşığa giriyor. Sular uzun süre akıyor.', 'd7c_sus'],
      [N, 'Selin masanın altından sana bir kâğıt uzatıyor: “Veda listesi. Yer: ? Müzik: ? Telefon: YASAK.” Altına küçük harflerle ekliyor: “Ege gelsin mi?”']],
      next: 'd8' },

    d8: { set: 'kuzguncuk', mood: 'gece', on: [], son: true, lines: [
      [N, 'Gece on bir. İki aile grubuna birden Sevim Hanım’dan uzun bir mesaj düşüyor.'],
      [N, 'Sevim Hanım’dan bir mesaj: “Almanya’dan bir zarf geldi, açtım. Ege işinden istifa etmiş. Bu sefer yayın yok. Sadece anneyim.”'],
      [N, 'Mesajın altına kimse bir şey yazmıyor. Onur bir kalp atıyor, sonra siliyor.'],
      [N, 'Ege’den bir mesaj geliyor: “Kuzguncuk’tayım. İskelede. Sen bilen tek kişiydin.”', 'd4_ege_kal'],
      [N, 'Ege’den bir mesaj geliyor: “Kuzguncuk’tayım. İskelede. Annem öğrendi.”', '!d4_ege_kal'],
      [N, 'Aşağıdan kazanın bir kez öksürüp sustuğunu duyuyorsun. Hasan Efendi’nin terlikleri bodrum merdiveninde şaklıyor; usta perşembe gelecekmiş.', 'd1_hasan_yaz'],
      [N, 'Aşağıdan kazanın bir kez öksürüp sustuğunu duyuyorsun. Hasan Efendi’nin terlikleri bodrum merdiveninde şaklıyor; usta perşembe gelecekmiş.', 'd1_hasan_soz'],
      [N, 'Aşağıdan kazanın bir kez öksürüp sustuğunu duyuyorsun. Hasan Efendi yine kalkıyor; dilekçesi hâlâ Kemal Bey’in cebinde.', 'd1_hasan_gec'],
      [N, 'Son otobüse yirmi dakika var. Selin’in vedası ise cumartesi.']],
      gelecek: 'Gece yarısı bir iskele, cumartesi bir veda gecesi. Ve Selin’in telefonu sepetin dışında kalacak.' }
  }
};
