import { N } from '../_ortak.js';

// Telve Yalan Söylemez · Bölüm 8: "İki Sandalye"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FAL_KANON.md
// Cuma. Hastanede Nermin; anneanne gece ikiden beri kapıda; hemşire odaya iki sandalye koymuş. Büyüsüz sınav, en arka sırada
// "L. S." kazınmış bir objektif kapağı. Kantinde Ece ve Arda; Lâl'in kartı. Nişanlı amca. Akşam Gümüş Fincan'da Lâl'le yüzleşme
// ve yeni teklif. Gece Nermin eve getirilir; anneanne bakır cezveyle "Nermin uyansın" der, bedeli "kuzum".
// Mekânlar: hastane, okul, gazino (Gümüş Fincan), sokak (yokuş), bahce.
// Okunan önceki bayraklar: k5_arda_*, k5_hoca_*, k6_anne_*, k7_lale_*, k7_kaan_*, nermine_el.
// Büyük kararlar:
//   k8_anne_iceri / k8_anne_kapida    anneanneyi Nermin'in odasına sok ya da kapıda bırak (i1b)
//   k8_lal_leman / k8_lal_hayir       gazinoda: ona adıyla seslen ya da teklifi reddet (i5b)
// Küçük bayraklar: amca_soyle (9. bölümde okunur).
// Mini oyunlar: i5kanit Lâl'e ne gösterirsin (kanıt) · i2ara sınav salonu (ara) · i1c süreli karar.

export const cast = {
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0dcd6, ek: ['topuz', 'baston'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] },
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  lal: { ad: 'Lâl Hanım', renk: 0x23304f, sac: 0xc9cdd6, ek: ['topuz', 'orkide', 'ceket'] }
};

