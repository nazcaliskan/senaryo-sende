import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 2: "Ev Sahibi Antalya’da"
// Kanon: docs/KOMBI_KANON.md
// Mekânlar: ev (dairen), apartman (Arda'nın dairesi, merdiven), sokak (apartman önü), kafe (Selin'le akşam), ev (gece).
// KARAKTERLER: nadir (sesli mesaj), ceren, yigit, arda, kaan, bulent, selin.
// Okunan önceki bayraklar: tweet_at / tweet_sil / tweet_taslak, arda_kiz / arda_yardim / arda_saka, grup_yaz / grup_bulent,
//   usta_yetkili / usta_bagimsiz / usta_anne, ceren_kahve / ceren_izle / ceren_laf, minibus_sus / minibus_sor.
// Bu bölümün bayrakları:
//   nadir_kanun / nadir_tatli / nadir_tehdit     ev sahibine cevap
//   video_sor / video_degistir / video_takip     Yiğit videodan bahsedince
//   konser_evet / konser_hayir / konser_ceren    Arda'nın konser daveti
//   kaan_ceren / kaan_sus / kaan_brosur          IsıPlus'ın satıcısı kapıda
//   selin_hayir / selin_zaman / selin_metin      Selin'in iki yüz binlik teklifi

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['İstanbul’un en soğuk gecesinde kombin öldü.'],
    ['Gece üçte kombi şakası attın. Dört yüz bin kişi güldü.', 'tweet_at'],
    ['Üst kattaki Arda’nın peteği tavanını ıslattı. Vanayı birlikte kapattınız.', 'arda_yardim'],
    ['Kapına gelen usta Ceren’di. Kombini iki saatte çalıştırdı.'],
    ['Pencereden minibüse baktın: Usta Kemal Isı. Sekiz ay önce videosunu paylaştığın usta.']],
  gorevler: [
    { id: 'k2_ev', ad: 'Kombi kimin?', alt: 'Ev sahibi “kombi kiracıya aittir” diyor. Değildir. Bir de sokakta takım elbiseli biri ustalara laf atıyor.',
      adimlar: [{ id: 'nadir', ad: 'Nadir Bey’e kanunu hatırlat' }, { id: 'bulent', ad: 'Bülent Abi’ye kimin haklı olduğunu göster' }, { id: 'arda', ad: 'Arda’nın davetine cevap ver' }], gerek: 2,
      odul: { guven: { hesap: +1 }, not: 'Takipçilerin sana daha çok güveniyor · sezon ipucu: Kaan Bey her binaya aynı broşürü bırakıyor.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g2soguk, Antalya'dan sesli mesaj), Yiğit'le banyoda uzun konuşma (g2yigit,
    // KiraciGunlugu hayranı), Arda'yla yazışma (g2arda), Bülent Abi'ye göster (g2kanit), Selin'e süreli karar (b4).
    g2soguk: { set: 'ev', soguk: true, lines: [
      [N, 'Antalya. Bir balkonda bir hasır koltuk, bir portakal ağacı, yetmiş yaşında bir adam. Elinde telefon, ağzına yakın tutuyor.'],
      [N, 'Kırk saniyelik bir sesli mesaj kaydediyor. İlk otuz saniyesi bir atasözü: “Kiracı kombiyi sever, ev sahibi kirayı.”'],
      [N, 'Son on saniyesi bir cümle: “Kombi kiracıya aittir.” Gönder tuşuna basıyor. Portakal ağacından bir yaprak düşüyor.'],
      [N, 'O mesaj İstanbul’da bir banyoya düşecek. Banyoda o sırada bir usta ve bir çırak olacak.']],
      next: 'b0' },

    g2yigit: { set: 'ev', on: ['yigit'], tepki: [
      { satir: 1, secenekler: [{ t: 'Tanımıyorum.', y: 0, cevap: 'Tanımamak olmaz! Açayım mı?' }, { t: 'Duymuştum.', y: 1, cevap: 'Duymuştun! Değil mi, efsane!' }, { t: 'Saçma bir hesap.', y: -1, ifade: 'uzgun', cevap: 'Saçma değil. Bazen haksız ama.' }] },
      { satir: 9, secenekler: [{ t: 'Bence o da üzülüyordur.', y: 1, ifade: 'uzgun', cevap: 'Umarım. Üzülsün biraz.' }, { t: '(sus)', y: 0 }, { t: 'İnternet işte.', y: -1, cevap: 'İnternet değil. Bir insan yazdı onu.' }] }], lines: [
      [N, 'Ceren kombinin içinde kayboluyor. Yiğit banyonun kapısında, alet çantasını tutuyor, telefonuna bakıyor, gülüyor, yine bakıyor.'],
      ['yigit', 'KiraciGunlugu’nu biliyor musun? Ev sahipleriyle dalga geçen hesap. Dört yüz bin takipçi.'],
      [N, '“Biliyorum” diyorsun. Fazla hızlı diyorsun. Yiğit fark etmiyor.'],
      ['yigit', 'Dün gece kombi şakası yaptı. Gece üçte! Adamın da kombisi bozulmuş olabilir. Ya da kadının. Kimse bilmiyor kim olduğunu.'],
      [N, '“Kim olduğu önemli mi?” diyorsun. Sesin ince çıkıyor. Boğazını temizliyorsun.'],
      ['yigit', 'Önemli! Ben onunla tanışmak istiyorum. Kahve ısmarlarım. Sonra bir şey soracağım.'],
      [N, '“Ne soracaksın?” diyorsun. Yiğit telefonunu cebine koyuyor. Gülüşü yavaşça gidiyor.'],
      ['yigit', 'Sekiz ay önce bir video attı. Ustamın videosu. Ustam kombiyle tartışıyordu, ben de oradaydım, kamera arkasında değil, yanında.'],
      [N, 'Banyodan bir anahtar sesi geliyor. Ceren söylenerek bir somunu sıkıyor. Duymuyor. Ya da duymazdan geliyor.'],
      ['yigit', 'O videodan sonra müşterilerimiz yarıya düştü. Usta Kemal’in dükkânı. Ustam hiç bahsetmez ama ben biliyorum.'],
      [N, '“Sence o hesap bunu biliyor mu?” diyorsun. Yiğit omuz silkiyor. On dokuz yaşında, dünyanın en ağır omuz silkişi.'],
      ['yigit', 'Bilmiyordur. Bilse silerdi. Ben öyle düşünüyorum. Yoksa takip etmezdim.']],
      next: 'b2' },

    g2arda: { set: 'apartman', on: ['arda'], lines: [
      [N, 'Merdivenden inerken telefonun titriyor. Arda. Bir kat yukarıdan, kapısının ardından yazıyor. Yüz yüze söyleyemediklerini.']],
      ipucu: 'Arda bir daveti üç kere yazıp siliyor. Bir cevabı da öyle bekliyor.',
      oyun: { tur: 'sohbet', kim: 'arda', soru: 'Arda konser davetini yazıyla netleştiriyor.', akis: [
        ['arda', 'cuma 20.00. küçük bir salon. kırk kişilik'],
        ['arda', 'ön sıra senin. yani istersen. istemezsen arka sıra da var. arka sıradan daha iyi duyulur aslında'],
        { secenek: [
          { t: 'Ön sıra. Kesin.', y: 1, cevap: [['arda', 'tamam. kesin. not aldım'], ['arda', 'bir kalemle. kağıda']] },
          { t: 'Belki gelirim, söz veremem.', y: 0, cevap: [['arda', 'belki de güzel bir kelime. ben belkiyi severim']] },
          { t: 'Ceren de gelebilir mi?', y: 0, cevap: [['arda', 'tabii. iki kişilik ön sıra var. üç kişilik de olur. sandalye getiririm']] }] },
        ['arda', 'bir de tavanın. bir usta tanıdığım var, boyacı. ben öderim'],
        ['arda', 'yani borcumu ödemek için. yani sadece onun için'],
        { secenek: [
          { t: 'Boyacıyı da konsere getir.', y: 1, cevap: [['arda', 'getiririm. o da ön sıra']] },
          { t: 'Tavan beklesin, önce konser.', y: 1, cevap: [['arda', 'tamam. konser. sonra tavan. sonra belki çay']] },
          { t: 'Sadece onun için mi?', y: -1, cevap: [['arda', 'yazıyor...'], ['arda', 'evet. sadece onun için. galiba']] }] }],
        sonucMetni: { iyi: 'Arda bir nota emojisi gönderiyor. Sonra bir tane daha. Sonra sessizlik. Yukarıdan bir çello sesi geliyor. Parça bu sefer biraz daha uzun.', orta: 'Arda “tamam” yazıyor. Sonra “tamam” yazdığına pişman oluyor gibi bir “görüldü”.', kotu: 'Arda yazmayı bırakıyor. Yukarıdan bir şey düşüyor. Muhtemelen bir nota sehpası.' } },
      choices: [
        { t: 'Arda’nın davetine cevap verdin.', to: 'b3', sonuc: 'iyi', adim: 'k2_ev.arda' },
        { t: 'Arda’yla yazıştın.', to: 'b3' }] },

    g2kanit: { set: 'sokak', on: ['bulent', 'ceren'], lines: [
      ['bulent', 'Şimdi ben kime inanayım? Takım elbiseli diyor ki bağımsız ustalar merdiven altı. Bu kız diyor ki o kombi değişmez. Bana bir şey göster.']],
      ipucu: 'Bülent Abi her şeyi doğalgaz şirketine bağlar. Ama bir faturaya da bakar, rakamlar onun dili.',
      oyun: { tur: 'kanit', kim: 'bulent', soru: 'Bülent Abi’ye kimin haklı olduğunu göster.', esyalar: [
        { id: 'fatura', ad: 'Ceren’in el yazısı fişi', t: 'Elektrot temizliği, işçilik. Toplam: dört yüz lira. Altında: “Parça yarın, fiyat aynı.”', sonuc: 'dogru', tepki: 'Bülent Abi fişi okuyor. “Dört yüz mü?” diyor. “Takım elbiseli yirmi iki bin dedi. Yeni kombi.” Gözlüklerini çıkarıyor.' },
        { id: 'brosur', ad: 'IsıPlus broşürü', t: '“Kombiniz on yaşını geçtiyse değiştirin. Yetkili servis, güvenli gelecek.”', sonuc: 'yanlis', tepki: 'Bülent Abi broşürü katlıyor. “Benim kombi on dört yaşında” diyor. “Ben de elli beş. Beni de mi değiştirecekler?”' },
        { id: 'selfie', ad: 'Kombiyle selfie', t: 'Dün gece, berelisin, arkanda ölü kombi.', sonuc: 'komik', tepki: 'Bülent Abi fotoğrafa bakıyor. “Bere yakışmış” diyor. “Kombiye değil, sana.”' }],
        sonucMetni: { dogru: 'Bülent Abi Kaan Bey’e dönüyor: “Bu kızın fişi dört yüz. Seninki yirmi iki bin. Doğalgaz şirketi senin arkanda galiba.”', yanlis: 'Bülent Abi kararsız. Bülent Abi kararsızken komplo kurar.', komik: 'Bülent Abi güldü. Kaan Bey gülmedi. Ceren hiç gülmedi.' } },
      choices: [
        { t: 'Bülent Abi’ye kimin haklı olduğunu gösterdin.', to: 'b3c', sonuc: 'dogru', adim: 'k2_ev.bulent', guven: { ceren: +1 } },
        { t: 'Bülent Abi kararını vermedi.', to: 'b3c' }] },

    b0: { set: 'ev', tel: { ad: 'Nadir Bey (Ev Sahibi) 🏖️', tur: 'dm' }, on: ['nadir'], lines: [
      [N, 'Sabah dokuz. Kombi çalışıyor, ama Ceren’in dediği gibi geçici. Ev sahibine yazdın dün gece. Fotoğraflar, fatura, “kombi on beş yaşında, değişmesi lazım.” Cevap sabah geldi. Dört sesli mesaj. Toplam on bir dakika.'],
      ['nadir', 'Evladım günaydın. Antalya’dan selamlar. Burada hava on sekiz derece. Denize girdim bu sabah. Ocakta. Sen de gel bir gün.'],
      ['nadir', 'Kombi meselesine gelince. Atalarımız ne demiş? “Kimin ekmeğini yersen onun kombisini tamir edersin.” Sen benim evimde oturuyorsun. Kombi de evin içinde. Yani kombi kiracıya aittir.'],
      ['nadir', 'Bir de usta çağırmışsın. Merdiven altı. Yetkili servis olsa garantiden yaparlardı. Ben o faturayı ödemem. Ödersem kiracı her ay usta çağırır. Ben bu işleri bilirim. Kırk yıl ev sahipliği yaptım.'],
      ['nadir', 'Son olarak. Tavanda bir leke varmış, Bülent söyledi. O leke senin sorumluluğun. Tavanı sen boyatacaksın. Depozitodan keserim. Hayırlı işler. Annene selam.'],
      [N, 'Kombi kiracıya aittir. Değildir. Kanun açık. Kiralananın ayıplarından ev sahibi sorumludur. Bunu biliyorsun, çünkü @KiraciGunlugu’nda bunu üç kere paylaştın. Bir tanesi yarım milyon beğeni aldı.'],
      [N, 'Parmakların ekranın üstünde. Bir ev sahibi, dört sesli mesaj, bir atasözü ki atalarımız asla söylememiş.']],
      ipucu: 'Ev sahibine nasıl cevap verdiğin, bu kışın kombisini kimin ödeyeceğini değil, ama bu evin sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Kanunu yaz. Türk Borçlar Kanunu, kiraya verenin ayıptan sorumluluğu. Madde madde. Kibar ama net.', to: 'b0b', set: 'nadir_kanun', adim: 'k2_ev.nadir', guven: { hesap: +1 } },
        { t: 'Tatlı dil. “Nadir Bey, Antalya’dan selamınızı aldım, denize girmenize çok sevindim, kombiye bir el atsanız...”', to: 'b0b', set: 'nadir_tatli' },
        { t: '“Nadir Bey, bu konuşmayı dört yüz bin kişiyle paylaşsam ne derler sizce?” Yaz. Gönder.', to: 'b0b', set: 'nadir_tehdit', guven: { hesap: -1 } }] },

    b0b: { set: 'ev', tel: { ad: 'Nadir Bey (Ev Sahibi) 🏖️', tur: 'dm' }, on: ['nadir'], lines: [
      ['nadir', 'Madde mi? Madde. Peki. Avukat oğlumun kızına sordum. Haklısın dedi. Peki. Elektrot parasını öderim. Eşanjörü öderim. Yeni kombiyi ödemem. Yeni kombi lüks. Atalarımız ne demiş? “Eski kombi yeni usta sever.”', 'nadir_kanun'],
      ['nadir', 'Ama tavan senin. Depozitodan keserim. Bunun maddesini de bul bakalım.', 'nadir_kanun'],
      ['nadir', 'Ah evladım. Ne tatlı konuşuyorsun. Annen iyi yetiştirmiş. Peki. Elektrodu ben öderim. Ustanın parasını gönder, ödeyeyim. Eşanjöre bakarız. Yeni kombi? Yaz gelsin, kombiye gerek kalmaz. Sabret.', 'nadir_tatli'],
      ['nadir', 'Dört yüz bin kişi mi? Ne dört yüz bini? Sen ne iş yapıyorsun? Gazeteci misin? Neyse. Ben kimseden korkmam. Kırk yıl ev sahipliği yaptım. Kira artışını da ona göre yaparım. Hayırlı günler.', 'nadir_tehdit'],
      [N, 'Nadir Bey seni engellemiyor. Ama son mesajında bir şey var. Bir şüphe. Dört yüz bin. Ne demek bu? Merak edecek. Merak eden bir ev sahibi bir kiracı için iyi değil.', 'nadir_tehdit'],
      [N, 'Öğleden sonra iki. Kapı çalıyor. Kapı deliğinden bakıyorsun. Ceren. İş tulumu, alet çantası, bir de elinde küçük bir karton kutu. Parça. Arkasında Yiğit, telefonuyla.'],
      [N, 'Kapıyı açarken içinde bir şey kıpırdıyor. Dün akşam minibüsün kapısında gördüğün yazı. Kırmızı. “Usta Kemal Isı. 1987.”', 'minibus_sus'],
      [N, 'Kapıyı açarken içinde bir şey kıpırdıyor. Dün akşam bulduğun video. Kırmızı bulanık harfler. İki bin beğenili yorum: “Artık kimse çağırmıyor, iyi oldu.”', 'minibus_sor']],
      next: 'b1' },

    b1: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren banyoya giriyor, selam bile vermeden. Kombinin kapağını açıyor. Yiğit alet çantasını yere koyup sana dönüyor. Konuşkan. Ustası çalışırken hep konuşur, belli.', 'ceren_laf'],
      [N, 'Ceren banyoya giriyor. Kapıda bir an duruyor, “Kahven iyiydi dün” diyor, sonra kombinin kapağını açıyor. Yiğit alet çantasını yere koyup sana dönüyor. Konuşkan.', 'ceren_kahve'],
      [N, 'Ceren banyoya giriyor. Kapıda bir an duruyor, “Dün babamı sordun” diyor, “kimse sormaz,” sonra kombinin kapağını açıyor. Yiğit alet çantasını yere koyup sana dönüyor. Konuşkan.', 'ceren_izle'],
      ['yigit', 'Abi/abla, ustamın elinin ayarı yoktur. Kombiyi duyarak tamir eder. Sesinden anlar ne arıza var. Babası da öyleymiş. Ben üç yıldır yanındayım, hâlâ duyamıyorum.'],
      ['yigit', 'Ama bir şey olmuştu, biliyor musun? Geçen bahar. Ustamın bir videosu yayıldı. Bir müşterinin evinde, parça bulamamıştı, telefonda bağırıyordu. Müşteri çekmiş, internete atmış. Sonra bir hesap paylaştı. Büyük bir hesap. Dalga geçerek.'],
      ['yigit', 'Müşterilerimiz yarıya düştü. Ustam iki ay dükkândan çıkmadı. Babası yeni ölmüştü. Kimse bilmiyordu. Sadece videoyu biliyorlardı.'],
      [N, 'Banyodan Ceren’in sesi geliyor. Sert. “Yiğit! On üçlük!” Yiğit susup banyoya koşuyor. Ama banyonun kapısında dönüp sana fısıldıyor: “Ustam o hesabın adını duyunca hâlâ kızarır. Söyleme ona bahsettiğimi.”'],
      [N, 'O hesap. Senin hesabın. Banyoda, iki metre ötede, bir kadın senin bir tweet’in yüzünden iki ay dükkânından çıkmamış. Babası yeni ölmüştü. Ve şimdi senin kombini tamir ediyor.'],
      [N, 'Yiğit banyodan çıkıyor, bir şey almaya. Seninle göz göze geliyor. Bir şey soracaksın, ya da konuyu değiştireceksin, ya da başka bir şey.']],
      ipucu: 'Yiğit bir kapı araladı. Ne kadar açacağın, gerçeğin ne zaman ve kimin ağzından ortaya çıkacağını belirler.',
      choices: [
        { t: '“O hesabın adı neydi Yiğit?” Bilerek sor.', to: 'b1b', set: 'video_sor' },
        { t: '“Kombi ne zaman biter sence?” Konuyu değiştir.', to: 'b1b', set: 'video_degistir' },
        { t: '“O hesabı ben de takip ediyorum aslında.” Yarım bir gerçek.', to: 'b1b', set: 'video_takip', guven: { yigit: +1 } }] },

    b1b: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      ['yigit', 'KiraciGunlugu. Ev sahipleriyle dalga geçen hesap. Ben de takip ediyorum aslında, utanarak. Çok komik. Ama o video komik değildi.', 'video_sor'],
      [N, 'Yiğit bir an düşünüyor. “Hesabı kimin yönettiği belli değil” diyor. “Anonim. Bir gün öğrenirsem kapısına gidip...” Duruyor. “Bir şey yapmam aslında. Sadece sorarım. Neden?”', 'video_sor'],
      [N, 'Yiğit omuz silkiyor. “Ustam on beş dakika der, kırk beş dakika sürer.” Banyoya geri dönüyor. Konu kapandı. Ama banyonun kapısı aralık ve Ceren’in sesi geliyor, Yiğit’e, alçaktan: “Yine o videoyu mu anlattın?”', 'video_degistir'],
      [N, 'Yiğit’in gözleri parlıyor. “Sen de mi?” diyor. “Çok komik değil mi? Ötzi tweet’i! Ama o bir tanesi... ustamın videosu. O hariç.” Sonra fısıldıyor: “Bir gün o hesaba bir mesaj atacağım. Silsin diye. Cesaretim yok.”', 'video_takip'],
      [N, 'Ceren banyodan çıkıyor. Elleri siyah, yüzünde bir yağ izi. “Bitti” diyor. “Yeni elektrot, eşanjörü temizledim. Bir ay dayanır. Sonra yeni kombi lazım. Ev sahibine söyle.” Antalya, diyorsun. Ceren burnundan gülüyor.'],
      [N, 'Fatura. Dört yüz lira. Ödüyorsun. Ceren sayıyor, iki kere. Sonra kapıya yürüyor, durup tavana bakıyor. “Üst kattaki” diyor. “Petekçi. Ona da bakacağım şimdi. Benimle gel istersen. Tavanının sahibini tanırsın.”']],
      next: 'g2yigit' },

    b2: { set: 'apartman', on: ['arda', 'ceren'], lines: [
      [N, 'Dört numara. Arda kapıyı açıyor. Bugün çorapları aynı renk. Gömlek giymiş. Ütülü. Ceren’i görünce gözlerini kırpıştırıyor. Sonra seni görüyor. Gülümsüyor.'],
      ['arda', 'Usta Hanım! Bir de tavanının sahibi! Gelin, gelin. Petek beni bekliyor. Ben de onu. Bütün gece birbirimize baktık.'],
      [N, 'Ceren peteğin önüne çömeliyor. Kırık vanaya bakıyor. Arda’nın havlusuna, tencereye. Sonra Arda’ya. “Videodan mı öğrendiniz?” diyor. Arda kızarıyor. “Dört dakikalık bir video” diyor. “Kendine güvenen bir adam anlatıyordu.”'],
      ['ceren', 'Kendine güvenen adamlar en çok petek kırar.'],
      [N, 'Ceren vanayı değiştiriyor. On dakika. Arda yanında durup izliyor, sonra piyanonun başına geçip bir şey çalmaya başlıyor. Yavaş, alçak. Ceren başını kaldırmadan “Bu ne?” diyor. “Petek değiştirme müziği” diyor Arda. Ceren gülmüyor. Ama elleri yavaşlıyor, müziğe uyuyor.'],
      [N, 'Sonra Arda piyanodan kalkıp masanın üstünden iki kâğıt alıyor. İki bilet. Bir konser. Cuma akşamı. Süreyya Operası. “Oda müziği gecesi. Bir çello solo var. Benim. İlk defa solo çalıyorum.”'],
      ['arda', 'Kimse gelmez diye korkuyorum. Annem Ankara’da, arkadaşlarım hep bir yerde. Siz gelir misiniz? İkiniz de. Ya da biriniz. Ya da hiç. Ben anlarım.'],
      [N, 'Arda iki bileti uzatıyor. Biri sana. Biri Ceren’e. Ceren tulumuna bakıyor, siyah ellerine, sonra bilete. Bir şey diyecek. Demiyor. Sana bakıyor.']],
      ipucu: 'Bir bilet bir davet. Kabul ettiğin şey, cuma akşamı kimin yanında oturacağını belirler.',
      choices: [
        { t: '“Gelirim Arda. Ön sıra.”', to: 'b2b', set: 'konser_evet', guven: { arda: +2 } },
        { t: '“Cuma çok yoğunum, kusura bakma.”', to: 'b2b', set: 'konser_hayir', guven: { arda: -1 } },
        { t: '“Ceren de gelirse gelirim. Ceren?”', to: 'b2b', set: 'konser_ceren', guven: { ceren: +1, arda: +1 } }] },

    b2b: { set: 'apartman', on: ['arda', 'ceren'], lines: [
      [N, 'Arda’nın yüzü aydınlanıyor. Bir çocuk gibi. “Ön sıra” diye tekrarlıyor. “Ön sıra. Tamam. Seni görürsem yanlış çalmam.” Sonra durup düşünüyor. “Ya da daha çok yanlış çalarım.” Ceren bileti katlayıp tulumunun cebine koyuyor. Bir şey söylemiyor.', 'konser_evet'],
      [N, 'Arda başını sallıyor. “Tabii” diyor. “Tabii.” Bileti geri almıyor ama elinde tutuyor bir süre, sonra masaya bırakıyor. Ceren bileti alıyor. “Ben gelirim” diyor. Kendine şaşırarak. “Tulumla gelirim ama.”', 'konser_hayir'],
      [N, 'Ceren sana bakıyor. Uzun uzun. Sonra Arda’ya. “Tulumla gelirim” diyor. “Başka kıyafetim yok.” Arda gülüyor. “Çellomun kılıfı da tulum gibi” diyor. Üçünüz gülüyorsunuz. Ceren ilk defa gerçekten gülüyor. Sesi beklenmedik. Yüksek, dağınık.', 'konser_ceren'],
      [N, 'Merdivenden aşağı inerken apartmanın kapısından bir ses. Bülent Abi’nin sesi. Yüksek, heyecanlı. Biriyle konuşuyor. “Buyurun buyurun! Yetkili! Ben aradım! Bütün apartmanın kombilerine bakacaksınız değil mi?”'],
      [N, 'Kapıda bir adam. Kırklarında. Lacivert takım elbise, beyaz gömlek, turuncu kravat. Dişleri bembeyaz. Elinde bir tablet, yakasında bir rozet: “IsıPlus · Yetkili Servis.” Arkasında iki teknisyen, turuncu tulumlu, yeni.'],
      ['kaan', 'Merhaba! Kaan. IsıPlus Beyoğlu bölge satış müdürü. Bülent Bey’in davetiyle geldik. Ücretsiz kombi check-up. Yetkili servis farkıyla.']],
      next: 'g2arda' },

    b3: { set: 'sokak', on: ['kaan', 'ceren', 'bulent'], lines: [
      [N, 'Kaan Bey’in gülümsemesi hiç düşmüyor. Bir diş macunu reklamı gibi. Tabletini açıyor, sana gösteriyor. Bir broşür. “Kış Kampanyası. Eski kombinizi getirin, yenisinde yüzde yirmi indirim. Seksen beş bin lira yerine altmış sekiz.”'],
      [N, 'Sonra Kaan Bey’in gözleri bir şeye takılıyor. Sokağın aşağısında, iki arabanın arasına sıkışmış eski, beyaz bir minibüs. Kapısında kırmızı harfler. Kaan Bey gülümsüyor, bu sefer başka bir gülümseme.'],
      ['kaan', 'Ah. Usta Kemal Isı mı? Hâlâ çalışıyor mu? Kemal Usta’yı tanırdım. Rahmetli. Ama kızı... Kızı biraz... Neyse. Merdiven altı işçilik garantiyi bozar, bilirsiniz. Kaçak parça. Sigorta ödemez.'],
      [N, 'Ceren merdivenin başında. Alet çantası elinde. Kaan Bey’i duyuyor. Yavaş yavaş iniyor. Her basamakta bir şey birikiyor yüzünde.'],
      ['ceren', 'Kaan Bey. Hâlâ aynı cümleyi kuruyorsunuz. Babam on yıl önce de sizden aynı cümleyi duymuştu. “Merdiven altı.” O zaman babamın dükkânı merdiven altındaydı, gerçekten. Şimdi bir dükkânım var. Dört metrekare. Ama merdivenin üstünde.'],
      ['kaan', 'Ceren Hanım! Ne güzel. Kızılım. Rahmetli babanız bizimle çok tartışırdı. Şimdi siz. Gelenek.'],
      [N, 'Bülent Abi ikisinin arasında, şaşkın. “Siz tanışıyor musunuz?” Kimse ona cevap vermiyor. Yiğit minibüsün kapısında, telefonu cebinde, ilk defa ekrana bakmadan.'],
      [N, 'Kaan Bey sana dönüyor. Gülümseyerek. “Siz hangi servisi tercih edersiniz?” diye soruyor. “Yetkili mi, yoksa...” Cümlesini bitirmiyor. Ceren’e bakıyor.']],
      ipucu: 'İki servis, bir kapı önü. Burada kimin yanında durduğun, Ceren’in sana bakışını ve Selin’in teklifinin ağırlığını değiştirir.',
      choices: [
        { t: '“Benim kombimi dün Ceren Usta tamir etti. Bir saat ustası gibi. Teşekkürler Kaan Bey.”', to: 'b3b', set: 'kaan_ceren', guven: { ceren: +2, yigit: +1 } },
        { t: 'Bir şey söyleme. Bu iki ustanın kavgası.', to: 'b3b', set: 'kaan_sus' },
        { t: '“Broşürünüzü alabilir miyim? Kampanyalar ilgimi çekiyor.”', to: 'b3b', set: 'kaan_brosur', guven: { selin: +1, ceren: -1 } }] },

    b3b: { set: 'sokak', on: ['kaan', 'ceren'], lines: [
      [N, 'Kaan Bey’in gülümsemesi bir milim düşüyor. Sonra geri geliyor. “Tabii, tabii” diyor. “Her müşteri tercihinde özgür.” Ceren sana bakıyor. Uzun. Bir şey söylemiyor. Ama alet çantasını tutan eli gevşiyor.', 'kaan_ceren'],
      [N, 'Yiğit minibüsün kapısından fısıldıyor, ama herkes duyuyor: “Saat ustası! Ustam bir saat ustası!” Ceren arkasını dönüp minibüse yürüyor. Kulakları kırmızı. Soğuktan değil.', 'kaan_ceren'],
      [N, 'Bir şey söylemiyorsun. Kaan Bey bunu bir zafer sayıyor. Bülent Abi’yle içeri giriyor, teknisyenleriyle. Ceren minibüse yürüyor. Kapıda duruyor, sana bakıyor. Bir şey bekliyordu. Bir kelime. Gelmedi. Minibüse biniyor.', 'kaan_sus'],
      [N, 'Kaan Bey broşürü uzatıyor, gülümseyerek. Bir de kartvizit. Turuncu. Ceren sana bakıyor. Bir saniye. Sonra alet çantasını kaldırıyor, minibüse yürüyor, kapıyı sertçe kapatıyor. Yiğit arkasından koşuyor.', 'kaan_brosur'],
      [N, 'Broşür elinde. Turuncu. IsıPlus logosu. Selin’in dün gece bahsettiği marka. İki yüz bin liralık tweet’in markası.', 'kaan_brosur'],
      [N, 'Kaan Bey ve teknisyenleri apartmanın içine giriyor. Bülent Abi önde, kapıları gösteriyor. Bir saat sonra grupta bir mesaj: “IsıPlus beyler bütün kombilere baktı. Hepsi değişmeli dediler. Kampanyalı. Ben kendi kombimi değiştiriyorum. Anakartı yanmış.”'],
      [N, 'Bülent Abi’nin kombisi dün E04 veriyordu. Seninki gibi. Ceren seninkini zımparayla tamir etti. IsıPlus Bülent Abi’ninkine “anakart yanmış” dedi.']],
      next: 'g2kanit' },

    b3c: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Akşam. Cihangir’den Beyoğlu’na yürüyorsun. Yokuş, merdiven, yokuş.'],
      [N, 'Köşede bir kombi bayisi. Vitrinde turuncu bir afiş: “Bağımsız Ustaya Güvenme. Yetkili Servis, Gönül Rahatlığı.”'],
      [N, 'Afişin önünde bir kedi uyuyor. Afişe sırtını dönmüş.'],
      [N, 'Telefonunu çıkarıyorsun. Bir fotoğraf. Hesaba atsan bin beğeni. Atmıyorsun. Henüz.'],
      [N, 'Bir aşağıda Usta Kemal Isı’nın minibüsü. Park edilmiş, kar lastikleri yok. Camında yağlı bir el izi.'],
      [N, 'İstiklal. Kalabalık. Bir sokak çalgıcısı. Çello değil, keman. Aynı parça. Yarıda kesiyor. Duruyorsun.'],
      [N, 'Herkes yarıda bir şeyi kesiyor bu şehirde.']],
      next: 'b4' },

    b4: { sure: 12, set: 'kafe', mood: 'gece', on: ['selin'], lines: [
      [N, 'Akşam. Beyoğlu’nda bir bar. Selin seni bekliyor. Kırmızı ruj, kahverengi saçlar, telefonu masada, ekran yukarı. Selin telefonunu asla ters koymaz. Bir fenomen menajeri telefonunu ters koyarsa bir fırsat kaçar.'],
      ['selin', 'Oturdun mu? İçki söyledim. Konuşalım. IsıPlus bugün yine aradı. Teklifi iki yüz elliye çıkardılar. İki yüz elli! Bir tweet!'],
      [N, 'Selin telefonu sana çeviriyor. Ekranda bir taslak. @KiraciGunlugu’nun profil fotoğrafı, senin yazı tarzın, ama senin yazmadığın bir cümle: “Merdiven altı ustaya kombini emanet edersen, kombin de seni emanet eder. 🔥 Yetkili servis, gönül rahatlığı. #IsıPlus #reklam”'],
      ['selin', 'Reklam etiketi var, yasal. Kimse kızmaz. Herkes reklam yapıyor. Dört yüz bin takipçili bir hesap iki yıldır bedavaya çalışıyor. Bu senin emeğin. Bunun bir karşılığı olmalı.'],
      [N, 'Merdiven altı usta. Bugün Kaan Bey’in Ceren’e söylediği kelime. Ceren’in babasına on yıl önce söylenen kelime. Şimdi senin hesabından, senin tarzınla, iki yüz elli bin liraya.'],
      [N, 'Selin bekliyor. Gözleri parlıyor. Selin seni seviyor, biliyorsun. İki yıl önce o şarap gecesinde şifreyi ona verdiğinde ağlamıştı. “Bir gün bunu büyüteceğim” demişti. Şimdi büyütüyor.']],
      ipucu: 'Selin bir kapı açtı. Bu kapının öbür tarafında para var. Ama bir de bir usta, bir minibüs, bir video.',
      choices: [
        { t: '“Hayır Selin. Bu tweet’i atmayacağım. Ne iki yüz elliye, ne beş yüze.”', to: 'b4b', set: 'selin_hayir', guven: { selin: -1, hesap: +1 } },
        { t: '“Bir hafta düşüneyim.” Zaman kazan.', to: 'b4b', set: 'selin_zaman', varsayilan: true },
        { t: '“Metni değiştirelim. ‘Merdiven altı’ kalksın. Ustalara laf yok. Sadece ‘kombinize bakım yaptırın.’”', to: 'b4b', set: 'selin_metin', guven: { selin: +1 } }] },

    b4b: { set: 'kafe', mood: 'gece', on: ['selin'], lines: [
      [N, 'Selin bir an donuyor. Sonra telefonu kendine çeviriyor. Ekranı kapatıyor. “Peki” diyor. “Peki.” Ama sesi kırık. “Biliyor musun, ben bu hesap için iki yıldır uyumadım. Senin yerine. Her gece yorumlara cevap verdim. Sen yoğurt yazarken.”', 'selin_hayir'],
      [N, 'Selin içkisini bitiriyor. Kalkıyor. “Teklif bir hafta açık” diyor. “Şifre bende hâlâ. Bunu da unutma.” Bunu bir tehdit gibi söylemiyor. Ama bir hatırlatma gibi de değil.', 'selin_hayir'],
      [N, 'Selin gülümsüyor. “Bir hafta” diyor. “Ama yedi gün. Sekiz değil.” Telefonuna bir şey yazıyor. Takvimine. “Salı. KiraciGunlugu x IsıPlus. Yayın.” Sana göstermiyor. Ama sen görüyorsun.', 'selin_zaman'],
      [N, 'Selin bir an düşünüyor. Sonra telefonda bir şey yazıyor. Markaya. Bir dakika sonra cevap geliyor. Selin okuyor, yüzü kararıyor. “‘Merdiven altı’ cümlesi kampanyanın ana fikriymiş” diyor. “Çıkarırsak teklif yüz bine düşüyor.” Omuz silkiyor. “Yine de iyi para. Düşün.”', 'selin_metin'],
      [N, 'Eve dönüyorsun. Gece yarısı. Merdivenden çıkarken dördüncü kattan çello sesi geliyor. Aynı parça. Arda prova yapıyor. Cuma için. Bu sefer parçayı kesmiyor. O notaya geliyor, duruyor. Bir saniye. Sonra baştan başlıyor.'],
      [N, 'Kapını açıyorsun. Kombi çalışıyor. Ev sıcak. Ceren’in tamir ettiği kombi. Bir ay dayanır demişti.']],
      next: 'b5' },

    b5: { set: 'ev', mood: 'gece', on: ['yigit'], son: true, lines: [
      [N, 'Gece birde telefonun titriyor. Bir bildirim. @KiraciGunlugu’nun mesaj kutusu. Hesabın binlerce mesaj alıyor her hafta, çoğunu okumuyorsun. Ama bu mesajın önizlemesinde bir kelime var. “Ustam.”'],
      [N, 'Açıyorsun. Gönderen bir hesap, profil fotoğrafı bir boru anahtarı. Kullanıcı adı: @yigit_cirak_19.'],
      [N, 'Yiğit yazıyor: “Merhaba. Ben bir çırağım. Sizi iki yıldır takip ediyorum, çok seviyorum, Ötzi tweet’inize bugün çok güldüm. Ama bir ricam var. Sekiz ay önce bir video paylaştınız. Bir kadın ustanın kombi başında bağırdığı. O benim ustam.”'],
      [N, 'Bir mesaj daha: “Ustamın babası o hafta ölmüştü. Kimse bilmiyordu. Ustam o gün parçayı bulamadı çünkü babası parçacının adını kimseye söylememişti, telefon defteri cenazede kaybolmuştu. Ustam o gün ağlayarak bağırıyordu. Videoda ağladığı görünmüyor ama ağlıyordu.”'],
      [N, 'Bir mesaj daha: “Lütfen o videoyu silin. Dükkânımızın müşterileri hâlâ dönmedi. Ustam bunu bilmiyor, size yazdığımı. Bilse kızar. Ama ben bir şey yapmak istedim. Çırağın yapabileceği bir şey.”'],
      [N, 'Son mesaj: “Bir de. Bugün bir müşterimiz ustamı savundu. Bir yetkili servisçiye karşı. Ustam akşam minibüste sessizdi. Sonra ‘bazen insanlar iyi’ dedi. Bunu size neden yazıyorum bilmiyorum. Teşekkürler okuduysanız.”', 'kaan_ceren'],
      [N, 'Son mesaj: “Bir de. Bugün bir müşteri vardı, iyi biriydi sanıyordum, yetkili servisin broşürünü aldı. Ustam akşam minibüste hiç konuşmadı. Bunu size neden yazıyorum bilmiyorum. Teşekkürler okuduysanız.”', 'kaan_brosur'],
      [N, 'Son mesaj: “Bir de. Bugün bir yetkili servisçi ustama yine ‘merdiven altı’ dedi. Kimse bir şey demedi. Ustam akşam minibüste hiç konuşmadı. Bunu size neden yazıyorum bilmiyorum. Teşekkürler okuduysanız.”', 'kaan_sus'],
      [N, 'Mesaj kutusu açık. Yiğit’in mesajları. Altında bir yazma kutusu. İmleç yanıp sönüyor. Dört yüz bin takipçili anonim bir hesap ile on dokuz yaşında bir çırak. Ve aralarında bir sır: o hesabın arkasında, bugün ustasını savunan ya da savunmayan müşteri var.'],
      [N, 'Dördüncü kattan çello sesi kesiliyor. Tam o notada. Sessizlik.'],
      [N, 'Yiğit’e ne yazacaksın? Ya da yazacak mısın?']],
      gelecek: 'Yiğit’in mesajı cevap bekliyor, peteklerin temizliği Ceren’i bir gün boyunca dairende tutuyor ve apartmanda bir koku başlıyor.' }
  }
};
