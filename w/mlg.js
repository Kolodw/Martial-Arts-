// ============================================================
// /w/mlg.js 🎮 ล็อกอินยุทธภพ — เฉพาะโลกฮันเตอร์ (ยุคปัจจุบัน · S.mw.hw>0) · โหลดตามโลกยุคปัจจุบัน (BLOCK 330 ใน app.js)
//  ฮันเตอร์อันดับ E–C เจอแว่นเกมพังในดันเจี้ยน (ชีวิตละครั้ง) → กดเข้ายุทธภพเองได้จากปุ่ม 🥽
//  ในยุทธภพ: ทุกการกระทำ = 1 เดือน ใช้ 🧠 พลังสมอง (ฟื้นปีละ 45) · อยู่นานเลือดกำเดาไหล · ออกผจญเสี่ยงตาย
//  ล็อกเอาต์: ลมปราณ → มานา (ค่าเวท) · ท่าดาบ → พลังฮันเตอร์ (H.pw) → พอถึงเกณฑ์ สมาคมเรียกสอบเลื่อนแรงก์เอง (hp_exam เดิม)
//  ตายในยุทธภพ: ถูกเตะออก + บาดแผลใจ · ร่างใหม่เกิด 100 ปีให้หลัง วิชาเหลือครึ่ง · ร่างเก่ากลายเป็นตำนานในโรงเตี๊ยม
//  ความลับ 1 ใน 3 (สุ่มตอนเจอแว่น) เปิดเมื่ออาจารย์ไว้ใจพอ
//  ข้อมูล: S.mw.ml เท่านั้น (เพิ่มฟิลด์ใหม่ ไม่แก้ของเดิม) · ไม่มีอะไรเลือกแทนผู้เล่น: เข้า/ออกยุทธภพต้องกดเองทุกครั้ง
// ============================================================
try{(()=>{if(window._mlg)return;
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),rp=a=>a[Math.floor(Math.random()*a.length)],P=p=>Math.random()<p,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const E=s=>{try{return esc(String(s))}catch(e){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}};
const F=n=>{try{return fmt(Math.round(n))}catch(e){return String(Math.round(n))}};
const say=(t,c,k)=>{try{log(t,c||'',k)}catch(e){}};
const M=()=>S&&S.mw;
const isH=()=>{try{const m=M();return !!(S&&S.alive&&m&&m.hw>0&&m.H&&!m.sky&&!m.fog&&!S.beastMode)}catch(e){return false}};
const ML=()=>{const m=M();return m.ml||(m.ml={got:0,gen:1,qi:0,sw:0,tr:0,mo:0,br:100,brY:S.age,lg:[],tw:rp(['past','cult','owner']),twd:0,n:0,dead:0,tq:0,ts:0,on:0})};
const has=()=>{try{return isH()&&M().ml&&M().ml.got===1}catch(e){return false}};
// ---------- ระดับในยุทธภพ ----------
const RL=[[0,'ศิษย์รับใช้'],[40,'ไร้ระดับ'],[110,'ยอดฝีมือชั้นสาม'],[230,'ยอดฝีมือชั้นสอง'],[420,'ยอดฝีมือชั้นหนึ่ง'],[700,'ยอดฝีมือขั้นสุดยอด'],[1100,'ปรมาจารย์'],[1700,'จอมยุทธ์ในตำนาน']];
const realm=L=>{let n=RL[0][1];RL.forEach(([t,x])=>{if(L.qi+L.sw>=t)n=x});return n};
const nextR=L=>{const v=L.qi+L.sw;const x=RL.find(([t])=>t>v);return x?x[0]-v:0};
// ---------- สมองฟื้นตามปีของฮันเตอร์ ----------
function regen(L){const dy=Math.max(0,(S.age|0)-(L.brY|0));if(dy){L.br=Math.min(100,L.br+45*dy);L.brY=S.age|0}}
// ---------- เจอแว่น ----------
function findEv(){const L=ML();L.seen=1;const H=M().H;
 choice('🥽 แว่นเกมในห้องบอส',`ห้องบอสที่ปาร์ตี้เพิ่งเคลียร์ว่างเปล่า มีแว่นเกมเลนส์ร้าวตกอยู่ในซอกหิน ไม่มีใครในทีมเห็นนอกจากคุณ<br>ข้างขาแว่นสลักอักษรจีนเล็กๆ ว่า <b>武林</b> — ยุทธภพ<br><span class="tag2">ไม่มีค่ามานาวัดได้ ไม่มีชื่อผู้ผลิต เครื่องสแกนของสมาคมมองไม่เห็นมัน</span>`,[
  {t:'🥽 เก็บไว้ คืนนี้ลองใส่ดู',s:'ปลดปุ่ม 🥽 ล็อกอินยุทธภพ',f(){L.got=1;L.gotA=S.age;L.brY=S.age;say('🥽 คุณซ่อนแว่นไว้ในกระเป๋าเป้ — กด <b>🥽 ยุทธภพ</b> ที่ด้านบน หรือในเมนู เพื่อเข้าเกม','epic',true);try{toast('🥽 ได้แว่นยุทธภพ · กดปุ่ม 🥽 ด้านบนเพื่อเข้าเกม')}catch(e){}try{render()}catch(e){}}},
  {t:'📦 ส่งให้สมาคมตรวจ',s:'ปลอดภัยไว้ก่อน',f(){L.got=2;say('📦 เจ้าหน้าที่สมาคมรับแว่นไปแล้วบอกว่า “ขยะของเล่น” — คืนนั้นคุณฝันเห็นสำนักบนภูเขาที่ไม่เคยไป','')}},
  {t:'🔨 ทุบทิ้ง',s:'ของแปลกในดันเจี้ยนไม่เคยมีอะไรดี',f(){L.got=3;say('🔨 เลนส์แตกเป็นผง ในเสียงแตกมีเสียงคนถอนหายใจ','')}}])}
// ---------- หน้าต่างยุทธภพ ----------
const ACT={
 qi:['🧘','ฝึกลมปราณ','นั่งสมาธิใต้น้ำตก',4],
 sw:['🗡️','ฝึกท่าดาบ','ฟันหุ่นไม้ร้อยครั้งต่อหน้าอาจารย์',4],
 job:['🧹','ช่วยงานในสำนัก','ผ่าฟืน ตักน้ำ ฟังเรื่องเล่า — อาจารย์ไว้ใจขึ้น',3],
 adv:['🏔️','ออกผจญ','ได้มากที่สุด แต่ตายได้จริง',8]};
const FL=[
 'ศิษย์พี่แอบเอาหมั่นโถวมาให้ บอกว่าเห็นคุณหลับลึกจนปลุกไม่ตื่นอีกแล้ว',
 'อาจารย์ตาเดียวยืนดูคุณฝึกนานกว่าปกติ แล้วเดินจากไปโดยไม่พูดอะไร',
 'คนในสำนักลือกันว่าศิษย์รับใช้คนใหม่ฝันละเมอเป็นภาษาที่ไม่มีใครฟังออก',
 'ฝนตกทั้งเดือน คุณนึกถึงห้องที่มีแอร์แล้วขำตัวเอง',
 'พ่อค้าที่ผ่านมาขายยาบำรุงปลอม คุณดูออกทันทีเพราะเคยอ่านฉลากยามาก่อน',
 'คุณสอนศิษย์น้องให้บวกเลขแบบตั้งหลัก ทั้งโรงครัวมองคุณเหมือนเห็นปีศาจ',
 'กลางดึกได้ยินเสียงแจ้งเตือนโทรศัพท์ดังในหัว แล้วหายไป'];
function panel(){const L=ML();regen(L);const R=realm(L),nx=nextR(L);
 const bar=(v,m,c)=>`<div style="height:9px;border-radius:5px;background:#ffffff18;overflow:hidden;margin:3px 0 7px"><i style="display:block;height:100%;width:${cl(v/m*100,0,100)}%;background:${c}"></i></div>`;
 const A=Object.entries(ACT).map(([k,a])=>`<button class="opt" data-mla="${k}" ${L.br<a[3]?'disabled':''}>${a[0]} ${a[1]}<small>${a[2]} · 🧠 −${a[3]}</small></button>`).join('');
 const back=L.gen>1&&!L.mo;
 return`<button class="xbtn" onclick="mlgOut()">✕</button>
 <div style="text-align:center;margin:2px 0 8px"><div style="font-size:12px;letter-spacing:.08em;opacity:.7">武林 · ยุทธภพ · ร่างที่ ${L.gen}</div><h3 style="margin:4px 0">⚔️ ${E(R)}</h3><div class="tag2">${back&&L.lg.length?`100 ปีหลังร่างเก่าตาย · ในโรงเตี๊ยมยังเล่าเรื่อง「${E(L.lg[L.lg.length-1])}」`:`สำนักดาบเมฆขาว · เดือนที่ ${L.mo} ของร่างนี้`}${nx?` · อีก ${F(nx)} ถึงขั้นถัดไป`:''}</div></div>
 <div class="item"><b>🌀 ลมปราณ</b> <span class="tag2">${F(L.qi)}</span>${bar(L.qi,900,'linear-gradient(90deg,#7a5cff,#5fd4ff)')}<b>🗡️ ท่าดาบ</b> <span class="tag2">${F(L.sw)}</span>${bar(L.sw,900,'linear-gradient(90deg,#c8741a,#e8b54a)')}<b>🤝 อาจารย์ไว้ใจ</b> <span class="tag2">${L.tr}/100</span>${bar(L.tr,100,'#6fd39a')}<b>🧠 พลังสมอง (ร่างจริง)</b> <span class="tag2">${L.br}/100 · ฟื้นปีละ 45</span>${bar(L.br,100,L.br<25?'#ff5a4a':'#5fd4ff')}</div>
 <div id="mlgLog" class="tag2" style="min-height:2.6em;margin:6px 2px">${L.last||'ทุกการกระทำใช้เวลา 1 เดือนในยุทธภพ · ข้างนอกเวลาแทบไม่เดิน'}</div>
 ${A}<button class="opt" style="border-color:#5fd4ff88" onclick="mlgOut()">⏏ ล็อกเอาต์<small>ร่างกายจำวิชาได้ 80% · ลมปราณ → มานา · ท่าดาบ → พลังฮันเตอร์</small></button>`}
function open(){if(!has())return;const L=ML();regen(L);if(L.br<10){toast('🧠 พลังสมองไม่พอ — พักให้ข้ามปีก่อน');return}
 if(!L.on){try{S.edf=S.edf||{};S.edf.mlgIn=1}catch(e){}L.on=1;L.n++;L.s0={qi:L.qi,sw:L.sw};L.sm=0;L.last=L.n===1?'คุณตื่นบนเสื่อฟางในโรงครัวของสำนักดาบเมฆขาว อาจารย์แก่ตาเดียวมองคุณนาน “วันนี้เจ้าตื่นช้า”':L.gen>1&&!L.mo?'คุณลืมตาในร่างใหม่ เสียงคนในโรงเตี๊ยมบอกว่าเป็นปีที่ร้อยหลังสงครามใหญ่':'เสียงไก่ขันเหมือนเดิม อาจารย์รออยู่ที่ลาน';try{sfx&&sfx('good')}catch(e){}}
 try{pastLeg(L)}catch(e){}modal(panel(),'mlg');bind()}
function bind(){document.querySelectorAll('#modal [data-mla]').forEach(b=>b.onclick=()=>act(b.dataset.mla))}
function act(k){const L=ML();const a=ACT[k];if(!a||!L.on||L.br<a[3])return;L.br-=a[3];L.mo++;L.sm++;
 const dim=1/(1+(L.qi+L.sw)/1400);let t='';
 if(k==='qi'){const g=Math.round((8+Math.random()*9)*dim*(1+L.tr/200));L.qi+=g;t=`🧘 ลมปราณ +${g}`}
 if(k==='sw'){const g=Math.round((8+Math.random()*9)*dim*(1+L.tr/200));L.sw+=g;L.tr=Math.min(100,L.tr+1);t=`🗡️ ท่าดาบ +${g}`}
 if(k==='job'){L.tr=Math.min(100,L.tr+rnd(3,6));const g=Math.round(3*dim);L.qi+=g;t=`🧹 อาจารย์ไว้ใจขึ้น · ลมปราณ +${g}`}
 if(k==='adv'){const risk=cl(.17-L.sw/2600,.05,.17);if(P(risk))return die();const g=Math.round((18+Math.random()*20)*dim);const gs=Math.round(g*.6),gq=g-gs;L.sw+=gs;L.qi+=gq;L.tr=Math.min(100,L.tr+3);
  t=`🏔️ ${rp(['ปราบโจรภูเขาได้','คุ้มกันขบวนสินค้าถึงที่หมาย','ไล่ตามคนร้ายจนจับได้','ช่วยหมู่บ้านไล่หมาป่า'])} · ท่าดาบ +${gs} · ลมปราณ +${gq}`}
 if(k==='adv'&&(L.bs|0)<3&&P(L.tw==='cult'?.3:.16)&&L.qi+L.sw>=110){L.bs=(L.bs|0)+1;t+=`<br>👁️ ${BS[L.bs-1]}`}
 if(P(.14))t+=`<br>📜 ${rp(FL)}`;
 if(L.sm%6===0){L.br=Math.max(0,L.br-6);try{S.hp=Math.max(1,S.hp-Math.round((S.maxHp||100)*.04))}catch(e){}t+='<br>🩸 ปวดหัวจี๊ด — ร่างจริงข้างนอกเลือดกำเดาไหล'}
 L.last=t;
 if(L.tr>=45&&!L.twd&&L.n>=3)return twist();
 if(L.br<3){L.last=t+'<br>⚠️ ระบบตัดการเชื่อมต่อเพราะร่างกายข้างนอกทนไม่ไหว';return out(true)}
 modal(panel(),'mlg');bind()}
function transfer(L){const s0=L.s0||{qi:L.qi,sw:L.sw};const dq=Math.max(0,(L.qi-s0.qi)*.8),ds=Math.max(0,(L.sw-s0.sw)*.8);L.s0=null;if(dq+ds<1)return'';
 const m=M(),H=m.H;const pq=Math.round(dq*2.2),ps=Math.round(ds*3);H.pw=(H.pw||0)+pq+ps;L.tq+=pq;L.ts+=ps;
 try{if(H.st){H.st.mag=(H.st.mag||5)+Math.round(dq/25);H.st.str=(H.st.str||5)+Math.round(ds/30);H.st.agi=(H.st.agi||5)+Math.round(ds/45)}}catch(e){}
 return` · ร่างกายจำได้: มานา/เวท +${F(pq)} · พลังดาบ +${F(ps)} (พลังฮันเตอร์รวม +${F(pq+ps)})`}
function out(forced){const L=ML();if(!L.on){try{closeM()}catch(e){}return}L.on=0;const tr=transfer(L);try{closeM()}catch(e){}
 say(`⏏ ${forced?'ถูกตัดการเชื่อมต่อจาก':'ล็อกเอาต์จาก'}ยุทธภพหลังอยู่ ${L.sm} เดือน${tr}`,tr?'good':'',true);
 try{if(typeof hRank==='function'&&typeof hStr==='function'){const H=M().H,t=hRank(hStr(M()));if(H.r>=0&&t>H.r&&!L.ex){L.ex=1;setTimeout(()=>{try{toast('📈 เครื่องวัดของสมาคมกระพริบผิดปกติ — ใกล้ได้สอบเลื่อนแรงก์')}catch(e){}},600)}}}catch(e){}
 try{render()}catch(e){}}
function die(){const L=ML();L.on=0;L.dead++;const nm=L.sw>260?'ดาบไร้นามแห่งเมฆขาว ผู้ล้มกลางภูเขา':L.qi>260?'ศิษย์รับใช้ที่นั่งสมาธิจนน้ำตกหยุดไหล':'ศิษย์รับใช้ที่หายไปในหุบเขา';L.lg.push(nm);if(L.lg.length>6)L.lg.shift();legSave(nm);
 transfer(L);L.qi=Math.round(L.qi*.5);L.sw=Math.round(L.sw*.5);L.tr=0;L.mo=0;L.gen++;L.br=Math.max(0,L.br-25);
 try{const H=M().H;H.trm=Math.min(100,(H.trm||0)+12)}catch(e){}
 modal(`<h3>💀 ตายในยุทธภพ</h3><p>คมหอกเข้ากลางอก ภาพตัดเป็นสีดำ</p><p>คุณสะดุ้งตื่นบนเตียง แว่นร้อนจนต้องโยนทิ้ง มือสั่นทั้งคืน</p><p class="tag2">🩸 บาดแผลใจ +12 · 🧠 −25 · ร่างใหม่จะเกิดอีก 100 ปีให้หลัง วิชาที่ร่างกายจำได้เหลือครึ่ง</p><button class="pbtn" style="width:100%" onclick="closeM()">หายใจลึกๆ</button>`,'mlgd');
 say(`💀 ร่างในยุทธภพตาย — ถูกเตะออกจากเกม · ร่างเก่ากลายเป็น「${E(nm)}」ในเรื่องเล่าของโรงเตี๊ยม`,'bad',true);try{render()}catch(e){}}
// ---------- ความลับ ----------
const TW={
 past:['🏯 ภูเขาลูกเดียวกัน','อาจารย์พาคุณขึ้นยอดเขาหลังสำนัก ชี้ไปที่หุบเขาด้านล่าง “ที่นั่นคือที่ที่สงครามใหญ่จะเกิดในอีกพันปี”<br>คุณจำรูปทรงหุบเขานั้นได้ — มันคือรอยแยกดันเจี้ยนประตูแรกของโลกคุณ','ยุทธภพคืออดีตของโลกนี้ ดันเจี้ยนคือซากของสงครามที่คุณกำลังจะได้เห็น'],
 cult:['🩸 กลิ่นเดียวกัน','ลัทธิมารบุกหมู่บ้านใต้เขา หัวหน้าของมันมีรอยสักรูปตาสามดวง — แบบเดียวกับที่สลักบนประตูบอสในดันเจี้ยนที่คุณเคยลง','ลัทธิมารในยุทธภพคือต้นตอของรอยแยก บอสตัวเดียวกันรออยู่ทั้งสองโลก'],
 owner:['🥽 รอยแผลรูปแว่น','อาจารย์แกะผ้าปิดตาออก ใต้นั้นคือรอยแผลไหม้เป็นรูปแว่น แบบเดียวกับที่คุณใส่อยู่<br>“ข้าก็เคยตื่นมาที่นี่เหมือนเจ้า แต่ข้าไม่ได้ล็อกเอาต์ทัน”','แว่นเคยเป็นของฮันเตอร์อีกคน ที่ติดอยู่ในเกมจนกลายเป็นอาจารย์ของคุณ']};
function twist(){const L=ML();L.twd=1;const T=TW[L.tw]||TW.owner;L.on=0;const tr=transfer(L);try{closeM()}catch(e){}if(tr)say('⏏ ออกจากยุทธภพ'+tr,'good');
 choice('🎭 '+T[0].replace(/^\S+\s/,''),T[1]+`<br><span class="tag2">ความลับของแว่น: ${T[2]}</span>`,[
  {t:'🙇 ถามต่อจนรู้ความจริงทั้งหมด',s:'อาจารย์ไว้ใจเต็ม',f(){L.tr=100;L.kn=1;say(`🎭 ${T[2]}`,'myth',true);try{keyAdd&&keyAdd('🎭 ความลับของแว่นยุทธภพ')}catch(e){}}},
  {t:'🤐 เก็บไว้คนเดียว',s:'ยังไม่พร้อมรู้',f(){say('🤐 คุณไม่ถามอะไรต่อ แต่คืนนั้นนอนไม่หลับทั้งในเกมและนอกเกม','')}}]);}
// ---------- ช่วง 2: บอสสองโลก (เงาตาสามดวง) ----------
const BS=['คนร้ายที่คุณไล่ตามมีรอยสักตาสามดวงที่ท้ายทอย ก่อนตายมันหัวเราะ “เจ้าไม่ใช่คนของยุคนี้”',
 'ศาลเจ้าร้างบนเขามีภาพเขียนประตูสีดำ ตรงกลางคือตาสามดวง — อาจารย์บอกว่ามันถูกผนึกไว้ใต้ภูเขาแห่งนี้',
 'คุณฟันโดนเงาตาสามดวงเข้าจริงๆ แผลของมันไม่มีเลือด มีแต่แสงสีม่วงแบบเดียวกับรอยแยกดันเจี้ยน'];
function bossEv(){const L=ML(),m=M(),H=m.H,bs=L.bs|0;L.bb=1;const pw=Math.round(260*(1+bs*.6)+(L.ts+L.tq)*.15);
 choice('🚪 ประตูสีดำในเมือง',`รอยแยกสีดำเปิดกลางสี่แยก สมาคมยังส่งทีมมาไม่ทัน<br>เหนือประตูมีสัญลักษณ์<b>ตาสามดวง</b> — แบบเดียวกับที่คุณเห็นในยุทธภพ${bs?` (เจอมาแล้ว ${bs} ครั้ง)`:''}`,[
  {t:'🗡️ ลงไปเอง ใช้วิชาจากยุทธภพ',s:`ยิ่งเคยเจอเงานี้ในยุทธภพ ยิ่งรู้ทาง (${Math.round(cl(.3+bs*.17,0,.85)*100)}%)`,f(){if(P(cl(.3+bs*.17,0,.85))){H.pw=(H.pw||0)+pw;try{S.fame=(S.fame||0)+40}catch(e){}L.bw=1;
     say(`🚪 คุณฟันตาดวงกลางของบอสด้วยท่าที่อาจารย์สอน มันกรีดร้องเป็นภาษาโบราณแล้วสลายไป · พลังฮันเตอร์ +${F(pw)} · ชื่อเสียง +40${L.on?'':''}`,'myth',true);legSave('ผู้ปิดประตูสีดำจากอีกโลก',1)}
    else{try{S.hp=Math.max(1,Math.round(S.hp*.6))}catch(e){}try{H.trm=Math.min(100,(H.trm||0)+15)}catch(e){}say('🚪 บอสรู้ท่าของคุณ — มันเคยเห็นท่านี้เมื่อพันปีก่อน คุณรอดมาได้แต่เจ็บหนัก · 🩸 บาดแผลใจ +15','bad',true)}}},
  {t:'📞 แจ้งสมาคม ไม่ลงเอง',s:'ปลอดภัย',f(){try{S.fame=(S.fame||0)+5}catch(e){}say('📞 ทีมสมาคมปิดประตูได้หลังเสียคนไปสองคน ไม่มีใครรู้ว่าคุณรู้จักมันดีกว่าทุกคน','')}},
  ...(has()?[{t:'🥽 ล็อกอินไปถามอาจารย์ก่อน',s:'🧠 −10 · ได้เบาะแสเพิ่ม 1 ขั้น',f(){L.br=Math.max(0,L.br-10);L.bs=Math.min(3,(L.bs|0)+1);L.bb=0;say('🥽 อาจารย์ฟังแล้วเงียบนาน “มันออกไปได้แล้วสินะ” แล้วสอนจุดตายให้หนึ่งจุด — ประตูยังเปิดอยู่ ลองใหม่ปีหน้า','epic')}}]:[])])}
(window._yrH=window._yrH||[]).push({k:'mlgBoss',pr:5,p:.14,
 can:()=>{if(!isH())return false;const L=M().ml;return !!(L&&L.got===1&&(L.bs|0)>=1&&!L.bb&&(M().H.r|0)>=1)},run:()=>bossEv(),
 auto:()=>{const L=ML();L.bb=1;say('🚪 ประตูสีดำเปิดกลางเมือง สมาคมปิดได้ก่อนคุณไปถึง','')}});
// ---------- ช่วง 3: ตำนานจากชาติก่อน (เก็บในเครื่องนี้ ไม่แตะเซฟ) ----------
function legGet(){try{return JSON.parse(localStorage.getItem('murim_mlgLeg')||'[]')||[]}catch(e){return[]}}
function legSave(nm,big){try{const A=legGet();A.push({n:String(nm).slice(0,60),who:String(S&&S.name||'').slice(0,30),t:Date.now(),b:big?1:0});while(A.length>12)A.shift();localStorage.setItem('murim_mlgLeg',JSON.stringify(A))}catch(e){}}
function pastLeg(L){if(L.pl)return;const A=legGet().filter(x=>x.who!==(S&&S.name));if(!A.length)return;L.pl=1;const x=A[A.length-1];
 L.tr=Math.min(100,L.tr+10);L.last=(L.last?L.last+'<br>':'')+`📜 ศิษย์พี่เล่าตำนาน「${E(x.n)}」 — อาจารย์มองท่าจับดาบของคุณแล้วพึมพำว่า “เหมือนเขาไม่มีผิด” <span class="tag2">(ชาติก่อนของคุณเอง: ${E(x.who||'ไม่ทราบชื่อ')}) · อาจารย์ไว้ใจ +10</span>`}
H.on('death','mlgLeg',()=>{try{if(!isH()&&!(S&&S.mw&&S.mw.ml))return;const L=S.mw.ml;if(L&&L.n>0&&!L.dead)legSave(L.sw+L.qi>=230?'ยอดฝีมือที่หลับแล้วไม่ตื่นอีกเลย':'ศิษย์รับใช้ที่จากไปโดยไม่ลา')}catch(e){}});
// ---------- ปุ่มเปิด/ปิด ----------
window.mlgOpen=()=>{try{open()}catch(e){console.error('mlg',e)}};
window.mlgOut=()=>{try{out(false)}catch(e){console.error('mlg',e)}};
// ปุ่ม 🥽 บนจอ (เฉพาะคนที่เก็บแว่นไว้)
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{let b=document.getElementById('mlgChip');if(!has()){if(b)b.remove();return r}
 const L=ML();regen(L);if(!b){const top=document.querySelector('#game .box.top');if(!top)return r;b=document.createElement('button');b.id='mlgChip';b.type='button';b.onclick=()=>window.mlgOpen();top.insertAdjacentElement('afterend',b)}
 const t=`🥽 ยุทธภพ · ${realm(L)} · 🧠 ${L.br}`;if(b.textContent!==t)b.textContent=t;b.disabled=L.br<10}catch(e){}return r};for(const k in _r)try{render[k]=_r[k]}catch(e){}}
{const _om=openMenu;openMenu=function(){const r=_om.apply(this,arguments);try{if(has()){const g=document.getElementById('modal').querySelector('.mgrid');if(g&&!g.querySelector('.mlgM'))g.insertAdjacentHTML('afterbegin','<button class="opt mlgM" onclick="closeM();mlgOpen()">🥽 ล็อกอินยุทธภพ<small>ฝึกวิชาในยุทธภพ แล้วพากลับมาเป็นพลังจริง</small></button>')}}catch(e){}return r};for(const k in _om)try{openMenu[k]=_om[k]}catch(e){}}
// เปิดค้างไว้แล้วรีโหลด/ปิดหน้า: ถือว่าล็อกเอาต์ (โอนวิชาตามปกติ)
{const _py=passYear;passYear=function(){try{if(has()&&ML().on&&!(modalOpen&&document.getElementById('modal').dataset.k==='mlg'))out(true)}catch(e){}return _py.apply(this,arguments)};for(const k in _py)try{passYear[k]=_py[k]}catch(e){}}
const st=document.createElement('style');st.textContent=`#mlgChip{display:block;margin:6px auto 0;padding:7px 14px;min-height:38px;border-radius:999px;border:1px solid #e8b54a99;background:linear-gradient(90deg,#3a1d0c,#0f2a44);color:#ffe2a8;font:inherit;font-size:14px;font-weight:700;cursor:pointer;max-width:96%}#mlgChip:disabled{opacity:.5}#mlgChip:active{transform:scale(.97)}`;document.head.appendChild(st);
// ---------- ตัวจัดคิวปีใหม่ ----------
(window._yrH=window._yrH||[]).push({k:'mlgFind',pr:6,p:.09,
 can:()=>{if(!isH())return false;const m=M(),H=m.H;if(m.ml&&m.ml.seen)return false;return S.age>=17&&S.age<=45&&H.aw&&H.aw!=='none'&&(H.r==null||H.r<=2)},
 run:()=>findEv(),
 auto:()=>{const L=ML();L.seen=1;L.got=1;L.gotA=S.age;L.brY=S.age;say('🥽 ในห้องบอสมีแว่นเกมเลนส์ร้าวตกอยู่ คุณเก็บไว้ (กด 🥽 ด้านบนเพื่อเข้ายุทธภพ)','epic',true)}});
window._mlg={ML,isH,has,findEv,open,act,out,die,twist,realm,bossEv,legGet,pastLeg};
})()}catch(e){console.error('mlg.js',e)}
try{wReady('mlg')}catch(e){}