export const bolum8 = {
  start: 'i0',
  onceki: [
    ['Arşivde Leman Sarraf’ın kendi kendine çektiği bir kare buldun: kuliste ağlayan bir kız.'],
    ['Leman’a acıdın.', 'k7_lale_acima'],
    ['Leman’a öfkelendin.', 'k7_lale_ofke'],
    ['İskelede Kaan’ı öptün.', 'k7_kaan_opucuk'],
    ['Kaan’a cevabını cumartesiden sonraya bıraktın.', 'k7_kaan_bekle'],
    ['Kaan’a “Hayır” dedin.', 'k7_kaan_hayir'],
    ['Nermin Hanım çizgiyi geçti ve düştü.']],
  gorevler: [
    { id: 't8_sandalye', ad: 'İki sandalye', alt: 'Nermin Hanım hastanede. Yarın Ocak. Bugün herkesin bir yüzleşmesi var.',
      adimlar: [{ id: 'oda', ad: 'Odaya gir' }, { id: 'sinav', ad: 'Sınav salonunu tara' }, { id: 'amca', ad: 'Nişanlı amcayı bul' }, { id: 'lal', ad: 'Lâl Hanım’la yüzleş' }],
      gerek: 3,
      odul: { guven: { anne: +1 }, not: 'Anneannen sana daha çok güveniyor · ipucu: gümüş kendi bekçisinden aldığını saklamaz.' } }],
  nodes: {
    i0: { set: 'hastane', mood: 'safak', soguk: true, lines: [
      [N, 'Bir hastane odası. Yatakta yaşlı bir kadın, pencere kuzeye bakıyor.'],
      [N, 'Yatağın iki yanında iki sandalye. Biri boş.'],
      [N, 'Kapının önünde mor hırkalı biri gece ikiden beri ayakta.']],
      next: 'i1' },

    i1: { set: 'hastane', mood: 'safak', bolum: 'Bölüm 8 · İki Sandalye', on: ['kaan', 'anne'], lines: [
      [N, 'Cuma sabahı altı. Koridordaki otomatta “sade”, “şekerli” ve “az şekerli” yazıyor. Orta yok.'],
      ['kaan', 'Nabzı her saat biraz düşüyor. Biri pencereyi açınca düzeliyor. Pencere kuzeye bakıyor. Bizim eve.'],
      [N, 'Kaan’ın gözlerinin altı mor. Elinde bir plastik bardak çay, soğumuş.'],
      ['kaan', 'Senin elini tutuyordu düştüğünde. Doktorlar elini bırakmadığını söyledi. Ambulansta da.', 'nermine_el'],
      ['kaan', 'Avucunda bir düğme vardı. Gümüş. Anneanneninkine benziyordu.', '!nermine_el'],
      [N, 'Anneannen kapının önünde, hırkasının cebinde ellerini kenetlemiş. Gece ikiden beri içeri girmemiş.'],
      [N, 'Hemşire odaya iki sandalye koymuş. Kimse ona söylememiş.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Bizim eve mi?', y: 0, cevap: 'Sizin eve.' }, { t: '(elini tut)', y: 1 }] }],
      next: 'f8otomat' },

    // Eklenen sahne (gündelik komedi): otomatta orta yok.
    f8otomat: { set: 'hastane', mood: 'safak', on: ['kaan'], soru: 'Otomata ne yapacaksın?', lines: [
      [N, 'Otomata bozuk para atıyorsun. Makine parayı yutuyor, ekranında “Bekleyiniz” yazıyor ve öyle kalıyor.'],
      [N, 'Son bozuk paran oydu. Anneannen gece ikiden beri ne bir şey yedi ne bir şey içti.'],
      ['kaan', 'Bir yerine vurursan çalışıyormuş. Hemşire öyle dedi. Ama hangi yerine, demedi.']],
      ipucu: 'Bazen bir makine de bir dilek gibi kelimesi kelimesine çalışır. Bazen de tekme ister.',
      choices: [
        { t: 'Otomatın yanına bir tekme at.', to: 'f8otomat2', set: 'f8_tekme' },
        { t: '“Bir sade, bir şekerli al Kaan. Yarı yarıya karıştırırız.”', to: 'f8otomat2', guven: { kaan: +1 } }] },

    f8otomat2: { set: 'hastane', mood: 'safak', on: ['kaan'], lines: [
      [N, 'Makine sarsılıyor ve art arda iki bardak düşürüyor: biri sade, biri şekerli. Bir de üstüne paranı geri veriyor.', 'f8_tekme'],
      [N, 'Koridorun sonundaki hemşire başını kaldırıp bakıyor, sonra hiçbir şey görmemiş gibi dosyasına dönüyor.', 'f8_tekme'],
      [N, 'Kaan cebinden son bozukluklarını çıkarıyor. İki bardağı üçüncü boş bir bardakta yarı yarıya karıştırıyorsunuz.', '!f8_tekme'],
      ['kaan', 'Orta. Elle yapılmış. Otomat bunu bilmez.', '!f8_tekme']],
      next: 'i1b' },

    i1b: { set: 'hastane', mood: 'safak', on: ['anne', 'kaan'], soru: 'Anneanneni içeri sokacak mısın?', lines: [
      ['anne', 'Elli yıldır bu kadının kapısının önüne kadar gidemedim. Şimdi kapı burada. İçeri giremiyorum.'],
      ['anne', 'İçeri girersem özür dilemem lazım. Diyemiyorum. Ne diyeceğim ona?'],
      [N, 'Kapının camından yatak görünüyor. Nermin Hanım’ın eli battaniyenin üstünde, açık.'],
      [N, 'Elindeki bardağı anneannene uzatıyorsun. Kahveyi içmiyor; ısınmak için iki avucunun arasında tutuyor.'],
      [N, 'Anneannenin kolu senin elinin altında. Bir itsen girecek. Bıraksan kalacak.']],
      ipucu: 'Elli yıllık bir kapı. Anneannen giremiyor. Sen ona kapıyı açabilir ya da kararı ona bırakabilirsin.',
      choices: [
        { t: 'Kapıyı aç. Anneanneni içeri sok: “Bir şey deme. Sadece otur.”', to: 'i1c', set: 'k8_anne_iceri', adim: 't8_sandalye.oda', guven: { anne: +2 },
          buyuk: 'Anneanneni Nermin’in odasına soktun. İki sandalye doldu.' },
        { t: 'Kapıyı açma. “Hazır olduğunda girersin.” Sen gir.', to: 'i1c', set: 'k8_anne_kapida', adim: 't8_sandalye.oda', guven: { kaan: +1 },
          buyuk: 'Anneanneni kapıda bıraktın. Kararı ona bıraktın.' }] },

    i1c: { set: 'hastane', mood: 'safak', on: ['anne?k8_anne_iceri', 'kaan'], sure: 10, soru: 'Odada sessizlik. Ne yapacaksın?', lines: [
      [N, 'Anneannen boş sandalyeye oturuyor. Elini Nermin Hanım’ın elinin yanına koyuyor, ama dokunmuyor.', 'k8_anne_iceri'],
      [N, 'Anneannen “Öz...” diyor. Dili damağına yapışıyor. Elli yıllık bir kelime, şişede.', 'k8_anne_iceri'],
      [N, 'Odaya giriyorsun. Boş sandalyeye oturuyorsun. Camın arkasında anneannenin gölgesi kıpırdamıyor.', 'k8_anne_kapida'],
      [N, 'Nermin Hanım’ın dudakları kıpırdıyor. Bir şarkının ilk notası. Monitördeki çizgi bir an yükseliyor.'],
      ['kaan', 'Şarkı. O şarkı.']],
      ipucu: 'Bazı kelimeler söylenemez. Ama bir şarkı söylenebilir.',
      choices: [
        { t: 'Nakaratı mırıldan.', to: 'i1d', set: 'sarki_soyle', guven: { anne: +1, kaan: +1 } },
        { t: 'Bir kâğıt uzat: “Yaz anneanne.”', to: 'i1d', if: 'k8_anne_iceri', set: 'kagit_uzat', guven: { anne: +1 } },
        { t: 'Sessizce otur.', to: 'i1d', varsayilan: true, guven: { kaan: +1 } }] },

    i1d: { set: 'hastane', mood: 'safak', on: ['anne?k8_anne_iceri', 'kaan'], lines: [
      [N, 'Nakaratı mırıldanıyorsun. Yüksek yere gelince sesin çatlıyor. Monitör yükseliyor. Yüksek kalıyor.', 'sarki_soyle'],
      [N, 'Anneannen de katılıyor. İkinci ses. Elli yıl önceki gibi.', 'k8_anne_iceri'],
      [N, 'Anneannen kâğıda bakıyor ve yazmıyor. “Yazarsan gider” diyor. Boş kâğıdı katlayıp Nermin Hanım’ın avucuna koyuyor.', 'kagit_uzat'],
      [N, 'Pencere açık. Kuzeyden serin bir rüzgâr giriyor; yokuşun kokusu, limon ve kahve.'],
      ['kaan', 'Okula git. Sınavın var. Ben buradayım.']],
      next: 'f8ip' },

    // Eklenen sahne (6. bölümün kararı): Kaan'ın boş bileği.
    f8ip: { set: 'hastane', on: ['kaan'], soru: 'Kaan’ın boş bileğine ne yapacaksın?', lines: [
      [N, 'Kapıda Kaan’ın gözü senin bileğine gidiyor. Boncuğu babaannesinde, ipi merdivende affettiğin günden beri sende.', 'k6_kaan_affet'],
      [N, 'Kaan’ın bileği bomboş. Merdivenden sonra ipi bile bir yere atmış.', 'k6_kaan_kiz'],
      [N, 'Parmakları boşlukta bir şey çeviriyor, saat yönünde. Gergin olunca hep çevirirdi.'],
      [N, 'Monitörün sesi koridora kadar geliyor. Her bip’te parmakları biraz daha hızlanıyor.']],
      ipucu: 'Bir ip bir şey tutmaz. Ama tutacak bir şey verir.',
      choices: [
        { t: 'İpi bileğinden çöz, onunkine bağla: “Çevir. Bugün sana lazım.”', to: 'i1e', if: 'k6_kaan_affet', set: 'f8_ip' },
        { t: 'Elini tut, parmaklarını durdur.', to: 'i1e', guven: { kaan: +1 } },
        { t: 'Cebinden bir nane şekeri çıkar, avucuna koy.', to: 'i1e', if: 'k6_kaan_kiz', set: 'f8_nane' }] },

    i1e: { set: 'hastane', on: ['defne', 'anne'], soru: 'Defne’yi anneannenle tanıştıracak mısın?', lines: [
      [N, 'Koridorun ucunda Defne beliriyor. Elinde mineli fincan, mendile sarılı. Saçında kurdele yok.'],
      [N, 'Anneannen Defne’yi görünce duruyor. Kulbun dibindeki aşınmış yaldızı buradan bile tanıyor.'],
      ['anne', 'O fincan... Nermin’in fincanı.'],
      ['defne', 'Bu kişi Nermin’in torunu. Fincanı babaannemin dolabından aldım. Kimse bana vermedi.'],
      [N, 'İkisi koridorun iki ucunda duruyor. Aralarında sen ve bir otomat. Otomatta orta yok.'],
      ['defne', 'Babaannem bana hiç bakmadı. Size baktı. Pencereden. Hep.']],
      ipucu: 'Elli yıllık bir pencerenin iki ucu bu koridorda.',
      choices: [
        { t: '“Anneanne, bu Defne. Gel, otur yanımıza.”', to: 'i1f', guven: { defne: +1, anne: +1 }, set: 'defne_anne' },
        { t: '“Defne, şimdi değil. Babaannenin yanına git.”', to: 'i1f', guven: { defne: -1 } }] },

    i1f: { set: 'hastane', on: ['defne', 'anne'], lines: [
      [N, 'Anneannen Defne’nin yanına oturuyor. Bir süre konuşmuyorlar. Sonra anneannen fincanı mendilinden çıkarıp Defne’nin avucuna geri kapatıyor.', 'defne_anne'],
      ['anne', 'Senin. Nermin de böyle tutardı. İki eliyle.', 'defne_anne'],
      [N, 'Defne başını eğip odaya giriyor. Anneannen arkasından bakıyor; gözlüğünü hırkasının ucuyla siliyor.', '!defne_anne'],
      [N, 'Koridorda bir hemşire camı açıyor. Kuzeyden esen rüzgâr yokuşun kokusunu getiriyor.']],
      next: 'f8hemsire' },

    // Eklenen sahne (yan karakter): iki sandalyeyi koyan hemşire.
    f8hemsire: { set: 'hastane', mood: 'safak', on: [], soru: 'Hemşireye telefonunu verecek misin?', lines: [
      [N, 'Camı açan, odaya iki sandalye koyan hemşire. Yirmi dört saattir ayakta; gözleri kızarmış.'],
      [N, 'Telefonunun şarjı bitmiş. Kızının bugün okulda gösterisi varmış, arayıp “Yetişemiyorum” diyemiyormuş.'],
      [N, 'Kızının adını iki kere söylüyor, sonra susuyor. Senin telefonuna bakıyor, istemeye utanıyor. Az sonra okula gitmen lazım; bu akşam Lâl’in bir mesaj yollayabileceğini biliyorsun.']],
      ipucu: 'Bir telefon bir dakikalığına herkesindir. Ama bugün seninki çok önemli.',
      choices: [
        { t: 'Telefonunu uzat: “Arayın. Acele etmeyin.”', to: 'i2', set: 'f8_hemsire' },
        { t: '“Kusura bakmayın, benim de acil.” Telefonunu cebine koy.', to: 'i2', guven: { kaan: -1 } }] },

    i2: { set: 'okul', mood: 'gergin', on: ['hoca'], lines: [
      [N, 'Konferans salonu yine sınav salonu. Nurhan Hoca’nın büyüsüz sınavı; telefonlar kutuya, cezveler evde.'],
      ['hoca', 'Bugün kimsenin kafasında başka bir şey yok. Yalnızca bildikleri. Güzel bir gün.'],
      [N, 'Kâğıdı çeviriyorsun. On iki soru. Yarısını biliyorsun. Bildiğin yarısı tamamen senin.'],
      [N, 'Arkandan bir fısıltı geliyor. Arka sıradaki çocuk yine dördüncüde takılmış: “Dördüncü. Bir tek dördüncüyü söyle.”'],
      [N, 'Hoca pencereye dönmüş, gözü bahçedeki çınarda. Dördüncüyü biliyorsun. Bu sefer kendin bildiğin için.']],
      soru: 'Arka sıradakine dördüncüyü söyleyecek misin?',
      ipucu: 'Kendi bildiğini paylaşmak bir dilek değildir. Ama sınav da oyun değildir.',
      choices: [
        { t: 'Kâğıdını hafifçe sola kaydır.', to: 'f8sinav', set: 'f8_kopya' },
        { t: 'Kâğıdını kolunla kapat.', to: 'f8sinav', guven: { anne: +1 } }] },

    f8sinav: { set: 'okul', mood: 'gergin', on: ['hoca'], lines: [
      [N, 'Arka sıradan bir kalem hızla gıcırdıyor. Sonra rahat bir nefes.', 'f8_kopya'],
      [N, 'Arka sıradaki çocuk kafasını sıraya koyup dördüncüyü boş bırakıyor.', '!f8_kopya'],
      [N, 'Sınav bitince salon boşalıyor. En arka sıralara bakıyorsun; pazartesi Lâl Hanım’ın arabası okulun önündeydi.']],
      next: 'i2ara' },

    // Mini oyun (ara): sınav salonu.
    i2ara: { set: 'gazino', lines: [
      [N, 'Salon boş. Sahnenin perdesi yarı açık. Bu salonda elli yıl önce bir şarkı yarım kalmıştı.']],
      ipucu: 'Fotoğrafçı en arkadan çeker. En arkaya bak.',
      oyun: { tur: 'ara', soru: 'Salonda kim iz bırakmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sandalye', ad: 'Basamaklar', t: 'En alt basamağın altında bir objektif kapağı. Üstüne çakıyla kazınmış: L. S.' },
          { yer: 'duvar', ad: 'Sahne perdesi', t: 'Perdenin yanında her yılın gösteri fotoğrafları. Hepsi aynı açıdan, en arka sıradan çekilmiş.' },
          { yer: 'ortu', ad: 'Sahne', t: 'Sahnenin kenarında Hoca’nın cep defteri açık duruyor. Son sayfa senin için yazılmış gibi.' },
          { yer: 'mum', ad: 'Sahne ışıkları', bos: true, t: 'Prova gecesinden beri ışıkların biri yanık kalmış. Kimse söndürmemiş.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede tebeşir izi: D. Gösteriden kalma.' }],
        sonucMetni: { tamam: 'Bir kapak, bir duvar dolusu fotoğraf, bir not. Leman her yıl buradaymış.', eksik: 'Hoca kapıdan sesleniyor: “Kapatıyorum.”' } },
      choices: [
        { t: 'Salonu taradın.', to: 'i2b', sonuc: 'tamam', adim: 't8_sandalye.sinav', set: 'hoca_notu' },
        { t: 'Salondan çıktın.', to: 'i2b', guven: { anne: -1 } }] },

    i2b: { set: 'okul', on: ['hoca'], soru: 'Hoca’dan ne isteyeceksin?', lines: [
      [N, 'Cep defterinin son sayfasında Hoca’nın kendi el yazısı: “Bakırlıya güven. Cumartesi Ocak’ta onun yanında dur. Rıza’yı sorma, unut. Ama ıslığı unutma. N.”', 'hoca_notu'],
      ['hoca', 'Bu arada arka sıradaki çocuk dördüncüyü ilk defa doğru yapmış. Senin yaptığın gibi, aynı adımlarla. Tesadüf.', 'f8_kopya'],
      ['hoca', 'Her yıl gösteriye biri gelir. En arkaya oturur. Fotoğraf çeker. Hiç tanımadım. Hep tanıdık geldi.'],
      ['hoca', 'Dün ne olduğunu bilmiyorum. Ama defterime senin için bir şey yazmışım. Kendime inanırım.', 'k5_hoca_guven'],
      ['hoca', 'Bana bir şey anlatmadın. Yine de defterime adını yazmışım. Kendime inanırım.', 'k5_hoca_kac'],
      [N, 'Hoca gözlüğünü siliyor. Sonra döküm cezvenin kapağını cebinde açıp kapatıyor.']],
      ipucu: 'Yarın Ocak’ta yedi masa olacak. Döküm masası kimin yanında duracak?',
      choices: [
        { t: '“Yarın Ocak’ta yanımda durun.”', to: 'i2c', guven: { anne: +1 }, set: 'hoca_yaninda' },
        { t: '“Yarın tarafsız kalın. Kimse unutmasın.”', to: 'i2c', guven: { kaan: +1 } }] },

    i2c: { set: 'okul', on: ['hoca'], lines: [
      ['hoca', 'Yanında dururum. Durursam unutturmam. Söz.', 'hoca_yaninda'],
      ['hoca', 'Tarafsız. Döküm hiçbir zaman tarafsız olmadı ama denerim.', '!hoca_yaninda'],
      [N, 'Hoca defterini kapatıyor. Kapıda duruyor, dışarıdan bir bisiklet zili geçiyor. Başını çeviriyor; kimse yok.']],
      next: 'i2d' },

    i2d: { set: 'okul', on: ['ece'], soru: 'Ece’ye ne diyeceksin?', lines: [
      [N, 'Sınavdan çıkınca Ece pervazda bekliyor. Bir kâğıda bir şey yazmış, katlamış.'],
      ['ece', 'Yedinciyi yazdım. Söylemeden önce bir kere görmek istedim. Yazılan gider mi, bilmiyorum.'],
      [N, 'Kâğıt avucunda. Açmıyor. Sana da uzatmıyor.'],
      ['ece', 'Yarın Ocak’ta söyleyeceğim. Kâğıda bakmadan. Ama önce sen bir şey söyle. Korkuyor musun?']],
      ipucu: 'Ece bir kelimeyi taşıyor. Sen de bir korkuyu.',
      choices: [
        { t: '“Korkuyorum. Senin kadar.”', to: 'i2e', guven: { ece: +1 }, set: 'ece_korku' },
        { t: '“Hayır. Yanındayım, korkma.”', to: 'i2e', guven: { ece: +1 } }] },

    i2e: { set: 'okul', on: ['ece'], lines: [
      ['ece', 'İyi. İkimiz korkuyorsak yarım yarım korkarız. Simit gibi.', 'ece_korku'],
      ['ece', 'Yalancı. Ama iyi bir yalan.', '!ece_korku'],
      [N, 'Ece katlı kâğıdı yırtmadan cebine koyuyor. “Kantine gel” diyor. “Arda geliyor. Bir şey söyleyecekmiş.”']],
      next: 'f8kagit' },

    // Eklenen sahne (gizem): Ece'nin kâğıdı boş.
    f8kagit: { set: 'sokak', on: ['ece'], soru: 'Kâğıdı ne yapacaksın?', lines: [
      [N, 'Hastaneye yürürken Ece telefonuna bakıyor. Cebinden katlı kâğıt kayıp kaldırıma düşüyor; fark etmiyor.'],
      [N, 'Kâğıdı yerden alıyorsun. Katın arasından bir şey görünmesi lazım, mürekkep, bir harf. Hiçbir şey yok.'],
      [N, 'Kâğıdı ışığa tutuyorsun. Kalemin bastırdığı izler var ama mürekkep yok. Yazılan gerçekten gitmiş.'],
      [N, 'Ece dönüp “Geliyor musun?” diye sesleniyor.']],
      ipucu: 'Bir kelime kâğıttan gittiyse tek bir yeri kalmıştır: ağız.',
      choices: [
        { t: '“Ece, kâğıdın boş. Kelime gitmiş.”', to: 'i3', set: 'f8_bos', guven: { ece: +1 } },
        { t: 'Kâğıdı katla, bir şey demeden ona geri ver.', to: 'i3', set: 'f8_sustu' }] },

    i3: { set: 'hastane', on: ['ece', 'arda'], lines: [
      [N, 'Öğlen hastane kantini. Ece iki çay almış; birini sana uzatıyor. Arda yanında, önlüğünü çıkarmamış.'],
      [N, 'Ece boş kâğıdı masaya, çayının yanına koymuş. Arada bir bakıyor. “Demek söylemek zorundayım” diyor. “Başka yolu yok.”', 'f8_bos'],
      [N, 'Ece katlı kâğıdı açmadan cebinde tutuyor. Bilmiyor. Sen biliyorsun.', 'f8_sustu'],
      ['ece', 'Yarın Ocak’ta yeter diyeceğim. Önce yedinciyi söyleyeceğim. Sonra yeter.'],
      ['ece', 'Babam yazdı. “Kolileri bir daha açmayacağım. Sizi bekleyeceğim.”'],
      [N, 'Arda bardağını iki eliyle tutuyor. Gözünü Ece’den ayıramıyor.'],
      ['arda', 'Bir şey söylemem lazım. O gün kahveni ben yaptım. Fincanı ben tuttum. Gitmeni istemedim. Pirinç biliyordu.'],
      [N, 'Ece çayını tabağa bırakıyor. Arda’ya bakıyor, sonra sana.']],
      next: 'i3b' },

    i3b: { set: 'hastane', on: ['ece', 'arda'], soru: 'Ece’ye ne diyeceksin?', lines: [
      ['ece', 'Ben de istemedim. Sen “gitme” dedin. O “gitme” dedi. Ben de “ertelensin” dedim. Hepimiz aynı şeyi istedik.', 'k3_ece_gitme'],
      ['ece', 'Sen bana “git” dedin. Sen tek kişiydin. Herkes kalmamı istedi, bir sen gitmemi.', 'k3_ece_git'],
      ['arda', 'Ben pirinç ailesindenim. Beklemeyi bilirim. Ama Ece beklemek zorunda değil.'],
      [N, 'Hemşire masaya bir kart bırakıyor. “Biri size bıraktı” diyor. Siyah, kenarları gümüş.'],
      [N, 'Sabahki hemşire bu. Kızına yetişememiş ama telefonda konuşmuş. Kartı bırakanı anlatıyor: gümüş saçlı, saçında çiçek yok, Nermin Hanım’ın kapısında on dakika durmuş, girmemiş.', 'f8_hemsire'],
      [N, 'Hemşire kim bıraktı diye sormana fırsat vermeden koridorda kayboluyor.', '!f8_hemsire'],
      [N, 'Kartın arkasında: “Bakırın torunu, bu akşam yedide. Yalnız gel ya da gelme. L.”']],
      ipucu: 'Ece’nin yanında kim olacağını yarın sen değil, Ece seçecek. Ama bugün ona bir şey söyleyebilirsin.',
      choices: [
        { t: '“Yarın senin yanındayım. Ne dersen de.”', to: 'i4', guven: { ece: +1 } },
        { t: '“Arda haklı. Bu senin kararın.”', to: 'i4', guven: { arda: +1, ece: +1 } }] },

    i4: { set: 'hastane', on: ['arda'], soru: 'Amcaya ne diyeceksin?', adim: 't8_sandalye.amca', lines: [
      [N, 'Kardiyoloji koridoru. Arda’yla nişanlı amcanın odasına giriyorsunuz. Ceketi sandalyenin arkasında, cebinde solmuş çiçek.'],
      [N, 'Amca seni tanıyor. Başını eğiyor.'],
      [N, 'Kırk yıl önce Hayriye’yle evlenecekmiş. Düğünü “ertelensin” diye dilemiş. Korkmuş. Sonra Hayriye on yıl önce ölmüş.'],
      [N, 'Amca hiç yeter demedi. Çünkü söylemediği kelimeyi kaybetmekten korkuyordu.'],
      ['arda', 'Söylersen pirinç alamaz. Kural böyle. Söyle amca.'],
      [N, 'Amca dudaklarını kıpırdatıyor. Ses çıkmıyor. Elleri battaniyenin üstünde titriyor.']],
      ipucu: 'Kırk yıldır söylenmemiş bir kelime. Yalnızca söylemesi için cesaret lazım.',
      choices: [
        { t: 'Elini tut: “Fısılda. Sadece Hayriye duysun.”', to: 'i4b', set: 'amca_soyle', guven: { arda: +1 } },
        { t: 'Bırak. “Hazır olduğunuzda.”', to: 'i4b', guven: { anne: +1 } }] },

    i4b: { set: 'hastane', on: ['arda'], lines: [
      [N, 'Amca kulağına eğiliyor. Bir kelime fısıldıyor, Hayriye’nin adıyla birlikte. Sonra “Yeter” diyor.', 'amca_soyle'],
      [N, 'Arda’nın telefonu titriyor. Annesinden bir fotoğraf: Köpük’ün duvarındaki saat on biri sekiz geçiyor. Kırk yıl sonra yürüyor.', 'amca_soyle'],
      ['arda', 'Hiçbir şey kaybetmedi. Kural doğruymuş. Söylenen kelime pirince kalmaz.', 'amca_soyle'],
      [N, 'Amca gözlerini kapatıyor. Cebindeki çiçeğe dokunuyor. Arda kapıyı yavaşça kapatıyor.', '!amca_soyle'],
      [N, 'Koridorda Arda duvara yaslanıyor. “Kırk yıl” diyor. “Bir kelime için.” Önlüğünün cebinden bir peçete çıkarıp gözlerini siliyor.'],
      [N, 'Saat altı buçuk. Kart cebinde. Sahil yolu uzun.']],
      next: 'f8kapi' },

    // Eklenen sahne (komplikasyon): Arda peşinden geliyor.
    f8kapi: { set: 'sokak', mood: 'gece', on: ['arda'], soru: 'Arda’yı ne yapacaksın?', lines: [
      [N, 'Gazinonun palmiyelerine geldiğinde arkanda bir bisiklet zili çalıyor. Arda, hastaneden beri peşindeymiş.'],
      ['arda', 'Kart “yalnız gel” diyor. Biliyorum. Ama ben pirinç ailesindenim, kapıda beklerim. Bekleyiş içeri girmez.'],
      [N, 'Gazinonun kapısındaki adam ikinizi tartıyor. Bir sigara yakıyor, kapıyı kapatmıyor.'],
      [N, 'Arda’nın bisikletinin sepetinde bir termos var. Pirinç kokuyor. “Soğumasın diye” diyor, neyin soğumasın diye olduğunu söylemiyor.']],
      ipucu: 'Yalnız gitmek bir söz. Yalnız kalmak başka bir şey.',
      choices: [
        { t: '“Dön, Arda. Yalnız gideceğim.”', to: 'i5', set: 'f8_yalniz' },
        { t: '“Kapıda bekle. Yarım saatte çıkmazsam gir.”', to: 'i5', guven: { arda: +1 } }] },

    i5: { set: 'gazino', mood: 'gece', on: ['lal'], lines: [
      [N, 'Gümüş Fincan’ın tabelası bu akşam eksik yanıyor: GÜMÜŞ FİNCA. Gazino bomboş.'],
      [N, 'Lâl Hanım bir masada oturuyor. Gri, düğmesiz bir kazak. Saçında orkide yok. Önünde iki boş gümüş zarflı fincan.'],
      ['lal', 'Yalnız geldin. İyi. Otur.'],
      ['lal', 'Ben yalan söylemem, çocuk. Eksik söylerim. Sor bakalım.'],
      [N, 'Masaya oturuyorsun. Yeleğin üstünde. En üst düğme yeni dikilmiş, gümüş değil, kemik.'],
      ['lal', 'Annem bu gazinoyu bana on altı yaşımda bıraktı. O yaz öldü. Gümüşü de, kelimeleri de, rafları da bıraktı.'],
      [N, 'Lâl Hanım kazağının boş düğme deliklerini parmağıyla yokluyor. Bir tanesinde bir iplik kalmış.']],
      next: 'f8raf' },

    // Eklenen sahne (gizem): rafta yeni bir şişe.
    f8raf: { set: 'gazino', mood: 'gece', on: ['lal'], soru: 'Rafa yaklaşınca ne yapacaksın?', lines: [
      [N, 'Lâl Hanım bir şey almak için mutfağa geçiyor. Sahne perdesinin önündeki raf yarım adım ötende.'],
      [N, '“Hayır” şişesinin yeri boş. Yanında yeni, hâlâ ılık bir şişe var. Etiketinde senin adın ve K. harfi.'],
      [N, 'Rafın en ucunda, tozlu bir köşede elli yıllık şişeler. Etiketlerin mürekkebi solmuş.']],
      ipucu: 'Gümüş dokunanı hatırlar. Okuyanı da.',
      choices: [
        { t: 'Senin adının şişesine dokun.', to: 'f8raf2', set: 'f8_sise' },
        { t: 'Tozlu köşedeki etiketleri oku.', to: 'f8raf2', set: 'f8_etiket' }] },

    f8raf2: { set: 'gazino', mood: 'gece', on: ['lal'], lines: [
      [N, 'Cam parmaklarının altında ısınıyor. Kulağında bir ses: Kaan’ın sesi, adını söylüyor. Bir kere, yarım, sonra susuyor.', 'f8_sise'],
      [N, 'Solmuş etiketlerden birinde iki kelime okunuyor: “elveda · N.” Bu harfi tanıyorsun. Bu mahallede tek bir N var.', 'f8_etiket'],
      [N, 'Mutfaktan bir tepsinin şıngırtısı geliyor. Kapı açılıyor. Elini raftan çekiyorsun. Lâl Hanım görmüş mü, görmemiş mi, belli değil.']],
      next: 'i5kanit' },

    // Mini oyun (kanıt): Lâl'e ne gösterirsin?
    i5kanit: { set: 'gazino', mood: 'gece', on: ['lal'], lines: [
      ['lal', 'Bir şey göster. Neyi bildiğini göster.']],
      ipucu: 'Eksik söyleyen birine eksik parçayı göster.',
      oyun: { tur: 'kanit', kim: 'lal', soru: 'Lâl Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'yelek', ad: 'Anneannenin yeleği', t: 'En üst düğmesi kesilmiş. Pazar gecesi yakana bir el dokunmuştu.', sonuc: 'dogru', tepki: 'Lâl Hanım yeleğe bakıyor. “Düğmeyi ben aldım” diyor. “Nermin’e verdim. Saniye seni çağırıyor sansın diye.”' },
        { id: 'negatif', delil: 'negatif', sonuc: 'dogru', tepki: 'Negatifi görünce Lâl Hanım’ın elleri masanın altına kayıyor. Uzun süre bir şey demiyor.' },
        { id: 'program', delil: 'program_1974', sonuc: 'dogru', tepki: '“Fotoğraflar: Leman Sarraf.” Lâl Hanım kendi adını okuyamıyor; gözleri kayıyor.' },
        { id: 'kart', ad: 'Gümüş Fincan kartı', t: 'Kendi kartı.', sonuc: 'yanlis', tepki: '“Benim kartım bende de var” diyor. Gülümsüyor.' }] },
      choices: [
        { t: 'Lâl Hanım itiraf etti.', to: 'i5b', sonuc: 'dogru', adim: 't8_sandalye.lal', set: 'lal_itiraf' },
        { t: 'Lâl Hanım gülümsedi.', to: 'i5b', guven: { anne: -1 } }] },

    i5b: { set: 'gazino', mood: 'gece', on: ['lal'], soru: 'Lâl Hanım’a ne diyeceksin?', lines: [
      ['lal', 'Evet, kapıyı ben açtım. Kaan’ın cebinden anahtarı ben aldım. Nermin bir adım attı. Gümüş bir çizgiyi silebilir.', 'lal_itiraf'],
      ['lal', 'Yeni bir teklif. Yarın Ocak’ta cezveyi kendi isteğinle gümüşe ver. Kaan’ın verdiği kelimeyi, senin adını, geri veririm. Nermin’e de çizgisini.'],
      ['lal', 'Saniye’nin özrünü vermem. O benim.'],
      [N, 'Önündeki iki boş fincana bakıyor. Gümüş zarflar kararmış.'],
      ['lal', 'Gümüş saklar. Ama kendi bekçisinden aldığını saklamaz, yok eder. Ben kendi adımı ancak bakırın söylediğiyle geri alabilirim.'],
      [N, 'Kuliste ağlayan kız. Aynı yüz, elli yıl sonra. Kimse ona adıyla seslenmemiş.', 'k7_lale_acima'],
      [N, 'Herkesin kelimesini bir rafa dizmiş bir kadın. Şimdi bir şey daha istiyor.', 'k7_lale_ofke']],
      ipucu: 'Elli yıldır kimse ona adıyla seslenmedi. Sen seslenebilirsin. Ya da kapıyı kapatabilirsin.',
      choices: [
        { t: 'Ona adıyla seslen: “Leman.”', to: 'i5c', set: 'k8_lal_leman', guven: { anne: -1, defne: +1 },
          buyuk: 'Lâl Hanım’a adıyla seslendin: Leman.' },
        { t: '“Hayır. Cezve gümüşe gitmeyecek.”', to: 'i5c', set: 'k8_lal_hayir', guven: { anne: +1 },
          buyuk: 'Lâl Hanım’ın ikinci teklifine hayır dedin.' }] },

    i5c: { set: 'gazino', mood: 'gece', on: ['lal'], lines: [
      [N, 'Lâl Hanım’ın yüzü bir an çocuk yüzü oluyor. Elleri titriyor. Ağzını açıyor; kendi adı gelmiyor.', 'k8_lal_leman'],
      ['lal', 'Elli yıl. Elli yıldır kimse... Git. Lütfen git.', 'k8_lal_leman'],
      ['lal', 'Hayır. Ne güzel kelime. Kaan onu senin için geri aldı. Senin adını vererek.', 'k8_lal_hayir'],
      [N, 'Lâl Hanım fincanlardan birini çevirip tabağa kapatıyor. Tık.', 'k8_lal_hayir'],
      [N, 'Kapıdan çıkarken arkandan sesleniyor: “Yarın. Yokuşta. Ocak sana gelecek.”']],
      next: 'i5d' },

    i5d: { set: 'sokak', mood: 'gece', on: ['kaan', 'arda?!f8_yalniz'], soru: 'Kaan’a ne anlatacaksın?', lines: [
      [N, 'Palmiyelerin altında Kaan bekliyor. Hastaneden koşarak gelmiş; nefesi düzensiz.'],
      [N, 'Arda da orada, saatine bakıyor. “Yirmi sekiz dakika” diyor. “İki dakika sonra girecektim.”', '!f8_yalniz'],
      [N, 'Kaan’a nerede olduğunu Arda söylemiş; hastanenin önünde karşılaşmışlar.', 'f8_yalniz'],
      ['kaan', 'Yalnız gitmeni istemedim. O kadına yine yalnız gittin.'],
      [N, 'Bileğine bağladığın ip parmaklarının arasında, saat yönünde dönüyor. Bütün gün durmamış.', 'f8_ip'],
      [N, 'Avucunda sabah verdiğin nane şekerinin kâğıdı, buruşmuş. Atmamış.', 'f8_nane'],
      [N, 'İskeledeki öpücüğü düşünüyor. Elini tutmak istiyor, tutmuyor.', 'k7_kaan_opucuk'],
      [N, 'Cumartesiden sonra demiştin. Cumartesi yarın.', 'k7_kaan_bekle'],
      [N, 'Hayır demiştin. Yine de burada.', 'k7_kaan_hayir'],
      ['kaan', 'Ne istedi? Senden ne istedi?'],
      [N, 'Rafta senin adının şişesine dokunduğunda duyduğun ses aklında. Aynı ses şimdi karşında, adını söyleyemiyor.', 'f8_sise']],
      ipucu: 'Kaan bir kere bu kadına yalan söylemişti. Şimdi sen ona doğruyu söyleyebilirsin.',
      choices: [
        { t: 'Hepsini anlat: teklifi, adını, çizgiyi.', to: 'i6', guven: { kaan: +1 }, set: 'kaana_teklif' },
        { t: '“Yarın. Ocak’ta öğrenirsin.”', to: 'i6', guven: { kaan: -1 } }] },

    i6: { set: 'bahce', mood: 'gece', on: ['nermin', 'kaan'], lines: [
      [N, 'Kaan dinliyor. “Benim için cezveyi verme” diyor. “Adını bir gün yeniden söylemeyi öğrenirim. Kelimesi kelimesine.”', 'kaana_teklif'],
      [N, 'Gece on. Ambulans Nermin Hanım’ı eve getiriyor. Doktorlar bir şey bulamamış. “Evinde daha iyi olur” demişler.'],
      [N, 'Sedyeyi çizginin üstünden geçiriyorlar. Nermin Hanım gözlerini açmadan derin bir nefes alıyor.'],
      ['kaan', 'Hâlâ uyumuyor. Hâlâ uyanmıyor. Arada bir yerde.'],
      [N, 'Kaan yatağın başında. Defne kapıda, mineli fincanı elinde, babaannesine bakıyor.']],
      next: 'i6b' },

    // Eklenen sahne: gece kim nöbet tutacak?
    f8nobet: { set: 'bahce', mood: 'gece', on: ['kaan'], soru: 'Bu gece nerede kalacaksın?', lines: [
      [N, 'Defne içeri girince Kaan kapıda sana dönüyor. Gözlerinin altı daha da morarmış; iki gecedir uyumadı.'],
      ['kaan', 'Ben uyuyakalırsam... Geçen gece uyuyakaldım. Anahtar cebimden gitti.'],
      [N, 'Yokuşun başında senin evin ışığı yanıyor. Anneannen akşamdan beri telefonu açmadı.'],
      [N, 'Kapının yanındaki hasır sandalye boş. Elli yıldır ilk gece kimse oturmuyor.']],
      ipucu: 'Bir kapıda nöbet tutmak, başka bir kapıyı boş bırakmaktır.',
      choices: [
        { t: '“Kalıyorum. Sen uyu, ben beklerim.”', to: 'i7', set: 'f8_kal', guven: { kaan: +1 } },
        { t: '“Eve gitmem lazım. Anneannem.”', to: 'i7', guven: { anne: +1 } }] },

    i6b: { set: 'bahce', mood: 'gece', on: ['defne'], soru: 'Defne’ye teklifi anlatacak mısın?', lines: [
      [N, 'Defne kapının dışına çıkıp çizginin önünde duruyor. Kurdelesiz saçları omzunda.'],
      ['defne', 'O kadın sana bir şey teklif etti. Yüzünden belli. Bu kişinin “ben”i teklifin içinde var mı?'],
      [N, 'Yok. Lâl Hanım senin adını, Nermin’in çizgisini saydı. Defne’nin kelimesini anmadı bile.'],
      ['defne', 'Yine kimse saymadı. Alıştım.']],
      ipucu: 'Defne’nin kelimesi kimsenin pazarlığında yok. Ona doğruyu söylemek acıtır. Söylememek de.',
      choices: [
        { t: '“Yok. Ama yarın senin kelimeni ben soracağım.”', to: 'f8nobet', guven: { defne: +2 } },
        { t: '“Bilmiyorum Defne. Yarın görürüz.”', to: 'f8nobet', guven: { defne: -1 } }] },

    i7: { set: 'sokak', mood: 'sihir', on: ['anne', 'nermin'], son: true, lines: [
      [N, 'Eve döndüğünde kese yerinde değil. Masada dokuz zeytin çekirdeği ve bir not: “Bu sefer ben ödeyeceğim. Sen yeter ödedin.”', '!f8_kal'],
      [N, 'Yokuştan aşağı koşuyorsun. Nermin Hanım’ın mutfağında ışık var. Anneannen ocağın başında, bakır cezve elinde.', '!f8_kal'],
      [N, 'Gece yarısı Nermin Hanım’ın odasında uyuklarken mutfaktan bakır kokusu geliyor. Kaan koltukta, ağzı açık uyuyor.', 'f8_kal'],
      [N, 'Mutfak kapısının aralığından mor bir hırka görünüyor. Anneannen ocağın başında, bakır cezve elinde. Masada dokuz zeytin çekirdeği ve bir not: “Bu sefer ben ödeyeceğim. Sen yeter ödedin.”', 'f8_kal'],
      [N, 'Fincana eğiliyor: “Nermin uyansın.” Kelimesi kelimesine. Ne eksik ne fazla.'],
      [N, 'Yan odadan bir öksürük. Sonra bir ses. Nermin Hanım kapıda, bastonsuz. Yürüyor.'],
      [N, 'Anneannen sana dönüyor. Ağzını açıyor, bütün hayatı boyunca söylediği kelimeyi arıyor. “Ku...” Gelmiyor. Bugün en çok söylediği kelime: kuzum.'],
      ['nermin', 'Saniye. Ben de bir kere bir şey diledim. Sana söylemedim. Elli yıl önce. Ben de bir kelime kaybettim.'],
      [N, 'Gazinodaki solmuş etiket aklına geliyor: elveda, N.', 'f8_etiket'],
      [N, 'Anneannen cezveyi tezgâha bırakıyor. İki kadın mutfağın iki ucunda. Aralarında bir masa, iki sandalye.']],
      gelecek: 'Gelecek bölümde: Vedasız Gidilmez. Nermin’in dileği. Gümüşün mahzeni. Ve yokuşa gelen yedi fener.' }
  }
};
