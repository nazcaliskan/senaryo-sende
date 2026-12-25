// Ses arşivi: normalleştirme, cümle eşleşmesi, "her cümle kayıtlı değilse sessiz" kuralı, ses tutarlılığı ve arşiv
// bütünlüğü (hiçbir ElevenLabs kaydı kaybolmaz; oyunun dizinleri arşivle eşzamanlı).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { N } from '../src/stories/_ortak.js';
import { cumleAnahtari, satirCumleleri, satirAnahtar, planBul, sesAnahtari, planSuresi, CUMLE_ARASI } from '../src/audio/ses_arsivi.js';
import { konusanSesi } from '../src/audio/anlatici.js';
import { PROFILLER, profilAnahtari } from '../src/audio/anlatici_sesleri.js';
import { karakterSesi } from '../src/audio/karakter_sesleri.js';
import { arsivOku, dizinler, hizala } from '../scripts/ses-arsivi.mjs';
import { dizinOku } from '../scripts/ses-kapsam.mjs';

const SES = 'public/ses';
const kayitlar = arsivOku();

test('normalleştirme: büyük/küçük (Türkçe), tırnak, kesme, noktalama ve boşluk farkı yok sayılır', () => {
  const a = cumleAnahtari('İyi akşamlar, Kenan’ın annesi.');
  assert.equal(a, cumleAnahtari('iyi  akşamlar Kenan\'ın annesi.'));
  assert.equal(a, cumleAnahtari('“İYİ AKŞAMLAR, KENAN\'IN ANNESİ.”'));
  assert.equal(cumleAnahtari('Işık'), cumleAnahtari('ışık'));
  assert.notEqual(cumleAnahtari('Işık'), cumleAnahtari('isik'));
  assert.equal(cumleAnahtari('Rüzgâr esiyor'), cumleAnahtari('Rüzgar esiyor…'));
  assert.equal(cumleAnahtari('Rüzgar esiyor...'), cumleAnahtari('Rüzgar esiyor.'));
});

test('normalleştirme: soru, ünlem ve düz cümle ayrı; yer tutuculu cümle hiçbir kayda eşleşmez', () => {
  assert.notEqual(cumleAnahtari('Geldin.'), cumleAnahtari('Geldin?'));
  assert.notEqual(cumleAnahtari('Geldin!'), cumleAnahtari('Geldin.'));
  assert.equal(cumleAnahtari('Geldin?”'), cumleAnahtari('geldin ?'));
  assert.equal(cumleAnahtari('{ad}, gel.'), null);
  assert.deepEqual(satirCumleleri('{ad}, gel. Otur.').map(cumleAnahtari), [null, cumleAnahtari('Otur.')]);
  assert.equal(satirAnahtar('{ad}, gel.'), null);
});

test('cümlelere bölme: tırnak içindeki cümleler de ayrı, kısaltma bölünmez', () => {
  assert.deepEqual(satirCumleleri('Okuyorsun: “Bu yalıyı kaybettim. Asıl tapu mahzende.”'), ['Okuyorsun: Bu yalıyı kaybettim.', 'Asıl tapu mahzende.']);
  assert.deepEqual(satirCumleleri('Dr. Ece geldi. Saat 3.15 idi.'), ['Dr. Ece geldi.', 'Saat 3.15 idi.']);
});

const D = {
  d: ['x/a.mp3', 'x/b.mp3', 'y/c.mp3'],
  s: { [satirAnahtar('Kapı çaldı. Kimse yok.')]: 0 },
  c: { [cumleAnahtari('Kapı çaldı.')]: [0, 0.05, 1.2], [cumleAnahtari('Kimse yok.')]: [0, 1.5, 2.4], [cumleAnahtari('Çay soğudu.')]: [2, 0.04, 1.1], [cumleAnahtari('Gel buraya!')]: [1, 3.1, 4.0] }
};

test('satır düzeyi: aynı normalleştirilmiş metin bütün dosyayı çalar', () => {
  assert.deepEqual(planBul(D, '“Kapı çaldı.” Kimse yok…'), { tur: 'satir', parcalar: [{ dosya: 'x/a.mp3', bas: 0, son: null }] });
});

test('cümle düzeyi: her cümle sırayla, başka dosyalardan da; araya doğal duraklama', () => {
  const p = planBul(D, 'Çay soğudu. Kapı çaldı. Gel buraya!');
  assert.equal(p.tur, 'cumle');
  assert.deepEqual(p.parcalar, [{ dosya: 'y/c.mp3', bas: 0.04, son: 1.1 }, { dosya: 'x/a.mp3', bas: 0.05, son: 1.2 }, { dosya: 'x/b.mp3', bas: 3.1, son: 4.0 }]);
  assert.ok(Math.abs(planSuresi(p) - (1.06 + 1.15 + 0.9 + 2 * CUMLE_ARASI)) < 1e-9);
});

test('kural: tek bir cümlesi bile arşivde yoksa satır sessiz (yarım seslendirme yok, kelime birleştirme yok)', () => {
  assert.equal(planBul(D, 'Çay soğudu. Kapı açıldı.'), null);
  assert.equal(planBul(D, 'Kapı çaldı. {ad}, gel.'), null);
  assert.equal(planBul(D, 'Kapı çaldı?'), null);              // tonlama farklı
  assert.equal(planBul(D, 'Çay'), null);                      // cümle parçası değil, bütün cümle
  assert.equal(planBul(null, 'Kapı çaldı.'), null);
});

