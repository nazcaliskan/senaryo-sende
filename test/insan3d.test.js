// Gerçekçi 3D insanlar (src/insan/, Microsoft Rocketbox avatarları, MIT): hikâye kadrolarının avatar eşlemesi tutarlı ve
// geçerli; bir kadroda aynı avatar iki kez kullanılmaz; düzenleyicide yapılan her seçim oyundaki 3D avatarla birebir
// aynı; eski kayıtlar geçerli bir avatara eşlenir; varlıklar diskte, lisans MIT, indirme bütçesi içinde.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { WORLDS } from '../src/stories/index.js';
import { RENDER_BEKLEYEN } from '../src/stories/render_bekleyen.js';
import { episodesOf } from '../src/engine/episodes.js';
import { hikayeEsle, bolumEsle, profildenEski } from '../src/karakter2d/eslem.js';
import { gorunum3d, avatarSec, avatarListesi } from '../src/insan/esle3d.js';
import { AVATARLAR } from '../src/insan/katalog3d.js';
import { profil, VARS } from '../src/avatar/profil.js';
import { oyuncu2d, ALANLAR, ALT_RENK } from '../src/karakter2d/profil2d.js';
import { VARSAYILAN } from '../src/karakter2d/ciz.js';
import { KIYAFETLER } from '../src/karakter2d/govde.js';
import { TENLER, SAC_RENK, KIYAFET_RENK, GOZ_RENK } from '../src/karakter2d/renk.js';

const KOK = new URL('../public/insan/', import.meta.url);
const B = JSON.parse(fs.readFileSync(new URL('insan.json', KOK)));
const var_ = f => fs.existsSync(new URL(f, KOK));
const renk = /^#[0-9a-f]{6}$/i;

// Bir 3D görünüşün geçerliliği: avatar katalogda ve diskte (model + dokular + maskeler), cinsiyet uyumlu, renkler geçerli
function gecerli(g, ad) {
  assert.ok(g.cins === 'k' || g.cins === 'e', ad + ' cins');
  const A = AVATARLAR[g.avatar]; assert.ok(A, ad + ' bilinmeyen avatar ' + g.avatar);
  assert.equal(A.cins, g.cins, ad + ' avatarın cinsiyeti');
  for (const f of ['model.glb', 'bas.webp', 'govde.webp', 'bas_d.webp', 'govde_d.webp', 'maske_bas.webp', 'maske_govde.webp', 'onizleme.webp', ...(A.malz.includes('sac') ? ['sac.webp', 'sac_d.webp'] : [])])
    assert.ok(var_(g.avatar + '/' + f), g.avatar + '/' + f + ' yok');
  for (const n of A.normal) assert.ok(var_(g.avatar + '/' + n + '_n.webp') && var_(g.avatar + '/' + n + '_n_d.webp'), g.avatar + ' normal ' + n);
  for (const e of A.ek) assert.ok(var_(g.avatar + '/' + e + '.webp'), g.avatar + ' ' + e);
  for (const k of ['ten', 'sac', 'ust', 'alt']) assert.ok(g[k] === null || renk.test(g[k]), ad + ' ' + k + '=' + g[k]);
  assert.match(g.goz, renk, ad + ' göz rengi');
  assert.ok(g.olcek > 0.94 && g.olcek < 1.06, ad + ' ölçek'); assert.ok(g.en >= 0.9 && g.en <= 1.1, ad + ' en');
}

test('katalog: 40-60 avatar, iki cinsiyet ve üç yaş bandı, her birinin yüz şekil anahtarları ve referans renkleri var', () => {
  const ids = Object.keys(AVATARLAR);
  assert.ok(ids.length >= 40 && ids.length <= 64, 'avatar sayısı ' + ids.length);
  for (const c of ['k', 'e']) for (const y of ['genc', 'orta', 'yasli']) assert.ok(avatarListesi(c, y).length >= 4, c + ' ' + y + ' az');
  for (const id of ids) {
    const v = B.avatarlar[id]; assert.ok(v, id + ' bildirimde yok');
    for (const a of ['blink', 'smile', 'jawOpen', 'frown', 'browInnerUp', 'browDown', 'eyeWide', 'mouthFunnel', 'press']) assert.ok(v.anahtarlar.includes(a), id + ' ' + a);
    assert.match(AVATARLAR[id].ref.ten, renk); assert.ok(AVATARLAR[id].gozY > 1.4 && AVATARLAR[id].gozY < 1.8, id + ' göz yüksekliği');
  }
});

