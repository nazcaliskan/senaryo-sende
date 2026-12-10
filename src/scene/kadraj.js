// Sahne kamerası kadrajı (stage.js): saf hesap, tarayıcı API'si yok (testler node'da çalıştırır).
// Kadraj: kamera konuşana yaklaşıp (omuz plan) ona döndüğünde sahnedeki öbür karakterler kadrajdan çıkmasın. Görünen
// her karakterin baş-omuz genişliği (±pay) yatay görüş açısına sığmalı: sığmıyorsa kamera geri çekilir, sonra bakış
// yönü sığan aralığa kıstırılır (konuşana dönüş korunur, yalnızca kenardaki kişiyi kesecek kadar döndürülmez).
const KADRAJ_PAY = 0.34;
export function kadrajHesapla(hp, hl, kisiler, fovDer, aspect) {
  if (kisiler.length < 2) return;
  const yarim = Math.atan(Math.tan(fovDer * Math.PI / 360) * aspect) * 0.94;
  const acilar = () => { let a = Infinity, b = -Infinity; for (const k of kisiler) { const d = Math.max(0.3, hp.z - k.z); a = Math.min(a, Math.atan2(k.x - KADRAJ_PAY - hp.x, d)); b = Math.max(b, Math.atan2(k.x + KADRAJ_PAY - hp.x, d)); } return [a, b]; };
  let [a, b] = acilar();
  for (let i = 0; i < 24 && b - a > 2 * yarim; i++) { hp.z += 0.12; [a, b] = acilar(); }
  const uz = hp.z - hl.z, yaw = Math.atan2(hl.x - hp.x, uz);
  const yeni = Math.min(Math.max(yaw, b - yarim), a + yarim);
  if (Math.abs(yeni - yaw) > 1e-4) hl.x = hp.x + Math.tan(yeni) * uz;
}
