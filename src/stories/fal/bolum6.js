import { N } from '../_ortak.js';

// Telve Yalan Söylemez · Bölüm 6: "Elli Yıllık Sayfa"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FAL_KANON.md
// Salı sabahı veda: Ece'nin annesi ve Mert İzmir'e gider. Arka merdivende Kaan'ın tam itirafı. Köpük'te gizli toplantı, altı
// sandalye. Çarşamba Ocak defterinin 1974 sayfası: yırtık, gümüş mürekkep, "Üçüncü kız kuliste ağladı." Anneanne yokuşa iner.
// Bitiş: pervazda boş bir şişe; "hayır" geri geldi. Kaan karşılığında senin adını verdi, artık söyleyemiyor.
// Mekânlar: sokak (yokuş), okul, kafe (Köpük), oda.
// Okunan önceki bayraklar: k1_ece_*, k2_anne_*, k3_defne_*, k4_kaan_*, k4_lal_*, k5_hoca_*, k5_arda_*.
// Büyük kararlar:
//   k6_kaan_affet / k6_kaan_kiz      Kaan'ın itirafından sonra (g2b)
//   k6_anne_indir / k6_anne_birak    anneanne yokuşa ilk kez iniyor: koluna gir ya da kendi insin (g5)
// Küçük bayraklar: hocaya_okudu (7. bölümde okunur).
// Mini oyunlar: g6sira orta kahve (sıra) · g6kanit kuzenlerin arasına ne koyarsın (kanıt) · g1 süreli karar.

