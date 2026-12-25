import { N } from '../_ortak.js';

// Telve Yalan Söylemez · Bölüm 9: "Vedasız Gidilmez"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FAL_KANON.md
// Cumartesi şafağı Nermin'in mutfağı: Nermin'in elli yıllık dileği ("Saniye beni hiç unutmasın", bedeli "elveda"). Köpük'te
// Ece'nin fişi ve mahzenin kapısı. Sahilde Ece: yeter derken yanında kim olacak. Gümüşün mahzeni: şişeler, fanusta yırtık
// sayfa, Leman'ın itirafı ve isteği. Yokuşta Kaan; evde yelek. Bitiş: Ocak yokuşa geliyor.
// Mekânlar: oda (Nermin'in mutfağı, ev), kafe (Köpük), sokak (sahil, yokuş), mahzen (gümüşün mahzeni).
// Okunan önceki bayraklar: k3_ece_*, k5_arda_*, k6_kaan_*, k7_kaan_*, k7_lale_*, k8_anne_*, k8_lal_*, amca_soyle.
// Büyük kararlar:
//   k9_ece_ben / k9_ece_arda      Ece yeter derken yanında kim duracak (j3b)
//   k9_lale_soz / k9_lale_ret     Leman'ın isteği: Ocak'ta bakır kahvesiyle adını söylemek (j4c)
// Küçük bayraklar (bu bölümde): adimla_seslen; kuzum_sisesi / yirtik_kayit.
// Mini oyunlar: j4ara mahzen (ara) · j2sohbet Defne yazıyor (sohbet) · j5 süreli karar.

export const cast = {
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0dcd6, ek: ['topuz', 'baston'] },
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  lal: { ad: 'Lâl Hanım', renk: 0x23304f, sac: 0xc9cdd6, ek: ['topuz', 'orkide', 'ceket'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] }
};

