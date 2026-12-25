import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 3: "Kırk İki Gönderi"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/ODA214_KANON.md
// Kafede Sarp: öğrenci işlerinde yarı zamanlı çalışıyor, nisanda Ekin'in bir dilekçesi elinden geçti; kendi sırrı (İstatistik'i
// dördüncü kez alıyor). Ilgaz'ın bastığı kırk iki gönderi: hepsi 03:17, on dokuzunda "herkez". Barış'ın ağzından "herkez" kaçar.
// Montun cebinde Sabah Fırını fişi. Kayıt denetimi. Kütüphanede Su ("Esenyurt"). Fısıltı Gülay Hoca'yı yazar, grup kavga eder.
// Son: cumartesi 05:30, Haydar Bey danışmada.
// Mekânlar: kafe (akşam kafesi, kantin), oda, apartman (danışma), okul (kütüphane, otopark önü).
// Okunan önceki bayraklar: k1_gece_atki, k1_madde_yalan, k2_laptop_ver / _birlikte / _verme, k2_baba_yazma / _ekin / _ben.
// Büyük kararlar: k3_fis_ilgaz / k3_fis_sarp / k3_fis_sakla (c3b), k3_denetim_ort / k3_denetim_dogru (c4).
// Genişletme (2026-12): g3kargo Ekin'in annesinden kargo, k2_baba_ekin ise içinde para (g3_kargo_oda / _nurten / _foto -> c4; c8'de zarf)
//   · g3tost kantinde Barış'ın kartı (g3_tost_ode / _ilgaz / _bak -> c6).

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  gorevler: [
    { id: 'o3_iz', ad: 'Kırk iki gönderi', alt: 'Fısıltı Kutusu her gece aynı saatte, aynı hatayla yazıyor. Ekin ise bir yerde, her gece aynı saatte çalışıyor.',
      adimlar: [{ id: 'herkez', ad: 'Yazım hatasını gör' }, { id: 'fis', ad: 'Ekin’in montuna bak' }, { id: 'su', ad: 'Su’yu dinle' }],
      gerek: 2,
      odul: { guven: { ilgaz: +1 }, not: 'Ilgaz sana daha çok güveniyor · ipucu: “herkez” yazan biri, konuşurken de bir gün “herkez” der.' } }],
  onceki: [
    ['Ekin’in laptopunu Sarp’a verdin. Sarp babanın mesajını gördü.', 'k2_laptop_ver'],
    ['Ekin’in laptopuna Sarp’la birlikte baktınız.', 'k2_laptop_birlikte'],
    ['Ekin’in laptopunu kimseye vermedin.', 'k2_laptop_verme'],
    ['Ekin’in babası “cumartesi geliyorum” yazdı. Cevap vermedin.', 'k2_baba_yazma'],
    ['Ekin’in babasına Ekin’in ağzından “iyiyim” yazdın.', 'k2_baba_ekin'],
    ['Ekin’in babasına kendi adınla yazdın.', 'k2_baba_ben'],
    ['Sarp: “Ekin’in neden gittiğini sanırım biliyorum. Kafede, saat beşte.”']],
  nodes: {
    g3soguk: { set: 'apartman', mood: 'safak', soguk: true, lines: [
      [N, 'Cumartesi, sabahın beş buçuğu. C Blok’un danışmasında, bekleme koltuğunda, kucağında pasta kutusuyla yaşlı bir adam oturuyor.'],
      [N, 'Gece üçten beri orada. Kutunun ipini bir kere bile çözmemiş.'],
      [N, 'Seni görünce ayağa kalkıyor: “Ekin nerede?” Ama o sabaha daha üç gün var.']],
      next: 'c0' },

    c0: { set: 'kafe', mood: 'gece', on: ['sarp'], bolum: 'Bölüm 3 · Kırk İki Gönderi', soru: 'Sarp’ın sırrına ne diyeceksin?', lines: [
      [N, 'Saat beş. Kampüsün dışındaki küçük kafede Sarp en arka masaya oturmuş, önünde iki kahve var. Biri senin.'],
      ['sarp', 'Laptopu getirdim. Dosyamı aldım. Bir şey daha söylemem lazım: masaüstünde “Yıldız” diye bir klasör vardı. Açmadım. Ama adını gördüm.', 'k2_laptop_ver'],
      ['sarp', 'Babasının mesajını ikimiz de gördük. Ben o gece uyuyamadım. “Burslu evladım” diyor adam.', 'k2_laptop_birlikte'],
      ['sarp', 'Laptopu vermemekte haklıydın. Ben verirdim, o yüzden haklıydın.', 'k2_laptop_verme'],
      [N, 'Kahvesine şeker atıp karıştırmıyor. Kaşık bardağın içinde duruyor.'],
      ['sarp', 'Ben öğrenci işlerinde yarı zamanlı çalışıyorum. Kimse bilmez. Nisanda Ekin bir dilekçe getirdi, benim bankoma. Ne dilekçesi olduğunu söyleyemem. Gerçekten söyleyemem.'],
      ['sarp', 'Bir de benim sırrım var, madem bu masada sır konuşuyoruz. İstatistik’i dördüncü kez alıyorum. Geçemezsem mezun olamam, şubattaki iş gider. Ekin bana bütün geçen dönem ders çalıştırdı.'],
      [N, 'Kampüsün yarısının gece dinlediği ses şimdi neredeyse fısıltı. Gözlerini kahveden kaldırmıyor.']],
      ipucu: 'Sarp bunu kimseye söylemedi. Nasıl karşıladığını unutmayacak.',
      choices: [
        { t: '“Kimseye söylemem. Ama Ekin sana yardım etti, şimdi sen ona yardım et.”', to: 'c0b', set: 'c0_yardim', guven: { sarp: +1 } },
        { t: '“Dört kere mi? Radyoda bunu anlatsan herkes seni daha çok sever.”', to: 'c0b', set: 'c0_saka' },
        { t: 'Elini masada onun eline yaklaştır. Bir şey deme.', to: 'c0b', set: 'c0_el', guven: { sarp: +1 } }] },

    c0b: { set: 'kafe', mood: 'gece', on: ['sarp'], soru: 'Radyoya bir istek yollayacak mısın?', lines: [
      [N, 'Sarp başını kaldırıyor. “Ediyorum” diyor. “Ya da etmeye çalışıyorum. Bu yüzden buradayım.”', 'c0_yardim'],
      [N, 'Sarp gülüyor, kısa. “Severler” diyor, “bir gece. Sonra İstatistik hocası da dinler.” Kaşığı nihayet çeviriyor.', 'c0_saka'],
      [N, 'Sarp elini çekmiyor. Bir süre ikiniz de masanın ortasındaki şeker kâsesine bakıyorsunuz.', 'c0_el'],
      ['sarp', 'Ekin her gece dört buçukta radyoya yazardı. Hep aynı şarkı: Gece Yarısı Treni. Not da düşerdi altına: “Sadece makinist uyanık.”'],
      [N, '“Makinist kim?” diyorsun. Sarp omuz silkiyor.'],
      ['sarp', 'Hiç sormadım. Gece dört buçukta uyanık olan herkes biraz makinisttir. Bu gece yayındayım. İstersen bir istek yaz, okurum.']],
      ipucu: 'Ekin bir yerde hâlâ radyo dinliyorsa, bu gece onun saatinde bir cümle duyabilir.',
      choices: [
        { t: 'Peçeteye yaz: “214’ten makiniste: Profesör iyi. Sen?”', to: 'c1', set: 'istek_ekin', guven: { ekin: +1 } },
        { t: 'Peçeteye yaz: “Sarp’a: dördüncüde geçeceksin.”', to: 'c1', set: 'istek_sarp', guven: { sarp: +1 } },
        { t: '“Bu gece istek yok. Sadece şarkıyı çal.”', to: 'c1', set: 'istek_yok' }] },

    c1: { set: 'kafe', on: ['ilgaz', 'sarp'], soru: 'Bu kâğıtlarla ne yapacaksınız?', lines: [
      [N, 'Kapı açılıyor. Ilgaz, kolunun altında kalın bir dosyayla giriyor. Sarp’ı görünce yavaşlıyor, sonra yine de masaya geliyor.'],
      ['ilgaz', 'Kırk iki gönderi. Hepsini bastım. Hepsi tam 03:17. Tek bir dakika şaşmıyor.'],
      [N, 'Kâğıtları masaya yayıyor. Bazı satırların altını sarı kalemle çizmiş.'],
      ['ilgaz', 'On dokuzunda “herkes” geçiyor. On dokuzunda da “herkez” yazılmış. Z’yle. Hiç düzeltmemiş. Bilerek değil bu, alışkanlık.'],
      ['sarp', 'Radyoya gelen mesajlarda da görürüm o hatayı. Ama çok kişi yapar.'],
      ['ilgaz', 'Çok kişi yapar. Ama çok kişi gece üçte uyanık değil.'],
      [N, 'İkisi bir an göz göze geliyor. Birbirlerine adlarını hâlâ sormadılar.']],
      ipucu: 'Bir yazım hatası, bir saat. Bu kâğıtları kime gösterirsen, o da arayan biri olur.',
      choices: [
        { t: '“Bunu kimseye göstermeyelim. Hesabın sahibi duyarsa iz siler.”', to: 'c2r', set: 'c1_sakla', guven: { ilgaz: +1 }, delil: 'herkez', adim: 'o3_iz.herkez' },
        { t: '“Gruba atalım. Belki biri tanır.”', to: 'c2r', set: 'c1_grup', delil: 'herkez', adim: 'o3_iz.herkez' },
        { t: '“Sarp, sen radyodaki mesajlara bak. Ilgaz, sen gönderilere.”', to: 'c2r', set: 'c1_ekip', guven: { sarp: +1, ilgaz: +1 }, delil: 'herkez', adim: 'o3_iz.herkez' }] },

    c2r: { set: 'kafe', on: ['baris', 'su', 'ilgaz'], lines: [
      [N, 'Ilgaz kâğıtları dosyaya geri koyuyor. “İkimizin arasında” diyor. Sarp başıyla onaylıyor; üçünüzün arasında, aslında.', 'c1_sakla'],
      [N, 'Sarp kâğıtların fotoğrafını çekiyor. Ilgaz itiraz edecek gibi oluyor, sonra omuz silkiyor. Grupta Su hemen yazıyor: “Ciddi misiniz, dedektif mi olduk?”', 'c1_grup'],
      [N, 'Sarp “Peki şef” diyor, yarı alaycı. Ilgaz kâğıtları ikiye ayırıp birini ona uzatıyor. İlk kez aynı işi yapıyorlar.', 'c1_ekip']],
      next: 'c2' },

    c2: { set: 'kafe', on: ['baris', 'su', 'ilgaz'], lines: [
      [N, 'Ertesi gün öğlen kantindesiniz. Barış yine Ilgaz’ın şarj aletini kullanıyor, Su yine telefonunda.'],
      ['baris', 'Bu Fısıltı da her şeyi biliyor ya. Herkez onu konuşuyor. Herkes. Herkes diyecektim.'],
      [N, 'Kendi kendini düzeltirken gülüyor, çok kısa. Ilgaz’ın çatalı tabağın üstünde duruyor.'],
      ['baris', 'Bir de “pilavustası” diye bir hesap var, dün gece o hesabın altına seni savunan yazmış. “214’ün öbürü iyi biri” demiş. Kimse tanımıyor.'],
      [N, 'Su ekranından başını kaldırmadan “Gerçekten çok kritik bir hesap adı” diyor. Barış kulaklarına kadar kızarıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Herkez mi?', y: -1, cevap: 'Dilim sürçtü kanka. Vize kafası.' }, { t: '(Ilgaz’a bak)', y: 0 }] }],
      next: 'g3kargo' },

    // Ek sahne (önceki büyük kararın karşılığı, k2_baba_ekin): Ekin'in annesinden kargo. Karşılığı c4'te (denetim) ve c8'de.
    g3kargo: { set: 'apartman', on: ['nurten'], soru: 'Kutuyu ne yapacaksın?', lines: [
      [N, 'Akşamüstü Nurten Abla camın altından bir kargo kutusu itiyor. Üstünde “Aydemir Ekin, C-214” yazıyor; gönderen Ekin’in annesi.'],
      ['nurten', 'Oda arkadaşı sensin, imzayı sen at. Ağır bu. Kokusundan belli, tereyağı.'],
      [N, 'Kutunun üstüne bantla bir zarf yapıştırılmış. İçinden iki yüzlüklerin kenarı görünüyor, bir de kâğıt: “Telefonun bozulmuş kuzum. Yenisini al. Baban bilmesin.”', 'k2_baba_ekin'],
      [N, 'Kutunun üstüne bantla bir kâğıt yapıştırılmış, büyük harflerle: “Doktoruma. Sınavlarından sonra ye. Annen.”', '!k2_baba_ekin'],
      [N, 'İmza kâğıdında “Alan” diye bir boşluk var. Nurten Abla kalemi uzatıp bekliyor.']],
      ipucu: 'Bu kutu Ekin’in burada olduğunu sanan birinden geliyor. Nerede durduğu, yarın odaya kimin baktığına göre bir anlam taşır.',
      choices: [
        { t: 'İmzala, kutuyu odaya çıkar, Ekin’in yatağına koy.', to: 'c3', set: 'g3_kargo_oda' },
        { t: '“Abla, sende kalsın. Ekin dönünce sen verirsin.”', to: 'c3', set: 'g3_kargo_nurten' },
        { t: 'İmzala ama açma. Fotoğrafını çekip Ekin’in kapalı numarasına yolla.', to: 'c3', set: 'g3_kargo_foto' }] },

    c3: { set: 'oda', soru: 'Fişi kime göstereceksin?', lines: [
      [N, 'Akşam 214’e dönüyorsun. Dolabı açınca Ekin’in kolunun ucu sökük lacivert montu askıda sallanıyor.'],
      [N, 'Senin atkının asılı durduğu askı boş. Atkın şimdi Ekin’le birlikte, bilmediğin bir yerde.', 'k1_gece_atki'],
      [N, 'Montun iç cebinde katlanmış bir kâğıt. Bir ücret fişi: “Sabah Fırını, Moda. Gece vardiyası, 00:00-06:00.” Altında el yazısıyla: “Aferin çocuğum. R.”'],
      [N, 'Fişin arkasında Ekin’in eğik yazısı, bir sütun rakam ve başında tek kelime: “Eve.”'],
      [N, 'Gece on ikiye beş kala çıkıp sabah altıyı yirmi geçe ekmek kokusuyla dönmesinin bir açıklaması var artık: Moda’da bir fırın.'],
      [N, 'Balkondaki taşın üstündeki kelimeyi hatırlıyorsun: “Moda.” Artık elinde bir adres var.'],
      [N, 'Telefonunu açıyorsun. Ilgaz’ın son mesajı “İyi geceler.” Sarp’ınki “Bu gece istek saatinde dinle.” İkisine de yazabilirsin. Kimseye yazmayabilirsin.']],
      ipucu: 'Bu fiş seni Moda’ya götürecek. Kimin yanında gideceğini şimdi seçiyorsun.',
      choices: [
        { t: 'Fişin fotoğrafını Ilgaz’a at: “Yarın Moda’ya gidiyorum. Gelir misin?”', to: 'c3b', set: 'k3_fis_ilgaz', guven: { ilgaz: +1 }, delil: 'firin_fis', adim: 'o3_iz.fis',
          buyuk: 'Fırının adresini Ilgaz’la paylaştın.' },
        { t: 'Sarp’a yaz: “Fırın. Moda. Ekin orada çalışıyor. Ne biliyorsun?”', to: 'c3b', set: 'k3_fis_sarp', guven: { sarp: +1 }, delil: 'firin_fis', adim: 'o3_iz.fis',
          buyuk: 'Fırının adresini Sarp’la paylaştın.' },
        { t: 'Kimseye yazma. Fişi mavi defterin yanına koy, kendin git.', to: 'c3b', set: 'k3_fis_sakla', guven: { ekin: +1 }, delil: 'firin_fis', adim: 'o3_iz.fis',
          buyuk: 'Ekin’in fişini kimseye göstermedin. Moda’ya yalnız gideceksin.' }] },

    c3b: { set: 'oda', mood: 'gece', on: ['haydar'], soru: 'Ekin’in babasına ne diyeceksin?', lines: [
      [N, 'Ilgaz bir dakika içinde cevap veriyor: “Gelirim. Saat kaçta?” Bir dakika sonra bir mesaj daha: “Ders var ama gelirim.”', 'k3_fis_ilgaz'],
      [N, 'Sarp hemen arıyor. Uzun süre susuyor, sonra “Gidelim” diyor. “Ama ben söylemedim bunu, tamam mı? Dilekçeyi söylemedim.”', 'k3_fis_sarp'],
      [N, 'Fişi mavi defterin yanına koyuyorsun. Deftere dokunmuyorsun. Üçüncü madde hâlâ geçerli.', 'k3_fis_sakla'],
      [N, 'Telefonun çalıyor. Bilmediğin bir numara, köy kodu.', 'k2_baba_ben'],
      ['haydar', 'Evladım, sen misin? Ekin’in oda arkadaşı? Haydar ben, Ekin’in babası. Yazmışsın, Allah razı olsun. Telefonunu hâlâ açmıyor. Cumartesi geliyorum, kapıda karşılar mısın beni?', 'k2_baba_ben'],
      [N, 'Ekin’in laptopu masada titriyor. Babasından bir sesli mesaj: “Kuzum, yazıyorsun ama sesini duymadım. Bir ses ver.” Ekin’in sesini veremezsin.', 'k2_baba_ekin'],
      [N, 'Ekin’in laptopu masada titriyor. Babası yine yazmış: “Müdür bey de bir şey bilmiyor. Cumartesi geliyorum. Kapıda bekleyeceğim.”', 'k2_baba_yazma'],
      [N, 'Masada Ekin’in fişi, laptopun ışığı ve aynadaki sarı not. “Babam gelirse ona iyi olduğumu söyle.”']],
      ipucu: 'Bu adam cumartesi kapıda olacak. Ona söylediğin ilk şey aklında kalacak.',
      choices: [
        { t: '“Karşılarım. Ekin iyi, merak etmeyin.”', to: 'c3c', set: 'c3_iyi', guven: { ekin: +1 } },
        { t: '“Gelmeden önce bir arayın beni. Bir şeyler değişebilir.”', to: 'c3c', set: 'c3_ara' },
        { t: 'Bir şey yapma. Laptopu kapat, ışığı söndür.', to: 'c3c', set: 'c3_sus' }] },

    c3c: { set: 'apartman', mood: 'gece', on: ['baris'], soru: 'Barış gece üçte aşağıda. Ne yapacaksın?', lines: [
      [N, 'Kelimeler ağzından çıkarken bunun bir söz olduğunu anlıyorsun. Cumartesi Ekin’in “iyi” olduğunu bir babaya kendi yüzünle söyleyeceksin.', 'c3_iyi'],
      [N, 'Bunu söylerken neyin değişeceğini sen de bilmiyorsun. Ama bir haftan var, belki.', 'c3_ara'],
      [N, 'Karanlıkta laptopun küçük ışığı yanıp sönüyor. Sen de yorganın altında, gözlerin açık, yanıp sönüyorsun.', 'c3_sus'],
      [N, 'Gece üçe on kala telefonun titriyor. Barış: “uyanık mısın kanka. pilav yaptım. bahçeye in.”'],
      [N, 'Bahçede, bankta, kucağında bir tencereyle oturuyor. Sarı beresi kulaklarına kadar inik; yanında iki plastik kaşık.'],
      ['baris', 'Ben her gece yapıyorum bunu. Kimse yemiyor. Bu gece sen yersin dedim. Ekin olsa yerdi, o da geceleri uyanıktı.'],
      [N, 'Pilav ılık ve tereyağlı. Bir süre konuşmadan yiyorsunuz. Barış kaşığını tencerenin kenarına vurup susuyor.'],
      ['baris', 'Biliyor musun, annem herkesi takip ediyor ama kimse annemi takip etmiyor. Ben de öyleyim. Okulda kimse beni ciddiye almaz. Komik olan çocuk.']],
      ipucu: 'Barış gece üçte bir şey anlatmak istiyor. Ne kadarını anlatacağı sana bağlı.',
      choices: [
        { t: '“Ben seni ciddiye alıyorum. Pilavın da ciddi.”', to: 'c3d', set: 'c3c_ciddi', guven: { baris: +1 } },
        { t: '“Komik olmak kötü bir şey mi?”', to: 'c3d', set: 'c3c_komik' },
        { t: '“Ekin’le gece konuşur muydunuz?”', to: 'c3d', set: 'c3c_ekin' }] },

    c3d: { set: 'apartman', mood: 'gece', on: ['baris'], soru: 'Barış’a ne soracaksın?', lines: [
      ['baris', 'Ciddi mi? Hiç kimse bana bunu demedi. Pilava diyen oldu, bana diyen olmadı.', 'c3c_ciddi'],
      ['baris', 'Kötü değil. Ama komik olanın sırrı olmaz sanıyorlar. Herkesin sırrı var.', 'c3c_komik'],
      ['baris', 'Bir kere. Mutfakta. O fırından dönmüştü... yani dışarıdan dönmüştü. Bana bir simit verdi. Ben de pilav verdim. Takas.', 'c3c_ekin'],
      [N, 'Saat üçü on dört geçiyor. Barış telefonuna bakıp ayağa kalkıyor. “Bi dakka” diyor, “annemi arayacağım.” Ağacın arkasına yürüyor.'],
      [N, 'Ağacın arkasından ne konuşma sesi geliyor ne bir şey. Sadece telefonun soluk ışığı, gövdenin iki yanından taşıyor.'],
      [N, 'Saat 03:17’de cebin titriyor. Fısıltı Kutusu: “A Blok’ta biri gece asansörde kaldı, sabaha kadar kimse kurtarmadı. Herkez uyuyor.”'],
      [N, 'Barış bir dakika sonra dönüyor, telefonunu cebine sokarak. “Annem uyumuş” diyor. Gece üçte annesini arayan birinin yüzü değil bu; işini bitirmiş birinin yüzü.']],
      ipucu: 'Gece üçte annesini arayan biri. Ya da başka bir şey.',
      choices: [
        { t: '“Gece üçte annen mi uyanık olacaktı?”', to: 'g3ara', set: 'c3d_sor', guven: { baris: -1 } },
        { t: '“Pilav için sağ ol. Yarın denetim var, yatayım.”', to: 'g3ara', set: 'c3d_yat', guven: { baris: +1 } },
        { t: 'Telefonunu çıkar, gönderiyi ona göster: “Gördün mü?”', to: 'g3ara', set: 'c3d_goster' }] },

    g3ara: { set: 'oda', lines: [
      [N, 'Barış omuz silkiyor. “Annem gece kuşu” diyor. Tencereyi alıp gidiyor, sen bir şey eklemeden.', 'c3d_sor'],
      [N, 'Barış tencereyi kaldırıp “Afiyet olsun” diyor. Giderken bir kez daha telefonuna bakıyor.', 'c3d_yat'],
      [N, 'Barış gönderiye bakıyor. “Vay” diyor. “Zavallı adam.” Sesi fazla düz.', 'c3d_goster'],
      [N, 'Sabah sekizde odaya bakıyorsun. Denetim dokuzda. Ekin’in yatağı fazla toplu, masası fazla boş. Oda tek kişilik görünüyor.']],
      ipucu: 'Bir odanın iki kişilik olduğunu en çok küçük şeyler gösterir.',
      oyun: { tur: 'ara', soru: 'Odayı iki kişilik göster.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'cezve', ad: 'Kapı eşiği', t: 'Eşiğin yanındaki peçeteden Ekin’in bardağını alıp masasına koyuyorsun, içine biraz çay dökerek.' },
          { yer: 'sehpa', ad: 'Balkon döşemesi', t: 'Ekin’in kimya kitabını balkondan içeri alıp açık hâlde masasına bırakıyorsun. Kalemini de sayfanın arasına.' },
          { yer: 'pervaz', ad: 'Balkon korkuluğu', t: 'Profesör’ü korkuluğun dibine, güneşe çıkarıp suluyorsun. Üç gün oldu. Bir bardak, fazla değil.' },
          { yer: 'hali', ad: 'Kırmızı karo', bos: true, t: 'Karoların üstüne iki çift terlik diziyorsun. Sonra fark ediyorsun: ikisi de senin.' },
          { yer: 'perde', ad: 'Kapının kenarı', bos: true, t: 'Kapıyı aralayıp kapatıyorsun. Bir şey değişmiyor.' }],
        sonucMetni: { tamam: 'Islak bir bardak, açık bir kitap, sulanmış bir kaktüs. Oda iki kişilik görünüyor.', eksik: 'Kapı çalıyor. Oda hâlâ tek kişilik.' } },
      choices: [
        { t: 'Odayı iki kişilik gösterdin.', to: 'c4', sonuc: 'tamam', set: 'g3_oda_hazir', guven: { nurten: +1 } },
        { t: 'Kapıyı açtın.', to: 'c4', set: 'g3_oda_bos' }] },

    c4: { set: 'oda', on: ['mudur', 'nurten'], soru: 'Cengiz Bey Ekin’i soruyor. Ne diyeceksin?', lines: [
      [N, 'Cuma sabahı dokuzda kapı çalıyor. Kayıt denetimi. Cengiz Bey elinde bir klasörle, arkasında Nurten Abla.'],
      [N, 'Cengiz Bey senin kartını ve belgeni kontrol edip bir tik atıyor. Sonra Ekin’in masasındaki ıslak bardağa ve açık kitaba bakıyor. Nurten Abla’nın dudağı kıpırdıyor.', 'g3_oda_hazir'],
      [N, 'Cengiz Bey senin kartını ve belgeni kontrol edip bir tik atıyor. Sonra Ekin’in toplu yatağına bakıyor. Uzun.', 'g3_oda_bos'],
      [N, 'Gözü yataktaki kargo kutusuna takılıyor. “Kargo geliyorsa adres burasıdır” diye mırıldanıyor, klasöre bir şey not ediyor.', 'g3_kargo_oda'],
      [N, 'Nurten Abla’nın koltuğunun altında Ekin’in kargo kutusu var; dün akşamdan beri camın arkasında, üstüne bir örtü örtülmüş.', 'g3_kargo_nurten'],
      [N, 'Telefonunda kutunun fotoğrafı hâlâ tek tik bekliyor. Ekin’in numarası dün geceden beri açılmadı.', 'g3_kargo_foto'],
      ['mudur', 'Aydemir, Ekin. Kart burada değil, belge burada değil, kendisi burada değil. Sen ne diyorsun?'],
      [N, 'Nurten Abla arkadan bir adım öne çıkıyor. “Müdür bey” diyor, “bir hafta verelim. Ben bu çocuğu tanırım.” Cengiz Bey ona dönüp bakıyor.', 'nurten>=3'],
      [N, 'Nurten Abla kapının yanında duruyor, ellerini hırkasının ceplerine sokmuş. Sana bakmıyor.', 'nurten<=2'],
      [N, 'Cengiz Bey klasörü kapatmıyor. Kalemi Ekin’in adının üstünde, bekliyor.']],
      ipucu: 'Ekin’in yatağı bu cevaba bağlı. Cengiz Bey’in sana güvenip güvenmeyeceği de.',
      choices: [
        { t: '“Annesi hasta, memlekette. Dilekçesi yolda. Bir hafta içinde döner.”', to: 'c4b', set: 'k3_denetim_ort', guven: { ekin: +1 },
          buyuk: 'Denetimde Ekin için yalan söyledin.' },
        { t: '“Bilmiyorum. Pazartesi gecesi çantasını alıp gitti. O kadar.”', to: 'c4b', set: 'k3_denetim_dogru', guven: { nurten: -1 },
          buyuk: 'Denetimde doğruyu söyledin: Ekin gitti, nereye bilmiyorsun.' }] },

    c4b: { set: 'apartman', on: ['nurten'], lines: [
      [N, 'Cengiz Bey sana uzun uzun bakıyor. “Bir hafta” diyor. “Gelecek cuma. Dönmezse ben de yalan söyleyemem.” Klasöre “ailevi, mazeret” yazıyor.', 'k3_denetim_ort'],
      [N, 'Cengiz Bey başını sallıyor. “Doğruyu söyledin” diyor. “Bunu yazacağım.” Klasöre “yatak boş” yazıyor; on günlük süre bugün başlıyor.', 'k3_denetim_dogru'],
      [N, 'Kapı kapanınca Nurten Abla bir saniye geri dönüyor. Sesi alçak.'],
      ['nurten', 'Yalanı iyi söyledin. Ama bir daha bana söyleme, ben anlarım.', 'k3_denetim_ort'],
      ['nurten', 'Doğruyu söyledin. Kolay değildir. Yatağın çarşafına dokunmasınlar, ben bakarım.', 'k3_denetim_dogru'],
      [N, 'Nurten Abla merdivenden inerken trabzana tutunuyor. Her basamakta biraz daha yorgun görünüyor.']],
      next: 'c4c' },

    c4c: { set: 'apartman', on: ['nurten'], soru: 'Nurten Abla’ya ne soracaksın?', lines: [
      [N, 'Öğlen danışmaya iniyorsun. Nurten Abla ince belli bardağa çay koyup cama itiyor, sormadan.'],
      ['nurten', 'Otuz yıl önce bu kapıdan ben de girdim. Öğrenci değildim, temizlikçiydim. On iki yıldır da bu camın arkasındayım.'],
      ['nurten', 'Benim bir kız kardeşim var, Kuzguncuk’ta. On yıldır kimseyle konuşmuyor. Kocası öldü, kapıyı kapattı. Bazen insan susar ki dağılmasın.'],
      [N, 'Bunu neden anlattığını bilmiyorsun. Nurten Abla da bilmiyor gibi; bulmacanın boş karelerine bakıyor.'],
      ['nurten', 'Ekin de öyle bir çocuk. Susuyor ki dağılmasın. Sen onu konuşturmaya çalışma. Bırak, kendi konuşsun.']],
      ipucu: 'Nurten Abla bir şeyi neden şimdi anlattı? Belki bir gün bunun cevabı bir kapının ardında çıkar.',
      choices: [
        { t: '“Kız kardeşinize uğruyor musunuz?”', to: 'c5', set: 'c4c_saniye', guven: { nurten: +1 } },
        { t: '“Peki ben ne yapayım Abla?”', to: 'c5', set: 'c4c_ne' },
        { t: 'Çayını iç. Bulmacanın bir karesini doldur.', to: 'c5', set: 'c4c_bulmaca', guven: { nurten: +1 } }] },

    c5: { set: 'okul', on: ['su'], soru: 'Su’ya ne soracaksın?', lines: [
      [N, 'Nurten Abla “Her pazar” diyor. “Kapıyı açmıyor. Ben de kapının önüne çorba bırakıyorum. Kâse ertesi hafta yıkanmış oluyor.”', 'c4c_saniye'],
      [N, 'Nurten Abla “Bekle” diyor. “Beklemek de bir iştir. En zoru.”', 'c4c_ne'],
      [N, 'Yedi harf, “sabrın sonu”. Selamet. Nurten Abla kalemi alıp yazıyor. Bu sefer sığıyor.', 'c4c_bulmaca'],
      [N, 'Öğleden sonra kütüphanedesin. Su karşı masada, önünde açılmamış bir kitap, telefonunda kendi hikâyeleri.'],
      [N, 'Seni görünce yanına geçiyor. Sesi her zamankinden alçak.'],
      ['su', 'Bir şey söyleyeceğim ama gerçekten aramızda. Ben Ekin’i gördüm. Çok erken bir saatte, kampüsün dışında. O da beni gördü.'],
      [N, '“Nerede?” diyorsun. Su bileğindeki ince altın bileziği çeviriyor. Bileziğin bir tarafı ezik.'],
      ['su', 'Bir otobüs durağında. Esenyurt... yani, Esenyurt’tan gelen bir otobüs vardı, oradan biliyorum saati. Neyse. Önemli değil.'],
      [N, 'Kendi cümlesinin ortasında duruyor, sanki ağzından bir taş düşmüş gibi. Telefonunu açıp bir Nişantaşı fotoğrafına bakıyor.']],
      ipucu: 'Su bir şey söyledi ve hemen geri almak istedi. Ne yaptığın, ona ne kadar güvenebileceğini söyleyecek.',
      choices: [
        { t: '“Esenyurt mu? Orada mı oturuyorsun?”', to: 'c5b', set: 'c5_esenyurt', guven: { su: -1 }, adim: 'o3_iz.su' },
        { t: '“Önemli değil. Söylediğin için teşekkürler.”', to: 'c5b', set: 'c5_birak', guven: { su: +1 }, adim: 'o3_iz.su' },
        { t: '“Ekin sana bir şey dedi mi?”', to: 'c5b', set: 'c5_ekin', adim: 'o3_iz.su' }] },

    c5b: { set: 'okul', on: ['su'], lines: [
      ['su', 'Yok canım. Teyzem orada. Bazen ona gidiyorum. Gerçekten çok... neyse.', 'c5_esenyurt'],
      [N, 'Su kitabını kapatıp çantasına koyuyor. Gözleri bir an parlıyor, sonra yine ekrana dönüyor.', 'c5_esenyurt'],
      [N, 'Su başını kaldırıyor. Bir şey söyleyecek gibi oluyor. “Sen iyi birisin” diyor sonunda. Bunu bir itiraf gibi söylüyor.', 'c5_birak'],
      ['su', 'Hiçbir şey demedi. Sadece baktı. Ben de baktım. Sonra ikimiz de başka tarafa baktık.', 'c5_ekin'],
      [N, 'Kütüphane görevlisi “Hanımlar beyler, susun lütfen” diye fısıldıyor. Su bileziğini kolunun içine doğru itiyor.'],
      ['su', 'Ben gideyim. Yarın sabah çok erken kalkacağım. Rutin.']],
      next: 'c5c' },

    c5c: { set: 'bahce', on: ['ilgaz'], soru: 'Su’nun ağzından kaçanı Ilgaz’a söyleyecek misin?', lines: [
      [N, 'Kütüphanenin önündeki çimlerde Ilgaz bekliyor, iki simitle. Biri senin, her zamanki gibi.'],
      ['ilgaz', 'Su’yla mı konuştun? Yanından geçti, beni görmedi. Ağlamış gibiydi.'],
      [N, 'Simidi ikiye bölüyor, susamlı tarafını sana veriyor.'],
      ['ilgaz', 'Bir şey mi dedi? Ekin’le ilgili?'],
      [N, 'Su’nun “Esenyurt” derken nasıl durduğunu hatırlıyorsun. Bileziğinin ezik tarafını kolunun içine ittiğini.']],
      ipucu: 'Ilgaz’a her şeyi anlatırsın. Ama bu senin sırrın değil.',
      choices: [
        { t: '“Ekin’i sabah erkenden bir durakta görmüş. Esenyurt otobüsü diyor. Gerisi onun.”', to: 'c5d', set: 'c5c_anlat', guven: { ilgaz: +1, su: -1 } },
        { t: '“Kötü bir günü var sadece. Benim gibi.”', to: 'c5d', set: 'c5c_sakla', guven: { su: +1 } }] },

    c5d: { set: 'bahce', on: ['ilgaz'], lines: [
      ['ilgaz', 'Esenyurt mu? Su Nişantaşı’nda oturuyor sanıyordum. Hikâyelerinin hepsi oradan.', 'c5c_anlat'],
      [N, 'Ilgaz kaşını kaşıyor, yara izinin üstünü. “Herkes bir yerden geliyor” diyor sonra. “Biz de Sivas’tan geldik, Nişantaşı demedik.”', 'c5c_anlat'],
      [N, 'Ilgaz sana bakıyor, yalan olmadığını ama eksik olduğunu anlıyor. Sormuyor. Sekizinci sınıftan beri sormaz.', 'c5c_sakla'],
      [N, 'Çimlerde biri yine aynı üç akoru çalıyor. Ilgaz dördüncüsünü mırıldanıyor, yanlış.']],
      next: 'g3tost' },

    // Ek sahne (gündelik, komik): kantin kasasında Barış'ın kartı. Karşılığı c6'da, masada.
    g3tost: { set: 'kafe', mood: 'gece', on: ['baris', 'ilgaz'], soru: 'Barış’ın kartı ötüyor. Ne yapacaksın?', lines: [
      [N, 'Akşam yedi buçukta kantinde sıra var. Önünde Barış; elinde iki tost, bir ayran. Kartını kasaya üçüncü kez okutuyor.'],
      [N, 'Makine üçüncüde de ötüyor: “Bakiye yetersiz.” Kasadaki abla tostları geri çekmeden bekliyor, arkadaki sıra homurdanıyor.'],
      ['baris', 'Bu kart beni sevmiyor. Annem yüklüyor, annem unutuyor. Ayranı bırakayım abla, tost yeter.'],
      [N, 'Ilgaz iki kişi arkada, cüzdanını çoktan çıkarmış ama bir şey demiyor.']],
      ipucu: 'Barış her gece başkasına pilav yapıyor. Bu akşam sıra onda.',
      choices: [
        { t: 'Kendi kartını uzat: “İkisi de benden.”', to: 'c6', set: 'g3_tost_ode' },
        { t: 'Arkaya dön: “Ilgaz, bir ayran da senden?”', to: 'c6', set: 'g3_tost_ilgaz' },
        { t: 'Telefonuna bak, sıranı bekle.', to: 'c6', set: 'g3_tost_bak' }] },

    c6: { set: 'kafe', mood: 'gece', on: ['su', 'baris', 'ilgaz'], soru: 'Masada kavga büyüyor. Kimin yanında duracaksın?', lines: [
      [N, 'Akşam yediyi kırk geçe kantindeki bütün telefonlar aynı anda titriyor. Fısıltı Kutusu ilk kez gece üçü beklemeden yazmış.'],
      [N, 'Bir fotoğraf: otoparkta bir arabanın içinde, başını direksiyona yaslamış, ağlayan Gülay Hoca. Altında: “Sınavda mazeret kabul etmeyen hocamızın mazereti: boşanma. Herkez bilsin.”'],
      ['ilgaz', 'Bu kadar. Bu artık şaka değil. Hepiniz şikâyet edin. Şimdi.'],
      ['su', 'Ama doğruysa? Yani yazmışlar diye yalan olmuyor ki.'],
      ['ilgaz', 'Doğru diye herkesin önüne mi atılır? Senin hakkında doğru bir şey yazsalar sevinir misin?'],
      [N, 'Su’nun yüzü bembeyaz oluyor. Barış hiç konuşmuyor; telefonunu masaya ters kapatmış, iki elini üstüne koymuş.'],
      [N, 'Önünde senin ısmarladığın tost duruyor, tek ısırık almamış.', 'g3_tost_ode'],
      [N, 'Ilgaz’ın aldığı ayran Barış’ın önünde, kapağı açılmamış. Barış ona hâlâ teşekkür etmemiş.', 'g3_tost_ilgaz'],
      [N, 'Önünde yalnızca bir ayran var. Tostu kasada bırakmış.', 'g3_tost_bak']],
      ipucu: 'Bu masadaki herkes bir şey saklıyor. Kimin yanında durduğunu herkes görecek.',
      choices: [
        { t: 'Ilgaz’ın yanında dur: “Şikâyet ediyorum. Siz de edin.”', to: 'c6b', set: 'c6_ilgaz', guven: { ilgaz: +1, su: -1 } },
        { t: 'Su’nun yanında dur: “Ilgaz, sakin ol. Su kimseyi yazmadı.”', to: 'c6b', set: 'c6_su', guven: { su: +1, ilgaz: -1 } },
        { t: 'Kalk: “Ben Gülay Hoca’yı bulmaya gidiyorum.”', to: 'c6g', set: 'c6_gulay' }] },

    c6g: { set: 'okul', mood: 'gece', on: ['gulay'], lines: [
      [N, 'Otopark boş. Gülay Hoca’nın arabası hâlâ orada, motoru kapalı. Camı tıklatıyorsun.'],
      [N, 'Gülay Hoca camı indiriyor. Gözleri kuru, makyajı yerinde. Telefonu kucağında, ekranı açık.'],
      ['gulay', 'Fotoğrafımı görmeye mi geldin? Daha iyi açı mı istiyorsun?'],
      [N, '“Hayır” diyorsun. “İyi misiniz, onu soracaktım.” Gülay Hoca uzun bir süre sana bakıyor.'],
      ['gulay', 'İyiyim. Yarın derse girerim, kimse bir şey sormaz, ben de anlatmam. Eve git. Kaktüsü sula.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Hayır hocam.', y: 1, cevap: 'Biliyorum. Şaka yaptım. Kötü bir gün.' }, { t: '(sus)', y: 0 }] }],
      next: 'c7' },

    c6b: { set: 'kafe', mood: 'gece', on: ['su', 'baris', 'ilgaz'], lines: [
      [N, 'Telefonunu çıkarıp gönderiyi şikâyet ediyorsun. Ilgaz da. Barış bir süre bekliyor, sonra o da ediyor; parmağı ekranın üstünde biraz uzun kalıyor.', 'c6_ilgaz'],
      [N, 'Su kalkıp gidiyor. Kapıda dönüp “Ben kimseyi yazmam” diyor. Oysa kimse ona “yazdın” dememişti.', 'c6_ilgaz'],
      [N, 'Ilgaz sana bakıyor, sonra kâğıtlarını toplayıp kalkıyor. “Tamam” diyor. Bir yıldır duyduğun en kısa tamam.', 'c6_su'],
      [N, 'Su masanın altından elini sıkıyor. Avucu buz gibi.', 'c6_su'],
      ['baris', 'Ben yatıyorum. Yarın erken kalkacağım.'],
      [N, 'Saat daha sekiz. Barış beresini kulaklarına çekip çıkıyor.']],
      next: 'c7' },

    c7: { set: 'oda', mood: 'gece', on: ['sarp'], lines: [
      [N, 'Gece dördü yirmi dokuz geçe radyoyu açıyorsun. Sarp’ın sesi her zamankinden yavaş.'],
      [N, '“Bu gece İki Yüz On Dört’ten bir istek var. Makiniste: Profesör iyi. Sen?” Sonra tren sesi geliyor, Gece Yarısı Treni.', 'istek_ekin'],
      [N, '“Bu gece bir dinleyici bana yazmış: dördüncüde geçeceksin. Teşekkür ederim. Bu şarkı benden, bana.” Sesi bir an çatlıyor.', 'istek_sarp'],
      [N, 'İstek okunmuyor. Sadece şarkı çalıyor; tren sesi, gece, bir makinist.', 'istek_yok'],
      [N, 'Telefonunu eline alıyorsun. Saat 03:17’de bir şey düşmedi. Kırk iki gecedir ilk kez Fısıltı Kutusu susmuş.'],
      [N, 'Sarp yayından çıkınca yazıyor.']],
      ipucu: 'Sarp yayından sonra yalnız. Gece dört buçukta söylenen bir cümle onda kalır.',
      oyun: { tur: 'sohbet', kim: 'sarp', soru: 'Sarp yayından sonra yazıyor.', akis: [
        ['sarp', 'dinledin mi'],
        ['sarp', 'bu gece fısıltı susmuş. fark ettin mi'],
        { secenek: [
          { t: 'Fark ettim. Biri yorulmuş galiba.', y: 0, cevap: [['sarp', 'ya da biri korkmuş']] },
          { t: 'Gülay Hoca’dan sonra yazamadı belki.', y: 1, cevap: [['sarp', 'utanç da bir saattir'], ['sarp', 'radyocu lafı. kusura bakma']] }] },
        ['sarp', 'yarın sabah ne yapıyorsun'],
        { secenek: [
          { t: 'Moda’ya gidiyorum. Fırına.', y: 1, if: 'k3_fis_sarp', cevap: [['sarp', 'geliyorum. kahveyi ben alırım']] },
          { t: 'Uyuyacağım. Belki.', y: 0, cevap: [['sarp', 'uyu. birimiz uyusun']] },
          { t: 'Seni dinledim. Bu bana yeter.', y: 1, cevap: [['sarp', 'dikkat et. bunu yayında söylerim']] }] }],
        sonucMetni: { iyi: 'Sarp bir tren emojisi yolluyor. Sonra bir tane daha.', orta: 'Sarp “iyi geceler iki yüz on dört” yazıyor.', kotu: 'Sarp çevrimdışı oluyor.' } },
      choices: [
        { t: 'Sarp’la yazıştın.', to: 'c8', sonuc: 'iyi', guven: { sarp: +1 } },
        { t: 'Sarp’a iyi geceler dedin.', to: 'c8' }] },

    c8: { set: 'apartman', mood: 'safak', son: true, on: ['haydar', 'nurten'], lines: [
      [N, 'Cumartesi sabahı beş buçukta telefonun çalıyor. Nurten Abla. Sesi uykulu değil; hiç uyumamış.'],
      ['nurten', 'Aşağı in. Hemen. Ekin’in babası burada.'],
      [N, 'Merdivenleri ikişer ikişer iniyorsun. Danışmanın önündeki bekleme koltuğunda takım elbiseli, kır bıyıklı bir adam oturuyor. Kucağında ipli bir pasta kutusu.'],
      [N, 'Ceketi bayram ceketi; bir düğmesi başka renk iplikle dikilmiş. Gece üçten beri orada oturduğu, ceketin kırışığından belli.'],
      [N, 'Seni görünce ayağa kalkıyor. Kutuyu iki eliyle tutuyor, düşürmekten korkar gibi.'],
      [N, 'Kargodaki zarf aklına geliyor: “Baban bilmesin.” Adam hiçbir şeyi bilmeden gece üçten beri burada.', 'k2_baba_ekin'],
      ['haydar', 'Sen misin? Oda arkadaşı? Ekin nerede?']],
      gelecek: 'Pasta kutusunun üstünde kremayla yazılmış iki kelime var: “Doktor Ekin’e.” Adam cevap bekliyor.' }
  }
};
