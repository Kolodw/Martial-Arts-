// 🎨 pxs.js — ฉากพิกเซลแบบใหม่ (BLOCK 358)
//  วาดทับฉากเดิม (#scene) ลงแคนวาสแสดงผล #pxsView ที่สัดส่วนตรงกรอบจริง (ไม่โดนตัดซ้ายขวา · ฉากเดิมชิดล่าง พื้นที่บนต่อฟ้าให้ใต้การ์ดสถานะ)
//  · ไล่สีเข้าชุดสีประจำโลก (ramp แบบเลื่อนเฉดเงาเย็น/แสงอุ่น) · แสงตามเวลาจริง · อากาศตามฤดู · ฟ้าประจำโลก · อนุภาค
//  · ท่าทางตัวละครตามเหตุการณ์ (ห่อ person เฉพาะตัวเรา) + อีโมต · พร็อพประกอบฉากจากคำในบันทึก · เอฟเฟกต์ pixelfx ตอนเหตุการณ์แรงๆ
//  ตาราง: หน่วยภายใน = 3 พิกเซลแคนวาส (ฉากเดิม 6 · ตัวละคร 9) → บัฟเฟอร์ 320 × (112 + ส่วนต่อฟ้า)
//  ปิดได้ที่ ☰ → 🎨 (LS murim_pxs = 0) · พังเมื่อไรจะคืนฉากเดิมเอง
(()=>{
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}};
let ON=LSg('murim_pxs',1)!==0,DEAD=0;
const U=3,BW=320,BH=112;
const rnd=Math.random,cl=(v,a,b)=>v<a?a:v>b?b:v;
// ---------- โลก ----------
const wk=()=>{try{if(!S)return'murim';if(S.beastMode&&!S.beastMode.human)return'beast';const M=S.mw;if(M&&M.sky)return'sky';if(M&&M.fog)return'fog';if(M)return'mw';if(S.ch==='soul'&&S.sv)return S.sv.gd&&S.sv.gd.on?'sg':'soul';if(S.xt)return'god';if(S.xian)return'xian'}catch(e){}return'murim'};
// ---------- ชุดสี: ramp เลื่อนเฉด (เงาเย็นลง แสงอุ่นขึ้น) ----------
const hsl=(h,s,l)=>{h=((h%360)+360)%360/360;const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,f=t=>{t<0&&(t+=1);t>1&&(t-=1);return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};return[Math.round(f(h+1/3)*255),Math.round(f(h)*255),Math.round(f(h-1/3)*255)]};
const ramp=(h,s,n)=>{const L=n===6?[.11,.22,.36,.52,.7,.86]:[.13,.27,.45,.65,.84];return L.map((l,i)=>{const t=i/(L.length-1);return hsl(h+(t-.5)*-34+(t>.5?0:0),s*(.75+.5*Math.sin(Math.PI*t)),l)})};
const PAL_DEF={
 murim:{r:[[212,.22],[155,.32],[28,.38],[4,.55],[44,.6],[350,.25]],n:[30,.08],sky:['#2b3550','#8fb4cf'],nsky:['#0b0e1c','#1e2848']},
 xian:{r:[[192,.42],[268,.38],[160,.36],[46,.62],[330,.38],[220,.3]],n:[250,.08],sky:['#3a3470','#b8d8f0'],nsky:['#0c0a24','#2a2058']},
 god:{r:[[45,.68],[28,.55],[210,.4],[282,.34],[0,.55],[180,.3]],n:[40,.1],sky:['#5a4a8a','#ffe3a8'],nsky:['#120c26','#3a2a5a']},
 soul:{r:[[262,.4],[18,.62],[204,.45],[142,.36],[338,.45],[45,.5]],n:[260,.1],sky:['#3a2a60','#f0a878'],nsky:['#0d0a20','#2c1e4a']},
 sg:{r:[[262,.45],[46,.6],[190,.45],[318,.4],[150,.3]],n:[255,.1],sky:['#241c4a','#9ab0e8'],nsky:['#08061a','#1e1640']},
 beast:{r:[[100,.4],[132,.42],[28,.42],[200,.38],[52,.55],[350,.35]],n:[80,.08],sky:['#3a5a48','#bfe0a8'],nsky:['#081410','#1a3028']},
 mw:{r:[[212,.34],[2,.55],[38,.5],[180,.34],[322,.42],[120,.3],[262,.28]],n:[220,.06],sky:['#4a6a9a','#cfe2f0'],nsky:['#0a0e1c','#24304e']},
 sky:{r:[[232,.48],[190,.55],[282,.45],[18,.62],[128,.38],[50,.5]],n:[235,.1],sky:['#05051a','#1c1c4a'],nsky:['#03030f','#120f30']},
 fog:{r:[[205,.18],[36,.45],[0,.45],[262,.22],[88,.2],[24,.3]],n:[210,.06],sky:['#2a2e38','#8a8f98'],nsky:['#0c0d12','#22252e']}};
const SKIN=[[245,214,186],[226,182,148],[192,140,108],[150,100,78],[104,66,54]];
const PALS={};
function pal(w){if(PALS[w])return PALS[w];const D=PAL_DEF[w]||PAL_DEF.murim;let C=[];D.r.forEach(([h,s])=>C=C.concat(ramp(h,s,5)));
 const [nh,ns]=D.n;[.07,.16,.3,.46,.62,.78,.92].forEach(l=>C.push(hsl(nh,ns,l)));C=C.concat(SKIN);C.push([250,246,236],[18,14,26]);
 const L=C.map(lab);PALS[w]={C,L,cache:new Map(),q:new Int16Array(32768).fill(-1)};return PALS[w]}
const nq=(P,r,g,b)=>{const k=((r>>3)<<10)|((g>>3)<<5)|(b>>3);let v=P.q[k];if(v<0){v=near(P,(r&248)|4,(g&248)|4,(b&248)|4);P.q[k]=v}return v};
function lab(c){const f=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};const r=f(c[0]),g=f(c[1]),b=f(c[2]);
 const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
 return[.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]}
function near(P,r,g,b){const k=(r<<16)|(g<<8)|b;let v=P.cache.get(k);if(v!==undefined)return v;const q=lab([r,g,b]);let bi=0,bd=1e9;
 for(let i=0;i<P.L.length;i++){const p=P.L[i],dl=(p[0]-q[0])*1.4,da=p[1]-q[1],db=p[2]-q[2],d=dl*dl+da*da+db*db;if(d<bd){bd=d;bi=i}}
 if(P.cache.size>30000)P.cache.clear();P.cache.set(k,bi);return bi}
const hx=s=>{s=s.replace('#','');return[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]};
// ---------- เวลา / ฤดู / อากาศ ----------
const tod=()=>{const h=new Date().getHours()+new Date().getMinutes()/60;return h>=5&&h<7?'dawn':h>=7&&h<16.5?'day':h>=16.5&&h<19?'dusk':'night'};
const TINT={dawn:[1.04,.96,.94],day:[1,1,1],dusk:[1.08,.9,.8],night:[.72,.76,.98]};
const season=()=>{const m=new Date().getMonth()+1;return m>=3&&m<=5?'spring':m>=6&&m<=8?'summer':m>=9&&m<=11?'autumn':'winter'};
function weather(w){try{if(EXT.wx&&CF.evx){const v=EXT.wx(w);if(v)return v}const s=season(),sd=((S.age|0)*7919+(S.seed|0))%100;if(w==='sky')return'none';if(w==='fog')return sd<35?'rain':'none';
 if(s==='winter'&&w!=='mw'&&w!=='god'&&sd<38)return'snow';if(sd<(w==='mw'?26:18))return'rain';if(s==='autumn'&&sd<45&&(w==='murim'||w==='xian'||w==='beast'||w==='soul'))return'leaves';if(s==='spring'&&sd<45&&(w==='murim'||w==='xian'))return'petals';return'none'}catch(e){return'none'}}
