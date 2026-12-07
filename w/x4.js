// ============================================================
// /w/x4.js 🧩 ชุดทั้งเว็บ ธ.ค. รอบ 4 (BLOCK 358 · เกาะ H ล้วน · ไม่ห่อฟังก์ชันกลาง · api x4)
//  ⏳ เส้นเวลาคู่ขนาน: H.picked เก็บเซฟล่าสุดตอนเลือกเรื่องใหญ่ (≤2 จุด · LS murim_alt) → หน้า 📖 นิยายชีวิต ปุ่มย้อนไปเลือกใหม่ (loadGame ช่องว่าง) · S._alt
//  🧬 มรดกข้ามโลก: จบชีวิต → LS murim_leg2 → ชีวิตหน้าในโลกอื่นได้ของที่แปลงรูป + เหตุการณ์ x4_leg (evp-x4)
//  🎯 ภารกิจลับประจำชีวิต: S._sm (เป้า) S._smt (นับสายการเลือก) → เฉลยตอนจบ · LS murim_smis
//  🗝️ ความลับ 7 อย่างทั่วเว็บ: LS murim_egg → ครบแล้วเปิดห้องลับ + ชีวิตผู้ไขความลับ (LS murim_eggLife)
//  📜 นิยายต่อกัน (api cnget/cnadd) → เรื่องที่ครบ 30 บรรทัดกลายเป็นเหตุการณ์ใน EVD.pack('cn_<id>')
//  💌 จดหมายถึงคนแปลกหน้า (api lput/lget) → อ่านตอนอายุ 18 · S._lt
//  ⚔️ ศึกวิญญาณบรรพชน: ชีวิตที่จบแล้วของตัวเองสู้กันเองรายวัน (ในเครื่อง · ไม่มีทำเนียบ)
//  🏠 ตู้โชว์บ้าน + สมุดเยี่ยม (api hput/hget/hsign/hmine · ลิงก์ /?home=รหัส)
//  🎬 เครดิตตอนจบ: เติมภาพจาก S.album + ตัวละครที่เคยพบ (peers) ลงหน้า #dhED ของ dh.js
//  🌦️ ท้องฟ้าตามเวลาจริง + อากาศจริงแบบเลือกเปิด (api wx) · 🎧 ดนตรีตามอารมณ์ (H.filter feed)
//  📉 สถิติเหตุการณ์ (api evst) · 🧪 A/B window.AB(f) (api ab/abev) · 🐞 แจ้งบั๊กพร้อมเซฟ (api bugsv)
// ============================================================
try{(()=>{if(window._x4)return;window._x4=1;
const $$=id=>document.getElementById(id);
const LG=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const LP=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const tst=t=>{try{toast(t)}catch(e){}};
const net=async(o,b)=>{try{if(typeof api!=='function')return null;return await api('x4',Object.assign({o},b||{}))}catch(e){return null}};
const nm=()=>{try{return(typeof pname==='function'?pname():'')||''}catch(e){return''}};
const alive=()=>typeof S!=='undefined'&&S&&S.alive;
const WK=s=>{try{if(s.beastMode)return'beast';if(s.mw)return(s.mw.sky?'sky':s.mw.soul?'soul':'mw');if(s.xian||s.xt)return'xian';return'murim'}catch(e){return'murim'}};
const WN={murim:'ยุทธภพ',xian:'โลกเซียน',mw:'ยุคปัจจุบัน',beast:'โลกสัตว์อสูร',soul:'วิญญาณยุทธ์',sky:'ทะลุฟ้าดารา'};
const TW=/ตาย|หักหลัง|ทะลวง|แต่งงาน|ลูก|แค้น|สำนัก|ล้างบาง|ปลดปล่อย|ตำลึง|เลือก|ทาง|ท้า|ฆ่า|ช่วย/;
const css=document.createElement('style');css.textContent=`
#modal[data-k^="x4"] .x4c{padding:9px 11px;border-radius:12px;background:var(--card,#fff);border:2px solid var(--line,#ccc);margin:6px 0;font-size:13px;line-height:1.55}
#modal[data-k^="x4"] .x4c textarea{width:100%;box-sizing:border-box;border-radius:10px;border:2px solid var(--line,#ccc);background:transparent;color:inherit;font:inherit;padding:7px;resize:none}
#modal[data-k^="x4"] .x4g{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:8px 0}#modal[data-k^="x4"] .x4g span{aspect-ratio:1;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:20px;background:rgba(127,127,127,.15)}
#modal[data-k^="x4"] .x4g span.on{background:linear-gradient(135deg,#ffd27a,#e8a83a)}#modal[data-k^="x4"] .x4l p{margin:3px 0;font-size:13px}#modal[data-k^="x4"] .x4w{color:#e8a83a;font-weight:800}
#x4Lt{position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:900;max-width:340px;width:calc(100% - 30px);padding:10px 12px;border-radius:14px;background:#1d1630f2;color:#f4ecd8;border:1.5px solid #c9a24a;box-shadow:0 8px 24px #0008;font-size:13px;display:flex;gap:8px;align-items:center}
#x4Lt button{border:0;border-radius:10px;padding:7px 10px;font:inherit;font-weight:800;background:#e8b54a;color:#1d1405;cursor:pointer;white-space:nowrap}#x4Lt .x{background:transparent;color:#f4ecd8;padding:4px}
#dhED .x4Ph{display:flex;gap:8px;overflow:hidden;justify-content:center;flex-wrap:wrap;margin:10px 0}#dhED .x4Ph figure{margin:0;width:120px}#dhED .x4Ph img{width:120px;height:80px;object-fit:cover;border-radius:8px;image-rendering:pixelated;box-shadow:0 2px 10px #0008}#dhED .x4Ph figcaption{font-size:11px;opacity:.8;margin-top:2px}
#x4Sky{position:absolute;inset:0;pointer-events:none;z-index:1;mix-blend-mode:multiply;transition:background 2s}
#x4Rain{position:absolute;inset:0;pointer-events:none;z-index:2;background-image:repeating-linear-gradient(105deg,transparent 0 9px,rgba(200,220,255,.35) 9px 10px);background-size:40px 40px;animation:x4RainF .6s linear infinite;opacity:.55}
@keyframes x4RainF{to{background-position:-14px 40px}}body.mRM #x4Rain{animation:none}`;document.head.appendChild(css);

// ---------------------------------------------------------------- 🧪 A/B
let ABC={};const ABU={};
const hsh=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0)%100};
window.AB=function(f,def){try{const p=ABC[f]!=null?ABC[f]:(def==null?100:def);const on=hsh(String(typeof pid!=='undefined'?pid:'x')+':'+f)<p;ABU[f]=on?1:0;return on}catch(e){return true}};
net('ab').then(j=>{if(j&&j.c)ABC=j.c}).catch(()=>{});
let actMin=0,lastAct=Date.now();['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,()=>{lastAct=Date.now()},{passive:true,capture:true}));
setInterval(()=>{if(!document.hidden&&Date.now()-lastAct<90000)actMin+=1/6},10000);
function abFlush(){if(actMin<.5||!Object.keys(ABU).length)return;const m=actMin;actMin=0;net('abev',{f:ABU,m})}

// ---------------------------------------------------------------- 📉 สถิติเหตุการณ์
const EVS={s:{},p:{},q:{}};let evN=0;
const ttl=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/[\u{1F000}-\u{1FAFF}☀-➿️]/gu,'').replace(/\s+/g,' ').trim().slice(0,40);
function evFlush(){if(!evN)return;const b=JSON.parse(JSON.stringify(EVS));EVS.s={};EVS.p={};EVS.q={};evN=0;net('evst',b)}
setInterval(()=>{if(!document.hidden){evFlush();abFlush()}},60000);
// ชีวิตที่ถูกทิ้งค้าง: แต่ละชีวิตนับ 1 ครั้ง ณ ช่วงอายุที่ปิด/สลับแอปครั้งล่าสุด (ย้ายช่วง = ถอนของเก่า +1 ของใหม่) · ตายตามปกติ = ถอนออก
// (เดิมนับทุกครั้งที่สลับแอป → ช่วงที่คนเล่นนานดูเหมือน "คนทิ้งเยอะ" ทั้งที่แค่สลับไปตอบแชตแล้วกลับมา)
const qAdd=(k,v)=>{if(!k)return;EVS.q[k]=(EVS.q[k]|0)+v;evN++};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)return;try{if(alive()&&!S.daily){const k=WK(S)+':d'+Math.min(20,Math.floor((S.age|0)/10));if(S._x4qk!==k){qAdd(S._x4qk,-1);qAdd(k,1);S._x4qk=k}}}catch(e){}evFlush();abFlush()});
const qDone=()=>{try{if(S&&S._x4qk){qAdd(S._x4qk,-1);S._x4qk=null}}catch(e){}};

