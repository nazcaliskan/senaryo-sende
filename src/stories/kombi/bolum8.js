import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 8: "Maske"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/KOMBI_KANON.md
// Mekânlar: ev (dairen), sokak (bakkal, Tophane'deki dükkân, Maçka), apartman (pano, merdiven), kafe, okul (konservatuvar salonu).
// KARAKTERLER: ceren, yigit, selin, arda, bulent, anne.
// Okunan önceki bayraklar: ceren_bilir, k7_ozur_yok, k6_selin_kopar, k6_selin_affet, k6_selin_duzelt, k4_post_isimli,
//   sikayet_tweet, k3_dm_yok, k7_defter_foto, k7_defter_ozel, konser_evet / _ceren / _hayir, nota_sen / _ceren / _sus, arda_anlat.
// Büyük kararlar: k8_maske_cikar / k8_maske_avukat / k8_maske_kapat (h0), k8_kitap_evet / k8_kitap_hayir (h1).
// Genişletme (2026-12): h0k bakkala hesabı söylemek (g8_bakkal_soyle / g8_bakkal_sus -> h0d) · h0e turuncu aracın çıkartması
//   (g8_cikartma_foto / g8_cikartma_sil -> h1e) · h2k Yiğit'in uzun kravatı (g8_kravat_sen / _ceren / _kalsin -> h3).
// · h1n IsıPlus'ın Nadir Bey'e toplu kombi teklifi (g8_nadir_imzalama / g8_nadir_sen_bil -> h3b).
// Sonraki bölümlerin okuduğu küçük bayraklar: ceren_haberden, anne_soyle / anne_sakla, g8_sira, ara_kulis / ara_ceren / ara_cik.

