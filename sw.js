// garde le jeu sur l'appareil : il marche sans Internet, et prend la nouvelle version des qu'il y a du reseau
const V='armin-7f76782d27',FILES=['./','fredoka-500.woff2','fredoka-700.woff2','g14-beasts.webp','g14-bunny.webp','g14-cabanes.webp','g14-cadeau.webp','g14-chalet.mp3','g14-hero0.webp','g14-hero1.webp','g14-hero2.webp','g14-hero3.webp','g14-hero4.webp','g14-hero5.webp','g14-hero6.webp','g14-hero7.webp','g14-maison.webp','g14-objets.webp','g14-pan.webp','g14-piste.mp3','g14-sons.mp3','g14-world.webp','icon-180.png','icon-192.png','icon-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('armin-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(q.mode==='navigate')e.respondWith(caches.match('./').then(c=>{const n=fetch(q).then(r=>r.ok||!c?r:c);return c?Promise.race([n.catch(()=>c),new Promise(d=>setTimeout(()=>d(c),2500))]):n}));
  else e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