test('her hikâye karakteri geçerli bir avatara eşlenir; bir kadroda her karakter ayrı avatar (40+ farklı görünüş)', () => {
  const imzalar = new Set(); let n = 0;
  for (const w of WORLDS) {
    const kadro = new Map();
    for (const [k, p] of Object.entries(hikayeEsle(w))) {
      const g = gorunum3d(p, w.id + '.' + k); gecerli(g, w.id + '.' + k); n++;
      imzalar.add(JSON.stringify([g.avatar, g.sac, g.ten]));
      const ayni = [...kadro.entries()].find(([, a]) => a === g.avatar);
      // kadroda o cinsiyetten avatardan çok karakter yoksa tekrar olmamalı
      if (avatarListesi(g.cins).length >= Object.values(hikayeEsle(w)).filter(q => q.cins === g.cins).length) assert.ok(!ayni, `${w.id}: ${k} ve ${ayni && ayni[0]} aynı avatar (${g.avatar})`);
      kadro.set(k, g.avatar);
    }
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
    for (const [k, p] of Object.entries(h)) assert.deepEqual(gorunum3d(JSON.parse(JSON.stringify(p)), w.id + '.' + k), gorunum3d(p, w.id + '.' + k));
  }
});

test('kadroda kadınlar kadın, erkekler erkek avatarla; yaşlılar yaşlıya uygun avatarla; meslek kıyafetleri doğru', () => {
  let yasliUygun = 0, yasliN = 0;
  for (const w of WORLDS) for (const [k, p] of Object.entries(hikayeEsle(w))) {
    const g = gorunum3d(p, w.id + '.' + k), A = AVATARLAR[g.avatar], ad = w.id + '.' + k;
    assert.equal(g.cins, p.cins, ad);
    if (p.yas === 'yasli') { yasliN++; if (A.yaslar.includes('yasli')) yasliUygun++; else assert.ok(A.yaslar.includes('orta'), ad + ' yaşlı karakter genç avatarda (' + g.avatar + ')'); }
    if (p.yas === 'genc') assert.ok(!A.yaslar.every(y => y === 'yasli'), ad + ' genç karakter yaşlı avatarda');
    for (const m of ['doktor', 'polis', 'kaptan']) if (p.kiyafet === m && avatarListesi(p.cins).some(id => AVATARLAR[id].giysi.includes(m))) assert.ok(A.giysi.includes(m), ad + ' ' + m + ' kıyafeti (' + g.avatar + ')');
    if (!['doktor', 'polis', 'kaptan', 'hasta'].includes(p.kiyafet)) assert.ok(!A.giysi.some(x => ['doktor', 'polis', 'kaptan', 'hasta'].includes(x)), ad + ' sivil karakter üniformalı (' + g.avatar + ')');
  }
  assert.ok(yasliUygun / yasliN > 0.6, 'yaşlı karakterlerin çoğu yaşlı avatarda: ' + yasliUygun + '/' + yasliN);
});

// Düzenleyicinin 3D sekmelerinin sunduğu seçenekler (karakter2d/duzenleyici.js TABS3D) ve 2D alanlar
function secenekler(cins) {
  const out = [];
  for (const id of avatarListesi(cins)) out.push(['av3', id]);
  for (const c of [null, ...TENLER]) out.push(['ten3', c]);
  for (const c of [null, ...SAC_RENK]) out.push(['sac3', c]);
  for (const c of [null, ...KIYAFET_RENK]) out.push(['ust3', c]);
  for (const c of [null, ...ALT_RENK]) out.push(['alt3', c]);
  for (const c of GOZ_RENK) out.push(['gozRenk', c]);
  for (const k of ['vucut', 'poz', 'yas']) for (const v of ALANLAR.IZIN[k]) out.push([k, v]);
  for (const v of [-1, -0.3, 0, 0.6, 1]) out.push(['boy', v]);
  for (const k of Object.keys(KIYAFETLER).filter(k => cins === 'k' || !KIYAFETLER[k].kadin)) out.push(['kiyafet', k]);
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
    const onizleme = gorunum3d(p, 'oyuncu');
    gecerli(onizleme, cins + ' ' + k + '=' + v);
    const oyun = gorunum3d(kaydetYukle(JSON.parse(JSON.stringify(p))), 'oyuncu');
    assert.deepEqual(oyun, onizleme, `${cins} ${k}=${v} oyunda farklı`);
  }
});

test('düzenleyicideki görünür seçimler 3D avatarda gerçekten değişiklik yaratır', () => {
  const g = (cins, ek) => gorunum3d(Object.assign(temel(cins), ek), 'oyuncu');
  for (const cins of ['k', 'e']) {
    for (const id of avatarListesi(cins)) assert.equal(g(cins, { av3: id }).avatar, id, 'avatar seçimi ' + id);
    for (const [k, alan] of [['ten3', 'ten'], ['sac3', 'sac'], ['ust3', 'ust'], ['alt3', 'alt']]) { assert.equal(g(cins, { [k]: '#1f9e77' })[alan], '#1f9e77', k); assert.equal(g(cins, { [k]: null })[alan === 'sac' ? 'ten' : alan], null); }
    assert.ok(g(cins, { boy: 1 }).olcek > g(cins, { boy: -1 }).olcek, 'boy');
    assert.ok(g(cins, { vucut: 'dolgun' }).en > g(cins, { vucut: 'ince' }).en, 'kilo');
    assert.equal(g(cins, { poz: 'kavus' }).poz, 'kavus');
  }
  assert.notEqual(g('k', {}).avatar, g('e', {}).avatar, 'cinsiyet');
  // başka cinsiyetin avatarı seçili kalmışsa (cinsiyet değişti) uygun cinsiyetten biri seçilir
  assert.equal(AVATARLAR[g('e', { av3: avatarListesi('k')[0] }).avatar].cins, 'e');
});

