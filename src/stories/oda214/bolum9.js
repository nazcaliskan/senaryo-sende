import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 9: "Üçü On Yedi Geçe"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/ODA214_KANON.md
// Perşembe. Profesör bir yavru verdi. Moda Kahve'de Su'nun son günü. Çimlerde Ilgaz ve Sarp'la plan. Gece Nurten Abla'nın nöbeti
// (bulmacanın son kelimesi: mahrem). 02:50 D Blok mutfağı: Fısıltı Kutusu'nun arkasındaki Barış. Hesabın kaderi. Şafak.
// Son: anonim_1903 Barış'a yazar: "Ben kendim söyleyeceğim. Bugün saat onda. Dekanlığın önünde."
// Mekânlar: oda, kafe (Moda Kahve), bahce, apartman (danışma, D Blok mutfağı için apartman plakası).
// Okunan önceki bayraklar: k8_su_yuzles / _bekle / _ekin, k8_sarp_gir / _birak, k7_kalp_sarp / _ilgaz / _kimse, k6_su_sir_tut / _gruba,
//   k5_kutu_ac, g2_dm_yaz / _sus / _oyna, delil_sari_kilif, delil_herkez, delil_saat_317.
// Büyük kararlar: k9_suc_baris / k9_suc_ilgaz / k9_suc_soru (i4), k9_hesap_sil / _itiraf / _devral / _yayinla (i6).
// Genişletme (2026-12, yalnızca bayrak, güven yok): g9sarp Sarp'ın son günü, k8_sarp_* okunur (g9_sarp_soru / _alarm / _uyu / _plan -> g9ara, i3b, i8)
//   · g9komsu 216'daki kız (g9_komsu_* -> i6, i8) · g9ekin şafaktan önce Ekin arar (g9_ekin_anlat / _yarin / _kirdim -> i7, i8) · tepki: i6.

