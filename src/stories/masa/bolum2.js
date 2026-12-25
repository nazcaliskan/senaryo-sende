import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Bölüm 2: "Kına Tepsisi"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/MASA_KANON.md
// Nişandan bir ay sonra köşkün bahçesinde kına gecesi. Nermin Teyze tepsiye ikinizin adını altın simle işletmiş; Ceren bir
// çiftler yarışması ve bir slayt gösterisi hazırlamış (fotoğrafları Toprak vermiş); Deniz'in annesi Saadet Hanım ilk kez görünür.
// Bölüm, Ceren'in gösterisinde peçete sözleşmesinin perdeye yansımasıyla biter.
// Mekânlar: oda (Ezgi'nin odası), bahce (gece, 'yali' ışığı), iskele (gece).
// Okunan önceki bayraklar: k1_yalan_evet / k1_yalan_hayir, k1_madde_ask / k1_madde_el / k1_madde_ret.
// Büyük kararlar: k2_ceren_gercek / k2_ceren_inkar / k2_ceren_soru (k7), k2_kina_deniz / k2_kina_toprak / k2_kina_kendin (k8).
// Gizli ölçer: durust (doğruyu söyleyince +1, yalan söyleyince -1; yalnızca 10. bölümün kapıları okur).
// Mini oyunlar: m2ara kayıp kına kesesi (ara) · m2mesaj Deniz bahçenin öbür ucundan yazıyor (sohbet).
// Genişletme (2026-12): g2bebek Masa 7'deki bebek Saadet Hanım'ın kuğusunu istiyor (g2_kugu_bebek / _kucak / _emzik -> k8, k9b)
//   · g2zarf merdivende Bora'nın antetli zarfı (g2_zarf_bora / _deniz / _bak -> k6, k7c).

export const cast = {};

const Y = 'yali';

