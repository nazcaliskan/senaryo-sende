import { N } from '../_ortak.js';

// Telve Yalan Söylemez · Bölüm 4: "Raftaki Şişeler"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FAL_KANON.md
// Pazar. Anneanne Ocak'ı ve yedi cezve ailesini anlatır, annesinin gümüş düğmeli yeleğini verir. Ece'nin evinde koliler:
// kamyonet gelmedi, Ece dün akşam Köpük'te pirinç cezveden "Taşınmamız ertelensin" dedi. Köpük'te Arda ve pirincin kuralı.
// Sahilde Kaan kartı tanımazdan gelir. Defne fincanını ister. Akşam Gümüş Fincan Gazinosu: Lâl Hanım, şişeler, teklif.
// Gece Ocak: bakır cezve ocaktan düştü, yedi gün.
// Mekânlar: oda, apartman (Ece'nin evi), kafe (Köpük), sokak (sahil yolu), bahce (Nermin'in bahçesi), gazino (Gümüş Fincan, Ocak).
// Okunan önceki bayraklar: k1_ece_*, k2_anne_*, k2_ece_*, k3_ece_*, k3_defne_*.
// Büyük kararlar:
//   k4_kaan_yuzles / k4_kaan_izle    Kaan kartı tanımazdan gelince (d4)
//   k4_lal_ret / k4_lal_dusun        Lâl Hanım'ın teklifi: cezveye karşılık üç şişe (d6b)
// Küçük bayraklar: anneye_kart; fincan_defneye (bu bölümde okunur).
// Mini oyunlar: g4ara odada gümüş iz (ara) · g4sira pirincin kuralı (sıra) · d2 süreli karar.

