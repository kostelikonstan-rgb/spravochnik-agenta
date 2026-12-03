// Service worker: при установке кэширует всё приложение, дальше отдаёт из кэша (работает без интернета).
const CACHE='cr-a8e5165091';
const FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","products.json","dishes.json","ro.json","imgpack/p0.json","imgpack/p1.json","imgpack/p2.json","imgpack/p3.json","imgpack/p4.json","imgpack/p5.json","imgpack/p6.json","imgpack/p7.json"];
// cache:'reload' — брать файлы с сервера, а не из кэша браузера (GitHub отдаёт max-age=600, иначе попадёт старая версия)
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('cr-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 // Шрифты Google: кэшируем при первом открытии
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
  e.respondWith(caches.open('fonts').then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))));return;
 }
 if(u.origin!==location.origin)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).catch(()=>caches.match('index.html'))));
});
