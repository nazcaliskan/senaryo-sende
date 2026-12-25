import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 4: "Küçük Puntolar"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/DONUSUM_KANON.md
// Sabah sekizde Tuncay Bey kapı kapı dolaşır (Hayriye Teyze'ye kedi maması). Dokuzda İpek'in bürosunda sözleşme:
// brüt-net, ruhsattan başlayan süre, on sekiz ay, eksik yirmi üçüncü sayfa. Haldun boşandıklarını herkesin önünde söyler.
// Öğleden sonra belediyenin kentsel dönüşüm masası. Akşam merdivende apartman toplantısı, Tuncay'ın "matbaa hatası".
// Gece kapıda Tuncay'ın özel teklifi, ablanın telefonu. Son: Tuncay gruba "oğlum Baran" yazar.
// Mekânlar: apartman, avukat_burosu, resmi_daire, ev.
// Akış: d0 kapılar > d1 kimleri götürüyorsun > d2 brüt/net > d3 süreler > d4 Haldun'un itirafı > d5 belediye > d6 nasıl duyurulur
//   > d7 merdiven toplantısı > d8 gece Tuncay > d9 Tülay > d10 son.
// Bayraklar:
//   kapi_mudahale / kapi_izle / kapi_topla           Tuncay teyzenin kapısında
//   davet_necati / davet_haric / davet_hayriye        büroya kimler
//   soru_net / hesap_haldun / soru_hayriye            brüt-net dersinde
//   talep_teminat / talep_ceza / talep_net            neyi şart koşuyorsun
//   bosanma_destek / bosanma_espri / bosanma_konu     Haldun'un itirafı
//   belediye_bahce / belediye_kira / belediye_tapu    belediyede ne sordun (belediye_tapu: delil tapu7)
//   hile_grup / hile_merdiven / hile_tuncay           hile nasıl duyuruldu
//   soz_sozlu / soz_yazili / soz_sayfa23              Tuncay'ın düzeltme sözü
//   rusvet_ret / rusvet_kayit / rusvet_kapi           gece kapıdaki teklif
//   abla_hile_anlat / abla_noter_dur / abla_kapat     Tülay'ın telefonu

export const cast = {};

