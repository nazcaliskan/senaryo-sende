import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Bölüm 1: "Bekârlar Masası"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/MASA_KANON.md
// Kuzenin Ezgi'nin nişan kahvaltısı, "Masa 7: Bekârlar", çöpçatan Nermin Teyze, yüzükleri kaybeden sağdıç Deniz, yüzük
// kutusunu kapan martı. Bölüm, Nermin Teyze'nin mikrofonda "Yeğenimle Deniz birlikteymiş!" demesiyle ve peçeteye
// yazılmış bir sahte sevgili sözleşmesiyle biter. Satırların çoğu eski seslendirilmiş metinden aynen alındı (ses arşivi).
// Mekânlar: oda (ev ve köşkün üst katı), bahce (nişan kahvaltısı), iskele (gündüz), sokak (sahil yolu, gündüz).
// Büyük kararlar: k1_yalan_evet / k1_yalan_hayir (b2: organizatör müsün?), k1_madde_ask / k1_madde_el / k1_madde_ret (b7: peçete).
// Bölüm içi küçük bayraklar: kirmizi, mimar_sor / kart_cevir / foto_sil, toprak_poz / toprak_pazarlik, kol / oyala,
//   m1_toprak_*, ezgi_biliyor / ezgi_guldu, takas / necdet / yaklas, omuz / flas / ziyafet, biz_bulduk / ceren_tanis / kenara,
//   cumle_pusula / kartsiz / toprak_cumle.
// Mini oyunlar: m1ara bahçede martının izi (ara) · m1grup aile grubu (sohbet). Süreli karar: b6.

