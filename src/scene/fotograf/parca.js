// Oyuncu kıyafeti, üst ve alt ayrı (4. tur): giysi parçası katmanları (public/foto/kisi/_parca/, scripts/foto/parca-son.py)
// ve avatarın baş katmanları üst üste konur: alt giysi, baş + boyun, üst giysi, saç. Rocketbox oyuncu avatarları cinsiyet
// içinde piksel piksel hizalı çizildiğinden katmanlar doğrudan oturur. Parçanın derisi (eller, kollar, bacaklar)
// avatarın tenine çekilir (doğrusal ışıkta kanal başına çarpan, yalnızca boyama maskesinin deri sınıfında).
// Dönen tuval gövde görüntüsünün yerine çizilir; maske düzenleyicinin renk değiştirmesi (boya.js) için birleştirilir.
import { AVATARLAR } from '../../insan/katalog3d.js';
import { PARCA3D } from '../../insan/kiyafet3d.js';

const lut = new Float32Array(256);
for (let i = 0; i < 256; i++) { const c = i / 255; lut[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
const geri = x => { x = x <= 0 ? 0 : x >= 1 ? 1 : x; return (x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(x, 1 / 2.4) - 0.055) * 255 + 0.5; };
const lin = h => { const s = String(h || '#808080').replace('#', ''); return [0, 2, 4].map(i => lut[parseInt(s.slice(i, i + 2), 16)]); };
const adres = (yol, v) => './foto/kisi/' + yol + (v ? '?v=' + v : '');
const yukle = url => new Promise((ok, no) => { const im = new Image(); im.decoding = 'async'; im.onload = () => ok(im); im.onerror = no; im.src = url; });

// Seçim geçerli mi: { ust, alt } (null = avatarın kendisi); elbise gibi 'tam' üst alt giysiyi kaplar
export function parcaSecimi(cins, ust, alt) {
  const P = PARCA3D[cins]; if (!P) return null;
  // üst seçilmemişse avatarın kendi kıyafeti (bütün); üst seçilip alt seçilmemişse kot
  const u = P.ust[ust] ? ust : null; if (!u) return null;
  const a = P.ust[u].tam ? null : (P.alt[alt] ? alt : 'kot');
  return { ust: u, alt: a, imza: u + '/' + (a || '-') };
}

// B: kisi.json, avatar, cins, secim (parcaSecimi), aile, boy, w, h (tuval). Dönen: Promise<{ cv, maske, ref }>
// ref: boya.js'in özgün renkleri için üst/alt giysinin kaynak avatarları
export async function parcaGovde(doc, B, avatar, cins, secim, aile, boy, w, h) {
  const PB = B._parca || {}, P = PARCA3D[cins], kim = 'oyuncu.' + avatar, bas = PB['bas:' + kim], bil = B[kim];
  if (!bas || !bil) return null;
  const katmanlar = [];   // { im, m (maske görüntüsü), ten (çarpan ya da null) }
  const A = AVATARLAR[avatar], tenA = lin(A.ref.ten);
  const parca = (yer, tur) => {
    const pid = cins + '_' + yer + '_' + tur, pb = PB[pid]; if (!pb) return null;
    const D = AVATARLAR[P[yer][tur].av], tenD = lin(D.ref.ten);
    return { url: adres('_parca/' + pid + '/' + aile + '/p' + boy + '.webp', pb.v), murl: adres('_parca/' + pid + '/m' + boy + '.webp', pb.v),
      ten: tenA.map((x, i) => Math.min(1.6, Math.max(0.6, x / Math.max(tenD[i], 0.01)))), av: P[yer][tur].av };
  };
  const alt = secim.alt ? parca('alt', secim.alt) : null, ust = parca('ust', secim.ust);
  if (!ust) return null;
  if (alt) katmanlar.push(alt);
  katmanlar.push({ url: adres(kim + '/' + aile + '/h' + boy + '.webp', bas.v), murl: adres(kim + '/hm' + boy + '.webp', bas.v), ten: null });
  if (ust) katmanlar.push(ust);
  katmanlar.push({ url: adres(kim + '/' + aile + '/s' + boy + '.webp', bas.v), murl: adres(kim + '/hm' + boy + '.webp', bas.v), ten: null });
  const yuklu = await Promise.all(katmanlar.map(k => Promise.all([yukle(k.url), yukle(k.murl)])));
  const cv = doc.createElement('canvas'); cv.width = w; cv.height = h;
  const t = doc.createElement('canvas'); t.width = w; t.height = h;
  const tx = t.getContext('2d', { willReadFrequently: true });
  const son = new Uint8ClampedArray(w * h * 4), M = new Uint8ClampedArray(w * h * 4);
  for (let j = 0; j < katmanlar.length; j++) {
    const [im, mi] = yuklu[j], ten = katmanlar[j].ten;
    tx.clearRect(0, 0, w, h); tx.drawImage(mi, 0, 0, w, h); const md = tx.getImageData(0, 0, w, h).data;
    tx.clearRect(0, 0, w, h); tx.drawImage(im, 0, 0, w, h); const d = tx.getImageData(0, 0, w, h).data;
    for (let i = 0; i < d.length; i += 4) {
      const a = d[i + 3] / 255; if (a <= 0) continue;
      let r = d[i], g = d[i + 1], b = d[i + 2];
      if (ten && md[i] > 8) {
        const k = md[i] / 255;
        r = geri(lut[r] * (1 + (ten[0] - 1) * k)); g = geri(lut[g] * (1 + (ten[1] - 1) * k)); b = geri(lut[b] * (1 + (ten[2] - 1) * k));
      }
      // "over": katman öncekilerin üstüne (düz alfa)
      const ao = son[i + 3] / 255, an = a + ao * (1 - a);
      son[i] = (r * a + son[i] * ao * (1 - a)) / an; son[i + 1] = (g * a + son[i + 1] * ao * (1 - a)) / an; son[i + 2] = (b * a + son[i + 2] * ao * (1 - a)) / an;
      son[i + 3] = an * 255;
      M[i] = md[i] * a + M[i] * (1 - a); M[i + 1] = md[i + 1] * a + M[i + 1] * (1 - a); M[i + 2] = md[i + 2] * a + M[i + 2] * (1 - a); M[i + 3] = 255;
    }
  }
  cv.getContext('2d').putImageData(new ImageData(son, w, h), 0, 0);
  return { cv, maske: new ImageData(M, w, h), ref: { ust: ust.av, alt: alt ? alt.av : ust.av } };
}