// ---------- อารมณ์ / ท่าทาง ----------
const MOOD={k:'',t0:0,dur:0};
const setMood=(k,dur)=>{MOOD.k=k;MOOD.t0=performance.now();MOOD.dur=dur||2600};
const moodOn=()=>MOOD.k&&performance.now()-MOOD.t0<MOOD.dur?MOOD.k:'';
// ตั้งค่า (☰ → 🎨): pal 0 อ่อน/1 ปกติ/2 เข้ม · light แสงตามเวลาจริง · pose ท่าทาง/คนรอบตัว · cut คัตซีน · chil ภาพในตัวเลือก · glass การ์ดสถานะโปร่ง
const EXT={host:[],over:[],fin:[],hero:null,wx:null};
const CF=Object.assign({pal:1,light:1,pose:1,cut:1,chil:1,glass:1,evx:1,why:0},LSg('murim_pxs2',{}));const cfSave=()=>{try{LS.set('murim_pxs2',CF)}catch(e){}};
// ท่าทาง: ใช้ท่าแขนที่ตัววาดเดิมมีอยู่แล้ว (stance) + วาดแขนชูเพิ่มเองในบัฟเฟอร์ (ตาราง Q = 1 หน่วยบัฟเฟอร์พอดี)
const POSE={x:0,y:0,o:null,arm:'',t:0};
const STN={joy:'behind',fight:'ready',sad:'behind',hurt:'cross',shock:'behind'};
{const _p=person;person=function(x,y,o,pose){try{if(ON&&!DEAD&&CF.pose&&o&&o===curMe&&(pose==null||pose==='stand'||pose==='walk')){const m=moodOn(),f=frame|0,el=performance.now()-MOOD.t0;let st=null,arm='';
  if(m==='joy'){y-=(f%6<3)?1:0;st='behind';arm='up';pose='stand'}else if(m==='fight'){x+=f%4<2?1:0;st='ready';pose='stand'}else if(m==='hurt'){if(el<900)x+=(f%2?1:-1);st='cross';pose='stand'}
  else if(m==='sad'){y+=1;st='behind';pose='stand'}else if(m==='train'){st=f%12<6?'ready':'hilt';pose='stand'}else if(m==='shock'){if(el<500)y-=2;st='behind';arm='half';pose='stand'}
  const o2=Object.assign({},o);if(st)o2.stance=st;if((S.scars|0)>0)o2._scar=1;if(EXT.hero&&CF.evx){try{const r=EXT.hero(o2,x,y,pose,arm);if(r){x=r.x;y=r.y;if(r.pose)pose=r.pose;if(r.arm!=null)arm=r.arm}}catch(e){}}POSE.x=x;POSE.y=y;POSE.o=o2;POSE.arm=o.age<12?'':arm;POSE.t=performance.now();
  const r=_p.call(this,x,y,o2,pose);meX=x;meY=y;return r}}catch(e){}
  return _p.call(this,x,y,o,pose)}}
// อีโมต 7×7 (สัญลักษณ์: . ว่าง · a สีหลัก · b เข้ม · w ขาว)
const EMO={joy:['..a.a..','.aaaaa.','aaaaaaa','.aaaaa.','..aaa..','...a...','.......'],hurt:['.a...a.','..a.a..','...a...','..a.a..','.a...a.','.......','.......'],
 sad:['...b...','..bwb..','..bwb..','..bbb..','.......','...b...','..bwb..'],fight:['a.....a','.a...a.','..a.a..','...a...','..a.a..','.a...a.','a.....a'],
 shock:['..aaa..','..aaa..','..aaa..','..aaa..','.......','..aaa..','..aaa..'],train:['...a...','..aaa..','.aaaaa.','...a...','..aaa..','.aaaaa.','...a...']};
const EMC={joy:['#ff5a7a','#b02a4a'],hurt:['#ff4a3a','#8a1a1a'],sad:['#7ac0ff','#2a5aa0'],fight:['#ffd26a','#a06a1a'],shock:['#ffe06a','#a07a1a'],train:['#8af0b0','#2a8a5a']};
// ---------- พร็อพประกอบฉาก (ตาราง 1 ช่อง = 1 พิกเซลฉาก) ----------
const PROP={
 fire:{w:7,h:8,a:1,f:[['...a...','..aba..','.abcba.','.abcba.','abcccba','.dddd..','d.d.d.d','.eeeee.'],['..a....','..aba..','.abcba.','abccba.','.abccba','.dddd..','d.d.d.d','.eeeee.']],c:{a:'#ff9a2a',b:'#ffd25a',c:'#fff2b0',d:'#6a3a1a',e:'#3a2010'}},
 chest:{w:9,h:7,f:[['.aaaaaaa.','abbbbbbba','acccdcccа','aaaaeaaaa','abbbbbbba','abbbbbbba','aaaaaaaaa']],c:{a:'#4a2a12',b:'#8a5a2a',c:'#ffd25a',d:'#ffd25a',e:'#ffe9a0','а':'#ffd25a'}},
 jar:{w:6,h:8,f:[['.aaaa.','..bb..','.cccc.','cddddc','cddddc','cddddc','.cccc.','..cc..']],c:{a:'#c84a2a',b:'#3a2010',c:'#6a4a2a',d:'#9a7044'}},
 cauldron:{w:9,h:9,a:1,f:[['..a...a..','.a...a...','..a...a..','bbbbbbbbb','bcccccccb','.bdddddb.','.bdddddb.','..bbbbb..','.e.....e.'],['.a...a...','..a...a..','.a...a...','bbbbbbbbb','bcccccccb','.bdddddb.','.bdddddb.','..bbbbb..','.e.....e.']],c:{a:'#d8e0e8',b:'#2a2a34',c:'#5af0a0',d:'#3a3a48',e:'#2a2a34'}},
 sword:{w:5,h:11,f:[['..a..','..a..','..a..','..a..','..a..','..a..','bbbbb','..c..','..c..','.ddd.','ddddd']],c:{a:'#dfe6ee',b:'#c8a040',c:'#6a3a1a',d:'#5a4a3a'}},
 banner:{w:7,h:12,a:1,f:[['a......','abbbbb.','abcbbb.','abbbbb.','abbbbb.','abbbb..','a......','a......','a......','a......','a......','aa.....'],['a......','abbbbbb','abbcbbb','abbbbbb','abbbbb.','abbbbbb','a......','a......','a......','a......','a......','aa.....']],c:{a:'#5a3a22',b:'#c8283a',c:'#ffd25a'}},
 lantern:{w:5,h:9,a:1,f:[['..a..','..a..','.bbb.','bcccb','bcccb','bcccb','.bbb.','..b..','..b..'],['..a..','..a..','.bbb.','bdddb','bdddb','bdddb','.bbb.','..b..','..b..']],c:{a:'#3a2a1a',b:'#8a1a1a',c:'#ffb04a',d:'#ffd27a'}},
 grave:{w:7,h:9,f:[['..aaa..','.abbba.','abbcbba','abccbba','abbcbba','abbbbba','abbbbba','ddddddd','.d.d.d.']],c:{a:'#5a5a64',b:'#8a8a96',c:'#3a3a44',d:'#3a5a2a'}},
 notice:{w:9,h:10,f:[['aaaaaaaaa','abbbbbbba','abcbcbcba','abbbbbbba','abcbcbbba','abbbbbbba','aaaaaaaaa','...a.a...','...a.a...','...a.a...']],c:{a:'#5a3a22',b:'#f0e0b0',c:'#4a3a2a'}},
 coins:{w:8,h:5,f:[['...aa...','..abba..','.abbbba.','abbabbba','aaaaaaaa']],c:{a:'#a07a1a',b:'#ffd25a'}},
 skull:{w:6,h:6,f:[['.aaaa.','aaaaaa','abaaba','aaaaaa','.acac.','.a.a..']],c:{a:'#e8e0d0',b:'#1a1a1a',c:'#1a1a1a'}},
 flower:{w:7,h:8,f:[['.a...a.','aba.aba','.a.c.a.','..ac...','...c.a.','...caba','...c.a.','.ddddd.']],c:{a:'#ff7aa0',b:'#ffe06a',c:'#3a8a3a',d:'#6a4a2a'}},
 book:{w:8,h:6,f:[['aaaaaaa.','abbbbbba','acccccca','abbbbbba','acccccca','.aaaaaaa']],c:{a:'#4a2a5a',b:'#f0e6d0',c:'#d8c8a8'}},
 heart:{w:7,h:6,f:[['.aa.aa.','abbabba','abbbbba','.abbba.','..aba..','...a...']],c:{a:'#a01a3a',b:'#ff5a7a'}}};
