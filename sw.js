// 인터넷이 없어도 열리게. 연결되면 항상 새 파일을 먼저 가져온다
const C='layer2027-b46cd35d47',F=['./','fonts/neujot-R.woff2','fonts/neujot-B.woff2','index.html','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('layer2027-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
e.respondWith(fetch(r.url.startsWith(self.location.origin)?new Request(r.url,{cache:'no-cache'}):r).then(res=>{if(res.ok||res.type=='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode=='navigate'?caches.match('index.html'):Response.error()))))});
