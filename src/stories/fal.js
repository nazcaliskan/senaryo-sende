import { N } from './_ortak.js';

export default { id: 'fal', ad: 'Fincandaki Büyü', tur: 'Fantastik gençlik', sure: 'kısa bölüm · 3 dk', renk: '#b98cf0', set: 'oda',
  ozet: 'On altıncı yaş günün. Anneannenden kalan bakır cezvede pişen kahvenin falı çıkmıyor, gerçek oluyor.',
  cast: { anne: { ad: 'Anneannen', renk: 0xb0567a, sac: 0xdcd8d2, ek: ['topuz'] }, ece: { ad: 'Ece', renk: 0xe2b33c, sac: 0x3a2416, ek: ['uzun'] } },
  start: 'n1', nodes: {
    n1: { on: ['anne'], lines: [
      [N, 'On altıncı yaş günün. Anneannen sana kadife bir kesenin içinde eski, bakır bir cezve veriyor.'],
      ['anne', 'Bu cezve ailemizde yedi kuşaktır elden ele geçer. İçinde pişen kahvenin falı çıkmaz kuzum. Falı gerçek olur.'],
      ['anne', 'Yalnız dikkat et: fincana ne söylersen, kelimesi kelimesine o olur.'],
      [N, 'Akşam en yakın arkadaşın Ece sana geliyor. Yarın okul gösterisinde tek başına şarkı söyleyecek ve korkudan sesi titriyor. Senin de sabah matematik sınavın var; tek satır çalışmadın.']],
      ipucu: 'Anneannen uyardı: fincan her şeyi kelimesi kelimesine alır.',
      choices: [['Fincana fısılda: “Yarınki sınavın bütün cevaplarını bileyim”', 'sinav'], ['Fincana fısılda: “Ece’nin sesi dünyanın en güzel sesi olsun”', 'ses']] },
    sinav: { on: ['ece'], mood: 'sihir', lines: [
      [N, 'Fincan ısınıyor. Bir anda kafanın içi cevaplarla doluyor. Yalnız matematik değil: bütün cevaplar. Komşunun internet şifresi, kedinin ne düşündüğü, Ece’nin sana söylemediği şey.'],
      ['ece', 'Niye öyle bakıyorsun? Yüzümde bir şey mi var?'],
      [N, 'Ece’nin sırrını artık biliyorsun: gösteriden sonra ailesiyle başka bir şehre taşınacak ve bunu sana söylemeye cesaret edemiyor.']],
      ipucu: 'Bilmek ile söylemek aynı şey değil.',
      choices: [['Bildiğini söyle', 'e1'], ['Fincanı ters çevir, büyüyü geri al', 'e2']] },
    ses: { on: ['ece'], mood: 'sihir', lines: [
      [N, 'Fincan ısınıyor. Ece hapşırıyor ve ağzından bir nota çıkıyor. Gerçek bir nota: havada asılı duran, parlak, sarı bir “la”.'],
      ['ece', 'Bu... Bu benden mi çıktı?'],
      [N, 'Ece konuştukça oda notalarla doluyor. Pencereden sızan notalar sokaktaki arabaları durduruyor. Kelimesi kelimesine: dünyanın en güzel sesi.']],
      ipucu: 'Pencereyi açarsan dizi tür değiştirir.',
      choices: [['Pencereyi aç, bütün mahalle duysun', 'e3'], ['Anneanneni çağır, büyüyü ayarlamasını iste', 'e4']] },
    e1: { odul: { ad: 'Büyüsüz Fincan' }, end: 'klasik', ad: 'Söylenmeyenler', on: ['ece'], t: '“Taşınacağını biliyorum” diyorsun. Ece önce donuyor, sonra ağlıyor, sonra gülüyor. Sabaha kadar konuşuyorsunuz. Sınavdan yüz alıyorsun ama aklında kalan o olmuyor. Ece giderken sana bir fincan bırakıyor: “Bunun büyüsü yok. Sadece her pazar aynı saatte kahve içelim diye.”' },
    e2: { odul: { ad: 'Kırk Beşlik Karne' }, end: 'klasik', ad: 'Kelimesi Kelimesine', mood: 'normal', on: ['ece', 'anne'], t: 'Fincanı ters çeviriyorsun; cevaplar kafandan su gibi akıp gidiyor. Geriye tek bir şey kalıyor: Ece’nin bir derdi olduğu hissi. “Bir şey mi var?” diye soruyorsun. Bu kez o anlatıyor, kendi isteğiyle. Sınavdan kırk beş alıyorsun. Anneannen karneye bakıp göz kırpıyor: “Büyünün en zoru, kullanmamaktır.”' },
    e3: { odul: { ad: 'Nota Tacı', aks: 'tac' }, end: 'sapma', ad: 'Müzikal', mood: 'disko', on: ['ece'], t: 'Pencereyi açıyorsun. Notalar sokağa dökülüyor ve mahalle şarkı söylemeye başlıyor: bakkal, postacı, karşı apartmandaki huysuz teyze, hepsi aynı koreografide. Hayatın artık bir müzikal. Kimse düz konuşamıyor, sen dahil. Matematik sınavını da şarkı söyleyerek çözüyorsun. Şaşırtıcı biçimde doksan alıyorsun.' },
    e4: { odul: { ad: 'Sönmüş Nota' }, end: 'klasik', ad: 'İnce Ayar', mood: 'normal', on: ['anne', 'ece'], t: 'Anneannen terlikleriyle içeri giriyor, havadaki bir notayı parmağıyla söndürüyor: “Kuzum, ben kelimesi kelimesine dedim.” Cezveyi üç kez ters çeviriyor. Ertesi gün Ece sahnede kendi sesiyle söylüyor: biraz titrek, biraz detone, tamamen gerçek. Salon ayakta alkışlıyor. Sen en ön sıradasın, cebinde boş bir fincanla.' } } };