const PKW=[[/กองไฟ|ไฟไหม้|เผาบ้าน|เผาทิ้ง|จุดไฟเผา|เพลิงไหม้|ลุกเป็นไฟ|คบเพลิง|กองเพลิง/,'fire'],[/หีบสมบัติ|หีบไม้|หีบเหล็ก|ขุมทรัพย์|สมบัติล้ำค่า|ห้องสมบัติ/,'chest'],[/ไหเหล้า|สุรา|โรงเตี๊ยม|ร่ำสุรา|ดื่มเหล้า|กินเหล้า|วงเหล้า/,'jar'],[/โอสถ|ยาวิเศษ|เตาหลอม|หลอมยา|ปรุงยา|ยาพิษ/,'cauldron'],[/ชักดาบ|ชักกระบี่|ดาบ(?!หัก)|กระบี่/,'sword'],[/สงคราม|กองทัพ|ยกทัพ|ธงรบ|ทัพหลวง/,'banner'],[/โคมไฟ|โคมแดง|เทศกาลโคม|งานวัด|ตะเกียง/,'lantern'],[/หลุมศพ|งานศพ|โลงศพ|ไว้ทุกข์|ศพ/,'grave'],[/ใบประกาศ|ประกาศจับ|ค่าหัว/,'notice'],[/ตำลึง|ถุงเงิน|เหรียญทอง|ทองคำ|ร่ำรวยขึ้น|ได้เงินก้อน/,'coins'],[/กระดูก|อสุรกาย|วิญญาณร้าย|ผี(?!เสื้อ|ซ้ำ|ปาก)/,'skull'],[/ช่อดอกไม้|ดอกไม้บาน|งานแต่ง|แต่งงาน/,'flower'],[/คัมภีร์|ตำรา|หนังสือ/,'book'],[/คนรัก|ตกหลุมรัก|สารภาพรัก|รักแรก|จีบ(?!จู)/,'heart']];
// คำที่จับได้ต้องไม่อยู่หลังคำปฏิเสธ/คำเปรียบเทียบ (กฎเดียวกับ pxi.js)
const PXN=/(ไม่มี|ไร้|ไม่เจอ|ไม่พบ|ไม่ใช่|ปราศจาก|ไม่เคย|ไม่ได้|ห้าม|ราวกับ|ดั่ง|ดุจ|ประดุจ|เหมือน|เสมือน|คล้าย|เปรียบ)[^\s]{0,8}$/;
const pkHit=(re,t)=>{const g=new RegExp(re.source,'g');let m;while((m=g.exec(t))){if(!PXN.test(t.slice(Math.max(0,m.index-14),m.index)))return true;if(!m[0])g.lastIndex++}return false};
const PROPS=[];
const PW={mw:/coins|book|flower|heart|notice|chest|jar|grave|fire/,sky:/coins|book|chest|heart|notice|fire/,fog:/lantern|grave|notice|book|skull|coins|jar|cauldron|chest|heart|fire/,beast:/fire|grave|flower|skull/,soul:/fire|chest|book|sword|banner|lantern|grave|coins|heart|flower|notice|skull/,god:/fire|lantern|book|flower|banner|skull|cauldron|grave|heart/,fan:/fire|chest|jar|cauldron|sword|banner|lantern|grave|notice|coins|skull|flower|book|heart/};
const pwk=()=>{try{const M=S&&S.mw;if(M&&M.fan)return'fan'}catch(e){}return wk()};
function propAdd(k){const pw=PW[pwk()];if(pw&&!pw.test(k))return;const now=performance.now();if(PROPS.some(p=>p.k===k&&now-p.t<15000))return;const side=PROPS.length&&PROPS[PROPS.length-1].s===0?1:0;PROPS.push({k,t:now,s:side});while(PROPS.length>2)PROPS.shift()}
// ---------- จัดอารมณ์/พร็อพ/เอฟเฟกต์ จากบันทึก ----------
const strip=h=>String(h||'').replace(/<[^>]+>/g,' ');
let lastFx=0;
function classify(txt,cls){const t=txt;let m='';
 if(/ทะลวง|บรรลุ|เลื่อนขั้น|ตื่นพลัง|ผ่านทัณฑ์/.test(t))m='joy';
 else if(/บาดเจ็บ|เจ็บ|เลือด|โดนฟัน|ถูกแทง|❤️ −|พลังชีวิต −/.test(t)&&cls==='bad')m='hurt';
 else if(/ดวล|ประลอง|ปะทะ|ต่อสู้|ฟาดฟัน|ชักดาบ|ชักกระบี่|รับคำท้า|ลงมือสู้|สู้กับ|สู้จน/.test(t)&&!/ไม่สู้|ไม่ต่อสู้/.test(t))m='fight';
 else if(/สิ้นใจ|ไว้ทุกข์|ร้องไห้|เศร้า|จากไป|เสียชีวิต/.test(t))m='sad';
 else if(/ฝึกวิชา|ฝึกฝน|บำเพ็ญ|ซ้อมกระบี่|ซ้อมดาบ|เดินลมปราณ|ฝึกหนัก|ฝึกท่า|ฝึกลมปราณ|ฝึกพลัง/.test(t))m='train';
 else if(/ทันใด|ฉับพลัน|ตกใจ|ไม่คาดคิด|โผล่มา/.test(t))m='shock';
 else if(cls==='myth'||cls==='epic'||/ชนะ|สำเร็จ|ได้รับ|ยินดี/.test(t))m='joy';
 else if(cls==='bad')m='sad';
 return m}
function pfxFor(m,t){try{if(!window.PFX||!PFX.fxAt||!(window.PFXON&&PFXON()))return;const now=performance.now();if(now-lastFx<2600)return;const v=VIEW.cv;if(!v||!v.isConnected)return;
 const x=((meX|0)*2-(VIEW.ox|0))*U,y=((meY|0)*2+(VIEW.oy|0)-30)*U;let n=null,o={};
 if(/ทะลวง|บรรลุ|ผ่านทัณฑ์|ตื่นพลัง/.test(t)){n='holyPillar';o.palette=PFX.ramp(['#ffd76a','#fff4c0'])}else if(m==='fight')n=rnd()<.5?'swordSlash':'hitSpark';else if(m==='hurt')n='bluntHit';else if(/สมบัติ|ขุมทรัพย์|ร่ำรวย/.test(t)){n='manaBurst';o.palette=PFX.ramp(['#ffb02a','#fff0b0'])}else if(/สิ้นใจ|วิญญาณ|คำสาป/.test(t)&&m==='sad'){n='shadowTendrils'}
 if(!n)return;lastFx=now;PFX.fxAt(v,n,Object.assign({x,y,seed:(now|0)%97},o),{life:1.6,extra:1})}catch(e){}}
try{H.filter('feed','pxs',a=>{try{if(!ON||DEAD||!a||!S||!S.alive)return a;const t=strip(a.html);if(t.length<6)return a;const m=classify(t,a.cls);if(m)setMood(m,m==='train'?3600:2600);
  if(t.length>=10)for(const [re,k] of PKW)if(pkHit(re,t)){propAdd(k);break}if(a.cls==='myth'||a.cls==='epic'||a.cls==='bad')pfxFor(m,t);cutTry(t,a.cls)}catch(e){}return a})}catch(e){}
