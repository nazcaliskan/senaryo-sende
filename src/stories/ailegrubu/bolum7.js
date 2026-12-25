import { N } from '../_ortak.js';

// Aile Grubundan Çıkılmaz · Bölüm 7: "Yedi Yıllık Mektup"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/AILEGRUBU_KANON.md
// Kutu açılır: Ege'nin yedi yıllık mektubu, Taraf C kaseti. Selin'in nedeni. Düğün yokuşa taşınır; evin kaderi bu hafta belli olur.
// Mekânlar: oda (Selin'in eski odası), apartman (Kayalar'ın kapısı), kafe, kuzguncuk.
// KARAKTERLER: selin, ege, defne, kemal, anne, sevim, anneanne, turgut, alaz, onur, baba.
// Okunan önceki bayraklar: k6_ses_ege / k6_ses_alaz / k6_ses_selin, kutu_yanimda / kutu_selin, k5_mektup_sor, k4_dayi_soyle / k4_dayi_sakla, k2_tabela_sok, d7_oku_dogru, d7_sen_oku, k6_firin_sen / k6_firin_arda, k3_selin_kac, k4_kemal_soyle, f8_acik.
// Büyük kararlar: k7_selin_affet / k7_selin_kirgin (g3), k7_ev_kal / k7_ev_sat (g6).
// Sonraki bölümlerin okuduğu küçük bayraklar: mektup_birlikte / mektup_iade, duvar_kal, alaz_randevu, tarafc_dinle.

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  gorevler: [
    { id: 'a7_mektup', ad: 'Yedi yıllık mektup', alt: 'Kutu açılıyor. Bir mektup, bir kaset ve kaybolmuş bir düğün yeri.',
      adimlar: [{ id: 'kaset', ad: 'Taraf C’yi baştan sona dinle' }, { id: 'yer', ad: 'Düğüne yeni bir yer bul' }, { id: 'ev', ad: 'Anneannenin evi için son sözü söyle' }], gerek: 2,
      odul: { guven: { selin: +1 }, not: 'Selin sana daha çok güveniyor · ipucu: perşembe sabahı belediyede bir randevu var.' } }],
  onceki: [
    ['Sesli mesajın Ege için kaydedilmişti; on dokuz kişi dinledi.', 'k6_ses_ege'],
    ['Sesli mesajın Alaz için kaydedilmişti; kırk bir kişi dinledi.', 'k6_ses_alaz'],
    ['Sesli mesajın Selin içindi; bütün aile kutuyu biliyor artık.', 'k6_ses_selin'],
    ['Bir ay boyunca fırını sen açıyorsun.', 'k6_firin_sen'],
    ['Fırını Arda’yla Defne açıyor.', 'k6_firin_arda'],
    ['Fırının kepengi bir ay kapalı.', 'k6_firin_kapat']],
  nodes: {
    g7soguk: { set: 'oda', soguk: true, lines: [
      [N, 'Yatağın üstünde beyaz bir zarf. Yedi yıl önce kapatılmış; yapıştırıcısı sararmış.'],
      [N, 'Zarfın üstünde senin adın var. Köşesinde kurşun kalemle küçük bir kaset çizilmiş.'],
      [N, 'Yanında bir kaset daha duruyor. Etiketi: “Yan Yana, Taraf C.”']],
      next: 'g0f' },

    g0f: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 7 · Yedi Yıllık Mektup', on: [], lines: [
      [N, 'Pazartesi, sabah beşe çeyrek var. Fırının tezgâhında ilk tepsi çıkmış; dedenin önlüğü belinde iki kat dolanmış.', 'k6_firin_sen'],
      [N, 'Pazartesi, sabah beşe çeyrek var. Fırına uğruyorsun; Arda un çuvalının üstünde uyuyakalmış, Defne tepsiyi tek başına çıkarıyor.', 'k6_firin_arda'],
      [N, 'Pazartesi, sabah beşe çeyrek var. Fırının kepengi inik; annenin yazısı hâlâ asılı. Sen işe giderken önünden geçiyorsun.', 'k6_firin_kapat'],
      [N, 'Kapının önünde Hasan Efendi duruyor. Avucunda bozuk paralar; sayıyor, bir daha sayıyor. Bir somuna yetmiyor.'],
      [N, 'Ay sonu. Kapıcı maaşı perşembe yatıyor. Hasan Efendi sana bakıp utançla gülümsüyor: “Perşembe getiririm.”']],
      ipucu: 'Bir somun ekmek küçük bir şey. Ama bu mahallede kimin kime borçlu olduğu hep hatırlanır.',
      choices: [
        { t: 'Bir defter aç, ilk satıra yaz: “Hasan Efendi, bir somun. Acelesi yok.”', to: 'g0', set: 'g0_hasan_defter' },
        { t: 'Bir somunu kâğıda sar, eline ver: “Bugün dedemin günü. Bedava.”', to: 'g0', set: 'g0_hasan_bedava' },
        { t: 'Eksik parayı kendi cebinden tamamla, bir şey söyleme.', to: 'g0', set: 'g0_hasan_cep' }] },

    g0: { set: 'oda', on: ['selin', 'ege?k6_ses_selin', 'ege?k6_ses_ege'], lines: [
      [N, 'Pazartesi öğleden sonra. Selin’in eski odası. Kutu yatağın üstünde ve bu sefer kimse telefonu açmıyor.'],
      [N, 'Ege de odada, kapının yanında ayakta duruyor. Kulaklığını çıkarmış, iki eliyle tutuyor.', 'k6_ses_selin'],
      [N, 'Ege de geldi. Senin sesli mesajını dinledikten sonra Selin onu aramış: “Gel. Sen de bil.”', 'k6_ses_ege'],
      [N, 'Selin kapağı kaldırıyor. İçinde renkli kalemlerle tutulmuş üniversite notları, kurumuş bir papatya, Gizem’le gittiği bir sinemanın iki bileti.'],
      [N, 'Ankara’daki ilk kışında ona yazdığın bir kartpostal da var: “Burası soğuk. Simit yok.” Selin saklamış.'],
      [N, 'En altta zarf ve kaset. Selin zarfı iki parmağıyla alıp sana uzatıyor.'],
      ['selin', 'Ben açmadım. Yedi yıl. Yemin ederim açmadım.']],
      ipucu: 'Bu mektup yedi yıl önce okunmalıydı. Şimdi kiminle okuyacaksın?',
      choices: [
        { t: 'Zarfı yırt ve tek başına, sessizce oku.', to: 'g1', set: 'mektup_ac', guven: { ege: +1 } },
        { t: 'Selin’e dön: “Beraber okuyalım. Sesli.”', to: 'g1', set: 'mektup_birlikte', guven: { selin: +1 } },
        { t: 'Zarfı açmadan Ege’ye ver: “Sen yazdın. Sen söyle.”', to: 'g1', set: 'mektup_iade', guven: { ege: +1 } }] },

    g1: { set: 'oda', on: ['selin', 'ege?mektup_iade'], lines: [
      [N, 'Ege zarfı alıyor. Açmıyor. Odanın ortasında durup ezberden söylüyor; yedi yıldır her kelimesini biliyormuş.', 'mektup_iade'],
      [N, 'Selin yatağın kenarına oturuyor. Mektubu sen okuyorsun, o dinliyor. İlk cümlede sesin kısılıyor.', 'mektup_birlikte'],
      [N, 'Pencerenin önüne gidip arkanı dönüyorsun. Kâğıt yedi yıl katlı durmuş; açınca çıtırdıyor.', 'mektup_ac'],
      [N, '“Bunu okuyorsan, ben henüz gitmedim. Uçak yarın on birde. Bir kelime yaz. Kal. Kalırım. Yazmazsan giderim ve bir gün dönerim.”'],
      [N, '“Taraf C senin. Boş bıraktım. Sen doldur.”'],
      [N, 'Kâğıdın kenarında Ege’nin el yazısıyla küçük bir tablo var. İki sütun: Gitmek, Kalmak. Gitmek sütununda üç madde. Kalmak sütunu bomboş.'],
      [N, 'Alt köşede bir not: “Selin’e verdim. Selin hiçbir şeyi kaybetmez.”']],
      next: 'g2' },

    g2: { set: 'oda', on: ['selin'], lines: [
      [N, 'Selin bu son cümleyi duyunca yüzünü ellerinin arasına alıyor.'],
      ['selin', 'Ben yirmi dört yaşındaydım, sen on dokuz. Ankara’yı kazanmıştın, bursla. Annemle babam sevinçten ağlamıştı.'],
      ['selin', 'Mektubu okursan “Kal” yazarsın, dedim. Onu beklersin, Ankara’ya gitmezsin. Bir hafta sonra veririm, dedim.'],
      [N, 'Kalem kapağını arıyor; yok. Parmağının ucunu ısırıyor.'],
      ['selin', 'Bir hafta oldu bir ay. Bir ay oldu bir yıl. Utandım. Ege’ye “verdim” diye yazdım. Yalan söyledim.'],
      [N, 'O sabah Selin hayatında bir kez kahvaltı hazırlamıştı. Fazla pişmiş yumurtalar. Şimdi neden olduğunu biliyorsun.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Biliyorum.', y: 1, cevap: 'Bilmiyordun. Kimse bilmiyordu.' }, { t: '(sus)', y: 0 }] }],
      next: 'g3' },

    g3: { set: 'oda', on: ['selin'], soru: 'Selin’i affedecek misin?', lines: [
      [N, 'Selin sana bakıyor. Bir tablosu yok, bir maddesi yok. Yalnızca bekliyor.'],
      [N, 'Yedi yıl. Ankara, kar, ilk yalnız kış. Bir de yedi yıl boyunca “Görüldü”de kalmış bir mesaj.'],
      [N, 'Mektup elinde. Taraf C yatağın üstünde. Selin’in avuçları dizlerinin üstünde açık duruyor.']],
      ipucu: 'Ablanı affetmek yedi yılı geri getirmez. Affetmemek de getirmez. Ama düğüne kadar her gün onunla aynı masadasın.',
      choices: [
        { t: 'Yanına otur ve elini tut: “Ben de korkardım abla. Sen de korkmuşsun.”', to: 'g3b', set: 'k7_selin_affet', guven: { selin: +2, aile: +1 },
          buyuk: 'Selin’i affettin. Yedi yıl ikinizin arasında bir yerde kaldı.' },
        { t: 'Ayağa kalk: “Yedi yıl abla. Benim yerime karar verdin.”', to: 'g3b', set: 'k7_selin_kirgin', guven: { selin: -2, koz: +1 },
          buyuk: 'Selin’i affetmedin. Düğüne kadar aranızda bir boşluk olacak.' }] },

    g3b: { set: 'oda', on: ['selin'], lines: [
      [N, 'Selin elini sıkıca tutuyor. Sonra gülüyor, ağlarken gülüyor; burnunu senin omzuna siliyor.', 'k7_selin_affet'],
      ['selin', 'Tabloma yazıyorum: Mektup. Durum: kırmızı. Bir gün yeşile dönecek.', 'k7_selin_affet'],
      [N, 'Selin başını sallıyor. Ağlamıyor. Kutunun kapağını kapatıyor ve bir süre üstüne ellerini koyuyor.', 'k7_selin_kirgin'],
      ['selin', 'Haklısın. Düğüne gelme demiyorum. Ama sen bilirsin.', 'k7_selin_kirgin'],
      [N, 'Kapı çalıyor. Defne elinde gümüş renkli, eski bir teyple duruyor. Kemal Bey’in tavan arasından çıkarmış.'],
      [N, 'Defne teybi uzatırken babasının sözünü aktarıyor: “Bir ev bir teyp eksik yaşar. İki ev bir teyple barışır.”', 'k4_kemal_soyle'],
      [N, 'Defne teybi uzatırken gülümsüyor. “Babama sormadım” diyor. “Fark etmez.”', 'k4_kemal_sakla']],
      next: 'g4sira' },

    g4sira: { set: 'oda', on: ['defne'], lines: [
      [N, 'Kaseti teybe takıyorsun. Bant cızırdıyor, sonra bir okul bahçesinin sesi geliyor. Kayıt parça parça, karışık bir sırayla.'],
      [N, 'Ege’nin gitmeden önce ne kaydettiğini anlamak için parçaları doğru sıraya koyman lazım.']],
      ipucu: 'Önce bir yer, sonra bir ses, sonra bir boşluk. Şarkı en sonda.',
      oyun: { tur: 'sira', soru: 'Taraf C’deki kayıtları sırala.', hata: 3, kartlar: [
        'Okul bahçesi: uzak çocuk sesleri ve bir top',
        'Teneffüs zili',
        'On yedi yaşında Ege: “Bu taraf boş kalsın. Sen doldur.”',
        'Yedi dakika sessizlik',
        'Gitmeden önceki gece yazılmış bir şarkı: “Görüldü”'] },
      choices: [
        { t: 'Taraf C’yi baştan sona dinledin.', to: 'g4b', sonuc: 'dogru', adim: 'a7_mektup.kaset', set: 'tarafc_dinle', guven: { ege: +1 } },
        { t: 'Bant birkaç yerde takıldı.', to: 'g4b', set: 'tarafc_yarim' }] },

    g4b: { set: 'oda', on: ['defne', 'selin'], lines: [
      [N, 'Yedi dakika boyunca odada kimse konuşmuyor. Defne bile. Sonra bir gitar başlıyor ve on yedi yaşındaki Ege şarkı söylüyor; sesi çatlıyor.', 'tarafc_dinle'],
      [N, 'Şarkının adı “Görüldü”. Son kıtası yarım: “Bir gün bir yokuşta biri bir kelime söyler mi?”', 'tarafc_dinle'],
      [N, 'Bant iki kez takılıyor. Şarkının sadece başını duyabiliyorsun; Ege’nin sesi on yedi yaşında, çatlak.', 'tarafc_yarim'],
      [N, 'Selin teybi kapatıyor. “Hadi” diyor. “Düğünün yeri yok. Yetmiş beş gün. Kriz masası.”']],
      next: 'g4c' },

    g4c: { set: 'oda', on: ['defne'], lines: [
      [N, 'Selin çıkınca Defne teybin kablosunu sarıyor, bir türlü bitiremiyor. Sarıp açıyor, sarıp açıyor.'],
      ['defne', 'Babam hukuku bırakmamı istiyor. İşletmeye geç, dükkânı sen alırsın, diyor. Un dükkânını.'],
      ['defne', 'Ben avukat olmak istiyorum. Arda’ya söyleyemedim, o da babamdan korkuyor zaten.'],
      [N, 'Kabloyu bırakıp sana bakıyor. Plak dinleyen, toplantıda elini kaldırıp aday olan kız; şimdi on dokuz yaşında görünüyor.']],
      ipucu: 'Defne bir akıl istemiyor belki. Ama ne dersen, bu gece borudaki vuruşlara kadar gidecek.',
      choices: [
        { t: '“Babana söyle. Toplantıda aday olduğun gibi. Ayağa kalk ve söyle.”', to: 'g5t', set: 'g4_defne_soyle' },
        { t: '“Önce Arda’ya söyle. Sonra ikiniz söylersiniz.”', to: 'g5t', set: 'g4_defne_arda' },
        { t: '“Bir yıl daha oku, sonra karar ver. Acele etme.”', to: 'g5t', set: 'g4_defne_bekle' }] },

    g5t: { set: 'kafe', on: [], lines: [
      [N, 'Kafenin kapısında yan masadaki iki teyze seni görünce dirsekleşiyor. Biri telefonunu kaldırıp ekranı arkadaşına gösteriyor.'],
      [N, 'Ekrandan kendi sesin geliyor. Hastane bahçesinde kaydettiğin mesaj; Nurten Teyze’nin gruplarından birinden buraya kadar gelmiş.'],
      [N, 'Teyzelerden biri sana el sallıyor. “Sen o sesli mesajdaki misin kuzum?” diye soruyor. “Biz üç gruba ilettik, kusura bakma.”', 'k6_ses_ege'],
      [N, 'Teyzelerden biri sana el sallıyor. “Fotoğrafçıya söyleyen sen misin kuzum?” diye soruyor. “Kırk kişiye ilettim, bilmem ki iyi mi ettim.”', 'k6_ses_alaz'],
      [N, 'Teyzelerden biri sana el sallıyor. “Ablana kutuyu açalım diyen sen misin kuzum?” diye soruyor. “Biz de merak ettik, ne çıktı?”', 'k6_ses_selin']],
      ipucu: 'Sözün mahalleye yayıldı. Ona sahip çıkmak ya da kaçmak, hikâyenin geri kalanında nasıl anılacağını belirler.',
      choices: [
        { t: '“Benim teyzeciğim. Ne dediysem arkasındayım.”', to: 'g5', set: 'g5_teyze_sahip' },
        { t: '“Benzetmişsiniz.” Başını önüne eğip içeri gir.', to: 'g5', set: 'g5_teyze_kac' },
        { t: 'Gül: “Lütfen dördüncü gruba iletmeyin.”', to: 'g5', set: 'g5_teyze_gul' }] },

    g5: { set: 'kafe', on: ['anne', 'sevim', 'selin', 'anneanne'], lines: [
      [N, 'Akşam Moda’daki kafede iki aile bir masanın etrafında. Sevim Hanım’ın kuzeninin bir otelde balo salonu var; yarı fiyatına, kasımda.'],
      [N, 'Necla Abla’nın gazinosu bu ay tadilatta. Belediyenin nikâh salonu boş ama yemek yok.'],
      [N, 'Annen her teklifi bir kâğıda yazıyor ve her birinin yanına bir eksi koyuyor. Sevim Hanım eksileri sayıyor.'],
      [N, 'Anneannen çayını karıştırıyor. Sonra kaşığı bırakıyor.'],
      ['anneanne', 'Benim yokuşum var. Yüz on dört metre. Bahçe, mahalle, erik. Muhtar Şükrü benim kurs arkadaşım.'],
      [N, 'Masada kimse bir şey demiyor. Sonra Selin telefonunu açıp yokuşun fotoğrafını büyütüyor.'],
      ['selin', 'Gelin yokuştan iner. Misafirler iki yanda. Masalar bahçede ve sokakta.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Muhtar mı?', y: 0, cevap: 'Muhtar. Sondan birinci. Ben sondan ikinci.' }, { t: 'Anneanne!', y: 1, ifade: 'kahkaha' }] }],
      ipucu: 'Bir düğün yeri, bir evin satılıp satılmayacağını da belirleyebilir.',
      choices: [
        { t: '“Yokuş. Başka yer yok.”', to: 'g5b', set: 'yer_yokus', adim: 'a7_mektup.yer', guven: { aile: +1 } },
        { t: '“Önce belediyede nikâh, sonra yokuşta yemek.”', to: 'g5b', set: 'yer_kucuk', adim: 'a7_mektup.yer', guven: { selin: +1 } },
        { t: '“Otel. Kasım. Garanti.”', to: 'g5b', set: 'yer_otel' }] },

    g5b: { set: 'kafe', on: ['anneanne', 'sevim', 'anne'], lines: [
      [N, 'Sevim Hanım ilk önce alkışlıyor. “Mahalle düğünü!” diyor. “Bunu yayınlamam lazım. Yayınlamayacağım. Ama lazım.”', 'yer_yokus'],
      [N, 'Selin tablosuna iki satır ekliyor: “Belediye, on dakika. Yokuş, bir gece.” İkisinin de yanına yeşil koyuyor.', 'yer_kucuk'],
      [N, 'Sevim Hanım kuzenini aramak için telefonunu çıkarıyor. Anneannen telefonu nazikçe elinden alıp masaya koyuyor.', 'yer_otel'],
      ['anneanne', 'Kasıma kadar bu evden ne kalır bilmem. Yokuş şimdi var. Yokuşta yapın.', 'yer_otel'],
      [N, 'Sonunda düğünün yeri belli oluyor: Kuzguncuk yokuşu, anneannenin evinin önü. Yetmiş beş gün sonra.'],
      [N, 'Anneannen kalkarken sana dönüyor. “Perşembe Bülent Bey son kez geliyor” diyor. “Sözleşmeyi bir daha okuyacağız. Sen de gel.”']],
      next: 'g5c' },

    g5c: { set: 'kafe', on: ['anne', 'sevim', 'selin'], lines: [
      [N, 'Garson hesabı masaya bırakıyor. Annen ile Sevim Hanım aynı anda uzanıyor; fiş ikisinin parmaklarının arasında kalıyor.'],
      ['sevim', 'Gülten Hanım, ayıp ediyorsunuz. Siz kız tarafısınız.'],
      ['anne', 'Kız tarafı hesap öder Sevim Hanım. Bırakın.'],
      [N, 'Fiş bir annenin elinden ötekine geçiyor. Garson ikisinin arasında makineyle bekliyor; Selin gözlerini kapatmış, kalem kapağını çiğniyor.']],
      ipucu: 'Bir kafe fişi, iki ailenin kimin evinde kimin misafir olduğunu soruyor.',
      choices: [
        { t: 'Kartını garsona uzat: “Ben ödedim, bitti.”', to: 'g6', set: 'g5_hesap_sen' },
        { t: 'Fişi ikiye yırt: “Yarı yarıya. Selin’in tablosuna öyle yazılsın.”', to: 'g6', set: 'g5_hesap_yari' },
        { t: 'Bırak, ikisi kendi aralarında çözsün.', to: 'g6', set: 'g5_hesap_birak' }] },

    g6: { set: 'kuzguncuk', on: ['anneanne', 'turgut'], soru: 'Anneannenin evi satılacak mı?', lines: [
      [N, 'Perşembe sabahı Kuzguncuk. Bülent Bey bu sefer güneş gözlüğüsüz geliyor; teklifi biraz yükseltmiş.'],
      [N, 'Turgut Dayı bahçe kapısında. Herkes borcunu biliyor; kimse ona bakamıyor, o da kimseye bakmıyor.', 'k4_dayi_soyle'],
      [N, 'Turgut Dayı bahçe kapısında. Borcunu bilen tek kişi sensin. Sana bakıyor ve gözleriyle bir şey istiyor.', 'k4_dayi_sakla'],
      [N, 'Anneannen sözleşmenin üçüncü sayfasını açıyor. “İki yıl kendi konutumu kendim temin ederim” diyor. Bu sefer kendi okuyor; yavaş, harf harf.', 'd7_sen_oku'],
      [N, 'Anneannen üçüncü sayfayı açıp parmağını o maddenin üstüne koyuyor. Geçen sefer sen okumuştun.', 'd7_oku_dogru'],
      [N, 'Anneannen üçüncü sayfayı açıyor. Geçen sefer okumadığın maddeyi bugün Bülent Bey kendisi okuyor: iki yıl evsizlik.', 'd7_atla'],
      ['anneanne', 'Kuzum. Ben bu evi Turgut için satarım. Sen ne dersen.'],
      [N, 'Satılırsa Turgut Dayı’nın borcu kapanır, anneannen düğünden sonra asansörlü bir daireye taşınır. Satılmazsa borcu bütün aile taksit taksit öder, bir yıl da kimse rahat etmez.']],
      ipucu: 'Bir evi satmak bir insanı kurtarır. Satmamak bir hayatı. Hangisinin bedelini kim ödeyecek?',
      choices: [
        { t: '“Satma anneanne. Borcu hep beraber öderiz. Babamın fırını, Kemal Bey, annemin altınları.”', to: 'g6b', set: 'k7_ev_kal', adim: 'a7_mektup.ev', guven: { aile: +1 },
          buyuk: 'Anneannene evi satma dedin. Dayının borcu bütün ailenin borcu oldu.' },
        { t: '“Sat anneanne. Dayımı kurtar. Asansörlü evde gözün de rahat eder.”', to: 'g6b', set: 'k7_ev_sat', adim: 'a7_mektup.ev', guven: { aile: -1 },
          buyuk: 'Anneannene evi sat dedin. Yokuştaki düğün bu evin son gecesi olacak.' }] },

    g6b: { set: 'kuzguncuk', on: ['anneanne', 'turgut'], lines: [
      [N, 'Anneannen sözleşmeyi ikiye katlayıp Bülent Bey’e geri uzatıyor. “Kendi konutumu kendim temin ederim” diyor. “Burası.”', 'k7_ev_kal'],
      [N, 'Bülent Bey bir süre kâğıda bakıyor. “Saygı duyarım Saniye Hanım” diyor ve gidiyor. Kapıda erik ağacına bir kez daha bakıyor.', 'k7_ev_kal'],
      [N, 'Turgut Dayı bahçe duvarına yaslanıp yere çöküyor. Anneannen yanına oturuyor ve oğlunun başını göğsüne bastırıyor. Kimse ağladığını görmesin diye.', 'k7_ev_kal'],
      [N, 'Anneannen kalemi alıyor. İmza atmıyor; başparmağını mürekkebe bastırıp kâğıda koyuyor. Mavi, titrek bir iz.', 'k7_ev_sat'],
      [N, 'Turgut Dayı bir şey söyleyecek gibi oluyor ama diyemiyor. Annesinin elini öpüp alnına koyuyor ve uzun süre öyle duruyor.', 'k7_ev_sat'],
      [N, 'Bülent Bey çıkarken erik ağacına bakıyor. “Düğünden sonra” diyor. “Bir ay sonra başlarız.”', 'k7_ev_sat'],
      [N, 'Parmaklıkta yeni bir kâğıt asılı. Anneannenin büyük, titrek harfleriyle: “SATILIK DEĞİL.”', 'k7_ev_kal'],
      [N, 'Parmaklıktaki levhanın üstüne bir kâğıt yapıştırılmış: “SATILDI.” Kimin yazdığını kimse sormuyor.', 'k7_ev_sat']],
      next: 'g6c' },

    g6c: { set: 'kuzguncuk', on: ['anne', 'baba', 'turgut'], lines: [
      [N, 'Öğlen anneannenin mutfak masasında aile toplanıyor. Masanın ortasında bir defter, bir hesap makinesi ve bir tabak erik var.', 'k7_ev_kal'],
      [N, 'Baban defteri açıyor. Fırının ilk ayının kârı, tek tek, kurşun kalemle yazılmış. Rakam küçük ama sıfır değil.', 'k7_ev_kal'],
      [N, 'Annen kolundan iki bileziği çıkarıp masaya koyuyor. “Düğünümde annem takmıştı” diyor. “Şimdi sırası.”', 'k7_ev_kal'],
      [N, 'Öğlen anneannenin mutfağında ilk koliyi topluyorsunuz. Anneannen fincanları gazete kâğıdına sarıyor; gazeteleri artık okuyabiliyor, o yüzden her birinde biraz duruyor.', 'k7_ev_sat'],
      [N, 'Annen pencerenin önünde duruyor. Erik ağacına bakıyor ve hiçbir şey demiyor. Baban arkasından gelip omzuna dokunuyor.', 'k7_ev_sat'],
      [N, 'Annen kafedeki hesabı hâlâ anlatıyor: “Çocuk benim yerime ödedi. Sevim Hanım’ın yüzünü görecektin.” Sevim Hanım’ı aramış, ertesi gün onun ısmarlamasına anlaşmışlar.', 'g5_hesap_sen'],
      [N, 'Selin’in tablosunda yeni bir sütun var: “Kim ne ödedi.” İlk satırı yırtık bir kafe fişi.', 'g5_hesap_yari'],
      [N, 'Kafedeki hesabı sonunda Sevim Hanım ödemiş; annen bu yüzden bugün ona üç tencere dolma göndermiş. Kavga dolmayla sürüyor.', 'g5_hesap_birak'],
      ['turgut', 'Ben bunu nasıl ödeyeceğim bilmiyorum. Hepinize.'],
      [N, 'Kimse cevap vermiyor. Turgut Dayı kravatını gevşetip çıkarıyor ve masanın üstüne, eriklerin yanına koyuyor.']],
      ipucu: 'Turgut Dayı bir şey bekliyor. Bir ceza mı, bir af mı, bilmiyor.',
      choices: [
        { t: '“Ödeyeceksin dayı. Her pazar bu bahçeyi beraber çapalayarak.”', to: 'g7m', set: 'g6c_capa', guven: { aile: +1 } },
        { t: 'Kravatı ona geri ver: “Tak bunu. Düğüne geleceksin.”', to: 'g7m', set: 'g6c_kravat', guven: { aile: +1 } },
        { t: 'Bir şey deme. Bir erik ver.', to: 'g7m', set: 'g6c_erik' }] },

    g7m: { set: 'kuzguncuk', on: ['alaz'], lines: [
      [N, 'Alaz yokuşun duvarındaki eski boyayı kazıyor; ışık ölçümü için düz bir yüzey arıyor. Boyanın altından tebeşirle yazılmış silik harfler çıkıyor.'],
      [N, 'İki harf, bir artı ve bir yıl. “S + H. 1962.” Harflerin etrafında, çocukça çizilmiş, yarım bir kalp.'],
      ['alaz', 'Altmış küsur yıl. Yağmur, boya, belediye. Tebeşir hâlâ duruyor. Kim bunlar?'],
      [N, 'Saniye ve Hikmet. Anneannenle deden. Anneannen bu duvarın önünden her gün geçiyor ve bunu göremiyor.']],
      ipucu: 'Bu duvarı kimse görmedi. Şimdi gören sensin ve ne yapacağın bir sırrı ya korur ya da birini çok mutlu eder.',
      choices: [
        { t: 'Alaz’a: “Bir fotoğrafını çek. Şipşakla. Anneannemin eline vereceğim.”', to: 'g7', set: 'g7_duvar_foto' },
        { t: 'Telefonla arayıp anneanneni hemen yokuşa çağır.', to: 'g7', set: 'g7_duvar_cagir' },
        { t: '“Dokunma. Yağmur silmediyse biz de silmeyelim.” Üstünü bir kartonla ört.', to: 'g7', set: 'g7_duvar_ort' }] },

    g7: { set: 'kuzguncuk', on: ['ege', 'alaz'], lines: [
      [N, 'Öğleden sonra yokuşu ölçüyorsunuz. Yüz on dört metre. Alaz gelinin yokuşu inerken güneşin tam arkasında olacağını hesaplıyor: saat altıyı on iki geçe.'],
      [N, 'Ege ses için en tepeyi istiyor. “Ses aşağı akar” diyor. “Yukarıdan çalarsam bütün yokuş duyar?”'],
      [N, 'Yokuşun duvarında bir tebeşir parçası duruyor. Ege kenara çekilip sana bakıyor; mektubun cevabını hâlâ vermedin.', '!mektup_iade'],
      [N, 'Ege tebeşiri sana uzatıyor. “Yedi yıl önce yazamadığın kelime” diyor. “Ya da başka bir kelime.”', 'mektup_iade'],
      [N, 'Alaz biraz ötede durup makinesini indiriyor. Bu kez çekmiyor.'],
      [N, 'Kafedeki teyzeleri Alaz da duymuş. “Arkasındayım demişsin” diyor gülerek. “Yokuşta herkes bunu konuşuyor.”', 'g5_teyze_sahip'],
      [N, 'Kafedeki teyzeler yokuşta da çıkıyor karşına. “Benzettik demiştin” diyorlar. “Ama bu sefer benzetmedik.”', 'g5_teyze_kac'],
      [N, 'Ege kafedeki teyzelerin videosunu telefonunda açıp gösteriyor. “Dördüncü gruba iletilmiş” diyor. “Beşinciye de?”', 'g5_teyze_gul']],
      ipucu: 'Duvara bir kelime yazmak, yedi yıllık bir soruyu cevaplamak demek. Ya da yeni bir soru sormak.',
      choices: [
        { t: 'Duvara yaz: “Kal.”', to: 'g7b', set: 'duvar_kal', guven: { ege: +2, alaz: -1 } },
        { t: 'Duvara yaz: “Merhaba. Ben…” ve adını yaz. Baştan başlayalım.', to: 'g7b', set: 'duvar_yeni', guven: { ege: +1 } },
        { t: 'Tebeşiri Alaz’a uzat: “Sen yaz. Ne görüyorsan.”', to: 'g7b', set: 'duvar_alaz', guven: { alaz: +2, ege: -1 } }] },

    g7b: { set: 'kuzguncuk', on: ['ege', 'alaz'], lines: [
      [N, 'Ege duvardaki kelimeye uzun süre bakıyor. Sonra gülüyor, yarısı burnundan, lise kantinindeki gibi. Kelimenin altına küçük bir kaset çiziyor.', 'duvar_kal'],
      [N, 'Ege elini uzatıyor. “Ege” diyor. “Memnun oldum?” Tokalaşıyorsunuz; Alaz uzaktan gözlerini deviriyor.', 'duvar_yeni'],
      [N, 'Alaz tebeşiri alıyor ve duvara bir dikdörtgen çiziyor. İçine iki çöp adam. Altına bir saat yazıyor: “Cumartesi. 18.00. Makinesiz.”', 'duvar_alaz'],
      [N, 'Ege tebeşir tozunu ellerinden silkeliyor. Bir şey söylemeden yokuşun tepesine, ses masasının yerine yürüyor.', 'duvar_alaz'],
      [N, 'Alaz yanına geliyor. Cebinden yedi şipşak fotoğraf çıkarıp sana veriyor. Arkalarında tek kelimeler: İlk, Kova, Yeşil, Sırt, Pencere, Başlangıç. Yedincinin arkası boş.'],
      ['alaz', 'Cumartesi Moda iskelesi. Altıda. Makinesiz gel; ben de makinesiz gelirim. Gelmezsen bir şey olmaz. Olur aslında, ama söylemem.']],
      ipucu: 'Cumartesi akşamı altı. Moda iskelesi. Makinesiz.',
      choices: [
        { t: '“Gelirim.”', to: 'g8', set: 'alaz_randevu', guven: { alaz: +1 } },
        { t: '“Düğünden sonra Alaz.”', to: 'g8', set: 'alaz_sonra' },
        { t: '“Gelmem. Kusura bakma.”', to: 'g8', set: 'alaz_hayir', guven: { alaz: -2 } }] },

    g8: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Gece eve dönüyorsun. Buzdolabında yeni kâğıt: “Yetmiş iki. Panik yok.” Babanın sargılı eliyle yazdığı belli; harfler eğri.'],
      [N, 'Kapının önünde bir kavanoz turşu duruyor. Üstünde Hasan Efendi’nin yazısı: “Defterdeki somun için. Perşembeyi beklemedim.”', 'g0_hasan_defter'],
      [N, 'Kapının önünde bir kavanoz turşu duruyor. Üstünde Hasan Efendi’nin yazısı: “Zafer Usta’nın günü için. Allah rahmet eylesin.”', 'g0_hasan_bedava'],
      [N, 'Merdivende Hasan Efendi’yle karşılaşıyorsun. Bir şey demiyor ama kapıya kadar çöp poşetini senin yerine taşıyor; bu ay her akşam taşıyacak.', 'g0_hasan_cep'],
      [N, 'Karacalar Resmi’ne bir mesaj düşüyor. Selin’den. Sana yazmış, belli ki gruba değil.', 'k3_selin_kac'],
      [N, 'Selin’den bir mesaj: “Perşembe sabah onda belediyede randevu aldım. Sadece ikimiz ve şahit kardeşim. Kimse bilmesin.”', 'k3_selin_kac'],
      [N, 'Karaca ve Aydın Düğün grubuna Onur’dan bir mesaj düşüyor. Selin’e yazmış, belli ki gruba değil.', '!k3_selin_kac'],
      [N, 'Onur’dan bir mesaj: “Belediyeden randevu aldım. Perşembe sabah onda. Sadece ikimiz ve iki şahit. Seni seviyorum efendim.”', '!k3_selin_kac'],
      [N, 'Grup bir dakika susuyor. Sonra Sevim Hanım yazıyor: “Ben de geliyorum.”'],
      [N, 'Ardından anneannen. Büyük harflerle, uzun bir aradan sonra: “BEN ŞAHİT OLACAĞIM.”'],
      [N, 'Annen mutfakta hiçbir şey demeden cam bezini eline alıyor. Sonra bırakıyor ve gülmeye başlıyor.'],
      [N, 'Anneannenden bir sesli mesaj daha geliyor, sana özel: “Fotoğrafı yastığımın altına koydum. Hikmet o gün bana tebeşir çaldı diye okuldan atılıyordu.”', 'g7_duvar_foto'],
      [N, 'Anneannen akşamüstü yokuşa gelmiş, parmağıyla harflere dokunup gülmüştü. Şimdi sana özel bir sesli mesaj atıyor: “Hikmet’in S’si hep tersti. Sen de gördün mü?”', 'g7_duvar_cagir'],
      [N, 'Kartonun altındaki duvarı kimse bilmiyor. Düğünden sonra anneannene göstermek için bir not yazıyorsun telefonuna: “Yokuş. Kartonun altı.”', 'g7_duvar_ort']],
      next: 'g9' },

    g9: { set: 'ev', mood: 'gece', on: ['arda'], son: true, lines: [
      [N, 'Gece yarısı kalorifer borusuna bir kez vuruluyor. Sonra iki kez. Sonra bir daha iki.'],
      [N, 'Arda odasından fırlayıp balkona çıkıyor. Dönüyor, kapıda sana bakıyor; yüzü kıpkırmızı.'],
      ['arda', 'İki vuruş. Kararlaştırdık. “Seni seviyorum” demek. Kimseye söyleme.'],
      ['arda', 'Bu akşam babasına söylemiş. Hukuku. Kemal Bey yarım saat susmuş, sonra “Avukat da un yer” demiş. Defne ağlayarak gülüyormuş.', 'g4_defne_soyle'],
      ['arda', 'Bana anlattı. Hukuku. Yarın beraber Kemal Bey’e söyleyeceğiz. Ben de yanında duracağım. Yani titreyerek.', 'g4_defne_arda'],
      ['arda', 'Bir şey diyecekti, demedi. “Bir yıl” dedi. Neyse. Bir yıl ne ki.', 'g4_defne_bekle'],
      [N, 'Telefonun titriyor. Ege’den bir ses kaydı: dedenin gitarıyla çalınmış birkaç akor. Altında tek satır: “Perşembe görüşürüz?”']],
      gelecek: 'Perşembe sabahı belediyede bir numaratör kırk yedi gösterecek. Ve anneannen adını yazmak için kalemi eline alacak.' }
  }
};
