// Bird Count Field: works offline.
// - App files and libraries: cached on install, served cache-first.
// - Map tiles: served from the offline cache when present (downloaded from Setup, or seen before).
const APP = 'bc-app-v0.9.2';
const TILES = 'bc-tiles-v1';
const APP_FILES = [
  './', './index.html', './species.js', './manifest.webmanifest', './icon.svg',
  './sites/index.json', './sites/waimata.geojson',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://unpkg.com/leaflet@1.9.4/dist/images/layers.png',
  'https://unpkg.com/leaflet@1.9.4/dist/images/layers-2x.png',
  'https://unpkg.com/leaflet-rotate@0.2.8/dist/leaflet-rotate-src.js',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('bc-app-') && k !== APP).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const isTile = url => /server\.arcgisonline\.com\/ArcGIS\/rest\/services\/World_Imagery\/MapServer\/tile\//.test(url) || /tile\.opentopomap\.org\//.test(url) || /basemaps\.linz\.govt\.nz\/v1\/tiles\//.test(url);
// Topo tiles come from a., b. or c. subdomains: store and look them up under one name.
// and without any ?api= key, so a new LINZ key doesn't strand the saved map (the page does the same)
const tileKey = url => url.replace(/^https:\/\/[abc]\.tile\.opentopomap\.org\//, 'https://a.tile.opentopomap.org/').replace(/\?.*$/, '');

self.addEventListener('fetch', e => {
  const url = e.request.url;
  if (e.request.method !== 'GET') return;
  if (isTile(url)) {
    e.respondWith((async () => {
      const cache = await caches.open(TILES), key = tileKey(url);
      const hit = await cache.match(key);
      if (hit) return hit;
      try {
        const r = await fetch(url, { mode: 'cors' });   // the real address: the key is only the name it's saved under
        if (r.ok) cache.put(key, r.clone());      // keep tiles you've looked at, too
        return r;
      } catch (err) { return new Response('', { status: 504 }); }
    })());
    return;
  }
  // Libraries (versioned URLs): cache first. Our own files: try the network for up to 3 s so
  // updates arrive straight away, otherwise use the saved copy (no signal or weak signal).
  e.respondWith((async () => {
    const cache = await caches.open(APP);
    const hit = await cache.match(e.request, { ignoreSearch: true });
    // Our own files, and (in the Android app) the live sites the planner saves: network first.
    const own = url.startsWith(self.location.origin) || url.startsWith('https://rutherfordecology.github.io/bird-counts/field/');
    if (hit && !own) return hit;
    const net = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; }).catch(() => null);
    const timeout = new Promise(res => setTimeout(() => res(null), hit ? 3000 : 30000));
    return (await Promise.race([net, timeout])) || hit || (await net) || new Response('Offline', { status: 503 });
  })());
});