// ---------- ฟ้าประจำโลก (ส่วนต่อด้านบน) ----------
function skyDecor(w,P,put,top,T,night){if(top<6)return;const sx=v=>Math.round(v);
 const hill=(c,amp,per,base,sp)=>{for(let x=0;x<BW;x+=2){const h=Math.round(base+amp*(Math.sin((x+T*sp)/per)+.5*Math.sin((x+T*sp)/(per*.37))));for(let y=top-h;y<top;y+=2)put(x,y,c)}};
 if(w==='murim'){hill(night?'#141a2c':'#5a6a86',7,22,8,.2);hill(night?'#0e1322':'#3a4660',5,13,4,.45);const bx=sx((T*1.2)%(BW+40))-20,by=Math.round(top*.35);if(!night)[[0,0],[-2,-2],[2,-2],[-4,-4],[4,-4]].forEach(([a,b])=>put(bx+a,by+b+((T|0)%8<4?0:2),'#2a2a3a'))}
 else if(w==='xian'){const isl=(cx,cy,r)=>{for(let x=-r;x<=r;x+=2)for(let y=0;y<r*.8;y+=2){if(Math.abs(x)<r-y*1.1)put(cx+x,cy+y,y<2?(night?'#2a6a5a':'#5ab08a'):(night?'#2a2440':'#7a6a8a'))}};isl(sx(60+Math.sin(T/40)*3),Math.round(top*.45),12);isl(sx(236+Math.sin(T/33)*3),Math.round(top*.3),9);
  for(let i=0;i<3;i++){const cx=sx(((T*.4+i*120)%(BW+80))-40),cy=top-6-i*5;for(let x=0;x<36;x+=2)put(cx+x,cy+((x>>2)%2?0:2),night?'#3a3460':'#f0f4ff')}}
 else if(w==='god'){for(let i=0;i<5;i++){const x0=40+i*60+((T*.3)|0)%20;for(let y=0;y<top;y+=2)if((y>>1)%2===0)put(x0+y/2|0,y,night?'#4a3a6a':'#fff0c0')}for(let i=0;i<2;i++){const cx=sx(((T*.3+i*170)%(BW+90))-45),cy=top-8-i*7;for(let x=0;x<44;x+=2)put(cx+x,cy+((x>>3)%2?0:2),night?'#6a5a8a':'#ffe0a0')}}
 else if(w==='soul'||w==='sg'){const m=(cx,cy,r,c)=>{for(let x=-r;x<=r;x+=2)for(let y=-r;y<=r;y+=2)if(x*x+y*y<=r*r)put(cx+x,cy+y,c)};m(250,Math.round(top*.45),8,night?'#d8e0ff':'#fff0e0');m(272,Math.round(top*.3),3,'#ff8a8a');if(w==='sg'){for(let x=0;x<BW;x+=2){const y=Math.round(top*.35+Math.sin((x+T)/18)*4);put(x,y,(x>>2)%3?'#6af0c0':'#a07aff')}}}
 else if(w==='mw'){let x=0;let s=7;while(x<BW){s=(s*9301+49297)%233280;const bw=8+(s%14)*2,bh=6+(s%22)*2;for(let xx=x;xx<x+bw;xx+=2)for(let y=top-Math.min(bh,top);y<top;y+=2)put(xx,y,night?'#1a2238':'#7a8aa8');if(night)for(let k=0;k<3;k++){const wx=x+2+((s>>k)%Math.max(2,bw-4)),wy=top-2-((s>>(k+3))%Math.max(2,Math.min(bh,top)-2));put(wx-(wx%2),wy-(wy%2),(T|0)%40<38||k?'#ffd27a':'#1a2238')}x+=bw+2}
  if(night&&(T|0)%30<15)put(sx((T*1.5)%BW),Math.round(top*.25),'#ff4a4a')}
 else if(w==='sky'){const pr=(cx,cy,r)=>{for(let x=-r;x<=r;x+=2)for(let y=-r;y<=r;y+=2)if(x*x+y*y<=r*r)put(cx+x,cy+y,y<-r/3?'#e0a870':y<r/3?'#c07a50':'#8a4a3a')};pr(60,Math.round(top*.5),9);for(let x=-16;x<=16;x+=2)put(60+x,Math.round(top*.5)+(x>>3),'#e8d8c0');
  const st=sx((T*2)%(BW+20))-10;put(st,Math.round(top*.25),'#ffffff');put(st-2,Math.round(top*.25),'#9ad8ff')}
 else if(w==='fog'){for(let i=0;i<3;i++){const y0=top-4-i*6;for(let x=0;x<BW;x+=2){if(((x+(T*(.5+i*.3))|0)>>3)%3)put(x,y0,i%2?'#9aa0aa':'#b8bcc4')}}const tw=(cx)=>{for(let y=top-18;y<top;y+=2)for(let x=-3;x<=3;x+=2)put(cx+x,y,'#2a2e38');put(cx-1,top-16,(T|0)%20<10?'#ffd27a':'#c8a050')};tw(240)}
 else if(w==='beast'){for(let x=0;x<BW;x+=2){const h=4+Math.round(3*Math.sin(x/7)+2*Math.sin(x/3.3+T/30));for(let y=0;y<h;y+=2)put(x,y,y<2?(night?'#0e2a1a':'#2a5a2a'):(night?'#143a24':'#3a7a3a'))}}}
// ---------- อนุภาค ----------
const PT=[];
function partTick(w,wx,night,top,NH,BWd){const BW=BWd||320;const want=wx==='rain'?60:wx==='snow'?40:wx==='leaves'||wx==='petals'?10:0;
 while(PT.filter(p=>p.k===wx).length<want)PT.push({k:wx,x:rnd()*BW,y:rnd()*NH,v:wx==='rain'?3+rnd()*1.5:wx==='snow'?.4+rnd()*.4:.5+rnd()*.4,ph:rnd()*6});
 const amb=w==='beast'||w==='murim'?(night?'fly':'dust'):w==='xian'||w==='sg'?'mote':w==='god'?'spark':w==='soul'?'wisp':w==='sky'?'star':w==='fog'?'dust':'dust';const an=amb==='star'?18:10;
 while(PT.filter(p=>p.k===amb).length<an)PT.push({k:amb,x:rnd()*BW,y:amb==='star'?rnd()*Math.max(4,top):rnd()*NH,v:.15+rnd()*.25,ph:rnd()*6});
 for(let i=PT.length-1;i>=0;i--){const p=PT[i];if(p.k!==wx&&p.k!==amb){PT.splice(i,1);continue}
  if(p.k==='rain'){p.y+=p.v;p.x-=p.v*.35}else if(p.k==='snow'){p.y+=p.v;p.x+=Math.sin(p.ph+=.05)*.3}else if(p.k==='leaves'||p.k==='petals'){p.y+=p.v*.6;p.x+=Math.sin(p.ph+=.04)*.6-.2}
  else if(p.k==='mote'||p.k==='wisp'||p.k==='spark'){p.y-=p.v*.5;p.x+=Math.sin(p.ph+=.03)*.2}else if(p.k==='fly'){p.x+=Math.sin(p.ph+=.05)*.4;p.y+=Math.cos(p.ph*.7)*.3}else if(p.k==='dust'){p.x+=p.v*.3;p.y+=Math.sin(p.ph+=.02)*.1}
  if(p.y>NH+2){p.y=-2;p.x=rnd()*BW}if(p.y<-3){p.y=NH;p.x=rnd()*BW}if(p.x<-3)p.x=BW+1;if(p.x>BW+3)p.x=-1}}
function partDraw(c,night){for(const p of PT){const x=Math.round(p.x)&~1,y=Math.round(p.y)&~1;let col=null,h=2;
 if(p.k==='rain'){col=night?'#6a80b0':'#a8c8e8';h=4}else if(p.k==='snow')col='#f4f8ff';else if(p.k==='leaves')col=(p.ph|0)%2?'#d8782a':'#b8441a';else if(p.k==='petals')col='#ffb0c8';
 else if(p.k==='mote')col=(Math.sin(p.ph*3)>0)?'#bff8ff':'#6ad8e8';else if(p.k==='wisp')col='#a8b8ff';else if(p.k==='spark')col=Math.sin(p.ph*4)>.3?'#fff0b0':null;else if(p.k==='fly')col=Math.sin(p.ph*3)>0?'#e8ff7a':null;
 else if(p.k==='star')col=Math.sin(p.ph+performance.now()/600)>.2?'#ffffff':'#7a7aa0';else if(p.k==='dust')col=Math.sin(p.ph*2)>.6?(night?'#5a6080':'#e8e0c8'):null;
 if(!col)continue;c.fillStyle=col;c.globalAlpha=p.k==='dust'?.5:p.k==='rain'?.75:1;c.fillRect(x,y,2,h)}c.globalAlpha=1}
// ---------- ตัวแสดงผล ----------
//  วัดพื้นที่ที่มองเห็นจริง (ใต้การ์ดสถานะ · เหนือป้ายบรรยาย) แล้วเลือกสเกลให้ตัวละครทั้งตัวอยู่ในช่องนั้น
//  กว้างเกินฉาก = ต่อขอบซ้ายขวา · แคบกว่าฉาก = ตัดตามตำแหน่งตัวละคร (เลื่อนนุ่มๆ) · สูงเกิน = ต่อฟ้าด้านบน/พื้นด้านล่าง
const VIEW={cv:null,ctx:null,nat:null,nctx:null,id:null,OW:0,OH:0,oy:0,x0:0,host:null,rw:0,rh:0,hb:0,ct:0,chk:0,hidden:false,sig:''};
function measure(box){const r=box.getBoundingClientRect();let hb=0,ct=r.height;
 try{const t=document.querySelector('#game .box.top');if(t){const q=t.getBoundingClientRect();if(q.bottom>r.top&&q.top<r.top+r.height*.6&&q.height>0)hb=Math.max(0,q.bottom-r.top)}}catch(e){}
 try{const c=document.getElementById('scCap');if(c&&c.offsetParent&&c.textContent){const q=c.getBoundingClientRect();if(q.top>r.top+r.height*.5&&q.height>0)ct=Math.min(ct,q.top-r.top)}}catch(e){}
 if(ct-hb<r.height*.3){hb=0;ct=r.height}return{r,hb,ct}}
