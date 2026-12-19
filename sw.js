// ಆ್ಯಪ್ ಫೈಲ್‌ಗಳನ್ನು ಮಾತ್ರ ಸಂಗ್ರಹಿಸುತ್ತದೆ; Google Sheet ಡೇಟಾ ಎಂದೂ ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ.
// ಫೈಲ್ ಬದಲಿಸಿದಾಗ ಕೆಳಗಿನ ಆವೃತ್ತಿ ಸಂಖ್ಯೆಯನ್ನು (v1 -> v2) ಹೆಚ್ಚಿಸಿ.
const CACHE='member-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return; // Google Script ಕರೆಗಳು ನೇರವಾಗಿ ಹೋಗುತ್ತವೆ
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res;}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
});
