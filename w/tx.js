// ============================================================
// /w/tx.js 🎞️ การสลับหน้าภายในหน้าต่างเดียวกัน (BLOCK 371) — ชั้นแสดงผลล้วน ไม่แตะ modal()/ระบบเกม
//  1) กรอบไม่หดขยาย: เฉพาะหน้าต่างที่มีแถบแท็บ (ออนไลน์ ร้าน ฯลฯ) ระหว่างที่เปิดค้างและสลับแท็บในหมวดเดียวกัน ความสูงอย่างน้อย = สูงสุดที่เคยแสดงในรอบนั้น
//     → ปุ่มแท็บไม่กระโดดหนีนิ้ว · ล้างเมื่อปิดหน้าต่าง · เพดาน 88% ของจอ
//  2) เนื้อหาใหม่จางเข้า 140ms (เลื่อนขึ้น 6px) เฉพาะตอนผู้เล่นเพิ่งกด (≤700ms) — ไม่กระพริบตอนระบบอัปเดตเอง (แชท/ตัวนับ)
//  3) prefers-reduced-motion → ไม่มีแอนิเมชัน (ข้อ 1 ยังทำงาน)
//  กติกาแอนิเมชันกลาง: ใช้แค่ transform/opacity · ระยะ 120ms (เล็ก) / 200ms (ใหญ่) · เส้นโค้ง cubic-bezier(.2,.8,.2,1)
//  ปิดได้: LS murim_tx = 0
// ============================================================
try{(()=>{
let off=false;try{off=localStorage.getItem('murim_tx')==='0'}catch(e){}if(off)return;
const EZ='cubic-bezier(.2,.8,.2,1)';
const st=document.createElement('style');st.id='txCss';st.textContent=`
:root{--tx-ez:${EZ};--tx-s:120ms;--tx-m:200ms}
@keyframes txIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
#modal.txSwap>*{animation:txIn 140ms ${EZ} both}
#modal.txSwap>:is(.xbtn,h3:first-of-type){animation:none}
@media (prefers-reduced-motion:reduce){#modal.txSwap>*{animation:none!important}}`;
document.head.appendChild(st);
let lastTap=0;addEventListener('pointerdown',()=>{lastTap=Date.now()},{capture:true,passive:true});addEventListener('keydown',()=>{lastTap=Date.now()},{capture:true,passive:true});
const M=()=>document.getElementById('modal'),MK=()=>document.getElementById('mask');
const isOpen=()=>{try{const k=MK();return !!(modalOpen&&k&&k.classList.contains('on'))}catch(e){return false}};
let maxH=0,wasOpen=false,openAt=0,swT=0,lastK='';
const clearLock=()=>{const m=M();maxH=0;if(m&&m.style.minHeight){m.style.removeProperty('min-height')}};
// วัดความสูงแบบไม่บังคับเลย์เอาต์ (ResizeObserver ให้ค่าหลังเบราว์เซอร์จัดหน้าเสร็จ)
let ro=null;
const hook=()=>{const m=M();if(!m||m._tx)return false;m._tx=1;
 ro=new ResizeObserver(es=>{for(const e of es){const h=Math.round(e.borderBoxSize&&e.borderBoxSize[0]?e.borderBoxSize[0].blockSize:e.contentRect.height);if(!isOpen())continue;if(h>maxH)maxH=Math.min(h,Math.round(innerHeight*.88))}});ro.observe(m);
 new MutationObserver(ms=>{const open=isOpen();
  if(!open){if(wasOpen){wasOpen=false;clearLock()}return}
  if(!wasOpen){wasOpen=true;openAt=Date.now();lastK=m.dataset.k||'';return}
  let big=false;for(const x of ms){if(x.type==='childList'&&x.target===m&&(x.addedNodes.length+x.removedNodes.length)>2){big=true;break}}if(!big)return;
  const k=m.dataset.k||'';const sameCat=!lastK||!k||k===lastK;lastK=k;
  // 1) ล็อกความสูงขั้นต่ำ (เฉพาะหมวดเดียวกัน · หมวดใหม่ = เริ่มนับใหม่)
  const tabs=!!m.querySelector('.tabb,.tabs,.mtabs,[role=tablist],.euTabs');if(!sameCat||!tabs)maxH=tabs?maxH:0;if(!sameCat)maxH=0;if(!tabs&&m.style.minHeight)m.style.removeProperty('min-height');else if(sameCat&&maxH>0&&!m.style.height){const v=maxH+'px';if(m.style.minHeight!==v)m.style.setProperty('min-height',v)}
  // 2) จางเข้า เมื่อผู้เล่นเพิ่งกด
  if(Date.now()-lastTap<700&&Date.now()-openAt>120){m.classList.remove('txSwap');void m.offsetWidth;m.classList.add('txSwap');clearTimeout(swT);swT=setTimeout(()=>m.classList.remove('txSwap'),220)}
 }).observe(m,{childList:true});
 // ปิดหน้าต่าง → ล้างล็อก
 const k=MK();if(k)new MutationObserver(()=>{if(!isOpen()&&wasOpen){wasOpen=false;clearLock()}}).observe(k,{attributes:true,attributeFilter:['class']});
 return true};
if(!hook()){const t=setInterval(()=>{if(hook())clearInterval(t)},500)}
window._tx={get maxH(){return maxH},clearLock};
})()}catch(e){console.error('tx',e)}
try{wReady('tx')}catch(e){}
