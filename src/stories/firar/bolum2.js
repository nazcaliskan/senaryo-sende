import { N } from '../_ortak.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 2: "Konum Atmam"
// Kanon: docs/FIRAR_KANON.md
// Mekânlar: kafe (Bereket Tesisleri, Susurluk'taki tostçu), sokak (otoyol, sanayi), oda (Zeytin Dalı Motel, gece).
// KARAKTERLER: baba, anne, gonul, efe, baris, nebahat (yalnızca mesajda).
// Okunan önceki bayraklar: not_goster / not_sakla / not_ara, yayin_izin / yayin_yasak / yayin_katil, baris_konus / baris_yardim / baris_gec,
//   ara_kamera, hus_foto, kisa_yol / ana_yol, soz_asla.
// Bu bölümün bayrakları:
//   sikayet_et / sikayet_etme / haluk_ara       Barış'ın arabası için jandarma
//   baris_on / baris_gonul / baris_arka          Barış Bozkurt'ta nereye oturuyor
//   bilmece_aile / bilmece_sakla / bilmece_baris babaannenin ilk fotoğraf bilmecesi
//   ihbar_inan / ihbar_inanma                    internetten gelen ihbarlar
//   tamir_baba / tamir_cagir / tamir_traktor     Bozkurt'un hararet yapması
//   oda_efe / oda_baris / oda_araba              motelde kiminle kalıyorsun
//   msj_nerde / msj_endise / msj_turan           gece babaanneye ne yazdın

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Bayram yolunda babaannen tesiste kayboldu. Cama bir not bıraktı: “Evleniyorum. Aramayın.”'],
    ['Notu herkese gösterdin. Facebook’taki Hüsnü Bey artık ailenin bir numaralı şüphelisi.', 'not_goster'],
    ['Notu sakladın. Ailenden önce babaanneni sen bulmak istiyorsun.', 'not_sakla'],
    ['Babaanneyi hoparlörden aradın. Bütün aile “Hayırlı olsun” cevabını duydu.', 'not_ara'],
    ['Tesiste Hüsnü Bey’in torunu Barış’la tanıştın. Dedesi onun arabasıyla kaçmış.'],
    ['Efe’nin yayını patladı: #BabaanneFirarda gündemde.']],
  gorevler: [
    { id: 'f2_iz', ad: 'Babaannenin izini sür', alt: 'Babaannen konum atmıyor ama bilmece atıyor. Çöz, aileyi dağıtmadan peşinden git.',
      adimlar: [{ id: 'ihbar', ad: 'Doğru tost fotoğrafını bul' }, { id: 'hala', ad: 'Gönül Hala’yı yatıştır' }, { id: 'bozkurt', ad: 'Bozkurt’u yolda bırakma' }], gerek: 2,
      odul: { guven: { efe: +1 }, not: 'Efe sana daha çok güveniyor · sezon ipucu: babaannen her fotoğrafta bir harf saklıyor.' } },
    { id: 'f2_yan', ad: 'Kenan_1975', yan: true, alt: 'Efe’nin yayınında “Ben de arıyorum” yazan biri var. Efe o fotoğrafı hızlıca geçti.',
      adimlar: [{ id: 'kenan', ad: 'Fotoğrafı fark et' }],
      odul: { not: 'Kenan_1975’i fark ettin. Efe de fark ettiğini fark etti.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g2soguk), doğru tost fotoğrafı (g2ihbar, kanıt), Gönül Hala'yla özelden
    // yazışma (g2hala, sohbet), Bozkurt öksürünce süreli karar (b4), Barış'la karanlıkta uzun konuşma (g2baris).
    g2soguk: { set: 'oda', mood: 'gece', soguk: true, lines: [
      [N, 'Bir motel odası. Gece biri on dört geçiyor. Duvarda bir zeytin ağacı tablosu, eğri asılmış.'],
      [N, 'Bir telefon ekranı karanlıkta yanıyor. Babaannenden iki kelime: “Uyudun mu?”'],
      [N, 'Yan yatakta biri soruyor: “Cevap verecek misin?” Sesi uykulu değil. Hiç uyumamış.'],
      [N, 'Bu odaya varmak için önce bir jandarmaya, bir tostçuya ve buharlar içindeki bir minibüse katlanman gerekecek.']],
      next: 'b0' },

    g2ihbar: { set: 'sokak', on: ['efe', 'baris'], lines: [
      ['efe', 'Abi bak. Takipçiler tost fotoğrafı yağdırıyor. Hangisi babaannemin masası? Sen söyle, ben yayında okuyacağım.']],
      ipucu: 'Babaannenin fotoğrafında iki şey vardı: köpüklü ayran ve yarım okunan bir peçetelik.',
      oyun: { tur: 'kanit', kim: 'efe', soru: 'Hangi fotoğraf babaannenin masası?', esyalar: [
        { id: 'yesil', ad: 'Yeşil peçetelikli masa', t: 'Köpüklü iki ayran, ortadan kesilmiş iki tost. Peçetelikte: “Susurluk.”', sonuc: 'dogru', tepki: 'Peçetelik aynı, köpük aynı, masa aynı. Efe: “Abi sen dedektif misin?”' },
        { id: 'mavi', ad: 'Mavi peçetelikli masa', t: 'Tost var, ayran var. Peçetelikte “Kayseri” yazıyor.', sonuc: 'yanlis', tepki: 'Efe: “Abi Kayseri ters yön.” Haklı. Kayseri ters yön.' },
        { id: 'hamburg', ad: 'Hamburg’dan bir tost', t: 'Almanya’dan bir takipçi: “Bizde de var, gurbetçi tostu.”', sonuc: 'komik', tepki: 'Hamburg’da tost var, ayran var. Babaanne yok.' },
        { id: 'kenan', ad: 'Kenan_1975’in tostu', t: 'Bir tost, bir ayran. Altında tek cümle: “Ben de arıyorum.”', sonuc: 'kenan', tepki: 'Efe fotoğrafa bakıyor. Bir şey demiyor. Ekranı hızlıca kaydırıyor.' }],
        sonucMetni: { dogru: 'Yeşil peçetelik. Susurluk. Babaannen tost yiyor ve bunu herkesin bilmesini istiyor.', kenan: 'Kenan_1975. Efe’nin yüzü bir an değişti. Sonra geçti.', komik: 'Hamburg’a gidecek benzin yok.' } },
      choices: [
        { t: 'Doğru tost fotoğrafını buldun.', to: 'b2c', sonuc: 'dogru', adim: 'f2_iz.ihbar' },
        { t: 'Kenan_1975’in fotoğrafını fark ettin.', to: 'b2c', sonuc: 'kenan', adim: 'f2_yan.kenan' },
        { t: 'Tost fotoğraflarında kayboldun.', to: 'b2c' }] },

    g2hala: { set: 'kafe', mood: 'gece', on: ['gonul'], lines: [
      [N, 'Gönül Hala masanın öbür ucunda. Sana bakmıyor. Telefonuna bakıyor. Senin telefonun titriyor. Aynı masadan özel mesaj.']],
      ipucu: 'Gönül Hala kızgın değil, korkuyor. Korkan biriyle tartışılmaz, yanına oturulur.',
      oyun: { tur: 'sohbet', kim: 'gonul', soru: 'Gönül Hala özelden yazıyor. Aynı masadan.', akis: [
        ['gonul', 'Bak sana bir şey soracağım. Aramızda kalsın.'],
        ['gonul', 'Annem bunadı mı sence? Doğru söyle. Yetmiş dokuz yaşında kadın gelinlikle kaçar mı?'],
        { secenek: [
          { t: 'Bunamadı hala. Bence hayatında hiç bu kadar aklı başında olmadı.', y: 1, cevap: [['gonul', 'Aklı başında kadın Facebook’tan koca mı bulur?'], ['gonul', 'Gerçi ben de oradan buldum. Neyse.']] },
          { t: 'Bilmiyorum hala. Ben de şaşkınım.', y: 0, cevap: [['gonul', 'Şaşkın olma. Bu ailede bir kişi aklı başında kalmalı.']] },
          { t: 'Biraz bunamış olabilir, haklısın.', y: -1, cevap: [['gonul', 'Gördün mü? Turan Abim de öyle diyor. Rapor lazım diyor.']] }] },
        ['gonul', 'Turan Abim aradı. Köyde herkes konuşuyormuş. “Nebahat Hanım kaçmış” diyorlarmış.'],
        { secenek: [
          { t: 'Köy konuşsun. Babaannem bayramda dönecek.', y: 1, cevap: [['gonul', 'Dönsün de. Dolmaları bende kaldı. Kimse benim kadar güzel saramıyor.']] },
          { t: 'Turan Amca neden bu kadar meraklı?', y: 1, sonuc: 'soru', cevap: [['gonul', 'Abim her şeyi merak eder. Tapuyu, tarlayı, zeytini.'], ['gonul', 'Neden sordun ki?']] },
          { t: 'Hala, yat uyu. Sabah konuşuruz.', y: 0, cevap: [['gonul', 'Uyuyamam. Saniye Teyze arayacak.']] }] }],
        sonucMetni: { iyi: 'Gönül Hala telefonu bıraktı. Sana bakıp gülümsedi. Yarım bir gülümseme, ama gülümseme.', orta: 'Gönül Hala bir şey demedi. Dolmalara baktı.', kotu: 'Gönül Hala Turan Amca’ya “Bak, yeğen de öyle diyor” yazıyor.', soru: 'Turan Amca her şeyi merak ediyor. En çok da tapuyu.' } },
      choices: [
        { t: 'Gönül Hala’yı yatıştırdın.', to: 'b4d', sonuc: ['iyi', 'soru'], adim: 'f2_iz.hala' },
        { t: 'Gönül Hala’yla yazıştın.', to: 'b4d' }] },

    g2barisr: { route: [['oda_araba', 'b6'], ['', 'g2baris']] },
    g2baris: { set: 'oda', mood: 'gece', on: ['baris'], tepki: [
      { satir: 3, secenekler: [{ t: 'Çok iyi adammış.', y: 1, ifade: 'gulumse', cevap: 'İyi. Ama arabamı çaldı.' }, { t: '(gül)', y: 0, ifade: 'kahkaha' }, { t: 'Kasket şart mı?', y: -1, cevap: 'Şart. Sorma.' }] },
      { satir: 9, secenekler: [{ t: 'Beklerdim.', y: 1, cevap: 'Ben de bekledim. Uçakta, dört saat.' }, { t: 'Zor soru.', y: 0, ifade: 'saskin' }, { t: 'Asla.', y: -1, ifade: 'uzgun', cevap: 'Dürüstsün. Sevdim.' }] }], lines: [
      [N, 'Işığı kapatıyorsunuz. Karanlıkta iki tek yatak, arada bir komodin, komodinin üstünde iki telefon, ikisi de ters çevrili.'],
      ['baris', 'Uyudun mu?'],
      [N, '“Uyuyan biri cevap vermez Barış” diyorsun. Barış karanlıkta gülüyor.'],
      ['baris', 'Dedem bana araba sürmeyi öğretti. On yedi yaşında. Kasketini taktırdı, “kaptan kasketsiz dümen tutmaz” dedi.'],
      [N, '“Babaannem de bana dikiş öğretti” diyorsun. “Düğme diktim, iki gün sonra koptu. Kopan düğmeyi hâlâ saklıyor.”'],
      ['baris', 'Saklıyor mu? Gerçekten?'],
      [N, '“Bir kavanozda. Kopan bütün düğmeler orada. Hangisinin kimden koptuğunu da biliyor.”'],
      ['baris', 'O zaman dedemin düğmesi de oradadır. Bin dokuz yüz altmış beşten.'],
      [N, 'Bir süre ikiniz de konuşmuyorsunuz. Motelin tabelası cızırdıyor. Barış yatakta dönüyor, yüzünü sana çeviriyor.'],
      ['baris', 'Bir şey sorayım mı? Sen olsan, elli dokuz yıl bekler miydin?'],
      [N, '“Bilmem” diyorsun. “Ama birinin beni elli dokuz yıl beklediğini bilmek isterdim.”'],
      ['baris', 'İyi cevap. Uçakta olsak sana fazladan kraker verirdim.']],
      next: 'b6' },

    b0: { set: 'kafe', mood: 'gergin', bolum: 'Bölüm 2 · Konum Atmam', on: ['baba', 'baris', 'gonul'], lines: [
      [N, 'Jandarma on iki dakikada geliyor. Bayram yolunda on iki dakika, mucize demek. Baban bunu bile şikâyet konusu yapıyor: “Bu kadar çabuk geldiyse demek ki boşlar.”'],
      [N, 'Gelen genç bir astsubay. Bıyığı yeni çıkmış, defteri yepyeni. Babanın anlattıklarını dinliyor, yazıyor, sonra kalemi durduruyor.'],
      ['baba', 'Annem kaçırıldı. Yetmiş dokuz yaşında. Bir adam bagajımı açtı, bavulunu aldı, annemi de aldı. Kameralarda var!'],
      [N, 'Astsubay kameraları izliyor. Görüntüde babaannen personel kapısından çıkıyor, bavulu kendisi çekiyor, sonra dönüp kameraya el sallıyor. El sallıyor! Kameraya!'],
      [N, 'Astsubay boğazını temizliyor. Kibarca, ama net söylüyor: yetmiş dokuz ve seksen bir yaşında, kendi isteğiyle giden iki reşit insan. Suç yok. Evlenmek de yasak değil.'],
      ['baba', 'Reşit mi? Annem reşit mi? Annem yetmiş dokuz yaşında!'],
      ['gonul', 'Abi, reşit işte. Elli yıldır reşit.'],
      [N, 'Astsubay Barış’a dönüyor. Burada başka bir durum var, diyor. Araba. Arabanın sahibi Barış. Anahtarı izinsiz alınmışsa şikâyet edilebilir. Plaka sisteme girer, köprüden, otoyoldan, nereden geçerse görünür.'],
      [N, 'Barış durup kalıyor. Bir dedesine, bir arabasına, bir de sana bakıyor. Bunu yaparsa dedesi resmen araç hırsızı olacak. Yapmazsa iki yaşlı, Ege yollarında, bir beyaz arabanın içinde kaybolup gidecek.', 'not_sakla'],
      [N, 'Barış durup kalıyor. Facebook’u açan kişiye, yani sana, uzun uzun bakıyor. Sonra kendi telefonuna. Dedesini araç hırsızı mı yapacak, yoksa onu bırakacak mı?', 'not_goster'],
      [N, 'Barış durup kalıyor. Telesekreterdeki o “merak etmeyin” hâlâ kulaklarında. Dedesini araç hırsızı mı yapacak, yoksa onu bırakacak mı?', 'not_ara'],
      ['baris', 'Sen ne dersin? Ciddi soruyorum. Senin de babaannen orada.']],
      ipucu: 'Barış’a vereceğin cevap, iki aileyi aynı yola sokabilir. Ya da onu arabasıyla değil, dedesiyle karşı karşıya getirebilir.',
      choices: [
        { t: '“Şikâyet et. Plakayı bulurlarsa onları da buluruz. Sonra geri alırsın.”', to: 'b0b', set: 'sikayet_et', guven: { baba: +1, baris: -1 } },
        { t: '“Yapma. Dedeni hırsız yapma. Biz buluruz onları.”', to: 'b0b', set: 'sikayet_etme', guven: { baris: +1, nebahat: +1 } },
        { t: '“Önce babanı ara. Senin ailen ne diyor, onu bilelim.”', to: 'b0b', set: 'haluk_ara' }] },

    b0b: { set: 'kafe', mood: 'gergin', on: ['baris', 'baba'], lines: [
      [N, 'Barış derin bir nefes alıyor. Astsubaya plakayı söylüyor. Astsubay yazıyor. Barış imzalarken eli titriyor. “Dedem beni affetmez” diyor. “Ama yaşasın da affetmesin.”', 'sikayet_et'],
      [N, 'Baban Barış’ın omzuna vuruyor. “Aferin evlat” diyor. Barış omzuna vurulmasından hoşlanmıyor, belli. Ama ses çıkarmıyor.', 'sikayet_et'],
      [N, 'Barış astsubaya dönüyor. “Arabayı ben verdim” diyor. “Dedeme. İzinliyim zaten. Unutmuşum.” Astsubay defterini kapatıyor. Gözünde “inanmadım ama neyse” yazıyor.', 'sikayet_etme'],
      [N, 'Baban sana dönüyor, “Sen kimin tarafındasın?” diye soruyor. Ama Barış yanından geçerken bir saniye sana bakıyor ve dudağının kenarı kıvrılıyor. Bir ortaklık başlıyor.', 'sikayet_etme'],
      [N, 'Barış babasını arıyor. Telefon ilk çalışta açılıyor. Hoparlörü açmıyor ama gerek yok. Haluk Bey’in sesi bütün tesisi dolduruyor.', 'haluk_ara'],
      [N, 'Haluk Bey bağırıyor: babası bunamış, kadın onu kandırmış, Cunda’daki ev için yapıyorlar bunu, plakayı hemen versin. Barış telefonu kulağından uzaklaştırıyor. Kapattığında yüzü yorgun.', 'haluk_ara'],
      ['baris', 'Babam “kadın dedemi kandırdı” diyor. Sizin babaanneniz yani. Ama dedemi tanıyorsanız, kimse onu kandıramaz. Hayatı boyunca vapurda yolcuların yalanını dinledi.', 'haluk_ara'],
      ['gonul', 'Kandırmak mı? Annem mi? Annem kimseyi kandırmaz! Ama Cunda’da ev mi var dediniz? Ne evi?', 'haluk_ara'],
      [N, 'Jandarma gidiyor. Tesisin otoparkında iki aile kalıyor. Bir de bir sorun: Barış’ın arabası yok. Otobüsle gelmiş. Ayvalık’a otobüs akşama.'],
      ['anne', 'Bu çocuk ne yapacak şimdi? Burada mı kalacak? Gel oğlum, gel bizimle. Bir kişi daha sığar.'],
      ['baba', 'Sığmaz hanım. Halı var.'],
      ['anne', 'Halıyı atarız.'],
      [N, 'Baban halıyı atmayı reddediyor. Halı yirmi yıldır bu yolculuğa geliyor. Halı ailenin bir üyesi. Ama Barış da gelecek. Bunu herkes biliyor.']],
      next: 'b1' },

    b1: { set: 'sokak', on: ['baris', 'gonul', 'efe'], lines: [
      [N, 'Bozkurt’un önünde yeni bir oturma planı yapılıyor. Yedi koltuk, yedi kişi, bir halı. Halı en arkaya rulo yapılıp konuyor, Efe’nin bacaklarının üstüne.'],
      ['efe', 'Halının üstünde mi oturacağım? Yayını halının üstünden mi yapacağım?'],
      [N, 'Gönül Hala Barış’ı tepeden tırnağa süzüyor. Gözleri bir gümrük memurunun gözleri gibi. Aslında gümrük memuru olan baban, ama Gönül daha iyi süzüyor.'],
      ['gonul', 'Sen bizim yanımıza otur. Sana birkaç soru soracağım. Cunda’daki ev nerede? Kaç metrekare? Deniz manzaralı mı?'],
      ['baris', 'Hanımefendi, ben sadece dedemi arıyorum.'],
      ['gonul', 'Hepsi öyle der. Benim eski eşim de “sadece seni arıyorum” derdi.'],
      [N, 'Barış sana bakıyor. Bir kurtarılma bakışı. Kabin memurları türbülansta yolculara böyle bakar: “Sakin olun, her şey kontrol altında.” Ama kontrol hiç de altında değil.'],
      [N, 'Direksiyon sende, koltuk dağılımı da sende. Arabanın yeni kanunlarını sen koyuyorsun.']],
      ipucu: 'Barış’ı nereye oturttuğun, yol boyunca kiminle konuşacağını ve kimin ona soru soracağını belirler.',
      choices: [
        { t: '“Barış öne geçsin. Kabin memuru, yön bulmayı bilir.”', to: 'b1b', set: 'baris_on', guven: { baris: +1, baba: -1 } },
        { t: '“Gönül Hala’nın yanına. Sorularına cevap versin, rahatlasın herkes.”', to: 'b1b', set: 'baris_gonul' },
        { t: '“Arkaya, Efe’nin yanına. Halıyı birlikte taşırsınız.”', to: 'b1b', set: 'baris_arka', guven: { efe: +1 } }] },

    b1b: { set: 'sokak', on: ['baris', 'baba', 'efe'], lines: [
      [N, 'Barış ön koltuğa oturuyor. Kemerini takıyor, aynaları ayarlıyor, torpidoyu açıp acil durum üçgenini kontrol ediyor. Uçuş öncesi kontrol.', 'baris_on'],
      ['baris', 'Sağ arka lastik biraz inik. Bir de motor ışığı yanıyor, haberin var mı?', 'baris_on'],
      ['baba', 'O hep yanar! On iki yıldır yanar!', 'baris_on'],
      [N, 'Baban arkadan homurdanıyor. Ön koltuğu bir yabancıya kaptırmış. Ama annen dizine vuruyor: “Necati, otur, sırtın tutulur.” Baban oturuyor. Haritayı da Barış’a vermiyor.', 'baris_on'],
      [N, 'Barış Gönül Hala’nın yanına oturuyor. On dakika içinde Cunda’daki evin kaç odası olduğu, dedesinin emekli maaşı, Barış’ın neden evlenmediği ve hangi takımı tuttuğu öğreniliyor.', 'baris_gonul'],
      ['gonul', 'Otuz bir yaşında, evli değil, uçakta çalışıyor. Her şehirde bir sevgilin vardır senin.', 'baris_gonul'],
      ['baris', 'Hanımefendi, uçakta tuvalet temizliyorum. Kimse tuvalet temizleyen adama âşık olmaz.', 'baris_gonul'],
      [N, 'Gönül Hala bunu düşünüyor. Sonra “mantıklı” diyor ve sorgulamayı bırakıyor. Barış aynada sana bakıyor ve bir göz kırpıyor. Hayatta kaldım demek.', 'baris_gonul'],
      [N, 'Barış en arkaya, halının yanına sıkışıyor. Uzun bacakları bir yere sığmıyor. Efe yayını çeviriyor ona.', 'baris_arka'],
      ['efe', 'Millet, bu Barış abi. Kaçan dedenin torunu. Yani biz artık iki aileyiz. Çapraz yayın yapıyoruz.', 'baris_arka'],
      ['baris', 'Merhaba. Lütfen dedeme kimse mesaj atmasın, telefonu zaten ancak açıyor.', 'baris_arka'],
      [N, 'Yorumlar patlıyor: “torun yakışıklıymış”, “kabin memuru mu bu”, “ikisi birlikte dede-nine arıyor, bu bir dizi”. Efe sana el çakıyor. Barış halının üstüne başını yaslıyor, gülüyor.', 'baris_arka'],
      [N, 'Bozkurt otoyola çıkıyor. Barış’ın dedesi Cunda’da oturuyor. Babaanne ve Hüsnü Kaptan büyük ihtimalle oraya gidiyor. Plan basit: Ayvalık. Ama Kozluca’da Turan Amca bekliyor, onu ne yapacağız, kimse bilmiyor.'],
      ['baba', 'Abime şimdilik bir şey söylemiyoruz. Tamam mı? Kimse bir şey söylemiyor. Bulana kadar.'],
      [N, 'Efe telefonunu kaldırıyor. Yayında altı bin kişi var. “Kimse bir şey söylemiyor” cümlesini altı bin kişi duydu.']],
      next: 'b1c' },

    b1c: { set: 'sokak', on: ['gonul', 'anne', 'baba'], lines: [
      [N, 'On dakika sonra babanın telefonu yine çalıyor. Yine “Turan Abim”. Baban telefona bakıyor, sonra cebine koyuyor. Telefon cepte çalmaya devam ediyor. Babanın bacağı titriyor.'],
      [N, 'Sonra Gönül Hala’nın telefonu çalıyor. Turan Amca. Gönül Hala açıyor, çünkü Gönül Hala hayatında hiçbir telefonu açmadan bırakmadı.'],
      ['gonul', 'Abi! Yoldayız. Evet. Hepimiz. Annem mi? Annem... Annem uyuyor. Arkada. Horluyor. Sesini duyuyor musun?'],
      [N, 'Gönül Hala telefonu arkaya uzatıyor. Efe, hiç düşünmeden, ağzını kapatıp bir horlama sesi çıkarıyor. Yaşlı kadın horlaması. Fazla iyi. Endişe verici derecede iyi.'],
      ['gonul', 'Duydun mu? Uyuyor. Yorgun. Akşama oradayız. Hayır, Ayvalık’a uğramıyoruz. Niye uğrayalım? Ne işimiz var Ayvalık’ta? Tamam abi. Öptüm.'],
      [N, 'Gönül Hala telefonu kapatıyor ve arabada bir alkış kopuyor. Annen bile alkışlıyor. Efe yayında eğilip selam veriyor, “Horlama efektleri benden” diye.'],
      ['baba', 'Yalan söylüyoruz. Abime yalan söylüyoruz. Bu ailede yalan yoktu.'],
      ['anne', 'Necati, bu ailede annen elli dokuz yıllık bir sırrı saklamış. Yalan yoktu diyorsun.'],
      [N, 'Baban susuyor. Haritası dizinde, açık ama bakmıyor. Pencereden dışarı, ayçiçeği tarlalarına bakıyor. Ayçiçekleri hep aynı yöne dönük. Bu ailede kimse aynı yöne dönük değil.'],
      [N, 'Annen telefonda Saniye Teyze’yle konuşuyor, fısıltıyla, ama annenin fısıltısı da Gönül Hala’nınki gibi bütün arabaya yayılıyor.'],
      ['anne', 'Kaçtı diyorum Saniye. Evet. Bir kaptanla. Hayır, korsan değil. Emekli. Bilmiyorum, yakışıklı mı. Fotoğrafını görmedim. Görsem söylerim.'],
      [N, 'Barış dikiz aynasında sana bakıyor. Dudakları kıpırdıyor, ses çıkmadan: “Yakışıklı.” Sonra hafifçe gülüyor. Dedesiyle gurur duyuyor. Biraz.'],
      [N, 'Bozkurt bir kamyonu geçiyor. Kamyonun arkasında yazı: “Sevdan bir yük oldu omzumda.” Kimse yorum yapmıyor. Ama herkes okuyor.']],
      next: 'b1d' },

    b1d: { set: 'sokak', on: ['gonul', 'baris', 'efe'], lines: [
      [N, 'Gönül Hala sorgu başlatıyor. Gönül Hala’nın sorguları bir polis dizisinden çok bir düğün öncesi aile görüşmesine benzer. Önce isim, sonra iş, sonra maaş, sonra anne baba ne iş yapar.'],
      ['gonul', 'Kabin memuru dedin. Yani hostes. Erkek hostes.'],
      ['baris', 'Kabin memuru. Hostes de diyebilirsiniz, alınmam. Yirmi bin fit yükseklikte insanlara kahve veriyorum.'],
      ['gonul', 'Evli misin?'],
      ['baris', 'Değilim.'],
      ['gonul', 'Neden?'],
      [N, 'Barış bir saniye düşünüyor. Bu soruya bir cevap hazırlamamış. Kimse hazırlamaz. Bu soruyu sadece Türk halaları sorar ve cevap ne olursa olsun yanlıştır.'],
      ['baris', 'Hep uçuştayım. Bir de son ilişkim beni Frankfurt’ta havaalanında bıraktı. Bavulum da onda kaldı. Hâlâ geri vermedi.'],
      ['efe', 'Abi bavul ne oldu? Bunu yayında anlatsana. Takipçiler bayılır.'],
      [N, 'Barış Efe’ye bakıyor. Sonra yayının ekranına. Bin iki yüz kişi. “Kabin memuru abi bavulu anlatsın” yorumları birikiyor. Barış derin bir nefes alıyor. Uçuş anonsu sesiyle.'],
      ['baris', 'Sayın yolcularımız. Bavul hâlâ Frankfurt’ta. İçinde en sevdiğim kazak var. Kazağı istiyorum, ilişkiyi istemiyorum. Teşekkür ederiz.'],
      [N, 'Yorumlar patlıyor. Gönül Hala bile gülüyor, kendini tutamadan, burnundan. Sonra ciddileşiyor. Ama yüzünde bir şey yumuşamış. Bu adam terk edilmiş. Gönül Hala terk edilenleri anlar.'],
      [N, 'Barış önde, torpidonun kapağını kapatırken sana yan gözle bakıyor. “Halan iyi bir sorgucu” diyor alçak sesle. “Pilotlara bile böyle soru sormadım.”', 'baris_on'],
      [N, 'Gönül Hala Barış’ın koluna dokunuyor, iki kere, teyzevari. “Bulursun bir kız” diyor. “Bavulunu çalmayan bir kız.” Barış teşekkür ediyor. Kime, neye, belli değil.', 'baris_gonul'],
      [N, 'Barış arkada Efe’yle halının üstünde. Efe ona telefonda yayın ayarlarını gösteriyor. Barış hiç anlamıyor ama başını sallıyor. Kabin memurları anlamadıklarına başını sallamayı iyi bilir.', 'baris_arka']],
      next: 'b2' },

    b2: { set: 'sokak', on: ['baris', 'gonul'], lines: [
      [N, 'Bir saat sonra telefonun titriyor. Babaannen. Mesaj yok, sadece bir fotoğraf.'],
      [N, 'Fotoğrafta bir masa var. Masada iki bardak, üstleri köpük köpük. İki tost, ortadan kesilmiş, içinden kaşar sarkıyor. Masanın kenarında bir peçetelik, üstünde yarım okunan bir yazı: “...urluk.”'],
      [N, 'Altına babaannen tek bir kelime yazmış: “Afiyet.”'],
      [N, 'Köpüklü ayran. Tost. Peçetede “urluk”. Bu yolu bilen herkes bilir: Susurluk. Bursa’yla Balıkesir arasında, tostun ve ayranın başkenti.'],
      [N, 'Babaannen sana bir bilmece atıyor. Neden? Onu bulmanı mı istiyor, yoksa sadece eğleniyor mu? Yoksa “bak ne güzel tost yiyorum” mu diyor?'],
      [N, 'Arabada herkes konuşuyor. Annen Saniye Teyze’yi arıyor, Gönül Hala Turan Amca’ya bir şey söylememek için dudaklarını ısırıyor, baban radyoda haberleri bekliyor. Sanki babaannen haberlere çıkacakmış gibi.'],
      [N, 'Susurluk yirmi kilometre ileride. Fotoğraf on dakika önce çekilmiş.']],
      ipucu: 'Bilmece sana geldi. Kiminle paylaştığın, babaanneyle aranda kalan şeyi değiştirir.',
      choices: [
        { t: 'Fotoğrafı herkese göster: “Susurluk’talar. Basın gaza!”', to: 'b2b', set: 'bilmece_aile', guven: { baba: +1, nebahat: -1 } },
        { t: 'Kimseye söyleme. Fotoğrafı sil. Babaanne sana güvendi.', to: 'b2b', set: 'bilmece_sakla', guven: { nebahat: +1 } },
        { t: 'Sadece Barış’a göster. Sessizce. Ne yapacağınıza birlikte karar verin.', to: 'b2b', set: 'bilmece_baris', guven: { baris: +1 } }] },

    b2b: { set: 'sokak', on: ['baba', 'baris', 'anne'], lines: [
      [N, 'Telefonu herkese gösteriyorsun. Arabada bir alarm çalıyor sanki. Baban “Bas! Bas!” diye bağırıyor. Annen “Necati kalbin!” diye bağırıyor. Gönül Hala “Ben biliyordum!” diye bağırıyor, neyi bildiği belli değil.', 'bilmece_aile'],
      [N, 'Gaza basıyorsun. Bozkurt yüz kilometrede titremeye başlıyor. Yüz onda ön paneldeki ışık yanıp sönmeyi bırakıp sürekli yanmaya başlıyor. Bozkurt da heyecanlı.', 'bilmece_aile'],
      [N, 'Fotoğrafı siliyorsun. Sonra “son silinenler” klasöründen de siliyorsun. Babaannen sana bir kelime yazmıştı: “Afiyet.” Afiyet olsun, babaanne.', 'bilmece_sakla'],
      [N, 'Ama Barış’ın gözü telefonunda. Bir şey gördü mü? Bakışını kaçırıyor. Bir şey gördüyse de söylemiyor. Kabin memurları da sır tutar.', 'bilmece_sakla'],
      [N, 'Telefonu Barış’a uzatıyorsun, ekranı ona çeviriyorsun. Barış bakıyor. Gözleri büyüyor. “Susurluk” diye fısıldıyor. Sonra sana: “Ne yapıyoruz?”', 'bilmece_baris'],
      [N, 'İkiniz konuşmadan anlaşıyorsunuz. Susurluk’ta mola vereceksiniz. Ama “tuvalet molası” diye. Aile bilmeyecek. Barış yüksek sesle “Ben çok acıktım, Susurluk tostu yiyelim mi?” diyor. Kötü bir oyuncu, ama aile yutuyor.', 'bilmece_baris'],
      [N, 'Susurluk tabelası görünüyor. Tostçular yan yana dizilmiş, hepsinin önünde arabalar. Hangi tostçu? Fotoğrafta peçetelik vardı. Yeşil peçetelik.', '!bilmece_sakla'],
      [N, 'Susurluk tabelası görünüyor. Anlık bir şey yapıyorsun, kendine bile şaşırarak: sinyali veriyorsun. Annen “mola mı veriyoruz?” diyor. “Ayran” diyorsun. Sadece ayran.', 'bilmece_sakla'],
      ['anne', 'İyi olur. Annen de severdi buranın ayranını. Kim bilir nerede şimdi.', 'bilmece_sakla']],
      next: 'g2ihbar' },

    b2c: { set: 'sokak', on: ['efe', 'baris', 'gonul'], lines: [
      [N, 'Efe bir fikir buluyor. Fotoğraftaki tost. Yeşil peçetelik. Ayran köpüğü. Takipçilerine soruyor: “Bu tost nerede? Bilen yazsın.” Bir dakikada yüz cevap.'],
      [N, 'Cevaplar: Susurluk. Susurluk. Susurluk. Bir tane Kayseri, bir tane Hamburg. Biri “bu benim annemin mutfağı” yazmış. Biri tost yerine ayranın köpüğünü yorumlamış: “Bu ayran yayık ayranı, fabrika değil, kesin Susurluk.”'],
      ['efe', 'Türkiye’nin bütün ayran uzmanları burada. İnanılmaz.'],
      [N, 'Sonra fotoğraflar gelmeye başlıyor. Takipçiler kendi tostlarını gönderiyor. Yüz tost. İki yüz tost. Yeşil peçetelikli, mavi peçetelikli, peçeteliksiz. Bir takipçi tostunun içini açmış, kaşarı göstermiş: “Bu kaşar mı?”'],
      ['baris', 'Bu bir istihbarat ağı. Uçakta kayıp bavul için böyle bir sistem olsa Frankfurt’taki kazağım bende olurdu.'],
      ['gonul', 'Efe, babanın da tost fotoğrafı var mı aralarında?'],
      [N, 'Araba susuyor. Efe telefonuna bakıyor. Kaydırıyor. Bir fotoğrafta duruyor. Bir tost, bir ayran, bir masa. Kullanıcı adı: Kenan_1975. Altında bir yazı: “Ben de arıyorum.”'],
      [N, 'Efe bir şey söylemiyor. Fotoğrafı geçiyor. Gönül Hala ekranı görmüyor. Ama Efe’nin yüzünü görüyor. Bir şey soracak, sormuyor. Camdan bakıyor.'],
      [N, 'Sonunda bir takipçi bir konum atıyor. “Susurluk, Yeşil Tostçu. Yarım saat önce iki yaşlı oturuyordu, adam kasketliydi, kadın lila hırkalı. Kadın garsona dikiş tavsiyesi verdi, önlüğünün cebi sökükmüş.” Babaannen. Kesin babaannen.']],
      next: 'b3' },

    b3: { set: 'kafe', on: ['baris', 'efe', 'gonul'], lines: [
      [N, 'Yeşil peçetelikli tostçu. Kalabalık, gürültülü, ayran makinesi şelale gibi akıyor. Garson bir elinde altı bardak ayran taşıyor, öbür elinde tepsi dolusu tost.'],
      [N, 'Pencere kenarındaki masa boş. Yeni silinmiş, hâlâ ıslak. Ama tabağın kenarında bir şey kalmış: bir peçete, üstüne kalemle bir kalp çizilmiş. Kalbin içinde “N + H”. Altında bir rakam: 1965.'],
      [N, 'Garson masayı silerken anlatıyor. Bir dede ile bir teyze oturmuş. Dede teyzeye “Nebo” diyormuş. Teyze dedeye “Kaptan”. İki ayran, iki tost, bir de hesabı kimin ödeyeceği üzerine on dakika kavga.'],
      [N, 'Garsonun anlattığına göre sonunda teyze ödemiş. Dede itiraz etmiş, teyze demiş ki: “Kırk yıl önce sen ödeyecektin, ödemedin. Şimdi ben ödüyorum, sus.”'],
      ['gonul', 'Kırk yıl önce? Ne kırk yılı? Annem babamla evlendiğinde yirmi yaşındaydı. Kırk yıl önce bu adamın annemle ne işi var?'],
      [N, 'Gönül Hala’nın sorusu havada kalıyor. Kimse cevap vermiyor. Ama sen Facebook’ta babaannenin ilk mesajını hatırlıyorsun. Hüsnü yazmıştı: “Nebahat. Elli dokuz yıl oldu. Hâlâ o mektubu bekliyorum.”'],
      [N, 'Efe’nin yayınında yorumlar akıyor. Ama artık yorumlar sadece yorum değil. İhbar. Herkes bir şey görmüş.'],
      ['efe', 'Abi bak. Biri yazıyor: “Balıkesir çıkışında gördüm, beyaz araba, dede şapkalı.” Biri yazıyor: “Bandırma’ya gidiyorlar, kesin feribota binecekler.” Biri de “Ben teyzenin komşusuyum, Bakırköy’de çay içiyor şu an” diyor.'],
      ['baris', 'Bakırköy’de çay içiyormuş. Harika. İnternet.'],
      [N, 'Ama bazı ihbarlar fotoğraflı. Bir tanesinde, bir benzinliğin pompasının yanında beyaz bir araba. Plaka bulanık. Ama arka camda bir kasket var. Kaptan kasketi.']],
      ipucu: 'İnternet bazen yalan söyler, bazen de en iyi dedektiftir. Kime inandığın, bu akşam nerede uyuyacağını belirler.',
      choices: [
        { t: '“Fotoğraflı ihbara güveniyorum. Balıkesir yolu, düz devam.”', to: 'b3b', set: 'ihbar_inan', guven: { efe: +1 } },
        { t: '“İnternete inanmayız. Ayvalık’a, Hüsnü Bey’in evine gidiyoruz.”', to: 'b3b', set: 'ihbar_inanma', guven: { baris: +1 } }] },

    b3b: { set: 'kafe', on: ['baris', 'baba', 'efe'], lines: [
      [N, 'Efe yayında duyuruyor: “Takipçilerim, sizin sayenizde bulacağız!” Yorumlar alkış emojisine boğuluyor. Bir kullanıcı adını “Babaanne Avcısı 34” yapıyor.', 'ihbar_inan'],
      ['efe', 'Abi bu iş büyüdü. Bir haber sitesi yazmış: “Bayram yolunda aşk firarı: Teyze ile kaptan dede internetin gündeminde.”', 'ihbar_inan'],
      [N, 'Barış gözlerini deviriyor. Ama haber sitesindeki fotoğrafa bakınca duruyor. Dedesinin fotoğrafı. Gençlik fotoğrafı. Vapurun köprüsünde, beyaz üniforma. Bunu nereden bulmuşlar?', 'ihbar_inan'],
      [N, 'Barış başını sallıyor. “Dedem her zaman eve döner” diyor. “Hayatı boyunca vapur kullandı. Vapur her akşam iskeleye döner.”', 'ihbar_inanma'],
      [N, 'Efe bozuluyor ama ses çıkarmıyor. Yayına “Plan değişti, Ayvalık’a gidiyoruz” yazıyor. Altı bin kişi aynı anda Ayvalık’ı arıyor. Yarım saat sonra Ayvalık da gündemde.', 'ihbar_inanma'],
      [N, 'Herkes masaya oturuyor. Bir tost, bir ayran, bir ailenin en tuhaf öğle yemeği. Baban tost yemiyor. Ayran da içmiyor. Peçetedeki kalbe bakıyor.'],
      ['baba', 'N artı H. Bin dokuz yüz altmış beş. Ben altmış yedide doğdum. Babam altmış altıda annemle evlendi. Altmış beşte annem kimdi?'],
      [N, 'Kimse cevap vermiyor. Baban peçeteyi katlayıp cüzdanına koyuyor. Fotoğrafının yanına, rahmetli dedenin vesikalığının arkasına.'],
      [N, 'Bunu kimse fark etmiyor. Sen fark ediyorsun. Barış da fark ediyor.']],
      next: 'b3c' },

    b3c: { set: 'sokak', on: ['baba', 'baris'], lines: [
      [N, 'Yola tekrar çıkıyorsunuz. Arabada uzun bir sessizlik var. Efe’nin yayını bile kısılmış. Yalnızca motorun hırıltısı, bir de annenin örgü şişlerinin şıkırtısı.'],
      [N, 'Annen her yolculukta örgü örer. Ne ördüğünü kimse bilmez. Bir atkı başlar, bir yelek olur, bazen bir şey olmaz. Bugün kırmızı bir şey örüyor. Kırmızı bavul gibi.'],
      [N, 'Baban birden konuşuyor. Kimseye bakmadan, pencereye.'],
      ['baba', 'Ben yedi yaşındaydım. Bir gece uyandım. Annem mutfakta oturuyordu. Masada bir kutu vardı, teneke, lokum kutusu. İçinden bir zarf çıkarmış. Okuyordu. Ağlıyordu.'],
      ['baba', 'Ben sordum, “anne ne oldu?” Zarfı hemen kutuya koydu. “Soğan doğradım” dedi. Gece yarısı. Soğan.'],
      [N, 'Annen örgüyü bırakıyor. Gönül Hala dönüp babana bakıyor. Bu hikâyeyi ikisi de ilk defa duyuyor.'],
      ['gonul', 'O kutu! O kutuyu biliyorum! Sandığın dibinde duruyordu. Bir keresinde açtım, annem beni bir hafta konuşturmadı. İçinde mektuplar vardı. Ama ben okuyamadım, çok küçüktüm.'],
      ['baba', 'Ben de sormadım. Bir daha hiç sormadım. Babam öldükten sonra hiç sormadım.'],
      [N, 'Baban sesini kesiyor. Bıyığını sıvazlıyor. Bu ailede herkes bir şeyi kırk yıl sormadan saklamış. Sorulmamış sorular tavan arasındaki kutular gibi birikmiş.'],
      [N, 'Barış öne doğru eğiliyor. Sesi yumuşak, yolcu yatıştıran ses.'],
      ['baris', 'Necati Bey, dedem anneannemden hiç kötü söz etmedi. Elli yıl. Ama her yıl bir gün, bir mart sabahı, iskeleye iner, bir saat otururdu. Biz “dede ne yapıyorsun” deriz, “randevum var” der.'],
      ['baba', 'Mart mı? Hangi gün?'],
      ['baris', 'On dördü. Her yıl on dört mart.'],
      [N, 'Baban bir şey diyecek oluyor. Sonra vazgeçiyor. Ama yüzünde bir şey kayıyor, bir kapı aralanır gibi. On dört mart. Bu tarih babana bir şey söylüyor. Sana da bir gün söyleyecek.'],
      [N, 'Güneş alçalıyor. Önünde uzun, düz bir yol. Bozkurt’un ön panelindeki ışık artık yanıp sönmüyor. Sürekli yanıyor. Kırmızı. Bozkurt da bir şey söylemek istiyor.']],
      next: 'b3d' },

    b3d: { set: 'sokak', on: ['baba', 'efe', 'anne'], lines: [
      [N, 'Benzin uyarısı yanıyor. Bozkurt ışık yakmayı sever. Bir benzinliğe giriyorsun. Pompacı çocuk on beş yaşında, Efe’yi görünce gözleri açılıyor.'],
      [N, 'Pompacı soruyor: “Abi sen o yayındaki misin? Babaanne kaçan?” Efe başını sallıyor, biraz utanarak, biraz gururla. Pompacı telefonunu çıkarıp selfie istiyor. Sonra baban inince bir selfie daha. Baban anlamıyor ama gülümsüyor.'],
      ['baba', 'Bu çocuk beni nereden tanıyor?'],
      ['efe', 'Dayı sen yayında “jandarmayı arıyorum” diye bağırdın. Otuz bin izlenme aldı o kısım. Kesip ayrı attılar.'],
      [N, 'Baban yüzünü ovuşturuyor. Kırk yıl gümrükte çalıştı, bir kere gazeteye çıkmadı. Şimdi bir benzinlikte selfie veriyor, sebebi annesi.'],
      [N, 'Annen marketten çıkıyor. Elinde bir poşet, poşette altı paket bisküvi. Sarma var, börek var, köfte var, ama annen benzinlikte bisküvi alır. Bu bir alışkanlık değil, bir inanç.'],
      ['anne', 'Necati, bak. Annen Facebook’ta bir şey paylaşmış. Saniye attı.'],
      [N, 'Annenin telefonunda babaannenin profili. Yeni bir paylaşım, yirmi dakika önce. Bir fotoğraf yok. Sadece yazı: “Hayat yetmiş dokuzda başlarmış. Bilen bilir.” Altında kırk iki yorum.'],
      [N, 'Yorumlar Bakırköy’ün yarısı. Komşu Melahat Hanım: “Nebahatçığım nerdesin, çay içecektik!” Kuran kursundan Zehra Hanım: “Maşallah, nazar değmesin.” Bir de Kapalıçarşı’dan eski bir terzi: “Nebo, yine mi kaçtın? 1972’yi unutmadık.”'],
      ['baba', '1972 ne? Annem 1972’de ne yaptı?'],
      [N, 'Kimse bilmiyor. Annen bilmiyor. Efe bilmiyor. Sen bilmiyorsun. Babaannen bir kere daha mı kaçmıştı? Baban telefonu kapatıyor. Pompacı çocuk deponun kapağını kapatıyor, “Yolunuz açık olsun, teyzeyi bulun!” diye el sallıyor.']],
      next: 'b4' },

    b4: { sure: 10, set: 'sokak', mood: 'gergin', on: ['baba', 'baris', 'anne'], lines: [
      [N, 'Balıkesir’e yirmi kilometre kala Bozkurt öksürüyor. Bir kere. İki kere. Sonra kaputun altından beyaz bir duman çıkıyor ve yükseliyor, bir sinyal ateşi gibi.'],
      [N, 'Emniyet şeridine çekiyorsun. Herkes iniyor. Güneş batıyor, tarlalar turuncu, bir traktör yanınızdan geçerken şoförü korna çalıp gülüyor.'],
      ['baba', 'Hararet. Hararet yaptı. Su lazım. Biraz bekleriz, soğur, suyunu koyarız, gideriz. Ben hallederim.'],
      ['anne', 'Necati, sen geçen sene de “hallederim” dedin. Çekiciyle gittik köye.'],
      ['baris', 'Ben biraz araba anlarım. Yani teorik olarak. Uçakta motorlar var, ama dokunmamıza izin vermiyorlar.'],
      [N, 'Baban kaputu açıyor, buhar yüzüne çarpıyor, geri çekiliyor. Gönül Hala telefonla yol yardımını arıyor, “bayram yoğunluğu” yüzünden iki saat bekleme var.'],
      [N, 'Efe yayında. Yorumlar: “Bozkurt öldü mü”, “radyatöre ayran dökün”, “dededen kalan şans bu”. Bir kullanıcı ciddi ciddi radyatör kapağı nasıl açılır, onu yazıyor.'],
      [N, 'Uzaktan bir traktör daha geliyor. Römorkunda saman balyaları. Şoför yaşlı bir amca, kasketi gözüne kadar inik.']],
      ipucu: 'Bozkurt’u kim tamir ederse, o gecenin kahramanı o olacak. Ya da en azından kendini öyle sanacak.',
      choices: [
        { t: '“Baba, sen bilirsin. Su, soğuma, ne gerekiyorsa. Biz yardım ederiz.”', to: 'b4b', set: 'tamir_baba', adim: 'f2_iz.bozkurt', guven: { baba: +1 } },
        { t: 'Yol yardımını bekle. Kimse kahraman olmasın, iki saat sabredin.', to: 'b4b', set: 'tamir_cagir', varsayilan: true },
        { t: 'Yola çık, traktöre el salla. Köylüler her şeyi bilir.', to: 'b4b', set: 'tamir_traktor', adim: 'f2_iz.bozkurt', guven: { baris: +1 } }] },

    b4b: { set: 'sokak', mood: 'gergin', on: ['baba', 'baris', 'efe'], lines: [
      [N, 'Baban gömleğinin kollarını sıvıyor. Yarım saat bekliyor, radyatör kapağını bir bezle açıyor, annenin termosundaki suyu boşaltıyor. Çay soğumuş. Radyatöre çay giriyor.', 'tamir_baba'],
      ['baba', 'Çay bir şey yapmaz. Sudur sonuçta. Biraz da şekerli, iyi gelir.', 'tamir_baba'],
      [N, 'Bozkurt çalışıyor. Hırıldayarak, şekerli çay kokarak, ama çalışıyor. Baban sana dönüyor, kırk yıllık bir zaferle. “Söylemedim mi?” Efe yayına “BABAM BOZKURT’U ÇAYLA DİRİLTTİ” yazıyor.', 'tamir_baba'],
      [N, 'İki saat. Annenin sarmaları bitiyor. Börekler bitiyor. Gönül Hala bütün komplo teorilerini anlatıyor, sonra yenilerini uyduruyor. Yol yardımı iki buçuk saatte geliyor. Kıllı kollu bir usta. Hortumu değiştiriyor, beş dakikada.', 'tamir_cagir'],
      [N, 'Usta “Bu araba gitmez abi” diyor babana. Baban gücenmiş gibi. Usta “Ama gider de, belli olmaz” diye ekliyor. Baban rahatlıyor.', 'tamir_cagir'],
      [N, 'Traktör duruyor. Amca iniyor, kaputa bakıyor, bir şey söylemeden römorktan bir bidon su, bir de tel getiriyor. Hortumu telle bağlıyor. Sigarasını bile söndürmüyor.', 'tamir_traktor'],
      [N, 'Amca Barış’a bakıyor, “Sen bu ailenin damadı mısın?” diyor. Barış kıpkırmızı. Sen kıpkırmızı. Gönül Hala kahkaha atıyor. Amca para almıyor, bir sarma alıyor. Bir sarma ve bir “bayramın mübarek”.', 'tamir_traktor'],
      [N, 'Bozkurt yola çıkıyor ama hava kararmış. Ayvalık’a daha iki saat var. Baban direksiyonun başında olsa gece yolu yapardı. Ama baban direksiyonda değil, sen yorgunsun, gözlerin kapanıyor.'],
      [N, 'Yol kenarında bir tabela: “Zeytin Dalı Motel. Temiz Odalar. Kahvaltı Dahil. Wi-Fi Var.” Wi-Fi kelimesi kırmızıyla yazılmış.'],
      ['efe', 'Wi-Fi var! Burada kalıyoruz. Oy birliği. Kimse karşı çıkmasın.'],
      ['baba', 'Ben çıkıyorum. Annem bulunmadan uyumam.'],
      ['anne', 'Necati, gözlerin kan çanağı. Uyuyacaksın. Annen de bir yerde uyuyordur şimdi. Yetmiş dokuz yaşında, gece yolu yapmaz.']],
      next: 'b4c' },

    b4c: { set: 'kafe', mood: 'gece', on: ['gonul', 'baba', 'anne', 'efe'], lines: [
      [N, 'Motelin lokantası. Altı masa, beşi boş. Duvarda bir saz, bir Atatürk portresi, bir de imzalı bir futbolcu fotoğrafı. Futbolcuyu kimse tanımıyor. Garson da tanımıyor.'],
      [N, 'Menüde tek şey var: mercimek çorbası. Garson “başka bir şey de yaparız” diyor, ama ne yapacağını söylemiyor. Herkes mercimek istiyor.'],
      [N, 'Baban çorbasına dokunmuyor. Kaşığı tabağın içinde dik duruyor, bir bayrak direği gibi.'],
      ['gonul', 'Ben bir şey diyeceğim, kızmayın. Annem yetmiş dokuz yaşında. Bir adamla kaçtı. Bu normal mi? Değil. Demek ki annemin kafası yerinde değil.'],
      ['anne', 'Gönül, ne diyorsun sen?'],
      ['gonul', 'Doğru söylüyorum. Benim boşanma avukatım vardı ya, Selda Hanım. O anlatmıştı. Yaşlı biri böyle saçma kararlar veriyorsa aile mahkemeye gidebiliyormuş. Vasi atanıyormuş.'],
      [N, 'Masada bir sessizlik. Garson ekmek sepetini bırakıp hızla uzaklaşıyor. O da bir şey sezmiş.'],
      ['efe', 'Anne, babaanneye vasi mi atayacaksın? Babaanne beni Monopoly’de her seferinde yeniyor. Kafası benden iyi çalışıyor.'],
      ['gonul', 'Monopoly başka, hayat başka.'],
      ['baba', 'Gönül, sus. Annemin kafası yerinde. Annem benim tansiyon ilacımın saatini benden iyi biliyor.'],
      [N, 'Baban bunu söylerken sana bakıyor. Babaannenin mesajını hatırlıyorsun: “Kırmızı kutu. Akşam bir tane.” Babanın cebinde kırmızı kutu. Henüz içmedi.'],
      ['gonul', 'Ben sadece söylüyorum. Avukat Selda Hanım’ın numarası bende. Bayramdan sonra ararız. Bir danışırız. Ne var bunda?'],
      ['anne', 'Danışırken annen nikâh masasına oturur, Gönül. Bayramdan sonra her şey olmuş biter.'],
      [N, 'Gönül Hala bunu düşünüyor. Gözleri kısılıyor. Bir plan yapıyor, belli. Bu ailede herkes bu gece bir plan yapıyor. Babaannen de bir yerlerde, büyük ihtimalle, bir plan yapıyor.'],
      [N, 'Baban sonunda kırmızı kutuyu çıkarıyor, bir hap alıyor, sudan bir yudum içiyor. Sonra kutuya bakıp kalıyor. Kutunun üstüne annesinin el yazısıyla “Akşam. Unutma.” yazılmış. Babaannen kaçarken bile ilacını düşünmüş.']],
      next: 'g2hala' },

    b4d: { set: 'kafe', mood: 'gece', on: ['baba', 'baris'], lines: [
      [N, 'Yemekten sonra lokantada iki kişi kalıyor. Baban ve Barış. Sen kapının yanında, çay ocağının önünde. İkisi de seni görmüyor. Ya da görüyor ama aldırmıyor.'],
      [N, 'Baban bir çay daha söylüyor. Barış da. Garson iki çayı getirirken “bunlar son” diyor. Bayram yolunda motel garsonları da yorgundur.'],
      ['baba', 'Deden. Hüsnü Bey. Nasıl biri?'],
      ['baris', 'Fıkra anlatır. Hep aynı on fıkrayı. Bir de akşam ezanında balkona çıkar, denize bakar. Ne bakıyorsun diye sorarım, “vapur geçecek” der. Vapur yirmi yıldır geçmiyor o hattan.'],
      ['baba', 'Babaannenden... yani senin babaannenden sonra mı başladı bu?'],
      ['baris', 'Babaannem üç yıl önce öldü. Dedem bir yıl konuşmadı. Sonra torunlar ona tablet aldık. Mahalleden biri Facebook’u açtı. Bir gün baktım, akşam ezanında balkonda değil. Odasında, tablete gülüyor.'],
      [N, 'Baban çayını karıştırıyor. Şekersiz içer ama karıştırır. Kırk yıllık bir alışkanlık. Rahmetli dedenden kalma.'],
      ['baba', 'Babam öldüğünde on yaşındaydım. Annem bir kere ağladı. Cenazede. Sonra hiç. Dikiş makinesinin başına oturdu, kırk yıl kalkmadı. Ben onu hep makinenin başında hatırlıyorum.'],
      ['baris', 'Belki artık kalkmak istiyordur.'],
      [N, 'Baban bir şey demiyor. Çayını içiyor. Bardağı tabağa koyuyor, ses çıkarmadan. Sonra Barış’a bakıyor, ilk defa bir şüpheli gibi değil.'],
      ['baba', 'Senin arabanı buluruz evlat. Söz. Annem dedeni gezdirmeye götürdüyse, arabanı da yıkatır getirir. Terzidir, düzensizliğe dayanamaz.'],
      [N, 'Barış gülüyor. Baban da gülüyor, bıyığının altından. İki adam, bir motel lokantasında, yetmiş dokuz ve seksen bir yaşında iki kaçağın arkasından. Garson ışıkları söndürmeye başlıyor.']],
      next: 'b5' },

    b5: { set: 'oda', mood: 'gece', on: ['baris', 'efe'], lines: [
      [N, 'Zeytin Dalı Motel. Resepsiyonda bir televizyon, içinde bir yarışma programı. Resepsiyondaki kadın televizyondan gözünü ayırmadan anahtarları uzatıyor.'],
      [N, 'Üç oda kalmış. Bayram yolu, bütün moteller dolu. Üç oda, yedi kişi. Matematik yine tutmuyor.'],
      [N, 'Annenle baban bir odaya. Gönül Hala bir odaya, çünkü horluyor ve bunu inkâr ediyor. Geriye bir oda kalıyor. İki yatak. Ve sen, Efe, Barış.'],
      ['gonul', 'Efe benimle kalsın. Hayır, kalmasın, gece boyu yayın yapar. Efe, sen kuzeninle kal.'],
      [N, 'Barış elinde küçük çantasıyla duruyor. Kabin memurunun çantası, her şey düzenli, tekerlekleri bile temiz. Sana bakıyor, kibarca ama yorgun.'],
      ['baris', 'Ben arabada yatarım. Gerçekten. Uçakta otururken uyumaya alışığım. Sorun değil.'],
      ['efe', 'Abi, ben bütün gece yayın yapacağım zaten. Uyumayacağım. Siz ikiniz odayı alın.'],
      [N, 'Resepsiyondaki kadın televizyondan gözünü ayırıyor, ilk defa. Size bakıyor. Bir şey biliyormuş gibi gülümsüyor. Sonra yarışmaya dönüyor.'],
      [N, 'Anahtar senin elinde. Oda yedi. Kimin kalacağına sen karar vereceksin.']],
      ipucu: 'Bu gece kimin yanında uyuduğun değil, kimin yanında uyanık kaldığın önemli.',
      choices: [
        { t: '“Efe benimle. Barış, sen de gel, yer yatağı yaparız.”', to: 'b5b', set: 'oda_efe', guven: { efe: +1 } },
        { t: '“Efe yayınını Gönül Hala’nın odasında yapsın. Barış, oda bizim.”', to: 'b5b', set: 'oda_baris', guven: { baris: +1, efe: -1 } },
        { t: 'Anahtarı Barış’a ver. Sen Bozkurt’ta yat. Babaannenin mesajlarını beklersin.', to: 'b5b', set: 'oda_araba', guven: { nebahat: +1 } }] },

    b5b: { set: 'oda', mood: 'gece', on: ['baris', 'efe'], lines: [
      [N, 'Oda küçük. İki tek yatak, bir televizyon, duvarda zeytin ağacı tablosu. Efe bir yatağa atlıyor, yayını açıyor. Barış yere battaniye seriyor, katlıyor, düzeltiyor. Kabin memuru düzeni.', 'oda_efe'],
      ['efe', 'Millet, oda turu. Bu Barış abi, yerde yatıyor. Bu kuzenim, yayına girmiyor çünkü utangaç. Bu da tablo. Zeytin.', 'oda_efe'],
      [N, 'Efe Gönül Hala’nın odasına sürgün ediliyor. Kapıda dönüp sana bir bakış atıyor: “Beni sattın.” Ama sonra gülüyor. Gönül Hala’nın horlaması yayına çıkacak, takipçiler bayılacak.', 'oda_baris'],
      [N, 'Barış yatağın kenarına oturuyor. Aranızda bir komodin, üstünde bir abajur. Kimse abajuru kapatmıyor. Kapatmak bir şey demek olur. Açık kalması da bir şey demek, ama daha az.', 'oda_baris'],
      [N, 'Bozkurt’un ön koltuğunu yatırıyorsun. Halıyı üstüne örtüyorsun. Halı nihayet bir işe yaradı. Yirmi yılın sırrı çözüldü: halı, bu gece için yolculuğa gelmiş.', 'oda_araba'],
      [N, 'Motelin ışıkları birer birer sönüyor. Oda yedinin ışığı yanık. Barış pencereden bakıyor, sonra perdeyi çekiyor. Sen Bozkurt’ta telefonla, karanlıkta, yalnızsın.', 'oda_araba'],
      [N, 'Barış bir süre sonra konuşuyor. Karanlığa, tavana, belki sana.'],
      ['baris', 'Dedem anneannemle elli yıl evli kaldı. İyi bir evlilikti. Ama dedem hep bir şey beklerdi. Akşamları iskeleye inerdi, son vapuru izlerdi. Sorardık, “Ne bekliyorsun dede?” “Bir mektup” derdi.', '!oda_araba'],
      ['baris', 'Anneannem üç yıl önce öldü. Dedem bir yıl konuşmadı. Sonra bir gün tablet istedi. Facebook açmak istedi. Biz güldük. Gülmemeliydik.', '!oda_araba'],
      [N, 'Barış sana bir mesaj atıyor, aynı motelin otoparkından odaya: “Uyudun mu? Dedem elli dokuz yıl bir mektup bekledi. Sence bu deli işi mi, yoksa biz mi deliyiz?”', 'oda_araba'],
      ['baris', 'Sence bu deli işi mi? Elli dokuz yıl sonra kaçmak? Yoksa biz mi deliyiz, elli dokuz yıl bir şeyi beklemeyen?', '!oda_araba']],
      ipucu: 'Barış bir soru soruyor ama aslında senin ne düşündüğünü değil, ne tarafta olduğunu merak ediyor.',
      choices: [
        { t: '“Deli işi değil. Bence dünyanın en akıllıca işi.”', to: 'b5c', set: 'deli_degil', guven: { baris: +1 } },
        { t: '“Biraz deli işi. Ama güzel bir delilik.”', to: 'b5c', set: 'deli_biraz' },
        { t: '“Bilmiyorum. Babam bu gece bir hap içti, kutunun üstünde babaannemin yazısı vardı. Ben sadece bunu biliyorum.”', to: 'b5c', set: 'deli_bilmem', guven: { baba: +1 } }] },

    b5c: { set: 'oda', mood: 'gece', on: ['baris'], lines: [
      [N, 'Barış gülüyor. Sessiz bir gülüş, burnundan. “Dünyanın en akıllıca işi” diye tekrarlıyor. “Bunu dedeme söylemeliyim. Ya da söylememeliyim, şımarır.”', 'deli_degil'],
      [N, 'Barış başını sallıyor. “Güzel bir delilik” diyor. “Uçakta bunu derdik. Biri camdan bulutların fotoğrafını çekerken ağlarsa, güzel bir delilik.”', 'deli_biraz'],
      [N, 'Barış bir süre bir şey demiyor. Sonra “Kırmızı kutu” diyor. “Dedem de anneannemin ilaçlarını kutulara yazardı. Elli yıl. Sevmek böyle bir şey galiba. Kutulara yazmak.”', 'deli_bilmem'],
      [N, 'Barış telefonunu açıp sana bir fotoğraf gösteriyor. Ya da gönderiyor, motelin otoparkına. Bir vapur. Eski, beyaz, bacası kırmızı. Köprüde genç bir adam, beyaz üniformalı. Yanında, iskelede, uzun saçlı bir kız.'],
      ['baris', 'Bu fotoğrafı dedemin cüzdanında buldum, anneannemin cenazesinden sonra. Arkasında bir tarih var: Ayvalık, Temmuz 1965. Kızın yüzü belli değil ama elbisesi belli. Kendi dikmiş gibi duruyor.', '!oda_araba'],
      [N, 'Barış yazıyor: “Dedemin cüzdanından. Arkasında Ayvalık, Temmuz 1965 yazıyor. Kızın elbisesine bak. Kendi dikmiş gibi.”', 'oda_araba'],
      [N, 'Fotoğrafı büyütüyorsun. Kızın elbisesinin yakası. Küçük, işlemeli, papatyalı bir yaka. Babaannenin sandığında, en üstte, naftalinlerin arasında aynı yakadan bir parça kumaş var. Sen gördün. Küçükken. Babaannen “ilk diktiğim şey” demişti.'],
      [N, 'Barış ya da sen, ikinizden biri, “Bu o” diyor. Hangisi dediği önemli değil. İkiniz de biliyorsunuz.'],
      [N, 'Dışarıda bir köpek havlıyor. Motelin tabelası cızırdıyor. Uzaktan bir otobüs geçiyor, bayram yolcuları, uykulu, yorgun.'],
      [N, 'Tam o sırada telefonun titriyor. Babaannen. Bu sefer fotoğraf değil. Yazı. “Uyudun mu?”']],
      next: 'g2barisr' },

    b6: { set: 'oda', mood: 'gece', tel: { ad: 'Babaanne 🧵', tur: 'dm' }, on: ['nebahat'], lines: [
      ['nebahat', 'Uyudun mu?'],
      ['nebahat', 'Ben uyuyamadım. Hüsnü horluyor. Elli dokuz yıl bekledim, adam horluyor. Kader.'],
      ['nebahat', 'Babana bak ama. Tansiyon ilacını içti mi? Kırmızı kutu. Akşam bir tane.'],
      [N, 'Ekranda yazıyor işareti. Babaannen yazıyor, siliyor, yazıyor. Sonunda gelen mesaj kısa.'],
      ['nebahat', 'Kızgın mısınız? Doğru söyle.'],
      [N, 'Bir sürü cevap aklına geliyor. Baban kızgın, annen ağladı, Gönül Hala bir komplo kurdu, Efe seni dört bin kişiye anlattı, Barış seni bekliyor. Bir de Turan Amca’nın feribottaki sesi: “Tapu işlerini konuşalım.”'],
      [N, 'Ne yazacaksın?']],
      ipucu: 'Babaannen gece yarısı bir pencere açtı. Bu pencereden ne geçireceğin, yarın kimin kimi bulacağını belirler.',
      choices: [
        { t: '“Neredesin babaanne? Sadece bilmek istiyorum. Kimseye söylemem.”', to: 'b6b', set: 'msj_nerde' },
        { t: '“Babam çok korktu. Bir kere arasan, sesini duysa yeter.”', to: 'b6b', set: 'msj_endise', guven: { baba: +1 } },
        { t: '“Turan Amca tapuyu konuşmak istiyor. Bilmen lazım.”', to: 'b6b', set: 'msj_turan', guven: { nebahat: +1 } }] },

    b6b: { set: 'oda', mood: 'gece', tel: { ad: 'Babaanne 🧵', tur: 'dm' }, on: ['nebahat'], lines: [
      ['nebahat', 'Söylemezsin biliyorum. Ama söyletirler. Baban gözlerine bakar, sen de dayanamazsın. Ben seni bilirim, küçükken de dayanamazdın.', 'msj_nerde'],
      ['nebahat', 'Uzakta değilim. Bu kadarını söylerim.', 'msj_nerde'],
      ['nebahat', 'Necati korkar. Babası öldüğünde de korkmuştu. On yaşındaydı. Bütün gece kapının önünde oturdu, babası gelecek diye.', 'msj_endise'],
      ['nebahat', 'Ararım. Yarın ararım. Söz. Bu gece değil. Bu gece sesim titrer, anlar.', 'msj_endise'],
      ['nebahat', 'Biliyorum. Neden kaçtım sanıyorsun?', 'msj_turan'],
      ['nebahat', 'Turan iki yıldır bir şeyler imzalatmaya çalışıyor. “Anne, şunu da imzala, düzene koyalım.” Ben imzalamadım. Ama bir şey var, aklıma takılan. Sonra anlatırım.', 'msj_turan'],
      [N, 'Ekranda uzun bir süre yazıyor işareti. Sonra bir ses kaydı geliyor. Üç saniye. Babaannen bir şey demiyor. Sadece bir horlama sesi. Uzaktan, derinden, deniz motoru gibi. Hüsnü Kaptan.'],
      ['nebahat', 'Bak işte. Elli dokuz yıl.'],
      ['nebahat', 'İyi geceler. Ayranın tadı aynıymış bu arada. Hiç değişmemiş.']],
      next: 'b7' },

    b7: { set: 'oda', mood: 'gece', on: ['baris'], son: true, lines: [
      [N, 'Telefonu göğsüne koyuyorsun. Tavan. Zeytin ağacı tablosu. Duvarın arkasında Gönül Hala’nın horlaması, bir de televizyon sesi.', '!oda_araba'],
      [N, 'Telefonu göğsüne koyuyorsun. Bozkurt’un tavanı. Halının naftalin kokusu. Motelin tabelası yanıp sönüyor: Zeytin Dalı, Zeytin Dalı.', 'oda_araba'],
      [N, 'Bir şey dikkatini çekiyor. Az önce babaannenin attığı ses kaydı. Horlama sesinin arkasında başka bir ses var. Bir televizyon. Bir yarışma programı. “Doğru cevap... B şıkkı!”'],
      [N, 'Kulağını kabartıyorsun. Duvarın arkasından, uzaktan, aynı ses geliyor. Resepsiyondaki televizyon. Aynı yarışma. Aynı sunucu. Aynı anda.'],
      [N, 'Bir dakika. Bu motelde mi?'],
      [N, 'Telefonda konum paylaşımını açıyorsun. Babaannenin konumu üç gündür kapalıydı. Ama şimdi, sadece bir saniye için, gri nokta mavi oluyor. Belki yanlışlıkla. Belki ses kaydını gönderirken.'],
      [N, 'Mavi nokta haritada yanıp sönüyor. Senin noktanla aynı yerde. Neredeyse üst üste. Aradaki mesafe: yüz kırk metre.'],
      [N, 'Sonra nokta tekrar griye dönüyor. Kapanıyor.'],
      ['baris', 'Ne oldu? Yüzün bembeyaz.', '!oda_araba'],
      [N, 'Barış’a mesaj atıyorsun. Cevap bir saniyede geliyor: “Uyumuyordum zaten. Ne oldu?”', 'oda_araba'],
      [N, 'Aynı motel. Aynı gece. Babaannen burada. Belki yan binada, belki bahçedeki bungalovlardan birinde. Yüz kırk metre ve bir karar.'],
      [N, 'Babana söylersen, beş dakikada bütün motel ayağa kalkar. Söylemezsen, sabah onlar çoktan gitmiş olur.'],
      [N, 'Ya da üçüncü bir yol var. Ayakkabılarını giyip, kimseyi uyandırmadan, karanlıkta yüz kırk metre yürümek.']],
      gelecek: 'Gece yarısı motelin bahçesinde bir tavla masası, bir semaver, iki yaşlı âşık ve elli dokuz yıllık bir mektup seni bekliyor.' }
  }
};
