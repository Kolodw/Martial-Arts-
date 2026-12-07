// ============================================================
// /w/uifix.js 🩹 แก้จากการตรวจ UI (tools/ui/audit.py · มาตรฐาน .claude/skills/better-*) — CSS อย่างเดียว ไม่แตะธีม/ฟอนต์
//  · ตัวหนังสือฟังก์ชันบนมือถือไม่ต่ำกว่า 11px (แถบล่างหน้าแรก · ค่าชีวิต/ทะลวงบนหัว · ป้ายการ์ดโลก) · ป้ายใต้ปุ่มควบคุม 10→10.5px ใน w/one.js (11px แล้วชื่อปุ่มถูกตัด)
//  · ป้าย "🆕 ยังไม่เคยลอง" บนการ์ดโลก: คอนทราสต์ 3.1:1 → 4.6:1
//  · ชุดค่ากลาง --ui-* : หน้าต่างมินิเกม/เกมกฎผี/หน้าสรุปชีวิต ใช้มุมโค้ง ขอบ พื้นปุ่ม และพื้นหลังชุดเดียวกับ #modal
//  · จอคอม: แผงซ้าย/ขวาตัวหนังสือ ≥12px ความเข้ม ≥0.85 · จุด "กดค้างได้" มุมปุ่มล่างหายไปเมื่อผู้เล่นรู้แล้ว (LS murim_lpKnown)
//  · วงโฟกัสคีย์บอร์ดที่มองเห็นได้ (เดิมกลืนกับพื้น 1.0:1) — แสดงเฉพาะตอนใช้คีย์บอร์ด (:focus-visible) ไม่กระทบการแตะ
// ============================================================
try{(()=>{const st=document.createElement('style');st.id='uifixCss';st.textContent=`
html:root body.desk #mask#mask#mask.on:has(>#modal[data-k="choice"]){align-items:center!important;padding-bottom:0!important;background:rgba(6,4,12,.5)!important}
/* หน้าต่างตัวเลือกเหตุการณ์บนมือถือ: การ์ดกลางจอ (เดิมเลื่อนขึ้นจากขอบล่าง) · บอสขอ ธ.ค. 2026 */
html:root body.mUI #mask#mask#mask.on:has(>#modal[data-k="choice"]){align-items:center!important;background:rgba(6,4,12,.55)!important;padding:14px 12px calc(14px + env(safe-area-inset-bottom))!important}
html:root body.mUI #mask#mask#mask.on>#modal#modal[data-k="choice"]{border-radius:22px!important;border-bottom:1px solid var(--line,#ffffff22)!important;max-height:84vh;max-height:84dvh;padding-bottom:18px!important;animation:uiChIn .22s cubic-bezier(.2,.8,.2,1)!important}
html:root body.mUI #mask#mask#mask.on>#modal#modal[data-k="choice"] .mGrab{display:none}
@keyframes uiChIn{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){html:root body.mUI #mask#mask#mask.on>#modal#modal[data-k="choice"]{animation:none!important}}
@media (max-width:699px){
 #tDock .nav button{font-size:11px!important}
 #game .box .info .t2K,#game .box .info .t2V{font-size:11px!important}
 html body #game .box #gRealm small,html body #game .box #gAge small{font-size:11px!important}
 #wPick .wpS .wc .tg span:not(.nw){font-size:11px!important}
 html body #tTopS{font-size:11px!important}
}
#wPick .wc .tg .nw{background:transparent!important;border:1px solid #ff8aa088!important;color:#ffc2cc!important;animation:none!important}
/* ===== ชุดค่ากลาง (หน้าต่าง/ปุ่มตัวเลือก ใช้ร่วมทุกระบบ ให้หน้าตาเป็นชุดเดียวกับ #modal) ===== */
:root{--ui-r:16px;--ui-r-sm:12px;--ui-bd:rgba(255,255,255,.12);--ui-fill:rgba(255,255,255,.03);--ui-ink:#f1e6d1;--ui-gold:#e0ad52;--ui-bg:linear-gradient(#2a2119,#1d1712 160px,#120e0b)}
html body #hrtOv{background:var(--ui-bg)!important;color:var(--ui-ink)!important}
html body #hrtOv .hO,html body #ghr .gO{border-radius:var(--ui-r)!important;border:1px solid var(--ui-bd)!important;background:var(--ui-fill)!important;font-size:15.5px!important}
html body #hrtOv .hO:hover,html body #ghr .gO:hover{border-color:color-mix(in srgb,var(--ui-gold) 55%,transparent)!important}
html body #hrtOv .w3q,html body #end.euOn .euBx{border-radius:var(--ui-r)!important}
html body #end.euOn .euBx{border-color:var(--ui-bd)!important;background:var(--ui-fill)!important}
/* ===== จอคอม: แผงซ้าย/ขวาอ่านง่ายขึ้น (เดิม 10–11px สีเทาจาง 0.6) ===== */
body.desk #deskL .dkt-l,body.desk #deskL .dk-age small,body.desk #deskL small,body.desk #deskL .tag,body.desk #deskL .tag2,body.desk #deskL .dk-chips span,body.desk #deskL .lg span,body.desk #deskL .arcs{font-size:12.5px!important;opacity:.9!important}
body.desk #deskL .dk-realm .rsub{font-size:12px!important}
body.desk #deskR .dk-bt small,body.desk #deskR .dk-qi small{font-size:12px!important;opacity:.85!important}
body.desk #deskR .dk-keys,body.desk #deskR .dk-keys b,body.desk #deskR a{opacity:.85!important;font-size:12px!important}
/* ===== จุดบอก "กดค้างได้" ที่มุมปุ่มล่าง: เลิกโชว์เมื่อผู้เล่นรู้แล้ว (เคยกดค้าง หรือเล่นมาแล้ว 3 ชีวิต) ===== */
body.lpKnown .crow :is(#pauseBtn,#bagBtn,#questBtn,#autoBtn,#skipBtn,#logBtn,#menuBtn,#spdBtn)::after{display:none!important}
:is(button,a,[role=button],[onclick],input,select,textarea,summary):focus-visible{outline:2px solid #ffd36a!important;outline-offset:2px!important;box-shadow:0 0 0 4px #1a1230!important}
`;document.head.appendChild(st)})()}catch(e){console.error('uifix',e)}
try{(()=>{const K='murim_lpKnown',on=()=>document.body.classList.add('lpKnown');let n=0;try{n=+localStorage.getItem(K)||0}catch(e){}if(n>=3)on();
 const bump=v=>{try{n=Math.max(n,v);localStorage.setItem(K,String(n))}catch(e){}if(n>=3)on()};
 let t=0;document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.crow button');if(!b)return;clearTimeout(t);t=setTimeout(()=>bump(3),480)},{passive:true});
 ['pointerup','pointercancel','pointerleave'].forEach(k=>document.addEventListener(k,()=>clearTimeout(t),{passive:true}));
 try{H.on('death','uifix-lp',()=>bump(n+1))}catch(e){}})()}catch(e){}
try{wReady('uifix')}catch(e){}
