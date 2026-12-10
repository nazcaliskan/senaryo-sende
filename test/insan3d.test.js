// 3D insanlar (src/insan/): hikâye kadrolarının 3D eşlemesi tutarlı ve geçerli; düzenleyicide yapılan her seçim
// oyundaki 3D avatarla birebir aynı; varlıklar diskte, lisansları CC0, indirme bütçesi içinde.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { hikayeEsle, bolumEsle } from '../src/karakter2d/eslem.js';
import { gorunum3d, SAC3D, KAS3D, SAKAL3D, GOZLUK3D } from '../src/insan/esle3d.js';
import { profil } from '../src/avatar/profil.js';
import { oyuncu2d, ALANLAR, FAR_RENK, ALT_RENK, IC_RENK, KRAVAT_RENK } from '../src/karakter2d/profil2d.js';
import { VARSAYILAN } from '../src/karakter2d/ciz.js';
import { SAC_KADIN, SAC_ERKEK } from '../src/karakter2d/sac.js';
import { KIYAFETLER } from '../src/karakter2d/govde.js';
import { TENLER, SAC_RENK, GOZ_RENK, KIYAFET_RENK, RUJ_RENK } from '../src/karakter2d/renk.js';

const KOK = new URL('../public/insan/', import.meta.url);
const B = JSON.parse(fs.readFileSync(new URL('insan.json', KOK)));
const boyut = f => fs.statSync(new URL(f, KOK)).size;
const var_ = f => fs.existsSync(new URL(f, KOK));

