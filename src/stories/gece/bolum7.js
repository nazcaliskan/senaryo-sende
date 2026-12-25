import { N } from '../_ortak.js';

// Üçüncü Basamağa Basma · Bölüm 7: "Kilitli Oda"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/GECE_KANON.md
// Perşembe, 11 Kasım: iskele tahtasıyla sahanlığa geçiş, Leman'ın anahtarıyla açılan küçük demir kapı, 1971 odası, Leman'ın
// mavi defteri, merdiven nişindeki kesik ve boş zarf, Kerem'in telefonundaki Tayfun mesajları, Bakkal Hayri'nin anlattıkları,
// piyanonun sessiz tuşundaki "S.H. 1951" levhası. Bitiş: Feride'nin evine girilmiş, Leman'ın fotoğrafları çalınmış (`son: true`).
// Mekânlar: mahzen, kuzguncuk (bakkal, yokuş), yali, kuzguncuk_oda.
// Büyük kararlar: k7_kerem_affet / k7_kerem_soguk / k7_kerem_ajan (g4, Kerem'in itirafı),
//   k7_polis_git / k7_polis_gitme (g8, Feride'nin evi).
// Okunanlar: k2_mektup_kerem, k3_tapu_dur, k5_feride_*, k6_tayfun_*, k6_dehliz_*.

