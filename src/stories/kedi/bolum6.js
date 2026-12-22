import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 6: "Beş Milyonluk Kedi"
// Mekânlar: avukat_burosu (Begüm'ün avukatı), ofis (sigorta şirketi, Levent), kafe (Lara'yla), sariyer_barinak/safak (Ali), yali/gece.
// KARAKTERLER: begum, lara, ali, tolga, nihat.
// Okunan: delil_tuy, delil_kamera, delil_cip, necmi_anlas / necmi_polis, paylasim_kar, kar_yem.
// Bu bölümün bayrakları:
//   sigorta_kopya / sigorta_sor          poliçe (kopya: delil sigorta)
//   lara_baris / lara_kavga              Lara'yla
//   gece_ali / gece_tolga / gece_begum   akşam kimin yanında
//   kilyos_tolga / kilyos_begum          Can'ın 'İzmir' hikâyesi (Kilyos tabelası): Tolga'ya mı, Begüm'e mi
//   gulf_ifsa / gulf_sessiz              Lara Gulf Pets görüntüsünü paylaştı mı (ifşa: hesap silinir; sessiz: kafes etiketi ANF-04)
// İpuçları: eksperin hasar talebi kaydı (sis düdüğü, Sultan'ın iki heceli miyavı, metal sürgülü kapı = karantina binası).

export const cast = {};

