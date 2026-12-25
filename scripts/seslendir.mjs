// Bölüm satırlarını (anlatıcı + karakter diyalogları) ElevenLabs ile seslendirir.
// Sayım (ücretsiz, API çağrısı yok):     node scripts/seslendir.mjs maslak [--bolum 1]
//                                        node scripts/seslendir.mjs --hepsi [--bolum 1]
// Üretim (ElevenLabs kredisi harcar):    node scripts/seslendir.mjs maslak kurye ... --uret [--bolum 1] [--butce 90000] [--es 4]
//                                        node scripts/seslendir.mjs --sira --uret     (öncelik sırasındaki bütün hikâyeler)
// Anlatıcı sesi: src/audio/anlatici_sesleri.js (türe göre profil). Karakter sesi: src/audio/karakter_sesleri.js (ESLEME).
// Çıktı: public/ses/<hikâye>/<kimlik>.mp3 ve manifest.json { kimlik: dosya }. Var olan dosyalar yeniden üretilmez.
// Ses arşivi (src/audio/ses_arsivi.js): aynı sesle satırın tamamı ya da her cümlesi arşivde varsa (başka hikâyeden,
// eski metinden) satır üretilmez; "eksik" yalnızca arşivle karşılanamayan satırlardır (node scripts/ses-kapsam.mjs --eksik).
// Üretimden sonra yeni kayıtlar arşive eklenir (scripts/ses-arsivi.mjs --kur) ve 🎧 dizini yenilenir (sesli-dizin.mjs).
// Kimlik: anlatıcı satırında satirKimligi(metin), karakter satırında satirKimligi(anahtar + '|' + metin) (src/audio/anlatici.js).
// Seslendirilmeyenler: {ad} gibi oyuncuya göre değişen yer tutuculu satırlar (tarayıcı TTS'e kalır) ve telefon
// ekranındaki (n.tel) karakter mesajları (yazışma; balon olarak görünür).
// Ağ: vekil sunucu (HTTPS_PROXY) arkasında NODE_USE_ENV_PROXY=1 ile çalıştırın (Node fetch vekili kendiliğinden kullanmaz).
// Harcama: her isteğin "Character-Cost" yanıt başlığı scripts/ses_harcama.json'a toplanır; --butce (varsayılan 90000)
// aşılacaksa durur. Hangi satırın hangi sesle üretildiği scripts/ses_uretim.json'da (testler tutarlılığı denetler).
import fs from 'node:fs';
import path from 'node:path';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { N } from '../src/stories/_ortak.js';
import { profilAnahtari, PROFILLER } from '../src/audio/anlatici_sesleri.js';
import { karakterSesi, karakterAyari } from '../src/audio/karakter_sesleri.js';
import { satirKimligi, ttsTemizle } from '../src/audio/anlatici.js';
import { satirDurumu } from './ses-kapsam.mjs';

export const MODEL = 'eleven_turbo_v2_5';
export const BICIM = 'mp3_22050_32';
// Öncelik: Gündelik Hayat, sonra yalı, sonra diğerleri.
export const SIRA = ['maslak', 'kurye', 'donusum', 'evarkadasi', 'ailegrubu', 'ilkmaas', 'oda214', 'yali', 'vapur', 'pencere', 'ekip', 'fal', 'racon', 'masa', 'gece'];
const YER_TUTUCU = /\{[a-zA-Z]+\}/;
const HARCAMA = 'scripts/ses_harcama.json', URETIM = 'scripts/ses_uretim.json';

// Bir hikâyenin (isteğe bağlı bir bölümünün) seslendirilecek satırları: Map(kimlik -> { k, t, metin, ses, ayar, bolum })
export function seslenecekSatirlar(w, bolum) {
  const m = new Map(), prof = PROFILLER[profilAnahtari(w)];
  for (const ep of episodesOf(w)) {
    if (!ep.nodes || (bolum && ep.no !== bolum)) continue;
    for (const n of Object.values(ep.nodes)) for (const l of n.lines || []) {
      const [k, t] = l;
      if (typeof t !== 'string' || YER_TUTUCU.test(t)) continue;
      const metin = ttsTemizle(t); if (!metin || !/[\p{L}\p{N}]/u.test(metin)) continue;
      if (k === N) { const id = satirKimligi(t); if (!m.has(id)) m.set(id, { k, t, metin, ses: prof.elevenlabs.id, ayar: prof.elevenlabs.ayar, bolum: ep.no }); continue; }
      if (n.tel) continue;
      const ses = karakterSesi(w.id, k); if (!ses) continue;
      const id = satirKimligi(k + '|' + t);
      if (!m.has(id)) m.set(id, { k, t, metin, ses, ayar: karakterAyari(w, k), bolum: ep.no });
    }
  }
  return m;
}
const oku = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const yaz = (f, o) => { fs.writeFileSync(f + '.tmp', JSON.stringify(o, null, 1)); fs.renameSync(f + '.tmp', f); };

