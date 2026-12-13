// Takılma bekçisi (tarayıcı testi): hikâyelerin 1. ve 2. bölümleri yalnızca dokunarak / ilk seçeneği seçerek baştan sona
// oynatılır (masaüstü ve telefon kadrajı). Hiçbir yerde 15 sn'den uzun süre ilerleme olmazsa (düğüm, satır, karar ekranı
// değişmezse) ya da seçim düğmesi ekran dışında kalırsa test başarısız olur. Ayrıca bir bölüm hiç dokunmadan (otomatik
// akış + seslendirme) 4 dakika oynatılır: hiçbir satırda 20 sn'den uzun beklenmemeli (ses bitti olayı gelmese de).
// Playwright/chromium yoksa atlanır. TAKILMA=0 ile kapatılır; TAKILMA_ESZ eşzamanlı sayfa sayısı (varsayılan 2; tek tarayıcı, her bölüm kendi sayfasında, iş bitince kapanır).
// Tarayıcı WebGL'siz açılır: oyun varsayılan fotogerçekçi biçimde (src/scene/fotograf/: plaka + karakter görüntüleri,
// WebGL kullanmaz) oynar. Takılmalar motor/arayüz katmanındadır; headless yazılım GPU'su (SwiftShader) birden çok
// sayfada 3D çizerken kare hızı ~1'e düşer ve sınama anlamını yitirir. 3D hattın kendisi test/arka.test.js'te sınanır.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { tarayiciAc, sunucuAc, sayfaAc } from './yardim/tarayici.js';
import { bolumBaslat, bolumOynat } from './yardim/oynat.js';

const HIKAYELER = ['yali', 'maslak', 'kurye', 'evarkadasi', 'ailegrubu'];   // gündelikler ve telefon sohbeti yoğun olanlar dahil
const ESZ = Math.max(1, +(process.env.TAKILMA_ESZ || 2));
const KAYIT = join(tmpdir(), 'senaryo-takilma'); mkdirSync(KAYIT, { recursive: true });

const islar = [];
for (const wid of HIKAYELER) for (const ei of [0, 1]) for (const cihaz of ['masaustu', 'telefon']) islar.push({ wid, ei, cihaz, mod: 'dokun' });
islar.push({ wid: 'kurye', ei: 0, cihaz: 'telefon', mod: 'oto' }, { wid: 'masa', ei: 0, cihaz: 'masaustu', mod: 'oto' });

test('takılma bekçisi: dokunarak ve otomatik akışla bölümler baştan sona oynanır', { skip: process.env.TAKILMA === '0' }, async t => {
  const tarayici = await tarayiciAc(['--disable-webgl', '--disable-3d-apis']);
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const sv = await sunucuAc();
  const sonuclar = [], hatalar = [];
  try {
    let sira = 0;
    const isci = async () => {
      while (sira < islar.length) {
        const is = islar[sira++], ad = `${is.wid} ${is.ei + 1}. bölüm ${is.cihaz} ${is.mod}`;
        const sayfa = await sayfaAc(tarayici, is.cihaz, { ayar: { muzik: 0, efekt: 0, kalite: 'dusuk' } });
        try {
          await sayfa.goto(sv.adres);
          await bolumBaslat(sayfa, is.wid, is.ei);
          const r = await bolumOynat(sayfa, { dokunmatik: is.cihaz === 'telefon', mod: is.mod, sinir: is.mod === 'oto' ? 20000 : 15000, yalnizcaSure: is.mod === 'oto' ? 240000 : 0,
            kayit: join(KAYIT, `${is.wid}_${is.ei}_${is.cihaz}_${is.mod}.png`) });
          if (is.mod === 'oto' && r.satir < 25) throw new Error('otomatik akış 4 dakikada yalnızca ' + r.satir + ' adım ilerledi');
          sonuclar.push(`${ad}: ${Math.round(r.sure / 1000)} sn, ${r.satir} adım, ${r.karar} karar`);
          if (sayfa.hatalar.length) hatalar.push(`${ad}: sayfa hatası: ${sayfa.hatalar.slice(0, 3).join(' | ')}`);
        } catch (e) { hatalar.push(`${ad}: ${e.message.slice(0, 2000)}`); try { appendFileSync(join(KAYIT, 'hatalar.txt'), `${ad}: ${e.message}\n\n`); } catch (x) { /* yok say */ } }
        finally { await sayfa.context().close().catch(() => {}); }
      }
    };
    await Promise.all(Array.from({ length: ESZ }, isci));
  } finally { await tarayici.close(); await sv.kapat(); }
  t.diagnostic(sonuclar.join('\n'));
  assert.deepEqual(hatalar, [], 'takılma ya da hata (ekran görüntüleri: ' + KAYIT + ')');
  assert.equal(sonuclar.length, islar.length);
});
