// 📱 หน้าจอเดียวทุกโลก (แผน 2.0 ขั้น 1.5) — ทำงานกับ body.cln (หน้าจอแบบโล่ง · เปิดถาวร ตั้งแต่ 5 ธ.ค. 2026 ไม่มีแบบเดิมให้สลับแล้ว)
// (ลำดับ 11+ ให้อยู่หลังตัวขึ้นบรรทัด .crBr order:5 ของ late.js)
// 1) แถบล่างเรียงเหมือนกันทุกโลก: กระเป๋า · เควส · [ปุ่มเฉพาะโลก] · ▶ เล่น · ออโต้ · ความเร็ว · (แสดงหมด) · เมนู
// 2) ทะลุฟ้า: ไม่มีโหมด เต็ม/ย่อ/ซ่อน อีก — ปุ่มโลก (อวกาศ ตลาด นคร ฝ่าย ชะตาโลก …) เป็นแถวเลื่อนข้างเสมอ · ตัวเลขโลกพับไว้ แตะหัวแผงเพื่อดูเต็ม
// 4) เหตุการณ์ที่ย่อไว้: เตือนที่เดียว (ปุ่ม 📜 กลับไปตอบ ด้านล่าง) ไม่ขึ้นแถบ ⏸ เวลาหยุดรอ ซ้ำด้านบน
// 3) ป้ายแจ้งเตือนลอย (island) + ชิปอ่านต่อ (#rdChip) + ปุ่มกลับไปตอบ (#evBack) ไม่ขึ้นทับหน้าต่างเหตุการณ์ — ยังเก็บไว้ในกระดิ่งเหมือนเดิม
// ไม่ห่อฟังก์ชันกลาง · ไม่แตะเซฟ · ไม่เปลี่ยนค่าตั้งเดิมของผู้เล่น (โหมดแผงทะลุฟ้าที่เคยเลือกยังเก็บไว้ ถ้าปิดหน้าจอโล่งจะกลับมา)
try{(()=>{
const D=document,B=D.body,$i=id=>D.getElementById(id);
const st=D.createElement('style');st.id='oneCss';st.textContent=`
html body.cln.cln.ux2.ux2.ux2 #game .crow #bagBtn{order:11!important}
html body.cln.cln.ux2.ux2.ux2 #game .crow #questBtn{order:12!important}
html body.cln.cln.ux2.ux2.ux2 #game .crow #mFoc{order:13!important}
html body.cln.cln.ux2.ux2.ux2 #game .crow #pauseBtn{order:14!important}
html body.cln.cln.ux2.ux2.ux2 #game .crow #autoBtn{order:15!important}
html body.cln.cln.ux2.ux2.ux2 #game .crow #spdBtn{order:16!important}
html body.cln.cln.ux2.ux2.ux2 #game .crow #skipBtn{order:17!important}
html body.cln.cln.ux2.ux2.ux2 #game .crow :is(#aqCb,#sysBtn){order:18!important}
html body.cln.cln.ux2.ux2.ux2 #game .crow #menuBtn{order:19!important}
html body.cln.cln.ux2.ux2.ux2 #game .crow #skipBtn{flex:1 1 0!important;flex-direction:column!important;align-items:center;justify-content:center;height:48px!important;min-height:48px!important;padding:3px 0 2px!important;border-radius:15px!important;font-size:18px!important;line-height:1.05!important;gap:0!important;min-width:0!important;width:auto!important}
html body.cln.cln.ux2.ux2.ux2 #game .crow button .cbL{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10.5px!important;letter-spacing:-.1px}
@media (max-width:359px){html body.cln.cln.ux2.ux2.ux2 #game .crow button .cbL{font-size:10px!important}}
html body.cln #mwHud.sky.sky .skHB{display:none!important}
html body.cln #mwHud.sky.sky>.skShB,html body.cln #mwHud.sky.sky>.p1Act{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;gap:6px;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin-top:6px}
html body.cln #mwHud.sky.sky>.skShB::-webkit-scrollbar,html body.cln #mwHud.sky.sky>.p1Act::-webkit-scrollbar{display:none}
html body.cln #mwHud.sky.sky>.skShB>*,html body.cln #mwHud.sky.sky>.p1Act>*{flex:0 0 auto!important;width:auto!important;min-height:40px;white-space:nowrap}
html body.cln #mwHud.sky.sky.oneC>:not(.skT):not(.skR):not(.skBar):not(.skShB):not(.p1Act){display:none!important}
html body.cln #mwHud.sky.sky .skT{cursor:pointer}
html body.cln #mwHud.sky.sky .skT::after{content:'▾ ค่าทั้งหมด';margin-left:auto;font-size:11px;opacity:.75;white-space:nowrap}
html body.cln #mwHud.sky.sky:not(.oneC) .skT::after{content:'▴ พับ'}
html body.cln.mdl #isl,html body.cln.hs-mask #isl{opacity:0!important;pointer-events:none!important}
html body.cln.evbOn #pendBar{display:none!important}
/* เดิมซ่อน #evBack ตอนเกาะเป็นการ์ดใหญ่ — แต่เกาะหดเหลือสูง 0 ได้ทั้งที่ยังติดคลาส on big → ปุ่มกลับไปตอบหายถาวร + #pendBar ถูกซ่อนด้วย = มือถือแนวตั้งไม่มีทางกลับไปเลือกเหตุการณ์ (ผู้เล่นแจ้ง "ปุ่มการกระทำไม่ขึ้น ต้องเล่นแนวนอน") · เกาะ z-index สูงกว่า บังเองชั่วคราวตอนแสดงจริง */
html body.cln.mdl #rdChip,html body.cln.mdl #evBack,html body.cln.hs-mask #rdChip,html body.cln.hs-mask #evBack{display:none!important}
`;D.head.appendChild(st);
let open=false;
// แผงทะลุฟ้า: ล้างคลาสโหมดเก่า (skMin/skCl) ตอนหน้าจอโล่ง · ใส่ oneC = พับตัวเลข
const fix=h=>{if(!h||!h.classList.contains('sky'))return;const on=B.classList.contains('cln');
 if(on){if(h.classList.contains('skMin'))h.classList.remove('skMin');if(h.classList.contains('skCl'))h.classList.remove('skCl');if(h.classList.contains('oneC')===open)h.classList.toggle('oneC',!open);
  const T=h.querySelector('.skT');if(T&&!T._one){T._one=1;T.addEventListener('click',e=>{if(e.target.closest('button'))return;open=!open;fix(h)})}}
 else if(h.classList.contains('oneC'))h.classList.remove('oneC')};
let mo=null;const watch=()=>{const h=$i('mwHud');if(!h||h._oneW)return;h._oneW=1;fix(h);mo=new MutationObserver(()=>fix(h));mo.observe(h,{attributes:true,attributeFilter:['class'],childList:true})};
watch();new MutationObserver(()=>{watch();const h=$i('mwHud');if(h)fix(h)}).observe(B,{attributes:true,attributeFilter:['class']});
setInterval(watch,3000);
window._one={fix:()=>fix($i('mwHud')),open:v=>{open=!!v;fix($i('mwHud'))}};
})()}catch(e){console.error('one.js',e)}
try{wReady('one')}catch(e){}
