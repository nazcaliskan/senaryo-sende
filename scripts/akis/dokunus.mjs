// "Sabırsız izleyici" modeli: hızlı bir okur (0,2 sn/kelime + 0,3 sn) bir altyazı parçasını okuyup bitirdikten sonra
// ekran 1 sn içinde ilerlemezse dokunur. Önce: eski ayarlar (0,27 sn/kelime + 0,6; satır tek parça; ses 1,0x).
// Sonra: yeni ayarlar (0,25 + 0,5; altyazı parçaları; ses 1,15x). İlk seçenek yolu; seçimler zorunlu dokunuş.
import { WORLDS } from '../../src/stories/index.js';
import { episodesOf } from '../../src/engine/episodes.js';
import { okumaSuresi, altyaziParcalari, parcaZamanlari, kelimeSayisi } from '../../src/engine/altyazi.js';
import { satirAnahtari } from '../../src/audio/anlatici.js';
import { tepkiSec } from '../../src/engine/tepki.js';
import { execSync } from 'child_process'; import fs from 'fs';
const ESKI = m => Math.min(8.5, Math.max(1.3, 0.6 + kelimeSayisi(m) * 0.27 + ((m.match(/…|\.\.\.|[?!]/g) || []).length) * 0.12));
const okur = m => 0.3 + kelimeSayisi(m) * 0.2, SABIR = 1.0;
const sureOnbellek = {};
function sesSuresi(id, k, metin) {
  const f = new URL(`../../public/ses/${id}/manifest.json`, import.meta.url); if (!fs.existsSync(f)) return 0;
  const m = (sureOnbellek[id] ||= { m: JSON.parse(fs.readFileSync(f)), d: {} }); const dosya = m.m[satirAnahtari(k, metin)]; if (!dosya) return 0;
  if (!(dosya in m.d)) m.d[dosya] = +execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${new URL(`../../public/ses/${id}/${dosya}`, import.meta.url).pathname}`).toString();
  return m.d[dosya];
}
const fmt = t => t.replace(/\{ad\}/g, 'Deniz').replace(/\{\w+\}/g, 'canım');
// Kullanım: node scripts/akis/dokunus.mjs yali,kurye 0   (bölüm sırası 0'dan)
const [ids, ei] = [process.argv[2].split(','), +(process.argv[3] || 0)];
const satirlar = [];
for (const id of ids) {
  const w = WORLDS.find(x => x.id === id), e = episodesOf(w)[ei];
  let nid = e.start, karar = 0, once = { t: 0, d: 0 }, sonra = { t: 0, d: 0 }, beat0 = 0, beat1 = 0, tepki = 0, aralik = 99, g = 0;
  while (nid && g++ < 300) {
    let n = e.nodes[nid]; while (n.route && !n.lines) { nid = n.route[n.route.length - 1][1]; n = e.nodes[nid]; }
    const L = (n.lines || []).filter(l => !l[2]); let dug = 0;
    L.forEach((l, i) => {
      const m = fmt(l[1]), ses = sesSuresi(id, l[0], l[1]);
      // önce: satır tek parça
      const t0 = ses ? ses + 0.6 : ESKI(m); once.t += t0; beat0++;
      if (t0 - okur(m) > SABIR) once.d++;
      // sonra: parçalar
      const P = altyaziParcalari(m), top = ses ? Math.max(0.5, ses - 0.32) / 1.25 + 0.25 : okumaSuresi(m), Z = parcaZamanlari(P, top);
      if (ses) { sonra.t += top; beat1 += P.length; if (top - okur(m) > SABIR) sonra.d++; } else { let bas = 0; P.forEach((p, j) => { const sure = Z[j] - bas; bas = Z[j]; sonra.t += sure; beat1++; if (sure - okur(p.t) > SABIR) sonra.d++; }); }
      aralik++; if (tepkiSec(l, { aralik, dugumde: dug, i, n: L.length, sahnede: (n.on || []).some(x => x.split('?')[0] === l[0]), tel: !!n.tel, mood: n.mood })) { tepki++; dug++; aralik = 0; }
    });
    if (n.son || n.end) break;
    if (n.choices) { karar++; const c = n.choices[0]; nid = Array.isArray(c) ? c[1] : c.to; } else nid = n.next || (n.route && n.route[n.route.length - 1][1]);
  }
  const sesli = !!fs.existsSync(new URL(`../../public/ses/${id}/manifest.json`, import.meta.url)) && ei === 0;
  satirlar.push({ id, ei: ei + 1, sesli, karar, satir: beat0, parca: beat1, onceDk: (once.t / 60).toFixed(1), sonraDk: (sonra.t / 60).toFixed(1), onceSabirsiz: once.d, sonraSabirsiz: sonra.d, tepki });
}
for (const r of satirlar) console.log(JSON.stringify(r));
