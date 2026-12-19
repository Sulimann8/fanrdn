'use strict';
// الإعدادات (config.json) وبيانات كل محل (العدّاد والسجل) — ملفات JSON بسيطة
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CFG = process.env.WA_CONFIG || path.join(ROOT, 'config.json');
const DATA = process.env.WA_DATA || path.join(ROOT, 'data');

function writeJSON(file, obj) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2));
  fs.renameSync(tmp, file); // كتابة آمنة: ما ينخرب الملف لو انقطع الكهرب
}
function readJSON(file, def) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { return def; }
}

// ===== الإعدادات (تنقرأ من جديد إذا تغيّر الملف)
let cfg = null, cfgM = 0;
const DEF = { port: 8080, origins: [], projects: {}, uids: {}, shops: {}, delay: [3, 7], daily: 300 };
function config() {
  let m = 0;
  try { m = fs.statSync(CFG).mtimeMs; } catch (e) {}
  if (!cfg || m !== cfgM) { cfg = Object.assign({}, DEF, readJSON(CFG, {})); cfgM = m; }
  return cfg;
}
function saveConfig(c) { writeJSON(CFG, c); cfg = null; }

// محل المستخدم: أولاً حسب uid، وإلا حسب مشروع Firebase
function shopOf(user) {
  const c = config();
  return c.uids[user.uid] || c.projects[user.project] || null;
}
function shopCfg(id) {
  const s = config().shops[id];
  return s ? Object.assign({ enabled: false, limit: 0, daily: config().daily, name: id }, s) : null;
}

// ===== بيانات المحل
const dir = id => path.join(DATA, id.replace(/[^a-zA-Z0-9_-]/g, '_'));
const authDir = id => path.join(dir(id), 'auth');
const monthKey = (d = new Date()) => new Date(d.getTime() + 3 * 3600e3).toISOString().slice(0, 7); // بتوقيت السعودية
const dayKey = (d = new Date()) => new Date(d.getTime() + 3 * 3600e3).toISOString().slice(0, 10);

const states = {};
function usage(id) {
  let s = states[id];
  if (!s) s = states[id] = readJSON(path.join(dir(id), 'state.json'), {});
  const mk = monthKey(), dk = dayKey();
  if (s.month !== mk) { s.month = mk; s.used = 0; }
  if (s.day !== dk) { s.day = dk; s.dayUsed = 0; }
  s.used = s.used || 0; s.dayUsed = s.dayUsed || 0; s.refs = s.refs || [];
  return s;
}
function saveUsage(id) { writeJSON(path.join(dir(id), 'state.json'), usage(id)); }
function hasRef(id, ref) { return !!ref && usage(id).refs.includes(ref); }
function addRef(id, ref) {
  if (!ref) return;
  const s = usage(id); s.refs.push(ref);
  if (s.refs.length > 5000) s.refs = s.refs.slice(-5000);
}

const logs = {};
function log(id) {
  if (!logs[id]) logs[id] = readJSON(path.join(dir(id), 'log.json'), []);
  return logs[id];
}
function addLog(id, e) {
  const L = log(id); L.unshift(Object.assign({ t: new Date().toISOString() }, e));
  if (L.length > 300) L.length = 300;
  writeJSON(path.join(dir(id), 'log.json'), L);
}

// ===== الرسائل المجدولة (تنرسل في وقتها حتى لو البرنامج مقفول)
const scheds = {};
function sched(id) { if (!scheds[id]) scheds[id] = readJSON(path.join(dir(id), 'sched.json'), []); return scheds[id]; }
function saveSched(id) { writeJSON(path.join(dir(id), 'sched.json'), sched(id)); }
function allSchedShops() { try { return fs.readdirSync(DATA).filter(d => fs.existsSync(path.join(DATA, d, 'sched.json'))); } catch (e) { return []; } }

module.exports = { sched, saveSched, allSchedShops, config, saveConfig, shopOf, shopCfg, authDir, dir, usage, saveUsage, hasRef, addRef, log, addLog, monthKey, readJSON, writeJSON, DATA };
