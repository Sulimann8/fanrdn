'use strict';
// جلسة واتساب لكل محل (ربط بالرمز، رجوع الاتصال، الإرسال بالدور)
const fs = require('fs');
const store = require('./store');

let B = null; // مكتبة Baileys (تنحمّل أول ما نحتاجها)
function lib() {
  if (!B) {
    const m = require('@whiskeysockets/baileys');
    B = { make: m.default || m.makeWASocket, useMultiFileAuthState: m.useMultiFileAuthState, DisconnectReason: m.DisconnectReason, fetchLatestBaileysVersion: m.fetchLatestBaileysVersion, Browsers: m.Browsers };
  }
  return B;
}
const QR = () => require('qrcode');
const logger = () => require('pino')({ level: process.env.WA_LOG || 'warn' });

const sessions = {};
const sleep = ms => new Promise(r => setTimeout(r, ms));

// رقم الجوال → صيغة دولية بدون +
function normNum(p) {
  let d = String(p || '').replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (/^05\d{8}$/.test(d)) d = '966' + d.slice(1);
  else if (/^5\d{8}$/.test(d)) d = '966' + d;
  if (!/^\d{10,15}$/.test(d)) return null;
  return d;
}

class Session {
  constructor(id) {
    this.id = id;
    this.status = 'off'; // off | starting | qr | open | closed
    this.qr = null; this.qrRaw = null; this.phone = '';
    this.sock = null; this.queue = []; this.busy = false;
    this.lastPoll = 0; this.qrCount = 0; this.retry = 0; this.stopped = true;
    this.lastSent = {};
  }

  hasCreds() { return fs.existsSync(store.authDir(this.id) + '/creds.json'); }

  async start() {
    if (!this.stopped && this.sock) return;
    this.stopped = false; this.status = 'starting'; this.qrCount = 0;
    try { await this.connect(); }
    catch (e) { console.error('[' + this.id + '] start', e.message); this.status = 'off'; this.stopped = true; }
  }

  async connect() {
    const L = lib();
    const { state, saveCreds } = await L.useMultiFileAuthState(store.authDir(this.id));
    let version;
    try { version = (await L.fetchLatestBaileysVersion()).version; } catch (e) {}
    const sock = L.make({
      version, auth: state, logger: logger(), printQRInTerminal: false,
      browser: L.Browsers ? L.Browsers.ubuntu('Tafsilo') : ['Tafsilo', 'Chrome', '1.0'],
      markOnlineOnConnect: false, syncFullHistory: false, generateHighQualityLinkPreview: false,
    });
    this.sock = sock;
    sock.ev.on('creds.update', saveCreds);
    sock.ev.on('connection.update', u => this.onUpdate(sock, u).catch(e => console.error('[' + this.id + ']', e.message)));
  }

  async onUpdate(sock, u) {
    if (sock !== this.sock) return; // جلسة قديمة
    if (u.qr) {
      this.qrCount++;
      // ما أحد فاتح صفحة الربط من دقيقة؟ نوقف عشان ما نولّد رموز على الفاضي
      if (Date.now() - this.lastPoll > 60e3 || this.qrCount > 8) { this.stop(); return; }
      this.qrRaw = u.qr; this.qr = await QR().toDataURL(u.qr, { margin: 1, width: 300 });
      this.status = 'qr';
    }
    if (u.connection === 'open') {
      this.status = 'open'; this.qr = null; this.qrRaw = null; this.retry = 0;
      this.phone = String((sock.user && sock.user.id) || '').split(':')[0].split('@')[0];
      store.addLog(this.id, { ev: 'open', phone: this.phone });
      this.pump();
    }
    if (u.connection === 'close') {
      const code = u.lastDisconnect && u.lastDisconnect.error && u.lastDisconnect.error.output && u.lastDisconnect.error.output.statusCode;
      const R = lib().DisconnectReason || {};
      this.sock = null;
      if (this.stopped) { this.status = 'off'; return; }
      if (code === R.loggedOut) { // انفك الربط من الجوال
        this.wipe(); this.status = 'off'; this.stopped = true; this.phone = '';
        store.addLog(this.id, { ev: 'loggedout' });
        this.failQueue('انفك ربط واتساب');
        return;
      }
      if (this.status === 'qr' && !this.hasCreds() && Date.now() - this.lastPoll > 60e3) { this.status = 'off'; this.stopped = true; return; }
      this.status = this.hasCreds() ? 'closed' : 'starting';
      const wait = Math.min(60e3, 2000 * Math.pow(2, this.retry++));
      await sleep(code === R.restartRequired ? 500 : wait);
      if (!this.stopped && !this.sock) await this.connect().catch(e => console.error('[' + this.id + '] reconnect', e.message));
    }
  }

  stop() {
    this.stopped = true; const s = this.sock; this.sock = null; this.status = 'off'; this.qr = null;
    try { s && s.end && s.end(undefined); } catch (e) {}
  }

  wipe() { try { fs.rmSync(store.authDir(this.id), { recursive: true, force: true }); } catch (e) {} }

