#!/usr/bin/env bash
# ตรวจก่อน push:  bash tools/check.sh        (เร็ว ~10 วิ: ไวยากรณ์ + CSS ชนกัน)
#                 bash tools/check.sh full   (+ เปิดมินิเกมทุกแบบเช็คปุ่มถูกทับ + บอตเล่นจริง 60 วิ/โลก)
set -u
cd "$(dirname "$0")/.."
fail=0
echo "== 1) ไวยากรณ์ JS"
for f in app.js sw.js w/*.js; do
  node -e "new Function(require('fs').readFileSync('$f','utf8'))" 2>/dev/null || { echo "  ✗ $f"; fail=1; }
done
[ $fail = 0 ] && echo "  ✓ ทุกไฟล์"
echo "== 2) CSS ชนกันข้ามโลก"
python3 tools/cssclash.py --strict | tail -15 || fail=1
if [ "${1:-}" = "full" ]; then
  pgrep -f "http.server 8765" >/dev/null || { python3 -m http.server 8765 >/dev/null 2>&1 & sleep 1; }
  echo "== 3) มินิเกม: ปุ่มกดถึงจริง"
  python3 tools/bot/mgcheck.py murim sky fog mw 2>&1 | grep -v "agent-proxy" || fail=1
  echo "== 4) บอตเล่นจริง 60 วิ/โลก"
  for w in murim xian sky fog mw beast hell; do
    python3 tools/bot/play.py "$w" 60 "/tmp/chk_$w.json" 2>&1 | grep -v "agent-proxy" | tail -1 &
  done; wait
  python3 - <<'E' || fail=1
import json,glob,sys
bad=0
for f in sorted(glob.glob('/tmp/chk_*.json')):
  r=json.load(open(f));e=[x for x in r['errors'] if not x[0].startswith('BOT ')]
  if e: bad=1;print('  ✗',r['world'],e[:3])
sys.exit(bad)
E
fi
[ $fail = 0 ] && echo "✓ ผ่าน" || { echo "✗ ไม่ผ่าน — อย่าเพิ่ง push"; exit 1; }
