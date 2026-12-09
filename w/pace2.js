// ============================================================
// /w/pace2.js 📖 อ่านง่าย (คู่กับ w/pace.js ⏳ จำกัดเรื่องจรต่อปี ของอีกเซสชัน) — "เหตุการณ์มาเยอะจนอ่านไม่ทัน" (ทุกโลกทุกโหมด)
//  วัดจริงก่อนแก้ (ยุทธภพ ×1 อ่าน 1.5 วิแล้วกด 2 นาที): 13 ปี · บันทึก 112 บรรทัด · ตัวเลือก 20 · เกาะเด้ง 26
//  ระดับ LS murim_read: easy 📖 อ่านสบาย · normal ⚖️ ปกติ · full 🔥 เต็มอิ่ม (ไม่ตั้ง = 3 ชีวิตแรก easy นอกนั้น normal)
//  1) ✂️ ฉากฤดู/เทศกาลซ้ำ: ปีละ 1 บรรทัดต่อชนิด (หลายระบบเขียนฉากฤดูของตัวเอง) — ทุกระดับ
//  2) 🔕 เกาะเงียบระหว่างเล่น: แจ้งเตือนระบบ (เช็คอิน ภารกิจ ตลาด ภัยประจำสัปดาห์ ความคืบหน้า x/y) → เข้ากระดิ่ง/ประวัติเกาะ ไม่เด้ง
//     คำแนะนำ 💡/👴 เด้งได้ 1 ครั้งต่อ 20 วิ (easy 30 วิ) ที่เหลือรอคิว · ห่อ island ชั้นนอกสุด (ไม่อยู่ในรายการห้าม) — easy/normal
//  3) 🫧 เรื่องเล็กยุบใต้หัวปี: ฉากฤดู/เทศกาล ไดอารี่ ความคิด ลมปราณมั่นคงขึ้น ข่าวเพื่อนร่วมรุ่น ข่าวยุทธภพ ฯลฯ → class pcMin (ซ่อน)
//     หัวปีขึ้น "＋N เรื่องเล็ก" แตะ = กาง/หุบ (H.filter feed) — easy/normal
//  4) ⏱️ จังหวะอ่าน: ความเร็ว ×1 ไม่ออโต้ → ปีที่ข้อความเยอะยืดเวลาเอง (CFG.len ชั่วคราวต่อปี · เคารพค่าที่ผู้เล่นตั้งเอง) — easy/normal
//  5) 🎲 ธีมเดียวกันซ้ำภายใน 10 ปีไม่ขึ้น (สัตว์บาดเจ็บ เด็กจมน้ำ ขอทาน ยอดฝีมือเร้นกาย …) · เรื่องสำคัญ (IMP) ไม่ถูกตัด — easy/normal
//     โควตาเรื่องจรต่อปีอยู่ใน w/pace.js (LS murim_pace 2/3/5/0) · เลือกระดับที่นี่ = ตั้งโควตานั้นให้ด้วย (easy 2 · normal 3 · full 0)
//  ไม่ห่อฟังก์ชันกลาง (ใช้ H.filter choice/feed · H.on year/life)
// ============================================================
try{(()=>{if(window._pace2)return;
const D=document,$i=id=>D.getElementById(id);
const LSg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const strip=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const live=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
const inGame=()=>{const g=$i('game');return !!(g&&g.classList.contains('on'))&&live()};
function lvl(){const v=LSg('murim_read',null);if(v==='easy'||v==='normal'||v==='full')return v;const n=+((LSg('murim_stats',{})||{}).lives||0);return n<3?'easy':'normal'}
const on=()=>lvl()!=='full';
const L={easy:{cap:2,tip:30000,pace:1.45,max:11000},normal:{cap:3,tip:20000,pace:1.15,max:8500},full:{cap:0,tip:0,pace:0,max:0}};
const P=()=>L[lvl()];
const age=()=>{try{return S.age|0}catch(e){return 0}};

// ---------- 1+3) บันทึก: ฉากซ้ำ + เรื่องเล็ก ----------
const SEA=/^(?:🌸|☀️|🍁|❄️)\s*ฤดู/,FES=/^🏮\s*เทศกาล/;
const MINOR=[SEA,FES,/^📔/,/^💭/,/^🔹\s*ลมปราณมั่นคงขึ้น/,/^✨\s*เหตุการณ์ใหม่ที่ไม่เคยเจอ/,/^👘\s*ปลดล็อกชุด/,/^🌏\s*เหตุการณ์ใหญ่ของ/,/^📜\s*ทำเนียบสิบสำนัก/,/^👤\s/];
let seen={a:-1,s:0,f:0};
H.filter('feed','pace-feed',a=>{try{if(!a||a.type==='year'||!live())return a;const t=strip(a.html);if(!t)return a;const y=age();if(seen.a!==y)seen={a:y,s:0,f:0};
 if(SEA.test(t)){if(seen.s)return null;seen.s=1}else if(FES.test(t)){if(seen.f)return null;seen.f=1}
 if(!on())return a;const c=String(a.cls||'');if(/myth|epic|bad/.test(c)&&!SEA.test(t)&&!FES.test(t)&&!/^👤/.test(t))return a;
 const min=MINOR.some(r=>r.test(t))||a.type==='peer'||c==='world'||/\bworld\b/.test(c);if(!min)return a;
 const base=a.type==='peer'?'peer':a.type==='think'?'think':c;return Object.assign({},a,{type:'ev',cls:(base+' pcMin pcY'+y).trim()})}catch(e){return a}});
// หัวปี: ป้าย "＋N เรื่องเล็ก" แตะกาง/หุบ
function yrOf(el){let p=el.previousElementSibling;while(p&&!p.classList.contains('yr'))p=p.previousElementSibling;return p}
function badge(yr){if(!yr)return;const y=yr.dataset.pcy||'';let n=0,x=yr.nextElementSibling;while(x&&!x.classList.contains('yr')){if(x.classList.contains('pcMin'))n++;x=x.nextElementSibling}
 let b=yr.querySelector('.pcCnt');if(!n){if(b)b.remove();return}if(!b){b=D.createElement('button');b.type='button';b.className='pcCnt';yr.appendChild(b)}const tx=(yr.classList.contains('pcOpen')?'－ ':'＋ ')+n+' เรื่องเล็ก';if(b.textContent!==tx)b.textContent=tx;b.setAttribute('aria-expanded',yr.classList.contains('pcOpen')?'true':'false')}
try{const f=$i('feed');if(f){new MutationObserver(ms=>{const Y=new Set();ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList.contains('pcMin')){const y=yrOf(n);if(y)Y.add(y)}}));Y.forEach(badge)}).observe(f,{childList:true});
 f.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.yr .pcCnt');if(!b)return;e.stopPropagation();const yr=b.closest('.yr');const op=!yr.classList.contains('pcOpen');yr.classList.toggle('pcOpen',op);
  let x=yr.nextElementSibling;while(x&&!x.classList.contains('yr')){if(x.classList.contains('pcMin'))x.classList.toggle('pcShow',op);x=x.nextElementSibling}badge(yr)},true)}}catch(e){}

