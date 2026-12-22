import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 5: "Pire Necmi"
// Mekânlar: sokak/safak (Rumelifeneri), mahzen (Necmi'nin taş evi), iskele (Rumelifeneri balıkçı barınağı), sokak (Kilyos otoparkı), yali/gece.
// KARAKTERLER: necmi, tolga, fikriye, can, lara, begum.
// Okunan: tolga_anlat, kar_yem / kar_hayir, delil_cip, lara_ortak, begum_durust.
// Bu bölümün bayrakları:
//   necmi_anlas / necmi_polis          kedi hırsızıyla
//   tuy_al / tuy_birak                 Can'ın arabası (al: delil tuy)
//   paylasim_kar / paylasim_yok        (kar_yem) sahte Sultan paylaşımı

export const cast = {};

export const bolum5 = {
  start: 'e0',
  nodes: {
    e0: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 5 · Pire Necmi', on: ['tolga'], lines: [
      [N, 'Sabah altı. Rumelifeneri. Boğaz’ın Karadeniz’e açıldığı yer. Bir deniz feneri, bir balıkçı köyü, rüzgâr.'],
      [N, 'Tolga direksiyonda. Sivil araba. Burnunda iki mendil. Torpidoda bir kutu antihistaminik. Yarısı bitmiş.', 'tolga_anlat'],
      ['tolga', 'Resmi bir baskın değil. Bir “ziyaret.” Necmi’yi tanırım. Kaçmaz. Kaçacak yeri yok. Kediler var.', 'tolga_anlat'],
      [N, 'Fikriye Teyze’nin gruptan bir teyzesi adresi atmış. Taş bir ev. Mavi kapılı. “Kedi sesi gelir, gece gündüz.” Tek başına gidiyorsun. Dolmuş, yürüyüş, rüzgâr.', '!tolga_anlat'],
      [N, 'Taş ev. Mavi kapı. Kapının önünde bir tabela, el yazısı: “Necmi’nin Kedileri · Kiralık Kedi · Düğün, Fotoğraf, Kedi Kafe.”'],
      [N, 'Kapıyı çalıyorsun. İçeriden yüz kedi sesi. Miyav, miyav, miyav. Bir koro.']],
      next: 'e0x' },

    e0x: { set: 'kafe', mood: 'safak', on: [], lines: [
      [N, 'Rumelifeneri’nin kahvesi. Sabah altı buçuk. Balıkçılar. Çay. Bir soba, ağustosta, yanmıyor ama orada.'],
      [N, 'Bir balıkçı seni süzüyor. “Kedi mi arıyorsun?” Herkes biliyor. Fikriye Teyze’nin grubu buraya da ulaşmış.'],
      [N, 'Balıkçı anlatıyor. Bir taş ev. Mavi kapılı. Necmi. Kedi kiralayan adam. Her düğün sezonunda buraya bir minibüs dolusu kedi gelir, gider.'],
      [N, 'Bir başka balıkçı ekliyor: dün gece mavi kapının önünde bir bot yanaşmış. Bir genç inmiş. Sarışın. Bir çanta almış, gitmiş. Bot hızlıymış.'],
      [N, 'Kahveci çay koyuyor. Para almıyor. “Kedi bulunsun” diyor. “Bu köyün kedisiydi o. Herkes bilir. Bir yaşlı bey getirdi, bir yaşlı bey götürdü.”']],
      next: 'e1' },

    e1: { set: 'mahzen', on: ['necmi'], lines: [
      [N, 'Kapı açılıyor. Bir adam. Ellilerinde, kasketli, bıyıklı, hırkasında kedi tüyleri. Pire Necmi. Seni süzüyor. Sonra arkana bakıyor.'],
      [N, 'Necmi Tolga’yı görüyor. Yüzü düşüyor. “Tolga Bey” diyor. “Yine mi? Hepsinin sözleşmesi var. Bakın.”', 'tolga_anlat'],
      [N, 'Mahzen. Taş merdiven. Aşağıda kafesler. Temiz, düzenli. Her kafeste bir kedi. İran, Scottish, Bengal, bir Sfenks. Her kafesin üstünde bir kâğıt: “Rezerve: Cumartesi, Nişantaşı düğünü.” “Rezerve: Pazar, kedi kafe açılışı.”'],
      ['necmi', 'Ben hırsız değilim. Kiracıyım. Kedilerin kiracısı. İnsanlar düğünde kedi istiyor, fotoğrafta kedi istiyor. Ben kiralıyorum. Sonra geri veriyorum. Hepsini geri verdim. On dört kedi. Hepsini.'],
      [N, 'Bir kafes boş. Üstünde bir kâğıt. “Rezerve: Can B. · Özel.” Kafesin içinde beyaz tüyler. Uzun. Bir de porselen bir kâse, altın şeritli. Boş.'],
      ['necmi', 'Dün geceye kadar buradaydı. Sultan Bey. Kraliyet kedisi. Mamasını yemezdi, yalnız yemezdi. Bir gece bir yaşlı bey geldi, takım elbiseli. Bir kâse getirdi. Bir mama. Önce bir kâseyi yere döktü. Sultan ikincisini yedi. Yaşlı bey ağladı.'],
      [N, 'Nihat Bey. Burada. Gece.'],
      ['necmi', 'Sonra dün gece Can Bey geldi. Kafesi aldı. “Havalimanı” dedi. Benim işim bitti. Param verilmedi. Can Bey hiç kimseye para vermez.']],
      ipucu: 'Pire Necmi bir hırsız mı, bir kiracı mı, bir tanık mı? Ona nasıl davrandığın, bundan sonra sana ne kadar yardım edeceğini belirler.',
      choices: [
        { t: '“Necmi Bey. Sultan’ı bulmama yardım et. Polis yok. Söz.”', to: 'e1b', set: 'necmi_anlas', guven: { fikriye: +1 } },
        { t: 'Tolga’yı ara ya da işaret et. “Bu adamın ifadesi alınmalı.”', to: 'e1b', set: 'necmi_polis', guven: { tolga: +2 } }] },

    e1b: { set: 'mahzen', on: ['necmi'], lines: [
      [N, 'Necmi bir an düşünüyor. Sonra kasketini çıkarıyor. “Söz mü?” diyor. “Bir kedi hırsızına söz mü veriyorsun?” Gülüyor. “Tamam. Yardım ederim. Çünkü Can Bey bana borçlu. Bir de Sultan Bey iyi kediydi. Kraliyet ama iyi.”', 'necmi_anlas'],
      [N, 'Tolga mahzene iniyor. Hapşırıyor. Yüz kedi. Gözleri şişiyor. Ama defterini çıkarıyor. Necmi oturuyor. Kasketini dizine koyuyor. Anlatıyor. Can. Bot. Gulf Pets. Havalimanı. Tolga yazıyor. Necmi her cümlede bir kedi okşuyor.', 'necmi_polis'],
      ['necmi', 'Bir şey daha. Can Bey kediyi satacak. Dubai’ye. Bir şeyh. Saf Van kedisi koleksiyoncusu. Ama önce fidye. Fidyeyi alacak, sonra kediyi satacak. Bir de... sigorta. Sigortadan bahsetti telefonda. “Teyzem hiçbir şey kaybetmeyecek” dedi. “Sigorta öder.”'],
      [N, 'Necmi boş kafese bakıyor. “Sultan Bey bu kafeste dört gece kaldı” diyor. “Her gece pencereye baktı. Denize. Balıkçı teknelerine. Sanki bir şey hatırlıyor gibi.”']],
      next: 'e2' },

    e2: { set: 'iskele', on: ['necmi'], lines: [
      [N, 'Rumelifeneri’nin balıkçı barınağı. Tekneler. Ağlar. Martılar. Necmi önde yürüyor. Bir teknenin önünde duruyor. Eski, kırmızı, adı silinmiş.'],
      ['necmi', 'Yedi yıl önce bu teknenin altında bir yavru buldular. Beyaz. Bir gözü enfeksiyonlu. Bir yaşlı bey aldı götürdü. Ben o zaman da buradaydım. O yavru Sultan Bey. Can Bey bilmiyor. Ben biliyorum. Bu limanın kedisi.'],
      [N, 'Teknenin altında bir kâse. Porselen. Altın şeritli. Dolu. Taze mama. Japon. Bir saat önce konmuş.'],
      [N, 'Necmi kâseye bakıyor. Sonra sana. “Yaşlı bey” diyor. “Her sabah buraya bir kâse bırakıyor. Üç gündür. Sultan Bey kaçarsa buraya gelir diye. Kediler doğdukları yere döner.”'],
      [N, 'Bir martı kâseye iniyor. Necmi kovalıyor. Martı gidiyor. Necmi kâseyi teknenin altına, daha derine itiyor. Martı göremesin.']],
      next: 'e2x' },

    e2x: { set: 'sokak', on: ['necmi'], lines: [
      [N, 'Necmi’nin eski arabası. Bir kamyonet. Kasasında boş kafesler. Kilyos yolu. Necmi direksiyonda, kasketi geride.'],
      [N, 'Necmi anlatıyor. Kedi kiralamak bir sanatmış. Bir düğüne beyaz kedi, bir boşanmaya siyah kedi, bir kafe açılışına sarman. “Sarman bereket getirir.”'],
      [N, 'Telefonun titriyor. Fikriye Teyze’nin gruptan bir teyze: “CAN 1 plakalı araba Kilyos plajının otoparkında. Beyaz. Üstü açık. Ben şezlongdayım, gözüm onda.”'],
      [N, 'Necmi gülüyor. “Teyzeler” diyor. “MİT’ten iyi.” Kamyoneti Kilyos’a çeviriyor. Bir viraj. Kafesler kasada tıngırdıyor.'],
      [N, 'Otoparkın girişinde bir teyze. Mayolu, şapkalı, elinde bir kedi maması. Sana el sallıyor. Gizlice. Bir casus gibi.']],
      next: 'e3' },

    e3: { set: 'sokak', on: ['can'], lines: [
      [N, 'Öğle. Kilyos. Bir plaj otoparkı. Fikriye Teyze’nin gruptan bir teyze yazmış: “Can’ın arabası burada. Beyaz, üstü açık, plakası CAN 1.”'],
      [N, 'Araba orada. Beyaz, üstü açık, plaka gerçekten “CAN 1.” Can yok. Plajda biri. Bir şezlong, bir kokteyl, bir telefon. Can. Güneş gözlüklü. Bir fidyecinin tatili.'],
      [N, 'Arabanın arka koltuğu. Bir taşıma çantası. Boş. Fermuarı açık. Fermuarın dişlerine bir şey takılmış. Uzun, beyaz bir tüy.'],
      [N, 'Can şezlongdan kalkıyor. Denize doğru yürüyor. Sırtı sana dönük. Otuz saniyen var. Belki kırk.']],
      ipucu: 'Bir tüy bir delildir. Ama bir arabaya uzanmak da bir şeydir.',
      choices: [
        { t: 'Arabaya eğil. Tüyü bir peçeteye al. Cebine koy.', to: 'e3b', set: 'tuy_al', delil: 'tuy', guven: { takip: +1 } },
        { t: 'Fotoğrafını çek. Dokunma. Uzaklaş.', to: 'e3b', set: 'tuy_birak', guven: { tolga: +1 } }] },

    e3b: { set: 'sokak', on: ['can'], lines: [
      [N, 'Tüy peçetede. Peçete cebinde. Can denize giriyor. Hiç dönmüyor. Bir dalga. Can bağırıyor, soğuk. Kahkaha atıyor. Bir fidyeci, Karadeniz’de, mutlu.', 'tuy_al'],
      [N, 'Fotoğraf. Fermuar, tüy, plaka. Can denizden çıkıyor. Arabaya doğru bakıyor. Sen bir dondurma büfesinin arkasındasın. Can bir şey fark etmiyor. Şezlonga dönüyor. Telefonunu alıyor. Biriyle konuşuyor. Gülüyor.', 'tuy_birak'],
      [N, 'Can’ın telefonu. Sesi rüzgârla geliyor. Parça parça. “...yarın akşam... havalimanı kargo... teyzem öder... sigorta da öder... iki kere...” Kahkaha.'],
      [N, 'Can sana doğru dönüyor. Bir an. Güneş gözlüğünün arkasından. Seni görüyor mu? Gülümsüyor. Bir el sallıyor. Kime, belli değil. Sonra şezlonga uzanıyor.']],
      route: [['kar_yem', 'e4k'], ['', 'e4']] },

    e4k: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Akşam. Yalı. Kar salonda. Taşıma çantasından çıkmış. Halıyı kokluyor. Avizeye bakıyor. Bir sokak kedisi bir yalıda. Ağzı açık.'],
      [N, 'Begüm Hanım merdivenden iniyor. Kar’ı görüyor. Duruyor. Bir saniye. Kalbi duruyor gibi. “Sultan?” Sonra yaklaşıyor. Eğiliyor. Kar’ın yüzüne bakıyor. “Değil” diyor. “Sen değilsin. Ama çok güzelsin.”'],
      [N, 'Kar Begüm Hanım’ın eline sürünüyor. Sultan hiç sürünmezdi. Begüm Hanım bir an kaskatı. Sonra Kar’ı kucağına alıyor. Paltosuyla.'],
      [N, 'Plan: Kar’ın fotoğrafı Sultan’ın hesabından paylaşılacak. “Sultan eve döndü! 🐾” Kaçıranlar panik yapacak. Ya da yapmayacak.']],
      ipucu: 'Bir paylaşım, bir yalan, bir tuzak. Bir milyon kişi Kar’ı Sultan sanacak. Bunu yapmaya hazır mısın?',
      choices: [
        { t: 'Paylaş. “Sultan eve döndü! 🐾”', to: 'e5', set: 'paylasim_kar', guven: { takip: -1 } },
        { t: 'Paylaşma. Kar’ı Begüm Hanım’ın kucağında bırak. Yeter.', to: 'e5', set: 'paylasim_yok', guven: { begum: +1 } }] },

    e4: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Akşam. Yalı. Begüm Hanım salonda. Sultan’ın yatağının yanında bir sandalyede. Uyumamış. Elinde tasma.'],
      [N, 'Nihat Bey bir tepside çay getiriyor. Begüm Hanım’a. Sonra sana. Bir an göz göze geliyorsunuz. Nihat Bey bakışını kaçırmıyor. Bu sefer.'],
      ['begum', 'Nihat. Kırk yıldır bu evdesin. Bana bir şey söyle. Can kötü bir çocuk mu?'],
      [N, 'Nihat Bey tepsiyi tutuyor. Bir şey diyecek. Diyemiyor. “Can Bey çok yalnız bir çocuktu hanımefendi” diyor sonra. “Yalnız çocuklar bazen kötü şeyler yapar. Kötü oldukları için değil. Yalnız oldukları için.”']],
      next: 'e5' },

    e5: { set: 'yali', mood: 'gece', on: ['lara', 'begum'], son: true, lines: [
      [N, 'Paylaşım gidiyor. Kar, ipek yastıkta. “Sultan eve döndü! 🐾” Bir dakikada on bin beğeni. On dakikada yüz bin. Yorumlar: “OH ŞÜKÜR”, “ağladım”, “Sultan biraz değişmiş mi?”', 'paylasim_kar'],
      [N, 'Lara’nın yorumu, en üstte: “Bu Sultan değil. Sultan’ın sol kulağında küçük bir çentik var. Lady Fıstık biliyor. Yalan söylemeyin. 💔” Beş bin beğeni.', 'paylasim_kar'],
      [N, 'Ve bir DM. “sultan_bizde_72”: “Güzel deneme. Sol kulak. Yarın akşam sekiz. Artık üç milyon. Bir şaka daha yaparsan kedi Dubai’de uyanır.”', 'paylasim_kar'],
      [N, 'Kar Begüm Hanım’ın kucağında uyuyor. Begüm Hanım kıpırdamıyor. Uyandırmamak için. Kırk madde. Madde 1: uyandırılmaz. Kar için de geçerli artık.', 'paylasim_yok'],
      [N, 'Gece yarısı. Telefonun çalıyor. Bilinmeyen numara. Açıyorsun.'],
      [N, 'Can’ın sesi. Neşeli. Bir müzik arkada. Bir bar.'],
      [N, 'Can konuşuyor: “Selam bakıcı. Kilyos’ta güzel güneşleniyordun. Ben de seni gördüm. Bak, bir teklifim var. Yüzde on. İki milyonun yüzde onu. Teyzem öder, sigorta öder, sen de bir kenarda dur. Kedi de mutlu olur. Dubai’de bir sarayda. Bizim yalıdan büyük.”'],
      [N, 'Can gülüyor. Kapatmadan önce bir şey daha söylüyor. Ciddi bir sesle. Bir saniyeliğine.'],
      [N, '“Nihat’a söyle. Kâseleri bırakmayı kessin. Rumelifeneri’ne. Sultan oraya gitmeyecek. Ben ona söz verdim, teyzemden önce bulurum diye. Yalan söyledim. Herkese yalan söylerim. Ama Nihat’a söylememeliydim.”']],
      gelecek: 'Beş milyonluk kedi: bir sigorta poliçesi, bir avukat bürosu, bir yeğenin imzası ve Begüm Hanım’ın ilk defa kırk maddeyi yırttığı gece.' }
  }
};
