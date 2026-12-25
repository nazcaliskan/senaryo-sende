import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 5: "Müteahhidin Oğlu"
// Kanon ve karar omurgası: docs/DONUSUM_KANON.md. Mekânlar: apartman, kafe, sokak, bahce, ev.
// Yeni karakter: Melek Teyze (Baran'ın teyzesi, Nevin'in kız kardeşi; Yenibosna'daki yarım binanın karşısında kirada).
// Büyük kararlar (sonraki bölümler okur):
//   k5_baran_savun / k5_baran_sor     Grupta Baran'a "casus" denince
//   k5_fikir_koop / k5_fikir_sart     Hayriye Teyze iki oyunu nasıl kullanmalı: kooperatif mi, şartlı sözleşme mi
// Önceki bölümlerden okunanlar: k4_rusvet_*, k4_duyuru_hayriye, k3_necati_yardim / k3_necati_birak, k3_haldun_*, k1_gece_cik.
// Mini oyunlar: g5ara teyzenin salonu (ara) · g5sira Melek Teyze'nin beş yılı (sıra).

export const cast = {
  melek: { ad: 'Melek Teyze', renk: 0x5a6a8a, sac: 0x8a8680, ek: [] }
};

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Tuncay Bey gece yarısı gruba yazdı: “Oğlum Baran yedi numarada oturuyor, iki yıldır.” Baran gece binadan çıktı.'],
    ['Tuncay Bey’in kapıdaki teklifini geri çevirdin.', 'k4_rusvet_ret'],
    ['Tuncay Bey’in kapıdaki teklifini kaydettin. İki dakika kırk saniye.', 'k4_rusvet_kayit'],
    ['Tuncay Bey’in kapıdaki kâğıdını aldın. Cebinde duruyor.', 'k4_rusvet_kabul'],
    ['Belediyede öğrendin: çatı katı da Hayriye Teyze’nin. Teyzenin iki oyu var.']],
  gorevler: [
    { id: 'd5_baran', ad: 'Müteahhidin oğlu', alt: 'Baran kim, neden bu binada, neden sustu? Cevap bir terzi salonunda, bir pastanede, bir yarım binada.',
      adimlar: [{ id: 'grup', ad: 'Grupta bir karar ver' }, { id: 'teyze', ad: 'Teyzenin salonuna bak' }, { id: 'sira', ad: 'Melek Teyze’nin beş yılını dinle' }, { id: 'bahce', ad: 'Bahçe toplantısında söz al' }], gerek: 3,
      odul: { guven: { baran: +1 }, not: 'Baran sana biraz daha yakın.' } }],
  nodes: {
    g5soguk: { set: 'sokak', mood: 'sokak', soguk: true, lines: [
      [N, 'Yenibosna’da teneke bir çit. Üstüne biri sprey boyayla kocaman yazmış: “5 YIL.” Altına başka bir el eklemiş: “6 OLDU.”'],
      [N, 'En altta yeni bir satır var, boyası daha kurumamış: “BİZ HÂLÂ BURADAYIZ.”'],
      [N, 'Çitin önünde unlu bir önlük giymiş biri duruyor ve avucunda küçük bir düğmeyi sıkıyor.']],
      next: 'e0' },

    e0: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 5 · Müteahhidin Oğlu', on: [], lines: [
      [N, 'Cumartesi sabahı. Kapının kolunda poğaça yok. İki yıldır ilk kez.'],
      [N, 'Grup sabah altıdan beri susmuyor. Doğan Bey yazmış: “ÇATI KATI NİYE BU KADAR UCUZ BEN ŞİMDİ ANLADIM.”'],
      [N, 'Gülşen yazıyor: “Babası müteahhit, oğlu çatıda. Bu çocuk iki yıldır bizi mi dinliyor?” Biri altına tek kelime eklemiş: “Casus.”'],
      [N, 'Haldun “Ayıp” yazıyor ama hemen siliyor. Necati Bey yazmıyor; profil fotoğrafı hâlâ gri.', 'k3_necati_birak'],
      [N, 'Necati Bey yazıyor: “Arkadaşlar, çocuk iki yıldır bizim kapımıza poğaça bıraktı. Biraz sakin.”', 'k3_necati_yardim'],
      [N, 'O gece sokakta ona “Kimseye anlatmam” demiştin. Şimdi herkes anlatıyor.', 'k1_gece_cik'],
      [N, 'Baran hariç herkes bir şey yazmış. Baran gruptan çıkmamış; son görülmesi dün gece 01.12.']],
      ipucu: 'Grup bir hüküm vermek üzere. Senin cümlen ya Baran’ın yanında duracak ya da önce ondan bir cevap bekleyecek.',
      choices: [
        { t: 'Gruba yaz: “Baran casus değil. Sözleşmeyi kendi avukatıma okutmamı bana o söyledi.”', to: 'e0b', set: 'k5_baran_savun', guven: { baran: +1, komsu: -1 }, adim: 'd5_baran.grup',
          buyuk: 'Baran’ı herkesin önünde savundun. Bunu grupta herkes gördü, Baran da.' },
        { t: 'Gruba bir şey yazma. Önce Baran’la konuşacaksın.', to: 'e0b', set: 'k5_baran_sor', adim: 'd5_baran.grup',
          buyuk: 'Baran’ı savunmadan önce ona sormaya karar verdin.' }] },

    e0b: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      [N, 'Grup bir dakika susuyor. Sonra Gülşen yazıyor: “Tamam. Dinleyelim o zaman.” Doğan Bey bir başparmak bırakıyor.', 'k5_baran_savun'],
      [N, 'Telefonu cebine koyuyorsun. Grup sen yazmadan da kaynamaya devam ediyor.', 'k5_baran_sor'],
      [N, 'Aşağı indiğinde Hayriye Teyze’nin kapısını açık buluyorsun. Teyze eşikte, Muhtar bacaklarının arasında.'],
      ['hayriye', 'Gel. Bu sabah çay iki kişilik. Sana anlatacağım bir şey var, o çocuk anlatmadan önce.']],
      next: 'e1' },

    e1: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      [N, 'Teyzenin salonuna ilk kez giriyorsun. Pencerenin önünde bir terzi mankeni duruyor; üstünde lacivert, yarım kalmış bir erkek ceketi var.'],
      [N, 'Duvar saati 11.17’de durmuş. Kimse kurmamış, kimse indirmemiş.'],
      ['hayriye', 'Ben terziydim yavrum. Kırk sene. Bu binanın yarısının bayramlıkları benim elimden çıktı. Annenin de.'],
      ['hayriye', 'Nevin on altı yaşında çırağım oldu. Baran’ın annesi. O saat, Nevin’in gittiği saat.'],
      [N, 'Teyze mankenin yakasını düzeltiyor. Ceketin bir kolu takılmış, öbürü iğnelerle tutturulmuş.'],
      ['hayriye', 'Tuncay bir gün ceket diktirmeye geldi. Nevin’i gördü. Gelinliğini ben diktim. Sonra para geldi, Tuncay başkası oldu.'],
      ['hayriye', 'Nevin dört sene önce öldü. Hastanede elimi tuttu, “Oğlum yalnız kalmasın” dedi. Ben de çatı katını ona yarı kirasına verdim.']],
      ipucu: 'Teyze bir sırrı ilk kez anlatıyor. Ona nasıl karşılık verdiğin, daha fazlasını anlatıp anlatmayacağını belirler.',
      tepki: [{ satir: 3, secenekler: [{ t: '(mankene bak)', y: 0 }, { t: 'Başın sağ olsun teyze.', y: 1, cevap: 'Sağ ol. Dört sene oldu, hâlâ söylüyorlar. İyi ki söylüyorlar.' }] }],
      choices: [
        { t: '“Baran bunu biliyor mu teyze? Çatı katının senin olduğunu?”', to: 'e1b', set: 'teyze_baran_sor' },
        { t: '“Tuncay Bey bu ceketi hiç almaya gelmedi mi?”', to: 'e1b', set: 'teyze_ceket' },
        { t: 'Bir şey sorma. Teyzenin elini tut.', to: 'e1b', set: 'teyze_el', guven: { komsu: +1 } }] },

    e1b: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      ['hayriye', 'Biliyor. Kirayı bana veriyor, makbuzu ben yazıyorum. “Nevin’in hatırına” yazıyorum her ay.', 'teyze_baran_sor'],
      ['hayriye', 'Cenazeden sonra getirdi. “Bitir” dedi. Bitirmedim. Ölçüsü yanlış artık, adam küçüldü.', 'teyze_ceket'],
      [N, 'Teyzenin eli buz gibi. Elini çekmiyor; bir süre ikiniz de duvardaki saate bakıyorsunuz.', 'teyze_el'],
      ['hayriye', 'Muhtar’ın maması bitti. Aşağıdan bir paket alıp geliyorum. Sen otur, bir yere dokunma.'],
      [N, 'Teyze terliklerini sürüye sürüye çıkıyor. Kapıyı aralık bırakıyor.']],
      next: 'g5ara' },

    g5ara: { set: 'apartman', mood: 'apartman', lines: [
      [N, 'Salon sessiz. Yalnızca mankenin iğneleri pencereden gelen ışıkta parlıyor.']],
      ipucu: 'Bir terzi sırlarını makaraların arasında saklar. Bir yaşlı kadın da göndermeye kıyamadığı mesajları telefonunda.',
      oyun: { tur: 'ara', soru: 'Teyze dönmeden salona bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'vazo', ad: 'Aslan kabartması', t: 'Aslan kabartmasının dibine bir kutu makara sıkıştırılmış. Altında sararmış bir ölçü kâğıdı: “Tuncay. Göğüs 102. 1998. N.” Nevin’in el yazısı.' },
          { yer: 'telefon', ad: 'Raftaki telefon', t: 'Teyzenin telefonu şömine rafında şarjda. Ekranda yazılmış ama gönderilmemiş bir mesaj var. Alıcı Baran: “Gel yavrum. Kapı açık.”' },
          { yer: 'kalorifer', ad: 'Şömine', bos: true, t: 'Şöminenin önünde yünden bir minder var, Muhtar’ın. Hâlâ sıcak.' },
          { yer: 'pencere', ad: 'Duvar pervazı', bos: true, t: 'Pervazın kıvrımına bir mezura asılmış. Ucu yere kadar sarkıyor.' },
          { yer: 'isik', ad: 'Duvar süslemesi', bos: true, t: 'Alçı süslemeye bayramdan kalma bir ışık zinciri dolanmış; yarısı yanmıyor.' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halının içinde toplu iğneler var. Biri çorabının içinden ayağına batıyor.' }],
        sonucMetni: { tamam: 'Telefonun ekranı kararıyor. Mesaj orada, gönderilmemiş, bekliyor. Sahanlıktan terlik sesi geliyor.', eksik: 'Sahanlıktan terlik sesi geliyor. Teyze elinde mama paketiyle dönüyor.' } },
      choices: [
        { t: 'Teyzenin göndermediği mesajı gördün.', to: 'e1x', sonuc: 'tamam', set: 'g5_teyze_mesaj', adim: 'd5_baran.teyze' },
        { t: 'Salonda bir şey bulamadın.', to: 'e1x', set: 'g5_salon_bos' }] },

    e1x: { set: 'kafe', mood: 'kafe', on: [], lines: [
      [N, 'Öğlen Kurtuluş’taki pastanenin arka kapısındasın. Un çuvalları kapının önüne dizilmiş, içeriden fırının uğultusu geliyor.'],
      [N, 'Usta Arşak kapıyı açıyor; yetmişlerinde, kollarına kadar un. Seni tepeden tırnağa süzüyor: “Ha, demek bu.”'],
      [N, '“Baran tepsiyi bitirmeden çıkmaz. Sen de boş durma. Yıka elini, gel.” Önüne bir tepsi hamur bezesi, bir kâse de peynir koyuyor.'],
      [N, 'Arşak Usta bir bezeyi avucunda açıp peyniri koyuyor, kenarlarını üç hareketle kapatıyor. Sonra sana bakıp bekliyor.']],
      soru: 'Arşak Usta bekliyor. Poğaçaları nasıl kapatıyorsun?',
      ipucu: 'Bir ustanın tezgâhında ne yaptığın, çırağına nasıl bakacağını değiştirir.',
      choices: [
        { t: 'Ustayı taklit et, üç hareketle kapat.', to: 'e1y', set: 'v5_hamur_duzgun' },
        { t: 'Kenarlarını kalp gibi kıvır.', to: 'e1y', set: 'v5_hamur_kalp' },
        { t: '“Usta, ben çevirmenim. Hamurdan anlamam.”', to: 'e1y', set: 'v5_hamur_yok' }] },

    e1y: { set: 'kafe', mood: 'kafe', on: [], lines: [
      [N, 'İlk üçü yamuk, dördüncüsü düzgün çıkıyor. Arşak Usta tek kelime etmeden tepsini fırının alt rafına sürüyor. Bu, ondan bir madalya.', 'v5_hamur_duzgun'],
      [N, 'Arşak Usta kalp biçimli poğaçaya uzun uzun bakıyor. “Bunu satamam” diyor. “Ama yakarım.” Tepsiyi fırına sürüyor.', 'v5_hamur_kalp'],
      [N, 'Arşak Usta omuz silkiyor. “Kırk yıl önce ben de öyle derdim” diyor. Hamuru senin önünden alıp kendisi kapatmaya devam ediyor.', 'v5_hamur_yok'],
      [N, 'Sonra içeri sesleniyor: “Baran! Misafirin un yedi, çık artık!”']],
      next: 'e2' },

    e2: { set: 'kafe', mood: 'kafe', on: ['baran'], lines: [
      [N, 'Baran önlüğüyle çıkıyor. Gözlerinin altı her zamankinden mor. Seni görünce bir an duruyor.'],
      ['baran', 'Grupta yazdığını gördüm. Kimse benim için öyle bir şey yazmamıştı.', 'k5_baran_savun'],
      ['baran', 'Sormaya geldin. Haklısın. İki yıldır sorulmayı bekliyordum zaten.', 'k5_baran_sor'],
      [N, 'Un çuvallarından birine oturuyor, elinin üstündeki ize bakıyor.'],
      ['baran', 'On yaşındaydım. Babam şantiyeye götürdü, bir demir çubuğu tuttum, sıcakmış. Ağladım. Babam “Erkek adam ağlamaz” dedi.'],
      ['baran', 'Yirmi dört yaşında şirketi bıraktım, pastacı oldum. Annem hasta yatarken bana hep bir şarkı söyletirdi; ustam o şarkıyı biliyormuş.']],
      ipucu: 'Baran sana kimseye anlatmadığını anlatıyor. Şimdi ne yaptığın, ona kim olduğunu hatırlatacak.',
      choices: [
        { t: 'Yanına, un çuvalına otur. Bir şey söylemeden dinle.', to: 'e2b', set: 'baran_dinle', guven: { baran: +1 } },
        { t: '“Neden söylemedin? İki yıldır yalan söyledin.”', to: 'e2b', set: 'baran_kiz', guven: { baran: -1 } },
        { t: '“Erkek adam ağlamaz mı? Ben senin yerine ağlarım o zaman.”', to: 'e2b', set: 'baran_gul', guven: { baran: +1 } }] },

    e2b: { set: 'kafe', mood: 'kafe', on: ['baran'], lines: [
      [N, 'Oturuyorsun. Un pantolonuna bulaşıyor. Baran şarkının ilk iki dizesini mırıldanıyor, sonra kesiyor.', 'baran_dinle'],
      ['baran', 'Yalan söylemedim. Sadece söylemedim. Ama haklısın, ikisi bazen aynı şey.', 'baran_kiz'],
      [N, 'Baran ilk kez kahkaha atıyor; içeriden Usta Arşak “Hamur sönüyor!” diye bağırıyor.', 'baran_gul'],
      ['baran', 'Tuncay bu binayı istiyor, çünkü batmak üzere. Ben bu binada oturuyorum, çünkü annem öyle istedi. İkisi aynı anda doğru.'],
      ['baran', 'Vardiyam bitti. Seni bir yere götürmek istiyorum. Yenibosna. Melek Teyzem orada.'],
      [N, 'Teyzenin göndermediği mesaj aklına geliyor: “Gel yavrum. Kapı açık.”', 'g5_teyze_mesaj']],
      ipucu: 'Baran seni geçmişine götürmek istiyor. Ona ne söylediğin, oraya hangi yükle gideceğinizi belirler.',
      choices: [
        { t: '“Gidelim. Şimdi.”', to: 'e3', set: 'gidelim_simdi', guven: { baran: +1 } },
        { t: '“Gidelim. Ama dönüşte Hayriye Teyze’ye uğra. Seni bekliyor.”', to: 'e3', set: 'teyze_davet', if: 'g5_teyze_mesaj', guven: { komsu: +1 } },
        { t: '“Önce sen anlat. Yolda.”', to: 'e3', set: 'baran_anlatsin' }] },

    e3: { set: 'sokak', mood: 'sokak', on: ['baran', 'melek'], lines: [
      [N, 'Metrobüs bir saat sürüyor. Baran yol boyunca camdan dışarı bakıyor, bir kez bile telefonuna dokunmuyor.', 'gidelim_simdi'],
      ['baran', 'Bekliyor mu? Ben o kapının önünden iki yıldır her sabah geçiyorum. Uğrarım. Söz.', 'teyze_davet'],
      [N, 'Yol boyunca anlatıyor: annesinin hastalığını, babasının hastaneye bir kez geldiğini, otoparkta telefonla konuştuğunu.', 'baran_anlatsin'],
      [N, 'Yenibosna’da dört katta kalmış bir beton iskeletin karşısındasınız. Teneke çitte sprey boyayla yazılmış: “5 YIL / 6 OLDU / BİZ HÂLÂ BURADAYIZ.”'],
      [N, 'Karşıdaki eski apartmanın ikinci katından bir kadın el sallıyor. Melek Teyze; Baran’ın annesinin kız kardeşi, altmışlarında.'],
      ['melek', 'Gel kuzum, gel. Bu kim? Ha, apartmandan mı? Nevin’in apartmanından mı?'],
      [N, 'Melek Teyze’nin evi küçük; penceresi tam yarım binaya bakıyor. Duvarda, sökülmüş eski bir kapı zili paneli çerçeveye konmuş.'],
      ['melek', 'Bu bizim eski binanın zili. Yıkılmadan söktüm. Yirmi iki daire. Her sabah bakıyorum, kimse çalmıyor.']],
      ipucu: 'Bu evde her eşyanın bir hikâyesi var. Neye dokunduğun, Melek Teyze’nin sana ne anlatacağını belirler.',
      choices: [
        { t: 'Panelde bir zile bas. “Kimin dairesiydi bu?”', to: 'e3z', set: 'melek_zil', guven: { komsu: +1 } },
        { t: 'Pencereden yarım binaya bak.', to: 'e3z', set: 'melek_pencere' },
        { t: 'Melek Teyze’ye sarıl.', to: 'e3z', set: 'melek_saril', guven: { baran: +1 } }] },

    e3z: { set: 'sokak', mood: 'sokak', on: ['melek', 'baran'], lines: [
      ['melek', 'Yedi numara. Nevin’le benim babamın evi. Ben orada doğdum, Nevin de. Şimdi o zil bu duvarda, ev o betonun içinde bir yerde.', 'melek_zil'],
      [N, 'Yarım binanın dördüncü katında demirler gökyüzüne doğru uzanıyor, paslanmış. Bir pencere boşluğunda bir güvercin oturuyor.', 'melek_pencere'],
      [N, 'Melek Teyze bir an şaşırıyor, sonra sana sıkıca sarılıyor. Lavanta kokuyor. Baran başını çeviriyor.', 'melek_saril']],
      next: 'e3z_t' },

    e3z_t: { set: 'sokak', mood: 'sokak', on: ['melek', 'baran'], lines: [
      ['baran', 'Teyze, kâğıdı göster. Yirmi üçüncü sayfayı.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Yirmi üçüncü mü?', y: 0, cevap: 'Bizim kopyamızda olmayan sayfa. Teyzemde var.' }, { t: '(bekle)', y: 0 }] }],
      next: 'e3b' },

    e3b: { set: 'sokak', mood: 'gergin', on: ['melek', 'baran'], lines: [
      ['melek', 'Enişten geldi, “Biz aileyiz” dedi. Ben de imzaladım. Kardeşimin kocası, imzalamaz mıyım?'],
      [N, 'Melek Teyze dolaptan bir dosya çıkarıyor. Aynı kırk iki sayfa; bu kopyada yirmi üçüncü sayfa da var.'],
      [N, 'Yirmi üçüncü sayfada tek bir madde: “Sözleşmeden dönen malik, müteahhidin masraflarını ve kâr kaybını öder. Masraflar müteahhit tarafından hesaplanır.”'],
      ['melek', 'Biz dönmek istedik. Hesap geldi. Hepimizin evinden pahalı. O yüzden hâlâ buradayız, karşısında oturuyoruz.'],
      ['baran', 'Teyzem bunu beş yıldır anlatıyor. Ben dinlemiyordum. Şimdi dinliyorum.'],
      ['melek', 'Baştan anlatayım mı sana? Peçeteye yaz, kuzum. Kimse sırayla dinlemiyor.']],
      next: 'g5sira' },

    g5sira: { set: 'sokak', mood: 'gergin', lines: [
      [N, 'Melek Teyze çay koyarken anlatıyor, ama sırayla değil; aklına geldiği gibi. Sen peçeteye yazıyorsun.']],
      ipucu: 'Önce imza, sonra yıkım. Ruhsat yıkımdan sonra gelir. Dördüncü kat ruhsatsız çıkılmaz.',
      oyun: { tur: 'sira', soru: 'Melek Teyze’nin beş yılını peçeteye sırayla yaz.', hata: 3,
        kartlar: ['Enişte geldi: “Biz aileyiz.” Teyze imzaladı.', 'Eski bina yıkıldı.', 'Ruhsat geldi, beton döküldü.', 'Dördüncü katta ruhsat iptal oldu.', 'Proje değişti, dava açıldı.', 'Çite yazdılar: “6 OLDU.”'] },
      sonucMetni: { dogru: 'Melek Teyze peçeteyi okuyor, gözlüğünü çıkarıyor. “Beş yıl bir peçeteye sığdı” diyor.', yanlis: 'Oklar birbirine giriyor. Melek Teyze gülüyor: “Bizimki de böyle oldu, kuzum. Karıştı.”' },
      choices: [
        { t: 'Beş yılı doğru sıraladın.', to: 'e4', sonuc: 'dogru', set: 'g5_sira_dogru', delil: 'bahcelievler', adim: 'd5_baran.sira' },
        { t: 'Peçetede oklar birbirine girdi.', to: 'e4', set: 'g5_sira_karisik', delil: 'bahcelievler' }] },

    e4: { set: 'sokak', mood: 'sokak', on: ['melek', 'baran'], lines: [
      [N, 'Melek Teyze bir kavanoz getiriyor. İçi düğme dolu; Nevin’in kavanozu. Her düğme bir müşterinin ceketinden artmış.'],
      ['melek', 'Al bir tane, Baran. Annen her müşteriden bir düğme saklardı. Seninki de burada, çocukluk montundan.'],
      [N, 'Baran kavanozu karıştırıp küçük, kırmızı bir düğme buluyor. Avucunu kapatıyor.'],
      ['melek', 'Sizin binaya da aynı kâğıdı getirdiler, değil mi? Söyle bana kuzum. Siz de mi imzalayacaksınız?']],
      ipucu: 'Melek Teyze senden bir şey istiyor. Ona verdiğin şey, buradan ne götürdüğünü belirler.',
      choices: [
        { t: '“Çitin fotoğrafını çekebilir miyim teyze? Bizim binaya göstereceğim.”', to: 'e4b', set: 'melek_foto' },
        { t: '“Bunu bir de sizin sesinizden anlatır mısınız? Kaydedeyim, bizimkiler dinlesin.”', to: 'e4b', set: 'melek_ses', guven: { komsu: +1 } },
        { t: '“Söz veriyorum teyze. Biz bu kâğıdı böyle imzalamayacağız.”', to: 'e4b', set: 'melek_soz', guven: { baran: +1 } }] },

    e4b: { set: 'kafe', mood: 'kafe', on: ['baran'], lines: [
      [N, 'Çitin önünde fotoğraf çekiyorsun. Melek Teyze pencereden el sallıyor, “Güzel çık” diye bağırıyor.', 'melek_foto'],
      [N, 'Melek Teyze telefonuna dört dakika konuşuyor. Bitince “Hayriye Hanım gibi oldum” diyor, Baran gülüyor.', 'melek_ses'],
      [N, 'Melek Teyze başını sallıyor: “Söz verme kuzum. Söz bizi buraya getirdi. Ama sana inanıyorum, ne yapayım.”', 'melek_soz'],
      [N, 'Dönüşte Baran’la Şişli’de kitaplı bir kafeye oturuyorsunuz. Dışarıda yağmur var, camlar buğulanmış.'],
      ['baran', 'Bir şey itiraf edeyim mi? İki yıldır pastaneden altıda çıkıyorum. Yarım saat oyalanıyorum. Merdivende sana denk gelmek için.'],
      [N, 'Baran parmağıyla buğulu cama bir merdiven çiziyor. Yedi basamak. En üst basamağın yanına küçük bir nokta koyuyor.'],
      ['baran', 'Bu ben. Hep bir basamak yukarıda, bekleyen.']],
      ipucu: 'Baran sana bir şey itiraf etti. Ona ne kadar yaklaşacağın şimdi sana kalmış.',
      choices: [
        { t: 'Camdaki merdivenin bir basamak altına bir nokta da sen koy.', to: 'e5', set: 'flort_cam', guven: { baran: +1 } },
        { t: 'Masanın üstünden elini tut.', to: 'e5', set: 'flort_el', guven: { baran: +1 } },
        { t: '“Önce bina, Baran. Sonra merdiven.”', to: 'e5', set: 'flort_bina' }] },

    e5: { set: 'bahce', mood: 'gece', on: ['hayriye', 'gulsen', 'haldun'], lines: [
      [N, 'Baran gülümsüyor. Cam yeniden buğulanıyor, iki nokta yavaş yavaş kayboluyor. Hesabı o ödüyor.', 'flort_cam'],
      [N, 'Baran elini çekmiyor. Garson gelip “Bir şey alır mısınız?” diye soruyor; ikiniz de cevap vermiyorsunuz.', 'flort_el'],
      [N, 'Baran başını sallıyor. “Önce bina” diyor. “Ama merdiven de binanın içinde, unutma.”', 'flort_bina'],
      [N, 'Akşam yedi. Arka bahçede olağanüstü toplantı var; Tuncay Bey davet edildi ama “özel mesele” deyip gelmedi.'],
      [N, 'Haldun balkondan bir uzatma kablosuyla lamba sarkıtmış. Dut ağacının altına sandalyeler dizilmiş, Gülşen çay dağıtıyor.'],
      [N, 'Gülşen çayını uzatırken “Sen o kâğıdı imzalamıştın, değil mi?” diye soruyor. Cevap beklemeden öbür sandalyeye geçiyor.', 'k1_niyet_imza'],
      [N, 'Gülşen çayını uzatırken “İmzalamayan tek sen değilsin artık” diye fısıldıyor ve göz kırpıyor.', 'k1_niyet_ret'],
      [N, 'Necati Bey en önde oturuyor, Yönetim Defteri dizinde. Sana başıyla selam veriyor.', 'k3_necati_yardim'],
      [N, 'Necati Bey en arkada, bahçe kapısının yanında ayakta duruyor. Oturmuyor.', 'k3_necati_birak'],
      [N, 'Hayriye Teyze taburesinde, elinde sararmış bir zarf var. Zarfın üstünde mürekkeple “1971” yazıyor.'],
      ['hayriye', 'Bu zarfı elli beş yıldır açmadım. Bu akşam açıyorum. Herkes dinlesin, sonra kimse bana bir şey sormasın.']],
      next: 'e5s' },

    e5s: { set: 'bahce', mood: 'gece', on: ['hayriye', 'haldun'], lines: [
      [N, 'Teyze zarfın ağzına parmağını sokarken 2 numaranın penceresinden bir hoparlör patlıyor. Tıp öğrencileri sınav çalışıyor; bas sesi dut yapraklarını titretiyor.'],
      ['haldun', 'Şimdi mi? Elli beş yıllık zarf açılıyor, bunlar şimdi mi?'],
      [N, 'Hayriye Teyze zarfı dizine bırakıyor. Kimseye bakmadan bekliyor; o beklerse bahçe de bekler.']],
      soru: 'Müzik toplantıyı bastırıyor. Ne yapıyorsun?',
      ipucu: 'Bu binada oyu olmayanlar da yaşıyor. Onlara nasıl seslendiğin, ne söyleyeceklerini belirler.',
      choices: [
        { t: 'Pencereye seslen: “Aşağı gelin, sizin de binanız.”', to: 'e5t', set: 'v5_ogrenci_davet' },
        { t: 'Kapılarını çal: “Yarım saat kısar mısınız?”', to: 'e5t', set: 'v5_ogrenci_kis' },
        { t: 'Haldun’a bırak.', to: 'e5t', set: 'v5_ogrenci_haldun' }] },

    e5t: { set: 'bahce', mood: 'gece', on: ['hayriye', 'haldun'], lines: [
      [N, 'Müzik kesiliyor. Bir dakika sonra üç öğrenci ellerinde ders kitaplarıyla bahçeye iniyor ve dut ağacının dibine, yere oturuyor.', 'v5_ogrenci_davet'],
      [N, 'Kapıyı gözlüklü bir kız açıyor, özür dileyip müziği kısıyor. Kapıyı kapatmadan önce “Ne konuşuluyor?” diye soruyor; “Bina” diyorsun.', 'v5_ogrenci_kis'],
      [N, 'Haldun pencereye bir taksici gibi bağırıyor. Müzik önce daha da yükseliyor, sonra birden susuyor. Pencereden bir el “Pardon” diye sallanıyor.', 'v5_ogrenci_haldun'],
      ['hayriye', 'Tamam. Şimdi bahçe benim.']],
      next: 'e5b' },

    e5b: { set: 'bahce', mood: 'gece', on: ['hayriye', 'gulsen', 'haldun'], lines: [
      [N, 'Teyze zarftan iki sayfa çıkarıp sana uzatıyor. “Oku” diyor. “Gözlerim yetmiyor.”'],
      [N, 'Okuyorsun: Rıfat Hacıoğlu ile kalfa Cevat Altan arasında bir kat karşılığı sözleşme. Bostan karşılığında üç daire. Altında iki imza.'],
      ['hayriye', 'Üç dedi, iki verdi. Üçüncüsü “ortak alana gitti” dedi. Babam o gün bir şey demedi. Dut ağacının altına oturdu, kalkmadı.'],
      ['hayriye', 'Üç numara ile yedi numara benim. İki oyum var. Bir kere kullanacağım. Doğru kullanacağım.'],
      ['hayriye', 'Sen bana önce geldin geçen gün, herkesten önce. Bunu unutmam.', 'k4_duyuru_hayriye'],
      [N, 'Bahçe susuyor. Gülşen çay tepsisini yere bırakıyor. Balkondan sarkan lamba rüzgârda sallanıyor.'],
      ['hayriye', 'Sen söyle yavrum. Annen olsa ne derdi? Bu bina ne yapmalı?']],
      ipucu: 'Teyze iki oyunu kullanacağı yolu senden duymak istiyor. Bugün söylediğin, sezonun sonunda bu binanın nasıl yükseleceğini belirler.',
      tepki: [{ satir: 2, secenekler: [{ t: '(teyzenin elini tut)', y: 1 }, { t: 'Ortak alana mı?', y: 0, cevap: 'Ortak alana. Merdivene, çatıya, havaya. Yani hiçbir yere.' }] }],
      choices: [
        { t: '“Müteahhide değil, kendimize verelim. Bina kendi binasını yapsın. Kooperatif.”', to: 'e6', set: 'k5_fikir_koop', delil: 's1971', guven: { komsu: +1 }, adim: 'd5_baran.bahce',
          buyuk: 'Bahçede ilk kez “kooperatif” kelimesi söylendi. Senin ağzından.' },
        { t: '“İpek’in üç şartı. Teminat, ceza, net metrekare. Şartsız kimse imza atmasın.”', to: 'e6', set: 'k5_fikir_sart', delil: 's1971', guven: { komsu: +1 }, adim: 'd5_baran.bahce',
          buyuk: 'Bina şartlarını senin ağzından duydu. Teminat, ceza, net metrekare.' }] },

    e6: { set: 'bahce', mood: 'gece', on: ['hayriye', 'gulsen', 'haldun'], lines: [
      ['gulsen', 'Kooperatif mi? Binayı biz mi yapacağız? Ben saç boyarım, Haldun taksi sürer. Kim beton dökecek?', 'k5_fikir_koop'],
      ['hayriye', 'Babam bostanı kendi ekti. Kimseye vermeseydi hâlâ bostandı. Bunu düşüneceğim.', 'k5_fikir_koop'],
      ['haldun', 'Şart mı? Tuncay Bey şart sever mi?', 'k5_fikir_sart'],
      ['hayriye', 'Sevmez. Sevmesin. Cevat da sevmezdi. Babam şartı yazdırsaydı üçüncü daire gelirdi.', 'k5_fikir_sart'],
      [N, 'Gülşen sandalyesini Haldun’unkine biraz yaklaştırıyor. Sonra eğilip sana fısıldıyor.'],
      ['gulsen', 'Yeni binada tek bir daire istiyoruz. Üç artı bir. Belki iki kapılı. Haldun’la konuştuk. Bir oy, ama bizim oyumuz.', 'k3_haldun_soyle'],
      ['gulsen', 'Haldun’la hâlâ konuşmuyoruz. Ama oyumuzu ayrı ayrı vermeyeceğiz, ona söz verdim. Kırk yaşında kız gibi söz verdim.', 'k3_haldun_sakla']],
      next: 'e6_t' },

    e6_t: { set: 'bahce', mood: 'gece', on: ['hayriye', 'gulsen', 'haldun'], lines: [
      [N, 'Dut ağacının dibindeki öğrencilerden biri, gözlüklü bir kız, kalkarken sana dönüyor. “Girişteki kâğıdın altına biri ‘Biz de riskliyiz’ yazmış” diyor. “Kim yazdıysa bizim yerimize de yazmış. Oyumuz yok, ama riskimiz var.”', 'v5_ogrenci_davet'],
      [N, 'Toplantı dağılırken Necati Bey yanına geliyor, sesini alçaltıyor: “Bir dakika gelir misin? Defteri getireceğim.”']],
      next: 'e7' },

    e7: { set: 'apartman', mood: 'gece', on: ['necati'], lines: [
      [N, 'Necati Bey’in salonu boş. Terlikler kapıda, numaralı, yedi çift. Necati Bey koltuğa oturup koluna bilezik sarmanı bekliyor.'],
      [N, 'Alet vınlayarak şişiyor. On yedi buçuk, on bir. Necati Bey rakama bakmıyor.'],
      ['necati', 'Yöneticiliği bırakmak istiyorum. Yirmi sekiz yıldır bu defterdeyim. Şimdi bu defter bana bakınca utanıyorum.'],
      [N, 'Duvardaki fotoğrafta eşi Fatma Hanım gülümsüyor. Necati Bey ona bakmamak için gözünü deftere dikiyor.'],
      [N, 'Kırmızı kaplı Yönetim Defteri’ni sana uzatıyor. İlk sayfada 1998 tarihli bir satır var: “Aidat: Saadet Hanım, 5 numara, ödendi.” Annenin adı.'],
      ['necati', 'Sen bana el uzattın. Ben de sana bir şey vermek istiyorum.', 'k3_necati_yardim'],
      ['necati', 'Bana sırtını döndün, haklıydın. Bunu da bil istedim.', 'k3_necati_birak']],
      ipucu: 'Necati Bey defteri bırakmak istiyor. Ona ne dediğin, bu binanın kim tarafından yönetileceğini belirler.',
      choices: [
        { t: '“Bırakmayın Necati Bey. Ama artık defter herkesin önünde açılacak.”', to: 'e8', set: 'necati_kal', guven: { komsu: +1 } },
        { t: '“Haklısınız. Bırakın, bina yeni birini seçsin.”', to: 'e8', set: 'necati_istifa' },
        { t: '“Seçim yapalım. Siz de aday olun, herkes olsun.”', to: 'e8', set: 'secim_oner' }] },

    e8: { set: 'apartman', mood: 'safak', on: ['baran?baran>=3'], lines: [
      [N, 'Necati Bey defteri kapatıp göğsüne bastırıyor. “Herkesin önünde” diyor. “Fatma da öyle isterdi.”', 'necati_kal'],
      [N, 'Necati Bey başını sallıyor. Defteri sehpanın tam ortasına koyuyor. Bir daha dokunmuyor.', 'necati_istifa'],
      [N, 'Necati Bey ilk kez gülümsüyor. “Seçim” diyor. “Doksan sekizden beri ilk.” Deftere bir satır yazıyor: “Seçim yapılacak.”', 'secim_oner'],
      [N, 'Pazar sabahı. Zil kısa ve emin çalıyor. Kapıda Baran; elinde poşet, saçında un.', 'baran>=3'],
      [N, 'Pazar sabahı. Kapının kolunda yeniden bir poşet asılı. İçinde bir poğaça, bir de not: “Özür dilerim. B.”', 'baran<3']],
      route: [['baran>=3', 'e8b'], ['', 'e8c']] },

    e8b: { set: 'apartman', mood: 'safak', on: ['baran'], lines: [
      ['baran', 'Teyzeye uğradım. Kapısı açıktı. Kahvaltıyı onda yaptım, sana da artırdım.'],
      ['baran', 'Bir de bu var. Arşak Usta senin tepsini ayrı pişirmiş. “Çırağa ver, yarın yine gelsin” dedi.', 'v5_hamur_duzgun'],
      ['baran', 'Bir de bu var. Kalp biçimli, yanmış. Arşak Usta “Bunu sen götür, ben utanırım” dedi.', 'v5_hamur_kalp'],
      ['baran', 'Bana “yavrum” dedi. Annemden sonra kimse dememişti. Ağlamadım. Ama az kaldı.', 'teyze_davet'],
      [N, 'Poşette iki açma, bir de katlanmış bir kâğıt var. Kâğıtta kurşun kalemle yedi basamaklı bir merdiven çizilmiş.'],
      ['baran', 'Babam dün gece yazdı. “Artık saklanmana gerek yok” diyor. Ben saklanmıyordum ki. Ya da saklanıyordum, bilmiyorum.'],
      [N, 'Kapı pervazına yaslanıyor. İçeri girmek istiyor mu, gitmek mi, kendisi de bilmiyor gibi.']],
      ipucu: 'Baran kapında. Onu içeri alıp almaman, aranızdaki merdiveni bir basamak daha kısaltabilir.',
      choices: [
        { t: '“Gir. Açmaları birlikte yiyelim.”', to: 'e8c', set: 'baran_iceri', guven: { baran: +1 } },
        { t: '“Babana cevap verdin mi?”', to: 'e8c', set: 'baran_baba_cevap' },
        { t: '“Git uyu. Akşam konuşuruz.”', to: 'e8c', set: 'baran_uyu' }] },

    e8c: { set: 'ev', mood: 'ev', on: [], lines: [
      [N, 'Baran mutfakta, annenin sandalyesinde oturuyor. Açmanın yarısını yiyip öbür yarısında uyuyakalıyor; üstüne annenin hırkasını örtüyorsun.', 'baran_iceri'],
      [N, 'Baran başını iki yana sallıyor. “Vermedim” diyor. “On yıldır vermiyorum. Bir gün vereceğim.” Sonra yukarı çıkıyor.', 'baran_baba_cevap'],
      [N, 'Baran gülümsüyor, basamakları ikişer ikişer çıkıyor. Üstteki kapı yavaşça kapanıyor.', 'baran_uyu'],
      [N, 'Poşetteki not hâlâ masada. Notu buzdolabına annenin mıknatısıyla yapıştırıyorsun.', 'baran<3'],
      [N, 'Öğlen ablan arıyor. Arkadan bir anons sesi geliyor; havalimanında.']],
      next: 'e9' },

    e9: { set: 'ev', mood: 'ev', on: ['tulay'], lines: [
      ['tulay', 'Yarın saat onda Şişli On Dördüncü Noterliği’ndeyim. Hakan da gelecek, Tuncay Bey de. Karar benim, bunu bil.'],
      [N, 'Ablanın sesi her zamankinden hızlı. Cümlelerin arasında nefes almıyor; sanki biri kapıda bekliyor.'],
      ['tulay', 'Yanımda ol. Bir şey söyleme, yalnızca yanımda ol.', 'tulay>=3'],
      ['tulay', 'Haber veriyorum, o kadar. Gelmek zorunda değilsin.', 'tulay<3'],
      [N, 'Telefonu kapattığında kapının altından bir zarf itiliyor. Kalın, beyaz, Tuncer Yapı logolu. Üstünde “Versiyon 5” yazıyor.'],
      [N, 'Kırk üç sayfa. Yedinci madde bu sefer “net doksan bir metrekare” diyor. On dördüncü madde aynı: süre yine ruhsattan başlıyor.'],
      [N, 'Teminat yok, gecikme cezası yok. Yirmi üçüncü sayfa bu sefer var: cayma bedeli, masrafları müteahhit hesaplar. Melek Teyze’nin peçetesi gözünün önüne geliyor.'],
      [N, 'Zarftan küçük bir kart çıkıyor: “Gördünüz, sizi dinliyoruz. T.T.”'],
      [N, 'Hakan’dan da bir mesaj gelmiş, ilk kez: “Yarın gel. Ablanı sen ikna edersin.” Altında bir el sıkışma işareti var.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Geliyorum abla.', y: 1, cevap: 'Sabah dokuz buçukta kapıda ol. Geç kalma.' }, { t: '(sus)', y: 0 }] }],
      ipucu: 'Yarın ablan notere gidiyor. Bu gece ona ne gönderdiğin, sabah masada ne konuşulacağını değiştirir.',
      choices: [
        { t: 'Versiyon beşin fotoğraflarını ablana ve İpek’e gönder.', to: 'e10', set: 'v5_gonder', guven: { tulay: +1 } },
        { t: 'Melek Teyze’nin çitinin fotoğrafını ablana at, altına bir şey yazma.', to: 'e10', set: 'v5_cit', guven: { tulay: +1 } },
        { t: 'Zarfı masaya bırak. Sabah konuşursunuz.', to: 'e10', set: 'v5_birak' }] },

    e10: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Ablan “Okuyorum” yazıyor. Gece birde İpek’ten bir mesaj geliyor: “Net yazmışlar. Gerisi aynı. Şartsız imza yok.”', 'v5_gonder'],
      [N, 'Ablan fotoğrafa bakıyor. Bir dakika sonra yazıyor: “Bu nerede?” Cevap vermiyorsun. Ablan bir daha sormuyor ama çevrimiçi kalıyor.', 'v5_cit'],
      [N, 'Zarf masada kalıyor. Gece boyunca altyazı çeviriyorsun; dizide biri “Bu evden çıkmam” diye bağırıyor.', 'v5_birak'],
      [N, 'Telefona bir mesaj daha düşüyor, Tuncay Bey’den: “Kâğıdımız duruyor, değil mi? Yarın görüşürüz.”', 'k4_rusvet_kabul'],
      [N, 'Telefonundaki kaydı bir kez daha dinliyorsun. Tuncay Bey’in sesi: “Sana özel. Kimse bilmeyecek.”', 'k4_rusvet_kayit'],
      [N, 'Gruba bilinmeyen bir numaradan mesaj düşüyor: “Bahçeye çağırdığınız için teşekkürler. 2 numaranın kiracıları. Kitap okurken sizi dinledik.” Necati Bey numarayı gruba kaydediyor: “Öğrenciler.”', 'v5_ogrenci_davet'],
      [N, 'Telefona bir mesaj düşüyor, Tuncay Bey’den: “Ablan yarın imzalarsa ortağız. Sen de gel, aile toplantısı olsun.”']],
      gelecek: 'Sabah onda noterin bekleme salonunda plastik bir çiçek var. Ablanın çantasında da bir avukatın kartı.' }
  }
};