// ---------- 2) เกาะเงียบ ----------
const NAG=/เช็คอิน|ภารกิจ|ตลาดนัด|ภัยประจำสัปดาห์|ฤดูกาลใหม่|สมุดตำนาน|ใช้ชีวิตผ่านไป|ได้วิชาหรือคัมภีร์ใหม่|โปรโมชัน|ร้านค้า|ของขวัญรายวัน|ข่าวทั้งเว็บ|ประกาศิตฟ้า|บอสโลก/;
const TIP=/💡|^👴$|^⏩$/;let tipAt=0;const tipQ=[];
const LOW=/เซฟแล้ว|เก็บเข้ากระเป๋า|บันทึกสัตว์ใหม่|อีกนิดเดียว|ดวงขึ้นต่อเนื่อง|คอมโบ|ค้นพบความลับ|ปลดล็อกชุด|ได้ของ|ตลาด/;
const GAP={easy:6000,normal:4000,full:0};let lastAt=0;const recent=new Map();
const CALN=/เช็คอิน|ภารกิจประจำ|ตลาดนัด|ภัยประจำสัปดาห์|ฤดูกาลใหม่|โปรโมชัน|ของขวัญรายวัน|บอสโลก|ประกาศิตฟ้า|ปฏิทิน|เทศกาลวัน|สุดสัปดาห์|ทัวร์ประจำวัน|งานวันนี้|งานประจำวัน/;
let sumL=[],sumT=0;function sumAdd(n){try{const ic=n.ic||'🔔';if(!sumL.includes(ic))sumL.push(ic);clearTimeout(sumT);sumT=setTimeout(function fire(){try{if(sumL.length&&!inGame()){if(live())sumT=setTimeout(fire,3000);return}const L=sumL;sumL=[];if(!L.length)return;
 island({ic:'🔔',t:`วันนี้มี ${L.join(' ')} รออยู่ในกระดิ่ง`,kind:'info',ms:3200,_pcOk:1,act:{t:'🔔 เปิดดู',f:()=>{try{openBell()}catch(e){}}}})}catch(e){}},9000)}catch(e){}}
