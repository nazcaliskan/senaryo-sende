import { N } from '../_ortak.js';

// Aşk-ı Mandal · 1. Sezon · Bölüm 3: "Şarkının Sonu"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/PENCERE_KANON.md
// Mekânlar: apartman (yedi numara, Nermin Hanım’ın dairesi), kafe (Telve), sokak (festival), iskele/safak (Moda iskelesi),
//   gazino (eski Yıldız Sineması), sokak/gece, apartman/gece.
// KARAKTERLER: aras, deniz, ege, nermin, husnu, bayram, muammer.
// Büyük kararlar: k3_nota_ver / k3_nota_sakla (c4: kutudaki dört nota), k3_ege_git / k3_konser (c5: Ege’nin iki bileti).
// Okunan önceki bayraklar: k2_ege_dinle, k2_ege_kov, k2_oy_hayir, k2_oy_evet, gece_aras, gece_deniz, gece_nermin, k1_not_eski, k1_not_yeni.
// Mini oyunlar: p3sira (dört nota), p3ara (sinemanın kulisi).

export const cast = {
  husnu: { ad: 'Kapıcı Hüsnü', renk: 0x5a4a32, sac: 0x3a3a3a, ek: ['biyik'] },
  bayram: { ad: 'Kaptan Bayram', renk: 0x1c2a48, sac: 0xe0ddd8, aks: 'kaptan', ek: ['biyik'] },
  muammer: { ad: 'Muammer Bey', renk: 0x4a4f5c, sac: 0xe8e6e0, ek: ['biyik', 'baston', 'ceket'] }
};

