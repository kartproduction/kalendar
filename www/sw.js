// Simple offline cache: app shell first, then anything fetched from this site.
const C="kalendar-v3",SHELL=["./","index.html","js/jspdf.umd.min.js","css/tailwind.css","fonts/Archivo-Variable.ttf","fonts/Fraunces-Variable.ttf","fonts/Fraunces-Italic-Variable.ttf","fonts/BodoniModa-Variable.ttf","fonts/PlayfairDisplay-Variable.ttf","fonts/TiroDevanagariHindi-Regular.ttf","manifest.webmanifest","icons/icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));
});