// ---------------------------------------------------------------- H
const hk=()=>{if(!window.H)return setTimeout(hk,1500);
 // นับ "ขึ้น" เฉพาะตอนหน้าต่างขึ้นจริง (เดิมนับทุกครั้งที่เรียก choice() รวมตอนเข้าคิว/เรียกซ้ำตอนออกจากคิว/คิวที่ไม่เคยได้ขึ้น → ตัวเลข "ข้าม" เพี้ยนสูงเกินจริง)
 const SEEN=new WeakSet();let lastT='',lastPk=true;
 const shown=t=>{EVS.s[t]=(EVS.s[t]|0)+1;evN++;lastT=t;lastPk=false};
 H.on('death','x4-quit',qDone);
 H.filter('choice','x4-stat',a=>{try{const t=ttl(a&&a.title);if(t)setTimeout(()=>{try{const c=choice._cur;if(c&&!SEEN.has(c)&&ttl(c.title)===t){SEEN.add(c);shown(t)}}catch(e){}},0)}catch(e){}return a});
 H.on('picked','x4',({title,opt,i})=>{try{const t=ttl(title);if(t){if(lastPk||lastT!==t)shown(t);lastPk=true;(EVS.p[t]=EVS.p[t]||{})[i|0]=((EVS.p[t]||{})[i|0]|0)+1;evN++}
  if(!alive())return;const ot=String(typeof opt==='string'?opt:Array.isArray(opt)?opt[0]:(opt&&(opt.t||opt.text))||'').replace(/<[^>]+>/g,'');
  // 🎯 นับสาย
  const T=S._smt=S._smt||{};for(const [k,re] of CATX)if(re.test(ot)){T[k]=(T[k]|0)+1;break}
  // ⏳ จุดหักมุมให้ย้อน (เฉพาะเรื่องใหญ่ · เกมปกติ ไม่ใช่โหมดประจำวัน)
  if(!S.daily&&S.age>=8&&TW.test(String(title||''))&&ALT.length<6){const d=typeof slotKey==='function'&&typeof LS!=='undefined'?LS.get(slotKey(S.slot||1),null):null;if(d&&d.S){ALT.push({a:S.age|0,t:ttl(title),o:ot.slice(0,40),d});if(ALT.length>2)ALT.splice(Math.floor(Math.random()*ALT.length),1)}}}catch(e){}});
 H.on('life','x4',S0=>{try{ALT.length=0;lifeStart(S0)}catch(e){console.error('x4 life',e)}});
 H.on('year','x4',S0=>{try{yearTick(S0)}catch(e){}});
 H.on('death','x4',S0=>{try{death(S0)}catch(e){console.error('x4 death',e)}});
 H.filter('feed','x4-mood',a=>{try{mood(a)}catch(e){}return a});
};hk();
const ALT=[];window._x4d={ALT,EVS};

