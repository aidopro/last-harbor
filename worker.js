const prefix='harbor17:'+self.registration.scope, cacheName=prefix+'d2d7bcc7c0ec', assets=["Godot-LICENSES.txt", "Noto-OFL.txt", "index.audio.position.worklet.js", "index.audio.worklet.js", "index.html", "index.js", "index.pck", "index.png", "index.wasm", "manifest.webmanifest", "port180.png", "port192.png", "port512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const local=new URL(e.request.url);
 if(local.origin!==location.origin)return;
 if(local.searchParams.has('v') && local.searchParams.get('v')!=='2.7')return;
 if(local.pathname.endsWith('/index.pck') || e.request.mode==='navigate')local.search='';
 if(local.href===self.registration.scope)local.pathname+='index.html';
 e.respondWith(caches.open(cacheName).then(c=>c.match(local.href)).then(r=>r||fetch(e.request)));
});