// Bir 3D görünüşün geçerliliği: her parça, doku ve şekil anahtarı bildirimde ve diskte var
function gecerli(g, ad) {
  assert.ok(g.cins === 'k' || g.cins === 'e', ad + ' cins');
  assert.ok(B.deri[g.deri.doku], ad + ' deri ' + g.deri.doku);
  assert.match(g.deri.renk, /^#[0-9a-f]{6}$/i, ad + ' ten');
  assert.ok(B.goz[g.goz], ad + ' göz ' + g.goz);
  assert.ok(g.olcek > 0.9 && g.olcek < 1.1, ad + ' ölçek');
  for (const [a, w] of Object.entries(g.morf)) {
    assert.ok(B.anahtarlar.includes(a), ad + ' bilinmeyen şekil anahtarı ' + a);
    assert.ok(w >= 0 && w <= 1.5, ad + ' ' + a + '=' + w);
  }
  const turler = new Set();
  for (const p of g.parcalar) {
    const v = B.varliklar[p.id];
    assert.ok(v, ad + ' bilinmeyen parça ' + p.id);
    assert.ok(v.cins.includes(g.cins), ad + ' ' + p.id + ' bu cinsiyete uymuyor');
    assert.ok(var_(g.cins + '/' + p.id + '.glb'), p.id + ' GLB yok');
    for (const k of ['doku', 'normal', 'maske']) if (v[k]) assert.ok(var_('doku/' + v[k]), p.id + ' ' + k);
    if (p.renk) assert.match(p.renk, /^#[0-9a-f]{6}$/i, ad + ' ' + p.id + ' renk');
    turler.add(v.tur);
  }
  // her karakterin kaşı, kirpiği, ayakkabısı ve bir üst giysisi var; tek parçalı giysi yoksa alt giysisi de
  for (const t of ['kas', 'kirpik', 'ayakkabi']) assert.ok(turler.has(t), ad + ' ' + t + ' yok');
  assert.ok(turler.has('set') || turler.has('elbise') || (turler.has('ust') && turler.has('alt')), ad + ' kıyafet eksik: ' + [...turler]);
}

test('her hikâye karakteri geçerli bir 3D görünüşe eşlenir (40+ farklı karakter)', () => {
  const imzalar = new Set(); let n = 0;
  for (const w of WORLDS) for (const [k, p] of Object.entries(hikayeEsle(w))) {
    const g = gorunum3d(p, w.id + '.' + k); gecerli(g, w.id + '.' + k); n++;
    imzalar.add(JSON.stringify([g.cins, g.parcalar.map(x => x.id + x.renk), g.deri, g.morf]));
  }
  assert.ok(n >= 40, 'karakter sayısı ' + n);
  assert.ok(imzalar.size >= 40, 'farklı 3D görünüş sayısı ' + imzalar.size);
});

test('aynı karakter bütün bölümlerde aynı 3D görünüşe sahip (deterministik)', () => {
  for (const w of WORLDS) {
    const h = hikayeEsle(w);
    for (const ep of episodesOf(w)) {
      const m = bolumEsle(w, ep.cast || {}, w.id);
      for (const k of Object.keys(ep.cast || {})) assert.deepEqual(gorunum3d(m[k], w.id + '.' + k), gorunum3d(h[k], w.id + '.' + k), `${w.id}.${k} bölüm ${ep.no}`);
    }
    // yeniden hesaplama aynı sonucu verir
    for (const [k, p] of Object.entries(h)) assert.deepEqual(gorunum3d(JSON.parse(JSON.stringify(p)), w.id + '.' + k), gorunum3d(p, w.id + '.' + k));
  }
});

test('bir kadroda kadınlar kadın, erkekler erkek bedeniyle; yaşlılar yaşlı derisiyle; meslek kıyafetleri doğru', () => {
  for (const w of WORLDS) for (const [k, p] of Object.entries(hikayeEsle(w))) {
    const g = gorunum3d(p, w.id + '.' + k);
    assert.equal(g.cins, p.cins, w.id + '.' + k);
    assert.ok(g.deri.doku.includes('_' + (p.yas || 'genc') + '_'), w.id + '.' + k + ' yaş derisi');
    if (p.kiyafet === 'doktor') assert.ok(g.parcalar.some(x => x.id === 'takim_e_smokin' && x.renk === '#f4f4f2'), w.id + '.' + k + ' doktor önlüğü');
    if (p.kiyafet === 'hasta') assert.ok(g.parcalar.some(x => x.id === 'elbise_tunik'), w.id + '.' + k + ' hastane önlüğü');
    if (p.cins === 'e' && p.sakal && SAKAL3D[p.sakal]) assert.ok(g.parcalar.some(x => x.id === SAKAL3D[p.sakal]), w.id + '.' + k + ' sakal');
  }
});

// Düzenleyicinin sunduğu bütün seçenekler (karakter2d/duzenleyici.js ile aynı kaynaklar; test/oyuncu2d.test.js gibi)
function secenekler(cins) {
  const I = ALANLAR.IZIN, out = [];
  const ekle = (k, liste) => { for (const v of liste) out.push([k, v]); };
  for (const k of ['vucut', 'yuz', 'gozTip', 'burunTip', 'dudakTip', 'kasTip', 'ceneTip', 'poz', 'yas', 'gozluk', 'kupe', 'sapka', 'liner', 'kirpik', 'aci']) ekle(k, I[k]);
  ekle('sac', Object.keys(cins === 'k' ? SAC_KADIN : SAC_ERKEK));
  ekle('kiyafet', Object.keys(KIYAFETLER).filter(k => cins === 'k' || !KIYAFETLER[k].kadin));
  if (cins === 'k') ekle('alt', ['pantolon', 'etek']); else ekle('sakal', I.sakal);
  ekle('ten', TENLER); ekle('gozRenk', GOZ_RENK); ekle('sacRenk', SAC_RENK); ekle('ustRenk', KIYAFET_RENK); ekle('altRenk', ALT_RENK);
  ekle('icRenk', IC_RENK); ekle('vurgu', KRAVAT_RENK); ekle('ruj', RUJ_RENK); ekle('far', FAR_RENK); ekle('boy', [-1, -0.3, 0, 0.6, 1]);
  for (const k of ['burunBoy', 'gozAra', 'gozBoy', 'kasYuk', 'kasAci', 'agizEn', 'yuzEn']) ekle(k, [-1, 0.5, 1]);
  for (const k of ALANLAR.RENKLER) out.push([k, '#1f9e77']);
  return out;
}
const temel = cins => Object.assign({}, VARSAYILAN, { cins, sac: cins === 'k' ? 'uzun' : 'kisa', _v: 1 });
function kaydetYukle(p) {
  profil.k2 = JSON.parse(JSON.stringify(Object.assign({}, profil, { k2: p }))).k2;
  return oyuncu2d();
}

test('düzenleyicideki her seçim kaydedilip yeniden yüklenince oyundaki 3D avatar önizlemeyle birebir aynı', () => {
  for (const cins of ['k', 'e']) for (const [k, v] of secenekler(cins)) {
    const p = Object.assign(temel(cins), { [k]: v });
    const onizleme = gorunum3d(p, 'oyuncu');               // düzenleyicinin önizlemesi (stage.js buildMe)
    gecerli(onizleme, cins + ' ' + k + '=' + v);
    const oyun = gorunum3d(kaydetYukle(JSON.parse(JSON.stringify(p))), 'oyuncu');   // yeniden yüklemeden sonra oyunda
    assert.deepEqual(oyun, onizleme, `${cins} ${k}=${v} oyunda farklı`);
  }
});

test('düzenleyicideki görünür seçimler 3D avatarda gerçekten değişiklik yaratır', () => {
  const fark = (cins, k, a, b) => JSON.stringify(gorunum3d(Object.assign(temel(cins), { [k]: a }), 'oyuncu')) !== JSON.stringify(gorunum3d(Object.assign(temel(cins), { [k]: b }), 'oyuncu'));
  for (const cins of ['k', 'e']) {
    const sac = Object.keys(cins === 'k' ? SAC_KADIN : SAC_ERKEK);
    for (let i = 1; i < sac.length; i++) assert.ok(fark(cins, 'sac', sac[0], sac[i]), cins + ' saç ' + sac[i]);
    for (const k of ['yuz', 'gozTip', 'burunTip', 'dudakTip', 'ceneTip', 'vucut', 'yas']) { const l = ALANLAR.IZIN[k]; for (let i = 1; i < l.length; i++) assert.ok(fark(cins, k, l[0], l[i]), cins + ' ' + k + '=' + l[i]); }
    for (let i = 1; i < TENLER.length; i++) assert.ok(fark(cins, 'ten', TENLER[0], TENLER[i]), 'ten');
    for (const g of Object.keys(GOZLUK3D)) assert.ok(fark(cins, 'gozluk', null, g), 'gözlük ' + g);
    for (const kt of Object.keys(KAS3D)) if (kt !== 'orta') assert.ok(fark(cins, 'kasTip', 'orta', kt), 'kaş ' + kt);
  }
  for (const s of ['kirli', 'biyik', 'keci', 'sakal']) assert.ok(fark('e', 'sakal', null, s), 'sakal ' + s);
  assert.ok(fark('k', 'ruj', null, RUJ_RENK[1]), 'ruj');
  assert.equal(Object.keys(SAC3D.k).length, Object.keys(SAC_KADIN).length);
  assert.equal(Object.keys(SAC3D.e).length, Object.keys(SAC_ERKEK).length);
});

test('bütün 3D varlıklar CC0 ve her karakterin indirmesi 1,5 MB altında', () => {
  for (const [id, v] of Object.entries(B.varliklar)) assert.equal(v.kaynak && v.kaynak.lisans, 'CC0', id);
  for (const d of Object.values(B.deri)) assert.equal(d.lisans, 'CC0');
  for (const d of Object.values(B.goz)) assert.equal(d.lisans, 'CC0');
  const kar = g => boyut(g.cins + '/govde.glb') + boyut('doku/' + B.deri[g.deri.doku].doku) + boyut('doku/' + B.goz[g.goz].doku) +
    g.parcalar.reduce((t, p) => { const v = B.varliklar[p.id]; return t + boyut(g.cins + '/' + p.id + '.glb') + ['doku', 'normal', 'maske'].reduce((s, k) => s + (v[k] ? boyut('doku/' + v[k]) : 0), 0); }, 0);
  let enBuyuk = 0, ad = '';
  for (const w of WORLDS) for (const [k, p] of Object.entries(hikayeEsle(w))) { const b = kar(gorunum3d(p, w.id + '.' + k)); if (b > enBuyuk) { enBuyuk = b; ad = w.id + '.' + k; } }
  for (const cins of ['k', 'e']) for (const kiyafet of Object.keys(KIYAFETLER)) { const b = kar(gorunum3d(Object.assign(temel(cins), { kiyafet }), 'oyuncu')); if (b > enBuyuk) { enBuyuk = b; ad = cins + ' ' + kiyafet; } }
  assert.ok(enBuyuk < 1.5 * 1024 * 1024, `en büyük karakter ${ad}: ${Math.round(enBuyuk / 1024)} KB`);
});

// ---------------------------------------------------------------- duruşlar, kadraj, saç gölgelendirmesi, kapaklar
test('2D duruşlar 3D duruşa eşlenir; IK duruşlarının (cep, belde el, kollar kavuşturulmuş) hazır ayarları tam', async () => {
  const { POZ3D } = await import('../src/insan/esle3d.js');
  const { KOL_IK, KOL_IK_POZ } = await import('../src/insan/insan3d.js');
  for (const [p, g] of [['kavus', 'kavus'], ['cep', 'cep'], ['omuz', 'cep'], ['bel', 'kalca'], ['onde', 'onde'], ['telefon', 'onde'], ['serbest', 'serbest']]) {
    assert.equal(POZ3D[p], g, p);
    assert.equal(gorunum3d(Object.assign(temel('k'), { poz: p }), 'oyuncu').poz, g, p);
  }
  for (const [poz, kollar] of Object.entries(KOL_IK_POZ)) for (const [s, ad] of Object.entries(kollar)) {
    assert.ok(s === 'l' || s === 'r', poz + ' kol ' + s);
    const A = KOL_IK[ad]; assert.ok(A, poz + ' -> ' + ad);
    for (const k of ['hedef', 'kutup']) assert.ok(Array.isArray(A[k]) && A[k].length === 3 && A[k].every(Number.isFinite), ad + ' ' + k);
    assert.ok(['pelvis', 'spine_03'].includes(A.taban), ad + ' taban');
    // bilek gövdenin önünde ya da yanında (kolu gövdenin içinden geçirecek hedef yok): ön (z) >= 0 ya da yanda (|x| >= 0,15)
    assert.ok(A.hedef[2] >= 0 || Math.abs(A.hedef[0]) >= 0.15, ad + ' bilek gövde içinde');
  }
  // kavuşturulmuş kollar: biri üstte biri altta, ikisi de karşı tarafa uzanır
  assert.ok(KOL_IK.kavusUst.hedef[1] > KOL_IK.kavusAlt.hedef[1] && KOL_IK.kavusUst.hedef[2] > KOL_IK.kavusAlt.hedef[2]);
  assert.ok(KOL_IK.kavusUst.hedef[0] < 0 && KOL_IK.kavusAlt.hedef[0] < 0);
});

test('kamera omuz plana yaklaşınca üç kişilik sahnede kenardaki karakter kadrajda kalır', async () => {
  const { kadrajHesapla } = await import('../src/scene/kadraj.js');
  const icinde = (hp, hl, k, fov, aspect) => {
    const yarim = Math.atan(Math.tan(fov * Math.PI / 360) * aspect), yaw = Math.atan2(hl.x - hp.x, hp.z - hl.z);
    return k.every(c => { const d = hp.z - c.z; return Math.atan2(c.x - 0.3 - hp.x, d) >= yaw - yarim - 1e-6 && Math.atan2(c.x + 0.3 - hp.x, d) <= yaw + yarim + 1e-6; });
  };
  for (const [fov, aspect, gap] of [[60, 0.46, 0.85], [44, 1.78, 1.25], [44, 1.33, 1.25]]) {
    const k = [-1, 0, 1].map((i, n) => ({ x: i * gap, z: -0.6 - Math.abs(i) * 0.25 + (n === 2 ? 0.28 : 0) }));
    // konuşan sağdaki karakter: kamera ona dönmüş ve yaklaşmış (stage.js omuz plan)
    const hp = { x: gap * 0.8, y: 1.6, z: 1.2 }, hl = { x: gap, y: 1.4, z: -1.2 };
    assert.ok(!icinde(hp, hl, k, fov, aspect), 'düzeltmeden önce biri kadraj dışında olmalı (sınama kurgusu)');
    kadrajHesapla(hp, hl, k, fov, aspect);
    assert.ok(icinde(hp, hl, k, fov, aspect), `fov ${fov} en/boy ${aspect}: kenardaki karakter kadraj dışında`);
  }
  // tek karakterde kadraja dokunulmaz
  const hp = { x: 0.5, y: 1.6, z: 1 }, hl = { x: 0.5, y: 1.4, z: -1.2 }; kadrajHesapla(hp, hl, [{ x: 0.5, z: -0.6 }], 60, 0.5);
  assert.deepEqual([hp.z, hl.x], [1, 0.5]);
});

test('saç gölgelendirmesi: Kajiya-Kay parlaması, kökten uca renk ve yoğunluk kabuğu yalnızca yüksek/orta kalitede', async () => {
  const src = fs.readFileSync(new URL('../src/insan/malzeme.js', import.meta.url), 'utf8');
  const ins = fs.readFileSync(new URL('../src/insan/insan3d.js', import.meta.url), 'utf8');
  assert.match(src, /uSacKay/); assert.match(src, /dFdx\( vMapUv \)/); assert.match(src, /attribute float _kok/);
  assert.match(ins, /const sac = v\.tur === 'sac' && d\.kalite !== 'dusuk'/, 'hafif kalitede saç shader eki yok');
  assert.match(ins, /sac && d\.kalite === 'yuksek'/, 'kabuk yalnızca yüksek kalitede');
  assert.match(src, /clearcoat: 1/, 'göz ıslaklığı');
});

test('her hikâyenin sinematik kapağı var: dikey 2:3 ve yatay 16:9 WebP, boyut bütçesi içinde', async () => {
  const sharp = (await import('sharp')).default;
  const KAPAK = new URL('../public/kapak/', import.meta.url);
  const plan = JSON.parse(fs.readFileSync(new URL('../scripts/kapak/plan.json', import.meta.url)));
  for (const w of WORLDS) {
    assert.ok(plan[w.id], w.id + ' kapak planı yok');
    for (const k of plan[w.id].kisiler) assert.ok(hikayeEsle(w)[k.k], w.id + ': kapaktaki ' + k.k + ' hikâye kadrosunda yok');
    for (const [ek, en, boy, min, max] of [['', 1000, 1500, 90, 230], ['_genis', 1920, 1080, 80, 260]]) {
      const f = new URL(w.id + ek + '.webp', KAPAK);
      assert.ok(fs.existsSync(f), w.id + ek + '.webp yok');
      const m = await sharp(fs.readFileSync(f)).metadata();
      assert.equal(m.format, 'webp'); assert.equal(m.width, en, w.id + ek + ' en'); assert.equal(m.height, boy, w.id + ek + ' boy');
      const kb = fs.statSync(f).size / 1024; assert.ok(kb >= min && kb <= max, `${w.id}${ek}: ${Math.round(kb)} KB`);
    }
  }
});
