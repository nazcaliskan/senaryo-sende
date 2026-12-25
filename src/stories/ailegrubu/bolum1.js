import { N } from '../_ortak.js';

// Aile Grubundan Çıkılmaz · Bölüm 1: "Arife Mesajı"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/AILEGRUBU_KANON.md
// Arife sabahı, düğüne doksan bir gün. Baban aile grubuna fırının ustasına yazdığı mesajı atıyor.
// Mekânlar: ev (salon, mutfak), oda (Arda'nın odası), kafe (Moda), sokak (gece ve şafakta fırının önü).
// KARAKTERLER: anne, baba, selin, onur, arda, alaz.
// Ölçerler: ege, alaz, selin (kalp), aile (güven), koz (gizli: başkalarının sırlarını kullanma eğilimi).
// Büyük kararlar: k1_baba_ort / k1_baba_soyle (a0), k1_foto_alaz / k1_foto_fethi (a3).
// Sonraki bölümlerin okuduğu küçük bayraklar: arda_koz, g1_gorudu, g1_hamur.

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'a1_ari', ad: 'Arife sırrı', alt: 'Baban aile grubuna yanlış mesaj attı. Bayram gelmeden bu evde bir şey patlayacak.',
      adimlar: [{ id: 'grup', ad: 'Aile grubunu idare et' }, { id: 'iz', ad: 'Babanın izlerini bul' }, { id: 'firin', ad: 'Fırının kapısından gir' }], gerek: 2,
      odul: { guven: { aile: +1 }, not: 'Evdekiler sana daha çok güveniyor · ipucu: anneannenin evinde bir şey satılık.' } }],
  nodes: {
    g1soguk: { set: 'sokak', mood: 'safak', soguk: true, lines: [
      [N, 'Şafak sökerken Moda’da bir fırının camı buğulanmış. İçeride iki adam hamur yoğuruyor; biri iri yarı, öbürü bıyıklı.'],
      [N, 'Bıyıklı olanın kolları dirseğine kadar un içinde. Yoğururken bir yandan da gülüyor.'],
      [N, 'Camın önünden bir kedi geçiyor, durup içeri bakıyor. İri yarı olan ona bir parça hamur atıyor; kedi koklayıp almıyor.'],
      [N, 'O adam senin baban. Evdekilere sorarsan şu an yatağında uyuyor.']],
      next: 'a0' },

    a0: { set: 'ev', bolum: 'Bölüm 1 · Arife Mesajı', on: ['baba'], soru: 'Annenin telefonundaki mesajı ne yapacaksın?', lines: [
      [N, 'Arife sabahı, saat yedi on iki. Su içmek için mutfağa kalkmışsın; koridorda şarjdaki bir telefonun ekranı yanıyor. Annenin telefonu.'],
      [N, 'Ekranda “Karacalar Resmi” grubundan bir bildirim var. Gönderen baban.'],
      [N, 'Babandan bir mesaj: “Rıza Usta, hamur yine oturdu. İkramiyenin yarısı fırına gitti zaten. Gülten duymasın. Sabah dörtte oradayım.”'],
      [N, 'Grupta on dokuz kişi var. Mesajın altında şimdiden iki “görüldü” işareti çıkmış.'],
      [N, 'Buzdolabında Selin’in el yazısıyla bir kâğıt asılı: “Düğüne doksan bir gün. Panik yok.”'],
      [N, 'Kâğıdın altına biri kurşun kalemle küçücük bir not eklemiş: “Panik var.” Arda’nın el yazısı.'],
      [N, 'Banyodan annenin sesi geliyor; şarkı söylüyor. Su sesi her an kesilebilir.']],
      ipucu: 'Bu evde bir sır ya bugün patlar ya da birkaç gün daha ömür biçilir. İkisinin de bedeli var.',
      choices: [
        { t: 'Bildirimi kaydırıp sil, babana yaz: “Gruba attın. Sil şunu hemen.”', to: 'a0b', set: 'k1_baba_ort', guven: { aile: +1 },
          buyuk: 'Babanın sırrını sakladın. Bundan sonra ikiniz de bir şey biliyorsunuz.' },
        { t: 'Telefonu alıp banyonun kapısını çal: “Anne, bir şey görmen lazım.”', to: 'a0b', set: 'k1_baba_soyle', guven: { koz: +1, aile: -1 },
          buyuk: 'Annene babanın mesajını gösterdin. Bu ev bayrama gergin girecek.' }] },

    a0b: { set: 'ev', on: ['baba', 'anne'], lines: [
      [N, 'Babana yazıyorsun. Üç saniye sonra yatak odasından bir telefon düşme sesi geliyor.', 'k1_baba_ort'],
      [N, 'Mesaj gruptan siliniyor. Yerinde gri bir satır kalıyor: “Bu mesaj silindi.”', 'k1_baba_ort'],
      [N, 'Baban pijamasıyla koridora çıkıyor. Sana bakıyor, bıyığını sıvazlıyor, hiçbir şey demeden mutfağa geçip çaydanlığı ocağa koyuyor.', 'k1_baba_ort'],
      [N, 'Kaşında beyaz bir leke var. Un.', 'k1_baba_ort'],
      [N, 'Annen kapıyı havluyla açıyor. Telefonu elinden alıp okuyor, sonra bir daha okuyor.', 'k1_baba_soyle'],
      ['anne', 'İkramiye. Fırın. Gülten duymasın.', 'k1_baba_soyle'],
      [N, 'Telefonu sana geri veriyor ve mutfağa geçiyor. Tezgâhın altından cam bezini çıkarıp pencereyi silmeye başlıyor. Pencere zaten temiz.', 'k1_baba_soyle'],
      [N, 'Baban koridora çıktığında annen ona dönüp bakmıyor bile. Babanın kaşında beyaz bir leke var. Un.', 'k1_baba_soyle']],
      next: 'a1' },

    a1: { set: 'ev', on: ['anne', 'baba', 'selin', 'onur'], lines: [
      [N, 'Sekizde kahvaltı sofrası kuruluyor. Selin erkenden gelmiş, yanında nişanlısı Onur var; elinde bir poşet sıcak simit.'],
      ['onur', 'Günaydın efendim. Ben simit aldım efendim.'],
      [N, 'Onur her cümlesine “efendim” ekliyor; annene de, babana da, Arda’nın ayakkabılarına da. Cebinden bir mendil çıkarıp burnunu siliyor.'],
      [N, 'Baban simidi ikiye bölüyor, yarısını tabağına koyuyor, öbür yarısına dokunmuyor. Sabahtan beri bir şey yemediği belli ama iştahı da yok.'],
      [N, 'Annen peyniri her zamankinden kalın kesiyor. Babanın çay bardağını önüne değil, bir karış uzağına koyuyor.', 'k1_baba_soyle'],
      [N, 'Annen sofrada telefonuna bakıyor. Gruptaki gri satır gözüne takılıyor.', 'k1_baba_ort'],
      ['anne', 'Nihat, bu sabah gruba ne attın da sildin?', 'k1_baba_ort'],
      ['anne', 'Nihat. Hangi fırın?', 'k1_baba_soyle'],
      [N, 'Baban çayını karıştırıyor. Kaşık bardağa çarptıkça masada başka hiçbir ses çıkmıyor. Selin önce sana, sonra Onur’a bakıyor.']],
      ipucu: 'Babanın yanında mı duracaksın, annenin yanında mı? Bazen ikisinin arasında durmak da bir cevaptır.',
      choices: [
        { t: '“Simit fırını anne. Babam bize bayram simidi ısmarlamış, sürpriz bozuldu.”', to: 'a1b', set: 'a1_yalan', guven: { aile: +1 } },
        { t: 'Sus. Bu ikisinin arasında.', to: 'a1b', set: 'a1_sus' },
        { t: '“Baba, anlat artık. Bayram bayram bu sofrada sır mı olur?”', to: 'a1b', set: 'a1_anlat', guven: { aile: -1, selin: +1 } }] },

    a1b: { set: 'ev', on: ['anne', 'baba', 'selin', 'onur'], lines: [
      [N, 'Annen sana uzun uzun bakıyor. İnanmıyor ama bayram arifesinde kavga da çıkarmak istemiyor.', 'a1_yalan'],
      ['anne', 'Simit fırını. Peki. Simitler gelsin de görelim.', 'a1_yalan'],
      [N, 'Kimse konuşmuyor. Onur sessizliği bozmak için simitlerin ne kadar taze olduğunu üçüncü kez anlatıyor.', 'a1_sus'],
      ['baba', 'Bayramdan sonra konuşalım. Söz.', 'a1_anlat'],
      ['selin', 'Tamam. Herkes nefes alsın.', 'a1_anlat'],
      [N, 'Selin masanın altından elini bir an senin dizine koyuyor. Sonra yine Excel dosyasına dönüyor.', 'a1_anlat'],
      ['selin', 'Herkes dinlesin. Düğün dosyası: “Düğün_SON_son3”. Bugün öğlen fotoğrafçı görüşmesi var. Gelecek olan gelsin.'],
      [N, 'Masadaki bütün telefonlar aynı anda titriyor. Aile grubu kaynıyor ve herkes aynı şeyi soruyor.']],
      next: 'g1grup' },

    g1grup: { set: 'ev', on: ['anne'], lines: [
      [N, 'Annen telefonu sana uzatıyor. “Sen hallet” diyor. “Benim parmaklarım titriyor.”'],
      [N, 'Grupta Turgut Dayı, iki teyze, Adana’daki kuzenler ve anneannenin sesli mesaj simgesi var. Herkes bir fırın soruyor.'],
      [N, 'Nermin Teyze aynı soruyu üç kez yazmış; üçüncüsünde soru işaretini unutmuş. Adana’daki kuzenlerden biri yalnızca bir ekmek emojisi atmış.']],
      ipucu: 'Aile grubunda en iyi cevap kısa olandır. Bir de kimseyi kırmayanı.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Aile grubunu idare et.', akis: [
        ['anne', 'Turgut Dayı: Nihat enişte fırın mı açtı? Ortak lazımsa ben varım'],
        ['anne', 'Nermin Teyze: Hangi fırın? Bizim oraya da ekmek getirsin'],
        { secenek: [
          { t: 'Yanlış mesajdı. Babam bayram simidi sipariş etmiş.', y: 1, cevap: [['anne', 'Nermin Teyze: Aaa simit. Bize de iki tane']] },
          { t: 'Bayramda anlatırız, herkese iyi bayramlar!', y: 0, cevap: [['anne', 'Turgut Dayı: Saklanacak şey yok bu ailede. Paylaşmayan kalmasın']] },
          { t: 'Babama sorun, ben bilmiyorum.', y: -1, cevap: [['anne', 'Turgut Dayı: Nihat enişte telefonu açmıyor ama']] }] },
        ['anne', 'Anneannenden bir sesli mesaj geliyor. Kırk saniye. Sadece arka planda bir radyo var'],
        { secenek: [
          { t: 'Anneanne, yanlışlıkla bastın galiba. Bayramın kutlu olsun.', y: 1 },
          { t: 'Sesli mesajı dinlemeden geç.', y: 0 }] },
        ['ben', 'Herkese iyi bayramlar. Konu kapandı.']] },
      choices: [
        { t: 'Aile grubunu idare ettin.', to: 'a2', sonuc: 'iyi', adim: 'a1_ari.grup', guven: { aile: +1 } },
        { t: 'Aile grubu sustu ama konu kapanmadı.', to: 'a2', set: 'g1_grup_acik' }] },

    a2: { set: 'oda', on: ['arda'], lines: [
      [N, 'Kahvaltıdan sonra Arda’nın kapısını çalıyorsun. Kapıda “Rahatsız etmeyin. Turnuva var.” yazan bir kâğıt asılı.'],
      [N, 'Arda on dokuz yaşında, kulaklığı boynunda. Seni görünce telefonunu yastığın altına sokuyor.'],
      ['arda', 'Ne var? Ben fırın falan bilmiyorum, söyleyeyim.'],
      [N, 'Tam o sırada kalorifer borusuna yukarıdan üç kez vuruluyor. Arda kıpkırmızı kesiliyor.'],
      [N, 'Yastığın altındaki telefon titriyor. Ekranda “Defter” adıyla bir mesaj beliriyor: “Balkona çık.”'],
      [N, 'Üst katta Kayalar oturuyor. Babanla Kemal Bey on iki yıldır küs; Kemal Bey’in bir de kızı var: Defne.'],
      [N, 'Arda telefonu yastığın altından çekip ekrana bakıyor, sonra sana. “Komşuluk” diyor. Sesi inandırmaya çalışıyor, inandıramıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Fırını soran mı oldu?', y: 0, cevap: 'Herkes soruyor zaten.' }, { t: '(kaşını kaldır)', y: 0 }] }],
      ipucu: 'Bir kardeşin sırrını bilmek iki şekilde işe yarar: onu korumaya ya da bir gün kullanmaya.',
      choices: [
        { t: '“Git balkona. Ben bir şey görmedim.”', to: 'a2b', set: 'arda_sir' },
        { t: '“Defter ha? Bunu bir köşeye yazıyorum. Lazım olur.”', to: 'a2b', set: 'arda_koz', guven: { koz: +1 } }] },

    a2b: { set: 'oda', on: ['arda'], lines: [
      ['arda', 'Tamam. Borçluyum.', 'arda_sir'],
      [N, 'Arda balkona çıkıyor. Yukarıdan sarkıtılmış bir iple küçük bir sepet iniyor; içinde iki bayram şekeri var.', 'arda_sir'],
      ['arda', 'Ama bil ki ben de bu evde bir şeyler görüyorum. Sen de bir gün bana borçlanacaksın.', 'arda_koz'],
      [N, 'Gülüyorsun ama cevap vermiyorsun. Arda balkona çıkarken dönüp sana bir kez daha bakıyor.', 'arda_koz'],
      [N, 'Öğlene doğru Selin kapıda ayakkabılarını giyiyor. “Fotoğrafçı” diyor. “Moda’daki kafede. Sen de geliyorsun, oy lazım.”']],
      next: 'a3' },

    a3: { set: 'kafe', on: ['selin', 'alaz'], soru: 'Düğünün fotoğrafçısı kim olacak?', lines: [
      [N, 'Moda’da ara sokaktaki kafede iki aday kalmış. İlki Fethi Bey: altmışlarında, otuz iki yıl önce annenle babanın düğününü o çekmiş.'],
      [N, 'Fethi Bey eski albümü açıyor. Her karede baban gözlerini kapatmış. Fethi Bey kahve fincanını tutarken eli titriyor.'],
      [N, 'İkinci aday Alaz. Kurbağalıdere minibüsünden inip koşarak geliyor; elinde yarım simit, boynunda iki makine.'],
      ['alaz', 'Kusura bakmayın! Minibüs Kurbağalıdere’de durdu, şoför simit aldı, ben de aldım, ayıp olmasın diye.'],
      ['alaz', 'Rize. Çay içmem, sormayın.'],
      [N, 'Fethi Bey Alaz’ın makinelerine uzun uzun bakıyor. “Benimki film yakardı” diyor. “Sizinkiler pil yakıyor.” Kimse gülmüyor; Fethi Bey kendi kendine gülüyor.'],
      [N, 'Alaz eskiden bankada kredi dosyası hazırlıyormuş. İstifa edip fotoğrafa geçmiş; annesi hâlâ bankada çalıştığını sanıyormuş.'],
      [N, 'Krem rengi şipşak makinesiyle sizi çekip fotoğrafı Selin’e uzatıyor. Kendine saklamıyor.'],
      ['selin', 'Sözleşmede on dört madde var. On dördüncüsü şu: Fotoğrafçı aile bireyleriyle duygusal ilişkiye girmez.'],
      ['selin', 'Karar senin. Ben iki gecedir uyumadım, benim kararım güvenilmez.']],
      ipucu: 'Bu düğünde kim objektifin arkasında durursa, doksan bir gün boyunca senin de yanında duracak.',
      choices: [
        { t: 'Alaz. Simitli, çaysız, gürültülü. Bu düğüne o lazım.', to: 'a3b', set: 'k1_foto_alaz', guven: { alaz: +1 },
          buyuk: 'Düğünün fotoğrafçısı Alaz oldu. Doksan bir gün boyunca etrafında olacak.' },
        { t: 'Fethi Bey. Annemle babamı o çekti, Selin’i de o çeksin.', to: 'a3b', set: 'k1_foto_fethi', guven: { aile: +1 },
          buyuk: 'Fethi Bey’i seçtin. Alaz onun yanında ikinci makine olarak kaldı.' }] },

    a3b: { set: 'kafe', on: ['selin', 'alaz', 'onur'], lines: [
      [N, 'Alaz yerinden fırlıyor, sonra kendini toplayıp oturuyor. Selin ona on dördüncü maddeyi bir kez daha okuyor.', 'k1_foto_alaz'],
      ['alaz', 'Hiç girmem. Ben makineyle evliyim.', 'k1_foto_alaz'],
      ['alaz', 'İki makineyle. Çok eşlilik ama yasal.', 'k1_foto_alaz'],
      [N, 'Fethi Bey sözleşmeyi imzalıyor ve titreyen eliyle Alaz’ın omzuna dokunuyor. “Benim elim artık tutmuyor” diyor. “İkinci makine sen ol. Asıl kareleri sen alırsın.”', 'k1_foto_fethi'],
      [N, 'Alaz biraz bozulmuş ama gülüyor. “Usta ne derse” diyor ve sana omuz silkiyor.', 'k1_foto_fethi'],
      [N, 'Onur kafeye giriyor. Burnunu siliyor, Selin’in yanına oturuyor ve sana dönüyor.'],
      ['onur', 'Bu arada efendim, iyi haber. Kardeşim Ege dönüyor.'],
      ['onur', 'Düğünde müzik onda. Biliyorsunuz değil mi, Ege’yi?'],
      [N, 'Yedi yıl önce Ege Berlin’e gitti. Son mesajına cevap vermedin; altında hâlâ “Görüldü” yazıyor.'],
      [N, 'Selin tablosuna bir satır ekliyor: “Müzik: Ege. Durum:” ve yanını boş bırakıyor. Alaz önce sana, sonra o boş hücreye bakıyor.'],
      [N, 'Kafenin hoparlöründe eski bir şarkı çalıyor. Kimse fark etmiyor; sen ediyorsun. Yedi yıl önce Ege bu şarkıyı bir kasete üç kez üst üste kaydetmişti.']],
      ipucu: 'Bir isim yedi yıl sonra masaya düştü. Herkes senin yüzüne bakıyor.',
      choices: [
        { t: 'Selin’e dön: “Bunu biliyordun, değil mi?”', to: 'a4', set: 'a3_selin_sor', guven: { selin: -1 } },
        { t: '“Güzel. Müzik iyi ellerde.” Başka bir şey deme.', to: 'a4', set: 'a3_umursama' },
        { t: 'Alaz’a dön: “Bir fotoğraf daha çeker misin? Bu sefer bana.”', to: 'a4', set: 'a3_alaz_foto', guven: { alaz: +1 } }] },

    a4: { set: 'sokak', on: ['selin', 'alaz?a3_alaz_foto'], lines: [
      [N, 'Selin bir an duruyor. “Ege bana yazdı” diyor. “Sana yazamadığını söyledi.” Sonra kalem kapağını dişlerinin arasına alıyor.', 'a3_selin_sor'],
      [N, 'Kimse üstüne gelmiyor. Selin tablosunu kapatıyor ama kalem kapağını çiğnemeye başlıyor. Stres olunca hep böyle yapar.', 'a3_umursama'],
      [N, 'Alaz makineyi kaldırıyor, deklanşöre basıyor ve fotoğrafı sana uzatıyor. Fotoğraf yavaş yavaş beliriyor: kafenin camında sen, arkanda Moda yokuşu.', 'a3_alaz_foto'],
      ['alaz', 'Kendime saklamam ama bunu bir kere düşündüm, söyleyeyim.', 'a3_alaz_foto'],
      [N, 'Eve dönerken Selin Moda yokuşunda yavaşlıyor. “Annemle babam bu bayramı kavgasız geçirsin” diyor. “Doksan bir gün. Bir tablo yapsam olmaz bu.”'],
      [N, 'Selin taksi çevirmeye gidince Alaz kafenin kapısında yanına geliyor. Makinelerden birini omzundan indirmiş, ötekini hâlâ elinde tutuyor.']],
      next: 'a4b' },

    a4b: { set: 'sokak', on: ['alaz'], lines: [
      ['alaz', 'Bir şey soracağım. Ablan hep böyle mi? Tablo, madde, renkli kalem?'],
      [N, 'Cevap vermene fırsat bırakmadan gülüyor. Bankadayken onun gibi müdürleri olduğunu, hepsinin aynı mavi kalemi kullandığını anlatıyor.'],
      ['alaz', 'Annem hâlâ komşulara bankada çalıştığımı söylüyor. Ben de düzeltmiyorum. Bazı yalanlar annelerin hakkıdır.'],
      [N, 'Minibüs köşeden dönüyor. Alaz el kaldırıyor ama minibüs durmadan geçip gidiyor; Alaz arkasından bakakalıyor.'],
      ['alaz', 'Bu benim hayatım işte. Bir sonrakine binerim. Sizin evde bir aile portresi çekmem lazım; ablan listeye yazdı. Hangi gün iyi olur?'],
      [N, 'Selin taksinin camından sana el ediyor. Taksimetre çoktan açılmış.']],
      ipucu: 'Alaz evinize bir gün gelecek. O günü sen seçiyorsun.',
      choices: [
        { t: '“Bayramın ilk günü. Anneannemde, Kuzguncuk’ta. Herkes orada olur.”', to: 'a4c', set: 'a4_alaz_bayram', guven: { alaz: +1 } },
        { t: '“Selin’e sor, onun tablosunda yazıyordur.”', to: 'a4c', set: 'a4_alaz_selin', guven: { selin: +1 } }] },

    a4c: { set: 'ev', on: ['anne'], lines: [
      [N, 'Alaz telefonuna bir not alıyor, sonra notu silip kâğıda yazıyor. “Telefona güvenmem” diyor. “Bir kere yanlış gruba fotoğraf attım.”', 'a4_alaz_bayram'],
      [N, 'Alaz gülüyor. “Ablana sorarsam bana bir form doldurtur” diyor ve bir sonraki minibüse koşuyor.', 'a4_alaz_selin'],
      [N, 'Akşam ezanından sonra baban erkenden yatıyor. Annen salonda dolma sarıyor, bir yandan da gruba dört dakikalık sesli mesaj atıyor: “Nihat’ın telefonu bozuk, kimse bir şey sormasın.”'],
      [N, 'Yanına oturup sen de yaprak sarmaya başlıyorsun. Annen senin sardıklarını tek tek açıp yeniden sarıyor ama bir şey demiyor.'],
      [N, 'Annen tencerenin dibine birkaç dilim domates diziyor, anneannenden öğrendiği gibi. “Dibi tutmasın” diyor. Otuz iki yıldır her bayram aynı cümle.'],
      ['anne', 'Baban otuz iki yıldır bana yalan söylemedi. Bu yaşta mı başlayacak?'],
      [N, 'Annen yaprağı tencereye diziyor. Cevap bekliyor gibi değil; yalnızca söylemek istemiş.']],
      next: 'g1ara' },

    g1ara: { set: 'ev', mood: 'gece', lines: [
      [N, 'Gece yarısına doğru salon karanlık. Herkes uyudu. Baban “fırın falan yok” diyor ama insan bir sırrın bütün izlerini silemez.'],
      [N, 'Buzdolabının motoru bir çalışıp bir susuyor. Koridorda babanın terlikleri her zamanki gibi kapıya dönük değil; ters bırakılmış, aceleyle.']],
      ipucu: 'Un her yere yapışır. Saklanan şey de çoğu zaman göz önünde, duvarın dibinde durur.',
      oyun: { tur: 'ara', soru: 'Babanın sırrı salonda nerede iz bırakmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'korkuluk', ad: 'Asılı spatula', t: 'Asılı spatulanın sapında beyaz bir leke var. Parmağını sürünce anlıyorsun: un. Baban sabah burada durmuş.' },
          { yer: 'perde', ad: 'Tuğla duvarın dibi', t: 'Tuğla duvarın dibinde, tezgâhın köşesinde babanın tavla kutusu duruyor. İçinde ne zar var ne pul; bir anahtar ve pamuklu bir önlük var.' },
          { yer: 'balkon_kapi', ad: 'Davlumbaz', bos: true, t: 'Davlumbaz tıkırdıyor. Annen yirmi yıldır tamir edilmesini istiyor, baban yirmi yıldır “hafta sonu” diyor.' },
          { yer: 'hali', ad: 'Mutfak adası', bos: true, t: 'Adanın altında Arda’nın çocukluğundan kalma bir lego parçası. Basmadan geçmeyi yıllar önce öğrendin.' },
          { yer: 'gunes', ad: 'Ocaktaki tencere', bos: true, t: 'Tencerede yarın için ıslatılmış nohut var. Annen bayram için yeni bir tencere istiyor; bütçe yok.' }],
        sonucMetni: { tamam: 'Un ve bir anahtar. Demek fırın diye bir şey varmış.', eksik: 'Yatak odasından bir öksürük geliyor. Salon sırrını saklıyor.' } },
      choices: [
        { t: 'Babanın izlerini buldun.', to: 'a5', sonuc: 'tamam', adim: 'a1_ari.iz', set: 'g1_iz' },
        { t: 'Salonda bir şey bulamadın.', to: 'a5', set: 'g1_iz_yok' }] },

    a5: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Saat sıfır kırkta telefonun titriyor. Aile grubuna anneannenden bir sesli mesaj düşmüş.'],
      [N, 'Kulağına götürüyorsun. Anneannen birine konuşuyor, belli ki gruba değil.'],
      ['anneanne', 'Cemil Bey oğlum. Emlakçı Cemil Bey, sen misin?'],
      ['anneanne', 'Evi bayramdan sonra gösterelim. Pazartesi.'],
      ['anneanne', 'Benim gözüm artık o merdivenleri görmüyor oğlum. Bir de Turgut sıkıştırıyor.'],
      [N, 'Mesaj on saniye sonra kendiliğinden kesiliyor. Grupta kimse çevrim içi değil. Şimdilik bunu duyan tek kişi sensin.'],
      [N, 'Kuzguncuk’taki mavi ahşap ev. Yedi yaşında merdiveninde dizini yardığın, dedenin gitarının durduğu ev.'],
      [N, 'Ekranı kapatıyorsun, sonra yeniden açıyorsun. Mesajın altındaki ses dalgası hâlâ orada, gri; dinlendi ama cevapsız.']],
      ipucu: 'Gecenin bu saatinde kimi arayacağın, yarın kimin yanında duracağını belirler.',
      choices: [
        { t: 'Anneanneni ara.', to: 'a5b', set: 'anneanne_ara', guven: { aile: +1 } },
        { t: 'Selin’e yaz: “Anneannemin mesajını duydun mu?”', to: 'a5b', set: 'selin_yaz', guven: { selin: +1 } },
        { t: 'Telefonu kapat. Sabah bakarsın.', to: 'a5b', set: 'sabahi_bekle' }] },

    a5b: { set: 'ev', mood: 'gece', on: ['baba'], lines: [
      [N, 'Anneannen üçüncü çalışta açıyor. “Uyumadın mı kuzum?” diyor. “Yanlış yere gitti o. Silsene sen onu, ben bilmem.” Mesajı siliyorsun.', 'anneanne_ara'],
      [N, 'Selin iki dakika sonra cevap yazıyor: “Duydum. Bayramda gideriz. Kimseye söyleme. Ben bir tablo yaparım.”', 'selin_yaz'],
      [N, 'Telefonu ters çevirip yatıyorsun ama uyku gelmiyor.', 'sabahi_bekle'],
      [N, 'Saat dördü on geçe koridorda ayak sesleri duyuluyor. Kapı yavaşça açılıp kapanıyor.'],
      [N, 'Pencereden bakınca babanı görüyorsun. Pazar kravatını takmış, elinde bir poşet, Moda’ya doğru yürüyor.']],
      next: 'a6' },

    a6: { set: 'sokak', mood: 'gece', on: ['baba'], lines: [
      [N, 'Ayakkabılarını giyip peşinden çıkıyorsun. Sokak lambaları sarı, kaldırımlar ıslak. Baban iki sokak sonra bir kepengin önünde duruyor.'],
      [N, 'Kepengin üstünde soluk harflerle bir tabela var: “Karaca Fırını, kuruluş 1958.” Dedenin, Zafer Karaca’nın fırını. Kırk yıl önce kapanmıştı.'],
      [N, 'Baban anahtarı çıkarırken arkasını dönüyor ve seni görüyor.', 'g1_iz'],
      [N, 'Baban kepengi kaldırırken arkasını dönüp seni görüyor.', '!g1_iz'],
      ['baba', 'Gel. Madem geldin, gel. Üşüme orada.'],
      [N, 'Köşede bir simitçi tablasını kuruyor. Babanı görünce elini kaldırıyor; baban da kaldırıyor. Demek her sabah görüşüyorlar.'],
      [N, 'Kepengin altından eğilip içeri giriyorsunuz. Baban ışığı yakmadan önce bir an duruyor, elini duvarda bir yere koyuyor.'],
      ['baba', 'Babam burada elini duvara koyardı. Ben de koyuyorum. Ne işe yarıyor bilmiyorum.']],
      next: 'a7' },

    a7: { set: 'sokak', mood: 'safak', on: ['baba'], lines: [
      [N, 'İçerisi sıcak. Duvarda dedenin nakışlı önlüğü asılı; köşesi yanık, cebinde “Zafer” yazıyor.'],
      [N, 'Tezgâhın başında yetmişlik bir adam hamur yoğuruyor: Rıza Usta. Dedenin çırağıymış. Seni görünce yalnızca başını sallıyor.'],
      [N, 'Rıza Usta’nın tek bir kuralı var: “Hamura kızma. Hamur kızgın eli bilir.” Bunu söyleyip un serpiyor.'],
      ['baba', 'Emekli olduğum gün buradan geçtim. Kepengin üstünde kiralık yazıyordu.'],
      ['baba', 'Yarısı burada. Yarısı Selin’in salon kaporasında.'],
      [N, 'Çekmecede bir defter duruyor. İlk sayfada babanın yazısı: “Selin’in salon kaporası. Dokunma.”'],
      ['baba', 'Kendi babam bu fırında öldü, biliyor musun? Ben de bankada ölmek istemedim.'],
      [N, 'Baban başka bir şey demiyor. Önlüğün yanık köşesini parmaklarıyla düzeltiyor.'],
      [N, 'Rıza Usta bir hamur parçasını tezgâhın üstünde sana doğru itiyor ve sana bakıyor.'],
      [N, 'Dışarıda sabah ezanı okunuyor. Rıza Usta hamuru çevirmeyi bir an bırakıp dinliyor, sonra kaldığı yerden devam ediyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Neden söylemedin?', y: 0, cevap: 'Söyleyecektim. Hep yarın diyordum.' }, { t: '(sus)', y: 0 }] }],
      ipucu: 'Babanın en çok neye ihtiyacı var: bir sırdaşa mı, bir yardımcıya mı, yoksa birinin ona “söyle” demesine mi?',
      choices: [
        { t: 'Kollarını sıva ve hamura gir.', to: 'a7b', set: 'g1_hamur', adim: 'a1_ari.firin', guven: { aile: +1 } },
        { t: '“Baba, bunu anneme sen söyleyeceksin. Bayramdan önce.”', to: 'a7b', set: 'a7_soz', guven: { aile: +1 } },
        { t: '“Kimseye söylemem. Ama bu sır uzun sürmez.”', to: 'a7b', set: 'a7_sir' }] },

    a7b: { set: 'sokak', mood: 'safak', on: ['baba'], lines: [
      [N, 'Hamur parmaklarına yapışıyor. Rıza Usta elini tutup gösteriyor: avuç içiyle bastır, katla, çevir. Baban gülüyor; bu sefer sesli.', 'g1_hamur'],
      [N, 'Baban başını sallıyor. “Bayramın ikinci günü” diyor. “Hamur da bekler, annen de bekler. Ama ben daha fazla beklemem.”', 'a7_soz'],
      [N, 'Baban bıyığının altından gülümsüyor. “Bu evde hiçbir sır uzun sürmez” diyor. “Bizim aile grubu var.”', 'a7_sir'],
      [N, 'Altıda fırından ilk tepsi çıkıyor. Rıza Usta’nın yüzü ilk kez gülüyor: “Kabardı. Kırk yıl sonra ilk kez kabardı.”'],
      [N, 'Annenin dün gece buzdolabına koyduğu çiğ baklava tepsisi de raflardan birinde duruyor. Baban onu da gizlice getirmiş ve baklava şimdi altın gibi pişmiş.', 'k1_baba_soyle'],
      [N, 'Telefonun titriyor. Yazan numaranın profil fotoğrafı eski bir kaset.'],
      [N, 'Ege’den bir mesaj geliyor: “Uçağa biniyorum. Hâlâ Görüldü mü atıyorsun?”']],
      ipucu: 'Yedi yıl önce bir mesajı cevapsız bıraktın. Şimdi aynı ekran yine önünde.',
      choices: [
        { t: 'Yaz: “Hoş geldin. Lokum getirme, hâlâ sevmiyorum.”', to: 'a8', set: 'a8_ege_yaz', guven: { ege: +1 } },
        { t: 'Mesajı aç ve cevap verme. Yine Görüldü.', to: 'a8', set: 'g1_gorudu', guven: { ege: -1 } },
        { t: 'Ekranı kapat ve babana dön: “Bir tepsi daha var mı?”', to: 'a8', set: 'a8_baba', guven: { aile: +1 } }] },

    a8: { set: 'sokak', mood: 'safak', on: ['baba'], lines: [
      [N, 'Ekranda “Yazıyor…” yazıyor, sonra kayboluyor, sonra yine çıkıyor. Ege’den tek kelime geliyor: “Getirdim.”', 'a8_ege_yaz'],
      [N, 'Mesajın altında iki mavi tik beliriyor. Bir dakika sonra Ege’nin profil fotoğrafı değişiyor: kaset gidiyor, yerine boş bir gri daire geliyor.', 'g1_gorudu'],
      [N, 'Baban sana ikinci tepsiyi uzatıyor. Telefon cebinde iki kez daha titriyor ama bakmıyorsun.', 'a8_baba'],
      [N, 'Eve dönerken baban bayram ekmeğini kâğıda sarıp koltuğunun altına alıyor. Bıyığında un, kaşında un.'],
      [N, 'Yolda iki kişi babana “Kolay gelsin usta” diyor. Baban ikisine de başıyla selam veriyor; birinin adını bile biliyor.'],
      [N, 'Apartmanın kapısında annen bekliyor. Elinde cam bezi, gözü babanın koltuğunun altındaki kâğıtta.']],
      next: 'a9' },

    a9: { set: 'apartman', on: ['anne', 'baba'], lines: [
      [N, 'Saat yedi. Merdiven boşluğunda üst kattan bir plak sesi geliyor; Kayalar’ın kızı yine erkenden kalkmış.'],
      [N, 'Plak bir an takılıyor, sonra aynı yerden yine başlıyor. Yukarıdan Kemal Bey’in “Defne, sabahın yedisi!” diye seslendiği duyuluyor.'],
      ['anne', 'Ayakkabılarına un bulaşmış, değil mi? Biliyorum.', 'k1_baba_ort'],
      ['anne', 'İki aydır biliyorum. Saçı fırın kokuyor.', 'k1_baba_ort'],
      ['anne', 'Bayram sabahı ekmek kuyruğuna mı girdiniz? Saat dörtte?', 'k1_baba_soyle'],
      [N, 'Baban kâğıdı açıyor. Ekmek hâlâ sıcak, kabuğu çatlamış. Annen ekmeğe bakıyor, sonra babanın kaşındaki una.'],
      ['baba', 'Gülten, içeride anlatayım. Merdivende olmaz.'],
      [N, 'Annen kenara çekilmiyor. Gözünü sana çeviriyor; sen de oradaydın ve bunu biliyor.']],
      ipucu: 'Bu kapının önünde ne dersen annen onu bayram boyunca hatırlayacak.',
      choices: [
        { t: '“Anne, ben de oradaydım. Bir dinle, sonra kız.”', to: 'a9b', set: 'a9_yanindaydim', guven: { aile: +1 } },
        { t: 'Ekmeği babandan al, “Ben çayı koyuyorum” deyip içeri geç.', to: 'a9b', set: 'a9_kac' }] },

    a9b: { set: 'apartman', on: ['anne', 'baba'], son: true, lines: [
      [N, 'Annen derin bir nefes alıyor ve kenara çekiliyor. Ekmeği babanın elinden alıp kokluyor ama hiçbir şey söylemiyor.', 'a9_yanindaydim'],
      [N, 'Mutfakta çaydanlığı ocağa koyuyorsun. Arkandan kapının kapandığını, sonra annenle babanın yatak odasına geçtiğini duyuyorsun.', 'a9_kac'],
      [N, 'Yarım saat sonra annen mutfağa giriyor ve ekmekten bir dilim kesiyor. Yiyor. Bir dilim daha kesiyor.'],
      [N, 'Baban mutfak kapısında duruyor, içeri girmiyor. Annen ekmeğin kabuğundan bir parça koparıp ona uzatıyor; baban alıyor.'],
      ['anne', 'Bayramdan sonra konuşacağız. Hepimiz.'],
      [N, 'Buzdolabındaki kâğıda bir satır eklenmiş. Annenin yazısıyla: “Bayram. Sakin ol, Gülten.”']],
      gelecek: 'Bayramın ilk günü Kuzguncuk’taki evin parmaklığına kırmızı bir levha asılmış olacak. Ve Ege yedi yıl sonra o evin kapısından girecek.' }
  }
};
