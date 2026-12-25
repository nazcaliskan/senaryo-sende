import { N } from '../_ortak.js';

// Babaanne Firarda · Bölüm 2: "Konum Atmam"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FIRAR_KANON.md
// Tesiste jandarma, Barış Bozkurt'a biniyor, babaannenin bilmece fotoğrafları, Susurluk'ta tost, hararet, Zeytin Dalı Motel.
// Mekânlar: kafe (tesis, tostçu, motel lokantası), sokak (yol), oda (motel odası, gece).
// Büyük kararlar: k2_sikayet_et / k2_sikayet_etme (b0), k2_bilmece_aile / k2_bilmece_sakla / k2_bilmece_baris (b2).
// Sonraki bölümlerin okuduğu küçük bayraklar: oda_baris, oda_efe, oda_araba, msj_turan, g2_kenan, tamir_baba.

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Facebook’u babaannene senin açtığını tesiste herkese söyledin. Baban hâlâ sana tam bakamıyor.', 'k1_not_goster'],
    ['Facebook’u senin açtığını kimseye söylemedin. Babaannenle aranda bir sır var.', 'k1_not_sakla'],
    ['Babaanneni hoparlörden aradın; sesini herkes duydu, sonra konumunu kapattı.', 'k1_not_ara'],
    ['Babaannene ne yaparsa yapsın kızmayacağına söz verdin.', 'k1_soz_asla'],
    ['Babaannen ne yapacağını sorduğun için vazgeçti, anlatmadı.', 'k1_soz_ne'],
    ['Babaannen Bereket Tesisleri’nde kayboldu. Camda bir not vardı: “Evleniyorum. Aramayın.”']],
  gorevler: [
    { id: 'f2_iz', ad: 'Babaannenin izini sür', alt: 'Babaannen konum atmıyor ama fotoğraf atıyor. Her fotoğraf bir ipucu.',
      adimlar: [{ id: 'ihbar', ad: 'Doğru ihbarı bul' }, { id: 'hala', ad: 'Gönül Hala’yı yatıştır' }, { id: 'bozkurt', ad: 'Bozkurt’u yeniden yola çıkar' }], gerek: 2,
      odul: { guven: { nebahat: +1 }, not: 'Babaannen sana daha çok güveniyor · ipucu: bu gece yüz kırk metre çok yakın.' } },
    { id: 'f2_yan', ad: 'Kenan_1975', yan: true, alt: 'Efe’nin yayınına bir isim düşüyor. Efe hızlıca geçiyor.',
      adimlar: [{ id: 'kenan', ad: 'Kenan_1975’i fark et' }],
      odul: { not: 'Kenan_1975 Efe’nin babası. Efe bunu sana söylemedi; sen fark ettin.' } }],
  nodes: {
    g2soguk: { set: 'oda', mood: 'gece', soguk: true, lines: [
      [N, 'Gece biri on dört geçiyor. Bir motel odasında, eğri asılmış bir zeytin ağacı tablosunun altında bir telefon ekranı yanıyor.'],
      [N, 'Babaannenden iki kelime gelmiş: “Uyudun mu?”'],
      [N, 'Yan yataktan biri “Cevap verecek misin?” diye soruyor. Sesi uykulu değil; hiç uyumamış.'],
      [N, 'Bu odaya gelene kadar bir jandarmayla, bir tostçuyla ve kaputundan buhar çıkan bir minibüsle uğraşman gerekecek.']],
      next: 'b0' },

    b0: { set: 'kafe', mood: 'gergin', bolum: 'Bölüm 2 · Konum Atmam', on: ['baba', 'baris', 'gonul'], soru: 'Barış dedesini şikâyet edecek mi?', lines: [
      [N, 'Jandarma aracı tesisin otoparkına giriyor. İnen astsubay genç, şapkasını çıkarıp notu okuyor ve iç çekiyor.'],
      [N, 'Baban astsubaya Facebook’u göstermek istiyor; telefonu senden alıp ekranı büyütüyor.', 'k1_not_goster'],
      [N, 'Baban astsubaya telefonda duyduklarını anlatıyor: “Ben iyiyim, aramayın, dedi.” Astsubay bunu not etmiyor bile.', 'k1_not_ara'],
      ['baba', 'Yetmiş dokuz yaşında bir kadın. İlaçları var. Kendi isteğiyle gitmiş olsa bile bir bakın.'],
      [N, 'Astsubay notu katlayıp geri veriyor. “Kendi el yazısıysa ve reşitse yapacak bir şey yok amca” diyor. “Ama araç çalıntıysa o başka.”'],
      [N, 'Herkes Barış’a dönüyor. Barış telefonunu elinde çeviriyor; ekranda babasının cevapsız aramaları birikmiş.'],
      ['baris', 'Arabanın ruhsatı benim adıma. Şikâyet edersem plakayı arayacaklar. Bulurlarsa dedemi de bulurlar. Babaanneni de.'],
      ['baris', 'Ama dedem karakola düşer. Seksen bir yaşında. Sen ne dersin?']],
      ipucu: 'Bir plaka iki yaşlıyı bulabilir. Ama onları nasıl bulduğun da bir cevap.',
      choices: [
        { t: '“Şikâyet et. Bulurlarsa onları da buluruz, sonra şikâyeti geri alırsın.”', to: 'b0b', set: 'k2_sikayet_et', guven: { baba: +1, baris: -1, vasi: +1 },
          buyuk: 'Barış dedesini şikâyet etti. Jandarma kayıtlarında artık bir plaka var.' },
        { t: '“Yapma. Dedeni hırsız gibi aratma. Biz buluruz.”', to: 'b0b', set: 'k2_sikayet_etme', guven: { baris: +1, kacis: +1 },
          buyuk: 'Barış’ı dedesini şikâyet etmekten vazgeçirdin.' }] },

    b0b: { set: 'kafe', mood: 'gergin', on: ['baris', 'baba'], lines: [
      [N, 'Barış tutanağı imzalıyor. Kalemi bıraktığında eli bir an kâğıdın üstünde kalıyor.', 'k2_sikayet_et'],
      ['baris', 'Dedem bunu duyunca bana bir fıkra anlatır. Sonu da hiç güldürmez.', 'k2_sikayet_et'],
      [N, 'Astsubay plakayı telsize okuyor. Baban rahatlamış, astsubayın elini iki eliyle sıkıyor.', 'k2_sikayet_et'],
      [N, 'Barış kalemi astsubaya geri veriyor. “Vazgeçtim” diyor. Astsubay omuz silkip arabasına dönüyor.', 'k2_sikayet_etme'],
      ['baba', 'Şimdi ne yapacağız? Kimse bir şey yapmayacak mı?', 'k2_sikayet_etme'],
      ['baris', 'Biz yapacağız. Benim arabam yok, sizin minibüsünüz var. Bir koltuk da fazla görünüyor.', 'k2_sikayet_etme'],
      [N, 'Barış yanına yaklaşıp sesini alçaltıyor. “Facebook’u açan sendin, değil mi? Yüzünden belli.”', 'k1_not_sakla'],
      [N, 'Annen herkese birer dolma uzatıyor. Baban saatine bakıp “Bayram bitmeden bulacağız” diyor. Kimse ona itiraz etmiyor.']],
      next: 'b0c' },

    b0c: { set: 'kafe', mood: 'gergin', on: ['baris', 'baba'], lines: [
      [N, 'Barış’ın telefonu yine çalıyor. Bu sefer açıyor ve hoparlöre alıyor; elleri dolmayla dolu.'],
      [N, 'Telefondaki ses kalın ve sert. Barış’ın babası Haluk Bey, İzmir’den arıyor.'],
      [N, 'Haluk Bey “Cunda’daki evin anahtarı bende” diyor. “Babam oraya gidemez. Gitse de giremez. Sen de peşine düşme, eve dön.”'],
      ['baris', 'Baba, dedem kaçtı. Bir kadınla. Evlenecekmiş.'],
      [N, 'Telefonda uzun bir sessizlik oluyor. Sonra Haluk Bey’in sesi alçalıyor: “Hangi kadınla?”'],
      ['baris', 'Nebahat Hanım. Yetmiş dokuz yaşında. Torunu yanımda.'],
      [N, 'Haluk Bey bir şey demeden kapatıyor. Barış telefonu cebine koyuyor, gözlerini kaçırıyor.'],
      ['baris', 'Babam bir isme hiç bu kadar uzun susmamıştı.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Söyle gitsin.', y: 1, cevap: 'Söyledim işte.' }, { t: '(kaşını kaldır)', y: 0 }] }],
      next: 'b1' },

    b1: { set: 'sokak', on: ['baris', 'gonul', 'efe'], lines: [
      [N, 'Barış küçük valizini Bozkurt’un bagajına, halının yanına sıkıştırıyor. Minibüste bir koltuk boş, babaanneninki.'],
      [N, 'Gönül Hala Barış’ı yukarıdan aşağı süzüyor. Kabin memuru olduğunu öğrenince sesi yumuşuyor.'],
      ['gonul', 'Bekâr mısın sen? Sormak ayıp değil. Bizim ailede herkes sorar.'],
      ['baris', 'Şu an arabasızım. Gerisi önemli değil.'],
      [N, 'Annen Barış’ın eline bir poşet tutuşturuyor; içinde iki dolma, bir peçete ve bir şişe kolonya var. “Yol uzun” diyor, başka bir şey demiyor.'],
      [N, 'Barış nereye oturacağını bilemeden kapıda bekliyor. Baban zaten ön koltukta; Efe arkada telefonuyla meşgul.']],
      ipucu: 'Barış’ın oturduğu yer, bu yolculukta kiminle konuşacağını belirler.',
      choices: [
        { t: '“Barış öne geçsin. Kabin memuru, yön bulmayı bilir.”', to: 'b1b', set: 'baris_on', guven: { baris: +1, baba: -1 } },
        { t: '“Gönül Hala’nın yanına otursun. Sorularını cevaplasın, herkes rahatlasın.”', to: 'b1b', set: 'baris_gonul' },
        { t: '“Arkaya, Efe’nin yanına. Halıyı birlikte tutarsınız.”', to: 'b1b', set: 'baris_arka', guven: { efe: +1 } }] },

    b1b: { set: 'sokak', on: ['baris', 'baba', 'efe'], lines: [
      [N, 'Baban homurdanarak arkaya geçiyor. Barış haritayı açmıyor bile; telefonundan arabasının son konumuna bakıyor.', 'baris_on'],
      ['baba', 'Ben bu yolu kırk yıldır bilirim. Ama madem kabin memuru, bilsin bakalım.', 'baris_on'],
      [N, 'Gönül Hala yarım saatte Barış’ın maaşını, burcunu ve Tokyo’da kaç kez kaybolduğunu öğreniyor.', 'baris_gonul'],
      ['baris', 'İki kez. Birinde yolu bir teyze gösterdi. Teyzeler her yerde aynı.', 'baris_gonul'],
      [N, 'Barış halının yanına oturuyor. Efe ona telefonunu gösteriyor; ikisi bir şeye sessizce gülüyor.', 'baris_arka'],
      ['efe', 'Abi, dedenin kasketi yayında görünse tanır mısın?', 'baris_arka'],
      [N, 'Bozkurt Balıkesir yoluna çıkıyor. Bir saat sonra telefonun titriyor: babaannenden bir fotoğraf.']],
      next: 'b2' },

    b2: { set: 'sokak', on: ['baris', 'gonul'], soru: 'Babaannenin fotoğrafını kime göstereceksin?', lines: [
      [N, 'Fotoğrafta bir masa var. İki bardak köpüklü ayran, ortadan kesilmiş iki tost ve masanın kenarında yarısı görünen bir peçetelik: “...urluk.”'],
      [N, 'Babaannen altına tek bir kelime yazmış: “Afiyet.”'],
      [N, 'Bu yolu bilen herkes bilir; Susurluk yirmi kilometre ileride. Fotoğraf on dakika önce çekilmiş.'],
      [N, 'Arabada herkes konuşuyor. Annen Saniye Teyze’yi arıyor, Gönül Hala Turan Amca’ya yazıyor, baban radyoda haberleri bekliyor.'],
      [N, 'Bu fotoğrafı bir tek sana atmış. Gönül Hala’nın telefonuna gelmedi, babanınkine de gelmedi.']],
      ipucu: 'Bilmece sana geldi. Kiminle paylaştığın, babaannenle aranda kalan şeyi değiştirir.',
      choices: [
        { t: 'Fotoğrafı herkese göster: “Susurluk’talar. Basın gaza!”', to: 'b2b', set: 'k2_bilmece_aile', guven: { baba: +1, nebahat: -1, vasi: +1 },
          buyuk: 'Babaannenin sana attığı bilmeceyi bütün aileye gösterdin.' },
        { t: 'Kimseye söyleme. Babaannen sana güvendi.', to: 'b2b', set: 'k2_bilmece_sakla', guven: { nebahat: +1, kacis: +1 },
          buyuk: 'Babaannenin bilmecesini kimseye göstermedin.' },
        { t: 'Sadece Barış’a göster, sessizce. Ne yapacağınıza birlikte karar verin.', to: 'b2b', set: 'k2_bilmece_baris', guven: { baris: +1 },
          buyuk: 'Babaannenin bilmecesini yalnızca Barış’la paylaştın.' }] },

    b2b: { set: 'sokak', on: ['baba', 'baris', 'efe'], lines: [
      [N, 'Baban fotoğrafı görünce yerinden fırlıyor. “Susurluk!” diye bağırıyor. “Bas gaza!”', 'k2_bilmece_aile'],
      [N, 'Bir dakika sonra babaannenden yeni bir mesaj geliyor: “Herkese göstermişsin. Gönül’ün sesini buradan duydum.”', 'k2_bilmece_aile'],
      [N, 'Telefonu cebine koyuyorsun. Susurluk tabelası geçiyor; sen sinyal vermeden sağ şeride geçiyorsun. Kimse bir şey anlamıyor.', 'k2_bilmece_sakla'],
      [N, 'Babaannenden bir gülen surat geliyor. Sonra bir kalp. Babaannen kalp göndermeyi de öğrenmiş.', 'k2_bilmece_sakla'],
      [N, 'Barış fotoğrafa bakıp kaşlarını kaldırıyor. “Dedem tost sevmez” diyor alçak sesle. “Demek ki âşık.”', 'k2_bilmece_baris'],
      ['baris', 'Susurluk’a sapalım ama kimseye söylemeyelim. Ben “tuvalet” derim.', 'k2_bilmece_baris'],
      [N, 'Efe telefonunu iki eliyle tutmuş, yüzü ekranın ışığında. Yorumlar şelale gibi akıyor.'],
      ['efe', '{ad}, takipçiler tost fotoğrafı yağdırıyor. Hangisi babaannemin masası? Sen söyle, ben yayında okuyayım.']],
      next: 'g2ihbar' },

    g2ihbar: { set: 'sokak', on: ['efe', 'baris'], lines: [
      [N, 'Efe ekranı sana çeviriyor. Dört fotoğraf var, dördünde de tost ve ayran.']],
      ipucu: 'Babaannenin fotoğrafında iki şey vardı: köpüklü ayran ve yarım okunan bir peçetelik.',
      oyun: { tur: 'kanit', kim: 'efe', soru: 'Hangi fotoğraf babaannenin masası?', esyalar: [
        { id: 'yesil', ad: 'Yeşil peçetelikli masa', t: 'Köpüklü iki ayran, ortadan kesilmiş iki tost. Peçetelikte “Susurluk” yazıyor.', sonuc: 'dogru', tepki: 'Peçetelik de köpük de aynı. Efe “Sen dedektif misin?” diye soruyor.' },
        { id: 'mavi', ad: 'Mavi peçetelikli masa', t: 'Tost da ayran da var. Peçetelikte “Kayseri” yazıyor.', sonuc: 'yanlis', tepki: 'Efe “Kayseri ters yön” diyor. Haklı.' },
        { id: 'hamburg', ad: 'Hamburg’dan bir tost', t: 'Almanya’dan bir takipçi yazmış: “Bizde de var, gurbetçi tostu.”', sonuc: 'komik', tepki: 'Hamburg’da tost var, ayran var. Babaanne yok.' },
        { id: 'kenan', ad: 'Kenan_1975’in tostu', t: 'Bir tost, bir ayran. Altında tek cümle: “Ben de arıyorum.”', sonuc: 'kenan', tepki: 'Efe fotoğrafa bakıyor, bir şey demiyor, ekranı hızla kaydırıyor.' }],
        sonucMetni: { dogru: 'Yeşil peçetelik, Susurluk. Babaannen tost yiyor ve bunu bilmeni istiyor.', kenan: 'Kenan_1975. Efe’nin yüzü bir an değişti, sonra toparlandı.', komik: 'Hamburg’a gidecek benzin yok.' } },
      choices: [
        { t: 'Doğru tost fotoğrafını buldun.', to: 'b3', sonuc: 'dogru', adim: 'f2_iz.ihbar', set: 'g2_tost' },
        { t: 'Kenan_1975’in fotoğrafını fark ettin.', to: 'b3', sonuc: 'kenan', adim: 'f2_yan.kenan', set: 'g2_kenan' },
        { t: 'Tost fotoğraflarında kayboldun.', to: 'b3', set: 'g2_tost_yok' }] },

    b3: { set: 'kafe', on: ['baris', 'efe', 'gonul'], lines: [
      [N, 'Yeşil peçetelikli tostçu kalabalık; ayran makinesi durmadan akıyor. Pencere kenarındaki masa yeni silinmiş, hâlâ ıslak.'],
      [N, 'Efe peçetelikteki yazıyı yayında yüksek sesle okuyor, sonra telefonu bir an indiriyor.', 'g2_tost'],
      [N, 'Doğru tostçuyu bulmak için iki tane yanlışına uğruyorsunuz. Üçüncüsünde peçetelik yeşil.', 'g2_tost_yok'],
      [N, 'Efe yorumlarda bir isme takılıp kalmış: Kenan_1975. Telefonunu kapatıp cebine koyuyor ve bir daha çıkarmıyor.', 'g2_kenan'],
      [N, 'Tabağın kenarında bir peçete kalmış. Üstüne kalemle bir kalp çizilmiş; içinde “N ve H” yazıyor, altında da 1965.'],
      [N, 'Garson masayı silerken anlatıyor: bir dedeyle bir teyze oturmuş, hesabı kimin ödeyeceğine on dakika tartışmışlar.'],
      [N, 'Sonunda teyze ödemiş. Dedeye de “Elli dokuz yıl önce sen ödeyecektin, ödemedin. Şimdi sus” demiş.'],
      ['gonul', 'Elli dokuz yıl mı? Annem babamla evlendiğinde yirmi yaşındaydı. Bu adamın annemle ne işi var o zamandan?'],
      [N, 'Efe yayından okuyor: biri Balıkesir çıkışında beyaz bir araba görmüş, biri Bandırma diyor, biri de teyzenin şu an Bakırköy’de çay içtiğini yazmış.']],
      ipucu: 'İnternet bazen yalan söyler, bazen en iyi dedektiftir. Kime inandığın bu gece nerede uyuyacağını belirler.',
      choices: [
        { t: '“Balıkesir çıkışındaki fotoğraflı ihbara inanıyorum. Düz devam.”', to: 'b3b', set: 'ihbar_inan', guven: { efe: +1 } },
        { t: '“İnternete inanmayız. Ayvalık’a, Hüsnü Bey’in evine gidiyoruz.”', to: 'b3b', set: 'ihbar_inanma', guven: { baris: +1 } },
        { t: '“Gönül Hala, bu ‘elli dokuz yıl’ ne? Sen bir şey biliyorsun.”', to: 'b3b', set: 'gonul_sor' }] },

    b3b: { set: 'kafe', on: ['baris', 'efe', 'gonul'], lines: [
      ['efe', 'Tamam. Balıkesir. Takipçiler, bu iş sizde.', 'ihbar_inan'],
      [N, 'Efe yayının başlığını değiştiriyor: “Takipçiler Babaanneyi Arıyor.” İzleyen sayısı on bini geçiyor.', 'ihbar_inan'],
      ['baris', 'Dedemin Ayvalık merkezde evi yok aslında. Cunda’da var. Ama orası kilitli, anahtarı babamda.', 'ihbar_inanma'],
      [N, 'Barış bunu söylerken telefonuna bakıyor; babası on birinci kez arıyor. Açmıyor.', 'ihbar_inanma'],
      ['gonul', 'Ben bir şey bilmiyorum. Bildiğim tek şey annemin bir sandığı vardı, kimseye açtırmazdı.', 'gonul_sor'],
      [N, 'Gönül Hala bunu söyleyip susuyor. Sonra peçeteyi alıp çantasına koyuyor; neden aldığını kendisi de bilmiyor gibi.', 'gonul_sor'],
      [N, 'Yola çıkıyorsunuz. Güneş alçalıyor, tarlalar turuncuya dönüyor. Ön paneldeki ışık artık yanıp sönmüyor, sabit yanıyor.']],
      next: 'b3c' },

    b3c: { set: 'sokak', on: ['baris', 'efe', 'anne'], lines: [
      [N, 'Yarım saat sonra babaannenden ikinci bir fotoğraf geliyor. Sararmış, köşesi yırtık bir vapur bileti: Ayvalık–Midilli, 14 Mart 1965.'],
      [N, 'Biletin üstüne tükenmez kalemle bir şey eklenmiş: “Kullanılmadı.”'],
      [N, 'Barış omzunun üstünden ekrana bakıyor. Bir şey diyecek gibi oluyor, sonra vazgeçiyor.'],
      ['baris', 'Dedem o hatta kaptandı. Midilli vapurunda. Altmışlarda.'],
      ['anne', 'Bir saniye. Kaptan mı? Vapur kaptanı mı? Nebahat Hanım hep “Vapurdan korkarım” derdi!'],
      [N, 'Annen bunu söyleyip Saniye Teyze’yi aramak için telefonunu açıyor, sonra kapatıyor. Bunu Saniye’ye bile söyleyemez.'],
      ['efe', 'Kullanılmamış bilet. Yani gitmemiş. Yani biri onu bekletmiş.']],
      ipucu: 'Elli dokuz yıllık bir biletin sorusu sana yöneldi. Kime soracağın, cevabın ne kadar doğru olacağını belirler.',
      choices: [
        { t: 'Babaannene yaz: “Neden binmedin o vapura?”', to: 'b3d', set: 'bilet_sor', guven: { nebahat: +1 } },
        { t: 'Barış’a dön: “Deden sana hiç bundan bahsetti mi?”', to: 'b3d', set: 'bilet_baris', guven: { baris: +1 } },
        { t: 'Telefonu kapat. Önce yol, sonra bilmece.', to: 'b3d', set: 'bilet_yol' }] },

    b3d: { set: 'sokak', on: ['baris', 'efe'], lines: [
      [N, 'Babaannenin cevabı çabuk geliyor: “Binecektim. Annem bileti aldı, kapıyı kilitledi. Sonra da evlendim.”', 'bilet_sor'],
      [N, 'Bir mesaj daha geliyor: “Bu sefer kapıyı kimse kilitlemesin. Sen de kilitleme.”', 'bilet_sor'],
      ['baris', 'Bahsetmedi. Ama her on dört Mart’ta iskeleye inerdi. Saatlerce otururdu. Biz balık tuttuğunu sanardık.', 'bilet_baris'],
      [N, 'Barış bunu söyledikten sonra cama dönüyor. Bir süre dışarıdaki tarlaları izliyor.', 'bilet_baris'],
      [N, 'Telefonu cebine koyup yola bakıyorsun. Biletin tarihi aklından çıkmıyor: on dört Mart.', 'bilet_yol'],
      [N, 'Efe biletin fotoğrafını yayına koymak istiyor, sonra koymuyor. “Bu bizim” diyor. İlk kez bir şeyi yayından saklıyor.']],
      next: 'b4' },

    b4: { set: 'sokak', mood: 'gergin', on: ['baba', 'baris', 'anne'], soru: 'Bozkurt’u kim yola çıkaracak?', lines: [
      [N, 'Balıkesir’e yirmi kilometre kala Bozkurt öksürüyor. Kaputun altından beyaz bir duman yükseliyor; emniyet şeridine çekiyorsun.'],
      ['baba', 'Hararet yaptı. Biraz bekleriz, soğur, suyunu koyarız, gideriz. Ben hallederim.'],
      ['anne', 'Necati, geçen sene de “hallederim” dedin. Köye çekiciyle gittik.'],
      ['baris', 'Ben biraz motor anlarım. Teorik olarak. Uçakta motorlara dokundurmuyorlar.'],
      [N, 'Gönül Hala yol yardımını arıyor; bayram yoğunluğu yüzünden iki saat bekleme var. Uzaktan saman yüklü bir traktör geliyor.']],
      ipucu: 'Bozkurt’u kim tamir ederse o gecenin kahramanı olacak. Ya da kendini öyle sanacak.',
      sure: 10,
      choices: [
        { t: '“Baba, sen bilirsin. Biz yardım ederiz.”', to: 'b4b', set: 'tamir_baba', adim: 'f2_iz.bozkurt', guven: { baba: +1 } },
        { t: 'Yola çık, traktöre el salla. Köylüler her şeyi bilir.', to: 'b4b', set: 'tamir_traktor', adim: 'f2_iz.bozkurt', guven: { baris: +1 } },
        { t: 'Yol yardımını bekle. Kimse kahraman olmasın.', to: 'b4b', set: 'tamir_cagir', varsayilan: true }] },

    b4b: { set: 'sokak', mood: 'gergin', on: ['baba', 'baris', 'efe'], lines: [
      [N, 'Baban yarım saat kaputun başında bekliyor, sonra radyatöre bir şişe su döküyor. Bozkurt bir kez öksürüp çalışıyor.', 'tamir_baba'],
      ['baba', 'Gördünüz mü? Kırk yıl. Kırk yıl bu motoru bilirim.', 'tamir_baba'],
      [N, 'Traktördeki amca iniyor, kaputa bakıp bir hortumu sıkıyor. “Kelepçe gevşemiş” diyor ve cebinden çıkardığı bir tel tokayla sıkıca bağlıyor.', 'tamir_traktor'],
      ['baris', 'Tel toka. Uçağa bunu yazsam işten atılırım.', 'tamir_traktor'],
      [N, 'Yol yardımı iki saat sonra geliyor. O sırada Efe yolun kenarında bir kaplumbağayla canlı yayın yapıyor; izleyenler kaplumbağaya isim buluyor.', 'tamir_cagir'],
      [N, 'Hava kararıyor. Balıkesir’e girmeden yolun kenarında tabelası yanıp sönen bir motel beliriyor: Zeytin Dalı.'],
      ['baba', 'Bu gece burada kalıyoruz. Bozkurt da dinlensin, ben de.']],
      next: 'b4c' },

    b4c: { set: 'kafe', mood: 'gece', on: ['gonul', 'baba', 'anne', 'efe'], lines: [
      [N, 'Motelin lokantasında uzun bir masa kuruluyor. Annen soğuk çantadan dolmaları çıkarıyor, garson mercimek çorbası getiriyor.'],
      [N, 'Baban cebinden kırmızı bir ilaç kutusu çıkarıyor. Kutunun üstünde babaannenin el yazısı var: “Akşam bir tane. Unutma.”'],
      ['baba', 'Kendisi kaçıyor, bana ilaç notu bırakıyor.'],
      [N, 'Kimse gülmüyor. Annen babanın tabağına bir dolma daha koyuyor, sonra “az koy” notunu hatırlayıp geri alıyor.'],
      [N, 'Gönül Hala’nın telefonu çalıyor. Ekranda “Turan Abim” yazıyor; halan telefonu masanın ortasına bırakıp hoparlörü açıyor.'],
      ['turan', 'Gönül, bulamadınız mı hâlâ? Köyde herkes soruyor. Annem bu yaşta rezil olacak.'],
      ['turan', 'Bulursanız bana haber verin. Doktor Sinan’la konuştum, bir muayene yaptıralım. İyiliği için.'],
      [N, 'Baban çorbasını karıştırmayı bırakıyor. Annen sana bakıyor; telefon masanın ortasında, herkesin önünde duruyor.']],
      ipucu: 'Turan Amca “iyiliği için” diyor. Bu sözün ne kadar iyi olduğuna sen karar vereceksin.',
      choices: [
        { t: 'Telefona eğil: “Amca, muayeneye gerek yok. Babaannem çok iyi.”', to: 'b4d', set: 'turan_muayene_red', guven: { nebahat: +1 } },
        { t: 'Bir şey deme. Babana bak.', to: 'b4d', set: 'turan_muayene_sus' },
        { t: '“Haklı olabilir. Bir bakılsın, içimiz rahatlar.”', to: 'b4d', set: 'turan_muayene_evet', guven: { vasi: +1, nebahat: -1 } }] },

    b4d: { set: 'kafe', mood: 'gece', on: ['gonul', 'baba', 'anne'], lines: [
      [N, 'Telefonun öbür ucunda Turan Amca gülüyor. “Tabii yeğenim, sen bilirsin” diyor ama sesi hiç de öyle demiyor.', 'turan_muayene_red'],
      [N, 'Baban telefonu alıp “Abi, sonra konuşuruz” diyor ve kapatıyor. Sana bakmıyor ama bıyığını sıvazlıyor.', 'turan_muayene_sus'],
      ['turan', 'Aferin. Akıllı yeğen. Bak, Necati, çocuk bile anlıyor.', 'turan_muayene_evet'],
      [N, 'Annen çatalını bırakıyor. Babanın yüzü bir an kararıyor, sonra telefonu kapatıyor.', 'turan_muayene_evet'],
      [N, 'Gönül Hala telefonu çantasına atıyor. Masanın öbür ucundan sana bakıyor, sonra telefonunu çıkarıp yazmaya başlıyor.'],
      [N, 'Senin telefonun titriyor; aynı masadan özel mesaj.']],
      next: 'g2hala' },

    g2hala: { set: 'kafe', mood: 'gece', on: ['gonul'], lines: [
      [N, 'Gönül Hala sana bakmıyor. Parmakları hızlı hızlı yazıyor.']],
      ipucu: 'Gönül Hala kızgın değil, korkuyor. Korkan biriyle tartışılmaz, yanına oturulur.',
      oyun: { tur: 'sohbet', kim: 'gonul', soru: 'Gönül Hala özelden yazıyor. Aynı masadan.', akis: [
        ['gonul', 'Sana bir şey soracağım. Aramızda kalsın.'],
        ['gonul', 'Annem bunadı mı sence? Doğru söyle. Yetmiş dokuz yaşında kadın gelinlikle kaçar mı?'],
        { secenek: [
          { t: 'Bunamadı hala. Bence hiç bu kadar aklı başında olmadı.', y: 1, cevap: [['gonul', 'Aklı başında kadın Facebook’tan koca mı bulur?'], ['gonul', 'Gerçi ben de oradan buldum. Neyse.']] },
          { t: 'Bilmiyorum hala. Ben de şaşkınım.', y: 0, cevap: [['gonul', 'Şaşkın olma. Bu ailede bir kişinin aklı başında kalsın.']] },
          { t: 'Biraz bunamış olabilir, haklısın.', y: -1, sonuc: 'kotu', cevap: [['gonul', 'Gördün mü? Turan Abim de öyle diyor. Rapor lazım diyor.']] }] },
        ['gonul', 'Turan Abim aradı. Köyde herkes konuşuyormuş, “Nebahat Hanım kaçmış” diye.'],
        { secenek: [
          { t: 'Köy konuşsun. Babaannem bayramda gelecek.', y: 1, cevap: [['gonul', 'Gelsin de. Dolmaları bende kaldı.']] },
          { t: 'Turan Amca neden bu kadar meraklı?', y: 1, sonuc: 'soru', cevap: [['gonul', 'Abim her şeyi merak eder. Tapuyu, tarlayı, zeytini.'], ['gonul', 'Neden sordun ki?']] },
          { t: 'Hala, yat uyu. Sabah konuşuruz.', y: 0, cevap: [['gonul', 'Uyuyamam. Saniye Teyze arayacak.']] }] }],
        sonucMetni: { iyi: 'Gönül Hala telefonu bırakıp sana bakıyor ve yarım yamalak gülümsüyor.', orta: 'Gönül Hala bir şey demiyor, dolmalara bakıyor.', kotu: 'Gönül Hala Turan Amca’ya “Bak, yeğen de öyle diyor” yazıyor.', soru: 'Turan Amca her şeyi merak ediyor. En çok da tapuyu.' } },
      choices: [
        { t: 'Gönül Hala’yı yatıştırdın.', to: 'b5', sonuc: ['iyi', 'soru'], adim: 'f2_iz.hala', set: 'g2_hala_iyi' },
        { t: 'Gönül Hala’ya hak verdin.', to: 'b5', sonuc: 'kotu', set: 'g2_hala_rapor', guven: { vasi: +1 } },
        { t: 'Gönül Hala’yla yazıştın.', to: 'b5', set: 'g2_hala_orta' }] },

    b5: { set: 'oda', mood: 'gece', on: ['baris', 'efe'], lines: [
      [N, 'Gönül Hala kalkıp boş tabağını mutfağın kapısına bırakıyor. Geçerken elini bir an omzuna koyuyor.', 'g2_hala_iyi'],
      [N, 'Gönül Hala kalkarken telefonunu masada unutuyor. Ekranda Turan Amca’ya yazdığı son mesaj görünüyor: “Yeğen de öyle diyor.”', 'g2_hala_rapor'],
      [N, 'Motelde sadece üç oda boş. Biri annenle babana, biri Gönül Hala’ya gidiyor. Üçüncüsünde iki yatak var.'],
      [N, 'Anahtar senin elinde. Efe yatakların birine telefon şarjını çoktan takmış; Barış kapıda valiziyle bekliyor.'],
      ['efe', 'Ben yayını yatakta yaparım. Kimse beni duymaz. Söz.'],
      ['baris', 'Ben arabada da yatarım. Gerçi arabam yok. Sizin minibüste.']],
      ipucu: 'Bu gece kiminle aynı odada uyursan, gecenin ortasında kiminle uyanacağın da belli olur.',
      choices: [
        { t: '“Efe benimle. Barış, sen de gel, yer yatağı yaparız.”', to: 'b5b', set: 'oda_efe', guven: { efe: +1 } },
        { t: '“Efe, sen halanın odasına. Barış, oda bizim.”', to: 'b5b', set: 'oda_baris', guven: { baris: +1, efe: -1 } },
        { t: 'Anahtarı Barış’a ver. Sen Bozkurt’ta yat, babaannenin mesajlarını beklersin.', to: 'b5b', set: 'oda_araba', guven: { nebahat: +1 } }] },

    b5b: { set: 'oda', mood: 'gece', on: ['baris'], lines: [
      [N, 'Efe yatağın birinde, Barış yerde. Işığı kapattıktan sonra Efe’nin telefonu tavana mavi bir ışık vuruyor.', 'oda_efe'],
      [N, 'Efe telefonun ışığında kulaklığını takmış. Bir ara “Bayramın kutlu olsun” yazıp siliyor, kime yazdığını göremiyorsun.', 'oda_efe'],
      [N, 'Efe söylene söylene halasının odasına gidiyor. Barış yatağın kenarına oturup ayakkabılarının bağcığını yavaşça çözüyor.', 'oda_baris'],
      [N, 'Bozkurt’un arka koltuğuna halıyı seriyorsun. Motelin tabelası yanıp sönüyor, halı naftalin kokuyor.', 'oda_araba'],
      [N, 'Telefonun titriyor. Barış yazmış: “Uyuyor musun? Ben uyuyamadım. Dedem hep böyle yapardı, gece kaybolurdu, sabah balıkla dönerdi.”', 'oda_araba'],
      ['baris', 'Bir şey soracağım. Sence deli işi mi bu? Seksen bir yaşında birinin kaçıp evlenmesi?', '!oda_araba'],
      [N, 'Karanlıkta Barış’ın yüzünü göremiyorsun ama sesinden gülümsemeye çalıştığı belli.', '!oda_araba']],
      ipucu: 'Barış dedesini anlamaya çalışıyor. Ne dersen, yarın ona nasıl bakacağını değiştirir.',
      choices: [
        { t: '“Deli işi değil. Bence dünyanın en akıllıca işi.”', to: 'b5c', set: 'deli_degil', guven: { baris: +1, kacis: +1 } },
        { t: '“Biraz deli işi. Ama güzel bir delilik.”', to: 'b5c', set: 'deli_biraz' },
        { t: '“Bilmiyorum. Babam bu gece bir hap içti; kutunun üstünde babaannemin yazısı vardı.”', to: 'b5c', set: 'deli_bilmem', guven: { baba: +1 } }] },

    b5c: { set: 'oda', mood: 'gece', on: ['baris'], lines: [
      ['baris', 'Dedem de öyle der. “En akıllıca iş, en geç yapılandır.”', 'deli_degil'],
      ['baris', 'Güzel delilik. Bunu dedeme söyleyeceğim. Çok sever.', 'deli_biraz'],
      ['baris', 'Babaannen kaçarken bile babanın ilacını düşünmüş. Bunun adı delilik değil bence.', 'deli_bilmem'],
      [N, 'Bir süre ikiniz de konuşmuyorsunuz. Dışarıda bir köpek havlıyor, motelin tabelası cızırdıyor.'],
      ['baris', 'Ben çocukken dedemin cebinde hep bir düğme olurdu. Lila, küçük. Sorardım, “Şans” derdi.'],
      [N, 'Elini cebine atıyorsun. Tesiste bulduğun lila düğme hâlâ orada.', 'g1_iz'],
      [N, 'Düğmeyi Barış’a gösteriyorsun. Barış düğmeyi parmaklarının arasında çeviriyor, bir şey demeden geri veriyor.', 'g1_iz'],
      ['baris', 'Sence on dört Mart’ta ne oldu? Biletin tarihi.', 'bilet_baris'],
      [N, 'Barış dönüp duvara bakıyor. “Babam bu evlenme işini durdurmaya çalışacak” diyor. “Cunda’daki ev yüzünden. Dedemin tek malı o.”'],
      [N, 'Tam o sırada telefonun ekranı yanıyor. Saat biri on dört geçiyor.']],
      next: 'b6' },

    b6: { set: 'oda', mood: 'gece', on: ['nebahat'], tel: { ad: 'Babaannem', tur: 'dm' }, soru: 'Babaannene ne yazacaksın?', lines: [
      ['nebahat', 'Uyudun mu?'],
      ['nebahat', 'Ben uyuyamadım. Hüsnü horluyor. Elli dokuz yıl bekledim, adam horluyor. Kader.'],
      ['nebahat', 'Babana bak ama. Tansiyon ilacını içti mi? Kırmızı kutu.'],
      [N, 'Ekranda “yazıyor” beliriyor, kayboluyor, yine beliriyor. Sonunda gelen mesaj kısa.'],
      ['nebahat', 'Kızmadın değil mi? Söz vermiştin.', 'k1_soz_asla'],
      ['nebahat', 'Kızgın mısınız? Doğru söyle.', '!k1_soz_asla'],
      [N, 'Kulağında hâlâ Turan Amca’nın feribotta hoparlörden gelen sesi var: “Ufak bir imza işi.”']],
      ipucu: 'Babaannen gece yarısı bir pencere açtı. Bu pencereden ne geçireceğin yarın kimin kimi bulacağını belirler.',
      choices: [
        { t: '“Neredesin babaanne? Sadece bilmek istiyorum. Kimseye söylemem.”', to: 'b6b', set: 'msj_nerde' },
        { t: '“Babam çok korktu. Bir kere arasan, sesini duysa yeter.”', to: 'b6b', set: 'msj_endise', guven: { baba: +1 } },
        { t: '“Turan Amca tapuyu konuşmak istiyor. Bilmen lazım.”', to: 'b6b', set: 'msj_turan', guven: { nebahat: +1 } }] },

    b6b: { set: 'oda', mood: 'gece', on: ['nebahat'], tel: { ad: 'Babaannem', tur: 'dm' }, lines: [
      ['nebahat', 'Söylemezsin, biliyorum. Ama ben de söylemem. Konum atmam. Sen beni bulursun zaten.', 'msj_nerde'],
      ['nebahat', 'Necati korkmasın. Ben onu doğurdum, o korkmayı benden öğrendi. Sabah arayacağım. Söz.', 'msj_endise'],
      ['nebahat', 'Biliyorum. Turan’ın imza işi hiç bitmez. Kimseye bir şey imzalamam. Merak etme.', 'msj_turan'],
      [N, 'Sonra bir ses kaydı geliyor. Açıyorsun: on saniye boyunca bir adamın derin, düzenli horlaması.'],
      ['nebahat', 'Dinle. Bu sesle elli dokuz yıl uyumadım. Bundan sonra uyuyacağım.']],
      next: 'b7' },

    b7: { set: 'oda', mood: 'gece', on: ['baris'], son: true, lines: [
      [N, 'Ses kaydını bir daha dinliyorsun. Horlamanın arkasında bir televizyon var; bir yarışma sunucusu “Doğru cevap B şıkkı!” diye bağırıyor.'],
      [N, 'Duvarın öbür tarafından, motelin resepsiyonundan aynı ses geliyor. Aynı yarışma, aynı sunucu, aynı anda.'],
      [N, 'Haritayı açıyorsun. Babaannenin gri noktası bir saniyeliğine maviye dönüyor; seninkinin neredeyse üstünde.'],
      [N, 'Aranızda yüz kırk metre var. Sonra nokta yeniden griye dönüyor.'],
      ['baris', 'Ne oldu? Yüzün bembeyaz.', '!oda_araba'],
      [N, 'Barış’a yazıyorsun. Cevap bir saniyede geliyor: “Uyumuyordum zaten. Geliyorum.”', 'oda_araba'],
      [N, 'Barış’ın telefonuna bir mesaj düşüyor; jandarmadan. “Aracınız Balıkesir girişinde bir kameraya takıldı. Yarın sabah ekip gönderilecek.”', 'k2_sikayet_et'],
      [N, 'Yarın sabah jandarma da gelecek. Babaannen bu gece bir yere kaçmazsa sabah karakolda uyanacak.', 'k2_sikayet_et'],
      [N, 'Kimse onları aramıyor; jandarma da, internet de. Bu gece onları bir tek sen bulabilirsin.', 'k2_sikayet_etme'],
      [N, 'Koridordan babanın öksürüğü geliyor. Uyumamış; belki o da aynı yarışmayı dinliyor.'],
      [N, 'Babaannen bu motelde. Babana söylersen beş dakikada bütün motel ayağa kalkar. Söylemezsen sabah çoktan gitmiş olurlar.']],
      gelecek: 'Gece yarısı motelin bahçesinde bir tavla masası, bir semaver, iki yaşlı âşık ve elli dokuz yıllık bir mektup seni bekliyor.' }
  }
};
