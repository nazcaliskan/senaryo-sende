import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 9: "Fırtına Öncesi"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/GECE_KANON.md
// Cumartesi, 13 Kasım, lodos: duruşma (vasiyetin aslı 14 Kasım saat altıya kadar), levhanın düzeneği ve telin düğümü, Salih'in
// 1996'nın öbür yarısını anlatması, fırtınada devrilen TERAS ve suya düşen Orhan, dehlize basan deniz ve üçüncü basamağın
// önündeki Nermin, üst kattaki odası ("Aramayın"ı bu ay kendisi yazmış), Feride'nin evinde iki halı.
// Bitiş: gece üçte piyano bir metre kaydırılmış, levha yağlanmış; Tayfun'un kartı: noter 14 Kasım saat dokuzda yalıda (`son: true`).
// Mekânlar: resmi_daire, yali, mahzen, iskele, kuzguncuk_oda.
// Büyük kararlar: k9_orhan_kurtar / k9_orhan_canta / k9_orhan_sahil (i4, fırtınada Orhan),
//   k9_nermin_tasi / k9_nermin_el / k9_nermin_dehliz (i5, sel basan mahzende Nermin).
// Okunanlar: k7_kerem_ajan, k7_polis_git, k8_vekil_*, k8_kayik_*, k1_basamak_bas.

