// ============================================================
// /w/smooth.js ⚡ ลื่นทั้งเว็บ (BLOCK 398) — แทนกฎ CSS แบบ body:has(...) ด้วยคลาสบน <body>
//  body:has(X) ทำให้ทุกครั้งที่หน้าเว็บเพิ่ม/ลบอะไรก็ตาม เบราว์เซอร์ต้องไล่หา X ทั้งหน้าใหม่ (วัดได้ ~18% ของเวลาจับคู่ตัวเลือก CSS ทั้งหมด)
//  ตัวนี้เฝ้าแค่ "สถานะ" ขององค์ประกอบที่เกี่ยวข้อง (attribute เดียว) แล้วสลับคลาสบน body เฉพาะตอนค่าเปลี่ยนจริง → หน้าตาเหมือนเดิมทุกพิกเซล
//   body.dtlOn  = #detail กางอยู่ (style display:block)        ← w/tink.css
//   body.evbOn  = #evBack.on                                    ← w/one.js
//   body.islBig = #isl.on.big                                   ← w/one.js
// ============================================================
try{(()=>{
if(window._smooth)return;
const W=[
 {id:'detail',a:'style',c:'dtlOn',on:e=>/display:\s*block/.test(e.getAttribute('style')||'')},
 {id:'evBack',a:'class',c:'evbOn',on:e=>e.classList.contains('on')},
 {id:'isl',a:'class',c:'islBig',on:e=>e.classList.contains('on')&&e.classList.contains('big')}];
const put=(c,v)=>{const b=document.body;if(b&&b.classList.contains(c)!==v)b.classList.toggle(c,v)};
const sync=w=>{const e=w.el&&w.el.isConnected?w.el:null;put(w.c,!!(e&&w.on(e)))};
function attach(){for(const w of W){const e=document.getElementById(w.id);if(e===w.el&&e&&e.isConnected)continue;if(w.mo){w.mo.disconnect();w.mo=null}w.el=e;if(e){w.mo=new MutationObserver(()=>sync(w));w.mo.observe(e,{attributes:true,attributeFilter:[w.a]})}sync(w)}}
attach();
// องค์ประกอบบางตัวถูกสร้างทีหลัง/สร้างใหม่ → ตรวจซ้ำแบบเบา (แค่ getElementById 3 ครั้ง)
setInterval(attach,1500);

// ⚡ innerWidth/innerHeight: Chrome บังคับคำนวณเลย์เอาต์ใหม่ทุกครั้งที่อ่านหลังหน้าเปลี่ยน (โค้ดเกมอ่านค่าพวกนี้ >1,000 จุด เช่นตอนเปิดเมนู)
//  → จำค่าไว้ อัปเดตทันทีเมื่อจอเปลี่ยนขนาด (resize ช่วงจับแรก ก่อนตัวฟังอื่น · visualViewport · หมุนจอ)
try{const dW=Object.getOwnPropertyDescriptor(window,'innerWidth')||Object.getOwnPropertyDescriptor(Window.prototype,'innerWidth'),dH=Object.getOwnPropertyDescriptor(window,'innerHeight')||Object.getOwnPropertyDescriptor(Window.prototype,'innerHeight');
 if(dW&&dW.get&&dH&&dH.get&&String(localStorage.getItem('murim_vpc'))!=='0'){let w=dW.get.call(window),h=dH.get.call(window);const re=()=>{w=dW.get.call(window);h=dH.get.call(window)};
  Object.defineProperty(window,'innerWidth',{configurable:true,enumerable:true,get(){return w},set(v){}});Object.defineProperty(window,'innerHeight',{configurable:true,enumerable:true,get(){return h},set(v){}});
  addEventListener('resize',re,{capture:true,passive:true});addEventListener('orientationchange',re,{passive:true});
  try{visualViewport&&visualViewport.addEventListener('resize',re,{passive:true})}catch(e){}addEventListener('pageshow',re);document.addEventListener('visibilitychange',re);setInterval(re,1000);window._vpRe=re}}catch(e){}
window._smooth={attach,W};
})()}catch(e){console.error('smooth',e)}
try{wReady('smooth')}catch(e){}
