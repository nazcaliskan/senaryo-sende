import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Annem Hâlâ KPSS Diyor · Bölüm 10: "Kim Önce Söylerse" (final). Sonlar sonlar.js'te, bu dosya nodes'a yayar.
// Kanon ve karar omurgası: docs/ILKMAAS_KANON.md.
// Büyük kararlar:
//   k10_tapu_bitir / k10_tapu_kos (yalnızca k2_kpss_basvur)   Saat on, tapudaki mülakat
//   k10_isim_tolga / k10_isim_kaan / k10_isim_bekle (if k9_tolga_sans) / k10_isim_selma (if k9_tolga_selma)
//     / k10_isim_yok / k10_isim_sus (if k9_cem_kabul ya da k9_tolga_birlikte)   Demlik'te isim
// Kanıt yeterli sayılır: delil_kanarya, delil_cem_kaydi ya da delil_kupa + delil_turnike.
// Son seçim (z6) yalnızca açılmış sonlar arasından: e_kalem (k8_gece_kaan ve kaan>=4), e_kose (!kose_hayir ve arda>=4), e_sahne.
// Mini oyunlar: g10sohbet sabah yedide Nurten Abla (sohbet) · g10kanit Selma Hanım'a o his (kanıt).

export const cast = {};

const z6Satirlar = [
  [N, 'Feride Hanım çıkarken kapıda duruyor, sana dönüyor. “Bardağı sakla” diyor. “Başı oldu. Gerisi senin.”'],
  [N, 'Selma Hanım kadro bordrosunu masaya koyuyor. Bir kâğıt, bir imza yeri. Deneme süresi üç bölü üç.'],
  [N, 'Telefonun sepetten yeni çıkmış, titriyor. Kaan: “İskelede çay var. Sen gelene kadar soğumaz.”', 'k8_gece_kaan'],
  [N, 'Bir mesaj daha: Arda. “Turuncu masanın tozunu aldım. Bir kere daha.”', '!kose_hayir'],
  [N, 'Defne yanında, elinde turuncu bir not. Üstünde hiçbir şey yazmıyor. Sana bırakmış.'],
  [N, 'Merdivenin başında duruyorsun. Seksen altı basamak. Nereye ineceksin?']];
const z6Ipucu = 'Hangi kapıların açık olduğunu bugün değil, bütün sezon boyunca verdiğin kararlar belirledi.';
const z6Secenek = (kalem, kose) => [
  { t: 'Bordroyu imzala. Kavanoz’da kal.', to: 'x_sahne', set: 'son_sec_kadro' },
  ...(kalem ? [{ t: 'Bordroyu imzala, sonra iskeleye in. Kaan çayı soğutmadı.', to: 'x_kalem', set: 'son_sec_kaan' }] : []),
  ...(kose ? [{ t: 'Bordroyu geri it. Arda’nın turuncu masasına in.', to: 'x_kose', set: 'son_sec_arda' }] : [])];
const z6Dugum = (kalem, kose) => ({ set: 'ofis', on: ['selma', 'defne'], lines: z6Satirlar, ipucu: z6Ipucu, choices: z6Secenek(kalem, kose) });