// ---------------------------------------------------------------- 🎯 ภารกิจลับ
const CATX=[['fight',/สู้|ท้า|ฆ่า|โจมตี|ดวล|ประลอง|บุก|ฟัน|ล้างแค้น/],['help',/ช่วย|แบ่ง|ไว้ชีวิต|ปกป้อง|รักษา|ยกให้/],['love',/รัก|แต่ง|จีบ|กอด|สารภาพ/],['train',/ฝึก|อ่าน|เรียน|บำเพ็ญ|ศึกษา|นั่งสมาธิ/],['risk',/เสี่ยง|ลอง|เดิมพัน|พนัน|ผจญ/]];
const kidsN=s=>{const k=s.kids||s.children;return Array.isArray(k)?k.length:(+k||0)};
const SM={pacifist:['🕊️','มือที่ไม่เปื้อนเลือด','ไม่ฆ่าใครเลยทั้งชีวิต และอยู่ถึง 30',s=>(s.kills|0)===0&&s.age>=30,'ฟ้ากระซิบ: "มือคู่นี้ควรสะอาดไปจนวันสุดท้าย"'],
 saint:['😇','นักบุญ','กรรมดี 150 ขึ้นไป',s=>(s.karma|0)>=150,'ฟ้ากระซิบ: "ความดีจะถูกนับทุกหยด"'],demon:['😈','จอมมาร','กรรมชั่ว −150 ลงไป',s=>(s.karma|0)<=-150,'ฟ้ากระซิบ: "ความมืดเรียกหาเจ้า"'],
 elder:['🧓','ผู้เฒ่าแห่งยุค','อยู่ถึง 90 ปี',s=>s.age>=90,'ฟ้ากระซิบ: "เจ้าต้องอยู่ดูโลกนี้ให้นานที่สุด"'],family:['👨‍👩‍👧','ร่มไม้ใหญ่','มีลูก 3 คนขึ้นไป',s=>kidsN(s)>=3,'ฟ้ากระซิบ: "สายเลือดเจ้าต้องแผ่กิ่งก้าน"'],
 lover:['💞','คนรักทั้งหัวใจ','เลือกทางรักอย่างน้อย 5 ครั้ง',s=>((s._smt||{}).love|0)>=5,'ฟ้ากระซิบ: "หัวใจเจ้าต้องเปิดกว้าง"'],scholar:['📚','ผู้ใฝ่รู้','เลือกฝึก/เรียน 15 ครั้ง',s=>((s._smt||{}).train|0)>=15,'ฟ้ากระซิบ: "อย่าหยุดเรียนรู้"'],
 gambler:['🎲','นักเสี่ยงโชค','เลือกทางเสี่ยง 8 ครั้ง',s=>((s._smt||{}).risk|0)>=8,'ฟ้ากระซิบ: "ฟ้าเข้าข้างคนกล้า"'],hero:['🦸','ผู้ช่วยเหลือ','เลือกช่วยคน 10 ครั้ง',s=>((s._smt||{}).help|0)>=10,'ฟ้ากระซิบ: "มือที่ยื่นออกไปจะไม่ว่างเปล่า"'],
 loner:['🍃','คนเดียวก็พอ','ไม่แต่งงาน และอยู่ถึง 60',s=>!s.spouse&&s.age>=60,'ฟ้ากระซิบ: "บางเส้นทางต้องเดินคนเดียว"'],round:['🎂','ปิดฉากเลขสวย','จากไปตอนอายุลงท้ายด้วย 0 (ตั้งแต่ 30)',s=>s.age>=30&&s.age%10===0,'ฟ้ากระซิบ: "วันสุดท้ายของเจ้าจะเป็นเลขกลม"'],
 duel:['⚔️','นักสู้ไม่หยุด','เลือกต่อสู้ 12 ครั้ง',s=>((s._smt||{}).fight|0)>=12,'ฟ้ากระซิบ: "ดาบที่ไม่เคยเก็บเข้าฝัก"']};
window._x4SM=Object.fromEntries(Object.keys(SM).map(k=>[k,SM[k][0]+' '+SM[k][1]+' ('+SM[k][2]+')']));
// ---------------------------------------------------------------- 🧬 มรดกข้ามโลก
const TRANS={murim:['🗡️','กระบี่เก่าสลักชื่อ'],xian:['💍','แหวนหยกสลักชื่อ'],mw:['🔪','มีดพกสลักชื่อ'],beast:['🦴','เขี้ยวสลักอักษร'],soul:['📿','ลูกประคำสลักชื่อ'],sky:['🧭','เข็มทิศดาวสลักชื่อ']};
function lifeStart(S0){
 // ภารกิจลับ
 const K=Object.keys(SM);S0._sm=K[Math.floor(Math.random()*K.length)];S0._smt={};
 // มรดกข้ามโลก
 const L=LG('murim_leg2',null),w=WK(S0);if(L&&L.w!==w&&!S0.beastMode){LP('murim_leg2',null);const t=TRANS[w]||TRANS.murim;S0._lg2=L;S0.edf=S0.edf||{};S0.edf.leg2=1;
  setTimeout(()=>{try{log(`🧬 <b>ของจากโลกอื่น</b>: ${t[0]} ${t[1]} "${E(L.n)}" — มันเคยเป็นของคนที่จากไปใน${WN[L.w]||'อีกโลก'} เมื่ออายุ ${L.a} ปี${L.ep?' ผู้ถูกเรียกว่า「'+E(L.ep)+'」':''} ไม่มีใครรู้ว่ามันมาอยู่ในเปลของคุณได้อย่างไร`,'myth',true);S0.int=(S0.int||0)+2;S0.fame=(S0.fame||0)+2}catch(e){}},1800)}
 // ชีวิตผู้ไขความลับ
 if(LG('murim_eggLife',0)){LP('murim_eggLife',0);setTimeout(()=>{try{log('🗝️ <b>ชีวิตผู้ไขความลับ</b> — คุณเกิดมาพร้อมความทรงจำเลือนรางของห้องลับหลังกระจก ทุกอย่างในโลกนี้ดูเหมือนปริศนาที่คุณเคยแก้มาแล้ว','myth',true);S0.int=(S0.int||0)+15;S0.cha=(S0.cha||0)+10;S0.karma=(S0.karma||0)+10}catch(e){}},2000)}
 // จดหมาย
 if(window.AB('letters'))net('lget').then(j=>{if(j&&j.l&&alive()&&S===S0)S0._lt=j.l}).catch(()=>{});
 // เส้นเวลาคู่ขนาน (ไม่ใช่ตอนโหลดเซฟ — โหลดเซฟไม่ยิง life)
}
function yearTick(S0){
 if(S0.age===16&&S0._sm&&SM[S0._sm]&&!S0._smH){S0._smH=1;log(`🎯 ${SM[S0._sm][4]} <small>(ภารกิจลับประจำชีวิต · เฉลยตอนจบ)</small>`,'sum')}
 if(S0.age===18&&S0._lt&&!S0._ltR){S0._ltR=1;const l=S0._lt;log(`💌 <b>จดหมายจากคนแปลกหน้า</b> ที่ใครบางคนเขียนไว้ก่อนจากโลกนี้: "${E(l.m)}"${l.n?' — '+E(l.n):''}`,'epic',true)}}
