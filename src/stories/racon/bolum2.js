import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 2: "Ezana Kadar"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/RACON_KANON.md
// Mekânlar: gazino, gazino_ust, sokak, iskele. KARAKTERLER: sahin, kadir, saniye, nejat, leyla, tahsin, rustem.
// Okunan önceki bayraklar: k1_tane_masaya / k1_tane_sakla, k1_kefil_kadir / k1_kefil_kendin, cakmak_leylada, senet_okudu.
// Büyük kararlar: k2_nejat_koru / k2_nejat_ver (b4), k2_rustem_evet / k2_rustem_hayir (b7).
// Küçük bayraklar (sonra okunur): saniye_dert (defter verilmedi), leyla_ikna.
// t2kanit: kesik ip her yolda doğru (ac11b87c düzeltmesi korundu).

export const cast = {};

export const bolum2 = {
  start: 'b0',
  gorevler: [
    { id: 't2_ezan', ad: 'Ezana kadar', alt: 'Şahin Reis’in racon’u: ezana kadar hırsızı bul, yoksa hırsız sen olursun.',
      adimlar: [{ id: 'defter', ad: 'Vestiyer defterini gör' }, { id: 'senet', ad: 'Nejat’ın borcunu öğren' }, { id: 'leyla', ad: 'Leyla’yı ikna et' },
        { id: 'makas', ad: 'Tahsin’in makasına bak' }, { id: 'ambar', ad: 'Ambara gir' }], gerek: 3,
      odul: { guven: { leyla: +1 }, not: 'Leyla sana daha çok güveniyor · ipucu: satılan bir şeyin kâğıdı, satanın kim olduğunu söyler.' } }],
  onceki: [
    ['Işıklar on bir saniye söndü ve Hüsnü Reis’in tespihi masadan kayboldu.'],
    ['Cebinden çıkan taneyi kendi elinle masaya koydun.', 'k1_tane_masaya'],
    ['Cebinden çıkan taneyi kimse görmeden halının kenarına bıraktın.', 'k1_tane_sakla'],
    ['Kadir Baba senin için kefil oldu.', 'k1_kefil_kadir'],
    ['Kefil istemedin. Hesap yalnızca senin boynunda.', 'k1_kefil_kendin']],
  nodes: {
    b0: { set: 'iskele', mood: 'gece', soguk: true, lines: [
      [N, 'Saat dörde on var. İskelenin iki ucunda iki araba duruyor ve iki çift far tam üstüne vuruyor.'],
      [N, 'İç cebinde katlanmış bir kâğıt var. Soldaki arabadan Kadir Baba, sağdakinden Şahin Reis iniyor.'],
      [N, 'İkisi de aynı anda elini uzatıyor.'],
      [N, 'Üç saat önce hâlâ gazinonun salonundaydın.']],
      next: 'b1' },

    b1: { set: 'gazino', mood: 'gergin', bolum: 'Bölüm 2 · Ezana Kadar', on: ['sahin', 'kadir'], lines: [
      [N, 'Gece yarısını kırk geçiyor. Şahin Reis kapıları kilitletmiş, anahtarları kendi cebine koymuş.'],
      ['sahin', 'Kadir bu masadan kalkmayacak. Sen ararken o benim karşımda oturacak. Ezan okunduğunda ikimiz de buradayız.'],
      [N, 'Kadir Baba itiraz etmiyor. Cevizlerini masaya bırakıyor, ellerini örtünün üstünde birleştiriyor.'],
      [N, 'Kehribar tane Şahin Reis’in parmaklarının arasında dönüyor.', 'k1_tane_masaya'],
      ['sahin', 'Babamın otuz üç tanesinin her birinin adı vardı. Bu yirmi ikincisi. Adı Sabır.', 'k1_tane_masaya'],
      [N, 'Halının kenarına bıraktığın tane hâlâ orada. Masanın altından görebiliyorsun ama kimse eğilip bakmıyor.', 'k1_tane_sakla'],
      ['kadir', 'Git {evlat}. Saati boşa harcama. Ben bir yere gitmiyorum.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Anladım Reis.', y: 1, cevap: 'Anlaman yetmez. Bulman lazım.' }, { t: '(başını salla)', y: 0 }, { t: 'Rehin mi bu?', y: -1, cevap: 'Adını sen koy.' }] }],
      next: 'b2' },

    b2: { set: 'gazino', mood: 'gergin', on: ['saniye'], tepki: [{ satir: 1, secenekler: [{ t: 'Haklısın.', y: 1 }, { t: '(başını salla)', y: 0 }, { t: 'Bilmiyorum ki.', y: -1 }] }], lines: [
      [N, 'Vestiyerin önünde kimse yok. Saniye Hanım tezgâhın arkasında, önünde bir bardak çay ve tabağında hiç dokunmadığı bir kesme şeker.'],
      ['saniye', 'Geleceğini biliyordum. Defterime bakmak istiyorsun.'],
      ['saniye', 'Ceketini sana geri verirken cebinde bir ağırlık vardı evladım. Ama ben bir şey görmedim, olur mu? Ben hiçbir şey görmem.', 'k1_tane_sakla'],
      [N, 'Kareli defter tezgâhın üstünde ama Saniye Hanım’ın eli kapağının üstünde duruyor.'],
      [N, 'Kırk yıldır bu gazinoya giren her ceketin saatini yazmış. O defter açılırsa birinin adı ortaya çıkacak ve o kişi bunu Saniye Hanım’a unutmayacak.']],
      ipucu: 'Saniye Hanım defterine kırk yıldır kimseyi dokundurmamış. Onu korkutursan kapatır, korursan açar.',
      choices: [
        { t: '“Rica ediyorum. Bu gece hayatım o defterde yazıyor.”', to: 'b2b', set: 'saniye_nazik', delil: 'vestiyer_defteri', adim: 't2_ezan.defter' },
        { t: '“Defterini ezanda kimse masada istemeyecek. Söz veriyorum. Yalnızca ben bakacağım.”', to: 'b2b', set: 'saniye_korudu', delil: 'vestiyer_defteri', adim: 't2_ezan.defter', guven: { kadir: +1 } },
        { t: '“Kadir Baba istiyor. Aç şu defteri.”', to: 'b2b', set: 'saniye_dert' }] },

    b2b: { set: 'gazino', mood: 'gergin', on: ['saniye'], lines: [
      [N, 'Saniye Hanım bir süre sana bakıyor, sonra defteri çevirip parmağını bir satırın üstüne koyuyor.', '!saniye_dert'],
      [N, '“00.20. On dört numara. Rüstem Bey aldı.” Bir alt satırda: “00.25. On dört numara. Rüstem Bey geri astı.”', '!saniye_dert'],
      ['saniye', 'Senin ceketini, ışıklar sönüp yandıktan sonra aldı. Beş dakika sonra getirdi. Ben de yazdım. Ben her şeyi yazarım.', '!saniye_dert'],
      [N, 'Saniye Hanım defteri kapatıp çekmeceye koyuyor, anahtarını boynundaki zincire takıyor.', 'saniye_dert'],
      ['saniye', 'Kırk yıl önce de biri bana böyle emir vermişti. O gün de açmadım. Kadir Bey bunu bilir.', 'saniye_dert'],
      [N, 'Tezgâhtan dönerken bir şey dikkatini çekiyor. Saniye Hanım’ın tabağındaki kesme şekerin kâğıdında mavi bir dümen resmi var; mahzendeki sandıklarda gördüğün dümenin aynısı.'],
      [N, 'Tabağın yanında yarım kalmış bir fincan kahve soğuyor. Saniye Hanım kahvesini hiç bitirmez; telvesini kimseye okutmaz.']],
      next: 'b2k' },

    b2k: { set: 'gazino', mood: 'gergin', on: ['saniye'], lines: [
      [N, '“Şekeri hiç yemiyorsunuz” diyorsun. Saniye Hanım tabağı kendine doğru çekiyor.'],
      ['saniye', 'Çayımı şekersiz içerim. Şekeri biriktiririm. Bir dostum var, o şekerli sever.'],
      [N, 'On bir numaralı askıdaki eski kürk yine gözüne çarpıyor. Yakası güve yemiş, ama kimse onu atmamış.'],
      ['saniye', 'O kürk Mualla Hanım’ın. Son sahneye çıktığı gece burada bıraktı, bir daha gelip almadı. Ben de kaldırmadım.'],
      ['saniye', 'Kırk bir yıl oldu. Her bahar havalandırırım, sonra yine asarım. Sahibi gelir belki diye.'],
      [N, 'Bunu söylerken sesi hiç değişmiyor. Yalnızca kalemi parmaklarının arasında bir kez dönüyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Ne oldu ona?', y: 1, cevap: 'Gitti evladım. Herkes gibi.' }, { t: '(kürke bak)', y: 0 }, { t: 'Kırk yıl çok.', y: -1, cevap: 'Bekleyene kırk yıl bir gecedir.' }] }],
      next: 'b3' },

    b3: { set: 'gazino', mood: 'gergin', on: ['sahin', 'tahsin'], lines: [
      [N, 'Masaya döndüğünde Şahin Reis bir bardak suyu yudum yudum içiyor. Masada içki içmez; bunu herkes bilir.'],
      [N, 'Tahsin ağabeyinin arkasında, sandalyenin bir adım gerisinde ayakta duruyor. Seninle göz göze gelince gülümsüyor.'],
      ['tahsin', 'Nasıl gidiyor evladım? Bir şey bulabildin mi? Bize de söyle, biz de yardım edelim.'],
      ['sahin', 'Tahsin, otur.'],
      [N, 'Tahsin oturmuyor. Şahin Reis kardeşine dönmeden yüzüğünü bir kez çeviriyor ve sana Nejat’ın odasını gösteriyor.'],
      ['sahin', 'Gazinocu bir şey saklıyor. Benim adamlarım konuşturmadan önce sen konuştur.'],
      [N, 'Tahsin gözlüğünü çıkarıp mendiliyle siliyor, sonra yine takıyor. Camlar zaten temizdi.']],
      next: 'b3k' },

    b3k: { set: 'gazino', mood: 'gergin', on: ['kadir', 'sahin'], tepki: [{ satir: 3, secenekler: [{ t: 'Anlıyorum.', y: 1 }, { t: '(sus)', y: 0 }, { t: 'Emin misin?', y: -1 }] }], lines: [
      [N, 'Nejat’ın odasına çıkmadan önce iki reisin arasından geçmen gerekiyor. Masadaki sürahi dolu, bardaklar boş.'],
      ['sahin', 'Yirmi yıl önce de bu masadaydık Kadir. Sen bu sandalyede, ben şu sandalyede. Babam da tam ortada.'],
      ['kadir', 'Hatırlıyorum. O gece de sen konuşmuştun, ben susmuştum.'],
      ['sahin', 'Yine susacak mısın?'],
      [N, 'Kadir Baba cevap vermiyor. Avucundaki tek cevizi masaya bırakıp sana bakıyor. Yirmi yıllık soru masanın üstünde asılı kalıyor.'],
      [N, 'Sürahi elinin altında. İki reisin bardağı da boş, ikisi de kendi bardağına uzanmıyor.']],
      ipucu: 'Bu masada küçük bir hareket bile birinin tarafını tutmak sayılır.',
      choices: [
        { t: 'Önce Şahin Reis’in, sonra Kadir Baba’nın bardağını doldur.', to: 'b3m', set: 'su_once_sahin', guven: { sahin: +1 } },
        { t: 'İki bardağı aynı anda doldurup ortaya koy.', to: 'b3m', set: 'su_ortada', guven: { sahin: +1, kadir: +1 } },
        { t: 'Sürahiye dokunma, Nejat’ın odasına çık.', to: 'b3m', set: 'su_yok' }] },

    b3m: { set: 'gazino', mood: 'gergin', on: ['sahin', 'kadir'], lines: [
      [N, 'Şahin Reis bardağını alıp sana bir an bakıyor. Kadir Baba kendi bardağını görmezden geliyor.', 'su_once_sahin'],
      [N, 'İki reis aynı anda bardaklarına uzanıyor. Elleri havada karşılaşınca ikisi de bir an duruyor, sonra içiyorlar.', 'su_ortada'],
      [N, 'Sürahiyi bırakıp merdivenlere yürüyorsun. Arkanda kimse su içmiyor.', 'su_yok'],
      [N, 'Merdivenin altında lavabo koridoru var. Işıklar söndüğünde Rüstem buraya doğru yürümüştü.'],
      [N, 'Koridorun sonundaki küçük pencere aralık kalmış. Pervazda buruşturulmuş bir nane şekeri kâğıdı, dışarıda da yağmur borusu var.'],
      [N, 'Pencereden bakınca yağmur borusunun sahnenin arkasına, Cevdet’in kafesinin hizasına kadar indiğini görüyorsun.'],
      [N, 'Borunun dibinde, ıslak tahtanın üstünde küçük bir kuş tüyü yapışık duruyor.']],
      next: 'b4' },

    b4: { set: 'gazino_ust', mood: 'gergin', on: ['nejat'], soru: 'Nejat’ı ne yapacaksın?', tepki: [{ satir: 3, secenekler: [{ t: 'Haklısın.', y: 1 }, { t: '(başını salla)', y: 0 }, { t: 'Bilmiyorum ki.', y: -1 }] }], lines: [
      [N, 'Nejat odasında, kendi masasının arkasında oturuyor. Sağ çekmece tam kapanmamış; aradan mavi mühürlü kâğıtların köşesi görünüyor.'],
      [N, 'Çekmeceyi açınca Nejat itiraz etmiyor bile. Senetler hep aynı imzayla: Tahsin. Gazinonun tapusu da rehin.'],
      ['nejat', 'İki yıl önce kötü bir kış geçirdim. Tahsin Bey yardım etti. Sonra yardımının faizi geldi. Her ay biraz daha.'],
      ['nejat', 'Şalteri o yüzden indirdim. Hayır diyemezdim ki.'],
      [N, 'Kapı çalıyor. Şahin Reis’in adamı eşikte duruyor; elleri cebinde, sana değil Nejat’a bakıyor.'],
      [N, '“Reis gazinocuyu istiyor. Aşağıda konuşacaklar.” Nejat’ın yüzü bembeyaz oluyor.']],
      ipucu: 'Nejat’ı verirsen Şahin Reis bir adı herkesin önünde duyar. Korursan Nejat sana borçlanır ama Şahin Reis sana sorar.',
      choices: [
        { t: '“Nejat benimle. Ezanda onu ben getiririm. Reis’e böyle söyle.”', to: 'b4b', set: 'k2_nejat_koru', delil: 'nejat_borc', adim: 't2_ezan.senet', guven: { sahin: -1 },
          buyuk: 'Nejat’ı Şahin Reis’in adamlarından korudun. Nejat bunu unutmayacak.' },
        { t: '“Al götür. Şalteri o indirdi, Tahsin Bey’in emriyle.”', to: 'b4b', set: 'k2_nejat_ver', delil: 'nejat_borc', adim: 't2_ezan.senet', guven: { sahin: +1 },
          buyuk: 'Nejat’ı Şahin Reis’e teslim ettin. Gazinocu bunu unutmayacak.' }] },

    b4b: { set: 'gazino', mood: 'gergin', on: ['nejat', 'tahsin', 'sahin'], lines: [
      [N, 'Adam bir an sana bakıyor, sonra omuz silkip gidiyor. Nejat titreyen elleriyle senin elini tutuyor.', 'k2_nejat_koru'],
      ['nejat', 'Bunu unutmam. Mutfakta Hamdi’nin yanında saklanırım. Bir şey daha var: Rüstem Bey gece yarısı vestiyerin oralardaydı. Ben gördüm.', 'k2_nejat_koru'],
      [N, 'Merdivenden inerken Şahin Reis’in seni süzdüğünü görüyorsun. Bir şey demiyor, yalnızca bir yudum su daha içiyor.', 'k2_nejat_koru'],
      [N, 'Adamlar Nejat’ı merdivenden indiriyor. Masanın önüne gelince Nejat dizlerinin üstüne çöküyor.', 'k2_nejat_ver'],
      ['nejat', 'Tahsin Bey istedi! Plak için dedi! Ben ne bilirim tespihi?', 'k2_nejat_ver'],
      ['tahsin', 'Plak için istedim, doğru. Barışın şerefine bir şarkı. Bunda suç mu var ağabey?', 'k2_nejat_ver'],
      [N, 'Şahin Reis kardeşine uzun uzun bakıyor. Sonra adamlarına başıyla işaret ediyor ve Nejat mahzene götürülüyor. Giderken dönüp sana bakmıyor bile.', 'k2_nejat_ver'],
      [N, 'Tezgâhın önünde Tahsin bir sigara paketi uzatıyor. Sigara içmediğini söylediğin hâlde paketi geri çekmiyor.'],
      ['tahsin', 'Gece uzun evladım. İnsan uzun gecelerde yanlış kapılara çok vurur. Sonra da elleri acır.'],
      [N, 'Paketi cebine koyup ağabeyinin yanına dönüyor. Merdivenin başında biri seni bekliyor.'],
      [N, 'Nejat merdivenin trabzanına tutunuyor. Dizlerinin titrediğini saklamak için önlüğünü düzeltip duruyor.']],
      next: 'b5' },

    b5: { set: 'gazino_ust', mood: 'gergin', on: ['leyla'], tepki: [{ satir: 2, secenekler: [{ t: 'Devam et.', y: 1 }, { t: '(dinle)', y: 0 }, { t: 'Yeter artık.', y: -1 }] }], lines: [
      [N, 'Leyla merdivenin korkuluğuna yaslanmış, kollarını kavuşturmuş.'],
      ['leyla', 'Amcamın peşindesin. Bütün salon gördü, yalnızca babam görmüyormuş gibi yapıyor.'],
      ['leyla', 'Sana neden yardım edeyim? Bu gece benim ailemi suçlayacaksın. Elinde ne var, göster bakalım.'],
      [N, 'Çakmağın hâlâ onda. Konuşurken onu avucunda çeviriyor.', 'cakmak_leylada']],
      ipucu: 'Leyla’ya bir şey göster ama ona ailesini değil, gerçeği göster. Şalteri herkes biliyor.',
      oyun: { tur: 'kanit', kim: 'leyla', soru: 'Leyla’ya ne gösteriyorsun?', esyalar: [
        { id: 'defter', delil: 'vestiyer_defteri', sonuc: 'dogru', tepki: '“00.20, Rüstem” diye okuyor Leyla. “Senin ceketin, senin ailen.” Sonra sesini alçaltıyor: “Ama ışık söndüğünde o masanın yanında amcam vardı.”' },
        { id: 'senet', delil: 'nejat_borc', sonuc: 'dogru', tepki: 'Leyla senetlerdeki imzaya bakıyor. “Amcamın yazısı. Nejat’ı boğazından tutmuş.” Kâğıdı sana geri veriyor.' },
        { id: 'ip', ad: 'Kesik ip', t: 'Tespihin ipi koparılmamış, makasla kesilmiş.', sonuc: 'dogru', tepki: 'Leyla ipin ucunu parmaklarının arasında çeviriyor. “Koparılmamış, kesilmiş. Bunu yapan makasını yanında taşıyor.” Sana bakıyor. “Sende makas yok.”' },
        { id: 'sigorta', delil: 'sigorta', sonuc: 'yanlis', tepki: '“Şalteri Nejat indirdi” diyor Leyla. “Bunu herkes biliyor. Kimin indirttiğini göster.”' },
        { id: 'leblebi', ad: 'Cebindeki leblebi', t: 'Cevdet için aldığın leblebinin son ikisi.', sonuc: 'komik', tepki: 'Leyla bir leblebiyi alıp ağzına atıyor. “Delil buysa ben de suçluyum artık.” Bu gece ilk kez gülüyor.' }] },
      choices: [
        { t: 'Leyla’ya bir delil gösterdin.', to: 'b6', sonuc: 'dogru', adim: 't2_ezan.leyla', set: 'leyla_ikna', guven: { leyla: +1 } },
        { t: 'Leyla’yı güldürdün.', to: 'b6', sonuc: 'komik', set: 'leyla_guldu' },
        { t: 'Leyla’yı ikna edemedin.', to: 'b6', set: 'leyla_ikna_yok' }] },

    b6: { set: 'gazino', mood: 'gergin', on: ['leyla', 'tahsin'], lines: [
      ['leyla', 'Tamam. Amcamın ceketinin iç cebinde gümüş bir puro makası var. Yirmi yıldır taşır, hiç puro yaktığını görmedim.', 'leyla_ikna'],
      ['leyla', 'Pekâlâ, güldürdün. Bir şey söyleyeyim: amcamın cebinde bir puro makası var. Gerisi senin işin.', 'leyla_guldu'],
      ['leyla', 'Delilin yoksa amcamın peşini bırak. Yoksa babama ben söylerim.', 'leyla_ikna_yok'],
      [N, 'Tahsin ceketini sandalyesinin arkasına asmış, Şahin Reis’le fısıldaşıyor. Gümüş makasın ucu iç cepten görünüyor.'],
      [N, 'Bunu kimseye fark ettirmeden görmen gerek. Tahsin bir kez dönüp bakarsa makas cebinden kaybolur.']],
      ipucu: 'Makasa bakmanın üç yolu var. Biri Leyla’yı, biri Saniye Hanım’ı, biri de Tahsin’in kendisini işin içine sokar.',
      choices: [
        { t: 'Leyla’ya göz kırp: amcasını bir dakika oyalasın.', to: 'b6b', set: 'makas_leyla', delil: 'puro_makasi', adim: 't2_ezan.makas', if: 'leyla_ikna', guven: { leyla: +1 } },
        { t: 'Saniye Hanım’dan Tahsin’in ceketini vestiyere almasını iste.', to: 'b6b', set: 'makas_acik', delil: 'puro_makasi', adim: 't2_ezan.makas', if: '!saniye_dert' },
        { t: 'Tahsin’e doğrudan yürü: “Makasınızı görebilir miyim Tahsin Bey?”', to: 'b6b', set: 'makas_istedi' }] },

    b6b: { set: 'gazino', mood: 'gergin', on: ['tahsin', 'leyla'], lines: [
      [N, 'Leyla amcasının koluna girip onu pikabın başına götürüyor. Bir şarkı soruyor; Tahsin plakları karıştırırken sen makası cebinden alıyorsun.', 'makas_leyla'],
      [N, 'Saniye Hanım ceketi “ütüleyeyim” diye alıp vestiyere götürüyor. Askıya asarken iç cebi sana doğru çeviriyor.', 'makas_acik'],
      [N, 'Makasın ağzında bal rengi, ince bir ipek lifi takılı. Leyla’nın babaannesinin ipeği.', '!makas_istedi'],
      [N, 'Makas iki dakika sonra yerinde. Kimse bir şey görmedi.', '!makas_istedi'],
      ['tahsin', 'Makasım mı? Buyur evladım. Babamdan kaldı.', 'makas_istedi'],
      [N, 'Makas tertemiz, ağzı yeni silinmiş. Tahsin onu geri alırken soğuk parmakları bir an parmaklarına değiyor.', 'makas_istedi'],
      ['tahsin', 'Bu gece herkes bir şey arıyor. Ama bazen aranan şey bulunmasa daha iyi olur. Bunu düşün.', 'makas_istedi'],
      [N, 'Kafesin önünden geçerken Cevdet tellerine tutunup yine bağırıyor: “Sus kuzum, sus!”'],
      [N, 'Salonda birkaç kişi gülmemek için başını önüne eğiyor. Şahin Reis’in adamlarından biri bile.']],
      next: 'b6c' },

    b6c: { set: 'gazino', mood: 'gergin', on: ['leyla', 'nejat?k2_nejat_koru'], lines: [
      [N, 'Leyla kafesin önünde durup Cevdet’in başını kaşıyor. Papağan gagasını kulağına, Leyla’nın tek küpesine uzatıyor.'],
      ['leyla', 'Öbürünü de mi istiyorsun hırsız? Geçen hafta bir küpemi bu salonda kaybettim. Annemin küpesiydi.'],
      ['nejat', 'O kuş parlak ne görse alır, bir yere saklar. Halam derdi ki Cevdet’in bir hazinesi var. Kimse yerini bilmez.', 'k2_nejat_koru'],
      [N, 'Mutfak kapısının aralığından Nejat’ın başı görünüyor, sonra hemen kayboluyor.', 'k2_nejat_koru'],
      [N, 'Cevdet başını kaldırıp sahnenin üstündeki kadife perdeye bakıyor. Perdenin pirinç karnişi tavana yakın, kimsenin eli yetişmez.'],
      [N, 'Leyla da senin baktığın yere bakıyor. İkiniz aynı şeyi düşünüyorsunuz ama ikiniz de söylemiyorsunuz.']],
      ipucu: 'Karnişe çıkmak için merdiven lazım ve bütün salon seni izliyor. Şimdi mi, sonra mı?',
      choices: [
        { t: 'Leyla’ya fısılda: “Karnişe sonra bakacağız. Şimdi kimse görmesin.”', to: 'b6d', set: 'karnis_sonra', guven: { leyla: +1 } },
        { t: 'Cevdet’e bir leblebi daha ver, belki gösterir.', to: 'b6d', set: 'cevdet_leblebi', if: 'cevdet_dost' },
        { t: 'Gözünü karnişten çek, kimse ne düşündüğünü anlamasın.', to: 'b6d', set: 'karnis_gizli' }] },

    b6d: { set: 'gazino', mood: 'gergin', on: ['leyla'], lines: [
      ['leyla', 'Sonra. Tamam. Bu gece galiba ikimiz bir şey saklıyoruz.', 'karnis_sonra'],
      [N, 'Cevdet leblebiyi alıp kanatlarını açıyor ve bir an karnişe doğru havalanacak gibi oluyor. Sonra vazgeçip tüneğine dönüyor.', 'cevdet_leblebi'],
      [N, 'Leyla bir şey demeden babasının masasına dönüyor. Sen de kafesin önünden ağır ağır uzaklaşıyorsun.', 'karnis_gizli'],
      [N, 'Arka kapıdan Rüstem sesleniyor. Bir sigara içmeye çıkmış, seni de çağırıyor.'],
      [N, 'Mutfaktan kızarmış ekmek kokusu geliyor. Hamdi kimse istemese de sabaha karşı tost yapıyor.']],
      next: 'b7' },

    b7: { set: 'sokak', mood: 'gece', on: ['rustem'], soru: 'Rüstem’in teklifini kabul edecek misin?', tepki: [{ satir: 6, secenekler: [{ t: 'Anlıyorum.', y: 1 }, { t: '(sus)', y: 0 }, { t: 'Emin misin?', y: -1 }] }], lines: [
      [N, 'Saat bire çeyrek var. Arka sokakta denizden soğuk bir rüzgâr esiyor. Rüstem duvara yaslanmış, bir nane şekeri açıyor.'],
      ['rustem', 'Hatırlıyor musun, yokuşta top oynardık. Kaybedince kuralı ben değiştirirdim, sen hiç itiraz etmezdin.'],
      [N, 'Gülüyor, ama gözleri gülmüyor. Şekerin kâğıdını avucunda buruşturup yere atıyor.'],
      ['rustem', 'Kuzum, sana bir şey diyeceğim. Dayım yaşlandı. Yokuşu yakında biri devralacak, o da ben olacağım.'],
      ['rustem', 'Ezanda Nejat’ı göster. Şalteri zaten o indirdi, borcu da boğazında. İş kapanır, kimse ölmez.'],
      [N, 'Rüstem sigarasını yakıp dumanı denize doğru üflüyor.'],
      ['rustem', 'Bu gece bir kâğıt daha görebilirsin, ambarla ilgili. Ona dokunma. Ondan sana da pay çıkar.'],
      [N, 'Taneyi cebine kimin koyduğunu biliyor gibi bakıyor. Sonra sesini alçaltıyor: “Taneyi nereye koydun? Cebine bir şey girdiğini gördüm.”', 'k1_tane_sakla'],
      [N, 'Elini uzatıyor. Bileğindeki eski saat sokak lambasının altında parlıyor.']],
      ipucu: 'Rüstem’e evet demek onu yanında tutar ama seni de onunla aynı ipe bağlar. Hayır demek onu sana düşman yapar.',
      choices: [
        { t: 'Elini sık: “Anlaştık. Ama bana her şeyi anlatacaksın.”', to: 'b7b', set: ['k2_rustem_evet', 'rustem_teklif'],
          buyuk: 'Rüstem’in elini sıktın. Rüstem bunu bir ortaklık sayacak.' },
        { t: 'Elini havada bırak: “Ben Kadir Baba’nın adamıyım. Senin değil.”', to: 'b7b', set: 'k2_rustem_hayir', guven: { kadir: +1 },
          buyuk: 'Rüstem’in elini havada bıraktın. Rüstem bunu unutmayacak.' }] },

    b7b: { set: 'sokak', mood: 'gece', on: ['rustem'], lines: [
      [N, 'Rüstem rahatlayıp omzuna vuruyor.', 'k2_rustem_evet'],
      ['rustem', 'Bak bu iyi işte. Ambarın anahtarı bende, merak etme. Sabaha her şey biter, kimse ambara bakmaz.', 'k2_rustem_evet'],
      [N, 'Rüstem bunu söyledikten sonra dudağını ısırıyor. Ağzından kaçtığını ikiniz de biliyorsunuz.', 'k2_rustem_evet'],
      [N, 'Rüstem elini yavaşça indiriyor. Şaka yapan yüzü gidiyor, yerine dayısına benzeyen sert bir yüz geliyor.', 'k2_rustem_hayir'],
      ['rustem', 'Peki kuzum. Yolun açık olsun. Ama bu gece yanlış ipe tutundun.', 'k2_rustem_hayir'],
      [N, 'Giderken ceketinin cebi sokağa doğru açılıyor. İçinde büyük, eski bir anahtar görüyorsun.', 'k2_rustem_hayir'],
      [N, 'Ambarın anahtarı Kadir Baba’nın halkasında olmalıydı.'],
      [N, 'Yokuşun dibinde ambarın siyah çatısı görünüyor. Penceresinde bir an bir ışık yanıp sönüyor, sonra karanlık.']],
      next: 'b8' },

    b8: { set: 'gazino', mood: 'gergin', on: ['kadir', 'leyla'], tepki: [{ satir: 4, secenekler: [{ t: 'Devam et.', y: 1 }, { t: '(dinle)', y: 0 }, { t: 'Yeter artık.', y: -1 }] }], lines: [
      [N, 'Masaya dönüp Kadir Baba’nın kulağına eğiliyorsun. Anahtarlığını sorunca cebinden çıkarıp masanın altında saymaya başlıyor.'],
      ['kadir', 'Ev, dükkân, kasa. Ambarınki yok. Akşam evden çıkarken buradaydı, eminim.'],
      [N, 'Kadir Baba bunu söylerken yeğeninin boş sandalyesine bakıyor. Bir şey demiyor.'],
      ['kadir', 'Rüstem çocukken saklambaç oynarken hep aynı yere saklanırdı, bulunmak isterdi çünkü. Şimdi nereye saklandı, bilmiyorum.'],
      ['kadir', 'Git bak. Ezana daha var. Ama tek başına gitme.'],
      [N, 'Leyla salonun öbür ucundan sana bakıyor. Mutfak kapısı açık; oradan çıkarsan Şahin Reis’in adamları görmez.']],
      ipucu: 'Leyla’yı götürürsen Şahin Reis’in kızı bu gece senin yanında olur. Bu iyi de olabilir, kötü de.',
      choices: [
        { t: 'Leyla’ya başınla mutfak kapısını göster.', to: 'b8i', set: 'leyla_ambar', guven: { leyla: +1 } },
        { t: 'Tek başına çık.', to: 'b8i', set: 'yalniz_ambar' }] },

    b8i: { set: 'iskele', mood: 'gece', on: ['leyla?leyla_ambar'], lines: [
      [N, 'İskeleye inen yokuş ıslak. Leyla topuklu ayakkabılarını eline almış, çıplak ayakla yanında yürüyor.', 'leyla_ambar'],
      ['leyla', 'Floransa’da bir atölyem var. Eski eşya onarıyorum. Tespihi de ben onardım, belki o yüzden bu kadar canım yanıyor.', 'leyla_ambar'],
      [N, 'İskeleye inen yokuş ıslak ve bomboş. Ayak seslerin taşlarda yankılanıyor.', 'yalniz_ambar'],
      [N, 'İskelenin başında yaşlı bir balıkçı ağ örüyor. Lambasının ışığında elleri hiç durmadan çalışıyor.'],
      [N, '“Bu saatte ambara kimse gelmez” diyor sana bakmadan. “Ama bu gece ikinci gelen sensin. Bir saat önce biri geldi, anahtarla açtı, çabuk çıktı.”'],
      [N, 'Ağın ucunu dişleriyle koparıp ekliyor: “Bir de tarifede olmayan beyaz bir vapur geçti. Işıksız. Hiç böylesini görmedim.”']],
      ipucu: 'Balıkçı bir şey daha biliyor olabilir. Ama ezan beklemiyor.',
      choices: [
        { t: 'Balıkçının yanına çömel: “Anahtarla açan kimdi? Yüzünü gördün mü?”', to: 'b9', set: 'balikci_soru' },
        { t: '“Beyaz vapur nereye gitti?”', to: 'b9', set: 'vapur_soru' },
        { t: 'Teşekkür edip ambara yürü.', to: 'b9', set: 'balikci_gec' }] },

    b9: { set: 'iskele', mood: 'gece', on: ['leyla?leyla_ambar'], lines: [
      [N, '“Yüzünü görmedim. Bileğinde bir saat parlıyordu, bir de nane kokuyordu” diyor balıkçı ve yeniden ağına dönüyor.', 'balikci_soru'],
      [N, 'Balıkçı eliyle karanlık denizi gösteriyor: “Ambarın iskelesine yanaşmadı, önünden geçti. Sanki yer beğeniyordu.”', 'vapur_soru'],
      [N, 'Eski Ambar iskelenin dibinde, sırtını denize vermiş taş bir yapı. Kapısındaki iki asma kilitten biri açık bırakılmış; halkasında taze bir yağ izi parlıyor.'],
      [N, 'İçeride gaz lambasını yakıyorsun. Duvar diplerinde mavi dümen damgalı sandıklar, köşede eski bir masa ve yerde, taşların arasında, iki anahtar deliği olan demir bir kasa kapağı var.'],
      ['leyla', 'Dedem bu kasayı ölmeden önce yaptırmış. İki anahtarı varmış, biri babamda, biri Kadir Baba’da. Hiç açılmadı diye biliyorum.', 'leyla_ambar'],
      [N, 'Masanın çekmecesinde bir dosya buluyorsun. Bir satış sözleşmesi: Eski Ambar, Mavi Körfez adında bir şirkete satılmış. Tarih üç hafta önce.'],
      [N, 'Satıcı hanesinde iki ailenin imzası var. Kadir Baba’nın K harfinin içi boş, nokta yok.'],
      [N, 'Şahit hanesinde iki ad: Tahsin ve Rüstem.'],
      [N, 'Kâğıdın kenarı rutubetten dalgalanmış. Mürekkep yer yer dağılmış ama imzalar okunuyor.']],
      ipucu: 'Sözleşme sahte. Onu nerede taşıdığın, iskelede kimin eline geçeceğini belirler.',
      choices: [
        { t: 'Sözleşmeyi katla ve iç cebine koy.', to: 'b9k', set: 'sozlesme_sende', delil: 'ambar_sozlesmesi', adim: 't2_ezan.ambar' },
        { t: 'Sözleşmeyi Leyla’ya ver: “Sende dursun. Benim cebim bu gece fazla kalabalık.”', to: 'b9k', set: 'sozlesme_leylada', delil: 'ambar_sozlesmesi', adim: 't2_ezan.ambar', if: 'leyla_ambar', guven: { leyla: +1 } },
        { t: 'Sözleşmeyi dörde katla ve ayakkabının içine sakla.', to: 'b9k', set: 'sozlesme_ayakkabi', delil: 'ambar_sozlesmesi', adim: 't2_ezan.ambar' }] },

    b9k: { set: 'iskele', mood: 'gece', on: ['leyla?leyla_ambar'], lines: [
      [N, 'Kâğıdı katlayıp iç cebine koyuyorsun. Göğsünün üstünde, ceketin altında ağırlığını hissediyorsun.', 'sozlesme_sende'],
      [N, 'Leyla kâğıdı katlayıp çantasının astarına sokuyor. “Amcamın aklına benim çantam gelmez” diyor.', 'sozlesme_leylada'],
      [N, 'Kâğıdı dörde katlayıp ayakkabının içine, tabanın altına sokuyorsun. Her adımda hışırdıyor.', 'sozlesme_ayakkabi'],
      [N, 'Çıkmadan önce yerdeki demir kasaya eğiliyorsun. İki anahtar deliğinin ikisinin de çevresinde yeni çizikler var.'],
      [N, 'Biri bu kasayı yakın zamanda açmış. Kapağı kaldırmaya çalışıyorsun ama kilitli; iki anahtar olmadan kımıldamıyor.'],
      [N, 'Dışarıdan bir motor sesi geliyor, sonra iki araba kapısı kapanıyor.'],
      [N, 'Rüzgâr dönüyor; iskelenin direğindeki eski fener gıcırdayarak sallanıyor.']],
      next: 'b10' },

    b10: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'leyla?leyla_ambar'], sure: 10, tepki: [{ satir: 3, secenekler: [{ t: 'Anlıyorum.', y: 1 }, { t: '(sus)', y: 0 }, { t: 'Emin misin?', y: -1 }] }], lines: [
      [N, 'Ambardan çıktığında iskelenin iki ucunda iki araba duruyor, farları tam üstüne vuruyor. Gözlerini kısıp elinle siper ediyorsun.'],
      [N, 'Soldakinden Kadir Baba, sağdakinden Şahin Reis iniyor. Biri öbürünü masadan kaldırmış ya da ikisi birlikte kalkmış; bunu bilmiyorsun.'],
      ['sahin', 'Ambarda ne buldun?'],
      ['kadir', 'Bana ver {evlat}. Kâğıt neyse önce ben okurum.'],
      [N, 'İkisi de elini uzatıyor. İkisinin de adamları arabaların yanında, ellerini ceketlerinin içinde tutuyor.']],
      ipucu: 'Bir reise verirsen öbürü bunu ihanet sayar. Kimseye vermezsen ikisi de seni bekler.',
      choices: [
        { t: 'Kâğıdı ikisinin arasına, arabanın kaputuna koy: “Birlikte okuyun.”', to: 'b11', set: 'birlikte_oku', guven: { sahin: +1, kadir: +1 } },
        { t: 'Kadir Baba’ya ver.', to: 'b11', set: 'kadire_verdi', guven: { kadir: +1, sahin: -1 } },
        { t: 'Hiçbir şey söyleme, kıpırdama.', to: 'b11', set: 'iskele_sus', varsayilan: true }] },

    b11: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'rustem'], son: true, lines: [
      [N, 'İki reis kaputun üstünde aynı kâğıda eğiliyor. Yirmi yıldır aynı kâğıda bakmadılar.', 'birlikte_oku'],
      [N, 'Kadir Baba kâğıdı okuyor ve K harfine gelince durup parmağını boşluğun üstünde tutuyor. Şahin Reis bunu uzaktan izliyor.', 'kadire_verdi'],
      [N, 'Kimse kıpırdamıyor. Rüzgâr kâğıdın ucunu cebinden çıkarmaya çalışıyor.', 'iskele_sus'],
      [N, 'Ambarın gölgesinden ayak sesleri geliyor. Rüstem çıkıyor ve elinde bir tabanca var.'],
      ['rustem', 'Ortak, o kâğıdı bana ver. Dayımı bu işe karıştırma.', 'k2_rustem_evet'],
      ['rustem', 'Kâğıdı ver kuzum. Son kez söylüyorum.', 'k2_rustem_hayir'],
      [N, 'Kadir Baba bir adım öne çıkıyor. “Rüstem” diyor, yalnızca adını. Rüstem’in eli bir an titriyor ama namluyu indirmiyor.'],
      [N, 'Şahin Reis’in adamları silahlarını çekiyor. Rüstem’in arkasında yalnızca karanlık su var.'],
      [N, 'Namlu sana dönük. Arkanda deniz, önünde iki aile var.']],
      gelecek: 'Rüstem’in parmağı tetikte. Ezana kırk dakika var.' }
  }
};
