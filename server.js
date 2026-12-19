'use strict';
// محرّك واتساب تفصيلو — سيرفر صغير يربط واتساب كل محل ويرسل رسائله
const http = require('http');
const store = require('./lib/store');
const auth = require('./lib/auth');
const S = require('./lib/session');

const MAX_BODY = 64 * 1024;

function send(res, code, obj, origin) {
  const h = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (origin) Object.assign(h, { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin' });
  res.writeHead(code, h); res.end(JSON.stringify(obj));
}

function readBody(req) {
  return new Promise((ok, bad) => {
    let n = 0; const chunks = [];
    req.on('data', c => { n += c.length; if (n > MAX_BODY) { bad(new Error('too big')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { ok(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch (e) { bad(new Error('bad json')); } });
    req.on('error', bad);
  });
}

// مين يطلب؟ يرجّع رقم المحل
async function who(req) {
  const h = req.headers.authorization || '';
  const tok = h.startsWith('Bearer ') ? h.slice(7) : '';
  const c = store.config();
  const user = await auth.verify(tok, Object.keys(c.projects).concat(c.extraProjects || []));
  const shop = store.shopOf(user);
  if (!shop || !store.shopCfg(shop)) throw Object.assign(new Error('no shop'), { http: 403 });
  return { shop, user };
}

async function handle(req, res) {
  const c = store.config();
  const origin = req.headers.origin && c.origins.includes(req.headers.origin) ? req.headers.origin : '';
  const url = new URL(req.url, 'http://x');
  const p = url.pathname.replace(/\/+$/, '') || '/';

  if (req.method === 'OPTIONS') {
    res.writeHead(204, origin ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Authorization,Content-Type', 'Access-Control-Max-Age': '86400', 'Vary': 'Origin' } : {});
    return res.end();
  }
  if (p === '/health') return send(res, 200, { ok: true }, origin);
  if (!p.startsWith('/api/')) return send(res, 404, { error: 'not found' }, origin);

  let me;
  try { me = await who(req); }
  catch (e) { return send(res, e.http || 401, { error: 'ما عندك صلاحية', code: 'auth' }, origin); }
  const s = S.get(me.shop), sc = store.shopCfg(me.shop);

  if (req.method === 'GET' && p === '/api/state') {
    s.lastPoll = Date.now();
    if (url.searchParams.get('start') === '1' && sc.enabled && s.stopped) s.start();
    return send(res, 200, s.view(), origin);
  }
  if (req.method === 'GET' && p === '/api/log') {
    const n = Math.min(100, Math.max(1, +url.searchParams.get('n') || 30));
    return send(res, 200, { log: store.log(me.shop).slice(0, n) }, origin);
  }
  if (req.method === 'POST' && p === '/api/cancel') {
    let b; try { b = await readBody(req); } catch (e) { return send(res, 400, { error: 'طلب غير صحيح' }, origin); }
    const ref = String(b.ref || ''), L = store.sched(me.shop), n = L.length;
    const keep = L.filter(j => j.ref !== ref); L.length = 0; L.push(...keep);
    if (keep.length !== n) store.saveSched(me.shop);
    return send(res, 200, { ok: true, removed: n - keep.length }, origin);
  }
  if (req.method === 'POST' && p === '/api/logout') {
    await s.logout();
    return send(res, 200, { ok: true }, origin);
  }
  if (req.method === 'POST' && p === '/api/send') {
    let b;
    try { b = await readBody(req); } catch (e) { return send(res, 400, { error: 'طلب غير صحيح' }, origin); }
    const to = S.normNum(b.to), text = String(b.text || '').trim();
    const ref = String(b.ref || '').slice(0, 120), kind = String(b.kind || '').slice(0, 20);
    if (!to) return send(res, 400, { ok: false, code: 'num', error: 'رقم الجوال غير صحيح' }, origin);
    if (!text || text.length > 4000) return send(res, 400, { ok: false, code: 'text', error: 'نص الرسالة فاضي أو طويل' }, origin);
    if (!sc.enabled) return send(res, 403, { ok: false, code: 'disabled', error: 'واتساب مو مفعّل للمحل' }, origin);
    if (!(s.status === 'open' || (!s.stopped && s.hasCreds()))) return send(res, 409, { ok: false, code: 'notlinked', error: 'واتساب مو مربوط' }, origin);
    if (store.hasRef(me.shop, ref)) return send(res, 200, { ok: true, dup: true }, origin);
    const u = store.usage(me.shop);
    if (u.used + s.queue.length >= sc.limit) return send(res, 429, { ok: false, code: 'limit', error: 'خلصت رسائل الباقة لهالشهر' }, origin);
    if (s.queue.length >= 50) return send(res, 429, { ok: false, code: 'busy', error: 'فيه رسائل كثير بالدور، جرّب بعد شوي' }, origin);
    const last = s.lastSent[to + '|' + text];
    if (!ref && last && Date.now() - last < 120e3) return send(res, 200, { ok: true, dup: true }, origin); // نفس الرسالة لنفس الرقم قبل دقيقتين
    const at = +b.at || 0;
    if (at > Date.now() + 5e3) { // مجدولة
      if (!ref) return send(res, 400, { ok: false, code: 'ref', error: 'المجدولة تحتاج مرجع' }, origin);
      if (at > Date.now() + 31 * 864e5) return send(res, 400, { ok: false, code: 'at', error: 'الوقت بعيد' }, origin);
      const L = store.sched(me.shop), i = L.findIndex(j => j.ref === ref), job = { to, text, ref, kind, at, by: me.user.uid };
      if (i >= 0) L[i] = job; else { if (L.length >= 1000) return send(res, 429, { ok: false, code: 'busy', error: 'المجدولة كثير' }, origin); L.push(job); }
      store.saveSched(me.shop);
      return send(res, 200, { ok: true, scheduled: true, at }, origin);
    }
    if (ref && s.queue.some(j => j.ref === ref)) return send(res, 200, { ok: true, queued: true }, origin);
    const job = s.enqueue({ to, text, ref, kind, by: me.user.uid });
    const r = await Promise.race([job, new Promise(ok => setTimeout(() => ok({ ok: true, queued: true }), 25e3))]);
    return send(res, r.ok ? 200 : (r.code === 'limit' || r.code === 'daily' ? 429 : 422), r, origin);
  }
  return send(res, 404, { error: 'not found' }, origin);
}

const server = http.createServer((req, res) => {
  handle(req, res).catch(e => { console.error(e); try { send(res, 500, { error: 'خطأ في السيرفر' }); } catch (x) {} });
});
const port = +process.env.PORT || store.config().port || 8080;
server.listen(port, process.env.HOST || '127.0.0.1', () => {
  console.log('wa-engine on ' + port);
  S.restoreAll().catch(e => console.error('restore', e.message));
});
module.exports = server;
