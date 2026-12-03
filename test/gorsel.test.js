// Görsel anlatım: eşleme kuralları, yanlış pozitifler, mesaj ayıklama, seçici sınırları, çizimler.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { esle, puanla, ruhEsle, satirAday, acikGorsel, delilEsle, TURLER, gonderen, alinti } from '../src/gorsel/kurallar.js';
import { Secici } from '../src/gorsel/secici.js';
import { insertSVG, sar } from '../src/gorsel/ciz.js';

const tur = (m, o) => (esle(m, o) || {}).tur || null;

test('en az 30 insert türü var ve hepsi çizilebiliyor', () => {
  const turler = Object.keys(TURLER);
  assert.ok(turler.length >= 30, turler.length + ' tür');
  for (const t of turler) {
    const s = insertSVG(t, { kim: 'Selim', mesaj: 'Neredesin? <b>&</b>', saat: [7, 2], tutar: '17.000 TL', gun: { sayi: 9, alt: 'gün' }, baslik: 'TAPU' });
    assert.match(s, /^<svg[^>]+viewBox="0 0 240 \d+"/, t);
    assert.ok(!s.includes('<b>'), t + ': metin kaçışlı olmalı');
    assert.ok(!/NaN|undefined/.test(s), t + ': NaN/undefined');
  }
});

test('anahtar sözcüklerden doğru tür', () => {
  const ornek = {
    'Selim’den bir mesaj geliyor: “Neredesin?”': 'bildirim',
    'Telefonun titriyor; bankadan bir mesaj:': 'bildirim',
    'Aile grubunda bir bildirim: Turgut Dayı yazıyor.': 'grup',
    'Telefonun çalıyor; ekranda Kenan’ın adı.': 'arama',
    'Masada mühürlü bir zarf duruyor.': 'zarf',
    'Mektubu ikinci kez okuyorsun.': 'mektup',
    'Sabah gazetesinin manşeti tek kelime.': 'gazete',
    'Anahtarı kilide sokuyorsun.': 'anahtar',
    'Tam o sırada kapı çalıyor.': 'kapi',
    'Gelen kutusunda patronundan bir e-posta var.': 'eposta',
    'İlk maaşın hesabına yattı: 17.002 lira.': 'bordro',
    'Yanına ince belli bir çay bırakıyor.': 'cay',
    'Fincanı kapatıp tabağın üstüne çeviriyor.': 'fal',
    'Pencerenin önünde bir şimşek çakıyor.': 'simsek',
    'Kolundaki hastane bilekliğinde adı yazıyor.': 'bileklik',
    'Duvardaki siyah beyaz fotoğrafa bakıyorsun.': 'cerceve',
    'Vapurun düdüğü iskeleyi titretiyor.': 'vapur',
    'Güvenlik kamerası kayıtlarını geri sarıyor.': 'kamera',
    'Kutunun içinde bir alyans var.': 'yuzuk',
  };
  for (const [m, t] of Object.entries(ornek)) assert.equal(tur(m), t, m);
});

test('yanlış pozitifler: deyimler ve benzer sözcükler insert çıkarmaz', () => {
  for (const m of [
    'Kanı donuyor; ne diyeceğini bilmiyorsun.',
    'Bir grup turist iskelenin önünden geçiyor.',
    'Kahverengi paltosunu düzeltiyor.',
    'Piyanonun telleri teker teker patlıyor; bir nota uzun uzun çınlıyor.',
    'Bu, anahtar soru.',
    'Bütün emekleri paramparça oldu.',
    'Sana bir mesaj vermek istiyor ama kelimeleri bulamıyor.',
    'Önemli olan aynı kan değil, aynı sofra.',
    'Bir şey arıyorsun ama ne olduğunu bilmiyorsun.',
    'Gülümseyip başını sallıyor.',
  ]) assert.equal(tur(m), null, m);
});

test('karakter satırında daha yüksek eşik', () => {
  assert.equal(tur('Bir kahve içelim mi?', { anlatici: false }), null);
  assert.equal(tur('Bir kahve içelim mi?'), 'kahve');
  assert.equal(tur('Mektubu kim yazdı?', { anlatici: false }), 'mektup');
});

test('mesaj ayıklama: gönderen ve alıntı insert içine yazılır', () => {
  const a = esle('Hatice’den bir mesaj geliyor, “Vardın mı?”, bir dakika sonra bir tane daha.');
  assert.equal(a.veri.kim, 'Hatice'); assert.equal(a.veri.mesaj, 'Vardın mı?');
  assert.equal(gonderen('Telefonuna icra müdürlüğünden bir mesaj daha düşüyor: “6 gün.”'), 'İcra müdürlüğü');
  assert.equal(gonderen('Kayıtlı olmayan bir numaradan bir mesaj geliyor.'), 'Bilinmeyen numara');
  assert.equal(gonderen('“Neden?” diye mesaj yazıyorsun; tek tik.'), 'Sen');
  // konuşma alıntısı mesaj sayılmaz
  assert.equal(alinti('“Baba, gruba yazmışsın” diyorsun.'), null);
  // "…bir mesaj:" ile biten satır: mesaj sonraki satırda
  assert.equal(esle('Telefonun titriyor; bankadan bir mesaj:').veri.bekle, true);
});

