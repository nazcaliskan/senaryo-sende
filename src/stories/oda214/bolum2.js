import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 2: "Saksıdaki Not"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/ODA214_KANON.md
// Ekin'in gittiği sabah: saksıdaki not, Gülay Hoca'nın vizesi, Nurten Abla'nın turnike kaydı (04:12), yurt müdürü Cengiz Bey
// (kayıt denetimi, bekleme listesinde kırk iki kişi), Sarp laptopu ister, babanın mesajı, Ilgaz pencereye çakıl atar,
// 03:17'de Fısıltı Kutusu oyuncuya yazar.
// Mekânlar: oda, okul (amfi, koridor), apartman (danışma), resmi_daire (yurt müdürlüğü).
// Okunan önceki bayraklar: k1_madde_imza / _sor / _yalan, k1_gece_durdur / _birak / _atki.
// Büyük kararlar: k2_laptop_ver / k2_laptop_birlikte / k2_laptop_verme (b5), k2_baba_yazma / k2_baba_ekin / k2_baba_ben (b6).
// Sonraki bölümlerin okuduğu küçük bayrak: g2_dm_yaz / g2_dm_sus / g2_dm_oyna (9. bölümde Barış hatırlar).
// Genişletme (2026-12): g2liste müdürlük kapısında bekleme listesindeki Mert (g2_mert_bos / _valiz / _sus -> b4b) · g2saat Ekin'in
//   23:40'a kurulu çalar saati (g2_saat_sustur / _pencere / _ac -> b8) · tepki: b2b, b5.

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  gorevler: [
    { id: 'o2_not', ad: 'Saksıdaki not', alt: '“Babam gelirse ona iyi olduğumu söyle. Gerisini söyleme.” Gerisi ne? Önce ne olduğunu öğren.',
      adimlar: [{ id: 'nurten', ad: 'Turnike kaydını gör' }, { id: 'oda', ad: 'Ekin’in köşesinde iz ara' }, { id: 'anne', ad: 'Anneni sakinleştir' }],
      gerek: 2,
      odul: { guven: { nurten: +1 }, not: 'Nurten Abla sana daha çok güveniyor · ipucu: Ekin gece dört buçukta bir şarkı istedi. Nereden aradı?' } }],
  onceki: [
    ['Anayasayı olduğu gibi imzaladın. Ekin’e hiçbir şey sormadın.', 'k1_madde_imza'],
    ['Ekin’e daha ilk gün gece nereye gittiğini sordun. “Kütüphane” dedi.', 'k1_madde_sor'],
    ['Dördüncü maddeyi sen yazdın: “Kimse kimseye yalan söylemeyecek.”', 'k1_madde_yalan'],
    ['Gece 03:17’de Fısıltı Kutusu “214’te okumayan biri yatıyor” yazdı.'],
    ['04:12’de Ekin’in önüne geçtin. Seni yavaşça kenara çekip gitti.', 'k1_gece_durdur'],
    ['04:12’de Ekin’e “Dön ama” dedin. “Sulayacaksın” deyip gitti.', 'k1_gece_birak'],
    ['04:12’de Ekin senin atkınla çıktı.', 'k1_gece_atki']],
  nodes: {
    g2soguk: { set: 'oda', mood: 'gece', soguk: true, lines: [
      [N, 'Gece on bir. Kapağında kaktüs çıkartması olan bir laptop, şarja takılınca kendi kendine aydınlanıyor.'],
      [N, 'Ekranın köşesine bir mesaj düşüyor. Gönderen “Babam”. İlk kelimesi: “Yavrum.”'],
      [N, 'Ama o mesaja daha çok var. Şimdi saat sabahın sekiz kırkı ve elinde saksıdan çıkmış bir kâğıt duruyor.']],
      next: 'b0' },

    b0: { set: 'oda', mood: 'safak', bolum: 'Bölüm 2 · Saksıdaki Not', soru: 'Saat 08:41. Nereye koşacaksın?', lines: [
      [N, 'Kâğıdı saksıdan çekiyorsun. Toprak nemli; Ekin gitmeden Profesör’ü sulamış, notu da sonra toprağa gömmüş.'],
      [N, 'Mavi defterden yırtılmış küçük bir sayfa. Ekin bu sefer yavaş ve dikkatli yazmış: “Babam gelirse ona iyi olduğumu söyle. Derslerimin iyi olduğunu söyle. Gerisini söyleme. Lütfen.”'],
      [N, '“Lütfen”in altı iki kere çizilmiş. İkinci çizgi kâğıdı yırtmış.'],
      [N, 'Dolabın kapağında anayasa duruyor. Dördüncü madde senin el yazınla: “Kimse kimseye yalan söylemeyecek.” Not ise senden tam tersini istiyor.', 'k1_madde_yalan'],
      [N, 'Bir aydır aynı odadasınız. Ekin’in ailesi hakkında tek bildiğin şey, annesine her pazar “burs yattı” dediği.'],
      [N, 'Koridorda iki kişi 214’ün kapısının önünde dikiliyor. Seni görünce biri telefonu cebine sokuyor, öbürü “Günaydın” deyip kaçıyor.'],
      [N, 'Dokuzda vize var. Aşağıda Nurten Abla telefonda, seni görünce elini kaldırıyor: dur. Cebinde Ilgaz arıyor.']],
      ipucu: 'Gülay Hoca mazeret kabul etmiyor. Nurten Abla ise ilk kez seni durduruyor.',
      choices: [
        { t: 'Notu telefon kılıfının arkasına sıkıştır, amfiye koş.', to: 'b1', set: 'b0_vize' },
        { t: 'Önce Nurten Abla’nın camına git.', to: 'b1', set: 'b0_nurten', guven: { nurten: +1 } },
        { t: 'Koşarken Ilgaz’ı aç: “Ekin gitti. Sınavdan sonra anlatırım.”', to: 'b1', set: 'b0_ilgaz', guven: { ilgaz: +1 } }] },

    b1: { set: 'okul', on: ['gulay', 'su', 'baris'], sure: 9, soru: 'Telefon titriyor. Ne yapacaksın?', lines: [
      [N, 'Nurten Abla camı aralıyor, tek cümle söylüyor: “Öğleden sonra yanıma gel, sana göstereceğim bir şey var.” Sonra eliyle seni amfiye doğru itiyor.', 'b0_nurten'],
      [N, 'Ilgaz telefonda tek kelime soruyor: “Nereye?” Bilmiyorsun. “Tamam” diyor, “sınavdan sonra kapıdayım.”', 'b0_ilgaz'],
      [N, 'Amfi büyük ve buz gibi. En aşağıda Gülay Hoca: gri ceket, kalemli topuz, bir elinde kâğıtlar, öbüründe kronometre.'],
      ['gulay', 'Geç kalan, kâğıdını kapıda alır. Kronometre kimse için durmaz.'],
      [N, 'İki sıra önünde Su oturuyor, başını çevirip dudaklarıyla sessizce “Gördün mü?” diyor. Yanında Barış uyuyor gibi ama sarı kılıflı telefonu sıranın altında, ekranı en kısıkta.'],
      [N, 'Kırkıncı dakikada cebin titriyor. Sarp’tan bir mesaj: “Ekin seninle mi? Telefonu kapalı. Gece 04:30’da radyoya mesaj attı, her zamanki şarkıyı istedi. Lütfen bir şey söyle.”'],
      [N, 'Dört buçuk, yani Ekin çıktıktan on sekiz dakika sonra. Gülay Hoca sıraların arasında yürümeye başlıyor, topuklarının sesi merdivenlerde yankılanıyor.']],
      ipucu: 'Gülay Hoca kopya ile endişeyi ayırt edebilen biri mi, birazdan göreceksin.',
      choices: [
        { t: 'Sıranın altından yaz: “Gitti. Nereye, bilmiyorum.”', to: 'b2r', set: 'b1_yazdi', guven: { sarp: +1 } },
        { t: 'Telefonu kapat. Kâğıda dön.', to: 'b2r', set: 'b1_kapat', varsayilan: true }] },

    b2r: { set: 'okul', on: ['gulay', 'su', 'baris', 'ilgaz'], lines: [
      [N, 'Tam “gönder”e basarken bir el telefonu sıranın altından çekip alıyor. Gülay Hoca ekrana bakmadan telefonu kendi cebine koyuyor ve yürümeye devam ediyor. Kâğıda dönüyorsun; talep eğrisinin sonuna, farkında olmadan, küçük bir kaktüs çiziyorsun.', 'b1_yazdi'],
      [N, 'Telefonu kapatıp kâğıda bir talep eğrisi çiziyorsun. Eğrinin sonuna, farkında olmadan, küçük bir kaktüs ekliyorsun.', 'b1_kapat']],
      next: 'b2' },

    b2: { set: 'okul', on: ['gulay', 'su', 'baris', 'ilgaz'], lines: [
      [N, 'Sınav bitince Gülay Hoca seni kapıda durduruyor. Elinde senin kâğıdın var.'],
      ['gulay', 'Al telefonunu. Sana yazan kişi “lütfen” demiş. Kopya çekenler lütfen demez. Bir de talep eğrisinin sonuna kaktüs çizmişsin.', 'b1_yazdi'],
      ['gulay', 'Talep eğrisinin sonuna kaktüs çizmişsin. Neden?', 'b1_kapat'],
      [N, 'Cevap vermeni beklemiyor. Kâğıtları koltuğunun altına sıkıştırıyor.'],
      ['gulay', 'Benim de bir oda arkadaşım vardı. Ankara’da. Bir yaz bütün çiçeklerini kuruttum. Bana hiç kızmadı, sadece yenilerini aldı. Sen kaktüsü kurutma.'],
      [N, 'Topuklarını tıkırdatarak gidiyor. Arkanda Su, Barış ve Ilgaz duruyor; üçü de duydu.']],
      next: 'b2b' },

    b2b: { set: 'okul', on: ['su', 'baris', 'ilgaz'], soru: 'Koridorda herkes sana bakıyor. Ne diyeceksin?', lines: [
      [N, 'Koridorda yüz kişi aynı anda konuşuyor ama bugün kimse fiyat esnekliğini konuşmuyor. Duvar dibinde biri “214” diyor, seni görünce susuyor.'],
      ['su', 'Bu gerçekten çok kritik. Senin oda arkadaşın mı? O sessiz olan? Ben hep bir şey var demiştim. Kim gece çıkar ya?'],
      ['baris', 'Ben gece çıkarım. Pilav için, mutfağa. Bu da sayılır mı? Beni de yazarlar mı şimdi?'],
      [N, 'Barış gülüyor, kimse gülmüyor. Beresini iki eliyle kulaklarına kadar aşağı çekiyor.'],
      ['su', 'Ben sadece diyorum ki, biri bir şey saklıyorsa herkesi ilgilendirir. Burs bizim vergilerimizle.'],
      [N, 'Ilgaz bir adım geride, Barış’ın telefonuna bakıyor. Barış telefonu cebine sokuyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Kritik değil Su.', y: 0, cevap: 'Her şey kritik. Sen bilmiyorsun sadece.' }, { t: '(sus)', y: 0 }] }],
      ipucu: 'Bu grubun içinde 214’ün sesi artık sensin.',
      choices: [
        { t: '“Ekin’in ne sakladığını bilmiyorsun. Ben de bilmiyorum. O yüzden susalım.”', to: 'b2c', set: 'b2_savun', guven: { ilgaz: +1, su: -1 } },
        { t: '“Su, o hesabın yazdığı her şeye inanacak mısın?”', to: 'b2c', set: 'b2_su', guven: { baris: -1 } },
        { t: 'Bir şey deme. Çantanı al, kantine yürü.', to: 'b2c', set: 'b2_sus' }] },

    b2c: { set: 'kafe', on: ['su', 'baris', 'ilgaz'], soru: 'Su cumartesi için seni çağırıyor. Ne diyeceksin?', lines: [
      [N, 'Su bir an duruyor. “Ben de sana inanıyorum zaten” diyor, ama telefonunu bırakmıyor. Ilgaz yürürken omzu omzuna değiyor.', 'b2_savun'],
      [N, 'Su kızarıyor. “İnanmıyorum, okuyorum” diyor. Barış lafı değiştirmek için çok yüksek sesle simit ısmarlıyor.', 'b2_su'],
      [N, 'Kantine yürüyorsun. Arkandan kimse seslenmiyor, ama beş dakika sonra üçü de masanda.', 'b2_sus'],
      [N, 'Kantinde masanın ortasında yine bir tepsi patates var. Barış’ın telefonu yüzde ikide; Ilgaz hiç sormadan kendi şarj aletini uzatıyor.'],
      ['baris', 'Gece üçte öldü bu. Pilavın ortasında. Ben telefon öldürüyorum galiba.'],
      [N, 'Su telefonunu yüzüne tutup bir hikâye çekiyor: kahve bardağı, cam, arkada bulanık bir sen. Altına yazıyor: “Vize günleri ama ruh hâlimiz Nişantaşı brunch.”'],
      ['su', 'Cumartesi sen de gel. Nişantaşı’nda bir yer var, yumurtası altın gibi. Tabii müsaitsen. Belki oda arkadaşını aramaya gidersin, bilmiyorum.'],
      [N, 'Bunu söylerken gözlerini telefondan kaldırmıyor. Ilgaz ise Barış’ın şarja takılan telefonuna biraz fazla uzun bakıyor.']],
      ipucu: 'Su’nun davetinde bir iğne var. Ya da bir yalnızlık.',
      choices: [
        { t: '“Gelirim. Bir sabah da ben kendi hayatımı yaşayayım.”', to: 'b2d', set: 'b2c_evet', guven: { su: +1 } },
        { t: '“Ekin dönmeden hiçbir yere gitmem.”', to: 'b2d', set: 'b2c_hayir', guven: { ekin: +1, su: -1 } },
        { t: '“Ilgaz da gelirse gelirim.”', to: 'b2d', set: 'b2c_ilgaz', guven: { ilgaz: +1 } }] },

    b2d: { set: 'kafe', on: ['su', 'baris', 'ilgaz'], lines: [
      ['su', 'Süper! Saat on bir. Erken değil, merak etme. Ben sabahları... neyse. On bir.', 'b2c_evet'],
      ['su', 'Tamam. Ben sadece dedim. Gerçekten çok kritik değil.', 'b2c_hayir'],
      [N, 'Su bir Ilgaz’a, bir sana bakıyor. “Ilgaz brunch yapar mı?” diye soruyor. Ilgaz “Ben simit yaparım” diyor. Su ilk kez sahiden gülüyor.', 'b2c_ilgaz'],
      [N, 'Barış telefonunu şarjdan çekip kalkıyor. “Ben bir uyuyayım” diyor. “Gece mesaim var.” Kimse ne mesaisi diye sormuyor.'],
      [N, 'Ilgaz onun arkasından bakıyor, sonra sana dönüyor. Bir şey söyleyecek gibi oluyor, vazgeçip patatese uzanıyor.']],
      next: 'b3' },

    b3: { set: 'apartman', on: ['nurten'], soru: 'Nurten Abla raporuna ne yazsın?', lines: [
      [N, 'Yurda döndüğünde C Blok’un panosuna biri Fısıltı’nın gönderisini basıp asmış. Nurten Abla kâğıdı söküyor, dörde katlayıp çekmecesine koyuyor. Çekmecede aynı kâğıttan iki tane daha var.'],
      ['nurten', 'Sabahtan beri üçüncüsü. Bak. Ben bunu kimseye göstermem. Ama sen o odada yatıyorsun.'],
      [N, 'Ekranı sana çeviriyor. “Aydemir, Ekin. C-214. Çıkış. 04:12.” Sonraki satırlarda Ekin’in adı bir daha yok.'],
      ['nurten', 'Her gece on ikiye beş kala çıkardı. Bu sefer dördü on iki geçe. Gönderiden elli beş dakika sonra. Bir insanın bir yılını çantaya koyması için elli beş dakika.'],
      ['nurten', 'Müdür bey benden rapor isteyecek. Ne yazacağımı daha bilmiyorum.']],
      ipucu: 'Nurten Abla on iki yıldır bu camın arkasında. İlk kez birine ne yapacağını soruyor.',
      choices: [
        { t: '“Sadece saati yaz, Abla. Gerisi Ekin’in.”', to: 'b3b', set: 'b3_saat', guven: { nurten: +1 }, delil: 'kart_saat', adim: 'o2_not.nurten' },
        { t: '“Gördüğünü yaz. Her geceyi.”', to: 'b3b', set: 'b3_hepsi', guven: { nurten: -1 }, delil: 'kart_saat', adim: 'o2_not.nurten' },
        { t: '“Bilmiyorum. Ben de bilmiyorum.”', to: 'b3b', set: 'b3_bilmem', delil: 'kart_saat', adim: 'o2_not.nurten' }] },

    b3b: { set: 'apartman', on: ['nurten'], soru: 'Daha fazlasını soracak mısın?', lines: [
      [N, 'Nurten Abla başını sallıyor. “Saat de bir şeydir” diyor ve bir kâğıda yalnızca “04:12” yazıyor.', 'b3_saat'],
      [N, 'Nurten Abla gözlüğünü çıkarıyor. “Her geceyi yazarsam, her gece göz yumduğumu da yazmış olurum” diyor. Kalemi bırakıyor, bir şey yazmıyor.', 'b3_hepsi'],
      [N, 'Nurten Abla “Kimse bilmiyor zaten” diyor. “Asıl dert o.”', 'b3_bilmem'],
      [N, 'Çayını karıştırıyor. Kaşık bardağın kenarına üç kez vuruyor.'],
      ['nurten', 'Geçen nisan bir hafta yoktu. Döndüğünde “annem hastaydı abla” dedi. O günden sonra hiç gece uyumadı bu çocuk.'],
      ['nurten', 'Bir sabah altıyı yirmi geçe girdi, elinde bir poşet simit. Birini bana verdi. “Abla” dedi, “sabah olunca her şey daha az korkunç.”'],
      [N, 'Telefonlardan biri çalıyor. Nurten Abla açmadan önce sana bakıyor; bu bakış “daha fazlasını sorma” da olabilir, “sor” da.']],
      ipucu: 'Nurten Abla anlatmak istiyor ama camın arkasından çıkmak istemiyor.',
      choices: [
        { t: '“Annesi şimdi nasıl, biliyor musun?”', to: 'g2liste', set: 'b3b_anne', guven: { nurten: +1 } },
        { t: 'Telefonu açmasını bekle. Simit için teşekkür et, yukarı çık.', to: 'g2liste', set: 'b3b_birak' }] },

    // Ek sahne (yan karakter): müdürlüğün kapısında bekleme listesindeki Mert. Karşılığı b4b'de, listenin yedinci satırında.
    g2liste: { set: 'apartman', on: ['nurten'], lines: [
      [N, 'Nurten Abla başını iki yana sallıyor. “Sormadım” diyor. “Sorsaydım söylerdi. O yüzden sormadım.” Sonra telefonu açıyor.', 'b3b_anne'],
      [N, 'Nurten Abla telefonu açıyor: “Yok canım, burada kimse kaybolmaz. Sadece geç kalır.”', 'b3b_birak']],
      next: 'g2listeb' },

    g2listeb: { set: 'resmi_daire', soru: 'Kapıdaki çocuğa ne diyeceksin?', lines: [
      [N, 'Öğleden sonra yurt müdürlüğüne iniyorsun. Kapının önünde bir çocuk oturuyor; dizlerinin arasında tekerleği bantlı bir valiz, kucağında şeffaf bir dosya.'],
      [N, 'Dosyanın üstünde kurşun kalemle yazılmış: “Bekleme listesi, 7.” Seni görünce ayağa kalkıyor, “C Blok’tan mısın?” diye soruyor.'],
      [N, '“Her sabah Tuzla’dan iki aktarmayla geliyorum” diyor. “Valizi de getirdim, belki bugün yatak çıkar diye. İki yüz on dörtte biri gitmiş diyorlar. Doğru mu?”'],
      [N, 'İçeriden sekreter sesleniyor: “Mert Kaya, birazdan.” Mert valizini çekmeye kalkınca bantlı tekerlek eşiğe takılıyor.']],
      ipucu: 'Bu çocuk Ekin’in yatağını bekleyenlerden biri. Ona ne dediğin, birazdan o listeye nasıl bakacağını değiştirir.',
      choices: [
        { t: '“Doğru değil. Oda arkadaşım dönecek.”', to: 'b4', set: 'g2_mert_bos' },
        { t: 'Valizi eşikten kurtar: “Bilmiyorum. Kolay gelsin.”', to: 'b4', set: 'g2_mert_valiz' },
        { t: 'Bir şey deme. Kapıyı çal.', to: 'b4', set: 'g2_mert_sus' }] },

    b4: { set: 'resmi_daire', on: ['mudur'], soru: 'Cengiz Bey’e ne diyeceksin?', lines: [
      [N, 'Sıra sana geliyor. Cengiz Bey’in masasında dosyalar, bir kâse naneli şeker ve Ekin’in geçen yılki fotoğrafı var: saçı uzun, yüzü dolgun.'],
      ['mudur', 'Otur. Şeker al. Korkma. Kimse suçlu değil. Henüz.'],
      ['mudur', 'Ekin reşit, kendi isteğiyle çıkmış. Bu bir kayıp vakası değil. Ama gelecek hafta kayıt denetimi var. Kart, öğrenci belgesi, harç dekontu. Ekin yoksa yatağı on gün içinde başkasına verilir. Bekleme listesinde kırk iki kişi var.'],
      [N, 'Naneli şekeri kâğıdından çıkarmadan parmaklarının arasında çeviriyor. Bir an müdür gibi değil, sıradan biri gibi konuşuyor.'],
      ['mudur', 'Ben de yurtta kaldım. Oda arkadaşım bir gece gitti, dönmedi. Babası ölmüş, kimseye söyleyememiş. Neyse. Ekin sana bir şey söyledi mi?']],
      ipucu: 'Telefon kılıfının arkasında bir not var. Köşesi taşıyor.',
      choices: [
        { t: '“Hayır. Hiçbir şey.”', to: 'b4b', set: 'b4_hayir' },
        { t: '“Ailevi bir şey olduğunu düşünüyorum. Biraz zaman verin.”', to: 'b4b', set: 'b4_zaman', guven: { ekin: +1 } },
        { t: 'Notu çıkar, masaya koy.', to: 'b4b', set: 'b4_not', guven: { ekin: -1 } }] },

    b4b: { set: 'resmi_daire', on: ['mudur'], soru: 'Kırk iki kişi hakkında ne diyeceksin?', lines: [
      [N, 'Cengiz Bey kalemini dosyanın kenarında tıkırdatıyor. “Zaman benim elimde değil” diyor, “takvimin elinde.” Ama dosyayı kapatıyor.', 'b4_hayir'],
      [N, 'Cengiz Bey “Ailevi” diye tekrarlıyor ve kelimeyi bir kâğıda yazıyor. Altını çizmiyor.', 'b4_zaman'],
      [N, 'Cengiz Bey notu okuyor, sonra sana geri uzatıyor. “Bunu bana göstermemen gerekirdi” diyor. “Ama gösterdin. Ben de görmemiş olayım.”', 'b4_not'],
      [N, 'Masanın üstünden bir liste uzatıyor. Kırk iki satır. En üstteki ismin yanına kurşun kalemle bir not düşülmüş: “Esenyurt, her gün iki buçuk saat yol.”'],
      [N, 'Yedinci satırda Mert Kaya yazıyor. Kapıda valizini eşikten kurtardığın çocuk; şimdi koridorda, bantlı tekerleği düzeltiyor.', 'g2_mert_valiz'],
      [N, 'Yedinci satırda Mert Kaya yazıyor. Kapıdaki çocuk. Ona “doğru değil” dedin; başını öne eğip dosyasını kapattı.', 'g2_mert_bos'],
      [N, 'Yedinci satırda Mert Kaya yazıyor. Kapıda bekleyen çocuk; adını şimdi öğreniyorsun.', 'g2_mert_sus'],
      ['mudur', 'Bu çocuk sabah beşte evden çıkıyor. Ben ona “yatak yok” diyorum. Sonra bir yatak bir ay boş duruyor. Bunu nasıl anlatayım ona?'],
      [N, 'Sana bir cevap için değil, birine söylemiş olmak için soruyor gibi.']],
      ipucu: 'Bir yatağın iki sahibi olamaz. Ama bir yatağı kimin beklediği, bir gün senin de önüne gelecek.',
      choices: [
        { t: '“Ekin’in de bir hikâyesi var. O da bekleyebilir.”', to: 'g2ara', set: 'b4b_ekin', guven: { ekin: +1 } },
        { t: '“Haklısınız. Yatak boş durmamalı.”', to: 'g2ara', set: 'b4b_liste' },
        { t: 'Listeyi masaya geri bırak. Bir şey deme.', to: 'g2ara', set: 'b4b_sus' }] },

    g2ara: { set: 'oda', lines: [
      [N, 'Cengiz Bey listeyi alıp çekmecesine koyuyor. “Herkesin bir hikâyesi var” diyor. “Benim işim, hikâyeleri sıraya koymak.”', 'b4b_ekin'],
      [N, 'Cengiz Bey başını sallıyor ama yüzü rahatlamıyor. “Biliyorum” diyor. “Bilmek kolay.”', 'b4b_liste'],
      [N, 'Cengiz Bey listeyi çekmecesine koyuyor ve kapıyı sana kendisi açıyor.', 'b4b_sus'],
      [N, 'Akşamüstü 214 sessiz. Ekin’in tarafı, taşınıp boşaltılmış bir ev gibi duruyor.']],
      ipucu: 'Ekin her şeyi götürmemiş. Unuttuğu bir şey yoksa, bıraktığı bir şey vardır.',
      oyun: { tur: 'ara', soru: 'Ekin’in köşesinde ne kalmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'pervaz', ad: 'Balkon korkuluğu', t: 'Korkuluğun dibinde, Ekin’in akşamları oturduğu köşede küçük, düz bir çakıl taşı var. Üstüne kurşun kalemle yazılmış: “Moda.”' },
          { yer: 'sehpa', ad: 'Balkon döşemesi', t: 'Balkonun döşemesinde Ekin’in kimya kitabı açık kalmış. Kenardaki fırın çizimine biri yeni bir şey eklemiş: dumanın içinde küçük bir ay.' },
          { yer: 'cezve', ad: 'Kapı eşiği', t: 'Eşiğin yanında, bir peçetenin üstünde iki çay bardağı ters duruyor. Biri senin, biri onun. İkisi de yıkanmış.' },
          { yer: 'perde', ad: 'Kapının kenarı', bos: true, t: 'Kapının kenarı boş. İş ayakkabıları gitmiş.' },
          { yer: 'hali', ad: 'Kırmızı karo', bos: true, t: 'Karoların üstünde Ekin’in bağcıksız ayakkabısından düşmüş bir parça çamur. O kadar.' }],
        sonucMetni: { tamam: 'Bir taş, bir ay, bir fırın. Moda’da gece çalışan bir fırın.', eksik: 'Kapı çalıyor. Aramayı bırakıyorsun.' } },
      choices: [
        { t: 'Moda yazılı taşı buldun.', to: 'g2baris', sonuc: 'tamam', adim: 'o2_not.oda' },
        { t: 'Odaya baktın.', to: 'g2baris' }] },

    g2baris: { set: 'oda', on: ['baris'], lines: [
      [N, 'Kapıda Barış. Elinde bir tencere pilav, üstünde iki kaşık.'],
      ['baris', 'Gece üçte yaptım. Kimse yemedi. Sen yersin dedim.'],
      [N, '“Gece üçte mi pilav yapıyorsun?” diyorsun.'],
      ['baris', 'Gece üç benim saatim. Herkes uyuyor, mutfak benim. Pilav, radyo, telefon. Huzur.'],
      [N, 'Tencereyi sehpaya bırakıyor. Gözü Ekin’in boş yatağına kayıyor, sonra hemen geri dönüyor.'],
      ['baris', 'Ekin iyi biridir. Az konuşur, çok dinler. Bu yurtta öyle insan az.'],
      [N, 'Kapıda dönüp bir şey daha söyleyecek gibi oluyor. Sonra “Afiyet olsun” deyip gidiyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Gece üçte huzur mu?', y: 0, cevap: 'Denesene. Kimse sana bir şey sormuyor.' }, { t: 'Pilav güzelmiş.', y: 1, ifade: 'gulumse', cevap: 'Tereyağı. Sırrı tereyağı.' }, { t: '(kaşığı al)', y: 0 }] }],
      next: 'b5' },

    b5: { set: 'apartman', on: ['sarp', 'nurten'], soru: 'Sarp’a laptopu verecek misin?', lines: [
      [N, 'Akşamüstü Nurten Abla seni danışmaya çağırıyor: “Seni soran var.” Bekleme koltuğunda Sarp oturuyor, lacivert ceketi dizinin üstünde.'],
      ['sarp', 'Yukarı çıkamıyorum, biliyorum. O yüzden burada bekledim. Bir saattir. Nurten Abla bana iki çay verdi ve bir kere bile gülümsemedi.'],
      [N, 'Nurten Abla camın arkasında bulmacasına bakıyor ama kalemi bir milim bile kıpırdamıyor.'],
      ['sarp', 'Ekin’in laptopunda benim bir dosyam var. Geçen dönem bana İstatistik’te yardım etmişti. Proje dosyası.'],
      ['sarp', 'Onu alsam... Bir de bakabilir miyim, Ekin bir şey bırakmış mı? Bir mesaj, bir yer?'],
      [N, '“İstatistik” derken bir an duraklıyor, dilinin ucundaki başka bir kelimeyi yutmuş gibi.'],
      [N, 'Laptop yukarıda, Ekin’in masasında, mavi defterin yanında. Üçüncü madde deftere dokunma diyor; laptop hakkında bir madde yok.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hangi dosya?', y: 0, cevap: 'İstatistik. Proje. Sıkıcı bir şey.' }, { t: '(Nurten’e bak)', y: 0 }] }],
      ipucu: 'Laptopun içinde Sarp’ın dosyasından fazlası var. Kimin göreceğine sen karar veriyorsun.',
      choices: [
        { t: 'Laptopu getir, Sarp’a ver: “Dosyanı al. Bir şey bulursan bana söyle.”', to: 'b6', set: 'k2_laptop_ver', guven: { sarp: +1, ekin: -1 },
          buyuk: 'Ekin’in laptopunu Sarp’a verdin.' },
        { t: '“Birlikte bakalım. Senin dosyan dışında hiçbir şey açmıyoruz.”', to: 'b6', set: 'k2_laptop_birlikte', guven: { sarp: +1 },
          buyuk: 'Ekin’in laptopuna Sarp’la birlikte baktın.' },
        { t: '“Ekin’in eşyası. Veremem. Döndüğünde ondan istersin.”', to: 'b6', set: 'k2_laptop_verme', guven: { ekin: +1, sarp: -1 },
          buyuk: 'Ekin’in laptopunu kimseye vermedin.' }] },

    b6: { set: 'oda', mood: 'gece', soru: 'Ekin’in babasına yazacak mısın?', lines: [
      [N, 'Sarp laptopu iki eliyle alıyor. “Yarın getiririm” diyor. Gece on birde telefonun çalıyor; Sarp’ın sesi alçak: “Dosyamı buldum. Bir de... Ekin’in babası mesaj attı. Sen bir bak bence.”', 'k2_laptop_ver'],
      [N, 'Danışmanın masasında laptopu açıyorsunuz. Sarp dosyasını bulup kopyalıyor, kapağı kapatmak üzereyken ekran kendiliğinden bir bildirim gösteriyor. Sarp başını çeviriyor. “Ben görmedim” diyor. Gördü.', 'k2_laptop_birlikte'],
      [N, 'Sarp ceketini alıp kalkıyor. “Haklısın” diyor, kapıda. “Ben de vermezdim.” Gece on birde laptopu şarja takıyorsun, ekran kendiliğinden açılıyor.', 'k2_laptop_verme'],
      [N, 'Gönderen “Babam.” Profil fotoğrafında bir bahçe, bir domates fidesi var.'],
      [N, '“Yavrum, cumartesi geliyorum. Doğum gününe. Annen pastayı kendi eliyle yaptı, hastaneden beri ilk kez mutfağa girdi. Burslu evladımı göreceğim. Telefonun neden kapalı?”'],
      [N, 'Altında bir pasta fotoğrafı var. Kremayla yazılmış: “Doktor Ekin’e.” D harfi kocaman, sonraki harfler küçülerek gidiyor.'],
      [N, 'Yukarıda Ekin’in her pazar akşamı attığı aynı cümle duruyor: “Burs yattı baba, yolladım.” Sonra bir mesaj daha düşüyor: “Yavrum?”'],
      [N, 'Mesaj kutusu boş. Ekin’in hesabından, Ekin’in adıyla yazabilirsin. Ya da kendi adınla. Ya da hiç.']],
      ipucu: 'Bir babanın beklediği cevap. Kimin yazdığını bir gün öğrenecek.',
      choices: [
        { t: 'Hiçbir şey yazma. Laptopu kapat.', to: 'g2sohbet', set: 'k2_baba_yazma', delil: 'baba_mesaj',
          buyuk: 'Ekin’in babasına cevap yazmadın. “Yavrum?” cevapsız kaldı.' },
        { t: 'Ekin’in ağzından yaz: “İyiyim baba. Telefonum bozuldu. Sınav haftası.”', to: 'g2sohbet', set: 'k2_baba_ekin', guven: { ekin: +1 }, delil: 'baba_mesaj',
          buyuk: 'Ekin’in ağzından babasına “iyiyim” yazdın.' },
        { t: 'Kendi adınla yaz: “Ben Ekin’in oda arkadaşıyım. Ekin iyi. Size kendisi dönecek.”', to: 'g2sohbet', set: 'k2_baba_ben', delil: 'baba_mesaj',
          buyuk: 'Ekin’in babasına kendi adınla yazdın.' }] },

    g2sohbet: { set: 'oda', mood: 'gece', on: ['annen'], lines: [
      [N, 'Laptopun kapağını kapatıyorsun. Ekranın ışığı sönerken “Yavrum?” bir saniye daha gözünün önünde kalıyor.', 'k2_baba_yazma'],
      [N, 'Yazıp gönderiyorsun. Bir dakika sonra cevap geliyor: “Çok şükür. Cumartesi görüşürüz kuzum.” Dördüncü madde dolabın kapağında duruyor, seninle göz göze gelmeden.', 'k2_baba_ekin'],
      [N, 'Yazıp gönderiyorsun. Uzun süre “yazıyor” görünüyor. Sonra tek satır: “Sağ olasın evladım. Allah razı olsun. Telefonunu açsın.”', 'k2_baba_ben'],
      [N, 'Tam o sırada kendi telefonun titriyor. Annen yazıyor; o da gönderiyi görmüş.']],
      ipucu: 'Annen gönderiyi okumuş. Sesinden değil, yazışından anlıyorsun.',
      oyun: { tur: 'sohbet', kim: 'annen', soru: 'Annen yazıyor.', akis: [
        ['annen', 'kuzenin bir şey attı. 214 yazıyor. senin oda değil mi'],
        ['annen', 'okumayan biri diyor. sen okuyorsun di mi'],
        { secenek: [
          { t: 'Okuyorum anne. Bugün vizem vardı.', y: 1, cevap: [['annen', 'biliyorum. iyi geçti mi'], ['annen', 'neyse sonra anlatırsın']] },
          { t: 'Saçma bir hesap, boş ver.', y: 0, cevap: [['annen', 'boş veriyorum ama kuzenin vermiyor']] },
          { t: 'Anne lütfen. Şimdi değil.', y: -1, cevap: [['annen', 'tamam']] }] },
        ['annen', 'oda arkadaşın nasıl. köfteyi beğendi mi'],
        { secenek: [
          { t: 'Beğendi. Şu an yok, birkaç gün memlekete gitti.', y: 1, cevap: [['annen', 'hayırdır inşallah'], ['annen', 'dua ederim']] },
          { t: 'Bilmiyorum anne. Gitti.', y: 0, cevap: [['annen', 'nasıl gitti'], ['annen', 'sen iyi misin']] }] },
        ['annen', 'yemek ye. ılgazla ye']],
        sonucMetni: { iyi: 'Annen bir kalp atıyor, sonra bir tencere fotoğrafı. Sakinleşti.', orta: 'Annen “yarın ararım” yazıyor.', kotu: 'Annen çevrimdışı. Yarın sabah yedide arayacak, biliyorsun.' } },
      choices: [
        { t: 'Anneni sakinleştirdin.', to: 'g2saat', sonuc: 'iyi', adim: 'o2_not.anne' },
        { t: 'Annenle yazıştın.', to: 'g2saat' }] },

    // Ek sahne (küçük gizem): Ekin'in çekmecesinde 23:40'a kurulu çalar saat. Karşılığı b8'de.
    g2saat: { set: 'oda', mood: 'gece', soru: 'Saat çalıyor. Ne yapacaksın?', lines: [
      [N, 'Gece on biri kırk geçe Ekin’in çekmecesinden bir zil sesi yükseliyor. Telefon değil; eski, kurmalı bir çalar saat.'],
      [N, 'Çekmeceyi açıyorsun. Saatin camına küçük bir kâğıt bantlanmış, üstünde tek harf: “R.” Kadranın kenarında un var.'],
      [N, 'Zil susmuyor. Yan odadan duvara iki kere vuruluyor.']],
      ipucu: 'Ekin her gece on ikiye beş kala çıkıyordu. Bu saat ona on beş dakika veriyordu. Neye yetişmek için?',
      choices: [
        { t: 'Zili sustur, saati Profesör’ün yanına koy.', to: 'b7', set: 'g2_saat_sustur' },
        { t: 'Susturma. Pervaza koy, çalsın.', to: 'b7', set: 'g2_saat_pencere' },
        { t: 'Sustur, pil kapağını aç.', to: 'b7', set: 'g2_saat_ac' }] },

    b7: { set: 'oda', mood: 'gece', on: ['ilgaz'], soru: 'Ilgaz aşağıda bekliyor. Ne yapacaksın?', lines: [
      [N, 'Camda bir tık, sonra bir tık daha. Balkon kapısını açıyorsun.'],
      [N, 'Aşağıda, sokak lambasının altında, elinde bir avuç çakılla Ilgaz duruyor. Sekizinci sınıfta da böyle yapardı.'],
      ['ilgaz', 'Telefonunu açmadın. Altı kere aradım. Eski usul daha garanti dedim.'],
      [N, 'Alt kattan biri pencereyi açıp “Saat kaç kardeşim!” diye bağırıyor. Ilgaz “Pardon abi” deyip sana dönüyor.'],
      ['ilgaz', 'Bir şey baktım. O hesabın bütün gönderileri tam 03:17’de düşüyor. Hepsi. Zamanlanmış gibi ama değil, biri o saatte uyanık ve kendi eliyle atıyor.'],
      [N, '“Bunu nasıl buldun?” diyorsun. Ilgaz omuz silkiyor.'],
      ['ilgaz', 'Kırk iki gönderinin hepsini kaydettim. Bütün gece. Bir de yazım hatası var, hep aynı. Yarın gösteririm.'],
      ['ilgaz', 'Bu gece de atarsa, uyanık ol.']],
      ipucu: 'Ilgaz gece yarısı bahçede, sana bir şey buldu diye.',
      choices: [
        { t: 'Hırkanı al, aşağı in. Banka otur.', to: 'b8', set: 'b7_indi', guven: { ilgaz: +1 } },
        { t: 'Pencereden: “Sağ ol. Sen de yat artık.”', to: 'b8', set: 'b7_pencere' }] },

    b8: { set: 'oda', mood: 'gece', soru: 'Fısıltı Kutusu sana yazdı. Ne cevap vereceksin?', lines: [
      [N, 'Bankta yan yana oturuyorsunuz. Ilgaz cebinden bir paket kuru mısır çıkarıyor, avucuna döküyor. Bir saat boyunca neredeyse hiç konuşmuyorsunuz; yine de yalnız değilsin.', 'b7_indi'],
      [N, 'Ilgaz başını sallayıp gidiyor. Lambanın altından çıkarken bir kez dönüp pencereye bakıyor.', 'b7_pencere'],
      [N, 'Pervazdaki saat yarım saat çalıp sustu. Kimse gelmedi. Kime çalıyorsa, bu gece burada değil.', 'g2_saat_pencere'],
      [N, 'Profesör’ün yanındaki saat tıkırdıyor. Ekin yokken de işlemeye devam ediyor.', 'g2_saat_sustur'],
      [N, 'Pil kapağının içindeki kurşun kalem yazısı aklından çıkmıyor: “Maya, 00.30.” Hangi maya, gece yarısı?', 'g2_saat_ac'],
      [N, 'Saat 03:17’de telefonun titriyor. Fısıltı Kutusu yeni bir şey atmamış; bu sefer doğrudan sana yazmış.'],
      [N, '“214’ün öbür sakini. Sen o odada yatıyorsun, sen biliyorsun. Bize yaz. Kimse bilmeyecek.”'],
      [N, 'Mesajın altında, “görüldü” yazısının çıkacağı yer boş duruyor. Karşı blokta tek bir pencere yanıyor.']],
      ipucu: 'Bu hesabın arkasında biri var. Ona yazdığın her kelimeyi bir gün yüzüne okuyacaksın.',
      choices: [
        { t: 'Yaz: “Bilmediğin şeyi yazma. Ekin’in bir hikâyesi var, seninki değil.”', to: 'b8b', set: 'g2_dm_yaz', guven: { baris: +1 } },
        { t: 'Mesajı açma bile. Telefonu ters çevir.', to: 'b8b', set: 'g2_dm_sus' },
        { t: 'Yaz: “Sen ne biliyorsun? Önce sen anlat.”', to: 'b8b', set: 'g2_dm_oyna' }] },

    b8b: { set: 'apartman', mood: 'safak', soru: 'Kapıdaki soru işaretine ne yapacaksın?', lines: [
      [N, 'Mesaj gidiyor. Bir dakika sonra “görüldü” çıkıyor. Cevap gelmiyor. O gece Fısıltı Kutusu hiçbir şey atmıyor.', 'g2_dm_yaz'],
      [N, 'Telefonu ters çeviriyorsun. Ekranın ışığı yastığın kenarından bir süre sızıyor, sonra sönüyor.', 'g2_dm_sus'],
      [N, 'Cevap hemen geliyor: “Biz her şeyi biliriz. Sen de bileceksin.” Sonra hesap seni engelliyor.', 'g2_dm_oyna'],
      [N, 'Uyuyamıyorsun. Altıya doğru koridora çıkıyorsun; yurdun en sessiz saati bu, kaloriferler yeni yeni tıkırdıyor.'],
      [N, '214’ün kapısındaki kartta Ekin’in adının altına biri tükenmezle küçük bir soru işareti çizmiş. Gece, sen uyurken.'],
      [N, 'Aşağıdan turnikenin bip sesi geliyor. Biri dönüyor. Bir an kalbin hızlanıyor, sonra ayak sesleri başka bir koridora sapıyor.']],
      ipucu: 'Bu kapıdan her gün kırk kişi geçiyor. Hepsi bu kartı okuyor.',
      choices: [
        { t: 'Parmağını tükürükleyip soru işaretini sil.', to: 'b9', set: 'b8_sil' },
        { t: 'Kalemini çıkar, altına yaz: “Burada.”', to: 'b9', set: 'b8_burada', guven: { ekin: +1 } },
        { t: 'Dokunma. Odaya dön, Profesör’e bak.', to: 'b9', set: 'b8_birak' }] },

    b9: { set: 'oda', mood: 'safak', son: true, lines: [
      [N, 'Tükenmez tam çıkmıyor. Geriye mavi bir leke kalıyor; en azından artık bir soru gibi durmuyor.', 'b8_sil'],
      [N, 'Soru işaretinin altına “Burada” yazıyorsun. Kimin burada olduğu belli değil; Ekin mi, sen mi. İkisi de doğru.', 'b8_burada'],
      [N, 'Odaya dönüyorsun. Profesör pervazda, şapkası yamuk. Toprağı hâlâ nemli; üç gün daha dayanır.', 'b8_birak'],
      [N, 'Sabah yedide Nurten Abla’dan bir mesaj geliyor. Bu numarayı ona ne zaman verdiğini hatırlamıyorsun.'],
      [N, '“Denetim pazartesi değil, cumaya alındı. Bir de bilgin olsun: Ekin’in babası cumartesi geliyor. Müdür beyi de aramış.”'],
      [N, 'Arkasından Sarp’tan bir mesaj: “Ekin’in neden gittiğini sanırım biliyorum. Kafede, saat beşte. Kimseye söyleme.”']],
      gelecek: 'Saat beş. Kafe. Sarp bir şey biliyor ve ilk kez gülmüyor.' }
  }
};
