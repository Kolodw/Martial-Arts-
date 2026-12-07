// ============================================================
// /w/uitone.js 🎨 เก็บงาน UI ให้โทนเดียวกัน (BLOCK 377) — CSS ล้วน ไม่แตะระบบเกม/เซฟ
//  1) ปุ่มลอย ✕ / ⬆ (#mFloat) ของหน้าต่างที่ไม่มีปุ่มปิดในตัว: เดิมเป็นกล่องทองทึบ ต่างจาก ✕ ในหัวหน้าต่างอื่น
//     → ใช้สีพื้นหน้าต่าง + ตัว ✕ สีเดียวกับ .xbtn (มีพื้นทึบเล็กน้อยเพราะลอยทับเนื้อหาตอนเลื่อน)
//  2) 🥋 เลือกสิ่งที่จะทุ่มเท (mfoc): หัวข้อรองโดนปุ่ม ✕ ลอยทับบนมือถือ · คอมกว้าง 880px ทั้งที่มีปุ่มแค่ 4 อัน
//  3) 🎁 ของขวัญล็อกอิน (lgin): กล่องคำพูด/ช่องรางวัลเป็นพื้นขาว (ออกแบบไว้ตอนธีมสว่าง) → พื้นเข้ม+ขอบทอง
//     · คอมจำกัดความกว้าง · แสงวิ่งบนช่องใหญ่ใช้ transform แทน left (เดิมคำนวณเลย์เอาต์ทุกเฟรม)
//  4) สีปุ่มที่ถูกเลือก = ทอง ทั้งเกม (บอสเลือก 7 ธ.ค. 2026): แถวฝึกในหน้าต่าง · แท็บของขวัญล็อกอิน · ตัวเลือกออโต้
//     มุม = มน ทั้งเกม: กรอบพิกเซลของ #wPick/#tGo (home2.js) และกระดาน #bdT/#bdS (board.js) แก้ที่ไฟล์ต้นทางแล้ว
// ============================================================
try{(()=>{
if(window._uitone)return;window._uitone=1;
const st=document.createElement('style');st.id='uitoneCss';st.textContent=`
html body #mFloat{filter:none}
html body #mFloat button.mfx,html body #mFloat button.mfup{background:rgba(26,23,38,.94)!important;color:#c9c0da!important;border:1px solid rgba(255,255,255,.1)!important;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,.35);font-size:15px;font-weight:700}
html body #mFloat button.mfx:hover,html body #mFloat button.mfup:hover{color:#fff!important;border-color:rgba(255,255,255,.22)!important}
html body #mFloat button:focus-visible{outline:2px solid #f2c14e;outline-offset:2px}
#modal[data-k="mfoc"] .mShT{padding-right:46px;flex-wrap:wrap}
#modal[data-k="mfoc"] .mShT small{display:block;flex-basis:100%;margin:2px 0 0!important}
html body.desk #mask #modal.dkM[data-k="mfoc"],body.desk #modal[data-k="mfoc"]{width:min(560px,calc(100vw - 32px))!important;max-width:560px!important}
html body.desk #mask #modal.dkM[data-k="lgin"],body.desk #modal[data-k="lgin"]{width:min(600px,calc(100vw - 32px))!important;max-width:600px!important}
body.dark .lgBub{background:#241f33;color:#efe6d4;border-color:#8a6a34}
body.dark .lgBub:before{border-right-color:#8a6a34}
body.dark .lgBub b{color:#ffb4a2}
body.dark .lgD.now{background:#3a2e18;color:#ffe2a8;border-color:#e8b54a}
body.dark .lgD.big{background:linear-gradient(135deg,#3a2e18,#5a4320);color:#ffe2a8;border-color:#c88a1a}
body.dark .lgD.got:after{background:rgba(20,16,30,.62);color:#6fd08a}
body.dark .lgRw{background:#241f33;color:#ffe2a8}
.lgD.big:before{left:0!important;transform:translateX(-160%) skewX(-20deg);animation:uiLgShine 2.8s ease-in-out infinite!important}
@keyframes uiLgShine{0%{transform:translateX(-160%) skewX(-20deg)}60%,100%{transform:translateX(330%) skewX(-20deg)}}
html body #modal #focus .fc.on,html body #modal[data-k="mfoc"] .fc.on{background:linear-gradient(180deg,#f4cc6e,#f2c14e)!important;color:#12100d!important;border-color:#f2c14e!important;box-shadow:0 2px 10px rgba(242,193,78,.4)!important}
body.dark .lgTabs span.on{background:#f2c14e;color:#12100d;border-color:#b8892e}
html body #modal[data-k="faask"] .faRow .pbtn{background:linear-gradient(180deg,#f4cc6e,#f2c14e)!important;color:#12100d!important;border-color:#f2c14e!important;box-shadow:0 2px 10px rgba(242,193,78,.35)!important;text-shadow:none!important}
html body #modal[data-k="faask"] .faRow .pbtn small{color:#3a2a08!important;opacity:.85}
@media (prefers-reduced-motion:reduce){.lgD.big:before{animation:none!important;opacity:0}}`;
document.head.appendChild(st);
})()}catch(e){console.error('uitone',e)}
try{wReady('uitone')}catch(e){}
