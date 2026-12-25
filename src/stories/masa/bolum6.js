import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Bölüm 6: "Kuruluş Yemeği"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/MASA_KANON.md
// Adadan üç gün sonra. Ezgi annesinin evindeki eski odasında (telefonunun kamerası temiz: kırmızı ringa düşer). Nermin Teyze
// Masa 7 Kulübü'nün kuruluş yemeğini verir; yemeğin ortasında Martı Hesabı yuvanın fotoğrafını atar. Ertesi gün sahil yolundaki
// kafede Toprak'ın sergisi ("Kadrajın Arkası", otoportre şartı) ve nikâh memuru Hilmi Bey (Nermin'in tokası). Gece gazinonun
// çatısında yüzükler bulunur; Madde 4 okunmaya başlarken rüzgâr peçeteyi alır, martı kapar.
// Mekânlar: apartman (Nermin Teyze'nin evi), kafe (sahil yolu), gazino (bekçi), bahce (çatı, gece).
// Okunan önceki bayraklar: k5_bahis_*, k5_ezgi_*, k4_bora_*, k2_ceren_*, yuva_sir.
// Büyük kararlar: k6_toprak_acik / k6_toprak_arkadas / k6_toprak_sergi (m3), k6_yuzuk_sen / k6_yuzuk_deniz / k6_yuzuk_teyze (m5b).
// Delil: cati_kugu (m5 düğümü).
// Mini oyunlar: m6sira kuruluş yemeğinin sırası (sıra) · m6kanit bekçiye ne gösterirsin (kanıt).
// Genişletme (2026-12): g6sandalye kiralık sandalyelerden biri eksik (g6_sandalye_ayak / _komsu / _tabure -> m2, m2e)
//   · g6saadet sabah Saadet Hanım Deniz'in gece nereye gideceğini soruyor (g6_saadet_soyle / _yalan / _pasta -> m6).

export const cast = {};