function toBell(n){try{ISL.hist.push({ic:n.ic,h:n.h,t:n.t,d:n.d,kind:n.kind,act:n.act,at:Date.now(),pc:1});if(ISL.hist.length>40)ISL.hist.shift();const b=$i('mBell');if(b&&!b.classList.contains('pcDot'))b.classList.add('pcDot')}catch(e){}}
if(typeof island==='function'){const _is=island;island=function(n){try{if(n&&n.t&&on()&&live()&&!n.upd&&!n._pcOk&&(n.ic||'')!=='🏆'&&CALN.test(strip((n.ic||'')+' '+(n.h||'')+' '+n.t))){toBell(n);sumAdd(n);return}
  if(n&&n.t&&on()&&inGame()&&!n.upd&&n.key!=='fate'&&!n._pcOk){const h=strip((n.ic||'')+' '+(n.h||'')),t=strip(n.t),hi=/rainbow|gold/.test(n.kind||'');
  // แจ้งเตือนระบบ / ความคืบหน้า x/y → กระดิ่ง (แม้จะตั้ง big/pri มา)
  // ปฏิทิน/ภารกิจ/เช็คอินที่ตั้ง kind:'rainbow' มา (w/cal.js) ก็รวมเข้าสรุปเดียว (เดิมหลุดเด้งต่อกันตอนเริ่มชีวิต)
  if(CALN.test(h+' '+t)&&(n.ic||'')!=='🏆'){toBell(n);sumAdd(n);return}
  if(/^\d+\s*\/\s*\d+$/.test(t)||!hi&&(NAG.test(h+' '+t)||/\d+\s*\/\s*\d+/.test(h))||n.kind!=='rainbow'&&LOW.test(h+' '+t)){toBell(n);return}
  if(!(n.big&&n.pri)){const now=Date.now(),k=h+'|'+t;
   // ข้อความเดิมซ้ำภายใน 60 วิ → ไม่เด้ง
   if(recent.has(k)&&now-recent.get(k)<60000){return}recent.set(k,now);if(recent.size>80)recent.delete(recent.keys().next().value);
   if(TIP.test(n.ic||'')||TIP.test(n.h||'')||/^💡/.test(h)){if(now-tipAt<P().tip){if(tipQ.length<3)tipQ.push(n);else toBell(n);return}tipAt=now}
   else if(!hi&&now-lastAt<GAP[lvl()]){toBell(n);return}
   lastAt=now}}}catch(e){}return _is.apply(this,arguments)};
 setInterval(()=>{try{if(!tipQ.length)return;if(!inGame()){tipQ.length=0;return}if(Date.now()-tipAt<P().tip)return;if(typeof modalOpen!=='undefined'&&modalOpen)return;const n=tipQ.shift();tipAt=Date.now();lastAt=Date.now();_is(n)}catch(e){}},2000)}
