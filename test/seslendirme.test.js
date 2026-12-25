// Seslendirme (ElevenLabs) ve kayıtlı efektler: manifest bütünlüğü, karakter-ses eşlemesinin tutarlılığı, efekt dosyaları.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { N } from '../src/stories/_ortak.js';
import { satirAnahtari, satirKimligi } from '../src/audio/anlatici.js';
import { SESLER, ESLEME, karakterSesi } from '../src/audio/karakter_sesleri.js';
import { PROFILLER, profilAnahtari } from '../src/audio/anlatici_sesleri.js';
import { EFEKTLER, EFEKT_KLASOR, EFEKT_UZANTI, olayEfekti } from '../src/audio/efekt.js';
import { seslenecekSatirlar } from '../scripts/seslendir.mjs';

const SES = 'public/ses';
const oku = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const hikayeler = fs.existsSync(SES) ? fs.readdirSync(SES).filter(d => fs.existsSync(path.join(SES, d, 'manifest.json'))) : [];

test('satır kimliği: anlatıcıda metnin özeti, karakterde anahtar|metin', () => {
  assert.equal(satirAnahtari(N, 'Kapı çaldı.'), satirKimligi('Kapı çaldı.'));
  assert.equal(satirAnahtari('eda', 'Selam.'), satirKimligi('eda|Selam.'));
  assert.notEqual(satirAnahtari('eda', 'Selam.'), satirAnahtari('sarp', 'Selam.'));
});

// Ses arşivi: ElevenLabs'e ödenmiş hiçbir kayıt atılmaz. Hikâye yeniden yazılınca eski satırın kaydı bugünkü metne
// uymayabilir; o kayıt arşivde kalır (başka satırlarda cümle cümle ya da aynen yeniden kullanılır), "sahipsiz" sayılmaz.
test('manifest: her dosya var ve boş değil; klasördeki her mp3 manifestte (arşivde) kayıtlı', () => {
  assert.ok(hikayeler.length > 0, 'hiç seslendirilmiş hikâye yok');
  for (const id of hikayeler) {
    assert.ok(WORLDS.find(x => x.id === id), 'manifest olan ama hikâyesi olmayan klasör: ' + id);
    const m = oku(path.join(SES, id, 'manifest.json'));
    for (const [k, dosya] of Object.entries(m)) {
      assert.match(k, /^[0-9a-f]{8}$/, `${id}: manifest kimliği bozuk: ${k}`);
      const f = path.join(SES, id, dosya);
      assert.ok(fs.existsSync(f) && fs.statSync(f).size > 500, `${id}: ${dosya} yok ya da boş`);
    }
    // klasördeki her mp3 manifestte olmalı (kaydı bilinmeyen dosya kalmasın)
    const dosyalar = new Set(Object.values(m));
    for (const f of fs.readdirSync(path.join(SES, id))) if (f.endsWith('.mp3')) assert.ok(dosyalar.has(f), `${id}: manifestte olmayan dosya ${f}`);
  }
});

test('ses arşivi: üretilmiş (scripts/ses_uretim.json) hiçbir kayıt silinmemiş', () => {
  const f = 'scripts/ses_uretim.json'; if (!fs.existsSync(f)) return;
  for (const [id, satirlar] of Object.entries(oku(f))) {
    const m = fs.existsSync(path.join(SES, id, 'manifest.json')) ? oku(path.join(SES, id, 'manifest.json')) : {};
    for (const k of Object.keys(satirlar)) {
      assert.ok(m[k], `${id}: üretilmiş ${k} manifestten çıkarılmış (ses kayıtları silinmez, arşivde kalır)`);
      assert.ok(fs.existsSync(path.join(SES, id, m[k])), `${id}: üretilmiş ${m[k]} silinmiş (git geçmişinden geri getirin)`);
    }
  }
});

test('yer tutuculu satırlar ve telefon mesajları seslendirilmez', () => {
  for (const id of hikayeler) {
    const w = WORLDS.find(x => x.id === id), m = oku(path.join(SES, id, 'manifest.json'));
    for (const ep of episodesOf(w)) for (const n of Object.values(ep.nodes || {})) for (const l of n.lines || []) {
      const k = satirAnahtari(l[0], l[1]);
      if (/\{[a-zA-Z]+\}/.test(l[1])) assert.ok(!m[k], `${id}: yer tutuculu satır seslendirilmiş: ${l[1].slice(0, 40)}`);
    }
  }
});

