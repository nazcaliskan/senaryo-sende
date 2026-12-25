import { N } from '../_ortak.js';

// Aile Grubundan Çıkılmaz · Bölüm 8: "Nikâh Defteri"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/AILEGRUBU_KANON.md
// Perşembe sabahı belediyede gizli (artık pek gizli olmayan) resmi nikâh; anneannen adını deftere yazmak istiyor. Akşam kiminle?
// Mekânlar: ev (sabah mutfak), resmi_daire (belediye), iskele (gece), kuzguncuk_oda, sokak (gece, fırın).
// KARAKTERLER: anneanne, anne, baba, selin, onur, sevim, ege, alaz, kemal.
// Okunan önceki bayraklar: ameliyat_simdi, k3_selin_kac, k7_selin_affet / k7_selin_kirgin, k7_ev_kal / k7_ev_sat, alaz_randevu / alaz_hayir, duvar_kal, k6_ses_ege, k1_foto_alaz.
// Büyük kararlar: k8_sahit_anneanne / k8_sahit_sen (h3), k8_aksam_ege / k8_aksam_alaz / k8_aksam_selin (h7).
// Sonraki bölümlerin okuduğu küçük bayraklar: hamile_bilir, h8e_sarki, h8a_kare, yaz_bekle.

export const cast = {};

