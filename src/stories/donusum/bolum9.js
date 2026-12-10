import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 9: "Boşaltma Gecesi"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/DONUSUM_KANON.md
// Tahliyenin son günü. Sabah annenin evini toplarsın; ablan dikiş makinesini almaya gelir. Öğlen 4 numarada Haldun'un sürprizi,
// Necati Bey'in defteri ve yeni yönetici meselesi. Akşam arka bahçede veda sofrası: dolma, kırk yıllık vişne likörü, konuşmalar,
// Doğan ile Hayriye. Tuncay Bey son bir teklifle gelir: versiyon beş, olduğu gibi, imza primiyle. Gece boş çatı katında Baran.
// Gece yarısı elektrik kesilir; bina sokağa çıkar. Son: sabah kamyonlar ve Tuncay Bey'in "Bugün imza ya da hiç"i.
// Mekânlar: ev, apartman, bahce, sokak.
// Akış: i0 annenin evi > i1 ablan > i2 4 numara > i3 Necati'nin defteri > i4 veda sofrası > i5 Doğan ve Hayriye > i6 Tuncay'ın teklifi
//   > i7 çatı katı > i8 sokakta son gece > i9 son.
// Bayraklar:
//   esya_takvim / esya_caydanlik / esya_gozluk     annenin evinden yanına aldığın
//   abla_oda / abla_makine_dik / abla_hisse_konus  ablanla son sabah
//   cift_nikah / cift_espri / cift_karisma         Haldun'un sürprizi
//   aday_ol / necati_devam / gulsen_aday           yeni yönetici (10. bölüm okur: aday_ol)
//   grup_yeniden / grup_riskli / grup_sac          grubun yeni adı
//   konusma_anne / konusma_bina / konusma_kisa     sofradaki konuşman
//   dogan_destek / dogan_espri / dogan_birak       Doğan ile Hayriye
//   v5_ret / v5_komsular / v5_imza                 Tuncay'ın son teklifi (10. bölüm okur)
//   baran_kal_karar / baran_git_karar / baran_sonra  çatı katında
//   son_duvar / son_yaprak / son_tabure            son gece sokakta

