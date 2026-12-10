// 3D insan malzemeleri (PBR, MeshStandardMaterial + küçük shader ekleri):
//  - deri: renk dokusu × ten rengi, renk kanalı başına "sarmalayan" ışık (deri altı saçılımın ucuz taklidi: gölge kenarı
//    kırmızımsı yumuşar), kenar ışığı (rim; mekânın ruh hâline göre renk).
//  - kumaş/saç: gri ayrıntı dokusu × seçilen renk; sınıf maskesi (gömlek, kravat) ve bel çizgisinin altı ayrı renk alır.
//  - göz, diş, dil.
import * as THREE from 'three';

// Ortak kenar ışığı (bütün insan malzemeleri aynı uniform nesnelerini paylaşır; stage.js ruh hâline göre değiştirir)
export const RIM = { renk: { value: new THREE.Color(0xffc27a) }, guc: { value: 0.35 } };

const CILT_ISIK = THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );', `
  vec3 sarW = vec3(0.52, 0.27, 0.19);
  vec3 sar = clamp((vec3(dot(geometryNormal, directLight.direction)) + sarW) / (1.0 + sarW), 0.0, 1.0);
  vec3 irrC = mix(irradiance, sar * sar * directLight.color, gCilt);
  reflectedLight.directDiffuse += irrC * diffuseBRDF * ( 1.0 - F );`);

// Saç: Kajiya-Kay anizotropik parlama (iki lob: birincil beyazımsı ve kökte, ikincil saç renginde ve uca kayık).
// Tel doğrultusu, ekran türevlerinden UV'nin v yönü olarak bulunur (saç kartlarında teller dokuda dikey); ek öznitelik
// gerekmez. Kök -> uç renk gradyanı köşe özniteliğiyle (_kok: 0 kök, 1 uç; insan3d.js yüklerken hesaplar).
const SAC_ISIK = THREE.ShaderChunk.lights_physical_pars_fragment.replace(
  'reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;', `
  {
    vec3 H = normalize( directLight.direction + geometryViewDir );
    vec3 T1 = normalize( gSacT + geometryNormal * uSacKay.x ), T2 = normalize( gSacT + geometryNormal * uSacKay.y );
    float c1 = dot( T1, H ), c2 = dot( T2, H );
    float s1 = pow( sqrt( max( 0.0, 1.0 - c1 * c1 ) ), uSacUs.x ), s2 = pow( sqrt( max( 0.0, 1.0 - c2 * c2 ) ), uSacUs.y );
    float sar = saturate( ( dot( geometryNormal, directLight.direction ) + 0.35 ) / 1.35 );
    reflectedLight.directSpecular += directLight.color * sar * ( uSacGuc.x * s1 * mix( vec3( 1.0 ), gSacRenk, 0.35 ) + uSacGuc.y * s2 * gSacRenk ) * gSacMaske;
  }`);
const SAC_T = `
  #ifdef USE_MAP
  {
    vec3 dp1 = dFdx( - vViewPosition ), dp2 = dFdy( - vViewPosition );
    vec2 du1 = dFdx( vMapUv ), du2 = dFdy( vMapUv );
    float det = du1.x * du2.y - du1.y * du2.x;
    vec3 tv = ( dp2 * du1.x - dp1 * du2.x ) * sign( det );
    tv -= normal * dot( normal, tv );
    gSacT = length( tv ) > 1e-6 ? normalize( tv ) : normalize( cross( normal, vec3( 0.0, 1.0, 0.0 ) ) );
  }
  #endif`;

const RIM_GLSL = `
  {
    float rimNV = 1.0 - saturate(dot(normalize(normal), normalize(vViewPosition)));
    totalEmissiveRadiance += uRimRenk * uRimGuc * pow(rimNV, 3.0) * (0.35 + 0.65 * diffuseColor.rgb / max(max(diffuseColor.r, diffuseColor.g), 0.04));
  }`;

