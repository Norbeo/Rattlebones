/* changer V à chaque mise à jour des images */
const V='rb-v5';
const CORE=['./', 'index.html', 'fonts.css', 'manifest.webmanifest', 'assets/b0.webp', 'assets/b1.webp', 'assets/b2.webp', 'assets/b3.webp', 'assets/bg.jpg', 'assets/f0.webp', 'assets/f1.webp', 'assets/f2.webp', 'assets/f3.webp', 'assets/f4.webp', 'assets/f5.webp', 'assets/hero.webp', 'assets/ic_ess.webp', 'assets/ic_gem.webp', 'assets/ic_gold.webp', 'assets/ic_soul.webp', 'assets/key.jpg', 'assets/music.mp3', 'assets/music-boss.mp3', 'assets/u0.webp', 'assets/u1.webp', 'assets/u2.webp', 'assets/u3.webp', 'assets/ui/army.webp', 'assets/ui/boost.webp', 'assets/ui/boss.webp', 'assets/ui/exp.webp', 'assets/ui/frz.webp', 'assets/ui/menu.webp', 'assets/ui/modes.webp', 'assets/ui/nova.webp', 'assets/ui/pass.webp', 'assets/ui/quests.webp', 'assets/ui/r0.webp', 'assets/ui/r1.webp', 'assets/ui/r2.webp', 'assets/ui/r3.webp', 'assets/ui/r4.webp', 'assets/ui/r5.webp', 'assets/ui/rel.webp', 'assets/ui/set.webp', 'assets/ui/shop.webp', 'assets/ui/skip.webp', 'assets/ui/t_autob.webp', 'assets/ui/t_autof.webp', 'assets/ui/t_dmg.webp', 'assets/ui/t_gold.webp', 'assets/ui/t_off.webp', 'assets/ui/t_tap.webp', 'assets/ui/tal.webp', 'assets/ui/tower.webp', 'assets/ui/x0.webp', 'assets/ui/x1.webp', 'assets/ui/x2.webp', 'icons/icon-192.png', 'icons/favicon-64.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  const html=e.request.mode==='navigate'||e.request.url.endsWith('index.html');
  e.respondWith(html?fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html')))
   :caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n})));
});
