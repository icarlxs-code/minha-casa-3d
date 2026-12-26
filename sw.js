// Guarda o site no telefone: depois da primeira vez abre na hora, até sem internet.
const V='casa-1798286145107',fixo=/\.(js|css|webp|bin|wasm|woff2|png|mp4)$/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./','css/app.css','js/app/app.js'])).catch(()=>{}));});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range'))return;e.respondWith((async()=>{const c=await caches.open(V),g=await c.match(q,{ignoreSearch:true});if(g&&fixo.test(u.pathname))return g;try{const r=await fetch(q);if(r.ok&&r.status===200)c.put(q,r.clone());return r;}catch(x){if(g)return g;throw x;}})());});
// baixa o resto devagar, com o aparelho parado
self.addEventListener('message',e=>{if(e.data!=='tudo')return;e.waitUntil((async()=>{const c=await caches.open(V),L=await(await fetch('arquivos.json')).json();for(const f of L)if(!await c.match(f))try{const r=await fetch(f);if(r.ok)await c.put(f,r);}catch{return;}})());});
