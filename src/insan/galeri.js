// Geliştirme için 3D karakter galerisi (galeri.html): eşlenmiş hikâye karakterleri ızgarada, stüdyo ışığında.
// ?k=dunya (yalnızca bir hikâyenin kadrosu), ?n=24&bas=0 (aralık), ?yakin (bel üstü), ?yuz (yüz), ?el (el), ?ifade=gulumse,
// ?ornek=sac|kiyafet|ten|yas|ifade (düzenleyici seçeneklerinin örnekleri). Her karakter kendi hücresinde ve kamerasıyla çizilir.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { insan3d } from './insan3d.js';
import { gorunum3d } from './esle3d.js';
import { bildirimYukle } from './yukle.js';
import { WORLDS } from '../stories/index.js';
import { hikayeEsle } from '../karakter2d/eslem.js';
import { VARSAYILAN } from '../karakter2d/ciz.js';
import { SAC_KADIN, SAC_ERKEK } from '../karakter2d/sac.js';
import { KIYAFETLER } from '../karakter2d/govde.js';

const q = new URLSearchParams(location.search);
const cv = document.getElementById('c');
const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
r.setPixelRatio(1); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 0.92;   // açık tenler ışıkta solmasın
r.shadowMap.enabled = true;
const sc = new THREE.Scene(); sc.background = new THREE.Color(0x2a2a30);
const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; sc.environmentIntensity = 0.42;
const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
const key = new THREE.DirectionalLight(0xffe6d2, 1.85); key.position.set(3, 5, 6); sc.add(key);
const fill = new THREE.DirectionalLight(0xc8d8ff, 0.6); fill.position.set(-5, 2, 3); sc.add(fill);
const rim = new THREE.DirectionalLight(0xffffff, 1.2); rim.position.set(-2, 4, -5); sc.add(rim);
sc.add(new THREE.HemisphereLight(0xfff4ea, 0x3a3430, 0.3));
const zemin = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: 0x3a3a40, roughness: 0.9 })); zemin.rotation.x = -Math.PI / 2; sc.add(zemin);