// Deri üstü katmanlar (köşe maskeleriyle, bkz. scripts/insan/uret.py): kazınmış saç / kel saç derisi, kirli sakal,
// ruj, allık, far. Taneli görünüm UV'den üretilen gürültüyle.
const DERI_KATMAN = `
  {
    float tane = fract(sin(dot(floor(vMapUv * 2600.0), vec2(12.9898, 78.233))) * 43758.5453);
    float tane2 = fract(sin(dot(floor(vMapUv * 420.0), vec2(39.3468, 11.135))) * 24634.6345);
    // saç derisi: kel -> dokudaki boyalı saç dibi silinir; kazınmış -> saç renginde sık tane
    float sd = vMaske.r;
    diffuseColor.rgb = mix(diffuseColor.rgb, uOrtTen, sd * step(1.5, uSacDerisi.a) * 0.85);
    float kz = sd * step(0.5, uSacDerisi.a) * step(uSacDerisi.a, 1.5) * (0.55 + 0.45 * tane);
    diffuseColor.rgb = mix(diffuseColor.rgb, uSacDerisi.rgb, kz * 0.8);
    // kirli sakal: ince taneli, deriyi koyulaştıran gölge (kılların dibi)
    float sk = vMaske.g * uSakal.a * (0.35 + 0.65 * step(0.55, tane)) * (0.75 + 0.25 * tane2);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.45 + uSakal.rgb * 0.35, clamp(sk, 0.0, 0.8));
    // makyaj
    diffuseColor.rgb = mix(diffuseColor.rgb, uRuj.rgb * (0.85 + 0.15 * tane2), vMaske.b * uRuj.a);
    diffuseColor.rgb = mix(diffuseColor.rgb, uAllik.rgb, vMaske2.x * uAllik.a);
    diffuseColor.rgb = mix(diffuseColor.rgb, uFar.rgb, vMaske2.y * uFar.a);
  }`;

