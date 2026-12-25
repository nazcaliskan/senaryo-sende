import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 3: "Dört Dakikalık Sesli Mesaj"
// Kanon ve karar omurgası: docs/DONUSUM_KANON.md. Mekânlar: apartman, ev, kafe, avukat_burosu, sokak.
// Büyük kararlar (sonraki bölümler okur):
//   k3_necati_yardim / k3_necati_birak   Necati Bey'in borcu ve dükkân protokolü
//   k3_haldun_soyle / k3_haldun_sakla    Haldun'un iki sırrı: boşanma ve Tuncay Bey'in iki ayrı daire teklifi
// Önceki bölümlerden okunanlar: k2_kayit_sildir / k2_kayit_birak, k2_abla_serbest / k2_abla_bekle, k1_gece_cik, k1_niyet_imza.
// Mini oyunlar: c0 süreli karar (Baran'ın poğaçası) · g3ara kafede Necati Bey'i beklerken (ara) · g3sira sözleşmenin saati (sıra).

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Gece 02.14’te Hayriye Teyze’nin cebinden gruba bir kayıt düştü: Necati Bey, Tuncay Bey’e beş imza sözü veriyordu.'],
    ['Teyzeyi uyandırıp kaydı herkesten sildirdin. Sırrı bir sen biliyorsun, bir Necati Bey.', 'k2_kayit_sildir'],
    ['Kaydı silmedin. Sabah bütün bina dinleyecek.', 'k2_kayit_birak'],
    ['Ablana “Senin payın, senin kararın” dedin. Tuncay Bey ona peşin para teklif etti.', 'k2_abla_serbest'],
    ['Ablandan satmadan önce bir ay beklemesini istedin. Hakan bundan memnun değil.', 'k2_abla_bekle']],
  gorevler: [
    { id: 'd3_mesaj', ad: 'Dört dakika', alt: 'Bir kayıt, bir borç, kırk iki sayfa. Bu binada kim neyi saklıyor?',
      adimlar: [{ id: 'kafe', ad: 'Kafeye Necati Bey’den önce var' }, { id: 'necati', ad: 'Necati Bey’i dinle' }, { id: 'haldun', ad: 'Haldun’un sırrını öğren' }, { id: 'saat', ad: 'Sözleşmenin saatini çöz' }], gerek: 3,
      odul: { guven: { komsu: +1 }, not: 'Komşular sana daha çok güveniyor.' } }],
  nodes: {
    g3soguk: { set: 'kafe', mood: 'kafe', soguk: true, lines: [
      [N, 'Köşedeki kafede bir adam kravatını çıkarıp ceketinin cebine koyuyor. Yetmiş dört yıllık ömründe bunu dışarıda ilk kez yapıyor.'],
      [N, 'Önündeki dosyada tek bir sayfa var, altında iki imza. Sayfanın başlığı büyük harflerle yazılmış: “PROTOKOL.”'],
      [N, 'Adam sayfayı ters çevirip kapıya bakıyor. Birini bekliyor.']],
      next: 'c0' },

    c0: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 3 · Dört Dakikalık Sesli Mesaj', on: ['baran?baran>=3'], lines: [
      [N, 'Sabah 06.20. Zil iki kez, kısa çalıyor. Kapıyı açtığında Baran elinde kâğıt bir poşetle duruyor.', 'baran>=3'],
      [N, 'Sabah 06.20. Kapının önünden ayak sesleri geçiyor, duruyor, sonra yukarı çıkıyor. Kapıyı açtığında kapı kolunda bir poşet asılı.', 'baran<3'],
      ['baran', 'Uyuyorsun diye basmayacaktım. Sonra bastım.', 'baran>=3'],
      [N, 'Poşette zeytinli açma var, hâlâ sıcak. Üstüne kalemle bir not yazılmış: “Usta keyifliydi. B.”'],
      [N, 'Notun altında bir satır daha var: “O geceyi kimseye anlatmamışsın. Sağ ol.”', 'k1_gece_cik'],
      [N, 'Baran merdivenin başında, bir sonraki basamağa basmadan duruyor. Bir şey daha söyleyecek gibi.', 'baran>=3'],
      [N, 'Başını uzatıp merdiven boşluğuna bakıyorsun. Baran bir kat yukarıda, sahanlıkta durmuş; seslensen duyacak kadar yakın.', 'baran<3']],
      sure: 8,
      ipucu: 'Baran bir kapı aralığında bekliyor. Kısa bir an.',
      choices: [
        { t: '“Gir, çay demleyeyim. Sen gece çalıştın, ben de.”', to: 'c0b', set: 'baran_cay', guven: { baran: +1 } },
        { t: '“Sağ ol. Akşam görüşürüz.”', to: 'c0b', set: 'baran_tesekkur' },
        { t: 'Poşeti al, kapıyı kapat.', to: 'c0b', set: 'baran_kapi', varsayilan: true }] },

    c0b: { set: 'ev', mood: 'ev', on: ['baran?baran_cay'], lines: [
      [N, 'Baran mutfakta annenin çaydanlığını görünce gülümsüyor. “Benim annemin de vardı bundan” diyor. “Kulpu yakardı.”', 'baran_cay'],
      ['baran', 'Bir bardak. Sonra yatıyorum. Yoksa ayakta uyurum, senin mutfağında.', 'baran_cay'],
      [N, 'Baran başını sallıyor, “Akşam” diyor ve iki basamak birden çıkarak gidiyor.', 'baran_tesekkur'],
      [N, 'Kapıyı kapatıyorsun. Poşetin sıcaklığı bir süre elinde kalıyor.', 'baran_kapi'],
      [N, 'Ekmek almak için indiğinde Hayriye Teyze’yi sahanlıkta, taburesinde buluyorsun. Muhtar kucağında, teyzenin elinde telefonu.']],
      next: 'c0h' },

    c0h: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      ['hayriye', 'Ben mi yaptım bunu yavrum? Cebimde konuşmuş bu alet. Necati’nin sesini bütün bina dinlemiş.', 'k2_kayit_birak'],
      [N, 'Teyzenin yüzü bembeyaz. Telefonu iki eliyle tutuyor, sanki elinden kaçacakmış gibi.', 'k2_kayit_birak'],
      ['hayriye', 'Gece beni uyandırdın ya. Sağ ol. Bir şey sormadım, sormayacağım da. Ama gördüm, ne olduğunu biliyorum.', 'k2_kayit_sildir'],
      [N, 'Teyze önlüğünün cebinden küçük bir kavanoz çıkarıyor: kendi yaptığı domates salçası. Annene de perşembeleri böyle kavanoz verirmiş.', 'k2_kayit_sildir'],
      ['hayriye', 'Necati kötü adam değil. Korkak adam. Korkak adam kötü adamdan daha çok zarar verir bazen.'],
      [N, 'Muhtar teyzenin kucağından inip merdivenin üçüncü basamağındaki oyuğun yanına oturuyor.']],
      ipucu: 'Teyze kendini suçluyor ya da sana teşekkür ediyor. Ona ne dediğin, aranızdaki şeyi biraz daha sağlamlaştırır.',
      choices: [
        { t: '“Senin suçun değil teyze. Telefonun suçu.”', to: 'c0i', set: 'teyze_teselli', guven: { komsu: +1 } },
        { t: '“Necati Bey’i sen tanırsın teyze. Ne yapmalı?”', to: 'c0i', set: 'teyze_sor' },
        { t: 'Teyzenin yanına, basamağa otur.', to: 'c0i', set: 'teyze_otur' }] },

    c0i: { set: 'ev', mood: 'ev', on: ['hayriye?teyze_sor'], lines: [
      ['hayriye', 'Telefon da benim, cep de benim. Neyse. Bana ne.', 'teyze_teselli'],
      ['hayriye', 'Necati’yi biri tutmazsa düşer. Kırk senedir öyle. Karısı tutardı. Şimdi kim tutacak, bilmem.', 'teyze_sor'],
      [N, 'Oturuyorsun. Teyze bir şey demiyor, yalnızca dizine vuruyor; Muhtar gelip ikinizin arasına yatıyor.', 'teyze_otur'],
      [N, 'Eve dönünce telefonun masada titremeye başlıyor. Apartman grubu uyanmış.']],
      route: [['k2_kayit_birak', 'c1b'], ['', 'c1s']] },

    c1b: { set: 'ev', mood: 'ev', on: [], lines: [
      [N, 'Kaydı bina sabah yedide dinlemiş. Doğan Bey Antalya’dan yazıyor: “NE DÜKKANI???? HANGİ DÜKKAN????”'],
      [N, 'Gülşen yazıyor: “Necati Bey açıklama bekliyoruz.” Haldun yalnızca “Lütfen” yazıyor; neyi rica ettiği belli değil.'],
      [N, 'Ablan da yazmış: “Hukuken delil değil. Ahlaken delil.” Ardından bir mesaj daha: “Ben bir tablo yaparım.”'],
      [N, 'Necati Bey hiçbir şey yazmıyor. Profil fotoğrafını kaldırmış; yerinde gri bir daire var.'],
      [N, 'Sana özelden bir mesaj daha düşüyor, Necati Bey’den: “Köşedeki kafede bekliyorum. Herkes duydu, biliyorum. Yine de gel.”']],
      ipucu: 'Grup bir adamı yargılamaya başladı. Senin ilk mesajın ya ateşi büyütecek ya da söndürecek.',
      choices: [
        { t: 'Gruba yaz: “Önce Necati Bey’i dinleyelim. Sonra konuşuruz.”', to: 'g3ara', set: 'grup_sakin', guven: { komsu: +1 } },
        { t: 'Gruba yaz: “Dükkânı soran haklı. Hepimiz duyduk.”', to: 'g3ara', set: 'grup_hesap' },
        { t: 'Bir şey yazma. Ayakkabılarını giy.', to: 'g3ara', set: 'grup_bekle' }] },

    c1s: { set: 'ev', mood: 'ev', on: [], lines: [
      [N, 'Grupta yalnızca “Bu mesaj silindi” yazısı duruyor. Doğan Bey altına soruyor: “HAYRİYE ABLA NE DEDİN SİLDİN”'],
      [N, 'Hayriye Teyze cevap veriyor, bu sefer yazıyla: “Bot Mehmet’e yazmışım. Kusura bakmayın.”'],
      [N, 'Gülşen sana özelden yazıyor: “Teyzenin mesajı neydi? Necati’nin sesi vardı diyorlar.”'],
      [N, 'Necati Bey de yazmış: “Köşedeki kafede bekliyorum. Sana bir borcum var.”']],
      ipucu: 'Gülşen bir şey sezdi. Ona söyleyeceğin şey, sırrın kaç kişiye yayılacağını belirler.',
      choices: [
        { t: 'Gülşen’e yaz: “Sonra anlatırım abla. Söz.”', to: 'g3ara', set: 'gulsen_sonra' },
        { t: 'Gülşen’e yaz: “Teyze yanlışlıkla bastı, bir şey yok.”', to: 'g3ara', set: 'gulsen_yalan', guven: { komsu: -1 } },
        { t: 'Gülşen’e hiçbir şey yazma.', to: 'g3ara', set: 'gulsen_sus' }] },

    g3ara: { set: 'kafe', mood: 'kafe', lines: [
      [N, 'Kafeye vardığında Necati Bey henüz yok. Masada onun dosyası duruyor; garson “Lavaboya gitti” diyor.']],
      ipucu: 'Bir yönetici dosyasını kanepede unutur. Bir müteahhit kartvizitini masada bırakır.',
      oyun: { tur: 'ara', soru: 'Necati Bey dönmeden kafeye bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tabure', ad: 'Kanepe', t: 'Kanepede bir dosya, köşesi açık. İlk sayfada büyük harfle: “PROTOKOL. Zemin kat dükkân.”' },
          { yer: 'raf', ad: 'Asma kattaki masa', t: 'Asma kattaki masada bir kartvizit: “Tuncer Yapı. Tuncay Tuncer.” Arkasına kurşun kalemle yazılmış: “Necati Abi’ye, dükkân için.”' },
          { yer: 'menu', ad: 'Askılık', t: 'Askılıktaki kara tahtanın altına tebeşirle bir not düşülmüş: “Necati Bey’in hesabı Tuncay Bey’e.” Garson silmeyi unutmuş.' },
          { yer: 'tablo', ad: 'Duvardaki fotoğraf', bos: true, t: 'Eski bir Feriköy fotoğrafı: bostanlar, bir dut ağacı, iki katlı bir ev.' },
          { yer: 'duvar', ad: 'Beyaz duvar', bos: true, t: 'Duvarda bir priz var. Telefonunun şarjı yüzde on iki, ama şimdi sırası değil.' },
          { yer: 'tezgah', ad: 'Gri sandalye', bos: true, t: 'Gri sandalyenin altında sarı bir kedi uyuyor. Muhtar’ın akrabası olabilir.' }],
        sonucMetni: { tamam: 'Bir protokol, bir kartvizit, bir hesap. Lavabonun kapısı açılıyor.', eksik: 'Lavabonun kapısı açılıyor. Necati Bey masaya dönüyor.' } },
      choices: [
        { t: 'Necati Bey dönmeden kafeye baktın.', to: 'c2', sonuc: 'tamam', set: 'g3_kafe', adim: 'd3_mesaj.kafe' },
        { t: 'Kahveni beklerken oyalandın.', to: 'c2', set: 'g3_kafe_bos' }] },

    c2: { set: 'kafe', mood: 'kafe', on: ['necati'], lines: [
      [N, 'Necati Bey kravatsız. Yakası açık, sanki üstünden bir yük kalkmış da altında başka bir yük çıkmış.'],
      ['necati', 'Oğlum Serkan’ın Ataşehir’de lokantası vardı. Battı. Kredisine ben kefil oldum. Banka şimdi benim evime bakıyor.'],
      [N, 'Cüzdanından küçük bir fotoğraf çıkarıp masaya koyuyor: başörtülü bir kadın ve önlüklü genç bir adam, bir lokanta tabelasının önünde. “Fatma ölmeden açtık” diyor.'],
      ['necati', 'Tuncay Bey çıktı geldi. Beş imzayı toplarsam yeni binanın altındaki dükkân benim olacak. Dükkânı kiraya verirsem borç kapanır.'],
      [N, 'Dosyayı sana doğru itiyor. Tek sayfa, iki imza: Necati Abacı ve Tuncer Yapı. “Yönetim ve koordinasyon hizmetleri karşılığı.”', 'g3_kafe_bos'],
      [N, 'Kanepede gördüğün sayfa bu. Necati Bey senin baktığını bilmiyor; dosyayı yine de sana doğru itiyor.', 'g3_kafe'],
      ['necati', 'Bir hafta sus. Yalnızca bir hafta. Oğlumun haberi yok bundan.', 'k2_kayit_sildir'],
      ['necati', 'Herkes duydu. Biliyorum. Yöneticiliği bırakırım, istifa ederim. Ama bu kâğıt hâlâ geçerli.', 'k2_kayit_birak'],
      [N, 'Çay bardağını tutan eli titriyor. Annenin takviminde yazan şeyi hatırlıyorsun: “Necati — tansiyon.”']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Geçmiş olsun.', y: 1, cevap: 'Sağ ol. Henüz geçmedi.' }, { t: '(sus)', y: 0 }] }],
      ipucu: 'Necati Bey ya Tuncay Bey’in adamı olarak kalacak ya da bu binaya geri dönecek. Bu masada ona uzattığın el bunu değiştirir.',
      choices: [
        { t: '“Size yardım edeceğim. Ama bu kâğıdı bir avukata birlikte götüreceğiz.”', to: 'c3', set: 'k3_necati_yardim', delil: 'protokol', guven: { komsu: +1 }, adim: 'd3_mesaj.necati',
          buyuk: 'Necati Bey’e el uzattın. Bunu unutmayacak.' },
        { t: '“Bu sizin derdiniz Necati Bey. Bina kendi kararını kendisi versin.”', to: 'c3', set: 'k3_necati_birak', delil: 'protokol', adim: 'd3_mesaj.necati',
          buyuk: 'Necati Bey’i kendi borcuyla baş başa bıraktın. Tuncay Bey’in yanında kalacak.' }] },

    c3: { set: 'kafe', mood: 'kafe', on: ['necati'], lines: [
      [N, 'Necati Bey uzun süre bir şey demiyor. Sonra gözlüğünü çıkarıp siliyor. “Annen de böyle konuşurdu” diyor.', 'k3_necati_yardim'],
      ['necati', 'Bu kâğıdın bir kopyasını sana veriyorum. Aslı bende kalsın. Henüz.', 'k3_necati_yardim'],
      [N, 'Necati Bey başını sallıyor. Kalkıyor, hesabı ödemek için cüzdanını çıkarıyor, sonra garsonun tahtasındaki nota bakıp cüzdanı geri koyuyor.', 'k3_necati_birak'],
      ['necati', 'Sen bilirsin 5 numara. Ama Tuncay Bey’le ben yalnız kalırsam, ben ona hayır diyemem.', 'k3_necati_birak'],
      [N, 'Dosyanın fotoğrafını çekiyorsun. Telefonuna bir mesaj düşüyor: lise arkadaşın, avukat İpek. “Saat on bir, büroya gel. Simit al.”']],
      next: 'c3m' },

    c3m: { set: 'sokak', mood: 'sokak', on: [], lines: [
      [N, 'İpek’e gitmeden önce yolun Feriköy Mezarlığı’nın duvarından geçiyor. Kapı açık; ayakların seni içeri götürüyor.'],
      [N, 'Annenin taşı servilerin altında, üçüncü sırada. Dibindeki sardunya kurumak üzere; biri bir kolonya şişesiyle su bırakmış.'],
      [N, 'Şişenin etiketinden tanıyorsun: Hayriye Teyze’nin şişesi. Teyze buraya da geliyormuş.'],
      [N, 'Taşın üstünde annenin adı, iki tarih ve bir dize var. Annen o dizeyi kendisi seçmişti; ne anlama geldiğini hiç sormadın.']],
      ipucu: 'Burada kimse seni duymaz. Annene ne söyleyeceğin yalnızca seninle ilgili.',
      choices: [
        { t: 'Sardunyayı sula. “Anne, bina gidiyor. Ne yapayım?”', to: 'c4', set: 'mezar_konus' },
        { t: 'Bir şey söyleme. Taşın tozunu elinle al.', to: 'c4', set: 'mezar_sus' },
        { t: 'Telefonu çıkar, annenin numarasını bir kez ara. Hâlâ rehberinde.', to: 'c4', set: 'mezar_ara' }] },

    c4: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['ipek'], lines: [
      [N, 'Sardunyanın yaprakları suyu çabuk içiyor. Kimse cevap vermiyor; vermesini de beklemiyordun.', 'mezar_konus'],
      [N, 'Taşın tozunu alıyorsun. Parmak uçların gri kalıyor, silmiyorsun.', 'mezar_sus'],
      [N, 'Numara artık başkasının. Bir kadın “Alo?” diyor, sen kapatıyorsun. Sonra uzun süre ekrana bakıyorsun.', 'mezar_ara']],
      next: 'c4_t' },

    c4_t: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['ipek'], lines: [
      [N, 'İpek’in bürosu Şişli’de bir pasajın üçüncü katında. Kapıda “Zil bozuk, vurun” yazıyor; vuruyorsun.'],
      [N, 'İpek’in dudaklarında her zamanki kırmızı ruj var, masası dosya dolu. Simidi alıp ikiye bölüyor, yarısını sana veriyor.'],
      ['ipek', 'Okumadan imza atan, okuyana kira öder. Bunu bir yere yaz. Sözleşme nerede?'],
      [N, 'Ona tek sayfalık özeti ve protokolün fotoğrafını gösteriyorsun. İpek özeti iki saniyede okuyup ters çeviriyor.'],
      ['ipek', 'Bu sözleşme değil, broşür. Bana kırk sayfa getir. Eksik sayfası varsa en önemlisi odur.'],
      ['ipek', 'Bir de şunu bil: imza vermeyenin payı hemen alınmaz. Üçte iki tamamlanınca bile süreç var. Kimse seni yarın sokağa atamaz.'],
      ['ipek', 'Bu protokol ayrı bir dert. Yöneticinin kendine dükkân alması, öbür malikleri bağlamaz ama çok şey anlatır.'],
      [N, 'Duvarda çerçeveli bir fotoğraf var: baretli, bıyıklı bir adam, yarım bir binanın önünde. İpek bakışını görüyor.'],
      ['ipek', 'Babam. Küçük müteahhitti. Hep zamanında bitirdi, hep zarar etti. O yüzden ben avukat oldum.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Yazdım.', y: 0, cevap: 'Güzel. Şimdi bir daha yaz, unutursun.' }, { t: '(simidi ısır)', y: 0 }] }],
      ipucu: 'İpek sana yol gösteriyor. Ondan ne istediğin, bundan sonra kimin bu masaya oturacağını belirler.',
      choices: [
        { t: '“Hayriye Teyze’yi de getireyim mi? Onun da bilmesi lazım.”', to: 'c4b', set: 'ipek_hayriye', guven: { komsu: +1 } },
        { t: '“Kırk sayfayı ben bulurum.”', to: 'c4b', set: 'ipek_metin' },
        { t: '“Ücretin ne İpek? Ben altyazı çeviriyorum, biliyorsun.”', to: 'c4b', set: 'ipek_ucret' }] },

    c4b: { set: 'sokak', mood: 'sokak', on: ['gulsen'], lines: [
      ['ipek', 'Getir. Yaşlılar sözleşmeyi gençlerden iyi okur. Çünkü bir kere yanmışlardır.', 'ipek_hayriye'],
      ['ipek', 'Bul. Ama nereden bulduğunu bana söyleme. Avukatın bilmemesi gereken şeyler vardır.', 'ipek_metin'],
      ['ipek', 'Simit. Bir de bana o Kore dizisinin son bölümünü anlatmayacaksın. Anlaştık.', 'ipek_ucret'],
      [N, 'Öğleden sonra Gülşen seni mahalledeki emlakçıya sürüklüyor. Saçı bugün mor; “Moral rengi” diyor.'],
      [N, 'Emlakçı Murat Bey’in parmağında kalın bir altın yüzük, masasında iki telefon var. İkisi de aynı anda çalıyor.'],
      [N, 'Gülşen kira yardımının rakamını söylüyor. Murat Bey tespihini çevirip gülüyor; ilan panosundaki kiralar o rakamın iki, üç katı.'],
      [N, 'Murat Bey sesini alçaltıyor: “Ablacım, kentsel dönüşümden gelene ev sahibi vermiyor. Ne zaman çıkacağı belli değil.”'],
      ['gulsen', 'On sekiz ay dediler. Sonrası? Sokağa mı çıkacağız Murat Bey?']],
      ipucu: 'Gülşen korkuyor ama göstermiyor. Burada ne dediğin, ona yalnız olmadığını gösterebilir.',
      choices: [
        { t: '“Sokağa kimse çıkmayacak abla. Bunu şartlara yazdıracağız.”', to: 'c5', set: 'murat_soz', guven: { komsu: +1 } },
        { t: '“Murat Bey, devletin kira yardımı da var, değil mi?”', to: 'c5', set: 'murat_soru' },
        { t: 'Gülşen’i kolundan tutup dışarı çıkar.', to: 'c5', set: 'murat_cik' }] },

    c5: { set: 'sokak', mood: 'sokak', on: ['gulsen'], lines: [
      [N, 'Gülşen sana bakıyor, sonra Murat Bey’e. “Duydun mu?” diyor. “Şartlara yazdıracağız.” Murat Bey tespihini bırakıyor.', 'murat_soz'],
      [N, 'Murat Bey kaşlarını kaldırıyor. “Var var. Ama o da belediyede bir sıra, bir dosya. Bilen bilir.” Gülşen bunu telefonuna not ediyor.', 'murat_soru'],
      [N, 'Kapıdan çıkarken Murat Bey arkanızdan sesleniyor: “Ablacım, kartımı al bari!” Gülşen almıyor.', 'murat_cik'],
      [N, 'Dönüşte yıkılmış karşı binanın yerinden geçiyorsunuz. İskeletin dibinde, eski binanın sakinlerinden Remzi Amca taburesine oturmuş, vince bakıyor.'],
      ['gulsen', 'Remzi Amca her gün gelir buraya. Üç yıl oldu. Evi gitti, eşiği kaldı. Bak, o mermer eşiği bırakmışlar.'],
      [N, 'Remzi Amca sana başıyla selam veriyor. Önündeki mermer parçasının üstünde eski bir kapı numarası okunuyor: 12.']],
      ipucu: 'Remzi Amca bu yolun sonunu görmüş biri. Onu dinlemek, neyin pahasına neyi kazanacağını gösterebilir.',
      choices: [
        { t: 'Yanına çömel: “Sizin binaya ne oldu amca?”', to: 'c5b', set: 'remzi_sor', guven: { komsu: +1 } },
        { t: 'Selam ver, Gülşen’le yürümeye devam et.', to: 'c5b', set: 'remzi_gec' },
        { t: 'Bakkal Şükrü’den ona bir çay söyle.', to: 'c5b', set: 'remzi_cay' }] },

    c5b: { set: 'sokak', mood: 'sokak', on: ['gulsen'], lines: [
      [N, 'Remzi Amca vinci gösteriyor. “Bize de baklava getirdiler” diyor. “Otuz ay dediler. On sekiz ay ruhsat bekledik; inşaat daha yeni başladı.”', 'remzi_sor'],
      [N, 'Remzi Amca sana bir şey daha söylüyor, Gülşen duymasın diye alçak sesle: “İmzayı atmadan bir kere daha oku. Ben okumadım.”', 'remzi_sor'],
      [N, 'Remzi Amca arkanızdan bakıyor. Gülşen yürürken iki kez dönüp ona el sallıyor.', 'remzi_gec'],
      [N, 'Şükrü’nün çırağı bir tepsiyle koşuyor. Remzi Amca bardağı alıp sana kaldırıyor; şerefe der gibi.', 'remzi_cay'],
      ['gulsen', 'Haldun seni bekliyor bu arada. Taksiyle. Bir yere götürecekmiş. Bana sorma, ben de bilmiyorum.']],
      next: 'c6' },

    c6: { set: 'sokak', mood: 'gece', on: ['haldun'], lines: [
      [N, 'Haldun’un sarı taksisi köşede bekliyor. Ön koltuğa oturuyorsun; taksimetre kapalı, radyoda eski bir şarkı çalıyor.'],
      [N, 'Haldun Kurtuluş’tan yukarı çıkıp Dolapdere’ye iniyor. Bir süre hiç konuşmuyor; boynundaki anahtarı parmaklarıyla çeviriyor.'],
      ['haldun', 'Gülşen’le iki sene önce boşandık. Kimse bilmiyor. Ev yarı yarıya, ikimizin.'],
      ['haldun', 'Dokuzdaki kavgalar var ya. Normal görünsün diye. İnsanlar evli sansın diye. Sonra alıştık, bırakamadık.'],
      [N, 'Bunu söylerken gülüyor ama gözü yolda.'],
      [N, 'Kırmızı ışıkta duruyor, direksiyona yaslanıyor. 2004’ten kalma bir düğün fotoğrafı güneşliğe sıkıştırılmış.'],
      ['haldun', 'Tuncay Bey bize iki ayrı daire teklif etti. Bir artı bir, bir artı bir. İkisini toplasan bugünkünden küçük. Ama ayrı.'],
      ['haldun', 'İmzayı bu yüzden attım. Gülşen’e söylemedim. Ayrı eve geçince belki unuturum dedim.'],
      [N, 'Işık yeşile dönüyor. Haldun gaza basmadan sana bakıyor: “Ne yapayım?”']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Ne?!', y: 0, cevap: 'Evet. İki sene. Annenden başka fark eden olmadı.' }, { t: '(yutkun)', y: 0 }] }],
      ipucu: 'Haldun iki sır taşıyor. Senin cümlen, Gülşen’in bunları kimden ve nasıl öğreneceğini belirler.',
      choices: [
        { t: '“Gülşen Abla’ya bu hafta sen söyle. Hepsini. Ben yanında olurum.”', to: 'c7', set: 'k3_haldun_soyle', guven: { komsu: +1 }, adim: 'd3_mesaj.haldun',
          buyuk: 'Haldun’a Gülşen’le konuşmasını söyledin. Söyleyecek.' },
        { t: '“Senin işin abi. Benden kimse duymaz.”', to: 'c7', set: 'k3_haldun_sakla', adim: 'd3_mesaj.haldun',
          buyuk: 'Haldun’un sırrını sakladın. Gülşen bunu başka yerden öğrenecek.' }] },

    c7: { set: 'ev', mood: 'gece', on: [], lines: [
      ['haldun', 'Tamam. Söylerim. Ama sen de olacaksın. Sen olursan bağırmaz.', 'k3_haldun_soyle'],
      [N, 'Haldun derin bir nefes alıyor, sonra radyonun sesini açıyor. Feriköy’e kadar şarkıya eşlik ediyor; sözlerin yarısını bilmiyor.', 'k3_haldun_soyle'],
      [N, 'Haldun başını sallıyor. “Sağ ol” diyor. Seni kapıda bırakırken taksimetreyi açmayı unutmuyor, sonra sıfırlıyor.', 'k3_haldun_sakla'],
      [N, 'Apartmanın girişinde Necati Bey’le karşılaşıyorsun. Elinde yeni aldığı bir tansiyon aletinin kutusu var; kutuyu daha açmamış.', 'k3_necati_yardim'],
      [N, 'Apartmanın girişinde Necati Bey’le karşılaşıyorsun. Panoya yeni bir duyuru asıyor: “Yönetim toplantısı ertelenmiştir.” Seni görünce bandı bırakıyor.', 'k3_necati_birak']],
      next: 'c7n' },

    c7n: { set: 'apartman', mood: 'gece', on: ['necati'], lines: [
      ['necati', 'Ayın on beşi geçti. Annen olsa kaçırmazdı. Ben bu bileziği kendim takamıyorum.', 'k3_necati_yardim'],
      ['necati', 'Kafede söylediklerini düşündüm. Belki haklısın. Belki de ben çok yaşlıyım haklı olmak için.', 'k3_necati_birak'],
      [N, 'Necati Bey merdivenin ilk basamağına oturuyor. Yüzü sararmış, alnında ter var.'],
      ['necati', 'Başım dönüyor biraz. Geçer.']],
      ipucu: 'Necati Bey iyi görünmüyor. Bu gece ona ne kadar yaklaştığın, yarın sana ne kadar yaklaşacağını belirler.',
      choices: [
        { t: 'Yanına otur, bileziği koluna sar, tansiyonunu ölç.', to: 'c7r', set: 'necati_olc', guven: { komsu: +1 } },
        { t: '“Oğlunuzu arayayım mı Necati Bey?”', to: 'c7r', set: 'necati_serkan' },
        { t: '“Bir bardak su getireyim.”', to: 'c7r', set: 'necati_su' }] },

    c7r: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Alet vınlayarak şişiyor. Ekranda on yedi, on yazıyor. Necati Bey rakama bakıp gülüyor: “Annen olsa kızardı.”', 'necati_olc'],
      [N, 'Necati Bey başını sallıyor, sonra vazgeçiyor. “Bilmesin” diyor. “Oğlum bilmesin bunları, yeter ki bilmesin.”', 'necati_serkan'],
      [N, 'Suyu bir dikişte içiyor. Bardağı geri verirken elini bir an elinin üstünde tutuyor.', 'necati_su'],
      [N, 'Gece on bir. Masanda sözleşmenin tam metni var, kırk iki sayfa.'],
      [N, 'Necati Bey zarfı kapının altından atmış. Zarfın üstünde tek satır var: “Ben vermedim sayarsın. N.”', 'k3_necati_yardim'],
      [N, 'Baran getirdi. Tuncer Yapı’nın ofisinden fotokopi; ilk sayfasının köşesine bir not iliştirilmiş: “Pınar’a bir pasta borçluyum. B.”', 'k3_necati_birak'],
      [N, 'Okumaya başlıyorsun. Yedinci madde yeni daireyi brüt doksan beş metrekare diye yazıyor, “ortak alan payı dahil.” Bugünkü dairenin neti doksan bir.'],
      [N, 'On dördüncü madde: teslim süresi, yapı ruhsatının alındığı günden itibaren otuz ay. Ruhsatın ne zaman alınacağı hiçbir yerde yazmıyor.']],
      next: 'g3sira' },

    g3sira: { set: 'ev', mood: 'gece', lines: [
      [N, 'On beşinci madde: kira yardımı yıkımdan itibaren on sekiz ay. Gecikme cezası yok. Yirmi üçüncü sayfa da yok; yirmi ikiden yirmi dörde atlıyor.'],
      [N, 'Annenin takviminin arkasına bir kalemle sözleşmenin saatini çiziyorsun. Hangi gün ne olacak?']],
      ipucu: 'İmza, sonra yıkım. Kira yardımı yıkımla başlar. Otuz ay ise ancak ruhsat gelince işlemeye başlar.',
      oyun: { tur: 'sira', soru: 'Sözleşmenin takvimini sırayla diz.', hata: 3,
        kartlar: ['Herkes imzalar.', 'Bina yıkılır, on sekiz aylık kira yardımı başlar.', 'Ruhsat alınır. Ne zaman olacağı yazmıyor.', 'Otuz aylık teslim süresi ancak şimdi işlemeye başlar.', 'Anahtar teslim edilir.'] },
      sonucMetni: { dogru: 'Takvimin arkasında oklar düzgün iniyor. Kira yardımı bittiğinde inşaat daha başlamamış olabilir.', yanlis: 'Oklar birbirine giriyor. Ama bir şey kesin: saat yıkımda değil, ruhsatta başlıyor.' },
      choices: [
        { t: 'Sözleşmenin saatini çözdün.', to: 'c8', sonuc: 'dogru', set: 'g3_saat', delil: ['brut', 'ruhsat', 'kira18'], adim: 'd3_mesaj.saat' },
        { t: 'Takvimin arkası karıştı.', to: 'c8', set: 'g3_saat_karisik', delil: ['brut', 'ruhsat', 'kira18'] }] },

    c8: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      [N, 'Kapı çalıyor. Baran vardiyaya çıkmadan uğramış, elinde iki karton bardak çay.', 'k3_necati_birak'],
      [N, 'Kapı çalıyor. Baran, vardiyaya çıkarken ışığını yanık görmüş, elinde iki karton bardak çay.', 'k3_necati_yardim'],
      ['baran', 'Okudun mu? Yirmi üçüncü sayfa yok, değil mi?'],
      [N, 'Şaşırıyorsun. Baran omuz silkip kapı pervazına yaslanıyor.'],
      ['baran', 'Eksik sayfada genelde cayma bedeli olur. Sonradan vazgeçen malik, müteahhidin masrafını öder. Masrafı da müteahhit hesaplar.'],
      ['baran', 'Babam bana okumayı sözleşmeyle öğretti.'],
      [N, 'Söylediği şeyi duyunca yüzü değişiyor. Çay bardağını sana uzatıp bir adım geri çekiliyor.']],
      ipucu: 'Baran ağzından bir şey kaçırdı. Şimdi soru sormak da sormamak da bir şey söyler.',
      choices: [
        { t: '“Baban kim Baran?”', to: 'c9', set: 'baran_baba_sor' },
        { t: '“Baban iyi bir öğretmenmiş.” Çayını al, gülümse.', to: 'c9', set: 'baran_espri', guven: { baran: +1 } },
        { t: '“Pınar’a pasta borcun olduğunu biliyorum. Ona da benden bir tane.”', to: 'c9', set: 'baran_pinar', if: 'k3_necati_birak', guven: { baran: +1 } },
        { t: 'Bir şey sorma. Çayı al, teşekkür et.', to: 'c9', set: 'baran_sorma' }] },

    c9: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      ['baran', 'Bir müteahhit. Bu şehirde çok var. Sonra anlatırım, söz.', 'baran_baba_sor'],
      [N, 'Baran güldüğünde gözlerinin kenarı kırışıyor. “Değildi” diyor. “Ama okumayı öğretti, hakkını yemeyeyim.”', 'baran_espri'],
      [N, 'Baran kahkaha atıyor, sonra elini ağzına kapatıyor; merdiven boşluğunda ses çok yankılanıyor. “İki pasta” diyor.', 'baran_pinar'],
      [N, 'Baran başıyla selam verip merdivenden iniyor. Sokak kapısının sesini dinliyorsun.', 'baran_sorma']],
      next: 'c9_t' },

    c9_t: { set: 'apartman', mood: 'gece', on: ['baran', 'ipek'], lines: [
      [N, 'Gece biri. İpek arıyor; sesi yorgun ama keskin.'],
      ['ipek', 'Fotoğraflarını okudum. Hile var ama yasal. En kötüsü bu. Yasal hileyle mahkemede değil, masada savaşılır.'],
      [N, 'Arkadan bir köpek havlıyor. İpek “Tazminat, sus” diyor; köpeğinin adı bu.'],
      ['ipek', 'Yarın birlikte belediyeye gidelim. Riskli yapı tespitini kimin yaptırdığını, ruhsat başvurusu olup olmadığını öğrenelim.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Masada mı?', y: 0, cevap: 'Masada. Şartlarla. Kimse şartsız imza atmayacak.' }, { t: '(not al)', y: 0 }] }],
      next: 'c9t' },

    c9t: { set: 'ev', mood: 'gece', on: ['tulay'], lines: [
      [N, 'Telefonu daha bırakmadan ablan arıyor; o da uyumamış.'],
      ['tulay', 'Hakan’a bir mail gelmiş. Tuncay Bey’in avukatından. Tam metin. Bana göstermedi, ben kendi telefonuma attım.'],
      ['tulay', 'Yirmi üçüncü sayfa yok. Ben de saydım. Kırk iki sayfa, bir eksik.'],
      ['tulay', 'Bekle demiştin. İyi ki beklemişim. Bunu sana söylemek istedim, o kadar.', 'k2_abla_bekle'],
      ['tulay', 'Senin payın senin kararın dedin. Karar veriyorum: imzadan önce bir avukat okuyacak. Hakan istemese de.', 'k2_abla_serbest'],
      [N, 'Arka planda bir kapı sesi geliyor. Ablan sesini daha da alçaltıyor.']],
      ipucu: 'Ablan sana bir şeyi ilk kez Hakan’dan önce söyledi. Cevabın, bu yakınlığın süreceğini ya da sürmeyeceğini belirler.',
      choices: [
        { t: '“İpek okudu abla. Hile var ama yasal. Sana da anlatırım.”', to: 'c10', set: 'abla_ipek', guven: { tulay: +1 } },
        { t: '“Hakan Abi neden sana göstermedi abla?”', to: 'c10', set: 'abla_hakan_sor' },
        { t: '“Sağ ol abla. Uyu artık.”', to: 'c10', set: 'abla_uyu' }] },

    c10: { set: 'apartman', mood: 'gece', on: ['tuncay'], son: true, lines: [
      [N, 'Ablan “İpek mi? Lisedeki İpek mi? Kırmızı ruj?” diye gülüyor. Uzun zamandır ablanın güldüğünü duymamıştın.', 'abla_ipek'],
      [N, 'Ablan bir süre susuyor. “Sorma” diyor. “Bunu bana bir avukat da sordu.”', 'abla_hakan_sor'],
      [N, 'Ablan “Sen de uyu” diyor. İkiniz de uyumayacağınızı biliyorsunuz.', 'abla_uyu'],
      [N, 'Telefonu kapattığında merdiven boşluğundan bir ses geliyor. 6 numaranın kapısı aralık; Tuncay Bey numune dairede telefonla konuşuyor.'],
      [N, 'Tuncay Bey alçak sesle konuşuyor: “Kopyayı kim verdi, öğreneceğim. Bu binada bir kişi fazla okuyor.”'],
      [N, 'Tuncay Bey sesini biraz yükseltiyor: “Necati’yi bırak, o bizim. Ama o kopya bir yerden çıktı.”', 'k3_necati_birak'],
      [N, 'Tuncay Bey bir an susuyor: “Necati Abi bugün kafeden çıkınca başka biri gibi yürüdü. Ona dikkat et.”', 'k3_necati_yardim'],
      [N, 'Sonra kapıyı açıp sahanlığa çıkıyor. Gözü bir saniye senin kapına takılıyor, kapının altından sızan ışığa.'],
      [N, '“Beşinci imzayı bu hafta bitiriyoruz” diyor telefona. Sonra merdivenden ağır ağır iniyor.']],
      gelecek: 'Sabah sekizde Tuncay Bey kapı kapı dolaşıyor. Hayriye Teyze’ye bir sepet getirmiş; sepette bir kart var.' }
  }
};