export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  gorevler: [
    { id: 'k8_maske', ad: 'Maske', alt: 'Bir ihtarname, bir kitap teklifi, bir anne ve bir konser. Hepsi aynı gün.',
      adimlar: [{ id: 'karar', ad: 'İhtarnameye cevap ver' }, { id: 'anne', ad: 'Annene cevap ver' }, { id: 'sira', ad: 'Gaz gecesini Nur Hanım’a sırayla anlat' }, { id: 'konser', ad: 'Arda’nın konserine git' }],
      gerek: 3,
      odul: { guven: { arda: +1 }, not: 'Arda sana daha çok güveniyor · sezon ipucu: hakem heyetinde bir sandalye boş kalabilir.' } }],
  onceki: [
    ['Defter açılmadan önce Ceren’den özür diledin.', 'k7_ozur_gercek'],
    ['Gerçeği Ceren’e Yiğit söyledi.', 'k7_ozur_yigit'],
    ['Defter açıldı, sen yine sustun.', 'k7_ozur_yok'],
    ['Defterde yirmi üç kırmızı adres vardı. Kaan, Kemal Usta’nın çırağıymış.'],
    ['Defterin her sayfasını fotoğrafladınız.', 'k7_defter_foto'],
    ['Defteri Ceren’e bıraktın.', 'k7_defter_ozel'],
    ['Kaan Bey aradı: “O hesabın sahibi kendisi çıksın.”']],
  nodes: {
    g8soguk: { set: 'okul', mood: 'gece', soguk: true, lines: [
      [N, 'Kırmızı kadife koltuklu, yüksek tavanlı bir konser salonu. Ön sırada bir sandalyenin üstüne katlanmış bir program konmuş.'],
      [N, 'Sahnedeki çellist yayını kaldırıp ön sıraya bakıyor. Sonra gözlerini kapatıp çalmaya başlıyor.'],
      [N, 'O sandalyede kimin oturacağı bu sabah saat yedide gelen bir e-postayla başlıyor.']],
      next: 'h0' },

    h0: { set: 'ev', bolum: 'Bölüm 8 · Maske', on: [], soru: 'İhtarnameye ne cevap vereceksin?', lines: [
      [N, 'Sabah yedide bir e-posta geliyor. Başlık: “İhtarname · @KiraciGunlugu hesabının sahibine.” Gönderen bir avukatlık bürosu; logosu turuncu.'],
      [N, 'Paragraf paragraf hakaret, iftira, ticari itibarın zedelenmesi. Gaz gecesi paylaşımı tek tek alıntılanmış.', 'k4_post_isimli'],
      [N, 'Otuz sahte şikâyet paylaşımı “karalama kampanyası” diye anılmış.', 'sikayet_tweet'],
      [N, 'Sekiz ay önceki video da dosyada; hâlâ yayında olduğu için “sürekli zarar” deniyor.', 'k3_dm_yok'],
      [N, 'Son paragraf açık: hesabın sahibi kimliğini açıklamazsa, platformdan mahkeme kararıyla istenecek ve hakem heyetinde tanık olarak çağrılacak. Heyet yarın sabah.'],
      [N, 'Dün gece Nur Hanım bir mesaj atmıştı: “İhtarname gelecek. Üç yol var: kendiniz çıkarsınız, biz savunuruz, ya da hesabı kapatırsınız. Kapatmak davayı bitirmez, ama sesi keser.”'],
      [N, 'Mutfakta kombi her sabah yaptığı gibi tıkırdıyor.']],
      ipucu: 'Maskenin arkasında dört yüz bin kişi var. Önünde ise tek bir usta.',
      choices: [
        { t: '“Kendim çıkacağım. Adımla, yüzümle. Duruşmadan önce.”', to: 'h0b', set: 'k8_maske_cikar', guven: { ceren: +1, yigit: +1, hesap: -1 }, adim: 'k8_maske.karar',
          buyuk: 'Maskeyi çıkarmaya karar verdin. Adınla, yüzünle.' },
        { t: '“Nur Hanım savunsun. Anonimlik bir hak. Maske kalsın.”', to: 'h0b', set: 'k8_maske_avukat', guven: { hesap: +1 }, adim: 'k8_maske.karar',
          buyuk: 'Maskeyi takılı tuttun. Avukat savunacak.' },
        { t: '“Hesabı kapatıyorum. Bugün. Dört yüz bin kişi, hoşça kalın.”', to: 'h0b', set: 'k8_maske_kapat', guven: { hesap: -2, selin: -1 }, adim: 'k8_maske.karar',
          buyuk: '@KiraciGunlugu’nu kapattın.' }] },

    h0b: { set: 'ev', on: [], lines: [
      [N, 'Nur Hanım’a yazıyorsun: “Heyete kendi adımla gireceğim.” Cevap bir dakika sonra geliyor: “Cesur. Hazırlanalım.” Ellerin klavyenin üstünde biraz titriyor.', 'k8_maske_cikar'],
      [N, 'Nur Hanım’a yazıyorsun: “Savunun.” Cevap hemen geliyor: “Anonimlik hakkını savunuruz. Ama heyete tanık olarak gelirseniz adınız tutanağa girer, bunu bilin.”', 'k8_maske_avukat'],
      [N, 'Son bir tweet yazıyorsun: “Bundan sonra bu hesap susuyor. Ötzi uyandı.” Gönderip hesabı kapatıyorsun. Dört yüz bin kişinin sesi bir anda kesiliyor; ev çok sessiz geliyor.', 'k8_maske_kapat'],
      [N, 'Kombi tıkırdamaya devam ediyor. Bir şeyin değişmediğini söyleyen tek ses o.']],
      route: [['!ceren_bilir', 'h0x'], ['', 'h0c']] },

    h0x: { set: 'ev', on: ['ceren'], lines: [
      [N, 'Saat sekizde telefon çalıyor. Ceren. Hiç bu saatte aramamıştı.'],
      [N, 'Açmadan önce ne olduğunu biliyorsun. Kaan Bey ihtarnamenin bir kopyasını Ceren’e de yollamış olmalı; altına bir not düşerek: “Hesabın sahibi sizin müşteriniz, Tavşan Apartmanı, Daire 3.”'],
      [N, 'Telefon çalmaya devam ediyor. Ekranda “Ceren Usta” yazıyor; adını sen öyle kaydetmiştin, ilk gün.']],
      ipucu: 'Bunu sen söylemedin. Artık başkası söyledi.',
      choices: [
        { t: 'Aç.', to: 'h0y', set: ['ceren_bilir', 'ceren_haberden', 'h0_acti'], guven: { ceren: -2 } },
        { t: 'Açma. Telefon sussun.', to: 'h0y', set: ['ceren_bilir', 'ceren_haberden'], guven: { ceren: -3 } }] },

    h0y: { set: 'ev', on: ['ceren'], lines: [
      ['ceren', 'Kaan bana bir e-posta yolladı. İçinde senin adresin yazıyor. Daire 3.', 'h0_acti'],
      ['ceren', 'Kombini tamir ettim. Peteklerini temizledim. Karda senin kazağını giydim. Sen hepsinde biliyordun.', 'h0_acti'],
      ['ceren', 'Bunu bana Kaan söyledi. Kaan.', 'h0_acti'],
      [N, 'Telefon susuyor. Bir dakika sonra bir mesaj geliyor: “Kaan’dan öğrendim. Sen değil, Kaan.” Sonra Ceren çevrimdışı oluyor.', '!h0_acti'],
      [N, 'Bir şey söylemeye fırsat bulamadan telefon kapanıyor. Kombi tıkırdıyor.', 'h0_acti']],
      next: 'h0c' },

    h0c: { set: 'sokak', on: [], lines: [
      [N, 'Sabah sekiz buçuk. Bakkalın önünde gazeteler mandalla bir ipe asılmış. Birinin köşesinde pul kadar bir haber var: “Anonim hesaba yetkili servisten ihtarname.”'],
      [N, 'Bakkal gazeteyi ipten alıp uzatıyor. “Bu hesabı okuyor musun?” diyor. “Ben okurum. Benim ev sahibimi yazmış sanki. Yakalarlarsa yazık.”'],
      [N, 'Parasını verince bakkal üstünü uzatırken bir de sakız veriyor. “Sinir için” diyor. Sonra gözlüğünün üstünden bakıp bekliyor.']],
      ipucu: 'Bakkal mahallenin radyosu. Ona söylediğin şey yokuşu senden önce çıkar.',
      soru: 'Bakkala ne diyeceksin?',
      choices: [
        { t: '“O hesap benim, abi.”', to: 'h0e', set: 'g8_bakkal_soyle' },
        { t: '“Okurum. Komik hesap.” Sakızı al, çık.', to: 'h0e', set: 'g8_bakkal_sus' }] },

    // Ek sahne (karışıklık): turuncu aracın kapısındaki yeni çıkartma. Karşılığı h1e'de, dükkânda.
    h0e: { set: 'sokak', on: [], soru: 'Çıkartmayı ne yapacaksın?', lines: [
      [N, 'Bakkal bir an donuyor, sonra ağzına fermuar çeker gibi yapıyor. “Ben bir şey duymadım” diyor. Duydu.', 'g8_bakkal_soyle'],
      [N, 'Bakkal başını sallıyor. “Komik” diyor. “Ama yakalarlarsa yazık.” İkinci kez söylüyor.', 'g8_bakkal_sus'],
      [N, 'Yokuştan turuncu bir IsıPlus aracı iniyor. Kapısına yeni bir yazı yapıştırılmış: “Kaçak usta, kaçak gaz.” Yanından geçerken su sıçratıyor, gazete ıslanıyor.'],
      [N, 'Araç yokuşun dibinde, Ceren’in minibüsünü park ettiği yerde duruyor. Şoför inip kahveciye giriyor; çıkartma sana dönük, kapı kilitsiz.']],
      ipucu: 'Bir çıkartma bir iftiradır. Sökmek de saklamak da bir şey söyler.',
      choices: [
        { t: 'Çıkartmanın ve plakanın fotoğrafını çek.', to: 'h0d', set: 'g8_cikartma_foto' },
        { t: 'Islak gazeteyle çıkartmanın yarısını sil.', to: 'h0d', set: 'g8_cikartma_sil' }] },

    h0d: { set: 'apartman', on: ['bulent'], lines: [
      [N, 'Apartmanın girişindeki mantar panoda aidat listesi, su kesintisi duyurusu ve Paşa’nın artık geçersiz kayıp ilanı var. Bülent Abi panoya bakkalın gazetesinden kesilmiş haberi iğneliyor.'],
      ['bulent', 'Gaz gecesini o hesaba kim yazdı? Rakoru kim anlattı? Bu binadan biri. Ben buldum ama söylemiyorum, daha erken.'],
      [N, 'Bülent Abi sana bakıyor; bir gözünü kısıyor, sonra öbürünü, sonra ikisini birden açıyor.'],
      ['bulent', 'İki numaradaki teyze. Takma dişleri var. Dişler bir şeyler dinliyor olabilir.'],
      [N, 'İki numaranın kapısı aralanıyor. “Ben internet bilmem Bülent” diyor teyze. “Telefonum tuşlu.” Kapı kapanıyor.'],
      [N, 'Bülent Abi haberin altına kırmızı kalemle bir not düşüyor: “Tuşlu telefon da dinler.”'],
      [N, 'Aşağıdan bakkalın sesi geliyor: “Bülent! Ben biliyorum kim!” Sonra seni merdivende görüp ağzına fermuar çekiyor. Bülent Abi ikinize de uzun uzun bakıyor.', 'g8_bakkal_soyle'],
      [N, 'Aşağıdan bakkalın sesi geliyor: “Bülent, gazetenin parasını ver!” Bülent Abi duymazdan geliyor.', 'g8_bakkal_sus']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Abi, belki ben yazdım.', y: 1, cevap: 'Sen mi? Sen gece üçte uyursun.' }, { t: '(gülme)', y: 0 }, { t: 'Haklısınız abi, dişler.', y: -1, cevap: 'Değil mi! Ben demiştim.' }] }],
      next: 'h1' },

    h1: { set: 'kafe', on: ['selin'], soru: 'Kitabı yazacak mısın?', lines: [
      [N, 'Selin seni aynı kahvecide bekliyor. Bugün yine kırmızı ruj sürmüş; telefonu masada, ekranı yukarı.', '!k6_selin_kopar'],
      [N, 'Kahvecide seni bir yayınevinin editörü bekliyor. Kısa saçlı, ellili yaşlarında bir kadın. “Selin Hanım sizi önermişti” diyor. “Aranız bozuk dedi ama yine de önerdi.”', 'k6_selin_kopar'],
      ['selin', 'Bir teklif var. Benden değil, bir yayınevinden. Dün aradılar: KiraciGunlugu’nun kitabı. İki yılın en iyileri, bir de yeni bir son bölüm.', '!k6_selin_kopar'],
      ['selin', 'Bir şart var. Kitap senin adınla çıkacak. Yayınevi bir yüz istiyor, imza günü, söyleşi.', '!k6_selin_kopar'],
      [N, 'Editör şartı söylüyor: kitap senin adınla çıkacak; yayınevi bir yüz istiyor, imza günü, söyleşi.', 'k6_selin_kopar'],
      [N, 'Hesabı az önce kapattın. Editör bunu biliyor: “Kapanan bir hesabın kitabı daha çok satar” diyor, özür diler gibi gülümseyerek.', 'k8_maske_kapat'],
      [N, 'Fincanın altında bir sözleşme taslağı duruyor. İlk sayfada boş bir satır var: “Yazar: ________.”']],
      ipucu: 'Bir kitap bir hesabı bir yüze çevirir. Ama o yüz kimin hikâyesini anlatacak?',
      choices: [
        { t: '“Evet. Adımla. Son bölümün adı da ‘Usta Kemal’in Defteri’ olsun.”', to: 'h1b', set: 'k8_kitap_evet', guven: { selin: +1, hesap: +1 },
          buyuk: 'Kitaba evet dedin. Kendi adınla.' },
        { t: '“Hayır. Bu hesabın hikâyesi bir kitap olmamalı. Bir özür olmalı.”', to: 'h1b', set: 'k8_kitap_hayir', guven: { ceren: +1, selin: -1 },
          buyuk: 'Kitaba hayır dedin.' }] },

    h1b: { set: 'kafe', on: ['selin'], lines: [
      [N, 'Selin bir an inanamıyormuş gibi bakıyor, sonra gülümsüyor. “Son bölüm” diyor. “Usta Kemal’in Defteri. Ben de okumak isterim.”', 'k8_kitap_evet'],
      [N, 'Selin başını sallıyor. “Biliyordum” diyor. “Sen hep böyleydin. Ben de hep böyle teklif getiririm, sen de hep böyle hayır dersin.” Gülüyor ama sesi kırık değil bu sefer.', 'k8_kitap_hayir'],
      [N, 'Selin kalkıyor, montunu giyiyor. Kapıda duruyor. “Bu akşam Arda’nın konseri var, değil mi?” diyor. “Arka sırada otururum. Göremezsin beni.”', '!k6_selin_kopar'],
      [N, 'Editör kartını bırakıp çıkıyor. Kahveci masaya iki kurabiye koyuyor. “Selin Hanım her geldiğinde bir tane alır” diyor. “Bugün gelmedi.”', 'k6_selin_kopar'],
      [N, 'Garson fincanları toplarken telefonun titriyor. Annen, görüntülü değil; mesaj yazıyor. Annen mesaj yazmaz.']],
      next: 'g8anne' },

    g8anne: { set: 'ev', on: ['anne'], lines: [
      [N, 'Annenin mesajları büyük harfle, noktalama işaretsiz geliyor. Komşunun kızı telefonunda bir şey göstermiş.']],
      ipucu: 'Annen bütün hayatını sana İzmir’e gel diyerek geçirdi. Belki bir kere de seni dinlemek ister.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Annen yazıyor. Cevap ver.', akis: [
        ['anne', 'KOMŞUNUN KIZI BİR HESAP GÖSTERDİ KİRACI BİLMEM NE'],
        ['anne', 'İSTANBULDA BİR APARTMAN KOMBİ USTA KIZ GAZ KAÇAĞI'],
        ['anne', 'SENİN APARTMAN MI BU'],
        { secenek: [
          { t: 'Evet anne. Benim apartman.', y: 1, cevap: [['anne', 'BİLİYORDUM BEN O APARTMANDA OTURULMAZ DEMİŞTİM']] },
          { t: 'Bilmiyorum anne, olabilir.', y: 0, cevap: [['anne', 'NASIL BİLMİYORSUN']] },
          { t: 'Anne büyük harfi kapat.', y: -1, cevap: [['anne', 'NASIL KAPANIYOR']] }] },
        ['anne', 'bu hesabı kim yazıyor biliyor musun'],
        ['anne', 'çok güzel yazıyor ama. bazen gülüyorum bazen kızıyorum'],
        { secenek: [
          { t: 'Ben yazıyorum anne. İki yıldır.', y: 1, sonuc: 'soyle', cevap: [['anne', '...'], ['anne', 'yazıyor...'], ['anne', 'o usta kızı bir gün bana getir']] },
          { t: 'Bilmiyorum anne. Konsere gidiyorum, sonra konuşalım.', y: -1, sonuc: 'sakla', cevap: [['anne', 'tamam. üşüme']] }] }],
        sonucMetni: { soyle: 'Annen bir kalp, bir kombi ve bir İzmir bayrağı yolluyor. Hangisinin ne demek olduğunu bilmiyorsun.', sakla: 'Annen “tamam” yazıyor. Annenin tamam’ı hiçbir zaman tamam değildir.' } },
      choices: [
        { t: 'Annene söyledin.', to: 'h1n', sonuc: 'soyle', set: 'anne_soyle', adim: 'k8_maske.anne', guven: { hesap: +1 } },
        { t: 'Annene söylemedin.', to: 'h1n', sonuc: 'sakla', set: 'anne_sakla', adim: 'k8_maske.anne' },
        { t: 'Annenle yazıştın.', to: 'h1n', set: 'anne_sakla' }] },

    // Ek sahne (yan karakter): IsıPlus Nadir Bey'e bütün binanın kombilerini satmak istiyor. Karşılığı h3b'de.
    h1n: { set: 'ev', on: ['nadir'], soru: 'Nadir Bey’e ne diyeceksin?', lines: [
      [N, 'Annenin mesajlarının hemen altına Nadir Bey’in iki dakikalık sesli mesajı düşüyor.'],
      ['nadir', 'Evladım, IsıPlus’tan bir bey aradı, çok kibar. “Binanın bütün kombilerini toplu değiştirelim, gaz gecesi bir daha olmasın” diyor. Kâğıdı yollamış, imza bekliyor.'],
      ['nadir', 'Bülent’e sordum, bağırdı. Sana soruyorum. Atalarımız ne demiş, kiracıya sor, ucuz olanı söyler. Ne dersin?']],
      ipucu: 'Nadir Bey kombi değiştirmeyi hiç sevmez. Ama korkunca her şeyi imzalar.',
      choices: [
        { t: '“İmzalamayın Nadir Bey. Önce Ceren Usta baksın.”', to: 'h1c', set: 'g8_nadir_imzalama' },
        { t: '“Siz bilirsiniz Nadir Bey. Ev sizin.”', to: 'h1c', set: 'g8_nadir_sen_bil' }] },

    h1c: { set: 'ev', on: ['yigit'], lines: [
      [N, 'Öğlen kapı çalıyor. Yiğit elinde buruşuk, el yazısıyla dolu bir kâğıtla kapıda duruyor. “Bir konuşma yazdım” diyor. “Sizin için. Heyette lazım olursa.”'],
      [N, 'Salona girip kâğıdı açıyor ve ayakta, bir sahnedeymiş gibi okumaya başlıyor.'],
      ['yigit', '“Sevgili takipçilerim. Ben KiraciGunlugu. İki yıldır ev sahiplerini, ustaları, aidatları yazdım. Bir gün bir ustayı yazdım ve yanlış yazdım.”'],
      ['yigit', 'İkinci versiyon da var: “Ben kimim önemli değil. Ama bir usta var, adı Ceren. Babası Kemal Usta. Kırk yıl kombi tamir ettiler, hiçbirini boşuna değiştirmediler.”'],
      [N, 'Yiğit kâğıdı katlayıp sana uzatıyor. “Ben yazamam” diyor. “Siz yazarsınız. Ama bir şey ekleyin: ustamın babasının sözünü. ‘Kombi değişmez, insan değişir.’”'],
      ['yigit', 'Ben bu hesabı hâlâ seviyorum, biliyor musunuz? Ötzi’yi hâlâ seviyorum. Ama artık kimin yazdığını biliyorum. Bir sesin bir yüzü olunca daha güzel.']],
      ipucu: 'Yiğit’in cümleleri yarın bir masanın önünde söylenebilir.',
      choices: [
        { t: '“İkinci versiyon. Ama ilk cümleyi birinciden alıyorum.”', to: 'h1d', set: 'yigit_konusma', guven: { yigit: +2 } },
        { t: '“Teşekkür ederim Yiğit. Ama bunu kendim yazmam lazım.”', to: 'h1d', set: 'yigit_konusma_yok', guven: { yigit: +1 } }] },

    h1d: { set: 'apartman', on: ['arda', 'bulent'], lines: [
      [N, 'Yiğit gülümsüyor. Kâğıdı masaya bırakıp kapıda dönüyor: “Akşam konsere geliyorum. Ustam zorla götürüyor. Kravatım yok, Arda abiden isteyeceğim.”'],
      [N, 'Yiğit gidince kapıyı açık bırakıyorsun. Merdivende Arda duruyor; elinde iki askı, iki siyah gömlek; yüzü bembeyaz.'],
      ['arda', 'Hangisi? Sağdakini ilk resitalimde giydim, yay elimden kaydı. Soldakini hiç giymedim. Uğurlu mu uğursuz mu, bilmiyorum.'],
      [N, 'İki gömlek de siyah. Belki bir düğme farkı var, belki o da yok.'],
      [N, 'Bülent Abi aşağıdan çıkıyor ve iki gömleğe uzun uzun bakıyor. “İkisini de giyme” diyor. “Siyah sahne ışığını emer, ısınırsın. Bunu kimse söylemez, elektrik şirketi bilir ama.”'],
      ['arda', 'Bu akşam o parçayı sona kadar çalacağım. Bilmen lazım. Kaçarsam sen yakala.']],
      ipucu: 'Arda’nın derdi gömlek değil. Ama gömlekten başlamak kolay.',
      choices: [
        { t: '“Soldaki. Daha önce hiçbir şey yaşanmamış olan.”', to: 'h1e', set: 'arda_sol', guven: { arda: +1 } },
        { t: '“Sağdaki. Yay bir kere kaydı, bir daha kaymaz.”', to: 'h1e', set: 'arda_sag', guven: { arda: +1 } },
        { t: '“Bülent Abi haklı. Beyaz gömlek giy.”', to: 'h1e', set: 'arda_beyaz', guven: { arda: -1 } }] },

    h1e: { set: 'sokak', on: ['ceren', 'yigit'], lines: [
      [N, 'Arda soldaki gömleği omzuna atıp kapısına çıkıyor. Kapıyı açarken iki gömleği birden düşürüyor; Bülent Abi topluyor.', 'arda_sol'],
      [N, 'Arda sağdaki gömleği göğsüne bastırıyor. “Kaymaz” diye tekrarlıyor, kendini ikna etmek ister gibi.', 'arda_sag'],
      [N, 'Arda bir an sana bakıyor. “Beyaz gömleğim yok” diyor ve kapısını kapatıyor. Bülent Abi “Bende var” diye arkasından sesleniyor.', 'arda_beyaz'],
      [N, 'Saat dörtte Tophane’desin. Dükkânın camında yeni bir kâğıt: “Cumartesi kapalıyız. Hakem heyetindeyiz. Acil arıza: Yiğit.” Altında Yiğit’in numarası kocaman yazılmış.'],
      [N, 'Telefonundaki çıkartma fotoğrafını gösteriyorsun. Yiğit plakayı not edip dosyalardan birinin üstüne zımbalıyor: “Kaçak usta, kaçak gaz.” Ceren fotoğrafa bakıp dişlerini sıkıyor.', 'g8_cikartma_foto'],
      [N, 'Yiğit yokuşun dibindeki aracı görmüş. “Çıkartmanın yarısı yok olmuş” diyor. “Biri ‘kaçak gaz’ kısmını silmiş. ‘Kaçak usta’ kalmış.” Ceren bir şey demiyor.', 'g8_cikartma_sil'],
      [N, 'İçeride tezgâh kâğıt dolu: defterin yirmi üç kırmızı sayfası, yirmi üç dosya. Yiğit her dosyaya bir numara yazıyor.', 'k7_defter_foto'],
      [N, 'İçeride tezgâh boş. Ceren defteri önüne koymuş, açmıyor, yalnızca kapağının üstünde elini tutuyor.', 'k7_defter_ozel'],
      [N, 'Ceren seni görünce başını kaldırıyor. Bir şey söylemiyor, Yiğit’e işaret ediyor: “Nur Hanım arayacak. Gaz gecesini sırayla anlatman lazım. Ben o gece yukarıdaydım, sen her yerdeydin.”', '!ceren_haberden'],
      [N, 'Ceren seni görünce kalkıp dükkânın arka tarafına geçiyor. Yiğit fısıldıyor: “Ustam sizi çağırmamı istedi. Konuşmayacak, ama Nur Hanım’a o geceyi sizin anlatmanız lazım.”', 'ceren_haberden']],
      next: 'g8sira' },

    g8sira: { set: 'sokak', on: ['yigit'], lines: [
      [N, 'Nur Hanım hoparlörde. “Her şeyi sırayla” diyor. “Heyet zamanı sever. Kim ne zaman ne yaptı?”']],
      ipucu: 'O gece önce koku vardı, en son Kaan Bey.',
      oyun: { tur: 'sira', soru: 'Gaz gecesini Nur Hanım’a sırayla anlat.', hata: 3,
        kartlar: ['Merdivende gaz kokusu başlar', 'Bina girişinde ana vana kapanır', 'Ceren gevşek rakoru sıkar', '187 şefi tutanağı yazar', 'Kaan Bey gelip “yetkisiz müdahale” der'],
        sonucMetni: { dogru: 'Nur Hanım bir süre susuyor. “Tamam” diyor. “Bunu heyette tek nefeste anlatın.”', yanlis: 'Nur Hanım bir yeri düzeltiyor: “Kaan Bey en son geldi. Bunu karıştırmayın.”' } },
      choices: [
        { t: 'Gaz gecesini sırayla anlattın.', to: 'h1f', sonuc: 'dogru', set: 'g8_sira', adim: 'k8_maske.sira', guven: { ceren: +1 } },
        { t: 'Bir yeri karıştırdın.', to: 'h1f', set: 'g8_sira_karisik' }] },

    h1f: { set: 'sokak', on: ['ceren', 'yigit'], lines: [
      [N, 'Telefon kapanınca Ceren arka taraftan çıkıyor. Elinde bir ütü ve buruşuk, beyaz bir gömlek var; ütüyü tezgâhın üstüne koyup gömleği seriyor.'],
      ['ceren', 'Babamın heyet gömleği. Bir kere giydi, kazandı. Bana büyük ama olsun.'],
      [N, 'Ceren gömleği ütülerken sen dosyaları topluyorsun. Yiğit kravatsız olduğunu hatırlayıp telaşlanıyor: “Konsere kravatla gidilir mi ustam?” Ceren “Bilmem” diyor. “Hiç gitmedim.”'],
      [N, 'Ütünün buharı dükkânı dolduruyor. Ceren bir kez dönüp sana bakıyor, sonra yine gömleğe. Bakışında bir şey var, adını koyamıyorsun.', '!ceren_haberden'],
      [N, 'Ceren tek kelime etmiyor. Ütüyü kaldırınca gömleğin üstünde ince bir yanık izi kalmış. Ceren izin üstünde parmağını gezdiriyor, sonra gömleği yine de katlıyor.', 'ceren_haberden']],
      next: 'h1g' },

    h1g: { set: 'sokak', mood: 'gece', on: ['ceren', 'yigit'], lines: [
      [N, 'Yedide Ceren minibüsün kapısını açıyor. “Maçka’ya gidiyoruz” diyor. “Bin. Arkada yer var, alet çantasının yanında.”', '!ceren_haberden'],
      [N, 'Yedide Ceren ile Yiğit minibüse biniyor. Ceren sana bakmadan kapıyı kapatıyor; Yiğit camı indirip “Taksi çağırın, biz önden gidiyoruz” diyor, mahcup.', 'ceren_haberden'],
      [N, 'Dolmabahçe’den yukarı çıkarken minibüsün radyosu kendi kendine bir klasik müzik kanalına takılıyor. Kimse kanalı değiştirmiyor.', '!ceren_haberden'],
      ['ceren', 'Babam bu yolu her cuma çıkardı. Maçka’da bir doktorun kombisine bakardı, adam hiç para vermezdi, “Kızına konser bileti” derdi. Hiç gitmedik.', '!ceren_haberden'],
      [N, 'Taksi Dolmabahçe’de trafiğe takılıyor. Önünde, iki araba ötede beyaz bir minibüs ağır ağır ilerliyor; arka camına yapıştırılmış bir boru anahtarı çıkartması var.', 'ceren_haberden'],
      [N, 'Maçka’nın yokuşunda araç duruyor. Konservatuvarın ışıkları yanmış, kapıda kalabalık birikmiş.']],
      next: 'h2c' },

    h2c: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Saat yedi buçuk, Maçka. Konservatuvarın önünde kenarlara yığılmış kar kalıntıları var. Kapıda küçük bir kalabalık: öğrenciler, anneler, birkaç yaşlı müzik sever.'],
      [N, 'Ceren kapının yanında duruyor. Tulumunun yerine lacivert bir pantolon ve ütülü bir gömlek giymiş; ellerini nereye koyacağını bilmiyor.', '!ceren_haberden'],
      [N, 'Ceren gelmiş. Kapının diğer ucunda duruyor, seni görünce başını çeviriyor ama gitmiyor.', 'ceren_haberden'],
      [N, 'Yiğit Arda’dan ödünç aldığı bir kravatla geliyor; kravat dizlerine kadar iniyor. Yiğit kravatı göstererek “Çellist kravatı” diyor. “Uzun olur.”'],
      [N, 'Selin arka sırada yerini almış, seni görünce el sallıyor.', '!k6_selin_kopar'],
      [N, 'Selin gelmemiş. Arka sırada onun için tuttuğun boş sandalye kalıyor.', 'k6_selin_kopar']],
      next: 'h2k' },

    // Ek sahne (gündelik): Yiğit'in dizine kadar inen kravatı. Karşılığı h3'te, konserde.
    h2k: { set: 'sokak', mood: 'gece', on: ['yigit', 'ceren'], soru: 'Kravatı kim bağlayacak?', lines: [
      [N, 'Yiğit kravatı boynuna dolamış ama düğümü bilmiyor. Telefonunda bir video açmış, videodaki adam çok hızlı. Yiğit videoyu üç kez başa sarmış, her seferinde başka bir düğüm çıkmış.'],
      ['yigit', 'Üç kere denedim. Bir kere fiyonk oldu, bir kere ilmik. İlmik kötü bir işaret, değil mi?'],
      [N, 'Kapıdaki görevli “Beş dakika!” diye sesleniyor. Ceren montunun cebinden bir boru kelepçesi çıkarmış, bir ona bir kravata bakıyor.']],
      ipucu: 'Bir çırağın ilk konser akşamı. Kravatı kimin bağladığını hep hatırlar.',
      choices: [
        { t: 'Kravatı sen bağla. Düz, sade bir düğüm.', to: 'h2d', set: 'g8_kravat_sen', guven: { yigit: +1 } },
        { t: 'Kravatı Ceren’e uzat: “Ustan bağlasın.”', to: 'h2d', set: 'g8_kravat_ceren' },
        { t: '“Bırak öyle kalsın Yiğit. Çellist kravatı böyle.”', to: 'h2d', set: 'g8_kravat_kalsin' }] },

    h2d: { set: 'okul', mood: 'gece', on: ['arda'], lines: [
      [N, 'Salon eski ve yüksek tavanlı; kırmızı kadife koltukların bazılarının yayı fırlamış. Kırk kişilik salonda altmış kişi var.'],
      [N, 'Ön sıradasın. Yanında bir sandalye boş, üstünde katlanmış bir program duruyor.', 'konser_evet'],
      [N, 'Ön sıradasın, yanında Ceren. Arda iki sandalyeyi programla ayırmış.', 'konser_ceren'],
      [N, 'Arka sırada oturuyorsun. Arda gelmeyeceğini düşündüğü için sana yer ayırmamış; ön sırada bir sandalye boş duruyor.', 'konser_hayir'],
      [N, 'Arda sahneye çıkıyor. Seyirciye eğiliyor, ön sıraya bakıyor ve bir saniye gülümsüyor. Gömleğinin bir düğmesi yanlış iliklenmiş.'],
      [N, 'İlk parça bilmediğin bir parça, sonra ikincisi. Salon sessiz; arka sıradan biri öksürünce herkes dönüp bakıyor.']],
      next: 'h3' },

    h3: { set: 'okul', mood: 'gece', on: ['arda', 'ceren'], lines: [
      [N, 'Yiğit arka sırada senin bağladığın düğüme arada bir dokunup kontrol ediyor. Düğüm yerinde.', 'g8_kravat_sen'],
      [N, 'Ceren kravatı bir rakor sıkar gibi iki turda bağlamıştı. Yiğit bütün konser boyunca boynunu oynatamıyor.', 'g8_kravat_ceren'],
      [N, 'Yiğit’in kravatı dizlerine kadar sarkıyor. Önündeki kadın iki kez dönüp bakıyor, sonra gülümsüyor.', 'g8_kravat_kalsin'],
      [N, 'Üçüncü parçada arka sıradan bir hapşırık geliyor; Yiğit kravatını ağzına bastırmış. Ceren dirseğiyle onu dürtüyor.'],
      [N, 'Son parça. Altı aydır duvarın arkasından duyduğun parça. Arda yayı tellerin üstüne koyup gözlerini kapatıyor.'],
      [N, 'Parça o notaya geliyor ve durmuyor. Merdivende bulunan son ölçüye geçiyor, iki ölçü daha, sonra bitiyor. Arda yayı indirip ön sıraya bakıyor.', 'nota_sen'],
      [N, 'Parça o notaya geliyor ve bir boru anahtarının ritmiyle bitiyor; Arda yayı tele üç kez, sonra bir kez daha vuruyor. Ceren yerinde doğruluyor.', 'nota_ceren'],
      [N, 'Parça o notaya geliyor ve Arda duruyor. Bu sefer duruşu bir son gibi; salon bir süre nefesini tutuyor, sonra anlıyor.', 'nota_sus'],
      [N, 'Salon ayağa kalkıyor. Ara veriliyor; ışıklar açılırken herkes kulise ya da büfeye yürüyor.']],
      ipucu: 'Bu arada kimin yanında olacağın, bu akşam kimin hatırasında kalacağını belirler.',
      choices: [
        { t: 'Kulise git. Arda’yı tebrik et.', to: 'h3b', set: 'ara_kulis', guven: { arda: +2 }, adim: 'k8_maske.konser' },
        { t: 'Ceren’in yanında kal. Konuşmasan da.', to: 'h3b', set: 'ara_ceren', guven: { ceren: +2 }, adim: 'k8_maske.konser' },
        { t: 'Sessizce çık. Yarın için bir metin yazman lazım.', to: 'h3b', set: 'ara_cik', guven: { hesap: +1, arda: -1 } }] },

    h3b: { set: 'okul', mood: 'gece', son: true, on: ['arda'], lines: [
      [N, 'Kulis daracık, bir ayna ve bir çello kılıfı. Arda seni görünce terli alnını siliyor, sonra sana sarılıyor; beklenmedik ve kısa.', 'ara_kulis'],
      ['arda', 'Ön sıraya baktım. Baktığım an çaldım. Başka türlü olmazdı.', 'ara_kulis'],
      [N, 'Ceren’in yanında, büfenin önünde duruyorsun. İkiniz de konuşmuyorsunuz. Sonra Ceren elindeki iki bardak limonatadan birini sana uzatıyor.', 'ara_ceren'],
      [N, 'Ceren bardağı uzatırken sana bakmıyor. “Babam konser sevmezdi” diyor. “Ama bunu severdi.”', 'ara_ceren'],
      [N, 'Sessizce çıkıyorsun. Maçka’nın karlı kaldırımında telefonunu açıp yarın heyette söyleyeceklerini yazmaya başlıyorsun. Salondan alkış sesi geliyor; kimin için olduğunu bilmiyorsun.', 'ara_cik'],
      [N, 'Gece yarısı telefonun titriyor. Nur Hanım: “IsıPlus ek bir dilekçe vermiş. Hesabın sahibinin kimliği yarın heyette tespit edilecek. Hazır olun.”'],
      [N, 'Nadir Bey’den bir mesaj daha, bu sefer yazılı: “Kâğıdı yırttım. Kemal’in kızı baksın. Antalya’da hava yine yirmi derece.”', 'g8_nadir_imzalama'],
      [N, 'Nadir Bey’den bir mesaj daha, bu sefer yazılı: “Düşüneceğim. Acele işe şeytan karışır.” Altında IsıPlus’ın sözleşmesinin fotoğrafı, imza yeri boş.', 'g8_nadir_sen_bil'],
      [N, 'Yarın saat onda, Beyoğlu’ndaki bir hanın üçüncü katında seni bir masa, üç hakem ve bir kapı bekliyor.']],
      gelecek: 'Hakem heyetinin kapısında kalıp kalmayacağına karar veriyorsun, Kaan Bey on beş yıllık bir fotoğrafla karşılaşıyor ve Antalya’dan beklenmedik biri geliyor.' }
  }
};
