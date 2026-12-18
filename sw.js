const CACHE='mi-billetera-v10';
const APP_FILES=['./','./index.html','./styles.css','./app.js','./storage.js','./manifest.json','./icon.svg','./sw.js','./tesseract/tesseract.min.js','./tesseract/local-config.js','./tesseract/worker.min.js','./tesseract/tesseract-core.wasm.js','./tesseract/tesseract-core.wasm','./tesseract/lang-data/spa.traineddata.gz','./tesseract/lang-data/eng.traineddata.gz'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(APP_FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response}).catch(()=>caches.match('./index.html'))))});