function death(S0){
 // ภารกิจลับ
 const k=S0._sm,M=SM[k];if(M){let ok=false;try{ok=!!M[3](S0)}catch(e){}if(ok){const R=LG('murim_smis',{got:{}});R.got[k]=(R.got[k]|0)+1;LP('murim_smis',R);setTimeout(()=>tst(`🎯 ภารกิจลับสำเร็จ! ${M[0]} ${M[1]} — ${M[2]}`),1400)}
  else setTimeout(()=>tst(`🎯 ภารกิจลับชีวิตนี้คือ ${M[0]} ${M[1]} (${M[2]}) — ยังไม่สำเร็จ`),1400)}
 // มรดกข้ามโลก
 if(S0.age>=16)LP('murim_leg2',{n:S0.name||'',w:WK(S0),a:S0.age|0,ep:String(S0.epithet||'').replace(/<[^>]+>/g,'').slice(0,30)});
 // ความลับ: จบชีวิตอายุ 77
 if((S0.age|0)===77)egg('e77');
 // ⏳ เก็บจุดย้อนเวลา
 if(ALT.length&&!S0._alt){try{LP('murim_alt',{n:S0.name||'',a:S0.age|0,c:String(S0.cause||'').replace(/<[^>]+>/g,'').slice(0,40),pts:ALT.slice(0,2)})}catch(e){LP('murim_alt',null)}}
 if(S0._alt){const A=LG('murim_lnov',[]);if(A[0]){A[0].alt=S0._alt;LP('murim_lnov',A)}}
 // จดหมายถึงคนแปลกหน้า
 if(window.AB('letters'))setTimeout(()=>letterAsk(S0),5200)}
// ---------------------------------------------------------------- ⏳ เส้นเวลาคู่ขนาน
window.altOpen=function(){const A=LG('murim_alt',null);if(!A||!A.pts||!A.pts.length)return modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>⏳ ถ้าตอนนั้นเลือกอีกทาง</h3><p class="tag2">ยังไม่มีจุดหักมุมให้ย้อน — จบชีวิตที่มีการตัดสินใจครั้งใหญ่ก่อน</p>`,'x4alt');
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>⏳ ถ้าตอนนั้นเลือกอีกทาง</h3><p class="tag2">${E(A.n)} จากไปเมื่ออายุ ${A.a} ปี${A.c?' เพราะ'+E(A.c):''} · ย้อนกลับไปช่วงก่อนจุดหักมุม แล้วเล่นต่อเป็น<b>เส้นเวลาคู่ขนาน</b> (ไม่ลบชีวิตเดิม · ใช้ช่องเซฟว่าง)</p>
 ${A.pts.map((p,i)=>`<div class="x4c">อายุ ${p.a} ปี · <b>${E(p.t)}</b><br><small class="tag2">ตอนนั้นเลือก: ${E(p.o)}</small><button class="gbtn" style="width:100%;margin-top:6px" onclick="altGo(${i})">⏳ ย้อนกลับไปตรงนั้น</button></div>`).join('')}`,'x4alt')};
window.altGo=function(i){const A=LG('murim_alt',null),p=A&&A.pts&&A.pts[i];if(!p)return;try{const n=freeSlot();LS.set(slotKey(n),p.d);closeM();loadGame(n);
 setTimeout(()=>{try{S._alt={n:A.n,a:A.a,c:A.c,at:p.a,o:p.o};log(`⏳ <b>เส้นเวลาคู่ขนาน</b> — ในอีกเส้นเวลาหนึ่ง คุณเลือก "${E(p.o)}" แล้วจากไปเมื่ออายุ ${A.a} ปี${A.c?' เพราะ'+E(A.c):''} · แต่ที่นี่ ทุกอย่างยังไม่เกิดขึ้น`,'myth',true);saveGame()}catch(e){}},500)}catch(e){tst('ย้อนเวลาไม่สำเร็จ (ช่องเซฟเต็ม?)')}};
// ---------------------------------------------------------------- 💌 จดหมาย
function letterAsk(S0){if($$('x4Lt'))return;const d=document.createElement('div');d.id='x4Lt';d.innerHTML=`<span style="flex:1">💌 เขียนจดหมายสั้นๆ ถึงชาติหน้าของคนแปลกหน้าไหม?</span><button onclick="document.getElementById('x4Lt').remove();letterOpen()">เขียน</button><button class="x" onclick="this.parentNode.remove()">✕</button>`;document.body.appendChild(d);setTimeout(()=>{try{d.remove()}catch(e){}},16000)}
window.letterOpen=function(){modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>💌 จดหมายถึงคนแปลกหน้า</h3><p class="tag2">จดหมายจะถูกส่งไปให้ใครสักคนที่เพิ่งเกิดใหม่ เขาจะได้อ่านตอนอายุ 18 · ไม่เกิน 120 ตัวอักษร · ห้ามใส่เบอร์/ลิงก์</p>
 <div class="x4c"><textarea id="x4LtT" rows="3" maxlength="120" placeholder="เช่น อย่ากลัวที่จะเริ่มใหม่ ชาติที่แล้วฉันกลัวจนไม่ได้ทำอะไรเลย"></textarea><button class="gbtn" style="width:100%;margin-top:6px" onclick="letterSend(this)">💌 ส่ง</button></div>`,'x4lt')};
window.letterSend=async function(b){const t=($$('x4LtT')||{}).value||'';if(t.trim().length<4)return tst('เขียนอีกนิด');b.disabled=true;const j=await net('lput',{m:t.trim(),n:nm(),w:alive()?WK(S):''});b.textContent=j&&j.ok?'💌 ส่งแล้ว ขอบคุณ':j&&j.rate?'ส่งได้ทุก 10 นาที':'ส่งไม่ได้ (ต้องต่อเน็ต)'};

// ---------------------------------------------------------------- 🗝️ ความลับ 7 อย่าง
const EGG={tap:['👆','แตะโลโก้หน้าแรกรัวๆ 7 ครั้ง'],am3:['🌙','เปิดเว็บตอนตีสาม'],moon:['🌕','เปิดเว็บคืนจันทร์เต็มดวง'],deep:['⬇️','เลื่อนหน้าแรกลงไปจนสุด'],guide:['📚','เปิดคู่มือ 10 ครั้ง'],e77:['7️⃣','จบชีวิตตอนอายุ 77 พอดี'],hold:['✋','กดค้างที่ชื่อเว็บ 3 วินาที']};
const EGK=Object.keys(EGG);
function egg(k){const R=LG('murim_egg',{});if(R[k])return;R[k]=Date.now();LP('murim_egg',R);const n=EGK.filter(x=>R[x]).length;tst(`🗝️ พบความลับ ${n}/7 · ${EGG[k][0]}`);if(n===7)setTimeout(()=>tst('🗝️ ครบทั้ง 7! ห้องลับเปิดแล้ว — 🌟 ระบบเสริม → 🗝️'),2500)}
window.eggOpen=function(){const R=LG('murim_egg',{}),n=EGK.filter(x=>R[x]).length;
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🗝️ ห้องลับ</h3><p class="tag2">ความลับ 7 อย่างซ่อนอยู่ทั่วเว็บ · พบแล้ว ${n}/7</p><div class="x4g">${EGK.map(k=>`<span class="${R[k]?'on':''}" title="${R[k]?EGG[k][1]:'???'}">${R[k]?EGG[k][0]:'❔'}</span>`).join('')}</div>
 <div class="x4c x4l">${EGK.map(k=>`<p>${R[k]?'✅ '+EGG[k][1]:'❔ '+['เวลาที่คนส่วนใหญ่หลับ','ตอนดวงจันทร์กลมที่สุด','ชื่อเว็บไม่ได้มีไว้ดูอย่างเดียว','ที่ลึกที่สุดของหน้าแรก','อ่านคู่มือบ่อยๆ','เลขมงคลซ้อนกันสองตัว','แตะสิ่งที่ใหญ่ที่สุดบนหน้าแรกให้เร็ว'][EGK.indexOf(k)]}</p>`).join('')}</div>
 ${n===7?`<div class="x4c">📜 <b>บันทึกหลังกระจก</b><br>"ทุกชีวิตที่คุณเล่น คือหน้าหนึ่งของนิยายเล่มเดียวกัน ผู้เขียนไม่ใช่ฟ้า ไม่ใช่ระบบ — คือคุณ" — ลายมือที่ไม่มีใครรู้ว่าเป็นของใคร</div><button class="gbtn" style="width:100%" onclick="eggLife()">🗝️ เริ่มชีวิตผู้ไขความลับ (ยุทธภพ · ปัญญา/เสน่ห์/กรรมเพิ่ม)</button>`:''}`,'x4egg')};
