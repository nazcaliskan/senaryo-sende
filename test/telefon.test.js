// Telefon ekranı: anlatıcının aktardığı mesajların balona dönmesi (kalıplar) ve yüz yüze konuşmanın dönmemesi.
import { test } from 'node:test';
import assert from 'node:assert/strict';

// telefon.js modül yüklenirken DOM öğelerini arar: en küçük sahte DOM.
const sahte = () => ({
  style: { setProperty() {}, removeProperty() {} }, classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, dataset: {},
  children: [], appendChild(c) { this.children.push(c); }, remove() {}, addEventListener() {}, getBoundingClientRect: () => ({ bottom: 0 }),
  get firstChild() { return { remove: () => this.children.shift() }; }, scrollTop: 0, scrollHeight: 0, textContent: '', className: '', innerHTML: ''
});
globalThis.document ??= { getElementById: () => sahte(), createElement: () => sahte(), baseURI: 'http://localhost/', addEventListener() {} };
globalThis.window ??= { addEventListener() {}, removeEventListener() {} };
const { alintilar, telDugum, telKapat } = await import('../src/ui/telefon.js');

const CAST = {
  baba: { ad: 'Baban', renk: 0x5c6b4a }, anne: { ad: 'Annen', renk: 0xb04a5a }, selin: { ad: 'Selin', renk: 0x6a4c93 },
  ece: { ad: 'Ece', renk: 0x5a8a6a }, kaan: { ad: 'Kaan', renk: 0x3d6e8f }, ege: { ad: 'Ege', renk: 0x1f2a36 },
  ekin: { ad: 'Ekin', renk: 0x8a5a3a }, ilgaz: { ad: 'Ilgaz', renk: 0x4a6a8a }, sarp: { ad: 'Sarp', renk: 0x6a6a4a }, defne: { ad: 'Defne', renk: 0xe0b040 }, su: { ad: 'Su', renk: 0x4a8a9a }
};
// Her örnek kendi sohbetinde: [ad, tur]
function sohbet(ad, tur = 'grup') { telKapat(); telDugum({ tel: { ad, tur }, lines: [] }, CAST); }
const ozet = l => l.map(m => [m.kim === 'ben' ? 'ben' : m.kim.ad, m.t]);

test('mesaj aktaran kalıplar balona döner, gönderen çıkarılır', () => {
  const ornek = [
    // [sohbet, tür, satır, önceki anlatı, beklenen]
    ['Karacalar', 'grup', 'Mesaj aynen şu: “Rıza Usta, hamur yine oturdu. Gülten duymasın.”', 'En üstte babanın mesajı. Evet, babanın.', [['Baban', 'Rıza Usta, hamur yine oturdu. Gülten duymasın.']]],
    ['Karacalar', 'grup', 'Ekran yanıyor, yeni satır düşüyor: “Nurten: Gülten sen biliyor muydun?”', '', [['Nurten', 'Gülten sen biliyor muydun?']]],
    ['Karacalar', 'grup', 'Sonra kırk yedi mesaj. Nurten Teyze: “Hangi fırın Nihat?”', '', [['Nurten Teyze', 'Hangi fırın Nihat?']]],
    ['Karacalar', 'grup', 'Bir dakika sonra Selin yazıyor: “Yarın saat onda Moda’da.”', '', [['Selin', 'Yarın saat onda Moda’da.']]],
    ['Karacalar', 'grup', 'Mesajın altı bir süre boş kalıyor. Sonra Selin tek satır yazıyor: “Panik yok.”', '', [['Selin', 'Panik yok.']]],
    ['Selin', 'dm', 'Normal, sakin, tablo gibi: “Yanlışlıkla bir şey attım, sildim.”', 'Bir dakika sonra Selin yazıyor.', [['Selin', 'Yanlışlıkla bir şey attım, sildim.']]],
    ['Selin', 'dm', '“Gizem, ona söylemem lazım.”', 'Önizleme kilit ekranında iki satır olarak beliriyor, sonra kesiliyor:', [['Selin', 'Gizem, ona söylemem lazım.']]],
    ['Ece', 'dm', 'Annenden mesaj: “Kapıyı iki kez kilitle.” Bir de: “Reçeli paylaştın mı?”', '', [['Annen', 'Kapıyı iki kez kilitle.'], ['Annen', 'Reçeli paylaştın mı?']]],
    ['Ece', 'dm', 'Titreyen parmaklarla yazıyorsun: “Evde misin?” Cevap hemen: “Hayır, işteyim. Neden?”', '', [['ben', 'Evde misin?'], ['Ece', 'Hayır, işteyim. Neden?']]],
    ['Mesajlar', 'dm', 'Tolga’dan mesaj: “Bilgilendirme: arabuluculuk başvurusu yapılmıştır.”', '', [['Tolga', 'Bilgilendirme: arabuluculuk başvurusu yapılmıştır.']]],
    ['Mesajlar', 'dm', 'Mesajı gönderiyorsun. Defne üç saniyede bir onay işaretiyle “Ortak” yazıyor. Sonra bir şey daha: “Termos iki kişilik.”', '', [['Defne', 'Ortak'], ['Defne', 'Termos iki kişilik.']]],
    ['Mesajlar', 'dm', 'Ozan’ın mesajında bir ek var: “sunum_v3.pdf” Altında: “Kuzen, haberin olsun.”', '', [['Ozan', 'sunum_v3.pdf'], ['Ozan', 'Kuzen, haberin olsun.']]],
    ['Mesajlar', 'dm', 'Ilgaz 04:40’ta: “Uyuyamadım.” Sarp 04:55’te: “Kitabın dördüncü bölümü.”', '', [['Ilgaz', 'Uyuyamadım.'], ['Sarp', 'Kitabın dördüncü bölümü.']]],
    ['Mesajlar', 'dm', 'Ekin’e fotoğrafı atıyorsun. Bir dakika sonra: “Ne?!” Sonra: “Adını sen koy.”', '', [['Ekin', 'Ne?!'], ['Ekin', 'Adını sen koy.']]],
    ['Mesajlar', 'dm', 'Saat 07:40’ta Su gruba yazmış: “Bugün dekanlığa gelecek misiniz?”', '', [['Su', 'Bugün dekanlığa gelecek misiniz?']]],
    ['Aile', 'grup', 'Sonra teyzen sana yazıyor, grupta: “Sen ne zaman terfi alıyorsun?”', '', [['Teyzen', 'Sen ne zaman terfi alıyorsun?']]],
    ['Site', 'grup', 'Doğan Bey Antalya’dan: “NE OLUYOR ARKADAŞLAR”', 'Grup titriyor, yeni mesaj.', [['Doğan Bey', 'NE OLUYOR ARKADAŞLAR']]],
    ['Hülya Hanım', 'dm', '“Bende değil anne.”', 'Üç kelime yazıyor. Parmağı gönder tuşunda asılı kalıyor. Sonra basıyor. İki mavi tik.', [['ben', 'Bende değil anne.']]],
  ];
  for (const [ad, tur, satir, onceki, beklenen] of ornek) {
    sohbet(ad, tur);
    assert.deepEqual(ozet(alintilar(satir, onceki)), beklenen, satir);
  }
});