function ekle(m, U, { cilt = false, tint = false, maske = false, altZ = false, gri = false, yumusak = false, sac = false, kabuk = 0 } = {}) {
  m.userData.U = U;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U, { uRimRenk: RIM.renk, uRimGuc: RIM.guc });
    let fs = sh.fragmentShader, vs = sh.vertexShader;
    const tanim = ['uniform vec3 uRimRenk;', 'uniform float uRimGuc;'];
    if (cilt) {
      tanim.push('uniform vec3 uTen;', 'uniform float gCilt;', 'uniform vec3 uOrtTen;', 'uniform vec4 uSacDerisi;', 'uniform vec4 uSakal;', 'uniform vec4 uRuj;', 'uniform vec4 uAllik;', 'uniform vec4 uFar;', 'varying vec3 vMaske;', 'varying vec2 vMaske2;');
      fs = fs.replace('#include <lights_physical_pars_fragment>', CILT_ISIK);
      vs = vs.replace('#include <common>', '#include <common>\nattribute vec3 _maske;\nattribute vec2 _maske2;\nvarying vec3 vMaske;\nvarying vec2 vMaske2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMaske = _maske; vMaske2 = _maske2;');
    }
    if (sac) {
      tanim.push('uniform vec2 uSacKay;', 'uniform vec2 uSacUs;', 'uniform vec2 uSacGuc;', 'uniform vec2 uSacKok;', 'varying float vKok;', 'vec3 gSacT = vec3( 0.0, 1.0, 0.0 );', 'vec3 gSacRenk = vec3( 0.5 );', 'float gSacMaske = 1.0;');
      fs = fs.replace('#include <lights_physical_pars_fragment>', SAC_ISIK).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + SAC_T);
      vs = vs.replace('#include <common>', '#include <common>\nattribute float _kok;\nvarying float vKok;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvKok = _kok;');
    }
    // saç yoğunluğu kabuğu: aynı ağ normal boyunca birkaç milimetre şişirilmiş ikinci katman olarak çizilir
    if (kabuk) vs = vs.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += objectNormal * ' + kabuk.toFixed(4) + ';');
    if (tint) tanim.push('uniform vec3 uRenk;', 'uniform vec3 uAlt;', 'uniform vec3 uIc;', 'uniform vec3 uVurgu;', 'uniform float uAltZ;');
    if (maske) tanim.push('uniform sampler2D uMaske;');
    // dinlenme pozundaki köşe yüksekliği (m): insan3d.js yüklerken hesaplar (_y özniteliği; konumlar nicemli olduğundan)
    if (altZ) { tanim.push('varying float vYukseklik;'); vs = vs.replace('#include <common>', '#include <common>\nattribute float _y;\nvarying float vYukseklik;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvYukseklik = _y;'); }
    fs = fs.replace('#include <common>', '#include <common>\n' + tanim.join('\n'));
    let renk = '';
    // deri: ten çarpanı; açık tenlerde ışıkta solmasın diye doygunluk biraz korunur
    if (cilt) renk = 'diffuseColor.rgb *= uTen; { float l = dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ); diffuseColor.rgb = max( vec3( 0.0 ), mix( vec3( l ), diffuseColor.rgb, 1.0 + 0.22 * smoothstep( 0.25, 0.6, l ) ) ); }' + DERI_KATMAN;
    if (tint) {
      // gri ayrıntı (ortalama 0,5) × 2 × renk; maske: R = iç giysi (gömlek), G = vurgu (kravat), B = özgün renk korunur
      renk = `
        vec3 ayr = diffuseColor.rgb * 2.0;
        vec3 ana = uRenk;
        ${altZ ? 'ana = mix(uAlt, uRenk, smoothstep(uAltZ - 0.012, uAltZ + 0.012, vYukseklik));' : ''}
        ${maske ? 'vec3 mk = texture2D(uMaske, vMapUv).rgb; ana = mix(ana, uIc, mk.r); ana = mix(ana, uVurgu, mk.g);' : ''}
        diffuseColor.rgb = ayr * ana;
        ${yumusak ? 'diffuseColor.a = min(1.0, diffuseColor.a * 1.4);' : ''}
        ${sac ? `
        // kök koyu, uçlar hafif açık ve sıcak; parlamanın rengi saçın kendi rengi
        float kk = smoothstep( 0.0, 1.0, vKok );
        diffuseColor.rgb *= mix( uSacKok.x, uSacKok.y, kk );
        gSacRenk = diffuseColor.rgb / max( max( diffuseColor.r, diffuseColor.g ), max( diffuseColor.b, 0.02 ) );
        gSacMaske = clamp( ayr.r, 0.0, 1.0 ) * 0.85 + 0.15;` : ''}`;
    } else if (gri) renk = 'diffuseColor.rgb *= 2.0;';
    fs = fs.replace('#include <map_fragment>', '#include <map_fragment>\n' + renk);
    fs = fs.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + RIM_GLSL);
    sh.fragmentShader = fs; sh.vertexShader = vs;
  };
  m.customProgramCacheKey = () => 'insan' + (m.isMeshPhysicalMaterial ? 'P' : '') + (cilt ? 'C' : '') + (tint ? 'T' : '') + (maske ? 'M' : '') + (altZ ? 'Z' : '') + (gri ? 'G' : '') + (yumusak ? 'Y' : '') + (sac ? 'S' : '') + (kabuk ? 'K' + kabuk : '');
  return m;
}

const lin = hex => new THREE.Color(hex);   // three.js Color: hex sRGB kabul eder, içeride doğrusal tutar