export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  gorevler: [
    { id: 'o9_gece', ad: 'Üçü on yedi geçe', alt: 'Son gönderiden önce hesabın arkasındakini bul. Ama kimseyi yanlış suçlama.',
      adimlar: [{ id: 'kahve', ad: 'Su’nun son kahvesini yap' }, { id: 'plan', ad: 'Ilgaz ve Sarp’la plan kur' }, { id: 'mutfak', ad: 'Mutfakta kanıtı göster' }],
      gerek: 2,
      odul: { guven: { baris: +1 }, not: 'Barış sana daha çok güveniyor · ipucu: hesabı kapatmak da bir karardır, açık tutmak da.' } }],
  onceki: [
    ['Hastanede Su’yla yüzleştin. Her şeyi itiraf etti.', 'k8_su_yuzles'],
    ['Su’ya “kendin söyle” dedin. Birkaç gün istedi.', 'k8_su_bekle'],
    ['Su’nun fotoğrafını Ekin’e gösterdin.', 'k8_su_ekin'],
    ['Sarp’a finale girmesini söyledin.', 'k8_sarp_gir'],
    ['Sarp’a finali bırakmasını söyledin.', 'k8_sarp_birak'],
    ['Fısıltı Kutusu: “Perşembe gecesi 03:17’de son gönderim. Herkezin sırrı.”']],
  nodes: {
    g9soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece üçe on var. Bir yurt mutfağında ocağın üstünde bir tencere kaynıyor. Masada açık bir laptop, ekranda yarım bir taslak.'],
      [N, 'Kapıda iki gölge duruyor; biri içeri girmek istiyor, biri kolundan tutuyor.'],
      [N, 'Ama o mutfağa varmadan önce koca bir perşembe var.']],
      next: 'i0' },

    i0: { set: 'oda', mood: 'safak', on: [], bolum: 'Bölüm 9 · Üçü On Yedi Geçe', soru: 'Profesör’ün yavrusuna ne yapacaksın?', lines: [
      [N, 'Perşembe sabahı beşi yirmi geçe uyanıyorsun. Pervazdaki Profesör’ün dibinde, toprağın kenarında küçük, yeşil bir şey belirmiş.'],
      [N, 'Parmak ucu kadar bir yavru; dikenleri daha yumuşak, şapkası yok.'],
      [N, 'Ekin’in yatağı toplu; geceleri yine hastanede kalıyor. Telefonda bir mesajı var: “Babam yarın çıkıyor. Dekanlıktan sonra. Profesör nasıl?”'],
      [N, 'Pervazdaki iki kaktüse bakıyorsun; biri yamuk şapkalı, biri şapkasız.']],
      ipucu: 'Bir kaktüs yavru verdi. Bunu ilk kime söyleyeceğin küçük bir şey değil.',
      choices: [
        { t: 'Fotoğraf çek, Ekin’e at: “Profesör baba oldu.”', to: 'i0b', set: 'i0_foto', guven: { ekin: +1 } },
        { t: 'İkisini birden sula. Bir bardak, fazla değil.', to: 'i0b', set: 'i0_sula' },
        { t: 'Yavrunun saksısına bir etiket yaz: “Asistan.”', to: 'i0b', set: 'i0_asistan', guven: { ekin: +1 } }] },

    i0b: { set: 'kafe', mood: 'safak', on: ['su'], lines: [
      [N, 'Ekin bir dakika içinde cevap veriyor: “AĞLIYORUM.” Sonra: “Adını koyma. Birlikte koyalım.”', 'i0_foto'],
      [N, 'Toprak suyu hemen içiyor. Profesör’ün yanında yavru biraz daha dik duruyor gibi; belki sana öyle geliyor.', 'i0_sula'],
      [N, 'Etiketi saksıya dayıyorsun. Asistan. Ekin buna gülecek; ya da gülmeyecek, “olmuş” diyecek.', 'i0_asistan'],
      [N, 'Altıda Moda Kahve’ye iniyorsun. Su tezgâhın arkasında, önlüğü yine üstünde; ama bu sefer tezgâhta bir zarf duruyor: “İstifa.”'],
      ['su', 'Son günüm. Teyzemin yanında başka bir iş buldum. Esenyurt’ta. Bir otobüs. Metrobüs yok.'],
      ['su', 'Bugün kahveyi sen yap. Ben öğreteyim. Hep birine öğretmek istemiştim.']],
      next: 'g9sira' },

    g9sira: { set: 'kafe', mood: 'safak', on: ['su'], lines: [
      [N, 'Su önlüğünü çıkarıp sana uzatıyor. Makinenin başına geçiyorsun; Su arkanda, kollarını kavuşturmuş.']],
      ipucu: 'Önce eski telveyi at. En sonunda, fincan ısınmış olmalı.',
      oyun: { tur: 'sira', soru: 'Su’nun usulüyle bir kahve yap.', hata: 3, kartlar: [
        'Eski telveyi at', 'Kahveyi taze öğüt', 'Haznede bastır', 'İlk damlaları dök, içme', 'Sütü soğuk potta köpürt', 'Isınmış fincana koy'] },
      choices: [
        { t: 'Su’nun usulüyle kahve yaptın.', to: 'i0c', sonuc: 'dogru', set: 'g9_kahve_iyi', guven: { su: +1 }, adim: 'o9_gece.kahve' },
        { t: 'Kahve biraz acı oldu.', to: 'i0c', set: 'g9_kahve_aci' }] },

    i0c: { set: 'kafe', mood: 'safak', on: ['su'], soru: 'Su’ya ne diyeceksin?', lines: [
      [N, 'Su fincanı alıp kokluyor, bir yudum içiyor. “Gerçekten” diyor, “çok kritik bir kahve.” Bu sefer alay etmiyor.', 'g9_kahve_iyi'],
      [N, 'Su bir yudum alıp yüzünü buruşturuyor, sonra içmeye devam ediyor. “Acı” diyor. “İlk kahvem de acıydı.”', 'g9_kahve_aci'],
      ['su', 'Hastanede söyledim. Hepsini. Sen biliyorsun. Yarın dekanlıkta herkes bilecek mi?', 'k8_su_yuzles'],
      ['su', 'Fırının kapısındaki fotoğrafı ben çektim. Buradan, bu camdan. Pansiyonu da ben yazdım. İhbarı... onu yarın söyleyeceğim. Sana değil, Ekin’e.', 'k8_su_bekle'],
      ['su', 'Ekin’e gösterdin. Biliyorum. Bana bakmadı bile. Haklı.', 'k8_su_ekin'],
      [N, 'Su önlüğünü katlayıp istifa zarfının yanına koyuyor. Telefon kılıfındaki eksik taşın yerine küçük, beyaz bir çıkartma yapıştırmış.']],
      ipucu: 'Su yarın dekanlığa gelecek mi? Senin söylediğin son şey aklında olacak.',
      choices: [
        { t: '“Yarın onda dekanlığın önüne gel. Ekin’e kendin söyle.”', to: 'i1', set: 'i0c_gel', guven: { su: +1 } },
        { t: '“Ne yapacağına sen karar ver. Ben karışmam.”', to: 'i1', set: 'i0c_sen' },
        { t: '“Gelme Su. Ekin’in günü bu.”', to: 'i1', set: 'i0c_gelme', guven: { su: -1 } }] },

    i1: { set: 'bahce', on: ['ilgaz', 'sarp'], soru: 'Plan ne olacak?', lines: [
      [N, 'Su başını sallıyor. “Gelirim” diyor. “Korkarak gelirim.”', 'i0c_gel'],
      [N, 'Su “Peki” diyor. Kapıdaki çan arkandan çalıyor.', 'i0c_sen'],
      [N, 'Su bir şey demiyor. Kahve makinesini kapatıyor; makine uzun bir buhar sesiyle susuyor.', 'i0c_gelme'],
      [N, 'Öğlen çimlerde Ilgaz ve Sarp yan yana oturmuş, aralarında Ilgaz’ın laptopu ve üstünde 03:17 yazan kafe peçetesi.'],
      ['ilgaz', 'Laptopun geçmişine baktım. Her gece üçü on beşte açılıyor. Dün gece de açıldı. Ben odada uyurken.'],
      ['sarp', 'Ben radyodan çıkışta D Blok’un mutfağının ışığını gördüm. Her gece üçte yanıyor. Barış pilav yapıyor, herkes biliyor. Ama tencere hep üçü yirmide iniyor.'],
      [N, 'İkisi sana bakıyor. Bir kez daha, aynı anda.']],
      ipucu: 'Üç yol var: tuzak, kanıt, nöbet. Hangisi kimseyi kırmaz?',
      choices: [
        { t: '“Kanıtları toplayalım. Gece üçte mutfağa gidip yüzüne koyalım.”', to: 'i1b', set: 'i1_kanit', adim: 'o9_gece.plan' },
        { t: '“Sahte bir sır yollayalım. Kim atarsa o.”', to: 'i1b', set: 'i1_tuzak', adim: 'o9_gece.plan' },
        { t: '“Sadece bekleyelim. Mutfağın kapısında. Kendisi söylesin.”', to: 'i1b', set: 'i1_nobet', guven: { baris: +1 }, adim: 'o9_gece.plan' }] },

    i1b: { set: 'bahce', on: ['ilgaz', 'sarp'], lines: [
      ['ilgaz', 'Kanıt. Tamam. Bende “herkez” var. Saat var. Gerisi sende.', 'i1_kanit'],
      ['sarp', 'Sahte sır. Radyoda bunu yapmayız ama radyo değil bu. Ben yollarım. “Radyocu Sarp finali bıraktı.” Görelim.', 'i1_tuzak'],
      ['ilgaz', 'Bekleyelim. Ben sekiz yıldır bekliyorum, bir gece daha bekleyebilirim.', 'i1_nobet'],
      [N, 'Sarp’ın çantasında İstatistik kitabı, kenarında çan eğrisi ayraç. Final yarın öğleden sonra.', 'k8_sarp_gir'],
      [N, 'Sarp’ın çantası bugün hafif. Kitap yok. “Şirket pazartesi” diyor, kimse sormadan.', 'k8_sarp_birak'],
      [N, 'Ilgaz laptopunu kapatıyor. “Saat ikide danışmada buluşalım” diyor. “Nurten Abla nöbette.”'],
      [N, 'Tam o sırada çimlerin öbür ucundan sarı bir bere yaklaşıyor. Elinde üç kâse.']],
      next: 'i1c' },

    i1c: { set: 'bahce', on: ['baris', 'ilgaz', 'sarp'], soru: 'Barış masaya oturuyor. Ne yapacaksın?', lines: [
      ['baris', 'Sütlaç. Kantinden. Pilav değil, bugün değişiklik. Neden bu kadar ciddisiniz? Biri mi öldü?'],
      [N, 'Kimse cevap vermiyor. Barış kâseleri dağıtıyor, birini Sarp’a, birini Ilgaz’a, birini sana. Kendine almamış.'],
      ['baris', 'Bu gece Fısıltı’nın son gönderisi varmış. Herkez... herkes bekliyor. Siz de bekliyor musunuz?'],
      [N, 'Ilgaz kaşığını sütlaca batırıp bırakıyor. Sarp kulaklığını takıyor ama müzik açmıyor.'],
      [N, 'Barış’ın gözlerinin altı mor. Dizi sallanıyor, Ilgaz’ın sınav öncesi yaptığı gibi.']],
      ipucu: 'Barış normalmiş gibi yapıyor. Sen de yapabilirsin; ya da yapmayabilirsin.',
      choices: [
        { t: '“Bekliyoruz. Sen de uyuma bu gece.”', to: 'g9sarp', set: 'i1c_uyuma' },
        { t: 'Sütlacı ye, Barış’a gülümse: “Değişiklik iyi.”', to: 'g9sarp', set: 'i1c_gulumse', guven: { baris: +1 } },
        { t: '“Sen kendine neden almadın?”', to: 'g9sarp', set: 'i1c_neden', guven: { baris: +1 } }] },

    // Ek sahne (8. bölümdeki final kararının karşılığı): Sarp'ın son günü. Karşılığı i3b'de, D Blok yolunda.
    g9sarp: { set: 'bahce', on: ['sarp', 'ilgaz'], soru: 'Sarp’a ne yapacaksın?', lines: [
      [N, 'Barış bir an sana bakıyor. “Uyumam zaten” diyor. “Gece benim saatim.” Kalkıp gidiyor.', 'i1c_uyuma'],
      [N, 'Barış gülümsüyor, gerçekten. “Değişiklik iyi” diye tekrarlıyor. Sonra kalkarken ellerini cebine sokuyor, titrediklerini görmeyesiniz diye.', 'i1c_gulumse'],
      [N, 'Barış omuz silkiyor. “Hak etmedim” diyor. Şaka gibi. Sonra kalkıp gidiyor.', 'i1c_neden'],
      [N, 'Barış gidince Sarp çantasından lastikle bağlı bir deste kart çıkarıyor; her birinin arkasında bir formül.', 'k8_sarp_gir'],
      ['sarp', 'Final yarın öğlen. Sor bana. Rastgele. Yanlış yaparsam gülme.', 'k8_sarp_gir'],
      [N, 'Sarp’ın çantasında kitap yok. Bir şirket kartı var; adının altında “Stajyer” yazıyor. Kartı parmaklarının arasında çevirip duruyor.', 'k8_sarp_birak'],
      ['sarp', 'Pazartesi başlıyorum. Ama finalin alarmı telefonumda hâlâ kurulu. Silemedim.', 'k8_sarp_birak']],
      ipucu: 'Sarp bu gece seninle uyanık kalacak. Aklının yarısı yarın öğlende.',
      choices: [
        { t: 'Bir kart çek: “Standart sapma ne demek?”', to: 'g9ara', if: 'k8_sarp_gir', set: 'g9_sarp_soru' },
        { t: '“Alarmı silme. Belki yarın gidersin.”', to: 'g9ara', if: 'k8_sarp_birak', set: 'g9_sarp_alarm' },
        { t: 'Elindekini al: “Bu gece uyu. Biz bakarız.”', to: 'g9ara', set: 'g9_sarp_uyu' },
        { t: 'Ilgaz’a dön: “Gece planı ne?”', to: 'g9ara', set: 'g9_sarp_plan' }] },

    g9ara: { set: 'bahce', on: ['gulay'], lines: [
      [N, 'Ilgaz planı iki kere anlatıyor: saat ikide danışma, üçe on kala mutfak. Sarp ikincisinde kartlarını çantasına geri koyuyor.', 'g9_sarp_plan'],
      [N, 'Öğleden sonra rüzgâr çıkıyor. Bahçenin öbür ucunda Gülay Hoca’nın kucağındaki kâğıtlar havalanıp dağılıyor; Gülay Hoca termosunu düşürmemeye çalışıyor.']],
      ipucu: 'Rüzgâr kâğıtları taşıyor. Hepsi önemli değil, ama biri yarın için önemli.',
      oyun: { tur: 'ara', soru: 'Gülay Hoca’nın kâğıtlarını topla.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sol_tarh', ad: 'Çiçek tarhı', t: 'Çiçek tarhının içinde bir vize kâğıdı. Kenarında Gülay Hoca’nın kırmızı kalemle çizdiği küçük bir kaktüs.' },
          { yer: 'sag_saksi', ad: 'Kırmızı çiçekler', t: 'Kırmızı çiçeklerin arasına yarınki komisyonun gündemi takılmış. Üçüncü madde: “Aydemir, Ekin. Bahar dönemi dönüş başvurusu.”' },
          { yer: 'yol', ad: 'Toprak yol', t: 'Toprak yolun ortasında küçük bir not: “Cuma: sabır.” Gülay Hoca’nın yazısı.' },
          { yer: 'kapi', ad: 'Taş duvar', bos: true, t: 'Taş duvarın dibinde yalnızca kuru yapraklar var.' },
          { yer: 'sacak', ad: 'Ağaç', bos: true, t: 'Ağacın dalında bir güvercin. Kâğıt değil, simit bekliyor.' }],
        sonucMetni: { tamam: 'Vize kâğıdı, gündem, “sabır.” Gülay Hoca hepsini termosunun altına koyuyor.', eksik: 'Rüzgâr dinince Gülay Hoca kalan kâğıtları kendisi topluyor.' } },
      choices: [
        { t: 'Gülay Hoca’nın kâğıtlarını topladın.', to: 'i1d', sonuc: 'tamam', set: 'g9_gulay', guven: { ekin: +1 } },
        { t: 'Birkaçını topladın.', to: 'i1d', set: 'g9_gulay_yarim' }] },

    i1d: { set: 'bahce', on: ['gulay'], soru: 'Gülay Hoca’ya ne diyeceksin?', lines: [
      [N, 'Gülay Hoca “Cuma: sabır” notunu senden alıp bir süre bakıyor. “Bu bana” diyor. “Komisyon başkanı uzun konuşur.”', 'g9_gulay'],
      ['gulay', 'Yarın onda. Komisyon sekiz kişi. Üçü Ekin’in yanında, ikisi karşı, üçü kararsız. Kararsızlar tanığa bakar.'],
      ['gulay', 'Bir de bir söylenti var: vakfa ihbarı yapan kişi yarın gelecekmiş. Bunu kim yaydı, bilmiyorum.'],
      [N, 'Gülay Hoca termosundan çay koyup sana uzatıyor. Rüzgâr dinmiş; çimlerde kâğıt kalmamış.']],
      ipucu: 'Yarın kararsız üç kişi var. Ne söyleyeceğini şimdiden düşünmeye başla.',
      choices: [
        { t: '“Hazırım hocam.”', to: 'i1e', set: 'i1d_hazir' },
        { t: '“Kararsızlara ne söylemeliyim?”', to: 'i1e', set: 'i1d_ne' },
        { t: '“İhbarcı gelirse ne olur?”', to: 'i1e', set: 'i1d_ihbar' }] },

    i1e: { set: 'oda', mood: 'gece', on: ['haydar'], soru: 'Haydar Bey’e ne diyeceksin?', lines: [
      [N, 'Gülay Hoca gülümsüyor. “Kimse hazır değildir” diyor. “İyi yalan.”', 'i1d_hazir'],
      [N, 'Gülay Hoca “Gördüğünü” diyor. “Yorumunu değil. Kararsızlar yorumdan korkar.”', 'i1d_ne'],
      [N, 'Gülay Hoca termosunu kapatıyor. “Gelirse gelir” diyor. “Bir dilekçe başka birinin pişmanlığıyla reddedilmez.”', 'i1d_ihbar'],
      [N, 'Akşam dokuzda telefonun çalıyor. Haydar Bey, hastane yatağından. Sesi güçlenmiş; arkada bir hemşire bir şey diyor, o “Tamam kızım” diye cevap veriyor.'],
      ['haydar', 'Doktor yarın sabah çıkarıyor. Ben dekanlığa geleceğim. Kravat da takacağım. Ekin “gelme baba” diyor, ben geleceğim.'],
      ['haydar', 'Orada ne derler bilmem. Okumuş adamlar. Ben ne diyeceğim?'],
      [N, 'Sesinde bir tarlanın sahibinin, bir fabrikanın eski işçisinin, bir fırının eski çırağının bütün tedirginliği var.']],
      ipucu: 'Bir baba yarın bir odaya girecek. Ona ne öğütlediğin, o odada söyleyeceği ilk cümle olabilir.',
      choices: [
        { t: '“Hiçbir şey demeyin. Ekin’in yanında oturun, yeter.”', to: 'i2', set: 'i1e_otur', guven: { ekin: +1 } },
        { t: '“Gençken fırında çalıştığınızı söyleyin. Ekin’in nereden geldiğini görsünler.”', to: 'i2', set: 'i1e_firin', guven: { ekin: +1 } },
        { t: '“Kızgın olmadığınızı söyleyin. Bu kadar.”', to: 'i2', set: 'i1e_kizmadim' }] },

    i2: { set: 'oda', mood: 'gece', on: ['ekin'], soru: 'Ekin’e ne diyeceksin?', lines: [
      [N, 'Haydar Bey “Oturmak” diyor. “Onu bilirim. Kırk yıldır bir yerde oturuyorum.” Gülüyor.', 'i1e_otur'],
      [N, 'Haydar Bey bir süre susuyor. “Söylerim” diyor. “Taş fırın, Cemal Usta. Söylerim.”', 'i1e_firin'],
      [N, 'Haydar Bey “Kızmadım” diye tekrarlıyor. “Bunu her yerde söylerim. Dekanlık da bir yer.”', 'i1e_kizmadim'],
      [N, 'Gece biri on geçe telefonun çalıyor. Ekin, hastanenin koridorundan; sesi fısıltı.'],
      ['ekin', 'Babam uyudu. Ben uyuyamıyorum. Yarın sabah dokuzda kampüsteyim. Sonra dekanlık.'],
      ['ekin', 'Bir şey duydum. Bu gece bir şey olacakmış. Nurten Abla Saniye Hanım’a söylemiş, Saniye Hanım bana. Bu zincir hiç kopmuyor.'],
      [N, 'Ekin bir süre susuyor. Koridorda bir tekerlekli sandalye geçiyor.'],
      ['ekin', 'Ne yaparsan yap, kimseyi kırma. Fısıltı’yı yazan da birinin oda arkadaşı. Söz mü?']],
      ipucu: 'Ekin bu gece ne olacağını bilmiyor. Ama senden bir söz istiyor.',
      choices: [
        { t: '“Söz. Kimseyi kırmayacağım.”', to: 'g9komsu', set: 'i2_soz', guven: { ekin: +1 } },
        { t: '“Söz veremem. Seni kırdılar.”', to: 'g9komsu', set: 'i2_soz_yok' },
        { t: '“Sen uyu. Yarın konuşuruz.”', to: 'g9komsu', set: 'i2_uyu' }] },

    // Ek sahne (yan karakter): 216'daki kız son gönderiden korkuyor. Karşılığı i6'da, hesap kararından hemen önce.
    g9komsu: { set: 'oda', mood: 'gece', soru: 'Karşı odadaki kıza ne diyeceksin?', lines: [
      [N, 'Gece yarısını yirmi geçe kapın tıklıyor. Karşı odadan, 216’dan bir kız; birinci sınıf, adını hiç sormamıştın. Elinde telefonu, gözleri şiş.'],
      [N, '“Bu gece son gönderi varmış” diyor. “Herkesin sırrı. Benim de bir şeyim var, annem bilmiyor. Sizin odayı yazmışlardı ya, sen bilirsin diye düşündüm.”'],
      [N, 'Telefonunda Fısıltı’nın sayfası açık. En üstte tek bir cümle: “Perşembe, 03:17. Herkez.”']],
      ipucu: 'Bu gece o hesabın önünde duracak kişi sensin. Kızın bunu bilmesi gerekmiyor.',
      choices: [
        { t: '“Kimsenin sırrı yazılmayacak. Deneyeceğim.”', to: 'i3', set: 'g9_komsu_soz' },
        { t: '“Hesabı şikâyet et. Herkes etsin.”', to: 'i3', set: 'g9_komsu_sikayet' },
        { t: '“Bilmiyorum. Git uyu.”', to: 'i3', set: 'g9_komsu_bilmem' }] },

    i3: { set: 'apartman', mood: 'gece', on: ['nurten', 'ilgaz', 'sarp'], soru: 'Nurten Abla’ya ne diyeceksin?', lines: [
      [N, 'Gece ikide danışmadasınız. Nurten Abla nöbette, önünde bulmaca. Ilgaz’ı ve Sarp’ı görünce kalemini bırakıyor.'],
      ['nurten', 'Üçünüz birden. Gece ikide. Hayırdır?'],
      [N, 'Sarp bir şey söyleyecek gibi oluyor; Nurten Abla elini kaldırıyor.'],
      ['nurten', 'Sorma dedim mi? Demedim. Ben de sormayacağım. Ama altı harf, gizli olan, saklanan. Hâlâ boş.'],
      [N, 'Bulmacanın köşesinde altı boş kare. İlk harf M. Aylardır orada.']],
      ipucu: 'Nurten Abla aylardır bir kelimeyi sığdıramıyor. Belki bu gece sığar.',
      choices: [
        { t: '“Mahrem, Abla. Bu gece sığar.”', to: 'i3b', set: 'i3_mahrem', guven: { nurten: +1 } },
        { t: '“Abla, D Blok’un mutfağının anahtarı sende mi?”', to: 'i3b', set: 'i3_anahtar' },
        { t: 'Bir şey deme. Çayını iç, saate bak.', to: 'i3b', set: 'i3_saat' }] },

    i3b: { set: 'sokak', mood: 'gece', on: ['ilgaz', 'sarp'], soru: 'Yolda ne diyeceksin?', lines: [
      [N, 'Nurten Abla harfleri tek tek yazıyor. M, A, H, R, E, M. “Sığdı” diyor. Kalemi bırakıp size kapıyı gösteriyor.', 'i3_mahrem'],
      [N, 'Nurten Abla çekmeceden bir anahtar çıkarıyor. “Ben vermedim” diyor. “Sen çaldın.”', 'i3_anahtar'],
      [N, 'Nurten Abla saatine bakıyor. “Üçe yirmi kala döneceksiniz” diyor. “Dönmezseniz gelirim.”', 'i3_saat'],
      [N, 'C Blok’tan D Blok’a giden yol karanlık ve buz gibi. Üçünüz yan yana yürüyorsunuz; ayak sesleriniz aynı ritme oturmuyor.'],
      ['sarp', 'Standart sapma. Ortalamadan ne kadar uzaksın. Bak, unutmadım.', 'g9_sarp_soru'],
      [N, 'Sarp telefonuna bakıyor. Alarm hâlâ orada: “Final 12.00.” Silmiyor.', 'g9_sarp_alarm'],
      ['sarp', 'Uyumadım. Ama denedim, bu da sayılır.', 'g9_sarp_uyu'],
      ['sarp', 'Ya yanılıyorsak? Ya Barış sadece pilav yapıyorsa?'],
      ['ilgaz', 'O zaman pilav yeriz. Ama yanılmıyoruz.'],
      [N, 'D Blok’un mutfak penceresinde ışık var. Bir buğu, bir tencere gölgesi, bir de ekran ışığı.']],
      ipucu: 'Üç kişi bir kapıya yürüyor. Kapıda ilk kim konuşacak?',
      choices: [
        { t: '“Ben konuşacağım. Siz arkada durun.”', to: 'i4', set: 'i3b_ben' },
        { t: '“Ilgaz, o senin oda arkadaşın. Sen başla.”', to: 'i4', set: 'i3b_ilgaz', guven: { ilgaz: +1 } },
        { t: 'Sarp’ın koluna gir, Ilgaz’ın elini tut: “Birlikte.”', to: 'i4', set: 'i3b_birlikte', guven: { ilgaz: +1, sarp: +1 } }] },

    i4: { set: 'apartman', mood: 'gece', on: ['baris', 'ilgaz', 'sarp'], soru: 'Mutfakta kimi suçlayacaksın?', lines: [
      [N, 'Kapıyı sen itiyorsun.', 'i3b_ben'],
      [N, 'Ilgaz derin bir nefes alıp kapıyı itiyor; sonra kenara çekilip sana yol veriyor. Sekiz yıllık alışkanlık.', 'i3b_ilgaz'],
      [N, 'Üçünüz birlikte giriyorsunuz; kapı dar, omuz omuza sıkışıyorsunuz.', 'i3b_birlikte'],
      [N, 'Saat ikiyi elli geçiyor. D Blok’un mutfağının kapısı aralık. İçeriden pilav kokusu ve klavye sesi geliyor.'],
      [N, 'Barış masada, sarı bere başında. Önünde Ilgaz’ın laptopu. Ekranda yarım bir metin: “Son gönderi. Herkezin sırrı.” Altında isimler, uzun bir liste.'],
      [N, 'Sizi görünce elleri klavyenin üstünde donuyor. Sarı kılıflı telefonu masada, köşesi kırık.'],
      ['baris', 'Kanka. Gece üç. Pilav. Ne yapıyorsunuz burada?'],
      [N, 'Ilgaz bir adım geride, laptopuna bakıyor; kendi laptopuna. Sarp kapının eşiğinde. Herkes sana bakıyor.']],
      ipucu: 'Laptop Ilgaz’ın. Klavyede Barış’ın elleri. Kapıda Sarp. Kimi suçlarsan onunla yaşayacaksın.',
      choices: [
        { t: '“Fısıltı Kutusu sensin, Barış.”', to: 'g9kanit', set: 'k9_suc_baris', guven: { ilgaz: +1 },
          buyuk: 'Mutfakta Barış’ı suçladın.' },
        { t: 'Ilgaz’a dön: “Laptop senin, Ilgaz. Hep biliyordun.”', to: 'i5y', set: 'k9_suc_ilgaz', guven: { ilgaz: -2 },
          buyuk: 'Mutfakta Ilgaz’ı suçladın.' },
        { t: 'Kimseyi suçlama. Barış’ın karşısına otur: “Anlat.”', to: 'i5', set: 'k9_suc_soru', guven: { baris: +1 },
          buyuk: 'Mutfakta kimseyi suçlamadın. Barış’ın anlatmasını bekledin.' }] },

    g9kanit: { set: 'apartman', mood: 'gece', on: ['baris'], lines: [
      ['baris', 'Ben mi? Ben pilav yapıyorum. Laptop Ilgaz’ın. Neye dayanarak?']],
      ipucu: 'Bu hesap hep aynı hatayı yapıyor, hep aynı saatte yazıyor. Barış da.',
      oyun: { tur: 'kanit', kim: 'baris', soru: 'Barış’a ne gösteriyorsun?', esyalar: [
        { id: 'herkez', delil: 'herkez', sonuc: 'dogru', tepki: 'Barış kâğıttaki “herkez”lere bakıyor. Sonra ekrandaki kendi taslağına: “Herkezin sırrı.” Gülmeye çalışıyor, beceremiyor.' },
        { id: 'kilif', delil: 'sari_kilif', sonuc: 'dogru', tepki: 'Barış fotoğraftaki aynaya, sonra masadaki telefonuna bakıyor. Köşesi kırık. Elini telefonun üstüne koyuyor, saklar gibi.' },
        { id: 'saat', delil: 'saat_317', sonuc: 'dogru', tepki: 'Barış duvardaki saate bakıyor. Üçe yirmi var. “Daha var” diyor, kendi kendine.' },
        { id: 'pilav', ad: 'Ocaktaki tencere', t: 'Nohutlu, tereyağlı.', sonuc: 'komik', tepki: 'Barış tencereye bakıyor. “Bu delil değil” diyor. “Bu pilav.”' }],
        sonucMetni: { dogru: 'Barış ellerini klavyeden çekiyor. Uzun bir süre kimse bir şey söylemiyor.', komik: 'Pilav kaynıyor. Kimse gülmüyor.' } },
      choices: [
        { t: 'Barış’ı kanıtla yakaladın.', to: 'i5', sonuc: 'dogru', set: 'g9_kanit', adim: 'o9_gece.mutfak' },
        { t: 'Barış’ın gözlerinin içine baktın.', to: 'i5', set: 'g9_bakis' }] },

    i5y: { set: 'apartman', mood: 'gece', on: ['baris', 'ilgaz'], lines: [
      [N, 'Ilgaz’ın yüzü bembeyaz oluyor. Bir şey söyleyemiyor. Laptopuna değil, sana bakıyor; sekiz yıldır ilk kez yabancı biri gibi.'],
      ['ilgaz', 'Ben mi? Sen... ben mi?'],
      [N, 'Barış ayağa kalkıyor. Sandalyesi devriliyor.'],
      ['baris', 'Dur. Dur dur dur. Ilgaz değil. Benim. Ben. Ilgaz’ın haberi bile yoktu. Kimse onu suçlamasın.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Özür dilerim Ilgaz.', y: 0, guven: { ilgaz: +1 }, cevap: 'Ona söyle, bana değil.' }, { t: '(sus)', y: 0 }] }],
      next: 'i5' },

    i5: { set: 'apartman', mood: 'gece', on: ['baris', 'ilgaz', 'sarp'], soru: 'Barış’a ne diyeceksin?', lines: [
      ['baris', 'Tamam. Ben. Oryantasyon günü Ilgaz’ın laptopunda açtım. Şaka diye. İlk gönderide herkez yazdım, kimse fark etmedi. Bir saatte iki yüz kişi.'],
      ['baris', 'Okulda kimse beni ciddiye almazdı. Fısıltı’yı herkes ciddiye aldı. Herkes bana yazdı. İlk kez biri bana güvendi. Gizli de olsa.'],
      [N, 'Barış laptopun ekranını sana çeviriyor. Gelen mesajlar kutusu. Yüzlerce mesaj.'],
      ['baris', 'Ekin’in ihbarı, fırın, pansiyon. Üçü de aynı hesaptan geldi. Anonim_1903. Üçünde de “gerçekten çok kritik.” Kim olduğunu buldum. Son gönderiye yazmadım. Onu yazmayacağım.'],
      [N, 'Sarp kapının eşiğinden bir adım içeri giriyor.'],
      ['sarp', 'Benimkini nereden duydun?'],
      ['baris', 'Kafede, arka masadaydım. Pirinç almaya çıkmıştım. Duydum. Yazdım. Sonra iki gün odaya gidemedim, Ilgaz’ın yüzüne bakamadım.']],
      ipucu: 'Barış her şeyi söyledi. Şimdi ondan ne isteyeceksin?',
      choices: [
        { t: '“Sarp’tan özür dile. Şimdi.”', to: 'i5b', set: 'i5_ozur', guven: { sarp: +1 } },
        { t: '“Neden şimdi bitiriyorsun?”', to: 'i5b', set: 'i5_neden' },
        { t: 'Bir şey deme. Ocaktaki tencereyi kapat.', to: 'i5b', set: 'i5_tencere', guven: { baris: +1 } }] },

    i5b: { set: 'apartman', mood: 'gece', on: ['baris', 'ilgaz', 'sarp'], lines: [
      ['baris', 'Sarp. Özür dilerim. Senin sesinle uyuyordum. Sonra senin sırrını herkesin önüne attım. Bunun bir açıklaması yok.', 'i5_ozur'],
      [N, 'Sarp uzun bir süre Barış’a bakıyor. “Dördüncü kez” diyor sonunda. “Bunu ben de söylerdim. Daha iyi söylerdim.”', 'i5_ozur'],
      ['baris', 'Çünkü pansiyon gönderisinden sonra bir adam merdivenden düştü. Ben attım onu. Son satırı ben ekledim. Herkez bilsin. Ben. O adam hastanede.', 'i5_neden'],
      [N, 'Tencerenin altını kapatıyorsun. Pilav yanmak üzereymiş. Barış sana bakıyor; ilk kez biri onun pilavını kurtarıyor.', 'i5_tencere'],
      ['ilgaz', 'Ben seni o gece gördüm. Oryantasyon gecesi. Laptopumda siyah bir sayfa. Bir şey demedim. Sustum. Ben de suçluyum.'],
      [N, 'Ilgaz’ın sesi titremiyor. Barış başını kaldırıp ona bakıyor.', '!k9_suc_ilgaz'],
      [N, 'Ilgaz sana bakmıyor; bunu az önce onu suçlayan sana değil, Barış’a söylüyor.', 'k9_suc_ilgaz'],
      [N, 'Saat üçü on beş geçiyor. Ekranda taslak bekliyor. Barış bir peçetenin arkasına bir şey yazıp masaya bırakıyor: hesabın şifresi.']],
      next: 'i6' },

    i6: { set: 'apartman', mood: 'gece', on: ['baris', 'ilgaz', 'sarp'], soru: 'Saat 03:15. Hesaba ne olacak?', lines: [
      ['baris', 'İki dakika var. Şifre orada. Sen karar ver. Ben bir kere kendi kararımı verdim, bak ne oldu.'],
      [N, 'Peçete masanın ortasında. Altında kafedeki o 03:17 peçetesi, üç isim.'],
      [N, 'Ekranda taslak: herkesin sırrı. Gülay Hoca’nın boşanması, Sarp’ın İstatistik’i, Ekin’in kaydı, Su’nun Esenyurt’u, bir hocanın kaçamağı, bir kızın bulimiyası. Uzun bir liste.'],
      [N, 'Altı bin kişi üçü on yedide bir şey bekliyor.'],
      [N, 'Aklında 216’nın kapısı var. “Deneyeceğim” demiştin.', 'g9_komsu_soz'],
      [N, 'Telefonuna bir bildirim düşüyor: 216’daki kız hesabı şikâyet etmiş, ekran görüntüsünü sana atmış.', 'g9_komsu_sikayet'],
      [N, '216’daki kızın şiş gözleri aklına geliyor. Ona “Git uyu” demiştin.', 'g9_komsu_bilmem'],
      [N, 'Ilgaz’ın eli masanın kenarında. Sarp kapıda. Barış ellerini dizlerinin arasına sıkıştırmış.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Neden ben?', y: 0, cevap: 'Çünkü mutfağın kapısını sen ittin.' }, { t: '(peçeteye bak)', y: 0 }] }],
      ipucu: 'Bu hesap ya kapanacak ya değişecek ya da en büyük gönderisini atacak. Yarın sabah bütün kampüs senin kararını okuyacak.',
      choices: [
        { t: '“Sil. Taslağı da hesabı da. Şimdi.”', to: 'i6b', set: 'k9_hesap_sil', guven: { ilgaz: +1 },
          buyuk: 'Fısıltı Kutusu’nu sildirdin.' },
        { t: '“Son gönderi senin itirafın olsun, Barış. Kendi adınla.”', to: 'i6b', set: 'k9_hesap_itiraf', guven: { baris: +1 },
          buyuk: 'Barış’a son gönderide kendi adıyla itiraf ettirdin.' },
        { t: 'Peçeteyi al: “Hesap bende kalsın. Bundan sonra başka şeyler yazacak.”', to: 'i6b', set: 'k9_hesap_devral', guven: { baris: +1 },
          buyuk: 'Fısıltı Kutusu’nun şifresini aldın. Hesap artık senin.' },
        { t: 'Laptopu kendine çevir. Taslağı gönder. Herkes her şeyi bilsin.', to: 'i6b', set: 'k9_hesap_yayinla', guven: { baris: -2, ilgaz: -2, sarp: -2, su: -2 },
          buyuk: 'Fısıltı Kutusu’nun son gönderisini sen attın. Herkesin sırrını.' }] },

    i6b: { set: 'apartman', mood: 'gece', on: ['baris', 'ilgaz', 'sarp'], lines: [
      [N, 'Barış taslağı siliyor, sonra hesabı. “Emin misiniz?” sorusuna iki kere evet diyor. Ekranda bir an bembeyaz bir sayfa kalıyor. Saat 03:17. Hiçbir şey düşmüyor.', 'k9_hesap_sil'],
      [N, 'Barış taslağı siliyor. Yerine yazıyor, kendi parmaklarıyla, iki parmakla: “Ben Barış. İktisat 1. Bu hesabı ben açtım. Özür dilerim. Herkesten.” Bu sefer S’yle. 03:17’de düşüyor.', 'k9_hesap_itiraf'],
      [N, 'Peçeteyi alıp cebine koyuyorsun. Barış taslağı siliyor. 03:17’de hesap ilk kez bir şey yazmıyor; ama kapanmıyor da. Biyografide yalnızca bir nokta kalıyor.', 'k9_hesap_devral'],
      [N, 'Laptopu kendine çeviriyorsun. Barış “Yapma” diyor. Ilgaz elini uzatıyor, geç kalıyor. 03:17’de gönderi düşüyor. Bütün isimler. Bütün sırlar. Kampüsün dört yüz penceresinde aynı anda ışık yanıyor.', 'k9_hesap_yayinla'],
      [N, 'Sarp kapıdan çıkıp gidiyor. Ilgaz arkasından. Barış ellerini yüzüne kapatıyor. Mutfakta pilav kokusu ve sen kalıyorsun.', 'k9_hesap_yayinla'],
      [N, 'Kimse bir süre konuşmuyor. Sonra Barış tencereyi alıp üç tabağa pilav koyuyor; bir tabak da kapıya, Sarp için.', '!k9_hesap_yayinla']],
      next: 'i6c' },

    i6c: { set: 'apartman', mood: 'gece', on: ['nurten'], soru: 'Nurten Abla’ya ne diyeceksin?', lines: [
      [N, 'Saat dörtte C Blok’a dönüyorsun. Nurten Abla danışmada; telefonu elinde, ekranı açık.'],
      ['nurten', 'Gördüm. Hepsini. Saniye’nin adı da var içinde. Gazeteci gelir mi şimdi kapısına?', 'k9_hesap_yayinla'],
      [N, 'Nurten Abla sana bakmıyor. Bulmacayı katlayıp çekmeceye koyuyor; on iki yıldır ilk kez.', 'k9_hesap_yayinla'],
      ['nurten', 'Üçü on yediyi bekledim. Bir şey düşmedi. Ya da iyi bir şey düştü. Yüzünden belli.', '!k9_hesap_yayinla'],
      [N, 'Nurten Abla iki bardağa çay koyuyor. Biri senin, biri boş sandalyenin önüne; bu gece uyumayan herkese.', '!k9_hesap_yayinla']],
      ipucu: 'Nurten Abla bu gece ne olduğunu biliyor. Senden bir şey duymak istiyor.',
      choices: [
        { t: '“Bitti Abla. Gerçekten bitti.”', to: 'g9ekin', set: 'i6c_bitti', guven: { nurten: +1 } },
        { t: '“Özür dilerim, Abla.”', to: 'g9ekin', set: 'i6c_ozur' },
        { t: 'Çayı al, bir şey deme.', to: 'g9ekin', set: 'i6c_sus' }] },

    // Ek sahne: şafaktan önce Ekin arıyor. Karşılığı i8'de, sabah mesajında.
    g9ekin: { set: 'oda', mood: 'safak', on: ['ekin'], soru: 'Ekin’e ne anlatacaksın?', lines: [
      [N, 'Saat beşe on var. Ekin arıyor, hastanenin koridorundan; arkada bir temizlik arabasının tekerleği gıcırdıyor.'],
      ['ekin', 'Üçü on yediyi bekledim. Bir şey düşmedi.', '!k9_hesap_yayinla'],
      ['ekin', 'Gördüm. Hepsini. Babam uyuyor. İyi ki uyuyor.', 'k9_hesap_yayinla'],
      ['ekin', 'Ne oldu orada? Kimseyi kırdın mı?']],
      ipucu: 'Ekin söz istemişti. Ona anlatacağın, sabah dekanlıkta yüzüne nasıl bakacağını değiştirir.',
      choices: [
        { t: 'Her şeyi anlat: mutfak, Barış, peçete.', to: 'i7', set: 'g9_ekin_anlat' },
        { t: '“Yarın anlatırım. Babanın yanında kal.”', to: 'i7', set: 'g9_ekin_yarin' },
        { t: '“Kırdım galiba, Ekin.”', to: 'i7', set: 'g9_ekin_kirdim' }] },

    i7: { set: 'bahce', mood: 'safak', on: ['ilgaz?!k9_hesap_yayinla', 'sarp?!k9_hesap_yayinla'], soru: 'Şafağı kiminle karşılayacaksın?', lines: [
      [N, 'Şafak sökerken çimlere çıkıyorsunuz. Barış odasına dönüyor; kapıda Ilgaz’a “Laptopunu yarın temizleyip veririm” diyor. Ilgaz “Pirinçleri de” diyor.', '!k9_hesap_yayinla'],
      [N, 'Şafak sökerken çimlerde yalnızsın. Telefonun durmadan titriyor. Bildirimleri kapatıyorsun, ekran yine yanıyor.', 'k9_hesap_yayinla'],
      [N, 'Ilgaz bir ağacın altında oturmuş, simidini bölüyor. Sarp bankta, kulaklığın biri kulağında; final için not tekrar ediyor.', '!k9_hesap_yayinla'],
      [N, 'Uzakta, ağacın altında Ilgaz. Bankta Sarp. İkisi de sana bakmıyor.', 'k9_hesap_yayinla'],
      [N, 'Telefonu kapattığında Ekin’in son sözü kulağında: “Tamam. Şimdi biraz uyuyabilirim.”', 'g9_ekin_anlat'],
      [N, 'Ekin “Peki” deyip kapatıyor. Sesinde sorulmamış bir soru kalıyor.', 'g9_ekin_yarin'],
      [N, 'Ekin uzun süre susuyor. Hattın öbür ucunda temizlik arabasının tekerleği gıcırdayıp uzaklaşıyor.', 'g9_ekin_kirdim'],
      [N, 'Gökyüzü griden pembeye dönüyor. Dekanlığa beş saat var.']],
      ipucu: 'Şafakta kimin yanına oturacağın, sabah kimle kalkacağını söyler.',
      choices: [
        { t: 'Ilgaz’ın yanına otur. Simidin susamlı tarafını al.', to: 'i8', set: 'i7_ilgaz', guven: { ilgaz: +1 } },
        { t: 'Sarp’ın yanına otur. Kulaklığın öbür tarafını iste.', to: 'i8', set: 'i7_sarp', guven: { sarp: +1 } },
        { t: 'Yalnız otur. Profesör’ün yavrusunu düşün.', to: 'i8', set: 'i7_yalniz', guven: { ekin: +1 } }] },

    i8: { set: 'bahce', mood: 'safak', son: true, lines: [
      [N, 'Ilgaz simidi ikiye bölüyor, susamlı tarafı sana. “Sekiz yıl” diyor. “Bir gün daha bekleyebilirim.” Ama elini senin elinin yanından çekmiyor.', 'i7_ilgaz'],
      [N, 'Sarp kulaklığın öbür tarafını uzatıyor. Gece Yarısı Treni değil; bir İstatistik dersi kaydı. İkiniz de gülüyorsunuz.', 'i7_sarp'],
      [N, 'Yalnız oturuyorsun. Profesör’ün yavrusunu, Ekin’in “adını birlikte koyalım” mesajını düşünüyorsun. Güneş yüzüne vuruyor.', 'i7_yalniz'],
      [N, 'Ekin’den bir mesaj düşüyor: “Barış’ı ben de arayacağım. Önce senden duymak iyiydi.”', 'g9_ekin_anlat'],
      [N, 'Ekin’den tek kelime düşüyor: “Tamam.” Altında küçük bir kaktüs.', 'g9_ekin_yarin'],
      [N, 'Ekin’den bir mesaj düşüyor: “Saat onda konuşuruz. Yine de gel.”', 'g9_ekin_kirdim'],
      [N, 'Sarp’tan bir mesaj: “Alarm çaldı. Silmedim. Kalktım, bakalım.”', 'g9_sarp_alarm'],
      [N, '216’daki kızdan da bir mesaj: “Şikâyet ettim. Sonra uyudum. İlk kez.”', 'g9_komsu_sikayet'],
      [N, 'Yurda dönerken 216’nın kapısı aralık. Kız seni görünce başını sallıyor, bir şey demiyor.', 'g9_komsu_soz'],
      [N, 'Saat yediyi on geçe Barış gruba bir ekran görüntüsü atıyor. Ona gelmiş son bir mesaj, anonim_1903’ten:'],
      [N, '“Ben kendim söyleyeceğim. Bugün saat onda. Dekanlığın önünde.”'],
      [N, 'Bir dakika sonra Su’dan bir mesaj geliyor; sana ve gruptaki herkese ayrı ayrı. Aylardır ilk kez kendi adıyla: “Bir şey söylemem lazım. Herkese.”']],
      gelecek: 'Saat on. Dekanlığın koridoru. Bir dilekçe, bir baba ve bir isim.' }
  }
};
