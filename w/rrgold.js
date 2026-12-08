// ============================================================
// /w/rrgold.js 🎟️ ตั๋วสุ่มเกิดใช้ได้จริงทุกหน้ากำเนิด (BLOCK 387)
//  บั๊ก: หน้ากำเนิดพิเศษ (แฟนตาซี fnB · อนาคต skB · หมอก fgB · ยุคปัจจุบัน mwB) ใช้ตั๋วทอง/สิทธิ์ซื้อ/กรรมแลก ผ่าน "🎟️ ตั๋วของฉัน"
//   หรือทางอื่นที่ไม่ได้ตั้งธง _skT/_fgT/_mbT → rrGo() ไปสุ่ม #birth ที่ซ่อนอยู่ ตั๋วหายแต่หน้าที่เห็นไม่เปลี่ยน (แฟนตาซีไม่มีทางเชื่อมเลย)
//  แก้: ตอนกดใช้ (rrUsePaid / rrUseKarma) ติดตัวห่อ doRoll แบบครั้งเดียวไว้ชั้นนอกสุด → ถ้าหน้าที่เปิดอยู่เป็นหน้ากำเนิดพิเศษ (window.rrx.AD)
//   สุ่มหน้านั้นแทน · ตั๋วทอง = เลือกผลที่หายากที่สุดจาก 12 แบบ (ใบที่ 10 ของรอบ = 80 แบบ) ให้ตรงกับคำสัญญา "การันตีชะตาดี"
// ============================================================
try{(()=>{
if(window._rrg)return;
const vis=id=>{const e=document.getElementById(id);return !!(e&&e.classList.contains('on'))};
const active=()=>{try{const A=window.rrx&&window.rrx.AD;if(!A)return null;for(const k of ['fan','sky','fog','mw']){const ad=A[k];if(ad&&ad.host&&ad.host())return ad}}catch(e){}return null};
let armed=null;
const disarm=()=>{try{if(armed&&doRoll===armed.once)doRoll=armed.prev}catch(e){}armed=null};
function arm(kind){
 const ad=active();if(!ad||vis('birth'))return;const prev=doRoll;armed={ad,kind,t:Date.now()};
 const once=function(first){doRoll=prev;const a=armed;armed=null;
  try{if(!first&&a&&Date.now()-a.t<30000&&a.ad.host&&a.ad.host()&&!vis('birth')){
   window._skT=0;window._fgT=0;window._mbT=0;
   rerolls=Math.max(0,(rerolls|0)-1);try{$('rr').textContent=rerolls}catch(e){}try{closeM()}catch(e){}
   setTimeout(()=>{try{go(a)}catch(e){console.error('rrgold',e)}},180);return}}catch(e){console.error('rrgold',e)}
  return prev.apply(this,arguments)};
 armed.once=once;armed.prev=prev;doRoll=once;setTimeout(()=>{if(armed&&armed.once===once)disarm()},31000)}
function go(a){const ad=a.ad;
 if(a.kind==='gold'){let p=0;try{p=+LS.get('murim_pity')||0}catch(e){}const leg=p===0,K=leg?80:12;let best=null,bN=-1;
  for(let i=0;i<K;i++){ad.reroll();const n=+ad.N()||0;if(n>bN){bN=n;best=ad.snap()}}
  if(best)ad.restore(best);try{ad.draw(true)}catch(e){}
  try{island({big:1,pri:1,ic:'🎟️',h:leg?'ตั๋วทอง · การันตีตำนาน':'ตั๋วทอง',t:leg?`เลือกชะตาที่หายากที่สุดจาก ${K} แบบ`:`เลือกชะตาที่ดีที่สุดจาก ${K} แบบ · อีก ${10-p} ใบได้ตำนาน`,kind:'gold'})}catch(e){try{toast('🎟️ ใช้ตั๋วทองแล้ว')}catch(x){}}}
 else{ad.reroll();try{ad.draw(true)}catch(e){}try{toast(a.kind==='karma'?'☯️ สุ่มกำเนิดใหม่แล้ว':'🎲 สุ่มกำเนิดใหม่แล้ว')}catch(e){}}
 try{window.scrollTo({top:0,behavior:'smooth'})}catch(e){}}
function wrapUse(){try{
 if(typeof window.rrUsePaid==='function'&&!window.rrUsePaid._rrg){const _u=window.rrUsePaid;window.rrUsePaid=async function(){const r0=rerolls|0;arm('gold');try{return await _u.apply(this,arguments)}finally{if((rerolls|0)<=r0&&armed&&armed.kind==='gold')disarm()}};window.rrUsePaid._rrg=1}
 if(typeof window.rrUseKarma==='function'&&!window.rrUseKarma._rrg){const _k=window.rrUseKarma;window.rrUseKarma=function(){const r0=rerolls|0;arm('karma');try{return _k.apply(this,arguments)}finally{if((rerolls|0)<=r0&&armed&&armed.kind==='karma')disarm()}};window.rrUseKarma._rrg=1}}catch(e){}}
wrapUse();setInterval(wrapUse,3000);
window._rrg={active,arm,go};
})()}catch(e){console.error('rrgold',e)}
try{wReady('rrgold')}catch(e){}
