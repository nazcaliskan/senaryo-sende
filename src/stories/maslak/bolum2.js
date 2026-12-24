import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Sezonluk dizi · Bölüm 2: "Takım Elbiseyle Kahvaltı"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/MASLAK_KANON.md
// Mekânlar: ev (Hasanpaşa), apartman (merdiven, Cevdet Bey), sokak (metrobüs, Maslak), kafe (Sıfırıncı Kat).
// KARAKTERLER: deniz, cevdet, yusuf, eda, sarp, burcu.
// Okunan 1. bölüm bayrakları: deniz_bilir / deniz_yalan / deniz_yarim, kafe_ilk, dosya_mail / dosya_foto / dosya_yok,
//   eda_bilir / eda_bilmez / eda_goz, makro_sifre / makro_ver, pazarlik, mail_ima, sarp_sor.
// Bu bölümün bayrakları:
//   takim_giy / rahat_giy / evde_kal           sabah
//   cevdet_bilir / cevdet_bilmez / cevdet_erteleme   ev sahibi
//   asgari / tam_ode / taksit                  kart ekstresi
//   yusuf_bilir / yusuf_yalan / yusuf_sus      Yusuf'a ne dedin
//   yesil_cerceve / gizli_cerceve / cerceve_yok   LinkedIn "iş arıyorum"
//   iskur / iskur_yok                          işsizlik maaşı başvurusu
//   avukat_niyet / imza_niyet / sarp_merak     Eda'yla öğle
//   iptal_sayfa_sil / sarp_uyar / sarp_ret     Sarp "İptaller" sayfasını sordu (Hakan silmek istiyor)
//   butce_plan / davetiye_sec / gece_kafe      akşam

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md "Görevler ve mini oyunlar"):
//   c0 soğuk açılış (akşam, otopark bariyeri, beyaz araba) -> b0 · b2 süreli karar (metrobüs kapıları; varsayılan: asgari)
//   g2anne annenle yazışma (sohbet) · g2priz şarj bitiyor, priz ara (ara) · g2yusuf Yusuf'la kasa defteri (uzun konuşma)
//   g2bonus görev ödülü. Yeni bayraklar (sonraki bölümler kullanmaz): g2_kasa_bak / g2_kasa_tost / g2_kasa_yok
export const bolum2 = {
  start: 'c0',
  onceki: [
    ['Pazartesi sabahı İK’dan on beş dakikalık bir davet geldi. On beş dakikada altı yıl bitti.'],
    ['Eylül mailini ve iptal listesini yanına aldın. Sunucu gördü.', 'dosya_mail'],
    ['Eylül mailinin ve iptal listesinin fotoğrafını çektin. İz yok, kanıt var.', 'dosya_foto'],
    ['Maile dokunmadın. Ama rakamlar aklında: kırk bir, otuz sekiz.', 'dosya_yok'],
    ['Deniz’e her şeyi anlattın. Mercimek soğudu.', 'deniz_bilir'],
    ['Deniz’e “masa değiştirdik” dedin. Kaktüs pencerede, yalan sofrada.', 'deniz_yalan'],
    ['Deniz’e yarım bir doğru söyledin. Yarısı yalan.', 'deniz_yarim'],
    ['Gece yarısı Sarp terfi aldı. Senin pozisyonun kaldırıldı, onunki kuruldu.']],
  gorevler: [
    { id: 'm2_gun', ad: 'İşsizliğin ilk günü', alt: 'Kart ekstresi, aile grubu, bir kafe ve bir sürü soru. Günü bir yere bağla.',
      adimlar: [{ id: 'kart', ad: 'Asgariye kanma' }, { id: 'hak', ad: 'İŞKUR başvurusunu yap' }, { id: 'aile', ad: 'Annene çaktırmadan yazış' }, { id: 'eda', ad: 'Eda’yla anlaş' }], gerek: 3,
      odul: { guven: { yusuf: +1 }, not: 'Yusuf sana daha çok güveniyor · bonus sahne: bir defter sayfası' } },
    { id: 'm2_yan', ad: 'Kafeye yerleş', yan: true, alt: 'Sıfırıncı Kat’ta bir masa, bir priz, bir barista.',
      adimlar: [{ id: 'priz', ad: 'Priz bul' }, { id: 'defter', ad: 'Yusuf’a doğruyu söyle' }],
      odul: { not: 'Cam kenarındaki masa artık senin masan.' } }],
  nodes: {
    c0: { set: 'sokak', soguk: true, lines: [
      [N, 'Saat altı buçuk. Kristal Kule’nin otopark bariyeri kalkıyor, iniyor, kalkıyor.'],
      [N, 'Bembeyaz, yepyeni bir araba bariyerin önünde yavaşlıyor. Cam iniyor. İçeride biri telefonda kahkaha atıyor.'],
      [N, 'Sen karşı kaldırımdaki duraktasın, takım elbisenle. Gidecek bir yerin yok ama kıyafetin var.'],
      [N, 'Bu kareye nasıl geldin? Sabaha dön. Saat altıyı kırk beş geçiyor.']],
      next: 'b0' },

    b0: { set: 'ev', bolum: 'Bölüm 2 · Takım Elbiseyle Kahvaltı', on: ['deniz'], lines: [
      [N, 'Alarm 06.45’te çalıyor. Altı yıldır aynı ses: ding-dong-ding, kapı zili gibi. Gidecek bir kapın yok ama zil çalıyor.'],
      [N, 'Elin alışkanlıkla alarmı susturuyor. Sonra beynin uyanıyor ve hatırlıyor. Dün. Boğaziçi odası. Peçete. Bütçe yağmurda.'],
      [N, 'Deniz yanında kıpırdanıyor, sonra gözlerini açıp sana bakıyor. Dün geceyi hatırlıyor. Bakışı yumuşak ama yorgun. İkiniz de uyuyamadınız, belli.', 'deniz_bilir'],
      ['deniz', 'Uyu biraz. Bugün bir yere gitmek zorunda değilsin. Ben kahvaltı hazırlarım, sonra işe giderim.', 'deniz_bilir'],
      [N, 'Ama yatağın içinde bile ayakların metrobüse doğru kıvrılıyor. Altı yıllık vücut hafızası. Beyin bilmiyor, bacaklar biliyor.', 'deniz_bilir'],
      [N, 'Deniz “günaydın aşkım” deyip mutfağa geçiyor. Radyo açılıyor. Deniz bugün de seni işe gidiyorsun sanıyor. Çünkü sen öyle dedin.', 'deniz_yalan'],
      [N, 'Sandalyenin üstünde takım elbise. Lacivert. Düğünde giymeyi düşündüğün değil, günlük olan. Bugün bir kostüm gibi duruyor.', 'deniz_yalan'],
      ['deniz', 'Belirsizlik nasıl bugün? Bir şey çıkarsa bana yaz, tamam mı? Bu arada kahvaltıya simit aldım, sen kalkmadan.', 'deniz_yarim'],
      [N, 'Deniz’in sesi neşeli ama dikkatli. Dünkü yarım cümlen gece boyunca onun da kafasında dönmüş. Gözlerinin altı bunu söylüyor.', 'deniz_yarim'],
      [N, 'Mutfaktan çay kokusu geliyor. Ocaktaki demlik, dünkü mercimek tenceresinin yanında. Tencere yıkanmamış. Dünün delili.'],
      [N, 'Telefonuna bakıyorsun. Bildirim yok. Ne mail, ne Teams, ne bir “günaydın ekip.” Altı yıldır ilk defa sabah ekranın bu kadar boş.'],
      [N, 'Banyoda aynanın karşısındasın. Diş fırçası ağzında. Altı yıldır bu saatte kafanda günün listesi döner: dokuzda rapor, onda toplantı, öğlen Eda. Bugün liste boş. Beyin boş listeyi sevmez, hemen doldurur: kira, kart, kapora.'],
      [N, 'Diş macununun tüpü bitmek üzere. Sıkıyorsun, sıkıyorsun. Bir şey çıkıyor. Bu sabahın tek başarısı bu olabilir. Not alıyorsun.'],
      [N, 'Telefonda otomatik bir hatırlatma: “Haftalık rapor, 09.00.” Altı yıl önce kendin kurmuştun. Kimse kapatmadı. Sen de kapatamıyorsun. Hatırlatma, sana senden daha sadık.'],
      [N, 'Dolaba gidiyorsun. Takım elbise, kot pantolon, eşofman. Üç kıyafet, üç farklı hayat. Hangisini giyiyorsun?']],
      ipucu: 'Giydiğin şey bugün kim olduğunu söylemez. Ama bugün seni kimin göreceğini değiştirir.',
      choices: [
        { t: 'Takım elbiseyi giy. Her sabahki gibi çık.', to: 'b1', set: 'takim_giy' },
        { t: 'Kot pantolon, gömlek. “Akıllı rahat.” Yine de çık.', to: 'b1', set: 'rahat_giy' },
        { t: 'Eşofmanla kal. Bugün evden iş ararsın.', to: 'b0e', set: 'evde_kal' }] },

    b0e: { set: 'ev', on: ['deniz?!deniz_bilir'], lines: [
      [N, 'Eşofmanı giyiyorsun. Deniz kapıdan çıkarken sana bakıyor, kaşlarını kaldırıyor.', '!deniz_bilir'],
      ['deniz', 'Hasta mısın? Bugün izin mi aldın? Söylemedin ki.', '!deniz_bilir'],
      [N, '“Evden çalışıyorum” diyorsun. Deniz gülüyor, “oh, keyfine bak” diyip kapıyı kapatıyor. İlk yalan bir eşofmanın cebine sığdı.', '!deniz_bilir'],
      [N, 'Deniz çıkarken alnından öpüyor, “bir şey lazımsa ara” diyor. Kapı kapanıyor. Ev bir anda çok büyük.', 'deniz_bilir'],
      [N, 'Kanepeye oturuyorsun. Laptop yok. Şirketin laptopu Tuna Bey’in kolisinde. Evdeki eski bilgisayar açılmak için on bir dakika istiyor. On bir dakika boyunca tavana bakıyorsun.'],
      [N, 'Saat on. Kapı zili. Gerçek kapı zili. Açıyorsun. Ev sahibin Cevdet Bey, elinde bir sulama kabı, sana bakıyor.'],
      ['cevdet', 'Hayırdır? Bu saatte evdesin. Ben de çiçekleri sularken dedim kimin ayak sesi. Hasta mısın?'],
      [N, 'Cevdet Bey emekli fizik öğretmeni. Merdiven boşluğundaki on dört saksıyı o sular. Bütün apartmanın kim ne zaman çıkıyor, ne zaman giriyor, hepsini bilir. Bir saksı gibi sessiz, bir kamera gibi dikkatli.'],
      [N, 'Kapıdan dışarı bakıyorsun. Cevdet Bey’in arkasında sulama kabı, ayağında terlik. Sırf seni görmek için yukarı çıkmış. Fizik öğretmenleri merakın kanunlarını bilir.'],
      [N, 'Çaresiz, sen de ayakkabını giyip dışarı çıkıyorsun. Bir yere gitmen lazım gibi. Çünkü evde kalırsan Cevdet Bey öğle yemeğine kadar kapıda kalacak.']],
      next: 'b1' },

    b1: { set: 'apartman', on: ['cevdet'], lines: [
      [N, 'Merdivende Cevdet Bey. Saksıların arasında, eğilmiş, bir sardunyaya su veriyor. Seni görüyor ve doğruluyor.', '!evde_kal'],
      ['cevdet', 'Günaydın. Bak yine takım elbise. Maşallah. Maslak yine mi?', 'takim_giy'],
      ['cevdet', 'Günaydın. Bugün rahatsın. Plazalar da gevşedi demek. Benim zamanımda öğretmen kravatsız derse girmezdi.', 'rahat_giy'],
      ['cevdet', 'Dur bir dakika. Konuşacaktım zaten. Kira meselesi. Biliyorsun, ocakta artış var. Oran neyse o. Ben fazla istemem.'],
      [N, 'Cevdet Bey sulama kabını bırakıyor. Konuşma uzun sürecek demek. Cevdet Bey uzun konuşmalara hep bir şey bırakarak başlar.'],
      ['cevdet', 'Bir de... Murat evleniyor. Oğlum. Bahar gibi. Şimdi bakıyorlar ev. Bir yıl sonra bu daireyi isteyebilirler. Henüz kesin değil ama söyleyeyim dedim. Haberin olsun.'],
      [N, 'Bir yıl sonra. Senin düğünün haziranda. Murat’ın düğünü baharda. İki düğün, bir daire. Kim kazanır? Ev sahibinin oğlu her zaman kazanır.'],
      ['cevdet', 'Sen nasılsın bu arada? Yüzün düşmüş. İş mi? Bu plazalar adamı yer. Benim kızın kocası da plazadaydı, şimdi Ayvalık’ta zeytinyağı satıyor. Mutlu.'],
      [N, 'Cevdet Bey sana bakıyor. Gözlükleri burnunun ucunda. Fizik öğretmeni bakışı: “ödev yapılmamış, biliyorum ama sen söyle.”'],
      [N, 'Merdiven boşluğunda bir radyo çalıyor, ikinci kattan. Sabah haberleri: “Konut kiralarında yıllık artış...” Spiker cümleyi bitirmeden biri radyoyu kapatıyor. İkinci kat da kiracı.'],
      [N, 'Saksılardan biri senin. Geçen yıl Deniz bir fesleğen almıştı, merdivene koymuştu. Cevdet Bey onu da suluyor. Fesleğen gürbüz. Kirası yok, kart borcu yok. Fesleğen olmak vardı.'],
      [N, 'Ayın beşinde kira. Kart borcu. Bir de şimdi zam haberi. Cevdet Bey iyi adam. Ama ev sahibi. İkisi aynı anda olabiliyor, şaşırtıcı ama.']],
      ipucu: 'Ev sahibine söylenen her söz, ocak ayında bir rakam olarak geri döner. Ama kapıcıya söylenmeyen her söz de bir gün kapıyı çalar.',
      choices: [
        { t: '“Cevdet Bey, dün işten çıkarıldım. Kirayı aksatmam ama bilin.”', to: 'b2', set: 'cevdet_bilir' },
        { t: '“Yok, iyiyim. Geç kalıyorum, kusura bakmayın.”', to: 'b2', set: 'cevdet_bilmez' },
        { t: '“Zammı biraz erteleyebilir miyiz? Şubata kadar?”', to: 'b2', set: 'cevdet_erteleme' }] },

    b2: { set: 'sokak', lines: [
      [N, 'Cevdet Bey bir an susuyor. Sonra sulama kabını alıp bir saksıya daha su veriyor. Su veriyor, düşünüyor.', 'cevdet_bilir'],
      [N, '“Kirayı aksatma yeter” diyor. Sonra ekliyor: “Ben kimseye söylemem.” Cevdet Bey kimseye söylemez. Herkese söyler ama, kimseye ayrı ayrı söylemez.', 'cevdet_bilir'],
      [N, '“Hadi hayırlısı” diyor Cevdet Bey. Gözlükleri burnunun ucunda. Sana inanmadığı belli, ama ödevi bu sefer kontrol etmiyor.', 'cevdet_bilmez'],
      [N, 'Cevdet Bey “şubat” kelimesini tartıyor. Fizik öğretmeni gibi: kütle, ivme, kira. Sonunda “bakarız” diyor. “Bakarız” ev sahiplerinin “evet” ile “hayır” arasındaki en geniş kelimesi.', 'cevdet_erteleme'],
      [N, 'Uzunçayır metrobüs durağı. Sabah sekiz. İnsanlar seli. Turnikeye kartını basıyorsun. İstanbulkart. Bunu kimse elinden almadı. Bip.'],
      [N, 'Metrobüs geliyor. Kapı açılıyor. Kalabalık seni içeri yutuyor. Bir kolun bir kadının çantasına, öbür kolun bir adamın sırtına sıkışıyor.'],
      [N, 'Nereye gidiyorsun? Bilmiyorsun. Ama ayakların biliyor. Zincirlikuyu. M2. İTÜ-Ayazağa. Altı yıllık ezber.'],
      [N, 'Yanındaki adam telefonda bağırıyor: “Abi o rapor saat dokuzda masada olacak, yoksa Hakan Bey beni yer.” Başka bir Hakan Bey. Bu şehirde herkesin bir Hakan Bey’i var.'],
      [N, 'Köprünün üstünde telefon titriyor. SMS. Banka.'],
      [N, '“Sayın {ad}, kartınızın ekstresi kesilmiştir. Dönem borcu: 87.412,50 TL. Asgari ödeme: 34.965,00 TL. Son ödeme tarihi: 12 Kasım.”'],
      [N, 'Seksen yedi bin. İçinde altmış bin avize var. Gerisi senin: telefonun taksiti, geçen yazki tatil, bir de “indirimde” diye aldığın o koltuk. Hepsi tek SMS’te, sıra sıra.'],
      [N, 'Yanındaki kadın da bir SMS okuyor. Yüzü aynı anda düşüyor. Göz göze geliyorsunuz. İkiniz de gülümsüyorsunuz. Ayın on ikisi bu şehirde herkesin son ödeme tarihi.'],
      [N, 'Asgari ödeme. Bankanın en sevdiği iki kelime. Öde, ama azını öde, gerisini biz büyütürüz. Faiz oranı küçük harfle yazılır ama hep büyük olur.'],
      [N, 'Hesapta ne var? Birikim hesabında yüz on bin. Düğün için biriktirdiğiniz. Kıdem tazminatı on gün içinde yatacak, Burcu Hanım öyle dedi. Ama on gün bu şehirde bir ömür.'],
      [N, 'Metrobüs Zincirlikuyu’ya giriyor. Kapılar açılmadan karar vermen lazım. Bankanın uygulaması açık, parmağın ekranda.']],
      ipucu: 'Kart borcu bekler ama bekledikçe büyür. Birikim beklemez ama bittiğinde de dönmez.',
      sure: 12,
      choices: [
        { t: 'Asgariyi öde. Gerisi sonra.', to: 'b3', set: 'asgari', varsayilan: true },
        { t: 'Hepsini birikimden öde. Borçla uyuyamam.', to: 'b3', set: 'tam_ode', guven: { deniz: -1 }, adim: 'm2_gun.kart' },
        { t: 'Ekstreyi altı taksite böl. Faizi neyse o.', to: 'b3', set: 'taksit', adim: 'm2_gun.kart' }] },

    b3: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Asgariyi ödüyorsun. Otuz beş bin gidiyor. Ekranda yeşil bir tik. Tik yeşil ama içinde bir şey kırmızı.', 'asgari'],
      [N, 'Hepsini ödüyorsun. Seksen yedi bin gidiyor. Birikim hesabı yirmi iki bine iniyor. Düğün kumbarası tek tıkla boşaldı. Deniz’e ne diyeceksin? Avize geri mi dönecek?', 'tam_ode'],
      [N, 'Taksitlendir. Altı ay. Faiz yazıyor ekranda, küçük harfle. Okumuyorsun. Okusan uyuyamazsın. Okumasan da uyuyamayacaksın ama en azından bilmiyorsun.', 'taksit'],
      [N, 'İTÜ-Ayazağa’da iniyorsun. Yürüyorsun. Kristal Kule karşında. Yirmi üçüncü kat. Turnikeye yürüyorsun, sonra son anda sola kırıyorsun. Karşı kaldırım. Sıfırıncı Kat.'],
      [N, 'Kapının çanı. Yusuf tezgâhta, siyah önlük, elinde süt köpürtücü. Seni görünce gülümsüyor. Dünkü gibi.', 'kafe_ilk'],
      ['yusuf', 'Hocam! Geldin mi? Gel gel. Kaktüs nasıl? Yaşıyor mu?', 'kafe_ilk'],
      [N, 'Kapının çanı. Tezgâhta bir çocuk. Siyah önlük, kolunda un lekesi. Sana bakıyor, takım elbisene, sonra saatine.', '!kafe_ilk'],
      ['yusuf', 'Hoş geldin hocam. Karşıdan mı? Erken çıkmışsın. Ben Yusuf. Burası dayımın, ben bakıyorum.', '!kafe_ilk'],
      [N, 'Kafe küçük. Altı masa. Duvardaki saat yedi dakika geri. Kimse düzeltmiyor çünkü Yusuf “burada kimse acele etmesin” diyor.'],
      [N, 'Tezgâhın üstünde bir kavanoz. İçinde bozuk para ve bir kâğıt: “Askıda çay.” Biri parasını ödüyor, sonra gelen içiyor. Yusuf bunu dayısından gizli yapıyor. Dayısı “burası hayır kurumu değil” der çünkü.'],
      [N, 'Cam kenarındaki masaya oturuyorsun. Karşıda Kristal Kule. Turnikenin önünde kuyruk. Mavi kordonlar, kahve bardakları, aynı sabah, aynı insanlar. Sen camın bu tarafındasın.'],
      [N, 'Yusuf önüne bir çay koyuyor. Sormadan. Yanına bir simit, ikiye bölünmüş. Bir de küçük bir tabakta beyaz peynir.'],
      ['yusuf', 'Kahvaltı benden bugün. Yarından itibaren hesap. Burası hayır kurumu değil, dayım duyarsa beni de kovar.'],
      [N, '“Beni de” diyor. Bilerek mi söyledi? Yusuf tezgâha dönüyor ama bir gözü sende. Takım elbiseli biri sabah sekiz buçukta plazaya değil kafeye giriyorsa, Yusuf o hikâyeyi bilir.'],
      ['yusuf', 'Hocam, bir şey soracağım ama kızma. Sen orada mı çalışıyorsun hâlâ? Yoksa... çalışıyordun mu?']],
      ipucu: 'Bu kafede çok hikâye dinlenmiş. Hangisini anlatırsan, Yusuf onu kimseye anlatmaz. Ama ona yalan söylersen fark eder.',
      choices: [
        { t: '“Çalışıyordum. Dün çıkardılar.”', to: 'b4', set: 'yusuf_bilir', guven: { yusuf: +1 }, adim: 'm2_yan.defter' },
        { t: '“Yok, uzaktan çalışıyorum bugün. Kafede daha iyi odaklanıyorum.”', to: 'b4', set: 'yusuf_yalan', guven: { yusuf: -1 } },
        { t: 'Masaya iki yüz lira koy: “Beni burada görmedin, tamam mı?”', to: 'b4', set: 'yusuf_sus' }] },

    b4: { set: 'kafe', on: ['yusuf'], lines: [
      ['yusuf', 'Biliyordum. Dün kutuyla çıkanı gördüm. Bugün kutusuz geleni görüyorum. Takım elbiseyle geldiysen daha kimseye söylemedin, değil mi?', 'yusuf_bilir'],
      [N, 'Yusuf tezgâhtan bir defter çıkarıyor. Kareli, kenarları kahve lekeli. İçinde isimler var, yanlarında çizgiler.', 'yusuf_bilir'],
      ['yusuf', 'Bu benim takım elbise defterim. Kovulup buraya gelen herkes. Bu yıl yedi kişi. Sen sekizincisin. Ortalama üç hafta geliyorlar. Sonra ya iş buluyorlar ya da evde ağlıyorlar.', 'yusuf_bilir'],
      [N, 'Defterde senin adın yok henüz. Yusuf kalemini çıkarıyor, “yazayım mı” diye soruyor. Başını sallıyorsun. Sekizinci çizgi. Takım elbise sayacı.', 'yusuf_bilir'],
      [N, 'Yusuf “tabii hocam” diyor ve gülüyor. Ama gülüşü gözüne çıkmıyor. Odaklanmak için kafeye gelmiş biri laptopsuz oturuyorsa, Yusuf o hikâyeyi bilir. Bilir ama sormaz.', 'yusuf_yalan'],
      [N, 'Yusuf parayı alıyor. Kasaya koymuyor ama. Önlüğünün cebine. “Seni görmedim” diyor. Sonra ekliyor: “Ama o çayı ben koydum, onu gördüm.”', 'yusuf_sus'],
      [N, 'Telefonda LinkedIn açık. Ana sayfanın en üstünde Sarp. Fotoğrafı yeni: beyaz arka plan, kollar kavuşturulmuş, gülüyor. “Yeni rolümde ilk gün! Bana güvenen Hakan Akın’a teşekkürler. 🚀”'],
      [N, 'Altında iki yüz on dört beğeni. Hakan Bey “Gurur duyuyoruz” yazmış. Burcu Hanım alkış atmış. Eski ekibinden on bir kişi kalp atmış. Eda atmamış. Eda hiçbir şey atmamış.'],
      [N, 'Yorumlara iniyorsun. Biri yazmış: “Bu koltuk kimden boşaldı acaba 😅” Altında üç gülen yüz. Sonra yorum silinmiş. Silinmiş ama sen görmüştün. İnternette hiçbir şey yeterince hızlı silinmez.'],
      [N, 'Sarp’ın paylaşımında bir fotoğraf daha var. Ekip fotoğrafı. Yirmi üçüncü kat, cam kenarı. Arka planda bir masa. Monitörün dibinde bir boşluk var, kaktüs büyüklüğünde. Bütçe’nin yeri.'],
      [N, 'Profilinin fotoğrafına bakıyorsun. Üç yıl önce çekilmiş. Takım elbise, kollar kavuşturulmuş, gülüyorsun. Sarp’ınki gibi. Aynı fotoğrafçı. Netra’nın fotoğrafçısı.'],
      [N, 'Profil ayarlarında bir seçenek: “İşe açık.” İki türlü. Biri herkese görünür, fotoğrafının etrafına yeşil bir çerçeve çizer, büyük harflerle: #OPENTOWORK. Öbürü sadece işe alımcılara görünür.'],
      [N, 'Yeşil çerçeve. Bütün eski iş arkadaşların görür. Deniz’in arkadaşları görür. Annenin kuzenin oğlu bile görür, o her şeyi görür.'],
      [N, 'Gizli seçenek. İşe alımcılar görür, başkası görmez. Ama sistem her zaman söz verdiği kadar gizli değildir, bilirsin, altı yıl sistemle çalıştın.']],
      ipucu: 'Bir çerçeve kapıları açar. Bazı kapılar da senin istemediğin odalara açılır.',
      choices: [
        { t: 'Yeşil çerçeveyi aç. Saklanacak bir şey yok.', to: 'b5', set: 'yesil_cerceve' },
        { t: 'Sadece işe alımcılar görsün.', to: 'b5', set: 'gizli_cerceve' },
        { t: 'Hiçbirini açma. Eski usul, tanıdıklara mail atarsın.', to: 'b5', set: 'cerceve_yok' }] },

    b5: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Yeşil çerçeve. Kaydet. Fotoğrafının etrafında yeşil bir halka beliriyor. Gülen yüzün yeşilin içinde. Bir hastane bilekliği gibi.', 'yesil_cerceve'],
      [N, 'Dakikasında iki mesaj geliyor. Biri bir sigorta acentesi: “Kariyer fırsatı! Kendi işinin patronu ol!” Öbürü bir kripto kursu. Yeşil çerçeve önce çakalları çağırıyor.', 'yesil_cerceve'],
      [N, 'Gizli. Kaydet. Hiçbir şey değişmiyor. Fotoğrafın aynı. Üç yıl önceki sen, kolları kavuşturmuş, gülüyor. O hâlâ çalışıyor.', 'gizli_cerceve'],
      [N, 'Hiçbirini açmıyorsun. Bunun yerine eski bir mail listesi açıp yazmaya başlıyorsun: “Merhaba, uzun zaman oldu...” Üç kişiye yazıyorsun. Üçü de otomatik cevap atıyor: izindeler.', 'cerceve_yok'],
      [N, 'Telefonun yine titriyor. Mail. Kişisel adresine. Gönderen: Burcu Tezel.'],
      [N, '“Sayın {ad}, görüşmemizde talep ettiğiniz revize teklif ektedir. Şirketimiz iyi niyet ödemesini üç brüt maaşa yükseltmeye hazırdır. Teklif 16 Kasım’a kadar geçerlidir.”', 'pazarlik'],
      [N, 'Üç. Dört değil. Ama iki de değil. Hakan Bey’in pazarlık kahkahası mailin içinden duyuluyor.', 'pazarlik'],
      [N, '“Sayın {ad}, teklifimizi hatırlatmak isteriz. İki brüt maaş tutarındaki iyi niyet ödemesi 16 Kasım’a kadar geçerlidir. Sorularınız için her zaman ulaşabilirsiniz.”', '!pazarlik'],
      [N, 'Altında bir not: “Kişisel e-posta adresinize şirket bilgisi gönderilmemesi konusunda hassasiyetinizi rica ederiz.”', 'dosya_mail'],
      [N, 'Rica ederiz. Bu bir rica değil. Kaydedilmiş bir mailin hatırlatması. Sunucu dün söylemişti, bugün Burcu Hanım söylüyor. Yarın kim söyleyecek?', 'dosya_mail'],
      [N, 'e-Devlet’e giriyorsun. SGK Hizmet Dökümü. Son satır: Netra Ödeme Sistemleri. Çıkış tarihi: 02.11. Çıkış kodu: 04.'],
      [N, 'Dört. “İşveren tarafından haklı sebep bildirilmeden.” Yani: suçun yok. Yani: işsizlik maaşı alabilirsin. Yani: altı yıldır kesilen o sigorta parasının bir kısmı geri dönebilir.'],
      [N, 'Ekranda buton: “İşsizlik Ödeneği Başvurusu.” Bir tık. İŞKUR. Annen bu kelimeyi duysa telefonda üç saniye susar. Teyzen duysa bütün aileye söyler.'],
      ['yusuf', 'Hocam, İŞKUR’a başvurdun mu? Benim defterdekilerin yarısı başvurmuyor. Gurur. Sonra üçüncü hafta başvuruyorlar, çünkü kira. Gururla kira ödenmiyor.']],
      ipucu: 'Bir başvuru formu kimseye bir şey söylemez. Ama sen kendine bir şey söylemiş olursun.',
      choices: [
        { t: 'Başvur. Hakkın. Altı yıldır ödüyorsun.', to: 'b5a', set: 'iskur', guven: { yusuf: +1 }, adim: 'm2_gun.hak' },
        { t: '“Bana gerek yok. Bir aya iş bulurum.”', to: 'b5a', set: 'iskur_yok' }] },

    b5a: { tel: { ad: 'Aile 🌸', tur: 'grup' }, set: 'kafe', on: ['anne'], lines: [
      [N, 'Başvur. Form iki dakika. Sistem diyor ki: “Başvurunuz alınmıştır.” İlk ödeme on beş gün sonra. Kira bile değil. Ama bir şey. Yusuf tezgâhtan başparmağını kaldırıyor.', 'iskur'],
      [N, 'Telefonu kapatıyorsun. Bir aya iş bulursun. Bu şehirde bir ay, bir ilan, bir mülakat, bir teklif. Kafanda kolay. Yusuf hiçbir şey demiyor, sadece bardağını yeniden dolduruyor.', 'iskur_yok'],
      [N, 'Telefon bir daha titriyor. Bu sefer aile grubu. “Aile 🌸.” On dokuz kişi. Grubun adını teyzen koydu, çiçeği de o seçti. Sabah dokuzdan beri seksen bir mesaj.'],
      [N, 'İlk mesaj annenden: sarı güller, üstünde kocaman harfler, “Hayırlı Sabahlar.” Annen her sabah bir çiçek resmi atar. Hiç aynı çiçek değil. Bir arşivi var, kimse nerede tuttuğunu bilmiyor.'],
      [N, 'Sonra teyzen: Selin’in fotoğrafı. Bankanın önünde, yeni rozetiyle. Altında: “Müdür Yardımcımız 👏👏👏 Allah nazardan saklasın.” Otuz iki tepki.'],
      [N, 'Sonra eniştenin sesli mesajı. Dört dakika. Açmıyorsun. Eniştenin sesli mesajları bir podcast gibidir, ama reklamsız ve bitmez.'],
      ['anne', 'Selin kızım maşallah. {ad} de müdür olur inşallah. Plazada zaten çok çalışıyor, gece yarılarına kadar.'],
      [N, 'Gece yarılarına kadar. Annen bunu altı yıldır gururla söyler. Sen de altı yıldır düzeltmezsin. Bu akşam düzeltecek bir şeyin bile yok.'],
      [N, 'Sonra teyzen sana yazıyor, grupta, herkesin önünde: “{ad} sen ne zaman terfi alıyorsun bakalım? 😊” Gülen yüz. Hakan Bey’in gülen yüzünden daha tehlikeli.'],
      [N, 'Grup sessizleşiyor. On dokuz kişi bekliyor. Ekranın altında “yazıyor...” görünmüyor çünkü sen yazmıyorsun. Bir yazıp siliyorsun. Sonra bir gülen yüz atıyorsun. Gülen yüz, cevap vermemenin en kibar yolu.'],
      [N, 'Annen hemen ardından bir kalp atıyor. Annen her zaman kurtarır. Neyi kurtardığını bilmese de.']],
      next: 'g2anne' },

    b5b: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Saat on bir. Kapının çanı. Takım elbiseli biri giriyor. Elli yaşlarında, kır saçlı, gri bir takım. Kravatı biraz gevşek. Elinde bir gazete. Bu devirde gazete.'],
      [N, 'Yusuf hiçbir şey sormadan bir çay koyuyor. Adam köşedeki masaya oturuyor, her zamanki yeri gibi. Gazetesini açıyor. İlanlar sayfası.'],
      ['yusuf', 'Nevzat Bey. Defterin üçüncüsü. Dört ay oldu. Her gün geliyor. Hanımı hâlâ bilmiyor. Her sabah takım elbiseyle evden çıkıyor, akşam altıda dönüyor.'],
      [N, 'Dört ay. Takım elbiseyle. Her gün. Nevzat Bey gazeteden başını kaldırıp sana bakıyor. Senin takımına, sonra senin yüzüne. Bir an ikinizin de yüzü aynı şeyi söylüyor.'],
      [N, 'Nevzat Bey eskiden bir bankanın bölge müdürüymüş. Yirmi iki yıl. Yusuf anlatıyor, fısıltıyla. Birleşme olmuş. Şimdi her sabah bir gazete, iki çay ve öğlen bir tost.'],
      [N, 'Nevzat Bey kalkıp tuvalete giderken masanın yanından geçiyor. Durup sana bakıyor. Sesi kalın, yorgun, bir bölge müdürünün sesi hâlâ.'],
      [N, '“İlk hafta mı?” diyor. Başını sallıyorsun. “Söyle” diyor. “Evdekine. Bu hafta söyle. Ben söyleyemedim. Şimdi söylesem dört ayı da söylemem lazım.”'],
      [N, 'Sonra gidiyor. Tuvaletin kapısı kapanıyor. Yusuf sana bakıyor, omuz silkiyor. Kafenin saati yedi dakika geri. Nevzat Bey’in saati dört ay.'],
      [N, 'Önündeki çay soğumuş. Yusuf yenisini koyuyor. Bir şey demiyor. Bu kafede bazen en iyi cümle hiç söylenmeyen cümle.'],
      [N, 'Öğleye kadar bir ilan sitesinde geziniyorsun. Satış operasyon uzmanı, raporlama uzmanı, iş analisti. Hepsinde aynı cümle: “Dinamik ekibimize katılacak.” Netra da dinamikti. Dün sabah çok dinamikti.'],
      [N, 'Üç ilana başvuruyorsun. Özgeçmişin güncel değil. Son satırı düzeltiyorsun: “2020 - Halen.” Halen’i siliyorsun. Yerine 2026 yazıyorsun. Dört harf silmek bu kadar zor olmamalıydı.']],
      next: 'g2priz' },

    b6: { set: 'kafe', on: ['eda', 'yusuf'], lines: [
      [N, 'Öğle. 12.30. Karşı plazadan sel gibi insan akıyor. Yemek kartları, kulaklıklar, sigara içenler köşede. Kafe doluyor. Sen camın dibinde, köşede küçülüyorsun.'],
      [N, 'Kapının çanı. Eda. Vanilya kokusu önden giriyor, Eda arkadan. Güneş gözlüğü takmış. Kasımda. Gizli görev ajanı gibi.'],
      ['eda', 'Sana kafeye demiştim. Mesajımı aldın demek.', 'eda_goz'],
      ['eda', 'Kimseye söylemedim ama herkes biliyor ki biliyorum. Bu yüzden gözlük.', 'eda_bilir'],
      ['eda', 'Dün bana bir şey anlatmadın. Kırıldım. Ama tost yiyelim, kırgınlık geçer. Tost her şeyi geçirir.', 'eda_bilmez'],
      [N, 'Eda karşına oturuyor. Yusuf’a iki tost işareti yapıyor. Yusuf başını sallıyor. Eda bu kafeyi biliyor demek. Eda her yeri bilir.'],
      [N, 'Eda gözlüğünü çıkarıp masaya koyuyor. Gözlerinin altı mor. Dün gece o da uyumamış. Eda başkasının derdine kendi derdi gibi uykusuz kalır. Bu yüzden herkes ona anlatır.'],
      ['eda', 'Bu arada Sarp senin sandalyeni aldı. Kendi sandalyesini değil. Seninkini. Belin ağrıyordu diye geçen yıl ergonomik almıştın ya. Ona oturuyor şimdi. Kafa yapısı belli.'],
      [N, 'Ergonomik sandalye. Üç ay IT’yle yazıştın onun için. Fizik tedavi raporu bile getirdin. Şimdi Sarp’ın beli rahat. Hayat bazen bu kadar küçük şeylerle can yakar.'],
      ['eda', 'Ofis karışık. Dün toplantıda Hakan bize anlattı. Biliyor musun ne dedi? “Performans.” Yeniden yapılanma değil. Performans. Sarp’ın yanında.'],
      [N, 'Performans. Burcu Hanım dün “performansınızla ilgili bir sorun yok” demişti. Yazılı bile verebilirlerdi. Hakan Bey odasından çıkınca başka bir hikâye anlatıyor.'],
      ['eda', 'Bir de... Sarp bugün makronu açamadı. Hakan bağırdı. Camlı odadan duyuldu. “Altı yıllık rapor nasıl açılmaz!” Sarp tuvalette ağladı bence. Kulakları kıpkırmızıydı.', 'makro_sifre'],
      ['eda', 'Sarp bugün makronu açtı. Ama bir sayfada takılmış. Hakan’la kafa kafaya bakıyorlardı. Hakan bir sayfayı göstermiş, “bunu kaldır” demiş.', 'makro_ver'],
      [N, 'Tostlar geliyor. Kaşarlı, sucuklu. Eda tostunu ortadan ikiye bölüyor, sonra bir kere daha. Eda ciddi bir şey söyleyecekse yemeği küçük parçalara böler.'],
      ['eda', 'Şimdi soracağım. Avukata gidecek misin? Çünkü gidersen benim de bilmem lazım. Bir şey bulursam sana mı getireceğim, ona mı?']],
      ipucu: 'Eda’ya ne dersen, Eda bir sonraki hafta ona göre davranır. Eda yarım cevapları tam cevaplarla doldurmayı sever.',
      choices: [
        { t: '“Evet. Gideceğim. Bu iş kokuyor.”', to: 'b7', set: 'avukat_niyet', guven: { eda: +1 }, adim: 'm2_gun.eda' },
        { t: '“Bilmiyorum. Belki imzalarım, sessizce. Kavga istemiyorum.”', to: 'b7', set: 'imza_niyet' },
        { t: '“Sarp nasıl? Gerçekten. Ne biliyor?”', to: 'b7', set: 'sarp_merak', adim: 'm2_gun.eda' }] },

    b7: { set: 'sokak', lines: [
      ['eda', 'Tamam. Bir şey bulursam sana. Sana bulduğum her şeyi. Ama benim adım geçmeyecek, anlaştık mı? Benim de kiram var.', 'avukat_niyet'],
      [N, 'Eda elini uzatıyor. Tokalaşıyorsunuz. Tostun yağı iki elde. Gizli anlaşmalar böyle imzalanır. Sucuklu tostla.', 'avukat_niyet'],
      ['eda', 'Sessizce? Sen mi? Altı yıl boyunca her toplantıda “bir şey soracağım” diyen sen? Peki. Senin hayatın. Ama ben senin yerinde olsam o üç maaşı alır, sonra yine sorardım.', 'imza_niyet'],
      [N, 'Eda tostunu bitirmeden kalkıyor. Kızgın değil. Hayal kırıklığı. Eda’nın hayal kırıklığı kızgınlığından daha uzun sürer.', 'imza_niyet'],
      ['eda', 'Sarp mı? Sarp korkuyor. Hakan’dan korkuyor, senden korkuyor, makrodan korkuyor. Geçen hafta terfi teklifini aldığında ilk ne dedi biliyor musun? “{ad} ne olacak?” Hakan “sen onu düşünme” demiş.', 'sarp_merak'],
      [N, 'Sarp sormuş. Senin ne olacağını sormuş. Bu bilgi tostun içinde ılık ılık duruyor. Sarp kötü biri değil belki. Sadece korkak. Ofislerde ikisi çok karışır.', 'sarp_merak'],
      [N, 'Akşamüstü. Kafeden çıkıyorsun. Büyükdere yine kilit. Yağmur yok bugün, ama trafikteki herkesin yüzü yağmurlu.'],
      [N, 'Kaldırımda yürürken bir otobüs durağına oturuyorsun. Durakta bir reklam: “Geleceğini birlikte inşa edelim. Netra Ödeme.” Senin şirketin reklamı. Eski şirketin. Gülümseyen bir esnaf, elinde POS cihazı.'],
      [N, 'Durağın bankında bir teyze oturuyor, elinde poşet. Sana bakıyor, takım elbisene. “Maşallah” diyor. “Ne güzel, plazada çalışıyorsun.” Gülümsüyorsun. Teyzeye dün olanı anlatmaya gerek yok. Teyze mutlu, sen de bir saniye mutlusun.'],
      [N, 'Teyzenin otobüsü geliyor. Teyze binerken dönüp “Allah işinden ayırmasın” diyor. Kapılar kapanıyor. Dua tam bir gün geç kaldı ama niyet çok güzel.'],
      [N, 'Telefon çalıyor. Ekranda: Sarp. Bir an açmamayı düşünüyorsun. Sonra açıyorsun.'],
      ['sarp', '{ad}... Kusura bakma. Rahatsız ediyorum. Ama Hakan Bey yarın sabah rapor istiyor ve makro açılmıyor. Şifreyi gerçekten hatırlamıyor musun? Lütfen.', 'makro_sifre'],
      [N, 'Sarp’ın sesi titriyor. Arkada bir ses: Hakan Bey’in sesi, uzaktan, “Ne diyor?” Sarp telefonu kapatıyor gibi yapıp sonra fısıldıyor.', 'makro_sifre'],
      ['sarp', 'Bir de... Raporda bir sayfa var. “İptaller” diye. Sen mi eklemiştin? Hakan Bey o sayfayı kaldırmamı istiyor, eski raporlardan da. Ama formüller birbirine bağlı, silince her şey bozuluyor. Nasıl silerim?'],
      [N, 'İptaller sayfası. Eylülden sonra eklemiştin. Her çeyrek sonu sözleşmesinin iki hafta sonra ne olduğunu gösteren tek sayfa. Hakan Bey onu silmek istiyor. Eski raporlardan da.'],
      [N, 'Sarp telefonun öbür ucunda bekliyor. Nefesini duyuyorsun. Arkada bir klavye. Saat altı. Sarp yirmi üçüncü katta, senin masanda, senin sandalyende.']],
      ipucu: 'Bir sayfa silinirse, bir soru da silinir. Ama Sarp’ı yakmak da bir şeyi siler.',
      choices: [
        { t: '“Sayfayı gizle, silme. Gizle yeter, kimse bakmaz.” Nasıl yapılacağını anlat.', to: 'b7b', set: 'iptal_sayfa_sil' },
        { t: '“Sarp. O sayfayı silme. Ne olduğunu bir sor kendine.”', to: 'b7b', set: 'sarp_uyar' },
        { t: '“Bilmiyorum Sarp. Artık benim işim değil.” Kapat.', to: 'b7b', set: 'sarp_ret' }] },

    b7b: { set: 'sokak', lines: [
      [N, 'Anlatıyorsun. Sağ tık, gizle. Sarp “teşekkürler, teşekkürler” diyor. Sayfa gizlendi ama silinmedi. Formüller duruyor. Kimse bakmazsa yok. Biri bakarsa her şey orada.', 'iptal_sayfa_sil'],
      [N, 'Sarp susuyor. Uzun. Sonra “Neden?” diyor. Sen cevap vermiyorsun. Sarp’ın nefesi değişiyor. “Tamam” diyor. “Silmiyorum. Şimdilik.” Telefon kapanıyor.', 'sarp_uyar'],
      [N, 'Telefonu kapatıyorsun. Sarp bir şey diyecekti. Demedi. Kafanda bir sayfa siliniyor, siliniyor, siliniyor.', 'sarp_ret'],
      [N, 'Duraktan kalkmıyorsun. Karşıda Kristal Kule’nin otopark çıkışı. Bariyer kalkıyor, iniyor, kalkıyor. Altı buçuk. Müdürler çıkıyor.'],
      [N, 'Bir araba yavaşça bariyerin önünde duruyor. Beyaz, yeni, plakası daha sıcak. Bu modelin reklamını metrobüs duraklarında görmüştün. “Hak ettiğin konfor.”'],
      [N, 'Cam iniyor. Hakan Bey. Kulağında telefon, gülüyor. Bariyer kalkıyor. Araba Büyükdere’nin kırmızı ışık nehrine karışıyor. Kimseye yol vermiyor.'],
      [N, 'Eda’nın sesi kafanda: “Hakan’ın Q3 primi... ben bordroda gördüm.” Yeni araba. Ekimin ortasında alınmış olmalı. Çeyrek primi ekimin ortasında yatar.', 'eda_bilir'],
      [N, 'Eskiden Hakan Bey’in arabası griydi, eski bir sedan. Herkes “direktör ama mütevazı” derdi. Şimdi mütevazı değil. Şimdi beyaz.'],
      [N, 'Bir şey ispat etmiyor. Bir araba bir araba. İnsanlar araba alır. Ama kafanda bir tablo kendiliğinden açılıyor. Sütun A: tarih. Sütun B: iptaller. Sütun C: beyaz araba.'],
      [N, 'Metrobüs yine sardalye. Zincirlikuyu’dan Uzunçayır’a kırk dakika. Bir çocuk annesinin kucağında uyuyor, ağzı açık. Bir adam ayakta uyuyor, ağzı kapalı. Herkes bir yerde uyuyor. Sen uyuyamıyorsun.'],
      [N, 'Telefonda bir bildirim daha: “Kristal Kule Yönetimi: Yarın sabah lobi turnikelerinde bakım çalışması yapılacaktır.” Bina hâlâ sana mesaj atıyor. Bina seni unutmadı. Sadece içeri almıyor.'],
      [N, 'Köprüde telefonuna bakıyorsun. Hakan Bey LinkedIn’de bir şey paylaşmış: “Liderlik, zor kararları kalbinle vermektir.” Üç yüz beğeni. Kalbiyle. Yeni arabasının içinden.']],
      next: 'g2r' },

    // Mini oyun (sohbet): aile grubundan sonra annen özelden yazıyor. Annen işten çıkarıldığını bilmiyor.
    g2anne: { set: 'kafe', lines: [
      [N, 'Grup susmuş. Bir dakika sonra telefon bir daha titriyor. Bu sefer özelden. Annen.']],
      ipucu: 'Annen satır arasını okur. Ne yazdığın kadar nasıl yazdığın da gider Bursa’ya.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Annen özelden yazıyor. Çaktırmadan cevap ver.', akis: [
        ['anne', 'teyzene aldırma sen'],
        ['anne', 'selin de selin. bütün gün selin. kız müdür olmuş, aya çıkmadı ya'],
        { secenek: [
          { t: 'Aldırmıyorum anne.', y: 0, cevap: [['anne', 'aldırıyorsun. nokta koymuşsun. sen kızınca nokta koyarsın']] },
          { t: 'Selin’i tebrik ettim ben.', y: 1, cevap: [['anne', 'aferin sana. büyüklük sende kalsın']] },
          { t: 'Terfi de neymiş.', y: -1, cevap: [['anne', 'öyle deme. emek o. herkesin emeği kıymetli']] }] },
        ['anne', 'dün akşam sesin tuhaftı. iyi misin'],
        ['anne', 'baban da sordu. “o çocuk yoruluyor” dedi. baban öyle şey demez bilirsin'],
        { secenek: [
          { t: 'İyiyim anne. Biraz yorgunum sadece.', y: 0, cevap: [['anne', 'yorgunluk iyi. tembellik kötü. baban hep öyle der']] },
          { t: 'Anne, bir şey olsa sana söylerim, değil mi?', y: 1, cevap: [['anne', 'söylersin tabii. ben senin annenim'], ['anne', 'bişey mi var?'], ['ben', 'Yok anne. Laf olsun diye.']] },
          { t: 'Plaza işte anne, bilirsin.', y: -1, cevap: [['anne', 'bilirim. o plaza seni yiyor. yemeğini ye bari']] }] },
        ['anne', 'bu akşam sekizde ararım'],
        { secenek: [
          { t: 'Seni seviyorum anne.', y: 1, cevap: [['anne', 'ben de seni. çok. bak çiçek atıyorum'], ['anne', '🌸🌸🌸']] },
          { t: 'Akşam yorgun olurum, yazarım.', y: 0, cevap: [['anne', 'peki. yaz ama. unutma']] }] }],
        sonucMetni: { iyi: 'Annen üç çiçek gönderiyor. Annen üç çiçeği bayramlara saklar.', orta: 'Annen “tamam” yazıyor. Annenin “tamam”ı hiçbir zaman tamam değildir.', kotu: 'Annen yazmayı bırakıyor. Bursa’da bir yerde bir telefon masaya ters konuyor.' } },
      choices: [
        { t: 'Annenle yazıştın. Çaktırmadın.', to: 'b5b', sonuc: 'iyi', guven: { anne: +1 }, adim: 'm2_gun.aile' },
        { t: 'Annenle yazıştın. Annen bir şeyler sezdi.', to: 'b5b', sonuc: ['orta', 'kotu'], adim: 'm2_gun.aile' },
        { t: 'Annenin mesajlarını sonraya bıraktın.', to: 'b5b' }] },

    // Mini oyun (ara): telefonun şarjı bitiyor. Priz ve kablo bul.
    g2priz: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Ekranın köşesinde kırmızı bir pil. Yüzde dört. Üç ilan, bir e-Devlet, bir aile grubu. Telefon da senin gibi tükeniyor.'],
      ['yusuf', 'Hocam, priz mi arıyorsun? Burada prizler biraz utangaçtır. Kendin bulacaksın.']],
      ipucu: 'Bir priz, bir kablo. Plaza insanı her şeyi unutur, en çok da şarjını.',
      oyun: { tur: 'ara', soru: 'Şarj yüzde dört. Priz ve kablo bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Tezgâhın altında bir priz. Üstüne bant yapıştırılmış: “Bozuk.” Bandın altında ikinci bir yazı: “Değil.”' },
          { yer: 'raf', ad: 'Kavanoz rafı', t: 'Kavanozların arkasında bir kutu: üç şemsiye, bir eldiven, dokuz şarj kablosu. Biri seninkine uyuyor. Plaza insanı her şeyi unutur.' },
          { yer: 'menu', ad: 'Menü tahtası', bos: true, t: 'Menüde havuçlu kek var, limonata var. Priz yok. Zaman da yok.' },
          { yer: 'tablo', ad: 'Küçük tablo', bos: true, t: 'Tablonun altında askıda çay kavanozu. İçinde bozuk para, bir de düğme. Biri askıya düğme bırakmış.' },
          { yer: 'tabure', ad: 'Bar taburesi', bos: true, t: 'Tabureye çıkıp tezgâhın arkasına bakıyorsun. Yusuf: “Hocam orası personel.” İniyorsun.' },
          { yer: 'duvar', ad: 'Tuğla duvar', bos: true, t: 'Duvarın dibinde bir bisiklet pompası. Kimin? Neden? Sıfırıncı Kat’ın sırları bitmiyor.' }],
        sonucMetni: { tamam: 'Şarj simgesi yeşile dönüyor. Bugün yeşile dönen ilk şey.', eksik: 'Yusuf acıyıp kendi kablosunu uzatıyor. Kablo kısa, sen eğik oturuyorsun.' } },
      choices: [
        { t: 'Priz ve kablo buldun. Cam kenarı masa artık senin.', to: 'g2yusuf', sonuc: 'tamam', adim: 'm2_yan.priz' },
        { t: 'Yusuf’un kablosuyla idare ettin.', to: 'g2yusuf' }] },

    // Yusuf'la uzun, karşılıklı konuşma: kasa defteri.
    g2yusuf: { set: 'kafe', on: ['yusuf'], lines: [
      ['yusuf', 'Hocam, sen orada tam olarak ne yapıyordun? Hep merak ederim. Plazadakiler hep “operasyon” der. Neyin operasyonu?'],
      [N, 'Altı yılı bir cümleye sığdırmaya çalışıyorsun. Satış rakamları, raporlar, bir makro, bir kaktüs.'],
      ['yusuf', 'Yani Excel. Excel’ci yani. Abartma hocam, Excel’cisin.'],
      [N, 'Yusuf bunu hakaret gibi değil, unvan gibi söylüyor. Doktor, mühendis, Excel’ci.'],
      ['yusuf', 'O zaman bak. Benim bir kasa defterim var. Dayım istiyor her akşam. Toplamıyor. Her akşam başka bir sayı çıkıyor.'],
      [N, 'Tezgâhın altından kareli bir defter çıkıyor. Kenarları süt lekeli. İçinde sütunlar, okların gittiği yer belli değil.'],
      ['yusuf', 'Pazartesi kırk iki çay, on bir tost. Salı kırk çay, dokuz tost. Ama kasadaki para hep eksik. Kimse çalmıyor, eminim.'],
      [N, 'Bir satırda gözün takılıyor. “Askıda çay” diye bir sütun var. Askıdan alınan çay da satış sütununa yazılmış. İki kere.'],
      ['yusuf', 'Ne oldu? Ne gördün? Yüzün değişti. Plazadakiler bir şey bulunca hep böyle yapar.']],
      tepki: [
        { satir: 2, secenekler: [{ t: 'Excel’ci, evet.', y: 1, ifade: 'gulumse', cevap: 'Bak, kabul ettin. Rahatladın mı?' }, { t: '(iç çek)', y: 0 }, { t: 'Analist diyelim.', y: -1, ifade: 'saskin', cevap: 'Tamam hocam. Analist. Çay ister misin analist?' }] },
        { satir: 6, secenekler: [{ t: 'Kimse çalmaz.', y: 1, cevap: 'Değil mi? Burası mahalle kafesi.' }, { t: '(deftere eğil)', y: 0 }, { t: 'Herkes çalar.', y: -1, ifade: 'kizgin', cevap: 'Hocam yapma. Kafamda kurgu kurma.' }] }],
      ipucu: 'Bir defterin hatasını bulmak kolay. Kime söyleyeceğine karar vermek zor.',
      choices: [
        { t: '“Askıdaki çayı iki kere yazıyorsun. Ver kalemi, düzeltelim.”', to: 'g2yusuf2', set: 'g2_kasa_bak', guven: { yusuf: +1 } },
        { t: '“Danışmanlık ücreti: bir tost. Sonra söylerim.”', to: 'g2yusuf2', set: 'g2_kasa_tost' },
        { t: '“Excel’i görünce midem bulanıyor Yusuf. Bugün değil.”', to: 'g2yusuf2', set: 'g2_kasa_yok' }] },

    g2yusuf2: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Kalemi alıyorsun. Askıda çay sütununu ayırıyorsun, iki satırı siliyorsun, bir toplam yazıyorsun. Sayı tutuyor. Yusuf’un ağzı açık kalıyor.', 'g2_kasa_bak'],
      ['yusuf', 'Hocam. Hocam! Dokuz aydır dayımla kavga ediyorum bunun yüzünden. Bir dakikada buldun.', 'g2_kasa_bak'],
      ['yusuf', 'Bunlar seni nasıl kovdu ya? Gerçekten soruyorum. Ben seni kovmazdım. Maaş veremem ama kovmazdım.', 'g2_kasa_bak'],
      [N, 'Altı yıldır ilk defa biri yaptığın işe “bir dakikada” diyor. Hakan Bey hiç demedi. Yusuf demek için dokuz ay bekledi.', 'g2_kasa_bak'],
      ['yusuf', 'Tost mu? Tamam. Kaşarlı mı sucuklu mu? Sucuklu yap, sucuklu danışman daha iyi bulur.', 'g2_kasa_tost'],
      [N, 'Tost geliyor. Yiyorsun, deftere bakıyorsun, yiyorsun. Son lokmada söylüyorsun: askıda çay iki kere yazılmış. Yusuf alnına vuruyor.', 'g2_kasa_tost'],
      ['yusuf', 'Bir tosta bunu buldun. İki tosta ne bulursun düşünemiyorum. Yarın da tost var hocam.', 'g2_kasa_tost'],
      ['yusuf', 'Haklısın hocam. Haklısın. Kusura bakma. Dün kovulmuş adama Excel uzatılır mı? Ben de bir şeyim.', 'g2_kasa_yok'],
      [N, 'Yusuf defteri kapatıp tezgâhın altına geri koyuyor. Ama bir köşesi dışarıda kalıyor. Sanki seni bekliyor.', 'g2_kasa_yok'],
      [N, 'Kafenin saati yedi dakika geri. Bu masada zaman sana da yedi dakika fazladan veriyor gibi.']],
      next: 'b6' },

    g2r: { route: [['gorev_m2_gun', 'g2bonus'], ['', 'b8']] },

    // Görev ödülü (m2_gun): Yusuf'tan bir fotoğraf.
    g2bonus: { set: 'sokak', lines: [
      [N, 'Metrobüste telefonuna bir fotoğraf düşüyor. Kayıtlı olmayan bir numara.'],
      [N, 'Kareli bir defter sayfası. Sekizinci satırda senin adın, yanında Yusuf’un yamuk yazısı: “Takım elbise: lacivert. Durum: inatçı. Kasa defterini bir dakikada çözer.”', 'yusuf_bilir'],
      [N, 'Askıda çay kavanozunun fotoğrafı. Kavanoza yeni bir kâğıt yapıştırılmış: “Bir çay da yarın sabahki inatçı için.”', '!yusuf_bilir'],
      [N, 'Altında bir mesaj: “Yusuf. Numaranı Eda verdi. Kızma. Yarın masan hazır.”'],
      [N, 'Kızmıyorsun. Numarayı kaydediyorsun. Adını yazarken bir an duruyorsun, sonra yazıyorsun: “Yusuf Sıfırıncı Kat.”']],
      next: 'b8' },

    b8: { set: 'ev', on: ['deniz'], lines: [
      [N, 'Eve geldiğinde saat sekiz. Deniz mutfakta, laptopu açık, ekranda bir Excel tablosu. Senin işin Excel’di. Şimdi Deniz’in Excel’i var: “Düğün Bütçesi v4.”', 'deniz_bilir'],
      ['deniz', 'Bak, hesapladım. Kıdem, ihbar, birikim. Kapora yandıysa yandı. Ama salonu ertelemeyelim diyorum. Davetiye basılmadı daha. Bir de şu var: sen ne istiyorsun?', 'deniz_bilir'],
      [N, 'Sen ne istiyorsun. Altı yıldır kimse bu soruyu sormadı. Performans görüşmelerinde bile sorulmadı, orada soru hep “şirket senden ne bekliyor?” idi.', 'deniz_bilir'],
      [N, 'Deniz bütçeyi renklendirmiş. Kırmızı: giderler. Yeşil: gelirler. Gelir sütunu çok kısa. Bir hücrede sadece senin adın ve bir soru işareti.', 'deniz_bilir'],
      [N, 'Eve geldiğinde saat sekiz. Deniz salonda, yere yayılmış, etrafında yirmi davetiye örneği. Krem, beyaz, fildişi. Hepsi aynı renk ama Deniz için hepsi farklı.', '!deniz_bilir'],
      ['deniz', 'Gel gel! Hangisi? Bu fildişi ama bu da kırık beyaz. Kırık beyaz daha sıcak. Ama fildişi daha zarif. Sence?', '!deniz_bilir'],
      [N, 'Takım elbisenle davetiyelerin ortasına çömeliyorsun. Bir yandan Deniz’in mutluluğu, bir yandan cebindeki kart ekstresi. İkisi aynı odada nefes alamıyor.', '!deniz_bilir'],
      ['deniz', 'Bu arada bugün işte ne yaptın? Hiç yazmadın. Toplantı mı vardı?', 'deniz_yalan'],
      ['deniz', 'Bugün belirsizlik nasıldı? Daha mı belirsiz, daha mı belli?', 'deniz_yarim'],
      [N, 'Masanın kenarında mercimek tenceresi hâlâ duruyor. Bu sefer yıkanmış. Deniz yıkamış. Deniz’in sevgisi çoğu zaman bulaşıkla konuşur.'],
      [N, 'Pencerenin kenarında Bütçe. Dün yağmur görmüş kaktüs, bugün Hasanpaşa’nın sokak lambasını görüyor. Tek dikeninin ucunda bir damla su. Bütçe ağlamıyor. Kaktüsler ağlamaz. Sadece biriktirir.'],
      [N, 'Sekiz tam. Annen arıyor. Haberler bitmiş. Açmıyorsun. Mesaj atıyorsun: “Yarın ararım anne, yorgunum.” Annen bir kalp gönderiyor. Annenin kalpleri hep kırmızı, hep büyük.'],
      [N, 'Deniz bekliyor. Kafede Yusuf’un çayı, Eda’nın tostu, Sarp’ın titreyen sesi. Hepsi bu salonda bir yerde. Hangisini masaya koyuyorsun?']],
      ipucu: 'Bu akşamki sohbet, perşembe günü kimin seni nerede bekleyeceğini belirleyecek.',
      choices: [
        { t: 'Deniz’in yanına otur: “Bütçeyi beraber yapalım. Gerçek rakamlarla.”', to: 'b9', set: 'butce_plan', guven: { deniz: +1 } },
        { t: 'Bir davetiye seç. Fildişi. “Bu.” Konuyu değiştir.', to: 'b9', set: 'davetiye_sec' },
        { t: '“Kafede bir yer buldum, orada iş arıyorum. Gel bir gün gör.”', to: 'b9', set: 'gece_kafe', guven: { yusuf: +1 } }] },

    b9: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Yan yana oturuyorsunuz. Deniz’in tablosuna gerçek rakamları yazıyorsun. Kart borcu. Kira. Kıdem. Gelir sütununa bir de İŞKUR ekliyorsun, küçük harfle.', 'butce_plan'],
      [N, 'Deniz sana yaslanıyor. “Beraber” diyor. “Beraber yaparız.” Ekranda kırmızı çok, yeşil az. Ama ikiniz aynı ekrana bakıyorsunuz. Bu da bir şey.', 'butce_plan'],
      [N, 'Fildişi. Deniz çığlık atıyor, “ben de onu düşünmüştüm!” diyor. Sarılıyor. Davetiyeyi göğsüne bastırıyor. Sen seçtin. Bir davetiyeyi. Hayatının geri kalanını değil.', 'davetiye_sec'],
      [N, 'Deniz bir an duruyor. “Kafede mi? İş arıyorsun?” Sonra anlıyor ya da anlamak istemiyor. “Ha, freelance falan mı? Yan iş?” Başını sallıyorsun. Kafe, en kısa yoldan, bir yalanın içine yerleşti.', 'gece_kafe'],
      [N, 'Deniz bilgisini kafeyle tamamlıyor. Kafede iş arayan biri, işsiz biri demek değil onun kafasında. Senin ağzından ne çıkarsa, Deniz onu en iyi hâliyle saklıyor. Bu da ayrı bir yük.', 'gece_kafe'],
      [N, 'Deniz “kafe” kelimesini duyunca gülümsüyor. Deniz kafeleri sever. Bilirsin. İç mimarlar kafelerin ışığına bakar, kahvesine değil.', 'gece_kafe'],
      [N, 'Gece. Yatakta. Deniz telefonuna bakıyor, sen tavana. Odada iki ekran ışığı var, biri tavanda.'],
      [N, 'Deniz banyoya gidiyor. Sen balkona çıkıyorsun. Hasanpaşa’nın damları, uzakta bir ezan, aşağıda bir motosiklet. Karşı apartmanda biri balkonda sigara içiyor, telefonla konuşuyor. Onun da bir derdi var. Herkesin bir balkonu, bir derdi var.'],
      [N, 'Telefonda e-Devlet sekmesi hâlâ açık. Çıkış kodu dört. Kodun yanında küçük bir yazı: “Hizmet süresi: 6 yıl 4 ay 2 gün.” İki gün. Sistem iki günü bile saymış. Kimse saymamış ama sistem saymış.'],
      ['deniz', 'Bu arada perşembe Maslak’a geliyorum. Bir müşterinin ofisi var, senin plazanın oralarda. Öğlen buluşalım mı? Ofisinin altında? Hiç gelmedim ki oraya.', '!deniz_bilir'],
      [N, 'Ofisinin altında. Deniz altı yılda bir kere bile gelmedi. Şimdi, tam bu hafta, geliyor. Evren bazen senaryo yazar ve senaryo yazarları kötü niyetlidir.', '!deniz_bilir'],
      ['deniz', 'Bu arada perşembe Maslak’a geliyorum. Bir müşteri. Öğlen o senin kafene gelirim, şu Yusuf’un kafesine. Görmek istiyorum nerede vakit geçiriyorsun.', 'deniz_bilir'],
      [N, 'Deniz bunu sevgiyle söylüyor ama içinde bir kontrol var. Bir iç mimar mekânı görmeden karar vermez. Seni de.', 'deniz_bilir'],
      [N, 'Telefonun titriyor. Gece on biri on dört geçe. Tıpkı o eylül mailinin cevabı gibi: 22.14 değil ama yakın. Eda.'],
      [N, 'Mesaj: “Uyuma. Yarın sabah dokuzda LinkedIn’e gir. Netra bir ilan açacakmış. Burcu’nun asistanı söyledi. Hangi pozisyon dersin?”'],
      [N, 'Hangi pozisyon. Dün kaldırılan pozisyon mu? Gözlerin kapanmıyor. Yan tarafta Deniz uyuyor, telefonu göğsünde, ekranında fildişi bir davetiye, ya da bir bütçe tablosu.']],
      son: true,
      gelecek: 'Gelecek bölüm: Ofisinin Altında Öğle Yemeği. Netra bir ilan açıyor ve ilandaki iş tanımı tanıdık geliyor. Deniz perşembe öğlen Maslak’a geliyor. Ve bir avukatın bürosunda, nane şekeri kokan bir odada biri sana ilk kez “kaç işçi var o şirkette?” diye soruyor.' }
  }
};
