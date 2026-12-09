// ============================================================
// /w/deja.js 🔁 เดจาวู — ผู้ย้อนกาลจำได้ว่ารอบก่อนเลือกอะไรและเกิดอะไรขึ้น (BLOCK 399)
//  เดิม: S.rg.seen จำแค่ว่า "เคยเห็นเรื่องนี้" · ผู้ย้อนกาลใช้เหตุการณ์ชุดเดียวกับยุทธภพเกือบทั้งหมด จึงไม่รู้สึกต่างจากเกิดใหม่ธรรมดา
//  1) เจอเรื่องเดิมในรอบใหม่ → หัวเรื่องมี "🔁 รอบที่ n คุณเลือก「X」→ ผลที่เกิด" (ป้ายบนตัวเลือก+ส่วนต่างค่ามีอยู่แล้วใน w/qol.js)
//  2) ☠️ เรื่องที่เลือกไปไม่นานก่อนตายรอบก่อน (3 เรื่องสุดท้าย) ได้ป้ายเตือน
//  3) 🌀 แต้มแก้ชะตา (S.rg.djf): เลือกต่างจากรอบก่อน = +1 · เลี่ยงทางที่พาไปตาย = +2 · ครบ 5 ปลดหมุดกาลเวลาก่อนรอบที่ 3 (rgLoopOk ใน app.js)
//  สถานะ S.rg.dj {คีย์เรื่อง: {o ตัวเลือก, r ผลบรรทัดแรก, L รอบ, a อายุ}} · S.rg.djLast (3 เรื่องล่าสุดของรอบนี้) · S.rg.djDie (ของรอบก่อน) · S.rg.djL0
//  H ล้วน (filter choice / on picked / filter feed) ไม่ห่อฟังก์ชันกลาง
// ============================================================
(function(){
if(window._deja)return;
const strip=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const E=t=>String(t||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const on=()=>{try{return typeof rgOn==='function'&&rgOn()&&S.alive}catch(e){return false}};
// คีย์เรื่อง: หัวเรื่องตัดตัวเลข/ป้าย 🔁 ออก (อายุ จำนวนเงิน เปลี่ยนได้ทุกรอบ)
const key=t=>strip(t).replace(/🔁.*$/,'').replace(/[0-9๐-๙,.]+/g,'#').slice(0,60);
const optKey=t=>strip(t).replace(/[0-9๐-๙,.]+/g,'#').slice(0,40);
function G(){const g=S.rg;g.dj=g.dj||{};g.djLast=g.djLast||[];g.djf=g.djf|0;
 // ขึ้นรอบใหม่ → 3 เรื่องสุดท้ายของรอบที่แล้วคือทางไปสู่ความตาย
 if(g.djL0==null)g.djL0=g.loop|0;if((g.loop|0)!==g.djL0){g.djDie=g.djLast.slice();g.djLast=[];g.djL0=g.loop|0}return g}
let pend=null,last=null;const SYS=/^(🌀|🎲|🏆|📦|🔮|📰|✨|🫧|📜|⏩|💡|👤|🔹|📔|💭)/;
H.filter('choice','deja',a=>{try{if(!a||!on()||!Array.isArray(a.opts))return a;const g=G(),k=key(a.title);const h=g.dj[k];const die=(g.djDie||[]).includes(k);
 if(!h&&!die)return a;
 const prev=h&&h.L<(g.loop|0);let tag='';
 if(prev)tag+=`<div class="djTag">🔁 <b>เดจาวู</b> · รอบที่ ${Math.max(1,h.L)} คุณเลือก「${E(h.o)}」${h.r?` → ${E(h.r)}`:''}</div>`;
 if(die)tag+=`<div class="djTag djDie">☠️ รอบก่อน หลังเรื่องนี้ไม่นานคุณตาย</div>`;
 if(!tag)return a;
// ป้ายบนตัวเลือกที่เคยเลือกมีอยู่แล้วทุกโลก (w/qol.js 🏷️ ชาติก่อนเลือกข้อนี้) → ที่นี่ใส่แค่หัวเรื่อง: ผลที่เกิด + ☠️
 return Object.assign({},a,{text:tag+(a.text||'')})}catch(e){return a}},{p:-40});
H.on('picked','deja',({title,opt})=>{try{if(!on()||!opt)return;const g=G(),k=key(title);if(!k)return;const h=g.dj[k],ok=optKey(opt.t);
 // แก้ชะตา
 if(h&&h.L<(g.loop|0)&&h.ok!==ok){const was=(g.djDie||[]).includes(k);g.djf+=was?2:1;
  setTimeout(()=>{try{addFeed('ev',`🌀 <b>แก้ชะตา</b> · รอบนี้คุณเลือกต่างจากเดิม${was?' ที่ทางเก่าพาไปตาย':''} (แต้มแก้ชะตา ${g.djf}${g.djf>=5&&(g.loop|0)<3?' · 📍 หมุดกาลเวลาปลดแล้ว':''})`,'sum')}catch(e){}},300)}
 // ผลเกิดทันทีใน choiceRun (ก่อน picked ยิง) → ใช้บรรทัดที่เพิ่งลง · ไม่งั้นรอบรรทัดถัดไป (qol5 หน่วง 2 วิ)
 const r0=last&&Date.now()-last.at<120?last.t:'';
 g.dj[k]={o:strip(opt.t).slice(0,40),ok,L:g.loop|0,a:S.age|0,r:r0};
 g.djLast.push(k);if(g.djLast.length>3)g.djLast.shift();
 const ks=Object.keys(g.dj);if(ks.length>320)ks.sort((x,y)=>(g.dj[x].L-g.dj[y].L)||(g.dj[x].a-g.dj[y].a)).slice(0,ks.length-260).forEach(x=>delete g.dj[x]);
 pend=r0?null:{k,t:Date.now()}}catch(e){}});
// ผลของการเลือก = บรรทัดบันทึกแรกที่ขึ้นหลังเลือก (ภายใน 4.5 วิ · qol5 รอยกเลิก 2 วิก่อนผลเกิด)
H.filter('feed','deja',a=>{try{if(!a||a.type==='year')return a;{const t0=strip(a.html);if(t0&&!SYS.test(t0))last={t:t0.slice(0,60),at:Date.now()}}if(!pend)return a;if(Date.now()-pend.t>4500){pend=null;return a}const t=strip(a.html);if(!t||SYS.test(t))return a;
 const g=S.rg,h=g&&g.dj&&g.dj[pend.k];if(h&&!h.r)h.r=t.slice(0,60);pend=null}catch(e){}return a});
window.rgLoopOk=window.rgLoopOk||(g=>!!g&&((g.loop|0)>=3||(g.djf|0)>=5));
const st=document.createElement('style');st.textContent=`#modal .djTag{margin:0 0 6px;padding:6px 10px;border-radius:10px;font-size:13px;line-height:1.45;background:#7c5cff1a;border-left:3px solid #9b80ff}
#modal .djTag.djDie{background:#e0503c1a;border-left-color:#e0503c}`;document.head.appendChild(st);
window._deja={key,G,dbg:()=>({last,pend})};
})();
try{wReady('deja')}catch(e){}
