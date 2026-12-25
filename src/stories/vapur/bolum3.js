import { N } from '../_ortak.js';
import { komiser, fehime } from './kadro.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 3: "Tek Suçlama"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/VAPUR_KANON.md
// Mekânlar: oda/gece (mürettebat odası), vapur/gece ve vapur/gergin (salon), vapur_guverte/gece, iskele/safak (Kadıköy iskelesi).
// KARAKTERLER: metin, kemal, hayri, nazli, ece, sevim, bora; yeni: komiser (Komiser Feride Aksoy), fehime (Fehime Teyze).
// Büyük kararlar: k3_nazli / k3_hayri (c3: güverte daveti ya da köşk), k3_hepsi / k3_saat / k3_sus (c5: Komiser’e ne anlatırsın).
// Okunan önceki bayraklar: k1_dosya_bak, k1_salonda, k2_ece_sakla, k2_ece_teslim, k2_telefon_bak, k2_telefon_teslim, metin>=3.
// Mini oyunlar: v3sohbet (Ece yazıyor), v3ara (güverte). Süreli karar: c5.

export const cast = { komiser, fehime };

export const bolum3 = {
  start: 'v3soguk',
  gorevler: [
    { id: 'v3_kalas', ad: 'Kalası inmeden', alt: 'Kadıköy iskelesindesin. Polis bindi; herkes ifade verecek. Ondan önce bilmen gerekenler var.',
      adimlar: [{ id: 'son', ad: 'Son bir şeye bak' }, { id: 'guverte', ad: 'Güvertede iz ara' }, { id: 'komiser', ad: 'Komiser’le konuş' }], gerek: 2,
      odul: { guven: { komiser: +1 }, not: 'Komiser Feride seni not etti.' } }],
  onceki: [
    ['Ece için yalan söyledin; anahtarı güvertede bulduğunu söyledin.', 'k2_ece_sakla'],
    ['Ece’nin anahtarı aldığını Kaptan’a söyledin.', 'k2_ece_teslim'],
    ['Cemal’in telefonunu açtın: mesaj 23.31’de kurulmuştu.', 'k2_telefon_bak'],
    ['Cemal’in telefonuna dokunmadan teslim ettin.', 'k2_telefon_teslim'],
    ['Kapının altından bir not geldi: “Sen değilsin; biliyorum. Ama bunu kimseye kanıtlayamazsın.”']],
  nodes: {
    v3soguk: { set: 'iskele', mood: 'safak', soguk: true, lines: [
      [N, 'Şafak sökerken Kadıköy iskelesinde mavi ışıklar dönmeye devam ediyor. Bir sedye kalastan yavaşça iniyor.'],
      [N, 'Sedyenin arkasından bir kadın yürüyor, elinde telefon. Telefondaki ses bir vasiyetten, bir vakıftan, mühürlü bir zarftan söz ediyor.'],
      [N, 'Zarfın üstünde senin adın yok. Ama “vapurdaki gazeteciye” yazıyor.'],
      [N, 'Dört saat önce kilitli bir odadaydın.']],
      next: 'c1' },

    c1: { set: 'oda', mood: 'gece', bolum: 'Bölüm 3 · Tek Suçlama', lines: [
      [N, 'Saat ikiyi on geçiyor. Vapur Kadıköy iskelesine bağlı; motor susmuş, yalnızca jeneratörün uğultusu var.'],
      [N, 'Ranzadaki battaniyeyi omuzlarına almışsın. Lombozdan sızan mavi ışık tavanda dönüp duruyor.'],
      [N, 'Kapının dışında polis telsizleri cızırdıyor. Biri “Önce ceset, sonra yolcular” diyor.'],
      [N, 'Kilitte bir anahtar dönüyor.']],
      route: [['metin>=3', 'c1m'], ['', 'c1k']] },

    c1m: { set: 'oda', mood: 'gece', on: ['metin'], lines: [
      [N, 'Kapıda Metin duruyor, yüzü is içinde. Elinde Kaptan’ın anahtar destesi var.'],
      ['metin', 'Kaptan verdi. “Gazeteciyi çıkar, ifadesini polis alsın, ben almayayım” dedi.'],
      ['metin', 'Bir komiser bindi. Kadın. Kimseyi kalastan indirmiyor. Herkesi salonda tek tek dinleyecekmiş.'],
      [N, 'Lacivert kazağın hâlâ üstünde olduğunu görünce gözlerini kaçırıyor.', 'metin_kapida']],
      ipucu: 'Metin bir şey anlatmaya hazır. Ama zorlarsan kapanır.',
      choices: [
        { t: '“Baban bu vapurda tayfaydı demiştin. O gece burada mıydı?”', to: 'c1m2', set: 'v3_metin_baba' },
        { t: '“Sağ ol. Kapıyı açan ilk sen oldun.”', to: 'c1m2', set: 'v3_metin_sag', guven: { metin: +1 } }] },

    c1m2: { set: 'oda', mood: 'gece', on: ['metin'], lines: [
      ['metin', 'Buradaydı. Ben de buradaydım. On yaşındaydım. Babam beni gece çekimini görmem için getirmişti.', 'v3_metin_baba'],
      ['metin', 'Kaptan öldüğünde köşkün merdiveninde oturuyordum. Sonra babam beni eve götürdü ve bir daha o geceyi konuşmadık.', 'v3_metin_baba'],
      [N, 'Metin başını kaşıyor, gres saçına bulaşıyor. “Ne demek” diyor. “Anahtar bendeydi, o kadar.”', 'v3_metin_sag'],
      [N, 'Koridordan polis botlarının sesi geliyor. Metin anahtar destesini cebine sokup önüne düşüyor.']],
      next: 'v3sohbet' },

    c1k: { set: 'oda', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Kapıda Kemal Usta duruyor. Anahtar destesini üç parmağıyla tutuyor.'],
      ['kemal', 'Kaptan beni gönderdi. Bir komiser bindi, kadın. Herkesi salonda tek tek dinleyecekmiş.'],
      ['kemal', 'Metin aşağıda, motorun başında. Sorarsan “gelmeye yüzüm yok” dedi. Bilmem neden.']],
      ipucu: 'Kemal Usta’nın eli bir hikâye. Sorarsan anlatır, sormazsan da bilir.',
      choices: [
        { t: '“Usta, elini anlatır mısın? 2009’u.”', to: 'c1k2', set: 'v3_kemal_el' },
        { t: '“Yürü usta. Komiser bekliyor.”', to: 'c1k2', set: 'v3_kemal_yuru' }] },

    c1k2: { set: 'oda', mood: 'gece', on: ['kemal'], lines: [
      ['kemal', 'Bir dizinin setiydi. Işık direği devrildi. İki parmağım altında kaldı. Cemal Bey hastaneye bir sepet meyve yolladı.', 'v3_kemal_el'],
      ['kemal', 'Sepetin içinde bir kart vardı: “Geçmiş olsun, Ulubay Yapım.” Tazminat yok, adım yok. Ben de bu vapura çaycı oldum.', 'v3_kemal_el'],
      [N, 'Kemal Usta hiçbir şey söylemeden önüne düşüyor. Koridorun başında durup sana dönüyor: “Büfeye çayını koydum, iki şeker. Soğumadan iç.”', 'v3_kemal_yuru'],
      [N, 'Koridordan polis botlarının sesi geliyor. Kemal Usta üç parmaklı elini bir an kapının pervazına koyup çekiyor.']],
      next: 'v3sohbet' },

    v3sohbet: { set: 'vapur', mood: 'gece', on: ['ece'], lines: [
      [N, 'Salona yürürken telefonun titriyor. Bilinmeyen bir numara.']],
      ipucu: 'Ece polisten korkuyor. Ne söylediğin, ifadesinde ne diyeceğini değiştirir.',
      oyun: { tur: 'sohbet', kim: 'ece', soru: 'Ece yazıyor.', akis: [
        ['ece', 'benim. ece. numaranı nazlı ablanın defterinden aldım'],
        ['ece', 'anahtarı güvertede buldun dedin. ben de öyle mi diyeyim', 'k2_ece_sakla'],
        ['ece', 'kaptana anlattın. polise de anlatırsın. sorun değil', 'k2_ece_teslim'],
        { secenek: [
          { t: 'Doğruyu söyle. Ben de söyleyeceğim.', y: 1, cevap: [['ece', 'tamam'], ['ece', 'korkuyorum ama tamam']] },
          { t: 'Ne dersen de, ben arkandayım.', y: 0, cevap: [['ece', 'bu bana hiç yardım etmedi']] },
          { t: 'Bana yazma. Polis telefonlara bakar.', y: -1, cevap: [['ece', 'haklısın. siliyorum']] }] },
        ['ece', 'bir şey daha. karanlıkta biri bana çarptı. koridorda'],
        ['ece', 'bir koku vardı. limon gibi ama değil'],
        { secenek: [
          { t: 'Bergamot mu?', y: 1, cevap: [['ece', 'evet. o'], ['ece', 'nazlı abla öyle kokar. ama o bütün gece sobanın yanındaydı. değil mi?']] },
          { t: 'Sonra konuşuruz.', y: 0 }] }],
        sonucMetni: { iyi: 'Ece’nin son mesajı ekranda kalıyor: “değil mi?”', orta: 'Ece çevrimdışı oluyor.', kotu: 'Mesajlar siliniyor. Ekranda yalnızca bir numara kalıyor.' } },
      choices: [
        { t: 'Ece’yle yazıştın.', to: 'c2', sonuc: 'iyi', set: 'v3_ece_koku', delil: 'bergamot', guven: { ece: +1 } },
        { t: 'Ece’yle kısa yazıştın.', to: 'c2', set: 'v3_ece_kisa' }] },

    c2: { set: 'vapur', mood: 'gece', on: ['komiser', 'hayri', 'sevim', 'bora', 'nazli'], lines: [
      [N, 'Salonun ortasında lacivert paltolu, kasketli bir kadın ayakta duruyor. Elli yaşlarında, saçları sıkı bir topuz; elinde küçük, kareli bir defter.'],
      ['komiser', 'Komiser Feride Aksoy. Yirmi yıldır bu işi yapıyorum. Herkes oturduğu yerde kalacak. Kimse benimle konuşmadan kalası inmeyecek.'],
      ['komiser', 'Gazeteci sizsiniz. Telefon cebinden çıkan. Sıranızı bekleyin; on dakika sonra sizinle konuşacağım.'],
      [N, 'Kaptan Hayri kapıda, kasketi elinde. Sevim Hanım en önde dimdik; Bora başını ellerinin arasına almış. Nazlı sobanın yanında, defteri kapalı.'],
      [N, 'On dakikan var. Cemal’in çantası koridorda, polisin henüz dokunmadığı bir sandalyede duruyor. Lavabo koridorun ortasında.']],
      ipucu: 'Polis her şeyi alacak. Ondan önce neye baktığın, kimin yalanını yakalayacağını belirler.',
      choices: [
        { t: 'Cemal’in koridordaki çantasına göz at.', to: 'c2a', set: 'canta', adim: 'v3_kalas.son' },
        { t: 'Lavaboya git, penceresini kendin dene.', to: 'c2b', set: 'lavaboya_baktin', delil: 'lavabo', adim: 'v3_kalas.son' },
        { t: 'Fehime Teyze’nin yanına otur.', to: 'c2c', set: 'fehime_yaninda', adim: 'v3_kalas.son' }] },

    c2a: { set: 'vapur', mood: 'gergin', delil: 'vasiyet', lines: [
      [N, 'Çanta açık. İçinde bir basın bülteni var: “Ulubay Yapım’ın yeni dizisi Son Vapur. Yazan, yöneten, yapımcı: Cemal Ulubay.”'],
      [N, 'Bültenin altında ipe bağlı, daktiloyla yazılmış eski bir tomar duruyor. Sayfalar sararmış, kenarları kıvrılmış. İpin düğümü sıkı; defalarca çözülüp yeniden bağlanmış gibi.'],
      [N, 'En dipte kahverengi bir zarf var. Üstüne büyük harflerle yazılmış: “VASİYET YENİ HALİ CUMA İMZA.”'],
      [N, 'Zarfı kaldırınca altından bir kartvizit düşüyor: “Av. Suat Demirel.” Arkasında bir telefon numarası ve kalemle bir not: “Gazeteci.”']],
      next: 'c2s' },

    c2b: { set: 'vapur', mood: 'gergin', lines: [
      [N, 'Lavabo dar ve küf kokuyor. Pencerenin kanadını iki elinle itiyorsun; kıpırdamıyor bile. Çerçeveyle kanat arasındaki boya yıllar önce kurumuş.'],
      [N, 'Vapurun öbür ucunda ikinci bir lavabo yok. Koridorun sonu kaptan köşküne çıkan merdivene açılıyor.'],
      [N, 'Lavabonun aynasında kendi yüzünü görüyorsun: uykusuz, ıslak ve bir şeyin peşine düşmüş bir yüz.']],
      next: 'c2s' },

    c2c: { set: 'vapur', mood: 'gece', on: ['fehime'], lines: [
      [N, 'Fehime Teyze sana yer açıyor, filesini dizine alıyor. Bir mandalinayı kabuğunu tek parça çıkararak soyuyor, yarısını sana uzatıyor.'],
      ['fehime', 'Kızıma götürüyordum bunları. On iki koymuştum, on bir kaldı. Biri köşkün merdiveninde Kaptan’ın ceketinin cebine girdi sanki.'],
      ['fehime', 'Uyuyordum, evladım. Ben vapurda hep uyurum. Ama bir göz açık uyurum.'],
      [N, 'Gözü bir an sobanın yanına, Nazlı’ya kayıyor. Sonra mandalinasına dönüyor.']],
      next: 'c2s' },

    c2s: { set: 'vapur', mood: 'gece', on: ['sevim'], lines: [
      [N, 'Salona dönerken Sevim Hanım seni kolundan tutuyor. Eldiveninin içindeki parmakları beklediğinden güçlü.'],
      ['sevim', 'Telefonda ne gördün? Senin cebinden çıktı. Bir şey görmüşsündür.'],
      ['sevim', 'Otuz iki yıl kocamın telefonuna elimi süremedim. Şifresi bile yoktu, yine de bakamadım. Ne gördüğünü söyle.'],
      [N, 'Sesi kısık ama titremiyor. Gözlerinin altında rimel değil, yılların morluğu var.']],
      ipucu: 'Sevim Hanım kocasını otuz iki yıl tanımadan yaşadı. Ona ne kadarını söylediğin, sana ne kadar açılacağını belirler.',
      choices: [
        { t: '“Mesaj on dokuz dakika önceden kurulmuştu. Biri onun yerine yazdı.”', to: 'c2t', set: 'v3_sevim_zaman', if: 'k2_telefon_bak' },
        { t: '“Hiçbir şeye bakmadım. Ama o mesajı Cemal Bey yazmadı.”', to: 'c2t', set: 'v3_sevim_mesaj', if: 'k2_telefon_teslim' },
        { t: '“Polise sorun. Ben size bir şey söyleyemem.”', to: 'c2t', set: 'v3_sevim_ret' }] },

    c2t: { set: 'vapur', mood: 'gece', on: ['sevim'], lines: [
      ['sevim', 'Kurulmuş. Demek ki o saatte o çoktan yerdeydi. Ve biri onun telefonuyla bana “kimse gelmesin” yazdı.', 'v3_sevim_zaman'],
      ['sevim', 'Biliyordum. O adam bana noktalı virgül koymazdı. Bana virgül bile koymazdı.', 'v3_sevim_mesaj'],
      [N, 'Sevim elini çekiyor. “Tabii” diyor. “Gazeteciler sormayı sever, söylemeyi değil.”', 'v3_sevim_ret'],
      [N, 'Sevim Hanım eldivenini düzeltip yerine dönüyor. Bora annesine bakıyor; annesi ilk kez başını ona doğru eğiyor.']],
      next: 'c3' },

    c3: { set: 'vapur', mood: 'gece', on: ['nazli', 'hayri'], lines: [
      [N, 'Sen yerine oturmadan Nazlı ayağa kalkıp paltosunu giyiyor. Yanından geçerken sesini alçaltıyor.'],
      ['nazli', 'Komiser seni on dakika sonra alacak. Gel, güvertede beş dakika. Sana bir şey anlatmak istiyorum; başka kimseye anlatmadığım bir şey.'],
      [N, 'Aynı anda köşkün merdiveninden Kaptan Hayri sesleniyor: “Gazeteci. Bir dakika gel.” Sesi alçak; emir vermiyor, rica ediyor.'],
      [N, 'Nazlı kapıda, Kaptan merdivende bekliyor. İkisine birden gidemezsin.']],
      soru: 'Kime gidiyorsun?',
      ipucu: 'İkisi de bu vapurun yirmi iki yıl önceki gecesini biliyor. Biri onu yazdı, öbürü yaşadı.',
      choices: [
        { t: 'Nazlı’nın peşinden güverteye çık.', to: 'c3n', set: 'k3_nazli', guven: { nazli: +1 },
          buyuk: 'Nazlı’yla güverteye çıktın. Sana babasını anlattı.' },
        { t: 'Kaptan Hayri’nin köşküne çık.', to: 'c3h', set: 'k3_hayri',
          buyuk: 'Kaptan Hayri’nin köşküne çıktın. Sana yirmi iki yıl önceki geceyi anlattı.' }] },

    c3n: { set: 'vapur_guverte', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Yağmur dinmiş. Güverte ıslak ve parlak; Kadıköy’ün ışıkları tahtaların üstünde titriyor.'],
      ['nazli', 'Babam bu vapurun kaptanıydı. Rıza Erk. Ben on yedi yaşındayken bir kasım gecesi dümende kalp krizi geçirdi.'],
      ['nazli', 'Vapuru yanaştırdı. Sonra köşkte oturdu ve kalkmadı. Ben iskelede bekliyordum. Her perşembe beklerdim.'],
      [N, 'Paltosunun cebinden peçeteyi çıkarıp dört kez katlıyor, kenarlarını tırnağıyla bastırıyor, sonra açıyor.'],
      ['nazli', 'Her akşam “Son vapur kimseyi beklemez” derdi. Sonra herkesi beklerdi. Beni de.'],
      ['nazli', 'Okuyucu olur musun? Yıllar önce bir roman yazdım. Kimse okumadı. Bir kişi okusun istiyorum.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Okurum.', y: 1, ifade: 'gulumse', cevap: 'Teşekkür ederim. Bir gün getiririm.' }, { t: 'Neden ben?', y: 0, cevap: 'Çünkü sen soru soruyorsun. Okur da soru sorar.' }, { t: 'Bu gece mi?', y: -1, cevap: 'Haklısın. Bu gece değil.' }] }],
      next: 'c3n2' },

    c3n2: { set: 'vapur_guverte', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Nazlı korkuluğa yaslanıp köşkün camına bakıyor. Camın ardında Kaptan Hayri’nin silueti kıpırdamadan duruyor.'],
      ['nazli', 'Kaptan Hayri o gece babamın yanındaydı. Yirmi iki yıldır bana bir kere bile doğru dürüst bakmadı.'],
      ['nazli', 'Komiser’e bunu anlatma. Benim adım bu gecenin hiçbir yerine yazılmasın. Yeterince yazılmadı zaten.']],
      ipucu: 'Nazlı adının yazılmamasını istiyor. Bu, ona söz verip vermediğine göre seni bağlar.',
      choices: [
        { t: '“Adınızı yazmam. Söz.”', to: 'v3ara', set: 'v3_nazli_soz', guven: { nazli: +1 } },
        { t: '“Söz veremem. Ama yanlış bir şey de yazmam.”', to: 'v3ara', set: 'v3_nazli_sozsuz' }] },

    c3h: { set: 'vapur_guverte', mood: 'gece', on: ['hayri'], lines: [
      [N, 'Köşk dar ve sıcak. Dümenin üstünde çerçeve asılı: “Son sefer de bir seferdir. R. Erk.” Kaptan Hayri telsizin ölü ahizesini yerine takıyor.'],
      ['hayri', 'Bunu sana söylemezsem kim söyler bilmiyorum. Yirmi iki yıl önce bu vapuru bir gece çekimi için bir yapım şirketi kiralamıştı.'],
      ['hayri', 'Fırtına çıktı. Rıza Kaptan göğsünü tutuyordu. “Seferi keselim” dedi. Yapımcı “İki sahne kaldı” dedi.'],
      [N, 'Kasketini çıkarıp dizine koyuyor. Elleri titriyor; kırk yıllık bir denizcinin elleri.'],
      ['hayri', 'Ben ikinci kaptandım. Bir şey demedim. Rıza vapuru Kadıköy’e yanaştırdı, köşkte oturdu ve öldü.'],
      ['hayri', 'O yapımcı genç bir adamdı. Adı Cemal Ulubay’dı. Sonra her perşembe bu vapura binmeye başladı.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Neden bir şey demedin?', y: -1, cevap: 'Kirası olan adam bir şey demez. O kadar.' }, { t: '(sus)', y: 0 }, { t: 'Senin suçun değil.', y: 1, ifade: 'uzgun', cevap: 'Değil mi? Yirmi iki yıldır bunu bekliyorum.' }] }],
      next: 'c3h2' },

    c3h2: { set: 'vapur_guverte', mood: 'gece', on: ['hayri'], lines: [
      [N, 'Kaptan camdan aşağıya, güvertede duran Nazlı’ya bakıyor. Nazlı köşke sırtını dönmüş, denize bakıyor.'],
      ['hayri', 'Rıza’nın bir kızı var. O gece iskelede bekliyordu. Şimdi aşağıda. Bunu Komiser’e ben söylemeliyim, sen değil.'],
      ['hayri', 'Bana bir hafta ver. Söyleyeceğim. Rıza’nın kızına bir şans borçluyum.']],
      ipucu: 'Kaptan zaman istiyor. Ona verdiğin zaman, onun neye karar vereceğini değiştirebilir.',
      choices: [
        { t: '“Bir hafta. Ama söylemezseniz ben söylerim.”', to: 'v3ara', set: 'v3_hayri_hafta' },
        { t: '“Şimdi söyleyin. Komiser aşağıda.”', to: 'v3ara', set: 'v3_hayri_simdi' }] },

    v3ara: { set: 'vapur_guverte', mood: 'gece', lines: [
      [N, 'Nazlı “Teşekkür ederim” deyip salona dönüyor. Güvertede yalnız kalıyorsun.', 'v3_nazli_soz'],
      [N, 'Nazlı başını sallıyor ama gözleri bir an sertleşiyor. Salona dönüyor.', 'v3_nazli_sozsuz'],
      [N, 'Kaptan kasketini başına geçirip “Bir hafta” diye tekrarlıyor, sanki kendine söylüyor.', 'v3_hayri_hafta'],
      [N, 'Kaptan bir an duruyor. “Şimdi olmaz” diyor. “Şimdi söylersem yanlış söylerim.”', 'v3_hayri_simdi'],
      [N, 'Kıç güvertesine yürüyorsun. Polisin şeridi henüz buraya gelmemiş; yağmurun silemediği bir şey kalmış olabilir.']],
      ipucu: 'Yağmur her şeyi silmez. Ayak izi, izmarit, katlanmış kâğıt kalır.',
      oyun: { tur: 'ara', soru: 'Güvertede yağmurun silemediği ne kaldı?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'guverte', ad: 'Islak güverte', t: 'Tahtalarda ince bir topuğun izleri var, sürgülü kapıdan kıç taraftaki sandallara. Biri buradan koşmuş.' },
          { yer: 'bank', ad: 'Korkuluk', t: 'Korkuluğun dibinde üç izmarit, üçünde de ruj var. Biri iki sigara içtim demişti.' },
          { yer: 'sol_pencere', ad: 'Korkuluk çaprazı', t: 'Korkuluğun çaprazına ıslak, beyaz bir kâğıt parçası takılmış. Peçete. Hamur olmuş ama hâlâ katlı.' },
          { yer: 'baca', ad: 'Ufuktaki ışıklar', bos: true, t: 'Ufukta şehrin ışıkları titriyor. Fikret bacanın dibinde sıcağı bulmuş; bu gece en akıllı yolcu yine o.' },
          { yer: 'sag_pencere', ad: 'Deniz', bos: true, t: 'Deniz kapkara. Bakınca kendi yansımanı bile göremiyorsun.' }],
        sonucMetni: { tamam: 'Bir topuk izi, üç izmarit, katlı bir peçete. Güverte bu gece kimin geçtiğini unutmamış.', eksik: 'Köşkten Kaptan’ın sesi geliyor. Turu yarıda bırakıyorsun.' } },
      choices: [
        { t: 'Güvertede izleri buldun.', to: 'c4', sonuc: 'tamam', set: 'v3_pecete', adim: 'v3_kalas.guverte' },
        { t: 'Güverteye şöyle bir baktın.', to: 'c4', set: 'v3_guverte_yarim' }] },

    c4: { set: 'vapur', mood: 'gece', on: ['bora', 'kemal'], lines: [
      [N, 'Sürgülü kapının rayına sıkışmış katlı peçeteyi yerinde bırakıp polise haber veriyorsun. Bir memur fotoğrafını çekiyor, kimse sana bir şey sormuyor.', 'v3_pecete'],
      [N, 'Büfede Bora, Kemal Usta’nın tezgâhının arkasına geçmiş, kendi çayını kendisi koyuyor. Bardağı üç kere taşırıyor.'],
      ['bora', 'Babam otuz bir yıl boyunca bana bir kere çay koymadı. Kemal Usta’ya da teşekkür etmedi.'],
      ['bora', 'Şimdi düşünüyorum: ben bu hikâyede kimim? Kötü oğul mu, mirasa konan mı, katil mi?'],
      ['kemal', 'Bardağı tabağına koy, oğlum. Dökülen çay da çaydır.']],
      ipucu: 'Bora kendi rolünü soruyor. Verdiğin cevabı unutmayacak.',
      choices: [
        { t: '“Babasını hiç tanımamış bir oğul. O kadar.”', to: 'c4b', set: 'v3_bora_ogul' },
        { t: '“Bunu Komiser’e sor. Bu gece ayakkabıların ıslaktı.”', to: 'c4b', set: 'v3_bora_ayakkabi' }] },

    c4b: { set: 'vapur', mood: 'gece', on: ['bora', 'ece'], lines: [
      [N, 'Bora bardağı tabağına koyuyor ve ilk kez bir yudum alıyor. “Şekersiz” diyor. “Babam üç şekerli içerdi. Ben hiç sevmedim.”', 'v3_bora_ogul'],
      [N, 'Bora bardağı bırakıp sana dönüyor. “Islaktı” diyor. “Bunu Komiser’e ben söyleyeceğim. Senin ağzından duymasın.”', 'v3_bora_ayakkabi'],
      [N, 'Cam kenarında Ece çantasını kucağına çekmiş, kalasa bakıyor. Polisler sıranın başında bir masa kurmuş, ifade almaya hazırlanıyor.'],
      ['ece', 'Ben kaçmak istiyorum. Şu kalası koşarak inmek istiyorum. Polisleri görünce yine kaçarım, biliyorum.']],
      ipucu: 'Ece’ye cesaret verirsen doğruyu söyler. Susmasını istersen o da susar.',
      choices: [
        { t: '“Kaçma. Doğruyu söyle, ben de yanında olacağım.”', to: 'c5', set: 'ece_cesaret', guven: { ece: +1 } },
        { t: '“Az konuş. Sadece sorulanı söyle.”', to: 'c5', set: 'ece_az_konus' }] },

    c5: { set: 'vapur', mood: 'gergin', on: ['komiser'], adim: 'v3_kalas.komiser', lines: [
      [N, 'Ece’nin elini bir an sıkıyorsun. Ece doğrulup polislerin masasına kendisi yürüyor.', 'ece_cesaret'],
      [N, 'Komiser Feride seni Birinci Mevki’nin önündeki koridora çağırıyor. Kapı mühürlenmiş. Kareli defterini açıp kalemini kulağının arkasından alıyor.'],
      [N, 'Koridordaki ıslak halının üstüne gazete serilmiş. Polis memurları gazetelere basa basa gelip gidiyor.'],
      ['komiser', 'Suçlular ilk soruda avukat ister, masumlar üçüncüde. Bakalım siz kaçıncıda isteyeceksiniz.'],
      ['komiser', 'Kaptan, telefonun cebinizden çıktığını ve sizin onu açtığınızı söyledi. Ekranın her yerinde parmak iziniz var.', 'k2_telefon_bak'],
      ['komiser', 'Kaptan, telefonun cebinizden çıktığını ve sizin ona dokunmadığınızı söyledi. Bunu not ettim.', 'k2_telefon_teslim'],
      ['komiser', 'Şimdi anlatın. Ne gördünüz, kimden şüpheleniyorsunuz?'],
      [N, 'Defter açık, kalem bekliyor. Söylediğin her cümle bu kareli sayfalara geçecek ve bir daha geri alınmayacak.']],
      sure: 15, soru: 'Komiser’e ne anlatacaksın?',
      ipucu: 'Komiser’e her şeyi anlatırsan sana güvenir; ama şüphelendiğin kişi de duyar. Susarsan kimse duymaz, Komiser de güvenmez.',
      choices: [
        { t: 'Her şeyi anlat: saatleri, ıslak saçı, noktalı virgülü. Ve Nazlı’dan şüphelendiğini.', to: 'c5a', set: 'k3_hepsi', guven: { komiser: +1, nazli: -1 },
          buyuk: 'Komiser’e Nazlı’dan şüphelendiğini söyledin.' },
        { t: 'Yalnızca saatleri anlat. Kimsenin adını verme.', to: 'c5a', set: 'k3_saat', varsayilan: true,
          buyuk: 'Komiser’e saatleri anlattın, kimsenin adını vermedin.' },
        { t: '“Avukatım gelmeden konuşmayacağım.”', to: 'c5s', set: 'k3_sus', guven: { komiser: -1 },
          buyuk: 'Komiser’e hiçbir şey anlatmadın. Avukat istedin.' }] },

    c5a: { set: 'vapur', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Nazlı’nın adını söylediğinde Komiser’in kalemi bir an duruyor. Sonra deftere küçük bir harf yazıyor: N.', 'k3_hepsi'],
      ['komiser', 'Senarist mi? Yirmi yıldır adamın yanında olan kadın? İlginç. Umarım bu yarınki manşetiniz değildir.', 'k3_hepsi'],
      [N, 'Saatleri tek tek sayıyorsun. Komiser başını kaldırmadan yazıyor; on biri elliye gelince kalemini bırakıyor.', 'k3_saat'],
      ['komiser', 'On beş dakika. O on beş dakikada herkes salondaydı. Buna alibi denir. Ya da çok iyi bir plan.', 'k3_saat'],
      ['komiser', 'Bir şey daha. Kapıyı kim açtı? Kemal Usta yedek anahtarla mı açtı, yoksa biri ondan önce açmış mıydı?']],
      ipucu: 'Kapıyı ilk açan şüphelidir. Birinin yükünü üstlenmek seni de içine çeker.',
      choices: [
        { t: '“Kemal Usta açtı. Ben arkasındaydım.”', to: 'c5b', set: 'kapiyi_soyledin', guven: { komiser: +1 } },
        { t: '“Kilit eskiydi. Kendi kendine açılmış olabilir.”', to: 'c5b', set: 'kapiyi_ustlendin', guven: { metin: +1 } }] },

    c5s: { set: 'vapur', mood: 'gergin', on: ['komiser'], lines: [
      [N, 'Komiser defterini kapatıyor. Hiç şaşırmamış gibi.'],
      ['komiser', 'İlk soruda. Peki. Avukatınız Kadıköy Emniyeti’ne gelsin; orada konuşuruz. Siz de sabaha kadar bu koridorda oturun.'],
      [N, 'Bir polis memuru yanına sandalye koyuyor. Koridorun ucundan Nazlı’nın sana baktığını görüyorsun; bakışında bir rahatlama var.']],
      next: 'c5e' },

    c5b: { set: 'vapur', mood: 'gece', on: ['komiser', 'hayri'], lines: [
      [N, 'Kemal Usta’nın adını duyunca Kaptan Hayri koridorun ucunda öksürüyor. “Doğru” diyor. “Ben açtırdım. Yazın.”', 'kapiyi_soyledin'],
      [N, 'Komiser sana uzun uzun bakıyor. “Kendi kendine açılan kilit” diyor. “Yirmi yılda bir tane görmedim.” Ama yazmıyor.', 'kapiyi_ustlendin'],
      [N, 'Kaptan Hayri yanına gelip elini bir an omzuna koyuyor, sonra çekiyor.', 'kapiyi_ustlendin'],
      ['komiser', 'Son soru. Ece Dalgıç karanlıkta anahtarı aldı mı?']],
      ipucu: 'Komiser Ece’yi soruyor. Ece’ye verdiğin söz ile Komiser’e söylediğin arasında bir çizgi var.',
      choices: [
        { t: '“Anahtar güvertedeydi. Ben buldum.”', to: 'c5c', set: 'v3_ece_yalan', if: 'k2_ece_sakla', guven: { ece: +1 } },
        { t: '“Aldı. Küpesini aramak için. Bunu kendisi de anlatacak.”', to: 'c5c', set: 'v3_ece_dogru', guven: { komiser: +1 } }] },

    c5c: { set: 'vapur', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser kalemini defterin üstüne koyuyor. “Güvertede” diyor. “Ece Hanım da öyle dedi. İkiniz de aynı yerde duruyorsunuz o zaman.”', 'v3_ece_yalan'],
      [N, 'Komiser bir şey demeden başını sallıyor. “Ece Hanım da öyle anlattı” diyor. “Bu gece doğruyu söyleyen ilk iki kişi siz oldunuz.”', 'v3_ece_dogru'],
      ['komiser', 'Şimdilik bu kadar. Büfede bekleyin. Gün ağarınca hepiniz emniyete geleceksiniz.']],
      next: 'c5e' },

    c5e: { set: 'vapur', mood: 'gece', on: ['nazli', 'metin'], lines: [
      [N, 'Büfede Kemal Usta son demliği tazeliyor. Tezgâhta bir tabak beyaz peynir duruyor; kimse elini sürmemiş. Nazlı karşındaki sırada oturmuş, ellerini bardağına sarmış.'],
      ['nazli', 'Komiser senden sonra beni çağırdı. Bir kere bile sesini yükseltmedi. Ben de yükseltmedim.', 'k3_hepsi'],
      ['nazli', 'Adımı söylemişsin. Komiser bana senin defterindeki harfi gösterdi. N.', 'k3_hepsi'],
      ['nazli', 'Komiser beni çağırdı, sordu, bıraktı. Sen bir şey söylememişsin herhalde. Teşekkür ederim.', 'k3_saat'],
      ['nazli', 'Akıllıca. İlk soruda susmak. Ben de yıllarca öyle yaptım.', 'k3_sus'],
      [N, 'Makine dairesinin kapısında Metin beliriyor. Yüzündeki isi silmiş, saçını düzeltmeye çalışmış.'],
      ['metin', 'Motoru polis mühürledi. Vapur bir süre buradan kıpırdamaz. Gel, bir çay koyayım sana.']],
      ipucu: 'Bu gece herkes bir şey borçlu. Kimin borcunu kabul ettiğin, kime yakın duracağını belirler.',
      choices: [
        { t: 'Metin’in çayını al, yanına geç.', to: 'c5f', set: 'v3_metin_cay', guven: { metin: +1 } },
        { t: 'Nazlı’nın karşısında kal.', to: 'c5f', set: 'v3_nazli_kal', guven: { nazli: +1 } }] },

    c5f: { set: 'vapur', mood: 'gece', on: ['metin', 'hayri'], lines: [
      ['metin', 'İki şeker. Bu sefer ben koydum. Kemal Usta’nınki kadar olmaz ama.', 'v3_metin_cay'],
      [N, 'Çayın sıcağı parmaklarına yayılıyor. Metin yanına oturup ellerini dizlerinin arasına sıkıştırıyor; gres izlerini saklamaya çalışıyor.', 'v3_metin_cay'],
      ['nazli', 'Sen hep böyle bakar mısın insanlara? Bir cümlenin içine bakar gibi?', 'v3_nazli_kal'],
      [N, 'Nazlı bardağını bırakıp ellerini kucağına koyuyor. Bir an, gerçekten cevabını bekliyormuş gibi görünüyor.', 'v3_nazli_kal'],
      [N, 'Kaptan Hayri köşkten iniyor. Mavi kaplı seyir defterini Komiser’e teslim ediyor, sonra bir an tereddüt edip geri istiyor; Komiser vermiyor.'],
      ['hayri', 'Kaptan olduğumdan beri o defteri kimseye vermedim. Neyse. Yazıyı bilirler.'],
      [N, 'Kaptan kasketini çıkarıp kalasın başında duruyor. Herkes inene kadar inmeyecek; bu vapurda kaptan en son iner.'],
      [N, 'Dışarıda ilk martılar uyanıyor. Köşkün korkuluğuna tek ayaklı bir martı konuyor; Fikret, bütün geceyi burada geçirmiş gibi tüylerini kabartıyor.']],
      ipucu: 'Bu vapurun biletsiz yolcusu da tanık. Ona nasıl davrandığın küçük bir şey, ama martılar unutmaz.',
      choices: [
        { t: 'Büfedeki son simitten bir parça kopar, Fikret’e at.', to: 'c5g', set: 'v3_fikret', guven: { fikret: +1 } },
        { t: 'Martıya bakma. Kalasın tahtaları arasında bir şey parlıyor.', to: 'c5g', set: 'v3_kalem' }] },

    c5g: { set: 'iskele', mood: 'safak', on: ['ece', 'hayri', 'nazli'], lines: [
      [N, 'Fikret simidi havada kapıp iskelenin çatısına konuyor. Kemal Usta “Bunu da yazarsın artık” diye mırıldanıyor.', 'v3_fikret'],
      [N, 'Nazlı’nın kalemi kalasın tahtaları arasına kaymış. Eğilip alıyorsun; dolma kalem, gövdesinde kazınmış iki harf var: R. E.', 'v3_kalem'],
      [N, 'Polis yolcuları kalastan tek tek indiriyor. Önce Fehime Teyze, filesini göğsüne bastırarak; sonra Bora, sonra Sevim Hanım.'],
      [N, 'Nazlı kalasın başında bir an duruyor ve sana dönüyor. “Dosyamı açtığın gece sayfaların sırası değişmişti” diyor. “Ben yine de sana emanet ettim. Bunu düşün.”', 'k1_dosya_bak'],
      [N, 'Nazlı kalasın başında bir an duruyor ve sana dönüyor. “Dosyama dokunmadın” diyor. “Yirmi yıldır kimse bana bu kadar saygı göstermedi. Garip bir gece.”', 'k1_dosya_kapali'],
      [N, 'Ece kalasın başında titriyor. Islak senaryosu koltuğunun altında, tek çizmesi elinde. Polis memuru kimliğini istiyor.'],
      ['ece', 'Benim montum güvertede kaldı. Böyle mi ineceğim? Fotoğrafçılar bekliyor, değil mi?'],
      [N, 'Kaptan Hayri hâlâ kalasın başında, herkesin inişini sayıyor. Senin sıran geldiğinde başıyla seni yanına çağırıyor.']],
      ipucu: 'Kalastan inerken yanında kimin olduğu, iskelede kimin fotoğrafının çekileceğini belirler.',
      choices: [
        { t: 'Montunu çıkar, Ece’nin omzuna at.', to: 'c6', set: 'v3_ece_mont', guven: { ece: +1 } },
        { t: 'Kaptan’ın yanına git.', to: 'c6b', set: 'v3_kaptan_yan' }] },

    c6b: { set: 'iskele', mood: 'safak', on: ['hayri'], lines: [
      ['hayri', 'Sen benden önce in, gazeteci. Ama inmeden bir şey söyleyeceğim.'],
      [N, 'Kaptan bir an elini omzuna koyuyor. Eli ağır ve soğuk; parmaklarında mürekkep lekesi var.'],
      ['hayri', 'Ne gördüysen yaz. Ama önce emin ol. Ben bir kere emin olmadan sustum; yirmi iki yıl sürdü.']],
      next: 'c6' },

    c6: { set: 'iskele', mood: 'safak', on: ['sevim', 'nazli', 'komiser'], son: true, lines: [
      [N, 'Şafakta Kadıköy iskelesinde herkes ifade için emniyete götürülmeyi bekliyor. Metin yanında; iki şekerli çayını avucunda tutuyorsun.', 'v3_metin_cay'],
      [N, 'Şafakta Kadıköy iskelesinde herkes ifade için emniyete götürülmeyi bekliyor. Nazlı bir adım yanında, sana bakmadan denize bakıyor.', 'v3_nazli_kal'],
      [N, 'İskelenin çatısında martılar bağrışıyor. Turnikelerin önünde bir simitçi tezgâhını kurmuş, ilk tepsiyi camekâna diziyor.'],
      [N, 'Cesedi kalastan indirirken Sevim Hanım’ın telefonu çalıyor. Açıp hoparlöre veriyor, sesi kimseden saklamıyor.'],
      [N, 'Avukat Suat Demirel konuşuyor: Cemal bugün imzalayacağı yeni vasiyetle her şeyini Rıza Erk Vakfı’na bırakacakmış. Mütevelli başkanı Nazlı Erk.'],
      [N, 'Ece montuna sarılıp kalası iniyor. Flaşlar patlıyor; fotoğraflarda yüzünün yarısı senin montunun yakasında.', 'v3_ece_mont'],
      [N, 'Avukat bir şey daha söylüyor: Cemal ona mühürlü bir zarf bırakmış. Üstünde “Bana bir şey olursa vapurdaki gazeteciye” yazıyormuş.'],
      [N, 'Nazlı’nın yüzü ilk kez kıpırdıyor. Elindeki defter kalasa düşüyor; sayfalar rüzgârda açılıyor.'],
      ['komiser', 'Gazeteci. Arabama binin. Bu zarfı birlikte açacağız.']],
      gelecek: 'Kadıköy Emniyeti’nde bir sorgu odası, bir manşet ve kapında gece yarısı bergamot kokan biri.' }
  }
};