test('ses tutarlılığı: anlatıcı ve karakter dizinleri ayrı; konuşanın anahtarı kadrodaki/türdeki sesi', () => {
  assert.notEqual(sesAnahtari('a', 'X'), sesAnahtari('k', 'X'));
  for (const w of WORLDS) {
    assert.equal(konusanSesi(w, '*'), 'a_' + PROFILLER[profilAnahtari(w)].elevenlabs.id);
    const ilk = Object.keys(w.cast || {}).find(k => karakterSesi(w.id, k));
    if (ilk && w.id !== 'gece') assert.equal(konusanSesi(w, ilk), 'k_' + karakterSesi(w.id, ilk));
  }
  assert.equal(konusanSesi({ id: 'gece' }, 'ses'), 'k_' + karakterSesi('gece', 'ses') + '~fisilti');   // özel ayarlı ses paylaşılmaz
});

test('hizalama: sessizlikler cümle sonlarına eşlenir; virgül duraklaması karıştırılmaz; eşleşmezse yalnızca bütün satır', () => {
  // "Bir iki üç, dört beş altı. Yedi sekiz dokuz on." 3 sn; virgülde (0,9) ve cümle sonunda (1,55) sessizlik
  const m = 'Bir iki üç, dört beş altı. Yedi sekiz dokuz on.';
  const r = hizala(m, 3.2, [[0, 0.1], [0.85, 0.95], [1.5, 1.8], [3.0, Infinity]]);
  assert.equal(r.cumleler.length, 2);
  const [[, b1, s1], [, b2, s2]] = r.cumleler;
  assert.ok(b1 < 0.1 && s1 > 1.5 && s1 < 1.8 && b2 > 1.5 && b2 < 1.8 && s2 > 3.0, JSON.stringify(r.cumleler));
  assert.equal(hizala(m, 3.2, [[0, 0.1], [3.0, Infinity]]).cumleler, null);                 // cümle arasında sessizlik yok
  assert.deepEqual(hizala('Tek cümle.', 1.5, [[0, 0.1], [1.3, Infinity]]).cumleler, [['Tek cümle.', 0.06, 1.38]]);
});

test('arşiv: her ElevenLabs kaydı arşivde, her arşiv dosyası diskte, ses ve tür üretim kaydıyla aynı', () => {
  assert.ok(kayitlar.length >= 4400, 'arşiv eksik: ' + kayitlar.length);
  const dosyalar = new Set(kayitlar.map(k => k.dosya));
  assert.equal(dosyalar.size, kayitlar.length, 'aynı dosya iki kez');
  for (const id of fs.readdirSync(SES)) {
    if (!fs.statSync(path.join(SES, id)).isDirectory() || id === 'dizin') continue;
    for (const f of fs.readdirSync(path.join(SES, id))) if (f.endsWith('.mp3')) assert.ok(dosyalar.has(id + '/' + f), `arşivde olmayan kayıt: ${id}/${f} (node scripts/ses-arsivi.mjs --kur)`);
  }
  const uretim = JSON.parse(fs.readFileSync('scripts/ses_uretim.json', 'utf8'));
  for (const k of kayitlar) {
    const f = path.join(SES, k.dosya);
    assert.ok(fs.existsSync(f) && fs.statSync(f).size > 500, 'arşiv dosyası yok: ' + k.dosya);
    const [id, ad] = k.dosya.split('/');
    assert.equal(k.ses, uretim[id] && uretim[id][ad.slice(0, -4)], k.dosya + ': ses üretim kaydıyla aynı değil');
    assert.equal(k.tur, k.konusan === N ? 'a' : 'k', k.dosya);
    assert.ok(k.metin && k.sure > 0.2, k.dosya);
    if (k.cumleler) {
      assert.deepEqual(k.cumleler.map(c => c[0]), satirCumleleri(k.metin), k.dosya + ': cümleler metinle aynı değil');
      let onceki = 0;
      for (const [, bas, son] of k.cumleler) { assert.ok(bas >= onceki - 1e-9 && son > bas && son <= k.sure + 1e-9, k.dosya + ' cümle sınırları'); onceki = son; }
    }
  }
});

test('oyunun ses dizinleri (public/ses/dizin) arşivle eşzamanlı (node scripts/ses-arsivi.mjs)', () => {
  const dz = dizinler(kayitlar);
  const disk = fs.readdirSync(path.join(SES, 'dizin')).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)).sort();
  assert.deepEqual(disk, Object.keys(dz).sort());
  for (const [a, d] of Object.entries(dz)) assert.deepEqual(JSON.parse(fs.readFileSync(path.join(SES, 'dizin', a + '.json'), 'utf8')), d, a);
});

test('oyunda eşleşen her kayıt konuşanın sesiyle üretilmiş (bütün hikâyeler, bütün satırlar)', () => {
  const kayit = new Map(kayitlar.map(k => [k.dosya, k]));
  let n = 0;
  for (const w of WORLDS) for (const ep of episodesOf(w)) for (const nd of Object.values(ep.nodes || {})) for (const [k, t] of nd.lines || []) {
    const a = konusanSesi(w, k === N ? '*' : k), d = a && dizinOku(a); if (!d || typeof t !== 'string') continue;
    const p = planBul(d, t); if (!p) continue;
    for (const x of p.parcalar) {
      const r = kayit.get(x.dosya);
      assert.ok(r, x.dosya);
      assert.equal(sesAnahtari(r.tur, r.ses, r.ozel), a, `${w.id}: ${t.slice(0, 40)} başka sesle (${x.dosya})`);
      assert.ok(fs.existsSync(path.join(SES, x.dosya)));
    }
    n++;
  }
  assert.ok(n > 1000, 'arşivden çalınan satır az: ' + n);
});
