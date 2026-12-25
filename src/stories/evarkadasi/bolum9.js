import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 9: "Dolaptaki İmza"
// EV SAHNESİ: ev içi (salon, mutfak, balkon) yeni 'ev' mekânında; merdiven, sahanlık ve çatı arası 'apartman'.
// Cuma sabahı İzmir otobüsü ve Burak'ın mülakatı. Hastanede Nevzat Bey: Tolga'ya verdiği vekâletnamenin kopyası ve el yazısı notu
// ("Bu vekâleti geri alıyorum. Benim evim, benim kiracılarım."); Tolga'nın borçları. Leyla'yla arabuluculuk hazırlığı; deliller.
// Kaan tanık olmayı kabul eder mi? Fincan'da Ege'nin, sahanlıkta Umut'un itirafı; Umut'un Duvar_2'den Duvar_7'ye kayıtları. Ece'nin
// geleceği. Gece yarısı kapıda Tolga'nın son teklifi. Bölüm, arabuluculuktan önceki gecenin sonunda biter.
//
// Mekânlar: ev (ev içi; Leyla bu kez eve gelir), hastane (Nevzat Bey'in odası), kafe (Fincan), apartman (sahanlık, kapı önü).
// Önceki bölümlerden okunan bayraklar: izmir_evet, izmir_hayir, izmir_belki, saniye_tanik, saniye_oku, ilan_kaydet, kaan_inan,
//   cati_umut, cati_ege, cati_yalniz, sardunya, defter_goster, iz_foto, kayit_iste, proje_ev, ege_ret, anne_para_al, anne_borc.
// Bu bölümün bayrakları:
//   izmir_online / izmir_iptal / izmir_erte   cuma sabahı otobüs (izmir_online: 10. bölüm okur)
//   noter_hastane / nevzat_gel / saglik       vekâletname notu karşısında
//   ifade_kayit / helva_soz / af_sor          Nevzat Bey'le
//   strateji_hepsi / strateji_uzlas / strateji_tuzak   Leyla'yla strateji
//   kaan_tanik / kaan_ses / kaan_disari       Kaan tanık olacak mı (kaan_tanik, kaan_ses: delil tanik)
//   ege_ask / ege_bekle / ege_dost            Ege'nin itirafı
//   umut_ask / umut_bekle / umut_dost         Umut'un itirafı
//   ece_fakulte / ece_firin / ece_karar       Ece'nin geleceği (10. bölüm okur)
//   teklif_ret / teklif_dusun / teklif_kayit  Tolga'nın gece yarısı teklifi (teklif_dusun ve teklif_kayit: 10. bölüm okur)
// Delil: tanik (karar).

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g9soguk (zincirli kapı); görev e9_dosya, yan e9_yan.
//   g9sohbet (sohbet): sabah kararından sonra annen yazıyor -> g9_anne_yakin / g9_anne_kirgin (i9'da anılır).
//   i3 bölündü: g9sira (sıra, uzun konuşma; Leyla'nın dosyası için salı sabahının saatleri, yalnızca görülmüş delillerden) -> i3b; g9_zaman_tam / g9_zaman_yok (i4'te).
//   i5 bölündü: g9ara (ara, Fincan'da Ege'nin latte kalbi denemeleri) -> i5b; g9_kalp_gordu / g9_kalp_yok (i5b'de).
//   i8 süreli karar (varsayılan teklif_ret). Suçlu daha açık hâle getirilmedi; yeni delil yok.
export const cast = {};

const G = 'bahce'; // gündüz ışığı

