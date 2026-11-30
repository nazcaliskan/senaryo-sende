import * as THREE from 'three';

// Yüz dokusu: ten, göz, kaş, kirpik, eyeliner, far, ruj, allık bir tuvale çizilir ve kafa küresine sarılır.
export const hex = c => '#' + c.toString(16).padStart(6, '0');
export const RUJ = ['#b8695c', '#e0728a', '#c8202f', '#7a1832', '#d98a6a'], FAR = [null, '#8a5a3a', '#7a4a9a', '#3a6a9a', '#c9a03a'];
export function faceTex(o) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'), cx = 256, m = o.erkek ? 0.86 : 1;
  x.fillStyle = hex(o.ten); x.fillRect(0, 0, 1024, 512);
  const gr = x.createLinearGradient(0, 300, 0, 430); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(90,40,20,.16)'); x.fillStyle = gr; x.fillRect(0, 300, 1024, 212);
  x.translate(cx, 272); x.scale(1.5, 1.28); x.translate(-cx, -272);
  if (o.allik) { x.fillStyle = 'rgba(232,96,112,' + (0.17 * o.allik) + ')'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(cx + s * 80, 292, 36, 22, 0, 0, 7); x.fill(); } }
  if (o.yasli) { x.strokeStyle = 'rgba(110,70,50,.3)'; x.lineWidth = 2.5; for (const yy of [176, 190]) { x.beginPath(); x.moveTo(cx - 44, yy); x.quadraticCurveTo(cx, yy - 5, cx + 44, yy); x.stroke(); }
    for (const s of [-1, 1]) { x.beginPath(); x.moveTo(cx + s * 22, 288); x.quadraticCurveTo(cx + s * 37, 304, cx + s * 35, 324); x.stroke(); } }
  x.lineCap = 'round';
  for (const s of [-1, 1]) { const ex = cx + s * 50, ey = 244;
    if (FAR[o.far]) { x.globalAlpha = 0.55; x.fillStyle = FAR[o.far]; x.beginPath(); x.ellipse(ex, ey - 13, 31, 17, 0, 0, 7); x.fill(); x.globalAlpha = 1; }
    x.fillStyle = '#fbfbf7'; x.beginPath(); x.ellipse(ex, ey, 24, 11.5, 0, 0, 7); x.fill();
    x.save(); x.beginPath(); x.ellipse(ex, ey, 24, 11.5, 0, 0, 7); x.clip();
    x.fillStyle = hex(o.goz); x.beginPath(); x.arc(ex, ey - 1, 11.5, 0, 7); x.fill(); x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 2; x.stroke();
    x.fillStyle = '#0c0c0c'; x.beginPath(); x.arc(ex, ey - 1, 5.2, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.92)'; x.beginPath(); x.arc(ex + 4, ey - 5, 2.6, 0, 7); x.fill(); x.restore();
    x.strokeStyle = '#24160f'; x.lineWidth = o.liner ? 6.5 : (o.erkek ? 3 : 4); x.beginPath(); x.moveTo(ex - 25, ey + 1); x.quadraticCurveTo(ex, ey - 22, ex + 25, ey + 1); x.stroke();
    if (o.liner) { x.lineWidth = 5; x.beginPath(); x.moveTo(ex + s * 23, ey); x.lineTo(ex + s * 37, ey - 10); x.stroke(); }
    if (o.kirpik) { x.lineWidth = 2.2; for (let i = 0; i < 6; i++) { const q = i / 5, px = ex + s * (2 + q * 23), py = ey - 10.5 + q * q * 11; x.beginPath(); x.moveTo(px, py); x.lineTo(px + s * (2 + q * 5) * o.kirpik, py - (8 - q * 3) * (0.6 + 0.4 * o.kirpik)); x.stroke(); } }
    x.strokeStyle = 'rgba(70,35,25,.3)'; x.lineWidth = 2; x.beginPath(); x.moveTo(ex - 20, ey + 6); x.quadraticCurveTo(ex, ey + 15, ex + 20, ey + 6); x.stroke();
    x.strokeStyle = hex(o.kasRenk); x.lineWidth = [4.5, 7.5, 11][o.kas]; x.beginPath(); x.moveTo(ex - s * 27, ey - 29); x.quadraticCurveTo(ex + s * 4, ey - 43, ex + s * 29, ey - 31); x.stroke(); }
  x.strokeStyle = 'rgba(120,65,45,.4)'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx - 10, 288); x.quadraticCurveTo(cx, 295, cx + 10, 288); x.stroke();
  if (o.biyik) { x.fillStyle = hex(o.kasRenk); x.beginPath(); x.moveTo(cx - 30, 313); x.quadraticCurveTo(cx - 14, 296, cx, 303); x.quadraticCurveTo(cx + 14, 296, cx + 30, 313); x.quadraticCurveTo(cx, 306, cx - 30, 313); x.fill(); }
  const ly = 322, lw = 25 * m; x.fillStyle = RUJ[o.ruj] || RUJ[0];
  x.beginPath(); x.moveTo(cx - lw, ly); x.quadraticCurveTo(cx - lw * 0.45, ly - 11 * m, cx, ly - 6 * m); x.quadraticCurveTo(cx + lw * 0.45, ly - 11 * m, cx + lw, ly); x.quadraticCurveTo(cx, ly + 4, cx - lw, ly); x.fill();
  x.beginPath(); x.moveTo(cx - lw, ly); x.quadraticCurveTo(cx, ly + 20 * m, cx + lw, ly); x.quadraticCurveTo(cx, ly + 3, cx - lw, ly); x.fill();
  x.strokeStyle = 'rgba(70,20,20,.55)'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - lw, ly); x.quadraticCurveTo(cx, ly + 4, cx + lw, ly); x.stroke();
  if (o.ruj > 0) { x.fillStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.ellipse(cx, ly + 8 * m, 9, 2.6, 0, 0, 7); x.fill(); }
  x.setTransform(1, 0, 0, 1, 0, 0);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; return tx;
}