function ensure(host){const box=host.parentElement;if(!box)return false;
 if(!VIEW.cv||!VIEW.cv.isConnected||VIEW.host!==host){try{VIEW.cv&&VIEW.cv.remove()}catch(e){}const v=document.createElement('canvas');v.id='pxsView';v.className='pxsV';host.insertAdjacentElement('afterend',v);VIEW.cv=v;VIEW.ctx=v.getContext('2d');VIEW.host=host;VIEW.rw=0}
 const now=performance.now();if(now-VIEW.chk>600||!VIEW.rw){VIEW.chk=now;try{VIEW.op0=getComputedStyle(host).opacity==='0'}catch(e){}const M=measure(box),r=M.r;glass(M.hb);
  if(r.width>20&&r.height>10&&(Math.abs(r.width-VIEW.rw)>1||Math.abs(r.height-VIEW.rh)>1||Math.abs(M.hb-VIEW.hb)>2||Math.abs(M.ct-VIEW.ct)>2)){VIEW.rw=r.width;VIEW.rh=r.height;VIEW.hb=M.hb;VIEW.ct=M.ct;
   // สเกล: ช่องที่มองเห็นต้องจุตัวละคร ~68 หน่วย (หัว+อีโมต) · ไม่ใหญ่เกินเดิม (1 หน่วย ≈ 1.9px บนจอเดิม) · ไม่เล็กจนฉากแคบกว่ากรอบ
   const band=M.ct-M.hb;let sc=Math.min(band/58,2.0);sc=Math.max(sc,r.width/(BW*1.35),.6);
   let OW=Math.round(r.width/sc),OH=Math.round(r.height/sc);OW+=OW&1;OH+=OH&1;VIEW.OW=OW;VIEW.OH=OH;VIEW.sc=sc;VIEW.bandB=M.ct/sc;VIEW.bandT=M.hb/sc;
   VIEW.cv.width=OW*U;VIEW.cv.height=OH*U;VIEW.nat=document.createElement('canvas');VIEW.nat.width=OW;VIEW.nat.height=OH;VIEW.nctx=VIEW.nat.getContext('2d');VIEW.id=VIEW.nctx.createImageData(OW,OH);VIEW.sig='';
   if(!VIEW.sm){VIEW.sm=document.createElement('canvas');VIEW.sm.width=BW;VIEW.sm.height=BH;VIEW.smx=VIEW.sm.getContext('2d',{willReadFrequently:true})}}}
 return!!VIEW.nat}
function hostVis(host,show){if(VIEW.hidden===!show)return;VIEW.hidden=!show;host.style.visibility=show?'':'hidden';if(VIEW.cv)VIEW.cv.style.display=show?'none':''}
const BAY=[[0,2],[3,1]];
function compose(host){const w=wk(),P=pal(w),D=PAL_DEF[w]||PAL_DEF.murim,td=tod(),night=td==='night',T=performance.now()/120,OW=VIEW.OW,OH=VIEW.OH,lite=(typeof fxQ!=='undefined'&&fxQ<2);
 const sx=VIEW.smx;sx.imageSmoothingEnabled=false;sx.clearRect(0,0,BW,BH);sx.drawImage(host,0,0,host.width,host.height,0,0,BW,BH);
 const src=sx.getImageData(0,0,BW,BH).data,out=VIEW.id.data,C=P.C,tn=CF.light?TINT[td]:TINT.day,ps=CF.pal|0;
 {let tr=0;for(let i=3;i<src.length;i+=4*37)if(src[i]<20)tr++;if(tr>src.length/4/37*.4)return false}
 // ตำแหน่ง: เท้าตัวละครอยู่เหนือขอบล่างของช่องมองเห็น · แนวนอนตามตัวละคร
 const fx=(meX|0)*2,fy=(meY|0)*2;let oy=Math.round(VIEW.bandB-6-fy);oy=Math.min(oy,Math.round(VIEW.bandB-6-BH*.55));oy=Math.max(oy,OH-BH-40);oy-=oy&1;
 let tx=OW>=BW?-Math.round((OW-BW)/2):cl(fx-Math.round(OW/2),0,BW-OW);VIEW.x0=VIEW.x0==null||Math.abs(VIEW.x0-tx)>60?tx:VIEW.x0+(tx-VIEW.x0)*.08;let x0=Math.round(VIEW.x0);x0-=x0&1;VIEW.oy=oy;VIEW.ox=x0;
 const top=oy,bot=oy+BH;
 const px=(x,y,c)=>{const o=(y*OW+x)*4;out[o]=c[0];out[o+1]=c[1];out[o+2]=c[2];out[o+3]=255};
 const sp=(x,y)=>{x=x<0?0:x>=BW?BW-1:x;y=y<0?0:y>=BH?BH-1:y;const i=(y*BW+x)*4;let r=src[i]*tn[0],g=src[i+1]*tn[1],b=src[i+2]*tn[2];if(ps===2){r=(r-128)*1.12+128;g=(g-128)*1.12+128;b=(b-128)*1.12+128}return[r>255?255:r<0?0:r,g>255?255:g<0?0:g,b>255?255:b<0?0:b]};
 const qc=(r,g,b)=>{const c=C[nq(P,r|0,g|0,b|0)];return ps===0?[(c[0]+r)>>1,(c[1]+g)>>1,(c[2]+b)>>1]:c};
 let acc=[0,0,0,0];
 {const t0=tn[0],t1=tn[1],t2=tn[2],k2=ps===2,k0=ps===0;for(let y=Math.max(0,top),ye=Math.min(OH,bot);y<ye;y++){const syy=y-oy,sy=syy<0?0:syy>=BH?BH-1:syy,rb=sy*BW*4;let o=y*OW*4;
  for(let x=0;x<OW;x++,o+=4){let sx2=x+x0;sx2=sx2<0?0:sx2>=BW?BW-1:sx2;const i=rb+sx2*4;let r=src[i]*t0,g=src[i+1]*t1,b=src[i+2]*t2;if(k2){r=(r-128)*1.12+128;g=(g-128)*1.12+128;b=(b-128)*1.12+128}
   r=r>255?255:r<0?0:r;g=g>255?255:g<0?0:g;b=b>255?255:b<0?0:b;const c=C[nq(P,r|0,g|0,b|0)];let cr=c[0],cg=c[1],cb2=c[2];if(k0){cr=(cr+r)>>1;cg=(cg+g)>>1;cb2=(cb2+b)>>1}
   out[o]=cr;out[o+1]=cg;out[o+2]=cb2;out[o+3]=255;if(syy<3){acc[0]+=cr;acc[1]+=cg;acc[2]+=cb2;acc[3]++}}}}
 // พื้นด้านล่าง (ถ้ามี): ต่อแถวล่างสุด มืดลงทีละนิด
 for(let y=Math.max(0,bot);y<OH;y++){const k=Math.min(.55,(y-bot+1)/40);for(let x=0;x<OW;x++){const s2=sp(x+x0,BH-1-((y-bot)&1)),c=C[nq(P,(s2[0]*(1-k))|0,(s2[1]*(1-k))|0,(s2[2]*(1-k*.8))|0)];px(x,y,c)}}
 // ฟ้าด้านบน: ต่อจากแถวบนสุด ไล่ไปหาสีฟ้าของโลก (ดิเธอร์ 2×2) · เก็บแคชไว้จนฉากด้านบนเปลี่ยน
 let isSky=VIEW.isSky;
 if(top>0){const n=acc[3]||1,ar=acc[0]/n,ag=acc[1]/n,ab=acc[2]/n;isSky=(ab>ar+6&&ab>=ag-12)||(ar+ag+ab<120)||w==='sky';
  let sig=w+td+top+OW+x0+(isSky?1:0);for(let x=0;x<BW;x+=8){const i=x*4;sig+=','+(src[i]>>4)+(src[i+1]>>4)+(src[i+2]>>4)}
  if(VIEW.sig!==sig||!VIEW.ext||VIEW.ext.length!==top*OW*4){VIEW.sig=sig;const sk=hx((night?D.nsky:D.sky)[0]);
   for(let x=0;x<OW;x++){const base=sp(x+x0,0),tg=isSky?sk:[base[0]*.45,base[1]*.45,base[2]*.5];
    for(let y=0;y<top;y++){const t=Math.pow((top-y)/top,.85),k=cl(t+(BAY[y&1][x&1]+.5)/16-.06,0,1),c=C[nq(P,(base[0]+(tg[0]-base[0])*k)|0,(base[1]+(tg[1]-base[1])*k)|0,(base[2]+(tg[2]-base[2])*k)|0)];px(x,y,c)}}
   VIEW.ext=out.slice(0,top*OW*4)}else out.set(VIEW.ext,0)}
 VIEW.isSky=isSky;
 const nc=VIEW.nctx;nc.putImageData(VIEW.id,0,0);
 if(top>0&&isSky){nc.save();nc.beginPath();nc.rect(0,0,OW,top);nc.clip();const sh=Math.round((OW-BW)/2);skyDecor(w,P,(x,y,c)=>{x+=sh;if(x<0||y<0||x>=OW||y>=top)return;nc.fillStyle=c;nc.fillRect(x&~1,y&~1,2,2)},top,T,night);nc.restore()}
 // อนุภาค (พิกัดในกรอบแสดงผล)
 if(!lite||(frame|0)%2===0)partTick(w,(VIEW.type==='hall'||(typeof FX_IN!=='undefined'&&FX_IN.has(VIEW.type)))?'none':weather(w),night,Math.max(6,top),OH,OW);partDraw(nc,night);
 // พร็อพ บนพื้นระดับเท้าตัวละคร ซ้าย/ขวาของกรอบ
 const gy=cl(fy+oy,8,OH-2),now=performance.now();
 for(const p of PROPS){const D2=PROP[p.k];if(!D2)continue;const age=now-p.t;if(age>12000)continue;const fr=D2.f[D2.a?((T/2)|0)%D2.f.length:0],a=cl(age<400?age/400:age>10500?(12000-age)/1500:1,0,1);
  const pw=D2.w*2,ph=D2.h*2,cx=fx-x0,pxl=p.s?Math.min(OW-10-pw,cx+44):Math.max(10,cx-44-pw),py=gy-ph;nc.globalAlpha=a;
  if(p.k==='fire'||p.k==='lantern'||p.k==='cauldron'){nc.globalAlpha=.16*a;nc.fillStyle=p.k==='cauldron'?'#5af0a0':'#ffb04a';nc.fillRect(pxl-6,py-4,pw+12,ph+6);nc.globalAlpha=a}
  for(let yy=0;yy<D2.h;yy++)for(let xx=0;xx<D2.w;xx++){const ch=fr[yy][xx];if(ch==='.')continue;const col=D2.c[ch];if(!col)continue;nc.fillStyle=col;nc.fillRect(pxl+xx*2,py+yy*2,2,2)}nc.globalAlpha=1}
 // อีโมตเหนือหัว
 const m=moodOn();if(m&&EMO[m]){const e=EMO[m],[ca,cb]=EMC[m],ex=fx-x0-7,ey=cl(fy+oy-64+((T|0)%6<3?0:2),Math.round(VIEW.bandT)+2,OH-14);for(let yy=0;yy<7;yy++)for(let xx=0;xx<7;xx++){const ch=e[yy][xx];if(ch==='.')continue;nc.fillStyle=ch==='a'?ca:ch==='b'?cb:'#ffffff';nc.fillRect(ex+xx*2,ey+yy*2,2,2)}}
 if(night&&CF.light){nc.fillStyle='rgba(4,6,20,.22)';nc.fillRect(0,0,6,OH);nc.fillRect(OW-6,0,6,OH)}
 try{heroOver(nc,x0,oy,T)}catch(e){}try{stageProp(nc,x0,oy,fx,fy)}catch(e){}
  if(CF.evx){const inf={x0,oy,fx,fy,OW,OH,T,top,night,w,gy,type:VIEW.type,bandT:VIEW.bandT,bandB:VIEW.bandB};for(const f of EXT.over){try{f(nc,inf)}catch(e){console.error('pxe over',e)}}}
 const vc=VIEW.ctx;vc.imageSmoothingEnabled=false;if(!cutDraw(vc,OW,OH))vc.drawImage(VIEW.nat,0,0,OW*U,OH*U);if(CF.evx)for(const f of EXT.fin){try{f(vc,OW,OH,U)}catch(e){}}}