export const bolum10 = {
  start: 'g10soguk',
  onceki: [
    ['Tolga’yı Selma Hanım’ın kapısına götürdün. İki saat sonra ağlayarak çıktı.', 'k9_tolga_selma'],
    ['Tolga’ya pazartesiye kadar zaman verdin: “Kim önce söylerse.”', 'k9_tolga_sans'],
    ['Tolga’nın sırrını tuttun. Salıdan sonra birlikte Parlak’a gideceksiniz.', 'k9_tolga_birlikte'],
    ['Cem Parlak’a hayır dedin.', 'k9_cem_ret'],
    ['Cem Parlak’ın teklifini telefonunla kaydettin.', 'k9_cem_kayit'],
    ['Cem Parlak’a “Salı sabahı görüşürüz” dedin.', 'k9_cem_kabul']],
  gorevler: [
    { id: 'i10_demlik', ad: 'Kim önce söylerse', alt: 'Saat on bir, Demlik. Bir isim, bir sunum, bir kadro.',
      adimlar: [{ id: 'nurten', ad: 'Sabah Nurten Abla’yı sakinleştir' }, { id: 'al', ad: 'Yanına bir şey al' }, { id: 'his', ad: 'Selma Hanım’a o hissi göster' }, { id: 'isim', ad: 'İsmi söyle ya da söyleme' }], gerek: 3,
      odul: { not: 'Selma Hanım’ın kuralı aklında: kanıtsız isim kavanoza bile atılmaz.' } }],
  nodes: {
    g10soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Pazartesi, saat on biri bir geçiyor. Demlik’in masasında on iki ince belli bardak, ortada bir demlik.'],
      [N, 'Kapının önündeki hasır sepette on iki telefon. Masanın etrafında on iki kişi. Herkes birinin konuşmasını bekliyor.']],
      next: 'z0' },

    z0: { set: 'ev', bolum: 'Bölüm 10 · Kim Önce Söylerse', on: ['anne', 'baba'], lines: [
      [N, 'Sabah yedi. Mutfakta annen çay demliyor, baban elinde bir zarfla kapıdan giriyor. Postacı titizliğiyle açıyor.'],
      [N, 'Dergiden cevap gelmiş: “Sayın Recep Bey, gelecek sayıda bir sayfa sizin.” Baban mektubu iki kez okuyor, sonra annene uzatıyor. Annen okuyor ve ilk kez ağlıyor.', 'k7_mektup_soyle'],
      [N, 'Baban gazetesinin kenarına bir şey çiziyor. Bir kırlangıç. Annen görüyor, bir şey demiyor, çaya bir şeker fazla atıyor.', 'k7_mektup_sakla'],
      [N, 'Masada üç şey duruyor: Feride Hanım’ın bardağı, babanın kuşlu çizimi, annenin bir saklama kabı. Çantana birini sığdırabilirsin.'],
      ['anne', 'Hangisini alırsan al. Ama kabı geri getir.']],
      ipucu: 'Bugün yanında ne taşıdığın, kimin yanında durduğunu hatırlatacak.',
      choices: [
        { t: 'Feride Hanım’ın bardağını al.', to: 'g10sohbet', set: 'al_bardak', adim: 'i10_demlik.al' },
        { t: 'Babanın kuşlu çizimini al.', to: 'g10sohbet', set: 'al_cizim', adim: 'i10_demlik.al' },
        { t: 'Annenin kabını al.', to: 'g10sohbet', set: 'al_kap', guven: { anne: +1 }, adim: 'i10_demlik.al' }] },

    g10sohbet: { set: 'ev', lines: [
      [N, 'Kapıdan çıkarken telefonun titriyor. Nurten Abla, sabah yedide, büyük harflerle.']],
      ipucu: 'Nurten Abla bu sabah her şeyden korkuyor. Bir cümle onu sakinleştirebilir.',
      oyun: { tur: 'sohbet', kim: 'nurten', soru: 'Nurten Abla yazıyor.', akis: [
        ['nurten', 'GÜNAYDIN EVLADIM'],
        ['nurten', 'yalınkat. ı ile. değil mi'],
        { secenek: [
          { t: 'I ile Nurten Abla. Y-A-L-I-N.', y: 1, sonuc: 'iyi', cevap: [['nurten', 'tamam. ben de öyle yazdım. bir kere daha baktım'], ['nurten', 'lokum aldım. bugün lazım olur']] },
          { t: 'Bilmiyorum, sen bak.', y: -1, sonuc: 'kotu', cevap: [['nurten', 'evladım bugün şaka mı yapılır']] },
          { t: 'Nurten Abla, sakin ol.', y: 0, cevap: [['nurten', 'sakinim. örgü örüyorum. üçüncü sıra']] }] }] },
      choices: [
        { t: 'Nurten Abla sakinleşti.', to: 'z1', sonuc: 'iyi', set: 'g10_nurten_hazir', adim: 'i10_demlik.nurten' },
        { t: 'Nurten Abla daha çok telaşlandı.', to: 'z1', set: 'g10_nurten_tedirgin' }] },

    z1: { set: 'ev', on: ['anne'], lines: [
      [N, 'Annen kapıda iki çift ayakkabıyı gösteriyor. Saat on tapu, saat on bir Kavanoz.', 'k2_kpss_basvur'],
      ['anne', 'Dayın tapunun önünde bekliyor. Ben de geleceğim. Ama seni zorlamayacağım. Bunu sana söz veriyorum.', 'k1_anne_dogru'],
      ['anne', 'Dayın bekliyor. Kadron olsa bile bir kere git, ayıp olmasın.', 'k1_anne_sakla'],
      [N, 'Annen ayakkabılarını boyayıp kapının önüne koymuş. KPSS’ye başvurmadın; bugün tek bir kapı var.', 'k2_kpss_basvurma']],
      route: [['k2_kpss_basvur', 'z1t'], ['', 'z2']] },

    z1t: { set: 'resmi_daire', on: ['anne', 'dayi'], lines: [
      [N, 'Saat on. Tapu müdürlüğünün koridorunda dayın, annen ve sen. Floresan ışık, mürekkep kokusu, bir numaratör sesi.'],
      ['dayi', 'Şimdi bak, Hayati Bey seni bekliyor. Mülakat yarım saat. Sonra reklamına yetişirsin, belki.'],
      ['anne', 'Necmi. Sus. Bu sefer kapıyı o seçecek.'],
      [N, 'Hayati Bey’in odasındasın. Sorular kolay. Saat on kırk. Telefonun cebinde titriyor; Defne. Bir daha titriyor. Selma Hanım.'],
      [N, 'Hayati Bey son soruyu sormak üzere. Dosyanın son sayfası açık.']],
      ipucu: 'İki kapı aynı sabah açık duruyor. Hangisinden çıktığın, öbürünün nasıl kapanacağını belirler.',
      choices: [
        { t: 'Kal. Mülakatı bitir.', to: 'x_memur', set: 'k10_tapu_bitir', guven: { anne: +1 },
          buyuk: 'Tapudaki mülakatı bitirdin. Demlik’te Defne tek başına konuştu.' },
        { t: '“Hayati Bey, özür dilerim. Gitmem gereken bir yer var.” Koş.', to: 'z1k', set: 'k10_tapu_kos',
          buyuk: 'Hayati Bey’in odasından çıkıp Karaköy’e koştun.' }] },

    z1k: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Hayati Bey gözlüğünü çıkarıp gülümsüyor. “Kızım da öyle gitmişti” diyor. “Koş.”'],
      [N, 'Koridorda annen seni görüyor. Bir şey sormuyor. Çantasından bir taksi parası çıkarıp avucuna koyuyor.'],
      [N, 'Taksi Unkapanı’nda trafiğe takılıyor. Seksen altı basamağı koşarak çıkıyorsun. Saat on biri on geçiyor.']],
      next: 'z2' },

    z2: { set: 'ofis', on: ['feride', 'selma', 'cem', 'tolga', 'kaan', 'defne', 'nurten'], lines: [
      [N, 'Demlik dolu. Feride Hanım masanın başında, yanında Selma Hanım. Karşılarında Cem Parlak ve stratejideki genç, Ozan. Kaan izinden dönmüş, köşede ayakta.'],
      [N, 'Defne sunumun ilk sayfasını açmış, sesi titriyor. Seni kapıda görünce susuyor, nefes alıyor.', 'k10_tapu_kos'],
      [N, 'Tolga kapının yanında, yanında bir valiz. Milano’dan doğruca gelmiş. Kupası elinde, kulpundan tutuyor.', '!k9_tolga_birlikte'],
      [N, 'Tolga Cem’in yanında oturuyor. Valizi yok. Sana bakmıyor.', 'k9_tolga_birlikte'],
      ['feride', 'Sunuma geçmeden önce bir isim duymak istiyorum. Sızıntı kimdi?'],
      [N, 'Selma Hanım sana bakıyor. Bir şey demiyor; ya sen söyleyeceksin ya o.'],
      [N, 'Nurten Abla lokum kutusunu iki eliyle tutuyor. Sabah sana “ı ile” diye yazmıştı; şimdi hiçbir şey yazmıyor, yalnızca bakıyor.', 'g10_nurten_hazir'],
      [N, 'Cem Parlak arkasına yaslanıp bekliyor. Cuma gecesi ona bir söz verdin.', 'k9_cem_kabul']],
      ipucu: 'Bir isim. Kanıtın yetiyorsa bu masayı değiştirir. Yetmiyorsa seni.',
      choices: [
        { t: '“Tolga.”', to: 'z3t', set: 'k10_isim_tolga', adim: 'i10_demlik.isim',
          buyuk: 'Demlik’te Tolga’nın adını söyledin.' },
        { t: '“Kaan. Levent’teki yemek, Cem’in teklifi.”', to: 'x_yanlis', set: 'k10_isim_kaan', guven: { kaan: -3 }, adim: 'i10_demlik.isim',
          buyuk: 'Demlik’te Kaan’ın adını söyledin.' },
        { t: 'Tolga’ya bak. “Abi, sen söyle.”', to: 'z4t', set: 'k10_isim_bekle', if: 'k9_tolga_sans', adim: 'i10_demlik.isim',
          buyuk: 'İsmi söylemedin; Tolga’nın kendisi söylemesini bekledin.' },
        { t: 'Selma Hanım’a bak. “Söz sizin.”', to: 'z4s', set: 'k10_isim_selma', if: 'k9_tolga_selma', adim: 'i10_demlik.isim',
          buyuk: 'İsmi Selma Hanım’a bıraktın. Perşembe gecesi o kapıyı birlikte çalmıştınız.' },
        { t: '“Bir isim söylemeyeceğim. Sunuma geçelim.”', to: 'z7', set: 'k10_isim_yok', adim: 'i10_demlik.isim',
          buyuk: 'Demlik’te isim söylemedin. Sızıntı masada kaldı.' },
        { t: 'Sus. Cem Parlak’a bak.', to: 'x_parlak', set: 'k10_isim_sus', if: 'k9_cem_kabul', adim: 'i10_demlik.isim',
          buyuk: 'Demlik’te sustun. Cem Parlak’ın fiyatı ödendi.' },
        { t: 'Sus. Tolga’ya verdiğin sözü tut.', to: 'x_parlak', set: 'k10_isim_sus', if: 'k9_tolga_birlikte', adim: 'i10_demlik.isim',
          buyuk: 'Demlik’te sustun. Tolga’yla birlikte Levent’e gidiyorsun.' }] },

    z3t: { route: [['delil_kanarya', 'z4k'], ['delil_cem_kaydi', 'z4k'], ['delil_kupa', 'z3k'], ['', 'z4z']] },
    z3k: { route: [['delil_turnike', 'z4k'], ['', 'z4z']] },

    z4k: { set: 'ofis', on: ['feride', 'selma', 'cem', 'tolga', 'nurten'], lines: [
      [N, 'Masaya bir bir koyuyorsun. Selma Hanım’ın kuralı aklında: kanıtsız isim kavanoza bile atılmaz.', 'gorev_i10_demlik'],
      [N, 'Yedinci sayfadaki “Yalnıkat.” Yazıcının kaydı: perşembe, on dokuz kırk iki, misafir, beş kopya.', 'delil_yazici_kaydi'],
      [N, 'Turnike: Tolga on dokuz ellide çıkmış, mesaiye gece onu yazmış.', 'delil_turnike'],
      [N, 'Kaynak_K’nin on sekizinci fotoğrafı: sızan sayfaların yanında “...EN İYİ ABİSİ.” Kulpta yapıştırıcı izi.', 'delil_kupa'],
      [N, 'Kanarya: dört son kare. C yalnızca Tolga’ya verildi. Parlak’ın Feride Hanım’a gönderdiği son kare C.', 'delil_kanarya'],
      [N, 'Telefonunu sepetten alıp kaydı açıyorsun. Cem Parlak’ın sesi Demlik’i dolduruyor: “Tolga ucuzdur. Bir okul taksiti, bir bilet, on yıllık bir sessizlik.”', 'delil_cem_kaydi'],
      [N, 'Kimse kıpırdamıyor. Tolga kupasını masaya bırakıyor, kulpu Nurten Abla’ya dönük.'],
      ['tolga', 'Doğru. Bendim. On yıl önce Nurten’in kâğıdını da ben aldım.'],
      [N, 'Feride Hanım Cem Parlak’a dönüyor. Bir şey söylemiyor. Cem ceketini alıp kalkıyor; Ozan arkasından. Kapıda kimse başını kaldırmıyor.']],
      next: 'z5' },

    z4t: { set: 'ofis', on: ['feride', 'selma', 'cem', 'tolga', 'nurten'], lines: [
      [N, 'Tolga sana bakıyor. Sonra Feride Hanım’a. Kupasını kulpundan kaldırıp masaya koyuyor.'],
      ['tolga', 'Bendim. Beşinci kopyayı ben bastım. Kavanoza Kaan’ın fotoğrafını ben attım, mavi dosyayı ben koydum. On yıl önce Nurten’in kâğıdını da ben aldım.'],
      ['tolga', 'Cem, bileti için sağ ol. Elif’i gördüm. Artık borcum yok.'],
      [N, 'Cem Parlak gülümsemeye çalışıyor, beceremiyor. Ceketini alıp kalkıyor; Ozan arkasından. Feride Hanım sana bakıyor.'],
      ['feride', 'Kim önce söylerse. Siz ona fırsat verdiniz. Bunu da not ettim.']],
      next: 'z5' },

    z4s: { set: 'ofis', on: ['feride', 'selma', 'cem', 'tolga'], lines: [
      [N, 'Selma Hanım gözlüğünü indiriyor. Önündeki dosyayı açıyor; perşembe gecesi Tolga’nın kendi el yazısıyla yazdığı iki sayfa.'],
      ['selma', 'Tolga. Perşembe gecesi bu genç arkadaşla odama geldi ve her şeyi yazdı. İmzası burada.'],
      [N, 'Tolga başını sallıyor. Kupasını Nurten Abla’nın önüne koyuyor. “Senin cümlen” diyor.'],
      [N, 'Cem Parlak kalkıyor. Feride Hanım arkasından bakmıyor bile.']],
      next: 'z5' },

    z4z: { set: 'ofis', on: ['feride', 'selma', 'cem', 'tolga'], lines: [
      [N, 'Tolga’nın adını söylüyorsun. Ama elinde ne var? Bir saat, bir yazıcı, belki bir kupa. Bir kanarya yok, bir ses yok.'],
      ['cem', 'Bir saat ve bir kupa. Bu mu? İstanbul’da kaç tane “Dünyanın en iyi abisi” kupası var, biliyor musunuz?'],
      [N, 'Tolga başını iki yana sallıyor, üzgün bir abi gibi. Selma Hanım’ın yüzü taş kesilmiş.'],
      [N, 'Feride Hanım sana bakıyor. “Elinizde başka ne var?” diye soruyor.']],
      ipucu: 'Kanıt yetmeyince geri adım atmak da bir cesarettir. Israr etmek de bir bedeldir.',
      choices: [
        { t: '“Eminim. Tolga.” Israr et.', to: 'x_yanlis', set: 'isim_israr', guven: { kaan: -1 } },
        { t: '“Haklısınız. Kanıtım yetmiyor. Sunuma geçelim.”', to: 'z7', set: 'isim_geri' }] },

    z5: { set: 'ofis', on: ['feride', 'selma', 'defne', 'nurten'], lines: [
      [N, 'Selma Hanım ayağa kalkıp çayları dolduruyor. On iki bardak. Sunuma geçiyorsunuz.'],
      [N, 'İlk cümleyi sen söylüyorsun. Defne yanında, notları elinde.', 'sunum_sen'],
      [N, 'Defne başlıyor, sen yanında duruyorsun. Üçüncü sayfada sesi oturuyor.', 'sunum_defne'],
      [N, 'Bir cümleyi sen, bir cümleyi Defne söylüyor. Prova yapmadınız; yine de birbirinizin sözünü kesmiyorsunuz.', 'sunum_birlikte'],
      [N, 'Son kare ekrana geliyor. Bir bardaktan kuşlar uçuyor: “Bekleyen kuşlarını salar.” Babanın çizimi.', 'kapanis_kus'],
      [N, 'Son kare ekrana geliyor. Ters bir kum saati: “Beklediğin zaman senindir.”', 'kapanis_kum'],
      [N, 'Son kare ekrana geliyor. Boş bir bardak: “Bir bardak yeter.” Altında küçük harflerle: Nurten Yılmaz, 2015. Nurten Abla ağzını eliyle kapatıyor.', 'kapanis_bardak'],
      [N, 'Feride Hanım bir süre bir şey demiyor. Sonra Selma Hanım’a dönüyor.'],
      ['selma', 'Ona sorun. O his onda.']],
      next: 'g10kanit' },

    g10kanit: { set: 'ofis', on: ['selma', 'feride'], lines: [
      [N, 'Feride Hanım sana dönüyor. “Bu fikri neden bu kadar sevdiniz?” diye soruyor. “Bana gösterin.”']],
      ipucu: 'Bir fikri sevmenin kanıtı bir dosyada değil, çantanda olabilir.',
      oyun: { tur: 'kanit', kim: 'feride', soru: 'Feride Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'bardak', ad: 'Dedesinin bardağı', t: 'İlk gün verdiği.', sonuc: 'dogru', tepki: 'Feride Hanım bardağı alıp kenarındaki silik altın çizgiye parmağını sürüyor. “Bir şeyin başı” diyor.' },
        { id: 'cizim', ad: 'Babanın kuşlu çizimi', t: 'İnce belli bir bardaktan havalanan üç kuş.', sonuc: 'dogru', tepki: 'Feride Hanım çizime uzun uzun bakıyor. “Dedem de pencereden kuşlara bakardı” diyor. “Çayı soğurken.”' },
        { id: 'kap', ad: 'Annenin saklama kabı', t: 'Kapağında sarı not: “Hepsini ye.”', sonuc: 'dogru', tepki: 'Feride Hanım notu okuyup gülüyor. “Bekleyen bir anne” diyor. “Kampanya bu.”' },
        { id: 'usb', ad: 'USB bellek', t: 'Final_Gercek_v10.', sonuc: 'yanlis', tepki: 'Feride Hanım USB’ye bakıyor. “Bunu zaten gördüm” diyor.' },
        { id: 'kpss', ad: 'KPSS kitabı', t: 'Turuncu, hâlâ açılmamış.', sonuc: 'komik', tepki: 'Feride Hanım kahkahayı basıyor. “Benim annem de koyardı” diyor. “Rize’de.”' }] },
      choices: [
        { t: 'Feride Hanım ikna oldu.', to: 'z5b', sonuc: 'dogru', set: 'g10_his_tamam', adim: 'i10_demlik.his' },
        { t: 'Feride Hanım güldü.', to: 'z5b', sonuc: 'komik', set: 'g10_his_gul' },
        { t: 'Feride Hanım bekledi.', to: 'z5b', set: 'g10_his_yok' }] },

    z5b: { set: 'ofis', on: ['feride', 'selma'], lines: [
      [N, 'Feride Hanım çayından bir yudum alıyor, pencereye bakıyor. Selma Hanım pencereyi açmış; Haliç’ten rüzgâr giriyor.'],
      ['feride', 'Kavanoz. Yalınkat sizinle. İki yıl. Sonra bakarız.'],
      [N, 'Nurten Abla lokum kutusunu açıyor ve kimse sormadan herkese dağıtıyor.']],
      route: [['k8_gece_kaan', 'z5r'], ['', 'z5x']] },

    z5r: { route: [['kaan>=4', 'z5k'], ['', 'z5x']] },
    z5k: { route: [['kose_hayir', 'z6_k'], ['arda>=4', 'z6_ka'], ['', 'z6_k']] },
    z5x: { route: [['kose_hayir', 'z6_0'], ['arda>=4', 'z6_a'], ['', 'z6_0']] },
    z6_0: z6Dugum(false, false),
    z6_k: z6Dugum(true, false),
    z6_a: z6Dugum(false, true),
    z6_ka: z6Dugum(true, true),

    z7: { set: 'ofis', on: ['feride', 'selma', 'nurten', 'cem'], lines: [
      [N, 'Sunuma geçiyorsunuz. Projektör açılıyor, ilk sayfa ekrana geliyor: “Demini bekle.”'],
      [N, 'Sonra ekran kararıyor. Brif projektörün kablosuna dolanmış, çekmiş, yazıcının sıcağına geri kaçmış.'],
      [N, 'Cem Parlak gülüyor. Ekransız, kâğıtsız kalıyorsun. Nurten Abla sana bakıyor; elinde lokum kutusu.']],
      ipucu: 'Ekran yok. Ama on iki bardak ve bir demlik var.',
      choices: [
        { t: 'Bardakları diz. “Beş dakika. Telefonlar sepette.”', to: 'x_cay', set: 'son_sec_cay' }] },

    // Epiloglar: oyuncunun büyük kararlarına adıyla gönderme yapar, sonra sona geçer.
    x_sahne: { set: 'ofis', on: ['selma', 'defne', 'nurten'], lines: [
      [N, 'İlk gün annene işin üç aylık bir deneme olduğunu söylemiştin. Bu akşam bordroyu ona sen göstereceksin.', 'k1_anne_dogru'],
      [N, 'İlk gün annene işin kadrolu olduğunu söylemiştin. Bugün o yalan doğru oldu.', 'k1_anne_sakla'],
      [N, 'Demlik’te Defne’yi savunduğun gün bir borç başlamıştı. Defne bugün ilk cümleyi senin için tuttu.', 'k3_defne_savun'],
      [N, 'Mavi dosya çıktığında Defne’ye kefil olmuştun. Selma Hanım iki bordro hazırlattı: biri senin, biri onun.', 'k6_defne_kefil'],
      [N, 'Kanaryayı kurmasaydın bu masada hâlâ bir soru işareti olurdu.', 'k8_tuzak_kur'],
      [N, 'Tolga’ya pazartesiye kadar zaman vermiştin. İsmini kendisi söyledi; Selma Hanım bunu ona bir veda yemeğiyle ödüyor.', 'k9_tolga_sans'],
      [N, 'Cem Parlak’ın sesini kaydetmiştin. Feride Hanım o kaydı bir daha dinlemek istemedi. Bir kez yetti.', 'k9_cem_kayit'],
      [N, 'Selma Hanım terliklerini sürüyerek kavanozun önüne geliyor. “Bir kâğıt daha” diyor.']],
      next: 'e_sahne' },

    x_kalem: { set: 'iskele', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan’a ilk hafta telefonunu vermiştin. O gün listedeki adının üstünü çizdi; bugün bir bardağın üstüne adını yazıyor.', 'k3_telefon_ver'],
      [N, 'Kaan’ın telefonunu görmek istemiştin. Kaan bunu hâlâ anlatıyor: “İlk soruyu bana soran sendin.”', 'k3_telefon_verme'],
      [N, 'Kaan’ın sırrını tutmuştun. Selma Hanım teklifi Cem’den öğrendi, ama Kaan senin söylemediğini biliyor.', 'k5_kaan_sir_tut'],
      [N, 'Kaan’a süre vermiştin. Teklifi Selma Hanım’a kendisi söyledi; o gün kalemini kaybetti, bugün geri aldı.', 'k5_kaan_sir_soyle'],
      [N, 'Yazıcı kaydını aranızda tutmuştunuz. Kaan o kâğıdı hâlâ cüzdanında taşıyor, dört katlı.', 'k4_kayit_bizde'],
      [N, 'Yirmi beşinci yıl gecesi on dakika diyen adam bir saat kalmıştı.', 'k8_gece_kaan'],
      [N, 'Vapur yanaşıyor.']],
      next: 'e_kalem' },

    x_kose: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda’dan kilitli klasöre girmesini istemiştin. İşini kaybetti, bu dükkânı buldu. Bunu sana her sabah bir tilkiyle hatırlatıyor.', 'k4_arda_ac'],
      [N, 'Arda’yı klasörden uzak tutmak istemiştin. Arda yine girdi; ama senin “dokunma” demeni unutmadı.', 'k4_arda_dokunma'],
      [N, 'Yirmi beşinci yıl gecesini afişin altında, Arda’yla geçirmiştin.', 'k8_gece_arda'],
      [N, 'Turuncu masaya evet demiştin. Masa seni bekledi.', 'kose_evet'],
      [N, 'Turuncu masaya “Pazartesiden sonra” demiştin. Pazartesi geçti.', 'kose_belki'],
      [N, 'Cem Parlak’a Köşe Kahve’de hayır demiştin. Arda camın arkasından görmüştü.', 'k9_cem_ret'],
      [N, 'Fermuar masanın altında uyuyor. Arda kulağının arkasındaki kalemi sana uzatıyor.']],
      next: 'e_kose' },

    x_memur: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'KPSS başvurusunu son gün yapmıştın. Annen o akşam bir oh çekmişti; bugün bir daha çekiyor.', 'k2_kpss_basvur'],
      [N, 'İlk gün annene her şeyi söylemiştin. Annen bugün koridorda dayına “Sus” dedi; seçimi sana bıraktı.', 'k1_anne_dogru'],
      [N, 'Annenin sırrını babana söyletmiştin. Baban bu sabah dergiden bir mektup aldı; sen de bir masa.', 'k7_mektup_soyle'],
      [N, 'Annenin sırrını saklamıştın. Bugün o da senin seçimine bir şey demiyor.', 'k7_mektup_sakla'],
      [N, 'Defne’yi Demlik’te savunmuştun. Bugün tek başına sundu.', 'k3_defne_savun'],
      [N, 'Kanaryayı kurmuştun. İsmi Defne söyledi, senin bulduğun kanıtla.', 'k8_tuzak_kur'],
      [N, 'Hayati Bey dosyanı kapatıyor.']],
      next: 'e_memur' },

    x_cay: { set: 'ofis', on: ['feride', 'nurten', 'selma'], lines: [
      [N, 'Yazıcının kaydını ilk hafta Selma Hanım’a götürmüştün. Selma Hanım bugün bir isim beklemedi; çayı bekledi.', 'k4_kayit_selma'],
      [N, 'Kanarya kurmamıştın. Bu masada kimsenin adı yanmadı, kimsenin adı da temize çıkmadı.', 'k8_tuzak_yok'],
      [N, 'Nurten Abla’nın dosyasını gizli tutmuştun. Nurten Abla bugün de kimseye bir şey demiyor; yalnızca lokum dağıtıyor.', 'k5_nurten_gizli'],
      [N, 'Nurten Abla’yı Selma Hanım’ın kapısına götürmüştün. Bugün ikisi aynı anda “Beş dakika” diyor.', 'k5_nurten_selma'],
      [N, 'Kanıtın yetmeyince geri çekilmiştin. Feride Hanım bunu gördü.', 'isim_geri'],
      [N, 'Kimse konuşmuyor. Demlik kaynıyor.']],
      next: 'e_cay' },

    x_yanlis: { set: 'ofis', on: ['kaan', 'selma'], lines: [
      [N, 'Kaan’ın telefonunda bir “C.” görmüştün. O harf bugün bir isme dönüştü, yanlış isme.', 'k3_telefon_verme'],
      [N, 'Kaan’ın sırrını tutacağına söz vermiştin. Bugün o sırrı herkesin önünde sen söyledin.', 'k5_kaan_sir_tut'],
      [N, 'Kanarya kurmamıştın. Elinde bir saat ve bir kupa vardı. Yetmedi.', 'k8_tuzak_yok'],
      [N, 'Defne’ye Demlik’te soru sormuştun. Bugün o sana soru sormuyor. Yüzüne bakmıyor.', 'k3_defne_sor'],
      [N, 'Gerçek son kareyi Tolga’ya kendin vermiştin. Kimse bunu bilmiyor. Sen biliyorsun.', 'k8_gercek_ver'],
      [N, 'Selma Hanım gözlüğünü yüzüstü bırakıyor.']],
      next: 'e_yanlis' },

    x_parlak: { set: 'ofis', on: ['cem'], lines: [
      [N, 'Tolga’nın teklifini balıkçıda kabul etmiştin. Kartvizit hâlâ cebinde, köşesi yumuşamış.', 'k7_tolga_kabul'],
      [N, 'Gerçek son kareyi Tolga’ya kendin vermiştin. Parlak’ın ilk sunumu senin işin.', 'k8_gercek_ver'],
      [N, 'Cem Parlak’ın espressosunu ona doğru itmiştin. Salı sabahı dokuz.', 'k9_cem_kabul'],
      [N, 'Tolga’nın sırrını tutmuştun. Levent’e birlikte gidiyorsunuz; Tolga yolda hiç konuşmuyor.', 'k9_tolga_birlikte'],
      [N, 'Defne’yi Demlik’te savunmuştun. Bugün Defne masadan kalkarken sana bakmadı.', 'k3_defne_savun'],
      [N, 'KPSS’ye başvurmamıştın. Annen “Özel sektör” diyor, “Yeter ki iyi ol.” Sesi iyi değil.', 'k2_kpss_basvurma'],
      [N, 'Demlik’in kapısında Nurten Abla lokum kutusunu kapatıyor.']],
      next: 'e_parlak' },

    ...sonlar
  }
};
