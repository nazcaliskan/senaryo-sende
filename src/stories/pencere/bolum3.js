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
      [N, 'On iki saat önce bir teneke kutunun dibinde dört nota bulmuştun.']],
      next: 'c1' },

    c1: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 3 · Şarkının Sonu', lines: [
      [N, 'Cumartesi sabahı. Aras’ın notu hâlâ elinde: “Dairemi satıyorum. Dedem için. Sana söylemek istedim. Karşıdan.”'],
      [N, 'Karşıda yeşil perde kapalı. Pervazdaki fesleğen saksısı içeri alınmış; Aras ilk kez pencereyi boşaltmış.'],
      [N, 'Sokağın başına renkli bayraklar asılıyor. Bugün Moda’nın sokak festivali; akşam eski Yıldız Sineması’nda bir konser var. Afişte küçük harflerle bir ad: Aras Yalın.'],
      [N, 'Mandal ipin ortasında, boş. Bir cevap bekliyor.']],
      ipucu: 'Aras sana bir şey söyledi ve cevap bekliyor. Cevabın, ona bu akşam nasıl bakacağını belirler.',
      choices: [
        { t: 'Mandala bir not tak: “Satma. Bir yolu vardır.”', to: 'c2', set: 'c3_satma', guven: { aras: +1 } },
        { t: 'Mandala bir not tak: “Dedene iyi bak. Bu akşam dinlemeye geleceğim.”', to: 'c2', set: 'c3_gelecegim', guven: { aras: +1 } },
        { t: 'Bir şey yazma. Telve’ye in.', to: 'c2', set: 'c3_yazmadin' }] },

    c2: { set: 'kafe', mood: 'kafe', on: ['deniz'], lines: [
      [N, 'Telve’nin önüne bir masa kurulmuş. Üstünde büyük bir cam kavanoz var; etiketinde Deniz’in tebeşir harfleriyle “Askıda kahve. Muammer Bey için.” yazıyor.'],
      ['deniz', 'Aras’ın dedesi. Bakımevinde. Aras dairesini satacakmış, duydun mu? Herkes duydu. Aras’ın sokakta sır tutma kapasitesi bir kavanoz.'],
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
      ['husnu', 'Sinemaya kırk sandalye lazım. Bayram Bey’in sırtı tutuldu, ikizler sınavda. Biri yardım etsin, tahmin defterime bakarım sonra.'],
      [N, 'Kırmızı kapaklı defterini sallıyor. Yeni bir sayfa açmış: “Konserde şarkı biter mi?” Herkes bir şey yazmış.']],
      ipucu: 'Hüsnü Efendi’nin defteri bu sokağın hafızası. Ona yardım edersen sana bir şey gösterebilir.',
      choices: [
        { t: 'Sandalyeleri birlikte taşıyın.', to: 'c3', set: 'p3_husnu_sandalye', adim: 'p3_festival.husnu', guven: { nermin: +1 } },
        { t: '“Defterde Deniz ne yazmış?”', to: 'c3', set: 'p3_husnu_defter', adim: 'p3_festival.husnu' }] },

    c3: { set: 'apartman', mood: 'apartman', on: ['nermin'], lines: [
      [N, 'Kırk sandalyeyi iki seferde taşıyorsunuz. Hüsnü Efendi her sandalyeyi sayıyor; otuz dokuzda takılıp baştan başlıyor.', 'p3_husnu_sandalye'],
      [N, 'Hüsnü Efendi defteri açıyor. Deniz’in satırında tek bir rakam var, “2”, yanında küçük bir kalp. Neyin ikisi, Hüsnü Efendi de bilmiyor.', 'p3_husnu_defter'],
      [N, 'Öğleden sonra Nermin Hanım seni kapısına çağırıyor. Dairesinde yedi saat var; hepsi başka saati gösteriyor. Masada pullu ama damgasız, sararmış bir zarf.'],
      ['nermin', 'Bu akşam sinemada Muammer çalacakmış. Bakımevi getiriyor. Altmış iki yıl önce o ipi geren çocuk. Aras’ın dedesi.'],
      ['nermin', 'Bu zarf benim cevabım. 1964’te yazdım. Göndermedim. Babam bizi Ankara’ya götürdü, ben de geri dönünce evlenmişti.'],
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
        { t: '“Son kez çalma. İlk kez çal.”', to: 'c4', set: 'p3_aras_ilk', guven: { aras: +1 } },
        { t: '“Bitirmek zorunda değilsin.”', to: 'c4', set: 'p3_aras_bitirme' }] },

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
        { t: 'Notayı ipe tak, karşıya gönder. Konserden önce görsün.', to: 'c5', set: 'k3_nota_ver', guven: { aras: +1 },
          buyuk: 'Şarkının sonunu Aras’a gönderdin.' },
        { t: 'Notayı cebine koy. Sonu şimdilik sende kalsın.', to: 'c5', set: 'k3_nota_sakla',
          buyuk: 'Şarkının sonunu kendine sakladın.' }] },

    c5: { set: 'iskele', mood: 'safak', on: ['ege'], lines: [
      [N, 'Mandal karşıya kayıyor. Yeşil perde bir karış aralanıyor, bir el kâğıdı alıyor ve perde yeniden kapanıyor.', 'k3_nota_ver'],
      [N, 'Akşamüstü Moda iskelesine iniyorsun. İskelenin başında Ege duruyor; elinde iki vapur bileti.'],
      ['ege', 'Dört yıl önce Adalar’a gidecektik, hatırlıyor musun? Son vapurla. Biletleri almıştım. Sonra telefon geldi.'],
      ['ege', 'Saat sekizde vapur var. Konserle aynı saatte. Biliyorum. Bir şey sormayacağım; yalnızca biletler burada.'],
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
        { t: '“Neyi yapmadın, Ege?”', to: 'c7', set: 'p3_ege_ne' },
        { t: 'Başını omzuna yasla.', to: 'c7', set: 'p3_ege_omuz', guven: { ege: +1 } }] },

    p3ara: { set: 'gazino', mood: 'gazino', on: ['husnu'], lines: [
      [N, 'Eski Yıldız Sineması’nın kulisi tozlu ve sıcak. Kırk sandalye dizilmiş; perdenin önünde Muammer Bey’in getirdiği eski bir piyano duruyor.'],
      ['husnu', 'Bir şeyler kaybolmuş burada. Bayram Bey düdüğünü düşürmüş, Nermin Hanım’ın kedisi tasmasını. Ben de ikinci kalemimi.']],
      ipucu: 'Kulis karanlık. Kaybolan şeyler genelde sandalyelerin dibinde ya da örtülerin altında olur.',
      oyun: { tur: 'ara', soru: 'Konserden önce kulisi topla.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sandalye', ad: 'Sandalye', t: 'Bir sandalyenin altında pirinç bir düdük. Bayram Bey’in. Kenarına bir çapa kazınmış.' },
          { yer: 'ortu', ad: 'Masa örtüsü', t: 'Örtünün altında küçük, kırmızı bir kedi tasması. Paşa sinemaya da gelmiş demek.' },
          { yer: 'mum', ad: 'Şamdan', t: 'Şamdanın dibinde yeşil bir kurşun kalem. Hüsnü Efendi’nin ikinci kalemi; ucu tahmin defterini çok yazmış.' },
          { yer: 'duvar', ad: 'Afiş duvarı', bos: true, t: 'Duvarda solmuş bir afiş: 1971, bir aşk filmi. Başrolde kimse tanımadığın biri.' },
          { yer: 'zemin', ad: 'Sahne', bos: true, t: 'Sahnenin tahtaları gıcırdıyor. Elli yıllık bir ses.' }],
        sonucMetni: { tamam: 'Düdük, tasma, kalem. Hüsnü Efendi kalemini görünce seni defterine yazıyor: “Kaybolanı bulur.”', eksik: 'Işıklar kararıyor. Konser başlıyor.' } },
      choices: [
        { t: 'Kulisi topladın.', to: 'c6', sonuc: 'tamam', set: 'p3_kulis_tam', adim: 'p3_festival.salon' },
        { t: 'Kulise şöyle bir baktın.', to: 'c6', set: 'p3_kulis_yarim' }] },

    c6: { set: 'gazino', mood: 'gece', on: ['aras', 'muammer', 'nermin'], lines: [
      [N, 'Salon dolu. Ön sırada tekerlekli sandalyesiyle Muammer Bey; bembeyaz bıyık, fötr şapka. Yanında Nermin Hanım dimdik oturuyor.', 'muammer_davet'],
      [N, 'Salon dolu. Ön sırada tekerlekli sandalyesiyle Muammer Bey; bembeyaz bıyık, fötr şapka. Yanındaki sandalye boş.', '!muammer_davet'],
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
      [N, 'Herkes alkışlarken sinemanın kapısında Bayram Bey’i görüyorsun. Düdüğünü sana uzatmış, bulduğun için teşekkür eder gibi başını eğiyor; sonra dışarı çıkıyor.', 'p3_kulis_tam'],
      [N, 'Herkes alkışlarken sinemanın kapısında Bayram Bey’i görüyorsun. Kimseye bir şey demeden dışarı çıkıyor.', '!p3_kulis_tam'],
      [N, 'Sokakta yürüyüşü yavaş, şapkası elinde. Apartmanın önünde durup bodrumun penceresine uzun uzun bakıyor. Fırtınadan beri o pencerenin camı çatlak.'],
      ['bayram', 'Gemi su aldı mı, kaptan bilir. Yolcu bilmez. Ama bilmesi gerekir. Bilmesi gerekir mi, tayfa?'],
      [N, 'Sana dönmüyor. Kendi kendine konuşur gibi. Elindeki şapkanın sırma çapası sokak lambasında parlıyor.']],
      ipucu: 'Bayram Bey bir şey taşıyor. Sorarsan kapanır; dinlersen bir gün anlatır.',
      choices: [
        { t: '“Gerekir, kaptanım. Herkes bilmeli.”', to: 'c7', set: 'p3_bayram_bilmeli' },
        { t: 'Bir şey deme. Yanında dur.', to: 'c7', set: 'p3_bayram_sus', guven: { nermin: +1 } }] },

    c7: { set: 'sokak', mood: 'gece', on: ['aras', 'deniz', 'ege'], lines: [
      [N, 'Vapur Moda iskelesine yanaştığında saat on bir. Ege seni yokuşun başına kadar yürütüyor ve orada duruyor; daha öteye gelmiyor.', 'k3_ege_git'],
      [N, 'Ege’nin yüzü bir an kapanıyor. “Bilmiyorum” diyor. “Ama yarın bir şey olacak, hissediyorum. Şirket benden saklıyor.”', 'p3_ege_ne'],
      [N, 'Aras sahnede sana dönüp kâğıdı gösteriyor; senin yamuk el yazın. “Dokuzda kapındaydım” diyor. “On yedi yıl önce. Yoktun.”', 'sahne_aras'],
      [N, 'Muammer Bey elini avucunda tutuyor. Parmakları ince ve soğuk. “Saniye’nin torunu” diyor. “Gözlerin onun.”', 'muammer_sahne'],
      [N, 'Bayram Bey başını sallıyor. “Bilmeli” diyor. “Ama kim söyleyecek?” Kapısını kapatıyor.', 'p3_bayram_bilmeli'],
      [N, 'Gece yarısı sokak yeniden sessizleşiyor. Festival bayrakları rüzgârda hışırdıyor.'],
      [N, 'Apartmanın kapısına geldiğinde Hüsnü Efendi’yi kapının önünde, elinde bir kâğıtla buluyorsun. Yüzü bembeyaz.']],
      next: 'c8' },

    c8: { set: 'apartman', mood: 'gece', son: true, on: ['husnu', 'ege'], lines: [
      [N, 'Leylak Apartmanı’nın kapısına kırmızı mühürlü bir kâğıt yapıştırılmış: “Riskli yapı tespiti. Altmış gün içinde tahliye.”'],
      ['husnu', 'Belediyeden. Akşam asmışlar. Kimse görmemiş. Kim başvurdu, nereden çıktı bu, kimse bilmiyor.'],
      [N, 'Merdivende ayak sesleri. Ege aşağı iniyor; elinde telefonu, yüzü kâğıttan beyaz.'],
      ['ege', 'Bunu ben yapmadım. Yemin ederim. Şirket de yapmadı, bizim için bu daha pahalı.'],
      [N, 'Yukarı çıkıyorsun. Telefonunda haftalardır açılmamış o sesli mesaj duruyor. Sonunda açıyorsun.'],
      [N, 'Annenin sesi: “Neden oraya gittin, biliyorum. Bir şey söyleyeceğim. Ege’nin mektupları bende. On ikisi de. Açmadım. Yarın sabah oradayım.”']],
      gelecek: 'Annen kapıda, elinde on iki açılmamış mektup. Kapıda kırmızı bir mühür. Ve biri, kimseye söylemeden, bir binanın kaderini değiştirdi.' }
  }
};
