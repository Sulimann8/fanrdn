'use strict';
// التحقق من «بطاقة الدخول» (Firebase ID token) اللي يرسلها البرنامج مع كل طلب.
// ما يحتاج أي مفتاح سري: نتحقق من التوقيع بمفاتيح Google العامة.
const crypto = require('crypto');

const CERTS_URL = 'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
let cache = { keys: null, until: 0 };

async function getKeys() {
  if (process.env.WA_TEST_KEYS) return JSON.parse(process.env.WA_TEST_KEYS); // للتجربة فقط
  if (cache.keys && Date.now() < cache.until) return cache.keys;
  const r = await fetch(CERTS_URL);
  if (!r.ok) throw new Error('certs ' + r.status);
  const keys = await r.json();
  const m = /max-age=(\d+)/.exec(r.headers.get('cache-control') || '');
  cache = { keys, until: Date.now() + (m ? +m[1] : 3600) * 1000 };
  return keys;
}

const b64 = s => Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64');

// يرجّع {uid, project, email} أو يرمي خطأ
async function verify(token, projects) {
  if (!token || typeof token !== 'string') throw new Error('no token');
  const parts = token.split('.');
  if (parts.length !== 3) throw new Error('bad token');
  let head, body;
  try { head = JSON.parse(b64(parts[0]).toString()); body = JSON.parse(b64(parts[1]).toString()); }
  catch (e) { throw new Error('bad token'); }
  if (head.alg !== 'RS256' || !head.kid) throw new Error('bad alg');
  const keys = await getKeys();
  const pem = keys[head.kid];
  if (!pem) { cache.until = 0; throw new Error('unknown key'); }
  const ok = crypto.verify('RSA-SHA256', Buffer.from(parts[0] + '.' + parts[1]), crypto.createPublicKey(pem), b64(parts[2]));
  if (!ok) throw new Error('bad signature');
  const now = Math.floor(Date.now() / 1000);
  if (!(body.exp > now)) throw new Error('expired');
  if (body.iat > now + 300) throw new Error('future token');
  if (!body.sub) throw new Error('no uid');
  const project = body.aud;
  if (!projects.includes(project) || body.iss !== 'https://securetoken.google.com/' + project) throw new Error('wrong project');
  return { uid: body.sub, project, email: body.email || '' };
}

module.exports = { verify };