export const cast = {
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  lal: { ad: 'Lâl Hanım', renk: 0x23304f, sac: 0xc9cdd6, ek: ['topuz', 'orkide', 'ceket'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] },
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0dcd6, ek: ['topuz', 'baston'] }
};

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Gösteride salon yalnızca Defne’yi dinledi. Kuliste dileği kurumuştu; “ben” diyemiyor.'],
    ['Ece’ye “Gitme” dedin.', 'k3_ece_gitme'],
    ['Ece’ye “Git” dedin. Her pazar saat on birde arayacak.', 'k3_ece_git'],
    ['Defne’ye ortaklık teklif ettin.', 'k3_defne_ortak'],
    ['Keseyi Defne’nin elinden zorla aldın.', 'k3_defne_zorla'],
    ['Yokuşta gümüş cezveli bir kadın termosu dondurdu ve sana bir kart bıraktı.']],
  gorevler: [
    { id: 't4_ocak', ad: 'Gümüş Fincan', alt: 'Kartın arkasında, cezvenin sapındakinin aynısı bir kalp var. O kadın kim?',
      adimlar: [{ id: 'sabah', ad: 'Odandaki izi bul' }, { id: 'kart', ad: 'Kartı anneannene sor' }, { id: 'kural', ad: 'Pirincin kuralını öğren' },
        { id: 'lal', ad: 'Gazinoya git' }, { id: 'ocak', ad: 'Ocak’a otur' }],
      gerek: 3,
      odul: { guven: { anne: +1 }, not: 'Anneannen sana daha çok güveniyor · ipucu: gümüş saklar, ama neyi?' } }],
  nodes: {
    g4soguk: { set: 'gazino', mood: 'gece', soguk: true, lines: [
      [N, 'Kırmızı kadife bir duvarın önünde raflar. Rafların üstünde serçe parmağı boyunda yüzlerce cam şişe.'],
      [N, 'Her şişenin boynunda gümüş mürekkeple yazılmış bir etiket var. Birinde senin adının baş harfi.'],
      [N, 'Şişenin içinde bir kelime duruyor. İki hece.']],
      next: 'd1' },

    d1: { set: 'oda', mood: 'safak', bolum: 'Bölüm 4 · Raftaki Şişeler', lines: [
      [N, 'Pazar sabahı. Kart hâlâ elinde; gece boyunca bırakmamışsın. Siyah, kenarları gümüş. Arkasında, cezvenin sapındakinin aynısı, ortasından çizik bir kalp.'],
      [N, 'Kesen masada. Cezve yerinde, fincan yerinde. Ama oda bir şey saklıyor gibi.']],
      next: 'g4ara' },

    // Mini oyun (ara): odada gece kalan iz.
    g4ara: { set: 'oda', mood: 'safak', lines: [
      [N, 'Anneannen mutfakta. Kahvaltıdan önce odana bir bak. Dün gece eve dönerken sokak lambası iki kere sönmüştü.']],
      ipucu: 'Gümüş geldiği yere bir iz bırakır. Işığın vurduğu yerlere bak.',
      oyun: { tur: 'ara', soru: 'Dün gece odana biri mi girdi?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'cezve', ad: 'Bakır cezve', t: 'Eşikteki cezvenin dibinde, telvenin içinde bir harf: O. Sen ona hiç kahve koymadın.' },
          { yer: 'pervaz', ad: 'Balkon korkuluğu', t: 'Korkuluğun buğusunda halkalar var. Biri balkonda durup camın öbür yanından içeri bakmış.' },
          { yer: 'perde', ad: 'Kapının kenarı', t: 'Kapının kenarında gümüş bir toz. Silince gitmiyor, parmağına yapışıyor.' },
          { yer: 'sehpa', ad: 'Balkon döşemesi', bos: true, t: 'Balkonun döşemesinde bir saç tokası. Ece’nin.' },
          { yer: 'hali', ad: 'Kırmızı karo', bos: true, t: 'Karoda bir simit kırıntısı. Senin.' }],
        sonucMetni: { tamam: 'Camda bir nefes, perdede gümüş toz. Biri dün gece pencerene kadar gelmiş.', eksik: 'Anneannen çağırıyor. Çay soğuyor.' } },
      choices: [
        { t: 'Gümüş izi buldun.', to: 'd1b', sonuc: 'tamam', adim: 't4_ocak.sabah', set: 'g4_iz_gumus' },
        { t: 'Odaya şöyle bir baktın.', to: 'd1b', guven: { anne: +1 } }] },

    d1b: { set: 'oda', on: ['anne'], soru: 'Kartı anneannene gösterecek misin?', lines: [
      [N, 'Mutfakta anneannen zeytin çekirdeklerini diziyor. Dokuz tane.'],
      [N, 'Dün gece elli yıl sonra ilk kez yokuştan inmiş; ayakkabıları kapının önünde, çamurlu.', 'anne_geliyor'],
      [N, 'Parmağındaki gümüş tozu görünce eli duruyor.', 'g4_iz_gumus'],
      ['anne', 'Dün gece gelen kadını ben de gördüm. Elli yıl olmuş. Yürüyüşü hiç değişmemiş.'],
      [N, 'Anneannen bir şey söylemiyor ama sana bakmıyor da. Kızgınlığın hâlâ aranızda duruyor.', 'k2_anne_kiz'],
      [N, 'Cebindeki kart ağırlaşıyor. Ona göstermek, bir kapıyı açmak demek.']],
      ipucu: 'Anneannen o kadını tanıyor. Ama ne kadarını söyleyecek?',
      choices: [
        { t: 'Kartı masaya koy: “Bu kadın kim anneanne?”', to: 'd1c', set: 'anneye_kart', adim: 't4_ocak.kart', delil: 'kartvizit', guven: { anne: +1 } },
        { t: 'Kartı cebinde tut. “Rüya gördüm, o kadar.”', to: 'd1c', delil: 'kartvizit', guven: { anne: -1 } }] },

    d1c: { set: 'oda', on: ['anne'], lines: [
      [N, 'Anneannen kartı çevirip arkasındaki kalbe bakıyor. Uzun uzun. Sonra kartı sana geri itiyor.', 'anneye_kart'],
      ['anne', 'Bu kalbi sapa ben kazıdım. Nermin’in saç tokasıyla. On dört yaşındaydık. Ortadaki çiziği ben atmadım. Bir sabah oradaydı.', 'anneye_kart'],
      ['anne', 'Rüya. Peki. Bu evde herkes rüya görür. Ben de dün gece gördüm.', '!anneye_kart'],
      ['anne', 'Bak kuzum. Cezveler bir ailedir. Ocak denir. Yedi aile: bakır yapar, pirinç bekletir, döküm unutturur, gümüş saklar.'],
      ['anne', 'Biri camdan, biri topraktan. Biri de hiç konuşmaz. Kaybolan kelimeler gümüşe çöker. Gümüşün bekçisine Lâl derler.'],
      [N, 'Lâl. Dilsiz demek. Kartın üstündeki ad da bu.'],
      [N, 'Anneannen kalkıp dolaptan siyah bir yelek çıkarıyor. Yakasından eteğine kadar gümüş düğmeler.'],
      ['anne', 'Annemin. Ocak’a giderken giyilir. Son düğmeyi açık bırak. Kaçmak gerekirse.']],
      next: 'f4onbir' },

    // Eklenen sahne (3. bölümün kararı): saat on birde Ece arıyor.
    f4onbir: { set: 'oda', on: ['anne'], soru: 'Ece’ye hemen koşacak mısın?', lines: [
      [N, 'Saat on bir. Telefon çalıyor: iki kısa, bir uzun. Ece.'],
      [N, 'Söz vermişti, her pazar on birde arayacaktı. Daha taşınmadı ama yine de arıyor.', 'k3_ece_git'],
      [N, 'Sesi kısık. Tek kelime söylüyor: “Gel.” Arkadan bir koli bandının cırtlak sesi geliyor.'],
      [N, 'Anneannen çayını yeni koymuş, bir bardak da senin önünde. Yeleğin düğmelerini parmağıyla tek tek sayıyor.'],
      ['anne', 'Git istersen. Ama şu yeleği bir dene önce. Annemin kokusu hâlâ üstünde.']],
      ipucu: 'Ece bekliyor. Anneannen de bekliyor, ama bunu söylemiyor.',
      choices: [
        { t: 'Yeleği kap, yokuştan koşarak in.', to: 'd2', set: 'f4_kostu', guven: { ece: +1 } },
        { t: 'Yeleği giy, çayını anneannenle bitir.', to: 'd2', guven: { anne: +1 } }] },

    d2: { set: 'apartman', on: ['ece'], sure: 8, soru: 'Ece bir dilek tuttuğunu söylüyor. Ne yapacaksın?', lines: [
      [N, 'Ece’nin apartmanı. Salon kolilerle dolu; birinin üstünde Ece’nin el yazısıyla “Ece kırılır” yazıyor.'],
      ['ece', 'Kamyonet yolda kaldı. İzmir’deki evin borusu patlamış. Babamın arabası çalışmıyor. Sabahtan beri üç kere.'],
      [N, 'Hâlâ nefes nefesesin; yokuşu koşarak indin. Ece telefonunu cebine sokuyor, yüzü biraz gevşiyor.', 'f4_kostu'],
      [N, 'Ağzında hâlâ çayın tadı var. Ece saate bakıyor ama bir şey demiyor.', '!f4_kostu'],
      ['ece', 'Dün akşam bir kafeye girdim. Köpük. Oradaki çocuk bir cezvede kahve yaptı. Sapında kırmızı kurdele vardı. Ben de fincana dedim ki...'],
      [N, 'Ece yutkunuyor. Çengelli iğneyi açıp kapatıyor.'],
      ['ece', '“Taşınmamız ertelensin.” Ne kadar, demedim. Süresiz.'],
      ['ece', 'Sen “gitme” dedin. Ben de gitmemenin bir yolunu buldum.', 'k3_ece_gitme'],
      ['ece', 'Sen “git” dedin. Gitmek istemedim. Bunu sana söyleyemedim.', 'k3_ece_git']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Üç kere mi?', y: 0, cevap: 'Üç. Saydım.' }, { t: '(koliye otur)', y: 0 }, { t: 'Tesadüf değil.', y: 1, cevap: 'Biliyorum. İşte o yüzden.' }] }],
      ipucu: 'Ece senden bir şey saklamıştı. Sen de ondan. Ne kadar kızabilirsin?',
      choices: [
        { t: '“Neden bana sormadın?”', to: 'd2b', guven: { ece: -1 }, set: 'ece_kizdin' },
        { t: 'Ona sarıl.', to: 'd2b', guven: { ece: +1 }, varsayilan: true },
        { t: '“Tamam. Birlikte çözeriz.”', to: 'd2b', guven: { ece: +1 }, set: 'ece_ortak4' }] },

    d2b: { set: 'apartman', on: ['ece'], lines: [
      ['ece', 'Sana sormadım çünkü sen de bana sormadan dilek tuttun. Cezveni benden sakladın.', 'ece_kizdin&k1_ece_sakla'],
      ['ece', 'Sana sormadım. Çünkü gece yarısı sen de bana sormadan fincana eğildin.', 'ece_kizdin&k1_ece_anlat'],
      [N, 'Ece’nin elleri titriyor. Dilek dün akşam bitti; bugün yine kendi elleri.', 'k2_ece_dile'],
      [N, 'Ece başını omzuna koyuyor. Kolilerin arasında bir süre öyle oturuyorsunuz.', '!ece_kizdin'],
      ['ece', 'Babam pazartesi İzmir’de işe başlayacaktı. Şimdi telefonda bağırıyor. Annem ağlıyor. Mert her gece kolilerin arasında uyuyor.'],
      [N, 'Kardeşi Mert, sekiz yaşında. Kolilerden bir kale yapmış; kapısı bir terlik.'],
      ['ece', 'O çocuk kafede bir şey daha dedi. “Pirinç bekletir. Bedelini sonra ödersin.” Ne demek bu?']],
      next: 'd2c' },

    d2c: { set: 'apartman', on: ['ece'], soru: 'Mert’in kalesine girecek misin?', lines: [
      [N, 'Kolilerin arasından bir kafa uzanıyor. Mert. Elinde bir boya kalemi, yüzünde mavi bir çizgi.'],
      [N, 'Mert kalesinin kapısını, mavi bir terliği, iki parmağıyla kaldırıyor. “Parola?” diyor.'],
      ['ece', 'Parolayı bilir. İki kısa bir uzun. Ona sen öğrettin, hatırlıyor musun? Dört yaşındaydı.'],
      [N, 'Mert seni bekliyor. Kalenin içinde bir yastık, bir el feneri ve duvara bantlanmış bir resim var: iki kişi, bir yokuş, ortada bir kahve fincanı.'],
      ['ece', 'Bu kaleyi bozmaya kimse kıyamıyor. Babam bile. Koliler kale olunca taşınma da duruyor sanki.'],
      [N, 'Mert resmi duvardan söküp sana uzatıyor. Altına kocaman harflerle yazmış: “GİTMİYORUZ.”']],
      ipucu: 'Mert her şeyi bir oyun sanıyor. Ama oyunlarda da kural vardır.',
      choices: [
        { t: 'Kapıya vur: iki kısa, bir uzun. Kaleye gir.', to: 'd3', guven: { ece: +1 }, set: 'mert_kale' },
        { t: 'Resmi al, Mert’in saçını karıştır. “Bir dahaki sefere.”', to: 'd3', guven: { anne: +1 } }] },

    d3: { set: 'kafe', on: ['arda', 'ece'], lines: [
      [N, 'Kalenin içinde dizlerini karnına çekip oturuyorsun. Mert el fenerini yüzünün altına tutup korkunç bir ses çıkarıyor. Ece dışarıda gülüyor.', 'mert_kale'],
      [N, 'Yarım saat sonra Köpük’tesiniz: sahil yolunun çarşıya döndüğü köşede. Camında bir köpük bulutu çizili. İçeride beş masa, duvarda on biri yedi geçe durmuş bir saat.'],
      [N, 'Rafta yüzlerce fincan. Tezgâhın ortasında sapında kırmızı kurdele olan bir pirinç cezve.'],
      [N, 'Tezgâhın arkasında kıvırcık saçlı bir çocuk. Kızıl kahverengi önlüğünün bileğinde kahve lekesi. Gülüşü bir yana kayıyor.'],
      ['arda', 'Ece. Geldin. Bunu da getirdin. Sen bakırsın, değil mi? Kokundan belli.'],
      ['arda', 'Ben Arda. Pirinç benim ailemin. Babaannem şu saati on biri yedi geçe durdurdu. O saatte bir dilek tuttu.'],
      [N, 'Arda iki fincan koyuyor. Birine sormadan orta şekerli kahve dolduruyor.'],
      ['arda', 'Orta. Dengeli insanların kahvesi. Ya da kararsızların.']],
      next: 'g4sira' },

    // Mini oyun (sıra): pirincin kuralı.
    g4sira: { set: 'kafe', on: ['arda'], lines: [
      ['arda', 'Pirinç sondan anlatılır. Ama sen baştan sırala, ben düzeltirim.']],
      ipucu: 'Pirinç bekletir. Bitiş ancak dileyenin ağzından gelir.',
      oyun: { tur: 'sira', soru: 'Pirinç cezvede bir dilek nasıl işler?', hata: 3,
        kartlar: ['Fincana bir şeyin ertelenmesi dilenir', 'O şey ertelenir, gün gün, yıl yıl', 'Dileyen kendi ağzıyla “yeter” der', 'Dilek biter', 'Pirinç, söylenmemiş en önemli kelimeyi alır'] },
      choices: [
        { t: 'Kuralı doğru sıraladın.', to: 'd3k', sonuc: 'dogru', adim: 't4_ocak.kural', guven: { arda: +1 } },
        { t: 'Sıralamayı karıştırdın.', to: 'd3k', guven: { arda: -1 }, set: 'kural_karisik' }] },

    d3k: { set: 'kafe', on: ['arda', 'ece'], soru: 'Arda’ya nasıl karşılık vereceksin?', lines: [
      ['arda', 'Karıştırdın ama olsun. Kısaca: Ece “yeter” diyene kadar taşınma ertelenir. Yeter dediği gün, o güne kadar söylemediği en önemli kelimeyi kaybeder.', 'kural_karisik'],
      ['arda', 'Yeter dediği gün dilek biter. Pirinç o gün, o güne kadar söylenmemiş en önemli kelimeyi alır. Geri vermez.', '!kural_karisik'],
      [N, 'Ece fincanını tabağa bırakıyor. Yüzü bembeyaz.'],
      ['arda', 'Babaannemin bildiği bir adam düğününü ertelemişti. Kırk yıl nişanlı kaldı. Hâlâ her gün şu masada oturur.'],
      [N, 'Köşedeki masada yaşlı bir adam gazetesini okuyor. Ceketinin cebinde solmuş bir çiçek.'],
      [N, 'Arda senin fincanını çevirip tabağa kapatıyor. Telveye bakıyor, sonra sana.'],
      ['arda', 'Büyüsüz fal bakarım. Ücretsiz. Senin fincanında iki yol var. Biri yokuş yukarı, biri sahile.']],
      ipucu: 'Arda flört ediyor. Ya da bir şey öğrenmeye çalışıyor. Belki ikisi birden.',
      choices: [
        { t: '“Sahile giden yolda kim var?”', to: 'd3c', guven: { arda: +1 }, set: 'arda_flort' },
        { t: '“Fal değil, kural istiyorum. Ece’nin dileği nasıl biter?”', to: 'd3c', guven: { ece: +1 } }] },

    d3c: { set: 'kafe', on: ['arda', 'ece'], lines: [
      ['arda', 'Sahilde mi? Bir kafe var. Kıvırcık bir çocuk. Orta kahve sever, iddia ediyor.', 'arda_flort'],
      [N, 'Ece masanın altından ayağına vuruyor. Arda gülüşünü saklamıyor.', 'arda_flort'],
      ['arda', 'Biter. Ece “yeter” derse. Ama ne zaman diyeceğine Ece karar verir. Kimse onun yerine diyemez.', '!arda_flort'],
      [N, 'Ece bir şey demiyor. Pencereden sahile bakıyor.'],
      ['arda', 'Bu akşam sahil yolunun sonuna gidiyorsunuz, değil mi? Cebindeki kartın kenarı görünüyor.'],
      ['arda', 'Gümüş Fincan. Oraya giden ya bir şey kaybetmiştir ya kaybedecektir. Dikkatli ol.']],
      next: 'f4amca' },

    // Eklenen sahne (yan karakter): nişanlı amcanın ezilen çiçeği.
    f4amca: { set: 'kafe', on: ['arda', 'ece'], soru: 'Yaşlı adama yardım edecek misin?', lines: [
      [N, 'Kalkarken köşedeki yaşlı adamın ceketinden solmuş çiçek yere düşüyor. Ece görmeden üstüne basıyor.'],
      [N, 'Adam eğilip çiçeği alıyor. Ezilen yaprakları tek tek düzeltiyor, kimseye kızmıyor.'],
      ['arda', 'Kırk yıldır her sabah aynı çiçekçiden alır. Çiçekçi bugün kapalı, pazar.'],
      [N, 'Ece kıpkırmızı. Özür dilemek için ağzını açıyor; adam eliyle “Önemli değil” diyor.'],
      [N, 'Sahil yolunun karşısında bir kadın kovalarla kasımpatı satıyor.']],
      ipucu: 'Küçük bir iyilik bazen bir kapı açar. Bazen de yalnızca bir çiçek olur.',
      choices: [
        { t: 'Karşıya geç, bir dal kasımpatı al, adamın cebine tak.', to: 'd4', set: 'f4_cicek', guven: { arda: +1 } },
        { t: 'Ece’nin elini tut. “Hadi, geç kalıyoruz.”', to: 'd4', guven: { ece: +1 } }] },

    d4: { set: 'sokak', on: ['kaan'], soru: 'Kaan yalan söylüyor. Ne yapacaksın?', lines: [
      [N, 'Camın arkasında yaşlı adam cebindeki sarı kasımpatıyı düzeltiyor, sana bakıp başını hafifçe eğiyor.', 'f4_cicek'],
      [N, 'Köpük’ten çıkınca sahil yolunda Kaan’ı görüyorsun. Elinde bir poşet, babaannesinin ilacı.'],
      ['kaan', 'Dün gece o kadın... İyi misin? Anneannen iyi mi?'],
      [N, 'Kartı ona uzatıyorsun. “Bu kadını tanıyor musun?” diyorsun.'],
      ['kaan', 'Hayır. Hiç duymadım. Gümüş Fincan mı? Hiç.'],
      [N, 'Bileğini saat yönünde ovuşturuyor. Boncuğu yok artık, ipi var. Gözleri vitrindeki yansımada.'],
      [N, 'Kaan’ı beş gündür tanıyorsun ve şunu biliyorsun: hiç iyi yalan söyleyemiyor.'],
      ['kaan', 'Neden öyle bakıyorsun?']],
      ipucu: 'Bir yalanı şimdi yakalayabilirsin ya da onu izleyip neden söylendiğini öğrenebilirsin.',
      choices: [
        { t: '“Yalan söylüyorsun, Kaan. Bileğin söylüyor.”', to: 'd4b', set: 'k4_kaan_yuzles', guven: { kaan: -1 },
          buyuk: 'Kaan’ın yalanını yüzüne söyledin.' },
        { t: 'Bir şey deme. Kartı geri al, onu izle.', to: 'd4b', set: 'k4_kaan_izle', guven: { kaan: +1 },
          buyuk: 'Kaan’ın yalanını gördün ve sustun. Gözün artık onun üstünde.' }] },

    d4b: { set: 'sokak', on: ['kaan'], lines: [
      [N, 'Kaan’ın kulakları kızarıyor. Bileğini bırakıyor, elini cebine sokuyor.', 'k4_kaan_yuzles'],
      ['kaan', 'Tanıyorum. Geçen kış Ankara’daki evimize geldi. Annemle babamla konuştu. Sonra ben buraya taşındım.', 'k4_kaan_yuzles'],
      ['kaan', 'Gerisini şimdi soramazsın. Lütfen. Bir gün anlatacağım. Söz.', 'k4_kaan_yuzles'],
      [N, 'Kaan rahatlıyor. Omuzları iniyor. Sen ise onun ilaç poşetini tutan eline bakıyorsun; parmakları bembeyaz.', 'k4_kaan_izle'],
      ['kaan', 'Gazinoya gitme. Gidersen yalnız gitme. Ben gelemem. Gelemem işte.', 'k4_kaan_izle'],
      [N, 'Kaan yokuşa doğru yürüyor. Bir vitrinin önünde yine duruyor, arkasına bakıyor, sonra hızlanıyor.']],
      next: 'f4fis' },

    // Eklenen sahne (gizem): Kaan'ın düşürdüğü eczane fişi.
    f4fis: { set: 'sokak', on: [], soru: 'Fişi ne yapacaksın?', lines: [
      [N, 'Kaan’ın durduğu yerde, kaldırımda bir eczane fişi kalmış. Poşetten düşmüş olmalı.'],
      [N, 'Ön yüzünde babaannesinin tansiyon ilacı yazıyor. Arka yüzünde Kaan’ın el yazısı, tükenmez kalemle bastırarak: “G.F. · pazar · 9.”'],
      [N, 'Kaan daha köşeyi dönmedi. Seslensen duyar.']],
      ipucu: 'Bir fiş yalnızca bir fiştir. Arkasında bir saat yazıyorsa değildir.',
      choices: [
        { t: 'Arkasından koş, fişi ver: “Düşürdün.”', to: 'f4fis2', guven: { kaan: +1 } },
        { t: 'Fişi katla, yeleğin cebine koy.', to: 'd5', set: 'f4_fis' }] },

    f4fis2: { set: 'sokak', on: ['kaan'], lines: [
      [N, 'Kaan fişi alırken arkasını çeviriyor, yazıya bakıyor, sonra sana. Okuduğunu anlıyor.'],
      ['kaan', 'Babaannemin ilacı. Arkası... arkası bir şey değil. Not almışım.'],
      [N, 'Fişi buruşturup cebine sokuyor. Teşekkür ediyor, sesi teşekkür eder gibi çıkmıyor.'],
      ['kaan', 'Bu akşam erken yat, olur mu? Lütfen.']],
      next: 'd5' },

    d5: { set: 'bahce', on: ['defne'], soru: 'Defne’ye fincanını verecek misin?', lines: [
      [N, 'Akşamüstü yeşil kapının önünde Defne seni bekliyor. Nermin Hanım içeride; pencerenin perdesi aralık.'],
      ['defne', 'Fincan sende. Benim fincanım. Ortaklığımızın yarısı.', 'k3_defne_ortak'],
      ['defne', 'Fincan sende. Elimden aldığın fincan. Geri istiyorum.', 'k3_defne_zorla'],
      ['defne', 'Karşılığında bir şey vereceğim. Babaannemin dolabında bir fotoğraf var. Üç kız. Anneannen, babaannem, bir de kenarda yarısı kesik biri.'],
      ['defne', 'O üçüncü kızın bileğinde bir zincir var. Zincirin ucunda minicik, gümüş bir cezve.'],
      [N, 'Gümüş cezve. Dün gece yokuştaki kadının elindeki.'],
      ['defne', 'Lâl Hanım’ı tanıyorum. Yani, bu kişi tanıyor. Babaannemin bahçesine her yıl bir orkide gelir. Kartsız.']],
      ipucu: 'İkiz fincan senin elinde bir anahtar. Defne’nin elinde de bir anahtar.',
      choices: [
        { t: 'Fincanı ona ver.', to: 'd5b', set: 'fincan_defneye', guven: { defne: +2 } },
        { t: '“Şimdilik bende kalsın. Önce gazinoya gideyim.”', to: 'd5b', guven: { defne: -1, anne: +1 } }] },

    d5b: { set: 'bahce', on: ['defne'], lines: [
      [N, 'Defne fincanı iki eliyle alıyor. Kulbun dibindeki aşınmış yaldıza başparmağını koyuyor.', 'fincan_defneye'],
      ['defne', 'Teşekkür ederim. Bu kişi... Peki. Teşekkür ederim.', 'fincan_defneye'],
      ['defne', 'Anlıyorum. Bu kişi de olsa öyle yapardı.', '!fincan_defneye'],
      [N, 'Perdenin aralığında Nermin Hanım’ın yüzü görünüyor. Defne’ye değil, sana bakıyor. Sonra perdeyi kapatıyor.'],
      [N, 'Defne perdeye bakıyor. Kurdelesini parmağına dolayıp çözüyor.'],
      ['defne', 'Gazinoya git. Ama şişelere dokunma. Babaannem öyle derdi: gümüşte ne varsa birinin.']],
      next: 'd5c' },

    d5c: { set: 'bahce', on: ['nermin'], soru: 'Nermin Hanım’a ne diyeceksin?', lines: [
      [N, 'Defne gidince perde yeniden aralanıyor. Nermin Hanım pencereyi açıyor.'],
      ['nermin', 'Bakırın torunu. Bu akşam sahil yoluna gideceksin.'],
      ['nermin', 'O kadın kimseyi unutmaz. Unutmak onun ailesinin işi değil. Saklamak onların işi.'],
      [N, 'Nermin Hanım bileğindeki mavi boncuğu çeviriyor. Kaan’ın boncuğu bu. Kaan dün gece ona vermiş olmalı.'],
      ['nermin', 'Bir şey teklif ederse hemen cevap verme. Ama düşünüyorum da deme. Gümüş düşünmeyi sever.'],
      [N, 'Pencerenin pervazında yarım kalmış mavi örgü duruyor. Örgünün ucu bahçeye sarkmış, çizgiye değmiyor.']],
      ipucu: 'Nermin Hanım bir şey biliyor. Sormak bir kapı, susmak başka bir kapı.',
      choices: [
        { t: '“Siz o kadını tanıyor musunuz?”', to: 'd5d', guven: { kaan: +1 }, set: 'nermin_tanir' },
        { t: '“Anneannem size iyi geceler diyor.”', to: 'd5d', guven: { anne: +1 } }] },

    d5d: { set: 'bahce', on: ['nermin'], lines: [
      ['nermin', 'Tanırdım. Fotoğrafları o çekerdi. Hep kadrajın dışındaydı. Biz onu hiç kadraja almadık.', 'nermin_tanir'],
      [N, 'Nermin Hanım’ın gözleri doluyor. “İyi geceler” diyor. “Ona söyle, ben de diyorum. Elli yıldır her gece diyorum.”', '!nermin_tanir'],
      [N, 'Pencere kapanıyor. Sokak lambaları yanmaya başlıyor. Sahil yolu uzun.']],
      next: 'f4araba' },

    // Eklenen sahne (gizem): gazinonun önündeki siyah araba.
    f4araba: { set: 'sokak', mood: 'gece', on: [], soru: 'Arabanın içine bakacak mısın?', lines: [
      [N, 'Gazinoya yüz adım kala dün geceki siyah araba kaldırıma yanaşmış duruyor. Motoru soğumuş, camları buğulu.'],
      [N, 'Arka koltukta eski bir fotoğraf makinesi var. Yanında bir deste zarf; hepsinin üstünde aynı eğik, sivri yazı.'],
      [N, 'Gazinonun kapısı açılıyor, içeriden bir şarkı taşıyor. Kapıdaki adam sokağa bakıp sigarasını yakıyor.']],
      ipucu: 'Gümüş saklar. Ama bazen sakladığını arka koltukta unutur.',
      choices: [
        { t: 'Buğuyu parmağınla sil, zarflara bak.', to: 'f4araba2', set: 'f4_araba' },
        { t: 'Bakma. Düğmeni kontrol et, kapıya yürü.', to: 'd6', guven: { anne: +1 } }] },

    f4araba2: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Zarfların hepsinde aynı ad yazıyor: Nermin. Pul yok, adres yok. Hiçbiri gönderilmemiş.'],
      [N, 'En alttaki zarfın kenarı sararmış. Üstünde bir tarih okunuyor: 1974.'],
      [N, 'Kapıdaki adam sana doğru bakıyor. Camdaki parmak izini silmeye vaktin yok.']],
      next: 'd6' },

    d6: { set: 'gazino', mood: 'gece', on: ['lal'], lines: [
      [N, 'Sahil yolunun sonu. İki palmiye, yarısı yanmış bir neon: GÜMÜŞ FİNCAN. Yeleğinin son düğmesi açık.'],
      [N, 'İçeride yamalı, yeşil kadife bir perde ve kristalleri eksik bir avize var. Masalarda tek tük yaşlı insanlar.'],
      [N, 'Sahnede gece mavisi elbiseli kadın şarkı söylüyor. Anneannenin radyosundaki şarkı. Nakaratın yüksek yerini kusursuz söylüyor.'],
      [N, 'Şarkı bitiyor. Ellerin kendiliğinden alkışa kalkıyor, ama masalarda kimse kıpırdamıyor. Önündeki tabakta boş bir fincan duruyor.']],
      soru: 'Şarkı bitti. Ne yapacaksın?',
      ipucu: 'Burada herkesin bir usulü var. Usulü bozmak da bir şey söyler.',
      choices: [
        { t: 'Alkışla. Avuçların yanana kadar.', to: 'd6t', set: 'f4_alkis' },
        { t: 'Yanındakilere bak, fincanını tabağa bir kere vur.', to: 'd6t', set: 'f4_tik' }] },

    d6t: { set: 'gazino', mood: 'gece', on: ['lal'], lines: [
      [N, 'Kadın sahneden inip doğruca masana geliyor. Saçının topuzunda beyaz bir orkide.'],
      ['lal', 'Bakırın torunu. Geleceğini biliyordum. Saniye’nin gözleri sende.'],
      [N, 'Alkışın hâlâ salonda tek başına çınlıyor. Bütün başlar sana dönmüş.', 'f4_alkis'],
      [N, 'Masalardan tık sesleri hâlâ geliyor. Seninki de onlarınkine karışmıştı.', 'f4_tik'],
      ['lal', 'Burada alkışlanmaz. Alkış ses yapar, ses de kelime kaçırır.', 'f4_alkis'],
      ['lal', 'Tık. Usulü çabuk kaptın. Saniye de çabuk kapardı.', 'f4_tik'],
      ['lal', 'Sana bir şey göstereceğim. Elini kutuya sürme.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Siz kimsiniz?', y: 0, cevap: 'Kartımda yazıyor.' }, { t: '(düğmeni ilikle)', y: -1 }, { t: 'Gözleri mi?', y: 1, cevap: 'Aynı gözler. Aynı inat.' }] }],
      next: 'd6a' },

    d6a: { set: 'gazino', mood: 'gece', on: ['lal'], adim: 't4_ocak.lal', lines: [
      [N, 'Masaya kadife bir kutu koyuyor. Kapağı açınca yüzlerce küçük cam şişe. Her birinin boynunda gümüş mürekkepli, eğik yazılı bir etiket.'],
      [N, 'Birinde “özür · S.” yazıyor. Elli yıllık. Cam bulanık.'],
      [N, 'Birinde “hayır” ve senin adının baş harfi. Yeni. Cam hâlâ ılık.'],
      [N, 'Birinde “ben · D.”'],
      [N, 'Kutunun köşesinde boş bir yuva. Etiketi var ama şişesi yok. Etikette tek bir harf: L.'],
      ['lal', 'Kaybolan her kelime bir yere gider, çocuk. Benim rafıma.'],
      [N, 'Bir şişede de “Ece” ve yine senin harfin. Arkadaşının adı, bir rafta.', 'k2_ece_dile']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Benim kelimem!', y: -1, cevap: 'Şimdilik benim.' }, { t: '(şişeye bak)', y: 0 }] }],

      next: 'd6b' },

    d6b: { set: 'gazino', mood: 'gece', on: ['lal'], soru: 'Lâl Hanım’ın teklifine ne diyeceksin?', lines: [
      ['lal', 'Bir teklifim var. Bakır cezveyi bana ver. Karşılığında üç şişe. Hangisini istersen.'],
      ['lal', 'Anneannenin özrü. Senin hayırın. Defne’nin beni.'],
      [N, 'Şişelerin içinde kelimeler kıpırdıyor gibi. “Özür” şişesinin camında anneannenin el yazısına benzeyen bir iz.'],
      [N, 'Yeleğinin son düğmesi açık. Kapı arkanda, on adım ötede.']],
      ipucu: 'Gümüş saklar. Üç şişe için cezveyi verirsen ne saklanacak?',
      choices: [
        { t: '“Olmaz. Cezve satılık değil.”', to: 'd6c', set: 'k4_lal_ret', guven: { anne: +1 },
          buyuk: 'Lâl Hanım’ın teklifini geri çevirdin.' },
        { t: '“Düşüneceğim.”', to: 'd6c', set: ['k4_lal_dusun', 'sise_gordu'], delil: 'sise_ozur', guven: { anne: -1 },
          buyuk: 'Lâl Hanım’a “Düşüneceğim” dedin. Teklif masada.' }] },

    d6c: { set: 'gazino', mood: 'gece', on: ['lal'], lines: [
      ['lal', 'Olmaz. Ne güzel kelime. Saniye de öyle derdi, hayırı yokken.', 'k4_lal_ret'],
      ['lal', 'Düşün. Düşünmek bedava. Gümüş acele etmez.', 'k4_lal_dusun'],
      ['lal', 'Bir de arabamın camını silmişsin. Zarflara dokunmadın, iyi. Onlar gönderilmeyecek.', 'f4_araba'],
      [N, 'Şişelerin gümüş mürekkebi kartın arkasındaki kalbin mürekkebiyle aynı. Aynı eğik, sivri el.', 'k4_lal_dusun'],
      ['lal', 'Bir yolu daha var. Kelimeye kelime. Bir kelimeni kendi isteğinle verirsen, bir şişe geri alırsın.'],
      [N, 'Kapağı kapatıyor. Kalkıyor, elini yakana uzatıp düğmene dokunuyor. Parmakları soğuk.'],
      ['lal', 'Gel. Ocak bu gece kuruluyor. Senin yerin hazır.']],
      next: 'd7' },

    d7: { set: 'gazino', mood: 'gergin', on: ['lal', 'hoca'], adim: 't4_ocak.ocak', lines: [
      [N, 'Gazinonun arka salonunda yedi masa. Her birinin üstünde bir cezve.'],
      [N, 'Gümüş masada Lâl Hanım. Pirinç masa boş; Arda’nın yeri. Döküm masada biri oturuyor, sırtı sana dönük.'],
      [N, 'Cam masa elli yıldır boş. Toprak masada kırık bir cezve. Yedinci masa bomboş; kimse kimin olduğunu bilmiyor.'],
      [N, 'Bakır masaya senin cezveni koyuyorlar. Cezve bir an ocağın kenarında duruyor, sonra kendi kendine kayıp yere düşüyor. Çın.'],
      ['lal', 'Bakır ocaktan düştü. Borcu var. Elli yıllık iki dilek açık: Saniye’nin ve Defne’nin.'],
      ['lal', 'Yedi gün. Yedinci gece ya borç kapanır ya bakır gümüşün emanetine geçer.'],
      [N, 'Döküm masadaki kadın dönüyor. Gözlüğü burnunun ucunda. Nurhan Hoca.'],
      ['hoca', 'Pazartesi derse geç kalma. Sınav sonuçları var.']],
      tepki: [{ satir: 7, secenekler: [{ t: 'Hocam?!', y: 0, cevap: 'Evet. Ben de.' }, { t: '(yut)', y: 0 }] }],
      next: 'd7b' },

    d7b: { set: 'gazino', mood: 'gergin', on: ['lal', 'hoca'], soru: 'Ocak’a ne diyeceksin?', lines: [
      ['hoca', 'Döküm unutturur. İstersen bakırın borcu unutulur. Herkes unutur, sen de.'],
      ['lal', 'Sen de bir zaman bir şey diledin, Nurhan. Ne unuttuğunu hatırlıyor musun?'],
      [N, 'Nurhan Hoca cevap vermiyor. Defterine bir şey yazıyor.'],
      [N, 'Yedi masa sana bakıyor. Bakır cezve yerde, sapındaki çizik kalp yukarı dönük.']],
      ipucu: 'Ocak bir mahkeme gibi. Ama burada herkesin bir borcu var.',
      choices: [
        { t: 'Cezveyi yerden al. “Yedi gün. Kapatacağım.”', to: 'd8', guven: { anne: +1, kaan: +1 } },
        { t: 'Nurhan Hoca’ya dön: “Unutturmak bir çözüm değil.”', to: 'd8', guven: { anne: +1 }, set: 'hocaya_cikis' }] },

    d8: { set: 'sokak', mood: 'gece', on: ['kaan?k4_kaan_izle', 'hoca?hocaya_cikis'], son: true, lines: [
      ['hoca', 'Değil. Ama bazen tek çözüm odur. Pazartesi konuşuruz.', 'hocaya_cikis'],
      [N, 'Gazinodan çıkıyorsun. Sahil yolu bomboş. Cezve yeleğinin cebinde, ağır.'],
      [N, 'Gazinonun saati dokuzu vuruyor. Cebindeki fişin arkasında da aynı saat yazıyordu.', 'f4_fis'],
      [N, 'Palmiyelerin altında biri duruyor. Kaan. Gelmeyeceğini söylemişti.', 'k4_kaan_izle'],
      [N, 'Kaan gazinonun kapısına bakıyor. İçeri bakmak istemiyor gibi, yine de bakıyor. Seni görünce arkasını dönüp gidiyor.', 'k4_kaan_izle'],
      [N, 'Yolun sonunda gazinonun neonu sönüyor. Yalnızca iki harf yanık kalıyor: G ve F.'],
      [N, 'Yedi gün: elli yıllık bir borcu, yarım kalmış bir şarkıyı ve bir bahçe kapısını kapatmak için.'],
      [N, 'Cebinde telefon titriyor. Ece: “Yarın okula birlikte gidelim mi? Mert sana bir şey çizdi.”']],
      gelecek: 'Gelecek bölümde: Söylenmeyen Kelime. Ece’nin söylemediği bir kelime var. Ve kime söylenmediğini biliyorsun.' }
  }
};
