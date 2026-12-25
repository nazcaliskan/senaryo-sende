import { N } from '../_ortak.js';

// Yalı mı Yâr mı? · 1. Sezon · Bölüm 7: "Alev Gecesi" (2026-12 yeniden yazım)
// 00.01 yalı yanıyor (Tarabya yolundan Selim'in arabasıyla ya da yalının içinden) -> ilk arama -> hangi kapıdan -> holde Kenan'ın
// yedek anahtarı (soğuk: ateşten önce asılmış) -> nereye bakıyorsun -> BÜYÜK: yalnızca bir şey kurtarılır -> itfaiye amiri ->
// Komiser Tuncay; BİLGİ KIRILMASI: Hatice 22.30-00.40 hastanede değildi -> BÜYÜK: kimden şüphelendiğini yazdırıyorsun -> kanıt ->
// sabah 04.30 söndürülmüş evin içi (ara) -> 08.40 hastane: "Size bir şey itiraf edeceğim."
//
// Büyük kararlar (sonraki bölümler okur):
//   k7_kurtar_defter / k7_kurtar_portre / k7_kurtar_piyano / k7_kurtar_tapu (yalnızca k5_tapu_aile ile)
//   k7_suphe_hatice / k7_suphe_perihan / k7_suphe_bekir / k7_suphe_yok   komisere yazdırılan şüphe
// Ayrıca: h_kanit (komiser Şahin'in izine düştü; 9. bölümde Şahin erken yakalanır).
// Yalnızca bu bölümde: h_ara_*, h_giris_*, h_bak_*, h_amir_*, h_bos_zarf / h_bidon.

export const cast = {
  nevzat: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0xb9b6b0, ek: ['kravat', 'baston'] },
  perihan: { ad: 'Av. Perihan Sayar', renk: 0x2e3440, sac: 0x6e6862, ek: ['ceket', 'pantolon'] },
  komiser: { ad: 'Komiser Tuncay', renk: 0x2a3340, sac: 0x2a1c14, ek: ['ceket', 'biyik'] },
  doktor: { ad: 'Dr. Aylin', renk: 0xf2f4f6, sac: 0x2a1c14, ek: ['uzun'] },
  itfaiyeci: { ad: 'Amir Necmi', renk: 0x8a2a1a, sac: 0x3a2a20, ek: ['sapka', 'ceket', 'biyik'] }
};

