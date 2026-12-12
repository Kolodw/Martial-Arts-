#!/usr/bin/env bash
# ✅ ด่านตรวจเต็มก่อนขึ้นเว็บ (แผนอัปเกรดขั้น 0): ตรวจโค้ด + บอตเล่นจริงทุกโลก
# ใช้:  bash tools/gate.sh              (ค่าเริ่มต้น 6 โลก โลกละ 60 วิ · พร้อมกัน 2 โลก ≈ 5 นาที + มินิเกมพร้อมกันทุกโลก ≈ 4 นาที)
#       MG=0 bash tools/gate.sh       (ข้ามเช็คมินิเกม · ใช้ตอนไม่ได้แตะมินิเกม)
#       BEAT=0 bash tools/gate.sh     (ข้ามตัววัดความรัวที่ ×1 · tools/bot/beat.py)
#       MID=60 bash tools/gate.sh     (วัดความรัวกลางเกมที่อายุ 60 · ค่าเริ่ม 40 · MID=0 ข้าม)
#       BEATW="murim xian soul loop beast sky mw fog fan hell short junk" bash tools/gate.sh  (วัดความรัวครบทุกโลก/โหมด)
#       SEC=30 WORLDS="murim sky" PAR=2 bash tools/gate.sh
# ผ่าน = ไม่มีข้อผิดพลาด JS · ไม่มีปีค้าง (ยกเว้นค้างในมินิเกมที่บอตเล่นไม่เป็น) · โค้ดผ่าน tools/check.mjs
set -u; cd "$(dirname "$0")/.."
node tools/check.mjs || exit 1
PORT=${PORT:-8765}
if ! curl -s -o /dev/null "http://localhost:$PORT/index.html"; then (python3 -m http.server "$PORT" >/dev/null 2>&1 &); sleep 1.5; fi
rm -f /tmp/gate_*.json
# รันพร้อมกันทีละ PAR โลก (ค่าเริ่มต้น 2 · มากกว่านี้เครื่องแย่งกันจนบอตกดพลาดเอง · PAR=1 = ทีละโลก)
n=0
for w in ${WORLDS:-murim xian mw soul beast sky}; do
  ( BOT_URL="http://localhost:$PORT/index.html" timeout $(( ${SEC:-60} + 90 )) python3 tools/bot/play.py "$w" "${SEC:-60}" "/tmp/gate_$w.json" >/dev/null 2>&1 || echo "⚠️ บอตโลก $w ไม่จบปกติ" ) &
  n=$((n+1)); if [ $((n % ${PAR:-2})) -eq 0 ]; then wait; fi
done
wait
# มินิเกม: แยกโลกละโปรเซสรันพร้อมกัน (ส่วนใหญ่เป็นเวลารอ · เดิมรันต่อกันทีละโลก ~8–10 นาที) · MG=0 = ข้าม (เช่นแก้แค่ข้อความ)
if [ "${MG:-1}" != "0" ]; then
  echo "== มินิเกม: ปุ่มกดถึงจริง (tools/bot/mgcheck.py · พร้อมกันทุกโลก)"
  for w in ${MGW:-murim sky fog mw}; do ( BOT_URL="http://localhost:$PORT/index.html" timeout 420 python3 tools/bot/mgcheck.py "$w" > "/tmp/gate_mg_$w.txt" 2>&1 || echo "FAIL" >> "/tmp/gate_mg_$w.txt" ) & done
  wait
  for w in ${MGW:-murim sky fog mw}; do grep -v agent-proxy "/tmp/gate_mg_$w.txt" | tail -2; grep -q "FAIL\|Traceback\|ถูกทับ [1-9]\|error [1-9]" "/tmp/gate_mg_$w.txt" && MGFAIL=1; done
fi
# บอตโลกไหนไม่มีไฟล์ผล (หมดเวลา/พัง) = ไม่ผ่าน (เดิมหายเงียบ สรุปขึ้น ✅ ทั้งที่ไม่ได้เล่นโลกนั้น)
for w in ${WORLDS:-murim xian mw soul beast sky}; do [ -f "/tmp/gate_$w.json" ] || { echo "❌ $w ไม่มีผลบอต (หมดเวลา/เปิดเกมไม่ขึ้น) · รันซ้ำ: WORLDS=$w bash tools/gate.sh"; BOTMISS=1; }; done
# 🌬️ ความรัวที่ ×1 (tools/bot/beat.py · ผู้เล่นรีวิวว่าตัวเลือกเด้งรัวจนเลิกเล่น) · BEAT=0 ข้าม
if [ "${BEAT:-1}" != "0" ]; then
  echo "== ความรัวที่ ×1 (หน้าต่างตัวเลือกต้องเว้นช่วง ≥1 วิ · ≤10 ครั้ง/นาที)"
  bn=0;for w in ${BEATW:-murim mw sky beast}; do ( BOT_URL="http://localhost:$PORT/index.html" timeout 200 python3 tools/bot/beat.py "$w" "${BEATSEC:-60}" "/tmp/beat_$w.json" > "/tmp/gate_beat_$w.txt" 2>&1 || echo "FAIL" >> "/tmp/gate_beat_$w.txt" ) & bn=$((bn+1)); if [ $((bn % 2)) -eq 0 ]; then wait; fi; done
  wait
  for w in ${BEATW:-murim mw sky beast}; do grep -v agent-proxy "/tmp/gate_beat_$w.txt" | grep -v "^FAIL$" | tail -1; grep -q "FAIL\|Traceback" "/tmp/gate_beat_$w.txt" && BEATFAIL=1; done
fi
# ⏩ กลางเกม: ข้ามปีเร็วไปอายุ ${MID:-40} (tools/bot/jump.py · ใช้ admSkip แบบปุ่มแอดมิน) แล้ววัดความรัวต่อ · ต้นเกมผ่านแต่กลางเกมเคยเด้ง 12 ครั้ง/นาที · MID=0 ข้าม
if [ "${MID:-40}" != "0" ] && [ "${BEAT:-1}" != "0" ]; then
  echo "== กลางเกม (ข้ามไปอายุ ${MID:-40} แล้ววัดความรัว)"
  bn=0;for w in ${MIDW:-murim mw sky beast}; do ( JUMP=${MID:-40} BOT_URL="http://localhost:$PORT/index.html" timeout 300 python3 tools/bot/beat.py "$w" "${BEATSEC:-60}" "/tmp/beatm_$w.json" > "/tmp/gate_beatm_$w.txt" 2>&1 || echo "FAIL" >> "/tmp/gate_beatm_$w.txt" ) & bn=$((bn+1)); if [ $((bn % 2)) -eq 0 ]; then wait; fi; done
  wait
  for w in ${MIDW:-murim mw sky beast}; do grep -v agent-proxy "/tmp/gate_beatm_$w.txt" | grep -v "^FAIL$" | tail -1; grep -q "FAIL\|Traceback" "/tmp/gate_beatm_$w.txt" && BEATFAIL=1; done
fi
node tools/gate-sum.mjs /tmp/gate_*.json && [ -z "${MGFAIL:-}" ] && [ -z "${BEATFAIL:-}" ] && [ -z "${BOTMISS:-}" ]