window.eggLife=function(){LP('murim_eggLife',1);closeM();try{if(window.wpSel)wpSel('murim');setTimeout(()=>{try{qStart()}catch(e){}},200)}catch(e){}};
try{const h=new Date().getHours();if(h===3)setTimeout(()=>egg('am3'),3000);const ph=((Date.now()/864e5-10957.8)/29.530588853)%1;if(Math.abs((ph<0?ph+1:ph)-.5)<.035)setTimeout(()=>egg('moon'),3500)}catch(e){}
{let tc=0,tt=0,hd=0;document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;if(t.closest('#title .big .gold')){const n=Date.now();if(n-tt>2500)tc=0;tt=n;if(++tc>=7){tc=0;egg('tap')}}},true);
 document.addEventListener('pointerdown',e=>{const t=e.target;if(t&&t.closest&&t.closest('#title .big')){clearTimeout(hd);hd=setTimeout(()=>egg('hold'),3000)}},true);['pointerup','pointercancel','pointermove'].forEach(ev=>document.addEventListener(ev,e=>{if(ev!=='pointermove'||Math.abs(e.movementY||0)>4)clearTimeout(hd)},true))}
document.addEventListener('scroll',e=>{try{const t=e.target;if(t&&t.id==='title'&&t.scrollTop+t.clientHeight>=t.scrollHeight-4)egg('deep')}catch(x){}},true);
window.addEventListener('scroll',()=>{try{if(document.getElementById('title')&&document.getElementById('title').classList.contains('on')&&innerHeight+scrollY>=document.documentElement.scrollHeight-4)egg('deep')}catch(x){}},{passive:true});
// นับเปิดคู่มือ + เครดิต (ดูหน้าต่างที่เปิด)
let lastK='';new MutationObserver(()=>{try{const ed=$$('dhED');if(ed&&!ed.dataset.x4)credits(ed)}catch(e){}}).observe(document.body,{childList:true,subtree:false});
{const go=()=>{const m=$$('modal');if(!m)return setTimeout(go,1000);new MutationObserver(()=>{try{const k=m.dataset.k||'';if(k!==lastK){lastK=k;if(k==='guide'){const n=(LG('murim_eggG',0)|0)+1;LP('murim_eggG',n);if(n>=10)egg('guide')}}bugInject(m)}catch(e){}}).observe(m,{attributes:true,attributeFilter:['data-k'],childList:true})};go()}

// ---------------------------------------------------------------- 🎬 เครดิต: ภาพ + ตัวละครที่เคยพบ
function credits(ed){ed.dataset.x4=1;if(!window.AB('credits_cast'))return;try{const inn=ed.querySelector('.edIn');if(!inn)return;
 const AL=(typeof S!=='undefined'&&S&&S.album||[]).filter(x=>x&&x.u).slice(-6);
 const REL={friend:'เพื่อนสนิท',rival:'คู่แข่ง',spouse:'คู่ชีวิต',sect:'ศิษย์ร่วมสำนัก',master:'อาจารย์',enemy:'ศัตรู',lover:'คนรัก'};
 const P=(typeof peers!=='undefined'&&Array.isArray(peers)?peers:[]).filter(p=>p&&p.n).slice(0,10).map(p=>`รับบทเป็น${REL[p.rel]||'คนที่เคยพบ'}: ${p.n}`);
 const h=inn.querySelector('h2');const ph=AL.length?`<div class="x4Ph">${AL.map(x=>`<figure><img src="${x.u}" alt=""><figcaption>อายุ ${x.a} · ${E(String(x.cap||'').replace(/<[^>]+>/g,'').slice(0,26))}</figcaption></figure>`).join('')}</div>`:'';
 if(h&&ph)h.insertAdjacentHTML('afterend',ph);const sub=inn.querySelector('.edT');if(P.length&&sub)sub.insertAdjacentHTML('beforebegin',`<h4>ตัวละครที่เคยพบ</h4>${P.map(x=>`<p>${E(x)}</p>`).join('')}`)}catch(e){}}

