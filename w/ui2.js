// =====================================================================
// ui2.js — 🧩 หน้าจอตอนเล่นแบบจัดผังใหม่ (เปิดเป็นค่าเริ่มต้น · กลับแบบเดิม: เมนู ☰ ปุ่ม "หน้าจอแบบเดิม" / ?ui2=0 · murim_ui2='0')
//   เปลี่ยนแค่ "ผัง" ไม่เปลี่ยนธีม/ฟอนต์/อีโมจิ: ขอบเท่ากันทุกชิ้น · แถบหัวเรียบ (ซ่อนแถวจิปาถะ) · ป้ายฉากคงไว้ในภาพ (ฉากติดบนจอ ย้ายลงไปจะทับบันทึก)
//   · บันทึกชีวิตอีโมจิตรงคอลัมน์ ระดับข้อความ 3 ชั้น · แถบล่าง 7 ปุ่มคงเดิม (บอสสั่ง) · ไม่แตะจอคอม 3 คอลัมน์/แนวนอน
//   CSS ทั้งหมดอยู่ใต้ html body.ui2.ui2.ui2:not(.desk):not(.mLand) · ปิดสวิตช์ = กลับหน้าเดิมทันที
// =====================================================================
(function(){try{
const on=()=>{try{if(/[?&]ui2=1/.test(location.search))localStorage.removeItem('murim_ui2');if(/[?&]ui2=0/.test(location.search))localStorage.setItem('murim_ui2','0');return localStorage.getItem('murim_ui2')!=='0'}catch(e){return true}};
const css=`
html body.ui2{--u2x:8px;--u2g:10px}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top{margin:8px var(--u2x) 0!important;width:auto!important;padding:10px 12px!important;border-radius:14px!important}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top #gMini{display:none!important}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top .info{display:grid!important;grid-template-columns:minmax(0,1fr);row-gap:1px;align-items:center}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top .info>#gName{grid-column:1/-1;font-size:15px!important;line-height:1.3!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top .info>#gRealm{grid-column:1/-1;font-size:12.5px!important;line-height:1.35!important;opacity:.85}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top .info>.t2Row:not([hidden]){display:grid!important;grid-template-columns:3.2em minmax(0,1fr) auto;grid-template-areas:'k b v';gap:0 8px;align-items:center;margin:3px 0 0!important;font-size:12px!important;width:auto!important}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top .info>.t2Row[hidden]{display:none!important}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top .info>.t2Row .t2K{grid-area:k}html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top .info>.t2Row .t2V{grid-area:v;text-align:right}html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top .info>.t2Row .t2Slot{grid-area:b;width:100%!important;display:block!important}html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top .info>.t2Row .t2Slot>*{width:100%!important;display:block!important;height:5px!important}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top .info>.t2Row .t2K,html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>.box.top .info>.t2Row .t2V{font-size:12px!important;opacity:.9}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game>#feed{margin:var(--u2g) var(--u2x) 0!important;width:auto!important;padding:0 2px!important}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.yr{display:flex!important;align-items:center;gap:8px;margin:14px 0 4px!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;justify-content:flex-start!important}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.yr>span{background:none!important;border:0!important;padding:0!important;font-size:13px!important;color:#e9dcff!important;box-shadow:none!important}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.yr::after{content:'';flex:1;height:1px;background:#ffffff1f}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.bub,html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.quiet{position:relative;padding:3px 0 3px 24px!important;margin:0!important;max-width:none!important;background:none!important;border:0!important;box-shadow:none!important;font-size:14px;line-height:1.55}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.bub>.pxi:first-child,html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.quiet>.pxi:first-child{position:absolute!important;left:0!important;top:5px!important}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.bub.sum,html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.quiet{font-size:12.5px!important;opacity:.62}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.bub.epic,html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.bub.u2k{margin:4px 0!important;padding:8px 10px 8px 34px!important;background:#2a2340!important;border-left:3px solid #c39bff!important;border-radius:0 10px 10px 0!important;opacity:1}
html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.bub.epic>.pxi:first-child,html body.ui2.ui2.ui2:not(.desk):not(.mLand) #game #feed>.bub.u2k>.pxi:first-child{left:10px!important;top:10px!important}
`;
function apply(){const v=on();document.body.classList.toggle('ui2',v);if(v&&!document.getElementById('ui2Css')){const s=document.createElement('style');s.id='ui2Css';s.textContent=css;document.head.appendChild(s)}}
window._ui2={set(v){try{v?localStorage.removeItem('murim_ui2'):localStorage.setItem('murim_ui2','0')}catch(e){}apply()},on};
if(document.body)apply();else document.addEventListener('DOMContentLoaded',apply);
try{H.on('menu','ui2',m=>{try{const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('.u2MB'))return;const b=document.createElement('button');b.type='button';b.className='opt u2MB';const v=on();b.innerHTML=v?'🧩 หน้าจอแบบเดิม<small>กลับไปผังก่อนปรับ</small>':'🧩 หน้าจอแบบใหม่<small>ผังเรียบ อ่านง่าย</small>';b.onclick=()=>{window._ui2.set(!on());try{closeM()}catch(e){}try{toast(on()?'🧩 ใช้หน้าจอแบบใหม่แล้ว':'🧩 กลับเป็นหน้าจอแบบเดิมแล้ว')}catch(e){}};g.appendChild(b)}catch(e){}})}catch(e){}
}catch(e){console.error('ui2',e)}})();
if(typeof wReady==='function')wReady('ui2');
