// ============================================================
// /w/wlock.js 🔒 อยู่โลกเดียว (ทุกโลก ทุกโหมด · โหลดต่อจาก wgate.js)
//  ฟีดแบ็กผู้เล่นตั้งแต่แพทแรก: "อยู่โลกเซียนแล้วหลุดไปโลกอื่น" → ค่าเริ่มต้น = ไม่มีเหตุการณ์ชวนข้ามโลกกลางชีวิต
//  ปิดล็อกได้ที่ ☰ เมนู → 🔒 อยู่โลกเดียว (LS murim_wlock '0' = ปิดล็อก · ไม่ตั้ง/'1' = ล็อก)
//  ทำอะไร: H.filter('choice') ตัดตัวเลือกที่พาย้ายโลก (ดูจากโค้ดของตัวเลือก) · เหตุการณ์ชวนข้ามโลกล้วนๆ ไม่ขึ้นเลย
//  ไม่แตะ: ทางกลับบ้านของคนที่ข้ามไปแล้ว (S.rift / S.dream / S.trv) · ประตูที่เปิดเองจาก ☰ เมนู · การเลื่อนขั้นในโลกเดิม (เซียน → แดนเทพ)
//  ดูสิ่งที่ตัด: _wlock.log
// ============================================================
try{(()=>{if(window._wlock)return;
const on=()=>{try{return String(LS.get('murim_wlock','1'))!=='0'}catch(e){return true}};
// โค้ดตัวเลือกที่ย้ายโลก (rift.js cross/visit · mwx.js/app.js mwEnter · trav.js go(T…) · rift2.js ฝันสองชีวิต)
const MOVE=/\bmwEnter\(|\bmwPickCC\(|\bcross\(\s*\w+\s*,|\bdreamStart\(/;
// หัวเรื่องที่เป็นคำชวนข้ามโลกล้วนๆ
const OFFER=/^\s*(🌀 รอยแยก:|🚪 ประตูสุดโลก|🌙 ฝันที่ยาวเกินไป)|รอยแยกสู่อนาคต|🌌 มิติปริศนา/;
// ตัวเลือกที่พาข้ามโลก (ดูจากข้อความ · โค้ดตัวเลือกมักถูกระบบอื่นห่อจนอ่านไม่ได้)
const OPT=/ก้าวเข้าไปในรอยแยก|สู่ยุคปัจจุบัน|ก้าวผ่านมิติ|ก้าวข้ามไปทั้งตัว|วิญญาณหลุดเข้าไป|ข้ามยุค/;
// เปิดเองจาก ☰ เมนู (เช่น 🚪 ประตูสุดโลก) ภายใน 30 วิ = ตั้งใจ → ไม่กัน
let menuAt=0;
const strip=t=>String(t||'').replace(/<[^>]+>/g,'');
const away=()=>{try{return !!((S.rift&&!S.rift.done)||S.dream||(S.trv&&S.trv.n>0))||Date.now()-menuAt<30000}catch(e){return false}};
const L=[];const note=(t,n)=>{L.push([S&&S.age,t.slice(0,40),n]);if(L.length>40)L.shift()};
const src=o=>{try{return String(o&&o.f||'')+String(o&&o.fn||'')}catch(e){return''}};
try{H.filter('choice','wlock',a=>{if(!a||!on()||!S||!S.alive||away())return a;try{
  const t=strip(a.title);if(OFFER.test(t)){note(t,'ทั้งเรื่อง');return false}
  if(!Array.isArray(a.opts))return a;const keep=a.opts.filter(o=>!(MOVE.test(src(o))||OPT.test(strip(o&&o.t))));
  if(keep.length===a.opts.length)return a;if(!keep.length){note(t,'ทั้งเรื่อง');return false}
  note(t,'ตัด '+(a.opts.length-keep.length)+' ตัวเลือก');a.opts=keep}catch(e){}return a})}catch(e){console.error('wlock',e)}
// ☰ เมนู → สวิตช์
try{H.on('menu','wlock',m=>{menuAt=Date.now();const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('[data-wlock]'))return;
  g.insertAdjacentHTML('beforeend',`<button class="opt" data-wlock="1" onclick="_wlock.toggle()">${on()?'🔒 อยู่โลกเดียว: เปิด':'🌀 อยู่โลกเดียว: ปิด'}<small>${on()?'ไม่มีเหตุการณ์ชวนข้ามโลกกลางชีวิต':'รอยแยก/ประตูข้ามโลกขึ้นได้'}</small></button>`)})}catch(e){}
window._wlock={on,log:L,toggle(){try{LS.set('murim_wlock',on()?'0':'1')}catch(e){}try{toast(on()?'🔒 อยู่โลกเดียว · ไม่มีเหตุการณ์ชวนข้ามโลก':'🌀 เปิดรอยแยกแล้ว · เหตุการณ์ข้ามโลกขึ้นได้')}catch(e){}try{closeM();openMenu()}catch(e){}}};
})()}catch(e){console.error('wlock',e)}
try{wReady('wlock')}catch(e){}
