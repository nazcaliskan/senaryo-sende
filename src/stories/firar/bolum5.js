import { N } from '../_ortak.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 5: "Torpidodaki Kimlik"
// Kanon: docs/FIRAR_KANON.md
// Mekânlar: ev (Cunda'daki kaptan evi, sabah; Turan'ın evi, akşam), sokak (Kozluca yolu, benzinlik, köy meydanı), kafe (köy kahvehanesi).
// KARAKTERLER: baba, haluk, baris, gonul, anne, efe, nehir, turan.
// Okunan önceki bayraklar: nehir_evet / nehir_hayir / nehir_pazarlik, turan_engel / turan_birak / turan_once, yorum_sil / yorum_kalsin,
//   gunbatimi_flort / gunbatimi_dost / gunbatimi_yalniz, efe_baba_yaz, haluk_anla / haluk_kars / haluk_turan, delil_mektup, mektup_foto,
//   sabah_itiraf / sabah_yalan, gece_baba, not_goster, soz_imza, kisa_yol.
// Bu bölümün bayrakları:
//   baris_bozkurt / baris_babasi                 Barış hangi arabaya biniyor
//   is_itiraf / is_iyiyim / is_baba              babanın sorusu
//   kimlik_al / kimlik_sor / kimlik_birak        torpido
//   baba_verdi / kimlik_babada                   (kimlik_sor sonrası) baba kimliği verdi mi
//   defter_foto / defter_soz / defter_kopya      kooperatif defteri (foto ve kopya: delil kooperatif)
//   nehir_yakin / nehir_resmi                    Nehir'le ilk yüz yüze
//   turan_saril / turan_mesafe / turan_soru      Turan Amca'nın karşılaması

export const cast = {};

