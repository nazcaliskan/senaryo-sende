import { N } from '../_ortak.js';

// Sırr-ı Sahil'in sonları. İlk beşi eskiden 1. bölümün sonundaydı; hepsi 10. bölümde ("Mühür Kalkınca") kullanılır
// (bolum10.js bunları aynı kimlik, ad ve ödülle, sezona göre yeniden yazılmış metinlerle genişletir). Koleksiyonda kilitli görünürler; eski oyuncuların bulduğu sonlar
// (ve kazandığı Kaptan Şapkası) aynı anahtarla korunur.
// Plan: Sofradaki Sandalye (s_hala), İki İmza (s_imza), Kalfa (s_kalfa), Küller (s_kuller),
// gizli son Boğaz'ın Altında (s_deniz; yalnızca `anahtar` oyuncudaysa ve demir kapı görüldüyse), Yalnız Vâris (yazılacak).
export const sonlar = {
  s_hala: { odul: { ad: 'Gümüş Sofra Takımı' }, end: 'klasik', ad: 'Sofradaki Sandalye', set: 'bahce', on: ['muzeyyen', 'hatice', 'kenan'], t: 'Hatice sofraya oturuyor; kırk yıldır servis yaptığı masada ilk kez kendi tabağı var. Tapu Rıfat Efendi adına olduğu için ipotek düşüyor, banka geri çekiliyor. Kenan’ın borcu yerinde duruyor ama artık tek başına taşımıyor: babaannen yüzüğünü, sen arabanı, Hatice halan birikimini masaya koyuyor. Müzeyyen Hanım o kışı çıkaramıyor. Vasiyetinde tek cümle var: “Yalı, sofrasında oturan herkesindir.”' },
  s_imza: { odul: { ad: 'İmzalı İfade Tutanağı' }, end: 'klasik', ad: 'İki İmza', set: 'iskele', on: ['selim'], t: 'Savcılık koridorunda yan yana oturuyorsunuz. Selim ifadesini imzalıyor, sen tanık olarak. Nevzat Arslan’ın otel zinciri bir hafta içinde tekliften çekiliyor, banka dosyayı kapatıyor. Selim’in telefonu o günden sonra babasından hiç çalmıyor. Bir akşam iskelede, üç yıl önce seni bıraktığı yerde duruyor. “Bu sefer gitmeden önce soracağım” diyor. “Kalabilir miyim?” Cevabını sezon finaline saklıyorsun.' },
  s_kalfa: { odul: { ad: 'Pirinç Anahtar' }, end: 'buruk', ad: 'Kalfa', set: 'bahce', on: ['hatice', 'muzeyyen'], t: 'Hatice Kalfa mektubu katlayıp göğsüne koyuyor, tapuyu ise sana geri veriyor: “Tapuyla bankayı durdur. Mektup bende kalsın. Ben kırk yıldır bu evin kızıyım zaten; bunu bir kâğıdın söylemesine ihtiyacım yok.” Yalı kurtuluyor. Hatice ertesi sabah yine herkesten önce kalkıp çayı demliyor. Babaannen fincanı alırken elini bir an fazla tutuyor. İkisi de tek kelime etmiyor. Bazı sırlar söylenmeden de biliniyor.' },
  s_kuller: { odul: { ad: 'Bir Avuç Kül' }, end: 'karanlik', ad: 'Küller', set: 'mahzen', mood: 'gece', on: ['kenan'], t: 'Kâğıtlar avucunda kıvrılıp küle dönüyor. Hatice Kalfa hiçbir şey demiyor; boynundaki anahtarı çıkarıp sandığın üstüne bırakıyor. Yalı on gün sonra Arslan Otelleri’ne satılıyor, borç kapanıyor, hesabınıza sekiz haneli bir para yatıyor. Babaannen gerçeği hiç öğrenmiyor. Hatice bir sabah küçük bir valizle bahçe kapısından çıkıyor ve arkasına bakmıyor. Yıllar sonra o otelin lobisinde kahve içerken duvarda çerçevelenmiş eski bir pirinç anahtar görüyorsun. Altında “yalının hatırası” yazıyor.' },
  s_deniz: { odul: { ad: 'Kaptan Şapkası', aks: 'kaptan' }, end: 'sapma', ad: 'Boğaz’ın Altında', set: 'mahzen', mood: 'sualti', on: ['hatice'], t: 'Demir kapı gıcırdayarak açılıyor. Arkasında dar bir tünel, tünelin ucunda da pirinç kaplama, küçük bir denizaltı var. Üstünde “Karahanlı I” yazıyor. Kaptan koltuğunda dedenin şapkası ve bir not duruyor: “Tapular, borçlar, kumar masaları... Hepsi yukarıda kalsın. Asıl miras bu.” Hatice Kalfa şapkayı başına takıp motoru çalıştırıyor. Aile draması burada bitiyor. Yeni sezonun adı: Boğaz’ın Altında Yirmi Bin Kulaç.' },
  // 10. bölümde eklenen altıncı son (metni bolum10.js içinde).
  s_varis: { end: 'buruk', ad: 'Yalnız Vâris', set: 'yali', mood: 'gece', odul: { ad: 'Tek Kişilik Fincan' }, t: '' },
};

