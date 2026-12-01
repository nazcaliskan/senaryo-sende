// Anlatıcı satırlarını ElevenLabs ile seslendirir.
// Önce sayım (ücretsiz, API çağrısı yok):   node scripts/seslendir.mjs yali
// Üretim (ElevenLabs kredisi harcar):        node scripts/seslendir.mjs yali --uret [--ses <voice_id>] [--bolum 3] [--sinir 50]
// --ses verilmezse hikâyenin anlatıcı profilindeki ses kullanılır (src/audio/anlatici_sesleri.js).
// Bütün hikâyelerin sayımı:                  node scripts/seslendir.mjs --hepsi
// Çıktı: public/ses/<hikâye>/<kimlik>.mp3 ve manifest.json. Var olan dosyalar yeniden üretilmez.
// {ad}, {kh} gibi oyuncuya göre değişen yer tutucular içeren satırlar seslendirilmez (metin olarak kalır).
import fs from 'node:fs';
import path from 'node:path';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { N } from '../src/stories/_ortak.js';
import { profilAnahtari, PROFILLER } from '../src/audio/anlatici_sesleri.js';

function satirKimligi(t) { let h = 2166136261; for (const ch of t) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); }
const arg = process.argv.slice(2), al = k => { const i = arg.indexOf(k); return i >= 0 ? arg[i + 1] : null; };
function anlaticiSatirlari(w, bolum) {
  const m = new Map();
  for (const ep of episodesOf(w)) {
    if (!ep.nodes || (bolum && ep.no !== bolum)) continue;
    for (const n of Object.values(ep.nodes)) for (const l of n.lines || []) if (l[0] === N && !/\{[a-zA-Z]+\}/.test(l[1])) m.set(satirKimligi(l[1]), l[1]);
  }
  return m;
}
if (arg[0] === '--hepsi') {
  let top = 0;
  for (const w of WORLDS) {
    const m = anlaticiSatirlari(w), h = [...m.values()].reduce((s, t) => s + t.length, 0); top += h;
    const p = profilAnahtari(w);
    console.log(`${w.id.padEnd(8)} ${String(w.tur).padEnd(18)} ${p.padEnd(6)} ${PROFILLER[p].elevenlabs.ad.padEnd(30)} ${String(m.size).padStart(5)} satır ${String(h).padStart(8)} karakter`);
  }
  console.log('toplam: ' + top + ' karakter');
  process.exit(0);
}
const id = arg[0], w = WORLDS.find(x => x.id === id);
if (!w) { console.error('hikâye yok: ' + id + ' (' + WORLDS.map(x => x.id).join(', ') + ')'); process.exit(1); }
const bolum = al('--bolum') ? +al('--bolum') : null, sinir = al('--sinir') ? +al('--sinir') : Infinity;
const profil = PROFILLER[profilAnahtari(w)];
const ses = al('--ses') || profil.elevenlabs.id, model = al('--model') || 'eleven_multilingual_v2';
const sesAyari = profil.elevenlabs.ayar || { stability: 0.55, similarity_boost: 0.75, style: 0.25 };

const satirlar = anlaticiSatirlari(w, bolum);
const dir = path.join('public/ses', id), mf = path.join(dir, 'manifest.json');
const manifest = fs.existsSync(mf) ? JSON.parse(fs.readFileSync(mf, 'utf8')) : {};
const eksik = [...satirlar].filter(([k]) => !manifest[k]);
const harf = eksik.reduce((s, [, t]) => s + t.length, 0);
console.log(`${id}${bolum ? ' / ' + bolum + '. bölüm' : ''}: ${satirlar.size} anlatıcı satırı, ${eksik.length} tanesi henüz seslendirilmemiş (${harf} karakter).`);
console.log(`profil: ${profil.ad} · ses: ${al('--ses') ? ses + ' (--ses)' : profil.elevenlabs.ad + ' ' + ses}`);
if (!arg.includes('--uret')) { console.log('Üretmek için --uret ekleyin (ElevenLabs kredisi harcar).'); process.exit(0); }

fs.mkdirSync(dir, { recursive: true });
let n = 0;
for (const [k, t] of eksik.slice(0, sinir)) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${ses}?output_format=mp3_22050_32`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'xi-api-key': 'proxy' },
    body: JSON.stringify({ text: t, model_id: model, voice_settings: sesAyari })
  });
  if (!r.ok) { console.error('hata', r.status, (await r.text()).slice(0, 200)); break; }
  fs.writeFileSync(path.join(dir, k + '.mp3'), Buffer.from(await r.arrayBuffer()));
  manifest[k] = k + '.mp3'; n++;
  if (n % 10 === 0) { fs.writeFileSync(mf, JSON.stringify(manifest)); console.log(n + ' / ' + Math.min(eksik.length, sinir)); }
}
fs.writeFileSync(mf, JSON.stringify(manifest)); console.log('bitti:', n, 'dosya');