export const bolum2 = {
  start: 'm2soguk',
  onceki: [
    ['Nermin Teyze mikrofonda bağırdı: “Yeğenimle Deniz birlikteymiş!”'],
    ['Deniz’e organizatör olduğunu söyledin. Hâlâ öyle biliyor.', 'k1_yalan_evet'],
    ['Deniz’e en baştan doğruyu söyledin: sen de davetliydin.', 'k1_yalan_hayir'],
    ['Peçete sözleşmesinin ilk maddesini sen yazdın: kimse kimseye âşık olmayacak.', 'k1_madde_ask'],
    ['Peçete sözleşmesinin ilk maddesini sen yazdın: el ele tutuşmak serbest.', 'k1_madde_el'],
    ['Deniz’in teklifini geri çevirdin. Ama teyzen çoktan herkese ilan etmişti.', 'k1_madde_ret']],
  gorevler: [
    { id: 'm2_kina', ad: 'Kınayı atlat', alt: 'Bir gece boyunca sahte bir çift olarak yüz kişinin önünden geçeceksin. Teyzenin tepsisi hazır.',
      adimlar: [{ id: 'hikaye', ad: 'Tanışma hikâyesini anlat' }, { id: 'kese', ad: 'Kayıp kına kesesini bul' }, { id: 'deniz', ad: 'Deniz’le yazış' },
        { id: 'ceren', ad: 'Ceren’le konuş' }], gerek: 3,
      odul: { guven: { toprak: +1 }, not: 'Toprak bunu fark etti · ipucu: bu gece perdede ne gösterileceğini kimse sormadı.' } }],
  nodes: {
    m2soguk: { set: 'bahce', mood: Y, soguk: true, lines: [
      [N, 'Gece. Gümüş bir tepside kına, çevresinde mumlar; yüz kişi aynı türküyü söylüyor.'],
      [N, 'Teyzen tepsiyi tutuyor ve sana bakıyor. Avucunu uzatman gerekiyor.'],
      [N, 'Sağında biri, solunda biri. İkisi de bekliyor.'],
      [N, 'Arkada beyaz bir perde gerili. Henüz boş.']],
      next: 'k0' },

    k0: { set: 'oda', bolum: 'Bölüm 2 · Kına Tepsisi', on: ['ezgi', 'nermin'], soru: 'Teyzene nasıl tanıştığınızı ne diye anlatacaksın?', lines: [
      [N, 'Nişandan bu yana bir ay geçti; bütün aile bir aydır seni Deniz’in sevgilisi biliyor. Deniz her akşam dokuzda bir peçete fotoğrafı yolluyor: iyi günlerde kayık, kötü günlerde kuğu.'],
      [N, 'Ezgi aynanın önünde, sırtında kırmızı bindallı. Gevşek bir düğmeyle uğraşıyor.'],
      [N, 'Kapı çalınmadan açılıyor. Nermin Teyze elinde gümüş tepsiyle giriyor; tepsinin kenarında altın simle iki ad işlenmiş, biri senin, biri Deniz’in.'],
      ['nermin', 'Bu gece herkes soracak, ben de önce senden duymak istiyorum. Nasıl tanıştınız? Ama baştan, güzelce anlat.'],
      ['ezgi', 'Anne, nişanda tanıştılar. Sen de oradaydın.'],
      ['nermin', 'Ben oradaydım ama göremedim. Gözümün önünde olmuş, ruhum duymamış. Anlat yavrum.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Bir aydır anlatıyoruz.', y: 0, cevap: 'Bir daha anlatın. Ben her seferinde yeniden seviniyorum.' }, { t: '(tepsiye bak)', y: 0 }] }],
      ipucu: 'Bu gece anlattığın hikâye bütün bahçeyi dolaşacak. Hangi hikâye olursa olsun.',
      choices: [
        { t: '“Bir martı yüzünden tanıştık. Gerçek bu, teyze.”', to: 'k0b', set: 'hikaye_marti', guven: { durust: +1 } },
        { t: '“Paris’te. Yağmur altında. Aynı şemsiyenin altında.”', to: 'k0b', set: 'hikaye_paris', adim: 'm2_kina.hikaye', guven: { nermin: +1 } },
        { t: '“Bunu Deniz anlatsın. Onun anlatışı daha güzel.”', to: 'k0b', set: 'hikaye_deniz', adim: 'm2_kina.hikaye', guven: { deniz: +1 } }] },

    k0b: { set: 'oda', on: ['ezgi'], soru: 'Deniz’i seviyor musun?', lines: [
      [N, 'Teyzen martı lafını duyunca tepsiyi alıp kalkıyor. “Ben senin yerine anlatırım” diyor merdivenden inerken.', 'hikaye_marti'],
      [N, 'Paris hikâyesi merdivende büyüyor. Teyzen aşağı inene kadar üç kişiye anlatıyor; her seferinde şemsiye biraz daha büyüyor.', 'hikaye_paris'],
      [N, 'Teyzen önce kaşlarını çatıyor, sonra yumuşuyor: “Doğru, o anlatsın.” Tepsiyi alıp çıkıyor.', 'hikaye_deniz'],
      [N, 'Bindallının gevşek düğmesi sonunda kopuyor, halıya düşüp yatağın altına yuvarlanıyor. Ezgi düğmenin gittiği yere bakıp gülmeye başlıyor.'],
      ['ezgi', 'Biliyor musun, ben de korkuyorum. Bora’yı seviyorum ama yarın akşam evleniyorum ve hâlâ çoraplarını nereye attığını bilmiyorum.'],
      ['ezgi', 'Ama bunu sormak için çağırmadım seni. Bir aydır sana bakıyorum. Sen onu seviyor musun? Gerçekten?']],
      ipucu: 'Ezgi’ye yalan söylemek kolay değil. Doğruyu söylemek de.',
      choices: [
        { t: '“Bilmiyorum, Ezgi. Gerçekten bilmiyorum.”', to: 'k1', set: 'ezgi_bilmem' },
        { t: '“Evet. Galiba. Ama sözleşmede yazmıyor.”', to: 'k1', set: 'ezgi_evet', guven: { deniz: +1 } },
        { t: '“Hayır. Sadece annenden kurtulmak için.”', to: 'k1', set: 'ezgi_hayir', guven: { durust: +1 } }] },

    k1: { set: 'bahce', mood: Y, on: ['deniz', 'ceren', 'toprak'], soru: 'Deniz’in en sevdiği renk ne?', lines: [
      [N, 'Ezgi bir şey demiyor. Düğmeyi yatağın altından çıkarıp avucuna koyuyor ve kapatıyor.', 'ezgi_bilmem'],
      [N, 'Ezgi “Biliyordum” diyor, sesi titriyor. Sonra ekliyor: “Sözleşmeyi değiştirirsin.”', 'ezgi_evet'],
      [N, 'Ezgi sana uzun uzun bakıyor. “Yalancı” diyor, gülümseyerek. “Ama tatlı bir yalancı.”', 'ezgi_hayir'],
      [N, 'Bahçede kırmızı fenerler yanıyor. Çimenin ortasına bir projektör kurulmuş, arkadaki duvara beyaz bir perde gerilmiş. Masaların arasında çocuklar koşturuyor, bir akordeoncu sazını akort ediyor.'],
      [N, 'Ceren mikrofonu almış, elinde bir deste kart. Nedimelerin hazırladığı çiftler yarışması başlıyor ve ilk çift sizsiniz.'],
      ['ceren', 'İlk soru kolay. Sevgilisinin en sevdiği renk ne? Tahtaya yazın, aynı anda kaldırın.'],
      [N, 'Deniz’in yüzü bembeyaz. Bir aydır her şeyi konuştunuz ama renk hiç konuşulmadı.'],
      ['deniz', 'Bir dakika. Senin en sevdiğin renk ne? Bunu da bilmiyorum. Ceren bilmediğimi biliyor.'],
      [N, 'Toprak kalabalığın arasından, dudaklarıyla, yalnızca sana bir kelime söylüyor.']],
      ipucu: 'Bahçe gülmek için bekliyor. Ceren de bir hata için.',
      choices: [
        { t: 'Yaz: “Lacivert.” Bütün ceketleri, bütün kravatları.', to: 'k2', set: 'renk_lacivert' },
        { t: 'Yaz: “Martı grisi.” Bahçe gülsün, Ceren düşünsün.', to: 'k2', set: 'renk_marti', guven: { deniz: +1 } },
        { t: 'Toprak’ın dudaklarını oku ve onun söylediğini yaz', to: 'k2', set: 'renk_toprak', guven: { toprak: +1 } }] },

    k2: { set: 'bahce', mood: Y, on: ['deniz', 'ceren', 'nermin'], lines: [
      [N, 'Tahtanı kaldırıyorsun: “Lacivert.” Bahçe alkışlıyor. Deniz yalnızca senin duyacağın bir sesle “Aslında yeşil” diyor.', 'renk_lacivert'],
      [N, 'Tahtanı kaldırıyorsun: “Martı grisi.” Bahçe kahkahaya boğuluyor, Ceren gülmüyor. Deniz gülmemek için dudağını ısırıyor.', 'renk_marti'],
      [N, 'Toprak’ın dudakları “yeşil” diyor, yazıyorsun. Deniz tahtana, sonra paçasının altından görünen yeşil çorabına bakıyor. “Bunu kimse bilmez” diyor.', 'renk_toprak'],
      [N, 'Ceren bir kart daha çekiyor, bu sefer Deniz’e dönüyor: “Sevgilinin doğum günü?”'],
      [N, 'Deniz hiç düşünmeden tahtasına yazıp kaldırıyor. Tarih doğru. Sen ona hiç söylemedin; Ezgi’den öğrenmiş olmalı.'],
      ['ceren', 'Bak sen. Benimkini iki yılda bir kere bile hatırlamamıştı.'],
      [N, 'Bahçe gülüyor, Ceren de gülüyor. Ama kartları karıştırırken parmakları bir an duruyor.'],
      [N, 'Yarışma biter bitmez Nermin Teyze ortalıkta koşturmaya başlıyor: “Kına kesesi! Kim aldı kına kesesini?”']],
      next: 'm2ara' },

    // Mini oyun (ara): kayıp kına kesesi.
    m2ara: { set: 'bahce', mood: Y, lines: [
      [N, 'Kına olmadan kına gecesi olmaz. Teyzen sana bakıyor; bu bahçede onu kurtaracak biri varsa o da sensin.']],
      ipucu: 'Kalabalık bir gecede kaybolan şey çoğu zaman bir el boşalsın diye bırakılmıştır.',
      oyun: { tur: 'ara', soru: 'Kına kesesi nerede?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sol_saksi', ad: 'Mor çiçekler', t: 'Mor çiçeklerin dibinde yeşil kadife bir kese. İçinde kına. Biri halaya katılmak için ellerini boşaltmış.' },
          { yer: 'kapi', ad: 'Taş duvar', t: 'Taş duvarın üstüne kırmızı bir tül takılmış. Kına tepsisinin örtüsü. Rüzgâr mı taşımış, biri mi?' },
          { yer: 'sag_saksi', ad: 'Kırmızı çiçekler', t: 'Kırmızı çiçeklerin arasına bırakılmış bir paket mum. Fenerlerin yedeği. Yarısı eksik, kına için ayrılmış.' },
          { yer: 'sacak', ad: 'Ağaç', bos: true, t: 'Ağacın dalında bir martı. Necdet mi? Değil. Bu daha şişman, daha az kibar.' },
          { yer: 'sag_tarh', ad: 'Sarı yapraklar', bos: true, t: 'Sarı yaprakların arasında bir kravat. Kimin olduğu birazdan belli olur. Belki hiç olmaz.' }],
        sonucMetni: { tamam: 'Kese, örtü, mumlar. Teyzen üçünü de görünce seni yanağından öpüyor.', eksik: 'Keseyi Ezgi’nin halası buluyor. Teyzen ona sarılıyor.' } },
      choices: [
        { t: 'Kına kesesini buldun.', to: 'k2a', sonuc: 'tamam', set: 'kese_buldu', adim: 'm2_kina.kese', guven: { nermin: +1 } },
        { t: 'Keseyi başkası buldu.', to: 'k2a' }] },

    k2a: { set: 'bahce', mood: Y, on: ['saadet', 'deniz'], lines: [
      [N, 'Kalabalığın arasından ufak tefek, gümüş saçlı bir kadın çıkıyor; elindeki peçeteyi yürürken katlıyor.'],
      [N, 'Deniz’in annesi Saadet Hanım; gözlükleri boynunda ince bir zincire bağlı. Seni tepeden tırnağa süzmüyor, yalnızca gözlerinin içine bakıyor.'],
      ['saadet', 'Martı hikâyesini Deniz bana anlattı. Üç kere. Her seferinde biraz daha uzun.'],
      [N, 'Peçetenin son katını da yapıp sana uzatıyor: bir kuğu.'],
      ['saadet', 'Sıkı tutarsan buruşur, gevşek tutarsan uçar. Oğlum da böyledir.'],
      [N, 'Deniz arkadan “Anne, lütfen” diyor. Saadet Hanım ona dönmeden “Sen sus, ben gelinimle konuşuyorum” diyor; sonra gelin lafına kendisi de gülüyor.'],
      [N, 'Kuğuyu avucuna alıyorsun. Saadet Hanım gülümsüyor ve bir şey daha söyleyecekken teyzen onu kolundan çekip götürüyor. Saadet Hanım giderken bir kere dönüp bakıyor.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Nasıl tutmalı?', y: 1, cevap: 'Onu sen bulacaksın yavrum. Ben kuğu katlarım, gerisini bilmem.' }, { t: '(kuğuya bak)', y: 0 }] }],
      next: 'g2bebek' },

    // Ek sahne (komik, yan karakter): Masa 7'deki bebek Saadet Hanım'ın kuğusunu istiyor. Karşılığı k8'de ve k9b'de.
    g2bebek: { set: 'bahce', mood: Y, soru: 'Bebek kuğuyu istiyor. Ne yapacaksın?', lines: [
      [N, 'Masa 7’nin önünden geçerken mama sandalyesindeki bebek avucundaki kuğuyu görüyor ve iki kolunu birden uzatıyor.'],
      [N, 'Dayı oğlu emziği arıyor, bir cebini, öbür cebini. “Kına gecesinde kayboldu” diyor. “Bulan olursa yüz lira.”'],
      [N, 'Bebek ağlamaya başlıyor; önce sessiz, sonra bütün bahçenin duyacağı kadar. Dişçi kulaklarını kapatıp “Süt dişleri sağlam” diyor.']],
      ipucu: 'Saadet Hanım’ın kuğusu ilk hediyen. Bebek de bunu biliyor gibi.',
      choices: [
        { t: 'Kuğuyu bebeğe ver.', to: 'k2b', set: 'g2_kugu_bebek' },
        { t: 'Bebeği kucağına al, türküyü mırıldan.', to: 'k2b', set: 'g2_kugu_kucak' },
        { t: 'Kuğuyu cebine koy, emziği aramaya çık.', to: 'k2b', set: 'g2_kugu_emzik' }] },

    k2b: { set: 'bahce', mood: Y, on: ['nermin', 'bora'], soru: 'Bora’ya ne diyeceksin?', lines: [
      [N, 'Bahçe kapısında elinde bir buket, koltuğunun altında kocaman bir karton kutuyla kravatlı biri beliriyor: mimar.'],
      [N, 'Kutudan köşkün kartondan bir maketi çıkıyor. Pencereler, balkon, iskele; iskelenin ucundaki demir babada kâğıttan minicik bir martı bile var.'],
      ['nermin', 'Ay, ne zahmet! Ama mimar bey, durum biraz değişti. Size Masa 7’de güzel bir yer ayırdım.'],
      [N, 'Mimar maketi sana uzatıp “Tebrikler” diyor, sonra dişçinin yanına oturuyor. İkisi hemen maketin taşıyıcı duvarlarını tartışmaya başlıyor.'],
      [N, 'Maketin arkasından damat çıkıyor. Bora’nın kravatı gevşemiş, serçe parmağı kına için şimdiden kızarmış.'],
      ['bora', 'Annem serçe parmağıma da yakacaklarını söyledi. Ben üç gündür ellerime bakıyorum.'],
      ['bora', 'Kına değil aslında beni korkutan. Yarın Ezgi’ye evet diyeceğim. Bir şeyi söylemeden evet demek doğru mu sence?'],
      [N, 'Ceketinin iç cebinden beyaz, antetli bir zarfın köşesi görünüyor. Bora fark edip zarfı içeri itiyor.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Korkma, acıtmaz.', y: 1, cevap: 'Kına acıtmaz. Ezgi’nin bakışı acıtır.' }, { t: '(parmağına bak)', y: 0 }] }],
      ipucu: 'Bora bir şey saklıyor. Ona ne dersen yarın kulağında o olacak.',
      choices: [
        { t: '“Söyle. Ne olursa olsun, Ezgi bilmek ister.”', to: 'k3', set: 'bora_soyle', guven: { durust: +1 } },
        { t: '“Yarın senin günün. Önce evet de, gerisi bekler.”', to: 'k3', set: 'bora_bekle' },
        { t: '“Deniz’e sor. Kardeşin o.”', to: 'k3', set: 'bora_deniz', guven: { deniz: +1 } }] },

    k3: { set: 'sokak', on: ['toprak'], soru: 'Toprak soruyor: “Gerçek mi?”', lines: [
      [N, 'Bora “Yarın” deyip uzaklaşıyor. Zarfın köşesi yine cebinden görünüyor.', 'bora_bekle'],
      [N, 'Bora başını sallıyor ama gözü yere düşüyor. “Söylerim” diyor. “Bir gün.”', 'bora_soyle'],
      [N, 'Bora Deniz’in olduğu yere bakıyor. “Deniz biliyor zaten” diyor. “Deniz her şeyi bilir, bir tek kendini bilmez.”', 'bora_deniz'],
      [N, 'Fenerlerin mumları yarıda tükeniyor. Teyzen seni köşedeki bakkala yolluyor; Toprak da “Ben de geleyim, ışık lazım” diyerek peşine takılıyor.'],
      [N, 'Yokuş aşağı dar bir sokak. Sarı lambalar, kapı önünde uyuyan iki kedi. Bakkal kına gecesi diye açık.'],
      [N, 'Toprak makinelerini köşkte bırakmış, elleri ceplerinde. Makinesiz hâli tuhaf; bir şeyi eksikmiş gibi.'],
      ['toprak', 'Nişandaki filmi dün banyo ettim. Bir kare var, peçeteye doğru çekilmiş. Ceren gösteri için fotoğraf istedi, bütün dosyayı verdim. O kareyi de.'],
      ['toprak', 'Şimdi düşünüyorum da, belki vermemeliydim. Neyse. Sorum şu: bu ilişki gerçek mi?']],
      ipucu: 'Toprak bir kareyi sakladı, sonra verdi. Ona ne söylersen onu da saklayacak.',
      choices: [
        { t: '“Bilmiyorum. Bir ay önce biliyordum.”', to: 'k3b', set: 'toprak_soru', guven: { toprak: +1 } },
        { t: '“Sırrımızı tut, Toprak. Kına bitene kadar. Sonra her şeyi anlatırım.”', to: 'k3b', set: 'toprak_sir', guven: { toprak: +1, durust: +1 } },
        { t: '“Benim bir sevgilim var. Sahte de olsa.”', to: 'k3b', set: 'toprak_ret', guven: { toprak: -1, deniz: +1 } }] },

    k3b: { set: 'sokak', on: ['toprak'], soru: 'Toprak’ın ceketini ne yapacaksın?', lines: [
      [N, 'Toprak bir süre susuyor. “Bilmemek de bir cevap” diyor. “Fotoğrafta da en iyi kareler bulanık olanlardır.”', 'toprak_soru'],
      [N, 'Toprak “Tamam” diyor. “Kına bitene kadar. Saatime bakıyorum.” Bunu ciddi ciddi söylüyor; gerçekten saatine bakıyor.', 'toprak_sir'],
      [N, 'Toprak acı acı değil, bir kareyi kaçırmış ama sonrakini bekleyen biri gibi gülümsüyor. “Sahte de olsa” diye tekrarlıyor.', 'toprak_ret'],
      [N, 'Bakkaldan iki paket mumla çıkıyorsunuz. Yokuşu çıkarken rüzgâr serinliyor ve sen ürperiyorsun. Kedilerden biri peşinizden geliyor, sonra vazgeçiyor.'],
      [N, 'Toprak hiçbir şey demeden ceketini çıkarıp omzuna koyuyor. Ceket limon kolonyası kokuyor.'],
      ['toprak', 'Bir gün, düğün bittiğinde, sana bir kahve ısmarlamak istiyorum. Sahte sevgilin varken değil. Sonra.']],
      ipucu: 'Bir ceket bazen yalnızca bir ceket değildir. Bir kahve de.',
      choices: [
        { t: '“Bir kahve. Söz.”', to: 'k3c', set: 'kahve_sozu', guven: { toprak: +1 } },
        { t: 'Ceketi omzundan alıp geri ver: “Sözleşmem bitmeden olmaz.”', to: 'k3c', set: 'ceket_geri', guven: { deniz: +1 } },
        { t: '“Belki.” De ve ceketi omzunda tutarak yokuşu çık.', to: 'k3c', set: 'belki' }] },

    k3c: { set: 'bahce', mood: Y, on: ['toprak'], lines: [
      [N, 'Toprak’ın yüzü aydınlanıyor; makinesi olsa bu anı çekerdi. Yokuşun geri kalanını sessizce çıkıyorsunuz.', 'kahve_sozu'],
      [N, 'Ceketi geri veriyorsun ve Toprak katlayıp koluna atıyor. “Sözleşmelere saygım var” diyor. “Bitiş tarihlerine daha çok.”', 'ceket_geri'],
      [N, '“Belki” diyorsun ve Toprak bu kelimeyi bir hediye gibi alıyor. Ceket omzunda kalıyor.', 'belki'],
      [N, 'Ceketin cebinde sert bir şey var: bir film rulosu. Toprak almayı unutmuş; ya da unutmamış.'],
      [N, 'Bahçeye girdiğinizde Ceren’in projektörü yanıyor. Laptopun ekranında bir klasör açık: “Kına Gösterisi.”'],
      [N, 'Telefonun titriyor.']],
      next: 'm2mesaj' },

    // Mini oyun (sohbet): Deniz bahçenin öbür ucundan yazıyor.
    m2mesaj: { set: 'bahce', mood: Y, lines: [
      [N, 'Deniz. Aynı bahçede, yirmi adım ötede, Bora’nın amcalarının arasında. Yine de yazıyor.']],
      ipucu: 'Deniz yüz yüze söyleyemediklerini peçeteye, peçeteye sığmayanları telefona yazar.',
      oyun: { tur: 'sohbet', kim: 'deniz', soru: 'Deniz yazıyor.', akis: [
        ['deniz', 'amcalar beni sorguya çekiyor'],
        ['deniz', 'düğün ne zaman diye soruyorlar. ben de pazartesi dedim. neden pazartesi dedim bilmiyorum'],
        { secenek: [
          { t: 'Madde 3’ten. Pazartesi ayrılıyoruz.', y: 0, cevap: [['deniz', 'doğru. madde 3'], ['deniz', 'unutmuşum']] },
          { t: 'Pazartesi güzel gün.', y: 1, cevap: [['deniz', 'bence de'], ['deniz', 'her şey pazartesiye kalıyor zaten']] },
          { t: 'Amcalara harita çiz, kaç.', y: 0, cevap: [['deniz', 'kaçış yolu sağda. uçağın kanadındaki gibi']] }] },
        ['deniz', 'annem sana kuğu verdi mi'],
        ['deniz', 'kuğu verdiyse seni sevdi. bana bir kere vermişti'],
        { secenek: [
          { t: 'Verdi. Cebimde.', y: 1, cevap: [['deniz', 'sakla onu. kuğular uçar']] },
          { t: 'Neden bir kere?', y: 0, cevap: [['deniz', 'babam öldüğünde. bir de bu gece sana']] }] }],
      sonucMetni: { iyi: 'Deniz bahçenin öbür ucundan sana bakıp telefonunu cebine koyuyor. Yüzünde bir aydır görmediğin bir şey var.', orta: 'Deniz bir kayık emojisi atıyor. Kayık iyi gün demek.', kotu: 'Deniz yazmayı bırakıyor. Amcalar onu yine yakalamış.' } },
      choices: [
        { t: 'Deniz’le yazıştın.', to: 'k4', sonuc: 'iyi', set: 'mesaj_iyi', adim: 'm2_kina.deniz', guven: { deniz: +1 } },
        { t: 'Telefonu cebine koydun.', to: 'k4', adim: 'm2_kina.deniz' }] },

    k4: { set: 'oda', on: ['ezgi'], soru: 'Teyzenin defterini ne yapacaksın?', lines: [
      [N, 'Ezgi pencereden seni çağırıyor: düğme yine koptu. Yukarı çıkıyorsun.'],
      [N, 'Ezgi aşağıda halaya kapılınca odada yalnız kalıyorsun. Yatağın üstünde teyzenin rugan çantası duruyor, fermuarı açık.'],
      [N, 'Çantanın ağzından bordo kapaklı, köşeleri kıvrılmış bir defter görünüyor. Kapağın içinde üç ayrı el yazısıyla üç ad: anneannen, teyzen, bir de boş bir satır.'],
      [N, 'Defter kendi kendine bir sayfada açılıyor; o sayfanın başında senin adın yazıyor.'],
      [N, '“Burç: uyuyor. Kusuru: fazla dürüst, ya da fazla yalancı, karar veremedim. Plan A: Deniz. Plan B: Toprak. Plan C: mimar.”'],
      [N, 'Merdivenden topuk sesleri geliyor. Teyzen çantasını almaya geliyor.']],
      ipucu: 'Teyzenin defteri üç kuşaktır kimsenin eline geçmedi. Ne yaparsan yap, teyzen bir gün bilecek.',
      choices: [
        { t: 'Teyzenin kalemiyle bir satır ekle: “Plan B: Gerek yok.”', to: 'k4b', set: 'defter_yazdi', guven: { deniz: +1 } },
        { t: 'Bir sayfa daha çevir, başkalarının sayfasına bak', to: 'k4b', set: 'defter_oku', guven: { nermin: -1 } },
        { t: 'Defteri kapat, çantaya koy. Teyzen girince ona sarıl.', to: 'k4b', set: 'defter_kapali', guven: { nermin: +1 } }] },

    k4b: { set: 'oda', on: ['nermin'], lines: [
      [N, 'Teyzenin kalemiyle sayfanın en altına yazıyorsun: “Plan B: Gerek yok.” Mürekkep teyzeninkiyle aynı renk.', 'defter_yazdi'],
      [N, 'Bir sayfa çeviriyorsun. Ceren’in sayfası: “Plan: Kendisi bilir.” Bir sayfa daha: Toprak. “Kimseye bakmıyor. Bakılmaya alışık değil.”', 'defter_oku'],
      [N, 'Defteri kapatıp çantaya koyuyorsun ve kapı açıldığında teyzene sarılıyorsun. Teyzen önce şaşırıyor, sonra sana sıkı sıkı sarılıyor.', 'defter_kapali'],
      ['nermin', 'Çantamı burada unutmuşum. Kafam yerinde değil bu gece, kızım evleniyor.'],
      ['nermin', 'Bir aydır seni bu kadar mutlu görmemiştim. Ben karışmam ama bunu bil.'],
      [N, 'Kapıda durup dönmeden ekliyor: “Ben de eniştenle bir düğünde tanıştım. Yanlış masaya oturmuştum. Masa 12. Otuz bir yıl sürdü.”']],
      next: 'g2zarf' },

    // Ek sahne (küçük gizem): merdivende Bora'nın düşürdüğü antetli zarf. Karşılığı k7c'de, gelinin arkasında.
    g2zarf: { set: 'oda', soru: 'Zarfı ne yapacaksın?', lines: [
      [N, 'Merdivenden inerken üçüncü basamakta beyaz bir zarf görüyorsun. Antetli, köşesi kınaya bulanmış; Bora’nın ceketinden düşmüş olmalı.'],
      [N, 'Zarfın ağzı açık. İçindeki kâğıdın üst kenarı görünüyor; bir şirket logosu, altında büyük harflerle bir kelimenin yarısı.'],
      [N, 'Aşağıdan Bora’nın sesi geliyor: “Kimse benim ceketimi gördü mü?”']],
      ipucu: 'Bora bir şey saklıyor ve sakladığı şey şu an elinde. Okursan bilirsin; bilirsen taşırsın.',
      choices: [
        { t: 'Açmadan Bora’ya götür.', to: 'k6', set: 'g2_zarf_bora' },
        { t: 'Deniz’e ver: “Kardeşinin.”', to: 'k6', set: 'g2_zarf_deniz' },
        { t: 'Kâğıdın üst kenarına bak, sonra cebine koy.', to: 'k6', set: 'g2_zarf_bak' }] },

    k6: { set: 'iskele', on: ['deniz'], lines: [
      [N, 'Kına başlamadan Deniz seni iskeleye çağırıyor. Tahtalar ıslak, köşkün ışıkları suya düşmüş.'],
      [N, 'Elinde yeni bir peçete var; bir kayık katlamış ama bırakmıyor.'],
      ['deniz', 'Bir ay oldu. Her akşam dokuzda sana bir peçete yolladım. Bir kere bile unutmadım. Ben her şeyi unuturum, bilirsin.'],
      ['deniz', 'Ceren de bunu fark etti. Bu akşam bana “Hiç bu kadar düzenli olmamıştın” dedi.'],
      [N, 'Suyun üstünden bir martı geçiyor, iskelenin babasına konmadan uzaklaşıyor. Deniz arkasından bakıyor.'],
      [N, 'Deniz’in ceketinin cebinden Bora’nın zarfının köşesi görünüyor. Konuşurken bir kere bile oraya bakmıyor.', 'g2_zarf_deniz']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Necdet mi o?', y: 1, cevap: 'Değil. Necdet daha kibirli uçar.' }, { t: '(sus)', y: 0 }] }],
      next: 'k6x' },

    k6x: { set: 'iskele', on: ['deniz'], soru: 'Deniz’e ne diyeceksin?', lines: [
      [N, 'Kayığı sana uzatıyor. Bir an elleriniz ikisini birden tutuyor.'],
      ['deniz', 'Sözleşmeye bir madde daha eklemek istiyordum. Nişanda yazamamıştım. Şimdi de...'],
      [N, 'Cümlesini bitirmiyor. Kayık ikinizin arasında, rüzgârda titriyor.']],
      ipucu: 'Bu kayık suya bırakılırsa bir şey başlar. Cebe girerse bir şey bekler.',
      choices: [
        { t: 'Kayığı birlikte suya bırakın.', to: 'k6b', set: 'kayik', guven: { deniz: +1 } },
        { t: '“Ceren’i anlat. Neden ayrıldınız?”', to: 'k6b', set: 'ceren_soru' },
        { t: 'Kayığı cebine koy: “Kurallar, Deniz. Madde bir.”', to: 'k6b', set: 'kural', guven: { deniz: -1 } }] },

    k6b: { set: 'iskele', on: ['deniz'], lines: [
      [N, 'Kayığı ikiniz birden suya bırakıyorsunuz. Bir an duruyor, sonra akıntı onu iskelenin altına alıyor. Deniz bir şey diyecek gibi oluyor.', 'kayik'],
      ['deniz', 'Ceren beni doğum gününü unuttum diye bıraktı. İki kere. Ama asıl sebep o değil. Ben hep bir şey kaybedecek biri gibi yaşıyordum.', 'ceren_soru'],
      [N, 'Kayığı cebine koyuyorsun. Deniz başını sallıyor. “Madde bir” diyor. “Tabii.” Sesinde bir şey kırılıyor ama gülümsüyor.', 'kural'],
      [N, 'Köşkten Nermin Teyze’nin sesi yükseliyor: “Kına yakılıyor! Neredesiniz?”'],
      [N, 'Bahçeye dönerken projektörün yanında Ceren seni bekliyor. Laptopu kapalı, kolları kavuşturulmuş.']],
      next: 'k7' },

    k7: { set: 'bahce', mood: Y, on: ['ceren'], soru: 'Ceren’e doğruyu söyleyecek misin?', tepki: [{ satir: 2, secenekler: [{ t: 'Ne fark eder?', y: 0, cevap: 'Benim için eder. Bir tek benim için.' }, { t: '(gözünü kaçırma)', y: 0 }] }], lines: [
      ['ceren', 'Toprak’ın fotoğraflarına baktım. Bir tanesinde bir peçete var. Deniz’in yazısı. Başında kocaman harflerle “Sözleşme.”'],
      ['ceren', 'Ben Deniz’i iki yıl tanıdım. Bir peçeteyi bir gün bile saklayamaz. O peçete bir aydır cebinde.'],
      ['ceren', 'Sahte, değil mi? Bu ilişki.'],
      [N, 'Sesi alçak; kimse duymasın diye değil, kendisi duymasın diye konuşuyor gibi.'],
      [N, 'Ceren organizatör lafını da unutmamış: “Nişanda organizasyondandın. Şimdi sevgili. Yarın ne olacaksın?”', 'k1_yalan_evet'],
      [N, 'Arkada gösterinin klasörü hâlâ projektöre bağlı. Ceren’in eli laptopun kapağında.']],
      ipucu: 'Ceren’e ne söylersen, perdede ne olacağını o seçecek.',
      choices: [
        { t: '“Evet, sahte. Ama artık neyin sahte olduğunu bilmiyorum.”', to: 'k7b', set: 'k2_ceren_gercek', adim: 'm2_kina.ceren', guven: { durust: +1 },
          buyuk: 'Ceren’e doğruyu söyledin: ilişki sahte başladı.' },
        { t: '“O peçete bir şakaydı. Biz gerçekten birlikteyiz.”', to: 'k7b', set: 'k2_ceren_inkar', guven: { durust: -1 },
          buyuk: 'Ceren’e yalan söyledin: “Biz gerçekten birlikteyiz.”' },
        { t: '“Sen onu hâlâ seviyor musun?”', to: 'k7b', set: 'k2_ceren_soru', adim: 'm2_kina.ceren',
          buyuk: 'Ceren’e Deniz’i hâlâ sevip sevmediğini sordun.' }] },

    k7b: { set: 'bahce', mood: Y, on: ['ceren'], lines: [
      [N, 'Ceren uzun süre sana bakıp gözlerini indiriyor. “Bilmemek en kötüsü” diyor. “Ben de bilmiyordum.” Laptopu açıp klasördeki bir dosyanın üstüne geliyor.', 'k2_ceren_gercek'],
      ['ceren', 'O kareyi çıkaracağım. Herkesin önünde bu olmaz.', 'k2_ceren_gercek'],
      [N, 'Ceren kısa, kuru bir kahkaha atıyor. “Şaka” diyor. “Tamam. Herkes gülsün o zaman.” Laptopu açıyor ve hiçbir şeye dokunmadan kapatıyor.', 'k2_ceren_inkar'],
      [N, 'Ceren’in gözleri doluyor. “Seviyordum. Şimdi sadece kaybetmek istemiyorum. Bu sevmek değil, değil mi?” Laptopa dönüyor ama bir şey yapmıyor.', 'k2_ceren_soru'],
      [N, 'Davul başlıyor. Kadınlar ellerinde mumlarla gelinin çevresinde dönmeye başlıyor ve Ceren kalabalığın içinde kayboluyor. Bir mum yere düşüyor, biri hemen ayağıyla söndürüyor.']],
      next: 'k7c' },

    k7c: { set: 'bahce', mood: Y, on: ['ezgi', 'bora', 'nermin'], soru: 'Ezgi’nin duvağını kim tutacak?', lines: [
      [N, 'Ezgi çimenin ortasındaki sandalyeye oturuyor. Başına kırmızı, pullu bir duvak örtülecek; geleneğe göre duvağı gelinin en yakını tutar.'],
      [N, 'Nedime Ceren. Ama Ezgi duvağın bir ucunu kaldırıp kalabalığın içinde seni arıyor.'],
      ['ezgi', 'Sen tut. Çocukken bisikletimi de sen tutardın, ben düşerdim, sen gülerdin.'],
      [N, 'Ceren iki adım ötede, elleri boş. Bütün akşamı bu ana göre ayarlamış; saçını bile duvağın rengine göre toplamış.'],
      [N, 'Bora gelinin arkasında, kınalı serçe parmağını havada tutuyor. Kimse ona bakmıyor; o da bundan memnun.'],
      [N, 'Bora sana bakıp başını hafifçe eğiyor. Zarf artık ceketinin iç cebinde, cebin düğmesi ilikli.', 'g2_zarf_bora'],
      [N, 'Deniz, Bora’nın yanında duruyor, eli kardeşinin omzunda. Zarfı Deniz’e vermiştin; iki kardeş de bir şey demiyor.', 'g2_zarf_deniz'],
      [N, 'Zarf hâlâ senin cebinde. Kâğıdın kenarındaki iki kelime aklından çıkmıyor: “İnsan Kaynakları.”', 'g2_zarf_bak']],
      ipucu: 'Bir duvağın ucu küçük bir şey gibi görünür. Ceren için değil.',
      choices: [
        { t: 'Duvağın ucunu tut. Kuzenin istedi.', to: 'k7d', set: 'duvak_sen', guven: { nermin: +1 } },
        { t: 'Duvağı Ceren’e uzat: “Bu senin yerin.”', to: 'k7d', set: 'duvak_ceren', guven: { durust: +1 } }] },

    k7d: { set: 'bahce', mood: Y, on: ['ezgi', 'ceren'], lines: [
      [N, 'Duvağı Ezgi’nin başının üstünde tutuyorsun. Türkü yükselince Ezgi’nin omuzları sarsılıyor ama ağlamıyor; gülüyor. Ceren bir adım geri çekiliyor.', 'duvak_sen'],
      [N, 'Duvağı Ceren’e uzatıyorsun. Ceren bir an sana bakıyor, sonra duvağın ucunu alıyor. “Teşekkür ederim” diyor, çok alçak sesle.', 'duvak_ceren'],
      [N, 'Kadınlar mumlarla dönmeye devam ediyor. Nermin Teyze mendilini gözüne bastırıyor, sonra mendili katlayıp yeniden bastırıyor.']],
      next: 'k8' },

    k8: { set: 'bahce', mood: Y, on: ['nermin', 'deniz', 'toprak', 'ezgi'], soru: 'Avucunu kime uzatacaksın?', tepki: [{ satir: 3, secenekler: [{ t: 'Teyze, gerek yok...', y: -1, cevap: 'Gerek var! Bu gece her şeyin gereği var!' }, { t: '(avucuna bak)', y: 0 }] }], lines: [
      [N, 'Türkü yükseliyor. Ezgi’nin avucuna kına, üstüne bir altın, sonra kırmızı bir eldiven konuyor. Ezgi ağlamıyor, gülüyor; annesi ağlıyor.'],
      [N, 'Sonra Nermin Teyze tepsiyle sana dönüyor. Tepside senin ve Deniz’in adı altın simle parlıyor.'],
      ['nermin', 'Bu tepsi annemden kaldı. Ben bu tepsiyle kına yaktım, Ezgi’ye de bu tepsiyle yaktık. Kırk yılda bir kere bile yere düşmedi.'],
      ['nermin', 'Şimdi sıra çiftimizde. Avucunu uzat yavrum. Kınayı kim yakacak, sen seç.'],
      [N, 'Sağında Deniz, elleri cebinde, gözü tepsideki adında. Solunda Toprak, makinesini indirmiş, bekliyor.'],
      [N, 'Bütün bahçe susmuş. Bir mum sönüyor, biri hemen yeniden yakıyor.'],
      [N, 'Masa 7’de mimar telefonunu bırakıyor. Dişçi bile bıçağını masaya koymuş.'],
      [N, 'Mama sandalyesindeki bebek senin verdiğin kuğuyu ağzına sokmuş; bahçede ilk susan o olmuş.', 'g2_kugu_bebek'],
      [N, 'Omzunda bebeğin bıraktığı küçük bir kına lekesi var. Bebek dayı oğlunun kucağında uyuyakalmış.', 'g2_kugu_kucak'],
      [N, 'Cebinde kuğu, avucunda bulduğun emzik. Dayı oğlu uzaktan yüz lirayı sallıyor.', 'g2_kugu_emzik']],
      ipucu: 'Kınanın izi bir haftada geçer. Bu gece kime el uzattığını ise kimse unutmaz.',
      choices: [
        { t: 'Elini Deniz’e uzat', to: 'k9', set: 'k2_kina_deniz', guven: { deniz: +1 },
          buyuk: 'Kına gecesi avucunu Deniz’e uzattın.' },
        { t: 'Elini Toprak’a uzat', to: 'k9', set: 'k2_kina_toprak', guven: { toprak: +1 },
          buyuk: 'Kına gecesi avucunu Toprak’a uzattın. Bahçe buna şaşırdı.' },
        { t: 'Tepsiyi teyzenin elinden al, kınayı kendi avucuna kendin sür', to: 'k9', set: 'k2_kina_kendin', guven: { nermin: -1 },
          buyuk: 'Kına gecesi kınanı kendin yaktın. Kimseye el uzatmadın.' }] },

    k9: { set: 'bahce', mood: Y, on: ['deniz', 'nermin', 'ceren', 'toprak', 'ezgi'], lines: [
      [N, 'Deniz kınayı avucuna yavaş parmaklarla sürüyor. Ortasına küçük bir daire çizip içine bir nokta koyuyor; haritadaki “buradasınız” işareti.', 'k2_kina_deniz'],
      [N, 'Toprak kınayı avucuna tek hamlede, ortasından düz bir çizgi çekerek sürüyor. “Her fotoğrafın bir ufku olur” diyor. Deniz arkada kollarını kavuşturuyor.', 'k2_kina_toprak'],
      [N, 'Tepsiyi alıp kınayı kendi avucuna sürüyorsun. Teyzen bir an donuyor, sonra ilk o alkışlıyor; biraz geç, biraz kırgın.', 'k2_kina_kendin'],
      [N, 'Tam o sırada projektörün ışığı yanıyor ve perdede gösteri başlıyor: nişandan kareler, Ezgi’nin sürmesi, martı.'],
      [N, 'Ceren laptopa koşuyor. Parmakları tuşlarda, ama gösteri durmuyor; dosya çoktan sıraya girmiş.', '!k2_ceren_inkar'],
      [N, 'Ceren laptopun başında, kolları kavuşturulmuş. Hiçbir şeye dokunmuyor.', 'k2_ceren_inkar']],
      next: 'k9b' },

    k9b: { set: 'bahce', mood: Y, son: true, on: ['deniz', 'nermin', 'ceren', 'toprak', 'ezgi'], tepki: [{ satir: 1, secenekler: [{ t: 'Teyze, açıklayabilirim.', y: 0, cevap: 'Açıklama! Bir ay açıkladınız zaten!' }, { t: '(başını eğ)', y: 0 }] }], lines: [
      [N, 'Ve perdede, iki metre boyunda, bir peçete beliriyor. En üstte büyük harflerle: “SÖZLEŞME.”'],
      ['nermin', 'Sahte mi? Bir ay boyunca... sahte mi?'],
      [N, 'Altında senin el yazınla ilk madde: “Kimse kimseye âşık olmayacak.” Herkes okuyor; mimar bile.', 'k1_madde_ask'],
      [N, 'Altında senin el yazınla ilk madde: “El ele tutuşmak serbest. Fazlası ekstra ücretli.” Masa 7’den biri gülüyor, hemen susuyor.', 'k1_madde_el'],
      [N, 'Altında Deniz’in yazısıyla: “Taslak. Madde 3: Düğünden sonraki ilk pazartesi ayrılık.” Senin imzan yok; yine de herkes sana bakıyor.', 'k1_madde_ret'],
      [N, 'Akordeoncu bir notada kalıyor. Nermin Teyze’nin elinden gümüş tepsi kayıyor ve çimene düşüyor; altın simli iki ad kınaya bulanıyor.'],
      ['ezgi', 'Anne. Anne, bir dakika. Ben açıklarım.'],
      [N, 'Teyzen kızını duymuyor. Tepsiyi yerden almadan dönüp köşke yürüyor; topuzundan bir toka düşüyor, eğilip almıyor.'],
      [N, 'Toprak makinesini indirmiş, yüzü bembeyaz. Saadet Hanım masasında bir peçeteyi katlayıp açıyor, katlayıp açıyor.'],
      [N, 'Masa 7’de bebek Saadet Hanım’ın kuğusunu hâlâ bırakmıyor. Saadet Hanım ona bakıyor, sonra sana.', 'g2_kugu_bebek'],
      [N, 'Deniz perdeye değil, sana bakıyor. Perdenin köşesinde, peçetenin en altında, bir başparmağın kapattığı dördüncü bir satır var.']],
      gelecek: 'Gelecek bölüm: Madde Dört. Düğün sabahı Nermin Teyze seninle konuşmuyor, Deniz kınadan beri peçete yollamıyor ve o dördüncü madde hâlâ okunmadı.' }
  }
};
