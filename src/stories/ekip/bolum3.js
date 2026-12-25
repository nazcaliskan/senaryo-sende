import { N } from '../_ortak.js';
import { kadro } from './kadro.js';

// Hırsız Simit Bıraktı · Bölüm 3: "İki Rapor"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKIP_KANON.md
// Bodrumdan sonra kimlik müdürün çekmecesinde. Zeynep'e temize çıkaracak bir şey göstermek; kedinin kutusu ya da Ilgaz'ın
// eski kaydı; Tarık her şeyi anlatır: vitrini o kırdı, kapıyı o yaktı, küpeyi cebine o koydu, takım Sarıyer'de bir teknede.
// Şafakta barınak: Sermet, Saffet, bereli bir tekneci. Saat dokuzda Nuri Amca gerdanlığa bakar: yedi taşın yedisi cam.
// Mekânlar: resmi_daire (karakol), sokak (çıkmaz, eczane önü), sariyer_barinak (balıkçı barınağı).
// Okunan önceki bayraklar: k1_nuri_*, k2_gani_*, k2_mesaj_*, delil_anahtar.
// Büyük kararlar: k3_kutu_ac / k3_kutu_birak (r4) · k3_tarik_delil / k3_tarik_dayi (r7) · k3_baskin_ekip / _kayit / _yuz (r8, süreli).
// Mini oyunlar: e3kanit Zeynep'e ne gösteriyorsun (kanıt) · e3ara sokağa yeniden bak (ara) · r8 süreli karar.
// Genişletme (2026-12): r10s Saffet'in kedisi (e3_saffet_kedi / e3_saffet_ret -> r12a).

export const cast = { mudur: kadro.mudur, vedat: kadro.vedat };