// Deri: ten = istenen ten rengi, ort = dokunun ortalama rengi (bildirimden); çarpan = ten / ort (doğrusal)
// katman: { sacDerisi: [renk, 0 yok | 1 kazınmış | 2 kel], sakal: [renk, güç], ruj: [renk, güç], allik: [renk, güç], far: [renk, güç] }
const v4 = (c, a) => { const k = lin(c || '#000000'); return new THREE.Vector4(k.r, k.g, k.b, a || 0); };
export function deriMalzeme(tex, ten, ort, katman = {}, { fiziksel = true, yasli = 0 } = {}) {
  const a = lin(ten), b = lin(ort);
  const carpan = new THREE.Vector3(a.r / Math.max(b.r, 0.01), a.g / Math.max(b.g, 0.01), a.b / Math.max(b.b, 0.01));
  // Mat deri: pürüzlü (plastik parlaklık yok), gözenek ve kırışıklık ayrıntısı renk dokusunun kendisinden kabartma
  // (bump) olarak; yaşlılarda daha belirgin. Yüksek kalitede kırmızımsı "sheen": kenarlarda deri altı saçılımı hissi.
  const Sinif = fiziksel ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new Sinif({ map: tex, roughness: 0.62, metalness: 0, bumpMap: tex, bumpScale: 1.2 + yasli * 1.6 });
  m.envMapIntensity = 0.75;
  if (fiziksel) { m.sheen = 0.35; m.sheenRoughness = 0.55; m.sheenColor = new THREE.Color(0.95, 0.42, 0.32); m.specularIntensity = 0.55; }
  const k = katman;
  return ekle(m, { uTen: { value: carpan }, gCilt: { value: 1 }, uOrtTen: { value: new THREE.Vector3(a.r, a.g, a.b) },
    uSacDerisi: { value: v4(...(k.sacDerisi || [])) }, uSakal: { value: v4(...(k.sakal || [])) }, uRuj: { value: v4(...(k.ruj || [])) },
    uAllik: { value: v4(...(k.allik || [])) }, uFar: { value: v4(...(k.far || [])) } }, { cilt: true });
}

// Kumaş, saç, kaş, sakal: gri ayrıntı × renk
// yumusak: kaş ve kirpik gibi ince kartlar alfa harmanlamasıyla (yumuşak kenar) çizilir
// lif: saç ve sakal için kumaş parlaklığı (sheen) olan fiziksel malzeme: tellerde yumuşak, renkli kenar parlaması
export function boyaliMalzeme({ tex, normal, maske, renk, alt, ic, vurgu, altZ, alfa, cift, puruz = 0.8, metal = 0, a2c = false, yumusak = false, lif = false, sac = false, kabuk = 0 }) {
  const Sinif = lif ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new Sinif({ map: tex || null, normalMap: normal || null, roughness: puruz, metalness: metal,
    side: cift ? THREE.DoubleSide : THREE.FrontSide, alphaTest: alfa ? (yumusak ? 0.02 : a2c ? 0.22 : 0.38) : 0, transparent: !!(alfa && yumusak), depthWrite: !(alfa && yumusak),
    alphaToCoverage: !!(alfa && a2c && !yumusak) });
  if (!tex) m.color.set(renk || '#888888');
  if (lif) { m.sheen = 0.8; m.sheenRoughness = 0.35; m.sheenColor = lin(renk || '#888888').lerp(new THREE.Color(1, 1, 1), 0.3); m.specularIntensity = 0.35; m.envMapIntensity = 0.6; }
  const U = { uRenk: { value: lin(renk || '#888888') }, uAlt: { value: lin(alt || renk || '#888888') }, uIc: { value: lin(ic || '#f2efe8') },
    uVurgu: { value: lin(vurgu || '#8a2030') }, uAltZ: { value: altZ || -10 } };
  if (maske) U.uMaske = { value: maske };
  const sacAcik = !!(sac && tex && m.isMeshPhysicalMaterial);
  if (sacAcik) {
    // Kajiya-Kay: lob kaymaları (normal yönünde), keskinlik üsleri, güçler; kök/uç parlaklık çarpanı
    Object.assign(U, { uSacKay: { value: new THREE.Vector2(0.08, -0.12) }, uSacUs: { value: new THREE.Vector2(90, 24) },
      uSacGuc: { value: new THREE.Vector2(0.07, 0.12) }, uSacKok: { value: new THREE.Vector2(0.72, 1.1) } });
    m.sheen = 0.12; m.sheenColor = lin(renk || '#888888'); m.specularIntensity = 0.08;   // mikro yüzey parlaklığı yerine anizotropik lob
    if (kabuk) m.alphaTest = Math.min(0.6, (m.alphaTest || 0.3) + 0.18);   // kabukta teller daha ince
  }
  return ekle(m, U, { tint: !!tex, maske: !!(tex && maske), altZ: !!(tex && altZ), yumusak: !!(alfa && yumusak), sac: sacAcik, kabuk: sacAcik ? kabuk : 0 });
}

