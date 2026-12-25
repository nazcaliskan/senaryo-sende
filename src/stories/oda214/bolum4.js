import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 4: "Sabaha Karşı"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/ODA214_KANON.md
// Haydar Bey (Ekin'in babası) gece üçten beri danışmada; gazete kupürü, bal kavanozu, Huzur Pansiyon. Moda: Sabah Fırını (1974),
// Remzi Usta, kedi Hamur, takvimde "E.", arka oda (kitap, notlar, duvardaki liste). Pazartesi gecesi Ekin fırına bir zarf bırakacak.
// İskelede Haydar Bey martılara simit atar. Gece 03:17: oyuncunun sabah fırın kapısındaki fotoğrafı, köşede pembe bir bulanıklık.
// Son: pazartesi 09:10 Haydar Bey öğrenci işlerinden arar.
// Mekânlar: apartman (danışma), sokak (Moda), kafe (fırının içi), iskele, oda.
// Okunan önceki bayraklar: k2_baba_yazma / _ekin / _ben, k2_dm_oyna (g2_dm_oyna), k3_fis_ilgaz / _sarp / _sakla, k3_denetim_ort / _dogru.
// Büyük kararlar: k4_haydar_dogru / k4_haydar_ort / k4_haydar_yarim (d0), k4_iz_ilgaz / k4_iz_birak / k4_iz_yalanla (d7).
// Sonraki bölümün okuduğu küçük bayrak: g4_not_baba / g4_not_profesor / g4_not_burada (Ekin'e bırakılan not; 6. bölüm mektubu).
// Genişletme (2026-12): g4tas Moda yokuşunda kahvecinin basamağında pembe taş (g4_tas_cep / _seslen -> g4tas2 / _birak -> d8b)
//   · g4otobus kampüs otobüsünde pasta kutusu (g4_pasta_teyze / _ayak / _bak -> d6).

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  gorevler: [
    { id: 'o4_iz', ad: 'Sabah Fırını', alt: 'Moda’da gece çalışan bir fırın. Kapısında kim olduğunu kanıtlaman gerekecek.',
      adimlar: [{ id: 'remzi', ad: 'Remzi Usta’yı ikna et' }, { id: 'oda', ad: 'Arka odaya bak' }, { id: 'haydar', ad: 'İskelede Haydar Bey’i dinle' }],
      gerek: 2,
      odul: { guven: { ekin: +1 }, not: 'Ekin bir yerden duydu: biri onu arıyor ama kimseye söylemiyor.' } }],
  onceki: [
    ['Ekin’in babasına kendi adınla yazdın. Seni arayıp “kapıda karşılar mısın” dedi.', 'k2_baba_ben'],
    ['Ekin’in babasına Ekin’in ağzından “iyiyim” yazdın.', 'k2_baba_ekin'],
    ['Ekin’in babasına cevap yazmadın.', 'k2_baba_yazma'],
    ['Ekin’in montunda bir fırın fişi buldun: Sabah Fırını, Moda. Ilgaz’la paylaştın.', 'k3_fis_ilgaz'],
    ['Ekin’in montunda bir fırın fişi buldun: Sabah Fırını, Moda. Sarp’la paylaştın.', 'k3_fis_sarp'],
    ['Ekin’in montunda bir fırın fişi buldun: Sabah Fırını, Moda. Kimseye söylemedin.', 'k3_fis_sakla'],
    ['Denetimde Ekin için yalan söyledin. Bir haftan var.', 'k3_denetim_ort'],
    ['Denetimde doğruyu söyledin. Ekin’in yatağı için on günlük süre başladı.', 'k3_denetim_dogru']],
  nodes: {
    g4soguk: { set: 'iskele', mood: 'safak', soguk: true, lines: [
      [N, 'Kadıköy iskelesinde, sabahın ilk ışığında, takım elbiseli yaşlı bir adam martılara simit atıyor. Her simidi üçe bölüp öyle atıyor.'],
      [N, 'Ayağının dibinde bir fırın poşeti var; içinde sığmayan bir şey.'],
      [N, 'Ama bu sabaha gelmeden önce bir danışma, bir pasta kutusu ve cevap bekleyen tek bir soru var.']],
      next: 'd0' },

    d0: { set: 'apartman', mood: 'safak', on: ['haydar', 'nurten'], bolum: 'Bölüm 4 · Sabaha Karşı', soru: 'Haydar Bey’e ne diyeceksin?', lines: [
      ['haydar', 'Evladım, telefonda konuştuğumuz. Sen yazmıştın. Ekin’i getirmedin mi?', 'k2_baba_ben'],
      ['haydar', 'Bana yazdı, “iyiyim baba” dedi. Ama sesini duymadım. Telefonu yine kapalı. Ekin nerede?', 'k2_baba_ekin'],
      ['haydar', 'Kimse bir şey söylemiyor. Müdür bey “bilmiyorum” diyor. Ekin nerede?', 'k2_baba_yazma'],
      [N, 'Ceketinin iç cebinden katlanmış, sararmış bir gazete kupürü çıkarıyor: “Köyümüzün Gururuna Tam Burs.” Fotoğrafta saçı uzun, gülen bir Ekin.'],
      [N, 'Kupürün yanından bir kavanoz bal çıkıyor. Kapağına bir bez bağlanmış.'],
      ['haydar', 'Annesi yolladı. Hastaneden çıktı çıkalı mutfağa giriyor. Pastayı da o yaptı. Doğum günü yarın.'],
      [N, 'Nurten Abla camın arkasından sana bakıyor. Gözleri “sen bilirsin” diyor.'],
      [N, 'Aynadaki not aklında: “Babam gelirse ona iyi olduğumu söyle. Gerisini söyleme.” Elinde de bir fırın fişi.']],
      ipucu: 'Ekin senden bir şey istedi. Babası başka bir şey istiyor. İkisi aynı anda olmuyor.',
      choices: [
        { t: '“Ekin Moda’da bir fırında çalışıyor. Gece vardiyası. Ben de yeni öğrendim.”', to: 'd0b', set: 'k4_haydar_dogru', guven: { ekin: -1 },
          buyuk: 'Haydar Bey’e Ekin’in fırında çalıştığını söyledin.' },
        { t: '“Ekin iyi. Laboratuvarda gece projesi var, birkaç gün dışarıda kalıyor.”', to: 'd0b', set: 'k4_haydar_ort', guven: { ekin: +1 },
          buyuk: 'Haydar Bey’e Ekin’in notunda istediği yalanı söyledin.' },
        { t: '“Ekin iyi. Ama size kendisi anlatmalı. Bana birkaç gün verin.”', to: 'd0b', set: 'k4_haydar_yarim', guven: { ekin: +1, nurten: +1 },
          buyuk: 'Haydar Bey’e ne yalan söyledin ne de her şeyi. “Kendisi anlatmalı” dedin.' }] },

    d0b: { set: 'apartman', mood: 'safak', on: ['haydar', 'nurten'], soru: 'Haydar Bey nerede kalacak?', lines: [
      [N, 'Haydar Bey bir süre konuşmuyor. “Fırın” diyor sonra. “Burs var ama. Burs yatıyor, her ay söylüyor.” Kutuyu koltuğa bırakıp ellerine bakıyor.', 'k4_haydar_dogru'],
      ['haydar', 'Ben de gençken fırında çalıştım. Utanılacak iş değil. Ama neden bana söylemedi?', 'k4_haydar_dogru'],
      [N, 'Haydar Bey’in yüzü bir anda aydınlanıyor. “Laboratuvar” diyor. “Doktor olacak benim evladım.” Gülüyor, bıyığının altından. Nurten Abla camın arkasında gözlerini kapatıyor.', 'k4_haydar_ort'],
      [N, 'Haydar Bey kaşlarını çatıyor. “Kendisi mi anlatacak? Ne anlatacak?” Sonra derin bir nefes alıyor. “Peki. Ben beklemeyi bilirim. Tarlada her şey beklemekle olur.”', 'k4_haydar_yarim'],
      [N, 'Nurten Abla camı aralıyor. “Haydar Bey, burada sabaha kadar oturdunuz” diyor. “Yatacak bir yeriniz var mı?”'],
      ['haydar', 'İskelenin arkasında bir pansiyon var, Huzur Pansiyon. Bir hafta tuttum. Ekin’i görmeden dönmem.']],
      ipucu: 'Bu adam bu şehirde kimseyi tanımıyor. Seni tanıyor.',
      choices: [
        { t: '“Sizi pansiyona ben bırakayım.”', to: 'd1', set: 'd0b_birak', guven: { ekin: +1 } },
        { t: 'Ona bir taksi çağır, numaranı ver.', to: 'd1', set: 'd0b_taksi' },
        { t: 'Nurten Abla’ya bak: “Abla, siz bir çay verin. Ben bir yere gitmem lazım.”', to: 'd1', set: 'd0b_nurten', guven: { nurten: +1 } }] },

    d1: { set: 'sokak', mood: 'safak', on: ['ilgaz?k3_fis_ilgaz', 'sarp?k3_fis_sarp'], soru: 'Yolda ne konuşacaksınız?', lines: [
      [N, 'Haydar Bey’i iskelenin arkasındaki pansiyonun kapısına kadar götürüyorsun. Kapıda dönüp pasta kutusunu sana uzatıyor: “Sende dursun. Ekin gelince keseriz.”', 'd0b_birak'],
      [N, 'Taksi gelince Haydar Bey pasta kutusunu sana uzatıyor: “Sende dursun. Ekin gelince keseriz.” Numaranı kâğıda yazıp ceket cebine koyuyor.', 'd0b_taksi'],
      [N, 'Nurten Abla Haydar Bey’e çay koyuyor. Haydar Bey pasta kutusunu sana uzatıyor: “Sende dursun. Ekin gelince keseriz.”', 'd0b_nurten'],
      [N, 'Saat yedi. Ilgaz Kadıköy’de, durağın önünde seni bekliyor. Atkısını iki kere dolamış, elinde iki çay.', 'k3_fis_ilgaz'],
      [N, 'Saat yedi. Sarp Kadıköy’de, durağın önünde, güneş gözlüğüyle bekliyor. Kampüste değilken kimse onu tanımıyor; bunu sevdiği belli.', 'k3_fis_sarp'],
      [N, 'Saat yedi. Kadıköy’e yalnız iniyorsun. Moda yokuşu boş, yalnızca çöp kamyonu ve birkaç köpek.', 'k3_fis_sakla'],
      ['ilgaz', 'Ben bir yıldır İstanbul’dayım ve Moda’ya hiç gelmedim. Annem duysa “ne yaptın bir yıl” der.', 'k3_fis_ilgaz'],
      ['sarp', 'Babam beni küçükken bu çarşıda kaybetmişti. Bir saat sonra balıkçının önünde buldu. Ben balıkları sayıyormuşum.', 'k3_fis_sarp'],
      [N, 'Pasta kutusu kolunun altında. Sokakların çoğu daha uyanmamış.', 'k3_fis_sakla']],
      ipucu: 'Fırının kapısına kiminle, nasıl vardığın, Ekin’e kadar gidecek.',
      choices: [
        { t: '“Ekin’i bulursak ne diyeceğiz?”', to: 'd1b', set: 'd1_ne' },
        { t: '“Sağ ol. Yalnız gelemezdim.”', to: 'd1b', set: 'd1_sagol', if: '!k3_fis_sakla', guven: { ilgaz: +1, sarp: +1 } },
        { t: 'Bir şey deme. Yokuşu çık.', to: 'd1b', set: 'd1_sus' }] },

    d1b: { set: 'sokak', mood: 'safak', on: ['ilgaz?k3_fis_ilgaz', 'sarp?k3_fis_sarp'], lines: [
      ['ilgaz', 'Hiçbir şey. Bakarız sadece. Bazen insan bakılmak ister.', 'k3_fis_ilgaz'],
      ['sarp', 'Ben radyoda her gece birine bir şey diyorum. Yüzüne ilk kez diyeceğim. Bilmiyorum.', 'k3_fis_sarp'],
      [N, 'Ne diyeceğini sen de bilmiyorsun. Yokuş daralıyor.', 'k3_fis_sakla'],
      [N, 'Karşı kaldırımdaki bir kahvecinin camında, tezgâhın arkasında biri telefonunu kaldırıp bir şey çekiyor. Pembe bir kılıf bir an parlıyor, sonra kepengin gölgesinde kayboluyor.'],
      [N, 'Sokağın köşesinde küçük, eski bir dükkân. Tabelası solmuş: “Sabah Fırını. 1974.” Kepenk yarıya kadar inik, içeriden ışık ve sıcak ekmek kokusu taşıyor.'],
      [N, 'Vitrinin önünde tombul, beyaz bir kedi oturuyor. Üstü un içinde. Seni görünce kalkmıyor, sadece kuyruğunu bir kez sallıyor.'],
      [N, 'Kepengin altından eğilip giriyorsun. Tezgâhın arkasında beyaz önlüklü, kır bıyıklı bir usta hamurdan başını kaldırıyor.']],
      next: 'd2' },

    d2: { set: 'kafe', mood: 'safak', on: ['remzi'], lines: [
      ['remzi', 'Daha açmadık. Ekmek altıda biter, yedide yenisi çıkar. Sen ekmek almaya gelmedin.'],
      [N, 'Sesi sert değil; bir şeyi çok uzun süre beklemiş birinin sesi. Ellerini önlüğüne siliyor.'],
      ['remzi', 'Bu hafta üç kişi geldi. Biri gazeteci, biri “akrabayım” dedi, biri de hiçbir şey demedi, sadece fotoğraf çekti. Sen kimsin?'],
      [N, 'Duvardaki takvimde her günün altına kurşun kalemle küçük bir “E.” yazılmış. Pazartesiden sonra yazılmamış.']],
      ipucu: 'Bu adam Ekin’i korumak için kapıyı kapatıyor. Kapıyı açacak şey, yalnızca Ekin’i gerçekten tanıyanın bildiği bir şey.',
      oyun: { tur: 'kanit', kim: 'remzi', soru: 'Remzi Usta’ya ne gösteriyorsun?', esyalar: [
        { id: 'profesor', ad: 'Profesör’ün fotoğrafı', t: 'Telefonunda pervazdaki kaktüs, şapkası yamuk.', sonuc: 'dogru', tepki: 'Remzi Usta fotoğrafa uzun uzun bakıyor. “Profesör” diyor. “Bunu bilen doğru kişidir. Öyle dedi.”' },
        { id: 'fis', delil: 'firin_fis', sonuc: 'yanlis', tepki: 'Remzi Usta fişi tanıyor. “Bunu ben yazdım” diyor. “Ama bunu bir cepten herkes alabilir.”' },
        { id: 'pasta', ad: 'Pasta kutusu', t: 'Üstünde “Doktor Ekin’e” yazıyor.', sonuc: 'yanlis', tepki: 'Remzi Usta kutuya bakıyor ve yüzü değişiyor. “Babası mı geldi?” diye soruyor. “Kapıyı kapatmam lazım.”' },
        { id: 'simit', ad: 'Cebindeki yarım simit', t: 'Ilgaz’dan kalma.', sonuc: 'komik', tepki: 'Remzi Usta simide bakıp burnundan gülüyor. “Bizim değil bu” diyor. “Bizimki daha çıtır.”' }],
        sonucMetni: { dogru: 'Remzi Usta kepengi arkandan indiriyor. “Gel” diyor. “Hamur, sen de gel.”', yanlis: 'Remzi Usta başını iki yana sallıyor ama seni kovmuyor.', komik: 'Remzi Usta gülüyor. Bu da bir şey.' } },
      choices: [
        { t: 'Remzi Usta sana güvendi.', to: 'd2b', sonuc: 'dogru', set: 'd2_guven', adim: 'o4_iz.remzi' },
        { t: 'Remzi Usta’yı yarı yarıya ikna ettin.', to: 'd2b', set: 'd2_yarim' }] },

    d2b: { set: 'kafe', mood: 'safak', on: ['remzi'], soru: 'Remzi Usta’ya ne soracaksın?', lines: [
      [N, 'Remzi Usta seni tezgâhın arkasına alıyor. Vitrindeki beyaz kedi, adı Hamur’muş, peşinizden gelip un çuvalının üstüne kıvrılıyor.', 'd2_guven'],
      [N, 'Remzi Usta bir süre seni süzüyor. “Ekin’in yüzü sende bir yerde var” diyor sonunda. “Yorgunluğu. Gel bakalım.” Vitrindeki beyaz kedi de peşinizden geliyor; adı Hamur’muş.', 'd2_yarim'],
      ['remzi', 'Nisandan beri burada. Gece yarısı gelir, altıda çıkar. Elleri hızlıdır. Hamuru dinler, acele etmez.'],
      ['remzi', 'Gittiği gece buraya geldi. İki gece arka odada, un çuvallarının arasında uyudu. Sonra başka bir yere geçti. Güvende. Nerede olduğunu ben de bilmiyorum, bilmek de istemiyorum.'],
      [N, 'Tezgâhta soğumaya bırakılmış simitlerin buharı yükseliyor. Remzi Usta birini kâğıda sarıp sana uzatıyor.']],
      ipucu: 'Remzi Usta her şeyi anlatmıyor. Sorduğun şey, sana neyi göstereceğini belirleyecek.',
      choices: [
        { t: '“Ona bir şey iletebilir misiniz?”', to: 'd3', set: 'd2b_ilet', guven: { ekin: +1 } },
        { t: '“Arka odaya bakabilir miyim?”', to: 'd3', set: 'd2b_oda' },
        { t: '“Neden kimseye söylemedi?”', to: 'd3', set: 'd2b_neden' }] },

    d3: { set: 'kafe', on: ['remzi', 'ilgaz?k3_fis_ilgaz', 'sarp?k3_fis_sarp'], soru: 'Duvardaki listeye ne yapacaksın?', lines: [
      ['remzi', 'İletirim. Pazartesi gecesi buraya bir zarf bırakacak, öyle dedi. Kime, bilmiyorum. Sen de bir şey bırakabilirsin. Önce arkaya bak.', 'd2b_ilet'],
      ['remzi', 'Bak. Dokunma ama. O odanın kuralı var.', 'd2b_oda'],
      ['remzi', 'Söylese ne olacak? Babası köyde, annesi hastanede, kendisi burada. Söylese birisi bir şeyi kaybedecekti. O da kaybetmeyi kendine seçti. Gel, arkaya bak.', 'd2b_neden'],
      [N, 'Arka oda küçük ve sıcak. Un çuvallarının yanında katlanmış bir battaniye, üstünde bir moleküler biyoloji kitabı. Kenarlarına notlar düşülmüş: “Final”, “Hocaya sor”.'],
      [N, 'Duvara bantlanmış bir kâğıt, Ekin’in yazısıyla bir liste: “Dekanlık, ilkbahar başvurusu, son tarih ocak.” “Harç taksit?” “Babaya ne zaman?”'],
      [N, 'Son maddenin yanında üç tane soru işareti var. Biri silinmiş, yeniden yazılmış.'],
      ['ilgaz', 'Dönmeyi planlıyor. Bak, son tarih ocak. Gitmiyor, dönmeye çalışıyor.', 'k3_fis_ilgaz'],
      ['sarp', 'İlkbahar başvurusu. Bu formu ben bilirim. Dondurulmuş kayıtlar için.', 'k3_fis_sarp'],
      [N, 'Listeye bakarken kendi nefesini duyuyorsun. Bu oda Ekin’in kaçtığı yer değil; bir plan yaptığı yer.', 'k3_fis_sakla']],
      ipucu: 'Bir listenin fotoğrafı bir delil olur. Ama bu liste Ekin’in.',
      choices: [
        { t: 'Listenin fotoğrafını çek. Lazım olabilir.', to: 'd3b', set: 'd3_foto', adim: 'o4_iz.oda' },
        { t: 'Dokunma, çekme. Sadece aklında tut.', to: 'd3b', set: 'd3_akil', guven: { ekin: +1 }, adim: 'o4_iz.oda' }] },

    d3b: { set: 'kafe', on: ['remzi'], soru: 'Ekin’e ne bırakacaksın?', lines: [
      [N, 'Fotoğrafı çekiyorsun. Remzi Usta kapıdan izliyor, bir şey demiyor; ama gözü telefonunda bir an fazla kalıyor.', 'd3_foto'],
      [N, 'Telefonunu cebinde bırakıyorsun. Remzi Usta başını hafifçe sallıyor, tıpkı bir hamurun kıvamına karar verir gibi.', 'd3_akil'],
      [N, 'Remzi Usta tezgâhtan bir kesekâğıdı ve bir kurşun kalem uzatıyor.'],
      ['remzi', 'Ekin’e bir şey yazacaksan yaz. Zarfı bırakırken alır. Uzun yazma, kesekâğıdı küçük.'],
      [N, 'Kalem elinde. Kesekâğıdının üstü unlu. Ekin bunu okuyacak, ama ne zaman, nerede, bilmiyorsun.']],
      ipucu: 'Ekin bu kesekâğıdını açınca ilk ne okuyacak?',
      choices: [
        { t: 'Yaz: “Baban geldi. Huzur Pansiyon’da. Ne yapayım?”', to: 'g4sira', set: 'g4_not_baba' },
        { t: 'Yaz: “Profesör iyi. Üç günde bir, bir bardak.”', to: 'g4sira', set: 'g4_not_profesor', guven: { ekin: +1 } },
        { t: 'Yaz: “Buradayım. Ne zaman istersen.”', to: 'g4sira', set: 'g4_not_burada', guven: { ekin: +1 } }] },

    g4sira: { set: 'kafe', on: ['remzi'], lines: [
      [N, 'Remzi Usta kesekâğıdını katlayıp tezgâhın altındaki bir kutuya koyuyor. Kutunun kapağında Ekin’in yazısıyla tek kelime var: “Posta.”'],
      ['remzi', 'Madem buraya kadar geldin, el ver. Yedinin simidi geç kaldı. Ekin olsa çoktan bitirmişti.'],
      [N, 'Önüne bir top hamur koyuyor. Ellerin una batıyor; hamur ılık, canlı bir şey gibi.'],
      ['remzi', 'Acele etme. Hamur acele edeni sevmez. Ekin’e de ilk gün böyle dedim. Bir hafta sonra beni geçti.']],
      ipucu: 'Önce kesersin, en son ateş. Arada susam var, pekmez var, bir de sabır.',
      oyun: { tur: 'sira', soru: 'Remzi Usta’nın usulüyle bir simit yap.', hata: 3, kartlar: [
        'Hamuru eşit parçalara kes', 'Her parçayı ip gibi uzat', 'İki ipi bükerek halka yap',
        'Pekmezli suya batır', 'Susama bula', 'Fırına sür'] },
      choices: [
        { t: 'Remzi Usta’nın usulüyle bir simit yaptın.', to: 'd3c', sonuc: 'dogru', set: 'g4_simit_tam' },
        { t: 'Simidin biraz yamuk oldu.', to: 'd3c', set: 'g4_simit_yamuk' }] },

    d3c: { set: 'kafe', on: ['remzi', 'ilgaz?k3_fis_ilgaz', 'sarp?k3_fis_sarp'], soru: 'Fırından çıkmadan ne yapacaksın?', lines: [
      [N, 'Remzi Usta senin halkanı fırından çıkarıp ışığa tutuyor. “Fena değil” diyor. Bu ağızdan “fena değil”, madalya demek.', 'g4_simit_tam'],
      [N, 'Senin simidin yamuk çıkıyor, bir tarafı kalın, bir tarafı ince. Remzi Usta onu da tezgâha diziyor. “Yamuk da satılır” diyor. “Yamuğu seven var.”', 'g4_simit_yamuk'],
      ['ilgaz', 'Benimki sekiz oldu. Ama sekizi de çıtır.', 'k3_fis_ilgaz'],
      ['sarp', 'Ben hamuru sevdim. Sesi yok. Kimse bana bir şey sormuyor.', 'k3_fis_sarp'],
      [N, 'Kapı açılıyor, ilk müşteri giriyor; önlüklü, yorgun bir hemşire. Remzi Usta ona iki simit sarıyor, para almıyor. “Gece nöbeti” diyor sana dönüp. “Gece çalışandan para alınmaz.”'],
      [N, 'Tezgâhın üstünde, kasanın yanında, küçük bir saksı duruyor. İçinde tombul bir kaktüs yavrusu. Etiketinde Ekin’in yazısı: “Doçent.”']],
      ipucu: 'Fırın Ekin’in ikinci evi olmuş. Burada bir şey bırakırsan ona ulaşır.',
      choices: [
        { t: 'Kaktüs yavrusunun toprağına parmağını bas: “Bunu da sulayan var mı?”', to: 'g4tas', set: 'd3c_asistan', guven: { ekin: +1 } },
        { t: 'Remzi Usta’ya telefon numaranı bırak: “Bir şey olursa, gece de olsa arayın.”', to: 'g4tas', set: 'd3c_numara' },
        { t: 'Teşekkür et, çık. Hamuru ellerinden silmeden.', to: 'g4tas', set: 'd3c_cik' }] },

    // Ek sahne (küçük gizem): Moda yokuşunda kahvecinin basamağında pembe bir taş. Karşılığı d8b'de, Su'nun kılıfında.
    g4tas: { set: 'sokak', mood: 'safak', soru: 'Basamaktaki taşı ne yapacaksın?', lines: [
      [N, 'Remzi Usta gülüyor mu, belli değil. “Ben sularım” diyor. “Ekin bana bıraktı. Sen de büyüğüne bak.”', 'd3c_asistan'],
      [N, 'Remzi Usta numarayı takvimin kenarına, bugünün altına yazıyor. “E.” harfinin yanına.', 'd3c_numara'],
      [N, 'Yokuştan inerken karşı kaldırımdaki kahvecinin önünden geçiyorsun. Az önce camın arkasında telefon kaldıran biri vardı; şimdi ışıklar sönük, kapıda “Kapalı” levhası.'],
      [N, 'Basamağın kenarında güneşte parlayan küçük bir şey var: pembe, yapıştırmalı bir taş. Arkasında hâlâ yapışkan.'],
      [N, 'İçeriden bir bardak sesi geliyor. Kapalı bir kahvede biri bardak yıkıyor.']],
      ipucu: 'Bu taş bir yerden düştü. Nereden düştüğünü bulursan, kimin baktığını da bulursun.',
      choices: [
        { t: 'Taşı al, cebine koy.', to: 'd4', set: 'g4_tas_cep' },
        { t: 'Cama vur: “Bir şey düşürmüşsünüz!”', to: 'g4tas2', set: 'g4_tas_seslen' },
        { t: 'Bırak. Haydar Bey bekliyor.', to: 'd4', set: 'g4_tas_birak' }] },

    g4tas2: { set: 'sokak', mood: 'safak', lines: [
      [N, 'İçeriden bir kadın sesi “Kapalıyız!” diye bağırıyor. Sonra bardak sesi de kesiliyor; camın arkasında kimse görünmüyor.']],
      next: 'd4' },

    d4: { set: 'iskele', on: ['haydar'], soru: 'Haydar Bey’e ne diyeceksin?', lines: [
      [N, 'Fırından çıkınca iskeleye iniyorsun. Haydar Bey orada; bir bankta oturmuş, simidi üçe bölüp martılara atıyor.'],
      ['haydar', 'Gel evladım. Bunlar köydeki kargalara benzemiyor. Bunlar arsız. Ama aç.'],
      [N, 'Yanına oturuyorsun. Pasta kutusu dizlerinin üstünde.'],
      ['haydar', 'Ekin küçükken bir karga yavrusu bulmuştu. Kanadı kırık. Adını Profesör koydu. Gözlüklü gibi duruyordu diye. Bir yaz baktı, sonra uçurdu.'],
      [N, 'Pervazdaki kaktüsün adı demek oradan geliyor. Ekin, babasının bu hikâyeyi hâlâ hatırladığını biliyor mu?'],
      ['haydar', 'Fırın dedin ya. Ben gidip bakmayacağım. Kapıdan girip onu orada görürsem, ikimiz de bir şey kaybederiz.', 'k4_haydar_dogru'],
      ['haydar', 'Laboratuvar dedin. Ben laboratuvar nedir bilmem. Ama sen bilirsin. Sana güveniyorum.', 'k4_haydar_ort'],
      ['haydar', 'Kendisi anlatacak dedin. Ben de bekleyeceğim. Ama bu hafta bitmeden. Annesi soruyor.', 'k4_haydar_yarim']],
      ipucu: 'Haydar Bey bir şey söylemek istiyor ama sözü evladına saklıyor.',
      choices: [
        { t: '“Profesör’ü ben suluyorum. Ekin’in kaktüsü. Aynı adı vermiş.”', to: 'd4b', set: 'd4_profesor', guven: { ekin: +1 }, adim: 'o4_iz.haydar' },
        { t: '“Ekin size kızgın değil. Korkuyor sadece.”', to: 'd4b', set: 'd4_korku', adim: 'o4_iz.haydar' },
        { t: 'Bir simit al, sen de martılara at.', to: 'd4b', set: 'd4_simit', adim: 'o4_iz.haydar' }] },

    d4b: { set: 'iskele', on: ['haydar'], soru: 'Balı ne yapacaksın?', lines: [
      [N, 'Haydar Bey’in bıyığı titriyor. “Aynı adı” diyor. “Unutmamış.” Sonra simidin son parçasını martıya değil, kendi ağzına atıyor.', 'd4_profesor'],
      [N, 'Haydar Bey başını sallıyor. “Korkuyor” diyor. “Benden mi?” Cevap vermene fırsat vermeden “Yok” diyor, “benim için korkuyor. Bilirim onu.”', 'd4_korku'],
      [N, 'Simidi üçe bölüp atıyorsun. Martılar havada kapışıyor. Haydar Bey gülüyor, bu sabah ilk kez.', 'd4_simit'],
      [N, 'Haydar Bey cebinden bezle bağlı bal kavanozunu çıkarıp sana uzatıyor.'],
      ['haydar', 'Bunu Ekin’e sen ver. Ben verirsem ağlar. Sen verirsen yer.']],
      ipucu: 'Bir kavanoz bal. Bir babanın söyleyemediği her şey içinde.',
      choices: [
        { t: 'Kavanozu al. “Veririm. Söz.”', to: 'd4c', set: 'd4b_bal', guven: { ekin: +1 } },
        { t: '“Bunu siz verin. Kendi elinizle.”', to: 'd4c', set: 'd4b_siz' }] },

    d4c: { set: 'iskele', on: ['haydar'], soru: 'Haydar Bey yurdu soruyor. Ne anlatacaksın?', lines: [
      [N, 'Kavanozu pasta kutusunun yanına koyuyorsun. Haydar Bey bir şey demiyor, ama omuzları biraz iniyor.', 'd4b_bal'],
      [N, 'Haydar Bey kavanozu geri cebine koyuyor. “Haklısın” diyor. “Ama elim titrer.”', 'd4b_siz'],
      [N, 'Pansiyona kadar yürüyorsunuz. Haydar Bey yolda cüzdanını açıp içinden küçük, köşesi kıvrılmış bir fotoğraf çıkarıyor.'],
      [N, 'Fotoğrafta altı yedi yaşında bir çocuk, kucağında kanadı sargılı bir karga. Çocuk kargaya değil, objektife gülüyor; dişlerinin biri eksik.'],
      ['haydar', 'Bunu kimseye göstermem. Bir sana gösterdim. Sen o odada yatıyorsun, sen bilirsin. Ekin orada nasıl? Yemek yiyor mu? Gülüyor mu?'],
      [N, 'Pansiyonun kapısının önünde duruyorsunuz. Haydar Bey fotoğrafı cüzdana koymuyor, elinde tutuyor; cevabın bir parçasını bekliyor.']],
      ipucu: 'Haydar Bey’in aklında bir yurt odası var. Ona hangi odayı vereceğin sana kalmış.',
      choices: [
        { t: '“Gece çay demler, bana şeker atar. Kaktüsle konuşur. Gülüyor, evet.”', to: 'g4otobus', set: 'd4c_guler', guven: { ekin: +1 } },
        { t: '“Pek konuşmaz. Ama annemin köftesini sakladı, yemedi.”', to: 'g4otobus', set: 'd4c_kofte' },
        { t: '“Çok yoruluyor Haydar Bey. Çok.”', to: 'g4otobus', set: 'd4c_yorgun' }] },

    // Ek sahne (gündelik, komik): kampüs otobüsünde pasta kutusu. Karşılığı d6'da, pasta çıkınca.
    g4otobus: { set: 'sokak', soru: 'Teyze kutuyu istiyor. Ne yapacaksın?', lines: [
      [N, 'Haydar Bey gülüyor, ilk kez kocaman. “Kaktüsle konuşur” diye tekrarlıyor. “Kargayla da konuşurdu.” Fotoğrafı cüzdanına koyup kapıdan giriyor.', 'd4c_guler'],
      [N, 'Haydar Bey başını sallıyor. “Saklar” diyor. “Hep saklar. Annesine benzer.” Kapıdan girmeden önce bir kez daha dönüp bakıyor.', 'd4c_kofte'],
      [N, 'Haydar Bey bir süre susuyor. “Biliyorum” diyor. “Sesinden biliyorum. Her pazar sekizi on geçe. Yorgun bir ses.” Pansiyonun kapısı arkasından gıcırdayarak kapanıyor.', 'd4c_yorgun'],
      [N, 'Öğleden sonra kampüs otobüsü Kadıköy’den tıklım tıklım kalkıyor. Pasta kutusu dizlerinin üstünde; her frende ipi parmaklarını kesiyor.'],
      [N, 'Yanındaki teyze kutuya bakıyor. “Doğum günü mü yavrum?” diyor. “Ver, ben tutayım. Benim dizim sağlamdır, otuz yıl tepsi taşıdım.”'],
      [N, 'Otobüs Söğütlüçeşme’de sert bir frenle duruyor. Kutunun içinde bir şey kayıyor.']],
      ipucu: 'Bu pasta bir annenin hastaneden sonraki ilk işi. Kimin kucağında gideceği sana kalmış.',
      choices: [
        { t: 'Kutuyu teyzeye ver.', to: 'd5', set: 'g4_pasta_teyze' },
        { t: 'Kutuyu göğsüne bastır, ayağa kalk.', to: 'd5', set: 'g4_pasta_ayak' },
        { t: 'Kapağı arala, içine bak.', to: 'd5', set: 'g4_pasta_bak' }] },

    d5: { set: 'oda', mood: 'gece', lines: [
      [N, 'Akşam 214’ün küçük buzdolabında bir pasta duruyor. Üstünde “Doktor Ekin’e”. Yarın Ekin’in doğum günü.'],
      [N, 'Telefonun titriyor. Gece on bir.']],
      ipucu: 'Gece on birde biri sana bir şey söylemek istiyor ama söyleyemiyor.',
      oyun: { tur: 'sohbet', kim: 'sarp', soru: 'Sarp yazıyor.', akis: [
        ['sarp', 'bugün çok güzel bir şey gördük. bir fırın. bir liste', 'k3_fis_sarp'],
        ['sarp', 'iyi misin. bugün sesin yoktu grupta'],
        ['sarp', 'öğrenci işlerinde bir şey duydum. söyleyemem. ama pazartesi biri gelecek oraya'],
        { secenek: [
          { t: 'Kim gelecek?', y: 0, cevap: [['sarp', 'söyleyemem dedim ya'], ['sarp', 'ama tahmin edebilirsin']] },
          { t: 'Söyleyemezsen söyleme. Yanımda ol yeter.', y: 1, cevap: [['sarp', 'olurum'], ['sarp', 'bunu ilk kez biri benden istiyor']] },
          { t: 'Sen de herkes gibi sır saklıyorsun.', y: -1, cevap: [['sarp', 'evet'], ['sarp', 'ama benimkiler bana ait değil']] }] },
        ['sarp', 'bu gece yayın yok. kendime izin verdim'],
        { secenek: [
          { t: 'İyi yaptın. Uyu.', y: 1, cevap: [['sarp', 'uyuyamam ama deneyeceğim']] },
          { t: 'Ben de uyuyamıyorum.', y: 0, cevap: [['sarp', 'o zaman ikimiz makinistiz']] }] }],
        sonucMetni: { iyi: 'Sarp bir tren emojisi yolluyor.', orta: 'Sarp “iyi geceler iki yüz on dört” yazıyor.', kotu: 'Sarp çevrimdışı oluyor.' } },
      choices: [
        { t: 'Sarp’la yazıştın.', to: 'd6', sonuc: 'iyi', guven: { sarp: +1 } },
        { t: 'Sarp’a iyi geceler dedin.', to: 'd6', set: 'd5_kisa' }] },

    d6: { set: 'oda', mood: 'gece', on: ['nurten'], soru: 'Pastaya ne yapacaksın?', lines: [
      [N, 'Gece yarısı kapı tıklıyor. Nurten Abla, elinde bir kibrit kutusu ve iki ince mum. Danışmayı ilk kez boş bırakmış.'],
      ['nurten', 'Saat on ikiyi geçti. Ekin’in günü başladı. Mumsuz pasta ekmektir.'],
      [N, 'Buzdolabından pastayı çıkarıyorsun. Krema harflerin biri kaymış, “Doktor”un D’si kocaman. Bir annenin hastaneden çıkıp ilk yaptığı pasta.'],
      [N, 'Otobüsteki teyze kutuyu Acıbadem’e kadar dizinde taşıdı, inerken “Doktoruna selam söyle” dedi. Kremada tek çizik yok.', 'g4_pasta_teyze'],
      [N, 'Kutunun köşesi otobüste kapıya çarptı. Kremanın kenarında senin parmak izin kalmış.', 'g4_pasta_ayak'],
      [N, 'Otobüste kapağı araladığında kremadan bir gül kopmuştu. Şimdi yazının yanında yan yatmış duruyor.', 'g4_pasta_bak'],
      [N, 'Nurten Abla mumları pastanın kenarına, yazıya değmeden dikiyor. Kibriti yakıp sana uzatıyor.'],
      ['nurten', 'Ekin bu pastayı göremeyecek belki. Ama birisi üflemeli. Yoksa dilek sahipsiz kalır.']],
      ipucu: 'Bir doğum günü pastası. Ekin bir gün ondan ne kaldığını soracak.',
      choices: [
        { t: 'Mumları üfle, Ekin için bir dilek tut. Sonra bir dilim kesip buzluğa sakla.', to: 'd6b', set: 'd6_dilim', guven: { ekin: +1, nurten: +1 } },
        { t: 'Kibriti söndür: “Ekin gelince yakarız, Abla.”', to: 'd6b', set: 'd6_butun' },
        { t: 'Mumları yak, fotoğrafını çek, Ekin’in kapalı numarasına at: “İyi ki doğdun.”', to: 'd6b', set: 'd6_foto', guven: { ekin: +1 } }] },

    d6b: { set: 'oda', mood: 'gece', on: ['nurten'], lines: [
      [N, 'Üflüyorsun. Dumanın arasında Nurten Abla gözlerini kapatıyor; dilek tutan o mu sen mi, belli değil. Bir dilim kesip folyoya sarıyorsun.', 'd6_dilim'],
      [N, 'Nurten Abla kibriti sallayıp söndürüyor. “Haklısın” diyor. “Bekleyen pasta bozulmaz.” Mumları cebine koyuyor.', 'd6_butun'],
      [N, 'Mumlar yanarken fotoğrafı çekiyorsun. Mesaj gidiyor ama tek tık kalıyor; telefon kapalı. Nurten Abla ekrana bakıp bir şey demiyor.', 'd6_foto'],
      ['nurten', 'Ben aşağı ineyim. Danışma boş kalmaz.'],
      [N, 'Kapıda durup pervazdaki Profesör’e bakıyor. “Sulamışsın” diyor. “Aferin.” Merdivenden inerken terliklerinin sesi koridorda uzun süre duyuluyor.']],
      next: 'd7' },

    d7: { set: 'oda', mood: 'gece', sure: 12, soru: 'Bu fotoğrafa ne yapacaksın?', lines: [
      [N, 'Saat 03:17. Telefonun titriyor. Fısıltı Kutusu.'],
      [N, 'Bir fotoğraf: sen, bu sabah, Sabah Fırını’nın kepenginin önünde eğilirken. Karşı kaldırımdan çekilmiş. Fotoğrafın sol köşesinde pembe, bulanık bir şey var, çekenin parmağı ya da kılıfı.'],
      [N, 'Altında: “214’ün öbür sakini sabahın yedisinde Moda’da bir fırında. Burs fırına mı gidiyor? Herkez merak ediyor.”'],
      [N, 'Bir satır daha var: “Bize yazmıştı, ‘önce sen anlat’ demişti. Anlattık.”', 'g2_dm_oyna'],
      [N, 'Gönderinin altında küçük bir yazı: “Düzenlendi.” Saat 03:17’de atılmış, 03:18’de düzeltilmiş. Biri gerçekten o saatte uyanık ve kendi eliyle yazıyor.'],
      [N, 'Yorumlar akıyor. Biri fırının adını yazmış bile. Sabah olunca o kapıya kaç kişi gider, bilmiyorsun.']],
      ipucu: 'Bu fotoğrafı kim çekti, kim yolladı? Bulmaya çalışabilirsin, susabilirsin, ya da kendi adınla cevap verebilirsin.',
      choices: [
        { t: 'Ilgaz’ı ara: “Bu fotoğrafın nereden geldiğini bulabilir misin?”', to: 'd7b', set: 'k4_iz_ilgaz', guven: { ilgaz: +1 }, delil: 'saat_317',
          buyuk: 'Ilgaz’dan fotoğrafın izini sürmesini istedin.' },
        { t: 'Kimseye bir şey yazma. Sabah ilk iş Remzi Usta’yı ara.', to: 'd7b', set: 'k4_iz_birak', varsayilan: true, delil: 'saat_317',
          buyuk: 'Fotoğrafa cevap vermedin. Önce fırını korudun.' },
        { t: 'Kendi adınla yorum yaz: “Ekmek almaya gittim. Bu kadar. Rahat bırakın.”', to: 'd7b', set: 'k4_iz_yalanla', guven: { su: +1 }, delil: 'saat_317',
          buyuk: 'Fısıltı Kutusu’na kendi adınla cevap verdin.' }] },

    d7b: { set: 'oda', mood: 'gece', on: ['ilgaz?k4_iz_ilgaz'], lines: [
      ['ilgaz', 'Uyanığım zaten. Bak, bu fotoğraf hesaba başka bir hesaptan yollanmış. Ekran görüntüsünün altında bir kullanıcı adının ucu kalmış: “anonim_”. Gerisi kesik.', 'k4_iz_ilgaz'],
      ['ilgaz', 'Bir de köşedeki pembe şey. Büyüttüm. Bir telefon kılıfı. Taşlı.', 'k4_iz_ilgaz'],
      [N, 'Telefonu kapatıyorsun. Sabah altıda Remzi Usta’yı arayacaksın. Gözlerin tavanda, saat dört, beş, beş buçuk.', 'k4_iz_birak'],
      [N, 'Yorumu gönderiyorsun. Bir dakikada yüz beğeni, iki dakikada üç yüz. Sonra Fısıltı’nın cevabı düşüyor: “Ekmek mi, Ekin mi?” Altına iki bin kişi gülüyor.', 'k4_iz_yalanla'],
      [N, 'Su sana özelden yazıyor: “Cesursun. Gerçekten çok kritik bir hamleydi.” Bir kalp.', 'k4_iz_yalanla'],
      [N, 'Pastanın durduğu buzdolabı gece boyunca hafifçe uğulduyor.']],
      next: 'd8' },

    d8: { set: 'kafe', mood: 'safak', on: ['remzi'], soru: 'Remzi Usta’ya ne diyeceksin?', lines: [
      [N, 'Pazar sabahı altıda Remzi Usta’yı arıyorsun. Telefon ikinci çalışta açılıyor; arkadan fırın sesi.'],
      ['remzi', 'Gördüm. Torunum gösterdi. Kapıda iki kişi var şimdi, telefonları elde. Hamur arka odaya kaçtı.'],
      ['remzi', 'Fırının kapısı herkese açık. Ekmek satarım. Ama arka oda değil. Ekin pazartesi gecesi zarfı bırakmaya gelirse...'],
      [N, 'Cümlesini bitirmiyor. Hamurun arka odada bir şeyleri devirdiğini duyuyorsun.']],
      ipucu: 'Ekin pazartesi gecesi buraya gelecek. Kapıda kimin olacağı belli değil.',
      choices: [
        { t: '“Ekin’e haber verin: bu sefer arka kapıdan gelsin.”', to: 'd8b', set: 'd8_arka', guven: { ekin: +1 } },
        { t: '“Ben pazartesi gecesi kapıda dururum. Kimse girmez.”', to: 'd8b', set: 'd8_kapi', guven: { ekin: +1 } },
        { t: '“Özür dilerim. Benim yüzümden.”', to: 'd8b', set: 'd8_ozur' }] },

    d8b: { set: 'kafe', on: ['su', 'baris', 'ilgaz'], soru: 'Masada ne yapacaksın?', lines: [
      [N, 'Remzi Usta “Arka kapıyı bilir” diyor. “Benim fırınım, benim kapım.” Telefonu kapatıyor.', 'd8_arka'],
      [N, 'Remzi Usta bir süre susuyor. “Sen de mi gece kuşusun?” diyor. “Peki. Pazartesi gel, çay var.”', 'd8_kapi'],
      [N, 'Remzi Usta “Senin yüzünden değil” diyor. “Fotoğrafı çeken var. Onun yüzünden.” Telefonu kapatıyor.', 'd8_ozur'],
      [N, 'Pazar öğleden sonra kantin yarı boş. Grup masada ama kimse fırından bahsetmiyor; herkes biliyor, kimse açmıyor.'],
      [N, 'Su telefonunu masaya bırakıyor. Kılıfı pembe, üstü küçük taşlarla kaplı. Bir köşesinde bir taş eksik; yerinde yapışkan bir iz kalmış.'],
      [N, 'Ilgaz’ın gözü o kılıfa takılıyor ve orada kalıyor. Gece fotoğrafın köşesinde büyüttüğü pembe şeyi o da hatırlıyor.', 'k4_iz_ilgaz'],
      ['su', 'Ne bakıyorsunuz? Taşı otobüste düşürdüm. Gerçekten çok sinir oldum.'],
      [N, 'Cebindeki pembe taş parmaklarının arasında. Kılıftaki boşluk tam o büyüklükte.', 'g4_tas_cep'],
      [N, 'Moda’daki kahvecinin karanlık camı aklına geliyor. “Kapalıyız” diye bağıran ses bu sesti.', 'g4_tas_seslen'],
      ['baris', 'Ben dün gece erken yattım. Yemin ederim. Fotoğrafı sabah gördüm.'],
      [N, 'Oysa kimse Barış’a ne zaman yattığını sormamıştı. Barış kendi sözünü fark edip patatese uzanıyor.']],
      ipucu: 'Bu masada iki kişi gereğinden fazla açıklama yaptı.',
      choices: [
        { t: 'Su’ya: “Dün sabah Moda’da mıydın?”', to: 'd9', set: 'd8b_su', guven: { su: -1 } },
        { t: 'Barış’a: “Kimse sana sormadı ki.”', to: 'd9', set: 'd8b_baris', guven: { baris: -1 } },
        { t: 'Bir şey deme. Patatesi ikisine de uzat.', to: 'd9', set: 'd8b_sus', guven: { su: +1, baris: +1 } }] },

    d9: { set: 'apartman', son: true, on: ['haydar'], lines: [
      [N, 'Su’nun yüzü bir an donuyor. “Ben Moda’ya hiç gitmem” diyor. “Nişantaşı insanıyım.” Telefonunu ters çevirip kalkıyor.', 'd8b_su'],
      [N, 'Barış kızarıyor. “Sordunuz gibi geldi” diyor. “Gözünüzle sordunuz.” Beresini indirip kalkıyor.', 'd8b_baris'],
      [N, 'Patatesler el değiştiriyor. Kimse bir şey demiyor. Bu masa ilk kez bu kadar sessiz.', 'd8b_sus'],
      [N, 'Pazartesi sabahı dokuzu on geçe telefonun çalıyor. Haydar Bey.'],
      ['haydar', 'Evladım, ben öğrenci işlerindeyim. Ekin’in kaydını sordum. Bilgisayara baktılar. Bankodaki çocuk bir şey diyecekti, sonra “söyleyemem” dedi.'],
      ['haydar', 'Radyodaki çocuk bu. Sesinden tanıdım. Benim evladım burada okuyor mu, okumuyor mu? Kimse bana bir şey söylemiyor.']],
      gelecek: 'Öğrenci işlerinin bankosunda Sarp, karşısında Ekin’in babası. Ve bilgisayarın ekranında tek bir satır.' }
  }
};