test('karakter sesleri: her konuşan karakterin sesi var, havuzda tanımlı, hikâye içinde ayırt edilir', () => {
  for (const w of WORLDS) {
    const konusan = new Set();
    for (const ep of episodesOf(w)) for (const n of Object.values(ep.nodes || {})) for (const l of n.lines || []) if (l[0] !== N) konusan.add(l[0]);
    const anlatici = PROFILLER[profilAnahtari(w)].elevenlabs.id;
    const kullanim = {};
    for (const k of konusan) {
      const ses = karakterSesi(w.id, k);
      assert.ok(ses, `${w.id}.${k}: ses atanmamış`);
      assert.ok(SESLER[ses], `${w.id}.${k}: ${ses} havuzda yok`);
      assert.notEqual(ses, anlatici, `${w.id}.${k}: anlatıcıyla aynı ses`);
      kullanim[ses] = (kullanim[ses] || 0) + 1;
    }
    // Aynı sesi paylaşan karakterler ancak o yaş/cinsiyet havuzu hikâyedeki karakter sayısına yetmediğinde olur.
    for (const [ses, n] of Object.entries(kullanim)) if (n > 1) {
      const [, c, y] = SESLER[ses], havuz = Object.keys(SESLER).filter(id => SESLER[id][1] === c && SESLER[id][2] === y).length;
      const ayni = [...konusan].filter(k => { const s = SESLER[karakterSesi(w.id, k)]; return s[1] === c && s[2] === y; }).length;
      assert.ok(ayni > havuz - 1, `${w.id}: ${SESLER[ses][0]} ${n} karaktere verilmiş ama havuzda boş ses var`);
    }
    for (const k of Object.keys(ESLEME[w.id] || {})) assert.ok(konusan.has(k), `${w.id}.${k}: eşlemede var ama hiç konuşmuyor`);
  }
});

test('üretilen satırlar bugünkü eşlemedeki sesle üretilmiş (aynı karakter her yerde aynı ses)', () => {
  const f = 'scripts/ses_uretim.json'; if (!fs.existsSync(f)) return;
  const uretim = oku(f);
  for (const [id, satirlar] of Object.entries(uretim)) {
    const w = WORLDS.find(x => x.id === id); if (!w) continue;
    const beklenen = seslenecekSatirlar(w);
    for (const [k, ses] of Object.entries(satirlar)) {
      const x = beklenen.get(k); if (!x) continue;   // metni sonradan değişmiş satır: manifest testi yakalar
      assert.equal(ses, x.ses, `${id}: ${k} (${x.k}) başka sesle üretilmiş`);
    }
  }
});

test('efekt dosyaları mevcut ve olay kuralları çalışıyor', () => {
  for (const ad of Object.keys(EFEKTLER)) {
    const f = path.join('public', EFEKT_KLASOR, ad + EFEKT_UZANTI);
    assert.ok(fs.existsSync(f) && fs.statSync(f).size > 1000, 'efekt yok: ' + f);
  }
  assert.equal(olayEfekti('Tam o sırada kapı çalıyor.'), 'kapi_cal');
  assert.equal(olayEfekti('Telefonun titriyor; ekranda bir isim.'), 'mesaj_gelen');
  assert.equal(olayEfekti('Uzaktan bir çığlık geliyor.'), 'ciglik');
  assert.equal(olayEfekti('Deniz sevinçten çığlık atıyor.'), null);
  assert.equal(olayEfekti('Masaya oturuyorsun.'), null);
});

test('seslendirme boyutu makul (yalnız ağdan isteğe bağlı yüklenir)', () => {
  let top = 0, n = 0;
  for (const id of hikayeler) for (const f of fs.readdirSync(path.join(SES, id))) { top += fs.statSync(path.join(SES, id, f)).size; n++; }
  console.log(`public/ses: ${hikayeler.length} hikâye, ${n} dosya, ${(top / 1048576).toFixed(1)} MB`);
  assert.ok(top < 250 * 1048576);
  const sw = fs.readFileSync('public/sw.js', 'utf8');
  assert.match(sw, /SESLENDIRME/, 'service worker seslendirme dosyalarını önbelleğe almamalı');
});
