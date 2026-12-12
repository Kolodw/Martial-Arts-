// ============================================================
// /w/pace.js ⏳ จังหวะเหตุการณ์ (BLOCK ดูใน app.js) — ผู้เล่นรีวิว: "เหตุการณ์มาเยอะเกินไปจนแทบไม่ได้อ่านอะไรเลย"
//  วัดจริงด้วยบอต: วัยผู้ใหญ่ขึ้นหน้าต่างเหตุการณ์เฉลี่ย 3.5–4.3 เรื่อง/ปี บางปี 8–10 เรื่อง (ยุคปัจจุบัน)
//  ทำ: จำกัดเรื่องจร (เหตุการณ์สุ่มเล็กๆ) ต่อปีตามที่ผู้เล่นตั้ง · เส้นเรื่องหลายตอน/หมุดหมายชีวิต/เรื่องสำคัญผ่านเสมอ (แต่นับรวม)
//  ตั้งค่า LS murim_pace: 2 น้อย · 3 ปกติ (ค่าเริ่ม) · 5 เยอะ · 0 ไม่จำกัด · ปุ่มในเมนู ☰ · ดูสิ่งที่ข้าม _pace.log
//  จุดเกาะ: H.filter('choice','zz-pace') ลงทะเบียนหลัง w/wgate.js (เรื่องที่ wgate กันแล้วไม่นับ)
// ============================================================
try{(()=>{
if(window._pace)return;
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const LV=[[2,'🐢 น้อย','ปีละไม่เกิน 2 เรื่องจร'],[3,'⚖️ ปกติ','ปีละไม่เกิน 3 เรื่องจร'],[5,'🐇 เยอะ','ปีละไม่เกิน 5 เรื่องจร'],[0,'♾️ ไม่จำกัด','ขึ้นทุกเรื่องแบบเดิม']];
const cap=()=>{const v=+LSg('murim_pace',3);return LV.some(l=>l[0]===v)?v:3};
const strip=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
// เรื่องสำคัญ: เส้นเรื่องหลายตอน หมุดหมายของชีวิต ความรัก/ครอบครัว ความเป็นความตาย ระบบหลักของโลก
const KEEP=/ด่านที่\s?\d|เทิร์น\s?\d|ตอน(ที่)?\s?\d|\d\s?\/\s?\d|🧵|ทางแยก|เลือกเส้นทาง|ครึ่งชีวิต|บทสุดท้าย|ช่วงสุดท้าย|สอบ|ปณิธาน|ทำงานอะไร|ต้องมีงาน|คำแรก|วันแรก|ก้าวสู่|ขึ้น ม\.|ขึ้นชั้น|ปีสุดท้าย|โอกาสสุดท้าย|พบใครบางคน|ใครบางคน|ขอแต่งงาน|อนาคต|คู่ปรับ|ศัตรูของบรรพบุรุษ|ตัวร้าย|เปิดรับศิษย์|รอยแยก|ข้ามมิติ|ข้ามโลก|ใกล้ตาย|มรดก|ผู้สืบทอด|รัชทายาท|พระราชโองการ|สงคราม|ทะลวง|ด่านเคราะห์|ตื่นพลัง|ปลุกพลัง|คลอด|มีคนเพิ่มมา|งานศพ|เลื่อนขั้น|ตำแหน่ง|เจ้าสำนัก|ฝึกคัมภีร์|บททดสอบ|ประลอง|ตัวจริง|เจ้าของร่าง|รู้จักร่าง|ตื่นมาในร่าง|ประเภทเกม|หน้าต่างสีฟ้า|ประตูที่ไม่ควรมี|ติดเกาะ|ความลับถูกเปิด|ช่วงสุดท้าย/;
// เรื่องที่เคยขึ้นแล้วในชีวิตนี้ ("ครั้งที่ 2") เป็นเรื่องจรเสมอ ถึงจะมีคำสำคัญ
const REPEAT=/ครั้งที่\s?\d/;
const STACK_KEEP=/\/w\/(story|dir|hrt|wdstory|godx3|ghr|mgx|mg2|fanb|skyb|fogb|mhw)\.js/;
// ทัณฑ์สวรรค์/ทะลวง/เหาะ ฯลฯ และตอนต่อจากสิ่งที่ผู้เล่นเพิ่งเลือก ไม่นับโควตาเสมอ
// (ผู้เล่นแจ้ง: ระลอกที่ 2–4 อยู่ปีเดียวกับเรื่องอื่น เกินโควตา "ปีละ 2–3 เรื่อง" → ระลอกถัดไปถูกทิ้งเงียบๆ ผ่านระลอก 3 แล้วไม่ได้ขึ้นโลกเทพ)
const BIG=/ทัณฑ์|ระลอก|ทะลวง|เหาะ|ขึ้นสู่โลก|ก้าวข้ามสามภพ|ออกล่าวงแหวน/; // ⭕ ล่าวงแหวน = คอขวดของโลก เคยถูกทิ้งเงียบทุกปีที่เหตุการณ์ครบโควตา (ผู้เล่นแจ้ง "หาวงแหวนไม่ได้")
const CHAIN=/choiceRun|ascendWave|fateChoice/;
const isKeep=(a)=>{try{const t=strip(a.title);if(BIG.test(t))return true;if(CHAIN.test(String(new Error().stack||'')))return true;if(REPEAT.test(t))return false;if(window._evdChain)return true;if(KEEP.test(t))return true;if(Array.isArray(a.opts)&&a.opts.some(o=>o&&(o._l7||o._l6||o._keep)))return true;const st=String(new Error().stack||'');return STACK_KEEP.test(st)}catch(e){return true}};
const Y={a:-1,n:0,skip:0,seen:{}};let told=+LSg('murim_paceT',0);const LOG=[];
function reg(){if(!window.H||!window._wg)return setTimeout(reg,600);
 H.filter('choice','zz-pace',a=>{try{
  if(!a||!S||!S.alive)return a;const c=cap();if(!c)return a;
  try{if(auto)return a}catch(e){}
  const ag=S.age|0;if(Y.a!==ag){Y.a=ag;Y.n=0;Y.skip=0;Y.seen={}}
  const tk=strip(a.title).slice(0,40);if(Y.seen[tk])return a;
  if(isKeep(a)){Y.n++;Y.seen[tk]=1;return a}
  if(Y.n>=c){Y.skip++;LOG.push({a:ag,t:strip(a.title).slice(0,40)});if(LOG.length>60)LOG.splice(0,LOG.length-60);
   if(!told){told=1;LSs('murim_paceT',1);setTimeout(()=>{try{toast(`⏳ ปีนี้มีเหตุการณ์ครบ ${c} เรื่องแล้ว เรื่องเล็กที่เหลือข้ามไปให้อ่านทัน · ปรับได้ที่ ☰ เมนู → ⏳ จังหวะเหตุการณ์`)}catch(e){}},400)}
   return false}
  Y.n++;Y.seen[tk]=1;return a}catch(e){return a}})}
reg();
window.paceSet=function(){try{const c=cap(),i=LV.findIndex(l=>l[0]===c),nx=LV[(i+1)%LV.length];LSs('murim_pace',nx[0]);toast(`⏳ จังหวะเหตุการณ์: ${nx[1]} — ${nx[2]}`);const b=document.querySelector('#modal .paceB');if(b)b.innerHTML=btn()}catch(e){}};
const btn=()=>{const l=LV.find(x=>x[0]===cap())||LV[1];return `⏳ จังหวะเหตุการณ์: ${l[1]}<small>${l[2]} · เส้นเรื่องและเรื่องสำคัญขึ้นเสมอ · แตะเพื่อเปลี่ยน</small>`};
try{H.on('menu','pace',m=>{try{const g=m.querySelector('.mgrid');if(g&&!g.querySelector('.paceB'))g.insertAdjacentHTML('beforeend',`<button class="opt paceB" onclick="paceSet()">${btn()}</button>`)}catch(e){}})}catch(e){}
window._pace={cap,isKeep,log:LOG,Y};
})()}catch(e){console.error('pace',e)}
try{wReady('pace')}catch(e){}