test('gönderen yoksa: grupta grubun adı, genel listede Bilinmeyen', () => {
  sohbet('Karacalar', 'grup');
  assert.deepEqual(ozet(alintilar('Bildirim: “Toplantı yarın.”')), [['Karacalar', 'Toplantı yarın.']]);
  sohbet('Mesajlar', 'dm');
  assert.deepEqual(ozet(alintilar('Telefonun titriyor, bir mesaj: “Kapıdayım.”')), [['Bilinmeyen', 'Kapıdayım.']]);
});

test('yanlış pozitif yok: yüz yüze konuşma, kâğıt/ilan/yorum, sistem satırı, grup adı', () => {
  const ornek = [
    ['Mesajlar', 'dm', 'Ece: “Annemi sen mi karşılayacaksın?” Yorgun bir gülüş: “Annem seni sever.”', 'Ece telefonu masaya bırakıyor.'],
    ['Mesajlar', 'dm', 'Kaan eşikten: “Bunları yarın annem görecek mi?” Ece: “Bilmiyorum.” Kaan gülümsüyor.', ''],
    ['Mesajlar', 'dm', 'Kaan: “Arabulucu ne?” Ece anlatıyor. Kaan: “Ben de gelebilir miyim?”', 'Tolga’dan mesaj geldi.'],
    ['Mesajlar', 'dm', 'Kaan kavanozu masaya döküyor. Ece’ye: “Reçel ve yoğurt.” Sana: “Kapüşonlunun kirası.”', ''],
    ['Mesajlar', 'dm', 'Ece okuyor: “Arabulucu. Annem yarın geliyor.”', 'Tolga’dan mesaj: bilgilendirme.'],
    ['Karacalar', 'grup', 'Selin tabloya “karaoke” yazıyor, siliyor, yine yazıyor. “Ben şarkı söylemem” diyor.', ''],
    ['Karacalar', 'grup', 'Mutfaktan annenin sesi: “Kim kalktı? Telefonumu getirin!”', 'Ekranda aile grubu, yeni mesaj.'],
    ['Karacalar', 'grup', 'Altında gri yazı: “Bu mesaj silindi.” Ama sadece babanın telefonundan.', ''],
    ['Karacalar', 'grup', 'Buzdolabında annenin kâğıdı: “Düğüne doksan bir gün.”', ''],
    ['Karacalar', 'grup', 'Arda basamağa, yanına oturuyor: “Kuzguncuk’a son otobüs on bir buçukta.”', 'Sonra özelden Ege yazıyor.'],
    ['Karacalar', 'grup', 'Telefonu elinden kayıyor ve ekranı yanıyor: “Defter: Babam her şeyi duymuş.”', 'Arabada Arda uyuyor.'],
    ['Mesajlar', 'dm', 'Fısıltı’nın son gönderisi: on bin yorum. “Pilavustası mı?!” “Cesaret.” “Asla affetmem.”', ''],
    ['Mesajlar', 'dm', 'Telefonunda sayfanın üstünde “Bu hesap mevcut değil” yazıyor.', ''],
    ['Mesajlar', 'dm', 'Biri bir ilan paylaşmış: “Moda’ya beş dakika, günlük kiralık.”', ''],
    ['Satış Ops 💪', 'grup', 'Telefonun titriyor. WhatsApp grubu. “Satış Ops 💪.” Kırk iki kişi.', ''],
    ['Satış Ops 💪', 'grup', 'Grupta bir bildirim daha: “Burcu Tezel, Deniz adlı kişiyi gruptan çıkardı.”', ''],
    ['Satış Ops 💪', 'grup', 'Eda’nın “her şeyi”si bir sezonluk dizidir.', 'Sonra Eda yazıyor.'],
    ['Eda', 'dm', 'Hoparlöre konuşuyorsun. Tek kelime: “Sarp.” Sonra: “Kaydetme.”', 'Telefonda yeni mesaj.'],
  ];
  for (const [ad, tur, satir, onceki] of ornek) {
    sohbet(ad, tur);
    assert.deepEqual(ozet(alintilar(satir, onceki)), [], satir);
  }
  telKapat();
});
