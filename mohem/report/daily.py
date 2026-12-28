# تقرير فن ردن اليومي (موقع مهم) — يقرأ الأرقام فقط ويرسلها على تيليجرام
# يشتغل من GitHub Actions كل ليلة 11 بتوقيت الرياض. ما يكتب أي شي في البيانات.
import os, json, sys, urllib.request, urllib.parse
from datetime import datetime, timedelta, timezone
from google.cloud import firestore
from google.oauth2 import service_account

P = 'mohem_'
TY = ['صيفي', 'شتوي']
PAY = ['كاش', 'شبكة', 'تحويل']
EXT = {'5201': 'إيجار', '5202': 'رواتب', '5203': 'كهرباء وماء', '5101': 'قماش وخامات', '5102': 'خياطة وتفصيل', '5204': 'صيانة', '5205': 'تسويق', '5299': 'أخرى'}
OLDP = 80

def money(v):
    v = round(v + 1e-9, 2)
    return (f'{v:,.2f}'.rstrip('0').rstrip('.') if v % 1 else f'{int(v):,}') + ' ر.س'

def main():
    key = json.loads(os.environ['FIREBASE_KEY'])
    cred = service_account.Credentials.from_service_account_info(key)
    db = firestore.Client(project=key['project_id'], credentials=cred)
    col = lambda n: [d.to_dict() for d in db.collection(P + n).stream()]
    def doc(n):
        s = db.collection(P + 'settings').document(n).get()
        return s.to_dict() if s.exists else {}

    riy = timezone(timedelta(hours=3))
    day = os.environ.get('REPORT_DAY') or datetime.now(riy).strftime('%Y-%m-%d')
    isday = lambda t: str(t or '')[:10] == day

    O = col('orders'); RT = col('returns'); RC = col('receipts')
    C = {d.id: (d.to_dict() or {}).get('n', '') for d in db.collection(P + 'customers').stream()}
    def merged(c, d):
        L = list(doc(d).get('L') or []); ids = {x.get('id') for x in L}
        for x in col(c):
            if x.get('id') not in ids: L.append(x)
        return L
    AS = merged('asales', 'asale'); AR = merged('arets', 'aret')
    acat = doc('acat'); prods = {p.get('id'): p for p in (acat.get('P') or [])}
    jr = doc('jr').get('L') or []; jard = doc('jard').get('L') or []; sizes = doc('sizes')

    byno = {}
    for o in O: byno.setdefault(o.get('no'), o)
    asid = {x.get('id'): x for x in AS}
    pr = lambda o: float(o.get('pr') or OLDP)

    o_t = [o for o in O if isday(o.get('t'))]
    a_t = [x for x in AS if isday(x.get('t'))]
    bills = {o.get('g') or o.get('no') for o in o_t} | {x.get('g') for x in a_t}
    pay = [0.0, 0.0, 0.0]
    gross_t = sum(o['q'] * pr(o) for o in o_t); gross_a = sum(x['q'] * float(x['pr']) for x in a_t)
    for o in o_t: pay[o.get('pay') or 0] += o['q'] * pr(o)
    for x in a_t: pay[x.get('pay') or 0] += x['q'] * float(x['pr'])
    ref = 0.0; ref_q = 0; xc = 0; bad = 0
    for r in RT:
        if not isday(r.get('t')): continue
        o = byno.get(r.get('o'))
        if r.get('cond') == 'bad': bad += r['q']
        if r.get('op') == 'x': xc += r['q']; continue
        v = r['q'] * (pr(o) if o else OLDP); ref += v; ref_q += r['q']
        pay[r['rp'] if r.get('rp') is not None else ((o or {}).get('pay') or 0)] -= v
    for r in AR:
        if not isday(r.get('t')): continue
        s = asid.get(r.get('sid')) or {}
        if r.get('cond') == 'bad': bad += r['q']
        if r.get('op') == 'x': xc += r['q']; continue
        v = r['q'] * float(s.get('pr') or 0); ref += v; ref_q += r['q']
        pay[r['rp'] if r.get('rp') is not None else (s.get('pay') or 0)] -= v
    net = gross_t + gross_a - ref

    # المصاريف
    exp = {}
    for e in jr:
        if str(e.get('date') or '')[:10] != day: continue
        for l in e.get('lines') or []:
            a = str(l.get('a'))
            if a.startswith('5'): exp[a] = exp.get(a, 0) + float(l.get('d') or 0) - float(l.get('c') or 0)
    exp = {k: v for k, v in exp.items() if abs(v) > 0.004}

    # المخزون: المقاسات اللي خلصت أو قلّت
    def adj(ty, z):
        d = 0
        for j in jard:
            if j.get('st') != 'ok': continue
            for it in j.get('items') or []:
                if it.get('k') == 'a': continue
                if it.get('ty') == ty and it.get('sz') == z: d += (it.get('cnt') or 0) - (it.get('exp') or 0)
        return d
    def left(ty, z):
        rec = sum(r['q'] for r in RC if r.get('ty') == ty and r.get('sz') == z)
        sold = sum(o['q'] for o in O if o.get('ty') == ty and o.get('sz') == z)
        xo = sum(r['q'] for r in RT if r.get('op') == 'x' and r.get('nt') == ty and r.get('ns') == z)
        back = sum(r['q'] for r in RT if r.get('cond') == 'ok' and (byno.get(r.get('o')) or {}).get('ty') == ty and (byno.get(r.get('o')) or {}).get('sz') == z)
        return rec - sold - xo + back + adj(ty, z)
    out, low, never = [], [], 0
    def had(ty, z):
        return any(r.get('ty') == ty and r.get('sz') == z for r in RC) or adj(ty, z) != 0
    for ty in (0, 1):
        for z in sizes.get('s%d' % ty) or []:
            l = left(ty, z)
            if l <= 0:
                if had(ty, z): out.append(f'{TY[ty]} {z}')
                else: never += 1
            elif l <= 3: low.append(f'{TY[ty]} {z} ({l})')

    # الموظفين
    st = {}
    for o in o_t:
        n = o.get('en') or 'المدير'; m = st.setdefault(n, [set(), 0, 0.0]); m[0].add(o.get('g') or o.get('no')); m[1] += o['q']; m[2] += o['q'] * pr(o)
    for x in a_t:
        n = x.get('en') or 'المدير'; m = st.setdefault(n, [set(), 0, 0.0]); m[0].add(x.get('g')); m[1] += x['q']; m[2] += x['q'] * float(x['pr'])

    # الأكثر مبيعاً
    top = {}
    for o in o_t:
        k = f"{TY[o.get('ty') or 0]} {o.get('sz')}"; top[k] = top.get(k, 0) + o['q']
    for x in a_t:
        p = prods.get(x.get('pid')) or {}; k = ' '.join(v for v in [p.get('n') or 'منتج', x.get('cl') or '', x.get('sz') or ''] if v); top[k] = top.get(k, 0) + x['q']

    # التحليل
    def net_of(dd):
        g = sum(o['q'] * pr(o) for o in O if str(o.get('t') or '')[:10] == dd) + sum(x['q'] * float(x['pr']) for x in AS if str(x.get('t') or '')[:10] == dd)
        for r in RT:
            if str(r.get('t') or '')[:10] == dd and r.get('op') != 'x': g -= r['q'] * pr(byno.get(r.get('o')) or {})
        for r in AR:
            if str(r.get('t') or '')[:10] == dd and r.get('op') != 'x': g -= r['q'] * float((asid.get(r.get('sid')) or {}).get('pr') or 0)
        return g
    d = datetime.strptime(day, '%Y-%m-%d')
    ds = lambda k: (d - timedelta(days=k)).strftime('%Y-%m-%d')
    n_y, n_w = net_of(ds(1)), net_of(ds(7))
    mon = sum(net_of(ds(k)) for k in range(d.day))
    pct = lambda a, b: None if abs(b) < 0.005 else round((a - b) / abs(b) * 100)
    hrs = {}
    for o in o_t: h = int(str(o['t'])[11:13] or 0); hrs[h] = hrs.get(h, 0) + o['q'] * pr(o)
    for x in a_t: h = int(str(x['t'])[11:13] or 0); hrs[h] = hrs.get(h, 0) + x['q'] * float(x['pr'])
    def hname(h):
        f = lambda x: f"{(x % 12) or 12} {'ص' if x % 24 < 12 else 'م'}"
        return 'الساعة ' + f(h)
    peak = max(hrs.items(), key=lambda kv: kv[1]) if hrs else None
    AN = dict(y=n_y, yp=pct(net, n_y), w=n_w, wp=pct(net, n_w), mon=mon, avg=mon / d.day, mdays=d.day,
              peak=(hname(peak[0]), peak[1]) if peak else None)
    def cmp_txt(v, p):
        if p is None: return f'{money(v)} (ما فيه بيع ذاك اليوم)' if abs(v) < 0.005 else money(v)
        return f"{money(v)} · {'⬆️' if p > 0 else '⬇️' if p < 0 else '='} {abs(p)}٪"
    days = ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد']
    L = [f'📊 تقرير فن ردن — {days[d.weekday()]} {day}', '']
    L += [f'🧾 الفواتير: {len(bills)}', f"👕 القطع: {sum(o['q'] for o in o_t)} ثوب" + (f" + {sum(x['q'] for x in a_t)} أصناف أخرى" if a_t else ''),
          f'💰 المبيعات: {money(gross_t + gross_a)}' + (f' (الأصناف الأخرى {money(gross_a)})' if a_t else '')]
    if ref_q: L.append(f'↩️ المرتجع: {ref_q} قطعة · {money(ref)}')
    if xc: L.append(f'🔁 التبديل: {xc} قطعة')
    if bad: L.append(f'🗑️ التالف: {bad} قطعة')
    L += [f'✅ الصافي: {money(net)}', '', '💳 حسب الدفع:'] + [f'• {PAY[i]}: {money(pay[i])}' for i in range(3) if abs(pay[i]) > 0.004 or i == 0]
    if top:
        L += ['', '🏆 الأكثر مبيعاً اليوم:'] + [f'• {k}: {v}' for k, v in sorted(top.items(), key=lambda kv: -kv[1])[:5]]
    L += ['', '📈 التحليل:', f'• أمس: {cmp_txt(n_y, AN["yp"])}', f'• الأسبوع الماضي ({days[d.weekday()]}): {cmp_txt(n_w, AN["wp"])}',
          f'• الشهر لين اليوم: {money(mon)}']
    if peak: L.append(f'• وقت الذروة: {AN["peak"][0]} ({money(peak[1])})')
    if not bills and not ref_q: L.insert(2, 'ما فيه بيع اليوم.')
    msg = '\n'.join(L)
    R = dict(day=day, dname=days[d.weekday()], bills=len(bills), qt=sum(o['q'] for o in o_t), qa=sum(x['q'] for x in a_t),
             gross=gross_t + gross_a, ga=gross_a, ref=ref, ref_q=ref_q, xc=xc, bad=bad, net=net, pay=pay, exp=[(EXT.get(k, k), v) for k, v in exp.items()],
             staff=[(n, len(m[0]), m[1], m[2]) for n, m in sorted(st.items(), key=lambda kv: -kv[1][2])],
             top=sorted(top.items(), key=lambda kv: -kv[1])[:5], out=out, low=low, never=never, an=AN)
    print(msg)
    if os.environ.get('PREVIEW'):
        return R
    img = None
    try:
        import card; img = card.render(R)
    except Exception as e:
        print('صورة ما زبطت:', e)

    tok = os.environ.get('TG_TOKEN', '').strip()
    if not tok: print('TG_TOKEN ناقص'); return 1
    chat = os.environ.get('TG_CHAT', '').strip()
    api = f'https://api.telegram.org/bot{tok}/'
    if not chat:
        u = json.load(urllib.request.urlopen(api + 'getUpdates', timeout=30))
        ids = [x['message']['chat']['id'] for x in u.get('result', []) if x.get('message', {}).get('chat', {}).get('type') == 'private']
        if not ids: print('ما لقيت محادثة — افتح البوت واضغط Start'); return 1
        chat = str(ids[-1])
        print('CHAT_ID', chat)
    r = {}
    if img:
        try: r = send_photo(api, chat, img, f'📊 تقرير فن ردن — {R["dname"]} {day}')
        except Exception as e: print('إرسال الصورة ما زبط:', e)
    if not r.get('ok'):
        body = urllib.parse.urlencode({'chat_id': chat, 'text': msg}).encode()
        r = json.load(urllib.request.urlopen(api + 'sendMessage', data=body, timeout=30))
    print('sent' if r.get('ok') else r)
    return 0 if r.get('ok') else 1

def send_photo(api, chat, png, cap):
    b = 'mohemREPORTboundary'
    parts = [f'--{b}\r\nContent-Disposition: form-data; name="chat_id"\r\n\r\n{chat}\r\n'.encode(),
             f'--{b}\r\nContent-Disposition: form-data; name="caption"\r\n\r\n{cap}\r\n'.encode(),
             f'--{b}\r\nContent-Disposition: form-data; name="photo"; filename="report.png"\r\nContent-Type: image/png\r\n\r\n'.encode(), png, f'\r\n--{b}--\r\n'.encode()]
    req = urllib.request.Request(api + 'sendPhoto', data=b''.join(parts), headers={'Content-Type': 'multipart/form-data; boundary=' + b})
    return json.load(urllib.request.urlopen(req, timeout=60))

if __name__ == '__main__':
    sys.exit(main())