// ---------- แขน/แผลเป็นที่วาดเพิ่มบนตัวละคร (พิกัด Q ของ person0 → บัฟเฟอร์: bx = 2x + dx) ----------
function heroOver(nc,x0,oy,T){const o=POSE.o;if(!o||performance.now()-POSE.t>400)return;const bx=dx=>Math.round(POSE.x*2+dx)-x0,by=dy=>Math.round(POSE.y*2+dy)+oy;const Qd=(dx,dy,w,h,c)=>{nc.fillStyle=c;nc.fillRect(bx(dx),by(dy),w,h)};
 const child=o.age<12,H=child?33:48,ty=-H+(child?11:12)+1+(o.old?2:0),slv=(o.coat&&!child)?o.coat:(o.robe||'#888'),sD=shd(slv,-.28),sk=o.skin||'#e8c0a0';
 if(POSE.arm==='up'){const wv=((T|0)%8<4)?0:1;for(let k=0;k<11;k++){const sx2=-(k>>2);Qd(1+sx2,ty-k+wv,4,1,k%3?slv:sD);Qd(19-sx2,ty-k+wv,4,1,k%3?sD:slv)}Qd(-2,ty-14+wv,3,3,sk);Qd(22,ty-14+wv,3,3,sk)}
 else if(POSE.arm==='half'){for(let k=0;k<7;k++){Qd(2,ty-k+2,4,1,slv);Qd(18,ty-k+2,4,1,sD)}Qd(2,ty-7,3,3,sk);Qd(19,ty-7,3,3,sk)}
 if(o._scar&&!child){const top=-H+(o.old?2:0);Qd(15,top+6,1,1,'#c0505a');Qd(16,top+7,1,1,'#c0505a');Qd(17,top+8,1,1,'#a03a44')}}
// ---------- ของตามช่วงชีวิต (เด็ก ของเล่น · วัยรุ่น หุ่นฝึก/กระเป๋านักเรียน · ผู้สูงวัย ไม้เท้า) ----------
const STG={toy:{w:6,h:6,f:['.aaaa.','abbaaa','aaabba','abaaba','aabbaa','.aaaa.'],c:{a:'#e84a4a',b:'#ffe06a'}},dummy:{w:7,h:14,f:['..aaa..','..aaa..','...b...','bbbbbbb','...b...','..cbc..','..cbc..','..cbc..','...b...','...b...','...b...','...b...','..ddd..','.ddddd.'],c:{a:'#c89a5a',b:'#7a5030',c:'#e8d0a0',d:'#4a3a2a'}},
 bag:{w:7,h:7,f:['..aaa..','.a...a.','bbbbbbb','bcccccb','bbbbbbb','bcccccb','bbbbbbb'],c:{a:'#3a3a5a',b:'#3a6ab8',c:'#2a4a8a'}},cane:{w:4,h:14,f:['aaa.','a.a.','..a.','..a.','..a.','..a.','..a.','..a.','..a.','..a.','..a.','..a.','..a.','.bbb'],c:{a:'#7a5030',b:'#4a3020'}}};
function stageProp(nc,x0,oy,fx,fy){if(!CF.pose||!S||bst())return;const a=S.age|0,w=wk();let k=null,side=1;if(a>=3&&a<12)k='toy';else if(a>=12&&a<18)k=(w==='mw'||w==='sky'||w==='fog')?'bag':'dummy';else if(a>=62){k='cane';side=0}if(!k)return;
 if(PROPS.some(p=>performance.now()-p.t<12000&&p.s===side))side=1-side;const D=STG[k],gy=fy+oy,px=k==='cane'?fx-x0+18:(side?fx-x0+30:fx-x0-30-D.w*2),py=gy-D.h*2+(k==='cane'?0:0);
 for(let y=0;y<D.h;y++)for(let x=0;x<D.w;x++){const ch=D.f[y][x];if(ch==='.')continue;nc.fillStyle=D.c[ch];nc.fillRect(px+x*2,py+y*2,2,2)}}
// ---------- คัตซีนสั้น (ซูม + แถบดำ + ตัวหนังสือ) ----------
const CUT={t0:0,dur:2600,n:0,last:0,el:null};
const CUTS=[[/ทะลวง|บรรลุขั้น|ผ่านทัณฑ์|เลื่อนขั้นสู่/,'⚡ ทะลวงขั้น','holyPillar',['#ffd76a','#fff4c0']],[/แต่งงาน|งานแต่ง|เข้าพิธีวิวาห์|วันวิวาห์/,'💒 วันวิวาห์','sunburst',['#ff9ab0','#fff0f4']],[/ลืมตาดูโลก|ตั้งชื่อลูก|ให้กำเนิดลูก|ลูกคนแรก/,'👶 ชีวิตใหม่','spellCharge',['#9ad8ff','#ffffff']],[/ชนะ.{0,12}ดวล|ดวล.{0,20}ชนะ|ล้มลงตรงหน้า|สังหาร/,'⚔️ ชัยชนะ','swordSlash',['#ffe06a','#ffffff']]];
function cutTry(t,cls){if(!CF.cut||!(cls==='myth'||cls==='epic'))return;const now=performance.now();if(now-CUT.last<9000||CUT.n>=6)return;const c=CUTS.find(z=>z[0].test(t));if(!c)return;
 CUT.t0=now;CUT.last=now;CUT.n++;CUT.title=c[1];CUT.sub=t.replace(/\s+/g,' ').trim().slice(0,46);try{if(window.PFX&&PFX.fxAt&&window.PFXON&&PFXON()&&VIEW.cv){const x=((meX|0)*2-(VIEW.ox|0))*U,y=((meY|0)*2+(VIEW.oy|0)-24)*U;PFX.fxAt(VIEW.cv,c[2],{x,y,seed:(now|0)%97,palette:PFX.ramp(c[3])},{life:2.2,extra:1})}}catch(e){}
 try{const box=VIEW.host&&VIEW.host.parentElement;if(box){let el=CUT.el;if(!el||!el.isConnected){el=document.createElement('div');el.className='pxsCut';box.appendChild(el);CUT.el=el}el.innerHTML=`<b>${CUT.title}</b><small>${CUT.sub.replace(/[<>&]/g,'')}</small>`;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(CUT.tm);CUT.tm=setTimeout(()=>{try{el.classList.remove('on')}catch(e){}},CUT.dur)}}catch(e){}}