export const bolum9 = {
  start: 'j0',
  onceki: [
    ['Anneannen bakır cezveyle “Nermin uyansın” dedi. Nermin uyandı. Anneannen artık “kuzum” diyemiyor.'],
    ['Anneanneni Nermin’in odasına soktun.', 'k8_anne_iceri'],
    ['Anneanneni hastane odasının kapısında bıraktın.', 'k8_anne_kapida'],
    ['Lâl Hanım’a adıyla seslendin: Leman.', 'k8_lal_leman'],
    ['Lâl Hanım’ın ikinci teklifine hayır dedin.', 'k8_lal_hayir']],
  gorevler: [
    { id: 't9_veda', ad: 'Vedasız gidilmez', alt: 'Bu gece Ocak yokuşa geliyor. Bütün şişeleri, bütün kelimeleri, bütün sırları topla.',
      adimlar: [{ id: 'nermin', ad: 'Nermin’in dileğini dinle' }, { id: 'defne', ad: 'Defne’yle konuş' }, { id: 'mahzen', ad: 'Mahzeni tara' },
        { id: 'kaan', ad: 'Kaan’la yokuşta konuş' }],
      gerek: 3,
      odul: { guven: { kaan: +1 }, not: 'Kaan sana daha çok güveniyor · ipucu: Ocak’ta yedinci masa boş kalmayacak.' } }],
  nodes: {
    j0: { set: 'oda', mood: 'safak', soguk: true, lines: [
      [N, 'Şafak. Bir mutfak masasında iki kahve fincanı. İki yaşlı kadın karşılıklı oturuyor.'],
      [N, 'Biri ağzını açıyor, bir kelime arıyor. Öteki başını sallıyor: “Biliyorum.”'],
      [N, 'Pencerenin dışında yokuş henüz uyanmamış.']],
      next: 'j1' },

    j1: { set: 'oda', mood: 'safak', bolum: 'Bölüm 9 · Vedasız Gidilmez', on: ['nermin', 'anne'], adim: 't9_veda.nermin', lines: [
      [N, 'Cumartesi sabahı altı. Nermin Hanım’ın mutfağı. Limon ağacının dalı camı tıklatıyor.'],
      ['nermin', 'Gösteri gecesi kuliste Saniye’nin cezvesinden içtik. O “Nermin hiç gitmesin” dedi. Ben de kendi fincanıma bir şey dedim.'],
      ['nermin', '“Saniye beni hiç unutmasın.” O hafta herkese veda ediyordum. Bedeli o oldu. Elveda.'],
      [N, 'Anneannen fincanını tabağa bırakıyor. Elli yıl her akşam radyoyu açmış. Her sabah dokuz çekirdek dizmiş. Dokuz yaşında tanışmışlar.'],
      ['nermin', 'Ben de elli yıldır kimseye veda edemiyorum. Vedasız gidilmez. O yüzden gidemedim belki.'],
      ['anne', 'İkimiz de aynı gece birbirimizi bağladık. Ben seni kapıya, sen beni pencereye.'],
      [N, 'İki kadın birbirine bakıyor. Gülmüyorlar. Ağlamıyorlar. Yalnızca bakıyorlar.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Sen de mi?', y: 0, cevap: 'Ben de.' }, { t: '(anneanneye bak)', y: 0 }] }],
      next: 'j1b' },

    j1b: { set: 'oda', mood: 'safak', on: ['anne', 'nermin'], soru: 'Anneannene ne diyeceksin?', lines: [
      [N, 'Anneannen sana dönüyor. “Ku...” diyor ve duruyor. Dün gece kaybettiği kelime.'],
      ['anne', 'Seni nasıl çağıracağım şimdi? On altı yıl. Bir kere bile başka türlü çağırmadım.'],
      [N, 'Ellerine bakıyor. Elleri seni nasıl çağıracağını biliyor, ağzı bilmiyor.'],
      ['nermin', 'Bir adın var, değil mi? Saniye, onun bir adı var.']],
      ipucu: 'Anneannen bir kelimeyi kaybetti. Belki başka bir kelimeyi ilk defa bulur.',
      choices: [
        { t: '“Adımla çağır anneanne. Adımı sen koydun.”', to: 'j1c', set: 'adimla_seslen', guven: { anne: +2 } },
        { t: '“Kuzum’u geri alacağım. Söz.”', to: 'j1c', guven: { anne: +1 } },
        { t: '“Bunu bana sormadan yaptın. Yine.”', to: 'j1c', guven: { anne: -1 } }] },

    j1c: { set: 'oda', mood: 'safak', on: ['anne', 'nermin'], lines: [
      [N, 'Anneannen bir süre susuyor. Sonra adını söylüyor. Yavaşça, her harfini tartarak. İlk defa.', 'adimla_seslen'],
      ['anne', '{ad}. Adını ben koydum. Annen istemedi, ben ısrar ettim. Bir kere de söylemedim.', 'adimla_seslen'],
      [N, 'Anneannen başını sallıyor. Zeytin çekirdeklerini masaya diziyor. Dokuz. Sonra bir tane daha ekliyor. On.', '!adimla_seslen'],
      ['nermin', 'Ocak’ın yedinci masası fincan ailesinin. Cezvesi olmayanların. Annem fincanıyla giderdi.'],
      ['nermin', 'Bu gece yedinci masaya Defne oturacak. Fincan ailesi o. Torunum.'],
      [N, 'Nermin Hanım’ın sesi “torunum” derken titremiyor. İlk defa söylüyor gibi.']],
      next: 'f9sandalye' },

    // Eklenen sahne (8. bölümün kararı): iki sandalye.
    f9sandalye: { set: 'oda', mood: 'safak', on: ['nermin', 'anne'], soru: 'Sandalyeleri nereye koyacaksın?', lines: [
      [N, 'Nermin Hanım hasır sandalyesini gösteriyor. Bu gece Ocak’ta onun yeri o sandalye; çizginin içinde.'],
      [N, 'Mutfakta bir hasır sandalye daha var. Elli yıldır kimse oturmamış; üstünde yarım mavi örgü duruyor.'],
      [N, 'Anneannen hastanede o boş sandalyeye oturmuştu. Bu sabah bir tanesine daha bakıyor.', 'k8_anne_iceri'],
      [N, 'Anneannen hastanede kapının önünde kalmıştı. Bu sabah sandalyeye bakıyor, ama yaklaşmıyor.', 'k8_anne_kapida'],
      ['nermin', 'İkisini de bahçe kapısına taşır mısın? Nasıl istersen öyle koy. Ben çizgiden öteye taşıyamam.']],
      ipucu: 'İki sandalye yan yana durabilir. Ya da karşı karşıya.',
      choices: [
        { t: 'İkisini yan yana koy. Biri çizginin içinde, biri dışında.', to: 'j1d', set: 'f9_iki', guven: { anne: +1 } },
        { t: 'Birini kapıya koy. Ötekini anneannen nereye isterse oraya.', to: 'j1d', guven: { anne: +1, defne: +1 } }] },

    j1d: { set: 'sokak', mood: 'safak', on: ['anne'], soru: 'Annen sorunca ne diyeceksin?', lines: [
      [N, 'Eve döndüğünde annen kapıda bekliyor. Gece hiç uyumamış; ceketini bile çıkarmamış.'],
      [N, '“Annem anlattı” diyor. “Cezveyi. Bakırı. Nermin’i. Elli yıl.” Sesi çatallaşıyor.'],
      [N, '“Bu gece o masaya sen mi oturacaksın?” diyor. “On altı yaşında?”'],
      ['anne', 'Ben oturacağım. O da yanımda. Kızım, bu ikimizin işi.'],
      [N, 'Annen anneannene, sonra sana bakıyor. Bu evin sırrının dışında kalmış biri ilk defa içeride.']],
      ipucu: 'Annen ilk defa sırrın içinde. Onu yanına alabilir ya da evde tutabilirsin.',
      choices: [
        { t: '“Sen de gel anne. Kaldırımda dur. Yanımda.”', to: 'j2', guven: { anne: +1 }, set: 'annen_gelsin' },
        { t: '“Evde kal anne. Biz döneceğiz.”', to: 'f9komsu', guven: { anne: +1 } }] },

    // Eklenen sahne (gündelik komedi): karşı komşu yokuşta ne olacağını soruyor.
    f9komsu: { set: 'sokak', mood: 'safak', on: [], soru: 'Komşuya ne diyeceksin?', lines: [
      [N, 'Kapıdan çıkarken karşı komşu balkondan sesleniyor. Elinde halı silkeleyecek sopası, saçında bigudiler.'],
      [N, 'Sabahtan beri yokuşa fener asılıyormuş, Nermin Hanım’ın kapısının önüne masalar taşınıyormuş. Ne oluyormuş? Kaç kişiye çay demlesinmiş?'],
      [N, 'Annen arkandan kapıyı kapatırken gülmemek için dudağını ısırıyor.', 'annen_gelsin'],
      [N, 'Komşu cevap almadan içeri girmeyecek gibi duruyor. Alt kattaki balkondan bir baş daha uzanıyor; o da merak etmiş.']],
      ipucu: 'Bir mahalleye gerçeği söylersen inanmaz. Yalan söylersen herkes gelir.',
      choices: [
        { t: '“Düğün var teyze. Akşam herkes gelsin.”', to: 'f9hoca', set: 'f9_dugun' },
        { t: '“Eski arkadaşlar buluşuyor. Elli yıl sonra.”', to: 'f9hoca', guven: { anne: +1 } }] },

    // Eklenen sahne (5. bölümün kararı): Nurhan Hoca mahalleye döküm dağıtmayı soruyor.
    f9hoca: { set: 'sokak', mood: 'safak', on: ['hoca'], soru: 'Hoca’ya ne diyeceksin?', lines: [
      [N, 'Yokuşun başında Nurhan Hoca bekliyor. Elinde bir file, filede döküm cezve ve bir paket kahve.'],
      ['hoca', 'Bana her şeyi anlatmıştın. Defterimde yazıyor. Ben de sana soruyorum.', 'k5_hoca_guven'],
      ['hoca', 'Bana bir şey anlatmadın. Yine de sana soruyorum. Defterim öyle diyor.', 'k5_hoca_kac'],
      ['hoca', 'Bu gece bütün mahalle pencerede olacak. Ocak’tan sonra herkese döküm dağıtayım mı? Sabah kimse hatırlamaz.'],
      [N, 'Gösteri gecesinden sonra da böyle yapmıştı. Okulda kimse bir şey hatırlamıyordu.'],
      [N, 'Kahve paketinin üstüne Hoca kendi el yazısıyla yazmış: “Bu geceden sonra.” Neyin sonrası, yazmamış.']],
      ipucu: 'Unutmak kolaylaştırır. Hatırlamak da bir şey borçlandırır.',
      choices: [
        { t: '“Dağıtmayın. Bu geceyi herkes hatırlasın.”', to: 'j2', set: 'f9_hatirla' },
        { t: '“Dağıtın. Mahalle bu kadarını taşıyamaz.”', to: 'j2', set: 'f9_unut' }] },

    j2: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Annenin sözü hâlâ kulağında: “Gelirim. Bu sefer kapının dışında kalmayacağım.”', 'annen_gelsin'],
      [N, 'Köpük. Duvardaki saat yürüyor. On biri yedi geçe durmuş saat kırk yıl sonra işliyor.', 'amca_soyle'],
      [N, 'Köpük. Duvardaki saat tezgâhın üstünde. Arda indirmiş; “Durduğu yerde kalsın” diyor.', '!amca_soyle'],
      [N, 'Arda’nın annesi tezgâhın arkasında. Aynı yana kayan gülüş, bileğinde aynı kahve lekesi. Sana bir fiş uzatıyor.'],
      [N, 'Fişin üstünde: “Saat 17.11. Ece. Ağlıyordu. Ücret alınmadı.”'],
      ['arda', 'Gümüşün mahzeni gazinonun altında. Arka avluda yeşil bir kapı, sarmaşıklı. Babaannem bir kere girmiş.'],
      ['arda', 'Bu gece pirinç masasına annem oturacak. Ben de yanında. Ece yeter derse dilek orada biter.'],
      [N, 'Arda pirinç cezveyi termosuyla birlikte bir çantaya koyuyor. Kırmızı kurdeleyi sapına yeniden bağlıyor.']],
      next: 'f9amca' },

    // Eklenen sahne (yan karakter): nişanlı amca.
    f9amca: { set: 'kafe', on: ['arda'], soru: 'Amca için ne yapacaksın?', lines: [
      [N, 'Kapının yanındaki masada nişanlı amca oturuyor. Hastaneden bu sabah çıkmış; cebinde taze bir çiçek, gazetesi açık.', 'amca_soyle'],
      [N, 'Seni görünce gazeteyi indirip gülümsüyor. Kırk yıldır gülmemiş gibi, biraz beceriksiz.', 'amca_soyle'],
      [N, 'Kırk yıldır ilk kez gazeteyi baştan sona okuyor. Saat yürüdüğünden beri her şeye yeni bakıyormuş.', 'amca_soyle'],
      [N, 'Kapının yanındaki masa yine boş. Arda amcanın gazetesini katlayıp masaya koymuş, kimse oturmasın diye.', '!amca_soyle'],
      [N, 'Amca hâlâ hastanede. Kelimesini söylemedi; doktorlar kalbinin yorgun olduğunu söylüyor. Gazetesini soruyormuş.', '!amca_soyle'],
      ['arda', 'Bu gece Ocak’ta pirincin borcu da konuşulacak. Amcanınki de pirincin hesabında.']],
      ipucu: 'Bir adam kırk yıldır bekliyor. Bu gece bir yere davet edilebilir. Ya da birinin ona gitmesi gerekir.',
      choices: [
        { t: 'Amcanın masasına otur: “Bu gece yokuşa gelin.”', to: 'j2b', if: 'amca_soyle', set: 'f9_amca' },
        { t: '“Gazeteyi bana ver. Hastaneye uğrarım.”', to: 'j2b', if: '!amca_soyle', set: 'f9_gazete', guven: { arda: +1 } },
        { t: 'Amcaya uzaktan selam ver, Arda’ya dön.', to: 'j2b', guven: { ece: +1 } }] },

    j2b: { set: 'kafe', on: ['arda'], soru: 'Arda’ya ne diyeceksin?', lines: [
      ['arda', 'Bir şey soracağım. Ece yeter dediğinde dilek biter. Ben de bir şey söylemek istiyorum. Önce mi, sonra mı?'],
      [N, 'Arda bileğindeki kahve lekesini başparmağıyla ovuyor. Çıkmıyor; hiç çıkmadı.'],
      ['arda', 'Önce söylersem Ece kararını benim için verir. Sonra söylersem çoktan gitmiş olur.'],
      [N, 'Arda’nın annesi tezgâhın öbür ucundan oğluna bakıyor. Gülüşü aynı yana kayıyor.']],
      ipucu: 'Bir itirafın zamanı, itirafın kendisi kadar önemli.',
      choices: [
        { t: '“Sonra. Ece kararını kendisi versin.”', to: 'j2sohbet', guven: { ece: +1 } },
        { t: '“Önce. Bilmeden karar vermesin.”', to: 'j2sohbet', guven: { arda: +1 } }] },

    // Mini oyun (sohbet): Defne yazıyor.
    j2sohbet: { set: 'kafe', lines: [
      [N, 'Telefonun titriyor. Defne.']],
      ipucu: 'Defne bu gece bir şey söylemek istiyor. Ona nasıl bir alan açacaksın?',
      oyun: { tur: 'sohbet', kim: 'defne', soru: 'Defne yazıyor.', akis: [
        ['defne', 'bu gece ocakta konuşmak istiyorum'],
        ['defne', 'kendi dileğimi anlatacağım. bu kişi anlatacak. üç dakika'],
        { secenek: [
          { t: 'Konuş. Ben yanındayım.', y: 1, cevap: [['defne', 'kronometreyi sen tut']], sonuc: 'iyi' },
          { t: 'Birlikte anlatalım.', y: 1, cevap: [['defne', 'birlikte. tamam']], sonuc: 'iyi' },
          { t: 'Susman daha iyi.', y: -1, cevap: [['defne', 'herkes öyle diyor']] }] },
        ['defne', 'babaannem bu sabah bana baktı. bir kere. pencereye değil'],
        ['ben', 'Biliyorum.']] },
      choices: [
        { t: 'Defne’yi yüreklendirdin.', to: 'j3', sonuc: 'iyi', adim: 't9_veda.defne', guven: { defne: +1 }, set: 'defne_konussun' },
        { t: 'Defne’ye kısa yazdın.', to: 'j3', guven: { defne: -1 } }] },

    j3: { set: 'sokak', on: ['ece'], lines: [
      [N, 'Öğleden sonra sahil yolu. Ece bir simit almış. Bu sefer ikiye bölmüyor; hepsini kendisi yiyor.'],
      ['ece', 'Yedincinin bir parçası bu. Hep büyük yarısını sana verdim. Bugün kendime aldım. İlk defa.'],
      ['ece', 'Babam İzmir’de başka bir iş bulmuş olabilir. Pazartesi haber verecekler. Yeter dersem pazartesi yola çıkarız.'],
      [N, 'Ece’nin sesi bu sabah hafif çınlıyor. Senin ilk dileğin hâlâ onunla.', 'k1_dilek_ses'],
      ['ece', 'Bu gece Ocak’ta yedinciyi söyleyeceğim. Sonra hemen yeter diyeceğim. Pirinç bir şey bulamayacak.'],
      [N, 'Ece yüzünü denize çeviriyor. Bir vapur iskeleye yanaşıyor.'],
      ['ece', 'Mert dün gece telefonda bana parolayı sordu. İki kısa bir uzun. Unutmuşum diye korkmuş. Unutur muyum hiç?']],
      next: 'j3b' },

    j3b: { set: 'sokak', on: ['ece', 'arda?k5_arda_ece'], soru: 'Ece yeter derken yanında kim olacak?', lines: [
      ['ece', 'Yeter derken yanımda biri olsun istiyorum. Elimi tutsun.'],
      [N, 'Arda iskelede, bisikletinin yanında bekliyor. Ece’ye bakıyor; bakışını saklamıyor artık.', 'k5_arda_ece'],
      [N, 'Arda’yla perşembe yürüyüşü sözü aklında. O yürüyüş hiç olmadı; yerine bir ateş yandı.', 'k5_arda_evet'],
      ['ece', 'Sen mi, Arda mı? İkiniz de “gitme” dediniz.', 'k3_ece_gitme'],
      ['ece', 'Sen mi, Arda mı? Sen bana git dedin. Arda gitme dedi.', 'k3_ece_git'],
      [N, 'Ece’nin gözleri seninkilerde. Kimi seçerse seçsin, sen ne dersen onu yapacak gibi.']],
      ipucu: 'Bir kelimenin sonunda biri el tutacak. En yakın arkadaşı mı, ona kahve yapan çocuk mu?',
      choices: [
        { t: '“Ben. Elini ben tutacağım.”', to: 'j3c', set: 'k9_ece_ben', guven: { ece: +2 },
          buyuk: 'Ocak’ta Ece yeter derken yanında sen olacaksın.' },
        { t: '“Arda. Senin kahveni o yaptı. Onun eli tutsun.”', to: 'j3c', set: 'k9_ece_arda', guven: { arda: +2, ece: +1 },
          buyuk: 'Ece yeter derken elini Arda’nın tutmasını istedin.' }] },

    j3c: { set: 'sokak', on: ['ece'], lines: [
      ['ece', 'Sen. Biliyordum zaten. Sormam gerekti.', 'k9_ece_ben'],
      [N, 'Ece cebinden bir şey çıkarıyor: doğum gününden sonraki gün kopan bağcığın öbür yarısı.', 'k9_ece_ben'],
      ['ece', 'İkisini birleştir. Bir şey bağla.', 'k9_ece_ben'],
      [N, 'Ece bir an susuyor. Sonra Arda’ya bakıyor ve başını sallıyor. Kızarıyor.', 'k9_ece_arda'],
      ['ece', 'Sen yine de yakınımda dur. Bir adım ötede. Bana yeter.', 'k9_ece_arda'],
      [N, 'Ece bağcığın öbür yarısını sana veriyor. “Birleştir” diyor. “Bir şey bağla.”', 'k9_ece_arda'],
      [N, 'Ece simidin son lokmasını yiyor. Susamlar avucunda kalıyor; martılara atıyor.']],
      next: 'j3d' },

    j3d: { set: 'sokak', on: ['ece'], lines: [
      [N, 'Ece’nin babası sahil yolunun karşısından el sallıyor. Ellerinde iki koli, ikisi de bantlı.'],
      ['ece', 'Mert’in kalesinden iki koli. Babam kaleyi bozdu bu sabah. Mert’e telefonda sordu önce. Mert “Olur” demiş.'],
      ['ece', 'Mert’e terliğini sen ver, olur mu? Kalenin kapısını. Biz gidersek sen ver.'],
      [N, 'Ece’nin babası koliyi yere bırakıp sana başıyla selam veriyor. Bir haftada ilk kez gülüyor.'],
      [N, 'Gazinonun yolu sahilin sonunda. Arka avlunun kapısı yeşil.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Veririm.', y: 1, cevap: 'Söz mü?' }, { t: '(kolileri taşı)', y: 0 }] }],
      next: 'f9baba' },

    // Eklenen sahne (yan karakter): Ece'nin babası bir şey soruyor.
    f9baba: { set: 'sokak', on: [], soru: 'Ece’nin babasına ne diyeceksin?', lines: [
      [N, 'Ece kolilerden birini taşımaya gidince babası yanına geliyor. Elleri yine ceplerinde.'],
      [N, 'Sesini alçaltıp soruyor: Ece gerçekten İzmir’e gitmek istiyor mu? Ona hiç sormamış. Bir haftadır kimse kimseye bir şey sormamış.'],
      [N, 'Birkaç gün önce “Bu evde bir şey var, ben deliriyorum” diyen adam bu değil. Sakin; yalnızca yorgun.'],
      [N, 'Ece birkaç adım ötede, koliyi göğsüne bastırmış, size bakmıyor.']],
      ipucu: 'Bir babaya kızının ağzından cevap verebilirsin. Ya da soruyu sahibine geri yollarsın.',
      choices: [
        { t: '“Ona kendiniz sorun. Şimdi. Cevabı onun.”', to: 'j4', guven: { ece: +1 } },
        { t: '“İstemiyor. Ama sizin için gidecek.”', to: 'j4', set: 'f9_baba' }] },

    j4: { set: 'mahzen', mood: 'gece', lines: [
      [N, 'Akşamüstü. Gazinonun arka avlusunda sarmaşıklı yeşil bir kapı. Yeleğinin en üst düğmesini ilikliyorsun.'],
      [N, 'Kapının ardında taş bir merdiven, tonozlu bir mahzen. Raflarda binlerce şişe. Tavanın altına kadar.'],
      [N, 'Raflarda yıllar yazılı. Deprem yılının rafında bir şişe: “Anne.” Savaş yılında: “Dön.” Bir şişede: “Hatçe · P.”'],
      [N, 'Gösteri gecesinin rafı kalabalık: “Ben.” “Herkes.” “Yalnızca.”']],
      next: 'f9mektup' },

    // Eklenen sahne (gizem): gönderilmemiş mektuplar.
    f9mektup: { set: 'mahzen', mood: 'gece', on: [], soru: 'Mektuplara bakacak mısın?', lines: [
      [N, 'Merdivenin dibinde, bir sandalyenin üstünde ip ile bağlanmış bir deste zarf. Hepsinde aynı ad: Nermin.'],
      [N, 'En üstteki zarfın ağzı açık. İçinden bir kâğıdın ucu görünüyor, eğik ve sivri bir el yazısıyla.'],
      [N, 'Pul yok, adres yok. En alttakinin kâğıdı sararmış; en üsttekinin mürekkebi daha dün yazılmış gibi parlıyor.'],
      [N, 'Yukarıdan, gazinonun sahnesinden bir piyano sesi iniyor. Biri prova yapıyor.']],
      ipucu: 'Elli yıl yazılmış ama hiç gönderilmemiş bir mektup kime aittir?',
      choices: [
        { t: 'En üstteki mektubu oku.', to: 'f9mektup2', set: 'f9_mektup' },
        { t: 'Zarflara dokunma. Rafları tara.', to: 'j4ara', guven: { anne: +1 } }] },

    f9mektup2: { set: 'mahzen', mood: 'gece', on: [], lines: [
      [N, '“Nermin. Bu yıl da bahçenin önünden geçtim. Çizgi hâlâ orada. Çizgi benim. Bir gün söyleyeceğim. İmzam yok, biliyorsun neden.”'],
      [N, 'Altında bir tarih var: dün. Destedeki zarfları sayıyorsun. Elli tane. Her yıla bir mektup.'],
      [N, 'Kâğıdı zarfına geri koyuyorsun. İpin düğümü eskisi kadar sıkı değil artık.']],
      next: 'j4ara' },

    // Mini oyun (ara): gümüşün mahzeni.
    j4ara: { set: 'mahzen', mood: 'gece', lines: [
      [N, 'Taş basamağın üstünde cam bir fanus duruyor. Duvarlara bak; tanıdığın harfleri bul.']],
      ipucu: 'Gümüş her şeyi saklar. Ama en değerlisini en görünür yere koyar.',
      oyun: { tur: 'ara', soru: 'Mahzende kimin kelimesi var?', gerek: 3, hak: 5,
        noktalar: [
          { yer: 'sol_raf', ad: 'Korkuluğun dibi', t: 'Korkuluğun dibinde bir şişe. Etikette senin adın: K. Kaan’ın verdiği kelime. Şişenin camı sıcak.' },
          { yer: 'sag_raf', ad: 'Taş duvarın oyuğu', t: 'Duvarın oyuğunda yan yana üç şişe: “kuzum · S.”, “özür · S.”, “elveda · N.”' },
          { yer: 'kemer_yani', ad: 'Kemerin yanı', t: '“ben · D.” Defne’nin. Etiketin harfleri titrek.' },
          { yer: 'sandik', ad: 'Taş basamaklar', t: 'Basamaktaki fanusun altında yırtık bir sayfa. Kenarında gümüş mürekkep.' },
          { yer: 'mum', ad: 'Işık giren kemer', bos: true, t: 'Kemerin altındaki mum yeni yakılmış. Biri burada.' },
          { yer: 'zemin', ad: 'Taş zemin', bos: true, t: 'Taşta topuk izleri. İnce, sivri.' }],
        sonucMetni: { tamam: 'Adın, özür, kuzum, elveda, ben. Hepsi burada. Bir de fanusun altında bir sayfa.', eksik: 'Merdivenden ayak sesleri. Biri iniyor.' } },
      choices: [
        { t: 'Mahzeni taradın.', to: 'j4b', sonuc: 'tamam', adim: 't9_veda.mahzen', set: 'mahzen_tam' },
        { t: 'Fanusa koştun.', to: 'j4b', guven: { anne: -1 } }] },

    j4b: { set: 'mahzen', mood: 'gece', on: ['lal'], lines: [
      [N, 'Fanusun altındaki sayfa: “Gümüş · Leman · 1974 · ‘Saniye ile Nermin hiç barışmasın.’ Bedel: Leman.”'],
      [N, 'Merdivende Lâl Hanım. Gece mavisi elbise, saçında orkide. Elinde gümüş cezve.'],
      ['lal', 'Okudun. İyi. Ben okuyamıyorum. Kendi kaydımı.'],
      ['lal', 'Kulisteki çay ocağında gümüşe kahve koydum. “İkisi barışmasın. Hiç.” dedim. Ertesi sabah sapın kalbini gümüşün ucuyla çizdim.'],
      [N, 'Sesi hiç titremiyor. Bunu elli yıldır kendi kendine anlatıyormuş gibi.'],
      ['lal', 'Defterin sayfasını yırttım. Saniye’nin bedel satırını ben yazdım. O gece bedeli boştu.'],
      ['lal', 'Programdaki çizik benim değil. O Saniye’nin. Bir kere de Nermin olmasın diye çizdi.'],
      [N, 'Lâl Hanım fanusa bakıyor. Kendi adının yazılı olduğu satıra. Gözleri kayıyor.']],
      tepki: [{ satir: 6, secenekler: [{ t: 'Anneannem mi?', y: 0, cevap: 'Sor ona.' }, { t: '(fanusa bak)', y: 0 }, { t: 'Yalan.', y: -1, cevap: 'Ben yalan söylemem.' }] }],
      next: 'j4c' },

    j4c: { set: 'mahzen', mood: 'gece', on: ['lal'], soru: 'Leman’a söz verecek misin?', lines: [
      ['lal', 'Gümüş kendi bekçisinden aldığını yok eder. Benim adım şişede değil. Hiçbir yerde değil.'],
      ['lal', 'Adımı ne söyleyebilirim ne yazabilirim. Yazılan gider. Adımı bilen biri bakır kahvesiyle söylemeli: “Leman adını geri alsın.”'],
      ['lal', 'Sen dün gece adımı söyledin. Elli yılda ilk kez.', 'k8_lal_leman'],
      ['lal', 'Sen bana hayır dedin. Doğru yaptın. Yine de soruyorum.', 'k8_lal_hayir'],
      ['lal', 'Mektubumu da okudun. Elli yıldır yazıyorum. Hiçbirini yollamadım.', 'f9_mektup'],
      [N, 'Bu kadın elli yıl önce iki arkadaşı birbirinden ayırdı. Bir hafta önce senin hayırını rafına koydu. Şimdi adını istiyor.']],
      ipucu: 'Bakırın tek bir dileği kaldı bu gece. Kimin için harcayacaksın?',
      choices: [
        { t: '“Söz. Bu gece Ocak’ta adını söyleyeceğim.”', to: 'j4d', set: 'k9_lale_soz', guven: { defne: +1 },
          buyuk: 'Leman’a söz verdin: Ocak’ta adını geri vereceksin.' },
        { t: '“Elli yıl. Adın da elli yıl beklesin.”', to: 'j4d', set: 'k9_lale_ret', guven: { anne: +1 },
          buyuk: 'Leman’ın isteğini geri çevirdin.' }] },

    j4d: { set: 'mahzen', mood: 'gece', on: ['lal'], soru: 'Mahzenden ne alacaksın?', lines: [
      [N, 'Lâl Hanım başını eğiyor. Gümüş cezveyi masaya bırakıyor. “Bu gece” diyor. Sesi bir çocuğun sesi gibi.', 'k9_lale_soz'],
      [N, 'Lâl Hanım bir şey demiyor. Gümüş cezveyi göğsüne bastırıyor. “Yine de Ocak’a geleceğim” diyor.', 'k9_lale_ret'],
      [N, 'Raflardaki şişelerin arasında boş bir yuva gösteriyor. Etiketinde tek harf: L. Elli yıldır boş.'],
      ['lal', 'Bir şey alabilirsin. Tek bir şey. Gümüş cömert değildir ama bu gece öyle.'],
      [N, 'Raflarda “kuzum · S.” şişesi. Masada yırtık sayfa. İkisi de sana bakıyor.']],
      ipucu: 'Bir şişe bir kelimeyi geri getirir. Bir sayfa bir gerçeği.',
      choices: [
        { t: '“Kuzum” şişesini al.', to: 'j5', set: 'kuzum_sisesi', guven: { anne: +1 } },
        { t: 'Yırtık sayfayı al.', to: 'j5', set: 'yirtik_kayit', delil: 'leman_kaydi', guven: { defne: +1 } },
        { t: 'Hiçbir şey alma.', to: 'j5', guven: { kaan: +1 } }] },

    j5: { set: 'sokak', mood: 'gece', on: ['kaan'], sure: 10, soru: 'Kaan’la ne yapacaksın?', adim: 't9_veda.kaan', lines: [
      [N, 'Yokuşun dibinde Kaan bekliyor. Elinde bir fener, yakası düzgün. Bu sefer aynaya bakmış.'],
      [N, 'İskeledeki öpücük aranızda. Kaan elini uzatıyor; parmakları seninkilere değiyor.', 'k7_kaan_opucuk'],
      [N, 'Cumartesiden sonra demiştin. Cumartesi bu gece.', 'k7_kaan_bekle'],
      [N, 'Hayır demiştin. Kaan yine de burada. Feneri senin tarafına tutuyor.', 'k7_kaan_hayir'],
      ['kaan', 'Kelimesi kelimesine ne demek, biliyorum artık. Bir kelimenin içindeki her şeyi kabul etmek.'],
      ['kaan', 'Senin adını verdim. İçindeki her şeyle. Bu gece geri gelmezse de kabul.']],
      ipucu: 'Ocak’tan önce bir şey söylemek için son fırsat.',
      choices: [
        { t: 'Elini tut. Yokuşu birlikte çık.', to: 'j5b', guven: { kaan: +1 }, set: 'kaanla_yokus' },
        { t: 'Cebine katlı bir not koy: “Ocak’tan sonra oku.”', to: 'j5b', guven: { kaan: +1 } },
        { t: 'Bir şey deme. Fenerin ışığında yürü.', to: 'j5b', varsayilan: true, guven: { anne: +1 } }] },

    j5b: { set: 'sokak', mood: 'gece', on: ['defne'], soru: 'Defne’ye ne diyeceksin?', lines: [
      [N, 'Yokuşun yarısında Kaan duruyor. “Burada beklerim” diyor. “Yarı yol.” Elini bırakıyor.', 'kaanla_yokus'],
      [N, 'Fırının önünde Defne duruyor. Mineli fincan iki elinde, kronometre boynunda bir iple.'],
      ['defne', 'Üç dakika konuşacağım. İki dakika kırk bir saniye yazdım. Kalan on dokuz saniye korkmak için.'],
      ['defne', 'Babaannem bu sabah bana baktı. Ocak’ta başka bir şey isteyecek miyim, bilmiyorum.'],
      [N, 'Defne’nin parmakları fincanın kulbunda. Kulbun dibindeki aşınmış yaldıza başparmağını bastırıyor.']],
      ipucu: 'Defne bu gece Ocak’ın önünde. Ona cesaret verebilir ya da onu uyarabilirsin.',
      choices: [
        { t: '“On dokuz saniyeyi bana ver. Ben korkarım, sen konuş.”', to: 'j6', guven: { defne: +1 } },
        { t: '“Kısa konuş. Ocak uzun cümle sevmez.”', to: 'j6', guven: { defne: -1, anne: +1 } }] },

    j6: { set: 'oda', mood: 'gece', on: ['anne'], soru: 'Yeleği kim giyecek?', lines: [
      [N, 'Evde anneannen yeleği masaya sermiş. Bütün düğmeler dikili. En üstteki kemik.'],
      [N, 'Kuzum şişesi cebinde. Anneannen şişeye bakıyor ama dokunmuyor. “Bu gece değil” diyor.', 'kuzum_sisesi'],
      [N, 'Yırtık sayfa cebinde. Anneannen sayfanın kenarındaki gümüş mürekkebe bakıyor. Yüzü bembeyaz.', 'yirtik_kayit'],
      ['anne', 'Programdaki çiziği ben attım. Nermin’in adının üstüne. Bir kere de o olmasın diye. Kıskandım.'],
      ['anne', 'Leman bunu biliyor. Elli yıldır biliyor.'],
      [N, 'Anneannen gözlüğünü hırkasının ucuyla siliyor. Sonra yeleği sana uzatıyor.'],
      [N, 'Radyo kendi kendine açılıyor gibi geliyor; değil. Anneannen açmış. Nakarat başlıyor ve yokuşun sonundan öbür radyo cevap veriyor.']],
      ipucu: 'Yelek Ocak’a giderken giyilir. Kim gidecekse o giyer.',
      choices: [
        { t: 'Yeleği giy. Bütün düğmeleri ilikle.', to: 'f9isik', guven: { anne: +1 } },
        { t: 'Yeleği anneanneme giydir. “Bu gece ikimiz gideceğiz.”', to: 'f9isik', guven: { anne: +2 }, set: 'yelek_anneye' }] },

    // Eklenen sahne (komplikasyon): mahallede elektrik kesiliyor.
    f9isik: { set: 'oda', mood: 'gece', on: ['anne'], soru: 'Karanlıkta ne yapacaksın?', lines: [
      [N, 'Nakaratın tam yüksek yerinde ışıklar sönüyor. Radyo susuyor; yokuşun bütün lambaları birden kararıyor.'],
      [N, 'Karanlıkta anneannenin nefesini duyuyorsun. Masaya tutunuyor.'],
      ['anne', 'Annemin gaz lambası dolapta. Elli yıldır yakmadım. Fitili kurumuştur.'],
      [N, 'Kibrit kutusu ocağın yanında; el yordamıyla buluyorsun. İçinde yalnızca üç çöp kalmış, biri de ıslak.'],
      [N, 'Pencereden yokuşun dibi görünüyor. Uzakta, sahil yolunda yedi küçük ışık kıpırdıyor.']],
      ipucu: 'Bu gece yokuşa yedi fener geliyor. Sekizinci bir ışık kimin olur?',
      choices: [
        { t: 'Dolaptan gaz lambasını çıkar, yak.', to: 'f9isik2', set: 'f9_lamba' },
        { t: 'Anneannenin elini tut. Karanlıkta bekleyin.', to: 'f9isik2', guven: { anne: +1 } }] },

    f9isik2: { set: 'oda', mood: 'gece', on: ['anne'], lines: [
      [N, 'Fitil üçüncü kibritte tutuşuyor. Camın içinde sarı, titrek bir ışık. Anneannen lambayı tutan eline bakıyor; annesinin eli gibi.', 'f9_lamba'],
      ['anne', 'Annem bu lambayla Ocak’a inerdi. Ben hep pencereden bakardım.', 'f9_lamba'],
      [N, 'Anneannenin eli soğuk. Bir süre karanlıkta oturuyorsunuz. Sonra yokuşun lambaları teker teker, aşağıdan yukarı yanıyor.', '!f9_lamba'],
      [N, 'Kapıyı açıyorsunuz. Yokuşun dibinde fenerler tırmanmaya başlamış.'],
      [N, 'Karşı komşu balkondan pirinç atıyor. Biri ona düğün olmadığını söylemeye çalışıyor; dinlemiyor.', 'f9_dugun'],
      [N, 'Kaldırımda nişanlı amca, cebinde taze çiçeğiyle. Elinde bir kaşık ve bir çay bardağı; hazır bekliyor.', 'f9_amca'],
      [N, 'Telefonunda Arda’dan bir fotoğraf: amca hastane yatağında, götürdüğün gazeteyi okuyor.', 'f9_gazete']],
      next: 'j7' },

    j7: { set: 'sokak', mood: 'sihir', on: ['nermin', 'lal', 'arda'], son: true, lines: [
      [N, 'Annen kaldırımda, ceketiyle. Komşuların arasında, ama onlardan biraz önde.', 'annen_gelsin'],
      [N, 'Gece yarısına doğru yokuşun dibinde yedi fener beliriyor. Fenerler birer birer yokuşa tırmanıyor.'],
      [N, 'Lâl Hanım gece mavisi elbisesiyle, saçında orkide. Arda ve annesi, pirinç cezve ve termos. Nurhan Hoca, döküm cezve cebinde.'],
      [N, 'Yüzleri gölgede iki kişi: biri camdan bir cezve taşıyor, öteki kırık bir toprak cezveyi bir mendile sarmış.'],
      [N, 'Yedi masa yeşil kapının önünde yarım daire. Yedinci masada Defne’nin mineli fincanı.'],
      [N, 'Anneannen yeleğiyle senin yanında. Son düğmeyi kendi eliyle ilikliyor.', 'yelek_anneye'],
      [N, 'Senin elindeki gaz lambası yokuşun sekizinci ışığı. Nermin Hanım lambayı görünce tanıyor; başını eğiyor.', 'f9_lamba'],
      [N, 'Nurhan Hoca döküm cezvesini cebinden çıkarmıyor. Bu gece yokuşta kimse unutmayacak.', 'f9_hatirla'],
      [N, 'Nurhan Hoca pencerelere tek tek döküm kahvesi uzatıyor. Sabah kimse bu geceyi hatırlamayacak.', 'f9_unut'],
      [N, 'Yeşil kapının önünde iki hasır sandalye yan yana. Biri çizginin içinde, biri dışında.', 'f9_iki'],
      ['nermin', 'Fincan ailesi adına. Elli yıl sonra. Ocak açılsın.'],
      [N, 'Yokuştaki pencereler birer birer açılıyor. Bütün mahalle kaşıkla bardağa vuruyor. Tık. Ece babasıyla kaldırımda; telefonda Mert, hoparlörde.'],
      [N, 'Ece’nin babası kızının elini tutuyor. Öğleden sonra ona söylediğin cümle hâlâ yüzünde: Ece istemiyor ama onun için gidecek.', 'f9_baba']],
      gelecek: 'Sezon finali: Telve Kurumadan. Bu gece kim konuşacak, kim susacak? Ve son fincanı kim çevirecek?' }
  }
};
