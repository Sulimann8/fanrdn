#!/usr/bin/env bash
# تحديث المحرّك لآخر نسخة:  bash /opt/wa/app/update.sh
set -euo pipefail
cd /opt/wa/app && git pull -q && npm install --omit=dev --no-audit --no-fund && chown -R wa:wa /opt/wa && systemctl restart wa-engine && echo "✅ تحدّث"