async function main() {
  const arg = process.argv.slice(2), al = k => { const i = arg.indexOf(k); return i >= 0 ? arg[i + 1] : null; };
  const bolum = al('--bolum') ? +al('--bolum') : null;
  const secili = arg.includes('--sira') || arg.includes('--hepsi') ? SIRA : arg.filter((a, i) => !a.startsWith('--') && !(i > 0 && arg[i - 1].startsWith('--') && ['--bolum', '--butce', '--es'].includes(arg[i - 1])));
  const dunyalar = secili.map(id => WORLDS.find(x => x.id === id) || (console.error('hikâye yok: ' + id), process.exit(1)));
  const uret = arg.includes('--uret'), butce = al('--butce') ? +al('--butce') : 90000, es = al('--es') ? +al('--es') : 4;
  const harcama = oku(HARCAMA, { aciklama: 'ElevenLabs Character-Cost toplamı (scripts/seslendir.mjs ve efekt üretimi)', toplam: 0, tts: 0, efekt: 0, hikaye: {}, kayitlar: [] });
  const uretim = oku(URETIM, {});
  let topEksik = 0;
  const isler = [];
  for (const w of dunyalar) {
    const satirlar = seslenecekSatirlar(w, bolum), dir = path.join('public/ses', w.id), mf = path.join(dir, 'manifest.json');
    const manifest = oku(mf, {});
    const eksik = [...satirlar].filter(([id, x]) => (!manifest[id] || !fs.existsSync(path.join(dir, manifest[id]))) && !satirDurumu(w, [x.k, x.t], manifest).plan);
    const harf = eksik.reduce((s, [, x]) => s + x.metin.length, 0); topEksik += harf;
    const anl = [...satirlar.values()].filter(x => x.k === N).length;
    console.log(`${w.id.padEnd(10)}${bolum ? ' b' + bolum : ''}: ${satirlar.size} satır (${anl} anlatıcı, ${satirlar.size - anl} karakter), eksik ${eksik.length} satır / ${harf} karakter (~${Math.round(harf * 0.2)} kredi)`);
    isler.push({ w, dir, mf, manifest, eksik });
  }
  console.log(`toplam eksik: ${topEksik} karakter (~${Math.round(topEksik * 0.2)} kredi, ${MODEL}). Harcanan: ${harcama.toplam}`);
  if (!uret) { console.log('Üretmek için --uret ekleyin (ElevenLabs kredisi harcar).'); return; }

  let hata = 0, dur = false;
  for (const is of isler) {
    if (dur) break;
    const { w, dir, mf, manifest, eksik } = is;
    fs.mkdirSync(dir, { recursive: true });
    uretim[w.id] = uretim[w.id] || {};
    let n = 0, kredi = 0, i = 0;
    const kaydet = () => { yaz(mf, Object.fromEntries(Object.entries(manifest).sort())); yaz(HARCAMA, harcama); yaz(URETIM, uretim); };
    const isci = async () => {
      while (!dur && i < eksik.length) {
        const [id, x] = eksik[i++];
        if (harcama.toplam + Math.ceil(x.metin.length * 0.25) > butce) { console.log('bütçe sınırı: durdu (' + harcama.toplam + ')'); dur = true; break; }
        let r, deneme = 0;
        for (;;) {
          try {
            r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${x.ses}?output_format=${BICIM}`, {
              method: 'POST', headers: { 'Content-Type': 'application/json', 'xi-api-key': 'dummy' },
              body: JSON.stringify({ text: x.metin, model_id: MODEL, language_code: 'tr', voice_settings: x.ayar })
            });
          } catch (e) { r = { ok: false, status: 0, text: async () => String(e) }; }
          // 429 (eşzamanlı istek sınırı) ve 409 (kütüphane sesi aynı anda hesaba ekleniyor) ücretlendirilmez: kısa bekleyip yeniden dene; başka hatada denenmez.
          if ((r.status === 429 || r.status === 409) && deneme++ < 4) { await new Promise(s => setTimeout(s, 2000 * deneme)); continue; }
          break;
        }
        if (!r.ok) {
          console.error('hata', w.id, id, r.status, (await r.text()).slice(0, 200));
          if (++hata >= 5) { console.error('çok hata: durdu'); dur = true; } continue;
        }
        const bedel = +(r.headers.get('character-cost') || 0) || Math.ceil(x.metin.length * 0.2);
        fs.writeFileSync(path.join(dir, id + '.mp3'), Buffer.from(await r.arrayBuffer()));
        manifest[id] = id + '.mp3'; uretim[w.id][id] = x.ses;
        harcama.toplam += bedel; harcama.tts += bedel; harcama.hikaye[w.id] = (harcama.hikaye[w.id] || 0) + bedel; kredi += bedel; n++;
        if (n % 25 === 0) { kaydet(); console.log(`  ${w.id} ${n}/${eksik.length} · bu hikâye ${kredi} · toplam ${harcama.toplam}`); }
      }
    };
    await Promise.all(Array.from({ length: es }, isci));
    harcama.kayitlar.push({ tarih: new Date().toISOString(), tur: 'tts', hikaye: w.id, bolum: bolum || 'hepsi', dosya: n, kredi, model: MODEL });
    kaydet();
    console.log(`${w.id}: ${n} dosya, ${kredi} kredi · toplam ${harcama.toplam}`);
  }
  // yeni kayıtlar arşive (metin, ses, süre, cümle sınırları) ve 🎧 dizinine
  const { kur, dizinleriYaz } = await import('./ses-arsivi.mjs');
  dizinleriYaz(await kur());
  const { sesliDizin, dosyaMetni } = await import('./sesli-dizin.mjs');
  fs.writeFileSync('src/audio/sesli_dizin.js', dosyaMetni(sesliDizin()));
}
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) await main();