export const bolum9 = {
  start: 'g9soguk',
  onceki: [
    ['Hülya Hanım kapıdaydı. Kırk içli köfte, bir soru: “Bu evin kirası kaç?”'],
    ['Hülya Hanım’a kızının bir buçuk ayını gösterdin.', 'g8_hulya_gordu'],
    ['Saniye Teyze defterini Tolga’nın yüzüne okudu.', 'saniye_oku'],
    ['Tolga’ya apartman kapısını gösterdin.', 'kapi_goster'],
    ['Nevzat Bey hastanede. Kızı aradı: “Kırmızı ip, Tolga getirmedi.”']],
  gorevler: [
    { id: 'e9_dosya', ad: 'Dolaptaki imza', alt: 'Pazartesi arabulucu. Leyla’nın dosyası büyüyor. Hafta sonu herkes bir şey söyleyecek.',
      adimlar: [{ id: 'anne', ad: 'Annene sabah bir cevap ver' }, { id: 'nevzat', ad: 'Nevzat Bey’e bir söz ver' }, { id: 'zaman', ad: 'Salı sabahının saatlerini diz' }, { id: 'kaan', ad: 'Kaan’ın kararını sor' }], gerek: 3,
      odul: { set: 'e9_dosya', not: 'Leyla dosyanın sırtına bir etiket yapıştırdı: “Altı numara.”' } },
    { id: 'e9_yan', ad: 'Fincan', yan: true, alt: 'Ege’nin bir derdi var. Kalp şeklinde.',
      adimlar: [{ id: 'kalp', ad: 'Ege’nin denemelerini bul' }, { id: 'ece', ad: 'Ece’ye doğruyu söyle' }],
      odul: { not: 'Fincan’ın menü tahtasına yeni bir satır eklendi: “Bugünün kalbi: tuttu.”' } }],
  nodes: {
    g9soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısı. Kapı zincirli açılıyor. Aralıkta kırmızı bir ip sallanıyor, ucunda bir anahtar.'],
      [N, 'Zincirin öbür yanında biri gülümsüyor. “Ocak, şubat, mart bedava” diyor.'],
      [N, 'Ondan önce koca bir cuma var. Bir otobüs bileti, bir hastane, bir dosya.']],
      next: 'i0' },

    i0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 9 · Dolaptaki İmza', on: ['ece', 'hulya'], lines: [
      [N, 'Cuma sabahı yedi buçuk. Telefonunda iki mesaj yan yana. Annenden: “Otobüs dokuzda. Koltuk on yedi. Burak ikide bekliyor.” Nevzat Bey’in kızı Şule’den: “Babam uyandı. Sizi istiyor.”'],
      [N, 'Çatıdan gece birde indin, hiç uyumadın. Mutfakta Hülya Hanım çay demliyor, Ece fırından unlu dönmüş, Kaan kanepede ağzı açık uyuyor. Tam kadro.'],
      [N, 'Bilet çantanda, katlanmamış. Annen biletleri asla katlamaz. Katlanırsa geçersiz olur sanır. Hiçbir otogar görevlisi bunu düzeltmeye cesaret edemedi.', 'izmir_evet'],
      [N, 'Gitmeyeceğini söylemiştin. Annen bileti yine de almış. Annenin vazgeçmesi, bir mesaj daha atmasıdır.', 'izmir_hayir'],
      [N, 'Dün akşam cevap verecektin. Akşam bir hastane telefonuyla geçti. Annen bekledi, sabah yine yazdı.', 'izmir_belki'],
      [N, 'Annene on bin borçlandın, kalpli bir kâğıtla. İzmir’de banka maaşıyla bir ayda kapanır. Kadıköy’de kafe maaşıyla on ayda. Matematik acımasız.', 'anne_borc'],
      [N, 'Annenin on binini almıştın. Para çekmecede. Nevzat Bey hastanede. Kira kimseye ödenmedi.', 'anne_para_al'],
      [N, 'Çatıda Umut’la bir battaniyenin altında bir gece. Sonra o telefon. Umut sabah sekizde seni hastaneye götürmek için kapında olacak.', 'cati_umut'],
      [N, 'Çatıda Ege’yle bir gece, bir defter, bir gofret. Ege gece üçte gitti. Defter sende. İlk sayfada sen, pencerenin önünde: “Asıl harita.”', 'cati_ege'],
      [N, 'Çatıda yalnız bir gece. Kirişe bir satır yazdın, ne yazdığını hatırlamıyorsun. Orada kalsın.', 'cati_yalniz'],
      [N, 'Ece fırından getirdiği ekmekleri diziyor. Birini Saniye Teyze’ye, birini Nevzat Bey’e ayırıyor: “Hastaneye götür. Hastane ekmeği ekmek değil.”'],
      [N, 'Hülya Hanım sana çay uzatıyor, ekrandaki annenin mesajına bakıyor. Bir anne, başka bir annenin mesajını okur: “Bilet. Gidiyor musun?”'],
      [N, 'Hülya Hanım dünden beri bu mutfakta. Bardakların yerini öğrendi, Ev Defteri’ni okudu. “Yalnız yapılmaz” yazısına rağmen irmik helvası yaptı. Herkese dağıttı.'],
      ['hulya', 'Bir oğlum kaçtı, bir kızım bir buçuk yıl yalan söyledi. İkisi de istemediği bir hayattan kaçıyordu. Sen de bir şeyden mi kaçıyorsun, gidiyorsan? Yoksa bir şeye mi gidiyorsun?'],
      [N, 'Ece tezgâha yaslanmış sana bakıyor. Bonesini cebinden çıkarıp tezgâha koyuyor. Karar verirken hep bunu yapar.'],
      [N, 'Kaan bir gözünü açıyor: “Gidecek misin? Giderseniz sardunyaları kim sulayacak?” Gözünü kapatıyor. Soruyu sormak yetiyor ona.'],
      [N, 'Otobüs dokuzda, hastane sekiz buçukta. İkisi aynı anda olmaz. Bir de üçüncü yol var: Burak’tan görüntülü mülakat istemek. İzmir’e gitmeden İzmir’e gitmek.'],
      ['hulya', 'Ben karışmam. Ama bir şey diyeceğim: insan gittiği yerde değil, kaldığı yerde büyür. Bunu ben de geç öğrendim.'],
      [N, 'Saat yedi kırk. Karar zamanı.']],
      ipucu: 'Bir mülakatı ekrandan yapmak iki şehri bir an aynı odaya koyar. İptal etmek bir kapıyı kapatır. Ertelemek ise kararı bir gün daha cebinde taşımaktır.',
      choices: [
        { t: 'Burak’a yaz: “Görüntülü yapabilir miyiz? Bugün İstanbul’dan ayrılamam.”', to: 'g9sohbet', set: 'izmir_online' },
        { t: 'Annene yaz: “Gelmiyorum anne. Burada kalıyorum.”', to: 'g9sohbet', set: 'izmir_iptal', guven: { ece: +1 } },
        { t: 'Bileti cebine koy. “Önce hastane. Sonra bakarım.”', to: 'g9sohbet', set: 'izmir_erte' }] },

    // Mini oyun (sohbet): sabah kararından sonra annen yazıyor.
    g9sohbet: { set: 'ev', mood: 'safak', lines: [
      [N, 'Telefonu bırakmadan cevap geliyor. Annen. Saat yedi kırk iki. Otobüs terminalinde mi, mutfakta mı, belli değil.']],
      ipucu: 'Annen kararını değil, sesini soruyor. Ona bir neden ver, gerisini o tamamlar.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Annen yazıyor.', akis: [
        ['anne', 'gördüm mesajını'],
        ['anne', 'görüntülü mü. burak bey bilgisayardan mı görecek seni. saçını tara', 'izmir_online'],
        ['anne', 'gelmiyor musun. peki. koltuk on yedi boş gidecek', 'izmir_iptal'],
        ['anne', 'sonra bakarım ne demek. otobüs sonra bakmaz', 'izmir_erte'],
        { secenek: [
          { t: 'Pazartesi bir masa var anne. Nevzat Bey’in evi için. Kalmam lazım.', y: 1, cevap: [['anne', 'nevzat bey. o yaşlı adam. tamam. kal']] },
          { t: 'Sonra anlatırım.', y: -1, cevap: [['anne', 'herkes bana sonra anlatıyor']] },
          { t: 'İzmir kaçmaz anne.', y: 0, cevap: [['anne', 'izmir kaçmaz. ben kaçarım']] }] },
        ['anne', 'kız iyi mi. ece. annesi geldi mi'],
        { secenek: [
          { t: 'Geldi. Kırk içli köfte getirdi. Sana bir tane sakladım.', y: 1, cevap: [['anne', 'kırk mı. benim börekten fazla. kızdım ama sevindim']] },
          { t: 'Bilmiyorum anne.', y: -1, cevap: [['anne', 'bir evde oturuyorsun, bilmiyorsun']] }] }],
      sonucMetni: { iyi: 'Annen bir sardunya fotoğrafı atıyor. İzmir’deki balkonundan. Aynı renk.', orta: 'Annen “tamam” yazıyor. İki “m” ile.', kotu: 'Annen “peki” yazıp çıkıyor.' } },
      choices: [
        { t: 'Annene derdini anlattın.', to: 'g9sohbet_iyi', sonuc: 'iyi', set: 'g9_anne_yakin', adim: 'e9_dosya.anne' },
        { t: 'Annen kırıldı.', to: 'g9sohbet_kotu', set: 'g9_anne_kirgin' }] },

    g9sohbet_iyi: { set: 'ev', mood: 'safak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Mutfakta Hülya Hanım çay demliyor. Senin bardağını da koymuş.']],
      next: 'i1' },

    g9sohbet_kotu: { set: 'ev', mood: 'safak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Buzdolabının kapağında annenin numarası, kendi el yazısıyla. Bir an bakıyorsun.']],
      next: 'i1' },

    i1: { set: 'hastane', mood: G, on: ['nevzat'], lines: [
      [N, 'Telefonu cebine koyuyorsun. Karar verildi. Şimdi hastane.'],
      [N, 'Burak iki dakikada cevaplıyor: “Tabii. İkide link atarım. Teyzem bilmesin, kızar.” Bir de gülme emojisi. Burak’ı hiç bu kadar insan görmemiştin.', 'izmir_online'],
      [N, 'Annen beş dakika susuyor. Sonra: “Peki.” Sonra: “Baban da peki diyor.” Sonra: “Ama Burak üzülür.” Sonra: “Ben üzülmem. Biraz üzülürüm.”', 'izmir_iptal'],
      [N, 'Bilet cebinde. Otobüs dokuzda kalkacak, koltuk on yedi boş gidecek. Ya da başka biri senin koltuğundan İzmir yolunu izleyecek.', 'izmir_erte'],
      [N, 'Umut sabah sekizde kapıda, taksi bekletiyor. Taksici “Köprü trafiği” diye homurdanıyor. Umut: “Köprüye gerek yok abi, bu yaka.” Taksici utanıyor.'],
      [N, 'Taksi Bağdat Caddesi’nin ağaçlarını geçiyor. Umut kulaklığını sana uzatıyor. İçinde Kaan’ın kaydettiği yirmi üç martı.'],
      [N, 'Kucağında Hülya Hanım’ın helvası, folyolu. Ece’nin ekmeği, Hülya Hanım’ın helvası. İki kadının iki hediyesi bir taksinin arka koltuğunda.'],
      [N, 'Kozyatağı’nda bir hastane, kardiyoloji. Koridor parlak, sessiz. Umut hastanede bile ses dinliyor.'],
      [N, 'Kapıda kırklarında bir kadın. Nevzat Bey’in burnu. Şule. Seni görünce yorgun gülümsüyor: “Sardunya. Gir, bekliyor.”'],
      [N, 'Ece’nin ekmeği koltuğunun altında, ılık. Kokusu hastanenin dezenfektanını bir an bastırıyor. Geçen hemşire gülümsüyor.'],
      [N, 'Tek kişilik oda. Pencereden otopark, bir ağaç, uzakta minare. Nevzat Bey yatakta, göğsünde kablolar, bıyığı dağınık. Gözleri açık, seni görüyor.'],
      ['nevzat', 'Geldin. Sardunyalar... sulandı mı?'],
      ['nevzat', 'Geldin. Gel evladım. Otur. Sardunyalar? Suladın mı? Sabah. Sabah suladın mı?'],
      [N, 'Sabah suladın. Saat yedide, kahvenle, fincanı korkuluğa koyarak. Melahat Hanım gibi. Nevzat Bey gözlerini kapatıyor. Monitör bir an yavaşlıyor.', 'sardunya'],
      [N, 'Sabah sulamayı unuttun ama Kaan sulamış. Nevzat Bey: “Kaan kim?” “Bir gün tanıştırırım” diyorsun.', '!sardunya'],
      [N, 'Nevzat Bey dolabı gösteriyor. Şule bir dosya çıkarıyor. Babasına veriyor, Nevzat Bey sana.'],
      [N, 'Şule babasının yastığını düzeltiyor. “Ben düzeltirim” diyor Nevzat Bey, düzeltemiyor. Bir kız babasına bakıyor, bir baba kızına bakmamaya çalışıyor.'],
      [N, 'Dosyada noter onaylı bir vekâletname. Melahat Hanım’ın ölümünden üç ay sonra. “Nevzat Ersoy, yeğeni Tolga Ersoy’a, dairesinin kiraya verilmesi, kira tahsili ve her türlü işlem için...”'],
      [N, '“Her türlü işlem.” Leyla demişti: bütün dosya bazen tek satırda saklıdır. İşte o satır.'],
      [N, 'Altında mavi tükenmezle bir not. Nevzat Bey’in yazısı. Titrek ama okunaklı.'],
      [N, '“Bu vekâleti geri alıyorum. Tolga, sen benim evimi benden habersiz ilana koydun. Kiracılarımın evine girdin. Benim evim, benim kiracılarım. Noterde iptal ettireceğim. Nevzat Ersoy.” Tarih: dün.'],
      [N, 'Nevzat Bey notu okurken dudakları kıpırdıyor. Sana bakıp bir daha: “Benim kiracılarım.” Sahiplenir gibi değil. Korur gibi.'],
      ['nevzat', 'Dün akşam yazdım. Telefonda bağırdıktan sonra. Sonra göğsüm sıkıştı. Şule beni buraya getirdi. Noter... noter nasıl gelir buraya? Ben bu yataktan kalkamam. Arabulucuya da gidemem. Tolga gider. Benim adıma. Hâlâ benim adıma.'],
      [N, 'Bir adam kendi yatağında, kendi evini geri istiyor. Hem de kâğıtla, kalemle, kendi eliyle.'],
      [N, 'Nevzat Bey sana bakıyor. Bir yol göster der gibi. Noter mi, tekerlekli sandalye mi, yoksa önce sağlık mı?'],
      ['nevzat', 'Bir de... Tolga’ya söyleyin. Anahtarı getirsin. Ben istiyorum. Amcası istiyor.']],
      ipucu: 'Bir noteri hastaneye getirmek mümkündür ve bir vekâleti bugün bitirir. Nevzat Bey’i masaya taşımak riskli ama güçlü. Sağlığını önce koymak ise bir adamı korur, bir dosyayı bekletir.',
      choices: [
        { t: '“Noter hastaneye gelebilir. Leyla ayarlar. Bugün iptal ederiz.”', to: 'i2', set: 'noter_hastane', guven: { nevzat: +1 }, adim: 'e9_dosya.nevzat' },
        { t: '“Pazartesi sizi arabulucuya ben götürürüm. Tekerlekli sandalyeyle bile.”', to: 'i2', set: 'nevzat_gel', guven: { nevzat: +1 }, adim: 'e9_dosya.nevzat' },
        { t: '“Önce sağlığınız. Gerisini biz hallederiz.”', to: 'i2', set: 'saglik', adim: 'e9_dosya.nevzat' }] },

    i2: { set: 'hastane', mood: G, on: ['nevzat'], lines: [
      [N, 'Nevzat Bey’e yolu gösteriyorsun. Şule yanında, başını sallıyor.'],
      [N, 'Leyla’yı arıyorsun: “Hastaneye noter mi? Bilirim bir tane, Moda’da, eski müvekkil, kaktüsün sahibi. Üçte oradayız.” Nevzat Bey gözlerini kapatıp rahatlıyor.', 'noter_hastane'],
      [N, 'Nevzat Bey gülüyor, bıyığı titriyor: “Tekerlekli sandalye. Melahat görse güler. Ama gelirim. Şule, doktora sor. Pazartesi bir saat izin.”', 'nevzat_gel'],
      [N, 'Doktor önce kaşlarını kaldırıyor, sonra başını sallıyor: bir saat, bir hemşireyle. Monitör heyecandan hızlanıyor. Makine bile seviniyor.', 'nevzat_gel'],
      [N, 'Nevzat Bey başını sallıyor: “Haklısın. Melahat de derdi, önce sen. Ben dinlemezdim. Artık dinliyorum. Siz halledin.”', 'saglik'],
      [N, 'Şule pencerenin önünde: “Tolga kuzenim. Beraber büyüdük. Babası erken öldü, babam ona baba oldu. Sonra Tolga büyüdü ve bir şeye dönüştü.”'],
      [N, 'Nevzat Bey bunu söylerken tavana bakıyor. Gümrükte otuz yıl, ama kendi evinde kaçağı görememiş.'],
      ['nevzat', 'Borcu var. Çok. Bir yere para koymuş, bir uygulama, bir dijital para. Batmış. Bana söylemedi. Kozyatağı’na her gelişinde “Amca, vergi” dedi. Ben verdim. Kiranın çoğunu. Yeğenim diye.'],
      [N, 'Bunu göğsünde kablolarla, rapor verir gibi anlatıyor. Gümrükçü raporu: “Kaçak eşya tespit edilmiştir. Sahibi: yeğenim.”'],
      [N, 'Şule başını eğiyor: “Ben bilmiyordum. Babamın kirasını iki yıldır Tolga’nın aldığını. Kendi derdimdeydim. Babam her pazar iyiyim derdi. Herkes der.”'],
      ['nevzat', 'Melahat sağken Tolga her bayram el öperdi. Melahat ona harçlık verirdi. Sonra Melahat gitti. Tolga’nın elleri değişti. El öpen eller, anahtar alan ellere döndü. Ben görmedim. Gözlüğüm yoktu.'],
      [N, 'Şule: “Tolga dün gece geldi. Doktor izin vermedi. Koridorda yarım saat bekledi, gitti. Ne çiçek bıraktı, ne not.”'],
      [N, 'Nevzat Bey duymamış gibi yapıyor. Ama monitör bir an hızlanıyor.'],
      [N, 'Telefonunda Duvar_1, ilan, makosen izi, defter sayfası. Nevzat Bey’in sözü bunların hiçbiri değil. Ama belki hepsinden ağır.'],
      [N, 'Ev Defteri’ni bir kez ona göstermiştin, Melahat Hanım’ın yazısıyla: “Nevzat’a verme, kaybeder.” Nevzat Bey hatırlıyor: “Kaybettim. Anahtarı değil, yeğenimi.”', 'defter_goster'],
      [N, 'Ece’nin ekmeğini komodine koyuyorsun. Nevzat Bey kokluyor: “Gece Fırını. Melahat’in sevdiği fırın. Hâlâ açık mı?” Açık, Ece orada çalışıyor. Nevzat Bey bir şey anlamaya çalışıyor.'],
      [N, 'Helvayı koklayınca gözleri kapanıyor: “Melahat’in tarifi. Kim yaptı?” Bir anne, diyorsun. Doktor görmesin diye hızlıca bir kaşık alıyor.'],
      [N, 'Yorgun gözlerle sana bakıyor. Bir şey vermek istiyor ama ne vereceğini bilmiyor. Şule su uzatıyor. İçmiyor.'],
      [N, 'Bu adama ne vereceksin? Bir söz mü, bir kayıt mı, yoksa bir soru mu?'],
      [N, 'Şule pencereden dönüp sana bakıyor. Babası yorgun. Ama bir şey bekliyor.']],
      ipucu: 'Bir yaşlı adamın sözünü kaydetmek onu arabulucunun masasına getirir. Ona bir helva sözü vermek onu hayata bağlar. Affı sormak ise bir yarayı açar ama belki iyileştirir.',
      choices: [
        { t: '“Bunu kaydedebilir miyim? Sizin sesinizle, arabulucuya.”', to: 'i3', set: 'ifade_kayit' },
        { t: '“Taburcu olunca size irmik helvası yapacağım. Melahat Hanım’ın tarifiyle. Yalnız yapılmaz.”', to: 'i3', set: 'helva_soz', guven: { nevzat: +1 }, toast: 'Nevzat Bey bıyığını düzeltti. Gözleri doldu.' },
        { t: '“Tolga’yı affedecek misiniz?”', to: 'i3', set: 'af_sor' }] },

    i3: { set: 'ev', mood: G, on: ['ece', 'hulya'], lines: [
      [N, 'Ne dediysen, Nevzat Bey bir şey kararlaştırmış gibi başını yastığa bırakıyor.'],
      [N, 'Telefonu kaldırıp kayda basıyorsun. Nevzat Bey kamera varmış gibi gözlüğünü takıyor: “Ben Nevzat Ersoy. Altı numaranın sahibiyim. Kiracılarımdan memnunum. Tolga benim adıma kimseyi çıkaramaz.” Sonra: “Sardunyalar kalacak.”', 'ifade_kayit'],
      [N, 'Nevzat Bey’in gözleri doluyor: “İrmik helvası. Duydun mu Şule? Bana helva yapacaklar.” Şule gülüyor. Uzun zamandır ilk kez.', 'helva_soz'],
      [N, 'Uzun bir susuş. “Affetmek. Melahat affederdi. Ben gümrükçüyüm, kaçağı affetmem. Ama yeğenimi... Önce anahtarı geri versin.”', 'af_sor'],
      [N, 'Öğleden sonra Leyla kırk iki basamağı bizzat çıkıyor. Bir elinde dosya, öbüründe homurdanan turuncu kedi: “Yalnız kalamıyor. Avukat kedisi.”'],
      [N, 'Mutfak masası büroya dönüyor. Hülya Hanım başta, Ece yanında. Kedi doğruca Kaan’ın kucağına.'],
      [N, 'Leyla vekâletnameye ve notun fotoğrafına bakıyor: “Her türlü işlem, tahmin ettiğim gibi.” Notu okuyunca: “Bu adam bir şeyi doğru yapmış. Tarih atmış.”'],
      [N, 'Bir kâğıda “Deliller” yazıyor: Duvar_1, koku, makosen izi, boş kırmızı ip, Saniye Teyze’nin defteri, ilan ve börek tepsisi. Her birine bir tik.'],
      [N, 'Leyla makosen izinin fotoğrafını, topuktaki çentiği yakınlaştırıyor: “Bu ayakkabıyı arabulucuya giyip gelirse işimiz kolaylaşır. Genelde giyerler; insanlar ayakkabılarını değiştirmez.”', 'iz_foto'],
      [N, 'Leyla Duvar_1’i dinliyor: “Tek başına bir şey kanıtlamaz. Ama ilanla, defterle, bir tanıkla bir hikâye anlatır. Arabulucu hikâye dinler.”', 'kayit_iste'],
      [N, 'Leyla yazıyor: “Tanık: Saniye Erkan, emekli terzi, 2 numara.” Altına: “Gözlüğünü takacak.”', 'saniye_tanik'],
      [N, 'Saniye Teyze defteri Tolga’nın yüzüne okumuştu. Leyla gülüyor: “Prova yapmış. Arabulucu masası merdivenden kolaydır.”', 'saniye_oku'],
      [N, 'Leyla on iki ekran görüntüsünü yazdırıp kılıflamış. En üstte dördüncü fotoğraf: börek ve zarf. “Bu bizim saatimiz. Bu tepsi bizim tanığımız.”', 'ilan_kaydet'],
      [N, 'Saniye Teyze kapıyı çalıyor, defter elinde: “Ben de buradayım.” Defterini delillerin yanına koyuyor.'],
      [N, 'Leyla Nevzat Bey’in notunu ve boş kırmızı ipi yan yana koyuyor: “Bir amca, bir yeğen, bir anahtar. Masaya koyunca herkes anlar.”'],
      [N, 'Kalemi bırakıyor: “Bir eksik var. Kırmızı ip boş. Kim aldı? Anahtarı Tolga’nın elinde biri gözüyle görmüş mü?” Ece’ye, sonra Hülya Hanım’a bakıyor.'],
      [N, 'Kaan. Çatı kapısının aralığından gördü: kırmızı ipli anahtar, gümüş yüzük, tık, “Kız uyuyor.” Ama Kaan on yedi yaşında. Bir kayıp ilanının çocuğu.'],
      ['hulya', 'Oğlumu bu işe sokmak istemiyorum. Bir ay sakladınız onu. Şimdi bir masaya oturtup bir adamın karşısında konuşturacaksınız. Ben annesiyim. Ben izin verirsem olur. Vermezsem olmaz.'],
      [N, 'Kaan kediyi okşamayı bırakıp annesine bakıyor. Bir ay önce babası telefonunu almıştı. Şimdi annesi “ben izin verirsem” diyor. Fark büyük. Kaan biliyor.'],
      [N, 'Leyla: “Haklısınız. Zorunlu değil. Veli izniyle yazılı beyan da olur. Ama bir şey söylemesi her şeyi değiştirir.”'],
      [N, 'Kedi dosyaların üstünden Leyla’nın kucağına geçiyor. Leyla sana bakıyor: strateji. Pazartesi masada her şeyi mi, bir uzlaşmayı mı, yoksa önce Tolga’yı mı konuşturacaksınız?'],
      ['hulya', 'Ben de bir şey söyleyeyim mi? Bu adam benim gece telefonumu çaldı. Ben öğretmen olacaktım. Öğretmen kopyayı bağışlamaz.'],
      [N, 'Leyla gülüyor. Kedi bile başını kaldırıyor.'],
      [N, 'Leyla kalemi sana uzatıyor. “Saatleri sen diz” diyor. “Senin evin.”']],
      next: 'g9sira' },

    i3b: { set: 'ev', mood: G, on: ['ece', 'hulya'], lines: [
      [N, 'Masada bir dosya büyüyor. Her sayfası bir sabah, bir ses, bir koku. Bir aylık bir hayat kâğıda dökülüyor.']],
      ipucu: 'Her şeyi masaya koymak güçlüdür ama karşı tarafı köşeye sıkıştırır. Uzlaşma önermek bir kapı açık bırakır. Önce onu konuşturmak ise kendi tuzağına düşürür.',
      choices: [
        { t: '“Her şeyi masaya koyalım. Hepsini. Baştan.”', to: 'i4', set: 'strateji_hepsi' },
        { t: '“Bir uzlaşma önerelim: TÜFE artışı, zarfın iadesi, Tolga’nın vekâletten çekilmesi.”', to: 'i4', set: 'strateji_uzlas', guven: { nevzat: +1 } },
        { t: '“Önce Tolga konuşsun. Kendi hikâyesini anlatsın. Sonra biz.”', to: 'i4', set: 'strateji_tuzak' }] },

    // Mini oyun (sıra): Leyla’nın dosyası için salı sabahının saatleri. Bölümün uzun konuşması.
    g9sira: { set: 'ev', mood: G, on: ['ece', 'hulya', 'kaan'], lines: [
      [N, 'Leyla boş bir sayfanın başına “Salı” yazıyor. Kedi sayfanın üstüne yatmak istiyor. Kaan kediyi kaldırıyor.'],
      ['ece', 'Siz on birde çıktınız. Sen ve annen. Ben odamdaydım. Fırından dönmüştüm, uyuyordum.'],
      ['hulya', 'Gündüz uyuyorsun. Ben seni gündüz uyutamazdım.'],
      ['ece', 'Gece fırındaydım anne. Gündüz uyumak zorundaydım. Börek tezgâhtaydı, sonra gördüm.'],
      ['kaan', 'Ben de gördüm tepsiyi. Fotoğrafta. Herkes gördü o tepsiyi.'],
      [N, 'Hülya Hanım oğluna bakıyor, sonra kızına. İkisi de aynı tepsiyi görmüş, farklı yerlerden.'],
      ['hulya', 'Saniye Hanım’ın defteri de saat yazıyor. İki saat. Öğretmen gibi yazmış, tarihli.'],
      ['ece', 'Ve akşam zarf yoktu. O kadar.'],
      [N, 'Leyla kalemle masaya iki kere vuruyor. “Sırayla” diyor. “Önce kim çıktı, sonra defter ne dedi, fotoğraf ne zaman, akşam ne yok.”']],
      ipucu: 'Sen ve annen on birde çıktınız. Defterde iki saat var. Fotoğraf sizden sonra çekildi, defterin ikinci saatinden önce. Akşam en son.',
      oyun: { tur: 'sira', soru: 'Salı sabahının saatlerini Leyla’nın dosyasına diz.', hata: 2,
        kartlar: ['On bir: sen ve annen çıkarsınız, börek tezgâhta', 'On biri beş: Saniye Teyze’nin defterindeki ilk saat', 'İlan fotoğrafı: tezgâhta börek, köşede zarf', 'On biri otuz sekiz: defterdeki ikinci saat', 'Akşam: zarf yok'],
        sonucMetni: { dogru: 'Beş satır. Leyla sayfayı dosyanın en önüne koyuyor. “Bu bizim saatimiz” diyor.', yanlis: 'Fotoğraf sizden önceye düştü. Öyle olsa sen de fotoğrafta olurdun. Leyla kalemi geri alıyor.' } },
      choices: [
        { t: 'Saatler dosyada.', to: 'i3b', sonuc: 'dogru', set: 'g9_zaman_tam', adim: 'e9_dosya.zaman' },
        { t: 'Saatler karıştı.', to: 'i3b', set: 'g9_zaman_yok' }] },

    i4: { set: 'ev', mood: G, on: ['ece', 'hulya', 'kaan'], lines: [
      [N, 'Leyla stratejiyi yazıyor. Sonra kâğıdı ikiye katlayıp cebine koyuyor.'],
      [N, 'Senin dizdiğin saatler dosyanın ilk sayfasında. Leyla üstüne bir ataş takıyor. “Arabulucu ilk bunu okur” diyor.', 'g9_zaman_tam'],
      [N, 'Saatler kâğıtta birbirine girmiş. Leyla sessizce kendi defterine yeniden yazıyor. Ataşı kendi sayfasına takıyor.', 'g9_zaman_yok'],
      [N, 'Leyla gülümsüyor: “Kartları açık oynamak. Bazen en iyi blöf hiç blöf yapmamaktır. Tolga sizi çocuk sanıyor; bir dosya görünce büyüdüğünüzü anlar.”', 'strateji_hepsi'],
      [N, 'Leyla yazıyor: “Arabulucular uzlaşma sever. Teklifi ilk yapan masayı yönetir. Ama Tolga’nın önce elinde hiçbir şey kalmadığını görmesi lazım.”', 'strateji_uzlas'],
      [N, 'Leyla gözlüğünü kafasına kaldırıyor: “Klasik. Bırak anlatsın. Yalan söyleyen biri konuştukça kendi ayakkabısının izini bırakır. Sonra biz iz fotoğrafını masaya koyarız.”', 'strateji_tuzak'],
      [N, 'Leyla gidiyor, kedi gitmek istemiyor. Kapıda Hülya Hanım’la el sıkışıyor: “Pazartesi siz de gelin. Kefil olarak. Anne olarak.”'],
      [N, 'Kapı kapanınca evde bir sessizlik. Herkes aynı şeyi düşünüyor ama kimse söylemiyor: Kaan.'],
      [N, 'Akşamüstü Kaan balkonda, sardunyaların yanında, kucağında Umut’un ona verdiği eski kayıt cihazıyla oturuyor. Martıları değil, rüzgârda sardunya yapraklarının hışırtısını kaydediyor.'],
      [N, 'Hülya Hanım balkon kapısından oğluna bakıyor: “Sen sor. Ben sorarsam evet der. Sen sorarsan doğrusunu söyler.”'],
      [N, 'Balkona çıkıp yanına oturuyorsun. Kaan kayıt cihazını kapatmıyor, kırmızı ışık yanmaya devam ediyor. Sardunyaların kokusu, aşağıda bakkal, karşıda ütücü teyzenin penceresi.'],
      [N, 'Kaan’ın cihazı sardunyaların hışırtısını kaydediyor: “Melahat teyze bunları duymuş mudur? Otuz bir yıl, her sabah.”'],
      [N, 'Kaan’a merdivende, kanıttan önce inandığını söylemiştin ve Kaan bunu unutmadı. Sana bakarken hatırladığını görüyorsun. Bir borç gibi değil, bir hediye gibi.', 'kaan_inan'],
      [N, 'Soruyorsun: pazartesi, masa, Tolga, kırmızı ip, yüzük. Kaan kayıt ışığına bakıyor. Bir süre susuyor.'],
      ['kaan', 'Bir ay saklandım. Çatıda. Kimse beni görmesin diye. Şimdi beni görsünler mi istiyorsunuz? O adamın karşısında? O adam beni kapının eşiğinde fotoğrafladı. Yüzümü bir ilan gibi gönderdi.'],
      ['kaan', 'Ama ben onu gördüm. O beni görmeden önce. Çatı kapısının aralığından. Yüzüğü kapıya çarptı. Tık. Ben bunu söylemezsem kim söyler? Saniye teyze görmedi. Umut abi duydu. Ben gördüm.'],
      [N, 'Kaan’ın sesi kırılıyor, sonra devam ediyor: “O gün nefesimi tuttum. Ablam içeride uyuyordu, ben yukarıdaydım, hiçbir şey yapamadım. Bunu kimse bilmiyor.”'],
      [N, 'Kaan cihazı kapatıyor. Annesine bakıyor. Hülya Hanım bir şey demiyor, başını bir kez sallıyor. Öğretmenin “devam et”i.'],
      [N, 'Leyla üç yol saymıştı: Kaan masaya gelip konuşur. Ya da annesinin imzasıyla yazılı beyan verir. Ya da hiçbir şey yapmaz, çocuk olarak kalır.'],
      [N, 'Kaan sana bakıyor. Cevabı senin sorunda saklı gibi.'],
      ['kaan', 'Sor. Ben hazırım. Galiba.']],
      ipucu: 'Bir çocuğun tanıklığı bir masada her şeyi değiştirebilir. Bir kâğıt onu masadan uzak tutar ama sesini taşır. Onu dışarıda tutmak ise onu korur, dosyayı zayıflatır.',
      choices: [
        { t: '“Kaan, kendi el yazınla yaz. Ne gördüysen. Annen imzalasın.”', to: 'i5', set: 'kaan_tanik', delil: 'tanik', guven: { kaan: +1 }, adim: 'e9_dosya.kaan' },
        { t: '“Kayıt cihazını aç. Ne gördüysen anlat. Senin sesin.”', to: 'i5', set: 'kaan_ses', delil: 'tanik', guven: { kaan: +1 }, toast: 'Kırmızı ışık yeniden yandı.', adim: 'e9_dosya.kaan' },
        { t: '“Hayır. Sen bu işin dışında kal. Biz hallederiz.”', to: 'i5', set: 'kaan_disari', guven: { kaan: -1 }, adim: 'e9_dosya.kaan' }] },

    i5: { set: 'kafe', mood: G, on: ['ege'], lines: [
      [N, 'Kaan’ın kararı verildi. Hülya Hanım balkondan çekilirken oğluna bir kez daha bakıyor.'],
      [N, 'Kaan bir kâğıda yuvarlak, eğri harflerle uzun uzun yazıyor. Siliyor, yazıyor. Annesine uzatıyor. Hülya Hanım kırmızı kalemle bir virgülü düzeltip imzalıyor.', 'kaan_tanik'],
      [N, 'Kırmızı ışık yanıyor. Kaan titremeden anlatıyor: tarih, saat, kapı aralığı, kırmızı ip, yüzük, tık, “Kız uyuyor.” Sonra: “Bu adam ablamın kapı koluna dokundu. Ben gördüm.”', 'kaan_ses'],
      [N, 'Kaan başını sallıyor ama konuşmuyor. Sardunyaları kaydetmeye devam ediyor. Hülya Hanım çekiliyor. Anlamış ama rahatlamamış.', 'kaan_disari'],
      [N, 'Akşam Moda’ya yürüyorsun. Gözleri kapalı kadın, balina, “Burada da biri yaşıyor.” Bir ay önce bu cümleye gülümsemiştin. Şimdi senin adresin gibi.'],
      [N, 'Kese kâğıdı kolunun altında, sıcacık. Bu mahallede insanlar seni artık ekmekle uğurluyor.'],
      [N, 'Cemal Abi kepengi kaldırıp sana bir somun uzatıyor: “Pazartesi büyük gün.” Nereden biliyor? Kadıköy’de herkes her şeyi bilir. “Ekmek reddedilmez.”'],
      [N, 'Fincan’a erken varıyorsun. Kapıda “Kapalı” yazıyor, kilitli değil.']],
      next: 'g9ara' },

    i5b: { set: 'kafe', mood: G, on: ['ege'], lines: [
      [N, 'Ege’nin çöpteki on iki denemesi aklında. On üçüncüsü az sonra senin önüne gelecek, biliyorsun.', 'g9_kalp_gordu'],
      [N, 'Ege arka odadan çıkıyor, elleri sütlü. Neden sütlü olduğunu sormuyorsun. Sormadığın için biraz rahatlıyor.', 'g9_kalp_yok'],
      [N, 'Akşam altı, Fincan. Ege tezgâhta, laptop açık. Jüri pazartesi saat ikide, arabuluculuktan dört saat sonra. Ege bunu bir haftadır her fırsatta söylüyor.'],
      [N, 'Ege projeyi neredeyse bitirmiş: Lale Apartmanı, her daire ayrı renk. Altı numara turuncu. “Senin renk.”', 'proje_ev'],
      [N, 'Ege projeyi tek başına yaptı. Ama son sayfada dün gecenin çizimi var: pencere, battaniye, bir insan. “Asıl harita.”', 'ege_ret'],
      [N, 'Kafe boş. Sevim Abla kapıya “Kapalı” yazmış ama kilitlememiş. Ege elini makineye koyuyor: “Dede de jüriye gelsin isterdim. Projenin ilk sesi onun.”'],
      [N, 'Ege iki fincan koyup süt köpürtüyor. Uzun süre, çok dikkatli. Sevim Abla başını uzatıp bakıyor, sessizce geri giriyor. Tarihi bir an yaşanıyor.'],
      [N, 'Fincanda bir kalp. Gerçekten. Patates değil. Ege: “İlk kalbim. Dört yıl sürdü.”'],
      [N, 'Sesi yumuşuyor: “Sevim Abla bir hafta gece kalıp çalıştırdı beni. Her gün yüz fincan. Doksan dokuzu patates. Yüzüncüsü bu.”'],
      ['ege', 'Babamı aradım bu sabah. Dedim ki gelmiyorum. Dükkânın köşesine masa koymayın. Kızdı. Sonra sustu. Sonra “Ne var orada?” dedi. Ben de söyledim. “Bir proje” dedim. Yalan söyledim. Proje değil.'],
      ['ege', 'Sen varsın orada. İlk günden beri. Sen kahve yaparken ben latteye patates çiziyordum. Sen düzenliydin, ben dağınıktım. Bir ortak lazımdı bana. Sonra ortaktan fazlası lazım oldu. Bunu söylemem lazımdı. Arabulucudan önce. Bir masaya oturmadan önce.'],
      [N, 'Bunu söylerken sana değil, kalbe bakıyor. Sonra başını kaldırıyor. O büyüyen gözler, sende.'],
      [N, 'Ege’nin elleri tezgâhta, bir parmak ötede. Kahve ve kurşun kalem kokuyor. Köpükteki kalp yavaşça dağılıyor.'],
      ['ege', 'Bir şey diyecektim. Ama önce sen bir şey de. Yoksa ben hiç diyemem.'],
      [N, 'Ege bekliyor. Kalp dağılıyor. Zaman daralıyor.'],
      [N, 'Kafede sadece ikiniz ve dede makine kalıyorsunuz. Sevim Abla mutfakta çok yavaş bulaşık yıkıyor. Duymak için.']],
      ipucu: 'Bir itirafa cevap vermek bir kapıyı açar ya da kapatır. Beklemesini istemek dürüsttür ama bir kalbi askıda bırakır.',
      choices: [
        { t: 'Elini onun elinin üstüne koy. “Ben de.”', to: 'i6', set: 'ege_ask', guven: { ege: +2 }, toast: 'Ege kalbin dağılmasına izin verdi.' },
        { t: '“Pazartesiden sonra konuşalım mı? Kafam şimdi çok dolu.”', to: 'i6', set: 'ege_bekle' },
        { t: '“Ege, sen benim en iyi ortağımsın. Bunu bozmak istemiyorum.”', to: 'i6', set: 'ege_dost', guven: { ege: -1 } }] },

    // Mini oyun (ara): Fincan’da Ege’nin latte kalbi denemeleri.
    g9ara: { set: 'kafe', lines: [
      [N, 'Ege arka odada, telefonda jüriyle konuşuyor. Kafe boş. Dede makine buhar üflüyor, kimse bir şey istemeden.'],
      [N, 'Tezgâhın etrafında bir şeyler var. Ege bir şey deniyor. Bütün gün denemiş belli.']],
      ipucu: 'Ege başarısız denemeleri saklar ama atamaz. Notlarını kavanozlara koyar. Menüye de bir şey yazmış olabilir.',
      oyun: { tur: 'ara', soru: 'Ege’nin bütün gün ne denediğini bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Tezgâhın altında on iki kâğıt bardak. Her birinde süt köpüğünden bir şekil. Biri bulut, biri armut, biri neredeyse kalp.' },
          { yer: 'raf', ad: 'Kavanoz rafı', t: 'Kahve çekirdeği kavanozunun arkasında bir not: “Süt altmış beş derece. Bilek. Cesaret.” Cesaretin altı iki kez çizili.' },
          { yer: 'menu', ad: 'Menü tahtası', bos: true, t: 'Menü tahtasında “Bugünün kalbi:” yazıyor. Yanı boş. Silinmiş, yine yazılmış, yine silinmiş.' },
          { yer: 'tabure', ad: 'Bar taburesi', bos: true, t: 'Taburede Sevim Abla’nın gözlüğü. Sevim Abla mutfakta, çok yavaş bulaşık yıkıyor.' },
          { yer: 'tabela', ad: 'Neon tabela', bos: true, t: 'Neon tabelanın “i” harfi yanmıyor. “F ncan.” Ege jüriye bunu da sunacakmış, “mekânın yarası” diye.' }],
        sonucMetni: { tamam: 'On iki bardak, bir not. Ege bütün gün bir kalp için uğraşmış.', eksik: 'Ege arka odadan çıkıyor. Bir şey bulamadın. Ya da bulmanı istemediği şeyi bulamadın.' } },
      choices: [
        { t: 'Ege’nin denemelerini buldun.', to: 'g9ara_iyi', sonuc: 'tamam', set: 'g9_kalp_gordu', adim: 'e9_yan.kalp' },
        { t: 'Bir şey bulamadın.', to: 'g9ara_kotu', set: 'g9_kalp_yok' }] },

    g9ara_iyi: { set: 'kafe', lines: [
      [N, 'Bardakları tezgâhın altına geri itiyorsun. Notu kavanozun arkasına. Hiçbir şey görmemiş gibi oturuyorsun.']],
      next: 'i5b' },

    g9ara_kotu: { set: 'kafe', lines: [
      [N, 'Bir tabureye oturuyorsun. Dede makine bir kez öksürüyor. Sanki bir şey söylemek istiyor, söylemiyor.']],
      next: 'i5b' },

    i6: { set: 'apartman', mood: 'gece', on: ['umut'], lines: [
      [N, 'Elini onun elinin üstüne koyuyorsun. Ege avucunu çeviriyor, parmaklarınız birbirine geçiyor. Mutfakta Sevim Abla bir tava düşürüyor. Gülüyorsunuz. Ege bırakmıyor.', 'ege_ask'],
      [N, 'Ege başını sallıyor: “Pazartesi. Tamam. O zamana kadar ikinci kalp için çalışırım.” Gülüyor ama fincanı kaldırırken eli titriyor.', 'ege_bekle'],
      [N, 'Ege bir an susuyor, sonra gerçekten gülümsüyor: “Ortak. En iyi ortak. Bunu da çizerim.” Kalbi karıştırıyor. Ama seni kapıya kadar geçiriyor.', 'ege_dost'],
      [N, 'İlk gün yürüdüğün yoldan Yeldeğirmeni’ne iniyorsun. Lambalar aynı: biri yanıyor, biri yanmıyor, biri karar veremiyor. Değişen sensin.'],
      [N, 'Moda’dan aşağı inerken aklında Ege’nin kalbi. Gerçek bir kalp. Dört yıl sürmüş. Peki ya sen, ne kadar sürer?'],
      [N, 'Gece dokuz, sahanlık. Saksıda iki yapraklı minicik bir yeşillik: annenin fesleğeni.'],
      [N, 'Dondurma çubuklarının yanına biri üçüncüsünü eklemiş, annenin yazısıyla: “Sulayın.”'],
      [N, 'Umut saksının başında çömelmiş, bardaktan damla damla su veriyor: “Bak. Kimse koparmadı. Deney başarılı.”'],
      [N, 'Aşağıdan Saniye Teyze’nin makinesi. Paşa fesleğeni kokluyor. Umut parmak sallıyor. Kedi geri çekilmiyor.'],
      [N, 'Umut sana dönüyor. Yüzü ciddi. Ses teknisyeni yüzü.'],
      [N, 'Yanında bir ayakkabı kutusu. İçinde Duvar_1’den Duvar_7’ye etiketli bellekler. Kutuyu sana uzatıyor.'],
      ['umut', 'Duvar_1’den sonra kaydı açık bıraktım. Her salı, her perşembe. Sabah on, öğlen on iki. Yedi kayıt. Hepsinde aynı ayak sesi. Tık tık. Aynı sakız. Bir kere aynı cümle: “Kız uyuyor.” Bir kere de bir zarfın yırtılma sesi. Salı. On biri yirmi.'],
      [N, 'Umut bir bellek uzatıyor: “Duvar_5. Dinle.” Bir podcast konuğu ve arkada, duvarın öbür yanında bir zarfın yırtılma sesi. Kâğıt, ıslık, kapı.'],
      [N, 'Salı, kira zarfı. Umut bir haftadır biliyormuş. Neden söylemedi? “Montajını yapıyordum. Bir arabulucunun duyabileceği kadar temiz olsun istedim.”'],
      [N, 'Kutunun dibinde “En iyi baba” kupası. Umut çeviriyor: “Babam radyoda ses teknisyeniydi. Her sesin bir izi var derdi. Sonra gitti, kupası kaldı.”'],
      [N, 'Çatıda “Bunu bir kere dinleyeceğim” demişti. Şimdi ilk kez bir şey söylemek istiyor ve kaydetmek istemiyor.', 'cati_umut'],
      ['umut', 'Ben bütün gün insanların sesindeki boşlukları silerim. Ama seninle tanıştığımdan beri bir boşluk var, silemiyorum. Duvarın öbür tarafında. Sen yokken. Bunu söylemek için arabulucuyu bekleyemezdim. Bir masaya oturmadan önce. Senin tarafında olduğumu bil.'],
      [N, 'Kupayı uzatıyor, sonra gülerek çekiyor: “Pardon. Babamın kupasını ikram ediyorum.” İlk sabahki gibi. Ama bu sefer kupa ikinizin arasında kalıyor.'],
      [N, 'Sesi alçak. Mikrofona değil, bir kulağa konuşur gibi. Kulaklık cepte. İki kulağı da boş.'],
      [N, 'Fesleğen titriyor. Sahanlık sessiz. Umut bir cevap bekliyor ama hiç zorlamıyor.'],
      [N, 'Ne diyeceksin? Duvar ince. Bu sefer cevabın da duvardan geçecek, biliyorsun.']],
      ipucu: 'Bir sahanlıkta söylenen bir cümle, bir duvarın iki tarafını birleştirebilir. Beklemek dürüsttür. Dostluk ise bazen en uzun dilektir.',
      choices: [
        { t: 'Duvara değil, ona dokun. Elini yanağına koy.', to: 'i7', set: 'umut_ask', guven: { umut: +2 }, toast: 'Merdiven ışığı söndü. Kimse yakmadı.' },
        { t: '“Pazartesiden sonra. Sana bir şey söyleyeceğim. Söz.”', to: 'i7', set: 'umut_bekle' },
        { t: '“Sen benim duvar komşumsun. En iyisi. Bunu kaybetmek istemem.”', to: 'i7', set: 'umut_dost', guven: { umut: -1 } }] },

    i7: { set: 'ev', mood: 'gece', on: ['ece', 'hulya'], lines: [
      [N, 'Sahanlıkta Umut’un sorusu, cevabını aldı. Ya da almadı. Ama orada.'],
      [N, 'Elini yanağına koyuyorsun. Umut gözlerini kapatıyor. Merdiven ışığı sönüyor. Duvar dilinde bunun için kelime yok. Gerek de yok.', 'umut_ask'],
      [N, 'Umut başını sallıyor: “Söz. Bu evde kaçıncı söz bu?” Sayıyorsunuz. Gülüyor, kutuyu verip içeri giriyor. Duvardan tek tık.', 'umut_bekle'],
      [N, 'Umut biraz yavaş gülümsüyor: “Duvar komşusu. En iyisi.” Kutuyu uzatıyor: “Kayıtlar. Komşuluk hediyesi.” Duvardan iki tık. Tamam.', 'umut_dost'],
      [N, 'Kendi kapını açıyorsun, kutu elinde, Duvar_1’den Duvar_7’ye. Bir buçuk ay önce kutuların açıldığı, bir yabancının girip çıktığı koridor. Şimdi senin koridorun.'],
      [N, 'Gece on bir. Ece’nin önünde iki kâğıt. Biri dekanlıktan, Selim getirmiş: “Kayıt yenileme formu.” Öbürü Cemal Abi’den: “Sabah vardiyası şefliği. Maaş artışı.”'],
      [N, 'Masada Hülya Hanım’ın mavi defteri de var. Kapalı. Göstermemiş ama bırakmış.'],
      [N, 'Ece iki kâğıda bakıyor. Hülya Hanım kızına bakıyor. Bir şey dememek için bardağı sıkıyor.'],
      ['ece', 'Selim dedi ki bir dönem kaldı. Bir dönem ve staj. Bir yıl. Sonra doktor olurum. Gerçekten. Annemin dediği gibi değil, kendi istediğim gibi. Belki acil. Belki aile hekimi. Ameliyathane değil.'],
      ['ece', 'Cemal Abi de dedi ki fırın benim olabilir bir gün. Kendisinin çocuğu yok. Perşembeleri Arka Oda. Gündüz uyurum, gece yoğururum. Ellerim titremez. Ben burada iyiyim. Burada iyi olduğumu ilk kez söylüyorum.'],
      [N, 'Hülya Hanım hâlâ susuyor. O kapıyı göstermeyeceğine söz vermişti. Tutuyor. Zor tutuyor.'],
      [N, 'Kaan cebinden gitaristin numarasını çıkarıyor: “Kahon. Perşembe.” Ablasının kâğıtlarının yanına koyuyor. Üçüncü seçenek, ritimli.'],
      [N, 'Ece sana bakıyor. Bir buçuk ay önce sana kural listesi yazmıştı. Şimdi önünde bir karar listesi var.'],
      [N, 'Sokak lambasının ışığı Ece’nin yüzünü bir aydınlatıyor, bir karartıyor. Hülya Hanım: “Bunu belediyeye söylemediniz mi?” Bir buçuk aydır kimse söylememiş.'],
      ['ece', 'Sen ne dersin? Sana soruyorum çünkü sen beni hiç doktor olarak tanımadın. Ne fırıncı olarak. Sen beni ev arkadaşı olarak tanıdın. Bir menemen, bir çay, bir çatı. Sen ne görüyorsun?'],
      [N, 'Ece, Hülya Hanım ve Kaan. Üçü de sana bakıyor. Ne diyeceksin?'],
      ['ece', 'Doğruyu söyle. Ben yalandan yoruldum.']],
      ipucu: 'Bir arkadaşa bir yol göstermek ona destek olmaktır, ama yükünü de taşımaktır. Kararı ona geri vermek ise belki en zor destektir.',
      choices: [
        { t: '“Fakülteye dön. Bir dönem. Bu sefer kendin için.”', to: 'i8', set: 'ece_fakulte', guven: { ece: +1 }, adim: 'e9_yan.ece' },
        { t: '“Fırında kal. Şarkını söyle. Ellerin titremiyor orada.”', to: 'i8', set: 'ece_firin', guven: { ece: +1 }, adim: 'e9_yan.ece' },
        { t: '“Ben ne görürsem göreyim, sen ne görüyorsun? O önemli.”', to: 'i8', set: 'ece_karar', guven: { ece: +1 }, adim: 'e9_yan.ece' }] },

    i8: { set: 'apartman', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Ece’nin seçimi buzdolabında ya da masada, ya da kalbinde. Hülya Hanım bir şey demiyor. Ama yüzü her şeyi diyor.'],
      [N, 'Ece zarfı açıp formu çıkarıyor, kalemi alıp durmadan adını yazıyor. Hülya Hanım elini ağzına götürüyor. Ağlamıyor.', 'ece_fakulte'],
      [N, 'Ece Cemal Abi’nin kâğıdını hırkasının cebine koyuyor, dekanlık zarfını açmadan kenara itiyor. Hülya Hanım: “Sabah vardiyası. Gündüz uyanık olacaksın. Seni görebileceğim.”', 'ece_firin'],
      [N, 'Ece iki kâğıdı da buzdolabına, yan yana yapıştırıyor: “İkisini de görüyorum. Bir süre ikisini de göreceğim.”', 'ece_karar'],
      [N, 'Hülya Hanım çaydanlığa su koyuyor. Bu evde her karardan sonra çay demleniyor. İlk sabah sen başlatmıştın. Ece hatırlıyor.'],
      [N, 'Gece yarısı kapı üç kez tıklanıyor. Umut değil, o duvara vurur. Kapı deliği: Tolga. Kot, mont. Ayakta yine makosen.'],
      [N, 'Kaan doğruluyor. Ayakkabı sesini tanıdı. Hülya Hanım kalkmak istiyor, Ece kolundan tutuyor: “Bırak. Bu sefer ev arkadaşım açsın.”'],
      [N, 'Elini kilide koyuyorsun. İlk gün bir kez çevirmiştin. Sonra iki kez öğrendin. Şimdi bir de zincir var.'],
      [N, 'Zincirli açıyorsun. Tolga gülümsüyor ama bu sefer yorgun. Elinde dosya yok, ağzında sakız bile yok.'],
      [N, 'Sonra fark ediyorsun: parmaklarının arasında kırmızı bir ipe bağlı eski bir anahtar. Bilerek mi gösteriyor, bilmeden mi?'],
      ['tolga', 'Merhaba. Geç oldu, biliyorum. Amcam hastanede. Biliyorsunuz. Konuşmak istedim. Arabulucudan önce. İkimiz. Avukatsız, terzisiz, annesiz. Bir teklif.'],
      ['tolga', 'Bak, sana bir teklifim var. Sadece sana. Kimse duymasın.'],
      ['tolga', 'Ocak, şubat, mart bedava. Kira yok. Nisan’dan sonra yirmi iki bin. Yasal. TÜFE. Yazılı. Bir şartla: pazartesi masaya gelmeyin. Başvuruyu geri çekeyim, siz de bir şey getirmeyin. Ve...'],
      [N, 'Telefonunda bir tablo: gecelik kiralar, doluluk. “Yazın Moda’da gecelik dört bin. Bu binada iki daire daha alacağım. Sen yönetirsin. Gelirin yüzde on beşi senin.”'],
      [N, 'Gözaltları mor. Amcası hastanede, borçları var, ilanı silinmiş, önünde bir masa. Bir an Tolga’yı insan olarak görüyorsun. Sadece bir an.'],
      ['tolga', 'Düşün. Kafede kahve mi yaparsın, burada para mı kazanırsın?'],
      [N, 'Yüzde on beş. Kafe maaşının üç katı. Bedava kira ve bir iş. Gözleri yorgun ama hesapları hiç yorgun değil.'],
      [N, 'Kırmızı ipli anahtar hâlâ parmaklarında. Tespih gibi. Koz gibi.'],
      ['tolga', 'Ece Hanım ve kardeşi gider. Annesi götürür zaten. Sen kalırsın. Bu ev senin olur, yani benim, yani senin. Sardunyaları da kaldırmayız. Söz. Amcam üzülmesin. Ne dersin?'],
      [N, 'Telefon cebinde. Kayıt tuşu bir dokunuş uzakta. Arkanda mutfaktan alçak sesler. Karşında bir telefon ekranına sığdırılmış bir hayat.'],
      [N, 'Teklif havada. Kapı zincirli. Karar bir saniyelik.'],
      [N, 'Tolga bekliyor. Zincir ikinizin arasında. Bir karış. Umut’la aranızdaki bir karış gibi değil bu. Bu soğuk bir karış.']],
      sure: 10,
      ipucu: 'Bir kapıyı kapatmak net bir cevaptır. Düşüneceğini söylemek bir kapıyı aralık bırakır; bazen yanlış kişiye. Kaydetmek ise sessizce bir delil daha toplamaktır.',
      choices: [
        { t: 'Kapıyı kapat. Bir şey söyleme.', to: 'i9', set: 'teklif_ret', varsayilan: true },
        { t: '“Düşüneceğim.”', to: 'i9', set: 'teklif_dusun', toast: 'Tolga zincirin arasından bir kartvizit uzattı.' },
        { t: 'Cebindeki telefonda kaydı aç. “Bir daha anlatır mısın? Yüzde kaç demiştin?”', to: 'i9', set: 'teklif_kayit' }] },

    i9: { set: 'ev', mood: 'gece', son: true, on: ['ece', 'hulya', 'kaan'], lines: [
      [N, 'Bir saniye daha kapının önünde duruyorsun. Elin kilitte.'],
      [N, 'Ne yaptıysan, kapı kapalı. Zincir takılı. Kalbin kapının öbür tarafında hâlâ küt küt.'],
      [N, 'Kapıyı kapatıyorsun. Öbür tarafta Tolga’nın durduğunu sessizlikten anlıyorsun. Sonra tık tık. Otuz dokuzuncu basamak gıcırdıyor. Tolga bilmiyor.', 'teklif_ret'],
      [N, '“Düşüneceğim.” Tolga zincirin arasından kartvizit uzatıyor: “Pazartesi sabah dokuza kadar.” Kapıyı kapatıyorsun. Kartvizit avucunda sıcak.', 'teklif_dusun'],
      [N, 'Kayıt kırmızı yanarken Tolga her şeyi bir daha anlatıyor, gururla: yüzde on beş, iki daire, bedava üç ay, “Ece Hanım gider.” Kayıt her kelimeyi alıyor.', 'teklif_kayit'],
      [N, 'Kapı kapanırken kırmızı ipli anahtar hâlâ Tolga’nın elindeydi. Amcası getir demişti. Getirmedi. Bu gece senin kapında bile elinde tuttu ve getirmedi.'],
      [N, 'Mutfağa dönüyorsun. Hülya Hanım: “Kimdi?” Tolga. Başını sallıyor, başka soru yok.'],
      [N, 'Kaan uyuyor gibi yapıyor ama gözleri açık. Sonra kapatıyor, gerçekten uyuyor. Bir aydır ilk kez, ablasının evinde.'],
      [N, 'Buzdolabı kapağı: kurallar, yıldız, ilaç saatleri, gülen kavanoz, annelerin numaraları, “sola”, “Saksılar burada kalacak” ve Ece’nin kâğıtları.'],
      [N, 'Masada Umut’un kayıt kutusu, Leyla’nın dosyası, defter sayfasının fotoğrafı, boş kırmızı ip ve bir börek tepsisi.'],
      [N, 'Bir de Nevzat Bey’in mavi tükenmezle yazdığı cümle: “Benim evim, benim kiracılarım.”'],
      [N, 'Kaan’ın el yazısıyla bir sayfa, annesinin kırmızı kalemiyle düzeltilmiş bir virgül. Masaya gidecek en tuhaf belge. Ama en dürüstü.', 'kaan_tanik'],
      [N, 'Kaan’ın sesi bir kayıt cihazında, kırmızı ışığı sönmüş. İçinde bir çocuğun gördüğü her şey var, tarihli, saatli ve titremeden.', 'kaan_ses'],
      [N, 'Bir teklif daha. İzmir’den. Bir masa, bir banka, bir kravat. Pazartesi aynı gün. Valla bu hayat insanı rahat bırakmıyor.'],
      [N, 'Burak’ın mülakatı ikide bir ekranda yapıldı. Akşam mesaj: “Teklif var. Pazartesiye kadar cevap. Teyzem çok sevindi. Sen?”', 'izmir_online'],
      [N, 'Gece birde Ece bonesini alıp işe gidiyor: “Pazartesi saat on. Ben de geleceğim. Fırından doğruca. Unlu.”'],
      [N, 'Hülya Hanım hiç eğri durmayan boneyi yine de düzeltiyor: “Unlu gel. Gurur duyarım.”'],
      [N, 'Merdivende Ece’nin hızlı adımları. Otuz dokuzuncuya basmadan.'],
      [N, 'Kapı iki kez kilitleniyor. Duvardan tek tık. Ege’den çizim: bir masa, etrafında bir sürü insan, ortasında bir kalp. “Pazartesi. Ben de oradayım.”'],
      [N, 'Ekranda davet yazısı: 12 Aralık pazartesi, saat 10.00, Arabuluculuk Bürosu, oda 4. Taraflar: Nevzat Ersoy, vekili Tolga Ersoy. İki kiracı ve bir kefil.'],
      [N, 'Kartvizit, kayıt ya da kapalı bir kapı. Tolga’nın teklifinden ne kaldıysa masada. Koz mu, tuzak mı? Pazartesi belli olacak.'],
      [N, 'Salondan Kaan’ın düzenli nefesi, mutfaktan Hülya Hanım’ın çay bardağının şıngırtısı geliyor. Ev, ertesi günü beklemenin sessiz sesini çıkarıyor.'],
      [N, 'Annenden mesaj: “Pazartesi büyük gün. Saniye Hanım söyledi. Aklım sende. Babanın da.” Bir fotoğraf: senin odan. Mavi ve boş.'],
      [N, 'Işığı kapatıyorsun. Buzdolabının uğultusu, kombinin tıkırtısı, bir çocuğun nefesi. Pazartesiye iki gün var. Lale Apartmanı’nın altı numarası nefesini tutmuş bekliyor.'],
      [N, 'Telefonunda iki teklif, masada bir dosya, kapının arkasında bir anahtar. Ve hepsi pazartesi aynı masaya oturacak.'],
      [N, 'Telefonda annenin akşam mesajı: “Koltuk on yedi boş gitti. Yanındaki teyzeye senin fotoğrafını gösterdim.”', 'g9_anne_yakin'],
      [N, 'Annen sabahtan beri yazmadı. Son mesajı: “Peki.” Annenin peki’si bir mektup kadar uzun.', 'g9_anne_kirgin'],
      [N, 'Leyla’dan gece bir fotoğraf: dosyanın sırtında yeni bir etiket. “Altı numara.” Altında: “Pazartesi dokuz buçukta kapıda.”', 'e9_dosya'],
      [N, 'Bu hafta sonu kimse rahat uyumayacak. Ama herkes aynı çatının altında. Bir aydır ilk kez.']],
      gelecek: 'Pazartesi sabah onda arabulucunun masasında Tolga yalnız değil: yanında bir avukat ve masanın üstünde senin adınla bir dosya. İlk cümlesi “Kiracı, kira zarfını kendisi kaybetmiş ve ev sahibini suçlamaktadır.” Sonra kapı açılıyor ve içeri tekerlekli bir sandalye giriyor.' }
  }
};
