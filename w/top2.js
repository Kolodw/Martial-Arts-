// 🧭 top2.js — แถบบนแบบใหม่ (มือถือ / หน้าจอแคบ · ทุกโลก) · BLOCK 351
//  ใช้ท่าจาก UI Moments โดย 观默 (Guanmo) · MIT License — https://github.com/guanmo-ai/ui-moments (สัญญาอนุญาตเต็ม: licenses/ui-moments.txt)
//   · Tide Progress → แถบ "ทะลวงขั้นถัดไป" ไหลเข้าหาค่าใหม่ด้วยสปริง (สูตรเดียวกับต้นฉบับ: แรงดึง 46 · หน่วง 10.5) แล้วหยุด
//   · Bell Toggle → กระดิ่ง 🔔 แกว่ง [0,18,-15,11,-7,3,0] และป้ายตัวเลขเด้ง เมื่อแจ้งเตือนเพิ่ม
//  สิ่งที่เปลี่ยน (หน้าตาอย่างเดียว ไม่แตะกติกา/เซฟ):
//   1) อายุย้ายเป็นป้ายเล็ก "2 ปี" ใต้รูปตัวละคร
//   2) แถบชมพูมีป้าย "ชีวิต" + ตัวเลข (เฉพาะเมื่อแถบเป็น S.hp/S.maxHp จริง) · % ทะลวงจากบรรทัดขั้นย้ายมาเป็นแถบของตัวเอง
//   3) ปุ่ม ▾ มุมขวา = เปิด/ปิดหน้าสถานะเต็ม (toggleDetail เดิมของเกม) · ตอนขยาย (mExp) มีแถบอายุขัย
//   4) ⚡ 💰 ที่ปักไว้ (qol.js) เรียงตั้ง ใช้ฟอนต์ปกติ
//  เปิดเฉพาะ body.mUI ที่ไม่ใช่ .desk / .mF (body.t2On) · อัปเดตด้วย MutationObserver รวมเป็นรอบเดียวต่อเฟรม · เช็คค่าก่อนเขียนทุกครั้ง
//  ไม่ห่อฟังก์ชันกลาง · อ่านค่าเปิด/ปิดเอฟเฟกต์จากโหมดลื่น (liteOn) / ลดการเคลื่อนไหว / ออโต้ / x4+
try{(()=>{if(window._top2)return;
const D=document,B=D.body,$i=id=>D.getElementById(id);
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||(!!window.liteOn&&liteOn())}catch(e){return false}};
const quiet=()=>{try{return RM()||(typeof auto!=='undefined'&&auto)||(typeof speed!=='undefined'&&speed>=4)||D.hidden}catch(e){return false}};
const top=()=>D.querySelector('#game>.box.top');
const want=()=>B.classList.contains('mUI')&&!B.classList.contains('desk')&&!B.classList.contains('mF');
const setT=(el,t)=>{if(el&&el.textContent!==t)el.textContent=t};
const setS=(el,k,v)=>{if(el&&el.style[k]!==v)el.style[k]=v};
const setH=(el,on)=>{if(el&&el.hidden!==!on)el.hidden=!on};
const fmt=n=>{try{return Math.round(n).toLocaleString('en-US')}catch(e){return String(Math.round(n))}};

// ---------- สร้างชิ้นส่วน (ครั้งเดียวต่อ .box.top) ----------
function build(T){const info=T.querySelector('.info'),hp=T.querySelector('.hpbar');if(!info||!hp)return false;
 if(!$i('t2HpR')){const r=D.createElement('div');r.id='t2HpR';r.className='t2Row';r.innerHTML='<span class="t2K">ชีวิต</span><span class="t2Slot"></span><span class="t2V" id="t2HpV"></span>';hp.parentNode.insertBefore(r,hp);r.querySelector('.t2Slot').appendChild(hp)}
 if(!$i('t2BrR')){const r=D.createElement('div');r.id='t2BrR';r.className='t2Row';r.hidden=true;r.innerHTML='<span class="t2K">ทะลวง</span><span class="t2Slot"><span class="t2Bar"><i id="t2BrI"></i></span></span><span class="t2V" id="t2BrV"></span>';const h=$i('t2HpR');h.parentNode.insertBefore(r,h.nextSibling)}
 if(!$i('t2LsR')){const r=D.createElement('div');r.id='t2LsR';r.className='t2Row';r.hidden=true;r.innerHTML='<span class="t2K">อายุขัย</span><span class="t2Slot"><span class="t2Bar"><i id="t2LsI"></i></span></span><span class="t2V" id="t2LsV"></span>';const h=$i('t2BrR');h.parentNode.insertBefore(r,h.nextSibling)}
 if(!$i('t2Chev')){const c=D.createElement('button');c.id='t2Chev';c.type='button';c.textContent='▾';c.setAttribute('aria-label','ดูสถานะทั้งหมด');c.setAttribute('aria-expanded','false');
  c.onclick=e=>{e.stopPropagation();e.preventDefault();try{B.classList.remove('mExp');if(typeof toggleDetail==='function')toggleDetail()}catch(x){}queue()};T.appendChild(c)}
 return true}

// ---------- 🌊 Tide Progress (สปริงเข้าหาค่า แล้วหยุด · ไม่วนเปล่า) ----------
const TD=new Map();
function tide(el,t){if(!el)return;let s=TD.get(el);if(!s){s={l:t,v:0,t,f:0};TD.set(el,s);setS(el,'width',(t*100).toFixed(1)+'%');return}
 s.t=t;if(quiet()){s.l=t;s.v=0;if(s.f){cancelAnimationFrame(s.f);s.f=0}setS(el,'width',(t*100).toFixed(1)+'%');return}
 if(s.f)return;let last=performance.now();
 const step=now=>{const dt=Math.min(.034,(now-last)/1000||.016);last=now;const a=46*(s.t-s.l)-10.5*s.v;s.v+=a*dt;s.l=Math.max(0,Math.min(1,s.l+s.v*dt));
  el.style.width=(s.l*100).toFixed(2)+'%';
  if(Math.abs(s.t-s.l)<.002&&Math.abs(s.v)<.01){s.l=s.t;s.v=0;s.f=0;el.style.width=(s.t*100).toFixed(1)+'%';return}
  s.f=requestAnimationFrame(step)};
 s.f=requestAnimationFrame(step)}

// ---------- 🔔 Bell Toggle (แกว่งเมื่อแจ้งเตือนเพิ่ม) ----------
let bellN=-1,bellT=0;
function bell(){const b=$i('mBell');if(!b)return;const n=parseInt((b.querySelector('b')||{}).textContent,10)||0;const was=bellN;bellN=n;if(was<0||n<=was||quiet())return;
 const now=Date.now();if(now-bellT<1500)return;bellT=now;
 const sw=[0,18,-15,11,-7,3,0].map(d=>({transform:`rotate(${d}deg)`}));
 try{const ic=b.querySelector('.pxi')||b.firstElementChild;if(ic){ic.style.transformOrigin='50% 10%';ic.animate(sw,{duration:760,easing:'ease-out'})}
  const bd=b.querySelector('b');if(bd)bd.animate([{transform:'scale(.4)'},{transform:'scale(1.25)',offset:.55},{transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.34,1.56,.64,1)'})}catch(e){}}

// ---------- อัปเดตทั้งหมด (รวมเป็นรอบเดียว) ----------
// ⚡ perf: ระหว่างหน้าต่างเปิด แถบหัวถูกบังอยู่ → ไม่ต้องวัด/อัปเดต (เดิมวัดตำแหน่งทุกครั้งที่ HUD เปลี่ยน ทำให้หน้าต่างเปิดช้า) · ปิดแล้วอัปเดตครั้งเดียว
let qd=0,qLate=0;function queue(){if(qd)return;try{if(modalOpen&&!B.classList.contains('desk')){if(!qLate){qLate=1;const w=()=>{if(modalOpen)return setTimeout(w,250);qLate=0;queue()};setTimeout(w,250)}return}}catch(e){}qd=1;requestAnimationFrame(()=>{qd=0;try{upd()}catch(e){console.error('top2',e)}})}
function upd(){const T=top();const on=!!T&&want();if(B.classList.contains('t2On')!==on)B.classList.toggle('t2On',on);if(!on)return;
 if(!build(T))return;
 // ชีวิต: ใส่ตัวเลขเฉพาะเมื่อความกว้างแถบตรงกับ S.hp/S.maxHp (โลกที่ใช้แถบนี้กับค่าอื่น → ป้ายเฉยๆ ไม่มีตัวเลข)
 let hv='';try{const g=$i('gHp');const w=parseFloat(g&&g.style.width);if(S&&S.maxHp>0&&isFinite(w)){const r=Math.max(0,S.hp/S.maxHp*100);if(Math.abs(r-w)<1.5)hv=fmt(Math.max(0,S.hp))+'/'+fmt(S.maxHp)}}catch(e){}
 setT($i('t2HpV'),hv);
 // ทะลวง: % ท้ายบรรทัดขั้น (มีทุกโลกที่มีขั้น) → แถบของตัวเอง แล้วซ่อน % เดิม
 const R=$i('gRealm');let pct=null;if(R){const sm=[...R.querySelectorAll('small')].reverse().find(x=>/%\s*$/.test(x.textContent));const m=sm&&sm.textContent.match(/(\d+(?:\.\d+)?)\s*%/);if(m){pct=Math.min(100,+m[1]);if(!sm.classList.contains('t2Pct'))sm.classList.add('t2Pct')}}
 const br=$i('t2BrR');setH(br,pct!=null);if(pct!=null){setT($i('t2BrV'),Math.round(pct)+'%');tide($i('t2BrI'),pct/100)}
 // อายุขัย: แสดงตอนขยาย (mExp) · อ่านจากป้ายเดิม .lsp "อายุขัย ~77"
 const ls=T.querySelector('.ag .lsp'),m2=ls&&ls.textContent.match(/(\d+)/),age=(S&&S.age)|0;const lsOn=!!m2&&B.classList.contains('mExp');setH($i('t2LsR'),lsOn);
 if(m2){const L=+m2[1];setT($i('t2LsV'),age+'/~'+L);setS($i('t2LsI'),'width',Math.min(100,L>0?age/L*100:0).toFixed(1)+'%')}
 // ป้ายอายุใต้รูป
 const ag=$i('gAge'),av=$i('mobAvaW');if(ag&&av){const ar=av.getBoundingClientRect(),tr=T.getBoundingClientRect();if(ar.width){const x=Math.round(ar.left-tr.left+ar.width/2)+'px',y=Math.round(ar.bottom-tr.top-7)+'px';setS(ag,'left',x);setS(ag,'top',y)}}
 const c=$i('t2Chev');if(c){const o=typeof detailOpen!=='undefined'&&!!detailOpen;if(c.classList.contains('on')!==o){c.classList.toggle('on',o);c.setAttribute('aria-expanded',String(o))}}
 bell()}

const st=D.createElement('style');st.id='top2Css';st.textContent=`
body.t2On #game>.box.top{position:relative}
body.t2On #game>.box.top #gAge.ag{position:absolute!important;transform:translateX(-50%);z-index:3;min-width:0!important;margin:0!important;padding:0 6px!important;font-size:11px!important;line-height:16px!important;height:16px;display:flex!important;align-items:center;gap:1px;border-radius:8px;background:#15111fe6;border:1px solid #ffffff2e;color:#f3ead8;white-space:nowrap;pointer-events:none}
body.t2On #game>.box.top #gAge.ag small{font-size:10px!important;opacity:.85}
body.t2On #game>.box.top #gAge.ag .lsp,body.t2On #game>.box.top #chev{display:none!important}
body.t2On #game>.box.top #mobAvaW{margin-bottom:6px}
body.t2On #game>.box.top .t2Row{display:flex;align-items:center;gap:6px;margin:3px 0 0;font-size:10.5px;line-height:1.2;color:#cfc6dc}
body.t2On #game>.box.top .t2Row[hidden]{display:none}
body.t2On #game>.box.top .t2K{flex:none;min-width:30px;opacity:.8}
body.t2On #game>.box.top .t2Slot{flex:1 1 auto;min-width:0}
body.t2On #game>.box.top .t2Slot .hpbar{margin:0!important}
body.t2On #game>.box.top .t2V{flex:none;font-variant-numeric:tabular-nums;color:#f3ead8;min-width:0}
body.t2On #game>.box.top .t2Bar{display:block;height:4px;border-radius:2px;background:#ffffff1f;overflow:hidden}
body.t2On #game>.box.top .t2Bar i{display:block;height:100%;width:0;border-radius:2px}
body.t2On #game>.box.top #t2BrI{background:linear-gradient(90deg,#8f86ff,#c4b5ff)}
body.t2On #game>.box.top #t2LsI{background:#3fb98b}
body.t2On #game>.box.top #gRealm .t2Pct{display:none}
body.t2On #game>.box.top #qPinRow{flex-direction:column;align-items:flex-end;gap:2px;margin:0}
body.t2On #game>.box.top #qPinRow .px,body.t2On #game>.box.top #qPinRow .pxn{font-family:inherit!important;letter-spacing:0!important;font-size:12.5px!important}
body.t2On #game>.box.top #t2Chev{flex:none;align-self:center;width:28px;height:28px;margin-left:2px;padding:0;border-radius:50%;border:1px solid #ffffff2a;background:#ffffff12;color:#f3ead8;font:inherit;font-size:14px;line-height:1;cursor:pointer;transition:transform .25s}
body.t2On #game>.box.top #t2Chev.on{transform:rotate(180deg);background:#ffffff26}
body:not(.t2On) #t2Chev,body:not(.t2On) #t2BrR,body:not(.t2On) #t2LsR{display:none}
body:not(.t2On) #t2HpR .t2K,body:not(.t2On) #t2HpR .t2V{display:none}
`;D.head.appendChild(st);

const mo=new MutationObserver(queue);
function watch(){const T=top();if(!T)return setTimeout(watch,800);mo.observe(T,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['style','class']});queue()}
watch();
new MutationObserver(queue).observe(B,{attributes:true,attributeFilter:['class']});
addEventListener('resize',queue);
H.on('life','top2',()=>{bellN=-1;TD.clear();queue()});
H.on('year','top2',queue);
window._top2={upd:queue};
})()}catch(e){console.error('top2.js',e)}
try{wReady('top2')}catch(e){}
