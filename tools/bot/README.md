# 🤖 บอตเล่นจริง (tools/bot/play.py)

เปิดเกมในเบราว์เซอร์ชั่วคราว ปล่อยเวลาเดินด้วยนาฬิกาจริงของเกม แล้วกดปุ่มแบบผู้เล่น (คลิกจริง ผ่านประตูกันเลือกแทน)
ใช้เช็กก่อนขึ้นเว็บว่ามี ❌ ข้อผิดพลาด JS · ⏸ ปีไม่เดิน · 🔁 เหตุการณ์วนซ้ำ ในโลกไหนบ้าง

```
pip install playwright && playwright install chromium   # ครั้งแรก
python3 -m http.server 8765                             # ที่ root ของ repo (อีกหน้าต่าง)
python3 tools/bot/play.py murim 180                     # โลก วินาที [ไฟล์ผล]
```
โลก: murim xian mw soul loop beast sky fog hell short junk · ผลอยู่ที่ /tmp/bot_<โลก>.json (+ ภาพหน้าจอตอนค้าง)

อ่านผล
- `errors` ข้อผิดพลาด JS (นับซ้ำ) · `BLOCKED-CLICK` = มีอะไรบังปุ่มที่ผู้เล่นต้องกด
- `stucks` `year-stuck` อายุไม่ขยับ 12 วิ (ดู state: mk หน้าต่าง · cur ตัวเลือก · acc นาฬิกา · rdU โหมดอ่าน)
  หน้าต่างมินิเกม/ดวล (duel play c2mg mhmg qigame mg2 chmg skymg fogmg mgx hrtOv) บอตเล่นไม่เป็น — ค้างตรงนั้นไม่ใช่บั๊ก
- `repeats` ตัวเลือกที่ขึ้น >2 ครั้งในชีวิตเดียว
ไม่แตะเซฟจริง: ใช้โปรไฟล์เบราว์เซอร์ใหม่ทุกครั้ง
