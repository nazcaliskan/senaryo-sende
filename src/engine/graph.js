// Hikâye grafiği yardımcıları (DOM'a ve three.js'e bağlı değil; testler de kullanır).

// Kararlar iki biçimde yazılabilir: [metin, hedef] ya da { t, to, set, toast, if }.
export const normChoice = c => Array.isArray(c) ? { t: c[0], to: c[1] } : c;

// Bir düğümden çıkan bütün kenarlar: next, kararlar ve route.
// route: satırı olmayan düğümde hemen, satırı olan düğümde satırlar bitince çalışır.
export function edges(n) {
  const out = [];
  if (n.next) out.push(n.next);
  if (n.choices) for (const c of n.choices) out.push(normChoice(c).to);
  if (n.route) for (const r of n.route) out.push(r[1]);
  return out;
}