// ---------------------------------------------------------------- 🎧 ดนตรีตามอารมณ์
let MAC=null,mT=0;const moodOn=()=>LG('murim_mood',1)&&window.AB('mood_music')&&(typeof sfxOn==='undefined'||sfxOn);
function tone(f,t,d,type,v){const o=MAC.createOscillator(),g=MAC.createGain();o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.05,t+.03);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(MAC.destination);o.start(t);o.stop(t+d+.05)}
function mood(a){if(!a||!moodOn()||document.hidden)return;const c=a.cls||'',tx=String(a.html||'').replace(/<[^>]+>/g,'');let k='';
 if(c==='myth'||/ทะลวง|ปลดปล่อย|แชมป์|ชนะ/.test(tx))k='epic';else if(c==='bad'||/ตาย|จากไป|สูญเสีย|ร้องไห้/.test(tx))k='sad';else if(/แต่งงาน|รัก|จูบ|คนรัก/.test(tx))k='love';else if(/สู้|ดวล|ฟัน|โจมตี|บุก/.test(tx))k='fight';if(!k)return;
 const n=Date.now();if(n-mT<9000)return;mT=n;try{MAC=MAC||new(window.AudioContext||window.webkitAudioContext)();if(MAC.state==='suspended')MAC.resume();const t=MAC.currentTime+.02;
  if(k==='epic')[392,523,659,784].forEach((f,i)=>tone(f,t+i*.12,.9,'triangle',.045));
  if(k==='sad')[440,392,349,330].forEach((f,i)=>tone(f,t+i*.35,1.1,'sine',.04));
  if(k==='love')[523,659,784,659,1046].forEach((f,i)=>tone(f,t+i*.16,.7,'triangle',.035));
  if(k==='fight'){for(let i=0;i<4;i++)tone(90,t+i*.18,.16,'square',.06);tone(196,t+.75,.4,'sawtooth',.03)}}catch(e){}}

// ---------------------------------------------------------------- 🌦️ ท้องฟ้าตามเวลาจริง + อากาศจริง (เลือกเปิด)
let WX=null;
function sky(){try{const sc=$$('sceneBox')||$$('scene');if(!sc||!LG('murim_rtsky',1))return rm();if(getComputedStyle(sc).position==='static')sc.style.position='relative';
 let o=$$('x4Sky');if(!o){o=document.createElement('div');o.id='x4Sky';sc.appendChild(o)}const h=new Date().getHours()+new Date().getMinutes()/60;
 const bg=h<5||h>=20?'rgba(40,50,120,.38)':h<7?'rgba(255,150,120,.18)':h>=17.5?'rgba(255,120,60,.2)':'rgba(0,0,0,0)';if(o.style.background!==bg)o.style.background=bg;
 const rain=WX&&LG('murim_rtwx',0)&&[51,53,55,61,63,65,80,81,82,95,96,99].includes(WX.w);let r=$$('x4Rain');if(rain&&!r){r=document.createElement('div');r.id='x4Rain';sc.appendChild(r)}else if(!rain&&r)r.remove()}catch(e){}
 function rm(){const o=$$('x4Sky');if(o)o.remove();const r=$$('x4Rain');if(r)r.remove()}}
setInterval(sky,60000);setTimeout(sky,4000);
function wxPull(){if(!LG('murim_rtwx',0))return;const c=LG('murim_rtwxll',null);if(!c)return;net('wx',{la:c[0],lo:c[1]}).then(j=>{if(j&&j.w!=null){WX=j;sky()}})}
setInterval(wxPull,30*60000);setTimeout(wxPull,5000);
window.rtwxToggle=function(){if(LG('murim_rtwx',0)){LP('murim_rtwx',0);WX=null;sky();tst('ปิดอากาศจริงแล้ว');return x4Set()}
 if(!navigator.geolocation)return tst('เครื่องนี้หาตำแหน่งไม่ได้');navigator.geolocation.getCurrentPosition(p=>{LP('murim_rtwxll',[Math.round(p.coords.latitude*10)/10,Math.round(p.coords.longitude*10)/10]);LP('murim_rtwx',1);wxPull();tst('🌦️ เปิดอากาศจริงแล้ว (ใช้พิกัดคร่าวๆ ไม่เก็บไว้ที่ไหน)');x4Set()},()=>tst('ไม่ได้รับอนุญาตตำแหน่ง'),{timeout:8000,maximumAge:36e5})};
window.x4Set=function(){modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🌦️ บรรยากาศ</h3>
 <button class="opt" style="width:100%" onclick="LS.set('murim_rtsky',${LG('murim_rtsky',1)?0:1});x4Set()">🌅 ท้องฟ้าตามเวลาจริง: <b>${LG('murim_rtsky',1)?'เปิด':'ปิด'}</b></button>
 <button class="opt" style="width:100%" onclick="rtwxToggle()">🌧️ ฝนตามอากาศจริงแถวบ้าน: <b>${LG('murim_rtwx',0)?'เปิด':'ปิด'}</b><small class="tag2" style="display:block">ขอตำแหน่งคร่าวๆ ครั้งเดียว</small></button>
 <button class="opt" style="width:100%" onclick="LS.set('murim_mood',${LG('murim_mood',1)?0:1});x4Set()">🎧 ดนตรีตามอารมณ์เรื่อง: <b>${LG('murim_mood',1)?'เปิด':'ปิด'}</b></button>`,'x4set')};

// ---------------------------------------------------------------- 📜 นิยายต่อกัน
let CN=null;
function cnPack(d){try{if(!d||!d.id||!window.EVD||EVD.get('cn_'+d.id))return;const L=d.lines||[];const x=L.join(' ').slice(0,480);
 EVD.pack('cn_'+d.id,[{id:'cn_'+d.id,w:['murim','xian','mw','soul','sky'],age:[12,80],p:.05,once:1,t:'📜 เรื่องเล่าจากผู้คน',x:x+(L.join(' ').length>480?'…':''),
  o:[{t:'📖 ฟังจนจบ',s:'ปัญญา +',e:{int:1},log:`📜 เรื่องเล่านี้เขียนต่อกันโดยผู้คน ${d.authors.length} คน: ${d.authors.slice(0,8).join(', ')}${d.authors.length>8?' …':''}`},{t:'🙏 จดจำไว้',e:{karma:1},log:'📜 คุณจดจำเรื่องเล่านั้นไว้ แล้วเล่าต่อให้คนรุ่นหลัง'}]}])}catch(e){}}
async function cnPull(){const j=await net('cnget');if(j){CN=j;cnPack(j.done)}return j}
setTimeout(cnPull,7000);setInterval(cnPull,60*60000);
window.cnovOpen=async function(){modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📜 นิยายต่อกัน</h3><p class="tag2">กำลังโหลด…</p>`,'x4cn');const j=await cnPull();const m=$$('modal');if(!m||m.dataset.k!=='x4cn')return;
 if(!j)return modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📜 นิยายต่อกัน</h3><p class="tag2">ต้องต่อเน็ตก่อน</p>`,'x4cn');
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📜 นิยายต่อกัน</h3><p class="tag2">ทุกคนเขียนต่อได้วันละ 1 บรรทัด · ครบ 30 บรรทัดเรื่องนี้จะกลายเป็นเหตุการณ์จริงในเกมของทุกคน พร้อมชื่อคนเขียน</p>
 <div class="x4c x4l"><b>เรื่องที่กำลังเขียน (${j.cur.length}/30)</b>${j.cur.length?j.cur.map((x,i)=>`<p>${i+1}. ${E(x.m)} <small class="tag2">— ${E(x.n)}</small></p>`).join(''):'<p class="tag2">ยังไม่มีใครเริ่ม เขียนบรรทัดแรกเลย</p>'}</div>
 ${j.mine?'<p class="tag2" style="text-align:center">✅ วันนี้คุณเขียนแล้ว พรุ่งนี้มาต่อได้อีก</p>':`<div class="x4c"><textarea id="x4Cn" rows="2" maxlength="80" placeholder="เขียนต่อจากบรรทัดล่าสุด (ไม่เกิน 80 ตัวอักษร)"></textarea><button class="gbtn" style="width:100%;margin-top:6px" onclick="cnAdd(this)">✍️ เขียนต่อ</button></div>`}
 ${j.done?`<div class="x4c x4l"><b>📖 เรื่องล่าสุดที่จบแล้ว</b> (อยู่ในเกมแล้ว)<p>${E(j.done.lines.join(' '))}</p><p class="tag2">เขียนโดย ${E(j.done.authors.join(', '))}</p></div>`:''}`,'x4cn')};
