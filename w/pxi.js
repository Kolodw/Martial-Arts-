// 🔎 pxi.js — กฎอ่านข้อความ → ภาพฉาก (ไม่มีส่วนวาด · ใช้ได้ทั้งในเกมและในเครื่องตรวจ tools/test/sc.mjs / ev.mjs)
//  หลัก: "ฉากว่างดีกว่าฉากผิด" — จับเฉพาะคำที่บอกชัดว่ามีสิ่งนั้นอยู่ในเหตุการณ์จริง
//  infer(ข้อความ, K) · K = {master:'ชื่ออาจารย์', nem:'ชื่อคู่แค้น', xfoe:['ชื่อศัตรูข้ามชาติ'], parents:true/false, spouse:'ชื่อ', kids:['ชื่อ'], npc:'ชื่อตัวละครของเหตุการณ์'}
//  คืน {sc, why} · why = เหตุผลทีละข้อ (คำที่จับได้) ไว้แสดงในป้าย "ฉากนี้มาจาก…" และรายงานตรวจ
(function(G){
// คำเปรียบเทียบ: ถ้าคำที่จับได้อยู่หลังคำพวกนี้ (ไม่เกิน 10 ตัวอักษร) ไม่นับ
const CMP=/(ราวกับ|ราว|ดั่ง|ดุจ|ประดุจ|เหมือน|เสมือน|คล้าย|เปรียบ)[^\s]{0,10}$/,NEG=/(ไม่มี|ไร้|ไม่เจอ|ไม่พบ|ไม่ใช่|ปราศจาก|ไม่เคยมี|ไม่เห็น)[^\s]{0,6}$/;
function hit(re,t){re.lastIndex=0;const g=new RegExp(re.source,'g');let m;while((m=g.exec(t))){{const pre=t.slice(Math.max(0,m.index-12),m.index);if(!CMP.test(pre)&&!NEG.test(pre))return m[0]};if(m[0]==='')g.lastIndex++}return null}
// 📍 สถานที่ของเหตุการณ์ (sc.loc · วาดใน pxe.js locDraw) — เฉพาะคำที่บอกชัดว่าเรื่องเกิดที่นั่น
const LOC=[['prison',/ห้องขัง|ลูกกรง|เรือนจำ|ในคุก|เข้าคุก|ติดคุก|ขังเดี่ยว|ห้องสอบสวน/],['cave',/ดันเจี้ยน|ในถ้ำ|ปากถ้ำ|ถ้ำลับ|อุโมงค์|ห้องใต้ดิน|ในเหมือง/],['court',/ท้องพระโรง|ราชสำนัก|พระราชวัง|ห้องพิจารณาคดี|ศาลสวรรค์|ขึ้นศาล|ศาลตัดสิน|ศาลยุติธรรม|บัลลังก์/],
 ['ship',/ยานอวกาศ|ยานขนส่ง|สถานีอวกาศ|สะพานบังคับการ|บนยาน|ในยาน/],['alley',/ตรอก|ซอยมืด|หมอกหนา|หมอกลงหนัก/],['shelter',/ที่หลบภัย|หลุมหลบภัย|บังเกอร์|ค่ายผู้ลี้ภัย/],
 ['heaven',/สวรรค์|แดนเทพ|ตำหนักเทพ|ประตูสวรรค์|วิหารเทพ/],['sea',/กลางทะเล|มหาสมุทร|บนเรือ|ทะเลลึก|เรือล่ม|ชายฝั่งทะเล/],['lab',/ห้องแล็บ|ห้องทดลอง|แล็บ/]];
const LOCN={prison:'คุก',cave:'ถ้ำ/ดันเจี้ยน',court:'ราชสำนัก/ศาล',ship:'ยานอวกาศ',alley:'ตรอกหมอก',shelter:'ที่หลบภัย',heaven:'สวรรค์',sea:'ทะเล',lab:'ห้องทดลอง'};
// บทบาทคนแปลกหน้า (ต้องเป็นคำนามชัดๆ ไม่ใช่คำกริยา)
const ROLE=[
 ['beggar',/ขอทาน(?!ขอ)/],
 ['merchant',/พ่อค้า|แม่ค้า|คาราวานสินค้า|เถ้าแก่/],
 ['monk',/หลวงจีน|ภิกษุ|พระสงฆ์|พระธุดงค์|หลวงพ่อ|สามเณร/],
 ['taoist',/นักพรต|นักบวชเต๋า|นักบวช/],
 ['soldier',/ทหาร(?!ม้า)|องครักษ์|ผู้คุม|ทหารยาม/],
 ['police',/ตำรวจ|สารวัตร/],
 ['bandit',/โจร(?!กรรม)|กลุ่มโจร|มือสังหาร|นักฆ่า/],
 ['official',/ขุนนาง|ข้าหลวง|เจ้าเมือง|นายอำเภอ/],
 ['doctor',/หมอยา|หมอเทวดา|แพทย์|หมอ(?=\s|ประจำ|ชรา|หนุ่ม|สาว|ตรวจ|บอก)/],
 ['elder',/ชายชรา|หญิงชรา|ยายแก่|ตาแก่|ผู้เฒ่า|พรานแก่|พรานเฒ่า|เฒ่า(?=[ก-๙]{2,})/],
 ['teacher',/คุณครู|ครูประจำชั้น|ครู(?=ที่|สอน|ใหญ่|บอก|เรียก|ของ)/],
 ['beauty',/หญิงสาว|สาวงาม|แม่นาง/],
 ['youth',/ชายหนุ่ม|หนุ่มน้อย|ชายแปลกหน้า|หญิงแปลกหน้า|คนแปลกหน้า|เพื่อนสนิท|เพื่อนวัยเด็ก|ศิษย์คนเดิม|ศิษย์คนนั้น|ศิษย์ของคุณ/],
 ['child',/เด็กน้อย|เด็กกำพร้า|เด็กหลงทาง|เด็กชาย|เด็กหญิง/]];
const CROWD=[['wedding',/งานแต่ง|พิธีแต่ง|วิวาห์|เข้าหอ|ยกขันหมาก/],['funeral',/งานศพ|พิธีศพ|ฝังศพ|ไว้ทุกข์|เผาศพ/],['arena',/ลานประลอง|เวทีประลอง|การประลองยุทธ์|ศึกชิงอันดับ|ทัวร์นาเมนต์/],['festival',/เทศกาล|งานวัด|งานรื่นเริง|โคมลอย/]];
// อากาศ: เฉพาะประโยคเล่าเหตุการณ์
const WXR=[['snow',/หิมะ(ตก|โปรย|ปกคลุม|หนา|กองสูง|ถล่ม|โพลน)|พายุหิมะ|ฤดูหนาว(ปีนั้น|มาถึง|ปีนี้)|หนาวจัดจน/],['rain',/ฝน(ตก|กระหน่ำ|ห่าใหญ่|ไม่หยุด|เทลงมา|ชุก)|พายุฝน|น้ำท่วม|มรสุม/],['leaves',/ใบไม้(ร่วง|เปลี่ยนสี)|ฤดูใบไม้ร่วง/],['petals',/ดอก(ท้อ|ซากุระ|เหมย)(บาน|ร่วง|โปรย)|ฤดูใบไม้ผลิ/]];
// พ่อแม่: ต้องเป็นพ่อแม่ของตัวเราชัดๆ
const PAR=/พ่อแม่(ของ)?(คุณ|เจ้า)|ท่านพ่อ|ท่านแม่|(พ่อ|แม่|บิดา|มารดา)ของ(คุณ|เจ้า)|^\s*(👪\s*)?(พ่อแม่|พ่อ|แม่|บิดา|มารดา)\s?(ดุ|บอก|เล่า|ยิ้ม|ร้องไห้|กอด|ป่วย|สอน|พา|ถาม|หัวเราะ|เย็บ|ทำ|ซื้อ|ให้|ตี|ปลอบ|อุ้ม|เรียก|ภูมิใจ|เป็นห่วง|มา|พูด)/;
const MASTER_ANY=/อาจารย์|ผู้อาวุโส|ปรมาจารย์/,MASTER_ME=/อาจารย์(ของ)?(คุณ|เจ้า)/;
const NEM=/คู่แค้น|คู่อาฆาต|ศัตรูเก่า|ศัตรูคู่/;
const R={mem:/ระลึกถึง|ย้อนนึกถึง|หวนนึกถึง|หวนคิดถึง|นึกถึงวัน|ภาพ(ใน)?อดีตย้อน|ความทรงจำ(เก่า|วัยเด็ก)?\s?(ย้อน|ผุด|ไหล|พรั่งพรู)/,back:/กลับไปที่|หวนคืน|กลับมาที่เดิม|กลับบ้านเกิด|บ้านเก่า|ที่เดิมอีกครั้ง/,past:/(จำ|ฝัน|เห็น|นึก|ระลึก|ความทรงจำ)[^\s]{0,10}(ชาติก่อน|อดีตชาติ|ชาติที่แล้ว|ชาติปางก่อน)|(ชาติก่อน|อดีตชาติ)[^\s]{0,8}(ย้อน|ผุด|กลับมา|ตื่น)/,
 storm:/เตรียม(ตัว|พร้อม)(ก่อน|สำหรับ)?(ศึก|ประลอง|รบ|ฝ่าทัณฑ์)|ก่อน(ศึก|การประลอง|ฝ่าทัณฑ์|ออกรบ)|คืนก่อนศึก|ศึกใหญ่ใกล้เข้ามา/,
 bolts:/(ฝ่า|ผ่าน|รับ|เผชิญ|ต้าน)ทัณฑ์|สายฟ้าทัณฑ์|ทัณฑ์(สวรรค์|ฟ้า|อัสนี|สายฟ้า)\s?(ฟาด|ผ่า|ลง|กระหน่ำ|โหม|สาย)/,brew:/หลอมโอสถ|ปรุงยา|หลอมยา|เตาโอสถ|กลั่นยา|หลอมเม็ดยา/,
 burn:/ไฟป่า|ป่า[^\s]{0,10}(ไหม้|มอดไหม้|วอด)/,raid:/(ปล้น|เผา|บุก|ถล่ม)[^\n]{0,16}(หมู่บ้าน|ตำบล)|(หมู่บ้าน|ตำบล)[^\n]{0,16}(ถูกปล้น|ถูกเผา|พังพินาศ|ราบเป็นหน้ากลอง)/,
 show:/ได้(รับ)?\s*(ดาบ|กระบี่|ทวน|หอก|ง้าว|กระบอง)|มอบ(ดาบ|กระบี่)(ให้|แก่)/};
const ACT=[['flee',/หนี|ถอย|เลี่ยง|วิ่ง(?!เข้า)|หลบไป|หลบหน้า/],['help',/ช่วย|ยื่นมือ|รักษา|แบ่ง|ปลอบ|โอบ|ให้(เงิน|ข้าว|อาหาร|ยา|ที่พัก)/],['fight',/สู้|โจมตี|ประลอง|ฟัน|ท้า(?!ว)|ลงมือ|ปะทะ|ตอบโต้/],
 ['bow',/คำนับ|ขอโทษ|ยอม(รับ|แพ้)|ก้มหัว|คุกเข่า|ขอบคุณ|ขอขมา/],['refuse',/ปฏิเสธ|ไม่รับ|เมิน|เพิกเฉย|ไม่สน|เดินผ่าน|ปล่อยไว้|ไม่ยุ่ง/],['take',/รับ(เงิน|ของ|รางวัล|ไว้)|เก็บไว้|ยึด|ขโมย|ฉก|ซื้อ/]];
const RN={nem:'คู่แค้น',xfoe:'ศัตรูข้ามชาติ',master:'อาจารย์',parents:'พ่อแม่',spouse:'คู่ชีวิต',kid:'ลูก',npc:'ตัวละครในเรื่อง',beggar:'ขอทาน',merchant:'พ่อค้า',monk:'พระ',taoist:'นักพรต',soldier:'ทหาร',police:'ตำรวจ',bandit:'โจร',official:'ขุนนาง',doctor:'หมอ',teacher:'ครู',elder:'ผู้เฒ่า',beauty:'หญิงสาว',youth:'คนแปลกหน้า',child:'เด็ก'};
const CN={wedding:'งานแต่ง',funeral:'งานศพ',arena:'ลานประลอง',festival:'เทศกาล'},WN={snow:'หิมะ',rain:'ฝน',leaves:'ใบไม้ร่วง',petals:'ดอกไม้ผลิ'};
function infer(t,K){K=K||{};t=String(t||'');const sc={},why=[],who=[];const add=(r,w)=>{if(who.length<3&&!who.includes(r)){who.push(r);why.push(`${RN[r]}: “${w}”`)}};
 if(K.nem&&t.includes(K.nem))add('nem',K.nem);else{const m=hit(NEM,t);if(m&&K.nem)add('nem',m)}
 for(const n of K.xfoe||[])if(n&&t.includes(n)){add('xfoe',n);break}
 if(K.master&&t.includes(K.master))add('master',K.master);else{const m=hit(MASTER_ME,t);if(m&&K.master)add('master',m);else{const a=hit(MASTER_ANY,t);if(a)add('elder',a)}}
 if(K.parents){const m=hit(PAR,t);if(m)add('parents',m.trim())}
 if(K.spouse&&t.includes(K.spouse))add('spouse',K.spouse);
 for(const n of K.kids||[])if(n&&t.includes(n)){add('kid',n);break}
 if(K.npc&&t.includes(K.npc))add('npc',K.npc);
 for(const [k,re] of ROLE){const m=hit(re,t);if(m)add(k,m)}
 // "ขอทานเฒ่า" "หมอชรา" = คนเดียวกัน ไม่ใช่สองคน
 if(who.includes('elder')&&who.some(r=>r!=='elder'&&ROLE.find(z=>z[0]===r)&&new RegExp('('+ROLE.find(z=>z[0]===r)[1].source+')\\s?(เฒ่า|ชรา|แก่)').test(t))){const k=who.indexOf('elder');who.splice(k,1);why.splice(why.findIndex(w=>w.startsWith(RN.elder)),1)}
 if(who.length)sc.who=who;
 for(const [k,re] of CROWD){const m=hit(re,t);if(m){sc.crowd=k;why.push(`${CN[k]}: “${m}”`);break}}
 for(const [k,re] of WXR){const m=hit(re,t);if(m){sc.wx=k;why.push(`${WN[k]}: “${m}”`);break}}
 const one=(k,lab,v)=>{const m=hit(R[k],t);if(m){sc[k]=v==null?1:v;why.push(`${lab}: “${m}”`)}return m};
 one('mem','ความทรงจำ');one('back','กลับที่เดิม');one('past','ชาติก่อน');one('storm','ก่อนศึก');one('show','ได้อาวุธ');
 if(hit(R.bolts,t)&&!/เตรียม|ใกล้เข้ามา|อีก\s?\d+\s?ปี|ถ้าจะ|วางแผน/.test(t)){const m=t.match(/(\d+)\s*(สาย|ครั้ง|ระลอก|ลูก|ชั้น)/);sc.bolts=m?Math.min(9,+m[1]):3;why.push(`สายฟ้าทัณฑ์ ${sc.bolts} สาย${m?`: “${m[0]}”`:' (เนื้อเรื่องไม่บอกจำนวน)'}`)}
 if(hit(R.brew,t)){sc.brew=/ล้มเหลว|ระเบิด|ไหม้|เสียหาย|พัง/.test(t)?'bad':/ล้ำค่า|สูงสุด|ชั้นเลิศ|ระดับสูง|สมบูรณ์|ทองคำ/.test(t)?'gold':'good';why.push(`หลอมโอสถ (${{bad:'ล้มเหลว',gold:'ชั้นเลิศ',good:'ปกติ'}[sc.brew]})`)}
 for(const [k,re] of LOC){const m=hit(re,t);if(m){sc.loc=k;why.push(`สถานที่ ${LOCN[k]}: “${m}”`);break}}
 {const b=hit(R.burn,t);if(b){sc.place='burn';why.push(`ป่าไหม้: “${b}”`)}else{const r=hit(R.raid,t);if(r){sc.place='raid';why.push(`หมู่บ้านถูกปล้น: “${r}”`)}}}
 return{sc,why}}
function act(t){t=String(t||'');for(const [k,re] of ACT){const m=hit(re,t);if(m)return{k,w:m}}return null}
// ใช้ในเครื่องตรวจ: ข้อความนี้พูดถึงสิ่งที่ใส่ไว้ใน sc จริงไหม
function supports(k,v,t){t=String(t||'');
 if(k==='who'){if(v==='npc')return/\{npc\}/.test(t);if(v==='nem')return NEM.test(t);if(v==='master')return MASTER_ANY.test(t);if(v==='parents')return PAR.test(t)||/พ่อ|แม่/.test(t);if(v==='spouse')return/ภรรยา|สามี|คู่ชีวิต|คนรัก|คู่ครอง/.test(t);if(v==='kid')return/ลูก|บุตร/.test(t);
  if(v==='xfoe')return/ชาติก่อน|ศัตรู/.test(t);if(v==='elder'&&MASTER_ANY.test(t))return true;if(v==='youth'&&/ศิษย์|เพื่อน|\{pv[A-Z]\}/.test(t))return true;const r=ROLE.find(x=>x[0]===v);return!!(r&&r[1].test(t))}
 if(k==='loc'){const r=LOC.find(x=>x[0]===v);return!!(r&&r[1].test(t))}
 if(k==='crowd'){const r=CROWD.find(x=>x[0]===v);return!!(r&&r[1].test(t))}if(k==='wx'){const r=WXR.find(x=>x[0]===v);return!!(r&&(r[1].test(t)||(v==='snow'?/หิมะ|หนาว/:v==='rain'?/ฝน|พายุ/:v==='leaves'?/ใบไม้/:/ดอก/).test(t)))}
 if(k==='bolts')return R.bolts.test(t)||/สายฟ้า|ฟ้าผ่า/.test(t);if(k==='brew')return R.brew.test(t)||/โอสถ|ยา/.test(t);if(k==='place')return(v==='burn'?/ไฟ|ไหม้|เผา/:/ปล้น|เผา|บุก|พัง/).test(t);
 if(k==='mem')return/นึก|จำ|ความทรงจำ|อดีต|จดหมาย/.test(t);if(k==='back')return/กลับ|ที่เดิม|บ้านเก่า/.test(t);if(k==='past')return/ชาติ/.test(t);if(k==='storm')return/ศึก|ประลอง|พายุ|ฟ้า|รบ|ไฟ|ล่า|ภัย/.test(t);if(k==='show')return/ดาบ|กระบี่|ทวน|หอก|อาวุธ/.test(t);
 return true}
G._pxi={infer,act,supports,ROLE,CROWD,WXR,RN,CN,WN,hit,LOC,LOCN};
try{if(typeof wReady==='function')wReady('pxi')}catch(e){}
})(typeof window!=='undefined'?window:globalThis);
