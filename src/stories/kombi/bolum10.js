import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 10: "Sıcak Su" (sezon finali)
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/KOMBI_KANON.md
// Mekânlar: ev (dairen; Ceren'in dükkânının içi için ev plakası), apartman, sokak (Tophane, kuyruk).
// KARAKTERLER: arda, bulent, ceren, yigit, kaan, selin (telefonda).
// Okunan önceki bayraklar: bütün k<n>_ büyük kararları, heyet_kapida, kaan_affet / kaan_yuz, nadir_kombi, g6_eldiven, nota_sen,
//   k1_tweet_at, g9_kazan, ölçerler ceren, arda, selin, yigit, hesap.
// Büyük kararlar: k10_sabah_dukkan / k10_sabah_arda (j0), k10_son_* (j2; yalnızca açılmış sonlar arasından).
// Hangi sonların açıldığı: sonlar.js'in başındaki tablo. Her sondan önce bir ep_ düğümü büyük kararları adıyla anar.

const SON_SATIRLAR = [
      [N, 'Telefonun cebinde titriyor. Arda: “Bilet aldım. Bir ay sonra, salı. Gelmeden önce bir kahve borcun var.”', 'k9_viyana_git'],
      [N, 'Telefonun cebinde titriyor. Arda: “Viyana’ya cevap yazdım. Hayır dedim. Akşam merdivende misin?”', 'k9_viyana_kal'],
      [N, 'Telefonun cebinde titriyor. Selin: “Bir ajans kuruyorum. Adımız yan yana. Gel konuşalım.”', 'selin>=4'],
      [N, 'Yiğit telefonunu kaldırmış, kamerası açık. “Bir fikrim var” diyor. “Ustam tamir etsin, siz anlatın, ben çekeyim.”', 'k8_maske_cikar'],
      [N, 'Kapının dışında kuyruk büyüyor. Ceren’in eli çay bardağının üstünde duruyor. Bu kış sana çok şey söyledi; şimdi sıra sende.']];
const SON_SECENEK = [
        { t: 'Ceren’in elini tut, çay bardağının üstünden. “Dinliyorum. Babanın dediği gibi.”', to: 'ep_ceren', if: 'ceren>=4', set: 'k10_son_ceren',
          buyuk: 'Ceren’in elini tuttun.' },
        { t: '“Ceren, bir fikrim var. Sen tamir et, ben anlatayım. Yiğit çeksin.”', to: 'ep_kanal', if: 'k8_maske_cikar', set: 'k10_son_kanal',
          buyuk: 'Yüzünle, Ceren’le bir kanal açtın.' },
        { t: 'Selin’e yaz: “Evet. Kendi adımla. Kitabı bitiriyorum.”', to: 'ep_kalem', if: 'k8_kitap_evet', set: 'k10_son_kalem',
          buyuk: 'Kendi adınla yazmaya karar verdin.' },
        { t: 'Selin’e yaz: “Ajansı kuralım. Hesap büyüsün.”', to: 'ep_selin', if: 'selin>=4', set: 'k10_son_selin',
          buyuk: 'Selin’le ajans kurdun.' },
        { t: 'Çayı iç. “Bu akşam apartmanda bir sofra kuralım. Herkesi çağıralım.”', to: 'ep_sicak', set: 'k10_son_sicak',
          buyuk: 'Bütün apartmanı bir sofraya çağırdın.' }];
const SECENEK_ARDA = { t: 'Telefonu çıkar, Arda’yı ara. “Git. Ama mektup yaz.”', to: 'ep_arda', if: 'arda>=4', set: 'k10_son_arda',
          buyuk: 'Arda’yı Viyana’ya uğurladın.' };
const SECENEK_KAL = { t: 'Arda’ya yaz: “Akşam merdivendeyim. Tavanımın sahibini bekliyorum.”', to: 'ep_kal', if: 'arda>=4', set: 'k10_son_kal',
          buyuk: 'Arda kaldı, sen de merdivene oturdun.' };

export const cast = {};

