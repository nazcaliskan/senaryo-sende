import { N } from '../_ortak.js';

// Babaanne Firarda · Bölüm 4: "Cunda’da Kimse Yok"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FIRAR_KANON.md
// Cunda'daki mavi panjurlu ev kilitli, Haluk Bey anahtarla geliyor. Haluk'un borcu. Nehir Muhtar arıyor: nikâh köyde,
// kimlik babanın torpidosunda. Gönül Hala Turan'ı aramak istiyor. Efe'nin babası. Gün batımı, yayındaki yorum, kaptanın odası.
// Mekânlar: sokak (Cunda), kafe (Rıfat'ın kahvesi, gece), ev (kaptanın evi), iskele (gün batımı).
// Büyük kararlar: k4_nehir_evet / k4_nehir_hayir (d3), k4_turan_engel / k4_turan_birak (d4).
// Sonraki bölümlerin okuduğu küçük bayraklar: efe_baba_yaz, gunbatimi_flort, yorum_sil, g4_papatya, g4_babaanne_soz, haluk_anla.

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Babaannene yirmi dört saat verdin; her gece bir mesaj atacak.', 'k3_pazarlik_saat'],
    ['Babaannenin istediği yirmi dört saati vermedin, babanı arattın.', 'k3_pazarlik_ara'],
    ['Babaannene Turan Amca’nın hiçbir kâğıdını imzalamayacağına söz verdirdin.', 'k3_soz_imza'],
    ['Gönül Hala’nın rapor fikrine karşı çıktın.', 'k3_vasi_karsi'],
    ['Gönül Hala’ya babaannenin muayene edilmesi gerektiğini söyledin.', 'k3_vasi_destek'],
    ['Gönül Hala’nın planını babaannene sessizce haber verdin.', 'k3_vasi_uyar'],
    ['Motelin bahçesinde Hüsnü Kaptan’la tanıştın. 1965’te yazılan mektup babaannene hiç ulaşmamış.']],
  gorevler: [
    { id: 'r4_cunda', ad: 'Cunda’da iz sür', alt: 'Kaptanın evi kilitli, iki aile kapıda. Kimin neyi sakladığını bul.',
      adimlar: [{ id: 'kavga', ad: 'Kapıdaki kavgayı yatıştır' }, { id: 'nehir', ad: 'Nehir Muhtar’a cevap ver' }, { id: 'turan', ad: 'Turan Amca’yı habersiz bırak' }, { id: 'yorum', ad: 'Yayındaki yorumu sildir' }, { id: 'oda', ad: 'Kaptanın mutfağına bak' }], gerek: 3,
      odul: { guven: { nebahat: +1 }, not: 'Babaannen sana daha çok güveniyor · ipucu: kimlik bir torpidoda, anahtarı bir cepte.' } },
    { id: 'r4_yan', ad: 'Kimsenin söylemediği', yan: true, alt: 'Bu adada herkesin bir sırrı var. Biri de sana yazıyor.',
      adimlar: [{ id: 'efe', ad: 'Efe’yi dinle' }, { id: 'babaanne', ad: 'Babaannene yazdıklarını cevapla' }], gerek: 1,
      odul: { not: 'Sırları dinledin, kimseye satmadın.' } }],
  nodes: {
    g4soguk: { set: 'kafe', mood: 'gece', soguk: true, lines: [
      [N, 'Gece, Cunda iskelesindeki küçük kahvede bir telefonun ekranında canlı yayın açık. On iki bin kişi izliyor.'],
      [N, 'Bir yorum düşüyor: “Muhtar bugün Kocazeytin’in altına sandalye diziyordu. Düğün mü var?”'],
      [N, 'Üç beğeni, sonra beş, sonra on yedi. On yedi yaşında bir parmak ekranın üstünde havada duruyor.'],
      [N, 'Bu yorumdan önce iki yetişkin kırk saniye boyunca birbirine bağıracak.']],
      next: 'd0' },

    d0: { set: 'sokak', bolum: 'Bölüm 4 · Cunda’da Kimse Yok', on: ['haluk', 'gonul', 'baris'], lines: [
      [N, 'Öğlen Cunda’nın arka sokaklarında, begonvillerin sardığı mavi panjurlu bir evin önündesiniz. Kapı kilitli, panjurlar kapalı.'],
      [N, 'Barış’ın arabası evin önünde park edilmiş duruyor. İçi boş; torpidonun üstünde bir yarım simit.'],
      [N, 'Bir taksi yanaşıyor. Gri takım elbiseli, kravatlı bir adam iniyor; elinde bir anahtar demeti ve yeni alınmış bir asma kilit var.'],
      ['haluk', 'Haluk. Barış’ın babası. Bu ev babamın. Kimse giremez. Kimsenin annesi de giremez.'],
      ['gonul', 'Kimsenin annesi mi? Benim annem “kimse” değil beyefendi!'],
      ['haluk', 'Sizin anneniz seksen yaşında bir adamı kandırıp kaçırmış hanımefendi. Ben de buna izin vermeyeceğim.'],
      ['haluk', 'Sen de dedeni jandarmaya vermişsin Barış. Hiç değilse bir işe yaradın.', 'k2_sikayet_et'],
      [N, 'Gönül Hala bir adım öne çıkıyor. Sesi sokağın sonuna kadar gidiyor; komşu pencerelerden başlar uzanıyor.']],
      ipucu: 'İki aile aynı şeyi istiyor ama bunu bilmiyor. Bunu kimin söyleyeceği önemli.',
      choices: [
        { t: 'Gönül Hala’nın yanında dur: “Babaanneme ‘kandırmış’ deme Haluk Bey.”', to: 'd0b', set: 'kavga_gonul', guven: { baris: -1, nebahat: +1 } },
        { t: '“Bir dakika! İkiniz de düğün olmasın istiyorsunuz. Neden birbirinize bağırıyorsunuz?”', to: 'd0b', set: 'kavga_ara', guven: { baba: +1, baris: +1 }, adim: 'r4_cunda.kavga' },
        { t: 'Barış’ın kolundan tut, sessizce sokaktan aşağı süzül.', to: 'd0b', set: 'kavga_kac', guven: { baris: +1 } }] },

    d0b: { set: 'sokak', on: ['haluk', 'gonul', 'baris'], lines: [
      [N, 'Gönül Hala sana minnetle bakıyor. Haluk Bey kravatını gevşetip anahtarı cebine koyuyor.', 'kavga_gonul'],
      ['haluk', 'Ailece aynı ağızdan konuşuyorsunuz. Belli.', 'kavga_gonul'],
      [N, 'İkisi birden susuyor. Gönül Hala Haluk Bey’e, Haluk Bey Gönül Hala’ya bakıyor; sanki birbirlerini ilk kez görüyorlar.', 'kavga_ara'],
      ['gonul', 'Siz de mi istemiyorsunuz? Ben de istemiyorum!', 'kavga_ara'],
      ['haluk', 'Ben de! Ben de istemiyorum!', 'kavga_ara'],
      [N, 'Kavga arkanızda sürerken Barış’la köşeyi dönüyorsunuz. Barış gülmemek için dudaklarını ısırıyor.', 'kavga_kac'],
      ['baris', 'Babam on beş dakika daha bağırır, sonra çay ister. Çay içilecek yeri ben bilirim.', 'kavga_kac'],
      ['gonul', 'Bir de Turan Abim destek verdi. Muayene olacak annem. Rapor çıkacak.', 'k3_vasi_destek'],
      [N, 'Haluk Bey bunu duyunca kaşlarını kaldırıyor. “Rapor mu?” diyor. “Sizde de mi?” Gönül Hala’yla ilk kez aynı tarafta duruyorlar.', 'k3_vasi_destek'],
      [N, 'Annen arka koltuktan bir tabak sarma çıkarıp kimseye sormadan Haluk Bey’in eline tutuşturuyor.']],
      next: 'd1' },

    d1: { set: 'kafe', on: ['baris'], lines: [
      [N, 'İskelenin yanındaki kahvede Rıfat Ağabey bardakları yıkıyor. Masaların üstünde martılar, denizden tuz kokusu geliyor.'],
      [N, 'Barış iki çay söylüyor. Bardağını avucunda tutup denize bakıyor; dedesinin otuz iki yıl kullandığı hatta.'],
      ['baris', 'Ben buraya çocukken her yaz gelirdim. Dedem beni sabahın beşinde kaldırır, iskeleye indirirdi.'],
      ['baris', 'Vapuru izlerdik. Hiç binmezdik. Neden hiç binmediğimizi bugün anladım.'],
      [N, 'Rıfat Ağabey çayları bırakıyor ve sana bakıp gülümsüyor. “Nebahat Hanım’ın torunu musun?” diye soruyor. “Burnun aynı.”']],
      ipucu: 'Rıfat Ağabey bir şey biliyor. Ona nasıl yaklaştığın ne kadarını anlatacağını belirler.',
      choices: [
        { t: '“Evet. Babaannemi arıyoruz. Dün buradaydı, değil mi?”', to: 'd1b', set: 'rifat_evet' },
        { t: '“Hayır, ben sadece bir turistim.” Gülümse.', to: 'd1b', set: 'rifat_hayir' },
        { t: '“Babaannemi nereden tanıyorsunuz?”', to: 'd1b', set: 'rifat_sor', guven: { nebahat: +1 } }] },

    d1b: { set: 'kafe', on: ['baris'], lines: [
      [N, 'Rıfat Ağabey elini önlüğüne silip iskeleyi gösteriyor. “Bu sabah oradaydılar” diyor. “Bir saat oturdular, hiç konuşmadılar. Sonra traktör geldi.”', 'rifat_evet'],
      [N, 'Rıfat Ağabey seni tepeden tırnağa süzüyor. “Turist burnu değil o” diyor ve tezgâha dönüyor. Başka bir şey anlatmıyor.', 'rifat_hayir'],
      [N, 'Rıfat Ağabey bir sandalye çekip oturuyor. “1965’te ben on iki yaşındaydım” diyor. “Bu iskelede halat tutardım. O kızı hatırlıyorum.”', 'rifat_sor'],
      [N, '“Lila bir elbisesi vardı. Kaptan halatı attı, kız tuttu. Kimse tutamazdı, o tuttu.” Rıfat Ağabey bunu söyleyip susuyor.', 'rifat_sor'],
      ['baris', 'Traktör mü? Dedem traktörle mi gitti?'],
      [N, 'Rıfat Ağabey cevap vermiyor, sadece başını yeniden iskeleye çeviriyor. Kahvenin kapısında Haluk Bey beliriyor.']],
      next: 'd2' },

    d2: { set: 'kafe', on: ['haluk', 'baris'], lines: [
      [N, 'Haluk Bey çayını iki şekerle içiyor. Kaşığı uzun uzun karıştırıyor; Barış’a değil, sana bakarak konuşuyor.'],
      ['haluk', 'Ben babamı severim. Annem öldüğünde bir yıl onun yanında kaldım. İşi bıraktım, İstanbul’u bıraktım.'],
      ['baris', 'Biliyorum baba.'],
      ['haluk', 'Sen o sırada Dubai uçuşlarındaydın. Bilmezsin.'],
      [N, 'Barış susuyor. Haluk Bey bardağı tabağına bırakıyor; sesi alçalıyor.'],
      ['haluk', 'İki yıl önce bir yatırıma girdim, batırdım. Bankaya borcum var. Bu evi satarsak borç kapanır.'],
      ['haluk', 'Babam evlenirse ev yarı yarıya karısının olur. Satamam. Batarım.'],
      [N, 'Barış babasına ilk kez duyduğu bir şeyi dinler gibi bakıyor. Senin aklına ise feribottaki telefon geliyor: “Ufak bir imza işi.”']],
      ipucu: 'Haluk Bey’in sırrı bir silah olabilir, bir köprü olabilir ya da bir ayna. Ona nasıl karşılık verdiğin Barış’la aranı da belirleyecek.',
      choices: [
        { t: '“Anlıyorum. Ama dedeye söyleseydin belki bir yolunu bulurdu.”', to: 'd2b', set: 'haluk_anla', guven: { baris: +1 } },
        { t: '“Yani babanın mutluluğunu bir banka borcuna mı satıyorsunuz?”', to: 'd2b', set: 'haluk_kars', guven: { baris: -1, nebahat: +1 } },
        { t: '“Benim de bir amcam var. O da tapuları çok sever. Tanıştırayım mı?”', to: 'd2b', set: 'haluk_turan' }] },

    d2b: { set: 'kafe', on: ['haluk', 'baris'], lines: [
      [N, 'Haluk Bey başını kaldırıyor. Kimse ona bunu söylememiş gibi bakıyor.', 'haluk_anla'],
      ['haluk', 'Söyleyemedim. Babama hiçbir şey söyleyemedim. O konuşur, ben dinlerim.', 'haluk_anla'],
      [N, 'Barış babasının omzuna elini koyuyor. Haluk Bey elini çekmiyor.', 'haluk_anla'],
      [N, 'Haluk Bey’in yüzü kızarıyor. Kalkıyor, cebinden para çıkarıp masaya bırakıyor.', 'haluk_kars'],
      ['haluk', 'Siz benim borcumu bilmezsiniz. Kimse bilmez.', 'haluk_kars'],
      [N, 'Barış sana kızgın bir bakış atıyor, sonra babasının arkasından bakıyor. Haluk Bey kapıda duruyor ama çıkmıyor.', 'haluk_kars'],
      [N, 'Haluk Bey önce gülümsüyor, sonra gülümsemesi donuyor. “Tapuları mı?” diyor. “Ne tapusu?”', 'haluk_turan'],
      [N, '“Zeytinlik” diyorsun. “Babaannemin zeytinliği.” Haluk Bey çayını bir dikişte bitiriyor ve bir şey düşünüyor.', 'haluk_turan'],
      [N, 'Tam o sırada telefonun çalıyor. Tanımadığın bir numara, 0266’yla başlıyor.']],
      next: 'd3' },

    d3: { set: 'kafe', on: ['nehir'], soru: 'Nehir’e kimliği getirecek misin?', lines: [
      ['nehir', 'Alo, {ad} mi? Nebahat Hanım’ın torunu? Ben Nehir, Kozluca’nın muhtarı. Bir saniye, traktörü durduruyorum.'],
      [N, 'Arkadaki motor sesi kesiliyor, yerine bir horoz sesi geliyor. Nehir’in sesi genç ama acelesi var.'],
      ['nehir', 'Kısa keseyim. Nebahat Hanım bayramın üçüncü günü Kocazeytin’in altında nikâh kıyacak. Memuru da sandalyeleri de ben ayarladım.'],
      ['nehir', 'Ama kimliği yok. Babanız almış. Bütün kimlikleri torpidoya koyuyormuş, kontrol olursa diye.'],
      [N, 'Doğru. Baban her yolculukta herkesin kimliğini bir plastik dosyaya koyar, torpidoya kilitler. Kırk yıldır bir kez bile çevrilmedi.'],
      ['nehir', 'Kimlik olmadan nikâh yok. Yarın akşama kadar bana getirmeniz lazım. Turan Bey duymadan.'],
      ['nehir', 'Bir de şu var: Turan Bey üç yıldır kooperatifte bir şeyler yapıyor. Ben ziraat mühendisiyim, rakamları okurum. Tutmuyor.'],
      [N, 'Hat bir an sessizleşiyor. Nehir cevabını bekliyor.']],
      ipucu: 'Nehir’e verdiğin cevap babanın torpidosunu ve yarın kimin kime güveneceğini belirler.',
      choices: [
        { t: '“Getireceğim. Bir yolunu bulurum.”', to: 'd3b', set: 'k4_nehir_evet', guven: { nehir: +1, nebahat: +1 }, adim: 'r4_cunda.nehir',
          buyuk: 'Nehir’e babaannenin kimliğini getireceğine söz verdin.' },
        { t: '“Getiririm. Ama önce bana Turan Amca’nın rakamlarını anlatacaksınız.”', to: 'd3b', set: ['k4_nehir_evet', 'nehir_pazarlik'], guven: { nehir: +1 }, adim: 'r4_cunda.nehir',
          buyuk: 'Nehir’e kimliği getirme sözünü bir şarta bağladın: Turan Amca’nın rakamları.' },
        { t: '“Babamın torpidosunu karıştıramam. Bu bizim aile meselemiz.”', to: 'd3b', set: 'k4_nehir_hayir', guven: { nehir: -1, baba: +1 },
          buyuk: 'Nehir’e kimliği getirmeyeceğini söyledin.' }] },

    d3b: { set: 'kafe', on: ['nehir', 'baris'], lines: [
      ['nehir', 'Biliyordum. Nebahat Hanım “O getirir” dedi. Bir de “Kızmaz” dedi.', '!nehir_pazarlik'],
      [N, 'Nehir’in sesinde bir gülümseme var. Arkada traktör yeniden çalışıyor.', 'k4_nehir_evet'],
      ['nehir', 'Pazarlık mı? Peki. Gelince kooperatifin defterini açarım. Ama siz de bana söz vereceksiniz.', 'nehir_pazarlik'],
      ['nehir', 'Anlıyorum. Ama Nebahat Hanım’ın da bir ailesi var: siz. Siz getirmezseniz başkası getirir. Ya da kimse getirmez.', 'k4_nehir_hayir'],
      [N, 'Nehir kısa bir “Hayırlı bayramlar” deyip kapatıyor. Sesi soğumamış ama artık acelesi yok.', 'k4_nehir_hayir'],
      [N, 'Barış sana bakıyor. Konuşmanın yarısını duymuş.'],
      ['baris', 'Muhtar mı? Köyün muhtarı nikâhı mı ayarlamış? Dedem bu kadar plan yapmayı nereden öğrendi?'],
      [N, 'Kahvenin dışında Gönül Hala’nın sesi yükseliyor. Telefonla konuşuyor ve senin adını söylüyor.']],
      next: 'd4' },

    d4: { set: 'sokak', on: ['gonul', 'haluk', 'baba', 'efe'], soru: 'Gönül Hala’nın Turan Amca’yı aramasına izin verecek misin?', lines: [
      [N, 'Gönül Hala telefonu kulağından indirmiş, ekranında Turan Amca’nın numarası açık bekliyor. Yanında Haluk Bey var.'],
      ['gonul', 'Efe’nin yayınına bir yorum gelmiş. Nikâh Kozluca’daymış! Kocazeytin’in altında! Abimi arıyorum, o durdurur.'],
      ['haluk', 'Arayın. Köyün en büyüğü o değil mi? Bir laf etsin.'],
      [N, 'Baban duvara yaslanmış, bir şey demiyor. Turan onun abisi; kırk yıldır her bayram sırtını sıvazlayan adam.'],
      [N, 'Turan Amca bunu öğrenirse yarın köyün girişinde sizi bekler. Öğrenmezse babaannen köye habersiz girer.'],
      ['gonul', 'Ne bakıyorsun bana? Ararım. Annemi ben korurum.']],
      ipucu: 'Turan Amca bir şeyi ne kadar erken öğrenirse o kadar iyi hazırlanır.',
      choices: [
        { t: 'Telefonu nazikçe elinden al: “Hala, şimdi değil. Önce babaannemle konuşalım.”', to: 'd4b', set: 'k4_turan_engel', guven: { nebahat: +1 }, adim: 'r4_cunda.turan',
          buyuk: 'Gönül Hala’nın Turan Amca’ya haber vermesine engel oldun.' },
        { t: 'Bırak arasın. Turan Amca da babaannemin oğlu.', to: 'd4b', set: 'k4_turan_birak', guven: { baba: +1, vasi: +1 },
          buyuk: 'Turan Amca nikâhı senin göz yumduğun bir telefonla öğrendi.' }] },

    d4b: { set: 'sokak', on: ['gonul', 'haluk', 'efe'], lines: [
      [N, 'Gönül Hala telefonu bırakıyor ama elinden değil; avucunda sıkıyor. Bir an seninle göz göze geliyor.', 'k4_turan_engel'],
      ['gonul', 'Peki. Bir gece. Bir gece bekliyorum. Sonra ararım.', 'k4_turan_engel'],
      [N, 'Haluk Bey omuz silkiyor. “Sizin aile” diyor. “Siz bilirsiniz.”', 'k4_turan_engel'],
      [N, 'Gönül Hala numaraya basıyor. Telefon iki kez çalıyor ve Turan Amca açıyor; sesi hoparlörsüz bile duyuluyor.', 'k4_turan_birak'],
      ['turan', 'Kocazeytin mi? Benim tarlamın dibinde mi? Merak etmeyin. Ben bir hazırlık yaparım. Doktor Sinan da hazır.', 'k4_turan_birak'],
      [N, 'Gönül Hala telefonu kapatıp derin bir nefes alıyor. Haluk Bey memnun görünüyor. Baban duvardan ayrılıp uzaklaşıyor.', 'k4_turan_birak'],
      [N, 'Efe bütün bunları bir köşeden izliyor. Telefonu elinde, ama ekranı kapalı. Göz göze gelince başını eğiyor.']],
      next: 'd4c' },

    d4c: { set: 'sokak', on: ['efe'], lines: [
      [N, 'Efe seni bir kenara çekiyor. Begonvillerin altında, kimsenin duymayacağı bir yerde duruyor.'],
      ['efe', 'Sana bir şey söyleyeceğim. Kimseye deme. Özellikle anneme.'],
      ['efe', 'Kenan_1975 benim babam. İki yıldır görmedim. Yayınları izliyor. Her gün. Hiç yazmıyor ama izliyor.'],
      ['efe', 'Dün bir tost fotoğrafı attı. “Ben de arıyorum” yazmış. Babaannemi mi, beni mi, bilmiyorum.'],
      [N, 'Efe bunu yayında olmayan bir sesle söylüyor. Gözleri kızarmış ama ağlamıyor.'],
      [N, 'Dün o fotoğrafı sen de görmüştün. Efe’nin hızlıca kaydırdığı fotoğraf.', 'g2_kenan']],
      ipucu: 'Efe sana bir sır verdi. Ne yaparsan yap, onu taşıyan tek kişi artık o değil.',
      choices: [
        { t: '“Kimseye söylemem. Ama babana bir gün sen yaz. Bir kelime bile olsa.”', to: 'd4d', set: 'efe_baba_yaz', guven: { efe: +2 }, adim: 'r4_yan.efe' },
        { t: '“Annene söylemelisin Efe. Bunu tek başına taşıma.”', to: 'd4d', set: 'efe_anneye', guven: { efe: -1 } },
        { t: 'Bir şey deme. Koluna girip birlikte sarma tabağına yürü.', to: 'd4d', set: 'efe_sessiz', guven: { efe: +1 }, adim: 'r4_yan.efe' }] },

    d4d: { set: 'sokak', on: ['efe', 'baris'], lines: [
      ['efe', 'Bir kelime. Belki. Bayram diye.', 'efe_baba_yaz'],
      [N, 'Efe telefonunu açıp bir mesaj kutusuna bakıyor. Yazmıyor ama kutuyu da kapatmıyor.', 'efe_baba_yaz'],
      ['efe', 'Annem duyarsa iki gün ağlar, sonra Saniye Teyze’yi arar. Sonra babamı arar ve bağırır. Ben istemiyorum.', 'efe_anneye'],
      [N, 'Efe telefonunu cebine koyuyor ve senden bir adım uzaklaşıyor.', 'efe_anneye'],
      [N, 'Efe bir şey demiyor. Annenin tabağından bir sarma alıp ağzına atıyor ve bütün gün ilk kez gülümsüyor.', 'efe_sessiz'],
      [N, 'Barış yanınıza geliyor. Haluk Bey sonunda anahtarı çıkarmış; Gönül Hala’yla birlikte kapının önünde duruyor.'],
      ['baris', 'Babam “Bir gece” diyor. “Bir gece evde kalın. Sabah herkes yoluna.” Annenin sarması işe yaradı.']],
      next: 'd4e' },

    d4e: { set: 'ev', on: ['anne', 'gonul', 'haluk'], lines: [
      [N, 'Kaptanın evi içeriden serin. Duvarlarda vapur fotoğrafları, rafta küçük bir vapur maketi, pencerelerde tül perdeler var.'],
      [N, 'Annen beş dakika içinde mutfağı ele geçiriyor. Haluk Bey’in buzdolabında yalnızca bir şişe su ve iki limon bulmuş.'],
      ['anne', 'Bu adam ne yiyor? Böyle mi yaşanır? Haluk Bey, oturun, size bir tabak hazırlıyorum.'],
      ['haluk', 'Ben aç değilim hanımefendi.'],
      [N, 'Haluk Bey üç dakika sonra masada, önünde bir tabak sarmayla oturuyor. Dördüncüyü yerken gözlerini kapatıyor.'],
      ['gonul', 'Annem bu sarmanın tarifini kırk yıl kimseye vermedi. Bir tek gelinine verdi.'],
      [N, 'Mutfaktan çıkarken telefonun titriyor. Babaannen yazıyor; bugün ne noktalama var ne ünlem.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Belli belli.', y: 1, ifade: 'kahkaha', cevap: 'Ne belli? Hiçbir şey belli değil.' }, { t: '(gülümse)', y: 0 }] }],
      next: 'g4sohbet' },

    g4sohbet: { set: 'ev', lines: [
      [N, 'Babaannen yoldan yazıyor. Arkada bir traktör sesi var gibi.']],
      ipucu: 'Babaannen kötü haberi sevmez ama yalanı hiç sevmez. Ona ne verirsen yarın köye o moralle girer.',
      oyun: { tur: 'sohbet', kim: 'nebahat', soru: 'Babaannen yoldan yazıyor.', akis: [
        ['nebahat', 'ben iyiyim. hüsnü traktör sürüyo ben arkada üzüm yiyorum'],
        ['nebahat', 'kimliği getirecek misin'],
        { secenek: [
          { t: 'Getireceğim babaanne. Bir yolunu bulacağım.', y: 1, cevap: [['nebahat', 'bilirim. sen babanın torpidosunu benden iyi bilirsin']] },
          { t: 'Babaanne, neredesiniz tam olarak?', y: 0, cevap: [['nebahat', 'söylemem. turan duyar. telefonların gözü var']] },
          { t: 'Babaanne, bu çok çılgınca.', y: -1, cevap: [['nebahat', 'seksen yaşında çılgınlık yapmayacağım da ne zaman yapacağım']] }] },
        ['nebahat', 'haluk geldi mi. hüsnü oğlundan korkuyor. ben korkmuyorum'],
        { secenek: [
          { t: 'Haluk Bey annemin sarmasını yedi. Yumuşadı.', y: 1, sonuc: 'soz', cevap: [['nebahat', 'o sarmayla savaş biter. annene selam söyle']] },
          { t: 'Haluk Bey evi satacakmış. Borcu var.', y: -1, sonuc: 'kus', cevap: [['nebahat', 'hüsnüye söylemeyeceğim. bu gece değil']] }] }],
        sonucMetni: { soz: 'Babaannen bir üzüm salkımı fotoğrafı atıyor. Arkada bir traktör tekerleği.', kus: 'Babaannen çevrimdışı. Traktör sesi kesilmiş olmalı.' } },
      choices: [
        { t: 'Babaannene moral verdin.', to: 'd5', sonuc: 'soz', set: 'g4_babaanne_soz', guven: { nebahat: +1 }, adim: 'r4_yan.babaanne' },
        { t: 'Babaannene kötü haberi verdin.', to: 'd5', set: 'g4_babaanne_kus', adim: 'r4_yan.babaanne' }] },

    d5: { set: 'iskele', mood: 'safak', on: ['baris'], lines: [
      [N, 'Akşamüstü Barış seni iskelenin ucuna götürüyor. Güneş Ayvalık’ın arkasına doğru iniyor; deniz turuncudan mora dönüyor.'],
      [N, 'Barış ayaklarını iskeleden sarkıtıyor. Cebinden bir şey çıkarıyor: dedesinin kaptan rozeti, kenarı paslanmış.'],
      ['baris', 'Bunu evde, çekmecede buldum. Dedem rozetini hep cebinde taşırdı. Bu sefer bırakmış. Eski hayatını burada bırakmış.'],
      ['baris', 'Ben hiçbir yerde kalmadım biliyor musun? On iki yıldır uçuyorum. Her gece başka bir otel.'],
      ['baris', 'Dedem “Her kaptanın bir limanı olur” derdi. Benim limanım yok. Seninki ne?'],
      [N, 'Barış sana bakıyor. Yüzünde gün batımının son ışığı var, sorusunun cevabını gerçekten bekliyor.']],
      ipucu: 'Barış bir soru sordu ama aslında bir kapı açtı. O kapıdan nasıl geçtiğin aranızdaki mesafeyi değiştirir.',
      choices: [
        { t: '“Limanım şu an bu iskele galiba. Yanında.”', to: 'd5b', set: 'gunbatimi_flort', guven: { baris: +2 } },
        { t: '“Benim limanım bir minibüs. Adı Bozkurt. Halısı bile var.”', to: 'd5b', set: 'gunbatimi_dost', guven: { baris: +1 } },
        { t: 'Telefonuna bak. Nehir yazmış: “Yarın akşam kooperatifin önünde bekliyorum.”', to: 'd5b', set: 'gunbatimi_yalniz', guven: { baris: -1, nehir: +1 } }] },

    d5b: { set: 'iskele', mood: 'safak', on: ['baris'], lines: [
      [N, 'Barış bir an susuyor. Sonra gülümsüyor; uçakta gülümsediği gibi değil, gerçekten.', 'gunbatimi_flort'],
      ['baris', 'Bu iskele çok eski. Tahtaları çürük. Ama tutuyor işte.', 'gunbatimi_flort'],
      [N, 'Rozeti avucuna bırakıyor ve elini senin elinin üstünde bir saniye fazla tutuyor.', 'gunbatimi_flort'],
      [N, 'Barış kahkahayı basıyor. Martılar havalanıyor.', 'gunbatimi_dost'],
      ['baris', 'Halılı bir liman. Bunu not alacağım. Bir gün ben de bir halı alacağım.', 'gunbatimi_dost'],
      [N, 'Barış omuz silkip denize dönüyor. Rozeti yeniden cebine koyuyor. “İyi” diyor. “Birinin limanı belli olsun.”', 'gunbatimi_yalniz'],
      [N, 'Gece iniyor. Eve dönerken arka sokakta iki sigara ucu parlıyor.']],
      next: 'd5c' },

    d5c: { set: 'sokak', mood: 'gece', on: ['gonul', 'haluk'], lines: [
      [N, 'Gönül Hala ile Haluk Bey evin önündeki taş basamakta yan yana oturmuş. Aralarında annenin sarma tabağı var.'],
      ['gonul', 'Ben de boşandım. On iki yıl oldu. Hâlâ bayramlarda arıyor, “Efe’yi öp” diyor. Öpmüyorum.'],
      ['haluk', 'Benimki Almanya’da. Arıyor mu? Aramıyor. İyi ki aramıyor.'],
      [N, 'Gönül Hala bir sarma alıp Haluk Bey’e uzatıyor. Haluk Bey alıyor, teşekkür etmeden yiyor.'],
      ['gonul', 'Siz de mi kızıyorsunuz babanıza? Yaşlı adam âşık olmuş diye?'],
      ['haluk', 'Kızmıyorum. Kıskanıyorum galiba. Ben hiç böyle kaçmadım.'],
      [N, 'İkisi de seni görmüyor. Gönül Hala gülüyor; bu bayram ilk kez sesini yükseltmeden gülüyor.']],
      ipucu: 'İki kızgın insan aynı basamakta oturuyor. Araya girersen bir şey değişir, girmezsen başka bir şey.',
      choices: [
        { t: 'Sessizce geri çekil. Onları rahat bırak.', to: 'd5d', set: 'gonul_haluk_yalniz' },
        { t: 'Yanlarına otur: “Bir sarma da bana.”', to: 'd5d', set: 'gonul_haluk_otur', guven: { baris: +1 } },
        { t: 'Telefonunu çıkarıp bu anın fotoğrafını çek. Efe’ye atarsın.', to: 'd5d', set: 'gonul_haluk_foto', guven: { efe: +1 } }] },

    d5d: { set: 'sokak', mood: 'gece', on: ['gonul', 'haluk'], lines: [
      [N, 'Köşeyi dönüp kahveye doğru yürüyorsun. Arkandan ikisinin kahkahası geliyor.', 'gonul_haluk_yalniz'],
      [N, 'Gönül Hala kayarak sana yer açıyor. Haluk Bey sarma tabağını önüne itiyor. Üçünüz bir süre hiç konuşmadan yiyorsunuz.', 'gonul_haluk_otur'],
      ['haluk', 'Sizin ailede herkes böyle. Kim gelse eline bir sarma tutuşturuyorsunuz.', 'gonul_haluk_otur'],
      [N, 'Flaş patlıyor. İkisi birden dönüp sana bakıyor. Gönül Hala “Sil onu!” diye bağırıyor ama gülerek.', 'gonul_haluk_foto'],
      [N, 'Efe’ye atıyorsun. Cevap hemen geliyor: “ANNEM GÜLÜYOR MU? Bu fotoğraf tarihe geçer.”', 'gonul_haluk_foto'],
      [N, 'Kahveden ses geliyor; Efe’nin yayını yine açık ve baban birine “Ben yendim!” diye bağırıyor.']],
      next: 'd6' },

    d6: { set: 'kafe', mood: 'gece', on: ['haluk', 'baba', 'gonul', 'efe'], soru: 'Efe’nin yayınındaki yorumu ne yapacaksın?', lines: [
      [N, 'Gece Rıfat Ağabey’in kahvesinde iki aile aynı masada oturuyor. Baban ile Haluk Bey tavla oynuyor, kimse kazanmıyor.'],
      [N, 'Efe masanın ucunda yayın açmış. Yorumlar akıyor; biri dikkatini çekiyor: “Muhtar bugün Kocazeytin’in altına sandalye diziyordu. Düğün mü var?”'],
      [N, 'Yorum beğeni topluyor. Köyde herkes bu yayını izliyor; Turan Amca da.'],
      [N, 'Turan Amca zaten biliyor. Ama yorumu köyün yarısı da görecek.', 'k4_turan_birak'],
      [N, 'Gönül Hala dönüp telefonuna bakmadan önce bu yorumu silmek için birkaç saniyen var.']],
      ipucu: 'Bir yorum silmek kolay. Ama yayında herkes neyin silindiğini merak eder.',
      sure: 8,
      choices: [
        { t: '“Sil Efe. Hemen. Kimse görmeden.”', to: 'd6b', set: 'yorum_sil', guven: { efe: +1, nebahat: +1 }, adim: 'r4_cunda.yorum' },
        { t: 'Bırak. Bu kadar yorumun arasında kimse görmez.', to: 'd6b', set: 'yorum_kalsin', varsayilan: true }] },

    d6b: { set: 'kafe', mood: 'gece', on: ['efe', 'gonul', 'haluk'], lines: [
      [N, 'Efe parmağını yorumun üstüne basıp siliyor. Sonra yayında “Teknik bir sorun” deyip kamerayı denize çeviriyor.', 'yorum_sil'],
      ['efe', 'Bu da benim ilk sansürüm. Gurur duyuyorum.', 'yorum_sil'],
      [N, 'Yorum kalıyor. Bir dakika sonra altına bir cevap düşüyor: “Kocazeytin’in altında Nebahat Hanım’ın nikâhı var. Bayramın üçüncü günü.”', 'yorum_kalsin'],
      [N, 'Gönül Hala telefonuna bakıp yüzünü buruşturuyor. Herkes artık biliyor.', 'yorum_kalsin'],
      [N, 'Haluk Bey tavlayı kapatıp kalkıyor. “Ben yatıyorum” diyor. “Siz de yatın. Sabah herkes kendi yoluna.”'],
      [N, 'Baban zarları avucunda tutuyor. Sana bakıyor ve bir şey sormak istiyor gibi.']],
      next: 'd6c' },

    d6c: { set: 'kafe', mood: 'gece', on: ['baba', 'haluk'], lines: [
      [N, 'Haluk Bey kapıda durup geri dönüyor. Babanın karşısına, tavlanın başına yeniden oturuyor.'],
      ['haluk', 'Bir el daha. Ama bu sefer konuşarak.'],
      ['baba', 'Konuşacak ne var? Annem sizin babanızı kaçırdı. Ya da sizin babanız annemi. Hâlâ anlamadım.'],
      ['haluk', 'İkisi birbirini kaçırdı. Biz de arkalarından koşuyoruz. İki aptal oğul.'],
      [N, 'Baban zarı atıyor ve ilk kez gülüyor. Haluk Bey de gülüyor. Rıfat Ağabey ikisine de birer çay daha koyuyor.'],
      ['baba', 'Annem bu adamı elli dokuz yıl beklemiş. Ben bunu nasıl bilmedim?']],
      ipucu: 'İki oğul aynı masada. Söyleyeceğin bir şey, babanın yarın yolda sana ne soracağını değiştirebilir.',
      choices: [
        { t: '“Sormadığın için baba. Sorarsan anlatır.”', to: 'd6d', set: 'baba_sor_ogut', guven: { baba: +1 } },
        { t: '“Bu gece onu bilmen yeter baba. Gerisini yolda konuşuruz.”', to: 'd6d', set: 'baba_yolda' },
        { t: 'Bir şey deme. Babanın omzuna dokunup odana çık.', to: 'd6d', set: 'baba_omuz', guven: { baba: +1 } }] },

    d6d: { set: 'kafe', mood: 'gece', on: ['baba', 'haluk'], lines: [
      [N, 'Baban başını sallıyor. “Sorarım” diyor. “Yarın sorarım.” Sonra zarları bir kez daha atıyor.', 'baba_sor_ogut'],
      [N, 'Baban sana bakıyor. “Yolda” diyor. “Tamam. Uzun bir yol.”', 'baba_yolda'],
      [N, 'Baban elini omzundaki elinin üstüne koyuyor. Bir saniye. Sonra pulları toplamaya dönüyor.', 'baba_omuz'],
      [N, 'Haluk Bey sana bakıyor. “Bizim evde bir oda boş” diyor. “Babamın odası. Orada yatın. Kimse kızmaz.”']],
      next: 'g4ara' },

    g4ara: { set: 'ev', mood: 'gece', lines: [
      [N, 'Gece herkes bir odaya dağılıyor. Sana kaptanın odası düşüyor ama uyuyamıyorsun; su içmek için mutfağa iniyorsun.'],
      [N, 'Ev uyuyor. Elli dokuz yıllık bir hikâyenin bir parçası bu duvarlarda olmalı.']],
      ipucu: 'Bir denizci hatırasını duvara asar. Bir âşığın hatırası ise başının üstünde durur.',
      oyun: { tur: 'ara', soru: 'Baban gelmeden kaptanın mutfağına bak.', gerek: 2, hak: 2, noktalar: [
        { yer: 'perde', ad: 'Tuğla duvar', t: 'Tuğlaların arasına iğneyle kuru bir papatya tutturulmuş. Sapındaki etikette “14 Mart” yazıyor, yıl yok.' },
        { yer: 'balkon_kapi', ad: 'Davlumbaz', t: 'Davlumbazın kancasında bir kaptan şapkası asılı. Astarın altında lila bir hırka düğmesi var.' },
        { yer: 'korkuluk', ad: 'Asılı spatula', bos: true, t: 'Duvardaki çubukta bir spatula ile iki tutacak asılı. Kaptan yemek yapmıyor belli; hepsinin etiketi hâlâ üstünde.' },
        { yer: 'gunes', ad: 'Ocaktaki tencere', bos: true, t: 'Tencerenin içinde vapur maketinden düşmüş minicik bir can simidi var. Yemek yok.' },
        { yer: 'hali', ad: 'Mutfak adası', bos: true, t: 'Adanın üstünde bir tavla zarı buluyorsun. Altı gelmiş. Babaannen tavlada hile yapmaz, ama zar saklar mı?' }],
        sonucMetni: { tamam: 'Papatyayı duvarda, düğmeyi şapkada bırakıyorsun. Kapı çalıyor.', eksik: 'Kapı çalıyor. Mutfak hâlâ sırrını saklıyor.' } },
      choices: [
        { t: 'Kaptanın mutfağında elli dokuz yılın izini buldun.', to: 'd7', sonuc: 'tamam', set: 'g4_papatya', adim: 'r4_cunda.oda' },
        { t: 'Mutfakta bir şey bulamadın.', to: 'd7', set: 'g4_papatya_yok' }] },

    d7: { set: 'ev', mood: 'gece', on: ['baba'], son: true, lines: [
      [N, 'Kapıda baban duruyor, pijamasının üstüne hırkasını almış. Elinde Bozkurt’un anahtarı var.'],
      [N, 'Babanın gözü duvardaki papatyaya kayıyor. Bir şey demeden bakıyor, sonra gözünü kaçırıyor.', 'g4_papatya'],
      ['baba', 'Annem bu eve hiç gelmedi, değil mi? Ama bu evin her yerinde annem var.', 'g4_papatya'],
      ['baba', 'Uyuyamadım. Bu evde herkes horluyor.', 'g4_papatya_yok'],
      ['baba', 'Yarın Kozluca’ya ikimiz gideceğiz. Bozkurt’la. Diğerleri arkamızdan gelsin.'],
      [N, 'Torpidonun anahtarı babanın anahtarlığında, Bozkurt’un anahtarının yanında asılı. Baban bunu biliyor gibi; anahtarlığı avucunda sıkıyor.'],
      ['baba', 'Yolda bir şey konuşacağız. Yıllardır sana sormadığım bir şey.'],
      [N, 'Nehir’e söz verdin. Kimlik o torpidoda, anahtar babanın avucunda.', 'k4_nehir_evet']],
      gelecek: 'Kozluca yolunda babanla baş başa kalıyorsun; torpido kilitli, anahtar onun cebinde ve sana yıllardır sormadığı bir şey var.' }
  }
};
