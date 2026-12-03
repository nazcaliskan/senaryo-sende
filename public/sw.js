// Çevrimdışı çalışma: uygulama kabuğu önbelleğe alınır; oynanırken yüklenen her dosya (kod, modeller,
// mekân dokuları, HDRI'lar, yazı tipleri) ilk kullanımda saklanır. Böylece internet koparsa daha önce
// oynanmış bölümler ve görülmüş mekânlar çalışmaya devam eder.
const SURUM = 'senaryo-v3';
const KABUK = ['./', './index.html', './manifest.webmanifest', './ikon/ikon-192.png', './ikon/ikon-512.png'];

// Kurulumda kabuk, index.html'in yüklediği (adı derlemede değişen) JS/CSS dosyaları ve önceden yüklenen yazı tipleri de saklanır.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(SURUM).then(async c => {
    await c.addAll(KABUK);
    const html = await (await c.match('./index.html')).text();
    const dosyalar = [...html.matchAll(/(?:src|href)="(\.\/(?:assets|fonts)\/[^"]+)"/g)].map(m => m[1]);
    await c.addAll(dosyalar);
  }).then(() => self.skipWaiting()));
});
// Sayfa, service worker etkinleşmeden önce yüklediği dosyaların listesini gönderir; onlar da saklanır.
self.addEventListener('message', e => {
  const liste = (e.data && e.data.onbellek) || [];
  e.waitUntil(caches.open(SURUM).then(c => Promise.all(liste.map(u => c.match(u, { ignoreVary: true }).then(h => h || c.add(u).catch(() => {}))))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SURUM).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const url = new URL(r.url), ayniKaynak = url.origin === self.location.origin, yaziTipi = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!ayniKaynak && !yaziTipi) return;
  // sayfa: önce ağ (güncelleme gelsin), olmazsa önbellek
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { const k = res.clone(); caches.open(SURUM).then(c => c.put('./index.html', k)); return res; })
      .catch(() => caches.match('./index.html', { ignoreVary: true })));
    return;
  }
  // diğer her şey: önce önbellek, yoksa ağdan alıp sakla
  e.respondWith(caches.match(r, { ignoreVary: true, ignoreSearch: false }).then(h => h || fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const k = res.clone(); caches.open(SURUM).then(c => c.put(r, k)); }
    return res;
  })));
});