export const cast = {};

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
      [N, 'Senin cebinde katlanmış bir peçete. Peçetede iki imza.']],
      next: 'b0' },

    b0: { set: 'oda', bolum: 'Bölüm 1 · Bekârlar Masası', on: [], soru: 'Kırmızı gömleği giyecek misin?', lines: [
      [N, 'Olay şu: bugün kuzenin Ezgi nişanlanıyor. Ve teyzen Nermin seni de bu nişanda biriyle eşleştirmeye yemin etmiş.'],
      [N, 'Sabah yediden beri sesli mesaj yağıyor. Sonuncusu tam dört dakika. Son cümle: “Kırmızı giyme yavrum, mimar kırmızıdan korkuyor.”'],
      [N, 'Yediyi on geçe: “Dişçi de geliyor, dişlerini fırçala.” Yediyi yirmi geçe: “Hangisi olur bilmiyorum, ikisine de gülümse.” Yani bugünkü planın belli: Nermin Teyze’nin çöpçatanlığından sağ çıkmak.'],
      [N, 'Ezgi’den tek mesaj: “Annem seni Bekârlar masasına koydu. Engel olamadım. Özür dilerim. Seni seviyorum. Gel.”'],
      [N, 'Dolabı açıyorsun, kırmızı gömlek en önde göz kırpıyor.']],
      ipucu: 'Teyzenin planına baştan mı uyacaksın, yoksa daha kapıdan mı bozacaksın?',
      choices: [
        { t: 'Kırmızıyı giy. Mimar korkacaksa şimdiden korksun.', to: 'b0b', set: 'kirmizi', guven: { nermin: -1 } },
        { t: 'Başka bir askıya uzan. Bugün olay çıkarmayacaksın.', to: 'b0b', guven: { nermin: +1 } }] },

    b0b: { set: 'oda', on: [], lines: [
      [N, 'Kırmızı gömleği giyip aynaya bakıyorsun. Teyzen bunu kapıdan görecek.', 'kirmizi'],
      [N, 'Vapurdan inip yokuş yukarı köşke yürüyorsun. Bahçe kapısında beyaz balonlar, üstlerinde altın harflerle iki isim: Ezgi ve Bora.'],
      [N, 'Kapıda bir garson önünü kesiyor: “İsminizi alabilir miyim? Masanızı söyleyeyim.” Listede gezinen gözleri bir yerde duruyor, dudağının kenarı şüpheli şüpheli kıvrılıyor.']],
      next: 'b1' },

    b1: { set: 'bahce', on: ['nermin', 'toprak'], lines: [
      [N, 'Ve en köşede, kırmızı keçeli kalemle iki kere altı çizilmiş bir satır: “Masa 7: Bekârlar.”'],
      [N, 'Masa 7 denize en yakın masa. Ortasında kalp biçiminde dev bir aranjman, üstüne bir de kurdele.'],
      ['nermin', 'Aa, geldin mi yavrum! Seni bilerek o masaya koydum. Sağındaki çocuk mimar, solundaki diş hekimi. İkisi de anasına düşkün.'],
      [N, 'Bu da Nermin Teyze. Ezgi’nin annesi, ailenin çöpçatanı. Topuzu bugün bir karış yüksek, kolunda kırmızı rugan bir çanta.'],
      ['nermin', 'Bir de burçlarına baktırdım. Mimar Terazi, dişçi Boğa. Hangisini istersen. Ben karışmam.'],
      [N, 'Tam o sırada bir deklanşör sesi. Dönüyorsun: iki adım ötede fötr şapkalı bir adam objektifini indiriyor.'],
      ['toprak', 'Kusura bakmayın. Oturma planına bakan birinin yüzü... Bu sabah çektiğim en dürüst kare bu oldu.'],
      ['nermin', 'Toprak oğlum, düğün fotoğrafçımız. Elinden her şey gelir. Bekâr da bu arada, aklında olsun.'],
      [N, 'Elinde Masa 7’nin isim kartı. Adının yanında altın yaldızlı minicik bir kalp. Bu kartı ne yapıyorsun?']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Karışmaz mısın?', y: 0, ifade: 'saskin', cevap: 'Hiç karışmam. Sadece yönlendiririm.' }, { t: '(gülümse)', y: 1 }] }],
      ipucu: 'Teyzene nasıl cevap verdiğin, bu bahçede seni kimin izleyeceğini belirler.',
      choices: [
        { t: '“Teyze, mimar hangisi? Göster bakalım.”', to: 'b2', set: 'mimar_sor', guven: { nermin: +1 }, toast: 'Nermin Teyze çantasını sevinçle sıktı.' },
        { t: 'Kartını sessizce “Masa 3: Aile Büyükleri” kartıyla değiştir', to: 'b2', set: 'kart_cevir', guven: { nermin: -1 }, toast: 'Bu küçük darbe gözden kaçmadı.' },
        { t: 'Fotoğrafçıya dön: “O kareyi silersin, değil mi?”', to: 'b2', set: 'foto_sil', guven: { toprak: +1 } }] },

    b2: { set: 'bahce', on: ['deniz', 'nermin?mimar_sor', 'toprak?foto_sil'], soru: 'Organizasyondan mısın?', lines: [
      [N, 'Teyzen seni kolundan tutup Masa 7’ye götürüyor, mimarı parmağıyla gösteriyor. Mimar telefonunda bir bina planını büyütüp küçültüyor.', 'mimar_sor'],
      [N, 'Dördüncü saniyede Nermin Teyze kartları geri değiştiriyor. Bu sefer seninkini masaya bantlıyor, kaçarsın diye.', 'kart_cevir'],
      [N, 'Toprak ekranı sana çevirip silme tuşuna basıyor gibi yapıyor. Sonra yarım bir gülümsemeyle makineyi kapatıyor. Sildi mi, silmedi mi? Bilmiyorsun.', 'foto_sil'],
      [N, 'Sonunda Masa 7’ye oturuyorsun, mimarla dişçinin arasına.'],
      [N, 'Sepetten sıcak bir simit alıyorsun. Yarısını yiyip öbür yarısını peçeteye sarıp cebine atıyorsun.'],
      [N, 'Birden biri masaya çarpıyor, sonra sandalyeye, sonra yine masaya. Lacivert ceketli, kravatı yamuk bir adam masaların arasında eğilip kalkıyor, yerde bir şey arıyor.'],
      [N, 'Seni görünce duruyor, gözü yakanda kart arıyor. Elinde Masa 7’nin altın kalpli isim kartı var; belli ki görevli kartı sanıyor.'],
      ['deniz', 'Organizasyondan mısınız? Ne olur evet deyin. Ben sağdıcım. Yüzükler bendeydi. Ve yüzükler kayıp.'],
      ['deniz', 'Yarım saat sonra tören var. Damat bilmiyor. Gelin bilmiyor. Bir tek ben biliyorum ve ben şu an bayılmak üzereyim.']],
      ipucu: 'Küçük bir yalan seni yüzüklerin peşine, dürüstlük Nermin Teyze’nin kucağına götürür. İkisinin de bir bedeli var.',
      choices: [
        { t: '“Evet, organizasyondanım. Sakin olun, hallederiz.”', to: 'b3a', set: 'k1_yalan_evet', guven: { deniz: +1, durust: -1 },
          buyuk: 'Deniz’e organizatör olduğunu söyledin. Seni öyle tanıdı.' },
        { t: '“Hayır, ben de davetliyim. Ama aramanıza yardım ederim.”', to: 'b3b', set: 'k1_yalan_hayir', guven: { nermin: +1, durust: +1 },
          buyuk: 'Deniz’e doğruyu söyledin: sen de bu nişanın davetlisisin.' }] },

    b3a: { set: 'bahce', on: ['deniz', 'toprak'], soru: 'Toprak’ın şartına ne diyeceksin?', lines: [
      [N, 'Yirmi dakikadır “organizatör” diye dolaşıyorsun ve herkes inanıyor. Sebep: kararlı yürüyüşün.'],
      [N, 'Üç garsona talimat verdin. Biri çayları sağdan dağıtıyor, öbürü reçelleri kapaklı getiriyor.'],
      ['deniz', 'Haritacıyım ben, biliyor musunuz? Bu şehrin her sokağının yerini bilirim. Bir tek kendi cebimdeki şeyin yerini bilmiyorum.'],
      [N, 'Pasta büfesinin yanında biri seni bekliyor: fötr şapka, iki makine, göğsünde kavuşturulmuş kollar.'],
      ['toprak', 'Organizasyon firmasının bütün çalışanlarını tanırım. Üç yıldır aynı düğünlerdeyiz. Siz o firmadan değilsiniz.'],
      ['toprak', 'Merak etmeyin, söylemem. Ama bir şartım var. Bu sabah herkes gülümsedi. Kimse gerçekten gülmedi. Benim bir tane gerçek gülüşe ihtiyacım var.'],
      [N, 'Toprak eski makinesini kaldırıyor; vizörün arkasında tek bir gözü kalıyor ve o göz sana kilitleniyor. Üçten geriye saymaya başlıyor: “Üç, iki...”']],
      ipucu: 'Toprak’ın objektifine ne verirsen, o da sana aynısını verecek.',
      choices: [
        { t: 'Gül. Gerçekten. Sebebini sonra düşünürsün.', to: 'b3c', set: 'toprak_poz', guven: { toprak: +1 } },
        { t: 'Elini objektifin önüne koy: “Sırrımın fiyatı bu kadar ucuz değil.”', to: 'b3c', set: 'toprak_pazarlik', toast: 'Toprak makinesini indirdi. Merakla.' }] },

    b3b: { set: 'bahce', on: ['nermin', 'deniz'], soru: 'Palmiyenin arkasındaki teyzeni ne yapacaksın?', lines: [
      ['deniz', 'Teşekkür ederim. Gerçekten. Organizasyondan olmamanız daha iyi oldu galiba. Organizasyondakiler bana bakıp başlarını sallıyordu.'],
      [N, 'Tam o sırada arkanızda tanıdık bir ses yükseliyor; o sesi bir kilometre öteden, rüzgâr ters eserken bile tanırsın.'],
      ['nermin', 'Aaa! Tanışmışsınız bile! Deniz oğlum, bu bizim yeğen. Yemek yapar, araba kullanır, üstelik burcu da seninkine uyuyor, baktırdım.'],
      ['deniz', 'Teyzeciğim, şu an bir yüzük krizinin ortasındayız, acaba...'],
      ['nermin', 'Yüzük mü? Maşallah, hemen yüzük konuşmaya başlamışsınız!'],
      [N, 'Teyzen gidiyor ama aslında gitmiyor. Beş adım ötede bir palmiyenin arkasında. Yaprakların arasından iki göz ve bir topuz. Dünyanın en kötü kamuflajı.'],
      ['deniz', 'O hâlâ bize bakıyor, değil mi? Palmiyeye bakmadan söyleyin. Ne yapacağız?']],
      ipucu: 'Teyzene oyun mu oynayacaksın, yoksa onu oyundan mı çıkaracaksın? İkisi de Deniz’i başka biçimde şaşırtır.',
      choices: [
        { t: 'Deniz’in koluna gir: “Teyze haklı. Gel, yüzüklere iskelede bakalım.”', to: 'b3c', set: 'kol', guven: { deniz: +1, nermin: +1 } },
        { t: 'Palmiyeye seslen: “Teyze, mimar seni çağırıyor!”', to: 'b3c', set: 'oyala', guven: { deniz: +1, nermin: -1 } }] },

    b3c: { set: 'bahce', on: ['deniz', 'toprak?k1_yalan_evet'], lines: [
      [N, 'Gülüyorsun, neden bilmeden; fötrün altındaki o ciddi göz yüzünden. Deklanşör çıt ediyor. Toprak makineyi indirip sana bakıyor. Bu sefer o da gülüyor.', 'toprak_poz'],
      ['toprak', 'Tamam. Sırrınız bende. Bu kare de. İkisini de iyi saklarım.', 'toprak_poz'],
      [N, 'Elini objektifin önüne koyuyorsun. Toprak donup makineyi indiriyor. İlk kez biri ona hayır demiş gibi bakıyor; şaşkın ve biraz hayran.', 'toprak_pazarlik'],
      ['toprak', 'Peki. Pazarlık edelim o zaman. Ama uyarayım: ben sabırlıyımdır. Bir kare için bazen bütün bir düğünü beklerim.', 'toprak_pazarlik'],
      [N, 'Deniz’in koluna giriyorsun. Deniz koluna, üstüne kelebek konmuş gibi bakıyor. Sonra kolunu hiç kımıldatmadan yürüyor, porselen taşır gibi.', 'kol'],
      [N, 'Palmiyenin arkasındaki hışırtı kesiliyor, topuz yaprakların arasından mimarın masasına doğru süzülüyor. Deniz sana saygıyla karışık korkuyla bakıyor.', 'oyala'],
      ['deniz', 'Sen tehlikeli birisin. Bunu iyi anlamda söylüyorum. Sanırım.', 'oyala'],
      [N, 'Masa 3’te büyük dayın kaşığını durdurup seni Deniz’le görünce kaşlarını kaldırıyor. Halan ona dirsek atıyor.']],
      next: 'm1toprak' },

    m1toprak: { set: 'bahce', mood: 'normal', on: ['toprak'], soru: 'Bu kareyi kime gösterecek?', lines: [
      [N, 'Toprak yolunu kesiyor. Fötrü başında, makinesi boynunda.'],
      ['toprak', 'Bu sabah yüz kırk kare çektim. Yüz otuz dokuzunda biri yanlış yere bakıyor. Hepsinde sen.'],
      [N, '“Ben mi?” diyorsun. “Nereye bakıyorum?”'],
      ['toprak', 'Yüzüklerin olmadığı yere. Kutu masadaydı, sonra yoktu. Sen o boşluğa bakıyordun.'],
      [N, 'Makinenin ekranını sana çeviriyor. Kahvaltı masası, kristal bardaklar, boş bir kadife yuva. Kenarda bulanık, beyaz bir kanat.'],
      ['toprak', 'Kanat. Bir martı. Kimse fark etmedi. Ben de şimdi fark ettim.'],
      [N, 'Ekranın köşesinde bir saat: on biri on iki. Kanat bahçenin dibine, iskeleye doğru uzanıyor.'],
      ['toprak', 'Ya da hiç göstermeyeyim. Sır tutarım. Ama her sırrın bir fiyatı var.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Ciddi misin?', y: 1, ifade: 'saskin', cevap: 'Fotoğrafçı hiç şaka yapmaz. Yalnızca rötuş yapar.' }, { t: 'Bakmıyordum.', y: -1, cevap: 'Bakıyordun. Yüz kırk karede kanıtım var.' }] }],
      ipucu: 'Toprak yüzüklerin peşindeki tek ipucunu tutuyor. Onunla ne yaptığın, bu nişanda yanında kimin duracağını değiştirir.',
      choices: [
        { t: '“Deniz’e göster. Sağdıç o. Kaybeden de o.”', to: 'm1toprak2', set: 'm1_toprak_deniz', guven: { deniz: +1 } },
        { t: '“Göstermeyelim. Fiyatın ne, söyle bakalım?”', to: 'm1toprak2', set: 'm1_toprak_sir', guven: { toprak: +1 } },
        { t: 'Fotoğrafı bırak, iskeleye koş. Martılar beklemez.', to: 'm1toprak2', set: 'm1_toprak_kos' }] },

    m1toprak2: { set: 'bahce', mood: 'normal', on: ['toprak'], lines: [
      ['toprak', 'Deniz’e mi? Peki. Ama kareyi ben göstereyim. Onun yüzünü çekmek istiyorum o an.', 'm1_toprak_deniz'],
      ['toprak', 'Fiyatım mı? Bir kare. Sen, gülerken, poz vermeden. Bugün değil. Bir gün.', 'm1_toprak_sir'],
      [N, 'Toprak gülmüyor ama gözünün kenarında bir şey kıpırdıyor. Fötrünü düzeltip Masa 3’e yürüyor.', 'm1_toprak_sir'],
      [N, 'Koşmaya başlıyorsun. Arkandan bir deklanşör sesi.', 'm1_toprak_kos'],
      [N, 'Bahçenin dibinde, çakıllı yolun ucunda bir şey parlıyor. Yüzük değil. Ama bir iz.']],
      next: 'm1ara' },

    // Mini oyun (ara): iskeleye inmeden bahçede bir iz.
    m1ara: { set: 'bahce', mood: 'normal', lines: [
      [N, 'İskeleye inmeden bahçeye bir kez daha bakıyorsun. Bir martı yüzük kutusunu nereden aldı, nereye götürdü?']],
      ipucu: 'Kanatlı bir hırsız yerde iz bırakmaz sanılır. Ama tüyü, kırıntısı, sesi vardır.',
      oyun: { tur: 'ara', soru: 'Martı bahçeden geçerken ne bırakmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'yol', ad: 'Toprak yol', t: 'Toprak yolun ortasında beyaz bir tüy. Yanında kırmızı kadifeden minicik bir parça. Kutunun astarından.' },
          { yer: 'sag_saksi', ad: 'Kırmızı çiçekler', t: 'Kırmızı çiçeklerin dibinde simit susamları. Biri burada kahvaltı etmiş. Biri ya da bir şey.' },
          { yer: 'sacak', ad: 'Ağaç', t: 'Ağacın tepesinden bir martı çığlığı. Görünmüyor ama sesi iskeleye doğru uzaklaşıyor.' },
          { yer: 'kapi', ad: 'Taş duvar', bos: true, t: 'Taş duvarın üstünde Nermin Teyze’nin rugan çantası. İçinde üç ruj, iki kartvizit, yüzük yok.' },
          { yer: 'sol_tarh', ad: 'Çiçek tarhı', bos: true, t: 'Tarhta boş bir lokum kutusu. Masa 9’un çocuğu iş başında.' },
          { yer: 'sol_saksi', ad: 'Mor çiçekler', bos: true, t: 'Mor çiçeklerin arasına biri bir oturma kartı sıkıştırmış: “Masa 7.” Senin kartın değil. Ama aynı masa.' }],
        sonucMetni: { tamam: 'Bir tüy, kadife bir parça, susamlar, bir çığlık. Hepsi aynı yönü gösteriyor: iskele.', eksik: 'Nermin Teyze çantasını aramaya geliyor. Uzaklaşıyorsun.' } },
      choices: [
        { t: 'Yüzüklerin izini sürdün.', to: 'b_oda', sonuc: 'tamam', adim: 'm1_yuzuk.iz' },
        { t: 'Bahçeye şöyle bir baktın.', to: 'b_oda' }] },

    b_oda: { set: 'oda', on: ['ezgi'], soru: 'Ezgi’ye yüzükleri söyleyecek misin?', lines: [
      [N, 'İskeleye giden yol köşkün yan kapısından geçiyor. Kapının önünden geçerken yukarıdan biri adını sesleniyor: Ezgi, pencereden beline kadar sarkmış, bir eli saçında.'],
      [N, 'Oda allak bullak. Yatakta üç çift ayakkabı, aynanın önünde tepsi dolusu toka.'],
      [N, 'Fermuarı yukarı çekiyorsun. Ezgi derin bir nefes alıp aynada kendine kaşlarını çatıyor; çocukken de böyle yapardı, ağlamamak için önce kızardı.'],
      ['ezgi', 'Annem beni deli edecek. Sabahtan beri herkesi evlendirmeye çalışıyor. Garsonu bile sorguya çekti. Bugün asıl hedef sensin, haberin olsun.'],
      ['ezgi', 'Bir de Bora’nın yüzü bembeyaz. Sağdıcı bir yerlere kaybolmuş, telefonlarına çıkmıyor. Sen bir şey biliyor musun?'],
      [N, 'Kapının aralığından Deniz’in yüzü görünüyor; başını hızlı hızlı iki yana sallıyor ve dudakları tek bir kelime söylüyor: “Söyleme.”'],
      ['ezgi', 'Bir şey oluyor. Yüzünden okuyorum. Ayakkabılarımın üçünü de giyip bütün bahçeyi dolaşmadan söyle.']],
      ipucu: 'Gelin bir şey bilirse dünya değişir. Bilmezse de değişir, sadece daha geç.',
      choices: [
        { t: 'Gerçeği söyle: “Yüzükler kayıp. Ama bulacağız.”', to: 'b_oda2', set: 'ezgi_biliyor', adim: 'm1_yuzuk.ezgi', toast: 'Ezgi sürme kalemini düşürdü.' },
        { t: 'Onu güldür: “Annen beni dişçiyle evlendirecek. Asıl kriz o.”', to: 'b_oda2', set: 'ezgi_guldu', guven: { deniz: +1 } }] },

    b_oda2: { set: 'oda', on: ['ezgi'], lines: [
      [N, 'Ezgi gerçeği duyuyor, bir şey demiyor. Sürme kalemini alıp öbür gözünü de çekiyor; eli titremiyor. “Bulun. Ben gülümsemeye devam ederim.”', 'ezgi_biliyor'],
      [N, 'Ezgi öyle gülüyor ki sürmesi akıyor. Gülerken durup sana bakıyor: “Bir şey saklıyorsun. Neyse. Bugün benim günüm.”', 'ezgi_guldu']],
      next: 'b_merdiven' },

    b_merdiven: { set: 'oda', on: ['deniz'], lines: [
      [N, 'Merdivenin başında Deniz duvara yaslanmış bekliyor; elinde yeni bir peçete var ve bu sefer kayık değil, bir uçak katlamış.'],
      ['deniz', 'Peçete katlamak sinirlerime iyi geliyor. Annem öğretti. Bir uçak, bir kayık, bir de kuğu. Kuğu en zoru. Onu ancak çok kötü günlerde yapıyorum.'],
      [N, 'Uçağın kanadında Deniz’in küçük harfleriyle bir şey yazılı: “Acil durum çıkışı: sağda.” Gülümsüyorsun; Deniz bunu görüyor ve hemen başka tarafa bakıyor.'],
      [N, 'Merdivenin ortasındaki pencereden bahçe görünüyor: Masa 7, çiçek kemeri, palmiye. Ve tülün ardında, kolunda nedime kurdelesiyle, bahçeyi bir dürbün gibi tarayan biri.'],
      ['deniz', 'Ceren. Ezgi’nin nedimesi. Benim de iki yıl öncemin her şeyi. Bugün geleceğini biliyordum. Yüzükleri onun yüzünden kaybetmedim. Ama yardımı da olmadı.'],
      ['deniz', 'Ayrılırken “Sen hep bir şeyleri kaybedeceksin, Deniz” demişti. Bugün yüzükleri bulamazsam haklı çıkacak. Bunu kaldıramam.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Bulacağız.', y: 1, cevap: 'Bulacağız. Evet. Bunu bir daha söyle.' }, { t: '(omzuna dokun)', y: 1 }, { t: 'Haklı olabilir.', y: -1, cevap: 'Sağ ol. Çok yardımcı oldun.' }] }],
      next: 'b4' },

    b4: { set: 'iskele', mood: 'bahce', on: ['deniz'], soru: 'Martıyla nasıl pazarlık edeceksin?', lines: [
      [N, 'İskele bahçenin dibinde, denizin üstüne uzanan eski tahtalardan bir dil. Tahtaların arasından suyun yeşili görünüyor ve bir motor geçerken iskele hafifçe sallanıyor.'],
      ['deniz', 'Kutuyu en son burada çıkarmıştım. Konuşmamı prova ediyordum. Kutuyu iskelenin babasına koydum, kâğıtlarıma baktım, sonra bir martı...'],
      [N, 'İskelenin ucundaki demir babada kocaman, gri sırtlı, sarı gözlü bir martı. Gagasında lacivert kadife bir kutu. Size bakıyor. Hiç de suçlu görünmüyor.'],
      ['deniz', 'Yok artık. Olamaz. Bir martı. Bütün bu sabah bir martı yüzünden mi?'],
      ['deniz', 'Kriz anında “siz” demek çok zor. Sen diyebilir miyim? Sen martılarla konuşmayı bilir misin?'],
      [N, 'Cebindeki yarım simidin susamlarına parmakların değiyor. Martının sarı gözü de tam o cebe bakıyor.'],
      ['deniz', 'Bu kutu için üç gün dükkân dolaştım. Yüzükleri Bora seçti, ben sadece taşıyacaktım. Tek bir işim vardı. Tek bir.'],
      [N, 'Rüzgâr bir kez daha esiyor ve martı tüylerini kabartıyor; kutu gagasında bir sağa, bir sola sallanıyor. Ne yapacaksın?']],
      ipucu: 'Martılar pazarlığa açıktır. Ama ad koyduğun bir şeyle pazarlık etmek daha zordur.',
      choices: [
        { t: 'Martıya simidi uzat, takas teklif et', to: 'b5', set: 'takas', adim: 'm1_yuzuk.marti', guven: { deniz: +1 } },
        { t: 'Deniz’e: “Önce ona bir isim koy. İnsan adını bildiği şeyden korkmaz.”', to: 'b5', set: 'necdet', adim: 'm1_yuzuk.marti', guven: { deniz: +1 } },
        { t: 'Tahtaların üstünde ağır ağır, sessizce martıya yaklaş', to: 'b5', set: 'yaklas', toast: 'Tahtalardan biri gıcırdadı.' }] },

    b5: { set: 'sokak', mood: 'bahce', on: ['deniz', 'toprak'], soru: 'Kutuyu lambanın tepesinden nasıl indireceksin?', lines: [
      [N, 'Simidi uzatıyorsun. Martı simide, sana, yine simide bakıyor. Kutuyu bırakacak gibi oluyor. Sonra hem simidi hem kutuyu alıp havalanıyor. Martılar pazarlığa açık ama dürüst değil.', 'takas'],
      [N, 'Deniz düşünüyor. “Necdet. İlkokul müdürümüzün adı. O da her şeyimizi elimizden alırdı.” Martı adını duyunca kutuyla havalanıyor. Galiba beğenmedi.', 'necdet'],
      [N, 'Üçüncü tahtada bir gıcırtı çıkıyor; martı sana, sen martıya bakıyorsun. Dördüncü tahtada martı havalanıyor ve kutu hâlâ gagasında.', 'yaklas'],
      [N, 'Martı bahçe duvarını aşıp sahil yoluna iniyor. Koşuyorsunuz.'],
      [N, 'Sahil yolunda bir simitçi, iki balıkçı, kaynayan bir çaydanlık. Martı bir sokak lambasının tepesinde, kutu gagasında sallanıyor.'],
      [N, 'Simitçi amca kollarını kavuşturmuş: “O martı her cumartesi bir şey çalar. Geçen hafta bir gelinin duvağını götürdü. Duvak hâlâ şu çatıda.”'],
      ['toprak', 'Bahçeden koşarak çıktığınızı gördüm. Düğün fotoğrafçısının bir kuralı vardır: biri koşuyorsa peşinden gidersin. Ya bir hikâye vardır ya bir kaza.'],
      [N, 'Lamba yüksek ama ulaşılmaz değil; biri tırmanmalı, biri martının dikkatini dağıtmalı. Kim, nasıl?']],
      ipucu: 'Kimi yanına alırsan, yüzükler onunla birlikte bulunmuş sayılacak. Bu sahne bütün düğün boyunca anlatılacak.',
      choices: [
        { t: 'Deniz’in omzuna çık: “Eğil. Sağdıçlar bunun için var.”', to: 'b5b', set: 'omuz', adim: 'm1_yuzuk.kutu', guven: { deniz: +1 } },
        { t: 'Toprak’a dön: “Flaşın var mı? Biraz ışık gösterisi yapalım.”', to: 'b5b', set: 'flas', adim: 'm1_yuzuk.kutu', guven: { toprak: +1 } },
        { t: 'Simitçinin bütün simitlerini satın al ve kaldırıma diz', to: 'b5b', set: 'ziyafet', adim: 'm1_yuzuk.kutu', toast: 'Sahil yolu birden martıyla doldu.' }] },

    b5b: { set: 'sokak', mood: 'bahce', on: ['deniz', 'toprak'], lines: [
      [N, 'Deniz lambanın dibinde eğiliyor ve sen omzuna çıkıyorsun; ikiniz de sallanıyorsunuz. Deniz dişlerinin arasından “Haritada bu kadar eğim yoktu” diye söyleniyor.', 'omuz'],
      [N, 'Flaş patlıyor, martı irkilip gagasını açıyor. Kutu havada bir yay çizip Toprak’ın uzattığı fötrün içine düşüyor. Toprak şapkayı tepsi gibi sunuyor. Servis dahil.', 'flas'],
      [N, 'Simitçiden kırk simit alıp kaldırıma birer karış arayla diziyorsun. On saniye içinde sahil yolu martı kaynıyor; bir martı düğünü.', 'ziyafet'],
      [N, 'Kutu elinde; lacivert kadife, avucunun içinde küçük ve ılık. Deniz’in nefesi ensende.'],
      ['deniz', 'Sen bir harikasın. Bir dakika. Açma. Ben açayım. Hayır, sen aç. Benim ellerim titriyor.'],
      [N, 'Kutu boş. Kadife yuvalarda iki yüzüğün izi var ama yüzükler yok; yerlerinde dörde katlanmış küçük bir kâğıt duruyor.'],
      [N, 'Kâğıtta yuvarlak, süslü bir el yazısıyla tek bir cümle var: “Burada değil. Bahçeye dönün. İkiniz birlikte. N.”'],
      ['deniz', 'N. N kim? N... Hayır. Hayır, olamaz.']],
      next: 'm1grup' },

    // Mini oyun (sohbet): kutu bulunduktan sonra aile grubu.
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
      sonucMetni: { iyi: 'Ezgi bir kalp atıyor. Nermin Teyze bir yüzük emojisi. Yanlış anlaşılmaya hazır bir aile.', orta: 'Grup akmaya devam ediyor. Bir dayı bir sabah çiçeği resmi atıyor.', kotu: 'Grubu sessize alıyorsun. Telefon yine de titriyor.' } },
      choices: [
        { t: 'Aile grubunu idare ettin.', to: 'b6', sonuc: 'iyi', adim: 'm1_yuzuk.grup' },
        { t: 'Grubu sessize aldın.', to: 'b6' }] },

    b6: { set: 'bahce', on: ['deniz', 'nermin', 'ceren'], soru: 'Ceren’e ne diyeceksin?', lines: [
      [N, 'Bahçede tören müziği başlamış. Nermin Teyze çiçek kemerinin yanında, rugan çantası kolunda, hiçbir şey olmamış gibi limonata içiyor; masumiyetin heykeli.'],
      ['nermin', 'Yüzükler mi? Ben onları saklıyordum yavrum. Deniz ceketini sandalyeye astı, kaybolmasın dedim. Kutuyu da boş boş ortada durmasın diye iskeleye koydum. Martıyı ben mi çağırdım?'],
      [N, 'Deniz keseyi açıyor: iki yüzük. Omuzları bir karış iniyor. Nermin Teyze saatine bakıyor; tören beş dakika sonra.'],
      [N, 'O sırada arkanızdan topuk sesleri geliyor. Uzun, bakır renkli saçlı, koluna nedime kurdelesi bağlı biri yaklaşıyor ve Deniz’in kolu kaskatı kesiliyor.'],
      ['ceren', 'Deniz. Yüzükleri yine mi kaybettin? Hiç değişmemişsin. Üniversitede de anahtarlarını buzdolabında bulurduk.'],
      ['ceren', 'Sen kimsin? Organizasyondan mı? Deniz’e yardım etmen çok tatlı. Herkes eder. Bir süre.', 'k1_yalan_evet'],
      ['ceren', 'Sen kimsin? Deniz’in yeni bir arkadaşı mı? Çok tatlı. Herkes ona yardım eder. Bir süre.', 'k1_yalan_hayir'],
      [N, 'Ceren gözlerini Deniz’in elinden sana, sonra parmaklarındaki susamlara kaydırıyor ve bir kaşı yavaşça kalkıyor. Ne diyeceksin?']],
      sure: 9,
      ipucu: 'Ceren’e verdiğin ilk cevap, onun bütün düğün boyunca sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Deniz’in yanına geç: “Kaybetmedi. Birlikte bulduk.”', to: 'b6b', set: 'biz_bulduk', guven: { deniz: +1 } },
        { t: 'Elini uzat, gülümse: “Ben gelinin kuzeniyim. Memnun oldum.”', to: 'b6b', set: 'ceren_tanis', guven: { nermin: +1 } },
        { t: 'Hiçbir şey deme. Geri çekil, Toprak’ın yanına git.', to: 'b6b', set: 'kenara', varsayilan: true, guven: { toprak: +1 } }] },

    b6b: { set: 'bahce', on: ['deniz', 'ceren?!kenara', 'toprak?kenara'], soru: 'Deniz’e hangi cümleyi vereceksin?', lines: [
      [N, 'Ceren’in kaşı bir milim daha kalkıyor. “Birlikte mi?” Sonra dönüp gidiyor, topukları çakıllara öfkeyle basıyor.', 'biz_bulduk'],
      [N, 'Ceren elini sıkıyor, biraz fazla. “Kuzen. Ne güzel. Deniz kuzenleri sever.” Anlamıyorsun. Deniz anlıyor, kulaklarına kadar kızarıyor.', 'ceren_tanis'],
      [N, 'Toprak’ın yanına çekiliyorsun. Uzakta Ceren Deniz’in kravatını düzeltiyor, Deniz bir adım geri atıyor. Toprak fısıldıyor: “Bu üçlünün düğün albümü çok kalın olacak.”', 'kenara'],
      [N, 'Deniz ceketinin iç cebinden üç küçük kart çıkarıyor; kartların kenarları sabahtan beri o kadar çok elden ele geçmiş ki yumuşamış. Konuşması.'],
      ['deniz', 'Bir dakikan var mı? Konuşmamı bir kere birine dinletmem lazım. Martıya dinletmiştim, beğenmedi.'],
      ['deniz', '“Bazı insanlar pusulasız da yolunu bulur, çünkü yolun ucunda biri bekliyordur.” Çok mu? Fazla mı? Ceren bunu duysa gülerdi.'],
      ['deniz', 'Sen olsan ne derdin? Bir cümle. Sadece bir cümle. Tören başlamadan.']],
      ipucu: 'Deniz’e vereceğin cümle birazdan bütün bahçenin önünde söylenecek. Kimin cümlesi olduğunu herkes bilmeyecek, ama biri bilecek.',
      choices: [
        { t: '“Bazen pusulayı kaybedersin. Ama yanındaki kaybolmaz.”', to: 'b7', set: 'cumle_pusula', adim: 'm1_yuzuk.cumle', guven: { deniz: +1 } },
        { t: '“Kartları bırak. Kartsız konuş.”', to: 'b7', set: 'kartsiz', adim: 'm1_yuzuk.cumle', guven: { deniz: +1 } },
        { t: 'Toprak’a dön: “Fotoğrafçı ne derdi? O her düğünü görmüş.”', to: 'b7', set: 'toprak_cumle', guven: { toprak: +1 } }] },

    b7: { set: 'bahce', on: ['deniz', 'nermin'], lines: [
      [N, 'Tam o anda köşkün kapısı açılıyor ve Ezgi beyaz ayakkabılarıyla görünüyor; bütün bahçe aynı anda “Ooo” diyor.'],
      [N, 'Sonra sıra sağdıcın konuşmasına geliyor.'],
      ['deniz', 'Bora’yı on yaşından beri tanırım. Hiç harita okumayı öğrenmedi. Ama her akşam eve giden yolu buldu. Bugün anladım ki bunun sebebi yolun ucunda Ezgi’nin olması.'],
      ['deniz', 'Bir arkadaşım bugün bana şunu söyledi: bazen pusulayı kaybedersin, ama yanındaki kaybolmaz. Bora, pusulan sende değil. Ezgi’de. Ona iyi bak.', 'cumle_pusula'],
      ['deniz', 'Kartlarım vardı. Bıraktım. Çünkü bazı şeyler kâğıda sığmıyor. Bora, kardeşim, sen benim gördüğüm en şanslı kayıp adamsın.', 'kartsiz'],
      ['deniz', 'Bir fotoğrafçı bana düğünlerde herkesin birine baktığını söyledi. Bora, Ezgi’ye bak. Ömür boyu. Gerisi zaten kendiliğinden gelir.', 'toprak_cumle'],
      [N, 'Bahçe “Aaa” diyor ve Ezgi ağlıyor; sürmesi bu sefer gerçekten akıyor. Deniz mikrofonu bırakmadan önce bir an sana bakıyor; sadece bir an.'],
      ['nermin', 'Yeğenimin kına gecesinde bir sürprizim var. Kimin ne olduğunu sonra söylerim. Mimar bey, sizden ricam, kınaya gelin. Kravatınızı da takın.']],
      next: 'b7a' },

    b7a: { set: 'bahce', on: ['deniz'], soru: 'Peçeteye ne yazacaksın?', lines: [
      [N, 'Biri bileğini tutuyor: Deniz. Seni çiçek aranjmanlarının arkasına, kimsenin göremediği küçük bir boşluğa çekiyor.'],
      ['deniz', 'Dinle. Delice bir fikrim var. Teyzen seni o mimarla evlendirmeden durmayacak. Ceren de bugün bana “Hâlâ yalnızsın, değil mi?” diye üç kere sordu.'],
      ['deniz', 'Düğüne kadar sevgili olalım. Sahte. Teyzen listesini kapatır, Ceren de bana acımayı bırakır. Düğünden sonra ayrılırız. Olgun, medeni, kimse üzülmez.'],
      [N, 'Bir peçete ve kalem kapıp en üste büyük harflerle “SÖZLEŞME” yazıyor, altını iki kez çiziyor. Kalemi uzatıyor.'],
      ['deniz', 'Kuralları sen koy. Ben imzalarım. Haritacıyım; sınırlara saygı duyarım.'],
      [N, 'Kalem elinde, peçete rüzgârda titriyor. Çiçeklerin arasından bir deklanşör sesi mi geliyor, yoksa sana mı öyle geliyor?']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Sahte mi?', y: 0, ifade: 'saskin', cevap: 'Sahte. Tamamen. Yüzde yüz. Herhalde.' }, { t: 'Delisin.', y: 1, cevap: 'Biliyorum. Annem de öyle diyor.' }] }],
      ipucu: 'Bu peçeteye ne yazarsan, bir gün herkes okuyacak.',
      choices: [
        { t: 'Yaz: “Madde 1: Kimse kimseye âşık olmayacak.”', to: 'b7b', set: 'k1_madde_ask',
          buyuk: 'Sözleşmenin ilk maddesini sen yazdın: kimse kimseye âşık olmayacak.' },
        { t: 'Yaz: “Madde 1: El ele tutuşmak serbest. Fazlası ekstra ücretli.”', to: 'b7b', set: 'k1_madde_el', guven: { deniz: +1 },
          buyuk: 'Sözleşmenin ilk maddesini sen yazdın: el ele tutuşmak serbest.' },
        { t: 'Kalemi geri ver: “Ben yalan söyleyemem, Deniz.”', to: 'b7b', set: 'k1_madde_ret', guven: { deniz: -1, durust: +1 },
          buyuk: 'Deniz’in sahte sevgili teklifini geri çevirdin.' }] },

    b7b: { set: 'bahce', on: ['deniz'], lines: [
      [N, 'Peçeteye yazıyorsun. Deniz okuyup başını sallıyor, ama imzayı atmadan önce kalemin ucu bir an havada kalıyor; sonra imzalıyor, sen de imzalıyorsun.', 'k1_madde_ask'],
      [N, 'Yazıyorsun ve Deniz okuyunca burnundan kısa bir gülüşle gülüyor. “Tarifeni sonra konuşuruz” diyor ve imzalıyor; sen de imzalıyorsun.', 'k1_madde_el'],
      [N, 'Kalemi geri veriyorsun. Deniz “Haklısın, saçma bir fikirdi” deyip peçeteyi cebine koyuyor. Sonra biraz fazla yüksek sesle: “Ama sevgilim olsaydın çok güzel olurdu.” Arkada bir sandalye devriliyor.', 'k1_madde_ret'],
      [N, '“Madde 2: Nermin Teyze’nin yanında birbirimize canım denecek. Başka hiçbir yerde denmeyecek.”', '!k1_madde_ret'],
      [N, '“Madde 3: Düğünden sonraki ilk pazartesi olgun ve medeni bir ayrılık. Gerekçe: iş yoğunluğu.”', '!k1_madde_ret'],
      [N, 'Kalemi kâğıttan kaldırıyor, bir şey daha yazacakmış gibi duruyor ve dudağının kenarını ısırıyor. Sonra kalemi kapatıyor.'],
      ['deniz', 'Bir madde daha vardı aklımda. Neyse. Sonra.'],
      [N, 'Tam o sırada aranjmanın öbür yanında bir hışırtı, bir öksürük, sonra derin bir sessizlik. Orada biri mi var?']],
      next: 'b8' },

    b8: { set: 'bahce', son: true, on: ['deniz', 'nermin', 'ceren', 'toprak'], tepki: [{ satir: 1, secenekler: [{ t: 'Teyze, dur!', y: -1, cevap: 'Durmam! Kırk yıldır bu anı bekliyorum!' }, { t: '(Deniz’e bak)', y: 0 }] }], lines: [
      [N, 'Çiçeklerin arasından önce bir topuz yükseliyor, sonra rugan bir çanta, sonra da Nermin Teyze’nin piyangoyu kazanmış birinin yüzü.'],
      ['nermin', 'Yeğenimle sağdıcımız Deniz... birlikteymiş! Daha bugün tanıştılar sanıyordum, meğer benden saklıyorlarmış! Bir martı bile biliyormuş da ben bilmiyormuşum!'],
      [N, 'Bahçe bir an susuyor, sonra alkış patlıyor. Masa 7 ayağa kalkıyor; mimar bile alkışlıyor, biraz da rahatlamış gibi.'],
      [N, 'Ceren’in elindeki limonata bardağı yavaşça eğiliyor ve limonata ayakkabısının burnuna dökülüyor; fark etmiyor bile.'],
      ['nermin', 'Kına gecesinde tepsiye ikinizin adını işleteceğim. Altın simle. Hayır, itiraz istemem. Ben karışmam.'],
      [N, 'Bahçenin en ucunda fötr şapkalı biri makinesini indiriyor; eski olanı, filmli olanı. Az önce tek bir kare çekti, tam peçeteye doğru.'],
      ['deniz', 'Sadece düğüne kadar. Söz.'],
      [N, 'Bunu fısıldıyor ve gözleri Ceren’de değil, sende. Kına gecesine bir ay var; bir peçete bir ay dayanır mı?']],
      gelecek: 'Gelecek bölüm: Kına Tepsisi. Nermin Teyze kına tepsisine ikinizin adını işletti, Ceren bir çiftler yarışması hazırladı ve Toprak’ın filmi banyodan çıktı.' }
  }
};