window.cnAdd=async function(b){const t=(($$('x4Cn')||{}).value||'').trim();if(t.length<4)return tst('เขียนอีกนิด');b.disabled=true;const j=await net('cnadd',{m:t,n:nm()});if(j&&j.ok){tst('✍️ เพิ่มบรรทัดแล้ว');cnovOpen()}else{b.disabled=false;tst(j&&j.rate?'วันนี้เขียนแล้ว':'ส่งไม่ได้')}};

// ---------------------------------------------------------------- ⚔️ ศึกวิญญาณบรรพชน
const RANKS=()=>{const a=[];try{(window.W0&&W0.realm||REALMS.map(r=>r.n)).forEach((n,i)=>a.push([n,i]));(typeof XREALM!=='undefined'?XREALM:[]).forEach((n,i)=>a.push([n,10+i]));(typeof XGOD!=='undefined'?XGOD:[]).forEach((n,i)=>a.push([n,22+i]))}catch(e){}return a};
window.spiritOpen=function(){const G=(LG('murim_graves',[])||[]).filter(g=>g&&g.n).slice(0,24);if(G.length<2)return modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>⚔️ ศึกวิญญาณบรรพชน</h3><p class="tag2">ต้องจบชีวิตอย่างน้อย 2 ชีวิต วิญญาณถึงจะมาประลองกันได้</p>`,'x4sp');
 const day=new Date(Date.now()+7*3600e3).toISOString().slice(0,10);let cache=LG('murim_spirit',null);
 if(!cache||cache.d!==day||cache.n!==G.length){let seed=[...day].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7);const rnd=()=>{seed=seed*1103515245+12345&0x7fffffff;return seed/0x7fffffff};
  const R=RANKS(),rk=g=>{const f=R.find(x=>String(g.r||'').includes(x[0]));return(f?f[1]:0)*10+Math.min(60,(+g.a||0)/4)};
  let P=G.slice().sort(()=>rnd()-.5).slice(0,Math.min(8,G.length)).map(g=>({n:g.n,e:String(g.e||'').replace(/<[^>]+>/g,''),a:g.a,r:g.r,p:rk(g)}));const lines=[];let rd=1;
  const VB=['ฟาดฟันกันกลางสายฟ้า','ปะทะกันเงียบๆ บนผิวน้ำ','ประลองกันจนภูเขาถล่มไปครึ่งลูก','สู้กันแค่สามกระบวนท่า','จ้องตากันจนพระอาทิตย์ตก แล้วจึงลงมือ'];
  while(P.length>1){const nx=[];for(let i=0;i<P.length;i+=2){const a=P[i],b=P[i+1];if(!b){nx.push(a);continue}const w=(a.p+rnd()*40)>=(b.p+rnd()*40)?a:b,l=w===a?b:a;lines.push(`รอบ ${rd}: <b>${E(w.n)}</b> กับ ${E(l.n)} ${VB[Math.floor(rnd()*VB.length)]} — ${E(w.n)} ชนะ`);nx.push(w)}P=nx;rd++}
  cache={d:day,n:G.length,lines,ch:P[0]};LP('murim_spirit',cache)}
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>⚔️ ศึกวิญญาณบรรพชน</h3><p class="tag2">ชีวิตที่จบแล้วของคุณลุกขึ้นมาประลองกันเองวันละครั้ง (${day}) · ไม่มีทำเนียบ มีแต่ตำนานในตระกูล</p>
 <div class="x4c x4l">${cache.lines.map(x=>`<p>${x}</p>`).join('')}</div><div class="x4c" style="text-align:center">👑 แชมป์วันนี้ <b class="x4w">${E(cache.ch.n)}</b>${cache.ch.e?' 「'+E(cache.ch.e)+'」':''}<br><small class="tag2">${E(cache.ch.r||'')} · ${cache.ch.a||0} ปี</small></div>`,'x4sp')};

// ---------------------------------------------------------------- 🏠 ตู้โชว์บ้าน + สมุดเยี่ยม
function showcase(){const G=LG('murim_graves',[])||[],T=(LG('murim_isle_tt',{})||{}).got||{},N=LG('murim_lnov',[])||[],M=(LG('murim_smis',{got:{}})||{}).got||{},EG=LG('murim_egg',{})||{};
 const it=[];G.filter(g=>g.e).slice(0,8).forEach(g=>it.push(`🏮 ${g.n} 「${String(g.e).replace(/<[^>]+>/g,'')}」`));Object.keys(M).slice(0,6).forEach(k=>SM[k]&&it.push(`🎯 ${SM[k][0]} ${SM[k][1]}`));Object.keys(T).slice(0,6).forEach(k=>it.push('🏝️ ฉายาเกาะ: '+k));
 const st=[`ชีวิตที่จบแล้ว ${G.length}`,`อยู่นานสุด ${G.length?Math.max(...G.map(g=>+g.a||0)):0} ปี`,`นิยายชีวิต ${N.length} เล่ม`,`ความลับ ${EGK.filter(k=>EG[k]).length}/7`];return{n:nm()||'เจ้าของบ้าน',it:it.slice(0,24),st}}
