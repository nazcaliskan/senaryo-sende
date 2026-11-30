import { bolum1 } from './bolum1.js';
import { bolum2, cast as cast2 } from './bolum2.js';
import { bolum3, cast as cast3, sonlar } from './bolum3.js';

// Üçüncü Basamak · mini dizi (3 bölüm). Eski kısa hikâye: src/stories/gece.js (kayıt uyumu için duruyor).
// YENİ KARAKTERLER: kerem (Emlakçı Kerem, bütün bölümler), ses (2. bölüm: duvarın ardındaki ses), nermin (3. bölüm).
// Gizli ölçer `iz`: kilit delillerin sayacı (0'dan başlar). Kilit deliller: piyano_teli, hali, tapu, mektup, surgu, dugum_defteri.
// Tam çözüm sonu (e_gunisigi) iz>=4 ile açılır.
export default { id: 'gece', ad: 'Üçüncü Basamak', tur: 'Gerilim', sure: 'mini dizi · 3 bölüm', renk: '#7ad0c0', set: 'yali',
  ozet: 'Bir haftalığına boş bir yalıya göz kulak olacaksın. Bekçinin tek kuralı var: mahzene inme, inersen üçüncü basamağa basma. Her gece yarısı aşağıdan yirmi bir vuruş geliyor.',
  cast: { salih: { ad: 'Bekçi Salih', renk: 0x4a4032, sac: 0x9a948c, ek: ['biyik', 'sapka'] }, feride: { ad: 'Komşu Feride', renk: 0x3a5a7a, sac: 0x5a2d16, ek: ['uzun'] },
    kerem: { ad: 'Emlakçı Kerem', renk: 0x2f4a3a, sac: 0x2a1c14, ek: ['ceket', 'pantolon'] } },
  guven: { iz: 0 },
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
    dugum_defteri: { ad: 'Düğüm defteri', t: 'Otuz yılın her günü için bir çentik, her halı için bir sayfa. Her sıranın sonunda kirkitle yirmi bir vuruş; her gecenin sonunda bir nota.' }
  },
  // Sonlar 3. bölümde; eski kısa hikâyenin sonları (e_misafir, e_basamak, e_vapur) aynı anahtar, ad ve ödülle korunur.
  sonlar,
  sezonlar: [{ ad: 'Mini dizi', bolumler: [bolum1, { ad: 'Feride’nin Anlattıkları', ...bolum2, cast: cast2 }, { ad: 'Yedinci Gece', ...bolum3, cast: cast3 }] }] };
