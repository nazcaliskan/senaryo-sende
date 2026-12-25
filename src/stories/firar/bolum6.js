import { N } from '../_ortak.js';

// Babaanne Firarda · Bölüm 6: "Arife Akşamı"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FIRAR_KANON.md
// Köy anonsu, babaanne traktörle köye giriyor, ana oğul baş başa, gelinliğin yüksüğü, kahvehanede Turan'ın telefonu,
// arife sofrasında muayene tartışması, elektrik kesiliyor ve babaannenin çantası kayboluyor.
// Mekânlar: ev (muhtarlık, babaannenin evi), sokak (meydan), bahce (avlu, gece), kafe (kahvehane).
// Büyük kararlar: k6_kayit_al / k6_kayit_yuz / k6_kayit_nehir (f3), k6_muayene_karsi / k6_muayene_destek / k6_muayene_sus (f4).
// Sonraki bölümlerin okuduğu küçük bayraklar: anons_sen, karsila_sarul, karsila_baba, g6_yuksuk, karanlik_canta, karanlik_turan.

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Babana işten ayrılmak istediğini söyledin. Baban “Gönder” dedi.', 'k5_is_itiraf'],
    ['Babana iyi olduğunu söyledin. İstifa mektubu taslaklarda.', 'k5_is_sakla'],
    ['Babaannenin kimliğini babana sormadan torpidodan aldın.', 'k5_kimlik_al'],
    ['Baban kimliği kendi eliyle verdi.', 'baba_verdi'],
    ['Kimlik hâlâ babanın torpidosunda.', 'kimlik_babada'],
    ['Torpidoya dokunmadın. Kimlik babanın elinde.', 'k5_kimlik_birak'],
    ['Turan Amca kendini babaannenin vekili olarak tanıttı ve bir muayene istiyor.']],
  gorevler: [
    { id: 'r6_arife', ad: 'Arife akşamı', alt: 'Babaannen köye dönüyor. Turan Amca bir doktor, bir rapor ve bir imza istiyor.',
      adimlar: [{ id: 'anons', ad: 'Köye haber ver' }, { id: 'karsila', ad: 'Babaanneni karşıla' }, { id: 'yuksuk', ad: 'Gelinliğin eksiklerini bul' }, { id: 'kayit', ad: 'Turan Amca’nın telefonunu duy' }], gerek: 3,
      odul: { guven: { nehir: +1 }, not: 'Nehir sana daha çok güveniyor · ipucu: çantanın içinde açılmamış bir zarf vardı.' } }],
  nodes: {
    g6soguk: { set: 'bahce', mood: 'gece', soguk: true, lines: [
      [N, 'Köyün bütün ışıkları aynı anda sönüyor. Avluda biri bir çay bardağını deviriyor, bir sandalye gıcırdıyor.'],
      [N, 'Bir kadın sesi “Mum! Mum nerede?” diye bağırıyor. Bir erkek sesi cevap veriyor: “Buradayım Nebo.”'],
      [N, 'Bu karanlıktan önce bir köy anonsu yapılacak.']],
      next: 'f0' },

    f0: { set: 'ev', bolum: 'Bölüm 6 · Arife Akşamı', on: ['nehir', 'baris'], lines: [
      [N, 'Arife sabahı saat sekiz. Muhtarlığın tek odasında bir masa, bir bayrak, bir çay ocağı ve tozlu bir mikrofon var.'],
      [N, 'Nehir mikrofonun kablosunu duvardaki prize takıyor. Köyün bütün hoparlörleri cızırdıyor.'],
      ['nehir', 'Nebahat Hanım öğlen geliyor. Köy hazırlıklı olsun istiyor. Sandalye, çay, davul.'],
      ['nehir', 'Ama anonsu ben yaparsam Turan Bey “muhtar karıştı” der. Siz yaparsanız “torunu çağırdı” der. Hangisi?'],
      [N, 'Nehir çekmeceyi açıp dünkü zarfı gösteriyor; kimlik yerinde. Sonra çekmeceyi kilitleyip anahtarı boynundaki zincire takıyor.', 'k5_kimlik_al'],
      [N, 'Barış kapıda duruyor, elinde iki simit. Birini sana, birini Nehir’e uzatıyor. Nehir bir an Barış’a, sonra sana bakıyor.'],
      [N, 'Nehir kimliği sormuyor; ama çekmecesinde boş bir zarf hazır bekliyor. Gözü bir an zarfa kayıyor.', 'kimlik_babada'],
      [N, 'Nehir kimliği sormuyor; ama çekmecesinde boş bir zarf hazır bekliyor. Gözü bir an zarfa kayıyor.', 'k5_kimlik_birak'],
      ['baris', 'Efe de yayın yapmak istiyor. Bütün Türkiye duysun diyor.']],
      ipucu: 'Bu anonsu kim yaparsa köy babaannenin kime ait olduğunu ondan duyacak.',
      choices: [
        { t: '“Nehir yapsın. Köyün muhtarı o.”', to: 'f0b', set: 'anons_nehir', guven: { nehir: +1 }, adim: 'r6_arife.anons' },
        { t: 'Mikrofonu sen al. Babaannenin torunu olarak.', to: 'g6sira', set: 'anons_sen', guven: { nebahat: +1 }, adim: 'r6_arife.anons' },
        { t: '“Efe yapsın, yayında. Bütün Türkiye duysun.”', to: 'f0b', set: 'anons_efe', guven: { efe: +2, nehir: -1 } }] },

    g6sira: { set: 'ev', on: ['nehir'], lines: [
      ['nehir', 'Dur. Köy anonsunun bir usulü var. Önce mikrofona vurulur, en son bayram kutlanır.'],
      ['nehir', 'Arası senin. Ama haber, “duyduk duymadık demeyin”den sonra gelir. Hasan Amca dinliyor, bil.'],
      [N, 'Mikrofonun düğmesi kırmızı yanıyor. Kahvehanenin önündeki dört ihtiyar aynı anda tavladan başını kaldırıyor.']],
      ipucu: 'Nehir başı ve sonu söyledi. Dikkat çekmeden kimseye haber verilmez, haberden önce de kimse uyarılmaz.',
      oyun: { tur: 'sira', soru: 'Köy anonsunu usulüne göre sırala.', hata: 2,
        kartlar: ['Mikrofona üç kere vur.', '“Kozluca halkının dikkatine!”', '“Duyduk duymadık demeyin!”', '“Nebahat Teyzemiz öğlen köyüne dönüyor!”', '“Hayırlı bayramlar!”'] },
      choices: [
        { t: 'Anons usulüne göre dizildi.', to: 'f0b', sonuc: 'dogru', set: 'g6_anons_tam' },
        { t: 'Anonsun sırası karıştı.', to: 'f0b', set: 'g6_anons_karisik' }] },

    f0b: { set: 'ev', on: ['nehir', 'efe'], lines: [
      [N, 'Nehir mikrofonu alıp boğazını temizliyor. Sesi hoparlörlerden köyün üstüne yayılıyor: sakin, net, kısa.', 'anons_nehir'],
      [N, 'Anons bitince kahvehanenin önünde biri alkışlıyor. Nehir mikrofonu kapatıp sana dönüyor. “Teşekkürler” diyor, ne için olduğunu söylemeden.', 'anons_nehir'],
      [N, 'Sesin köyün bütün hoparlörlerinden aynı anda çıkıyor; kendi sesini damların üstünden duyuyorsun.', 'anons_sen'],
      [N, 'Kahvehanenin önündeki ihtiyarlar başlarını sallıyor. Hasan Amca bağırıyor: “Usul tamam!”', 'g6_anons_tam'],
      [N, 'Muhtarlığın camından Turan Amca’nın cipinin meydana girdiğini görüyorsun. Anonsu duymuş; motoru kapatıp bekliyor.', 'k4_turan_birak'],
      [N, 'Haberi önce, dikkati sonra söylüyorsun. Hasan Amca “Ne? Ne dedi?” diye bağırıyor. Nehir gülmemek için ağzını kapatıyor.', 'g6_anons_karisik'],
      [N, 'Efe telefonunu mikrofona tutuyor ve yayında anons yapıyor. Kırk bin kişi aynı anda Kozluca’yı dinliyor.', 'anons_efe'],
      ['efe', 'Kozluca halkının ve bütün takipçilerin dikkatine! Babaannem öğlen köye dönüyor!', 'anons_efe'],
      [N, 'Nehir mikrofon kablosunu çekip kapatıyor. “Köy bir dizi değil Efe” diyor. Efe omuz silkiyor ama yayını kapatmıyor.', 'anons_efe'],
      [N, 'On dakika sonra meydan dolmaya başlıyor. Kadınlar ellerinde tepsiler, çocuklar bisikletleriyle geliyor.']],
      next: 'f0c' },

    f0c: { set: 'sokak', on: ['nehir', 'baris'], lines: [
      [N, 'Muhtarlıktan meydana inen yokuşta Nehir önden yürüyor, Barış arkandan geliyor. Taş duvarların üstünde kediler güneşleniyor.'],
      ['nehir', 'Turan Bey’in vekâletnamesi var dediniz. Tarihini biliyor musunuz?'],
      [N, 'Bilmiyorsun. Nehir başını sallıyor. “Noterde olur” diyor. “Edremit’te. Ama bayramda noter kapalı.”'],
      ['baris', 'Bayramda nöbetçi eczane oluyor da nöbetçi noter olmaz mı? Vardır herhalde.'],
      ['nehir', 'Siz hep böyle bilmiş misiniz, yoksa sadece bayramlarda mı?'],
      ['baris', 'Sadece köylerde. Şehirde kimse bana bir şey sormaz.'],
      [N, 'İkisi de sana bakıyor; ikisi de son sözü sana bırakmış gibi.']],
      ipucu: 'Nehir ile Barış ilk kez aynı yokuşta. Kimin yanında yürüdüğün ikisinin de aklında kalacak.',
      choices: [
        { t: 'Nehir’in yanına geç: “Noteri ben bulurum. Sen köyü tut.”', to: 'f0d', set: 'yokus_nehir', guven: { nehir: +1 } },
        { t: 'Barış’ın koluna gir: “Bilmiş ama haklı.”', to: 'f0d', set: 'yokus_baris', guven: { baris: +1 } },
        { t: 'İkisinin arasında yürü: “Kavga etmeyin, bayram.”', to: 'f0d', set: 'yokus_ara' }] },

    f0d: { set: 'sokak', on: ['nehir', 'baris'], lines: [
      [N, 'Nehir sana dönüp gülümsüyor. “Anlaştık” diyor. “Köy bende, noter sende.” Barış birkaç adım geride kalıyor.', 'yokus_nehir'],
      [N, 'Barış kolunu bırakmıyor. Nehir bir an ikinize bakıyor, sonra hızlanıp öne geçiyor.', 'yokus_baris'],
      [N, 'İkisi de gülüyor. Nehir “Bayram” diyor, Barış “Bayram” diyor; yokuşun sonuna kadar kimse bir şey demiyor.', 'yokus_ara'],
      [N, 'Meydanın köşesinde Gönül Hala telefonla konuşuyor. Sizi görünce telefonu kapatıp çantasına sokuyor.']],
      next: 'f1' },

    f1: { set: 'sokak', on: ['nebahat', 'husnu', 'turan'], lines: [
      [N, 'Öğlen meydanın öbür ucundan bir traktör sesi geliyor. Kırmızı bir traktör, arkasında bir römork; römorkta iki sandalye.'],
      [N, 'Direksiyonda Hüsnü Kaptan var, kasketi başında. Römorkta babaannen lila hırkasıyla oturuyor ve köye el sallıyor.'],
      [N, 'Kadınlar zılgıt çekiyor, çocuklar traktörün peşinden koşuyor. Davulcu bir an ne çalacağını şaşırıyor, sonra halay havasına giriyor.'],
      [N, 'Turan Amca kahvehanenin önünde, kollarını kavuşturmuş duruyor. Yanında beyaz gömlekli, gözlüklü bir adam var.'],
      ['turan', 'Doktor Sinan. Arkadaşım. Annemi bir göreyim dedi. Bayram ziyareti.'],
      [N, 'Traktör meydanın ortasında duruyor. Babaannen kalabalığın içinde seni arıyor; gözleri seni buluyor.'],
      [N, 'Baban birkaç adım geride, kalabalığın en arkasında, ellerini ceplerine sokmuş bekliyor.']],
      ipucu: 'Babaannen köyün önünde. İlk kimin kollarına düştüğü herkesin aklında kalacak.',
      choices: [
        { t: 'Kalabalığı yar, babaannene koş, sarıl. Herkesin önünde.', to: 'f1b', set: 'karsila_sarul', guven: { nebahat: +1 }, adim: 'r6_arife.karsila' },
        { t: 'Babanın yanına git, onu da al, birlikte yaklaşın.', to: 'f1b', set: 'karsila_baba', guven: { baba: +1, nebahat: +1 }, adim: 'r6_arife.karsila' },
        { t: 'Yerinden kıpırdama. Efe’nin telefonunu al, her şeyi kaydet.', to: 'f1b', set: 'karsila_cek', guven: { efe: +1 } }] },

    f1b: { set: 'sokak', on: ['nebahat', 'husnu', 'baba'], lines: [
      [N, 'Römorkun yanına varıyorsun. Babaannen eğilip boynuna sarılıyor; lavanta ve naftalin kokuyor.', 'karsila_sarul'],
      ['nebahat', 'Bulacağını biliyordum. Ama bu kadar çabuk değil.', 'karsila_sarul'],
      [N, 'Babanın koluna giriyorsun. Baban direniyor, sonra yürüyor. Römorkun önüne vardığınızda babaannen yere iniyor.', 'karsila_baba'],
      [N, 'Ana oğul bir süre birbirine bakıyor. Sonra baban eğilip annesinin elini öpüyor ve alnına götürüyor. Meydan susuyor.', 'karsila_baba'],
      [N, 'Telefonun ekranında her şey küçük görünüyor. Babaannen kalabalığın içinde gözleriyle seni arıyor ama bulamıyor.', 'karsila_cek'],
      [N, 'Efe telefonunu geri alıyor. “Bu çok iyi bir kare” diyor. “Ama sen orada değildin.”', 'karsila_cek'],
      [N, 'Hüsnü traktörden iniyor ve babana elini uzatıyor. Baban bir an elin havada kalmasına izin veriyor.'],
      [N, 'Sonra sıkıyor. Kısa, sert bir sıkış. Kaptan da aynı sertlikle karşılık veriyor.', 'kaptan_iyi'],
      ['baba', 'Kaybedince gülen adam siz misiniz?', 'kaptan_tavla'],
      ['husnu', 'Kaybetmeye alıştım oğlum. Elli dokuz yıl kaybettim. Bu sefer kazanacağım.']],
      next: 'f1c' },

    f1c: { set: 'sokak', on: ['nebahat', 'turan', 'doktor'], lines: [
      [N, 'Turan Amca kalabalığı yarıp geliyor. Annesine sarılıyor, sırtına üç kez vuruyor; sonra Doktor Sinan’ı öne itiyor.'],
      ['turan', 'Anne, Sinan’ı hatırlarsın. Akşam bir uğrasın, tansiyonuna baksın. Bayram, yorgunsun.'],
      ['nebahat', 'Sinan’ı hatırlarım. Çocukken kulağı kopmuştu, ben dikmiştim. Değil mi Sinan?'],
      [N, 'Doktor Sinan kızarıyor ve elini sol kulağına götürüyor. Kulağının arkasında ince, eski bir dikiş izi var.'],
      ['doktor', 'Hatırlarım Nebahat Teyze. Bayramınız mübarek.'],
      [N, 'Turan Amca sırıtmaya devam ediyor ama gözü Doktor Sinan’ın kulağında kalıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Babaanne!', y: 1, ifade: 'kahkaha', cevap: 'Ne var? Kulağı kopmuştu.' }, { t: '(sus)', y: 0 }] }],
      next: 'f1d' },

    f1d: { set: 'kafe', on: ['efe', 'nehir'], lines: [
      [N, 'Kalabalık dağılırken Efe kahvehanenin basamağına oturmuş, telefonuna bakıyor. Yayını kapatmış.'],
      ['efe', 'Kırk bin kişi izledi. Rekor. Babam da izledi. Bu sefer yorum yazdı.'],
      [N, 'Ekranı sana çeviriyor. Kenan_1975 yazmış: “Babaannene selam söyle. Çok güzel görünüyor.”'],
      ['efe', 'Annem görürse ekran görüntüsünü alıp bütün akrabalara yollar. Saniye Teyze dahil.'],
      ['efe', 'Ama ben babamı nikâha çağırmak istiyorum galiba. Deli miyim?'],
      [N, 'Nehir çay ocağının önünden geçerken duruyor. Konuşmayı duymuş; bir şey demeden Efe’ye bir bardak çay bırakıyor.']],
      ipucu: 'Efe bir şeyi ilk kez yüksek sesle söyledi. Cevabın, Efe’nin bu bayramı nasıl hatırlayacağını değiştirir.',
      choices: [
        { t: '“Deli değilsin. Çağır. Gelirse gelir.”', to: 'f1e', set: 'efe_cagir', guven: { efe: +1 } },
        { t: '“Önce annene sor Efe. Onun da bir sözü var.”', to: 'f1e', set: 'efe_anne_sor', guven: { efe: -1 } },
        { t: '“Bayramdan sonra düşün. Şimdi babaannemin bayramı.”', to: 'f1e', set: 'efe_sonra' }] },

    f1e: { set: 'kafe', on: ['efe', 'nehir'], lines: [
      [N, 'Efe telefonunu çıkarıyor, bir şey yazıp siliyor, sonra tekrar yazıyor. Göndermiyor ama kutuyu açık bırakıyor.', 'efe_cagir'],
      ['efe', 'Annem “gelmesin” der. Ama sorarım. Bir kere sorarım.', 'efe_anne_sor'],
      ['efe', 'Tamam. Babaannemin bayramı. Haklısın.', 'efe_sonra'],
      [N, 'Nehir çay bardağını Efe’nin önüne iterken sana bakıyor. “Bu köyde herkes birini bekliyor” diyor. “Bazen gelirler.”']],
      next: 'f2' },

    f2: { set: 'ev', on: ['nebahat', 'baba'], lines: [
      [N, 'Babaannenin evi köyün üst tarafında; taş duvarlı, avlulu, avlusunda bir kuyu ve bir asma var. Kırk yıllık dikiş makinesi pencerenin önünde duruyor.'],
      [N, 'Babaannen hırkasını çıkarıp sandalyenin arkasına asıyor. Baban kapıda, eşikte duruyor; içeri girmiyor.'],
      ['nebahat', 'Gir Necati. Bu senin de evin. Ayakkabını da çıkarma, nasılsa halıyı yıkayacağız.'],
      [N, 'Baban giriyor. Babaannen iki sandalye çekiyor, biri kendine, biri oğluna. Sana bakmıyorlar ama senin orada olduğunu biliyorlar.'],
      ['baba', 'Anne, benim sana sormam gereken bir şey var.'],
      [N, 'Babaannen bekliyor. Senin kalıp kalmayacağını da bekliyor.']],
      ipucu: 'Bu odada bir şey konuşulacak. Senin orada olup olmaman neyin konuşulacağını değiştirebilir.',
      choices: [
        { t: 'Kal. Babanın yanında dur, elini omzuna koy.', to: 'f2b', set: 'ev_kal', guven: { baba: +1 } },
        { t: '“Ben avluya çıkıyorum, kuyuya yardım edeceğim.” Onları yalnız bırak.', to: 'f2b', set: 'ev_cik', guven: { nebahat: +1, baba: +1 } },
        { t: '“Turan Amca’yı da çağırayım mı? O da babaannemin oğlu.”', to: 'f2b', set: 'ev_turan', guven: { nebahat: -1 } }] },

    f2b: { set: 'ev', on: ['nebahat', 'baba'], lines: [
      ['baba', 'Bu adamı seviyor musun?', 'ev_kal'],
      ['nebahat', 'Elli dokuz yıldır. Babanı da sevdim, onu da bil. İkisi ayrı şeyler.', 'ev_kal'],
      [N, 'Babanın omzu elinin altında bir kez titriyor. Sonra başını sallıyor.', 'ev_kal'],
      [N, 'Avluda kuyunun başındasın. Pencereden içeriyi göremiyorsun ama sesleri duyuyorsun: biri ağlıyor, biri gülüyor. Hangisi hangisi, bilmiyorsun.', 'ev_cik'],
      [N, 'Babaannenin yüzü kararıyor. “Turan’ı çağırma” diyor. “Turan gelirse konuşma biter.” Baban da sana kızgın bakıyor.', 'ev_turan'],
      [N, 'Baban sonunda kalkıyor. Kapıdan çıkarken annesine dönüyor.'],
      ['baba', 'Nikâhta ben de olacağım. Ama şahit olur muyum, bilmiyorum.'],
      [N, 'Baban kapıda bir an duruyor. “Bir de işten ayrılıyor bu çocuk” diyor annesine. “Bana söyledi. Sana da söyleyeyim dedim.”', 'k5_is_itiraf'],
      ['nebahat', 'Ayrılsın. Ben de kırk yıl bir makinenin başında oturdum. Bir gün kalkmak lazım.', 'k5_is_itiraf'],
      [N, 'Babaannen başını sallıyor. Sonra dudaklarının arasındaki toplu iğneleri tek tek çıkarıp sana dönüyor: gelinliğin yakası yarım kalmış.'],
      ['nebahat', 'Yüksüğüm nerede? Bir de kurdelem. Fildişi olan. Akşam olmadan bul.']],
      next: 'g6ara' },

    g6ara: { set: 'bahce', lines: [
      [N, 'Avluya çıkıyorsun. Kuyunun başında Hüsnü Kaptan kovayla uğraşıyor; ip kısa gelmiş.']],
      ipucu: 'Bir terzi yüksüğünü sık suladığı yerde unutur. Bir kaptan ise ipi kısa gelince eline geçen ilk şeyi bağlar.',
      oyun: { tur: 'ara', soru: 'Gelinlik için yüksüğü ve kurdeleyi bul.', gerek: 2, hak: 2, noktalar: [
        { yer: 'sol_saksi', ad: 'Mor çiçekler', t: 'Mor çiçeklerin dibinde gümüş bir yüksük var; babaannenin. Kırk yıllık, ucu ezik.' },
        { yer: 'kapi', ad: 'Taş duvar', t: 'Taş duvarın çıkıntısına fildişi bir kurdele düğümlenmiş; ucunda kova ipi. Hüsnü Kaptan ipi bununla uzatmış.' },
        { yer: 'sag_saksi', ad: 'Kırmızı çiçekler', bos: true, t: 'Kırmızı çiçeklerin arasına bir domates fidesi sıkışmış. Kazığındaki etikette “Turan’ın. Dokunma.” yazıyor.' },
        { yer: 'sol_tarh', ad: 'Çiçek tarhı', bos: true, t: 'Tarhta bir kaplumbağa var. Seni görünce kafasını içeri çekiyor.' },
        { yer: 'yol', ad: 'Toprak yol', bos: true, t: 'Toprak yolda şekeri erimiş bir lokum duruyor. Hasan Amca’nın cebinden düşmüş olmalı.' }],
        sonucMetni: { tamam: 'Yüksük avucunda, kurdele elinde. Hüsnü Kaptan kovanın ipine bakıp utanıyor.', eksik: 'Akşam ezanı okunuyor. Yüksük de kurdele de bir yerde.' } },
      choices: [
        { t: 'Yüksüğü ve kurdeleyi buldun.', to: 'f2c', sonuc: 'tamam', set: 'g6_yuksuk', adim: 'r6_arife.yuksuk' },
        { t: 'Gelinliğin eksikleri bulunamadı.', to: 'f2c', set: 'g6_yuksuksuz' }] },

    f2c: { set: 'ev', on: ['nebahat', 'anne', 'gonul'], lines: [
      [N, 'Yüksüğü babaannenin avucuna bırakıyorsun. Babaannen parmağına geçirip yakaya dönüyor; iğne bir kez bile takılmadan gidip geliyor.', 'g6_yuksuk'],
      [N, 'Elin boş dönüyorsun. Babaannen omuz silkip parmağına bir bant sarıyor. “Yüksüksüz de dikerim” diyor. “Ama kanar.”', 'g6_yuksuksuz'],
      [N, 'Annen ile Gönül Hala mutfakta arife sofrası için dolma sarıyor. Annen bir yaprağa iki kaşık iç koyuyor, Gönül Hala bir buçuk.'],
      ['gonul', 'Anne, o gelinliği giyecek misin gerçekten? Bu yaşta beyaz?'],
      ['nebahat', 'Beyaz değil, fildişi. Bu yaşta fildişi giyilir. Beyaz yirmi yaşında giyilir. Ben yirmi yaşında giyemedim.'],
      [N, 'Gönül Hala sarmayı bırakıyor. Annesine bakıyor, bir şey söylemiyor; sonra sarmaya devam ediyor, bu sefer iki kaşık koyuyor.']],
      next: 'f3' },

    f3: { set: 'kafe', on: ['turan', 'husnu', 'haluk'], soru: 'Turan Amca’nın konuşmasını duydun. Ne yapacaksın?', lines: [
      [N, 'Akşamüstü köy kahvehanesi dolu. Hüsnü Kaptan üç ihtiyarla okey oynuyor ve ilk eli kazanıyor; ihtiyarlar ikinci eli ciddiye alıyor.'],
      [N, 'Haluk Bey köşede Turan Amca’yla alçak sesle konuşuyor. Sonra Turan Amca kalkıp arka kapıdan avluya çıkıyor.'],
      [N, 'Tuvaletin yanındaki dar koridordan arka kapıya yürüyorsun. Kapı aralık; avludan Turan Amca’nın sesi geliyor.'],
      ['turan', 'Evet Ferhat Bey, biliyorum. Bayramdan sonra. Annem geldi, imzayı alırım. Vekâletname geçerli ama yenilemek lazım dediniz ya, yenileriz.'],
      ['turan', 'Taksit bu ay da gecikti, biliyorum. Hayır, zeytinliğe icra gelmez. Annem bir şey bilmiyor. Bilmeyecek.'],
      [N, 'Turan Amca telefonu kapatıp bir sigara yakıyor. Avlunun karanlığında sigaranın ucu kırmızı bir göz gibi yanıyor.'],
      [N, 'Elinde telefonun var. Kayıt tuşu bir parmak uzakta. Turan Amca bir numara daha tuşluyor.']],
      ipucu: 'Duyduğun şey bir sırrın ucu. Onu tutmanın üç yolu var: kaydetmek, yüzleşmek ya da güvendiğin birine taşımak.',
      choices: [
        { t: 'Kayıt tuşuna bas. İkinci konuşmayı baştan sona al.', to: 'f3b', set: 'k6_kayit_al', adim: 'r6_arife.kayit',
          buyuk: 'Turan Amca’nın telefon konuşmasını gizlice kaydettin.' },
        { t: 'Kapıyı aç, avluya çık: “Amca, ne icrası?”', to: 'f3b', set: 'k6_kayit_yuz', guven: { baba: -1 },
          buyuk: 'Turan Amca’nın karşısına çıkıp icrayı sordun.' },
        { t: 'Sessizce geri çekil. Nehir’e her şeyi yaz.', to: 'f3b', set: 'k6_kayit_nehir', guven: { nehir: +1 }, adim: 'r6_arife.kayit',
          buyuk: 'Duyduklarını Nehir’e anlattın.' }] },

    f3b: { set: 'kafe', on: ['turan', 'baris'], lines: [
      [N, 'Kayıt tuşuna basıyorsun. Turan Amca ikinci numarayla konuşuyor: “Sinan, bayramın ikinci günü sabah. Saat çizdir, iki soru sor, raporu yaz. Gerisini ben hallederim.”', 'k6_kayit_al'],
      [N, 'Kayıt kırk iki saniye sürüyor. Telefonu cebine koyduğunda elin hâlâ titriyor.', 'k6_kayit_al'],
      [N, 'Kapıyı itiyorsun. Turan Amca sigarasını düşürüyor, sonra gülümseyip ayağıyla eziyor.', 'k6_kayit_yuz'],
      ['turan', 'İcra mı? Yeğenim, ticaret bu. Her ay bir icra konuşulur, her ay biri öder. Sen İstanbul’dasın, bilmezsin.', 'k6_kayit_yuz'],
      ['turan', 'Annene de söyleme. Bayram bayram kalbini kırma.', 'k6_kayit_yuz'],
      [N, 'Turan Amca bunu söylerken telefonunu cebine koyuyor ve ikinci numarayı hiç aramıyor.', 'k6_kayit_yuz'],
      [N, 'Koridorda Nehir’e yazıyorsun. Cevap on saniyede geliyor: “Biliyordum. Vekâletnameyi bulmamız lazım. Tarihi.”', 'k6_kayit_nehir'],
      [N, 'Barış koridorun başında duruyor. Yüzünden bir şey duyduğu belli. “Babam Turan Bey’e bir şey teklif etti” diyor. “Cunda’daki evi göstermiş.”']],
      next: 'f3c' },

    f3c: { set: 'bahce', on: ['gonul'], lines: [
      [N, 'Sofradan önce mutfağa su almaya giriyorsun. Gönül Hala tezgâhın başında tek başına duruyor; elinde bir peçete, gözleri kızarmış.'],
      ['gonul', 'Bir şey soracağım. Annem beni affeder mi sence? Bir şey yapsam, onun iyiliği için. Kızar mı?'],
      [N, 'Ne yapacağını söylemiyor. Peçeteyi katlayıp açıyor, yine katlıyor.'],
      ['gonul', 'Abim dedi ki bir tek ben yapabilirmişim. Annem bana en çok güvenirmiş. Doğru mu bu?'],
      [N, 'Pencereden avluya bakıyorsun. Babaannenin kocaman siyah çantası sandalyesinin arkasında asılı duruyor.']],
      ipucu: 'Gönül Hala bir şey yapmak üzere. Ona ne dersen, çantanın bu gece kimin elinde olacağını değiştirmeyebilir; ama sabah kimin sana geleceğini değiştirir.',
      choices: [
        { t: '“Hala, ne yapacaksan önce bana söyle.”', to: 'f3d', set: 'gonul_once_soyle', guven: { baba: +1 } },
        { t: '“Babaannem seni affeder. Ama Turan Amca’nın istediği bir şeyi yapma.”', to: 'f3d', set: 'gonul_uyar', guven: { nebahat: +1 } },
        { t: '“Bilmiyorum hala. Bu senin kararın.”', to: 'f3d', set: 'gonul_bilmem' }] },

    f3d: { set: 'bahce', on: ['gonul'], lines: [
      [N, 'Gönül Hala bir şey diyecek gibi oluyor, sonra başını iki yana sallıyor. “Sonra” diyor. “Bayramdan sonra.”', 'gonul_once_soyle'],
      [N, 'Gönül Hala’nın yüzü bir an bembeyaz oluyor. “Abim bir şey istemedi” diyor ama sesi inandırmıyor.', 'gonul_uyar'],
      [N, 'Gönül Hala peçeteyi cebine koyuyor. “Benim kararım” diye tekrarlıyor. “Her zaman benim kararım oldu. Hep yanlış.”', 'gonul_bilmem'],
      [N, 'Annen mutfağa girip ikinize tepsi tutuşturuyor. “Hadi, sofra soğuyor” diyor. Gönül Hala tepsiyi alıp avluya çıkıyor.']],
      next: 'f4' },

    f4: { set: 'bahce', mood: 'gece', on: ['nebahat', 'turan', 'gonul', 'baba'], soru: 'Muayene konusunda babaannenin yanında nasıl duracaksın?', lines: [
      [N, 'Arife akşamı avluda uzun bir sofra kuruluyor. Asmanın altında yirmi kişi; kuzu, pilav, dolmalar, bir de ortada Turanoil şişesi.'],
      ['turan', 'Anne, bayramın ikinci günü Sinan’a bir uğra. Tansiyon, şeker, bir de ufak bir hafıza testi. Saat çizmek falan. Bu yaşta herkes yapıyor.'],
      ['gonul', '{ad} de öyle diyor zaten, değil mi? Bir bakılsın, içimiz rahatlasın.', 'k3_vasi_destek'],
      ['gonul', 'Abi, gerek var mı? Annem kaptanı tavlada yendi.', 'k3_vasi_karsi'],
      [N, 'Babaannen çatalını bırakıyor. Gönül’ün planını önceden duymuştu; yüzünde şaşkınlık yok.', 'k3_vasi_uyar'],
      ['nebahat', 'Hafıza testi. Saat çizmek. Benim hafızam yerinde, Turan. Ben her şeyi hatırlarım. Mesela bana bir kâğıt imzalatmaya çalıştığını.', 'k3_soz_imza'],
      [N, 'Sofrada kimse kıpırdamıyor. Herkes sana bakıyor; babaannen de.']],
      ipucu: 'Babaannen bir teste girecek ya da girmeyecek. Ama kimin yanında oturduğu bayramda sağlık ocağında belli olacak.',
      sure: 12,
      choices: [
        { t: '“Babaannemin aklı hepimizden yerinde. Muayeneye gerek yok.”', to: 'f4b', set: 'k6_muayene_karsi', guven: { nebahat: +1 },
          buyuk: 'Sofrada muayeneye karşı çıktın.' },
        { t: '“Olsun. Gitsin muayeneye. Tavlada kaptanı yendi, doktoru da yener. Herkes görsün.”', to: 'f4b', set: 'k6_muayene_destek', guven: { nebahat: +1, baba: +1 },
          buyuk: 'Babaannenin muayeneye girip herkese aklını göstermesini istedin.' },
        { t: 'Bir şey deme. Babaannen ne diyecek, dinle.', to: 'f4b', set: 'k6_muayene_sus', guven: { vasi: +1 }, varsayilan: true,
          buyuk: 'Sofrada muayene konuşulurken sustun.' }] },

    f4b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'turan', 'husnu', 'gonul'], lines: [
      [N, 'Turan Amca’nın gülümsemesi yerinde ama elleri masanın altında. “Tabii yeğenim” diyor. “Gerek yoksa gerek yok.”', 'k6_muayene_karsi'],
      ['nebahat', 'Yok. Ama gideceğim. Gitmezsem “korktu” derler. Turan’ın doktoruna gideceğim, saatini de çizeceğim.', 'k6_muayene_karsi'],
      [N, 'Babaannen kahkahayı basıyor. “Doğru!” diyor. “Gideceğim. Saati de çizerim, vapuru da çizerim.”', 'k6_muayene_destek'],
      ['husnu', 'Ben de geleyim. Bir saat de ben çizerim. Kim daha iyi çizecek, bakalım.', 'k6_muayene_destek'],
      [N, 'Babaannen sana bakıyor, bir şey bekliyor. Sonra bekleyecek bir şey olmadığını anlayıp başını Turan’a çeviriyor.', 'k6_muayene_sus'],
      ['nebahat', 'Peki Turan. Gideceğim. Torunum bile bir şey demiyor; demek ki gitmem lazım.', 'k6_muayene_sus'],
      [N, 'Turan Amca ayran bardağını kaldırıyor: “Anneme!” Herkes kaldırıyor. Hüsnü kaldırmıyor; çayını babaannenin bardağına doğru eğiyor.'],
      [N, 'Tam o sırada bütün köyün ışıkları aynı anda sönüyor.']],
      next: 'f5' },

    f5: { set: 'bahce', mood: 'gece', on: ['nebahat', 'baris'], lines: [
      [N, 'Zifiri karanlık. Biri çay bardağını deviriyor, bir sandalye gıcırdıyor, avlunun taşlarında hızlı bir ayak sesi duyuluyor.'],
      ['nebahat', 'Mum! Mum nerede?'],
      ['husnu', 'Buradayım Nebo.'],
      [N, 'Babaannenin kocaman siyah çantası sandalyesinin arkasındaydı; bunu biliyorsun. Avlu kapısı açık. Turan Amca masanın ucunda oturuyordu.'],
      [N, 'Elektriğin ne zaman geleceğini kimse bilmiyor. Bir şeyi kurtarmak için birkaç saniyen var.']],
      ipucu: 'Karanlıkta bir tek yere yetişebilirsin. Neyi kollayacağın, ışık gelince neyi bileceğini belirler.',
      sure: 7,
      choices: [
        { t: 'Avlu kapısına koş. Kimse çıkmasın.', to: 'f5b', set: 'karanlik_kapi', guven: { baba: +1 } },
        { t: 'Babaannenin yanına atıl. Çantası sandalyenin arkasındaydı.', to: 'f5b', set: 'karanlik_canta', guven: { nebahat: +1 } },
        { t: 'Telefonunun fenerini aç, masanın ucuna, Turan Amca’nın sandalyesine tut.', to: 'f5b', set: 'karanlik_turan', varsayilan: true }] },

    f5b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'turan', 'gonul', 'baris'], son: true, lines: [
      [N, 'Avlu kapısına koşuyorsun. Kapının kanadı hafifçe sallanıyor; biri az önce geçmiş olabilir.', 'karanlik_kapi'],
      [N, 'Babaannenin sandalyesine uzanıyorsun. Çantanın kulpunu bir saniye hissediyorsun; sonra biri çekiyor. Yumuşak, yüzüklü bir el.', 'karanlik_canta'],
      [N, 'Feneri tutuyorsun. Turan Amca’nın sandalyesi boş; ama fenerin ucunda Gönül Hala ayakta, elleri arkasında, yüzü bembeyaz.', 'karanlik_turan'],
      [N, 'Kırk saniye sonra elektrik geliyor. Turan Amca masanın başında, elinde yanmamış bir mum. “Mum aramaya gitmiştim” diyor.'],
      [N, 'Gönül Hala yerinde oturuyor, elleri dizlerinde, gözleri masada.'],
      [N, 'Doktor Sinan sofranın ucunda, tabağına hiç dokunmamış. Elektrik gelince ilk iş Turan Amca’ya bakıyor.'],
      [N, 'Babaannen sandalyesinin arkasına uzanıyor. Kocaman siyah çantası yok.'],
      ['nebahat', 'Çantam nerede? İçinde mektubum vardı. Bir de bankadan bir zarf. Açmadım, gözlüğümü bulamamıştım.'],
      [N, 'Bankadan bir zarf. Turan Amca’nın avludaki sesi kulağında çınlıyor: “Annem bir şey bilmiyor. Bilmeyecek.”'],
      [N, 'Telefonundaki kırk iki saniyelik kayıt cebinde ağır geliyor.', 'k6_kayit_al'],
      [N, 'Gönül Hala’nın elleri dizinde titriyor. Mutfakta “Bir şey yapsam kızar mı?” diye sormuştu.', 'gonul_uyar'],
      [N, 'Gönül Hala’nın elleri dizinde titriyor. Mutfakta “Bir şey yapsam kızar mı?” diye sormuştu.', 'gonul_once_soyle'],
      [N, 'Gönül Hala’nın elleri dizinde titriyor. Mutfakta “Benim kararım” demişti.', 'gonul_bilmem'],
      ['husnu', 'Kimse kalkmasın. Bu sofrada bir hırsız var ve bayram sabahı ortaya çıkacak.']],
      gelecek: 'Bayram sabahı el öpülürken çantayı kimin aldığını bulmaya çalışıyorsun; şüpheliler bir masa dolusu, içinden çıkan zarf ise bir zeytinliğin kaderi.' }
  }
};
