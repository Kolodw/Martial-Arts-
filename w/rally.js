// ============================================================
// /w/rally.js ⚔️ ลานรวมพล — เล่นด้วยกันแบบสด (BLOCK 406 · เซิร์ฟเวอร์ api/_pz.js)
//  👥 ใครออนอยู่: ชื่อ/โลกติดไปกับ ping เดิม (ไม่ยิงเพิ่ม) · เปิด "🟢 พร้อมรับคำท้า" แล้วดึงสถานะทุก ~12 วิ (ไม่แตะจอ 20 นาที = ปิดเอง)
//  ⚔️ ท้าดวลมินิเกม 3 แบบ: ⚡ ดวลไว · ⚔️ สามยก · 🎲 เกมลับ — ฝีมือล้วน (mg2Play daily:1 = ไม่มีโบนัสความชำนาญ) ไม่ขึ้นกับพลังตัวละคร
//  🏟️ ประลองใหญ่ทุกคืน 20:30 (สมัคร 19:30) · แพ้คัดออก · กติกาเปลี่ยนทุกวัน · ผลแต่ละรอบขึ้นแชทโลก
//  🛡️ กลุ่มผู้เล่น (ระบบเดิม) ได้แต้มกลุ่มจากดวล/ประลองใหญ่/ลานประลอง · ป้ายกลุ่มโชว์ในแชทโลก/รายชื่อออนไลน์
//  🏆 ลีกลานประลอง (มีอยู่แล้ว) โชว์เป็นป้ายในแชท/รายชื่อออนไลน์ · 📣 ข่าวอัตโนมัติในแชทโลก (k:'sys')
//  รางวัล = 🌰 เมล็ดชะตา เท่ากับทัวร์ประจำวันเดิม (แชมป์ 12 · ชิง 8 · รอง 6 · ลงแข่ง 2) ไม่มีผลกับพลังในชีวิต
//  ปิด: LS murim_pzOff=1
// ============================================================
(function(){try{
if(window._pz)return;
const D=document,LG=(k,d)=>{try{const v=LS.get(k,d);return v==null?d:v}catch(e){return d}},LSS=(k,v)=>{try{LS.set(k,v)}catch(e){}};
if(LG('murim_pzOff',0)){window._pz={off:1};try{wReady('rally')}catch(e){}return}
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nm=()=>{try{return pname()}catch(e){return'นิรนาม'}};
const on=()=>{try{return typeof onlineOK!=='undefined'&&onlineOK}catch(e){return false}};
const tst=t=>{try{toast(t)}catch(e){}};
// โลกของชีวิตที่เล่นอยู่ → รหัสสั้น (ใช้ทั้งไอคอน/ชื่อ/คำบรรยาย/สนาม/ของประจำโลก)
const wNow=()=>{try{if(typeof S==='undefined'||!S||!S.alive)return'';if(S.beastMode&&!S.beastMode.human)return'beast';if(S.xt)return'god';if(S.xian)return'xian';
 if(S.mw){if(S.mw.fan)return'fan';if(S.mw.sky)return'sky';if(S.mw.fog)return'fog';let w='normal';try{w=window._wld?_wld.wOf(S.mw):'normal'}catch(e){}return({normal:'mw',hunter:'hunt',hunterhi:'hunt',under:'und',ghost:'gho',loop:'loop',zombie:'zom',tower:'tow',game:'game',gatewon:'gate',doom:'doom'})[w]||'mw'}
 try{if(CH_KEYS[CFG.chm]==='soul'&&!CFG.mw)return'soul'}catch(x){}return'murim'}catch(e){return''}};
const WT={
 murim:['⚔️','ยุทธภพ','e','ฝ่ามือพื้นฐาน','ยาลูกกลอนฟื้นปราณ'],xian:['☁️','บำเพ็ญเซียน','e','กระบี่บินพื้นฐาน','โอสถทิพย์'],god:['🌟','โลกเทพ','e','อาคมเทพ','น้ำอมฤต'],soul:['🔮','วิญญาณยุทธ์','e','พลังวิญญาณยุทธ์','ผลึกวิญญาณ'],
 beast:['🐾','สัตว์อสูร','b','กรงเล็บ','สมุนไพรป่า'],mw:['🏙️','ยุคปัจจุบัน','m','หมัดตรง','เครื่องดื่มชูกำลัง'],hunt:['🗡️','นักล่า','m','สกิลนักล่า','โพชั่นฟื้นพลัง'],und:['🕶️','โลกใต้ดิน','m','มีดพับ','ผ้าพันแผล'],
 gho:['👻','โลกผี','m','ยันต์กันผี','น้ำมนต์'],loop:['🔁','ลูปเวลา','m','จังหวะที่จำได้','กาแฟดำ'],zom:['🧟','วันสิ้นโลกซอมบี้','m','ขวานดับเพลิง','ชุดปฐมพยาบาล'],tow:['🗼','หอคอย','f','สกิลจากหอคอย','ยาฟื้นพลัง'],
 game:['🎮','โลกเกม','f','สกิลคลาส','โพชั่นแดง'],gate:['🌀','ประตูมิติ','f','สกิลปลุกพลัง','โพชั่นฟื้นพลัง'],doom:['☄️','วันพิพากษา','m','อาวุธที่หาได้','เสบียงสำรอง'],sky:['🌠','ทะลุฟ้าดารา','f','ปืนพลาสมา','แคปซูลซ่อมเซลล์'],
 fog:['🌉','นครม่านหมอก','m','สัญชาตญาณ','ชาสมุนไพรร้านลับ'],fan:['🔥','แฟนตาซี','f','เวทไฟ','ยาฟื้นมานา']};
const WI=new Proxy({},{get:(o,k)=>(WT[k]||[''])[0]});const WN=w=>(WT[w]||['',''])[1];
// คำบรรยายตามกลุ่มโลก: e=ตะวันออก b=สัตว์ m=ยุคปัจจุบัน f=อนาคต/แฟนตาซี · ter = ชื่อสนามตามลำดับ FTER ของเซิร์ฟเวอร์ (none trick atk def dark)
const VB={e:{atk:['ตวัดกระบี่เข้าใส่','ซัดฝ่ามือเต็มแรง','พุ่งแทงดุจสายฟ้า'],def:['ตั้งท่ารับมั่นคงดุจภูผา','หมุนกระบี่ปัดป้อง','กางปราณคุ้มกาย'],trick:['ก้าวเท้าลวงพริบตา','ซ่อนกายในเงา','ล่อหลอกด้วยท่าลวง'],ult:'ปลดปล่อยท่าไม้ตาย',hit:'ปะทะเข้าเต็มอก',ter:['ลานประลองกลางเขา','ฝนกระหน่ำ','หน้าผาลมแรง','ป่าไผ่','คืนเดือนมืด']},
 b:{atk:['ตะปบกรงเล็บ','พุ่งงับเต็มแรง','ขวิดเข้าใส่'],def:['ขดตัวตั้งรับ','คำรามถอยตั้งหลัก','ใช้เกล็ดหนารับ'],trick:['กระโจนหลบ','วนรอบหาจุดอ่อน','ซุ่มในพงหญ้า'],ult:'คลั่งสัญชาตญาณดิบ',hit:'ฉีกกระชากเข้าเต็มแรง',ter:['ทุ่งโล่ง','พายุฝน','ผาสูง','พงหนาม','คืนไร้จันทร์']},
 m:{atk:['ปล่อยหมัดตรงเข้าปลายคาง','เหวี่ยงอาวุธเข้าใส่','พุ่งชนเต็มแรง'],def:['ยกการ์ดปิดหน้า','ถอยตั้งหลักหลังกำแพง','รับไว้ด้วยแขน'],trick:['หลอกซ้ายแทงขวา','สไลด์หลบใต้แขน','ปาของล่อสายตา'],ult:'ทุ่มสุดตัวครั้งสุดท้าย',hit:'อัดเข้าเต็มหน้า',ter:['ลานจอดรถร้าง','ฝนห่าใหญ่','ดาดฟ้าตึก','ซอยแคบ','ไฟดับทั้งเมือง']},
 f:{atk:['ยิงลำแสงเข้าใส่','ร่ายเวทโจมตี','ฟันดาบพลังงาน'],def:['กางโล่พลังงาน','ร่ายบาเรีย','เปิดเกราะป้องกัน'],trick:['วาร์ปหลบ','สร้างภาพลวงตา','ปล่อยกับดักเวท'],ult:'ปลดล็อกพลังขั้นสุด',hit:'ระเบิดเข้าใส่เต็มแรง',ter:['สนามฝึกจำลอง','พายุเวท','ยอดหอคอย','เขาวงกตเงา','สุริยุปราคา']}};
const VG=w=>VB[(WT[w]||WT.murim)[2]]||VB.e;const rp=a=>a[Math.floor(Math.random()*a.length)];
const TERK=['none','trick','atk','def','dark'],TERD={none:'',trick:'🌀 ลูกเล่นได้เปรียบ +25%',atk:'🗡️ โจมตีได้เปรียบ +25%',def:'🛡️ ป้องกันได้เปรียบ +25%',dark:'🌑 ปะทะเสมอแรงขึ้น'};
const terN=(d,w)=>{const i=TERK.indexOf(d.ter||'none');return(VG(w).ter||VB.e.ter)[Math.max(0,i)]};
const AL=i=>{try{const L=AR_LG[i|0];return L?L:null}catch(e){return null}};
const DTN=[null,['🗡️','นักดวลฝึกหัด'],['⚔️','นักดวล'],['🔥','ขุนพลดวล'],['🐉','ราชันดวล']];
const MODE={q:['⚡','ดวลไว','1 เกม ตัดสินเลย'],b3:['⚔️','สามยก','ชนะ 2 ใน 3 เกม'],hid:['🎲','เกมลับ','ไม่รู้เกมจนกดเริ่ม']};
const GG=g=>{try{return(window._mg2G||{})[g]||null}catch(e){return null}};
const gName=g=>g==='?'?'❓ เกมลับ':(GG(g)?GG(g).ic+' '+GG(g).n:g);
const addSeed=n=>{try{const I=window._idl&&window._idl.D&&window._idl.D();if(I){I.seed=(I.seed|0)+n;LSS('murim_idl',I);return 1}}catch(e){}return 0};
let RDY=!!LG('murim_pzRdy',0),lastTouch=Date.now(),ST={inv:null,d:null,t:null,l:[],treg:0},HUB=null,polling=0,lastPoll=0,dismiss=LG('murim_pzDis','')||'',playing=0;
D.addEventListener('pointerdown',()=>{lastTouch=Date.now()},{passive:true,capture:true});
const setRdy=v=>{RDY=!!v;LSS('murim_pzRdy',RDY?1:0);poll(1);paintHub()};

// ---- ping เดิม: แนบชื่อ/โลก/พร้อมรับคำท้า + รับคำท้าที่รออยู่ ----
try{const _a=api;api=async function(a,b){if(typeof a==='string'&&a.startsWith('ping')&&!b){try{a+='&pzn='+encodeURIComponent(nm())+'&pzw='+wNow()+'&pzr='+(RDY?1:0)}catch(e){}}const r=await _a.call(this,a,b);try{if(typeof a==='string'&&a.startsWith('ping')&&r){const z=r.pzi||{};ST.qn=z.qn|0;if(z.inv&&(!ST.inv||ST.inv.cid!==z.inv.cid)){ST.inv=z.inv;bar();poll(1)}}}catch(e){}return r}}catch(e){}

// ---- ดึงสถานะ: เฉพาะตอนมีเหตุ ----
function want(){if(!on()||D.hidden)return 0;const d=ST.d,t=ST.t;
 if(d&&d.m==='life'&&d.st==='play')return 2500;
 if(Q.on)return 4000;
 if(d&&(d.st==='wait'||d.st==='play'))return 4000;
 if(t&&t.st==='run'&&t.my&&!t.my.bye)return 5000;
 if(ST.inv)return 4000;
 if(HUB)return 9000;
 if(t&&t.st==='run')return 15000;
 if(ST.treg&&t&&t.st==='reg'){const m=new Date(Date.now()+7*3600e3);if(m.getUTCHours()*60+m.getUTCMinutes()>=20*60+25)return 8000}
 if(RDY){if(Date.now()-lastTouch>20*60e3){RDY=false;LSS('murim_pzRdy',0);tst('🟢 ปิด "พร้อมรับคำท้า" ให้แล้ว (ไม่ได้แตะจอ 20 นาที)');return 0}return 12000}
 return 0}
async function poll(force){if(polling)return;const iv=want();if(!force&&(!iv||Date.now()-lastPoll<iv))return;if(!on())return;polling=1;lastPoll=Date.now();
 try{const j=await api(HUB==='who'?'pzon':'pzpoll',{n:nm(),w:wNow(),r:RDY?1:0});if(j&&j.ok){if(j.sn)SK=j.sn-Date.now();const pd=ST.d;ST.inv=j.inv||null;ST.d=j.d||null;ST.t=j.t||ST.t;ST.treg=j.treg|0;if(j.l)ST.l=j.l;ST.qn=j.qn|0;ST.inq=j.inq|0;if(!ST.inq&&Q.on&&!ST.d){Q.on=0}
  if(ST.d&&ST.d.cid===dismiss&&ST.d.st!=='play'&&ST.d.st!=='wait')ST.d=null;
  if(pd&&ST.d&&pd.cid===ST.d.cid&&pd.st==='wait'&&ST.d.st==='play'){tst('⚔️ '+ST.d.on+' รับคำท้าแล้ว!');try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}}
  bar();paintHub(1);fUpd()}}catch(e){}finally{polling=0}}
setInterval(()=>{poll(0)},1500);
D.addEventListener('visibilitychange',()=>{if(!D.hidden)poll(1)});

// ---- แถบลอย: คำท้า / ดวล / ประลองใหญ่ ----
const css=D.createElement('style');css.id='pzCss';css.textContent=`
#pzBar{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 10px);transform:translateX(-50%);z-index:9000;width:min(92vw,420px);box-sizing:border-box;background:#17142a;color:#efe9ff;border:1px solid #4a3f7a;border-radius:18px;padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.45);font-size:14px;line-height:1.45}
#pzBar[hidden]{display:none}
#pzBar b{color:#ffd88a}#pzBar .pzR{display:flex;gap:8px;margin-top:10px}#pzBar .pzR button{flex:1;min-height:44px;border-radius:12px;border:1px solid #4a3f7a;background:#231e3d;color:#efe9ff;font:inherit;font-weight:700}
#pzBar .pzR button.go{background:linear-gradient(180deg,#f0c56c,#d39a3c);color:#1a1408;border-color:#0d0b08}#pzBar small{display:block;color:#b9b0d6;font-size:12.5px}
#pzBar .pzX{position:absolute;right:8px;top:6px;background:none;border:0;color:#9d94bf;font-size:18px;width:36px;height:36px}
@media (prefers-reduced-motion:no-preference){#pzBar{animation:pzIn var(--tx-m,200ms) var(--tx-ez,ease) both}}
@keyframes pzIn{from{opacity:0;transform:translate(-50%,-8px)}to{opacity:1;transform:translate(-50%,0)}}
body:has(#mask.on > #modal[data-k="mg2"]) #pzBar,body:has(#mask.on > #modal[data-k="pzf"]) #pzBar,body.pzHub #pzBar{display:none!important}
#modal[data-k="pvp"] .pzT{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:8px 0 10px}#modal[data-k="pvp"] .pzT::-webkit-scrollbar{display:none}
#modal[data-k="pvp"] .pzT button{min-width:0;min-height:44px;padding:2px 2px;line-height:1.2;white-space:normal;border-radius:12px;border:1px solid #3a3456;background:transparent;color:#cfc8e6;font:inherit;font-size:13.5px}
#modal[data-k="pvp"] .pzT button.on{background:#2c2550;color:#ffd88a;border-color:#6a5aa8}
#modal[data-k="pvp"] .pzC{border:1px solid #3a3456;border-radius:14px;padding:10px 12px;margin:8px 0;background:rgba(255,255,255,.02)}
#modal[data-k="pvp"] .pzC h4{margin:0 0 4px}#modal[data-k="pvp"] .pzS{color:#a8a0bc;font-size:12.5px}
#modal[data-k="pvp"] .pzRow{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06)}#modal[data-k="pvp"] .pzRow:last-child{border-bottom:0}
#modal[data-k="pvp"] .pzRow .pzN{flex:1;min-width:0}#modal[data-k="pvp"] .pzRow .pzN b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#modal[data-k="pvp"] .pzBtn{min-height:40px;padding:0 12px;border-radius:12px;border:1px solid #6a5aa8;background:#2c2550;color:#ffd88a;font:inherit;font-weight:700;white-space:nowrap}
#modal[data-k="pvp"] .pzBig{width:100%;min-height:48px;margin-top:8px;border-radius:14px;border:1px solid #0d0b08;background:linear-gradient(180deg,#f0c56c,#d39a3c);color:#1a1408;font:inherit;font-weight:800}
#modal[data-k="pvp"] .pzBig[disabled]{opacity:.5}
#modal[data-k="pvp"] .pzSw{display:flex;align-items:center;justify-content:space-between;gap:10px}
#modal[data-k="pvp"] .pzSw button{min-width:92px;min-height:40px;border-radius:20px;border:1px solid #3a3456;background:#231e3d;color:#cfc8e6;font:inherit;font-weight:700}#modal[data-k="pvp"] .pzSw button.on{background:#1f5a3a;border-color:#3fbf7a;color:#d8ffe9}
#modal[data-k="pvp"] .pzM{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px}#modal[data-k="pvp"] .pzM button{min-height:56px;border-radius:12px;border:1px solid #3a3456;background:#231e3d;color:#efe9ff;font:inherit;font-size:12.5px}#modal[data-k="pvp"] .pzM button b{display:block;font-size:14px}
#modal[data-k="pvp"] .pzBarP{height:8px;border-radius:4px;background:#2a2544;overflow:hidden;margin:6px 0}#modal[data-k="pvp"] .pzBarP i{display:block;height:100%;background:linear-gradient(90deg,#d39a3c,#f0c56c)}
.pzChip{display:inline-block;margin-left:4px;padding:0 6px;border-radius:8px;font-size:11px;line-height:18px;background:#2a2544;color:#d8cff5;vertical-align:middle;white-space:nowrap;max-width:9em;overflow:hidden;text-overflow:ellipsis}
.pzChip.ch{background:#3a3020;color:#ffd88a}.cm.pzSys .cmb{background:rgba(240,197,108,.08)!important;border-color:rgba(240,197,108,.35)!important}.cm.pzSys .rep{display:none!important}
.pzDu{margin-left:4px;min-width:32px;min-height:26px;border-radius:8px;border:1px solid #6a5aa8;background:#2c2550;color:#ffd88a;font-size:12px}
#modal[data-k="pzf"] .pzSt{position:relative;height:150px;border-radius:14px;overflow:hidden;margin:6px 0 4px;border:1px solid #3a3456;background:linear-gradient(180deg,#2b2350 0%,#3a2f5c 55%,#5a4434 56%,#3c2c22 100%)}
#modal[data-k="pzf"] .pzSt.g-m{background:linear-gradient(180deg,#1c2433 0%,#2b3546 55%,#3b3f46 56%,#24272c 100%)}#modal[data-k="pzf"] .pzSt.g-f{background:linear-gradient(180deg,#120c2e 0%,#2a1d5c 55%,#1d3a52 56%,#0f1f2e 100%)}#modal[data-k="pzf"] .pzSt.g-b{background:linear-gradient(180deg,#1d3324 0%,#2f4a2c 55%,#4a3a22 56%,#2c2414 100%)}
#modal[data-k="pzf"] .pzSt[data-ter="dark"]{filter:brightness(.7) saturate(.8)}#modal[data-k="pzf"] .pzSt[data-ter="trick"]::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(105deg,transparent 0 14px,rgba(180,200,255,.12) 14px 15px);pointer-events:none}
#modal[data-k="pzf"] .pzTer,#modal[data-k="pzf"] .pzTn{position:absolute;top:6px;z-index:3;font-size:11.5px;color:#efe9ff;background:rgba(0,0,0,.45);padding:1px 8px;border-radius:8px}#modal[data-k="pzf"] .pzTer{left:6px;max-width:70%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#modal[data-k="pzf"] .pzTn{right:6px}
#modal[data-k="pzf"] .pzF{position:absolute;bottom:4px;width:96px;height:106px}#modal[data-k="pzf"] .pzF canvas{width:100%;height:100%;image-rendering:pixelated}#modal[data-k="pzf"] .pzFL{left:16%}#modal[data-k="pzf"] .pzFR{right:16%}#modal[data-k="pzf"] .pzFR canvas{transform:scaleX(-1)}
#modal[data-k="pzf"] .pzAc{position:absolute;left:50%;top:-6px;transform:translate(-50%,6px) scale(.6);opacity:0;font-style:normal;font-size:22px;background:rgba(0,0,0,.55);border-radius:10px;padding:0 6px;white-space:nowrap}#modal[data-k="pzf"] .pzAc.on{opacity:1;transform:translate(-50%,0) scale(1);transition:transform 160ms var(--tx-ez,ease),opacity 120ms}
#modal[data-k="pzf"] .pzDm{position:absolute;left:50%;top:30%;transform:translateX(-50%);opacity:0;font-style:normal;font-weight:900;font-size:22px;color:#ff6a5a;text-shadow:0 2px 0 #000}#modal[data-k="pzf"] .pzDm.cr{color:#ffd23a;font-size:28px}
#modal[data-k="pzf"] .pzDm.on{animation:pzDmU 900ms var(--tx-ez,ease) both}@keyframes pzDmU{0%{opacity:0;transform:translate(-50%,6px) scale(.7)}15%{opacity:1;transform:translate(-50%,0) scale(1.15)}100%{opacity:0;transform:translate(-50%,-34px) scale(1)}}
#modal[data-k="pzf"] .pzFL.ca{animation:pzLA 420ms var(--tx-ez,ease)}#modal[data-k="pzf"] .pzFR.ca{animation:pzRA 420ms var(--tx-ez,ease)}@keyframes pzLA{40%{transform:translateX(46px)}100%{transform:none}}@keyframes pzRA{40%{transform:translateX(-46px)}100%{transform:none}}
#modal[data-k="pzf"] .pzF.cd{animation:pzBl 420ms var(--tx-ez,ease)}@keyframes pzBl{30%{transform:scale(.92);filter:drop-shadow(0 0 8px #8fb4ff)}100%{transform:none}}
#modal[data-k="pzf"] .pzFL.ct{animation:pzTL 420ms var(--tx-ez,ease)}#modal[data-k="pzf"] .pzFR.ct{animation:pzTR 420ms var(--tx-ez,ease)}@keyframes pzTL{35%{transform:translate(18px,-26px);opacity:.55}100%{transform:none;opacity:1}}@keyframes pzTR{35%{transform:translate(-18px,-26px);opacity:.55}100%{transform:none;opacity:1}}
#modal[data-k="pzf"] .pzF.ch{animation:pzHt 360ms linear}@keyframes pzHt{0%,100%{transform:none;filter:none}20%{transform:translateX(-6px);filter:brightness(2) sepia(1) hue-rotate(-40deg)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}}
#modal[data-k="pzf"] .pzF.ko{transform:translateY(18px) rotate(-80deg);opacity:.55;transition:transform 520ms var(--tx-ez,ease),opacity 520ms}#modal[data-k="pzf"] .pzFR.ko{transform:translateY(18px) rotate(80deg)}
#modal[data-k="pzf"] .pzF.ko .pzAc,#modal[data-k="pzf"] .pzF.ko .pzDm{opacity:0!important}
#modal[data-k="pzf"] .pzSt.shk{animation:pzSk 260ms linear}@keyframes pzSk{25%{transform:translate(3px,-2px)}50%{transform:translate(-3px,2px)}75%{transform:translate(2px,1px)}}
#modal[data-k="pzf"] .pzCd{position:absolute;inset:0;display:grid;place-items:center;font-size:56px;font-weight:900;color:#ffd88a;text-shadow:0 4px 0 #000;opacity:0;pointer-events:none;z-index:4}#modal[data-k="pzf"] .pzCd.on{animation:pzCdP 230ms var(--tx-ez,ease) both}@keyframes pzCdP{0%{opacity:0;transform:scale(1.6)}50%{opacity:1;transform:scale(1)}100%{opacity:.9}}
#modal[data-k="pzf"] .pzFl b.g{color:#9ff0a8}#modal[data-k="pzf"] .pzFl b.r{color:#ff9a8a}#modal[data-k="pzf"] .pzFs{grid-template-columns:repeat(4,minmax(0,1fr))!important}#modal[data-k="pzf"] .pzFs button.ult{border-color:#ff6a3a;background:#3a1a14;animation:pzUl 1.2s ease-in-out infinite alternate}@keyframes pzUl{to{box-shadow:0 0 12px rgba(255,106,58,.6)}}
#modal[data-k="pzf"] .pzHp i{transition:width 420ms var(--tx-ez,ease)}
@media (prefers-reduced-motion:reduce){#modal[data-k="pzf"] *{animation:none!important;transition:none!important}}
.pzSpec{display:block;margin-top:6px;min-height:34px;padding:0 12px;border-radius:10px;border:1px solid #6a5aa8;background:#2c2550;color:#ffd88a;font:inherit;font-weight:700}
#modal[data-k="pzf"] .pzFv{display:grid;grid-template-columns:1fr auto 1fr;gap:6px;align-items:center;margin:8px 0}
#modal[data-k="pzf"] .pzFk{border:1px solid #3a3456;border-radius:14px;padding:8px;min-width:0}#modal[data-k="pzf"] .pzFk.me{border-color:#6a5aa8;background:rgba(106,90,168,.12)}
#modal[data-k="pzf"] .pzFk b{display:block;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#modal[data-k="pzf"] .pzFk small{display:block;color:#a8a0bc;font-size:11.5px;line-height:1.35}
#modal[data-k="pzf"] .pzHp{position:relative;height:14px;border-radius:7px;background:#2a2544;overflow:hidden;margin-top:6px}#modal[data-k="pzf"] .pzHp i{display:block;height:100%;background:linear-gradient(90deg,#d0443a,#f07a5a);transition:width var(--tx-m,200ms) var(--tx-ez,ease)}
#modal[data-k="pzf"] .pzHp span{position:absolute;inset:0;font-size:10.5px;line-height:14px;text-align:center;color:#fff}
#modal[data-k="pzf"] .pzVs{text-align:center;font-weight:900;color:#ff8a6a}#modal[data-k="pzf"] .pzVs small{display:block;font-size:11px;color:#a8a0bc;font-weight:400}
#modal[data-k="pzf"] .pzFl{border:1px solid rgba(240,197,108,.3);background:rgba(240,197,108,.06);border-radius:12px;padding:8px 10px;font-size:13.5px;line-height:1.5;margin:6px 0}
#modal[data-k="pzf"] .pzFs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:8px 0}#modal[data-k="pzf"] .pzFs button{min-height:58px;border-radius:12px;border:1px solid #3a3456;background:#1a1630;color:#efe9ff;font:inherit;font-size:11px;padding:4px}
#modal[data-k="pzf"] .pzFs button b{display:block;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#modal[data-k="pzf"] .pzFs button small{color:#a8a0bc}#modal[data-k="pzf"] .pzFs button.on{border-color:#f0c56c;background:#3a3020}#modal[data-k="pzf"] .pzFs button[disabled]{opacity:.4}
#modal[data-k="pzf"] .pzFa{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}#modal[data-k="pzf"] .pzFa button{min-height:72px;border-radius:14px;border:1px solid #0d0b08;background:linear-gradient(180deg,#f0c56c,#d39a3c);color:#1a1408;font:inherit}
#modal[data-k="pzf"] .pzFa button b{display:block;font-size:15px}#modal[data-k="pzf"] .pzFa button small{font-size:11px}#modal[data-k="pzf"] .pzFa button[disabled]{opacity:.5}
#modal[data-k="pzf"] .pzFw{text-align:center;color:#b9b0d6;font-size:12.5px;margin-top:8px}#modal[data-k="pzf"] .pzFe{text-align:center;font-size:26px;font-weight:900;color:#ffd88a;margin:10px 0}
#modal[data-k="pzf"] .pzR2,#modal[data-k="pvp"] .pzR2{display:flex;gap:8px}#modal[data-k="pzf"] .pzR2 .pzBtn,#modal[data-k="pvp"] .pzR2 .pzBtn{flex:1}
#modal[data-k="pzf"] .pzBtn{min-height:44px;padding:0 12px;border-radius:12px;border:1px solid #6a5aa8;background:#2c2550;color:#ffd88a;font:inherit;font-weight:700}
#pzOnl{display:block;width:100%;min-height:46px;margin:4px 0 8px;border-radius:14px;border:1px solid #6a5aa8;background:linear-gradient(90deg,#2c2550,#1d1838);color:#ffd88a;font:inherit;font-weight:800;text-align:left;padding:8px 12px}#pzOnl small{display:block;color:#b9b0d6;font-weight:400;font-size:12px}
`;D.head.appendChild(css);
const BAR=D.createElement('div');BAR.id='pzBar';BAR.hidden=true;BAR.setAttribute('role','status');D.body.appendChild(BAR);
let SK=0;const NOW=()=>Date.now()+SK;
const mmss=ms=>{ms=Math.max(0,ms);const s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
let barKey='';
function bar(){let h='';const d=ST.d,iv=ST.inv,t=ST.t;
 if(iv&&iv.m==='life'&&!(d&&d.st==='play')){const k=iv.k||{},al=alive();h=`<button class="pzX" aria-label="ปิด" data-pz="ivno">✕</button><b>🩸 ${E(iv.an)} ท้าศึกชะตา${iv.stk?' แบบเดิมพัน!':'!'}</b><small>${WI[k.w]||''} ${E(k.r||'')} อายุ ${k.age} · ${E(k.art)} · ${E(k.item)} · ${E(k.trait)}${iv.stk?' · เดิมพัน: ผู้แพ้เสียชื่อเสียง 5% ผู้ชนะได้ของที่ระลึก':''} · ตอบภายใน <span data-cd="${(iv.t||NOW())+45000}">0:45</span></small>${al?`<div class="pzR"><button data-pz="ivno">ไม่รับ</button>${iv.stk?'<button data-pz="ivok0">รับ ไม่เดิมพัน</button>':''}<button class="go" data-pz="ivok">🩸 รับศึก</button></div>`:'<small>ต้องอยู่ในชีวิตที่เล่นอยู่ถึงรับศึกชะตาได้</small><div class="pzR"><button data-pz="ivno">ไม่รับ</button></div>'}`}
 else if(iv&&!(d&&d.st==='play')){const M=MODE[iv.m]||MODE.q,L=AL(iv.lg);h=`<button class="pzX" aria-label="ปิด" data-pz="ivno">✕</button><b>${M[0]} ${E(iv.an)}</b>${L&&iv.lg?` ${L[0]}`:''} ท้าคุณ${M[1]}!<small>${M[2]} · ฝีมือมินิเกมล้วน ไม่ขึ้นกับพลังตัวละคร · ตอบภายใน <span data-cd="${(iv.t||Date.now())+45000}">0:45</span></small><div class="pzR"><button data-pz="ivno">ไม่รับ</button><button class="go" data-pz="ivok">⚔️ รับคำท้า</button></div>`}
 else if(d&&d.st==='wait'&&d.me==='a')h=`<b>⚔️ รอ ${E(d.on)} ตอบรับ…</b><small>${(MODE[d.m]||MODE.q)[1]} · หมดเวลาใน <span data-cd="${d.t+45000}">0:45</span></small><div class="pzR"><button data-pz="dcan">ยกเลิกคำท้า</button></div>`;
 else if(d&&d.st==='play'&&d.m==='life')h=`<b>🩸 ศึกชะตากับ ${E(d.on)} · ตาที่ ${d.ft+1}/6</b><small>${d.mine?'รออีกฝ่ายเลือกท่า…':'ถึงตาคุณเลือกท่า'} · <span data-cd="${d.fdl}">…</span></small><div class="pzR"><button class="go" data-pz="fopen">⚔️ กลับเข้าศึก</button></div>`;
 else if(Q.on&&!d)h=`<b>🔎 กำลังหาผู้ท้าชิงจากต่างภพ…</b><small>ถ้ามีใครเข้าคิวจะเริ่มศึกชะตาทันที · หมดเวลาใน <span data-cd="${Q.t+90000}">1:30</span></small><div class="pzR"><button data-pz="qx">ยกเลิก</button></div>`;
 else if(INV&&!d)h=`<button class="pzX" aria-label="ปิด" data-pz="invx">✕</button><b>👤 ผู้ท้าชิงจากต่างภพกำลังรอคู่ศึก!</b><small>ร่องรอยปราณแปลกหน้าปรากฏในภพของคุณ · เอาตัวละครชีวิตนี้ออกไปพบ ศึก 6 ตา ผลลงบันทึกชีวิตจริง</small><div class="pzR"><button data-pz="invx">ไม่สนใจ</button><button class="go" data-pz="invgo">⚔️ ออกไปพบ</button></div>`;
 else if(d&&d.st==='play'){const sc=`${d.wa}–${d.wb}`,me=d.me==='a'?d.wa:d.wb,op=d.me==='a'?d.wb:d.wa;
  if(!d.mine)h=`<b>⚔️ ดวลกับ ${E(d.on)} · ยกที่ ${d.i+1}</b> <small>คุณ ${me} – ${op} ${E(d.on)} · เกม: ${E(gName(d.g))}${d.dl?` · ต้องเล่นภายใน <span data-cd="${d.dl}">…</span>`:''}</small><div class="pzR"><button data-pz="dff">ยอมแพ้</button><button class="go" data-pz="dgo">▶ เริ่มยกนี้</button></div>`;
  else h=`<b>⏳ รอ ${E(d.on)} เล่นยกที่ ${d.i+1}</b><small>คุณ ${me} – ${op} · ${d.dl?`ถ้าไม่เล่นภายใน <span data-cd="${d.dl}">…</span> อีกฝ่ายแพ้ยกนี้`:'อีกฝ่ายยังไม่กดเริ่ม'}</small>`}
 else if(t&&t.st==='run'&&t.my&&!t.my.bye&&t.R&&!tDone(t)&&NOW()<t.R.t0+t.R.dur)h=tCard(t);
 else if(d&&d.st==='end'&&d.m==='life'){const win=d.w===d.me;h=`<button class="pzX" aria-label="ปิด" data-pz="dok">✕</button><b>${win?'🏆 ชนะศึกชะตา':'🩸 แพ้ศึกชะตา'} · ${E(d.on)}</b><small>${win?'ผลลงบันทึกชีวิตแล้ว: ชื่อเสียงเพิ่ม':'ได้แผลศึก · ครั้งหน้าเจอคนนี้ได้แรงแค้น'}${d.stk?' (เดิมพัน)':''}</small><div class="pzR"><button data-pz="dok">ปิด</button><button data-pz="share">📤 แชร์ผลศึก</button></div>`;fFx(d)}
 else if(d&&d.st==='end'){const win=d.w===d.me,me=d.me==='a'?d.wa:d.wb,op=d.me==='a'?d.wb:d.wa;h=`<button class="pzX" aria-label="ปิด" data-pz="dok">✕</button><b>${win?'🏆 ชนะ':'💢 แพ้ให้'} ${E(d.on)} ${me}–${op}</b><small>${d.r.map((x,i)=>`ยก ${i+1} ${E(gName(x.g))}: ${d.me==='a'?x.sa:x.sb}% vs ${d.me==='a'?x.sb:x.sa}%`).join(' · ')||'อีกฝ่ายยอมแพ้'}</small><div class="pzR"><button data-pz="dok">ปิด</button><button data-pz="hub">ลานรวมพล</button></div>`}
 else if(d&&(d.st==='no'||d.st==='void'))h=`<button class="pzX" aria-label="ปิด" data-pz="dok">✕</button><b>${d.st==='no'?`🙅 ${E(d.on)} ไม่รับคำท้า`:'⌛ คำท้าหมดเวลา'}</b><small>ลองท้าคนอื่นในลานรวมพลได้</small><div class="pzR"><button data-pz="dok">ปิด</button></div>`;
 else if(t&&t.st==='run'&&t.my&&!t.my.bye&&t.R){const done=tDone(t);
  if(!done)h=tCard(t);
  else h=`<button class="pzX" aria-label="ปิด" data-pz="tx">✕</button><b>🏟️ ส่งคะแนนแล้ว · รอผลรอบนี้</b><small>ประกาศผลใน <span data-cd="${t.R.t0+t.R.dur+15000}">…</span></small>`}
 const k=h;if(k!==barKey){barKey=k;BAR.innerHTML=h;BAR.hidden=!h||(tHide&&!(d||iv))}cd()}
let tHide=0;
function tCard(t){const left=t.R.t0+t.R.dur-NOW();return `<b>🏟️ ประลองใหญ่ · เจอ ${E(t.my.on)}</b><small>${E(t.ru.n)} · ${t.R.ng>1?t.R.ng+' เกมรวมคะแนน':'1 เกม'}${t.R.at>1?' · เล่นได้ '+t.R.at+' ครั้ง':''} · เหลือ <span data-cd="${t.R.t0+t.R.dur}">${mmss(left)}</span></small><div class="pzR"><button data-pz="hubt">ดูสาย</button><button class="go" data-pz="tgo">▶ เล่นรอบนี้</button></div>`}
function cd(){D.querySelectorAll('#pzBar [data-cd],#modal [data-cd]').forEach(e=>{const v=mmss(+e.dataset.cd-NOW());if(e.textContent!==v)e.textContent=v})}
setInterval(()=>{if(!BAR.hidden||D.getElementById('modal').dataset.k==='pzf')cd()},1000);
BAR.addEventListener('click',async e=>{const b=e.target.closest('[data-pz]');if(!b)return;const k=b.dataset.pz;
 if(k==='ivok'&&ST.inv&&ST.inv.m==='life'||k==='ivok0'){const iv=ST.inv;if(!iv)return;const kk=kSnap(iv.an);if(!kk){tst('ต้องอยู่ในชีวิตที่เล่นอยู่');return}ST.inv=null;bar();try{const j=await api('pzac',{cid:iv.cid,ok:1,k:kk,...(k==='ivok0'?{stk:0}:{})});if(j&&j.d){ST.d=j.d;fStart(j.d)}else tst(j&&j.err==='late'?'คำท้าหมดเวลาแล้ว':'คำท้านี้ไม่อยู่แล้ว')}catch(x){tst('เชื่อมต่อไม่ได้')}bar();return}
 if(k==='fopen'){FS.closed='';fOpen();return}
 if(k==='qx'){Q.on=0;try{await api('pzqx',{})}catch(x){}bar();return}
 if(k==='invx'){INV=0;bar();return}
 if(k==='invgo'){INV=0;qJoin();return}
 if(k==='share'){shareCard(ST.d);return}
 if(k==='ivok'||k==='ivno'){const iv=ST.inv;if(!iv)return;ST.inv=null;bar();try{const j=await api('pzac',{cid:iv.cid,ok:k==='ivok'?1:0});if(j&&j.d)ST.d=j.d;else if(j&&j.err)tst(j.err==='late'?'คำท้าหมดเวลาแล้ว':'คำท้านี้ไม่อยู่แล้ว')}catch(x){tst('เชื่อมต่อไม่ได้')}bar();if(k==='ivok'&&ST.d&&ST.d.st==='play')dGo();return}
 if(k==='dcan'||k==='dff'){if(k==='dff'&&!confirm2('ยอมแพ้ดวลนี้?'))return;try{const j=await api('pzcancel',{cid:ST.d&&ST.d.cid});ST.d=j&&j.d||null}catch(x){}bar();return}
 if(k==='dok'){dismiss=ST.d?ST.d.cid:'';LSS('murim_pzDis',dismiss);ST.d=null;bar();return}
 if(k==='dgo'){dGo();return}
 if(k==='tgo'){tGo();return}
 if(k==='tx'){tHide=1;BAR.hidden=true;return}
 if(k==='hub'){dismiss=ST.d?ST.d.cid:'';ST.d=null;bar();open('duel');return}
 if(k==='hubt'){open('tour');return}});
function confirm2(q){try{return window.confirm(q)}catch(e){return true}}
const pauseGame=()=>{try{if(typeof S!=='undefined'&&S&&S.alive&&!S.paused){S.paused=true;try{render()}catch(e){}}}catch(e){}};

// ---- เล่นยกดวล ----
async function dGo(){if(playing)return;const d=ST.d;if(!d||d.st!=='play'||d.mine)return;try{if(window._mgBusy&&window._mgBusy())return}catch(e){}
 playing=1;pauseGame();let j=null;try{j=await api('pzbeg',{cid:d.cid})}catch(e){}
 if(!j||!j.ok||!j.g){playing=0;if(j&&j.d){ST.d=j.d;bar()}else tst('เริ่มยกไม่ได้ ลองอีกครั้ง');return}
 const g=j.g,i=j.i;if(!GG(g)){playing=0;tst('เกมยังโหลดไม่เสร็จ ลองอีกครั้ง');return}
 const ok=window.mg2Play(g,{daily:1,title:`⚔️ ดวลกับ ${d.on} · ยกที่ ${i+1}`,sub:(GG(g).how||'')+(d.m==='hid'?' · 🎲 เกมลับ':'')},async(sc,skip)=>{let r=null;for(let t=0;t<3&&!r;t++){try{r=await api('pzsc',{cid:d.cid,i,s:skip?0:sc})}catch(e){await new Promise(z=>setTimeout(z,800))}}playing=0;if(r&&r.d){ST.d=r.d;if(r.err==='fast')tst('ยกนี้จบเร็วเกินไป ไม่นับคะแนน')}bar();poll(1)});
 if(!ok){playing=0;tst('เปิดเกมไม่สำเร็จ')}}
// ---- เล่นรอบประลองใหญ่ (หลายเกม/หลายครั้งตามกติกา) ----
const tKey=t=>'pzT:'+t.d+':'+t.r;
function tDone(t){try{const P=JSON.parse(sessionStorage.getItem(tKey(t))||'{}'),n=t.R.ng,at=t.R.at;for(let k=0;k<n;k++)if((P[k]||0)<at)return false;return true}catch(e){return false}}
function tMark(t,k){try{const P=JSON.parse(sessionStorage.getItem(tKey(t))||'{}');P[k]=(P[k]||0)+1;sessionStorage.setItem(tKey(t),JSON.stringify(P))}catch(e){}}
async function tGo(){if(playing)return;const t=ST.t;if(!t||!t.my||t.my.bye||!t.R)return;try{if(window._mgBusy&&window._mgBusy())return}catch(e){}
 let k=0;try{const P=JSON.parse(sessionStorage.getItem(tKey(t))||'{}');while(k<t.R.ng&&(P[k]||0)>=t.R.at)k++}catch(e){}if(k>=t.R.ng){bar();return}
 playing=1;pauseGame();let j=null;try{j=await api('pztbeg',{k})}catch(e){}
 if(!j||!j.ok){playing=0;if(j&&j.err==='tries'){tMark(t,k);bar();return}tst(j&&j.err==='late'?'รอบนี้หมดเวลาแล้ว':'เริ่มไม่ได้ ลองอีกครั้ง');return}
 const g=j.g;tMark(t,k);if(!GG(g)){playing=0;tst('เกมยังโหลดไม่เสร็จ');return}
 const ok=window.mg2Play(g,{daily:1,title:`🏟️ ประลองใหญ่ · เจอ ${t.my.on}`,sub:(GG(g).how||'')+(t.R.ng>1?` · เกม ${k+1}/${t.R.ng}`:'')+(t.R.at>1?` · ครั้งที่ ${t.R.at-j.left}/${t.R.at}`:'')},async(sc,skip)=>{let r=null;for(let q=0;q<3&&!r;q++){try{r=await api('pztsc',{k,s:skip?0:sc})}catch(e){await new Promise(z=>setTimeout(z,800))}}playing=0;
  if(r&&r.ok)tst(`🏟️ ส่งคะแนน ${r.s}% แล้ว`);else if(r&&r.err==='fast')tst('จบเร็วเกินไป ไม่นับคะแนน');bar();if(!tDone(t))setTimeout(bar,200)});
 if(!ok){playing=0;tst('เปิดเกมไม่สำเร็จ')}}


// ============ 🩸 ศึกชะตา: ตัวละครในชีวิตนี้ · หน้าจอสู้ผลัดตา · คิวหาคู่ · ผลลงชีวิต ============
const alive=()=>{try{return typeof S!=='undefined'&&S&&S.alive}catch(e){return false}};
function kSnap(opName,force){if(!force&&!alive())return null;try{const w=wNow()||'murim',T=WT[w]||WT.murim;let ri=0,max=12,pl=-1,r='',arts=[],lk=null;
  try{ri=realmIdx()}catch(e){}try{const N=rlmNames(S.xt?'g':S.xian?'x':S.beastMode&&!S.beastMode.human?'b':'');if(N&&N.length>1){max=N.length-1;r=N[Math.min(ri,max)]||''}}catch(e){}try{if(!r)max=Math.max(1,(REALMS||[]).length-1)}catch(e){}
  try{const L=realmLabel();if(L&&L.base)r=String(L.base).replace(/<[^>]+>/g,'').slice(0,24)}catch(e){}try{pl=postLv()}catch(e){}
  try{const a=arSnap();if(!r)r=a.r||'';arts=a.arts||[];lk=a.look||null}catch(e){}
  try{if(T[2]==='m'||T[2]==='f'){const RN=(REALMS||[]).map(x=>x.n);if(!r||RN.includes(r))r=`ระดับ ${ri+1}`}}catch(e){}
  const tier=Math.min(10,Math.max(0,Math.min(8,Math.round(ri/max*8)))+(pl>=9?1:0)+(pl>=27?1:0));
  const it=(()=>{try{const e=S.eq&&Object.values(S.eq).find(x=>x&&x.n);if(e)return e.n}catch(x){}return T[4]})();
  const rv=!!(opName&&S.pzRev&&S.pzRev[opName]);
  return{n:nm(),w,age:Math.round(S.age||0),tier,r,art:arts[0]||T[3],item:it,trait:(S.talent&&S.talent.n)||'ใจเด็ด',rv:rv?1:0,...(lk?{lk}:{})}}catch(e){return null}}
const ACT={atk:['🗡️','โจมตี','ชนะลูกเล่น'],def:['🛡️','ป้องกัน','ชนะโจมตี'],trick:['🌀','ลูกเล่น','ชนะป้องกัน']};
const SPN={art:['📜','วิชา','ไม่แพ้ ×1.8'],item:['🧪','ของ','ฟื้น 20'],trait:['✨','นิสัย','แพ้โดนครึ่ง+สวน'],ult:['💥','ไม้ตาย','เลือด≤30 · ×2.4']};
let FS={sp:'',key:'',seen:0,anim:0},Q={on:0,t:0},INV=0;
// ---- ตัวคำนวณ (สำเนาของ api/_pz.js fCalc · แก้ต้องแก้คู่กัน) ----
const FB={atk:'trick',trick:'def',def:'atk'};
function fCalc(x){const{pa,pb,sa,sb,ka,kb,ter}=x;const r=FB[pa]===pb?'a':FB[pb]===pa?'b':'t',mul=(p,q)=>Math.max(.8,Math.min(1.2,1+.04*((p.tier+(p.rv?1:0))-q.tier))),ma=mul(ka,kb),mb=mul(kb,ka);
 const tie=ter==='dark'?16:10,tb=a=>ter===a?1.25:1,rpn=(L,p)=>L.length>=2&&L[0]===p&&L[1]===p?.5:L.length&&L[L.length-1]===p?.75:1,ya=rpn(x.la||[],pa),yb=rpn(x.lb||[],pb);
 let toB=r==='a'?22*ma*tb(pa)*ya:r==='t'?tie*ma:0,toA=r==='b'?22*mb*tb(pb)*yb:r==='t'?tie*mb:0;
 if(sa==='art'){if(r!=='b')toB*=1.8;else toA+=5}if(sb==='art'){if(r!=='a')toA*=1.8;else toB+=5}
 if(sa==='ult'){if(r!=='b')toB*=2.4;else toA+=10}if(sb==='ult'){if(r!=='a')toA*=2.4;else toB+=10}
 if(sa==='trait'&&r==='b'){toA*=.5;toB+=8}if(sb==='trait'&&r==='a'){toB*=.5;toA+=8}
 return{r,da:Math.round(toA),db:Math.round(toB),ya:ya<1?ya:0,yb:yb<1?yb:0,cr:(sa==='ult'&&r==='a')||(sb==='ult'&&r==='b')?1:0}}
// ---- คำบรรยายตามโลก ----
function fFlav(L,d){if(!L)return'';const me=d.me,km=me==='a'?d.ka:d.kb,ko=me==='a'?d.kb:d.ka,m=me==='a';const pm=m?L.pa:L.pb,po=m?L.pb:L.pa,sm=m?L.sa:L.sb,so=m?L.sb:L.sa,dm=m?L.da:L.db,dp=m?L.db:L.da;
 const vm=VG(km.w),vo=VG(ko.w),win=L.r==='t'?'t':(L.r===me?'me':'op'),spec=d.spec;const you=spec?E(km.n):'คุณ';
 const line=(nm0,k,v,act,sp)=>sp==='ult'?`💥 ${nm0} <b>${v.ult} ${E(k.art)}!</b>`:sp==='art'?`📜 ${nm0} ปล่อย <b>${E(k.art)}</b>`:sp==='item'?`🧪 ${nm0} ใช้ ${E(k.item)} ฟื้นกำลัง แล้ว${rp(v[act])}`:sp==='trait'?`✨ ${nm0} ${rp(v[act])} ด้วยนิสัย${E(k.trait)}`:`${ACT[act][0]} ${nm0} ${rp(v[act])}`;
 let h=`${line(you,km,vm,pm,sm)}<br>${line(E(ko.n),ko,vo,po,so)}<br>`;
 if(win==='me')h+=`<b class="g">💢 ${you} ${vm.hit} −${dp}${L.cr?' · ฟาดแรง!':''}</b>`;else if(win==='op')h+=`<b class="r">💢 ${E(ko.n)} ${vo.hit} −${dm}${L.cr?' · ฟาดแรง!':''}</b>`;else h+=`<b>⚔️ ปะทะกันกลางอากาศ ทั้งคู่กระเด็น${dp||dm?` (${dp?E(ko.n)+' −'+dp:''}${dp&&dm?' · ':''}${dm?you+' −'+dm:''})`:''}</b>`;
 if(win==='me'&&dm)h+=` · ${you} −${dm}`;if(win==='op'&&dp)h+=` · ${E(ko.n)} −${dp}`;
 if((m?L.ya:L.yb))h+=`<br><small>📖 ${you}ใช้ท่าเดิมซ้ำ ถูกอ่านทาง แรงลดลง</small>`;if((m?L.yb:L.ya))h+=`<br><small>📖 ${E(ko.n)} ใช้ท่าเดิมซ้ำ ถูกอ่านทาง</small>`;
 if((m?L.ra:L.rb)&&!spec)h+=`<br><small>(คุณหมดเวลา ระบบสุ่มท่าให้)</small>`;return h}
// ---- หน้าศึก: เวทีพิกเซล + แถบเลือด + ท่า ----
function fHtml(d,ai){const me=d.me,km=me==='a'?d.ka:d.kb,ko=me==='a'?d.kb:d.ka,U=(d.fu||{})[me]||[],end=d.st!=='play',an=FS.anim;
 const L=(d.fl||[])[d.fl.length-1],P=an&&d.fl.length>1?d.fl[d.fl.length-2]:null,hm0=an?(P?(me==='a'?P.ha:P.hb):100):(me==='a'?d.ha:d.hb),ho0=an?(P?(me==='a'?P.hb:P.ha):100):(me==='a'?d.hb:d.ha),hmN=me==='a'?d.ha:d.hb;
 const grp=(WT[km.w]||WT.murim)[2],tn=terN(d,km.w),spec=d.spec;
 const hp=(k,v,mine)=>`<div class="pzFk${mine?' me':''}"><b>${WI[k.w]} ${E(k.n)}${mine&&!spec?' (คุณ)':''}</b><small>${E(WN(k.w))}${k.r?' · '+E(k.r):''} · อายุ ${k.age}${k.rv?' · 🔥แรงแค้น':''}</small><div class="pzHp" data-hp="${mine?'m':'o'}"><i style="width:${v}%"></i><span>${v}</span></div></div>`;
 return `<button class="xbtn" onclick="closeM()" aria-label="ย่อหน้าต่าง">✕</button><h3>🩸 ศึกชะตา${d.stk?' · เดิมพัน':''}${ai?' · หอวีรชน':''}${spec?' · 👁 ชมสด':''}</h3>
 <div class="pzSt g-${grp}" data-ter="${E(d.ter||'none')}"><span class="pzTer">${E(tn)}${TERD[d.ter]?' · '+TERD[d.ter]:''}</span><span class="pzTn">ตา ${Math.min(6,d.ft+(end?0:1))}/6</span>
  <div class="pzF pzFL"><canvas width="112" height="124" id="pzCA"></canvas><i class="pzAc" id="pzAA"></i><i class="pzDm" id="pzDA"></i></div>
  <div class="pzF pzFR"><canvas width="112" height="124" id="pzCB"></canvas><i class="pzAc" id="pzAB"></i><i class="pzDm" id="pzDB"></i></div>
  <div class="pzCd" id="pzCd" aria-hidden="true"></div></div>
 <div class="pzFv">${hp(km,hm0,1)}<div class="pzVs">VS</div>${hp(ko,ho0,0)}</div>
 <div class="pzFl" id="pzFl" aria-live="polite">${L?(an?'…':fFlav(L,d)):`🗡️ โจมตี ชนะ 🌀 ลูกเล่น · 🌀 ลูกเล่น ชนะ 🛡️ ป้องกัน · 🛡️ ป้องกัน ชนะ 🗡️ โจมตี<br><small>ใช้ท่าเดิมติดกันจะถูกอ่านทาง · สนามนี้: ${E(tn)}${TERD[d.ter]?' ('+TERD[d.ter]+')':''}</small>`}</div>
 ${end?`<div class="pzFe" id="pzFe" ${an?'hidden':''}>${spec?`🏆 ${E((d.w==='a'?d.ka:d.kb).n)} ชนะ!`:d.w===me?'🏆 ชนะ!':'🩸 แพ้…'}</div><div class="pzR2"><button class="pzBtn" data-pzf="close">ปิด</button>${spec?'':'<button class="pzBtn" data-pzf="share">📤 แชร์ผลศึก</button>'}</div>`:spec?`<div class="pzFw">👁 กำลังชมศึกสด · อัปเดตทุก 3 วิ</div>`:
 (d.mine?`<div class="pzFw">⏳ รอ ${E(ko.n)} เลือกท่า… <span data-cd="${d.fdl}">…</span></div>`:
 `<div class="pzFs" role="group" aria-label="เสริมท่า">${Object.entries(SPN).map(([k,v])=>{const dis=U.includes(k)||(k==='ult'&&hmN>30);return`<button type="button" data-pzf="sp" data-k="${k}" class="${FS.sp===k?'on':''}${k==='ult'&&!dis?' ult':''}" ${dis?'disabled':''} aria-pressed="${FS.sp===k}"><b>${v[0]} ${k==='art'?E(km.art):k==='item'?E(km.item):k==='trait'?E(km.trait):'ท่าไม้ตาย'}</b><small>${U.includes(k)?'ใช้แล้ว':k==='ult'&&hmN>30?'ปลดเมื่อเลือด ≤30':v[2]}</small></button>`}).join('')}</div>
 <div class="pzFa">${Object.entries(ACT).map(([k,v])=>`<button type="button" data-pzf="act" data-k="${k}"><b>${v[0]} ${v[1]}</b><small>${v[2]}</small></button>`).join('')}</div><div class="pzFw">${ai?'ศึกกับตำนาน ไม่จำกัดเวลา · อ่านทางให้ดี':`เหลือเวลา <span data-cd="${d.fdl}">…</span> · ไม่เลือก = สุ่มท่าให้`}</div>`)}`}
let FAI=null,SPEC=null; // หอวีรชน: ศึกกับตำนาน (คำนวณฝั่งเกม) · SPEC: ชมศึกของคนอื่น
const curD=()=>FAI?FAI.d:SPEC?SPEC.d:ST.d;
function drawF(d){try{const me=d.me,km=me==='a'?d.ka:d.kb,ko=me==='a'?d.kb:d.ka;if(typeof arDraw==='function'){arDraw('pzCA',km.lk||(d.spec?null:meLook()));arDraw('pzCB',ko.lk||null);['pzCA','pzCB'].forEach(cut)}}catch(e){}}
// พื้นหลังของรูปตัวละคร (สีมุมซ้ายบน) → โปร่งใส ให้ยืนบนเวทีได้
function cut(id){try{const c=D.getElementById(id),g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);const im=g.getImageData(0,0,c.width,c.height),a=im.data,W=c.width,H=c.height,K=[0,(H-1)*W*4,(W-1)*4,((H-1)*W+W-1)*4].map(o=>[a[o],a[o+1],a[o+2]]);for(let i=0;i<a.length;i+=4){if(K.some(k=>Math.abs(a[i]-k[0])+Math.abs(a[i+1]-k[1])+Math.abs(a[i+2]-k[2])<24))a[i+3]=0}g.putImageData(im,0,0)}catch(e){}}
function fOpen(){const d=curD();if(!d||d.m!=='life')return;FS.key='';FS.seen=(d.fl||[]).length;fPaint(d,1)}
function fPaint(d,force){const M=D.getElementById('modal');const n=(d.fl||[]).length,k=JSON.stringify([d.st,d.ft,d.mine,d.ha,d.hb,FS.sp,(d.fu||{})[d.me],n]);if(!force&&(M.dataset.k!=='pzf'||FS.key===k))return;if(FS.anim&&!force)return;
 const fresh=n>FS.seen&&M.dataset.k==='pzf';FS.key=k;FS.anim=fresh?1:0;modal(fHtml(d,!!FAI),'pzf');drawF(d);cd();if(fresh){FS.seen=n;fAnim(d)}else FS.seen=n}
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const snd=k=>{try{sfx(k)}catch(e){}};const buzz=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
// เผยท่าแบบลุ้น: 3·2·1 → ป้ายท่าเหนือหัว → พุ่ง/กัน/หลบ → เลขดาเมจ + จอสั่น → แถบเลือด → คำบรรยาย · ตาปิดฉากช้าลง
function fAnim(d){const L=d.fl[d.fl.length-1],me=d.me,m=me==='a',last=d.st!=='play',sl=last?1.6:1,Q0=id=>D.getElementById(id);const st=D.querySelector('#modal .pzSt');if(!st||!L){FS.anim=0;return}
 const done=()=>{FS.anim=0;const f=Q0('pzFl');if(f)f.innerHTML=fFlav(L,d);const e=Q0('pzFe');if(e)e.hidden=false;FS.key='';if(last){snd(d.w===me||d.spec?'realm':'bad');buzz(d.w===me?[40,40,120]:200)}};
 if(RM()){const hm=Q0('modal').querySelectorAll('.pzHp');hm.forEach(h=>{const v=h.dataset.hp==='m'?(m?L.ha:L.hb):(m?L.hb:L.ha);h.querySelector('i').style.width=v+'%';h.querySelector('span').textContent=v});done();return}
 const cdv=Q0('pzCd');let k=3;const tick=()=>{if(!cdv)return;cdv.textContent=k?k:'⚔️';cdv.className='pzCd on';snd('click');if(k-->0)setTimeout(tick,230*sl);else setTimeout(reveal,260*sl)};tick();
 function reveal(){if(cdv)cdv.className='pzCd';const pm=m?L.pa:L.pb,po=m?L.pb:L.pa,AA=Q0('pzAA'),AB=Q0('pzAB');if(AA){AA.textContent=ACT[pm][0]+((m?L.sa:L.sb)==='ult'?'💥':(m?L.sa:L.sb)?SPN[(m?L.sa:L.sb)][0]:'');AA.className='pzAc on'}if(AB){AB.textContent=ACT[po][0]+((m?L.sb:L.sa)==='ult'?'💥':(m?L.sb:L.sa)?SPN[(m?L.sb:L.sa)][0]:'');AB.className='pzAc on'}
  const FL=st.querySelector('.pzFL'),FR=st.querySelector('.pzFR'),wm=L.r==='t'?'t':(L.r===me?'m':'o');
  const cls=(el,c)=>{if(el){el.classList.remove('ca','cd','ct','ch','ko');void el.offsetWidth;el.classList.add(c)}},ac={atk:'ca',def:'cd',trick:'ct'};
  cls(FL,ac[pm]);cls(FR,ac[po]);
  setTimeout(()=>{const dm=m?L.da:L.db,dp=m?L.db:L.da;if(dp){cls(FR,'ch');const e=Q0('pzDB');if(e){e.textContent='−'+dp;e.className='pzDm on'+(L.cr?' cr':'')}}if(dm){cls(FL,'ch');const e=Q0('pzDA');if(e){e.textContent='−'+dm;e.className='pzDm on'+(L.cr?' cr':'')}}
   if(dm||dp){st.classList.remove('shk');void st.offsetWidth;st.classList.add('shk');snd(L.r==='t'?'block':'hit');buzz(L.cr?[30,30,90]:40)}else snd('block');
   const hm=Q0('modal').querySelectorAll('.pzHp');hm.forEach(h=>{const v=h.dataset.hp==='m'?(m?L.ha:L.hb):(m?L.hb:L.ha);h.querySelector('i').style.width=v+'%';h.querySelector('span').textContent=v});
   if(last){const lo=d.w===me?FR:FL;if(d.spec)(d.w==='a'?FR:FL).classList.add('ko');else setTimeout(()=>lo&&lo.classList.add('ko'),200*sl)}
   setTimeout(done,520*sl)},340*sl)}}
function fStart(d){FS={sp:'',key:'',seen:0,anim:0};pauseGame();try{if(typeof S!=='undefined'&&S)S.pzFd=d.cid}catch(e){}fPaint(d,1);poll(1)}
function fUpd(){const d=ST.d;if(!d||d.m!=='life'||FAI||SPEC)return;const M=D.getElementById('modal');const mo=D.getElementById('mask')&&D.getElementById('mask').classList.contains('on');if(d.st==='play'&&(M.dataset.k!=='pzf'||!mo)&&FS.closed!==d.cid&&!(window._mgBusy&&window._mgBusy())){FS.auto=d.cid;try{if(M.dataset.k==='choice'&&mo&&typeof minChoice==='function')minChoice()}catch(e){}try{if(typeof S!=='undefined'&&S&&!S.pzFd)S.pzFd=d.cid}catch(e){}pauseGame();FS.seen=(d.fl||[]).length;fPaint(d,1);return}if(M.dataset.k==='pzf')fPaint(d)}
// ผลลงชีวิต (ครั้งเดียวต่อศึก · เฉพาะชีวิตที่เริ่มศึก)
function fFx(d){try{if(!d||d.m!=='life'||d.st!=='end'||!alive()||d.spec)return;const done=LG('murim_pzFx',[])||[];if(done.includes(d.cid))return;if(S.pzFd&&S.pzFd!==d.cid)return;done.push(d.cid);LSS('murim_pzFx',done.slice(-40));
 const win=d.w===d.me,ko=d.me==='a'?d.kb:d.ka,f0=Math.abs(+S.fame||0),F=x=>typeof fmt==='function'?fmt(x):x,wo=WN(ko.w);
 if(win){let x=Math.max(5,Math.round(f0*.03));if(d.stk)x*=2;S.fame=(+S.fame||0)+x;log(`⚔️ ศึกชะตา: ล้ม ${ko.n}${wo?' ผู้มาจาก'+wo:''} · ชื่อเสียง +${F(x)}`,'epic');
  if(d.stk){S.pzKeep=(S.pzKeep||[]).concat([ko.item]).slice(-10);log(`🎁 ได้ "${ko.item}" ของ ${ko.n} มาเป็นของที่ระลึกจากศึกเดิมพัน`,'epic')}
  if(S.pzRev&&S.pzRev[ko.n]){delete S.pzRev[ko.n];log(`🔥 ชำระแค้น ${ko.n} สำเร็จ`,'epic')}}
 else{const hl=Math.max(1,Math.round((+S.maxHp||100)*.1));S.hp=Math.max(1,(+S.hp||1)-hl);S.pzRev=S.pzRev||{};S.pzRev[ko.n]=1;log(`🩸 ศึกชะตา: พ่ายให้ ${ko.n}${wo?' จาก'+wo:''} ได้แผลศึก (ชีวิต −${hl}) · ครั้งหน้าเจอกันจะมีแรงแค้น`);
  if(d.stk&&f0>=20){const x=Math.round(f0*.05);S.fame=(+S.fame||0)-x;log(`💸 เสียเดิมพัน ชื่อเสียง −${F(x)}`)}}
 S.pzFd=null;try{render()}catch(e){}}catch(e){}}
async function fSend(act){if(FAI){aiTurn(act);return}const d=ST.d;if(!d||d.st!=='play'||d.mine)return;const sp=FS.sp;FS.sp='';try{const j=await api('pzfp',{cid:d.cid,t:d.ft,act,sp});if(j&&j.d){ST.d=j.d;fPaint(j.d,1);bar()}}catch(e){tst('ส่งท่าไม่สำเร็จ ลองอีกครั้ง')}poll(1)}
// ---- หอวีรชน: ศึกกับตำนาน (AI ฝั่งเกม · กติกาเดียวกับเซิร์ฟเวอร์) ----
function fTurnL(d,pa,pb,sa,sb){const U=d.fu,ok=(s0,u,hp)=>s0&&!u.includes(s0)&&(s0!=='ult'||hp<=30)?s0:'';sa=ok(sa,U.a,d.ha);sb=ok(sb,U.b,d.hb);if(sa)U.a.push(sa);if(sb)U.b.push(sb);
 if(sa==='item')d.ha=Math.min(100,d.ha+20);if(sb==='item')d.hb=Math.min(100,d.hb+20);const o=fCalc({pa,pb,sa,sb,ka:d.ka,kb:d.kb,ter:d.ter,la:d.la,lb:d.lb});
 d.ha=Math.max(0,d.ha-o.da);d.hb=Math.max(0,d.hb-o.db);d.la=d.la.concat([pa]).slice(-2);d.lb=d.lb.concat([pb]).slice(-2);d.fl.push({pa,pb,sa,sb,r:o.r,da:o.da,db:o.db,ha:d.ha,hb:d.hb,ya:o.ya,yb:o.yb,cr:o.cr});d.ft++;
 if(d.ha<=0||d.hb<=0||d.ft>=6){d.st='end';d.w=d.ha>d.hb?'a':'b'}}
// AI: ไม่ใช้ท่าเดิมซ้ำบ่อย · เดาสวนท่าล่าสุดของเรา 35% · ใช้ของเมื่อเลือดน้อย · ไม้ตายเมื่อปลดได้
function aiPick(d){const last=d.fl[d.fl.length-1],R=Math.random();let a=R<.38?'atk':R<.69?'def':'trick';if(last&&Math.random()<.35)a={atk:'def',def:'trick',trick:'atk'}[last.pa];if(d.lb.length&&d.lb[d.lb.length-1]===a&&Math.random()<.6)a=FACT2.filter(x=>x!==a)[Math.floor(Math.random()*2)];
 const U=d.fu.b;let sp='';if(!U.includes('ult')&&d.hb<=30)sp='ult';else if(!U.includes('item')&&d.hb<55)sp='item';else if(!U.includes('art')&&Math.random()<.3)sp='art';else if(!U.includes('trait')&&Math.random()<.2)sp='trait';return[a,sp]}
const FACT2=['atk','def','trick'];
async function towerGo(){if(!alive()){tst('ต้องอยู่ในชีวิตที่เล่นอยู่ถึงไต่หอได้');return}const k=kSnap();let j=null;try{j=await api('pzhbeg',{})}catch(e){}
 if(!j||!j.ok){tst(j&&j.err==='tries'?'วันนี้ไต่หอครบ 5 ครั้งแล้ว':j&&j.err==='top'?'คุณอยู่ยอดหอแล้ว!':'เริ่มไม่ได้ ลองอีกครั้ง');return}
 const d={cid:'h'+j.tk,m:'life',st:'play',me:'a',on:j.def.n,ka:k,kb:j.def,ha:100,hb:100,ft:0,fl:[],fu:{a:[],b:[]},la:[],lb:[],ter:TERK[(j.seed>>>3)%TERK.length],stk:0,mine:0,fdl:NOW()+99*60e3};
 FAI={d,tk:j.tk,f:j.f,t0:Date.now()};FS={sp:'',key:'',seen:0,anim:0};pauseGame();fPaint(d,1)}
async function aiTurn(act){const F=FAI;if(!F||F.d.st!=='play'||FS.anim)return;const [pb,sb]=aiPick(F.d);fTurnL(F.d,act,pb,FS.sp,sb);FS.sp='';fPaint(F.d,1);
 if(F.d.st==='end'){const win=F.d.w==='a';const wait=Math.max(0,6500-(Date.now()-F.t0));await new Promise(r=>setTimeout(r,wait));let r=null;try{r=await api('pzhres',{tk:F.tk,win:win?1:0,n:nm()})}catch(e){}
  if(win){log(`🗼 หอวีรชน: ล้มตำนาน ${F.d.kb.n}${WN(F.d.kb.w)?' จาก'+WN(F.d.kb.w):''} ผ่านชั้น ${F.f}`,'epic');try{render()}catch(e){}if(r&&r.seed&&addSeed(r.seed))tst(`🌰 +${r.seed} เมล็ดชะตา (ถึงชั้น ${r.f-1})`)}}}
// ---- 👁 ชมศึกสด (กดจากข่าวในแชทโลก) ----
async function specOpen(cid){SPEC={cid,d:null};FS={sp:'',key:'',seen:0,anim:0};const f=async()=>{if(!SPEC||SPEC.cid!==cid)return;let j=null;try{j=await api('pzfv',{cid})}catch(e){}
  if(!j||!j.ok){if(!SPEC.d){tst('ศึกนี้จบหรือหายไปแล้ว');SPEC=null}return}const first=!SPEC.d;SPEC.d=j.d;if(first){FS.seen=(j.d.fl||[]).length;fPaint(j.d,1)}else fPaint(j.d);if(j.d.st==='play'&&D.getElementById('modal').dataset.k==='pzf')setTimeout(f,3000)};await f()}
// ---- คิวหาคู่ + ผู้บุกรุก ----
async function qJoin(){if(!alive()){tst('ต้องอยู่ในชีวิตที่เล่นอยู่');return}const k=kSnap();let j=null;try{j=await api('pzq',{n:nm(),k})}catch(e){}
 if(!j||!j.ok){tst(j&&j.err==='mybusy'?'คุณมีศึกค้างอยู่':'เข้าคิวไม่ได้ ลองอีกครั้ง');return}if(j.d){ST.d=j.d;Q.on=0;fStart(j.d)}else{Q={on:1,t:NOW()};tst('🔎 เข้าคิวแล้ว · มีใครมาจะเริ่มศึกทันที')}bar();poll(1)}
try{H.on('year','rallyInv',()=>{try{if(!alive()||!on()||ST.d||Q.on||INV||!(ST.qn>0))return;const lt=+LG('murim_pzInvT',0)||0;if(Date.now()-lt<6*60e3)return;LSS('murim_pzInvT',Date.now());INV=1;bar()}catch(e){}})}catch(e){}
// ตำนานเข้าหอเมื่อชีวิตจบ
try{H.on('death','rallyHall',()=>{try{if(!on())return;const k=kSnap('',1);if(k&&k.age>0)api('pzhadd',{k}).catch(()=>{});if(Q.on){Q.on=0;api('pzqx',{}).catch(()=>{})}}catch(e){}})}catch(e){}
D.addEventListener('click',e=>{const M=D.getElementById('modal');if(!M||M.dataset.k!=='pzf'||!M.contains(e.target))return;if(e.target.closest('.xbtn')){const d=curD();if(SPEC){SPEC=null;return}if(d&&d.st==='play'&&!FAI)FS.closed=d.cid;return}const b=e.target.closest('[data-pzf]');if(!b)return;const k=b.dataset.pzf;
 if(k==='sp'){if(FS.anim)return;FS.sp=FS.sp===b.dataset.k?'':b.dataset.k;FS.key='';const sy=M.scrollTop;fPaint(curD(),1);M.scrollTop=sy;return}
 if(k==='act'){if(FS.anim)return;M.querySelectorAll('[data-pzf="act"]').forEach(x=>x.disabled=true);fSend(b.dataset.k);return}
 if(k==='close'){closeM();if(SPEC){SPEC=null;return}if(FAI){FAI=null;setTimeout(()=>open('hall'),150)}return}
 if(k==='share'){shareCard(curD(),!!FAI);return}});
// ---- 📤 การ์ดผลศึก (รูปพิกเซลสำหรับโพสต์) ----
let REF='';async function refCode(){if(REF)return REF;try{const j=await api('pzrefget',{});if(j&&j.code)REF=j.code}catch(e){}return REF}
async function shareCard(d,ai){if(!d)return;const me=d.me||'a',km=me==='a'?d.ka:d.kb,ko=me==='a'?d.kb:d.ka,win=d.w===me,code=await refCode();
 const c=D.createElement('canvas');c.width=1080;c.height=1080;const g=c.getContext('2d');const ff=getComputedStyle(D.body).fontFamily||'sans-serif';
 const gr=g.createLinearGradient(0,0,0,1080);gr.addColorStop(0,'#1d1838');gr.addColorStop(1,'#0d0b17');g.fillStyle=gr;g.fillRect(0,0,1080,1080);
 g.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<120;i++){const x=(i*97)%1080,y=(i*211)%1080;g.fillRect(x,y,6,6)}
 g.strokeStyle='#f0c56c';g.lineWidth=12;g.strokeRect(36,36,1008,1008);g.textAlign='center';
 const T=(t,y,sz,col,wt)=>{g.fillStyle=col;g.font=`${wt||700} ${sz}px ${ff}`;g.fillText(t,540,y)};
 T(ai?'🗼 หอวีรชน':'🩸 ศึกชะตา',170,72,'#ffd88a',800);T(win?'🏆 ชนะ!':'ศึกที่น่าจดจำ',290,110,win?'#f0c56c':'#cfc8e6',900);
 T(`${WI[km.w]||''} ${km.n}`,450,64,'#efe9ff');T(`${km.r||''} · อายุ ${km.age}`,515,36,'#a8a0bc',400);T('VS',610,56,'#ff8a6a',900);
 T(`${WI[ko.w]||''} ${ko.n}`,710,64,'#efe9ff');T(`${ko.r||''} · อายุ ${ko.age}`,775,36,'#a8a0bc',400);
 T(`พลังชีวิตเหลือ ${me==='a'?d.ha:d.hb} : ${me==='a'?d.hb:d.ha} · ${(d.fl||[]).length} ตา`,860,38,'#cfc8e6',400);
 T('1 ใน นวนิยาย',950,48,'#ffd88a',800);T(`${location.host||'1inanovel.com'}${code?'/?ref='+code:''}`,1005,32,'#a8a0bc',400);
 const txt=`${win?'ชนะ':'สู้กับ'} ${ko.n} ใน${ai?'หอวีรชน':'ศึกชะตา'} ที่ 1 ใน นวนิยาย มาสู้กันไหม ${location.origin}/${code?'?ref='+code:''}`;
 c.toBlob(async bl=>{try{const f=new File([bl],'1inanovel-fight.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:txt});return}}catch(e){}
  try{const u=URL.createObjectURL(bl),a=D.createElement('a');a.href=u;a.download='1inanovel-fight.png';D.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);try{await navigator.clipboard.writeText(txt)}catch(e){}tst('📤 บันทึกรูปผลศึกแล้ว · คัดลอกข้อความชวนเพื่อนไว้ให้แล้ว')}catch(e){tst('แชร์ไม่สำเร็จ')}},'image/png')}
// ---- 🤝 ชวนเพื่อน: ?ref= ตอนเข้าเว็บครั้งแรก · ครบ 3 ชีวิตรับรางวัลทั้งคู่ ----
try{const m=/[?&]ref=([a-z0-9]{12})\b/.exec(location.search);if(m&&!LG('murim_ref','')){let lv=0;try{lv=(LG('murim_stats',{})||{}).lives|0}catch(e){}if(lv<3)LSS('murim_ref',m[1])}}catch(e){}
async function refCheck(){try{const r=LG('murim_ref','');if(!r||LG('murim_refDone',0)||!on())return;const lv=(LG('murim_stats',{})||{}).lives|0;if(lv<3)return;const j=await api('pzref',{ref:r,n:nm()});if(j&&(j.ok||j.err==='done'||j.err==='ref')){LSS('murim_refDone',1);if(j.ok&&addSeed(j.seed||10))tst(`🤝 ครบ 3 ชีวิตแล้ว! ได้ 🌰 ${j.seed||10} จากการที่เพื่อนชวนมา`)}}catch(e){}}
try{H.on('death','rallyRef',()=>{setTimeout(refCheck,3000)})}catch(e){}setTimeout(refCheck,9000);
// ---- หน้า ⚔️ ลานรวมพล ----
let TAB='who',DATA={},busy=0;
const TABS=[['who','👥 ออนไลน์'],['fight','🩸 ศึกชะตา'],['duel','🎮 ดวลเกม'],['tour','🏟️ ประลอง'],['hall','🗼 หอวีรชน'],['more','⋯ อื่นๆ']];
async function open(tab){TAB=tab||TAB;HUB=TAB;D.body.classList.add('pzHub');if(!on()){modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>⚔️ ลานรวมพล</h3><p class="tag2" style="text-align:center;padding:24px 0">ต้องออนไลน์ก่อน ลองใหม่เมื่อเน็ตกลับมา</p>`,'pvp');return}
 paintHub();await load();paintHub()}
async function load(){if(busy)return;busy=1;try{
 if(TAB==='who'){const j=await api('pzon',{n:nm(),w:wNow(),r:RDY?1:0});if(j&&j.ok){ST.l=j.l||[];ST.t=j.t||ST.t;ST.treg=j.treg|0;ST.d=j.d||ST.d;ST.inv=j.inv||ST.inv}}
 else if(TAB==='duel')DATA.duel=await api('pzdtop',{});
 else if(TAB==='tour')DATA.tour=await api('pztget',{});
 else if(TAB==='fight')DATA.fight=await api('pzftop',{});
 else if(TAB==='hall')DATA.hall=await api('pzhget',{n:nm()});
 else if(TAB==='more')DATA.ref=await api('pzrefget',{});
 }catch(e){}finally{busy=0}}
let lastPaint=0;
function paintHub(fromPoll){const M=D.getElementById('modal');if(!HUB||!M||M.dataset.k!=='pvp'&&M.dataset.k!==''&&fromPoll)return;if(fromPoll&&Date.now()-lastPaint<800)return;
 if(fromPoll&&M.dataset.k!=='pvp')return;
 const ae=D.activeElement;if(fromPoll&&ae&&ae.tagName==='INPUT'&&M.contains(ae))return;lastPaint=Date.now();
 const tabs=`<div class="pzT" role="tablist">${TABS.map(([k,n])=>`<button role="tab" aria-selected="${TAB===k}" class="${TAB===k?'on':''}" data-pzt="${k}">${n}</button>`).join('')}</div>`;
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>⚔️ ลานรวมพล</h3>${tabs}<div id="pzBody">${body()}</div>`,'pvp')}
function lgChip(i){const L=AL(i);return L&&i?`<span class="pzChip" title="ลีก${E(L[1])}">${L[0]} ${E(L[1])}</span>`:''}
function body(){if(TAB==='more'){const t0=TAB;let h='';try{TAB='guild';h+=body0();TAB='league';h+=body0()}finally{TAB=t0}return refHtml()+h}return body0()}
function refHtml(){const j=DATA.ref;const link=j&&j.code?`${location.origin}/?ref=${j.code}`:'';return `<div class="pzC"><h4>🤝 ชวนเพื่อนมาเล่น</h4><div class="pzS">เพื่อนเข้าเว็บจากลิงก์ของคุณ แล้วเล่นจบครบ 3 ชีวิต → เพื่อนได้ 🌰 10 คุณได้ 🌰 10 (สัปดาห์ละไม่เกิน 10 คน)</div>${link?`<div class="pzS" style="word-break:break-all;margin:6px 0"><b>${E(link)}</b></div><div class="pzR2"><button class="pzBtn" data-pz="rcopy" data-l="${E(link)}">คัดลอกลิงก์</button><button class="pzBtn" data-pz="rshare" data-l="${E(link)}">📤 แชร์</button></div>`:'<p class="pzS">กำลังโหลด…</p>'}${j?`<div class="pzS" style="margin-top:6px">ชวนสำเร็จแล้ว ${j.total} คน</div>${j.pend?`<button class="pzBig" data-pz="rclaim">รับ 🌰 จากเพื่อน ${j.pend} คน</button>`:''}`:''}</div>`}
function body0(){
 if(TAB==='who'){const L=ST.l||[],rd=L.filter(x=>x.r&&!x.me);
  return `<div class="pzC pzSw"><div><b>🟢 พร้อมรับคำท้า</b><div class="pzS">เปิดไว้ คนอื่นท้าดวลคุณได้ · ไม่แตะจอ 20 นาทีปิดเอง</div></div><button class="${RDY?'on':''}" data-pz="rdy" aria-pressed="${RDY}">${RDY?'เปิดอยู่':'ปิดอยู่'}</button></div>`+
  `<p class="pzS">ออนไลน์ใน 10 นาทีนี้ ${L.length} คน · พร้อมดวล ${rd.length} คน</p>`+
  `<div class="pzC">${L.length?L.map(x=>`<div class="pzRow"><span style="font-size:20px">${WI[x.w]||'🏠'}</span><div class="pzN"><b>${E(x.n)}${x.me?' (คุณ)':''}</b><span class="pzS">${x.r?'🟢 พร้อมรับคำท้า':x.ago<90?'กำลังเล่น':Math.round(x.ago/60)+' นาทีก่อน'}${x.gt?` · ${x.gt} ${E(x.gn)}`:''}</span><span>${lgChip(x.lg)}${x.dt&&DTN[x.dt]?`<span class="pzChip">${DTN[x.dt][0]} ${DTN[x.dt][1]}</span>`:''}</span></div>${x.r&&!x.me?`<button class="pzBtn" data-pz="pick" data-pu="${E(x.pu)}" data-n="${E(x.n)}">⚔️ ท้า</button>`:''}</div>`).join(''):'<p class="pzS">ยังไม่มีใคร · เปิด "พร้อมรับคำท้า" ไว้ แล้วชวนเพื่อนในแชทโลก</p>'}</div>`+
  (PICK?`<div class="pzC" id="pzPick"><h4>ท้า ${E(PICK.n)} แบบไหน</h4>${alive()?`<button class="pzBig" data-pz="ch" data-m="life">🩸 ศึกชะตา · เอาตัวละครชีวิตนี้ไปสู้</button><label class="pzS" style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" id="pzStk" style="width:20px;height:20px"> เดิมพัน (ผู้แพ้เสียชื่อเสียง 5% · ผู้ชนะได้ของที่ระลึก · อีกฝ่ายเลือกไม่เดิมพันได้)</label>`:'<p class="pzS">🩸 ศึกชะตาต้องอยู่ในชีวิตที่เล่นอยู่</p>'}<div class="pzS" style="margin:4px 0">หรือดวลมินิเกม:</div><div class="pzM">${Object.entries(MODE).map(([k,m])=>`<button data-pz="ch" data-m="${k}"><b>${m[0]} ${m[1]}</b>${m[2]}</button>`).join('')}</div></div>`:'')+
  tourMini()}
 if(TAB==='fight'){const j=DATA.fight,k=alive()?kSnap():null;
  return `<div class="pzC"><h4>🩸 ศึกชะตา</h4><div class="pzS">เอาตัวละครในชีวิตที่เล่นอยู่ไปสู้กับผู้เล่นจริงแบบผลัดตา 6 ตา · ความแกร่งเทียบในโลกของตัวเอง (ได้เปรียบสูงสุด 20%) ที่เหลือคือการอ่านใจ · ผลลงบันทึกชีวิตจริง: ชนะได้ชื่อเสียง แพ้ได้แผลศึก + แรงแค้นครั้งหน้า</div></div>`+
  (k?`<div class="pzC"><h4>ตัวละครของคุณ</h4><div class="pzS">${WI[k.w]||''} <b>${E(k.n)}</b> · ${E(k.r)} · อายุ ${k.age} · แกร่ง ${'★'.repeat(Math.max(1,Math.round(k.tier/2)))}<br>📜 ${E(k.art)} · 🧪 ${E(k.item)} · ✨ ${E(k.trait)}</div>
   ${Q.on?'<div class="pzS" style="margin-top:6px">🔎 อยู่ในคิว…</div>':`<button class="pzBig" data-pz="qgo">🔎 หาคู่ศึกจากต่างภพ${j&&j.qn?` (มี ${j.qn} คนรออยู่!)`:''}</button>`}<button class="pzBig" data-pzt="who" style="background:#231e3d;color:#efe9ff;border-color:#4a3f7a">👥 เลือกท้าคนที่ออนอยู่</button></div>`:'<div class="pzC"><p class="pzS">เริ่มชีวิตก่อน แล้วค่อยเอาตัวละครมาสู้</p></div>')+
  `<div class="pzC"><h4>📊 ยอดนักสู้ศึกชะตาสัปดาห์นี้</h4>${j&&(j.l||[]).length?j.l.map((x,i)=>`<div class="pzRow"><span>${['🥇','🥈','🥉'][i]||'#'+(i+1)}</span><div class="pzN"><b>${E(x.n)}${x.me?' (คุณ)':''}</b></div><span>${x.w} ชนะ</span></div>`).join(''):'<p class="pzS">ยังไม่มีใครชนะ เป็นคนแรกเลย</p>'}</div>
  <div class="pzC"><h4>วิธีสู้</h4><div class="pzS">🗡️ โจมตี ชนะ 🌀 ลูกเล่น · 🌀 ลูกเล่น ชนะ 🛡️ ป้องกัน · 🛡️ ป้องกัน ชนะ 🗡️ โจมตี<br>📜 วิชา: ตานั้นไม่แพ้ ดาเมจ ×1.8 · 🧪 ของวิเศษ: ฟื้น 20 · ✨ นิสัย: ถ้าแพ้ตานั้นโดนครึ่งเดียวและสวนกลับ<br>แต่ละอย่างใช้ได้ครั้งเดียวต่อศึก · ตาละ 25 วิ · ระหว่างเล่น ถ้ามีผู้ท้าชิงรออยู่ จะมีข้อความ "ผู้ท้าชิงจากต่างภพ" เด้งมาชวน</div></div>`}
 if(TAB==='hall'){const j=DATA.hall;if(!j)return'<p class="pzS">กำลังโหลด…</p>';const d=j.def;
  return `<div class="pzC"><h4>🗼 หอวีรชน · ชั้นของคุณ ${j.f}${j.N?` / ${j.N}`:''}</h4><div class="pzS">ทุกชั้นเฝ้าโดยตัวละครจากชีวิตที่จบแล้วของผู้เล่นจริง (อ่อนสุดอยู่ล่าง) · ไต่ได้วันละ 5 ครั้ง (เหลือ ${j.left}) · ทุก 5 ชั้นรับ 🌰 3 · ชั้นเริ่มใหม่ทุกวันจันทร์</div></div>`+
  (d?`<div class="pzC"><h4>ผู้เฝ้าชั้น ${j.f}</h4><div class="pzS">${WI[d.w]||''} <b>${E(d.n)}</b> · ${E(d.r||'')} · อายุ ${d.age} · แกร่ง ${'★'.repeat(Math.max(1,Math.round(d.tier/2)))}<br>📜 ${E(d.art)} · 🧪 ${E(d.item)} · ✨ ${E(d.trait)}</div>${alive()?`<button class="pzBig" data-pz="hgo" ${j.left>0?'':'disabled'}>${j.left>0?'⚔️ ท้าผู้เฝ้าชั้น':'วันนี้ครบ 5 ครั้งแล้ว'}</button>`:'<p class="pzS">เริ่มชีวิตก่อน แล้วเอาตัวละครมาไต่หอ</p>'}</div>`:`<div class="pzC"><p class="pzS">${j.N?'🏔️ คุณอยู่ยอดหอแล้ว!':'หอยังว่าง · จบชีวิตแล้วตัวละครของคุณจะเข้ามาเฝ้าหอเป็นคนแรก'}</p></div>`)+
  `<div class="pzC"><h4>ตำนานของคุณในหอ</h4>${j.my?`<div class="pzS">${WI[j.my.k.w]||''} <b>${E(j.my.k.n)}</b> อายุ ${j.my.k.age} · ล้มผู้ท้าชิงได้ ${j.my.w} คน · พ่าย ${j.my.l} ครั้ง</div>`:'<p class="pzS">ยังไม่มี · จบชีวิตครั้งหน้าตัวละครจะเข้าหออัตโนมัติ (เก็บชีวิตที่แกร่งที่สุด)</p>'}<div class="pzS">ตำนานล้มใครได้ จะมีแจ้งเตือนบอกคุณ (วันละครั้ง)</div></div>`+
  `<div class="pzC"><h4>🧗 นักไต่หอสัปดาห์นี้</h4>${(j.top||[]).length?j.top.map((x,i)=>`<div class="pzRow"><span>${['🥇','🥈','🥉'][i]||'#'+(i+1)}</span><div class="pzN"><b>${E(x.n)}${x.me?' (คุณ)':''}</b></div><span>${x.f} ชั้น</span></div>`).join(''):'<p class="pzS">ยังไม่มีใครไต่</p>'}</div>`}
 if(TAB==='duel'){const j=DATA.duel;if(!j)return'<p class="pzS">กำลังโหลด…</p>';const dt=j.dt|0,nx=(j.DT||[])[dt];
  const claimK='murim_pzDw',cl=LG(claimK,'');let rw='';if(j.pr&&cl!==j.pw){const s=[0,12,8,6][j.pr];rw=`<div class="pzC"><b>🎁 สัปดาห์ก่อนคุณติดอันดับ ${j.pr} นักดวล</b><button class="pzBig" data-pz="dwclaim" data-s="${s}" data-w="${E(j.pw)}">รับ 🌰 ${s} เมล็ดชะตา</button></div>`}
  return rw+`<div class="pzC"><h4>${dt&&DTN[dt]?DTN[dt][0]+' '+DTN[dt][1]:'ยังไม่มียศนักดวล'}</h4><div class="pzS">ชนะสัปดาห์นี้ ${j.my} ครั้ง${nx?` · อีก ${nx[0]-j.my} ครั้งได้ ${nx[1]} ${nx[2]}`:' · ยศสูงสุดแล้ว'}</div>${nx?`<div class="pzBarP"><i style="width:${Math.min(100,j.my/nx[0]*100)}%"></i></div>`:''}<div class="pzS">ยศนักดวลโชว์ข้างชื่อในแชทโลก · รีเซ็ตทุกวันจันทร์ · ชนะคู่เดิมนับได้วันละ 2 ครั้ง</div></div>`+
  `<div class="pzC"><h4>📊 นักดวลสัปดาห์นี้</h4>${(j.l||[]).length?j.l.map((x,i)=>`<div class="pzRow"><span>${['🥇','🥈','🥉'][i]||'#'+(i+1)}</span><div class="pzN"><b>${E(x.n)}${x.me?' (คุณ)':''}</b></div><span>${x.w} ชนะ</span></div>`).join(''):'<p class="pzS">ยังไม่มีใครดวล เป็นคนแรกเลย</p>'}<p class="pzS">จบสัปดาห์ อันดับ 1–3 รับ 🌰 12 / 8 / 6</p></div>`+
  `<div class="pzC"><h4>วิธีดวล</h4><div class="pzS">1) เปิด "พร้อมรับคำท้า" ที่แท็บ 👥 · 2) กด ⚔️ ท้า คนที่พร้อม · 3) ทั้งคู่เล่นมินิเกมเดียวกัน คะแนนสูงกว่าชนะยก<br>⚡ ดวลไว 1 เกม · ⚔️ สามยก ชนะ 2 ใน 3 · 🎲 เกมลับ ไม่รู้เกมจนกดเริ่ม<br>ทุกคนเล่นระดับเดียวกัน ไม่มีโบนัสจากพลัง/ความชำนาญ · ไม่เล่นภายใน 100 วิหลังอีกฝ่ายส่ง = แพ้ยก</div><button class="pzBig" data-pzt="who">👥 หาคู่ดวล</button></div>`}
 if(TAB==='tour'){const j=DATA.tour;if(!j)return'<p class="pzS">กำลังโหลด…</p>';if(j.sn)SK=j.sn-Date.now();const t=j.t,ru=(t&&t.ru)||j.ru,now=NOW(),st0=t&&t.st0||0;
  const m=j.m,inReg=m>=j.REG0&&m<j.T0;let h=`<div class="pzC"><h4>กติกาคืนนี้: ${E(ru.n)}</h4><div class="pzS">${E(ru.ds)}${ru.x>1?' · รางวัล ×'+ru.x:''}</div></div>`;
  if(!t||t.st==='reg'){h+=`<div class="pzC"><h4>🏟️ ประลองใหญ่ 20:30</h4><div class="pzS">${inReg?`เปิดรับสมัคร · สมัครแล้ว ${j.ne} คน · เริ่มใน ${mmss((st0||now)-now)}`:m<j.REG0?'เปิดรับสมัคร 19:30 (เวลาไทย)':'คืนนี้จบแล้ว · พรุ่งนี้ 19:30 เปิดสมัครใหม่'}</div>`+
   (inReg?(j.reg?`<button class="pzBig" data-pz="tun" style="background:#231e3d;color:#efe9ff;border-color:#4a3f7a">✓ สมัครแล้ว · กดเพื่อยกเลิก</button><div class="pzS" style="margin-top:6px">ตอน 20:30 อยู่ในเกมไว้ จะมีแถบให้กดเล่นขึ้นมาเอง (ถ้าเปิดแจ้งเตือนไว้ จะเตือนก่อน 5 นาที)</div>`:`<button class="pzBig" data-pz="treg">✍️ สมัครลงแข่ง</button>`):'')+`</div>`}
  else if(t.st==='run'){const R=t.R;h+=`<div class="pzC"><h4>🔥 กำลังแข่ง · ${t.n} คน · เหลือ ${R?R.left:'?'} คน</h4>${t.my?(t.my.bye?'<div class="pzS">รอบนี้คุณได้บาย ผ่านเข้ารอบถัดไปเลย</div>':`<div class="pzS">คู่ของคุณ: <b>${E(t.my.on)}</b> · ${t.my.gs.map(gName).map(E).join(' + ')}</div>${tDone(t)?'<div class="pzS">ส่งคะแนนแล้ว รอผลรอบ</div>':`<button class="pzBig" data-pz="tgo">▶ เล่นรอบนี้ (เหลือ ${mmss(R.t0+R.dur-now)})</button>`}`):'<div class="pzS">คุณตกรอบหรือไม่ได้สมัคร · ดูผลสดในแชทโลกได้</div>'}</div>`}
  else h+=`<div class="pzC"><h4>${t.chn?'👑 แชมป์คืนนี้: '+E(t.chn):'คืนนี้จบแล้ว'}</h4><div class="pzS">${E(t.note||'')}</div></div>`;
  if(t&&t.hist&&t.hist.length)h+=`<div class="pzC"><h4>📜 ผลล่าสุด</h4>${t.hist.slice().reverse().map(r=>r.map(x=>x.bn?`<div class="pzS">${x.w==='a'?'<b>'+E(x.an)+'</b>':E(x.an)}${x.sa!=null?' '+x.sa+'%':''} vs ${x.w==='b'?'<b>'+E(x.bn)+'</b>':E(x.bn)}${x.sb!=null?' '+x.sb+'%':''}</div>`:`<div class="pzS">${E(x.an)} ได้บาย</div>`).join('')).join('<hr style="border:0;border-top:1px solid rgba(255,255,255,.06)">')}</div>`;
  const RWn={c:'👑 แชมป์',f:'🥈 รองแชมป์',s:'🥉 รอบรองชนะเลิศ',j:'🎟️ ลงแข่ง'};const cl=LG('murim_pzTw',{})||{};
  [[t&&t.st==='end'?t:null,j.d,ru.x],[j.y,j.y&&j.y.d,j.y&&j.y.x]].forEach(([x,d,mx])=>{if(x&&x.pl&&d&&!cl[d]){const s=Math.round((j.RW||{})[x.pl]*(mx||1));h+=`<div class="pzC"><b>🎁 ${RWn[x.pl]||''} (${E(d)})</b><button class="pzBig" data-pz="tclaim" data-s="${s}" data-d="${E(d)}">รับ 🌰 ${s} เมล็ดชะตา</button></div>`}});
  h+=`<div class="pzC"><h4>🏛️ หอแชมป์</h4>${(j.hof||[]).length?j.hof.map(x=>`<div class="pzRow"><div class="pzN"><b>${E(x.n)}</b></div><span>👑 ×${x.c}</span></div>`).join(''):'<p class="pzS">ยังไม่มีแชมป์</p>'}<p class="pzS">รางวัล: แชมป์ 🌰 12 · รองแชมป์ 8 · รอบรองฯ 6 · ลงแข่ง 2 (วันเสาร์ ×1.5) · แชมป์ได้ป้าย 👑 ในแชทโลก 24 ชม. · แต่ละรอบ 3 นาที ไม่เล่นในเวลา = แพ้รอบนั้น</p><p class="pzS">กติกาแต่ละวัน: จ. ⚡ สายฟ้าแลบ · อ. 🎲 เกมลับ · พ. 🔁 สองโอกาส · พฤ. 🏆 ชิงชัยสามเกม · ศ. 🎯 เจ้าแห่งเกมเดียว · ส. 👑 ศึกใหญ่ · อา. 🌀 สุ่ม</p></div>`;
  return h}
 if(TAB==='guild'){const me=(ST.l||[]).find(x=>x.me);
  return `<div class="pzC"><h4>🛡️ กลุ่มผู้เล่น</h4><div class="pzS">${me&&me.gn?`คุณอยู่กลุ่ม <b>${E(me.gt)} ${E(me.gn)}</b> · `:''}ทุกอย่างในลานรวมพลช่วยแต้มกลุ่มประจำสัปดาห์ของคุณ</div>
   <div class="pzRow"><div class="pzN"><b>⚔️ ชนะดวล</b></div><span>+15</span></div><div class="pzRow"><div class="pzN"><b>⚔️ แพ้ดวล (ได้ลอง)</b></div><span>+5</span></div>
   <div class="pzRow"><div class="pzN"><b>🏟️ ลงประลองใหญ่</b></div><span>+10</span></div><div class="pzRow"><div class="pzN"><b>🏟️ เข้ารอบรอง / ชิง / แชมป์</b></div><span>+20 / +30 / +50</span></div>
   <div class="pzRow"><div class="pzN"><b>🏆 ชนะลานประลอง (คนจริง)</b></div><span>+5</span></div>
   <div class="pzS">จากลานรวมพลได้ไม่เกิน 150 แต้มต่อคนต่อสัปดาห์ (จบชีวิตยังได้แต้มกลุ่มตามเดิม) · ชนะคู่เดิมนับได้วันละ 2 ครั้ง · ป้ายกลุ่มโชว์ข้างชื่อในแชทโลก</div>
   <button class="pzBig" onclick="closeM();setTimeout(()=>{window.openGuild?openGuild():toast('กำลังโหลดกลุ่มผู้เล่น… ลองอีกครั้ง')},120)">🛡️ เปิดหน้ากลุ่มผู้เล่น</button></div>`}
 if(TAB==='league'){let me='';try{const j=window.AR&&AR.last;if(j&&j.lg!=null){const L=AL(j.lg);me=L?`<div class="pzC"><h4>ลีกของคุณตอนนี้: ${L[0]} ${E(L[1])}</h4></div>`:''}}catch(e){}
  let L='';try{L=AR_LG.slice(0,8).map((x,i)=>`<div class="pzRow"><span style="font-size:20px">${x[0]}</span><div class="pzN"><b>${E(x[1])}</b></div><span class="pzS">${i?x[3]+'+ แต้ม':'เริ่มต้น'}</span></div>`).join('')}catch(e){}
  return me+`<div class="pzC"><h4>🏆 ลีกลานประลองหมื่นเงา</h4><div class="pzS">ทุกสัปดาห์คือหนึ่งซีซั่น เริ่มวันจันทร์ · แต้มเริ่มใหม่ครึ่งหนึ่งของสัปดาห์ก่อน · จบซีซั่นได้รางวัลตามลีก · ลีกทองขึ้นไปโชว์ป้ายข้างชื่อในแชทโลกและรายชื่อออนไลน์ · ขึ้นลีกเพชรขึ้นไป ข่าวขึ้นแชทโลกให้ทุกคนเห็น</div>${L}<button class="pzBig" onclick="closeM();setTimeout(()=>openOnline('arena'),120)">⚔️ ไปลานประลอง</button></div>`}
 return''}
function tourMini(){const t=ST.t;if(!t)return'';if(t.st==='reg')return`<div class="pzC"><b>🏟️ ประลองใหญ่คืนนี้ ${E(t.ru&&t.ru.n||'')}</b><div class="pzS">${ST.treg?'คุณสมัครแล้ว · เริ่ม 20:30':'เปิดรับสมัครถึง 20:29'}</div><button class="pzBig" data-pzt="tour">ดูประลองใหญ่</button></div>`;if(t.st==='run')return`<div class="pzC"><b>🔥 ประลองใหญ่กำลังแข่ง</b><button class="pzBig" data-pzt="tour">ดูสาย</button></div>`;return''}
let PICK=null;
D.addEventListener('click',async e=>{const M=D.getElementById('modal');if(!M||M.dataset.k!=='pvp'||!M.contains(e.target))return;
 const tb=e.target.closest('[data-pzt]');if(tb){TAB=tb.dataset.pzt;HUB=TAB;PICK=null;paintHub();await load();paintHub();return}
 const b=e.target.closest('[data-pz]');if(!b)return;const k=b.dataset.pz;
 const run=async(a,body,okMsg,reload)=>{if(busy)return null;busy=1;let j=null;try{j=await api(a,body)}catch(x){j={err:x.message}}busy=0;if(j&&j.ok){if(okMsg)tst(okMsg);if(reload!==false){await load();paintHub()}}else tst(ERR[j&&j.err]||'ทำไม่สำเร็จ ลองอีกครั้ง');return j};
 if(k==='rdy'){setRdy(!RDY);await load();paintHub();return}
 if(k==='pick'){PICK={pu:b.dataset.pu,n:b.dataset.n};paintHub();setTimeout(()=>{const p=D.getElementById('pzPick');if(p)p.scrollIntoView({block:'nearest'})},50);return}
 if(k==='ch'){if(!PICK)return;const lf=b.dataset.m==='life';const kk=lf?kSnap(PICK.n):null;if(lf&&!kk){tst('ต้องอยู่ในชีวิตที่เล่นอยู่');return}const stk=lf&&D.getElementById('pzStk')&&D.getElementById('pzStk').checked?1:0;const j=await run('pzch',{to:PICK.pu,m:b.dataset.m,n:nm(),...(lf?{k:kk,stk}:{})},lf?'🩸 ส่งคำท้าศึกชะตาแล้ว':'⚔️ ส่งคำท้าแล้ว',false);if(j&&j.ok){ST.d=j.d;PICK=null;closeM();bar()}return}
 if(k==='dwclaim'){const s=+b.dataset.s||0;if(addSeed(s)){LSS('murim_pzDw',b.dataset.w);tst(`🌰 +${s} เมล็ดชะตา · ปลูกได้ที่บ้านตระกูล`)}paintHub();return}
 if(k==='tclaim'){const s=+b.dataset.s||0,cl=LG('murim_pzTw',{})||{};if(cl[b.dataset.d])return;if(addSeed(s)){cl[b.dataset.d]=1;LSS('murim_pzTw',cl);tst(`🌰 +${s} เมล็ดชะตา`)}paintHub();return}
 if(k==='treg'){const j=await run('pztreg',{n:nm()},'✍️ สมัครแล้ว เริ่ม 20:30');if(j&&j.ok)ST.treg=1;return}
 if(k==='tun'){const j=await run('pztun',{},'ยกเลิกการสมัครแล้ว');if(j&&j.ok)ST.treg=0;return}
 if(k==='tgo'){closeM();tGo();return}
 if(k==='qgo'){closeM();qJoin();return}
 if(k==='hgo'){closeM();towerGo();return}
 if(k==='rcopy'){try{await navigator.clipboard.writeText(b.dataset.l);tst('คัดลอกลิงก์แล้ว')}catch(x){tst(b.dataset.l)}return}
 if(k==='rshare'){try{await navigator.share({text:'มาเกิดใหม่ในโลกนิยายด้วยกัน! เกม 1 ใน นวนิยาย เล่นฟรีในเว็บ',url:b.dataset.l})}catch(x){try{await navigator.clipboard.writeText(b.dataset.l);tst('คัดลอกลิงก์แล้ว')}catch(y){}}return}
 if(k==='rclaim'){const j=await run('pzrefclaim',{},null);if(j&&j.ok&&j.seed&&addSeed(j.seed))tst(`🌰 +${j.seed} จากเพื่อนที่ชวนมา`);return}});
const ERR={notready:'คนนี้ปิดรับคำท้าไปแล้ว',off:'คนนี้ออฟไลน์ไปแล้ว',busy:'คนนี้กำลังดวลหรือมีคำท้าค้างอยู่',mybusy:'คุณมีดวลค้างอยู่ จบก่อนค่อยท้าใหม่',rate:'รอสักครู่ก่อนท้าอีกครั้ง',day:'วันนี้ท้าครบ 40 ครั้งแล้ว',to:'ท้าคนนี้ไม่ได้',time:'อยู่นอกเวลาสมัคร (19:30–20:29)',full:'เต็มแล้ว',in:'คุณอยู่ในสำนักแล้ว',dup:'ชื่อนี้มีคนใช้แล้ว',name:'ชื่อสำนักใช้ไม่ได้',cd:'ยังติดเวลารอ ลองใหม่ภายหลัง',gone:'ไม่พบแล้ว',owner:'เฉพาะเจ้าสำนัก',notyet:'ภารกิจยังไม่ครบ',done:'รับไปแล้ว',empty:'พิมพ์ข้อความก่อน',muted:'คุณถูกปิดแชทชั่วคราว',id:'ต้องออนไลน์ก่อน'};
// ปิดหน้า = เลิกดึงถี่
const hubMO=new MutationObserver(()=>{const M=D.getElementById('modal');const k=M&&M.dataset.k;const op=D.getElementById('mask')&&D.getElementById('mask').classList.contains('on');if(HUB&&(k!=='pvp'||!op)){HUB=null;PICK=null;D.body.classList.remove('pzHub');bar()}
 // ทางเข้าในหน้าออนไลน์
 if(k==='online'&&op&&!D.getElementById('pzOnl')){const h=M.querySelector('h3');if(h){const n=(ST.l||[]).filter(x=>x.r).length;h.insertAdjacentHTML('afterend',`<button id="pzOnl" type="button">⚔️ ลานรวมพล ›<small>ท้าดวลสด · ประลองใหญ่ 20:30 · สำนัก${n?` · พร้อมดวล ${n} คน`:''}</small></button>`)}}});
['modal','mask'].forEach(x=>{const el=D.getElementById(x);if(el)hubMO.observe(el,{attributes:true,attributeFilter:x==='mask'?['class']:['data-k'],childList:x==='modal'})});
D.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pzOnl')){open('who')}});
// ---- แชทโลก: ป้ายสำนัก/ลีก/นักดวล/แชมป์ + ข่าวระบบ + ปุ่มท้าคนที่พร้อม ----
function deco(){const box=D.getElementById('chatBox');if(!box)return;let L=null;try{L=chatMsgs}catch(e){}if(!Array.isArray(L))return;const rows=box.querySelectorAll(':scope > .cm');if(rows.length!==L.length)return;
 const ready=new Set((ST.l||[]).filter(x=>x.r&&!x.me).map(x=>x.pu));
 rows.forEach((el,i)=>{const m=L[i];if(!m||el.dataset.pz===m.i)return;el.dataset.pz=m.i;if(m.k==='sys'){el.classList.add('pzSys');if(m.cid&&!el.querySelector('.pzSpec')){const x=el.querySelector('.cmx')||el.querySelector('.cmb');if(x)x.insertAdjacentHTML('beforeend',`<button type="button" class="pzSpec" data-pzsp="${E(m.cid)}">👁 ดูศึกสด</button>`)}return}
  const h=el.querySelector('.cmh b');if(!h)return;let s='';if(m.pzc)s+='<span class="pzChip ch">👑 แชมป์คืนนี้</span>';if(m.pzg)s+=`<span class="pzChip">${E(m.pzg)}</span>`;const A=AL(m.alg);if(A&&m.alg>=2)s+=`<span class="pzChip" title="ลีก${E(A[1])}">${A[0]}</span>`;if(m.pzd&&DTN[m.pzd])s+=`<span class="pzChip" title="${DTN[m.pzd][1]}">${DTN[m.pzd][0]}</span>`;
  if(m.pu&&ready.has(m.pu)&&!el.classList.contains('me'))s+=`<button class="pzDu" type="button" data-pzdu="${E(m.pu)}" data-n="${E(m.n)}" aria-label="ท้าดวล ${E(m.n)}">⚔️</button>`;
  if(s)h.insertAdjacentHTML('afterend',s)})}
let dq=0;new MutationObserver(()=>{if(dq)return;dq=1;setTimeout(()=>{dq=0;try{deco()}catch(e){}},60)}).observe(D.body,{childList:true,subtree:true});
D.addEventListener('click',e=>{const sp=e.target.closest&&e.target.closest('[data-pzsp]');if(sp){e.stopPropagation();specOpen(sp.dataset.pzsp);return}const b=e.target.closest&&e.target.closest('[data-pzdu]');if(!b)return;e.stopPropagation();PICK={pu:b.dataset.pzdu,n:b.dataset.n};TAB='who';HUB='who';D.body.classList.add('pzHub');paintHub();load().then(()=>paintHub())},true);
// ---- เมนู ☰ ----
try{H.on('menu','rally',m=>{try{const g=m.querySelector('.mgrid');if(!g||g.querySelector('.pzMB'))return;const t=ST.t,n=(ST.l||[]).filter(x=>x.r).length;g.insertAdjacentHTML('beforeend',`<button class="opt pzMB" onclick="closeM();setTimeout(()=>_pz.open('who'),120)">⚔️ ลานรวมพล<small>${t&&t.st==='run'?'🔥 ประลองใหญ่กำลังแข่ง':t&&t.st==='reg'?'🏟️ ประลองใหญ่เปิดสมัคร':n?`พร้อมดวล ${n} คน`:'ดวลสด · ประลองใหญ่ 20:30 · สำนัก'}</small></button>`)}catch(e){}})}catch(e){}
// ลิงก์จากแจ้งเตือน (?go=pvp)
try{if(/[?&]go=pvp\b/.test(location.search))setTimeout(()=>open(ST.t&&ST.t.st==='run'?'tour':'tour'),2500)}catch(e){}
setTimeout(()=>poll(1),4000);
window._pz={open,poll,st:()=>ST,bar,ks:()=>kSnap('',1)};
}catch(e){console.error('rally.js',e)}})();
try{wReady('rally')}catch(e){}