export const bolum10 = {
  start: 'g10soguk',
  gorevler: [
    { id: 'k10_sicak', ad: 'Sıcak su', alt: 'Kışın son sabahı. Bir dükkân, bir kuyruk, bir zarf ve bir defterin son satırı.',
      adimlar: [{ id: 'kuyruk', ad: 'Kuyruğa yardım et' }, { id: 'satir', ad: 'Yeni defterin ilk satırını yaz' }],
      gerek: 1,
      odul: { guven: { ceren: +1 }, not: 'Ceren yeni defterin ilk sayfasına senin adını yazacak.' } }],
  onceki: [
    ['Heyete kendi adınla, hesabın sahibi olarak girdin.', 'k9_heyet_isim'],
    ['Heyete yalnızca gaz gecesinin tanığı olarak girdin.', 'k9_heyet_tanik'],
    ['Heyetin kapısında kaldın.', 'heyet_kapida'],
    ['Kaan Bey’in teklifini kabul ettin. Ceren “Bana sordun mu?” dedi.', 'k9_teklif_kabul'],
    ['Kaan Bey Ceren’e “Usta, yanlış yaptım” dedi.', 'kaan_yuz'],
    ['Arda’ya “git” dedin. Viyana bir ay sonra.', 'k9_viyana_git'],
    ['Arda’ya kalmasını istediğini söyledin.', 'k9_viyana_kal'],
    ['Arda’nın sorusunu cevapsız bıraktın.', 'k9_viyana_sus']],
  nodes: {
    g10soguk: { set: 'ev', soguk: true, lines: [
      [N, 'Bir banyonun kapısında iki kişi buharın içinde duruyor. Musluktan bir ay sonra ilk kez sıcak su akıyor.'],
      [N, 'Ya da bir koridorda, bir plastik sandalyede biri tek başına oturuyor. Ya da bir havaalanında bir çello kılıfı bir bankoya yaslanıyor.'],
      [N, 'Bu kışın nasıl biteceği, kış boyunca verdiğin kararlarda yazılı. Bugün yalnızca okunacak.']],
      next: 'j0' },

    j0: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 10 · Sıcak Su', on: ['arda'], soru: 'Bu sabah nereye gideceksin?', lines: [
      [N, 'Kışın son sabahı. Takvim yarın mart diyecek; pencerede kar yok, Cihangir’in çatılarında güneş var.'],
      [N, 'Kapını açınca Arda’yı merdivende buluyorsun, elinde iki kahve. Viyana zarfı cebinden görünüyor.', 'k9_viyana_git'],
      [N, 'Kapını açınca Arda’yı merdivende buluyorsun, elinde iki kahve. Zarfı cebinde değil; dün gece katlayıp çekmeceye koymuş olmalı.', 'k9_viyana_kal'],
      [N, 'Kapını açınca Arda’yı merdivende buluyorsun, elinde iki kahve. Zarf hâlâ elinde, sanki bir cevap bekliyor.', 'k9_viyana_sus'],
      ['arda', 'Bir kahve içelim mi? Basamakta. Son kış sabahı.'],
      [N, 'Telefonunda Ceren’in dün geceki mesajı duruyor: “Yarın sabah dükkâna gel.”', '!heyet_kapida'],
      [N, 'Telefonunda Ceren’den bir mesaj yok. Ama Tophane’de bugün bir kuyruk olacağını herkes biliyor.', 'heyet_kapida']],
      ipucu: 'İki kapı da açık. Hangisinden önce geçeceğin, hangisinin bugün seni hatırlayacağını belirler.',
      choices: [
        { t: '“Önce Tophane Arda. Sonra kahve, söz.”', to: 'j0a', set: 'k10_sabah_dukkan', guven: { ceren: +1 },
          buyuk: 'Son sabah önce dükkâna gittin.' },
        { t: 'Arda’nın yanına, basamağa otur. “Kahve. Şimdi.”', to: 'j0a', set: 'k10_sabah_arda', guven: { arda: +1 },
          buyuk: 'Son sabah önce Arda’nın yanına oturdun.' }] },

    j0a: { set: 'apartman', mood: 'safak', on: ['bulent', 'arda'], lines: [
      [N, 'Arda başını sallıyor. Kahvelerden birini eline tutuşturuyor: “Yolda iç. Soğumasın.”', 'k10_sabah_dukkan'],
      [N, 'Basamakta yan yana kahve içiyorsunuz. Arda hiçbir şey anlatmıyor; yalnızca bir ara başını omzuna yaslıyor, sonra sanki hiç yaslamamış gibi doğruluyor.', 'k10_sabah_arda']],
      next: 'j0a2' },

    j0a2: { set: 'apartman', mood: 'safak', on: ['bulent', 'arda'], lines: [
      [N, 'Merdiven boşluğunda bir gürültü kopuyor. İki kargocu kocaman bir karton kutuyu yukarı taşıyor; kutunun üstünde bir kombi resmi ve “Bu taraf yukarı” yazıyor. Kutu ters.'],
      [N, 'Bülent Abi sahanlıkta kollarını açmış, trafik polisi gibi yön veriyor: “Sola! Benim solum değil, sizin solunuz!”'],
      ['bulent', 'Nadir Bey yeni kombi almış. Ama ben açmadan girmez bu kutu. İçinde dinleme cihazı olabilir.'],
      [N, 'Kutunun yanına kurşun kalemle bir etiket yazılmış: “Montaj: Usta Kemal Isı.” Yiğit’in yazısı; s’leri ters.', 'nadir_kombi'],
      [N, 'Kutunun yanında IsıPlus’ın turuncu montaj etiketi var. Nadir Bey kataloğu kendisi seçmiş, ustayı da.', '!nadir_kombi'],
      [N, 'Kargocular kutuyu senin kapının önüne bırakıyor. Kapıyı açık bırakıp Tophane’ye iniyorsun.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Abi, kargocu bunlar.', y: 0, cevap: 'Kargo şirketi de onların.' }, { t: '(gül)', y: 1 }, { t: 'Açalım o zaman abi.', y: 1, cevap: 'Ben açarım. Sen tut.' }] }],
      next: 'j0b' },

    j0b: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Yokuşta kar erimiş, kaldırımlarda su birikintileri var. Bakkal kepengini açarken sana el sallıyor: “Kombin düzeldi mi? Bülent anlattı!”'],
      [N, 'Yokuşun dibindeki taksinin radyosunda bir sabah programı var. Spiker okuyor: “Dün bir hakem heyeti bir yetkili servis zincirinin başvurusunu reddetti. Davayı açan anonim hesabın sahibi heyete kendi adıyla katıldı.”', 'k9_heyet_isim'],
      [N, 'Yokuşun dibindeki taksinin radyosunda bir sabah programı var. Spiker okuyor: “Bir hakem heyeti dün bir yetkili servis hakkında suç duyurusu kararı verdi.”', 'g9_sahte'],
      [N, 'Telefonuna Selin’den bir mesaj geliyor: “Yayınevi kapağı yolladı. Adın büyük harflerle. Bak, ağlama.”', 'k8_kitap_evet'],
      [N, 'Tophane’deki dükkânın önünde bir kuyruk var. Elinde poşetle bekleyen insanlar; poşetlerin içinde anakartlar, faturalar.']],
      next: 'j0c' },

    j0c: { set: 'sokak', mood: 'safak', on: ['yigit', 'kaan'], lines: [
      [N, 'Kuyruğun başında bir adam elindeki poşette bir anakart tutuyor. Arkasındaki kadının iki kartı var: “Biri annemin, biri kayınvalidemin.”'],
      [N, 'Kuyruğun sonunda mor bir hırka görüyorsun. Hatice Teyze bastonuyla dördüncü katı da yokuşu da inmiş; kolunun altında bir paket baklava, öbür elinde kırk iki numara bir terlik.'],
      ['yigit', 'Teyzeler, amcalar, sıra sıra! Ustam bir tane, ben yarım! Herkese bakılacak!'],
      [N, 'Yokuştan bir adam iniyor: Kaan Bey. Takım elbise yok; eski bir mont, elinde paslı bir alet çantası. Kuyruğun en sonunda duruyor.', 'kaan_yuz'],
      [N, 'Yokuştan bir adam iniyor: Kaan Bey. Takım elbise yok; eski bir mont, elinde paslı bir alet çantası. Kuyruğun en sonunda duruyor.', 'kaan_affet'],
      [N, 'Hatice Teyze terliğini kaldırıyor. Atmıyor, yalnızca kaldırıyor. Kaan Bey ona bakıp başını eğiyor; teyze terliği yavaşça indiriyor.', 'kaan_yuz'],
      [N, 'Hatice Teyze terliğini kaldırıyor. Atmıyor, yalnızca kaldırıyor. Kaan Bey ona bakıp başını eğiyor; teyze terliği yavaşça indiriyor.', 'kaan_affet'],
      [N, 'Yokuştan turuncu bir servis aracı iniyor, kapısında “Ücretsiz kontrol!” yazıyor. Hatice Teyze terliğini kaldırıyor; araç hızlanıp yokuşun dibinde geri dönüyor.', '!kaan_yuz'],
      [N, 'Yiğit seni kuyruğun başına çekiyor. “Siz sıraya girmeyin” diyor. “Önce şu teyzeye bir sandalye bulalım.”']],
      ipucu: 'Bir kuyruk bir dükkânın en iyi reklamı. Ve en yorgun müşterisi.',
      choices: [
        { t: 'Hatice Teyze’ye bir sandalye getir, kuyruğa çay dağıt.', to: 'j0d', set: 'j0_kuyruk', guven: { yigit: +1 }, adim: 'k10_sicak.kuyruk' },
        { t: 'Yiğit’e yardım et: kartları test için sıraya koy.', to: 'j0d', set: 'j0_kart', guven: { ceren: +1 }, adim: 'k10_sicak.kuyruk' }] },

    j0d: { set: 'sokak', mood: 'safak', on: ['yigit'], lines: [
      [N, 'Fırından ödünç bir tabure getirip Hatice Teyze’yi oturtuyorsun. Kahveci tepsiyle iniyor, kuyruğa çay dağıtıyorsun; Hatice Teyze baklavayı açıp herkese uzatıyor.', 'j0_kuyruk'],
      [N, 'Yiğit’le kartları tezgâhın kenarına diziyorsunuz; her birinin poşetine bir sıra numarası yazıyorsun. Yiğit’in s’leri ters, seninkiler düz.', 'j0_kart'],
      [N, 'Kaan Bey kuyruğun sonunda, alet çantasını iki eliyle tutuyor. Kimse ona bir şey söylemiyor; kimse onu kovmuyor da.', 'kaan_yuz'],
      [N, 'Yiğit kapıyı aralayıp içeriye sesleniyor: “Ustam, geldi!” Sonra sana dönüyor: “Girin. Ustam sizi bekliyor.”']],
      route: [['heyet_kapida', 'j1s'], ['ceren<=1', 'j1s'], ['', 'j1']] },

    j1: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren tezgâhın arkasında, önünde babasının defteri ters çevrilmiş duruyor. Son sayfanın arkasında, kurşun kalemle, yatık bir satır var.'],
      [N, '“Ceren’e: Kombiler susunca dinle. Bir şey anlatırlar. İnsanlar da.”'],
      ['ceren', 'Dün gece buldum. Defteri bir kere daha okumak için ters çevirdim. Babam bunu bana yazmış, hiç söylemedi.'],
      [N, 'Ceren sana bakıyor. Bir kış boyunca sana bir arızaya bakar gibi baktı; şimdi bakışı başka.', 'ceren>=4'],
      [N, 'Ceren sana bakıyor. Hâlâ bir şeyi tartıyor; ama tartarken gülümsüyor.', 'ceren<=3'],
      [N, 'Kapının camına kuyruktaki amca yapışıyor, elinde anakart. “Usta Hanım, bu yeşil ışık iyi bir şey mi?” Ceren başını kaldırmadan “İyi” diyor. Amca dönüp kuyruğa sesleniyor: “Yeşil iyiymiş!”']],
      next: 'j1b' },

    j1b: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren babasının defterini rafın en üstüne, Kemal Usta’nın fotoğrafının yanına koyuyor. Çekmeceden yeni bir defter çıkarıyor; kahverengi, deri kapaklı, babasınınkinin aynısı.'],
      ['ceren', 'Yeni defter lazım. İlk satırı sen yaz. Sen yazarsın ya.'],
      [N, 'Kalemi sana uzatıyor. Kurşun kalem; ucu maket bıçağıyla açılmış, babasının yaptığı gibi. İlk sayfaya bir tarih ve bir adres yazıyorsun: Tavşan Apartmanı, Daire 3.']],
      next: 'g10kanit' },

    g10kanit: { set: 'ev', on: ['ceren'], lines: [
      ['ceren', 'Arıza ne yazıyoruz? Babam her satırın sonuna bir şey koyardı. Sen de bir şey koy. Bu kıştan bir şey.']],
      ipucu: 'Bu kışta kalan her şey bir satır olabilir. Ama biri o satırın sahibine yakışır.',
      oyun: { tur: 'kanit', kim: 'ceren', soru: 'Yeni defterin ilk satırının yanına ne koyuyorsun?', esyalar: [
        { id: 'conta', ad: 'Daire 3 contası', t: 'İlk gün kombinden sökülen eski conta. Yiğit saklamış.', sonuc: 'dogru', tepki: 'Ceren contayı defterin ilk sayfasına bantlıyor. “Kombi öldü. Ocakta. En soğuk gece.” Altına kendi yazısıyla ekliyor: “Tamir edildi. Altı yüz lira.”' },
        { id: 'eldiven', ad: 'Ceren’in delik eldiveni', t: 'Karanlık girişte, şöminenin kenarında bulduğun eldiven.', if: 'g6_eldiven', sonuc: 'dogru', tepki: 'Ceren eldiveni görünce gülüyor. “Bunu arıyordum” diyor. “Bir aydır.” Eldiveni giymiyor, defterin yanına koyuyor.' },
        { id: 'nota', ad: 'Nota kâğıdı', t: 'Arda’nın verdiği kâğıt: “Sonu bir merdivende bulundu.”', if: 'nota_sen', sonuc: 'komik', tepki: 'Ceren kâğıda bakıyor. “Bu benim defterime girmez” diyor. “Ama bir kopyasını isterim.”' },
        { id: 'otzi', ad: 'Ötzi tweet’i', t: 'Her şeyin başladığı gece.', if: 'k1_tweet_at', sonuc: 'komik', tepki: 'Ceren okuyup kahkahayı basıyor. “Ötzi” diyor. “O gece kapına ben geldim, biliyor musun? Buzun içinden çıkardım seni.”' },
        { id: 'tuz', ad: 'Bir avuç tuz', t: 'Bülent Abi’nin kar günü cebine koyduğu tuz.', sonuc: 'komik', tepki: 'Ceren tuzu tezgâhın üstüne döküyor ve parmağıyla bir kombi çiziyor. “Bülent Abi’nin tuzu” diyor. “Her şeyi o kurtardı.”' }] },
      choices: [
        { t: 'İlk satırın yanına doğru şeyi koydun.', to: 'j1d', sonuc: 'dogru', guven: { ceren: +1 }, adim: 'k10_sicak.satir' },
        { t: 'İlk satırın yanına bu kıştan bir şey koydun.', to: 'j1d', set: 'g10_satir_komik', adim: 'k10_sicak.satir' }] },

    j1d: { set: 'ev', on: ['yigit', 'ceren'], lines: [
      [N, 'Yiğit tezgâhın köşesinde, elleri arkasında bekliyor. Sonra elini uzatıyor; avucunda bir anahtarlık var, halkasına eski bir kombi contası geçirilmiş. Üstüne keçeli kalemle “Daire 3” yazmış.'],
      ['yigit', 'Sizin kombinizden. İlk gün. Ustam atacaktı, ben sakladım. Bir gün lazım olur diye.'],
      [N, 'Dışarıdan biri kapıyı tıklatıyor: “Usta Hanım, sıra bizde mi?” Ceren “Bir dakika!” diye sesleniyor. Sonra sana dönüyor.'],
      [N, 'Tezgâhın üstünde bir çay. Ceren iki şeker atıyor; babasının usulü. Dükkânın otuz yıllık radyosu kendi kendine açılıp bir klasik müzik kanalına takılıyor.']],
      route: [['k9_viyana_git', 'j2g'], ['k9_viyana_kal', 'j2k'], ['', 'j2']] },

    j2: { set: 'ev', on: ['ceren', 'yigit'], soru: 'Bu kış nasıl bitecek?', lines: SON_SATIRLAR,
      ipucu: 'Buraya kadar verdiğin her karar bu masada bir sandalye açtı ya da kapattı.', choices: SON_SECENEK },
    j2g: { set: 'ev', on: ['ceren', 'yigit'], soru: 'Bu kış nasıl bitecek?', lines: SON_SATIRLAR,
      ipucu: 'Buraya kadar verdiğin her karar bu masada bir sandalye açtı ya da kapattı.', choices: [SECENEK_ARDA, ...SON_SECENEK] },
    j2k: { set: 'ev', on: ['ceren', 'yigit'], soru: 'Bu kış nasıl bitecek?', lines: SON_SATIRLAR,
      ipucu: 'Buraya kadar verdiğin her karar bu masada bir sandalye açtı ya da kapattı.', choices: [SECENEK_KAL, ...SON_SECENEK] },

    // ---- Heyetin kapısında kaldıysan ya da Ceren’in güvenini tamamen yitirdiysen: yeni defter sensiz açılır
    j1s: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'İçeride Ceren tezgâhın arkasında. Babasının defteri ters çevrilmiş, son sayfanın arkasında kurşun kalemle bir satır var; Ceren onu sana okumuyor.'],
      [N, 'Tezgâhın üstünde yeni, kahverengi bir defter duruyor. İlk sayfayı Ceren kendisi yazmış. Senin adresin orada değil.'],
      ['ceren', 'Sıra numarası on yedi. Kombinle ilgili bir şey varsa Yiğit bakar.'],
      [N, 'Yiğit kapıda duruyor, elinde bir anahtarlık; halkasına eski bir conta geçirilmiş, üstünde “Daire 3” yazıyor. Bir an sana uzatacak gibi oluyor, sonra cebine koyuyor.']],
      next: 'j2s' },

    j2s: { set: 'ev', on: ['ceren'], soru: 'Bir şey söyleyecek misin?', lines: [
      [N, 'Ceren başka bir müşterinin anakartını test cihazına bağlıyor. Yeşil ışık yanıyor. Sana bakmıyor.'],
      [N, 'Bir kış boyunca her şeyi sonraya bıraktın. Şimdi sonrası bu.']],
      ipucu: 'Bazı kapılar bir kere kapanınca, ancak çok uzun bir kışın sonunda açılır.',
      choices: [
        { t: 'Bir şey söyleme. Çık. Yokuştan yürü.', to: 'ep_soguk', set: 'k10_son_soguk',
          buyuk: 'Dükkândan bir şey söylemeden çıktın.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler (her son için en az üç koşullu satır)
    ep_ceren: { set: 'ev', on: ['ceren'], lines: [
      [N, 'Ceren’in elini tutuyorsun. Eli yağlı ve sıcak; çekmiyor.'],
      [N, 'Gaz gecesinde ilk onu aramıştın. O da beş dakikada gelmişti.', 'k4_ara_ceren'],
      [N, 'Kar gecesinde, karanlıkta, ona her şeyi söylemiştin. Sabah kapının altında “Neden sen” yazıyordu.', 'k5_ceren_soyle'],
      [N, 'Defter açılmadan önce ondan özür dilemiştin. “Bir yere yazılır” demişti.', 'k7_ozur_gercek'],
      [N, 'Defteri ona bırakmıştın. Heyette kendisi açtı.', 'k7_defter_ozel'],
      [N, 'Heyetin kapısından kendi adınla girmiştin.', 'k9_heyet_isim'],
      [N, 'Kaan Bey’in teklifine hayır demiştin. Dükkânı yalanla değil, defterle kurtardınız.', 'k9_teklif_red'],
      [N, 'İlk gün banyonun kapısında iki kahve yapmıştın. O kahveyi hâlâ anıyor.', 'ceren_kahve']],
      next: 'e_ceren' },

    ep_arda: { set: 'apartman', on: ['arda'], lines: [
      [N, 'Arda telefonu ilk çalışta açıyor. “Git” dediğinde bir süre susuyor, sonra gülüyor.'],
      [N, 'İlk gece tavanından su damlarken ana vanayı birlikte bulmuştunuz.', 'arda_yardim'],
      [N, 'Merdivende, mum ışığında parçanın sonunu sen mırıldanmıştın.', 'nota_sen'],
      [N, 'O gece bütün sırrını ona anlatmıştın; hiç sözünü kesmemişti.', 'arda_anlat'],
      [N, 'Konserin arasında kulise gitmiştin. “Ön sıraya baktım” demişti.', 'ara_kulis'],
      [N, 'Zarfı getirdiği gece ona “git, ama mektup yaz” demiştin.', 'k9_viyana_git'],
      [N, 'Son sabah, Tophane’den önce onun yanına, basamağa oturmuştun.', 'k10_sabah_arda']],
      next: 'e_arda' },

    ep_kal: { set: 'apartman', on: ['arda'], lines: [
      [N, 'Akşam merdivene çıkıyorsun. Arda basamakta oturuyor, çellosu dizlerinin arasında.'],
      [N, 'Zarfı getirdiği gece “kalsan sevinirim” demiştin. Arda bunu bir söz gibi taşıdı.', 'k9_viyana_kal'],
      [N, 'İlk gece ana vanayı birlikte bulmuştunuz. Tavandaki leke hâlâ duruyor.', 'arda_yardim'],
      [N, 'Kar gecesinde parçanın sonunu sen mırıldanmıştın.', 'nota_sen'],
      [N, 'Kar gecesinde mum sönene kadar yanında oturmuştun.', 'arda_merdiven'],
      [N, 'O gece bütün sırrını ona anlatmıştın.', 'arda_anlat'],
      [N, 'Son sabah önce onun yanına oturmuştun.', 'k10_sabah_arda']],
      next: 'e_kal' },

    ep_kanal: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Yiğit kamerayı açıyor, Ceren tulumunun kollarını sıvıyor. Sen kameranın karşısına geçiyorsun; ilk kez kendi yüzünle.'],
      [N, 'İhtarname geldiği sabah maskeyi çıkarmaya karar vermiştin.', 'k8_maske_cikar'],
      [N, 'Heyete hesabın sahibi olarak, kendi adınla girmiştin.', 'k9_heyet_isim'],
      [N, 'Yiğit’e o gece gerçeği söylemiştin. Kamerayı şimdi o tutuyor.', 'k5_yigit_itiraf'],
      [N, 'Yiğit’in yazdığı konuşmanın ilk cümlesini kendi konuşmana almıştın.', 'yigit_konusma'],
      [N, 'Gaz gecesini hesabına yazmamıştın. Bu sefer Ceren kendisi anlatacak.', 'k4_post_yok'],
      [N, 'Kaan Bey’e “söyleyin” demiştin. Şimdi kuyruğun sonunda alet çantasıyla bekliyor.', 'kaan_yuz']],
      next: 'e_kanal' },

    ep_kalem: { set: 'kafe', on: ['selin'], lines: [
      [N, 'Selin’e “evet” yazıyorsun. Bir dakika sonra yalnızca bir kalp geliyor; kırmızı.'],
      [N, 'Kitap teklifine kendi adınla evet demiştin.', 'k8_kitap_evet'],
      [N, 'İhtarname sabahı hesabı kapatmıştın: “Ötzi uyandı.”', 'k8_maske_kapat'],
      [N, 'İhtarname sabahı maskeyi çıkarmaya karar vermiştin.', 'k8_maske_cikar'],
      [N, 'Selin’i o kahvecide affetmiştin. Şifreyi birlikte değiştirmiştiniz.', 'k6_selin_affet'],
      [N, 'Selin’le yollarını ayırmıştın. Kitabı sana yine de o önermişti.', 'k6_selin_kopar'],
      [N, 'Haftalardır taslaklarda duran özrü sonunda bir kitabın son bölümüne koyuyorsun.', 'k7_ozur_gercek'],
      [N, 'Her şeyin başladığı gece Ötzi tweet’ini atmıştın. Kitabın ilk cümlesi o.', 'k1_tweet_at']],
      next: 'e_kalem' },

    ep_selin: { set: 'kafe', on: ['selin'], lines: [
      [N, 'Selin’e “kuralım” yazıyorsun. Selin üç ünlem işaretiyle cevap veriyor.'],
      [N, 'IsıPlus teklifine bir hafta istemiştin. Selin takvimine yazmıştı.', 'k2_teklif_dusun'],
      [N, 'IsıPlus metnini yumuşatmaya çalışmıştın. Selin o gün ilk kez seni pazarlıkçı görmüştü.', 'k2_teklif_metin'],
      [N, 'Kar günü merdivende Selin’in telefonunu açmıştın.', 'selin_kar_ara'],
      [N, 'Selin’i affetmiştin. Şifreyi birlikte değiştirmiştiniz.', 'k6_selin_affet'],
      [N, 'Düzeltmeyi birlikte yazmıştınız. Hesabın ilk kez geri adım attığı gün.', 'k6_selin_duzelt'],
      [N, 'Kaan Bey’in teklifini kabul etmiştin. Selin bunu bir iş zekâsı saydı, Ceren saymadı.', 'k9_teklif_kabul'],
      [N, 'Gaz gecesini IsıPlus’ın adıyla yazmıştın. Hesabı o gece büyüten paylaşım oydu.', 'k4_post_isimli']],
      next: 'e_selin' },

    ep_sicak: { set: 'apartman', on: ['bulent'], lines: [
      [N, 'Bülent Abi sofra fikrini duyunca düdüğünü çalıyor. “Bina toplantısı” diyor. “Gündem: sofra.”'],
      [N, 'İlk gece apartman grubuna ilk sen yazmıştın.', 'grup_yaz'],
      [N, 'Gaz gecesi Bülent Abi’ye “önce Ceren’e soralım” demiştin.', 'bulent_sor'],
      [N, 'Bina Ceren’in arkasında durmuştu: on iki daire, on iki imza.', 'g6_imza'],
      [N, 'Kar günü Paşa’yı çello kutusunda sen bulmuştun.', 'g5_pasa_iz'],
      [N, 'Nadir Bey’e kanunu madde madde yazmıştın. Bu akşam o da sofrada.', 'k2_nadir_kanun'],
      [N, 'Nadir Bey’i tatlı dille idare etmiştin. Bu akşam tatlıyı o getiriyor.', 'k2_nadir_tatli'],
      [N, 'Annene söylemiştin. Bu akşam İzmir’den boyozla geliyor.', 'anne_soyle']],
      next: 'e_sicak' },

    ep_soguk: { set: 'sokak', on: [], lines: [
      [N, 'Tophane’nin yokuşunu yalnız çıkıyorsun. Kuyruk arkanda kalıyor.'],
      [N, 'Heyetin kapısında, plastik sandalyede oturmuştun. Kapı bir karış aralıktı.', 'heyet_kapida'],
      [N, 'Kaan Bey’in teklifini kabul etmiştin. Ceren “Bana sordun mu?” demişti.', 'k9_teklif_kabul'],
      [N, 'Defter açılırken susmuştun.', 'k7_ozur_yok'],
      [N, 'Ceren gerçeği senden değil, Kaan’ın e-postasından öğrenmişti.', 'ceren_haberden'],
      [N, 'Yiğit’e “panel açık kalmış” demiştin.', 'k5_yigit_inkar'],
      [N, 'Yiğit’in mesajını cevapsız bırakmıştın. O video hâlâ bir yerlerde.', 'k3_dm_yok'],
      [N, 'Tweet’i silip yine susmuştun.', 'k6_sakla']],
      next: 'e_soguk' },

    ...sonlar
  }
};