// Eski 1. bölümde sonlara götüren sahneler. 10. bölüm yazılırken başvuru için duruyor; oyunda kullanılmıyor.
export const taslak = {
  b3c: { set: 'mahzen', on: ['kenan', 'hatice'], mood: 'gergin', lines: [
    ['kenan', 'Demek öyle. Yalı bizim bile değilmiş. Ben kimin için batırdım kendimi?'],
    ['kenan', '{ad}, dinle beni. O kâğıtlar ortaya çıkarsa babaannem bu gece ölür. Kocasının kırk yıllık yalanını kaldıramaz. İpotek düşerse banka dolandırıcılıktan peşime düşer. Ben hapse girerim.'],
    [N, 'Kenan sehpadaki mumu alıp kâğıtlara doğru uzatıyor. Eli titriyor. Ağlıyor; çocukluğunuzdan beri onu ilk kez ağlarken görüyorsun.'],
    ['kenan', 'Yak gitsin. Ne olur. Hiçbir şey olmamış gibi devam edelim.']],
    ipucu: 'Üç yol, üç ayrı son. Babaannenin ne bildiğini görmek istiyorsan yalanı durdur.',
    choices: [{ t: 'Bileğini tut: “Yeter ağabey. Bu ev yalanla ayakta durmayacak.”', to: 'b4', toast: 'Kenan mumu bıraktı.' },
              { t: 'Kâğıtları Hatice Kalfa’ya uzat: “Karar senin. Bu senin hayatın.”', to: 's_kalfa' },
              { t: 'Mumu ağabeyinin elinden al ve kâğıtları kendin yak', to: 's_kuller' }] },
  b4: { set: 'bahce', bolum: 'Bölüm 4 · Sabah', on: ['muzeyyen', 'hatice', 'kenan'], lines: [
    [N, 'Sabah. Babaannen bahçeye, kahvaltı masasına inmiş. Yüzü solgun ama sırtı dik. Tapuyu ve mektubu önüne koyuyorsun.'],
    [N, 'Okuyor. Bitiriyor. Gözlüğünü çıkarıyor. Bahçede kuş sesinden başka ses yok.'],
    ['muzeyyen', 'Kırk yıldır aynı çatının altında yaşadığım kadının kim olduğunu bilmediğimi mi sandınız?'],
    ['muzeyyen', 'Gözleri onun gözleri. Yürüyüşü onun yürüyüşü. Ben onu bu evden göndermedim; yanımda tuttum. Affedemedim ama gönderemedim de.'],
    ['hatice', 'Hanımım...'],
    ['muzeyyen', 'Hanımım deme artık Hatice. Otur şu sofraya.']], next: 'b4r' },
  b4r: { route: [['selim', 'b4s'], ['', 's_hala']] },
  b4s: { set: 'bahce', on: ['selim', 'muzeyyen', 'kenan'], lines: [
    [N, 'Bahçe kapısı açılıyor. Selim. Bir elinde babasının hazırlattığı satış sözleşmesi, öbür elinde sararmış bir kâğıt var.'],
    ['selim', 'Müzeyyen Hanım, babamın 1984’teki o masada hile yaptığını gösteren senedi kasasından aldım. Bunu savcılığa götürürsem otel de banka da geri çekilir. Babam da beni evlatlıktan siler.'],
    [N, 'Selim sana bakıyor. Karar yine sende.']],
    ipucu: 'İkisi de yalıyı kurtarır. Fark, Selim’in ödeyeceği bedelde.',
    choices: [{ t: '“Götür. Ben de seninle geliyorum.”', to: 's_imza' },
              { t: '“Götürme. Babanla arandaki köprüyü ben yaktırmam. Tapu bize yeter.”', to: 's_hala' }] }
};
