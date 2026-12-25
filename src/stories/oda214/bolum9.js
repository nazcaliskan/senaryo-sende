import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 9: "Üçü On Yedi Geçe"
// Perşembe. Sabah Moda Kahve'de Su yarım itiraf eder: fırın kapısındaki fotoğrafı o çekip hesaba yolladı (Ekin ihbarını
// söylemez). Öğleden sonra çimlerde Ilgaz ve Sarp'la plan. Akşam 214'te deliller. Gece Nurten Abla kapıyı aralık bırakır.
// 02:50 D Blok'un mutfağında Barış ve pilav: suçlama (deliller varsa Barış hemen çöker; yoksa yanlış kişi suçlanır ya da Barış
// inkâr eder, 03:17'de telefonu elinde titrer). Barış'ın itirafı ve "son gönderi" taslağı: hesapla ne yapılacağı (10. bölüm
// sonları okur). Şafakta çimler: anonim_1903 Barış'a yazar: "Son gönderide adımı yazma. Ben kendim söyleyeceğim. Yarın. Dekanlığın önünde."
//
// Mekânlar: kafe (Moda Kahve), bahce (kampüs çimleri; gece/şafak), oda (214), apartman (C Blok danışma; D Blok'un ortak mutfağı).
// Önceki bölümlerden okunan bayraklar: su_teselli, arsiv_gor, su_sor, moda_girdi, moda_foto, sarp_ilgaz, dm_sarp, fisilti_cevap,
//   dm_sakla, baris_affet, baris_hesap, baris_notr, ekin_kal, nurten_tesekkur, nurten_kizgin, nurten_sir, foto_incele, herkez_buldu,
//   baris_durak, kavga_ilgaz.
// Delil koşulları: delil_sari_kilif, delil_herkez, delil_saat_317.
// Bu bölümün bayrakları:
//   su_affet9 / su_soguk / su_baska                Moda Kahve'de Su
//   plan_tuzak / plan_kanit / plan_nobet           çimlerde plan
//   baris_ara9 / fisilti_yaz9 / bekle9             akşam 214'te
//   kapi_aralik / yangin_merdiveni / nurten_anlat  gece danışmada
//   suc_baris / suc_ilgaz / suc_sarp               mutfakta suçlama (suc_baris: deliller varsa i5k, yoksa i5z)
//   baris_otur / baris_sikistir / baris_telefon    Barış'ın çöküşünden sonra
//   hesap_sil / itiraf_gonderi / sifre_aldi        "son gönderi" ne olacak (10. bölüm sonları okur)
//   sabah_ilgaz / sabah_sarp / sabah_yalniz        şafakta kimin yanında

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g9soguk (gece üç, mutfak, iki gölge; kimin olduğu söylenmez); görev o9_gece, yan o9_yan.
//   i0 bölündü (i0b: Su anlatıyor). g9sira (sıra): Su tezgâhı sana bırakıyor, barista usulüyle bir kahve -> g9_kahve_iyi / g9_kahve_aci (i0b'de anılır)
//   i1 bölündü (i1c: üç yol). g9ara (ara): rüzgâr Gülay Hoca'nın kâğıtlarını çimlere dağıtıyor -> g9_gulay_yardim / g9_gulay_kacti (i2'de anılır)
//   i2 süreli karar (varsayılan bekle9). i7 bölündü (i7b: sabah kararı). g9kanit (kanıt): "Bir şey bitince insan ne yapar?" -> g9_bitis_baslar / g9_bitis_bos (i8'de anılır)
//   Geri çağrı: g5_anne_dogru (i2). Mutfaktaki suçlama düğümüne ve delillere dokunulmadı; oyunların içeriği tarafsız.
export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  onceki: [
    ['Haydar Bey hastanede. Ekin babasının yanına geldi.'],
    ['Su’nun arşivinde bir hikâye: Moda, 05:02, bir fırın vitrini.', 'delil_su_firin'],
    ['Fısıltı sana asıl ihbarı yolladı: “herkes” S’yle yazılmıştı.', 'delil_dm_dil'],
    ['Fısıltı’dan DM: “Perşembe gecesi 03:17’de son gönderimi atacağım.”']],
  gorevler: [
    { id: 'o9_gece', ad: 'Üçü on yedi geçe', alt: 'Bu gece bir hesap kapanacak ya da her şeyi söyleyecek. Arada bir gün var.',
      adimlar: [{ id: 'kahve', ad: 'Su’nun tezgâhında bir kahve yap' }, { id: 'kagit', ad: 'Gülay Hoca’nın kâğıtlarını topla' }, { id: 'plan', ad: 'Ilgaz ve Sarp’la bir plan seç' }, { id: 'mutfak', ad: 'Mutfakta bir isim söyle' }], gerek: 3,
      odul: { set: 'o9_gece', not: 'Mavi defterin son sayfasında üstü çizili bir saat: 03:17.' } },
    { id: 'o9_yan', ad: 'Bir şey bitince', yan: true, alt: 'Sabah olacak. Kimin yanında olacağını bilmiyorsun.',
      adimlar: [{ id: 'bitis', ad: 'Ilgaz’ın sorusuna bir cevap göster' }, { id: 'sabah', ad: 'Sabahı birine ayır' }],
      odul: { not: 'Pervazda iki kaktüs, biri büyük biri küçük. İkisi de güneşte.' } }],
  nodes: {
    g9soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece üç. Bir yurt mutfağında bir tencerenin kapağı titriyor.'],
      [N, 'Tezgâhta bir telefon, ekranında bir taslak. Saat 02:54.'],
      [N, 'Kapının iki yanında iki gölge. İçeri kim girecek?']],
      next: 'i00' },

    i00: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'oda', mood: 'gece', bolum: 'Bölüm 9 · Üçü On Yedi Geçe', on: [], next: 'i0', lines: [
      [N, 'Perşembe, sabah 05:20. Salı sabahından beri telefonunda aynı mesaj duruyor: son gönderi, bu gece 03:17. Herkezin sırrı.'],
      [N, 'Üç gündür doğru dürüst uyumadın. Ekin hastaneyle Kuzguncuk arasında gidip geliyor, dilekçesi senin çantanda. Gece tavandan bir fosforlu yıldız düşmüş, masanın üstüne koydun.'],
      [N, 'Su’nun pazartesi gecesinden kalma yarım mesajının altında yeni bir mesaj var, 05:02’de atılmış: “Moda Kahve. Altı buçukta. Tezgâhın arkasındayım. Gelir misin? Lütfen.” Bir de harita iğnesi.'],
      [N, '05:02. Su’nun sabah rutini, arşivdeki hikâyenin saati. Bunu otobüste, önlüğü çantasında, işe giderken yazmış olmalı.'],
      [N, 'Ilgaz 04:40’ta: “Uyuyamadım. Barış yatağında, uyuyor gibi yapıyor. Birinci madde, di mi? Ben de uyuyor gibi yaptım.” Sarp 04:55’te: “Kitabın dördüncü bölümündeyim. Bütün gece. Yetmiş. Belki.”'],
      [N, 'Profesör’ün toprağı kuru. Bir bardak su. Dibinde minicik yeşil bir şey: yavru! Profesör kimseye söylemeden anne olmuş. O da sır saklıyormuş yani.'],
      [N, 'Ekin’e Profesör anne oldu diye yazmak istiyorsun ama yazmıyorsun, yalnızca fotoğrafını çekiyorsun. Sonra. Önce Moda.'],
      [N, 'Merdivenden iniyorsun. Gece görevlisi uyuyor, Nurten Abla bu gece nöbette olacak. Turnike bip diyor, ekrana senin adın düşüyor: 05:38. Bir zamanlar orada 04:12 yazıyordu.']] },

    i0: { set: 'kafe', mood: 'safak', on: ['su'], lines: [
      [N, 'Perşembe, 06:40, Moda Kahve. Kepenk yukarıda, cam buğulu, içerisi sıcak. Bir masada simitli iki inşaatçı, öbüründe laptopuna uyuklayan bir kadın.'],
      [N, 'Su başka bir yerde, lütfen demişti ve bu kafenin adresini göndermişti. Seni kendi saklandığı yere çağırdı.'],
      [N, 'Tezgâhın arkasında önlüklü, topuzlu, elinde süt potuyla Su duruyor. Seni görünce potu bırakmıyor. Makinenin buharı yüzünü bir an kapatıyor ve buhar dağıldığında yüzü bembeyaz.'],
      [N, 'Bu kafeye bir şafak vakti girmiştin ve Su sana sade bir kahve yapıp kimseye, lütfen demişti. Bugün aynı fincanı ellerinin aynı titremesiyle hazırlıyor.', 'moda_girdi'],
      [N, 'Bu kafenin camından bir fotoğraf çekmiştin ve Su o sabah başını çevirmişti. Bugün seni camın değil, tezgâhın arkasından bekliyor. Kaçacak bir yeri yok.', 'moda_foto'],
      [N, 'Bekleme salonunda Su’nun omzuna elini koymuştun ve o gün telefonunu sana vermemişti. Bugün sana bir şey vermeye hazır gibi duruyor.', 'su_teselli'],
      [N, 'Su’nun arşivindeki hikâyeyi, Sabah Fırını’nın vitrininin ardındaki önlüklü Ekin’i görmüştün. Su bunu biliyor. Senin bildiğini biliyor.', 'arsiv_gor'],
      [N, 'Panoda müşteri notları: “En güzel kahve.” “Barista kız çok tatlı.” “Pazartesileri sizin sayenizde çekiyoruz.” Hiçbiri Su’nun altı bin takipçisinden değil. Hepsi gerçek.'],
      ['su', 'Bugün sen yap. Ben söyleyeyim. Bir kere de tezgâhın öbür tarafından bak.']],
      next: 'g9sira' },

    i0b: { set: 'kafe', mood: 'safak', on: ['su'], lines: [
      [N, 'Su fincanı uzatıyor, tezgâhın kapağını kaldırıp çıkıyor ve patronuna bir şey söylüyor. Kadın başını sallıyor. Su önlüğünü çıkarmadan karşına oturuyor, göğsündeki isim kartında “Su, Barista” yazıyor.'],
      ['su', 'Her sabah beşte buradayım. Esenyurt’tan. Teyzem hasta değil, sadece yaşlı. Annem babam Almanya’da, ayrı ayrı. İkisi de bana para yolladığını sanıyor. İkisi de ötekinin yolladığını sanıyor. Hiçbiri yollamıyor.'],
      [N, 'Bunu güler gibi söylüyor, sonra gülmüyor.'],
      [N, 'Su’nun tırnakları kısa, ojesiz. Avuçları sütten kızarmış. Parmağında buhar çubuğunun bıraktığı eski bir yanık. Her baristanın bir yanığı vardır.'],
      [N, 'Kendi yaptığın kahve iyi olmuş. Su bir yudum alıp başını sallıyor: “Benden iyi. Kimseye söyleme.”', 'g9_kahve_iyi'],
      [N, 'Kendi yaptığın kahve acı. Su bir şey demiyor, şeker kâsesini sana doğru itiyor.', 'g9_kahve_aci'],
      [N, 'Laptoplu kadın kasaya gidince Su refleksle kalkacak gibi oluyor, ama patronunun ona baktığını görüp oturuyor. Patron kendisi kasaya geçip uzaktan “Otur kızım” diyor.'],
      ['su', 'Hikâyelerim yalan. Nişantaşı. Brunch. Bodrum. Hepsi başkalarının fotoğrafları ya da öğle arasında yirmi dakikada yürüdüğüm sokaklar. Altı bin takipçim var. Bir tanesi bile beni bu önlükle görmedi.'],
      [N, 'Fincanını iki eliyle tutuyor. Pembe kılıflı telefonu masada, ekranı aşağı bakıyor.'],
      ['su', 'Bir şey itiraf etmem lazım. Moda’daki fırının kapısında senin fotoğrafını ben çektim. Buradan. Kafenin camından. Sabah yedide. Sonra... Fısıltı’ya yolladım. Anonim bir hesaptan. Bunu ben yaptım.'],
      [N, 'Bir an hiçbir şey olmuyor. Makinenin buharı, işçilerin kahkahası, laptoplu kadının klavyesi.'],
      [N, 'Fotoğrafın köşesindeki pembe bulanıklık, kılıfın kenarı. Bir hafta önce bunu düşünmüştün. Şimdi sahibi karşında, önlüğüyle oturuyor.'],
      ['su', 'Korktum. Seni gördüm, fırının önünde. Ekin’i biliyordum, sen de öğrenmişsin demek dedim. Benim de buraya geldiğimi öğrenirsin dedim. Önce ben vurayım dedim. Aptalca. Biliyorum.'],
      [N, 'Ama başka bir şey söylemiyor. “Ekin’i biliyordum” deyip orada duruyor. Ekin’i nasıl bildiğini, o bilgiyle ne yaptığını söylemiyor, gözleri fincanda. Bir cümle eksik, belki on cümle.'],
      [N, 'İşçilerden biri “Abla, bir çay daha” diyor ve patron getiriyor. Su’nun gözü masada, fincanda, pembe kılıfta. Kılıfın üstündeki yıldız çıkartmasını kaldırıp bastırıyor.'],
      [N, 'Camın dışında Moda’nın sokağı aydınlanıyor. İki sokak yukarıda Sabah Fırını’nın bacası tütüyor. Buradan görünmüyor ama Su’nun gözleri o tarafa kayıyor, her sabah olduğu gibi.'],
      [N, 'Su başını kaldırıp bekliyor. Ne yapacaksın?']],
      ipucu: 'Su bir şeyi itiraf etti, bir şeyi saklıyor. Onu affetmek, ondan uzaklaşmak ya da devamını sormak. Yarın Su’nun nerede duracağını değiştirir.',
      choices: [
        { t: '“Teşekkür ederim. Söylediğin için. Bu kolay değildi.”', to: 'i1', set: 'su_affet9', guven: { su: +1 } },
        { t: 'Fincanı bırak, kalk: “Bir hafta boyunca herkes fırın kapısındaki beni konuştu.”', to: 'i1', set: 'su_soguk', guven: { su: -1 } },
        { t: '“Başka ne yolladın Su? Fısıltı’ya başka ne yolladın?”', to: 'i1', set: 'su_baska' }] },

    // Mini oyun (sıra): Su'nun tezgâhında barista usulüyle bir kahve.
    g9sira: { set: 'kafe', mood: 'safak', on: ['su'], lines: [
      [N, 'Su tezgâhın kapağını kaldırıp seni içeri alıyor. Önlüğünü çıkarıp sana veriyor. Patronu bakıyor, bir şey demiyor.'],
      ['su', 'Kurallar basit. Ama sırası şaşmaz. Ben her sabah beşte bunu yapıyorum. Gözüm kapalı.']],
      ipucu: 'Su der ki: dünden kalan telve atılır. Öğüt, bastır. İlk shot makineyi ısıtır, içilmez. Süt soğuk potla köpürür. Fincan ısınmış olmalı. En son “Günaydın.”',
      oyun: { tur: 'sira', soru: 'Su’nun usulüyle bir kahve yap.', hata: 2,
        kartlar: ['Dünden kalan telveyi at', 'Kahveyi öğüt, bastır', 'İlk shotu dök, içme', 'Sütü soğuk potla köpürt', 'Isınmış fincana dök', '“Günaydın” de'],
        sonucMetni: { dogru: 'Altı adım, bir fincan. Su köpüğün ortasına parmağıyla küçük bir kalp çiziyor. Kalp yamuk.', yanlis: 'İlk shotu içtin. Su yüzünü buruşturuyor: “O makinenin ısınma suyuydu.”' } },
      choices: [
        { t: 'Kahve usulüyle yapıldı.', to: 'g9sira_iyi', sonuc: 'dogru', set: 'g9_kahve_iyi', adim: 'o9_gece.kahve' },
        { t: 'Kahve biraz acı oldu.', to: 'g9sira_kotu', set: 'g9_kahve_aci' }] },

    g9sira_iyi: { set: 'kafe', mood: 'safak', on: ['su'], lines: [
      ['su', 'Bak. Kimse fark etmedi. İnşaatçılar bile. Barista olmak böyle bir şey. Görünmezsin.'],
      [N, 'Su bunu söylerken gülüyor, sonra gülmesi bir yerde takılıyor. Önlüğü senden geri alıyor.']],
      next: 'i0b' },

    g9sira_kotu: { set: 'kafe', mood: 'safak', on: ['su'], lines: [
      ['su', 'Olsun. İlk sabahım da böyleydi. Patron üç fincan döktü, dördüncüyü içti.'],
      [N, 'Su önlüğü senden geri alıp tezgâhın arkasına dönüyor. Fincanı kendisi baştan yapıyor.']],
      next: 'i0b' },

    i1: { set: 'bahce', on: ['ilgaz', 'sarp'], lines: [
      [N, 'Su’nun gözleri doluyor, ağlamıyor. “Kolay değildi. Ama kolayını zaten yapmıştım: fotoğrafı yollamak. O çok kolaydı.” Patronu çağırınca seni kapıya kadar geçiriyor: “Yarın bir şey daha söyleyeceğim. Bugün bu kadarını taşıyabildim.”', 'su_affet9'],
      [N, 'Su başını eğiyor: “Biliyorum. Biliyorum.” Çıkarken arkandan bir şey diyor, buhar yüzünden duyamıyorsun. Dönüp bakmıyorsun. Camın ardında potu alıyor, eli titriyor, süt taşıyor.', 'su_soguk'],
      [N, 'Su’nun yüzü donuyor. “Başka” diyor, kelimeyi ağzında çeviriyor. “Yarın söyleyeceğim. Söz. Bugün söylersem bu önlüğü bir daha giyemem. Bugün son günüm, biliyor musun? İstifa ettim. Yarın her şeyi.”', 'su_baska'],
      [N, 'Öğleden sonra kampüsün büyük çiminde kasımın son güneşi var. Grubun ağacının altına Ilgaz bir battaniye sermiş. Üstünde Ilgaz’ın laptopu, Sarp’ın istatistik kitabı ve bir termos duruyor.'],
      [N, 'Ilgaz ve Sarp aynı battaniyenin iki ucunda, arada bir metre. Seni görünce ikisi aynı anda kalkacak olup aynı anda oturuyor, sonra birbirine bakıp gülüyor. Senkronize yüzmeden madalya alırlar.'],
      [N, 'Kütüphanede Sarp’a Ilgaz’ı çağırmayı önermiştin. Bugün bu battaniye o önerinin sonucu.', 'sarp_ilgaz'],
      [N, 'Kütüphanede Sarp’a bana yardım et demiştin. Sarp yardım etmeye gelmiş, yanında hiç beklemediğin biriyle.', 'dm_sarp'],
      [N, 'Sarp’ın kitabı dördüncü bölümde açık. Kenarlarda Sarp’ın mavisi, Ekin’in üç rengi, bir de yeni bir kurşun kalem: Ilgaz “Bu formül yanlış yazılmış” diye not düşmüş. Sarp itiraz etmemiş.'],
      [N, 'Ilgaz bunu görünce omuz silkiyor. “Bilgisayarcıyım. Hata ayıklarım.” Sarp gülüyor: “Benim hayatımda da birkaç hata var. Bakar mısın?” Ilgaz cevap vermiyor ama gülümsüyor.'],
      ['sarp', 'Durum şu. Hesabın sahibi bu gece 03:17’de son gönderiyi atacak. Herkesin sırrı. Benimki zaten çıktı. Ilgaz’ınki çıktı. Ama listede başka şeyler de olabilir. Ekin’in babası daha hastaneden çıkmadı.'],
      ['ilgaz', 'Ve biz hepimiz biliyoruz kim olduğunu. Kimse söylemiyor. Ben de söylemiyorum. Oda arkadaşım. Sekiz aydır aynı odada uyuyoruz. Sekiz yıllık kutunun yanında.'],
      [N, 'Ilgaz’ın sesi düz, ama elleri laptopun kapağını kaldırıp bastırıyor, kaldırıp bastırıyor.'],
      [N, 'Kantinde Ilgaz’ın yanında durmuştun ve Ilgaz bunu hatırlıyor. Bugün sana çok yakın oturuyor.', 'kavga_ilgaz'],
      [N, 'Barış nohutlu pilavla döndüğünde tencerenin kapağını sen açmıştın. Ilgaz bunu da hatırlıyor. Bir şey diyecek gibi bakıyor, ama demiyor.', 'baris_affet'],
      ['sarp', 'Üç yol var. Bir: tuzak. Üç kişiye üç ayrı sahte sır söyleriz, hangisi yayınlanırsa o. İki: elimizdeki her şeyi önüne koyarız. Kanıt. Üç: bu gece 03:17’den önce mutfağa gideriz. Gece üçte orada pilav yapan birini buluruz. Elinde telefonla.'],
      [N, 'Sarp üç parmağını bir radyo programının sunucusu gibi kaldırıyor, ama sesi radyo sesi değil. Yorgun ve net.'],
      ['ilgaz', 'Tuzak çirkin. Onun yaptığı şeyi ona yapmak. Kanıt soğuk. Ama doğru. Mutfak... Mutfak benim kapımın önünde. Bilmiyorum.'],
      [N, 'Gülay Hoca kolunda kâğıtlarla geçiyor. Battaniyeye, size bakıp başıyla selam verip yürüyor. Bir şey anlıyor, hiçbir şey sormuyor.'],
      [N, 'Tam o sırada rüzgâr çıkıyor. Gülay Hoca’nın kolundaki kâğıtlardan üçü havalanıp çimlere dağılıyor.']],
      next: 'g9ara' },

    i1c: { set: 'bahce', on: ['ilgaz', 'sarp'], lines: [
      ['sarp', 'Bu arada. Su bana dün gece yazdı. “Özür dilerim” dedi. Ne için diye sordum. Cevap vermedi. Sadece “Yarın” dedi. Herkes yarın diyor bu hafta.'],
      [N, 'Termostan üç bardak çay dolduruluyor ve Ilgaz birine bir şeker atıyor, seninkine. Sarp bunu görüyor ama bir şey demiyor. İkisi de sana bakıyor. Ne yapacaksın?']],
      ipucu: 'Üç yol, üç ayrı yüzleşme. Hangisini seçtiğin, Barış’ın bu gece kime ne söyleyeceğini değiştirir.',
      choices: [
        { t: '“Tuzak. Üç sahte sır. Kim olduğunu kendi eliyle göstersin.”', to: 'i2', set: 'plan_tuzak', guven: { ilgaz: -1 }, adim: 'o9_gece.plan' },
        { t: '“Kanıt. Her şeyi bir araya koyalım. Yüzüne bakarak söyleyelim.”', to: 'i2', set: 'plan_kanit', guven: { sarp: +1 }, adim: 'o9_gece.plan' },
        { t: '“Mutfak. Gece üçte. Ama ben gireceğim içeri. Siz kapıda bekleyin.”', to: 'i2', set: 'plan_nobet', guven: { ilgaz: +1 }, adim: 'o9_gece.plan' }] },

    // Mini oyun (ara): rüzgâr Gülay Hoca'nın kâğıtlarını çimlere dağıtıyor.
    g9ara: { set: 'bahce', lines: [
      [N, 'Gülay Hoca durup bakıyor. Koşacak yaşta değil, koşacak gibi de değil. Sana bakıyor.'],
      [N, 'Sarp kitabını kapatmıyor, Ilgaz laptopunu. İş sana düşüyor.']],
      ipucu: 'Rüzgâr kâğıdı önce tarhın içine, sonra saksının dibine, en son yolun ortasına bırakır.',
      oyun: { tur: 'ara', soru: 'Gülay Hoca’nın üç kâğıdını bul.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'sol_tarh', ad: 'Çiçek tarhı', t: 'Tarhın içinde bir vize kâğıdı. Kenarına biri küçük bir çan eğrisi çizmiş, en ucunda bir adam.' },
          { yer: 'sag_saksi', ad: 'Sağdaki saksı', t: 'Saksının dibinde yoklama listesi. Kırk iki isim, yanlarında tikler.' },
          { yer: 'yol', ad: 'Çakıllı yol', t: 'Yolun ortasında Gülay Hoca’nın kendi notu: “Çarşamba: kedi maması. Perşembe: sabır.”' },
          { yer: 'kapi', ad: 'Kapı', bos: true, t: 'Fakültenin kapısı. Kâğıt yok, ama bir öğrenci kapıdan bakıp “Vize mi uçtu?” diye seviniyor.' },
          { yer: 'sacak', ad: 'Saçak', bos: true, t: 'Saçakta bir güvercin. Kâğıt taşımıyor, zaten okumaz.' },
          { yer: 'sag_tarh', ad: 'Sağdaki tarh', bos: true, t: 'Tarhta yalnızca kasımın son menekşeleri.' }],
        sonucMetni: { tamam: 'Vize, yoklama, not. Gülay Hoca kâğıtları alıp üstündeki çimi siliyor.', eksik: 'Bir kâğıt çimlerin arasında kayboldu. Bir öğrenci bu sabah kurtuldu.' } },
      choices: [
        { t: 'Gülay Hoca’nın kâğıtları toplandı.', to: 'g9ara_iyi', sonuc: 'tamam', set: 'g9_gulay_yardim', adim: 'o9_gece.kagit' },
        { t: 'Bir kâğıt kayboldu.', to: 'g9ara_kotu', set: 'g9_gulay_kacti' }] },

    g9ara_iyi: { set: 'bahce', on: ['gulay'], lines: [
      ['gulay', 'Teşekkür ederim. Ekonomide buna piyasa düzeltmesi derler.'],
      [N, 'Kimse gülmüyor, Gülay Hoca gülüyor. Birkaç adım sonra dönüp “Cuma onda dekanlıkta” diyor. Biliyor.']],
      next: 'i1c' },

    g9ara_kotu: { set: 'bahce', on: ['gulay'], lines: [
      ['gulay', 'Bırak. Bir öğrenci bu sabah kurtuldu. Kim olduğunu bilmeyecek.'],
      [N, 'Sarp gülmemek için kitabına eğiliyor. Gülay Hoca yürüyüp gidiyor, kâğıtları göğsünde.']],
      next: 'i1c' },

    i2: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Tuzağı kuruyorsunuz: Ilgaz Barış’a bir şey, Sarp radyo grubuna başka bir şey, sen gruba üçüncü bir şey söyleyeceksiniz. Üç yalan, üç kapı. Ilgaz’ın elleri titriyor. “Biz de bunu yapıyoruz yani.”', 'plan_tuzak'],
      [N, 'Ilgaz laptopunda “Kanıt” adlı bir klasör açıyor, Sarp kitabının arasından üstünde 03:17 yazan peçeteyi çıkarıyor, sen telefonunu açıyorsun. Üç ayrı defter, tek bir masa.', 'plan_kanit'],
      [N, 'Ilgaz tarif ediyor: D Blok, zemin kat, koridorun sonu, sol, mutfak. “Gece üçte ışığı yanar. Hep.” Sarp “Kapıda olacağım” diyor, Ilgaz “Ben de.” Bakışıyorlar. “Biz” diyor Sarp. “Biz kapıda olacağız.”', 'plan_nobet'],
      [N, 'Akşam 214’te masa lambasının altında Ekin’in lastikli mavi defteri ve yanında senin telefonun duruyor. Ekranda 03:17 klasörü ve kendi topladıklarının listesi açık. Ekin’in değil, senin defterin.'],
      [N, 'Aynanın kenarındaki sarı not, “Profesör’ü sula. Kimseye söyleme”, ve dilekçenin üstündeki sarı not, “Cuma 10:00”. İki not, iki hafta.'],
      [N, 'Cebinde çimlerden bir yaprak var. Gülay Hoca’nın kâğıtlarını toplarken girmiş. Cuma onda onu da göreceksin.', 'g9_gulay_yardim'],
      [N, 'Gülay Hoca’nın kaybolan kâğıdı aklına geliyor. Cuma onda dekanlıkta göz göze geleceksiniz.', 'g9_gulay_kacti'],
      [N, 'Kantindeki kâğıtların fotoğrafları ekranda: on dokuz gönderi, on dokuz herkez. Yanında grubun ekran görüntüsü, “Annem herkezi takip ediyor.”', 'delil_herkez'],
      [N, 'Kronometrenin ekran görüntüsü de duruyor: 03:17:21, yenile, gönderi, düzenlendi. Zamanlanmamış, elle atılmış. Uyanık bir el.', 'delil_saat_317'],
      [N, 'Kulübün aynasındaki yansımayı büyüttüğün kare: köşesi kırık, okul otobüsü sarısı bir kılıf.', 'delil_sari_kilif'],
      [N, 'Kimseye göstermediğin ekran görüntüsü adsız bir klasörde duruyor: anonim_1903, gerçekten çok kritik ve tek bir harf, S.', 'dm_sakla'],
      [N, 'Fısıltı’ya kim olduğunu bildiğini yazmıştın, hesap da biliyorsun, biliyorum ki biliyorsun demişti. O konuşma ekranının en üstünde.', 'fisilti_cevap'],
      [N, 'Masada fırın fişi, “Aferin çocuğum. R.”, Ekin’in notu, dilekçe. Bu Ekin’in hikâyesi. Fısıltı’nınki ayrı bir yığın, masanın öbür ucunda.'],
      [N, 'Elindekilere bakıyorsun. Bazıları bir şeyi gösteriyor, bazıları yalnızca işaret ediyor, bazılarını da hiç toplamadın. Yarın bir isim söyleyeceksin, ya da bu gece.'],
      [N, 'Grupta Barış’ın iki gün önceki son mesajı, başında kimse olmayan bir tencere pilav, hâlâ duruyor. Altında “Çevrimiçi” yazıyor. Saat 21:40 ve Barış şu anda uyanık.'],
      [N, 'Akşam Ekin yazmış: “Babam yarın taburcu. Dekanlığa birlikte gideceğiz. Gülay Hoca gelin dedi. Profesör’ü sula. Ve dikkat et. Bu gece bir şey olacak, hissediyorum.”'],
      [N, 'Ekin’e ocakta bu odaya dönmesini söylemiştin, o da söz vermem ama denerim demişti. Masada yeni etiketli 214 anahtarı duruyor.', 'ekin_kal'],
      [N, 'Masanın köşesine bir kâğıt koyup Ekin’in fırındaki duvar listesi gibi bir liste yapıyorsun: Kim yazdı? Kim paylaştı? Kim biliyordu? İlk ikisinin cevabı farklı kişiler, üçüncünün cevabı herkes.'],
      [N, 'Kuzenin attığı fırın fotoğrafından beri annen her şeyi senden duymak istiyor. Bu gece de seni arıyor.', 'g5_anne_dogru'],
      [N, 'Saat onda annen arıyor, açıyorsun. “Bir şey olacak, di mi?” Nereden bildin? “Sesin. Sınavdan önceki gece de böyleydi. Ilgaz’ın annesi diyor Ilgaz da böyleymiş. Aynı sınava mı giriyorsunuz?” Bir bakıma. Annen gülüyor: “Yemek ye.” Annelerin tek reçetesi.'],
      [N, 'Barış hâlâ çevrimiçi ve bir şey yazıyor. “yazıyor” beliriyor, kayboluyor. Kime, ne yazıyor? Ne yapacaksın?']],
      sure: 10,
      ipucu: 'Barış şu anda uyanık. Ona ulaşmak, hesaba ulaşmak ya da gece üçü beklemek. Mutfakta seni nasıl bir Barış’ın bekleyeceğini belirler.',
      choices: [
        { t: 'Barış’ı ara. Doğrudan. “Konuşalım. Bu gece. Sadece ikimiz.”', to: 'i2b', set: 'baris_ara9', guven: { baris: +1 } },
        { t: 'Fısıltı Kutusu’na yaz: “Son gönderiyi atma. Gelip seni bulacağım.”', to: 'i2b', set: 'fisilti_yaz9' },
        { t: 'Hiçbir şey yapma. Telefonu ters çevir. Gece üçü bekle.', to: 'i2b', set: 'bekle9', varsayilan: true }] },

    i2b: { set: 'oda', mood: 'gece', on: [], next: 'i3', lines: [
      [N, 'Barış açmıyor. Bir kez çalıp reddediliyor ve hemen bir mesaj geliyor: “Biliyorum ne konuşacağımızı. Gece üçte. Mutfak. Sen gel. Sadece sen. Lütfen.”', 'baris_ara9'],
      [N, 'Mesaj gidiyor ve hemen görülüyor. Cevap: “Gel. Biliyorsun nerede olduğumu. Gece üçte. Hep oradayım.” Ardından: “Son gönderiyi atmak istemiyorum. Ama atacağım. Beni durdurmazsan.”', 'fisilti_yaz9'],
      [N, 'Telefonu ters çeviriyorsun ve odada yalnızca masa lambası kalıyor. Saat on bir, gece yarısı, bir. Profesör pervazda. Barış’ın hâlâ çevrimiçi olduğunu ekranın arkasından bile hissediyorsun.', 'bekle9'],
      [N, 'Saat 01:10’da telefonun titriyor. Ekin, sesli arama. Açınca arkada bir hastane koridorunun uğultusu, uzaktan bir monitör sesi geliyor ve Ekin fısıldıyor.'],
      [N, 'Ekin telefonda: “Uyumadığını biliyordum. Babam uyuyor. Ben koridordayım. Bir makineden çay aldım. Berbat. Fırının çayını özledim. Remzi Usta’nın çayını. Usta bugün geldi, biliyor musun? Babama bir tepsi simit getirdi. Hemşireler yedi.”'],
      [N, 'Ekin’in sesi iki hafta önceki sesi değil. Daha yorgun ama daha hafif, bir yükü bir yere bırakmış birinin sesi.'],
      [N, 'Ekin telefonda: “Babam bugün bana sordu. “Fırında ne yapıyordun?” Ben de anlattım. Hamur. Gece üç. Usta’nın radyosu. Babam dinledi. Sonra dedi ki, “Ben de gençken bir fırında çalıştım. Askerden önce. Annene söyleme, utanırdım.” Bilmiyordum. Hiç bilmiyordum.”'],
      [N, 'Telefonun öbür ucunda Ekin sessizce, bir hastane koridorunda gülünür gibi gülüyor.'],
      [N, 'Ekin telefonda: “Bir de sana bir şey söyleyeceğim. Bu gece bir şey olacak, biliyorum. Fısıltı. Sen bir şey yapacaksın. Yüzünden okuyorum, telefonda bile. Bir şey diyeceğim: kimseyi kırma. Kırılan birini kırma. Ben bir hafta kırılmış biri olarak bir fırında uyudum. Herkes bir yerde kırık.”'],
      [N, 'Pervazda Profesör ve odada telefonun hoparlöründen Ekin’in sesi. İlk gece Ekin seni annenle konuşurken dinlemişti. Şimdi sen onu dinliyorsun.'],
      [N, 'Ekin telefonda: “Profesör’ü sula. Ve uyuma. Biliyorum uyumayacaksın. O yüzden uyuma. Ama sabah dekanlığa gel. Babam seni görmek istiyor. “İki yüz on dört nerede?” diyor. Sana bir isim koydu. Oda numarası.”'],
      [N, 'Ekin kapatmadan önce bir süre susuyor. Hattın öbür ucunda bir monitör ötüyor, bir hemşirenin ayak sesleri geçiyor. Sonra Ekin “İyi geceler” diyor, iki haftadır ilk kez, ve kapanıyor.'],
      [N, 'Telefonu masaya koyuyorsun. Saat 01:22, bir buçuk saat var. Profesör’e bir bardak su, fazla değil, kaktüsün gölgesi masada. Montunu giyiyorsun.']] },

    i3: { set: 'apartman', mood: 'gece', on: ['nurten'], lines: [
      [N, 'Saat 02:30’da C Blok’un girişinde danışmanın ışığı yanıyor. Bu gece nöbet Nurten Abla’da, kendisi istemiş. Takvimde bugünün kutusuna kırmızı kalemle bir yuvarlak çizilmiş.'],
      [N, 'Nurten Abla bulmacasının başında. Neredeyse hepsi dolu, yalnızca bir kutu boş kalmış. Altı harf, gizli olan, saklanan, ilk harfi M. Kalemi o kutunun üstünde bekliyor.'],
      [N, 'Seni görünce kalemi bırakıyor, hiçbir şey sormadan gözlüğünün üstünden bakıyor ve camı açıyor.'],
      ['nurten', 'Kapı on ikide kapanır. Biliyorsun. Saat iki buçuk. Biliyorsun. Bir yere gidiyorsun. Biliyorum.'],
      [N, 'Ona teşekkür edip Ekin’i sen kurtardın demiştin, o da ben bir anahtar verdim demişti. Bu gece masasının üstünde bir sürü anahtarlı bir anahtarlık duruyor.', 'nurten_tesekkur'],
      [N, 'Ona her şeyi bilip hiçbir şey demediği için kızmıştın. Nurten Abla bu gece de bir şey demiyor, ama camı açtı.', 'nurten_kizgin'],
      [N, 'Ona bu ikimizin arasında kalsın demiştin. Bizim kutumuz, daha küçük ama sağlam. Nurten Abla sana yalnızca gözleriyle gülümsüyor.', 'nurten_sir'],
      ['nurten', 'D Blok’un mutfağı. Gece üç. Pilav kokusu. On iki yıldır o koku her gece gelir. Bu yıl daha erken. Bu yıl daha yanık. Bir çocuk her gece o mutfakta bir şey yakıyor.'],
      [N, 'Danışmanın küçük radyosu doksan sekiz nokta dörtte açık ve bu gece de yayın yok, yalnızca cızırtı. Nurten Abla kapatmıyor, cızırtıyı dinliyor: “Sessizlik de bir program. Bazen en iyisi.”'],
      [N, 'Nurten Abla her şeyi biliyor ve sen bunu artık şaşırmadan düşünüyorsun. Camın arkasında oturan biri bir kampüsün bütün gecelerini bilir.'],
      ['nurten', 'Ben bir şey bilmiyorum. Bilmek istemiyorum. Ama o mutfağa gideceksen, bu kapıdan git. Yangın merdiveninden değil. Bu kapıdan. Gidenin nereden gittiğini bilmek isterim. Bir dahaki sefere de.'],
      [N, 'Turnikenin yanındaki küçük kapının kilidine anahtarı sokuyor ama çevirmiyor. Anahtar kilitte, Nurten Abla sana bakıyor ve bulmacanın kutusu hâlâ boş. Ne yapacaksın?']],
      ipucu: 'Nurten Abla sana bir kapı açmak üzere. Nasıl çıktığın, bundan sonra bu yurtta kimin seni nasıl bekleyeceğini belirler.',
      choices: [
        { t: '“Kapıyı aralık bırak. Döneceğim. Bu kapıdan.”', to: 'i4', set: 'kapi_aralik', guven: { nurten: +1 } },
        { t: '“Teşekkürler ama sizi zor durumda bırakmayayım.” Yangın merdivenine yürü.', to: 'i4', set: 'yangin_merdiveni', guven: { nurten: -1 } },
        { t: 'Camın önüne eğil, her şeyi anlat: Barış’ı, son gönderiyi, gece üçü.', to: 'i4', set: 'nurten_anlat', guven: { nurten: +1 } }] },

    i4: { set: 'apartman', mood: 'gece', on: ['baris'], lines: [
      [N, 'Nurten Abla anahtarı çeviriyor, kapı soğuk bir havayla aralanıyor. “Aralık kalacak. Ben de buradayım.” Bulmacaya dönüyor. Arkandan bir kalem sesi. Boş kutuya bir şey yazıyor.', 'kapi_aralik'],
      [N, 'Yangın merdivenine yürüyorsun. Nurten Abla arkandan bir şey demiyor. Alarm yine çalmıyor. Bu bir hediye değil, kimsenin tamir ettirmediği bir şey. Artık biliyorsun.', 'yangin_merdiveni'],
      [N, 'Anlatıyorsun, Nurten Abla hiç sözünü kesmiyor. Sonra bulmacaya bakıyor: “Mahrem. Altı harf. Sığmıyordu. Şimdi sığdı galiba.” Anahtarı çeviriyor: “Git. Çocuğa sert olma. Gece üçte pilav yapan çocuk kendine zaten yeterince sert.”', 'nurten_anlat'],
      [N, 'D Blok’un zemin katında, koridorun sonunda, solda ortak mutfak var. Kapının camından titrek bir floresan ışık ve bir koku sızıyor: pilav, tereyağı, biraz da yanık.'],
      [N, 'Koridorun başında duvara yaslanmış iki gölge var, Ilgaz ve Sarp. Kapıda bekleyeceklerdi, bekliyorlar. Ilgaz başıyla mutfağı gösteriyor, Sarp telefonunun saatini: 02:51.'],
      [N, 'Ilgaz fısıldıyor: “Bir ay önce gece üçte buradan geçerken ben de pilav kokusunu duydum. Kapıyı açıp bana da yap deseydim belki hiçbiri olmazdı.” Sarp elini omzuna koyuyor: “Ya da olurdu. Sen de pilav yerdin.”'],
      [N, 'Kapıyı itiyorsun. Mutfak küçük. İki ocak, bir tezgâh, kapağında isimli yoğurt kapları olan bir buzdolabı ve bir masa. Masanın başında, sırtı kapıya dönük, sarı kapüşonlu biri oturuyor.'],
      [N, 'Tenceredeki buhar çıkıyor, Barış bakmıyor. Önünde köşesi kırık sarı kılıflı telefon, ekran açık. Parmakları ekranın üstünde, dokunmadan bekliyor.'],
      [N, 'Kapının sesini duyunca dönmüyor. Yalnızca omuzları kalkıp iniyor, derin bir nefes alıyor.'],
      ['baris', 'Geldin. Biliyordum geleceğini. Pilav on dakikaya hazır. Nohutsuz. Ilgaz kapıda değil mi? Sarp da. Ayak seslerini tanırım. Bir yıl aynı odada kalınca insan bir insanın ayak sesini tanır.'],
      [N, 'Buzdolabının kapağındaki yoğurt kaplarından birinin üstünde “Barış, dokunma, ciddiyim” yazıyor. Ilgaz’ın kutusundaki “Açma. Ciddiyim.” geliyor aklına. Aynı oda, aynı kelime.'],
      [N, 'Mutfağın buğulu penceresine biri, belki Barış, belki aylar önce parmağıyla bir şey yazmış ve iz kalmış: “03:17.” Cam her gece buğulandığında yazı yeniden beliriyor.'],
      [N, 'Telefonun ekranında yukarı doğru akan uzun bir taslak var. Barış parmağıyla kaydırıp bırakmış. Başlığını görüyorsun: “Son Fısıltı.”'],
      [N, 'Ilgaz’ın kutusunun yanındaki sarı terlik şimdi Barış’ın ayaklarında. Aynı terlik.'],
      [N, 'Masada Barış’ın yağlı spiralli defteri. Pilav tarifleri. Kenarda bir liste: “Annem: pazar. Ilgaz: nohut sevmez. Su: soğanlı ister. 214: bilmiyorum, sormalıyım.”'],
      [N, 'Sormalıyım. Barış bir ay boyunca altı bin kişinin sırrını bildi, ama senin pilavı nasıl sevdiğini bilmiyordu. Sormayı planlıyormuş.'],
      [N, 'Saat 02:54, yirmi üç dakika var. Masada bir telefon, ocakta bir tencere, sırtı sana dönük bir arkadaş ve kapıda iki gölge. Bir isim söyleme zamanı geldi. Kime söyleyeceksin?']],
      ipucu: 'Bu mutfakta bir isim söyleyeceksin. Doğru ismi doğru delillerle söylersen bir kapı kendiliğinden açılır. Yanlış isim de bir kapı açar. Ama başka bir yüzü kırarak.',
      choices: [
        { t: '“Barış. Fısıltı Kutusu sensin.”', to: 'i5', set: 'suc_baris', adim: 'o9_gece.mutfak' },
        { t: 'Kapıya dön: “Ilgaz. Barış senin laptopunu kullanıyordu. Ama şifreyi sen biliyordun.”', to: 'i5y', set: 'suc_ilgaz', guven: { ilgaz: -2 }, adim: 'o9_gece.mutfak' },
        { t: 'Kapıya dön: “Sarp. Herkesin sırrını öğrenci işlerinden bilen sendin.”', to: 'i5y', set: 'suc_sarp', guven: { sarp: -2 }, adim: 'o9_gece.mutfak' }] },

    i5: { set: 'apartman', route: [['delil_sari_kilif', 'i5k'], ['delil_herkez', 'i5k'], ['', 'i5z']] },

    i5k: { set: 'apartman', mood: 'gece', on: ['baris'], lines: [
      [N, 'Barış dönmüyor. “Neden? Neden ben?” diye soruyor, sesi sakin. Telefonunu çıkarıp masanın üstüne, onunkinin yanına koyuyorsun.'],
      [N, 'Kulübün aynasındaki yansımanın büyütülmüş hâli ekranında: sarı bir kılıf, köşesi kırık, okul otobüsü sarısı. Barış’ın masadaki telefonunun kılıfının köşesi de kırık. Aynı kırık.', 'delil_sari_kilif'],
      [N, 'On dokuz gönderi, on dokuz herkez. Yanında grubun ekran görüntüsü, “Annem herkezi takip ediyor”, ve Su’nun cevabı, “Herkesi.”', 'delil_herkez'],
      [N, '03:17:21, düzenlendi. Elle atılan gönderiler. Gece üçte bir mutfakta, bir tencerenin başında uyanık bir el.', 'delil_saat_317'],
      [N, 'İki telefon masada yan yana duruyor. Seninkinde bir yansıma, onunkinde gerçeğin kendisi. Aynı sarı, aynı kırık köşe. Masanın üstünde bir kanıt ve sahibi.'],
      [N, 'Barış ekrana uzun uzun bakıyor ve sonra bir şey kırılıyor. Omuzlarından başlayıp kollarından aşağı iniyor ve elleri masanın üstüne düşüyor.'],
      ['baris', 'Aynanın içinde. Kulüpte. Ben bunu görmedim. Sen gördün. Tabii sen gördün. Sen her şeyi görüyorsun. Bu yüzden...'],
      [N, 'Sesi çatlıyor. Beresi yok, saçları kısa. Ekin gibi kendisi kesmiş olmalı. Bu kampüste herkes kendi saçını kesiyor, kuaförler bu dönem pek iş yapamadı.'],
      ['baris', 'Evet. Benim. Fısıltı benim. Oryantasyonun gecesi açtım. Ilgaz’ın laptopunda. Şaka. Bir patates itirafı geldi; güldüm, paylaştım. Sonra bir tane daha. Sonra yüz takipçi. Sonra bin. Sonra herkes benimle konuşuyordu. Benimle. Barış’la değil. Ama benimle.'],
      [N, 'Defterin kenarındaki liste hâlâ orada, “214: bilmiyorum, sormalıyım.” Barış bunu sana göstermiyor, ama sen görüyorsun.'],
      [N, 'Ocaktaki tencerenin kapağı titriyor, pilavın altı yanıyor. Barış titreyen elleriyle kalkıp ocağı kısıyor, kapağı kaldırıp bakıyor, kapatıyor ve oturuyor.'],
      [N, 'Kapıda Ilgaz duruyor ama içeri girmiyor. Yüzü düz, en kızgın hâlinde, gözleri ise dolu. Arkasında Sarp’ın eli Ilgaz’ın omzunda.'],
      [N, 'Barış masadaki telefonuna bakıyor. Ekranda “Son Fısıltı”, saat 03:02. Ne yapacaksın?']],
      ipucu: 'Barış çöktü. Ona nasıl davrandığın, bu itirafın bir af mı, bir hesaplaşma mı olacağını belirler.',
      choices: [
        { t: 'Karşısına otur. Tencereyi aranıza koy: “Anlat. Baştan. Hepsini.”', to: 'i6', set: 'baris_otur', guven: { baris: +1 } },
        { t: '“Ilgaz’ın kutusu. Gülay Hoca’nın arabası. Haydar Bey’in hastanesi. Bunların hepsi şaka mıydı?”', to: 'i6', set: 'baris_sikistir', guven: { baris: -1, ilgaz: +1 } },
        { t: 'Telefonunu al. “Son Fısıltı”yı kendin oku. Sesli değil. Sessizce.', to: 'i6', set: 'baris_telefon' }] },

    i5z: { set: 'apartman', mood: 'gece', on: ['baris'], lines: [
      [N, 'Barış dönmüyor ve bir süre hiçbir şey söylemiyor. Sonra gülüyor, ama eskisi gibi değil. Kuru bir gülüş.'],
      ['baris', 'Ben mi? Neden ben? Gece üçte pilav yaptığım için mi? Sarı terliğim var diye mi? Kampüste yüz kişinin sarı terliği var. Bin kişi gece üçte uyanık. Kanıtın ne?'],
      [N, 'Kanıtın ne. Telefonuna bakıyorsun. Bir fırın fişi, bir defter, bir dilekçe ve S’yle yazılmış bir herkes. Ama Barış’a dair elinde hiçbir şey yok. Bir his, bir terlik, bir pilav kokusu.'],
      [N, 'Kapıda Ilgaz içeri bir adım atıp yalnızca “Barış” diyor. Barış ona dönmüyor.'],
      [N, 'Masada Barış’ın pilav tariflerini yazdığı defter ve kenarında bir liste var: annem, Ilgaz, Su ve “214: bilmiyorum, sormalıyım.” Bir yanda küçük bir liste, öbür yanda altı bin takipçi.'],
      ['baris', 'Gidin. Hepiniz. Ben pilav yapıyorum. Yalnız. Her gece olduğu gibi. Gidin.'],
      [N, 'Sesi yükseliyor. Sarı kılıflı telefonu masadan alıp kantindeki gibi göğsüne bastırıyor. Benim annem var içinde.'],
      [N, 'Saat 03:16. Barış’ın telefonu elinde, ekranı göğsüne dönük. Sarp kapıda saatine, Ilgaz Barış’a bakıyor.'],
      [N, '03:17’de Barış’ın elindeki telefon iki kez, kısa bir alarmla titriyor. Barış irkilip telefonu bırakıyor ve telefon masaya ekranı yukarı bakacak şekilde düşüyor.'],
      [N, 'Ekranda bir alarm yazıyor, “03:17, Fısıltı”, altında da açık bir uygulama: siyah profil fotoğrafı, altı bin takipçi ve “Son Fısıltı” adlı bir taslak.'],
      [N, 'Barış önce ekrana, sonra sana, sonra kapıdaki Ilgaz’a bakıyor. Bir kanıta gerek kalmadı. Kendi alarmı kendisini söyledi.'],
      ['baris', 'Her gece kurdum bunu. Bir ay. Her gece 03:17. Bir kere bile ertelemedim. Kapatmayı da unuttum bu gece.'],
      [N, 'Ve sandalyeye yığılıyor. Ocaktaki pilav yanıyor, kimse kalkmıyor. Ne yapacaksın?']],
      ipucu: 'Barış kendini ele verdi. Elinde kanıt yoktu ama artık bir itiraf var. Bu itirafa ne yaptığın, onun bundan sonra ne yapacağını belirler.',
      choices: [
        { t: 'Ocağı kapat. Tencereyi masaya koy. Karşısına otur: “Anlat.”', to: 'i6', set: 'baris_otur', guven: { baris: +1 } },
        { t: '“Bir ay. Bir ay boyunca herkesi. Ve hiç ertelemedin.”', to: 'i6', set: 'baris_sikistir', guven: { baris: -1 } },
        { t: 'Telefonu masadan al. Taslağı oku.', to: 'i6', set: 'baris_telefon' }] },

    i5y: { set: 'apartman', mood: 'gece', on: ['ilgaz', 'sarp', 'baris'], lines: [
      [N, 'Kapıda Ilgaz donuyor. Yüzü bir an hiçbir şey değil, sonra bir şey oluyor, sekizinci sınıftaki kanayan diz gibi bir şey. Sesi bu sefer düz değil, kırık.', 'suc_ilgaz'],
      ['ilgaz', 'Ben mi? Sekiz yıllık kutumun fotoğrafını ben mi çektim? Kendi yatağımın altından? Kendi sırrımı altı bin kişiye ben mi verdim? Sen... sen bunu düşünebildin mi?', 'suc_ilgaz'],
      [N, 'Sarp tokat yemiş gibi bir adım geri atıyor. “Öğrenci işleri. Evet. Ekin’in kaydını bildim. Sakladım. İki hafta. Sana gösterdim. Kimseye değil, sana.” Sesi hiç olmadığı kadar küçük.', 'suc_sarp'],
      [N, 'Mutfakta bir sessizlik var. Ocaktaki tencerenin kapağı titriyor. Barış masanın başında, sırtı hâlâ dönük, omuzları kıpırdıyor. Gülüyor mu ağlıyor mu belli değil.'],
      [N, 'Sonra Barış dönüyor ve yüzü ıslak. Ağlıyor.'],
      ['baris', 'Yapma. Yapma bunu. Onlar değil. Ben. Benim. Ben yaptım. Fısıltı benim. Bunu benim yerime başkası taşımasın. Bir ay boyunca herkesin yükünü başkasının sırtına koydum, bir tanesini de kendi sırtıma koyayım.'],
      [N, 'Telefonunu masadan alıp sana uzatıyor: siyah profil fotoğrafı, altı bin takipçi ve bir taslak, “Son Fısıltı.”'],
      [N, 'Ilgaz kapıda önce Barış’a, sonra sana bakıyor. İki bakış arasında bir şey kırılıyor, bir şey yerine oturuyor. Sana bakarken gözlerinde hâlâ o kanayan diz var.'],
      [N, 'Sarp kapının pervazına yaslanıp gözlerini kapatıyor ve kendi kendine “Tamam. Tamam” diyor.'],
      [N, 'Ocaktaki pilav yanmaya başlıyor ve kimse kalkmıyor. Sonra Ilgaz kalkıp ocağı kısıyor, kapağı kaldırıp bakıyor, kapatıyor. Hiçbir şey demeden, kimseye bakmadan. Barış ona bakıyor.'],
      [N, 'Barış’ın telefonu senin elinde, Ilgaz’ın ve Sarp’ın gözleri sende. Yanlış ismi söyledin ve doğru kişi kendini söyledi. Ne yapacaksın?']],
      ipucu: 'Yanlış bir isim söyledin. Şimdi önce kimden özür dileyeceğin, ya da hiç dilemeyeceğin, bu gecenin geri kalanını belirler.',
      choices: [
        { t: 'Telefonu masaya bırak. Kapıya dön: “Özür dilerim. Çok özür dilerim.”', to: 'i6', set: 'baris_otur', guven: { ilgaz: +1, sarp: +1 } },
        { t: 'Barış’a dön: “Neden? Bir ay boyunca neden?”', to: 'i6', set: 'baris_sikistir', guven: { baris: -1 } },
        { t: 'Hiçbir şey deme. Taslağı oku.', to: 'i6', set: 'baris_telefon' }] },

    i6: { set: 'apartman', mood: 'gece', on: ['baris', 'ilgaz', 'sarp'], lines: [
      [N, 'Oturuyorsun, Barış anlatıyor: oryantasyon gecesi, Ilgaz’ın laptopu, patates, takipçiler, ve biri ona ilk kez sırrını yazdığında hissettiği şey. “Güvenilmek. Barış olarak kimse bana bir şey söylemezdi. Ben komik olandım.” Ilgaz’la Sarp kapıda dinliyor.', 'baris_otur'],
      [N, 'Barış başını kaldırıyor. “Şaka değildi. İlk gün şakaydı, sonra değildi ama öyleymiş gibi yaptım. Gülay Hoca’nın fotoğrafını biri yolladı, paylaştım. Midem bulandı. Ertesi gece başka bir şey paylaştım, geçsin diye.” Sesi kırık: “Geçmedi.”', 'baris_sikistir'],
      [N, 'Taslağı, “Son Fısıltı”yı okuyorsun. Uzun bir liste, herkes içinde. Gülay Hoca’nın oğlunun adı, Cengiz Bey’in maaşı, Nurten Abla’nın kardeşinin adresi, Su’nun Esenyurt’u, senin bölümünü annenin seçtiği. En sonda kalın harflerle: “Hepsini yazan: Barış. İktisat 1. D Blok 108. Pilavustası. Herkezden özür dilerim.”', 'baris_telefon'],
      ['baris', 'Ekin’i ben yazmadım. Yemin ederim. Bir mesaj geldi. anonim_1903. Ben paylaştım. Ekran görüntüsünü sana yolladım. Babasının pansiyonunu da o hesap yolladı. Senin fırın fotoğrafını da. Üçünde de aynı cümle vardı: “Gerçekten çok kritik.”'],
      [N, 'Ilgaz’ın yüzü değişiyor, Sarp kapıdan içeri bir adım atıyor. İkisi de aynı kelimeyi düşünüyor, sen de. Kimse söylemiyor.'],
      ['baris', 'Son gönderide onun adını da yazacaktım. Kim olduğunu buldum. Bir hafta önce. Zor değildi. Ama yazmadım. Taslakta yok. Çünkü... çünkü o da benim gibi. Korkan biri. Ben de korkuyordum. Hesap kapanırsa ben yine sadece Barış olacaktım.'],
      [N, 'Barış bunu söylerken sana değil, önce Ilgaz’a, sonra Sarp’a bakıyor. Üçünün de yüzünde aynı şey var, bir isim: pembe bir kılıf, bir önlük, bir sabah rutini.'],
      [N, 'Ilgaz sonunda içeri girip Barış’a uzun uzun bakıyor. Tencerenin kapağını kaldırıyor. Altı kömür, üstü güzel. Bir kaşık alıyor: “Yanık.” Barış ağlıyor.'],
      [N, 'Sarp masanın öbür ucuna oturuyor. “Dördüncü İstatistik’im. Herkes bildi. Ve biliyor musun? Babam da iki kere kalmış. O gönderi olmasa hiç öğrenmezdim.” Barış şaşkın bakıyor. “Bu seni affettim demek değil” diyor Sarp. “Ama bir şey demek.”'],
      [N, 'Saat 03:12. Telefon masada, taslak hazır, paylaş düğmesi bekliyor. Barış önce telefona, sonra sana bakıp telefonu sana doğru itiyor.'],
      [N, 'Barış takipçi listesini açıyor. Altı bin isim. İçinde Gülay Hoca’nın asistanı, Cengiz Bey’in yeğeni, profili bulmaca olan Nurten Abla ve Su var. Ilgaz yok. Hiç takip etmemişti.'],
      ['baris', 'Nurten Abla bile takip ediyor. Her gece görüyor. Bir kere bile beğenmedi. Bir kere bile yorum yapmadı. Ama her gece görüyor. Bunu bilmek beni korkutuyordu. Bir kişi her gece seni görüyor ve hiçbir şey demiyor.'],
      ['baris', 'Ne yapayım? Sen söyle. Bir aydır herkesin ne yapacağına ben karar verdim. Bu gece sen karar ver. Hesabı silebilirim. Son gönderiyi değiştirip sadece kendimi yazabilirim. Ya da şifreyi sana veririm, sen ne istiyorsan yaparsın.'],
      [N, 'Ocaktaki pilavın kokusu ve floresanın titreşimi arasında saat 03:13 oluyor. Ne yapacaksın?']],
      ipucu: 'Altı bin kişinin dinlediği bir hesap elinde. Onu yok etmek, son bir dürüstlük için kullanmak ya da ona sahip çıkmak. Bu kampüsün bundan sonraki gecelerini değiştirir.',
      choices: [
        { t: '“Sil. Hepsini. Son gönderi olmasın. Hiçbir şey olmasın.”', to: 'i6b', set: 'hesap_sil', guven: { ilgaz: +1 } },
        { t: '“Taslağı sil. Tek bir gönderi yaz: kendi adını. Özrünü. Başka kimsenin sırrı yok.”', to: 'i6b', set: 'itiraf_gonderi', guven: { baris: +1, sarp: +1 } },
        { t: '“Şifreyi ver. Hesap bende kalsın. Ne yapacağıma sonra karar vereceğim.”', to: 'i6b', set: 'sifre_aldi', guven: { baris: +1 } }] },

    i6b: { set: 'apartman', mood: 'gece', on: ['baris', 'ilgaz', 'sarp'], next: 'i7', lines: [
      [N, 'Barış ayarlara girip hesabı silmeye basıyor. “Emin misiniz? Bu işlem geri alınamaz.” Sana bakıyor, başını sallıyorsun. Basıyor. “Hesabınız silindi.” Telefonu bırakıyor: “Altı bin kişi. Gitti.” Sonra gülüyor: “Hafifledim. Ciddiyim.”', 'hesap_sil'],
      [N, 'Barış taslağı satır satır siliyor, boş sayfaya uzun uzun yazıyor. Gösteriyor: “Fısıltı Kutusu’nu ben açtım. Barış. İktisat 1. Bir ay boyunca sizin sırlarınızla kendimi önemli hissettim. Özür dilerim. Bu son gönderi. Hesap yarın kapanıyor. Herkesten özür dilerim.” Herkesten, S’yle. 03:17’de basıyor.', 'itiraf_gonderi'],
      [N, 'Barış şifreyi Sarp’ın 03:17 yazdığı peçetenin arkasına yazıp uzatıyor. “Hesap senin. Altı bin kişi. Ne istersen. Ben bir daha açmayacağım. Barış sözü.” Bir an duruyor: “Barış sözü artık bir şey ifade ediyorsa.”', 'sifre_aldi'],
      [N, 'Saat 03:17. Mutfağın penceresinden karşıdaki C Blok’un yarısı ışıklı görünüyor. Birkaç yüz yatakta birkaç yüz telefon aynı anda yanıyor, bir aydır her gece olduğu gibi.'],
      [N, 'Barış pencereye bakıyor. “Hepsi bekliyor. Her gece. Bir ay. Ben bunu yaptım. Bir kampüsü gece üçte uyandırdım.” Sesi gururlu değil. Bir şeyi ilk kez gören birinin sesi.'],
      [N, 'Ilgaz tencereyi ocaktan indirip yanık kısmı kazıyor, ayrı bir tabağa koyuyor ve iyi kısmı dört tabağa bölüyor. Kimse aç değil ama herkes yiyor. Gece üçte, bir ortak mutfakta, yanık bir pilav.'],
      [N, 'Sarp telefonundan Radyo Kuzey’in sayfasını açıp bir şey yazıyor ve sana gösteriyor: “Yarın gece Gece Yarısı Dersi canlı. Konuk yok. İstek yok. Sadece bir şarkı. Neden diye sormayın.”'],
      [N, 'Barış tabağındaki pilavdan bir kaşık alıp çiğniyor. “İlk kez biri benim pilavımı benimle yiyor. Hep yalnız yedim. Gece üçte. Telefonla.”'],
      [N, 'Ilgaz kaşığı bırakıyor. “Kutunun fotoğrafını çektiğin gece uyanıktım. Seni gördüm, yatağın altına eğildin. Şarj aleti arıyor sandım.” Duruyor. “Bir şey demedim. Ben de bir şey demedim.”'],
      [N, 'Barış’ın yüzü buruşuyor. Ilgaz elini uzatıp bir saniyeliğine Barış’ın kısa kesilmiş saçlarının üstüne koyup çekiyor. “Saçını kendin mi kestin?” “Evet.” “Kötü olmuş.” “Biliyorum.”'],
      [N, 'Lavaboya giden biri mutfağa bakıp tencerenin başında dört kişi görüyor, hiçbir şey sormadan geçiyor. Gece üçte bu kampüste herkes bir şey görüp geçiyor.']] },

    i7: { set: 'bahce', mood: 'safak', on: ['ilgaz?!sabah_sarp', 'sarp?!sabah_ilgaz'], lines: [
      [N, 'Şafakta kampüsün büyük çimi çiy içinde. Mutfaktan çıktınız ama kimse yurda dönmedi. Barış grubun ağacının dibinde, sırtını gövdeye yaslamış, elinde pilav kaşığıyla uyuyakalmış.'],
      [N, 'Kampüsün kuşları uyanıyor. Bir karga ağacın üst dalına konup başını yana eğerek Barış’a bakıyor, gözlüklü gibi. Ekin’in Profesör’ü olabilirdi.'],
      [N, 'Ilgaz’ın montunun cebinden kâğıdın köşesi yine görünüyor. Bütün gece orada kalmış. Mutfakta, tencerenin başında, Barış ağlarken. Hiç çıkarmamış, hiç unutmamış.'],
      [N, 'Ilgaz ve Sarp çimenin üstünde, aralarında bir metreyle oturuyor. Termos boş. Uzun bir gecenin sonunda iki yüz, gün doğumunun ilk ışığında sana bakıyor.'],
      [N, 'Nurten Abla kapıyı aralık bırakmıştı ve sen döneceğim demiştin, ama henüz dönmedin. Danışmanın ışığı uzaktan hâlâ yanıyor.', 'kapi_aralik'],
      [N, 'Mutfakta Ilgaz’ı suçlamıştın ve Ilgaz o andan beri sana bakarken bir şeyi hatırlıyor. Bugün aranızdaki bir metre, bir metreden fazla.', 'suc_ilgaz'],
      [N, 'Mutfakta Sarp’ı suçlamıştın. Sarp bu sabah sana gülümsüyor, ama gülümsemesinin altında bir şey kırık.', 'suc_sarp'],
      [N, 'Ilgaz kaşığıyla çimeni karıştırıyor, çiy kaşığın içinde birikiyor. Sarp kitabını kucağına almış ama açmıyor. Üçünüz de yorgun, üçünüz de uyanık. Gece üçün çocukları.'],
      ['ilgaz', 'Bir ay. Bir ay boyunca bu kampüs kendini yedi. Şimdi bitti. Galiba. Bir şey bitince insan ne yapar? Ben bilmiyorum. Sekiz yıldır hiçbir şeyi bitirmedim.'],
      ['sarp', 'Ben bilirim. Bir program bitince ışığı kapatırsın. Mikrofonu indirirsin. Sonra çıkarsın, dışarıda gün doğmuştur, kimse bilmez az önce ne konuştuğunu. Bir de... çay içersin. Biriyle.'],
      [N, 'İkisi de bunu sana söylüyor, ama birbirlerine bakmıyorlar. Güneş ağacın arkasından çıkıyor ve Barış uykusunda bir şey mırıldanıyor: pilav.'],
      [N, 'İkisi de bir cevap bekliyor. Bir söz değil belki. Bir şey.']],
      next: 'g9kanit' },

    i7b: { set: 'bahce', mood: 'safak', on: ['ilgaz?!sabah_sarp', 'sarp?!sabah_ilgaz'], lines: [
      [N, 'Bugün cuma ve saat onda dekanlıkta Ekin, babası ve Gülay Hoca olacak. Anonim_1903 de bir yerlerde. Dört saatin var. Bu dört saati kimin yanında geçireceksin?']],
      ipucu: 'Gece bitti, sabah başladı. Bu sabahki küçük seçim büyük bir şeyi sezdiriyor.',
      choices: [
        { t: 'Ilgaz’ın yanına otur. Omzuna yaslan. “Bir şeyi bitirmek için bir çay. Seninle.”', to: 'i8', set: 'sabah_ilgaz', guven: { ilgaz: +1 }, adim: 'o9_yan.sabah' },
        { t: 'Sarp’ın yanına otur: “Program bitti. Çay?”', to: 'i8', set: 'sabah_sarp', guven: { sarp: +1 }, adim: 'o9_yan.sabah' },
        { t: 'Kalk. “Ben yalnız yürüyeceğim biraz. Dekanlıkta görüşürüz.”', to: 'i8', set: 'sabah_yalniz', guven: { ekin: +1 }, adim: 'o9_yan.sabah' }] },

    // Mini oyun (kanıt): "Bir şey bitince insan ne yapar?"
    g9kanit: { set: 'bahce', mood: 'safak', on: ['ilgaz', 'sarp'], lines: [
      [N, 'Ilgaz’ın sorusu çimenin üstünde asılı: bir şey bitince insan ne yapar? Telefonunda, cebinde bir cevap olabilir.']],
      ipucu: 'Bir şey bitince bir şey başlar. Pervazda bir şey başladı. Ekin de bir söz verdiyse, o da bir başlangıç.',
      oyun: { tur: 'kanit', kim: 'ilgaz', soru: 'Ilgaz’a ne gösteriyorsun?', esyalar: [
        { id: 'yavru', ad: 'Profesör’ün yavrusu', t: 'Sabah beşte çektiğin fotoğraf: toprağın dibinde minicik yeşil.', sonuc: 'dogru', tepki: 'Ilgaz fotoğrafa bakıyor. Sarp da eğiliyor. İkisi aynı anda gülüyor. “Bir şey bitince” diyor Ilgaz, “bir kaktüs yavrulatırsın.”' },
        { id: 'soz', ad: 'Ekin’in sözü', t: 'Gece yazdığı: “Ocakta. Bu odaya.”', if: 'ekin_kal', sonuc: 'dogru', tepki: 'Ilgaz mesajı okuyor. “Ocakta. Demek bir şey bitince birisi geri dönüyor.”' },
        { id: 'fisilti', ad: 'Fısıltı’nın sayfası', t: 'Telefonunda hâlâ açık.', sonuc: 'yanlis', tepki: 'Ilgaz başını çeviriyor. “Kapat onu. Bitti dedik.”' },
        { id: 'pecete', ad: 'Şifreli peçete', t: 'Bir yüzünde 03:17, öbüründe bir şifre.', if: 'sifre_aldi', sonuc: 'yanlis', tepki: 'Sarp peçeteye bakıyor. “Bu bitmiyor ki. Altı bin kişi cebinde.”' },
        { id: 'pilav', ad: 'Pilavın yanık kısmı', t: 'Ilgaz’ın ayrı tabağa kazıdığı.', sonuc: 'komik', tepki: 'Ilgaz tabağa bakıyor. “Bu bitti. Bu kesin bitti.”' }] },
      choices: [
        { t: 'Bir şey bitince bir şey başladı.', to: 'g9kanit_iyi', sonuc: 'dogru', set: 'g9_bitis_baslar', adim: 'o9_yan.bitis' },
        { t: 'Soru cevapsız kaldı.', to: 'g9kanit_kotu', set: 'g9_bitis_bos' }] },

    g9kanit_iyi: { set: 'bahce', mood: 'safak', on: ['ilgaz', 'sarp'], lines: [
      ['sarp', 'Program bitti. Bir sonraki program başlıyor. Radyocular buna geçiş der.'],
      ['ilgaz', 'Bilgisayarcılar yeniden başlatma der.'],
      [N, 'Aralarındaki bir metre bir karış kısalıyor. Fark etmiyorlar.']],
      next: 'i7b' },

    g9kanit_kotu: { set: 'bahce', mood: 'safak', on: ['ilgaz', 'sarp'], lines: [
      ['ilgaz', 'Tamam. Bilmiyoruz. Üçümüz de bilmiyoruz.'],
      [N, 'Sarp kitabını açıp kapatıyor. Barış uykusunda bir şey mırıldanıyor. Kimse cevap vermiyor.']],
      next: 'i7b' },

    i8: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'oda', mood: 'safak', on: [], son: true, lines: [
      [N, 'Ilgaz’ın omzuna yaslanıyorsun. Bir süre nefes almıyor gibi. Sonra kolunu yavaşça arkandan dolaştırıyor. Termosun dibindeki çayı kapağa döküp uzatıyor. Sarp kalkıp ikinize bakıp gülüyor: “İyi programlar.” Gidiyor.', 'sabah_ilgaz'],
      [N, 'Sarp’ın yanına oturuyorsun. Termos boş, gülüyor. “Kantin yedide açılır. Bir saat. Bir saat sadece oturalım.” Ilgaz kalkıp fermuarını çekiyor: “Dekanlıkta görüşürüz.” Cebinde hâlâ bir kâğıtla gidiyor.', 'sabah_sarp'],
      [N, 'Kalkıyorsun ve ikisi de anlayarak başını sallıyor. Kampüsün içinden, çiy ayakkabılarına geçerek, kimseyle olmadan bir sabahın içinde yürüyorsun. İki haftadır ilk kez.', 'sabah_yalniz'],
      [N, 'Saat 07:30’da 214’tesin. Kapı aralık kalmıştı ve Nurten Abla seni girerken görüp bulmacasına bir kelime yazdı. Odada Profesör seni bekliyor. Bir bardak, fazla değil.'],
      [N, 'Nurten Abla’nın bulmacası danışmanın camının önünde açık duruyordu ve son kutu dolmuştu: M, A, H, R, E, M. Yanında kırmızı kalemle küçük bir tik.'],
      [N, 'Telefonunda Fısıltı Kutusu’nun sayfasında “Bu hesap mevcut değil” yazıyor. Altı bin kişi bu sabah uyandığında bir boşlukla karşılaşacak.', 'hesap_sil'],
      [N, 'Fısıltı’nın son gönderisi: Barış’ın adı, özrü, on bin yorum. “Pilavustası mı?!” “Cesaret.” “Asla affetmem.” “Ben de hesap açmayı düşünüyordum. Açmayacağım.”', 'itiraf_gonderi'],
      [N, 'Cebinde bir yüzünde 03:17, öbür yüzünde bir şifre yazan bir peçete var. Altı bin kişi. Telefonunda hesabın sayfası açık, ama henüz giriş yapmadın.', 'sifre_aldi'],
      [N, 'Ekin’e Profesör’ün yavrusunun fotoğrafını atıyorsun. Bir dakika sonra: “Ne?!” Sonra: “Adını sen koy.” Sonra: “Dekanlıkta söyle.” Sonra bir kalp. Ekin hiç kalp atmazdı.'],
      [N, 'Çimlerde gösterdiğin şey hâlâ aklında: bir şey bitince bir şey başlıyor. Ilgaz ile Sarp o an aynı anda gülmüştü.', 'g9_bitis_baslar'],
      [N, 'Çimlerdeki soru hâlâ cevapsız: bir şey bitince insan ne yapar? Belki duş alır. Sen duşa gidiyorsun.', 'g9_bitis_bos'],
      [N, 'Saat 07:42’de Barış’tan bir mesaj geliyor, ağacın dibinde uyanmış olmalı. Bir ekran görüntüsü yollamış: gönderen anonim_1903, saat 07:38.'],
      [N, '“Barış. Son gönderide adımı yazmadığın için sağ ol. Biliyordun, biliyorum. Ama senin yazmanı istemiyorum. Kimsenin. Ben kendim söyleyeceğim. Bugün saat onda. Dekanlığın önünde. Ekin’in yüzüne. Herkesin yüzüne.”'],
      [N, 'Mesaj 07:38’de, Moda Kahve’nin açılışından bir buçuk saat sonra yazılmış. Bir önlüğün içinden, bir tezgâhın arkasından, bir süt potunun yanından. Son gününde.'],
      [N, 'Altında Barış’ın notu var: “Kim olduğunu biliyorsun. Ben söylemeyeceğim. O kendisi söylesin.”'],
      [N, 'Bu gece bir kampüs uyurken sen bir mutfakta oturdun. Mavi defterin son sayfasına bir saat yazıp üstünü çiziyorsun: 03:17.', 'o9_gece'],
      [N, 'Aynanın kenarında Ekin’in “Kimseye söyleme” notu, dilekçenin üstünde “Sen de gel” notu. Saat 07:45. Duş, giyin, kampüsün öbür ucu, dekanlık. İki saat on beş dakika.'],
      [N, 'Profesör’ün yavrusu pervazda annesinin dibinde duruyor ve güneş ikisinin üstüne düşüyor. Biri büyük, biri küçük, ikisi de şapkasız.'],
      [N, 'Saat 07:40’ta Su gruba yazmış: “Bugün dekanlığa gelecek misiniz? Ekin için. Ben geleceğim. Bir şey söylemem lazım. Herkese.” Kimse cevap vermemiş, sen de vermiyorsun. Ama gideceksin.']],
      gelecek: 'Cuma, saat on, dekanlığın önü. Ekin, babası ve bir itiraf. Ve bütün bu hikâyenin sonunda 214’te kim uyuyacak?' }
  }
};
