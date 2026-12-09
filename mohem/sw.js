// فن ردن — يخلي الموقع يفتح بدون نت (بعد أول فتحة)
const C='fanrdn-v3';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const put=(r,res)=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // صفحات الموقع: من النت أول، ولو ما فيه نت من النسخة المحفوظة
 if(u.origin===location.origin&&u.pathname.endsWith('.mp4'))return;
 if(u.origin===location.origin){e.respondWith(fetch(u.href,{cache:'no-store',credentials:'same-origin'}).then(res=>res.redirected&&r.mode==='navigate'?Response.redirect(res.url,302):put(r,res)).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))));return}
 // المكتبات والخطوط: من المحفوظ أول
 if(u.hostname==='cdn.jsdelivr.net'||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(r,res))))}
 // الباقي (Firebase) يمشي عادي
});
