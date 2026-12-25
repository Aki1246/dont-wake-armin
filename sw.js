// garde le jeu sur l'appareil : il marche sans Internet, et prend la nouvelle version des qu'il y a du reseau
const V='armin-faf31c9853',FILES=['./','fredoka-500.woff2','fredoka-700.woff2','g14-beasts.webp','g14-bunny.webp','g14-hero0.webp','g14-hero1.webp','g14-hero2.webp','g14-hero3.webp','g14-hero4.webp','g14-hero5.webp','g14-hero6.webp','g14-hero7.webp','g14-pan.webp','g14-world.webp','icon-180.png','icon-192.png','icon-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('armin-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(q.mode==='navigate')e.respondWith(fetch(q).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