export const bolum3 = {
  start: 'p3soguk',
  gorevler: [
    { id: 'p3_festival', ad: 'Festival günü', alt: 'Sokak festivali bu akşam eski Yıldız Sineması’nda bir konserle bitecek. Aras orada çalacak.',
      adimlar: [{ id: 'nota', ad: 'Dört notayı sırala' }, { id: 'salon', ad: 'Sinemanın kulisine bak' }, { id: 'husnu', ad: 'Hüsnü Efendi’ye yardım et' }], gerek: 2,
      odul: { guven: { deniz: +1 }, not: 'Deniz sana biraz daha yakın.' } }],
  onceki: [
    ['Ege’ye bir saat verdin. Moda sahilinde konuştunuz.', 'k2_ege_dinle'],
    ['Ege’yi gönderdin.', 'k2_ege_kov'],
    ['Toplantıda “hayır” dedin.', 'k2_oy_hayir'],
    ['Toplantıda “evet” dedin.', 'k2_oy_evet'],
    ['Fırtına sabahı ipte Aras’tan bir not vardı: “Dairemi satıyorum. Dedem için.”']],
  nodes: {
    p3soguk: { set: 'gazino', mood: 'gece', soguk: true, lines: [
      [N, 'Eski bir sinema salonu. Perdenin önünde bir piyano, salonda kırk sandalye.'],
      [N, 'Şarkı yükseliyor, yükseliyor ve yine aynı yerde susuyor.'],
      [N, 'Salondaki herkes başını çevirip sana bakıyor.'],
      [N, 'Üç saat önce bir teneke kutunun dibinde dört nota bulmuştun.']],
      next: 'c1' },

    c1: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 3 · Şarkının Sonu', lines: [
      [N, 'Cumartesi sabahı. Aras’ın notu hâlâ elinde: “Dairemi satıyorum. Dedem için. Sana söylemek istedim. Karşıdan.”'],
      [N, 'Karşıda yeşil perde kapalı. Pervazdaki fesleğen saksısı içeri alınmış; Aras ilk kez pencereyi boşaltmış.'],
      [N, 'Sokağın başına renkli bayraklar asılıyor. Bugün Moda’nın sokak festivali; akşam eski Yıldız Sineması’nda bir konser var. Afişte küçük harflerle bir ad: Aras Yalın.'],
      [N, 'Mandal ipin ortasında, boş. Bir cevap bekliyor.']],
      ipucu: 'Aras sana bir şey söyledi ve cevap bekliyor. Cevabın, ona bu akşam nasıl bakacağını belirler.',
      choices: [
        { t: 'Mandala bir not tak: “Satma. Bir yolu vardır.”', to: 'c1b', set: 'c3_satma', guven: { aras: +1 } },
        { t: 'Mandala bir not tak: “Dedene iyi bak. Bu akşam dinlemeye geleceğim.”', to: 'c1b', set: 'c3_gelecegim', guven: { aras: +1 } },
        { t: 'Bir şey yazma. Telve’ye in.', to: 'c1b', set: 'c3_yazmadin' }] },

    c1b: { set: 'sokak', mood: 'sokak', on: ['nermin', 'husnu'], lines: [
      [N, 'Kapıdan çıkar çıkmaz yukarıdan bir miyavlama geliyor. Nermin Hanım’ın kedisi Paşa festival bayraklarını kovalarken Telve’nin tentesine atlamış; şimdi inemiyor.'],
      [N, 'Nermin Hanım ikinci katın penceresinde, sabahlığının üstüne hırkasını geçirmiş.'],
      ['nermin', 'Paşa! Aşağı in. Bütün sokağa rezil ettin beni.'],
      ['husnu', 'Merdiven bodrumda. Bir bakayım, yarım saate getiririm.'],
      [N, 'Paşa tentenin kenarında bir ileri bir geri yürüyor. Tente her adımda biraz daha sarkıyor; altında kahve kuyruğu birikmiş, herkes yukarı bakıyor.']],
      ipucu: 'Paşa inmeyi bilmiyor. Onu kimin, nasıl indirdiği Nermin Hanım’ın aklında kalır.',
      choices: [
        { t: 'Telve’nin sandalyesine çık, Paşa’yı kendin al.', to: 'c2', set: 'p3_pasa_sen', guven: { nermin: +1 } },
        { t: 'Hüsnü Efendi’yi bekle, merdiveni getirsin.', to: 'c2', set: 'p3_pasa_husnu' },
        { t: 'Deniz’den bir tabak sardalya iste. Paşa kendi insin.', to: 'c2', set: 'p3_pasa_sardalya', guven: { deniz: +1 } }] },

    c2: { set: 'kafe', mood: 'kafe', on: ['deniz'], lines: [
      [N, 'Sandalyeye çıkıp Paşa’yı ensesinden alıyorsun; tırnakları bileğinde üç ince çizgi bırakıyor. Nermin Hanım pencereden yalnızca başını sallıyor.', 'p3_pasa_sen'],
      [N, 'Hüsnü Efendi merdiveni getirdiğinde Paşa çoktan inmiş, merdivenin dibinde yalanıyor. Hüsnü Efendi merdiveni geri götürürken söyleniyor.', 'p3_pasa_husnu'],
      [N, 'Deniz tabağı tentenin altına koyunca Paşa iki saniyede aşağıda. “Bu sokakta herkes karnı doyunca iner” diyor Deniz.', 'p3_pasa_sardalya'],
      [N, 'Telve’nin önüne bir masa kurulmuş. Üstünde büyük bir cam kavanoz var; etiketinde Deniz’in tebeşir harfleriyle “Askıda kahve. Muammer Bey için.” yazıyor.'],
      ['deniz', 'Aras’ın dedesi. Bakımevinde. Aras dairesini satacakmış, duydun mu? Herkes duydu. Bu sokakta sır yarım gün dayanır.'],
      ['deniz', 'Bugün bütün festivalin kahvesi benden. Parası bu kavanoza. Aras’a söylemeyeceğim; kendi gururunu kendi taşısın.'],
      [N, 'Deniz kavanozu tezgâha koyuyor. İçinde şimdiden bozuk paralar ve bir de katlanmış zarf var; birikim zarfı.', 'p2_zarf_ver'],
      [N, 'Kahve kuyruğu sokağın başına kadar uzanmış. Deniz bir yandan cezve sallıyor, bir yandan sana bakıyor; yardım istemeyecek kadar inatçı.']],
      ipucu: 'Deniz bütün gün tek başına çalışacak. Yanında durmak, ona bir şey söylemenin en kısa yolu.',
      choices: [
        { t: 'Önlüğü kap, kavanozun başına geç.', to: 'c2b', set: 'kafe_kampanya', guven: { deniz: +1 } },
        { t: '“Aras’a âşık mıydın, Deniz?”', to: 'c2b', set: 'deniz_ask_sordu' },
        { t: '“Bu kadar iyi biri olmak yorucu olmalı.” Gülümse.', to: 'c2b', set: 'deniz_flort', guven: { deniz: +1 } }] },

    c2b: { set: 'kafe', mood: 'kafe', on: ['deniz', 'husnu'], lines: [
      [N, 'Öğlene kadar kavanozun başındasın. İnsanlara “askıda kahve” anlatıyorsun; Deniz her fincanda bir kere sana bakıp başını sallıyor.', 'kafe_kampanya'],
      ['deniz', 'On beş yaşında bir yaz. Bir hafta. Sonra geçti. Kardeşten öte bir şey o, anlatamam.', 'deniz_ask_sordu'],
      [N, 'Deniz cezveyi sallarken dudağının kenarı kıpırdıyor. “Yorucu” diyor. “Ama biri fark edince biraz azalıyor.”', 'deniz_flort'],
      [N, 'Hüsnü Efendi eski minibüsünü kafenin önüne çekiyor. Arkası katlanır sandalyelerle dolu.'],
      ['husnu', 'Sinemaya kırk sandalye lazım. Bayram Bey’in sırtı tutuldu, ikizler sınavda. Biri yardım etsin; karşılığında tahmin defterime bakmasına izin veririm.'],
      [N, 'Kırmızı kapaklı defterini sallıyor. Yeni bir sayfa açmış: “Konserde şarkı biter mi?” Herkes bir şey yazmış.']],
      ipucu: 'Hüsnü Efendi’nin defteri bu sokağın hafızası. Ona yardım edersen sana bir şey gösterebilir.',
      choices: [
        { t: 'Sandalyeleri birlikte taşıyın.', to: 'c2c', set: 'p3_husnu_sandalye', adim: 'p3_festival.husnu', guven: { nermin: +1 } },
        { t: '“Defterde Deniz ne yazmış?”', to: 'c2c', set: 'p3_husnu_defter', adim: 'p3_festival.husnu' }] },

    c2c: { set: 'sokak', mood: 'sokak', on: ['bayram'], lines: [
      [N, 'Minibüsün yanından geçerken Bayram Bey’i apartmanın basamağında görüyorsun. Bir eli belinde, öbürü korkulukta; doğrulamıyor.'],
      [N, 'Üstünde bayramlık lacivert paltosu var. Koltuğunun altında köşeleri kabarmış, bir kere ıslanıp kurumuş plastik bir dosya taşıyor; paltosunun etekleri çamurlu.'],
      ['bayram', 'Bir şey yok, tayfa. Sabah iskeleye kadar yürüdüm, yokuşta tuttu. Gemide de olurdu, dalga vurur, bel gider.'],
      [N, 'Anahtarı kilide sokuyor ama çeviremiyor. Dosya koltuğunun altından kaymak üzere; bir eliyle bastırıyor.'],
      ['bayram', 'Akşam konsere gelecektim. Muammer’i dinlemeye. Elli yıllık hatırı var.']],
      ipucu: 'Kaptan yardım istemez. Ne yaptığın, akşam onu nerede göreceğini değiştirir.',
      choices: [
        { t: 'Dosyayı tut, onu koluna girip yukarı çıkar. Sonra bir sıcak su torbası doldur.', to: 'c3', set: ['p3_bayram_torba', 'p3_bayram_dosya'], guven: { nermin: +1 } },
        { t: 'Eczaneye koş, bir bel bandı al.', to: 'c3', set: ['p3_bayram_bant', 'p3_bayram_dosya'] },
        { t: '“Akşam size ön sıradan bir sandalye ayırırım, kaptanım.” Yoluna devam et.', to: 'c3', set: 'p3_bayram_sandalye' }] },

    c3: { set: 'apartman', mood: 'apartman', on: ['nermin'], lines: [
      [N, 'Kırk sandalyeyi iki seferde taşıyorsunuz. Hüsnü Efendi her sandalyeyi sayıyor; otuz dokuzda takılıp baştan başlıyor.', 'p3_husnu_sandalye'],
      [N, 'Hüsnü Efendi defteri açıyor. Deniz’in satırında tek bir rakam var, “2”, yanında küçük bir kalp. Neyin ikisi, Hüsnü Efendi de bilmiyor.', 'p3_husnu_defter'],
      [N, 'Bayram Bey’in dosyası merdivende elinden kayıyor. Plastiğin altından resmî bir yazının antetli köşesi görünüyor; Bayram Bey dosyayı senden alıp hemen paltosunun içine sokuyor.', 'p3_bayram_dosya'],
      [N, 'Öğleden sonra Nermin Hanım seni kapısına çağırıyor. Dairesinde yedi saat var; hepsi başka saati gösteriyor. Masada pullu ama damgasız, sararmış bir zarf.'],
      ['nermin', 'Bileğine merhem sür. Paşa’nın tırnakları temiz değildir.', 'p3_pasa_sen'],
      ['nermin', 'Bu akşam sinemada Muammer çalacakmış. Bakımevi getiriyor. Altmış iki yıl önce o ipi geren çocuk. Aras’ın dedesi.'],
      ['nermin', 'Bu zarf benim cevabım. 1964’te yazdım. Göndermedim. Babam bizi Ankara’ya götürdü. Ben geri döndüğümde o evlenmişti.'],
      [N, 'Nermin Hanım zarfın köşesini parmağıyla düzeltiyor. Elleri titremiyor; altmış yıl beklemiş biri titremez.'],
      ['nermin', 'Sen gençsin. Söyle bana. Bu akşam gideyim mi? Yoksa bu zarf bir çekmecede ölsün mü?']],
      ipucu: 'Nermin Hanım altmış yıllık bir cevabı soruyor. Ne dediğin, onun bu binada kime güveneceğini belirler.',
      choices: [
        { t: '“Gelin. Ben yanınızda otururum.”', to: 'c3b', set: 'muammer_davet', guven: { nermin: +1 } },
        { t: '“Zarfı postalayın. Bakımevine. Kendi okusun.”', to: 'c3b', set: 'mektup_posta' },
        { t: '“Çekmecede kalsın. Bazı cevaplar sahibini bekler.”', to: 'c3b', set: 'mektup_cekmece' }] },

    c3b: { set: 'apartman', mood: 'apartman', on: ['nermin'], lines: [
      ['nermin', 'Yanımda oturursun. Peki. Ama elimi tutmak yok. Ben kırk bir yıldır yöneticiyim.', 'muammer_davet'],
      ['nermin', 'Postalayayım. Altmış iki yıl sonra bir pul. Postacı ne der bakalım.', 'mektup_posta'],
      ['nermin', 'Haklısın. Sahibini bekler. Ben de onu beklerim.', 'mektup_cekmece'],
      [N, 'Nermin Hanım zarfı kaldırırken eli bir an duruyor. “Senin babaannen biliyordu bunu” diyor. “Saniye her şeyi bilirdi. Kutuyu sana bırakması boşuna değil.”'],
      [N, 'Kutu. Teneke kutu. Hâlâ okumadığın kâğıtlar var.']],
      next: 'c3c' },

    c3c: { set: 'sokak', mood: 'sokak', on: ['aras'], lines: [
      [N, 'Fırının önünde Aras’la karşılaşıyorsun. Kucağında bir torba simit, koltuğunun altında nota kâğıtları. Festival kalabalığının içinde kimseye çarpmadan yürümeye çalışıyor.'],
      ['aras', 'Notunu aldım. Sağ ol. Bu akşam gelirsen, ön sıraya oturma. Ön sırada dedem olacak; ben ona bakarsam şarkıyı unuturum.', 'c3_gelecegim'],
      ['aras', 'Notunu aldım. Satmamanın bir yolu yok. Bakımevi her ay bir dairenin kirası kadar. Dedem kalçasını kırarsa ikisi kadar.', 'c3_satma'],
      ['aras', 'Cevap yazmadın. Ben de yazmazdım. Bazı notların cevabı olmaz.', 'c3_yazmadin'],
      [N, 'Aras bir simidi ikiye bölüp yarısını sana uzatıyor. Susamlar avucuna dökülüyor.'],
      ['aras', 'Bu akşam son kez çalacağım bu şarkıyı. Sonra dairemi boşaltacağım. Bir yerde bitmesi lazım.'],
      [N, 'Yanından bir çocuk balonla koşup geçiyor. Aras balona bakıyor, sonra sana; yarım kalan bir cümlenin ortasında durur gibi.']],
      ipucu: 'Aras bir şeyi bitirmek istiyor. Ne dediğin, onun bitirdiği şeyin şarkı mı sokak mı olacağını değiştirebilir.',
      choices: [
        { t: '“Son kez çalma. İlk kez çal.”', to: 'c3e', set: 'p3_aras_ilk', guven: { aras: +1 } },
        { t: '“Bitirmek zorunda değilsin.”', to: 'c3e', set: 'p3_aras_bitirme' }] },

    c3e: { set: 'sokak', mood: 'sokak', on: ['husnu'], lines: [
      [N, 'Festivalin ortasına beyaz bir stant kurulmuş: “Leylak Rezidans. Yakında.” Genç bir çalışan broşür dağıtıyor; broşürün kapağında senin pencerenin olduğu cephe var.'],
      [N, 'Broşürün içinde küçük bir satır: “Komşularımızın desteğiyle.” Toplantıda “evet” demiştin. Hüsnü Efendi broşürü okuyup sana bakmadan katlıyor.', 'k2_oy_evet'],
      [N, 'Broşürün içinde küçük bir satır: “Bütün maliklerle görüşmeler sürüyor.” Toplantıda “hayır” demiştin; standın önündeki biri seni gösterip yanındakine bir şey fısıldıyor.', 'k2_oy_hayir'],
      [N, 'Standın masasında binanın maketi duruyor. Maket tertemiz; cephesinde ne ip var ne mandal.'],
      ['husnu', 'Maketi yapan bu sokağa hiç gelmemiş. Gelse ipi görürdü.']],
      ipucu: 'Stant Ege’nin şirketinin. Ne yaptığın, akşam Ege’nin sana ilk ne söyleyeceğini belirler.',
      choices: [
        { t: 'Bir broşürü yırt, şerit yap. Maketin iki penceresi arasına ip olarak ger.', to: 'c4', set: 'p3_maket_ip', guven: { aras: +1 } },
        { t: 'Bir broşür al, Ege’ye sormak için cebine koy.', to: 'c4', set: 'p3_brosur_ege', guven: { ege: +1 } },
        { t: 'Masadaki broşürleri topla, kâğıt kumbarasına at.', to: 'c4', set: 'p3_brosur_at', guven: { nermin: +1, ege: -1 } }] },

    c4: { set: 'apartman', mood: 'apartman', lines: [
      [N, 'Teneke kutuyu dolaptan indiriyorsun. En dipte, kapağın içine yapışmış iki kâğıt duruyor. Biri Aras’ın eğik yazısı: “Yarın alçı çıkıyor. Dokuzda kapında. Karşıdan.”'],
      [N, 'Öbürü senin, on bir yaşındaki yamuk el yazın. Hiç gönderilmemiş: “Sonunu buldum! Mi, re, do, sonra yine mi. Karşıdan.”'],
      [N, 'Ertesi sabah dokuzda kapıda biri vardı belki. Ama sen o sabah annenle Eskişehir’e dönmüştün. Kimse kimseye söylememişti.'],
      [N, 'Kapağın içinde babaannenin ince yazısıyla bir satır daha var: “Bir gün geri dönersen, karşıya bak. Hâlâ bekliyor. S.”']],
      next: 'p3sira' },

    p3sira: { set: 'apartman', mood: 'apartman', lines: [
      [N, 'Dört nota. Mırıldanarak deniyorsun. Sıra yanlış olursa şarkı yine susacak.']],
      ipucu: 'Önce mi, sonra re, sonra do, en son yine mi.',
      oyun: { tur: 'sira', soru: 'Şarkının sonu: dört notayı sırala.', hata: 3,
        kartlar: ['Mi', 'Re', 'Do', 'Yine mi'],
        sonucMetni: { dogru: 'Mi, re, do, mi. Mırıldandığında odanın içi bir an ısınıyor. On yedi yıl önce bulduğun son bu.', yanlis: 'Notalar karışıyor. Ama kâğıt elinde; doğrusu orada yazıyor.' } },
      choices: [
        { t: 'Dört notayı sıraladın.', to: 'c4b', sonuc: 'dogru', set: 'p3_nota_tam', adim: 'p3_festival.nota' },
        { t: 'Notalar karıştı.', to: 'c4b', set: 'p3_nota_karisik' }] },

    c4b: { set: 'apartman', mood: 'apartman', lines: [
      [N, 'Kâğıdı elinde tutuyorsun. Bu akşam Aras sinemada şarkıyı çalacak ve yine aynı yerde susacak. Sonu sende.'],
      [N, 'Ama Aras dairesini satıyor. Belki bu şarkıyla birlikte bu sokaktan da gidecek. Belki bir son, birini gitmeye ikna eder.']],
      soru: 'Dört notayı Aras’a verecek misin?',
      ipucu: 'Sonu verirsen şarkı tamamlanır. Ama tamamlanan bir şarkıyı insan bırakıp gidebilir.',
      choices: [
        { t: 'Notayı ipe tak, karşıya gönder. Konserden önce görsün.', to: 'c4d', set: 'k3_nota_ver', guven: { aras: +1 },
          buyuk: 'Şarkının sonunu Aras’a gönderdin.' },
        { t: 'Notayı cebine koy. Sonu şimdilik sende kalsın.', to: 'c4d', set: 'k3_nota_sakla',
          buyuk: 'Şarkının sonunu kendine sakladın.' }] },

    c4d: { set: 'kafe', mood: 'kafe', on: ['deniz'], lines: [
      [N, 'İskeleye inerken Telve’nin önünden geçiyorsun. Deniz kavanozu boşaltmış; bozuklukları onarlık kuleler yapıp tezgâha diziyor.'],
      ['deniz', 'Dört yüz on iki lira. Bir ameliyatın köşesini bile tutmaz, biliyorum.'],
      ['deniz', 'Ama saymazsam elim boş kalıyor. Saymama yardım et ya da git, ikisi de olur.'],
      [N, 'Kulelerden biri devriliyor. Bozukluklar tezgâhtan yuvarlanıp kapının eşiğine kadar gidiyor.']],
      ipucu: 'Kavanoz bir gün birinin işine yarayacak. İçine ne koyduğun, kimin aklında kalacağını belirler.',
      choices: [
        { t: 'Cüzdanındaki parayı kavanoza boşalt.', to: 'c5', set: 'p3_kavanoz_para', guven: { deniz: +1 } },
        { t: 'Eşiğe kadar eğil, bozuklukları topla, kuleyi yeniden diz.', to: 'c5', set: 'p3_kavanoz_say', guven: { deniz: +1 } },
        { t: 'Kavanoza bir kâğıt at: “Bu sokak seni bırakmaz. Karşıdan değil, aşağıdan.”', to: 'c5', set: 'p3_kavanoz_not', guven: { aras: +1 } }] },

    c5: { set: 'iskele', mood: 'safak', on: ['ege'], lines: [
      [N, 'Mandal karşıya kayıyor. Yeşil perde bir karış aralanıyor, bir el kâğıdı alıyor ve perde yeniden kapanıyor.', 'k3_nota_ver'],
      [N, 'Akşamüstü Moda iskelesine iniyorsun. İskelenin başında Ege duruyor; elinde iki vapur bileti.'],
      ['ege', 'Dört yıl önce Adalar’a gidecektik, hatırlıyor musun? Son vapurla. Biletleri almıştım. Sonra telefon geldi.'],
      ['ege', 'Saat sekizde vapur var. Konserle aynı saatte. Biliyorum. Bir şey sormayacağım; yalnızca biletler burada.'],
      ['ege', 'Maketin ipini sen germişsin. Stanttaki çocuk fotoğrafını attı. Haklısın; o ip projede kalacak.', 'p3_maket_ip'],
      ['ege', 'Broşür cebinden görünüyor. O satırı ben yazmadım; sildirmeyi de beceremedim.', 'p3_brosur_ege'],
      ['ege', 'Broşürleri kumbaraya atmışsın. Stanttaki çocuğun bugün ilk günüydü, az kalsın ağlayacaktı.', 'p3_brosur_at'],
      [N, 'Ege biletlerden birini sana uzatıyor. Kaşının üstündeki yara izi akşam ışığında beyazlamış.'],
      ['ege', 'Ortağım Defne pazartesi geliyor. Proje hızlanacak. Bu vapur, bu binadan önce son konuşma şansım olabilir.', 'k2_ege_dinle'],
      ['ege', 'Beni göndermiştin. Haklıydın. Ama bu bileti dört yıldır cüzdanımda taşıyorum.', 'k2_ege_kov']],
      soru: 'Saat sekizde nerede olacaksın?',
      ipucu: 'İki yer, aynı saat. Biri dört yıl önceye, biri on yedi yıl önceye gidiyor.',
      choices: [
        { t: 'Bileti al. Vapura bin.', to: 'c6e', set: 'k3_ege_git', guven: { ege: +1, aras: -1 },
          buyuk: 'Konser yerine Ege’yle son vapura bindin.' },
        { t: 'Bileti geri ver. “Bu akşam bir şarkı bitecek, Ege.”', to: 'p3ara', set: 'k3_konser', guven: { aras: +1 },
          buyuk: 'Ege’nin biletini geri verdin, konsere gittin.' }] },

    c6e: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Vapur iskeleden ayrılıyor. Ege pencere kenarına oturuyor; sade, şekersiz bir çay söylüyor ve dokunmuyor.'],
      ['ege', 'Lizbon’da her sabah bir pencere çizdim. Her pencerenin kenarında bir makara. Birini bekliyordum, ama bekleyen kişi ben değildim; binalardı.'],
      [N, 'Kınalıada’nın ışıkları yaklaşırken telefonun titriyor. Deniz: “Konser başladı. Şarkı yine susacak galiba. Sen neredesin?”'],
      [N, 'Ege mesajı görüyor. Bir şey demiyor. Çakıl taşını avucunda çeviriyor.'],
      ['ege', 'Dönünce her şey değişecek. Bunu sana söylemek istedim. Ne olursa olsun, ben yapmadım. Unutma.']],
      ipucu: 'Ege bir şeyden önce bir şey söylüyor. Ona ne cevap verdiğin, yarın onun kapısını çalıp çalmayacağını belirler.',
      choices: [
        { t: '“Neyi yapmadın, Ege?”', to: 'c6f', set: 'p3_ege_ne' },
        { t: 'Başını omzuna yasla.', to: 'c6f', set: 'p3_ege_omuz', guven: { ege: +1 } }] },

    c6f: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Kınalıada’da vapur on dakika bekliyor. Güvertede bir martı korkuluğa konuyor ve Ege’nin çay tabağındaki şekere uzanıyor.'],
      [N, 'Ege elini sallıyor; martı şekeri bırakıp onun kâğıt biletini kapıyor ve havalanıyor.'],
      ['ege', 'Dört yıl sakladığım bilet. Bir martı aldı. Bu şehir benimle dalga geçiyor.'],
      [N, 'Ceketinin cebinde Aras’ın öğlen verdiği yarım simit hâlâ duruyor. Martı direğin tepesinde, bileti gagasında, sana bakıyor.']],
      ipucu: 'Elinde bir yarım simit var. Kime gittiği, bu gecenin kimde nasıl kalacağını belirler.',
      choices: [
        { t: 'Simidi martıya fırlat. Belki bileti bırakır.', to: 'c7', set: 'p3_simit_marti' },
        { t: 'Simidi ikiye böl, yarısını Ege’ye ver.', to: 'c7', set: 'p3_simit_ege', guven: { ege: +1 } },
        { t: 'Simidi cebinde tut. Aras’ın simidi.', to: 'c7', set: 'p3_simit_sakla', guven: { aras: +1 } }] },

    p3ara: { set: 'gazino', mood: 'gazino', on: ['husnu'], lines: [
      [N, 'Eski Yıldız Sineması’nın kulisi tozlu ve sıcak. Kırk sandalye dizilmiş; perdenin önünde Muammer Bey’in getirdiği eski bir piyano duruyor.'],
      ['husnu', 'Bir şeyler kaybolmuş burada. Bayram Bey düdüğünü düşürmüş, Nermin Hanım’ın kedisi tasmasını. Ben de ikinci kalemimi.']],
      ipucu: 'Kulis karanlık. Kaybolan şeyler genelde basamakların dibinde ya da sahnenin kenarında olur.',
      oyun: { tur: 'ara', soru: 'Konserden önce kulisi topla.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sandalye', ad: 'Basamaklar', t: 'Basamağın altında pirinç bir düdük. Bayram Bey’in. Kenarına bir çapa kazınmış.' },
          { yer: 'ortu', ad: 'Sahne', t: 'Sahnenin kenarında küçük, kırmızı bir kedi tasması. Paşa sinemaya da gelmiş demek.' },
          { yer: 'mum', ad: 'Sahne ışıkları', t: 'Sahne ışıklarının dibinde yeşil bir kurşun kalem. Hüsnü Efendi’nin ikinci kalemi; ucu tahmin defterini çok yazmış.' },
          { yer: 'duvar', ad: 'Sahne perdesi', bos: true, t: 'Perdenin yanında solmuş bir afiş: 1971, bir aşk filmi. Başrolde kimse tanımadığın biri.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parke gıcırdıyor. Elli yıllık bir ses.' }],
        sonucMetni: { tamam: 'Düdük, tasma, kalem. Hüsnü Efendi kalemini görünce seni defterine yazıyor: “Kaybolanı bulur.”', eksik: 'Işıklar kararıyor. Konser başlıyor.' } },
      choices: [
        { t: 'Kulisi topladın.', to: 'c5k', sonuc: 'tamam', set: 'p3_kulis_tam', adim: 'p3_festival.salon' },
        { t: 'Kulise şöyle bir baktın.', to: 'c5k', set: 'p3_kulis_yarim' }] },

    c5k: { set: 'gazino', mood: 'gazino', on: ['muammer'], lines: [
      [N, 'Konserden on dakika önce kulisin kapısı açılıyor. Bakımevinin görevlisi Muammer Bey’in tekerlekli sandalyesini içeri itip sigara içmeye çıkıyor.'],
      ['muammer', 'Saniye’nin torunu. Gözlerinden bildim. Gel, bir şey soracağım.'],
      ['muammer', 'Nermin gelecek mi? Kimse bana söylemiyor. Gelecekse şapkamı düzelt. Gelmeyecekse çıkar, kimse beni beklerken görmesin.'],
      [N, 'Fötr şapkası biraz yana kaymış. Elleri dizinde; parmakları görünmeyen tuşlara basıyor.'],
      [N, 'Salondan Bayram Bey’in sesi geliyor: “Ön sıradaki sandalye benim, tayfa ayırdı.”', 'p3_bayram_sandalye']],
      ipucu: 'Muammer Bey altmış yıldır bekliyor. Ne söylediğin, salona nasıl gireceğini belirler.',
      choices: [
        { t: 'Şapkasını düzelt. “Gelecek.”', to: 'c6', if: 'muammer_davet', set: 'p3_muammer_sapka', guven: { nermin: +1 } },
        { t: 'Şapkasını düzelt. “Bilmiyorum. Siz yine de hazır olun.”', to: 'c6', set: 'p3_muammer_hazir' },
        { t: 'Şapkayı dizine koy. “Bu akşam torununuzu dinleyin, kimseyi beklemeyin.”', to: 'c6', set: 'p3_muammer_bekleme', guven: { aras: +1 } }] },

    c6: { set: 'gazino', mood: 'gece', on: ['aras', 'muammer', 'nermin'], lines: [
      [N, 'Salon dolu. Ön sırada tekerlekli sandalyesiyle Muammer Bey; bembeyaz bıyık, fötr şapka. Yanında Nermin Hanım dimdik oturuyor.', 'muammer_davet'],
      [N, 'Salon dolu. Ön sırada tekerlekli sandalyesiyle Muammer Bey; bembeyaz bıyık, fötr şapka. Yanındaki sandalye boş.', '!muammer_davet'],
      [N, 'Nermin Hanım yanına oturunca Muammer Bey’in eli şapkasının kenarına gidiyor; senin düzelttiğin gibi duruyor mu diye.', 'p3_muammer_sapka'],
      [N, 'Muammer Bey şapkası dizinde, başı açık oturuyor. Bembeyaz saçları sahne ışığında parlıyor.', 'p3_muammer_bekleme'],
      [N, 'Aras piyanonun başına oturuyor. Lacivert hırkası, dağınık saçları. Salonun içine bir kere bakıyor; seni görünce bir an duruyor.'],
      [N, 'Şarkı başlıyor. Yükseliyor, yükseliyor ve susması gereken yere geliyor. Aras’ın elleri tuşların üstünde bir an asılı kalıyor.'],
      [N, 'Sonra devam ediyor. Mi, re, do, sonra yine mi. Şarkı ilk kez bitiyor. Salon bir saniye nefes almıyor, sonra alkış patlıyor.', 'k3_nota_ver'],
      [N, 'Sonra şarkı yine susuyor. Salondaki herkes başını çevirip sana bakıyor; Aras da. Cebindeki kâğıdın köşesi parmaklarını kesiyor.', 'k3_nota_sakla'],
      ['muammer', 'Bu şarkıyı ben başlattım. Altmış iki yıl önce. Torunum bitirsin istedim. Bitirecek biri lazımdı.']],
      ipucu: 'Konser bitti. Şimdi kimin yanına gittiğin, bu gecenin kimin gecesi olacağını belirler.',
      choices: [
        { t: 'Sahneye çık, Aras’ın yanına git.', to: 'c6b', set: 'sahne_aras', guven: { aras: +1 } },
        { t: 'Muammer Bey’in yanına diz çök, elini tut.', to: 'c6b', set: 'muammer_sahne', guven: { nermin: +1 } },
        { t: 'Arka sırada Deniz’i bul.', to: 'c6b', set: 'deniz_yaninda', guven: { deniz: +1 } }] },

    c6b: { set: 'sokak', mood: 'gece', on: ['bayram'], lines: [
      [N, 'Deniz en arka sırada, kavanozu kucağında oturuyor. Kavanoz dolmuş. “Bunu Aras’a sen ver” diyor. “Benden aldığını söyleme.”', 'deniz_yaninda'],
      [N, 'Herkes alkışlarken sinemanın kapısında Bayram Bey’i görüyorsun. Kuliste bulduğun düdüğü boynuna asmış; seni görünce teşekkür eder gibi başını eğiyor, sonra dışarı çıkıyor.', 'p3_kulis_tam'],
      [N, 'Herkes alkışlarken sinemanın kapısında Bayram Bey’i görüyorsun. Kimseye bir şey demeden dışarı çıkıyor.', '!p3_kulis_tam'],
      [N, 'Kapıda dururken eliyle belini gösteriyor: “Torba sıcak tuttu, tayfa.”', 'p3_bayram_torba'],
      [N, 'Paltosunun altından aldığın bel bandının kenarı görünüyor. Bayram Bey iki parmağını şapkasına götürüp sana selam veriyor.', 'p3_bayram_bant'],
      [N, 'Sokakta yürüyüşü yavaş, şapkası elinde. Apartmanın önünde durup bodrumun penceresine uzun uzun bakıyor. Fırtınadan beri o pencerenin camı çatlak.'],
      ['bayram', 'Gemi su aldı mı, kaptan bilir. Yolcu bilmez. Ama bilmesi gerekir. Bilmesi gerekir mi, tayfa?'],
      [N, 'Sana dönmüyor. Kendi kendine konuşur gibi. Elindeki şapkanın sırma çapası sokak lambasında parlıyor.']],
      ipucu: 'Bayram Bey bir şey taşıyor. Sorarsan kapanır; dinlersen bir gün anlatır.',
      choices: [
        { t: '“Gerekir, kaptanım. Herkes bilmeli.”', to: 'c7', set: 'p3_bayram_bilmeli' },
        { t: 'Bir şey deme. Yanında dur.', to: 'c7', set: 'p3_bayram_sus', guven: { nermin: +1 } }] },

    c7: { set: 'sokak', mood: 'gece', on: ['aras', 'deniz', 'ege'], lines: [
      [N, 'Vapur Moda iskelesine yanaştığında saat on bir. Ege seni yokuşun başına kadar yürütüyor ve orada duruyor; daha öteye gelmiyor.', 'k3_ege_git'],
      [N, 'Martı simidi havada kapmış ama bileti bırakmamıştı. Ege yolda iki kere gülüyor; “Bileti martı aldı” diye, kendi kendine.', 'p3_simit_marti'],
      [N, 'Ege yarım simidi yokuşun başına kadar elinde taşıyor, yemeden. Susamlar ceketine dökülmüş.', 'p3_simit_ege'],
      [N, 'Cebindeki yarım simit ezilmiş. Yokuşun başından karşı pencereye bakıyorsun; ışık yanıyor ama perde kapalı.', 'p3_simit_sakla'],
      [N, 'Ege’nin yüzü bir an kapanıyor. “Bilmiyorum” diyor. “Ama yarın bir şey olacak, hissediyorum. Şirket benden saklıyor.”', 'p3_ege_ne'],
      [N, 'Aras sahnede sana dönüp kâğıdı gösteriyor; senin yamuk el yazın. “Dokuzda kapındaydım” diyor. “On yedi yıl önce. Yoktun.”', 'sahne_aras&k3_nota_ver'],
      [N, 'Aras sahnede sana dönüyor. Elleri hâlâ son tuşun üstünde. “Dokuzda kapındaydım” diyor. “On yedi yıl önce. Yoktun.”', 'sahne_aras&k3_nota_sakla'],
      [N, 'Muammer Bey elini avucunda tutuyor. Parmakları ince ve soğuk. “Saniye’nin torunu” diyor. “Gözlerin onun.”', 'muammer_sahne'],
      [N, 'Bayram Bey başını sallıyor. “Bilmeli” diyor. “Ama kim söyleyecek?” Kapısını kapatıyor.', 'p3_bayram_bilmeli'],
      [N, 'Telefonuna Deniz’den bir fotoğraf geliyor: kavanozun dibinde senin paran, yanında tebeşirle “Sayıldı” yazan bir kâğıt.', 'p3_kavanoz_para'],
      [N, 'Telefonuna Deniz’den bir mesaj geliyor: “Kuleleri saydım, bir tane eksik çıkmadı. Sağ ol.”', 'p3_kavanoz_say'],
      [N, 'Telefonuna Deniz’den bir mesaj geliyor: “Kavanozdaki kâğıdı okudum. Aşağıdan biri olarak teşekkür ederim.”', 'p3_kavanoz_not'],
      [N, 'Gece yarısı sokak yeniden sessizleşiyor. Festival bayrakları rüzgârda hışırdıyor.'],
      [N, 'Apartmanın kapısına geldiğinde Hüsnü Efendi’yi kapının önünde, elinde bir kâğıtla buluyorsun. Yüzü bembeyaz.']],
      next: 'c8' },

    c8: { set: 'apartman', mood: 'gece', son: true, on: ['husnu', 'ege'], lines: [
      [N, 'Leylak Apartmanı’nın kapısına kırmızı mühürlü bir kâğıt yapıştırılmış: “Riskli yapı tespiti. Altmış gün içinde tahliye.”'],
      ['husnu', 'Belediyeden. Akşam asmışlar. Kimse görmemiş. Kim başvurdu, nereden çıktı bu, kimse bilmiyor.'],
      [N, 'Merdivende ayak sesleri. Ege aşağı iniyor; elinde telefonu, yüzü kâğıttan beyaz.'],
      ['ege', 'Bunu ben yapmadım. Yemin ederim. Şirket de yapmadı, bizim için bu daha pahalı.'],
      [N, 'Yukarı çıkıyorsun. Telefonunda bir haftadır açılmamış o sesli mesaj duruyor. Sonunda açıyorsun.'],
      [N, 'Annenin sesi: “Neden oraya gittin, biliyorum. Bir şey söyleyeceğim. Ege’nin mektupları bende. On ikisi de. Açmadım. Yarın sabah oradayım.”']],
      gelecek: 'Annen kapıda, elinde on iki açılmamış mektup. Kapıda kırmızı bir mühür. Ve biri, kimseye söylemeden, bir binanın kaderini değiştirdi.' }
  }
};
