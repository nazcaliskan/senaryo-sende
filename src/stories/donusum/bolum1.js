import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 1: "Kat Malikleri Kurulu"
// Kanon ve karar omurgası: docs/DONUSUM_KANON.md. Mekânlar: ev, apartman, bahce, sokak.
// Büyük kararlar (sonraki bölümler okur):
//   k1_niyet_imza / k1_niyet_ret      Toplantıda niyet kâğıdını imzalamak
//   k1_gece_dinle / k1_gece_cik       Gece yarısı Tuncay Bey ile Baran'ın kavgası: saklanıp dinlemek ya da ortaya çıkmak
// Küçük kararlar yalnızca bu bölümde okunur.
// Mini oyunlar: a2 süreli karar (4 numaranın kapısı) · g1ara toplantıdan önce salon (ara).

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'd1_kurul', ad: 'Kat malikleri kurulu', alt: 'Yedi daire, bir müteahhit, bir niyet kâğıdı. Bu akşam binanın kaderi bir sehpanın üstünde.',
      adimlar: [{ id: 'grup', ad: 'Grupta sesini çıkar' }, { id: 'salon', ad: 'Toplantıdan önce salonu kolaçan et' }, { id: 'kontrat', ad: 'Sözleşmeyi sor' }, { id: 'bostan', ad: 'Hayriye Teyze’nin hikâyesini dinle' }], gerek: 3,
      odul: { guven: { komsu: +1 }, not: 'Komşular sana daha çok güveniyor.' } }],
  nodes: {
    g1soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısı, Feriköy. Bir çöp konteynerinin arkasında çömelmişsin; elindeki poşet sızdırıyor.'],
      [N, 'Sokak lambasının altında iki adam konuşuyor. Biri lacivert takım elbiseli, öbürünün saçı un içinde.'],
      [N, 'Takım elbiseli olan sesini hiç yükseltmeden söylüyor: “Yaşlı kadın imzalamazsa başka yolları var.”'],
      [N, 'Buraya nasıl geldiğini anlamak için sabaha dönmen lazım: yediyi kırk geçeye.']],
      next: 'a0' },

    a0: { set: 'ev', mood: 'ev', bolum: 'Bölüm 1 · Kat Malikleri Kurulu', lines: [
      [N, 'Sabah 07.40. Telefon yastığın altında titriyor, susmuyor, bir daha titriyor.'],
      [N, 'Gece dörde kadar altyazı çevirdin. Ekranda grup: Nilüfer Apartmanı Kat Malikleri.'],
      [N, 'Necati Bey yazıyor: “ARKADAŞLAR ÖNEMLİ. Bu akşam 20.00’de kat malikleri toplantısı. Müteahhit Tuncay Bey bizzat gelecek. Katılmayan imzayı peşinen vermiş sayılır.”'],
      [N, 'Altına Doğan Bey yazıyor, Antalya’dan, büyük harflerle: “BEN İMZALARIM ARKADAŞLAR GENÇLER UĞRAŞSIN.” Doğan Bey 2 numaranın sahibi. Binaya en son 2019’da geldi.'],
      [N, 'Sonra Hayriye Teyze’den sesli mesaj. Dört dakika on iki saniye. İlk on saniyesi “Alo, alo, bu kaydediyor mu?”'],
      [N, 'Gülşen yazıyor: “Yıkılmıyoz bi yere.” İki saniye sonra Haldun, aynı daireden: “Yıkılıyoz.”'],
      [N, 'Geçen ay binaya riskli yapı raporu geldi. Annen on dört ay önce gitti. Bu daire ondan kaldı; yarısı senin, yarısı ablanın.'],
      [N, 'Mutfak takviminde hâlâ onun el yazısı var. Bugünün kutusunda annenin yazısıyla tek kelime: “Necati — tansiyon.”']],
      ipucu: 'Grupta ilk yazdığın cümleyi akşam herkes hatırlayacak.',
      choices: [
        { t: 'Gruba yaz: “Kimse kimsenin yerine imza vermiş sayılmaz. Akşam geliyorum.”', to: 'a1', set: 'grup_isyan', guven: { komsu: +1 }, adim: 'd1_kurul.grup' },
        { t: 'Necati Bey’in mesajına bir başparmak bırak.', to: 'a1', set: 'grup_begen' },
        { t: 'Grubu sessize al, uyumaya çalış.', to: 'a1', set: 'grup_sessiz' }] },

    a1: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      [N, 'Mesajın gidiyor. Necati Bey üç dakika boyunca “yazıyor…” görünüyor, sonunda yalnızca “Görüşürüz” yazıyor.', 'grup_isyan'],
      [N, 'Başparmak gidiyor. Necati Bey anında teşekkür ediyor. Gülşen ise sana özelden tek kelime atıyor: “Cidden mi?”', 'grup_begen'],
      [N, 'Grubu sessize alıyorsun ama uyku gelmiyor. Yirmi dakika tavana baktıktan sonra ekmek almak için kalkıyorsun.', 'grup_sessiz']],
      next: 'a1_t' },

    a1_t: { set: 'apartman', mood: 'apartman', on: ['hayriye'], lines: [
      [N, 'Merdiven boşluğu her sabahki gibi: rutubet, çamaşır suyu, bir yerden kızaran soğan. Giriş kapısında riskli yapı yazısı hâlâ asılı.'],
      [N, 'Birinci kattaki sahanlıkta tabure var. Taburede Hayriye Teyze. Seksen bir yaşında, kucağında tekir kedi, elinde telefon.'],
      ['hayriye', 'Günaydın yavrum. Dur geçme, Bot Mehmet yine taş saklıyor. Bak bak, yedi okeyi tutuyor şerefsiz.'],
      [N, 'Telefonda okey oynuyor. Rakipleri bilgisayar ama teyze hepsine birer isim koymuş. Kucağındaki kedinin adı da Muhtar.'],
      ['hayriye', 'Toplantıya gelecen mi akşam? Gel. Annen olsa gelirdi. En önde otururdu, Necati’nin yüzüne bakardı böyle.'],
      [N, 'Teyze gözlerini kısıp gösteriyor. Annenin bakışı bu, tıpatıp. Tam o sırada aşağıdan ayak sesleri geliyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Gelirim teyze.', y: 1, cevap: 'Gel. Ben de en arkada otururum.' }, { t: '(gülümse)', y: 0 }] }],
      next: 'a1b' },

    a1b: { set: 'apartman', mood: 'apartman', on: ['hayriye', 'baran'], lines: [
      [N, 'Aşağıdan biri çıkıyor. Saçında un, elinde kahverengi kâğıt poşet, gözlerinin altı mor. Çatı katındaki kiracı: Baran.'],
      [N, 'Baran Kurtuluş’ta bir pastanede gece hamurcusu. Sabah altı buçukta eve döner. Sen de dört buçukta yatarsın. Yani bu bina sizi hep merdivende buluşturur.'],
      ['baran', 'Günaydın. Ya da iyi geceler. Sana hangisi?'],
      [N, 'Poşetten sıcak bir koku yükseliyor. Peynirli poğaça. Pastanede kalanlar; sahibi atmasın diye o dağıtıyor.'],
      [N, 'Baran poşetten birini Hayriye Teyze’ye veriyor. Poşeti sana uzatıyor. Elinin üstünde ince bir yanık izi var; fırın kapağı.'],
      ['baran', 'Bir tane kaldı. Kimse istemezse ben yerim. Ama yemem. Sabahtan beri hamur kokuyorum, rüyamda bile maya görüyorum.']],
      ipucu: 'Baran her sabah bir poğaça bırakır. Bugün ona ne dediğin, yarın sabah kapını çalıp çalmayacağını belirler.',
      tepki: [{ satir: 2, secenekler: [{ t: 'Sabah.', y: 1, cevap: 'Tamam. O zaman günaydın.' }, { t: '(esne)', y: 0 }] }],
      choices: [
        { t: 'Poğaçayı al. “Yarın da kalırsa kapıma bırak.”', to: 'a2', set: 'pogaca_al', guven: { baran: +1 } },
        { t: '“Poğaça mı rüşvet mi? Akşam hangi taraftasın, önce onu söyle.”', to: 'a2', set: 'pogaca_laf' },
        { t: '“Sağ ol, ben kahvaltı yapmam.”', to: 'a2', set: 'pogaca_ret', guven: { baran: -1 } }] },

    a2: { set: 'apartman', mood: 'apartman', on: ['gulsen', 'haldun'], lines: [
      ['baran', 'Bırakırım. Ama zile basmam, uyuyorsun diye.', 'pogaca_al'],
      ['baran', 'Bu akşamki toplantıya ben giremem. Kiracıyım. Ama kulağım kapıda olur. Bu binada kulaklar hep kapıda zaten.', 'pogaca_laf'],
      [N, 'Merdivenden inerken arkandan Hayriye Teyze’nin sesini duyuyorsun: “Ver bakayım onu bana.” Poğaça boşa gitmiyor.', 'pogaca_ret'],
      [N, 'Birinci katta, 4 numaranın kapısının arkasından bağırışlar geliyor. Gülşen ile Haldun normalde akşam dokuzda kavga eder; bugün sabahtan başlamışlar.'],
      ['haldun', 'İmzalıcam Gülşen! Otuz senelik bina bu, çökecek başımıza!'],
      ['gulsen', 'Elli beş senelik! Senin gibi! O da çökmedi!'],
      [N, 'Kapı açılıyor. Gülşen elinde fön makinesiyle çıkıyor; mahallenin kuaförü, saçı bugün bordo. Arkasından atletiyle Haldun geliyor; boynunda ipe geçirilmiş bir anahtar sallanıyor.'],
      ['gulsen', 'Ben o adamı tanıyorum. Benim müşterimin ablasının binasını yaptı. Üç sene dedi, beş sene oldu. Kadın hâlâ kirada.'],
      [N, 'Haldun sana dönüyor, Gülşen de. İkisi aynı anda “Sen söyle” diyor.']],
      sure: 8,
      ipucu: 'Bu kapıda kimin yanında durduğunu akşam salonda ikisi de hatırlayacak.',
      choices: [
        { t: '“Gülşen Abla haklı. Önce o kadının hikâyesini duyalım.”', to: 'a2b', set: 'kapi_gulsen', guven: { komsu: +1 } },
        { t: '“Haldun Abi de haksız değil. Bina gerçekten eski.”', to: 'a2b', set: 'kapi_haldun' },
        { t: '“Ekmek almaya iniyordum ben…” deyip sıvış.', to: 'a2b', set: 'kapi_gec', varsayilan: true }] },

    a2b: { set: 'sokak', mood: 'sokak', on: ['necati'], lines: [
      [N, 'Gülşen sana sarılıyor, fön makinesinin kablosu boynuna dolanıyor. “Akşam yanıma otur” diyor. “Bu adamı birlikte deşeriz.”', 'kapi_gulsen'],
      [N, 'Haldun omzuna vuruyor: “Akıllısın sen.” Gülşen içeriden bağırıyor: “Akıllı olsa annesinin evini yıktırmaz!”', 'kapi_haldun'],
      [N, 'Sıvışıyorsun. Bakkala kadar kulağında Gülşen’in sesi: “Senin annen olsa durur, bizi ayırırdı!” Doğru. Ayırırdı. Hem de çay koyarak.', 'kapi_gec'],
      [N, 'Bakkal Şükrü’nün önünde Necati Bey. Elinde bir deste çıktı, apartman kapısına asmak için. Bant dişlerinin arasında.'],
      [N, 'Çıktıda kocaman harfler: DUYURU. Altında toplantı saati. Altında bir cümle daha, kalın: “Geleceğimiz için birlik olalım.”'],
      ['necati', 'Günaydın 5 numara. Gelecek misin akşam? Gel. Gençler gelsin. Biz yaşlılar yorulduk artık.'],
      [N, 'Yetmiş dört yaşında, emekli bir banka şefi. Gözlerinin altı mor; o da bu gece uyumamış.'],
      ['necati', 'Annen rahmetli, bu işlere çok akıllıydı. Hesap kitap bilirdi. Keşke burada olsaydı.'],
      [N, 'Annen her ay onun tansiyonunu ölçerdi. Aletini de sana bıraktı. Hâlâ dolapta.']],
      ipucu: 'Necati Bey bu binanın yöneticisi. Ona soru sormak da yardım etmek de bir kapı açar.',
      choices: [
        { t: '“Akşam tansiyonunuzu ölçeyim mi? Annemin aleti bende.”', to: 'a3', set: 'tansiyon', guven: { komsu: +1 } },
        { t: '“Bu Tuncay Bey’i nereden buldunuz? Neden bu kadar acele?”', to: 'a3', set: 'necati_sor' },
        { t: 'Selam ver, ekmeğini alıp eve dön.', to: 'a3', set: 'necati_gec' }] },

    a3: { set: 'ev', mood: 'ev', on: ['tulay'], lines: [
      [N, '“Ölçelim” diyor Necati Bey, sesi kısık. “Annen her ayın on beşinde gelirdi. On dört aydır kimse ölçmedi.” Sonra bandı sana uzatıyor: “Şu köşeyi tut.”', 'tansiyon'],
      [N, '“Beni o buldu” diyor Necati Bey. “Yani… biz birbirimizi bulduk.” Duyuruyu bakkalın camına ikinci kez yapıştırıyor. İkinci kez de yamuk.', 'necati_sor'],
      [N, 'Selam verip geçiyorsun. Arkandan bandın kopma sesi geliyor. Sonra bir iç çekiş.', 'necati_gec'],
      [N, 'Eve döndüğünde telefon çalıyor. Arayan ablan Tülay; Ankara’da yaşıyor, muhasebeci. Cenazeden beri altı kez konuştunuz; beşinde konu vergiydi.'],
      ['tulay', 'Günaydın. Uyanıktın, değil mi? Grubu gördüm, beni de eklemişler. Kısa konuşacağım.'],
      ['tulay', 'Tuncay Bey dün beni aradı. Benim yarıma nakit teklif verdi, hem de hemen. Sözleşmeyi bile beklemeden.'],
      [N, 'Arkadan bir erkek sesi geliyor: “Rakamı söyle, rakamı.” Ablan telefonu kapatıyor gibi yapıp mikrofonu eliyle örtüyor. Örtmüyor tabii, duyuyorsun.'],
      ['tulay', 'Bir de annemin eşyaları var. Dikiş makinesini ben isterim. Kalanı sen bilirsin.'],
      [N, 'Dikiş makinesi. Annenin Singer’ı, hâlâ odada, üstünde bir dantel örtü. Ablan on beş yıldır dikiş dikmedi. Ama makineyi istiyor. Belki dikiş için değil.']],
      ipucu: 'Ablanla aranız ince. Bugün ona nasıl cevap verdiğin, sonradan ne kadar açık konuşacağını belirler.',
      choices: [
        { t: '“Tamam abla. Akşam not alırım, sana yazarım. Acele etme ama.”', to: 'a3b', set: 'abla_dinle', guven: { tulay: +1 } },
        { t: '“Annemin evini telefonda mı satıyorsun? Hakan mı istiyor bunu?”', to: 'a3b', set: 'abla_kiz', guven: { tulay: -1 } },
        { t: '“Sonra konuşalım, kafam yerinde değil.”', to: 'a3b', set: 'abla_ertele' }] },

    a3b: { set: 'ev', mood: 'ev', on: [], lines: [
      [N, 'Ablan “Bir tablo yapacağım” diyor. Yarım saat sonra mailine geliyor bile: Kira, satış, faiz. En alttaki satır kırmızı: Duygusal maliyet. Karşısı boş.', 'abla_dinle'],
      [N, 'Ablan telefonu kapatıyor. Bir dakika sonra mesaj: “Hakan’ın adını karıştırma.” Bir dakika sonra bir mesaj daha: “Ama toplantıya gir.”', 'abla_kiz'],
      [N, 'Ablan bir “Peki” yazıyor. Noktalı. Ablan nokta koyduysa, kırgındır.', 'abla_ertele'],
      [N, 'Takvimde annenin yazısı gözüne çarpıyor: “Tülay’ı ara.” Her ayın ilk pazarı. On dört aydır kimse aramadı.'],
      [N, 'Annen ölmeden önceki son pazar ablanı aramış, kırk dakika konuşmuşlardı. Ablan o konuşmayı hiç anlatmadı.'],
      [N, 'Akşam yediyi yirmi geçe Necati Bey’in kapısını çalıyorsun. Toplantıya kırk dakika var; kapıyı açıp “Erkencisin” diyor ve mutfağa çay koymaya gidiyor.']],
      next: 'g1ara' },

    g1ara: { set: 'apartman', mood: 'apartman', lines: [
      [N, 'Salonda sandalyeler dizilmiş, sehpada iki tepsi baklava duruyor. Mutfaktan çaydanlığın sesi geliyor; birkaç dakika yalnızsın.']],
      ipucu: 'Bir müteahhit önce broşür bırakır. Bir yönetici telefonunu şarja takar. Karşı bina da bir şey söyler.',
      oyun: { tur: 'ara', soru: 'Necati Bey çayla dönmeden salona bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'kalorifer', ad: 'Şöminenin içi', t: 'Sönük şöminenin içinde, mumların yanında parlak bir broşür: “Hayalinizdeki ev, otuz ayda.” Rakamın yanında bir yıldız var ama açıklaması hiçbir yerde yok.' },
          { yer: 'pencere', ad: 'Pervazdaki fotoğraf', t: 'Pervaza yaslanmış bir fotoğraf: karşıda geçen yıl yıkılan binanın yerinde dokuz katlı bir iskelet duruyor. Pankart solmuş: “Teslim: 2023.”' },
          { yer: 'telefon', ad: 'Raftaki telefon', t: 'Necati Bey’in telefonu şömine rafında şarjda. Ekranda yarım bir bildirim: “Tuncay Bey: Dükkân meselesini toplantıda açmayalım.”' },
          { yer: 'lambader', ad: 'Gümüş şamdan', bos: true, t: 'Şamdandaki mumlardan biri eğilmiş. Necati Bey’in bütçesinde “aydınlatma” diye bir kalem olduğunu hatırlıyorsun.' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halının tüyleri tarakla taranmış gibi dümdüz. Necati Bey bunu her sabah yapıyor olmalı.' },
          { yer: 'isik', ad: 'Duvar süslemesi', bos: true, t: 'Alçı süslemenin üstünde yılbaşından kalma ampuller asılı. Yarısı yanıyor.' }],
        sonucMetni: { tamam: 'Bir yıldız, bir tarih, bir bildirim. Zil çalıyor; ilk gelen Tuncay Bey, elinde bir tepsi baklava daha.', eksik: 'Zil çalıyor. Necati Bey çaydanlıkla salona dönüyor, sen de bir sandalyeye oturuyorsun.' } },
      choices: [
        { t: 'Toplantıdan önce salonu kolaçan ettin.', to: 'a4', sonuc: 'tamam', set: 'g1_salon', adim: 'd1_kurul.salon' },
        { t: 'Salonda bir şey bulamadın.', to: 'a4', set: 'g1_salon_bos' }] },

    a4: { set: 'apartman', mood: 'apartman', on: ['necati', 'tuncay', 'hayriye', 'gulsen', 'haldun'], lines: [
      [N, 'Saat sekizde salon doluyor. Kapıda yedi çift terlik var, Necati Bey hepsinin içine numara yazmış.'],
      [N, 'Gülşen ve Haldun koltuğun iki ucunda; aralarına iki kişi sığar ama kimse oturmuyor. Hayriye Teyze en arkada, tabure kendi taburesi; evden getirmiş.'],
      [N, 'Tuncay Bey ellilerinde, lacivert takım, pahalı ayakkabı. Ama ayakkabının kenarı çamurlu.'],
      ['tuncay', 'Hayırlı akşamlar abiler, ablalar. Ben Tuncay. Tuncer Yapı. Biz müteahhit değiliz, biz aileyiz.'],
      [N, 'Gülşen kulağına eğiliyor: “Benim de aile var. Hiçbiri baklava getirmiyor.”'],
      ['tuncay', 'Her daireye aynı metrekare. Üç artı bir. Asansör, otopark, kamelya. On sekiz ay kira yardımı. Otuz ayda anahtar teslim.'],
      [N, 'Tuncay Bey bir tablet açıyor. Ekranda bembeyaz bir bina; balkonlarda saksılar, önünde gülen bir çocuk. Haldun “Ada tezgâh ne?” diye soruyor. Gülşen “Senin hiç göremeyeceğin şey” diyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: '(kaşını kaldır)', y: 0 }, { t: 'Hoş geldiniz.', y: 0, cevap: 'Hoş bulduk. Baklavalar sıcak.' }] }],
      next: 'a4b' },

    a4b: { set: 'apartman', mood: 'apartman', on: ['necati', 'tuncay', 'hayriye', 'dogan'], lines: [
      [N, 'Necati Bey telefonu sehpaya dayıyor. Görüntülü arama. Ekranda Doğan Bey, Antalya’dan, balkonda, şapkalı, arkasında portakal ağacı.'],
      ['dogan', 'ALO! DUYUYOR MUSUNUZ? Ben imzalarım arkadaşlar! Asansör olsun yeter! Dizlerim yok artık!'],
      [N, 'Ses kısılıyor, görüntü donuyor, ağzı açık kalıyor. Görüntü geri geliyor. Doğan Bey portakal yiyor.'],
      ['necati', 'Arkadaşlar, kanun açık. Üçte iki imza ile karar alınır. Yedi dairemiz var. Beş imza yeter.'],
      [N, 'Kafanda hesap yapıyorsun. 6 numara zaten Tuncer Yapı’nın; geçen yıl mirasçılardan almışlar. Necati Bey imzalar. Doğan Bey Antalya’dan imzalar. Bu üç.'],
      ['hayriye', 'Bu bina bir kere yıkılmadan elden gitti. İkinciye izin vermem.'],
      [N, 'Kimse ne demek istediğini anlamıyor. Necati Bey öksürüyor. Tuncay Bey gülümsüyor; gülümsemesi bir saniye gecikiyor.'],
      ['tuncay', 'Sorusu olan? Soru sormak bedava. Benim de bedava bir cevabım var her soruya.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Beş mi?', y: 0, cevap: 'Beş. Kanun böyle diyor, ben demiyorum.' }, { t: '(say)', y: 0 }] }],
      ipucu: 'Bu salonda sorulan soru deftere yazılır. Hangisini sorduğun, bu müteahhidin seni nasıl hatırlayacağını belirler.',
      choices: [
        { t: '“Sözleşme taslağını görebilir miyiz? Herkese bir kopya.”', to: 'a5', set: 'soru_kontrat', adim: 'd1_kurul.kontrat' },
        { t: '“Kira yardımı on sekiz ay, inşaat otuz ay. Aradaki on iki ay nerede oturuyoruz?”', to: 'a5', set: 'soru_kira', adim: 'd1_kurul.kontrat', guven: { komsu: +1 } },
        { t: 'Bir şey sorma. Telefonu dizine koy, toplantıyı kaydet.', to: 'a5', set: 'video_cek' }] },

    a5: { set: 'apartman', mood: 'gergin', on: ['necati', 'tuncay', 'gulsen', 'haldun', 'hayriye'], lines: [
      ['tuncay', 'Tabii abla, tabii abi. Taslak hazırlanıyor. Avukatlarımız titizdir. Bir haftaya herkesin elinde.', 'soru_kontrat'],
      [N, '“Bir hafta” diyor ama Necati Bey’in dosyasına bakıyor. Dosyada bir şey var. Necati Bey dosyayı dizinin altına itiyor.', 'soru_kontrat'],
      ['tuncay', 'Güzel soru. Ama otuz ay en kötü ihtimal. Biz on sekizde bitiririz. Bitiremezsek oturur konuşuruz. Aileyiz.', 'soru_kira'],
      [N, 'Gülşen “Aile birbirine kira ödemez mi?” diye soruyor. Haldun gülüyor, sonra Gülşen’e baktığını fark edip hemen ciddileşiyor.', 'soru_kira'],
      [N, 'Telefon dizinde, kamera yukarı bakıyor. Ekranda yalnızca tavan ve avize var; ama ses tertemiz. Tuncay Bey’in her “aileyiz”ini kaydediyorsun.', 'video_cek'],
      [N, 'Toplantı bitmek üzere. Necati Bey ayağa kalkıp bir kâğıt dağıtıyor. Başlıkta koca harfler: NİYET BEYANI.'],
      ['necati', 'Arkadaşlar, bu bağlayıcı değil. Sadece niyet. Tuncay Bey belediyeye gösterecek, ciddiyiz diye.'],
      [N, 'Kâğıdın altında yedi satır var, ikisi çoktan imzalanmış: 1 Necati Abacı, 6 Tuncer Yapı. Mürekkep kurumuş; bu kâğıt toplantıdan önce imzalanmış.'],
      ['necati', '5 numara. Annen çok kıymetli bir komşuydu. O olsa bu binanın iyiliğini isterdi.'],
      [N, 'Gülşen kulağına fısıldıyor: “İmzalama. Bağlayıcı değilse neden istiyorlar?” Haldun öbür kulağına fısıldıyor: “İmzala. Bağlayıcı değilse ne olacak?” Hayriye Teyze kâğıda bakmıyor bile. Sana bakıyor.']],
      ipucu: 'Bağlayıcı değil diyorlar. Ama bu kâğıdı herkes saklayacak, Tuncay Bey de.',
      choices: [
        { t: 'İmzala. Bağlayıcı değil nasılsa, ortalık sakinleşsin.', to: 'a6', set: 'k1_niyet_imza', guven: { komsu: -1 },
          buyuk: 'Niyet kâğıdında senin de imzan var. Tuncay Bey bunu unutmayacak.' },
        { t: '“Sözleşmeyi görmeden niyetim de yok.” Kâğıdı geri ver.', to: 'a6', set: 'k1_niyet_ret', guven: { komsu: +1 },
          buyuk: 'Kâğıdı imzasız geri verdin. Bina bunu konuşacak.' }] },

    a6: { set: 'apartman', mood: 'gergin', on: ['tuncay'], lines: [
      [N, 'İmzanı atıyorsun. Necati Bey tik atıyor. Gülşen sana öyle bir bakıyor ki fön makinesi olsa yakardı.', 'k1_niyet_imza'],
      [N, 'Kâğıdı geri veriyorsun. Tuncay Bey “Tabii, tabii” diyor, ama kâğıdı alırken parmağı bir saniye senin parmağına bastırıyor.', 'k1_niyet_ret'],
      [N, 'Toplantı dağılıyor. Herkes ayakkabısını ararken sen mutfağa bardak götürüyorsun. Annenin huyu. Misafirlikte bardak toplamadan çıkılmaz.'],
      [N, 'Necati Bey’in mutfağı tertemiz. Buzdolabında tek bir mıknatıs: bir banka logosu. Mıknatısın altında katlanmış bir zarf. Zarfın köşesinde kırmızı bir damga: İCRA.'],
      [N, 'Arkandan Tuncay Bey giriyor, elinde baklava tepsisi.'],
      ['tuncay', 'Ablanla da konuştum. Tülay Hanım çok mantıklı bir kadın. Rakam konuştuk. Seninle de konuşuruz. Sana özel.'],
      ['tuncay', 'Bak, yeni binada en güzel daire güneye bakar. Boğaz görmez ama gökyüzü görür. O daireyi kime vereceğime ben karar veririm.'],
      [N, 'Necati Bey’in buzdolabındaki İCRA zarfı Tuncay Bey’in omzunun hemen arkasında. Tuncay Bey de gözünün o zarfa kaydığını görüyor. Bir adım yana kayıp zarfı kapatıyor.']],
      ipucu: 'Tuncay Bey bir kapı aralıyor. Ona ne dediğin, o kapıyı yine çalıp çalmayacağını belirler.',
      choices: [
        { t: '“Güneye bakan daire herkesin hakkı. Kurayla dağıtılır.”', to: 'a7', set: 'tuncay_kura', guven: { komsu: +1 } },
        { t: 'Bir şey deme. Uzattığı kartviziti al.', to: 'a7', set: 'tuncay_kart' },
        { t: '“Necati Bey’in derdi sizi ilgilendirmez.”', to: 'a7', set: 'tuncay_zarf' }] },

    a7: { set: 'bahce', mood: 'gece', on: ['hayriye'], lines: [
      [N, 'Tuncay Bey mutfaktan çıkarken kapıda Necati Bey’le göz göze geliyor. Necati Bey başını eğiyor.', 'tuncay_kura'],
      [N, 'Kartı cebine koyuyorsun. Arkasında el yazısıyla “Akşam 11’den sonra ara” yazıyor.', 'tuncay_kart'],
      [N, 'Tuncay Bey tabağı alıp çıkıyor; kapıda durup “Sen anneni çekmişsin” diyor. Bunu bir iltifat gibi söylemiyor.', 'tuncay_zarf'],
      [N, 'Saat on. Arka bahçe. Bahçe dediğin, dört metrekare beton, bir dut ağacı, Hayriye Teyze’nin teneke saksılarda domatesleri.'],
      [N, 'Teyze taburesini buraya da getirmiş. Taburesiz hiçbir yere gitmiyor. Dut ağacının dibinde oturuyor, karanlıkta domateslerine bakıyor.'],
      ['hayriye', 'Gel otur. Tabure yok, teneke var. Ters çevir, otur.'],
      [N, 'Teneke ters çevriliyor. Oturuyorsun. Altında “Ayçiçek Yağı 1998” yazıyor.'],
      ['hayriye', 'Bu dut ağacını kim dikti biliyor musun? Babam. Burası bostandı yavrum. Domates, biber, bir de kocaman bir kuyu.'],
      ['hayriye', 'Annen bilirdi bunu. Bir tek ona anlattım. Kahve içerdik burada, her perşembe.']],
      ipucu: 'Hayriye Teyze bir şey saklıyor. Ne sorduğun, sana ne kadarını anlatacağını belirler.',
      choices: [
        { t: '“Bostan ne oldu teyze? Bu bina buraya nasıl dikildi?”', to: 'a7b', set: 'bostan_sor', adim: 'd1_kurul.bostan', guven: { komsu: +1 } },
        { t: '“Sen imza verecek misin teyze? Senin oyun ne?”', to: 'a7b', set: 'hayriye_oy_sor', adim: 'd1_kurul.bostan' },
        { t: 'Bir şey sorma. Muhtar’ı kucağına al, otur yanına.', to: 'a7b', set: 'muhtar_tut' }] },

    a7b: { set: 'bahce', mood: 'gece', on: ['hayriye'], lines: [
      ['hayriye', 'Bostanı babam bir kalfaya verdi. Kat karşılığı. Üç daire söz verdi, iki verdi. Gerisini sorma, yüreğim kalkar.', 'bostan_sor'],
      ['hayriye', 'O kalfanın adı Cevat’tı. Kel kafalı, altın dişli. Babama her gün baklava getirirdi. Sonra baklavalar bitti, daireler de eksik kaldı.', 'bostan_sor'],
      ['hayriye', 'Oyum mu, oylarım mı? Hah. Neyse, yaşlıyım, karıştırıyorum. Git yat hadi.', 'hayriye_oy_sor'],
      [N, 'Oylarım. Çoğul. Teyze lafı ağzından kaçırıp kaçırmadığını sana bakarak kontrol ediyor. Sen fark etmemiş gibi yapıyorsun.', 'hayriye_oy_sor'],
      [N, 'Muhtar’ın tüyleri sıcak. Teyze uzun süre bir şey demiyor. Sonra dut ağacına bakarak “Annen de böyle otururdu” diyor. “Hiç soru sormazdı. Ben de ona her şeyi anlatırdım. Tuhaf iş.”', 'muhtar_tut'],
      [N, 'Yukarıdan, çatı katından ışık düşüyor bahçeye. Baran’ın penceresi. Işık bir yanıyor, bir sönüyor; adam evde dolanıyor.'],
      ['hayriye', 'O çocuk iyi çocuk. Ama bazen iyi çocukların kötü babaları olur. Neyse, bana ne. Bana ne.'],
      [N, 'Teyze taburesini koltuğunun altına alıp içeri giriyor. Sen de çöpü atmak için sokak kapısına yürüyorsun.']],
      next: 'a8' },

    a8: { set: 'sokak', mood: 'gece', on: ['tuncay', 'baran'], lines: [
      [N, 'Gece yarısına yirmi var. Kaldırıma yanaşmış siyah bir arabanın yanında Tuncay Bey ile Baran konuşuyor; Baran bu gece işe gitmemiş.'],
      ['tuncay', 'Bu bina benim işim. Karışma. Sen pastanende hamurunu yoğur.'],
      ['baran', 'Bu bina benim evim. Senin işin değil.'],
      [N, 'Tuncay Bey bir şey söyleyecek gibi oluyor. Elini Baran’ın omzuna koymaya kalkıyor. Baran geri çekiliyor. El havada kalıyor.'],
      ['baran', 'O maketi bütün mahalleye gezdiriyorsun, biliyorum. Bahçelievler’e de gezdirmiştin. Onlar hâlâ maketin içinde oturuyor.'],
      ['tuncay', 'Bilmediğin işe karışma dedim. Bahçelievler başka. Orada ruhsat takıldı. Burası temiz iş.'],
      [N, 'Elindeki çöp poşetinin dibinden kaldırıma bir şey damlıyor. Biraz daha durursan ikisi de dönüp seni görecek.']],
      tepki: [{ satir: 2, secenekler: [{ t: '(nefesini tut)', y: 0 }, { t: '(bir adım geri çekil)', y: 0 }] }],
      ipucu: 'Bu iki adamın arasında eski bir hesap var. Dinlersen onu öğrenirsin; ortaya çıkarsan Baran seni görür.',
      choices: [
        { t: 'Konteynerin arkasına geç, sonuna kadar dinle.', to: 'a9', set: 'k1_gece_dinle',
          buyuk: 'Bu konuşmayı gizlice dinledin. Bildiğini kimse bilmiyor, henüz.' },
        { t: 'Ortaya çık: “Hayırdır, gece yarısı toplantı mı?”', to: 'a9', set: 'k1_gece_cik', guven: { baran: +1 },
          buyuk: 'Baran o gece seni gördü. Bunu hatırlayacak.' }] },

    a9: { set: 'sokak', mood: 'gece', on: ['tuncay', 'baran?k1_gece_cik'], lines: [
      ['tuncay', 'Yaşlı kadın imzalamazsa başka yolları var. Sen de bunu bil.', 'k1_gece_dinle'],
      ['tuncay', 'Annen olsa bu inadını görmek istemezdi.', 'k1_gece_dinle'],
      [N, 'Kapı kapanıyor, araba gidiyor. Baran bir süre sokağın ortasında öylece duruyor.', 'k1_gece_dinle'],
      [N, 'Ortaya çıkıyorsun. Tuncay Bey hemen gülümsüyor; o gecikmeli gülümseme. “Hayırlı geceler 5 numara” deyip biniyor, gidiyor.', 'k1_gece_cik'],
      ['baran', 'Toplantı değil. Eski hesap. Merak etme, poğaçalara zehir koymuyorum.', 'k1_gece_cik'],
      ['baran', 'Bu gece gördüğünü kimseye anlatma, olur mu? Bir gün ben anlatırım.', 'k1_gece_cik']],
      next: 'a10' },

    a10: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Çaydanlığı ocağa koyuyorsun. Annenin çaydanlığı; kulpunda bir bez bağlı, çünkü kulp yakıyor.'],
      [N, 'Telefon titriyor. Grup. Saat gece yarısını on geçiyor. Necati Bey yazıyor: “ARKADAŞLAR. Niyet beyanında 5 imza tamamlanmıştır. Hayırlı olsun.”', 'k1_niyet_imza'],
      [N, 'Beş mi? Kafanda sayıyorsun. Necati, Tuncer Yapı, Doğan Bey mesajla, bir de sen. Dört eder. Beşincisi kim?', 'k1_niyet_imza'],
      [N, 'Telefon titriyor. Grup. Saat gece yarısını on geçiyor. Necati Bey yazıyor: “ARKADAŞLAR. Niyet beyanında 4 imza tamamlanmıştır. Hayırlı olsun.”', 'k1_niyet_ret'],
      [N, 'Dört mü? Kafanda sayıyorsun. Necati, Tuncer Yapı, Doğan Bey mesajla onay verdi. Sen kâğıdı geri verdin. Dördüncüsü kim?', 'k1_niyet_ret'],
      [N, 'Ardından bir fotoğraf geliyor. 4 numaranın satırında Haldun Kaya’nın imzası var; yanına küçücük bir not düşülmüş: “Gülşen bilmiyor.”'],
      [N, 'Necati Bey mesajı iki saniye sonra siliyor. Ama bu grupta herkes uyanık. Haldun’un “çevrimiçi” yazısı yanıp sönüyor. Gülşen’inki de.']],
      ipucu: 'Bu fotoğrafı birçok kişi gördü. Gülşen de görmüş olabilir.',
      choices: [
        { t: 'Haldun’a özelden yaz: “Abi, Gülşen Abla’ya sen söyle.”', to: 'a11', set: 'haldun_yaz' },
        { t: 'Gülşen’e yaz: “İyi misin abla?”', to: 'a11', set: 'gulsen_yaz', guven: { komsu: +1 } },
        { t: 'Telefonu ters çevir. Bu gece kimseye yazma.', to: 'a11', set: 'kimseye_yazma' }] },

    a11: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Haldun mesajı görüyor, bir dakika boyunca yazıp siliyor. Sonunda yalnızca “Biliyorum” yazıyor.', 'haldun_yaz'],
      [N, 'Gülşen hemen cevap veriyor: “İyiyim.” Bir dakika sonra bir mesaj daha: “Değilim.”', 'gulsen_yaz'],
      [N, 'Telefonu ters çeviriyorsun. Ekranın ışığı masanın üstünde birkaç kez yanıp sönüyor.', 'kimseye_yazma'],
      [N, 'Aşağıdan, birinci kattan bir kapının açılıp kapandığını duyuyorsun. Ardından Gülşen’in sesi geliyor; bağırmıyor, alçak sesle konuşuyor.'],
      [N, 'Çaydanlık ötüyor. Annenin çaydanlığı, kulpunda bez. Ocağı kapatıyorsun ve karanlık mutfakta, kendi kendine ilk kez yüksek sesle söylüyorsun: “Anne, bu bina yıkılıyor.”']],
      gelecek: 'Sabah yedide merdivende bir valiz duruyor. Kimin valizi olduğunu biliyorsun.' }
  }
};