export const bolum4 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev d4_puntolar, yan d4_yan. d0 süreli karar (varsayılan kapi_izle).
  //   d1 bölündü -> g4taksi: kapıda dört kişilik taksiye beş kişi, ön koltuk kavgası (Gülşen, Haldun, Hayriye Teyze); d1’in kararı orada.
  //   d5 bölündü -> g4ara (ara): belediyede sıra beklerken tabelanın altındaki itiraz notu, saksıdaki Tuncer Yapı broşürü ->
  //     g4_itiraz / g4_ara_bos (d6b’de anılır) -> d5b (memur)
  //   d6 bölündü -> g4sohbet (sohbet): dönüş otobüsünde Baran yazıyor, “akşam bir şey söyleyeceğim” -> g4_baran_bekle / g4_baran_kapali (d10’da) -> d6b
  //   d7 bölündü -> g4kanit (kanıt): “matbaa hatası”na karşı Tuncay Bey’e madde göster -> g4_matbaa_coktu / g4_matbaa_gecti (d8’de) -> d7b
  start: 'g4soguk',
  onceki: [
    ['Gece ikiyi on dört geçe Hayriye Teyze’nin cebinden gruba dört dakikalık bir kayıt düştü.'],
    ['Kaydı telefonuna indirdin. Necati Bey’in sesi sende.', 'kayit_indir'],
    ['Kaydı grupta bıraktın. Bütün bina Necati Bey’i duydu.', 'kayit_birak'],
    ['Kaydı sildin. Ama yedi kişi çoktan dinlemişti.', 'kayit_sil'],
    ['Kafede Necati Bey’e bir hafta süre verdin.', 'necati_soz'],
    ['Necati Bey’in dükkân sırrını gruba taşıdın.', 'necati_ifsa'],
    ['Gece kapında Baran’la yirmi üçüncü sayfayı konuştunuz.', 'baran_yakin'],
    ['Kırk iki sayfalık taslağı sabaha kadar kendin okudun.', 'oku_kendin'],
    ['Taslağı Hayriye Teyze’ye gösterdin. “Cevat da böyle yazmıştı” dedi.', 'hayriye_goster']],
  gorevler: [
    { id: 'd4_puntolar', ad: 'Küçük puntoları büyüt', alt: 'Kırk iki sayfa, bir avukat, bir belediye, bir merdiven. Akşama kadar herkes okuyacak.',
      adimlar: [{ id: 'kapi', ad: 'Teyzeyi müteahhide bırakma' }, { id: 'belediye', ad: 'Belediyede iz bul' }, { id: 'matbaa', ad: '“Matbaa hatası”nı çürüt' },
        { id: 'soz', ad: 'Sözü kâğıda geçir' }, { id: 'rusvet', ad: 'Gece teklifine boyun eğme' }], gerek: 3,
      odul: { set: 'd4_puntolar', guven: { komsu: +1 }, not: 'Gülşen merdivene bir kâğıt astı: “Yetmiş sekiz değil, doksan bir.” Altına herkes imza attı. Muhtar pati izi bıraktı.' } },
    { id: 'd4_yan', ad: 'Dört kişilik taksi', yan: true, alt: 'Bir taksi, bir boşanma, bir abla, bir kiracı. Kimse yolda kalmasın.',
      adimlar: [{ id: 'haldun', ad: 'Haldun’la Gülşen’in sırrını taşı' }, { id: 'baran', ad: 'Baran’ın mesajına cevap ver' }, { id: 'abla', ad: 'Ablanı yalnız bırakma' }], gerek: 2,
      odul: { not: 'Haldun taksimetrenin üstüne bir yapışkan not yapıştırdı: “Nilüfer’e bedava.” Altına küçük harflerle: “Teyze hariç. Teyze bahşiş verir.”' } }],
  nodes: {
    g4soguk: { set: 'avukat_burosu', mood: 'avukat_burosu', soguk: true, lines: [
      [N, 'Beyaz tahtada bir kare. Karenin içinde yuvarlak içine alınmış bir sayı: yetmiş sekiz.'],
      [N, 'Bir taksici hesap makinesine üçüncü kez bakıyor. Makine üçüncü kez aynı şeyi söylüyor.'],
      [N, 'Kırmızı saçlı bir kadın pencereye dönüyor. Arkasındaki kimse ona bakmaya cesaret edemiyor.'],
      [N, 'Bu sayıdan önce bir sepet kedi maması kapıya gelecek. Sabah sekiz. Feriköy.']],
      next: 'd0' },

    d0: { set: 'apartman', mood: 'apartman', bolum: 'Bölüm 4 · Küçük Puntolar', on: ['tuncay', 'hayriye'], sure: 12, lines: [
      [N, 'Sabah sekiz. Kapı zili. Senin değil, aşağıdaki. Sonra bir daha. Sonra bir başkası. Biri bütün apartmanın zillerini sırayla çalıyor.'],
      [N, 'Merdiven boşluğundan aşağı bakıyorsun. Tuncay Bey. Elinde hasır bir sepet. Sepette çiçek, bir kutu lokum ve büyük bir paket kedi maması.'],
      [N, 'Kedi maması. Hayriye Teyze’nin kapısının önünde. Adam Muhtar’ı unutmamış. İş adamı dediğin, kediyi bile hedef kitleye ekler.'],
      [N, 'Dün gece 6 numaranın kapısından telefonda “Kimin kapısını çalmak gerekiyorsa” demişti. Sabah sekizde başlamış.'],
      [N, 'Teyze kapıyı açıyor. Muhtar önce çıkıyor, mama paketini kokluyor. Tuncay Bey eğilip kedinin başını okşamaya çalışıyor. Muhtar geri çekiliyor. Kedi hâlâ hatırlıyor: parke, bağırış.'],
      ['tuncay', 'Hayriye Ablacığım, günaydın! Dün biraz sert oldum, kusura bakmayın. Muhtar Bey’e özür hediyesi.'],
      ['hayriye', 'Muhtar Bey özür kabul etmez. Ben ederim. Ama mamayı o yer.'],
      [N, 'Gece kırk iki sayfayı okumuştun. Gözlerin kum, kafanda maddeler dönüyor. Yedi, on dört, on beş. Şimdi merdivende madde yedinin yazarı duruyor, elinde lokum.', 'oku_kendin'],
      [N, 'Teyze dün gece senin taslağına bakıp “Cevat da böyle yazmıştı” demişti. Şimdi Tuncay Bey’e bakarken aynı gözlerle bakıyor. Elli beş yıl önceki birine bakar gibi.', 'hayriye_goster'],
      [N, 'İpek gece birde “Herkesi getir” demişti. Dokuzda büroda. Saat sekiz. Bir saat var. Bir de bir müteahhit var, merdivende, sepetle.'],
      [N, 'Tuncay Bey kapıdan içeri bir adım atıyor. Teyze geri çekilmiyor ama Muhtar çekiliyor. Tuncay Bey’in cebinden bir kâğıt görünüyor. Yine bir kâğıt.'],
      ['tuncay', 'Bir çay içsek mi Ablacığım? Size anlatacaklarım var. Yeni dairenizi. Güneye bakan. En güzeli sizin.'],
      [N, 'Güneye bakan daire. Sana da aynısını söylemişti. Bu adam güneye bakan bir daireyi kaç kişiye satıyor?', 'tuncay_kart'],
      [N, 'Bu sabah poğaça yok. Kapı kolu boş. Baran dün gece işe gitti, sabah dönmedi mi? Yoksa döndü de bırakmadı mı? Merdivende un izi bile yok.'],
      [N, 'Tuncay Bey bugün lacivert değil, açık gri giymiş. Kravatsız. Mahalle ziyareti kıyafeti. Ayakkabısı yine çamurlu; bu adam ayakkabısını bilerek boyatmıyor.'],
      ['hayriye', 'Lokum da mı var? Ben lokum yemem, şeker var bende. Muhtar yer ama. O da yememeli. O da şeker.'],
      [N, 'Teyze kapının pervazına yaslanmış. Seksen bir yaşında. Cevat Kalfa’dan sonra ikinci müteahhit kapısına geldi. Sen bir kat yukarıdasın.']],
      ipucu: 'Müteahhit en yaşlı kapıdan başladı. Araya girersen o kapı kapanır; beklersen ne konuşulduğunu öğrenirsin.',
      choices: [
        { t: 'İn: “Teyze, dokuzda bir yere gidiyoruz. Hazırlan.”', to: 'd1', set: 'kapi_mudahale', guven: { komsu: 1 }, adim: 'd4_puntolar.kapi', toast: 'Teyze Tuncay Bey’in yüzüne kapıyı nazikçe kapattı.' },
        { t: 'Sessizce bekle; içeride ne konuşulacak, dinle', to: 'd1', set: 'kapi_izle', varsayilan: true, toast: 'Kapı kapandı. Ama teyzenin kapısı hiçbir zaman tam kapanmaz.' },
        { t: 'Teyzeyi bırak; önce diğer kapıları sen çal, herkesi topla', to: 'd1', set: 'kapi_topla', guven: { komsu: 1 }, adim: 'd4_puntolar.kapi', toast: 'Bu sabah iki kişi kapı çalıyor. Biri sepetle, biri boş elle.' }] },

    d1: { set: 'apartman', mood: 'apartman', on: ['gulsen', 'haldun', 'necati?davet_necati'], lines: [
      [N, 'İniyorsun. “Teyze, dokuzda bir yere gidiyoruz” diyorsun. Teyze “Neresi?” diye sormuyor bile. Tuncay Bey’e dönüp “Kızım beni çağırıyor” diyor ve kapıyı nazikçe kapatıyor. Nazik ama kesin.', 'kapi_mudahale'],
      [N, 'Tuncay Bey kapalı kapıya bakıyor, sonra sana. Gülümsemiyor. Sepeti kapının önüne bırakıp gidiyor. Muhtar kapının aralığından pati uzatıp mamayı içeri çekmeye çalışıyor.', 'kapi_mudahale'],
      [N, 'Bekliyorsun. Kapı kapanıyor, ama teyzenin kapısı hiç tam kapanmaz. Aralıktan sesler: “Güneye bakan.” “İki daire.” “Kimse bilmez.” Sonra teyzenin sesi: “Herkes bilir. Bu bina her şeyi bilir.”', 'kapi_izle'],
      [N, 'İki daire. Tuncay Bey teyzeye “iki daire” dedi. Teyzenin bir dairesi var. Bildiğin kadarıyla.', 'kapi_izle'],
      [N, 'Kapıları sen çalıyorsun. 4 numara, 1 numara, aşağıda öğrencilerin kapısı bile. Tuncay Bey sepetiyle bir kapıdan çıkarken sen bir başkasına giriyorsun. Merdivende bir yarış.', 'kapi_topla'],
      [N, '4 numara açılıyor. Gülşen ve Haldun. Birlikte. Aynı kapıda. Gülşen geri dönmüş. Bavul salonun ortasında, açılmamış. Ama Gülşen içeride.'],
      [N, 'Haldun dün gece “Konuşalım” diye yazmıştı. Konuşmuşlar. Gülşen’in gözleri şiş ama saçı yeni boyanmış: kırmızı. Kırmızı, savaşa hazırım demek.', 'haldun_gulsen'],
      [N, 'Haldun dün gece hesap makinesini kapatmamıştı. Bu sabah hesap makinesi elinde. “Yüz on” diyor sana. “İki tane elli beş. Bir tane yüz yirmi. On metrekare kayıp. On metrekare, kızım!”', 'haldun_tuncay'],
      [N, 'Gülşen sana bakıyor ve ilk kez fön makinesi olmadan konuşuyor: “Biliyorsun değil mi? Söyledi sana.” Başını sallıyorsun. Gülşen de sallıyor. Konu kapanıyor. Şimdilik.', 'haldun_dinle'],
      ['gulsen', 'Avukata mı? Gelirim. Haldun da gelir. Değil mi Haldun?'],
      ['haldun', 'Gelirim. Taksiyle götürürüm hepinizi. Taksimetre açmam.'],
      [N, 'Necati Bey’in kapısı. 1 numara. Kapalı. İçeride televizyon açık, haber kanalı. Necati Bey dün gece sana tam metni vermişti; bu sabah onu davet etmek sana kalıyor.', 'taslak_necati'],
      [N, 'Necati Bey’in kapısı kapalı. Dün kafede ona söz vermiştin: bir hafta. Bir haftanın ikinci günü.', 'necati_soz'],
      [N, 'Necati Bey’in kapısı kapalı. Dün ona “Bu akşam gruba gidiyor” demiştin. Ve gitti. Kapının önünde dünkü gazete, alınmamış.', 'necati_ifsa'],
      [N, 'Necati Bey’in kapısı kapalı. Dün “Başka bir yol bakalım” demiştin. Kapının önünde bir not: “İpek Hanım’ın numarasını bırakır mısın? N.”', 'necati_yardim'],
      [N, 'Merdivende Tuncay Bey’in bıraktığı lokum kutusu duruyor. Kutuda bir kart: “Komşuluk bir ömürdür. T.T.” İki T. Tuncay Tuncer. Adamın adı bile kendini tekrar ediyor.'],
      [N, '2 numaranın öğrencilerinden biri kapıyı açıp “Abla bizi de götürün, biz de kiracıyız” diyor. Gülşen “Siz derse” diyor. Öğrenci “Bugün ders yok, grev” diyor. Gülşen ikna olmuyor.'],
      [N, 'Taksiye kaç kişi sığar? Haldun’un taksisi dört kişilik. Sen, Gülşen, Haldun şoför. Bir yer daha.']],
      next: 'g4taksi' },

    // Uzun karşılıklı konuşma: kapının önünde ön koltuk kavgası. d1’in kararı buraya taşındı.
    g4taksi: { set: 'apartman', mood: 'apartman', on: ['gulsen', 'haldun', 'hayriye'],
      tepki: [{ satir: 5, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Ciddiyim.' }, { t: '(sus)', y: 0 }, { t: 'Saat dokuz, hadi!', y: -1, cevap: 'Taksimetre açık değil, acele yok.' }] }], lines: [
      [N, 'Sokak kapısının önünde sarı bir taksi. Haldun anahtarı parmağında çeviriyor. Gülşen ön kapının koluna çoktan yapışmış.'],
      ['gulsen', 'Ön koltuk benim. Ben hep önde otururum.'],
      ['haldun', 'Önde hep sen oturdun, o yüzden geri vitesi hiç öğrenemedin.'],
      ['gulsen', 'Geri vitesi sen öğrendin ya, iki yıldır geri geri gidiyorsun.'],
      [N, 'Hayriye Teyze’nin kapısı aralanıyor. Önce Muhtar’ın burnu, sonra bir tabure, sonra teyze.'],
      ['hayriye', 'Ön koltuk yaşlınındır. Ben seksen bir yaşındayım. Muhtar on dört. Topla, doksan beş.'],
      ['haldun', 'Teyzem, kedi taksiye binmez. Yönetmelik.'],
      ['hayriye', 'Hangi yönetmelik? Göster. Sen de sözleşme gibi konuşuyorsun.'],
      ['gulsen', 'Tabure bagaja sığmaz bu arada. Ben ölçtüm. Geçen ay bavulum sığmadı.'],
      ['haldun', 'Bavulun sığmadı çünkü içinde fön makinesi vardı. İki tane.'],
      [N, 'Dördü birden sana bakıyor, Muhtar dahil. Gülşen bir koltuğu kapmış bile. Son koltuğu sen seçeceksin.']],
      ipucu: 'Taksi dört kişilik. Son koltuğa kimi oturttuğun, avukatın masasında kimin sesinin çıkacağını belirler.',
      choices: [
        { t: 'Necati Bey’in kapısını çal: “Abi, sen de gel.”', to: 'd2', set: 'davet_necati', guven: { komsu: 1 }, toast: 'Necati Bey kravatını takarak açtı. Sonra çıkardı.' },
        { t: 'Necati Bey’i çağırma; bu toplantı onsuz olacak', to: 'd2', set: 'davet_haric', toast: 'Taksi 1 numaranın önünden geçti. Perde kıpırdadı.' },
        { t: 'Son koltuk Hayriye Teyze’nin; taburesiyle birlikte', to: 'd2', set: 'davet_hayriye', guven: { komsu: 1 }, toast: 'Tabure bagaja sığmadı. Teyzenin kucağına sığdı.' }] },

    d2: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['ipek', 'gulsen', 'haldun', 'necati?davet_necati', 'hayriye?davet_hayriye'], lines: [
      [N, 'Necati Bey kravatıyla açıyor kapıyı. “Gelirim” diyor. Sonra kravatı çıkarıp kapının kulpuna asıyor. “Bugün yönetici değilim” diyor. “Bugün 1 numarayım.”', 'davet_necati'],
      [N, 'Taksi 1 numaranın önünden geçiyor. Perde kıpırdıyor. Necati Bey arkanızdan bakıyor. Gülşen “Bakmasın” diyor. Haldun “Bakar, bakar” diyor. Kimse dönüp bakmıyor.', 'davet_haric'],
      [N, 'Hayriye Teyze taksinin ön koltuğunda, tabure kucağında, Muhtar evde. Haldun’a her virajda “Yavaş!” diyor. Haldun hayatında ilk kez virajı dört saniyede alıyor.', 'davet_hayriye'],
      [N, 'Saat dokuz. Şişli. Eski bir apartmanın üçüncü katı. Kapıda pirinç bir tabela: Avukat İpek Sarı. Tabelanın altında bant ile yapıştırılmış bir kâğıt: “Zil bozuk, vurun.”'],
      [N, 'İçerisi küçük. Bir masa, üç sandalye, bir kanepe. Duvarlarda raf, raflarda dosya. Bir köşede bir beyaz tahta. Masanın üstünde bir paket simit ve bir kavanoz Nutella.'],
      ['ipek', 'Hoş geldiniz. Oturun. Sandalye yetmezse kanepe. Kanepe yetmezse dosyaların üstü. Dosyalar sağlamdır, hepsi kazanılmış dava.'],
      [N, 'İpek beyaz tahtaya bir kare çiziyor. Büyük bir kare. “Bu sizin bina” diyor. İçine yedi küçük kare. “Bunlar daireler.” Sonra karelerin arasını tarıyor. “Bunlar merdiven, koridor, asansör, sığınak, otopark rampası.”'],
      ['ipek', 'Net metrekare: evin içinde, duvardan duvara, sizin bastığınız yer. Brüt: duvarların kalınlığı, balkon, bir de ortak alanlardan size düşen pay. Merdiven, asansör, otopark.'],
      ['ipek', 'Bugün 5 numaranın neti doksan bir. Tuncay Bey yeni daire brüt doksan beş diyor. Ortak alan dahil. Yeni binada asansör var, otopark var, sığınak var. Ortak alan büyüdü.'],
      [N, 'İpek tahtaya bir hesap yazıyor. Doksan beşten duvarı çıkarıyor, balkonu çıkarıyor, ortak alan payını çıkarıyor. Kalem tahtada gıcırdıyor. Altına bir sayı yazıp yuvarlak içine alıyor: 78.'],
      ['ipek', 'Yetmiş sekiz. Bugün doksan bir metrekarede oturuyorsun. Yeni binada yetmiş sekizde oturacaksın. On üç metrekare. Bir oda.'],
      [N, 'Sessizlik. Gülşen ağzını açıyor, kapatıyor. Haldun hesap makinesini çıkarıyor, İpek’in hesabını tekrar yapıyor. Aynı sayı çıkıyor. Hesap makinesini cebine geri koyuyor; yenilmiş bir silah gibi.'],
      [N, 'Hakan’ın lazeri doksan bir virgül iki demişti. O kâğıt hâlâ cebinde. Çıkarıp İpek’in masasına koyuyorsun. İpek “İşte bu” diyor. “Ölçüm var. Ölçüm her şeydir.”', 'hakan_olc'],
      [N, 'Aynı metrekare. Tuncay Bey toplantıda tam olarak bunu söylemişti. Videoda var. Senin telefonunda. İpek kaydı dinleyince gözleri parlıyor: “Sözlü vaat. Yazılı metinle çelişiyor. Bu güzel.”', 'video_cek'],
      [N, 'İpek’in masasında bir fotoğraf: İpek ve bir köpek. Köpeğin boynunda kırmızı bir fular. Gülşen fotoğrafa bakıp “Fular güzel” diyor. İpek “Köpeğin adı Tazminat” diyor. Kimse gülmeyi bırakamıyor.'],
      [N, 'Haldun kanepenin ucuna oturmuş, dizleri birbirine değiyor. Taksici ilk kez bir avukat bürosunda. “Ben burada ne yapıyorum” bakışı. Ama gelmiş.'],
      ['ipek', 'Kimse brüt-net farkını bilmez. Herkes doksan beşi duyunca sevinir. Doksan bir yerine doksan beş. Kazançlı gibi. Asıl hile bu: rakam büyüdü sanıyorsunuz, ev küçülüyor.'],
      [N, 'İpek tahtanın köşesine küçük harflerle bir şey yazıyor: “Aynı metrekare = NET yazılmalı.” Sonra altını çiziyor. İki kez. Necati Bey’in defterindeki gibi.']],
      ipucu: 'Rakamı herkes gördü. Kimin ağzından ilk sorunun çıkacağı, odanın kime güveneceğini belirler.',
      choices: [
        { t: '“Netini yazdırabilir miyiz? Yetmiş sekiz değil, doksan bir. Net.”', to: 'd3', set: 'soru_net', delil: 'brut', toast: 'İpek: “Yazdırırız. İmzadan önce. Sonra değil.”' },
        { t: 'Haldun’a dön: “Abi, şimdi senin iki 1+1’i hesaplayalım.”', to: 'd3', set: 'hesap_haldun', delil: 'brut', guven: { komsu: 1 }, toast: 'İki tane elli beş brüt. İkisi de otuz dokuz net. Haldun sustu.' },
        { t: 'Teyzeye dön: “Teyze, Cevat da böyle mi yapmıştı?”', to: 'd3', set: 'soru_hayriye', delil: 'brut', guven: { komsu: 1 }, toast: 'Teyze tahtaya baktı. “Aynen böyle” dedi. “Sadece tahta yoktu.”' }] },

    d3: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['ipek', 'gulsen', 'haldun', 'necati?davet_necati', 'hayriye?davet_hayriye'], lines: [
      ['ipek', 'Yazdırırız. Ama imzadan önce. İmzadan sonra hiçbir şey yazdırılmaz. İmzadan sonra sadece dava açılır, o da yıllar sürer.', 'soru_net'],
      [N, 'Haldun hesap yapıyor. İki tane elli beş brüt. İpek’in formülüyle her biri otuz dokuz net. İkisi seksen. Bugünkü dairesi doksan iki. Haldun “Ulan” diyor. Dün de demişti. Bugün daha yavaş.', 'hesap_haldun'],
      [N, 'Gülşen Haldun’un omzuna elini koyuyor. Bir saniye. Sonra çekiyor. Ama koymuş. Odada herkes gördü.', 'hesap_haldun'],
      ['hayriye', 'Aynen böyle. Cevat da bir resim çizmişti. Kareli. Babam bakmıştı, “Ne güzel” demişti. Kareler güzeldi. İçindeki daireler küçüktü.', 'soru_hayriye'],
      [N, 'İpek ikinci sayfayı açıyor. Madde on dört. Tahtaya bir çizgi çekiyor, uzun bir zaman çizgisi.'],
      ['ipek', 'Teslim süresi otuz ay. Ama nereden başlıyor? Yıkımdan değil. İmzadan değil. Yapı ruhsatının alındığı günden. Ruhsat ne zaman alınacak? Yazmıyor.'],
      [N, 'Çizginin başına bir soru işareti koyuyor. Sonra bir tane daha. Sonra bir tane daha. Gülşen’in soru işareti ölçeğinde dört.'],
      ['ipek', 'Bina yıkılır. Ruhsat bir yıl sürer, iki yıl sürer. Saat işlemez. Siz kiradasınız. Sonra madde on beş: kira yardımı on sekiz ay. Yıkımdan başlıyor ama. Ruhsattan değil.'],
      [N, 'İpek iki çizgiyi yan yana koyuyor. Kira yardımı on sekiz ayda bitiyor. Teslim, ruhsat gecikirse kırk sekiz ayda, elli ayda. Aradaki boşluğu kırmızı kalemle tarıyor. Kırmızı alan büyük.'],
      ['ipek', 'Bu kırmızı alan sizin cebiniz. Otuz ay boyunca kira ödersiniz. Ve gecikme cezası? Yok. Yazmıyor. Müteahhit geç teslim ederse size bir kuruş ödemez.'],
      [N, 'Necati Bey başını ellerinin arasına alıyor. Yönetim defterinde her kuruşu yazan adam, bu kırmızı alanı hiç hesaplamamış.', 'davet_necati'],
      ['ipek', 'Bir de yirmi üçüncü sayfa. Eksik. Bu tür sözleşmelerde orada genellikle cayma bedeli olur. İmzadan vazgeçene ceza. Bunu görmeden kimse imzalamamalı.'],
      [N, 'Baran dün gece kapında aynısını söylemişti. Cayma bedeli. İpek ile Baran aynı sayfayı tarif ediyor. Biri avukat, biri hamurcu.', 'baran_yakin'],
      [N, 'İpek kalemi bırakıyor. Tahta kare, çizgi, kırmızı alan, yuvarlak içinde yetmiş sekiz. Bir binanın geleceği bir beyaz tahtada.'],
      [N, 'Hayriye Teyze kalın gözlüğünü takmış, tahtaya bakıyor. Kırmızı alanın içinde bir şey görüyor gibi. Belki 1971. Belki bir eksik daire. Belki babası.', 'davet_hayriye'],
      [N, 'Necati Bey defterinden bir sayfa koparıyor ve İpek’in tahtasındaki çizgiyi kopyalıyor. Yönetici kendi defterine ilk kez kendi aleyhine bir hesap yazıyor.', 'davet_necati'],
      [N, 'Gülşen bir kâğıda “30 ay” yazıyor, sonra “48 ay” yazıyor, sonra iki rakamın arasına bir kalp değil, bir bomba çiziyor. Kuaför notu.'],
      ['ipek', 'Hile yok, yasal. Ama hile var. Şimdi siz söyleyin. Masaya ne koyuyoruz? Bir şart. En önemlisi hangisi?']],
      ipucu: 'Üç kırık var: süre, ceza, metrekare. Hangisini önce şart koştuğun, pazarlıkta neyi kurtaracağını belirler.',
      choices: [
        { t: '“Teminat. Banka teminat mektubu. Bitirmezse banka öder.”', to: 'd4', set: 'talep_teminat', delil: ['ruhsat', 'kira18'], toast: 'İpek: “Bu adamı en çok bu korkutur.”' },
        { t: '“Gecikme cezası. Her geciken ay için kira. Ve süre yıkımdan başlasın.”', to: 'd4', set: 'talep_ceza', delil: ['ruhsat', 'kira18'], guven: { komsu: 1 }, toast: 'Gülşen masaya vurdu. Nutella kavanozu zıpladı.' },
        { t: '“Önce net metrekare. Bir odamızı kimseye vermeyiz.”', to: 'd4', set: 'talep_net', delil: ['ruhsat', 'kira18'], toast: 'İpek tahtadaki yetmiş sekizin üstünü çizdi. Yanına doksan bir yazdı.' }] },

    d4: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['ipek', 'gulsen', 'haldun'], lines: [
      ['ipek', 'Teminat mektubu. Bankadan. İnşaat yarıda kalırsa banka öder. Tuncay Bey bunu sevmez. Bankalar onun hesabına bakar. Hesabı temizse sorun etmez. Hesabı temiz değilse…', 'talep_teminat'],
      [N, 'İpek cümleyi bitirmiyor. Bitirmesine gerek yok. Sekreter Pınar’ın fısıltısı aklında: Bahçelievler, 2021, inşaat durdu.', 'talep_teminat'],
      ['ipek', 'Gecikme cezası, her ay için kira bedeli kadar. Süre yıkımdan başlar, ruhsat müteahhidin sorumluluğu olur. Böylece saat onun cebinde işler, sizin değil.', 'talep_ceza'],
      ['ipek', 'Net metrekare. Doksan bir. Her daire kendi bugünkü netini alır, eksiği olursa metrekare başı bedel ödenir. Yazarız. İki satır.', 'talep_net'],
      [N, 'İpek yazarken Gülşen kalkıp pencereye gidiyor. Şişli’nin çatıları. Her yerde vinç. Her yerde yeşil file. Gülşen fileleri sayıyor; dokuzda bırakıyor.'],
      ['ipek', 'Bir şey daha. Tapular. Kimin adına ne var? Ben herkesin tapusunu görmeliyim. Kat malikleri kimler, hisseler nasıl?'],
      [N, 'Haldun öksürüyor. Gülşen pencereden dönmüyor. Haldun bir daha öksürüyor. İpek ikisine bakıyor, avukat bakışı; tapu sorusunun bir yere dokunduğunu hemen anlıyor.'],
      ['haldun', 'Bizimki yarı yarıya. Ben ve Gülşen. Ama… biz boşandık. İki sene önce. Tapu öyle kaldı.'],
      [N, 'Haldun bunu herkesin önünde söylüyor. Gülşen pencereden dönmüyor ama omuzları düşüyor. Sanki iki yıldır taşıdığı bir valizi yere bırakmış gibi.'],
      [N, 'Hayriye Teyze taburesinde. “Biliyordum” diyor. “Dokuzdaki kavgalarınız yalan kavga. Gerçek kavga dokuzda olmaz, gece ikide olur.” Kimse bunu nereden bildiğini sormuyor.', 'davet_hayriye'],
      [N, 'Necati Bey yönetim defterini açıyor, bir şey yazacak gibi oluyor. Sonra defteri kapatıyor. Bazı şeyler deftere yazılmaz.', 'davet_necati'],
      ['ipek', 'Tamam. Bu bir şey değiştirmez. Yarı yarıya iki malik, bir daire, bir oy. İkiniz de imzalarsanız imza sayılır. Biriniz imzalamazsa sayılmaz. Bu kadar.'],
      [N, 'Bu kadar. İpek iki yıllık bir sırrı iki cümlede hukuka çeviriyor. Gülşen pencereden dönüyor. Gözleri kuru, saçı kırmızı.'],
      [N, 'İpek telefonuna bir not alıyor. Sonra Haldun’a bir peçete uzatıyor. Haldun ağlamıyor ama peçeteyi alıyor. Bazen ağlamamak için de peçete lazım.'],
      [N, 'Odadaki duvar saati tıkırdıyor. İpek’in duvar saati yarım saat ileri. “Müvekkiller erken gelsin diye” diyor. Ama bugün kimse erken gelmedi; herkes iki yıl geç kaldı.'],
      ['gulsen', 'Bir oy. İkimizin tek oyu. Hiç anlaşamadığımız bir konuda tek oyumuz var. Ne komik.']],
      ipucu: 'Bir sır ortaya döküldü. Odadaki havayı ne yaptığın, 4 numaranın oyunun hangi yöne döneceğini etkiler.',
      choices: [
        { t: 'Gülşen’in yanına git: “İki yıl taşıdınız. Artık taşımayın.”', to: 'd5', set: 'bosanma_destek', guven: { komsu: 1 }, adim: 'd4_yan.haldun', toast: 'Gülşen sana sarıldı. Saçı burnunu gıdıkladı.' },
        { t: '“Yani dokuzdaki kavgalar tekrar mıydı? Bütün bina iddia oynuyordu!”', to: 'd5', set: 'bosanma_espri', toast: 'Haldun güldü. Sonra Gülşen güldü. İki yıl sonra ilk kez aynı anda.' },
        { t: '“İpek, devam edelim. Sırada kim var?”', to: 'd5', set: 'bosanma_konu', toast: 'İpek başıyla onayladı. Odadaki hava biraz kapandı.' }] },

    d5: { set: 'resmi_daire', mood: 'resmi_daire', on: [], lines: [
      [N, 'Gülşen’e sarılıyorsun. Kırmızı saç burnunu gıdıklıyor. Gülşen kulağına “Ona da söyle bir şey” diyor. Haldun’a dönüyorsun. Haldun “Tamam, tamam” diyor ve gözlüklerini düzeltiyor. Haldun gözlük takmaz.', 'bosanma_destek'],
      [N, 'Haldun gülüyor. Gülşen gülüyor. İpek bile gülüyor. Gülşen “Senin iddian neydi?” diye soruyor. “On bir buçuk” diyorsun. “Hiç barışmazsınız sanıyordum.” “Barışmadık zaten” diyor Gülşen.', 'bosanma_espri'],
      [N, 'İpek başını sallayıp devam ediyor. Odadaki hava kapanıyor ama Gülşen’in gözündeki teşekkürü görüyorsun. Bazen konuyu değiştirmek de bir sarılmadır.', 'bosanma_konu'],
      [N, 'Öğleden sonra üç. İpek “Belediyeye gidin” demişti. “Kentsel dönüşüm masası. Dosyanıza bakın. Kim ne başvurmuş, ruhsat var mı, şirketin başka dosyası var mı.”'],
      [N, 'Şişli Belediyesi. Zemin kat. Bir koridor, sıra numarası makinesi, plastik sandalyeler. Sıra numaran 247. Ekranda 198 yazıyor.'],
      [N, 'Yanındaki sandalyede bir kadın; o da kentsel dönüşümden. Elinde bir dosya, dosyanın üstünde bir el yazısı: “Annemin evi.” Senin dosyan yok. Ama aynı cümle senin de kafanda yazılı.'],
      [N, 'Kadın sana bakıp gülümsüyor. “İlk kez mi?” diyor. “Ben altıncı gelişim. Her gelişte başka bir belge istiyorlar. Bir keresinde dedemin askerlik belgesini istediler.”']],
      next: 'g4ara' },

    // Mini oyun (ara): sıra beklerken bekleme salonu.
    g4ara: { set: 'resmi_daire', mood: 'resmi_daire', on: [], lines: [
      [N, 'Ekranda 201. Önünde kırk altı kişi var. Plastik sandalye seni ikinci dakikada reddediyor.'],
      [N, 'Kalkıp salonu dolaşıyorsun. Bu binada altıncı kez gelen biri varsa, duvarlar da bir şey biliyordur.']],
      ipucu: 'Belediyede asıl bilgi masada değil, masaya gelmeden önce okunmayan kâğıtlarda durur. Bir de birinin öfkeyle attığı yerde.',
      oyun: { tur: 'ara', soru: 'Sıran gelmeden bekleme salonuna bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tabela', ad: 'Yön tabelası', t: 'Tabelanın altına bantlanmış bir kâğıt: “Riskli yapı tespitine itiraz: tebliğden itibaren on beş gün.” Biri “15”in altını üç kere çizmiş.' },
          { yer: 'saksi', ad: 'Büyük saksı', t: 'Saksının toprağına buruşturulmuş bir broşür gömülmüş. Tuncer Yapı. “Yenibosna Konakları, Teslim 2023.” Biri onu buraya ekmiş.' },
          { yer: 'bayrak', ad: 'Bayrak', bos: true, t: 'Bayrağın direğinde bir sakız. Kentsel dönüşümden önce de buradaymış belli.' },
          { yer: 'sira', ad: 'Sıra makinesi', bos: true, t: 'Makineye yaslanıyorsun. Makine sana bir numara daha veriyor: 249. Artık iki sıran var. İkisi de uzak.' },
          { yer: 'islak', ad: 'Islak zemin levhası', bos: true, t: 'Levhanın altındaki zemin kupkuru. Levha belli ki yıllardır burada. O da dönüşüm bekliyor.' },
          { yer: 'zemin', ad: 'Parlak zemin', bos: true, t: 'Zeminde kendi yüzünü görüyorsun. Yorgun. Kırk iki sayfa okumuş bir yüz.' }],
        sonucMetni: { tamam: 'İtiraz notunun fotoğrafını çekiyorsun. Broşürü katlayıp cebine koyuyorsun. Ekranda 236.', eksik: 'Ekranda 236. Salonda yürümekten başka bir şey yapmadın. Sandalye seni yine reddediyor.' } },
      choices: [
        { t: 'Bekleme salonunda iki iz buldun.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_itiraz', adim: 'd4_puntolar.belediye' },
        { t: 'Bekleme salonunda bir şey bulamadın.', to: 'g4ara_kotu', set: 'g4_ara_bos' }] },

    g4ara_iyi: { set: 'resmi_daire', mood: 'resmi_daire', on: [], lines: [
      [N, 'Yanındaki kadın broşüre bakıyor. “Yenibosna mı?” diyor. “Orada bir tanıdığım var. Hâlâ kirada.” Sonra numarasına dönüyor.'],
      [N, 'On beş gün. Tespit raporu kaç gün önce geldi? Annenin takviminde o günün kutusu boş kalmıştı.']],
      next: 'd5b' },

    g4ara_kotu: { set: 'resmi_daire', mood: 'resmi_daire', on: [], lines: [
      [N, 'Yerine oturuyorsun. Yanındaki kadın sana bir kraker uzatıyor. “İlk gelişte herkes dolaşır” diyor. “Dördüncüde oturursun.”'],
      [N, 'Kraker tuzlu. Ekrandaki sayılar ağır ağır değişiyor.']],
      next: 'd5b' },

    d5b: { set: 'resmi_daire', mood: 'resmi_daire', on: [], lines: [
      [N, 'Ekranda 247 yanıyor. Bir buçuk saat sonra. Masa yedi. Masada bir memur: orta yaşlı, gözlüklü, yorgun. Masasında bir saksı kaktüs. Kaktüs de yorgun.'],
      [N, 'Memur bilgisayara bakıyor. “Nilüfer Apartmanı. Feriköy. Riskli yapı tespiti yapılmış. Tespiti yapan lisanslı kuruluş… başvuru Tuncer Yapı adına yapılmış, ücretini de onlar ödemiş.”'],
      [N, 'Memur bunu olağan bir şey gibi söylüyor. Olağan. Müteahhitler tespiti hep kendileri yaptırır. Yasal. Ama yine de tuhaf. Binanın hastalık raporunu, binayı almak isteyen doktor yazmış.'],
      [N, 'Memur ekranı kaydırıyor. “Ruhsat başvurusu yok henüz. Proje yok. Sadece tespit var. Bir de… tapu kayıtları. Ne bakmak istersiniz?”'],
      [N, 'Ekranda birkaç sekme. Bir sekmede “Tuncer Yapı — diğer dosyalar” yazıyor. Bir sekmede “Kat malikleri.” Bir sekmede “Hak sahipleri kira yardımı başvurusu.”'],
      [N, 'Sıra makinesinin yanında bir duyuru: “Kentsel dönüşüm başvurularında evrak eksikliği sebebiyle işlem yapılamaz.” Altında elle yazılmış: “Ve sabır eksikliği.” Biri burada da kurşun kalem bırakmış.'],
      [N, 'Masa yedinin arkasında bir pencere. Pencereden Şişli’nin silueti: vinçler, iskeleler, yarım binalar. Memurun kaktüsü o manzaraya bakıyor. Belki de bu yüzden yorgun.'],
      [N, 'Memur saatine bakıyor. Mesai bitmesine yarım saat var. “Bir tanesine bakarız” diyor. “Hepsine bakarsak yarın gelirsiniz.” Yarın gelirsen sıra numaran 412 olur.']],
      ipucu: 'Memurun yarım saati var, senin üç sorun. Hangisini sorduğun, eve hangi gerçekle döneceğini belirler.',
      choices: [
        { t: '“Tuncer Yapı’nın diğer dosyaları. Bahçelievler var mı?”', to: 'd6', set: 'belediye_bahce', delil: 'bahcelievler', toast: 'Memur: “Bahçelievler. 2021. Ruhsat iptali. Dava var.”' },
        { t: '“Devletin kira yardımı. Nasıl başvururuz? Kimler alır?”', to: 'd6', set: 'belediye_kira', guven: { komsu: 1 }, toast: 'Memur bir form uzattı. Yedi sayfa. Herkesin adına bir tane.' },
        { t: '“Kat malikleri listesi. Tapuda kim kimin adına?”', to: 'd6', set: 'belediye_tapu', delil: 'tapu7', toast: 'Memur ekranı sana çevirdi. 3 ve 7: aynı isim.' }] },

    d6: { set: 'apartman', mood: 'apartman', on: ['gulsen', 'haldun', 'hayriye'], lines: [
      [N, 'Memur ekrana bakıyor: “Bahçelievler, Yenibosna. 2021. Yıkım yapılmış, ruhsat iptal edilmiş, proje değişikliği, dava. İnşaat dördüncü katta durmuş. Kırk iki hak sahibi.” Kırk iki. Sayfa sayısı gibi.', 'belediye_bahce'],
      [N, 'Memur gözlüğünü çıkarıyor: “Benim de bir tanıdığım var orada. Teyzem. Beş yıldır kirada.” Sonra gözlüğünü takıp ekranı kapatıyor.', 'belediye_bahce'],
      [N, 'Memur bir form uzatıyor. Devletin kira yardımı. Yedi sayfa. Malikler için ayrı, kiracılar için ayrı. “Kiracılara da var” diyor. “Az ama var. Kiracılar bilmez, başvurmaz.”', 'belediye_kira'],
      [N, 'Kiracılar. Baran. 2 numaranın öğrencileri. Kimse onlara söylememiş. Formu iki tane alıyorsun.', 'belediye_kira'],
      [N, 'Memur ekranı sana çeviriyor. Kat malikleri. 1 Necati Abacı. 2 Doğan Ersoy. 3 Hayriye Hacıoğlu. 4 Haldun Kaya, Gülşen Yılmaz. 5 sen ve Tülay. 6 Tuncer Yapı. 7… Hayriye Hacıoğlu.', 'belediye_tapu'],
      [N, 'Yedi numara. Çatı katı. Baran’ın evi. Sahibi Hayriye Teyze. Seksen bir yaşında kadının iki dairesi var. Yani iki oyu. Yani beşinci imza onun elinde. Hatta beşinci ve altıncı.', 'belediye_tapu'],
      [N, 'İlk gece bahçede “Oylarım” demişti. Ağzından kaçmıştı. Kaçmamış. Söylemiş.', 'hayriye_oy_sor'],
      [N, 'Kapıda Tuncay Bey “iki daire” demişti teyzeye. O biliyor. Tabii ki biliyor. Tapuyu ilk o okur.', 'kapi_izle']],
      next: 'g4sohbet' },

    // Mini oyun (sohbet): dönüş otobüsünde Baran yazıyor.
    g4sohbet: { set: 'sokak', mood: 'sokak', on: [], lines: [
      [N, 'Dönüş otobüsü Şişli’den Feriköy’e sürünüyor. Telefonun titriyor. Baran. Sabahtan beri ilk kez.']],
      ipucu: 'Baran bir şey söylemek üzere ama söylemiyor. Ona kapıyı nasıl araladığın, akşam o kapıdan geçip geçmeyeceğini belirler.',
      oyun: { tur: 'sohbet', kim: 'baran', soru: 'Baran yazıyor.', akis: [
        ['baran', 'bu sabah poğaça yoktu biliyorum'],
        ['baran', 'fırın bozulmadı. ben bozuldum biraz'],
        { secenek: [
          { t: 'Poğaça değil dert. Sen iyi misin?', y: 1, cevap: [['baran', 'iyiyim. yani iyi sayılırım. merdiven kadar iyi']] },
          { t: 'Yetmiş sekiz metrekare öğrendik bugün. Sen?', y: 0, cevap: [['baran', 'yetmiş sekiz mi. o kadar mı küçülttü']] },
          { t: 'Poğaçasız sabah olmaz Baran. Ceza yazıyorum.', y: 0, cevap: [['baran', 'cezayı akşam öderim. iki poğaça']] }] },
        ['baran', 'akşam sana bir şey söyleyeceğim. ya da söylemeyeceğim. bilmiyorum'],
        { secenek: [
          { t: 'Söyle. Ne olursa. Kapım açık.', y: 1, sonuc: 'bekle', cevap: [['baran', 'tamam. akşam. zil uzun çalarsa benim']] },
          { t: 'Bugün yeterince sır duydum Baran.', y: -1, sonuc: 'kapali', cevap: [['baran', 'haklısın. boş ver']] }] }],
        sonucMetni: { bekle: 'Baran bir poğaça emojisi atıyor. Sonra siliyor. Sonra yine atıyor.', kapali: 'Baran “çevrimiçi”. Sonra değil.' } },
      choices: [
        { t: 'Baran’a kapının açık olduğunu yazdın.', to: 'g4sohbet_iyi', sonuc: 'bekle', set: 'g4_baran_bekle', guven: { baran: +1 }, adim: 'd4_yan.baran' },
        { t: 'Baran’a kapıyı araladın ama açmadın.', to: 'g4sohbet_kotu', set: 'g4_baran_kapali' }] },

    g4sohbet_iyi: { set: 'sokak', mood: 'sokak', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. Otobüs Feriköy’e dönüyor. Bir şey söyleyecek. Ya da söylemeyecek.'],
      [N, 'Camda Şişli’nin vinçleri geçiyor. Birinin kolunda bir tabela: Tuncer Yapı.']],
      next: 'd6b' },

    g4sohbet_kotu: { set: 'sokak', mood: 'sokak', on: [], lines: [
      [N, 'Telefonu cebine koyuyorsun. “Boş ver” yazdı. Bu binada kimse bir şeyi boş vermez, yalnızca erteler.'],
      [N, 'Camda Şişli’nin vinçleri geçiyor. Birinin kolunda bir tabela: Tuncer Yapı.']],
      next: 'd6b' },

    d6b: { set: 'apartman', mood: 'apartman', on: ['gulsen', 'haldun', 'hayriye'], lines: [
      [N, 'Telefonunda belediyedeki kâğıdın fotoğrafı: on beş gün. Tespit raporu bu binaya kimse okumadan girdi. İtiraz süresi de kimse okumadan geçiyor olabilir.', 'g4_itiraz'],
      [N, 'Belediyede bir buçuk saat bekledin ve tek bir soru sorabildin. Gerisini bu merdivende bulacaksın.', 'g4_ara_bos'],
      [N, 'Akşam altı. Apartmana dönüyorsun. Merdivende Gülşen, Haldun ve teyze seni bekliyor. Haldun taksiyi kapının önüne park etmiş, dörtlüleri yanıyor.'],
      [N, 'Elinde İpek’in tahtasının fotoğrafı. Kare, kırmızı alan, yetmiş sekiz. Bir de madde yedi, on dört, on beş. Bunu bu binaya nasıl anlatacaksın?'],
      [N, 'Grupta dokuz kişi. Gruba atarsan herkes aynı anda görür. Doğan Bey Antalya’dan büyük harflerle bağırır. Ablan iki sütun yapar. Necati Bey okur ve susar.'],
      [N, 'Ya da merdivende. Herkesi kapıya çağırırsın, birinci katın sahanlığında, yüz yüze. Annen öyle yapardı. Bina sahanlıkta karar verirdi.'],
      [N, 'Ya da önce Tuncay Bey’e. Yüzüne. “Biliyoruz” dersin. Bakarsın ne yapacak.'],
      [N, 'Haldun taksinin kapısına yaslanmış, sigara içiyor. Gülşen yanında, “Üşüme” demiyor ama montunu ona doğru uzatıyor. Haldun montu almıyor ama omzuna atıyor. İki yıl sonra ilk balkon sahnesi, kaldırımda.'],
      [N, 'Teyze taburesini kapının önüne koymuş. Muhtar dizinde. Dün sabah müteahhidin sepetini kabul etmişti. Bu akşam sepet kapının önünde, dokunulmamış.', 'kapi_izle'],
      [N, 'Yeni grup, Gerçek Nilüfer, titriyor. Gülşen: “Ne zaman açıklıyoruz?” Gizli grup kurmuştun. Bazen gizli gruplar, ana gruptan daha kalabalık olur.', 'grup_gizli']],
      ipucu: 'Bilgi elinde. Nasıl yayıldığı, Tuncay Bey’in nasıl karşılık vereceğini belirler.',
      choices: [
        { t: 'Hepsini gruba at: tahta, maddeler, İpek’in sesli notu', to: 'd7', set: 'hile_grup', guven: { komsu: 1 }, toast: 'Dokuz mavi tik. On dakika içinde.' },
        { t: 'Herkesi birinci kat sahanlığına çağır; yüz yüze anlat', to: 'd7', set: 'hile_merdiven', guven: { komsu: 1 }, toast: 'Kapılar tek tek açıldı. Terlik sesleri.' },
        { t: 'Önce Tuncay Bey’i ara: “6 numaraya gelin, konuşacağız.”', to: 'd7', set: 'hile_tuncay', toast: 'Tuncay Bey: “Yirmi dakikaya oradayım.” Hemen.' }] },

    d7: { set: 'apartman', mood: 'gergin', on: ['tuncay', 'gulsen', 'haldun', 'hayriye', 'necati'], lines: [
      [N, 'Gruba atıyorsun. Tahta, kırmızı alan, yetmiş sekiz. Doğan Bey: “BU NE ARKADAŞLAR ANLAMADIM AMA KÖTÜ GÖRÜNÜYOR.” Ablan: “Brüt-net farkı yüzde on dört. Çok.” Necati Bey: okundu.', 'hile_grup'],
      [N, 'On beş dakika sonra Tuncay Bey’in arabası kapının önünde. Kimse çağırmadı. Grubu Necati Bey’den başka kim ona iletir? Belki kimse. Belki herkes.', 'hile_grup'],
      [N, 'Kapılar açılıyor. Necati Bey terlikle. Öğrenciler pijamayla. Teyze taburesiyle. Gülşen ve Haldun aynı kapıdan. Birinci kat sahanlığı ilk kez bu kadar kalabalık.', 'hile_merdiven'],
      [N, 'Anlatıyorsun. Yetmiş sekiz. Kırmızı alan. Yirmi üçüncü sayfa. Kimse sözünü kesmiyor. Sahanlıkta ışık otuz saniyede bir sönüyor, her seferinde biri düğmeye basıyor.', 'hile_merdiven'],
      [N, 'Tam bitirirken aşağıdan kapı açılıyor. Tuncay Bey. Elinde yine bir kutu. Kimse çağırmadı. Ama bu binada sesler duvardan geçer, müteahhitlere bile.', 'hile_merdiven'],
      [N, 'Yirmi dakika sonra Tuncay Bey 6 numarada. Sen, Gülşen, Haldun ve teyze. Numune dairenin beyaz salonunda, VR koltuğunun etrafında. Tuncay Bey ayakta, sen ayakta.', 'hile_tuncay'],
      [N, 'Ona tahtanın fotoğrafını gösteriyorsun. Bakıyor. Uzun bakıyor. Sonra gülüyor; gecikmeli değil, hazırlıklı bir gülüş.', 'hile_tuncay'],
      ['tuncay', 'Ah! Bu mu? Matbaa hatası. Avukatlarımız eski bir şablon kullanmış. Brüt yazmışlar, net olacaktı tabii. Aynı metrekare dedim, aynı metrekare. Net.'],
      [N, 'Matbaa hatası. Kırk iki sayfalık bir sözleşmede, en önemli maddede, matbaa hatası.']],
      next: 'g4kanit' },

    // Mini oyun (kanıt): “matbaa hatası”na karşı bir madde göster.
    g4kanit: { set: 'apartman', mood: 'gergin', on: ['tuncay', 'gulsen', 'haldun', 'hayriye', 'necati'], lines: [
      [N, 'Herkes susuyor. Gülşen’in ayağı yere vurmayı bırakıyor. Tuncay Bey’in gülümsemesi yerinde, bekliyor.'],
      ['haldun', 'Göster şuna bir şey. Ben taksimetreyle kandırılmam, bu adam matbaayla kandırıyor.']],
      ipucu: 'Bir matbaa harf karıştırır, açıklama yazmaz. Bir de tek maddede kalır, sözleşmenin her yerine yayılmaz.',
      oyun: { tur: 'kanit', kim: 'tuncay', soru: 'Tuncay Bey’e ne gösteriyorsun?', esyalar: [
        { id: 'brut', delil: 'brut', sonuc: 'dogru', tepki: '“Brüt doksan beş, ortak alan payı dahil” diye okuyorsun. “Matbaa ‘dahil’ diye açıklama da mı yazar?” Tuncay Bey’in gülümsemesi bir milim kayıyor.' },
        { id: 'ruhsat', delil: 'ruhsat', sonuc: 'dogru', tepki: '“On dördüncü madde de mi matbaa? Süre ruhsattan başlıyor, ruhsatın tarihi yok.” Necati Bey yere bakmayı bırakıyor.' },
        { id: 'kart', ad: 'Lokum kutusundaki kart', t: '“Komşuluk bir ömürdür. T.T.” Sabah merdivende buldun.', sonuc: 'komik', tepki: 'Kartı uzatıyorsun. Tuncay Bey okuyor. “Bunu ben yazdım, doğru” diyor. “Bunda matbaa hatası yok.” Haldun elini alnına vuruyor.' },
        { id: 'kagit', ad: 'Gülşen’in kâğıdı', t: 'Büroda yazdığı “30 ay” ve “48 ay”. Arasında bir kalp ya da bir çarpı.', sonuc: 'yanlis', tepki: 'Tuncay Bey kâğıda bakıyor. “Bu Gülşen Hanım’ın el yazısı. Bunu matbaa basmadı.” Gülşen kâğıdı elinden kapıyor.' }],
        sonucMetni: { dogru: 'Sahanlıkta kimse gülmüyor. Matbaa hatası bir maddeden fazlaya yayılınca adı değişiyor.', yanlis: 'Tuncay Bey kâğıdı nazikçe geri veriyor. “Görüyorsunuz, hepimiz yanılırız.”', komik: 'Tuncay Bey kartı cebine koyuyor. “Hatıra” diyor. Muhtar ona tıslıyor.' } },
      choices: [
        { t: 'Matbaa hatasını iki maddeyle çürüttün.', to: 'g4kanit_iyi', sonuc: 'dogru', set: 'g4_matbaa_coktu', guven: { komsu: +1 }, adim: 'd4_puntolar.matbaa' },
        { t: 'Matbaa hatası ayakta kaldı.', to: 'g4kanit_kotu', set: 'g4_matbaa_gecti' }] },

    g4kanit_iyi: { set: 'apartman', mood: 'gergin', on: ['tuncay', 'gulsen', 'haldun', 'hayriye', 'necati'], lines: [
      ['hayriye', 'Cevat da matbaa demişti. Yetmiş birde. Matbaa Cevat’ın eniştesiydi.'],
      ['tuncay', 'Tamam, tamam. İki matbaa hatası. Düzeltiriz.'],
      [N, 'Gülşen’in ayağı yeniden tempo tutmaya başlıyor. Bu sefer daha hızlı.']],
      next: 'd7b' },

    g4kanit_kotu: { set: 'apartman', mood: 'gergin', on: ['tuncay', 'gulsen', 'haldun', 'hayriye', 'necati'], lines: [
      ['tuncay', 'Görüyorsunuz. Herkes yanılabilir. Ben de, matbaa da.'],
      [N, 'Haldun hesap makinesini cebine koyuyor. Bir şey söyleyecek gibi oluyor, söylemiyor.']],
      next: 'd7b' },

    d7b: { set: 'apartman', mood: 'gergin', on: ['tuncay', 'gulsen', 'haldun', 'hayriye', 'necati'], lines: [
      ['tuncay', 'Ruhsat konusu da öyle. Biz ruhsatı altı ayda alırız. Bizim belediyede tanıdıklarımız var. Sorun değil. Yazarız.'],
      [N, 'Belediyede tanıdıklarımız var. Bu cümle bir güvence değil. Bu cümle bir itiraf.'],
      [N, 'Memur Bahçelievler demişti. Ruhsat iptali. Dava. Tuncay Bey’in tanıdıkları orada nerdeydi?', 'belediye_bahce'],
      ['tuncay', 'Ben size bir yeni taslak gönderirim. Versiyon beş. Hepiniz okursunuz. Avukatınız da okusun. İpek Hanım mıydı? Çok iyi bir avukat diyorlar.'],
      [N, 'İpek’in adını biliyor. Kimse söylemedi. Necati Bey yere bakıyor.'],
      [N, 'Doğan Bey görüntülü bağlanıyor, Necati Bey telefonu sahanlığın korkuluğuna dayıyor. Antalya’dan portakal ağacının önünde Doğan Bey: “BENİ DE DUYUN, ASANSÖR VARSA MATBAA HATASI DA OLUR, SORUN YOK.”'],
      [N, 'Gülşen kollarını kavuşturmuş, ayağıyla yere tempo tutuyor. Her “Tabii, tabii” de bir tık. İki tık. Dört tık. Tuncay Bey bu tempoyu duymuyor; ya da duyuyor ve görmezden geliyor.'],
      [N, 'Tuncay Bey sana dönüyor. Herkes sana dönüyor. Bu binada bir şeye ilk sen itiraz ettin, şimdi ilk cevabı da senden bekliyorlar.']],
      ipucu: 'Müteahhit söz veriyor. Bir sözü nasıl kabul ettiğin, o sözün kâğıda geçip geçmeyeceğini belirler.',
      choices: [
        { t: '“Tamam. Versiyon beşi bekleriz.” El sıkış', to: 'd8', set: 'soz_sozlu', toast: 'Tuncay Bey’in eli sıcak. Bir saniye fazla tuttu.' },
        { t: '“Sözlü değil. Yarın sabah İpek’in masasına yazılı.”', to: 'd8', set: 'soz_yazili', guven: { komsu: 1 }, adim: 'd4_puntolar.soz', toast: 'Tuncay Bey: “Tabii, tabii.” İki kere.' },
        { t: '“Yirmi üçüncü sayfa nerede Tuncay Bey?”', to: 'd8', set: 'soz_sayfa23', guven: { komsu: 1 }, adim: 'd4_puntolar.soz', toast: 'Sahanlıkta ışık söndü. Kimse düğmeye basmadı.' }] },

    d8: { set: 'ev', mood: 'gece', on: ['tuncay'], lines: [
      [N, 'El sıkışıyorsunuz. Tuncay Bey’in eli sıcak. Bir saniye fazla tutuyor. Gülşen arkandan “Sözlü söz uçar” diye fısıldıyor. Haldun “Taksi gibi” diyor. Kimse gülmüyor.', 'soz_sozlu'],
      [N, '“Yazılı” diyorsun. Tuncay Bey “Tabii, tabii” diyor. İki kere. Gülşen sana dönüp başparmağını kaldırıyor. Teyze taburesinde başını sallıyor.', 'soz_yazili'],
      [N, '“Yirmi üçüncü sayfa” diyorsun. Işık sönüyor. Kimse düğmeye basmıyor. Karanlıkta Tuncay Bey’in sesi: “Hangi sayfa?” Işık yanıyor. Haldun basmış. Tuncay Bey’in yüzü bembeyaz. Sonra gülümseme.', 'soz_sayfa23'],
      ['tuncay', 'Sayfa yirmi üç… Fotokopide atlanmış olmalı. Yarın getiririm. Standart bir sayfa. Cayma koşulları. Herkeste olur.', 'soz_sayfa23'],
      [N, 'Gece on bir. Herkes evine dağıldı. Kapın çalıyor. Kısa, kibar iki vuruş. Baran değil; Baran’ın zili uzun ve utangaç. Bu vuruş başka.'],
      [N, 'Kapıyı açıyorsun. Tuncay Bey. Yalnız. Ceketini çıkarmış, kravatını gevşetmiş. Elinde hiçbir şey yok. İlk kez elinde ne sepet ne baklava var.'],
      [N, 'Az önce matbaa hatası iki maddede birden çökmüştü. Herkesin önünde. Şimdi gece, kimsenin önünde değil.', 'g4_matbaa_coktu'],
      [N, 'Az önce matbaa hatası ayakta kalmıştı. Ama yine de kapına geldi. Demek ki o da emin değil.', 'g4_matbaa_gecti'],
      ['tuncay', 'Rahatsız etmiyorum değil mi? Sen gece çalışıyorsun, biliyorum. Altyazı. Güzel iş. Sabırlı iş.'],
      [N, 'Altyazı. Bunu nereden biliyor? Herkes her şeyi biliyor. Bu bina bir WhatsApp grubu gibi; mesajlar silinse bile herkes okumuş.'],
      ['tuncay', 'Sen bu binanın sesi oldun. Herkes seni dinliyor. Teyze bile. Bu çok değerli bir şey. Ben değerli şeylere değer veririm.'],
      ['tuncay', 'Güneye bakan daire. Senin. Kurasız. Bir de kira yardımı yirmi dört ay, on sekiz değil. Sana özel. Kimse bilmez. Sen sadece versiyon beşi herkese iyi anlat. Gerisi kolay.'],
      [N, 'Kimse bilmez. Necati Bey’e de aynı cümleyi kurmuştu. Kayıtta duymuştun. Bu adamın cümleleri az, ama herkese yetiyor.', 'kayit_indir'],
      [N, 'Kimse bilmez. Necati Bey’e de aynı cümleyi kurmuştu, kayıtta. Bütün bina o kaydı duydu. Ve bu adam hâlâ aynı cümleyi kuruyor.', 'kayit_birak'],
      ['tuncay', 'Bir de ablan. Tülay Hanım’la konuştum bugün. Pazartesi noterde buluşuyoruz. Hissesi bize geçince… zaten ortağız seninle. Ortaklar birbirine iyi davranır.'],
      [N, 'Ortaklar. Annenin evinde. Bu adam ile sen. Annenin takvimi Tuncay Bey’in omzunun hemen arkasında asılı; bugünün kutusu boş.'],
      [N, 'Tuncay Bey kapı pervazına yaslanıyor. Bir an yorgun görünüyor. Gerçekten yorgun. Bir müteahhit de yorulur; ama yorgunluğu başkasının cebinden dinlenir.'],
      [N, 'Arkasında 6 numaranın kapısı açık. İçeride VR gözlüğü sehpada, ekranı yanık. Beyaz boşlukta bir mutfak. Kimse bakmıyor ama dönüyor.'],
      [N, 'Telefon cebinde. Kayıt tuşu bir dokunuş uzakta.']],
      ipucu: 'Müteahhit gece yarısı kapında, eli boş, teklifi dolu. Ne yaptığın, onun seni rakip mi ortak mı göreceğini belirler.',
      choices: [
        { t: '“Güneye bakan daire herkesin. Ben satılık değilim.”', to: 'd9', set: 'rusvet_ret', guven: { komsu: 1 }, adim: 'd4_puntolar.rusvet', toast: 'Tuncay Bey başını salladı. “Anneni çekmişsin” dedi. Yine.' },
        { t: 'Telefonu cebinde kayda al, “Düşüneyim” de', to: 'd9', set: 'rusvet_kayit', adim: 'd4_puntolar.rusvet', toast: 'Kırmızı nokta cebinde yanıyor. Tuncay Bey her kelimeyi tekrar etti.' },
        { t: 'Hiçbir şey söyleme; kapıyı yüzüne kapat', to: 'd9', set: 'rusvet_kapi', toast: 'Kapının arkasında bir süre ses yok. Sonra ayak sesleri. 6 numaranın kapısı.' }] },

    d9: { tel: { ad: 'Tülay', tur: 'dm' }, set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Tuncay Bey bir an susuyor. Sonra “Anneni çekmişsin” diyor. İlk toplantıdan sonra da demişti. Bu sefer iltifat gibi değil, bir uyarı gibi. Merdivenden iniyor.', 'rusvet_ret'],
      [N, '“Düşüneyim” diyorsun. Tuncay Bey memnun. Teklifi bir kez daha tekrarlıyor, yavaşça, kelime kelime. Cebinde kırmızı nokta yanıyor. Her kelime kaydediliyor. İki dakika kırk saniye.', 'rusvet_kayit'],
      [N, 'Kapıyı kapatıyorsun. Kapının arkasında ses yok. Sonra ayak sesleri, karşı kapıya. 6 numara açılıyor, kapanıyor. Tuncay Bey bu gece de karşı kapında uyuyacak.', 'rusvet_kapi'],
      [N, 'Gece yarısı. Ablanı arıyorsun. Pazartesi noter. Tuncay Bey öyle dedi. Ablan bunu sana söylemedi.'],
      [N, 'Ablan ikinci çalışta açıyor. Arkada televizyon yok, Hakan’ın sesi yok. Sessizlik. Ablan bir yerde yalnız.'],
      ['tulay', 'Biliyorum ne diyeceğini. Noter. Evet. Pazartesi saat onda. Söylemedim çünkü sen “dur” diyecektin. Durmak istemiyorum artık.'],
      [N, 'Ablanla kafede konuşmuştunuz. “Benim borcum yok, başka bir hesabım var” demişti. O hesap ne? Ablanın sesi bu gece o hesabın ağırlığında.', 'abla_sor'],
      [N, 'Ablana kafede sarılmıştın. Ablan “Hakan bilmesin” demişti. Bu gece Hakan gerçekten yok gibi. Telefonda sadece ablanın nefesi var.', 'abla_saril'],
      [N, 'Ablan Tuncay Bey’in nakit teklifine karşı çıktığını hatırlıyor. Sesinde bir mesafe: “Sen yine dur diyeceksin” diye başlıyor her cümle.', 'satis_itiraz'],
      [N, 'Ablana “sen karar ver” demiştin. Ablan bu gece sana bunun için teşekkür etmiyor. Tam tersi: “Sen karar ver dedin. Verdim.” Sesinde bir kırgınlık; seçmek zorunda bırakılmanın kırgınlığı.', 'satis_serbest'],
      ['tulay', 'Sen biliyor musun, bu satıştan bana ne kalacak? Ben de bilmiyorum. Hakan hesap yapıyor. Hep o yapıyor. Ben muhasebeciyim ve hesabı kocam yapıyor. Komik değil mi?'],
      [N, 'Ablanın yanında bir kâğıt hışırtısı. Bir şey yazıyor. Ablan telefonla konuşurken hep bir şey yazar. Bu gece ne yazıyor? Belki bir tablo. Belki bir istifa. Belki bir mektup.'],
      [N, 'Ablanın sesi bir yerde yankılanıyor. Banyo mu? Mutfak mı? Gece yarısı ablan bir odaya kapanmış, kapıyı kilitlemiş, kardeşiyle konuşuyor. Bunu en son lisedeyken yapardı.'],
      [N, 'Ablanın sesinde bir gülüş var, ama ağlamaya çok yakın bir gülüş. Elinde İpek’in tahtasının fotoğrafı var. Yetmiş sekiz. Kırmızı alan. Ablan bunları bilmiyor.']],
      ipucu: 'Ablanın pazartesiye kadar zamanı var. Bu gece ona ne verdiğin, noterde onun yanında mı karşısında mı duracağını belirler.',
      choices: [
        { t: 'Ona her şeyi anlat: yetmiş sekiz, kırmızı alan, yirmi üçüncü sayfa', to: 'd10', set: 'abla_hile_anlat', guven: { tulay: 1 }, adim: 'd4_yan.abla', toast: 'Ablan sustu. Sonra: “Bana tabloyu at.”' },
        { t: '“Abla, pazartesi noterde ben de olacağım. Ne olursa olsun.”', to: 'd10', set: 'abla_noter_dur', guven: { tulay: 1 }, adim: 'd4_yan.abla', toast: 'Ablan: “Gel. Ama karışma.”' },
        { t: '“Sat o zaman. Ben de kendi hesabımı yaparım.” Kapat', to: 'd10', set: 'abla_kapat', guven: { tulay: -1 }, toast: 'Hat kapandı. Sonra ablan geri aradı. Açmadın.' }] },

    d10: { tel: { ad: 'Nilüfer Apt. Kat Malikleri', tur: 'grup' }, set: 'ev', mood: 'gece', son: true, on: [], lines: [
      [N, 'Anlatıyorsun. Yetmiş sekiz. Kırmızı alan. Yirmi üçüncü sayfa. Ablan hiç sözünü kesmiyor. Sonunda tek bir şey diyor: “Tabloyu at.” Tabloyu atıyorsun. Ablan bir dakika sonra yazıyor: “Bu kırmızı alan benim de kırmızım.”', 'abla_hile_anlat'],
      [N, '“Ben de olacağım” diyorsun. Ablan “Gel” diyor. “Ama karışma.” Sonra uzun bir sessizlik. “Yani, karış. Biraz. Hakan’a karışma.”', 'abla_noter_dur'],
      [N, 'Kapatıyorsun. Ablan geri arıyor. Bir kez. Açmıyorsun. Telefon karanlıkta yanıp sönüyor, sonra sönüyor. Annenin takviminde: “Tülay’ı ara.”', 'abla_kapat'],
      [N, 'Gece biri on geçe. Ana grup titriyor. Nilüfer Apartmanı Kat Malikleri. Bu saatte grupta kim yazar?'],
      [N, 'Grup bilgisinde bir değişiklik: “Necati Abacı, Tuncay Tuncer’i ekledi.” Müteahhit gruba girmiş.'],
      [N, 'Tuncay Bey’in ilk mesajı uzun. Paragraf paragraf. Bir avukat yazmış gibi. Ya da bir pazarlamacı.'],
      [N, 'Tuncay Bey: “Değerli Nilüfer ailesi. Bugün bazı yanlış anlamalar oldu. Taslakta bir matbaa hatası tespit edildi, düzeltilecektir. Versiyon beş yarın herkesin mailinde.”'],
      [N, 'Tuncay Bey: “Ben bu binaya bir yabancı gibi gelmedim. Bu binada benim de bir ailem var. Oğlum Baran yedi numarada oturuyor, iki yıldır. Yani biz gerçekten aileyiz.”'],
      [N, 'Tuncay Bey’in mesajının altına bir de fotoğraf ekleniyor: baretli çocuk. Ofisteki o fotoğraf. Altında bir yazı: “Oğlum Baran, ilk şantiyesinde. 2002.”'],
      [N, 'Oğlum Baran. Yedi numara. Gece biri on geçe. Ama bu binada bu gece kimse uyumuyor; tikler hızla maviye dönüyor. Bir tek Hayriye Teyze’ninki gri. Teyze ya uyuyor ya da okumamayı seçiyor.'],
      [N, 'Baran grupta yok. Kiracılar grupta yok. Yani Baran, babasının onun adını dokuz kişiye duyurduğunu bilmiyor. Henüz. Ya da biliyor; Tuncay Bey ona da yazmıştır.'],
      [N, 'Ofisteki fotoğraf. Baretli çocuk. Yara bandı. Hepsi bir anda yerine oturuyor.', 'foto_yakin'],
      [N, 'Telefonundaki fotoğraf: baretli çocuk. Açıyorsun. O gözler. Hepsi bir anda yerine oturuyor.', 'foto_cek'],
      [N, 'Sabah ona “babacığın” demiştin. Ağzından kaçmıştı. Doğruymuş.', 'baran_kayit'],
      [N, 'İlk gece sokakta, çöp konteynerinin arkasında duymuştun: “Annen olsa bu inadını görmek istemezdi.” Bir müteahhit, bir kiracıya. Bir baba, bir oğula.', 'dinle_gizli'],
      [N, 'Gülşen: “NE????” Doğan Bey: “KİM BARAN ARKADAŞLAR.” Haldun: “Ulan.” Hayriye Teyze sesli mesaj atmıyor. Hayriye Teyze hiçbir şey atmıyor.'],
      [N, 'Tavandan ses. Baran evde değil, işte olmalı. Ama tavandan ses geliyor. Biri çatı katında hızlı hızlı yürüyor. Bir aşağı, bir yukarı.'],
      [N, 'Sonra çatı katının kapısı. Sonra merdiven. Ayak sesleri iniyor. Hızlı. Senin kapının önünden geçiyor. Durmuyor. Aşağı iniyor. Sokak kapısı çarpıyor.'],
      [N, 'Öğleden sonra yazmıştı: “Zil uzun çalarsa benim.” Zil hiç çalmadı.', 'g4_baran_bekle'],
      [N, 'Öğleden sonra “boş ver” yazmıştı. Boş vermemiş. Sadece söylememiş.', 'g4_baran_kapali']],
      gelecek: 'Baran gece yarısı binadan çıktı ve geri dönmedi. Sabah kapı kolunda poğaça yok. Ama Hayriye Teyze’nin kapısı ilk kez, tamamen kapalı.' }
  }
};
