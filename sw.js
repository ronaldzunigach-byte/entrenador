const CACHE="entrenador-v22";
const FILES=["./","index.html","manifest.json","icon-180.png","icon-192.png","icon-512.png","img/banco_barra.jpg","img/banco_incl.jpg","img/banco_plano.jpg","img/banda.jpg","img/barra.jpg","img/barrafija.jpg","img/cruce.jpg","img/extension.jpg","img/femoral.jpg","img/femoral_sentado.jpg","img/hack.jpg","img/mancuernas.jpg","img/maq_gemelo.jpg","img/maq_pecho.jpg","img/paralelas.jpg","img/pecdeck.jpg","img/polea_alta.jpg","img/polea_baja.jpg","img/prensa.jpg","img/rack.jpg","img/romano.jpg","img/smith.jpg","img/talones.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();if(r.ok&&new URL(e.request.url).origin===location.origin)caches.open(CACHE).then(c=>c.put(e.request,cp));else if(r.ok)caches.open(CACHE).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))));
});
