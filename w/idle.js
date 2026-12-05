// ============================================================
// /w/idle.js 🏡 ชีวิตเดินเองแบบ idle (ทุกโลก · BLOCK 339 · เกาะ H ไม่ห่อฟังก์ชันกลาง)
//  ⏳ เวลาสะสม: ปิดเกม/สลับแอปไว้ → ทุก 10 นาทีจริง = 1 ปีในเกม (เพดาน 48 ปี + ต้นไม้ชะตา) · กลับมากด "เดินชีวิตต่อ" = เปิดออโต้เร็วจนครบ แล้วส่ง 📜 จดหมายจากชีวิตคุณ
//     ระหว่างเดินชีวิตใช้ "นิสัยชีวิต" (ขยัน/สายบุญ/สายเสี่ยง/ใช้ชีวิตชิล) ให้ผลเล็กๆ ทุกปี · ตัวเลือกสำคัญยังหยุดรอผู้เล่นตามปกติของออโต้
//  🏡 บ้านตระกูลข้ามชาติ: 6 ห้อง · ผลิต 🪙 ทรัพย์ตระกูลทุกชั่วโมงจริง (เก็บได้ 12 ชม.) · เกิดใหม่ทุกชาติได้พรตามระดับห้อง
//  🌳 ต้นไม้ชะตา: จบชีวิตได้ 🌰 เมล็ดชะตา → ปลูกกิ่งถาวร 10 กิ่ง
//  🧭 ส่งคนในตระกูลออกเดินทาง 30 นาที–8 ชม.จริง (สูงสุด 3 คน) → ทรัพย์ · เมล็ด · ⌛ ธูปเร่งเวลา · ของสะสม
//  📚 สมุดสะสมของแต่ละโลก · 📔 ไดอารี่เขียนเองทุก 10 ปี · 📺 โหมดนอนดูชีวิต (จอเต็ม · เสียงฝน/ลมสังเคราะห์)
//  เฉพาะโลก: ☁️ ปิดด่านบำเพ็ญ 1–8 ชม.จริง (เซียน/แดนเทพ/ทะลุฟ้า) · 🌠 ฝนดาวตกทุก 3 ชม. (ทะลุฟ้า) · 🔁 บันทึกลูป (ผู้ย้อนกาล)
//  สถานะ: LS murim_idl (บ้าน ต้นไม้ คณะเดินทาง สมุด ไดอารี่ เวลาสะสม) · S.idlP (นิสัยชีวิตนี้) · S.idlCd (ปิดด่าน)
// ============================================================
try{(()=>{if(window._idl)return;
const LSg=(k,d)=>{try{const v=LS.get(k,d);return v==null?d:v}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const E=s=>{try{return esc(String(s==null?'':s))}catch(e){return String(s)}},N=n=>{try{return fmt(Math.round(n))}catch(e){return String(Math.round(n))}};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const alive=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
const busy=()=>{try{return !!(choice._cur||modalOpen)}catch(e){return true}};
const eff=e=>{try{if(window._story&&window._story.eff)return window._story.eff(e)}catch(x){}return''};
const tst=t=>{try{toast(t)}catch(e){}};
const isl=(ic,h,t)=>{try{island({big:1,ic,h,t,kind:'rainbow',ms:5000})}catch(e){tst(ic+' '+h+' · '+t)}};
const lg=(h,c)=>{try{log(h,c||'',1)}catch(e){}};
const WK=()=>{try{if(!S)return'murim';if(S.beastMode&&!S.beastMode.human)return'beast';if(S.mw){if(S.mw.fan)return'fan';if(S.mw.fog)return'fog';if(S.mw.sky)return'sky';return'mw'}if(S.ch==='soul')return'soul';if(S.ch==='regress')return'loop';if(S.xt)return'god';if(S.xian)return'xian'}catch(e){}return'murim'};
const WG=w=>({god:'xian',loop:'murim'}[w]||w);
const HR=36e5,now=()=>Date.now();
const CM=k=>{try{return window._cal?window._cal.mul(k):1}catch(e){return 1}};
// ---------- สถานะถาวร ----------
function D(){let d=LSg('murim_idl',null);if(!d||typeof d!=='object')d={};
 d.r=d.r||{lib:0,dojo:0,vault:0,herb:0,shr:0,hall:0};d.t=d.t||{};d.c=d.c||0;d.seed=d.seed||0;d.inc=d.inc||0;d.col=d.col||{};d.dia=d.dia||[];d.ex=d.ex||[];d.mem=d.mem||null;d.bank=+d.bank||0;d.loops=d.loops||[];
 if(!d.pt)d.pt=now();if(!d.seen)d.seen=now();return d}
const SV=d=>LSs('murim_idl',d);
// ---------- 🌳 ต้นไม้ชะตา ----------
const TREE=[['root','🌱','รากแก้ว','เกิดมาแข็งแรง ❤️ +8 ต่อขั้น'],['wis','📚','ปัญญาแต่กำเนิด','🧠 ปัญญา +2 ต่อขั้น'],['bone','💪','กระดูกดี','⚡ พลังเริ่มต้น +3% ต่อขั้น'],['luck','💰','ดวงทรัพย์','💰 เงินติดตัว +6% ต่อขั้น'],['name','🌟','ชื่อติดตัว','⭐ ชื่อเสียง +15 ต่อขั้น'],
 ['eye','🎲','ตาทิพย์','🎲 สุ่มเกิดเพิ่มชาติหน้า +1 ที่ขั้น 2 และ 4'],['clan','🏡','รากเหง้าตระกูล','🪙 บ้านผลิตเพิ่ม 15% ต่อขั้น'],['time','⏳','เวลาเหนี่ยวนำ','เวลาสะสมเร็วขึ้น 10% และเพดาน +12 ปี ต่อขั้น'],['path','🧭','ผู้นำทาง','เดินทางเร็วขึ้น 10% ต่อขั้น'],['grow','🍀','เมล็ดงอกงาม','🌰 เมล็ดชะตา +12% ต่อขั้น']];
const TMAX=5,tl=(d,k)=>d.t[k]|0,tCost=l=>Math.round(3*Math.pow(l+1,1.7));
// ---------- 🏡 บ้านตระกูล ----------
const ROOMS=[['lib','📚','ห้องสมุด','🧠 ปัญญา +1/ขั้น ตอนเกิด'],['dojo','🥋','ลานฝึก','⚡ พลัง +2%/ขั้น ตอนเกิด'],['vault','💰','คลังสมบัติ','💰 เงินเริ่มต้น +4%/ขั้น'],['herb','🌿','สวนสมุนไพร','❤️ +4/ขั้น ตอนเกิด'],['shr','🕯️','ศาลบรรพชน','☯ กรรม +3/ขั้น ตอนเกิด'],['hall','🎎','ห้องรับแขก','💬 เสน่ห์ +1/ขั้น ตอนเกิด']];
const RMAX=10,rCost=l=>Math.round(60*Math.pow(l+1,1.75));
const HOME={murim:['🏯','จวนตระกูล'],xian:['⛰️','ถ้ำบำเพ็ญประจำตระกูล'],mw:['🏠','บ้านตระกูล'],fan:['🏰','ปราสาทตระกูล'],fog:['🏚️','คฤหาสน์ริมหมอก'],beast:['🌳','รังของฝูง'],soul:['🏫','หอตระกูลวิญญาณยุทธ์'],sky:['🔭','หอดูดาวตระกูล']};
const hn=()=>HOME[WG(WK())]||HOME.murim;
const rate=d=>(10+Object.values(d.r).reduce((a,b)=>a+b,0)*4)*(1+.15*tl(d,'clan'));
function tick(d){const t=now(),h=Math.min(12,(t-d.pt)/HR);if(h>0){const m=CM('coin');d.inc=Math.max(d.inc||0,Math.min(rate(d)*12*m,(d.inc||0)+rate(d)*h*m));d.pt=t}return d}
// ---------- 📚 สมุดสะสม ----------
const COL={murim:['กระบี่สนิมเขียว','ป้ายหยกสำนักร้าง','ตำราเพลงหมัดขาดครึ่ง','ขวดยาเปล่าของหมอเทวดา','ธงโจรภูเขา','พู่กันขนหมาป่า','หน้ากากนักฆ่า','เหรียญทองแดงสมัยราชวงศ์ก่อน','ปิ่นปักผมหยกเขียว','ลูกคิดของพ่อค้าเกลือ','ขลุ่ยไม้ไผ่ดำ','ดาบไม้ของเด็กฝึกหัด'],
 xian:['หญ้าวิญญาณเจ็ดใบ','ผลึกปราณสีคราม','ขนนกฟีนิกซ์ไหม้','แผ่นหยกจารึกคาถา','เกล็ดมังกรน้อย','ยันต์สายฟ้าใช้แล้ว','เตาหลอมยาร้าว','ผลท้อเซียนแห้ง','กระจกส่องวิญญาณ','ลูกปัดสวดพันปี','ดินวิญญาณหนึ่งกำมือ','ขนจิ้งจอกเก้าหาง'],
 mw:['บัตรนักเรียนเก่า','พระเครื่องรุ่นแรก','แผ่นเสียงลูกทุ่ง','เทปคาสเซ็ต','สลากกินแบ่งงวดเก่า','รูปถ่ายติดบัตรสมัยหนุ่มสาว','กุญแจบ้านหลังแรก','เสื้อทีมฟุตบอลโรงเรียน','ตั๋วรถไฟสายเหนือ','ของเล่นในห่อขนม','ปากกาจากงานศพ','สมุดบัญชีเงินฝากเล่มแรก'],
 fan:['คริสตัลมานา','เกล็ดมังกรเงิน','ขวดยาฟื้นพลัง','แผนที่ดันเจี้ยนเก่า','ขนนกกริฟฟิน','เหรียญกิลด์แรงก์ F','ไม้กายสิทธิ์หัก','ตราอัศวินขึ้นสนิม','หินเรืองแสงจากถ้ำ','จดหมายรักของเอลฟ์','แหวนผนึกปีศาจ','เขาแพะภูเขา'],
 fog:['ไปป์ของนักสืบ','กระดุมเปื้อนเลือด','ตั๋วรถม้าใบสุดท้าย','จดหมายนิรนาม','นาฬิกาพกหยุดเดิน','ผ้าเช็ดหน้าปักชื่อย่อ','กุญแจห้องใต้ดิน','ขวดยาพิษเปล่า','ภาพถ่ายขาวดำ','แว่นขยายร้าว','ไพ่ทาโรต์ใบเดียว','ซองบุหรี่เงิน'],
 beast:['ขนสีทอง','กระดูกกวางใหญ่','เขี้ยวหมาป่าแก่','ขนนกอินทรี','หินเรียบจากลำธาร','กิ่งไม้มีรอยเล็บ','เปลือกไข่นก','ปลอกกระสุนนายพราน','ผลไม้ป่าแห้ง','เกล็ดงู','ขนหางจิ้งจอก','ดอกไม้หน้าถ้ำ'],
 soul:['วงแหวนสิบปี','วงแหวนร้อยปี','กระดูกวิญญาณขาซ้าย','หญ้าเงินคราม','ผลึกวิญญาณ','ป้ายโรงเรียน','เหรียญสมาพันธ์','ตำราทักษะวิญญาณ','ขนอสูรวิญญาณ','ผลไม้อมตะครึ่งลูก','แหวนเก็บของรุ่นเก่า','ธงทีม'],
 sky:['ฝุ่นดาว','เศษอุกกาบาต','แผนที่ดวงดาว','เลนส์กล้องโทรทรรศน์','ผลึกแสงดาว','ขนนกดาวตก','ลูกแก้วกลุ่มดาว','ม้วนคัมภีร์ดารา','เข็มทิศชี้ดาวเหนือ','หยดน้ำจากทางช้างเผือก','เศษเกราะดาวเคราะห์','เพลงกล่อมของดวงจันทร์']};
const colOf=w=>COL[WG(w)]||COL.murim;
// ---------- 🧭 คณะเดินทาง ----------
const DEST={murim:['เมืองท่าทางใต้','ภูเขาโจร','หุบเขาสมุนไพร','สนามประลองชายแดน'],xian:['ป่าสัตว์วิญญาณ','ซากสำนักโบราณ','ทะเลเมฆ','เหมืองผลึกปราณ'],mw:['ตลาดนัดจตุจักร','งานแสดงสินค้า','ต่างจังหวัด','เกาะท่องเที่ยว'],fan:['ดันเจี้ยนชั้นตื้น','หมู่บ้านเอลฟ์','ซากปราสาทมังกร','ตลาดเมืองหลวง'],
 fog:['ท่าเรือยามหมอกลง','ย่านเหมืองถ่านหิน','คฤหาสน์ร้าง','สถานีรถไฟใต้ดิน'],beast:['ทุ่งหญ้าทางเหนือ','ลำธารปลาขึ้น','ภูเขาหิมะ','ชายป่าใกล้หมู่บ้าน'],soul:['ป่าล่าวงแหวน','เมืองหลวงจักรวรรดิ','สนามแข่งเยาวชน','หุบเขาน้ำแข็ง'],sky:['ซากดาวตก','หอดาวร้าง','ทะเลทรายเรืองแสง','ยอดเขาใกล้ดาว']};
const DUR=[[.5,'30 นาที',1],[2,'2 ชั่วโมง',3.2],[8,'8 ชั่วโมง',10]];
const XN=['อาสาม','ลูกพี่ลูกน้องคนโต','หลานสาวคนเล็ก','ลุงรอง','พี่สะใภ้','น้องเขยช่างพูด','ปู่ทวดที่ยังแข็งแรง','หลานชายหัวรั้น'];
const slots=d=>{const L=Object.values(d.r).reduce((a,b)=>a+b,0);return L>=15?3:L>=5?2:1};
// ---------- ⏳ เวลาสะสม ----------
const BANK_MIN=10;
const cap=d=>48+12*tl(d,'time'),brate=d=>1+.1*tl(d,'time');
function accrue(){const d=D();const t=now(),dm=(t-(d.seen||t))/6e4;d.seen=t;if(dm>=2){d.bank=Math.min(cap(d),(d.bank||0)+dm/BANK_MIN*brate(d));d.away=(d.away||0)+dm}SV(d);return d}
const POL={work:['💼','ขยันทำงาน','💰 เงินและชื่อเสียงขึ้นทีละนิด',{mp:.04,fame:2}],merit:['🙏','สายบุญ','☯ กรรมดีและเสน่ห์',{karma:3,cha:1}],risk:['🎲','สายเสี่ยง','⚡ พลังขึ้นไว แต่บาดเจ็บง่าย',{pw:.03,hp:-4}],chill:['🍵','ใช้ชีวิตชิลๆ','❤️ สุขภาพดี ปัญญางอกงาม',{hp:5,int:1}]};
let RUN=null;
function runStart(n){const d=D();n=Math.min(Math.floor(d.bank),n|0);if(!alive()||n<1)return;d.bank-=n;SV(d);
 RUN={to:S.age+n,from:S.age,au:auto,sp:speed,hi:[],n};auto=true;speed=32;try{closeM()}catch(e){}try{paused=false}catch(e){}try{render()}catch(e){}tst(`⏳ เดินชีวิตต่อ ${n} ปี · นิสัย ${POL[S.idlP||'work'][1]}`)}
function runEnd(why){if(!RUN)return;const r=RUN;RUN=null;auto=r.au;speed=r.sp;try{render()}catch(e){}
 const hi=r.hi.slice(-10);const yrs=(alive()?S.age:r.to)-r.from;
 setTimeout(()=>wf(()=>modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="idW"><div class="idH"><i>📜</i><div><b>จดหมายจากชีวิตคุณ</b><small>${yrs} ปีที่ผ่านไปตอนคุณไม่อยู่${why?` · ${why}`:''}</small></div></div>
  <div class="idLt">${hi.length?hi.map(h=>`<p>• ${h}</p>`).join(''):'<p>ชีวิตเรียบๆ ไม่มีเรื่องใหญ่ ทำงาน กิน นอน และมองท้องฟ้าบ้างเป็นครั้งคราว</p>'}</div>
  <p class="tag2">${alive()?`ตอนนี้คุณอายุ ${S.age} ปี`:'ชีวิตจบลงระหว่างที่คุณไม่อยู่'} · นิสัยชีวิต: ${POL[(S&&S.idlP)||'work'][1]}</p><button class="pb" onclick="closeM()">อ่านจบแล้ว</button></div>`,'idl')),900)}
function wf(f,n){n=n||0;if(busy()&&n<60)return setTimeout(()=>wf(f,n+1),700);try{f()}catch(e){console.error('idle',e)}}
// ---------- 📺 โหมดนอนดู ----------
let TV=null;
function tvOn(){if(TV||!alive())return;try{closeM()}catch(e){}TV={au:auto,sp:speed,lines:[]};auto=true;speed=2;
 const w=WG(WK()),sc={murim:'🏯🌙',xian:'⛰️☁️',mw:'🏙️🌧️',fan:'🏰✨',fog:'🌫️🕯️',beast:'🌲🌕',soul:'💠🌸',sky:'🌌🌠'}[w]||'🌙';
 const el=document.createElement('div');el.id='idleTV';el.innerHTML=`<div class="tvSc">${sc}</div><div class="tvAge" id="tvAge"></div><div class="tvL" id="tvL"></div><div class="tvB"><button id="tvSnd">🔇 เสียงบรรยากาศ</button><button id="tvX">✕ ออกจากโหมดนอนดู</button></div>`;
 document.body.appendChild(el);el.querySelector('#tvX').onclick=tvOff;el.querySelector('#tvSnd').onclick=()=>{amb?ambOff():ambOn(w);el.querySelector('#tvSnd').textContent=amb?'🔊 เสียงบรรยากาศ':'🔇 เสียงบรรยากาศ'};
 TV.el=el;tvDraw();try{paused=false;render()}catch(e){}}
function tvOff(){if(!TV)return;auto=TV.au;speed=TV.sp;try{TV.el.remove()}catch(e){}TV=null;ambOff();try{render()}catch(e){}}
function tvDraw(){if(!TV)return;const a=TV.el.querySelector('#tvAge'),l=TV.el.querySelector('#tvL');if(a)a.textContent=alive()?`อายุ ${S.age} ปี · ${S.name||''}`:'ชีวิตจบลงแล้ว';if(l)l.innerHTML=TV.lines.slice(-6).map((x,i,A)=>`<p style="opacity:${.35+.65*(i+1)/A.length}">${x}</p>`).join('')}
let amb=null;
function ambOn(w){try{const C=new (window.AudioContext||window.webkitAudioContext)();const len=C.sampleRate*2,buf=C.createBuffer(1,len,C.sampleRate),ch=buf.getChannelData(0);let last=0;for(let i=0;i<len;i++){const wn=Math.random()*2-1;last=(last+.02*wn)/1.02;ch[i]=last*3.5}
 const src=C.createBufferSource();src.buffer=buf;src.loop=true;const f=C.createBiquadFilter();f.type=w==='mw'||w==='fog'?'highpass':'lowpass';f.frequency.value=w==='mw'||w==='fog'?900:600;const g=C.createGain();g.gain.value=.18;src.connect(f).connect(g).connect(C.destination);src.start();amb={C,src}}catch(e){amb=null}}
function ambOff(){try{if(amb){amb.src.stop();amb.C.close()}}catch(e){}amb=null}
// ---------- ☁️ ปิดด่านบำเพ็ญ ----------
const CDW=['xian','god','sky'];
function cdStart(h){if(!alive()||S.age<16||choice._cur){tst('ตอนนี้ยังปิดด่านไม่ได้ (ต้องอายุ 16+ และไม่มีเรื่องค้างรอตัดสินใจ)');return}S.idlCd={t0:now(),h,a:S.age};try{paused=true}catch(e){}try{closeM()}catch(e){}cdOverlay();lg(`⛰️ คุณปิดด่านบำเพ็ญ ตั้งใจไว้ ${h} ชั่วโมง (ในโลกนี้ราว ${h*12} ปี)`,'epic')}
function cdOverlay(){if(!S||!S.idlCd||document.getElementById('idleCd'))return;const el=document.createElement('div');el.id='idleCd';document.body.appendChild(el);const up=()=>{if(!S||!S.idlCd){el.remove();return}const c=S.idlCd,dn=(now()-c.t0)/HR,p=cl(dn/c.h,0,1);
  el.innerHTML=`<div class="cdBox"><div class="cdIc">⛰️</div><b>กำลังปิดด่านบำเพ็ญ</b><div class="cdBar"><i style="width:${p*100}%"></i></div><small>${p>=1?'ครบกำหนดแล้ว':`เหลืออีก ${Math.ceil((c.h-dn)*60)} นาที (ปิดเกมไว้ได้)`}</small><button class="pb" id="cdOut">${p>=1?'🌅 ออกจากด่าน':'🚪 ออกก่อนกำหนด (ได้ผลตามส่วน)'}</button></div>`;
  el.querySelector('#cdOut').onclick=()=>cdEnd(p);if(el.isConnected)setTimeout(up,15000)};up()}
function cdEnd(p){const c=S&&S.idlCd;if(!c)return;S.idlCd=null;try{document.getElementById('idleCd').remove()}catch(e){}try{paused=false}catch(e){}
 let yrs=Math.max(1,Math.round(c.h*12*p));try{const lm=typeof lifeMax==='function'?lifeMax():S.age+999;yrs=Math.min(yrs,Math.max(0,Math.floor(lm-S.age-3)))}catch(e){}
 S.age+=yrs;const bad=p>=.5&&Math.random()<.1;let t;
 if(bad)t=`💥 ธาตุไฟเข้าแทรกกลางการปิดด่าน ${yrs} ปีหายไปพร้อมเลือดที่กระอักออกมา`+eff({hp:-Math.round((S.hp||50)*.4),pw:-.05});
 else t=`🌅 ออกจากด่านหลังปิดตัว ${yrs} ปี ลมปราณหมุนเวียนลื่นไหลกว่าเดิมมาก`+eff({pw:+(c.h*.05*p).toFixed(3),int:Math.round(c.h*p)});
 lg(t,bad?'bad':'myth');try{saveGame()}catch(e){}try{render()}catch(e){}}
// ---------- 🌠 ฝนดาวตก (ทะลุฟ้าดารา) ----------
const starWin=()=>{const d=new Date(now()+7*HR);return d.getUTCHours()%3===0&&d.getUTCMinutes()<20?Math.floor(now()/(3*HR)):0};
// ---------- 🔁 บันทึกลูป ----------
// ---------- ศูนย์กลาง (หน้าต่าง) ----------
let TAB='home';
function hub(tab){if(tab)TAB=tab;const d=tick(accrue());SV(d);const w=WK(),[hi,hnm]=hn();
 const tabs=[['home','🏡 บ้าน'],['tree','🌳 ต้นไม้ชะตา'],['ex','🧭 เดินทาง'],['col','📚 สมุดสะสม'],['time','⏳ เวลา'],['dia','📔 ไดอารี่'],['fr','👥 บ้านเพื่อน']];
 let body='';
 if(TAB==='home'){body=`<div class="idRes"><span>🪙 ${N(d.c)}</span><span>🌰 ${N(d.seed)}</span><span>⌛ ${d.incense|0}</span></div>
  <div class="idCol"><b>${hi} ${hnm}</b><small>ผลิต 🪙 ${N(rate(d))}/ชม. · เก็บได้สูงสุด 12 ชม.</small><button class="pb" ${d.inc<1?'disabled':''} onclick="_idl.collect()">🧺 เก็บ 🪙 ${N(d.inc)}</button></div>
  ${ROOMS.map(([k,ic,n,ds])=>{const l=d.r[k]|0,c=rCost(l);return`<div class="idRm"><i>${ic}</i><div><b>${n} <small>ขั้น ${l}/${RMAX}</small></b><small>${ds}</small></div><button class="gbtn" ${l>=RMAX||d.c<c?'disabled':''} onclick="_idl.up('${k}')">${l>=RMAX?'สูงสุด':`⬆️ 🪙 ${N(c)}`}</button></div>`}).join('')}
  <p class="tag2">พรของบ้านทุกห้องติดตัวตอนเกิดใหม่ทุกชาติ ทุกโลก</p>`}
 else if(TAB==='tree'){body=`<div class="idRes"><span>🌰 เมล็ดชะตา ${N(d.seed)}</span></div><p class="tag2">จบชีวิตแต่ละครั้งได้เมล็ด (ยิ่งอายุยืน ยิ่งดัง ยิ่งได้มาก) · กิ่งที่ปลูกติดตัวถาวร</p>
  ${TREE.map(([k,ic,n,ds])=>{const l=tl(d,k),c=tCost(l);return`<div class="idRm"><i>${ic}</i><div><b>${n} <small>${'●'.repeat(l)}${'○'.repeat(TMAX-l)}</small></b><small>${ds}</small></div><button class="gbtn" ${l>=TMAX||d.seed<c?'disabled':''} onclick="_idl.grow('${k}')">${l>=TMAX?'เต็ม':`🌰 ${c}`}</button></div>`}).join('')}`}
 else if(TAB==='ex'){const S2=slots(d);const t=now();
  body=`<p class="tag2">ส่งคนในตระกูลออกเดินทางตามเวลาจริง ปิดเกมไว้ได้ · มีช่อง ${S2}/3 (บ้านรวม 5 ขั้นได้ช่องที่ 2 · 15 ขั้นได้ช่องที่ 3) · ⌛ ธูปเร่งเวลาให้กลับทันที</p>`+
  Array.from({length:S2},(_,i)=>{const x=d.ex[i];if(!x)return`<div class="idEx"><b>ช่องว่าง</b><div class="idExB">${DUR.map((u,j)=>`<button class="gbtn" onclick="_idl.send(${i},${j})">⏱️ ${u[1]}</button>`).join('')}</div></div>`;
   const left=x.at-t;return`<div class="idEx"><b>${E(x.who)} → ${E(x.to)}</b><small>${left>0?`กลับในอีก ${left>HR?Math.floor(left/HR)+' ชม. ':''}${Math.ceil(left%HR/6e4)} นาที`:'✅ กลับมาแล้ว!'}</small><div class="idExB">${left>0?`<button class="gbtn" ${d.incense?'':'disabled'} onclick="_idl.rush(${i})">⌛ ใช้ธูปเร่ง (${d.incense|0})</button>`:`<button class="pb" onclick="_idl.back(${i})">🎁 รับของ</button>`}</div></div>`}).join('')+
  `<p class="tag2">${(typeof Notification!=='undefined')?(Notification.permission==='granted'?'🔔 จะเตือนเมื่อมีคนกลับ (ระหว่างที่เกมยังเปิดอยู่ในเครื่อง)':'<button class="gbtn" onclick="_idl.notif()">🔔 ให้เตือนเมื่อมีคนกลับ</button>'):''}</p>`}
 else if(TAB==='col'){const L=colOf(w),got=d.col[WG(w)]||[];body=`<p class="tag2">ของที่คณะเดินทางเก็บได้ในโลกนี้ ${got.length}/${L.length} · ครบเล่มได้ 🌰 +10</p><div class="idCg">${L.map(x=>`<span class="${got.includes(x)?'ok':''}">${got.includes(x)?x:'❔ ???'}</span>`).join('')}</div>
  <p class="tag2">สมุดของโลกอื่น: ${Object.keys(COL).filter(k=>k!==WG(w)).map(k=>`${(HOME[k]||['?'])[0]} ${(d.col[k]||[]).length}/${COL[k].length}`).join(' · ')}</p>`}
 else if(TAB==='time'){const b=Math.floor(d.bank);body=`<div class="idCol"><b>⏳ เวลาสะสม ${b} ปี</b><small>ปิดเกมหรือสลับแอปไว้ ทุก ${BANK_MIN} นาที = 1 ปีในเกม · เพดาน ${cap(d)} ปี</small>
  <div class="idExB">${[5,10,20].map(n=>`<button class="gbtn" ${b>=n&&alive()?'':'disabled'} onclick="_idl.run(${n})">▶ เดิน ${n} ปี</button>`).join('')}<button class="pb" ${b>=1&&alive()?'':'disabled'} onclick="_idl.run(${b})">▶ ใช้ทั้งหมด</button></div></div>
  <h4>🧭 นิสัยชีวิตตอนเดินเอง</h4><div class="idPol">${Object.keys(POL).map(k=>`<button class="gbtn ${(S&&S.idlP||'work')===k?'on':''}" onclick="_idl.pol('${k}')">${POL[k][0]} ${POL[k][1]}<small>${POL[k][2]}</small></button>`).join('')}</div>
  <h4>📺 โหมดนอนดูชีวิต</h4><p class="tag2">จอเต็ม ชีวิตเดินช้าๆ เอง ตัวเลือกตัดสินอัตโนมัติ มีเสียงฝนหรือเสียงลมสังเคราะห์ เปิดทิ้งไว้ดูเพลินๆ ได้</p><button class="gbtn" ${alive()?'':'disabled'} onclick="_idl.tv()">📺 เข้าโหมดนอนดู</button>
  ${CDW.includes(w)&&alive()&&S.age>=16?`<h4>⛰️ ปิดด่านบำเพ็ญ</h4><p class="tag2">ใช้เวลาจริง 1–8 ชั่วโมง (ปิดเกมไว้ได้) · ในโลกนี้ผ่านไปชั่วโมงละราว 12 ปี · พลังพุ่ง แต่มีโอกาสธาตุไฟเข้าแทรก</p><div class="idExB">${[1,2,4,8].map(h=>`<button class="gbtn" onclick="_idl.cd(${h})">⛰️ ${h} ชม.</button>`).join('')}</div>`:''}
  ${w==='sky'?`<h4>🌠 ฝนดาวตก</h4><p class="tag2">เกิดทุก 3 ชั่วโมงจริง (00:00 03:00 06:00 … เวลาไทย) นานครั้งละ 20 นาที</p>${starWin()&&d.star!==starWin()?`<button class="pb" onclick="_idl.star()">🌠 เก็บฝุ่นดาว!</button>`:'<p class="tag2">ยังไม่ถึงเวลา หรือเก็บรอบนี้ไปแล้ว</p>'}`:''}
  ${w==='loop'?`<h4>🔁 บันทึกลูป</h4>${d.loops.length?d.loops.slice(-8).reverse().map(x=>`<p class="tag2">${POL[x.p]?POL[x.p][0]:'•'} อายุ ${x.a} · ${E(x.c)} · ⭐ ${N(x.f)}</p>`).join(''):'<p class="tag2">ยังไม่มีลูปที่จบ ลองตั้งนิสัยต่างกันแล้วดูว่าแบบไหนไปได้ไกลสุด</p>'}`:''}`}
 else if(TAB==='dia'){body=d.dia.length?d.dia.slice(-20).reverse().map(x=>`<div class="idDi"><b>${E(x.n)} · อายุ ${x.a}</b><p>${x.t}</p></div>`).join(''):'<p class="tag2">ทุก 10 ปีในเกม ตัวละครจะเขียนบันทึกสั้นๆ ไว้ที่นี่</p>'}
 else if(TAB==='fr'){body=`<div id="idFr"><p class="tag2" style="text-align:center;padding:14px 0">⏳ กำลังโหลดรายชื่อเพื่อน…</p></div>`;setTimeout(frList,30)}
 modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="idW"><div class="idH"><i>${hi}</i><div><b>${hnm}</b><small>สืบทอดข้ามชาติ · ทุกโลกใช้บ้านเดียวกัน</small></div></div><div class="idTb">${tabs.map(([k,n])=>`<button class="${TAB===k?'on':''}" onclick="_idl.hub('${k}')">${n}</button>`).join('')}</div>${body}</div>`,'idl')}
// ---------- การกระทำ ----------
const A=window._idl={hub,
 collect(){const d=tick(D());const v=Math.floor(d.inc);if(v<1)return;d.c+=v;d.inc-=v;SV(d);tst(`🧺 เก็บ 🪙 ${N(v)}`);hub()},
 up(k){const d=tick(D()),l=d.r[k]|0,c=rCost(l);if(l>=RMAX||d.c<c)return;d.c-=c;d.r[k]=l+1;SV(d);hub()},
 grow(k){const d=D(),l=tl(d,k),c=tCost(l);if(l>=TMAX||d.seed<c)return;d.seed-=c;d.t[k]=l+1;SV(d);isl('🌳','ต้นไม้ชะตาแตกกิ่ง',`${TREE.find(x=>x[0]===k)[2]} ขั้น ${l+1}`);hub()},
 send(i,j){const d=D();if(d.ex[i])return;const w=WG(WK()),u=DUR[j];const who=pk(XN),to=pk(DEST[w]||DEST.murim);d.ex[i]={who,to,w,j,at:now()+u[0]*HR*(1-.1*tl(d,'path'))*CM('dur')};SV(d);tst(`🧭 ${who}ออกเดินทางไป${to}`);hub('ex')},
 rush(i){const d=D();if(!d.incense||!d.ex[i])return;d.incense--;d.ex[i].at=now();SV(d);hub('ex')},
 back(i){const d=D(),x=d.ex[i];if(!x||x.at>now())return;d.ex[i]=null;const m=DUR[x.j][2];const xm=CM('exp'),coin=Math.round(R(25,45)*m*(1+.15*tl(d,'clan'))*xm);d.c+=coin;const out=[`🪙 +${N(coin)}`];
  if(Math.random()<.25*m/3*xm){const s=R(1,2);d.seed+=s;out.push(`🌰 +${s}`)}if(Math.random()<.12*m/3){d.incense=(d.incense|0)+1;out.push('⌛ ธูปเร่งเวลา +1')}
  const L=colOf(x.w),got=d.col[x.w]=d.col[x.w]||[];if(Math.random()<.35+.1*m){const miss=L.filter(z=>!got.includes(z));if(miss.length){const it=pk(miss);got.push(it);out.push(`📚 ${it}`);if(got.length===L.length){d.seed+=10;out.push('🌰 +10 (สมุดครบเล่ม!)')}}}
  const story=pk([`${x.who}กลับมาพร้อมแผลถลอกและเรื่องเล่าที่เล่าซ้ำทั้งคืน`,`${x.who}กลับจาก${x.to}พร้อมของฝากเต็มห่อ`,`${x.who}เจอคนรู้จักเก่าที่${x.to} แล้วได้ของดีติดมือกลับมา`,`${x.who}หลงทางสองวันก่อนจะเจอทางกลับ แต่ก็ไม่ได้กลับมามือเปล่า`]);
  SV(d);isl('🧭','กลับจากการเดินทาง',out.join(' · '));modal(`<button class="xbtn" onclick="_idl.hub('ex')">✕</button><div class="idW"><div class="idH"><i>🧭</i><div><b>${E(x.who)} กลับมาแล้ว</b><small>จาก${E(x.to)}</small></div></div><p>${E(story)}</p><div class="idLt"><p>${out.join('<br>')}</p></div><button class="pb" onclick="_idl.hub('ex')">กลับไปหน้าเดินทาง</button></div>`,'idl')},
 run(n){runStart(n)},pol(k){if(S&&POL[k]){S.idlP=k;hub('time')}},tv(){tvOn()},cd(h){cdStart(h)},
 star(){const d=D(),w=starWin();if(!w||d.star===w)return;d.star=w;const c=R(60,140);d.c+=c;const L=COL.sky,got=d.col.sky=d.col.sky||[];const miss=L.filter(z=>!got.includes(z));let t=`🪙 +${c}`;if(miss.length){const it=pk(miss);got.push(it);t+=` · 📚 ${it}`}SV(d);isl('🌠','ฝนดาวตก',t);hub('time')},
 notif(){try{Notification.requestPermission().then(()=>hub('ex'))}catch(e){}},D,accrue,runEnd,tvOff,cdEnd};
// ---------- 📅 หน้า วันนี้ทำอะไรดี (today.js) ----------
(window._tdX=window._tdX||[]).push(async(R,T,W,o)=>{const d=tick(D()),t=now(),hm=hn(),v=Math.floor(d.inc),cp=rate(d)*12;
 if(v>=Math.max(20,cp*.5))R.push({k:'idc',ic:hm[0],n:'ทรัพย์ใน'+hm[1],d:`🪙 ${N(v)} พร้อมเก็บ${v>=cp*.98?' · เต็มคลังแล้ว':''}`,go:()=>{closeM();setTimeout(()=>hub('home'),120)},claim:async()=>{const d2=tick(D()),v2=Math.floor(d2.inc);if(v2<1)return'';d2.c+=v2;d2.inc-=v2;SV(d2);return'🪙 ทรัพย์ตระกูล +'+N(v2)}});
 const bk=d.ex.filter(x=>x&&x.at<=t).length,out=d.ex.filter(x=>x&&x.at>t);
 if(bk)R.push({k:'idx',ic:'🧭',n:'คนในตระกูลกลับจากเดินทาง',d:bk+' คนรอเล่าเรื่อง',go:()=>{closeM();setTimeout(()=>hub('ex'),120)}});
 else if(out.length){const m=Math.min(...out.map(x=>x.at)),mn=Math.max(1,Math.round((m-t)/6e4));W.push({k:'idx',ic:'🧭',n:'คณะเดินทาง',d:`${out.length} คนอยู่ระหว่างทาง · คนแรกกลับใน ${mn>=60?Math.floor(mn/60)+' ชม. '+(mn%60)+' นาที':mn+' นาที'}`,gl:'ดู',go:()=>{closeM();setTimeout(()=>hub('ex'),120)}})}
 else if(d.ex.length<slots(d)||d.ex.some(x=>!x))W.push({k:'idx',ic:'🧭',n:'ส่งคนออกเดินทาง',d:'ว่างอยู่ · กลับมาพร้อมทรัพย์ เมล็ด และของสะสม',gl:'ส่ง',go:()=>{closeM();setTimeout(()=>hub('ex'),120)}});
 const b=Math.floor(d.bank);if(b>=1&&o.alive&&!RUN)T.push({k:'idb',ic:'⏳',n:'เวลาสะสม '+b+' ปี',d:'ให้ชีวิตเดินต่อเองด้วยนิสัยที่เลือก',p:[0,1],gl:'เดินต่อ',go:()=>{closeM();setTimeout(()=>hub('time'),120)}});
 const can=TREE.filter(([k])=>tl(d,k)<TMAX&&d.seed>=tCost(tl(d,k)));if(can.length)W.push({k:'idt',ic:'🌳',n:'ต้นไม้ชะตาแตกกิ่งได้',d:`🌰 ${N(d.seed)} · ปลูกได้ ${can.length} กิ่ง`,gl:'ปลูก',go:()=>{closeM();setTimeout(()=>hub('tree'),120)}})});
// ---------- เกาะเหตุการณ์ ----------
H.on('life','idle',S=>{try{const d=D();const L={};ROOMS.forEach(([k])=>L[k]=d.r[k]|0);const T=k=>tl(d,k);
 const e={int:L.lib+2*T('wis'),pw:+(L.dojo*.02+T('bone')*.03).toFixed(3),mp:+(L.vault*.04+T('luck')*.06).toFixed(3),hp:L.herb*4+T('root')*8,karma:L.shr*3,cha:L.hall,fame:T('name')*15};
 Object.keys(e).forEach(k=>{if(!e[k])delete e[k]});if(!Object.keys(e).length)return;
 setTimeout(()=>{try{if(!alive())return;const t=eff(e);if(t)lg(`${hn()[0]} พรจาก${hn()[1]}และต้นไม้ชะตาติดตัวมาตั้งแต่เกิด${t}`,'epic')}catch(x){}},2500)}catch(x){}});
H.on('death','idle',S=>{try{if(!S||S._idlD)return;S._idlD=1;if(RUN)runEnd('ชีวิตจบลงระหว่างทาง');if(TV)setTimeout(tvOff,1500);
 const d=D(),a=Math.min(S.age|0,150);let s=1+Math.floor(a/15)+((S.fame|0)>=1000?2:0)+(a>=70?1:0);s=Math.round(s*(1+.12*tl(d,'grow'))*CM('seed'));d.seed+=s;
 const eye=tl(d,'eye');const rr=(eye>=2?1:0)+(eye>=4?1:0);if(rr)LSs('murim_fatew',(LSg('murim_fatew',0)|0)+rr);
 if(WK()==='loop'){d.loops.push({p:S.idlP||'work',a:S.age|0,c:String(S.cause||'').replace(/<[^>]+>/g,'').slice(0,40),f:S.fame|0});d.loops=d.loops.slice(-30)}
 SV(d);setTimeout(()=>isl('🌰','ได้เมล็ดชะตา',`+${s}${rr?` · 🎲 +${rr}`:''} · ปลูกได้ที่ 🏡 บ้านตระกูล`),2500)}catch(x){console.error('idle death',x)}});
H.on('year','idle',S=>{try{
 if(RUN){const p=POL[S.idlP||'work'];if(p&&Math.random()<.5)eff(p[3]);if(S.age>=RUN.to)runEnd()}
 if(S.age>0&&S.age%10===0&&S._idlDa!==S.age){S._idlDa=S.age;const d=D();const hi=(RUN&&RUN.hi.slice(-2))||[];const mood=(S.hp||0)<30?'ช่วงนี้ร่างกายไม่ค่อยดี':pk(['วันนี้อากาศดี','คืนนี้นอนไม่หลับ','วันนี้นั่งมองฝนอยู่นาน','เช้านี้ตื่นเร็วกว่าทุกวัน']);
  const t=`${mood} ${pk([`ผ่านมา ${S.age} ปีแล้ว บางวันก็ยังรู้สึกเหมือนเพิ่งเริ่มต้น`,`ถ้าย้อนกลับไปสิบปีก่อนได้ คงอยากบอกตัวเองว่าไม่ต้องกลัวขนาดนั้น`,`สิบปีที่ผ่านมาสอนว่าคนที่อยู่ข้างเราตอนลำบากคือคนที่ควรเก็บไว้`,`อยากรู้เหมือนกันว่าอีกสิบปีข้างหน้าจะเป็นยังไง`,`วันนี้นึกถึงบ้านเกิดขึ้นมาเฉยๆ`])}`;
  d.dia.push({n:S.name||'',a:S.age,t:E(t),w:WK()});d.dia=d.dia.slice(-60);SV(d);lg(`📔 ไดอารี่อายุ ${S.age}: "${E(t)}"`,'')}}catch(x){}});
H.filter('feed','idle',a=>{try{if(a&&(RUN||TV)){const h=String(a.html||'');if(RUN&&/epic|myth|bad|good/.test(a.cls||'')&&h.length>8)RUN.hi.push(h.replace(/<(?!\/?(b|small)\b)[^>]+>/g,''));if(TV){TV.lines.push(h.replace(/<[^>]+>/g,''));TV.lines=TV.lines.slice(-12);tvDraw()}}}catch(e){}return a});
// ---------- เวลาจริง ----------
let lastSeenSave=0;
setInterval(()=>{try{if(document.hidden)return;const t=now();if(t-lastSeenSave>20000){lastSeenSave=t;const d=D();d.seen=t;SV(d)}
 if(RUN&&!alive())runEnd();if(TV){tvDraw();if(!alive()&&!TV.dead){TV.dead=1}}
 if(S&&S.idlCd&&!document.getElementById('idleCd'))cdOverlay();
 const d=D();d.ex.forEach((x,i)=>{if(x&&!x.nt&&x.at<=t){x.nt=1;SV(d);try{if(typeof Notification!=='undefined'&&Notification.permission==='granted'&&document.hidden)new Notification('🧭 กลับจากการเดินทาง',{body:`${x.who}กลับจาก${x.to}แล้ว`});else isl('🧭','มีคนกลับจากการเดินทาง',`${x.who} · เปิด 🏡 บ้านตระกูลเพื่อรับของ`)}catch(e){}}})}catch(e){}},5000);
// แจ้งเตือนตอนสลับแอปแล้วคนเดินทางกลับ (ทำงานเฉพาะตอนแท็บยังเปิด)
setInterval(()=>{try{if(!document.hidden)return;const d=D(),t=now();d.ex.forEach(x=>{if(x&&!x.nt&&x.at<=t){x.nt=1;try{if(Notification.permission==='granted')new Notification('🧭 กลับจากการเดินทาง',{body:`${x.who}กลับจาก${x.to}แล้ว`})}catch(e){}}});SV(d)}catch(e){}},60000);
function onBack(){const d=accrue();const b=Math.floor(d.bank);if(b>=1&&alive()&&!RUN&&!TV&&!(S&&S.idlCd)&&(d.away||0)>=10){d.away=0;SV(d);
  setTimeout(()=>wf(()=>modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="idW"><div class="idH"><i>⏳</i><div><b>ระหว่างที่คุณไม่อยู่</b><small>เวลาสะสมไว้ ${b} ปี (เพดาน ${cap(d)})</small></div></div>
   <p>ชีวิตของ <b>${E(S.name||'คุณ')}</b> รอคุณอยู่ จะให้เดินต่อเองด้วยนิสัย <b>${POL[S.idlP||'work'][0]} ${POL[S.idlP||'work'][1]}</b> เลยไหม</p><p class="tag2">ชีวิตจะเดินเร็วแบบอัตโนมัติจนครบ เรื่องสำคัญยังหยุดรอให้คุณเลือกเอง · จบแล้วได้จดหมายสรุป</p>
   <div class="idExB"><button class="pb" onclick="_idl.run(${b})">▶ เดินต่อ ${b} ปี</button><button class="gbtn" onclick="_idl.hub('time')">⚙️ เปลี่ยนนิสัย/เลือกจำนวนปี</button><button class="gbtn" onclick="closeM()">เก็บไว้ก่อน</button></div></div>`,'idl')),2500)}else{d.away=0;SV(d)}}
document.addEventListener('visibilitychange',()=>{try{if(document.hidden){const d=D();d.seen=now();SV(d)}else onBack()}catch(e){}});
setTimeout(()=>{try{onBack()}catch(e){}},6000);
// ---------- 👥 บ้านเพื่อน (api fl: hs/hv/help · ใช้รายชื่อเพื่อนจาก 👥 ผูกชะตาเพื่อน) ----------
const PN=()=>{try{return LS.get('murim_pname','')||(S&&S.name)||'เพื่อน'}catch(e){return'เพื่อน'}};
const ON=()=>{try{return !!onlineOK}catch(e){return false}};
let HS0=0;
async function hsSync(force){if(!ON())return;if(!force&&now()-HS0<120000)return;HS0=now();const d=D(),h=hn();
 try{const j=await api('fl',{o:'hs',r:d.r,t:d.t,cl:Object.values(d.col).reduce((a,b)=>a+(b||[]).length,0),ic:h[0],hn:h[1],pn:PN(),w:WG(WK())});
  if(j&&j.help&&j.help.length){const d2=D(),g=40*j.help.length;d2.c+=g;SV(d2);const nm=[...new Set(j.help.map(x=>x.pn||'เพื่อน'))].slice(0,3).join(', ');isl('👥',`${nm} มาช่วยงานบ้าน`,`🪙 +${N(g)} · ไปเยี่ยมตอบได้ที่ 🏡 → 👥 บ้านเพื่อน`)}}catch(e){}}
const frBox=()=>document.getElementById('idFr');
async function frList(){const b=frBox();if(!b)return;if(!ON()){b.innerHTML='<p class="tag2" style="text-align:center">ต้องออนไลน์ถึงจะไปเยี่ยมบ้านเพื่อนได้</p>';return}
 hsSync(1);let j=null;try{j=await api('fl',{o:'list'})}catch(e){}if(!frBox())return;
 const F=(j&&j.f)||[];if(!F.length){frBox().innerHTML=`<div class="idCol"><b>ยังไม่มีเพื่อนที่ผูกชะตา</b><small>ผูกชะตากับเพื่อนก่อน แล้วไปเยี่ยมบ้านตระกูลกัน ช่วยงานบ้านให้กันได้วันละครั้ง (คนช่วยได้ทรัพย์ เจ้าของบ้านได้ 🪙 40)</small><button class="pb" onclick="closeM();setTimeout(()=>flOpen(),120)">👥 ผูกชะตาเพื่อน</button></div>`;return}
 frBox().innerHTML=`<p class="tag2">แวะไปเยี่ยมบ้านตระกูลของเพื่อน · ช่วยงานบ้านได้คนละครั้งต่อวัน</p>`+F.map(f=>`<div class="idRm"><i>${f.al?'🟢':'⚪'}</i><div><b>${E(f.pn||f.n||'เพื่อน')}</b><small>${f.n?E(f.n)+(f.al?' · อายุ '+N(f.a||0)+' ปี':' (จบชีวิตแล้ว)'):'ยังไม่ได้เริ่มชีวิต'}</small></div><button class="gbtn" onclick="_idl.visit('${E(f.h)}')">🏡 เยี่ยม</button></div>`).join('')}
async function visit(h){const b=frBox();if(!b)return;b.innerHTML='<p class="tag2" style="text-align:center;padding:14px 0">⏳ กำลังเดินทางไปบ้านเพื่อน…</p>';let j=null;try{j=await api('fl',{o:'hv',h})}catch(e){}if(!frBox())return;
 const x=j&&j.hs;if(!x){frBox().innerHTML=`<div class="idCol"><b>บ้านหลังนี้ยังปิดอยู่</b><small>เพื่อนยังไม่เคยเปิด 🏡 บ้านตระกูล (หรือยังไม่ได้อัปเดตเกม)</small><button class="gbtn" onclick="_idl.hub('fr')">← กลับ</button></div>`;return}
 const rs=ROOMS.map(([k,ic,n])=>`<span class="${(x.r||{})[k]?'ok':''}">${ic} ${n} <b>${(x.r||{})[k]|0}</b></span>`).join(''),tr=TREE.filter(([k])=>(x.t||{})[k]).map(([k,ic,n])=>`${ic} ${n} ${'●'.repeat(Math.min(TMAX,x.t[k]))}`).join(' · ');
 const lv=Object.values(x.r||{}).reduce((a,b)=>a+(+b||0),0);
 frBox().innerHTML=`<div class="idH"><i>${E(x.ic||'🏡')}</i><div><b>${E(x.hn||'บ้านตระกูล')}ของ ${E(x.pn||'เพื่อน')}</b><small>ห้องรวม ${lv} ขั้น · ของสะสม ${x.cl|0} ชิ้น</small></div></div><div class="idCg">${rs}</div>${tr?`<p class="tag2">🌳 ${tr}</p>`:''}
 <div class="idExB">${j.done?'<button class="gbtn" disabled>✅ ช่วยงานบ้านแล้ววันนี้</button>':`<button class="pb" onclick="_idl.help('${E(h)}',${lv})">🧹 ช่วยงานบ้าน</button>`}<button class="gbtn" onclick="_idl.hub('fr')">← รายชื่อเพื่อน</button></div>`}
async function help(h,lv){let j=null;try{j=await api('fl',{o:'help',h,pn:PN()})}catch(e){}
 if(j&&j.ok){const d=D(),g=Math.min(150,30+3*(lv|0));d.c+=g;SV(d);isl('🧹','ช่วยงานบ้านเพื่อน',`ได้น้ำใจตอบแทน 🪙 +${N(g)} · เพื่อนได้ 🪙 40`)}else tst(j&&j.err==='day'?'วันนี้ช่วยบ้านนี้ไปแล้ว':'ส่งไม่สำเร็จ ลองใหม่อีกที');visit(h)}
A.visit=visit;A.help=help;A.hs=hsSync;
setTimeout(()=>{try{hsSync()}catch(e){}},15000);
// ---------- ⏰ แจ้งเตือนจริงตามเวลา (push ผ่านเซิร์ฟเวอร์ · ต้องเปิดแจ้งเตือนในเกมไว้) ----------
let PD0='';
function pdSched(){try{if(typeof onlineOK==='undefined'||!onlineOK||!LSg('murim_push',0)||typeof Notification==='undefined'||Notification.permission!=='granted')return;
 const d=tick(D()),t=now(),L=[];const ex=d.ex.filter(x=>x&&!x.nt&&x.at>t).map(x=>x.at);L.push(['ex',ex.length?Math.min(...ex):0]);
 const cp=rate(d)*12,left=cp-(d.inc||0);L.push(['home',left>1?t+left/rate(d)*HR:0]);
 const bl=cap(d)-(d.bank||0);L.push(['bank',alive()&&bl>0.5?t+bl*BANK_MIN*6e4/brate(d):0]);
 const c=S&&S.alive&&S.idlCd;L.push(['cd',c?c.t0+c.h*HR:0]);
 const L2=L.map(([k,a])=>[k,a?Math.round(a/6e4)*6e4:0]),j=JSON.stringify(L2);if(j===PD0)return;PD0=j;api('pdset',{L:L2}).catch(()=>{PD0=''})}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pdSched()});
setInterval(()=>{if(!document.hidden)pdSched()},300000);
A.pd=pdSched;
try{if(/[?&]idl=1/.test(location.search))setTimeout(()=>{try{if(!modalOpen)hub(D().ex.some(x=>x&&x.at<=now())?'ex':'home')}catch(e){}},7000)}catch(e){}
// ---------- ทางเข้า ----------
try{H.on('menu','idle',m=>{try{if(!alive())return;const g=m.querySelector('.mgrid');if(g&&!g.querySelector('.idMB')){const h=hn(),d=D(),b=Math.floor(d.bank);g.insertAdjacentHTML('afterbegin',`<button class="opt idMB" onclick="closeM();setTimeout(()=>_idl.hub('home'),60)">${h[0]} บ้านตระกูล<small>ต้นไม้ชะตา · เดินทาง · ⏳ เวลาสะสม ${b} ปี</small></button>`)}}catch(e){}})}catch(e){}
try{if(typeof openTitleMenu==='function'){const _t=openTitleMenu;openTitleMenu=function(){const r=_t.apply(this,arguments);try{const g=$('modal').querySelector('.tmgrid,.mgrid');if(g&&!g.querySelector('.idMB')){const h=hn();g.insertAdjacentHTML('afterbegin',g.classList.contains('tmgrid')?`<button class="cb idMB" onclick="closeM();setTimeout(()=>_idl.hub('home'),60)"><i>${h[0]}</i>บ้านตระกูล</button>`:`<button class="opt idMB" onclick="closeM();setTimeout(()=>_idl.hub('home'),60)">${h[0]} บ้านตระกูล</button>`)}}catch(e){}return r};window.openTitleMenu=openTitleMenu}}catch(e){}
// ---------- CSS ----------
const css=document.createElement('style');css.textContent=`
#modal[data-k="idl"] .idW{display:flex;flex-direction:column;gap:7px}#modal[data-k="idl"] .idH{display:flex;gap:10px;align-items:center;padding-right:30px}#modal[data-k="idl"] .idH>i{font-style:normal;font-size:32px}
#modal[data-k="idl"] .idH b{display:block;font-size:1.12em}#modal[data-k="idl"] .idH small{opacity:.72;font-size:.8em}
#modal[data-k="idl"] .idTb{display:flex;gap:4px;overflow-x:auto;padding-bottom:2px}#modal[data-k="idl"] .idTb button{flex:0 0 auto;padding:6px 10px;border-radius:16px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:inherit;font-size:.82em;min-height:0}
#modal[data-k="idl"] .idTb button.on{background:#e9b949;color:#221;border-color:#e9b949;font-weight:700}
#modal[data-k="idl"] .idRes{display:flex;gap:12px;justify-content:center;font-weight:700}
#modal[data-k="idl"] .idCol{background:rgba(255,255,255,.06);border-radius:10px;padding:9px;display:flex;flex-direction:column;gap:5px;text-align:center}#modal[data-k="idl"] .idCol small{opacity:.7}
#modal[data-k="idl"] .idRm{display:grid;grid-template-columns:30px 1fr auto;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06)}#modal[data-k="idl"] .idRm>i{font-style:normal;font-size:22px;text-align:center}
#modal[data-k="idl"] .idRm b{display:block;font-size:.92em}#modal[data-k="idl"] .idRm b small{opacity:.6;font-weight:400;margin-left:4px}#modal[data-k="idl"] .idRm>div>small{opacity:.7;font-size:.78em}#modal[data-k="idl"] .idRm .gbtn{padding:5px 9px;min-height:0;font-size:.82em}
#modal[data-k="idl"] .idEx{background:rgba(255,255,255,.05);border-radius:10px;padding:8px}#modal[data-k="idl"] .idEx small{display:block;opacity:.75}
#modal[data-k="idl"] .idExB{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}#modal[data-k="idl"] .idExB button{flex:1 1 auto;padding:7px 8px;min-height:0;font-size:.85em}
#modal[data-k="idl"] .idCg{display:grid;grid-template-columns:repeat(2,1fr);gap:5px}#modal[data-k="idl"] .idCg span{background:rgba(255,255,255,.04);border-radius:8px;padding:6px;font-size:.82em;opacity:.55}#modal[data-k="idl"] .idCg span.ok{opacity:1;background:rgba(233,185,73,.14)}
#modal[data-k="idl"] .idPol{display:grid;grid-template-columns:1fr 1fr;gap:5px}#modal[data-k="idl"] .idPol button{padding:7px;min-height:0;text-align:left}#modal[data-k="idl"] .idPol button small{display:block;opacity:.7;font-size:.75em}#modal[data-k="idl"] .idPol button.on{outline:2px solid #e9b949}
#modal[data-k="idl"] h4{margin:8px 0 0}#modal[data-k="idl"] .idDi{background:rgba(255,255,255,.04);border-radius:8px;padding:7px 9px}#modal[data-k="idl"] .idDi p{margin:3px 0 0;font-style:italic;opacity:.9}
#modal[data-k="idl"] .idLt{background:rgba(255,248,225,.06);border:1px dashed rgba(233,185,73,.35);border-radius:10px;padding:8px 10px;max-height:46vh;overflow:auto}#modal[data-k="idl"] .idLt p{margin:4px 0;line-height:1.5}
#idleTV{position:fixed;inset:0;z-index:9000;background:radial-gradient(ellipse at 50% 30%,#1b2440,#05070d 70%);color:#eef;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;gap:14px;text-align:center}
#idleTV .tvSc{font-size:64px;animation:tvBob 6s ease-in-out infinite}@keyframes tvBob{50%{transform:translateY(-8px)}}
#idleTV .tvAge{opacity:.7;font-size:15px}#idleTV .tvL{max-width:560px;min-height:40vh;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;font-size:17px;line-height:1.6}#idleTV .tvL p{margin:0;transition:opacity .6s}
#idleTV .tvB{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}#idleTV .tvB button{background:rgba(255,255,255,.08);color:#eef;border:1px solid rgba(255,255,255,.2);border-radius:20px;padding:8px 14px}
#idleCd{position:fixed;inset:0;z-index:8999;background:rgba(5,8,16,.88);display:flex;align-items:center;justify-content:center;padding:20px}
#idleCd .cdBox{background:#141a2c;border:1px solid rgba(233,185,73,.4);border-radius:16px;padding:20px;max-width:340px;width:100%;text-align:center;display:flex;flex-direction:column;gap:10px;color:#eef}
#idleCd .cdIc{font-size:52px;animation:tvBob 5s ease-in-out infinite}#idleCd .cdBar{height:10px;border-radius:6px;background:rgba(255,255,255,.1);overflow:hidden}#idleCd .cdBar i{display:block;height:100%;background:linear-gradient(90deg,#7ad,#e9b949)}`;document.head.appendChild(css);
try{wReady('idle')}catch(e){}
})()}catch(e){console.error('idle.js',e)}