export const cast = {
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] }
};

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Nurhan Hoca döküm ailesinden. Ocak’ın defterini tutuyor.'],
    ['Nurhan Hoca’ya her şeyi anlattın.', 'k5_hoca_guven'],
    ['Nurhan Hoca’dan uzak durdun.', 'k5_hoca_kac'],
    ['Arda’nın perşembe yürüyüşüne evet dedin.', 'k5_arda_evet'],
    ['Arda’yı Ece’ye yönlendirdin.', 'k5_arda_ece'],
    ['Ece altı söylenmemiş kelimesini söyledi. Yedincisi sana.']],
  gorevler: [
    { id: 't6_sayfa', ad: 'Elli yıllık sayfa', alt: 'Çarşamba Ocak’ın defteri açılacak. O güne kadar kimin ne sakladığını öğren.',
      adimlar: [{ id: 'kahve', ad: 'Ekibe orta kahve yap' }, { id: 'kuzen', ad: 'Kuzenleri barıştır' }, { id: 'defter', ad: '1974 sayfasını oku' },
        { id: 'anne', ad: 'Anneanneni yokuşta bekle' }],
      gerek: 3,
      odul: { guven: { defne: +1 }, not: 'Defne sana daha çok güveniyor · ipucu: bedel satırı sonradan yazılmış.' } }],
  nodes: {
    g6soguk: { set: 'oda', mood: 'sihir', soguk: true, lines: [
      [N, 'Pervazda bir fincan. Telvesi kurumuş.'],
      [N, 'Telvenin içinde harfler beliriyor, biri onları içeriden yazıyor gibi.'],
      [N, 'Üç harf. Senin adının ilk üç harfi. Sonra siliniyor.']],
      next: 'g1' },

    g1: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 6 · Elli Yıllık Sayfa', on: ['ece'], sure: 10, soru: 'Araba kalkıyor. Ne yapacaksın?', lines: [
      [N, 'Salı sabahı yedi. Yokuşun dibinde İzmir plakalı beyaz bir araba. Ece’nin teyzesinin kocası bagajı kapatıyor.'],
      [N, 'Ece’nin annesi ön koltukta. Camı indirmiyor. Mert arkada, yüzü cama yapışmış.'],
      [N, 'Ece korkuluğa yaslanmış. Babası arkasında, elleri ceplerinde.'],
      ['ece', 'Bir ay dedi. Bir ay sonra döner. Mert okula orada başlayacak. Bir aylığına.'],
      [N, 'Mert camın arkasından iki kısa bir uzun vuruyor. Ece’nin dudakları titriyor.'],
      [N, 'Motor çalışıyor.']],
      ipucu: 'Bir veda anında yalnızca bir şeye yetişebilirsin.',
      choices: [
        { t: 'Arabanın camına vur: iki kısa, bir uzun.', to: 'g1b', set: 'mert_parola', guven: { ece: +1 } },
        { t: 'Ön cama eğil: “Teyze, Ece iyi olacak.”', to: 'g1b', guven: { ece: +1, anne: +1 } },
        { t: 'Ece’nin yanında dur.', to: 'g1b', varsayilan: true, guven: { ece: +1 } }] },

    g1b: { set: 'sokak', mood: 'safak', on: ['ece'], lines: [
      [N, 'Mert camı açıyor. Avucuna mavi bir terlik bırakıyor; kalesinin kapısı. “Ablam içine girsin diye” diyor.', 'mert_parola'],
      [N, 'Araba yokuşun dibinden dönüp gözden kayboluyor. Ece bir süre yola bakıyor.'],
      ['ece', 'Ben yeter desem bu biter mi? Hepimiz gideriz. Annem de, ben de.'],
      ['ece', 'Ama dersem bir kelime kaybedeceğim. Yedinciyi. Onu daha söylemedim.'],
      [N, 'Ece bir simit alıp ikiye bölüyor. Bu sabah küçük yarısını sana veriyor. Fark etmiyor bile.']],
      next: 'g1c' },

    g1c: { set: 'sokak', mood: 'safak', on: ['ece'], soru: 'Ece’ye simidi söyleyecek misin?', lines: [
      [N, 'Okul yolunda Ece hiç konuşmuyor. Eczanenin camında ikinizin yansıması; Ece’nin elinde büyük yarı.'],
      ['ece', 'Babam dün gece bana “Sen istedin, değil mi?” dedi. Taşınmamayı. Nereden bildi, bilmiyorum.'],
      ['ece', 'Ben de “Evet” dedim. Yalan söyleyemedim. Sonra ikimiz de mutfakta oturduk, hiç konuşmadık.'],
      [N, 'Ece simidinden bir ısırık alıyor. Elindeki yarının büyük olduğunu şimdi fark ediyor ve duruyor.'],
      ['ece', 'Ay. Ben... Sana hep büyüğünü verirdim.']],
      ipucu: 'Küçük bir şey. Ama bazen küçük şeyler büyük bir şeyin başlangıcıdır.',
      choices: [
        { t: '“Büyüğü bu sabah senin. Bundan sonra da.”', to: 'g1d', guven: { ece: +1 } },
        { t: 'Gül. Yarısını değiştir.', to: 'g1d', set: 'simit_degis' }] },

    g1d: { set: 'sokak', mood: 'safak', on: ['ece'], lines: [
      [N, 'Ece gülüyor; yarıları değiş tokuş ediyorsunuz. “Eski düzen” diyor. “Biraz daha.”', 'simit_degis'],
      [N, 'Ece büyük yarıyı bir süre elinde tutuyor. Sonra bir ısırık alıyor. “Bundan sonra” diyor. “İzmir’de de.”', '!simit_degis'],
      [N, 'Okulun kapısında ayrılıyorsunuz. Ece müzik odasına, sen sınıfa.']],
      next: 'f6ucak' },

    // Eklenen sahne (gündelik komedi): biyoloji dersinde kâğıt uçak.
    f6ucak: { set: 'okul', on: [], soru: 'Uçak kimin?', lines: [
      [N, 'Biyoloji dersi. Arka sıralardan bir kâğıt uçak süzülüp tam önündeki sıraya konuyor.'],
      [N, 'Öğretmen senden hızlı davranıyor. Uçağı açıp gözlüğünü indiriyor ve sesli okuyor: “Arka merdiven. İkinci teneffüs. Lütfen.”'],
      [N, 'Sınıf bir ağızdan “Oooo” diyor. Arka sırada Kaan’ın kulakları domates gibi.'],
      [N, 'Öğretmen kâğıdı havada sallıyor. Bu kimin, bilmek istiyor.']],
      ipucu: 'Bir kâğıdı sahiplenmek, yazanı da sahiplenmektir.',
      choices: [
        { t: 'Elini kaldır: “Benim, hocam. Bana yazılmış.”', to: 'f6ucak2', set: 'f6_ucak' },
        { t: 'Önüne bak, hiçbir şey bilmiyormuş gibi yap.', to: 'f6ucak2', guven: { kaan: -1 } }] },

    f6ucak2: { set: 'okul', on: [], lines: [
      [N, 'Öğretmen kâğıdı katlayıp sana uzatıyor. “Teneffüste aşk, derste mitokondri” diyor. Sınıf kahkahayı basıyor.', 'f6_ucak'],
      [N, 'Kimse çıkmayınca öğretmen kâğıdı çöpe atıyor. Kaan dersin sonuna kadar başını kaldırmıyor.', '!f6_ucak'],
      [N, 'Zil çalınca spor salonunun arkasındaki merdivene yürüyorsun.']],
      next: 'g2' },

    g2: { set: 'okul', on: ['kaan'], lines: [
      [N, 'İkinci ders arası, spor salonunun yanındaki arka merdiven. Kırık camı bantlı. Kaan basamakta oturuyor, defteri dizinde.'],

      ['kaan', 'Çarşamba demiştim. Ama bugün anlatacağım. Bir gün daha bekleyemem.'],
      ['kaan', 'Geçen kış o kadın kapımızı çaldı. Babaanneni değil, anneanneni sordu. Bakırın torunu kim, kaç yaşında, ne zaman doğdu.'],
      ['kaan', 'Senin adını ve doğum gününü ben buldum. Okulun sitesinden, bir fotoğraftan. Ona ben verdim.'],
      [N, 'Kaan defterden bir sayfa koparıp sana uzatıyor. Kendi el yazısıyla kopyalanmış mesajlar.'],
      [N, 'Son mesaj: “Kelimeye kelime, çocuk. Herkesin bir fiyatı var. Seninki ne?”']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Sen mi?!', y: -1, cevap: 'Ben.' }, { t: '(sayfayı al)', y: 0 }, { t: 'Devam et.', y: 1, cevap: 'Daha kötüsü var.' }] }],
      next: 'g2a' },

    g2a: { set: 'okul', on: ['kaan'], lines: [
      ['kaan', 'Provada ışıkları ben söndürdüm. Yarım saniye. Ondan mesaj gelmişti: “Yarım saniye yeter.” Defne o an çantanı aldı.'],
      ['kaan', 'Sana sigorta attı dedim. Yalan söyledim.'],
      [N, 'Sen o gün boncuğunu görmüştün. Dönüyordu.', 'k4_kaan_izle'],
      [N, 'Sen o gün yüzüne söylemiştin. Haklıydın.', 'k4_kaan_yuzles'],
      [N, 'Kaan bileğindeki boş ipi çekiştiriyor. Sesi bir an kesiliyor, sonra devam ediyor.'],
      ['kaan', 'Gösteri gecesi Hoca herkese döküm verdi. Ben içmedim. Kabine kaçtım.'],
      ['kaan', 'Unutmak istemedim. Seni.'],
      [N, 'Kırık camdan rüzgâr giriyor. Kaan ilk defa vitrinlere, camlara bakmıyor. Sana bakıyor.']],
      next: 'g2b' },

    g2b: { set: 'okul', on: ['kaan'], soru: 'Kaan’ı affedecek misin?', lines: [
      ['kaan', 'Babaannemi kurtarmak istedim. Bir cezve, bir çizgi. Kolay sandım.'],
      ['kaan', 'Sonra sen oldun. Simitçinin camına bakıp saçını düzelttiğin sabah.'],
      [N, 'Elinde onun kopyaladığı mesajlar var. Adın, doğum günün, provanın saati. Hepsi onun el yazısıyla.']],
      ipucu: 'Kaan seni bir kadına sattı ve sonra senin için ondan döndü. İkisi de doğru.',
      choices: [
        { t: 'Yanına otur: “Seni affediyorum. Ama bir daha bana yalan söyleme.”', to: 'g2c', set: 'k6_kaan_affet', guven: { kaan: +2 },
          buyuk: 'Kaan’ı affettin.' },
        { t: 'Ayağa kalk: “Benim adımı ona sen verdin.”', to: 'g2c', set: 'k6_kaan_kiz', guven: { kaan: -2 },
          buyuk: 'Kaan’ı affetmedin. Adını o kadına o vermişti.' }] },

    g2c: { set: 'okul', on: ['kaan'], lines: [
      [N, 'Kaan başını dizlerine koyuyor. Bir süre öyle duruyor. Sonra boncuğu olmayan bileğindeki ipi senin bileğine bağlıyor.', 'k6_kaan_affet'],
      ['kaan', 'Söz. Kelimesi kelimesine.', 'k6_kaan_affet'],
      [N, 'Kaan bir şey demiyor. Kulakları kıpkırmızı. Sayfayı senin elinde bırakıp merdivenden iniyor.', 'k6_kaan_kiz'],
      ['kaan', 'Haklısın. Bunu düzelteceğim. Nasıl olursa.', 'k6_kaan_kiz'],
      ['kaan', 'Bir de... uçağı sahiplendin. Sağ ol. Bütün okul konuşacak ama.', 'f6_ucak'],
      [N, 'Zil çalıyor. Kırık camın bantı rüzgârda hışırdıyor.']],
      next: 'g3' },

    g3: { set: 'okul', on: ['arda', 'ece'], lines: [
      [N, 'Okul çıkışında kapının önünde bir bisiklet. Arda, sepetinde bir termos ıhlamur.'],
      ['arda', 'Ece için. Sabah veda vardı, duydum. Ihlamur iyi gelir. Büyüsüz.'],
      [N, 'Ece termosu alıyor. Arda’nın kulakları kızarıyor. Pazartesi ona yönlendirdiğin bakış bu.', 'k5_arda_ece'],
      [N, 'Ece termosu alıyor. Arda göz ucuyla sana bakıyor; perşembe sözü aklında.', 'k5_arda_evet'],
      ['arda', 'Köpük’te toplanıyoruz. Kapıya “Tadilat” yazdım. Defne de geliyor. Kaan da.'],
      ['ece', 'Ne için toplanıyoruz?'],
      ['arda', 'Elli yıldır kelime biriktiren biri kendi kelimesini arıyordur. Neyi aradığını bulursak ne istediğini de buluruz.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Çok tatlısın.', y: 1, cevap: 'Söyleme. Kulaklarım.' }, { t: '(termosa bak)', y: 0 }] }],
      next: 'f6mert' },

    // Eklenen sahne (yan karakter): İzmir'den Mert arıyor.
    f6mert: { set: 'sokak', on: ['ece'], soru: 'Mert’e ne diyeceksin?', lines: [
      [N, 'Köpük’e yürürken Ece’nin telefonu çalıyor. Görüntülü arama: Mert. Arkasında bir yabancı odanın beyaz duvarı.'],
      [N, 'Mert ağlıyor. Teyzesinin oğlu kapıya iki kısa bir uzun vurmayı bilmiyormuş; kimse parolayı bilmiyormuş orada.'],
      [N, 'Ece konuşmaya çalışıyor, sesi çıkmıyor. Telefonu sana uzatıyor.'],
      [N, 'Mert’in mavi terliği hâlâ çantanda.', 'mert_parola']],
      ipucu: 'Sekiz yaşında bir çocuğa uzaktan bir kale kurdurabilirsin. Ya da ablasını ona geri verebilirsin.',
      choices: [
        { t: '“Mert, oradaki kolilerden yeni bir kale yap. Parolayı kuzenine sen öğret.”', to: 'f6mert2', set: 'f6_kale' },
        { t: 'Telefonu Ece’ye geri ver, elini omzuna koy.', to: 'f6mert2', guven: { ece: +1 } }] },

    f6mert2: { set: 'sokak', on: ['ece'], lines: [
      [N, 'Mert burnunu çekip düşünüyor. Sonra ekranın dışına doğru bağırıyor: “Koli lazım!” Kapanmadan önce bir terlik görünüyor.', 'f6_kale'],
      [N, 'Ece’nin sesi önce titriyor, sonra düzeliyor. Mert’e nakaratı söylüyor, yüksek yere gelmeden önce susuyor. Mert gülüyor.', '!f6_kale'],
      [N, 'Ece telefonu cebine koyup Arda’nın bisikletinin zilini bir kere çalıyor. Teşekkür gibi.']],
      next: 'g3b' },

    g3b: { set: 'kafe', on: ['arda', 'ece', 'defne', 'kaan'], lines: [
      [N, 'Köpük’ün kapısında elle yazılmış bir kâğıt: “Tadilat.” İçeride altı sandalye bir masanın etrafına dizilmiş.'],
      [N, 'Ece, Defne, Arda, Kaan, sen. Altıncı sandalye boş.'],
      [N, 'Kaan senden bir sandalye uzağa oturuyor. Aradaki boşluğu kimse doldurmuyor.', 'k6_kaan_kiz'],
      [N, 'Defne çantasından katlanmış bir kâğıt çıkarıyor. İmzasız, gümüş mürekkeple yazılmış.'],
      ['defne', '“Fincanının ikizi bakırdan doluyor. Bir kere dile; baksın sana.” Gösteriden üç gün önce kapımın altındaydı.'],
      ['defne', 'O kadın bu kişiye de mesaj yollamış. Herkese yollamış.'],
      ['arda', 'Önce kahve. Düşünmeden önce kahve.']],
      next: 'g6sira' },

    // Mini oyun (sıra): Köpük'te dört kişilik orta kahve.
    g6sira: { set: 'kafe', on: ['arda'], lines: [
      ['arda', 'Bakır, sen yap. Dört orta. Bir de Kaan’a sade, o başka türlü içmez.']],
      ipucu: 'Orta kahvenin sırrı sabır. Ateş bir kere daha.',
      oyun: { tur: 'sira', soru: 'Orta kahveyi sırayla yap.', hata: 3,
        kartlar: ['Cezveye soğuk su koy', 'Kahveyle şekeri birlikte ekle', 'Bir kere karıştır', 'Kısık ateşte köpürt', 'Köpüğü fincanlara paylaştır', 'Bir kere daha ateşe ver'] },
      choices: [
        { t: 'Kahve kıvamında oldu.', to: 'f6zabita', sonuc: 'dogru', adim: 't6_sayfa.kahve', guven: { arda: +1 } },
        { t: 'Köpük kaçtı.', to: 'f6zabita', guven: { arda: -1 }, set: 'kopuk_kacti' }] },

    // Eklenen sahne (komplikasyon): "Tadilat" kâğıdı zabıtayı çağırıyor.
    f6zabita: { set: 'kafe', on: ['arda', 'ece', 'defne', 'kaan'], soru: 'Zabıtaya ne diyeceksiniz?', lines: [
      [N, 'Kapı çalıyor. Camın arkasında lacivert üniformalı bir zabıta, elinde bir dosya. Gözü kapıdaki “Tadilat” kâğıdında.'],
      [N, 'Tadilat ruhsatını görmek istiyor. Arda’nın yüzü önlüğünün rengini alıyor.'],
      ['arda', 'Ruhsat... Babaannemin zamanında ruhsat mı vardı ki?'],
      [N, 'Defne kronometresine bakıyor. Kaan tezgâhın arkasındaki boya fırçasını görüyor; geçen yazdan kalmış, kuru.']],
      ipucu: 'Yalan da bir dilek gibidir: kelimesi kelimesine tutar.',
      choices: [
        { t: 'Fırçayı kap, duvarı boyuyormuş gibi yap.', to: 'f6zabita2', set: 'f6_boya' },
        { t: 'Kapıyı aç: “Kapalıyız. Arkadaşlarla oturuyoruz, o kadar.”', to: 'f6zabita2', guven: { arda: +1 } }] },

    f6zabita2: { set: 'kafe', on: ['arda', 'ece', 'defne', 'kaan'], lines: [
      [N, 'Zabıta seni duvarın önünde, kuru fırçayla görünce bir süre bakıyor. Sonra kâğıda bir şey yazıyor: “Tadilat sürüyor.” Gidiyor.', 'f6_boya'],
      [N, 'Ece kahkahayı tutamıyor. Duvarda fırçanın bıraktığı tek gri çizgi kalıyor, Arda onu silmeye kıyamıyor.', 'f6_boya'],
      [N, 'Zabıta içeri bakıyor: beş genç, altı sandalye, dört fincan. Başını sallıyor, kâğıdı kapıdan söküp Arda’ya veriyor.', '!f6_boya'],
      ['arda', 'Doğruyu söyleyince kâğıt da gitti. Babaannem bunu görse gülerdi.', '!f6_boya']],
      next: 'g3c' },

    g3c: { set: 'kafe', on: ['arda', 'ece', 'defne', 'kaan'], soru: 'Ekibi kim toparlayacak?', lines: [
      [N, 'Köpük fincanların kenarından taşıyor. Arda bir şey demiyor, bezle siliyor.', 'kopuk_kacti'],
      ['kaan', 'Köpüksüz kahve sözsüz şarkı gibidir. Babaannem öyle der.'],
      ['ece', 'Peki ne yapacağız? Cumartesiye beş gün var.'],
      ['defne', 'Bu kişi bir plan yapabilir. Kronometreyle.'],
      [N, 'Herkes sana bakıyor. Altıncı sandalye hâlâ boş.']],
      ipucu: 'Bir ekibi kimin yönettiği, kimin konuştuğunu belirler.',
      choices: [
        { t: '“Herkes bir kâğıda söylemediği bir kelimeyi yazsın.”', to: 'g3d', set: 'ekip_hep', guven: { ece: +1, defne: +1 } },
        { t: '“Defne yönetsin. Kronometre onda.”', to: 'g3d', guven: { defne: +2 } },
        { t: '“Ben karar veririm. Cezve benim.”', to: 'g3d', guven: { anne: +1, defne: -1 } }] },

    g3d: { set: 'kafe', on: ['arda', 'ece', 'defne', 'kaan'], lines: [
      [N, 'Kâğıtlar masanın ortasında. Ece: “Korkuyorum.” Arda: “Ben de.” Defne: “Babaannemin bana bakmasını istiyorum.”', 'ekip_hep'],
      [N, 'Kaan’ın kâğıdında karalanmış bir ad var. Altında yalnızca bir O harfi. Kaan kâğıdı hemen katlıyor.', 'ekip_hep'],
      [N, 'Defne bir peçeteye saatleri yazıyor: çarşamba defter, perşembe arşiv, cumartesi Ocak. Kronometreyi masanın ortasına koyuyor.', '!ekip_hep'],
      ['arda', 'Bu masada altıncı sandalye neden boş?'],
      ['defne', 'Çünkü elli yıldır birinin yeri boş. Babaannem de hep fazladan bir sandalye koyar.'],
      [N, 'Toplantı bitince Defne ikiz fincanı çantasına koyuyor. Kapıdan Kaan’la aynı anda çıkıyorlar ve kapının önünde duruyorlar.']],
      next: 'g6kanit' },

    // Mini oyun (kanıt): kuzenlerin arasına ne koyarsın?
    g6kanit: { set: 'sokak', on: ['defne', 'kaan'], lines: [
      ['defne', 'Sen o kadına kapıyı açtın, Kaan. Bu kişinin evine. Babaannemin evine.'],
      ['kaan', 'Sen de çantayı açtın. Aynı yarım saniyede.'],
      [N, 'İkisi de sana dönüyor. Aralarına bir şey koyman lazım.']],
      ipucu: 'İkisi de aynı kadına bakmak istiyor. Onları bağlayan şeyi göster.',
      oyun: { tur: 'kanit', kim: 'defne', soru: 'Kuzenlerin arasına ne koyuyorsun?', esyalar: [
        { id: 'ip', ad: 'Kaan’ın bileğindeki ip', t: 'Boncuğunu babaannesine verdi. İp boş kaldı.', sonuc: 'dogru', tepki: 'Defne boş ipe bakıyor. “Ona verdin mi?” diyor. Kaan başını sallıyor.' },
        { id: 'foto', delil: 'uc_kiz', sonuc: 'dogru', tepki: 'Üç kız. Defne fotoğrafı Kaan’a uzatıyor. İkisi aynı anda kenardaki kıza bakıyor.' },
        { id: 'kronometre', ad: 'Defne’nin kronometresi', t: 'Sıfıra sayıyor. Durmuyor.', sonuc: 'yanlis', tepki: 'Defne kronometreyi elinden kapıyor. “Bu bir şey ölçmez artık” diyor.' },
        { id: 'zil', ad: 'Arda’nın bisiklet zili', t: 'Kapının önünde, çınlıyor.', sonuc: 'komik', tepki: 'Zil çalıyor. İkisi de irkiliyor, sonra ikisi de gülüyor.' }] },
      choices: [
        { t: 'Kuzenler barıştı.', to: 'g3e', sonuc: ['dogru', 'komik'], adim: 't6_sayfa.kuzen', guven: { defne: +1, kaan: +1 }, set: 'kuzen_baris' },
        { t: 'Kuzenler ayrı yönlere yürüdü.', to: 'g3e', guven: { defne: -1 } }] },

    g3e: { set: 'sokak', on: ['arda'], soru: 'Arda’ya ne diyeceksin?', lines: [
      [N, 'Defne ve Kaan yokuşa birlikte çıkıyor. Arada bir biri ötekine omuz atıyor.', 'kuzen_baris'],
      [N, 'Defne sahile, Kaan yokuşa yürüyor. İkisi de arkasına bakmıyor.', '!kuzen_baris'],
      [N, 'Arda bisikletini senin yanında itiyor. Zil arada bir kendi kendine çınlıyor.'],
      [N, 'Önlüğünün cebinde katlanmış “Tadilat” kâğıdı duruyor. Atmamış.', '!f6_boya'],
      [N, 'Elinde hâlâ fırçadan kalma gri bir leke var. Arda bakıp bakıp gülüyor: “Usta,” diyor sana. “Yarın gel, duvarın kalanını da boya.”', 'f6_boya'],
      ['arda', 'Bir şey soracağım. Büyüsüz bir soru. Bu iş bitince ne olacak? Cezve, Ocak, hepsi.'],
      ['arda', 'Ben pirinçle büyüdüm. Babaannem hep “Pirinç bekletir, insan beklemesin” derdi. Ben hep bekledim.'],
      [N, 'Arda gülüyor ama gözleri sahile, Köpük’ün camına kayıyor. Orada Ece’nin bıraktığı ıhlamur termosu duruyor.']],
      ipucu: 'Arda beklemekten yoruldu. Ona bir şey söyleyebilirsin.',
      choices: [
        { t: '“Bekleme o zaman. Söyle.”', to: 'g4', guven: { arda: +1 }, set: 'arda_soyle' },
        { t: '“Önce cumartesi. Sonra her şey.”', to: 'g4', guven: { anne: +1 } }] },

    g4: { set: 'okul', mood: 'gergin', on: ['hoca'], lines: [
      [N, 'Arda bisikletin zilini bir kere çalıyor. “Söyleyeceğim” diyor. “Ece’ye. Cumartesiden önce.”', 'arda_soyle'],
      [N, 'Çarşamba, okuldan sonra. Nurhan Hoca’nın sınıfı boş. Masada deri kaplı kalın bir defter.'],
      ['hoca', 'Söz verdim. Sen de bana her şeyi anlattın. Gel.', 'k5_hoca_guven'],
      [N, 'Hoca yok. Defter sıranın üstünde, yanında bir not: “Okuyan döküm içer. Ben içtim. Sen okursan unutma diye yazıyorum. N.”', 'k5_hoca_kac'],
      [N, 'Defteri açıyorsun. 1974 sayfası: “Bakır · Saniye · ‘Nermin hiç gitmesin.’”'],
      [N, 'Altındaki bedel satırı başka bir el yazısıyla eklenmiş: “Bedel: özür. Gümüşe çöktü.” Eğik, sivri harfler. Gümüş mürekkep.'],
      [N, 'Sayfanın alt yarısı yırtık. Yırtığın kenarında gümüş mürekkep izleri ve elli yıllık, kahverengi bir saç teli.'],
      [N, 'Kenarda Hoca’nın annesinin solmuş el yazısı: “Üçüncü kız kuliste ağladı. Fincanı yoktu. Cezvesi vardı.”']],
      next: 'g4b' },

    g4b: { set: 'okul', mood: 'gergin', on: ['hoca?k5_hoca_guven'], soru: 'Hoca’nın kendi kaydını okuyacak mısın?', adim: 't6_sayfa.defter', lines: [
      [N, 'Gümüş ailesinin 1974 kaydında bir ad karalanmış. Yanına tek harf: L. Altında: “Yeni bekçi. On altı yaşında. Annesinin yerine.”'],
      ['hoca', 'Annesi o yaz ölmüş. On altı yaşında bir kız gümüşü devralmış. Senin yaşında.', 'k5_hoca_guven'],
      [N, 'Birkaç sayfa ileride bir kayıt daha: “Döküm · Nurhan · 1984 · ‘Rıza’yı unutayım.’”'],
      [N, 'Kaydın yanına yıllar içinde kartpostallar iliştirilmiş. Hepsinin altında “R.” imzası. Biri: “Bisikletle geçtim kapının önünden. Islık çaldım.”'],
      ['hoca', 'Döküm dileyen kendi kaydını okuyamaz. Gözüm kayıyor. Bana ne yazdığını söyler misin?', 'k5_hoca_guven'],
      [N, 'Bu kaydı Hoca hiç okumadı. Okuyamaz. Kendi kaydı.', 'k5_hoca_kac']],
      ipucu: 'Bir kişinin unutmak için dilediği şeyi ona hatırlatmak iyilik mi, zalimlik mi?',
      choices: [
        { t: 'Kaydı ona oku: “Rıza’yı unutayım.”', to: 'g4c', set: 'hocaya_okudu', delil: 'ocak_defteri', guven: { anne: +1 } },
        { t: 'Okuma. Defteri kapat.', to: 'g4c', delil: 'ocak_defteri', guven: { kaan: +1 } }] },

    g4c: { set: 'okul', mood: 'gergin', on: ['hoca?k5_hoca_guven'], lines: [
      [N, 'Adı duyunca Hoca’nın gözleri doluyor. Rıza’yı hatırlamıyor. Ama adın sesini tanıyor. “Islık” diyor. “Biri ıslık çalardı.”', 'hocaya_okudu'],
      [N, 'Sonra cebinden döküm cezveyi çıkarıp tek fincan kahve yapıyor. Okuyan döküm içer. Kendisi içiyor.', 'hocaya_okudu'],
      ['hoca', 'Yarın bunu hatırlamayacağım. Sen hatırla.', 'hocaya_okudu'],
      [N, 'Defteri kapatıyorsun. Gümüş mürekkep parmağına bulaşmış. Yırtık sayfanın öbür yarısı bir yerde.'],
      [N, 'Kalbin ortasındaki çizik. Bedel satırındaki el yazısı. Kuliste ağlayan üçüncü kız. Hepsi aynı kalemin ucunda.']],
      next: 'f6orkide' },

    // Eklenen sahne (gizem): defterin arasındaki kuru orkide.
    f6orkide: { set: 'okul', mood: 'gergin', on: [], soru: 'Orkideyi alacak mısın?', lines: [
      [N, 'Defteri çantana yaslarken sayfaların arasından ince, kahverengileşmiş bir şey kayıyor. Kurumuş bir orkide yaprağı.'],
      [N, 'Yaprağın düştüğü sayfa 1974. Tam yırtığın hizasında, kâğıtta yaprağın bıraktığı soluk bir leke var.'],
      [N, 'Biri bu sayfayı yırtarken elinde bir orkide tutuyormuş. Ya da saçında.'],
      [N, 'Açık pencereden rüzgâr giriyor. Yaprak masanın kenarına doğru kayıyor, birazdan yere düşecek.']],
      ipucu: 'Bir çiçek kimin olduğunu söylemez. Ama kimin hatırlayacağını bilir.',
      choices: [
        { t: 'Yaprağı peçeteye sar, cebine koy.', to: 'g5', set: 'f6_orkide' },
        { t: 'Yaprağı sayfaya geri koy, defteri kapat.', to: 'g5', guven: { anne: +1 } }] },

    g5: { set: 'sokak', on: ['anne'], soru: 'Anneannene yardım edecek misin?', lines: [
      [N, 'Eve dönerken yokuşun başında anneannen duruyor. Ayağında tozunu sildiği eski ayakkabılar.'],
      ['anne', 'Fırına ineceğim. Ekmek. Elli yıldır karşı kaldırımdan giderim, bugün bu kaldırımdan.'],
      [N, 'İlk basamağa adım atıyor. Bir an duruyor; dizleri titriyor.'],
      ['anne', 'Kolumu tutma. Bunu kendim yapmam lazım. Ama sen yanımda yürü.', 'k2_anne_saril'],
      ['anne', 'Bana kızgındın. Biliyorum. Ama şimdi yanımda yürür müsün?', 'k2_anne_kiz'],
      [N, 'Kendi isteği bu. Ama dizleri titriyor ve yokuş uzun.']],
      ipucu: 'Elli yıllık bir yokuşu bir insan kendi ayağıyla mı inmeli, yoksa bir kolla mı?',
      choices: [
        { t: 'Koluna gir. “Seni tutmuyorum anneanne. Yalnızca yürüyorum.”', to: 'g5b', set: 'k6_anne_indir', adim: 't6_sayfa.anne', guven: { anne: +2 },
          buyuk: 'Anneanneni yokuştan koluna girerek indirdin.' },
        { t: 'Bir adım geride kal. Kendi insin.', to: 'g5b', set: 'k6_anne_birak', adim: 't6_sayfa.anne', guven: { anne: +1 },
          buyuk: 'Anneannenin yokuşu kendi başına inmesine izin verdin.' }] },

    g5b: { set: 'sokak', on: ['anne'], lines: [
      [N, 'Kolu kolunda. Anneannen her basamakta biraz daha az titriyor. Fırının önüne kadar iniyorsunuz.', 'k6_anne_indir'],
      ['anne', 'Bak. İndim. Elli yıl. Bir ekmek için.', 'k6_anne_indir'],
      [N, 'Anneannen yarı yolda duruyor. Bir süre bekliyor, sonra bir adım daha atıyor. Sen arkasında. Fırına yetişemiyor ama durduğu yerden dönmüyor.', 'k6_anne_birak'],
      ['anne', 'Yarı yol. Bugün buraya kadar. Yarın bir adım daha.', 'k6_anne_birak'],
      [N, 'Yokuşun sonunda yeşil kapı görünüyor. Nermin Hanım bahçede, hasır sandalyeden kalkmış. İki kadın birbirine bakıyor; aralarında yarım yokuş.'],
      ['anne', 'Cumartesi Ocak’a ben de geleceğim. Bu sefer kendi ayağımla.']],
      next: 'f6ekmek' },

    // Eklenen sahne (gündelik): fırıncı Saniye'yi görüyor.
    f6ekmek: { set: 'sokak', on: ['anne'], soru: 'İkinci ekmeği ne yapacaksın?', lines: [
      [N, 'Fırıncı tezgâhın arkasından fırlıyor. Kolları unlu. “Saniye Abla!” diye bağırıyor.', 'k6_anne_indir'],
      [N, 'Fırıncı yarı yolda durduğunuzu görünce kapıdan çıkıp yokuşu tırmanıyor. Elinde iki sıcak ekmek. “Saniye Abla!” diye bağırıyor.', 'k6_anne_birak'],
      [N, 'Babası anneannene elli yıl önce veresiye ekmek verirmiş, defterde hâlâ bir borç duruyormuş. Fırıncı bunu gülerek anlatıyor ve para almıyor.'],
      [N, 'Mahallenin pencereleri birer birer açılıyor. Biri el sallıyor, biri gözünü siliyor.'],
      [N, 'Fırıncı ikinci ekmeği sana veriyor. Gözü yokuşun sonundaki yeşil kapıda.']],
      ipucu: 'Elli yıldır aynı yokuşta oturan iki kadın, iki ekmek.',
      choices: [
        { t: '“Bunu Nermin Hanım’a götürürüm.”', to: 'g5c', set: 'f6_ekmek' },
        { t: 'Ekmeği anneannenin koluna sıkıştır.', to: 'g5c', guven: { anne: +1 } }] },

    g5c: { set: 'sokak', mood: 'gece', on: ['anne'], lines: [
      [N, 'Akşam. Anneannen pencerenin önünde radyoyu açıyor. Nakarat başlıyor.'],
      [N, 'Birkaç saniye sonra yokuşun sonundan başka bir radyo aynı nakaratı çalmaya başlıyor. Biraz gecikmeli, biraz kısık.'],
      ['anne', 'Pazar akşamı açmamıştım. Nermin de bekledi. Elli yıl. Bir akşam açmadım diye bütün gece beklemiş.'],
      [N, 'İki radyo aynı anda yüksek yere geliyor. Anneannen sesini açmıyor; dudakları kıpırdıyor.'],
      ['anne', 'Leman da dinlerdi bu şarkıyı. Kuliste. Bize bakarak.'],
      [N, 'Cebindeki kuru yaprağı çıkarıp gösteriyorsun. Anneannen dokunmuyor. “Saçına orkide takardı” diyor. “Bir tek o.”', 'f6_orkide'],
      [N, 'Yeşil kapının önüne bıraktığın ekmek yok artık. Nermin Hanım mutfağının ışığını yakmış.', 'f6_ekmek']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Bekledi mi?', y: 0, cevap: 'Bekledi. Hep bekler.' }, { t: '(radyoyu aç)', y: 1 }] }],
      next: 'f6mesaj' },

    // Eklenen sahne (4. bölümün kararı): Lâl cevap istiyor.
    f6mesaj: { set: 'oda', mood: 'gece', on: [], soru: 'Lâl Hanım’a ne yazacaksın?', lines: [
      [N, 'Odana çıkınca telefonuna kayıtsız bir numaradan mesaj geliyor: “Düşündün mü, bakırın kızı? Düşünmek bedava demiştim.”', 'k4_lal_dusun'],
      [N, 'Odana çıkınca telefonuna kayıtsız bir numaradan mesaj geliyor: “Olmaz demiştin. Hâlâ olmaz mı, bakırın kızı?”', 'k4_lal_ret'],
      [N, 'Altında bir satır daha: “Cumartesiden önce bir cevap. Evet ya da hayır.”'],
      [N, 'Parmakların klavyede “hayır” yazmaya kalkıyor. Harfler ekrana düşmüyor; telefon her seferinde kelimeyi siliyor.'],
      [N, 'Bir haftadır ağzından çıkmayan kelime, parmağından da çıkmıyor.']],
      ipucu: 'Bir kelimeyi söyleyemiyorsan onun kardeşini bulabilirsin. Ya da hiç cevap vermezsin.',
      choices: [
        { t: 'Yaz: “Olmaz.”', to: 'g6', set: 'f6_olmaz' },
        { t: 'Cevap verme. Telefonu ters çevir.', to: 'g6', set: 'f6_sus' }] },

    g6: { set: 'oda', mood: 'gece', on: [], soru: 'Telveye ne yapacaksın?', lines: [
      [N, 'Gece odanda pervazda bir şey parlıyor. Küçük, boş bir cam şişe. Etiketinde gümüş mürekkeple “hayır” ve senin adının baş harfi yazıyor.'],
      [N, 'Ağzını açıp deniyorsun. “Hayır.” Kelime geliyor. Bir hafta sonra ilk kez.'],
      [N, 'Telefonu alıp Lâl’in mesajını açıyorsun. Az önce yazdığın “Olmaz”ın altına bu kez harfler düşüyor: “Hayır.”', 'f6_olmaz'],
      [N, 'Ters çevirdiğin telefonu düzeltiyorsun. Lâl’in sorusu hâlâ cevapsız. Ama artık bir cevabın var.', 'f6_sus'],
      [N, 'Telefonda Kaan’dan bir sesli mesaj. Adını söylemeye çalışıyor. İlk hecede takılıyor. Bir daha deniyor. Gelmiyor.'],
      [N, 'Sonra Kaan’ın sesi: “Orta. Sana Orta diyeceğim. Kahveni nasıl içiyorsan.”'],
      [N, 'Kaan senin hayırını geri almak için bir kelime vermiş. Kelimeye kelime. En değerli kelimesini: senin adını.'],
      [N, 'Sesli mesajı bir kere daha dinliyorsun. Kaan iki kere deniyor, ikisinde de aynı hecede susuyor. Arkadan Nermin Hanım’ın radyosu duyuluyor.'],
      [N, 'Pervazdaki fincanın telvesi yeniden kıpırdıyor.']],
      ipucu: 'Telve bir şey yazmak istiyor. Sen de ona bir şey yazabilirsin.',
      choices: [
        { t: 'Parmağınla telveye yaz: “Kaan.”', to: 'g7', guven: { kaan: +1 }, set: 'telveye_yaz' },
        { t: 'Telveye bak. Ne yazacağını bekle.', to: 'g7', guven: { anne: +1 } }] },

    g7: { set: 'oda', mood: 'gece', son: true, lines: [
      [N, 'Parmağın telveye değince harfler dağılıyor. Bir an Kaan’ın adı beliriyor, sonra telve kendi kendine düzleşiyor. İkiz fincanın öbür yanında, Defne’nin telvesinde, aynı ad şimdi duruyor olmalı.', 'telveye_yaz'],
      [N, 'Telve bir harf yazıyor: L. Sonra yarım bir kalp. Sonra hiçbir şey.', '!telveye_yaz'],
      [N, 'Bugün yine “hayır” diyebiliyorsun. Ama bir kişi artık senin adını hiç söyleyemiyor.', 'k6_kaan_affet'],
      [N, 'Kaan’a kızgınsın. Ama o yine de senin hayırını geri aldı. Adını vererek.', 'k6_kaan_kiz'],
      [N, 'Ece’den bir fotoğraf geliyor: İzmir’de kolilerden yapılmış yamuk bir kale. Kapısında Mert’in yazısı: “PAROLA SOR.”', 'f6_kale'],
      [N, 'Yarın perşembe. Bir hafta boyunca söyleyemediğin bütün hayırlar sırada bekliyor.']],
      gelecek: 'Gelecek bölümde: İlk Hayır. Okulun bodrumunda elli yıldır açılmamış bir kutu. Ve iskelede biri sana bir şey söyleyecek.' }
  }
};
