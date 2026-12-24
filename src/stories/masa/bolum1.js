import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Mini dizi · Bölüm 1: "Bekârlar Masası"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Tohum: eski kısa hikâye (masa.js). Kuzenin Ezgi'nin nişan kahvaltısı, "Masa 7: Bekârlar", çöpçatan Nermin Teyze,
// yüzükleri kaybeden sağdıç Deniz, yüzük kutusunu kapan martı. Bölüm, Nermin Teyze'nin mikrofonda "Yeğenimle Deniz
// birlikteymiş!" demesiyle ve peçeteye yazılmış bir sahte sevgili sözleşmesiyle biter.
//
// Mekânlar: bahce (nişan kahvaltısı), oda (köşkün üst katında gelin odası), iskele (gündüz, 'bahce' ışığı),
//   sokak (sahil yolu, gündüz, 'bahce' ışığı).
// KARAKTERLER (index.js cast): deniz, nermin, toprak (düğün fotoğrafçısı, ikinci aday), ceren (Deniz'in eski sevgilisi,
//   gelinin nedimesi), ezgi (gelin, oyuncunun kuzeni). Martı Necdet bir karakter değil; anlatıcı anlatır.
// Ölçerler: deniz, toprak (iliskiler, kalp), nermin (gizli; Nermin Teyze'nin gönlü).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   mimar_sor / kart_cevir / foto_sil       oturma planına tepki
//   organizator / durust                    Deniz'e organizatör olduğunu söyledin mi
//   toprak_poz / toprak_pazarlik            (organizator) Toprak'ın sır pazarlığı
//   kol / oyala                             (durust) Nermin Teyze'ye karşı
//   ezgi_biliyor / ezgi_guldu               gelin yüzüklerin kaybolduğunu öğrendi mi
//   takas / necdet / yaklas                 martıya yaklaşım (necdet: martının adı Necdet)
//   omuz / flas / ziyafet                   kutu nasıl kurtarıldı
//   biz_bulduk / ceren_tanis / kenara       Ceren'e ilk cevap
//   cumle_pusula / kartsiz / toprak_cumle   Deniz'in nişan konuşmasına verdiğin cümle
//   madde_ask / madde_el / reddetti         peçete sözleşmesinin ilk maddesi (reddetti: yanlış anlama)

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR: m1soguk soğuk açılış (mikrofon, peçete) -> b0
//   b3c -> m1toprak fotoğrafçı Toprak ve kadrajdaki kanat (uzun konuşma) -> m1toprak2 -> m1ara iskeleye inmeden bahçede iz (ara; bahçe plakası) -> b_oda
//   b5b -> m1grup gelin odasından Ezgi ve teyzeler yazıyor (sohbet) -> b6 (süreli karar; varsayılan: geri çekil)
//   Yeni bayraklar (sonraki bölümler kullanmaz): m1_toprak_deniz / m1_toprak_sir / m1_toprak_kos
export const bolum1 = {
  start: 'm1soguk',
  gorevler: [
    { id: 'm1_yuzuk', ad: 'Yüzükleri bul', alt: 'Nişana bir saat var. Yüzükler kayıp, sağdıç paniğe kapılmış, teyzen seni bir mimarla evlendirmek üzere.',
      adimlar: [{ id: 'iz', ad: 'Bahçede yüzüklerin izini sür' }, { id: 'ezgi', ad: 'Geliniyle dürüst ol' }, { id: 'marti', ad: 'Martıyla anlaş' },
        { id: 'kutu', ad: 'Kutuyu kurtar' }, { id: 'grup', ad: 'Aile grubunu idare et' }, { id: 'cumle', ad: 'Deniz’e bir cümle ver' }], gerek: 4,
      odul: { guven: { deniz: +1 }, not: 'Deniz bunu beğendi · ipucu: Nermin Teyze bir şeyi kaçırmaz. En çok da kaçırdığını sandıklarını.' } }],
  nodes: {
    m1soguk: { set: 'bahce', mood: 'normal', soguk: true, lines: [
      [N, 'Bir mikrofon cızırdıyor. Yüz kişi kahvaltı masasında, çatallar havada.'],
      [N, 'Teyzen mikrofonu iki eliyle tutuyor ve gözleri dolu dolu, sana bakıyor.'],
      [N, 'Senin cebinde katlanmış bir peçete. Peçetede iki imza.'],
      [N, 'Üç saat önce adın bir oturma planında, küçük bir kartta yazıyordu. Masa 7.']],
      next: 'b0' },

    // Uzun, karşılıklı konuşma: fotoğrafçı Toprak ve kadrajdaki kanat.
    m1toprak: { set: 'bahce', mood: 'normal', on: ['toprak'], tepki: [
      { satir: 3, secenekler: [{ t: 'Ciddi misin?', y: 1, ifade: 'saskin', cevap: 'Fotoğrafçı hiç şaka yapmaz. Yalnızca rötuş yapar.' }, { t: '(ekrana bak)', y: 0 }, { t: 'Bakmıyordum.', y: -1, cevap: 'Bakıyordun. Yüz kırk karede kanıtım var.' }] },
      { satir: 9, secenekler: [{ t: 'Sağ ol, Toprak.', y: 1, cevap: 'Teşekkür etme. Kare benim, keşif senin.' }, { t: '(gülümse)', y: 0 }, { t: 'Masa 3 seni bekliyor.', y: -1, cevap: 'Masa 3 yirmi yıldır aynı pozu bekliyor. Bekleyebilir.' }] }],
      lines: [
      [N, 'Toprak yolunu kesiyor. Fötrü başında, makinesi boynunda, gözü yine o ciddi göz.'],
      ['toprak', 'Bu sabah yüz kırk kare çektim. Yüz otuz dokuzunda biri yanlış yere bakıyor. Hepsinde sen.'],
      [N, '“Ben mi?” diyorsun. “Nereye bakıyorum?”'],
      ['toprak', 'Yüzüklerin olmadığı yere. Kutu masadaydı, sonra yoktu. Sen o boşluğa bakıyordun.'],
      [N, 'Makinenin ekranını sana çeviriyor. Kahvaltı masası, kristal bardaklar, boş bir kadife yuva. Kenarda bulanık, beyaz bir kanat.'],
      ['toprak', 'Kanat. Bir martı. Kimse fark etmedi. Ben de şimdi fark ettim.'],
      [N, '“Neden bana gösteriyorsun?” diyorsun.'],
      ['toprak', 'Çünkü sen bakıyorsun. Bu nişanda herkes poz veriyor. Bir tek sen bakıyorsun.'],
      [N, 'Arkadan Nermin Teyze’nin sesi: “Toprak Bey! Masa 3 bekliyor!” Toprak kıpırdamıyor.'],
      ['toprak', 'Masa 3 bekler. Dayılar hep aynı pozu verir. Sen söyle, bu kareyi kime göstereyim?'],
      [N, 'Ekranın köşesinde bir saat: on biri on iki. Kanat bahçenin dibine, iskeleye doğru uzanıyor.'],
      ['toprak', 'Ya da hiç göstermeyeyim. Sır tutarım. Ama her sırrın bir fiyatı var.']],
      ipucu: 'Toprak yüzüklerin peşindeki tek ipucunu tutuyor. Onunla ne yaptığın, bu nişanda yanında kimin duracağını değiştirir.',
      choices: [
        { t: '“Deniz’e göster. Sağdıç o. Kaybeden de o.”', to: 'm1toprak2', set: 'm1_toprak_deniz', guven: { deniz: +1 } },
        { t: '“Göstermeyelim. Fiyatın ne, söyle bakalım?”', to: 'm1toprak2', set: 'm1_toprak_sir', guven: { toprak: +1 } },
        { t: 'Fotoğrafı bırak, iskeleye koş. Martılar beklemez.', to: 'm1toprak2', set: 'm1_toprak_kos' }] },

    m1toprak2: { set: 'bahce', mood: 'normal', on: ['toprak'], lines: [
      ['toprak', 'Deniz’e mi? Peki. Ama kareyi ben göstereyim. Onun yüzünü çekmek istiyorum o an.', 'm1_toprak_deniz'],
      [N, 'Toprak kareyi kilitliyor, silinmesin diye. Sonra başparmağıyla fötrünü biraz geri itiyor.', 'm1_toprak_deniz'],
      ['toprak', 'Fiyatım mı? Bir kare. Sen, gülerken, poz vermeden. Bugün değil. Bir gün.', 'm1_toprak_sir'],
      [N, 'Toprak gülmüyor ama gözünün kenarında bir şey kıpırdıyor. Fötrünü düzeltip Masa 3’e yürüyor.', 'm1_toprak_sir'],
      [N, 'Koşmaya başlıyorsun. Arkandan bir deklanşör sesi. Toprak koşan birini çekmeyi seviyor besbelli.', 'm1_toprak_kos'],
      [N, 'Bahçenin dibinde, çakıllı yolun ucunda bir şey parlıyor. Yüzük değil. Ama bir iz.']],
      next: 'm1ara' },

    // Mini oyun (ara): iskeleye inmeden bahçede bir iz.
    m1ara: { set: 'bahce', mood: 'normal', lines: [
      [N, 'İskeleye inmeden bahçeye bir kez daha bakıyorsun. Bir martı yüzük kutusunu nereden aldı, nereye götürdü?']],
      ipucu: 'Kanatlı bir hırsız yerde iz bırakmaz sanılır. Ama tüyü, kırıntısı, sesi vardır.',
      oyun: { tur: 'ara', soru: 'Martı bahçeden geçerken ne bırakmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'yol', ad: 'Çakıllı yol', t: 'Çakılların arasında beyaz bir tüy. Yanında kırmızı kadifeden minicik bir parça. Kutunun astarından.' },
          { yer: 'sag_saksi', ad: 'Sağdaki saksı', t: 'Saksının toprağında simit susamları. Biri burada kahvaltı etmiş. Biri ya da bir şey.' },
          { yer: 'sacak', ad: 'Saçak', t: 'Saçaktan bir martı çığlığı. Görünmüyor ama sesi iskeleye doğru uzaklaşıyor.' },
          { yer: 'kapi', ad: 'Kapı', bos: true, t: 'Kapının önünde Nermin Teyze’nin rugan çantası. İçinde üç ruj, iki kartvizit, yüzük yok.' },
          { yer: 'sol_tarh', ad: 'Çiçek tarhı', bos: true, t: 'Tarhta boş bir lokum kutusu. Masa 9’un çocuğu iş başında.' },
          { yer: 'sol_saksi', ad: 'Soldaki saksı', bos: true, t: 'Saksıda biri bir oturma kartı gömmüş: “Masa 7.” Senin kartın değil. Ama aynı masa.' }],
        sonucMetni: { tamam: 'Bir tüy, kadife bir parça, susamlar, bir çığlık. Hepsi aynı yönü gösteriyor: iskele.', eksik: 'Nermin Teyze çantasını aramaya geliyor. Uzaklaşıyorsun.' } },
      choices: [
        { t: 'Yüzüklerin izini sürdün.', to: 'b_oda', sonuc: 'tamam', adim: 'm1_yuzuk.iz' },
        { t: 'Bahçeye şöyle bir baktın.', to: 'b_oda' }] },

    // Mini oyun (sohbet): kutu kurtarıldıktan sonra aile grubu.
    m1grup: { set: 'sokak', mood: 'bahce', lines: [
      [N, 'Sahil yolunda nefes nefese duruyorsun. Telefonun titriyor. Bir grup: “Ezgi’nin Nişanı · Aile.” Otuz iki okunmamış mesaj.']],
      ipucu: 'Bu grupta herkes bir şey biliyor ve hiçbiri doğru şeyi bilmiyor. Ne yazdığın, nişan masasında hatırlanacak.',
      oyun: { tur: 'sohbet', kim: 'ezgi', soru: 'Aile grubu yanıyor.', akis: [
        ['ezgi', 'yüzük var mı yok mu tek kelime'],
        ['nermin', 'Ezgiciğim sakin ol. Rimelin akar.'],
        ['ezgi', 'TEK KELİME'],
        { secenek: [
          { t: 'Var.', y: 1, cevap: [['ezgi', 'ağlıyorum'], ['ezgi', 'rimel aktı teyze haklıymış']] },
          { t: 'Uzun hikâye. Bir martı var.', y: 0, cevap: [['ezgi', 'martı mı'], ['ezgi', 'neyse var mı yok mu']] },
          { t: 'Deniz’e sor.', y: -1, cevap: [['ezgi', 'DENİZ’E Mİ SORAYIM'], ['ezgi', 'kaybeden o']] }] },
        ['nermin', 'Yeğenim, mimar seni sordu. Masa 7’de yalnız oturuyor. Çok yakışıklı. Biraz kel ama yakışıklı.'],
        { secenek: [
          { t: 'Teyze, yüzükleri ben buldum. Birlikte.', y: 1, cevap: [['nermin', 'Birlikte mi? Kiminle?'], ['nermin', 'Sonra konuşuruz. Çok sonra konuşuruz.']] },
          { t: 'Kel olsun, yeter ki konuşmasın.', y: 0, cevap: [['nermin', 'Konuşmuyor zaten. Telefonunda bina çiziyor.']] },
          { t: 'Teyze, lütfen.', y: -1, cevap: [['nermin', 'Lütfen ne? Ben senin iyiliğini istiyorum.'], ['nermin', 'Bir de dişçi var Masa 4’te.']] }] },
        ['ezgi', 'damat bayılacak gibi. yüzükleri bana getirin hemen. kimse görmesin'],
        { secenek: [
          { t: 'Geliyoruz. Arka kapıdan.', y: 1, cevap: [['ezgi', 'arka kapı. tamam. seni seviyorum']] },
          { t: 'Beş dakika.', y: 0 }] }],
      sonucMetni: { iyi: 'Ezgi bir kalp atıyor. Nermin Teyze bir yüzük emojisi. Yanlış anlaşılmaya hazır bir aile.', orta: 'Grup akmaya devam ediyor. Hilmi Dayı bir sabah çiçeği resmi atıyor.', kotu: 'Grubu sessize alıyorsun. Telefon yine de titriyor.' } },
      choices: [
        { t: 'Aile grubunu idare ettin.', to: 'b6', sonuc: 'iyi', adim: 'm1_yuzuk.grup' },
        { t: 'Grubu sessize aldın.', to: 'b6' }] },

    b0: { set: 'oda', bolum: 'Bölüm 1 · Bekârlar Masası', on: [], lines: [
      [N, 'Olay şu: bugün kuzenin Ezgi nişanlanıyor. Ve teyzen Nermin seni de bu nişanda biriyle eşleştirmeye yemin etmiş.'],
      [N, 'Sabah yediden beri sesli mesaj yağıyor. Sonuncusu tam dört dakika. Son cümle: “Kırmızı giyme yavrum, mimar kırmızıdan korkuyor.”'],
      [N, 'Yediyi on geçe: “Dişçi de geliyor, dişlerini fırçala.” Yediyi yirmi geçe: “Hangisi olur bilmiyorum, ikisine de gülümse.” Yani bugünkü planın belli: Nermin Teyze’nin çöpçatanlığından sağ çıkmak.'],
      [N, 'Dolabı açıyorsun, kırmızı gömlek en önde göz kırpıyor. Elin bir an ona gidiyor, sonra mimarın titreyen hâlini hayal edip başka askıya kayıyor.'],
      [N, 'Ezgi’den tek mesaj: “Annem seni Bekârlar masasına koydu. Engel olamadım. Özür dilerim. Seni seviyorum. Gel.” Taziye mesajı bile bu kadar içten olmaz.'],
      [N, 'Ezgi’yle aynı sokakta büyüdünüz. Aynı bisiklet, aynı kaldırım, aynı yarık diz. Onun nişanına gitmemek diye bir seçenek yok.'],
      [N, 'Vapurdan inip yokuş yukarı köşke yürüyorsun. Bahçe kapısında beyaz balonlar, üstlerinde altın harflerle iki isim: Ezgi ve Bora.'],
      [N, 'Kapıda bir garson önünü kesiyor: “İsminizi alabilir miyim? Masanızı söyleyeyim.” Listede gezinen gözleri bir yerde duruyor, dudağının kenarı şüpheli şüpheli kıvrılıyor.'],
      [N, 'Neden gülüyor bu adam? Söylemiyor. Girişteki şövaleyi gösteriyor, cellat kibarlığıyla.']],
      next: 'b1' },

    b1: { set: 'bahce', on: ['nermin', 'toprak'], lines: [
      [N, 'Şövalede kocaman bir oturma planı. Teyzeler, dayılar, damadın iş arkadaşları, damadın iş arkadaşlarının çocukları. Bu gidişle kedileri de çıkacak.'],
      [N, 'Ve en köşede, kırmızı keçeli kalemle iki kere altı çizilmiş bir satır: “Masa 7: Bekârlar.” Bir kere yetmezdi tabii.'],
      [N, 'Masa 7 denize en yakın masa. Ortasında kalp biçiminde dev bir aranjman, üstüne bir de kurdele. Mesaj yeterince açık değilmiş gibi.'],
      ['nermin', 'Aa, geldin mi yavrum! Seni bilerek o masaya koydum. Sağındaki çocuk mimar, solundaki diş hekimi. İkisi de anasına düşkün.'],
      ['nermin', 'Anasına düşkün olan eşine de düşkün olur, ben bilirim. Kırk yıldır bu işi yapıyorum.'],
      [N, 'Bu da Nermin Teyze. Ezgi’nin annesi, ailenin çöpçatanı. Topuzu bugün bir karış yüksek, kolunda kırmızı rugan bir çanta.'],
      ['nermin', 'Bir de burçlarına baktırdım. Mimar Terazi, dişçi Boğa. Hangisini istersen. Ben karışmam.'],
      [N, 'Bunu iki elini göğsüne bastırarak söylüyor. Nermin Teyze’nin “ben karışmam” demesi, yangının “ben yakmam” demesi gibi bir şey abi.'],
      [N, 'Tam o sırada bir deklanşör sesi. Dönüyorsun: iki adım ötede fötr şapkalı bir adam objektifini indiriyor.'],
      ['toprak', 'Kusura bakmayın. Oturma planına bakan birinin yüzü... Bu sabah çektiğim en dürüst kare bu oldu.'],
      [N, 'Boynunda iki makine. Biri yeni ve kocaman, öbürü eski, köşeleri aşınmış, filmli. Yaka kartında tek kelime: “Fotoğraf.” Az konuşan biri belli.'],
      ['nermin', 'Toprak oğlum, düğün fotoğrafçımız. Elinden her şey gelir. Bekâr da bu arada, aklında olsun.'],
      [N, 'Bunu fısıldamıyor. Bahçenin yarısı duydu, öbür yarısı birazdan duyacak. Toprak şapkasının siperini tek parmakla kaldırıp sana bakıyor, ses etmiyor.'],
      [N, 'Gözünü senden ayırmadan “Ben burada çalışıyorum, teyzeciğim” diyor. Bu cümleyi her düğünde kurduğu belli.'],
      [N, 'Teyzen ikinizi süzüp avucuna bir şey not ediyor. Ne yazdığını görmüyorsun ama içinde senin adın var, eminsin.'],
      [N, 'Elinde Masa 7’nin isim kartı. Adının yanında altın yaldızlı minicik bir kalp. Bu kartı ne yapıyorsun?']],
      ipucu: 'Teyzene nasıl cevap verdiğin, bu bahçede seni kimin izleyeceğini belirler.',
      choices: [
        { t: '“Teyze, mimar hangisi? Göster bakalım.”', to: 'b2', set: 'mimar_sor', guven: { nermin: +1 }, toast: 'Nermin Teyze çantasını sevinçle sıktı.' },
        { t: 'Kartını sessizce “Masa 3: Aile Büyükleri” kartıyla değiştir', to: 'b2', set: 'kart_cevir', guven: { nermin: -1 }, toast: 'Bu küçük darbe gözden kaçmadı.' },
        { t: 'Fotoğrafçıya dön: “O kareyi silersin, değil mi?”', to: 'b2', set: 'foto_sil', guven: { toprak: +1 } }] },

    b2: { set: 'bahce', on: ['deniz', 'nermin?mimar_sor', 'toprak?foto_sil'], lines: [
      [N, 'Teyzen seni kolundan tutup Masa 7’ye götürüyor, mimarı parmağıyla gösteriyor. Mimar telefonunda bir bina planını büyütüp küçültüyor. Seni görmüyor bile; taşıyıcı duvar değilsin çünkü.', 'mimar_sor'],
      ['nermin', 'Bak, çalışkan. Telefonunda bile bina var. Ben sana söylemiştim.', 'mimar_sor'],
      [N, 'Kartları değiştirip aile büyüklerinin masasına oturman üç saniye sürüyor. Dördüncü saniyede Nermin Teyze kartları geri değiştiriyor. Bu sefer seninkini masaya bantlıyor, kaçarsın diye.', 'kart_cevir'],
      [N, 'Toprak ekranı sana çevirip silme tuşuna basıyor gibi yapıyor. Sonra yarım bir gülümsemeyle makineyi kapatıyor. Sildi mi, silmedi mi? Bilmiyorsun.', 'foto_sil'],
      ['toprak', 'Bu makinede silindi. Ama öbür makinede de bir tane vardı. Film silinmez. Sadece banyo edilmez.', 'foto_sil'],
      [N, 'Sonunda Masa 7’ye oturuyorsun, mimarla dişçinin arasına. Dişçi domatesi milimetrik dilimliyor, mimar peyniri cetvelle dizmiş gibi. Kahvaltı değil, mühendislik sergisi.'],
      [N, 'İkisi aynı anda “Memnun oldum” diyor, sonra aynı anda susuyor. Masada çatal sesi, bir de bebeğin mama sandalyesinden gelen eleştirel bir ses.'],
      [N, 'Mimar sana en sevdiğin binayı soruyor ve cevap veremeden kendi en sevdiğini anlatmaya başlıyor. Bir otopark. Yedi katlı, rampaları çok zarifmiş.'],
      [N, 'Dişçi her lokmadan sonra dilini dişlerinde gezdiriyor. Göz göze gelince gülümsüyor; ama sana değil, kendi dişlerine.'],
      [N, 'Masanın geri kalanı: kimsenin tanımadığı bir dayı oğlu, maç izleyen bir genç, mama sandalyesinde bir bebek. Bebeğin bekâr olduğu kesin, ötekilere Nermin Teyze kefil.'],
      [N, 'Nermin Teyze uzaktan işaret yapıyor: mimara iki başparmak, dişçiye bir. Puanlama yapıyor. Jüri tek kişilik, itiraz yok.'],
      [N, 'Sepetten sıcak bir simit alıyorsun. Yarısını yiyip öbür yarısını peçeteye sarıp cebine atıyorsun. Neden, bilmiyorsun. Ama o yarım simit bugün çok işine yarayacak.'],
      [N, 'Mimar sonunda soruyor: “Siz ne iş yapıyorsunuz?” Ağzını açtığın an telefonu çalıyor. Açıyor ve bir daha dönmüyor.'],
      [N, 'Birden biri masaya çarpıyor, sonra sandalyeye, sonra yine masaya. Lacivert ceketli, kravatı yamuk bir adam masaların arasında eğilip kalkıyor, yerde bir şey arıyor.'],
      [N, 'Ceplerini tek tek yokluyor: iç cep, arka cep, gömlek cebi. Sonra baştan, daha hızlı. Cepler çoğalacakmış gibi.'],
      [N, 'Seni görünce duruyor, gözü yakanda kart arıyor. Elinde Masa 7’nin altın kalpli isim kartı var; belli ki görevli kartı sanıyor.'],
      ['deniz', 'Organizasyondan mısınız? Ne olur evet deyin. Ben sağdıcım. Yüzükler bendeydi. Ve yüzükler kayıp.'],
      ['deniz', 'Yarım saat sonra tören var. Damat bilmiyor. Gelin bilmiyor. Bir tek ben biliyorum ve ben şu an bayılmak üzereyim.'],
      [N, 'Bir peçeteyi farkında olmadan katlamaya başlıyor. Parmaklarının arasında küçük bir kayık beliriyor. Elleri onun yerine sakinleşmeye çalışıyor.'],
      [N, 'Mimar telefonundan, dişçi bıçağından başını kaldırıyor. Masa 7’nin bütün ilgisi ilk kez aynı yerde. Otopark rampası bile bu kadar ilgi görmedi.'],
      [N, 'Arkada Nermin Teyze’nin sesi yükseliyor; seni arıyor. Deniz bir sana bakıyor, bir sesin geldiği yöne; ne diyeceksin?']],
      ipucu: 'Küçük bir yalan seni yüzüklerin peşine, dürüstlük Nermin Teyze’nin kucağına götürür. İkisinin de bir bedeli var.',
      choices: [
        { t: '“Evet, organizasyondanım. Sakin olun, hallederiz.”', to: 'b3a', set: 'organizator', guven: { deniz: +1 } },
        { t: '“Hayır, ben de davetliyim. Ama aramanıza yardım ederim.”', to: 'b3b', set: 'durust', guven: { nermin: +1 } }] },

    b3a: { set: 'bahce', on: ['deniz', 'toprak'], lines: [
      [N, 'Yirmi dakikadır “organizatör” diye dolaşıyorsun ve herkes inanıyor. Sebep: kararlı yürüyüşün. Hayatta özgüvenle yürüyen herkes bir şeyin sorumlusu sanılır.'],
      [N, 'Üç garsona talimat verdin. Biri çayları sağdan dağıtıyor, öbürü reçelleri kapaklı getiriyor. Üçüncüsü kim olduğunu sormaya cesaret edemedi. Bu da başarı.'],
      [N, 'Çiçekçiyi bile azarladın: kalp aranjmanı “biraz fazla kalp” olmuş. Çiçekçi özür diledi. Neden diye kimse sormadı, en çok da sen.'],
      ['deniz', 'İnanılmazsınız. Bu kadar sakin olabilen birini ilk kez görüyorum. Ben hayatımda hiçbir şeyi bu kadar sakin aramadım.'],
      [N, 'Deniz arkanda yürüyor, elleri ceplerinde aynı yolculuğu yüzüncü kez yapıyor. Masaların altına, saksıların arasına, hatta tatlı büfesindeki üç katlı pastanın arkasına bakıyorsunuz.'],
      ['deniz', 'Haritacıyım ben, biliyor musunuz? Bu şehrin her sokağının yerini bilirim. Bir tek kendi cebimdeki şeyin yerini bilmiyorum.'],
      [N, 'Bunu söylerken gülümsemeye çalışıyor ama gülümseme yarıda kalıyor. Elindeki peçete kayık artık bir kayıktan çok, fırtına görmüş bir yaprağa benziyor.'],
      [N, 'Bir garson börek tepsisiyle önünü kesiyor: “Bunlar nereye?” “Masa 7’ye.” Masa 7 o sabah bütün böreklerin yarısını yiyor; dayı oğlu da nihayet bir şeye ilgi gösteriyor.'],
      [N, 'Damadın annesi çayların neden açık geldiğini soruyor. “Gelin tarafının geleneği.” Kadın bunu küçük bir deftere not ediyor. Bu bahçede herkesin bir defteri var galiba.'],
      [N, 'Pasta büfesinin yanında biri seni bekliyor: fötr şapka, iki makine, göğsünde kavuşturulmuş kollar.'],
      ['toprak', 'Organizasyon firmasının bütün çalışanlarını tanırım. Üç yıldır aynı düğünlerdeyiz. Siz o firmadan değilsiniz.'],
      [N, 'Deniz duymasın diye alçak sesle söylüyor. Deniz o sırada pastanın örtüsünü kaldırmış, altına bakıyor. Yüzükler pastanın altından tünelle mi kaçacaktı?'],
      ['toprak', 'Merak etmeyin, söylemem. Ama bir şartım var. Bu sabah herkes gülümsedi. Kimse gerçekten gülmedi. Benim bir tane gerçek gülüşe ihtiyacım var.'],
      [N, 'Şapkasının altında saçları dağınık, kirpikleri uzun. Yüzünde, kimseye anlatmadığı bir şakayı hatırlayan birinin ifadesi var.'],
      ['toprak', 'Üç yüz düğün çektim. Herkesin bir rolü var. Gelin heyecanlı, damat terli, teyze çöpçatan. Siz bugün rol değiştiren tek kişisiniz. Bu ilgimi çekti.'],
      [N, 'Deniz pastanın altından başını çıkarıyor: “Burada da yok!” Toprak el sallıyor. Deniz ne yapacağını bilemeyip yarım bir selam veriyor; asker selamıyla veda arası.'],
      [N, 'Toprak eski makinesini kaldırıyor; vizörün arkasında tek bir gözü kalıyor ve o göz sana kilitleniyor. Üçten geriye saymaya başlıyor: “Üç, iki...”']],
      ipucu: 'Toprak’ın objektifine ne verirsen, o da sana aynısını verecek.',
      choices: [
        { t: 'Gül. Gerçekten. Sebebini sonra düşünürsün.', to: 'b3c', set: 'toprak_poz', guven: { toprak: +1 } },
        { t: 'Elini objektifin önüne koy: “Sırrımın fiyatı bu kadar ucuz değil.”', to: 'b3c', set: 'toprak_pazarlik', toast: 'Toprak makinesini indirdi. Merakla.' }] },

    b3b: { set: 'bahce', on: ['nermin', 'deniz'], lines: [
      [N, 'Birlikte masaların altına bakıyorsunuz. Masa 9’un altında gizli gizli lokum yiyen bir çocuk size sus işareti yapıyor. Bu bahçede herkesin bir sırrı var.'],
      ['deniz', 'Teşekkür ederim. Gerçekten. Organizasyondan olmamanız daha iyi oldu galiba. Organizasyondakiler bana bakıp başlarını sallıyordu.'],
      [N, 'Tam o sırada arkanızda tanıdık bir ses yükseliyor; o sesi bir kilometre öteden, rüzgâr ters eserken bile tanırsın.'],
      ['nermin', 'Aaa! Tanışmışsınız bile! Deniz oğlum, bu bizim yeğen. Yemek yapar, araba kullanır, üstelik burcu da seninkine uyuyor, baktırdım.'],
      ['deniz', 'Teyzeciğim, şu an bir yüzük krizinin ortasındayız, acaba...'],
      ['nermin', 'Yüzük mü? Maşallah, hemen yüzük konuşmaya başlamışsınız!'],
      [N, 'Deniz’in yüzü kravatının rengini alıyor; ağzını açıp kapatıyor. Elindeki peçete kayık avucunun içinde ezilmiş, batmış.'],
      [N, 'Nermin Teyze rugan çantasını kolunun altına sıkıştırıyor. Çanta tuhaf biçimde şişkin; içinde bir tuğla, ya da tuğla büyüklüğünde bir sır var gibi.'],
      ['nermin', 'Ben sizi rahat bırakayım. Ama yavrum, mimarı da unutma. Bir kapı kapanırsa öbürü açılır. Benim elimde bir sürü kapı var.'],
      [N, 'Fermuar bir an aralanıyor: içeride küçük, kalın, köşeleri kıvrılmış bir defter. Teyzen fark edip fermuarı hızla çekiyor. Casus gibi.'],
      [N, 'Teyzen gidiyor ama aslında gitmiyor. Beş adım ötede bir palmiyenin arkasında. Yaprakların arasından iki göz ve bir topuz. Dünyanın en kötü kamuflajı.'],
      [N, 'Deniz palmiyeye bakmamaya çalışıyor, o yüzden her yere bakıyor: çimene, göğe, senin ayakkabılarına. Palmiyeye bakmamanın en dikkat çekici yolu bu.'],
      ['deniz', 'Teyzen benim annemi de tanıyor mu? Çünkü bu iş annemin kulağına giderse annem kına gecesine gelinlikle gelir.'],
      [N, 'Deniz yavaşça doğruluyor ama dizlerindeki çimenleri silkelemiyor bile.'],
      ['deniz', 'O hâlâ bize bakıyor, değil mi? Palmiyeye bakmadan söyleyin. Ne yapacağız?']],
      ipucu: 'Teyzene oyun mu oynayacaksın, yoksa onu oyundan mı çıkaracaksın? İkisi de Deniz’i başka biçimde şaşırtır.',
      choices: [
        { t: 'Deniz’in koluna gir: “Teyze haklı. Gel, yüzüklere iskelede bakalım.”', to: 'b3c', set: 'kol', guven: { deniz: +1, nermin: +1 } },
        { t: 'Palmiyeye seslen: “Teyze, mimar seni çağırıyor!”', to: 'b3c', set: 'oyala', guven: { deniz: +1, nermin: -1 } }] },

    b3c: { set: 'bahce', on: ['deniz', 'toprak?organizator'], lines: [
      [N, 'Gülüyorsun, neden bilmeden; fötrün altındaki o ciddi göz yüzünden. Deklanşör çıt ediyor. Toprak makineyi indirip sana bakıyor. Bu sefer o da gülüyor.', 'toprak_poz'],
      ['toprak', 'Tamam. Sırrınız bende. Bu kare de. İkisini de iyi saklarım.', 'toprak_poz'],
      [N, 'Elini objektifin önüne koyuyorsun. Toprak donup makineyi indiriyor. İlk kez biri ona hayır demiş gibi bakıyor; şaşkın ve biraz hayran.', 'toprak_pazarlik'],
      ['toprak', 'Peki. Pazarlık edelim o zaman. Ama uyarayım: ben sabırlıyımdır. Bir kare için bazen bütün bir düğünü beklerim.', 'toprak_pazarlik'],
      [N, 'Deniz’in koluna giriyorsun. Deniz koluna, üstüne kelebek konmuş gibi bakıyor. Sonra kolunu hiç kımıldatmadan yürüyor, porselen taşır gibi.', 'kol'],
      [N, 'Palmiyenin arkasındaki hışırtı kesiliyor, topuz yaprakların arasından mimarın masasına doğru süzülüyor. Deniz sana saygıyla karışık korkuyla bakıyor.', 'oyala'],
      ['deniz', 'Sen tehlikeli birisin. Bunu iyi anlamda söylüyorum. Sanırım.', 'oyala'],
      [N, 'Köşke doğru yürüyorsunuz: bir sağdıç ve bir yabancı, ikisi de saksıların dibine bakıyor. Bahçede daha ilginç bir şey olmuyor; herkes size bakıyor.'],
      [N, 'Masa 3’te büyük dayın kaşığını durdurup seni Deniz’le görünce kaşlarını kaldırıyor. Halan ona dirsek atıyor. Aile içi haber ajansı faaliyette.'],
      [N, 'Bahçe kapısında öbür teyzen sizi çekiyor. Akşama kadar bu fotoğraf aile grubunda, altında üç kalp ve bir yüzük.'],
      [N, 'Deniz çimende bir parıltı görüp eğiliyor: şişe kapağı. Hayal kırıklığıyla bakıp cebine koyuyor. Neden cebine? Bu adamın cepleri kara delik.']],
      next: 'm1toprak' },

    b_oda: { set: 'oda', on: ['ezgi'], lines: [
      [N, 'İskeleye giden yol köşkün yan kapısından geçiyor. Kapının önünden geçerken yukarıdan biri adını sesleniyor: Ezgi, pencereden beline kadar sarkmış, bir eli saçında.'],
      [N, 'Deniz’in koluna girdiğini gören Nermin Teyze palmiyenin arkasından çıkıp alkışlıyor. Merdivene kadar duyuyorsunuz. Tek kişilik ayakta alkış.', 'kol'],
      [N, 'Nermin Teyze palmiyenin arkasından fırlayıp mimara doğru koşuyor. Mimar kimsenin onu çağırmadığını söyleyene kadar siz çoktan merdivenlerdesiniz.', 'oyala'],
      [N, 'Deniz’in elleri ceplerinde. Toprak’ın şartını ona anlatmadın. Toprak pasta büfesinin yanında bir şey yazıyor.', 'organizator'],
      [N, 'Yukarı çıkıyorsun, Deniz merdivenin başında kalıyor; nişan günü sağdıcın gelinin odasına girmesi uğursuzlukmuş. Bunu da, tahmin edersin, Nermin Teyze söylemiş.'],
      [N, 'Oda allak bullak. Yatakta üç çift ayakkabı, aynanın önünde tepsi dolusu toka. Ezgi’nin bir gözünde sürme var, öbüründe yok. Yüzü iki karar arasında kalmış.'],
      [N, 'Nişan elbisesinin fermuarı sırtının ortasında takılı kalmış. Ezgi bir eliyle fermuarı, öbür eliyle Bora’dan on bir cevapsız arama gösteren telefonunu tutuyor.'],
      [N, 'Fermuarı yukarı çekiyorsun. Ezgi derin bir nefes alıp aynada kendine kaşlarını çatıyor; çocukken de böyle yapardı, ağlamamak için önce kızardı.'],
      ['ezgi', 'Annem beni deli edecek. Sabahtan beri herkesi evlendirmeye çalışıyor. Garsonu bile sorguya çekti. Bugün asıl hedef sensin, haberin olsun.'],
      ['ezgi', 'Bir de Bora’nın yüzü bembeyaz. Sağdıcı bir yerlere kaybolmuş, telefonlarına çıkmıyor. Sen bir şey biliyor musun?'],
      [N, 'Kapının aralığından Deniz’in yüzü görünüyor; başını hızlı hızlı iki yana sallıyor ve dudakları tek bir kelime söylüyor: “Söyleme.”'],
      [N, 'Ezgi aynadan sana bakıyor. Kuzenini bilirsin; çocukken bir çikolatayı bile ondan saklayamazdın. Sürmeli gözü kısılıyor, sürmesiz gözü de dayanışma içinde ona katılıyor.'],
      ['ezgi', 'Bir şey oluyor. Yüzünden okuyorum. Ayakkabılarımın üçünü de giyip bütün bahçeyi dolaşmadan söyle.']],
      ipucu: 'Gelin bir şey bilirse dünya değişir. Bilmezse de değişir, sadece daha geç.',
      choices: [
        { t: 'Gerçeği söyle: “Yüzükler kayıp. Ama bulacağız.”', to: 'b_merdiven', set: 'ezgi_biliyor', adim: 'm1_yuzuk.ezgi', toast: 'Ezgi sürme kalemini düşürdü.' },
        { t: 'Onu güldür: “Annen beni dişçiyle evlendirecek. Asıl kriz o.”', to: 'b_merdiven', set: 'ezgi_guldu', guven: { deniz: +1 } }] },

    b_merdiven: { set: 'oda', on: ['deniz'], lines: [
      [N, 'Ezgi gerçeği duyuyor, bir şey demiyor. Sürme kalemini alıp öbür gözünü de çekiyor; eli titremiyor. “Bulun. Ben gülümsemeye devam ederim.”', 'ezgi_biliyor'],
      [N, 'Ezgi öyle gülüyor ki sürmesi akıyor. Gülerken durup sana bakıyor: “Bir şey saklıyorsun. Neyse. Bugün benim günüm.”', 'ezgi_guldu'],
      [N, 'Merdivenin başında Deniz duvara yaslanmış bekliyor; elinde yeni bir peçete var ve bu sefer kayık değil, bir uçak katlamış.'],
      ['deniz', 'Peçete katlamak sinirlerime iyi geliyor. Annem öğretti. Bir uçak, bir kayık, bir de kuğu. Kuğu en zoru. Onu ancak çok kötü günlerde yapıyorum.'],
      [N, 'Uçağı sana uzatıyor; kanatlarından biri biraz eğri. Merdivenlerden inerken uçağı cebine, yarım simitin yanına koyuyorsun; cebin yavaş yavaş bir hatıra kutusuna dönüşüyor.'],
      [N, 'Uçağın kanadında Deniz’in küçük harfleriyle bir şey yazılı: “Acil durum çıkışı: sağda.” Gülümsüyorsun; Deniz bunu görüyor ve hemen başka tarafa bakıyor.'],
      [N, 'Merdivenin ortasındaki pencereden bahçe görünüyor: Masa 7, çiçek kemeri, palmiye. Ve tülün ardında, kolunda nedime kurdelesiyle, bahçeyi bir dürbün gibi tarayan biri.'],
      [N, 'Deniz pencereye bakınca bir basamak geri çekilip sırtını duvara yapıştırıyor; görünmez olabilirmiş gibi. Olamıyor tabii ki, lacivert ceket duvarla pek uyumlu değil.'],
      ['deniz', 'Ceren. Ezgi’nin nedimesi. Benim de iki yıl öncemin her şeyi. Bugün geleceğini biliyordum. Yüzükleri onun yüzünden kaybetmedim. Ama yardımı da olmadı.'],
      ['deniz', 'Ayrılırken “Sen hep bir şeyleri kaybedeceksin, Deniz” demişti. Bugün yüzükleri bulamazsam haklı çıkacak. Bunu kaldıramam.'],
      [N, 'Bunu söylerken gülmeye çalışıyor ama gözleri gülmüyor. Kravatını yine sıkıyor; iskelede gevşetecek, ama bunu henüz bilmiyor.'],
      [N, 'Merdivenin dibindeki yan kapı aralık ve ardında iskeleye inen taş basamaklar, basamakların ucunda deniz var. Rüzgâr yosun ve tuz kokusu getiriyor.'],
      ['deniz', 'Hadi. Kutuyu en son iskelede gördüm. Yanımda biri olursa bakmaya cesaretim var.'],
      [N, 'Elini kapının koluna koyuyor ve açmadan önce sana dönüyor, sanki izin istiyor. İlk basamak yosunlu ve kaygan; kim önce inecek?']],
      next: 'b4' },

    b4: { set: 'iskele', mood: 'bahce', on: ['deniz'], lines: [
      [N, 'İskele bahçenin dibinde, denizin üstüne uzanan eski tahtalardan bir dil. Tahtaların arasından suyun yeşili görünüyor ve bir motor geçerken iskele hafifçe sallanıyor.'],
      [N, 'Ezgi’nin odasından çıkarken arkandan bağırdığını hâlâ duyuyorsun: “Bulamazsanız ikinizi de ben öldürürüm.” Deniz bunu bir iltifat gibi karşılıyor; bugün bundan iyisini duymadı.', 'ezgi_biliyor'],
      [N, 'Ezgi’nin kahkahası merdivenlerde peşinizden geliyor. Deniz sana dönüp “Hayatımı kurtardınız” diyor; henüz değil, ama sesindeki minnet gerçek.', 'ezgi_guldu'],
      ['deniz', 'Kutuyu en son burada çıkarmıştım. Konuşmamı prova ediyordum. Kutuyu iskelenin babasına koydum, kâğıtlarıma baktım, sonra bir martı...'],
      [N, 'Cümlesini bitirmiyor ve bakışını takip ediyorsun.'],
      [N, 'Deniz ceplerine son bir kez bakıyor: konuşma kartları, anahtarlık, bir parça ip. Yüzük yok ama hırdavatçı açacak kadar malzeme var.'],
      [N, 'İskelenin ucundaki demir babada kocaman, gri sırtlı, sarı gözlü bir martı. Gagasında lacivert kadife bir kutu. Size bakıyor. Hiç de suçlu görünmüyor.'],
      ['deniz', 'Yok artık. Olamaz. Bir martı. Bütün bu sabah bir martı yüzünden mi?'],
      [N, 'Martı başını yana yatırıyor ve kutuyu bırakmıyor. Tek ayağının üstünde, hiçbir acelesi olmayan biri gibi bekliyor; sanki fidye pazarlığına hazırlanıyor.'],
      ['deniz', 'Kriz anında “siz” demek çok zor. Sen diyebilir miyim? Sen martılarla konuşmayı bilir misin?'],
      [N, 'Sesi titriyor ama gözleri gülüyor ve kravatını gevşetiyor. Onu sabahtan beri ilk kez rahatlamış gördüğün an bu; bir martı sayesinde.'],
      [N, 'Cebindeki yarım simidin susamlarına parmakların değiyor. Martının sarı gözü de tam o cebe bakıyor. Bu kuşun burnu gümrük köpeği gibi.'],
      [N, 'İskelenin tahtaları güneşte ısınmış, aralarından su şıpırdıyor. Uzakta bir vapur düdük çalıyor; martı ona bile dönüp bakmıyor, işine çok odaklanmış.'],
      ['deniz', 'Bu kutu için üç gün dükkân dolaştım. Yüzükleri Bora seçti, ben sadece taşıyacaktım. Tek bir işim vardı. Tek bir.'],
      [N, 'Sesi kırılıyor, konuşma kartlarından biri tahtaya düşüyor. Martı karta, sonra kutuya bakıp kutuyu tercih ediyor. Edebiyattan anlamıyor.'],
      [N, 'Rüzgâr bir kez daha esiyor ve martı tüylerini kabartıyor; kutu gagasında bir sağa, bir sola sallanıyor. Ne yapacaksın?']],
      ipucu: 'Martılar pazarlığa açıktır. Ama ad koyduğun bir şeyle pazarlık etmek daha zordur.',
      choices: [
        { t: 'Martıya simidi uzat, takas teklif et', to: 'b5', set: 'takas', adim: 'm1_yuzuk.marti', guven: { deniz: +1 } },
        { t: 'Deniz’e: “Önce ona bir isim koy. İnsan adını bildiği şeyden korkmaz.”', to: 'b5', set: 'necdet', adim: 'm1_yuzuk.marti', guven: { deniz: +1 } },
        { t: 'Tahtaların üstünde ağır ağır, sessizce martıya yaklaş', to: 'b5', set: 'yaklas', toast: 'Tahtalardan biri gıcırdadı.' }] },

    b5: { set: 'sokak', mood: 'bahce', on: ['deniz', 'toprak'], lines: [
      [N, 'Simidi uzatıyorsun. Martı simide, sana, yine simide bakıyor. Kutuyu bırakacak gibi oluyor. Sonra hem simidi hem kutuyu alıp havalanıyor. Martılar pazarlığa açık ama dürüst değil.', 'takas'],
      [N, 'Deniz düşünüyor. “Necdet. İlkokul müdürümüzün adı. O da her şeyimizi elimizden alırdı.” Martı adını duyunca kutuyla havalanıyor. Galiba beğenmedi.', 'necdet'],
      [N, 'Üçüncü tahtada bir gıcırtı çıkıyor; martı sana, sen martıya bakıyorsun. Dördüncü tahtada martı havalanıyor ve kutu hâlâ gagasında.', 'yaklas'],
      [N, 'Martı bahçe duvarını aşıp sahil yoluna iniyor. Koşuyorsunuz. Deniz’in ceketinin etekleri uçuşuyor; süper kahraman pelerini gibi, ama daha terli.'],
      [N, 'Sahil yolunda bir simitçi, iki balıkçı, kaynayan bir çaydanlık. Martı bir sokak lambasının tepesinde, kutu gagasında sallanıyor.'],
      [N, 'Simitçi amca kollarını kavuşturmuş: “O martı her cumartesi bir şey çalar. Geçen hafta bir gelinin duvağını götürdü. Duvak hâlâ şu çatıda.”'],
      [N, 'Başını kaldırıyorsun; karşı apartmanın çatısında, antenin ucunda beyaz bir tül rüzgârda dalgalanıyor. Martının belli ki bir koleksiyonu var.'],
      [N, 'Arkanızdan Toprak koşuyor, iki makinesi göğsünde zıplıyor. Nefes nefese ama şapkası başında. Bu şapka yerçekimine kafa tutuyor.'],
      ['toprak', 'Bahçeden koşarak çıktığınızı gördüm. Düğün fotoğrafçısının bir kuralı vardır: biri koşuyorsa peşinden gidersin. Ya bir hikâye vardır ya bir kaza.'],
      ['deniz', 'İkisi de var. Siz kimsiniz?'],
      ['toprak', 'Fotoğrafçı. Siz de kayıp yüzüklerin sağdıcısınız. Sabahtan beri ceplerinizi yoklayışınızı çekiyorum. Güzel bir seri oldu. On iki kare.'],
      [N, 'Deniz’in çenesi kasılıyor. Toprak bunu fark edip şapkasının gölgesinden gülümsüyor, sonra sana dönüp göz kırpıyor; Deniz bunu da fark ediyor.'],
      [N, 'Sen ikisinin arasındasın: biri lacivert ceketli ve terli, öbürü fötrlü ve hiç acelesi yok. Martı yukarıdan bakıyor; kimin kazanacağına bahse girmiş gibi.'],
      [N, 'Martı lambanın tepesinde kanat çırpıyor ve kutu bir an gagasından kayıyor, sonra yine tutuluyor. Balıkçılardan biri maç izler gibi “Ooo” diyor.'],
      [N, 'Deniz ceketini çıkarıp sana uzatıyor, vazgeçip geri alıyor, yine uzatıyor. Sabahtan beri en tutarlı hâli.'],
      ['toprak', 'Bir önerim var ama beğenmeyeceksiniz. İkiniz de. Önce siz söyleyin.'],
      [N, 'Lamba yüksek ama ulaşılmaz değil; biri tırmanmalı, biri martının dikkatini dağıtmalı. Kim, nasıl?']],
      ipucu: 'Kimi yanına alırsan, yüzükler onunla birlikte bulunmuş sayılacak. Bu sahne bütün düğün boyunca anlatılacak.',
      choices: [
        { t: 'Deniz’in omzuna çık: “Eğil. Sağdıçlar bunun için var.”', to: 'b5b', set: 'omuz', adim: 'm1_yuzuk.kutu', guven: { deniz: +1 } },
        { t: 'Toprak’a dön: “Flaşın var mı? Biraz ışık gösterisi yapalım.”', to: 'b5b', set: 'flas', adim: 'm1_yuzuk.kutu', guven: { toprak: +1 } },
        { t: 'Simitçinin bütün simitlerini satın al ve kaldırıma diz', to: 'b5b', set: 'ziyafet', adim: 'm1_yuzuk.kutu', toast: 'Sahil yolu birden martıyla doldu.' }] },

    b5b: { set: 'sokak', mood: 'bahce', on: ['deniz', 'toprak'], lines: [
      [N, 'Deniz lambanın dibinde eğiliyor ve sen omzuna çıkıyorsun; ikiniz de sallanıyorsunuz. Deniz dişlerinin arasından “Haritada bu kadar eğim yoktu” diye söyleniyor.', 'omuz'],
      [N, 'Parmakların kutuya değince martı gagasını açıyor, kutu avucuna düşüyor. Deniz seni indirirken belini bir an fazla tutuyor. Sonra hemen bırakıp ceketinin düğmesiyle uğraşıyor; düğme birden çok ilginç olmuş.', 'omuz'],
      [N, 'Toprak eski makinesini indirip yenisini kaldırıyor ve flaşın başını martıya çeviriyor. “Gülümse” diyor, “kuşlar da albüme girer.”', 'flas'],
      [N, 'Flaş patlıyor, martı irkilip gagasını açıyor. Kutu havada bir yay çizip Toprak’ın uzattığı fötrün içine düşüyor. Toprak şapkayı tepsi gibi sunuyor. Servis dahil.', 'flas'],
      [N, 'Deniz flaşın beyazlığından gözlerini kırpıştırarak “Bunu ben de yapabilirdim” diyor. Kimse ona flaşı olup olmadığını sormuyor; kibarlık bazen sessizliktir.', 'flas'],
      [N, 'Simitçiden kırk simit alıp kaldırıma birer karış arayla diziyorsun. On saniye içinde sahil yolu martı kaynıyor; bir martı düğünü.', 'ziyafet'],
      [N, 'Lambadaki martı dayanamıyor; gagası açgözlülükten açılıyor ve kutu tam ayaklarının dibine düşüyor. Simitçi günün cirosunu tamamlamış biri olarak tezgâhını kapatıyor, balıkçılar alkışlıyor.', 'ziyafet'],
      [N, 'Martı lambanın tepesinden kutusuz kalmış bakıyor. Deniz el sallıyor: “Hoşça kal Necdet.” Martı bir kez bağırıyor. Veda mı, tehdit mi?', 'necdet'],
      [N, 'Balıkçılardan biri: “Necdet kırk yıldır bu sahilde. Babası da buradaydı; o da gelinlerden çalardı.” Martıların da aile geleneği varmış.', 'necdet'],
      [N, 'Çay ocağından bir çırak koşup iki çay uzatıyor: “Tebrikler abla, tebrikler abi!” Kime ne dediğini karıştırarak. Parasını almıyor; gösteri bedava.'],
      [N, 'Kutu elinde; lacivert kadife, avucunun içinde küçük ve ılık. Deniz’in nefesi ensende.'],
      ['deniz', 'Sen bir harikasın. Bir dakika. Açma. Ben açayım. Hayır, sen aç. Benim ellerim titriyor.'],
      ['toprak', 'Açılış anını çekeyim mi? Bu tür anlar ya çok güzel olur ya da hiç olmaz.'],
      [N, 'Kapağı kaldırıyorsun. Deniz nefesini tutuyor, Toprak deklanşöre basmıyor; parmağı düğmenin üstünde bekliyor.'],
      [N, 'Kutu boş. Kadife yuvalarda iki yüzüğün izi var ama yüzükler yok; yerlerinde dörde katlanmış küçük bir kâğıt duruyor.'],
      [N, 'Kâğıt ince, pembe, köşesinde minicik bir gül kabartması var; Nermin Teyze’nin her bayram gönderdiği kartlar da bu kâğıttan. Bir de hafif bir parfüm kokuyor: menekşe.'],
      [N, 'Kâğıtta yuvarlak, süslü bir el yazısıyla tek bir cümle var: “Burada değil. Bahçeye dönün. İkiniz birlikte. N.”'],
      ['deniz', 'N. N kim? N... Hayır. Hayır, olamaz.'],
      ['toprak', 'Ben bu el yazısını tanıyorum. Geçen ay bana da böyle bir not gelmişti. Sizinle ilgili değil tabii. Başka biriyle.'],
      [N, 'Toprak bunu söylerken fötrünü başına geri geçirip gözlerini kaçırıyor. Kiminle, ne zaman? Sormaya fırsat kalmıyor; bahçeden tören müziğinin ilk notaları geliyor.']],
      next: 'm1grup' },

    b6: { set: 'bahce', on: ['deniz', 'nermin', 'ceren'], lines: [
      [N, 'Bahçeye dönüyorsunuz: önde boş kutu ve kâğıdı mahkeme kararı gibi havada tutan Deniz, arkada sen, en arkada ikinizi çeken Toprak. Mini geçit töreni.'],
      [N, 'Bahçede tören müziği başlamış. Nermin Teyze çiçek kemerinin yanında, rugan çantası kolunda, hiçbir şey olmamış gibi limonata içiyor; masumiyetin heykeli.'],
      ['nermin', 'Aaa, neredeydiniz? İskelede mi? Ne güzel. Rüzgâr ikinizin de saçını aynı yöne yatırmış.'],
      [N, 'Çantasının fermuarı yarı açık ve arasından lacivert kadife bir kese görünüyor.'],
      ['nermin', 'Yüzükler mi? Ben onları saklıyordum yavrum. Deniz ceketini sandalyeye astı, kaybolmasın dedim. Kutuyu da boş boş ortada durmasın diye iskeleye koydum. Martıyı ben mi çağırdım?'],
      [N, 'Deniz keseyi açıyor: iki yüzük. Omuzları bir karış iniyor. Nermin Teyze saatine bakıyor; tören beş dakika sonra. Zamanlama kusursuz.'],
      [N, 'Pencereden Ezgi’nin başı uzanıyor ve kesenin Deniz’in elinde olduğunu görünce iki elini birden göğe kaldırıyor.', 'ezgi_biliyor'],
      [N, 'Nermin Teyze bardağını bırakıp ikinizin yakasını düzeltiyor; önce Deniz’inkini, sonra seninkini. Bir terzinin prova sırasında yaptığı gibi; ölçü alıyor.'],
      ['nermin', 'Bakın ne güzel, aynı renk giymişsiniz. Ben demiştim, bu bir işaret.'],
      [N, 'Aynı renk giymediniz. Ama Nermin Teyze bir şeye işaret dediyse, o şey artık resmen bir işarettir.'],
      [N, 'O sırada arkanızdan topuk sesleri geliyor. Uzun, bakır renkli saçlı, koluna nedime kurdelesi bağlı biri yaklaşıyor ve Deniz’in kolu kaskatı kesiliyor.'],
      ['ceren', 'Deniz. Yüzükleri yine mi kaybettin? Hiç değişmemişsin. Üniversitede de anahtarlarını buzdolabında bulurduk.'],
      [N, 'Ceren gülerek söylüyor ama gülüşü gözüne ulaşmıyor. Deniz’in yakasındaki bir ipliği alıp yere atıyor. Hâlâ hakkı varmış gibi.'],
      [N, 'Deniz kımıldamıyor. Elindeki kadife keseyi o kadar sıkı tutuyor ki parmak boğumları beyazlamış.'],
      [N, 'Ceren; Ezgi’nin üniversiteden arkadaşı, bugünün nedimesi. Ve Deniz’in yüzünden anlaşıldığı kadarıyla, onun geçmişinden kalan en zor sayfa.'],
      ['ceren', 'Sen kimsin? Organizasyondan mı? Deniz’e yardım etmen çok tatlı. Herkes eder. Bir süre.', 'organizator'],
      ['ceren', 'Sen kimsin? Deniz’in yeni bir arkadaşı mı? Çok tatlı. Herkes ona yardım eder. Bir süre.', 'durust'],
      [N, 'Ceren gözlerini Deniz’in elinden sana, sonra parmaklarındaki susamlara kaydırıyor ve bir kaşı yavaşça kalkıyor. Ne diyeceksin?']],
      sure: 9,
      ipucu: 'Ceren’e verdiğin ilk cevap, onun bütün düğün boyunca sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Deniz’in yanına geç: “Kaybetmedi. Birlikte bulduk.”', to: 'b6b', set: 'biz_bulduk', guven: { deniz: +1 } },
        { t: 'Elini uzat, gülümse: “Ben gelinin kuzeniyim. Memnun oldum.”', to: 'b6b', set: 'ceren_tanis', guven: { nermin: +1 } },
        { t: 'Hiçbir şey deme. Geri çekil, Toprak’ın yanına git.', to: 'b6b', set: 'kenara', varsayilan: true, guven: { toprak: +1 } }] },

    b6b: { set: 'bahce', on: ['deniz', 'ceren?!kenara', 'toprak?kenara'], lines: [
      [N, 'Ceren’in kaşı bir milim daha kalkıyor. “Birlikte mi?” Kelimeyi ağzında şeker gibi çeviriyor. Sonra dönüp gidiyor, topukları çakıllara öfkeyle basıyor.', 'biz_bulduk'],
      [N, 'Ceren elini sıkıyor, biraz fazla. “Kuzen. Ne güzel. Deniz kuzenleri sever.” Anlamıyorsun. Deniz anlıyor, kulaklarına kadar kızarıyor.', 'ceren_tanis'],
      [N, 'Toprak’ın yanına çekiliyorsun. Uzakta Ceren Deniz’in kravatını düzeltiyor, Deniz bir adım geri atıyor. Toprak fısıldıyor: “Bu üçlünün düğün albümü çok kalın olacak.”', 'kenara'],
      [N, 'Tören on dakika gecikiyor, çünkü Ezgi’nin ayakkabı kararı hâlâ verilmedi. Bahçede herkes ayakta, elinde limonata, gözü köşkün kapısında.'],
      [N, 'Damat Bora çiçek kemerinin altında. Deniz ona iki başparmağını kaldırıyor, Bora’nın yüzüne renk geliyor. Yüzüklerin sabahlık macerasını hiç bilmeyecek.'],
      [N, 'Deniz ceketinin iç cebinden üç küçük kart çıkarıyor; kartların kenarları sabahtan beri o kadar çok elden ele geçmiş ki yumuşamış. Konuşması.'],
      ['deniz', 'Bir dakikan var mı? Konuşmamı bir kere birine dinletmem lazım. Martıya dinletmiştim, beğenmedi.'],
      [N, 'Okumaya başlıyor: Bora’yla on yaşında tanıştıklarını, Bora’nın hiçbir zaman harita okumayı öğrenmediğini ama her akşam eve giden yolu bulduğunu anlatıyor.'],
      ['deniz', '“Bazı insanlar pusulasız da yolunu bulur, çünkü yolun ucunda biri bekliyordur.” Çok mu? Fazla mı? Ceren bunu duysa gülerdi.'],
      [N, 'Son cümleyi söylerken sesi alçalıyor ve kartın kenarını tırnağıyla katlıyor, açıyor, yine katlıyor.'],
      [N, 'Kartın köşesinde çay, reçel ve parmak izi lekesi. Deniz başparmağıyla siliyor, leke büyüyor. Tabii ki.'],
      ['deniz', 'Bu kartı Bora’ya gösterme. Lekeli konuşma kötü şansmış. Bunu da senin teyzen söyledi.'],
      [N, 'Uzakta Ceren nedimelerin arasında duruyor ama başı size dönük. Elindeki gelin buketini bir sopa gibi tutuyor; kimse bu buketi yakalamak istemez.'],
      [N, 'Toprak ikinizin arasından bir kare yakalıyor; bu sefer objektifi sana değil, Deniz’in titreyen kartlarına dönük.'],
      ['deniz', 'Sen olsan ne derdin? Bir cümle. Sadece bir cümle. Tören başlamadan.'],
      [N, 'Köşkün kapısında kıpırtı, gelin her an çıkabilir. Deniz kartları ve kalemi sana uzatmış, gözü kartla senin dudakların arasında.']],
      ipucu: 'Deniz’e vereceğin cümle birazdan bütün bahçenin önünde söylenecek. Kimin cümlesi olduğunu herkes bilmeyecek, ama biri bilecek.',
      choices: [
        { t: '“Bazen pusulayı kaybedersin. Ama yanındaki kaybolmaz.”', to: 'b7', set: 'cumle_pusula', adim: 'm1_yuzuk.cumle', guven: { deniz: +1 } },
        { t: '“Kartları bırak. Kartsız konuş.”', to: 'b7', set: 'kartsiz', adim: 'm1_yuzuk.cumle', guven: { deniz: +1 } },
        { t: 'Toprak’a dön: “Fotoğrafçı ne derdi? O her düğünü görmüş.”', to: 'b7', set: 'toprak_cumle', guven: { toprak: +1 } }] },

    b7: { set: 'bahce', on: ['deniz', 'nermin'], lines: [
      [N, 'Deniz cümleni kartın arkasına yazıyor. Yazarken iki kez başını kaldırıp sana bakıyor, doğru duyduğundan emin olmak ister gibi.', 'cumle_pusula'],
      [N, 'Deniz kartları cebine koyuyor. Eli boş kalınca omzuna koyuyor, sonra çekiyor. Kendi eline şaşırmış.', 'kartsiz'],
      [N, 'Toprak şapkasını kaldırıyor. “Her düğünde aynı: damat geline bakar, gelin herkese, sağdıç da kimsenin bakmadığı birine.” Deniz kızarıyor.', 'toprak_cumle'],
      [N, 'Tam o anda köşkün kapısı açılıyor ve Ezgi beyaz ayakkabılarıyla görünüyor; bütün bahçe aynı anda “Ooo” diyor. Ayakkabı kararı sonunda verilmiş.'],
      [N, 'Tören başlıyor; Ezgi ile Bora çiçek kemerinin altındalar. Deniz yüzükleri gümüş tepsiye koyarken eli titriyor, ama yüzükler bu sefer yerinde kalıyor.'],
      [N, 'Kurdele kesiliyor ve bahçe alkışlıyor. Masa 7’de dişçi alkışlarken bile bıçağını bırakmıyor.'],
      [N, 'Sonra sıra sağdıcın konuşmasına geliyor. Deniz mikrofonu alıp boğazını temizliyor ve bahçe susuyor; bir tek martılar susmuyor, onlar da muhtemelen Necdet’in akrabaları.'],
      ['deniz', 'Bora’yı on yaşından beri tanırım. Hiç harita okumayı öğrenmedi. Ama her akşam eve giden yolu buldu. Bugün anladım ki bunun sebebi yolun ucunda Ezgi’nin olması.'],
      ['deniz', 'Bir arkadaşım bugün bana şunu söyledi: bazen pusulayı kaybedersin, ama yanındaki kaybolmaz. Bora, pusulan sende değil. Ezgi’de. Ona iyi bak.', 'cumle_pusula'],
      ['deniz', 'Kartlarım vardı. Bıraktım. Çünkü bazı şeyler kâğıda sığmıyor. Bora, kardeşim, sen benim gördüğüm en şanslı kayıp adamsın.', 'kartsiz'],
      ['deniz', 'Bir fotoğrafçı bana düğünlerde herkesin birine baktığını söyledi. Bora, Ezgi’ye bak. Ömür boyu. Gerisi zaten kendiliğinden gelir.', 'toprak_cumle'],
      [N, 'Bahçe “Aaa” diyor ve Ezgi ağlıyor; sürmesi bu sefer gerçekten akıyor. Deniz mikrofonu bırakmadan önce bir an sana bakıyor; sadece bir an.'],
      [N, 'Ceren alkışlamıyor. Elindeki buketin bir gülünü farkında olmadan yolup yere atıyor.'],
      [N, 'Sen alkışlarken bir mikrofon cızırtısı duyuluyor. Nermin Teyze çiçek kemerinin altına geçmiş ve mikrofonu iki eliyle, bir ödül gecesinin sunucusu gibi tutuyor.'],
      ['nermin', 'Sevgili misafirler! Bugün bir nişan yaptık, inşallah bir ay sonra düğün. Ama ben bir müjde daha vermek istiyorum.'],
      ['nermin', 'Yeğenimin kına gecesinde bir sürprizim var. Kimin ne olduğunu sonra söylerim. Mimar bey, sizden ricam, kınaya gelin. Kravatınızı da takın.'],
      [N, 'Masa 7’de mimar başını kaldırıyor, dişçi ona dönüp bakıyor, sonra bütün bahçe sana dönüp bakıyor. Yanakların ısınıyor; çaydan değil.'],
      [N, 'Biri bileğini tutuyor: Deniz. Seni çiçek aranjmanlarının arkasına, kimsenin göremediği küçük bir boşluğa çekiyor.'],
      ['deniz', 'Dinle. Delice bir fikrim var. Teyzen seni o mimarla evlendirmeden durmayacak. Ceren de bugün bana “Hâlâ yalnızsın, değil mi?” diye üç kere sordu.'],
      ['deniz', 'Düğüne kadar sevgili olalım. Sahte. Teyzen listesini kapatır, Ceren de bana acımayı bırakır. Düğünden sonra ayrılırız. Olgun, medeni, kimse üzülmez.'],
      ['deniz', 'Bir de şu var: Ceren bana acıyarak gülümsüyor. Hani yağmurda kalmış bir kediye gülümser gibi. O gülümsemeye bir ay daha dayanamam.'],
      [N, 'Çiçeklerin öbür yanında Nermin Teyze mimarı kınaya ikna ediyor. Mimar: “Kınaya erkekler de mi geliyor?” Teyzen: “Sen gel, gerisini ben hallederim.”'],
      [N, 'Deniz bu cümleyi duyunca gözlerini kapatıyor. “Gördün mü?” diyor, “gerisini halledecek. Sen de gerisi olacaksın.”'],
      [N, 'Bir peçete ve kalem kapıp en üste büyük harflerle “SÖZLEŞME” yazıyor, altını iki kez çiziyor. Kalemi uzatıyor. Peçeteden de olsa resmiyet resmiyettir.'],
      ['deniz', 'Kuralları sen koy. Ben imzalarım. Haritacıyım; sınırlara saygı duyarım.'],
      [N, 'Kalem elinde, peçete rüzgârda titriyor. Çiçeklerin arasından bir deklanşör sesi mi geliyor, yoksa sana mı öyle geliyor?']],
      ipucu: 'Bu peçeteye ne yazarsan, bir gün herkes okuyacak.',
      choices: [
        { t: 'Yaz: “Madde 1: Kimse kimseye âşık olmayacak.”', to: 'b7b', set: 'madde_ask', toast: 'Deniz imzalamadan önce bir an duraksadı.' },
        { t: 'Yaz: “Madde 1: El ele tutuşmak serbest. Fazlası ekstra ücretli.”', to: 'b7b', set: 'madde_el', guven: { deniz: +1 } },
        { t: 'Kalemi geri ver: “Ben yalan söyleyemem, Deniz.”', to: 'b7b', set: 'reddetti', guven: { deniz: -1 }, toast: 'Deniz kalemi aldı. Bir şey daha söyleyecekti.' }] },

    b7b: { set: 'bahce', on: ['deniz'], lines: [
      [N, 'Peçeteye yazıyorsun. Deniz okuyup başını sallıyor, ama imzayı atmadan önce kalemin ucu bir an havada kalıyor; sonra imzalıyor, sen de imzalıyorsun.', 'madde_ask'],
      [N, 'Yazıyorsun ve Deniz okuyunca burnundan kısa bir gülüşle gülüyor. “Tarifeni sonra konuşuruz” diyor ve imzalıyor; sen de imzalıyorsun.', 'madde_el'],
      [N, 'Kalemi geri veriyorsun. Deniz “Haklısın, saçma bir fikirdi” deyip peçeteyi cebine koyuyor. Sonra biraz fazla yüksek sesle: “Ama sevgilim olsaydın çok güzel olurdu.” Arkada bir sandalye devriliyor.', 'reddetti'],
      [N, 'Peçeteyi birlikte dolduruyorsunuz. Deniz’in yazısı tam haritacı yazısı: küçük, dümdüz, her harf kendi sınırında.', '!reddetti'],
      [N, '“Madde 2: Nermin Teyze’nin yanında birbirimize canım denecek. Başka hiçbir yerde denmeyecek.”', '!reddetti'],
      ['deniz', 'Canım. Can, ım. Bunu söylerken sesim çatallaşıyor mu? Çatallaşıyor. Prova yapmam lazım.', '!reddetti'],
      [N, '“Madde 3: Düğünden sonraki ilk pazartesi olgun ve medeni bir ayrılık. Gerekçe: iş yoğunluğu.” Pazartesiler zaten herkesi ayırır.', '!reddetti'],
      [N, 'Deniz peçeteyi katlamadan önce üstüne bir kelime daha karalıyor: “Taslak.” Sonra sana göstermeden altına birkaç satır daha yazıyor; kendi kendine bir sözleşme.', 'reddetti'],
      [N, 'Kalemi kâğıttan kaldırıyor, bir şey daha yazacakmış gibi duruyor ve dudağının kenarını ısırıyor. Sonra kalemi kapatıyor.'],
      ['deniz', 'Bir madde daha vardı aklımda. Neyse. Sonra.'],
      [N, 'Peçeteyi iç cebine, kartların yanına koyup cebine iki kez vuruyor. Bu sefer kaybetmeyecek. Bugünün tek dersi.'],
      [N, 'Tam o sırada aranjmanın öbür yanında bir hışırtı, bir öksürük, sonra derin bir sessizlik. Orada biri mi var?']],
      next: 'b8' },

    b8: { set: 'bahce', son: true, on: ['deniz', 'nermin', 'ceren', 'toprak'], lines: [
      [N, 'Çiçeklerin arasından önce bir topuz yükseliyor, sonra rugan bir çanta, sonra da Nermin Teyze’nin piyangoyu kazanmış birinin yüzü.'],
      [N, 'Konuşmanın ne kadarını duydu, bilmiyorsun. Ama elinde hâlâ mikrofon var ve mikrofon hâlâ açık.'],
      ['nermin', 'Sevgili misafirler! Müjdemi değiştiriyorum! Mimar bey, kravatınızı çıkarabilirsiniz!'],
      ['nermin', 'Yeğenimle sağdıcımız Deniz... birlikteymiş! Daha bugün tanıştılar sanıyordum, meğer benden saklıyorlarmış! Bir martı bile biliyormuş da ben bilmiyormuşum!'],
      [N, 'Bahçe bir an susuyor, sonra alkış patlıyor. Masa 7 ayağa kalkıyor; mimar bile alkışlıyor, biraz da rahatlamış gibi.'],
      [N, 'Ceren’in elindeki limonata bardağı yavaşça eğiliyor ve limonata ayakkabısının burnuna dökülüyor; fark etmiyor bile.'],
      [N, 'Ezgi pencereden “Ben biliyordum!” diye bağırıyor. Hiçbir şey bilmiyordu, ama bunu hiçbir zaman kabul etmeyecek.'],
      [N, 'Deniz’in elini buluyorsun, ya da o seninkini buluyor; sahte bir el için fazla sıcak. Peçete ikinizin avuçları arasında buruşuyor.'],
      [N, 'Nermin Teyze mikrofonu bırakmadan koşuyor; önce seni, sonra Deniz’i, sonra ikinizi birden sarıyor. Topuzunun tokaları kulağına batıyor. Mutluluğun da bedeli var.'],
      ['nermin', 'Kına gecesinde tepsiye ikinizin adını işleteceğim. Altın simle. Hayır, itiraz istemem. Ben karışmam.'],
      [N, 'Mimar Deniz’in elini sıkıp “Tebrikler” diyor. Sana dönüp alçak sesle: “Teşekkürler.” Masa 7’ye dönüp kravatını çıkarıyor. Özgür bir adam.'],
      [N, 'Ceren bir adım atıp duruyor; dudaklarında bir cümle var ama söylemiyor. Bunun yerine telefonunu çıkarıp bir şey yazıyor ve kime yazdığını bilmiyorsun.'],
      [N, 'Bahçenin en ucunda fötr şapkalı biri makinesini indiriyor; eski olanı, filmli olanı. Az önce tek bir kare çekti, tam peçeteye doğru.'],
      [N, 'Bora Deniz’in sırtına şaplak indiriyor: “Kardeşim, bunu benden nasıl sakladın?” Deniz: “Ben de yeni öğrendim.” Doğru söylüyor, kimse inanmıyor.'],
      [N, 'Dişçi kartvizit uzatıyor: “Olur da ayrılırsanız. Diş taşı temizliği de yaparım.” Kartviziti cebine atıyorsun; simidin, uçağın ve sabahın bütün tuhaflıklarının yanına.'],
      [N, 'Martılar bahçenin üstünde dönüyor. Biri alçaktan uçup tam Deniz’in başının üstünde bağırıyor. Deniz yukarı bakmıyor bile. Necdet’le işi bitti.'],
      ['deniz', 'Sadece düğüne kadar. Söz.'],
      [N, 'Bunu fısıldıyor ve gözleri Ceren’de değil, sende. Kına gecesine bir ay var; bir peçete bir ay dayanır mı?']],
      gelecek: 'Gelecek bölüm: Kına Tepsisi. Nermin Teyze kına tepsisine ikinizin adını işletti, Ceren bir çiftler yarışması hazırladı ve Toprak’ın filmi banyodan çıktı.' }
  }
};
