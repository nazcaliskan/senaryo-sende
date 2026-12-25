import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 7: "Vişneli Tütün"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/AIDAT_KANON.md
// Mekânlar: resmi_daire (Moda Karakolu, nezarethane), sokak (Moda, tütüncü), kafe (pastane), apartman (lobi, merdiven), ev (7 numara).
// KARAKTERLER: nalan, remzi, gulseren, hulusi, kaya, burak, ezgi, lal.
// Okunan önceki bayraklar: remzi_savun / remzi_sus, g4_makbuz, k4_kamera_nalan / k4_kamera_sakla / k4_kamera_kes, k4_burak_savun / k4_burak_teslim,
//   k5_teklif_kabul / k5_teklif_kayit, k6_oy_ferruh / k6_oy_lal / k6_oy_sen, k6_mektup_bekle, burak_ferruh.
// Büyük kararlar: k7_remzi_kefil / k7_tutun_git (g1), k7_selim_yuz / k7_selim_kayit / k7_selim_nalan (g2).
// Küçük bayraklar: once_kamera / once_fatura / once_anahtar, tutun_sor / tutun_satin / tutun_gulseren, burak_tanik / burak_rahat,
//   g7_gece_lal / g7_gece_kaya / g7_gece_yalniz, g7_savci_ikna / g7_savci_bos, g7_nalan_*.
// Delil: pipo (yalnızca k7_tutun_git yolunda).

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  gorevler: [
    { id: 'a7_tutun', ad: 'Vişneli tütün', alt: 'Remzi Efendi nezarette. Moda’da bir tütüncü bir şey hatırlıyor. İkisine birden yetişemezsin.',
      adimlar: [{ id: 'komiser', ad: 'Komisere elindekini göster' }, { id: 'secim', ad: 'Remzi Efendi’yi ya da tütüncüyü seç' }, { id: 'burak', ad: 'Burak’a tanıklık için sor' }], gerek: 2,
      odul: { guven: { nalan: +1 }, not: 'Komiser Nalan sana daha çok güveniyor · sezon ipucu: yarın akşam merdivende bir baston yürüyecek.' } }],
  onceki: [
    ['Ferruh Bey’i yönetici seçtin.', 'k6_oy_ferruh'],
    ['Lal’i yönetici seçtirdin. Dedesinin zili artık onda.', 'k6_oy_lal'],
    ['Bir haftalık kiracıyken yönetici seçildin.', 'k6_oy_sen'],
    ['Necdet Bey’in mektubu lobide okundu: faturaları kesen şirket denetim başkanının damadının.', '!k6_mektup_bekle'],
    ['Necdet Bey’in mektubunu okutmadın. Lal’in cebinde bekliyor.', 'k6_mektup_bekle'],
    ['Toplantının kaydında Ferruh Bey’in bastonu salı gecesindeki sesle aynı: on bir milisaniye.']],
  nodes: {
    g7soguk: { set: 'mahzen', soguk: true, lines: [
      [N, 'Sığınaktaki dolabın altında, tozun içinde küçük, kahverengi bir şey duruyor. Bir pipo ağızlığı; ucu kırılmış, üstünde diş izleri var.'],
      [N, 'Olay yeri teknisyeni onu cımbızla kaldırıp poşete koyuyor. Poşetin içinden hafif bir vişne kokusu yükseliyor.'],
      [N, 'İlk aramada gözden kaçmış. İkinci aramada bulunmuş. Bu apartmanda bir tek kişi vişneli tütün içiyor.']],
      next: 'g0' },

    g0: { set: 'resmi_daire', bolum: 'Bölüm 7 · Vişneli Tütün', on: ['nalan'], lines: [
      [N, 'Pazartesi sabahı Moda Karakolu. Komiser Nalan’ın odasındaki sardunya hâlâ kurumuş, sakız paketi yarılanmış.'],
      ['nalan', 'Kötü haber önce. Dün gece amirime isimsiz bir ihbar gelmiş: “Kapıcı o gece bodrumdaydı, parayı o aldı.” Remzi Efendi’yi sabah altıda aldılar. Aşağıda.'],
      ['nalan', 'İyi haber: sığınakta bir pipo ağızlığı bulundu. Kırık, diş izli, vişne kokulu. Moda’da vişneli tütünü tek bir yer satar.'],
      [N, 'Remzi Efendi’nin zarfını sayarken sustuğunu hatırlıyorsun. O gün bir şey söyleseydin bu ihbar bu kadar ağır gelmezdi.', 'remzi_sus'],
      [N, 'Remzi Efendi’yi o gün savunmuştun. Komiser bunu amirine de anlatmış ama ihbar daha yüksek sesle konuşmuş.', 'remzi_savun'],
      ['nalan', 'Amirim yarın akşam dosyayı kapatacak, ya kaza ya kapıcı. Bana bugün elindeki en sağlam şeyi göster.']],
      ipucu: 'Komiserin amirine ne götüreceğini sen seçiyorsun. Bir hikâye değil, bir delil.',
      choices: [
        { t: 'Kapı zili kaydı: “Salı gecesinin tık sesi ile Ferruh Bey’in bastonu aynı.”', to: 'g0b', set: 'once_kamera', if: 'delil_kamera', adim: 'a7_tutun.komiser', guven: { nalan: +1 } },
        { t: 'Faturalar ve damat: “Dört yüz bin lira Selim Aksoy’un şirketine gitti.”', to: 'g0b', set: 'once_fatura', if: 'delil_fatura', adim: 'a7_tutun.komiser', guven: { nalan: +1 } },
        { t: 'Zimmet defteri: “İkinci anahtar altı yıldır onda.”', to: 'g0b', set: 'once_anahtar', adim: 'a7_tutun.komiser' }] },

    g0b: { set: 'resmi_daire', on: ['nalan'], lines: [
      [N, 'Bilgisayarında iki dalga formunu yan yana açıyorsun. Komiser kulaklığı takıp beş kez dinliyor. “On bir milisaniye” diyor sonunda. “Bunu bir laboratuvara anlatmam lazım.”', 'once_kamera'],
      [N, 'Komiser dekontları ve ticaret sicilini yan yana koyuyor. “Dolandırıcılık bu, cinayet değil” diyor. “Ama dolandırıcılık bir sebep.”', 'once_fatura'],
      [N, 'Komiser zimmet defterinin fotoğrafına bakıyor. “Anahtar onda. Ama bir anahtarın birinde olması, o kapıyı açtığı anlamına gelmez” diyor.', 'once_anahtar'],
      [N, 'Komiser sana bir an bakıp çekmecesini açıyor. “O anahtar şimdi sende, biliyorum” diyor. “Bunu bir avukat da bilecek. Dikkat et.”', 'k5_teklif_kabul'],
      [N, 'Kayıt cihazındaki Ferruh Bey’in sesini dinletiyorsun. Komiser başını sallıyor: “Mahkemede geçmez ama kafamda geçti.”', 'k5_teklif_kayit'],
      ['nalan', 'Tamam. Yarın akşam merdivende bir keşif istiyorum. Savcılıktan izin, Ferruh Bey’in bastonu, senin kulağın. Ama önce bugünü kurtarmamız lazım.'],
      [N, 'Pencerenin pervazında bir sakız paketi daha var, hiç açılmamış; belli ki o da yedek.'],
      [N, 'Komiser kurumuş sardunyanın toprağına bardağındaki suyu döküyor, düşünmeden.'],
      [N, 'Telefonu çalıyor. Amiri. Komiser kalkıp pencereye gidiyor; konuşma kısa ve yüksek sesli. “Evet amirim. Yarın akşam. Evet.”']],
      next: 'g0l' },

    g0l: { set: 'resmi_daire', on: ['lal'], lines: [
      [N, 'Karakolun koridorunda Lal bekliyor; elinde bir poşet simit ve üç ayran. Seni görünce poşeti uzatıyor.'],
      ['lal', 'Remzi Efendi’yi almışlar, Hatice Hanım bana ağlayarak anlattı. Dedem olsa şimdiye bu karakolun kapısında otururdu.'],
      ['lal', 'İhbarı kimin yaptığını biliyorum aslında. Biliyoruz. Bir tek ispatlayamıyoruz.'],
      [N, 'Lal simitlerden birini ikiye bölüp yarısını sana veriyor. Dedesinin yaptığı gibi.'],
      [N, 'Merdivenin aşağısından bir kapı sesi geliyor; nezarethanenin demir kapısı.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'İspatlayacağız.', y: 1, cevap: 'Biliyorum. O yüzden buradayım.' }, { t: '(simidi al)', y: 0 }, { t: 'Kimden şüpheleniyorsun?', y: 0, cevap: 'Aynı kişiden. Sen de.' }] }],
      next: 'g0c' },

    g0c: { set: 'resmi_daire', on: ['remzi'], lines: [
      [N, 'Karakolun alt katında nezarethane var: demir parmaklıklar, bir bank, gri bir battaniye. Remzi Efendi bankın ucunda, kasketi dizlerinin üstünde oturuyor.'],
      ['remzi', 'Geldin mi? Hatice’ye söyleme burada olduğumu. Kırk yıl kimsenin bir kuruşuna dokunmadım. Bunu Necdet Bey bilirdi.'],
      ['remzi', 'Savcı bey on birde gelecekmiş. Biri benim için konuşursa belki akşam çıkarmışım. Kimse konuşmazsa beni adliyeye sevk ederler.'],
      [N, 'Telefonun titriyor. Gülseren Hanım: “Tütüncü Hayri bugün on ikide kapatır, mal almaya gidecek. Ben kapıdayım. Gel.”']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Biliyorum Remzi Efendi.', y: 1, cevap: 'Sen bilirsen yeter.' }, { t: '(parmaklığa dokun)', y: 0 }, { t: 'Hatice Hanım biliyor.', y: 0, cevap: 'Biliyordur. Kadın her şeyi bilir.' }] }],
      next: 'g1' },

    g1: { set: 'resmi_daire', on: ['remzi', 'nalan'], lines: [
      [N, 'Saat on buçuk. Savcı yardımcısı on birde gelecek; tütüncü on ikide kapanacak. Tütüncüye yürüyerek yirmi dakika.'],
      [N, 'Komiser merdivenin başında duruyor. “Ben ikisine birden gidemem” diyor. “Biri ifade için burada kalmalı. Biri de tütüncüye.”'],
      [N, 'Remzi Efendi parmaklıkların arkasından sana bakıyor. Gülseren Hanım tütüncünün kapısında bekliyor.'],
      [N, 'Burada kalırsan Remzi Efendi bu akşam evine dönebilir. Gidersen elinde bir pipo hikâyesi olur, ama Remzi Efendi geceyi burada geçirir.']],
      ipucu: 'Bir insanı bu gece evine göndermekle bir hâkimin pipo hikâyesini öğrenmek arasında seçeceksin. İkisi de bir gün geri döner.',
      choices: [
        { t: 'Kal. Savcıya Remzi Efendi’yi anlat, makbuzları göster.', to: 'g1a', set: 'k7_remzi_kefil', adim: 'a7_tutun.secim', guven: { remzi: +2 },
          buyuk: 'Remzi Efendi için savcının karşısına oturdun.' },
        { t: 'Git. Gülseren Hanım’la tütüncüye yetiş.', to: 'g1t', set: 'k7_tutun_git', adim: 'a7_tutun.secim', guven: { remzi: -1, gulseren: +1 },
          buyuk: 'Remzi Efendi’yi nezarette bırakıp tütüncüye koştun.' }] },

    g1a: { set: 'resmi_daire', on: ['nalan'], lines: [
      [N, 'Savcı yardımcısı otuzlarında, yorgun gözlü bir adam. Dosyayı açıp “Kapıcı, para, anahtar” diye özetliyor. Komiser yanında, sakızını çiğnemiyor.'],
      [N, 'Ona Remzi Efendi’nin neden korktuğunu anlatıyorsun: ölen yönetici, kime geçeceği belli olmayan bir hesap, kırk yıllık bir dürüstlük.'],
      [N, 'Savcı yardımcısı “Bunu ispatlayacak bir şeyiniz var mı?” diye soruyor ve ellerini masaya koyuyor.']],
      next: 'g7kanit' },

    g7kanit: { set: 'resmi_daire', on: ['nalan'], lines: [
      [N, 'Telefonunda ve cebinde ne varsa savcı yardımcısının önüne koyuyorsun.']],
      ipucu: 'Bir kapıcıyı temize çıkaran şey onun kendi el yazısı değil, yöneticinin imzasıdır.',
      oyun: { tur: 'kanit', kim: 'nalan', soru: 'Savcı yardımcısına ne gösteriyorsun?', esyalar: [
        { id: 'makbuz', ad: 'Makbuz fotoğrafı', t: 'Necdet Bey’in imzası: “Ekim aidatları tamam, Remzi’de emanet. N.”', if: 'g4_makbuz', sonuc: 'dogru', tepki: 'Savcı yardımcısı fotoğrafı büyütüyor. “Yönetici parayı ona emanet etmiş” diyor. “Tarih de toplantı günü.” Dosyaya bir not düşüyor.' },
        { id: 'defter', ad: 'Yeşil defter', t: 'Her ayın aidatı, kuruşu kuruşuna, Remzi’den alındı yazısıyla.', sonuc: 'dogru', tepki: 'Savcı yardımcısı sayfaları karşılaştırıyor. Zarftaki para defterdekiyle kuruşu kuruşuna aynı. “Hırsız bu kadar düzenli olmaz” diyor.' },
        { id: 'kasket', ad: 'Remzi’nin kasketi', t: 'Bankın üstünden aldın.', sonuc: 'komik', tepki: 'Savcı yardımcısı kaskete bakıyor. “Bu bir delil mi?” diye soruyor. Komiser “Bir karakter tanığı” diyor, yüzü hiç gülmeden.' }] },
      choices: [
        { t: 'Savcı yardımcısını ikna ettin.', to: 'g1a2', sonuc: 'dogru', set: 'g7_savci_ikna', guven: { nalan: +1 } },
        { t: 'Savcı yardımcısı kaskete güldü.', to: 'g1a2', sonuc: 'komik', set: 'g7_savci_kasket' },
        { t: 'Savcı yardımcısı dosyayı kapattı.', to: 'g1a2', set: 'g7_savci_bos' }] },

    g1a2: { set: 'resmi_daire', on: ['remzi'], lines: [
      [N, 'Akşam beşte Remzi Efendi’yi bırakıyorlar. Karakolun kapısında Hatice Hanım bekliyor; kocasını görünce bir şey söylemiyor, kasketini başına geri koyuyor.'],
      ['remzi', 'Kimse benim için konuşmazdı. Sen konuştun. Bunu ölene kadar unutmam.'],
      [N, 'Telefonda Gülseren Hanım’dan bir mesaj: “Tütüncü kapattı. Hayri bana bir şey söylemedi, seni istedi. Yarına.”'],
      [N, 'Dosya yarın akşam kapanacak. Ama Remzi Efendi evine gidiyor ve elinde Hatice Hanım’ın getirdiği bir poşet var: senin için kıymalı börek.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Sen de konuşurdun.', y: 1, cevap: 'Konuşurum. Bundan sonra hep konuşurum.' }, { t: '(börekleri al)', y: 0 }, { t: 'İşim buydu.', y: 0, cevap: 'Değildi. Ama yaptın.' }] }],
      next: 'g1a3' },

    g1t: { set: 'sokak', on: ['gulseren'], lines: [
      [N, 'Moda Caddesi’ndeki tütüncü dükkânı. Camın arkasında pipolar, puro kutuları ve el yazısıyla etiketlenmiş tütün kavanozları var. Kapıda Gülseren Hanım, bastonuna dayanmış.'],
      [N, 'Tütüncü Hayri Bey yetmişlerinde, beyaz bıyıklı bir adam. Gülseren Hanım’ı görünce “Gülseren Abla” diyor; kırk yıllık müşteri.'],
      ['gulseren', 'Hayri, sana bir şey soracağız. Ama önce bu çocuğa bir pipo göster, merak ediyor.'],
      [N, 'Saat on biri kırk geçiyor. Hayri Bey kepengi yarıya indirmiş, gitmeye hazırlanıyor.']],
      ipucu: 'Bir esnaf müşterisini korur. Ama bir müşteri olursan, sana da anlatır.',
      choices: [
        { t: 'Doğrudan sor: “Ferruh Bey bu hafta pipo aldı mı?”', to: 'g1t2', set: 'tutun_sor', delil: 'pipo', guven: { nalan: +1 } },
        { t: 'Müşteri ol: “Vişneli tütün için bir pipo istiyorum. Ferruh Bey’in aldığından.”', to: 'g1t2', set: 'tutun_satin', delil: 'pipo', guven: { kaya: +1 } },
        { t: 'Sözü Gülseren Hanım’a bırak.', to: 'g1t2', set: 'tutun_gulseren', delil: 'pipo', guven: { gulseren: +1 } }] },

    g1t2: { set: 'sokak', on: ['gulseren'], lines: [
      [N, 'Hayri Bey bir an düşünüp Gülseren Hanım’a bakıyor. Gülseren Hanım başını sallıyor.', 'tutun_sor'],
      [N, 'Hayri Bey vitrinden ceviz kökünden bir pipo indiriyor. “Bu Ferruh Bey’in aldığının ikizi” diyor. “Çarşamba sabahı aldı.”', 'tutun_satin'],
      [N, 'Gülseren Hanım tezgâha yaslanıp “Hayri, Ferruh pipo kırdı mı bu hafta?” diye soruyor. Hayri Bey gülümsüyor: “Abla, sen her şeyi bilirsin.”', 'tutun_gulseren'],
      [N, 'Hayri Bey defterini açıyor. “Çarşamba, sabah dokuz. Ferruh Bey. Yeni pipo, ceviz kökü. Eskisi kırılmış, ağızlığından. Bir de yeni ağızlık istedi, yedek.”'],
      [N, 'Çarşamba sabah dokuz. Necdet Bey’in cesedi saat yedi onda bulunmuştu. Ferruh Bey takım elbiseyle merdivendeydi; iki saat sonra pipo almaya gitmiş.'],
      [N, 'Gülseren Hanım dükkândan çıkınca bastonunu kaldırıp bir pastaneyi gösteriyor. “Bir şerbetli tatlı yiyelim” diyor. “Kafam karıştı, şeker lazım.”']],
      next: 'g1t3' },

    g1t3: { set: 'kafe', on: ['gulseren'], lines: [
      [N, 'Kırk yıllık bir pastane; vitrinde şöbiyet, sütlaç, kazandibi. Gülseren Hanım iki porsiyon kazandibi ısmarlayıp birini kendine, birini sana itiyor.'],
      ['gulseren', 'Halit öldüğünde Ferruh cenazeye gelmedi. “İşim var” dedi. Necdet geldi, tabutu taşıdı. Ben o gün ikisinin kim olduğunu anladım.'],
      ['gulseren', 'Sen şimdi Remzi’yi orada bıraktın, biliyorum. Ben de olsam bırakırdım. Ama Remzi bunu bilmez. Akşam ona bir tabak bir şey götür.'],
      [N, 'Kazandibinin yanığı tabağa yapışmış. Gülseren Hanım onu kaşıkla kazırken gözleri dolu.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Götürürüm.', y: 1, cevap: 'Aferin. Kıymalı götür, sever.' }, { t: '(kazandibini ye)', y: 0 }, { t: 'Belki yanlış yaptım.', y: -1, cevap: 'Yanlışsa düzeltirsin. Ölmeden.' }] }],
      next: 'g1t4' },

    g2: { set: 'apartman', on: ['hulusi', 'kaya'], lines: [
      [N, 'Apartmana döndüğünde lobide bir kalabalık var. Ortada otuzlarında, takım elbiseli, saçı jöleli bir adam: düğün fotoğrafındaki damat, Selim Aksoy. Yanında Hulusi, elinde bir dosya.'],
      ['hulusi', 'Komşu! Tanıştırayım, Selim Bey, Ferruh Bey’in damadı. On bir numarayı satılığa çıkarıyoruz. Ferruh Bey Bodrum’a yerleşiyor, emekliliğin tadını çıkaracakmış.'],
      [N, 'Selim elini uzatıyor. Avucu nemli, gülümsemesi hazır. Kaya merdivenin başında telefonuyla duruyor; ekranı kayıtta.'],
      ['hulusi', 'Daire hızlı gider, Moda’da güneyli cephe. Ben komisyondan da indirim yaparım, aile dostuyuz.'],
      [N, 'Ferruh Bey, polis bir sonuca varmadan şehirden ayrılmaya hazırlanıyor. Selim’in eli hâlâ havada.']],
      ipucu: 'Selim’e bugün nasıl davrandığın, onun yarın neyi yakmaya ya da saklamaya koşacağını belirler.',
      choices: [
        { t: 'Eli sıkma. “Selim Bey, Yükselen Asansör’ün teknisyenleri nerede?”', to: 'g2b', set: 'k7_selim_yuz', guven: { lal: +1, nalan: -1 },
          buyuk: 'Selim Aksoy’a herkesin önünde Yükselen Asansör’ü sordun.' },
        { t: 'Eli sık, gülümse. Kaya’ya göz kırp: kaydetsin.', to: 'g2b', set: 'k7_selim_kayit', guven: { kaya: +1 },
          buyuk: 'Selim’le gülümseyerek tokalaştın, Kaya her şeyi kaydetti.' },
        { t: 'Eli sık, bir şey söyleme. Hemen komisere yaz: “Selim burada. Satış var.”', to: 'g2b', set: 'k7_selim_nalan', guven: { nalan: +2 },
          buyuk: 'Selim’in geldiğini sessizce komisere bildirdin.' }] },

    g2b: { set: 'apartman', on: ['hulusi', 'kaya'], lines: [
      [N, 'Selim’in eli havada kalıyor. Gülümsemesi donuyor. “Teknisyen mi?” diyor. “Biz taşeronla çalışıyoruz.” Ses tonu bir anda değişiyor, bir buçuk ton.', 'k7_selim_yuz'],
      [N, 'Selim bir saniye sonra Hulusi’ye “Ben çıkayım” diyor ve dosyayı almadan sokağa koşuyor. Hulusi arkasından “Komisyon!” diye bağırıyor.', 'k7_selim_yuz'],
      [N, 'Selim’in elini sıkıyorsun. Selim seni boş bir komşu sanıp Bodrum’dan, deniz manzarasından, kayınpederinin “yorulmuş kalbinden” bahsediyor. Kaya her kelimesini kaydediyor.', 'k7_selim_kayit'],
      [N, 'Selim’in elini sıkıyorsun. Cebinde telefonun bir kez titriyor. Komiser: “aldım ekip apartmanın önünde kalsın diyorum”.', 'k7_selim_nalan'],
      [N, 'Hulusi’nin dosyasının üstündeki etikette “11 · acil satış” yazıyor; “acil” iki kere çizilmiş.'],
      [N, 'Selim gittikten sonra Hulusi dosyasını açıp kapatıyor. “On iki numarayı da satarız belki” diye mırıldanıyor. Kimse ona bakmıyor.']],
      next: 'g2s' },

    g2c: { set: 'apartman', on: ['burak', 'ezgi'], lines: [
      [N, 'Dokuz numaranın önündeki basamakta Burak’la Ezgi yan yana oturuyor. Burak’ın elinde bir priz, söküp söküp takıyor.'],
      ['ezgi', 'Komiser yarın akşam merdivende bir keşif yapacakmış. Bastonla. Ses için. Burak’ı tanık olarak çağırabilirler.'],
      ['burak', 'O sesi bir daha duymak istemiyorum. Ama Necdet Bey’in “bilirim” dediğini de unutmuyorum.', 'k4_burak_savun'],
      ['burak', 'Beni karakola sen gönderdin. Şimdi tanık mı olayım? Ezgi “belki” diyor. Ben bilmiyorum.', 'k4_burak_teslim'],
      ['burak', 'O gece bir şey diyebilirdin. Ben de diyebilirdim. Şimdi ikimiz de bir şey diyelim mi?', 'k4_burak_sus'],
      [N, 'Ezgi sana bakıyor. Kararı Burak’a bırakmış gibi, ama bırakmamış.']],
      ipucu: 'Burak’ın kulağı o gecenin en önemli tanığı. Onu yarın merdivende istemek ona çok şey yaşatabilir.',
      choices: [
        { t: '“Gel Burak. Yarın akşam merdivende ol. O sesi sen tanırsın.”', to: 'g2d', set: 'burak_tanik', adim: 'a7_tutun.burak', if: '!k4_burak_teslim', guven: { nalan: +1 } },
        { t: '“Gelmek zorunda değilsin. Ama gelirsen yanında olurum.”', to: 'g2d', set: 'burak_tanik', adim: 'a7_tutun.burak', if: 'k4_burak_teslim', guven: { nalan: +1 } },
        { t: '“Sen yeterince yaşadın. Ezgi’yle kal. Ben hallederim.”', to: 'g2d', set: 'burak_rahat' }] },

    g2d: { set: 'apartman', on: ['burak', 'ezgi'], lines: [
      [N, 'Burak prizi bırakıyor. “Tamam” diyor. “Gelirim.” Ezgi elini sıkıyor ve “Ben de gelirim, bir avukat olmasa da avukat gibi” diyor.', 'burak_tanik'],
      [N, 'Burak rahatlayıp sırtını duvara yaslıyor. Ezgi bir an sana bakıyor, sonra başını sallıyor. “Sağ ol” diyor. “Bunu söyleyen ilk kişisin.”', 'burak_rahat'],
      [N, 'Ezgi’nin önündeki dosyanın kenarı bir haftada yıpranmış; köşeleri yumuşamış.'],
      [N, 'Merdivenden inerken sokak kapısının önünde Kaya’yı görüyorsun. Elinde telefon, yüzü telefonun ışığında beyaz.']],
      next: 'g2k' },

    g2k: { set: 'sokak', on: ['kaya'], lines: [
      [N, 'Sokak lambasının altında Kaya sigarasını yakmadan elinde döndürüyor. Seni görünce telefonu cebine koyuyor.'],
      ['kaya', 'Teyzem aradı az önce. Almanya’dan.'],
      ['kaya', 'Komiserden bir yazı gitmiş, kayıtta parti de varmış, on beş kişi. Teyzem daireyi istiyor. Ay sonuna kadar çıkıyorum.', 'k4_kamera_nalan'],
      ['kaya', 'Bir şey bilmiyor. Kayıttan partiyi kimse görmedi, senin sayende. Sana bir borcum var, biliyorsun.', '!k4_kamera_nalan'],
      [N, 'Kaya sana bakıyor; yüzünde ne öfke ne teşekkür, ikisinin arasında bir şey var.'],
      ['kaya', 'Neyse. Gece dürüm alıyorum. Sana da alayım mı? Lal de gelecekmiş, onu da duydum.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Ne dedi?', y: 1, cevap: 'Dinle, söyleyeceğim.' }, { t: '(sigarayı elinden al)', y: 0 }, { t: 'Yine mi teyzen?', y: -1, cevap: 'Yine. Hep teyzem.' }] }],
      route: [['k4_kamera_nalan', 'g2e'], ['', 'g3']] },

    g3: { set: 'ev', mood: 'gece', on: ['lal', 'kaya'], lines: [
      [N, 'Akşam dairende Lal ve Kaya. Masada dürümler, bir şişe şarap ve duvarındaki ambalaj kâğıdı. Kâğıtta bir isim artık daha kalın yazılmış.'],
      [N, 'Masanın üstünde yeni pipo duruyor, Hayri Bey’den aldığın. Lal ona bakıp yüzünü buruşturuyor: “Vişne. Dedem bu kokudan nefret ederdi.”', 'k7_tutun_git'],
      [N, 'Kapıda Remzi Efendi’nin bıraktığı börek tabağı duruyor. Lal bir tane alıp “Sen bu adamı kurtardın” diyor.', 'k7_remzi_kefil'],
      [N, 'Kaya kolilerin arasındaki kanepeyi şimdiden yokluyor. “Yay batıyor,” diyor. “Ama olur.”', 'kaya_kanepe'],
      [N, 'Telefonunda Selim’in arabasının fotoğrafı açık; Lal büyütüp kutunun kapağındaki “Lale Ap.” yazısına bakıyor.', 'cip_foto'],
      ['lal', 'Yarın keşif var. Ferruh Bey bastonunu verecekmiş. Neden kabul etti biliyor musun? Çünkü bir hâkim keşfi reddederse suçlu gibi görünür.'],
      ['kaya', 'Bu gece kimse keşiften konuşmasın. Bir gece. Lütfen.'],
      [N, 'İkisi de sana bakıyor. Bu gece masada kimin yanına oturacağın küçük bir şey gibi görünüyor, ama değil.']],
      ipucu: 'Bir masada kimin yanına oturduğun, kimin sana yarın daha yakın duracağını belirler.',
      choices: [
        { t: 'Lal’in yanına otur. “Dürümler soğumasın.”', to: 'g3b', set: 'g7_gece_lal', guven: { lal: +1 } },
        { t: 'Kaya’nın yanına otur. “Şarabı aç. Bir gece nefes alalım.”', to: 'g3b', set: 'g7_gece_kaya', guven: { kaya: +1 } },
        { t: 'Masanın başına geç. “İkiniz de buradasınız, bu yeter.”', to: 'g3b', set: 'g7_gece_yalniz', guven: { nalan: +1 } }] },

    g3b: { set: 'ev', mood: 'gece', on: ['lal', 'kaya'], lines: [
      [N, 'Lal dürümünü yarıya kadar yiyip gerisini sana uzatıyor. “Dedem de yarısını bana verirdi” diyor. Kaya şarabı kendi kadehine dolduruyor.', 'g7_gece_lal'],
      [N, 'Kaya şişeyi açıp ilk kadehi sana uzatıyor. Lal bir an bakıp gülümsüyor, sonra telefonunda kliniğini arıyor.', 'g7_gece_kaya'],
      [N, 'İkisi de bir an şaşırıyor, sonra gülüyorlar. Lal “Dedem de toplantı masasının başına otururdu” diyor.', 'g7_gece_yalniz'],
      [N, 'Gece yarısı ikisi gidiyor. Kapıyı kapatırken telefonuna komiserden bir mesaj düşüyor.']],
      next: 'g7sohbet' },

    g7sohbet: { set: 'ev', mood: 'gece', lines: [
      [N, 'Komiser Nalan. Nokta yok, virgül yok, saat gece yarısını geçmiş.']],
      ipucu: 'Keşfin nasıl yapılacağını komiser soruyor. Ona ne söylediğin, yarın merdivende kimin olacağını belirler.',
      oyun: { tur: 'sohbet', kim: 'nalan', soru: 'Komiser Nalan yarın akşamki keşfi soruyor.', akis: [
        ['nalan', 'yarın dokuzda keşif savcı yardımcısı ferruh beyin avukatı bir de ben'],
        ['nalan', 'remzi efendi bu akşam evinde aferin', 'k7_remzi_kefil'],
        ['nalan', 'pipo dosyada aferin', 'k7_tutun_git'],
        ['nalan', 'selimi ekip izledi bostancıya kadar', 'k7_selim_nalan'],
        { secenek: [
          { t: 'Keşfi lobide herkesin önünde yapalım.', y: 1, sonuc: 'herkes', cevap: [['nalan', 'cesur'], ['nalan', 'tamam herkes izlesin']] },
          { t: 'Sadece siz, ben ve savcı olalım.', y: 0, cevap: [['nalan', 'akıllıca'], ['nalan', 'ama apartman yine de kapı aralığından izler']] },
          { t: 'Bilmiyorum. Korkuyorum biraz.', y: -1, cevap: [['nalan', 'korkmayan adamdan korkarım ben']] }] },
        ['nalan', 'bir şey daha avukat senin mesleğini soracak'],
        { secenek: [
          { t: 'Söylerim. Ses kurgucusuyum.', y: 1, cevap: [['nalan', 'iyi kibar söyle']] },
          { t: 'Podcast anlatırım ona.', y: 0, cevap: [['nalan', 'anlatma']] }] }],
        sonucMetni: { iyi: 'Komiser bir başparmak gönderiyor. Sonra bir tane daha.', orta: 'Komiser “tamam” yazıyor.', kotu: 'Komiser “uyu” yazıp çevrimdışı oluyor.' } },
      choices: [
        { t: 'Keşfi herkesin önünde istedin.', to: 'g4', sonuc: 'herkes', set: 'g7_nalan_herkes', guven: { nalan: +1 } },
        { t: 'Komiserle keşfi konuştun.', to: 'g4', set: 'g7_nalan_konustu' }] },

    g4: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Masada Hatice Hanım’ın sofrasından kalan bir kap pilav duruyor, üstüne bir kâğıt: “Sabah ısıt.”', 'hatice_soz'],
      [N, 'Kaya’nın kanepeye bıraktığı bavul kapının yanında duruyor; fermuarı yarıya kadar açık.', 'kaya_kanepe'],
      [N, 'Masada yarım kalmış dürümler, üç kadeh ve Lal’in unuttuğu bir mama paketi duruyor. Şarap şişesinin mantarı masanın kenarında yuvarlanıp duruyor.'],
      [N, 'Pencereden Moda’nın ışıkları görünüyor. Bir vapur Kadıköy’e dönüyor, düdüğünü çalmadan.'],
      [N, 'Gece bir. Uyuyamıyorsun. Kulaklığında iki dalga formu; biri salı gecesi, biri toplantı akşamı. Yan yana, aynı.'],
      [N, 'Yarın bu iki sesin yanına üçüncüsünü koyacaksın: bir savcının önünde, Ferruh Bey’in bastonuyla, aynı merdivende.'],
      [N, 'Yukarıdan bastonun sesi geliyor. Bu gece daha hızlı. Tık tık, tık tık. Ferruh Bey de uyuyamıyor.']],
      gelecek: 'Yarın akşam merdivende iki baston yürüyecek. Biri hiç ses etmeyecek. Öteki on bir milisaniyede iki kez.' },

    // ---- genişletme (2026-12): Remzi'ye tabak, Selim'in arabası, Kaya'nın taşınması
    g1t4: { set: 'sokak', on: ['gulseren'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Pastaneden çıkarken Gülseren Hanım vitrindeki bir tepsi şöbiyeti gösteriyor. “Remzi bunu sever,” diyor. “Hatice yaptırmaz, şeker var diye.”'],
      [N, 'Karakol on dakika yürüme mesafesinde. Nezarete yemek sokmak yasak; ama Komiser Nalan bazı yasakları duymaz.'],
      [N, 'Gülseren Hanım kutunun parasını çoktan uzatmış bile.']],
      ipucu: 'Remzi Efendi’yi orada bıraktın. Bu akşam kimin kapısından girdiğin, onun sana nasıl bakacağını değiştirir.',
      choices: [
        { t: 'Kutuyu al, karakola yürü.', to: 'g1t5', set: 'sobiyet_git', guven: { remzi: +1 } },
        { t: '“Lal götürsün. Ben Remzi Efendi’nin yüzüne şimdi bakamam.”', to: 'g1t5', set: 'sobiyet_lal' }] },

    g1t5: { set: 'resmi_daire', on: ['remzi?sobiyet_git'], lines: [
      [N, 'Komiser kutuyu görünce sakızını yanağına alıp başka yöne bakıyor. Remzi Efendi parmaklıkların arasından bir dilim alıyor, ama yemiyor; avucunda tutuyor.', 'sobiyet_git'],
      ['remzi', 'Gittin demek. Tütüncüye. Doğru yaptın. Ben burada otururum, sen orada ararsın. Necdet Bey de öyle derdi.', 'sobiyet_git'],
      [N, 'Lal’den akşam yedide bir fotoğraf geliyor: nezarethanenin bankında yarısı yenmiş bir şöbiyet kutusu. Altında: “Sana selam söyledi. Bir de ‘kızma’ dedi.”', 'sobiyet_lal'],
      [N, 'Uzaktan, Kadıköy iskelesine yanaşan bir vapurun düdüğü karakola kadar geliyor.']],
      next: 'g2' },

    g2s: { set: 'sokak', on: ['kaya'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Selim’in arabası apartmanın önünde, iki tekeri kaldırımda. Siyah, temiz bir cip; arka camı film kaplı ama tam kapanmamış.'],
      [N, 'Aralıktan arka koltuk görünüyor: bir rulo çöp poşeti, bir şişe çakmak gazı ve “Lale Ap.” yazan karton bir kutunun kapağı.'],
      [N, 'Kaya yanına gelip fısıldıyor: “Mangala mı gidiyorlar? Ekimde?”'],
      [N, 'Selim apartmanın kapısından çıkmak üzere. Hulusi’nin sesi lobide yankılanıyor.']],
      ipucu: 'Bir şişe çakmak gazı hiçbir şey değildir. Ama yarın neyin yanacağını bilen biri için çok şeydir.',
      choices: [
        { t: 'Camın aralığından fotoğraf çek, komisere yolla.', to: 'g2s2', set: 'cip_foto', guven: { nalan: +1 } },
        { t: 'Kaya’ya fısılda: “Plakasını yaz. Bir şey deme.”', to: 'g2s2', set: 'cip_plaka', guven: { kaya: +1 } },
        { t: 'Uzaklaş. Selim seni arabanın yanında görmesin.', to: 'g2s2', set: 'cip_uzak' }] },

    g2s2: { set: 'sokak', on: ['kaya'], lines: [
      [N, 'Komiserin cevabı kısa: “kutu ne kutusu. yarın konuşuruz. kimse kazana yaklaşmasın.”', 'cip_foto'],
      [N, 'Kaya plakayı telefonuna yazıp ekranı sana gösteriyor. Altına bir de not eklemiş: “çakmak gazı. kasım. tuhaf.”', 'cip_plaka'],
      [N, 'Selim arabaya biniyor, aynadan sana bakıyor. Sonra gaza basıp yokuşu çıkıyor.', 'cip_uzak'],
      [N, 'Arabanın gittiği yerde kaldırımda bir karton parçası kalıyor; köşesinde mavi kalemle “2019” yazıyor.']],
      next: 'g2c' },

    g2e: { set: 'sokak', on: ['kaya'], soru: 'Kaya’ya ne diyorsun?', lines: [
      [N, 'Kaya sigarayı nihayet yakıyor, bir nefes çekip söndürüyor. “Bıraktım aslında,” diyor. “Bugün başladım, bugün bıraktım.”'],
      ['kaya', 'Ay sonu dediğim, on beş gün. Teyzemin evi gidiyor, Airbnb gidiyor. Moda’da on beş günde ev bulunmaz.'],
      [N, 'Kaydı olduğu gibi komisere yollayan sendin. Kaya bunu söylemiyor, ama sesinde duruyor.']],
      ipucu: 'Kaya’nın evini sen kaybettirmedin. Ama ne yaptığını bilerek yaptın. Şimdi ne diyeceğin de öyle.',
      choices: [
        { t: '“Kolilerimin arasında bir kanepe var. Bulana kadar.”', to: 'g2e2', set: 'kaya_kanepe', guven: { kaya: +1 } },
        { t: '“Teyzenle ben konuşayım. Neden yolladığımı anlatayım.”', to: 'g2e2', set: 'kaya_teyze' },
        { t: '“O partiyi ben vermedim Kaya.”', to: 'g2e2', set: 'kaya_sert' }] },

    g2e2: { set: 'sokak', on: ['kaya'], lines: [
      [N, 'Kaya bir an sana bakıyor, sonra gülüyor. “Kolilerin arasında mı? Romantik,” diyor. “Bavulum iki tane. Kediyi saymıyorum.”', 'kaya_kanepe'],
      [N, 'Kaya telefonu çıkarıp teyzesinin numarasını açıyor, sonra kapatıyor. “Yarın,” diyor. “Bugün o da ağlıyordu.”', 'kaya_teyze'],
      [N, 'Kaya başını sallıyor. “Haklısın,” diyor. “Ben verdim.” Dürümcüye doğru yürüyor, arkasına bakmadan.', 'kaya_sert']],
      next: 'g3' },

    g1a3: { set: 'apartman', on: ['remzi'], soru: 'Hatice Hanım’a ne diyorsun?', lines: [
      [N, 'Bodrum katındaki kapıcı dairesinde Hatice Hanım sofrayı kurmuş. Remzi Efendi duşta; suyun sesi koridora kadar geliyor.'],
      [N, '“Bir şey soracağım,” diyor Hatice Hanım, sesini alçaltarak. “Bu ev kapıcının evi. Yeni yönetici bizi çıkarırsa kırk yıldan sonra sokakta kalırız. Ferruh Bey bize hiç selam vermez.”'],
      [N, 'Elleri önlüğünün cebinde. Gözü banyonun kapısında; Remzi Efendi’nin bu konuşmayı duymasını istemiyor.']],
      ipucu: 'Hatice Hanım bir söz istiyor. Verdiğin sözü tutmak, verdiğin sözden zor olabilir.',
      choices: [
        { t: '“Kimse sizi bu evden çıkaramaz. Söz.”', to: 'g1a4', set: 'hatice_soz', guven: { remzi: +1 } },
        { t: '“Söz veremem Hatice Hanım. Ama oylamada sizin için konuşurum.”', to: 'g1a4', set: 'hatice_durust' }] },

    g1a4: { set: 'apartman', on: ['remzi'], lines: [
      [N, 'Hatice Hanım başını sallıyor, gözleri doluyor. “Remzi’ye söyleme,” diyor. “Gururlanır, sonra korkar.”', 'hatice_soz'],
      [N, 'Hatice Hanım bir an bakıyor, sonra gülümsüyor. “Doğru söyledin,” diyor. “Remzi de böyledir. Söz vermez, yapar.”', 'hatice_durust'],
      [N, 'Remzi Efendi saçı ıslak çıkıp sofraya oturuyor. Kasketini çivisine asıyor; kırk yıldır asıldığı çiviye.']],
      next: 'g2' }
  }
};
