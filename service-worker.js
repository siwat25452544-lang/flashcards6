self.addEventListener('install', (e)=>{
  self.skipWaiting();
  e.waitUntil(caches.open('en-trainer-v1').then(c=> c.addAll([
    './','./index.html','./manifest.json','./service-worker.js',
    './assets/icon-192.png','./assets/icon-512.png'
  ])));
});
self.addEventListener('activate', (e)=>{
  e.waitUntil(caches.keys().then(keys=> Promise.all(keys.filter(k=>!k.includes('en-trainer-v1')).map(k=>caches.delete(k)))));
});
self.addEventListener('fetch', (e)=>{
  const url = new URL(e.request.url);
  if(e.request.method!=='GET'){ return; }
  e.respondWith(
    caches.match(e.request).then(cached=> cached || fetch(e.request).then(resp=>{
      const copy = resp.clone();
      caches.open('en-trainer-v1').then(c=> c.put(e.request, copy)).catch(()=>{});
      return resp;
    }).catch(()=> cached))
  );
});
