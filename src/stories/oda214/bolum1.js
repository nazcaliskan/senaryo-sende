import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 1: "Yurtta İlk Gece"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/ODA214_KANON.md
// Eylül. Oyuncu Sivas'tan Kuzey Kampüs'e gelir, C Blok 214'e yerleşir, oda arkadaşı Ekin'le tanışır. Oryantasyonda Su, Barış,
// çocukluk arkadaşı Ilgaz ve Radyo Kuzey'in sesi Sarp. Fısıltı Kutusu açılır. Vizeden önceki gece 03:17'de hesap
// "214'te okumayan biri yatıyor" yazar, 04:12'de Ekin çantasını alıp gider.
// Mekânlar: apartman (C Blok girişi, danışma), oda (214), bahce (çimler, oryantasyon), kafe (kantin, akşam kafesi).
// Seslendirilmiş eski satırlar (public/ses/oda214) yerinde kaldıkça sesleri çalar; kelimesi kelimesine korunanlar onlar.
// Büyük kararlar: k1_madde_imza / k1_madde_sor / k1_madde_yalan (a2), k1_gece_durdur / k1_gece_birak / k1_gece_atki (a9).
// Küçük bayraklar (yalnızca bu bölümde): nurten_cay, ilgaz_sarildi / ilgaz_soguk / ilgaz_grup, sarp_flort / sarp_soru / sarp_kacti,
//   takip / sikayet / itiraf_yolladi, anne_*, defter_*, kafe_*, gece_*.
// Genişletme (2026-12): yalnızca tepki çipleri eklendi (a0, a3, a4b, a5c, a5d); satır metinleri ve sesler değişmedi.

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'o1_oda', ad: '214’e yerleş', alt: 'Yeni yurt, yeni oda arkadaşı ve üç maddelik bir anayasa. Üçüncü madde: sorma.',
      adimlar: [{ id: 'nurten', ad: 'Nurten Abla’yla tanış' }, { id: 'oda', ad: 'Odayı tanı' }, { id: 'saygi', ad: 'Ekin’in defterine saygı göster' },
        { id: 'grup', ad: 'Grubu vizeye hazırla' }], gerek: 3,
      odul: { guven: { ekin: +1 }, not: 'Ekin sana daha çok güveniyor · ipucu: sabah altıyı yirmi geçe taze simit bulan biri, gece uyumamıştır.' } }],
  nodes: {
    g1soguk: { set: 'oda', mood: 'gece', soguk: true, lines: [
      [N, 'Saat dördü on iki geçiyor. Karanlık bir yurt odasında biri, ses çıkarmamaya çalışarak çantasının fermuarını çekiyor.'],
      [N, 'Pencerenin önündeki kaktüse eğilip bir şey fısıldıyor, sonra kapıyı çok yavaş açıp çok yavaş kapatıyor.'],
      [N, 'Boşalan yatağın sahibini henüz tanımıyorsun. Bu geceden bir ay önce, eylülün ilk günü, elinde valizle yurdun kapısındasın.']],
      next: 'a0' },

    a0: { set: 'apartman', on: ['nurten'], bolum: 'Bölüm 1 · Yurtta İlk Gece', soru: 'Nurten Abla’ya ne diyeceksin?', lines: [
      [N, 'Olay şu: Sivas’tan İstanbul’a okumaya geldin. İktisat, birinci sınıf. On bir saat otobüs, tekerleği kırık bir valiz ve bir yurt odası.'],
      [N, 'Danışmada topuzuna kalem sokmuş bir kadın oturuyor. Önünde iki telefon, bir kayıt defteri, ince belli bardakta çay.'],
      ['nurten', 'Hoş geldin. Ben Nurten. Herkes Nurten Abla der. Sen de dersin. Kimliğin?'],
      ['nurten', 'Sivas. İktisat. Birinci sınıf. Annen dün iki kere aradı, bilgin olsun. Yemek yiyip yemediğini soracakmış. Daha gelmedin ama.'],
      [N, 'Defterde adını bulup yanına bir tik atıyor. Çekmeceden bir anahtar çıkarıyor.'],
      ['nurten', 'İki yüz on dört. İkinci kat, koridorun sonu, köşe oda. Penceresi bahçeye bakar. Yurdun en güzel odasıdır. Herkes ister.'],
      ['nurten', 'Oda arkadaşın Ekin. İkinci sınıf. Sessizdir. Gece geç gelir, sabah erken kalkar. Ya da tersi. Ben hangisi olduğunu hâlâ çözemedim.'],
      [N, 'Bunu derken gözü yandaki ekrana kayıyor: turnikenin giriş çıkış listesi. Bir satır sarı yanıyor. Nurten Abla ekranı, tamamen tesadüfen tabii, kendine çeviriyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Buyurun.', y: 1, cevap: 'Aferin. Kimliğini soranla kavga etmeyen çocuk iyi çocuktur.' }, { t: '(kimliği uzat)', y: 0 }] }, { satir: 6, secenekler: [{ t: 'Sessizi severim.', y: 1, cevap: 'Sevdiğini göreceğiz.' }, { t: '(anahtarı al)', y: 0 }] }],
      ipucu: 'Bu kadın yurdun bütün saatlerini biliyor. Onunla nasıl başladığın, ileride ne kadar anlatacağını belirler.',
      choices: [
        { t: 'Valizden memleket pestilini çıkar: “Çayınızın yanına, Sivas’tan.”', to: 'a1r', set: 'nurten_cay', guven: { nurten: +1 }, adim: 'o1_oda.nurten' },
        { t: '“Ya tersiyse? Ekin gece mi çalışıyor?”', to: 'a1r', set: 'nurten_soru', adim: 'o1_oda.nurten' },
        { t: 'Anahtarı al, teşekkür et, merdivene yürü.', to: 'a1r', set: 'nurten_sessiz' }] },

    a1r: { set: 'apartman', on: ['nurten'], lines: [
      [N, 'Nurten Abla pestili bir koklıyor. “On iki yıldır kimse bana pestil getirmedi” diyor. “Anneni artık ben ararım.” Topuzdaki kalemi çıkarıp bir şey not ediyor. Demek o kalem de yazıyormuş.', 'nurten_cay'],
      [N, 'Nurten Abla gözlüğünün üstünden sana bakıyor. “Ben sormam, yavrum” diyor. “Sen de sorma. Burada herkesin kendi saati var.”', 'nurten_soru'],
      [N, 'Nurten Abla başını sallıyor. “Bir şey olursa bana gelirsin” diyor. “Bir şey olmazsa da gel, çay var.”', 'nurten_sessiz']],
      next: 'a1' },

    a1: { set: 'oda', on: ['ekin'], lines: [
      [N, 'İkinci kat, koridorun sonu. 214’ün kartında tek isim var: Ekin. Yanı boş, senin yerin.'],
      [N, 'Kapı kilitli değil. İçeriden kısık bir radyo geliyor, yorgun bir erkek sesi: “Bu bir ders değil. Ama siz yine de not alın.”'],
      [N, 'Oda küçük: iki yatak, iki dolap, iki masa, tek pencere. Pencerenin önündeki yatak asker gibi toplanmış.'],
      [N, 'Pervazdaki saksıda, şapkasını yamuk takmış bir profesör gibi duran tombul bir kaktüs var. Saksının etiketi kısa ve net: “Profesör. Dokunma. Isırır.”'],
      [N, 'Masada gri kapüşonlu biri organik kimya kitabına eğilmiş. Kitabın kenarında üç renkli kalem dizili. Sen girince dönmüyor, önce kalemin kapağını kapatıyor.'],
      ['ekin', 'Sen yenisin. Ekin. Kapı açıktı çünkü anahtarımı kaybettim. Yarın yenisini alırım. Nurten Abla’ya söyleme ama.'],
      [N, 'Kapüşonu indiriyor. Gözleri yorgun, sanki hiç bitmeyen bir gece var içinde. Ama gülümsemesi hızlı ve sıcak.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Söylemem.', y: 1, cevap: 'İyi. Daha ilk günden ortağız.' }, { t: '(valizi bırak)', y: 0 }] }],
      next: 'a2' },

    a2: { set: 'oda', on: ['ekin'], soru: 'Anayasaya ne yapacaksın?', lines: [
      ['ekin', 'Pencere benim, kusura bakma. Geçen yıldan beri. Gece yarısı kalkıyorum, ışığa gerek yok, pencere yeter. Senin yatak kapının yanı. Kalorifer orada, kışın bana dua edersin.'],
      [N, 'Çekmeceden katlanmış bir A4 çıkarıyor. Başlık iddialı: “214 Anayasası.”'],
      ['ekin', 'Üç madde. Bir: Gece yarısı kalkarsam uyanma. Uyanırsan da uyuyor gibi yap. İki: Ben yokken Profesör’ü üç günde bir sula. Bir bardak, fazla değil. Üç: Masamdaki mavi deftere dokunma.'],
      [N, 'Masanın köşesinde gerçekten mavi bir defter var, kalın, lastikli. Ekin konuşurken gözü bir kere ona kayıyor, sonra hemen sana dönüyor.'],
      ['ekin', 'Senin de kuralın varsa yaz. Dördüncü maddeyi sana bırakıyorum. Demokrasi.'],
      [N, 'Valizin kırık tekerleği eşiğe takılmış. Ekin hiçbir şey sormadan kendi ayakkabısının bağcığını çıkarıp tekerleği bağlıyor. Sonra ellerini cebine sokuyor, hiçbir şey yapmamış gibi.'],
      [N, 'Anayasa elinde. Kafanda gece yarısı ve o mavi defter. Ekin kalemi uzatmış, bekliyor. Ne yapacaksın?']],
      ipucu: 'Bu kâğıt dolabın kapağında bütün yıl duracak. Altına ne yazdığını Ekin hiç unutmayacak.',
      choices: [
        { t: 'Kâğıdın altına imzanı at: “Anayasa kabul edilmiştir.”', to: 'a2b', set: 'k1_madde_imza', guven: { ekin: +1 },
          buyuk: 'Anayasayı olduğu gibi imzaladın. Ekin’in sırlarına karışmayacaktın.' },
        { t: '“Gece yarısı nereye gidiyorsun?”', to: 'a2b', set: 'k1_madde_sor',
          buyuk: 'Ekin’e daha ilk gün gece nereye gittiğini sordun.' },
        { t: 'Dördüncü maddeyi yaz: “Kimse kimseye yalan söylemeyecek.”', to: 'a2b', set: 'k1_madde_yalan', guven: { ekin: +1 },
          buyuk: 'Dördüncü maddeyi sen yazdın: kimse kimseye yalan söylemeyecek.' }] },

    a2b: { set: 'oda', on: ['ekin', 'annen'], soru: 'Annene ne diyeceksin?', lines: [
      [N, 'İmzanı atıyorsun. Ekin imzana bir süre bakıyor, taklit edilir mi diye hesaplar gibi. Sonra kâğıdı dolabın içine bantlıyor. “Resmî gazetede yayımlandı.”', 'k1_madde_imza'],
      [N, 'Ekin kalemi geri alıyor. “İşe” diyor, sonra duruyor. “Yani kütüphaneye. Gece açık bir salon var.” İkinci cümle birinciden uzun sürüyor. Kalemin kapağını kapatırken bir kere ıskalıyor.', 'k1_madde_sor'],
      [N, 'Ekin dördüncü maddeyi okuyor. Cümle kısa ama o uzun okuyor. “Güzel madde” diyor, kâğıdı dolaba yapıştırırken. “Zor madde.”', 'k1_madde_yalan'],
      [N, 'Telefonun çalıyor. Annen arıyor; arkadan tencere kapağının tıkırtısı geliyor.'],
      ['annen', 'Vardın mı? Varmışsın. Nurten Hanım söyledi. Çok tatlı bir kadın. Yemek yedin mi? Yemedin. Sesinden belli.'],
      [N, 'Valizin sol cebinde folyoya sarılmış bir paket, üstünde keçeli kalemle: “214 için.” Annen oda numarasını senden önce öğrenmiş.'],
      ['annen', 'Bak, sana yolluk koydum. Valizin sol cebinde. Kuru köfte. Bozulmaz. Oda arkadaşına da ver. Yalnız yemek olmaz, İstanbul’da insan yalnız kalır.'],
      [N, 'Kimyon, soğan, ev kokusu yayılıyor. Ekin sonunda sayfayı çeviriyor. Yanlış sayfayı.'],
      ['annen', 'Ver bakayım şu oda arkadaşını. Ver ver. Bir merhaba diyeceğim.']],
      ipucu: 'Ekin uzun zamandır bir annenin sesini duymamış gibi bakıyor.',
      choices: [
        { t: '“Anne, çok iyi biri. Kaktüsü bile var.” Telefonu sende tut.', to: 'a2c', set: 'anne_iyi' },
        { t: '“Anne, köfteyi kimseyle paylaşmadan bitireceğim, kapatıyorum.”', to: 'a2c', set: 'anne_sikayet' },
        { t: 'Telefonu Ekin’e uzat.', to: 'a2c', set: 'anne_ekin', guven: { ekin: +1 } }] },

    a2c: { set: 'oda', on: ['ekin'], lines: [
      [N, 'Ekin telefonu iki eliyle, ağır bir şey taşır gibi alıyor. “Merhaba teyze” diyor. Annen bir şey soruyor, Ekin gülümsüyor: “Yedim teyze. Evet. Yiyeceğim.” Telefonu sana geri verirken bir an gözlerini kırpmıyor.', 'anne_ekin'],
      [N, 'Kapattıktan sonra Ekin hiçbir şey demiyor. Akşam kuru köftenin yarısı masasında, bir peçetenin üstünde duruyor. Ekin onu yememiş, saklamış.', 'anne_ekin'],
      [N, 'Annene Profesör’ü anlatıyorsun. Ekin arkadan, sesini hiç alçaltmadan, “Profesör seni de sevdi” diyor. Annen bunu duyuyor ve bu cümlenin akşama kadar bütün akraba grubunda dolaşacağını şimdiden biliyorsun.', 'anne_iyi'],
      [N, 'Telefonu kapatıyorsun ve Ekin bir şey demiyor. Ama gece yatağına uzandığında kuru köfteden bir parçanın sessizce onun masasına geçtiğini görüyorsun. O sormadan almış, sen de sormuyorsun.', 'anne_sikayet'],
      [N, 'Ertesi sabah kampüste oryantasyon. Çimlerde kulüp standları, broşürler, şeker kâseleri ve nedense bir akvaryum. Ne alaka, kimse bilmiyor.']],
      next: 'a3' },

    a3: { set: 'bahce', on: ['su', 'baris', 'ilgaz'], soru: 'Ilgaz’a ne yapacaksın?', lines: [
      [N, 'Yanında dalgalı saçlı bir kız: bir elinde buzlu kahve, öbüründe telefon, ekranda kendi yüzü. Hem selfie çekiyor hem seninle konuşuyor, ikisinde de usta.'],
      ['su', 'İktisat mı? Gördüm, kayıt kâğıdın elinde. Ben de. Su. Ama bu gerçekten çok kritik: saçını bir de şöyle atarsan kadraja girersin, bütün bölüm bu hikâyeyi görecek.'],
      [N, 'Kadraja bir kafa giriyor: sarı bere, sarı telefon kılıfı, ağzında simit. Fotoğrafa girerken simidi ısırmayı bırakmıyor. Öncelikler.'],
      ['baris', 'Barış. İktisat. Birinci sınıf. Ama ruhen emekliyim. Bu hikâyeyi atarsan beni etiketleme, annem takip ediyor. Annem herkezi takip ediyor.'],
      [N, 'Kalabalığın içinden biri adını söylüyor, Sivas aksanıyla, son heceyi uzatarak. Bu şehirde adını böyle söyleyen tek bir kişi var.'],
      [N, 'Ilgaz. Çocukluk arkadaşın, mahalleden. Bir yılda biraz uzamış, saçı kısalmış. Elinde iki simit. Birini sana uzatıyor, dün ayrılmışsınız gibi.'],
      [N, 'Sol kaşının üstünde ince, yeni bir yara izi görüyorsun. Sekizinci sınıfta bisikletten düştüğünde dizinde kalan izin küçük kardeşi gibi. Baktığını fark edip eliyle kaşına dokunuyor, sonra vazgeçiyor.'],
      [N, 'Ilgaz’ın simidi hâlâ havada. Bir yıl önce memlekette ona bir şey söyleyecektin, söylemedin. Şimdi ne yapacaksın?']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Saçım iyi böyle.', y: 0, cevap: 'İyi ama kritik değil.' }, { t: '(poz ver)', y: 1, cevap: 'İşte bu! Üç yüz beğeni garanti.' }, { t: 'Fotoğraf sevmem.', y: -1, cevap: 'Herkes sever. Sadece bilmiyor.' }] }, { satir: 3, secenekler: [{ t: 'Ruhen emekli mi?', y: 1, ifade: 'gulumse', cevap: 'Emeklilik pilavla geçer. Bir gece gel.' }, { t: '(gül)', y: 0 }] }],
      ipucu: 'Ilgaz bir yıldır seni bekliyor gibi duruyor. İlk hareketin ona çok şey söyler.',
      choices: [
        { t: 'Simidi alma. Ona sarıl.', to: 'a4r', set: 'ilgaz_sarildi', guven: { ilgaz: +1 } },
        { t: 'Simidi al: “Göz kulak olmana gerek yok. Büyüdüm.”', to: 'a4r', set: 'ilgaz_soguk', guven: { ilgaz: -1 } },
        { t: '“Su, Barış, bu Ilgaz. Bizim mahallenin dahisi.”', to: 'a4r', set: 'ilgaz_grup', guven: { baris: +1 } }] },

    a4r: { set: 'bahce', on: ['sarp', 'ilgaz', 'su'], lines: [
      [N, 'Ilgaz kollarını nereye koyacağını bilemiyor, sonra simit poşeti hışırdayarak sarılıyor. Kokusu aynı: ucuz şampuan ve kâğıt. “Uzamışsın” diyor, kendisi uzamışken.', 'ilgaz_sarildi'],
      [N, '“Tamam” diyor Ilgaz, “büyüdün.” Simidi kendisi ısırıyor ama gitmiyor. Yanında, eskisi gibi yarım adım geride duruyor.', 'ilgaz_soguk'],
      [N, 'Barış Ilgaz’ın elini sıkıp bırakmıyor. “Dahi mi? Oda arkadaşım sensin galiba. D Blok, 108? Laptopun var mı? Benimki yandı. Ruhum gibi.” Ilgaz gülüyor, başına geleceklerden habersiz.', 'ilgaz_grup']],
      next: 'a4' },

    a4: { set: 'bahce', on: ['sarp', 'ilgaz', 'su'], lines: [
      [N, 'Hoparlör cızırdıyor ve o ses geliyor: dün gece Ekin’in radyosundaki yorgun ses. Ama şimdi uyanık ve gülüyor.'],
      ['sarp', 'Kuzey Kampüs’e hoş geldiniz. Ben Sarp. Radyo Kuzey, doksan sekiz nokta dört. Gece yarısından sonra ders anlatırım. Ders değil. Ama siz yine de not alın.'],
      [N, 'Ön sıra çığlık atıyor, gerçekten. Sahnede lacivert ceketli, kolları sıvalı uzun boylu biri. Mikrofonu kahve bardağı gibi tutuyor.'],
      [N, 'Sahneden inince doğru radyo standına geliyor, tam önündeki masaya. Masada bir kahve kavanozu ve bir kayıt listesi.'],
      ['sarp', 'Radyoya gönüllü lazım. Ses güzel olmasa da olur. Merak güzel olsun yeter. İsim, bölüm, yurt odası.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Not aldım.', y: 1, cevap: 'İlk öğrencim. Gece yarısı yoklama var.' }, { t: '(alkışla)', y: 0 }] }],
      next: 'a4b' },

    a4b: { set: 'bahce', on: ['sarp', 'ilgaz', 'su'], soru: 'Sarp’a ne diyeceksin?', lines: [
      [N, 'Adını, bölümünü, sonra oda numaranı yazıyorsun: iki, bir, dört.'],
      [N, 'Sarp kâğıda bakıyor ve gülümsemesi bir saniye donuyor. Kesilen bir kayıt gibi.'],
      ['sarp', 'İki yüz on dört. Köşe oda. Pencere bahçeye bakar. Oda arkadaşın Ekin, değil mi?'],
      [N, 'Ekin’in adını söylerken sesi alçalıyor, radyodaki gece sesine dönüyor.'],
      ['sarp', 'Ekin’e söyle, Sarp selam söyledi. Bir de... Söyle işte. O anlar.'],
      [N, 'Ilgaz arkanda bir adım öne çıkıyor, bir şey demeden duruyor. Su’nun telefonu sessizce Sarp’a dönmüş, kaydediyor.'],
      [N, 'Sarp sana bakıyor. Bir soru sormanı bekliyor. Ya da hiç sormamanı. Ne yapacaksın?']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Söylerim.', y: 1, cevap: 'Sağ ol. Yüksek sesle değil ama.' }, { t: '(kâğıda bak)', y: 0 }] }],
      ipucu: 'Sarp Ekin’i senin bilmediğin bir yerden tanıyor.',
      choices: [
        { t: 'Gülümse: “Selam taşırım ama ücreti var. Bir kahve.”', to: 'a5', set: 'sarp_flort', guven: { sarp: +1 } },
        { t: '“Ekin’i nereden tanıyorsun? Neyi anlar?”', to: 'a5', set: 'sarp_soru' },
        { t: 'Kâğıdı bırak, Ilgaz’ın koluna gir: “Gidelim, karnım aç.”', to: 'a5', set: 'sarp_kacti', guven: { ilgaz: +1, sarp: -1 } }] },

    a5: { set: 'kafe', on: ['su', 'baris', 'ilgaz'], lines: [
      [N, 'Sarp güldüğünde gözlerinin kenarı kırışıyor. “Pahalı bir postacısın” diyor, kayıt listesinin köşesini yırtıp bir telefon numarası yazıyor ve altına ekliyor: “Kahve borcu. S.”', 'sarp_flort'],
      [N, 'Sarp bir an susuyor. “Geçen yıl aynı dersi aldık. İkimiz de sınıftaki en yorgun insandık. O beni geçti” diyor. Gülüyor ama cümlenin sonu gülmüyor. “Selamı söyle yeter.”', 'sarp_soru'],
      [N, 'Ilgaz’ın koluna giriyorsun. Önce şaşırıyor, sonra kolunu biraz kaldırıp seninkinin rahat oturmasını sağlıyor. Arkanızdan Sarp’ın sesi geliyor: “Kahveyi radyoda veriyoruz, bilgin olsun.”', 'sarp_kacti'],
      [N, 'Öğlen kantindesiniz: sen, Su, Barış ve Ilgaz. Uzun masanın ortasında sahipsiz bir tepsi patates var, herkes oradan yiyor.'],
      [N, 'Ilgaz laptopunu açmış. Barış ekrana eğiliyor: “Kanka bi dakka verir misin? Kayıt şifremi değiştireceğim. Barış sözü, hemen veririm.”'],
      [N, 'Barış iki parmakla ama çok hızlı yazıyor, ekranı geri çeviriyor. Ilgaz bir şey fark etmiyor. Sen ise bir an siyah bir profil fotoğrafı görüyorsun. Sonra pencere kapanıyor.'],
      [N, 'Önce Su’nun telefonu titriyor, sonra Barış’ınki, sonra seninki, sonra kantindeki bütün masalar. Bir köşeden kahkaha, öbüründen “Ne bu ya?”']],
      next: 'a5c' },

    a5c: { set: 'kafe', on: ['su', 'baris', 'ilgaz'], soru: 'Fısıltı Kutusu’na ne yapacaksın?', lines: [
      [N, 'Yeni bir hesap açılmış. Profil fotoğrafı simsiyah, adı Fısıltı Kutusu. Biyografide tek cümle: “Kuzey Kampüs. Sırlarınızı bize yazın. Kimse bilmeyecek.”'],
      [N, 'İlk gönderi siyah üstüne beyaz: “Herkez bir şey saklıyor. Biz sadece soruyoruz: sen neyi?” Yazım hatası da cabası.'],
      ['su', 'Bu gerçekten çok kritik. Yüz kişi takip etmiş bile. Bak, iki yüz. Bir saatte bütün kampüs burada olur.'],
      ['baris', 'Herkez. Zeki adam. Ya da kadın. Ya da yapay zekâ. Bence bir hoca. Bence Gülay Hoca. İntikam alıyor.'],
      ['ilgaz', 'Bunlar hep böyle başlar. Önce şaka, sonra birinin hayatı. Ben takip etmem.'],
      [N, 'Su çoktan takip etmiş. Barış takip etmiş, bırakmış, yine takip etmiş. Herkes sana bakıyor. Ekranda “Takip et” düğmesi ısrarla yanıyor.'],
      [N, 'Altta küçük bir zarf simgesi yanıp sönüyor: “Bize yaz.” Ne yapacaksın?']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Bir saat bile sürmez.', y: 1, cevap: 'Değil mi? Ben de diyorum.' }, { t: '(telefona bak)', y: 0 }] }, { satir: 3, secenekler: [{ t: 'Yapay zekâ mı?', y: 0, cevap: 'Ya da bir hoca. Bilemezsin kanka.' }, { t: '(gül)', y: 1 }] }],
      ipucu: 'Bu hesap ileride senin hakkında da yazacak. Şimdi ona ne verdiğini hatırlayacak.',
      choices: [
        { t: 'Takip et. Ne olacağını görmek istiyorsun.', to: 'a5br', set: 'takip', guven: { su: +1 } },
        { t: 'Hesabı şikâyet et ve Ilgaz’a dön: “Haklısın.”', to: 'a5br', set: 'sikayet', guven: { ilgaz: +1 } },
        { t: 'Şaka bir itiraf yolla: “Kantinin patatesi dondurulmuş.”', to: 'a5br', set: 'itiraf_yolladi', guven: { baris: +1 } }] },

    a5br: { set: 'apartman', mood: 'gece', on: ['nurten'], lines: [
      [N, 'Takip ediyorsun. Su sana bir kalp atıyor. Ilgaz laptopundan başını kaldırmıyor ama klavyedeki parmakları bir an duruyor.', 'takip'],
      [N, 'Şikâyet ediyorsun. Ekranda kibar bir teşekkür çıkıyor, o kadar. Ilgaz tek kelime etmeden son patatesi sana doğru itiyor. Su gözlerini deviriyor.', 'sikayet'],
      [N, 'Mesajı yolluyorsun, bir saniyede “görüldü” oluyor. Tam o anda Barış telefonuna bakıp kıkırdıyor. Bir saat sonra gönderi düşüyor: “Kantinin patatesi dondurulmuş. Kaynak: güvenilir.”', 'itiraf_yolladi']],
      next: 'a5b' },

    a5b: { set: 'apartman', mood: 'gece', on: ['nurten'], lines: [
      [N, 'Nurten Abla danışmada, önünde ayva dilimleri ve silgiyle hırpalanmış bir bulmaca. Seni görünce kalemi kaldırıyor. Yardım lazım belli ki.'],
      ['nurten', 'Gel bakayım. Altı harf. Gizli olan, saklanan. İlk harfi M.'],
      [N, 'Sen düşünürken o yazıyor: mahrem. Sonra siliyor. “Sığmadı” diyor. “Hiçbir şey ilk yazdığın yere sığmaz.”'],
      [N, 'Ayva tabağını cama itiyor, bir dilim alıyorsun. Nurten Abla bir yandan turnike listesini izliyor, bir isim gelince akışı durduruyor.'],
      ['nurten', 'Senin oda arkadaşın var ya. Ekin. Geçen yıl da buradaydı. Bu yurtta en geç çıkan, en erken dönen kim, bilir misin?']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Mahrem mi?', y: 1, cevap: 'Aferin. Ama sığmadı işte.' }, { t: '(omuz silk)', y: 0 }] }],
      next: 'a5d' },

    a5d: { set: 'apartman', mood: 'gece', on: ['nurten'], lines: [
      [N, 'Başını iki yana sallıyorsun. Nurten Abla gözlüğünü çıkarıp hırkasının ucuyla siliyor.'],
      ['nurten', 'Gece on ikiye beş kala çıkar. Sabah altıyı yirmi geçe girer. Her gün. Bayramda bile. Girdiğinde üstü ekmek kokar. Sıcak ekmek. Ben sormam. Ekmek kokan bir çocuğa kötü bir şey olmaz diye düşünürüm.'],
      [N, 'Bi dakka. Ekin sana “gece yarısı kalkıyorum, kütüphaneye” demişti. Kütüphaneden sıcak ekmek kokusuyla mı dönülür abi?'],
      ['nurten', 'Kapı on ikide kapanır dedim sana. Ekin’e de dedim. Ama bazen kapı, kapanmasını gerçekten isteyen birine kapanmalı. Ötekilere aralık kalır.'],
      [N, 'Kendi kendine konuşur gibi. Sonra bir ayva dilimi daha uzatıyor: “Ekin’e de götür. Bu saatte ya uyanıktır ya hiç uyumamıştır.”'],
      [N, 'Merdiveni çıkıyorsun. Koridorda bütün kapılar kapalı, yalnızca 214’ün altından masa lambasının ışığı sızıyor.'],
      [N, 'Ekin masasında, kapüşonu başında. Ayvayı görünce “Nurten Abla” diyor, soru sormadan. Alıyor, yemiyor, mavi defterin yanına koyuyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Kütüphane değil mi?', y: 1, cevap: 'Ben bilmem. Ben saate bakarım.' }, { t: '(ayvayı al)', y: 0 }] }],
      next: 'g1ara' },

    g1ara: { set: 'oda', lines: [
      [N, 'Pazar sabahı uyandığında Ekin’in yatağı çoktan toplanmış. Nereye gittiğini söylememiş, sen de sormamışsın.'],
      [N, 'Oda bir saatliğine senin. Anayasada sormak yasak; bakmakla ilgili bir madde yok.']],
      ipucu: 'Bu odada iki kişi yaşıyor ama biri izini siliyor. Silemediği yerlere bak.',
      oyun: { tur: 'ara', soru: 'Ekin’in köşesi sana ne anlatıyor?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'pervaz', ad: 'Balkon korkuluğu', t: 'Korkuluğa beyaz bir önlük asılmış, kurusun diye. Cebinden bir tutam toz dökülüyor. Parmağını sürüyorsun: un.' },
          { yer: 'perde', ad: 'Kapının kenarı', t: 'Kapının kenarında, dolabın gölgesinde bir çift iş ayakkabısı duruyor. Kaymaz taban, beyaz, burnunda kurumuş bir hamur lekesi.' },
          { yer: 'cezve', ad: 'Kapı eşiği', t: 'Eşiğin dibinden yasak ısıtıcının kablosu geçiyor, dolabın arkasına itilmiş. Fişin üstünde bir şerit un.' },
          { yer: 'pencere', ad: 'Balkon kapısının camı', bos: true, t: 'Camın ardında, karşı blokta biri balkona çamaşır asmış. Rüzgâr bir çorabı alıp götürüyor.' },
          { yer: 'sehpa', ad: 'Balkon döşemesi', bos: true, t: 'Balkonda, bir tabağın içinde senin pestilin. Ekin bir dilim almış, yerine bir not koymuş: “Teşekkürler.”' },
          { yer: 'hali', ad: 'Kırmızı karo', bos: true, t: 'Kırmızı karoların üstünde senin çorabın. Yurdun ilk haftası böyle geçiyor.' }],
        sonucMetni: { tamam: 'Un, iş ayakkabısı, unlu bir fiş. Ekin gece bir yerde çalışıyor. Ama sormak yasak.', eksik: 'Kapıda anahtar sesi geliyor. Ekin dönüyor, sen de çok masum bir yüzle pestil yiyorsun.' } },
      choices: [
        { t: 'Ekin’in köşesini tanıdın.', to: 'g1ilgaz', sonuc: 'tamam', adim: 'o1_oda.oda' },
        { t: 'Odaya göz attın.', to: 'g1ilgaz' }] },

    g1ilgaz: { set: 'bahce', on: ['ilgaz'], soru: 'Ilgaz annesine ne yazsın?', lines: [
      [N, 'Pazar öğleden sonra kampüs çimlerindesiniz. Ilgaz elinde iki simitle geliyor, birini sormadan uzatıyor.'],
      ['ilgaz', 'Annen aradı. Senin annen değil, benim annem. Senin annen benim annemi aramış, benim annem beni.'],
      [N, '“Ne istiyorlar?” diyorsun.'],
      ['ilgaz', 'Yemek yiyor mu, üşüyor mu, oda arkadaşı nasıl. Göz kulak ol dediler. Ben de göz kulak oluyorum.'],
      [N, '“Kaktüsü var” diyorsun. “Adı Profesör. Bir de üç maddelik anayasası.”'],
      ['ilgaz', 'Anayasa mı? Bizim mahallede anayasa yoktu. Bir tek Nazmi Amca’nın bakkal defteri vardı.'],
      [N, 'Bir an susuyorsunuz. Çimlerde biri gitar çalıyor, hep aynı üç akorla.'],
      ['ilgaz', 'Neyse. Annene ne diyeyim? İyi mi diyeyim, çok iyi mi?']],
      ipucu: 'Ilgaz’ın annesine yazdığı cümle aslında sana yazılıyor.',
      choices: [
        { t: '“De ki çok iyi. Ve sen de iyisin. Bunu da söyle.”', to: 'g1ilgaz2', set: 'g1_ilgaz_anne', guven: { ilgaz: +1 } },
        { t: '“De ki burada da kar yağıyor. Yalan ama güzel.”', to: 'g1ilgaz2', set: 'g1_ilgaz_sivas' },
        { t: 'Bir şey deme. Simidinin yarısını Ilgaz’a ver.', to: 'g1ilgaz2', set: 'g1_ilgaz_sus' }] },

    g1ilgaz2: { set: 'bahce', on: ['ilgaz'], lines: [
      ['ilgaz', 'Ben de mi iyiyim? Tamam. İkimiz de iyiyiz. Annem buna inanmaz ama.', 'g1_ilgaz_anne'],
      [N, 'Ilgaz telefonunu çıkarıp yazıyor: “İyi. Ben de iyiyim.” Gönder. Sonra telefonu ters çeviriyor, utanmış gibi.', 'g1_ilgaz_anne'],
      ['ilgaz', 'Kar mı? Eylülde mi? Annem inanır ama. Annem bizim her şeyimize inanır.', 'g1_ilgaz_sivas'],
      [N, 'Ilgaz simidi alıyor, bir şey demiyor. Mahallede de böyleydi: bir simit, bir sessizlik, yeterdi.', 'g1_ilgaz_sus'],
      [N, 'Haftalar akıp gidiyor, eylül ekime dönüyor. Çimler sararıyor, sabahlar soğuyor.'],
      [N, 'Fısıltı Kutusu her gece bir şey yazıyor: hangi hoca hep aynı gömlekle geliyor, hangi çift aynı gün iki ayrı kişiyle görülmüş. Takipçi altı bini geçiyor. Gönderiler hep gece, hep aynı saatte.'],
      [N, '214’te Ekin’le bir düzeniniz oluyor. Sen kalktığında onun yatağı çoktan toplanmış. Akşam yediyle on bir arası ise küçük ama gerçek bir oda arkadaşlığı var.'],
      [N, 'Ekin dolabın arkasına sakladığı yasak ısıtıcıda çay demliyor. Seninkine bir şeker atıyor. Bir kere sordu, bir daha hiç sormadı.'],
      [N, 'Bir akşam Ekin’in telefonu çalıyor, koridora çıkıyor, kapı aralık kalıyor. “İyiyim anne. Dersler iyi. Burs yattı, para yolladım, baksana.” Döndüğünde gözleri kuru ama burnunun ucu kızarmış.']],
      next: 'g1grup' },

    g1grup: { set: 'oda', mood: 'gece', lines: [
      [N, 'Vizeden bir hafta önce, saat on bir. Telefon titriyor. Su’nun kurduğu grubun adı hâlâ aynı: “İktisat’ın Kayıp Çocukları.”']],
      ipucu: 'Gruptaki herkes vizeden korkuyor ama kimse söylemiyor. Sen söylersen herkes söyler.',
      oyun: { tur: 'sohbet', kim: 'su', soru: 'Vizeden önce grup uyanık.', akis: [
        ['baris', 'arz eğrisi neydi ya. sağa mı kayıyordu sola mı'],
        ['su', 'sağa. fiyat artınca. sanırım'],
        ['ilgaz', 'su yanlış. ama tatlı yanlış'],
        { secenek: [
          { t: 'Talep artınca sağa kayıyor. Bence.', y: 1, cevap: [['ilgaz', 'doğru'], ['baris', 'tamam ezberledim. unuttum']] },
          { t: 'Ben de bilmiyorum.', y: 0, cevap: [['baris', 'güzel. birlikte kalırız']] },
          { t: 'Gülay Hoca bizi yakacak.', y: -1, cevap: [['su', 'yakmaz. not kırar'], ['baris', 'aynı şey']] }] },
        ['su', 'cumartesi sabah kantinde çalışalım mı. ben erken kalkarım'],
        ['baris', 'su erken kalkıyor mu. kaçta'],
        ['su', 'beş. rutinim var'],
        { secenek: [
          { t: 'Beşte nereye gidiyorsun?', y: 0, cevap: [['su', 'pilates'], ['su', 'yani yürüyüş. yani karışık']] },
          { t: 'Buluşalım. Ekin’i de getiririm.', y: 1, cevap: [['su', 'ekin gelmez ki'], ['su', 'yani gelir belki. bilmiyorum']] },
          { t: 'Uyuyacağım. Rutinim bu.', y: -1, cevap: [['baris', 'en iyi rutin']] }] },
        ['baris', 'herkes yatsın. fısıltı kutusu yakında büyük bir şey atacakmış diyorlar'],
        { secenek: [
          { t: 'Kim diyor?', y: 0, cevap: [['baris', 'herkes'], ['baris', 'yani ben duydum. birinden']] },
          { t: 'İyi geceler herkese.', y: 1, cevap: [['ilgaz', 'iyi geceler'], ['su', 'iyi geceler']] }] }],
        sonucMetni: { iyi: 'Grup susuyor. Bu grubun sustuğu ilk gece.', orta: 'Barış bir pilav fotoğrafı atıyor. Saat on bir buçuk.', kotu: 'Grubu sessize alıyorsun. Bildirimler yine de yanıp sönüyor.' } },
      choices: [
        { t: 'Grubu vizeye hazırladın.', to: 'a6', sonuc: 'iyi', adim: 'o1_oda.grup' },
        { t: 'Grupla biraz yazıştın.', to: 'a6' }] },

    a6: { set: 'oda', mood: 'gece', on: ['ekin'], soru: 'Defteri görünce ne yapacaksın?', lines: [
      [N, 'Ekim sonunun ilk soğuk gecesi. Ekin masasında mavi defteri açmış, hesap makinesiyle sütun sütun rakam yazıyor.'],
      [N, 'Çay alırken arkasından geçiyorsun, sayfa gözüne çarpıyor. Bir sütunun başında “Yıldız”, altında tarihler ve her ay aynı rakam. En altta kalın kalemle: “Dokunulmadı.”'],
      [N, 'Ekin defteri kapatmıyor. Avucuyla rakamları örtüyor, sana değil çaydanlığa bakıyor.'],
      ['ekin', 'Üçüncü madde.'],
      [N, 'Sesi sert değil, yorgun. Radyoda Sarp bir dinleyici mesajı okuyor: “Birine bir şey söylemek istiyorum ama söylersem her şey değişecek.”'],
      [N, 'Ekin radyoyu kapatıyor. İlk kez. Eli defterin üstünde. Ne yapacaksın?']],
      ipucu: 'Bir defterin içinde birinin bütün yılı yazılı. Ona nasıl baktığını Ekin unutmaz.',
      choices: [
        { t: '“Yıldız kim? Dokunulmayan ne?”', to: 'a7r', set: 'defter_gordu' },
        { t: 'Hiçbir şey görmemiş gibi çayını doldur, Ekin’inkini de.', to: 'a7r', set: 'gormezden', guven: { ekin: +1 }, adim: 'o1_oda.saygi' },
        { t: 'Kendi sırrını anlat: “Ben de bir şey saklıyorum. Bölümümü annem seçti.”', to: 'a7r', set: 'sir_paylasti', guven: { ekin: +1 }, adim: 'o1_oda.saygi' }] },

    a7r: { set: 'kafe', mood: 'gece', on: ['ilgaz'], lines: [
      [N, 'Ekin elini defterden çekmiyor. “Yıldız bir vakıf” diyor, “Bir hayırsever. Bir burs.” Sonra defteri kapatıp lastiğini takıyor: “Dokunulmayan da benim gururum.” Gülüyor, ama şaka mı değil mi, anlayamıyorsun.', 'defter_gordu'],
      [N, 'İki bardağı dolduruyorsun ve Ekin’inkini masasına, defterin yanına, ona hiç değmeden koyuyorsun. Ekin bardağa bakıp “Teşekkürler” diyor. Bu kelimeyi senden duyduğun en uzun hâliyle söylüyor.', 'gormezden'],
      [N, 'Ekin defteri kapatıyor. “Annen mi?” diye soruyor, sen başını sallıyorsun. Bir süre susuyor, sonra “Benimki seçmedi” diyor, “Benimki sadece inandı. Bazen o daha ağır.”', 'sir_paylasti']],
      next: 'a7' },

    a7: { set: 'kafe', mood: 'gece', on: ['ilgaz'], lines: [
      [N, 'Ertesi akşam, vizeden üç gün önce, kampüsün dışındaki küçük kafedesin. Karşında Ilgaz. Ona iktisat anlatıyorsun, o anlamadığını belli etmemek için durmadan soru soruyor. Aranızda iki çay ve bir dilim havuçlu kek.'],
      ['ilgaz', 'Yani fiyat artınca talep düşüyor. Ama bu kek pahalandı ve ben hâlâ istiyorum. Demek ki ben iktisada aykırıyım.'],
      [N, 'Keki kesip havucun en çok olduğu köşeyi senin tarafına itiyor. Çocukken de simidin susamlı tarafını hep sana verirdi.'],
      ['ilgaz', 'Barış benim laptopumda yaşıyor artık. Kendi bilgisayarı yanmış. Gece üçte pilav yapıyor, gece üç buçukta benim klavyemde bir şeyler yazıyor. Sabah bakıyorum, tuşlarda pirinç.'],
      [N, 'Kapı açılıyor, soğukla birlikte tanıdık bir ses giriyor. Lacivert ceket: Sarp, yanında iki radyocu.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Aykırısın, kesin.', y: 1, cevap: 'Biliyordum. Gülay Hoca’ya söyleme.' }, { t: '(gül)', y: 0 }] }],
      next: 'a7b' },

    a7b: { set: 'kafe', mood: 'gece', on: ['ilgaz', 'sarp'], soru: 'Kiminle kalacaksın?', lines: [
      ['sarp', 'İki yüz on dört. Vize mi çalışılıyor? İstatistik değilse yardım edebilirim. İstatistikse kaçarım.'],
      [N, 'Kendi şakasına gülüyor ama kısa kesiyor. Ilgaz’a bakıyor, Ilgaz ona. Birbirlerine adlarını sormuyorlar. O da bir cevap.'],
      ['sarp', 'Ekin nasıl? Selamımı söyledin mi? Bir haftadır radyoya mesaj atmıyor. Eskiden her gece atardı. Hep aynı şarkıyı isterdi.'],
      [N, 'Ilgaz masanın altında bacağını sallıyor, sınav öncesi hep yapardı. Bacağı senin ayakkabına değiyor ve çekmiyor.'],
      [N, 'Sarp cebinden boş bir kâğıt bardak çıkarıyor, üstünde keçeli kalemle “214”. “Kahve borcunu unutma diye” diyor. “İstediğin zaman radyoya gel.”'],
      [N, 'Masada bir kek, iki çatal, bir boş bardak. İki ayrı kişinin bıraktığı iki ayrı şey. Ne yapacaksın?']],
      ipucu: 'İkisi de bu masadan bir cevapla kalkmak istiyor.',
      choices: [
        { t: 'Kekin son çatalını Ilgaz’a uzat: “Sen kal. Sarp, sonra konuşuruz.”', to: 'a8', set: 'kafe_ilgaz', guven: { ilgaz: +1 } },
        { t: 'Bardağı al: “Yarın radyodayım. Kahveyi sen yapacaksın.”', to: 'a8', set: 'kafe_sarp', guven: { sarp: +1 } },
        { t: 'İkisine de: “Vize üç gün sonra. İkiniz de beni rahat bırakın.”', to: 'a8', set: 'kafe_ders' }] },

    a8: { set: 'oda', mood: 'gece', on: ['ekin'], sure: 10, soru: 'Ekin’e ne diyeceksin?', lines: [
      [N, 'Ilgaz çatalı alıyor. Sarp başını sallıyor, “Anlaşıldı” deyip gidiyor. Ilgaz yolda hiç konuşmuyor, ama kapıda atkısını boynuna sarıyor: “Soğuk.”', 'kafe_ilgaz'],
      [N, 'Bardağı alıyorsun. Sarp gülüp masasına dönüyor, Ilgaz keki bitirmiyor. Kapıda “İyi geceler” diyor. Bir yıldır duyduğun en resmî iyi geceler.', 'kafe_sarp'],
      [N, 'İkisi de susuyor. Önce Sarp gidiyor, sonra Ilgaz. Garson masayı topluyor. Kâğıt bardak çöpe giderken üstündeki 214 bir an parlıyor.', 'kafe_ders'],
      [N, 'Vizeden önceki gece. Saat yarımı çoktan geçmiş. Masada arz eğrileri, talep eğrileri ve senin kadar yorgun, soğumuş bir çay.'],
      [N, 'Her gece yarısı çıkan Ekin bu gece çıkmadı. On birde yattı, yüzü duvara dönük. Nefesi uyuyan birinin nefesi değil.'],
      [N, 'Yastığının altında telefon titriyor. Aynı anda Ekin’inki de. Karanlıkta iki küçük mavi ışık.'],
      [N, 'Saat 03:17. Bildirim Fısıltı Kutusu’ndan.'],
      [N, '“Kuzey Yurtları. C Blok. 214. Orada okumayan biri yatıyor. Hem de bizim paramızla. Herkez biliyor mu? Biz söylemiş olalım.”'],
      [N, 'Öbür yatakta Ekin’in ekranı sönmüyor. Gözünü kırpmadan bakıyor. Sonra doğrulup yatağın kenarına oturuyor, çıplak ayakları soğuk parkede.'],
      [N, 'İkiniz de öbürünün uyanık olduğunu biliyorsunuz. Ne yapacaksın?']],
      ipucu: 'Gece üçte söylenen bir cümle, sabah söylenenden daha uzun hatırlanır.',
      choices: [
        { t: 'Doğrul: “Ekin. Bu sen misin?”', to: 'a9', set: 'gece_sordu' },
        { t: '“Kim yazarsa yazsın. Ben buradayım. Hiçbir şey sormuyorum.”', to: 'a9', set: 'gece_yaninda', guven: { ekin: +1 } },
        { t: 'Gözlerini kapat. Uyuyor gibi yap. Birinci madde.', to: 'a9', set: 'gece_uyudu', varsayilan: true }] },

    a9: { set: 'oda', mood: 'gece', on: ['ekin'], soru: 'Ekin kapıda. Ne yapacaksın?', lines: [
      [N, 'Ekin bir süre cevap vermiyor. Sonra “Uyu” diyor, “Sabah sınavın var. Sabah anlatırım.” Sesi o kadar düz ki yalan söyleyip söylemediğini anlayamıyorsun.', 'gece_sordu'],
      [N, 'Ekin sana dönüyor. Karanlıkta yüzü görünmüyor ama sesinde bir şey çatlıyor. “Biliyorum” diyor, “Sen sormuyorsun. O yüzden sana anlatmak istiyorum. Ama bu gece değil.”', 'gece_yaninda'],
      [N, 'Gözlerini kapatıyorsun, birinci madde. Göz kapaklarının arkasında ekranın mavisi bir süre daha yanıyor. Ekin’in nefesini dinliyorsun, sonra o nefes ayağa kalkıyor.', 'gece_uyudu'],
      [N, '04:12. Telefonun ekranı bir kez daha yanıyor ve o ışıkta Ekin’i görüyorsun.'],
      [N, 'Giyinmiş: gri kapüşonlu, kot, spor ayakkabı. Bir ayakkabının bağcığı yok. O bağcık şu an senin valizini tutuyor.'],
      [N, 'Sırt çantasına bir kazak, bir şarj aleti, bir diş fırçası koyuyor. Mavi defteri koymuyor.'],
      ['ekin', 'Üç günde bir. Bir bardak. Fazla değil. Sana iyi bakacak.'],
      [N, 'Kapı kolu elinde. Arkasına dönmeden duruyor.'],
      ['ekin', 'Uyanık olduğunu biliyorum. Bu sefer birinci maddeyi bozabilirsin.']],
      ipucu: 'Gitmek isteyen birini durduramayabilirsin. Ama yanına ne verdiğini unutmaz.',
      choices: [
        { t: 'Kalk, kapının önüne geç: “Gitme. Ne olursa olsun, burada çözeriz.”', to: 'a10', set: 'k1_gece_durdur',
          buyuk: 'Ekin’in önüne geçtin. Gitmesini istemediğini bildi.' },
        { t: '“Dön ama. Profesör’ü sonsuza kadar sulayamam.”', to: 'a10', set: 'k1_gece_birak', guven: { ekin: +1 },
          buyuk: 'Ekin’i durdurmadın. Dönmesini bekleyeceğini söyledin.' },
        { t: 'Kalk, boynundaki atkıyı çıkar, eline tutuştur.', to: 'a10', set: 'k1_gece_atki', guven: { ekin: +1 },
          buyuk: 'Ekin senin atkınla gitti.' }] },

    a10: { set: 'oda', mood: 'safak', son: true, lines: [
      [N, 'Kapının önüne geçiyorsun. Ekin sana uzun uzun bakıyor, sonra elini omzuna koyup seni hiç güç kullanmadan, çok yavaşça kenara çekiyor. “Burada çözülmüyor” diyor ve gidiyor.', 'k1_gece_durdur'],
      [N, 'Ekin karanlıkta burnundan kısa bir gülüşle gülüyor. “Döneceğim” demiyor, “Sulayacaksın” diyor. Sonra kapıyı arkasından hiç ses çıkarmadan kapatıyor.', 'k1_gece_birak'],
      [N, 'Ekin önce elindekine, sonra sana bakıyor. Bir şey söyleyecek gibi oluyor, söylemiyor. Onu çantasına koymuyor, avucunda sıkarak çıkıyor ve kapı yavaşça kapanıyor.', 'k1_gece_atki'],
      [N, 'Koridorda adımlar, merdivende adımlar. Aşağıda turnikenin kısa bip sesi. Sonra hiçbir şey.'],
      [N, 'Ne zaman uyuduğunu bilmiyorsun. Uyandığında oda gri ve soğuk. Sabah ışığı doğrudan Ekin’in boş yatağına düşüyor.'],
      [N, 'Ekin’i arıyorsun. Bir, iki. “Aradığınız numaraya şu anda ulaşılamıyor.” Sinir bozucu bir sakinlikle.'],
      [N, 'Aynadaki sarı notta Ekin’in eğik el yazısı: “Profesör’ü sula. Kimseye söyleme. Defterime dokunma. Sınavında başarılar. E.”'],
      [N, 'Kimseye söyleme, ama neyi? Notun altında bastırılmış bir kalem izi var, yazılıp vazgeçilmiş bir kelime. Işığa tutunca okunuyor: “Özür.”'],
      [N, 'Grup ayakta. Su: “Fısıltı’yı gördünüz mü?! 214! Senin oda!” Barış: “Ben uyuyordum, kim okumuyor, ben de okumuyorum.” Ilgaz: “İyi misin? Arıyorum.”'],
      [N, 'Dokuzda vizen var, Gülay Hoca mazeret kabul etmiyor. Saat sekiz kırk. Ekin’in yastığında gri kapüşonlusundan kalma tek bir iplik.'],
      [N, 'Bi dakka. Profesör’ün saksısında, toprağa yarı gömülü katlanmış bir kâğıt. Dün gece orada değildi.']],
      delil: 'not_ayna',
      gelecek: 'Saksıdaki kâğıtta Ekin’in el yazısı var. İlk cümlesi: “Babam gelirse...”' }
  }
};
