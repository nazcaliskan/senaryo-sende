// Koşullar ve kararların etkisi (DOM'dan bağımsız; motor da testler de kullanır).
//
// Koşul biçimleri:
//   'bayrak'      bayrak konmuşsa
//   '!bayrak'     bayrak konmamışsa
//   'selim>=3'    güven ölçeri karşılaştırması (>=, <=, >, <, ==, !=)
//   'a&!b&selim>=3'  hepsi birden (VE); parçalar yukarıdaki biçimlerden biri
// Güven değerleri 0-5 arasındadır; hiç değişmemiş ölçer GUVEN_VARSAYILAN sayılır.

export const GUVEN_MIN = 0, GUVEN_MAX = 5, GUVEN_VARSAYILAN = 2;
export const clampGuven = v => Math.max(GUVEN_MIN, Math.min(GUVEN_MAX, v));
export const guvenOf = (guven, kim) => (guven[kim] !== undefined ? guven[kim] : GUVEN_VARSAYILAN);

const OLCER = /^\s*([\wçğıöşüÇĞİÖŞÜ]+)\s*(>=|<=|==|!=|>|<)\s*(-?\d+)\s*$/;

export function evalCond(c, flags, guven) {
  if (!c) return true;
  if (c.includes('&')) return c.split('&').every(p => evalCond(p.trim(), flags, guven));
  const m = c.match(OLCER);
  if (m) {
    const v = guvenOf(guven, m[1]), n = +m[3];
    switch (m[2]) { case '>=': return v >= n; case '<=': return v <= n; case '>': return v > n; case '<': return v < n; case '==': return v === n; default: return v !== n; }
  }
  return c[0] === '!' ? !flags.has(c.slice(1)) : flags.has(c);
}

// Bir kararın bayrak ve güven etkisini uygular.
export function applyChoice(c, flags, guven) {
  if (c.set) for (const f of [].concat(c.set)) flags.add(f);
  if (c.delil) for (const d of [].concat(c.delil)) flags.add('delil_' + d);
  if (c.guven) for (const k in c.guven) guven[k] = clampGuven(guvenOf(guven, k) + c.guven[k]);
  adimKoy(c, flags);
}

// Görev adımları (src/engine/gorev.js): adim: 'gorev.adim' ya da liste; bayrak 'gorev_<gorev>_<adim>'.
function adimKoy(x, flags) {
  if (x && x.adim) for (const a of [].concat(x.adim)) { const s = String(a), i = s.indexOf('.'); if (i > 0) flags.add('gorev_' + s.slice(0, i) + '_' + s.slice(i + 1)); }
}

// Düğüme girince kazanılan deliller: { delil: 'kimlik' } ya da ['a', 'b']. Bayrak olarak 'delil_kimlik' konur.
// Düğümün görev adımları (adim) da girince konur.
export function applyNode(n, flags) { if (n && n.delil) for (const d of [].concat(n.delil)) flags.add('delil_' + d); adimKoy(n, flags); }