// Özgün renkli (ayakkabı, gözlük)
// yumusak: gözlük camı gibi yarı saydam yüzeyler alfa harmanlamasıyla
export function ozgunMalzeme({ tex, normal, alfa, cift, puruz = 0.6, metal = 0, renk, a2c = false, yumusak = false }) {
  const m = new THREE.MeshStandardMaterial({ map: tex || null, normalMap: normal || null, roughness: yumusak ? 0.15 : puruz, metalness: metal, color: tex ? 0xffffff : (renk || 0x333333),
    side: cift ? THREE.DoubleSide : THREE.FrontSide, alphaTest: alfa ? (yumusak ? 0.01 : 0.4) : 0, transparent: !!(alfa && yumusak), depthWrite: !(alfa && yumusak),
    alphaToCoverage: !!(alfa && a2c && !yumusak) });
  return ekle(m, {}, {});
}

// Göz: yüksek kalitede kornea ıslaklığı (ince, çok parlak vernik katmanı: ışık noktası ve ortam yansıması)
export function gozMalzeme(tex, { islak = true } = {}) {
  const m = islak ? new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.32, metalness: 0, alphaTest: 0.5, clearcoat: 1, clearcoatRoughness: 0.025, ior: 1.376 })
    : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.1, metalness: 0, alphaTest: 0.5 });
  m.envMapIntensity = islak ? 1.6 : 1.3;
  return ekle(m, {}, {});
}
export const disMalzeme = () => ekle(new THREE.MeshStandardMaterial({ color: 0xd8ccb4, roughness: 0.42 }), {}, {});   // doğal kirli beyaz
export const dilMalzeme = () => ekle(new THREE.MeshStandardMaterial({ color: 0xa8505a, roughness: 0.45 }), {}, {});

// Deri rengini ve katmanlarını sonradan değiştirme
export function deriAyarla(m, ten, ort, katman = {}) {
  const U = m.userData.U; if (!U || !U.uTen) return;
  const a = lin(ten), b = lin(ort);
  U.uTen.value.set(a.r / Math.max(b.r, 0.01), a.g / Math.max(b.g, 0.01), a.b / Math.max(b.b, 0.01));
  U.uOrtTen.value.set(a.r, a.g, a.b);
  for (const [ad, u] of [['sacDerisi', 'uSacDerisi'], ['sakal', 'uSakal'], ['ruj', 'uRuj'], ['allik', 'uAllik'], ['far', 'uFar']]) U[u].value.copy(v4(...(katman[ad] || [])));
}

// Rengi sonradan değiştirme (düzenleyicide yeniden kurmadan)
export function renkAyarla(m, { renk, alt, ic, vurgu }) {
  const U = m.userData.U; if (!U) return;
  if (renk && U.uRenk) U.uRenk.value.set(renk);
  if (renk && m.sheenColor && m.sheen) m.sheenColor.set(renk).lerp(new THREE.Color(1, 1, 1), 0.25);
  if (alt && U.uAlt) U.uAlt.value.set(alt);
  if (ic && U.uIc) U.uIc.value.set(ic);
  if (vurgu && U.uVurgu) U.uVurgu.value.set(vurgu);
}