export const bolum6 = {
  start: 'f0',
  nodes: {
    f0: { set: 'avukat_burosu', bolum: 'Bölüm 6 · Beş Milyonluk Kedi', on: ['begum'], lines: [
      [N, 'Sabah dokuz. Nişantaşı. Bir avukat bürosu. Mermer, deri, sessizlik. Begüm Hanım’ın kırk yıllık avukatı Selim Bey. Seksenlerinde. Gözlüğü zincirli.'],
      [N, 'Begüm Hanım bir koltukta. Kar kucağında. Bırakmamış. “Bir dakika bile ayrılamıyorum” diyor. “Sultan’dan ayrıldım, gitti.”'],
      [N, 'Selim Bey bir dosya açıyor. Begüm Hanım’ın bütün evrakları. Tapu, banka, vasiyet. Ve bir dosya daha. İnce. Yeni. “Sultan Mahmut · Sigorta.”'],
      ['begum', 'Sigorta mı? Benim kedimin sigortası mı var?'],
      [N, 'Selim Bey okuyor. İki hafta önce. Hayat ve kaçırılma sigortası. Beş milyon. Lehdar: Begüm Hanım. Başvuruyu yapan: “Can B., vekâleten.” Begüm Hanım’ın Can’a verdiği genel vekâletname ile.'],
      ['begum', 'Vekâletname... Geçen yıl verdim. Ameliyat olacaktım. “Teyzeciğim işlerini ben hallederim” dedi.'],
      [N, 'Begüm Hanım Kar’ı daha sıkı tutuyor. Kar itiraz ediyor. Begüm Hanım bırakmıyor.']],
      ipucu: 'Bir poliçe bir planın haritasıdır. Haritanın kopyası ya bir mahkemede ya bir çekmecede durur.',
      choices: [
        { t: '“Selim Bey, bir kopya alabilir miyim? Bir de vekâletnamenin.”', to: 'f0a', set: 'sigorta_kopya', delil: 'sigorta', guven: { begum: +1 } },
        { t: '“Sigorta şirketine gidip soralım. Ödeme talebi yapılmış mı?”', to: 'f0a', set: 'sigorta_sor', guven: { tolga: +1 } }] },

    f0a: { set: 'avukat_burosu', on: ['begum'], tepki: [{ satir: 3, secenekler: [{ t: 'Selim Bey efsane.', y: 1, ifade: 'gulumse', cevap: 'Kırk yıldır öyle.' }, { t: '(kahveni iç)', y: 0 }, { t: 'Biraz geç kalmış.', y: -1, ifade: 'kizgin', cevap: 'Hiçbir şeye geç kalmadık.' }] }], lines: [
      [N, 'Selim Bey dosyayı kapatmıyor. Bir sayfa daha çeviriyor. Parmağı bir satırda duruyor. Gözlüğünün zinciri sallanıyor.'],
      [N, '“Bir şey daha var Begüm” diyor. “Geçen ay Can buraya geldi. Yalının tapusunu istedi. Kopyasını. Bankaya göstermek için dedi. Ben vermedim.”'],
      [N, 'Begüm Hanım’ın kaşı kalkıyor. Sadece bir tanesi. “Neden vermedin?” Selim Bey omuz silkiyor. “Çorabı. Tek renk değildi. Ben tek renk çorap giymeyen adama tapu vermem.”'],
      ['begum', 'Selim, sen kırk yıldır insanları çoraplarından mı tartıyorsun?'],
      [N, 'Selim Bey ciddi. “Kırk yıldır yanılmadım” diyor. Sonra çekmecesinden bir sakız çıkarıyor. Nane. Kar’a uzatıyor. Kar kokluyor, yüzünü çeviriyor. “Bunu da tarttı” diyor Selim Bey. “Akıllı kedi.”'],
      [N, 'Sekreter kapıyı tıklatıyor. Elinde bir not. “Can Bey aradı” diyor. “Vekâletnamenin aslını istiyor. Yarın sabah kurye gönderecekmiş.” Odada üç kişi ve bir kedi aynı anda donuyor.'],
      [N, 'Selim Bey notu alıyor. Katlıyor. Ceketinin iç cebine koyuyor. “Kurye gelsin” diyor. “Ben yarın hastayım. Çok hastayım. Belki bir hafta.”']],
      next: 'f0b' },

    f0b: { set: 'ofis', on: ['begum'], lines: [
      [N, 'Selim Bey fotokopi makinesine gidiyor. Kendisi. Seksen yaşında. Makine gıcırdıyor. İki kopya. Birini sana veriyor. “Avukat değilsin” diyor. “Ama bu kâğıdı bir avukat gibi sakla.”', 'sigorta_kopya'],
      [N, 'Levent. Bir sigorta şirketi. Cam kule. Yirmi sekizinci kat. Begüm Hanım’ın soyadı söylenince kapılar açılıyor. Bir müdür. Kravatlı, gergin.'],
      [N, 'Müdür ekranına bakıyor. “Hasar talebi” diyor. “Dün gece. Saat on bir. Kaçırılma. Talep sahibi vekil sıfatıyla Can Bey. Ödeme süresi: kedi yetmiş iki saat içinde bulunmazsa.”'],
      ['begum', 'Yetmiş iki saat. Fidye notu da yetmiş iki saat diyordu.'],
      [N, 'Müdür kızarıyor. “Hanımefendi, bu bizim için de... alışılmadık. Bir kedi için beş milyon. Ama prim ödenmiş. Peşin. Can Bey’in kartıyla.”'],
      [N, 'Begüm Hanım ayağa kalkıyor. Kar’ı müdürün masasına koyuyor. Kar müdürün kravatını kokluyor. “Bu Sultan değil” diyor Begüm Hanım. “Ama Sultan bulunursa sizin beş milyonunuz cebinizde kalır. Bulun.”']],
      next: 'f0c' },

    f0c: { set: 'ofis', on: ['begum'], tepki: [{ satir: 4, secenekler: [{ t: 'Haklısınız Begüm Hanım!', y: 1, ifade: 'kizgin', cevap: 'Tabii haklıyım! Paha biçilmez!' }, { t: '(eksperi kapıya götür)', y: 0 }, { t: 'Adam işini yapıyor.', y: -1, ifade: 'saskin', cevap: 'Kedimi tartarak mı?' }] }], lines: [
      [N, 'Müdürün odasına biri giriyor. Kısa boylu, gözlüklü, elinde bir şerit metre. Eksper. Hasar uzmanı. “Kediyi görmem lazım” diyor. “Prosedür.”'],
      [N, 'Eksper Kar’ı görüyor. Masada. Metresini açıyor. Kar’ın kuyruğunu ölçüyor. Kar izin veriyor. Kulaklarını ölçüyor. Kar izin vermiyor. Metre yere düşüyor.'],
      [N, 'Eksper not alıyor. “Bu kedi Sultan değil” diyor. “Biliyoruz” diyorsun. Eksper başını sallıyor. “Yine de piyasa değeri lazım. Karşılaştırma için.”'],
      [N, 'Eksper hesap makinesine bir şey yazıyor. “Benzer bir Van, sertifikasız, iki bin lira. Sertifikalı, kırk bin. Instagram’lı... bilmiyorum. Bizim tabloda Instagram yok.”'],
      ['begum', 'Sultan paha biçilmez! Tablonuza ekleyin! Paha biçilmez diye bir sütun açın!'],
      [N, 'Eksper Begüm Hanım’a bakıyor. Sonra tablosuna. Bir sütun açıyor gerçekten. Başlığı: “Paha biçilmez.” Altına bir şey yazamıyor. Kalem havada kalıyor.']],
      next: 'f0d' },

    f0d: { set: 'ofis', mood: 'gergin', on: ['begum'], tepki: [{ satir: 5, secenekler: [{ t: 'Emin misiniz?', y: 0, ifade: 'kizgin', cevap: 'Annesiyim ben!' }, { t: '(elini tut)', y: 1, ifade: 'uzgun' }, { t: 'Bütün kediler öyle.', y: -1, ifade: 'kizgin', cevap: 'Hiçbir kedi öyle değil.' }] }], lines: [
      [N, 'Asansör. Yirmi sekizinci kattan aşağı. Eksper de biniyor, metresiyle. Kapı kapanınca etrafına bakıyor. Kamera yok. Sesini alçaltıyor.'],
      [N, '“Kayda girmesin” diyor. “Ama bu işte yirmi iki yıl. Kaçırılan hayvanların çoğu evin içinden çıkar. Bir de şu var.” Telefonunu çıkarıyor. “Talep telefonla açıldı. Bütün aramalar kaydedilir.”'],
      [N, 'Eksper kaydı açıyor. Can’ın sesi. Üzgün bir ses, prova edilmiş bir ses. “Teyzemin kedisi kaçırıldı, perişanız.” Arkada rüzgâr. Martı. Ve uzun, kalın bir ses. Düüüüt.'],
      [N, 'Eksper kaydı durduruyor. “Sis düdüğü” diyor. “Fener. Ben Kilyoslu’yum. Bu sesle uyudum yıllarca. İzmir’de bu ses yok hanımefendi. Boğaz’ın ağzında var.”'],
      [N, 'Kaydın son saniyesinde başka bir ses. Kısa. İki hece. Mi-yav. Sonra boğuk bir kapı. Begüm Hanım asansörün duvarına yaslanıyor. Kar kucağında kıpırdanıyor.'],
      ['begum', 'O Sultan. Sultan iki hecede miyavlar. Hep. Mi, yav. Sanki bir şey soruyor. Yedi yıldır her sabah aynı soruyu soruyor.'],
      [N, 'Asansör zemine iniyor. Kapı açılıyor. Kimse çıkmıyor. Eksper kaydı sana gönderiyor. “Ben göndermedim” diyor. “Telefonum kendi kendine gönderdi. Akıllı telefon.”']],
      next: 'f0x' },

    f0x: { set: 'sokak', on: ['begum'], lines: [
      [N, 'Levent’ten çıkıyorsunuz. Begüm Hanım yürümek istiyor. Nişantaşı’na kadar. Topuklularıyla. Kırk dakika.'],
      [N, 'Bir pet shop. Begüm Hanım duruyor. Vitrinde tasmalar. Begüm Hanım içeri giriyor. Bir tasma alıyor. Basit, kırmızı, deri. Sultan’ınki altın.'],
      ['begum', 'Bu Kar için. Ya da Sultan için. Bilmiyorum. Döndüğünde basit bir tasma takacağım. Altın tasma ağır gelmiştir ona. Yedi yıl.'],
      [N, 'Kasada bir kız Begüm Hanım’ı tanıyor. “Sultan’ın annesi!” Begüm Hanım bir an kaskatı. Sonra gülümsüyor. “Evet” diyor. Sesi titriyor. “Annesiyim.”'],
      [N, 'Dükkândan çıkarken Begüm Hanım ilk defa kolunu sana uzatıyor. Topukluları yoruldu. Koluna giriyor. Nişantaşı’nda iki kişi, bir tasma.']],
      next: 'f0y' },

    f0y: { set: 'sokak', on: ['begum'], lines: [
      [N, 'Nişantaşı. Bir pastanenin önü. Begüm Hanım’ın telefonu bip ediyor. Bir bildirim. “can.b.official bir hikâye paylaştı.” Begüm Hanım ekrana bakıyor, sana uzatıyor. “Ben bunu nasıl açıyorum?”'],
      [N, 'Hikâye açılıyor. Bir şezlong. Bir kokteyl. Bir gün batımı. Altında yazı: “İzmir’de kafa dinliyorum. Hayat güzel.” Kahkaha emojisi. Üç tane.'],
      [N, 'Ekranı durduruyorsun. Kokteylin arkasında bir büfe tabelası. Yarısı şemsiyenin arkasında. Okunan kısmı “...ilyos Kumsal Büfe.” Bir de kumda, sarı, bir şamandıra. Üstünde bir numara. Bir İstanbul belediyesi arması.'],
      [N, 'Begüm Hanım ekrana yaklaşmıyor. Gözlüğü çantada. “Ne görüyorsun?” diyor. “Güzel mi? Mutlu mu?” Sesinde bir şey var. Bir hala sesi. Bir de bir dava sesi.'],
      [N, 'Pastanenin camında ikiniz. Bir kadın, bir kedi, bir telefon, bir yalan. Begüm Hanım bekliyor.']],
      ipucu: 'Bir ekran görüntüsü bir mahkemede delildir; bir teyzenin elinde bir yaradır. Hangisi olacağını sen seçiyorsun.',
      choices: [
        { t: 'Ekran görüntüsünü al. Tolga’ya gönder. Begüm Hanım’a “Güzel” de.', to: 'f0z', set: 'kilyos_tolga', guven: { tolga: +1 } },
        { t: 'Gözlüğünü çantasından çıkar, ona ver. “Kendiniz bakın.”', to: 'f0z', set: 'kilyos_begum', guven: { begum: +1 } }] },

    f0z: { set: 'sokak', on: ['begum'], lines: [
      [N, 'Ekran görüntüsü. Tolga’ya. “Can İzmir’de değil. Kilyos.” İki dakika sonra cevap: “Şamandıra numarası Kilyos 3. Plaj kayıtlarına bakıyorum. Hapşu.” Mesajla hapşıran tek polis.', 'kilyos_tolga'],
      [N, 'Begüm Hanım’a “Güzel” diyorsun. “Mutlu görünüyor.” Begüm Hanım başını sallıyor. Telefonu alıyor. Ama bir şey biliyor. Senin yüzünden. Yüzünü bir avukattan iyi okuyor.', 'kilyos_tolga'],
      [N, 'Gözlüğü veriyorsun. Begüm Hanım takıyor. Ekrana bakıyor. Uzun. Parmağıyla tabelayı büyütüyor. Kendi kendine. Hiç bilmediği bir hareketi ilk denemede yapıyor.', 'kilyos_begum'],
      [N, 'Begüm Hanım gözlüğü çıkarıyor. Katlıyor. “Kilyos” diyor. “Ben onu Kilyos’a götürürdüm. Yedi yaşında. Kumdan kale yapardı. Hep yıkılırdı. Ağlamazdı. Yenisini yapardı.” Bir şey daha demiyor.', 'kilyos_begum'],
      [N, 'Telefonun titriyor. Kilyos’taki büfeci. “Abla, Can Bey yine burada. Şezlongda. Telefonla kendini çekiyor, İzmir yazıyor. Benim tabelam arkasında görünüyor, haberi yok. Kokteyl on beş oldu.”', 'bufe_numara'],
      [N, 'Pastaneden bir garson çıkıyor. Elinde bir tepsi. İki tane kedi dili bisküvi. “Müessesenin ikramı” diyor. “Sultan için dua ediyoruz.” Begüm Hanım bisküviyi alıyor. Yemiyor. Çantasına koyuyor. Sultan’a.']],
      next: 'f1' },

    f1: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Öğle. Pembe kafe. Lara masada. Lady Fıstık kucağında. Lara’nın gözleri şiş. Ağlamış.'],
      ['lara', 'Dün “bu Sultan değil” yazdım. Doğruydu. Ama yüz bin kişi bana saldırdı. “Kıskançsın”, “kedi düşmanı.” Lady Fıstık’a bile. Lady Fıstık hiçbir şey yapmadı.', 'paylasim_kar'],
      ['lara', 'Sultan’ın hesabı üç gündür sessiz. Herkes bana soruyor. “Sen bilirsin, rakipsin.” Bilmiyorum. Ama bir şey biliyorum.', '!paylasim_kar'],
      [N, 'Lara telefonunu çeviriyor. Bir hesap. “gulf.pets.official.” Özel. Ama Lara’nın takip isteği kabul edilmiş. Lara bir “kedi annesi” olarak tanınıyor.'],
      [N, 'Hesapta bir hikâye. Dün gece. Bir kafes. İçinde beyaz bir şey. Bulanık. Altında Arapça bir yazı. Lara tercüme uygulamasından okuyor: “Yeni misafirimiz. Yakında Dubai’de. Kraliyet kanı.”'],
      ['lara', 'Bunu kimseye göstermedim. Sana gösteriyorum. Çünkü Lady Fıstık senin ayakkabını kokladığında tısladı. Sultan’ın kokusu. Lady Fıstık Sultan’dan nefret eder. Ama onu bir kafeste istemez.']],
      ipucu: 'Lara bir rakip, bir kanıt ve bir kalp. Ona nasıl karşılık verdiğin, onun bu hikâyede yanında mı karşında mı duracağını belirler.',
      choices: [
        { t: '“Teşekkürler Lara. Sultan dönünce ilk fotoğrafı Lady Fıstık’la çekeceğiz.”', to: 'f1b', set: 'lara_baris', guven: { takip: +2 } },
        { t: '“Bunu neden şimdi söylüyorsun? Dün beni rezil ettin.”', to: 'f1b', set: 'lara_kavga', guven: { takip: -1 } }] },

    f1b: { set: 'kafe', on: ['lara'], lines: [
      [N, 'Lara gülüyor. Ağlarken. Lady Fıstık’ı kaldırıyor, yüzüne. “Duydun mu?” diyor. “Sultan’la fotoğraf. Sekiz yıllık rekabet bitti.” Lady Fıstık tıslıyor. Lara gülmeye devam ediyor.', 'lara_baris'],
      [N, 'Lara telefonunu alıyor. Gözleri soğuk. “Haklısın” diyor. “Ben de seni anlamadım.” Ekran görüntüsünü yine de sana gönderiyor. Bir şey demeden. Kalkıyor. Lady Fıstık omzunda. Gidiyor.', 'lara_kavga'],
      [N, 'Ekran görüntüsü telefonunda. Bir kafes. Arapça bir yazı. Ve kafesin arkasında, bulanık, bir pencere. Pencereden bir şey görünüyor. Bir kule. Kırmızı beyaz. Bir deniz feneri.']],
      next: 'f1c' },

    f1c: { set: 'sokak', on: ['lara'], lines: [
      [N, 'Lara’nın arabası. Pembe. Sahil yolu. Bebek, Arnavutköy, Rumelihisarı. Boğaz sağda, parlıyor.'],
      [N, 'Lady Fıstık arka koltukta, kendi koltuğunda. Kemerli. Bir güneş gözlüğü var başında. Lara takmış. Lady Fıstık çıkarmaya çalışıyor.'],
      [N, 'Bir kırmızı ışık. Yan arabada bir çocuk. Lady Fıstık’ı görüyor. Bağırıyor: “Lady Fıstık!” Anne camı açıyor. Fotoğraf. Lara gülümsüyor, el sallıyor. Işık yeşil.'],
      [N, 'Tarabya’da bir kahveci. Lara iki kahve alıyor. Arabaya dönerken bir afiş görüyor. Bir direkte. Kayıp kedi ilanı. “Pamuk. Beyaz. Ödül.” Lara duruyor. Fotoğrafını çekiyor. “Bunu da gruba atarım” diyor. “Bir kedi bulunurken bir başkası da bulunsun.”'],
      [N, 'Sarıyer’in ormanına sapıyorsunuz. Barınağın yolu. Köpek havlamaları. Lady Fıstık güneş gözlüğünü sonunda atıyor. Lara bir şey demiyor. Aynadan sana bakıyor, gülüyor.']],
      next: 'f1d' },

    f1d: { set: 'sokak', on: ['lara'], tepki: [{ satir: 2, secenekler: [{ t: 'Lara, sakin!', y: 0, ifade: 'kizgin', cevap: 'Sakinim! Böyle sakinim!' }, { t: 'Yaz, yak geçir!', y: 1, ifade: 'kahkaha', cevap: 'İşte benim takipçim!' }, { t: 'Yol bu, dikkat.', y: -1, ifade: 'saskin', cevap: 'Direksiyon bende, korkma.' }] }], lines: [
      [N, 'Rumelihisarı’nda trafik. Lara direksiyona bir el, telefona bir el. Gulf Pets’in ekran görüntüsü açık. Parmağı “paylaş” düğmesinin üstünde.'],
      [N, 'Lara’nın gözleri parlıyor. “Bunu bir buçuk milyon kişiye atarsam” diyor, “bu adamlar akşama kadar kafesi kapatır. Arapça yazıyı tercüme ettiririm, başlık atarım: Sultan Satılık mı?”'],
      ['lara', 'Ya da hiç atmam. Sessiz kalırım. Adamlar rahat eder. Biz arkalarından yürürüz. Ben sessiz kalmayı bilmem ama. Hayatımda bir kere sustum, onu da uyuyordum.'],
      [N, 'Lady Fıstık arka koltukta bir kere miyavlıyor. Uzun, tek hece. Bir yorum gibi. Arkadaki araba korna çalıyor. Lara aynaya bakmadan el sallıyor.'],
      [N, 'Lara sana dönüyor. Parmak hâlâ düğmede. “Sen söyle” diyor. “Sen bakıcısın. Ben sadece rakibim.”']],
      ipucu: 'Gürültü bir kafesi kapatabilir ya da bir kediyi daha uzağa taşıtabilir. Sessizlik bir izi sıcak tutar ama zaman yer.',
      choices: [
        { t: '“Paylaş. Herkes görsün. Bu adamlar korksun.”', to: 'f1e', set: 'gulf_ifsa', guven: { takip: +1 } },
        { t: '“Paylaşma. Bilmediklerini sansınlar. İzi kaybetmeyelim.”', to: 'f1e', set: 'gulf_sessiz', guven: { tolga: +1 } }] },

    f1e: { set: 'sokak', on: ['lara'], lines: [
      [N, 'Lara basıyor. Paylaşıldı. Bir dakika. Bin beğeni. Beş dakika. Yirmi bin. Telefon Lara’nın elinde titriyor, sonra bütün araba titriyor. Bildirimler yağmur gibi.', 'gulf_ifsa'],
      [N, 'On dakika sonra Lara yeniden bakıyor. “gulf.pets.official” yok. Hesap kapanmış. Silinmiş. Lara bir küfür ediyor, yarım. “Korktular” diyor. “Ama nereye kaçtıklarını göremiyorum artık.”', 'gulf_ifsa'],
      [N, 'Lara parmağını çekiyor. Telefonu torpidoya atıyor. Kapatıyor kapağı. “Tamam” diyor. “Tamam. Hayatımın en zor işi bu. İçimde bir hikâye var ve atmıyorum.”', 'gulf_sessiz'],
      [N, 'Bir dakika sonra Lara torpidoyu açıyor. Telefona bakıyor. Hikâye hâlâ orada. Yeni bir fotoğraf eklenmiş. Aynı kafes. Kafesin yanında bir etiket. “ANF-04.” Lara sesli okuyor. Kapatıyor torpidoyu yine.', 'gulf_sessiz'],
      [N, 'Tarabya geçiyor. Lara bir süre konuşmuyor. Bu Lara için bir rekor. Sonra radyoyu açıyor. Bir arabesk. Sesini sonuna kadar açıyor. Lady Fıstık da itiraz etmiyor.']],
      next: 'f1f' },

    f1f: { set: 'sokak', on: ['lara'], lines: [
      [N, 'Telefonun çalıyor. Fikriye Teyze. Arabanın hoparlörüne bağlanıyor kendiliğinden. “Evladım, neredesin? Gruptan Saadet Hanım bir beyaz kedi gördü, Yeniköy’de!”'],
      [N, 'Bir fotoğraf geliyor. Beyaz bir poşet. Bir çalıya takılmış. Rüzgârda sallanıyor. Lara direksiyonda gülmemek için dudağını ısırıyor.'],
      [N, '“Bu poşet Fikriye Teyze” diyorsun. Telefondan bir duraklama. Sonra arkadan başka sesler. Bir sürü teyze. “Poşetmiş!” “Ben demiştim!” “Saadet yine gözlüğü takmamış!”'],
      [N, 'Lara dayanamıyor. Kahkaha. Fikriye Teyze susuyor. “Yanındaki o pembe kız mı?” diyor. “Lady Fıstık’ın annesi? Selam söyle. Kedisi tombul ama güzel. Ben ona da mama ayırırım.”'],
      [N, 'Lara’nın kahkahası duruyor. Bir an yüzü değişiyor. Sonra arabaya, telefona, kimseye değil, “Tombul değil” diyor. “Kemikli.” Fikriye Teyze çoktan kapatmış.']],
      next: 'f2' },

    f2: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Akşamüstü. Barınak. Dr. Ali kafeslerin arasında. Ekran görüntüsünü gösteriyorsun.'],
      [N, 'Dr. Ali büyütüyor. Kule. Kırmızı beyaz şeritli. “Rumelifeneri değil bu” diyor. “Rumelifeneri’nin feneri beyaz. Bu Anadolu Feneri. Karşı yaka. Garipçe değil, Poyrazköy tarafı.”'],
      ['ali', 'Anadolu Feneri’nde bir sürü depo var. Balıkçı depoları. Bir de eski bir karantina binası. Hayvan ihracatçıları kullanır. Yurt dışına gidecek hayvanlar orada bekletilir.'],
      [N, 'Dr. Ali bir harita açıyor. Telefonunda. Bir nokta. “Gulf Pets”in kayıtlı adresi. Anadolu Feneri. Eski karantina binası.', 'delil_cip'],
      [N, 'Barınağın kapısında kollarında yara bandıyla bir kedi. Senin ameliyatta tuttuğun kedi. Topallıyor ama yürüyor. Sana doğru. Ayaklarına sürünüyor.'],
      ['ali', 'Seni tanıyor. Kedi unutmaz. Seni hep hatırlayacak. Bunu bil.']],
      next: 'f2y' },

    f2y: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Dr. Ali haritayı kapatıyor. Önlüğünün cebine bir çip okuyucu koyuyor. Bir de bir kedi maması. Bir de bir havlu. “Kedi kurtarma çantası” diyor. “Her zaman hazır.”'],
      [N, 'Dr. Ali sana dönüyor. “Bir şey daha” diyor. “Begüm Hanım bugün aradı. Kar için. Sahiplenmek istiyor. Gerçekten. Evrakları sordu. Kırk madde sormadı.”', 'kar_yem'],
      [N, 'Dr. Ali Kar’ın boş kafesine bakıyor. Gülümsüyor. “Benim şartım tuttu” diyor. “Bir sokak kedisi bir yalıda. Sen bunu yaptın. Bir tuzak olarak başladı. Bir ev olarak bitiyor.”', 'kar_yem'],
      [N, 'Dr. Ali Kar’ın kafesinin önünde duruyor. Kar uyuyor. “Hayır dediğin için hâlâ burada” diyor. “Bazen bir kediyi korumak onu hiçbir yere götürmemektir.”', 'kar_hayir'],
      [N, 'Kaptan avludan koşarak geliyor. Üç bacakla. Ağzında bir terlik. Dr. Ali’nin terliği. Bırakıyor ayağına. Dr. Ali “Görev” diyor. “Kaptan her akşam terliğimi getirir. Benden başka kimse için yapmaz.” Kaptan terliği alıp sana getiriyor.']],
      next: 'f2w' },

    f2w: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], tepki: [{ satir: 3, secenekler: [{ t: 'Ben de gelirim.', y: 1, ifade: 'gulumse', cevap: 'Biliyordum.' }, { t: '(Kaptan’ı sev)', y: 0 }, { t: 'Tolga’ya bırakalım.', y: -1, ifade: 'endiseli', cevap: 'Tolga kediye hapşırır.' }] }], lines: [
      [N, 'Barınağın küçük mutfağı. Bir çaydanlık, bir tezgâh, üstünde on iki farklı ilaç şişesi. Dr. Ali bir karton kutunun arkasına Anadolu Feneri’nin haritasını çiziyor. Kalemle. Kötü bir çizim.'],
      [N, '“Burası iskele” diyor. Bir kare. “Burası karantina binası.” Bir başka kare. “Burası da kayalık.” Bir dalgalı çizgi. Kaptan masanın altından başını çıkarıp kartonu kokluyor.'],
      [N, 'Eksperin kaydını açıyorsun. Sis düdüğü. İki heceli miyav. Dr. Ali gözlerini kapatıp dinliyor. Bir kere daha. Bir kere daha.'],
      ['ali', 'Bu kapı sesi metal. Sürgülü. Balıkçı depoları ahşap. Karantina binasının kapıları metal. Ben orada staj yaptım. Bir sürgülü kapı vardı, hep sıkışırdı. Tam böyle ses çıkarırdı.'],
      [N, 'Dr. Ali kartondaki ikinci karenin etrafına bir daire çiziyor. Sonra bir kalp. Hemen siliyor parmağıyla. Kalem silinmiyor. Kalp kartonda kalıyor. Dr. Ali kartonu ters çeviriyor.', 'gulf_sessiz'],
      [N, 'Dr. Ali kartondaki ikinci karenin etrafına bir daire çiziyor. Sonra duruyor. “Hesap silindiyse” diyor, “kafesi de taşıyabilirler. Acele etmeleri lazım. Bizim de.”', 'gulf_ifsa'],
      [N, 'Kaptan karton kutuyu dişliyor. Çekiyor. Haritanın yarısı Kaptan’ın ağzında. Avluya koşuyor. Dr. Ali arkasından bakıyor. “Anadolu Feneri’nin yarısı gitti” diyor. “Neyse. Önemli yarısı bizde.”']],
      next: 'f2x' },

    f2x: { set: 'vapur', mood: 'gece', on: [], lines: [
      [N, 'Barınaktan Sarıyer’e. Sonra Sarıyer’den yalıya vapurla. Son sefer. Güvertede beş kişi.'],
      [N, 'Bir balıkçı oltasıyla. Bir çift, el ele. Bir kadın, kucağında bir taşıma çantası. Kedi. Gri. Uyuyor.'],
      [N, 'Kadın seni görüyor. Telefonunu çıkarıyor. “Sultan’ın bakıcısı değil misiniz?” Fikriye Teyze’nin grubunda. “Benim kedim de bir kere kaçtı” diyor. “Üç gün. Bir çatıda buldum. Kediler döner. İnanın.”'],
      [N, 'Vapur yalının iskelesinin önünden geçiyor. Yalının ışıkları yanık. Bir pencerede Begüm Hanım. Pencereden Boğaz’a bakıyor. Bir pencere, bir kadın, bir gece.'],
      [N, 'Vapur Kanlıca’yı geçerken telefonuna bir bildirim. Tolga: “Kilyos 3 numaralı şamandıranın önündeki büfe dün öğleden sonra bir kokteyl satmış. Kartla. Can B. Hapşu. Bunu kaydettim.”', 'kilyos_tolga'],
      [N, 'Kadın taşıma çantasını kucağına çekiyor. Gri kedi uyanıyor. Esniyor. Sana bakıyor. İki heceli değil. Tek, kısa. Mi. Sanki bir şey soruyormuş da vazgeçmiş gibi.']],
      next: 'f2z' },

    f2z: { set: 'yali', mood: 'gece', on: ['begum'], lines: [
      [N, 'Yalının salonu. Begüm Hanım’ın telefonu çalıyor. Ekranda bir ad. “Canım.” Kalp emojili. Begüm Hanım telefona bakıyor. Üç çalış. Dört. Hoparlöre alıyor.'],
      [N, 'Can’ın sesi. Neşeli. Bir dalga sesi arkada. “Teyzeciğim! Döndüğünü duydum! İzmir’deyim. Deniz harika. Sultan’ı duydum, çok üzüldüm. Bir şey lazım mı?”'],
      [N, 'Begüm Hanım bir şey demiyor. Telefona bakıyor. Elleri dizinde. Yüzüklerinden biri, büyük bir yakut, ışığı yakalıyor.'],
      [N, 'Can devam ediyor. “Teyzeciğim, bir de şey. Vekâletname. Bir iki işlem var. Sigorta gibi şeyler. Sıkıcı. Ben hallederim. Sen hiç yorulma.”'],
      ['begum', 'Can. İzmir’de deniz hangi taraftan vuruyor?'],
      [N, 'Bir saniye sessizlik. Sonra Can gülüyor. “Batıdan teyzeciğim. Her yerde batıdan.” Begüm Hanım telefonu kapatıyor. Bir şey söylemeden.'],
      [N, 'Begüm Hanım telefonu masaya ters çeviriyor. “Kilyos’ta deniz kuzeyden vurur” diyor. Kimseye değil. “Çocukken onu Kilyos’a ben götürürdüm. Hatırlamıyor.”']],
      next: 'f2v' },

    f2v: { set: 'yali', mood: 'gece', on: ['begum'], lines: [
      [N, 'Begüm Hanım’ın telefonu bu kez bir mesajla titriyor. Halkla ilişkiler danışmanı. “Begüm Hanımcığım, takipçiler huzursuz. Bir paylaşım lazım. Üzgün ama umutlu. Taslağı attım.”'],
      [N, 'Taslak: “Sultanım, yuvana dön. Annen seni bekliyor.” Altında bir yazı: “Fotoğraf önerisi: Begüm Hanım, pencerede, siyah giyimli, uzağa bakarken. Işık arkadan.”'],
      [N, 'Begüm Hanım taslağı okuyor. Telefonu bir an sana uzatıyor. “Sen yaz” diyor. “Ben yazarsam ya ağlarım ya birini mahkemeye veririm.”', 'kilyos_tolga'],
      [N, 'Begüm Hanım taslağı okuyor. Siliyor. Kendi yazıyor. Tek parmakla, yavaş. “Can, deniz kuzeyden vuruyor. Biliyorum.” Gönder’e basmadan siliyor. Yeniden yazıyor: “Sultanım, seni bekliyorum.” Gönderiyor.', 'kilyos_begum'],
      [N, 'Kar halının ortasında bir kâğıt topuyla oynuyor. Danışmanın taslağını Begüm Hanım buruşturup atmış. Kar topu kanepenin altına kaçırıyor. Ardından kendisi de giriyor. Bir kuyruk dışarıda kalıyor.']],
      next: 'f3' },

    f3: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Gece. Yalı. Salon. Begüm Hanım masada. Önünde bir kâğıt. Kırk madde. Sultan’ın listesi. Okuyor. Madde madde. Yüksek sesle.'],
      ['begum', '“Madde 40: Sultan Bey yalıdan çıkmaz. Hiçbir koşulda.” Yedi yıl. Yedi yıl bu kediyi bir yalıya hapsettim. Sokaktan bulunmuş bir kediyi.'],
      [N, 'Begüm Hanım kâğıdı ikiye yırtıyor. Sonra dörde. Sonra sekize. Parçaları havaya atıyor. Kâğıtlar halıya yağıyor. Kar parçaları kovalıyor.', 'kar_yem'],
      [N, 'Begüm Hanım kâğıdı ikiye yırtıyor. Sonra dörde. Sonra sekize. Parçalar halıda. Kimse kovalamıyor. Begüm Hanım parçalara bakıyor. “Sultan olsaydı kovalardı belki” diyor. “Bilmiyorum. Önünde hiç kâğıt yırtmadım.”', '!kar_yem'],
      ['begum', 'Nihat. Sen biliyor muydun? Can’ı. Sigortayı. Her şeyi.'],
      [N, 'Nihat Bey kapının yanında. Dimdik. Eldivenleri ellerinde değil. Cebinde. Ellerini arkasında birleştirmiş. Titriyor.'],
      [N, 'Ayakkabıları. Her zaman ayna gibi parlayan ayakkabıları. Burunlarında yeşil bir leke. Kurumuş. İskelenin taşlarındaki yosunun rengi.'],
      ['nihat', 'Hanımefendi. Ben kırk yıldır bu evde bir şeyi öğrendim. Bazı şeyler bilinir, söylenmez.'],
      [N, 'Begüm Hanım ona bakıyor. Uzun. Sonra kalkıyor. Merdivenden çıkıyor. Bir şey söylemeden. Yatak odasının kapısı kapanıyor. Kilitlenmiyor.'],
      [N, 'Gece yarısı. Herkes bir yerde. Barınakta bir veteriner nöbette. Bir arabada bir komiser yardımcısı, kapının önünde. Yukarıda bir kadın, bir kâğıt yığınının başında. Nerede olacaksın?']],
      ipucu: 'Fidyeden önceki son gece. Kimin yanında olduğun, yarın kimin yanında yürüyeceğini belirleyebilir.',
      choices: [
        { t: 'Barınağa git. Dr. Ali’nin nöbetine. Bir termos çayla.', to: 'f3b', set: 'gece_ali', guven: { ali: +2 } },
        { t: 'Kapının önündeki arabaya in. Tolga’ya bir kahve götür.', to: 'f3b', set: 'gece_tolga', guven: { tolga: +2 } },
        { t: 'Yukarı çık. Begüm Hanım’ın kapısını çal.', to: 'f3b', set: 'gece_begum', guven: { begum: +2 } }] },

    f3b: { set: 'yali', mood: 'gece', on: ['nihat'], son: true, lines: [
      [N, 'Barınak. Gece. Dr. Ali bir kafesin önünde, yerde oturuyor. Bir köpek kucağında, uyuyor. Seni görünce gülümsüyor. Termosu açıyorsun. İki bardak. Köpek uyanmıyor. Dr. Ali omzunu omzuna yaslıyor. “Yarın gelirim” diyor. “Sultan’ı bulursak ilk muayeneyi ben yaparım.”', 'gece_ali'],
      [N, 'Araba. Tolga direksiyonda. Burnu kıpkırmızı. Kahveyi alıyor. Bir yudum. Hapşırıyor, kahve dökülmüyor. “Sekiz yıllık polislik” diyor. “İlk defa bir kedi için nöbet tutuyorum. Alerjim var ama. Bunu bil. Bu bir fedakârlık.”', 'gece_tolga'],
      [N, 'Kapıyı çalıyorsun. Begüm Hanım açıyor. Sabahlıkla. Elinde bir fotoğraf albümü. “Gel” diyor. İçeri. Yatağın üstünde fotoğraflar. Sultan. Can. Can sekiz yaşında, Sultan yok daha, Can’ın kucağında bir oyuncak kedi. “O zaman da bir kedi istiyordu” diyor Begüm Hanım. “Ben almadım. Alerjim var sandım. Yoktu.”', 'gece_begum'],
      [N, 'Sabaha karşı. Mutfakta bir ışık. Nihat Bey. Bir kâse hazırlıyor. Japon. Ton balığı. Bir tane yere, bir tane tezgâha. Sonra ikisini de bir saklama kabına koyuyor. Ceketini giyiyor. Bir şapka. Arka kapı.'],
      [N, 'İskele. Bir sandal. Nihat Bey sandala biniyor. Yetmiş yaşında. Kürek çekiyor. Kuzeye. Karanlıkta. Sandal küçülüyor. Boğaz’ın ortasında bir nokta.'],
      [N, 'Telefonun titriyor. “sultan_bizde_72”: “Bugün akşam sekiz. Son vapur. Kadıköy-Sarıyer seferi yok, biliyorum. Ama Sarıyer’den Anadolu Kavağı’na son vapur var. 19.45. Para bir spor çantasında. Vapurun güvertesinde, arka banka bırak. Kedi Anadolu Kavağı iskelesinde.”']],
      gelecek: 'Güzellik yarışması: fidyeden birkaç saat önce bir otelin balo salonunda uluslararası kedi şovu, bir yeğen, Dubai’den bir alıcı, sahneye çıkan Lady Fıstık ve sabah sandalla kuzeye kürek çeken bir uşak.' }
  }
};
