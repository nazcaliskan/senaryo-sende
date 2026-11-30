// Mekânlar. Her mekân ayrı dosyadadır ve ilk kullanıldığında yüklenir (geç yükleme).
// Mekân modülü: export default { hdri: 'poly haven kimliği', bilgi: { gok, sis }, async kur(grup, ctx) -> anim(t, mood, dt) }
export const SET_ADLARI = ['yali', 'iskele', 'mahzen', 'bahce', 'hastane', 'sokak', 'gazino', 'oda'];
const Y = {
  yali: () => import('./yali.js'), iskele: () => import('./iskele.js'), mahzen: () => import('./mahzen.js'), bahce: () => import('./bahce.js'),
  hastane: () => import('./hastane.js'), sokak: () => import('./sokak.js'), gazino: () => import('./gazino.js'), oda: () => import('./oda.js')
};
export const setModulu = ad => (Y[ad] || Y.yali)();
