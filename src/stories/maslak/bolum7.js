import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Bölüm 7: "Noterden Gelen Zarf" (2026-12 yeniden yazım). Kanon ve karar omurgası: docs/MASLAK_KANON.md
// Mekânlar: apartman, avukat_burosu (Şişli), ev, resmi_daire (Çağlayan, Arabuluculuk Bürosu).
// Okunan: k1_dosya_mail, k3_ilan_paylas, k4_kayit_ac, delil_prim, k6_sarp_affet, m1_bonus, k4_dugun_ertele, cevdet_bilir, strateji_iade.
// Büyük kararlar: k7_delil_teslim / k7_delil_sakla / k7_mail_sil · k7_burcu_birak / k7_burcu_bask
// Öteki bayraklar: deniz_bodrum_git / deniz_bodrum_kal, g7_hazir.
// Mini oyunlar: g7ara (ara), g2 (süreli). Görev m7_masa.

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Sarp’ı affettin.', 'k6_sarp_affet'],
    ['Sarp’la arana mesafe koydun.', 'k6_sarp_mesafe'],
    ['Hakan Bey’in prim tablosunun fotoğrafını çektin.', 'k6_prim_al'],
    ['Prim tablosuna dokunmadın; Sarp’ı korudun.', 'k6_sarp_koru'],
    ['Sarp anlattı: kasım kapanışında altmış sahte sözleşme girilecek.'],
    ['Pazartesi sabahı Cevdet Bey noterden gelen bir zarf getirdi.']],
  gorevler: [
    { id: 'm7_masa', ad: 'İlk masaya hazır otur', alt: 'Çarşamba arabulucunun karşısına oturacaksın. Eli boş gitme, ağzından da kaçırma.',
      adimlar: [{ id: 'dosya', ad: 'Belgelerine bir karar ver' }, { id: 'canta', ad: 'Çantanı hazırla' }, { id: 'burcu', ad: 'Burcu Hanım’la konuş' }], gerek: 2,
      odul: { not: 'Masaya hazır oturdun.' } }],
  nodes: {
    g7soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Adliyenin koridorunda bir çay makinesi var. İki lira atıyorsun, makine parayı yutuyor ve hiçbir şey vermiyor.'],
      [N, 'Yanında Burcu Hanım duruyor. İlk kez topuzu dağınık. “Listede,” diyor, “ilk başta senin adın yoktu.”']],
      next: 'g0' },

    g0: { set: 'apartman', bolum: 'Bölüm 7 · Noterden Gelen Zarf', on: ['deniz'], soru: 'İhtarnameyi kime okuyorsun?', lines: [
      [N, 'Pazartesi sabahı. Zarfı merdivende açıyorsun. İçinden iki sayfalık bir ihtarname çıkıyor.'],
      [N, '“Müvekkil şirkete ait gizli belgeleri kişisel e-posta adresinize ilettiğiniz tespit edilmiştir.”', 'k1_dosya_mail'],
      [N, '“Müvekkil şirkete ait gizli belgeleri izinsiz elinizde bulundurduğunuza dair ciddi şüphe bulunmaktadır.”', '!k1_dosya_mail'],
      [N, '“Ayrıca sosyal medyada müvekkil şirketi itibarsızlaştırmaya yönelik paylaşımınız hakkında her türlü hukuki hakkımız saklıdır.”', 'k3_ilan_paylas'],
      [N, 'Son paragraf: “Yedi gün içinde söz konusu belgeleri iade etmenizi, aksi hâlde yasal yollara başvurulacağını ihtar ederiz. Size sunulan teklif hâlen geçerlidir.”'],
      [N, 'Altında bir imza: Av. Kerem Sayın. Deniz kapıda ayakkabısını giyiyor; Ataşehir’e geç kalmak üzere.']],
      ipucu: 'Bazı kâğıtları yalnız okumak daha kolaydır. Ama yalnız kalırsın.',
      choices: [
        { t: '“Deniz, beş dakika. Bunu birlikte okuyalım.”', to: 'g1', set: 'deniz_oku', guven: { deniz: +1 } },
        { t: 'Zarfı katla. “Bir şey yok, git sen.”', to: 'g1', set: 'ihtar_kapat' }] },

    g1: { set: 'avukat_burosu', on: ['nermin'], soru: 'Belgelerini ne yapıyorsun?', lines: [
      [N, 'Deniz ihtarnameyi okuyup “Bunlar seni korkutmaya çalışıyor,” diyor ve elini sıkıyor. Ataşehir’e geç kalıyor.', 'deniz_oku'],
      [N, 'Aynı gün öğleden sonra Şişli. Nermin Hanım ihtarnameyi okurken bir nane şekeri açıyor, ağzına atmadan masaya bırakıyor.'],
      ['nermin', 'Kerem Sayın. Genç, kibar, babasının büyük bir bürosu var. Bu ihtarnamelerin hepsi şablon; ben yirmi yıldır aynı cümleyi okuyorum.'],
      ['nermin', 'Ama bir şablondan korkmamak, onu ciddiye almamak demek değil. Elinizde ne varsa bana tutanakla teslim edin. Bundan sonra o belgeler benim dosyamda durur.'],
      ['nermin', 'Kasım planı için de tarihler dosyada. Otuzunu bekliyoruz.', 'nermin_plan'],
      [N, 'Nermin Hanım bir an susuyor, sonra masaya bir kâğıt bırakıyor.', 'nermin_plan'],
      ['nermin', 'Vapur kaydı tartışmalı. Hâkim dinlemeyebilir. Ama Hakan Bey bunun varlığını bilirse, o masada başka türlü oturur.', 'k4_kayit_ac'],
      [N, 'Kişisel mailinde hâlâ duruyorlar: eylül maili ve iptal listesi. İhtarnamenin dayandığı tek şey o mail.', 'k1_dosya_mail'],
      [N, 'Tülin Hanım’ın sözü aklına geliyor: belgelerini kimseye verme, avukatına bile tutanakla ver.']],
      ipucu: 'Belgeyi teslim etmek onu korur. Saklamak seni özgür bırakır. Silmek ise izi de belgeyi de götürür.',
      choices: [
        { t: 'Hepsini Nermin Hanım’a tutanakla teslim et.', to: 'g1b', set: 'k7_delil_teslim', adim: 'm7_masa.dosya',
          buyuk: 'Belgelerin artık Nermin Hanım’ın dosyasında, tutanakla.' },
        { t: 'Kendinde tut. Masada ne zaman çıkaracağına sen karar ver.', to: 'g1b', set: 'k7_delil_sakla', adim: 'm7_masa.dosya',
          buyuk: 'Belgeleri kendinde tuttun. Masada ne zaman çıkacaklarına sen karar vereceksin.' },
        { t: 'Kişisel mailindeki her şeyi sil. İhtarnamenin elinde bir şey kalmasın.', to: 'g1b', set: 'k7_mail_sil', if: 'k1_dosya_mail',
          buyuk: 'Maili sildin. İz gitti, ama kendi kopyan da gitti.' }] },

    g1b: { set: 'avukat_burosu', on: ['nermin'], lines: [
      [N, 'Nermin Hanım belgeleri tek tek sayıyor, her birine numara verip tutanağı imzalatıyor. “İşte şimdi korkmayın,” diyor.', 'k7_delil_teslim'],
      [N, 'Nermin Hanım kaşlarını kaldırıyor. “Sizin bileceğiniz iş,” diyor. “Ama masada kâğıt çıkarırken eliniz titremesin.”', 'k7_delil_sakla'],
      [N, 'Telefonda “Silinsin mi?” sorusuna evet diyorsun. Nermin Hanım ekrana bakıp gözlüğünü çıkarıyor.', 'k7_mail_sil'],
      ['nermin', 'Bunu bir daha yapmadan önce beni arayın. Silinen şey onların elinden gitmez, sizin elinizden gider.', 'k7_mail_sil'],
      [N, 'Çıkarken Nermin Hanım bir şey ekliyor: “Çarşamba saat ikide, Çağlayan. Arabuluculuk Bürosu, dört numaralı oda. Gömleğinizi ütüleyin.”']],
      next: 'g1c' },

    g1c: { set: 'kafe', on: ['eda', 'yusuf'], soru: 'Eda’dan ne istiyorsun?', lines: [
      [N, 'Salı öğlen Eda Sıfırıncı Kat’a her zamankinden hızlı giriyor ve oturmadan konuşmaya başlıyor.'],
      ['eda', 'Kerem Sayın dün Netra’daydı. Hakan’la iki saat kapalı kapı. Çıkınca Burcu tuvalette ağladı, ben duydum.'],
      ['eda', 'Burcu’yla altı yıldır aynı asansöre biniyoruz. Konuşursam belki anlatır. Ama bir şey çıkarsa ikimizin de başı yanar.'],
      [N, 'Yusuf tezgâhtan iki çay getirip Eda’nın önüne koyuyor; Eda ilk kez kahve yerine çay içiyor.'],
      [N, 'Burcu Hanım yarın masada olacak. Peçete kutusunu senin önüne o itmişti.']],
      ipucu: 'Eda Burcu Hanım’a ulaşabilir. Ama Burcu Hanım konuşacaksa, bunu kendi istemeli.',
      choices: [
        { t: '“Konuş onunla Eda. Ama zorlama.”', to: 'g7ara', set: 'eda_burcu', guven: { eda: +1 } },
        { t: '“Karışma. Burcu Hanım kendi kararını versin.”', to: 'g7ara', set: 'eda_burcu_yok' }] },

    g7ara: { set: 'ev', mood: 'gece', lines: [
      [N, 'Salı gecesi. Annenin ördüğü lacivert kazak sandalyenin arkasında asılı. Yarın onu giyeceksin.'],
      [N, 'Çantanı hazırlıyorsun. Yarın masada aradığın bir şeyi bulamazsan, Kerem Sayın bunu görür.']],
      ipucu: 'Belgeler, şarj ve bir şey daha: Nermin Hanım’ın sana verdiği.',
      oyun: { tur: 'ara', soru: 'Yarın için çantanı hazırla.', gerek: 2, hak: 4, noktalar: [
        { yer: 'gunes', ad: 'Güneşli parke', t: 'Belgelerinin kopyaları parkenin üstünde, Deniz’in sıraladığı gibi duruyor. Hepsini dosyaya koyuyorsun.' },
        { yer: 'perde', ad: 'Tül perde', t: 'Şarj aleti perdenin dibinde, prize takılı kalmış. Telefon yarın sabaha kadar dolar.' },
        { yer: 'saksi', ad: 'Balkondaki saksı', t: 'Saksının kenarında Nermin Hanım’ın verdiği nane şekeri duruyor. “Ağzınız kurursa,” demişti.' },
        { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının altında Deniz’in kaybettiği küpe çıkıyor. Bu da bir şey.' },
        { yer: 'balkon_kapi', ad: 'Balkon kapısı', bos: true, t: 'Balkon kapısının önünde bir güvercin oturuyor. Seninle hiç ilgilenmiyor.' }] },
      choices: [
        { t: 'Çanta hazır.', to: 'g2s', sonuc: 'tamam', set: 'g7_hazir', adim: 'm7_masa.canta' },
        { t: 'Bir şeyler eksik kaldı.', to: 'g2s', set: 'g7_daginik' }] },

    g2s: { set: 'resmi_daire', soru: 'Simitçiye ne diyorsun?', lines: [
      [N, 'Çarşamba, saat bire çeyrek var. Çağlayan Adliyesi’nin X-ray kuyruğunda yirmi dakika bekliyorsun. Önündeki adam kemerini üç kez çıkarıp takıyor.'],
      [N, 'Çantanı bantta arıyorlar. Belgelerin dosyada, şarjın cebinde, nane şekeri avucunda.', 'g7_hazir'],
      [N, 'Çantanı bantta arıyorlar. Dosyanın köşesi buruşmuş, şarj aleti evde kalmış. Telefonun yüzde on dokuz.', 'g7_daginik'],
      [N, 'Dördüncü katın koridorunda, arabuluculuk odalarının önünde, elinde bir tepsi simitle yaşlıca bir adam bekliyor. Simit satmıyor; tepsiyi kucağında tutuyor.'],
      [N, '“Hasan,” diyor, sen ona bakınca. “Fabrikam kapandı, üç yıl oldu. Üç yıldır bu koridora geliyorum. Alacağım hâlâ masada.”'],
      [N, '“Sen yenisin,” diyor. “Yüzünden belli. Bir simit al, ilk gün açlıkla masaya oturulmaz.”']],
      ipucu: 'Bu koridorda yıllarca bekleyenler var. Onlardan biri sana bir şey söylemek istiyor.',
      choices: [
        { t: 'Bir simit al. “Üç yıl nasıl dayandınız Hasan Bey?”', to: 'g2s2', set: 'simit_hasan' },
        { t: 'Gülümse, yürü. Odaya geç kalma.', to: 'g2', set: 'simit_yok' }] },

    g2s2: { set: 'resmi_daire', lines: [
      [N, 'Hasan Bey simidi bir peçeteye sarıp uzatıyor, para almıyor. “Dayanmadım,” diyor. “İlk yıl imzalasaydım evim olurdu. İmzalamadım, hakkım olurdu. İkisi de olmadı.”'],
      [N, '“Sana bir şey söyleyeyim,” diye ekliyor. “Ne istediğini masaya oturmadan bil. Ben bilmiyordum, onlar bildi.”'],
      [N, 'Kapı açılıyor ve Nermin Hanım başını uzatıyor. “Gelin,” diyor. “Başlıyoruz.”']],
      next: 'g2' },

    g2: { set: 'resmi_daire', on: ['levent', 'kerem', 'burcu', 'nermin'], sure: 10, soru: 'Ne diyorsun?', lines: [
      [N, 'Çarşamba, on sekiz Kasım, saat iki. Çağlayan’daki Arabuluculuk Bürosu’nun dört numaralı odası. Masada termos, yanında bardaklar.'],
      [N, 'Arabulucu Levent Bey altmış beşinde, beyaz bıyıklı bir adam. Çayını kendisi getirmiş, Rize’den. Herkese birer bardak koyuyor.'],
      [N, 'Hakan Bey gelmemiş. Netra adına Av. Kerem Sayın ve Burcu Hanım oturuyor. Kerem Sayın otuzunda bile değil; kravatı çok yeni.'],
      ['kerem', 'Müvekkilimiz iyi niyetle iki brüt maaş ek ödeme teklif ediyor. Karşılığında karşılıklı ibra ve gizlilik.'],
      ['levent', 'Sizi dinliyorum. Acelemiz yok, çay da var.'],
      [N, 'Nermin Hanım masanın altından dizine hafifçe vuruyor. Bu, “sen konuş” demek.']],
      ipucu: 'İlk toplantıda ne istediğini söylemezsen, ikinci toplantıda sana ne vereceklerini onlar söyler.',
      choices: [
        { t: '“İki maaş az. Ve Hakan Bey nerede?”', to: 'g3', set: 'hakan_nerede' },
        { t: '“Haksız yere çıkarıldım. Bunu tutanağa yazmanızı istiyorum.”', to: 'g3', set: 'haksiz_soyle' },
        { t: 'Bir şey deme. Çayını iç.', to: 'g3', set: 'sessiz_masa', varsayilan: true }] },

    g3: { set: 'resmi_daire', on: ['levent', 'kerem', 'burcu', 'nermin'], lines: [
      ['kerem', 'Hakan Bey’in bugün başka bir toplantısı var. Netra’yı ben temsil ediyorum.', 'hakan_nerede'],
      ['levent', 'Tutanağa her şeyi yazarım evladım. Ama önce iki taraf da bir şeye razı olacak.', 'haksiz_soyle'],
      [N, 'Sessizliğin odayı dolduruyor. Kerem Sayın bunu beklemiyordu; iki kez saatine bakıyor.', 'sessiz_masa'],
      [N, 'Kerem Sayın izin isteyip koridora çıkıyor. Camın arkasından telefonla konuştuğunu görüyorsun; elini sallıyor, bir şeye itiraz ediyor.'],
      ['kerem', 'Müvekkilimiz teklifini üç brüt maaşa çıkarıyor. Bu bugün için son rakamımız.'],
      ['nermin', 'Biz düşüneceğiz. İkinci toplantıyı isteriz.'],
      [N, 'Levent Bey takvimine bakıyor. “İki Aralık, çarşamba, saat on,” diyor. “Bir dahakine Hakan Bey de gelsin. Ben kalabalığı severim.”'],
      [N, 'Ara veriliyor. Burcu Hanım koridordaki çay makinesine doğru yürüyor, yalnız.']],
      next: 'g4' },

    g4: { set: 'resmi_daire', on: ['burcu'], soru: 'Burcu Hanım’a ne diyorsun?', lines: [
      [N, 'Burcu Hanım makineye iki lira atıyor, makine parayı yutuyor. Tekrar atıyor, yine yutuyor. Senin attığın paralar da içerde bir yerde.'],
      ['burcu', 'Eda dün asansörde yanıma geldi. Hiçbir şey sormadı. Sadece “Sen iyi misin?” dedi.', 'eda_burcu'],
      [N, 'Burcu Hanım makineye bakıyor, sana değil.', 'eda_burcu'],
      ['burcu', 'Listede ilk başta senin adın yoktu. Üç isim vardı. Eylül sonunda Hakan Bey bir ismi çıkarıp seninkini ekledi. “Bu daha uygun,” dedi.'],
      ['burcu', 'Peçete kutusunu da o koydurdu. “Ağlarsa lazım olur,” dedi. Ben de koydum.'],
      [N, 'Cüzdanındaki buruşuk kâğıt geliyor aklına; Hatice Abla’nın çöpten çıkardığı, üstü çizilmiş isim. Burcu Hanım onu görünce yüzü bembeyaz oluyor.', 'm1_bonus'],
      ['burcu', 'Bunu yazılı olarak veremem. İki çocuğum var, Netra’dan başka bir yerde çalışmadım. Ama bilmeni istedim.'],
      [N, 'Makine nihayet bir bardak çay veriyor. Burcu Hanım bardağı sana uzatıyor.']],
      ipucu: 'Burcu Hanım’ı zorlarsan kapıyı kapatır. Bırakırsan belki bir gün kendisi açar.',
      choices: [
        { t: '“Sizden bir şey yazmanızı istemeyeceğim. Ama ne olduğunu biliyorsunuz.”', to: 'g4b', set: 'k7_burcu_birak', adim: 'm7_masa.burcu',
          buyuk: 'Burcu Hanım’ı zorlamadın. Bunu unutmayacak.' },
        { t: '“Bunu masada siz söyleyeceksiniz. Yoksa ben söylerim, adınızla.”', to: 'g4b', set: 'k7_burcu_bask', adim: 'm7_masa.burcu',
          buyuk: 'Burcu Hanım’ı köşeye sıkıştırdın.' }] },

    g4b: { set: 'resmi_daire', on: ['levent'], soru: 'Levent Bey’e ne diyorsun?', lines: [
      [N, 'Burcu Hanım çayı alıp yürüyor. Koridorun sonunda dönüp sana bakıyor, ama bir şey demiyor.', 'k7_burcu_birak'],
      [N, 'Burcu Hanım bardağı makinenin üstüne bırakıp odaya dönüyor. Kerem Sayın’ın kulağına bir şey fısıldadığını görüyorsun.', 'k7_burcu_bask'],
      [N, 'Levent Bey elinde termosuyla koridora çıkıyor. Makinenin yanına gelip yan tarafına avucuyla bir kez vuruyor. Makine iki bardak çay veriyor.'],
      ['levent', 'Kırk yıl bu binalarda çalıştım. Makinenin nereden vurulacağını bilmeyen, buradan hakkını alamaz.'],
      ['levent', 'Bak evladım, ben kimsenin tarafı değilim. Ama ikinci toplantıya şunu bil: masaya kâğıtla gelen kalkarken de kâğıtla kalkar.'],
      [N, 'Bardaklardan birini sana uzatıyor. Çay Rize çayı değil, ama sıcak.']],
      ipucu: 'Arabulucu taraf tutmaz. Ama kime güvendiğini hatırlar.',
      choices: [
        { t: '“Kâğıtla geleceğim Levent Bey.”', to: 'g5', set: 'levent_soz' },
        { t: '“Kâğıt bazen yetmiyor. Bazen birinin konuşması lazım.”', to: 'g5', set: 'levent_tanik' }] },

    g5: { set: 'ev', on: ['deniz'], soru: 'Deniz’e ne diyorsun?', lines: [
      [N, 'Levent Bey bıyığını sıvazlıyor. “Konuşan da kâğıda geçer,” diyor. “Ben yazarım.”', 'levent_tanik'],
      [N, 'Akşam Deniz eve geç geliyor. Ceketini çıkarmadan oturuyor.'],
      ['deniz', 'Bugün patron çağırdı. Bodrum’da bir otel projesi var, üç ay. Ocakta başlıyor. Beni istiyorlarmış, başka kimseyi değil.'],
      ['deniz', 'Hayatımın projesi bu. Ama sen buradasın, düğün...'],
      [N, 'Düğün tarihini ertelemiştiniz. Ocakla nisan arası Deniz’in takvimi boş.', 'k4_dugun_ertele'],
      ['deniz', 'Ne düşünüyorsun? Dürüst ol.']],
      ipucu: 'Deniz senin için bir şeyden vazgeçmeye hazır. Ondan bunu isteyip istemeyeceğin senin elinde.',
      choices: [
        { t: '“Git. Böyle bir fırsat bir daha gelmez.”', to: 'g6', set: 'deniz_bodrum_git', guven: { deniz: +1 } },
        { t: '“Şimdi mi Deniz? Her şey bu kadar karışıkken?”', to: 'g6', set: 'deniz_bodrum_kal', guven: { deniz: -1 } }] },

    g6: { set: 'ev', mood: 'gece', lines: [
      [N, 'Deniz sana sarılıyor. “Daha kabul etmedim,” diyor. “Ama sen böyle deyince kabul etmek kolaylaştı.”', 'deniz_bodrum_git'],
      [N, 'Deniz bir süre susuyor. “Haklısın,” diyor. Ama telefondaki maili silmiyor.', 'deniz_bodrum_kal'],
      [N, 'Gece Eda yazıyor: “Otuz Kasım pazartesi gece kapanış var. Hakan pizza söyleyecekmiş. Altmış bayi. Sarp da orada olacak.”'],
      [N, 'Ardından Sarp: “Pazartesi gece. Benim kullanıcı adımla. Bilmeni istedim.”', 'k6_sarp_affet'],
      [N, 'Saat on bire doğru Pınar Hanım’dan bir mail geliyor. Ekinde bir teklif mektubu: Fırat Ödeme, operasyon uzmanı, başlangıç yedi Aralık.'],
      [N, 'Mektubun altına bir not eklenmiş: “Genel müdürümüz, devam eden hukuki ihtilafınızın iki Aralık’tan önce sonuçlandırılmasını rica etmektedir.”'],
      [N, 'İki Aralık. İkinci arabuluculuk toplantısının günü. Fırat’ın genel müdürü Orhan Bey, Hakan Bey’in arkadaşı.']],
      next: 'g6h' },

    g6h: { set: 'ev', mood: 'gece', soru: 'Mesaja ne yapıyorsun?', lines: [
      [N, 'Gece yarısını on geçe telefon bir kez daha titriyor. Kayıtlı olmayan numara. Vapurdan sonra gelen o numara.'],
      [N, '“İkiden üçe çıktı. Dördü için ne yapman gerektiğini biliyorsun. İki Aralık. H.”'],
      [N, 'Vapurdaki çizik kapaklı telefon gözünün önüne geliyor. Bu numara o telefon.', 'g4_iki_telefon'],
      [N, 'Nermin Hanım “Eski patronunuzla konuşmayın,” demişti. Mesaj ekranda, imleç yanıp sönüyor.']],
      ipucu: 'Bu mesajı kimseye göstermezsen yalnızca sende kalır. Gösterirsen bir delil olur.',
      choices: [
        { t: 'Ekran görüntüsünü al, Nermin Hanım’a gönder.', to: 'g6z', set: 'h_nermin' },
        { t: 'Cevap yaz: “Hayır.”', to: 'g6z', set: 'h_cevap' },
        { t: 'Mesajı sil.', to: 'g6z', set: 'h_sil' }] },

    g6z: { set: 'ev', mood: 'gece', lines: [
      [N, 'Nermin Hanım’dan bir dakika içinde cevap geliyor: “Uyumuyordum zaten. Bunu sakladım. Bir daha cevap vermeyin.”', 'h_nermin'],
      [N, 'Mesajın altında iki mavi tik beliriyor. Sonra numara çevrim dışı oluyor; bir daha da çevrim içi olmuyor.', 'h_cevap'],
      [N, 'Mesajı siliyorsun. Ama numarayı ezberlemişsin, bunu ancak silerken fark ediyorsun.', 'h_sil'],
      [N, 'Deniz yatakta dönüp sana bakıyor. “Kim?” diye soruyor. “Kimse,” diyorsun. Bu kez yalan söylemiyorsun; o numaranın sahibi artık senin için kimse.']],
      son: true, gelecek: 'Perşembe Fırat’ın genel müdürüyle görüşeceksin. O notu kimin yazdırdığını öğreneceksin.' }
  }
};
