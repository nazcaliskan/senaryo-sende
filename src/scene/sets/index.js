// Mekânlar. Her mekân ayrı dosyadadır ve ilk kullanıldığında yüklenir (geç yükleme).
// Mekân modülü: export default { hdri: 'poly haven kimliği', bilgi: { gok, sis }, async kur(grup, ctx) -> anim(t, mood, dt) }
export const SET_ADLARI = ['yali', 'iskele', 'mahzen', 'bahce', 'hastane', 'sokak', 'gazino', 'oda',
  'gazino_ust', 'gazino_bahce', 'kuzguncuk', 'kuzguncuk_oda', 'sariyer_sahil', 'avukat_burosu', 'resmi_daire', 'gazino_bugun', 'sariyer_barinak',
  'vapur', 'vapur_guverte', 'kafe', 'apartman', 'okul', 'ev', 'ofis'];
const Y = {
  yali: () => import('./yali.js'), iskele: () => import('./iskele.js'), mahzen: () => import('./mahzen.js'), bahce: () => import('./bahce.js'),
  hastane: () => import('./hastane.js'), sokak: () => import('./sokak.js'), gazino: () => import('./gazino.js'), oda: () => import('./oda.js'),
  gazino_ust: () => import('./gazino_ust.js'), gazino_bahce: () => import('./gazino_bahce.js'), kuzguncuk: () => import('./kuzguncuk.js'),
  kuzguncuk_oda: () => import('./kuzguncuk_oda.js'), sariyer_sahil: () => import('./sariyer_sahil.js'), avukat_burosu: () => import('./avukat_burosu.js'),
  resmi_daire: () => import('./resmi_daire.js'), gazino_bugun: () => import('./gazino_bugun.js'), sariyer_barinak: () => import('./sariyer_barinak.js'),
  vapur: () => import('./vapur.js'), vapur_guverte: () => import('./vapur_guverte.js'), kafe: () => import('./kafe.js'), apartman: () => import('./apartman.js'), okul: () => import('./okul.js'),
  ev: () => import('./ev.js'), ofis: () => import('./ofis.js')
};
export const setModulu = ad => (Y[ad] || Y.yali)();