D.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#mBell')){const b=$i('mBell');if(b)b.classList.remove('pcDot')}},true);

// ---------- 4) จังหวะอ่าน ----------
let base=null,setV=null;
function paceYear(){try{if(typeof CFG==='undefined')return;if(setV!==null&&CFG.len!==setV)base=CFG.len;if(base===null)base=CFG.len;
 const p=P(),use=on()&&p.pace&&speed===1&&!(typeof auto!=='undefined'&&auto);let want=base;
 if(use){let ch=0;try{(revealQ||[]).forEach(e=>{if(e&&!e.classList.contains('pcMin'))ch+=strip(e.textContent).length})}catch(e){}
  want=Math.round(Math.max(base,Math.min(Math.max(base,p.max),base*.6+ch*22*p.pace)));if(base===5000)want=Math.max(want,lvl()==='easy'||+((LSg('murim_stats',{})||{}).lives||0)<1?8000:7000)}
 // วัยเด็ก (0–4 ขวบ) ของชีวิตแรกเดินเร็ว: ช่วงนี้แทบไม่มีอะไรให้ทำ คนใหม่หลุดก่อนอายุ 5 ราว 1 ใน 3 (กราฟคนใหม่หลุด)
 try{if(base===5000&&speed===1&&!(typeof auto!=='undefined'&&auto)&&+((LSg('murim_stats',{})||{}).lives||0)<1&&S&&S.alive&&(S.age|0)<5)want=2600}catch(e){}
 if(CFG.len!==want){CFG.len=want}setV=want}catch(e){}}
// 2b) แจ้งเตือนปฏิทิน/ภารกิจ/เช็คอินที่ค้างคิวจากหน้าแรก ไม่ไหลเข้ามาเด้งต่อกันตอนเริ่มชีวิต → เข้ากระดิ่ง + สรุปเกาะเดียว "🔔 วันนี้มี 🛒 🎁 …" (sumAdd)
const STALE=new RegExp(NAG.source+'|'+CALN.source);
function flushTitleQ(){try{if(!on()||typeof ISL==='undefined')return;const keep=[];let n=0;for(const x of ISL.q){const k=strip((x.ic||'')+' '+(x.h||'')+' '+(x.t||''));if(!x.upd&&!x.sticky&&(x.ic||'')!=='🏆'&&x.kind!=='bad'&&STALE.test(k)){toBell(x);sumAdd(x);n++}else keep.push(x)}
 ISL.q.length=0;keep.forEach(x=>ISL.q.push(x));
 const c=ISL.cur;if(c&&!c.live&&!c.upd&&!c.sticky&&(c.ic||'')!=='🏆'&&STALE.test(strip((c.ic||'')+' '+(c.h||'')+' '+(c.t||'')))){toBell(c);sumAdd(c);n++;try{islNext()}catch(e){}}}catch(e){}}
// 2c) ทางลัดที่เลี่ยงตัวห่อ island (เช่น คิวระหว่างมีหน้าต่างของ app.js เล่นซ้ำด้วยตัวเก่า) → กรองที่ islNext ก่อนขึ้นจอจริง
if(typeof islNext==='function'){const _in=islNext;islNext=function(){try{if(on()&&live()&&typeof ISL!=='undefined'){for(let i=ISL.q.length-1;i>=0;i--){const x=ISL.q[i];if(x&&!x._pcOk&&!x.upd&&!x.sticky&&(x.ic||'')!=='🏆'&&CALN.test(strip((x.ic||'')+' '+(x.h||'')+' '+(x.t||'')))){ISL.q.splice(i,1);toBell(x);sumAdd(x)}}}}catch(e){}return _in.apply(this,arguments)}}
H.on('life','pace-titleq',()=>{flushTitleQ();setTimeout(flushTitleQ,1200)});
H.on('year','pace-len',paceYear);H.on('life','pace-len',()=>{try{if(base!==null&&setV!==null&&CFG.len===setV)CFG.len=base;setV=null}catch(e){}});