test('telefon (tel) düğümünde telefon türleri gösterilmez', () => {
  assert.equal(tur('Selim’den bir mesaj geliyor: “Neredesin?”', { tel: true }), null);
  assert.equal(tur('Masada bir zarf var, telefonun titriyor.', { tel: true }), 'zarf');
});

test('açık işaretleme: satırın 4. öğesi ve düğüm alanı', () => {
  assert.deepEqual(acikGorsel('mektup'), { tur: 'mektup', veri: {}, acik: true });
  assert.equal(acikGorsel('yok_boyle'), null);
  const d = { lines: [['*', 'Sessizlik.'], ['*', 'Kimse konuşmuyor.']], gorsel: { tur: 'gazete', t: 'YALI SATILDI', satir: 1 } };
  assert.equal(satirAday(d.lines[0], d, null, 0), null);
  assert.equal(satirAday(d.lines[1], d, null, 1).veri.mesaj, 'YALI SATILDI');
  assert.equal(satirAday(['*', 'Masada bir zarf.', '', false], {}, null, 0), null);
  assert.equal(satirAday(['*', 'Masada bir zarf.'], { gorsel: false }, null, 0), null);
  assert.equal(satirAday(['*', 'Sessizlik.', '', 'anahtar'], {}, null, 0).tur, 'anahtar');
});

test('delil kartı: düğüm delili satırda anılınca', () => {
  const dunya = { deliller: { atki: { ad: 'Kesik atkı', t: 'Halkada kalan düğüm.' } } };
  const a = delilEsle('Kesik atkıyı ışığa tutuyorsun.', { delil: 'atki' }, dunya);
  assert.equal(a.tur, 'delil'); assert.equal(a.veri.baslik, 'Kesik atkı');
});

test('ruh hâli olayları', () => {
  assert.equal(ruhEsle('Tam o anda ışıklar sönüyor.').etki, 'karanlik');
  assert.equal(ruhEsle('Elektrik kesildi, buzdolabı sustu.').etki, 'karanlik');
  assert.equal(ruhEsle('Yağmur başlıyor, önce iri damlalarla.').etki, 'yagmur');
  assert.equal(ruhEsle('Bir şimşek odayı aydınlatıyor.').etki, 'simsek');
  assert.equal(ruhEsle('Sabah oluyor; martılar dönüyor.').mood, 'safak');
  assert.equal(ruhEsle('Dün yağmur yağmıştı diyor.'), null);
});

test('seçici: bombardıman yok, aynı tür art arda tekrarlanmaz', () => {
  const s = new Secici(), z = { tur: 'zarf', veri: {} }, a = { tur: 'anahtar', veri: {} };
  assert.equal(s.dene(z, 0), true);
  assert.equal(s.dene(a, 5), false, 'çok yakın');
  assert.equal(s.dene(z, 40), false, 'aynı tür kısa sürede');
  assert.equal(s.dene(a, 40), true);
  // dakikada en çok 3
  const t = new Secici({ aralik: 0 }); let n = 0;
  for (let i = 0; i < 20; i++) if (t.dene({ tur: Object.keys(TURLER)[i], veri: {} }, i * 3)) n++;
  assert.ok(n <= 3, n + ' insert / dakika');
  // açık işaretleme sınırları aşar
  assert.equal(s.dene({ tur: 'gazete', veri: {}, acik: true }, 41), true);
  // aynı mesaj ikinci kez gösterilmez; yeni mesaj gösterilebilir
  const m = new Secici();
  assert.equal(m.dene({ tur: 'bildirim', veri: { mesaj: 'A' } }, 0), true);
  assert.equal(m.dene({ tur: 'bildirim', veri: { mesaj: 'A' } }, 100), false);
  assert.equal(m.dene({ tur: 'bildirim', veri: { mesaj: 'B' } }, 50), true);
});

test('sözcük kaydırma taşınca üç nokta koyar', () => {
  const s = sar('bir iki üç dört beş altı yedi sekiz dokuz on', 10, 2);
  assert.equal(s.length, 2); assert.ok(s[1].endsWith('…'));
});

test('puanla sıralı döner', () => {
  const p = puanla('Zarfın içinden bir anahtar ve bir fotoğraf çıkıyor.');
  assert.equal(p[0].tur, 'zarf'); assert.ok(p.length >= 3);
});
