// ============================================================
// 🛟 ตัวกันค้าง (BLOCK 355 · w/guard.js) — จากบอตเล่นยาว 6 ธ.ค. + แจ้งบั๊ก "จอมืด กดอะไรไม่ได้"
//  1) เหตุการณ์ค้างแต่มองไม่เห็น: choice._cur มีอยู่ แต่ไม่มีหน้าต่าง (และไม่ได้ย่อ) → เปิดหน้าต่างให้ใหม่
//     ย่อไว้แล้วแต่แถบ "มีเรื่องให้ตัดสินใจ" มองไม่เห็น (ถูกซ่อน/หลุดจอ) → เปิดหน้าต่างให้เลย
//  2) ฉากเต็มจอค้าง (ฉากต่อสู้ #dsOv · ฉากเปิดชีวิต #rvCine · ฉากใหญ่ .fx2Big) อยู่นานเกินปกติ → แตะข้ามให้ ถ้ายังไม่ไป เอาออก
//  3) ปีไม่เดินทั้งที่ไม่มีอะไรขวาง (ไม่มีหน้าต่าง/ตัวเลือก/ไม่ได้หยุด) นานเกินรอบปี×2 → ดันนาฬิกา: ข้อความค้างขึ้นให้หมด · ปล่อยคิวตัวเลือก · ถ้ายังไม่ไป ดันจบปี
//     (บอตเล่นยาวเจอในสัตว์อสูร/วิญญาณยุทธ์ หลังฉากทะลวงขั้น) · บันทึกสภาพตอนค้างไว้ใน _guard.log ให้ตามหาต้นเหตุต่อ
//  ไม่ห่อฟังก์ชันกลาง · เช็คทุก 1.5 วิ (เบามาก: อ่านค่าอย่างเดียวจนกว่าจะเจอปัญหา) · ดูสถิติที่กู้: window._guard.n
// ============================================================
(function(){
if(window._guard)return;
const G={n:{choice:0,pend:0,ov:0,year:0,mask:0,duel:0,ghost:0},log:[]};window._guard=G;
const $=id=>document.getElementById(id);
const vis=e=>{if(!e)return false;if(e.offsetParent===null&&getComputedStyle(e).position!=='fixed')return false;const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth};
const note=(k,t)=>{G.n[k]++;G.log.push(t+' @'+new Date().toLocaleTimeString());if(G.log.length>20)G.log.shift();try{console.warn('🛟 guard:',t)}catch(e){}};
let hid=0,pend=0,mh=0,dh=0;const seen=new Map();
const OV=[['#dsOv',25000,()=>{try{if(typeof dsEnd==='function')dsEnd()}catch(e){}}],['#rvCine',14000,null],['#fx2L .fx2Big',9000,null],['#nsFx',14000,null]];
let yA=null,yT=0,yK=0;
const T_=f=>{try{return f()}catch(e){return undefined}};
function yearChk(now){
 const g=$('game');
 const free=T_(()=>S&&S.alive)&&g&&g.classList.contains('on')&&!T_(()=>paused)&&!T_(()=>modalOpen)&&!T_(()=>choice._cur)&&!(T_(()=>speed)>=32)&&!(now<(window._rdU||0))&&!T_(()=>DU)&&!T_(()=>window._mgBusy&&window._mgBusy())&&!document.querySelector('#dsOv,#rvCine,#recap,#mgRdy,#hrtOv,#ghr');
 const age=T_(()=>S&&S.age);
 if(!free||age!==yA){yA=age;yT=now;yK=0;return}
 const len=+T_(()=>CFG.len)||5000,sp=Math.max(1,+T_(()=>speed)||1),lim=Math.max(10000,len/sp*2+6000);
 if(now-yT<lim)return;
 const info=T_(()=>`อายุ ${S.age} · คิว ${(choice._q||[]).length} · ข้อความค้าง ${typeof revealQ!=='undefined'?revealQ.length:'?'} · hold ${CK.hold?Math.round((now-CK.hold)/1000)+'วิ':0} · acc ${Math.round(acc)} · qrY ${S._qrY} · w ${chDeq._w?1:0}`)||'';
 yT=now;
 if(!yK){yK=1;note('year','ปีไม่เดิน '+Math.round(lim/1000)+' วิ → ดันนาฬิกา · '+info);
  T_(()=>{if(typeof revealQ!=='undefined'&&revealQ.length&&typeof flushReveal==='function')flushReveal()});
  T_(()=>{if(chDeq._w)chDeq._w=0});T_(()=>{if(S)S._qrY=null});
  T_(()=>{if(CK.hold)CK.hold=Math.min(CK.hold,now-1)}); // แถบเวลาถูกเลื่อนไปเรื่อยๆ (เช่นบันทึกสำคัญติดกัน) ก็ปล่อยให้จบปีได้
  T_(()=>{acc=Math.max(acc,CFG.len)});
  T_(()=>{if(choice._q&&choice._q.length)chDeq()})}
 else{yK=0;note('year','ยังไม่เดิน → จบปีให้ · '+info);T_(()=>{CK.hold=0;acc=0;passYear()})}
}
// 5) หน้าต่างผี: กรอบหน้าต่างยังโชว์อยู่ แต่เกมคิดว่าปิดไปแล้ว (หรือเป็นตัวเลือกที่ไม่มีเรื่องรองรับ กดตัวเลือกแล้วไม่มีอะไรเกิดขึ้น)
//    บอตเจอ: ตัวเลือก 5 ข้อโชว์อยู่ · modalOpen=false · choice._cur=null · ปีไม่เดิน → ปิดหน้าต่างให้ (ถ้ามีเรื่องค้างในคิว ข้อ 1 จะเปิดเรื่องนั้นใหม่เอง)
let gh=0,ghA=null;
function ghostChk(){const mk=$('mask'),m=$('modal'),g=$('game');if(!mk||!m||!g||!g.classList.contains('on')||!T_(()=>S&&S.alive)){gh=0;return}
 const shown=getComputedStyle(mk).display!=='none'&&vis(m);if(!shown){gh=0;return}
 const mo=T_(()=>modalOpen),cur=T_(()=>choice._cur),pm=T_(()=>pendModal),k=m.dataset.k||'';
 const deadChoice=mo&&k==='choice'&&!cur&&m.querySelector('.opt[data-i]');
 const ghost=!mo&&!pm;
 if(!(ghost||deadChoice)){gh=0;return}
 const age=T_(()=>S.age);if(gh===0)ghA=age;else if(age!==ghA){gh=0;return} // ปียังเดินอยู่ = ไม่ได้ค้าง ไม่ต้องยุ่ง
 if(++gh<3)return;gh=0;
 note('ghost',(ghost?'หน้าต่างโชว์ค้างทั้งที่ปิดแล้ว':'ตัวเลือกไม่มีเรื่องรองรับ')+' ['+(k||'-')+'] "'+(m.textContent||'').replace(/\s+/g,' ').trim().slice(0,30)+'" → ปิด');
 try{closeM()}catch(e){try{mk.classList.remove('on')}catch(x){}}}
function tick(){try{
 if(document.hidden)return;
 try{ghostChk()}catch(e){}
 // 2) ฉากเต็มจอค้าง
 const now=Date.now();
 for(const [sel,max,end] of OV){const e=document.querySelector(sel);
  if(!e){seen.delete(sel);continue}
  const s=seen.get(sel);if(!s||s.e!==e){seen.set(sel,{e,t:now,k:0});continue}
  if(now-s.t>max){if(!s.k){s.k=1;try{e.click()}catch(x){}}else if(now-s.t>max+2500){try{end?end():0}catch(x){}try{if(e.isConnected)e.remove()}catch(x){}seen.delete(sel);note('ov',sel+' ค้าง '+Math.round((now-s.t)/1000)+' วิ → เอาออก')}}}
 // 3) ปีไม่เดิน
 try{yearChk(now)}catch(e){}
 // 4) หน้าต่างอื่น (ฉากลับ/วันสำคัญ/ดวล) เปิดค้างแต่ #mask ไม่ขึ้น และไม่ได้รอข้อความทยอยขึ้น → ผู้เล่นเห็นจอเปล่า เวลาหยุด → โชว์หน้าต่างให้
 try{const mk=$('mask'),k=T_(()=>$('modal').dataset.k)||'';
  if(T_(()=>S&&S.alive)&&modalOpen&&mk&&!mk.classList.contains('on')&&!T_(()=>choice._cur)&&k&&!(T_(()=>pendModal)&&T_(()=>revealQ.length))){if(++mh>=2){mh=0;note('mask','หน้าต่าง "'+k+'" เปิดอยู่แต่มองไม่เห็น → แสดงให้');T_(()=>{pendModal=false});mk.classList.add('on')}}else mh=0;
  // ดวลค้าง: DU ยังอยู่แต่ไม่มีหน้าต่างเลย (ถูกปิดกลางดวล) → ปีไม่เดินเงียบๆ (ตัวกันปีค้างข้ามเพราะ DU) → เปิดดวลกลับมา
  if(T_(()=>S&&S.alive&&DU)&&!modalOpen&&!T_(()=>choice._cur)){if(++dh>=2){dh=0;note('duel','ดวลค้างไม่มีหน้าต่าง → เปิดกลับมา');T_(()=>{if(DU._end){const cb=window._dcb,w=DU._w;DU=null;cb&&cb(w);render();checkDeath()}else drawDuel()})}}else dh=0}catch(e){}
 // 1) เหตุการณ์ค้างแต่มองไม่เห็น
 const g=$('game');if(typeof S==='undefined'||!S||!S.alive||!g||!g.classList.contains('on')||typeof choice!=='function'||!choice._cur||(typeof auto!=='undefined'&&auto)){hid=0;pend=0;return}
 const fsOv=document.querySelector('#dsOv,#rvCine,#recap,#mgRdy');if(fsOv){hid=0;pend=0;return}
 if(!choice._min){
  // modalOpen ค้างเป็น true แต่ #mask ไม่ได้ 'on' (หน้าต่างถูกปิดกลางแอนิเมชัน) = ผู้เล่นมองไม่เห็นเหมือนกัน — เจอจากบอตโลกทะลุฟ้า
  const shown=modalOpen&&T_(()=>$('mask').classList.contains('on'));
  if(!shown){if(++hid>=2){hid=0;note('choice','"'+String(choice._cur.title).replace(/<[^>]+>/g,'').slice(0,30)+'" ค้างไม่มีหน้าต่าง → เปิดใหม่');try{choiceShow()}catch(e){}}}else hid=0;
  pend=0;return}
 hid=0;
 const pb=$('pendBar');
 if(!modalOpen&&!vis(pb)){if(pend===0){try{pendBar()}catch(e){}}if(++pend>=2){pend=0;note('pend','แถบเรื่องรอตัดสินใจมองไม่เห็น → เปิดหน้าต่าง');try{choice._min=false;pendBar();choiceShow()}catch(e){}}}else pend=0;
}catch(e){}}
setInterval(tick,1500);G.tick=tick;
try{wReady('guard')}catch(e){}
})();