// ---------- 5) ไม่แน่นเกิน ----------
const IMP=/แต่งงาน|ขอแต่ง|ทะลวง|ทัณฑ์|ฉากจบ|สืบทอด|ภารกิจชาตินี้|ประตู|รอยแยก|เลือกโลก|ทางแยก|ทายาท|หลงยุค|ข้ามโลก|สวรรค์|เกิดใหม่|มีลูก|ลูกเกิด|ตั้งชื่อ|ยังไม่จบ|ต่อจาก|ทวง|กลับมาอีก|สำนัก|อาจารย์|ศิษย์|ความตาย|ใกล้ตาย|ด่านที่|บทที่|ตอนที่|ภาค|ประลอง|ดวล|สงคราม|แก้แค้น|ศัตรู|คู่ปรับ|สหาย|ระบบ/;
const MOT=[['hurt',/(หมา|สุนัข|แมว|นก|กระต่าย|ลูกหมา|ลูกแมว|ลูกนก|สัตว์).{0,12}(เจ็บ|บาดเจ็บ|ขาหัก|ปีกหัก)|(เจ็บ|บาดเจ็บ).{0,8}(หมา|แมว|นก)/],['drown',/จมน้ำ/],['beggar',/ขอทาน/],['hidden',/เร้นกาย|ผู้อาวุโสเห็นแวว|ชายชราลึกลับ|ยอดฝีมือ.{0,6}ซ่อน/],['egg',/ไข่.{0,10}(อุ่น|ลึกลับ|ประหลาด)/],['flood',/น้ำท่วม|น้ำขึ้นถึง/],['tale',/นิทาน/]];

function follow(){try{const o=Error.stackTraceLimit;Error.stackTraceLimit=80;const s=new Error().stack||'';Error.stackTraceLimit=o;return /choiceRun|fateChoice|qolPick|mg2Play|_mgPrac/.test(s)}catch(e){return true}}
H.filter('choice','pace2-motif',a=>{try{if(!a||!on()||!live()||!inGame())return a;const t=strip(a.title);if(!t||IMP.test(t))return a;if(follow())return a;try{const X=window._pxe&&_pxe.C;if(X&&X.evRare&&Date.now()-X.evT<1500)return a}catch(e){}
 const y=age();
 const M=S.pcMot=S.pcMot||{};const m=MOT.find(([,r])=>r.test(t));if(m&&M[m[0]]!=null&&y-M[m[0]]<10&&y>=M[m[0]]){log2('ธีมซ้ำ',t);return false}
 if(m)M[m[0]]=y}catch(e){}return a});
const LOG=[];function log2(w,t){LOG.push([age(),w,t.slice(0,40)]);if(LOG.length>60)LOG.shift()}