export const bolum9 = { start: 'g9soguk',
  onceki: [
    ['Mahkemeye Nermin’in kendisinin çıkmasına karar verdin.', 'k8_vekil_nermin'],
    ['Mahkemeye Feride’nin Leman’ın kızı olarak çıkmasına karar verdin.', 'k8_vekil_feride'],
    ['Mahkemeye kimsenin çıkmamasına, yalnızca senedin konuşmasına karar verdin.', 'k8_vekil_gizli'],
    ['Salih’in kayığını Nermin için hazırladın.', 'k8_kayik_hazir'],
    ['Salih’e “bu sefer kalacağız” dedin. Kayık hazır değil.', 'k8_kayik_yok'],
    ['Piyanonun içindeki tel kesildi. Nermin ilk kez bağırdı.']],
  gorevler: [
    { id: 'g9_firtina', ad: 'Fırtına öncesi', alt: 'Yarın akşam altıya kadar senedin aslı mahkemeye gösterilmeli. Önce fırtınayı atlat.',
      adimlar: [{ id: 'durusma', ad: 'Duruşmaya gir' }, { id: 'tel', ad: 'Teli onar' }, { id: 'salih', ad: 'Salih’in sırrının öbür yarısını dinle' },
        { id: 'orhan', ad: 'Fırtınada Orhan’a yetiş' }, { id: 'nermin', ad: 'Nermin’i sudan çıkar' }], gerek: 3,
      odul: { not: 'İpucu: levha yalnızca aşağıdan çekilince açılır. Yukarıdan zorlarsan kilitlenir.' } }],
  nodes: {
  g9soguk: { set: 'iskele', mood: 'yagmur', soguk: true, lines: [
    [N, 'Lodos. Dalgalar yalının deniz duvarına çarpıp bahçeye kadar sıçrıyor.'],
    [N, 'Işıksız bir tekne duvardaki deliğe yanaşmaya çalışıyor. Burnunda beyaz harfler: TERAS.'],
    [N, 'Bir dalga daha geliyor.']],
    next: 'i1' },

  i1: { set: 'resmi_daire', bolum: 'Bölüm 9 · Fırtına Öncesi', on: ['zeynep', 'tayfun'],
    tepki: [{ satir: 2, secenekler: [{ t: 'Yetişir.', y: 1, cevap: 'Yetişmesi lazım. Başka yolu yok.' }, { t: '(saate bak)', y: 0 }, { t: 'Çok az zaman.', y: -1, cevap: 'Hukukta zaman hep azdır.' }] }],
    lines: [
    [N, 'Cumartesi sabahı adliyenin küçük bir duruşma salonu. Dışarıda lodos camları dövüyor.'],
    [N, 'Hâkim dosyayı kapatıyor: “Vasiyetin aslı yarın, on dört kasım saat on sekize kadar mahkemeye gösterilmezse şerh kalkar.”'],
    ['zeynep', 'Yarın akşam altı. Bir gün.'],
    [N, 'Zeynep doktor raporunu dosyaya ekliyor. “Otuz yıl ışık görmemiş biri. Gerekirse mahkeme eve gelir” diyor hâkime.', 'k8_vekil_nermin'],
    [N, 'Feride kürsünün önünde duruyor. “Annemin adı Sevim değildi” diyor. “Leman’dı.” Sesi titremiyor. Hâkim kaşlarını kaldırıp not alıyor.', 'k8_vekil_feride'],
    [N, 'Zeynep yalnızca şerhi savunuyor. Kimsenin adı geçmiyor. Tayfun’un avukatı gülümsüyor.', 'k8_vekil_gizli'],
    ['tayfun', 'Piyano taşıyıcıları yarın öğlen gelecek. Koleksiyoncu acele ediyor.', '!k7_kerem_ajan'],
    ['tayfun', 'Piyano taşıyıcıları yarın akşam gelecek. Kerem Bey öğlenin uygun olmadığını söyledi.', 'k7_kerem_ajan'],
    ['zeynep', 'Polis tutanağını sundum. Hâkim not aldı. Şimdilik bu kadar.', 'k7_polis_git']],
    ipucu: 'Senedin yerini hâkime şimdi söylersen Tayfun da duyar. Söylemezsen yarın her şey bir telin ucunda.',
    choices: [
      { t: 'Zeynep’in kulağına: “Senet piyanoda. Hâkimi yarın yalıya çağır.”', to: 'i1b', set: 'hakim_cagir', adim: 'g9_firtina.durusma' },
      { t: 'Tayfun’un önüne geç: “Taşıyıcılarınız piyanoya dokunamaz.”', to: 'i1b', set: 'tayfuna_gitti', adim: 'g9_firtina.durusma', guven: { sir: +1 } },
      { t: 'Hiçbir şey söyleme. Zeynep’e güven.', to: 'i1b', set: 'zeynebe_kaldi', adim: 'g9_firtina.durusma', guven: { kerem: +1 } }] },

  i1b: { set: 'resmi_daire', on: ['zeynep', 'tayfun'], lines: [
    ['zeynep', 'Yarın altıdan önce kâğıdın yerini mahkemeye bildirirsem hâkim aslını görmeye gelir. Akşam da olsa gelir.', 'hakim_cagir'],
    ['tayfun', 'Dokunamaz mı? Benim piyanom. Benim evim. On dördünde, akşam dokuzda.', 'tayfuna_gitti'],
    [N, 'Tayfun çakmağını açıp kapatıyor. Bu sefer daha hızlı.', 'tayfuna_gitti'],
    [N, 'Zeynep çantasını kapatıyor, sana göz kırpıyor. “Ben avukatım” diyor. “Sen bekçisin. İşini yap.”', 'zeynebe_kaldi'],
    [N, 'Adliyeden çıkarken rüzgâr şemsiyeleri ters çeviriyor. Boğaz bembeyaz köpük.']],
    next: 'g9bluz' },
  // Eklenen sahne (gündelik komedi): Nazan Hanım'ın bluzu.
  g9bluz: { set: 'sokak', on: ['kerem'], soru: 'Hangi bluzu seçeceksin?', lines: [
    [N, 'Adliyenin merdivenlerinde Kerem’in telefonu çalıyor. Görüntülü arama: Nazan Hanım, iki elinde iki askı.'],
    [N, 'Biri mavi, biri beyaz, ikisi de ütülü. Yarın tanıklık edecek, hangisini giyeceğine karar verememiş. Kerem’e sormuş; Kerem “ikisi de güzel” demiş.'],
    [N, 'Nazan Hanım telefonu sana çevirtiyor. “Sen söyle” diyor. “Bu çocuk bluzdan hiç anlamaz.”'],
    [N, 'Kerem ekranın kenarından bakıyor, kulakları kıpkırmızı kızarmış. Rüzgâr adliyenin bayrağını şaklatıyor.']],
    ipucu: 'Bir bluz bir bluzdur. Ama yarın bir hâkimin karşısında bir kadının nasıl duracağını da söyler.',
    choices: [
      { t: '“Mavi. Deniz rengi.”', to: 'g9bluz2', set: 'g9_mavi' },
      { t: '“Beyaz. Sevim Hanım’ın fotoğrafındaki gibi.”', to: 'g9bluz2', set: 'g9_beyaz' }] },
  g9bluz2: { set: 'sokak', on: ['kerem'], lines: [
    [N, 'Nazan Hanım burnunu kırıştırıyor. “Denizi sevmem” diyor. Sonra mavi askıyı dolabın kapağına geri asıyor; öbürünü değil.', 'g9_mavi'],
    ['kerem', 'Mavi giyecek. Denizi sevmediğini söyleyip duruyor ama mavi giyecek.', 'g9_mavi'],
    [N, 'Nazan Hanım bir süre sessiz kalıyor. “Beyaz” diyor. “Sevim de beyaz giyerdi. Haklısın.” Hortumunu düzeltip kapatıyor.', 'g9_beyaz'],
    ['kerem', 'Annem sana bir şey söylemeden hak verdi. Ben otuz yaşıma kadar bekledim bunu.', 'g9_beyaz']],
    next: 'i1c' },

  i1c: { set: 'sokak', bolum: 'Vapur iskelesi', on: ['kerem'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Gelir mi annen?', y: 1, cevap: 'Gelir. Oksijenini ben taşırım.' }, { t: '(simidi al)', y: 0 }, { t: 'Vapur kalkmaz bu havada.', y: -1, cevap: 'Kalkar. İstanbul’da vapur hep kalkar.' }] }],
    lines: [
    [N, 'Vapur iskelesinde Kerem iki simit alıyor, birini sana uzatıyor. Rüzgâr simitçinin tablasını sallıyor.'],
    ['kerem', 'Annem yarın akşam gelecek. Tanıklık için ütülü bluzunu çıkarmış, sabahtan beri dolabın kapağında asılı.'],
    ['kerem', 'Tayfun Bey’e bu sabah taşıyıcıların öğlen gelemeyeceğini yazdım. Bana inandı. İlk kez birine bilerek yalan söyledim.', 'k7_kerem_ajan'],
    ['kerem', 'Bana hâlâ kızgın olduğunu biliyorum. Ama yarın ben de orada olacağım. Işık tutarım.', 'k7_kerem_soguk'],
    ['kerem', 'Dün gece rüyamda bu yalıyı satıyordum. Uyanınca ilk kez sevindim, rüyaymış diye.', 'k7_kerem_affet'],
    [N, 'Vapur iskeleye yanaşırken dalga iskelenin tahtalarını aşıyor. İnsanlar çığlık atıp geri kaçıyor; Kerem kıpırdamıyor.']],
    ipucu: 'Kerem yarın orada olacak. Onu nasıl uğurladığın, yarın sana nasıl bakacağını değiştirir.',
    choices: [
      { t: '“Yarın senin ışığın lazım, Kerem.”', to: 'g9simit', set: 'kerem_isik9', guven: { kerem: +1 } },
      { t: '“Annene iyi bak. Yarın zor bir gün.”', to: 'g9simit', set: 'kerem_anne9', guven: { kerem: +1 } },
      { t: 'Simidi yarıya böl, yarısını martılara at.', to: 'g9simit', set: 'marti9' }] },
  // Eklenen sahne (yan karakter): lodosta simitçinin tablası.
  g9simit: { set: 'sokak', on: ['kerem'], soru: 'Simitçiye yardım edecek misin?', lines: [
    [N, 'Bir rüzgâr daha geliyor ve simitçinin tablası sehpasından kalkıyor. Simitler iskelenin ıslak taşlarına saçılıyor.'],
    [N, 'Simitçi yaşlı, tek başına. Bir eliyle tablayı tutuyor, öbür eliyle simitleri toplamaya çalışıyor; rüzgâr kasketini de istiyor.'],
    [N, 'Vapur iki kere düdük çalıyor. Kalkmak üzere; iskele memuru halatı çözmeye eğilmiş.']],
    ipucu: 'Bir sonraki vapur her zaman gelir. Islanan simit gelmez.',
    choices: [
      { t: 'Diz çök, simitleri topla.', to: 'g9simit2', set: 'g9_simit' },
      { t: 'Kerem’in kolundan çek: “Vapur kalkıyor!”', to: 'g9simit2', set: 'g9_vapur' }] },
  g9simit2: { set: 'sokak', on: ['kerem'], lines: [
    [N, 'Kerem de yanına çömeliyor. Kuru olanları tablaya, ıslakları martılara. Simitçi bir poşet dolusu simiti zorla eline tutuşturuyor: “Yarın için.”', 'g9_simit'],
    [N, 'Vapur gidiyor. Bir sonraki yarım saat sonra. Kerem sırılsıklam ama gülüyor.', 'g9_simit'],
    [N, 'Vapura son anda atlıyorsunuz. Arka güverteden simitçinin tablayı iki eliyle tutup rüzgâra karşı durduğunu görüyorsun.', 'g9_vapur'],
    ['kerem', 'Yardım edebilirdik. Ama yetişmemiz lazımdı. Değil mi?', 'g9_vapur'],
    [N, 'Kerem cevabını beklemiyor. Elindeki simidi ikiye bölüp yarısını sana uzatıyor, öbür yarısını cebine koyuyor.', 'g9_vapur']],
    next: 'g9kayik' },
  // Eklenen sahne (8. bölümün kararı): lodosta Salih'in kayığı.
  g9kayik: { set: 'iskele', mood: 'yagmur', on: ['salih'], soru: 'Kayığı ne yapacaksın?', lines: [
    [N, 'Yalıya dönünce kayıkhaneden bir gümbürtü geliyor. Dalga beyaz kayığı taş duvara vurup duruyor.'],
    [N, 'Kayığın dibindeki battaniyeler ıslanmış, yakıt bidonu yan yatmış. Dün gece hazırladığın kaçış yolu dalgaların elinde.', 'k8_kayik_hazir'],
    [N, 'Kayık bomboş. Dün hazırlamadın; şimdi bağsız ip suda yılan gibi kıvrılıyor.', 'k8_kayik_yok'],
    ['salih', 'Fırtına çıkmadan bağlamazsak gece kayık kalmaz.'],
    [N, 'Salih dizlerini tutarak iskelenin ucunda bekliyor. Suya girmesine ne doktor izin verir ne kalbi.']],
    ipucu: 'Bir kayığı bağlamak kaçış yolunu açık tutar. Bırakmak, kalmaktan başka yol bırakmaz.',
    choices: [
      { t: 'Suya gir, ipi iki kat bağla.', to: 'g9kayik2', set: 'g9_bagla' },
      { t: '“Bıraksın Salih Usta. Biz kalacağız.”', to: 'g9kayik2', set: 'g9_birak' }] },
  g9kayik2: { set: 'iskele', mood: 'yagmur', on: ['salih'], lines: [
    [N, 'Bel hizasına kadar soğuk suya giriyorsun. Salih düğümü tarif ediyor, sen atıyorsun. Kayık sakinleşiyor.', 'g9_bagla'],
    ['salih', 'Babamın düğümü. Kırk yıl tutar. Bir gece de tutar.', 'g9_bagla'],
    [N, 'Salih bir süre sana bakıyor. Sonra kayığın ipini kendi eliyle bir kez daha bağlıyor, ama gevşek. “Kendi bilir” diyor.', 'g9_birak'],
    [N, 'Kayıkhanenin kapısını kapatırken mahzene giden demir kapının altından ince bir su sızıyor.'],
    [N, 'Salih suya bakıyor, sonra gökyüzüne. “Akşama büyür” diyor. Bulutlar Çengelköy’ün üstünde kararmış.']],
    next: 'i2' },

  i2: { set: 'mahzen', mood: 'gece', bolum: 'Öğle', on: ['nermin'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Anladım.', y: 1, cevap: 'Anladın mı? İyi. Ben otuz yılda anladım.' }, { t: '(tele bak)', y: 0 }, { t: 'Karışık bir iş.', y: -1, cevap: 'Büyükannem karışık bir kadınmış.' }] }],
    lines: [
    [N, 'Nermin kesik teli avucunda tutuyor. Elinde bir kurşun kalem, defterinin arkasına piyanonun içini çizmiş.'],
    ['nermin', 'Tel aşağıdan çekilince çekiç kalkar. Çekicin arkasında pirinç bir yay var; yay levhayı çeker, levha kayar. Yalnızca aşağıdan.'],
    ['nermin', 'Yukarıdan zorlarsan yay kilitlenir. Orhan dün gece bunu öğrendi.'],
    [N, 'Kesik teli birleştirmek lazım. Aşağıda Nermin bir ucu tutacak, yukarıda biri öbür ucu.'],
    ['nermin', 'Halıcı düğümüyle bağlanır. Sevim abla öğretmişti. Çözülmez.'],
    ['nermin', 'Yarın mahkeme eve gelirse beni görecekler. Otuz yıl sonra yabancı bir göz.', 'k8_vekil_nermin']],
    next: 'g9tayfun' },
  // Eklenen sahne (6. bölümün kararı): Tayfun'un sesi mahzende.
  g9tayfun: { set: 'mahzen', mood: 'gece', on: ['nermin'], soru: 'Tayfun’un sesini Nermin’e duyuracak mısın?', lines: [
    [N, 'Telefonun titriyor. Tayfun Sabuncuzade. Nermin ekrandaki adı okuyor; kuzeninin adı.'],
    [N, 'Hastanede ona İsmail’in defterini söylemiştin. Şimdi “defterler yanar” diyen adam arıyor.', 'k6_tayfun_tehdit'],
    [N, 'Hastanede onu yalnızca dinlemiştin. Bu kez de dinleyebilirsin.', 'k6_tayfun_dinle'],
    [N, 'Hastanede onu Salih’in odasından kovmuştun. Yine de arıyor.', 'k6_tayfun_kov'],
    ['nermin', 'Onun sesini hiç duymadım. Çocuktu, Ankara’daydı. Babası gibi mi konuşuyor?']],
    ipucu: 'Bir ses otuz yıllık bir korkuyu geri getirebilir. Ya da onu küçültebilir.',
    choices: [
      { t: 'Hoparlörü aç, sus.', to: 'g9tayfun2', set: 'g9_hoparlor' },
      { t: 'Reddet. Telefonu ters çevir.', to: 'g9tayfun2', set: 'g9_kapat' }] },
  g9tayfun2: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Tayfun’un sesi taş odada yankılanıyor: “Bekçi? Fırtına geliyor. Mahzene su basarsa piyano zarar görmesin.” Piyano. İnsan değil.', 'g9_hoparlor'],
    ['nermin', 'Necdet amcamın sesi. Aynı. Ama daha küçük. Bir telefonun içinde ne kadar küçükmüş.', 'g9_hoparlor'],
    [N, 'Telefon üç kere daha titriyor, sonra susuyor. Nermin ekranın karardığını izliyor.', 'g9_kapat'],
    ['nermin', 'Otuz yıl sustum. Bir telefonu susturmak bu kadar kolay mıydı?', 'g9_kapat']],
    next: 'g9sira' },

  // Mini oyun (sıra): telin düğümü.
  g9sira: { set: 'mahzen', mood: 'gece', on: ['nermin'], lines: [
    [N, 'Nermin düğümü bir kere gösteriyor, sonra telin ucunu sana veriyor.']],
    ipucu: 'Önce iki uç yan yana gelir. En son çekilir.',
    oyun: { tur: 'sira', soru: 'Halıcı düğümünü sırayla at.', hata: 3, kartlar: [
      'İki ucu yan yana getir, bir parmak üst üste bindir.',
      'Üstteki ucu alttakinin çevresine iki kere dola.',
      'Ucu aradaki halkanın içinden geçir.',
      'Öbür uçla aynısını ters yönden yap.',
      'İki ucu birden, yavaşça, çek.'] },
    choices: [
      { t: 'Teli bağladın.', to: 'g9tel', sonuc: 'dogru', set: 'tel_baglandi', adim: 'g9_firtina.tel', guven: { nermin: +1 } },
      { t: 'Nermin düğümü kendisi bağladı.', to: 'g9tel', set: 'tel_nermin' }] },
  // Eklenen sahne (gizem): telin kesik ucu.
  g9tel: { set: 'mahzen', mood: 'gece', on: ['nermin'], soru: 'Kesik tel parçasını ne yapacaksın?', lines: [
    [N, 'Düğümden artan bir karış tel avucunda kalıyor. Ucu düz değil; iki yandan ezilmiş, ortada çentik var.'],
    [N, 'Bir pensenin ağzı. Ağzında küçük bir diş eksik olan bir pense. Dün gece piyanonun içinde bu teli kesen pense.'],
    ['nermin', 'At onu. Bir tel parçası. Bende tel çok.'],
    [N, 'Ama gözü tel parçasında kalıyor. Penseyi kimin tuttuğunu o da biliyor.']],
    ipucu: 'Bir parça tel bir aletin imzasını taşır.',
    choices: [
      { t: 'Parçayı mendile sar, sakla.', to: 'i3', set: 'g9_parca' },
      { t: 'Nermin’in dediğini yap, tezgâhın dibine at.', to: 'i3', set: 'g9_at' }] },

  i3: { set: 'bahce', mood: 'gergin', bolum: 'İkindi', on: ['salih'],
    lines: [
    [N, 'Düğüm sağlam. Nermin teli bir kere çekiyor; yukarıda, salonda, nota kısık ama temiz çalıyor.', 'tel_baglandi'],
    [N, 'Nermin düğümü iki saniyede atıyor. Teli çekiyor; yukarıda nota kısık ama temiz çalıyor.', 'tel_nermin'],
    ['salih', 'Sana yarısını söyledim. Öbür yarısını söyleyeyim.'],
    [N, 'Salih gül ağacının dibine oturuyor. Rüzgâr şapkasını alacak gibi; eliyle bastırıyor.'],
    ['salih', 'O gece Rüştü Bey Nermin Hanım’ı merdivende yakaladı. Üçüncü basamakta, kolundan. İmza at diye. Zil çaldı, Rüştü Bey bastığı için.'],
    ['salih', 'Ben koştum. Rüştü Bey’in elini çözdüm. Babamın feneriyle tezgâhı indirdik. Kiler kapısına üç gece taş kapladım.'],
    ['salih', 'Rüştü Bey ertesi sabah bana “kızım nerede” dedi. “Denize gitti” dedim. Otuz yıl o yalanı taşıdım.'],
    [N, 'Rüzgâr gül ağacını eğiyor. Gonca hâlâ kapalı.'],
    [N, 'Feride bahçe duvarından mum dolu bir sepetle iniyor. Elektrik kesilirse diye; annesi de her fırtınada böyle yaparmış.']],
    ipucu: 'Salih otuz yıllık yükünü indirdi. Ona ne söylediğin, yarın yanında olup olmayacağını değiştirebilir.',
    choices: [
      { t: '“O yalan onu kurtardı Salih Usta.”', to: 'i4', set: 'salih_yalan_iyi', adim: 'g9_firtina.salih', guven: { salih: +1 } },
      { t: '“Yarın o yalanı bitireceğiz.”', to: 'i4', set: 'salih_bitir', adim: 'g9_firtina.salih', guven: { salih: +1, nermin: -1 } },
      { t: 'Bir şey söyleme. Elini kalbinin üstüne koy, onun gibi.', to: 'i4', set: 'salih_kalp9', adim: 'g9_firtina.salih', guven: { salih: +1 } }] },

  i4: { set: 'iskele', mood: 'yagmur', bolum: 'Akşam, fırtına', on: [], soru: 'Fırtınada Orhan’a ne yapacaksın?', lines: [
    ['salih', 'Kurtardı. Ama beni değil.', 'salih_yalan_iyi'],
    ['salih', 'Bitireceğiz. Peki. Benim dizlerim bitirmeye yeter mi, bilmiyorum.', 'salih_bitir'],
    [N, 'Salih elini senin elinin üstüne koyuyor. Bir şey söylemiyor.', 'salih_kalp9'],
    [N, 'Akşamüstü fırtına iyice tepeye çıkıyor. İskelede dalgalar dizine kadar vuruyor.'],
    [N, 'Deniz duvarının dibinde ışıksız bir tekne, TERAS, deliğe yanaşmaya çalışıyor. Bir dalga tekneyi kaldırıp duvara çarpıyor.'],
    [N, 'Tekne yan yatıyor. Lacivert yağmurluklu biri suya düşüyor; elinde bir çanta, öbür elinde kesik bir halat.'],
    [N, 'Adam çantayı bırakmıyor. Bir dalga onu duvardan uzaklaştırıyor, bir dalga geri getiriyor.']],
    sure: 12, ipucu: 'Bir insanı, bir çantayı ya da bir resmî kaydı. Fırtınada üçüne birden yetişemezsin.',
    choices: [
      { t: 'İskelenin ipini çöz, Orhan’a at.', to: 'i4b', set: 'k9_orhan_kurtar', adim: 'g9_firtina.orhan', guven: { sir: +1 },
        buyuk: 'Fırtınada Orhan’ı denizden çektin.' },
      { t: 'Çantaya uzan. Önce kanıt.', to: 'i4b', set: 'k9_orhan_canta', adim: 'g9_firtina.orhan', guven: { sir: +1, feride: +1 },
        buyuk: 'Fırtınada Orhan’ın çantasını aldın, Orhan’ı bıraktın.' },
      { t: 'Sahil güvenliği ara, adamı gözünden kaçırma.', to: 'i4b', set: 'k9_orhan_sahil', varsayilan: true,
        buyuk: 'Fırtınada sahil güvenliği aradın. Orhan’ı resmî eller çıkardı.' }] },

  i4b: { set: 'iskele', mood: 'yagmur', on: ['orhan?!k9_orhan_canta'], lines: [
    [N, 'İpi atıyorsun. Orhan bir kere kaçırıyor, ikincide yakalıyor. Onu iskelenin taşlarına çekiyorsun; öksürüyor, titriyor.', 'k9_orhan_kurtar'],
    ['orhan', 'Tayfun Bey kâğıdı bul dedi. Delik aç dedi. Zarfı kes dedi. O kadının evine gir dedi. Ben mimarım. Ben mimarım.', 'k9_orhan_kurtar'],
    [N, 'Çantanın kulpunu yakalıyorsun. Orhan bir an çantaya, bir an sana bakıyor, sonra bırakıyor. Kendini dalgaya verip duvardan uzaklaşıyor.', 'k9_orhan_canta'],
    [N, 'Çantada maket bıçağı, pense, mavi marangoz tebeşiri. Bir naylon dosyada Leman’ın çalınan fotoğrafları ve “Bugün sekizinci gün” diye başlayan sararmış kâğıt.', 'k9_orhan_canta'],
    [N, 'On dakika sonra sahil güvenliğin botu projektörleriyle geliyor. Orhan’ı sudan alıyorlar. Kayda geçiyor: TERAS, saat 17.40, deniz duvarı.', 'k9_orhan_sahil'],
    ['orhan', 'Motor arızası. Motor arızası.', 'k9_orhan_sahil'],
    [N, 'Yalının içinden bir uğultu geliyor. Mahzenden. Deniz dehlizden içeri basıyor.']],
    next: 'i4c' },

  i4c: { set: 'bahce', mood: 'gece', on: ['feride', 'kerem'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Mahzen!', y: 1, cevap: 'Biliyorum. Koş!' }, { t: '(feneri al)', y: 0 }, { t: 'Siz geri durun.', y: -1, cevap: 'Durmam. Bu sefer durmam.' }] }],
    lines: [
    [N, 'Bahçeye koşarken bahçe duvarından iki fener sallanıyor. Feride ve Kerem, sırılsıklam.'],
    ['feride', 'Mahzenin penceresinden su giriyor! Pencereden gördüm!'],
    ['kerem', 'Orhan’ı bıraktık mı? Orhan nerede?', '!k9_orhan_kurtar'],
    ['kerem', 'Orhan iskelede öksürüyor. Salih Usta başında. Biz mahzene!', 'k9_orhan_kurtar'],
    [N, 'Kayıkhanenin demir kapısının altından köpüklü su fışkırıyor. Merdivenden inmek tek yol.']],
    ipucu: 'Suya kiminle inersen, aşağıda Nermin’i ilk o görecek.',
    choices: [
      { t: 'Feride’yi yanına al.', to: 'i5', set: 'sel_feride', guven: { feride: +1 } },
      { t: 'Kerem’e ışık tutmasını söyle, merdivenin başında.', to: 'i5', set: 'sel_kerem', guven: { kerem: +1 } },
      { t: 'İkisini de yukarıda bırak, tek in.', to: 'i5', set: 'sel_yalniz', guven: { nermin: +1 } }] },

  i5: { set: 'mahzen', mood: 'yagmur', on: ['nermin'], soru: 'Nermin’i sudan nasıl çıkaracaksın?', lines: [
    [N, 'Feride arkandan merdivene iniyor; üçüncüyü onun da atladığını fark ediyorsun.', 'sel_feride'],
    [N, 'Kerem merdivenin başında feneri iki eliyle tutuyor. Işık titremiyor.', 'sel_kerem'],
    [N, 'Mahzene koşuyorsun. Su dehlizden fıçıların arasına doluyor, dizlere çıkıyor. Nermin’in kapısı açık; tezgâh suyun içinde.'],
    [N, 'Nermin merdivenin dibinde, üçüncü basamağın önünde duruyor. Su beline geliyor. Yukarı çıkmak için o basamağı geçmesi lazım.'],
    ['nermin', 'Basamıyorum. Ayağım gitmiyor.'],
    [N, 'İki hafta önce o basamağa sen basmıştın. Zil çalmıştı. Nermin bütün gece tezgâhın altında saklanmıştı.', 'k1_basamak_bas'],
    [N, 'Su bir karış daha yükseliyor. Düğüm defteri, halılar, otuz yıl suyun üstünde yüzüyor.']],
    sure: 12, ipucu: 'Onu taşıyabilirsin, elinden tutabilirsin, başka bir yoldan çıkarabilirsin. Her biri ona başka bir şey söyler.',
    choices: [
      { t: 'Nermin’i kucakla, üçüncüyü atlayarak yukarı taşı.', to: 'i5b', set: 'k9_nermin_tasi', adim: 'g9_firtina.nermin', guven: { nermin: +1 },
        buyuk: 'Nermin’i kucağında üçüncü basamağın üstünden taşıdın.' },
      { t: 'Elini tut: “Bas. Ben buradayım.”', to: 'i5b', set: 'k9_nermin_el', adim: 'g9_firtina.nermin', guven: { nermin: +1 },
        buyuk: 'Nermin’in elini tuttun ve otuz yıl sonra üçüncü basamağa bastı.' },
      { t: 'Dehlizden, kayıkhane yolundan dışarı çıkar.', to: 'i5b', set: 'k9_nermin_dehliz', adim: 'g9_firtina.nermin', varsayilan: true,
        buyuk: 'Nermin’i fırtınanın içinden, dehlizden çıkardın.' }] },

  i5b: { set: 'mahzen', mood: 'yagmur', on: ['nermin'], lines: [
    [N, 'Nermin’i kucaklıyorsun. Beklediğinden hafif. Üçüncüyü atlıyorsun; ayakları basamağa değmiyor.', 'k9_nermin_tasi'],
    ['nermin', 'Yine basmadım. Ama çıktım.', 'k9_nermin_tasi'],
    [N, 'Elini tutuyorsun. Nermin bir an gözlerini kapatıyor. Sonra ayağını kaldırıp üçüncü basamağa koyuyor; bütün ağırlığıyla.', 'k9_nermin_el'],
    [N, 'Zil çalıyor. Yukarıda, salonda, piyanonun tuşu iniyor. Nermin ağlamıyor; gülüyor.', 'k9_nermin_el'],
    ['nermin', 'Geldim. Geldim demek bu. Otuz yıl sonra.', 'k9_nermin_el'],
    [N, 'Dehlizden kayıkhaneye su yarıp ilerliyorsunuz. Dışarıda yağmur Nermin’in yüzüne vuruyor; o da yüzünü kaldırıyor.', 'k9_nermin_dehliz'],
    ['nermin', 'Yağmur. Otuz yıldır yağmuru yalnızca ses olarak biliyordum.', 'k9_nermin_dehliz'],
    [N, 'Salih merdivenin başında. Defterleri ve iki halıyı sırtına almış; nefes nefese.']],
    next: 'i5c' },

  i5c: { set: 'yali', mood: 'yagmur', on: ['nermin', 'salih'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Otur Salih Usta.', y: 1, cevap: 'Otururum. Bir dakika.' }, { t: '(halıları al)', y: 0 }, { t: 'Kalbin!', y: -1, cevap: 'Kalbim burada. Bak, yerinde.' }] }],
    lines: [
    [N, 'Salonda Salih halıları yere bırakıp piyanonun yanına çöküyor. Nermin karşısında, sırılsıklam.'],
    ['salih', 'Hepsini çıkardım. Defterleri, halıları. Tezgâh kaldı. Tezgâh ağır.'],
    [N, 'Nermin Salih’e bakıyor. Hastaneden beri ilk kez yüz yüzeler. Bir şey diyecek, diyemiyor.'],
    ['nermin', 'Yoruldun demişsin. Otuz yıl. Hiç yorulmadın sanıyordum.'],
    ['salih', 'Yoruldum. Ama sen bastın ya. Ondan sonra yorgunluk geçti.', 'k9_nermin_el'],
    ['salih', 'Yoruldum. Ama sen çıktın ya. Ondan sonra yorgunluk geçti.', '!k9_nermin_el']],
    ipucu: 'İki insan otuz yıl bir kapının iki yanında durdu. Aralarında durmak da, kenara çekilmek de bir karar.',
    choices: [
      { t: 'Kenara çekil. İkisini baş başa bırak.', to: 'i6', set: 'bas_basa9', guven: { salih: +1, nermin: +1 } },
      { t: 'Salih’e bir bardak çay getir.', to: 'i6', set: 'cay9', guven: { salih: +1 } },
      { t: 'Halıları sermeye başla, ıslakları ayır.', to: 'i6', set: 'hali_ser', guven: { iz: +1 } }] },

  i6: { set: 'yali', mood: 'yagmur', bolum: 'Gece', on: ['nermin'], lines: [
    [N, 'Mutfaktan çıkıp kapıda duruyorsun. Salih Nermin’e bir şey anlatıyor, Nermin gülüyor; sesi kısık ama gerçek.', 'bas_basa9'],
    [N, 'Salih çayı iki elle tutuyor. Nermin de bir bardak istiyor; otuz yıl sonra ilk kez salonda çay içiyor.', 'cay9'],
    [N, 'Islak halıları sandalyelerin üstüne seriyorsun. L ile N yan yana kuruyor.', 'hali_ser'],
    [N, 'Nermin üst kattaki odasına çıkıyor. Otuz yıl önce bıraktığı oda. Taburenin tozu yok; her gece gelip oturmuş.'],
    [N, 'Saç fırçasını eline alıyor, fırçadaki bembeyaz tellere bakıyor. Sonra komodindeki şiir kitabını açıyor.'],
    ['nermin', 'Kupürün arkasındaki “Aramayın”. Onu bu ay ben yazdım. Satış haberini duyunca.'],
    ['nermin', 'Kimse aramasın istedim. Sonra sen geldin, aradın.'],
    [N, 'Pencereden Feride’nin evinin ışığı görünüyor. Herkes orada; Zeynep, Kerem, Salih.']],
    ipucu: 'Nermin otuz yıl sonra kendi odasında. Onu orada mı bırakacaksın, yanına mı alacaksın?',
    choices: [
      { t: '“Gel. Herkes Feride’nin evinde.”', to: 'i7', set: 'nermin_gel', guven: { nermin: +1, feride: +1 } },
      { t: '“Bu gece burada kal. Ben kapıda beklerim.”', to: 'i7', set: 'nermin_oda', guven: { nermin: +1 } },
      { t: '“Aradığım iyi oldu, değil mi?”', to: 'i7', set: 'nermin_sor9' }] },

  i7: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'zeynep', 'kerem', 'nermin?!nermin_oda'], lines: [
    [N, 'Nermin Feride’nin evine giriyor. Duvarda iki halı yan yana asılı: biri L, biri N düğümlü. Aynı merdiven, aynı eksik basamak.', '!nermin_oda'],
    ['nermin', 'Halamın elinden çıkan, benim elimden çıkan. Aynı.', '!nermin_oda'],
    [N, 'Nermin’i odasında bırakıp Feride’nin evine geçiyorsun. Duvarda iki halı yan yana asılı: biri L, biri N düğümlü.', 'nermin_oda'],
    ['feride', 'Bize annelerimizden kalan tek ortak şey bir burun galiba. Nermin’e bak, benim burnum.', 'nermin_gel'],
    [N, 'Çantadaki fotoğrafları Feride’ye veriyorsun. Feride annesinin on altı yaşındaki yüzüne bakıyor ve gülümsüyor.', 'k9_orhan_canta'],
    ['zeynep', 'Sahil güvenlik kaydı: TERAS, 17.40, deniz duvarı. Elimde.', 'k9_orhan_sahil'],
    ['zeynep', 'Orhan’ın söyledikleri tanıklık sayılmaz ama bir telefon kaydı olsaydı... Neyse. Yarın.', 'k9_orhan_kurtar'],
    ['zeynep', 'Yarın Nazan Hanım gelecek. Doktor raporu hazır. Şirket kaydı, Sevim’in nüfusu. Bir tek senet eksik.'],
    [N, 'Mendildeki tel parçasını Zeynep’e veriyorsun. Bir zarfa koyup üstüne yazıyor: “Kesik tel. Pense izi, eksik diş.”', 'g9_parca'],
    [N, 'Masada simitçinin poşeti duruyor. Kerem herkese birer tane dağıtıyor; yarın için ayırdığı ikisini saklıyor.', 'g9_simit']],
    ipucu: 'Teli ne zaman çekeceğiniz, kimin yanınızda olacağını ve kimin sizi engelleyebileceğini belirler.',
    choices: [
      { t: '“Teli sabah çekelim, gün ışığında.”', to: 'i7b', set: 'plan_sabah', guven: { nermin: +1 } },
      { t: '“Alacakaranlıkta. Taşıyıcılar gelmeden.”', to: 'i7b', set: 'plan_aksam', guven: { feride: +1 } },
      { t: '“Gece yarısı. Yirmi bir vuruşla.”', to: 'i7b', set: 'plan_gece', guven: { salih: +1 } }] },

  i7b: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride', 'zeynep'], lines: [
    ['zeynep', 'Sabah. Hâkim gün ışığını sever, ben de. Ama taşıyıcılar öğlen geliyorsa vaktimiz dar.', 'plan_sabah'],
    ['zeynep', 'Alacakaranlık. Altıya yetişir, sıkışık ama yetişir. Kerem kapıda dursun.', 'plan_aksam'],
    ['zeynep', 'Gece yarısı mı? Altıda süre doluyor. Ama yirmi bir vuruş senin dediğin gibi bir anahtarsa, ben karışmam. Bir yolunu buluruz.', 'plan_gece'],
    [N, 'Zeynep dosyasını toplayıp kapıya yürüyor. Kerem ona şemsiye tutuyor; ikisi yokuşta küçülüyor.'],
    [N, 'Feride’nin evinde ışıklar sönüyor. Nermin kanepede, Feride yanındaki koltukta; ikisi de uyumuyor, ikisi de konuşmuyor.'],
    ['feride', 'Annem fırtınalı gecelerde bize masal anlatırdı. Hep aynı masalı: yalıdan kaçan bir kız.'],
    ['feride', 'Sonunu hiç anlatmazdı. Şimdi biliyorum, sonu yok. Kız hâlâ kaçıyor.']],
    ipucu: 'Fırtınalı bir gecede söylenen tek bir cümle, yarın kimin kendini nasıl hissedeceğini değiştirir.',
    choices: [
      { t: '“Yarın masalın sonunu yazarız.”', to: 'g9mum', set: 'masal_son', guven: { feride: +1, nermin: +1 } },
      { t: '“Uyuyun. Ben pencerede beklerim.”', to: 'g9mum', set: 'pencere9', guven: { feride: +1 } },
      { t: 'Yalıya dön, piyanonun yanında yat.', to: 'g9mum', set: 'piyano_nobet', guven: { sir: +1 } }] },
  // Eklenen sahne (komplikasyon): fırtınada elektrik kesiliyor.
  g9mum: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], soru: 'Karanlıkta ne yapacaksın?', lines: [
    [N, 'Gece yarısına doğru bir şimşek çakıyor ve ışıklar sönüyor. Bütün sahil bir anda kararıyor.'],
    [N, 'Feride’nin getirdiği mum sepeti kapının yanında. Kibrit kutusu ıslak; içinde üç kuru çöp kalmış.'],
    ['feride', 'Annem fırtınada hep mum yakardı. Ama bir kere yakmamıştı. “Karanlıkta da bir şey görülür” demişti.'],
    [N, 'Karanlıkta Nermin’in nefesi duyuluyor. Otuz yıl mum ışığında yaşamış biri için karanlık yabancı değil.']],
    ipucu: 'Bir mum herkesi birbirine gösterir. Karanlık ise herkesi aynı yere oturtur.',
    choices: [
      { t: 'Üç çöpü de dene, mumları yak.', to: 'g9mum2', set: 'g9_mum' },
      { t: 'Kibriti cebine koy. Karanlıkta otur, fırtınayı dinle.', to: 'g9mum2', set: 'g9_karanlik' }] },
  g9mum2: { set: 'kuzguncuk_oda', mood: 'gece', on: ['feride'], lines: [
    [N, 'Üçüncü çöp tutuşuyor. Mumun ışığında iki halının merdiveni duvarda titriyor. Nermin ışığa bakıp gözlerini kısmıyor; bu ışığı tanıyor.', 'g9_mum'],
    ['feride', 'Annem de böyle bakardı mumlara. Bir şey sayar gibi.', 'g9_mum'],
    [N, 'Karanlıkta oturuyorsunuz. Bir süre sonra Nermin alçak sesle saymaya başlıyor: bir, iki, üç. Yirmi bire kadar. Feride de katılıyor.', 'g9_karanlik'],
    ['feride', 'Annem bunu pencerede sayardı. Şimdi yanımda biri sayıyor.', 'g9_karanlik'],
    [N, 'Saat bire doğru elektrik geri geliyor. Kimse kalkıp ışığı yakmıyor.'],
    [N, 'Dışarıda lodos hâlâ esiyor ama camlar artık titremiyor. Feride’nin başı koltuğun kenarına düşüyor; ilk kez uyuyor.']],
    next: 'i8' },

  i8: { set: 'yali', mood: 'gece', on: [], son: true, lines: [
    [N, 'Gecenin üçünde yalının önünde bir motor sesi. Pencereden bakıyorsun: farları sönük bir minibüs yokuşta duruyor.', '!piyano_nobet'],
    [N, 'Gecenin üçünde piyanonun yanında uyanıyorsun. Bahçede bir el feneri, yokuşta farları sönük bir minibüs. Kalktığında ayak sesleri çoktan bahçe kapısında.', 'piyano_nobet'],
    [N, 'Salona indiğinde piyano bir metre kaydırılmış, battaniyeye sarılmış. Levhanın çevresi yağlanmış; biri açmayı yeniden denemiş.'],
    [N, 'Halıda iki iz var: biri balık kılçığı tabanlı, biri düz, pahalı bir deri tabanın.'],
    [N, 'Piyanonun üstünde bir kartvizit: “Noter yarın, on dört kasım akşam dokuzda, yalıda. Piyano da gidecek. T.S.”'],
    [N, 'Bahçede, fırtınanın dindiği yerde, gül ağacının goncası açmış. Kırmızı.']],
    gelecek: 'On dört kasım. Altıda mahkemenin süresi doluyor, dokuzda noter geliyor. Arada bir tel, bir şarkı ve bir basamak var.' }
} };
