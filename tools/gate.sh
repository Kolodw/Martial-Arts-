#!/usr/bin/env bash
# ✅ ด่านตรวจเต็มก่อนขึ้นเว็บ (แผนอัปเกรดขั้น 0): ตรวจโค้ด + บอตเล่นจริงทุกโลก
# ใช้:  bash tools/gate.sh              (ค่าเริ่มต้น 6 โลก โลกละ 60 วิ ≈ 6–7 นาที)
#       SEC=30 WORLDS="murim sky" bash tools/gate.sh
# ผ่าน = ไม่มีข้อผิดพลาด JS · ไม่มีปีค้าง (ยกเว้นค้างในมินิเกมที่บอตเล่นไม่เป็น) · โค้ดผ่าน tools/check.mjs
set -u; cd "$(dirname "$0")/.."
node tools/check.mjs || exit 1
PORT=${PORT:-8765}
if ! curl -s -o /dev/null "http://localhost:$PORT/index.html"; then (python3 -m http.server "$PORT" >/dev/null 2>&1 &); sleep 1.5; fi
rm -f /tmp/gate_*.json
for w in ${WORLDS:-murim xian mw soul beast sky}; do
  BOT_URL="http://localhost:$PORT/index.html" timeout $(( ${SEC:-60} + 90 )) python3 tools/bot/play.py "$w" "${SEC:-60}" "/tmp/gate_$w.json" >/dev/null 2>&1 || echo "⚠️ บอตโลก $w ไม่จบปกติ"
done
echo "== มินิเกม: ปุ่มกดถึงจริง (tools/bot/mgcheck.py)"
BOT_URL="http://localhost:$PORT/index.html" python3 tools/bot/mgcheck.py murim sky fog mw 2>&1 | grep -v agent-proxy || MGFAIL=1
node tools/gate-sum.mjs /tmp/gate_*.json && [ -z "${MGFAIL:-}" ]
