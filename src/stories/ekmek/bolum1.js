import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 1: "Ucunu da Yedim"
// Kanon: docs/EKMEK_KANON.md
// Mekânlar: ev/gece (soğuk açılış), ev/safak (evin, Abbasağa), apartman (merdiven), sokak/safak (Beşiktaş çarşı),
//   kafe/safak (Hamdi Fırını, tezgâh), iskele/safak (Beşiktaş iskelesi), ev (öğlen), ev/gece (akşam).
// KARAKTERLER: anne, gamze, hamdi, doruk, berk, mujgan (mesajla).
// Bu bölümün bayrakları:
//   bahane_migren / bahane_babaanne / bahane_durust   işe gitmemek için yazdığın mesaj (2, 4, 8. bölümde geri döner)
//   ekmek_al / ekmek_ver                              fırındaki son sıcak ekmek (3. ve 10. bölümde geri döner)
//   ucu_kos / ucu_birak                               ekmeği kapan köpek (Ucu; 3, 7, 10. bölüm)
//   izin_ver / yuz_bulanik / izin_yok                 Doruk’un sorusu: video paylaşılsın mı (2, 6, 9. bölüm)
//   gece_kapat / gece_oku / gece_doruk                gece telefon patlarken

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md "Görevler ve mini oyunlar"):
//   a0 soğuk açılış oldu (soguk: true; bölüm kartı a1'e taşındı) · g1ara pijamayla çarşıda saklan (ara)
//   a5 ve a8b süreli karar (varsayılan: ekmeği ver / köpeği bırak) · g1gamze kapıda Gamze (uzun konuşma)
//   g1mujgan Müjgan Hanım'la yazışma (sohbet) · g1sira annene sabahı sırayla anlat (sıra) · g1bonus görev ödülü
//   Yeni bayraklar (sonraki bölümler kullanmaz): g1_gamze_kira / g1_gamze_mimar / g1_gamze_yesil
export const bolum1 = {
  start: 'a0',
  gorevler: [
    { id: 'e1_ekmek', ad: 'Sadece ekmek al', alt: 'Annen iki sıcak ekmek istedi. Basit bir iş. Değil mi?',
      adimlar: [{ id: 'gizli', ad: 'Pijamayla çarşıda görünme' }, { id: 'iyilik', ad: 'Son sıcak ekmeği paylaş' }, { id: 'mujgan', ad: 'Müjgan Hanım’ı yatıştır' }, { id: 'anne', ad: 'Annene sabahı sırayla anlat' }], gerek: 3,
      odul: { guven: { hamdi: +1 }, not: 'Hamdi Usta sana daha çok güveniyor · bonus sahne: gece yarısı mutfak' } },
    { id: 'e1_yan', ad: 'Sarı köpek', yan: true, alt: 'Fırının önünde yatan sarı köpek seni gözüne kestirdi.',
      adimlar: [{ id: 'birak', ad: 'Köpeğe ekmeği bırak' }],
      odul: { not: 'Bir köpek seni unutmayacak. Köpekler unutmaz.' } }],
  nodes: {
    a0: { set: 'ev', mood: 'gece', soguk: true, on: ['anne'], lines: [
      [N, 'Saat dokuz kırk. Gece. Telefonun durmadan titriyor. Komodinin üstünde kendi kendine yürüyor.'],
      [N, 'Ekranda kendi yüzün var. Lacivert pijama, üstünde küçük sarı ördekler. Koltuğunun altında bir ekmek.'],
      [N, 'Videonun altında bir sayı: bir milyon iki yüz bin. Sen bakarken bir milyon üç yüz bin oluyor.'],
      ['anne', 'Teyzen on birinci kere attı! On birinci! “Bu bizimki mi” diyor. Bizimki tabii! Ördekleri ben aldım!'],
      [N, 'Yorumlar akıyor. “Bu ben.” “Bu benim hayatım.” “Abi ördekler.” “Köpeğe adalet.”'],
      [N, 'Bu sabah sadece ekmek almaya çıkmıştın. On dört saat önce.']],
      next: 'a1' },

    a1: { set: 'ev', mood: 'safak', bolum: 'Bölüm 1 · Ucunu da Yedim', on: [], lines: [
      [N, 'Sabah yedi on iki. Alarm üçüncü kez çalıyor. Üçüncü kez erteliyorsun.'],
      [N, 'Dün gece ikiye kadar ofistesin. Uykum Yatak, Merter, muhasebe katı. Çeyrek kapanışı. Dört yüz on iki fatura, bir tane kayıp kuruş.'],
      [N, 'Kuruşu gece bir elli sekizde buldun. Bir kahve makinesinin faturasındaydı. Kimse alkışlamadı. Işıkları sen kapattın.'],
      [N, 'Eve taksiyle döndün. Taksici yol boyu yatak fiyatlarını sordu. “Sizde ortopedik var mı abla, abi?” Uykum Yatak’ta çalıştığını söylemek hataydı.'],
      [N, 'Saat ikide yattın. Dört saat on iki dakika uyku. Telefonundaki uygulama bunu kırmızıyla yazıyor, altında bir tavsiye: “Biraz dinlenin.”'],
      [N, 'Telefon titriyor. “Muhasebe Katı” grubu. Müjgan Hanım’dan mesaj: “Bugün kapanışın ikinci günü. Herkes sekiz buçukta masasında. İstisna yok.”'],
      [N, 'Altında üç kişi hemen “Tamam Müjgan Hanım” yazmış. Biri bir de bir kalp koymuş, Müjgan Hanım kalbi beğenmemiş.'],
      [N, 'Tavana bakıyorsun. Tavanda bir çatlak var, Kapadokya’ya benziyor. Vücudun tek bir şey söylüyor. Bugün olmaz.'],
      [N, 'Parmakların yazmaya başlıyor. Ne yazacaksın?']],
      ipucu: 'Bir yalan bir gün sürer, bir doğru bir ömür. Ama bugün ikisi de seni birilerinin karşısına çıkaracak.',
      choices: [
        { t: '“Sabah migrenim tuttu, gelemiyorum. Kusura bakmayın.”', to: 'a1b', set: 'bahane_migren' },
        { t: '“Babaannem gece hastaneye kaldırıldı, yanındayım.”', to: 'a1b', set: 'bahane_babaanne', guven: { mujgan: -1 } },
        { t: '“Bugün gelemiyorum. Tükendim. Bir gün lazım. Yarın buradayım.”', to: 'a1b', set: 'bahane_durust', guven: { mujgan: +1 } }] },

    a1b: { set: 'ev', mood: 'safak', on: [], lines: [
      [N, 'Gönder. İki gri tik. İki mavi tik. Müjgan Hanım yazıyor… yazmayı bırakıyor… yine yazıyor.'],
      [N, 'Sonunda: “Geçmiş olsun. Bol su için.” Bir saniye sonra bir mesaj daha: “Migrende ışığa çıkmayın.”', 'bahane_migren'],
      [N, 'Sonunda: “Çok geçmiş olsun. Hangi hastane? Bir çiçek gönderelim.” Parmakların donuyor. Babaannen sen on bir yaşındayken öldü.', 'bahane_babaanne'],
      [N, 'Hastane adını yazmıyorsun. Telefonu yüzüstü çeviriyorsun. Çiçek sorusu ekranda kalıyor, bir mayın gibi.', 'bahane_babaanne'],
      [N, 'Sonunda tek bir kelime: “Tamam.” Noktası bile var. Gruptaki üç kişi sana özelden “Nasıl yaptın bunu” yazıyor.', 'bahane_durust'],
      [N, 'Telefonu yastığın altına sokuyorsun. Gözlerini kapatıyorsun. Dört saniye. Beş.'],
      [N, 'Kapı çalıyor. Tak tak tak. Annenin vuruşu. Üç vuruş ve bir ses tonu.']],
      next: 'a2' },

    a2: { set: 'ev', mood: 'safak', on: ['anne'], tepki: [{ satir: 1, secenekler: [{ t: 'Beş dakika anne.', y: 0, cevap: 'Beş dakikada ekmek soğur.' }, { t: 'Giderim, giderim.', y: 1, ifade: 'gulumse', cevap: 'Aferin. Sıcak olsun.' }, { t: 'Sen git.', y: -1, ifade: 'kizgin', cevap: 'Menemen kendi kendine mi pişecek?' }] }], lines: [
      [N, 'Annen kapıda. Emekli edebiyat öğretmeni. Elinde tahta kaşık, gözlüğü başının üstünde.'],
      ['anne', 'Evdesin. Biliyorum evdesin, terliğin kapının önünde. Madem evdesin, Hamdi’den iki sıcak ekmek al.'],
      ['anne', 'Menemeni ocağa koydum. Ekmeksiz menemen, noktasız cümle gibidir.'],
      [N, 'Annenin her cümlesi bir dilbilgisi dersiyle biter. Otuz yıl lise. Hâlâ geçmedi.'],
      ['anne', 'Bir de pijamayla gitme. Beşiktaş’tasın. Herkes görür.'],
      [N, 'Pijamaya bakıyorsun. Lacivert, sarı ördekli. Annen geçen bayram almıştı, “indirimdeydi” diye.'],
      [N, 'Üstüne babanın eski montunu geçiriyorsun. Ayağına banyo terliğini. Pijama kalıyor. Kim görecek ki?']],
      next: 'a3' },

    a3: { set: 'apartman', on: [], lines: [
      [N, 'Merdiven boşluğu. Abbasağa, dört katlı bir apartman, asansörü yok. Merdivende kızarmış ekmek kokusu var, senin değil.'],
      [N, 'İkinci katta Şükran Teyze’nin kapısı aralanıyor. Gözü önce terliğine iniyor, sonra ördeklere.'],
      [N, '“Hayırdır?” diyor. Sadece bu kadar. Kapı kapanıyor. İçeriden bir telefon sesi: “Nermin, bizim üst kattaki pijamayla çıktı.”'],
      [N, 'Apartmanın kapısı gıcırdıyor. Dışarıda kasım. Hava taze, yüzüne bir martı çığlığı çarpıyor.']],
      next: 'g1ara' },

    // Mini oyun (ara): pijamayla çarşı. Saklanacak yer bul.
    g1ara: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Çarşının girişinde duruyorsun. Lacivert pijama, sarı ördekler, babanın montu, banyo terliği. Annen haklıydı. Herkes görür.'],
      [N, 'Fırına kadar iki yüz metre. Kimseye görünmeden gidebilir misin?']],
      ipucu: 'Çarşıda herkes birbirine bakar. Kimsenin bakmadığı yer, en çok iş yapanın gölgesidir.',
      oyun: { tur: 'ara', soru: 'Pijamayla çarşıdasın. Kimse görmeden fırına git: saklanacak yer bul.', gerek: 2, hak: 3,
        noktalar: [
          { x: 30, y: 46, ad: 'Simitçi şemsiyesi', t: 'Simitçinin şemsiyesinin altı. Ördekler gölgede kalıyor. Simitçi bir şey demiyor. Simitçiler her şeyi görür, hiçbir şey demez.' },
          { x: 72, y: 36, ad: 'Gazete bayii', t: 'Bayinin gazete standının arkası. Manşetlerin arasında kayboluyorsun. Bayi: “Abi, abla, gazete alacak mısın?” Almıyorsun. Saklanıyorsun.' },
          { x: 54, y: 68, ad: 'Arka sokak', t: 'Fırının arka sokağı. Kimse yok. Bir tek sarı, iri bir köpek. Köpek sana bakıyor. Kimseye söylemeyecek gibi bakıyor.' },
          { x: 16, y: 28, ad: 'Kartal heykeli', bos: true, t: 'Kartalın arkasına saklanıyorsun. Bütün çarşı kartala bakar. Yani sana.' },
          { x: 86, y: 62, ad: 'Balıkçı tezgâhı', bos: true, t: 'Balıkçı hortumu sana çeviriyor. Yanlışlıkla. Herhalde yanlışlıkla. Bir ördeğin ıslandı.' },
          { x: 40, y: 22, ad: 'Çay bahçesi', bos: true, t: 'İki emekli seni süzüyor. Biri öbürüne fısıldıyor. Öbürü başını sallıyor: “Gençler artık böyle.”' }],
        sonucMetni: { tamam: 'Gölgeden gölgeye, fırının kapısına vardın. Kimse görmedi. Bir köpek hariç. Bir de bir simitçi.', eksik: 'Bütün çarşı seni gördü. Bir martı bile gördü. Fırına yine de varıyorsun.' } },
      choices: [
        { t: 'Pijamayla çarşıdan görünmeden geçtin.', to: 'a4', sonuc: 'tamam', adim: 'e1_ekmek.gizli' },
        { t: 'Pijamayla çarşıdan herkesin gözü önünde geçtin.', to: 'a4' }] },

    a4: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Sabah yedi elli. Beşiktaş Çarşı. Balıkçılar tezgâhlara hortumla su sıkıyor. Kartal heykelinin başında iki güvercin tartışıyor.'],
      [N, 'Simitçi tablasını kuruyor. Bir kedi ona bakıyor, o kediye. İkisi de bu sabahı daha önce yaşamış gibi.'],
      [N, 'Bir kurye motoruyla kaldırımdan geçiyor, durup sana bakıyor. Ördeklere. Kaskının içinden bir kahkaha. Gidiyor.'],
      [N, 'Kafede çay içen iki emekli seni süzüyor. Biri öbürüne bir şey fısıldıyor. Öbürü başını sallıyor: “Gençler artık böyle.”'],
      [N, 'Arka sokakta yeşil bir tabela: “Hamdi Fırını · 1979.” Altında el yazısıyla bir kâğıt: “Ekmek sıcak. Usta sinirli.”'],
      [N, 'Fırının önünde bir köpek yatıyor. Sarı, iri, bir kulağı dik, öbürü katlı. Kulağında belediyenin sarı küpesi. Üstünde bir numara: üç bin dört yüz on yedi.'],
      [N, 'Köpek bir gözünü açıyor. Sana değil, kapıya bakıyor. Kapı açılınca sıcak bir hava sokağa dökülüyor.']],
      next: 'a5' },

    a5: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      [N, 'İçerisi sıcak. Raflarda somunlar, tepsilerde pide, camın arkasında bir tabak un kurabiyesi.'],
      [N, 'Tezgâhta bir kadın. Saçı bir kalemle tutturulmuş. Sol kaşında un var, haberi yok. Bir defterle bir hesap makinesi arasında gidip geliyor.'],
      ['gamze', 'Günaydın. Sıcak mı, dünkü mü? Sıcak bir tane kaldı. Dünkü yarı fiyat, ucu biraz serttir, karakteri vardır.'],
      [N, 'Aşağıdan, merdivenin dibinden gür bir ses: “Gamze! İkinci tepsi on dakika! Kimseye söz verme!”'],
      ['gamze', 'Babam. Aşağıda fırının başında. Sabah dörtten beri. Bugün kendi kendine konuşuyor, hayırdır.'],
      [N, 'Gamze’nin defterinin kenarında bir hesap: kira, un, elektrik. Kiranın yanına kırmızıyla bir soru işareti konmuş. İki tane.'],
      [N, 'Kapı açılıyor. Kasketli, yaşlı bir adam. Elinde örgü file. Yavaşça tezgâha geliyor, gözü son sıcak ekmekte.'],
      [N, '“Kızım bir sıcak” diyor. “Hanım hastalandı, sıcak ister. Dünkü yemez o.” Sonra seni görüyor. Önce sen gelmişsin.'],
      [N, 'Gamze ikinize bakıyor. Ekmek tezgâhın ortasında, buğusu kâğıda vuruyor. Ne yapacaksın?']],
      ipucu: 'Tek bir sıcak ekmek. Kimin elinde gideceği, bu fırının seni nasıl hatırlayacağını belirler.',
      sure: 8,
      choices: [
        { t: 'Sıcağı al. Ben önce geldim. Annem de bekliyor.', to: 'a6', set: 'ekmek_al', guven: { gamze: -1 } },
        { t: '“Amca, siz alın.” Sen dünküyü al.', to: 'a6', set: 'ekmek_ver', guven: { gamze: +1, hamdi: +1 }, adim: 'e1_ekmek.iyilik', varsayilan: true }] },

    a6: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      [N, 'Sıcak ekmeği alıyorsun. Amca bir şey demiyor. Dünküyü fileye koyuyor, yavaşça çıkıyor. Kapının zili bir kere çalıyor.', 'ekmek_al'],
      [N, 'Gamze parayı alıyor, üstünü veriyor. “Afiyet olsun” diyor. Ses tonunda bir virgül var.', 'ekmek_al'],
      [N, 'Amca sıcak ekmeği göğsüne bastırıyor. “Allah razı olsun” diyor. Kapının zili bir kere çalıyor.', 'ekmek_ver'],
      [N, 'Gamze dünkü ekmeği kâğıda sarıyor. Bir de cam kavanozdan bir un kurabiyesi çıkarıp kâğıdın içine atıyor. “Bu benden. İyilik cezası.”', 'ekmek_ver'],
      [N, 'Merdivenden ağır adımlar. Önlüklü, beyaz bıyıklı bir adam çıkıyor, iki eli unlu, kolunda bir yanık izi. Hamdi Usta.'],
      ['hamdi', 'Bak evladım. Bir şey söyleyeceğim. Sıcak ekmeğin ucu yolda yenir. Eve ucu duran ekmek götüren insana güvenmem.'],
      ['gamze', 'Baba, müşteriye felsefe yapma. Sabahın sekizi.'],
      ['hamdi', 'Felsefe değil. Kırk beş yıllık gözlem.'],
      [N, 'Kâğıt torbayı koltuğunun altına alıyorsun. Torbanın üstünde yeşil harfler: “Hamdi Fırını · 1979 · Beşiktaş.” Gamze’nin kaşındaki un hâlâ orada. Söylemiyorsun.']],
      next: 'a7' },

    a7: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Dışarıda köpek kalkmış. Kapının önünde gerinip seni koklamaya geliyor. Torbayı kokluyor. Sana bakıyor. Torbaya bakıyor.'],
      [N, 'Yürüyorsun. Çarşıdan iskeleye doğru. Kısa yoldan değil, uzun yoldan. Bugün işe gitmiyorsun, uzun yol senin hakkın.'],
      [N, 'Hamdi Usta haklı. Ekmeğin ucu kâğıttan dışarı bakıyor, çıtır, altın sarısı. Bir parça koparıyorsun. Sonra bir parça daha.'],
      [N, 'İskeleye vardığında ucu yok. Tamamen yok. Ekmek artık bir tarafı açık bir tünel gibi.'],
      [N, 'Köpek hâlâ arkanda. Üç adım geride. Sen durunca o da duruyor. Sen yürüyünce o da.']],
      next: 'a8' },

    a8: { set: 'iskele', mood: 'safak', on: ['doruk', 'berk'], lines: [
      [N, 'Beşiktaş iskelesi. Vapur yanaşıyor, halat atılıyor, bir yolcu daha inmeden koşmaya başlıyor.'],
      [N, 'İskelenin önünde iki kişi. Birinin elinde tüylü, gri bir mikrofon. Mikrofon bir kedi yavrusu kadar. Öbürünün omzunda bir kamera.'],
      [N, 'Mikrofonu tutan uzun boylu, kıvırcık. Montunun cebinden yarım bir simit sarkıyor. Gözleri dört yöne bakıyor, bir avcı gibi.'],
      [N, 'Kameranın arkasındaki genç, ince. Kulaklıklı. Bir elinde kamera, öbür elinde dik tuttuğu bir telefon. İkisi de kayıtta.'],
      [N, 'Kıvırcık olan bir kadına mikrofonu uzatıyor. “Hayatta en büyük pişmanlığınız?” Kadın hiç durmadan: “Kadıköy’den ev almamak.” Yürüyüp gidiyor.'],
      [N, 'Bir adama uzatıyor. Adam mikrofona bakıyor, kameraya bakıyor. “Ben televizyona çıkmam” diyor. Üç dakika konuşuyor, hiçbir şey söylemiyor.'],
      [N, 'Bir lise öğrencisine. “Pişmanlık mı? Abi hayat bir yolculuk.” Kameraman kamerayı indiriyor. Kıvırcık iç çekiyor.'],
      [N, 'Kıvırcık olan seni görüyor. Ördekleri görüyor. Gözleri parlıyor. Önüne geçiyor.'],
      ['doruk', 'Günaydın! “Sokak Ne Diyor?” Ben Doruk. Bir soru, otuz saniye, söz. Kaçmak yok.'],
      [N, 'Kaçmaya çalışıyorsun. Sağa. Doruk da sağa. Sola. Doruk da sola. Mikrofon burnunun dibinde, tüyleri burnunu gıdıklıyor.'],
      ['doruk', 'Hayatta en büyük pişmanlığınız ne?'],
      [N, 'Sabahın sekizi. Pijamalısın. Gece iki saat uyudun. Ağzında hâlâ ekmek tadı var.'],
      [N, 'Ağzın senden önce konuşuyor.']],
      next: 'a8b' },

    a8b: { set: 'iskele', mood: 'safak', on: ['doruk', 'berk'], tepki: [{ satir: 3, secenekler: [{ t: 'Sen de kimsin ya?', y: -1, cevap: 'Doruk! Sokak Ne Diyor!' }, { t: '(kameraya bak)', y: 0 }, { t: 'Hahaha, kes şunu.', y: 1, ifade: 'kahkaha', cevap: 'Kesmem! Bu altın!' }] }], lines: [
      [N, '“Abi ben sadece ekmek almaya çıktım.”'],
      [N, 'Torbaya bakıyorsun. Ucu yok. Kameraya bakıyorsun. “Ucunu da yedim.”'],
      [N, 'Bir saniye sessizlik. Bir vapur düdüğü. Ve tam o anda, koltuğunun altından, nazikçe, sarı bir ağız ekmeği alıyor.'],
      ['doruk', 'Durma! Durma, kayıttayız! Köpek de kayıtta!'],
      [N, 'Köpek ekmeği torbasıyla birlikte ağzında, iki adım uzaklaşıyor. Duruyor. Dönüp sana bakıyor. Kuyruğu bir kere sallanıyor. Teşekkür eder gibi.'],
      [N, 'Kameraman eğilip gülmekten titriyor. Kamera titriyor. Dik tuttuğu telefon titremiyor.'],
      [N, 'Köpek bir adım daha atıyor. Sonra bir daha. İskelenin rıhtımına doğru.']],
      ipucu: 'Ekmeğin gitti. Köpeğe nasıl baktığın, onun sana nasıl bakacağını belirler. Köpekler unutmaz.',
      sure: 7,
      choices: [
        { t: 'Peşinden koş! “Ver onu! O menemenin ekmeği!”', to: 'a9', set: 'ucu_kos', guven: { doruk: +1 } },
        { t: 'Bırak. “Afiyet olsun oğlum. Senin de pişmanlığın olmasın.”', to: 'a9', set: 'ucu_birak', adim: 'e1_yan.birak', varsayilan: true }] },

    a9: { set: 'iskele', mood: 'safak', on: ['doruk', 'berk'], lines: [
      [N, 'Koşuyorsun. Köpek de koşuyor, sevinçle. Oyun sanıyor. Sağ terliğin uçuyor, havada bir tur atıp bir martının yanına düşüyor.', 'ucu_kos'],
      [N, 'Martı terliği inceliyor. Köpek ekmeği bırakıp terliği alıyor. Şimdi elinde ekmek var, köpeğin ağzında terlik. Kamera hepsini çekiyor.', 'ucu_kos'],
      [N, 'Sonunda köpek terliği önüne bırakıp oturuyor. Ekmek hâlâ ağzında. Terliği giyiyorsun. Ekmek gitti, terlik geldi. Adil bir takas.', 'ucu_kos'],
      [N, 'Köpek ekmeği rıhtımın kenarına koyup oturuyor. Ucunu değil, ortasından bir lokma alıyor. Kibar. Sonra sana bakıyor.', 'ucu_birak'],
      [N, 'Yanında, rıhtımda oturan bir balıkçı gülüyor. “Bu Beşiktaş’ın en terbiyeli köpeği” diyor. “Adını kimse bilmez. Herkes bir isim koyar.”', 'ucu_birak'],
      [N, 'Doruk mikrofonu indiriyor. Bir an hiçbir şey demiyor. Sonra gülmeye başlıyor. Kameraman yere çömelmiş, hâlâ gülüyor.'],
      ['doruk', 'Bu… Bu yılın videosu. Ben üç yıldır bu iskelede soru soruyorum. Biri bana Atatürk’ün doğum tarihini yanlış söyledi, ben bunu en iyisi sandım.'],
      ['berk', 'Abi on bir bin takipçimiz var. Bu yüz bin olur.'],
      ['doruk', 'Berk, sus. Uğursuzluk.'],
      [N, 'Doruk montunun cebinden simidi çıkarıyor, yarısını sana uzatıyor. “Ekmeğin yerine” diyor. Simidin de bir ucu yok.'],
      [N, 'Rıhtımın kenarına oturuyorsunuz. Doruk ayaklarını denize sarkıtıyor. Babası otuz yıl bu hatta vapur çaycısıymış. “Herkesin derdini dinlerdi” diyor. “Ben de mikrofonla dinliyorum. Babam bedavaya yapıyordu, ben de bedavaya yapıyorum. Aile geleneği.”'],
      ['berk', 'Abi bu sefer açıklamaya benim adımı da yaz. Kamera: Berk. Üç yıldır yazmıyorsun.'],
      ['doruk', 'Yazarım, yazarım.'],
      [N, 'Berk bir şey demiyor. Kameranın kapağını kapatıyor. Biraz sert.'],
      ['doruk', 'Şimdi. Dürüst olacağım. Bunu paylaşmak istiyorum. Ama senin yüzün, senin ördeklerin. Ne diyorsun?'],
      [N, 'Berk kamerayı indiriyor. Dik tuttuğu telefon cebine giriyor. Bunu görüyorsun, görmüyorsun. Sabahın sekizi.']],
      ipucu: 'Bir video bir kere çıkar, geri girmez. Ne dediğin, bu ikisinin ileride sana nasıl bakacağını belirler.',
      choices: [
        { t: '“Paylaş. Ne olacak ki? On bir bin kişi zaten.”', to: 'a10', set: 'izin_ver', guven: { doruk: +1 } },
        { t: '“Paylaş ama yüzümü bulanıklaştır. Ördekler kalsın.”', to: 'a10', set: 'yuz_bulanik' },
        { t: '“Sakın. İşten kaçtım bugün. Sil onu.”', to: 'a10', set: 'izin_yok', guven: { doruk: -1 } }] },

    a10: { set: 'iskele', mood: 'safak', on: ['doruk', 'berk'], lines: [
      [N, 'Doruk sana yumruğunu uzatıyor. Tokuşturuyorsunuz. “Öğlene kadar kurgularım” diyor. “Bir sesli harfi bile kesmeyeceğim.”', 'izin_ver'],
      [N, 'Doruk başını sallıyor. “Bulanık olur. Ördekler net olur. Söz.” Telefonuna bir not yazıyor: “Yüz bulanık. Ördek net.”', 'yuz_bulanik'],
      [N, 'Doruk bir saniye sana bakıyor. Yüzündeki gülüş yavaşça iniyor. “Peki” diyor. Kameranın ekranını sana çeviriyor, dosyayı siliyor. “Bak. Gitti.”', 'izin_yok'],
      [N, 'Berk bir şey demiyor. Eli cebinde. Cebinde bir telefon.', 'izin_yok'],
      [N, 'Doruk mikrofonunu okşuyor, bir kediyi okşar gibi. “Pamuk” diyor. “Mikrofonun adı Pamuk. İyi tanış, belki yine karşılaşırsınız.”'],
      [N, 'Telefonunu uzatıyor. Numaranı yazıyorsun. Kaydederken ne yazdığını görüyorsun: “Ekmek. Ördek. Köpek.”'],
      [N, 'Vapur düdük çalıyor. Doruk’la Berk karşıya geçen kalabalığa dalıyor. Pamuk kalabalığın üstünde bir an daha görünüyor, sonra kayboluyor.']],
      next: 'a10b' },

    a10b: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Sekiz yirmi. Çarşıya geri yürüyorsun. Elinde yarım simit, sağ terlik ıslak, her adımda vıcık diye bir ses.'],
      [N, 'Köpek arkanda. Hâlâ. Torbayı bir yerlere bırakmış, ağzı boş, kuyruğu dik. Sen durunca o da duruyor.'],
      [N, 'Simitçinin önünden geçiyorsun. Simitçi simidine bakıyor, sonra sana. “O benim simidim değil” diyor. “Benimkinin susamı daha çok.” Kırılmış.'],
      [N, 'Köpeğe dönüyorsun. “Git” diyorsun. “Evine git.” Köpek oturuyor. Evinin burası olduğunu söyler gibi.'],
      [N, 'Telefonun titriyor. Muhasebe Katı grubu. Biri bir fotoğraf atmış: senin boş sandalyen, üstünde ceketin. Altında: “Masa arkadaşımızı özledik.” Kimse gülmemiş. Müjgan Hanım görmüş.'],
      [N, 'Apartmanın kapısında Şükran Teyze. Elinde çöp poşeti. Sana bakıyor, terliğine, köpeğe. “Ekmek nerede?” diyor. Bütün mahalle bu soruyu soracak, henüz bilmiyorsun.']],
      next: 'a11' },

    a11: { set: 'ev', on: ['anne'], tepki: [{ satir: 1, secenekler: [{ t: 'Köpek aldı anne.', y: 0, cevap: 'Köpek mi? Hangi köpek?' }, { t: 'Haklısın, pardon.', y: 1, ifade: 'gulumse', cevap: 'Haklıyım tabii. Hep haklıyım.' }, { t: 'Bir ekmek ya!', y: -1, ifade: 'kizgin', cevap: 'Bir ekmek! Bir ekmek diyor!' }] }], lines: [
      [N, 'Eve elinde yarım simitle dönüyorsun. Sağ terliğin ıslak. Menemen ocakta, kenarları kurumuş.'],
      ['anne', 'Ekmek nerede? Ekmek almaya çıkan çocuk büyüttüm, simitle geri döndü. Bu bir hikâyenin sonu değil, bir trajedinin başlangıcı.'],
      [N, 'Annen menemeni masaya koyuyor. Simidi ortadan bölüyor. Yarısını sana, yarısını kendine. Sorgulamıyor. Sadece bakıyor.'],
      ['anne', 'Bir de terliğin ıslak. Denize mi girdin?'],
      [N, '“Uzun hikâye” diyorsun. Annen kaşını kaldırıyor. “Uzun hikâyeyi severim” diyor. “Kısa hikâye insanı yorar.”'],
      [N, 'Anlatmıyorsun. Yatağına dönüyorsun. Telefon sessizde. Tavandaki Kapadokya’ya bakıyorsun ve uyuyorsun. Öğleni, ikindiyi, akşamı.']],
      next: 'a12' },

    a12: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Akşam yedi otuz. Uyanıyorsun. Telefon yastığın altında sıcak. Ekranda kırk yedi bildirim.'],
      [N, 'Doruk’tan mesaj, saat on üçte: “Yükledim. Ördekler efsane. Bir sesli harf bile kesmedim.” Altında bir bağlantı.', 'izin_ver'],
      [N, 'Doruk’tan mesaj, saat on üçte: “Yükledim. Yüzün bulanık. Ama torba net. Torbada fırının adı. Bunu düşünemedim, özür.”', 'yuz_bulanik'],
      [N, 'Doruk’tan mesaj, saat on dokuz on: “Ben yüklemedim. Yemin ederim yüklemedim. Kim yükledi bunu?”', 'izin_yok'],
      [N, 'Muhasebe Katı grubunda doksan iki mesaj. Selçuk: “Bu sen misin?” Tülay: “Migren buymuş demek.” Kerim Abi: “Ben bir şey görmedim, kimse bir şey görmedi.”'],
      [N, 'Sonra grupta bir sessizlik. Herkes aynı anda yazmayı bırakıyor. Biri Müjgan Hanım’ın “çevrimiçi” olduğunu fark etmiş.'],
      [N, 'Bir bağlantı daha. Bu sefer Doruk’un kanalı değil. Bir mizah sayfası: “Hesap Kitap Mizah.” Bir milyon yüz bin takipçi.'],
      [N, 'Paylaşım saati on dokuz sıfır iki. Video dik çekilmiş. İskele, ördekler, ekmek, köpek. Altında bir yazı: “Bugün işe gelmeyen arkadaş.”'],
      [N, 'Video dik. Doruk’un kamerası yatay çeker. Bunu yarı uykulu bir beyinle fark ediyorsun, sonra unutuyorsun.'],
      [N, 'İzlenme: iki yüz bin. Sen bakarken üç yüz bin. Yorumlar akıyor. “Ucunu da yedim.” “Ucunu da yedim.” “Ucunu da yedim.”'],
      [N, 'Mutfaktan annenin sesi: “Akşama da ekmek yok! Bu sefer gerçekten ekmek al. Pijamayla değil!”']],
      next: 'a12b' },

    a12b: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Akşam sekiz. Beşiktaş Çarşı. Bu sefer kot pantolon, bu sefer ayakkabı. Kapüşonu kafana geçirmişsin.'],
      [N, 'Kartal heykelinin önünde üç lise öğrencisi. Biri telefonundan bir şey izliyor. Diğer ikisi gülmekten iki büklüm.'],
      [N, 'Yanlarından geçiyorsun. Telefondan bir ses duyuyorsun. Kendi sesin. “Ucunu da yedim.” Üçü birden kahkaha.'],
      [N, 'Biri başını kaldırıyor. Sana bakıyor. Kapüşona. Kapüşonun altından görünen pijama yakasına. Sarı bir ördek.'],
      [N, '“Abi!” diyor. “Abla! Sen misin?” Hızlanıyorsun. Arkandan üç ses birden: “UCUNU DA YEDİİİM!”'],
      [N, 'Balıkçı tezgâhındaki adam başını kaldırıyor. Simitçi başını kaldırıyor. Bir martı başını kaldırıyor.']],
      next: 'a12c' },

    a12c: { set: 'kafe', mood: 'gece', on: ['gamze', 'hamdi'], tepki: [{ satir: 1, secenekler: [{ t: 'Benim, evet.', y: 1, ifade: 'gulumse', cevap: 'Biliyordum. Kaşımdaki unu da söylemedin.' }, { t: '(kapüşonu indir)', y: 0 }, { t: 'Karıştırdın.', y: -1, cevap: 'Ördekler karıştırmaz.' }] }], lines: [
      [N, 'Hamdi Fırını. Raflar yarı boş. Gamze tezgâhta, telefonu elinde. Seni görünce telefonu sana çeviriyor. Ekranda sen.'],
      ['gamze', 'Kapüşon işe yaramıyor. Ördekler yakadan bakıyor. Sensin, değil mi?'],
      ['gamze', 'Bu sensin. Bu benim torbam. Bu benim dünkü ekmeğim. Ve bu köpek her sabah kapıda yatan köpek.', 'ekmek_ver'],
      ['gamze', 'Bu sensin. Bu benim torbam. Bu da son sıcak ekmeğimiz. Şevket Amca’nın hanımının ekmeği. İnternet de biliyor artık.', 'ekmek_al'],
      [N, 'Merdivenin dibinden Hamdi Usta çıkıyor. Elinde eski bir telefon, ekranı çatlak. Gözlüğünü burnunun ucuna indirmiş, videoyu parmaklarıyla büyütüyor.'],
      ['hamdi', 'Bak. Bak burada. Torba. Benim torbam. Kırk beş yıldır aynı yeşil. Dört milyon kişi benim yeşilimi görmüş.'],
      ['hamdi', 'Ucunu yemişsin ama. Aferin. Ben sana ne dedim? Yolda yenir.'],
      ['gamze', 'Baba, bu iyi bir şey mi kötü bir şey mi bilmiyoruz daha.'],
      ['hamdi', 'Ekmeğin ucu yendiyse iyidir. Bu kadar.'],
      [N, 'Gamze iki somun sarıyor, para almıyor. “Reklam ücreti” diyor. Kaşında hâlâ un var. Bu sefer söylüyorsun. Elinin tersiyle siliyor, daha çok yayıyor.']],
      next: 'g1gamze' },

    // Kapıda Gamze: uzun, karşılıklı konuşma.
    g1gamze: { set: 'kafe', on: ['gamze'], lines: [
      [N, 'Torbayı alıp çıkarken Gamze tezgâhın arkasından dolaşıp kapıya kadar geliyor. Kapının zili onun için de bir kere çalıyor.'],
      ['gamze', 'Dört milyon kişi babamın torbasını gördü. Babam bunu bütün gün kırk kere söyledi. Kırk birinciyi sen duymadın, şanslısın.'],
      [N, 'Gamze kaşındaki unu kolunun tersiyle siliyor. Un sol kaştan sağ kaşa geçiyor. Söylemiyorsun. Bir kere söyledin, yeter.'],
      ['gamze', 'Bu fırın on dokuz yetmiş dokuzdan beri burada. Annem buraya gelin geldi, ben bu tezgâhın altında büyüdüm.'],
      ['gamze', 'Sonra okudum, mimar oldum. AVM otoparkı çizdim. Dört kat, bin iki yüz araç. Bir tane ağaç koymama izin vermediler.'],
      [N, 'Gamze bunu gülerek söylüyor. Ama gülüşün altında bir otopark kadar beton var.'],
      ['gamze', 'Şimdi buradayım. Babam sabah dörtte kalkıyor, ben sekizde kasaya geçiyorum. Defter tutuyorum. Defter tutmayı otoparkta öğrendim.'],
      ['gamze', 'Neyse. Sana niye anlatıyorum bilmiyorum. Pijamalı insanlara güvenilir herhalde.']],
      tepki: [
        { satir: 1, secenekler: [{ t: 'Kırk kere mi?', y: 1, ifade: 'kahkaha', cevap: 'Kırk. Saydım. Defter tutuyorum çünkü.' }, { t: '(gül)', y: 0 }, { t: 'Torba mı önemli?', y: -1, ifade: 'saskin', cevap: 'Babam için evet. Kırk beş yıllık yeşil.' }] },
        { satir: 4, secenekler: [{ t: 'Bir ağaç bile mi?', y: 1, ifade: 'uzgun', cevap: 'Bir saksı bile. Saksı “yangın riski” dediler.' }, { t: '(sessizce dinle)', y: 0 }, { t: 'Otopark da lazım.', y: -1, ifade: 'kizgin', cevap: 'Lazım. Ben de lazımdım. Kimse saksı koymadı bana.' }] }],
      ipucu: 'Gamze’nin defterinde kırmızı soru işaretleri var. Sorarsan anlatır mı, bilinmez. Sormazsan hiç bilinmez.',
      choices: [
        { t: '“Defterdeki kırmızı soru işaretleri ne Gamze?”', to: 'g1gamze2', set: 'g1_gamze_kira', guven: { gamze: +1 } },
        { t: '“Bu raflar mimar işi. Belli oluyor.”', to: 'g1gamze2', set: 'g1_gamze_mimar' },
        { t: '“Babanın yeşili dört milyon kişiye gitti. Bu iyi bir şey.”', to: 'g1gamze2', set: 'g1_gamze_yesil', guven: { hamdi: +1 } }] },

    g1gamze2: { set: 'kafe', on: ['gamze'], lines: [
      ['gamze', 'Kira. Bina satıldı. Yeni sahibi “artış olacak” dedi. Ne kadar, söylemedi. Soru işareti o yüzden. Rakamı bilinmeyen borç.', 'g1_gamze_kira'],
      [N, 'Gamze bunu söyledikten sonra kapının camına bakıyor. Camda yeşil harfler ters görünüyor: “9791 · ınırıF idmaH.”', 'g1_gamze_kira'],
      ['gamze', 'Babama söyleme. Babam kirayı hamura sorsa hamur bile söylemez. Ben söylemiyorum, sen de söyleme.', 'g1_gamze_kira'],
      ['gamze', 'Belli mi oluyor? Rafları ben çizdim. Babam “raf raftır” dedi, sonra her sabah ekmekleri dizerken gülümsedi. Hiç söylemedi.', 'g1_gamze_mimar'],
      [N, 'Raflara bakıyorsun. Hafifçe eğimli. Ekmekler kayıyor gibi ama kaymıyor. Bir otoparka bin iki yüz araç sığdıran biri, bir rafa sıcaklık sığdırmış.', 'g1_gamze_mimar'],
      ['gamze', 'İyi bir şey mi? Bilmiyorum. Babam iyi diyor. Ama babam her şeye iyi diyor. Fırın yansa “ekmek pişti” der.', 'g1_gamze_yesil'],
      [N, 'Merdivenin dibinden Hamdi Usta’nın sesi geliyor: “Ekmek pişti!” Gamze gözlerini kapatıp gülüyor. Sen de gülüyorsun.', 'g1_gamze_yesil'],
      [N, 'Kapının zili bir kere daha çalıyor. Gamze tezgâhına dönüyor. Kaşında un. Yine.']],
      next: 'g1mujgan' },

    // Mini oyun (sohbet): Müjgan Hanım özelden yazıyor. Resmî, kuru ve beklenmedik.
    g1mujgan: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Eve yürürken telefon titriyor. Grup değil. Özel. Müjgan Hanım. Müjgan Hanım kimseye özelden yazmaz.']],
      ipucu: 'Müjgan Hanım kısa yazar. Kısa yazana uzun cevap verme, ama boş da verme.',
      oyun: { tur: 'sohbet', kim: 'mujgan', soru: 'Müjgan Hanım özelden yazıyor. Dikkatli ol.', akis: [
        ['mujgan', 'İyi akşamlar.'],
        ['mujgan', 'Migreniniz geçti mi?', 'bahane_migren'],
        ['mujgan', 'Babaanneniz nasıl? Çiçek gönderecektik. Adres bulamadık.', 'bahane_babaanne'],
        ['mujgan', 'Bir günlük izniniz nasıl geçti?', 'bahane_durust'],
        { secenek: [
          { t: 'Geçti Müjgan Hanım. Sayılır.', y: 0, cevap: [['mujgan', 'Sayılır. Muhasebede “sayılır” diye bir kalem yok.']] },
          { t: 'Videoyu gördünüz, değil mi?', y: 1, cevap: [['mujgan', 'Hangi video?'], ['mujgan', 'Ördekler güzelmiş.']] },
          { t: 'Özür dilerim. Yarın anlatırım.', y: 0, cevap: [['mujgan', 'Anlatmanıza gerek yok. Dört milyon kişi anlattı.']] }] },
        ['mujgan', 'Yarın sekiz buçukta masanızda olun. Kapanışın üçüncü günü.'],
        ['mujgan', 'Bir de. Kahve makinesi faturasındaki kuruşu siz bulmuşsunuz. Teşekkür ederim.'],
        { secenek: [
          { t: 'Rica ederim. Gece bir elli sekizdi.', y: 1, cevap: [['mujgan', 'Biliyorum. Kayıtlara baktım.']] },
          { t: 'Kimse alkışlamadı ama.', y: 0, cevap: [['mujgan', 'Muhasebede alkış olmaz. Mutabakat olur.']] },
          { t: 'Beni kovacak mısınız?', y: -1, cevap: [['mujgan', 'Kuruşu bulan insanı kovmam. Yarın gelmezseniz kuruş da sizi bulmaz.']] }] },
        ['mujgan', 'İyi geceler.'],
        { secenek: [
          { t: 'İyi geceler Müjgan Hanım.', y: 1 },
          { t: 'Ördekleri annem seçti bu arada.', y: 1, cevap: [['mujgan', 'Anneniz iyi seçmiş.'], ['mujgan', 'Bunu kimseye söylemeyin.']] }] }],
        sonucMetni: { iyi: 'Müjgan Hanım “görüldü” bırakıyor. Müjgan Hanım için bu, sarılmak demek.', orta: 'Müjgan Hanım çevrimdışı. Yarın sekiz buçuk. Hesap kapandı.', kotu: 'Müjgan Hanım bir nokta gönderiyor. Sadece bir nokta. Muhasebede nokta, cümlenin değil, konunun sonudur.' } },
      choices: [
        { t: 'Müjgan Hanım’la yazıştın. Kuruşun hatırı kaldı.', to: 'a13', sonuc: 'iyi', guven: { mujgan: +1 }, adim: 'e1_ekmek.mujgan' },
        { t: 'Müjgan Hanım’la kısaca yazıştın.', to: 'a13' }] },

    // Mini oyun (sıra): annen yatmadan önce kapıda. "Şimdi baştan anlat. Sırayla."
    g1sira: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      ['anne', 'Dur. Yatmadan önce. Şimdi baştan anlat. Sırayla. Edebiyat öğretmeni sırasız hikâye dinlemez.'],
      [N, 'Annen kapının pervazına yaslanıyor, gözlüğünü başının üstüne kaldırıyor. Kompozisyon notu verecek gibi.']],
      ipucu: 'Giriş, gelişme, sonuç. Annen bir sırayla anlatılan her şeyi affeder.',
      oyun: { tur: 'sira', soru: 'Annene sabahı sırayla anlat. İlk olandan başla.', hata: 3,
        kartlar: ['Müjgan Hanım’a bahane mesajı', 'Annenden ekmek siparişi', 'Hamdi Fırını’nda son sıcak ekmek', 'Yolda ekmeğin ucunu yemek', 'İskelede mikrofon: “En büyük pişmanlığınız?”', 'Sarı köpek ekmeği alıyor'],
        sonucMetni: { dogru: 'Annen başını sallıyor. “Giriş, gelişme, köpek” diyor. “Tam not. Yalnız sonuç bölümü eksik. Ekmek nerede?”', yanlis: 'Annen elini kaldırıyor. “Köpek girişte olmaz” diyor. “Köpek doruk noktasıdır.” Kendi kendine güldüğünü fark etmiyor.' } },
      choices: [
        { t: 'Annene sabahı sırayla anlattın. Tam not.', to: 'g1r', sonuc: 'dogru', guven: { anne: +1 }, adim: 'e1_ekmek.anne' },
        { t: 'Annene sabahı karışık anlattın.', to: 'g1r' }] },

    g1r: { route: [['gorev_e1_ekmek', 'g1bonus'], ['', 'a15']] },

    // Görev ödülü (e1_ekmek): gece yarısı mutfak.
    g1bonus: { set: 'ev', mood: 'gece', lines: [
      [N, 'Gece yarısı. Su içmeye kalkıyorsun. Mutfakta ışık yanıyor. Annen masada, gözlüğü burnunun ucunda, telefonundan videoyu bir daha izliyor. Sesi kısık.'],
      [N, 'Köpek ekmeği aldığı anda annen elini ağzına kapatıyor. Gülüyor. Kimse görmüyor sanıyor. Sen kapının arkasından görüyorsun.'],
      [N, 'Annen telefonuna bir şey yazıyor, siliyor, yine yazıyor. Sonunda on beş yıl önceki öğrencisine gönderiyor: “Evet, bizimki. Cümle eksik ama etkili.”']],
      next: 'a15' },

    a13: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Saat dokuz kırk. Bir milyon üç yüz bin. Annen kapıda, elinde kendi telefonu, yüzü kırmızı.'],
      ['anne', 'Teyzen on birinci kere attı. Sonra eniştenin kuzeni attı. Sonra benim öğrencim attı, on beş yıl önceki öğrencim! “Hocam bu sizin çocuk mu” diyor!'],
      ['anne', 'Ne cevap vereyim? Ne cevap vereyim ben bu çocuğa?'],
      [N, 'Annen ekrana bakıyor. Videoyu bir daha açıyor. Köpek ekmeği alıyor. Annenin ağzının kenarı kıpırdıyor. Sonra bastırıyor.'],
      ['anne', 'Ekmeği köpek aldı demek. Söyleseydin ya.'],
      ['anne', 'Bir de “ucunu da yedim” ne demek? Neyin ucu? Nesne belirsiz. Cümle eksik. Ama etkili. Kabul ediyorum, etkili.'],
      [N, 'Annen videoyu üçüncü kez açıyor. Bu sefer gülüyor. Sesli. Sonra kendini toparlayıp öksürüyor.'],
      [N, 'Telefonun titriyor. Yine. Yine. Muhasebe Katı grubu kırmızıya dönmüş. Biri videoyu atmış, altına on dört kişi gülmüş.'],
      [N, 'Telefon elinde ısınıyor. Bildirimler bir şelale. Ne yapacaksın?']],
      ipucu: 'Bir gecede herkes seni konuşuyor. İlk gecenin nasıl geçtiği, sabahki ilk kapıyı nasıl açacağını belirler.',
      choices: [
        { t: 'Telefonu kapat. Annenle oturup menemenin kalanını ye.', to: 'a14', set: 'gece_kapat', guven: { anne: +1 } },
        { t: 'Yorumları oku. Hepsini. Sabaha kadar.', to: 'a14', set: 'gece_oku' },
        { t: 'Doruk’u ara. “Bu ne şimdi?”', to: 'a14', set: 'gece_doruk', guven: { doruk: +1 } }] },

    a14: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Telefonu kapatıyorsun. Siyah ekran. Annen mutfaktan soğumuş menemeni getiriyor, iki çatal. Ekmek yok. Simitle yiyorsunuz.', 'gece_kapat'],
      [N, 'Annen bir şey söylemiyor. Sonra bir şey söylüyor. “Ördekleri ben seçmiştim” diyor. “Mavili de vardı. Bu daha iyi oldu.”', 'gece_kapat'],
      [N, 'Okuyorsun. Biri pijamanın markasını bulmuş. Biri köpeğin küpe numarasını yakınlaştırmış. Biri “bu adamın ya da kadının hayatı benim hayatım” yazmış, on iki bin beğeni.', 'gece_oku'],
      [N, 'Biri de şunu yazmış: “Uykum Yatak’ın muhasebesinde çalışıyor, ben tanıyorum.” Altında altı yüz cevap. Karnın bir kere düğümleniyor.', 'gece_oku'],
      [N, 'Doruk ilk çalışta açıyor. Arkada bir gürültü, bir otobüs. “Bilmiyorum” diyor. “Bilmiyorum, bilmiyorum. Kanal dört saatte on bir binden üç yüz bine çıktı. Telefonum yanıyor. Elim yanıyor.”', 'gece_doruk'],
      [N, 'Sonra sesi değişiyor. “O dik video” diyor. “O bizim değil. Ben dik çekmem. Kim çekti bunu?” Cevabı ikiniz de bilmiyorsunuz. Bir süre ikiniz de susuyorsunuz, bir otobüs geçiyor.', 'gece_doruk'],
      [N, 'Saat on bir. Bir mesaj. Bilinmeyen bir numara: “Necdet Bey sizi yarın sabah dokuzda odasında bekliyor. Uykum Yatak · Yönetim.”'],
      [N, 'Bir dakika sonra bir mesaj daha. Profil fotoğrafında beyaz spor ayakkabılar. “Tuna Ergin · Viral Medya.” Mesaj kısa: “Tebrikler. Bu bir dalga. Dalga iki hafta sürer. Yarın konuşalım.”'],
      [N, 'Sonra Müjgan Hanım. Gruba değil. Sana. Özelden.'],
      [N, 'Müjgan Hanım’dan mesaj: “Migreniniz geçmiş. Sevindim.”', 'bahane_migren'],
      [N, 'Müjgan Hanım’dan mesaj: “Babaanneniz iskelede çok iyi görünüyordu. Çiçeği yine de gönderdim.”', 'bahane_babaanne'],
      [N, 'Müjgan Hanım’dan mesaj: “Dinlendiniz mi bari?”', 'bahane_durust']],
      next: 'g1sira' },

    a15: { set: 'apartman', mood: 'gece', on: [], son: true, lines: [
      [N, 'Gece yarısı. Çöpü atmak için kapıyı açıyorsun.'],
      [N, 'Paspasın üstünde biri yatıyor. Sarı, iri. Bir kulağı dik, öbürü katlı. Kulağında sarı küpe, üç bin dört yüz on yedi.'],
      [N, 'Köpek başını kaldırıyor. Ağzında buruşmuş bir kâğıt torba var. Yeşil harfler: “Hamdi Fırını · 1979.”'],
      [N, 'Torbayı ayağının dibine bırakıyor. Torba boş. Ucu da yok, ortası da yok. Sadece torba.'],
      [N, 'Telefonunu cebinden çıkarıp bakıyorsun. Videonun altında bir sayı: dört milyon.']],
      gelecek: 'Merter’de bir patron odası, yatağa uzanarak toplantı yapan bir adam; iskelede beyaz spor ayakkabılı biri, bir de kartvizit.' }
  }
};
