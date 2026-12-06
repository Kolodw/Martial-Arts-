# กติกาโค้ดเกม 1 ใน นวนิยาย (ทุกเซสชันอ่านก่อนแก้)

เจ้าของ: บอส · ตอบเป็นภาษาไทย · แผนอัปเกรดอยู่ที่ `docs/rework-plan.md`

## ก่อน push ทุกครั้ง
1. `git commit` ก่อน แล้วค่อย `git pull --rebase` (อย่าดึงตอนมีงานค้างไม่ commit → ชนแบบ autostash)
2. `node tools/check.mjs` ต้องขึ้น ✅ ผ่าน (ไวยากรณ์ · เครื่องหมายชนกันของ git · ตัวห่อฟังก์ชันกลาง · เลข BLOCK ซ้ำ)
3. แก้ระบบที่กระทบการเดินปี/ตัวเลือก/หน้าจอหลัก → รัน `bash tools/gate.sh` (บอตเล่นจริง 6 โลก) ต้องผ่าน
4. ห้ามแตะ CHANGELOG / บันทึกอัปเดต จนกว่าบอสจะสั่ง

## ห้ามห่อฟังก์ชันกลางเพิ่ม (เครื่องตรวจจะไม่ให้ผ่าน)
`passYear render openMenu startLife endGame choice choiceRun addFeed log modal closeM checkDeath mwYear randomEvent loadGame saveGame`
ใช้จุดเกาะกลาง `H` (BLOCK 334) แทน:
```js
H.on('year','ชื่อระบบ',S=>{ ... })             // จบปี (มีชีวิตอยู่)
H.on('life','ชื่อระบบ',S=>{ ... })             // เริ่มชีวิตใหม่
H.on('death','ชื่อระบบ',S=>{ ... })            // ชีวิตจบ
H.on('picked','ชื่อระบบ',({title,opt,i})=>{})  // ผู้เล่นเลือกตัวเลือกแล้ว
H.filter('choice','ชื่อระบบ',a=>a)             // แก้ {title,text,opts} ก่อนแสดง
H.filter('feed','ชื่อระบบ',a=>a)               // แก้ {type,html,cls} ก่อนลงบันทึก · คืน null = ไม่ลง
H.on('menu','ชื่อระบบ',m=>{ ... })             // เปิดเมนู ☰ ในเกม (m = #modal · เติมปุ่มลง .mgrid ได้ · ยิงก่อน mnu2 เก็บปุ่ม)
```
ทุกตัวรันใน try/catch แยกกัน · `H.list()` ดูว่ามีใครเกาะอยู่ · `H.off('ชื่อ')` ปิดชั่วคราวตอนหาบั๊ก
ต้องการจุดเกาะใหม่ (เช่น render) → เพิ่ม emit ใน BLOCK 334 ที่เดียว แล้วอัปเดตไฟล์นี้

## วางโค้ดที่ไหน
- ระบบใหม่/โลกใหม่ → ไฟล์ใหม่ใน `w/` (โหลดด้วย wLoad/wNeed · จบไฟล์ด้วย `wReady('ชื่อ')`) และเพิ่มบรรทัดใน `w/README.md`
- app.js เพิ่มได้แค่ "ทางเข้า" สั้นๆ · ขอเลข BLOCK ถัดไปด้วย `node tools/check.mjs --next`
- **เหตุการณ์ใหม่ทุกเรื่อง** เขียนเป็นข้อมูลใน `w/evp-<ชุด>.js` ด้วย `EVD.pack(...)` (รูปแบบอยู่หัวไฟล์ `w/evd.js` · ชุดใหม่ต้องเพิ่มชื่อใน FILES ของ evd.js) · เส้นเรื่องยาวหลายตอนใช้ ARCS ใน `w/story.js`
- เก็บสถานะใน S ใช้ชื่อที่ไม่ซ้ำ (เช็ค `grep -o "S\.ชื่อ" app.js w/*.js` ก่อน) · เคยชนกันจริงมาแล้ว (S.fx / S.fq)
- ห้าม `requestAnimationFrame` วนทุกเฟรมถ้าไม่ได้วาดทุกเฟรมจริง → `setTimeout(()=>requestAnimationFrame(f),ms)` (เฟรมว่างทำให้แอนิเมชัน CSS ต้องคำนวณสไตล์ทั้งหน้าใหม่) · ชื่อ `@keyframes` ห้ามซ้ำกับของเดิม · เช็คค่าก่อนเขียน class/attribute/innerHTML ในตัววนเช็ค · ห้ามใช้ `[class*=...]` / `[class^=...]` ที่ตัวแม่ของตัวจับ (เช่น `.x[class*=a] > b`) → ทุกการเปลี่ยน class ทั้งเว็บต้องคำนวณสไตล์ใหม่ ใช้ class ตัวบ่งชี้แทน (ตัวอย่าง `.ccx`)

## ทดสอบ
- เซิร์ฟเวอร์ทดสอบ: `python3 -m http.server 8765` ที่ root
- บอต: `python3 tools/bot/play.py <โลก> <วินาที>` · รวมทุกโลก: `bash tools/gate.sh` · เล่นยาวหาบั๊กลึก: `SEC=150 bash tools/gate.sh` (ผลค้างมีป้าย 🔴 ค้างจริง / 🟡 บอตกดไม่ผ่าน / ⚪ อื่นๆ) · ตัวกันค้างกลาง `w/guard.js` (`_guard.log` ดูว่ากู้อะไรไป)
- เทสต์อัตโนมัติ (check.mjs เรียกให้): `node tools/test/ev.mjs -v` ตรวจเหตุการณ์ข้อมูลทุกชุด · `node tools/test/mk.mjs` ทดสอบ api ตลาด/error ด้วย redis ปลอม (`tools/test/fakeredis.mjs`) — เพิ่มเทสต์ api ใหม่ในไฟล์แบบเดียวกันได้
- gate เร็วขึ้น: มินิเกมเช็คพร้อมกันทุกโลก · `MG=0 bash tools/gate.sh` ข้ามมินิเกมเมื่อไม่ได้แตะ
- มินิเกมปุ่มถูกทับ/หลุดจอ: `python3 tools/bot/mgcheck.py murim sky` · CSS ชนข้ามโลก: `python3 tools/cssclash.py` (check.mjs เรียกให้แล้ว)
- CSS ของโลก/มินิเกมใหม่: ขึ้นต้นด้วยตัวจับของตัวเอง (`#modal[data-k="..."]`, `.skyW` ฯลฯ) อย่าใช้ `.class` เปล่าๆ
- ลดตัวห่อลงได้แล้ว → `node tools/check.mjs --baseline` เพื่อล็อกเพดานใหม่ (ห้ามใช้เพื่อ "เพิ่ม" เพดาน)
