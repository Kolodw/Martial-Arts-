// ============================================================
// /w/mgsc.js 🎬 ฉากพิกเซลตามมินิเกม (โหลดโดย w/mgfx.js) — วาดเวทีด้านบนของมินิเกมให้ตรงกับเกมที่เล่น
//  ฉากกลาง ~26 แบบ (ถนน ไลฟ์ ตลาด ออฟฟิศ ห้องเรียน ลานประลอง ถ้ำ เตาโอสถ โรงตีเหล็ก ศาลเจ้า ท้องพระโรง ฟ้าดาว พายุ ป่า หน้าผา
//  โรงเตี๊ยม นรก บ้านผี เมืองซอมบี้ เกต/ดันเจี้ยน ยาน ห้องสืบสวน เทศกาล แม่น้ำ บ้าน ห้องกล้องวงจรปิด ครัว)
//  เลือกฉากจาก id เกม (ตาราง ID) แล้วค่อยเดาจากชื่อ/วิธีเล่น (กฎ RX) · ไม่เข้าเลย = คืน null (mgfx ใช้ฉากที่ตัวละครอยู่แทน)
//  วาดบนผ้าใบ 200×40 แล้วขยายแบบพิกเซล · ตัวละครเรา/คนอื่นใช้ svDraw ของเกม · ขยับ ~8 เฟรม/วิ เฉพาะตอนหน้ามินิเกมเปิด
// ============================================================
try{(()=>{
const W=200,H=40;
const ID={
 rider:'road',ugRun:'road',horse:'trail',xpLane:'trail',zbRun:'zombie',rushHour:'train',
 live:'live',xpChat:'live',viral:'live',xlEdit:'live',
 bargain:'market',xpHaggle:'market',ugHaggle:'alley',auction:'auction',lootAuc:'auction',chicken:'stall',
 typing:'office',call:'office',stock:'trade',interview:'meeting',phone:'home',chat:'home',
 mathq:'class',homework:'class',poem:'class',xpFill:'class',
 dummy:'dojo',strike:'arena',jfRing:'ring',ugbox:'ring',svDuel:'arena',mxEdge:'arena',chain:'arena',xpBridge:'cliff',fnElem:'arena',beastread:'arena',jcMoves:'dojo',xlCoach:'dojo',mxLeaf:'dojo',mxHum:'dojo',jkGrind:'dojo',jkPeek:'dojo',drMash:'arena',drTap:'arena',
 breath:'cave',gulp:'cave',core:'cave',mxPain:'cave',heart:'cave',xpTug:'cave',mxRift:'stars',
 furnace:'alchemy',xpDial:'alchemy',jhMix:'alchemy',xpMix:'alchemy',svBone:'alchemy',
 forge:'forge',mxAnvil:'forge',jbBeam:'build',board:'zombie',
 incense:'shrine',ghIncense:'shrine',ghChant:'shrine',exorcise:'shrine',talisman:'shrine',wish:'shrine',xlSeal:'shrine',
 judge:'court',liar:'court',petition:'court',scale:'court',
 stars:'stars',moon:'stars',array:'stars',fnRune:'stars',xaGate:'stars',future:'stars',drSnap:'stars',turning:'stars',
 trib:'storm',xlBolt:'storm',dmMeteor:'storm',xlMeteor:'storm',
 pounce:'forest',howl:'forest',patrol:'forest',bsGrass:'forest',spiritherb:'forest',xlTrack:'forest',torch:'forest',peek:'forest',stampede:'forest',wallshot:'wall',
 climb:'cliff',floor:'cliff',swordfly:'sky',fnWind:'sky',
 cards:'tavern',drink:'tavern',pour:'tavern',ugDeal:'tavern',xPok:'tavern',xpRps:'tavern',lantern:'festival',xGmk:'tavern',
 hlEscape:'hell',hlFire:'hell',hlPact:'hell',
 noturn:'ghost',ghMirror:'ghost',xpGhost:'ghost',xpHaunt:'ghost',whisper:'ghost',hide:'home',
 zbLoot:'zombie',scav:'zombie',nightWatch:'zombie',dmPack:'zombie',dmShare:'zombie',fireSave:'fire',
 huGate:'gate',huMeasure:'gate',dungeon:'gate',mana:'gate',trap:'gate',combo:'gate',crit:'gate',twCombo:'gate',twBoss:'gate',twDoor:'gate',htGate:'gate',fnTrap:'gate',gateboss:'gate',xpWeak:'gate',svRing:'gate',
 skAstro:'space',skHack:'space',skRadar:'space',skGene:'space',rzPack:'space',xlSync:'space',xpParts:'space',
 fgLock:'detect',fgLie:'detect',fgCipher:'detect',xwPiece:'detect',xpDiff:'detect',loopspot:'detect',loopday:'detect',lpTick:'detect',fgTrack:'fog',xpRail:'fog',xlValve:'fog',
 fKrathong:'river',fSongkran:'festival',fAngpao:'festival',xlSplash:'festival',xlAngpao:'festival',xpFire:'festival',xpBalloon:'festival',photo:'home',xpBouquet:'market',
 rzRiver:'river',xFish:'river',xpBreath:'river',
 rzCare:'home',rzUrge:'home',rzMap:'home',xpFeed:'home',
 cctv:'cctv',jgCctv:'cctv',xlHeist:'cctv',sneak:'library',
 xCook:'kitchen',xwCook:'kitchen',jar:'dojo',darts:'dojo',drum:'arena',
 jsJump:'build',rescue:'road',sync:'arena',shBlitz:'arena',xpBeat:'festival',xpBoard:'detect',xpShare:'gate',xpVote:'court',xpScratch:'festival',xpSkip:'meeting',xpBlend:'meeting',xpHide:'live',xpBlind:'arena',
 xwVow:'shrine',xwFate:'stars',xwPairs:'stars',xwProve:'arena',xwSuppress:'gate',xwMask:'festival',mxLoyal:'court',mxGate:'wall',xlMem:'detect',xlTalk:'court',xlTrack2:'forest',
 drSnap2:'stars',xpGhost2:'ghost',tap:null,seq:null,pair:null,lie:'court',alloc:'storm',talk:'meeting'};
// เดาจากข้อความ (ชื่อ + วิธีเล่น + หัวข้อที่เหตุการณ์ส่งมา)
const RX=[[/ถนน|รถ|ไรเดอร์|ซอย|ด่านตรวจ|มอเตอร์/,'road'],[/ม้า|ควบ/,'trail'],[/ไลฟ์|คอมเมนต์|ไวรัล|คลิป|โพสต์/,'live'],[/ตลาด|ต่อราคา|แม่ค้า|ร้านค้า/,'market'],[/ประมูล/,'auction'],
 [/ไก่|ข้าว|อาหาร|ทำกับข้าว|ครัว|ออเดอร์/,'kitchen'],[/งาน|ออฟฟิศ|ลูกค้า|เจ้านาย|หัวหน้า|ประชุม/,'office'],[/สัมภาษณ์|เจรจา|ต่อรอง|คุยกับ/,'meeting'],[/สอบ|การบ้าน|เรียน|คัมภีร์|ตำรา|กลอน|คำคม/,'class'],
 [/ประลอง|ดวล|ศัตรู|สู้|ฟัน|ท่า|หมัด|มวย|ชก/,'arena'],[/ฝึก|หุ่นไม้|ซ้อม/,'dojo'],[/ปราณ|สมาธิ|ลมหายใจ|กลืน|ทะลวง/,'cave'],[/โอสถ|ยา|สมุนไพร|เตา/,'alchemy'],[/ตีดาบ|เหล็ก|ค้อน/,'forge'],
 [/ธูป|ยันต์|คาถา|ศาล|อธิษฐาน|ไหว้|พระ/,'shrine'],[/ฎีกา|ขุนนาง|พิพากษา|คดี|ตัดสิน|ราชสำนัก|ฮ่องเต้/,'court'],[/ดาว|จันทร์|ลิขิต|ชะตา|ทำนาย|ลาง/,'stars'],[/สายฟ้า|ทัณฑ์|อุกกาบาต|พายุ|ภัย/,'storm'],
 [/ป่า|ล่า|สัตว์|รอยเท้า|หญ้า|ฝูง/,'forest'],[/ผา|ไต่|หอคอย|ปีน/,'cliff'],[/กระบี่เหาะ|มังกร|ลม|เหาะ|บิน/,'sky'],[/ไพ่|สุรา|เหล้า|พนัน|โรงเตี๊ยม|ป๊อก/,'tavern'],[/นรก|ปีศาจ|เพลิง/,'hell'],
 [/ผี|วิญญาณร้าย|หลอน|กระซิบ/,'ghost'],[/ซอมบี้|เสบียง|หลุมหลบภัย/,'zombie'],[/ไฟไหม้|กองเพลิง/,'fire'],[/เกต|ดันเจี้ยน|มอนสเตอร์|บอส|สกิล|มานา|ผลึก/,'gate'],[/ยาน|อวกาศ|ดาวเคราะห์|เอเลี่ยน|ต่างดาว|เรดาร์|ยีน/,'space'],
 [/สืบ|หลักฐาน|ปากคำ|รหัส|กุญแจ|จดหมาย|แฟ้ม|หมอก/,'detect'],[/กระทง|สงกรานต์|อั่งเปา|พลุ|เทศกาล|ลูกโป่ง|งานวัด/,'festival'],[/แม่น้ำ|ตกปลา|น้ำ|ดำน้ำ|จระเข้/,'river'],[/กล้องวงจรปิด|ขโมย|เลเซอร์/,'cctv'],[/แม่|บ้าน|ลูก|ครอบครัว|มือถือ|แชท/,'home']];
function pick(id,text){if(id&&Object.prototype.hasOwnProperty.call(ID,id))return ID[id];const t=String(text||'');for(const [r,k] of RX)if(r.test(t))return k;return null}

// ---------- เครื่องมือวาด ----------
let c=null;const R0=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
// กล่องมีมิติแบบฉากเหตุการณ์: ขอบบนสว่าง ขอบล่างมืด ขอบซ้ายสว่างนิด (ยกเว้นแถบยาวเต็มฉาก/สีโปร่ง)
const R=(x,y,w,h,col)=>{R0(x,y,w,h,col);if(w>=4&&h>=3&&w<W*.8&&typeof col==='string'&&col.length===7){R0(x,y,w,1,mix(col,'#ffffff',.22));R0(x,y+h-1,w,1,mix(col,'#000000',.3));R0(x,y+1,1,h-2,mix(col,'#ffffff',.1));R0(x+w-1,y+1,1,h-2,mix(col,'#000000',.15))}};
const BY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
// ฟ้าไล่สีแบบดิทเธอร์ (ตาราง Bayer 4×4) เหมือนฉากหลักของเกม
const sky=(a,b,h=H)=>{const n=5;for(let y=0;y<h;y++){const f=y/Math.max(1,h-1)*n,i=Math.floor(f),fr=f-i;const c0=mix(a,b,Math.min(1,i/n)),c1=mix(a,b,Math.min(1,(i+1)/n));for(let x=0;x<W;x+=4){for(let k=0;k<4;k++){R0(x+k,y,1,1,(BY[y&3][k]/16)<fr?c1:c0)}}}};
function mix(a,b,t){const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
const ground=(y,col,col2)=>{R0(0,y,W,H-y,col);R0(0,y,W,1,mix(col,'#ffffff',.18));for(let yy=y+2;yy<H;yy+=2)for(let x=(yy*7)%5;x<W;x+=9)R0(x,yy,1,1,mix(col,'#000000',.22));if(col2)for(let x=0;x<W;x+=8)R0(x,y,4,1,col2)};
const star=(t,n,y0=0,y1=20)=>{for(let i=0;i<n;i++){const x=(i*53)%W,y=y0+(i*29)%(y1-y0);if((i+Math.floor(t/3))%5)R(x,y,1,1,'#fff6')}};
const win=(x,y,w,h,on)=>{R(x,y,w,h,'#1a1626');R(x+1,y+1,w-2,h-2,on?'#ffd98a':'#3a4a6a')};
const fire=(x,y,s,t)=>{const f=Math.sin(t*1.7+x)*1.2;R(x-s/2,y-s,s,s,'#c8401a');R(x-s/3,y-s*1.4+f,s*.66,s*.8,'#f08a20');R(x-s/6,y-s*1.7+f,s*.33,s*.6,'#ffe070')};
// คนในฉาก (แคชผ้าใบ 28×31 ต่อหน้าตา+อารมณ์)
const PC={};function man(key,lk,x,yb,flip){try{const k=key+'|'+(lk.mood||'');let cv=PC[k];if(!cv){cv=document.createElement('canvas');cv.width=28;cv.height=31;if(typeof svDraw==='function')svDraw(cv,lk);PC[k]=cv;if(Object.keys(PC).length>60)for(const q in PC){if(q!==k){delete PC[q];break}}}
 c.save();if(flip){c.translate(Math.round(x)+28,0);c.scale(-1,1);c.drawImage(cv,0,Math.round(yb-31))}else c.drawImage(cv,Math.round(x),Math.round(yb-31));c.restore()}catch(e){}}
const NPC=(seed,g,age,robe,mood)=>({robe:robe||'#5a4a6a',trim:'#c8a060',skin:['#e8c0a0','#c89a7a','#a87a5a'][seed%3],hair:['#1a1424','#3a2a1a','#6a6a72'][seed%3],age:age||35,g:g||'ชาย',seed,mood:mood||'neutral'});

// ---------- ฉาก: bg(t,s) วาดหลัง · fg(t,s) วาดหน้าตัวละคร · me:[x,yb] ตำแหน่งตัวเรา · s = {ok,bad,low} สถานะตอนนี้ ----------
const SC={
 road:{bg(t){sky('#0e1430','#2a2a48',22);for(let i=0;i<9;i++){const x=(i*26-t*1.5)%220-10;R(x,6+(i*7)%8,14,22-(i*7)%8,'#151a2e');win(x+3,10+(i*7)%8,3,3,(i+Math.floor(t/20))%3>0);win(x+8,16,3,3,i%2)}
   ground(24,'#2b2b33');for(let x=-20;x<W;x+=22)R((x-t*4)%(W+22)+20,31,10,1,'#d8d0a0');R(0,24,W,1,'#5a5a66')},
  fg(t,s){const cx=150-((t*3)%260);R(cx,26,22,8,'#c83a3a');R(cx+3,23,14,4,'#e86a5a');R(cx+2,33,4,3,'#111');R(cx+15,33,4,3,'#111');R(cx-1,28,2,2,'#ffe070');
   R(70,34,5,5,'#111');R(91,34,5,5,'#111');R(71,35,3,3,'#888');R(92,35,3,3,'#888');R(72,30,22,4,'#d84a3a');R(88,26,4,5,'#d84a3a');R(90,24,6,2,'#ccc');R(62,22,10,9,'#e8a030');R(63,23,8,2,'#f0c060');if(s.bad)R(0,0,W,H,'#ff000022')},me:[70,30]},
 trail:{bg(t){sky('#7ab4e0','#d8ecf8',24);R(0,14,W,10,'#6a9a5a');for(let i=0;i<8;i++){const x=(i*31-t)%230-15;R(x,8,6,8,'#3a6a3a');R(x+2,16,2,6,'#5a3a2a')}ground(26,'#a8865a','#8a6a44');for(let i=0;i<5;i++){const x=(i*47-t*4)%240-20;R(x,32,4,3,'#7a7a7a')}},
  fg(t){R(70,30,26,6,'#7a4a2a');R(92,24,6,8,'#7a4a2a');R(72,36,3,4,'#5a3a1a');R(90,36,3,4,'#5a3a1a')},me:[72,30]},
 train:{bg(t){sky('#3a3a4a','#5a5a6a',40);R(0,6,W,26,'#c8c8c0');for(let x=6;x<W;x+=34){R(x,9,24,12,'#2a3a5a');R(x+11,9,2,12,'#888')}ground(32,'#6a6a6a');for(let i=0;i<10;i++){man('crowd'+i,NPC(i,i%2?'หญิง':'ชาย',30+i),i*21-6,38)}},me:[86,38]},
 live:{bg(t,s){sky('#2a1a2a','#3a2436',40);R(0,30,W,10,'#4a3428');R(14,6,22,24,'#3a2a3a');for(let i=0;i<5;i++)R(16+i*4,8,3,18,['#d86a8a','#6ab4d8','#e8d06a','#8ad86a','#c88ae8'][i]);
   R(150,8,18,18,'#0000');c.strokeStyle='#fff8e0';c.lineWidth=2;c.beginPath();c.arc(124,16,9,0,7);c.stroke();R(123,25,2,10,'#888');R(119,13,10,6,'#1a1a2a');R(120,14,8,4,s.ok?'#8af0a0':'#4a8ac8');
   R(160,22,14,10,'#c8a06a');R(176,24,12,8,'#b8905a');R(6,2,22,6,'#e0303a');c.fillStyle='#fff';c.font='5px monospace';c.fillText('LIVE',9,7);
   for(let i=0;i<4;i++){const y=(36-((t*1.4+i*9)%34));R(140+i*3,y,8,3,i%2?'#203a2a':'#3a2020')}},me:[84,38]},
 market:{bg(t){sky('#f0c890','#f8e0b0',16);for(let i=0;i<5;i++){const x=i*44-6;for(let k=0;k<8;k++)R(x+k*5,8,5,5,k%2?'#e8e0d0':'#d84a3a');R(x,13,40,1,'#8a3a2a');R(x+2,14,2,16,'#6a4a2a');R(x+36,14,2,16,'#6a4a2a');R(x,22,40,8,'#8a6a44')}
   ground(30,'#a89878');for(let i=0;i<6;i++){R(14+i*7,19,5,3,['#e8a030','#6ac85a','#d84a3a'][i%3])}man('vendor',NPC(8,'หญิง',48,'#7a3a4a'),118,30)},me:[70,38]},
 alley:{bg(t){sky('#14101e','#2a2236',40);R(0,4,40,30,'#2a2a3a');R(160,4,40,30,'#2a2a3a');R(60,2,6,4,'#ffd98a');R(0,30,W,10,'#1e1e26');man('boss',NPC(2,'ชาย',45,'#1a1a1a'),120,38,1);man('goon',NPC(5,'ชาย',30,'#2a2a2a'),142,38,1)},me:[70,38]},
 auction:{bg(t){sky('#3a1a1a','#5a2a2a',40);R(0,28,W,12,'#4a2a1a');R(80,10,40,14,'#8a6a2a');R(84,12,32,10,'#c8a050');for(let i=0;i<7;i++)man('bid'+i,NPC(i+3,i%2?'หญิง':'ชาย',40),i*28-4,40)},me:[150,40]},
 stall:{bg(t){sky('#f0b070','#f8d8a0',20);R(20,6,120,6,'#d8402a');for(let k=0;k<24;k++)R(20+k*5,6,3,6,'#f0e0c0');R(20,12,120,2,'#8a2a1a');R(26,24,108,10,'#c8a070');R(40,20,14,4,'#e8c060');fire(48,24,4,t);R(70,19,10,5,'#f0f0e8');
   for(let i=0;i<3;i++)man('cus'+i,NPC(i+11,i%2?'หญิง':'ชาย',30+i*8),150+i*16,40,1)},me:[78,34]},
 kitchen:{bg(t){sky('#d8d0c0','#c8c0b0',40);for(let x=0;x<W;x+=10)R(x,0,9,20,'#e8e4dc');R(0,26,W,14,'#8a6a4a');R(60,20,60,6,'#5a5a62');fire(74,20,5,t);fire(104,20,5,t+3);R(66,14,16,6,'#3a3a42');R(96,14,16,6,'#3a3a42');for(let i=0;i<3;i++)R(130+i*10,8,6,8,'#c8a060')},me:[82,32]},
 office:{bg(t,s){sky('#1a1e30','#283048',40);win(10,4,40,22,0);star(t,8,6,24);R(0,30,W,10,'#4a4038');R(60,22,60,4,'#7a6248');R(74,10,30,12,'#1a1a22');R(76,12,26,8,s.bad?'#c84a4a':'#5a9ad8');for(let i=0;i<3;i++)R(78,13+i*2,10+((t+i*5)%14),1,'#e8f0ff');
   R(110,18,5,4,'#e8e0d0');R(150,4,14,14,'#e8e0d0');R(156,6,1,6,'#222');R(156,11,4+Math.floor(t/8)%3,1,'#222')},fg(){R(60,22,60,4,'#7a6248')},me:[76,38]},
 trade:{bg(t,s){sky('#0e1420','#141c2a',40);for(let i=0;i<3;i++){const x=10+i*66;R(x,4,58,22,'#0a0e16');let y=16;for(let k=0;k<26;k++){y=Math.max(6,Math.min(24,y+Math.sin(k*1.3+t*.3+i*2)*2.2));R(x+2+k*2,y,2,1,(k+i)%5?'#4ad87a':'#e05a5a')}}R(0,30,W,10,'#2a2a34')},me:[86,40]},
 meeting:{bg(t){sky('#d8dce0','#c8ccd0',40);R(0,28,W,12,'#8a8478');R(110,22,80,6,'#6a5038');man('hr1',NPC(4,'หญิง',38,'#3a4a6a'),124,30,1);man('hr2',NPC(9,'ชาย',50,'#2a2a3a'),150,30,1);R(14,6,24,16,'#aac0d8')},me:[70,40]},
 class:{bg(t){sky('#e8e0c8','#d8d0b8',40);R(20,4,90,18,'#2a4a3a');R(20,4,90,2,'#8a6a44');for(let i=0;i<4;i++)R(26+i*20,9,12+(i*7)%8,1,'#e8e8e0');R(0,30,W,10,'#a8865a');R(120,24,40,4,'#8a6a44');R(70,24,30,4,'#8a6a44')},fg(){R(70,26,30,4,'#8a6a44')},me:[76,36]},
 dojo:{bg(t){sky('#5a3a2a','#7a5038',30);for(let x=0;x<W;x+=24){R(x,0,3,30,'#3a2418')}R(30,4,10,18,'#c8402a');R(160,4,10,18,'#c8402a');ground(30,'#b8905a','#a07a48');R(130,14,4,16,'#6a4a2a');R(124,10,16,10,'#8a6040');R(128,6,8,5,'#8a6040')},me:[80,38]},
 arena:{bg(t,s){sky('#a8c0d8','#d8e0e8',18);for(let i=0;i<14;i++)R(i*15,10+(i%2),12,8,'#5a5068');ground(24,'#c8b088','#b09870');R(0,24,W,2,'#8a6a4a');man('foe',NPC(13,'ชาย',35,'#3a2a4a',s.ok?'hurt':'neutral'),120,38,1);if(s.ok)R(110,20,6,2,'#fff')},me:[76,38]},
 ring:{bg(t,s){sky('#1a1a24','#2a2a38',40);for(let i=0;i<10;i++)R(i*20,4,16,10,'#3a3a4a');R(20,22,160,2,'#e0303a');R(20,26,160,2,'#e8e8e8');ground(30,'#3a5a8a');man('fighter',NPC(6,'ชาย',28,'#c83a3a',s.ok?'hurt':'neutral'),118,38,1)},me:[78,38]},
 cave:{bg(t,s){sky('#141018','#221a28',40);for(let i=0;i<9;i++)R(i*24,0,14,6+(i*5)%8,'#2a2230');ground(32,'#2a2430');const r=10+Math.sin(t*.4)*2;for(let k=0;k<10;k++){const a=t*.15+k*.63;R(90+Math.cos(a)*r*1.8,22+Math.sin(a)*r*.7,2,2,s.low?'#ff8a6a':'#8ae8ff')}},me:[76,38]},
 alchemy:{bg(t,s){sky('#2a1e18','#3a2a20',40);ground(32,'#3a2c22');R(108,14,26,18,'#6a5a4a');R(112,10,18,6,'#8a7a6a');fire(121,34,8,t);if(s.bad){R(116,4,4,4,'#555a');R(122,0,4,4,'#555a')}for(let i=0;i<6;i++)R(20+i*12,8,6,8,['#6ac85a','#c85a6a','#5a8ac8'][i%3])},me:[78,38]},
 forge:{bg(t,s){sky('#1e140e','#2e1e14',40);ground(32,'#2a2018');R(110,24,22,8,'#4a4a52');R(106,22,30,3,'#5a5a62');R(112,20,14,2,'#ff7a2a');fire(170,32,10,t);if(t%6<2)for(let i=0;i<4;i++)R(114+i*4,14-i,1,1,'#ffd070')},me:[84,38]},
 build:{bg(t){sky('#8ab8e0','#c8e0f0',40);R(20,4,8,36,'#c8a020');for(let y=4;y<36;y+=6)R(20,y,60,1,'#c8a020');R(120,4,8,36,'#888');R(60,10,70,3,'#c84a2a');ground(32,'#8a8a8a')},me:[86,38]},
 shrine:{bg(t){sky('#2a1a1a','#3a2418',40);R(40,6,120,4,'#8a2a1a');R(46,10,4,22,'#a83a2a');R(150,10,4,22,'#a83a2a');R(80,18,40,10,'#6a3a1a');R(96,12,8,6,'#c8a050');for(let i=0;i<3;i++){R(90+i*8,16,1,4,'#c8c0a8');R(90+i*8+Math.sin(t*.3+i),10-((t*.3+i*3)%6),1,1,'#aaa8')}ground(32,'#3a2a22')},me:[66,38]},
 court:{bg(t){sky('#5a1a1a','#7a2a20',40);for(let x=10;x<W;x+=38){R(x,0,6,32,'#a8302a');R(x,0,6,3,'#c8a040')}R(84,8,32,14,'#c8a040');man('lord',NPC(12,'ชาย',58,'#c8a040'),88,24);ground(32,'#3a2a2a','#4a3a3a');man('off1',NPC(3,'ชาย',45,'#2a3a5a'),140,40,1)},me:[40,40]},
 stars:{bg(t){sky('#060818','#141a3a',40);star(t,40,0,30);c.fillStyle='#fff8d8';c.beginPath();c.arc(170,9,5,0,7);c.fill();ground(32,'#141a2a')},me:[86,38]},
 storm:{bg(t,s){sky('#1a1a2a','#3a3a4a',40);for(let i=0;i<8;i++)R(i*28-6,2+(i%3)*2,30,8,'#2a2a3a');if((t%14)<2){R(120,8,2,10,'#fff');R(118,17,2,8,'#fff');R(120,24,2,6,'#fff');R(0,0,W,H,'#ffffff18')}for(let i=0;i<20;i++){R((i*37+t*2)%W,(i*13+t*5)%34,1,3,'#8aa0c899')}ground(32,'#2a2a30')},me:[76,38]},
 forest:{bg(t){sky('#3a5a3a','#6a8a5a',30);for(let i=0;i<10;i++){const x=i*22-4;R(x+6,10,4,22,'#4a3424');R(x,2+(i%3)*2,16,12,'#2a4a2a');R(x+2,0+(i%3)*2,12,6,'#3a5a32')}ground(32,'#3a5a2a','#4a6a32');for(let i=0;i<14;i++)R(i*15+Math.sin(t*.3+i),30,1,3,'#6a9a4a')},me:[80,38]},
 wall:{bg(t){sky('#3a2a3a','#6a4a4a',22);ground(22,'#2a3a2a');for(let i=0;i<5;i++)R((i*43+t)%W,18,6,4,'#4a2a2a');R(0,26,W,14,'#7a7068');for(let x=0;x<W;x+=12)R(x,24,8,3,'#8a8078')},me:[80,26]},
 cliff:{bg(t){sky('#8ab0d8','#d0e0ee',40);for(let i=0;i<4;i++)R((i*60-t*.3)%260-30,4+i*3,30,4,'#fff8');R(110,0,90,40,'#6a6070');for(let y=0;y<40;y+=7)for(let x=110;x<W;x+=11)R(x+(y%2)*5,y,6,3,'#7a7080');R(0,34,110,6,'#4a6a3a')},me:[84,36]},
 sky:{bg(t){sky('#6aa8e0','#c8e4f8',40);for(let i=0;i<6;i++)R((i*44-t*2)%260-30,6+(i*9)%24,26,5,'#fffc');for(let i=0;i<3;i++)R((i*80-t*3)%240-20,26+i*3,8,5,'#7a7068')},fg(t){R(66,36,40,2,'#c8d8f0');R(104,35,4,4,'#c8d8f0')},me:[74,36]},
 tavern:{bg(t){sky('#3a2418','#4a2e1e',40);for(let i=0;i<5;i++){R(14+i*42,2,8,8,'#c8302a');R(17+i*42,10,2,2,'#ffd070')}R(0,30,W,10,'#5a3a24');R(100,22,60,6,'#7a5232');for(let i=0;i<4;i++)R(104+i*14,17,6,5,'#c8b080');man('gambler',NPC(7,'ชาย',40,'#5a3a2a'),150,30,1);R(20,16,10,14,'#8a5a3a');R(32,18,8,12,'#8a5a3a')},me:[78,38]},
 festival:{bg(t){sky('#1a1440','#3a2a5a',40);for(let i=0;i<14;i++){const x=i*15+4;R(x,6+Math.sin(t*.3+i)*1,4,5,['#e8402a','#e8a030','#d8d040'][i%3])}c.strokeStyle='#6a5a3a';c.beginPath();c.moveTo(0,6);c.lineTo(W,8);c.stroke();if(t%20<8){const fx=40+(Math.floor(t/20)*57)%120;for(let k=0;k<8;k++){const a=k*.8;R(fx+Math.cos(a)*(t%20),14+Math.sin(a)*(t%20)*.6,1,1,'#ffe070')}}
   ground(32,'#3a2a2a');for(let i=0;i<6;i++)man('fest'+i,NPC(i+20,i%2?'หญิง':'ชาย',20+i*6),i*34-4,40)},me:[86,40]},
 river:{bg(t){sky('#8ac0e0','#d0e8f0',18);R(0,14,W,4,'#4a7a3a');for(let y=18;y<40;y+=3)for(let x=0;x<W;x+=12)R((x+t*(y%2?1:-1)+y*3)%(W+12)-6,y,6,1,'#ffffff55');R(0,18,W,22,'#3a7ab0');c.globalCompositeOperation='destination-over';c.globalCompositeOperation='source-over';
   R(58,30,44,4,'#7a5232');R(150-(t%60),28,14,3,'#4a6a3a')},me:[70,32]},
 ghost:{bg(t,s){sky('#0a0a12','#1a1a24',40);R(20,4,30,26,'#1e1e2a');win(26,8,8,10,0);R(150,6,4,24,'#2a2a34');ground(30,'#14141c');const gx=140+Math.sin(t*.2)*10,gy=10+Math.sin(t*.35)*3;c.globalAlpha=.55+.25*Math.sin(t*.5);R(gx+3,gy,6,2,'#e8f0f8');R(gx+1,gy+2,10,10,'#e8f0f8');for(let k=0;k<3;k++)R(gx+1+k*4,gy+12+((k+Math.floor(t/3))%2),3,2,'#e8f0f8');R(gx+3,gy+5,2,3,'#111');R(gx+7,gy+5,2,3,'#111');R(gx+5,gy+9,2,1,'#111');c.globalAlpha=1},me:[70,38]},
 zombie:{bg(t){sky('#3a3a2a','#5a5a3a',30);for(let i=0;i<6;i++){R(i*36,6+(i%2)*6,26,26,'#3a3830');win(i*36+6,12,5,5,0)}ground(32,'#4a4636');for(let i=0;i<3;i++){const x=150+i*14+Math.sin(t*.2+i)*2;man('zb'+i,{robe:'#4a5a3a',trim:'#3a3a2a',skin:'#8aa070',hair:'#2a2a1a',age:40,g:'ชาย',seed:i+40,mood:'hurt'},x,40,1)}},me:[70,38]},
 fire:{bg(t){sky('#3a1a10','#6a2a14',40);R(40,4,120,30,'#4a2a20');for(let i=0;i<6;i++)fire(50+i*20,30,8+(i%2)*3,t+i);ground(32,'#2a1a14')},me:[20,38]},
 gate:{bg(t,s){sky('#120a24','#24143a',40);const r=12+Math.sin(t*.3)*1.5;c.fillStyle='#8a4ae8';c.beginPath();c.ellipse(140,18,r*.7,r,0,0,7);c.fill();c.fillStyle='#1a0a2e';c.beginPath();c.ellipse(140,18,r*.45,r*.75,0,0,7);c.fill();for(let k=0;k<6;k++){const a=t*.2+k;R(140+Math.cos(a)*r,18+Math.sin(a)*r*1.3,1,1,'#d8b0ff')}ground(32,'#1e1430');if(s.ok)R(134,10,12,16,'#ffffff22')},me:[72,38]},
 space:{bg(t,s){sky('#04040c','#0a0a1e',40);for(let i=0;i<30;i++)R((i*47-t*(1+i%3))%W+W*(((i*47-t*(1+i%3))%W)<0?1:0),(i*17)%30,1,1,'#fff8');R(0,28,W,12,'#2a3040');R(10,30,180,2,'#4a5a70');R(60,6,80,14,'#0c1830');R(62,8,76,10,'#1a3a6a');for(let i=0;i<5;i++)R(70+i*12,12,6,2,(i+Math.floor(t/4))%3?'#4ad8ff':'#ff5a5a')},me:[86,40]},
 detect:{bg(t){sky('#2a2420','#3a3028',40);R(100,4,80,22,'#8a6a44');for(let i=0;i<6;i++)R(106+i*12,8+(i%2)*8,8,6,'#e8e0d0');c.strokeStyle='#c8302a';c.beginPath();c.moveTo(110,11);c.lineTo(134,19);c.lineTo(158,11);c.lineTo(170,19);c.stroke();R(0,30,W,10,'#4a3a2a');R(30,22,50,4,'#6a4a2a');R(40,16,2,6,'#ffd070');R(39,14,4,2,'#ffe8a0')},me:[52,38]},
 fog:{bg(t){sky('#5a6070','#8a9098',40);for(let i=0;i<6;i++)R(i*36,8,26,24,'#4a5060');for(let i=0;i<5;i++){c.globalAlpha=.35;R((i*60+t)%260-40,14+i*4,60,6,'#d8dce0');c.globalAlpha=1}ground(32,'#3a3e48')},me:[80,38]},
 home:{bg(t){sky('#d8c8b0','#c8b8a0',40);R(0,30,W,10,'#8a6a4a');win(20,6,26,16,1);R(130,16,50,14,'#6a4a5a');R(132,12,46,6,'#7a5a6a');R(90,10,10,12,'#e8e0d0');R(92,12,6,8,'#a8c8e0')},me:[66,38]},
 cctv:{bg(t,s){sky('#0a0e14','#121820',40);for(let i=0;i<6;i++){const x=20+(i%3)*42,y=4+Math.floor(i/3)*14;R(x,y,38,12,'#1a2a20');R(x+1,y+1,36,10,(i+Math.floor(t/10))%4?'#2a4a3a':'#3a6a4a');R(x+8+((t+i*5)%20),y+4,2,5,'#9ad8a8')}R(0,32,W,8,'#1a1a22')},me:[150,40]},
 hell:{bg(t,s){sky('#2a0806','#5a140a',40);for(let i=0;i<7;i++)R(i*30,4+(i%3)*3,18,26,'#1a0604');ground(30,'#3a0a06');for(let x=0;x<W;x+=6)R(x,30+Math.round(Math.sin(t*.4+x)*1),6,2,'#e8501a');for(let i=0;i<5;i++)fire(20+i*42,32,6,t+i);man('warden',{robe:'#3a0a0a',trim:'#c8a020',skin:'#a83a2a',hair:'#1a0a0a',age:50,g:'ชาย',seed:66,mood:'angry'},150,38,1)},me:[70,38]},
 library:{bg(t){sky('#1a1410','#2a2018',40);for(let x=0;x<W;x+=30){R(x,2,26,30,'#4a3020');for(let y=4;y<30;y+=6)for(let k=0;k<6;k++)R(x+2+k*4,y,3,5,['#8a3a2a','#3a5a8a','#6a6a2a'][(k+y)%3])}const lx=120+Math.sin(t*.15)*40;c.globalAlpha=.25;R(lx,0,20,40,'#ffe8a0');c.globalAlpha=1;ground(32,'#2a2018')},me:[50,38]}};

// ---------- ตัวเล่นภาพ ----------
// ลงสีตามชุดสีประจำโลก (เหมือนฉากหลัก pxs.js) + ขอบมืดบางๆ
const QC={};function pq(){let w='murim';try{w=window._pxs&&window._pxs.wk?window._pxs.wk():'murim'}catch(e){}if(QC[w])return QC[w];let C=null;try{C=window._pxs&&window._pxs.pal(w).C}catch(e){}if(!C)return null;QC[w]={C,q:new Int16Array(32768).fill(-1)};return QC[w]}
function post(ctx){const P=pq();if(!P)return;let im;try{im=ctx.getImageData(0,0,W,H)}catch(e){return}const d=im.data,C=P.C;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(d[i+3]<8)continue;const v=(x<2||x>W-3||y<1||y>H-2)?.82:1;
  const r=d[i]*v,g=d[i+1]*v,b=d[i+2]*v,k=((r>>3)<<10)|((g>>3)<<5)|(b>>3);let n=P.q[k];if(n<0){let bd=1e9;for(let j=0;j<C.length;j++){const c=C[j],dr=c[0]-r,dg=c[1]-g,db=c[2]-b,dd=dr*dr*.3+dg*dg*.59+db*db*.11;if(dd<bd){bd=dd;n=j}}P.q[k]=n}
  const c=C[n];d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]}ctx.putImageData(im,0,0)}
function make(cv,key,meLook){const sc=SC[key];if(!sc)return null;const ctx=cv.getContext('2d');cv.width=W;cv.height=H;let t=0,tm=0,st={ok:0,bad:0,low:0},mood='neutral',hop=0,dead=0;
 const rm=()=>document.body.classList.contains('mRM')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const draw=()=>{c=ctx;ctx.imageSmoothingEnabled=false;ctx.clearRect(0,0,W,H);try{sc.bg(t,st)}catch(e){}const m=sc.me||[80,38];const lk=Object.assign({},meLook(),{mood});man('me',lk,m[0],m[1]-(hop>0?Math.round(Math.sin(hop/6*Math.PI)*5):0));try{sc.fg&&sc.fg(t,st)}catch(e){}
  if(st.ok){R(m[0]+22,m[1]-34,2,2,'#ffe070');R(m[0]+26,m[1]-30,1,1,'#ffe070')}try{const wx=window._l7wx&&window._l7wx();if(wx==='rain')for(let i=0;i<26;i++){const x=(i*53+t*3)%W,y=(i*29+t*7)%H;R0(x,y,1,3,'#9fb4d8')}else if(wx==='snow')for(let i=0;i<22;i++){const x=(i*47+Math.round(Math.sin((t+i*9)/12)*3)+W)%W,y=(i*31+t)%H;R0(x,y,1,1,'#f2f4fa')}else if(wx==='fog'){c.globalAlpha=.28;R0(0,8,W,22,'#b8bcc4');c.globalAlpha=1}}catch(e){}try{post(ctx)}catch(e){}if(st.low&&t%6<3)R0(0,0,W,1,'#e0584a'),R0(0,H-1,W,1,'#e0584a')};
 const loop=()=>{if(dead||!cv.isConnected){dead=1;return}t++;if(hop>0)hop--;if(st.ok>0)st.ok--;if(st.bad>0)st.bad--;draw();tm=setTimeout(()=>requestAnimationFrame(loop),125)};
 draw();if(!rm())tm=setTimeout(loop,125);
 return{react(good){st[good?'ok':'bad']=6;mood=good?'happy':'hurt';if(good)hop=6;for(const k in PC)if(k.startsWith('me|'))delete PC[k];clearTimeout(react._t);react._t=setTimeout(()=>{mood='neutral'},700);if(rm())draw()},
  low(v){st.low=v?1:0},stop(){dead=1;clearTimeout(tm)}}}
function react(){}
window._mgsc={pick,make,keys:()=>Object.keys(SC),ID};
})()}catch(e){console.error('mgsc',e)}
try{wReady('mgsc')}catch(e){}
