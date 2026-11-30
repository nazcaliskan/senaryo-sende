import { N } from './_ortak.js';

export default { id: 'racon', ad: 'Barış Masası', tur: 'Mafya draması', sure: 'kısa bölüm · 3 dk', renk: '#e0584f', set: 'gazino',
  ozet: 'Eski bir gazino, yirmi yıllık kavgayı bitirecek bir masa ve ortadan kaybolan kehribar bir tespih. Sen babanın sağ kolusun.',
  cast: { kadir: { ad: 'Kadir Baba', renk: 0x16161c, sac: 0xb9b6b0, ek: ['biyik', 'kravat'] }, sahin: { ad: 'Şahin Reis', renk: 0x6e1f2c, sac: 0x1c1410, ek: ['biyik'] }, nejat: { ad: 'Gazinocu Nejat', renk: 0xe9e4d6, sac: 0x4a3524, ek: ['kravat'] } },
  start: 'n1', nodes: {
    n1: { on: ['kadir', 'sahin'], lines: [
      [N, 'Gece yarısı, eski bir gazino. İki ailenin yirmi yıllık kavgası bu masada bitecek. Sen Kadir Baba’nın sağ kolusun; sandalyesinin hemen arkasında duruyorsun.'],
      ['sahin', 'Kadir, el sıkışmadan önce bir mesele var. Rahmetli babamın kehribar tespihi az önce masadaydı. Şimdi yok.'],
      ['kadir', 'Benim masamda hırsızlık olmaz Şahin. Adamlarıma kefilim.'],
      [N, 'Salondaki herkes yavaşça ceketinin iç cebine uzanıyor. Bütün gözler sende.']],
      ipucu: 'Aramak seni suçluya, blöf ise riske götürür.',
      choices: [['Öne çık: “Kimse kıpırdamasın. Tespihi ben bulacağım.”', 'ara'], ['Blöf yap: “Tespih bende. Emanet aldım.”', 'blof']] },
    ara: { on: ['nejat', 'sahin'], mood: 'gergin', lines: [
      [N, 'Salonu dolaşıyorsun. Garsonlar, çalgıcılar, kapıdaki adamlar. Kimsede yok. Sonra bir şey dikkatini çekiyor.'],
      [N, 'Gazinocu Nejat terliyor. İki aile yeniden savaşırsa bu semtteki bütün mekânlar ona kalacak.'],
      ['nejat', 'Bana niye öyle bakıyorsun delikanlı? Ben burada ev sahibiyim. Buyurun, ikramlarım olsun.']],
      ipucu: 'Terleyen her zaman suçlu mudur? Salonda konuşabilen bir tanık daha var.',
      choices: [['Nejat’ın ceketini herkesin önünde ara', 'e1'], ['Sahnenin yanındaki papağan kafesine bak', 'e3']] },
    blof: { on: ['kadir', 'sahin'], mood: 'gergin', lines: [
      [N, 'Salon donuyor. Kadir Baba yavaşça sana dönüyor. Bakışında hem öfke hem merak var.'],
      ['sahin', 'Emanet mi aldın? O zaman emaneti masaya koy evlat. Hemen.'],
      [N, 'Cebinde tespih yok. Ama zaman kazandın: gözün, sahnenin yanından sessizce kapıya süzülen Gazinocu Nejat’a takılıyor.']],
      ipucu: 'Blöfü vaktinde bırakmayı bilen kazanır.',
      choices: [['Nejat’ı işaret et: “Emanet onda. Kapıdan çıkmadan durdurun.”', 'e4'], ['Blöfü sürdür: “Tespihi sabah, helalleşince vereceğim.”', 'e2']] },
    e1: { odul: { ad: 'Reis Yüzüğü' }, end: 'klasik', ad: 'Yeni Reis', on: ['kadir', 'sahin'], t: 'Tespih Nejat’ın iç cebinden çıkıyor. Salon uğulduyor. Şahin Reis tespihi alıp alnına götürüyor, sonra sana dönüyor: “Bu çocuk bu gece iki aileyi de kurtardı.” Kadir Baba kendi yüzüğünü çıkarıp parmağına takıyor. Jenerikte ağır çekimde gazinodan çıkıyorsun. Arkanda iki aile, yan yana.' },
    e2: { odul: { ad: 'Tek Kehribar Tanesi' }, end: 'karanlik', ad: 'Sabaha Kadar', mood: 'gece', on: [], t: 'Blöf sabaha kadar dayanmıyor. Gün ağarırken iki aile yine düşman; sen iki tarafın arasında tek başınasın. İlk vapurla şehirden ayrılıyorsun. Güvertede elini cebine atıyorsun: içinde tek bir kehribar tanesi var. Onu oraya kimin koyduğunu hiçbir zaman öğrenemiyorsun. Final sahnesi: martılar, sis, bitiş yazısı.' },
    e3: { odul: { ad: 'Papağan Tüylü Fötr', aks: 'fotr' }, end: 'sapma', ad: 'Papağan', mood: 'disko', on: ['kadir', 'sahin', 'nejat'], t: 'Kafesin dibinde kehribar taneleri parlıyor. Gazinonun papağanı Cevdet tespihi yuvasına taşımış. İki reis kafesin önünde yan yana duruyor. Cevdet ikisine bakıp bağırıyor: “Barış! Barış!” Salon kahkahaya boğuluyor. Altı ay sonra iki aile ortak bir iş kuruyor: semtin en büyük kuş pazarı. Mafya draması bitti; yeni sezon bir aile komedisi.' },
    e4: { odul: { ad: 'İşaretli İskambil Kâğıdı' }, end: 'klasik', ad: 'Kumarbaz', on: ['kadir', 'sahin'], t: 'Nejat kapıda yakalanıyor, tespih cebinden çıkıyor. Şahin Reis sana uzun uzun bakıyor: “Elinde hiçbir şey yokken masaya oturdun. Ya çok cesursun ya çok deli.” Kadir Baba gülüyor: “İkisi de.” O geceden sonra semtte adın değişiyor: artık herkes sana Blöf diyor.' } } };
