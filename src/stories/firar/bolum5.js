import { N } from '../_ortak.js';

// Babaanne Firarda · Bölüm 5: "Torpidodaki Kimlik"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FIRAR_KANON.md
// Arife sabahı Cunda'dan Kozluca'ya: babanla baş başa yol, "Mutlu musun?", benzinlikte torpido, köy girişi, kooperatif defteri,
// Turan Amca'nın sofrası ve "vekil benim".
// Mekânlar: ev (Cunda, Turan'ın evi gece), sokak (yol, benzinlik, köy), kafe (kooperatif).
// Büyük kararlar: k5_is_itiraf / k5_is_sakla (e1), k5_kimlik_al / k5_kimlik_sor / k5_kimlik_birak (e2; sor -> baba_verdi ya da kimlik_babada).
// Sonraki bölümlerin okuduğu küçük bayraklar: baba_verdi, kimlik_babada, defter_foto, defter_kopya, nehir_yakin, turan_soru, g5_efe_yazdi, g5_iz_kaldi.

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Nehir’e babaannenin kimliğini getireceğine söz verdin.', 'k4_nehir_evet'],
    ['Nehir’e kimliği getirmeyeceğini söyledin.', 'k4_nehir_hayir'],
    ['Gönül Hala’nın Turan Amca’yı aramasına engel oldun.', 'k4_turan_engel'],
    ['Gönül Hala Turan Amca’yı aradı. Turan Amca nikâhı biliyor.', 'k4_turan_birak'],
    ['Efe sana babasının kim olduğunu söyledi.', 'efe_baba_yaz'],
    ['Nikâh Kozluca’da, Kocazeytin’in altında. Babaannenin kimliği babanın torpidosunda.']],
  gorevler: [
    { id: 'r5_kimlik', ad: 'Torpidodaki kimlik', alt: 'Nikâh için kimlik lazım. Kimlik torpidoda, anahtar babanda.',
      adimlar: [{ id: 'is', ad: 'Babana bir şey söyle' }, { id: 'kimlik', ad: 'Kimliği köye götür' }, { id: 'iz', ad: 'Nikâhın izlerini gizle' }, { id: 'defter', ad: 'Kooperatif defterini gör' }], gerek: 3,
      odul: { guven: { baba: +1 }, not: 'Baban sana daha çok güveniyor · ipucu: zeytinliğin parası başka bir hesaba akıyor.' } }],
  nodes: {
    g5soguk: { set: 'sokak', soguk: true, lines: [
      [N, 'Bir köy yolunun ortasında halay çekiliyor. Elli kişi, davul, zurna; mendiller havada.'],
      [N, 'Halayın başında bıyıklı bir emekli gümrük memuru var. Elinde pembe oyalı bir mendil sallıyor; kırk yıldır ilk kez oynuyor.'],
      [N, 'Bu halaydan önce bir torpido açılacak ya da hiç açılmayacak.']],
      next: 'e0' },

    e0: { set: 'ev', bolum: 'Bölüm 5 · Torpidodaki Kimlik', on: ['haluk', 'baris', 'baba'], lines: [
      [N, 'Arifeden bir gün önce, sabah. Cunda’daki evin önünde iki araba bekliyor: Bozkurt ve Haluk Bey’in Ayvalık’tan kiraladığı gri Mercedes.'],
      [N, 'Gönül Hala, Efe ve annen Mercedes’e biniyor. Haluk Bey direksiyonda; dün geceden beri annenin sarmasından başka bir şey yememiş.'],
      ['haluk', 'Kozluca’ya ben de geliyorum. Babamın nikâhına bakmadan gitmem. Durdurabilirsem de durdururum.'],
      [N, 'Gönül Hala dün gece Turan Amca’yla iki kez telefonda konuştu. Sabah kahvaltıda yüzü asık; kimseye bakmıyor.', 'k4_turan_birak'],
      [N, 'Gönül Hala bütün gece telefonunu elinde tuttu ama Turan Amca’yı aramadı. Sabah gözleri kızarık, sana kısa bir “Günaydın” diyor.', 'k4_turan_engel'],
      [N, 'Barış kendi arabasının anahtarını elinde çeviriyor. Dedesi arabayı burada bırakmış; anahtar paspasın altındaymış.'],
      ['baris', 'Ben kendi arabamla gelirim. Ya da… Bozkurt’ta yer var mı?'],
      [N, 'Baban Bozkurt’un yolcu koltuğunda. Anahtarlığı avucunda, torpidonun küçük anahtarı da yanında asılı.']],
      ipucu: 'Barış’ın bugün kiminle yola çıktığı, kiminle konuşacağını da belirler.',
      choices: [
        { t: '“Barış, Bozkurt’ta yer var. Gel.”', to: 'e0b', set: 'baris_bozkurt', guven: { baris: +1 } },
        { t: '“Barış, babanla git. Konuşmanız lazım. Yol uzun.”', to: 'e0b', set: 'baris_babasi', guven: { baris: +1, baba: +1 } },
        { t: '“Kendi arabanla gel, arkamızdan. Biz babamla konuşacağız.”', to: 'e0b', set: 'baris_kendi', guven: { baba: +1 } }] },

    e0b: { set: 'sokak', on: ['baris', 'baba', 'haluk'], lines: [
      [N, 'Barış valizini Bozkurt’un arkasına atıyor ama oturur oturmaz uyuyor; yol boyunca halının üstünde horluyor.', 'baris_bozkurt'],
      ['baba', 'Tabii. Dedesi gibi. Bu aile de horluyor.', 'baris_bozkurt'],
      [N, 'Barış Mercedes’in ön koltuğuna oturuyor. Haluk Bey oğluna bakıyor, bir şey demiyor, radyoyu kısıyor.', 'baris_babasi'],
      [N, 'Barış kendi arabasına biniyor ve dikiz aynasında Bozkurt’u takip ediyor. Arada bir selektör yapıyor.', 'baris_kendi'],
      [N, 'Cunda köprüsünü geçiyorsunuz. Baban önce cama, sonra sana dönüyor.'],
      ['baba', 'Eskiden bu yolda babam kullanırdı, ben de senin yerinde otururdum. Hiç konuşmazdık.']],
      next: 'e1' },

    e1: { set: 'sokak', on: ['baba'], soru: 'Babana gerçekten nasıl olduğunu söyleyecek misin?', lines: [
      [N, 'Zeytinlikler arasında kıvrılan yol boş. Baban bir süre camdan dışarı bakıyor, sonra boğazını temizliyor.'],
      ['baba', 'Annen geçen ay telefonda dedi ki “Bu çocuk mutlu değil, Necati.” Ben de dedim ki “Çalışıyor, maaşı iyi, ne mutsuzluğu?”'],
      ['baba', 'Bunca yıl sana bir şey sormadım. Babam da bana sormazdı. Şimdi soruyorum. Mutlu musun?'],
      [N, 'Taslaklar klasöründe üç aydır bir istifa mektubu bekliyor. Kimse bilmiyor; baban hiç bilmiyor.'],
      [N, 'Baban yüzünü yola çevirip bekliyor. Bıyığını sıvazlıyor; sıvazlamaya devam ediyor.']],
      ipucu: 'Baban ilk kez sordu. Ona ne söylersen, köyde de, köyden sonra da arkanda duracak.',
      choices: [
        { t: '“Değilim baba. İşten ayrılmak istiyorum. Mektubu yazdım bile.”', to: 'e1b', set: 'k5_is_itiraf', guven: { baba: +2, kacis: +1 }, adim: 'r5_kimlik.is',
          buyuk: 'Babana işten ayrılmak istediğini söyledin.' },
        { t: '“İyiyim baba. Gerçekten.”', to: 'e1b', set: 'k5_is_sakla',
          buyuk: 'Babana iyi olduğunu söyledin. İstifa mektubu taslaklarda kaldı.' },
        { t: '“Önce sen söyle baba. Sen mutlu musun?”', to: 'e1b', set: ['k5_is_sakla', 'is_baba'], guven: { baba: +1 }, adim: 'r5_kimlik.is',
          buyuk: 'Babana soruyu geri sordun. Kendi cevabını vermedin.' }] },

    e1b: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Baban bir şey demiyor. Bir dakika geçiyor, sonra iki. Sonra elini uzatıp dizine iki kez vuruyor.', 'k5_is_itiraf'],
      ['baba', 'Ben gümrükte otuz iki yıl durdum. İlk on yılda istifa mektubu yazdım. Annen buldu, yırttı.', 'k5_is_itiraf'],
      ['baba', 'Sen yırtma. Gönder. Ama gönderdikten sonra bana söyle, ben de annene söylerim. Ondan korkma, benden kork.', 'k5_is_itiraf'],
      ['baba', 'İyi. İyiysen iyi.', '!is_baba'],
      [N, 'Baban “iyi” kelimesini iki kez söylüyor ama ikisinde de sana bakmıyor. Sonra radyoyu açıyor.', '!is_baba'],
      [N, 'Baban gülüyor. Uzun zamandır gülmediği bir gülüş bu, hırıltılı.', 'is_baba'],
      ['baba', 'Ben mi? Annem yetmiş dokuz yaşında evleniyor, ehliyetim yok, abim bir şeyler çeviriyor. Çok mutluyum.', 'is_baba'],
      ['baba', 'Ama sen yanımdasın. O iyi.', 'is_baba'],
      [N, 'Baban bir süre yolu izliyor. Sonra bir soru daha soruyor; bugün sorular kolay çıkıyor ağzından.']],
      next: 'e1c' },

    e1c: { set: 'sokak', on: ['baba'], lines: [
      ['baba', 'Bu kaptan nasıl biri? Sen gördün. Ben bir kere, karanlıkta gördüm.', 'gece_baba'],
      ['baba', 'Bu kaptan nasıl biri? Sen gördün. Ben görmedim.', '!gece_baba'],
      [N, 'Baban sorarken camdan dışarı bakıyor. Cevabı yüzünde görmek istemiyor.'],
      ['baba', 'Babam öldüğünde annem otuz yedi yaşındaydı. Ben on yedi. Annem dikiş makinesinin başına oturdu, bir daha kalkmadı.'],
      ['baba', 'Kırk yıl. Kimseye bakmadı. Ben de bakmasın istedim galiba. Bencilce.'],
      [N, 'Bunu söyledikten sonra torpidoya dokunuyor; kapağın kapalı olduğundan emin olmak ister gibi.']],
      ipucu: 'Baban Hüsnü’yü senin gözünle görecek. Ona nasıl anlattığın, yarın kaptanın elini sıkıp sıkmayacağını belirler.',
      choices: [
        { t: '“İyi biri baba. Yavaş konuşuyor, fıkraları kötü ama babaanneme bakışı başka.”', to: 'e1d', set: 'kaptan_iyi', guven: { baba: +1 } },
        { t: '“Tavlada hile yapmıyor. Kaybedince gülüyor. Bence bu yeter.”', to: 'e1d', set: 'kaptan_tavla' },
        { t: '“Bilmiyorum baba. Kendin tanı. Ben sana söylersem inanmazsın.”', to: 'e1d', set: 'kaptan_tani', guven: { baba: -1, nebahat: +1 } }] },

    e1d: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Baban başını sallıyor. “Bakışı başka” diye tekrarlıyor kendi kendine. “Babam da öyle bakardı.”', 'kaptan_iyi'],
      ['baba', 'Kaybedince gülen adam. Ben kaybedince üç gün konuşmam. Annem bilir.', 'kaptan_tavla'],
      ['baba', 'Haklısın. İnanmazdım. Kendim tanırım. Yarın.', 'kaptan_tani'],
      [N, 'Baban başını cama yaslıyor. Birkaç dakika sonra gözleri kapanıyor. Telefonun titriyor; Efe, önden giden Mercedes’ten yazıyor.']],
      next: 'g5sohbet' },

    g5sohbet: { set: 'sokak', lines: [
      [N, 'Efe yazıyor. Mercedes yüz metre önde, arka camında Efe’nin kapüşonu görünüyor.']],
      ipucu: 'Efe herkesi çeker ama kendini çekmez. Ona bir kelime cesaret vermek, yayından çok şey değiştirir.',
      oyun: { tur: 'sohbet', kim: 'efe', soru: 'Efe öndeki arabadan yazıyor.', akis: [
        ['efe', 'acil durum'],
        ['efe', 'annem haluk beyle aynı şarkıyı söylüyor. ikisi de yanlış söylüyor'],
        ['efe', 'annem klima açıkken camı açtı. haluk bey bir şey demedi. DEMEDİ'],
        { secenek: [
          { t: 'Bırak söylesinler. Bayram.', y: 1, cevap: [['efe', 'tamam ama çekiyorum. arşiv için']] },
          { t: 'Haluk Bey cama ses etmedi mi? Aşk bu.', y: 0, cevap: [['efe', 'bunu bana yazma. midem bulandı']] },
          { t: 'Yayına mı veriyorsun bunu?', y: -1, cevap: [['efe', 'hayır. bunu sadece sen görüyorsun. yemin']] }] },
        ['efe', 'bir şey daha. babam yine yazdı. bayramın kutlu olsun oğlum dedi'],
        ['efe', 'cevap yazayım mı'],
        { secenek: [
          { t: 'Yaz. Bir kelime yeter.', y: 1, sonuc: 'yaz', cevap: [['efe', 'yazdım. sağ ol dedim. iki kelime oldu']] },
          { t: 'Bayramdan sonra yaz. Acele etme.', y: -1, sonuc: 'bekle', cevap: [['efe', 'tamam. bekliyorum. hep bekliyorum zaten']] }] }],
        sonucMetni: { yaz: 'Efe bir ekran görüntüsü atıyor: “Sağ ol baba.” Altında kırmızı bir kalp.', bekle: 'Efe çevrimdışı. Önde Mercedes sağa sinyal veriyor ama dönmüyor.' } },
      choices: [
        { t: 'Efe babasına yazdı.', to: 'e2', sonuc: 'yaz', set: 'g5_efe_yazdi', guven: { efe: +1 } },
        { t: 'Efe beklemeye karar verdi.', to: 'e2', set: 'g5_efe_bekledi' }] },

    e2: { set: 'sokak', on: ['baba'], soru: 'Torpidodaki kimliği ne yapacaksın?', lines: [
      [N, 'Edremit’e yirmi kilometre kala bir benzinliğe giriyorsun. Pompacı genç depoyu dolduruyor, sonra köpüklü bir süngerle ön camı siliyor.'],
      [N, 'Baban uyuyor. Anahtarlığı kucağına düşmüş; torpidonun küçük anahtarı en üstte, parlıyor.'],
      [N, 'Torpidoda plastik bir dosya var. İçinde ailenin bütün kimlikleri. Birinin üstünde lila bir kalemle “Annem” yazılmış.'],
      [N, 'Nehir bekliyor. Kimlik bu akşama kadar köyde olmazsa nikâh yok.', 'k4_nehir_evet'],
      [N, 'Nehir’e “getirmem” dedin. Ama kimlik hâlâ burada, elinin altında.', 'k4_nehir_hayir'],
      [N, 'Pompacı “Fişinizi alır mısınız?” diye camı tıklatıyor. Baban kıpırdanıyor ama uyanmıyor.']],
      ipucu: 'Bir kimliği almak kolay. Ama kimin elinden aldığın da bir şey söyler.',
      sure: 12,
      choices: [
        { t: 'Anahtarı al, torpidoyu aç, kimliği cebine koy. Sessizce.', to: 'e2b', set: 'k5_kimlik_al', guven: { nebahat: +1, kacis: +1 }, adim: 'r5_kimlik.kimlik',
          buyuk: 'Babaannenin kimliğini babana sormadan torpidodan aldın.' },
        { t: 'Babanı uyandır: “Baba, babaannemin kimliği lazım. Nikâh için.”', to: 'e2s', set: 'k5_kimlik_sor',
          buyuk: 'Kimliği babana sordun. Kararı ona bıraktın.' },
        { t: 'Hiçbir şeye dokunma. Fişi al, yola devam et.', to: 'e2b', set: 'k5_kimlik_birak', guven: { baba: +1, vasi: +1 }, varsayilan: true,
          buyuk: 'Torpidoya dokunmadın. Kimlik babanın elinde kaldı.' }] },

    e2s: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Baban gözlerini açıyor. Önce sana, sonra anahtarlığa, sonra torpidoya bakıyor.'],
      ['baba', 'Nikâh için mi? Benim annemin nikâhı için benden kimlik mi istiyorsun?'],
      [N, 'Sesi yükselmiyor ama elleri anahtarlığı sıkıyor. Pompacı fişi uzatıp çekiliyor.'],
      ['baba', 'Sen benim yerimde olsan verir miydin?'],
      [N, 'Baban cevabını bekliyor. Bugün sana sorduğu ikinci soru bu.']],
      ipucu: 'Baban seni tartıyor. Bu yolda ona ne kadar dürüst davrandıysan, o da sana o kadar dürüst davranacak.',
      choices: [
        { t: 'Gözlerine bak: “Babaannem için baba. Ondan izin istemedi; senden istiyorum.”', to: 'e2b', set: 'baba_verdi', guven: { baba: +1 }, if: 'baba>=4', adim: 'r5_kimlik.kimlik' },
        { t: '“Bilmiyorum baba. Ama o mutlu.”', to: 'e2b', set: 'kimlik_babada', if: 'baba<=3' },
        { t: '“Peki baba. Sen bilirsin.”', to: 'e2b', set: 'kimlik_babada' }] },

    e2b: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Torpidonun kilidi küçük bir tık sesiyle açılıyor. Lila kalemle “Annem” yazan kimliği alıp cebine koyuyorsun; kalbin kulaklarında atıyor.', 'k5_kimlik_al'],
      [N, 'Torpidoyu kapatıyorsun. Baban derin bir nefes alıp dönüyor, uyanmıyor.', 'k5_kimlik_al'],
      [N, 'Baban torpidoyu kendi açıyor. Kimliği dosyadan çıkarıp bir süre fotoğrafa bakıyor; yirmi yıl önceki annesi.', 'baba_verdi'],
      ['baba', 'Al. Benden aldığını söyle. Ama bir şartım var: halana ben söyleyeceğim.', 'baba_verdi'],
      [N, 'Baban torpidoyu kilitleyip anahtarı cebine koyuyor. “Önce bir göreyim şu kaptanı” diyor. “Sonra bakarız.”', 'kimlik_babada'],
      [N, 'Fişi alıp yola çıkıyorsun. Torpido kilitli; kimlik yerinde duruyor. Baban uyanıyor ve hiçbir şey olmamış gibi esniyor.', 'k5_kimlik_birak'],
      [N, 'Kozluca tabelası beliriyor. Köyün girişinde, meydanın öbür ucunda bir cip duruyor; motoru çalışıyor.']],
      next: 'g5ara' },

    g5ara: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Bozkurt’u bir duvarın dibine çekiyorsun. Cip Turan Amca’nın; meydanda bekliyor.'],
      [N, 'Turan Amca camı indirmiş, birini bekler gibi etrafa bakıyor. Nikâhı biliyor.', 'k4_turan_birak'],
      ['baba', 'Annem gizli dedi, değil mi? Bu köyde gizli bir şey kaldıysa bak bakalım.']],
      ipucu: 'Köyde bir haberi önce çocuklar yazar, yere. Bir hazırlığı ise büyükler saklar, bir arabanın bagajına.',
      oyun: { tur: 'ara', soru: 'Turan Amca görmeden nikâhın izlerini gizle.', gerek: 2, hak: 2, noktalar: [
        { yer: 'rogar', ad: 'Yerdeki gazete', t: 'Yerdeki gazetenin üstüne keçeliyle kocaman bir ok çizilmiş: “NİKÂH, KOCAZEYTİN.” Gazeteyi ters çevirip üstüne basıyorsun.' },
        { yer: 'araba', ad: 'Park etmiş araba', t: 'Arabanın bagajı aralık; içinde kırk katlanır sandalye var. Birine “Nebahat ve Hüsnü” yazılı bir kurdele bağlanmış. Kurdeleyi içeri sokup bagajı kapatıyorsun.' },
        { yer: 'golge', ad: 'Kepenkler', bos: true, t: 'İnik kepengin önünde bir kedi ile bir tavuk aynı gölgeyi paylaşıyor.' },
        { yer: 'pencere', ad: 'Karşı balkon', bos: true, t: 'Karşı balkondan bir teyze sana bakıyor. İçeri giriyor, perdenin aralığından bakmaya devam ediyor.' },
        { yer: 'kaldirim', ad: 'Kaldırım', bos: true, t: 'Kaldırımda zeytin çekirdekleri var. Biri buradan tükürerek geçmiş.' }],
        sonucMetni: { tamam: 'Gazete ters dönmüş, kurdele bagajın içinde. Turan Amca’nın cipi meydandan geçiyor, durmuyor.', eksik: 'Turan Amca’nın cipi yerdeki gazetenin yanından geçerken yavaşlıyor.' } },
      choices: [
        { t: 'Nikâhın izlerini gizledin.', to: 'e2c', sonuc: 'tamam', set: 'g5_iz_sil', adim: 'r5_kimlik.iz' },
        { t: 'Bir iz meydanda kaldı.', to: 'e2c', set: 'g5_iz_kaldi' }] },

    e2c: { set: 'sokak', on: ['baba'], lines: [
      [N, 'Kozluca’nın meydanı küçük: bir çeşme, bir kahvehane, bir cami, bir de muhtarlığın tabelası. Meydandan yukarı bakınca Kocazeytin görünüyor.'],
      [N, 'Ağacın gövdesi bir ev kadar kalın. Altı yüz yaşında olduğu söyleniyor; altında yüz kişi gölgelenebilir.'],
      [N, 'Kahvehanenin önünde oturan yaşlılar Bozkurt’u tanıyor. Biri ayağa kalkıp el sallıyor: “Necati! Hoş geldin! Annen nerede?”'],
      ['baba', 'Geliyor Hasan Amca. Yarın.'],
      [N, 'Hasan Amca gülüyor. “Biliyoruz” diyor. “Bütün köy biliyor. Bir sen bilmiyordun.”'],
      [N, 'Baban kızarıyor. Kahvehanedekiler hep birlikte gülüyor; kimse kötü niyetle gülmüyor.'],
      ['baba', 'Bütün köy mü? Bir ben mi bilmiyordum? Kırk yıl gümrükte kaçakçı yakaladım, kendi annemi yakalayamadım.'],
      [N, 'Hasan Amca bastonuyla Kocazeytin’i gösteriyor. “Muhtar kız üç gündür oraya sandalye taşıyor” diyor. “Biz de yardım ettik. Turan’a söylemedik.”', 'k4_turan_engel'],
      [N, 'Hasan Amca sesini alçaltıyor. “Turan dün akşam kahvede bağırdı” diyor. “Biri ona haber vermiş. Nikâh olmayacakmış.”', 'k4_turan_birak']],
      tepki: [{ satir: 6, secenekler: [{ t: 'Yakaladın sayılır baba.', y: 1, cevap: 'Sayılmaz. Annem beni yakaladı.' }, { t: '(gül)', y: 0, ifade: 'kahkaha' }] }],
      next: 'e3' },

    e3: { set: 'sokak', on: ['nehir'], lines: [
      [N, 'Kooperatifin önüne kırmızı bir traktör yanaşıyor. Direksiyondaki genç kadın kotlu, çamurlu botlu; saçlarını bir kalemle toplamış.'],
      [N, 'Traktörden atlıyor ve doğruca sana yürüyor. Elini uzatıyor; avucu nasırlı, sıkışı sert.'],
      ['nehir', 'Nehir. Telefonda konuşmuştuk. Hoş geldiniz.'],
      ['nehir', 'Ben de sizi bekliyordum, getirmeyeceğinizi bile bile.', 'k4_nehir_hayir'],
      [N, 'Nehir babana da başıyla selam veriyor. Baban ona tepeden tırnağa bakıyor, sonra traktöre.'],
      ['baba', 'Muhtar sen misin? Bu kadar genç?'],
      ['nehir', 'Yirmi dokuz. Köyde benden genç bir tek koyunlar var. İçeri gelin, size bir şey göstereceğim.'],
      [N, 'Yerdeki gazetedeki ok hâlâ orada. Nehir oka bakıp yüzünü buruşturuyor: “Çocuklar. Turan Bey görmüştür.”', 'g5_iz_kaldi']],
      next: 'e3b' },

    e3b: { set: 'kafe', on: ['nehir'], lines: [
      [N, 'Kooperatifin içinde bir masa, bir kasa ve kocaman bir terazi var. Hava zeytinyağı ve kâğıt kokuyor.'],
      [N, 'Kimliği cebinden çıkarıp Nehir’e uzatıyorsun. Nehir fotoğrafa bakıp gülümsüyor, zarfa koyup çekmeceyi kilitliyor.', 'k5_kimlik_al'],
      ['nehir', 'Babanız biliyor mu? Bilmesin şimdilik. Ama er geç bilecek.', 'k5_kimlik_al'],
      [N, 'Kimliği Nehir’e uzatıyorsun. Nehir alırken babana bakıyor; baban başıyla onaylıyor. Nehir ilk kez yumuşak gülümsüyor.', 'baba_verdi'],
      [N, 'Elin boş. Nehir de biliyor ve bir şey demiyor. “Bir yolunu buluruz” diyor sadece.', 'kimlik_babada'],
      [N, 'Elin boş. Nehir babana bir bakış atıyor, sonra sana. “Muhtarlar bir yolunu bulur” diyor. “Bulamazsa uydurur.”', 'k5_kimlik_birak'],
      [N, 'Kasanın altından mavi kapaklı kalın bir defter çıkarıyor ve bir satırı parmağıyla gösteriyor.'],
      ['nehir', 'Parsel on dört, ada iki yüz on iki. Nebahat Hanım’ın zeytinliği. Üç yıldır zeytin Turan Bey’in adına teslim edilmiş, para da onun hesabına yatmış.'],
      ['nehir', 'Nebahat Hanım’a “zeytin az oldu anne, hastalık vurdu” diyormuş. Ben o ağaçlara baktım. Hepsi sapasağlam.'],
      ['nehir', 'Bu defter kooperatifin, dışarı çıkaramam. Ama size gösterebilirim.']],
      ipucu: 'Gördüğün şeyi kanıta çevirmek bir şey, söze güvenmek başka bir şey. Nehir de nasıl davrandığını izliyor.',
      choices: [
        { t: '“İzin verirseniz bu sayfanın fotoğrafını çekeyim.”', to: 'e3c', set: 'defter_foto', delil: 'kooperatif', guven: { nehir: +1 }, adim: 'r5_kimlik.defter' },
        { t: '“Size inanıyorum. Fotoğrafa gerek yok.”', to: 'e3c', set: 'defter_soz', guven: { nehir: +1 } },
        { t: '“Mühürlü bir kopya alabilir miyiz? Mahkemede geçecek gibi.”', to: 'e3c', set: 'defter_kopya', delil: 'kooperatif', adim: 'r5_kimlik.defter' }] },

    e3c: { set: 'kafe', on: ['nehir'], lines: [
      [N, 'Telefonunla sayfanın fotoğrafını çekiyorsun. Nehir çekim bitene kadar defteri iki eliyle düz tutuyor.', 'defter_foto'],
      ['nehir', 'Size bir şey söyleyeyim mi? Bunu ilk gösterdiğim insan sizsiniz. Köyde kimseye gösteremedim.', 'defter_foto'],
      [N, 'Nehir defteri kapatıp bir an elini kapağın üstünde tutuyor. “Söz bir şeydir” diyor. “Ama Turan Bey sözden anlamaz.”', 'defter_soz'],
      [N, 'Nehir bir fotokopi çekip mührünü basıyor ve imzalıyor. “Bu muhtarlık mührü” diyor. “Benim de başım yanar ama yanınızdayım.”', 'defter_kopya'],
      [N, 'Kapıdan çıkarken Nehir seni durduruyor. Bir an konuşacak gibi oluyor, sonra elini uzatıyor.'],
      ['nehir', 'Yarın arife akşamı. Nebahat Hanım köye girecek. Herkes görecek. Siz de orada olun.']],
      ipucu: 'Nehir sana elini uzattı. Bu el sıkışma resmî bir veda da olabilir, bir başlangıç da.',
      choices: [
        { t: 'Elini sık ve bırakma: “Yarın görüşürüz Nehir. Muhtar Hanım değil, Nehir.”', to: 'e3d', set: 'nehir_yakin', guven: { nehir: +2 } },
        { t: '“Teşekkürler muhtarım. Her şey için.” Resmî kal.', to: 'e3d', set: 'nehir_resmi' }] },

    e3d: { set: 'sokak', on: ['nehir', 'baris', 'gonul'], lines: [
      [N, 'Nehir elini bırakmıyor; bir saniye, iki saniye. Sonra traktörün anahtarını cebinden çıkarıp kendi kendine gülüyor.', 'nehir_yakin'],
      ['nehir', 'Nehir. Tamam. Ama köyde herkesin yanında Muhtar Hanım. Yoksa dedikodu çıkar.', 'nehir_yakin'],
      [N, 'Nehir başıyla selam verip traktörüne biniyor. Gitmeden bir kez dönüp bakıyor, sonra gazı köklüyor.', 'nehir_resmi'],
      [N, 'Meydana gri Mercedes giriyor. Camlar açık; Gönül Hala ile Haluk Bey aynı şarkıyı, aynı yerde yanlış söylüyor.'],
      [N, 'Barış ön koltuktan iniyor. Yüzü yorgun ama rahatlamış; babasıyla iki saat konuşmuşlar belli.', 'baris_babasi'],
      ['baris', 'Babam bana borcunu baştan anlattı. Rakamlarıyla. Hayatımda ilk kez bana bir şey anlattı.', 'baris_babasi'],
      [N, 'Barış’ın arabası Mercedes’in arkasından meydana giriyor. Barış korna çalıp el sallıyor.', 'baris_kendi'],
      [N, 'Barış Bozkurt’un arkasından iniyor, saçları halının naftalin kokusuna bulanmış. “Ne kaçırdım?” diyor.', 'baris_bozkurt'],
      ['gonul', 'Haluk Bey dedi ki ben iyi şarkı söylüyormuşum. Kimse bana bunu söylemedi. Kırk yıldır.'],
      [N, 'Gönül Hala bunu söyleyip kimseye bakmadan Turan Amca’nın evine doğru yürüyor. Haluk Bey iki adım arkasından gidiyor.']],
      next: 'e4' },

    e4: { set: 'ev', mood: 'gece', on: ['turan', 'baba', 'gonul'], lines: [
      [N, 'Akşam Turan Amca’nın evindesiniz. Köyün en büyük evi; iki katlı, yeni boyanmış, bahçesinde boynu kırmızı kurdeleli bir koç bağlı.'],
      [N, 'Koçun adı Paşa. Turan Amca her bayram koçuna Paşa der; bu yılki Paşa seni görünce meliyor.'],
      ['turan', 'Hoş geldiniz! Necati, kardeşim! Gönül, kızım! Sevda yenge! Haluk Bey, sizi de duydum, hoş geldiniz!'],
      [N, 'Sana geliyor, kollarını açmış. Sarılması sıcak, kolonyalı ve biraz fazla uzun. Kulağına fısıldıyor:'],
      ['turan', 'Annemin nerede olduğunu biliyorsun, değil mi? Sen hep onun gözdesiydin.'],
      ['turan', 'Kocazeytin’de sandalyeler dizilmiş. Gördüm. Merak etme, kimseye bir şey demedim. Henüz.', 'g5_iz_kaldi'],
      [N, 'Turan Amca geri çekilip sana bakıyor. Senin ne yapacağını bekliyor.']],
      ipucu: 'Turan Amca seni tartıyor. Ona nasıl davrandığın neyi saklayacağını belirler.',
      choices: [
        { t: 'Sen de ona sıkıca sarıl: “Özledim amca.”', to: 'e4b', set: 'turan_saril' },
        { t: 'Kibarca geri çekil: “Bayramın mübarek amca.”', to: 'e4b', set: 'turan_mesafe', guven: { nebahat: +1 } },
        { t: '“Amca, babaannemin kimliğini neden bu kadar merak ediyorsun?”', to: 'e4b', set: 'turan_soru', guven: { baba: -1, nehir: +1 } }] },

    e4b: { set: 'ev', mood: 'gece', on: ['turan', 'baba', 'gonul', 'haluk'], lines: [
      [N, 'Turan Amca sırtına üç kez vuruyor. “Aslan yeğenim” diyor ve gözlerinin içi gülüyor; ama sadece gözlerinin.', 'turan_saril'],
      [N, 'Turan Amca kollarını indiriyor. “Bayramın mübarek” diyor. Bir an sana bakıyor, sonra Gönül Hala’ya dönüyor.', 'turan_mesafe'],
      [N, 'Turan Amca’nın yüzündeki gülümseme bir an donuyor. Sonra kahkahayı basıyor, biraz geç ve biraz yüksek.', 'turan_soru'],
      ['turan', 'Kimlik mi? Annemin vekili benim zaten. Yıllardır. Kimliğine bile gerek yok, imzam yeter.', 'turan_soru'],
      [N, 'Sofra asmanın altında kurulmuş. Ortada bir şişe zeytinyağı var; etiketinde Turan Amca’nın bıyıklı fotoğrafı ve “Turanoil” yazısı.'],
      ['turan', 'Annem yarın gelirse bir doktora gösterelim. Sinan’la konuştum. Bir muayene, bir rapor. Hepsi onun iyiliği için.'],
      ['gonul', 'Ben de onu diyorum abi.', 'k3_vasi_destek'],
      ['gonul', 'Abi, bu muayene ne kadar gerekli? Annem motelde gece yarısı kaptanı tavlada yenmiş.', 'k3_vasi_karsi'],
      [N, 'Baban çatalını bırakıyor. Abisine bakıyor; ilk kez uzun uzun bakıyor.']],
      next: 'e4c' },

    e4c: { set: 'ev', mood: 'gece', on: ['turan', 'baba', 'gonul'], lines: [
      ['baba', 'Abi, annemin vekili olduğunu bilmiyordum. Ne zaman oldu bu?'],
      ['turan', 'Eski iş Necati. Annem imzaladı, kendi eliyle. Tarlanın işleri için. Sen İstanbul’dasın, ben buradayım. Biri yapacaktı.'],
      [N, 'Turan Amca bir zeytin alıp çekirdeğini tabağın kenarına koyuyor. Çok sakin; fazla sakin.'],
      ['turan', 'Yarın annem gelsin, bir oturalım. Bir imza daha atacak. Ufak bir şey.'],
      [N, 'Babaannen söz verdi: Turan’a imza yok. Elim kırılsın.', 'k3_soz_imza'],
      [N, 'Gönül Hala sofradan kalkıp sigarasını yakıyor. Haluk Bey ona eşlik ediyor; bu bayramda ikisi hep birlikte kalkıyor.'],
      [N, 'Efe sofranın ucunda telefonunu kaldırmış, Turan Amca’nın Turanoil şişesini çekiyor. Turan Amca kameraya poz veriyor.']],
      ipucu: 'Efe’nin kamerası her şeyi kaydediyor. Bu sofrada neyin kayda geçtiği yarın işe yarayabilir. Ya da başa bela olabilir.',
      choices: [
        { t: '“Efe, çekmeye devam et. Amca konuşsun, sen kaydet.”', to: 'e4e', set: 'efe_kayit', guven: { efe: +1 } },
        { t: '“Efe, kapat. Bu sofrada yayın olmaz.”', to: 'e4e', set: 'efe_kapat', guven: { efe: -1 } },
        { t: 'Bir şey deme. Babana bak.', to: 'e4e', set: 'efe_bos' }] },

    e4e: { set: 'ev', mood: 'gece', on: ['turan', 'efe', 'baba'], lines: [
      [N, 'Efe telefonu biraz daha yaklaştırıyor. Turan Amca keyiflenmiş; Turanoil’in “yakında Avrupa’ya” açılacağını anlatıyor.', 'efe_kayit'],
      ['turan', 'Zeytinliğin yarısı annemin, yarısı benim sayılır. Annemin vekili olunca öyle oluyor.', 'efe_kayit'],
      [N, 'Efe sana bakıyor, kaşları kalkık. Kaydediyor.', 'efe_kayit'],
      [N, 'Efe telefonu kapatıp cebine koyuyor. Turan Amca “Gençler!” diye gülüyor ve şişesini kendisi kaldırıp poz veriyor.', 'efe_kapat'],
      [N, 'Baban da sana bakıyor. İkiniz de bir şey demiyorsunuz. Efe çekmeye devam ediyor.', 'efe_bos'],
      [N, 'Sofradan kalkarken telefonun titriyor. Barış yazmış: “Avlu duvarının arkasındayım. Bir şey gördüm.”']],
      next: 'e4d' },

    e4d: { set: 'sokak', mood: 'gece', on: ['baris'], lines: [
      [N, 'Avlu duvarının arkasında Barış telefonunun ışığını kapatmış bekliyor. Uzaktan bir traktör sesi geliyor, sonra kesiliyor.'],
      ['baris', 'Köyün üst tarafında, eski bir evin bahçesinde ışık yanıyor. Dedemin kasketini gördüm. Pencerenin önünde.'],
      ['baris', 'Babaannen de orada. Ama yanlarında biri daha vardı. Nehir. Masaya bir şey yayıyorlardı. Harita gibi.'],
      [N, 'Barış sana bakıyor. Gece serin, ama yüzü sıcak.'],
      ['baris', 'Yarın babaannen köye girecek. Turan Bey de doktorunu getirecek. Bu köyde yarın bir şey olacak.'],
      [N, 'Barış bir an susuyor. Sonra ceketinin cebinden dedesinin rozetini çıkarıp avucunda çeviriyor.', 'gunbatimi_flort'],
      ['baris', 'Bunu dün iskelede avucuna bırakmıştım. Sabah kahvede unutmuşsun. Bu sefer cebine koy.', 'gunbatimi_flort'],
      [N, 'Kocazeytin’in silueti karanlıkta köyün üstünde duruyor. Altı yüz yaşında bir ağaç; dalları gecenin içinde kıpırdıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Gidelim mi?', y: 1, cevap: 'Yarın. Bu gece babaannen uyusun.' }, { t: '(sus)', y: 0 }] }],
      next: 'e5' },

    e5: { set: 'ev', mood: 'gece', on: ['baris'], son: true, lines: [
      [N, 'Gece Turan Amca’nın misafir odasında yatıyorsun. Duvarda bir Turanoil takvimi asılı, sayfası üç yıl önceki ayda kalmış.'],
      [N, 'Babaannenden bir mesaj geliyor: “Yirmi dört saat doldu. Sözümü tuttum, sen de tuttun. Yarın arife. Herkes görecek.”', 'k3_pazarlik_saat'],
      [N, 'Babaannenden bir mesaj geliyor: “Yarın arife. Bütün köy görecek. Sen de gör.”', '!k3_pazarlik_saat'],
      [N, 'Ardından bir fotoğraf: bir traktörün römorkuna bağlanmış iki sandalye, üstlerinde lila ve lacivert iki minder.'],
      [N, 'Kimlik artık Nehir’in kilitli çekmecesinde. Babanın torpidosundaki dosyada şimdi bir kimlik eksik; baban henüz fark etmedi.', 'k5_kimlik_al'],
      [N, 'Kimlik hâlâ babanın torpidosunda. Torpido kilitli, anahtar babanın cebinde.', 'kimlik_babada'],
      [N, 'Kimlik hâlâ babanın torpidosunda. Torpido kilitli, anahtar babanın cebinde.', 'k5_kimlik_birak'],
      [N, 'Kapının altından avludaki ışık sızıyor. Turan Amca hâlâ telefonla konuşuyor; tek duyduğun kelime “rapor”.'],
      [N, 'Sonra bir kelime daha duyuyorsun: “noter”. Turan Amca bunu söylerken sesini alçaltıyor ve kapıyı kapatıyor.'],
      [N, 'Telefonunda Efe’nin sofrada çektiği video duruyor. Turan Amca’nın sesi net: “Annemin vekili olunca öyle oluyor.”', 'efe_kayit'],
      [N, 'Yan odadan babanın horlaması geliyor. Bu gece bu evde horlamayan bir tek sensin.']],
      gelecek: 'Babaannen köye bir traktörün üstünde giriyor, bütün köy meydana dökülüyor ve arife sofrasında ışıklar sönünce bir çanta kayboluyor.' }
  }
};