export const bolum7 = { start: 'g7soguk',
  onceki: [
    ['Hastanede Tayfun’a İsmail’in defterinden söz ettin. “Defterler yanar” dedi.', 'k6_tayfun_tehdit'],
    ['Hastanede Tayfun’u yalnızca dinledin. Ağzından bir kâğıt kaçırdı.', 'k6_tayfun_dinle'],
    ['Tayfun’u Salih’in odasından kovdun.', 'k6_tayfun_kov'],
    ['Dehlizdeki yabancının peşine düştün; elinde keskisi kaldı.', 'k6_dehliz_kovala'],
    ['Dehlizdeki yabancıya “Orhan Bey” dedin. Döndü.', 'k6_dehliz_seslen'],
    ['Dehlizdeki yabancıyı bırakıp Nermin’in kapısını korudun.', 'k6_dehliz_kapi'],
    ['Dehlizin ortasındaki deliğin ardında sarnıç vardı. Duvarda: “LEMAN BURADA KALDI.”']],
  gorevler: [
    { id: 'g7_oda', ad: 'Kilitli oda', alt: 'Leman’ın yedi günü sahanlıktaki demir kapının ardında. Senedin yerini ondan öğren.',
      adimlar: [{ id: 'kapi', ad: 'Demir kapıyı aç' }, { id: 'defter', ad: 'Leman’ın defterini oku' }, { id: 'nis', ad: 'Merdiven nişine bak' },
        { id: 'hayri', ad: 'Bakkalı dinle' }, { id: 'ses', ad: 'Kızların sesinin çıktığı yeri bul' }], gerek: 3,
      odul: { not: 'İpucu: zarf boş. Asıl kâğıt, kızların sesinin çıktığı yerde.' } }],
  nodes: {
  g7soguk: { set: 'mahzen', mood: 'gece', soguk: true, lines: [
    [N, 'Küçük, taş bir oda. Demir bir karyola, teneke bir maşrapa, duvarda yedi çentik.'],
    [N, 'Köşede yarım kalmış bir halı: ortasında iki basamaklı bir merdiven. Üçüncüsü hiç dokunmamış.'],
    [N, 'Elli beş yıldır kimse bu odaya girmedi. Birazdan sen gireceksin.']],
    next: 'g1' },

  g1: { set: 'iskele', mood: 'safak', bolum: 'Bölüm 7 · Kilitli Oda', on: ['feride', 'nermin'],
    tepki: [{ satir: 3, secenekler: [{ t: 'İki kere. Tamam.', y: 1, cevap: 'İki kere. Babası öyle öğretmiş.' }, { t: '(anahtarı sık)', y: 0 }, { t: 'Neden iki?', y: -1, cevap: 'Salih’e sor. Ben bilmem.' }] }],
    lines: [
    [N, 'Sabahın yedisi. Kayıkhaneden uzun bir iskele tahtasını dehlize taşıyorsunuz. Salih hastaneden telefonla yol tarif ediyor.'],
    [N, 'Tahtayı çöken taş yolun üstüne, kara suyun üstüne uzatıyorsun. Öbür ucu sahanlığa değiyor.'],
    [N, 'Telefonun hoparlöründe Salih’in sesi kısık: “Anahtar iki kere döner. Babam öyle yazmış.”'],
    ['feride', 'İki kere döner. Annemin dikiş kutusundan çıkan anahtar. Hâlâ inanamıyorum.'],
    [N, 'Nermin dehlizin ağzında duruyor. Ayağının dibinde su, gözü sahanlıktaki kapıda.'],
    [N, 'Elinde dün gece adamın bıraktığı keski var. Ucunda mavi toz.', 'k6_dehliz_kovala'],
    [N, 'Dün gece adam döndü. “Orhan Bey” dedin, döndü. Bugün onun bir adım önünde olmanız lazım.', 'k6_dehliz_seslen'],
    [N, 'Nermin dün gece kapısının önünde oturduğunu biliyor. Bu sabah ilk kez dehlize kadar seninle geldi.', 'k6_dehliz_kapi']],
    ipucu: 'Bu kapıyı ilk kim geçerse, içerdekini ilk o görecek.',
    choices: [
      { t: 'Feride önden geçsin. Annesinin odası.', to: 'g1b', set: 'feride_once', guven: { feride: +1 } },
      { t: 'Nermin önden geçsin. Halasının odası.', to: 'g1b', set: 'nermin_once', guven: { nermin: +1 } },
      { t: 'Sen önden geç, tahtayı tut.', to: 'g1b', set: 'sen_once' }] },

  g1b: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'], delil: 'bos_zarf', adim: 'g7_oda.kapi', lines: [
    [N, 'Feride tahtanın üstünde iki adımda bir duruyor. Sahanlığa varınca anahtarı kilide sokuyor; bir kere, iki kere.', 'feride_once'],
    [N, 'Nermin tahtaya basmadan önce suya bakıyor. Sonra hiç durmadan yürüyor; otuz yıl merdiven atlayan ayaklar bir tahtadan korkmuyor.', 'nermin_once'],
    [N, 'Tahta ayağının altında esniyor. Sahanlığa varınca anahtarı iki kere çeviriyorsun.', 'sen_once'],
    [N, 'Kapının hemen içinde, duvarın nişinde mühürlü eski bir zarf duruyor. Mühürde bir S harfi var.'],
    [N, 'Zarfın ağzı yeni bir bıçakla, düzgünce kesilmiş. İçi boş. Kesiğin kenarında mavi bir parmak izi.'],
    [N, 'Nişin önündeki tozda balık kılçığı desenli bir taban izi var. Ökçenin önünde küçük bir çentik.'],
    ['feride', 'Biri buraya bizden önce gelmiş. Ama nasıl? Yol çökmüş.']],
    ipucu: 'Bu boş zarf bir yanlış iz olabilir. Ya da bir başlangıç.',
    choices: [
      { t: 'Kesiğe yakından bak.', to: 'g2', set: 'kesigi_inceledi', adim: 'g7_oda.nis', guven: { sir: +1 } },
      { t: 'Tozdaki izleri takip et.', to: 'g2', set: 'izleri_aradi', adim: 'g7_oda.nis', guven: { sir: +1 } },
      { t: 'Feride’nin omzuna dokun. “Önce odaya bakalım.”', to: 'g2', set: 'feride_teselli', guven: { feride: +1 } }] },

  g2: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'],
    lines: [
    [N, 'Kesik bir maket bıçağının. Zarfı açan biri aceleyle değil, sakin sakin kesmiş; içinde bir şey bulacağından emin.', 'kesigi_inceledi'],
    [N, 'İzler sahanlığın kenarında suya iniyor. Adam yüzerek gelmiş. Dönerken zarfı boş bırakmış.', 'izleri_aradi'],
    [N, 'Feride başını sallıyor. Elini omzundan çekmiyor.', 'feride_teselli'],
    [N, 'Oda küçük ve soğuk. Demir bir karyola, teneke bir maşrapa, köşede küçük bir dokuma tezgâhı.'],
    ['feride', 'Annem burada mı kaldı? Yedi gün?'],
    [N, 'Tezgâhta yarım bir halı var: iki basamaklı bir merdiven. Duvarda yedi çentik, yanında kömürle çizilmiş bir kayık ve içinde iki çöp adam.'],
    [N, 'Karyolanın altında, bir teneke kutunun içinde mavi kapaklı bir okul defteri. Kapağında: “Leman. 1971.”']],
    ipucu: 'Bu defteri kim okursa, Leman’ın sesini ilk o duyacak.',
    choices: [
      { t: 'Defteri Feride’ye ver. Annesinin sesi.', to: 'g3', set: 'feride_okudu', delil: 'leman_defteri', adim: 'g7_oda.defter', guven: { iz: +1, feride: +1 } },
      { t: 'Defteri Nermin’e ver. Halasının sesi.', to: 'g3', set: 'nermin_okudu', delil: 'leman_defteri', adim: 'g7_oda.defter', guven: { iz: +1, nermin: +1 } },
      { t: 'Defteri sen yüksek sesle oku.', to: 'g3', set: 'sen_okudun', delil: 'leman_defteri', adim: 'g7_oda.defter', guven: { iz: +1 } }] },

  g3: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'], lines: [
    [N, 'Feride defteri açıyor. Annesinin on yedi yaşındaki el yazısı. Sesi ilk satırda kırılıyor, sonra düzeliyor.', 'feride_okudu'],
    [N, 'Nermin defteri mumun yanına tutuyor. Halasını hiç tanımadı; ilk kez sesini duyuyor.', 'nermin_okudu'],
    [N, 'Defteri açıp okumaya başlıyorsun. Mahzende sesin taşlara çarpıp geri dönüyor.', 'sen_okudun'],
    [N, '“14 Kasım. Necdet ağabeyim kapıyı kilitledi. Payını bana yaz, dedi. Yazmam. Annem yazdı: bu ev kızlarındır.”'],
    [N, '“15 Kasım. Tezgâhı geçen yaz serin diye buraya indirmiştim. İyi ki. Annemin öğrettiği gibi yirmi bir kere vuruyorum. İsmail duysun.”'],
    [N, '“18 Kasım. Senet bende. Zarfı merdivenin nişine koydum, bulan boş bulsun.” “20 Kasım. Duvara adımı yazdım. Kaldım. Ölmedim.”'],
    [N, '“21 Kasım. Yedinci gece. Basamağa bir not bıraktım: basmazsan gelmediğini söylersin, basarsan geldiğini.”']],
    next: 'g3b' },

  g3b: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'],
    tepki: [{ satir: 2, secenekler: [{ t: 'Sana yazmış.', y: 1, cevap: 'Bana. Kırk yıl önce. Bana.' }, { t: '(Feride’ye sarıl)', y: 0 }, { t: 'Belki başkasına.', y: -1, cevap: 'Hayır. Bana.' }] }],
    lines: [
    [N, 'Son sayfa başka bir mürekkeple, yıllar sonra yazılmış. El aynı, ama daha yaşlı.'],
    [N, '“Asıl kâğıdı kızların sesinin çıktığı yere koydum. Zarfı bulan boş bulsun. Bu defteri bulan kızımsa: açma demiştim. Açtın. Aferin. L.”'],
    ['feride', 'Açma. Ama atma da. Dikiş kutusundaki not. Annem bunu yazdı.'],
    ['nermin', 'Kızların sesinin çıktığı yer. Biz bu evde hiç bağırmadık. Sesimiz neredeydi?'],
    [N, 'Feride defteri göğsüne bastırıyor. Nermin ilk kez Feride’nin eline dokunuyor.', 'k5_feride_soyle'],
    [N, 'Nermin ve Feride yan yana oturmuş, defterin aynı satırına bakıyor. Önceki gece tanıştılar; bu sabah aynı kadının kızları gibi oturuyorlar.', 'k5_feride_nermin'],
    [N, 'Feride bir şey anlamaya çalışıyor: annesinin el yazısı, bu oda, bu kapı. Sana bakıyor; bir şey bildiğini biliyor.', 'k5_feride_bekle'],
    ['feride', 'Söyle artık. Annem Leman mıydı?', 'k5_feride_bekle'],
    [N, 'Mum sönmek üzere. Sahanlıktan suya bir damla düşüyor; ses kubbede uzun uzun dolaşıyor.']],
    ipucu: 'Bu odadan bir şey götürebilirsin: bir kopya, bir cevap ya da iki kadının arasındaki sessizlik.',
    choices: [
      { t: 'Defterin her sayfasının fotoğrafını çek.', to: 'g3c', set: 'defter_foto', guven: { iz: +1 } },
      { t: '“Evet Feride. Annen Leman’dı.”', to: 'g3c', set: 'feride_ogrendi7', if: 'k5_feride_bekle', guven: { feride: +1 } },
      { t: 'Bir şey söyleme. İkisini baş başa bırak, tahtanın başında bekle.', to: 'g3c', set: 'bas_basa', guven: { feride: +1, nermin: +1 } }] },

  g3c: { set: 'mahzen', mood: 'gece', on: ['feride', 'nermin'], lines: [
    [N, 'Telefonun ışığında sayfaları tek tek çekiyorsun. Elli beş yıllık mürekkep ekranda bile titrek.', 'defter_foto'],
    [N, 'Feride gözlerini kapatıyor. “Biliyordum” diyor. “Halıyı gördüğüm gün biliyordum. Duymam lazımdı.”', 'feride_ogrendi7'],
    [N, 'Tahtanın başında bekliyorsun. Arkanda iki kadının fısıltısı. Bir ara biri gülüyor; hangisi, anlamıyorsun.', 'bas_basa'],
    ['nermin', 'Halam yedi gün burada kaldı, ben otuz yıl. Ona bir hafta yetmiş, bana yetmedi.'],
    ['feride', 'Annem çıktı ama hiç çıkmadı. Her on dört kasım pencerede saydı. Sen içeride saydın, o dışarıda.'],
    [N, 'Sahanlıktan çıkarken Nermin duvardaki yedi çentiğe elini koyuyor. Sonra iskele tahtasına basıp hiç durmadan yürüyor.']],
    next: 'g7hali' },
  // Eklenen sahne (gizem): Leman'ın yarım halısı.
  g7hali: { set: 'mahzen', mood: 'gece', on: [], soru: 'Yarım halıyı ne yapacaksın?', lines: [
    [N, 'Odadan en son sen çıkıyorsun. Kapıyı çekerken tezgâhtaki yarım halı gözüne takılıyor.'],
    [N, 'İki basamaklı merdivenin üstünde, üçüncü basamağın yeri boş bırakılmış. Çözgü ipleri gergin; biri tamamlasın diye beklemiş gibi.'],
    [N, 'Halının alt köşesinde, düğümlerin arasında bir harf seçiliyor: L. Yanında daha küçük bir harf daha: F.'],
    [N, 'Tahtanın öbür ucundan Feride sesleniyor: “Geliyor musun?”']],
    ipucu: 'Elli beş yıl bekleyen bir iş bir gün daha bekleyebilir. Ya da beklemez.',
    choices: [
      { t: 'Halıyı tezgâhtan dikkatle çöz, koluna al.', to: 'g7hali2', set: 'g7_hali' },
      { t: 'Dokunma. Kapıyı kapat, oda olduğu gibi kalsın.', to: 'g7hali2', set: 'g7_birak' }] },
  g7hali2: { set: 'iskele', on: ['feride', 'nermin'], lines: [
    [N, 'Kayıkhanede halıyı açınca Feride köşedeki küçük harfi görüyor. F. Elini ağzına götürüyor; o yıl daha doğmamıştı bile.', 'g7_hali'],
    ['nermin', 'Halam buraya sonra da gelmiş, defterin son sayfası gibi. Kızının harfini sonradan dokumuş. Üçüncü basamağı ona bırakmış.', 'g7_hali'],
    [N, 'Kapıyı kapatıyorsun. Anahtar iki kere dönüyor. Arkada bir yarım halı, bir yarım merdiven kalıyor.', 'g7_birak'],
    ['nermin', 'İyi yaptın. Bazı işler yerinde bitmeli. Bir gün ben inip bitiririm.', 'g7_birak']],
    next: 'g7kahvalti' },
  // Eklenen sahne (gündelik): otuz yıl sonra ilk yumurta.
  g7kahvalti: { set: 'yali', bolum: 'Kahvaltı', on: ['nermin', 'feride'], soru: 'Nermin’e ne pişireceksin?', lines: [
    [N, 'Yalının mutfağında üçünüz. Feride dolabı açıyor: yumurta, domates, biber, bir de Salih’in tenceresi.'],
    ['nermin', 'Otuz yıldır tepsiden ne gelirse onu yedim. Mercimek, ekmek, bazen bir elma. Hiç seçmedim.'],
    [N, 'Nermin mutfak masasına oturuyor. Çatalı eline alıp bakıyor, sonra bırakıyor. Pencereden giren gün ışığına gözlerini kısıyor.'],
    [N, 'Feride kalkıp perdeyi yarıya kadar çekiyor. Hiçbir şey sormadan.']],
    ipucu: 'Otuz yıl hep aynı tepsi. Bugün bir şey değişebilir, ya da hiç değişmemesi iyi gelebilir.',
    choices: [
      { t: 'Menemen yap. Bol domatesli.', to: 'g7kahvalti2', set: 'g7_menemen' },
      { t: 'Salih’in çorbasını ısıt, tepsiye koy.', to: 'g7kahvalti2', set: 'g7_corba' }] },
  g7kahvalti2: { set: 'yali', on: ['nermin', 'feride'], lines: [
    [N, 'Nermin ilk lokmayı ağzında uzun uzun tutuyor. Gözleri doluyor. “Yumurta” diyor. “Unutmuşum.”', 'g7_menemen'],
    [N, 'Feride ekmeği tavaya batırıp Nermin’e uzatıyor. Nermin bir an duraksıyor, sonra alıyor. Bir kere de kendisi batırıyor.', 'g7_menemen'],
    [N, 'Nermin tepsiyi görünce gülümsüyor. Masada değil, tepsinin üstünde yiyor; eski alışkanlık.', 'g7_corba'],
    ['nermin', 'Salih’in çorbası. Hastanede olsa da evde. İyi geldi.', 'g7_corba']],
    next: 'g3d' },

  g3d: { set: 'bahce', bolum: 'Sabah', on: [], lines: [
    [N, 'Bahçeye çıkınca telefonun titriyor. Salih hastaneden arıyor; sesi dünden güçlü.'],
    [N, '“Odayı açtınız mı?” diyor. “Babam o odaya yedi gün ekmek attı. Izgaranın arasından. Hiç anlatmadı bana.”'],
    [N, '“Tayfun Bey sabah yine aradı. Defteri sordu. Ben de “hangi defter” dedim. Kapattı.”', 'k6_tayfun_tehdit'],
    [N, '“Tayfun Bey dün çıkarken kapıda bir şey söyledi: “kâğıt evin içinde.” Ben duymamış gibi yaptım.”', 'k6_tayfun_dinle'],
    [N, '“Krizantemler çöpte duruyor hâlâ. Hemşire atmaya kıyamamış. Ben de bakıyorum, gülüyorum.”', 'k6_tayfun_kov'],
    [N, '“Yarın taburcu olurum. Ben gelene kadar Nermin Hanım’ı yalnız bırakma.”']],
    ipucu: 'Salih hastanede, aklı yalıda. Ona ne kadarını anlatacağın, onu nasıl dinlendireceğini değiştirir.',
    choices: [
      { t: 'Odayı, defteri, kireçle yazılmış adı anlat.', to: 'g4', set: 'salihe_anlat7', guven: { salih: +1 } },
      { t: '“Her şey yolunda. Sen dinlen.”', to: 'g4', set: 'salihe_yalan7' },
      { t: 'Telefonu Nermin’e uzat.', to: 'g4', set: 'salih_nermin7', guven: { salih: +1, nermin: +1 } }] },

  g4: { set: 'yali', bolum: 'Öğle', on: ['kerem'], soru: 'Kerem’e ne diyeceksin?', delil: 'kerem_mesaji', lines: [
    [N, 'Anlatıyorsun. Salih bir süre susuyor, sonra “kireçle” diyor, “adını yazmış.” Sesi kırılıyor.', 'salihe_anlat7'],
    [N, '“Yolunda” diyorsun. Salih inanmıyor ama “peki” diyor. Peki, Salih’in otuz yıldır en sık kullandığı kelime.', 'salihe_yalan7'],
    [N, 'Nermin telefonu alıyor. “Halamın odası” diyor yalnızca. Salih’in hıçkırığını telefonun öbür ucunda duyuyorsun.', 'salih_nermin7'],
    [N, 'Öğlen Kerem salona giriyor. Telefonunu masaya bırakıp elleriyle yüzünü kapatıyor.'],
    ['kerem', 'Sana bir şey göstermem lazım. Daha önce göstermem lazımdı.'],
    [N, 'Telefonda Tayfun’dan Kerem’e eski mesajlar. İlk haftadan: “Kutuyu ve tepsiyi anlattığın için sağ ol. Aramızda.”'],
    ['kerem', 'İlk hafta bir yemekte ağzımdan kaçtı. Bekçi her sabah tepsi indiriyor, basamağın altında bir kutu var. Ne olduğunu bilmiyordum. Şaka gibi anlattım.'],
    ['kerem', 'Mektubu ona söylemedim. Yemin ederim. Bak, mesajlarda yok.', 'k2_mektup_kerem'],
    ['kerem', 'Sen bana Nermin Hanım’ı söylediğin günden beri ona tek kelime yazmadım. Bak, son mesajım geçen pazar.', 'k3_tapu_dur'],
    [N, 'En son mesaj dün geceden, Tayfun’dan: “Bekçi defteri biliyor. Hızlan.” Orhan’a yazılmış olmalı ama Kerem’e gelmiş; yanlış kişiye gitmiş.', 'k6_tayfun_tehdit'],
    ['kerem', 'Basamağa basan adam... Benim yüzümden mi geldi?']],
    ipucu: 'Kerem’i affedersen yanında kalır. Soğuk durursan yalnız kalır. Onu kullanırsan Tayfun’a bir gözün olur.',
    choices: [
      { t: '“Senin yüzünden değil. Ama artık bizim yanımızdasın.”', to: 'g4b', set: 'k7_kerem_affet', guven: { kerem: +1 },
        buyuk: 'Kerem’i affettin.' },
      { t: '“Güvenimi bir kere kaybettin, Kerem.”', to: 'g4b', set: 'k7_kerem_soguk', guven: { kerem: -2 },
        buyuk: 'Kerem’e güvenmediğini söyledin.' },
      { t: '“Tayfun’a yazmaya devam et. Ama ne yazacağını ben söyleyeceğim.”', to: 'g4b', set: 'k7_kerem_ajan', guven: { sir: +1 },
        buyuk: 'Kerem’i Tayfun’a karşı kullanmaya karar verdin.' }] },

  g4b: { set: 'yali', on: ['kerem'], lines: [
    [N, 'Kerem başını kaldırıyor. Gözleri kıpkırmızı. Bir şey diyemiyor, yalnızca başını sallıyor.', 'k7_kerem_affet'],
    ['kerem', 'Bizim. Yine o kelime. Tamam. Ne lazımsa.', 'k7_kerem_affet'],
    [N, 'Kerem telefonunu cebine koyuyor. Ceketini alıyor, kapıda bir an duruyor, dönmüyor.', 'k7_kerem_soguk'],
    ['kerem', 'Haklısın. Ben de kendime güvenmiyorum zaten.', 'k7_kerem_soguk'],
    [N, 'Kerem telefonu yeniden açıyor. Elleri titriyor ama başparmağı hazır.', 'k7_kerem_ajan'],
    ['kerem', 'Ne yazayım? Söyle. Bu sefer düşünerek yazacağım.', 'k7_kerem_ajan'],
    [N, '“Bekçi bir şey bulamadı, moralleri bozuk” yazdırıyorsun. Gönder tuşuna basarken Kerem’in parmağı bir saniye duruyor.', 'k7_kerem_ajan'],
    [N, 'Pencereden Feride’nin evine bakıyorsun. Perdeler kapalı. Feride sabahtan beri yalıda; evi boş.']],
    next: 'g4c' },

  g4c: { set: 'yali', bolum: 'Öğleden sonra', on: ['feride', 'nermin'],
    tepki: [{ satir: 1, secenekler: [{ t: 'Çal, dinliyoruz.', y: 1, cevap: 'Dinleyin. Ama gülmeyin.' }, { t: '(kapıda dur)', y: 0 }, { t: 'Gündüz gündüz mü?', y: -1, cevap: 'Gündüz de çalınır. Annem öyle derdi.' }] }],
    lines: [
    [N, 'Öğleden sonra salonda Feride piyanonun başında. Nermin arkasında duruyor; ilk kez gündüz, ilk kez bu salonda biriyle.'],
    ['feride', 'Şarkıyı birlikte çalalım mı? Sen bana öğretmiştin. Ben unutmadım.'],
    [N, 'Nermin taburenin ucuna oturuyor. İki çift el tuşların üstünde; biri otuz yıldır dokuyan, biri otuz yıldır çeviri yazan.'],
    [N, 'Çalıyorlar. Son notaya gelince ikisi de aynı anda sessiz tuşa basıyor. Ses yok. Aşağıda, mahzende, tel geriliyor.'],
    ['nermin', 'Bu notayı halam yazmış. Şimdi anlıyorum. Bu nota hiçbirimizin değildi. Kâğıdındı.']],
    ipucu: 'İki kuzen bir şarkıda buluştu. Bu ana katılmak da, uzaktan bakmak da bir şey söyler.',
    choices: [
      { t: 'Alkışla.', to: 'g5', set: 'alkis7', guven: { feride: +1 } },
      { t: 'Sessizce çık, onları yalnız bırak.', to: 'g5', set: 'cik7', guven: { feride: +1, nermin: +1 } },
      { t: '“Bir daha çalın. Ben piyanonun içine bakacağım.”', to: 'g5', set: 'icine_bak7', guven: { iz: +1 } }] },

  g5: { set: 'yali', on: ['feride', 'nermin'], lines: [
    [N, 'Feride kızarıyor, Nermin gülüyor. Alkış bu salonda tuhaf yankılanıyor; ikisi de ellerini tuşlardan çekmiyor.', 'alkis7'],
    [N, 'Kapıdan çıkarken arkandan şarkının baştan başladığını duyuyorsun. Bu kez daha yavaş.', 'cik7'],
    [N, 'Şarkı yeniden çalarken piyanonun içine bakıyorsun. Son notada çekiç kalkıyor ve levhanın kenarında ince bir boşluk açılıp kapanıyor.', 'icine_bak7']],
    next: 'g5k' },

  g5k: { set: 'kuzguncuk', mood: 'kuzguncuk', bolum: 'Bakkal', on: [], lines: [
    [N, 'İkindi vakti Kuzguncuk’un dar yokuşunda, kırk yıllık bir bakkal. Bakkal Hayri gazetesini katlayıp gözlüğünü indiriyor.'],
    [N, '“Sevim Hanım mı?” diyor. “Seksen yılıydı. Rıza’yla kayıkla geldiler, Çengelköy’den. Saçı kısacıktı. Bir yıl kimseyle konuşmadı.”'],
    [N, '“İlk sözü bana oldu. Bir demet lavanta istedi. Sonra her on dört kasım, bir demet lavanta. Ölene kadar.”'],
    [N, 'Hayri veresiye defterini açıyor. “Bu hafta bir adam Feride Hanım’ın evini sordu. O. Tekin diye yazdım. Sonra kapısının önünde eğilip kilide baktı; ayakkabısını bağlıyor sandım.”']],
    ipucu: 'Hayri her şeyi bilir ama sorulmadıkça söylemez.',
    choices: [
      { t: 'Bir demet lavanta al.', to: 'g5b', set: 'lavanta_aldi', adim: 'g7_oda.hayri', guven: { feride: +1, nermin: +1 } },
      { t: '“O. Tekin ne zaman geldi? Saat kaçta?”', to: 'g5b', set: 'orhani_sordu7', adim: 'g7_oda.hayri', guven: { sir: +1 } },
      { t: 'Feride’yi ara, evine baksın.', to: 'g5b', set: 'feride_ara7', guven: { feride: +1 } }] },

  g5b: { set: 'kuzguncuk', mood: 'kuzguncuk', on: ['orhan'],
    lines: [
    [N, 'Hayri lavantayı gazeteye sarıyor. “Sevim Hanım da böyle alırdı” diyor. “Hiç pazarlık etmezdi.”', 'lavanta_aldi'],
    [N, 'Hayri defteri parmağıyla tarıyor. “Salı öğlen. Çarşamba gece. Bir de bu sabah, erkenden.”', 'orhani_sordu7'],
    [N, 'Feride telefonu açmıyor. Yalıdan çıkmadığını biliyorsun ama yine de kalbin hızlanıyor.', 'feride_ara7'],
    [N, 'Bakkaldan çıkınca yokuşta Orhan’ı görüyorsun. Eski bir evin kapı tokmağının fotoğrafını çekiyor.'],
    ['orhan', 'Ah, siz! Kuzguncuk’un tokmaklarını arşivliyorum. Bir kitap hazırlıyorum.'],
    [N, 'Cipinin bagajı açık. İçinde katlanmış, lacivert bir yağmurluk var; hâlâ ıslak.'],
    [N, 'Ayakkabıları yine lacivert güverte ayakkabıları. Ökçenin önünde küçük bir çentik görüyor musun, emin değilsin.']],
    next: 'g7borc' },
  // Eklenen sahne (yan karakter): Sevim Hanım'ın veresiye borcu.
  g7borc: { set: 'kuzguncuk', mood: 'kuzguncuk', on: [], soru: 'Hayri’nin defterindeki borcu ne yapacaksın?', lines: [
    [N, 'Orhan gidince Hayri bakkalın kapısından sesleniyor. Elinde veresiye defteri.'],
    [N, 'Sevim Hanım’ın son lavantası on dokuz yıl önce alınmış, parası hiç ödenmemiş. Ertesi hafta ölmüş. Hayri sayfayı yırtmaya kıyamamış.'],
    [N, 'Feride’ye söylemek istememiş; utanır diye. Ama defter eskidi, sayfa dökülüyor.'],
    [N, 'Hayri gözlüğünü alnına itip sana bakıyor. Bir yabancıya bu kadarını anlattığına kendi de şaşırmış.']],
    ipucu: 'Küçük bir borç bazen büyük bir imzayı saklar.',
    choices: [
      { t: 'Cüzdanını çıkar: “Ben kapatayım.”', to: 'g7borc2', set: 'g7_borc' },
      { t: '“Feride’ye kendiniz söyleyin. Annesinin borcu.”', to: 'g7borc2', set: 'g7_soyle' }] },
  g7borc2: { set: 'kuzguncuk', mood: 'kuzguncuk', on: [], lines: [
    [N, 'Hayri parayı almıyor ama sayfayı yırtıp sana veriyor. Satırın sonunda Sevim Hanım’ın imzası var.', 'g7_borc'],
    [N, 'İmza bir L ile başlamış; sonra L’nin üstüne bastırılarak bir S çizilmiş. Elli yıllık bir el, son bir kere şaşırmış.', 'g7_borc'],
    [N, 'Hayri defteri kapatıp başını sallıyor. “Söylerim” diyor. “Lavantayla birlikte söylerim. Sevim Hanım öyle severdi.”', 'g7_soyle'],
    [N, 'Defterin kenarından sararmış bir sayfa ucu görünüyor. Altındaki imzanın ilk harfi bir L’ye benziyor; üstü bastırılarak düzeltilmiş.', 'g7_soyle'],
    [N, 'Yokuşun başında akşam ezanı okunuyor. Yalıya dönmen lazım; Feride ile Nermin salonda yapayalnız.'],
    [N, 'Yokuşun dibinde Orhan’ın cipi hâlâ duruyor. Motoru çalışıyor, farları sönük, içinde kimse yok gibi.']],
    next: 'g6' },

  // Mini oyun (kanıt): kızların sesinin çıktığı yer.
  g6: { set: 'yali', mood: 'gece', bolum: 'Akşam', on: ['nermin', 'feride'], lines: [
    [N, 'Akşam salonda Nermin, Feride ve sen piyanonun başındasınız. Leman’ın defteri piyanonun üstünde açık.'],
    ['nermin', 'Kızların sesinin çıktığı yer. Annem bağırmazdı. Ben bağırmam. Feride bağırmaz.'],
    ['feride', 'Ama annem şarkı söylerdi. Bana bu şarkıyı Nermin öğretti, Nermin’e annem öğretmiş olmalı.']],
    ipucu: 'Bu evde kızlar bağırmaz. Ama bir şarkıları var.',
    oyun: { tur: 'kanit', kim: 'nermin', soru: 'Kızların sesinin çıktığı yer neresi?', esyalar: [
      { id: 'piyano', ad: 'Piyano', t: 'Ortadaki tuşu ses vermeyen, kimsenin çalmadığı siyah piyano.', sonuc: 'dogru', tepki: 'Nermin piyanoya bakıyor. “Şarkı. Şarkı hep o tuşla biter. O nota benim değil, derdim.”' },
      { id: 'zil', ad: 'Basamaktaki zil', t: 'Üçüncü basamağın altındaki tel ve zil.', sonuc: 'yanlis', tepki: 'Nermin başını sallıyor. “Zil gelmek demek. Ses değil.”' },
      { id: 'tezgah', ad: 'Dokuma tezgâhı', t: 'Yirmi bir vuruşun tezgâhı.', sonuc: 'yanlis', tepki: 'Feride tezgâhı düşünüyor. “Vuruş bir sayı. Şarkı değil.”' }],
      sonucMetni: { dogru: 'Üçünüz de piyanoya bakıyorsunuz.', yanlis: 'Nermin defterin satırını bir daha okuyor.' } },
    choices: [
      { t: 'Piyanoyu buldun.', to: 'g6b', sonuc: 'dogru', set: 'piyano_tahmin', adim: 'g7_oda.ses', guven: { iz: +1 } },
      { t: 'Bir süre düşündün.', to: 'g6b', set: 'piyano_gec' }] },

  g6b: { set: 'yali', mood: 'gece', on: ['nermin', 'feride'], lines: [
    [N, 'Piyanonun kapağını kaldırıyorsun. Sessiz tuşun çekici, ince paslı tel, oluk.', 'piyano_tahmin'],
    [N, 'Feride şarkıyı baştan çalıyor. Son notada parmağı yine sessiz tuşa iniyor. Ses yok. Nermin piyanonun içine eğiliyor.', 'piyano_gec'],
    [N, 'Fenerle bakınca çekicin rayında, tozun altında küçük pirinç bir levha görüyorsun. Üstüne kazınmış: “S.H. 1951.”'],
    [N, 'Levhanın kenarından piyanonun içine, oradan aşağıya bir tel gidiyor. Aynı tel; üçüncü basamağa, mahzene.'],
    ['nermin', 'Saadet Hanım. Büyük annem. Kâğıdı alacak olan aşağıdaki kız olmalı. Teli aşağıdan çekmek lazım.'],
    [N, 'Levhaya yukarıdan dokunuyorsun. Kıpırdamıyor. Bir yayın gerildiğini hissediyorsun; zorlarsan kırılacak.'],
    [N, 'O sırada Feride’nin telefonu çalıyor. Ekranda komşusunun adı. Feride açıyor ve yüzü bembeyaz oluyor.']],
    ipucu: 'Birini yalnız bırakmak, birini korumak ya da bir kanıtı saklamak. Bu gece hepsine yetişemezsin.',
    choices: [
      { t: 'Feride’yle birlikte evine koş.', to: 'g8', set: 'feride_kos7', guven: { feride: +1 } },
      { t: 'Önce Nermin’i aşağı indir, sürgüyü çektir.', to: 'g8', set: 'nermin_indir7', guven: { nermin: +1 } },
      { t: 'Leman’ın defterini piyanonun içine sakla, sonra koş.', to: 'g8', set: 'defter_piyano', guven: { iz: +1 } }] },

  g8: { set: 'kuzguncuk_oda', mood: 'gergin', on: ['feride'], soru: 'Polise gidecek misiniz?', lines: [
    [N, 'Feride’yle duvarın üstünden atlıyorsunuz. Feride bir kere tökezliyor, elini tutuyorsun.', 'feride_kos7'],
    [N, 'Nermin’i kayıkhane yolundan indirip sürgüyü çektiriyorsun. Sonra koşuyorsun; Feride senden önce varmış.', 'nermin_indir7'],
    [N, 'Defteri piyanonun tellerinin arasına, levhanın yanına bırakıp kapağı kapatıyorsun. Sonra koşuyorsun.', 'defter_piyano'],
    [N, 'Feride’nin evinin kapısı aralık. Kilidin etrafında ince çizikler var. İçeride çekmeceler açık, kâğıtlar yerde.'],
    [N, 'Annesinin odasında Çengelköy kutusu boş. Leman’ın fotoğrafları, annesinin nüfus kâğıdının fotokopisi yok.'],
    [N, 'Aynanın ortasına mavi tebeşirle bir daire çizilmiş.'],
    [N, 'Dün gece dehlizde adını duyan adam acele etmiş; kilidi kırmamış ama çizmiş.', 'k6_dehliz_seslen'],
    [N, 'Defter yanmadı ama fotoğraflar gitti. “Defterler yanar” demişti.', 'k6_tayfun_tehdit'],
    ['feride', 'Annemin fotoğrafları. Bende kalan her şey.'],
    ['feride', 'Polisi arayacağım. Bu sefer biri bir şey yapsın.']],
    ipucu: 'Polis gelirse Feride’nin evine bakar. Sonra yalıya da bakar. Mahzene de.',
    choices: [
      { t: '“Ara. Ben de yanındayım.”', to: 'g7komsu', set: 'k7_polis_git', guven: { feride: +1, nermin: -1 },
        buyuk: 'Feride’yle polise gittin.' },
      { t: '“Arama. Polis gelirse mahzene de iner. Nermin’i bulurlar.”', to: 'g7komsu', set: 'k7_polis_gitme', guven: { feride: -1, nermin: +1, saklama: +1 },
        buyuk: 'Feride’yi polisi aramaktan vazgeçirdin.' }] },
  // Eklenen sahne (tanık): üst kattaki komşu.
  g7komsu: { set: 'kuzguncuk_oda', mood: 'gergin', on: ['feride'], soru: 'Komşuyu dinleyecek misin?', lines: [
    [N, 'Kapıda Feride’yi arayan komşu beliriyor: üst katta oturan yaşlı bir terzi, elinde mezura, ayağında terlik.'],
    [N, 'Akşamüstü bir adam görmüş. Kapının önünde eğilmiş, ayakkabısını bağlıyormuş gibi yapmış. Sırtında lacivert bir yağmurluk.'],
    [N, 'Terzi konuşmak istiyor; sesi titriyor. Feride ise yerdeki kâğıtları toplamaya çoktan başlamış, elleri bir an bile durmuyor.']],
    ipucu: 'Bir tanık bir şey görür. Bir arkadaş ise ne gördüğünü taşır.',
    choices: [
      { t: 'Terziyi içeri al: “Ne gördünüz, her şeyi anlatın.”', to: 'g7komsu2', set: 'g7_terzi' },
      { t: 'Feride’nin yanına diz çök, kâğıtları birlikte topla.', to: 'g7komsu2', set: 'g7_kagit' }] },
  g7komsu2: { set: 'kuzguncuk_oda', mood: 'gergin', on: ['feride'], lines: [
    [N, 'Terzi mezurasını parmağına dolayıp anlatıyor: uzun boylu, keten gömlekli. Kulağında bir şey varmış, kalem gibi.', 'g7_terzi'],
    [N, 'Bir de giderken kaldırıma bir şey düşürmüş. Terzi önlüğünün cebinden çıkarıp veriyor: üstünde TERAS yazan küçük bir anahtarlık. Mavi bir yelken.', 'g7_terzi'],
    [N, 'Kâğıtları yerden toplayıp sıraya koyuyorsun. Faturalar, eski çeviri müsveddeleri, bir de Feride’nin çocukken çizdiği bir piyano resmi.', 'g7_kagit'],
    ['feride', 'Bunu almamışlar. Annem saklamış. Benim çizdiğim piyanoyu.', 'g7_kagit'],
    [N, 'Feride resmi katlayıp göğsüne bastırıyor. Ellerinin titremesi ilk kez biraz duruyor.', 'g7_kagit']],
    next: 'g8b' },

  g8b: { set: 'kuzguncuk_oda', mood: 'gergin', on: ['feride'], son: true, lines: [
    [N, 'Bir saat sonra iki polis Feride’nin evinde. Tutanak tutuyorlar, kilide bakıyorlar. Biri pencereden yalıya göz atıyor.', 'k7_polis_git'],
    [N, '“Yandaki yalı boş, değil mi?” diye soruyor. Feride bir an duraksıyor. “Bir bekçi var” diyor. Polis başını sallıyor, not alıyor.', 'k7_polis_git'],
    [N, 'Feride telefonu yavaşça indiriyor. Sana bakıyor; kızgın değil, yorgun.', 'k7_polis_gitme'],
    ['feride', 'Haklısın. Ama annemin fotoğrafları gitti ve kimseye söyleyemiyorum. Annem de böyle yaşadı, değil mi? Kimseye söyleyemeden.', 'k7_polis_gitme'],
    [N, 'Aynadaki mavi dairenin altında küçük bir sayı var, tebeşirle yazılmış: 14.'],
    [N, 'Feride bu gece yalıda kalacak. Salonda, piyanonun yanında, battaniyeyle.']],
    gelecek: 'Biri on dördüne kadar zaman veriyor. Senet piyanonun içinde, ama yalnızca aşağıdan açılıyor.' }
} };
