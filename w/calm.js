// 💤 พักแอนิเมชันตกแต่งหน้าแรก เมื่อไม่มีใครแตะจอ 10 วิ (BLOCK 341 · docs/rework-plan.md "ลดงานเบื้องหลัง")
// ทำไม: แอนิเมชัน CSS ที่วิ่งอยู่ทำให้ทุกเฟรมต้องคำนวณสไตล์ทั้งหน้าใหม่ (CSS 1.4 MB) → มือถือร้อน/กินแบตตอนวางทิ้งไว้
// ขอบเขต: เฉพาะใน #title (ปุ่มลอย จุดแดง แสงวิ่ง) · ท้องฟ้า canvas ไม่โดน · แตะ/กด/เลื่อน → กลับมาขยับทันที
// ปิด: localStorage murim_calm = 0 · ทดสอบ: window._calmP(true/false)
(()=>{
 const IDLE=10000;let last=Date.now(),on=false,t=0;
 const off=()=>{try{return localStorage.getItem('murim_calm')==='0'}catch(e){return false}};
 const st=document.createElement('style');
 st.textContent='body.calmP #title *,body.calmP #title *::before,body.calmP #title *::after{animation-play-state:paused!important}';
 document.head.appendChild(st);
 const set=v=>{if(v===on)return;on=v;document.body.classList.toggle('calmP',v)};
 const arm=()=>{clearTimeout(t);t=setTimeout(chk,Math.max(200,IDLE-(Date.now()-last)))};
 function chk(){if(off()){set(false);return}if(Date.now()-last<IDLE){arm();return}const T=document.getElementById('title');if(T&&T.classList.contains('on')&&!document.hidden)set(true);else{set(false);t=setTimeout(chk,3000)}}
 ['pointerdown','pointermove','keydown','wheel','touchstart','scroll'].forEach(ev=>addEventListener(ev,()=>{last=Date.now();if(on)set(false);arm()},{passive:true,capture:true}));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=Date.now();set(false);arm()}});
 window._calmP=v=>{if(v){last=0;chk()}else{last=Date.now();set(false);arm()}return on};
 arm();
 try{wReady('calm')}catch(e){}
})();
