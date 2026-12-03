// Müzik ve ortam kayıtlarını (src/audio/kayitlar.js) indirir, web için hazırlar: public/muzik/<dosya>.webm
// Müzik: sondaki sessizlik kesilir, en çok `en` saniye alınır, iki geçişli loudnorm ile -18 LUFS'a eşitlenir,
// uçlara kısa fade eklenir, 96 kbps stereo Opus/WebM'e çevrilir.
// Ortam: kaynaktan [bas, bas + uzun + X] alınır, sonu başına çapraz geçişle eklenerek dikişsiz döngü yapılır,
// -18 LUFS'a eşitlenir, 96 kbps Opus/WebM.
// Kullanım: node scripts/build-muzik.mjs   (ffmpeg gerekir; indirilen ham dosyalar işletim sisteminin geçici klasöründe saklanır)
import { MUZIK_KAYITLARI, ORTAM_KAYITLARI } from '../src/audio/kayitlar.js';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const CIKTI = path.join(KOK, 'public', 'muzik');
const HAM = path.join(os.tmpdir(), 'senaryo-muzik-ham');
const LUFS = -18, TP = -1.5, BIT = '96k';
fs.mkdirSync(CIKTI, { recursive: true }); fs.mkdirSync(HAM, { recursive: true });

const ff = (args, opts = {}) => execFileSync('ffmpeg', ['-hide_banner', '-nostats', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 26, ...opts });
const ffStderr = args => spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...args], { encoding: 'utf8', maxBuffer: 1 << 26 }).stderr;
const sure = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }).trim();

// curl kullanılır (sistemin vekil sunucu / sertifika ayarlarını izler).
async function indir(url, hedef) {
  if (fs.existsSync(hedef) && fs.statSync(hedef).size > 10000) return;
  execFileSync('curl', ['-sSfL', '--retry', '3', '-m', '300', '-o', hedef, url]);
}
// Sondaki sessizliğin başı (yoksa dosya sonu).
function sonSes(f) {
  const d = sure(f), e = ffStderr(['-i', f, '-af', 'silencedetect=n=-50dB:d=0.8', '-f', 'null', '-']);
  const bas = [...e.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]), son = [...e.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1]);
  const i = bas.length - 1;
  if (i >= 0 && (son.length <= i || son[i] >= d - 0.3)) return Math.min(d, bas[i] + 0.25);
  return d;
}
// loudnorm ilk geçiş ölçümü.
function olc(f, on) {
  const e = ffStderr(['-i', f, '-af', `${on}loudnorm=I=${LUFS}:TP=${TP}:LRA=9:print_format=json`, '-f', 'null', '-']);
  return JSON.parse(e.slice(e.lastIndexOf('{'), e.lastIndexOf('}') + 1));
}
const norm = m => `loudnorm=I=${LUFS}:TP=${TP}:LRA=9:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
const opus = ['-ar', '48000', '-ac', '2', '-c:a', 'libopus', '-b:a', BIT, '-vbr', 'constrained', '-application', 'audio', '-map_metadata', '-1', '-f', 'webm'];

let toplam = 0;
const gorulen = new Set();
for (const [tema, liste] of Object.entries(MUZIK_KAYITLARI)) for (const p of liste) {
  if (gorulen.has(p.dosya)) continue; gorulen.add(p.dosya);
  const ham = path.join(HAM, p.dosya + '.mp3'), cik = path.join(CIKTI, p.dosya + '.webm');
  await indir(p.indir, ham);
  const son = Math.min(sonSes(ham), p.en ? p.en + 3 : Infinity), fo = p.en && son >= p.en ? 4 : 1.5;
  const kes = `atrim=0:${son.toFixed(2)},asetpts=PTS-STARTPTS,`;
  const m = olc(ham, kes);
  ff(['-y', '-i', ham, '-af', `${kes}${norm(m)},afade=t=in:d=0.08,afade=t=out:st=${(son - fo).toFixed(2)}:d=${fo}`, ...opus, cik]);
  const b = fs.statSync(cik).size; toplam += b;
  console.log(`${tema.padEnd(10)} ${p.dosya.padEnd(36)} ${son.toFixed(1).padStart(6)} sn  ${(b / 1024).toFixed(0).padStart(5)} KB  (giriş ${m.input_i} LUFS)`);
}
console.log(`müzik toplam: ${(toplam / 1048576).toFixed(2)} MB`);

let ortam = 0;
for (const [ad, o] of Object.entries(ORTAM_KAYITLARI)) {
  const ham = path.join(HAM, o.dosya + '.mp3'), cik = path.join(CIKTI, o.dosya + '.webm');
  await indir(o.indir, ham);
  const d = sure(ham), L = o.uzun, X = Math.min(3, d - o.bas - L - 0.05), b0 = o.bas;
  if (X < 1) throw new Error(`${ad}: döngü geçişi için kayıt kısa`);
  // Kayıttan [bas, bas+L+X] alınır. [baş 0..X, fade-in] ile [kuyruk L..L+X, fade-out] karışır, ardından X..L gelir:
  // böylece dosyanın sonu başına dikişsiz bağlanır (eşit güçlü qsin geçiş).
  const p = n => path.join(HAM, `${o.dosya}_${n}.wav`), wav = ['-ar', '48000', '-ac', '2', '-c:a', 'pcm_f32le'];
  ff(['-y', '-ss', String(b0), '-t', String(L + X), '-i', ham, ...wav, p('parca')]);
  ff(['-y', '-i', p('parca'), '-af', `atrim=0:${X},afade=t=in:d=${X}:curve=qsin`, ...wav, p('bas')]);
  ff(['-y', '-i', p('parca'), '-af', `atrim=${L}:${L + X},asetpts=PTS-STARTPTS,afade=t=out:d=${X}:curve=qsin`, ...wav, p('kuyruk')]);
  ff(['-y', '-i', p('parca'), '-af', `atrim=${X}:${L},asetpts=PTS-STARTPTS`, ...wav, p('orta')]);
  ff(['-y', '-i', p('bas'), '-i', p('kuyruk'), '-filter_complex', '[0:a][1:a]amix=inputs=2:normalize=0:duration=shortest[x]', '-map', '[x]', ...wav, p('gecis')]);
  const ara = p('dongu');
  ff(['-y', '-i', p('gecis'), '-i', p('orta'), '-filter_complex', '[0:a][1:a]concat=n=2:v=0:a=1[d]', '-map', '[d]', ...wav, ara]);
  const m = olc(ara, '');
  ff(['-y', '-i', ara, '-af', norm(m), ...opus, cik]);
  const b = fs.statSync(cik).size; ortam += b;
  console.log(`ortam ${ad.padEnd(8)} ${L} sn döngü  ${(b / 1024).toFixed(0)} KB  (giriş ${m.input_i} LUFS)`);
}
console.log(`ortam toplam: ${(ortam / 1048576).toFixed(2)} MB`);
