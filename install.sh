#!/usr/bin/env bash
# تركيب محرّك واتساب تفصيلو على سيرفر Ubuntu جديد (22.04 أو 24.04)
# الاستخدام (كمستخدم root):
#   curl -fsSL https://raw.githubusercontent.com/Sulimann8/fanrdn/wa-engine/install.sh | bash
# لو عندك دومين خاص (مثل wa.tafsilo.com) وجّهه لرقم السيرفر وبعدين:
#   curl -fsSL https://raw.githubusercontent.com/Sulimann8/fanrdn/wa-engine/install.sh | WA_HOST=wa.tafsilo.com bash
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "لازم تشغّله كـ root"; exit 1; }
REPO=https://github.com/Sulimann8/fanrdn.git
APP=/opt/wa/app
export DEBIAN_FRONTEND=noninteractive

echo "== 1/6 تحديث النظام"
apt-get update -y
apt-get install -y curl git ca-certificates gnupg debian-keyring debian-archive-keyring apt-transport-https

echo "== 2/6 Node.js"
if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 20 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

echo "== 3/6 Caddy (شهادة https تلقائي)"
if ! command -v caddy >/dev/null; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  chmod o+r /usr/share/keyrings/caddy-stable-archive-keyring.gpg /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -y && apt-get install -y caddy
fi

echo "== 4/6 البرنامج"
id wa >/dev/null 2>&1 || useradd -r -m -d /opt/wa -s /usr/sbin/nologin wa
if [ -d "$APP/.git" ]; then git -C "$APP" pull -q; else git clone -q -b wa-engine --depth 1 "$REPO" "$APP"; fi
cd "$APP" && npm install --omit=dev --no-audit --no-fund
if [ ! -f "$APP/config.json" ]; then
  cat > "$APP/config.json" <<'JSON'
{
  "port": 8080,
  "origins": ["https://sulimann8.github.io"],
  "projects": { "fanrdn01": "fanrdn" },
  "uids": {},
  "shops": { "fanrdn": { "name": "فن ردن", "enabled": false, "limit": 0, "daily": 300 } },
  "delay": [3, 7],
  "daily": 300
}
JSON
fi
mkdir -p "$APP/data" && chown -R wa:wa /opt/wa && chmod 700 "$APP/data"

echo "== 5/6 تشغيل دايم"
cat > /etc/systemd/system/wa-engine.service <<EOS
[Unit]
Description=Tafsilo WhatsApp engine
After=network-online.target
Wants=network-online.target
[Service]
User=wa
WorkingDirectory=$APP
ExecStart=/usr/bin/node server.js
Restart=always
RestartSec=5
Environment=NODE_ENV=production
[Install]
WantedBy=multi-user.target
EOS
systemctl daemon-reload && systemctl enable --now wa-engine && systemctl restart wa-engine

echo "== 6/6 الرابط و https"
IP=$(curl -fsS https://api.ipify.org || hostname -I | awk '{print $1}')
HOST=${WA_HOST:-$(echo "$IP" | tr . -).sslip.io}
cat > /etc/caddy/Caddyfile <<EOC
$HOST {
  reverse_proxy 127.0.0.1:8080
}
EOC
systemctl reload caddy || systemctl restart caddy
command -v ufw >/dev/null && { ufw allow 22/tcp; ufw allow 80/tcp; ufw allow 443/tcp; } >/dev/null || true

sleep 8
echo
if curl -fsS "https://$HOST/health" >/dev/null 2>&1; then echo "✅ شغّال: https://$HOST"; else echo "⏳ ركّب، بس الشهادة لسّا تتجهز. جرّب بعد دقيقة: https://$HOST/health"; fi
echo "أرسل هالرابط لـ Claude: https://$HOST"