export const bolum7 = {
  // GÖREVLER VE MİNİ OYUNLAR: h0 soğuk açılış · h3 kurtarma (süreli; varsayılan: defterler) · h7 komisere kanıt (kanıt; anahtar her yolda var)
  //   h9 yanmış salon (ara; yali plakası).
  start: 'h0',
  onceki: [
    ['Selim’le Tarabya’ya gittin. Babasının kasasını açtı.', 'k6_selim_dinle'],
    ['Perihan’a yapılan ödemelerin dekontlarını aldın.', 'k6_kasa_dekont'],
    ['Babaannenin Nevzat’a yazdığı mor mektupları aldın.', 'k6_kasa_mektup'],
    ['Selim’e kapıyı kapattın, gece yalıda kaldın.', 'k6_selim_sil'],
    ['Kenan bir not bıraktı: “Bekir’in senedini oku. Sigorta.”', 'k6_selim_sil'],
    ['Gece yarısını bir dakika geçerken yalının üst katından duman yükseldi.']],
  gorevler: [
    { id: 'y7_alev', ad: 'Alev gecesi', alt: 'Ev yanıyor. Bir şeyi kurtar, kimin yaktığını bul.',
      adimlar: [{ id: 'giris', ad: 'İçeri gir' }, { id: 'kurtar', ad: 'Bir şeyi kurtar' }, { id: 'kanit', ad: 'Komisere bir şey göster' }, { id: 'ic', ad: 'Sabah evin içine bak' }],
      gerek: 3, odul: { guven: { muzeyyen: +1 }, not: 'Babaannen uyandığında evi ilk senden duymak istedi.' } }],
  nodes: {
    h0: { set: 'yali', mood: 'yangin', soguk: true, lines: [
      [N, 'Yalının üst katındaki pencerelerden alevler dışarı taşıyor. Camlar bir bir patlıyor.'],
      [N, 'Avizenin kırk sekiz mumu hâlâ yerinde, salonun ortasında sallanıyor.'],
      [N, 'Birinin içeri girip bir şey çıkarması lazım. Yalnızca bir şey.']],
      next: 'h1' },

    h1: { set: 'bahce', bolum: 'Bölüm 7 · Alev Gecesi', mood: 'yangin', on: ['selim?k6_selim_dinle'], lines: [
      [N, 'Balıkçının motoru yalının iskelesine çarparak yanaşıyor. Selim halatı babaya atmadan iskeleye atlıyor, elini sana uzatıyor.', 'k6_selim_dinle'],
      [N, 'İskeleden bakınca yalı bir fener gibi yanıyor. Üst katın camları bir bir patlıyor, kıvılcımlar suya düşüp sönüyor.', 'k6_selim_dinle'],
      ['selim', 'İtfaiye gelmeden içeri girme. Duyuyor musun?', 'k6_selim_dinle'],
      [N, 'Kulübeden fırlayıp çıktığında üst kat çoktan turuncu. Duman bahçeye çöküyor, gözlerin yanıyor.', 'k6_gece_kulube'],
      [N, 'Salondan bahçeye kaçtığında merdivenin başı çoktan alev almış. Öksürükten nefes alamıyorsun.', 'k6_gece_salon'],
      [N, 'Komşuların ışıkları bir bir yanıyor. Yokuştan bir köpek havlıyor, sonra biri “İtfaiye!” diye bağırıyor.'],
      [N, 'Telefonun avucunda. Bir numarayı tuşlamaya vaktin var, belki iki.']],
      ipucu: 'İlk aradığın kişi bu gecenin ilk tanığı olur.',
      choices: [
        { t: '112’yi ara.', to: 'h1b', set: 'h_ara_itfaiye', toast: 'On iki dakika, dedi ses.' },
        { t: 'Hatice’yi ara.', to: 'h1b', set: 'h_ara_hatice', guven: { hatice: +1 } },
        { t: 'Perihan’ı ara.', to: 'h1b', set: 'h_ara_perihan' }] },

    h1b: { set: 'bahce', mood: 'yangin', on: [], lines: [
      [N, 'Görevli adresi bir kere soruyor, sonra “On iki dakika” diyor. On iki dakika bir evin yanması için çok uzun.', 'h_ara_itfaiye'],
      [N, 'Hatice ilk çalışta açıyor ama fısıldıyor: “Hanımım uyuyor, konuşamam.” Arkadan bir vapur düdüğü duyuluyor.', 'h_ara_hatice'],
      [N, 'Perihan ilk çalışta açıyor. Uyanık. Arkadan çalışan bir motorun sesi geliyor. “Neredesiniz?” diye önce o soruyor.', 'h_ara_perihan'],
      [N, 'Sonra 112’yi de arıyorsun. On iki dakika diyorlar.', '!h_ara_itfaiye'],
      [N, 'İtfaiyeyi beklersen yalının içindeki her şey yanacak. Komşulardan biri bahçe hortumunu açmış, su alevlere kadar bile ulaşmıyor.'],
      [N, 'Ön kapının camı kararmış. Mutfağın arka kapısı aralık duruyor. Salonun cam kapısının ardında piyano görünüyor.']],
      ipucu: 'Her kapının ardında başka bir iz var.',
      choices: [
        { t: 'Ön kapıyı anahtarla aç.', to: 'h2', set: 'h_giris_on', adim: 'y7_alev.giris', toast: 'Kilit tek tur kilitliydi. Çevresinde taze çizikler var.' },
        { t: 'Mutfağın aralık kapısından gir.', to: 'h2', set: 'h_giris_mutfak', adim: 'y7_alev.giris', toast: 'Kapı zorlanmamış. Yerde ıslak izler.' },
        { t: 'Salonun cam kapısını bir saksıyla kır.', to: 'h2', set: 'h_giris_cam', adim: 'y7_alev.giris', guven: { kenan: +1 }, toast: 'Elinin sırtı kesildi.' }] },

    h2: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Hol duman dolu. Bir elinle ağzını kapatıp eğilerek ilerliyorsun. Gözlerinden yaş akıyor, önünü zor görüyorsun.'],
      [N, 'Kapının yanındaki askıda Kenan’ın aylardır kayıp yedek anahtarı asılı. Biri geri getirmiş.'],
      [N, 'Anahtara dokunuyorsun. Metal soğuk. Bu sıcakta soğuk olduğuna göre ateşten çok önce asılmış.'],
      [N, 'Mutfaktan hole ıslak ayak izleri uzanıyor; yangın başlamadan önce biri buradan geçmiş.', 'h_giris_mutfak'],
      [N, 'Elinin kesiğinden kan damlıyor ama acıyı hissetmiyorsun.', 'h_giris_cam'],
      [N, 'Merdivenin başı yanıyor ama basamakların yarısı hâlâ sağlam. Mutfakta bir şey tıkırdıyor.']],
      ipucu: 'Önce nereye bakarsan onu görürsün. Gerisini ateş görür.',
      choices: [
        { t: 'Babaannenin odasına çık.', to: 'h2k', set: 'h_bak_yukari', guven: { muzeyyen: +1 } },
        { t: 'Mutfağa bak.', to: 'h2k', set: 'h_bak_mutfak', guven: { hatice: +1 } },
        { t: 'Bağır: “Kimse var mı?”', to: 'h2k', set: 'h_bak_ses' }] },

    h2k: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Merdivenin dibinden ince bir miyavlama geliyor. Hatice’nin kedisi Pamuk, korkudan piyanonun altına sinmiş.'],
      [N, 'Hatice o kediyi kırk yıl önceki Pamuk’un torununun torunu diye severdi. Her akşam mutfak kapısında bir tabak süt bekler.'],
      [N, 'Kediyi almak için piyanonun altına eğilmen lazım. Duman alçalıyor, her saniye daha az nefes var.']],
      ipucu: 'Kediyi kurtarmak sana birkaç saniyeye mal olur. Bırakırsan o saniyeler başka bir şeye kalır.',
      sure: 8,
      choices: [
        { t: 'Eğil, kediyi kucakla, bahçeye at.', to: 'h3', set: 'h_kedi', guven: { hatice: +1 }, toast: 'Pamuk çalıların arasına kaçtı.' },
        { t: 'Bırak. Kedi kendi yolunu bulur.', to: 'h3', set: 'h_kedi_yok', varsayilan: true, toast: 'Pamuk mutfağa doğru koştu.' }] },

    h3: { set: 'yali', mood: 'yangin', on: [], lines: [
      [N, 'Babaannenin odasının kapısı ardına kadar açık. Sandığın kapağı kalkık, defterler yere saçılmış. Biri bir şey aramış.', 'h_bak_yukari'],
      [N, 'Ocak düğmesi en kısıkta açık. Senin sıkıştırdığın düğme değil bu; biri yeniden açmış.', 'h_bak_mutfak'],
      [N, 'Arka kapının yanındaki taburenin minderi çökük. Biri burada oturup beklemiş.', 'h_bak_mutfak'],
      [N, 'Cevap gelmiyor. Ama iskeleden ışıksız, küçük bir motorun uzaklaşan sesi geliyor.', 'h_bak_ses'],
      [N, 'Tavandan bir kiriş çöküyor. Merdiven artık geçit vermiyor. Kıvılcımlar halının üstüne yağıyor.'],
      [N, 'Salona dönüyorsun. Avizenin kristalleri sıcaktan çatlıyor, her biri ayrı bir ses çıkarıyor.'],
      [N, 'Merdivenin dibinde babaannenin odadan düşen defterleri, duvarda dedenin portresi, köşede piyano duruyor.'],
      [N, 'Çalışma odasının çekmecesinde de tapu var.', 'k5_tapu_aile'],
      [N, 'Kolların yalnızca birini taşıyabilir.']],
      ipucu: 'Kurtardığın şey babaanneni, Hatice’yi ya da Kenan’ı sana bağlayacak. Geride kalanlar da bir şey söyleyecek.',
      sure: 15,
      choices: [
        { t: 'Babaannenin defterlerini yatak örtüsüne bohçala.', to: 'h4', set: 'k7_kurtar_defter', varsayilan: true, adim: 'y7_alev.kurtar', guven: { muzeyyen: +1 },
          buyuk: 'Yangından babaannenin defterlerini kurtardın. Portre ve piyano yandı.' },
        { t: 'Dedenin portresini duvardan indir.', to: 'h4', set: 'k7_kurtar_portre', adim: 'y7_alev.kurtar', guven: { hatice: +1 },
          buyuk: 'Yangından dedenin portresini kurtardın. Babaannenin defterleri küle döndü.' },
        { t: 'Piyanoyu tekerlekleriyle cam kapıya it.', to: 'h4', set: 'k7_kurtar_piyano', adim: 'y7_alev.kurtar', guven: { kenan: +1 },
          buyuk: 'Yangından piyanoyu kurtardın. Bekir’in teminatından geriye bir tek o kaldı.' },
        { t: 'Çalışma odasına koş, tapuyu al.', to: 'h4', if: 'k5_tapu_aile', set: 'k7_kurtar_tapu', adim: 'y7_alev.kurtar',
          buyuk: 'Yangından tapuyu kurtardın. Evin bütün hatırası yandı ama kâğıt elinde.' }] },

    h4: { set: 'bahce', mood: 'yangin', on: ['itfaiyeci'], lines: [
      [N, 'Defterleri yatak örtüsüne sarıp pencereden bahçeye atıyorsun. Sonra kendin de ortanca çalılarının üstüne atlıyorsun.', 'k7_kurtar_defter'],
      [N, 'Portreyi ön kapıdan çıkarırken çerçevenin bir köşesi kırılıyor. Yaldızlı parça cebinde kalıyor.', 'k7_kurtar_portre'],
      [N, 'Piyano cam kapının eşiğinden geçerken bir bacağı kırılıyor. Pirinç tekerleği yuvarlanıp ayağının dibinde duruyor.', 'k7_kurtar_piyano'],
      [N, 'Tapuyu gömleğinin içine sokup holden koşarak çıkıyorsun. Arkanda avize düşüyor.', 'k7_kurtar_tapu'],
      [N, 'İtfaiye sirenleri yokuştan iniyor. Hortumlar açılıyor, su yalının duvarlarına çarpıyor.'],
      [N, 'Selim yanına diz çöküp elini tutuyor. Hiçbir şey söylemiyor.', 'k6_selim_dinle'],
      ['itfaiyeci', 'Ben Amir Necmi. İçeride kimse var mı? Çabuk söyleyin.']],
      ipucu: 'Amire ne söylersen evin içinde onu arayacaklar.',
      choices: [
        { t: '“Ev boş. Herkes hastanede.”', to: 'h4x', set: 'h_amir_bos', toast: 'Amir başını salladı.' },
        { t: '“Babaannemin penceresi içeriden açılmış. Biri vardı.”', to: 'h4x', set: 'h_amir_ses', guven: { muzeyyen: +1 }, toast: 'Amir telsizine bir şey söyledi.' },
        { t: '“Ağabeyim olabilir. Kenan. Günlerdir kayıp.”', to: 'h4x', set: 'h_amir_kenan', guven: { kenan: +1 }, toast: 'İki itfaiyeci içeri koştu.' }] },

    h4x: { set: 'bahce', mood: 'yangin', on: ['itfaiyeci'], lines: [
      [N, 'Hortumların arasından yan yalının bahçesinde bir çocuk görüyorsun; pijamasının üstüne mont geçirmiş, telefonla çekiyor.'],
      [N, 'Annesi kolundan çekiyor ama çocuk telefonu bırakmıyor. “On bir buçuktan beri çekiyorum!” diye bağırıyor. “Önce iskelede biri vardı!”'],
      [N, 'Annesi özür diler gibi sana bakıyor. Kayıt hâlâ açık.']],
      ipucu: 'Bu çocuk bu geceyi senden önce görmüş. Videonun kimin elinde kalacağına sen karar ver.',
      choices: [
        { t: '“Videoyu bana gönderir misin? Baştan, hepsini.”', to: 'h4y', set: 'h_video_al' },
        { t: '“Sakın silme. Komisere göster.”', to: 'h4y', set: 'h_video_komiser', guven: { kenan: -1 } },
        { t: 'Annesine dön: “Çocuğu içeri alın, duman zehirli.”', to: 'h4y', set: 'h_video_yok', guven: { muzeyyen: +1 } }] },

    h4y: { set: 'bahce', mood: 'yangin', on: ['itfaiyeci'], lines: [
      [N, 'Video telefonuna düşüyor: on dört dakika. 23.52’de iskelede bir gölge eğiliyor; elinde dört köşe bir bidon var.', 'h_video_al'],
      [N, 'Çocuk başını sallayıp telefonu montunun cebine koyuyor. “Polise ben vereceğim” diyor, göğsünü gererek.', 'h_video_komiser'],
      [N, 'Annesi çocuğu içeri sürüklüyor. Kapı kapanırken çocuk bir kez daha bağırıyor: “Ama iskelede biri vardı!”', 'h_video_yok'],
      [N, 'Yokuşun başında bir arabanın farları sönüyor; motoru çalışır hâlde bekliyor.']], next: 'h4n' },

    h4n: { set: 'sokak', bolum: 'Yokuş · 00.30', mood: 'gece', on: ['nevzat'], lines: [
      [N, 'Yokuşun başında, sokak lambasının altında siyah bir araba duruyor. Farları kapalı, motoru çalışıyor.'],
      [N, 'Arka camı iniyor. Nevzat Arslan bastonunun başını iki eliyle tutmuş, yalıya bakıyor. Yüzü turuncu ışıkta yaşlı ve yorgun.'],
      [N, 'Akşam bahçe kapısında eşikte durmuştu. Şimdi yokuşun başında, arabasının içinde.', 'e_nevzat_esik'],
      [N, 'Direksiyonda uzun parmaklı yaşlı bir adam oturuyor. Vahap. Gazinonun merdiveninde Selim’e seslenen ses.', 'f_krupiye_sor'],
      [N, 'Direksiyonda uzun parmaklı yaşlı bir adam oturuyor. Selim’in yazdığı ad aklına geliyor: Vahap, babasının şoförü.', 'd_kupur_selim'],
      ['nevzat', 'Kimse yaralanmadı mı? Müzeyyen hastanede, değil mi?'],
      [N, 'Sesi sahiden telaşlı. Ama bu saatte burada ne aradığını söylemiyor.'],
      [N, 'Kül tablasında sigara izmaritleri birikmiş; kaç saattir beklediği belli değil.']],
      ipucu: 'Nevzat’ın burada olması bir şey anlatıyor. Ne anlattığını o söylemeyecek, sen soracaksın.',
      choices: [
        { t: '“Bu saatte burada ne arıyorsunuz?”', to: 'h4m', set: 'h_nevzat_sor', guven: { selim: +1 }, toast: 'Nevzat camı yarıya kadar kaldırdı.' },
        { t: '“Adamlarınızı çekin buradan.”', to: 'h4m', set: 'h_nevzat_suc', guven: { kenan: +1 }, toast: 'Nevzat kaşlarını kaldırdı.' },
        { t: 'Bir şey deme. Arkanı dön, bahçeye yürü.', to: 'h4m', set: 'h_nevzat_sirt', guven: { muzeyyen: +1 } }] },

    h4m: { set: 'sokak', mood: 'gece', on: ['nevzat'], lines: [
      ['nevzat', 'Hastaneden bir haber bekliyordum. Müzeyyen yarın sabah uyanacakmış. Buraya yangın için gelmedim.', 'h_nevzat_sor'],
      ['nevzat', 'Benim adamlarım yok evladım. Benim avukatlarım var. Yangın benim işim değil; ben kırk yıl bekledim, bir gecede yakmam.', 'h_nevzat_suc'],
      [N, 'Arkandan Nevzat’ın sesi geliyor: “Müzeyyen’e söyleyin, kâğıt bende.” Cam kalkıyor.', 'h_nevzat_sirt'],
      [N, 'Araba farlarını yakmadan yokuştan iniyor.'],
      [N, 'Cebindeki kol düğmesini avucunda sıkıyorsun. Üstündeki K harfi parmağına batıyor.', 'e_dugme_cep'],
      [N, 'Denizde, iskelenin açığında ışıksız bir tekne duruyor. Bir adam teknenin ucundan yalıya bakıyor. Yüzünü seçemiyorsun ama duruşunu tanıyorsun.'],
      [N, 'Tekneyi tanıyorsun: Yaşar’ın motoru. Akşam iskelenin önüne demirlemişti; şimdi ışıkları kapalı.', 'f_yasar_nobet']],
      ipucu: 'O teknede biri var. Seslenirsen gelir mi?',
      choices: [
        { t: 'İskeleye koş, bağır: “Kenan!”', to: 'h4z', set: 'h_kenan_bagir', guven: { kenan: +1 }, toast: 'Tekne motorunu çalıştırıp uzaklaştı.' },
        { t: 'Sus. Kim olduğunu görmesin.', to: 'h4z', set: 'h_kenan_sus', toast: 'Teknedeki adam bir süre daha bekledi.' }] },

    h4z: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'Teknenin açığından iskelenin ucuna bir şey sürükleniyor. Suyun üstünde bir pet şişe sallanıyor, kapağı sıkıca kapalı.'],
      [N, 'Şişeyi sudan çekiyorsun. İçinde katlanmış bir kâğıt var; Kenan’ın aceleyle yazılmış harfleri camdan okunuyor: “Ben yakmadım.”'],
      [N, 'Arkanda bahçe kapısından ayak sesleri geliyor. Komiser Tuncay, Sarıyer’deki gecenin aynı yorgun yüzüyle, bahçeye giriyor.']],
      ipucu: 'Kenan bunu sana yazdı. Kime göstereceğin, ona kimin inanacağını değiştirir.',
      choices: [
        { t: 'Kâğıdı şişeden çıkar, ceketinin iç cebine koy.', to: 'h5', set: 'h_not_cep', guven: { kenan: +1 } },
        { t: 'Şişeyi olduğu gibi komisere uzat.', to: 'h5', set: 'h_not_komiser', guven: { kenan: -1, hatice: +1 } },
        { t: 'Şişeyi yeniden suya bırak.', to: 'h5', set: 'h_not_su' }] },

    h5: { set: 'bahce', mood: 'yangin', on: ['itfaiyeci', 'komiser'], lines: [
      [N, 'Teknedeki adam elini kaldırıyor. Bir kere. Sonra Yaşar’ın motoru Rumeli kıyısına dönüyor.', 'h_kenan_bagir'],
      [N, 'Kâğıdı cebine koyduğunda komiser bahçenin ortasına varmış bile.', 'h_not_cep'],
      [N, 'Komiser şişeyi alıp fenerine tutuyor, kâğıdı okuyor, bir şey demeden poşete koyuyor.', 'h_not_komiser'],
      [N, 'Şişe akıntıya kapılıp karanlığa karışıyor. Arkandaki komiser hiçbir şey görmedi.', 'h_not_su'],
      ['itfaiyeci', 'Pencerenin mandalı kalkıkmış, doğru. Altında da kulübedeki merdiven duvara yaslı.', 'h_amir_ses'],
      ['itfaiyeci', 'Ağabeyiniz içeride değil. Ama odasındaki yatağın yastığı ıslak, biri yatmış.', 'h_amir_kenan'],
      ['itfaiyeci', 'Ev boşsa iyi. Ama iki odak var: biri üst katta, hanımefendinin odasında; biri mutfakta, ocağın arkasında.', 'h_amir_bos'],
      ['itfaiyeci', 'Kendiliğinden çıkan bir yangın iki yerden başlamaz.'],
      [N, 'Komiser Tuncay yanınıza geliyor; ceketinin omuzları kül içinde.'],
      ['komiser', 'Yine siz. Önce ağabeyiniz, şimdi eviniz.'],
      [N, 'Komiser yanmış pencerelere uzun uzun bakıyor. Sonra komşunun kapısındaki kameraya, yokuşa, iskeleye.'],
      ['komiser', 'Komşunun kapı kamerası yokuşu görüyor. Bahçeyi de denizi de görmüyor. Kim geldiyse denizden geldi ya da bahçeden.'],
      [N, 'Komiser telefonla hastaneyi arıyor. Kapattığında yüzü değişmiş.'],
      ['komiser', 'Hatice Hanım saat 22.30’da hemşireye “bir saate dönerim” deyip çıkmış. 00.40’ta dönmüş. Bütün gece babaannenizin başında değilmiş.'],
      [N, 'Hatice sana Kuzguncuk’ta olduğunu yazmıştı. Bunu yalnızca sen biliyorsun.', 'f_hatice_kuzguncuk']],
      next: 'h5k' },

    h5k: { set: 'bahce', mood: 'yangin', on: ['itfaiyeci'], lines: [
      [N, 'Kucağında hâlâ Hatice’nin kedisi var. Tüyleri is kokuyor; titremesi geçmiş.', 'h_kedi'],
      [N, 'Amir Necmi iskelenin altından bir kedi çıkarıyor. Tüyleri is içinde ama canlı. “Sizin mi?” diyor.', 'h_kedi_yok'],
      [N, 'Kedinin tasmasında Hatice’nin el yazısıyla bir ad var: Pamuk.']],
      ipucu: 'Hatice bu kediyi kırk yıllık bir kedinin torunu diye büyüttü. Bu gece kimin yanında uyuyacağı ona da bir şey söyler.',
      choices: [
        { t: 'Yan yalının çocuğuna ver: “Bu gece sende kalsın.”', to: 'h5l', set: 'h_kedi_komsu' },
        { t: 'Arabaya, kendi yanına al.', to: 'h5l', set: 'h_kedi_sende', guven: { muzeyyen: +1 } },
        { t: 'Fotoğrafını çekip Hatice’ye gönder: “Pamuk iyi.”', to: 'h5l', set: 'h_kedi_foto', guven: { hatice: +1 } }] },

    h5l: { set: 'bahce', mood: 'yangin', on: ['itfaiyeci'], lines: [
      [N, 'Çocuk kediyi montunun içine sokuyor, yalnızca başı dışarıda kalıyor. Annesi bu kez kızmıyor; kapıyı ikisine birden açıyor.', 'h_kedi_komsu'],
      [N, 'Pamuk arka koltukta bir battaniyenin üstüne kıvrılıyor ve gözlerini kapatıyor.', 'h_kedi_sende'],
      [N, 'Mesaj gidiyor. İki mavi tik çıkıyor, cevap gelmiyor. Hatice’nin telefonu açık, ama nerede olduğunu hâlâ bilmiyorsun.', 'h_kedi_foto'],
      [N, 'Komiser bahçenin ortasında, kâğıdı ve kalemi elinde, seni bekliyor. Kâğıdın üstünde şimdiden üç satır var.']],
      next: 'h6' },

    h6: { set: 'bahce', mood: 'yangin', on: ['komiser'], lines: [
      ['komiser', 'Size soruyorum. Bu evi yakacak biri aklınıza geliyor mu? Tutanağa ne derseniz onu yazarım.'],
      [N, 'Perihan’ın uyanık sesi ve çalışan motoru aklına geliyor.', 'h_ara_perihan'],
      [N, 'Kenan’ın notu aklında: “Sigorta.”', 'k6_selim_sil'],
      [N, 'Hatice’nin kimsenin bilmediği iki saati var.'],
      [N, 'Perihan bu akşam yokuşun dibindeydi. Bekir’in adamının gitmesini beklediğini söylemişti.', 'f_perihan_cam'],
      [N, 'Perihan bu akşam telefonunu açmamıştı. Arabası sahil yolundan Rumeli Hisarı’na doğru gitmişti.', 'f_perihan_ara'],
      [N, 'Cebindeki şişe kâğıdı aklında: “Ben yakmadım.” Kenan’ın yazısı.', 'h_not_cep'],
      [N, 'Komiser şişedeki kâğıdı poşete koymuştu. “Yakmayan adam neden denizden yazar?” diye sormuştu.', 'h_not_komiser'],
      [N, 'Komşunun oğlunun videosu telefonunda: 23.52, iskelede eğilen bir gölge, elinde bir bidon.', 'h_video_al'],
      [N, 'Bekir’in “Bekir Bey bugünü unutmadı” lafı kulağında.', 'k4_borc_kenan'],
      [N, 'Bekir senedine kefil olduğun gün bir hafta demişti. Hafta dolmadı; ama ev yandı.', 'k4_borc_ustlen'],
      [N, 'Komiser kalemini kâğıdın üstünde bekletiyor.']],
      ipucu: 'Yazdırdığın isim o kişinin kapısına polis götürür. Yanlış kişiyse sana kapısını bir daha açmayabilir.',
      choices: [
        { t: '“Hatice Kalfa. Neden saklandığını bilmek istiyorum.”', to: 'h7', set: 'k7_suphe_hatice', guven: { hatice: -2 }, toast: 'Komiser adı yazdı.',
          buyuk: 'Komisere Hatice’nin adını verdin. Bunu ondan duyacak.' },
        { t: '“Perihan Sayar. Bu gece uyanıktı, bir yerden dönüyordu.”', to: 'h7', set: 'k7_suphe_perihan', guven: { kenan: -1 }, toast: 'Komiser kaşlarını kaldırdı.',
          buyuk: 'Komisere Perihan Sayar’ın adını verdin. Avukatın artık polisin listesinde.' },
        { t: '“Kumkapı’dan Bekir. Adamı Şahin.”', to: 'h7', set: 'k7_suphe_bekir', guven: { kenan: +1 }, toast: 'Komiser bu adı ikinci kez yazdı.',
          buyuk: 'Komisere Bekir’in ve Şahin’in adını verdin. Bekir bunu duyacak.' },
        { t: '“Kimseyi suçlamam. Siz bulun.”', to: 'h7', set: 'k7_suphe_yok', guven: { hatice: +1, muzeyyen: +1 }, toast: 'Komiser defterini kapattı.',
          buyuk: 'Kimseyi suçlamadın. Kimin yaktığını bulmak polise kaldı.' }] },

    h7: { set: 'bahce', mood: 'yangin', on: ['komiser'], lines: [
      ['komiser', 'Elinizde bir şey var mı? Yoksa bu tutanak bir isimden ibaret kalır.'],
      ['komiser', 'Komşunun oğlu bana bir video verdi. İskelede biri var, ama yüzü yok. Bana yüz lazım.', 'h_video_komiser']],
      ipucu: 'Askıdaki soğuk anahtar her şeyden önce asılmıştı. Başka bir iz bulduysan onu da göster.',
      oyun: { tur: 'kanit', kim: 'komiser', soru: 'Komiser Tuncay’a ne gösteriyorsun?', esyalar: [
        { id: 'anahtar', ad: 'Askıdaki anahtar', t: 'Kenan’ın kayıp yedek anahtarı. Ateşten önce asılmış.', sonuc: 'dogru', tepki: 'Komiser anahtarı bir poşete koyuyor. “Bu anahtarı kim aldıysa kapıyı da o açtı.”' },
        { id: 'cakmak', delil: 'cakmak', ad: 'Kırmızı çakmak', sonuc: 'dogru', tepki: 'Komiser çakmağı ışığa tutuyor. “Kumkapı’da bir kahvenin adı yazıyor üstünde.”' },
        { id: 'iz', delil: 'iz43', ad: 'Ayak izi fotoğrafı', sonuc: 'dogru', tepki: 'Komiser fotoğrafa bakıyor. “Kırk üç. Sarıyer’deki iz.”' },
        { id: 'dekont', delil: 'dekont', ad: 'Perihan’ın dekontları', sonuc: 'yanlis', tepki: 'Komiser dekontlara bakıp geri veriyor. “Bunlar başka bir dosya. Yangını anlatmıyor.”' },
        { id: 'kul', ad: 'Bir avuç kül', sonuc: 'komik', tepki: 'Komiser külün rüzgârla dağılışını izliyor. “Teşekkürler.”' }],
        sonucMetni: { dogru: 'Komiser bir iz yakaladı.', yanlis: 'Komiser kâğıtları geri veriyor.', komik: 'Komiser hiçbir şey demiyor.' } },
      choices: [
        { t: 'Komiser izi yakaladı.', to: 'h8', sonuc: 'dogru', set: 'h_kanit', adim: 'y7_alev.kanit' },
        { t: 'Komiser eli boş kalktı.', to: 'h8', set: 'h_kanit_yok' }] },

    h8: { set: 'yali', bolum: '04.30 · Söndürülmüş ev', mood: 'gece', on: ['itfaiyeci'], lines: [
      [N, 'Sabaha karşı Amir Necmi seni evin içine alıyor. Duvarlar ayakta, mutfağın yarısı ve mahzen sağlam. Gerisi kömür.'],
      ['itfaiyeci', 'Ev ayakta, içi yok. Kırk yıl görmüş bir ev için bu az şey değil.'],
      [N, 'Salonun ortasında avizenin iskeleti yatıyor. Kırk sekiz mumun hepsi erimiş.'],
      [N, 'Piyanonun yeri boş. Portrenin yerinde duvarda açık renk bir dikdörtgen kalmış.'],
      [N, 'Mahzenin kapısı kararmış ama kilitli. Ateş aşağı inmemiş.'],
      [N, 'Bahçenin ucundaki kulübe ayakta. Döşemenin altındaki gümüşler, Hanımın evinden kurtulan tek şey olabilir.', 'e_gumus_sakla'],
      [N, 'Gümüş dolabı kömür olmuş. Şamdanların erimiş iskeleti rafa yapışmış.', 'e_gumus_birak'],
      [N, 'Bahçede kurtardığın şey bir branda altında duruyor. Üstüne çiy düşmüş.']], next: 'h8x' },

    h8x: { set: 'bahce', mood: 'safak', on: [], lines: [
      [N, 'Saat altı buçukta telefonun çalıyor. Dr. Aylin: “Babaanneniz gece bir ara uyandı. Pencereden Boğaz’a bakmak istedi; karşı kıyıda bir duman görmüş.”'],
      [N, '“Bana ‘Yalı mı?’ diye sordu” diyor doktor. “Ne diyeceğimi bilemedim. Sizi bekliyor.”']],
      ipucu: 'Babaannen o kıyıya kırk yıl baktı. Ona ne söyleneceği, seni nasıl karşılayacağını belirler.',
      choices: [
        { t: '“Söyleyin doktor. Ev yandı ama kimseye bir şey olmadı.”', to: 'h8y', set: 'h_dr_soyle', guven: { muzeyyen: +1 } },
        { t: '“Bir şey söylemeyin. Ben gelince anlatırım.”', to: 'h8y', set: 'h_dr_bekle' },
        { t: '“Karşı kıyıda bir mangal yanmış deyin.”', to: 'h8y', set: 'h_dr_yalan', guven: { muzeyyen: -1 } }] },

    h8y: { set: 'bahce', mood: 'safak', on: [], lines: [
      [N, 'Doktor bir süre susuyor, sonra “Peki” diyor. “Söylerim. Ama yanında biri olsun isterdim.”', 'h_dr_soyle'],
      [N, '“Bekler” diyor doktor. “Ama çok beklemez. Saatine bakıp duruyor.”', 'h_dr_bekle'],
      [N, 'Doktor gülmemek için öksürüyor. “Mangal” diyor. “Peki. Siz bilirsiniz.”', 'h_dr_yalan'],
      [N, 'Telefonda Hatice’den bir mesaj daha: “Nadide Hanım aradı. Polis gelmiş, kilitte çizik varmış. Kimse girememiş.”', 'f_nadide_polis'],
      [N, 'Telefonda Hatice’den bir mesaj daha: “Nadide Hanım bütün gece sandalyenin karşısında oturmuş. Kimse gelmemiş.”', 'f_nadide_bekle'],
      [N, 'Telefonda Hatice’den bir mesaj daha: “Sandık Nadide Hanım’ın salonunda. Rıfat Efendi’nin ne varsa yangından uzakta.”', 'f_nadide_tasi'],
      [N, 'Bahçe duvarının öbür yanından bir öksürük, ardından bir tepsinin tıkırtısı geliyor.']], next: 'h8k' },

    h8k: { set: 'bahce', mood: 'safak', on: [], lines: [
      [N, 'Yan yalının sahibi Ferit Bey bahçe duvarının üstünden bakıyor. Pijamasının üstünde bir palto, elinde bir tepsi poğaça.'],
      [N, 'Tepsiyi duvarın üstüne bırakıyor, sonra kendi duvarını gösteriyor: boyası kabarmış, sarmaşıklar kavrulmuş. “Sigorta kimin üstüne?” diye soruyor. “Benimkiler bilgi istiyor.”'],
      [N, 'Bekir’in senedindeki teminat yalının eşyalarıydı. Sigortalarının kime devredildiğini hâlâ tam bilmiyorsun.']],
      ipucu: 'Ferit Bey kırk yıllık komşu. Ona verdiğin kâğıt, ya da sözün, mahallede dolaşacak.',
      choices: [
        { t: 'Poliçenin numarasını ver: “Şirket arasın.”', to: 'h8l', set: 'h_komsu_police', guven: { kenan: -1 } },
        { t: '“Duvarınızı ben yaptırırım Ferit Bey. Söz.”', to: 'h8l', set: 'h_komsu_soz', guven: { muzeyyen: +1 } },
        { t: '“Avukatımız Perihan Hanım sizi arasın.”', to: 'h8l', set: 'h_komsu_avukat' }] },

    h8l: { set: 'bahce', mood: 'safak', on: [], lines: [
      [N, 'Ferit Bey numarayı gözlüğünü takıp telefonuna yazıyor. Bir saat sonra arıyor: şirket poliçenin bir bankaya devredildiğini söylemiş. Sesi bu kez soğuk.', 'h_komsu_police'],
      [N, 'Ferit Bey bir süre sana bakıyor, sonra elini duvarın üstünden uzatıyor. “Müzeyyen Hanım’ın torunusun” diyor. “Söz sözdür.”', 'h_komsu_soz'],
      [N, 'Ferit Bey kaşlarını kaldırıyor. “Avukat” diyor. “Kırk yıl komşuyuz, avukatla mı konuşacağız?” Tepsiyi yine de duvarda bırakıyor, poğaçalar hâlâ sıcak.', 'h_komsu_avukat'],
      [N, 'Bahçe kapısında bir arabanın sesi duyuluyor.']], next: 'h8b' },

    h8b: { set: 'bahce', bolum: 'Şafak', mood: 'safak', on: ['selim?k6_selim_dinle'], lines: [
      [N, 'Defterlerin yarısı ıslak. Sayfaları tek tek açıp çimenin üstüne seriyorsun. Babaannenin el yazısı, kırk yılın her yılı.', 'k7_kurtar_defter'],
      [N, 'Portrede dedenin yüzü isle kararmış. Mendilinle siliyorsun; gözleri çıkıyor, kızının gözleri.', 'k7_kurtar_portre'],
      [N, 'Piyanonun kapağını açıp bir tuşa basıyorsun. Ses çıkıyor. Akordu her zamankinden de bozuk ama çalıyor.', 'k7_kurtar_piyano'],
      [N, 'Tapuyu gömleğinin içinden çıkarıyorsun. Kenarları terden yumuşamış ama okunuyor: malik Rıfat.', 'k7_kurtar_tapu'],
      [N, 'Pamuk arabanın arka camından sana bakıyor, battaniyeyi tırmalayıp duruyor.', 'h_kedi_sende'],
      [N, 'Yan yalının penceresinde, çocuğun kucağında Pamuk var. Çocuk onun patisini kaldırıp sana el sallatıyor.', 'h_kedi_komsu'],
      [N, 'Hatice’den gece yarısı gelen cevap hâlâ ekranda: tek bir kalp.', 'h_kedi_foto'],
      [N, 'Kapıda kimse yok. Selim’in arabası gece hiç gelmedi; telefonun da sessiz.', 'k6_selim_sil'],
      [N, 'Selim termosla çay getiriyor. Nereden bulduğunu sormuyorsun.', 'k6_selim_dinle'],
      [N, 'Saat yediye geliyor. Bahçe kapısında bir taksi duruyor.']], next: 'h8c' },

    h8c: { set: 'bahce', mood: 'safak', on: ['perihan'], lines: [
      [N, 'Taksiden Perihan iniyor. Elinde iki karton bardak ve bir dosya var; saçı taranmış, makyajı yerinde; yangın gecesi uykusuz kalmış birine hiç benzemiyor.'],
      ['perihan', 'Haberi sabah radyoda duydum. Tapunuz bende, güvende. Bunu söylemek istedim.', 'k5_tapu_perihan'],
      ['perihan', 'Haberi sabah radyoda duydum. Tapu nerede? Söyleyin bana kurtuldu.', 'k5_tapu_aile'],
      ['perihan', 'Beni kovdunuz ama dosyanız hâlâ aklımda. Ölü adamın vekâletini polis sorarsa ne diyeceğinizi bilin.', 'k5_perihan_ifsa'],
      [N, 'Kahvelerden birini sana uzatıyor. Ellerinde is yok, ayakkabıları temiz.']],
      ipucu: 'Perihan’ın kahvesini almak bir şey söylemez. Ama ona ne anlatacağın söyler.',
      choices: [
        { t: 'Kahveyi al, gördüklerini anlat.', to: 'h9', set: 'h_perihan_anlat', guven: { kenan: +1 } },
        { t: 'Kahveyi alma: “Gece neredeydiniz?”', to: 'h9', set: 'h_perihan_sor', guven: { hatice: +1 }, toast: 'Perihan kahveyi geri çekti.' }] },

    h9: { set: 'yali', mood: 'gece', on: ['perihan?h_perihan_sor'], lines: [
      ['perihan', 'Bir müvekkilden dönüyordum. Gece yarısı. Avukatlık böyle.', 'h_perihan_sor'],
      [N, 'Perihan dosyasını kolunun altına sıkıştırıp gidiyor. Amir Necmi seni bir kez daha içeri çağırıyor.'],
      [N, 'Amir telsizle konuşmak için dışarı çıkıyor. Kömürleşmiş salon bir dakikalığına senin.']],
      ipucu: 'Ateşin yakmadığı yerlere bak. Bazı şeyler ateşten önce yerinden alınmış.',
      oyun: { tur: 'ara', soru: 'Yanmış salonda ateşten önce yerinden oynamış bir şey ara.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sol_pencere', ad: 'Karşı odanın penceresi', t: 'Karşı odadaki yarısı yanmış perdenin arkasında pencerenin mandalı içeriden kaldırılmış. Biri buradan dışarı çıkmış.' },
          { yer: 'parke', ad: 'Parke', t: 'Kömürleşmiş parkenin üstünde bir bidon kapağı duruyor. Erimemiş; ateşten sonra düşmüş.' },
          { yer: 'sandalye', ad: 'Kordon direği', t: 'Kordon direğinin dibinde yarısı yanmış bir zarf: mührü kırılmamış ama kenarından kesilmiş, içi boş.' },
          { yer: 'avize', ad: 'Perde saçağı', bos: true, t: 'Perde saçağı isten kararmış, perde yarıya kadar yanmış.' },
          { yer: 'sag_pencere', ad: 'Açık kapı', bos: true, t: 'Açık kapıdan Boğaz görünüyor. Bir vapur hiçbir şey olmamış gibi geçiyor.' }],
        sonucMetni: { tamam: 'Biri vasiyetin zarfını kesip içini almış. Sonra evi yakmış.', eksik: 'Kömürün içinde bir tek bidon kapağını buluyorsun.' } },
      choices: [
        { t: 'Kesilmiş vasiyet zarfını buldun.', to: 'h9x', sonuc: 'tamam', adim: 'y7_alev.ic', set: 'h_bos_zarf', guven: { muzeyyen: +1 } },
        { t: 'Bidon kapağını buldun.', to: 'h9x', set: 'h_bidon' }] },

    h9x: { set: 'bahce', mood: 'safak', on: [], lines: [
      [N, 'Hastaneye gitmeden önce kurtardığın şeye bir kez daha bakıyorsun.'],
      [N, 'Defterler çimenin üstünde kurumuş; sayfaları dalga dalga kabarmış, köşeleri kavrulmuş.', 'k7_kurtar_defter'],
      [N, 'Dedenin portresi duvara dayalı. Mendilinle sildiğin gözler sana bakıyor.', 'k7_kurtar_portre'],
      [N, 'Piyano çimlerin üstünde; Amir Necmi üstüne bir branda örtmüş.', 'k7_kurtar_piyano'],
      [N, 'Tapu yine gömleğinin içinde, göğsünde.', 'k7_kurtar_tapu'],
      [N, 'Taksi kapıda bekliyor, şoför kornaya bir kez basıyor.']],
      ipucu: 'Kurtardığın şeyi babaannen görmek isteyecek. Ya da görmemek.',
      choices: [
        { t: 'Yanına al. Babaanneme göstereceğim.', to: 'h10', if: '!k7_kurtar_piyano', set: 'h_esya_goster', guven: { muzeyyen: +1 } },
        { t: 'Amir Necmi’ye emanet et: “Akşama alırım.”', to: 'h10', set: 'h_esya_emanet' },
        { t: 'Hatice’ye yaz: “Kurtardığımı sana bırakıyorum. Sen sakla.”', to: 'h10', set: 'h_esya_hatice', guven: { hatice: +1 } }] },

    h10: { set: 'hastane', bolum: 'Hastane · 08.40', mood: 'safak', on: ['doktor', 'hatice?k7_suphe_yok'], son: true, lines: [
      [N, 'Sabah sekizi kırk geçe hastanedesin. Üstün başın is içinde, saçların kül kokuyor.'],
      [N, 'Asansörde bir hemşire sana bakıp burnunu kırıştırıyor, sonra “Geçmiş olsun” diyor. Haberi duymuşlar.'],
      [N, 'Hatice koridorda. Seni görünce bir adım geri çekiliyor. Komiser ona sormuş; adını kimin verdiğini biliyor.', 'k7_suphe_hatice'],
      [N, 'Hatice seni görünce koşup sarılıyor. Saçındaki külü koklayıp ağlıyor.', 'k7_suphe_yok'],
      [N, 'Dr. Aylin koridorda bekliyor: “İlacı bu sabah kestik. Uyandı. Sizi istiyor.”'],
      [N, 'Yoğun bakımdan normal odaya almışlar. Pencereden Boğaz görünmüyor, otopark görünüyor.'],
      [N, 'Babaannen yastıkların arasında, gözleri açık. Önce saçındaki külü görüyor, sonra yüzüne bakıyor.'],
      [N, 'Komodinde Nevzat’ın orkidelerinden biri bir su bardağının içinde duruyor. Hemşireler getirmiş olmalı.'],
      [N, 'Seni görünce ilk sözü “Ev ayakta mı?” oluyor. Başka bir şey sormuyor.', 'h_dr_soyle'],
      [N, 'Seni görünce gözlerini kapatıp açıyor. “Anlat” diyor. “Doktor bir şey söylemedi, yüzü söyledi.”', 'h_dr_bekle'],
      [N, '“Mangal mıymış?” diyor. Sesinde ince bir alay var. “Kırk yıl o kıyıya baktım evladım.”', 'h_dr_yalan'],
      [N, 'Getirdiğin şeyi komodinin yanına koyuyorsun. Babaannen gözünü ondan ayırmıyor.', 'h_esya_goster'],
      [N, 'Elini tutuyorsun. Sesi kısık ama net: “Size bir şey itiraf edeceğim.”']],
      gelecek: 'Gelecek bölümde: Kırk Yıllık İtiraf. 1984’ü bu sefer babaannenin gözünden oynayacaksın.' }
  }
};
