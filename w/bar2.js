// ============================================================
// /w/bar2.js ⏯️ แถบล่างในเกม แบบ ข (บอสเลือก 9 ธ.ค. · ร่างในแคนวาส "แถบล่างในเกม") · BLOCK 401
//  1) ปุ่มหยุด/เล่นต่อ (#pauseBtn) อยู่กึ่งกลางแถบเสมอ ไม่ว่ามีปุ่มกี่ปุ่ม: .crow เป็น grid
//     ฝั่งซ้าย L ปุ่ม แต่ละช่องกว้าง R ส่วน · ฝั่งขวา R ปุ่ม แต่ละช่องกว้าง L ส่วน → สองฝั่งกว้างเท่ากัน
//     คำนวณใหม่เฉพาะตอนปุ่มโผล่/หาย (MutationObserver) · เช็คค่าก่อนเขียน
//  2) ตัดปุ่ม ⏭ แสดงหมด (#skipBtn) ออกจากแถบ → ป้าย 📖 กำลังอ่าน (#rdChip ของ app.js) ย้ายมาเกาะขอบบนแถบ
//     แทนแถว "เปิดแผงโฟกัส" ชั่วคราว (body.b2rd) · ไม่ลอยทับบันทึก/ปุ่มอีก · แตะ = ไปต่อเหมือนเดิม
//  3) ปุ่มหยุดสีทอง · ป้ายใต้ปุ่มน้ำหนักเท่ากัน · ออโต้ที่เปิดอยู่ = สีทอง
//  ปิด: LS murim_bar2Off=1
// ============================================================
(function(){try{
if(window._bar2)return;
const D=document;let off=false;try{off=!!JSON.parse(localStorage.getItem('murim_bar2Off')||'0')}catch(e){}
if(off){window._bar2={off:1};try{wReady('bar2')}catch(e){}return}
D.body.classList.add('bar2');
const st=D.createElement('style');st.id='bar2Css';st.textContent=`
body.bar2 #game .ctrl .crow{display:grid!important;align-items:center;justify-items:center;column-gap:0}
/* ปุ่มข้ามโลก (⚡ เหาะสู่โลกเซียน/ขึ้นสู่โลกเทพ · 🔒 โลกเทพ · ⚡ ทะลวงขั้น) เคยเบียดมุมซ้ายบนชิดขอบแถบ (บอส: "อยู่ที่แปลกๆ") → กึ่งกลางแถว มีระยะจากขอบบน */
html body.bar2 #game .ctrl .onrow.hasasc{justify-content:safe center!important;padding:10px 6px 14px!important}
html body.bar2 #game .ctrl .onrow.hasasc>#ascPill{min-height:38px!important;padding:0 18px!important;font-size:14px!important}
body.bar2 #game .ctrl .crow>button{width:100%!important;max-width:64px;min-width:0!important}
body.bar2 #game .ctrl .crow>#pauseBtn{max-width:none;width:66px!important;justify-self:center}
html body.bar2 #game #skipBtn#skipBtn{display:none!important}
body.bar2 #game #pauseBtn#pauseBtn{background:linear-gradient(180deg,#f0c56c,#d39a3c)!important;color:#1a1408!important;border-color:#0d0b08!important}
body.bar2 #game #pauseBtn#pauseBtn *{color:#1a1408!important}
body.bar2 #game .ctrl .crow>button:not(#pauseBtn){font-weight:400!important}
body.bar2 #game .ctrl .crow>#autoBtn.on{color:#f3c878!important}
body.bar2 #game .ctrl>#rdChip,body.bar2 #game .ctrl #rdChip{position:static!important;left:auto!important;bottom:auto!important;transform:none!important;display:flex!important;align-items:center;justify-content:center;width:100%!important;box-sizing:border-box;min-height:36px;margin:0 0 12px!important;border-radius:14px!important;z-index:auto!important}
body.bar2.b2rd #game #ctlTog{display:none!important}
@media (prefers-reduced-motion:no-preference){body.bar2 #game .ctrl #rdChip{animation:b2rdIn var(--tx-s,120ms) var(--tx-ez,ease) both}}
/* รอบ 2 (บอส 9 ธ.ค. แคปจอ): ป้ายใต้ปุ่มสีเดียวกันหมด · ปุ่มเปิดอยู่ = ทอง · ปุ่มหยุดขอบบาง โผล่พ้นกรอบน้อยลง · โหมดเต็ม+ย่อแผงโฟกัส = โชว์ปุ่ม 🎯 ฝึก แทนแท็บ "เปิดแผงโฟกัส" ที่ลอยทับปุ่มหยุด */
html body.bar2 #game .ctrl .crow>button:not(#pauseBtn):not(#b2x):not(#b2y) .cbL{font-weight:400!important;color:#a8a0bc!important}
html body.bar2 #game .ctrl .crow>button:not(#pauseBtn):not(#b2x):not(#b2y).on .cbL{color:#f3c878!important}
html body.bar2 #game .ctrl .crow>#spdBtn{color:#c9c0da!important}
html body.bar2 #game #pauseBtn#pauseBtn{border-width:2px!important;transform:translateY(-8px)!important}
html body.bar2 #game #pauseBtn#pauseBtn:active{transform:translateY(-8px) scale(.96)!important}
html body.bar2.mUI.mF.ctlMin #game #mFoc#mFoc{display:flex!important}
html body.bar2.mUI.mF.ctlMin #game #ctlTog#ctlTog{display:none!important}
html body.bar2 #game #ctlTog#ctlTog{max-width:calc(50% - 46px)!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}
@keyframes b2rdIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}`;D.head.appendChild(st);
const vis=b=>{const s=getComputedStyle(b);return s.display!=='none'&&s.position!=='absolute'&&s.position!=='fixed'&&b.tagName==='BUTTON'};
function sync(){const row=D.querySelector('#game .ctrl .crow'),pb=row&&row.querySelector(':scope > #pauseBtn');if(!row||!pb)return;
 const items=[...row.children].filter(vis);const ord=b=>(parseFloat(getComputedStyle(b).order)||0)*1000+[...row.children].indexOf(b);
 items.sort((a,b)=>ord(a)-ord(b));const i=items.indexOf(pb);if(i<0)return;const L=i,R=items.length-i-1,M=Math.max(L,R,1);
 // ทุกปุ่มช่องกว้างเท่ากัน (1fr) · ฝั่งที่ปุ่มน้อยกว่าเติมช่องว่างครึ่งๆ ซ้ายขวา → ระยะห่างเท่ากันทั้งแถบ ไม่ใช่ฝั่งหนึ่งห่าง อีกฝั่งเบียด
 const sp=n=>n>0?`minmax(0, ${n/2}fr) `:'';const side=n=>`${sp(M-n)}${n?`repeat(${n}, minmax(0, 1fr)) `:''}${sp(M-n)}`;
 const cols=(side(L)+'auto '+side(R)).replace(/\s+/g,' ').trim();
 if(row.style.gridTemplateColumns!==cols)row.style.gridTemplateColumns=cols;
 // ปุ่มต้องอยู่ช่องตามลำดับที่เห็นจริง (บางปุ่มตั้ง order ไว้) · ข้ามช่องว่าง
 const offL=M>L?1:0,offR=M>R?1:0;
 items.forEach((b,k)=>{const c=k<L?k+1+offL:k===L?L+offL*2+1:k+1+offL*2+offR;const v=String(c);if(b.style.gridColumn!==v)b.style.gridColumn=v;if(b.style.gridRow!=='1')b.style.gridRow='1'})}
let qd=0;const q=()=>{if(qd)return;qd=1;setTimeout(()=>{qd=0;try{sync()}catch(e){}},60)};
// ป้ายกำลังอ่าน: app.js สร้างที่ body → ย้ายมาเกาะบนแถบ
function chip(){const c=D.getElementById('rdChip'),ctrl=D.querySelector('#game .ctrl'),row=ctrl&&ctrl.querySelector(':scope > .crow');
 const on=!!(c&&ctrl&&row);if(on&&c.parentElement!==ctrl)ctrl.insertBefore(c,row);if(D.body.classList.contains('b2rd')!==on)D.body.classList.toggle('b2rd',on)}
new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList'&&(m.target===D.body||[...m.addedNodes,...m.removedNodes].some(n=>n.id==='rdChip'))){chip();break}}}).observe(D.body,{childList:true});
const hook=()=>{const ctrl=D.querySelector('#game .ctrl');if(!ctrl)return setTimeout(hook,800);
 // สนใจเฉพาะปุ่มในแถบโผล่/หาย (ไม่ใช่แถบเวลาในปุ่มหยุดที่ขยับทุกเฟรม)
 new MutationObserver(ms=>{let hit=0;for(const m of ms){const t=m.target;if(m.type==='childList'||(t.parentElement&&t.parentElement.classList&&t.parentElement.classList.contains('crow'))||t.classList&&t.classList.contains('crow')){hit=1;break}}if(hit){chip();q()}}).observe(ctrl,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class','hidden']});sync();chip()};
hook();addEventListener('resize',q);try{H.on('life','bar2',q)}catch(e){}
window._bar2={sync,chip};
}catch(e){console.error('bar2.js',e)}})();
try{wReady('bar2')}catch(e){}
