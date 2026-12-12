// ============================================================
// /w/wgate.js 🚧 ประตูโลก (BLOCK 376) — กันเหตุการณ์/ข้อความหลุดข้ามโลกโดยไม่มีเหตุผล + หยุดจริง + โหมดกดเพิ่มอายุเอง
//  ① รู้ว่าอยู่โลกไหนละเอียดถึงโลกย่อย: _wg.key() → murim xian soul beast(สัตว์ร่างสัตว์) sky fan fog mw:normal mw:zombie mw:doom ฯลฯ
//  ② เหตุการณ์ข้อมูล (evd.js ok() เรียก _wg.ev(e)):
//     · โลกย่อยวันสิ้นโลก (ซอมบี้ วันสิ้นโลก เกตชนะ หอคอย): เหตุการณ์ยุคปัจจุบันทั่วไป (w มี 'mw') ไม่ขึ้น ยกเว้น e.sw ระบุโลกย่อยนั้น หรือเนื้อเรื่องพูดถึงโลกย่อยนั้นเอง
//     · ยุทธภพ/เซียน/วิญญาณยุทธ์/แฟนตาซี/ม่านหมอก: เรื่องที่มีของยุคปัจจุบัน (มือถือ บริษัท บัตรเครดิต ไลฟ์ …) ไม่ขึ้น
//       เว้นแต่เรื่องนั้นให้เหตุผลเอง (ข้ามภพ ทะลุมิติ ต่างโลก ชาติก่อน ความฝัน ระบบ ย้อนเวลา …)
//     · สัตว์ในร่างสัตว์: เหตุการณ์ทุกโลก ('*') ที่เป็นเรื่องสังคมมนุษย์ ไม่ขึ้น
//  ③ เหตุการณ์จากระบบอื่น (H.filter('choice') คืน false = ไม่แสดง · BLOCK 334): ใช้กฎข้อความเดียวกัน + โทรหา/คุยกับพ่อแม่ที่ตายแล้ว
//     บันทึกชีวิต (H.filter('feed') คืน null = ไม่ลง): ตัดเฉพาะกรณีชัด (ของยุคปัจจุบันในโลกโบราณ · เรื่องสังคมปกติในโลกวันสิ้นโลก · พ่อแม่ที่ตายแล้วโทรมา)
//  ④ กดหยุดแล้วหยุดจริง: ระหว่างผู้เล่นกดหยุด หน้าต่างเหตุการณ์ที่ระบบส่งมาเอง (ไม่ได้มาจากการแตะ) รอจนกดเล่นต่อ
//  ⑤ ✋ โหมดกดเพิ่มอายุเอง: ปุ่มความเร็ววนไปถึง ✋ → จบปีแล้วหยุดรอ ปุ่มกลางเป็น "+1 ปี" (LS murim_manual)
//     กดค้างปุ่มกลาง = +1 / +10 / +100 / เดินจนมีเรื่อง (หยุดเองเมื่อมีหน้าต่างเหตุการณ์) · ระหว่างเดินรวด แตะปุ่มกลางอีกครั้ง = หยุดหลังจบปีนี้
//  ปิดได้ LS murim_wgate=0 (ปิดเฉพาะการกรอง · หยุดจริง/กดเองยังทำงาน) · ดูสิ่งที่ถูกกรอง: _wg.log
// ============================================================
try{(()=>{
if(window._wg)return;
const H=window.H;if(!H){console.warn('wgate: ไม่มี H');return}
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const OFF=String(LSg('murim_wgate',1))==='0';
const strip=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
// ---------- โลกตอนนี้ ----------
const APOC={zombie:/ซอมบี้|ผู้รอด|ติดเชื้อ|ฝูงศพ|ฐานผู้รอด|เสบียง|ถูกกัด/,doom:/วันสิ้นโลก|อุกกาบาต|หลุมหลบภัย|ผู้รอด|เสบียง|ซากเมือง/,gatewon:/เกต|มอนสเตอร์|ผู้รอด|ซากเมือง|เสบียง/,tower:/หอคอย|ชั้นที่|ชั้นบน|ด่าน|ผู้ท้าชิง/};
function key(){try{if(!S)return'';if(S.beastMode&&!S.beastMode.human)return'beast';const M=S.mw;if(M){if(M.fan)return'fan';if(M.fog)return'fog';if(M.sky)return'sky';if(M.wx&&M.wx.on&&M.wx.id)return'mw:'+M.wx.id;if(M.hw>0)return'mw:hunter';return'mw:normal'}
 if(S.ch==='soul'||S.sv&&S.soul)return'soul';if(S.xian||S.xt)return'xian';return'murim'}catch(e){return''}}
const sub=()=>{const k=key();return k.startsWith('mw:')?k.slice(3):''};
const isApoc=()=>!!APOC[sub()];
// คนยุคปัจจุบันแท้ (เกิดในยุคนี้ · ไม่ใช่ยอดฝีมือหลงยุคที่ข้ามมาจากยุทธภพ) ไม่ควรเจอเรื่องยุทธภพ/เซียนโดยไม่มีเหตุผล (ผู้เล่นแจ้ง: "ทางแยกแห่งชีวิต · ยุทธภพไม่ปล่อยให้ใครยืนตรงกลาง" ขึ้นกับคนในซอย)
const MODERN=()=>{try{const k=key();if(!/^mw:|^sky$/.test(k))return false;const M=S.mw;return !(M&&M.past&&!M.native)}catch(e){return false}};
const ANC=/(?<!จาก)ยุทธภพ|จอมยุทธ์|ชาวยุทธ์|เพลงกระบี่|ฝึกกระบี่|พรรคมาร|สายอธรรม|ฝ่ายอธรรม|บำเพ็ญเพียร|ตำลึง|(?<!อา)เซียน(?!พนัน|หุ้น|บอล|ไก่|มวย|เกม)|ขั้นปราณ|คัมภีร์ยุทธ์|เจ้าสำนัก/;
const OWN=/ล็อกอิน|ข้ามมา|มาจากยุทธภพ|คนจากยุทธภพ|นิยาย|ละคร|ซีรีส์|หนังจีน|เกมออนไลน์|คอสเพลย์|การ์ตูน|มังงะ|นักเขียน|บรรพบุรุษ|ตำนาน|ประวัติศาสตร์|พิพิธภัณฑ์/;
const ANCIENT=()=>/^(murim|xian|soul|fan|fog)$/.test(key());
// ของ/เรื่องยุคปัจจุบัน · "มือถือดาบ/ไม้/โคม…" = มือที่ถืออยู่ ไม่ใช่โทรศัพท์ (เคยกันเรื่องลูกศิษย์ขอเรียน pvb4 ในยุทธภพทุกครั้ง)
const TECH=/มือถือ(?!ดาบ|กระบี่|ไม้|ธง|โคม|ตะเกียง|พัด|คบ|ถ้วย|จอก|ชาม|ขวาน|หอก|ทวน|แส้|ลูกประคำ|คัมภีร์|ม้วน|กระบอง|ไม้เท้า|ร่ม|ป้าย|ดอกไม้|มีด|ธนู|โล่)|สมาร์ทโฟน|โทรศัพท์มือถือ|แอปพลิเคชัน|แอปหาคู่|\bแอป|ไลฟ์สด|ไลฟ์ขาย|โซเชียล|เฟซบุ๊ก|ติ๊กต็อก|ยูทูบ|อินเทอร์เน็ต|ไวไฟ|คอมพิวเตอร์|โน้ตบุ๊ก|บัตรเครดิต|รถไฟฟ้า|รถยนต์|มอเตอร์ไซค์|ไรเดอร์|คอนโด|ห้างสรรพสินค้า|ร้านสะดวกซื้อ|เซเว่น|อีเมล|ทีวี|โทรทัศน์|เครื่องบิน|สนามบิน|ประกันชีวิต|ประกันสุขภาพ/;
const SOC=/ลงเรียน|เรียนต่อ|ปวส|ปวช|มหาลัย|โรงเรียน|เปิดเรียน|ครูประจำชั้น|การบ้าน|แก๊งคอล|อ้างเป็นตำรวจ|สายแปลก|ทำงานพาร์ทไทม์|ฝึกงาน|งานประจำ|สมัครงาน|สัมภาษณ์งาน|เงินเดือน|ออฟฟิศ|บริษัท|หัวหน้างาน|ทำโอที|เลื่อนตำแหน่ง|ลาออกจากงาน|ประกัน|บัตรเครดิต|ธนาคาร|ผ่อนบ้าน|ผ่อนรถ|เงินกู้|ดอกเบี้ย|ไปเดท|แอปหาคู่|ห้างสรรพสินค้า|คอนเสิร์ต|ลางาน|ค่ารักษา|บัตรทอง|ประกันสังคม|งานแต่ง|ซองงานแต่ง|เทศกาลช้อป|ไลฟ์ขายของ|รับปริญญา|คอนโด|ค่าเช่า|ฉากตบกลางงาน|ทริป|ต้องมีงานทำ|หางาน|เปิดเทอม|สอบเข้า|มหาวิทยาลัย|รับปริญญา|ไลฟ์|ยอดวิว|ฟอลโลว์|อินฟลู|ภาษี|คอนโด|ค่าเช่า|รถไฟฟ้า|ประชุมทีม|ทำงานที่บริษัท/;
// ชีวิตสังคมสมัยใหม่ที่ไม่มีในโลกโบราณ/แฟนตาซี/ม่านหมอก (ไม่รวมคำที่โลกพวกนั้นมีจริง เช่น โรงเรียนเวท ธนาคาร ครู)
const MODSOC=/สมัครงาน|สัมภาษณ์งาน|เงินเดือน|ออฟฟิศ|บริษัท|ทำโอที|ประกันภัย|ประกันชีวิต|ประกันสุขภาพ|บัตรเครดิต|ผ่อนบ้าน|ผ่อนรถ|แอปหาคู่|ห้างสรรพสินค้า|คอนเสิร์ต|ยอดวิว|ฟอลโลว์|อินฟลู|คอนโด|ปวส|ปวช|มหาวิทยาลัย|มหาลัย|รับปริญญา|แก๊งคอล|ไรเดอร์|ฟรีแลนซ์|สตาร์ทอัพ/;
// เรื่องที่อธิบายเองว่าทำไมของต่างโลกโผล่ (ไม่กรอง)
const WHY=/ข้ามภพ|ทะลุมิติ|ข้ามมิติ|ต่างโลก|โลกเดิม|มาจากโลกอื่น|โลกอื่น|ชาติก่อน|ชาติหน้า|ภพหน้า|ความฝัน|ฝันเห็น|ในฝัน|ย้อนเวลา|ย้อนอดีต|นิมิต|ภาพลวง|ระบบ|หน้าจอสีฟ้า|ประตูมิติ|รอยแยก|ผู้มาจาก/;
const HUMAN=/ตำลึง|เงินเดือน|โรงเรียน|แต่งงาน|ร้านค้า|ซื้อขาย|ตลาด|สำนัก|หนังสือ|จดหมาย|โทรศัพท์|บริษัท|สอบ/;
const BEASTOK=/สัตว์|ฝูง|อสูร|ป่า|ล่า|เขี้ยว|กรงเล็บ|ถ้ำ|รัง|ลูกน้อย|นายพราน|มนุษย์/;
const L=[];const note=(w,t)=>{L.push({w,t:String(t).slice(0,60),k:key(),a:S?S.age|0:0});if(L.length>40)L.shift()};
// เหตุผลของการกรอง · คืน '' = ผ่าน
function why(text,o){const t=strip(text);if(!t)return'';if(WHY.test(t))return'';const k=key();o=o||{};
 if(isApoc()){if(APOC[sub()].test(t))return'';if(SOC.test(t))return'ชีวิตปกติในโลก'+sub()}
 if(ANCIENT()&&(TECH.test(t)||MODSOC.test(t)))return'ของยุคปัจจุบันในโลก'+k;
 if(MODERN()&&ANC.test(t)&&!OWN.test(t))return'ของยุทธภพในโลก'+k;
 if(k==='beast'&&o.anyWorld&&HUMAN.test(t)&&!BEASTOK.test(t))return'เรื่องมนุษย์ในร่างสัตว์';
 return''}
// พ่อแม่ที่ตายแล้วโทรมา/มาคุย
const PCALL=/(โทร(กลับ)?(ไป)?หา|โทรถึง|วิดีโอคอล(กับ|หา)?|กลับบ้านไปหา|ไปเยี่ยม|ขอเงิน|กอด)\s?(พ่อแม่|แม่|พ่อ)|(พ่อแม่|แม่|พ่อ)(โทรมา|ส่งข้อความ|ไลน์มา|ชวน|ถามว่า|บอกว่า|มาหา|มาเยี่ยม|ส่งเงิน)/;
function parentDead(t){try{const m=PCALL.exec(strip(t));if(!m)return false;const who=m[5]||m[6]||'';const P=(S.parents||[]).filter(Boolean);if(!P.length)return false;
 const alive=r=>P.some(p=>p.alive&&(!r||p.role===r||(r==='แม่'&&p.g==='หญิง')||(r==='พ่อ'&&p.g==='ชาย')));if(/ความทรงจำ|ป้ายวิญญาณ|หลุมศพ|ฝัน|วิญญาณ|ชาติก่อน|ตอนเด็ก|เมื่อก่อน|ครั้งสุดท้าย/.test(strip(t)))return false;
 if(who==='แม่')return !alive('แม่');if(who==='พ่อ')return !alive('พ่อ');return !alive('')}catch(e){return false}}

// ลูกของเราที่ไม่มีอยู่จริง (ผู้เล่นแจ้ง: ไม่มีลูกแต่ขึ้น "ลูกจะเปิดร้านบะหมี่")
const KIDREF=/ลูก(ชาย|สาว)?(แท้ๆ|แท้|คนโต|คนเล็ก|คนแรก)?\s?ของ(คุณ|ท่าน)|หลานคนแรก|ร้านของลูก|ลายมือลูก|ลูกที่หายไป|ลูกเดินออกจากบ้าน|หลาน(ชาย|สาว)?ของ(คุณ|ท่าน)/;
const KIDOK=/คือลูกของคุณ|ลูกที่คุณไม่รู้|ลูกนอกสมรส|ลูกลับ|สายเลือดของคุณ|ลูกหลาน|ปู่ย่า|ทายาทรุ่น|เกิด|คลอด|ลืมตาดูโลก|ตั้งชื่อ|รับเลี้ยง|ลูกศิษย์|ลูกน้อง|ลูกค้า|ลูกทีม|ลูกมือ|ลูกบุญธรรมที่จะรับ|อยากมีลูก|ไม่มีลูก|ตั้งครรภ์|ท้อง|ฝัน|ชาติก่อน|ลูกของ(เขา|เธอ|นาง|มัน|ศัตรู|คนอื่น|เพื่อน)/;
function hasKid(){try{if((S.children||[]).some(c=>c&&c.alive!==false))return true;if((+S.kids||0)>0)return true;const M=S.mw;if(M&&(M.kids||[]).length)return true;if(M&&M.sky&&M.sky.fam&&(M.sky.fam.kids||[]).length)return true;if(M&&M.fog&&M.fog.kid)return true;if(S._rp&&(S._rp.kids|0)>0)return true}catch(e){return true}return false}
function noKid(t){try{const x=strip(t);return KIDREF.test(x)&&!KIDOK.test(x)&&!hasKid()}catch(e){return false}}

// คู่ชีวิตที่ไม่มีอยู่จริง
const SPREF=/(คู่ชีวิต|สามี|ภรรยา|คู่ครอง)(ของคุณ|ของท่าน)|(ภรรยา|สามี)คุณ(?!ภาพ)/;
const SPOK=/แต่งงาน|หมั้น|ขอ(คุณ)?แต่ง|ในอนาคต|จะเป็น|อดีต|เคยเป็น|ฝัน|ชาติก่อน|จากไป|เสียชีวิต|หม้าย|หย่า|ของ(เขา|เธอ|นาง|มัน|เพื่อน)/;
function hasSp(){try{if(S.spouse&&!(typeof S.spouse==='object'&&S.spouse.alive===false))return true;if(S.mw&&S.mw.sp)return true;if(S._rp&&(S._rp.P||[]).some(p=>p&&(p.st==='wed'||p.st==='eng')))return true;if(S.married)return true}catch(e){return true}return false}
function noSp(t){try{const x=strip(t);return SPREF.test(x)&&!SPOK.test(x)&&!hasSp()}catch(e){return false}}
// ออฟฟิศ/ที่ทำงาน ตอนไม่มีงาน (ผู้เล่นแจ้ง: ว่างงานแต่ขึ้นเพื่อนในออฟฟิศ · เด็ก 7 ขวบได้ของจากเพื่อนร่วมงาน)
const JOBW=[[/ทุกคนในออฟฟิศ/g,'ทุกคนรอบตัว'],[/เพื่อนในออฟฟิศ/g,'เพื่อน'],[/เพื่อนร่วมงาน/g,'เพื่อน'],[/รสกาแฟในออฟฟิศ/g,'รสกาแฟร้านประจำ'],[/ถนนหน้าที่ทำงาน/g,'ถนนหน้าบ้าน'],[/ที่ทำงาน(ของ)?คุณ/g,'ที่อยู่ของคุณ'],[/หน้าที่ทำงาน(คุณ)?/g,'หน้าบ้านคุณ'],[/(ใน|ที่)ออฟฟิศ/g,'แถวบ้าน']];
const JOBTEST=/ออฟฟิศ|เพื่อนร่วมงาน|หน้าที่ทำงาน|ที่ทำงาน(ของ)?คุณ/;
function jobless(){try{if(!/^mw/.test(key())||!S.mw)return false;const M=S.mw;if(M.job)return false;if(M.H&&M.H.ret)return false;return true}catch(e){return false}}
const fixJob=h=>{let x=String(h);for(const [a,b] of JOBW)x=x.replace(a,b);return x};
const KIDJOB=/เสนองาน|เงินเดือนสูง|สมัครงาน|รับเข้าทำงาน|ชวนไปทำงาน|ทำงานกับ(เขา|ฉัน|ผม)/;

// ---------- ② เหตุการณ์ข้อมูล ----------
function ev(e){if(OFF||!e||!S)return true;try{const t=(e.t||'')+' '+(e.x||'');
 if(e.sw){const s=sub()||key();return [].concat(e.sw).includes(s)}
 if(isApoc()&&e.w!=='*'&&(e.w||[]).includes('mw')&&!APOC[sub()].test(strip(t))&&!/^r20|^rz_|^mgf_/.test(e.id||'_')){note('ev-apoc',e.id);return false}
 if(isApoc()&&e.w!=='*'&&(e.w||[]).includes('mw')&&/^(rz_|mgf_)/.test(e.id||'')&&SOC.test(strip(t))){note('ev-apoc',e.id);return false}
 const k=key();if((k==='fan'||k==='fog')&&e.need&&/^wk_/.test(e.need)&&e.need!=='wk_'+k)return false;
 const r=why(t,{anyWorld:e.w==='*'})||(noKid(t)?'ลูกที่ไม่มีอยู่จริง':'')||(noSp(t)?'คู่ชีวิตที่ไม่มีอยู่จริง':'');if(r){note('ev '+r,e.id);return false}return true}catch(x){return true}}

// ---------- ③ หน้าต่างเหตุการณ์ + บันทึกชีวิต จากระบบอื่น ----------
let lastWhy=0;
try{H.filter('choice','wgate',a=>{if(OFF||!a||!S||!S.alive)return a;try{const t=(a.title||'')+' '+(a.text||'');if(WHY.test(strip(t)))lastWhy=Date.now();
 if(window._wgNext){window._wgNext=0;return a}
 try{const wb=document.getElementById('wrB');if(window._wrOn&&wb&&wb.isConnected&&getComputedStyle(wb).display!=='none'){note('ch ระหว่างข้ามโลก',a.title);return false}}catch(e){}
 const r=why(t)||(parentDead(t)?'พ่อแม่ที่ตายแล้ว':'')||(noKid(t)?'ลูกที่ไม่มีอยู่จริง':'')||(noSp(t)?'คู่ชีวิตที่ไม่มีอยู่จริง':'')||((S.age|0)<15&&KIDJOB.test(strip(t))?'งานผู้ใหญ่ตอนเป็นเด็ก':'');if(r){note('ch '+r,a.title);return false}
 if(jobless()&&JOBTEST.test(t)){note('ch ออฟฟิศตอนว่างงาน',a.title);a=Object.assign({},a,{title:fixJob(a.title||''),text:fixJob(a.text||''),opts:Array.isArray(a.opts)?a.opts.map(o=>o&&typeof o.t==='string'?Object.assign(o,{t:fixJob(o.t)}):o):a.opts})}}catch(e){}return a})}catch(e){}
try{H.filter('feed','wgate',a=>{if(OFF||!a||!S||!S.alive||Date.now()-lastWhy<6000)return a;try{const t=strip(a.html);if(!t||WHY.test(t))return a;
 if(ANCIENT()&&(TECH.test(t)||MODSOC.test(t))){note('feed tech',t);return null}if(isApoc()&&SOC.test(t)&&!APOC[sub()].test(t)){note('feed apoc',t);return null}if(parentDead(t)){note('feed parent',t);return null}if(jobless()&&JOBTEST.test(t)){note('feed ออฟฟิศตอนว่างงาน',t);return Object.assign({},a,{html:fixJob(a.html)})}}catch(e){}return a})}catch(e){}

// ---------- ③b เหตุการณ์ที่ค้างคิวจากชีวิตก่อน (บอตเจอ: สอบเลื่อนขั้นของชีวิตเก่าขึ้นตอนเกิดใหม่อายุ 0) ----------
try{H.on('death','wgate-q',()=>{try{if(choice._q&&choice._q.length){note('q ชีวิตเก่า '+choice._q.length,'death');choice._q=[]}}catch(e){}})}catch(e){}
try{H.on('life','wgate-q',()=>{try{if(choice._q)choice._q=choice._q.filter(q=>q&&(!q[3]||q[3]===S));if(choice._cur&&choice._cur._S&&choice._cur._S!==S){choice._cur=null}}catch(e){}})}catch(e){}

setInterval(()=>{try{if(window._wrOn&&modalOpen&&document.getElementById('modal').dataset.k==='choice'&&document.getElementById('wrB')){choice._cur=null;closeM();note('ปิดเหตุการณ์ค้างตอนข้ามโลก','wr')}}catch(e){}},900);
// ---------- ④ หยุดแล้วหยุดจริง ----------
let tapT=0,defer=0;document.addEventListener('pointerdown',()=>{tapT=Date.now()},{capture:true,passive:true});document.addEventListener('keydown',()=>{tapT=Date.now()},{capture:true,passive:true});
// เรื่องสำคัญ/ตอนต่อที่ผู้เล่นเริ่มเอง (ทัณฑ์สวรรค์ระลอกถัดไป ทะลวง ฯลฯ) ไม่พักไว้ · เดิมระลอกที่ 4 หลังมินิเกมถูกพักแบบมองไม่เห็น (แถบเรื่องรอซ่อน) → ขึ้นโลกเทพไม่ได้
const bigCh=()=>{try{const c=choice._cur;if(!c)return false;const t=strip(c.title);if(/ทัณฑ์|ระลอก|ทะลวง|เหาะ|ขึ้นสู่|ก้าวข้าม/.test(t))return true;const B=window._beat;return !!(B&&B.IMP&&B.IMP.test(t))}catch(e){return false}};
function hold(){try{return !!(window._uLock&&paused&&S&&S.alive&&!(typeof auto!=='undefined'&&auto))&&Date.now()-tapT>900}catch(e){return false}}
try{if(typeof choiceShow==='function'&&!choiceShow._wg){const _cs=choiceShow;window.choiceShow=function(){if(hold()&&!bigCh()){try{choice._min=true;pendBar()}catch(e){}if(!defer)defer=setInterval(()=>{try{if(!choice._cur){clearInterval(defer);defer=0;return}if(!hold()){clearInterval(defer);defer=0;try{choice._min=false;pendBar()}catch(e){}_cs.apply(window,[])}}catch(e){clearInterval(defer);defer=0}},400);return}return _cs.apply(this,arguments)};window.choiceShow._wg=1}}catch(e){}

// ---------- ⑤ ✋ กดเพิ่มอายุเอง ----------
let MAN=String(LSg('murim_manual',0))==='1';
const setBtns=()=>{try{const sb=document.getElementById('spdBtn'),pb=document.getElementById('pauseBtn');if(MAN){if(sb&&sb.textContent!=='✋')sb.textContent='✋';if(pb){const t=paused?'+1 ปี':'⏸';if(pb.textContent!==t)pb.textContent=t;pb.classList.toggle('wgMan',true)}}else if(pb)pb.classList.remove('wgMan')}catch(e){}};
try{const _cy=window.cycleSpeed;window.cycleSpeed=function(){if(MAN){MAN=false;LSs('murim_manual',0);try{speed=.5}catch(e){}try{render()}catch(e){}try{toast('▶ เดินอัตโนมัติตามความเร็ว')}catch(e){}return}
 let r;const before=(()=>{try{return speed}catch(e){return null}})();r=_cy.apply(this,arguments);try{if(before===0){MAN=true;LSs('murim_manual',1);speed=1;try{render()}catch(e){}if(S&&S.alive&&!paused)_pzLock('โหมดกดเอง');toast('✋ โหมดกดเพิ่มอายุเอง: กด "+1 ปี" เมื่ออ่านจบ')}}catch(e){}setBtns();return r}}catch(e){}
// เดินหลายปีรวด: กดค้างปุ่มกลาง → +1 / +10 / +100 / เดินจนมีเรื่อง · หยุดเองเมื่อมีหน้าต่างเหตุการณ์ หรือครบจำนวน
let RUN=0;
try{H.on('year','wgate-manual',()=>{try{if(!MAN||!S||!S.alive||(typeof auto!=='undefined'&&auto))return;if(RUN>1){RUN--;return}RUN=0;spdBack();_pzLock('โหมดกดเอง');setBtns()}catch(e){}})}catch(e){}
try{H.filter('choice','wgate-run',a=>{if(RUN&&a){RUN=0;spdBack();try{if(MAN)setTimeout(()=>{try{if(MAN&&S&&S.alive&&!paused){_pzLock('มีเรื่องเกิดขึ้น');setBtns()}}catch(e){}},50)}catch(e){}}return a})}catch(e){}
let SPD0=null;const spdBack=()=>{try{if(SPD0!=null){speed=SPD0;SPD0=null}}catch(e){}};
function runN(n){RUN=n;try{if(n>1){if(SPD0==null)SPD0=speed;speed=Math.max(+speed||1,n>=100?64:16)}}catch(e){}try{if(paused)_pzRes('โหมดกดเอง +'+(n>=1e6?'∞':n),1);render()}catch(e){}setBtns()}
let lp=0,pop=null;const closePop=()=>{if(pop){pop.remove();pop=null}};
function openPop(){closePop();const pb=document.getElementById('pauseBtn');if(!pb)return;const r=pb.getBoundingClientRect();pop=document.createElement('div');pop.id='wgRun';
 pop.innerHTML=[['+1 ปี',1],['+10 ปี',10],['+100 ปี',100],['⏩ เดินจนมีเรื่อง',1e9]].map(x=>`<button type="button" data-n="${x[1]}">${x[0]}</button>`).join('');document.body.appendChild(pop);
 pop.style.left=Math.max(8,Math.min(innerWidth-208,r.left+r.width/2-100))+'px';pop.style.bottom=(innerHeight-r.top+8)+'px';
 pop.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();const n=+b.dataset.n;closePop();runN(n)});setTimeout(()=>document.addEventListener('pointerdown',function f(ev){if(pop&&!pop.contains(ev.target)){closePop();document.removeEventListener('pointerdown',f,true)}},true),0)}
try{const pb=document.getElementById('pauseBtn');pb.addEventListener('pointerdown',()=>{if(!MAN)return;clearTimeout(lp);lp=setTimeout(()=>{lp=-1;openPop()},450)});['pointerup','pointerleave','pointercancel'].forEach(k=>pb.addEventListener(k,()=>{if(lp>0)clearTimeout(lp)}));
 pb.addEventListener('click',e=>{if(lp===-1){lp=0;e.stopImmediatePropagation();e.preventDefault()}else if(MAN&&!paused&&RUN>1){RUN=0;spdBack()}},true)}catch(e){}
try{const pb0=document.getElementById('pauseBtn');new MutationObserver(()=>{if(MAN)setBtns()}).observe(pb0,{childList:true,characterData:true,subtree:true});const sb0=document.getElementById('spdBtn');if(sb0)new MutationObserver(()=>{if(MAN)setBtns()}).observe(sb0,{childList:true,characterData:true,subtree:true})}catch(e){}
const st=document.createElement('style');st.textContent='#pauseBtn.wgMan{font-size:14px!important;font-weight:800;white-space:nowrap}#wgRun{position:fixed;z-index:9990;width:200px;display:grid;gap:6px;padding:8px;border-radius:14px;background:#1c1929;border:1px solid #3a3354;box-shadow:0 10px 28px #0008}#wgRun button{min-height:44px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0a;color:#eee7d7;font:inherit;font-size:15px}';document.head.appendChild(st);
setBtns();
window._wg={key,sub,ev,why,parentDead,noKid,hasKid,noSp,hasSp,jobless,fixJob,log:L,get manual(){return MAN},runN:n=>{try{runN(n)}catch(e){}}};
})()}catch(e){console.error('wgate',e)}
try{wReady('wgate')}catch(e){}
try{wLoad('wlock').catch(()=>{});wLoad('mgauto').catch(()=>{})}catch(e){} // 🔒 อยู่โลกเดียว (w/wlock.js) · 🎮 ระบบเล่นมินิเกมให้ (w/mgauto.js)
