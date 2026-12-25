import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 3: "Bir Haftanın Sonu"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/GECE_KANON.md
// Dördüncü günden yedinci güne: duvardan gelen çizim, Salih'in banka cüzdanı, yirmi bir vuruşla açılan sürgü, Nermin'in odası,
// düğüm defteri, otuz yıl, gece bahçede Nermin, pazartesi için plan. Bitiş: imza sabahı Nermin otuz yıl sonra ilk kez salonda;
// herkes yukarıdayken aşağıda zil çalıyor, üçüncü basamakta yabancı bir ayakkabı izi; yokuşta Tayfun'un arabası (`son: true`).
// Bu bölümün cast'ı: nermin. Mekânlar: yali, mahzen, bahce, iskele, kuzguncuk_oda.
// Büyük kararlar: k3_sir_tut / k3_sir_feride / k3_sir_cik (c3, Nermin'e ne söz verdin),
//   k3_tapu_dur / k3_tapu_oyala / k3_tapu_bekle (c8, pazartesi sabahki imza).
// Okunanlar: k1_soz_*, k1_basamak_bas, k2_cevap_*, k2_mektup_*.

export const cast = {
  nermin: { ad: 'Nermin', renk: 0x5a4a5e, sac: 0xdcd8d2, ek: ['uzun'] }
};