test('eski kayıtlar (av3 olmayan 2D ya da en eski 3D profil) çökmeden uygun bir gerçekçi avatara eşlenir', () => {
  const eskiler = [
    Object.assign({}, VARS, { hitap: 'b', sacModel: 'kisa', sakal: true, yas: 0.8 }),
    Object.assign({}, VARS, { hitap: 'h', sacModel: 'topuz', yas: 0.1 }),
    Object.assign({}, VARS, { hitap: 'h', ten: 0x5c3a26, yas: 0.5 })
  ];
  for (const e of eskiler) {
    const p = profildenEski(e), g = gorunum3d(p, 'oyuncu'); gecerli(g, 'eski');
    assert.equal(g.cins, e.hitap === 'b' ? 'e' : 'k');
    assert.ok(AVATARLAR[g.avatar].yaslar.includes(p.yas) || p.yas === 'orta', 'eski kaydın yaşı ' + p.yas + ' -> ' + g.avatar);
  }
  // bozuk kayıt
  profil.k2 = { cins: 'k', av3: 'yok_boyle', ten3: 'kirmizi' };
  const g = gorunum3d(oyuncu2d(), 'oyuncu'); gecerli(g, 'bozuk'); assert.equal(g.ten, null);
  assert.equal(avatarSec({ cins: 'e', yas: 'yasli', kiyafet: 'kaptan' }, 'x') in AVATARLAR, true);
});

test('bütün 3D varlıklar Rocketbox (MIT, lisans metni yanında) ve her karakterin indirmesi bütçe içinde', () => {
  assert.equal(B.lisans, 'MIT'); assert.match(B.kaynak, /Rocketbox/);
  assert.match(fs.readFileSync(new URL('LICENSE-Rocketbox.txt', KOK), 'utf8'), /MIT License[\s\S]*Copyright \(c\) 2020 Microsoft/);
  let enBuyuk = 0, ad = '', top = 0;
  for (const [id, v] of Object.entries(B.avatarlar)) {
    // yüksek kalite (masaüstü): model + 1024 px renk/normal dokuları + maskeler; hafif (telefon): yüz 1024, geri kalanı 512 px
    assert.ok(v.indirme.hafif < 0.8 * 1024 * 1024, `${id} hafif kalite ${Math.round(v.indirme.hafif / 1024)} KB`);
    top += v.indirme.yuksek; if (v.indirme.yuksek > enBuyuk) { enBuyuk = v.indirme.yuksek; ad = id; }
  }
  assert.ok(enBuyuk < 1.5 * 1024 * 1024, `en büyük karakter ${ad}: ${Math.round(enBuyuk / 1024)} KB`);
  assert.ok(top < 70 * 1024 * 1024, 'toplam ' + Math.round(top / 1048576) + ' MB');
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

test('malzemeler: deri sheen + sarmalayan ışık + maskeli pürüzlülük, saçta Kajiya-Kay ve alfa sınaması, ıslak göz, doğru renk uzayı', async () => {
  const src = fs.readFileSync(new URL('../src/insan/malzeme.js', import.meta.url), 'utf8');
  const yk = fs.readFileSync(new URL('../src/insan/yukle.js', import.meta.url), 'utf8');
  assert.match(src, /sarW/); assert.match(src, /roughnessFactor = mix\( 0\.84, 0\.54, gCilt \)/); assert.match(src, /m\.sheen = /);
  assert.match(src, /gSacT = /, 'Kajiya-Kay tel doğrultusu'); assert.match(src, /alphaToCoverage: a2c/); assert.match(src, /clearcoat: 1/, 'göz ıslaklığı');
  assert.match(yk, /SRGBColorSpace : THREE\.NoColorSpace/, 'renk dokuları sRGB, normal/maske doğrusal');
});

test('her hikâyenin sinematik kapağı var: dikey 2:3 ve yatay 16:9 WebP, boyut bütçesi içinde', async () => {
  const sharp = (await import('sharp')).default;
  const KAPAK = new URL('../public/kapak/', import.meta.url);
  const plan = JSON.parse(fs.readFileSync(new URL('../scripts/kapak/plan.json', import.meta.url)));
  for (const w of WORLDS) {
    // Kapağı henüz üretilmemiş hikâye (src/stories/render_bekleyen.js): menüde 2D yedek kapak, kadrosundan karakterlerle çizilir.
    if (RENDER_BEKLEYEN.includes(w.id) && !plan[w.id]) { assert.ok(Object.keys(w.cast || {}).length >= 2, w.id + ' yedek kapak için kadro yok'); continue; }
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
