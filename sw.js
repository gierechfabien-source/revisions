// Hors connexion : le réseau d'abord (mises à jour), la copie en secours.
// Les leçons et jeux de liste.js sont gardés automatiquement.
importScripts("liste.js");
const CACHE="revisions";
const FICHIERS=["./","index.html","style.css","liste.js","moteur.js","suivi.js","outils.js","francais-nombres.js","conjugaison.js","multiplications.js","installer.js",
  "parents.html","agenda.html","agenda.js","fiche-1.jpg","fiche-2.jpg","enregistrer.html","mon-chateau.html","manifest.webmanifest","icone-192.png","icone-512.png","icone-180.png"]
  .concat(LISTE.flatMap(m=>[...(m.lecons||[]),...(m.jeux||[])].map(x=>x.fichier)));
self.addEventListener("install",e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(FICHIERS.map(f=>c.add(new Request(f,{cache:"reload"}))))));
});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(rep=>{
    if(rep.ok){const copie=rep.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copie)))}
    return rep;
  }).catch(()=>caches.match(r,{ignoreSearch:true}).then(c=>c||Response.error())));
});