export const bolum3 = { start: 'g3soguk',
  onceki: [
    ['Kutuya adını yazdın. Aşağıdaki kişi adını öğrendi.', 'k2_cevap_ad'],
    ['Kutuya “Sen kimsin?” yazdın.', 'k2_cevap_soru'],
    ['Kutuya hiçbir şey yazmadın.', 'k2_cevap_bos'],
    ['Salih’in kulübesindeki mektubu ona gösterdin.', 'k2_mektup_salih'],
    ['Salih’in kulübesindeki mektubu Kerem’e gönderdin.', 'k2_mektup_kerem'],
    ['Salih’in kulübesindeki mektubu gördün ve kimseye söylemedin.', 'k2_mektup_sakla'],
    ['Duvarın ardındaki ses adını söyledi: Nermin.']],
  gorevler: [
    { id: 'g3_hafta', ad: 'Bir haftanın sonu', alt: 'Pazartesi sabahı ev satılacak. Duvarın ardındaki kadın otuz yıldır bekliyor. Ne beklediğini öğren.',
      adimlar: [{ id: 'cuzdan', ad: 'Salih’in sırrını öğren' }, { id: 'kapi', ad: 'Duvardaki kapıyı aç' }, { id: 'defter', ad: 'Düğüm defterini gör' },
        { id: 'yil', ad: 'Otuz yılı sırala' }, { id: 'gece', ad: 'Nermin’le bahçeye çık' }], gerek: 3,
      odul: { not: 'İpucu: üçüncü basamak bir zil. Kim basarsa aşağıya geldiğini söyler.' } }],
  nodes: {
  g3soguk: { set: 'iskele', mood: 'safak', soguk: true, lines: [
    [N, 'Sabahın dördü. Kayıkhanenin iskelesinde biri oturmuş, çıplak ayaklarını suya sarkıtmış.'],
    [N, 'Doğuya bakıyor. Ama gün ağarmadan kalkıp gidecek; gözleri ışığa alışık değil.'],
    [N, 'Birkaç gün sonra aynı iskelede sen de yanında oturacaksın.']],
    next: 'c1' },

  c1: { set: 'yali', mood: 'gergin', bolum: 'Bölüm 3 · Bir Haftanın Sonu', on: ['salih'],
    tepki: [{ satir: 4, secenekler: [{ t: 'İnerim tabii.', y: 1, cevap: 'Sağ ol. Dönüşte simit al. İki tane.' }, { t: '(zarfı al)', y: 0 }, { t: 'Neden ben?', y: -1, cevap: 'Çünkü sen sormadan gidersin. Belki.' }] }],
    lines: [
    [N, 'Duvarın dibinden kayan kâğıdı kahvaltı masasında açıyorsun: kurşun kalemle çizilmiş bir mahzen planı. Arka duvarın ortasında bir kapı, kapının iç yüzünde bir sürgü var.'],
    [N, 'Altında tek satır: “Perşembe gece yarısı. Yirmi bir kere vur. Feneri getirme.”'],
    [N, 'Bugün salı. Pazartesiye altı gün var.'],
    [N, 'Kapıda Salih beliriyor. Elinde kahverengi bir zarf ve eski, yıpranmış bir banka cüzdanı var.'],
    ['salih', 'Dizlerim tutmuyor. Üsküdar’a, bankaya iner misin? Bu zarfı yatıracaksın. Kimse bir şey sormaz.'],
    ['salih', 'Ben otuz yıldır yatırıyorum. Kimse sormadı.'],
    ['salih', 'Mektubu gördün. Paranın nereye gittiğini de gör, ne olacak.', 'k2_mektup_salih'],
    ['salih', 'Telefonuna bakma ama. Bu iş telefonluk değil.', 'k2_mektup_kerem']],
    ipucu: 'Bir adamın parasını nereye götürdüğü, kimi koruduğunu söyler.',
    choices: [
      { t: 'Bankada cüzdanı aç, bir bak.', to: 'c1a', set: 'cuzdani_okudu', delil: 'banka', adim: 'g3_hafta.cuzdan' },
      { t: 'Bakmadan yatır. Salih’e güven.', to: 'c1b', set: 'cuzdana_bakmadi', guven: { salih: +1 } },
      { t: 'Zarfı Kerem’e göster, ne dersin diye sor.', to: 'c1c', set: 'kerem_ortak', guven: { kerem: +1, salih: -1 } }] },

  c1a: { set: 'sokak', on: [], lines: [
    [N, 'Bankanın sırasında cüzdanı açıyorsun. Otuz yıl, sayfa sayfa; her mevsim bir yatırım.'],
    [N, 'Hepsi aynı gün, aynı hesaba aktarılmış: Nermin Sabuncuzade adına, 1995’te açılmış bir hesap.'],
    [N, 'Gönderenin adı her seferinde aynı: Hamdi Halı, Kapalıçarşı.'],
    [N, 'Salih kayıp bir kıza otuz yıldır para yatırıyor. Feride’nin halısının parası.']],
    next: 'g3vapur' },

  c1b: { set: 'sokak', on: [], lines: [
    [N, 'Zarfı memura uzatıyorsun. Memur cüzdanı açıp hesabı yazıyor, gözünü bile kaldırmıyor.'],
    [N, 'Ekranı bir an sana dönük kalıyor. Hesabın sahibi: Nermin Sabuncuzade.'],
    [N, 'Bakmadan yatıracaktın. Ama bazı şeyler insanın gözüne kendiliğinden giriyor.']],
    next: 'g3vapur' },

  c1c: { set: 'sokak', on: ['kerem'], lines: [
    [N, 'Kerem’le iskele meydanında buluşuyorsun. Cüzdanı açınca yüzü değişiyor.'],
    ['kerem', 'Nermin Sabuncuzade adına hesap. Otuz yıl. Kayıp bir kıza para yatırılmaz ki. Ölüye de yatırılmaz.'],
    ['kerem', 'Ya bu adam deli, ya da kız... Neyse. Ben bunu görmedim.'],
    [N, 'Ama gördü. Gözlerini cüzdandan alamıyor.']],
    next: 'g3vapur' },
  // Eklenen sahne (gündelik): Üsküdar iskelesinde kedi sepeti.
  g3vapur: { set: 'sokak', on: [], soru: 'Kedi sepetini ne yapacaksın?', lines: [
    [N, 'Dönüşte Üsküdar iskelesinde, elinde iki simit, motoru bekliyorsun. Salih iki tane demişti.'],
    [N, 'Yaşlı bir kadın kedi sepetini kucağına tutuşturuyor. Bilet almaya gidiyor, “Bir dakika” diyor.'],
    [N, 'Sepetin içinden turuncu bir kedi sana bakıp homurdanıyor. Motor iskeleye yanaşıyor, kadın gişe kuyruğunda hâlâ üçüncü sırada.'],
    [N, 'Bir sonraki motor kırk dakika sonra.']],
    ipucu: 'Bir dakika bazen bir dakika değildir.',
    choices: [
      { t: 'Kediyle bekle. Motor gitsin.', to: 'g3vapur2', set: 'g3_kedi' },
      { t: 'Sepeti yanındaki adama ver, motora koş.', to: 'g3vapur2', set: 'g3_kostu' }] },
  g3vapur2: { set: 'iskele', on: ['salih'], lines: [
    [N, 'Kadın döndüğünde motor çoktan gitmiş. Sana bir simit daha alıyor, teşekkür olsun diye. Artık üç simitin var.', 'g3_kedi'],
    [N, 'Kırk dakika geç dönüyorsun. Salih iskelede oturmuş, saatine bakmıyor. Üç simidi görünce bir tanesini alıp ikiye bölüyor.', 'g3_kedi'],
    ['salih', 'Üçüncüsü onun. Akşam tepsiye koyarız.', 'g3_kedi'],
    [N, 'Motorun kapısı kapanırken arkana bakıyorsun. Adam sepeti iki eliyle tutmuş, kedi ona tıslıyor, kadın kuyruktan bağırıyor.', 'g3_kostu'],
    [N, 'Erken dönüyorsun. Salih simitleri alıp birini sana veriyor, birini cebine koyuyor. “Aşağıya” diyor.', 'g3_kostu']],
    next: 'c1d' },

  c1d: { set: 'iskele', bolum: 'Çarşamba', on: ['salih'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Ben tutarım.', y: 1, cevap: 'Tut. Sağlam tut.' }, { t: '(menteşeyi tut)', y: 0 }, { t: 'Bu kadar uğraşma.', y: -1, cevap: 'Kapı gıcırdarsa duyarlar.' }] }],
    lines: [
    [N, 'Çarşamba sabahı Salih kayıkhanenin demir kapısının menteşelerini yağlıyor. Sen kapıyı tutuyorsun.'],
    ['salih', 'Bu kapı otuz yıldır gıcırdamadı. Ben bırakmadım.'],
    [N, 'Yağ şişesini bırakıp beyaz kayığın kenarına oturuyor. Uzun süre suya bakıyor.'],
    ['salih', 'O gece fırtına vardı. Rüştü Bey bağırıyordu. Nermin Hanım bahçeye kaçtı, ben de kulübedeydim.'],
    ['salih', 'Babamın feneriyle tezgâhı mahzene taşıdık. Sabaha kadar. Kayıkhanenin kapısını ben açık bıraktım; denize düştü sansınlar diye.'],
    [N, 'Salih avuçlarına bakıyor. Bir şey daha söyleyecek, söylemiyor.']],
    ipucu: 'Salih ilk kez konuşuyor. Soracağın soru, onun ne kadarını söyleyeceğini belirler.',
    choices: [
      { t: '“Polis seni üç gün tuttu. Neden söylemedin?”', to: 'c1e', set: 'polisi_sordu' },
      { t: '“Onu sevdin mi, Salih Usta?”', to: 'c1e', set: 'sevdi_mi', guven: { salih: -1 } },
      { t: 'Bir şey sorma. Yanına otur.', to: 'c1e', set: 'yanina_oturdu3', guven: { salih: +1 } }] },

  c1e: { set: 'iskele', on: ['salih'], lines: [
    ['salih', 'Söyleseydim onu çıkarırlardı. Babasına verirlerdi. Üç gün ne ki? Üç gün geçer.', 'polisi_sordu'],
    [N, 'Salih sana bakıyor; ilk kez gözünü kaçırmadan. Sonra yüzünü suya çeviriyor.', 'sevdi_mi'],
    ['salih', 'Ben bahçıvanın oğluyum {kh}. Bahçıvanın oğlu sevmez. Su verir.', 'sevdi_mi'],
    [N, 'Yanına oturuyorsun. Kayık hafifçe sallanıyor. Bir süre ikiniz de konuşmuyorsunuz.', 'yanina_oturdu3'],
    ['salih', 'Babam da böyle otururdu. Konuşmadan. İyi bir şeydir bu.', 'yanina_oturdu3'],
    [N, 'Kalkarken dizlerini ovuşturuyor, sonra kayıkhanenin kapısını yavaşça, sessizce kapatıyor.']],
    next: 'c2' },

  c2: { set: 'yali', bolum: 'Perşembe', on: ['feride'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Yalnız değilim.', y: 1, cevap: 'Biliyorum. Ondan korkuyorum ya.' }, { t: '(gülümse)', y: 0 }, { t: 'Merak etme.', y: -1, cevap: 'Etmiyorum. Pencerede oturuyorum, o kadar.' }] }],
    lines: [
    [N, 'Perşembe akşamı Feride bahçe duvarının üstünden sesleniyor. Elinde bir fener var.'],
    ['feride', 'Bu gece yalnız inme. Yüzünden belli, ineceksin.'],
    ['feride', 'Bu feneri al. Yakmasan da al. Ben yakarım; benim pencereden görünüyor. İki kere yakıp söndürürsem gel demektir.'],
    [N, 'Feneri alıyorsun. Feride’nin parmakları elinde bir an fazla kalıyor.'],
    ['feride', 'Bir şey olursa bağır. Otuz yıldır kimse bu evde bağırmadı.']],
    ipucu: 'Feride’ye ne kadarını anlatırsan, o gece pencerede o kadar uyanık kalır.',
    choices: [
      { t: '“Aşağıda biri var Feride. Bu gece göreceğim.”', to: 'c2b', set: 'feride_bildi', guven: { feride: +1 } },
      { t: '“Sadece bakacağım. Merak etme.”', to: 'c2b', set: 'feride_yari' },
      { t: 'Feneri geri ver: “İstemem. Kendi başıma.”', to: 'c2b', set: 'feride_ret', guven: { feride: -1 } }] },

  c2b: { set: 'yali', mood: 'gece', on: [], lines: [
    [N, 'Feride bir süre yüzüne bakıyor, sonra başını sallıyor. “Biliyordum” demiyor, ama gözü diyor.', 'feride_bildi'],
    [N, 'Feride inanmıyor ama soru da sormuyor. Duvarın üstünden iniyor.', 'feride_yari'],
    [N, 'Feride feneri geri alıyor. Kırılmış; saklamaya da çalışmıyor.', 'feride_ret'],
    [N, 'Gece yarısına beş kala mahzendesin. Üçüncüyü atlayıp iniyorsun. Arka duvarın önünde duruyorsun.'],
    [N, 'Parmak boğumlarını taşa koyuyorsun. Bir, iki, üç... Aşağıdan duyduğun ritmi, aynı aralıkla, yirmi bire kadar vuruyorsun.'],
    [N, 'Sessizlik. Sonra taşın içinde metal bir ses: bir sürgü yavaşça çekiliyor.'],
    [N, 'Duvarın bir parçası içeri doğru açılıyor. Taş kaplanmış, tahta bir kapı bu.']],
    next: 'c3' },

  c3: { set: 'mahzen', mood: 'gece', on: ['nermin'], delil: 'surgu', adim: 'g3_hafta.kapi',
    tepki: [{ satir: 2, secenekler: [{ t: 'Merhaba Nermin.', y: 1, cevap: 'Merhaba. Sesin duvarın arkasından daha ince.' }, { t: '(kıpırdama)', y: 0 }, { t: 'Sen… gerçek misin?', y: -1, cevap: 'Otuz yıldır ben de aynı şeyi soruyorum.' }] }],
    lines: [
    [N, 'Kapının ardında mumla aydınlanan küçük, taş bir oda. Bir dokuma tezgâhı, bir yatak, duvarlarda üst üste halılar.'],
    [N, 'Tezgâhın önünde ince, uzun bir kadın ayakta duruyor. Saçları bembeyaz, yüzü yaşından genç. Gözlerini kısmış, mum bile ona fazla geliyor.'],
    ['nermin', 'Yeni bekçi. Gel. Kapıyı arkandan çek.'],
    ['nermin', '{ad}. Adını kutuya yazmıştın. Kalemle yazılmış bir ad, otuz yılda gelen ilk yeni şeydi.', 'k2_cevap_ad'],
    ['nermin', 'Kim olduğumu sormuştun. Artık görüyorsun.', 'k2_cevap_soru'],
    ['nermin', 'Boş kâğıt göndermiştin. Ben de boş kâğıda bakıp bütün gün senin kim olduğunu düşündüm.', 'k2_cevap_bos'],
    [N, 'Sesi duvarın arkasındaki gibi alçak. Ama şimdi bir yüzü var.']],
    ipucu: 'Otuz yıldır kimse ona dokunmadı, kimse ona yaklaşmadı.',
    choices: [
      { t: 'Elini uzat.', to: 'c3b', set: 'nermin_el' },
      { t: 'Mumu gözlerinden uzağa çek.', to: 'c3b', set: 'mum_cek', guven: { nermin: +1 } },
      { t: 'Kapının yanında, bir adım geride dur.', to: 'c3b', set: 'geri_dur' }] },

  c3b: { set: 'mahzen', mood: 'gece', on: ['nermin'], soru: 'Nermin’e ne söz vereceksin?', lines: [
    [N, 'Elini uzatıyorsun. Nermin ona bir süre bakıyor, sonra iki parmağının ucuyla avucuna dokunuyor. Hemen çekiyor.', 'nermin_el'],
    [N, 'Mumu tezgâhın arkasına çekiyorsun. Nermin’in kaşları gevşiyor. “Sağ ol” diyor, “Salih hiç akıl etmez.”', 'mum_cek'],
    [N, 'Kapının yanında kalıyorsun. Nermin bunu fark ediyor, omuzları biraz iniyor.', 'geri_dur'],
    ['nermin', 'Babam imzamı taklit etti, evi satacaktı. Borcu vardı. Ben de bir hafta saklanırsam satamaz diye düşündüm. Salih yirmi yaşındaydı, tezgâhı buraya o taşıdı.'],
    ['nermin', 'Bir hafta dedim. Sonra babam aradı, aradı. Sonra öldü. Sonra yukarısı korkunç bir yer oldu.'],
    ['nermin', 'Pazartesi satılırsa beton dökecekler. Kerem Bey’in telefonundan duydum, piyanonun teli her şeyi getirir.'],
    [N, 'Elleri titremiyor. Bir şey isteyecek; ama istemeyi unutmuş biri gibi duruyor.']],
    ipucu: 'Bu söz otuz yılın sonunu değiştirecek. Saklamak, birini çağırmak, kapıyı açmak: üçü de başka bir hayat.',
    choices: [
      { t: '“Kimseye söylemeyeceğim. Söz.”', to: 'c4', set: 'k3_sir_tut', guven: { nermin: +1, salih: +1, saklama: +1 },
        buyuk: 'Nermin’e sırrını saklayacağına söz verdin.' },
      { t: '“Feride otuz yıldır pencerede seni bekliyor. Ona söyleyeyim.”', to: 'c4', set: 'k3_sir_feride', guven: { feride: +1, kuzen: +1 },
        buyuk: 'Nermin’e Feride’yi getireceğini söyledin.' },
      { t: '“Çık buradan. İmzanın sahte olduğunu ispatlarız.”', to: 'c4', set: 'k3_sir_cik', guven: { nermin: -1 },
        buyuk: 'Nermin’e saklanmayı bırakmasını söyledin.' }] },

  c4: { set: 'mahzen', mood: 'gece', on: ['nermin'], delil: 'dugum_defteri', adim: 'g3_hafta.defter', lines: [
    [N, 'Nermin bir an gözlerini kapatıyor. Sonra tezgâhın yanındaki defteri sana uzatıyor.', 'k3_sir_tut'],
    ['nermin', 'Salih de böyle demişti. Otuz yıl tuttu. Sen bir hafta tut, yeter.', 'k3_sir_tut'],
    [N, 'Nermin’in yüzünde bir şey kıpırdıyor. “Küçük Feride” diyor kendi kendine.', 'k3_sir_feride'],
    ['nermin', 'Ona söyle. Ama buraya getirme. Daha değil. Önce ben hazır olayım.', 'k3_sir_feride'],
    [N, 'Nermin bir adım geri çekiliyor, sırtını tezgâha dayıyor.', 'k3_sir_cik'],
    ['nermin', 'İspatlarız, diyorsun. Otuz yıl önce de herkes öyle dedi. Sonra Salih’i karakola götürdüler.', 'k3_sir_cik'],
    [N, 'Defter kalın, sayfaları halı ipliğiyle dikilmiş. Her gün için bir çentik, her halı için bir sayfa.'],
    ['nermin', 'Her sıranın sonunda kirkitle yirmi bir kere vururum. Bunu bana Sevim abla öğretti, Feride’nin annesi. “Yirmi bir vuruş, düğüm otursun” derdi.'],
    [N, 'Kirkiti tezgâhın kenarına bırakıp duvardan inen ince teli gösteriyor.'],
    ['nermin', 'Sonra teli çekerim. Yukarıda nota çalar. Buradayım demek. Salih duyar, sabah tepsi gelir.']],
    next: 'g3sira' },

  // Mini oyun (sıra): otuz yıl.
  g3sira: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin defterin sayfalarını çeviriyor, her yılı bir cümleyle anlatıyor. Sırası karışıyor; sen düzeltiyorsun.']],
    ipucu: 'Önce bir imza vardı. Sonra her şey ondan çıktı.',
    oyun: { tur: 'sira', soru: 'Nermin’in otuz yılını sırala.', hata: 3, kartlar: [
      'Babası imzasını taklit ediyor.', 'Salih tezgâhı mahzene taşıyor.', 'Bir hafta bitiyor, Nermin çıkmıyor.',
      'Salih ilk halıyı Kapalıçarşı’ya götürüyor.', 'Babası ölüyor.', 'Mahkeme gaiplik kararı veriyor.'] },
    choices: [
      { t: 'Otuz yılı sıraladın.', to: 'c5', sonuc: 'dogru', set: 'yil_dogru', adim: 'g3_hafta.yil', guven: { nermin: +1 } },
      { t: 'Yılları kabaca topladın.', to: 'c5', set: 'yil_karisik' }] },

  c5: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    ['nermin', 'Benden iyi biliyorsun. Ben artık hangi yıl hangisiydi, karıştırıyorum.', 'yil_dogru'],
    ['nermin', 'Sıra önemli değil. Hepsi oldu.', 'yil_karisik'],
    [N, 'Mum kısalıyor. Nermin tezgâhın başına oturup kirkiti eline alıyor.'],
    ['nermin', 'Üçüncü basamağı sordun mu kendine? Babam beni o basamakta kolumdan tuttu. İmza atmam için. O günden beri basamıyorum.'],
    ['nermin', 'Basamağa bastın. Zil çaldı. Ben babam geldi sandım. Bütün gece tezgâhın altında oturdum.', 'k1_basamak_bas'],
    [N, 'Kirkiti tezgâha vuruyor. Bir, iki... Yirmi bir. Yukarıda, salonda, nota çalıyor.']],
    ipucu: 'Otuz yıldır bu odadan yalnızca geceleri çıkıyor. Ona dışarıyı nasıl anlattığın önemli.',
    choices: [
      { t: '“Cumartesi gece bahçeye birlikte çıkalım.”', to: 'c5r', set: 'bahce_davet', adim: 'g3_hafta.gece', guven: { nermin: +1 } },
      { t: '“Yukarıda hava nasıl, sana her sabah yazarım.”', to: 'c5r', set: 'hava_soz', guven: { nermin: +1 } },
      { t: 'Bir şey söyleme. Kapıyı arkandan kapat.', to: 'c5r', set: 'kapiyi_kapadi' }] },

  c5r: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    ['nermin', 'Bahçeye her gece çıkarım zaten. Ama hep yalnız. Peki. Cumartesi.', 'bahce_davet'],
    ['nermin', 'Salih yalnızca “AÇIK” ya da “KAPALI” yazar. Sen uzun yaz. Bulutları da yaz.', 'hava_soz'],
    [N, 'Kapıyı arkandan kapatırken sürgünün yerine oturduğunu duyuyorsun. Nermin bir şey söylemedi; sen de söylemedin.', 'kapiyi_kapadi'],
    [N, 'Merdivende, üçüncü basamağın önünde duruyorsun. Aşağıda tezgâh yeniden çalışmaya başlıyor.'],
    [N, 'Yukarı çıktığında salonun penceresinden yan eve bakıyorsun. Feride’nin penceresinde fener iki kere yanıp sönüyor.']],
    next: 'g3tebesir' },
  // Eklenen sahne (gizem): bahçe duvarında mavi tebeşir.
  g3tebesir: { set: 'bahce', mood: 'gece', on: [], soru: 'Duvardaki işareti ne yapacaksın?', lines: [
    [N, 'Feride’nin işaretine bakmak için bahçeye çıkıyorsun. Kayıkhanenin duvarında, diz hizasında, yeni bir şey var.'],
    [N, 'Mavi tebeşirle çizilmiş küçük bir daire. Yanında bir sayı: 3,20. Bir mimar ölçüsü gibi.'],
    [N, 'Tebeşir tozu hâlâ duvarın dibinde. Birkaç saat önce çizilmiş.'],
    [N, 'Bu akşam yalıya kimse gelmedi. Kayıkhanenin kapısı da kilitliydi.']],
    ipucu: 'Bir işaret, bırakanın geri döneceği yeri gösterir.',
    choices: [
      { t: 'Avucunla sil.', to: 'g3tebesir2', set: 'g3_sildi' },
      { t: 'Telefonla fotoğrafını çek, olduğu gibi bırak.', to: 'g3tebesir2', set: 'g3_foto' }] },
  g3tebesir2: { set: 'bahce', mood: 'gece', on: [], lines: [
    [N, 'Daire avucunun altında dağılıyor. Elin maviye boyanıyor. Sabah Salih elini görse soracak.', 'g3_sildi'],
    [N, 'Flaş patlıyor. Fotoğrafta daire, sayı ve duvarın dibinde bir ayakkabı ucunun izi çıkıyor. Büyük bir erkek ayakkabısı.', 'g3_foto'],
    [N, 'Kayıkhanenin içinden su sesi geliyor. Kayık değil; bir şey suyu hafifçe itiyor.']],
    next: 'c6' },

  c6: { set: 'kuzguncuk_oda', bolum: 'Cuma', on: ['feride'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Her gece mi?', y: 1, cevap: 'Her gece. Otuz yıl.' }, { t: '(otur)', y: 0 }, { t: 'Uyusana biraz.', y: -1, cevap: 'Uyursam kaçırırım.' }] }],
    lines: [
    [N, 'Cuma sabahı Feride kapısını açıyor. Gözlerinin altı mor; bütün gece pencerede oturmuş.'],
    ['feride', 'Mahzenin ışığı yarım saat yandı. Sonra söndü. Sonra yukarıda nota çaldı. Her gece olduğu gibi.'],
    ['feride', 'Ama bu sefer sen aşağıdaydın. Ne gördün?']],
    route: [['k3_sir_feride', 'c6f'], ['k3_sir_tut', 'c6t'], ['', 'c6c']] },

  c6f: { set: 'kuzguncuk_oda', on: ['feride'], lines: [
    [N, 'Anlatıyorsun. Feride bir kere bile sözünü kesmiyor. Sonunda fincanı elinden kayıyor, kırılmıyor ama kahve halıya dökülüyor.'],
    ['feride', 'Yaşıyor. Otuz yıldır. Benden on bir metre ötede.'],
    ['feride', 'Beni sordu mu? Şarkıyı sordu mu?'],
    [N, '“Seni sordu” diyorsun. “Ama henüz hazır değil.” Feride başını sallıyor, ağlamıyor. Ağlamamayı otuz yılda öğrenmiş.']],
    ipucu: 'Feride’ye bir şey vermek için bir şey beklemek gerekir mi?',
    choices: [
      { t: '“Akşam tepsiye bir not koy. Ben indiririm.”', to: 'g3mesaj', set: 'feride_not', guven: { feride: +1, nermin: +1 } },
      { t: '“Biraz bekle. O çağıracak.”', to: 'g3mesaj', set: 'feride_bekle' }] },

  c6t: { set: 'kuzguncuk_oda', on: ['feride'], lines: [
    [N, 'Söz verdin. “Bir şey görmedim” diyorsun. “Eski bir dokuma tezgâhı. Toz.”'],
    ['feride', 'Toz için yarım saat mum yakılmaz.'],
    [N, 'Feride kapıyı yavaşça kapatıyor. Yüzüne değil, yalıya bakarak.'],
    ['feride', 'Peki. Ben de otuz yıldır bir şey görmedim zaten.']],
    ipucu: 'Bir sırrı tutmanın bedelini bazen sırrın sahibi değil, başkası öder.',
    choices: [
      { t: 'Kapıyı tut: “Feride, bekle. Biraz zaman ver.”', to: 'g3mesaj', set: 'feride_zaman', guven: { feride: +1 } },
      { t: 'Bırak, kapansın.', to: 'g3mesaj', set: 'feride_kapandi', guven: { feride: -1 } }] },

  c6c: { set: 'kuzguncuk_oda', on: ['feride'], lines: [
    [N, '“Aşağıda biri var” diyorsun. “Nermin. Ona dışarı çık dedim, çıkmadı.”'],
    ['feride', 'Nermin… Yaşıyor mu? Yani gerçekten?'],
    [N, 'Feride sandalyeye çöküyor. Bir süre konuşamıyor.'],
    ['feride', 'Onu çıkarmaya çalışma. Kapıyı zorlayan herkes o kapıyı biraz daha kalınlaştırır.']],
    ipucu: 'Feride’nin otuz yıldır pencereden öğrendiği bir şey var.',
    choices: [
      { t: '“Haklısın. Zorlamam.”', to: 'g3mesaj', set: 'feride_hakli', guven: { feride: +1, nermin: +1 } },
      { t: '“Pazartesi satılırsa zorlamak zorunda kalacağız.”', to: 'g3mesaj', set: 'feride_zorla' }] },

  // Mini oyun (sohbet): cumartesi Kerem yazıyor.
  g3mesaj: { set: 'yali', bolum: 'Cumartesi', on: [], lines: [
    [N, 'Cumartesi öğlen telefon titriyor. Kerem.']],
    ipucu: 'Kerem’in de bir derdi var. Ona nasıl cevap verdiğin, pazartesi sabahı yanında kimin duracağını değiştirir.',
    oyun: { tur: 'sohbet', kim: 'kerem', soru: 'Kerem yazıyor.', akis: [
      ['kerem', 'tayfun bey yarın akşam iniyor'],
      ['kerem', 'alıcının mimarı da gelmiş bu arada. orhan bey. bahçeyi dışarıdan fotoğraflamış, kayıkhaneyi sormuş'],
      { secenek: [
        { t: 'Kayıkhaneyi neden soruyor?', y: 1, cevap: [['kerem', 'bilmiyorum. mimar işte. her şeyi ölçüyorlar']] },
        { t: 'İçeri girmesin.', y: 0, cevap: [['kerem', 'girmez. anahtar sende']] },
        { t: 'Bana ne mimardan.', y: -1, cevap: [['kerem', 'haklısın. pardon']] }] },
      ['kerem', 'annem deniz gören evin fotoğraflarını istedi. gösterdim. ağladı'],
      { secenek: [
        { t: 'Annene selam söyle.', y: 1, cevap: [['kerem', 'söylerim. senden bahsettim. kim o dedi']] },
        { t: 'Komisyon ne kadar?', y: -1, cevap: [['kerem', 'annemin bir yıllık kirası. üç yıllık ilacı']] },
        { t: 'Güzel bir ev mi?', y: 0, cevap: [['kerem', 'deniz görüyor. o kadar']] }] }],
      sonucMetni: { iyi: 'Kerem bir deniz fotoğrafı gönderiyor. Arka planda bir kadın eli perdeyi tutuyor.', orta: 'Kerem “yarın görüşürüz” yazıyor.', kotu: 'Kerem çevrimdışı.' } },
    choices: [
      { t: 'Kerem’le yazıştın.', to: 'g3ceviri', sonuc: 'iyi', set: 'kerem_yazisti', guven: { kerem: +1 } },
      { t: 'Telefonu bıraktın.', to: 'g3ceviri', set: 'kerem_birakti' }] },
  // Eklenen sahne (yan karakter): Feride'nin çevirisi.
  g3ceviri: { set: 'kuzguncuk_oda', on: ['feride'], soru: 'Feride’ye hangi kelimeyi söyleyeceksin?', lines: [
    [N, 'Akşamüstü Feride kapısında seni çağırıyor. Masada çevirisi, yanında soğumuş üç fincan.'],
    ['feride', 'Yarın teslim. Bir kelimede takıldım, iki gündür. İngilizcesi “home”.'],
    ['feride', '“Ev” desem soğuk. “Yuva” desem fazla. Kitaptaki kadın otuz yıl sonra eski evine dönüyor. Sen ne derdin?'],
    [N, 'Feride kalemini çiğniyor. Gözü pencereden yalının mahzen penceresine kayıyor.']],
    ipucu: 'Bir çevirmene söylediğin kelime, onun neye baktığını da gösterir.',
    choices: [
      { t: '“Ev. Sade. Okuyan gerisini kendisi koyar.”', to: 'g3ceviri2', set: 'g3_ev' },
      { t: '“Yuva. Otuz yıl sonra dönüyorsa yuvadır.”', to: 'g3ceviri2', set: 'g3_yuva' }] },
  g3ceviri2: { set: 'kuzguncuk_oda', on: ['feride'], lines: [
    [N, 'Feride kelimeyi yazıyor, bakıyor, silmiyor. “Ev” diyor. “Annem de öyle derdi. Yuva kuşlarındır.”', 'g3_ev'],
    [N, 'Feride kelimeyi yazıyor. Kalemi bir an kâğıtta kalıyor. “Yuva” diyor, yalıya bakarak. Sesi titriyor.', 'g3_yuva'],
    ['feride', 'İki gündür bulamadığımı sen bir dakikada buldun. Kahve borcum olsun.']],
    next: 'c7' },

  c7: { set: 'bahce', mood: 'gece', bolum: 'Cumartesi gecesi', on: ['nermin'],
    lines: [
    [N, 'Cumartesi gece üçte kayıkhanenin demir kapısı açılıyor. Nermin çıplak ayakla çimenlere basıyor.', 'bahce_davet'],
    [N, 'Cumartesi gece üçte, her gece olduğu gibi, kayıkhanenin demir kapısı açılıyor. Bu sefer sen gül ağacının yanında bekliyorsun.', '!bahce_davet'],
    ['nermin', 'Kapı açık kalsın. Kapanırsa dönemem.'],
    [N, 'Gül ağacının dibine eğiliyor, cebinden bir tutam lavanta çıkarıp toprağa bırakıyor.'],
    ['nermin', 'Annemin sevdiği gül. Her gece bir tutam. Otuz yıldır, kasımda bile.'],
    [N, 'Çiydeki izler bunlar. Sen ayaklarının nereye bastığına bakıyorsun; Nermin gökyüzüne.'],
    ['nermin', 'Yıldızlar azalmış. Yoksa gözlerim mi?']],
    ipucu: 'Nermin’e dışarıyı anlatırken ona neyi geri verdiğini düşün.',
    choices: [
      { t: '“Şehrin ışıkları arttı. Yıldızlar aynı.”', to: 'c7b', set: 'yildiz_ayni', guven: { nermin: +1 } },
      { t: '“Gözlerin. Işığa çıkarsan düzelir.”', to: 'c7b', set: 'yildiz_goz' },
      { t: 'Hiçbir şey deme. Yanında gökyüzüne bak.', to: 'c7b', set: 'yildiz_sus', guven: { nermin: +1 } }] },

  c7b: { set: 'bahce', mood: 'gece', on: ['nermin', 'salih'], lines: [
    ['nermin', 'Aynı. Güzel. Bir şey aynı kalmış.', 'yildiz_ayni'],
    ['nermin', 'Işığa çıkmak. Herkes onu söylüyor. Işık kolay söylenir.', 'yildiz_goz'],
    [N, 'Bir süre ikiniz de gökyüzüne bakıyorsunuz. Nermin’in nefesi yavaşlıyor.', 'yildiz_sus'],
    [N, 'Kulübenin kapısında Salih beliriyor. Bir şey demiyor; yalnızca orada, eşikte, dikiliyor.'],
    ['salih', 'Söz vermişsin. Duydum. Bu evde ses yukarı çıkar.', 'k3_sir_tut'],
    ['salih', 'Feride Hanım’a söyleyecekmişsin. Söyle. Otuz yıl az değil.', 'k3_sir_feride'],
    ['salih', 'Onu çıkarmak istiyormuşsun. Çıkmaz. Ben de denedim.', 'k3_sir_cik'],
    ['salih', 'Yarın Tayfun Bey geliyormuş. Pazartesi imza.'],
    [N, 'Nermin kayıkhaneye dönüyor. Kapıda duruyor, sana dönmeden konuşuyor.'],
    ['nermin', 'Pazartesi sabah yukarı çıkacağım. Salona. Denizi bir kere görmek istiyorum, satılmadan önce.']],
    next: 'c8' },

  c8: { set: 'yali', bolum: 'Pazar', on: ['kerem'], soru: 'Pazartesi sabahki imzayı ne yapacaksın?',
    tepki: [{ satir: 1, secenekler: [{ t: 'Yakışmış.', y: 1, cevap: 'Babamın. Söylemiştim galiba.' }, { t: '(başını salla)', y: 0 }, { t: 'Düğüne mi gidiyorsun?', y: -1, cevap: 'Tapuya. Benim için aynı şey.' }] }],
    lines: [
    [N, 'Pazar öğleden sonra Kerem yalıya geliyor. Takım elbisesi ütülü, ceketi yine bir beden büyük.'],
    ['kerem', 'Yarın sabah dokuzda tapudayız. Tayfun Bey bu akşam iniyor.'],
    ['kerem', 'Mektubu düşündüm durdum. Tayfun Bey’e söylemedim. Ama söylemediğim için de uyuyamıyorum.', 'k2_mektup_kerem'],
    ['kerem', 'Bankadaki cüzdan aklımdan çıkmıyor. Ölüye para yatırılmaz.', 'kerem_ortak'],
    ['kerem', 'Sonra bu ev benim değil, onun değil, bir müteahhidin. “Betonlarız” demişti; şaka sanmıştım.'],
    ['kerem', 'Sen bir haftalığına geldin. Yarın paranı alıp gideceksin. Değil mi?'],
    [N, 'Mahzen kapısı kapalı. Aşağıda, bir duvar ötede, Nermin bu gece son halısının son sırasını dokuyor.']],
    ipucu: 'Kerem’e doğruyu söylersen yükünü ona da verirsin. Oyalarsan zaman kazanırsın. Beklersen Nermin’in planı işler.',
    choices: [
      { t: 'Kerem’e doğruyu söyle: “Ev sahibi yaşıyor. Aşağıda.”', to: 'c8b', set: 'k3_tapu_dur', guven: { kerem: +1, nermin: -1 },
        buyuk: 'Kerem’e Nermin’in yaşadığını söyledin.' },
      { t: 'Tapuyu ara. Avukat gibi konuş, itiraz var de.', to: 'c8b', set: 'k3_tapu_oyala',
        buyuk: 'Tapuyu arayıp sahte bir itirazla imzayı geciktirdin.' },
      { t: 'Hiçbir şey yapma. Nermin’in bir planı var.', to: 'c8b', set: 'k3_tapu_bekle', guven: { nermin: +1 },
        buyuk: 'İmza sabahını Nermin’in planına bıraktın.' }] },

  c8b: { set: 'yali', on: ['kerem'], lines: [
    [N, 'Kerem bir süre hiçbir şey söylemiyor. Sonra ceketinin düğmesini açıp sandalyeye çöküyor.', 'k3_tapu_dur'],
    ['kerem', 'Yaşıyor. Aşağıda. Tamam. O zaman bu satış… Bu satış olmaz. Gaiplik kalkar. Ama komisyon da kalkar.', 'k3_tapu_dur'],
    ['kerem', 'Annemin denizi de kalkar. Tamam. Bir saniye. Düşüneceğim. Bir saniye düşüneceğim.', 'k3_tapu_dur'],
    [N, 'Kerem çıkınca tapu müdürlüğünü arıyorsun. Sesini kalınlaştırıp “Nermin Hanım’ın vekili” diyorsun. Memur iç çekiyor.', 'k3_tapu_oyala'],
    [N, '“İtiraz yazılı olacak” diyor. “Yarın getirin, randevuyu öğlene kaydırıyorum.” Üç saat kazandın; ne işe yarayacağını bilmiyorsun.', 'k3_tapu_oyala'],
    [N, '“Evet” diyorsun Kerem’e. “Yarın giderim.” Kerem rahatlıyor, sonra rahatladığına utanıyor.', 'k3_tapu_bekle'],
    [N, 'Kerem kapıdan çıkarken piyanoya bir kez dokunuyor. Ortadaki tuşa. Ses yok.']],
    next: 'c8c' },

  c8c: { set: 'mahzen', mood: 'gece', bolum: 'Pazar gecesi', on: [], lines: [
    [N, 'Pazar gecesi yirmi bir vuruş her zamankinden yavaş geliyor. Sanki biri her vuruşu tartıyor.'],
    [N, 'Nota çaldıktan sonra üçüncü basamağı kaldırıyorsun. Kutuda yeni bir not var, eğik ve titiz.'],
    [N, '“Yarın sabah yukarıdayım. Mahzen kapısını açık bırak. Kimseye söyleme. N.”'],
    [N, 'Notun altına Salih kendi harfleriyle bir şey eklemiş: “BEN DE OLACAĞIM.”']],
    ipucu: 'Otuz yıl sonra ilk kez yukarı çıkacak. Onu kimin karşılayacağını sen belirleyebilirsin.',
    choices: [
      { t: 'Kapıyı açık bırak, salonda bekle.', to: 'c9', set: 'kapi_acik', guven: { nermin: +1 } },
      { t: 'Feride’nin penceresine fenerle iki kere işaret ver.', to: 'c9', set: 'fener_isaret', guven: { feride: +1 } },
      { t: 'Kerem’e yaz: “Yarın sabah erken gel.”', to: 'c9', set: 'kerem_cagir', guven: { kerem: +1 } }] },

  c9: { set: 'yali', mood: 'safak', bolum: 'Pazartesi, şafak', on: ['nermin', 'salih', 'feride?k3_sir_feride', 'feride?fener_isaret&!k3_sir_feride', 'kerem?k3_tapu_dur', 'kerem?kerem_cagir&!k3_tapu_dur'],
    tepki: [{ satir: 2, secenekler: [{ t: 'Bekle, açılacak.', y: 1, cevap: 'Beklerim. Bekleyebilirim.' }, { t: '(yanında dur)', y: 0 }, { t: 'Deniz bu.', y: -1, cevap: 'Biliyorum. Ben de bir zamanlar biliyordum.' }] }],
    lines: [
    [N, 'Pazartesi şafak vakti mahzen kapısı açılıyor. Nermin merdivenin başında, üçüncü basamağın önünde duruyor.'],
    [N, 'Üçüncüyü atlıyor. Dördüncüye, beşinciye. Sonra salonun eşiğinde, otuz yıl sonra ilk kez, Boğaz’a bakıyor.'],
    ['nermin', 'Daha mavi sanıyordum.'],
    ['salih', 'Sabah daha mavi olur. Bekle.'],
    [N, 'Feride kapıda, elinde fener. Nermin’i görünce feneri yere bırakıyor. İkisi de konuşmuyor.', 'k3_sir_feride'],
    [N, 'Feride bahçe kapısında duruyor. Fenerinin işaretini görüp gelmiş; Nermin’i görünce eli ağzına gidiyor.', 'fener_isaret'],
    [N, 'Kerem salonun öbür ucunda, sırtı duvarda. Takım elbisesiyle, kımıldamadan.', 'k3_tapu_dur'],
    [N, 'Kerem kapıda, elinde iki simitle donup kalmış. Erken gel demiştin; bu kadarını beklemiyordu.', 'kerem_cagir'],
    [N, 'Salih pencereyi açıyor. Deniz kokusu salona doluyor.']],
    sure: 10, ipucu: 'Bu sabah kimin yanında durduğun, birazdan olacaklarda kimi koruyacağını gösterir.',
    choices: [
      { t: 'Nermin’in yanına geç.', to: 'c10', set: 'yaninda_nermin', guven: { nermin: +1 } },
      { t: 'Salih’in yanına geç, pencerenin önüne.', to: 'c10', set: 'yaninda_salih', guven: { salih: +1 } },
      { t: 'Kapının yanında kal. Her şeyi gör.', to: 'c10', set: 'kapida_kal', varsayilan: true }] },

  c10: { set: 'yali', mood: 'gergin', on: ['nermin', 'salih'], lines: [
    [N, 'Nermin’in yanına geçiyorsun. Omzu omzuna değiyor; ürpermiyor.', 'yaninda_nermin'],
    [N, 'Pencerenin önüne, Salih’in yanına geçiyorsun. Salih’in eli bir an omzuna konuyor.', 'yaninda_salih'],
    [N, 'Kapının yanında kalıyorsun. Salonun hepsi gözünün önünde.', 'kapida_kal'],
    [N, 'O an piyanonun içinde tel titriyor. Ortadaki tuş kendi kendine aşağı iniyor.'],
    ['nermin', 'O tel benim değil. Ben buradayım.'],
    [N, 'Aşağıda, mahzende, ince bir zil çalıyor. Biri üçüncü basamağa bastı. Herkes yukarıdayken.']],
    next: 'c10m' },

  c10m: { set: 'mahzen', mood: 'gergin', on: [], delil: 'yabanci_iz', son: true, lines: [
    [N, 'Merdivene koşuyorsun. Üçüncü basamakta tabanı tuzla beyazlamış, büyük bir erkek ayakkabısının izi var. Yanına mavi tebeşirle bir daire çizilmiş.'],
    [N, 'İz arka duvara değil, mahzenin öbür köşesine, kayıkhaneye giden eski dehlize doğru gidiyor. Dehlizden kürek sesi geliyor.'],
    [N, 'Yukarıda, yokuşta, siyah bir araba duruyor. Kapısı açılıyor. Tapuya üç saat var.', '!k3_tapu_oyala'],
    [N, 'Yukarıda, yokuşta, siyah bir araba duruyor. Kapısı açılıyor. Tapu öğlene kaydı ama araba erken gelmiş.', 'k3_tapu_oyala']],
    gelecek: 'Aşağıda bir yabancı var. Yukarıda Tayfun Sabuncuzade.' }
} };
