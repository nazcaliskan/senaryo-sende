// Geliştirme için 3D karakter galerisi (galeri.html): eşlenmiş hikâye karakterleri ızgarada, stüdyo ışığında.
// ?k=dunya (yalnızca bir hikâyenin kadrosu), ?n=24&bas=0 (aralık), ?yakin (bel üstü), ?yuz (yüz), ?el (el), ?ifade=gulumse,
// ?konus=2 (konuşan ağız), ?kalite=dusuk, ?ornek=avatar|ifade|poz|boya (&av=k05,e07). Her karakter kendi hücresinde ve kamerasıyla çizilir.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { insan3d } from './insan3d.js';
import { gorunum3d } from './esle3d.js';
import { bildirimYukle } from './yukle.js';
import { WORLDS } from '../stories/index.js';
import { hikayeEsle } from '../karakter2d/eslem.js';
import { VARSAYILAN } from '../karakter2d/ciz.js';
import { AVATARLAR } from './katalog3d.js';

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
// ?ornek=avatar: bütün avatarlar; ?ornek=ifade: ifadeler; ?ornek=poz: duruşlar; ?ornek=boya: renk değiştirme örnekleri
const av = id => Object.assign({}, VARSAYILAN, { cins: AVATARLAR[id].cins, av3: id, yas: AVATARLAR[id].yaslar[0] });
if (ornek === 'avatar') for (const id of Object.keys(AVATARLAR)) liste.push([id, av(id)]);
else if (ornek === 'ifade') { const ids = (q.get('av') || 'k05,e07').split(','); for (const id of ids) for (const f of ['notr', 'gulumse', 'kahkaha', 'uzgun', 'kizgin', 'saskin']) liste.push([id + ':' + f, av(id)]); }
else if (ornek === 'poz') { for (const id of (q.get('av') || 'k15,e08').split(',')) for (const pz of ['serbest', 'onde', 'cep', 'bel', 'kavus']) liste.push([id + pz, Object.assign(av(id), { poz: pz })]); }
else if (ornek === 'morf') { const id = q.get('av') || 'k08'; for (const m of (q.get('m') || 'jawOpen,lowerDown,stretch,upperUp,mouthClose,press').split(',')) liste.push([id + '~' + m, av(id)]); }
else if (ornek === 'liste') { for (const id of (q.get('av') || 'k05').split(',')) liste.push([id, Object.assign(av(id), { gozRenk: q.get('goz') ? '#' + q.get('goz') : '#4a2c18' })]); }
else if (ornek === 'boya') { const id = q.get('av') || 'k08'; for (const [t, s3, u, a] of [[null, null, null, null], ['#8d5a3a', null, null, null], [null, '#d9d6d0', null, null], [null, '#1c1410', '#2f5fa8', '#3a3430'], ['#f1c9a5', '#8a2a2a', '#3f7a5a', null]]) liste.push([id + (t || '') + (s3 || ''), Object.assign(av(id), { ten3: t, sac3: s3, ust3: u, alt3: a })]); }
else for (const w of WORLDS) { if (q.get('k') && w.id !== q.get('k')) continue; const m = hikayeEsle(w); for (const [k, p] of Object.entries(m)) liste.push([w.id + '.' + k, p]); }
const n = +(q.get('n') || (ornek ? 99 : 24)); const bas = +(q.get('bas') || 0);
liste = liste.slice(bas, bas + n);
// Her karakter kendi hücresinde, kendi kamerasıyla (makas/görüş alanı) çizilir.
const yakin = q.has('yakin'), yuz = q.has('yuz');
const karakterler = [];
liste.forEach(([ad, p]) => { const g = insan3d(gorunum3d(p, ornek ? 'oyuncu' : ad), { kalite: q.get('kalite') || 'yuksek' }); g.visible = false; sc.add(g); karakterler.push(g); });
const oran = yuz ? 0.85 : yakin ? 0.8 : 0.42;           // hücre en/boy
let kol = 1, satir = 1;
function izgara() { const N = karakterler.length; if (q.get('kol')) { kol = +q.get('kol'); satir = Math.ceil(N / kol); return; } let en = 1; for (let c = 1; c <= N; c++) { const r = Math.ceil(N / c); const w = innerWidth / c, h = innerHeight / r; const sigan = Math.min(w, h * oran); if (sigan > en) { en = sigan; kol = c; satir = r; } } }
function boyut() { r.setSize(innerWidth, innerHeight, false); izgara(); }
boyut(); addEventListener('resize', boyut);
await Promise.all(karakterler.map(g => g.userData.hazir));
if (q.get('ifade')) for (const g of karakterler) g.userData.ifade(q.get('ifade'));
if (ornek === 'ifade') karakterler.forEach((g, i) => g.userData.ifade(liste[i][0].split(':')[1]));
if (ornek === 'morf') karakterler.forEach((g, i) => { const d = g.userData.insan3d, a = liste[i][0].split('~')[1]; if (a in d.adIdx) d.statik[d.adIdx[a]] = 1; });
if (q.get('konus')) karakterler.forEach(g => { g.userData.insan3d.agizSekil = +q.get('konus'); g.userData.insan3d.agizGenlik = 0.5; });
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
    g.visible = true; g.userData.bak(cam.position); g.userData.update(t, dt, !!q.get('konus'));
    r.render(sc, cam); g.visible = false;
  });
}
window.__galeriHazir = true; window.__izgara = () => ({ kol, satir, adlar: liste.map(l => l[0]) }); window.__karakterler = karakterler;
let t0 = performance.now();
function kare(now) { requestAnimationFrame(kare); const t = now / 1000, dt = Math.min(0.05, (now - t0) / 1000); t0 = now; ciz(t, dt); }
requestAnimationFrame(kare);
