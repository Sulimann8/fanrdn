# محرّك واتساب تفصيلو

سيرفر صغير يربط واتساب كل محل (بالرمز QR مثل واتساب ويب) ويرسل رسائل البرنامج تلقائي.

## كيف يشتغل
- البرنامج (الموقع) يرسل الطلب مع «بطاقة دخول» Firebase. السيرفر يتأكد منها بمفاتيح Google العامة (ما فيه مفاتيح سرية في الموقع ولا هنا).
- كل محل له جلسة واتساب لحاله في `data/<المحل>/auth`.
- العدّاد الشهري واليومي، ومنع التكرار (نفس الطلب ما ينرسل مرتين)، وسجل آخر 300 رسالة.
- بين كل رسالة والثانية 3–7 ثواني عشوائي.
- رسائل مجدولة (تذكير الاستلام، طلب التقييم) تنحفظ في `data/<المحل>/sched.json` وتنرسل في وقتها. لو السيرفر كان طافي وفات وقتها أكثر من 3 أيام ما تنرسل.

## التركيب (مرة وحدة)
على سيرفر Ubuntu جديد، كمستخدم root:
```
curl -fsSL https://raw.githubusercontent.com/Sulimann8/fanrdn/wa-engine/install.sh | bash
```
آخر سطر يطلع لك الرابط (مثل `https://1-2-3-4.sslip.io`).

## أوامر المدير
```
cd /opt/wa/app
node admin.js list                      # المحلات وحالتها
node admin.js enable fanrdn 500         # تفعيل محل بباقة 500 رسالة بالشهر
node admin.js limit fanrdn 1000 400     # تغيير الباقة والحد اليومي
node admin.js disable fanrdn            # إيقاف
node admin.js add shop2 firebase-proj "اسم المحل"   # محل جديد (بعد «الحماية»)
node admin.js origin https://example.com            # السماح لموقع ثاني
```
التغيير يطبّق على طول بدون إعادة تشغيل.

## الصيانة
```
bash /opt/wa/app/update.sh              # تحديث لآخر نسخة
systemctl status wa-engine              # هل شغّال؟
journalctl -u wa-engine -n 100          # آخر الأخطاء
```

## الواجهة (API)
كل الطلبات فيها `Authorization: Bearer <Firebase ID token>`.
- `GET /api/state[?start=1]` الحالة: enabled, status (off|starting|qr|open|closed), qr, phone, used, limit, left
- `POST /api/send {to, text, ref?, kind?, at?}` إرسال. `ref` يمنع التكرار. `at` (وقت بالملّي ثانية) = رسالة مجدولة تنرسل في وقتها.
- `POST /api/cancel {ref}` إلغاء رسالة مجدولة
- `GET /api/log?n=30` السجل
- `POST /api/logout` فك الربط
- `GET /health`
