import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 4: "Sığınaktaki Dolap"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/AIDAT_KANON.md
// Mekânlar: mahzen (sığınak, kazan dairesi), apartman (Remzi Efendi’nin bodrum katı dairesi), ev (Kaya’nın dairesi, 7 numara).
// KARAKTERLER: nalan, remzi, lal, burak, ezgi, kaya.
// Okunan önceki bayraklar: k2_mesaj_herkes, k3_kedi_koru / k3_kedi_soyle / k3_kedi_ikna, k3_kaya_anlasma / k3_kaya_tehdit / k3_kaya_flort,
//   defter_nalan, ezgi_soz / ezgi_hayir, burak_ihbar, zarf_sor, g3_nalan_gulseren.
// Büyük kararlar: k4_burak_savun / k4_burak_teslim / k4_burak_sus (d2, süreli), k4_kamera_nalan / k4_kamera_sakla / k4_kamera_kes (d4).
// Küçük bayraklar: dolap_foto / dolap_olc, zimmet_al / zimmet_nalan, remzi_savun / remzi_sus, g4_gece_sira / g4_gece_karisik, g4_makbuz / g4_remzi_bos.
// Deliller: klasor (d0b, her yolda), anahtar (d1, her yolda), kamera (d4, her yolda).

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  gorevler: [
    { id: 'a4_dolap', ad: 'Sığınaktaki dolap', alt: 'Mühür açılıyor. Bir klasörün yeri, bir anahtarın sahibi ve bir uğultunun kaynağı.',
      adimlar: [{ id: 'dolap', ad: 'Dolaba bak' }, { id: 'zimmet', ad: 'Zimmet defterini bul' }, { id: 'sira', ad: 'Salı gecesini sırala' }, { id: 'kamera', ad: 'Kapı zili kaydını al' }], gerek: 3,
      odul: { guven: { nalan: +1 }, not: 'Komiser Nalan sana daha çok güveniyor · sezon ipucu: kayıttaki tık sesi tek değil, ikiz.' } },
    { id: 'a4_yan', ad: 'Kapıcı dairesi', yan: true, alt: 'Remzi Efendi’nin zarfı polisin elinde. Onu temize çıkaracak bir şey var mı?',
      adimlar: [{ id: 'remzi', ad: 'Remzi Efendi’nin dairesine bak' }], odul: { guven: { remzi: +1 }, not: 'Remzi Efendi’nin makbuzları seninle.' } }],
  onceki: [
    ['Gülseren Hanım’ın sırrını saklayacağına söz verdin.', 'k3_kedi_koru'],
    ['Gülseren Hanım’ın defterini komisere söyledin.', 'k3_kedi_soyle'],
    ['Gülseren Hanım’ı komisere kendisinin gitmesi için ikna ettin.', 'k3_kedi_ikna'],
    ['Kaya’yla anlaştın: senin sessizliğin, onun silinmiş kaydı.', 'k3_kaya_anlasma'],
    ['Kaya’yı komiserle tehdit ettin.', 'k3_kaya_tehdit'],
    ['Kaya’yla flört ettin.', 'k3_kaya_flort'],
    ['Yükselen Asansör’ün tek ortağı S. A. Sözleşmenin altında bir F. var.']],
  nodes: {
    g4soguk: { set: 'mahzen', soguk: true, lines: [
      [N, 'Bir telefon ekranında düz bir çizgi akıyor. Bir akıllı prizin elektrik grafiği bu; saat saat, bir makinenin uykusu kadar sakin.'],
      [N, 'Salı gecesi saat on bir kırk yedide çizgi bir anda yukarı fırlayıp aşağı düşüyor. Biri bir fişi çekmiş, ya da bir şeye çarpmış.'],
      [N, 'Grafiğin sahibi bunu kimseye göstermek istemiyor. Ama bu sabah sığınağın mührü açılıyor.']],
      next: 'd0' },

    d0: { set: 'mahzen', bolum: 'Bölüm 4 · Sığınaktaki Dolap', on: ['nalan', 'remzi'], lines: [
      [N, 'Sabah dokuz. Komiser Nalan kırmızı mumu bir çakıyla kesiyor; mühür kırılınca sığınağın demir kapısı gıcırdayarak açılıyor.'],
      [N, 'Remzi Efendi elinde bir el feneriyle bekliyor. Sana bakıp başını eğiyor, sonra feneri komisere uzatıyor.'],
      ['nalan', 'Kahve getirme demiştim. Getirmedin, aferin. Lal Hanım getirmiş ama, o başka.'],
      [N, 'Lal merdivenin başında karton bir tepsiyle bekliyor; üç kahve, birinin üstüne kalemle “sade” yazılmış. Polis şeridinin önünde duruyor, geçmiyor.'],
      ['nalan', 'Defterin fotoğraflarını gece okudum. Altı yıl, her ay aynı soru: “Bakım yapıldı mı?” Dedeniz çok sabırlı bir adammış.', 'defter_nalan'],
      [N, 'Sığınağın içi soğuk ve nemli. Bir uğultu var; kulağın onu duvarın arkasından, kazan dairesinin tarafından alıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Ben kahveyi severim.', y: 0, cevap: 'Sev. Burada değil.' }, { t: '(gülümse)', y: 1 }, { t: 'Kahvesiz mi?', y: 0, cevap: 'Sakızla.' }] }],
      next: 'd0b' },

    d0b: { set: 'mahzen', on: ['nalan'], delil: 'klasor', adim: 'a4_dolap.dolap', lines: [
      [N, 'Camlı dolabın önüne geçiyorsunuz. Klasörler sırtlarında Necdet Bey’in el yazısıyla diziliyor: Aidat 2015, Aidat 2016, Kazan, Çatı, Deprem Raporu.'],
      [N, 'Alt rafta, “Asansör Teklifleri” ile “Sigorta” arasında bir klasörlük boşluk var. Tozun üstünde temiz, dikdörtgen bir iz kalmış.'],
      ['nalan', 'Kayıp klasör. Dedeniz mesajında “klasörü alacağım” demiş. Demek almış. Ya da almaya çalışmış.'],
      [N, 'Boşluğun hemen yanındaki klasörün sırtında, aynı yazıyla küçük bir etiket var: “Yanındaki: Asansör Bakım 2019-2024.”'],
      ['nalan', 'Neyse ki dedeniz her şeye etiket yapıştırırmış. Ölü bir adamın titizliği, bizim şansımız.'],
      [N, 'Komiser fenerini toza tutuyor. İz dört parmak genişliğinde; ince bir klasör değil, kalın, ağır bir dosya.']],
      ipucu: 'Bir boşluğun ölçüsü, onu dolduran şeyin ne olduğunu söyler.',
      choices: [
        { t: 'Boşluğun fotoğrafını çek, yanına bir cetvel koy.', to: 'd1', set: 'dolap_foto', guven: { nalan: +1 } },
        { t: 'Yanındaki klasörlerle karşılaştır: hangisi bu genişlikte?', to: 'd1', set: 'dolap_olc' }] },

    d1: { set: 'mahzen', on: ['nalan', 'remzi'], lines: [
      [N, 'Fotoğrafı cetvelle çekiyorsun. Komiser “Bunu adli tıbba yollarım” diyor, “başındaki köşeli darbeyle karşılaştırsınlar.”', 'dolap_foto'],
      [N, 'Diğer klasörlerin hepsi iki parmak. Boşluk ise tam dört parmak. Remzi Efendi “Bakım klasörü kalındı” diyor, “her ay bir fatura.”', 'dolap_olc'],
      [N, 'Dolabın kapağının içine iğnelenmiş bir not var, Necdet Bey’in yazısıyla: “Yedek anahtarlar Remzi’de. Emlakçıya anahtar verilmez. N.”'],
      [N, 'Kapının yanındaki dolapta yeşil kaplı bir zimmet defteri duruyor: apartmanın bütün anahtarlarının kime verildiği yazılı.'],
      [N, 'Komiser defteri açıyor ve bir an duruyor. Sığınak sayfası yerinde yok; biri onu düzgünce koparmış, kesik kenarı taze.', 'k2_mesaj_herkes'],
      ['remzi', 'Sayfa yoksa da ben bilirim. Karbon kopyası bende, Necdet Bey öyle isterdi. Birinci anahtar yöneticide. İkincisi 2019’dan beri denetim başkanında. Ferruh Bey imzaladı.', 'k2_mesaj_herkes'],
      [N, 'Sığınak sayfasında kurşun kalemle iki satır var: “1. Yönetici, Necdet.” “2. Denetim Kurulu Başkanı, Ferruh. 2019.” Altında imza.', '!k2_mesaj_herkes'],
      [N, 'Lobide herkesin önünde “ikinci anahtar” cümlesini dinlettiğin mesajı hatırlıyorsun. Biri o akşam bu sayfayı koparmaya gelmiş.', 'k2_mesaj_herkes']],
      ipucu: 'Bir anahtarın kimde olduğunu söyleyen tek kâğıt bu olabilir. Onu kimin elinde bırakacağını seç.',
      choices: [
        { t: 'Sayfanın, ya da karbonun, fotoğrafını çek.', to: 'd1f', set: 'zimmet_al', delil: 'anahtar', adim: 'a4_dolap.zimmet' },
        { t: '“Komiserim, bunu tutanağa geçirin. Şimdi.”', to: 'd1f', set: 'zimmet_nalan', delil: 'anahtar', adim: 'a4_dolap.zimmet', guven: { nalan: +1, remzi: +1 } }] },

    d1f: { set: 'mahzen', on: ['ferruh', 'nalan'], lines: [
      [N, 'Merdivenin başında tık tık sesleri duyuluyor. Ferruh Bey takım elbisesiyle iniyor; bastonunu her basamağa dikkatle koyuyor, polis şeridinin önünde duruyor.'],
      ['ferruh', 'Komiser Hanım, geçici yönetici olarak sığınağın ne zaman apartmana teslim edileceğini öğrenmek istedim. Komşular turşularını merak ediyor.'],
      ['nalan', 'Teslim edeceğiz Ferruh Bey. Bir klasör eksik de, onu arıyoruz. Asansör bakım klasörü. Bilginiz var mı?'],
      ['ferruh', 'O klasör mü? Necdet onu yıllar önce kaldırmıştı, evine götürmüştü sanırım. Her şeyi evinde saklardı. Lal Hanım’a sorun.'],
      [N, 'Ferruh Bey bunu söylerken bastonunun ucuna bakıyor. Pirinç uç merdivenin ilk basamağında, tam mermerin kenarındaki taze çiziğin üstünde duruyor.'],
      [N, 'Komiser bir şey yazıyor. Ferruh Bey selam verip geri çıkıyor; sen her basamaktaki ikiz tıkırtıyı sayıyorsun.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Lal’de yok ama.', y: 1, cevap: 'Öyle mi? O hâlde Necdet’in sırrı olarak kalsın.' }, { t: '(bastonuna bak)', y: 0 }, { t: 'Teşekkürler Ferruh Bey.', y: 0, cevap: 'Rica ederim. Usulen.' }] }],
      next: 'd2' },

    d2: { set: 'mahzen', on: ['burak', 'nalan', 'remzi'], sure: 12, lines: [
      [N, 'Uğultunun kaynağı kazan dairesiyle sığınağın arasındaki tahta bölmenin arkasında. Komiser bölmeyi itince yeşil ışıklar yanıp sönüyor: on iki ekran kartı, kablolar ve fanlar.'],
      ['nalan', 'Kripto madenciliği. Apartmanın elektriğiyle. Faturanın üç katı olmasının sebebi bu. Kimin bu?'],
      [N, 'Merdivenden koşarak inen ayak sesleri geliyor. Burak, yine eşofmanla, nefes nefese. Makineleri görünce olduğu yere çöküyor.'],
      ['burak', 'Benim. Benim, tamam. Borcum var, kripto battı, bir yıldır kazanmaya çalışıyorum. Ama Necdet Bey’e bir şey yapmadım. Yemin ederim.'],
      ['burak', 'O gece buradaydım, on bir buçukta indim, ikinci makineyi bağlıyordum. Necdet Bey indi, saklandım. Sonra biri daha indi. Bir baston. “Necdet, ver şunu” dedi.'],
      ['burak', 'Korktum. Kazan dairesinin arka kapısından bahçeye kaçtım. Fişe takıldım, makine söndü. Arkama bakmadım. Bakmadım işte.'],
      [N, 'Komiser kelepçesini cebinden çıkarmadan elini cebine götürüyor. Burak sana bakıyor; komisere onu senin yazdığını biliyor gibi.', 'burak_ihbar'],
      ['nalan', 'Bu adam olay yerindeydi, kaçtı, kimseye söylemedi. Alıyorum. Kulak, söyleyeceğin bir şey var mı?']],
      ipucu: 'Burak o gece bir ses duydu. Ona bugün ne olduğu, o sesi bir gün tekrar edip etmeyeceğini belirler.',
      choices: [
        { t: '“Komiserim, o şüpheli değil, tanık. O sesi duyan tek kişi o.”', to: 'd2b', set: 'k4_burak_savun', guven: { nalan: -1 },
          buyuk: 'Burak’ı komisere karşı savundun.' },
        { t: '“Haklısınız. Götürün, ifadesini karakolda alın.”', to: 'd2b', set: 'k4_burak_teslim', guven: { nalan: +1 },
          buyuk: 'Burak’ı komisere teslim ettin.' },
        { t: 'Bir şey söyleme. Komiser kendi karar versin.', to: 'd2b', set: 'k4_burak_sus', varsayilan: true,
          buyuk: 'Burak sana baktığında sustun.' }] },

    d2b: { set: 'mahzen', on: ['burak', 'nalan', 'ezgi'], lines: [
      [N, 'Komiser bir süre sana bakıyor, sonra memura “kelepçe yok” diyor. “İfadesini burada alacağım. Ama şehirden çıkmıyor.” Burak ağlamaya başlıyor.', 'k4_burak_savun'],
      [N, 'Komiser başını sallıyor. Burak’ı iki memur kollarından tutup merdivene çıkarıyor. Burak dönüp sana bakıyor, bir şey söylemiyor.', 'k4_burak_teslim'],
      [N, 'Komiser bir dakika düşünüyor, sonra “Karakola gelecek, akşam bırakırım” diyor. Burak başını önüne eğip memurun peşinden yürüyor.', 'k4_burak_sus'],
      [N, 'Merdivenden topuk sesleri geliyor. Ezgi, ceketi elinde, bürodan koşarak gelmiş. Makineleri ve Burak’ı görünce duruyor.'],
      ['ezgi', 'Bana önce söyleyecektin. Söz vermiştin.', 'ezgi_soz'],
      ['ezgi', 'Söz vermedin, biliyorum. Yine de bir umut vardı.', 'ezgi_hayir'],
      ['ezgi', 'Burak, avukat gelmeden tek kelime etme. Bir kelime bile.']],
      next: 'g4sira' },

    g4sira: { set: 'mahzen', on: ['burak', 'nalan'], lines: [
      ['nalan', 'Kulak. Sen sesleri sırayla duyan insansın. Dizi kurgular gibi kur bana şu geceyi. Kim ne zaman indi, ne zaman ne oldu?'],
      [N, 'Burak’ın anlattıkları, Necdet Bey’in mesajı, akıllı prizin grafiği ve merdivendeki tık sesleri. Komiserin defterine sırayla yazıyorsun.']],
      ipucu: 'Mesaj, Necdet Bey aşağı inmeden önce atıldı. Priz Burak kaçarken söndü. Merdivendeki ses en son.',
      oyun: { tur: 'sira', soru: 'Salı gecesini sırala.', hata: 3, kartlar: [
        'Burak sığınağa iner, ikinci makineyi bağlar.',
        'Necdet Bey sesli mesajı atar: “Şimdi aşağı iniyorum.”',
        'Necdet Bey sığınağa iner, dolabı açar.',
        'Bastonlu biri iner: “Necdet, ver şunu.”',
        'Burak kazan dairesinden kaçar, priz söner.',
        'Merdivende tık tık: biri klasörle yukarı çıkar.'] },
      choices: [
        { t: 'Salı gecesini sıraladın.', to: 'd2e', sonuc: 'dogru', set: 'g4_gece_sira', adim: 'a4_dolap.sira', guven: { nalan: +1 } },
        { t: 'Salı gecesi defterde karıştı.', to: 'd2e', set: 'g4_gece_karisik' }] },

    d2e: { set: 'mahzen', on: ['nalan', 'burak'], lines: [
      ['nalan', 'Mesaj on bir otuz sekiz, priz on bir kırk yedi, merdiven on bir elli iki. Arada beş dakika var. Ampulü gevşetmeye, klasörü almaya yeter.', 'g4_gece_sira'],
      ['nalan', 'Burak mesajdan sonra mı inmiş? O zaman Necdet Bey’i merdivende görürdü. Karıştırdın kulak. Neyse, ben düzeltirim.', 'g4_gece_karisik'],
      [N, 'Komiser Burak’ın telefonundan priz grafiğinin fotoğrafını çekiyor. “Bu uygulamayı silme” diyor, “bundan sonra sen de bir tanıksın.”'],
      ['burak', 'Ben bir şey duydum, bir de bir şey daha. Necdet Bey bir şey dedi. “Bilirim” dedi. “Seni bilirim, o yüzden yazacağım.”'],
      [N, 'Sığınakta herkes bir an susuyor. Fanlar bile susmuş gibi geliyor sana; sonra biri fişi çekiyor ve uğultu gerçekten kesiliyor.']],
      next: 'd2n' },

    d2n: { set: 'apartman', on: ['nalan'], lines: [
      [N, 'Komiserle merdivenden yukarı çıkıyorsunuz. İkinci kat sahanlığında durup sakızını kâğıda sarıyor, cebinden yenisini çıkarıyor.'],
      ['nalan', 'Amirim yarın dosyayı kapatmamı istiyor. Elimde bir ampul, bir boş raf, bir kriptocu ve bir sesli mesaj var. Bir isim yok.'],
      ['nalan', 'Sana resmî olmayan bir soru soracağım, kulak. Bu binada bastonla kim iner?'],
      [N, 'Merdiven boşluğunun yukarısında bir kapı kapanıyor. Komiser bekliyor; cevabını kimseye söylemeyeceğini biliyorsun ama yine de yükü ağır.']],
      ipucu: 'Komiserin kafasına bir isim koymak, o ismi bir daha çıkarmayı zorlaştırır.',
      choices: [
        { t: '“Ferruh Bey. Ucu pirinç. Mesajdaki ses ona benziyor.”', to: 'd2m', set: 'supheli_ferruh', guven: { nalan: +1 } },
        { t: '“Gülseren Hanım’ın da bastonu var. Ama onunki ses etmez.”', to: 'd2m', set: 'supheli_iki' },
        { t: '“Bilmiyorum. Bir isim söylemek için erken.”', to: 'd2m', set: 'supheli_yok' }] },

    d2m: { set: 'apartman', on: ['nalan'], lines: [
      ['nalan', 'Bir hâkim. Emekli bir hâkim. Bunu yazarsam amirim beni Hakkâri’ye yollar. Yazmıyorum. Ama aklıma yazdım.', 'supheli_ferruh'],
      ['nalan', 'Ses etmeyen baston, ses eden baston. Güzel. Kayıttaki ses eden. O zaman listede bir kişi kalıyor.', 'supheli_iki'],
      ['nalan', 'Erken. Doğru. Ama ben erken kalkan bir kadınım.', 'supheli_yok'],
      [N, 'Komiser merdivenden inerken arkasını dönmeden el sallıyor. Remzi Efendi’nin dairesinin kapısı bodrumda aralık duruyor.']],
      next: 'd2h' },

    d3: { set: 'apartman', on: ['remzi', 'nalan'], lines: [
      [N, 'Öğleden sonra komiser Remzi Efendi’nin bodrum katındaki dairesine giriyor. İki oda, bir mutfak; duvarda anahtar panosu, kırk yıllık her anahtar bir çivide.'],
      [N, 'Panoda on iki numaranın çivisi boş. Yedek anahtarın durması gereken yer orası.'],
      [N, 'Remzi Efendi’nin karısı Hatice Hanım ocakta çay demliyor. Elinde bir zarf tutarak oturan kocasına bakıyor, bir şey söylemiyor.'],
      ['nalan', 'Remzi Efendi, bu zarf ne? Gülseren Hanım ceketinizin cebinden taşan parayı görmüş.'],
      ['remzi', 'Aidatlar komiserim. On bir daire. Necdet Bey ölünce banka hesabı kime geçecek bilmedim. Yatırırsam kaybolur diye korktum.'],
      [N, 'Remzi Efendi zarfı sana yaklaştırıyor; bunu daha önce de duymuştun.', 'zarf_sor'],
      [N, 'Remzi Efendi zarfın arkasını çeviriyor: dün ikinizin imzaladığı tutanak. “On bir daire, elli beş bin lira.” Komiser kaşlarını kaldırıyor.', 'zarf_tutanak'],
      ['nalan', 'Bir kapıcı, ölen yöneticinin aidatlarını saklıyor, sığınağın anahtarı da panosunda. Bunu amirime nasıl anlatayım?'],
      [N, 'Hatice Hanım’ın elindeki demlik titriyor. Remzi Efendi başını kaldırıp sana bakıyor.']],
      ipucu: 'Remzi Efendi o zarfı bir korkuyla sakladı. Bu korkunun bir gün onu nereye götüreceğini senin sesin belirleyebilir.',
      choices: [
        { t: '“Komiserim, bu adam kırk yıldır bu binanın anahtarını taşıyor. Paranın tek kuruşu eksik mi, sayın.”', to: 'd3b', set: 'remzi_savun', guven: { remzi: +2 } },
        { t: 'Bir şey söyleme. Komiser işini yapsın.', to: 'd3b', set: 'remzi_sus', guven: { remzi: -1, nalan: +1 } }] },

    d3b: { set: 'apartman', on: ['remzi', 'nalan'], lines: [
      [N, 'Komiser sayıyor. Defterle zarfı karşılaştırıyor; on bir daire, kuruşu kuruşuna. “Tamam” diyor, “ama paranın yeri karakol.”', 'remzi_savun'],
      [N, 'Komiser sayıyor, bir şey demiyor, zarfı poşete koyuyor. Remzi Efendi’nin yüzü bembeyaz. “Tutanağa geçiyorum” diyor komiser.', 'remzi_sus'],
      [N, 'Komiser gidince Hatice Hanım sana bir bardak çay koyuyor. Remzi Efendi kapıdaki diyafon ötünce “kargo” deyip kalkıyor.'],
      [N, 'Bir an dairede yalnız kalıyorsun. Hatice Hanım mutfakta. Remzi Efendi’yi temize çıkaracak bir şey varsa burada olmalı.']],
      next: 'g4ara' },

    g4ara: { set: 'apartman', lines: [
      [N, 'Kapıcı dairesi küçük ve tertemiz. Her şeyin bir yeri var; Necdet Bey’in titizliği bu evi de sarmış gibi.']],
      ipucu: 'Bir kapıcı ne yazarsa yazsın, her şeyin bir makbuzu vardır.',
      oyun: { tur: 'ara', soru: 'Remzi Efendi dönmeden daireye bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'kalorifer', ad: 'Şömine', t: 'Şöminenin kenarında bir makbuz koçanı. Son yaprakta Necdet Bey’in imzası: “Ekim aidatları tamam, Remzi’de emanet. N.” Tarih toplantı günü.' },
          { yer: 'vazo', ad: 'Aslan kabartması', t: 'Aslan kabartmasının arkasındaki oyukta tomar tomar makbuz. Her ay, her daire. Hepsinin üstünde aynı el yazısı: “Remzi’den alındı, N.”' },
          { yer: 'pencere', ad: 'Duvar pervazı', bos: true, t: 'Pervazın üstüne bir kedi çıkmış, yukarıdan sana bakıyor. Kapıcının kedisi değil, kimsenin kedisi değil.' },
          { yer: 'isik', ad: 'Duvar süslemesi', bos: true, t: 'Alçı süslemenin her kıvrımı tertemiz silinmiş. Bu evde hiçbir şey ihmal edilmiyor.' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halının altında bir terlik var. Remzi Efendi’nin bayram terliği, kutusundan hiç çıkmamış.' },
          { yer: 'telefon', ad: 'Raftaki telefon', bos: true, t: 'Şömine rafındaki eski telefonda askerdeki oğlundan bir mesaj: “Baba, izin çıktı, bayramda geliyorum.”' }] },
      choices: [
        { t: 'Remzi Efendi’nin makbuzlarını buldun.', to: 'g4ara2', sonuc: 'tamam', set: 'g4_makbuz', adim: 'a4_yan.remzi', guven: { remzi: +1 } },
        { t: 'Remzi Efendi döndü, bir şey bulamadın.', to: 'g4ara2', set: 'g4_remzi_bos' }] },

    g4ara2: { set: 'apartman', on: ['remzi'], lines: [
      ['remzi', 'Kargo değilmiş. Hulusi. Daha cenaze kalkmadı, adam komisyon soruyor.'],
      [N, 'Makbuz koçanının fotoğrafını çektiğini görüyor. Bir şey demeden başını sallıyor; gözlerinde bir parıltı var.', 'g4_makbuz'],
      [N, 'Kalkıp çay bardağını tezgâha bırakıyorsun. Remzi Efendi seni kapıya kadar geçiriyor; her basamakta durup soluklanıyor.', 'g4_remzi_bos'],
      ['remzi', 'Necdet Bey bana bir kere “Remzi, bu binada sana kimse inanmazsa ben inanırım” dedi. Şimdi kim inanacak?']],
      next: 'd3k' },

    d3k: { set: 'apartman', on: ['burak', 'ezgi'], lines: [
      [N, 'Akşam altıda dokuz numaranın kapısı açılıyor. Burak elinde bir tepsi börekle merdivende duruyor; yüzü yorgun, ama eşofmanını değiştirmiş.', 'k4_burak_savun'],
      ['burak', 'Ezgi yaptı. Ben teşekkür etmek istedim. Bugün beni kelepçesiz bıraktırdın. Ben o gece duyduğumu kime gerekirse söylerim.', 'k4_burak_savun'],
      [N, 'Dokuz numaranın kapısı kapalı. İçeriden Ezgi’nin telefonda bir avukatla konuşan sesi geliyor. Kapıyı çalıyorsun, Ezgi açmıyor.', 'k4_burak_teslim'],
      ['ezgi', 'Burak gece karakolda kalıyor. Sabaha kadar. Bunu senin yüzünden demeyeceğim. Ama sen de bir şey demedin.', 'k4_burak_teslim'],
      [N, 'Burak akşam yedide karakoldan dönüyor. Merdivende seninle karşılaşınca başını eğip geçiyor, sonra iki basamak yukarıda duruyor.', 'k4_burak_sus'],
      ['burak', 'Sen de bir şey diyebilirdin. Neyse. Ben de o gece bir şey diyebilirdim.', 'k4_burak_sus'],
      [N, 'Merdiven ışığı otuz saniye sonra sönüyor. Karanlıkta düğmeyi aramadan durup bekliyorsun; bu binada karanlık artık başka bir şey demek.']],
      next: 'd3e' },

    d3e: { set: 'ev', on: ['lal'], lines: [
      [N, 'Akşamüstü Lal görüntülü arıyor. Arkasında dedesinin salonu var: kitap rafları, duvarda eski bir Haydarpaşa fotoğrafı, koltukta katlanmış bir battaniye.'],
      ['lal', 'Cenazeye kadar on iki numarada kalacağım. Dedemin evinde. Yalnız. Biri kapıyı çalarsa sana yazarım.'],
      ['lal', 'Gülseren Hanım bugün karakola gitmiş. Kendisi gitmiş, kimse götürmemiş. Komiser ona çay ısmarlamış. Defterini okumuş.', 'k3_kedi_ikna'],
      ['lal', 'Gülseren Hanım bugün bana ağladı. Komiser kapısına gelmiş, defterini istemiş. “Söz vermişti” dedi. Kimden bahsettiğini biliyorsun.', 'k3_kedi_soyle'],
      ['lal', 'Gülseren Hanım bugün bana kek getirdi. Kedilerin hepsini kliniğe yazdım. “Sözünü tutan bir komşu var” dedi.', 'k3_kedi_koru'],
      [N, 'Salondaki duvar saati bir kez çalıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Yaz. Gece de olsa.', y: 1, cevap: 'Gece de yazarım. Uyumam zaten.' }, { t: '(başını salla)', y: 0 }, { t: 'Kapıyı kimseye açma.', y: 0, cevap: 'Açmam. Dedem de açmazdı.' }] }],
      next: 'd3l' },

    d4: { set: 'ev', mood: 'gece', on: ['kaya'], lines: [
      [N, 'Gece on bir. Kaya’dan bir mesaj: “Teyzem aradı. Şifre geldi. Gel. Yalnız gel.” Dört numaranın kapısı aralık.'],
      ['kaya', 'Anlaşma anlaşmadır. Al, ilk sen izle. Ben izledim, bir daha izleyemem.', 'k3_kaya_anlasma'],
      ['kaya', 'Gel, yanıma otur. Tek başıma izlemeye cesaretim yok. Seninle olur.', 'k3_kaya_flort'],
      ['kaya', 'Tehdit ettin, kazandın. Al bakalım. Bir daha bana komiser lafı etme.', 'k3_kaya_tehdit'],
      [N, 'Telefonda bulut arşivi açılıyor. Salı gecesi, on bir yirmi ile gece yarısı arası. Önce Norveçlilerin partisi: on beş kişi, bir hoparlör, merdivende sigara içen iki kişi.'],
      [N, 'Sonra on bir elli iki. Merdiven karanlık. Biri aşağıdan yukarı çıkıyor. Yüzü görünmüyor; koltuğunun altında kalın bir klasör, elinde bir baston.'],
      [N, 'Kayıtta ses de var. Tık, ve hemen arkasından incecik ikinci bir tık. Tık, tık. Telefonu kulağına yaklaştırıyorsun.'],
      ['kaya', 'Bu kayıt şimdi sende. Partiyi görürlerse teyzem daireyi elimden alır. Ne yapacaksın?']],
      ipucu: 'Bu kayıt bir gün bir mahkemede oynatılabilir. Ona dokunan her el de kayda geçer.',
      choices: [
        { t: 'Kaydı olduğu gibi şimdi Komiser Nalan’a yolla.', to: 'd4b', set: 'k4_kamera_nalan', delil: 'kamera', adim: 'a4_dolap.kamera', guven: { nalan: +2, kaya: -1 },
          buyuk: 'Kapı zili kaydını hemen, olduğu gibi komisere yolladın.' },
        { t: '“Bana bir kopya ver. Önce sesini temizleyeyim, yarın yollarım.”', to: 'd4b', set: 'k4_kamera_sakla', delil: 'kamera', adim: 'a4_dolap.kamera', guven: { kaya: +1, nalan: -1 },
          buyuk: 'Kaydı bir gece sakladın, sesini kendin temizledin.' },
        { t: 'Partiyi kes, yalnızca on bir elli ikiyi yolla.', to: 'd4b', set: 'k4_kamera_kes', delil: 'kamera', adim: 'a4_dolap.kamera', guven: { kaya: +2, nalan: -1 },
          buyuk: 'Kaydı Kaya için kestin, partiyi sildin.' }] },

    d4b: { set: 'ev', mood: 'gece', on: ['kaya'], lines: [
      [N, 'Gönder tuşuna basıyorsun. Kaya bir an gözlerini kapatıyor. “Teyzeme ben söylerim” diyor. “Senden duymasın.” Komiserden tek kelime geliyor: “aldım”.', 'k4_kamera_nalan'],
      [N, 'Kopyayı kendi telefonuna alıyorsun. Kaya “Teşekkür ederim” diyor, sonra fısıldıyor: “Bunu sana bir gün ödeyeceğim.”', 'k4_kamera_sakla'],
      [N, 'İki dakikalık bir kesit kalıyor. Kaya omzuna başını yaslıyor. “Bunu kimse yapmazdı” diyor. Komisere giden dosyanın adında “düzenlenmiş” yazıyor.', 'k4_kamera_kes'],
      [N, 'Eve dönüp kaydı kurgu programına atıyorsun. Tık seslerini büyütüyorsun. Her vuruşta iki tıkırtı var, aralarında on bir milisaniye.'],
      [N, 'Bu bir baston ucu. Gevşek, metal bir baston ucu, mermere her vuruşta bir kez sekiyor.']],
      next: 'd5' },

    d5: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Gece iki. Bodrumdaki uğultu artık yok. Apartman ilk kez bu kadar sessiz; kulağın sessizliğin içinde tek tek sesleri buluyor.'],
      [N, 'Bir buzdolabı, bir damlayan musluk, uzaktan bir vapur düdüğü. Sonra yukarıdan, tavanın da üstünden, bir oda boyunca gidip gelen bir ses.'],
      [N, 'Tık, tık. Tık, tık. Birisi gece ikide evinin içinde bastonla volta atıyor.'],
      [N, 'Paspastaki pipo külü aklına geliyor. Lal’in kapısının önünde biri durmuş, tütün silkelemiş, yukarı çıkmıştı.', 'lal_git'],
      [N, 'Hulusi’nin halkasındaki “12 · yedek” etiketi aklına geliyor. O anahtarı Hulusi’ye kim vermişti?'],
      [N, 'Telefonunda Lal’den bir mesaj beliriyor: “Biri on iki numaranın kapısına bir şey bıraktı. Bir zarf. İçinde dedemin kasasının anahtarı.”']],
      gelecek: 'Necdet Bey’in kasasının anahtarını biri geri getirdi. Kim, neden, ve kasada ne var?' },

    // ---- genişletme (2026-12): Hulusi'nin müşterileri, on iki numaradaki ses
    d2h: { set: 'apartman', on: ['hulusi'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Lobiye indiğinde Hulusi yanında genç bir çiftle merdivenin başında duruyor. Elinde bir anahtar demeti var.'],
      [N, '“Deniz manzaralı, dört artı bir, yaşlı bir beyin evi,” diyor çifte, sesini alçaltmadan. “Sahibi yakında satacak. Şimdi görürseniz fiyat konuşuruz.”'],
      [N, 'On iki numara. Necdet Bey’in dairesi. Lal üst katta, dedesinin evinde.'],
      [N, 'Çiftten kadın sana bakıyor. “Burada biri mi öldü?” diye fısıldıyor. Hulusi gülümsüyor: “Eski binalarda herkes bir gün ölür hanımefendi.”']],
      ipucu: 'Hulusi’yi kapıdan çevirmek kolay. Zor olan, Lal’in bunu duyup duymayacağı.',
      choices: [
        { t: 'Merdivenin önüne geç. “Bugün değil Hulusi Bey. Cenaze bile kalkmadı.”', to: 'd2h2', set: 'hulusi_cevir', guven: { lal: +1 } },
        { t: 'Çifte dön: “Bu binada sığınakta polis var. Bilginiz olsun.”', to: 'd2h2', set: 'hulusi_polis' },
        { t: 'Bir şey deme. Lal’e mesaj at: “Hulusi kapına geliyor.”', to: 'd2h2', set: 'hulusi_lal' }] },

    d2h2: { set: 'apartman', on: ['hulusi'], lines: [
      [N, 'Hulusi bir sana bir çifte bakıyor, anahtarı cebine koyuyor. “Haklısınız,” diyor. “Ben de duygusal bir adamım.” Çift kapıdan çıkarken kadın sana teşekkür ediyor.', 'hulusi_cevir'],
      [N, 'Çiftin yüzü değişiyor. “Polis mi?” diyor adam. Hulusi “Rutin,” diyor, ama çift çoktan sokağa çıkmış. Hulusi arkandan homurdanıyor: “Komisyonumu yaktın.”', 'hulusi_polis'],
      [N, 'İki dakika sonra merdivenin yukarısından Lal’in sesi geliyor: “Hulusi Bey! O anahtarı kim verdi size?” Hulusi anahtarı Lal’e uzatıp geri geri iniyor.', 'hulusi_lal'],
      [N, 'Anahtar demetinin halkasında küçük bir etiket sallanıyor: “12 · yedek.” Necdet Bey’in el yazısı değil.']],
      next: 'd3' },

    d3l: { set: 'ev', on: ['lal'], soru: 'Lal’e ne diyorsun?', lines: [
      [N, 'Lal görüntülü aramayı kapatmadan önce susuyor, kulağını kapıya veriyor.'],
      [N, '“Az önce merdivende biri durdu,” diyor alçak sesle. “Kapımın önünde. Zile basmadı. Sonra yukarı çıktı.”'],
      [N, '“Belki Remzi Efendi’dir,” diyor. Sesinden kendisinin de inanmadığı belli.']],
      ipucu: 'Lal yalnız. Yanına gitmek bir şey; kapısını kilitletmek başka bir şey.',
      choices: [
        { t: '“Geliyorum.” Merdivenden çık.', to: 'd3l2', set: 'lal_git', guven: { lal: +1 } },
        { t: '“Kapıyı kilitle, zinciri tak. Komisere ben yazıyorum.”', to: 'd3l2', set: 'lal_kilit', guven: { nalan: +1 } }] },

    d3l2: { set: 'apartman', mood: 'gece', on: ['lal?lal_git'], lines: [
      [N, 'On iki numaranın kapısının önünde kimse yok. Paspasın üstünde bir pipo külü duruyor, yeni silkelenmiş. Lal kapıyı açınca ikiniz de küle bakıyorsunuz.', 'lal_git'],
      [N, 'Lal seni içeri alıp kapıyı kilitliyor. Bir saat dedesinin koltuğunda oturuyorsunuz; kimse konuşmuyor, duvar saati bile susmuş gibi.', 'lal_git'],
      [N, 'Komiser hemen cevap veriyor: “devriye geçirtiyorum.” On dakika sonra sokaktan bir polis arabası yavaşça geçiyor. Lal mesaj atıyor: “zincir takılı.”', 'lal_kilit'],
      [N, 'Lal’in eli önlüğünün cebinde; mama paketinin hışırtısı geliyor.', 'lal_git'],
      [N, 'Lal’in kapısının dürbününde kendi yüzünü görüyorsun, kocaman ve tuhaf.', 'lal_git'],
      [N, 'Sokaktan bir motosiklet geçiyor; uzaklaşınca sessizlik daha derin.'],
      [N, 'Merdiven boşluğunda bir an vişneli tütün kokusu dolaşıyor, sonra kayboluyor.']],
      next: 'd4' }
  }
};