await bildirimYukle();
let liste = [];
const ornek = q.get('ornek');
const temel = (cins, ek) => Object.assign({}, VARSAYILAN, { cins, sac: cins === 'k' ? 'uzun' : 'kisa', sacRenk: '#3e2517', ten: '#dba27a' }, ek);
if (ornek === 'sac') { for (const s of Object.keys(SAC_KADIN)) liste.push(['k.' + s, temel('k', { sac: s })]); for (const s of Object.keys(SAC_ERKEK)) liste.push(['e.' + s, temel('e', { sac: s })]); }
else if (ornek === 'kiyafet') { for (const c of ['k', 'e']) for (const k of Object.keys(KIYAFETLER)) if (c === 'k' || !KIYAFETLER[k].kadin) liste.push([c + '.' + k, temel(c, { kiyafet: k, ustRenk: '#8a3a3a', altRenk: '#2c3446' })]); }
else if (ornek === 'ifade') { for (const c of ['k', 'e']) for (const f of ['notr', 'gulumse', 'kahkaha', 'uzgun', 'kizgin', 'saskin', 'endiseli', 'utangac']) liste.push([c + ':' + f, temel(c, { ten: c === 'k' ? '#e8b48f' : '#c98c62', sac: c === 'k' ? 'kakul' : 'kisa', sakal: c === 'e' ? 'kirli' : null, ruj: c === 'k' ? '#b3202e' : null, allik: 0.6 })]); }
else if (ornek === 'poz') { for (const c of ['k', 'e']) for (const pz of ['serbest', 'cep', 'bel', 'kavus']) for (const a of ['a']) liste.push([c + pz + a, temel(c, { poz: pz, kiyafet: c === 'k' ? 'bluz' : 'gomlek' })]); }
else if (ornek === 'ten') { const T = ['#fde7d6', '#f1c7a5', '#dba27a', '#b07650', '#7a4c32', '#47291c']; for (const c of ['k', 'e']) for (const t of T) liste.push([c + t, temel(c, { ten: t })]); }
else if (ornek === 'yas') { for (const c of ['k', 'e']) for (const y of ['genc', 'orta', 'yasli']) for (const v of ['ince', 'orta', 'dolgun']) liste.push([c + y + v, temel(c, { yas: y, vucut: v, sacRenk: y === 'yasli' ? '#dcd9d4' : y === 'orta' ? '#6e6a68' : '#3e2517' })]); }
else for (const w of WORLDS) { if (q.get('k') && w.id !== q.get('k')) continue; const m = hikayeEsle(w); for (const [k, p] of Object.entries(m)) liste.push([w.id + '.' + k, p]); }
const n = +(q.get('n') || (ornek ? 99 : 24)); const bas = +(q.get('bas') || 0);
liste = liste.slice(bas, bas + n);
// Her karakter kendi hücresinde, kendi kamerasıyla (makas/görüş alanı) çizilir.
const yakin = q.has('yakin'), yuz = q.has('yuz');
const karakterler = [];
liste.forEach(([ad, p]) => { const g = insan3d(gorunum3d(p, ad), { kalite: 'yuksek' }); g.visible = false; sc.add(g); karakterler.push(g); });
const oran = yuz ? 0.85 : yakin ? 0.8 : 0.42;           // hücre en/boy
let kol = 1, satir = 1;
function izgara() { const N = karakterler.length; let en = 1; for (let c = 1; c <= N; c++) { const r = Math.ceil(N / c); const w = innerWidth / c, h = innerHeight / r; const sigan = Math.min(w, h * oran); if (sigan > en) { en = sigan; kol = c; satir = r; } } }
function boyut() { r.setSize(innerWidth, innerHeight, false); izgara(); }
boyut(); addEventListener('resize', boyut);
await Promise.all(karakterler.map(g => g.userData.hazir));
if (q.get('ifade')) for (const g of karakterler) g.userData.ifade(q.get('ifade'));
if (ornek === 'ifade') karakterler.forEach((g, i) => g.userData.ifade(liste[i][0].split(':')[1]));
document.getElementById('bilgi').textContent = liste.length + ' karakter';
r.setScissorTest(true); r.autoClear = false;
function ciz(t, dt) {
  r.setViewport(0, 0, innerWidth, innerHeight); r.setScissor(0, 0, innerWidth, innerHeight); r.setClearColor(0x1a1a20); r.clear();
  const w = innerWidth / kol, h = innerHeight / satir;
  karakterler.forEach((g, i) => {
    const x = (i % kol) * w, y = innerHeight - (Math.floor(i / kol) + 1) * h;
    r.setViewport(x, y, w, h); r.setScissor(x, y, w, h);
    cam.aspect = w / h;
    const yy = g.userData.yuzY || 1.55;
    if (q.has('el')) { cam.fov = 20; cam.position.set(0.35, 0.95, 0.9); cam.lookAt(0.2, 0.85, 0); }
    else if (yuz) { cam.fov = 18; cam.position.set(0, yy, 0.95); cam.lookAt(0, yy - 0.02, 0); }
    else if (yakin) { cam.fov = 22; cam.position.set(0, yy - 0.12, 1.75); cam.lookAt(0, yy - 0.16, 0); }
    else { cam.fov = 22; const boy = yy + 0.2; const d = (boy * 0.47) / Math.tan(THREE.MathUtils.degToRad(11)) / Math.min(1, cam.aspect / 0.45); cam.position.set(0, boy * 0.55, d); cam.lookAt(0, boy * 0.5, 0); }
    cam.updateProjectionMatrix();
    if (q.has('yan')) g.rotation.y = Math.PI / 2.2;
    g.visible = true; g.userData.bak(cam.position); g.userData.update(t, dt, false);
    r.render(sc, cam); g.visible = false;
  });
}
window.__galeriHazir = true; window.__karakterler = karakterler;
let t0 = performance.now();
function kare(now) { requestAnimationFrame(kare); const t = now / 1000, dt = Math.min(0.05, (now - t0) / 1000); t0 = now; ciz(t, dt); }
requestAnimationFrame(kare);
