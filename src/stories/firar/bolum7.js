import { N } from '../_ortak.js';

// Babaanne Firarda · Bölüm 7: "Bayramlaşma"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FIRAR_KANON.md
// Bayram sabahı el öpme, çantayı kim aldı (Gönül, Turan'ın isteğiyle), içinden çıkan ipotek ihtarnamesi,
// kurban koçu Paşa'nın firarı, Efe babasını arıyor, muhtarlıkta e-Devlet: tapu ya da E-Nabız. Akşam: yarın sağlık ocağı.
// Mekânlar: ev (babaannenin evi, muhtarlık), bahce (zeytinlik), sokak (köy yolu).
// Büyük kararlar: k7_zarf_ver / k7_zarf_sakla / k7_zarf_gonul (g1), k7_pasa_kacir / k7_pasa_yakala / k7_pasa_cek (g3, süreli).
// Sonraki bölümlerin okuduğu küçük bayraklar: gonul_dost, gonul_kizgin, g7_efe_aradi, tapu_bak, nabiz_bak, sifre_sor.

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Turan Amca’nın telefon konuşmasını gizlice kaydettin: kırk iki saniye.', 'k6_kayit_al'],
    ['Turan Amca’nın karşısına çıkıp icrayı sordun. Artık daha dikkatli.', 'k6_kayit_yuz'],
    ['Duyduklarını Nehir’e anlattın. Nehir vekâletnamenin tarihini arıyor.', 'k6_kayit_nehir'],
    ['Sofrada muayeneye karşı çıktın.', 'k6_muayene_karsi'],
    ['Babaannenin muayeneye girip herkese aklını göstermesini istedin.', 'k6_muayene_destek'],
    ['Sofrada muayene konuşulurken sustun.', 'k6_muayene_sus'],
    ['Elektrik kesilince babaannenin çantası kayboldu. İçinde açılmamış bir banka zarfı vardı.']],
  gorevler: [
    { id: 'r7_canta', ad: 'Çanta nerede?', alt: 'Babaannenin çantası kayboldu. İçinde bir mektup, bir lokum kutusu ve açılmamış bir zarf vardı.',
      adimlar: [{ id: 'bayram', ad: 'Bayram eşyalarını bul' }, { id: 'zarf', ad: 'Zarfın içini öğren' }, { id: 'sifre', ad: 'Kayıtlara ulaş' }], gerek: 2,
      odul: { set: 'r7_canta_tam', not: 'Çantanın sırrı çözüldü · ipucu: vekâletnamenin tarihi bir ameliyat gününe denk geliyor olabilir.' } }],
  nodes: {
    g7soguk: { set: 'sokak', soguk: true, lines: [
      [N, 'Köy yolunda boynu kırmızı kurdeleli bir koç koşuyor; arkasında yarım köy.'],
      [N, 'Biri “Tutun!” diye bağırıyor. Biri canlı yayında: “Bu bayramın ikinci firarisi!”'],
      [N, 'Koç bir köşeyi dönüp tam önünde duruyor. Gözleri seninkilerle buluşuyor.']],
      next: 'g0' },

    g0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 7 · Bayramlaşma', on: ['nebahat', 'husnu'], lines: [
      [N, 'Bayram sabahı. Babaannenin evinde sedirin üstüne yeni bir örtü serilmiş; babaannen ortada, el öpülmeyi bekliyor.'],
      [N, 'Çantası yok. Elleri kucağında, boş; yetmiş dokuz yıldır ilk kez bir şey tutmuyor.'],
      ['nebahat', 'Kolonya, şeker, harçlık. Üçü olmadan bayramlaşma olmaz. Evde bir yerde. Bul.'],
      [N, 'Kapıda kuyruk birikiyor; köyün çocukları bayramlık ayakkabılarıyla bekliyor.'],
      [N, 'Hüsnü babaannenin yanında oturuyor. Kasketini dizine koymuş, gelen her çocuğa ciddi ciddi selam veriyor.']],
      next: 'g7ara' },

    g7ara: { set: 'ev', mood: 'safak', lines: [
      [N, 'Babaannen eşyalarını güneşten, rüzgârdan ve çocuklardan saklar. Evde üç yer var.']],
      ipucu: 'Babaannen eşyayı çocuklardan saklar: tuğla duvarın dibine, saksının yanına, bir de tencerenin içine.',
      oyun: { tur: 'ara', soru: 'Babaannenin üç bayram eşyasını bul.', gerek: 3, hak: 3, noktalar: [
        { yer: 'perde', ad: 'Tuğla duvar', t: 'Tuğla duvarın dibinde, tezgâhın köşesinde bir limon kolonyası duruyor. Babaannen elli yıldır başka koku tanımıyor.' },
        { yer: 'saksi', ad: 'Saksı', t: 'Saksının dibinde bir mendil bohçası var. İçinde katlanmış harçlıklar, her birinin üstünde bir çocuğun adı yazılı.' },
        { yer: 'gunes', ad: 'Ocaktaki tencere', t: 'Tencerenin içinde bir kâse akide şekeri saklı. Ocağın sıcağında yumuşamış, birbirine yapışmışlar.' },
        { yer: 'balkon_kapi', ad: 'Davlumbaz', bos: true, t: 'Davlumbazın kancasında Hüsnü’nün kasketi asılı. Bayram eşyası değil, ama kaptan onu da arıyordu.' },
        { yer: 'hali', ad: 'Mutfak adası', bos: true, t: 'Adanın üstünde dünkü elektrik kesintisinden kalma bir mum damlası var. Kazınmıyor.' }],
        sonucMetni: { tamam: 'Kolonya, harçlık, şeker. Babaannen üçünü sedirin yanına diziyor: “Bayram geldi.”', eksik: 'Bir şey eksik. Babaannen “Olsun” diyor ama gözü hâlâ mutfakta dolaşıyor.' } },
      choices: [
        { t: 'Bayram eşyaları bulundu.', to: 'g0b', sonuc: 'tamam', set: 'g7_bayram_hazir', adim: 'r7_canta.bayram' },
        { t: 'Bir eşya kayıp kaldı.', to: 'g0b', set: 'g7_bayram_eksik' }] },

    g0b: { set: 'ev', mood: 'safak', on: ['nebahat', 'husnu'], lines: [
      [N, 'Hüsnü kolonya şişesini alıp her gelenin avucuna döküyor. “Kaptan kolonyası” diyor; çocuklar gülüyor.', 'g7_bayram_hazir'],
      [N, 'Kolonya yok. Hüsnü cebinden bir fıkra çıkarıp her gelene bir tane anlatıyor. Çocuklar gülmüyor ama harçlıklarını alıp gidiyor.', 'g7_bayram_eksik'],
      [N, 'Sonra aile sırası geliyor. Herkes babaannenin elini öpüp alnına götürüyor; sen de sırandasın ve elini öperken çevrene bakıyorsun.'],
      [N, 'Gönül Hala’nın sağ elinin üstünde taze bir çizik var. Elini öperken babaannen çiziğe bakıyor ama bir şey sormuyor.'],
      [N, 'Turan Amca’nın ceketinden zeytinyağı kokusu geliyor. Sabahın yedisinde. Haluk Bey ise alnındaki terleri mendiliyle silip duruyor.'],
      [N, 'Dün gece karanlıkta çantayı çeken el yumuşaktı, yüzüklüydü. Gönül Hala’nın parmağında kocaman bir yüzük var.', 'karanlik_canta'],
      [N, 'Dün gece fenerin ucunda Gönül Hala vardı; ayakta, elleri arkasında.', 'karanlik_turan']],
      ipucu: 'Üç şüpheli, üç iz. Hangisinin peşine düştüğün, çantanın sırrına ne kadar çabuk ulaşacağını belirler.',
      choices: [
        { t: 'Gönül Hala’yı takip et. O çizik tesadüf değil.', to: 'g1', set: 'el_gonul' },
        { t: 'Turan Amca’yla konuş. O zeytinyağı kokusu bir şey anlatıyor.', to: 'g1t', set: 'el_turan' },
        { t: 'Haluk Bey’i kenara çek. Bir adam boşuna terlemez.', to: 'g1h', set: 'el_haluk', guven: { baris: +1 } }] },

    g1t: { set: 'ev', mood: 'safak', on: ['turan'], lines: [
      [N, 'Turan Amca avluda kurban bıçaklarını bileme taşına sürtüyor. Seni görünce bileme taşını bırakıp gülüyor.'],
      ['turan', 'Yeğenim! Bayramın mübarek. Ne o, bir derdin mi var?'],
      [N, 'Ceketinin cebinden küçük bir zeytinyağı şişesi görünüyor; sabah kooperatifin deposuna uğramış belli. Ama elinde çizik yok, çanta yok.'],
      ['turan', 'Çanta mı? Annem her şeyi kaybeder. Gözlüğünü kaybeder, kimliğini kaybeder. Bu yaşta normal. Sinan da öyle diyor.'],
      [N, 'Turan Amca bunu söylerken gözünü zeytinliğe doğru kaçırıyor. Zeytinlikte, bir ağacın dibinde kızıl bir saç görünüyor.']],
      next: 'g1' },

    g1h: { set: 'ev', mood: 'safak', on: ['haluk'], lines: [
      [N, 'Haluk Bey evin arkasında, telefonla konuşuyor. Seni görünce kapatıyor, ama ekranda bankanın adı kalıyor.'],
      ['haluk', 'Benim değil. Çantayı ben almadım. Ben kimsenin çantasını almam.'],
      ['haluk', 'Ama Turan Bey dün gece bana bir şey sordu. Cunda’daki evin değerini. “Takas olur mu?” dedi. Ne takası, bilmiyorum.'],
      [N, 'Haluk Bey alnını siliyor. Sonra eliyle zeytinliği gösteriyor; bir ağacın dibinde kızıl saçlı biri oturuyor.'],
      ['haluk', 'Gönül Hanım sabahtan beri orada. Ağlıyor. Ben yanına gidemedim.']],
      next: 'g1' },

    g1: { set: 'bahce', on: ['gonul'], soru: 'Zarfı ne yapacaksınız?', lines: [
      [N, 'Babaannenin zeytinliği köyün hemen dışında, bir yamaçta. Yüz kırk ağaç var; bazılarının gövdesi burgu burgu.'],
      [N, 'Gönül Hala bir ağacın dibinde oturuyor. Yanındaki market poşetinden babaannenin kocaman siyah çantası görünüyor.'],
      ['gonul', 'Buldun mu beni? İyi. Biri bulsun istiyordum. Sen olacağını biliyordum.'],
      ['gonul', 'Abim karanlıkta kulağıma fısıldadı. “Annemin çantasını al, içindeki banka zarfını bana getir. Annem telaşlanmasın.” Ben de aldım.'],
      ['gonul', 'Ama ona vermedim. Sabaha kadar düşündüm, sonra zarfı açtım.'],
      ['gonul', 'Mutfakta sen bana “Turan Amca’nın istediği bir şeyi yapma” demiştin. Ben yine de aldım. Ama sözün aklımdan çıkmadı.', 'gonul_uyar'],
      ['gonul', 'Mutfakta “Önce bana söyle” demiştin. İşte söylüyorum. Biraz geç.', 'gonul_once_soyle'],
      [N, 'Gönül Hala bir kâğıt uzatıyor. Bankadan ihtarname: zeytinliğin üstünde ipotek var. Borçlu Turanoil. Otuz gün içinde ödenmezse icra.'],
      ['gonul', 'Ben annemi vasiye vermek istiyordum. Abim de yardım edecekti. Şimdi anlıyorum neden yardım edecekti.'],
      [N, 'Gönül Hala zarfı sana uzatıyor, sonra geri çekiyor, sonra yine uzatıyor.']],
      ipucu: 'Bu zarf bir silah. Kimin elinde olacağı, Turan Amca’yla son yüzleşmede kimin konuşacağını belirler.',
      choices: [
        { t: '“Babaanneme götürelim. Şimdi. Kendi zarfını kendisi okusun.”', to: 'g1b', set: 'k7_zarf_ver', delil: 'banka', guven: { nebahat: +1 }, adim: 'r7_canta.zarf',
          buyuk: 'İpotek ihtarnamesini hemen babaannene götürdün.' },
        { t: '“Çanta geri gitsin, zarf bende kalsın. Turan Amca’yla doğru anda yüzleşeceğim.”', to: 'g1b', set: 'k7_zarf_sakla', delil: 'banka', adim: 'r7_canta.zarf',
          buyuk: 'İhtarnameyi sakladın. Turan Amca’yla yüzleşme zamanını sen seçeceksin.' },
        { t: 'Fotoğrafını çek ve zarfı Gönül Hala’ya geri ver: “Sen götür hala. Karar senin.”', to: 'g1b', set: 'k7_zarf_gonul', delil: 'banka', adim: 'r7_canta.zarf',
          buyuk: 'Zarfı babaanneye götürmeyi Gönül Hala’ya bıraktın.' }] },

    g1b: { set: 'bahce', on: ['gonul'], lines: [
      [N, 'Gönül Hala zarfı göğsüne bastırıp ayağa kalkıyor. “Birlikte gidelim” diyor. “Ben yalnız gidemem.”', 'k7_zarf_ver'],
      [N, 'Zarfı cebine koyuyorsun. Gönül Hala çantayı alıp eve doğru yürüyor; “Mutfakta buldum” diyecek.', 'k7_zarf_sakla'],
      ['gonul', 'Annem bilmeyecek mi peki? Kaç gün? Bir gün? İki gün?', 'k7_zarf_sakla'],
      [N, 'Gönül Hala zarfa uzun uzun bakıyor. Sonra başını kaldırıyor; bu bayram ilk kez biri kararı ona bıraktı.', 'k7_zarf_gonul'],
      ['gonul', 'Ben mi? Ben hep yanlış karar veririm. Ama bu sefer… peki. Ben götüreceğim.', 'k7_zarf_gonul'],
      [N, 'Gönül Hala yürümeden önce bir an duruyor ve sana dönüyor; elinin üstündeki çizik güneşte kıpkırmızı görünüyor.'],
      ['gonul', 'Bana kötü bir kız mı diyeceksin şimdi? De. Hak ettim.']],
      ipucu: 'Gönül Hala kendini yargılıyor. Senin cevabın onu bir müttefik de yapabilir, düşman da.',
      choices: [
        { t: 'Yanına otur: “Kötü bir kız olsan zarfı açmazdın hala. Turan Amca’ya verirdin.”', to: 'g2', set: 'gonul_dost', guven: { baba: +1 } },
        { t: '“Bunu babaanneme sen anlatacaksın. Her şeyi. Söz ver.”', to: 'g2', set: 'gonul_soz' },
        { t: '“Evet hala. Yaptığın kötüydü.”', to: 'g2', set: 'gonul_kizgin', guven: { nebahat: +1 } }] },

    g2: { set: 'bahce', on: ['gonul'], lines: [
      [N, 'Gönül Hala’nın omuzları sarsılıyor; ağlıyor mu gülüyor mu belli değil. Sonra başını omzuna yaslıyor.', 'gonul_dost'],
      ['gonul', 'Kırk yıldır bu ailede kötü olan benim. Bir kere iyi olayım dedim, onu da beceremedim.', 'gonul_dost'],
      ['gonul', 'Söz. Her şeyi anlatacağım. Saniye Teyze’ye bile anlatmadığım şeyleri.', 'gonul_soz'],
      [N, 'Gönül Hala başını sallıyor. Gözlerini silmiyor, rimeli olduğu gibi kalıyor. “Biliyorum” diyor sadece.', 'gonul_kizgin'],
      [N, 'Köyün aşağısından bir gürültü kopuyor. Biri “Tutun!” diye bağırıyor; ardından bir koç meleyişi.'],
      ['gonul', 'Paşa. Abimin koçu. Kaçmış.']],
      next: 'g3' },

    g3: { set: 'sokak', on: ['efe', 'husnu', 'turan'], soru: 'Paşa’yı ne yapacaksın?', lines: [
      [N, 'Köy yolunda Paşa koşuyor; boynunda kırmızı kurdele, arkasında yarım köy. Efe telefonunu kaldırmış, canlı yayında.'],
      ['efe', 'Bu bayramın ikinci firarisi! Paşa!'],
      ['turan', 'Tutun şunu! Kesimi on birde!'],
      [N, 'Paşa bir köşeyi dönüp tam önünde duruyor. Arkasında bahçe kapısı açık; kapının ardında zeytinlik başlıyor.'],
      [N, 'Hüsnü Kaptan bir duvarın üstüne çıkmış, bastonuyla Paşa’yı işaret ediyor. Gözlerin Paşa’nınkilerle buluşuyor.']],
      ipucu: 'Bir koçun kaderi birkaç saniyede belli olacak. Ama bu köyde herkes neyi seçtiğini hatırlayacak.',
      sure: 8,
      choices: [
        { t: 'Bahçe kapısını sonuna kadar aç, kenara çekil. Kaç Paşa.', to: 'g3b', set: 'k7_pasa_kacir', guven: { nebahat: +1, efe: +1, kacis: +1 },
          buyuk: 'Paşa’ya kapıyı açtın. Turan Amca’nın kurbanlığı zeytinliğe kaçtı.' },
        { t: 'Paşa’yı boynuzlarından yakala, Turan Amca’ya teslim et.', to: 'g3b', set: 'k7_pasa_yakala', guven: { vasi: +1 },
          buyuk: 'Paşa’yı yakalayıp Turan Amca’ya teslim ettin.' },
        { t: 'Donup kal. Sonra telefonunu çıkar; bu an kaydedilmeli.', to: 'g3b', set: 'k7_pasa_cek', guven: { efe: +1 }, varsayilan: true,
          buyuk: 'Paşa önünden geçerken donup kaldın ve onu kaydettin.' }] },

    g3b: { set: 'sokak', on: ['turan', 'efe', 'nehir'], lines: [
      [N, 'Kenara çekiliyorsun. Paşa bahçe kapısından geçip zeytinliğe dalıyor; kurdelesi bir dala takılıp orada kalıyor.', 'k7_pasa_kacir'],
      ['turan', 'Ne yaptın sen? Ne yaptın? O koç bayramlıktı!', 'k7_pasa_kacir'],
      [N, 'Nehir traktörüyle geliyor ve durumu görünce gülmeye başlıyor. “Paşa da firarda” diyor. “Bu köyde bu bayram kimse kesilmiyor galiba.”', 'k7_pasa_kacir'],
      [N, 'Paşa’nın boynuzlarını yakalıyorsun. Hayvan bir an direniyor, sonra duruyor; nefesi eline çarpıyor.', 'k7_pasa_yakala'],
      ['turan', 'Aferin yeğenim! Aslanım! İşte benim yeğenim!', 'k7_pasa_yakala'],
      [N, 'Turan Amca sırtına üç kez vuruyor ve Paşa’yı çekip götürüyor. Duvarın üstündeki Hüsnü bastonunu indiriyor.', 'k7_pasa_yakala'],
      [N, 'Paşa önünden geçip giderken telefonun her şeyi kaydediyor. Arkasından koşan Turan Amca bir çukura basıp düşüyor.', 'k7_pasa_cek'],
      [N, 'Efe’nin yayınında yorumlar patlıyor. Biri “Paşa’yı kurtarın” etiketini açmış bile.', 'k7_pasa_cek'],
      [N, 'Efe telefonunu indirip sana bakıyor. Yüzünde başka bir şey var; yayını kapatıyor.']],
      next: 'g3c' },

    g3c: { set: 'sokak', on: ['husnu', 'efe', 'nehir'], lines: [
      [N, 'Hüsnü duvardan inip bastonuna dayanıyor. Nefes nefese ama gülüyor.'],
      ['husnu', 'Seksen bir yaşında duvara çıktım. Nebo görse kızar.'],
      ['nehir', 'Gördü Kaptan. Pencereden. Kızmadı, alkışladı.'],
      [N, 'Nehir traktörden inip yanına geliyor. Sesini alçaltıyor.'],
      ['nehir', 'Öğleden sonra muhtarlığa gel. E-Devlet’e girmemiz lazım. Nebahat Hanım’ın kayıtlarına. Vekâletname ne zaman verilmiş, görelim.'],
      ['nehir', 'Dün akşam yazdıklarından sonra sabaha kadar düşündüm. Bir şey var, eminim.', 'k6_kayit_nehir'],
      [N, 'Efe kenarda bekliyor. Telefonunu sıkıca tutmuş; yüzü kararlı ama sesi titrek.']],
      next: 'g3d' },

    g3d: { set: 'ev', on: ['nebahat', 'husnu', 'efe'], lines: [
      [N, 'Öğlen evde. Gönül Hala babaannenin odasında, kapı kapalı. İçeriden önce Gönül Hala’nın sesi, sonra bir sessizlik geliyor.', 'k7_zarf_gonul'],
      [N, 'Öğlen evde. Babaannen ihtarnameyi gözlüğüyle iki kez okuyor. Sonra katlayıp önlüğünün cebine koyuyor ve hiçbir şey demiyor.', 'k7_zarf_ver'],
      [N, 'Öğlen evde. Babaannen çantasını geri almış, içini kontrol ediyor. Mektubu yerinde, lokum kutusu yerinde. Zarfı sormuyor; belki unuttu, belki unutmadı.', 'k7_zarf_sakla'],
      ['nebahat', 'Turan’ın oğlum olduğunu unutmayacağım. Ama bunu da unutmayacağım.', 'k7_zarf_ver'],
      [N, 'Hüsnü babaannenin elini tutuyor. İkisi pencerenin önünde, dikiş makinesinin yanında oturuyor.'],
      [N, 'Dikiş makinesinin üstünde dün avluda bulunan yüksük duruyor. Babaannen arada bir onu parmağına geçirip çıkarıyor.', 'g6_yuksuk'],
      [N, 'Babaannenin parmağında dünkü bant hâlâ duruyor. Yüksüğü bulunamadı; gelinliğin son düğmesini bantlı parmakla dikmiş.', 'g6_yuksuksuz'],
      ['husnu', 'Nebo, ben bir şey anlamam bu kâğıtlardan. Ama oğlun sana kötülük ettiyse, ben de onu affetmem.'],
      ['nebahat', 'Sen affetmezsin, ben affederim. Annelik böyle. Ama önce kulağını çekerim.'],
      [N, 'Efe odasına geçiyor. Bir dakika sonra telefonun titriyor; aynı evin öbür odasından yazıyor.']],
      next: 'g7sohbet' },

    g7sohbet: { set: 'ev', lines: [
      [N, 'Efe yüz yüze söyleyemediği şeyleri yazıyor.']],
      ipucu: 'Efe karar vermiş aslında. Sadece birinin “ara” demesini bekliyor. Ama zorla değil.',
      oyun: { tur: 'sohbet', kim: 'efe', soru: 'Efe yazıyor. Cevap ver.', akis: [
        ['efe', 'babaannem babamın numarasını verdi. kâğıtta'],
        ['efe', 'geçen gün sağ ol baba yazmıştım. bir kalp attı', 'g5_efe_yazdi'],
        ['efe', 'arayayım mı. bayram diye'],
        { secenek: [
          { t: 'Ara. İki dakika. Bayramın kutlu olsun de, kapat.', y: 1, cevap: [['efe', 'iki dakika. tamam. ya üç dakika konuşursa']] },
          { t: 'Sen ne istiyorsun?', y: 0, cevap: [['efe', 'bilmiyorum. sesini unuttum galiba']] },
          { t: 'Annene sor.', y: -1, cevap: [['efe', 'annem ağlar. sormam']] }] },
        ['efe', 'yayın açmayacağım. söz. bu yayına girmez'],
        { secenek: [
          { t: 'Aferin. Bazı şeyler sadece senin.', y: 1, cevap: [['efe', 'yüz bin kişi bunu bilmeyecek. garip his']] },
          { t: 'İstersen yanına gelirim.', y: 0, cevap: [['efe', 'gelme. ama kapının önünde dur']] },
          { t: 'Yayın açsan da olur.', y: -1, cevap: [['efe', 'yok. olmaz']] }] }],
        sonucMetni: { iyi: 'Efe bir telefon simgesi gönderiyor. Sonra bir tane daha. Sonra “arıyorum”.', orta: 'Efe “bakarız” yazıyor. Yazıyor yazısı beliriyor, kayboluyor.', kotu: 'Efe çevrimdışı. Kâğıttaki numara bir gün daha bekleyecek.' } },
      choices: [
        { t: 'Efe babasını aradı.', to: 'g3e', sonuc: 'iyi', set: 'g7_efe_aradi', guven: { efe: +1 } },
        { t: 'Efe aramayı erteledi.', to: 'g3e', set: 'g7_efe_erteledi' }] },

    g3e: { set: 'ev', on: ['efe', 'haluk'], lines: [
      [N, 'Efe’nin kapısının önünde duruyorsun. İçeriden kısık bir ses geliyor: “Baba. Benim. Bayramın kutlu olsun.”', 'g7_efe_aradi'],
      [N, 'Konuşma üç dakika sürüyor. Efe kapıyı açtığında gözleri kızarmış ama gülüyor. “Üç dakika” diyor. “Sana söylemiştim.”', 'g7_efe_aradi'],
      [N, 'Efe’nin kapısı kapalı kalıyor. İçeriden bir şarkı geliyor, kısık. Efe aramadı; ama numarayı silmedi de.', 'g7_efe_erteledi'],
      [N, 'Haluk Bey koridorda duruyor. Her şeyi duymuş. Bir şey demeden kendi telefonunu çıkarıp bir numaraya bakıyor: “Barış.”'],
      ['haluk', 'Ben de oğlumu bayramda hiç aramadım. Aynı evdeyiz, yine de aramadım.'],
      [N, 'Haluk Bey numarayı tuşlamıyor. Telefonu cebine koyup avluya çıkıyor; Barış kuyunun başında, onu görüyor.']],
      next: 'g4' },

    g4: { set: 'ev', on: ['nehir', 'efe'], lines: [
      [N, 'Öğleden sonra muhtarlıkta Nehir bilgisayarın başında. E-Devlet ekranı açık; kimlik numarası kutusu dolu, şifre kutusu boş.'],
      [N, 'Nehir Turan Bey’in ses kaydını üç kez dinlemiş. “Vekâletname geçerli ama yenilemek lazım” cümlesini kâğıda yazmış.', 'k6_kayit_al'],
      [N, 'Babaannenin Facebook şifresini sen koymuştun: “Nebahat1945”. Belki her yerde onu kullanıyordur; ama e-Devlet üç yanlış denemede kilitlenir.'],
      ['efe', 'Ben bulurum şifreyi. İnternette her şeyin bir yolu var. Bir video izledim.'],
      ['nehir', 'Hayır Efe. Bir muhtarlıkta yasa dışı bir şey yapılmaz. Hele bayramda.'],
      [N, 'Nehir sana bakıyor. Üç yol var: babaannene sormak, bildiğin şifreyi denemek ya da Efe’nin yolunu dinlemek.']],
      ipucu: 'Bir şifre, bir kapı. Kapıyı nasıl açtığın, içeride bulduğun şeyin ne kadar temiz olacağını belirler.',
      choices: [
        { t: 'Babaannene git. Dürüstçe sor, neden istediğini söyle.', to: 'g4b', set: 'sifre_sor', guven: { nebahat: +1, nehir: +1 }, adim: 'r7_canta.sifre' },
        { t: '“Nebahat1945” yaz. Tek deneme.', to: 'g4b', set: 'sifre_tahmin', adim: 'r7_canta.sifre' },
        { t: '“Efe, bir bakalım şu videoya.”', to: 'g4b', set: 'sifre_efe', guven: { nehir: -2, efe: +1 }, adim: 'r7_canta.sifre' }] },

    g4b: { set: 'ev', on: ['nehir', 'nebahat'], lines: [
      [N, 'Babaannen gözlüğünü takıp ekrana bakıyor. “Şifre mi?” diyor. “Hüsnü’nün doğum günü. Ve vapurun adı.” Yazıyor; giriş açılıyor.', 'sifre_sor'],
      ['nebahat', 'Neye bakacaksınız? Turan’a mı? Bakın. Ben de bakmak istiyorum artık.', 'sifre_sor'],
      [N, 'Yazıyorsun. Ekran bir saniye donuyor, sonra “Hoş geldiniz” diyor. Babaannen her yerde aynı şifreyi kullanıyormuş.', 'sifre_tahmin'],
      [N, 'Efe’nin videosu on dört dakika sürüyor ve sonunda bir reklam çıkıyor. Nehir ekranı kapatıp babaannenin evine gidiyor; on dakika sonra şifreyle dönüyor.', 'sifre_efe'],
      ['nehir', 'Bir daha bunu yapma. Ben bu masada yalan söylemem.', 'sifre_efe'],
      [N, 'Ekranda iki menü var: Tapu ve E-Nabız. Nehir’in elinde zaman az; Turan Bey muhtarlığın önünden iki kez geçti.'],
      ['nehir', 'Hangisi önce?']],
      ipucu: 'Tapu sana bugünü, hastane kaydı geçmişi gösterecek. İkisi birden lazım ama biri önce.',
      choices: [
        { t: 'Tapu. Zeytinliğin üstünde ne var, görelim.', to: 'g5', set: 'tapu_bak', delil: 'tapu', guven: { nehir: +1 } },
        { t: 'E-Nabız. Babaannemin ameliyatı hangi gündü, onu bulalım.', to: 'g5', set: 'nabiz_bak', delil: 'epikriz', guven: { nehir: +1 } }] },

    g5: { set: 'ev', on: ['nehir'], lines: [
      [N, 'Tapu kaydı açılıyor. Zeytinliğin satırında kırmızı bir şerh var: 2022, ipotek, alacaklı banka, borçlu Turanoil.', 'tapu_bak'],
      [N, 'Ve ipoteği veren: Nebahat Hanım. Vekili Turan aracılığıyla.', 'tapu_bak'],
      [N, 'E-Nabız açılıyor. 14 Mart 2021, Balıkesir: iki gözden katarakt ameliyatı. Hasta akşama kadar iki gözü kapalı, bantlı kalmış.', 'nabiz_bak'],
      [N, 'On dört Mart. Hüsnü’nün mektubunun tarihi. Babaannen o gün iki gözü bantlı yatıyormuş.', 'nabiz_bak'],
      ['nehir', 'Vekâletnamenin tarihini bilmiyoruz. Ama tahmin ediyorum. Bu sayfayı yazdır.'],
      [N, 'Yazıcı kâğıdı yavaş yavaş çıkarıyor. Nehir kâğıdı alıp mühürlü bir zarfa koyuyor ve sana uzatıyor.'],
      ['nehir', 'Ötekine bakacak vakit yok. Turan Bey kapıda.']],
      next: 'g5c' },

    g5c: { set: 'ev', on: ['nehir', 'turan'], lines: [
      [N, 'Muhtarlığın kapısı açılıyor. Turan Amca elinde bir tabak kurban etiyle içeri giriyor.', '!k7_pasa_kacir'],
      [N, 'Muhtarlığın kapısı açılıyor. Turan Amca elinde bir tabak kasap etiyle içeri giriyor; Paşa hâlâ zeytinlikte.', 'k7_pasa_kacir'],
      ['turan', 'Muhtar Hanım, bayram payınız. Ne yapıyorsunuz? Bilgisayar mı? Bayramda?'],
      [N, 'Turan Amca dün avluda karşısına çıktığından beri sana farklı bakıyor. Bugün de gözü önce sende, sonra ekranda.', 'k6_kayit_yuz'],
      ['nehir', 'Nikâh evrakı Turan Bey. Bayramın üçüncü günü nikâh var, biliyorsunuz.'],
      [N, 'Turan Amca gülümsüyor ve gözünü ekrana kaydırıyor. Nehir ekranı çoktan kapatmış.'],
      ['turan', 'Yarın sabah dokuzda annemi Sinan’a götürüyoruz. Rapor çıkarsa nikâh da biter, evrak da.'],
      [N, 'Turan Amca tabağı masaya bırakıp çıkıyor. Kapıyı kapatmadan önce sana bir kez bakıyor.']],
      next: 'g5d' },

    g5d: { set: 'bahce', on: ['baris', 'haluk'], lines: [
      [N, 'Akşamüstü avluda kuyunun başında Barış ile Haluk Bey yan yana duruyor. İkisi de kovaya bakıyor; kova çoktan dolmuş.'],
      [N, 'Barış seni görünce el ediyor. “Gel” diyor sessizce. “Bir dakika yanımda dur.”'],
      ['haluk', 'Barış, ben Turan Bey’le bir anlaşma konuştum. Cunda’daki evi onun zeytinyağı şirketine ortaklık karşılığı verecektim.'],
      ['haluk', 'Borcum kapanacaktı. Ama bugün o kâğıdı gördüm. Şirketin kendisi batmış. Ben batmış bir gemiye ev verecekmişim.'],
      ['baris', 'Neden bana bunu şimdi söylüyorsun baba?'],
      ['haluk', 'Çünkü sen dedeni jandarmaya şikâyet etmeyi düşünmüştün. Ben de babamı satmayı. İkimiz de bir şeyden döndük.'],
      [N, 'Barış sana bakıyor. Bu konuşmada senin de bir sözün olsun istiyor.']],
      ipucu: 'Barış babasıyla ilk kez gerçekten konuşuyor. Senin bir cümlen bu konuşmanın nereye gideceğini değiştirebilir.',
      choices: [
        { t: '“Haluk Bey, bunu dedeye de söyleyin. Yarın, nikâhtan önce.”', to: 'g5e', set: 'haluk_soyle', guven: { baris: +1 } },
        { t: 'Barış’ın elini tut ve bir şey deme.', to: 'g5e', set: 'baris_el', guven: { baris: +2 } },
        { t: '“Ben sizi baş başa bırakayım.” Uzaklaş.', to: 'g5e', set: 'baris_birak' }] },

    g5e: { set: 'bahce', on: ['baris', 'haluk'], lines: [
      ['haluk', 'Söyleyeceğim. Babam bana kızar. Ama kızsın. Elli yıldır kızmıyor, bir kere de kızsın.', 'haluk_soyle'],
      [N, 'Barış’ın parmakları elinin içinde bir an kasılıyor, sonra gevşiyor. Haluk Bey ikinize bakıp bir şey anlamış gibi gülümsüyor.', 'baris_el'],
      ['haluk', 'Ha. Anladım. Babam da sizin babaannenize böyle bakarmış.', 'baris_el'],
      [N, 'Avlunun öbür ucuna yürüyorsun. Arkandan baba oğlun sesleri geliyor; önce alçak, sonra biraz yüksek, sonra bir kahkaha.', 'baris_birak'],
      [N, 'Kova sonunda kuyudan çekiliyor. Su Haluk Bey’in pahalı ayakkabılarının üstüne dökülüyor; kimse aldırmıyor.'],
      [N, 'Kapının önünde baban duruyor. Elinde iki bardak çay var; birini sana uzatıyor.']],
      next: 'g5f' },

    g5f: { set: 'bahce', on: ['baba'], lines: [
      [N, 'Baban seni avlunun dibindeki taş sekiye oturtuyor. Bir süre çayını üflüyor, içmiyor.'],
      ['baba', 'Gönül ağlayarak bir şeyler anlattı. Banka, zarf, ipotek. Yarısını anlamadım. Abim ne yaptı?', '!k7_zarf_sakla'],
      ['baba', 'Bugün herkes bana bir şey söyleyecekmiş gibi bakıyor. Abim ne yaptı?', 'k7_zarf_sakla'],
      [N, 'Baban Turan’ın kardeşi. Kırk yıldır her bayram aynı sofrada oturdular. Yarın da oturacaklar.'],
      [N, 'Ona söylersen yarın abisinin karşısında duracak. Söylemezsen her şeyi senden değil, başkasından öğrenecek.']],
      ipucu: 'Baban abisini senden duyarsa senin yanında durur. Başkasından duyarsa kimsenin yanında durmayabilir.',
      choices: [
        { t: 'Her şeyi anlat: ihtarname, ipotek, telefon, vekâletname.', to: 'g5g', set: 'baba_bilir', guven: { baba: +1 } },
        { t: '“Baba, yarın noterde öğreneceğim. Ondan sonra anlatırım.”', to: 'g5g', set: 'baba_yarin' },
        { t: '“Bilmiyorum baba. Abine sor.”', to: 'g5g', set: 'baba_abine_sor', guven: { baba: -1 } }] },

    g5g: { set: 'bahce', on: ['baba'], lines: [
      [N, 'Baban dinliyor. Bir kere bile sözünü kesmiyor. Bitirdiğinde çayı soğumuş; yine de bir dikişte içiyor.', 'baba_bilir'],
      ['baba', 'Kırk yıl. Kırk yıl her bayram sırtımı sıvazladı. Ben de “abim” dedim.', 'baba_bilir'],
      ['baba', 'Yarın. Peki. Yarın ben de geleyim mi?', 'baba_yarin'],
      [N, 'Baban başını sallıyor ama bir şey demiyor. Sonra kalkıp abisinin evine doğru bakıyor; gitmiyor.', 'baba_abine_sor'],
      [N, 'Avlunun ışığı yanıyor. İçeriden babaannenin sesi geliyor, herkesi sofraya çağırıyor.']],
      next: 'g6' },

    g6: { set: 'bahce', mood: 'gece', on: ['nebahat', 'turan', 'gonul', 'husnu'], son: true, lines: [
      [N, 'Bayram akşamı avluda herkes yorgun. Kurban eti dağıtılmış, kazanlar yıkanmış, çocuklar uyumuş.'],
      [N, 'Herkes sana bakıyor ama kimse bir şey sormuyor. Çantanın nerede bulunduğunu, zarfın kimde olduğunu herkes merak ediyor.', 'r7_canta_tam'],
      [N, 'Paşa zeytinlikte. Gece kuyunun başına kadar gelip bir kez meliyor ve geri dönüyor. Kimse onu yakalamaya çalışmıyor.', 'k7_pasa_kacir'],
      [N, 'Turan Amca’nın avlusundan Paşa’nın sesi gelmiyor artık. Turan Amca sana bir tabak et gönderiyor, üstünde bir not: “Aslan yeğenime.”', 'k7_pasa_yakala'],
      [N, 'Telefonundaki Paşa videosu yüz bin kez izlenmiş. Turan Amca’nın çukura düştüğü an en çok paylaşılan kare.', 'k7_pasa_cek'],
      ['nebahat', 'Yarın Sinan’a gideceğim. Saat çizeceğim. Ondan sonra da kimse bana ne yapacağımı söylemeyecek.'],
      ['nebahat', 'Turan, zarfı okudum. Yarın saati çizdikten sonra bu konuyu konuşacağız. Sen ve ben.', 'k7_zarf_ver'],
      ['nebahat', 'Gönül bana bir şey anlattı. Yarın saati çizdikten sonra konuşacağız Turan.', 'k7_zarf_gonul'],
      [N, 'Turan Amca çay bardağını bırakıyor. Gülümsemesi ilk kez yüzünden tamamen siliniyor.', '!k7_zarf_sakla'],
      ['turan', 'Tabii anne. Ne istersen. Yeğenim de sabah benimle Edremit’e gelsin, ufak bir işim var.'],
      [N, 'Baban abisine bakıyor ve bu sefer gözlerini kaçırmıyor. Turan Amca bakışı fark ediyor, ama gülümsemesini toparlıyor.', 'baba_bilir'],
      [N, 'Hüsnü babaannenin bardağına çay koyuyor. Sonra herkese duyurur gibi konuşuyor: “Yarın Nebo saat çizecek. Ben de yanında vapur çizeceğim.”'],
      [N, 'Kimse gülmüyor. Sonra babaannen gülüyor ve bütün sofra onunla birlikte gülüyor; Turan Amca hariç.'],
      [N, 'Cebindeki zarfın kenarı parmaklarına değiyor. Turan Amca senin bunu taşıdığını bilmiyor.', 'k7_zarf_sakla']],
      gelecek: 'Babaannen sağlık ocağında saat çiziyor, sen Edremit’te nöbetçi noterin kapısındasın ve Turan Amca sana kimsenin reddedemeyeceği bir teklif yapıyor.' }
  }
};
