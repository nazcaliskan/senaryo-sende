import { bolum1 } from './bolum1.js';
import { bolum2, cast as cast2 } from './bolum2.js';
import { bolum3, cast as cast3 } from './bolum3.js';
import { sonlar } from './sonlar.js';
import { bolum4 } from './bolum4.js';
import { bolum5 } from './bolum5.js';
import { bolum6 } from './bolum6.js';
import { bolum7 } from './bolum7.js';
import { bolum8 } from './bolum8.js';
import { bolum9 } from './bolum9.js';
import { bolum10 } from './bolum10.js';

// Üçüncü Basamağa Basma · sezonluk dizi (10 bölüm; 4-10. bölümler ikinci hafta). Kanon ve karar omurgası: docs/GECE_KANON.md.
// 2026-12 yeniden yazım: her bölümde iki büyük karar (k<bölüm>_<konu>_<seçim>), sekiz son (sonlar.js, koşullar bolum10.js başında).
// Ölçerler: feride, kerem (kalp), salih, nermin (gizli güven, 2'den), iz (Leman/Nermin çizgisinin delilleri), sir (yabancının izi), 0'dan.
// Karakterler: salih, feride, kerem (1+), ses (2. bölüm: duvarın ardındaki ses), nermin (3+), tayfun, orhan, hamdi, nazan, zeynep.
export default { id: 'gece', ad: 'Üçüncü Basamağa Basma', tur: 'Gerilim', sure: 'sezonluk dizi · 10 bölüm', renk: '#7ad0c0', set: 'yali',
  ozet: 'Boş bir yalıya bir hafta göz kulak olacaksın; tek kural mahzene inmemek, ama her gece yarısı aşağıdan yirmi bir vuruş geliyor.',
  cast: { salih: { ad: 'Bekçi Salih', renk: 0x4a4032, sac: 0x9a948c, ek: ['biyik', 'sapka'] }, feride: { ad: 'Komşu Feride', renk: 0x3a5a7a, sac: 0x5a2d16, ek: ['uzun'] },
    kerem: { ad: 'Emlakçı Kerem', renk: 0x2f4a3a, sac: 0x2a1c14, ek: ['ceket', 'pantolon'] },
    nermin: { ad: 'Nermin', renk: 0x5a4a5e, sac: 0xdcd8d2, ek: ['uzun'] },
    tayfun: { ad: 'Tayfun Sabuncuzade', renk: 0x6a5a44, sac: 0x9a9a9a, ek: ['ceket', 'pantolon'] },
    orhan: { ad: 'Mimar Orhan', renk: 0x34485a, sac: 0x3a2a1a, ek: ['pantolon'] },
    hamdi: { ad: 'Halıcı Hamdi', renk: 0x5a3a2a, sac: 0xd0ccc4, ek: ['biyik', 'baston'] },
    nazan: { ad: 'Nazan Hanım', renk: 0x6a4a5a, sac: 0xb0a8a0, ek: ['topuz'] },
    zeynep: { ad: 'Avukat Zeynep', renk: 0x2a2a3a, sac: 0x1a1210, ek: ['ceket', 'pantolon'] } },
  // Gizli sayaçlar: iz, sir; kapı sayaçları basamak, kuzen, saklama (önceki bölümlerin kararları); 10. bölümün iç sayaçları
  // senet, dogru, suc, zorla, kapi_* (son bölümde yol testi durumları ölçerlerle ayırdığı için bayrak yerine sayaç).
  guven: { iz: 0, sir: 0, basamak: 0, kuzen: 0, saklama: 0, senet: 0, dogru: 0, suc: 0, zorla: 0,
    kapi_kayik: 0, kapi_kuzen: 0, kapi_deniz: 0, kapi_misafir: 0, kapi_basamak: 0, kapi_vapur: 0 },
  iliskiler: { feride: { ad: 'Feride' }, kerem: { ad: 'Kerem' } },
  deliller: {
    kupur: { ad: 'Eski gazete kupürü', t: 'On beş kasım: Nermin Sabuncuzade kayıp, en son mahzene inerken görülmüş. Arkasında kurşun kalemle: “Aramayın.”' },
    bardak: { ad: 'İki ıslak bardak', t: 'Yıllardır boş denen evin mutfağında yeni yıkanmış iki ince belli bardak; birinin dibinde kök boyası izi.' },
    piyano_teli: { ad: 'Piyanodaki tel', t: 'Ses vermeyen tuşun çekicine ince, paslı bir tel bağlı; tel döşemeden aşağı, mahzene iniyor.' },
    tebesir: { ad: 'Tebeşir çarpısı', t: 'Üçüncü basamağın çarpısı her gün yeniden çiziliyor. Altında beşerli çentikler var; tahtanın altı boş.' },
    tepsi: { ad: 'Bekçinin tepsisi', t: 'Salih her sabah mahzene tek kişilik bir tepsi indiriyor; üçüncü basamakta eğilip bir kâğıt bırakıp bir kâğıt alıyor.' },
    basamak_notu: { ad: 'Basamağın altındaki not', t: 'Üçüncü basamağın altında bir teneke kutu ve taze bir not: “Yeni gelen basmadı. İyi. Adı ne?” Basamağa bir tel bağlı.' },
    hali: { ad: 'Feride’nin halısı', t: 'Kapalıçarşı’dan alınmış, yünü yeni bir halı: köşesinde N düğümü, ortasında üçüncü basamağı beyaz bir merdiven. Halıyı çarşıya hep yaşlı, bıyıklı, şapkalı bir adam getiriyormuş.' },
    ifade: { ad: 'Salih’in ifadesi', t: '1996’da üç gün gözaltı. Tek cümle: “Onu mahzene ben indirdim. Kapıda ben bekledim. Ondan sonrasını kimseye söylemem.”' },
    tapu: { ad: 'Tapu ve gaiplik kararı', t: 'Yalı Nermin’in adına kayıtlı. Kuzenin açtığı davada gaiplik kararı çıktı; kişi sağ çıkarsa karar hükümsüz kalır. Dosyadaki 1996 sözleşmesinde Nermin’in imzası taklit.' },
    mektup: { ad: 'Salih’e mektup', t: '“Babam imzamı taklit etti. Beni bulamazlarsa satamazlar. Bir hafta. Tepsiyi unutma. Üçüncüye basma. N.” Köşesinde Salih’in büyük harfleri: BİR HAFTA DEMİŞTİN.' },
    ayak_izi: { ad: 'Çiydeki izler', t: 'Gecenin üçünde kayıkhaneden gül ağacına gidip dönen küçük, çıplak ayak izleri; gülün dibinde bir tutam lavanta.' },
    banka: { ad: 'Salih’in banka cüzdanı', t: 'Otuz yıldır her mevsim bir halıcıdan para yatırılmış; aynı gün hepsi Nermin Sabuncuzade adına, 1995’te açılmış bir hesaba aktarılmış.' },
    surgu: { ad: 'İçeriden sürgü', t: 'Mahzenin arka duvarındaki gizli kapının bu yüzünde kilit de kulp da yok; aralıktan görünen pirinç sürgü öbür taraftan çekiliyor.' },
    dugum_defteri: { ad: 'Düğüm defteri', t: 'Otuz yılın her günü için bir çentik, her halı için bir sayfa. Her sıranın sonunda kirkitle yirmi bir vuruş; her gecenin sonunda bir nota.' },
    // Sezon delilleri (4-10. bölüm)
    yabanci_iz: { ad: 'Basamaktaki yabancı iz', t: 'Herkes salondayken üçüncü basamağa basılmış: tabanı tuzla beyazlamış büyük bir erkek ayakkabısı. Yanında yeni bir tebeşir dairesi; iz kayıkhane dehlizine gidiyor.' },
    serh: { ad: 'Tapudaki şerh', t: '1951: “Saadet Hanım vasiyeti gereğince taşınmaz kız evlatta kalır; erkek evlat oturur, tasarruf edemez.” Vasiyetin aslı dosyada yok.' },
    l_notu: { ad: 'Çift dipteki not', t: 'Basamağın altındaki kutunun çift dibinden, 1971: “İsmail, gidiyorum. Senet sarnıçta. Kızlara basamağı öğret. L.”' },
    aceleci_vurus: { ad: 'Aceleci vuruşlar', t: 'Nermin yanındayken de yirmi bir vuruş geldi. Arası eşit değil, aceleci; bahçenin altından. Biri onun sesini taklit ederek bir şeyi örtüyor.' },
    plan: { ad: 'Mimarın planı', t: 'Orhan’ın röleve planında kuru havuzun altında bir oda çizili. Bu oda hiçbir resmî plana, hiçbir tapuya işlenmemiş.' },
    l_dugumu: { ad: 'L düğümlü halı', t: 'Hamdi’nin hiç satmadığı 1970’lerden bir halı: köşesinde L düğümü, ortasında beyaz üçüncü basamaklı merdiven. Getiren: Kuzguncuklu Sevim Hanım.' },
    tehdit_notu: { ad: 'Kutudaki tehdit', t: 'Kutuya teknik, köşeli büyük harflerle bırakılmış: “KIZI YUKARI ÇIKARIRSANIZ SARNIÇ ONU GERİ ALIR.” Salih’in harflerine benzemiyor.' },
    bahcivan_defteri: { ad: 'Bahçıvan İsmail’in defteri', t: '14-21 Kasım 1971: “Küçük hanım sarnıçta. Necdet Bey kapağı kilitledi.” “Yedinci gece çıkardım. Kayıkla Çengelköy’e. Kimse bilmeyecek.”' },
    mavi_tebesir: { ad: 'Mavi tebeşir', t: 'Basamaktaki daire beyaz değil, mavi: marangoz ipi tebeşiri. Salih’in kutusunda yalnızca beyaz tebeşir var.' },
    leman_defteri: { ad: 'Leman’ın defteri', t: 'Sarnıçtaki 1971 defteri: Necdet’in kilidi, yedi gün, İsmail. Son sayfa: “Asıl kâğıdı kızların sesinin çıktığı yere koydum. Zarfı bulan boş bulsun.”' },
    bos_zarf: { ad: 'Kesik zarf', t: 'Sarnıçta mühürlü bir zarf; ağzı yeni bir bıçakla kesilmiş, içi boş. Kesiğin kenarında taze harç tozu.' },
    kerem_mesaji: { ad: 'Kerem’in telefonu', t: 'Tayfun’dan Kerem’e, ilk haftadan: “Kutuyu ve tepsiyi anlattığın için sağ ol. Aramızda.”' },
    sirket_kaydi: { ad: 'Şirket kaydı', t: 'Teras Mimarlık: kurucu ortak Orhan Tekin, yüzde altmış hisseyle Tayfun Sabuncuzade. Adres Tayfun’un bürosu. “Alıcının mimarı” satıcının ortağı.' },
    ayakkabi: { ad: 'Orhan’ın ayakkabısı', t: 'Orhan’ın güverte ayakkabılarında tuz çizgisi; tabanın balık kılçığı deseni ve ölçüsü basamaktaki izle aynı.' },
    sevim_kimligi: { ad: 'Sevim’in nüfus kaydı', t: 'Feride’nin annesi Sevim’in kaydı 1972’de, tahminen on sekiz yaşında, “geç tescil” ile açılmış. Doğum yeri boş. Leman o yıl kayboldu.' },
    senet: { ad: 'Kızlar Senedi', t: 'Saadet Hanım’ın 1951 tarihli vasiyetinin aslı, piyanonun sessiz tuşunun altındaki yuvadan. Yalı kızlarındır.' }
  },
  // Sonlar 3. bölümde; eski kısa hikâyenin sonları (e_misafir, e_basamak, e_vapur) aynı anahtar, ad ve ödülle korunur.
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [bolum1, { ad: 'Duvarın Ardındaki Ses', ...bolum2, cast: cast2 }, { ad: 'Bir Haftanın Sonu', ...bolum3, cast: cast3 }, { ad: 'Yabancının İzi', ...bolum4 }, { ad: 'Kayıp Senet', ...bolum5 }, { ad: 'Havuzun Altında', ...bolum6 }, { ad: 'Kilitli Oda', ...bolum7 }, { ad: 'Piyanonun İçi', ...bolum8 }, { ad: 'Fırtına Öncesi', ...bolum9 }, { ad: 'On Dört Kasım', ...bolum10 }] }] };
