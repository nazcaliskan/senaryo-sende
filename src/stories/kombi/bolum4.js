import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 4: "Gaz Kokusu"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/KOMBI_KANON.md
// Mekânlar: apartman (merdiven boşluğu, bina girişi), sokak (karlı yokuş), ev (Bülent Abi'nin salonu, dairen), kafe (köşedeki kahveci).
// KARAKTERLER: arda, bulent, ceren, yigit, kaan.
// Okunan önceki bayraklar: k3_dm_ozur / _sil / _yok, k3_anakart_al, bulent_uyar, g2_bulent_ikna, kaan_ceren, form_foto,
//   gece_ceren / gece_arda / gece_dost, k1_tweet_at.
// Büyük kararlar: k4_ara_ceren / k4_ara_187 (d0), k4_post_isimli / k4_post_isimsiz / k4_post_yok (d3).
// Genişletme (2026-12): d0s karda bebeğin maması (g4_mama_kahveci / g4_mama_arda -> d2c, d3) · d2t iki numaradaki teyzenin dişleri
//   (g4_dis_sen / g4_dis_yigit -> d2c).
// Sonraki bölümlerin okuduğu küçük bayraklar: kaan_kayit (delil kayit) / kaan_savun / kaan_sus2, yukari_cek, g4_ceren_gizli, bulent_dava.

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  gorevler: [
    { id: 'k4_gaz', ad: 'Gaz kokusu', alt: 'Gece yarısı merdiven boşluğu gaz kokuyor. Kar yağıyor, 187 kırk dakika uzakta.',
      adimlar: [{ id: 'ara', ad: 'Hemen birini ara' }, { id: 'vana', ad: 'Işığa dokunmadan vanayı kapat' }, { id: 'fener', ad: 'Ceren’e fener tut' }, { id: 'kaan', ad: 'Kaan Bey’in karşısında dur' }],
      gerek: 3,
      odul: { guven: { ceren: +1 }, not: 'Ceren minibüsün torpidosuna bir rakor koyacak, yanına bir not: “Yarım tur değil.”' } },
    { id: 'k4_yan', ad: 'Bina bir aile', yan: true, alt: 'On iki daire, bir sokak, bir kar gecesi.',
      adimlar: [{ id: 'komsu', ad: 'Komşuları karda yalnız bırakma' }, { id: 'ceren', ad: 'Ceren’in adını koru' }],
      gerek: 1,
      odul: { not: 'İki numaradaki teyze apartman grubuna ilk mesajını atacak: bulanık bir kurabiye fotoğrafı.' } }],
  onceki: [
    ['Yiğit’in mesajını okudun, videoyu sildin ve ustasından özür diledin.', 'k3_dm_ozur'],
    ['Yiğit’in istediği videoyu sessizce sildin.', 'k3_dm_sil'],
    ['Yiğit’in mesajını cevapsız bıraktın. Video hâlâ yerinde.', 'k3_dm_yok'],
    ['Ceren peteklerini temizledi ve sana babasının defterini gösterdi.'],
    ['IsıPlus’ın söktüğü anakartı aldın. Ceren “sağlam görünüyor” dedi.', 'k3_anakart_al'],
    ['IsıPlus Bülent Abi’nin kombisini değiştirdi. Gece yarısı merdivende gaz kokusu başladı.']],
  nodes: {
    g4soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısı, kar yağarken on iki dairenin sakinleri pijamalarıyla sokakta duruyor.'],
      [N, 'İki numaradaki teyze takma dişlerini yukarıda unutmuş. Bülent Abi’nin kedisi bir battaniyenin içinden başını çıkarıp kara bakıyor.'],
      [N, 'Yokuşun dibinden eski, beyaz bir minibüs karda kayarak, savrularak yukarı tırmanıyor. Bu gecenin nasıl biteceği, birkaç dakika önce kimi aradığına bağlı.']],
      next: 'd0' },

    d0: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 4 · Gaz Kokusu', on: ['arda'], soru: 'Önce kimi arayacaksın?', lines: [
      [N, 'Kapıyı açınca koku yüzüne çarpıyor; ağır, göz yakan bir çürük yumurta kokusu. Yukarıdan, beşinci kattan geliyor.'],
      [N, 'Arda dördüncü katın sahanlığında pijamasıyla duruyor, elinde telefonu. Seni görünce kollarını sallıyor: “Işığı yakma! Zile de basma!”'],
      [N, 'Arda kapıları yumruğuyla çalıyor, zile dokunmadan. “Kalkın! Gaz var! Aşağı inin!” Uykulu yüzler kapı aralıklarında beliriyor.'],
      [N, 'Beşinci kattan Bülent Abi’nin sesi geliyor: “Ne kokusu? Doğalgaz şirketi! Ben demiştim!” Bülent Abi’nin yeni kombisi bugün takıldı.'],
      [N, 'Telefonunda iki numara var. 187 resmi ve kesin, ama dışarıda kar var ve gelmeleri sürebilir. Ceren ise beş dakika uzakta, bir minibüsün içinde.']],
      ipucu: 'İkisi de gelecek. Ama hangisinin önce geleceği bu gecenin hikâyesini değiştirir.',
      choices: [
        { t: 'Ceren’i ara. Beş dakika uzakta.', to: 'd0b', set: 'k4_ara_ceren', guven: { ceren: +1 }, adim: 'k4_gaz.ara',
          buyuk: 'Gaz kokusunda ilk Ceren’i aradın.' },
        { t: '187’yi ara. Önce resmi ekip.', to: 'd0b', set: 'k4_ara_187', guven: { arda: +1 }, adim: 'k4_gaz.ara',
          buyuk: 'Gaz kokusunda ilk 187’yi aradın.' }] },

    d0b: { set: 'apartman', mood: 'gece', on: ['arda', 'bulent'], lines: [
      [N, 'Ceren ikinci çalışta açıyor. Sesinde uyku yok. “Ana vanayı kapatın, ışığa dokunmayın, herkesi dışarı çıkarın. Beş dakika.” Telefon kapanıyor.', 'k4_ara_ceren'],
      [N, 'Arda arkadan 187’yi arıyor. Kar yüzünden ekip kırk dakika diyor; Arda “Kırk dakika!” diye tekrarlıyor ve kapıları daha hızlı çalmaya başlıyor.', 'k4_ara_ceren'],
      [N, 'Telefondaki memur sakin. Adresi, katı, kokunun nereden geldiğini soruyor. Kar yüzünden ekip kırk dakika uzakta. “Ana vanayı kapatın” diyor, “ışık yakmayın, binayı boşaltın.”', 'k4_ara_187'],
      [N, 'Arda yanında Ceren’in ilanını arıyor: “Ben de onu arıyorum, kırk dakika çok.” Ceren’in sesi telefondan bile duyuluyor: “Geliyorum.”', 'k4_ara_187'],
      [N, 'Kapılar açılıyor; pijamalar, battaniyeler, iki kedi merdivenden aşağı iniyor. Altı numaradaki genç kadın bebeğini sarmış, bir eliyle de katlanmış bir pusetle boğuşuyor.'],
      [N, 'Puseti elinden alıp omzuna atıyorsun. Kadın “Sağ olun” diyor, sesi titriyor; bebek uyanmıyor bile. Bülent Abi en son geliyor, Paşa kucağında, koltuğunun altında bir dosya.'],
      ['bulent', 'Şirketin oyunu bu! Önce basınçla, şimdi kokuyla! Herkes aşağı!'],
      [N, 'Bina girişine geldiğinde etraf zifiri karanlık. Sayaçların orada bir yerde ana vana var ve ışığa dokunmadan onu bulman gerekiyor.']],
      next: 'g4ara' },

    g4ara: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Telefonunun fenerini yere doğru tutuyorsun. Girişin kullanılmayan eski şöminesi, alçı süslemeler, post halı; hepsi karanlıkta bir anda tanınmaz oluyor. Bir de pencere bulman lazım, kokunun çıkacak bir yeri olmalı.']],
      ipucu: 'Vana borunun üstündedir. Bu eski binada borular hep eski ocakların yanından iner.',
      oyun: { tur: 'ara', soru: 'Işığa dokunmadan ana vanayı ve bir pencere bul.', gerek: 2, hak: 2, noktalar: [
        { yer: 'kalorifer', ad: 'Şömine', t: 'Şöminenin yanından inen gaz borusunda sarı bir kol var. Çeyrek tur çeviriyorsun, kol boruya dik duruyor: kapalı.' },
        { yer: 'pencere', ad: 'Duvar pervazı', t: 'Pervazın üstündeki dar pencereyi sonuna kadar açıyorsun. Kar içeri doluyor, koku dışarı çıkmaya başlıyor.' },
        { yer: 'isik', ad: 'Duvar süslemesi', bos: true, t: 'Alçı süslemenin altında lambanın düğmesi var. Elini uzatıp son anda çekiyorsun; gaz varken ışık yakılmaz.' },
        { yer: 'vazo', ad: 'Aslan kabartması', bos: true, t: 'Duvardaki alçı aslanın burnu kırık. Fener ışığında ürkütücü görünüyor ama bu gece işine yaramaz.' },
        { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halının üstünde biri tek terliğini bırakmış.' },
        { yer: 'telefon', ad: 'Şömine rafı', bos: true, t: 'Şömine rafında biri telefonunu unutmuş, ekranda “Anne arıyor” yazıyor. Merdivenden biri bağırıyor: “Telefonum!”' }],
        sonucMetni: { tamam: 'Vana kapalı, pencere açık. Koku hâlâ var ama artık bir yöne gidiyor.', eksik: 'Fenerin titriyor. Vanayı bulamadan dışarı çıkıyorsun.' } },
      choices: [
        { t: 'Ana vanayı kapattın, pencereyi açtın.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_vana', adim: 'k4_gaz.vana', guven: { arda: +1 } },
        { t: 'Vanayı bulamadın.', to: 'g4ara_kotu', set: 'g4_vana_yok' }] },

    g4ara_iyi: { set: 'apartman', mood: 'gece', on: ['arda'], lines: [
      ['arda', 'Kapattın mı? Nasıl bildin? Ben bunu çello derslerinde öğrenmedim.'],
      [N, 'Arda feneriyle elini aydınlatıyor. Elin sarı kolun üstünde ve titremiyor. Sonra ikiniz de dışarı, kara çıkıyorsunuz.']],
      next: 'd0s' },

    g4ara_kotu: { set: 'apartman', mood: 'gece', on: ['arda'], lines: [
      ['arda', 'Çık, hadi çık. Vanayı usta kapatır, biz çıkalım.'],
      [N, 'Arda kolundan çekiyor. Kapının eşiğinde kar yüzüne çarpıyor, arkanda koku hâlâ ağır.']],
      next: 'd0s' },

    // Ek sahne (yan karakter): altı numaradaki kadının bebeği aç; mama yukarıda kaldı. Karşılığı d2c ve d3'te.
    d0s: { set: 'sokak', mood: 'gece', on: ['arda'], soru: 'Bebeğin maması için ne yapacaksın?', lines: [
      [N, 'Altı numaradaki kadının bebeği uyanmış, karın içinde ağlıyor. Kadın onu sallaya sallaya sana dönüyor: “Maması yukarıda kaldı. Biberonu da.”'],
      [N, 'Yukarısı gaz dolu, kimse çıkamaz; Ceren gelene kadar da çıkmamalı. Köşedeki kahvecinin kepengi kapalı ama üstündeki pencerede bir ışık yanıyor; kahveci dükkânın üstünde oturuyor.'],
      ['arda', 'Benim evde süt var. Ceren vanayı açınca ilk ben ısıtırım. Ama o ne zaman olur, bilmiyorum.']],
      ipucu: 'Gece yarısı birinin kepengini çaldırmak ayıp sayılır. Bir bebeği karda bekletmek de.',
      choices: [
        { t: 'Kahvecinin penceresine seslen, onu uyandır.', to: 'd1', set: 'g4_mama_kahveci' },
        { t: '“Arda, vana açılınca süt senden.” Kadına montunu ver.', to: 'd1', set: 'g4_mama_arda', guven: { arda: +1 } }] },

    d1: { set: 'sokak', mood: 'gece', on: ['ceren', 'arda'], lines: [
      [N, 'Sokakta on iki dairenin sakinleri karın içinde bekliyor. İki numaradaki teyze dişsiz ağzıyla “Dişlerim yukarıda kaldı” diye söyleniyor.'],
      [N, 'Yokuşun dibinden bir motor sesi yükseliyor. Beyaz minibüs karın içinde kayarak, savrularak tırmanıyor ve kaldırımın kenarında yan yatmaya yakın duruyor. Ceren inip alet çantasını alıyor.', 'k4_ara_ceren'],
      [N, 'Yirmi dakika sonra yokuşun dibinden bir motor sesi yükseliyor. Beyaz minibüs karın içinde kayarak tırmanıyor; Ceren inip alet çantasını alıyor. Yolda iki kez saplanmış, tulumunun dizleri kar içinde.', 'k4_ara_187'],
      [N, 'Ceren kimseye bir şey sormadan bina girişine yürüyor. Şöminenin yanındaki sarı kola bakıp başını sallıyor: “Doğru yön.”', 'g4_vana'],
      [N, 'Ceren kimseye bir şey sormadan bina girişine yürüyor, karanlıkta şöminenin yanındaki ana vanayı bulup kapatıyor.', 'g4_vana_yok'],
      ['ceren', 'Ben yukarı çıkıyorum. Biri fener tutsun. Işık yok, telefonun ışığı bile kombinin yanında yanmayacak, el feneri.'],
      [N, 'Tam o sırada yokuştan biri koşarak geliyor: Yiğit. Montunun altından pijaması görünüyor, elinde boru anahtarı. “Ustam aradı” diyor nefes nefese. “Uyuyordum, anahtarı kaptım geldim.”'],
      [N, 'Ceren ona bakmadan “Aşağıda kal, komşuları say” diyor. Herkes birbirine bakıyor. Arda bir adım atıyor ama gözü iki numaradaki teyzede kalıyor; teyze titriyor.']],
      ipucu: 'Bu gece yukarıda olan biten, bir gün birilerinin önünde anlatılacak.',
      choices: [
        { t: 'Feneri al. “Ben tutarım, önden git.”', to: 'd1b', set: 'yukari_ceren', guven: { ceren: +1 }, adim: 'k4_gaz.fener' },
        { t: '“Arda tutsun. Ben komşularla kalayım.”', to: 'd1b', set: 'yukari_komsu', guven: { arda: +1 }, adim: 'k4_yan.komsu' },
        { t: 'Telefonunun kamerasını aç. “Arkadan gelirim, her şeyi kaydederim.”', to: 'd1b', set: 'yukari_cek', guven: { hesap: +1, ceren: -1 }, adim: 'k4_gaz.fener' }] },

    d1b: { set: 'apartman', mood: 'gece', on: ['ceren'], lines: [
      [N, 'Beşinci kata kadar Ceren’in önünde fener tutuyorsun. Koku her basamakta biraz daha ağırlaşıyor, Ceren tulumunun yakasını burnuna çekiyor.', 'yukari_ceren'],
      [N, 'Arda feneri alıp Ceren’in peşinden yukarı çıkıyor. Sen iki numaradaki teyzenin omzuna kendi montunu koyuyorsun; teyze “Allah razı olsun, sen de dişsizlere iyi bakarsın” diyor.', 'yukari_komsu'],
      [N, 'Kameranı açıp Ceren’in arkasından çıkıyorsun. Ceren bir kez dönüp merceğe bakıyor ama bir şey demiyor; sonra Arda’nın tuttuğu fenerin ışığında yürümeye devam ediyor.', 'yukari_cek'],
      [N, 'Bülent Abi’nin mutfağında yeni kombi duvarda parlıyor; üstünde turuncu bir etiket var: “IsıPlus · Montaj · Kontrol edildi.”'],
      [N, 'Ceren kombinin altına eğilip gaz borusunun rakoruna dokunuyor. Rakor elinde dönüyor. Yarım tur gevşek.'],
      ['ceren', 'Conta da yerinde değil. Bu kombi takılmamış, duvara asılmış.'],
      [N, 'Ceren anahtarı alıp rakoru sıkıyor, contayı yerine oturtuyor ve köpüklü suyla sızıntıyı kontrol ediyor. Köpük kabarmıyor. Sonra etiketin fotoğrafını çekiyor; etiketin köşesinde “K.T.” diye bir paraf var.']],
      next: 'd1c' },

    d1c: { set: 'apartman', mood: 'gece', on: ['ceren'], lines: [
      [N, 'İnerken Ceren dördüncü katın sahanlığında bir an duruyor ve basamağa oturuyor. Fenerin ışığı ayaklarının dibinde bir daire çiziyor.'],
      ['ceren', 'İki dakika. Dizlerim titriyor, kimse görmesin.'],
      [N, 'Yanına oturuyorsun. Merdiven boşluğunda yalnızca kar sesi var; dışarıdan biri gülüyor, biri bir köpeği çağırıyor.'],
      ['ceren', 'Babam da bir gece böyle bir binayı boşaltmıştı. Ben on dört yaşındaydım, fener bendeydi. Sabah eve dönünce annem ona bağırmıştı, “Ölseydin ne olacaktı?” diye.'],
      ['ceren', 'Babam da “Ölmedim ama” demişti. Annem o gün ilk defa güldü sonra.'],
      [N, 'Ceren ellerine bakıyor. Gaz kokusu tulumuna sinmiş, tırnaklarının kenarında yine o siyah iz var.'],
      ['ceren', 'Bu etiket. K.T. Ben bu parafı biliyorum ama nereden bildiğimi hatırlamıyorum.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Annen haklıymış.', y: 0, cevap: 'İkisi de haklıydı. Sorun da oydu.' }, { t: '(omzuna dokun)', y: 1, guven: { ceren: +1 }, cevap: 'Tamam. Kalkıyorum.' }, { t: 'Hadi inelim, soğuk.', y: -1, cevap: 'Haklısınız.' }] }],
      next: 'd2' },

    d2: { set: 'sokak', mood: 'gece', on: ['kaan', 'ceren', 'bulent'], sure: 10, soru: 'Kaan Bey’e ne yapacaksın?', lines: [
      [N, '187 ekibi kar zinciriyle geliyor, ölçüm yapıp on beş dakika sonra iniyor. Şef elli yaşlarında, bıyıklı bir adam; bir tutanak yazıp herkese okuyor: “Rakor gevşek, montaj hatası. Usta sızıntıyı gidermiş.”'],
      [N, 'Şef tutanağın bir kopyasını Ceren’e uzatıyor. “Sizin işiniz değil ama sizin sayenizde” diyor. Ceren kâğıdı katlayıp tulumuna koyuyor.'],
      [N, 'Şef dönüp vanayı kimin kapattığını soruyor. Arda seni gösteriyor. Şef başını sallıyor: “Işığa dokunmamışsınız. İnsanların yarısı ilk iş ışığı yakar.”', 'g4_vana'],
      [N, 'O sırada yokuşun başında siyah bir araba duruyor ve gecenin biri buçuğunda takım elbiseli Kaan Bey iniyor. Bülent Abi onu görünce bir adım geri çekiliyor.'],
      ['kaan', 'Bülent Bey, çok geçmiş olsun. Ama bir şey sormam lazım: kombinize yetkisiz biri müdahale etti mi? Garanti bunu kapsamaz.'],
      [N, 'Kaan Bey Ceren’e bakıyor. Yalanı herkesin önünde kuruyor: gaz kaçtıysa sebebi Ceren’in dokunuşuymuş. Telefonu elinde, birine mesaj yazıyor.']],
      ipucu: 'Kaan Bey bu gecenin hikâyesini şimdi yazıyor. Sen de yazabilirsin, başka bir şekilde.',
      choices: [
        { t: '“Kaan Bey, ben oradaydım. Rakoru sizin teknisyeniniz yarım tur bırakmış.”', to: 'd2b', set: 'kaan_savun', guven: { ceren: +1, yigit: +1 }, adim: 'k4_gaz.kaan' },
        { t: 'Telefonunun ses kaydını başlat. Kaan Bey konuşsun.', to: 'd2b', set: 'kaan_kayit', delil: 'kayit', guven: { hesap: +1 }, adim: 'k4_gaz.kaan' },
        { t: 'Bir şey söyleme. Tutanak zaten gerçeği yazıyor.', to: 'd2b', set: 'kaan_sus2', varsayilan: true }] },

    d2b: { set: 'sokak', mood: 'gece', on: ['kaan', 'ceren', 'bulent'], lines: [
      [N, 'Kaan Bey’in gülümsemesi bu sefer geri gelmiyor. “Sizi bir avukatla tanıştırmam gerekecek gibi” diyor. 187 şefi tutanağı ona gösteriyor; Kaan Bey okumadan geri veriyor.', 'kaan_savun'],
      [N, 'Kaan Bey birkaç adım öteye çekilip telefonla konuşuyor. Kayıt açık telefonun cebinde: “Gaz kaçağına yetkisiz müdahale deyin. Rakor kelimesi geçmesin. Bağımsız usta girdiyse garanti bozuldu deyin.”', 'kaan_kayit'],
      [N, 'Sesini çıkarmıyorsun. Kaan Bey Bülent Abi’ye bir kartvizit verip “Yarın her şeyi konuşuruz” diyor ve arabasına dönüyor. Ceren arkasından bakıyor, bir şey demiyor.', 'kaan_sus2'],
      [N, 'Saat ikiyi geçiyor. 187 gidiyor, Kaan Bey gidiyor. Ana vanayı Ceren açıyor ve komşular yukarı çıkıyor.'],
      [N, 'Bülent Abi apartmanın kapısında Paşa’yı kucaklamış, Ceren’e bakıyor. Elli beş yıllık bir trafik polisinin özür dilemeyi bilmediği yüzünden belli.'],
      ['bulent', 'Kızım. Sen bana söylemiştin. Ben dinlemedim.', 'bulent_uyar'],
      ['bulent', 'Kızım, bir çay içelim. Hepimiz. Benim evde, pencereler açık ama soba var.']],
      next: 'd2t' },

    // Ek sahne (gündelik): iki numaradaki teyzenin takma dişleri yukarıda. Karşılığı d2c'de.
    d2t: { set: 'apartman', mood: 'gece', on: ['yigit'], soru: 'Teyzenin dişlerini kim getirecek?', lines: [
      [N, 'Merdiven kapısında iki numaradaki teyze kolunu tutuyor. “Evladım” diyor, ağzını eliyle kapatarak. “Dişlerim. Lavabonun yanında, bardakta.”'],
      [N, 'Yiğit uykulu gözlerle yanında duruyor, boru anahtarı hâlâ elinde. “Ben getiririm” diyor. “Ustamın işi bitti, benim işim başlasın.” Esneyerek söylüyor ama ciddi.']],
      ipucu: 'Bu gece herkes bir şey kurtardı. Teyzenin dişleri de bir şey.',
      choices: [
        { t: '“Ben getiririm teyze. Bardağıyla.”', to: 'd2c', set: 'g4_dis_sen' },
        { t: 'Yiğit’e bırak: “Koş, bardağı dökme.”', to: 'd2c', set: 'g4_dis_yigit', guven: { yigit: +1 } }] },

    d2c: { set: 'ev', mood: 'gece', on: ['bulent', 'ceren', 'arda'], lines: [
      [N, 'Gece üç. Bülent Abi’nin salonunda on kişi var; pencereler hâlâ aralık, kar içeri giriyor ama soba yanıyor.'],
      [N, 'İki numaradaki teyze senin getirdiğin bardaktan dişlerini takmış, kurabiye dağıtıyor. Sana iki tane veriyor.', 'g4_dis_sen'],
      [N, 'İki numaradaki teyze dişlerini takmış, kurabiye dağıtıyor. Yiğit’e “Kemal’in çırağı bu, terbiyeli” diyor; Yiğit kızarıyor.', 'g4_dis_yigit'],
      [N, 'Altı numaradaki bebek, kahvecinin yolladığı ılık sütü içip sobanın önünde uyumuş. Kahveci pijamasının üstüne montunu giyip kapıda çayını içiyor; terlikleri karda ıslanmış.', 'g4_mama_kahveci'],
      [N, 'Arda bir tencerede süt ısıtıyor. Bebek bir yudum alıp uyuyor, Arda biberonu bir çellonun yayı gibi tutuyor.', 'g4_mama_arda'],
      ['bulent', 'Ben bu binanın on iki yıllık yöneticisiyim. Her şeyin arkasında doğalgaz şirketini aradım. Meğer kapıdan kendim almışım.'],
      [N, 'Kimse gülmüyor. Ceren çay bardağını iki eliyle tutuyor, gözleri yorgunluktan kızarmış.'],
      ['bulent', 'Bu Kaan’a dava açalım mı? Ben polislikten bilirim, tutanak elimizde.'],
      [N, 'Bülent Abi sana bakıyor. Bütün salon sana bakıyor; nedense bu gecenin ortasında karar senden bekleniyor.']],
      ipucu: 'Bülent Abi dava açmak istiyor. Bunun bedelini en çok kimin ödeyeceğini düşün.',
      choices: [
        { t: '“Önce Ceren’e soralım. Adı geçecek olan o.”', to: 'g4salon', set: 'bulent_sor', guven: { ceren: +1 } },
        { t: '“Açalım abi. Tutanak var, tanık var.”', to: 'g4salon', set: 'bulent_dava', guven: { yigit: +1 } }] },

    g4salon: { set: 'ev', mood: 'gece', on: ['bulent', 'ceren', 'arda'], lines: [
      [N, 'Ceren bardağını bırakıyor. “Dava açarsanız adım geçer” diyor. “Şirket adımı bilirse iş vermez, bayi de parça vermez. Şimdilik bekleyin.” Bülent Abi başını sallıyor.', 'bulent_sor'],
      [N, 'Bülent Abi dosyasını açıp bir dilekçe taslağı yazmaya başlıyor bile. Ceren bir şey diyecek oluyor, demiyor; çayından bir yudum alıyor.', 'bulent_dava']],
      next: 'g4salon2' },

    g4salon2: { set: 'ev', mood: 'gece', on: ['bulent', 'ceren', 'arda'], lines: [
      ['bulent', 'Bir karar aldım, yöneticilik yetkimle. Bu binanın ustası bundan sonra Ceren.'],
      ['ceren', 'Bülent Abi, ben yetkili değilim.'],
      ['bulent', 'Benim gözümde yetkilisin. Herkes oy versin.'],
      [N, 'On el kalkıyor. İki numaradaki teyze iki elini birden kaldırıyor. Arda sabah dörtte bir çello konseri teklif ediyor, kimse reddetmiyor ama Bülent Abi “Komşular uyuyor” diyor.'],
      [N, 'Yiğit köşede, Ceren’in onu aradığı saatten beri burada; kucağında Paşa, uyuyakalmış. Uykusunda “Rakor... yarım tur...” diye mırıldanıyor.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Ben de oy veriyorum.', y: 1, ifade: 'gulumse', cevap: 'Oy verilmez, el kaldırılır.' }, { t: '(el kaldır)', y: 1 }, { t: 'Yetki böyle verilmez.', y: -1, cevap: 'Bu binada verilir.' }] }],
      next: 'd2d' },

    d2d: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Şafak sökerken kendi dairene iniyorsun. Bir saat uyuyup uyumadığını bilmiyorsun; pencereden yokuşa bakıyorsun.'],
      [N, 'Yokuşta çocuklar kayıyor. Kızakları yok; IsıPlus’ın dün kapı kapı dağıttığı plastik broşürlerin üstüne oturmuşlar. Broşürde “Gönül Rahatlığı” yazıyor ve her inişte biri kar içine yuvarlanıyor.'],
      [N, 'Apartmanın önüne bir kardan adam dikilmiş. Başında bere, boynunda bir kombi hortumu, göğsünde bir kâğıt: “Teşekkürler Ceren Usta.”'],
      [N, 'Kardan adamın fotoğrafını çekerken telefonun titriyor. Ceren minibüsten yazıyor.']],
      next: 'g4sohbet' },

    g4sohbet: { set: 'ev', mood: 'safak', lines: [
      [N, 'Ceren minibüsünü yokuşun dibinde bırakmak zorunda kalmış; kar zinciri bagajda, bagaj donmuş.']],
      ipucu: 'Ceren bir şey rica edecek. Görünen ustanın başına ne geldiğini biliyor.',
      oyun: { tur: 'sohbet', kim: 'ceren', soru: 'Ceren minibüsten yazıyor.', akis: [
        ['ceren', 'minibüs yokuşun dibinde kaldı. bagaj donmuş'],
        ['ceren', 'gülme. biliyorum gülüyorsunuz'],
        { secenek: [
          { t: 'Gülmüyorum. Geliyorum, iteriz.', y: 1, cevap: [['ceren', 'gelmeyin. uyuyun. kendime usta çağırdım, kendimi']] },
          { t: 'Gülüyorum.', y: 0, cevap: [['ceren', 'iyi. biri gülsün bu gece']] },
          { t: 'Taksi çağır Ceren.', y: -1, cevap: [['ceren', 'taksi minibüsü çekmez']] }] },
        ['ceren', 'bülent abi bu geceyi gruba yazacakmış. adımı yazmasın. şirket görür'],
        { secenek: [
          { t: 'Yazmasın. Ben söylerim.', y: 1, sonuc: 'koru', cevap: [['ceren', 'sağ olun. görünen usta işsiz kalır, babamdan biliyorum']] },
          { t: 'Yazsın. Herkes bilsin.', y: -1, sonuc: 'bilsin', cevap: [['ceren', 'herkes biliyor zaten. bir de şirket bilecek']] }] }],
        sonucMetni: { koru: 'Ceren bir rakor fotoğrafı yolluyor. Altında tek kelime var: “sağlam.”', bilsin: 'Ceren çevrimdışı oluyor. Yokuşun dibinde bir minibüsün farları sönüyor.' } },
      choices: [
        { t: 'Ceren’in adını koruyacaksın.', to: 'd3', sonuc: 'koru', set: 'g4_ceren_gizli', guven: { ceren: +1 }, adim: 'k4_yan.ceren' },
        { t: 'Herkesin bilmesini istedin.', to: 'd3', sonuc: 'bilsin', set: 'g4_ceren_acik', guven: { hesap: +1 } },
        { t: 'Ceren’le yazıştın.', to: 'd3', set: 'g4_ceren_gizli' }] },

    d3: { set: 'kafe', mood: 'safak', on: [], soru: 'Bu geceyi hesabında anlatacak mısın?', lines: [
      [N, 'Sabah sekiz, köşedeki kahveci. Hiç uyumadın, gözlerin kum dolu. Önündeki kahve çoktan soğumuş.'],
      [N, 'Kahveci hesabı almıyor. “Gece beni uyandıran sendin” diyor. “İyi ki uyandırdın. Bu sabahın kahvesi benden.”', 'g4_mama_kahveci'],
      [N, 'Bu gece olanlar bir hikâye: yetkili bir servis rakoru yarım tur bırakmış, bağımsız bir usta binayı kurtarmış, satış müdürü de suçu ustaya atmaya çalışmış.'],
      [N, 'Elinde bir de video var: Ceren’in fener ışığında gevşek rakoru gösterdiği on saniye.', 'yukari_cek'],
      [N, 'Bu tam bir @KiraciGunlugu hikâyesi. Bir saatte bir milyon kişiye ulaşır, IsıPlus’ın adı da ağızdan ağıza dolaşır.'],
      [N, 'Ama Ceren adının geçmesini istemiyor. Şirket görür, bayi parça vermez, dedi.', 'g4_ceren_gizli'],
      [N, 'Telefonuna Selin’den bir mesaj düşüyor: “Cihangir’de gaz kaçağı haberi var, bizim bina mı? Bunu yazmazsan başkası yazar.” Arkasından bir mesaj daha: “Bu, hesabı bir anda büyütür.”'],
      [N, 'Kahveci bardağını tazelerken ekranına bir bakış atıyor. Taslak açık, imleç yanıp sönüyor.']],
      ipucu: 'Dört yüz bin kişi bu geceyi senin ağzından duyabilir. Ya da hiç duymaz.',
      choices: [
        { t: 'Hepsini yaz. IsıPlus’ın adıyla, rakorla, Kaan Bey’le.', to: 'd3b', set: 'k4_post_isimli', guven: { hesap: +2, ceren: -1 },
          buyuk: 'Gaz gecesini IsıPlus’ın adıyla yazdın. Bir milyon kişi okudu.' },
        { t: 'Yaz ama isim verme: “Bir yetkili servis, bir usta, bir gece.”', to: 'd3b', set: 'k4_post_isimsiz', guven: { hesap: +1 },
          buyuk: 'Gaz gecesini isim vermeden anlattın.' },
        { t: 'Yazma. Bu Ceren’in hikâyesi, senin hesabının değil.', to: 'd3b', set: 'k4_post_yok', guven: { ceren: +1, hesap: -1 },
          buyuk: 'Gaz gecesini hesabına yazmadın. Ceren’in hikâyesi onda kaldı.' }] },

    d3b: { set: 'kafe', mood: 'safak', on: [], lines: [
      [N, 'Yazıyorsun: rakoru, etiketi, parafı, yarım turu. Kaan Bey’in adını yazmıyorsun ama IsıPlus’ınkini yazıyorsun. Gönderdikten bir saat sonra paylaşım bir milyon kişiye ulaşıyor.', 'k4_post_isimli'],
      [N, 'Ceren’in adını yazmasan da yorumlarda biri minibüsü tanıyor: “Bu Usta Kemal Isı, Cihangir’deki kız.” İnsanlar numarasını sormaya başlıyor.', 'k4_post_isimli'],
      [N, 'Videoyu da ekliyorsun. Fener ışığında bir el gevşek rakoru gösteriyor, yüz görünmüyor.', 'k4_post_isimli'],
      [N, 'Öğleye doğru IsıPlus’ın kurumsal hesabı bir açıklama yayımlıyor: “Söz konusu olayda yetkisiz müdahale tespit edilmiştir.” Yorumlar açıklamayı yerden yere vuruyor.', 'k4_post_isimli'],
      [N, '“Bir yetkili servis, bir usta, bir gece” diye başlayan bir paylaşım yazıyorsun. Kimseyi adıyla anmıyorsun ama yorumlarda herkes hangi servis olduğunu tahmin ediyor.', 'k4_post_isimsiz'],
      [N, 'Taslağı silip telefonu ters çeviriyorsun. Bir saat sonra Ceren’den bir mesaj geliyor: “Grupta gördüm, Bülent Abi adımı yazmamış. Siz mi söylediniz? Teşekkürler.”', 'k4_post_yok'],
      [N, 'Öğleden sonra Ceren arıyor. Sesi yorgun. “Telefonum susmuyor” diyor. “Yarısı müşteri, yarısı şirket. Bayi bu sabah ‘bir süre parça veremeyiz’ dedi.” Sonra bir süre susuyor. “Kim yazdıysa, iyi niyetle yazmıştır herhalde.”', 'k4_post_isimli'],
      [N, 'Kahveden çıktığında kar durmuş, Cihangir bembeyaz. Yokuşun dibinde minibüs hâlâ karın içinde ama bagajı açık: biri zinciri çıkarmış.'],
      [N, 'Apartmanın önündeki kardan adamın göğsündeki kâğıt rüzgârda kıpırdıyor. Bülent Abi yanına bir kâğıt daha iliştirmiş: “Bina toplantısı pazar. Gündem: Ceren Usta.”'],
      [N, 'Eve dönüp yatağa uzanıyorsun. Tam gözlerin kapanırken telefon titriyor: Nadir Bey, Antalya’dan, üç dakikalık bir sesli mesaj.']],
      next: 'd3c' },

    d3c: { set: 'ev', on: ['nadir'], lines: [
      ['nadir', 'Evladım, haberlerde Cihangir’de gaz kaçağı diyorlar! Bizim bina mı? Bülent telefonu açmıyor. Kombi patladı mı, ev yandı mı?'],
      ['nadir', 'Bir de dört yüz bin kişiye yazacağım demiştin ya, internette bir yazı dolaşıyor, bizim sokak. Sen mi yazdın onu?', 'k2_nadir_tehdit'],
      ['nadir', 'Atalarımız ne demiş, ev sahibinin derdi kiracının derdidir. Ya da tam tersi. Ara beni.'],
      [N, 'Nadir Bey ilk kez kombiyi değil, evi soruyor. Sesi yaşlı ve gerçekten telaşlı; arkada bir martı bağırıyor.'],
      [N, 'Ona ne anlatacağını düşünüyorsun. Gece olanları bilmesi gerekiyor, ama IsıPlus’ın adını duyarsa ne yapacağını kestiremiyorsun.']],
      ipucu: 'Nadir Bey Antalya’dan çok şey duyar ama az şey görür. Ona neyi görmesini istersin?',
      choices: [
        { t: 'Ara ve her şeyi anlat: yetkili servis, gevşek rakor, Ceren.', to: 'd3d', set: 'nadir_anlat', guven: { ceren: +1 } },
        { t: 'Kısa yaz: “Ev sağlam Nadir Bey, merak etmeyin.”', to: 'd3d', set: 'nadir_kisa' }] },

    d3d: { set: 'ev', on: ['nadir'], lines: [
      [N, 'Nadir Bey telefonu açınca hiç sözünü kesmeden dinliyor. Sonunda uzun bir sessizlik oluyor. “O kız” diyor. “Kemal’in kızı. Kemal benim kombiyi on beş yıl önce kurmuştu.”', 'nadir_anlat'],
      ['nadir', 'Bir teşekkür borcum var demek. Atalarımız ne demiş, borç borçtur. Bunu ben demiş olayım.', 'nadir_anlat'],
      [N, 'Nadir Bey bir başparmak yolluyor. Arkasından bir güneş, bir de portakal.', 'nadir_kisa'],
      [N, 'Telefonu bırakıp akşama kadar uyuyorsun. Uyandığında hava kararmış ve kapı çalıyor.']],
      next: 'd4' },

    d4: { set: 'ev', mood: 'gece', son: true, on: ['yigit'], lines: [
      [N, 'Kapıda Yiğit duruyor, yalnız. Elinde bir poşet var, içinde iki boyoz. “Ustam yolladı” diyor. “Dün geceki fener için.”'],
      [N, 'İçeri buyur ediyorsun. Laptopun salondaki masada açık kalmış, ekranda @KiraciGunlugu’nun paneli var; bu sabahki paylaşımın altında bin yorum.', 'k4_post_isimli'],
      [N, 'İçeri buyur ediyorsun. Laptopun salondaki masada açık kalmış, ekranda @KiraciGunlugu’nun paneli ve bu sabahki isimsiz paylaşım duruyor.', 'k4_post_isimsiz'],
      [N, 'İçeri buyur ediyorsun. Laptopun salondaki masada açık kalmış, ekranda @KiraciGunlugu’nun mesaj kutusu ve Yiğit’in kendi yazdığı mesajlar duruyor.', 'k4_post_yok'],
      [N, 'Yiğit boyozları masaya bırakırken ekrana bakıyor. Bir saniye, iki saniye. Yüzü değişmiyor ama elleri poşetin içinde kalıyor.'],
      [N, 'Yiğit bir şey demeden boyozları tabağa diziyor. Bir tanesini yanlış yerden tutup ikiye bölüyor, iki yarıyı yan yana koyuyor.'],
      [N, 'Yavaşça sana dönüyor. Ağzını açıyor, kapatıyor, bir daha açıyor. “Bu sizin hesabınız mı?”']],
      gelecek: 'Yiğit soruyor, İstanbul bir metre kara gömülüyor ve elektrikler kesilen bir apartmanda biri yarım kalan bir parçayı bitirmek üzere.' }
  }
};
