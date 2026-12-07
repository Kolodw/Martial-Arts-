// ============================================================
// /w/isle3.js 🏝️ ติดเกาะ 3.0 — ชั้นที่สามต่อจาก isle2.js (isle.js เรียก window._isle3(X,A) หลังสร้าง X)
//  ① เกาะ 5 แบบ (อ่าวไทย อันดามัน หินปูนพังงา กลางเขื่อน หน้าหนาว) ② กฎพิเศษประจำสัปดาห์ ③ พื้นหลังตัวละคร 5 แบบ
//  ④ แตะแผนที่ไปเอง (แทนเรื่องของวันนั้น) ⑤ ทำอาหาร 10 สูตร (มีสูตรลับ · LS murim_isle_rcp) ⑥ สัตว์เลี้ยง 3 แบบ
//  ⑦ ใจแตก (ตัวเลือกโกหก · เพื่อนลูกมะพร้าว · ฉากจบลับ) ⑧ โปรเจกต์ใหญ่หลายวัน (เรือแคนูขุด · ประภาคารไฟ)
//  ⑨ ติดเกาะคู่ (api isl dnew/dget/dput · ลิงก์ /?isl=รหัส) ⑩ ผีเกาะ (api isl gput/gget · เกาะประจำวัน)
//  ⑪ โหมดบทหนึ่งในชีวิตหลัก window._isleLife(cb) (เรียกจาก life3.js / evp-isle)
// ============================================================
(function(){
window._isle3=function(X,A){
const {ev,done,O,add,has,known,ch,rr,log,reveal,finish,draw,save,build,canB,frontier,explore,T,IT,BU,CP,SC,END,POOL,WX,E,LG,LP,vb,$$}=A;
const _=X._,G=_.G,pk=_.pk,inv=_.inv,eat=_.eat,gath=_.gath,cpH=_.cpH,cpG=_.cpG,cpN=_.cpN,pkOn=_.pkOn,netPost=_.netPost,myName=_.myName,mg=_.mg;
const RUN=()=>A.G,sim=()=>!!(A.G&&A.G.sim);
const wrap=(k,f)=>{const o=X[k];X[k]=function(){return f(o,...arguments)}};
const tdThai=()=>A.today();
const weekIdx=()=>{const d=new Date(Date.now()+7*3600e3);return Math.floor((Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())/864e5+3)/7)};

// ---------------------------------------------------------------- ข้อมูล
const BIO={gulf:{ic:'🌊',n:'อ่าวไทย',d:'คลื่นลมพอดี ทุกอย่างมีให้หา แต่ไม่มากนัก'},anda:{ic:'🐠',n:'อันดามัน',d:'น้ำใส ปลาชุม ปะการังสวย แต่มรสุมแรงกว่า'},
 karst:{ic:'⛰️',n:'หินปูนพังงา',d:'ถ้ำ หน้าผา รังนกนางแอ่น · หาดน้อย ไม้หายาก'},dam:{ic:'🏞️',n:'เกาะกลางเขื่อน',d:'น้ำจืดรอบตัว แต่อาหารหายาก กลางคืนหนาว'},
 cold:{ic:'🌬️',n:'เกาะหน้าหนาว',d:'ลมเหนือแรง เหนื่อยเร็ว · พายุน้อย ฟ้าใส'}};
const BIOK=['gulf','gulf','anda','karst','dam','cold'];
const RULE={nolight:{ic:'🚫🔥',n:'สัปดาห์ไม่มีไฟแช็ก',d:'ไฟแช็กทุกอันเปียกน้ำทะเลใช้ไม่ได้ ต้องปั่นไฟเอง'},nofresh:{ic:'🏜️',n:'เกาะไม่มีน้ำจืด',d:'ไม่มีลำธาร ไม่มีบ่อ ต้องพึ่งฝนกับมะพร้าว (ฝนตกบ่อยขึ้น)'},
 liars:{ic:'🎭',n:'เพื่อนทุกคนโกหก',d:'ความไว้ใจของเพื่อนมองไม่เห็น และบางคืนมีคนแอบกินเสบียง'},monsoon:{ic:'🌧️',n:'ฝนทั้งเดือน',d:'ฝนตกเกือบทุกวัน น้ำไม่ขาดแต่เปียก หนาว ไฟติดยาก'},
 feast:{ic:'🍱',n:'ทะเลอุดม',d:'ปลาเข้าฝั่ง อาหารหาง่าย · แต่เรือผ่านน้อย'}};
const RULEK=['nolight','nofresh','liars','monsoon','feast'];
const ruleNow=()=>RULEK[((weekIdx()%RULEK.length)+RULEK.length)%RULEK.length];
const BG={office:['💼','พนักงานออฟฟิศ','ใจนิ่ง (ใจลดช้า) · ใจเริ่ม +10 · วางแผนแบ่งเสบียงเก่ง'],soldier:['🪖','ทหารเกณฑ์','แรงเริ่ม +15 · ตาแมว เดินกลางคืนไม่สะดุด'],
 chef:['👨‍🍳','เชฟ','อาหารอิ่มขึ้น · ทำอาหารได้สูตรลับของเชฟ'],med:['🩺','นักศึกษาแพทย์','เริ่มมีชุดปฐมพยาบาล · ช่วยเพื่อนป่วยได้ดี'],fisher:['🎣','ลูกชาวประมง','ตกปลาง่าย · ดูฟ้าดูคลื่นเป็น (พยากรณ์แม่น)']};
const BGP={office:['calm'],soldier:['night'],chef:['cook'],med:['first'],fisher:['fish','weather']};
Object.assign(IT,{fishr:['🐠','ปลาสด'],crab:['🦀','ปู'],coco:['🥥','มะพร้าว'],egg:['🥚','ไข่นก'],kelp:['🪸','สาหร่าย'],pandan:['🍀','ใบเตย']});
const ING=['fishr','crab','coco','egg','kelp','pandan','herb','fishd'];
const REC={hormok:{ic:'🍲',n:'ห่อหมกเกาะร้าง',need:{fishr:1,coco:1,pandan:1},e:{f:40,m:12}},curry:{ic:'🦀',n:'ปูผัดผงกะหรี่ (ไม่มีผงกะหรี่)',need:{crab:1,egg:1},e:{f:30,m:10}},
 tomyum:{ic:'🍜',n:'ต้มยำทะเล',need:{fishr:1,crab:1,herb:1},e:{f:30,w:12,e:12}},kelpc:{ic:'🥣',n:'แกงกะทิสาหร่าย',need:{kelp:1,coco:1},e:{f:24,w:16}},
 omelet:{ic:'🍳',n:'ไข่เจียวเกาะร้าง',need:{egg:2},e:{f:24,m:6}},grill:{ic:'🐟',n:'ปลาเผาใบเตย',need:{fishr:1,pandan:1},e:{f:26,m:6}},
 cocojelly:{ic:'🍮',n:'วุ้นมะพร้าวสาหร่าย',need:{coco:1,kelp:1,pandan:1},e:{w:22,m:16}},crabsoup:{ic:'🍲',n:'ซุปปูสมุนไพร',need:{crab:1,herb:1},e:{f:20,e:16}},
 jerky:{ic:'🥓',n:'ปลาแห้งย่างกะทิ',need:{fishd:1,coco:1},e:{f:30,w:6}},chef:{ic:'⭐',n:'ซิกเนเจอร์เชฟ "ทะเลทั้งเกาะ"',need:{fishr:1,crab:1,egg:1,coco:1},e:{f:55,m:25,e:15},chef:1}};
const PET={dog:{ic:'🐕',n:'เจ้าด่าง',d:'หมาจรที่ว่ายมาเกยหาด'},monkey:{ic:'🐒',n:'เจ้าจ๋อ',d:'ลิงแสมขี้ขโมย'},parrot:{ic:'🦜',n:'เจ้าเขียว',d:'นกแก้วพูดได้ (พูดอะไรของมันก็ไม่รู้)'}};
const PROJ={canoe:{ic:'🛶',n:'เรือแคนูขุด',need:10,d:'ขุดต้นไม้ใหญ่ทั้งต้นเป็นเรือ · ออกทะเลปลอดภัยกว่าแพมาก'},beacon:{ic:'🗼',n:'ประภาคารไฟบนหน้าผา',need:6,d:'กองไฟสูงลุกทั้งคืน · เรือเห็นได้จากไกล ทุกวันมีโอกาสถูกช่วย'}};
Object.assign(END,{canoe:{ic:'🛶',n:'เรือแคนูของเราเอง',c:'#ffd27a'},wil:{ic:'🥥',n:'เพื่อนลูกมะพร้าว',c:'#c0ff9a'},beacon:{ic:'🗼',n:'แสงจากประภาคาร',c:'#ffe28a'},pet:{ic:'🐕',n:'เพื่อนสี่ขาพากลับ',c:'#ffc89a'}});
Object.assign(_.TT,{chef:['👨‍🍳','เชฟกลางทะเล','ทำอาหารครบ 6 สูตร'],pet:['🐾','เพื่อนรักสัตว์','มีสัตว์เลี้ยงผูกพันสูงสุด'],canoe:['🛶','ช่างต่อเรือ','ออกทะเลด้วยเรือแคนูขุดเอง'],duo:['🤝','คู่หูต่างฝั่งเกาะ','รอดพร้อมเพื่อนที่เล่นติดเกาะคู่'],wil:['🥥','เพื่อนลูกมะพร้าว','จบด้วยใจที่แตกสลาย']});

// ---------------------------------------------------------------- สร้างเกม
const pend={bio:'gulf',life:0,duo:null};
X._3={BIO,RULE,BG,REC,PET,PROJ,pend,ruleNow};
wrap('secret',(o,R,sec)=>{const r=R();pend.bio=BIOK[Math.floor(r*BIOK.length)];let s=o(R,sec);if(pend.bio==='dam'&&(s==='smug'||s==='turt'))s=r<.08?'lab':'vill';if(pend.life&&s==='portal')s='vill';return s});
wrap('place',(o,mm,sec,R)=>{o(mm,sec,R);const m=mm.m;
 if(pend.bio==='karst'){let n=0;m.forEach((t,i)=>{if(n<3&&t.t==='beach'&&i!==mm.start&&R()<.5){t.t=R()<.5?'rock':'cliff';n++}})}
 if(pend.bio==='dam')m.forEach(t=>{if(t.t==='wreck')t.t='jungle'});
 if(ruleNow()==='nofresh')m.forEach(t=>{if(t.t==='stream'||t.t==='spring')t.t='jungle'})});
wrap('init',(o,g,opt)=>{o(g,opt);g.bio=pend.bio;g.rule=ruleNow();g.bg=opt.bg||'';g.life=pend.life?1:0;g.duo=pend.duo;pend.duo=null;
 ING.forEach(k=>{if(g.inv[k]==null)g.inv[k]=0});g.pet=null;g.pj=null;
 (BGP[g.bg]||[]).forEach(k=>g.pkc[k]=1);if(g.bg==='office')g.st.m+=10;if(g.bg==='soldier')g.st.e=Math.min(100,g.st.e+15);if(g.bg==='med')g.inv.kit=1;
 if(g.rule==='nolight'){g.inv.lighter=0}
 const wx=g.wx;for(let d=1;d<wx.length;d++){const R=((g.seed>>>0)*(d+7)%997)/997;
  if(g.bio==='anda'&&wx[d]==='cloud'&&R<.25)wx[d]=R<.08?'storm':'rain';
  if(g.bio==='cold'){if(wx[d]==='storm')wx[d]='cloud';if(wx[d]==='hot')wx[d]='calm'}
  if(g.rule==='monsoon'&&wx[d]!=='storm'&&R<.6)wx[d]='rain';if(g.rule==='nofresh'&&wx[d]==='cloud'&&R<.3)wx[d]='rain'}
 if(g.bio==='dam'){g.sc='dam'}
 log(`${BIO[g.bio].ic} เกาะแบบ: ${BIO[g.bio].n} — ${BIO[g.bio].d}`,'n');log(`${RULE[g.rule].ic} กฎสัปดาห์นี้: ${RULE[g.rule].n}`,'n');if(g.bg)log(`${BG[g.bg][0]} คุณคือ${BG[g.bg][1]}`,'n')});
SC.dam={ic:'🏞️',n:'ล่องแพในเขื่อน',cp:['keng'],inv:{rope:1,bottle:2,lighter:1},ph:18,x:'ทริปแพพักในอ่างเก็บน้ำกลางป่า พายุฝนกลางดึกพัดแพขาดจากหลัก ลอยไปชนเกาะกลางเขื่อนที่ไม่มีใครอยู่ รอบตัวมีแต่น้ำจืดกับป่าทึบ คลื่นไม่มี แต่ก็ไม่มีเรือผ่านสักลำ'};
wrap('upgrade',(o,g)=>{o(g);ING.forEach(k=>{if(g.inv[k]==null)g.inv[k]=0});if(!g.bio)g.bio='gulf';if(!g.rule)g.rule=ruleNow()});
// สัตว์ทะเลไม่มีในเขื่อน
const SEA=['dolphin','whale','tnet','clam','squid','reef','burma','moken','moken2','divet','pkg','pkgm','school','jelly','sandb','bottle','wash','wave','plane'];
POOL.forEach(e=>{if(SEA.includes(e.id)){const w0=e.w;e.w=()=>RUN()&&RUN().bio==='dam'?0:w0()}});

// ---------------------------------------------------------------- เลือกของ → เลือกพื้นหลัง
wrap('pickItem',(o,cb)=>{const r0=o(it=>{const M=$$('isMain');if(!M)return cb(it);X._pk2=bg=>cb(Object.assign({},it,{bg}));
 M.innerHTML=`<button class="isX" data-a="x">✕</button><h2>🧑 คุณเป็นใคร</h2><div class="sub">พื้นหลังเปลี่ยนทักษะติดตัวในรอบนี้</div>
 <div class="itg">${Object.keys(BG).map(k=>`<button class="ab w gh" data-a="xbg" data-v="${k}">${BG[k][0]} ${BG[k][1]}<small>${BG[k][2]}</small></button>`).join('')}</div>`});
 if(ruleNow()==='nolight'){const b=document.querySelector('#isMain [data-a="xit"][data-v="lighter"]');if(b){b.disabled=true;b.insertAdjacentHTML('beforeend','<small>🚫 สัปดาห์นี้ไฟแช็กเปียกหมด</small>')}}return r0});

// ---------------------------------------------------------------- ทุกวัน
wrap('daily',o=>{o();const g=RUN(),w=g.wx[g.day-1];
 if(g.bio==='dam'){add('w',8);add('f',-3);if(!g.b.lit)add('m',-2)}
 if(g.bio==='cold'){add('e',-3);if(!g.b.lit)add('m',-2);add('w',4)}
 if(g.bio==='anda'&&ch(.2)){eat('f',5)}
 if(g.rule==='feast')eat('f',4);if(g.rule==='monsoon'&&!g.b.shel)add('e',-3);
 if(g.rule==='liars'&&g.cp.length&&ch(.1)){add('f',-8);log('🎭 เช้านี้เสบียงหายไปส่วนหนึ่ง ไม่มีใครยอมรับ (อิ่ม −8)','b')}
 if(g.bg==='office')add('m',1);if(g.bg==='soldier')add('e',1);if(g.bg==='chef')eat('f',2);if(g.bg==='med'&&g.st.e<40)add('e',3);
 // สัตว์เลี้ยง
 const p=g.pet;if(p){if(p.k==='dog'){add('m',2);if(ch(.25)){eat('f',6);inv('crab',ch(.5)?1:0);log(`🐕 ${PET.dog.n}คาบปูมาวางหน้าเพิง (อิ่ม +6)`,'g')}}
  if(p.k==='monkey'){add('m',1);if(ch(.22)){const it=pk(['wood','vine','coco','bottle']);inv(it,1);log(`🐒 ${PET.monkey.n}ขโมย ${IT[it][0]} ${IT[it][1]} มาจากไหนไม่รู้`,'g')}}
  if(p.k==='parrot'){add('m',3);if(ch(.2))log(`🦜 ${PET.parrot.n}: "${pk(['ช่วยด้วย! ช่วยด้วย!','หิวแล้ว หิวแล้ว','กลับบ้าน กลับบ้าน',(g.cp[0]?cpN(g.cp[0].k):'สวัสดี')+'!','ข้าวมันไก่!'])}"`)}}
 // ใจแตก
 if(g.st.m<20)g.f.lowM=(g.f.lowM|0)+1;else g.f.lowM=0;if(g.f.lowM>=3&&!g.f.brk){g.f.brk=1;log('🧠 ใจคุณเริ่มแตกสลาย… บางสิ่งที่เห็นอาจไม่ตรงกับความจริง','b')}if(g.f.brk&&g.st.m>=40){g.f.brk=0;log('🧠 ใจค่อยๆ กลับมาเป็นของคุณอีกครั้ง','g')}
 // โปรเจกต์โดนพายุ
 if(g.pj&&g.pj.p<PROJ[g.pj.k].need&&w==='storm'&&!g.b.shel&&g.pj.p>0){g.pj.p=Math.max(0,g.pj.p-2);log(`🌩️ พายุพัด${PROJ[g.pj.k].n}เสียหาย (งาน −2)`,'b')}
 if(g.pj&&g.pj.k==='beacon'&&g.pj.p>=PROJ.beacon.need&&!g.f.resc&&ch(.08+(pkOn('lucky')?.04:0))){g.f.resc=1;g.f.rescAt=g.day+1;g.f.rescBy='beacon';log('🗼 คืนนั้นมีเรือเลี้ยวหัวเข้าหาแสงประภาคาร!','g')}});
// ---------------------------------------------------------------- ฉากจบ
wrap('endKey',(o,k)=>{const g=RUN();if(g&&g.f.rescBy==='beacon'&&k==='rescue')return'beacon';if(g&&g.pet&&g.pet.k==='dog'&&g.pet.b>=4&&k==='rescue'&&ch(.35))return'pet';return o(k)});

// ---------------------------------------------------------------- เหตุการณ์ใหม่
const EV3=[
 // ① เกาะแต่ละแบบ
 {id:'swift',once:1,w:()=>RUN().bio==='karst'&&G.day>3?14:0,f:()=>ev('🪺 รังนกนางแอ่นในถ้ำ','ผนังถ้ำสูงลิบมีรังนกนางแอ่นสีขาวเกาะเต็ม คนเก็บรังนกเคยปีนไม้ไผ่ขึ้นไปแบบนี้',[
  O('🧗 ปีนเก็บรังนก',()=>{add('e',-14);if(ch(.6)){eat('f',20);add('m',8);done('ต้มรังนกกับน้ำฝน รสชาติจืดๆ แต่รู้สึกเหมือนเป็นเศรษฐี (อิ่ม +20)','g')}else{add('e',-12);done('ไม้ไผ่หัก ร่วงลงมาหลังกระแทกหิน (แรง −26)','b')}}),O('🦇 หลบฝนในถ้ำเฉยๆ',()=>{add('e',10);done('ถ้ำเย็นสบาย นอนพักทั้งบ่าย (แรง +10)')})])},
 {id:'kayak',once:1,w:()=>RUN().bio==='karst'&&G.day>5&&!G.f.resc?6:0,f:()=>ev('🛶 นักท่องเที่ยวพายคายัค','กลุ่มนักท่องเที่ยวพายคายัคลอดถ้ำทะลุ ห่างไปไม่ถึงร้อยเมตร ไกด์เป่านกหวีดเสียงดัง',[
  O('📣 ตะโกนสุดเสียง',()=>{if(ch(.55)){G.f.etxt='ไกด์คายัคได้ยินเสียงสะท้อนในถ้ำ พาเรือเข้ามาหา นักท่องเที่ยวฝรั่งให้น้ำเกลือแร่ทั้งแพ็ก แล้วเรือหางยาวของทัวร์ก็มารับทุกคน';return finish('rescue')}done('เสียงก้องในถ้ำจนฟังไม่ออก เรือพายลอดถ้ำหายไป','b')})])},
 {id:'damfish',w:()=>RUN().bio==='dam'&&G.st.f<55?12:0,f:()=>ev('🎣 ปลาน้ำจืด','ริมเกาะมีปลานิลกับปลาช่อนว่ายวนตามตอไม้ใต้น้ำ',[O('🎣 ตกปลา',()=>A.F_fish()),O('🪤 ทำลอบดักปลา (ไม้ +เถาวัลย์)',()=>{if((G.inv.wood|0)>=2&&(G.inv.vine|0)>=1){inv('wood',-2);inv('vine',-1);G.b.ctrap=1;done('ลอบไม้ไผ่วางตามตอไม้ ทุกเช้ามีโอกาสได้ปลา (นับเป็นกับดัก)','g')}else done('วัสดุไม่พอ ต้องไปหาไม้กับเถาวัลย์ก่อน','b')})])},
 {id:'damvil',once:1,w:()=>RUN().bio==='dam'&&G.day>6?8:0,f:()=>ev('⛪ หลังคาโบสถ์ใต้น้ำ','น้ำลดลงจนเห็นยอดหลังคาโบสถ์เก่าโผล่พ้นน้ำ หมู่บ้านทั้งหมู่บ้านจมอยู่ใต้เขื่อนนี้',[O('🙏 กราบไหว้ขอให้รอด',()=>{add('m',14);G.f.blest=1;done('มีเสียงระฆังแว่วๆ จากใต้น้ำ หรือคุณคิดไปเอง (ใจ +14)','g')}),O('🏊 ดำลงไปดู',()=>{add('e',-10);inv('bottle',1);inv('rope',1);done('ในโบสถ์มีขวดกับเชือกเก่าที่ยังใช้ได้','g')})])},
 {id:'coldn',w:()=>RUN().bio==='cold'&&!G.b.lit&&G.day>2?10:0,f:()=>ev('🥶 ลมเหนือกลางดึก','ลมหนาวพัดทั้งคืน ฟันกระทบกันจนนอนไม่หลับ',[O('🫂 นอนเบียดกันทุกคน',()=>{add('m',6);G.cp.forEach(c=>c.tr++);done('อุ่นขึ้นนิดหน่อย และสนิทกันขึ้น (ใจ +6)','g')}),O('🪵 ลุกไปหาไม้มาก่อไฟ',()=>{add('e',-10);inv('wood',2);done('ได้ไม้มาสองท่อน มือชาไปหมด','g')})])},
 {id:'mantar',once:1,w:()=>RUN().bio==='anda'&&G.day>4?6:0,f:()=>ev('🐟 กระเบนราหู','ฝูงกระเบนราหูบินอยู่ใต้ผิวน้ำ ปีกกว้างเท่ารถเก๋ง',[O('🏊 ลงไปว่ายด้วย',()=>{add('m',20);add('e',-8);done('มันว่ายวนรอบตัวคุณเหมือนอยากเล่นด้วย (ใจ +20)','g')}),O('👀 ดูจากโขดหิน',()=>{add('m',10);done('สวยจนพูดไม่ออก (ใจ +10)','g')})])},
 // ③ พื้นหลัง
 {id:'bgof',once:1,w:()=>RUN().bg==='office'&&G.day>3?14:0,f:()=>ev('📊 Excel ในหัว','คุณนั่งคำนวณในหัวว่าน้ำกับอาหารที่มีจะพอกี่วัน แล้ววาดตารางบนทราย',[O('📋 จัดตารางแบ่งเสบียงให้ทุกคน',()=>{add('m',8);add('w',8);G.cp.forEach(c=>c.tr++);done('ทุกคนทำตามตาราง ไม่มีใครแย่งกันอีก (ใจ +8 น้ำ +8)','g')})])},
 {id:'bgso',once:1,w:()=>RUN().bg==='soldier'&&G.day>2?14:0,f:()=>ev('🪖 ลาดตระเวน','ครูฝึกเคยสอนวิธีลาดตระเวนเป็นตาราง ไม่เดินมั่ว',[O('🧭 สำรวจแบบทหาร',()=>{const fr=[...frontier()];for(let i=0;i<2&&fr.length;i++){const j=fr.splice(Math.floor(rr()*fr.length),1)[0];G.map[j].k=1}add('e',-8);done('เปิดแผนที่ได้สองจุดในวันเดียว','g')})])},
 {id:'bgch',once:1,w:()=>RUN().bg==='chef'&&G.day>3?14:0,f:()=>ev('👨‍🍳 ครัวกลางหาด','ไม่มีกระทะ ไม่มีเครื่องปรุง แต่คุณเป็นเชฟ',[O('🔥 ทำเตาหินอบ',()=>{G.f.oven=1;add('e',-8);add('m',8);done('เตาหินพร้อม อาหารทุกมื้อหลังจากนี้อร่อยขึ้น (ใจ +8)','g')})])},
 {id:'bgmd',once:1,w:()=>RUN().bg==='med'&&G.cp.length&&G.day>4?12:0,f:()=>{const c=pk(G.cp);ev('🩺 หัวใจหยุดเต้น?',`${cpN(c.k)}ล้มลงตอนแบกไม้ หายใจเบาจนแทบไม่รู้สึก`,[O('🫀 ปั๊มหัวใจตามที่เรียนมา',()=>{add('e',-12);c.tr+=3;done(`นับหนึ่งถึงสามสิบ ซ้ำไปซ้ำมา จนกระทั่ง${cpN(c.k)}สำลักน้ำออกมาแล้วลืมตา ทุกคนร้องไห้`,'g')})])}},
 {id:'bgfi',once:1,w:()=>RUN().bg==='fisher'&&G.day>3?14:0,f:()=>ev('🎣 อ่านน้ำ','น้ำเปลี่ยนสีเป็นเขียวเข้ม นกนางนวลบินวนต่ำ — พ่อเคยบอกว่าแบบนี้ปลาเข้า',[O('🎣 ลงอวนมือเดี๋ยวนี้',()=>{eat('f',26);inv('fishr',2);done('ได้ปลาเต็มเสื้อ (อิ่ม +26 · ปลาสด +2)','g')})])},
 // ⑤ วัตถุดิบ
 {id:'forage',w:()=>ING.filter(k=>(G.inv[k]|0)>0).length<2&&G.day>2?7:0,f:()=>ev('🧺 หาวัตถุดิบ','อยากกินอะไรที่ดีกว่าปลาย่างเปล่าๆ',[
  O('🌿 หาใบเตยกับสมุนไพร',()=>{add('e',-6);inv('pandan',1);if(ch(.5))inv('herb',1);done('ได้ใบเตยหอมๆ'+(G.inv.herb?' กับสมุนไพร':''),'g')}),
  O('🥚 หาไข่นกตามพุ่มไม้',()=>{add('e',-8);const n=ch(.6)?2:1;inv('egg',n);done(`ได้ไข่นก ${n} ฟอง`,'g')}),
  O('🪸 งมสาหร่ายตามโขดหิน',()=>{add('e',-6);inv('kelp',1);if(ch(.5))inv('crab',1);done('ได้สาหร่ายกำใหญ่'+(G.inv.crab?' กับปูอีกตัว':''),'g')})])},
 // ⑥ สัตว์เลี้ยง
 {id:'pdog',once:1,w:()=>!G.pet&&G.day>3?6:0,f:()=>ev('🐕 หมาจรว่ายมาเกยหาด','หมาพันทางตัวผอมมีด่างที่ตา ว่ายมาจากไหนไม่รู้ ยืนตัวสั่นมองกองไฟของคุณ',[
  O('🍖 แบ่งอาหารให้',()=>{add('f',-8);G.pet={k:'dog',b:1};add('m',10);done('มันกินหมดในสองคำ แล้วนอนขดข้างเท้าคุณ ตั้งชื่อว่า "เจ้าด่าง" (อิ่ม −8 · ใจ +10)','g')}),O('👋 ไล่ไป',()=>done('มันเดินหางตกหายเข้าป่า'))])},
 {id:'pmon',once:1,w:()=>!G.pet&&G.day>5&&known('palm')?6:0,f:()=>ev('🐒 ลิงที่ชอบมะพร้าว','ลิงแสมตัวเล็กแอบมาขโมยมะพร้าวทุกวัน วันนี้มันนั่งมองคุณใกล้ๆ',[
  O('🥥 ยื่นเนื้อมะพร้าวให้',()=>{add('f',-5);G.pet={k:'monkey',b:1};add('m',8);done('มันรับไปแล้วไม่ยอมไปไหน ตั้งชื่อว่า "เจ้าจ๋อ" (ใจ +8)','g')}),O('🪨 ไล่',()=>done('มันแลบลิ้นใส่แล้วหนีไป'))])},
 {id:'ppar',once:1,w:()=>!G.pet&&G.day>6?(RUN().bio==='karst'||RUN().bio==='anda'?7:4):0,f:()=>ev('🦜 นกแก้วพูดได้','นกแก้วสีเขียวเกาะกิ่งไม้แล้วตะโกน "ช่วยด้วย! ช่วยด้วย!" ด้วยเสียงคน — มันเคยเป็นนกเลี้ยงของใครสักคนบนเกาะนี้',[
  O('🌰 ล่อด้วยเมล็ดไม้',()=>{G.pet={k:'parrot',b:1};add('m',12);done('มันบินมาเกาะไหล่คุณ แล้วพูดว่า "กินข้าวยัง" ตั้งชื่อว่า "เจ้าเขียว" (ใจ +12)','g')}),O('😨 ขนลุก ไม่ยุ่ง',()=>{add('m',-4);done('มันตะโกน "ช่วยด้วย" ไปทั้งคืน','b')})])},
 {id:'ppet',w:()=>G.pet&&G.pet.b>=3&&!G.f.petArc?14:0,f:()=>{const p=G.pet;G.f.petArc=1;
  if(p.k==='dog')return ev('🐕 เจ้าด่างเห่าไม่หยุด','กลางดึกเจ้าด่างเห่าใส่ความมืดไม่หยุด แล้วพุ่งเข้าไปในพุ่มไม้ ได้ยินเสียงหมูป่าร้องลั่น',[O('🔦 วิ่งตามไปช่วย',()=>{add('e',-10);p.b+=2;done('หมูป่าวิ่งหนีไปแล้ว เจ้าด่างขาเจ็บแต่หางกระดิกไม่หยุด มันปกป้องแคมป์ทั้งคืน','g')})]);
  if(p.k==='monkey')return ev('🐒 เจ้าจ๋อพาไป','เจ้าจ๋อดึงชายเสื้อคุณแล้ววิ่งนำเข้าป่า หันมารอเป็นระยะ',[O('👣 ตามไป',()=>{const i=G.map.findIndex(x=>(x.t==='palm'||x.t==='spring')&&!x.k);if(i>=0)G.map[i].k=1;eat('f',14);add('w',14);p.b++;done('มันพาไปดงมะพร้าวลับที่ไม่มีใครเคยเห็น (อิ่ม +14 น้ำ +14)','g')})]);
  return ev('🦜 เจ้าเขียวพูดประโยคใหม่','เจ้าเขียวพูดประโยคยาวที่ไม่เคยพูด "ข้างหลังหิน ข้างหลังหิน เจ้านายซ่อนไว้ข้างหลังหิน"',[O('🔍 ค้นหลังโขดหินใหญ่',()=>{inv('kit',1);inv('lighter',1);p.b++;done('หลังโขดหินมีกล่องเหล็กของเจ้าของเก่า ข้างในมีชุดปฐมพยาบาลกับไฟแช็ก! (ไม่สนกฎสัปดาห์)','g')})])}},
 // ⑦ ใจแตก
 {id:'wil',once:1,w:()=>G.f.brk&&G.day>4?30:0,f:()=>ev('🥥 พี่มะพร้าว','คุณวาดหน้ายิ้มบนลูกมะพร้าวด้วยถ่าน มันมองคุณกลับ แล้วพูดว่า "นายเหนื่อยแล้วนะ นั่งก่อนสิ"',[
  O('🗣️ นั่งคุยกับพี่มะพร้าว',()=>{G.f.wil=1;add('m',16);done('พี่มะพร้าวฟังทุกเรื่อง ไม่เคยขัด ไม่เคยตัดสิน (ใจ +16) · เพื่อนๆ มองคุณแปลกๆ','n');G.cp.forEach(c=>c.tr--)}),
  O('🔥 โยนเข้ากองไฟ',()=>{add('m',-6);done('ลูกมะพร้าวแตกเปรี๊ยะในกองไฟ คุณได้ยินเสียงร้องเบาๆ… หรือเปล่า','b')})])},
 {id:'wil2',once:1,w:()=>G.f.wil&&G.f.brk&&G.day>=14?40:0,f:()=>ev('⛵ เรือมารับ… หรือเปล่า','มีเรือลำใหญ่จอดหน้าหาด ทุกคนวิ่งลงน้ำ แต่พี่มะพร้าวกระซิบว่า "อย่าไปเลย เรือนั่นไม่มีจริงหรอก อยู่กับฉันที่นี่"',[
  O('🥥 อยู่กับพี่มะพร้าว',()=>{G.f.etxt='คุณนั่งดูทุกคนขึ้นเรือไป แล้วหันกลับไปคุยกับพี่มะพร้าวต่อ หนึ่งเดือนต่อมาเจ้าหน้าที่กลับมารับคุณ คุณยอมไปแต่ขอเอาลูกมะพร้าวไปด้วย มันยังวางอยู่ข้างเตียงที่โรงพยาบาลจนถึงทุกวันนี้';finish('wil')}),
  O('🏊 วิ่งตามทุกคนลงน้ำ',()=>{if(ch(.5)){G.f.etxt='เรือมีจริง คุณปีนขึ้นเรือทั้งที่ยังสั่น พี่มะพร้าวลอยตามคลื่นอยู่ข้างหลัง คุณไม่กล้าหันไปมอง';return finish('rescue')}G.f.brk=0;add('m',10);done('น้ำทะเลเย็นเฉียบทำให้ตาสว่าง… ไม่มีเรือ ไม่มีใคร มีแต่ตัวคุณกลางน้ำตื้น ใจกลับมาแล้ว (ใจ +10)','n')})])},
 // ⑧ โปรเจกต์ใหญ่
 {id:'proj',w:()=>!G.pj&&G.day>5&&(G.inv.wood|0)>=4?7:0,f:()=>{const L=[];if(known('jungle')&&(has('knife')||G.b.sspear))L.push('canoe');if(known('cliff')&&G.b.fire)L.push('beacon');
  if(!L.length)return done('คุณนั่งคิดถึงงานใหญ่ แต่ยังไม่มีเครื่องมือพอ (ต้องมีมีด/หอกปลายหินสำหรับเรือแคนู หรือรู้จักหน้าผาและมีกองไฟสำหรับประภาคาร)');
  ev('🏗️ งานใหญ่','ทุกคนเริ่มรู้ว่าจะรอเรือผ่านอย่างเดียวไม่ได้ ถึงเวลาทำอะไรสักอย่างที่ใหญ่กว่านี้',L.map(k=>O(`${PROJ[k].ic} เริ่มสร้าง${PROJ[k].n}`,()=>{G.pj={k,p:0};inv('wood',-4);done(`เริ่ม${PROJ[k].n}! ต้องทำงาน ${PROJ[k].need} ครั้ง (ทำได้ตอนกลางคืน 🪓) · พายุอาจพังงานที่ยังไม่เสร็จ`,'g')},0,PROJ[k].d)).concat([O('⏳ ยังก่อน',()=>done('ไว้ค่อยว่ากัน'))]))}},
 {id:'canoego',w:()=>G.pj&&G.pj.k==='canoe'&&G.pj.p>=PROJ.canoe.need?(['calm','hot','cloud'].includes(G.wx[G.day-1])?40:10):0,f:()=>{const w=G.wx[G.day-1];ev('🛶 เรือแคนูพร้อมแล้ว',`เรือที่ขุดมาสิบวันลอยลำได้สวยงาม วันนี้${WX[w].n}`,[
  O('🛶 ออกทะเล',()=>{const p={calm:.9,hot:.8,cloud:.72,rain:.45,storm:.12}[w]+(G.bg==='fisher'?.06:0);if(ch(p)){G.f.etxt='เรือแคนูที่ขุดด้วยมือตัดผ่านคลื่นได้นิ่งกว่าที่คิด ทุกคนผลัดกันพายจนเห็นเกาะใหญ่ที่มีคนอยู่ ชาวประมงที่ท่ามาดูเรือกันทั้งหมู่บ้าน "นี่ขุดเองเหรอ!"';return finish('canoe')}G.pj.p=6;add('e',-20);done('คลื่นซัดเรือพลิก ต้องลากกลับเกาะ ซ่อมอีกสี่วัน (แรง −20)','b')}),O('⏳ รอวันที่ดีกว่า',()=>done('เก็บเรือไว้ใต้ร่มไม้'))])}},
 // ⑨ คนที่สองบนเกาะ (อยู่มาก่อนคุณ)
 {id:'stg1',once:1,w:()=>RUN().day>6&&!G.f.stg?7:0,f:()=>ev('👣 รอยเท้าที่ไม่ใช่ของพวกเรา','รอยเท้าเปล่าขนาดใหญ่เดินวนรอบแคมป์ตอนกลางคืน ข้างกองไฟมีก้างปลาที่ไม่มีใครกิน ใครบางคนอยู่บนเกาะนี้มาก่อนคุณ',[
  O('🙋 ตะโกนทักอย่างเปิดเผย',()=>{G.f.stg='f';G.f.stgD=G.day;add('m',6);done('ชายเคราขาวยาวถึงอกค่อยๆ เดินออกมาจากพุ่มไม้ ยืนมองคุณนานจนน่าอึดอัด แล้วพูดประโยคแรกในรอบหลายปีด้วยเสียงแหบ "ปี… ปีอะไรแล้ว"','g')}),
  O('🫣 แอบตามดูก่อน',()=>{G.f.stg='w';G.f.stgD=G.day;add('e',-6);done('คุณตามเขาไปถึงเพิงใต้หน้าผา ข้างในมีขีดบนหินเรียงเป็นแถวยาวเต็มผนัง นับวันมาแล้วหลายพันขีด','n')}),
  O('🪤 วางกับดัก ไล่ให้พ้นแคมป์',()=>{G.f.stg='h';G.f.stgD=G.day;add('m',-4);done('เช้ามากับดักงับเศษผ้าขาดๆ ไว้ชิ้นหนึ่ง มีเลือดติด เขาจะไม่ลืมคุณ','b')})])},
 {id:'stg2',once:1,w:()=>G.f.stg&&!G.f.stg2&&RUN().day>=(G.f.stgD|0)+2?30:0,f:()=>{G.f.stg2=1;const k=G.f.stg;
  if(k==='f')return ev('🧔 ลุงเครายาว','เขาชื่อ "ทวี" เรือประมงล่มเมื่อนานจนจำปีไม่ได้ เขารู้ว่าน้ำจืดซ่อนอยู่ตรงไหน รู้ว่าปูตัวไหนกินไม่ได้ แต่ทุกเย็นเขาจะเดินไปยืนนิ่งๆ ที่ปลายแหลมคนเดียว',[
   O('🧭 ให้เขาสอนวิธีรอดบนเกาะ',()=>{add('w',18);eat('f',12);G.f.stgOK=1;done('สามวันกับลุงทวีสอนคุณมากกว่าที่เรียนมาทั้งชีวิต (น้ำ +18 · อิ่ม +12)','g')}),
   O('🌅 ไปยืนเป็นเพื่อนที่ปลายแหลม',()=>{add('m',14);G.f.stgOK=1;done('เขาเล่าว่ายืนรอลูกสาวที่ตอนนั้นอายุเจ็ดขวบ ป่านนี้คงมีลูกแล้ว เขาไม่รู้ว่ายังมีใครรออยู่ไหม (ใจ +14)','n')})]);
  if(k==='w')return ev('🪦 สิ่งที่เขาฝังไว้','คุณแอบเห็นเขาขุดหลุมใต้ต้นสนทะเล วางห่อผ้าลงไปอย่างเบามือแล้วนั่งร้องไห้ ห่อผ้านั้นมีขนาดเท่าเด็กคนหนึ่ง',[
   O('🚶 ออกไปนั่งข้างเขา',()=>{add('m',8);G.f.stg='f';G.f.stgOK=1;done('เขาไม่ไล่คุณ ห่อผ้านั้นคือตุ๊กตาที่เขาเย็บจากใบลาน เย็บใหม่ทุกปีในวันเกิดลูกสาวที่ไม่ได้เจอ','n')}),
   O('🔙 ถอยกลับเงียบๆ',()=>{add('m',-4);done('คุณกลับไปที่แคมป์ แต่ภาพนั้นติดตาไปทั้งคืน','n')})]);
  return ev('🌙 คืนที่เสบียงหาย','เช้าตื่นมาเสบียงครึ่งหนึ่งหายไป รอยเท้าเปล่าขนาดใหญ่ลากไปทางหน้าผา ข้างกองไฟมีเศษผ้าเปื้อนเลือดชิ้นเดียวกับที่ติดกับดัก วางไว้เหมือนจงใจ',[
   O('⚔️ ตามไปเอาคืน',()=>{if(ch(.5)){eat('f',10);add('m',-6);done('คุณเจอเขานอนไข้ขึ้นในเพิง แผลจากกับดักเน่าไปถึงเข่า คุณเอาของคืนมา ไม่มีใครพูดอะไร','b')}else{add('e',-14);add('m',-6);done('เขารู้จักเกาะนี้ดีกว่าคุณ คุณกลับมาพร้อมรอยหินฟาดที่ขมับ','b')}}),
   O('🍖 วางอาหารไว้ที่ปลายทาง แทนคำขอโทษ',()=>{eat('f',-8);G.f.stg='f';G.f.stgOK=1;add('m',6);done('อาหารหายไปตอนกลางคืน เช้าวันต่อมามีปลาสามตัวกับสมุนไพรทาแผลวางอยู่ตรงเดิม','g')})])}},
 {id:'stg3',once:1,w:()=>G.f.stgOK&&RUN().day>=(G.f.stgD|0)+6?24:0,f:()=>ev('🤒 ลุงทวีไม่ลุกจากเพิง','ไข้ขึ้นสามวันแล้ว เขาเรียกคุณเข้าไปแล้วยื่นหินแบนที่ขูดเป็นแผนที่ให้ "ทางลงหน้าผาที่คลื่นไม่ซัด ข้าใช้เวลาสิบปีถึงหาเจอ"',[
   O('💊 แบ่งยาที่มีให้เขา',()=>{if((G.inv.kit|0)>0)inv('kit',-1);add('m',10);if(ch(.4)){G.f.stgLive=1;done('ไข้ลดตอนเช้ามืด เขาลืมตามาแล้วขอข้าวกิน ถ้าเรือมา เขาจะได้กลับไปตามหาลูกสาว','g')}else done('ยาช่วยได้แค่ให้เขาหลับสบาย เขาจากไปตอนพระอาทิตย์ขึ้น ปากยังพึมพำชื่อลูกสาว คุณฝังเขาข้างตุ๊กตาใบลาน (ใจ +10)','n')}),
   O('🗺️ รับแผนที่ แล้วอยู่เป็นเพื่อนจนจบ',()=>{add('m',-8);add('w',10);eat('f',10);done('คุณจับมือเขาจนมันเย็นลง แผนที่หินพาคุณไปเจอแอ่งน้ำกับดงหอยที่เขาไม่เคยบอกใคร (น้ำ +10 · อิ่ม +10 · ใจ −8)','n')})])},
];
EV3.forEach(e=>POOL.push(e));

// ---------------------------------------------------------------- กลางคืน: ทำอาหาร · เล่นกับสัตว์ · โปรเจกต์ · ฝากของ
const N=_.NIGHT;
N.cook={ic:'🍳',n:'ทำอาหาร',s:'รวมวัตถุดิบเป็นเมนู',ok:()=>G.b.lit&&ING.filter(k=>(G.inv[k]|0)>0).reduce((s,k)=>s+(G.inv[k]|0),0)>=2,f:()=>cookOpen()};
N.pet={ic:'🐾',n:'เล่นกับสัตว์เลี้ยง',s:'ใจ + · ผูกพัน +',ok:()=>!!G.pet,f:()=>{const p=G.pet;p.b=(p.b|0)+1;add('m',6);done(`${PET[p.k].ic} เล่นกับ${PET[p.k].n}จนดึก (ใจ +6 · ผูกพัน ${p.b})`,'g')}};
N.proj={ic:'🪓',n:'ทำงานโปรเจกต์',s:'งานใหญ่ +1 · แรง −8',ok:()=>G.pj&&G.pj.p<PROJ[G.pj.k].need,f:()=>{add('e',-8);G.pj.p++;const P=PROJ[G.pj.k];if(G.pj.p>=P.need)return done(`${P.ic} ${P.n}เสร็จแล้ว!${G.pj.k==='beacon'?' ไฟลุกโชนบนหน้าผาทุกคืน':''}`,'g');done(`${P.ic} ${P.n} ${G.pj.p}/${P.need}`,'g')}};
N.duo={ic:'📦',n:'ฝากของให้เพื่อนอีกฝั่ง',s:'ส่งของ/ข้อความข้ามเกาะ',ok:()=>!!(G.duo&&G.duo.c),f:()=>duoSend()};
// ส่องปู → ได้ปูสด
{const c0=N.crab.f;N.crab.f=()=>{const n0=G.st.f;c0();if(G.st.f>n0)inv('crab',1)}}
wrap('catch',(o,n)=>{o(n);inv('fishr',1)});
// สูตรอาหาร
const RCP=()=>LG('murim_isle_rcp',{})||{};
function canCook(r){return Object.entries(REC[r].need).every(([k,n])=>(G.inv[k]|0)>=n)&&(!REC[r].chef||G.bg==='chef')}
function cookOpen(){const known0=RCP(),L=Object.keys(REC).filter(canCook);
 const o=L.map(r=>O(known0[r]?`${REC[r].ic} ${REC[r].n}`:`❓ ลองผสม ${Object.keys(REC[r].need).map(k=>IT[k][0]).join('+')}`,()=>cook(r),0,known0[r]?Object.entries(REC[r].e).map(([k,v])=>({f:'อิ่ม',w:'น้ำ',e:'แรง',m:'ใจ'}[k]+' +'+v)).join(' '):'ยังไม่รู้ว่าจะออกมาเป็นอะไร'));
 const raw=ING.filter(k=>(G.inv[k]|0)>0&&k!=='herb');if(raw.length)o.push(O(`🔥 ย่าง${IT[raw[0]][1]}กินเฉยๆ`,()=>{inv(raw[0],-1);eat('f',12);done(`ย่าง${IT[raw[0]][1]}กิน (อิ่ม +12)`)}));
 if(!o.length)o.push(O('🤷 วัตถุดิบยังไม่เข้ากัน',()=>done('ลองหาวัตถุดิบเพิ่ม: ปลาสด ปู มะพร้าว ไข่นก สาหร่าย ใบเตย')));
 ev('🍳 ครัวข้างกองไฟ',`วัตถุดิบที่มี: ${ING.filter(k=>(G.inv[k]|0)>0).map(k=>IT[k][0]+'×'+G.inv[k]).join(' ')||'—'}`,o.slice(0,5))}
function cook(r){const R=REC[r],K=RCP(),first=!K[r];Object.entries(R.need).forEach(([k,n])=>inv(k,-n));const mul=(G.bg==='chef'?1.25:1)*(G.f.oven?1.1:1);
 Object.entries(R.e).forEach(([k,v])=>k==='f'?eat('f',Math.round(v*mul)):add(k,Math.round(v*mul)));G.cp.forEach(c=>c.tr+=0);
 if(!sim()){K[r]=1;LP('murim_isle_rcp',K);G.f.cooked=Object.keys(K).length}
 done(`${R.ic} ${first?'สูตรใหม่! ':''}${R.n} — ทุกคนนั่งล้อมวงกินจนหมดเกลี้ยง`,'g')}

// ---------------------------------------------------------------- ④ แตะแผนที่ไปเอง
const LOCK=/^(⛵|🔦 แสงไฟ|🗳️|🐢 เต่าขึ้น|🌀|👵|💀|🫣|🧴|🤒|🦵|🚶|🥥|🎭|🔨 ข้างกองไฟ|🍳|📦|🛶|🏗️|🌕)/;
const VISIT={stream:['💧 ตักน้ำลำธาร',()=>{add('w',28);done('ตักน้ำลำธารมาจนพอ (น้ำ +28)','g')}],spring:['⛲ ตักน้ำบ่อลับ',()=>{add('w',34);done('น้ำใสเย็นชื่นใจ (น้ำ +34)','g')}],
 palm:['🌴 ปีนมะพร้าว',()=>mg('coco',s=>{add('w',Math.round(10+24*s));if(s>.3)inv('coco',1);done(s>.3?'ได้มะพร้าวอ่อนมาด้วย':'ลื่นลงมา ได้ลูกเดียว',s>.3?'g':'')})],
 mangrove:['🦀 ลุยโคลนหาปู',()=>{add('e',-8);inv('crab',1);eat('f',12);done('ได้ปูแสมกับหอย (อิ่ม +12 · ปู +1)','g')}],nest:['🪺 เก็บไข่นก',()=>{add('e',-10);if(ch(.7)){inv('egg',2);eat('f',8);done('ได้ไข่นกสองฟอง','g')}else done('ลมแรงเกิน ปีนไม่ไหว','b')}],
 rock:['🦪 แกะหอยนางรม',()=>{add('e',-5);eat('f',10);if(ch(.4))inv('kelp',1);done('แกะหอยนางรมกินสดๆ (อิ่ม +10)','g')}],beach:['🪨 เก็บหินกับขวด',()=>{add('e',-5);gath('stone',2);if(ch(.3))inv('bottle',1);done('เก็บหินแบนๆ ได้กองหนึ่ง','g')}],
 jungle:['🪵 หาไม้กับเถาวัลย์',()=>{add('e',-10);gath('wood',2);gath('vine',1);if(ch(.35))inv('pandan',1);done('ได้ไม้ เถาวัลย์'+(G.inv.pandan?' และใบเตย':''),'g')}],
 cave:['🕳️ นอนพักในถ้ำ',()=>{add('e',14);done('ถ้ำเย็นสบาย (แรง +14)','g')}],shrine:['🙏 ไหว้ศาล',()=>{add('m',8);done('ใจสงบขึ้น (ใจ +8)','g')}],camp:['😴 พักที่แคมป์',()=>A.rest()],
 cliff:['⛰️ มองหาเรือจากผา',()=>{add('e',-6);if(G.ph>=6&&ch(.15)){G.f.resc=1;G.f.rescAt=G.day+2;done('ยกมือถือสุดแขน ข้อความหลุดออกไปได้หนึ่งข้อความ! ✓','g')}else done('ทะเลว่างเปล่าทุกทิศ','b')}],
 wreck:['🚢 ค้นซากเรืออีกรอบ',()=>{add('e',-8);if(!G.f.wreck2&&ch(.5)){G.f.wreck2=1;const it=pk(['rope','bottle','torch','kit']);inv(it,1);done(`เจอ ${IT[it][0]} ${IT[it][1]} ในห้องเครื่อง`,'g')}else done('ไม่เหลืออะไรแล้ว')}]};
const dist=i=>Math.abs(i%6-G.pos%6)+Math.abs(((i/6)|0)-((G.pos/6)|0));
function mapOk(){const g=RUN();return g&&!g.end&&g.ev&&!g.rd&&!LOCK.test(g.ev.t||'')&&g.ev.o.length>1&&!g.ev.cls}
function goTo(i){if(!mapOk())return;const m=G.map[i];if(!m||m.t==='sea')return;const fr=frontier();
 if(!m.k&&fr.has(i))return explore(i);
 const V=VISIT[m.t];if(!m.k||!V)return;const c=Math.min(14,dist(i)*3);G.ev=null;add('e',-c);G.pos=i;log(`👣 เดินไป${T[m.t].n}${c?` (แรง −${c})`:''}`);V[1]()}
wrap('afterDraw',o=>{o();const g=RUN();if(!g||g.end)return;
 const tl=document.querySelectorAll('#isMain .map .tl');if(tl.length===36&&mapOk()){const fr=frontier();tl.forEach((d,i)=>{const m=g.map[i];if(m.t==='sea')return;if((m.k&&VISIT[m.t])||(!m.k&&fr.has(i))){d.dataset.a='xgo';d.dataset.v=i;d.classList.add('go')}});
  const mp=document.querySelector('#isMain .map');if(mp&&!document.getElementById('isMpH'))mp.insertAdjacentHTML('beforebegin','<div class="fc" id="isMpH">👆 แตะแผนที่เพื่อเดินไปเอง (ใช้แทนเรื่องของวันนี้ · ไกลยิ่งเหนื่อย)</div>')}
 // ⑦ ใจแตก: ตัวเลือกสลับป้าย
 if(g.f.brk&&g.ev&&g.ev.o.length>1){if(g.ev._sw==null)g.ev._sw=ch(.4)?1:0;if(g.ev._sw){const B=[...document.querySelectorAll('#isMain .ev [data-a="eo"]')];if(B.length>1){const a=B[0].innerHTML;B[0].innerHTML=B[1].innerHTML;B[1].innerHTML=a}}
  const e=document.querySelector('#isMain .ev h3');if(e&&!e.dataset.br){e.dataset.br=1;e.insertAdjacentHTML('beforeend',' <span style="font-size:11px;color:#d0a0ff">🧠 ใจไม่นิ่ง</span>')}}
 if(g.rule==='liars')document.querySelectorAll('#isMain .cpl .tr').forEach(x=>{x.textContent='❓'})});

// ---------------------------------------------------------------- แสดงผลเพิ่ม
const css=document.createElement('style');css.textContent=`#isS .tl.go{cursor:pointer;box-shadow:inset 0 0 0 2px #ffe27aaa}#isS .tl.go:active{transform:scale(.92)}
#isS .bio{font-size:11px;padding:2px 7px;border-radius:999px;background:#ffffff14;white-space:nowrap}#isS .pj{margin:6px 0;padding:7px 10px;border-radius:10px;background:#ffd27a14;border:1px solid #ffd27a44;font-size:12px}
#isS .pj i{display:block;height:7px;border-radius:4px;background:#ffffff18;margin-top:4px;overflow:hidden}#isS .pj i b{display:block;height:100%;background:#ffd27a}
#isS .duo{font-size:12px;padding:8px 10px;border-radius:10px;background:#7ad0ff14;border:1px solid #7ad0ff44;margin:6px 0}#isS .duo input{width:100%;box-sizing:border-box;border-radius:9px;border:1px solid #ffffff33;background:#0004;color:#fff;font:inherit;padding:7px;margin-top:5px}`;document.head.appendChild(css);
wrap('hdHtml',o=>{const g=RUN();return(g&&g.bio?`<span class="bio">${BIO[g.bio].ic} ${BIO[g.bio].n}</span>`:'')+o()});
wrap('extraHtml',o=>{const g=RUN();let h='';
 if(g.pet)h+=`<div class="pj">${PET[g.pet.k].ic} <b>${PET[g.pet.k].n}</b> · ${PET[g.pet.k].d} · ผูกพัน ${'❤️'.repeat(Math.min(5,g.pet.b|0))}</div>`;
 if(g.pj){const P=PROJ[g.pj.k];h+=`<div class="pj">${P.ic} <b>${P.n}</b> ${g.pj.p}/${P.need}<i><b style="width:${Math.min(100,g.pj.p/P.need*100)}%"></b></i></div>`}
 if(g.duo)h+=`<div class="duo">🤝 ติดเกาะคู่ · รหัส <b>${g.duo.c}</b>${g.duo.o?` · อีกฝั่ง: ${g.duo.o.end?(END[g.duo.o.end]?END[g.duo.o.end].ic+' '+END[g.duo.o.end].n:'จบแล้ว'):'วันที่ '+g.duo.o.day}`:' · รอเพื่อนเข้ามา'}</div>`;
 h+=`<div class="fc">${RULE[g.rule]?RULE[g.rule].ic+' '+RULE[g.rule].n:''}${g.bg?` · ${BG[g.bg][0]} ${BG[g.bg][1]}`:''}${ING.some(k=>(g.inv[k]|0)>0)?` · วัตถุดิบ ${ING.filter(k=>(g.inv[k]|0)>0).map(k=>IT[k][0]+'×'+g.inv[k]).join(' ')}`:''}</div>`;
 return h+o()});
wrap('introHtml',o=>{const td=tdThai(),R=A.rngOf(td^0x51ED);R();R();const b=BIOK[Math.floor(R()*BIOK.length)],ru=RULE[ruleNow()];
 return`<div class="card"><b>เกาะวันนี้เป็นแบบ</b> ${BIO[b].ic} ${BIO[b].n} — <span style="opacity:.8">${BIO[b].d}</span><br><b>กฎสัปดาห์นี้</b> ${ru.ic} ${ru.n} — <span style="opacity:.8">${ru.d}</span></div>
 <button class="ab w gh" data-a="xduo" style="width:100%">🤝 ติดเกาะคู่กับเพื่อน <small>ส่งลิงก์ให้เพื่อน เล่นเกาะเดียวกันคนละฝั่ง ฝากของให้กันได้</small></button>
 <div id="isDuoBox"></div>`+o()});
wrap('endHtml',o=>{const g=RUN();let h='';
 if(g.life)h+=`<button class="ab w hot" data-a="xlife" style="width:100%;margin-bottom:8px">↩ กลับสู่ชีวิต</button>`;
 if(g.end==='dead'&&g.daily&&!g.life)h+=`<div class="card btl"><b>🪦 คำสุดท้ายบนเกาะ</b><div class="note" style="text-align:left;margin:2px 0 6px">ผู้เล่นคนอื่นบนเกาะวันนี้อาจเจอโครงกระดูกของคุณพร้อมข้อความนี้</div><textarea id="isGh" rows="2" maxlength="80" placeholder="เช่น อย่ากินเห็ดแดง…"></textarea><button class="ab w gh" data-a="xgh" style="width:100%;margin-top:6px">🪦 ทิ้งไว้</button></div>`;
 if(g.duo)h+=`<div class="duo" id="isDuoEnd">🤝 อีกฝั่งของเกาะ: ${g.duo.o&&g.duo.o.end?(END[g.duo.o.end]?END[g.duo.o.end].ic+' '+END[g.duo.o.end].n+' · วันที่ '+g.duo.o.day:'จบแล้ว'):'ยังเล่นอยู่…'}</div>`;
 if(g.pet)h+=`<div class="card" style="text-align:center">${PET[g.pet.k].ic} ${PET[g.pet.k].n} ${g.end==='dead'?'นอนเฝ้าหลุมของคุณทุกคืน':'ได้กลับบ้านไปกับคุณด้วย'}</div>`;
 return h+o()});
wrap('onFinish',(o,k,rec)=>{o(k,rec);const g=RUN();if(!g||g.sim)return;
 const t=_.TTL(),give=x=>{if(!t.got[x]){t.got[x]=1;(g.f.ttNew=g.f.ttNew||[]).push(x)}};
 if(Object.keys(RCP()).length>=6)give('chef');if(g.pet&&g.pet.b>=5)give('pet');if(g.end==='canoe')give('canoe');if(g.end==='wil')give('wil');if(g.duo&&g.end!=='dead'&&g.duo.o&&g.duo.o.end&&g.duo.o.end!=='dead')give('duo');LP('murim_isle_tt',t);
 if(g.duo)netPost('dput',{c:g.duo.c,st:{day:g.day,end:g.end,n:myName()}});
 if(g.life&&window._isleLifeCb){try{window._isleLifeCb(g.end,g)}catch(e){}window._isleLifeCb=null;pend.life=0}});
wrap('click',(o,a,v,b,e)=>{
 if(a==='xgo')return goTo(+v);
 if(a==='xbg'){const f=X._pk2;X._pk2=null;if(f)f(v);return}
 if(a==='xlife'){window.isleClose();try{closeM()}catch(x){}return}
 if(a==='xduo')return duoNew();
 if(a==='xduocp'){try{navigator.clipboard.writeText(b.dataset.u);b.textContent='✅ คัดลอกแล้ว'}catch(x){}return}
 if(a==='xduosh'){try{navigator.share({title:'มาติดเกาะด้วยกัน',text:'ติดเกาะเดียวกันคนละฝั่ง ฝากของให้กันได้',url:b.dataset.u})}catch(x){}return}
 if(a==='xduogo'){const s=+b.dataset.s,c=b.dataset.c;pend.duo={c,side:b.dataset.sd||'a'};return startSeeded(s)}
 if(a==='xgh'){const ta=$$('isGh'),m=ta?ta.value.trim():'';if(m.length<2)return;b.disabled=true;const g=RUN();netPost('gput',{d:g.seed,dd:g.day,cz:g.f.cause||'',m,n:myName()}).then(j=>{b.textContent=j&&j.ok?'🪦 ทิ้งไว้แล้ว':'ส่งไม่ได้'});return}
 if(a==='xduosend'){const it=b.dataset.it||'',m=($$('isDuoM')||{}).value||'';duoPut(it,m);return}
 return o(a,v,b,e)});
wrap('onStart',o=>{o();const g=RUN();if(!g||g.sim||g._n3)return;g._n3=1;
 if(g.daily&&!g.life)netPost('gget',{d:g.seed}).then(j=>{if(j&&j.g&&RUN()===g)g.gs=j.g}).catch(()=>{});
 if(g.duo)duoPull()});
wrap('dawn',o=>{const g=RUN();if(g&&g.duo&&!g.sim&&g.day%2===0)duoPull();return o()});
wrap('pre',o=>{if(o())return true;const g=RUN();
 if(g.dq&&g.dq.length){const d=g.dq.shift();if(d.it&&IT[d.it])inv(d.it,1);ev('📦 ของจากอีกฝั่งเกาะ',`ห่อใบตองผูกเถาวัลย์วางอยู่ที่หินใหญ่ตรงกลางเกาะ${d.it&&IT[d.it]?` ข้างในมี ${IT[d.it][0]} ${IT[d.it][1]}`:''}${d.m?` พร้อมข้อความ "${d.m}"`:''}`,[O('🤝 ขอบคุณนะ',()=>{add('m',10);done('รู้ว่ามีคนสู้อยู่อีกฝั่ง ใจก็ไหวขึ้น (ใจ +10)','g')})]);return true}
 if(g.gs&&g.day>=4&&!g.f.gsD){g.f.gsD=1;const s=g.gs;const it=pk(['knife','rope','bottle','torch']);ev('🪦 โครงกระดูกของคนแปลกหน้า',`ใต้ต้นสนทะเลมีโครงกระดูกนั่งพิง ป้ายไม้ข้างตัวสลักว่า "${s.n||'ใครสักคน'} · วันที่ ${s.dd}${s.c?' · '+s.c:''}" และข้อความ: "${s.m}"`,[
  O('🪦 ฝังให้ แล้วเก็บของที่เหลือ',()=>{inv(it,1);add('m',4);done(`คุณฝังเขาไว้ใต้ต้นไม้ ได้ ${IT[it][0]} ${IT[it][1]} · คำของเขาจะช่วยคุณ (ใจ +4)`,'g')})]);return true}
 return false});

// ---------------------------------------------------------------- ⑨ ติดเกาะคู่
function startSeeded(seed){const run=LG('murim_isle_run',null);if(run&&!run.end&&!confirm('ทิ้งรอบที่เล่นค้างไว้แล้วเริ่มใหม่?'))return;
 X.pickItem(opt=>A.startRun(false,Object.assign({},opt,{seed})))}// seed ของห้องคู่ (ไม่ใช่เกาะประจำวัน)
async function duoNew(){const box=$$('isDuoBox');if(!box)return;box.innerHTML='<div class="duo">⏳ กำลังสร้างห้อง…</div>';const j=await netPost('dnew',{});
 if(!j||!j.ok){box.innerHTML='<div class="duo">สร้างห้องไม่ได้ (ต้องต่อเน็ต) ลองใหม่อีกครั้ง</div>';return}
 const u=location.origin+'/?isl='+j.c;box.innerHTML=`<div class="duo">🤝 รหัสห้อง <b>${j.c}</b><br>ส่งลิงก์นี้ให้เพื่อน (ใช้ได้ 7 วัน):<input readonly value="${u}"><div class="acts"><button class="ab gh" data-a="xduocp" data-u="${u}">📋 คัดลอก</button><button class="ab gh" data-a="xduosh" data-u="${u}">📤 แชร์</button></div><button class="ab w hot" data-a="xduogo" data-s="${j.s}" data-c="${j.c}" data-sd="a" style="width:100%;margin-top:6px">🏝️ ลงเกาะเลย</button></div>`}
async function duoJoin(c){const M=$$('isMain');if(M)M.insertAdjacentHTML('afterbegin','<div class="duo" id="isDuoJ">🤝 กำลังเข้าห้อง '+c+'…</div>');const j=await netPost('dget',{c});const J=$$('isDuoJ');
 if(!j||!j.ok){if(J)J.textContent=j&&j.full?'ห้องนี้เต็มแล้ว (2 คน)':'ไม่พบห้องนี้ หรือหมดอายุแล้ว';return}
 if(J)J.innerHTML=`🤝 เข้าห้อง <b>${c}</b> แล้ว · เกาะเดียวกับเพื่อน คนละฝั่ง<button class="ab w hot" data-a="xduogo" data-s="${j.s}" data-c="${c}" data-sd="${j.side}" style="width:100%;margin-top:6px">🏝️ ลงเกาะ</button>`}
async function duoPull(){const g=RUN();if(!g||!g.duo)return;const j=await netPost('dget',{c:g.duo.c});if(!j||!j.ok||RUN()!==g)return;g.duo.o=j.other||null;if(Array.isArray(j.drops)&&j.drops.length){g.dq=(g.dq||[]).concat(j.drops).slice(0,10)}}
function duoSend(){const L=['wood','rope','bottle','fishd','herb','vine','stone','coco','egg','kit','torch','knife'].filter(k=>(G.inv[k]|0)>0).slice(0,5);
 ev('📦 ฝากของไว้ที่หินใหญ่','เลือกของหนึ่งอย่างห่อใบตองไปวางไว้ให้เพื่อนอีกฝั่งเกาะ (เขียนข้อความสั้นๆ แนบได้ในช่องด้านล่าง)',L.map(k=>O(`${IT[k][0]} ${IT[k][1]}`,()=>{inv(k,-1);duoPut(k,'');done(`ห่อ ${IT[k][0]} ${IT[k][1]} วางไว้ให้เพื่อนแล้ว`,'g')})).concat([O('✉️ ส่งแค่ข้อความ "ยังไหวอยู่"',()=>{duoPut('','ยังไหวอยู่ สู้ๆ');done('วางข้อความไว้แล้ว','g')})]))}
function duoPut(it,m){const g=RUN();if(!g||!g.duo)return;netPost('dput',{c:g.duo.c,it,m,day:g.day,st:{day:g.day,end:'',n:myName()}})}
X._3.duoJoin=duoJoin;
wrap('introHtml',o=>{const h=o();if(window._islDuo){const c=window._islDuo;window._islDuo=null;setTimeout(()=>duoJoin(c),50)}return h});

// ---------------------------------------------------------------- ⑪ บทหนึ่งในชีวิตหลัก
X._3.A=A;
return X};
// เรียกได้ก่อน X ถูกสร้าง: เปิดหน้าติดเกาะ → รอ X พร้อม → เลือกของ/พื้นหลัง → เริ่มรอบโหมดชีวิต (ไม่เซฟรอบ · ไม่มีประตูมิติ)
window._isleLife=function(cb){window._isleLifeCb=cb;try{window.isleOpen()}catch(e){}let n=0;const t=setInterval(()=>{n++;try{const X=window._isle&&window._isle.X;
 if(X&&X._3&&document.getElementById('isMain')){clearInterval(t);X._3.pend.life=1;X.pickItem(opt=>X._3.A.startRun(true,Object.assign({},opt,{life:1})))}else if(n>60)clearInterval(t)}catch(e){clearInterval(t)}},150)};
try{wReady('isle3')}catch(e){}
})();
