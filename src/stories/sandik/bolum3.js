import { N } from '../_ortak.js';

// Sandıktan Babam Çıktı · Bölüm 3: "Afiş Gecesi"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/SANDIK_KANON.md
// Matbaa, yağmurlu vapur, kahvehanede kuruyan afişler, afiş gecesi, iskele panosunda Deniz, maket bıçaklı gölgeler, annenin gözleme tezgâhı.
// Büyük kararlar: k3_intikam_yok / k3_intikam_var (c3), k3_zabita_dir / k3_zabita_kapi (c4c, süreli).

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  gorevler: [
    { id: 's3_afis', ad: 'Afiş gecesi', alt: 'Sabah olmadan babanın yüzü Kuzguncuk’un duvarlarında olsun. Ve duvarda kalsın.',
      adimlar: [{ id: 'yer', ad: 'Son afişi doğru yere as' }, { id: 'intikam', ad: 'Yırtılanın yerine yenisini as' }, { id: 'tezgah', ad: 'Annenin tezgâhını zabıtaya bırakma' }], gerek: 2,
      odul: { guven: { oy: +1 }, not: 'Mahalle sabah kalktığında babanın yüzünü görüyor. Fırıncı Hamdi afişin yanına “Afiyet olsun” yazmış.' } }],
  onceki: [
    ['Babanın otuz yıllık veresiyesini bugünün parasıyla kapattın.', 'k2_borc_ode'],
    ['Cevdet babanın borcunu herkesin önünde sildi; sen sustun.', 'k2_borc_sildir'],
    ['Deniz’in canlı yayınında babanı savundun.', 'k2_canli_baba'],
    ['Deniz’in canlı yayınında ona hak verdin. Baban “İzledim” yazdı.', 'k2_canli_deniz'],
    ['Deniz’e Kuzguncuk Yapı’nın sponsorluğunu almamasını söyledin.', 'deniz_sponsor_ret'],
    ['Baban sana otuz sekiz yıllık teslim defterini verdi. Cebinde bostanda bulduğun bir kehribar tane var.']],
  nodes: {
    g3soguk: { set: 'kuzguncuk', mood: 'gece', soguk: true, lines: [
      [N, 'Gece üç. Yokuşun başındaki duvarda bir afişin yarısı sarkıyor; kalan yarıda bir bıyık, bir göz ve yarım bir yazı var: “Kapını bilen a…”'],
      [N, 'Yerde ıslak bir kâğıt yığını duruyor. Hepsinde aynı yüz.'],
      [N, 'Köşede bir kova tıngırdıyor. Biri fırçayla yeni bir afiş yapıştırıyor, ıslık çalarak.'],
      [N, 'O duvara gelmeden önce Üsküdar’da bir matbaacıyla pazarlık etmen gerekiyor.']],
      next: 'c0' },

    c0: { set: 'sokak', bolum: 'Bölüm 3 · Afiş Gecesi', on: ['semih', 'tahsin'], lines: [
      [N, 'Üsküdar’ın arka sokaklarından birinde Doğan Matbaa’nın camında “Düğün Davetiyesi · Kartvizit · Seçim” yazıyor.'],
      [N, 'Matbaacı Doğan Bey seçimleri seviyor; seçim zamanı makineleri gece gündüz çalışıyor. Duvarda yirmi yılın afişleri asılı.'],
      ['semih', 'Bak, mor fon. Yazı sarı. Bıyık ortada. Ben tasarladım, telefonda.'],
      [N, 'Doğan Bey hesap makinesine bakıyor. Bütçe ya beş yüz kötü kâğıda ya yüz iyi kâğıda yetiyor.'],
      ['tahsin', 'Yüz yeter. Ben hangi duvara kimin baktığını bilirim.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Güzel olmuş.', y: 1, cevap: 'Biliyorum.' }, { t: 'Mor mu?', y: 0, cevap: 'Mor asil renktir.' }] }],
      ipucu: 'Çok afiş çok göz demek. Doğru duvar doğru göz demek.',
      choices: [
        { t: '“Beş yüz basın. Kuzguncuk’ta boş duvar kalmasın.”', to: 'c0b', set: 'afis_cok', guven: { oy: +1 } },
        { t: '“Yüz. Ama her biri doğru yere.” Babanın defterini aç.', to: 'c0b', set: 'afis_az', guven: { baba: +1 } }] },

    c0b: { set: 'sokak', on: ['semih', 'tahsin'], lines: [
      [N, 'Makineler çalışırken Doğan Bey size bir rulo bant uzatıyor. “Her adaya bir rulo hediye” diyor. “Cevdet üç rulo aldı ama.”'],
      [N, 'Duvardaki afişleri gösteriyor. Cevdet’in on sekiz yıllık afişleri yan yana asılı; hepsinde aynı fotoğraf, aynı slogan, yalnızca yıl değişiyor.'],
      [N, 'Matbaanın önünde çırağın eski, kırmızı, sepetli bisikleti duruyor. Semih bisiklete bakıyor, sonra babana.'],
      ['semih', 'Amca, bir çekim. Bisiklet, çuval, sen. “Postacı geri döndü.” Bir milyon izlenme, garanti.'],
      [N, 'Baban bisikletin gidonunu tutuyor. Elleri hatırlıyor; dizleri o kadar emin değil.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Bir milyon mu?', y: 0, cevap: 'En az. Ben söylüyorum.' }, { t: 'Olmaz Semih.', y: -1 }] }],
      ipucu: 'Babanın dizleri otuz yıl önceki dizler değil. Ama gözleri parlıyor.',
      choices: [
        { t: '“Bin baba. Ben arkandan tutarım.”', to: 'c0c', set: 'bisiklet_bin', guven: { baba: +1, oy: +1 } },
        { t: '“Bisiklet yok. Annem ikimizi de öldürür.”', to: 'c0c', set: 'bisiklet_yok', guven: { anne: +1 } }] },

    c0c: { set: 'sokak', on: ['semih', 'tahsin'], lines: [
      [N, 'Baban sokağın sonuna kadar pedal çeviriyor, döndüğünde nefes nefese ama gülüyor. Semih’in kaydı yirmi saniye; en güzel yerde baban zili çalıyor.', 'bisiklet_bin'],
      [N, 'Baban gidonu bırakıp bisikletin selesini okşuyor. “Haklısın” diyor, ama bir an daha bisikletin yanında duruyor.', 'bisiklet_yok'],
      [N, 'Afişler bir çuvala giriyor. Semih çuvalı omzuna alıyor, baban kapıda dönüp duvardaki eski afişlere son bir kez bakıyor.']],
      next: 'c0d' },

    c0d: { set: 'vapur', on: ['semih', 'tahsin'], lines: [
      [N, 'Vapurdayken yağmur başlıyor. Çuvalın ağzından su giriyor.'],
      [N, 'Semih montunu çıkarıp çuvala sarıyor. Baban şemsiyesini açıp çuvalın üstüne tutuyor, kendisi ıslanıyor.'],
      ['tahsin', 'Otuz sekiz yıl mektupları böyle taşıdım. Kendim ıslanırım, mektup ıslanmaz.'],
      ['semih', 'Amca bu repliği videoya koyacağım. İzin istemiyorum, söylüyorum.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Baba, sen de ıslanma.', y: 1, cevap: 'Ben kururum.' }, { t: '(şemsiyeyi tut)', y: 0 }] }],
      next: 'c0f' },

    c0f: { set: 'kafe', mood: 'gece', on: ['semih', 'tahsin'], lines: [
      [N, 'Akşam dokuzda kahvehanede ıslak afişler sobanın önündeki ipe tek tek asılıyor. İpte kırk tane baban kuruyor.'],
      [N, 'Kapıda üç çocuk beliriyor, afiş ekibi. Kısa boylu olan bir kâğıt uzatıyor; kurşun kalemle bir harita çizmiş.', 'afis_cocuk'],
      [N, 'Kapıda üç çocuk beliriyor. Kısa boylu olan “Ödevimizi yaptık” diyor. “Şimdi afiş.”', 'afis_cocuk_ret']],
      next: 'c0g' },

    c0g: { set: 'kafe', mood: 'gece', on: ['semih', 'tahsin'], lines: [
      [N, 'Rıza Abi ocağın başından bağırıyor: “Islak kâğıdı sobaya yaklaştırmayın, kahvehaneyi yakacaksınız!”'],
      ['semih', 'Bunlar mahallenin bütün duvarlarını biliyor. Hangisi yağmur alır, hangisine güneş vurur.'],
      ['tahsin', 'Ben de bilirim. Ama ben artık tırmanamıyorum.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Tırmanırsın baba.', y: 1, cevap: 'Tırmanırım da inemem.' }, { t: '(gül)', y: 0 }] }],
      next: 'c0x' },

    c0x: { set: 'kafe', on: ['semih', 'tahsin'], lines: [
      [N, 'Tam o sırada ipteki bir afiş kayıp sobanın borusuna değiyor. Kâğıt kıvrılıyor; babanın bıyığından ince bir duman yükseliyor.'],
      [N, 'Rıza Abi “Dedim ben!” diye bağırıyor. Okey masasındakiler ayağa kalkıyor, kimse ne yapacağını bilmiyor.'],
      ['semih', 'Dur, söndürmeden bir saniye çekeyim. Bu içerik.']],
      ipucu: 'Bir afiş yanıyor. Ne yaparsan yap, yarın birileri bunu anlatacak.',
      choices: [
        { t: 'Masadaki çay bardağını afişin üstüne boşalt.', to: 'c0y', set: 'afis_cay' },
        { t: 'Afişi maşayla kapıp kapıdan yağmura at.', to: 'c0y', set: 'afis_sokak' },
        { t: '“Çek Semih. Ama çabuk.”', to: 'c0y', set: 'afis_cek' }] },

    c0y: { set: 'kafe', on: ['semih', 'tahsin'], lines: [
      [N, 'Çay afişin üstünde cızırdıyor. Duman kesiliyor; babanın yüzünde kahverengi bir leke kalıyor. Rıza Abi bardağın parasını deftere sana yazıyor.', 'afis_cay'],
      [N, 'Afiş yağmura düşüp sönüyor. Kapının önünden geçen Bülbül ıslak afişin tam üstüne oturuyor ve kalkmıyor.', 'afis_sokak'],
      [N, 'Semih on saniye çekiyor, sonra afişi kendi montuyla boğuyor. Montunun sırtında bıyık şeklinde bir yanık kalıyor.', 'afis_cek'],
      ['tahsin', 'Bıyık gene düz değildi zaten.'],
      [N, 'Okey taşları yeniden şıkırdamaya başlıyor. Rıza Abi ipi sobadan bir metre uzağa çekiyor.']],
      next: 'c1' },

    c1: { set: 'kuzguncuk', mood: 'gece', on: ['tahsin', 'nuran', 'semih'], lines: [
      [N, 'Gece on. Kuzguncuk sessiz; yalnızca bant rulosunun sesi geliyor.'],
      [N, 'Annen elinde bir tepsi gözlemeyle önden yürüyor. Her duvarın sahibine bir tane bırakıyor, izin parası.'],
      [N, 'Fırıncı Hamdi camını açıyor, gözlemeyi alıyor, afişi kendi eliyle camına yapıştırıyor.'],
      ['nuran', 'Hayriye’nin duvarı sırada. Hayriye uyuyor. Uyandırırsak kızar, uyandırmazsak daha çok kızar.'],
      [N, 'Hayriye Teyze’nin ışığı kapalı. Duvarı yokuşun en görünen yeri.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hangisi kötü?', y: 0, cevap: 'İkisi de. Seç birini.' }, { t: 'Haha, doğru.', y: 1 }] }],
      ipucu: 'Hayriye Teyze’nin duvarı onun duvarıdır. Ama bütün mahalle o duvara bakar.',
      choices: [
        { t: 'Kapıyı tıklat, izin iste.', to: 'c1a', set: 'hayriye_izin', guven: { oy: +1 } },
        { t: 'Afişi sessizce as, gözlemeyi kapının önüne bırak.', to: 'c1a', set: 'hayriye_sessiz', guven: { anne: -1 } }] },

    c1a: { set: 'kuzguncuk', mood: 'gece', on: ['hayriye', 'nuran'], lines: [
      [N, 'Hayriye Teyze sabahlıkla kapıyı açıyor. Afişe bakıyor, sonra size. “Bıyık düz değil” diyor ve afişi kendisi düzeltiyor.', 'hayriye_izin'],
      [N, 'Afişi asıyorsun. Üst kattaki pencere açılıyor, Hayriye Teyze sesleniyor: “Gördüm! Gözleme kayısılı mı?” Kayısılı değil.', 'hayriye_sessiz'],
      [N, 'Bakkalın kepengi yarıya kadar inik; içeride bir lamba yanıyor.']],
      next: 'c1c' },

    c1c: { set: 'kuzguncuk', mood: 'gece', on: ['cevdet'], lines: [
      [N, 'Kepengin altından içerisi görünüyor. Cevdet tezgâhın başında gözlüklerini takmış, kehribar tespihinin tanelerini bir ipe diziyor.'],
      [N, 'Taneleri tek tek sayıyor, dudakları kıpırdıyor. Otuz ikiye gelince duruyor ve tezgâhın altına bakıyor.'],
      [N, 'Elin cebine gidiyor. Bostanda bulduğun tane parmaklarının arasında.']],
      ipucu: 'Bir tespihin eksik tanesi kimin cebindeyse, o kişinin elinde bir soru vardır.',
      choices: [
        { t: 'Kepengi tıklat: “İyi geceler muhtarım. Geç oldu.”', to: 'c1e', set: 'gece_cevdet_selam', guven: { cevdet: +1 } },
        { t: 'Bir şey deme, yürü. Tane cebinde kalsın.', to: 'c1e', set: 'gece_cevdet_gec' }] },

    c1e: { set: 'kuzguncuk', mood: 'gece', on: ['cevdet', 'semih'], lines: [
      [N, 'Cevdet başını kaldırıp tespihi avucunda kapatıyor. “İyi geceler” diyor. “Afişler güzel olmuş, bıyık hariç.”', 'gece_cevdet_selam'],
      [N, 'Yokuşu çıkıyorsun. Arkanda kepenk birden sonuna kadar iniyor.', 'gece_cevdet_gec'],
      [N, 'Sokağın köşesinde bir gölge, telefonu kulağında, sizi izliyor: Selçuk. Her afişten sonra fısıldıyor.'],
      ['semih', 'Selçuk bizi rapor ediyor. Ben öbür sokağa geçiyorum, oradan yazarım.']],
      next: 'g3sohbet' },

    g3sohbet: { set: 'kuzguncuk', mood: 'gece', on: ['nuran'], lines: [
      [N, 'Semih öbür sokaktan yazmaya başlıyor.']],
      ipucu: 'Gece yarısı bir mahallede kimin nerede olduğunu bilmek afişten önemlidir.',
      oyun: { tur: 'sohbet', kim: 'semih', soru: 'Semih öbür sokaktan yazıyor.', akis: [
        ['semih', 'buradayım. fırının arkası'],
        ['semih', 'selçuk telefonda. "fırının camı, hayriye teyzenin duvarı" diyor. bizi sayıyor'],
        { secenek: [
          { t: 'Kimi arıyor?', y: 1, cevap: [['semih', 'bilmiyorum. ama karşıdaki "tamam, üçte" dedi'], ['semih', 'hoparlör açık, sesini duydum']] },
          { t: 'Bırak saysın. Biz asmaya devam.', y: 0, cevap: [['semih', 'tamam ama biri üçte bir şey yapacak']] },
          { t: 'Git önüne çık, ne yaptığını sor.', y: -1, cevap: [['semih', 'o benden iki kafa uzun'], ['semih', 'ben video çekerim, kavga etmem']] }] },
        ['semih', 'bantımız bitiyor. elli metre kaldı'],
        { secenek: [
          { t: 'Yokuşun dibindeki büfeye git, bant al.', y: 1, cevap: [['semih', 'büfede deniz ablanın afişi var ama. turuncu']] },
          { t: 'Annemin koli bandını kullan.', y: 0, cevap: [['semih', 'kahverengi bant mı? mor afişe? estetik diye bir şey var']] }] }],
        sonucMetni: { iyi: 'Semih Selçuk’un telefonunu duymuş: saat üçte bir şey olacak.', orta: 'Semih yazmaya devam ediyor, bant azalıyor.', kotu: 'Semih “ben çekiyorum” deyip susuyor.' } },
      choices: [
        { t: 'Semih’ten saat üçü öğrendin.', to: 'c1d', sonuc: 'iyi', set: 'g3_uc_biliyor', guven: { oy: +1 } },
        { t: 'Semih’le yazışma yarım kaldı.', to: 'c1d', set: 'g3_uc_bilmiyor' }] },

    c1d: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Bant bitiyor. Gece yarısı mahallede açık tek yer yokuşun dibindeki büfe; içeride bir buzdolabı, bir ayçekirdeği askısı ve sesi kısık bir televizyon var.'],
      [N, 'Büfeci on dokuz yaşında, kulaklıklı bir çocuk. Buzdolabının kapağına Deniz’in turuncu afişi yapıştırılmış.'],
      [N, 'Bandı tezgâha koyarken çocuk kulaklığının birini çıkarıyor ve Tahsin amcanın ekibinden olup olmadığını soruyor.'],
      [N, 'Başınla evet diyorsun. Çocuk Deniz’in afişine bakıyor, sonra sana. “Ben kararsızım” diyor. “İkna et beni.”']],
      ipucu: 'Gece yarısı bir büfecinin oyu da bir oydur.',
      choices: [
        { t: '“Babam bu büfeye otuz yıl zam haberi değil, mektup getirdi.”', to: 'c1f', set: 'bufe_mektup', guven: { oy: +1 } },
        { t: '“İkna etmem. Deniz de iyi aday. Sen bilirsin.”', to: 'c1f', set: 'bufe_durust', guven: { deniz: +1 } }] },

    c1f: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Çocuk bir süre düşünüyor, sonra kasanın arkasındaki duvara babanın afişini de yapıştırıyor. Deniz’inkinin tam yanına.', 'bufe_mektup'],
      [N, 'Çocuk gülüyor. “Bunu ilk defa biri söyledi” diyor ve bandın parasını almıyor.', 'bufe_durust'],
      [N, 'Büfeden çıkarken telefonun titriyor. Necati amca büyük harflerle yazmış: “BALKONDAN GÖRÜYORUM. BIYIK GÜZEL.”', 'telefon_tamir']],
      route: [['masa_yardim', 'c1o'], ['oguz>=3', 'c1o'], ['', 'c2']] },

    c1o: { set: 'kuzguncuk', mood: 'gece', on: ['oguz'], lines: [
      [N, 'Yokuşun başında Oğuz bir merdiveni omzunda taşıyor. Gece yarısı neden merdivenle dolaştığını sormuyorsun; o da söylemiyor.'],
      ['oguz', 'Afiş asıyormuşsunuz. Yüksek duvar için merdiven lazım olur dedim.'],
      [N, 'Merdiveni Hayriye Teyze’nin duvarına dayıyor. Sonra çuvaldan bir afiş çekip ışığa tutuyor.'],
      ['oguz', 'Bir tane de bostanın teline asayım mı? Belediyenin tabelasının üstüne.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Sen bir tanesin.', y: 1, cevap: 'Biliyorum.' }, { t: 'Sağ ol Oğuz.', y: 0 }] }],
      ipucu: 'Bostanın telinde babanın yüzü olursa bostan da babanın derdi olur.',
      choices: [
        { t: '“As. O tabelayı herkes görsün, bizi de.”', to: 'c2', set: 'oguz_afis_tel', guven: { oguz: +1, oy: +1 } },
        { t: '“Bostanı kampanyaya karıştırmayalım.”', to: 'c2', set: 'oguz_afis_yok', guven: { baba: +1, oguz: -1 } }] },

    c2: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Gece yarısı iskele panosuna son afişleri asmaya geliyorsun. Vapur bekleyen herkes bu panoya bakar.'],
      [N, 'Panonun önünde biri bir merdivene çıkmış; eşofmanlı, saçları toplu, elleri tutkallı. Deniz.'],
      ['deniz', 'Canlı yayında beni yerin dibine soktun. İzlenme rekoru kırdım ama, sağ ol.', 'k2_canli_baba'],
      ['deniz', 'Bir kahve, sonra kavga demiştin. Kahve bende kaldı, kavga sende.', 'k2_canli_deniz'],
      [N, 'Panoda tek bir boş yer kalmış. İkinizin elinde de birer afiş var.']],
      ipucu: 'Bir panoda tek boşluk varsa, birinin yüzü ötekinin üstüne gelir.',
      choices: [
        { t: 'Boşluğa onun afişini as. Babanınkini Cevdet’inkinin yarısına kaydır.', to: 'c2a', set: 'iskele_paylas', guven: { deniz: +2 } },
        { t: '“Taş, kâğıt, makas.” Kazanan asar.', to: 'c2a', set: 'iskele_rekabet', guven: { deniz: +1, oy: +1 } }] },

    c2a: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz bir an bakıyor, sonra gülüyor. Babanın afişini Cevdet’in yüzünün yarısına yapıştırırken sana tutkal fırçasını uzatıyor.', 'iskele_paylas'],
      [N, 'Taş, kâğıt, makas. Sen makas, o taş. Deniz afişini asıyor, sonra kendi afişinin köşesini kaydırıp babanın afişine yer açıyor.', 'iskele_rekabet']],
      next: 'c2b' },

    c2b: { set: 'iskele', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Son vapur gitmiş. Deniz merdivenin basamağına oturup tutkallı ellerine bakıyor.'],
      ['deniz', 'Ben Kuzguncuk’ta doğmadım, biliyorsun. Geldiğimde bu sokakta tek bir kafe yoktu. Şimdi altı tane var, biri benim.'],
      ['deniz', 'Kafeler, influencer’lar, yulaf sütü. Muhtar olursam bunu düzeltirim diye düşünüyorum. Saçma mı?'],
      [N, 'İskelenin ışığı yüzüne vuruyor. Bu soruyu kameraya değil sana soruyor.'],
      ['deniz', 'O sponsoru reddettim bu arada. Kirayı nasıl ödeyeceğimi bilmiyorum ama reddettim.', 'deniz_sponsor_ret'],
      ['deniz', 'Sponsoru aldım bu arada. Kira ödendi. Bir de toplantıya çağırdılar, gitmedim daha.', 'deniz_sponsor_al']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Saçma değil.', y: 1, cevap: 'Sağ ol. Rakip olarak bile.' }, { t: 'Biraz saçma.', y: -1, cevap: 'Dürüstlüğün için teşekkürler.' }] }],
      next: 'g3ara' },

    g3ara: { set: 'sokak', mood: 'gece', on: ['semih'], lines: [
      ['semih', 'Son afiş, son bant. Sabah herkesin göreceği ama kimsenin gece söküp atamayacağı bir yer lazım.']],
      ipucu: 'Gece söken eller alçak duvarlara uzanır. Yüksek ve aydınlık bir yer düşün.',
      oyun: { tur: 'ara', soru: 'Son afişi asacak yeri bul.', gerek: 1, hak: 3,
        noktalar: [
          { yer: 'pencere', ad: 'Karşı balkon', t: 'Hamdi’nin balkonu, fırının tam üstünde. Merdivensiz kimse uzanamaz; sabah fırın kuyruğu tam karşısında durur.' },
          { yer: 'golge', ad: 'Kepenkler', bos: true, t: 'Kapalı kepenkler. Buraya asılan afişi sabah dükkân açılınca kepenkle birlikte yukarı sararlar.' },
          { yer: 'araba', ad: 'Park etmiş araba', bos: true, t: 'Arabanın camına afiş asılmaz. Sahibi Hamdi’nin kayınbiraderi; bir de kızar.' },
          { yer: 'rogar', ad: 'Yerdeki gazete', bos: true, t: 'Yerde ıslak bir gazete. Semih afişi gazetenin üstüne yapıştırıp “sanat” diyor, sen “hayır” diyorsun.' },
          { yer: 'kaldirim', ad: 'Kaldırım', bos: true, t: 'Yere asılan afişin üstünden geçerler. Babanın yüzüne basılmasın.' }],
        sonucMetni: { tamam: 'Son afiş fırının balkonunda. Sabah kuyruk ona bakacak.', eksik: 'Son afiş çuvalda kaldı. Sabah ona da bir yer bulursun.' } },
      choices: [
        { t: 'Son afişi doğru yere astın.', to: 'c3', sonuc: 'tamam', adim: 's3_afis.yer', set: 'g3_son_afis', guven: { oy: +1 } },
        { t: 'Son afiş çuvalda kaldı.', to: 'c3', set: 'g3_afis_cuval' }] },

    c3: { set: 'sokak', mood: 'gergin', on: ['semih', 'tahsin'], soru: 'Ne yapacaksın?', lines: [
      [N, 'Saat üç. Semih’in dediği saat.', 'g3_uc_biliyor'],
      [N, 'Yokuşta kapüşonlu üç gölge, ellerinde maket bıçakları, duvardan duvara koşuyor. Babanın yüzü yere düşüyor; bir kere, on kere.'],
      [N, 'Semih köşeden bağırınca gölgeler dağılıyor. Biri düşüp kalkıyor ve kaçarken bir maket bıçağı düşürüyor.'],
      [N, 'Bıçağın sapına beyaz bir etiket yapıştırılmış: “Cevdet Market.”'],
      ['semih', 'Bakkalın camındaki afişi de biz keselim. Bir tane. Eşit olsun.'],
      [N, 'Baban elinde yırtık bir afiş yarısıyla köşeden çıkıyor. Kendi yüzü ortadan bölünmüş. Sana bakıyor.']],
      ipucu: 'Yırtılan bir afişe yırtarak cevap vermek kolaydır. Mahalle hangisini konuşur?',
      choices: [
        { t: '“Yırtmıyoruz. Yenisini asıyoruz, şimdi.”', to: 'c3a', set: 'k3_intikam_yok', guven: { baba: +1 }, adim: 's3_afis.intikam',
          buyuk: 'Yırtılan afişlerin yerine yenilerini astın; kimsenin afişine dokunmadın.' },
        { t: 'Bıçağı al. “Bir tane. Bakkalın camındaki.”', to: 'c3a', set: 'k3_intikam_var', guven: { oy: -1 },
          buyuk: 'Bakkalın camındaki Cevdet afişini kendi elinle kestin.' }] },

    c3a: { set: 'sokak', mood: 'gergin', on: ['semih', 'tahsin'], lines: [
      [N, 'Çuvalda kalan afişleri çıkarıyorsun. Semih kovayı taşıyor, baban yırtıkları topluyor. Sabaha kadar yokuşu baştan asıyorsunuz.', 'k3_intikam_yok'],
      ['tahsin', 'Aferin. Postacı mektubu yırtana yırtarak cevap vermez. Yenisini getirir.', 'k3_intikam_yok'],
      [N, 'Bakkalın camına gidip Cevdet’in yüzünü çaprazlama kesiyorsun. Kâğıt yere düşerken yukarıdaki pencerede bir ışık yanıp sönüyor.', 'k3_intikam_var'],
      [N, 'Baban yerden yırtık parçayı alıyor, katlayıp cebine koyuyor. Sana bir şey demiyor. Demiyor olması daha kötü.', 'k3_intikam_var']],
      next: 'c3x' },

    c3x: { set: 'kuzguncuk', mood: 'gece', lines: [
      [N, 'Yokuşun dibindeki merdivenin altında biri oturuyor. Kapüşonu inmiş, dizi kanıyor: Selçuk. Kaçarken düşen oymuş.'],
      [N, 'Elindeki telefonda “Amca” yazan cevapsız bir arama var. Seni görünce kalkmaya çalışıyor, kalkamıyor.'],
      [N, '“Ben kesmedim” diyor. “Ben sadece kovayı tuttum. Amcam kampanya böyle olur dedi.”']],
      ipucu: 'Selçuk bu gece kimin tarafında olduğunu bilmiyor. Senin ne yaptığını ise hatırlayacak.',
      choices: [
        { t: 'Dizine mendilini bağla: “Kalk, seni kapına kadar götüreyim.”', to: 'c3h', set: 'selcuk_yara' },
        { t: 'Fotoğrafını çek: “Bunu amcana sen mi anlatırsın, ben mi?”', to: 'c3h', set: 'selcuk_foto' },
        { t: 'Görmemiş gibi yap, yürü.', to: 'c3h', set: 'selcuk_gec' }] },

    c3h: { set: 'kuzguncuk', mood: 'safak', on: ['hayriye'], lines: [
      [N, 'Eve dönerken Hayriye Teyze’nin penceresi açılıyor. Sabahlığının üstüne bir hırka almış, kucağında Bülbül var.'],
      ['hayriye', 'Bülbül bütün gece dışarıdaydı. Tasmasındaki kamera hepsini çekmiştir. Kapüşonluları da, sizi de.'],
      ['hayriye', 'Ama torunum Ankara’da. Ben o aleti açamıyorum. Bir düğmesi var, basınca kırmızı yanıyor, o kadar.'],
      [N, 'Bülbül tasmasını kaşıyor. Küçük kırmızı ışık bir yanıp bir sönüyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Bizi de mi?', y: 0, cevap: 'Sizi de. Bıyık düzdü bu sefer.' }, { t: 'Harika teyze!', y: 1 }] }],
      ipucu: 'Bir kedinin gördüğü, bir postacının bildiğinden fazla olabilir.',
      choices: [
        { t: '“Kayıtlar dursun teyze. Gün gelir lazım olur.”', to: 'c3g', set: 'kamera_dursun', guven: { oy: +1 } },
        { t: '“Kapüşonluları silelim. Selçuk’un başı yanmasın.”', to: 'c3i', set: 'kamera_sil_iste', guven: { cevdet: +1 } }] },

    c3i: { set: 'kuzguncuk', mood: 'safak', on: ['hayriye'], lines: [
      ['hayriye', 'Ne silmesi evladım? Ben silmeyi bilmiyorum ki. Dursun, torunum gelince o siler.']],
      next: 'c3g' },

    c3g: { set: 'kuzguncuk', mood: 'safak', on: ['tahsin'], lines: [
      [N, 'Şafakta baban bahçede bir tabureye oturmuş. Önünde yırtık afişler, bir makas, bir de pul yapıştırıcısı var.'],
      [N, 'Yarım bir yüzü sana uzatıyor. “Tut” diyor ve öbür yarısını yanına koyup bantlıyor. Afişin ortasında yamalı bir çizgi kalıyor.'],
      ['tahsin', 'Kırık afiş de afiştir. Biraz yorgun görünür, o kadar.'],
      [N, 'Masanın üstünde düzeltilmiş on iki baba yüzü yan yana duruyor. Baban on üçüncüyü eline alıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Sen de yorgunsun.', y: 1, cevap: 'Ben de afişim artık.' }, { t: '(bantla)', y: 0 }] }],
      ipucu: 'Babanın yanında oturmak da bir karardır.',
      choices: [
        { t: 'Yanına otur, on üçüncüyü birlikte bantlayın.', to: 'c3d', set: 'afis_yama_birlikte', guven: { baba: +1 } },
        { t: '“Baba, bir saat uyu. Ben hallederim.”', to: 'c3d', set: 'afis_yama_sen', guven: { anne: +1 } }] },

    c3d: { set: 'kuzguncuk', mood: 'safak', on: ['hayriye', 'cevdet'], lines: [
      [N, 'Sabah yedide mahalle grubuna fırıncı Hamdi bir fotoğraf atıyor: yerde yırtık afişler. “Bu ne ayıp?”'],
      ['hayriye', 'Gece kapüşonlular vardı, gördüm. Biri Selçuk’tu. Yürüyüşünden tanırım, babası da öyle yürürdü.'],
      ['cevdet', 'Komşular, yeğenim bütün gece evdeydi. Ben de evdeydim. Böyle şeyleri kınıyorum.'],
      ['cevdet', 'Benim camımdaki afişi de yırtan var bu arada. Kimin yaptığını biliyoruz.', 'k3_intikam_var'],
      [N, 'Kahveci Rıza yazıyor: “Cevdet abi, bıçağın sapında senin dükkânın etiketi varmış.” Grup üç saniye susuyor.'],
      [N, 'Cevdet’in “evdeydi” mesajını okurken Selçuk’un dizine bağladığın mendil aklına geliyor. O mendil şimdi bakkalın üstündeki odada.', 'selcuk_yara'],
      [N, 'Telefonunda Selçuk’un merdiven altındaki fotoğrafı duruyor. Parmağın gruba göndermek için bir an ekranda kalıyor; göndermiyorsun.', 'selcuk_foto'],
      [N, 'Selçuk’u merdivenin altında bırakmıştın. Cevdet “evdeydi” derken sen nerede olduğunu biliyorsun.', 'selcuk_gec']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Teyze haklı.', y: 1, cevap: 'Ben hep haklıyım.' }, { t: 'Emin misiniz?', y: 0, cevap: 'Altmış yıldır bu mahalleyi izliyorum.' }] }],
      next: 'g3anne' },

    g3anne: { set: 'kuzguncuk_oda', on: ['nuran'], lines: [
      [N, 'Mutfakta annen saat altıdan beri hamur açıyor. Masada bir kilo, iki kilo, üç kilo un var.'],
      ['nuran', 'Bütün gece afiş astınız. Ben de bütün gece hamur yoğurdum. Bakalım hangisi daha çok oy getirecek.'],
      [N, '“Afiş yırtılıyor anne” diyorsun. Annen oklavayı bırakmadan cevap veriyor.'],
      ['nuran', 'Gözleme yırtılmaz. Otuz sekiz yıldır bu mahallede cenaze olan her eve bir tabak götürürüm. Kimse kimin getirdiğini bilmez.'],
      ['nuran', 'Bu mahallede oy pusulası yok, gözleme tabağı var. İskelenin önüne tezgâh kuracağım. Bedava.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Anne, hiç söylemedin.', y: 1, cevap: 'Söylenecek şey değil.' }, { t: '(sarıl)', y: 1 }] }],
      next: 'c4' },

    c4: { set: 'iskele', on: ['nuran', 'deniz'], lines: [
      [N, 'Sabah sekizde iskelenin önüne bir sac, bir tahta, bir tencere peynir kuruluyor. Kartonda annenin yazısı var: “Tahsin’in Gözlemesi · Bedava · Oy Yok, Afiyet Var.”'],
      [N, 'Kuyruk vapur bekleyenlerle, öğrencilerle, işe gidenlerle uzuyor. Bir Japon turist grubu bile sıraya giriyor.'],
      [N, 'Kuyrukta spor kıyafetleriyle Deniz de var. Annen ona bir an bakıyor, sonra en kızarmış olanı uzatıyor.'],
      ['deniz', 'Teyze, bu çok haksızlık. Gözlemenin karşısında QR kodun şansı yok.'],
      ['nuran', 'Ye kızım. Kampanya kampanyadır, karın karındır.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hiç yok.', y: 1, ifade: 'gulumse', cevap: 'Biliyorum. Bir tane daha alabilir miyim?' }, { t: '(gül)', y: 0 }] }],
      next: 'c4b' },

    c4b: { set: 'iskele', on: ['nuran', 'deniz'], lines: [
      [N, 'Japon turistlerin rehberi elindeki bayrağı sallayıp “Oy?” diye soruyor. Annen “Yok, afiyet” diyor; rehber bunu grubuna “Free, very good” diye çeviriyor.'],
      [N, 'Deniz gözlemesini bitirip telefonunu çıkarıyor. Annenin ellerini, sacı, kuyruğu çekiyor.'],
      ['deniz', 'Bunu paylaşabilir miyim teyze? Kendi hesabımdan. Rakibin annesi olarak.'],
      ['nuran', 'Paylaş. Ama yüzümü çekme, unluyum.']],
      ipucu: 'Rakibin sayfasında annenin gözlemesi. Kimin işine yarar?',
      choices: [
        { t: '“Paylaş Deniz. Etiketle de bizi.”', to: 'c4c', set: 'deniz_paylas', guven: { deniz: +1, oy: +1 } },
        { t: '“Bunu Semih paylaşsın, kusura bakma.”', to: 'c4c', set: 'deniz_paylasma', guven: { baba: +1, deniz: -1 } }] },

    c4c: { set: 'iskele', on: ['nuran', 'tahsin'], sure: 9, soru: 'Zabıta tezgâhı kaldıracak. Ne yapacaksın?', lines: [
      [N, 'Saat onda “Zabıta” yazan beyaz bir minibüs kuyruğun yanına yanaşıyor.'],
      [N, 'İki memur iniyor. Tombul olanı elindeki kâğıdı okuyor: “İzinsiz tezgâh. Şikâyet var. Kaldırılması gerekiyor.”'],
      [N, 'Annen sacı çevirmeyi bırakmıyor. Kuyruk sessizce memurlara bakıyor; baban da annenin arkasında durmuş, sana bakıyor.'],
      [N, 'Bakkalın camında bir perde aralanıyor.']],
      ipucu: 'Kuyruğa sormak da kapı kapı gitmek de bir cevaptır. Şikâyet edenin istediği hangisi?',
      choices: [
        { t: 'Kuyruğa dön: “Bu gözlemenin kalkmasını isteyen el kaldırsın!”', to: 'c4d', set: 'k3_zabita_dir', guven: { oy: +1 }, adim: 's3_afis.tezgah',
          buyuk: 'Zabıtanın karşısında kuyruğu annenin arkasına topladın.' },
        { t: '“Tamam memur bey. Tezgâh kalkıyor, gözleme kapı kapı gidecek.”', to: 'c4d', set: 'k3_zabita_kapi', guven: { anne: +1, baba: +1 }, adim: 's3_afis.tezgah', varsayilan: true,
          buyuk: 'Annenin tezgâhını kaldırdın; gözlemeler kapı kapı gitti.' }] },

    c4d: { set: 'iskele', on: ['nuran', 'tahsin'], lines: [
      [N, 'Kimse el kaldırmıyor. Japon turistler bile kaldırmıyor. Tombul memur kâğıdını katlayıp gözlemesini alıyor, minibüs uzaklaşıyor.', 'k3_zabita_dir'],
      [N, 'Kuyruktaki bir kadın annenin elini sıkıyor. “Kalksın diyen olursa bana gelsin” diyor. Adını bilmiyorsun, annen biliyor.', 'k3_zabita_dir'],
      [N, 'Tezgâhı topluyorsunuz. Annen gözlemeleri bir sepete diziyor ve ilk kapıyı kendisi çalıyor. Kapıyı açan teyze annenin boynuna sarılıyor.', 'k3_zabita_kapi'],
      [N, 'Baban kapı kapı annenin arkasından yürüyor. Bütün kapıları o biliyor, ama bu sefer gözlemeyi annen veriyor.', 'k3_zabita_kapi'],
      ['nuran', 'Ben kırk yıldır kimseyi şikâyet etmedim. Şikâyet bir telefon kadar ucuzmuş, onu da öğrendim.'],
      [N, 'Bakkalın camındaki perde kapanıyor. Beş dakika sonra Cevdet’in kendisi yokuştan iniyor, elleri ceplerinde.']],
      next: 'c4f' },

    c4f: { set: 'iskele', on: ['nuran', 'cevdet'], lines: [
      ['cevdet', 'Nuran Hanım, şikâyeti ben etmedim. Bilesiniz diye geldim.'],
      ['nuran', 'Etmediğini bilmek için sormadım ki Cevdet.'],
      [N, 'Cevdet tespihini bir tur çeviriyor. Annen sacın üstündeki son gözlemeyi katlayıp tabağa koyuyor.'],
      [N, 'Tabak ikinizin arasında duruyor. Cevdet’in gözü bir an gözlemede kalıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Anne…', y: 0, cevap: 'Sus, ben konuşuyorum.' }, { t: '(gülümse)', y: 1 }] }],
      ipucu: 'Kırk yıldır kimsenin gözlemesini yemeyen bir adam.',
      choices: [
        { t: 'Tabağı Cevdet’e uzat: “Sıcakken yiyin muhtarım. Kâğıda sarmadan.”', to: 'c4g', set: 'cevdet_gozleme', guven: { cevdet: +1, anne: +1 } },
        { t: '“Kim etti peki? Siz biliyorsunuz.”', to: 'c4g', set: 'cevdet_sikayet_sor', guven: { oy: +1, cevdet: -1 } }] },

    c4g: { set: 'iskele', on: ['nuran', 'cevdet'], lines: [
      [N, 'Cevdet tabağa bakıyor, sonra sana. Gözlemenin ucundan küçük bir parça koparıp ağzına atıyor. Annen nefesini tutuyor.', 'cevdet_gozleme'],
      ['cevdet', 'Annem de böyle açardı. Kırk yıldır yemiyorum ondan.', 'cevdet_gozleme'],
      ['cevdet', 'Bu mahallede herkes herkesi şikâyet eder evlat. Sorun şikâyet değil, kimin telefonunun açık olduğu.', 'cevdet_sikayet_sor'],
      [N, 'Cevdet arkasını dönüp yokuşu çıkıyor. Tespihin sesi uzaklaşıyor.']],
      next: 'c4e' },

    c4e: { set: 'kuzguncuk', on: ['semih', 'tahsin'], lines: [
      [N, 'Öğleye doğru afiş ekibi merdivende bir rapor okuyor. Kısa boylu çocuk kâğıdı açıyor.'],
      [N, '“Seksen iki afiş ayakta. On sekizi yamuk. Üçünü köpek yedi. Bir tanesini Hamdi abi fırının içine aldı, ekmeklerin başına astı.”'],
      ['semih', 'Profesyonel rapor bu. Ben bunları işe alırım.'],
      ['tahsin', 'Köpek hangi afişi yedi? Bıyıklı olanı mı?'],
      [N, 'Kısa boylu çocuk raporu katlayıp elini uzatıyor. Annen avucuna sıcak bir gözleme bırakıyor; anlaşma tamam.'],
      [N, 'Raporun en altında bir satır daha var: “Kahvehanedeki çaylı afiş kurudu. Kahverengi, ama ayakta.”', 'afis_cay'],
      [N, 'Raporun en altında bir satır daha var: “Bir afişin üstünde Hayriye Teyze’nin kedisi uyuyor. Onu saymadık.”', 'afis_sokak'],
      [N, 'Semih’in “yanan bıyık” videosu sabaha on bin izlenmiş. Çocuk raporun altına eklemiş: “En çok izlenen afiş yanan afiş.”', 'afis_cek']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hepsi bıyıklı baba.', y: 1, ifade: 'kahkaha', cevap: 'O zaman köpeğin zevki var.' }, { t: '(gül)', y: 0 }] }],
      next: 'c4h' },

    c4h: { set: 'kuzguncuk', on: ['tahsin'], lines: [
      [N, 'Kahvehaneye yürürken baban yokuşun ortasında duruyor ve fırının balkonundaki afişe bakıyor. Kendi yüzüne bakmayı hâlâ beceremiyor.'],
      ['tahsin', 'Bu kadar insan bu kadar afişe bakıyor. Bakan oy verir mi sence? Doğru söyle.'],
      [N, 'Yanından iki genç geçiyor, afişe bakıp gülüyorlar. Biri “Kapını bilen muhtar” diye okuyor, öbürü “Benimkini bilmez” diyor.']],
      ipucu: 'Babanın sorusuna verdiğin cevap, onun seni dinleyip dinlemeyeceğini belirler.',
      choices: [
        { t: '“Bakan vermez baba. Kapısı çalınan verir.”', to: 'c5', set: 'afis_kapi', guven: { baba: +1 } },
        { t: '“Verir baba. Yüz bin kişi baktı.”', to: 'c5', set: 'afis_umut', guven: { oy: +1 } }] },

    c5: { set: 'kafe', on: ['semih', 'tahsin'], lines: [
      [N, 'Baban başını sallayıp gençlerin peşinden bakıyor. “Benimkini bilmez diyen çocuğun kapısı on dört numara” diyor. “Yarın çalarım.”', 'afis_kapi'],
      [N, 'Baban gülümsüyor ama gülümsemesi çabuk geçiyor. “Yüz bin” diyor. “Kuzguncuk’ta dört bin seçmen var.”', 'afis_umut'],
      [N, 'Öğleden sonra kahvehanede Semih telefonu masaya koyuyor. Gece videosu yüz bin izlenmiş: afişler, yağmur, babanın şemsiyesi, rap fonda.'],
      [N, 'Yorumlar akıyor: “bu amca benim dedem gibi”, “gözleme teyzeye oy”, “Kuzguncuk’ta kira kaç?”'],
      [N, 'Videonun sonunda bakkalın camındaki kesik afiş görünüyor. Yorumların yarısı onu konuşuyor.', 'k3_intikam_var'],
      [N, 'Rıza Abi televizyonu kapatıp duvara bir kâğıt asıyor: “Cuma akşamı burada münazara. Üç aday. Televizyon kapalı.”'],
      ['tahsin', 'Münazara mı? Ben konuşamam ki. Ben kapı çalarım.'],
      [N, 'Rıza Abi kalemi uzatıyor. Kâğıdın altında üç boşluk var; ikisine Cevdet ve Deniz çoktan imza atmış.']],
      ipucu: 'İmzayı kimin attığı, cuma akşamı kimin konuşacağını belirler.',
      choices: [
        { t: 'Kalemi babana uzat: “Kapıda nasıl konuşuyorsan öyle konuşursun.”', to: 'c6', set: 'munazara_baba', guven: { baba: +1 } },
        { t: 'İmzayı babanın adına kendin at: “Prova yaparız.”', to: 'c6', set: 'munazara_sen', guven: { oy: +1, baba: -1 } }] },

    c6: { set: 'kafe', on: ['semih', 'tahsin'], son: true, lines: [
      [N, 'Baban kalemi alıp bir süre kâğıda bakıyor. Sonra imzasını atıyor; bir teslim imzası gibi, hızlı ve düzgün.', 'munazara_baba'],
      [N, 'İmzayı atıyorsun. Baban kâğıda bakıp “Benim imzam böyle değil” diyor, ama itiraz etmiyor.', 'munazara_sen'],
      [N, 'Semih şimdiden kurgusunu düşünüyor. Rıza Abi televizyonun fişini çekip kabloyu tezgâhın altına sarıyor.'],
      ['semih', 'Cuma akşamı. Kırk yılda ilk kez televizyonsuz. Bu kahvehane tarihe geçecek amca.'],
      ['tahsin', 'Tarih kahvehanede yazılmaz Semih. Kapıda yazılır.']],
      gelecek: 'Kahvehane münazarası: üç aday, otuz okey masası, kesilen bir elektrik ve Hayriye Teyze’nin tek bir sorusu.' }
  }
};
