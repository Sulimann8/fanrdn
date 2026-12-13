# يرسم التقرير اليومي كصورة (HTML ← كروم ← PNG)
import os, subprocess, tempfile, html as H
from PIL import Image, ImageChops

PAY = ['كاش', 'شبكة', 'تحويل']
THEMES = {
    'A': dict(bg='#0f1724', card='#17233a', line='#24344f', tx='#eef2f8', mu='#8fa1bd', ac='#d6b36a', ok='#4cc38a', bad='#ef6b6b', warn='#f0a54a'),
    'B': dict(bg='#f3f5f2', card='#ffffff', line='#e3e8e2', tx='#1b2a22', mu='#6b7a71', ac='#1f7a4d', ok='#1f7a4d', bad='#c94141', warn='#c9821f'),
}

def money(v):
    v = round(v + 1e-9, 2)
    return f'{v:,.2f}'.rstrip('0').rstrip('.') if v % 1 else f'{int(v):,}'

def build(R, theme='A', font_dir=None):
    c = THEMES[theme]; e = H.escape
    fd = font_dir or os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts')
    ff = ''.join(f"@font-face{{font-family:T;src:url('file://{fd}/Tajawal-{w}.ttf');font-weight:{n}}}" for w, n in [('Regular', 400), ('Bold', 700), ('ExtraBold', 800)])
    tile = lambda lab, val, sub='', col=c['tx']: f'<div class="t"><div class="l">{lab}</div><div class="v" style="color:{col}">{val}</div><div class="s">{sub}</div></div>'
    tiles = (tile('الفواتير', R['bills']) + tile('القطع', R['qt'] + R['qa'], f"{R['qt']} ثوب" + (f" · {R['qa']} أصناف" if R['qa'] else ''))
             + tile('المبيعات', money(R['gross']), 'ر.س') + tile('الصافي', money(R['net']), 'ر.س', c['ok']))
    rows = lambda items: ''.join(f'<div class="r"><span>{e(str(a))}</span><b>{b}</b></div>' for a, b in items)
    sec = lambda title, body: f'<div class="c"><h3>{title}</h3>{body}</div>' if body else ''
    extra = []
    if R['ref_q']: extra.append(('↩️ المرتجع', f"{R['ref_q']} قطعة · {money(R['ref'])} ر.س"))
    if R['xc']: extra.append(('🔁 التبديل', f"{R['xc']} قطعة"))
    if R['bad']: extra.append(('🗑️ التالف', f"{R['bad']} قطعة"))
    pay = [(PAY[i], money(R['pay'][i]) + ' ر.س') for i in range(3) if abs(R['pay'][i]) > 0.004]
    exp = [(a, money(v) + ' ر.س') for a, v in R['exp']]
    staff = ''.join(f'<div class="r"><span>{e(n)}</span><b>{b} فاتورة · {q} قطعة · {money(v)} ر.س</b></div>' for n, b, q, v in R['staff'])
    top = rows([(k, v) for k, v in R['top']])
    stock = ''
    if R['out']: stock += f'<div class="tag" style="color:{c["bad"]}">خلص ({len(R["out"])})</div><div class="chips">' + ''.join(f'<i>{e(x)}</i>' for x in R['out'][:24]) + ('<i>…</i>' if len(R['out']) > 24 else '') + '</div>'
    if R['low']: stock += f'<div class="tag" style="color:{c["warn"]}">قليل</div><div class="chips">' + ''.join(f'<i>{e(x)}</i>' for x in R['low'][:24]) + '</div>'
    if R['never']: stock += f'<div class="s" style="margin-top:8px">مقاسات ما دخلها مخزون أبد: {R["never"]}</div>'
    A = R.get('an') or {}
    def arrow(p):
        if p is None: return f'<b style="color:{c["mu"]}">—</b>'
        col = c['ok'] if p > 0 else c['bad'] if p < 0 else c['mu']
        return f'<b style="color:{col}">{"▲" if p > 0 else "▼" if p < 0 else "="} {abs(p)}٪</b>'
    an = ''
    if A:
        cell = lambda lab, val, sub: f'<div class="t"><div class="l">{lab}</div><div class="v2">{val}</div><div class="s">{sub}</div></div>'
        an = ('<div class="g2">' + cell('مقارنة بأمس', arrow(A['yp']), f'أمس {money(A["y"])} ر.س')
              + cell('مقارنة بالأسبوع الماضي', arrow(A['wp']), f'{R["dname"]} الماضي {money(A["w"])} ر.س')
              + cell('الشهر لين اليوم', money(A['mon']), 'ر.س')
              + cell('وقت الذروة', e(A['peak'][0]) if A.get('peak') else '—', f'{money(A["peak"][1])} ر.س' if A.get('peak') else 'ما فيه بيع') + '</div>')
        an = f'<div class="c"><h3>📈 التحليل</h3>{an}</div>'
    empty = '' if R['bills'] or R['ref_q'] else f'<div class="c" style="text-align:center;color:{c["mu"]}">ما فيه بيع اليوم</div>'
    two = sec('💳 حسب الدفع', rows(pay)) + sec('💸 المصاريف' + (f' — {money(sum(v for _, v in R["exp"]))} ر.س' if exp else ''), rows(exp))
    return f'''<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>{ff}
*{{box-sizing:border-box;margin:0}}body{{background:{c['bg']};font-family:T,sans-serif;color:{c['tx']};width:900px;padding:36px}}
.hd{{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:22px}}.hd h1{{font-size:44px;font-weight:800;color:{c['ac']}}}.hd .d{{font-size:22px;color:{c['mu']};text-align:left}}
.g{{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:14px}}.t,.c{{background:{c['card']};border:1px solid {c['line']};border-radius:18px;padding:18px 20px}}
.l{{font-size:19px;color:{c['mu']}}}.v{{font-size:40px;font-weight:800;margin-top:4px}}.s{{font-size:17px;color:{c['mu']}}}
.w{{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}}.c{{margin-bottom:14px}}.w .c{{margin:0}}
h3{{font-size:22px;font-weight:700;margin-bottom:10px;color:{c['ac']}}}.r{{display:flex;justify-content:space-between;font-size:21px;padding:8px 0;border-top:1px solid {c['line']}}}.r:first-of-type{{border:0}}.r b{{font-weight:700}}
.tag{{font-size:20px;font-weight:700;margin:6px 0}}.chips{{display:flex;flex-wrap:wrap;gap:8px}}.chips i{{font-style:normal;font-size:18px;background:{c['bg']};border:1px solid {c['line']};border-radius:10px;padding:4px 10px}}
.g2{{display:grid;grid-template-columns:1fr 1fr;gap:12px}}.g2 .t{{background:{c['bg']}}}.v2{{font-size:32px;font-weight:800;margin:4px 0}}.ft{{text-align:center;color:{c['mu']};font-size:16px;margin-top:6px}}</style></head><body>
<div class="hd"><h1>تقرير فن ردن</h1><div class="d">{R['dname']}<br>{R['day']}</div></div>
<div class="g">{tiles}</div>{empty}
{sec('', rows(extra)).replace('<h3></h3>', '')}
{sec('💳 حسب الدفع', rows(pay))}{an}{sec('🏆 الأكثر مبيعاً', top)}
<div class="ft">يوصلك كل ليلة الساعة 11</div></body></html>'''

def render(R, theme='A', font_dir=None, chrome=None):
    chrome = chrome or os.environ.get('CHROME') or 'google-chrome'
    with tempfile.TemporaryDirectory() as d:
        hp, pp = os.path.join(d, 'r.html'), os.path.join(d, 'r.png')
        open(hp, 'w').write(build(R, theme, font_dir))
        subprocess.run([chrome, '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                        '--force-device-scale-factor=1', '--window-size=900,4000', f'--screenshot={pp}', 'file://' + hp],
                       check=True, capture_output=True, timeout=60)
        im = Image.open(pp).convert('RGB')
        bg = Image.new('RGB', im.size, im.getpixel((2, im.height - 2)))
        box = ImageChops.difference(im, bg).getbbox()
        if box: im = im.crop((0, 0, im.width, min(im.height, box[3] + 36)))
        out = os.path.join(d, 'o.png'); im.save(out)
        return open(out, 'rb').read()