export const bolum6 = {
  start: 'm6soguk',
  onceki: [
    ['Martı Hesabı fırtınada vapurdan bir kare attı: “Yüzük töreni: yirmi üç gün.”'],
    ['Teyzenin bahsine girdin. Kazanan, öbürünün defterini alacak.', 'k5_bahis_kabul'],
    ['İki çöpçatanın bahsine girmeyi reddettin. Teyzen yine de girdi.', 'k5_bahis_ret'],
    ['Fırtınada Ezgi’yle son vapura bindin. Deniz adada yalnız kaldı.', 'k5_ezgi_git'],
    ['Ezgi’yi vapura yolladın, adada Deniz’le kaldın.', 'k5_ezgi_kal']],
  gorevler: [
    { id: 'm6_kulup', ad: 'Yuvayı bul', alt: 'Teyzen bir kulüp kuruyor, Toprak bir sergi, martı da bir yuva. Hepsi aynı haftada.',
      adimlar: [{ id: 'ezgi', ad: 'Ezgi’nin kapısını çal' }, { id: 'aksam', ad: 'Kuruluş yemeğini kur' }, { id: 'sergi', ad: 'Toprak’ı dinle' },
        { id: 'bekci', ad: 'Bekçiyi ikna et' }, { id: 'cati', ad: 'Çatıya çık' }], gerek: 3,
      odul: { guven: { deniz: +1 }, not: 'Deniz bunu beğendi · ipucu: çatıya sizden önce biri çıktı ve bir şey düşürdü.' } }],
  nodes: {
    m6soguk: { set: 'bahce', mood: 'gece', soguk: true, lines: [
      [N, 'Gece, bir çatı. Eski bir tuğla bacanın dibinde iki kişi diz çökmüş.'],
      [N, 'Birinin elinde bir peçete; üstünde küçük, dümdüz harflerle: “Madde 4. Eğer biri...”'],
      [N, 'Rüzgâr çıkıyor. Tam arkanızda bir kanat sesi.']],
      next: 'm0' },

    m0: { set: 'apartman', bolum: 'Bölüm 6 · Kuruluş Yemeği', on: ['ezgi'], soru: 'Ezgi soruyor: “Affetmeli miyim?”', lines: [
      [N, 'Adadan döneli üç gün oldu. Ezgi annesinin evindeki eski odasına kapanmış; kapıda hâlâ on iki yaşında yapıştırdığı çıkartma duruyor: “Girmeden önce düşün.”'],
      [N, 'Üç gündür sen de buradasın. Vapurdan beri Ezgi’nin yanından ayrılmadın; Deniz ertesi gün tek başına döndü, sana bir kayık yolladı, o kadar.', 'k5_ezgi_git'],
      [N, 'Sen adada bir gün daha kaldın; Deniz’le ertesi gün birlikte döndünüz. Ezgi o günden beri mesajlarına tek kelimeyle cevap veriyor.', 'k5_ezgi_kal'],
      [N, 'Teyzen üç gündür kızıyla konuşmuyor, kapının altından not atıyor; son not “Çorba soğuyor.” Kapıyı tıklatınca içeriden Ezgi’nin sesi geliyor: “Düşündün mü?” “Düşündüm.” “Gir o zaman.”'],
      ['ezgi', 'Otur. Önce sana kızacağım, sonra Bora’ya. Sen biliyordun; sıra sende, çünkü sen daha yakındasın.', 'k4_bora_sakla'],
      ['ezgi', 'Otur. Bora her sabah yedide mesaj atıyor. Üç gündür aynı mesaj: “Günaydın. Bugün de seni seviyorum. İş arıyorum.”', 'k4_bora_soyle'],
      ['ezgi', 'Affetmeli miyim? Üç hafta bana yalan söyledi. Ama her sabah benim için kravat bağladı.']],
      ipucu: 'Ezgi senden bir cevap istemiyor. Kendi cevabını duymak istiyor.',
      choices: [
        { t: '“Affet. Ama acele etme.”', to: 'm0b', set: 'ezgi_affet', adim: 'm6_kulup.ezgi', guven: { nermin: +1 } },
        { t: '“Bekle. Biraz da o beklesin.”', to: 'm0b', set: 'ezgi_bekle', adim: 'm6_kulup.ezgi' },
        { t: '“Buna sen karar ver, Ezgi. Ben değil, annen hiç değil.”', to: 'm0b', set: 'ezgi_kendin', adim: 'm6_kulup.ezgi', guven: { durust: +1 } }] },

    m0b: { set: 'apartman', on: ['ezgi'], lines: [
      ['ezgi', 'Affedeyim. Ama bir hafta sonra. Ona bir hafta kravatsız sabah borçluyum.', 'ezgi_affet'],
      ['ezgi', 'Bekleyeyim. Ama ne kadar? Annem babam ölünce otuz bir yıl bekledi, bir gün bile kimseye bakmadı.', 'ezgi_bekle'],
      ['ezgi', 'Ben karar vereyim. Doğru. Annemin kızıyım ama annem değilim.', 'ezgi_kendin'],
      [N, 'Ezgi telefonunu yatağa atıyor. Ekranı çatlak; ama arka kameranın camı pırıl pırıl, üstünde tek bir çizik bile yok.'],
      [N, 'Martı Hesabı’nın karelerindeki çapraz çizgiyi bu telefon bırakamaz. Ezgi’nin telefonu temiz.'],
      ['ezgi', 'Ne bakıyorsun? Telefonuma mı? Martı Hesabı ben miyim sanıyorsun? Ben fotoğraf çekmeyi bilsem çocukluğumun yarısında kadrajın ortasında olmazdım.'],
      [N, 'Dışarıdan bir tencere kapağı sesi geliyor, sonra teyzenin sesi: “Yemek yedide! Kim yardım edecek?”']],
      next: 'g6sandalye' },

    // Ek sahne (komik): kiralık sandalyelerden biri eksik. Karşılığı m2'de, sofrada.
    g6sandalye: { set: 'apartman', soru: 'Bir sandalye eksik. Ne yapacaksın?', lines: [
      [N, 'Saat altıda kapı çalıyor. Sandalye kiralamadan bir kurye, katlanır sandalyeleri merdivenden ikişer ikişer taşıyor.'],
      [N, 'Kurye son sandalyeyi bırakıp sayıyor: on üç. Teyzenin kâğıdında on dört yazıyor. Kurye omuz silkiyor: “Depoda bu kadar vardı.”'],
      [N, 'Mutfaktan teyzenin sesi geliyor: “Bir sandalye eksikse bir misafir fazladır! Hangisi, sen bul!”']],
      ipucu: 'Teyzenin sofrasında herkesin bir yeri var. Eksik olanı nasıl tamamladığın, bu akşam masada görünecek.',
      choices: [
        { t: '“Ben ayakta dururum, servis yaparım.”', to: 'm1', set: 'g6_sandalye_ayak' },
        { t: 'Karşı komşunun kapısını çal, bir sandalye iste.', to: 'm1', set: 'g6_sandalye_komsu' },
        { t: 'Ezgi’nin odasındaki çocukluk taburesini getir.', to: 'm1', set: 'g6_sandalye_tabure' }] },

    m1: { set: 'apartman', on: ['nermin'], tepki: [{ satir: 1, secenekler: [{ t: 'Ben gelmezdim.', y: -1, cevap: 'Sen gelirdin. Sen her yere gelirsin, sonra şikâyet edersin.' }, { t: '(önlüğü bağla)', y: 0 }] }], lines: [
      [N, 'Mutfakta teyzen dört ocağın dördünü de yakmış. Tezgâhta bir sıra kâse, bir sıra mum, bir şişe limon kolonyası.'],
      ['nermin', 'Martı Hesabı’na da davetiye attım. Aile grubundan değil, özelden. Okundu. Cevap yok. Ayıp, değil mi? Ben olsam gelirdim.'],
      [N, 'Salona on dört sandalye dizilmiş. Masanın ortasında teyzenin el yazısıyla kartlar: mimar, dişçi, dayı oğlu, Ceren, Toprak, Deniz.'],
      ['nermin', 'Bahsi kazanmak için önce bir kulüp lazım. Masa 7 Kulübü. Bütün bekârlar bir masada. Şükran’ın aklı ermez buna.', 'k5_bahis_kabul'],
      ['nermin', 'Bahse girmedin, biliyorum. Ama ben girdim. Bir kulüp kuruyorum: Masa 7 Kulübü. Sen de üyesin, itiraz istemem.', 'k5_bahis_ret'],
      [N, 'Teyzen sana mutfak önlüğünü uzatıyor. “Sırayı karıştırırsan çorba soğur” diyor. “Bir kere söyleyeceğim, dinle.”']],
      next: 'm6sira' },

    // Mini oyun (sıra): kuruluş yemeğinin sırası.
    m6sira: { set: 'apartman', lines: [
      [N, 'Teyzen parmaklarıyla sayıyor; Ezgi kapı aralığından laf sokuyor: “Anne, kolonyayı en başa koy, yoksa misafirler soğuktan değil kokudan kaçar.”']],
      ipucu: 'Teyzenin sofrası kırk yıldır aynı kuralla kurulur: önce ışık, sonra koku, sonra sıcak, en son tatlı.',
      oyun: { tur: 'sira', soru: 'Kuruluş Yemeği’nin sırasını yaz.', hata: 3,
        kartlar: ['Mumları yak', 'Kapıya kolonyayı koy', 'İlk zilde çorbayı ocağa koy', 'Kâse oyununu başlat', 'Tatlıyı getir'] },
      choices: [
        { t: 'Yemeği teyzenin sırasıyla kurdun.', to: 'm1d', sonuc: 'dogru', set: 'aksam_dogru', adim: 'm6_kulup.aksam', guven: { nermin: +1 } },
        { t: 'Sıra biraz karıştı.', to: 'm1d', set: 'aksam_karisik' }] },

    m1d: { set: 'apartman', on: ['deniz'], soru: 'Deniz’in getirdiklerinden hangisini masaya koyacaksın?', lines: [
      [N, 'Mumlar yanıyor, kolonya kapıda, çorba tam ilk zilde ocakta. Teyzen sana bakıp bir kere başını sallıyor; bu, onun dilinde bir madalya.', 'aksam_dogru'],
      [N, 'Kolonya mumların yanına düşüyor, çorba ikinci zilde kaynıyor. Teyzen hiçbir şey demiyor; yalnızca kâseleri kendisi diziyor.', 'aksam_karisik'],
      [N, 'Zil ilk çaldığında kapıyı sen açıyorsun. Deniz, misafirlerin hepsinden yarım saat önce; elinde bir poşet, paçasının altında yeşil çoraplar.'],
      ['deniz', 'Davetiyede “Kıyafet: yeşil çorap” yazıyordu. Teyzen şaka yapıyor sandım. Sonra teyzenin şaka yapmadığını hatırladım.'],
      ['deniz', 'İskelede seni bir süre bekledim. Sonra vapurun gittiğini anladım. Sorun değil. Ezgi’ye iyi geldiysen, iyi.', 'k5_ezgi_git'],
      ['deniz', 'Adada kaldığın gece aklımdan çıkmıyor. Islak peçete yüzük. Kimseye anlatmadım; annem dahil.', 'k5_ezgi_kal'],
      [N, 'Poşetten üç şey çıkarıyor: peçeteden katlanmış bir kayık, rulo hâlinde bir harita, bir de annesinin gönderdiği bir kutu kuru pasta.'],
      ['deniz', 'Ne götüreceğimi bilemedim. Hepsini getirdim. Sen seç.']],
      ipucu: 'Teyzenin sofrası her şeyi taşır. Ama Deniz’in seçtiğin şeyi masada görmesi başka.',
      choices: [
        { t: 'Kayığı masanın ortasına, kalbin yerine koy.', to: 'm1e', set: 'getir_kayik', guven: { deniz: +1 } },
        { t: 'Haritayı aç: “Masa 7’ye bir harita lazım.”', to: 'm1e', set: 'getir_harita', guven: { deniz: +1 } },
        { t: 'Pastayı tabağa diz. Annesinin pastası, annesinin selamı.', to: 'm1e', set: 'getir_pasta', guven: { nermin: +1 } }] },

    m1e: { set: 'apartman', on: ['deniz', 'nermin'], lines: [
      [N, 'Kayığı masanın ortasına koyuyorsun. Teyzen geçerken bakıyor, bir şey demiyor; ama kendi aranjmanını bir karış kenara çekiyor.', 'getir_kayik'],
      [N, 'Haritayı açıp masaya seriyorsun: İstanbul, bütün sahil yolu, gazinonun çatısına küçük bir çarpı. Deniz çarpıyı fark edip kızarıyor.', 'getir_harita'],
      [N, 'Kuru pastaları tabağa diziyorsun. Teyzen birini alıp tadıyor. “Saadet Hanım iyi pasta yapıyor” diyor, biraz kıskanarak.', 'getir_pasta'],
      [N, 'Kutunun dibinde bir de peçete kuğu var. Kâğıdı belli belirsiz naftalin ve kuru lavanta kokuyor; eski bir dolabın, bir çekmecenin kokusu.'],
      ['deniz', 'Annem gelmedi. Başım ağrıyor dedi. Hiç başı ağrımaz annemin. Ama bu akşam ağrıdı.'],
      ['nermin', 'Başı ağrıyan pasta yapmaz. Neyse, ben karışmam.']],
      next: 'm2' },

    m2: { set: 'apartman', on: ['nermin', 'deniz', 'bora', 'ceren'], soru: 'Açılış kadehini kime kaldıracaksın?', lines: [
      [N, 'Kapıyı Bora açıyor: beyaz gömlek, siyah önlük, kolunda bir peçete. Teyzen onu bu gece garson tutmuş. “İşsiz damat evde oturmaz” demiş.'],
      [N, 'Masa 7 dolup taşıyor. Mimar, dişçi, dayı oğlu, Ceren. Deniz en son geliyor; paçasının altından yeşil çorabı görünüyor. Davetiyede “Kıyafet: yeşil çorap” yazıyormuş.'],
      [N, 'Ceren masada senin karşına oturuyor. Bileziği bileğinde yok. “Mimar sordu, neden takıyorsun diye” diyor. “Bir cevap bulamadım, çıkardım.”'],
      [N, 'Sen ayaktasın, elinde tepsi, masanın çevresinde dönüyorsun. Mimar sana iki kere yerini vermeye kalkıyor, dişçi bir kere.', 'g6_sandalye_ayak'],
      [N, 'Karşı komşunun sandalyesi masanın başında; komşu da peşinden gelip oturmuş. Teyzen onu hemen Masa 7 Kulübü’ne yazıyor.', 'g6_sandalye_komsu'],
      [N, 'Sen Ezgi’nin çocukluk taburesindesin; masanın kenarı çenene geliyor. Ceren gülmemek için peçetesini ısırıyor.', 'g6_sandalye_tabure'],
      ['nermin', 'Yeğenim. Kulübün ilk konuşmasını sen yapacaksın. Bir kadeh. Kime kaldırırsan kulüp onun adına kurulur.']],
      ipucu: 'Bir kadeh bir masanın kime ait olduğunu söyler. Bu masada herkesin gözü bardağında.',
      choices: [
        { t: '“Ezgi ile Bora’ya. Yüzüksüz evlenen ilk çifte.”', to: 'm2b', set: 'kadeh_ezgi', guven: { nermin: +1 } },
        { t: '“Masa 7’ye. Yanlış masaya oturtulmuş herkese.”', to: 'm2b', set: 'kadeh_masa7', guven: { deniz: +1 } },
        { t: '“Teyzeme. Kırk yılın en inatçı çöpçatanına.”', to: 'm2b', set: 'kadeh_teyze', guven: { nermin: +1 } }] },

    m2b: { set: 'apartman', on: ['nermin', 'deniz', 'bora'], lines: [
      [N, 'Kadehini kaldırıyorsun. Mutfak kapısında Ezgi duruyor; Bora’ya bakıyor ve ilk kez gülümsüyor. Bora elindeki tepsiyi neredeyse düşürüyor.', 'kadeh_ezgi'],
      [N, 'Masa 7 hep birlikte kadeh kaldırıyor. Mimar “Yanlış masaya” diye tekrarlıyor, dişçi gülüyor; bebek bile kaşığını masaya vuruyor.', 'kadeh_masa7'],
      [N, 'Teyzen kadehini kaldırmıyor; elini göğsüne bastırıyor. “Ben karışmam” diyor, sesi titreyerek. Kimse gülmüyor.', 'kadeh_teyze'],
      [N, 'Mimar tatlıdan önce Bora’yı köşeye çekip bir kartvizit uzatıyor. Bora karta bakıyor, sonra mimara; başını sallıyor, sonra bir daha.'],
      [N, 'Çorbanın ortasında herkesin telefonu aynı anda titriyor. Martı Hesabı aile grubuna bir fotoğraf atmış.'],
      [N, 'Gece, bir çatı, eski tuğla bir baca. Bacanın ağzında dallardan bir yuva ve yuvanın içinde lacivert, kadife bir şey. Altında: “Yuva burada. Bu gece martı denizde.”'],
      ['deniz', 'Bu baca... Gazinonun çatısı. Toprak haklıymış. Yarın gece çıkıyoruz. Bekçiyi bulmam lazım.']],
      next: 'm2c' },

    m2c: { set: 'apartman', on: ['ceren'], soru: 'Ceren’e ne diyeceksin?', tepki: [{ satir: 1, secenekler: [{ t: 'Küratör mü?', y: 0, ifade: 'saskin', cevap: 'Küratör. Kenarlara bakan kişi demek.' }, { t: '(dinle)', y: 1 }] }], lines: [
      [N, 'Tatlıdan sonra balkona çıkıyorsun. Ceren orada, elinde bir fincan kahve, gözü karşı apartmanın çatılarında.'],
      ['ceren', 'Toprak’ın sergisinin küratörü benim. Biliyor musun? Üç yüz düğünün fotoğraflarını tek tek baktım. Hiçbirinde ben yokum, hepsinde Deniz var; ya masanın altında ya bir ağacın arkasında.'],
      ['ceren', 'Bileziği çıkardım. Mimar sordu diye değil aslında. Kınadan beri bileğimde ağırdı.'],
      [N, 'Ceren fincanını balkon demirine koyuyor. Aşağıda Deniz kapıdan çıkıyor; elinde fener, sırtında ip, yarın gecenin provasını yapıyor gibi.'],
      ['ceren', 'Bir şey soracağım ve cevap vermek zorunda değilsin. Deniz’i seviyor musun, yoksa Toprak’ı mı? Yoksa ikisini de mi kurtarmaya çalışıyorsun?']],
      ipucu: 'Ceren bir zamanlar bu soruyu kendine sormuştu. Cevabın onu da rahatlatabilir; ya da yeniden yorabilir.',
      choices: [
        { t: '“Bilmiyorum, Ceren. Gerçekten.”', to: 'm2d', set: 'ceren_bilmem', guven: { durust: +1 } },
        { t: '“Deniz.”', to: 'm2d', set: 'ceren_deniz', guven: { deniz: +1 } },
        { t: '“Kimseyi kurtarmıyorum. Kendi masamı arıyorum.”', to: 'm2d', set: 'ceren_kendim' }] },

    m2d: { set: 'apartman', on: ['ceren'], lines: [
      [N, 'Ceren başını sallıyor. “Bilmemek en kötüsü demiştim” diyor. “Yanılmışım. Bilmemek, bilip söylememekten iyiymiş.”', 'ceren_bilmem'],
      [N, 'Ceren bir an gözlerini kapatıyor, sonra açıyor. “Güzel” diyor. “Gerçekten güzel. Ona hiç kimse böyle tek kelimeyle cevap vermedi.”', 'ceren_deniz'],
      [N, 'Ceren gülümsüyor. “Kendi masan” diyor. “Teyzen bunu duysa defterini yakar.” Fincanını alıp içeri giriyor.', 'ceren_kendim'],
      [N, 'İçeriden teyzenin kâse oyununu başlattığı duyuluyor: herkes bir kâseye bir kâğıt atacak, kâğıtta bir dilek.'],
      [N, 'Sen kâğıdına bir şey yazmıyorsun; boş katlayıp atıyorsun. Kâseyi karıştırırken teyzen boş kâğıdı eliyle hissedip sana bakıyor.']],
      next: 'm2e' },

    m2e: { set: 'apartman', on: ['ezgi', 'bora'], soru: 'Ezgi’nin uzattığı kravatı ne yapacaksın?', lines: [
      [N, 'Karşı komşu sandalyesini katlayıp kapıda teyzene kulübün ikinci toplantısının tarihini soruyor. Teyzen takvimini çıkarıyor.', 'g6_sandalye_komsu'],
      [N, 'Bütün akşam ayaktaydın; ayakların sızlıyor. Bora geçerken elindeki tepsiyi sessizce senden alıyor.', 'g6_sandalye_ayak'],
      [N, 'Ezgi taburesine bakıp gülümsüyor. “Ben bunun üstünde ödev yapardım” diyor. “Annem altına yastık koyardı.”', 'g6_sandalye_tabure'],
      [N, 'Misafirler gidince mutfak kapısında Ezgi’yi buluyorsun. Elinde lacivert, ipek bir kravat; Bora’nın düğün kravatı.'],
      ['ezgi', 'Bunu adadan beri saklıyorum. Bavulumda. Ona geri vermek istiyorum ama elden veremem; elden verirsem barışırız, barışırsam ağlarım.'],
      [N, 'Bora salonda tabakları topluyor; önlüğünü çıkarmamış. Mimarın kartviziti göğüs cebinde.'],
      ['ezgi', 'Sen ver. Ya da verme. Ya da bir şey yap, bilmiyorum.']],
      ipucu: 'Bir kravat bir özür değildir. Ama bir özrün yarısı olabilir.',
      choices: [
        { t: 'Kravatı Ezgi’nin eline geri koy: “Sen ver. Ağlarsan ağla.”', to: 'm2f', set: 'kravat_ezgi', guven: { nermin: +1 } },
        { t: 'Kravatı al, Bora’nın önlüğünün cebine sıkıştır.', to: 'm2f', set: 'kravat_cep' },
        { t: '“Yarın ver. Bugün yeterince oldu.”', to: 'm2f', set: 'kravat_yarin' }] },

    m2f: { set: 'apartman', on: ['ezgi', 'bora'], lines: [
      [N, 'Ezgi kravatı alıp salona yürüyor. Bora’nın boynuna dolayıp düğümü kendisi atıyor. Bora tabakları bırakmıyor; tabaklar titriyor, Ezgi ağlıyor.', 'kravat_ezgi'],
      [N, 'Kravatı Bora’nın önlük cebine sıkıştırıyorsun. Bora fark edip çıkarıyor, kravata bakıyor, sonra mutfak kapısındaki Ezgi’ye. Kimse bir şey demiyor.', 'kravat_cep'],
      [N, 'Ezgi kravatı katlayıp çantasına koyuyor. “Yarın” diyor. “Yarın iyi bir gün.” Bora salondan ona bakıyor; Ezgi bakışı bu sefer görüyor.', 'kravat_yarin'],
      [N, 'Teyzen mutfakta bulaşıkları yıkıyor, sırtı size dönük. Ama musluğu kapatmış; dinliyor.']],
      next: 'g6saadet' },

    // Ek sahne (küçük gizem): sabah Saadet Hanım arıyor, Deniz'in gece nereye gideceğini soruyor. Karşılığı m6'da.
    g6saadet: { set: 'apartman', on: ['saadet'], soru: 'Saadet Hanım’a ne diyeceksin?', lines: [
      [N, 'Ertesi sabah sekizde telefonun çalıyor. Saadet Hanım; arkadan bir çaydanlığın ıslığı geliyor.'],
      ['saadet', 'Pastalarım beğenildi mi? Deniz söylemez, sen söyle. Başım geçti, merak etme.'],
      ['saadet', 'Bir de Deniz bu gece bir yere gidecekmiş, dün akşam mutfakta söylendi. Nereye, biliyor musun? Üşümesin diye soruyorum.']],
      ipucu: 'Bu gece nereye gittiğinizi bilen herkes, oraya da gelebilir.',
      choices: [
        { t: '“Gazinonun çatısına. Yüzükleri arayacağız.”', to: 'm3', set: 'g6_saadet_soyle' },
        { t: '“Bilmiyorum. Bir yürüyüş galiba.”', to: 'm3', set: 'g6_saadet_yalan' },
        { t: '“Pastalar çok beğenildi.” Konuyu kapat.', to: 'm3', set: 'g6_saadet_pasta' }] },

    m3: { set: 'kafe', on: ['toprak'], soru: 'Toprak soruyor: “Bu kahve gerçek mi?”', lines: [
      [N, 'Ertesi sabah sahil yolundaki kafede mermer masalar, hasır sandalyeler ve camın arkasında Boğaz var. Toprak bir köşede; makinesi yanında değil. Elleri boş kalınca ne yapacağını bilmiyor; fincanı iki eliyle tutuyor.'],
      ['toprak', 'Bir sergi açıyorum. Ceren küratör. Adı “Kadrajın Arkası.” Üç yüz düğünün kenar yüzleri: kimsenin bakmadığı insanlar.'],
      ['toprak', 'Sergi satarsa Kemeraltı’ndaki stüdyoyu alabilirim. Galeri bir şart koydu: bir otoportre. Giriş kapısının karşısındaki duvar boş.'],
      [N, 'Toprak kahvesini karıştırıyor; şekeri yok, karıştıracak bir şey yok, yine de karıştırıyor.'],
      ['toprak', 'Babam da kendini hiç çekmedi. Stüdyodaki aynanın önünden geçerken başını çevirirdi. Ben de çevirdim. Hep.'],
      ['toprak', 'Bir kahve sözün vardı. Bu o kahve mi, bilmiyorum. Ama sana bir şey soracağım ve sorduktan sonra bir daha sormayacağım. Bu kahve gerçek mi?']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Ceren mi?', y: 0, ifade: 'saskin', cevap: 'Ceren. Bir tek o kenarlara bakmayı biliyor.' }, { t: '(dinle)', y: 1 }] }],
      ipucu: 'Toprak bunu bir daha sormayacak. Cevabın onun otoportresinde de görünecek.',
      choices: [
        { t: '“Gerçek, Toprak. Ne olduğunu ben de bilmiyorum ama gerçek.”', to: 'm3b', set: 'k6_toprak_acik', adim: 'm6_kulup.sergi', guven: { toprak: +1, durust: +1 },
          buyuk: 'Toprak’a kahvenin gerçek olduğunu söyledin.' },
        { t: '“Arkadaşız, Toprak. Sahtesi bile olsa bir sevgilim var.”', to: 'm3b', set: 'k6_toprak_arkadas', adim: 'm6_kulup.sergi', guven: { toprak: -1, deniz: +1 },
          buyuk: 'Toprak’a arkadaş olduğunuzu söyledin.' },
        { t: '“Önce o otoportreyi çekelim. Sonra konuşuruz.”', to: 'm3b', set: 'k6_toprak_sergi', adim: 'm6_kulup.sergi', guven: { toprak: +1 },
          buyuk: 'Toprak’a otoportresinde yanında olacağına söz verdin.' }] },

    m3b: { set: 'kafe', on: ['toprak', 'hilmi'], soru: 'Hilmi Bey’e ne diyeceksin?', lines: [
      [N, 'Toprak bir süre bir şey demiyor. Sonra kahvesini bir yudumda içiyor ve “Tamam” diyor. Sesi hafiflemiş.', 'k6_toprak_acik'],
      [N, 'Toprak başını sallıyor. “Arkadaş” diyor. “İyi bir kelime. Kadraja kolay sığar.” Gülümsüyor, gözleri gülmüyor.', 'k6_toprak_arkadas'],
      [N, 'Toprak ilk kez kahkaha atıyor. “Pazarlık ediyorsun” diyor. “Nişandan beri pazarlık ediyorsun.” Elini masada bir an seninkine yaklaştırıyor.', 'k6_toprak_sergi'],
      [N, 'Kafenin kapısı açılıyor. Gri ceketli, beyaz bıyıklı, gözlüğünün sapı bantlı bir adam; elinde kahverengi bir evrak çantası. Nikâh memuru.'],
      ['hilmi', 'Affedersiniz. Hilmi. Evlendirme dairesinden. Düğünde... siz Nermin Hanım’ın yeğeniydiniz, değil mi?'],
      [N, 'Çantasından kırmızı kadife bir kese çıkarıyor. İçinde siyah sedefli bir toka; teyzenin topuzundan düşen.'],
      ['hilmi', 'Nikâh masasının altında buldum. Kendi elimle vermek istiyorum. Otuz dokuz yıldır nikâh kıyıyorum; gelecek ay emekliyim. Bir tek bu kalmadı aklımdan.']],
      ipucu: 'Bir toka bir bahanedir. Hilmi Bey bunu biliyor; sen de.',
      choices: [
        { t: 'Teyzenin adresini bir peçeteye yaz, uzat.', to: 'm4', set: 'hilmi_adres', guven: { nermin: -1 } },
        { t: 'Keseyi al: “Ben veririm. Selamınızı da.”', to: 'm4', set: 'hilmi_kese', guven: { nermin: +1 } },
        { t: '“Yüzük törenine gelin. Kendi elinizle orada verin.”', to: 'm4', set: 'hilmi_davet' }] },

    m4: { set: 'gazino', on: ['deniz', 'hilmi'], lines: [
      [N, 'Hilmi Bey peçeteyi iki eliyle alıp katlıyor, ceketinin iç cebine koyuyor. “Rahatsız etmem” diyor. “Yalnızca kapıyı çalarım.”', 'hilmi_adres'],
      [N, 'Hilmi Bey keseyi sana uzatırken bir an bırakmıyor. Sonra bırakıyor. “Selamımı söylemeyin” diyor. “Tokayı verin yeter.”', 'hilmi_kese'],
      [N, 'Hilmi Bey kızarıyor. “Yüzük törenine mi?” diyor. “Davetsiz gidilmez.” Sonra ekliyor: “Siz davet ettiniz ama. Değil mi?”', 'hilmi_davet'],
      [N, 'Gece on bir. Gazinonun arka kapısında Deniz bekliyor; elinde bir fener, sırtında bir ip. Yeşil çoraplarını değiştirmemiş.'],
      [N, 'Kapıyı terlikli, yaşlı bir bekçi açıyor. Feneri Deniz’in yüzüne tutup bir süre öyle bekliyor.'],
      [N, 'Bekçi “Çatı kapalı” diyor. “Sigortalı değil. Bir de martının yeri orası. Kırk yıldır.” Kapıyı kapatmaya davranıyor.']],
      next: 'm6kanit' },

    // Mini oyun (kanıt): bekçiye ne gösterirsin?
    m6kanit: { set: 'gazino', on: ['deniz'], lines: [
      [N, 'Kapı yarı açık. Bekçinin ayağı eşikte. Bir şey göstermen lazım; ikna edecek bir şey.']],
      ipucu: 'Bekçi kırk yıldır martıyı tanıyor. Ona martının değil, yüzüklerin hikâyesini göster.',
      oyun: { tur: 'kanit', kim: 'deniz', soru: 'Bekçiye ne gösteriyorsun?', esyalar: [
        { id: 'kare', ad: 'Yuvanın karesi', t: 'Bacanın ağzında lacivert bir kutu.', sonuc: 'dogru', tepki: 'Bekçi fotoğrafa uzun uzun bakıyor. “Bu kutu kimin?” diyor. “Bir gelinin” diyorsun. Bekçi kapıyı açıyor.' },
        { id: 'dugun', ad: 'Toprak’ın düğün karesi', t: 'Martı, gagasında kutu, bacaya gidiyor.', sonuc: 'dogru', tepki: 'Bekçi gözlüğünü takıp kareye bakıyor. “Bu bizim martı” diyor, gururla. “Hırsız ama bizim.” Kapıyı açıyor.' },
        { id: 'defter', ad: 'Teyzenin bekâr listesi', t: 'Bekâr listesi.', sonuc: 'yanlis', tepki: 'Bekçi listeye bakıyor. “Beni de yazmışlar mı?” diyor, umutla. Yazmamışlar. Kapıyı kapatıyor.' },
        { id: 'pasta', ad: 'Kuru pasta', t: 'Teyzenin kuruluş yemeğinden.', sonuc: 'komik', tepki: 'Bekçi pastayı alıp bir tane yiyor. Sonra bir tane daha. “Kapı yine kapalı” diyor, ağzı dolu.' }],
        sonucMetni: { dogru: 'Bekçi feneri sana uzatıp merdiveni gösteriyor: “Ayağınızı kırmayın. Martının da.”', yanlis: 'Bekçi kapıyı kapatıyor. Deniz arka bahçede eski bir merdiven buluyor.', komik: 'Bekçi pastayı bitiriyor. Deniz arka bahçede eski bir merdiven buluyor.' } },
      choices: [
        { t: 'Bekçiyi ikna ettin.', to: 'm4b', sonuc: 'dogru', set: 'bekci_acti', adim: 'm6_kulup.bekci', guven: { deniz: +1 } },
        { t: 'Arka bahçedeki merdivenden çıktınız.', to: 'm4b', set: 'bekci_kizgin' }] },

    m4b: { set: 'gazino', on: ['deniz'], soru: 'Çatıya kim önden çıkacak?', tepki: [{ satir: 1, secenekler: [{ t: 'Sen de mi korkarsın?', y: 0, cevap: 'Ben mi? Hayır. Biraz. Çok.' }, { t: '(feneri tut)', y: 1 }] }], lines: [
      [N, 'Çatı kapısının önünde dar, demir bir merdiven var. Basamakların yarısı paslı; en üstte bir kapak, kapağın ardında gökyüzü.'],
      ['deniz', 'Babam yüksekten korkardı. Bana bunu hiç söylemedi; annem söyledi, o öldükten sonra. Ben de korkarım galiba. Bilmiyordum.'],
      [N, 'Deniz feneri sana uzatıyor, sonra geri alıyor, sonra yine uzatıyor. Nişan sabahı ceketini de böyle uzatmıştı.'],
      ['deniz', 'Biri önden çıkmalı. Biri de feneri tutmalı. Hangisi olmak istersin?']],
      ipucu: 'Önden çıkan çatıyı ilk görür. Feneri tutan, çıkanın ayağını.',
      choices: [
        { t: '“Ben önden çıkarım. Sen feneri tut.”', to: 'm4c', set: 'cati_sen_once', guven: { deniz: +1 } },
        { t: '“Sen önden çık. Ben arkandayım; düşersen tutarım.”', to: 'm4c', set: 'cati_deniz_once', guven: { deniz: +1 } },
        { t: '“Birlikte çıkalım. Merdiven geniş değil ama olsun.”', to: 'm4c', set: 'cati_birlikte', guven: { deniz: +1 } }] },

    m4c: { set: 'gazino', on: ['deniz'], lines: [
      [N, 'Basamakları sen çıkıyorsun, Deniz aşağıdan ayaklarına fener tutuyor. Kapağı ittiğinde yüzüne serin bir rüzgâr çarpıyor.', 'cati_sen_once'],
      [N, 'Deniz önden çıkıyor; her basamakta bir kere aşağı, sana bakıyor. En üstte kapağı itip elini uzatıyor; seni yukarı çekiyor.', 'cati_deniz_once'],
      [N, 'Merdiven iki kişilik değil. Omuz omuza, sıkışarak çıkıyorsunuz; Deniz iki kere gülmemek için dudağını ısırıyor, bir keresinde ısıramıyor.', 'cati_birlikte']],
      next: 'm5' },

    m5: { set: 'bahce', mood: 'gece', on: ['deniz'], delil: 'cati_kugu', tepki: [{ satir: 3, secenekler: [{ t: 'Necdet’in yuvası.', y: 1, cevap: 'Necdet’in yuvası. Adresi olan her şey bulunur.' }, { t: '(fenerle bak)', y: 0 }] }], lines: [
      [N, 'Çatı kiremitleri nemli ve kaygan. Deniz önde, fener elinde; arada bir dönüp senin ayağını aydınlatıyor.'],
      [N, 'Bacanın dibinde, kiremitlerin arasında nemli, beyaz bir şey duruyor: peçeteden bir kuğu. Kanatları ıslanmış ama boynu dimdik.'],
      [N, 'Kuğuyu buraya sizden önce biri getirmiş ve düşürmüş. Yuvayı ilk fotoğraflayan buraya kadar çıkmış.'],
      ['deniz', 'Bak. Yuva.'],
      [N, 'Bacanın ağzında dallardan, iplerden, bir kurdeleden örülmüş bir yuva. İçinde Deniz’in nişanda kaybettiği lacivert kravatın ucu, yarım, taş gibi kurumuş bir simit ve lacivert kadife bir kutu.'],
      [N, 'Deniz kutuyu açıyor. İki altın yüzük, içlerinde iki harf ve bir tarih. Fenerin ışığında parlıyorlar.'],
      ['deniz', 'Buldum. Bir şeyi kaybettim ve buldum. Hayatımda ilk kez.']],
      next: 'm5a' },

    m5a: { set: 'bahce', mood: 'gece', on: ['deniz'], tepki: [{ satir: 1, secenekler: [{ t: 'Oku.', y: 1, cevap: 'Okuyorum. Okuyorum işte.' }, { t: '(nefesini tut)', y: 0 }] }], lines: [
      [N, 'Deniz yüzükleri kutuya geri koyup ceketinin iç cebinden katlanmış, yıpranmış bir peçete çıkarıyor. Nişandan beri cebinde; sözleşme.'],
      ['deniz', 'Yüzükler bulununca okuyacağım demiştim. Buldum. Madde 4. Eğer biri...'],
      [N, 'Rüzgâr birden çıkıyor. Peçete Deniz’in parmaklarının arasından kayıp havaya kalkıyor.'],
      [N, 'Karanlıktan gri bir kanat iniyor. Martı peçeteyi havada, gagasıyla kapıyor ve Boğaz’ın üstünden uzaklaşıyor.'],
      [N, 'Deniz elinde kalan boşluğa bakıyor. Sonra gülmeye başlıyor; gülerken gözleri yaşarıyor.'],
      ['deniz', 'Yüzükleri buldum, maddeyi kaybettim. Takas. Martılar pazarlığa açık ama dürüst değil.'],
      [N, 'Kutuyu sana uzatıyor. “Ben her şeyi kaybediyorum” diyor. “Törene kadar kim tutsun?”']],
      next: 'm5b' },

    m5b: { set: 'bahce', mood: 'gece', on: ['deniz'], soru: 'Yüzükleri törene kadar kim saklayacak?', lines: [
      [N, 'Yüzük törenine yirmi gün var. Kutu avucunda; küçük, ılık, hafif.'],
      [N, 'Kimde kalırsa, yirmi gün boyunca o kişi her sabah ilk iş cebine bakacak.']],
      ipucu: 'Yüzükleri kime verirsen, törene kadar her şeyin sorumlusu o olur. Martının hedefi de.',
      choices: [
        { t: 'Kutuyu cebine koy: “Ben tutarım. Bu sefer kaybolmayacak.”', to: 'm5c', set: 'k6_yuzuk_sen', adim: 'm6_kulup.cati', guven: { deniz: +1 },
          buyuk: 'Yüzükleri törene kadar sen saklamaya karar verdin.' },
        { t: 'Kutuyu Deniz’in eline geri koy: “Sen tut. Bu sefer kaybetmeyeceksin.”', to: 'm5c', set: 'k6_yuzuk_deniz', adim: 'm6_kulup.cati', guven: { deniz: +1 },
          buyuk: 'Yüzükleri Deniz’e geri verdin: “Bu sefer kaybetmeyeceksin.”' },
        { t: '“Teyzeme verelim. Kırk yıldır herkesin yüzüğünü o taşıdı.”', to: 'm5c', set: 'k6_yuzuk_teyze', adim: 'm6_kulup.cati', guven: { nermin: +1 },
          buyuk: 'Yüzükleri törene kadar teyzene emanet ettin.' }] },

    m5c: { set: 'sokak', mood: 'gece', on: ['deniz'], soru: 'Madde 4’ü soracak mısın?', lines: [
      [N, 'Kutuyu cebine koyup fermuarı çekiyorsun. Deniz cebine iki kez vuruyor; sanki kendi cebiymiş gibi.', 'k6_yuzuk_sen'],
      [N, 'Deniz kutuyu alıp bir süre elinde tutuyor. Sonra iç cebine koyuyor ve cebinin üstüne elini bastırıyor. “Kaybetmeyeceğim” diyor.', 'k6_yuzuk_deniz'],
      [N, 'Deniz başını sallıyor. “Teyzen” diyor. “Doğru. Teyzen hiçbir şey kaybetmez. Bir tek planlarını bazen.”', 'k6_yuzuk_teyze'],
      [N, 'Merdivenden inip sahil yoluna çıkıyorsunuz. Gece yarısı, yol boş; bir simitçi tezgâhını topluyor, bir kedi bankın altında uyuyor.'],
      ['deniz', 'Madde 4’ü ezbere biliyorum aslında. Bir ay önce yazdım, her gece okudum. Yine de kâğıttan okumak istedim; kâğıt olunca kaçamıyorsun.'],
      [N, 'Deniz yürümeyi bırakıp denize bakıyor. Martının gittiği yöne. Elleri yine ceplerinde, cepleri yine boş.']],
      ipucu: 'Deniz maddeyi biliyor. Sormak, beklemek ya da martının peşine düşmek senin elinde.',
      choices: [
        { t: '“Söyle o zaman. Kâğıtsız.”', to: 'm5d', set: 'madde_sor', guven: { deniz: +1 } },
        { t: '“Bekleyeceğim. Martıdan geri alırız.”', to: 'm5d', set: 'madde_bekle', guven: { deniz: +1 } },
        { t: '“Belki hiç okunmamalı, Deniz.”', to: 'm5d', set: 'madde_birak', guven: { deniz: -1 } }] },

    m5d: { set: 'sokak', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz ağzını açıyor, kapatıyor. “Yapamıyorum” diyor. “Kâğıtsız söyleyemiyorum. Ben haritacıyım; çizmeden söyleyemem.” Gülüyorsunuz.', 'madde_sor'],
      [N, 'Deniz sana dönüyor. “Bir martıdan bir peçeteyi nasıl geri alırsın?” diyor. Sonra kendi cevaplıyor: “Simitle. Tabii.”', 'madde_bekle'],
      [N, 'Deniz bir süre susuyor. “Belki” diyor. “Ama okunmayan madde de bir maddedir. Orada durur.”', 'madde_birak'],
      [N, 'Otobüs durağının camında sokak lambasının ışığı titriyor.']],
      next: 'm6' },

    m6: { set: 'sokak', mood: 'gece', son: true, on: ['deniz'], lines: [
      [N, 'Telefonun titriyor. Martı Hesabı bir kare atmış: çatı, baca, fenerin ışığında iki silüet. Kare aşağıdan, sahil yolundan çekilmiş.'],
      [N, 'Altında tek satır: “Madde 4 artık bir martıda. Yirmi gün.”'],
      [N, 'Sabah Saadet Hanım’a “çatı” demiştin. Bu çatıyı bu gece bilen üç kişi vardı. Belki dört.', 'g6_saadet_soyle'],
      [N, 'Sabah Saadet Hanım’a “bir yürüyüş” demiştin. Martı Hesabı çatıyı yine de bulmuş.', 'g6_saadet_yalan'],
      [N, 'Durağın yanındaki bankta rüzgârda kıpırdayan küçük, beyaz bir şey var. Yaklaşınca kayboluyor; biri az önce oradan kalkmış.']],
      gelecek: 'Gelecek bölüm: Kırmızı Işık. Teyzen seni bir bahaneyle evlendirme dairesine sürüklüyor, Toprak karanlık odada bir yansıma buluyor ve Martı Hesabı ilk kez özür diliyor.' }
  }
};
