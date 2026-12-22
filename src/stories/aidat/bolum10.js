import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 10 (final): "Kim Ödemedi?"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Kanon: docs/AIDAT_KANON.md
// Mekânlar: apartman (lobi, son toplantı); sonlar: apartman, kafe, resmi_daire, iskele.
// KARAKTERLER: nalan, ferruh, gulseren, remzi, burak, ezgi, kaya, lal.
// Okunan önceki bayraklar: bütün deliller (delil_*), oy_sen, plan_toplanti / plan_karakol, selim_tut, kul_kayit, merdiven_kayit.
// Bu bölümün bayrakları: suc_ferruh / suc_remzi / suc_burak / suc_selim (suçlama), son_* (son karar).

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 10 · Kim Ödemedi?', on: ['nalan', 'ferruh'], lines: [
      [N, 'Saat altı. Lale Apartmanı’nın lobisi. Plastik sandalyeler iki sıra. Masanın arkasında Komiser Nalan. Önünde Necdet Bey’in zili. Komiser zile bir kere basıyor. Ding. Lobi susuyor.'],
      [N, 'Bütün apartman burada. Gülseren Hanım ön sırada, kucağında bir kedi, Necdet adlı sarı kedi. Bu sefer içeri almış. “O da kat maliki sayılır” diyor. Remzi Efendi kapının yanında, kasketi başında. Burak ve Ezgi el ele. Kaya kravatlı. Lal siyahlar içinde, ikinci sırada.'],
      [N, 'Ve ön sıranın en ucunda Ferruh Bey. Avukatı yanında. Bastonsuz. Takım elbiseli, papyonlu, ama papyon biraz yamuk. Kimse düzeltmemiş. Bir hafta önce bu lobide “usule aykırı” diye bağıran adam.'],
      ['nalan', 'Bu bir mahkeme değil. Bir kat malikleri kurulu. Ama savcılığın bilgisi dahilinde. Yönetici Ferruh Bey bir açıklama yapmak istedi. Buyurun.', '!oy_sen'],
      ['nalan', 'Bu bir mahkeme değil. Bir kat malikleri kurulu. Ama savcılığın bilgisi dahilinde. Ferruh Bey bir açıklama yapmak istedi. Yönetici olarak yedi numaranın izniyle. Buyurun.', 'oy_sen'],
      [N, 'Ferruh Bey ayağa kalkıyor. Avukatının koluna tutunarak. Lobiye dönüyor. Bir hâkim, son kez bir salona dönüyor.'],
      ['ferruh', 'Komşularım. Kırk yıl bu apartmanda yaşadım. Necdet’le birlikte kurduk. Altı yıl denetim kurulu başkanlığı yaptım. Faturaları imzaladım. Kontrol etmeden. Damadıma güvendim. Bu bir hata. Ben bu hatanın bedelini ödeyeceğim. Yöneticilikten istifa ediyorum.'],
      ['ferruh', 'Ama Necdet’in ölümü bir kazadır. O gece merdivendeydim, evet. Uyuyamadım. Bahçe kapısını kontrol ettim. Bir gazeteyle. Necdet’i görmedim. Sığınağa inmedim. Kazan dairesinde söylediklerim bir yaşlı adamın şokuydu, damadını yakalanırken gören bir babanın panikliğiydi.'],
      ['ferruh', 'O gece sığınakta biri vardı. Bunu herkes biliyor. Burak Bey oradaydı, kendisi söyledi. Remzi Efendi aidat parasını yatağının altında saklıyordu. Damadım klasörü yaktı. Herkesin bir sırrı var bu apartmanda. Benimki bir imza. Bir cinayet değil.'],
      [N, 'Ferruh Bey oturuyor. Lobide bir uğultu. Biri Burak’a bakıyor. Biri Remzi Efendi’ye. Bir hâkim, son duruşmasında şüpheyi bir apartmana yaydı. Herkese biraz.'],
      ['nalan', 'Teşekkürler Ferruh Bey. Yedi numara. Bu bir haftada bu apartmanda en çok şey duyan sizsiniz. Söz sizde.']],
      next: 'j1' },

    j1: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh', 'lal'], lines: [
      [N, 'Ayağa kalkıyorsun. Bütün lobi sana dönüyor. Bir hafta önce arka sıraya oturmuştun. Ya da kurabiye getirmiştin. Ya da kulaklığını boynuna asmıştın. Şimdi lobinin ortasındasın.'],
      [N, 'Elinde bir defter. Yeşil değil, senin defterin. Necdet Bey gibi, satır satır. Ve telefonun, bilgisayarın, bir bellek, ne varsa.'],
      [N, 'Lobideki herkes. Bir kapıcı, yatağının altında bir zarfla. Bir elektrik hırsızı, sığınakta bir makineyle. Bir damat, kazanda bir klasörle. Bir hâkim, merdivende bir bastonla.'],
      [N, 'Kırmızı daire. Necdet Bey bir ismin etrafına kırmızı daire çizerdi. Şimdi sen çizeceksin. Bir isim. Yanlış isim, yanlış kapı. Doğru isim, ama eksik zincir, açık kapı.'],
      [N, 'Ferruh Bey sana bakıyor. Gülümsemiyor. Bekliyor. Avukatı bir kalem tutuyor, not almaya hazır.'],
      [N, 'Lal sana bakıyor. Zili sıkıyor. Gülseren Hanım kediyi sıkıyor. Remzi Efendi kasketini sıkıyor. Herkes bir şey sıkıyor.']],
      ipucu: 'Bir isim söyleyeceksin. Delillerin o ismi taşıyabiliyorsa kapı kapanır; taşıyamıyorsa, ya da yanlış isimse, bir başkası o kapıdan içeri girer.',
      choices: [
        { t: '“Necdet Bey’i Ferruh Bey öldürdü. Sığınakta. Klasörle. Sonra ampulü gevşetti.”', to: 'j2', set: 'suc_ferruh' },
        { t: '“O gece sığınakta Burak vardı. Kendisi söyledi. Gerisini Ferruh Bey doğru anlattı.”', to: 'j_yanlis', set: 'suc_burak' },
        { t: '“Remzi Efendi. Para onda. Anahtar panosu onda. Kazan dairesi onda.”', to: 'j_yanlis', set: 'suc_remzi' },
        { t: '“Selim Aksoy. Klasörü o yaktı, kapıyı o zorladı. O gece de oradaydı.”', to: 'j_yanlis', set: 'suc_selim' }] },

    j_yanlis: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh', 'remzi', 'burak'], lines: [
      [N, 'İsmi söylüyorsun. Lobi bir an donuyor. Sonra herkes o kişiye dönüyor.'],
      [N, 'Burak beyaza dönüyor. Ezgi elini bırakmıyor ama bakışı sana kilitlenmiş. “Sen?” diyor. “Sen mi? Sığınakta onu tanık gibi dinleyen sen?”', 'suc_burak'],
      [N, 'Remzi Efendi’nin elinden çay tepsisi düşüyor. Bardaklar mermerde kırılıyor. Bir hafta önce makbuz yazan eller titriyor. “Yedi numara” diyor sadece. “Yedi numara.”', 'suc_remzi'],
      [N, 'Selim burada değil. Karakolda. Ama lobideki herkes Ferruh Bey’e dönüyor, damadın kayınpederine. Ferruh Bey başını eğiyor. Üzgün bir baba gibi. Avukatı not alıyor: “Damat, o gece apartmanda değildi. Kamera kaydı var. Tanık hata yapıyor.”', 'suc_selim'],
      [N, 'Ferruh Bey hiçbir şey söylemiyor. Söylemesine gerek yok. Avukatı ayağa kalkıyor, kibarca, yorgun bir sesle, bir haftalık bir kiracının bir haftalık bir hikâyesinin nasıl bir hikâye olduğunu anlatıyor.'],
      [N, 'Komiser Nalan sana bakıyor. Uzun uzun. Gözlerinde bir şey sönüyor. Bir haftadır yanıp duran bir şey. Sakızını patlatmıyor bile.']],
      ipucu: 'Söylediğin isim artık havada. Geri alamazsın.',
      choices: [
        { t: 'Otur.', to: 'e_yanlis', set: 'son_yanlis' }] },

    j2: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Ferruh Bey’in adını söylüyorsun. Lobi donuyor. Ferruh Bey kıpırdamıyor. Avukatı yarım bir gülümsemeyle ayağa kalkıyor.'],
      ['ferruh', 'Bir isim. Güzel. Şimdi deliller, yedi numara. Bir hikâye değil. Deliller. Sırayla. Usulüne uygun.'],
      [N, 'Defterini açıyorsun. Satır satır. Bir zincir, halka halka. Ama her halka yerinde mi?']],
      route: [['!delil_baston_ses', 'j_zayif'], ['', 'j2b']] },

    j2b: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Önce ses. Hoparlörü bağlıyorsun. Salı gecesi, on biri elli iki, kapı zili kaydı. Yavaşlatılmış. Tık. Ve on bir milisaniye sonra, ikinci tık. Sonra pazar gecesi, savcılık keşfi. Ferruh Bey’in bastonu. Tık. Ve on bir milisaniye sonra, ikinci tık. Aynı ses. Aynı gevşek pirinç uç.'],
      [N, 'Avukat itiraz edecek. Komiser elini kaldırıyor. “Laboratuvar raporu” diyor. “Ucun içinde sığınağın beton tozu ve bir mavi iplik. Necdet Bey’in ceketinden.” Avukat oturuyor.'],
      [N, 'Ferruh Bey merdivendeydi, bunu kendisi kabul etti. Ama sığınakta mıydı? Bir gazete mi taşıyordu, bir klasör mü?']],
      route: [['delil_klasor', 'j2c'], ['delil_yanik_fatura', 'j2c'], ['', 'j_zayif']] },

    j2c: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Sonra klasör. Sığınağın dolabında, alt rafta, bir klasör genişliğinde boşluk. Tozda dikdörtgen bir iz. Necdet Bey’in mesajı: “Klasörü alacağım.” Kapı zili kaydında Ferruh Bey’in koltuğunun altında kalın, dikdörtgen bir şey.', 'delil_klasor'],
      [N, 'Sonra kazanın küllüğü. Yarım yanmış bir fatura. Yükselen Asansör, Mart 2022. Altında Ferruh Bey’in el yazısı: “Denetlendi. F.” Bir pazar gazetesi yanmaz bir kazanda. Bir klasör yanar.', 'delil_yanik_fatura'],
      [N, 'Ve otopsi: düz, dikdörtgen, kalın, sert bir şeyle vurulmuş. Bir klasörün sırtı. Komiser başını sallıyor. Avukat bir şey yazıyor, siliyor.'],
      [N, 'Ferruh Bey’in yüzünde bir şey kıpırdıyor. Ama hâlâ son bir kale var. Sığınağın kapısı. Kilidi kırılmamış. Kim açtı?']],
      route: [['delil_anahtar', 'j_guclu'], ['delil_kamera', 'j_guclu'], ['', 'j_zayif']] },

    j_guclu: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh', 'lal', 'gulseren'], lines: [
      [N, 'Zimmet defteri. Sığınağın ikinci anahtarı. “Denetim Kurulu Başkanı Ferruh. 2019.” İmzalı. Kilit kırılmamış. Necdet Bey kendi anahtarıyla girdi. İkinci kişi ikinci anahtarla.', 'delil_anahtar'],
      [N, 'Kapı zili kaydı. On biri elli iki. Karanlık merdivenden yukarı çıkan biri, koltuğunun altında bir klasör, elinde bir baston. Necdet Bey’in mesajından on dört dakika sonra. Merdiven ışığını yakmadan.', 'delil_kamera'],
      [N, 'Ve bir cümle. Gülseren Hanım ayağa kalkıyor, kauçuk uçlu bastonu sessiz, sesi titrek ama net.', 'gulseren>=3'],
      ['gulseren', 'Ben bahçedeydim. Sığınağın penceresinden duydum. Necdet’in sesi. Bir de öbür ses. “Sen beni bilirsin Necdet.” Ferruh. Kırk yıldır o cümleyi Necdet’e söylerdi. Bu lobide, merdivende, bahçede. Herkes bilir.', 'gulseren>=3'],
      [N, 'Ve kırık bir ağızlık. Sığınakta, dolabın altında. Çarşamba sabahı dokuzda yeni bir pipo. “Eskisi kırıldı.”', 'delil_pipo'],
      [N, 'Zincir tamam. Halka halka. Ses, klasör, kapı, saat. Lobi sessiz. Necdet adlı sarı kedi Gülseren Hanım’ın kucağından iniyor. Ferruh Bey’in önüne yürüyor. Oturuyor. Ona bakıyor. Tıslıyor.'],
      [N, 'Ferruh Bey kediye bakıyor. Uzun uzun. Sonra gözlerini kapatıyor. Avukatı koluna dokunuyor, kulağına bir şey fısıldıyor. Ferruh Bey başını iki yana sallıyor.'],
      ['ferruh', 'Yeter. Yeter. Kırk yıl bu adama “sen beni bilirsin” dedim. O da bildi. Beni bildi. Yazacaktı. Ben de... ben de klasörü istedim.'],
      [N, 'Ferruh Bey ayağa kalkıyor. Bastonsuz. Lobinin ortasına yürüyor. Herkese bakıyor. Sonra sana.'],
      ['ferruh', 'İyi bir kulaksınız. Necdet sizi şahit istemişti. Şahit oldunuz.'],
      [N, 'Komiser Nalan masanın arkasından kalkıyor. Ferruh Bey’in yanına geliyor. Lal zili sıkıyor, ağlıyor. Kaya’nın eli omzunda. Gülseren Hanım kediyi geri alıyor. Remzi Efendi kasketini çıkarıyor, göğsüne bastırıyor.'],
      [N, 'Bir hafta önce bu lobide bir zil çaldı ve bir adam “yarın sabah her şeyi açıklayacağım” dedi. Şimdi her şey açıklandı. Ve sen, bu son anda, nerede duracağına karar veriyorsun.']],
      ipucu: 'Davayı çözdün. Ama bu apartmanda bir hikâye bitti, senin hikâyen başlıyor. Kime döneceğin, son sahneni belirler.',
      choices: [
        { t: 'Komiser’in yanında dur. Ferruh Bey’i kapıya kadar götür. Hüküm okunsun.', to: 'e_hukum', set: 'son_hukum' },
        { t: 'Lal’in yanına git. Zili onun elinden al, birlikte bas: “Toplantı kapanmıştır.”', to: 'e_lal', set: 'son_lal', if: 'lal>=4' },
        { t: 'Kaya’ya dön. Kravatını çöz. “Bitti” de.', to: 'e_kaya', set: 'son_kaya', if: 'kaya>=4' },
        { t: 'Komiser Nalan’a dön: “Bir dahaki dosyada da kulak lazım mı?”', to: 'e_bilirkisi', set: 'son_bilirkisi', if: 'nalan>=4' },
        { t: 'Zile bas. “Gündemin diğer maddesine geçiyoruz: asansör.”', to: 'e_yonetici', set: 'son_yonetici', if: 'oy_sen' }] },

    j_zayif: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Defterinde bir satır boş. Bir halka eksik. Avukat bunu senden önce görüyor.'],
      [N, 'Avukat ayağa kalkıyor. Kibar, yorgun, usulüne uygun. Bir ses benzerliği bir eylem değil, diyor. Bir anahtar kimin elinde olursa olsun, bir kapı açar, bir kafayı değil. Bir merdivende yürümek suç değil. Bir faturayı imzalamak dolandırıcılık olabilir, cinayet değil.'],
      [N, 'Ferruh Bey bir şey söylemiyor. Başını eğiyor, üzgün bir yaşlı adam gibi. Bir hâkim son duruşmasını kazanıyor. Sessizce.'],
      [N, 'Komiser Nalan sana bakıyor. Gözlerinde kızgınlık yok. Bir yorgunluk. “Elimizde bu kadar” der gibi. “Dolandırıcılık. Gerisi... gerisi bir apartmanın sırrı olarak kalır.”'],
      [N, 'Lal ağlıyor. Zil kucağında. Gülseren Hanım kediyi sıkıyor. Remzi Efendi kapının yanında, kasketiyle.']],
      ipucu: 'Zincir eksik kaldı. Bundan sonrası bir apartmanın hafızası.',
      choices: [
        { t: 'Otur. Defterini kapat.', to: 'e_kacti', set: 'son_kacti' },
        { t: 'Zile bas. “Gündemin diğer maddesine geçiyoruz: asansör.” Hayat devam ediyor.', to: 'e_yonetici', set: 'son_yonetici', if: 'oy_sen' }] },

    ...sonlar
  }
};