function cutDraw(vc,OW,OH){const el=performance.now()-CUT.t0;if(!CF.cut||el>CUT.dur||!CUT.t0)return false;const p=el<400?el/400:el>CUT.dur-400?(CUT.dur-el)/400:1,e=p<0?0:p*p*(3-2*p),z=1+.45*e;
 const cx=cl((meX|0)*2-(VIEW.ox|0),0,OW),cy=cl((meY|0)*2+(VIEW.oy|0)-24,0,OH),sw=OW/z,sh=OH/z,sx0=cl(cx-sw/2,0,OW-sw),sy0=cl(cy-sh*.55,0,OH-sh);
 vc.drawImage(VIEW.nat,sx0,sy0,sw,sh,0,0,OW*U,OH*U);const bh=Math.round(OH*U*.11*e);vc.fillStyle='#000';vc.fillRect(0,0,OW*U,bh);vc.fillRect(0,OH*U-bh,OW*U,bh);return true}
// ---------- คนรอบตัวในฉาก (คู่ครอง · ลูกคนเล็ก) ----------
const CALM={home:1,village:1,farm:1,teahouse:1,yard:1,market:1,library:1};
const hsh=s=>{let h=7;for(const c of String(s||''))h=(h*31+c.charCodeAt(0))%233280;return h};
function lookOf(n,g,age,seed){try{const c=avatarCols(seed||hsh(n),g);return{age,g,skin:c.skin,hair:c.hair,robe:c.robe}}catch(e){return{age,g,skin:'#e8c0a0',hair:'#2a2020',robe:'#6a6aa8'}}}
try{const _fm=family;family=function(){window._pxsFam=frame;return _fm.apply(this,arguments)}}catch(e){}
function companions(ctx,type){if(!CF.pose||!S||!S.alive||bst()||!CALM[type]||window._pxsFam===frame||(typeof sceneEvt!=='undefined'&&sceneEvt)||S.focus==='love'||moodOn()==='fight')return;
 const L=[];try{const sp=S.spouse?(typeof S.spouse==='string'?S.spouse:S.spouse.n):null;if(sp)L.push(lookOf(sp,S.gender==='ชาย'?'หญิง':'ชาย',Math.max(18,(S.age|0)+((hsh(sp)%7)-3))))}catch(e){}
 try{const k=(S.children||[]).filter(c=>c&&c.alive!==false&&(c.age|0)<16).sort((a,b)=>(a.age|0)-(b.age|0))[0];if(k)L.push(lookOf(k.n,k.g,Math.max(3,k.age|0)))}catch(e){}
 if(!L.length)return;const mx=meX|0,my=meY|0;try{ctx.setTransform(6,0,0,6,0,0);g=ctx;PS=6;ctx.imageSmoothingEnabled=false;const pos=[mx-15,mx+14];L.slice(0,2).forEach((o,i)=>{const x=cl(pos[i],6,150);person(x,my,o,'stand')});meX=mx;meY=my}catch(e){}}
// ---------- ภาพย่อสำหรับอัลบั้ม/พงศาวดาร (ใช้ฉากแบบใหม่) ----------
window.__pxSnap=function(){try{if(!ON||DEAD||VIEW.hidden!==true||!VIEW.nat)return null;const OW=VIEW.OW,OH=VIEW.OH,w=Math.min(OW,320),h=Math.round(w/2.857);const cx=cl((meX|0)*2-(VIEW.ox|0),w/2,OW-w/2),cy=cl((meY|0)*2+(VIEW.oy|0)-20,h/2,OH-h/2);
 const c=document.createElement('canvas');c.width=960;c.height=336;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(VIEW.nat,Math.round(cx-w/2),Math.round(cy-h/2),w,h,0,0,960,336);return c}catch(e){return null}};
// ---------- ภาพประกอบในตัวเลือกสำคัญ ----------
const CHC=new Map();let chN=0;
function chIllus(txt){const ks=[];for(const [re,k] of PKW)if(pkHit(re,txt)&&!ks.includes(k))ks.push(k);const pw=PW[pwk()];const K=ks.filter(k=>!pw||pw.test(k)).slice(0,2);if(!K.length)return null;
 const w=wk(),key=w+tod()+K.join();if(CHC.has(key))return CHC.get(key);const D=PAL_DEF[w]||PAL_DEF.murim,night=tod()==='night'&&CF.light,W2=120,H2=40,c=document.createElement('canvas');c.width=W2;c.height=H2;const x=c.getContext('2d');
 const s1=hx((night?D.nsky:D.sky)[0]),s2=hx((night?D.nsky:D.sky)[1]),P=pal(w);for(let y=0;y<H2-10;y++){const t=y/(H2-10);for(let xx=0;xx<W2;xx+=2){const k2=cl(t+(BAY[y&1][(xx>>1)&1]+.5)/16-.06,0,1);const q=P.C[nq(P,(s1[0]+(s2[0]-s1[0])*k2)|0,(s1[1]+(s2[1]-s1[1])*k2)|0,(s1[2]+(s2[2]-s1[2])*k2)|0)];x.fillStyle=`rgb(${q[0]},${q[1]},${q[2]})`;x.fillRect(xx,y,2,1)}}
 const gc=P.C[nq(P,90,78,64)],gc2=P.C[nq(P,60,50,44)];x.fillStyle=`rgb(${gc})`;x.fillRect(0,H2-10,W2,10);x.fillStyle=`rgb(${gc2})`;for(let xx=0;xx<W2;xx+=6)x.fillRect(xx+((xx/6)%2?2:0),H2-8,2,2);
 const me=curMe||{};const fig=(px)=>{const sk=me.skin||'#e8c0a0',hr=me.hair||'#2a2020',rb=me.robe||'#6a6aa8';x.fillStyle=hr;x.fillRect(px,H2-30,8,3);x.fillStyle=sk;x.fillRect(px+1,H2-28,6,6);x.fillStyle=hr;x.fillRect(px,H2-28,1,4);x.fillStyle='#1a1420';x.fillRect(px+2,H2-26,1,1);x.fillRect(px+5,H2-26,1,1);x.fillStyle=rb;x.fillRect(px,H2-22,8,9);x.fillStyle=shd(rb,-.3);x.fillRect(px+6,H2-22,2,9);x.fillStyle='#2a2430';x.fillRect(px+1,H2-13,2,3);x.fillRect(px+5,H2-13,2,3)};fig(56);
 K.forEach((k,i)=>{const D2=PROP[k];if(!D2)return;const fr=D2.f[0],px0=i?78:26-D2.w*2+8,py=H2-6-D2.h*2;for(let yy=0;yy<D2.h;yy++)for(let xx=0;xx<D2.w;xx++){const ch=fr[yy][xx];if(ch==='.')continue;const col=D2.c[ch];if(!col)continue;x.fillStyle=col;x.fillRect(px0+xx*2,py+yy*2,2,2)}});
 let u=null;try{u=c.toDataURL('image/png')}catch(e){}if(CHC.size>40)CHC.clear();CHC.set(key,u);return u}
try{H.filter('choice','pxs',a=>{try{if(!ON||DEAD||!CF.chil||!a||!S||!S.alive||!a.opts||a.opts.length<2)return a;if((++chN)%2&&a.opts.length<3)return a;const t=strip(String(a.title||'')+' '+String(a.text||''));const u=chIllus(t);if(u&&typeof a.text==='string'&&a.text.indexOf('pxsChI')<0)a=Object.assign({},a,{text:`<div class="pxsChI"><img src="${u}" alt=""></div>`+a.text})}catch(e){}return a})}catch(e){}
// ---------- ตอนจบชีวิต: สไลด์ภาพสำคัญ + เก็บภาพสุดท้ายไว้หน้าแรก ----------
try{H.on('death','pxs',S0=>{try{const sn=window.__pxSnap&&window.__pxSnap();if(sn&&S0){const sm=document.createElement('canvas');sm.width=240;sm.height=84;const x=sm.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(sn,0,0,240,84);let u=sm.toDataURL('image/webp',.7);if(!u||u.indexOf('image/webp')<0)u=sm.toDataURL('image/png');LS.set('murim_pxsLast',{n:S0.name,w:wk(),a:S0.age|0,u,t:Date.now()})}}catch(e){}})}catch(e){}
// ---------- หน้าแรก: ชีวิตล่าสุด ----------
function titleCard(){try{const T=document.getElementById('title');if(!T||!T.classList.contains('on'))return;const L=LSg('murim_pxsLast',null);if(!L||!L.u)return;let c=T.querySelector('.pxsLast');const big=T.querySelector('.big');if(!big)return;
 if(!c){c=document.createElement('div');c.className='pxsLast';big.insertAdjacentElement('afterend',c)}const h=`<div class="pxsLI"><img src="${L.u}" alt=""></div><div><b>ชีวิตล่าสุด</b><small>${String(L.n||'').replace(/[<>&]/g,'')} · ${WNM[L.w]||''} · อายุ ${L.a} ปี</small></div>`;if(c._h!==h){c.innerHTML=h;c._h=h}}catch(e){}}