  async logout() {
    const s = this.sock; this.stopped = true; this.sock = null;
    try { s && s.logout && await s.logout(); } catch (e) {}
    try { s && s.end && s.end(undefined); } catch (e) {}
    this.wipe(); this.status = 'off'; this.phone = ''; this.qr = null;
    store.addLog(this.id, { ev: 'logout' });
    this.failQueue('انفك ربط واتساب');
  }

  failQueue(why) { const q = this.queue; this.queue = []; q.forEach(j => j.done({ ok: false, code: 'closed', error: why })); }

  // نضيف رسالة للدور. يرجّع وعد بالنتيجة
  enqueue(job) {
    return new Promise(done => { this.queue.push(Object.assign(job, { done })); this.pump(); });
  }

  async pump() {
    if (this.busy) return; this.busy = true;
    try {
      while (this.queue.length && this.status === 'open' && this.sock) {
        const j = this.queue.shift();
        let res;
        try { res = await this.deliver(j); } catch (e) { res = { ok: false, code: 'error', error: 'صار خطأ أثناء الإرسال' }; console.error('[' + this.id + '] send', e.message); }
        j.done(res);
        if (res.sent) { const [a, b] = store.config().delay || [3, 7]; await sleep((a + Math.random() * (b - a)) * 1000); }
      }
    } finally { this.busy = false; }
  }

  async deliver(j) {
    const id = this.id;
    if (store.hasRef(id, j.ref)) return { ok: true, dup: true }; // انرسلت قبل (من جهاز ثاني مثلاً)
    const sc = store.shopCfg(id), u = store.usage(id);
    if (!sc || !sc.enabled) return this.fail(j, 'disabled', 'واتساب مو مفعّل للمحل');
    if (u.used >= sc.limit) return this.fail(j, 'limit', 'خلصت رسائل الباقة لهالشهر');
    if (u.dayUsed >= sc.daily) return this.fail(j, 'daily', 'وصلت حد الرسائل اليومي');
    const r = await this.sock.onWhatsApp(j.to);
    const hit = Array.isArray(r) ? r[0] : null;
    if (!hit || !hit.exists) return this.fail(j, 'nowa', 'الرقم ما عليه واتساب');
    await this.sock.sendMessage(hit.jid, { text: j.text });
    u.used++; u.dayUsed++; store.addRef(id, j.ref); store.saveUsage(id);
    this.lastSent[j.to + '|' + j.text] = Date.now();
    store.addLog(id, { ev: 'sent', to: j.to, kind: j.kind || '', ref: j.ref || '', by: j.by || '', text: j.text.slice(0, 200) });
    return { ok: true, sent: true };
  }

  fail(j, code, error) {
    store.addLog(this.id, { ev: 'fail', to: j.to, kind: j.kind || '', ref: j.ref || '', code, error, text: j.text.slice(0, 200) });
    return { ok: false, code, error };
  }

  view() {
    const sc = store.shopCfg(this.id) || {}, u = store.usage(this.id);
    return {
      enabled: !!sc.enabled, name: sc.name || '', status: this.status, qr: this.status === 'qr' ? this.qr : null,
      phone: this.phone, used: u.used, limit: sc.limit || 0, left: Math.max(0, (sc.limit || 0) - u.used),
      dayUsed: u.dayUsed, daily: sc.daily || 0, month: u.month, queue: this.queue.length, scheduled: store.sched(this.id).length,
    };
  }
}

// كل 30 ثانية: نرسل المجدول اللي جا وقته
const LATE = 3 * 864e5; // لو تأخر أكثر من 3 أيام (السيرفر كان طافي) ما نرسله
function tick() {
  const now = Date.now();
  for (const id of new Set(Object.keys(store.config().shops || {}).concat(store.allSchedShops()))) {
    const L = store.sched(id); if (!L.length) continue;
    const s = get(id); if (s.status !== 'open') { // مو مربوط: نحذف بس اللي فات وقته كثير
      const keep = L.filter(j => now - j.at < LATE); if (keep.length !== L.length) { L.length = 0; L.push(...keep); store.saveSched(id); } continue; }
    const due = L.filter(j => j.at <= now), keep = L.filter(j => j.at > now);
    if (!due.length) continue;
    L.length = 0; L.push(...keep); store.saveSched(id);
    for (const j of due) {
      if (now - j.at > LATE) { store.addLog(id, { ev: 'fail', to: j.to, kind: j.kind, ref: j.ref, code: 'late', error: 'فات وقتها والسيرفر كان طافي', text: j.text.slice(0, 200) }); continue; }
      s.enqueue({ to: j.to, text: j.text, ref: j.ref, kind: j.kind, by: j.by });
    }
  }
}
setInterval(() => { try { tick(); } catch (e) { console.error('tick', e.message); } }, 30e3).unref();

function get(id) { return sessions[id] || (sessions[id] = new Session(id)); }

// أول ما يشتغل السيرفر: نرجّع الجلسات المربوطة من قبل
async function restoreAll() {
  const shops = store.config().shops || {};
  for (const id of Object.keys(shops)) {
    const s = get(id);
    if (shops[id].enabled && s.hasCreds()) { await s.start(); await sleep(1500); }
  }
}

module.exports = { get, restoreAll, normNum, sessions, tick };