export const cast = {};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'ev', mood: 'ev', bolum: 'Bölüm 9 · Boşaltma Gecesi', on: [], lines: [
      [N, 'Altmışıncı gün. Sabah yedi. Annenin evinde son sabah. Gece yarısı elektrik kesilecek, yarın sabah kamyon gelecek.'],
      [N, 'Salon koli. Mutfak koli. Yatak odası, on dört ay sonra açılmış, yarısı koli. Annenin dolabında hâlâ lavanta sabunlar. Hepsini bir poşete koyuyorsun. Poşet bütün evi kokluyor.'],
      [N, 'Annenin kıyafetleri. Bayramlıklar. Hepsinin etiketinde aynı el yazısı: “H.H.” Hayriye Hacıoğlu. Annen kırk yıl teyzenin diktiklerini giymiş. Sen bunu bir ay önce bilmiyordun.'],
      [N, 'Mutfakta üç şey kaldı. Duvarda takvim. Ocakta çaydanlık, kulpunda bez. Masada okuma gözlüğü. Üçü de koliye girmeyi reddediyor gibi.'],
      [N, 'Takvimi ilk gece Necati Bey’in “tansiyon”u ile okumuştun. Her komşunun doğum günü, her ayın on beşi, her ilk pazar. Bir binanın hafızası.'],
      [N, 'Çaydanlık. Otuz yıl, kulpu yakar. Kimse yenisini almadı. Baran bir sabah o çaydanlıktan çay içti. Ablan noterden sonra onu hatırladı.'],
      [N, 'Gözlük. Kırk iki sayfayı ilk o gece o gözlükle okumaya çalışmıştın. Harfler bulanıktı. Ama bir an annenin gözünden okumuştun.'],
      [N, 'Mum ışığında “Annemin mutfağını özleyeceğim” demiştin. Teyze “Takvimi sakla” demişti. Takvim duvarda, çivisinde, bekliyor.', 'ozlem_mutfak'],
      [N, 'Kuzguncuk’taki evin mutfağı küçük. Bir rafı var. Bir eşya sığar. Yeni bir eve ilk ne girerse, o ev onun evi olur. Annen böyle derdi.'],
      [N, 'Kapı çalıyor. Ablan. Ankara’dan, sabah uçağıyla. Elinde boş bir valiz; dikiş makinesi için.', '!abla_davet'],
      [N, 'Ablan zaten buradaydı, dünden beri. Bahçe toplantısından sonra annenin yatağında uyudu. Kapıyı çalan o değil; Baran. Elinde iki koli bandı. “Yardım” diyor.', 'abla_davet'],
      [N, 'Balkonda sardunyalar. Kurumuş. Hakan’ın lazeriyle ölçtüğü sabahtan beri biri onları sulamış. Sen değil. Kim? Saksının yanında bir şişe: üstünde “Kolonya” yazıyor, içinde su. Teyze.'],
      [N, 'Pencereden Horoz görünüyor. Karşı şantiyenin vinci. Bugün çalışmıyor. Pazartesi bu binanın önüne bir kepçe gelecek. Horoz bir arkadaş bekliyor gibi.'],
      [N, 'Annenin yatak odasının kapısının arkasında bir askı. Askıda annenin hırkası. Bordo, yünlü, dirsekleri incelmiş. Koliye koyamıyorsun. Hırkayı giyiyorsun. Sana büyük.'],
      [N, 'Annenin evinde ses değişmiş. Koliler sesi yutuyor. Konuşunca yankı yok. Bir ev boşalırken önce sesini kaybeder, sonra kokusunu, en son hatırasını.'],
      [N, 'Telefon titriyor. Baran: “Günaydın. Ya da iyi geceler. Bugün sana hangisi?” İlk sabahki cümle. İki ay önce. Bugün ikisi de.'],
      [N, 'Mutfakta, kolilerin arasında, üç eşyanın önünde duruyorsun. Biri yanına, hemen, elden. Gerisi koliye.']],
      ipucu: 'Üç eşya, bir el. İlk aldığın, yeni evinde ilk neyin duracağını belirler.',
      choices: [
        { t: 'Takvimi çivisinden indir, katla, çantana koy', to: 'i1', set: 'esya_takvim', guven: { komsu: 1 }, toast: 'Takvimin arkasında bir not: “Komşular aile değildir. Ama bazen olur. S.”' },
        { t: 'Çaydanlığı al; kulpundaki bezle birlikte', to: 'i1', set: 'esya_caydanlik', guven: { tulay: 1 }, toast: 'Çaydanlık hâlâ ılık. Sabahki çaydan.' },
        { t: 'Gözlüğü al, cebine koy', to: 'i1', set: 'esya_gozluk', toast: 'Cebinde bir ağırlık. Küçük, cam, annenin bakışı.' }] },

    i1: { set: 'ev', mood: 'ev', on: ['tulay'], lines: [
      [N, 'Takvimi indiriyorsun. Arkasında, annenin el yazısıyla, bir not. Kime yazılmış, belli değil: “Komşular aile değildir. Ama bazen olur. S.” Takvimi katlayıp çantana koyuyorsun.', 'esya_takvim'],
      [N, 'Çaydanlığı alıyorsun. Hâlâ ılık. Kulpundaki bez yıpranmış, kenarında annenin işlediği bir çiçek. Bunu hiç fark etmemiştin. Otuz yıl bir çiçeğe dokunmuşsun.', 'esya_caydanlik'],
      [N, 'Gözlüğü cebine koyuyorsun. Küçük, hafif, ama cebinde bir ağırlık. Annenin bakışı artık senin cebinde.', 'esya_gozluk'],
      [N, 'Ablan salonda, dikiş makinesinin önünde. Dantel örtüyü kaldırıyor. Makine siyah, altın yaldızlı harfler, el çarkı. Ablan çarkı bir tur çeviriyor. Makine tıkırdıyor; hâlâ çalışıyor.'],
      [N, 'Ablanın boşanması geçen hafta bitti. Anlaşmalı. Hakan televizyonunu ve lazer metresini aldı. Ablan perdelerini ve kendisini.'],
      [N, 'Ablan hissesini sana satmıştı. Yirmi dört senetten ilki geçen ay ödendi. Ablan senedi ödenmiş olarak getirmiş; üstüne bir kalp çizmiş. Muhasebeci kalbi; köşeli.', 'tulay_sana'],
      [N, 'Ablanın hissesi hâlâ onda. Satmadı. Bekledi. Şimdi makinenin başında, “Hissemi ne yapacağımı biliyorum artık” diyor. Ne yapacağını söylemiyor.', 'tulay_bekledi'],
      [N, 'Ablanın hissesi Tuncer’de. Parası kendi hesabında. Ablan makineyi okşarken “Para iyi bir şey” diyor. “Ama annemin evi değil.” Sesinde bir pişmanlık yok. Sadece bir yas.', 'tulay_satti'],
      ['tulay', 'Annem bu makinede benim düğün elbisemi dikmişti. Hatırlıyor musun? Ben istememiştim. Hazır alalım demiştim. Annem dikti. Ben giymedim. Hazır aldım.'],
      [N, 'Hatırlıyorsun. Annen o elbiseyi iki hafta dikmişti. Ablan giymemişti. Elbise dolapta kaldı. Bu sabah kolilerden birinden çıktı. Beyaz, katlı, naftalin kokulu.'],
      [N, 'Ablan elbiseyi görüyor. Elini uzatıyor. Kumaşı parmaklarının arasında ovuyor. Ağlamıyor. Ablan ağlamaz. Ama sesini çıkarmadan uzun uzun duruyor.'],
      ['tulay', 'Makineyi götürüyorum. Ama bilmiyorum ne dikeceğim. Bir şey dikmeyi bilmiyorum. Annem öğretmeye çalıştı, ben öğrenmedim.'],
      [N, 'Ablan makinenin çekmecesini açıyor. İçinde makaralar, iğneler, bir mezura. Ve bir kâğıt. Annenin el yazısı: “Tülay’ın ölçüleri, 2009.” Ablan kâğıdı katlayıp cebine koyuyor.'],
      ['tulay', 'Bu makineyi Hayriye Teyze’den almış annem. Biliyor muydun? Teyze yenisini almış, eskisini anneme vermiş. Bu makine teyzenin gençliği.'],
      [N, 'Ablan makinenin el çarkını bir tur daha çeviriyor. Tık, tık, tık. İğne iniyor, kalkıyor. Altında kumaş yok. Boşa dikiyor. Ama ses güzel. Annenin sesi gibi.'],
      [N, 'Ablanın telefonunda bir bildirim: “Sezin Ateş: Kararınız kesinleşti. Hayırlı olsun.” Ablan ekranı sana gösteriyor. Bir şey demiyor. Ekran yeterince konuşuyor.'],
      [N, 'Kapı çalıyor. Teyze. Elinde bir dantel. “Makinenin örtüsü” diyor. “Annenin örtüsü yıprandı. Bunu ben ördüm, kırk yıl önce. Al kızım.” Ablan danteli alıyor. Teyze ablana ilk kez kızım diyor.'],
      [N, 'Ablan makineye, sen ablana bakıyorsun. Annenin evinde son sabah. Bu evde ablanla en son ne zaman yalnız kaldınız? Lisede. Kapı kilitli, bir sır.']],
      ipucu: 'Ablan makineyi alıyor ama ne dikeceğini bilmiyor. Senin söylediğin, onun yeni hayatının ilk dikişini belirler.',
      choices: [
        { t: '“Abla, yeni evimde senin bir odan olacak. Makine orada da durabilir.”', to: 'i2', set: 'abla_oda', guven: { tulay: 1 }, toast: 'Ablan güldü. “Senin yeni evin hangisi ki?”' },
        { t: '“Elbiseyi al. Sökersin, kendine bir şey dikersin. Annem öyle derdi.”', to: 'i2', set: 'abla_makine_dik', guven: { tulay: 1 }, toast: 'Ablan elbiseyi katlayıp valize koydu. Makinenin yanına.' },
        { t: '“Hisseni konuşalım abla. Son kez. Ne istiyorsun gerçekten?”', to: 'i2', set: 'abla_hisse_konus', toast: 'Ablan bir tablo çizmedi. İlk kez. Sadece söyledi.' }] },

    i2: { set: 'apartman', mood: 'apartman', on: ['gulsen', 'haldun'], lines: [
      ['tulay', 'Senin yeni evin hangisi ki? Kuzguncuk mu, kira mı, Baran’ın yanı mı? Neyse. Nerede olursa. Bir oda. Ben hafta sonları gelirim. Latte içeriz.', 'abla_oda'],
      [N, 'Ablan elbiseyi katlayıp valize koyuyor. Makinenin yanına. “Sökeceğim” diyor. “Sonra… bilmem. Bir perde belki. Ya da bir elbise. Kendime. Yeni.”', 'abla_makine_dik'],
      ['tulay', 'Ne istiyorum? Annemin evinin yeni hâlinde bir anahtar. Bir tane. Oturmasam da. Kapıyı açabileyim. Bu kadar. Bunu tabloya koyamıyorum.', 'abla_hisse_konus'],
      [N, 'Öğlen. Birinci kat. 4 numaranın kapısı ardına kadar açık. İçeride Gülşen ile Haldun, kolilerin ortasında. Ama paketlemiyorlar. Bir şey bekliyorlar.'],
      [N, 'Gülşen’in saçı bugün sarı. İlk tanıştıkları günkü renk; düğün fotoğrafındaki sarı. Haldun takım elbise giymiş. Bıyığını kesmiş. Yarısını. Yarım bıyık. Heyecandan.'],
      ['gulsen', 'Gel, gel. Sen de duy. Bu adam sabahtan beri bir şey söyleyecek, söyleyemiyor. Bıyığının yarısını bu yüzden kesti.'],
      [N, 'Haldun cebinden bir şey çıkarıyor. Küçük, kırmızı bir kutu. Kadife. Elleri titriyor. Taksicinin elleri direksiyonda titremez. Bu kutuda titriyor.'],
      ['haldun', 'Gülşen. Biz boşandık. İki yıl yalan kavga ettik. Ben artık yalan kavga etmek istemiyorum. Gerçek kavga etmek istiyorum. Seninle. Yeni binada. Evlen benimle. Yine.'],
      [N, 'Gülşen bir saniye donup kalıyor. Sonra kahkaha atıyor. Sonra ağlıyor. Sonra Haldun’un yarım bıyığına bakıp tekrar kahkaha atıyor.'],
      [N, 'Bahçede onlara “tek ev, tek kapı” demiştin. “Belki bir gün yeniden.” O gün bugünmüş.', 'cift_tek_ev'],
      [N, 'Bahçede onlara “iki kapı” demiştin. Haldun şimdi kutuyu uzatırken “İki kapı yine olsun” diyor. “Ama bir yatak.”', 'cift_iki_kapi'],
      [N, 'Bahçede “siz konuşun” demiştin, dokuzda. Konuşmuşlar. Ağlamışlar. Bu sabah sonucu bir kırmızı kutu.', 'cift_hakem_yok'],
      [N, 'Gülşen Haldun’un yarısını taksitle alacaktı. Haldun şimdi “Taksit yok” diyor. “Yarı yarıya. Evliyiz ya.” Gülşen “Henüz değiliz” diyor. “Henüz.”', 'haldun_gulsen_konus'],
      [N, 'Kolilerin arasında bir fön makinesi. Gülşen’in en eskisi, bozuk olan. Haldun iki yıldır “tamir ederim” demişti. Fiş takılı. Haldun açıyor. Çalışıyor. “Dün gece tamir ettim” diyor. “Hediye.”'],
      [N, 'Gülşen fön makinesine bakıyor, sonra kutuya, sonra Haldun’a. “Bir fön makinesi ve bir yüzük” diyor. “Hangisi daha romantik, bilemedim.”'],
      [N, 'Haldun’un takım elbisesi düğün fotoğrafındaki takım. Yirmi iki yıl önceki. Düğmeleri zorlanıyor ama kapanıyor. Gülşen bunu fark ediyor. “Kilo vermişsin” diyor. “Boşanma diyeti” diyor Haldun.'],
      [N, 'Kolilerin üstünde iki fincan. Biri kırık, yapıştırılmış. Gülşen “Bu ilk kavgamızdan” diyor. “Gerçek kavga. 2004.” Haldun “Sen attın” diyor. “Sen eğildin” diyor Gülşen.'],
      [N, 'Gülşen sana dönüyor. Gözleri yaş, saçı sarı, elinde kırmızı kutu, açılmamış. “Ne diyeyim?” diyor. Sanki bu binada her soru senin.']],
      ipucu: 'Bir teklif yirmi iki yıl ve iki yıl sonra geldi. Ne söylediğin, yeni binada 4 numaranın kapısına kaç isim yazılacağını belirler.',
      choices: [
        { t: '“Evet de Gülşen Abla. Nikâhı yeni binanın bahçesinde kıyarız.”', to: 'i3', set: 'cift_nikah', guven: { komsu: 1 }, toast: 'Gülşen kutuyu açtı. Yüzük. Aynı yüzük. Yirmi dört yıl önceki.' },
        { t: '“Önce bıyığın öbür yarısını kes Haldun Abi. Sonra cevap.”', to: 'i3', set: 'cift_espri', guven: { komsu: 1 }, toast: 'Haldun banyoya koştu. Gülşen arkasından “Evet!” diye bağırdı.' },
        { t: '“Bu soruya ben cevap veremem. Bu sefer gerçekten.”', to: 'i3', set: 'cift_karisma', toast: 'Gülşen bir dakika düşündü. Sonra kutuyu cebine koydu. “Akşam söylerim.”' }] },

    i3: { set: 'apartman', mood: 'apartman', on: ['necati'], lines: [
      [N, 'Gülşen kutuyu açıyor. Yüzük. Aynı yüzük. Yirmi dört yıl önceki. “Bunu sakladın mı?” diyor. “Rehine koydum” diyor Haldun. “Geçen hafta geri aldım. Plaka parasıyla.”', 'cift_nikah'],
      [N, 'Haldun banyoya koşuyor. Gülşen arkasından “Evet!” diye bağırıyor. Haldun banyodan “Neye evet?” diye bağırıyor. “Bıyığa!” diyor Gülşen. “Ve sana!”', 'cift_espri'],
      [N, 'Gülşen kutuyu cebine koyuyor. “Akşam söylerim” diyor. “Sofrada. Herkesin önünde. Ya da kimsenin önünde.” Haldun yarım bıyığıyla bekliyor. İki yıl bekleyen adam bir akşam daha bekler.', 'cift_karisma'],
      [N, 'Zemin kat. 1 numara. Necati Bey’in kapısı açık. Salon boş. Duvardaki eşinin fotoğrafı inmiş, bir kolinin üstünde, yüzü yukarıda. Numaralı terlikler bir poşette.'],
      [N, 'Necati Bey seni masaya çağırıyor. Masada Yönetim Defteri. Kırmızı kap. 1998’den beri. Kırk yılın son on sekiz yılı; öncekiler bodrumda bir kolide.'],
      ['necati', 'Son sayfayı yazdım. Bak. “Nilüfer Apartmanı. Son gün. Aidat borcu olan yok. Kasada iki bin dört yüz lira. Bahçe sofrası için harcanacak.”'],
      [N, 'Necati Bey defteri kapatıyor. Kapağın içinde, Tuncay Bey’in protokolünün parçaları. Yırtık. Kayıtlarda.', 'protokol_yirt'],
      [N, 'Kapağın içinde protokol, katlı, bütün. Necati Bey ona dokunuyor. “Bu kozu kullanmadım” diyor. “Gerek kalmadı. Ama saklıyorum. Bir yönetici her şeyi saklar.”', 'protokol_koz'],
      [N, 'Kapağın içinde bir not: “Zemin kat dükkânı: ortak.” Necati Bey’in oğlunun borcu yapılandırılmış. İpek halletmiş. İlk taksit bu ay.', 'protokol_ortak'],
      ['necati', 'Yeni binaya yeni yönetici lazım. Ben yoruldum. Kırk yıl. Herkes senin adını söylüyor. Gülşen bile. Gülşen kimsenin adını söylemez.'],
      [N, 'Necati Bey’e bir zaman seçim önermiştin. “Seçim mi, bu binada?” demişti. Şimdi kendisi öneriyor.', 'secim_oner'],
      [N, 'Necati Bey istifa etmek istediğinde “Kal” demiştin. Kaldı. Ve şimdi kendisi bırakıyor. Kendi kararıyla. Bu sefer kimseye baş eğmeden.', 'necati_kal'],
      [N, 'Necati Bey’in buzdolabında artık İCRA zarfı yok. Mıknatıs boş. Banka logosu. Necati Bey mıknatısı çıkarıp çöpe atıyor. “Kırk yıl bankacılık” diyor. “Bir mıknatıs kaldı.”'],
      [N, 'Masada bir de Necati Bey’in tansiyon aleti. “Bunu yeni yöneticiye bırakıyorum” diyor. “Ayın on beşi. Kimse unutmasın.”'],
      [N, 'Necati Bey defterin ilk sayfasını açıyor. 1998. İlk satır: “Aidat: Saadet Hanım, 5 numara, ödendi.” Annen. Defterin ilk ödemesi.'],
      [N, 'Yönetim defteri masada. Kırmızı kap. Necati Bey onu sana doğru itmiyor. Ortada bırakıyor. Kimin alacağını sana bırakıyor.']],
      ipucu: 'Defter masanın ortasında. Alırsan bir binanın sesi olursun; bırakırsan başka biri olur.',
      choices: [
        { t: 'Defteri al: “Aday oluyorum. Ama sen yardımcım olacaksın abi.”', to: 'i3b', set: 'aday_ol', guven: { komsu: 1 }, toast: 'Necati Bey kravatını taktı. Kırk yıldır en hızlı bağlayışı.' },
        { t: '“Sen devam et abi. Bu sefer temiz bir sayfayla.”', to: 'i3b', set: 'necati_devam', guven: { komsu: 1 }, toast: 'Necati Bey defterin yeni bir sayfasını açtı. Tarih attı. Altını çizmedi.' },
        { t: '“Gülşen Abla olsun. Bu binada en yüksek ses onun.”', to: 'i3b', set: 'gulsen_aday', toast: 'Necati Bey güldü. “Fön makinesiyle yönetir.” Sonra: “Olabilir.”' }] },

    i3b: { tel: { ad: 'Nilüfer Apt. Kat Malikleri', tur: 'grup' }, set: 'ev', mood: 'ev', on: [], lines: [
      [N, 'Öğleden sonra dört. Boş mutfakta, bir kolinin üstünde oturuyorsun. Telefon titriyor. Ana grup. Son gün, son mesajlar.'],
      [N, 'Necati Bey yazıyor: “Arkadaşlar. Bu grup bugün kapanacak. Kırk yıl… yani dokuz yıl. Grup dokuz yıllık. Bina kırk.” Sonra bir görsel. Parlak harfler yok. Bir fotoğraf: Nilüfer Apartmanı, bu sabah, önünde koliler.'],
      [N, 'Doğan Bey: “KAPANMASIN ARKADAŞLAR. ADINI DEĞİŞTİRELİM.” Doğan Bey ilk kez iyi bir fikirle büyük harf kullanıyor.'],
      [N, 'Gülşen: “Yanlış gruba yazmamak için ben yeni grubun adını çok farklı istiyorum.” Haldun: “Saç bitirme grubu.” Gülşen bir öfke emojisi atıyor. Sonra bir kalp.'],
      [N, 'Hayriye Teyze bir sesli mesaj atıyor. Dört dakika on iki saniye değil bu sefer. On iki saniye. “Alo. Bu kaydediyor mu? Kaydediyor. Grubun adını o çocuk koysun. Bitti.”'],
      [N, 'Ablan: “Katılıyorum.” Tuncay Bey de grupta hâlâ. Bir şey yazmıyor. Ama çevrimiçi. Bütün öğleden sonra çevrimiçi.'],
      [N, 'Gizli grup da titriyor. Gerçek Nilüfer. Gülşen orada da yazmış: “Ana grubun adını o koyacak. Gizliyi kapatalım artık. Gizlisi kalmadı zaten.”', 'grup_gizli'],
      [N, 'Grubu ilk gün sessize almıştın. Bir haftalığına. Şimdi bu grubun adını sen koyacaksın. Bir hafta sessizlikten bir isme.', 'grup_sessiz'],
      [N, 'Grupta ilk mesajın “Kimse kimsenin yerine imza vermiş sayılmaz” olmuştu. Gülşen o mesajı alıntılıyor: “Bunu yazan bizim grubun adını koysun.”', 'grup_isyan'],
      [N, 'Grupta ilk tepkin Necati Bey’e bir başparmak olmuştu. Necati Bey o başparmağı alıntılıyor: “İlk beğeniyi bu arkadaş vermişti. Adı o koysun.” Gülşen: “O zaman başparmak geri alınmıştır.”', 'grup_begen'],
      [N, 'Bu grubun adı ilk gün “Nilüfer Apartmanı Kat Malikleri” idi. Resmi, soğuk, bir tutanak gibi. Bugün herkes ondan bir şey daha istiyor: bir isim, bir yuva.'],
      [N, 'Grup bilgisine dokunuyorsun. “Grup adını düzenle.” İmleç yanıp sönüyor. Bir altyazıcının en zor işi: başlık.']],
      ipucu: 'Grubun yeni adı, yeni binanın ilk kuralı gibi. Ne yazdığın, bu insanların birbirine nasıl seslenmeye devam edeceğini belirler.',
      choices: [
        { t: 'Yaz: “Nilüfer Yeniden”', to: 'i4', set: 'grup_yeniden', guven: { komsu: 1 }, toast: 'Necati Bey: “Güzel.” Doğan Bey: “YENİDEN!”' },
        { t: 'Yaz: “Biz de Riskliyiz”', to: 'i4', set: 'grup_riskli', guven: { komsu: 1 }, toast: 'Teyze sesli mesaj: on iki saniye kahkaha.' },
        { t: 'Yaz: “Saç Bitirme Kooperatifi”', to: 'i4', set: 'grup_sac', toast: 'Gülşen: “SENİ ÖLDÜRCEM.” Sonra: “Bayıldım.”' }] },

    i4: { set: 'bahce', mood: 'gece', on: ['hayriye', 'necati', 'gulsen', 'haldun', 'dogan', 'tulay'], lines: [
      [N, 'Necati Bey kravatını takıyor. Kırk yıldır en hızlı bağlayış. “Yardımcı” diyor. “Yönetici yardımcısı. Bu ünvan yeni. Defterine yaz.” Yazıyorsun. İlk satırın.', 'aday_ol'],
      [N, 'Necati Bey yeni bir sayfa açıyor. Tarih atıyor. Altını çizmiyor. “Bu sefer altını çizmeyeceğim” diyor. “Her şeyin altını çizdim, bir şey değişmedi.”', 'necati_devam'],
      [N, 'Necati Bey gülüyor: “Fön makinesiyle yönetir.” Sonra Gülşen’in kapısına bakıp ciddileşiyor: “Ama haklısın. Kimse ona hayır diyemez.”', 'gulsen_aday'],
      [N, 'Akşam sekiz. Arka bahçe. Son gece. Dut ağacının altında bir sofra. Uzatılmış iki masa, yedi sandalye, bir tabure, bir teneke.'],
      [N, 'Sofrada teyzenin dolmaları. Biber, kabak, yaprak. Teyze üç gündür yapıyor. “Son dolma” diyor. “Bu ocakta.” Ocak gece yarısı kapanacak.'],
      [N, 'Gülşen pasta getirmiş; Baran’ın pastanesinden, Usta Arşak’ın hediyesi. Üstünde şekerden bir apartman. Dört kat. Çatıda şekerden bir kedi.'],
      [N, 'Doğan Bey son portakalları. Haldun ızgara köfte. Ablan Ankara’dan simit. Öğrenciler çekirdek. Necati Bey bir şişe: kırk yıllık vişne likörü, eşinin yaptığı. “Son şişe” diyor. “Bugün içelim.”'],
      [N, 'Necati Bey herkese birer yüksük kadar dolduruyor. Teyze içmiyor; kokluyor. “Fatma’nın likörü” diyor. Necati Bey’in eşi. “Kırk yıl geçmiş, kokusu aynı.”'],
      [N, 'Elektrik gece yarısı kesilecek. Haldun’un lambası dut ağacında son kez yanıyor. Herkes sofrada. Herkes bir şey söylemek istiyor ama kimse başlamıyor.'],
      [N, 'Necati Bey kadehini kaldırıyor. “Yönetici olarak son konuşmam” diyor. Sonra duruyor. “Hayır. Benim konuşmam değil. Bu binayı bu son iki ayda biri yönetti.” Sana bakıyor.'],
      [N, 'Gülşen’in pastasının üstündeki şeker apartmanın kapısında küçük bir şeker kâğıt: “Biz de riskliyiz.” Usta Arşak bunu nereden bilmiş? Baran söylemiş.'],
      [N, 'Teyze sofranın başında, taburesinde. Bu akşam topuzunu ablan yapmış. Ablan topuz yapmayı annesinden öğrenmiş. Teyze aynada görmemiş ama elleriyle yokluyor: “Saadet’in topuzu” diyor.'],
      [N, 'Doğan Bey gitarı yine öğrencilerden almış. Akort ediyor. Bir şarkı çalacak. Herkes biliyor hangisini.'],
      [N, 'Ablan teyzenin yanında oturuyor. Teyze ablaya “Makine nasıl?” diyor. Ablan “Çalışıyor” diyor. Teyze “Benim gençliğim çalışıyor yani” diyor. İkisi gülüyor. Annen olsa üçü gülerdi.'],
      [N, 'Baran sofrada değil. Usta Arşak’la son bir pasta için pastanede. “Bir saat” demiş. Pastanın üstündeki şeker kedi onun eli. Muhtar’a benziyor. Muhtar tanımıyor.'],
      [N, 'Kadehler sana dönüyor. Muhtar bile kafasını kaldırıyor. Bahçede son bir konuşma.']],
      ipucu: 'Son sofrada son söz senin. Ne söylediğin, bu insanların yeni binaya ne taşıyacağını belirler.',
      choices: [
        { t: 'Annenden bahset: takvim, perşembeler, tansiyon. “Bu binayı o tuttu.”', to: 'i5', set: 'konusma_anne', guven: { tulay: 1 }, toast: 'Teyze yüzünü dut ağacına çevirdi. Ablan elini tuttu.' },
        { t: 'Binadan bahset: üçüncü basamak, Tuna Nehri, Horoz, dokuzdaki kavgalar', to: 'i5', set: 'konusma_bina', guven: { komsu: 1 }, toast: 'Gülşen kahkahayla ağladı. Haldun yarım bıyığını sıvazladı.' },
        { t: 'Kısa tut: “Afiyet olsun. Yarın da buradayız. Yeni binada.”', to: 'i5', set: 'konusma_kisa', toast: 'Doğan Bey: “BU KADAR MI?” Herkes güldü. Bu kadar.' }] },

    i5: { set: 'bahce', mood: 'gece', on: ['hayriye', 'dogan'], lines: [
      [N, 'Annenden bahsediyorsun. Takvim. Perşembe kahveleri. On beşinde tansiyon. İlk pazar ablayı arama. Bayramlıklar, “H.H.” Teyze yüzünü dut ağacına çeviriyor. Ablan elini tutuyor. Necati Bey gözlüğünü çıkarıyor.', 'konusma_anne'],
      [N, 'Binadan bahsediyorsun. Üçüncü basamağın oyuğu, Necati’nin bütçesi. Tuna Nehri. Horoz. Dokuzdaki kavgalar ve on buçuktaki balkon. Gülşen kahkahayla ağlıyor. Haldun yarım bıyığını sıvazlıyor.', 'konusma_bina'],
      [N, '“Afiyet olsun” diyorsun. “Yarın da buradayız. Yeni binada.” Doğan Bey “BU KADAR MI?” diye bağırıyor. Herkes gülüyor. Bu kadar. Bazen bu kadar yeter.', 'konusma_kisa'],
      [N, 'Sofradan bir an uzaklaşıyorsun. Dut ağacının öbür tarafında, gölgede, iki kişi. Teyze taburesinde. Doğan Bey tenekesinde. Ağacın gövdesinde D ve H.'],
      [N, 'Doğan Bey bir şey söylüyor. Kısık sesle. Büyük harfler yok. Teyze dinliyor. Muhtar ikisinin arasında, kuyruğu Doğan Bey’in ayağında.'],
      ['dogan', 'Hayriye. Yeni binada ikinci kat, ben. Birinci kat, sen. Asansör var. Ben dizlerimle sana çay getiririm. Asansörle. Elli üç yıl sonra. Ne dersin?'],
      ['hayriye', 'Bu evlenme teklifi mi Doğan?'],
      ['dogan', 'Bilmiyorum. Komşuluk teklifi. Ama iyi bir komşuluk. Çok iyi bir komşuluk.'],
      [N, 'Teyze gülüyor. Elli üç yıl önce bu ağacın altında hayır demişti. Şimdi bir şey demiyor. Ama gülüyor. Bu gülüş bir hayır değil.'],
      [N, 'Doğan Bey satmamıştı dairesini. Yeni binada ikinci katta oturacak. Teyzenin bir kat üstünde. Elli üç yıl önce de öyleydi.', 'dogan_kal'],
      [N, 'Doğan Bey dairesini satmıştı Tuncay Bey’e. Yeni binada dairesi yok. “Kiraya gelirim” diyor. “Teyzenin üstüne. Kiracı olurum. Baran gibi.”', 'dogan_sat'],
      [N, 'Doğan Bey dairesini kooperatife verecekti. “Bir oda bana kalırsa” diyor. “Teyzenin karşısında. Kooperatif başkanı izin verirse.”', 'dogan_koop'],
      [N, 'Dut ağacının üstünde bir kuş. Yuva yok. Ama dalda oturuyor, aşağıdaki iki insana bakıyor. Yenibosna’daki yarım binanın dördüncü katında da bir kuş yuva yapmıştı.'],
      [N, 'Teyzenin elinde Doğan Bey’in 1972’den sakladığı pantolon. Dolaptan çıkarmış. Katlı, naftalinli, hiç giyilmemiş. “Hâlâ olur mu?” diyor teyze. Doğan Bey “Olmaz ama giyerim” diyor.'],
      [N, 'Sofradan Gülşen’in sesi geliyor: “Teyze! Dolmalar soğuyor!” Teyze duymuyor. Ya da duymazdan geliyor. Elli üç yıl beklemiş bir cümle, dolmadan önemli.'],
      [N, 'Teyze sana bakıyor. Seni gördü. Dut ağacının öbür tarafında. Göz kırpıyor. Ya da gözüne bir şey kaçtı. Teyzede ikisi aynı şey.']],
      ipucu: 'İki yaşlı insan elli üç yıllık bir cümlenin sonunda. Senin bir hareketin bu cümleyi tamamlayabilir ya da onlara bırakabilir.',
      choices: [
        { t: 'Yaklaş: “Teyze, bu sefer ‘evet’ de. Babanın bostanı bekledi, sen niye bekliyorsun?”', to: 'i6', set: 'dogan_destek', guven: { komsu: 1 }, toast: 'Teyze “Sus” dedi. Sonra Doğan Bey’in elini tuttu.' },
        { t: '“Doğan Bey, asansörle çay mı? Önce merdivenle çıkın bakalım.”', to: 'i6', set: 'dogan_espri', guven: { komsu: 1 }, toast: 'Doğan Bey kalkıp üç basamak çıktı. Oyuğa bastı. Herkes “Ah!” dedi.' },
        { t: 'Bir şey deme. Geri çekil, sofraya dön', to: 'i6', set: 'dogan_birak', toast: 'On dakika sonra ikisi sofraya döndü. El ele değil. Ama yan yana.' }] },

    i6: { set: 'bahce', mood: 'gergin', on: ['tuncay', 'necati', 'haldun', 'gulsen'], lines: [
      [N, 'Teyze “Sus” diyor. Sonra Doğan Bey’in elini tutuyor. Gözlerini kapatıyor. Elli üç yıl. Dut ağacı hışırdıyor. Muhtar ikisinin kucağına bir anda atlıyor; iki kucak, bir kedi.', 'dogan_destek'],
      [N, 'Doğan Bey kalkıp merdivenin üç basamağını çıkıyor. Üçüncüde oyuğa basıyor. Herkes “Ah!” diyor. Doğan Bey dizini tutup gülüyor: “NECATİ! KIRK YIL! BİR BÜTÇE!” Teyze gülmekten ağlıyor.', 'dogan_espri'],
      [N, 'Sofraya dönüyorsun. On dakika sonra ikisi geliyor. El ele değil. Ama yan yana. Teyzenin topuzunda bir dut yaprağı. Kimse söylemiyor.', 'dogan_birak'],
      [N, 'Saat on bir. Bahçenin kapısında farlar. Bir araba. Siyah. Tuncay Bey iniyor. Elinde bir çanta. Deri, kalın. Ve bir dosya.'],
      [N, 'Tuncay Bey bu sefer bahçeye girmiyor. Eşikte duruyor. Ama sesini yükseltiyor; bütün sofra duysun diye.'],
      ['tuncay', 'Yarın sabah sekizde kamyonlar geliyor. Biliyorsunuz. Ben de geleceğim. Bir şey söylemem lazım. Bu gece. Herkes duysun.'],
      [N, 'Tuncay Bey’e kırk sekiz saat vermiştiniz. Kırk sekiz saat doldu. Ortak bulamadı. Teminat yok. Yüzü bunu söylüyor, ağzı söylemeden.', 'yol_tuncay_sartli'],
      [N, 'Ayaz Yapı seçilmişti. Tuncay Bey 6 numarayı devredecekti. Ama devir kâğıdı hâlâ imzasız. Tuncay Bey o kâğıdı bahane ediyor.', 'yol_ayaz'],
      [N, 'Kooperatif seçilmişti. Banka kredisi geçen hafta onaylanmadı; bir belge eksik. Pazartesi yeniden. Tuncay Bey bunu biliyor. Belediyedeki tanıdıklarından duymuş.', 'yol_koop'],
      ['tuncay', 'Herkes yorgun. Herkes kirada olacak. Pazarlıklar, şartlar, avukatlar… aylar sürer. Ben size kolay bir yol getirdim. Versiyon beş. Olduğu gibi. Ama…'],
      [N, 'Tuncay Bey çantayı açıyor. İçinde zarflar. Yedi zarf. Her birinin üstünde bir daire numarası.'],
      ['tuncay', 'İmza primi. Her daireye. Peşin. Bu gece. Kim yarın sabah versiyon beşi imzalarsa, bu zarf onun. Haldun Abi, plaka parası. Necati Abi, oğlunun borcu. Hayriye Abla, Baran’ın geleceği.'],
      [N, 'Sofrada sessizlik. Haldun zarfa bakıyor. Necati Bey zarfa bakıyor. Gülşen Haldun’a bakıyor. Dut ağacının altında yedi zarf, yedi insan, bir gece.'],
      [N, 'Haldun’un eli zarfa doğru gidiyor. Gülşen bakıyor. Haldun’un eli duruyor. Plaka. Yirmi yıl. Ve bir kırmızı kutu, Gülşen’in cebinde.'],
      [N, 'Teyze zarfına bakmıyor bile. Muhtar zarfın üstüne oturuyor. Kedi kararını yine erken vermiş.'],
      [N, 'İpek sofranın ucunda kalemini masaya bırakıyor. “Bu zarflar hukuken rüşvet değil” diyor, sessizce, sadece sana. “İmza primi. Yasal. Ahlak başka bölümün konusu.”'],
      [N, 'Necati Bey zarfına bakıyor. Oğlunun borcunu kapatır. Bir anda. Necati Bey’in eli masanın altında, yönetim defterinin üstünde. Defteri sıkıyor.'],
      [N, 'Doğan Bey zarfını açıp içine bakmadan kapatıyor. “BEN SATTIM ZATEN YA DA SATMADIM, KARIŞTI” diyor. Kimse gülmüyor. Sonra herkes gülüyor. Gerginlik bir saniye dağılıyor.'],
      [N, 'İpek telefonda değil, burada; sofranın ucunda. Sana bakıyor. “Senin işin” diyor gözleriyle. “Ben hukuku söyledim. Bu hukuk değil.”']],
      ipucu: 'Yedi zarf, yorgun yedi insan, bir gece. Senin cevabın, sabah sekizde kalemi kimin tutacağını belirler.',
      choices: [
        { t: '“Zarflarınızı alın Tuncay Bey. Bu bina satılık değil. Ne gece ne gündüz.”', to: 'i7', set: 'v5_ret', guven: { komsu: 1 }, toast: 'Haldun zarftan gözünü çekti. Gülşen elini tuttu.' },
        { t: '“Herkes kendi karar versin. Ben kimsenin zarfına karışmam.”', to: 'i7', set: 'v5_komsular', toast: 'Zarflar sofrada kaldı. Kimse dokunmadı. Ama kimse geri de itmedi.' },
        { t: 'Zarfa bak. Yorgunsun. “Belki haklısınız. Sabah konuşalım.”', to: 'i7', set: 'v5_imza', guven: { komsu: -1, baran: -1 }, toast: 'Teyze sana baktı. Uzun uzun. Hiçbir şey demedi.' }] },

    i7: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      [N, '“Bu bina satılık değil” diyorsun. Haldun zarftan gözünü çekiyor. Gülşen elini tutuyor. Necati Bey zarfını eliyle Tuncay Bey’e doğru itiyor. Tuncay Bey çantayı kapatıyor. Gidiyor. Ama “Sabah sekiz” diyor. “Fikrinizi değiştirirseniz.”', 'v5_ret'],
      [N, 'Zarflar sofrada kalıyor. Kimse dokunmuyor. Kimse geri itmiyor da. Tuncay Bey “Sabah toplarım” diyor ve gidiyor. Zarflar gece boyunca masada; yedi küçük beyaz soru.', 'v5_komsular'],
      [N, '“Sabah konuşalım” diyorsun. Tuncay Bey gülümsüyor; gecikmesiz. Teyze sana bakıyor, uzun uzun. Bir şey demiyor. Bu binada teyzenin bir şey dememesi, en ağır cümle.', 'v5_imza'],
      [N, 'Gece yarısına çeyrek var. Çatı katı. 7 numara. Kapısı açık. İçerisi boş. Baran’ın bütün eşyası kolide. Bir tek pencerenin önünde bir hamur teknesi kalmış.'],
      [N, 'Baran pencerenin önünde. Pencereden bütün Feriköy görünüyor. Vinçler, iskeleler, ışıklar. Ve aşağıda, bahçede, sofranın lambası.'],
      ['baran', 'Bu pencereden iki yıl her sabah gün doğumunu izledim. Eve dönünce. Sonra merdivene indim. Sen hep oradaydın. Ya da ben öyle ayarladım.'],
      [N, 'Baran pastaneden dönerken bahçe kapısından babasının zarflarını görmüştü. Babasının son hamlesini. Yüzünde utanç yok; yorgunluk var. Babasının utancını o taşıyor.'],
      [N, 'Zarfı geri çevirmiştin. Baran bunu pencereden görmüş. “Teşekkür ederim” diyor. “Babamın yerine. O teşekkür etmeyi bilmez.”', 'v5_ret'],
      [N, '“Sabah konuşalım” demiştin. Baran bunu pencereden duymuş. Sesi bir derece soğuk: “Babam sabahları iyi konuşur. Dikkat et.”', 'v5_imza'],
      [N, 'Yarın sabah İzmir’e uçağı var. Cebinde bilet. Gidiş ve açık dönüş. “Bina için son gece” demişti. “Sonra bileti yırtarım ya da yırtmam.”'],
      [N, 'Ona “Bekle” demiştin, “ben hazır olana kadar.” Baran bileti cebinden çıkarıp hamur teknesinin içine koyuyor. “Hazır mısın?” diye soruyor.', 'baran_izmir_bekle'],
      [N, 'Ona “Git” demiştin, “ben buradayım.” Baran bileti elinde tutuyor. “Hâlâ öyle mi?” diye soruyor. “Hâlâ git mi?”', 'baran_izmir_git'],
      [N, 'Ona “Bu binayı birlikte yapalım” demiştin. Baran bileti pencerenin pervazına koyuyor. “Babamla konuştum” diyor. “Mühendis lazımmış. Ama bir altyazıcı da lazım.”', 'baran_birlikte'],
      [N, 'Pencerenin pervazında bir şey yazılı. Kazınmış. “B. 2024.” Baran taşındığı gün kazımış. Altına yeni bir şey kazınmış, taze: bir merdiven çizgisi, yedi basamak.'],
      ['baran', 'Teyzem bana yedi numarayı vasiyet etmiş. Biliyorsun değil mi? Babamın teklifi bir kopya. Ben babamın kopyasını istemem. Teyzemin aslını isterim. Ama teyzemin ölmesini istemem. Yani hiçbirini istemem.'],
      [N, 'Pencerenin önünde hamur teknesi. Ahşap, eski, kenarları un. Baran onu taşımamış. “Teyzemin” diyor. “Annemin de. Hamur teknesi burada kalacak. Yeni binaya da gelecek.”'],
      [N, 'Aşağıdan, bahçeden, gitar sesi yükseliyor. Doğan Bey. Nevin’in şarkısı. Baran pencereden eğilip dinliyor. Dudakları kıpırdıyor; sözleri biliyor. Hamur yoğururken söylediği sözler.'],
      [N, 'Pencerenin önünde ikiniz. Bilet pervazda. Gece yarısına on dakika. Sonra elektrik gidecek.']],
      ipucu: 'Bilet pervazda, gece yarısına on dakika. Ne söylediğin, sabah kimin hangi kapıdan çıkacağını belirler.',
      choices: [
        { t: 'Bileti al, yırtma; ikiye katla, cebine koy: “Dönüşü ben belirlerim.”', to: 'i8', set: 'baran_kal_karar', guven: { baran: 1 }, toast: 'Baran güldü. “Altyazıcı her şeyin sonunu yazar.”' },
        { t: '“Git. Ama dönüş biletini bana bırak.”', to: 'i8', set: 'baran_git_karar', guven: { baran: 1 }, toast: 'Baran dönüş biletini eline verdi. Tarih boş.' },
        { t: '“Bunu sabah konuşalım. Bu gece binanın gecesi.”', to: 'i8', set: 'baran_sonra', toast: 'Baran başını salladı. Bilet pervazda kaldı.' }] },

    i8: { set: 'sokak', mood: 'gece', on: ['baran', 'hayriye'], lines: [
      [N, 'Bileti alıyorsun. Yırtmıyorsun. İkiye katlıyorsun, cebine koyuyorsun. “Dönüşü ben belirlerim” diyorsun. Baran gülüyor. “Altyazıcı her şeyin sonunu yazar” diyor.', 'baran_kal_karar'],
      [N, 'Baran dönüş biletini eline veriyor. Tarih boş. “Sen yaz” diyor. “Ne zaman istersen. Ben gelirim. Ya da sen gelirsin. Ya da İzmir bir şakadır, ikimiz de güleriz.”', 'baran_git_karar'],
      [N, 'Baran başını sallıyor. Bilet pervazda kalıyor. Gece yarısı rüzgârı pencereden girip bileti kıpırdatıyor. Kimse tutmuyor.', 'baran_sonra'],
      [N, 'Gece yarısı. Tık. Elektrik gidiyor. Bu sefer arıza değil. Bu sefer son. Bütün binada. Lamba, buzdolabı, merdiven ışığı. Her şey.'],
      [N, 'Kimse evinde kalmıyor. Herkes sokağa çıkıyor. Mumlarla, fenerlerle, telefon ışıklarıyla. Nilüfer Apartmanı’nın önünde, kaldırımda, yedi daire, bir kedi.'],
      [N, 'Bina karanlık. Önünde insanlar aydınlık. Bina hiç bu kadar güzel görünmemişti. Yıkılmadan önceki gece, son kez, herkes ona bakıyor.'],
      [N, 'Teyze taburesini kaldırıma koymuş. Muhtar dizinde. Doğan Bey yanında, ayakta. Gülşen ve Haldun kapının iki yanında, sanki nöbet tutuyorlar. Necati Bey yönetim defterini göğsüne bastırmış.'],
      [N, 'Ablan senin yanında. Dikiş makinesi Haldun’un taksisinin bagajında. Ablan sana yaslanıyor. On beş yaşındayken, baban gittiği gece, sen ona yaslanmıştın.'],
      [N, 'Girişteki riskli yapı kâğıdı hâlâ kapıda. Altında kurşun kalemle: “Biz de riskliyiz.” Bütün sezonun ilk satırı. Kim yazmıştı? Hâlâ bilmiyorsun.'],
      ['hayriye', 'Ben yazdım onu. İlk gün. Kimse bilmedi. Biz de riskliyiz. Ama yıkılmayız.'],
      [N, 'Teyze. Tabii ki. Bu binanın her köşesindeki kurşun kalem teyzenin. Necati’nin kapısındaki “Yönetici de riskli” bile.'],
      [N, 'Bakkal Şükrü dükkânının kepengini indirmemiş. İçeride bir gaz lambası yanıyor. Dışarı iki kasa gazoz çıkarıyor. “İkram” diyor. “Bu bina bana kırk yıl ekmek aldı.”'],
      [N, '2 numaranın öğrencileri kaldırıma oturmuş, telefonlarından bir şarkı çalıyorlar. Aynı şarkı. Nevin’in şarkısı. Doğan Bey’in akşamki gitarından öğrenmişler.'],
      [N, 'Necati Bey bir ara herkese dönüp “Yoklama” diyor. Sayıyor. Bir, iki, üç… “Herkes burada” diyor. Kırk yıldır ilk kez yoklamada kimse eksik değil.'],
      [N, 'Gülşen kapının yanında saçını topluyor. Sarı. Mum ışığında turuncu. “Bu gece saç rengi yok” diyor. “Bu gece her renk.”'],
      [N, 'Ablan cebinden annenin “Tülay’ın ölçüleri, 2009” kâğıdını çıkarıyor. Mum ışığında okuyor. “Bel iki parmak geniş” diyor. “Annem beni hep iki parmak geniş görmüş.” Gülüyor.'],
      [N, 'Bir apartman, bir gece, bir sokak. Kimse eve girmiyor. Bu gece ev, kaldırım.'],
      [N, 'Herkes sustu. Sokakta sadece mum alevlerinin çıtırtısı. Uzaktan Horoz’un kırmızı ışığı. Bir son hareket kaldı, binaya.']],
      ipucu: 'Bina karanlıkta, önünde herkes. Binaya son bıraktığın, yeni binaya ne taşınacağını belirler.',
      choices: [
        { t: 'Kurşun kalemi teyzeden al; kâğıdın altına bir satır ekle', to: 'i9', set: 'son_duvar', guven: { komsu: 1 }, toast: 'Satırın altında: “Ve yeniden yapılırız.”' },
        { t: 'Bahçeye dön, dut ağacından bir yaprak kopar; takvimin arasına koy', to: 'i9', set: 'son_yaprak', guven: { tulay: 1 }, toast: 'Yaprak takvimin bugününe denk geldi. Annenin hiçbir şey yazmadığı gün.' },
        { t: 'Teyzenin taburesine otur, bir dakika. Teyze ayakta dursun', to: 'i9', set: 'son_tabure', guven: { baran: 1 }, toast: 'Teyze “Rahat mı?” dedi. “Elli beş yıldır rahat.”' }] },

    i9: { set: 'sokak', mood: 'safak', son: true, on: ['tuncay'], lines: [
      [N, 'Kalemi teyzeden alıyorsun. Kâğıdın altına, teyzenin satırının altına, kendi el yazınla: “Ve yeniden yapılırız.” Teyze okuyup başını sallıyor. “Annen de aynısını yazardı” diyor. “Ama daha güzel harflerle.”', 'son_duvar'],
      [N, 'Bahçeye dönüyorsun. Karanlıkta dut ağacı. Bir yaprak koparıyorsun. Takvimin arasına koyuyorsun. Bugünün kutusu. Annenin hiçbir şey yazmadığı gün. Artık bir yaprak var.', 'son_yaprak'],
      [N, 'Teyzenin taburesine oturuyorsun. Teyze ayakta. “Rahat mı?” diyor. “Elli beş yıldır rahat.” Taburenin tahtası teyzenin şeklini almış. Şimdi seninkini alıyor, bir dakikalığına.', 'son_tabure'],
      [N, 'Sabah. Şafak. Kimse uyumadı. Sokakta, kaldırımda, koliler ve insanlar. Saat sekize on var.'],
      [N, 'Köşeden bir kamyon dönüyor. Sonra bir tane daha. Taşıma kamyonları. Arkalarından siyah bir araba.'],
      [N, 'Tuncay Bey iniyor. Takım elbise, temiz ayakkabı. Elinde dosya. Versiyon beş. Ve deri çanta, zarflarla.'],
      [N, 'Zarfları geri çevirmiştin. Ama Tuncay Bey yine de çantayı getirmiş. Bu adam bir hayırı ancak sabah sekizde kabul eder; belki o zaman da etmez.', 'v5_ret'],
      [N, 'Zarflar gece boyunca masada kalmıştı. Sabah Tuncay Bey sofrayı topladığında yedi zarftan ikisi eksik. Kimin aldığını kimse bilmiyor.', 'v5_komsular'],
      [N, 'Ona “Sabah konuşalım” demiştin. Tuncay Bey doğrudan sana yürüyor. Zarfın üstünde 5 yazıyor. Kalem uzatıyor.', 'v5_imza'],
      [N, 'Arkasından bir taksi. Haldun’unki değil. İpek iniyor. Elinde kendi dosyası. Arkasından bir araba daha; Ayaz Yapı’nın logosu kapıda.', 'yol_ayaz'],
      [N, 'Arkasından bir taksi. İpek iniyor. Elinde kooperatifin kuruluş belgeleri ve banka dosyası. Yanında Necati Bey’in oğlu Serkan; bankada çalışan bir arkadaşı varmış.', 'yol_koop'],
      [N, 'Arkasından bir taksi. İpek iniyor. Elinde kırmızı kalemle düzeltilmiş bir metin: Versiyon altı. Ama altında Tuncay Bey’in imzası yok.', 'yol_tuncay_sartli'],
      ['tuncay', 'Günaydın Nilüfer ailesi. Kamyonlar geldi. Bina bugün boşalıyor. Kepçe pazartesi. Bugün imza ya da hiç. Benim de, sizin de son günümüz.'],
      [N, 'Muhtar teyzenin kucağından inip kamyonun tekerleğini kokluyor. Beğenmiyor. Geri dönüyor. Teyzenin taburesinin altına giriyor. Bu kedi bugün hiçbir yere gitmeyecek.'],
      [N, 'Gülşen’in parmağında yüzük var ya da yok; şafağın ışığında kimse bakmıyor. Haldun’un bıyığı tam. Ya da yarım. Bu sabah kimse kimsenin ayrıntısına bakmıyor; herkes kapıya bakıyor.'],
      [N, 'Necati Bey yönetim defterini açıp bir satır yazıyor: “Son gün. Sabah 07.50. Kamyonlar geldi. Herkes burada.” Altını çizmiyor.'],
      [N, 'Ablan yanında, elinde makinenin dantel örtüsü. Teyze taburesinde. Baran merdivenin son basamağında. Necati Bey defteriyle, Doğan Bey portakalsız. Herkes kapının önünde, kamyonlarla bina arasında, bir insan duvarı gibi.'],
      [N, 'Herkes sana bakıyor. Yine. Son kez.']],
      gelecek: 'Sabah sekiz. Kamyonlar kapıda, kalemler havada. Nilüfer Apartmanı’nın son kararı bir altyazıcının elinde. Sezon finali.' }
  }
};