const WNM={murim:'⚔️ ยุทธภพ',xian:'☁️ โลกเซียน',god:'🌟 แดนเทพ',soul:'⭕ วิญญาณยุทธ์',sg:'🌌 ภพเทพ',beast:'🐾 สัตว์อสูร',mw:'🏙️ ยุคปัจจุบัน',sky:'🚀 ทะลุฟ้า',fog:'🌉 ม่านหมอก'};
setInterval(titleCard,1500);
// ---------- การ์ดสถานะโปร่งเหนือฉาก ----------
const GL={el:null,orig:'',sig:''};
function glass(hb){try{const t=document.querySelector('#game .box.top');if(!t)return;const want=ON&&!DEAD&&CF.glass&&hb>0;const sig=document.body.className+(want?1:0);if(GL.sig===sig&&GL.el===t)return;GL.sig=sig;
 if(GL.el&&GL.el!==t){GL.el.style.backgroundColor='';GL.el.style.backdropFilter=''}GL.el=t;t.style.backgroundColor='';t.style.backdropFilter='';if(!want)return;const bg=getComputedStyle(t).backgroundColor,m=bg.match(/rgba?\(([^)]+)\)/);if(!m)return;const v=m[1].split(',').map(x=>+x);if(v.length>3&&v[3]<.95)return;
 t.style.backgroundColor=`rgba(${v[0]},${v[1]},${v[2]},.86)`}catch(e){}}
// ---------- หน้าตั้งค่า ----------
window.pxsSet=function(){const B=(k,v,t)=>`<button class="opt${CF[k]===v?' on':''}" onclick="pxsCf('${k}',${v})">${t}</button>`;
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🎨 ตั้งค่าฉากพิกเซล</h3><button class="opt${ON?' on':''}" onclick="pxsToggle();pxsSet()">${ON?'✅ ใช้ฉากแบบใหม่':'⬜ ใช้ฉากแบบเดิม'}<small>แตะเพื่อสลับ</small></button>
 <h4>🎨 ความเข้มของชุดสีประจำโลก</h4><div class="pxsRow">${B('pal',0,'อ่อน')}${B('pal',1,'ปกติ')}${B('pal',2,'เข้ม')}</div>
 <h4>อื่นๆ</h4>${[['light','🌙 แสงตามเวลาจริง (กลางคืนฉากมืดลง)'],['pose','🧍 ท่าทาง · คนรอบตัว · ของตามวัย'],['cut','🎬 ฉากคัตซีนตอนเหตุการณ์ใหญ่'],['chil','🖼️ ภาพประกอบในตัวเลือก'],['glass','🪟 การ์ดสถานะโปร่งให้เห็นฟ้า'],['evx','🎭 ฉากตามเหตุการณ์ (คนในเรื่อง · ร่องรอย · ความทรงจำ · ลางบอกเหตุ)'],['why','🔎 แสดงที่มาของฉากตลอด (ปิดไว้ก็กดค้างที่ฉากเพื่อดูได้)']].map(([k,t])=>`<button class="opt${CF[k]?' on':''}" onclick="pxsCf('${k}',${CF[k]?0:1})">${CF[k]?'✅':'⬜'} ${t}</button>`).join('')}`,'pxsset')};
window.pxsCf=(k,v)=>{CF[k]=v;cfSave();VIEW.sig='';GL.sig='';for(const w in PALS)PALS[w].q.fill(-1);window.pxsSet()};
// ---------- ผูกกับ drawScene ----------
{const _ds=drawScene;drawScene=function(ctx,type){const r=_ds.apply(this,arguments);try{const host=ctx&&ctx.canvas;if(!host||host.id!=='scene'||!host.isConnected)return r;
  VIEW.type=type;if(ON&&!DEAD&&type!=='death'){let used=false;if(CF.evx&&S&&S.alive)for(const f of EXT.host){try{used=f(ctx,type)||used}catch(e){console.error('pxe host',e)}}try{if(!used)companions(ctx,type)}catch(e){}}
  if(!ON||DEAD||type==='death'){hostVis(host,true);return r}
  if(!ensure(host)){hostVis(host,true);return r}const lite=(typeof fxQ!=='undefined'&&fxQ<2);let ok=!VIEW.op0;if(ok&&(!lite||((VIEW.k=(VIEW.k|0)+1)&1)||!VIEW.hidden))ok=compose(host)!==false;else if(ok)ok=!VIEW.bypass;VIEW.bypass=!ok;hostVis(host,!ok)}catch(e){DEAD++;console.error('pxs',e);try{hostVis(ctx.canvas,true)}catch(x){}}return r}}
// ---------- สวิตช์ในเมนู ----------
window.pxsToggle=()=>{ON=!ON;try{LS.set('murim_pxs',ON?1:0)}catch(e){}DEAD=0;if(!ON&&VIEW.host)hostVis(VIEW.host,true);try{toast(ON?'🎨 เปิดฉากพิกเซลแบบใหม่':'🎨 ใช้ฉากแบบเดิม')}catch(e){}GL.sig='';};
try{H.on('menu','pxs',m=>{const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('.pxsB'))return;g.insertAdjacentHTML('beforeend',`<button class="opt pxsB" onclick="closeM();pxsSet()">🎨 ฉากพิกเซล<small>${ON?'แบบใหม่':'แบบเดิม'} · ตั้งค่า</small></button>`)})}catch(e){}
try{H.on('life','pxs',()=>{PROPS.length=0;MOOD.k='';PT.length=0;CUT.n=0;POSE.o=null})}catch(e){}
{const st=document.createElement('style');st.textContent=`#sceneBox #pxsView{position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none;object-fit:fill;z-index:0}#sceneBox .pfxL{z-index:1}#sceneBox .pxsCut{position:absolute;left:0;right:0;bottom:14%;z-index:2;text-align:center;pointer-events:none;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s;color:#fff;text-shadow:2px 2px 0 #000,-1px -1px 0 #000}#sceneBox .pxsCut.on{opacity:1;transform:none}#sceneBox .pxsCut b{display:block;font-size:20px;letter-spacing:1px}#sceneBox .pxsCut small{display:block;font-size:11.5px;opacity:.9;padding:0 14px}#modal .pxsChI{margin:-2px 0 8px;border-radius:10px;overflow:hidden;line-height:0}#modal .pxsChI img{width:100%;image-rendering:pixelated;display:block}#end .pxsSl{margin:8px 0 10px;text-align:center}#end .pxsSlI{position:relative;border-radius:10px;overflow:hidden;line-height:0;background:#000}#end .pxsSlI img{width:100%;aspect-ratio:240/84;image-rendering:pixelated;opacity:0;transition:opacity .35s}#end .pxsSlI img.on{opacity:1}#end .pxsSlI span{position:absolute;left:0;right:0;bottom:0;padding:4px 8px;font-size:11.5px;line-height:1.3;color:#fff;background:linear-gradient(transparent,#000c);text-align:left}#title .pxsLast{display:flex;gap:10px;align-items:center;margin:8px auto;max-width:420px;padding:7px;border-radius:12px;background:#0006;border:1px solid #ffffff22}#title .pxsLast .pxsLI{width:120px;flex:0 0 120px;border-radius:8px;overflow:hidden;line-height:0}#title .pxsLast img{width:100%;image-rendering:pixelated;animation:pxsKB 9s ease-in-out infinite alternate}@keyframes pxsKB{from{transform:scale(1.05) translateX(-3%)}to{transform:scale(1.15) translateX(3%)}}#title .pxsLast small{display:block;opacity:.8;font-size:11.5px}#modal[data-k="pxsset"] .pxsRow{display:flex;gap:6px}#modal[data-k="pxsset"] .pxsRow .opt{flex:1;text-align:center}@media (prefers-reduced-motion:reduce){#title .pxsLast img{animation:none}}`;document.head.appendChild(st)}
window._pxs={compose:h=>compose(h),pal,PALS,VIEW,setMood,propAdd,MOOD,PROPS,PROP,PW,PKW,POSE,CF,EXT,CUTS,CUT,U,lookOf,hsh,moodOn,weather,tod,wk,on:()=>ON&&!DEAD};
try{wReady('pxs')}catch(e){}
try{setTimeout(()=>{try{wLoad('pxi').then(()=>wLoad('pxe')).catch(()=>{try{wLoad('pxe').catch(()=>{})}catch(e){}})}catch(e){}},400)}catch(e){}
})();
