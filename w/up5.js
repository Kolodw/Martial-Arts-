// ============================================================
// /w/up5.js 🧱 อัปเกรดของเก่า + ต่อยอด (BLOCK 363 · H ล้วน · ไม่ห่อฟังก์ชันกลาง)
//  🗂️ หน้ากระเป๋า/วิชา/สำนัก: โหมดการ์ด 2 คอลัมน์ + ช่องค้นหา (ดูจากหัวหน้าต่าง · #modal[data-u5])
//  📖 หน้าจบชีวิต: การ์ด "ปิดเล่ม" รวมทางไปต่อ (นิยาย · เครดิต · ย้อนเวลา · จดหมาย · ภารกิจลับ) บนสุดของ #end
//  🧭 ชีวิตแรก: บทนำแบบเรื่องเล่าในบันทึก (ไม่ใช่กล่อง) ตามอายุ · LS murim_onb5
//  📅 ชะตาประจำวัน: แถบนับถอยหลัง + ตารางย้อนหลัง 7 วัน
//  📬 สรุปสัปดาห์: เปิดครั้งแรกของสัปดาห์ (จันทร์ เวลาไทย) → การ์ดสรุป · LS murim_wk5
//  🎭 ตัวละครประจำเว็บ 3 คน: ข้ามโลก/ข้ามชีวิต จำได้ว่าเจอคุณกี่ครั้ง (LS murim_npcx) → EVD.pack แบบสร้างสดต่อชีวิต + _evfx.npcx
//  🗺️ แผนที่ชีวิต: ความคืบหน้าทุกคอลเลกชันในหน้าเดียว · lmapOpen()
//  🌐 ภาษาอังกฤษของหน้าใหม่: โหลด w/en3.js เมื่อ LANG==='en'
// ============================================================
try{(()=>{if(window._up5)return;window._up5=1;
const $$=id=>document.getElementById(id);
const LG=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const LP=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const E=s=>String(s==null?'':s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const alive=()=>typeof S!=='undefined'&&S&&S.alive;
const thDay=()=>new Date(Date.now()+7*3600e3);
try{if(typeof LANG!=='undefined'&&LANG==='en'&&window.wLoad)wLoad('en3').catch(()=>{})}catch(e){}
const css=document.createElement('style');css.textContent=`
#modal[data-u5] .item{display:inline-block;vertical-align:top;width:calc(50% - 6px);box-sizing:border-box;margin:3px!important;padding:8px!important}
#modal[data-u5] .item .h{flex-direction:column;align-items:flex-start;gap:2px}#modal[data-u5] .item p{font-size:12px;line-height:1.4}#modal[data-u5] .item button{font-size:11.5px}
@media(min-width:720px){#modal[data-u5] .item{width:calc(33.3% - 6px)}}
#modal[data-u5] .u5q{position:sticky;top:-14px;z-index:4;background:var(--w,#fff);padding:6px 0;margin:4px 0}#modal[data-u5] .u5q input{width:100%;box-sizing:border-box;padding:8px 11px;border-radius:10px;border:2px solid var(--line,#ccc);background:var(--card,#fff);color:var(--ink,#222);font:inherit;font-size:14px}
#end .u5End{margin:10px auto;max-width:520px;padding:12px;border-radius:16px;background:linear-gradient(160deg,#2b1d55,#14102e 75%);color:#f6ecd4;border:1.5px solid #c9a24a;box-shadow:0 6px 22px #0005}
#end .u5End h3{margin:0 0 6px;font-size:17px}#end .u5End .g{display:grid;grid-template-columns:1fr 1fr;gap:6px}#end .u5End button{border:1px solid #ffd27a66;background:#ffffff12;color:#f6ecd4;border-radius:11px;padding:9px 6px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
#end .u5End .ms{font-size:12.5px;margin:6px 0 8px;padding:6px 9px;border-radius:9px;background:#ffd27a1a}
#modal[data-k="daily2"] .u5Cd{display:flex;justify-content:center;gap:6px;margin:6px 0}#modal[data-k="daily2"] .u5Cd b{min-width:44px;padding:6px 4px;border-radius:10px;background:rgba(255,214,110,.16);border:1px solid rgba(255,214,110,.45);text-align:center;font-size:18px}#modal[data-k="daily2"] .u5Cd small{display:block;font-size:10px;opacity:.7;font-weight:400}
#modal[data-k="daily2"] .u5H{font-size:12px;line-height:1.3;letter-spacing:1px}
#modal[data-k^="u5"] .u5r{display:flex;align-items:center;gap:8px;margin:6px 0;font-size:13px}#modal[data-k^="u5"] .u5r i{flex:1;height:10px;border-radius:6px;background:rgba(127,127,127,.2);overflow:hidden}#modal[data-k^="u5"] .u5r i b{display:block;height:100%;background:var(--pink,#e05a8a)}
#modal[data-k^="u5"] .u5r button{border:0;background:none;color:var(--pink,#e05a8a);font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}`;document.head.appendChild(css);

// ---------------------------------------------------------------- 🗂️ โหมดการ์ด + ค้นหา
const CARD=/วิชายุทธ์|กระเป๋า|คลังของ|สำนัก|ศิษย์|ของในตัว|ตำรา/;
let mWatch=null;function cardMode(){const m=$$('modal');if(!m)return;const h=m.querySelector('h3');const items=m.querySelectorAll(':scope>.item');
 const want=h&&CARD.test(h.textContent||'')&&items.length>=4&&!/choice|book|guide|nwx|lnov/.test(m.dataset.k||'');
 if(!want){if(m.hasAttribute('data-u5'))m.removeAttribute('data-u5');return}
 if(!m.hasAttribute('data-u5'))m.setAttribute('data-u5','');
 if(!m.querySelector('.u5q')){h.insertAdjacentHTML('afterend','<div class="u5q"><input type="search" placeholder="🔍 ค้นหาในหน้านี้…" oninput="_up5.q(this.value)"></div>')}}
function q(v){const t=String(v||'').trim().toLowerCase(),m=$$('modal');if(!m)return;m.querySelectorAll(':scope>.item').forEach(it=>{const on=!t||(it.textContent||'').toLowerCase().includes(t);const d=on?'':'none';if(it.style.display!==d)it.style.display=d})}
{const go=()=>{const m=$$('modal');if(!m)return setTimeout(go,1000);let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(()=>{try{cardMode()}catch(e){}},60)}).observe(m,{childList:true})};go()}

// ---------------------------------------------------------------- 📖 หน้าจบชีวิต: ปิดเล่ม
let endSeen=0;function endHub(){const e=$$('end');if(!e||!e.classList.contains('on')||e.querySelector('.u5End'))return;const N=(LG('murim_lnov',[])||[])[0];if(!N||N.d<Date.now()-10*60e3)return;
 const MS=LG('murim_smis5',null);const alt=LG('murim_alt',null);
 const b=[];b.push(`<button onclick="lnovOpen(0)">📖 อ่านนิยายชีวิตนี้</button>`);
 if(document.querySelector('.dhEdB'))b.push(`<button onclick="document.querySelector('.dhEdB').click()">🎞️ เครดิตตอนจบ</button>`);
 if(alt&&alt.pts&&alt.pts.length&&typeof altOpen==='function')b.push(`<button onclick="altOpen()">⏳ ถ้าตอนนั้นเลือกอีกทาง</button>`);
 if(typeof letterOpen==='function')b.push(`<button onclick="letterOpen()">💌 จดหมายถึงคนแปลกหน้า</button>`);
 if(typeof lmapOpen==='function')b.push(`<button onclick="lmapOpen()">🗺️ แผนที่ชีวิต</button>`);
 e.insertAdjacentHTML('afterbegin',`<div class="u5End"><h3>📕 ปิดเล่ม · ${E(N.n)}</h3><div style="font-size:12.5px;opacity:.85">${E(N.w)} · ${N.a} ปี · ${N.ch.length} บท${N.c?' · '+E(N.c):''}</div>${MS&&MS.t>Date.now()-10*60e3?`<div class="ms">🎯 ภารกิจลับ: ${E(MS.x)}</div>`:''}<div class="g" style="margin-top:8px">${b.join('')}</div></div>`)}
setInterval(()=>{try{endHub()}catch(e){}},1500);
// เก็บผลภารกิจลับจาก toast ของ x4 (อ่านจาก LS murim_smis ก่อน/หลัง)
try{const hk=()=>{if(!window.H)return setTimeout(hk,1500);
 H.on('death','up5',S0=>{try{const k=S0._sm;const R=(LG('murim_smis',{got:{}})||{}).got||{};setTimeout(()=>{try{const R2=(LG('murim_smis',{got:{}})||{}).got||{};const ok=(R2[k]|0)>(R[k]|0);LP('murim_smis5',{t:Date.now(),x:(ok?'สำเร็จ! ':'ยังไม่สำเร็จ — ')+(window._x4SM&&window._x4SM[k]?window._x4SM[k]:k)})}catch(e){}},600)}catch(e){}
  try{const n=(LG('murim_stats',{}).lives|0);if(n<=1&&!LG('murim_onb5d',0)){LP('murim_onb5d',1);setTimeout(()=>{try{toast('📕 ชีวิตแรกจบแล้ว — ทุกชีวิตที่จบจะถูกเก็บเป็นนิยาย และของบางอย่างจะตามไปชาติหน้า')}catch(e){}},3200)}}catch(e){}});
 // 🧭 ชีวิตแรก
 H.on('year','up5-onb',S0=>{try{const n=(LG('murim_stats',{}).lives|0);if(n>0)return;const D=LG('murim_onb5',{});const a=S0.age|0;const say=(k,t)=>{if(D[k])return;D[k]=1;LP('murim_onb5',D);log(t,'sum')};
  if(a>=1)say('a1','🧭 <i>เสียงเล่าเรื่อง:</i> นี่คือชีวิตแรกของคุณ ทุกปีที่ผ่านไปจะมีเรื่องราวเกิดขึ้นในบันทึกนี้ บางปีเงียบ บางปีเปลี่ยนทั้งชีวิต');
  if(a>=4)say('a4','🧭 <i>เสียงเล่าเรื่อง:</i> เมื่อมีเรื่องให้ตัดสินใจ หน้าต่างจะเปิดขึ้น — ไม่มีคำตอบผิด มีแต่ชีวิตที่ต่างกัน');
  if(a>=8)say('a8','🧭 <i>เสียงเล่าเรื่อง:</i> ปุ่ม ☰ เมนู คือทุกอย่างที่คุณทำได้: ฝึกฝน ไปเมือง ดูวิชา ดูครอบครัว · ถ้าไม่อยากกดเอง ลองปุ่ม 🤖 ออโต้');
  if(a>=14)say('a14','🧭 <i>เสียงเล่าเรื่อง:</i> พลังของคุณโตจากการฝึกทุกปี เมื่อถึงขีดหนึ่งจะ<b>ทะลวงขั้น</b> — ขั้นยิ่งสูง ยิ่งอยู่ได้นาน');
  if(a>=17)say('a17','🧭 <i>เสียงเล่าเรื่อง:</i> ชีวิตนี้จะจบสักวัน ไม่ต้องกลัว — เรื่องราวจะถูกเก็บเป็นนิยาย และของบางอย่างจะตามไปถึงชาติหน้า')}catch(e){}});
 H.on('menu','up5',m=>{try{const g=m.querySelector('.mgrid');if(!g||g.querySelector('.u5B'))return;g.insertAdjacentHTML('beforeend','<button class="opt u5B" onclick="closeM();setTimeout(lmapOpen,120)">🗺️ แผนที่ชีวิต</button>')}catch(e){}});
 H.on('life','up5-npc',S0=>{try{npcPack(S0)}catch(e){console.error('npcx',e)}});
};hk()}catch(e){}

// ---------------------------------------------------------------- 📅 ชะตาประจำวัน: นับถอยหลัง + 7 วัน
setInterval(()=>{try{const m=$$('modal');if(!m||m.dataset.k!=='daily2')return;const go=m.querySelector('.dlGo');if(!go)return;
 const t=thDay(),ms=864e5-((t.getUTCHours()*3600+t.getUTCMinutes()*60+t.getUTCSeconds())*1000),h=Math.floor(ms/36e5),mi=Math.floor(ms%36e5/6e4),se=Math.floor(ms%6e4/1e3);
 let c=m.querySelector('.u5Cd');if(!c){go.insertAdjacentHTML('beforebegin','<div class="u5Cd"></div><div class="u5H"></div>');c=m.querySelector('.u5Cd');
  const D=LG('murim_dgrid',{})||{},K=Object.keys(D).sort().slice(-7);const H7=m.querySelector('.u5H');if(H7&&K.length)H7.innerHTML='<div class="tag2" style="text-align:center">ตารางย้อนหลัง</div>'+K.map(k=>`<div>${E(k.slice(5))} ${[...D[k].g].slice(0,20).join('')}${[...D[k].g].length>20?'…':''} <small>${D[k].a} ปี</small></div>`).join('')}
 const v=`<b>${h}<small>ชม.</small></b><b>${String(mi).padStart(2,'0')}<small>นาที</small></b><b>${String(se).padStart(2,'0')}<small>วิ</small></b>`;if(c._v!==v){c.innerHTML=v;c._v=v}}catch(e){}},1000);

// ---------------------------------------------------------------- 📬 สรุปสัปดาห์
function weekKey(){const t=thDay();const d=Math.floor(Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())/864e5);return Math.floor((d+3)/7)}
async function weekly(){try{const wk=weekKey(),W=LG('murim_wk5',null);if(!W){LP('murim_wk5',{k:wk,l:(LG('murim_stats',{}).lives|0)});return}if(W.k===wk)return;
 const lives=(LG('murim_stats',{}).lives|0),nL=Math.max(0,lives-(W.l|0));LP('murim_wk5',{k:wk,l:lives});if(!nL)return;
 const N=(LG('murim_lnov',[])||[]).filter(x=>x.d>Date.now()-7*864e5),best=N.slice().sort((a,b)=>b.a-a.a)[0];let sg=0,cn=null;
 try{if(typeof api==='function'){const j=await api('x4',{o:'hmine'});sg=j&&j.sg?j.sg.filter(x=>x.t>Date.now()-7*864e5).length:0;const c=await api('x4',{o:'cnget'});cn=c&&c.cur?c.cur.length:null}}catch(e){}
 setTimeout(()=>{try{if(typeof modalOpen!=='undefined'&&modalOpen)return;modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>📬 สรุปสัปดาห์ที่แล้ว</h3>
  <div class="item">📕 จบไป <b>${nL}</b> ชีวิต${best?` · ชีวิตที่ยืนยาวที่สุด <b>${E(best.n)}</b> ${best.a} ปี`:''}</div>
  ${sg?`<div class="item">🏠 มีคนมาเซ็นสมุดเยี่ยมบ้านคุณ <b>${sg}</b> คน</div>`:''}${cn!=null?`<div class="item">📜 นิยายต่อกันตอนนี้ ${cn}/30 บรรทัด · <a href="#" onclick="closeM();cnovOpen();return false">ไปเขียนต่อ</a></div>`:''}
  <div class="item">🌠 เดือนนี้มีธีมพิเศษในทุกโลก · 🏝️ ติดเกาะมีกฎสัปดาห์ใหม่แล้ว</div><button class="gbtn" style="width:100%" onclick="closeM()">เริ่มสัปดาห์ใหม่ ▶</button>`,'u5wk')}catch(e){}},6500)}catch(e){}}
setTimeout(weekly,9000);

// ---------------------------------------------------------------- 🎭 ตัวละครประจำเว็บ
const NPC={mali:{ic:'🍵',n:'ยายมะลิ',st:[
  ['ร้านชาริมทาง','หญิงชราตั้งแผงชาเล็กๆ ริมทาง ยื่นถ้วยชาให้คุณโดยไม่คิดเงิน "ดื่มเถอะ หน้าตาเหมือนคนที่ยายเคยรู้จัก"'],
  ['ชาถ้วยที่สอง','ยายมะลิ ร้านชาริมทาง จำคุณได้ — ทั้งที่ชาตินี้คุณไม่เคยเจอยาย "มาอีกแล้วเหรอ ชาติที่แล้วเธอก็ชอบชาเย็นแบบนี้"'],
  ['ใบชาทำนาย','ยายมะลิอ่านใบชาก้นถ้วยให้ "ชาตินี้เธอจะเจอคนที่เคยทำให้เธอร้องไห้ ให้อภัยเขาเถอะ"'],
  ['ยายเหนื่อยแล้ว','ยายมะลิพับแผงช้ากว่าปกติ "ยายตามหาใครบางคนมาหลายชาติแล้ว… บางทีคนคนนั้นอาจเป็นเธอ"'],
  ['ชาถ้วยสุดท้าย','แผงชาว่างเปล่า มีถ้วยชาอุ่นๆ หนึ่งใบกับกระดาษเขียนว่า "เจอแล้ว ขอบใจที่มานั่งด้วยกันทุกชาตินะ — มะลิ"']]},
 hat:{ic:'👒',n:'ชายหมวกฟาง',st:[
  ['คนเดินทาง','ชายสวมหมวกฟางขาดๆ เดินสวนทางแล้วหยุดมองคุณ "ทางนี้ไม่ใช่ทางของเจ้า… แต่จะเดินต่อก็ได้"'],
  ['หมวกที่คุ้นตา','ชายหมวกฟางคนเดิมนั่งพักใต้ต้นไม้ "เราเคยเจอกันแล้ว อีกโลกหนึ่ง เจ้ายังจำไม่ได้หรอก"'],
  ['แผนที่ไม่มีชื่อ','ชายหมวกฟางยื่นแผนที่ที่ไม่มีชื่อเมืองสักแห่ง "ทุกโลกที่เจ้าเคยเกิด ข้าเดินผ่านมาหมดแล้ว"'],
  ['ทางแยก','ชายหมวกฟางยืนอยู่ตรงทางแยก "ข้าเลือกผิดทางเมื่อพันปีก่อน เลยต้องเดินไม่มีวันจบ เจ้าอย่าเป็นเหมือนข้า"'],
  ['หมวกใบเก่า','หมวกฟางใบเก่าวางอยู่บนก้อนหิน ไม่มีเจ้าของ ข้างในเขียนว่า "ถึงปลายทางแล้ว ฝากหมวกไว้ให้คนที่ยังเดินอยู่"']]},
 lamp:{ic:'🏮',n:'เด็กหญิงถือโคม',st:[
  ['โคมในคืนมืด','เด็กหญิงตัวเล็กถือโคมกระดาษเดินมาในความมืด "พี่หลงทางเหรอ หนูพาไป"'],
  ['โคมดวงเดิม','เด็กหญิงถือโคมคนเดิม — ไม่โตขึ้นเลยสักนิด "พี่โตขึ้นนะ ชาติที่แล้วพี่ยังเตี้ยกว่าหนูอยู่เลย"'],
  ['ชื่อบนโคม','บนโคมกระดาษมีชื่อเขียนเรียงกันเต็มไปหมด ชื่อสุดท้ายคือชื่อคุณในชาติก่อน "หนูจดชื่อทุกคนที่หนูพาไปส่ง"'],
  ['โคมดับ','โคมของเด็กหญิงริบหรี่ "ถ้าโคมดับ หนูจะได้กลับบ้านแล้ว แต่หนูยังพาคนไปส่งไม่ครบ"'],
  ['กลับบ้าน','เด็กหญิงยื่นโคมให้คุณ "ต่อไปพี่ถือแทนนะ หนูกลับบ้านได้แล้ว" แล้วจางหายไปในแสงจันทร์']]}};
function npcPack(S0){if(!window.EVD||S0.beastMode)return;const M=LG('murim_npcx',{});const ks=Object.keys(NPC);const k=ks[Math.floor(Math.random()*ks.length)],N=NPC[k],m=M[k]||{s:0,n:0};if(m.s>=N.st.length)return;
 const st=N.st[m.s],id='npcx_'+k+'_'+m.s+'_'+Date.now().toString(36);
 EVD.pack(id,[{id,w:['murim','xian','mw','soul','sky'],age:[10,75],p:.07,once:1,t:`${N.ic} ${N.n} · ${st[0]}`,x:st[1]+(m.n?` (เจอกันมาแล้ว ${m.n} ชาติ)`:''),
  o:[{t:'🙏 นั่งคุยด้วย',s:'เรื่องของเขาจะเดินต่อในชาติหน้า',fx:'npcx',e:{cha:1,karma:1},log:`${N.ic} คุณนั่งคุยกับ${N.n}จนลืมเวลา`},{t:'🚶 เดินผ่านไป',e:{},log:`${N.ic} ${N.n}มองตามหลังคุณไปเงียบๆ`}]}]);
 S0._npcx={k,id}}
window._evfx=window._evfx||{};window._evfx.npcx=()=>{try{const x=S._npcx;if(!x)return;const M=LG('murim_npcx',{});const m=M[x.k]||{s:0,n:0};m.s++;m.n++;M[x.k]=m;LP('murim_npcx',M);S._npcx=null}catch(e){}};

// ---------------------------------------------------------------- 🗺️ แผนที่ชีวิต
window.lmapOpen=function(){const G=LG('murim_graves',[])||[],IS=(LG('murim_isle',{})||{}).got||{},TT=(LG('murim_isle_tt',{})||{}).got||{},EG=LG('murim_egg',{})||{},SM=(LG('murim_smis',{got:{}})||{}).got||{},N=LG('murim_lnov',[])||[],NP=LG('murim_npcx',{})||{},RC=LG('murim_isle_rcp',{})||{};
 let cd=0,ct=0;try{const C=cdx(),L=cxCats();L.forEach(c=>{ct+=c.L.length;cd+=c.L.filter(x=>C[c.cat]&&C[c.cat][x[0]]).length})}catch(e){}
 let ach=0,achT=0;try{ach=Object.keys(achGot).length;achT=ACH_ALL.length}catch(e){}
 const iE=Math.max(23,window._isle&&window._isle.END?Object.keys(window._isle.END).length:0);
 const R=[['📕','ชีวิตที่จบแล้ว',G.length,Math.max(50,G.length),'openGraves'],['🏆','ความสำเร็จ',ach,achT||1,'openBook'],['📚','สารานุกรม',cd,ct||1,'openCodex'],['🏝️','ฉากจบติดเกาะ',Object.keys(IS).length,iE,'isleOpen'],
  ['🏷️','ฉายาเกาะ',Object.keys(TT).length,25,'isleOpen'],['🍳','สูตรอาหารเกาะ',Object.keys(RC).length,10,'isleOpen'],['🎯','ภารกิจลับที่สำเร็จ',Object.keys(SM).length,12,''],['🗝️','ความลับทั่วเว็บ',Object.keys(EG).length,7,'eggOpen'],
  ['🎭','เรื่องของตัวละครประจำเว็บ',Object.values(NP).reduce((a,b)=>a+(b.s|0),0),15,''],['📖','นิยายชีวิตที่เก็บไว้',N.length,10,'lnovOpen']];
 const tot=R.reduce((a,r)=>a+Math.min(1,r[2]/r[3]),0)/R.length;
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🗺️ แผนที่ชีวิต</h3><p class="tag2">ทุกอย่างที่เก็บได้ในหน้าเดียว · รวมแล้ว <b>${Math.round(tot*100)}%</b></p>
 ${R.map(r=>`<div class="u5r"><span style="width:150px">${r[0]} ${r[1]}</span><i><b style="width:${Math.min(100,Math.round(r[2]/r[3]*100))}%"></b></i><span style="min-width:54px;text-align:right">${r[2]}/${r[3]}</span>${r[4]?`<button onclick="closeM();setTimeout(()=>{try{${r[4]}()}catch(e){}},120)">เปิด ▶</button>`:''}</div>`).join('')}
 <p class="tag2" style="margin-top:10px">🎭 ตัวละครประจำเว็บ: ${Object.keys(NPC).map(k=>`${NPC[k].ic} ${(NP[k]&&NP[k].s)?NPC[k].n+' '+NP[k].s+'/5':'???'}`).join(' · ')}</p>`,'u5map')};
window._up5={q,NPC};
})()}catch(e){console.error('up5',e)}
try{wReady('up5')}catch(e){}