export const bolum5 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk; görev r5_kimlik, yan r5_yan. e2 süreli karar (varsayılan kimlik_birak).
  //   e1d -> g5sohbet (sohbet): Efe Haluk Bey’in arabasından yazıyor; babası yine yazmış -> g5_efe_yazdi / g5_efe_bekledi (e4c’de anılır) -> e2
  //   e2c -> g5ara (ara): Kozluca meydanına girmeden Turan Amca görmesin diye nikâh izleri (rögarda tebeşir ok, brandanın altında kurdele) ->
  //     g5_iz_sil / g5_iz_kaldi (e4c’deki sofrada anılır) -> e3
  start: 'g5soguk',
  onceki: [
    ['Muhtar Nehir’e kimliği getireceğine söz verdin.', 'nehir_evet'],
    ['Muhtar Nehir’le pazarlık ettin: önce Turan Amca’nın rakamları.', 'nehir_pazarlik'],
    ['Gönül Hala’nın elinden telefonu aldın. Turan Amca aranmadı.', 'turan_engel'],
    ['Turan Amca’yı sen aradın: “Köye yarın akşam geliriz.”', 'turan_once'],
    ['Efe’nin yayınındaki Kozluca yorumu kaldı. Beğeniler arttı.', 'yorum_kalsin'],
    ['Gece baban kapına geldi: “Kimlik torpidoda. Abime mi vereyim?”']],
  gorevler: [
    { id: 'r5_kimlik', ad: 'Torpidodaki kimlik', alt: 'Arife sabahı. Kozluca’ya iki saat. Bir kimlik, iki talip, bir torpido anahtarı.',
      adimlar: [{ id: 'is', ad: 'Babana bir doğru söyle' }, { id: 'kimlik', ad: 'Kimliği babanın elinden al' }, { id: 'iz', ad: 'Meydandaki nikâh izlerini gizle' }, { id: 'defter', ad: 'Kooperatif defterini belgele' }], gerek: 3,
      odul: { set: 'r5_kimlik', guven: { baba: +1 }, not: 'Baban gece kapıya gelip pembe oyalı mendili uzatacak: “Annem bunu tanır. Nikâhta sende olsun.”' } },
    { id: 'r5_yan', ad: 'Kozluca’ya hoş geldin', yan: true, alt: 'Köyde herkes herkesin ilk aşkını bilir.',
      adimlar: [{ id: 'baris', ad: 'Barış’a Bozkurt’ta yer aç' }, { id: 'efe', ad: 'Efe’ye bir kelime yazdır' }, { id: 'nehir', ad: 'Nehir’le resmiyeti bırak' }], gerek: 2,
      odul: { not: 'Dört ihtiyar tavlayı bırakıp sana bir taburede yer açacak. Kozluca’da bu bir nüfus kaydı demek.' } }],
  nodes: {
    g5soguk: { set: 'sokak', soguk: true, lines: [
      [N, 'Bir köy yolunun ortasında halay. Elli kişi, davul, zurna, mendiller havada.'],
      [N, 'Halayın başında bıyıklı bir gümrük memuru. Elinde pembe oyalı bir mendil. Kırk yıldır ilk kez dans ediyor.'],
      [N, 'Gelin arabasında gelin telefonunu kaldırmış, çekiyor. Gülüyor.'],
      [N, 'Bu halaydan önce bir torpido açılacak ya da açılmayacak. Arife sabahı, Cunda.']],
      next: 'e0' },

    e0: { set: 'ev', bolum: 'Bölüm 5 · Torpidodaki Kimlik', on: ['haluk', 'baris', 'baba'], lines: [
      [N, 'Arife sabahı. Kaptan evinde kahvaltı. Haluk Bey menemen yapmış. Takım elbisesiyle. Önlük bile takmamış. Kimse bir şey diyemiyor çünkü menemen çok güzel.'],
      [N, 'Masada bir karar alınıyor: herkes Kozluca’ya gidecek. Haluk Bey de. “Babamı bulmam lazım” diyor. Sonra ekliyor: “Bir de bu nikâh meselesini konuşmam lazım.” İkinci cümle birinciden daha ağır.'],
      ['haluk', 'Benim arabam büyük. Klimalı. Hanımlar benimle gelsin. Bozkurt’un klimasının sesi uçak motoru gibi, dün gece duydum.'],
      ['gonul', 'Klimalı mı? Mercedes mi? Ben geliyorum. Efe, sen de. Sevda, sen de gel.'],
      ['anne', 'Necati’yi yalnız bırakmam. Ama... klimalı mı dedi?'],
      [N, 'Annen babana bakıyor. Baban omuz silkiyor, “git hanım” diyor. Annen gidiyor. Otuz yıllık evlilikte annen ilk defa babanı bir klimaya bırakıyor.'],
      ['baba', 'Ben Bozkurt’tan inmem. Yirmi yıldır bu arabadayım. Klimaya satılmam.'],
      [N, 'Geriye bir koltuk kalıyor, Bozkurt’ta. Barış elinde çantasıyla duruyor. Babasının Mercedes’i bir tarafta, senin Bozkurt’un bir tarafta. Haluk Bey oğluna bakıyor. Bir davet değil bu bakış. Bir emir de değil. Bir rica, belki. Haluk Bey rica etmeyi bilmiyor.'],
      [N, 'Barış sana bakıyor. Dün akşam iskeledeki gün batımı aklında.', 'gunbatimi_flort'],
      [N, 'Barış sana bakıyor. Dün akşam Bozkurt’a “halılı liman” dediğin aklında, belli. Gülümsüyor.', 'gunbatimi_dost'],
      [N, 'Barış sana bakıyor, sonra bakışını kaçırıyor. Dün akşam iskelede telefonuna bakıp “iş” dediğin aklında.', 'gunbatimi_yalniz']],
      ipucu: 'Barış’ın hangi arabaya bineceği, bugün kiminle baş başa kalacağını belirler. Ya babası onunla, ya baban seninle.',
      choices: [
        { t: '“Barış, Bozkurt’ta yer var. Gel.”', to: 'e0b', set: 'baris_bozkurt', guven: { baris: +1 }, adim: 'r5_yan.baris' },
        { t: '“Barış, babanla git. Konuşmanız lazım. Yol uzun.”', to: 'e0b', set: 'baris_babasi', guven: { baris: +1, baba: +1 } }] },

    e0b: { set: 'sokak', on: ['baris', 'baba', 'haluk'], lines: [
      [N, 'Barış çantasını Bozkurt’un bagajına koyuyor, halının yanına. Haluk Bey bir şey demiyor, Mercedes’e biniyor. Kapıyı biraz sert kapatıyor. Barış bunu duyuyor ama dönmüyor.', 'baris_bozkurt'],
      [N, 'Yarım saat sonra, ilk benzinlikte, Barış’ın telefonu çalıyor. Haluk Bey. Barış konuşuyor, “evet baba, hayır baba”, sonra kapatıyor. “Benzin alacakmış, bizi bekleyin diyor” diyor. Hiçbir şey bekletmeyen Haluk Bey, bekleyin diyor.', 'baris_bozkurt'],
      [N, 'Barış babasının arabasına biniyor. Ön koltuğa. Haluk Bey bir an duraksıyor, sonra kontağı çeviriyor. Mercedes’in arka camından Gönül Hala el sallıyor, Efe telefonunu sallıyor, annen sarma tabağını sallıyor.', 'baris_babasi'],
      [N, 'Barış camı açıyor, sana bakıyor. “Akşam görüşürüz” diyor. “Bir şey olursa ara. Bir şey olmazsa da.” Bu cümle artık ikinizin cümlesi.', 'baris_babasi'],
      [N, 'Bozkurt ve sen ve baban. Kozluca’ya iki saat. Baban ön koltukta. Kemerini takıyor, iki kere çekip kontrol ediyor. Haritayı çıkarmıyor. Cebinde duruyor. Navigasyonu da açmıyorsun. Bu yolu ikiniz de biliyorsunuz.'],
      [N, 'Köprüden çıkarken baban arkasına dönüp Cunda’ya bakıyor. Mavi panjurlu ev küçülüyor. “Güzel ev” diyor. “Annem burada yaşamak ister mi acaba?”'],
      [N, 'Bunu kendine soruyor. Cevap beklemiyor. Ama soru havada kalıyor ve Bozkurt’un içi bir an daha geniş geliyor.']],
      next: 'e0c' },

    e0c: { set: 'sokak', on: ['gonul', 'efe', 'anne'], lines: [
      [N, 'Kaptan evinin önü. Arabalar yükleniyor. Ve bir sürpriz: Gönül Hala bavulunu Haluk Bey’in arabasına koyuyor.'],
      ['gonul', 'Ben Haluk Bey’le gidiyorum. Göz kulak olacağım. Bu adam yolda babasını arar, bir şey çevirir.'],
      ['efe', 'Anne. Bu randevu mu?'],
      ['gonul', 'Efe! Ağzından yel alsın. Randevu ne? Haluk Bey dul, ben boşanmış, ne alakası var?'],
      [N, 'Efe sana bakıyor. Sen Efe’ye bakıyorsun. Gönül Hala bunu söylerken saçlarını düzeltiyor. Sabah yedide ruj sürmüş. Kızıl saçına bir toka takmış, bir deniz kabuğu tokası, dün Cunda’da aldığı.'],
      ['efe', 'Tamam. Ben de geliyorum o zaman. Şaperon.'],
      ['gonul', 'Ne şaperonu? Nereden öğreniyorsun bu kelimeleri?'],
      ['efe', 'Yayında bir teyze yazdı. “Annesini yalnız bırakma, şaperon ol” dedi.'],
      [N, 'Annen de bir karar veriyor. Sarma tenceresini Haluk Bey’in bagajına koyuyor. “Ben de onlarla gidiyorum” diyor. “Haluk Bey’in arabası klimalı. Bozkurt’ta ter içinde kaldım iki gündür. Hem sarmalar bozulmasın.”'],
      ['anne', 'Siz baba oğul... yani baba evlat gidin. Konuşacaklarınız vardır. Necati, ilaçlarını içtin mi?'],
      [N, 'Baban “içtim” diyor. İçmedi. Annen biliyor. Bir kutu ilacı babanın gömlek cebine sıkıştırıyor, bir öpücükle. Kırk yıllık evlilikte öpücükler ilaç kutusuyla gelir.'],
      [N, 'Haluk Bey’in arabası önden çıkıyor. Arka camda Efe, telefonunu cama dayamış, size el sallıyor. Ön koltukta Gönül Hala ile Haluk Bey, aralarında bir harita, ikisi de haritanın farklı yerini gösteriyor. Bozkurt’ta sen ve baban kalıyorsunuz. Bir de halı.'],
      [N, 'Bir de Barış, arka koltukta, halının üstünde. Kulaklıklarını takmış, gözlerini kapatmış. “Ben yokum” diyor. “Baba evlat konuşması. Kabin memurları duymaz, sadece servis yapar.”', 'baris_bozkurt']],
      next: 'e1' },

    e1: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Edremit yolu. Zeytinlikler. Kaz Dağları sağda, mavi bir duvar gibi. Arada bir köy, bir cami, bir kahvehane, önünde oturan amcalar. Bayram arifesi. Herkes bir yere yetişiyor.'],
      [N, 'Baban radyoyu açıyor, kapatıyor. Pencereyi açıyor, kapatıyor. Bir şey söylemek istiyor ama kırk yıldır bu tür şeyleri söylememiş, kası körelmiş.'],
      ['baba', 'Bu adam iyi biri mi? Hüsnü Bey. Sen gördün. Ben de gördüm ama ben bakamadım. Sen baktın.'],
      [N, 'Ne diyeceğini düşünüyorsun. Fıkra anlatan, tavlada mızıkçılık yapan, sinyal vermeyi unutmayan, elli dokuz yıl bir iskeleye papatya götüren bir adam.'],
      [N, 'Daha cevap vermeden baban devam ediyor. Bu sefer sana bakarak.'],
      ['baba', 'Bir şey daha soracağım. Kırk yıldır sormadım ama soracağım. Sen mutlu musun? İşin, hayatın, her şey. Hiç sormadım. Annem bana hiç sormadı. Ben de sana sormadım. Sıra bizde bozuluyor galiba.'],
      [N, 'Bozkurt bir çukura giriyor, çıkıyor. Ön paneldeki ışık yanıyor. Babanın sorusu da yanıyor, arabanın tam ortasında.'],
      [N, 'İşin. Bir lojistik firmasında operasyon uzmanısın. Üç yıldır. Sabah sekiz, akşam yedi. Excel tabloları. Patronun sana hâlâ yanlış isimle sesleniyor. Geçen ay istifa mektubu yazdın. Taslaklarda duruyor. Kimse bilmiyor.']],
      ipucu: 'Baban kırk yıllık bir kapıyı aralıyor. Ne kadar açacağın, bundan sonra aranızda neyin konuşulabileceğini belirler.',
      choices: [
        { t: '“Değilim baba. İşten ayrılmak istiyorum. Mektubu yazdım bile.”', to: 'e1b', set: 'is_itiraf', guven: { baba: +2 }, adim: 'r5_kimlik.is' },
        { t: '“İyiyim baba. Gerçekten.”', to: 'e1b', set: 'is_iyiyim' },
        { t: '“Önce sen söyle baba. Sen mutlu musun?”', to: 'e1b', set: 'is_baba', guven: { baba: +1 }, adim: 'r5_kimlik.is' }] },

    e1b: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Baban sana dönüyor. Bir an kızacak gibi oluyor. “İşten mi ayrılacaksın? Bu ekonomide?” diye başlayacak. Başlamıyor. Bir nefes alıyor.', 'is_itiraf'],
      ['baba', 'Ben gümrükte otuz iki yıl çalıştım. Her sabah işe giderken midem bulandı. Otuz iki yıl. Kimseye söylemedim. Annene bile.', 'is_itiraf'],
      ['baba', 'Ayrıl. Ama bir planın olsun. Bir de annene ben söylerim, sen söyleme. Annen panik yapar, bana yapmaz.', 'is_itiraf'],
      [N, 'Bu, babanın ağzından çıkan en uzun destek cümlesi. Kırk yıllık sessizliğin üstüne konmuş tek bir tuğla. Ama sağlam bir tuğla.', 'is_itiraf'],
      [N, 'Baban başını sallıyor. “İyi” diyor. “İyi.” Ama sana bakmaya devam ediyor. Bir gümrük memuru bakışı. Yolcunun bavulunda bir şey var, biliyor ama açtırmıyor.', 'is_iyiyim'],
      ['baba', 'Annem de hep “iyiyim” derdi. Elli dokuz yıl. Şimdi bak, bir motelin arka kapısından kaçıyor. Bu ailede “iyiyim” kelimesine dikkat etmek lazım.', 'is_iyiyim'],
      [N, 'Baban duruyor. Kimse ona bu soruyu sormamış. Belki hayatında hiç. Bir süre pencereden dışarı bakıyor.', 'is_baba'],
      ['baba', 'Bilmiyorum. Mutlu olmak için bir sebep aramadım hiç. Kural vardı. İş vardı. Annem vardı. Annen vardı. Siz vardınız. Mutluluk bunların toplamı sanıyordum.', 'is_baba'],
      ['baba', 'Şimdi annem bir adamla kaçınca anladım. Bunların toplamı değilmiş. Ayrı bir şeymiş. Annem onu yetmiş dokuz yaşında buldu. Ben elli sekizdeyim. Belki vaktim var.', 'is_baba'],
      [N, 'Bir benzinlik görünüyor. Baban “Bir mola. Tuvalet” diyor. Sonra kırmızı kutudan ilacını çıkarıyor. “Sabah içmeyi unuttum” diyor. “Annem yokken unutuyorum.”'],
      [N, 'Benzinlikte duruyorsun. Baban ilacını içip tuvalete gidiyor. Dönünce ön koltuğa oturuyor, ceketini çıkarıp arka koltuğa atıyor. Gözleri kapanıyor. İlaç uykusu. Beş dakikada horlamaya başlıyor.'],
      [N, 'Ceketi arka koltukta. Cebinden anahtarlık sarkıyor. Torpidonun küçük, pirinç anahtarı, ötekilerin arasında parlıyor.']],
      next: 'e1c' },

    e1c: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Yol kenarında bir tezgâh. Bir kadın, bir şemsiye, kasalarda kiraz, şeftali, bir de soğuk ayran bidonu. Baban “dur” diyor. Duruyorsun. Kirazın kilosunu soruyor, pazarlık yapıyor, kazanıyor. Gümrükçüler pazarlıkta yenilmez.'],
      [N, 'Bozkurt’un tamponuna oturuyorsunuz, kiraz yiyerek. Çekirdekleri tarlaya tükürüyorsunuz. Baban bir yarışma başlatıyor: kim daha uzağa. Kazanıyor. Elli sekiz yaşında, ama çekirdek tükürmede rakipsiz.'],
      ['baba', 'Babam öğretti. Dediğim yolda, karpuz satarken. Bir de... 1972.'],
      [N, 'Baban duruyor. Benzinlikteki Facebook yorumu. “Nebo, yine mi kaçtın? 1972’yi unutmadık.” Baban hatırlıyor. Yüzünden belli.'],
      ['baba', 'Altı yaşındaydım. Bir sabah annem beni giydirdi, bir bavul, otobüse bindik. Babama bir şey demedi. Ayvalık’a gittik. Teyzesinin evine. Bir hafta kaldık.'],
      ['baba', 'Her sabah iskeleye yürüdük. Annem iskelenin başında dururdu. Aşağı inmezdi. Bir vapur gelirdi, yanaşırdı, giderdi. Annem bakardı. Sonra eve dönerdik.'],
      [N, 'Baban bir kiraz daha alıyor. Yemiyor. Elinde çeviriyor. Sapından tutup sallıyor, bir sarkaç gibi.'],
      ['baba', 'Bir hafta sonra döndük. Babam bir şey sormadı. Annem bir şey anlatmadı. Ben de unuttum. Unuttum sandım.'],
      ['baba', 'O vapuru kim kullanıyordu dersin?'],
      [N, 'Cevap vermiyorsun. Vermene gerek yok. Baban kirazı ağzına atıyor. Çekirdeği tükürüyor. Bu sefer uzağa değil. Ayağının dibine.'],
      ['baba', 'Annem elli dokuz yıl beklemiş. Bir kere bile şikâyet etmedi. Biz ne yaptık? Bayramda sarma yedik.'],
      [N, 'Tezgâhtaki kadın yaklaşıyor, bir poşet daha kiraz uzatıyor, para almadan. “Bayram” diyor. “Gelinine götür.” Baban teşekkür ediyor. Poşeti alıyor. Bozkurt’a biniyorsunuz. Baban kemerini takıyor. Bu sefer bir kere.']],
      next: 'e1d' },

    e1d: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Yola devam. Baban radyoyu açıyor. Bozkurt’un radyosu bir kanal çeker, o da bozuk. Cızırtı. Baban düğmeyi çeviriyor. Cızırtı. Sonra bir şarkı. Altmışlardan. Feribottaki şarkı. Babaannenin flaş belleği hâlâ takılı.'],
      ['baba', 'Bu annemin belleği. Unutmuş.'],
      [N, 'Baban kapatmak için uzanıyor. Kapatmıyor. Şarkı devam ediyor. Bir kadın sesi, bir aşk, bir iskele. Baban dinliyor. Pencereden zeytinlikler akıyor.'],
      [N, 'Sonra baban bir şey yapıyor. Hiç yapmadığı bir şey. Şarkıya eşlik ediyor. Önce mırıldanarak. Sonra sözlerle. Biliyor. Bütün sözleri biliyor.'],
      ['baba', 'Annem bunu dikiş dikerken söylerdi. Ben masanın altında oyuncak arabayla oynardım. Bin kere duydum. Unuttum sanıyordum.'],
      [N, 'İkinci şarkı başlıyor. Baban onu da biliyor. Üçüncüyü de. Elli sekiz yaşında bir gümrük memuru, bir minibüsün ön koltuğunda, yetmişlerin aşk şarkılarını söylüyor, falsolu ama emin.'],
      [N, 'Sen de katılıyorsun. Sözleri bilmiyorsun. Uyduruyorsun. Baban gülüyor. “Öyle değil” diyor. “‘Gönlüm seni arar’ diyor, ‘gönlüm seni sarar’ değil.” Sonra kendisi de yanlış söylüyor. İkiniz de gülüyorsunuz.'],
      [N, 'Bir kamyon sollarken korna çalıyor. Kamyoncu camdan bakıyor, iki kişinin bağıra bağıra şarkı söylediğini görüyor. Başparmağını kaldırıyor. Baban da kaldırıyor. Gümrükte kırk yıl kamyoncuları aradı. Şimdi bir kamyoncuyla selamlaşıyor.'],
      [N, 'Bellek bitiyor. Son şarkı. Sonra sessizlik. Baban radyoyu kapatıyor. “Belleği annem nikâhta ister mi dersin?” diyor. “Bu şarkılarla evlensin.”']],
      next: 'g5sohbet' },

    // Mini oyun (sohbet): bellek bitince Efe, Haluk Bey’in arabasından yazıyor.
    g5sohbet: { set: 'sokak', lines: [
      [N, 'Bellek bitince baban başını cama yaslıyor. Telefonun titriyor. Efe, önden giden Mercedes’in arka koltuğundan.']],
      ipucu: 'Efe herkesi çeker ama kendini çekmez. Ona bir kelime cesaret vermek, yayından daha çok şey değiştirir.',
      oyun: { tur: 'sohbet', kim: 'efe', soru: 'Efe öndeki arabadan yazıyor.', akis: [
        ['efe', 'acil durum'],
        ['efe', 'annem haluk beyle aynı şarkıyı söylüyor. ikisi de yanlış söylüyor'],
        ['efe', 'annem camı açtı. klima açıkken. haluk bey bir şey demedi. DEMEDİ'],
        { secenek: [
          { t: 'Bırak söylesinler. Bayram.', y: 1, cevap: [['efe', 'tamam ama çekiyorum. arşiv için']] },
          { t: 'Haluk Bey cama ses etmedi mi? Aşk bu.', y: 0, cevap: [['efe', 'bunu bana yazma. midem bulandı']] },
          { t: 'Yayına mı veriyorsun bunu?', y: -1, cevap: [['efe', 'hayır. bunu sadece sen görüyorsun. yemin']] }] },
        ['efe', 'bir şey daha. babam yine yazdı. bayramın kutlu olsun oğlum dedi'],
        ['efe', 'cevap yazayım mı'],
        { secenek: [
          { t: 'Yaz. Bir kelime yeter.', y: 1, sonuc: 'yaz', cevap: [['efe', 'yazdım. sağ ol dedim. iki kelime oldu']] },
          { t: 'Bayramdan sonra yaz. Acele etme.', y: -1, sonuc: 'bekle', cevap: [['efe', 'tamam. bekliyorum. hep bekliyorum zaten']] }] }],
        sonucMetni: { yaz: 'Efe bir ekran görüntüsü atıyor: “Sağ ol baba.” Altında bir kalp. Kırmızı.', bekle: 'Efe çevrimdışı. Önde Mercedes sağa sinyal veriyor, dönmüyor.' } },
      choices: [
        { t: 'Efe babasına yazdı.', to: 'g5sohbet_iyi', sonuc: 'yaz', set: 'g5_efe_yazdi', guven: { efe: +1 }, adim: 'r5_yan.efe' },
        { t: 'Efe beklemeye karar verdi.', to: 'g5sohbet_kotu', set: 'g5_efe_bekledi' }] },

    g5sohbet_iyi: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Baban gözünü açmadan soruyor: “Kim yazıyor?” Efe diyorsun. “Babasına yazmış.”'],
      ['baba', 'İyi. Yazsın. Ben de yazmalıydım. Kime yazacağımı bilmiyorum ama yazmalıydım.']],
      next: 'e2' },

    g5sohbet_kotu: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Baban gözünü açmadan soruyor: “Kim yazıyor?” Efe diyorsun. Baban başını sallıyor, uykuya geri dönüyor.'],
      [N, 'Önde Mercedes’in arka camında Efe’nin kapüşonu. Kıpırdamıyor.']],
      next: 'e2' },
    e2: { set: 'sokak', on: ['baba'], sure: 10, lines: [
      [N, 'Benzinliğin pompacısı camı siliyor. Bir köpek pompanın gölgesinde uyuyor. Radyoda bayram şarkıları. Baban horluyor, ağzı yarı açık, bıyığı her nefeste kıpırdıyor.'],
      [N, 'Torpido önünde. Kilitli. İçinde plastik bir dosya. Dosyada ailenin bütün kimlikleri. Babaannenin kimliği en üstte, çünkü baban onu en son koydu. Kırk yıllık düzen.'],
      [N, 'Telefonda Nehir’in sesi kulağında: “Kimlik olmadan nikâh yok.” Telefonda Turan Amca’nın mesajı babanın ekranında: “Kimseye verme. Önemli.”', '!nehir_hayir'],
      [N, 'Nehir’e “bu bizim aile meselemiz” demiştin. Ama Turan Amca’nın mesajı babanın ekranında hâlâ duruyor: “Kimseye verme. Önemli.” Neden önemli? Bir noter işlemi için. Hangi işlem?', 'nehir_hayir'],
      [N, 'Anahtarı alıp, torpidoyu açıp, kimliği cebine koyup, anahtarı geri asmak kırk saniye sürer. Baban uyanmaz. İlaç uykusu derindir.'],
      [N, 'Ya da babanı uyandırırsın. Sorarsın. Kırk yıllık sessizliği bu sabah biraz kırdınız. Belki bir parça daha kırılır.'],
      [N, 'Ya da hiçbir şeye dokunmazsın. Kimlik babanda kalır. Ne olacaksa olur. Baban abisine verirse, verir.'],
      [N, 'Pompacı camı bitirip sana bakıyor. “Abi, abla, kaç liralık?” diye soruyor. Benzin alacaksın ama aklın başka yerde.']],
      ipucu: 'Bir kimlik, bir nikâh demek. Ama kimin elinden geçtiği, babanın sana bir daha nasıl bakacağını belirler.',
      choices: [
        { t: 'Anahtarı al. Torpidoyu aç. Kimliği cebine koy. Sessizce.', to: 'e2b', set: 'kimlik_al', guven: { nebahat: +1 } },
        { t: 'Babanı uyandır. “Baba, babaannemin kimliği lazım. Nikâh için.”', to: 'e2s', set: 'kimlik_sor' },
        { t: 'Hiçbir şeye dokunma. Benzini al, yola devam et.', to: 'e2b', set: 'kimlik_birak', guven: { baba: +1 }, varsayilan: true }] },

    e2s: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Babanın omzuna dokunuyorsun. Baban irkilerek uyanıyor. “Ne oldu? Geldik mi? Annem mi?” Söylüyorsun. Nikâh. Kimlik. Muhtar. Yarın akşama kadar.'],
      [N, 'Baban bir süre sana bakıyor. Sonra telefonuna bakıyor. Turan Amca’nın mesajı. “Kimseye verme. Önemli.” Sonra torpidoya bakıyor.'],
      ['baba', 'Abim kimseye verme diyor. Annem için önemli diyor. Muhtar da annem için önemli diyor. Herkes annem için bir şey istiyor. Kimse anneme sormuyor.'],
      [N, 'Baban anahtarlığı alıyor, torpidoyu açıyor, dosyayı çıkarıyor. Babaannenin kimliğini elinde tutuyor. Fotoğrafa bakıyor. Gülümsemeyen, sert yüzlü, kırk yaşında bir kadın.'],
      [N, 'Bütün sabahın konuşmaları babanın yüzünden geçiyor. Bu sabah ona ne söyledin, ne kadar açtın, ne kadar güvendin, o da bunu tartıyor.', 'baba>=3'],
      [N, 'Baban kimliği bir süre elinde tutuyor. Bu sabah aranızda pek bir şey konuşulmadı. Bir gümrük memuru, kâğıtları kime vereceğini bilir.', 'baba<3']],
      ipucu: 'Baban kararını verecek. Ama ona ne diyeceğin, o kararın sonrasında ikinizi nasıl bırakacağını belirler.',
      choices: [
        { t: 'Bekle. Babanın gözlerine bak. “Babaannem için baba.”', to: 'e2b', set: 'baba_verdi', if: 'baba>=3', guven: { baba: +1 }, adim: 'r5_kimlik.kimlik' },
        { t: '“Peki baba. Sen bilirsin.”', to: 'e2b', set: 'kimlik_babada' }] },

    e2b: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Anahtarı ceketten alıyorsun. Torpido hafif bir tık sesiyle açılıyor. Dosya. Kimlik. Cebin. Anahtar geri. Kırk saniye değil, yirmi iki saniye. Baban bir kere horluyor, uyanmıyor.', 'kimlik_al'],
      [N, 'Pompacı seni izliyor. Gözlerinde bir şey var. Ama bir şey demiyor. Bayram arifesinde kimse kimsenin işine karışmaz.', 'kimlik_al'],
      [N, 'Cebindeki kimlik ağır. Bir kart, birkaç gram. Ama ağır. Baban uyanınca sana bakıyor, gülümsüyor. Hiçbir şey bilmiyor. Bu daha ağır.', 'kimlik_al'],
      [N, 'Baban kimliği sana uzatıyor. Eli titremiyor. Bir gümrük memuru gibi, resmi bir teslim.', 'baba_verdi'],
      ['baba', 'Al. Annem için. Abime de “Annemin kimliği bende yok” derim. Yalan değil. Artık sende.', 'baba_verdi'],
      [N, 'Kırk yıldır abisine bir kere bile “hayır” dememiş bir adam, bu sabah ilk “hayır”ını hazırlıyor. Hem de senin için. Hem de annesi için.', 'baba_verdi'],
      [N, 'Baban kimliği dosyaya geri koyuyor, dosyayı torpidoya, torpidoyu kilitliyor. Anahtarı cebine. “Önce abimle konuşayım” diyor. “Bakalım ne işlem yapacakmış. Sonra karar veririm.”', 'kimlik_babada'],
      [N, 'Önce abisiyle konuşacak. Kırk yıldır öyle. Hep önce abisiyle konuşur. Torpido kilitli, anahtar cepte. Bir gümrük kapısı kapandı.', 'kimlik_babada'],
      [N, 'Benzinini alıyorsun, yola çıkıyorsun. Baban uyanmıyor. Torpidoya dokunmadın. Kimlik babanda. Baban horluyor, bir eli hâlâ ceketinin cebinde, anahtarların üstünde. Uykusunda bile koruyor.', 'kimlik_birak'],
      [N, 'Nehir’e bir mesaj atıyorsun: “Kimlik şimdilik yok. Bir yolunu arıyorum.” Cevap çabuk geliyor: “Ben de arıyorum. Akşam kooperatifte görüşelim.”', 'kimlik_birak'],
      [N, 'Kozluca tabelası görünüyor. Beyaz üstüne siyah: “Kozluca. Nüfus 412.” Altına biri sprey boyayla eklemiş: “413. Nebahat Teyze dönüyor.”'],
      [N, 'Baban tabelaya bakıyor, bir şey söylemiyor. Ama bıyığının altında bir şey kıpırdıyor.']],
      next: 'e2c' },

    e2c: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Kozluca’ya on kilometre. Dar bir köy yolu, iki yanı zeytinlik. Bir virajı dönüyorsun ve fren. Yolun ortasında bir düğün konvoyu. On iki araba, kurdeleli, kornalı. En önde bir traktör, traktörün üstünde davulcu.'],
      [N, 'Konvoy duruyor. Çünkü yolun ortasında halay çekiliyor. Elli kişi. Mendiller havada. Davul zurna. Gelin arabası kenarda, gelin camdan bakıyor, sıkılmış.'],
      [N, 'Bir amca Bozkurt’un camına geliyor. Kırmızı yüzlü, yeleği ilikli. “İnin!” diyor. “İnin, bir halay! Düğünümüz var! Geçemezsiniz zaten!”'],
      ['baba', 'Biz acele ediyoruz. Annem... annem evleniyor.'],
      [N, 'Amca duruyor. Sonra kahkahayı basıyor. “Annen mi evleniyor? Daha iyi! İn, prova yap!” Kolundan tutup çekiyor. Baban direniyor. Amca daha güçlü. Baban yolun ortasında, halayın içinde.'],
      [N, 'Bir dakika sonra baban halayın başında. Mendil elinde. Gümrük memuru ciddiyetiyle, adım adım, sağ-sol-sağ. Halay başı amca alkışlıyor. Davulcu tempoyu artırıyor. Babanın bıyığı terliyor.'],
      [N, 'Sen de çekiliyorsun. Bir teyze kolundan tutuyor, bırakmıyor. Halayın ortasında, yabancı bir düğünde, Kozluca’ya on kilometre kala.'],
      ['baba', 'Bunu Efe’ye söyleme. Yayına koyar.'],
      [N, 'Ama gelin arabasındaki gelin telefonunu kaldırmış, çekiyor. Gülüyor. Belki bu düğünde güldüğü ilk an.'],
      [N, 'Halay bitiyor. Amca babanın sırtına vuruyor. “Annene söyle” diyor, “Kozluca yolunda bir halay çektin, uğur getirir.” Konvoy yol açıyor. Gelin arabası geçerken gelin camdan bir şey atıyor. Bir mendil. Babanın kucağına düşüyor.'],
      [N, 'Baban mendile bakıyor. Pembe, işlemeli, kenarı oyalı. “Annem bunu dikerdi” diyor. “Bu oyayı.” Mendili katlayıp cebine koyuyor, ilaç kutusunun yanına.']],
      next: 'g5ara' },

    // Mini oyun (ara): Kozluca’ya girmeden, Turan Amca görmeden nikâh izleri.
    g5ara: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Köyün girişinde Bozkurt’u bir duvarın dibine çekiyorsun. Turan Amca’nın cipi meydanın öbür ucunda, motoru çalışıyor.'],
      ['baba', 'Annem gizli dedi, değil mi? Bu köyde gizli bir şey var mı? Bak bakalım.']],
      ipucu: 'Köyde bir haberi önce çocuklar yazar, yere. Bir hazırlığı ise büyükler örter, brandayla.',
      oyun: { tur: 'ara', soru: 'Turan Amca görmeden nikâhın izlerini gizle.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'rogar', ad: 'Rögar kapağı', t: 'Rögarın üstüne tebeşirle kocaman bir ok: “NİKÂH, KOCAZEYTİN.” Çocuk eli. Ayakkabınla siliyorsun.' },
          { yer: 'araba', ad: 'Brandalı araba', t: 'Brandanın altında kırk sandalye daha. Birine kurdele bağlanmış: “Nebahat ve Hüsnü.” Kurdeleyi içeri sokuyorsun.' },
          { yer: 'golge', ad: 'Duvarın gölgesi', bos: true, t: 'Gölgede bir kedi, bir de bir tavuk. Aynı gölgeyi paylaşıyorlar. Köyde barış böyle bir şey.' },
          { yer: 'pencere', ad: 'Karşı pencere', bos: true, t: 'Pencereden bir teyze sana bakıyor. Sen de ona. Teyze perdeyi kapatıyor, aralığından bakmaya devam ediyor.' },
          { yer: 'kaldirim', ad: 'Kaldırım', bos: true, t: 'Kaldırımda bir zeytin çekirdeği. Bir tane daha. Biri buradan tükürerek geçmiş. Baban değil, umarsın.' }],
        sonucMetni: { tamam: 'Tebeşir silik, kurdele brandanın altında. Turan Amca’nın cipi meydandan geçiyor, durmuyor.', eksik: 'Turan Amca’nın cipi rögarın üstünden geçiyor. Yavaşlıyor.' } },
      choices: [
        { t: 'Nikâhın izlerini gizledin.', to: 'g5ara_iyi', sonuc: 'tamam', set: 'g5_iz_sil', adim: 'r5_kimlik.iz' },
        { t: 'Bir iz meydanda kaldı.', to: 'g5ara_kotu', set: 'g5_iz_kaldi' }] },

    g5ara_iyi: { set: 'sokak', on: ['baba'], lines: [
      ['baba', 'Gümrükte otuz iki yıl kaçak aradım. İlk defa kaçak sakladım. Fena değilmiş.'],
      [N, 'Baban ceketinin yakasını düzeltiyor. Bıyığının altında bir şey kıpırdıyor.']],
      next: 'e3' },

    g5ara_kotu: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Cip rögarın başında bir an duruyor. Sonra yoluna devam ediyor. Tebeşir hâlâ orada, okun ucu Kocazeytin’i gösteriyor.'],
      ['baba', 'Gördü mü? Görmedi. Gördü. Abimi bilirim, görmediği şeyi de görür.']],
      next: 'e3' },
    e3: { set: 'sokak', on: ['nehir'], lines: [
      [N, 'Kozluca. Taş evler, dar sokaklar, her köşede bir zeytin ağacı. Meydanda bir çeşme, bir cami, bir kahvehane, bir de kooperatifin binası. Ve meydanın tam ortasında Kocazeytin.'],
      [N, 'Altı yüz yaşında. Gövdesi bir oda kadar geniş, burgu burgu, içi oyuk. Dalları meydanın yarısını gölgeliyor. Çocukken kovuğuna girip saklanırdın. Babaannen seni hep bulurdu. “Ağaç seni ele verir” derdi. “Yaprakları titrer.”'],
      [N, 'Ağacın altında sandalyeler dizili. Plastik, beyaz, kırk tane. Bir masa, üstünde örtü. Bir masa daha, üstünde bir kürsü gibi bir şey. Nikâh masası.', '!yorum_kalsin'],
      [N, 'Ağacın altında hiçbir şey yok. Sadece toprakta sandalye ayaklarının izleri. Kırk tane. Biri buraya sandalye dizmiş, sonra biri hepsini toplamış.', 'yorum_kalsin'],
      [N, 'Kooperatifin önünde bir traktör duruyor. Kırmızı, eski, çamurlu. Traktörün üstünde biri oturuyor, bacaklarını sallandırarak, dizüstü bilgisayarına bir şey yazıyor.'],
      [N, 'Seni görünce bilgisayarı kapatıyor, traktörden atlıyor. Kot tulum, lastik çizme, saçlar topuz, kulağında kalem. Yirmi dokuz yaşında, güneş yanığı, gözleri keskin. Kozluca’nın muhtarı.'],
      ['nehir', 'Siz olmalısınız. Nebahat Hanım tarif etmişti. “Yüzünde bir suçluluk olur, hep bir şey saklıyormuş gibi bakar, ama saklayamaz” demişti. Haklıymış.'],
      ['nehir', 'Sandalyeleri sabah topladılar. Turan Bey’in adamları. “Meydan bayramda kurban için lazım” dediler. Kurban kesilecek yer meydanın öbür ucu. Yalan. Biri ona söyledi.', 'yorum_kalsin'],
      [N, 'Efe’nin yayınındaki yorum. Silinmeyen yorum. Gönül Hala’nın tuvalete telefonuyla gitmesi. Birileri birilerine söyledi ve sandalyeler gitti.', 'yorum_kalsin'],
      ['nehir', 'Sandalyeleri dün gece dizdim, bu sabah kimse dokunmadı. Ama Turan Bey sabah iki kere meydandan geçti. Bakıyordu. Bir şey sezdi. Ama emin değil.', '!yorum_kalsin'],
      [N, 'Baban Bozkurt’tan iniyor, meydana bakıyor, Kocazeytin’e bakıyor, sonra Nehir’e. Nehir elini uzatıyor, babanın elini sıkıyor. Kısa, sert.'],
      ['nehir', 'Necati Bey. Hoş geldiniz. Nebahat Hanım sizi çok anlatır. “Necati’m kuralcıdır ama iyidir” der.'],
      [N, 'Baban bir şey diyemiyor. Annesinin onu bir yabancıya anlattığını, “iyidir” dediğini duymak yetmiş yaşında bir madalya almak gibi. Gözlüğünü düzeltiyor, öksürüyor.']],
      next: 'e3a' },

    e3a: { set: 'kafe', on: ['nehir'], lines: [
      [N, 'Kooperatife giderken Nehir seni köy kahvesinin önünden geçiriyor. Kahvenin önünde dört ihtiyar, dört tabure, bir tavla. Nehir’i görünce dördü de ayağa kalkıyor. Muhtara saygı. Ya da Nehir’in traktörüne.'],
      [N, 'İhtiyarlardan biri, en yaşlısı, Rıfat Dede, seni süzüyor. “Kimin nesisin?” Nebahat’ın torunu olduğunu söylüyorsun. Dört ihtiyar birbirine bakıyor. Sonra hepsi birden konuşmaya başlıyor.'],
      [N, 'Birincisi: Nebahat bu köyün ilk terzisiymiş. On beş yaşında, bir Singer makinesiyle. Bütün köyün düğün elbisesini dikmiş. İkincisi: Nebahat bir kere bir jandarma komutanının pantolonunu daraltmış, komutan gelip teşekkür etmiş, ama pantolon bir hafta sonra yırtılmış, çünkü komutan şişmanlamış.'],
      [N, 'Üçüncüsü: Nebahat köyden İstanbul’a gelin giderken bütün köy ağlamış. Dördüncüsü, Rıfat Dede: “Ben de ağladım. Ben ona talip olmuştum. 1966. Beni beğenmedi.”'],
      [N, 'Rıfat Dede bunu söylerken bastonunu yere vuruyor. Elli dokuz yıl sonra bile. Diğer üçü gülüyor. Rıfat Dede gülmüyor. Tavla zarını atıyor, sert.'],
      ['nehir', 'Rıfat Dede, yarın Nebahat Hanım geliyor. Yanında bir kaptan var. Kavga yok, değil mi?'],
      [N, 'Rıfat Dede bir şey diyor, anlaşılmıyor, takma dişlerinin arasından. Nehir tercüme ediyor: “Kaptanı bir göreyim, sonra karar veririm.”'],
      ['nehir', 'Bu köyde herkes herkesi tanır. Herkes herkesin ilk aşkını bilir. Nebahat Hanım bunu bildiği için gizli yapıyor. Köyde gizli bir şey bir gün sürer. Yarın herkes bilecek.'],
      [N, 'Kahvenin içinden bir ses: “Turan geliyor!” Dört ihtiyar aynı anda tavlaya eğiliyor, konuşmuyormuş gibi. Meydanın öbür ucundan yeni, siyah, büyük bir cip geçiyor. Camları filmli. Kozluca’da bu cipin parasıyla on traktör alınır.'],
      ['nehir', 'Borç batağındaki adamın cipi. Banka daha almadı. Kooperatife gidelim. Sana bir şey göstereceğim.']],
      next: 'e3b' },

    e3b: { set: 'kafe', on: ['nehir'], lines: [
      [N, 'Kooperatifin içi. Bir masa, bir kasa, duvarda zeytin fiyatları tablosu, bir köşede kocaman bir terazi. Hava zeytinyağı ve kâğıt kokuyor.'],
      [N, 'Nehir kimliği alıyor ya da almıyor, sana bakıyor. Cebinden çıkardığın kartı eline aldığında bir an duraksıyor, fotoğrafa bakıyor, gülümsüyor.', 'kimlik_al'],
      ['nehir', 'Babanız biliyor mu?', 'kimlik_al'],
      [N, 'Başını iki yana sallıyorsun. Nehir kimliği bir zarfa koyuyor, zarfı çekmeceye, çekmeceyi kilitliyor. “Bilmesin şimdilik” diyor. “Ama er geç bilecek. Bunu biliyorsunuz.”', 'kimlik_al'],
      [N, 'Kimliği Nehir’e uzatıyorsun. Nehir alırken babana bakıyor. Baban başıyla onaylıyor. Nehir ilk defa yumuşak bir şekilde gülümsüyor. “Bu iyi” diyor. “Bu çok iyi.”', 'baba_verdi'],
      [N, 'Elin boş. Nehir de biliyor. Bir şey demiyor. “Bir yolunu bulacağız” diyor sadece. “Muhtarlar her zaman bir yolunu bulur. Bulamazsa da uydurur.”', 'kimlik_babada'],
      [N, 'Elin boş. Nehir de biliyor. Bir şey demiyor. “Bir yolunu bulacağız” diyor sadece. “Muhtarlar her zaman bir yolunu bulur. Bulamazsa da uydurur.”', 'kimlik_birak'],
      [N, 'Sonra kasanın altından kalın, mavi kapaklı bir defter çıkarıyor. Kooperatifin teslim defteri. Sayfaları açıyor, parmağıyla bir satırı gösteriyor.'],
      ['nehir', 'Bakın. Parsel on dört, ada iki yüz on iki. Nebahat Hanım’ın zeytinliği. Üç yıldır her hasatta zeytin buradan teslim edilmiş. Kim teslim etmiş? Turan Bey. Para kimin hesabına yatmış? Turan Bey’in. Turanoil’in.'],
      ['nehir', 'Nebahat Hanım’ın haberi var mı? Yok. Ona “zeytin bu yıl az oldu anne, hastalık vurdu” diyormuş. Zeytin az olmamış. Ben ziraat mühendisiyim, o ağaçlara baktım. Hepsi sapasağlam.'],
      [N, 'Defterde Turan Amca’nın imzası. Her satırda. Kalın, gösterişli, bir T harfi ki altına bir çizgi çekilmiş, imza değil tören.'],
      ['nehir', 'Bu defter kooperatifin. Dışarı çıkaramam. Ama size gösterebilirim. Ne yapacağınız size kalmış.']],
      ipucu: 'Gördüğün şeyi kanıta çevirmek bir şey, söze güvenmek başka bir şey. Nehir de nasıl davrandığını izliyor.',
      choices: [
        { t: '“İzin verirseniz fotoğrafını çekeyim. Sadece bu sayfanın.”', to: 'e3c', set: 'defter_foto', delil: 'kooperatif', guven: { nehir: +1 }, adim: 'r5_kimlik.defter' },
        { t: '“Size inanıyorum. Fotoğrafa gerek yok.”', to: 'e3c', set: 'defter_soz', guven: { nehir: +1 } },
        { t: '“Resmi bir kopya alabilir miyiz? Mühürlü. Mahkemede geçecek gibi.”', to: 'e3c', set: 'defter_kopya', delil: 'kooperatif', adim: 'r5_kimlik.defter' }] },

    e3c: { set: 'kafe', on: ['nehir'], lines: [
      [N, 'Nehir başını sallıyor. Defteri sana çeviriyor, lambayı yakıyor. Sayfanın fotoğrafını çekiyorsun. Üç yıl, on iki satır, on iki imza. Hepsi Turan.', 'defter_foto'],
      ['nehir', 'Akıllıca. Sözler uçar. Fotoğraflar kalır. Nebahat Hanım da öyle der. “Kumaşın ölçüsünü yazmazsan terzi seni kandırır.”', 'defter_foto'],
      [N, 'Nehir sana bakıyor, uzun uzun. Sonra defteri kapatıyor. “Bunu çok az insan der” diyor. “Bu köyde herkes kanıt ister. Herkes imza ister. Siz inanıyorsunuz.”', 'defter_soz'],
      ['nehir', 'Ama yine de bir gün lazım olursa, bu defter burada. Ben de buradayım. Unutmayın.', 'defter_soz'],
      [N, 'Nehir bir an düşünüyor. Sonra kooperatifin mührünü çıkarıyor, fotokopi makinesini çalıştırıyor. Makine eski, gürültülü, her sayfada inliyor. Sayfanın kopyasını alıp mühürlüyor, imzalıyor.', 'defter_kopya'],
      ['nehir', 'Kooperatif başkanı benim değil ama kâtibi benim. Bu kopya resmidir. Turan Bey bunu görürse benim de başım yanar. Ama yansın. Üç yıldır yanıyor zaten.', 'defter_kopya'],
      [N, 'Dışarıda bir korna. Mercedes meydana giriyor. Gönül Hala, annen, Efe, Haluk Bey, Barış iniyor. Gönül Hala Kocazeytin’e bakıyor. Hatırlıyor. Çocukken o da kovuğa girerdi.'],
      [N, 'Nehir pencereden bakıyor. Barış’ı görüyor. Sonra sana dönüyor. Bir soru var gözlerinde. “O kim?” Ama sormuyor. Muhtarlar her şeyi sormaz, bir kısmını sonradan öğrenir.'],
      ['nehir', 'Bir şey daha. Akşam Turan Bey’in evinde sofra kurulacak. Sizi bekliyor. Bütün köy biliyor. Ben gelmeyeceğim, beni davet etmedi. Ama dikkatli olun. Turan Bey sofrada çok güler. Çok güldüğü zaman bir şey istiyordur.'],
      [N, 'Nehir kooperatifin kapısında duruyor. Sana elini uzatıyor. Ya da elini uzatmıyor, sadece başını sallıyor. Senin ne yapacağına bağlı.']],
      ipucu: 'Nehir’le ilk günün sonunda nasıl ayrıldığın, yarın ona ne kadar yakın duracağını belirler.',
      choices: [
        { t: 'Elini sık ve bırakma. “Yarın görüşürüz Nehir. Muhtar Hanım değil, Nehir.”', to: 'e4', set: 'nehir_yakin', guven: { nehir: +2 }, adim: 'r5_yan.nehir' },
        { t: '“Teşekkürler muhtarım. Her şey için.” Resmi kal.', to: 'e4', set: 'nehir_resmi' }] },

    e4: { set: 'ev', mood: 'gece', on: ['turan', 'baba', 'gonul'], lines: [
      [N, 'Turan Amca’nın evi. Köyün en büyük evi, meydana bakan, iki katlı, yeni boyanmış. Bahçede bir koç bağlı. Boynunda kırmızı kurdele. Adı Paşa. Turan Amca her bayram koçuna Paşa der.'],
      [N, 'Kapıda Turan Amca. Altmış bir yaşında, göbekli, bıyıklı, güleç. Kollarını açmış, bir siyasetçi gibi. Herkesi tek tek kucaklıyor, sırtlarına üç kere vuruyor.'],
      ['turan', 'Hoş geldiniz! Hoş geldiniz! Necati, kardeşim! Gönül, kızım! Sevda yenge! Efe, aslanım! Haluk Bey, sizi de duydum, hoş geldiniz! Herkes hoş geldi!'],
      [N, 'Sana geliyor. Kollarını açmış. Turan Amca’nın kucağı sıcak, kolonyalı ve biraz fazla uzun. Kucaklarken kulağına fısıldıyor: “Annemin nerede olduğunu biliyorsun, değil mi? Sen hep onun gözdesiydin.”'],
      [N, 'Sofra bahçede, asmanın altında kurulmuş. Kuzu, pilav, zeytinyağlılar, zeytin, zeytin, zeytin. Masanın ortasında bir şişe zeytinyağı. Etiketinde Turan Amca’nın kendi fotoğrafı, bıyıklı, gülen. Turanoil.'],
      [N, 'Turan Amca kucaklamayı bitirip geri çekiliyor, sana bakıyor. Bekliyor. Ne diyeceğini, nasıl davranacağını, sırtına vuracak mısın, mesafeli mi duracaksın.']],
      ipucu: 'Turan Amca seni tartıyor. Ona nasıl davrandığın, sana ne kadar açılacağını ve neyi saklayacağını belirler.',
      choices: [
        { t: 'Sen de ona sıkıca sarıl. “Özledim amca.” Bırak rahatlasın.', to: 'e4b', set: 'turan_saril' },
        { t: 'Kibarca geri çekil. “Bayramın mübarek amca.” Mesafeyi koru.', to: 'e4b', set: 'turan_mesafe', guven: { nebahat: +1 } },
        { t: '“Amca, babaannemin kimliğini neden istiyorsun? Ne noteri?”', to: 'e4b', set: 'turan_soru', guven: { baba: -1, nehir: +1 } }] },

    e4b: { set: 'ev', mood: 'gece', on: ['turan', 'baba', 'gonul', 'haluk'], lines: [
      [N, 'Turan Amca seni bir daha kucaklıyor, bu sefer daha sıkı. Rahatlıyor, belli. “İşte benim yeğenim” diyor herkese. Sofrada seni yanına oturtuyor. Bütün akşam tabağına et koyuyor.', 'turan_saril'],
      [N, 'Turan Amca’nın gözleri bir an kısılıyor. Sonra gülüşü geri geliyor, daha geniş. “Büyümüşsün” diyor. “Şehirli olmuşsun. Şehirliler mesafeli olur.” Seni sofranın öbür ucuna oturtuyor.', 'turan_mesafe'],
      [N, 'Sofrada bir sessizlik. Turan Amca’nın gülüşü yüzünde donup kalıyor. Bir saniye. Sonra yeniden çözülüyor, sanki hiçbir şey olmamış gibi.', 'turan_soru'],
      ['turan', 'Noter mi? Ha, o. Annemin zeytinliğinin evrakları. Yaşı geldi, bir düzene koyalım dedim. Bürokrasi işte. Sen kafanı yorma yeğenim. Ben hallederim. Necati, değil mi?', 'turan_soru'],
      [N, 'Baban sana kızgın bir bakış atıyor. “Abime öyle sorulmaz.” Ama bir şey daha var gözlerinde. Bir şüphe. İlk defa abisinin cevabını tartıyor.', 'turan_soru'],
      [N, 'Yemek boyunca Turan Amca konuşuyor. Zeytin fiyatları, kooperatif, Turanoil’in İstanbul’daki bir markette satışa girmesi, Almanya’ya ihracat planları. Haluk Bey dinliyor, bir sigortacı gibi kaşlarını kaldırarak.'],
      [N, 'Sonra Turan Amca bardağını kaldırıyor. Rakı. “Annemizin sağlığına” diyor. Herkes kaldırıyor. Sonra bardağı bırakmadan babana dönüyor.'],
      ['turan', 'Necati, annemin kimliği sende değil mi? Bayramdan sonra noterde bir imza atılacak. Annem gelince yani. Gelecek değil mi annem? Bayramda herkes köye gelir.'],
      [N, 'Baban bir an duruyor. Sonra ceketinin cebine elini atıyor. Anahtarlığı çıkarıyor, “Torpidoda” diyor. “Getiririm abi.” Kalkıyor, bahçe kapısına yürüyor, Bozkurt’a.', 'kimlik_al'],
      [N, 'Bir dakika sonra baban geri geliyor. Yüzü bembeyaz. Elinde plastik dosya. Dosyada herkesin kimliği var. Bir tek babaanneninki yok. Baban dosyaya bakıyor, sonra sana. Bir saniye. Bir saniye yetiyor.', 'kimlik_al'],
      ['baba', 'Yok abi. Annemin kimliği burada değil. Annem... annem almış olmalı. Tesiste. Kaçmadan önce.', 'kimlik_al'],
      [N, 'Baban yalan söylüyor. Abisine. Senin için. Ama oturduğunda sana bakmıyor. Hiç bakmıyor. Bu yalanın faturası sana kesilecek, belli.', 'kimlik_al'],
      ['baba', 'Bende değil abi. Annem almış olmalı.', 'baba_verdi'],
      [N, 'Baban bunu söylerken sesi titremiyor. Turan Amca kaşlarını kaldırıyor. Kırk yıldır kardeşinden ilk defa bir “hayır” duyuyor. Ama “hayır” gibi duyulmuyor. “Bilmiyorum” gibi duyuluyor. Baban bunu iyi ayarladı.', 'baba_verdi'],
      ['baba', 'Torpidoda abi. Getiririm. Ama önce bana söyle, ne imzası?', 'kimlik_babada'],
      ['turan', 'Necati, kardeşim. Annemin zeytinliğini korumak için. Hastalık, ölüm, miras, bilirsin. Önceden düzene koymak lazım. Sen de bilirsin, gümrükte çalıştın. Evrak işi.', 'kimlik_babada'],
      [N, 'Baban başını sallıyor. Kalkıyor, Bozkurt’a gidiyor. Dönünce elinde bir kimlik var. Turan Amca’ya uzatıyor. Turan Amca kimliği alıyor, gömleğinin cebine koyuyor, cebi pıtpıt sıvazlıyor.', 'kimlik_babada'],
      ['baba', 'Torpidoda abi. Getiririm. Ama önce bana söyle, ne imzası?', 'kimlik_birak'],
      [N, 'Turan Amca anlatıyor, evrak işi, miras, düzen. Baban dinliyor, sonra kalkıyor, Bozkurt’a gidiyor. Dönünce elinde bir kimlik var. Turan Amca kimliği alıyor, gömleğinin cebine koyuyor.', 'kimlik_birak'],
      [N, 'Babaannenin kimliği şimdi Turan Amca’nın gömlek cebinde. Kalbinin üstünde. Ya da kalbinin olması gereken yerin üstünde.', 'kimlik_birak']],
      next: 'e4c' },

    e4c: { set: 'ev', mood: 'gece', on: ['turan', 'baba', 'gonul'], lines: [
      [N, 'Turan Amca’nın sofrası. Yenge Hacer bütün gün mutfakta kalmış: kuzu, pilav, dolma, üç çeşit tatlı. Duvarda kocaman bir televizyon, sesi kısık, bir haber kanalı. Masanın başında Turan Amca, bir kadeh şalgamla.'],
      ['turan', 'Kardeşlerim geldi. Bayramım bayram. Annemiz de yarın gelir inşallah. Ne güzel, hep beraber.'],
      [N, 'Turan Amca’nın telefonu masada, ters çevrili. Titriyor. Turan Amca bakmadan çeviriyor, reddediyor. İki dakika sonra yine titriyor. Yine reddediyor. Üçüncüde telefonu cebine sokuyor.'],
      [N, 'Turan Amca bugün meydandan iki kere geçmiş. Bir şey görmemiş. Kurdeleler brandanın altında, tebeşir silik.', 'g5_iz_sil'],
      [N, '“Meydanda tebeşirle bir şey yazmışlar” diyor Turan Amca. “Nikâh mı ne. Çocuklar işte.” Gülüyor. Gözleri gülmüyor.', 'g5_iz_kaldi'],
      [N, 'Efe masanın altında telefonuna bakıp gülümsüyor. Bir kelime yazmış, iki kelime gelmiş.', 'g5_efe_yazdi'],
      [N, 'Efe masanın altında telefonunu açıp kapatıyor. Hâlâ yazmamış. Bekliyor.', 'g5_efe_bekledi'],
      ['gonul', 'Kim arıyor abi? Bayram akşamı bu kadar ısrar.'],
      ['turan', 'Kooperatiften. Fiyat işleri. Bayramdan sonra.'],
      [N, 'Ama telefonu cebine sokarken ekran bir an yanıyor. Sen görüyorsun. Arayan: “Ziraat Şube Müd.” Kooperatif değil. Banka.'],
      [N, 'Yenge Hacer tabakları değiştirirken arkandan geçiyor. Eğiliyor, tatlı tabağını önüne koyarken bir şey fısıldıyor. Çok alçak. “Annenizin imzasını sorun.” Sonra doğruluyor, “Afiyet olsun” diyor, yüksek sesle. Mutfağa gidiyor.'],
      [N, 'Kimse duymadı. Ya da herkes duydu ve duymamış gibi yapıyor. Baban kuzusunu kesiyor. Gönül Hala dolmasına bakıyor. Turan Amca şalgamını içiyor.'],
      ['turan', 'Necati, yarın bir notere uğrarız. Annemin vekâletini yenilemek lazım. Eskisi bitiyor. Formalite.'],
      ['baba', 'Annemin vekâletini neden yeniliyoruz abi? Annem burada değil ki.'],
      ['turan', 'Gelince imzalar. Beş dakika. Ben hallederim. Sen yorulma.'],
      [N, 'Baban bir şey demiyor. Kuzusunu çiğniyor. Ama çatalı tabağa değdiğinde bir ses çıkıyor, ince ve keskin. Feribottaki çay bardağı gibi. Babaannenin sesi gibi.'],
      [N, 'Televizyonda haber değişiyor. Bir sosyal medya haberi: “Bayram yolunda aşk firarı: #BabaanneFirarda iki milyon izlenmeye ulaştı.” Turan Amca kumandayı alıp kanalı değiştiriyor. Bir yemek programı. Kimse bir şey söylemiyor.']],
      next: 'e4d' },

    e4d: { set: 'sokak', mood: 'gece', on: ['baris'], lines: [
      [N, 'Sofradan sonra bahçeye çıkıyorsun. Hava serin. Kozluca’nın gecesi İstanbul’un gecesinden daha karanlık, daha kalabalık: ağustos böcekleri, köpekler, bir yerde bir radyo, bir yerde bir bebek.'],
      [N, 'Bahçenin köşesinde bir koç. Bembeyaz, kocaman boynuzlu, boynunda kırmızı bir kurdele. Bir kazığa bağlı, ot yiyor. Turan Amca’nın kurbanlığı. Adı Paşa. Adını Turan Amca koymuş. Kendi koçuna Paşa diyen adam.'],
      [N, 'Barış Paşa’nın yanında, bir taşın üstünde oturuyor. Paşa onun kolunu kokluyor. Barış kıpırdamıyor. “Bunu yarın kesecekler” diyor. “Bilmiyor. Ot yiyor.”'],
      ['baris', 'Ben et yemem. Kimseye söylemedim. Bu ailede söylenmez gibi geldi.'],
      [N, 'Yanına oturuyorsun. Paşa ikinize de bakıyor, ağzında bir tutam ot. Çiğniyor. Ciddi ciddi. Bir koçun ciddiyeti.'],
      ['baris', 'Bugün yolda babamla konuştum. İki saat. Cunda’daki evi anlattı. Bankayı. Dedeme söyleyecekmiş. Bayramdan sonra.', 'baris_babasi'],
      ['baris', 'Bugün Bozkurt’ta senin babanla aynı arabadaydım. Kulaklık takılıydı ama müzik açık değildi. Her şeyi duydum. Kiraz. 1972. Özür dilerim. Babana söyleme.', 'baris_bozkurt'],
      [N, 'Barış gökyüzüne bakıyor. Yıldızlar. İstanbul’da görünmeyen kadar çok. Barış bir tanesini gösteriyor.'],
      ['baris', 'Şu Vega. Uçakta pilotlar gösterir. Gece uçuşlarında kabin karanlıkken kokpite giderim, kahve götürürüm. Pilot “bak, Vega” der. Hep aynı yıldızı gösterir. Kırk yıllık pilot, bir tane yıldız biliyor.'],
      ['baris', 'Dedem de bir tane kadın biliyor galiba. Elli dokuz yıl.'],
      [N, 'Paşa ipini çekiştiriyor, otun daha yeşil olduğu yere uzanmaya çalışıyor. Yetişemiyor. Barış uzanıp bir tutam koparıyor, Paşa’ya veriyor. Paşa yiyor. Barış başını okşuyor.'],
      ['baris', 'Ben bu koçu kaçırırım. Gerçekten. Yarın sabah. Sen de yardım eder misin?'],
      [N, 'Şaka mı ciddi mi anlamıyorsun. Barış da bilmiyor galiba. Gülüyor. Paşa da bir şey yapıyor, meleme ile hapşırma arası. Evin içinden Turan Amca’nın sesi: “Kim var orada?” İkiniz de susuyorsunuz. Paşa da.']],
      next: 'e5' },

    e5: { set: 'ev', mood: 'gece', on: ['baris'], son: true, lines: [
      [N, 'Gece yarısı. Turan Amca’nın evinin misafir odası. Duvarda bir saat tıkırdıyor, pencereden Kocazeytin’in dalları görünüyor, ay ışığında gümüş gibi.'],
      [N, 'Baban yan odada. Bütün akşam sana tek kelime etmedi. Yatmadan önce kapının önünde durdu, “İyi geceler” dedi. Sadece bu. Bu ailede “iyi geceler” bazen savaş ilanıdır.', 'kimlik_al'],
      [N, 'Baban yan odada. Yatmadan önce kapıya gelip “Abim bana inanmadı” dedi. “Ama sordu. Bir kere sordu, bıraktı. Kırk yıldır bana bir şey sormamıştı.” Sonra gitti.', 'baba_verdi'],
      [N, 'Baban yan odada. Yatmadan önce kapıya gelip “Abim kimliği aldı” dedi. Sesi düz. “İmzayı annem gelince atacakmış. Doğru yaptım değil mi?” Cevap beklemeden gitti.', 'kimlik_babada'],
      [N, 'Baban yan odada. Uyumuyor. Duvarın arkasından gidip gelen adımlarını duyuyorsun. Turan Amca kimliği gömleğinin cebine koyduğundan beri baban bir yere yerleşemiyor.', 'kimlik_birak'],
      [N, 'Telefonun titriyor. Barış: “Uyudun mu? Babam kahvehanede Turan Bey’le tavla oynuyor. Gece yarısı. Ne konuşuyorlar, bilmiyorum. Ama babam iki kere ‘vekâletname’ dedi.”'],
      [N, 'Vekâletname. Bir kâğıt, bir yetki, bir imza. Babaannenin tavla masasında anlattığı aklına geliyor: “Gözlerim ameliyat olduğunda bir kâğıt getirdi. Gözüm bantlıydı.”', 'soz_imza'],
      [N, 'Vekâletname. Bir kâğıt, bir yetki, bir imza. Turan Amca’nın kooperatif defterindeki o gösterişli T harfi aklına geliyor. Bu kadar imza atan bir adam, başkasına da imza attırmış olabilir.', '!soz_imza'],
      [N, 'Bir mesaj daha. Nehir: “Turan Bey akşam meydana iki adam dikti. Nöbet tutuyorlar. Ağacın altına kimse bir şey kuramasın diye. Yarın sabah bir planım var. Uyan erken.”', 'nehir_yakin'],
      [N, 'Bir mesaj daha. Nehir, kısa ve resmi: “Meydana nöbetçi kondu. Yarın sabah muhtarlığa uğrayın. Bir plan var.”', 'nehir_resmi'],
      [N, 'Ve bir mesaj daha. Babaannen. Söz verdiği gibi, ya da sana olan borcunu ödeyerek.'],
      [N, 'Babaannen yazıyor: “Yarın öğlen köydeyim. Hazırlıklı olun. Gelişimi herkes görsün istiyorum. Turan da görsün. Bir de söyle Nehir’e: traktörü yıkasın.”'],
      [N, 'Traktör. Öğlen. Herkes görsün. Pencereden meydana bakıyorsun. Kocazeytin’in altında iki gölge, sigara içiyor. Turan Amca’nın adamları.'],
      [N, 'Yarın bayram arifesinin akşamı. Yarın babaannen geliyor. Ve köyün tam ortasında, altı yüz yaşında bir ağacın altında, bir aile ikiye bölünmek üzere.']],
      gelecek: 'Babaannen köye bir traktörün üstünde giriyor, bütün köy meydana dökülüyor ve arife sofrasında ışıklar sönünce bir çanta kayboluyor.' }
  }
};
