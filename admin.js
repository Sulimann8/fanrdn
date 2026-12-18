'use strict';
// أوامر المدير (أنت) من السيرفر:
//   node admin.js list
//   node admin.js add <المحل> <مشروع-firebase> "<اسم المحل>"
//   node admin.js enable <المحل> [الباقة]      مثال: node admin.js enable fanrdn 500
//   node admin.js disable <المحل>
//   node admin.js limit <المحل> <الباقة> [الحد-اليومي]
//   node admin.js origin <رابط-الموقع>          مثال: node admin.js origin https://sulimann8.github.io
const store = require('./lib/store');
const [cmd, a, b, c] = process.argv.slice(2);
const cfg = JSON.parse(JSON.stringify(store.config()));
const need = (x, m) => { if (!x) { console.error('ناقص: ' + m); process.exit(1); } };
const shop = id => { need(cfg.shops[id], 'المحل «' + id + '» مو موجود. أضفه بـ add'); return cfg.shops[id]; };

if (cmd === 'list' || !cmd) {
  const ids = Object.keys(cfg.shops);
  if (!ids.length) console.log('ما فيه محلات. أضف واحد: node admin.js add fanrdn fanrdn01 "فن ردن"');
  for (const id of ids) {
    const s = cfg.shops[id], u = store.usage(id);
    const proj = Object.keys(cfg.projects).filter(k => cfg.projects[k] === id).join(',');
    console.log(`${id}\t${s.name || ''}\t${s.enabled ? 'مفعّل' : 'موقوف'}\tالباقة ${s.limit || 0}\tمستخدم ${u.used} (${u.month})\tمشروع ${proj}`);
  }
  console.log('المواقع المسموحة: ' + (cfg.origins.join(' ') || '— (لازم تضيف رابط الموقع بأمر origin)'));
  process.exit(0);
}
if (cmd === 'add') {
  need(a, 'اسم المحل بالإنجليزي'); need(b, 'مشروع firebase');
  cfg.shops[a] = Object.assign({ enabled: false, limit: 0, name: c || a }, cfg.shops[a] || {}, c ? { name: c } : {});
  cfg.projects[b] = a;
} else if (cmd === 'enable') {
  const s = shop(a); s.enabled = true; if (b) s.limit = +b; need(s.limit > 0, 'الباقة (عدد الرسائل بالشهر)');
} else if (cmd === 'disable') {
  shop(a).enabled = false;
} else if (cmd === 'limit') {
  const s = shop(a); need(+b > 0, 'الباقة'); s.limit = +b; if (c) s.daily = +c;
} else if (cmd === 'origin') {
  need(/^https:\/\/[^/]+$/.test(a || ''), 'رابط مثل https://sulimann8.github.io (بدون / في الآخر)');
  if (!cfg.origins.includes(a)) cfg.origins.push(a);
} else { console.error('أمر مو معروف: ' + cmd); process.exit(1); }
store.saveConfig(cfg);
console.log('✅ تم. السيرفر ياخذ التغيير على طول بدون إعادة تشغيل.');
