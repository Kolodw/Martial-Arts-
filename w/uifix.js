// ============================================================
// /w/uifix.js 🩹 แก้จากการตรวจ UI (tools/ui/audit.py · มาตรฐาน .claude/skills/better-*) — CSS อย่างเดียว ไม่แตะธีม/ฟอนต์
//  · ตัวหนังสือฟังก์ชันบนมือถือไม่ต่ำกว่า 11px (แถบล่างหน้าแรก · ค่าชีวิต/ทะลวงบนหัว · ป้ายการ์ดโลก) · ป้ายใต้ปุ่มควบคุม 10→10.5px ใน w/one.js (11px แล้วชื่อปุ่มถูกตัด)
//  · ป้าย "🆕 ยังไม่เคยลอง" บนการ์ดโลก: คอนทราสต์ 3.1:1 → 4.6:1
//  · วงโฟกัสคีย์บอร์ดที่มองเห็นได้ (เดิมกลืนกับพื้น 1.0:1) — แสดงเฉพาะตอนใช้คีย์บอร์ด (:focus-visible) ไม่กระทบการแตะ
// ============================================================
try{(()=>{const st=document.createElement('style');st.id='uifixCss';st.textContent=`
@media (max-width:699px){
 #tDock .nav button{font-size:11px!important}
 #game .box .info .t2K,#game .box .info .t2V{font-size:11px!important}
 html body #game .box #gRealm small,html body #game .box #gAge small{font-size:11px!important}
 #wPick .wpS .wc .tg span:not(.nw){font-size:11px!important}
 html body #tTopS{font-size:11px!important}
}
#wPick .wc .tg .nw{background:#c81d3f!important;border-color:#ff8aa0!important}
:is(button,a,[role=button],[onclick],input,select,textarea,summary):focus-visible{outline:2px solid #ffd36a!important;outline-offset:2px!important;box-shadow:0 0 0 4px #1a1230!important}
`;document.head.appendChild(st)})()}catch(e){console.error('uifix',e)}
try{wReady('uifix')}catch(e){}