window.homeOpen=async function(){modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🏠 ตู้โชว์บ้านของฉัน</h3><p class="tag2">กำลังจัดตู้…</p>`,'x4hm');const D=showcase(),j=await net('hput',{d:D}),me=await net('hmine');
 const u=j&&j.c?location.origin+'/?home='+j.c:'';const sg=me&&me.sg||[];
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🏠 ตู้โชว์บ้านของฉัน</h3><div class="x4c x4l"><b>${E(D.n)}</b><p class="tag2">${D.st.map(E).join(' · ')}</p>${D.it.length?D.it.map(x=>`<p>${E(x)}</p>`).join(''):'<p class="tag2">ตู้ยังว่าง — จบชีวิตที่มีฉายา ทำภารกิจลับ หรือเก็บฉายาเกาะเพื่อเติมตู้</p>'}</div>
 ${u?`<div class="x4c">🔗 ส่งลิงก์ให้เพื่อนมาเยี่ยมและเซ็นสมุดเยี่ยม<input readonly value="${u}" style="width:100%;box-sizing:border-box;margin-top:5px;padding:7px;border-radius:9px;border:2px solid var(--line,#ccc);background:transparent;color:inherit"><button class="gbtn" style="width:100%;margin-top:6px" onclick="try{navigator.share?navigator.share({url:'${u}',title:'มาเยี่ยมบ้านฉันใน 1 ใน นวนิยาย'}):navigator.clipboard.writeText('${u}')}catch(e){}">📤 แชร์ลิงก์บ้าน</button></div>`:'<p class="tag2">ต่อเน็ตเพื่อเปิดบ้านให้เพื่อนเยี่ยม</p>'}
 <div class="x4c x4l"><b>📖 สมุดเยี่ยม (${sg.length})</b>${sg.length?sg.map(x=>`<p>"${E(x.m)}" <small class="tag2">— ${E(x.n)}</small></p>`).join(''):'<p class="tag2">ยังไม่มีใครมาเยี่ยม</p>'}</div>`,'x4hm')};
async function homeVisit(c){const j=await net('hget',{c});if(!j||!j.ok||!j.d)return tst('ไม่พบบ้านนี้');const D=j.d;
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🏠 บ้านของ ${E(D.n)}</h3><div class="x4c x4l"><p class="tag2">${(D.st||[]).map(E).join(' · ')}</p>${(D.it||[]).map(x=>`<p>${E(x)}</p>`).join('')||'<p class="tag2">ตู้โชว์ยังว่าง</p>'}</div>
 <div class="x4c x4l"><b>📖 สมุดเยี่ยม</b>${(j.sg||[]).slice(0,10).map(x=>`<p>"${E(x.m)}" <small class="tag2">— ${E(x.n)}</small></p>`).join('')||'<p class="tag2">เป็นคนแรกที่เซ็น</p>'}</div>
 ${j.me?'':`<div class="x4c"><textarea id="x4Sg" rows="2" maxlength="80" placeholder="เขียนอะไรไว้ให้เจ้าของบ้าน"></textarea><button class="gbtn" style="width:100%;margin-top:6px" onclick="homeSign('${E(c)}',this)">✍️ เซ็นสมุดเยี่ยม</button></div>`}`,'x4hv')}
window.homeSign=async function(c,b){const t=(($$('x4Sg')||{}).value||'').trim();if(t.length<2)return;b.disabled=true;const j=await net('hsign',{c,m:t,n:nm()});b.textContent=j&&j.ok?'✅ เซ็นแล้ว':j&&j.rate?'เซ็นบ้านนี้ได้ชั่วโมงละครั้ง':'เซ็นไม่ได้'};
try{const c=new URLSearchParams(location.search).get('home');if(c&&/^[a-z0-9]{8}$/.test(c))setTimeout(()=>homeVisit(c),3500)}catch(e){}

// ---------------------------------------------------------------- 🐞 แจ้งบั๊กพร้อมเซฟ
function bugInject(m){if(!m||!m.querySelector('#bugTx')||m.querySelector('.x4Bug'))return;const tx=m.querySelector('#bugTx');
 tx.insertAdjacentHTML('afterend',`<button class="gbtn x4Bug" style="width:100%;margin-top:6px" onclick="bugWithSave(this)">📨 ส่งให้ทีมงานพร้อมเซฟ + 20 ปีล่าสุด</button><p class="tag2 x4Bug" style="margin:2px 0 0">ช่วยให้หาสาเหตุได้ไวขึ้น · เซฟเก็บไว้ 30 วัน เห็นเฉพาะทีมงาน</p>`)}
window.bugWithSave=async function(b){const x=(($$('bugTx')||{}).value||'').trim();if(x.length<3)return tst('พิมพ์รายละเอียดก่อน');b.disabled=true;b.textContent='📨 กำลังส่ง…';
 try{const j=await api('bug',{n:nm(),k:'bug',x,v:typeof VERSION!=='undefined'?VERSION:'',info:typeof bugInfo==='function'?bugInfo():''});let sv='',lg='';try{sv=alive()?saveCode():''}catch(e){}try{lg=alive()?(S.key||[]).slice(-40).join('\n'):''}catch(e){}
  if(j&&j.i&&(sv||lg))await net('bugsv',{i:j.i,sv,lg});b.textContent='✅ ส่งแล้ว ขอบคุณมาก';const t=$$('bugTx');if(t)t.value=''}catch(e){b.disabled=false;b.textContent=e&&e.message==='rate'?'รอ 30 วินาทีก่อนส่งใหม่':'ส่งไม่สำเร็จ ลองใหม่'}};

// เมนู ☰ ระหว่างเล่น
try{const hm=()=>{if(!window.H)return setTimeout(hm,1600);H.on('menu','x4',m=>{try{const g=m.querySelector('.mgrid');if(!g||g.querySelector('.x4B'))return;g.insertAdjacentHTML('beforeend','<button class="opt x4B" onclick="closeM();setTimeout(x4Set,120)">🌦️ บรรยากาศ</button>')}catch(e){}})};hm()}catch(e){}
})()}catch(e){console.error('x4',e)}
try{wReady('x4')}catch(e){}