export const bolum3 = {
  start: 'e3soguk',
  onceki: [
    ['Kuyumcunun bodrumunda kapı arkandan kilitlendi. Cebinden bir zümrüt küpe çıktı.'],
    ['Mahallenin istediği adamı, Gani’yi gözaltına aldın.', 'k2_gani_gozalti'],
    ['Gani’yi dinledin; motorunun boyası duvardakiyle tutmadı.', 'k2_gani_dinle'],
    ['Bodruma inmeden Cemil Amir’i aradın.', 'k2_mesaj_cemil'],
    ['Bodruma inmeden mesajı Zeynep’e gösterdin.', 'k2_mesaj_zeynep'],
    ['Bodruma kimseye söylemeden indin.', 'k2_mesaj_yalniz']],
  gorevler: [
    { id: 'e3_rapor', ad: 'İki rapor', alt: 'Müdürün masasında senin aleyhine bir rapor var. Sabaha kadar ikincisini yaz.',
      adimlar: [{ id: 'kanit', ad: 'Seni temize çıkaracak delili göster' }, { id: 'sokak', ad: 'İlk gecenin sokağına yeniden bak' },
        { id: 'tarik', ad: 'Tarık’ı konuştur' }, { id: 'takim', ad: 'Takımı bul' }], gerek: 3,
      odul: { guven: { ilgaz: +1 }, not: 'Ilgaz bunu beğendi ♥ · ipucu: taşa ışık tutan, taşın yalanını görür.' } }],
  nodes: {

  e3soguk: { set: 'sariyer_barinak', mood: 'safak', soguk: true, lines: [
    [N, 'Saat altı otuz. Bir balıkçı barınağı, sisin içinde sallanan tekneler.'],
    [N, 'Bir el bir kutunun kapağını kaldırıyor. İçeriden yeşil bir ışık vuruyor; o ele, o yüze.'],
    [N, 'Yedi saat önce bir bodrumda kilitliydin. Şimdi o kutuya on adım uzaktasın.']],
    next: 'r1' },

  r1: { set: 'resmi_daire', mood: 'gece', bolum: 'Bölüm 3 · İki Rapor', on: ['zeynep', 'cemil'], lines: [
    [N, 'Saat bir. İfade odası. Bu sefer masanın öbür tarafındasın.'],
    [N, 'Cemil Amir pervaza yaslanmış, beli hâlâ elinde. Seni bodrumdan o çıkardı; o beş dakikayı beklediğine pişman, kimsenin yüzüne bakmıyor.', 'k2_mesaj_cemil'],
    [N, 'Zeynep’in yüzü hâlâ bembeyaz. Kapıyı o açtı; telsizin taşın üstündeki sesini o duydu.', 'k2_mesaj_zeynep'],
    [N, 'Kapıyı bekçi açtı. Zeynep olanı senden değil, müdürün telefonundan öğrendi.', 'k2_mesaj_yalniz']],
    next: 'r1b' },

  r1b: { set: 'resmi_daire', mood: 'gece', on: ['zeynep', 'cemil'], lines: [
    [N, 'Masanın ortasında, delil poşetinde, küçük bir zümrüt küpe duruyor. Kimliğin müdürün çekmecesinde.'],
    ['zeynep', 'Müdür sabah dokuzda bir rapor yazacak. Rapora göre bir polis kuyumcunun bodrumunda zümrüt çalmaya çalıştı.'],
    ['zeynep', 'Bana bir sebep ver. Bu raporu yırtmam için tek bir sebep.'],
    ['cemil', 'Komiserim, bu çaylak iki haftalık bile değil. İki haftalık polis zümrüt çalacaksa önce kalem tutmayı öğrenir.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Ben koymadım.', y: 0, cevap: 'Biliyorum. Ama bilmek yetmiyor.' }, { t: '(küpeye bak)', y: 0 }] }],
    next: 'e3kanit' },

  // Mini oyun (kanıt): Zeynep'e seni temize çıkaracak bir şey göster.
  e3kanit: { set: 'resmi_daire', mood: 'gece', on: ['zeynep', 'cemil'], lines: [
    ['zeynep', 'Müdür sabah bir küpe görecek. Ona başka bir şey göstermem lazım. Ne var elinde?']],
    ipucu: 'Küpe senin cebinden çıktı. Ona karşı, kimin ne zaman ne yaptığını gösteren bir şey lazım.',
    oyun: { tur: 'kanit', kim: 'zeynep', soru: 'Zeynep’e ne gösteriyorsun?', esyalar: [
      { id: 'kamera', delil: 'kamera', sonuc: 'dogru', tepki: 'Zeynep kaydı görünce kalemini bırakıyor. “Kasklı bir çocuk, arka kapı, saat üç. Bu küpeden ağır basar.”' },
      { id: 'police', delil: 'police', sonuc: 'dogru', tepki: '“İki ayda üç katı” diyor Zeynep. “Müdür rakam sever. Bu rakamı sevmeyecek.”' },
      { id: 'arka', delil: 'rehin_arkasi', sonuc: 'dogru', tepki: 'Zeynep kâğıdın arkasını ışığa tutuyor. “Rehin önde, ev arkada. Bunu bir çaylak uyduramaz.”' },
      { id: 'kupe', delil: 'kupe', sonuc: 'yanlis', tepki: 'Zeynep yüzünü buruşturuyor. “Küpeyi gösterme. Küpe zaten senin aleyhine.”' },
      { id: 'simit', delil: 'simit', sonuc: 'komik', tepki: 'Cemil Amir gülmemek için bıyığını ısırıyor. Zeynep: “Müdüre yarım simit mi götüreyim?”' },
      { id: 'kalem', ad: 'Ters tuttuğun kalem', t: 'İlk gece eczacının fark ettiği kalem.', sonuc: 'komik', tepki: 'Zeynep kalemi alıp düz çeviriyor, geri veriyor. “Delil değil ama doğru tutmaya başlamışsın.”' }] },
    choices: [
      { t: 'Seni temize çıkaracak bir şey gösterdin.', to: 'r2m', sonuc: 'dogru', set: 'e3_temiz', guven: { zeynep: +1 }, adim: 'e3_rapor.kanit' },
      { t: 'Zeynep ikna olmadı.', to: 'r2m', set: 'e3_supheli' }] },

  r2m: { set: 'resmi_daire', mood: 'gece', on: ['mudur', 'zeynep', 'cemil'], soru: 'Müdüre ne diyeceksin?', lines: [
    [N, 'Kapı vurulmadan açılıyor. İçeri gri saçlı, kravatı gecenin bu saatinde bile sıkı bir adam giriyor: Müdür Hikmet, herkesin patronu.'],
    ['mudur', 'Gece birde beni yatağımdan kaldıran bir dosya. Tebrikler. Bir polisin cebinden zümrüt çıkmış.'],
    ['zeynep', 'Müdürüm, kayıtlar başka bir şey söylüyor. Kasklı biri, arka kapı, sahte bir soygun.', 'e3_temiz'],
    ['zeynep', 'Müdürüm, sabaha kadar zaman istiyorum. Çaylak için değil, dosya için.', 'e3_supheli'],
    ['mudur', 'Sabah dokuzda kuyumcunun önünde basın olacak. Ben o kameralara ya bir hırsız ya bir takım göstereceğim. Hangisi olacağı sizin işiniz.'],
    [N, 'Müdür masadaki küpeye bakıyor, sonra sana. İlk kez bir şey sormasını bekliyorsun; sormuyor.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Ben koymadım müdürüm.', y: 0, cevap: 'Herkes öyle der. Sen de öyle de, dokuza kadar.' }, { t: '(ayağa kalk)', y: 0 }] }],
    ipucu: 'Bu adam sonucu sever, yolu sevmez. Ona ne verirsen sana o kadar alan bırakır.',
    choices: [
      { t: '“Dokuza kadar zaman verin müdürüm. Takımı getireceğim.”', to: 'r2', set: 'mudur_soz', guven: { zeynep: +1 } },
      { t: '“Küpeyi cebime koyan bulunmadan bu dosya kapanmaz.”', to: 'r2', set: 'mudur_ret', guven: { cemil: +1 } }] },

  r2: { set: 'resmi_daire', mood: 'gece', on: ['zeynep', 'cemil', 'mudur'], soru: 'Sabaha kadar ne yapacaksın?', lines: [
    ['mudur', 'Getir o zaman. Dokuzda ya takım ya kimlik, ikisi birden olmaz.', 'mudur_soz'],
    ['mudur', 'Bu dosya ben ne dersem o zaman kapanır. Dokuzda görüşürüz.', 'mudur_ret'],
    ['zeynep', 'Bu yeter. Raporu yırtmıyorum ama müdüre benim raporum da gidecek. İki rapor. Hangisi sabaha doğru çıkarsa o kalır.', 'e3_temiz'],
    ['zeynep', 'Bu yetmez. Ama raporu imzalamayacağım. Sabaha kadar bana bir şey getir.', 'e3_supheli'],
    ['cemil', 'Rozetsiz polis olmaz derler. Ben rozetsiz çok polis gördüm, rozetli çok hırsız da. Sabaha sekiz saat var.'],
    [N, 'Zeynep telefonunu masaya bırakıyor; ekranda ilk gecenin fotoğrafları. Cemil Amir ise kapıyı açık tutuyor; dışarısı karanlık.']],
    ipucu: 'Fotoğraflar gördüğünü gösterir. Sokak, görmediğini.',
    choices: [
      { t: 'Zeynep’in telefonunu al, ilk gecenin fotoğraflarına tek tek bak', to: 'r3', set: 'foto_bakti', guven: { zeynep: +1 } },
      { t: 'Kapıdan çık, doğruca ilk gecenin sokağına git', to: 'r3', set: 'dogruca', guven: { cemil: +1 } }] },

  r3: { set: 'sokak', mood: 'gece', on: ['cemil'], lines: [
    [N, 'Fotoğraflar birbirinin aynı: cam, kadife, simit. On dördüncüsünde kenarda brandalı arabanın altından bir kuyruk görünüyor; kuyruğun yanında küçük, yeşil bir parıltı.', 'foto_bakti'],
    [N, 'Sokak ilk gecenin sokağı. Kuyumcunun vitrinine tahta çakılmış; tahtaya biri tebeşirle bir kedi çizmiş, kuyruğu kıvrık.', 'dogruca']],
    next: 'r3b' },

  r3b: { set: 'sokak', mood: 'gece', on: ['cemil'], lines: [
    [N, 'Cemil Amir seninle geliyor; beli ağrıdığı için yavaş yürüyor. Fırının kepengi inik, eczanenin yeşil ışığı yanıyor.'],
    ['cemil', 'Ben de bir kere açığa alındım çaylak. Yirmi yıl önce. Bir hikâye yüzünden. Anlatmam.'],
    ['cemil', 'Ama şunu söyleyeyim: o sabah kimliğimi geri veren adam bana tek bir şey dedi. “Sokağa dön, sokak sana borçlu.”']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Hangi hikâye?', y: 0, cevap: 'Bir keçi. Yeter bu kadar.' }, { t: 'Sokak bana borçlu mu?', y: 1, cevap: 'Daha değil. Ama birazdan olacak.' }, { t: '(sus)', y: 0 }] }],
    next: 'e3ara' },

  // Mini oyun (ara): ilk gecenin sokağına yeniden bak.
  e3ara: { set: 'sokak', mood: 'gece', lines: [
    [N, 'Saat iki. Sokak ilk geceki kadar sessiz. Bu sefer kimse seni beklemiyor.']],
    ipucu: 'İlk gece kalabalıktın. Şimdi yalnızsın; sokağın sana söylediklerini duyabilirsin.',
    oyun: { tur: 'ara', soru: 'İlk gecenin sokağında ne değişti?', gerek: 2, hak: 4,
      noktalar: [
        { yer: 'araba', ad: 'Park etmiş araba', t: 'Arabanın altında bu sefer kedi yok. Ama asfaltta, tekerleğin dibinde minicik bir yeşil cam kırıntısı parlıyor.' },
        { yer: 'rogar', ad: 'Yerdeki gazete', t: 'Yerdeki gazetede yeni bir lastik izi. Bu akşam da biri arka sokaktan ışıksız geçmiş.' },
        { yer: 'golge', ad: 'Kepenkler', t: 'Kepenklerin dibinden fırının kırık arka penceresine uzanan bir pati izi dizisi. Çamurlu, taze.' },
        { yer: 'pencere', ad: 'Karşı balkon', bos: true, t: 'Karşı balkonda yine aynı teyze, yine elinde çay. Saat ikide. Bu kadın hiç uyumuyor.' },
        { yer: 'kaldirim', ad: 'Kaldırım', bos: true, t: 'Kaldırımdaki terlik teki hâlâ orada. Sahibi aramamış.' }],
      sonucMetni: { tamam: 'Yeşil bir kırıntı, taze pati izleri, ışıksız bir motor daha. Kedi parlak şeyleri bir yere taşıyor.', eksik: 'Cemil Amir öksürüyor. Sokak sana bu gecelik bu kadarını söyleyecek.' } },
    choices: [
      { t: 'Sokağa yeniden baktın.', to: 'r4', sonuc: 'tamam', set: 'e3_sokak', adim: 'e3_rapor.sokak' },
      { t: 'Sokaktan geçip gittin.', to: 'r4', set: 'e3_sokak_yok' }] },

  r4: { set: 'sokak', mood: 'gece', on: ['cemil', 'ilgaz'], soru: 'Kutuyu mu açacaksın, kaydı mı izleyeceksin?', lines: [
    [N, 'Çıkmazın ağzında tekir oturuyor. Seni görünce kalkıp fırının kırık penceresine yürüyor, bir dönüp bakıyor.'],
    [N, 'İlk gece avucuna anahtar bırakan kedi bu. Seni tanıyor; bekliyor.', 'delil_anahtar'],
    [N, 'İlk gece telsizle kuşatmaya çalıştığın kedi bu. Yine de kaçmıyor; bekliyor.', '!delil_anahtar'],
    [N, 'Pencerenin içinden incecik miyavlamalar geliyor. Kartonun kenarında bir şey parlıyor; yeşil mi, gümüş mü, buradan seçemiyorsun.'],
    [N, 'Aynı anda karşıda eczanenin kapısı çınlıyor. Ilgaz kapıda, elinde dizüstü bilgisayar.'],
    ['ilgaz', 'Kaydı başa sardım. Üçten önceye. İki kırkta arka sokakta biri kaskını çıkarıyor. Yüzü görünüyor. Gel.'],
    ['cemil', 'Kedi kaçmaz, kayıt da kaçmaz çaylak. Ama ikisine birden yetişemezsin, sabaha az kaldı.']],
    ipucu: 'Kedi parlak şeyleri bir yere taşıyor. Ilgaz bir yüz bulmuş. Hangisinin peşinden gidersen o kapı açılır.',
    choices: [
      { t: 'Kedinin peşine düş: fırının kırık penceresine, kutuya', to: 'r5', set: 'k3_kutu_ac', guven: { cemil: +1 },
        buyuk: 'Kedinin kutusunu açtın. Çıkmazın sırrı artık sende.' },
      { t: 'Ilgaz’la otur: “Göster. Kim o?”', to: 'r6', set: 'k3_kutu_birak', guven: { ilgaz: +1 },
        buyuk: 'Kediyi yavrularıyla bıraktın, Ilgaz’ın kaydına oturdun.' }] },

  r5: { set: 'sokak', mood: 'gece', on: ['cemil'], lines: [
    [N, 'Fırının kırık penceresinden içeri uzanıyorsun. Un ve küf kokusu; kartonun içinde üç yavru ve yavruların altında parlayan bir yığın.'],
    [N, 'Üç yüzük, bir kol saati, kırmızı etiketli bir anahtar daha, bir zümrüt küpe ve kenarı ezik, gümüş bir düdük. Düdüğün üstünde kazınmış iki harf: C.A.'],
    [N, 'Küpe, cebinden çıkanın ikizi. Kedi takımın bir parçasını Saffet’in bodrumundan çoktan taşımış; takım o bodrumdaydı.'],
    ['cemil', 'Düdüğüm. İki yıl önce bu çıkmazda düşürdüm. Kimse inanmadı.'],
    [N, 'Cemil Amir düdüğü avucunda tutuyor ve bir süre konuşmuyor. Sonra boynuna asıyor.'],
    ['cemil', 'Kedi muhbir, sen polis. Müdüre ikisini birden anlatmak sana düştü. Şimdi Tarık’ı bulalım.']],
    tepki: [{ satir: 3, secenekler: [{ t: 'İnanıyorum amirim.', y: 1, cevap: 'Şimdi kolay. İki yıl önce inanacaktın.' }, { t: '(düdüğü uzat)', y: 1 }] }],
    next: 'r5b' },

  r5b: { set: 'sokak', mood: 'gece', on: ['ilgaz', 'cemil'], lines: [
    [N, 'Pencereden çıkarken kedinin pençesi bileğinde ince, kırmızı bir çizgi bırakmış. Eczanenin kapısı açılıyor; Ilgaz elinde tentürdiyotla bekliyor.'],
    ['ilgaz', 'Gece üçte fırının penceresine giren bir polis gördüm. Ya hırsızdır dedim, ya çaylak.'],
    [N, 'Bileğini tutup pamuğu bastırıyor. Yakıyor; belli etmiyorsun. Ilgaz belli etmediğini görüyor.'],
    ['ilgaz', 'Kedi sana yavrularını emanet etti, farkında mısın? Bunu kimseye yapmaz.'],
    ['ilgaz', 'Kayıttaki yüz Tarık’ın. İki kırkta kaskını çıkarıp ensesini kaşıyor, üç saniye ışığa bakıyor.']],
    tepki: [{ satir: 3, secenekler: [{ t: 'Emanet mi?', y: 1, cevap: 'Emanet. Bak, kapıda oturmuş seni bekliyor.' }, { t: '(bileğine bak)', y: 0 }, { t: 'Acımadı.', y: -1, cevap: 'Acıdı. Kulakların kızardı.' }] }],
    next: 'r6h' },

  r6: { set: 'sokak', mood: 'gece', on: ['ilgaz', 'cemil'], soru: 'Ilgaz’a ne diyeceksin?', lines: [
    [N, 'Eczanenin tezgâhında ekran. 02.40: arka sokakta biri motordan iniyor, kaskını çıkarıp ensesini kaşıyor. Yüzü sokak lambasında üç saniye görünüyor.'],
    [N, 'Yirmi yaşlarında, zayıf, sakız çiğneyen bir yüz. Tarık.'],
    ['ilgaz', 'Bu kaydı kopyaladım, bir de kendime. Biri bunu silmeye gelirse diye. Eczacılar paranoyaktır.'],
    [N, 'Ilgaz bilgisayarı kapatıyor. Gözlüğünün arkasında yorgun, ama bir şey söylemek ister gibi bakıyor.']],
    ipucu: 'Ilgaz gece boyunca senin için çalıştı. Bir şey söylemesini bekliyor, belki sen de.',
    choices: [
      { t: 'Ilgaz’ın elini bir an tut: “Bu bitince. Söz.”', to: 'r6b', set: 'ilgaz_soz', guven: { ilgaz: +1 } },
      { t: 'Bilgisayarı al, koş: “Sonra Ilgaz. Sonra.”', to: 'r6b', set: 'ilgaz_bekle', guven: { zeynep: +1 } }] },

  r6b: { set: 'sokak', mood: 'gece', on: ['ilgaz'], lines: [
    [N, 'Ilgaz bir şey söylemiyor, gözlüğünü düzeltiyor. Elini çekmiyor; bu, onda evet demek.', 'ilgaz_soz'],
    [N, 'Ilgaz başını sallıyor, bilgisayarı uzatıyor. Sen koşarken kapıda kalıyor; ışığı söndürmüyor.', 'ilgaz_bekle']],
    next: 'r6h' },

  r6h: { set: 'kuzguncuk', mood: 'safak', on: ['husnu', 'cemil'], soru: 'Hüsnü’den ne isteyeceksin?', lines: [
    [N, 'Saat dört. Yokuşun başında Hüsnü tezgâhını kuruyor; fırından ilk simitler gelmiş, demlik tüpün üstünde.'],
    ['husnu', 'Gelin bakalım. Bu saatte polis gelirse ya kavga vardır ya hırsız, derdim. Sizde ikisi de yok; sizde yorgunluk var.'],
    ['husnu', 'Cemil, o düdük mü boynundaki? Yok artık. İki yıl dedin, kimse inanmadı. Ben inanmıştım ama.', 'k3_kutu_ac'],
    ['cemil', 'Sen keçiye de inanmıştın Hüsnü.', 'k3_kutu_ac'],
    ['husnu', 'Keçiye bütün karakol inandı Cemil, kimse söylemedi.', 'k3_kutu_ac'],
    ['husnu', 'Neyse. Ne istersin evlat? Bu yokuşta benim bilmediğim pencere yok.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Yorgunuz Hüsnü Abi.', y: 1, cevap: 'Belli. Otur bir dakika, çay hazır.' }, { t: '(tezgâha yaslan)', y: 0 }] }],
    ipucu: 'Hüsnü bu yokuşun her penceresini bilir. Ondan ne istediğin, onun sana neyi anlatacağını belirler.',
    choices: [
      { t: '“Tarık nerede Hüsnü Abi?”', to: 'r6i', set: 'husnu_tarik', guven: { cemil: +1 } },
      { t: '“Nuri Amca nasıl?”', to: 'r6i', set: 'husnu_nuri' },
      { t: '“Bir simit, bir çay. Gerisi sonra.”', to: 'r6i', set: 'husnu_simit' }] },

  r6i: { set: 'kuzguncuk', mood: 'safak', on: ['husnu', 'cemil'], lines: [
    ['husnu', 'Bütün gece motorla yokuşta dolandı. Işıksız. Şimdi fırının arkasında, motorun yanında oturuyor, sigara içiyor. Korkuyor o çocuk.', 'husnu_tarik'],
    ['husnu', 'Uyumuyor. Pencerede oturuyor, yokuşa bakıyor. Saniye’nin fotoğrafını soruyor, yandı diyemiyorum.', 'husnu_nuri'],
    [N, 'Hüsnü simidi ikiye bölüp yarısını sana veriyor, parasını almıyor. Sıcak.', 'husnu_simit'],
    ['husnu', 'Tarık’ı sorarsan, fırının arkasında. Gece boyunca ışıksız dolandı.', '!husnu_tarik'],
    [N, 'Telefonun titriyor. Zeynep: “Tarık’ı aldım. Kaçmaya çalıştı. Karakola gel.”']],
    next: 'r7' },

  r7: { set: 'resmi_daire', mood: 'gergin', on: ['tarik', 'zeynep'], soru: 'Tarık’la nasıl konuşacaksın?', lines: [
    [N, 'Saat dört buçuk. Zeynep Tarık’ı fırının arkasında yakalamış; motorunu bırakıp kaçmaya çalışırken.'],
    [N, 'Kırmızı motor karakolun önünde, plakasının üstünde Karan Gayrimenkul’ün küçük altın çıkartması.'],
    [N, 'Tarık ifade odasında, deri ceketi sandalyenin arkasında. Elindeki yara bandı kararmış. Sakız yok; ağzı kurumuş.'],
    ['tarik', 'Ben bir şey yapmadım. Ben gece Kartal’daydım.'],
    ['zeynep', '{ad}, senin vakan. Ben kapıdayım.']],
    tepki: [{ satir: 3, secenekler: [{ t: 'Kartal mı?', y: 0, cevap: 'Kartal. Yani... Kartal tarafı.' }, { t: '(sandalyeyi çek, otur)', y: 0 }] }],
    ipucu: 'Bu çocuk korkuyor. Korkan insan ya kanıtın önünde ya da bir elin önünde açılır.',
    choices: [
      { t: 'Delilleri tek tek diz: kask, vizör, kayıt. “Şimdi sen anlat.”', to: 'r7b', set: 'k3_tarik_delil', guven: { zeynep: +1 }, adim: 'e3_rapor.tarik',
        buyuk: 'Tarık’ı delillerle sıkıştırdın. Konuştu ama sana küs.' },
      { t: 'Yanına çömel, sesini alçalt: “Dayın seni harcadı Tarık. Sen harcanacak biri değilsin.”', to: 'r7b', set: 'k3_tarik_dayi', guven: { cemil: +1 }, adim: 'e3_rapor.tarik',
        buyuk: 'Tarık’a bir el uzattın. Bu çocuk sana borçlu.' }] },

  r7b: { set: 'resmi_daire', mood: 'gergin', on: ['tarik', 'zeynep'], lines: [
    [N, 'Kaskı, vizör parçasını, kaydın fotoğrafını masaya diziyorsun. Tarık bakıyor, bakıyor; sonra ellerini yüzüne kapatıyor.', 'k3_tarik_delil'],
    [N, 'Tarık’ın yanına çömeliyorsun. Bir süre ikiniz de konuşmuyorsunuz. Sonra Tarık’ın gözleri doluyor; burnunu çekip duvara bakıyor.', 'k3_tarik_dayi'],
    ['tarik', 'Anahtarı dayım verdi. “İçeriden kır, kimseye bir şey olmaz” dedi. Sigorta öder, borç kapanır.'],
    ['tarik', 'Kapıyı Sermet Bey’in adamı söyledi. “Korkutacaksın, yakmayacaksın” dedi. Ben yalnızca biraz benzin döktüm. Çok yandı.'],
    ['tarik', 'Bodrumu da ben kurdum. Küpeyi cebine ben koydum. Dayım koy dedi.']],
    next: 'r7c' },

  r7c: { set: 'resmi_daire', mood: 'gergin', on: ['tarik', 'zeynep'], lines: [
    ['zeynep', 'Takım nerede Tarık?'],
    ['tarik', 'Sarıyer. Balıkçı barınağı. Bir teknede. Sabah altı buçukta biri alacak. Bereli biri. Dayımla Sermet Bey de orada olacak.'],
    ['tarik', 'Bana bir şey olmasın. Ben yalnızca simit yiyordum o gece. Simidi düşürdüm, alamadım.'],
    [N, 'Zeynep saatine bakıyor: dört kırk. Sarıyer yarım saat. Arabanın anahtarını sana atıyor.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Simit seninmiş.', y: 0, cevap: 'Yarısı. Öbür yarısı Nuri Amca’nındı galiba.' }, { t: '(ayağa kalk)', y: 0 }] }],
    next: 'r7e' },

  r7e: { set: 'resmi_daire', mood: 'gergin', on: ['tarik', 'zeynep'], soru: 'Tarık bu gece nerede kalacak?', lines: [
    ['tarik', 'Anneme söyleyecek misiniz? Annem Kartal’da. Gerçekten Kartal’da.'],
    ['zeynep', 'Savcı sabah karar verir. Bu gece ya nezarette kalır ya da biri ona kefil olur.'],
    [N, 'Kapının camından Hüsnü’nün yüzü görünüyor; tezgâhı bırakıp gelmiş. Elinde bir poşet simit, bir de termos.']],
    ipucu: 'Bu çocuk bu gece ya demirin arkasında ya da bir sofrada uyuyacak. Sabah hangisinden kalktığını hatırlayacak.',
    choices: [
      { t: '“Nezarette kalsın. Usulüne uygun.”', to: 'r7f', set: 'tarik_nezaret', guven: { zeynep: +1 } },
      { t: '“Hüsnü Abi kefil olsun. Sabah savcıya o getirsin.”', to: 'r7f', set: 'tarik_husnu', guven: { cemil: +1 } }] },

  r7f: { set: 'resmi_daire', mood: 'gergin', on: ['tarik', 'husnu', 'zeynep'], lines: [
    [N, 'Tarık başını sallıyor. Nezarethanenin demirli kapısına giderken bir kez dönüyor, sana değil, Hüsnü’nün poşetine bakıyor.', 'tarik_nezaret'],
    ['husnu', 'Gel oğlum. Nuri Amca da bizde. Ona bir özür borcun var, bu sabah ödersin.', 'tarik_husnu'],
    [N, 'Tarık Hüsnü’nün arkasından çıkarken kapıda duraklıyor. “Sağ ol” diyor; kime dediği belli değil.', 'tarik_husnu']],
    next: 'r7d' },

  r7d: { set: 'sariyer_sahil', mood: 'gece', on: ['zeynep'], soru: 'Zeynep’e ne diyeceksin?', lines: [
    [N, 'Sahil yolu bomboş. Sen sürüyorsun, Zeynep yanında, defteri dizinde. Cemil Amir arkada uyuyor gibi yapıyor.'],
    ['zeynep', 'İlk vakam bir kayıp çocuktu. Yedi yaşında. Bütün mahalle iki gün aradı, köpekler, helikopter.'],
    ['zeynep', 'Üçüncü gün evlerine gittim. Kimsenin bakmadığı dolabı açtım. Battaniyelerin arasında uyuyordu. Korkmuş, saklanmış, sonra uyuyakalmış.'],
    [N, 'Zeynep pencereden denize bakıyor. Kalemin kapağını dişlemiyor.'],
    ['zeynep', 'Herkes büyük şeyi arar. Ben dolabı açarım. Sen de bu gece bir dolap açtın.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Sonra ne oldu?', y: 1, cevap: 'Annesi bana bir kek yaptı. Hâlâ en iyi tutanağım o kek.' }, { t: '(yola bak)', y: 0 }] }],
    ipucu: 'Zeynep kimseye kendinden söz etmez. Bu sabah ettiyse, bir cevap bekliyor.',
    choices: [
      { t: '“Neden bunu bana anlatıyorsunuz komiserim?”', to: 'r8', set: 'zeynep_neden', guven: { zeynep: +1 } },
      { t: '“Bu sabah ikinci dolabı da açacağız.”', to: 'r8', set: 'zeynep_dolap', guven: { cemil: +1 } }] },

  r8: { set: 'sariyer_barinak', mood: 'safak', on: ['sermet', 'saffet', 'vedat'], soru: 'Ne yapacaksın?', lines: [
    [N, '“Çünkü bugün müdür sana kapısını açacak, ben de buna hazır olmanı istiyorum” diyor Zeynep. Sonra susuyor.', 'zeynep_neden'],
    [N, 'Zeynep bir şey demiyor ama defterini kapatıp cebine koyuyor. Hazır.', 'zeynep_dolap'],
    [N, 'Altı yirmi. Barınakta sis. Zeynep ile Cemil Amir iskelenin başında, kasaların arkasında. Sen bir teknenin gölgesindesin.'],
    [N, 'Sermet bir kutu taşıyor; Saffet arkasında, paltosunun yakası kalkık. Mendireğin ucunda bir tekne yaklaşıyor; kıçında bereli bir adam.'],
    ['sermet', 'Kutuyu al ve git. Bundan sonra bu işte benim adım yok. Hanımefendi’ye de söyle, kâğıtlar tamam.'],
    [N, 'Bereli adam bir şey söylemiyor; halatı mendireğe atıyor. Sermet kutuyu uzatmak için bir adım atıyor.']],
    sure: 10, ipucu: 'Gürültü kalabalık getirir, kayıt delil getirir, yüzün de bir cevap. Birkaç saniyen var.',
    choices: [
      { t: 'Telsizle bütün ekipleri çağır, barınağı karadan ve denizden kuşattır', to: 'r9', set: 'k3_baskin_ekip', guven: { cemil: -1 }, adim: 'e3_rapor.takim',
        buyuk: 'Barınağa bütün ekipleri çağırdın. Sabah haberlerdesin.' },
      { t: 'Telefonun kayıt düğmesine bas, bir dakika daha bekle', to: 'r9', set: 'k3_baskin_kayit', varsayilan: true, guven: { zeynep: +1 }, adim: 'e3_rapor.takim',
        buyuk: 'Barınakta bir dakika bekleyip kayda aldın. “Hanımefendi” lafı telefonunda.' },
      { t: 'Ayağa kalk, mendireğe yürü: “Günaydın Sermet Bey. Kutuyu yere bırakın.”', to: 'r9', set: 'k3_baskin_yuz', guven: { cemil: +1 }, adim: 'e3_rapor.takim',
        buyuk: 'Barınakta Sermet’in karşısına tek başına çıktın. Yüzünü unutmayacak.' }] },

  r9: { set: 'sariyer_barinak', mood: 'gergin', on: ['sermet', 'saffet'], soru: 'Kime döneceksin?', lines: [
    [N, 'Sirenler sisi yırtıyor. Bereli adam halatı kesip motoru açıyor; tekne bir dakikada sisin içinde kayboluyor. Sermet kutuyu iskeleye bırakıp ellerini kaldırıyor.', 'k3_baskin_ekip'],
    [N, 'Bir dakika. Sermet “Yedi taş yedi ev, benim payım bir taş” diyor, bereli adam gülüyor. Sonra Cemil Amir’in düdüğü çalıyor; tekne sisin içine kaçıyor.', 'k3_baskin_kayit'],
    [N, 'Sermet donup kalıyor. Bereli adam halatı bırakıp tekneyi çeviriyor. Sermet bir sana, bir kaçan tekneye bakıyor ve kutuyu yavaşça yere koyuyor.', 'k3_baskin_yuz'],
    ['sermet', 'Cesursunuz polis {kh}. Ya da çok yorgunsunuz. İkisi de aynı yere çıkar.', 'k3_baskin_yuz'],
    [N, 'Kutuyu açıyorsun: koyu yeşil kadife, yedi büyük zümrütlü gerdanlık ve bir yüzük. Küpelerin yuvası boş; yüzüğün de taşı yok.'],
    [N, 'Sermet’in parmağındaki mühür yüzükte koyu yeşil, büyük bir taş parlıyor. Saffet kayığa bakıyor, sonra yere.'],
    ['saffet', 'Ben bir şey bilmiyorum. Ben yalnızca kutuyu getirdim. Kutu benim kutum, içindeki benim takımım.']],
    ipucu: 'Biri borcunu ödemek istedi, biri her şeyi aldı. Hangisi önce konuşur?',
    choices: [
      { t: 'Saffet’e dön: “Tarık her şeyi anlattı. Sermet sizi yakacak. Siz anlatın.”', to: 'r10', set: 'saffet_dondu', guven: { zeynep: +1 } },
      { t: 'Sermet’in eline bak: “Yüzüğünüzdeki taş şu boş yuvadan çıktı.”', to: 'r10', set: 'yuzuk', guven: { cemil: +1 } }] },

  r10: { set: 'sariyer_barinak', mood: 'safak', on: ['saffet', 'sermet', 'zeynep', 'cemil'], lines: [
    ['saffet', 'Borcum vardı. Dört milyon. Sermet takımı aldı, borcu kapattı. Sonra dedi ki sigortadan da alalım. Camı kırdır, takımı çalındı de.', 'saffet_dondu'],
    ['sermet', 'Bu taş mı? Hediye. Bir dostumun hediyesi. Avukatım gelince size kimin hediyesi olduğunu söyler.', 'yuzuk'],
    [N, 'Zeynep ikisini de kelepçeliyor. Cemil Amir kutuyu kucaklıyor; bırakmıyor.'],
    ['cemil', 'Bir dahaki sefere bana sor çaylak. Ama bu seferki iyiydi.', 'k3_baskin_yuz'],
    ['cemil', 'Yarım mahalleyi uyandırdın. Müdür buna bayılacak. Ben bayılmadım.', 'k3_baskin_ekip'],
    ['cemil', 'Kayıt mı aldın? Aferin. Avukatlar çığlık atar.', 'k3_baskin_kayit'],
    ['zeynep', 'Kimliğini müdürden ben alacağım. Bu sabah. Bunu sen yaptın.']],
    next: 'r10s' },

  // Ek sahne (yan karakter): kelepçeli Saffet'in kedisi. Karşılığı r12a'da, kuyumcunun önünde.
  r10s: { set: 'sariyer_barinak', mood: 'safak', on: ['saffet'], soru: 'Saffet’e ne diyeceksin?', lines: [
    [N, 'Saffet ekip arabasına binmeden duruyor, kelepçeli ellerini kaldırıyor. “Bir şey isteyeceğim” diyor.'],
    ['saffet', 'Dükkânın arkasında bir tekir var. Kuyruğu kıvrık. Her sabah yedide mamasını ben koyarım. Ben yokum artık. Aç kalır.'],
    [N, 'Zeynep kaşını kaldırıyor. Dört milyonluk sigorta dolandırıcısı bir kedinin mamasını düşünüyor.']],
    ipucu: 'Bu adam sana yalan söyledi. Ama kedi söylemedi.',
    choices: [
      { t: '“Mamasını ben koyarım Saffet Bey. Siz de ifadenizi eksiksiz verin.”', to: 'r10b', set: 'e3_saffet_kedi' },
      { t: '“Kediyi şimdi mi hatırladınız? Binin arabaya.”', to: 'r10b', set: 'e3_saffet_ret' }] },

  r10b: { set: 'sariyer_barinak', mood: 'safak', on: ['sermet'], soru: 'Sermet’e ne soracaksın?', lines: [
    [N, 'Sermet arabanın arka koltuğunda, kelepçeli. Jöleli saçı sisten dağılmış. Sen kapıyı kapatmadan bir şey söylüyor.'],
    ['sermet', 'Bir şey bilin polis {kh}. Ben bu işin kâğıdını taşıyan adamım. Kâğıt bana geliyor. Ben imza toplarım, ev alırım. Bu kadar.'],
    ['sermet', 'Kim yazıyor o kâğıtları, ben de bilmiyorum. Zarflar gelir, daktiloyla yazılmış, kokulu. Ne yapılacağı söylenir.'],
    [N, 'Bunu neden anlattığını düşünüyorsun. Korkuyor mu, pazarlık mı ediyor?'],
    ['sermet', 'Avukatım öğlene gelir. Ondan sonra bunu söylediğimi inkâr ederim. Ama siz bilin.']],
    tepki: [{ satir: 2, secenekler: [{ t: 'Kokulu mu?', y: 0, cevap: 'Çamaşır dolabı gibi. Bilmiyorum, kadın işi bir koku.' }, { t: '(not al)', y: 0 }] }],
    ipucu: 'Bu adam bir isim veriyor gibi yapıp vermiyor. Ya üstüne gidersin ya da onu bir sonraki sefere bırakırsın.',
    choices: [
      { t: '“Hanımefendi kim Sermet Bey?”', to: 'r10c', set: 'hanim_sordu', guven: { zeynep: +1 } },
      { t: 'Kapıyı kapat. Konuşmak istediğinde konuşur.', to: 'r10c', set: 'hanim_bekle', guven: { cemil: +1 } }] },

  r10c: { set: 'sariyer_barinak', mood: 'safak', on: ['sermet', 'cemil'], lines: [
    ['sermet', 'Hanımefendi mi? Siz çok şey duyuyorsunuz polis {kh}. Ben öyle birini tanımam.', 'hanim_sordu'],
    [N, 'Sermet gülümsüyor ama gözünü kaçırıyor. Bu ad onu korkutuyor.', 'hanim_sordu'],
    [N, 'Kapıyı kapatıyorsun. Camın arkasından Sermet sana bakıyor; ilk kez gülümsemeden.', 'hanim_bekle'],
    ['cemil', 'Tekne kaçtı. Teknenin adını seçemedim, bereli adamın adını da bilmiyoruz. Ama yüzünü gördüm. Bu yüzü bir yerden tanıyorum çaylak.']],
    next: 'r10d' },

  r10d: { set: 'sariyer_barinak', mood: 'safak', on: ['cemil', 'zeynep'], lines: [
    [N, 'Dönüş yolunda Zeynep direksiyonda, sen arkada, kutu dizlerinde. Cemil Amir camdan denize bakıyor.'],
    ['cemil', 'Senin baban da böyle sürerdi komiserim. Necati. Sabah altıda, bütün gece uyumamış, iki elle direksiyon.'],
    ['zeynep', 'Babamı karıştırmayın amirim.'],
    [N, 'Cemil Amir susuyor. Zeynep’in elleri direksiyonda, iki elle. Arabada bir süre yalnızca motorun sesi var.'],
    [N, 'Kutu dizlerinde ağır. Kapağın aralığından yeşil bir ışık sızıyor; sahil yolunun lambaları her geçtiğinde taşlar bir yanıp bir sönüyor.'],
    ['cemil', 'Dört milyon dizlerinde çaylak. Kaza yapma komiserim, sigortası yok bunun.']],
    tepki: [{ satir: 2, secenekler: [{ t: '(sus)', y: 1 }, { t: 'Babanız da mı polisti?', y: -1, cevap: 'Polisti. Yeter.' }] }],
    next: 'r11' },

  r11: { set: 'resmi_daire', mood: 'safak', on: ['mudur', 'zeynep'], lines: [
    [N, 'Saat sekiz. Müdürün odası. Masada kadife kutu, yanında senin kimliğin. Müdür Hikmet kimliği iki parmağıyla sana doğru itiyor.'],
    ['mudur', 'Takım bulundu, şüpheliler içeride, çaylak temiz. Ben buna güzel bir sabah derim.', '!mudur_ret'],
    ['mudur', 'Takım bulundu. Gece bana dosyanın nasıl kapanacağını söylemiştin. Haklı çıktın; bunu bir kere söylerim.', 'mudur_ret']],
    next: 'r11x' },

  r11x: { set: 'resmi_daire', mood: 'safak', on: ['mudur', 'zeynep'], soru: 'Takımı basına göstermeden önce ne yapacaksın?', lines: [
    ['mudur', 'Dokuzda kuyumcunun önündeyiz. Sen de orada ol. Gülümse. Kamera seni sever.'],
    [N, 'Kutunun içinde yedi büyük, koyu yeşil taş. Pencereden gelen ışıkta bir an parlıyor, sonra sönük kalıyor. Bir zümrüt böyle mi parlar?']],
    tepki: [{ satir: 0, secenekler: [{ t: 'Peki müdürüm.', y: 0, cevap: 'Aferin. Üstün başın toz ama olsun.' }, { t: '(kutuya bak)', y: 0 }] }],
    ipucu: 'Bir taşın gerçek olup olmadığını polis bilmez. Ama bilen birini tanıyorsun.',
    choices: [
      { t: '“Basından önce bir ustaya gösterelim müdürüm.”', to: 'r12a', set: 'ustaya_goster', guven: { zeynep: +1 } },
      { t: 'Kimliğini al, teşekkür et.', to: 'r12a', set: 'tesekkur' }] },

  r12a: { set: 'sokak', mood: 'safak', on: ['nuri', 'mudur', 'zeynep', 'cemil'], lines: [
    [N, 'Saat dokuz, kuyumcunun önü. Müdür Hikmet basına konuşuyor: takım bulundu, şüpheliler gözaltında. Kimliğin cebinde.'],
    [N, 'Müdür ustaya göstermeye vakit olmadığını söyledi. Ama sen Hüsnü’ye bir mesaj attın; Hüsnü de birini getiriyor.', 'ustaya_goster'],
    [N, 'Nuri Amca kalabalığın arasından bastonuna dayanarak geliyor. Gözü sende değil; Cemil Amir’in kucağındaki kutuda.', '!k1_nuri_kelepce'],
    [N, 'Nuri Amca kalabalığın arasından geliyor. Seninle göz göze gelince başını çeviriyor; gözü Cemil Amir’in kucağındaki kutuda.', 'k1_nuri_kelepce'],
    [N, 'Vitrinin altında bir kap mama: sözünü tutmak için Hüsnü’yü aramıştın, o koymuş. Tekir kedi başını kaldırıp sana bakıyor, kuyruğu kıvrık.', 'e3_saffet_kedi'],
    [N, 'Tekir kedi vitrinin önünde kameraların arasında miyavlıyor. Kimse ona bakmıyor; Hüsnü bir parça simit atıyor.', 'e3_saffet_ret'],
    [N, 'Nuri Amca vitrinin önünde duruyor, şapkasını çıkarıyor.']],
    next: 'r12b' },

  r12b: { set: 'sokak', mood: 'safak', on: ['nuri', 'mudur', 'zeynep', 'cemil'], lines: [
    ['nuri', 'Bir bakayım. Kırk yıl Kapalıçarşı’da taş kestim. İzin verin.'],
    ['mudur', 'Amca, burası basın toplantısı. Sonra bakarsınız.']],
    tepki: [{ satir: 1, secenekler: [{ t: 'Baksın müdürüm.', y: 1, cevap: 'Bir dakika. Bir dakika, o kadar.' }, { t: '(Nuri Amca’ya yer aç)', y: 1 }, { t: '(sus)', y: 0 }] }],
    next: 'r12' },

  r12: { set: 'sokak', mood: 'safak', son: true, delil: 'cam_tas', on: ['nuri', 'mudur', 'zeynep', 'cemil'], lines: [
    [N, 'Nuri Amca cebinden eski bir lup çıkarıyor, gerdanlığı ışığa tutuyor. Bir taş, iki taş. Yedinciye gelince lupu indiriyor.'],
    ['nuri', 'Bunlar zümrüt değil. Yedi taşın yedisi cam. Usta işi, ama cam. Küpeler ve yüzük taşı gerçek.'],
    ['nuri', 'Bakın, her taşın bir kenarı eğik. Bilerek. Bu bir ustanın imzası. Bu eli tanırım ama adını şimdi söyleyemem.'],
    [N, 'Müdür Hikmet’in yüzü donuyor. Flaşlar susmuyor. Müdür kameralara dönüp gülümsüyor, sonra fısıldıyor: “Bunu kimse duymadı.”'],
    ['zeynep', 'Biri gerçek taşları çoktan almış. Saffet’ten de, Sermet’ten de önce.'],
    [N, 'Karşıda eczanenin kapısında Ilgaz duruyor, önlüğünün cepleri ellerinde. Sana bakıp başını hafifçe sallıyor; gördüm, der gibi.'],
    [N, 'Hüsnü Cemil Amir’in ince belli bardağına çay dolduruyor ama yarıda duruyor. Cemil Amir bardağa bakıyor, sonra kutuya. “Daha dolmadı” diyor.']],
    gelecek: 'Gerçek taşları birisi çoktan almış. Müdür kameralara “takım bulundu” diyecek; sen ise susup susmamaya karar vereceksin.' }
  }
};