// ---------- ตั้งค่า ----------
const NM={easy:['📖','อ่านสบาย','เรื่องจรปีละไม่เกิน 2 · ปีที่ข้อความเยอะเดินช้าลง · ซ่อนเรื่องเล็ก · แจ้งเตือนน้อยสุด'],normal:['⚖️','ปกติ','เรื่องจรปีละไม่เกิน 3 · ซ่อนเรื่องเล็กใต้หัวปี · แจ้งเตือนระบบไปรอในกระดิ่ง'],full:['🔥','เต็มอิ่ม','ไม่จำกัดเรื่องจร · ทุกบรรทัดแบบเดิม (ตัดแค่ฉากฤดูที่ซ้ำ)']};
function set(v){if(!NM[v])return;LSs('murim_read',v);LSs('murim_pace',L[v].cap);try{const f=$i('feed');if(f&&v==='full')f.querySelectorAll('.pcMin').forEach(x=>x.classList.add('pcShow'))}catch(e){}try{island({ic:NM[v][0],h:'จังหวะเล่น: '+NM[v][1],t:NM[v][2],ms:2600,big:1,pri:1})}catch(e){}}
function seg(){const c=lvl();return`<h4>📖 จังหวะเล่น (ความแน่นของเหตุการณ์)</h4><div class="nwSg">${Object.keys(NM).map(k=>`<button class="${k===c?'on':''}" onclick="_now.set('read','${k}')">${NM[k][0]} ${NM[k][1]}</button>`).join('')}</div><p class="tag2" style="margin:4px 0 0">${NM[c][2]}</p>`}
function open(){try{const c=lvl();modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📖 จังหวะเล่น</h3><p class="tag2">ปรับว่าอยากให้เรื่องราวแน่นแค่ไหน — เปลี่ยนได้ตลอดเวลา มีผลทันที · เส้นเรื่องและเรื่องสำคัญขึ้นเสมอ</p>
 <div class="pcOpts">${Object.keys(NM).map(k=>`<button class="opt ${k===c?'on':''}" onclick="_pace2.set('${k}');_pace2.open()"><b>${NM[k][0]} ${NM[k][1]}${k===c?' ✓':''}</b><small>${NM[k][2]}</small></button>`).join('')}</div>`,'pace')}catch(e){}}
H.on('menu','pace2-menu',m=>{try{const g=m.querySelector('.mgrid');if(!g||g.querySelector('.pcMB'))return;const old=g.querySelector('.paceB');if(old)old.remove();const c=lvl();g.insertAdjacentHTML('beforeend',`<button class="opt pcMB" onclick="closeM();setTimeout(()=>_pace2.open(),120)">📖 จังหวะเล่น<small>ตอนนี้: ${NM[c][0]} ${NM[c][1]}</small></button>`)}catch(e){}});
// ผู้เล่นใหม่: บอกครั้งเดียวว่ามีปุ่มนี้
H.on('life','pace-hint',()=>{try{if(LSg('murim_paceHint',0)||LSg('murim_read',null)||lvl()!=='easy')return;LSs('murim_paceHint',1);setTimeout(()=>{try{_is0({ic:'📖',h:'อ่านสบายเปิดอยู่',t:'ช่วงแรกเหตุการณ์จะไม่ถี่ เปลี่ยนได้ที่ ☰ → 📖 จังหวะเล่น',ms:4200})}catch(e){}},6000)}catch(e){}});
const _is0=o=>{try{island(Object.assign({big:1,pri:1},o))}catch(e){}};

window._pace2={lvl,set,seg,open,log:LOG};
// ผู้เล่นใหม่ที่ยังไม่เคยตั้ง: ให้โควตาของ pace.js ตามระดับ (easy = 2)
try{if(LSg('murim_read',null)==null&&LSg('murim_pace',null)==null)LSs('murim_pace',L[lvl()].cap)}catch(e){}
const css=D.createElement('style');css.textContent=`
#feed .pcMin{display:none}
#feed .pcMin.pcShow{display:block}
#feed .yr .pcCnt{margin-left:8px;padding:1px 9px;min-height:24px;border-radius:999px;border:1px solid #ffffff26;background:#ffffff0d;color:inherit;font:inherit;font-size:11.5px;opacity:.8;cursor:pointer;vertical-align:middle}
#feed .yr .pcCnt:hover,#feed .yr .pcCnt:focus-visible{opacity:1;outline:2px solid #e0a030;outline-offset:1px}
#mBell.pcDot{position:relative}#mBell.pcDot::after{content:'';position:absolute;top:3px;right:3px;width:8px;height:8px;border-radius:50%;background:#ff7a5a;box-shadow:0 0 0 2px #1a1626}
#modal[data-k="pace"] .pcOpts{display:grid;gap:8px;margin-top:8px}
#modal[data-k="pace"] .pcOpts .opt{text-align:left}#modal[data-k="pace"] .pcOpts .opt small{display:block;opacity:.8;margin-top:3px}
#modal[data-k="pace"] .pcOpts .opt.on{border-color:#e0a030;background:#e0a0301a}`;
D.head.appendChild(css);
})()}catch(e){console.error('pace2',e)}
try{wReady('pace2')}catch(e){}