export const bolum8 = {
  start: 'g8soguk',
  gorevler: [
    { id: 'a8_nikah', ad: 'On dakikalık nikâh', alt: 'Belediye, iki şahit, bir defter. Kırk yedi numara çağrılmadan her şey hazır olsun.',
      adimlar: [{ id: 'evrak', ad: 'Eksik evrakı tamamla' }, { id: 'imza', ad: 'Anneannenin adını yazmasını bekle' }, { id: 'aksam', ad: 'Akşamı birine ayır' }], gerek: 2,
      odul: { guven: { aile: +1 }, not: 'Ailen sana daha çok güveniyor · ipucu: düğün günü iki uçak kalkıyor.' } }],
  onceki: [
    ['Selin’i affettin.', 'k7_selin_affet'],
    ['Selin’i affetmedin. Aranızda bir boşluk var.', 'k7_selin_kirgin'],
    ['Anneannenin evi satılmayacak; borcu aile ödeyecek.', 'k7_ev_kal'],
    ['Anneannenin evi satıldı. Düğün, evin son gecesi olacak.', 'k7_ev_sat'],
    ['Yokuşun duvarına “Kal” yazdın.', 'duvar_kal']],
  nodes: {
    g8soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Belediyenin nikâh katında kırmızı ışıklı bir numaratör. Ekranda kırk iki yazıyor.'],
      [N, 'Selin’in elindeki kâğıtta kırk yedi var. Kâğıdı o kadar sıkı tutuyor ki ortası buruşmuş.'],
      [N, 'Panoda bir duyuru: “Pirinç atmak yasaktır. Kedi kayar.”']],
      next: 'h0' },

    h0: { set: 'ev', bolum: 'Bölüm 8 · Nikâh Defteri', on: ['anneanne', 'baba', 'anne'], lines: [
      [N, 'Perşembe sabahı yedi. Mutfak masasında anneannen oturuyor, önünde bir kâğıt ve bıçakla açılmış bir kurşun kalem.'],
      [N, 'Kâğıtta yirmi kez aynı kelime yazılı: SANİYE. Her biri bir öncekinden biraz daha düz.'],
      [N, 'Baban sargılı eliyle Arda’nın eski kalemtıraşını getirip masaya koyuyor. Anneannen kalemi tıraşlıyor, bir SANİYE daha yazıyor.'],
      [N, 'Annen buzdolabına bir kelime asıyor. Her sabah bir kelime asmaya başladı; bugün “NİKÂH”.'],
      ['anneanne', 'Defterde yer dar mı? Benim harflerim büyük.'],
      ['anne', 'Dar değil anne. Sana yer açarlar.'],
      [N, 'Sağ gözünde beyaz bir bant var. Ameliyat geçen perşembeydi. “Harfler kıpırdamıyor artık” diyor.', 'ameliyat_simdi'],
      [N, 'Gözlüğünü burnunun ucuna indirmiş, kâğıda iyice eğilmiş. Her harfte biraz duruyor.', '!ameliyat_simdi']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Yer açarız.', y: 1, cevap: 'Açın. Ben geldim.' }, { t: '(kâğıda bak)', y: 0 }] }],
      next: 'h0e' },

    h0e: { set: 'ev', on: ['anneanne', 'anne'], lines: [
      [N, 'Anneannen kalemi bırakıp çantasından bir şey çıkarıyor. Bir anahtar; kalın, eski, ucuna mavi bir kurdele bağlanmış.', 'k7_ev_sat'],
      ['anneanne', 'Evin anahtarı. Bülent Bey’e vereceğim düğünden sonra. Bir tane daha yaptırdım, sende dursun. Kapı yıkılınca neyi açar bilmem.', 'k7_ev_sat'],
      [N, 'Anneannen kalemi bırakıp çantasından katlanmış bir makbuz çıkarıyor. Bankanın damgası var: Turgut Dayı’nın borcunun ilk taksiti.', 'k7_ev_kal'],
      ['anneanne', 'Turgut ödedi. Kendi maaşından. Sonra bana getirdi, “Sakla anne” dedi. Ben de sana getirdim. Ben makbuz saklamayı bilmem.', 'k7_ev_kal'],
      [N, 'Annen mutfaktan bakıyor. Elinde çaydanlık, ikinize bakıp bir şey anlamaya çalışıyor.']],
      ipucu: 'Anneannen sana bir şey emanet ediyor. Nerede duracağı, bu evin geri kalan günlerinde kime ne söyleyeceğini belirler.',
      choices: [
        { t: 'Al ve cüzdanının en iç gözüne koy.', to: 'h1', set: 'h0_emanet_cuzdan' },
        { t: 'Annene uzat: “Anne, sen sakla. Annenin emaneti sende dursun.”', to: 'h1', set: 'h0_emanet_anne' },
        { t: '“Sende kalsın anneanne. Senin.” Avucunu kapat.', to: 'h1', set: 'h0_emanet_geri' }] },

    h1: { set: 'resmi_daire', on: ['selin', 'onur', 'sevim'], lines: [
      [N, 'Belediye binasının girişinde pirinç bir tabela. Selin krem rengi düz bir elbise ve beyaz spor ayakkabı giymiş.'],
      [N, 'Dosyasının üstünde bir etiket var: “Nikâh. Gizli.” Arkasında on bir kişi duruyor.'],
      [N, 'Selin seni görünce gülümsüyor. “Şahidim geldi” diyor. Seni öne çekiyor; gizli planın tek ortağı sendin.', 'k3_selin_kac'],
      [N, 'Selin seni görünce başını sallıyor. Yanına gidiyorsun; arada bir adım boşluk bırakıyor.', 'k7_selin_kirgin'],
      [N, 'Bekleme salonunda kırmızı elbiseli bir gelin tek başına oturuyor. Damat trafikteymiş; kırk sekiz numara.'],
      ['sevim', 'Yayın yok. Söz verdim. Sadece bir fotoğraf. Bir tane.'],
      ['onur', 'Anneciğim, lütfen efendim.'],
      [N, 'Evlendirme memuru Füsun Hanım dosyaları kontrol ediyor. Kaşları bir yerde kalkıyor.']],
      next: 'h1g' },

    h1g: { set: 'resmi_daire', on: ['selin'], lines: [
      [N, 'Kırmızı elbiseli gelin telefonuna bakıp bakıp kapatıyor. Rimeli akmış; aynası yok, telefonun kamerasıyla siliyor.'],
      [N, 'Yanına oturunca sana dönüyor. Damadın şahidi de onunla aynı arabadaymış. Kendi şahidi, ablası, hastanede nöbette kalmış.'],
      [N, 'Adı Melis. “Kırk sekizde bir şahidim eksik” diyor. “Gelirse gelir, gelmezse bir yıl daha beklerim galiba.”'],
      [N, 'Selin arkadan sana bakıyor. Kalem kapağını dişlerinin arasına almış ama bir şey demiyor.']],
      ipucu: 'Bir yabancının en önemli günü senin elinin altında. Bugün senin ablanın da günü.',
      choices: [
        { t: '“Ablamın nikâhından sonra ben olurum şahidin. Kalemim de var.”', to: 'h2', set: 'h1_melis_sahit' },
        { t: 'Ona bir mendil uzat, telefonunu da ayna gibi tut.', to: 'h2', set: 'h1_melis_ayna' },
        { t: 'Gülümse ve Selin’in yanına dön. Bugün senin işin orada.', to: 'h2', set: 'h1_melis_don' }] },

    h2: { set: 'resmi_daire', on: ['onur', 'baba', 'kemal'], lines: [
      [N, 'Füsun Hanım bir kâğıdı ayırıyor. “Damadın nüfus kayıt örneği yedi ay önce alınmış” diyor. “Altı ayı geçmeyecek.”'],
      [N, 'Onur kâğıda bakıyor. Teklif haftasında almış; o kadar heyecanlıymış ki.'],
      ['onur', 'Özür dilerim efendim. Ben… çok erken davrandım.'],
      [N, 'Ekranda kırk dört. Kırk yediye üç numara var.'],
      [N, 'Kemal Bey koridorun ucunda, babanın yanında. Kolunun altında taşınabilir bir yazıcı var; neden getirdiğini kimse bilmiyor.']],
      ipucu: 'Üç numara. Bir kâğıt. Herkesin bir çözümü var ama birini seçmen lazım.',
      sure: 12,
      choices: [
        { t: 'Babana dön: “E-devlet şifren var mı? Kemal Bey’in yazıcısı!”', to: 'h2b', set: 'evrak_baba', adim: 'a8_nikah.evrak', guven: { aile: +1 } },
        { t: 'Füsun Hanım’a: “Nüfusu siz arasanız? Rica etsek?”', to: 'h2b', set: 'evrak_memur', adim: 'a8_nikah.evrak' },
        { t: 'Panik içinde sağa sola bak.', to: 'h2b', set: 'evrak_panik', varsayilan: true }] },

    h2b: { set: 'resmi_daire', on: ['baba', 'kemal', 'onur'], lines: [
      [N, 'Babanın şifresi işe yaramıyor. Sıfırlama mesajı geliyor, kod giriliyor. Kemal Bey yazıcıyı bir sıranın üstüne koyup fişini koridorun ortasındaki prize uzatıyor.', 'evrak_baba'],
      [N, 'Yazıcı hırıldayarak kâğıdı çıkarıyor. İki baba kâğıdı birlikte tutup Füsun Hanım’a götürüyor. Kemal Bey: “Bunun için getirdim. Bilmiyordum ama bunun için.”', 'evrak_baba'],
      [N, 'Füsun Hanım bir süre sana bakıyor. Sonra telefonu açıp nüfusu arıyor. On dokuz yıldır bu işi yapıyormuş; “Bir kere bir damat köpeğin önünde diz çöktü” diyor. “Bunu da görürüz.”', 'evrak_memur'],
      [N, 'Sen sağa sola bakarken Onur cebinden ikinci bir zarf çıkarıyor. Geçen hafta yenisini almış ama söylemeyi unutmuş. Herkes Onur’a sarılıyor.', 'evrak_panik'],
      [N, 'Ekranda kırk altı. Füsun Hanım şahitleri soruyor.']],
      next: 'h3' },

    h3: { set: 'resmi_daire', on: ['anneanne', 'ege', 'selin'], soru: 'Şahitler kim olacak?', lines: [
      [N, 'İki şahit lazım. Selin seni gösteriyor; birini daha seçmesi gerekiyor.'],
      [N, 'Anneannen koridorda, elinde kalem, sırasını bekleyen bir öğrenci gibi dimdik oturuyor. Gözündeki bant floresanın altında parlıyor.', 'ameliyat_simdi'],
      [N, 'Anneannen koridorda dimdik oturuyor, elinde kalem. Yazmak için yirmi kez çalıştı.', '!ameliyat_simdi'],
      [N, 'Ege kapının yanında. Kulaklığı boynunda değil; bugün takmamış.'],
      [N, 'Füsun Hanım saatine bakıyor. “Hızlı olalım” diyor. “Kırk sekizin damadı geldi.”'],
      ['selin', 'Anneannem yavaş yazar. Ama…']],
      ipucu: 'Anneannenin bir yıllık hayali mi, on dakikalık bir nikâh mı? İkisi aynı deftere sığabilir mi?',
      choices: [
        { t: '“Anneannem. O yazacak. Biz bekleriz.”', to: 'h4', set: 'k8_sahit_anneanne', guven: { aile: +2 },
          buyuk: 'Anneannen nikâh defterine şahit olarak adını yazacak.' },
        { t: '“Ben ve Ege. Hızlı olur. Anneannem yanımızda dursun.”', to: 'h4', set: 'k8_sahit_sen', guven: { ege: +1 },
          buyuk: 'Şahit sen ve Ege oldunuz. Anneannen defteri izledi.' }] },

    h4: { set: 'resmi_daire', on: ['selin', 'onur', 'alaz?k1_foto_alaz'], lines: [
      [N, 'Kırk yedi. Füsun Hanım nikâh kıymaya başlıyor. Pencere pervazında belediyenin kedisi güneşleniyor.'],
      [N, 'Kapıda Alaz beliriyor. Onur onu gizlice çağırmış: “Bir fotoğraf. Bir tane.” Selin gözlerini deviriyor ama gülüyor.', 'k1_foto_alaz'],
      [N, 'Kapıda Fethi Bey ve Alaz. Onur ikisini gizlice çağırmış: “Bir fotoğraf.” Fethi Bey Alaz’a makineyi uzatıyor.', 'k1_foto_fethi'],
      [N, 'Füsun Hanım soruyor: “Selin Karaca, Onur Aydın’ı eş olarak kabul ediyor musunuz?” Selin daha soru bitmeden “Evet” diyor.'],
      [N, 'Sıra Onur’da. Ağzını açıyor ve tam o anda pervazdaki kediye dönüp hapşırıyor.'],
      ['onur', 'Kediden özür dilerim. Evet efendim. Evet.'],
      [N, 'Salon kahkahaya boğuluyor. Füsun Hanım bile gülüyor. Sonra defteri şahitlere çeviriyor.']],
      next: 'h5' },

    h5: { set: 'resmi_daire', on: ['anneanne'], lines: [
      [N, 'Anneannen kalemi alıyor. Kâğıdın üstüne eğiliyor. S. Bir süre duruyor. A.', 'k8_sahit_anneanne'],
      [N, 'Arkada kırk sekizin damadı ayakkabısını yere vura vura bekliyor. Füsun Hanım saatine bakıyor ama bir şey demiyor.', 'k8_sahit_anneanne'],
      [N, 'Sen ve Ege imzanızı atıyorsunuz. Anneannen yanınızda, gözü defterde; Füsun Hanım ona eski bir anı defteri uzatıyor: “Siz de buraya yazın teyzeciğim.”', 'k8_sahit_sen'],
      [N, 'Anneannen anı defterini alıyor. S. Duruyor. A.', 'k8_sahit_sen'],
      [N, 'N harfinde kalemin ucu kırılıyor. Anneannenin eli havada kalıyor.']],
      ipucu: 'Anneannen bir harfte takıldı. Ona ne vereceksin: zaman mı, el mi, kolay bir yol mu?',
      sure: 10,
      choices: [
        { t: 'Bekle. Hiçbir şey yapma.', to: 'h5b', set: 'yaz_bekle', adim: 'a8_nikah.imza', varsayilan: true },
        { t: 'Cebinden kalemtıraşı çıkar ve uzat.', to: 'h5b', set: 'yaz_kalem', adim: 'a8_nikah.imza', guven: { aile: +1 } },
        { t: '“Parmak bas anneanne, olur.”', to: 'h5b', set: 'yaz_parmak' }] },

    h5b: { set: 'resmi_daire', on: ['anneanne', 'kemal', 'baba'], lines: [
      [N, 'Kimse kıpırdamıyor. Anneannen kırık kalemi bir daha bastırıyor ve kalan kurşunla İ harfini, sonra Y’yi, sonra E’yi yazıyor. Harfler kocaman.', 'yaz_bekle'],
      [N, 'Anneannen kalemi tıraşlıyor, talaşı avucuna topluyor ve yazmaya devam ediyor. Son E biraz eğri ama yerinde.', 'yaz_kalem'],
      [N, 'Anneannen sana bir an bakıyor. Sonra parmağını mürekkebe değil kaleme götürüyor ve yazmaya devam ediyor. “Parmak kırk yıl bastım” diyor. “Bugün yazacağım.”', 'yaz_parmak'],
      [N, 'SANİYE. Anneannen kalemi bırakıp ellerini dizine koyuyor. Füsun Hanım defteri kapatmadan önce bir süre o ada bakıyor.'],
      [N, 'Merdivende Kemal Bey avucundan bir tutam pirinç atıyor. Belediyenin kedisi pirincin üstünde kayıyor. Panodaki uyarı haklı çıkıyor.'],
      [N, 'Kapıda Kemal Bey arabasının anahtarını babanın sağlam eline bırakıyor. “Elin iyileşene kadar” diyor. “Ben yürürüm.”'],
      [N, 'Alaz tek bir fotoğraf çekiyor. Herkes aynı anda gülüyor; anneannen de.']],
      next: 'h5f' },

    h5f: { set: 'resmi_daire', on: ['anneanne'], lines: [
      [N, 'Herkes çıkarken Füsun Hanım seni masasına çağırıyor. Mührünü kutusuna koyuyor; kapağını kapatmadan bir süre bakıyor.'],
      [N, 'Masanın kenarında bir kutu lokum açık duruyor; her nikâhtan sonra bir tane yiyormuş. Bugün kutuda üç tane kalmış.'],
      [N, 'On dokuz yılda kaç nikâh kıydığını bilmiyor. “Ama anneannenizin adını hatırlayacağım” diyor. “Yarın emekliyim. Bu son haftam.”'],
      [N, 'Masasının üstünde kendi nikâh fotoğrafı var, siyah beyaz. Fotoğrafın camı çatlak.']],
      ipucu: 'Bir memur bugün son nikâhlarından birini kıydı. Ona bir şey vermek gerekmez ama verebilirsin.',
      choices: [
        { t: 'Alaz’dan bugünün şipşak fotoğrafını iste, Füsun Hanım’a ver.', to: 'h6', set: 'h5_fusun_foto' },
        { t: 'Anneannenin yirmi kez SANİYE yazdığı kâğıdı ona hediye et.', to: 'h6', set: 'h5_fusun_kagit' },
        { t: '“Emekliliğiniz hayırlı olsun.” El sıkış ve çık.', to: 'h6', set: 'h5_fusun_el' }] },

    h6: { set: 'resmi_daire', on: ['selin', 'onur'], lines: [
      [N, 'Belediyenin önündeki merdivenlerde herkes dağılırken Selin seni kenara çekiyor. Elinde nikâh cüzdanı, öbüründe telefonu.'],
      [N, 'Kapıda Melis’in damadı nefes nefese beliriyor. Kırk sekiz çağrılıyor. Defterde bir şahit eksik; Melis sana bakıyor, sen de içeri giriyorsun. Kendi adını ikinci kez yazıyorsun.', 'h1_melis_sahit'],
      [N, 'Kırk sekizin damadı nefes nefese geliyor. Melis telefonunu sana geri verirken yanağına bir öpücük konduruyor. Şahitlerden biri koridordaki bir temizlik görevlisi oluyor.', 'h1_melis_ayna'],
      [N, 'Kırk sekizin damadı nefes nefese geliyor. Melis’in şahidi için koridorda bağırıyorlar; bir temizlik görevlisi elini kaldırıyor. Melis ağlayarak gülüyor.', 'h1_melis_don'],
      [N, 'Telefonunda tablo açık. En alttaki satırda “Kardeşim” yazıyor. Durum hücresi boş.'],
      ['selin', 'Bu akşam ne yapıyorsun? Benimle fırına gel istersen. Bir şey söyleyeceğim.', 'k7_selin_affet'],
      ['selin', 'Akşam fırına gel istersen. Gelmezsen anlarım. Ama bir şey söyleyeceğim.', 'k7_selin_kirgin'],
      [N, 'Ege merdivenin aşağısında bekliyor. Anneannen koluna girmiş, onu da yanına çekiyor. “Bu akşam alt kata gel” diyor. “Dedenin gitarı akortlu.”'],
      [N, 'Alaz makinesini çantasına koyuyor. Cumartesi değil, bugün. “Akşam Moda sahilinde olacağım” diyor. “Makinesiz.”', '!alaz_hayir'],
      [N, 'Alaz makinesini çantasına koyuyor ve kimseye bir şey demeden yürüyüp gidiyor. Ona hayır demiştin.', 'alaz_hayir']],
      next: 'h6b' },

    h6b: { set: 'resmi_daire', on: ['sevim', 'onur', 'anne'], lines: [
      [N, 'Merdivenin dibinde Arda telefonunu sana uzatıyor. Ekranda bir canlı yayın açık: karanlık, hışırtılı bir görüntü ve bin iki yüz izleyici.'],
      [N, 'Sevim Hanım’ın hesabı. Telefon çantasının içinde kalmış ve kırk dakikadır yayında. Bütün nikâh, bütün hapşırık, anneannenin bütün harfleri.'],
      [N, 'Yorumlar akıyor: “Teyzeye bravo!”, “Damat kediden özür diledi mi?”, “Anneanneye kalp.”'],
      ['sevim', 'Aman Allah’ım. Söz vermiştim. Yemin ederim açık bırakmadım.'],
      [N, 'Sevim Hanım çantasını karıştırıyor, telefonu bulamıyor. Annen yanına gelip çantayı onunla birlikte boşaltıyor: lavanta, mendil, üç ruj, bir telefon.'],
      ['onur', 'Anneciğim, sorun değil efendim. Anneannemiz iyi çıkmış.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Sorun değil.', y: 1, cevap: 'Değil mi? Gerçekten mi?' }, { t: '(yayına bak)', y: 0 }, { t: 'Söz vermiştiniz.', y: -1, cevap: 'Biliyorum. Biliyorum.' }] }],
      ipucu: 'Bin iki yüz kişi bir nikâhı izledi. Yayın senin elinde.',
      choices: [
        { t: 'Yayını kapat ve telefonu Sevim Hanım’a geri ver.', to: 'h6c', set: 'h6_kapat', guven: { aile: +1 } },
        { t: 'Yayına el salla: “Herkese teşekkürler, düğünde görüşürüz!”', to: 'h6c', set: 'h6_salla', guven: { koz: +1 } }] },

    h6c: { set: 'resmi_daire', on: ['sevim', 'anne'], lines: [
      [N, 'Ekran kararıyor. Sevim Hanım telefonu iki eliyle alıp göğsüne bastırıyor. “Teşekkür ederim” diyor. “Bunu kimse görmedi say.”', 'h6_kapat'],
      [N, 'Yorumlar bir anda patlıyor. Sevim Hanım önce bembeyaz kesiliyor, sonra gülmeye başlıyor. Annen yanında, gözleri kocaman.', 'h6_salla'],
      [N, 'Annen Sevim Hanım’ın koluna giriyor. İki dünür merdivenleri birlikte iniyor; aralarındaki çanta artık ortak.'],
      [N, 'Pencereden Füsun Hanım’ı görüyorsun. Şipşak fotoğrafı çatlak camın önüne, kendi nikâh fotoğrafının yanına sıkıştırmış.', 'h5_fusun_foto'],
      [N, 'Pencereden Füsun Hanım’ı görüyorsun. Anneannenin SANİYE’li kâğıdını katlayıp mühür kutusunun içine koyuyor.', 'h5_fusun_kagit'],
      [N, 'Pencereden Füsun Hanım’ı görüyorsun. Mühür kutusunu kapatıp çantasına koyuyor ve bir süre masada öylece oturuyor.', 'h5_fusun_el']],
      next: 'h6e' },

    h6e: { set: 'resmi_daire', on: ['ege'], lines: [
      [N, 'Belediyenin arka bahçesinde Ege telefonla konuşuyor. Almanca, hızlı, alçak sesle. Seni görünce cümlenin ortasında kapatıyor.'],
      [N, 'Ekranı kararmadan önce bir isim görüyorsun: “Studio Kreuzberg.” Altında bir saat: on biri yirmi geçe.'],
      ['ege', 'Eski işten. Hesap kapatıyorlar. Önemli değil?'],
      [N, 'Önemli olmayan bir şey için Ege hiç bu kadar hızlı konuşmamıştı.'],
      [N, 'Telefonu cebine koyuyor, sonra yeniden çıkarıyor, sonra yine koyuyor. Kulaklığını takmadığı için elleri boşta kalmış; ne yapacağını bilmiyor.']],
      ipucu: 'Ege bir şeyi saklıyor ama yalan söylemeyi bilmiyor. Ne yapacağın, akşam kime gideceğini de etkileyebilir.',
      choices: [
        { t: '“Önemliyse söylersin. Ben buradayım.”', to: 'h6a', set: 'h6_ege_bekle' },
        { t: '“On biri yirmi ne Ege?”', to: 'h6a', set: 'h6_ege_sor' },
        { t: 'Görmemiş gibi yap. Selin’in yanına git.', to: 'h6a', set: 'h6_ege_gor' }] },

    h6a: { set: 'resmi_daire', on: ['arda', 'defne'], lines: [
      [N, 'Ege başını sallıyor. “Söylerim” diyor. “Bugün değilse yarın.” Sonra içeri giriyor.', 'h6_ege_bekle'],
      [N, 'Ege telefona bakıyor, sonra sana. “Bir uçak” diyor. “Daha karar vermedim.” Başka bir şey sormana fırsat vermeden içeri giriyor.', 'h6_ege_sor'],
      [N, 'Arda belediyenin panosunun önünde dikiliyor. “Evlenme başvurusu için gerekli belgeler” listesini telefonuyla fotoğraflıyor.'],
      [N, 'Seni görünce telefonu cebine sokmaya çalışıyor, düşürüyor. Ekranda listenin fotoğrafı ve altında Defne’ye yazılmış bir mesaj: “Kaç yaşında olunca?”'],
      ['arda', 'Merak. Sadece merak. Hukuk öğrencisine soru sordum, o kadar.'],
      [N, 'Defne arkadan geliyor. Bir şey görmemiş gibi yapıyor ama kulakları kıpkırmızı.']],
      ipucu: 'Kardeşin on dokuz yaşında ve bir panonun önünde yakalandı. Ne dersen hem ona hem Defne’ye söylemiş olacaksın.',
      choices: [
        { t: 'Ciddi ciddi: “On sekiz. Ama önce okul bitsin Arda.”', to: 'h7', set: 'h6_arda_ciddi' },
        { t: 'Gülerek panodaki listeyi yüksek sesle okumaya başla.', to: 'h7', set: 'h6_arda_dalga' },
        { t: 'Görmemiş gibi yap, Defne’ye göz kırp.', to: 'h7', set: 'h6_arda_sus' }] },

    h7: { set: 'resmi_daire', on: ['selin', 'ege'], soru: 'Bu akşamı kime ayıracaksın?', lines: [
      [N, 'Akşam üç yerde birden seni bekliyorlar. Kuzguncuk’ta alt katta bir gitar. Moda sahilinde makinesiz bir fotoğrafçı. Fırında, un çuvallarının arasında bir abla.'],
      [N, 'Bir akşam üçe bölünmez. Telefonun cebinde ağır. Belediyenin merdiveninde güneş alçalmış; herkes birer birer dağılıyor ve kimse sana nereye gideceğini sormuyor.']],
      ipucu: 'Bu akşam kimin yanında olursan, onun bir sırrını öğreneceksin.',
      choices: [
        { t: 'Kuzguncuk. Alt kat. Gitar.', to: 'h8e', set: 'k8_aksam_ege', adim: 'a8_nikah.aksam', guven: { ege: +2 },
          buyuk: 'Nikâh akşamını Ege’yle, dedenin odasında geçirdin.' },
        { t: 'Moda sahili. Makinesiz.', to: 'h8a', set: 'k8_aksam_alaz', adim: 'a8_nikah.aksam', guven: { alaz: +2 }, if: '!alaz_hayir',
          buyuk: 'Nikâh akşamını Alaz’la, sahilde geçirdin.' },
        { t: 'Fırın. Selin.', to: 'h8s', set: 'k8_aksam_selin', adim: 'a8_nikah.aksam', guven: { selin: +2 },
          buyuk: 'Nikâh akşamını ablanla, fırında geçirdin.' }] },

    h8e: { set: 'kuzguncuk_oda', on: ['ege', 'anneanne'], lines: [
      [N, 'Alt katta çarşaflar kaldırılmış. Ege dedenin gitarını kucağına almış, sandığın üstünde oturuyor.'],
      [N, 'Anneannen merdivenin başında, yedinci basamakta oturuyor. Basamak gıcırdıyor; kalkmıyor.'],
      ['ege', 'Görüldü’nün son kıtası yarımdı. Yedi yıldır bitiremedim. Dün gece bitti?'],
      [N, 'Çalıyor. İki ölçü geriden; anneannen “Hikmet de öyle çalardı” diye mırıldanıyor.'],
      [N, 'Yeni kıta şöyle: “Yedi yıl sonra bir yokuşta biri bir kelime söyledi.”', 'duvar_kal'],
      [N, 'Yeni kıta şöyle: “Yedi yıl sonra bir yokuşta biri adını söyledi.”', '!duvar_kal'],
      [N, 'Ege gitarı bırakıyor. Yüzün yüzüne çok yakın. Merdivenin başından anneannen öksürüyor.']],
      ipucu: 'Bir şarkı bitti. Şimdi ne başlayacak?',
      choices: [
        { t: 'Ona doğru eğil.', to: 'g8sohbet', set: 'ege_yakin', guven: { ege: +1 } },
        { t: '“Bir daha çal. Baştan.”', to: 'g8sohbet', set: 'h8e_sarki', guven: { ege: +1 } },
        { t: '“Yavaş Ege. Yedi yıl oldu.”', to: 'g8sohbet', set: 'ege_yavas' }] },

    h8a: { set: 'iskele', mood: 'gece', on: ['alaz'], lines: [
      [N, 'Moda sahilinde Alaz bir bankta oturuyor. Boynunda makine yok; elleri ne yapacağını bilemiyor.'],
      [N, 'Cebinden yırtık, bantlı bir fotoğraf çıkarıyor. Bir düğün fotoğrafı: annesi gelinlikle, yanında bir boşluk ve o boşluğun üstünde bant.'],
      ['alaz', 'Babam düğünden iki yıl sonra gitti. Annem onu fotoğraftan kesti, sonra pişman olup bantladı. Ama boşluk kaldı.'],
      ['alaz', 'Bir gün o boşluğa mutlu bir düğün fotoğrafı koymak istiyorum. Kendi fotoğrafım değil. Bir mutlu düğün. O yüzden bu iş.'],
      [N, 'Önündeki suya bir limon dilimi koyuyor. Bu sefer sıkıyor. Bir damla, sonra bir damla daha.']],
      ipucu: 'Alaz ilk kez bir şey sıktı. Ona ne vereceksin?',
      choices: [
        { t: 'Elini tut.', to: 'g8sohbet', set: 'alaz_yakin', guven: { alaz: +1 } },
        { t: 'Telefonunu çıkar ve onu çek: “Senin ilk fotoğrafın. Sende kalsın.”', to: 'g8sohbet', set: 'h8a_kare', guven: { alaz: +1 } },
        { t: '“Yavaş Alaz. Daha düğün bile olmadı.”', to: 'g8sohbet', set: 'alaz_yavas' }] },

    h8s: { set: 'sokak', mood: 'gece', on: ['selin'], lines: [
      [N, 'Gece fırında Selin un çuvallarının arasında oturuyor. Elinde ilk kez bir tablo yok.'],
      ['selin', 'Tablomu sana veriyorum. Düğün günü sen yönet. Ben yalnızca yokuşu ineceğim.'],
      [N, 'Tablonun en alt satırı: “Kardeşim.” Durumu hâlâ boş. Bir de “Mektup” satırı, kırmızı.'],
      ['selin', 'Bir şey daha var. Onur bile bilmiyor.'],
      [N, 'Elini karnına koyuyor. Sonra çekiyor. Sonra yine koyuyor.'],
      ['selin', 'Hamileyim. Altı haftalık. Düğünde yokuşta söyleyeceğim. Ondan önce kimse bilmesin.']],
      ipucu: 'Selin sana en büyük sırrını verdi. Bu sır kimin elinde güvende?',
      choices: [
        { t: 'Sarıl ona. “Kimse bilmeyecek.”', to: 'g8sohbet', set: 'hamile_bilir', guven: { selin: +1 } },
        { t: '“Onur’a söyle abla. Bu gece. Bunu ondan saklama.”', to: 'g8sohbet', set: ['hamile_bilir', 'hamile_onur'], guven: { aile: +1 } }] },

    g8sohbet: { set: 'ev', mood: 'gece', lines: [
      [N, 'Gece yarısı eve dönerken telefonun titriyor. Onur yazıyor; kibar, uzun ve noktalı.']],
      ipucu: 'Onur iki haber veriyor. İkisi de düğün günü başlıyor.',
      oyun: { tur: 'sohbet', kim: 'onur', soru: 'Onur özelden yazıyor.', akis: [
        ['onur', 'Bugün için çok teşekkür ederim efendim. Bir şey söylemem lazım.'],
        ['onur', 'Kardeşime Berlin’den teklif gelmiş. Eski patronu yeni bir stüdyo açıyor, kendi albümünü de yapacakmış. Uçak düğün gecesi.'],
        ['onur', 'Selin de hamile olduğunu söyledi efendim. Ben ağladım. Kedi de şahit.', 'hamile_onur'],
        { secenek: [
          { t: 'Ege ne diyor?', y: 0, cevap: [['onur', 'Bilmiyorum efendim. Sana sormamı istedi gibi geldi']] },
          { t: 'İyi bir teklif.', y: -1, cevap: [['onur', 'Öyle efendim']] },
          { t: 'Söyledikleri için teşekkürler Onur.', y: 1, cevap: [['onur', 'Rica ederim efendim']] }] },
        ['onur', 'Bir de Alaz Bey’e bir dergiden kapak çekimi teklifi gelmiş. Kapadokya. O da düğün gecesi uçuyor.'],
        { secenek: [
          { t: 'Aynı gece mi?', y: 0, cevap: [['onur', 'Aynı gece efendim. Yirmi dakika arayla']] },
          { t: 'Hayırlı olsun ikisine de.', y: 1 }] },
        ['ben', 'İyi geceler Onur.']] },
      choices: [
        { t: 'Onur’la konuştun.', to: 'h8k', sonuc: 'iyi', guven: { aile: +1 } },
        { t: 'Onur’a kısa cevap verdin.', to: 'h8k', set: 'g8_kisa' }] },

    h8k: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Karacalar Resmi bugün büyüdü. Nikâhtan çıkınca annen Onur’un bütün ailesini gruba ekledi: “Artık dünür değil, aile.” Sabah on dokuz kişiydiniz, şimdi otuz dört.'],
      [N, 'Aile grubuna anneannenden bir mesaj düşüyor. Yazılı, büyük harflerle.'],
      [N, 'Anneannenden bir mesaj: “BUGÜN ADIMI YAZDIM. YARIN NE YAZAYIM?”'],
      [N, 'Grupta herkes yazıyor gibi görünüyor ama kimse göndermiyor. Üç nokta bir belirip bir kayboluyor. Herkes ilk cevabı bekliyor.']],
      ipucu: 'Anneannenin yarın yazacağı kelime belki bir hayatın ikinci kelimesi olacak.',
      choices: [
        { t: 'Yaz: “HİKMET.”', to: 'h9', set: 'h8_kelime_hikmet' },
        { t: 'Yaz: “SELİN. Yarın ablamın adını yaz.”', to: 'h9', set: 'h8_kelime_selin' },
        { t: 'Yaz: “KUZGUNCUK. Uzun ama yazarsın.”', to: 'h9', set: 'h8_kelime_yer' }] },

    h9: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Ege’nin uçağı düğün gecesi on biri yirmi geçe. Alaz’ınki on biri kırk geçe.'],
      [N, 'Belediyenin bahçesinde gördüğün saat buymuş. Ege “Söylerim” demişti; söylemeden önce Onur söyledi.', 'h6_ege_bekle'],
      [N, 'Bahçede sorduğunda Ege “Bir uçak” demişti, “Daha karar vermedim.” Şimdi saati biliyorsun ve kararı hâlâ bilmiyorsun.', 'h6_ege_sor'],
      [N, 'Belediyenin bahçesinde ekranda gördüğün saat aklına geliyor. Görmemiş gibi yapmıştın; şimdi o saat buzdolabındaki kâğıt kadar net.', 'h6_ege_gor'],
      [N, 'Senin cevabından sonra otuz dört kişi bir şey yazıyor. Kimi bir kelime öneriyor, kimi bir kalp atıyor. Turgut Dayı “ANNE” yazıyor.'],
      [N, 'Anneannen hepsine tek cevap veriyor: “HİKMET. TAMAM.” Bir dakika sonra bir fotoğraf geliyor: kâğıtta titrek bir H, yanında kolonya şişesi.', 'h8_kelime_hikmet'],
      [N, 'Anneannen hepsine tek cevap veriyor: “SELİN. TAMAM.” Selin cevap olarak ağlayan bir surat atıyor, sonra bir tane daha.', 'h8_kelime_selin'],
      [N, 'Anneannen hepsine tek cevap veriyor: “UZUN. YAZARIM.” Sabah grupta “KUZGNCUK” yazılı bir kâğıdın fotoğrafı olacak; kimse düzeltmeyecek.', 'h8_kelime_yer'],
      [N, 'Arda’dan özel bir mesaj geliyor: “Panodaki listeyi Defne de okumuş. On sekizmiş. Okul bitsin diyorsun. Tamam ya.”', 'h6_arda_ciddi'],
      [N, 'Arda’dan özel bir mesaj geliyor: “Bütün belediye listeyi senden dinledi. Defne üç saattir gülüyor. Teşekkürler.”', 'h6_arda_dalga'],
      [N, 'Arda’dan özel bir mesaj geliyor: “Defne göz kırptığını görmüş. Sağ ol. Galiba.”', 'h6_arda_sus'],
      [N, 'Bilinmeyen bir numaradan bir fotoğraf geliyor: kırmızı elbiseli Melis, damadı ve defterde senin imzan. Altında: “Şahidimize. İlk çocuğumuzun adını sen koyacaksın.”', 'h1_melis_sahit'],
      [N, 'Belediyenin sayfasında günün nikâh fotoğrafları paylaşılmış. Kırmızı elbiseli Melis’in rimeli kusursuz; elinde senin mendilin.', 'h1_melis_ayna'],
      [N, 'Belediyenin sayfasında günün nikâh fotoğrafları paylaşılmış. Kırmızı elbiseli Melis, şahidi temizlik görevlisinin koluna girmiş, kahkahayla gülüyor.', 'h1_melis_don'],
      [N, 'Buzdolabında annenin kelimesi değişmiş: “ALTMIŞ BEŞ.”'],
      [N, 'Cüzdanının iç gözünde anneannenin emaneti duruyor. Uyumadan önce bir kez çıkarıp bakıyorsun, sonra yerine koyuyorsun.', 'h0_emanet_cuzdan'],
      [N, 'Annen buzdolabının üstüne bir kutu koymuş. İçinde anneannenin emaneti. Kutunun üstüne kendi yazısıyla “ANNEM” yazmış.', 'h0_emanet_anne'],
      [N, 'Anneannen emanetini sabah çantasına geri koymuştu. Şimdi grupta onun da fotoğrafını atıyor: “BU BENDE.”', 'h0_emanet_geri']],
      gelecek: 'İki ay geçecek. Düğünden önceki gece yokuşta dört yüz sandalye, iki uçak bileti ve bir mikrofon olacak.' }
  }
};
