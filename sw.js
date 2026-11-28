// Posei: guarda os arquivos do app para abrir rápido e funcionar sem internet (editor).
const V = 'posei-v56';
const CORE = ['./', 'index.html', 'i18n.js', 'boneco.js', 'feminino.js', 'masculino.js', 'pose_model.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'lib/three/three.module.js', 'lib/three-mesh-bvh.js', 'lib/three-bvh-csg.js', 'lib/supabase.mjs', 'lib/three/addons/controls/OrbitControls.js', 'lib/three/addons/controls/TransformControls.js', 'lib/three/addons/loaders/GLTFLoader.js', 'lib/three/addons/utils/SkeletonUtils.js', 'lib/three/addons/environments/RoomEnvironment.js', 'lib/three/addons/geometries/RoundedBoxGeometry.js', 'lib/three/addons/utils/BufferGeometryUtils.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.hostname.endsWith('supabase.co')) return; // servidor: sempre direto
  const same = u.origin === location.origin;
  if (same) { // app: tenta a versão nova, se sem internet usa a guardada
    e.respondWith(fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match(r, { ignoreSearch: true })));
  } else if (/cdn\.jsdelivr\.net|unpkg\.com|gstatic|googleapis/.test(u.hostname)) { // bibliotecas: guardada primeiro
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })));
  }
});
