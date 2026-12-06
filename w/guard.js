// ============================================================
// 🛟 ตัวกันค้าง (BLOCK 355 · w/guard.js) — จากบอตเล่นยาว 6 ธ.ค. + แจ้งบั๊ก "จอมืด กดอะไรไม่ได้"
//  1) เหตุการณ์ค้างแต่มองไม่เห็น: choice._cur มีอยู่ แต่ไม่มีหน้าต่าง (และไม่ได้ย่อ) → เปิดหน้าต่างให้ใหม่
//     ย่อไว้แล้วแต่แถบ "มีเรื่องให้ตัดสินใจ" มองไม่เห็น (ถูกซ่อน/หลุดจอ) → เปิดหน้าต่างให้เลย
//  2) ฉากเต็มจอค้าง (ฉากต่อสู้ #dsOv · ฉากเปิดชีวิต #rvCine · ฉากใหญ่ .fx2Big) อยู่นานเกินปกติ → แตะข้ามให้ ถ้ายังไม่ไป เอาออก
//  ไม่ห่อฟังก์ชันกลาง · เช็คทุก 1.5 วิ (เบามาก: อ่านค่าอย่างเดียวจนกว่าจะเจอปัญหา) · ดูสถิติที่กู้: window._guard.n
// ============================================================
(function(){
if(window._guard)return;
const G={n:{choice:0,pend:0,ov:0},log:[]};window._guard=G;
const $=id=>document.getElementById(id);
const vis=e=>{if(!e)return false;if(e.offsetParent===null&&getComputedStyle(e).position!=='fixed')return false;const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth};
const note=(k,t)=>{G.n[k]++;G.log.push(t+' @'+new Date().toLocaleTimeString());if(G.log.length>20)G.log.shift();try{console.warn('🛟 guard:',t)}catch(e){}};
let hid=0,pend=0;const seen=new Map();
const OV=[['#dsOv',25000,()=>{try{if(typeof dsEnd==='function')dsEnd()}catch(e){}}],['#rvCine',14000,null],['#fx2L .fx2Big',9000,null],['#nsFx',14000,null]];
function tick(){try{
 if(document.hidden)return;
 // 2) ฉากเต็มจอค้าง
 const now=Date.now();
 for(const [sel,max,end] of OV){const e=document.querySelector(sel);
  if(!e){seen.delete(sel);continue}
  const s=seen.get(sel);if(!s||s.e!==e){seen.set(sel,{e,t:now,k:0});continue}
  if(now-s.t>max){if(!s.k){s.k=1;try{e.click()}catch(x){}}else if(now-s.t>max+2500){try{end?end():0}catch(x){}try{if(e.isConnected)e.remove()}catch(x){}seen.delete(sel);note('ov',sel+' ค้าง '+Math.round((now-s.t)/1000)+' วิ → เอาออก')}}}
 // 1) เหตุการณ์ค้างแต่มองไม่เห็น
 const g=$('game');if(typeof S==='undefined'||!S||!S.alive||!g||!g.classList.contains('on')||typeof choice!=='function'||!choice._cur||(typeof auto!=='undefined'&&auto)){hid=0;pend=0;return}
 const fsOv=document.querySelector('#dsOv,#rvCine,#recap,#mgRdy');if(fsOv){hid=0;pend=0;return}
 if(!choice._min){
  if(!modalOpen){if(++hid>=2){hid=0;note('choice','"'+String(choice._cur.title).replace(/<[^>]+>/g,'').slice(0,30)+'" ค้างไม่มีหน้าต่าง → เปิดใหม่');try{choiceShow()}catch(e){}}}else hid=0;
  pend=0;return}
 hid=0;
 const pb=$('pendBar');
 if(!modalOpen&&!vis(pb)){if(pend===0){try{pendBar()}catch(e){}}if(++pend>=2){pend=0;note('pend','แถบเรื่องรอตัดสินใจมองไม่เห็น → เปิดหน้าต่าง');try{choice._min=false;pendBar();choiceShow()}catch(e){}}}else pend=0;
}catch(e){}}
setInterval(tick,1500);G.tick=tick;
try{wReady('guard')}catch(e){}
})();
