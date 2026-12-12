// ============================================================
// 🏝️ ติดเกาะ — เบต้า (BLOCK 350 · w/isle.js)
//  ยุคปัจจุบัน ทะเลไทย: เที่ยวเรือแล้วพายุเข้า → เกยเกาะไร้ชื่อ · 1 วัน = 1 เหตุการณ์ (แบบเกมหลักที่เดินทีละปี) สูงสุด 30 วัน
//  เรื่องของวันเลือกจาก POOL ตามน้ำหนัก (ความจำเป็น/สิ่งที่ค้นพบ/สุ่ม) · เพิ่มเหตุการณ์ = เพิ่มก้อนใน POOL
//  ค่า 4 ตัว: 💧น้ำ 🍖อิ่ม 💪แรง (หมด = ตาย) 🧠ใจ (ต่ำ = เห็นภาพหลอน)
//  แผนที่ 6×6 เปิดเมื่อเลือกเดินสำรวจในเหตุการณ์ · สร้าง กองไฟ/เพิง/SOS/ที่รองน้ำฝน/แพ · พยากรณ์อากาศเชื่อได้ ~70%
//  ความลับเกาะ 2 แบบ (สุ่มตามวัน): smug = อ่าวขนของเถื่อน · turt = หาดวางไข่เต่า+กล้องอุทยาน
//  เพื่อนติดเกาะมีเรื่องปิดบัง (ต้น/มายด์/เก่ง) · ฉากจบ 8 แบบ
//  เกาะประจำวัน: ทุกคนได้เกาะ/เหตุ/อากาศ/ผลสุ่มชุดเดียวกัน (เลือกเหมือนกัน = ผลเหมือนกัน)
//  ทางเข้า: การ์ดในหมวด 🏙️ ยุคปัจจุบัน ของหน้าเลือกโลก (ไม่แยกเป็นการ์ดเดี่ยว)
//  เบต้า: เล่นในเครื่องอย่างเดียว · ไม่ขึ้นทำเนียบ · ไม่ยุ่งกับเซฟชีวิต · เซฟรอบที่เล่นค้างไว้ LS murim_isle_run
//  ดีบัก: window._isle = {G, sim(n), end(k)}
// ============================================================
(function(){
if(window._isle)return;
const $$=id=>document.getElementById(id);
const E=s=>String(s==null?'':s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const LG=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const LP=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const vb=ms=>{try{vib(ms)}catch(e){}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function rngOf(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const today=()=>{const d=new Date(Date.now()+7*3600e3);return d.getUTCFullYear()*10000+(d.getUTCMonth()+1)*100+d.getUTCDate()};

// ---------- ข้อมูล ----------
const SLOT=['🌅 เช้า','☀️ บ่าย','🌙 คืน'];
const WX={hot:{ic:'🔆',n:'แดดเปรี้ยง'},cloud:{ic:'⛅',n:'เมฆครึ้ม'},rain:{ic:'🌧️',n:'ฝนตก'},storm:{ic:'⛈️',n:'พายุ'},calm:{ic:'🌤️',n:'ทะเลสงบ'}};
const FC={hot:'ฟ้าใสไม่มีเมฆ พรุ่งนี้แดดน่าจะแรง',cloud:'เมฆเริ่มก่อตัว พรุ่งนี้น่าจะครึ้ม',rain:'กลิ่นดินชื้นลอยมา พรุ่งนี้ฝนน่าจะตก',storm:'ฟ้าทางตะวันตกแดงก่ำ ลมเปลี่ยนทิศ… พรุ่งนี้อาจมีพายุ',calm:'คลื่นเบาลงเรื่อยๆ พรุ่งนี้ทะเลน่าจะสงบ'};
const T={
 camp:{ic:'🛟',n:'จุดเกยฝั่ง'},beach:{ic:'🏖️',n:'หาดทราย'},rock:{ic:'🪨',n:'โขดหิน'},jungle:{ic:'🌳',n:'ป่าทึบ'},palm:{ic:'🌴',n:'ดงมะพร้าว'},
 stream:{ic:'💧',n:'ลำธาร'},cave:{ic:'🕳️',n:'ถ้ำ'},cliff:{ic:'⛰️',n:'หน้าผา'},wreck:{ic:'🚢',n:'ซากเรือเก่า'},
 cove:{ic:'⚓',n:'อ่าวลับ'},station:{ic:'🛖',n:'สถานีร้าง'},tbeach:{ic:'🐢',n:'หาดรอยลาก'},sea:{ic:'🌊',n:'ทะเล'}};
const IT={wood:['🪵','ไม้'],rope:['🪢','เชือก'],tarp:['⛺','ผ้าใบ'],bottle:['🧴','ขวด'],knife:['🔪','มีด'],lighter:['🔥','ไฟแช็ก'],mirror:['🪞','กระจก'],mask:['🤿','หน้ากากดำน้ำ'],torch:['🔦','ไฟฉาย'],radio:['📻','วิทยุ'],kit:['🩹','ชุดปฐมพยาบาล']};
const BU={
 fire:{ic:'🔥',n:'กองไฟ',need:{wood:3},e:10,d:'ต้มน้ำ ย่างปลา ควันเรียกเรือ อุ่นใจตอนกลางคืน (กินไม้คืนละ 1)'},
 shel:{ic:'🏕️',n:'เพิงพัก',need:{wood:4},e:18,d:'หลบพายุ นอนแล้วฟื้นแรงมากขึ้น (มีผ้าใบ = ทนกว่า)'},
 sos:{ic:'🆘',n:'ป้าย SOS บนหาด',need:{wood:3},e:15,d:'คนบนเครื่องบิน/เรือมองเห็นง่ายขึ้น · พายุพังได้'},
 rain:{ic:'🪣',n:'ที่รองน้ำฝน',need:{bottle:1},e:6,d:'ฝนตก = ได้น้ำสะอาดเยอะ'},
 raft:{ic:'🛶',n:'แพ',need:{wood:12,rope:2,tarp:1},e:30,d:'ออกทะเลเองตอนอากาศดี · เสี่ยงมาก'}};
const CP={
 ton:{ic:'🧔🏽',n:'พี่ต้น',r:'คนขับเรือ ชาวเลกระบี่ อายุ 41',sk:'ตกปลาเก่ง · อ่านคลื่นเป็น'},
 mind:{ic:'👩🏻',n:'มายด์',r:'เพื่อนสายคอนเทนต์ ผู้ติดตาม 8.2 หมื่น',sk:'ถือมือถือเครื่องเดียวที่ยังติด'},
 keng:{ic:'🧑🏻',n:'เก่ง',r:'เพื่อนสายแคมป์ (บอกว่า)',sk:'ก่อไฟได้โดยไม่ใช้ไฟแช็ก'}};
const SC={
 longtail:{ic:'🚤',n:'ทริปทะเลกระบี่',cp:['ton','mind'],inv:{rope:1,tarp:1,bottle:2,lighter:1},ph:14,
  x:'วันหยุดยาว คุณกับมายด์เหมาเรือหางยาวของพี่ต้นเที่ยวทะเลกระบี่ ขากลับฟ้าดำทั้งแถบ คลื่นสูงกว่าหลังคาเรือ เครื่องดับกลางทะเล เรือลอยทั้งคืน ตื่นมาเรือเกยหาดอยู่บนเกาะที่ไม่มีในแผนที่ มือถือของมายด์เหลือแบต 14% ไม่มีสัญญาณสักขีด'},
 squid:{ic:'🦑',n:'ออกเรือไดหมึก อ่าวไทย',cp:['ton','keng'],inv:{knife:1,torch:1,bottle:1},ph:22,
  x:'คุณกับเก่งตามพี่ต้นออกเรือไดหมึกกลางคืนกลางอ่าวไทย พายุดีเปรสชันมาเร็วกว่าที่พยากรณ์บอกไว้ เรือรั่ว ทั้งสามคนต้องกอดถังน้ำมันเปล่าลอยคอจนถึงเช้า คลื่นซัดมาเกยเกาะเล็กๆ มือถือคุณจมทะเลไปแล้ว ของเก่งเหลือ 22%'},
 dive:{ic:'🤿',n:'ทริปดำน้ำค้างคืน',cp:['mind'],inv:{mask:1,bottle:1},ph:31,
  x:'ทริปดำน้ำค้างคืนทะเลอันดามัน ตีสองเรือชนหินโสโครก คนอื่นขึ้นเรือยางไปหมดแล้ว แต่คุณกับมายด์ตกน้ำในความมืด ว่ายตามแสงจันทร์จนมาเกยเกาะหิน มือถือในถุงกันน้ำของคุณเหลือ 31%'}};
const END={
 rescue:{ic:'🚁',n:'รอดแล้ว!',c:'#6ad0ff'},raft:{ic:'🛶',n:'ล่องแพกลับฝั่ง',c:'#ffd24a'},king:{ic:'👑',n:'เจ้าเกาะ',c:'#ffb36a'},
 hsmug:{ic:'🚔',n:'ฮีโร่ทลายขบวนการ',c:'#7affc0'},sride:{ic:'🤐',n:'รอดแบบห้ามพูด',c:'#c0a0ff'},
 hturt:{ic:'🐢',n:'ผู้พิทักษ์รังเต่า',c:'#7affc0'},viral:{ic:'📸',n:'ไวรัลกินไข่เต่า',c:'#ff8aa0'},dead:{ic:'💀',n:'ไม่ได้กลับบ้าน',c:'#ff5a6a'}};

// ---------- CSS ----------
const css=document.createElement('style');css.textContent=`
#isS{position:fixed;inset:0;z-index:9500;overflow-y:auto;overflow-x:hidden;background:linear-gradient(180deg,#0b2b3a 0%,#0a1f2c 40%,#07131c 100%);color:#e9f6ff;-webkit-tap-highlight-color:transparent;overscroll-behavior:contain}
#isS .iw{max-width:560px;margin:0 auto;padding:calc(10px + env(safe-area-inset-top)) 12px calc(26px + env(safe-area-inset-bottom));box-sizing:border-box;position:relative}
#isS .isX{position:absolute;right:10px;top:calc(8px + env(safe-area-inset-top));z-index:5;width:36px;height:36px;border-radius:50%;border:1px solid #ffffff33;background:#0006;color:#fff;font-size:15px;cursor:pointer}
#isS h2{margin:4px 44px 2px 0;font-size:19px}#isS .sub{font-size:12px;opacity:.75}
#isS .hd{display:flex;align-items:center;gap:8px;margin-right:44px}#isS .hd b{font-size:17px}#isS .hd .wx{margin-left:auto;font-size:12px;padding:3px 9px;border-radius:999px;background:#ffffff14}
#isS .bars{display:grid;grid-template-columns:1fr 1fr;gap:5px 10px;margin:8px 0 6px}
#isS .bar{font-size:11.5px;display:flex;align-items:center;gap:5px}#isS .bar i{font-style:normal;width:18px;text-align:center}
#isS .bar .tr{flex:1;height:8px;border-radius:5px;background:#ffffff18;overflow:hidden}#isS .bar .tr span{display:block;height:100%;border-radius:5px;transition:width .35s}
#isS .bar b{width:24px;text-align:right;font-variant-numeric:tabular-nums}
#isS .bar.lo b{color:#ff7a7a}#isS .bar.lo .tr{box-shadow:0 0 0 1px #ff5a5a88}
#isS .chips{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0}#isS .chip{font-size:11px;padding:2px 7px;border-radius:999px;background:#ffffff12;border:1px solid #ffffff1a;white-space:nowrap}
#isS .chip.bu{background:#ffcf6a22;border-color:#ffcf6a55}#isS .chip.cp{background:#7ad0ff1c;border-color:#7ad0ff44}
#isS .map{display:grid;grid-template-columns:repeat(6,1fr);gap:2px;margin:8px auto;max-width:240px;padding:5px;border-radius:12px;background:#0e5a72}
#isS .tl{aspect-ratio:1;border-radius:5px;border:0;padding:0;font-size:16px;display:flex;align-items:center;justify-content:center;position:relative;background:#e9d7a6;color:#000;cursor:default}
#isS .tl.sea{background:transparent;opacity:.35;font-size:14px}#isS .tl.fog{background:#163b48;color:#ffffff40;font-size:13px}
#isS .tl.fr{background:#2a5f70;color:#fff;cursor:pointer;box-shadow:inset 0 0 0 2px #ffe27a88;animation:isPu 1.6s ease-in-out infinite}
#isS .tl.jungle,#isS .tl.palm,#isS .tl.stream{background:#8fc78a}#isS .tl.cave,#isS .tl.cliff,#isS .tl.rock{background:#b8b2a2}#isS .tl.cove,#isS .tl.tbeach{background:#f2d48a}
#isS .tl .me{position:absolute;right:1px;bottom:0;font-size:11px}
#isS .fc{font-size:12px;padding:7px 10px;border-radius:10px;background:#ffffff0d;margin:6px 0}
#isS .log{font-size:12.5px;line-height:1.55;margin:6px 0;padding:8px 10px;border-radius:12px;background:#00000038;max-height:170px;overflow-y:auto}
#isS .log p{margin:0 0 4px}#isS .log p.n{color:#ffe08a}#isS .log p.b{color:#ff9a9a}#isS .log p.g{color:#9affc8}
#isS .acts{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:8px}
#isS .ab{border:0;border-radius:13px;padding:10px 8px;font:inherit;font-weight:800;font-size:13.5px;color:#062433;background:linear-gradient(180deg,#e8fbff,#8fdcff 60%,#4ab0d8);box-shadow:0 3px 0 #1f5f78;cursor:pointer;line-height:1.25}
#isS .ab small{display:block;font-weight:600;font-size:10.5px;opacity:.75}#isS .ab:disabled{opacity:.35}
#isS .ab.w{grid-column:1/-1}#isS .ab.gh{background:#ffffff14;color:#e9f6ff;box-shadow:none;border:1px solid #ffffff2a}
#isS .ab.hot{color:#fff;background:linear-gradient(180deg,#ffb36a,#e2642a 60%,#a8401a);box-shadow:0 3px 0 #5a2008}
#isS .ev{margin-top:8px;padding:12px;border-radius:16px;background:linear-gradient(160deg,#ffffff16,#ffffff08);border:1px solid #ffffff2a;animation:isIn .35s ease-out}
#isS .ev h3{margin:0 0 6px;font-size:16px}#isS .ev p{margin:0 0 4px;font-size:13.5px;line-height:1.6}
#isS .card{padding:12px;border-radius:16px;background:#ffffff0f;border:1px solid #ffffff1f;margin:10px 0;font-size:13px;line-height:1.6}
#isS .card ul{margin:4px 0;padding-left:18px}
#isS .big{text-align:center;padding:16px 6px 4px}#isS .big .e{font-size:60px;animation:isIn .6s cubic-bezier(.2,1.4,.4,1)}#isS .big h3{margin:6px 0 2px;font-size:22px}
#isS .got{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0}#isS .got span{font-size:20px;width:34px;height:34px;display:flex;align-items:center;justify-content:center;border-radius:10px;background:#ffffff12}#isS .got span.no{filter:grayscale(1) brightness(.4)}
#isS .note{font-size:11.5px;opacity:.65;text-align:center;margin-top:8px;line-height:1.5}
#isS .hal{animation:isHal 3s ease-in-out infinite}
@keyframes isPu{50%{box-shadow:inset 0 0 0 2px #ffe27a}}
@keyframes isIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes isHal{50%{filter:hue-rotate(40deg) blur(.4px)}}
body.mRM #isS *{animation:none!important;transition:none!important}
#isEnt{position:relative;margin:10px 2px 4px;border-radius:18px;overflow:hidden;cursor:pointer;min-height:156px;border:2px solid #4ab0d8;box-shadow:0 0 0 1px #000,0 6px 18px #0008;display:flex;flex-direction:column;justify-content:flex-end;padding:12px;color:#fff;box-sizing:border-box}
#isEnt canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;image-rendering:pixelated;z-index:0}
#isEnt:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#0007 0%,#0003 38%,#0008 62%,#000d);z-index:0}
#isEnt>*:not(canvas){position:relative;z-index:1}
#isEnt .t{display:flex;align-items:center;gap:7px}#isEnt b{font-size:18px;text-shadow:0 2px 4px #000}
#isEnt .bt{font-size:10px;font-weight:900;letter-spacing:.6px;padding:2px 7px;border-radius:999px;background:linear-gradient(180deg,#5ad0ff,#1a7aa8)}
#wPick #isEnt small,#isEnt small{display:block;color:#fff;font-size:11.5px;opacity:1;margin-top:2px;text-shadow:0 1px 3px #000}
#isEnt .go{margin-top:9px;border:0;border-radius:12px;padding:10px;font:inherit;font-weight:900;font-size:14.5px;color:#062433;background:linear-gradient(180deg,#e8fbff,#8fdcff 60%,#4ab0d8);box-shadow:0 3px 0 #1f5f78}
#isEnt:active{transform:scale(.985)}`;
document.head.appendChild(css);

// ---------- สถานะ ----------
let G=null,X=null;// X = ส่วนขยายจาก w/isle2.js (เนื้อหา/มินิเกม/ฉาก/เสียง) · ไม่มีก็เล่นแบบเดิมได้
const rr=()=>{G.n=(G.n||0)+1;return rngOf((G.seed^Math.imul(G.n,0x9E3779B1))>>>0)()};
const ch=p=>rr()<p,pk=a=>a[Math.floor(rr()*a.length)];
const has=k=>(G.inv[k]|0)>0;
const known=t=>G.map.some(x=>x.t===t&&x.k);
const nb=i=>{const x=i%6,y=(i/6)|0,o=[];if(x>0)o.push(i-1);if(x<5)o.push(i+1);if(y>0)o.push(i-6);if(y<5)o.push(i+6);return o};
const frontier=()=>{const s=new Set();G.map.forEach((m,i)=>{if(m.k)nb(i).forEach(j=>{const n=G.map[j];if(!n.k&&n.t!=='sea')s.add(j)})});return s};
const log=(s,c)=>{G.log.push({s,c:c||'',d:G.day})};
const add=(k,v)=>{G.st[k]=clamp(G.st[k]+v,0,100)};

function genMap(seed){
 const R=rngOf(seed),P=a=>a[Math.floor(R()*a.length)],m=[];
 for(let i=0;i<36;i++){const x=i%6,y=(i/6)|0,edge=x===0||y===0||x===5||y===5;m.push({t:edge?(R()<.22?'rock':'beach'):(R()<.18?'beach':'jungle'),k:0,v:0})}
 [0,5,30,35].forEach(i=>m[i].t='sea');
 const per=[],inn=[];m.forEach((t,i)=>{if(t.t==='sea')return;const x=i%6,y=(i/6)|0;(x===0||y===0||x===5||y===5?per:inn).push(i)});
 const used=new Set(),take=(arr,f)=>{const c=arr.filter(i=>!used.has(i)&&(!f||f(i)));const i=c.length?P(c):P(arr.filter(i=>!used.has(i)));used.add(i);return i};
 const start=take(per,i=>i%6===0||((i/6)|0)===5);m[start].t='camp';
 const far=i=>Math.abs(i%6-start%6)+Math.abs(((i/6)|0)-((start/6)|0));
 m[take(per,i=>far(i)>=4)].t='wreck';
 m[take(inn)].t='stream';
 m[take(inn.concat(per),i=>far(i)>=2)].t='cave';
 m[take(per,i=>((i/6)|0)===0||i%6===5)].t='cliff';
 m[take(inn.concat(per),i=>far(i)<=3&&far(i)>=1)].t='palm';
 m[take(inn.concat(per),i=>far(i)>=3)].t='palm';
 return {m,start,take,per,inn,far};
}
function newGame(seed,daily,opt){
 openDecision=null;
 const R=rngOf(seed^0x51ED);const scK=['longtail','squid','dive'][Math.floor(R()*3)];let sec=R()<.5?'smug':'turt';if(X)sec=X.secret(R,sec);
 const mm=genMap(seed);const m=mm.m;
 if(sec==='smug'){m[mm.take(mm.per,i=>mm.far(i)>=5)].t='cove'}
 else if(sec==='turt'){m[mm.take(mm.per,i=>mm.far(i)>=4)].t='tbeach';m[mm.take(mm.inn.concat(mm.per),i=>mm.far(i)>=2)].t='station'}
 if(X)X.place(mm,sec,R);
 m[mm.start].k=1;m[mm.start].v=1;
 const wx=['cloud'];let prev='cloud';
 for(let d=2;d<=31;d++){let r=R(),w=r<.3?'hot':r<.58?'cloud':r<.78?'rain':r<.88?'storm':'calm';if(w==='storm'&&(prev==='storm'||d<3))w='cloud';wx.push(w);prev=w}
 const fcOk=[];for(let d=0;d<=31;d++)fcOk.push(R()<.72);
 const S=SC[scK];
 G={v:2,seed,daily,sc:scK,sec,day:1,n:0,st:{w:62,f:58,e:70,m:66},inv:Object.assign({wood:0,rope:0,tarp:0,bottle:0,knife:0,lighter:0,mirror:0,mask:0,torch:0,radio:0,kit:0},S.inv),
  ph:S.ph,b:{fire:0,lit:0,shel:0,sos:0,rain:0,raft:0},map:m,pos:mm.start,wx,fcOk,cp:(X?X.cps(scK,R,S.cp):S.cp).map(k=>({k,tr:0,s:0})),f:{},log:[],end:null,acts:0};
 log('— วันที่ 1 · ⛅ เมฆครึ้มหลังพายุ —','n');
 if(X)X.init(G,opt||{});
}
const save=()=>{if(G&&!G.end&&!G.sim&&!G.life)LP('murim_isle_run',Object.assign({},G,{ev:null}))};

// ---------- เดินวัน ----------
// 1 วัน = 1 เหตุการณ์: dawn(อากาศ/ผลตามนัด) → pickDay() เลือกเรื่องของวัน → ผู้เล่นเลือก → done(ผล) → ▶ วันถัดไป → nextDay(ลดค่า/พักฟื้น)
function nextDay(){
 openDecision=null;
 if(G.end||G.ev||!G.rd)return;G.rd=null;
 const w=G.wx[G.day-1],nc=G.cp.length;
 add('w',-(w==='hot'?16:w==='rain'||w==='storm'?7:11));add('f',-(8+(nc>1?1:0)));
 add('m',(G.b.lit?1:-2)-(nc?0:2));
 add('e',10+(G.b.shel?8:0)+(G.b.lit?3:0));
 // แคมป์ที่ตั้งหลักได้แล้ว: ของที่รู้จัก/สร้างไว้/เพื่อน ช่วยประคองทุกวัน (ต้นเกมยาก ปลายเกมเริ่มอยู่ได้)
 const has2=k=>G.cp.some(c=>c.k===k);
 if(known('stream'))add('w',5);if(known('palm')){add('w',3);add('f',3)}if(G.b.lit)add('f',3);
 if(has2('ton'))add('f',3);if(has2('keng'))add('w',2);if(has2('mind'))add('m',2);
 if(X)X.daily();
 if(G.st.w<=0){add('e',-18);log('คอแห้งจนตาลาย ปากแตกเป็นร่อง','b')}
 if(G.st.f<=0){add('e',-10);log('ท้องร้องจนมือสั่น','b')}
 if(G.st.m<=0)add('e',-6);
 if(G.st.e<=0)return die(G.st.w<=0?'ขาดน้ำ':G.st.f<=0?'อดอาหาร':'หมดแรง');
 if(G.b.lit){if(G.inv.wood>0)G.inv.wood--;else{G.b.lit=0;log('ไม้หมด กองไฟมอดดับตอนเช้ามืด')}}
 G.day++;G.nd=0;dawn();save();draw();const sc=$$('isS');if(sc)sc.scrollTop=0;
}
function dawn(){
 if(G.end)return;
 if(G.day>30)return dayThirty();
 const w=G.wx[G.day-1];log(`— วันที่ ${G.day} · ${WX[w].ic} ${WX[w].n} —`,'n');
 if(w==='storm'){
  if(G.b.shel||G.f.caveN){add('e',-6);add('m',-6);log(G.b.shel?'พายุพัดทั้งคืน เพิงโยกไปมาแต่ยังอยู่ ทุกคนกอดเข่ารอฟ้าสาง':'ทุกคนหลบพายุในถ้ำ ค้างคาวบินว่อนทั้งคืน แต่แห้ง')}
  else{add('e',-24);add('m',-15);log('พายุเข้ากลางดึก ไม่มีที่หลบ ฝนตบหน้าจนเช้า หนาวจนฟันกระทบกัน','b')}
  if(G.b.lit){G.b.lit=0;log('กองไฟดับ')}
  if(G.inv.wood>1&&!G.f.tied){const l=Math.ceil(G.inv.wood/2);G.inv.wood-=l;log(`ไม้ที่กองไว้ปลิวหายไป ${l} ท่อน`)}
  if(G.b.sos&&!G.f.tied&&ch(.5)){G.b.sos=0;log('ป้าย SOS บนหาดพังหายไปกับคลื่น','b')}
  if(G.b.shel&&!G.f.tarpSh&&ch(.35)){G.b.shel=0;log('เพิงใบไม้พังลงมาทั้งหลัง','b')}
  add('w',10);
 }else if(w==='rain'){
  const g=G.b.rain?32:has('bottle')?12:6;add('w',g);log(G.b.rain?`ฝนตกเต็มที่รอง ได้น้ำสะอาดเยอะ (+${g})`:`แหงนหน้ารับน้ำฝน (+${g})`,'g');
  if(G.b.lit&&!G.b.shel&&ch(.6)){G.b.lit=0;log('ฝนตกใส่กองไฟจนดับ')}
 }
 G.f.caveN=0;G.f.tied=0;
 if(G.st.e<=0)return die('หนาวตายในพายุ');
 if(G.f.rescAt&&G.day>=G.f.rescAt)return rescueArrive();
 if(G.sec==='turt'&&(G.day===13||G.day===26))return rangers();
 if(X&&X.dawn())return;
 pickDay();
}

// ---------- จบเกม ----------
function die(cause){G.f.cause=cause;finish('dead')}
function finish(k){
 if(G.end)return;G.end=k;G.ev=null;G.rd=null;
 const rec=LG('murim_isle',{d:{},got:{},n:0});rec.n=(rec.n|0)+1;rec.got=rec.got||{};rec.got[k]=1;rec.d=rec.d||{};
 if(G.daily){const key=String(G.seed),cur=rec.d[key];if(!cur||(cur.end==='dead'&&k!=='dead')||(k==='dead')===(cur.end==='dead')&&G.day>cur.day)rec.d[key]={day:G.day,end:k}}
 if(!G.sim){LP('murim_isle',rec);LP('murim_isle_run',null);vb(k==='dead'?[60,40,60]:40)}if(X)try{X.onFinish(k,rec)}catch(e){console.error('isle fin',e)}if(!G.sim)draw();
}
function rescueArrive(){
 G.f.etxt={msg:'เช้านั้นมีเสียงใบพัดดังมาจากทางเหนือ เฮลิคอปเตอร์ของหน่วยกู้ภัยบินวนรอบเกาะสองรอบก่อนลงจอดบนหาด ข้อความพิกัดที่ส่งออกไปได้ถึงมือคนจริงๆ',
  cam:'เรือของเจ้าหน้าที่อุทยานแล่นตรงมาที่หาด คนแรกที่กระโดดลงน้ำตะโกนว่า "เห็นในกล้องแล้ว! ตัวหนังสือ HELP นั่นคุณใช่ไหม"',
  btl:'เรือประมงลำหนึ่งแล่นตรงเข้ามา ไต้ก๋งชูขวดพลาสติกใบหนึ่งให้ดู ข้างในคือกระดาษที่คุณเขียนเมื่อหลายวันก่อน "เก็บได้ตอนกู้อวน ไม่คิดว่าจะเป็นเรื่องจริง"'}[G.f.rescBy]||'มีเรือมารับ';
 finish('rescue')}
function dayThirty(){
 G.day=30;
 ev('⛵ วันที่ 30','เรือประมงลำหนึ่งหลบลมเข้ามาจอดในอ่าว ไต้ก๋งมองคุณตั้งแต่หัวจรดเท้าแล้วถามว่า "อยู่ที่นี่มาเดือนนึงเลยเหรอ" ทุกคนวิ่งลงน้ำ ส่วนคุณหันกลับไปมองเพิง กองไฟ และเกาะที่เลี้ยงคุณมาตลอด 30 วัน',[
  ['🏠 กลับบ้าน',()=>{G.f.etxt='คุณขึ้นเรือพร้อมทุกคน หันกลับไปมองเกาะจนมันเล็กเหลือแค่จุดเดียว';finish('rescue')}],
  ['👑 ฝากบอกที่บ้านด้วย ผมอยู่ต่อ',()=>{if(G.st.f+G.st.w<70){log('ไต้ก๋งไม่ยอม "สภาพนี้อยู่ต่ออีกอาทิตย์เดียวก็ตาย ขึ้นเรือ!"','b');G.f.etxt='ไต้ก๋งลากคุณขึ้นเรือทั้งที่ยังเถียงอยู่';finish('rescue')}else finish('king')}]]);
}

// ---------- เครื่องมือเหตุการณ์ ----------
// Day decisions: compare clamped values at resolution (including late minigame results).
let openDecision;
function islandBefore(label){
 const data={run:G,day:G.day,label:String(label).replace(/<[^>]*>/g,'').trim().slice(0,52),st:{...G.st},trust:{}};
 for(const c of G.cp)data.trust[c.k]=c.tr||0;
 return data
}
function islandAfter(){
 const old=openDecision;openDecision=null;
 if(!old||old.run!==G||old.day!==G.day||G.sim)return '';
 const parts=[],sign=n=>(n>0?'+':'')+n;
 for(const [k,n] of Object.entries({w:'น้ำ',f:'อิ่ม',e:'แรง',m:'ใจ'})){
  const diff=Math.round((G.st[k]-old.st[k])*10)/10;
  if(diff)parts.push(n+' '+sign(diff))
 }
 for(const c of G.cp){
  if(old.trust[c.k]==null)continue;
  const diff=(c.tr||0)-old.trust[c.k];if(!diff)continue;
  parts.push((CP[c.k]?.n||c.k)+' ไว้ใจ '+sign(diff));
  c.lastTrust={day:G.day,label:old.label}
 }
 return parts.join(' · ')
}
function islandSupport(){
 if(G.f.trustHelp||G.day>28||G.day<3||G.st.e>=55)return false;
 const friend=G.cp.find(c=>c.tr>=2&&c.lastTrust&&c.lastTrust.day<G.day);
 if(!friend)return false;
 const name=CP[friend.k]?.n;if(!name)return false;
 const when=friend.lastTrust;
 ev('🤝 เวรของวันนี้',name+' จำได้ว่าวันที่ '+when.day+' คุณเลือก “'+when.label+'” ตอนนี้เห็นคุณเหนื่อยจึงอาสาเข้าเวรแทน',[
  O('รับน้ำใจและพัก',()=>{G.f.trustHelp=1;add('e',16);done(name+' ออกไปดูชายหาดแทน คุณจึงได้พักเต็มที่','g')},false,'ได้พักฟื้นแรง'),
  O('ออกเวรด้วยกัน',()=>{G.f.trustHelp=1;friend.tr++;add('m',10);add('e',-4);done('คุณสองคนผลัดกันเฝ้าทะเลจนเช้า','g')},false,'ใช้แรง 4 · ได้กำลังใจและความไว้ใจ')
 ]);
 return true
}
function ev(t,x,opts,cls){G.ev={t,x,o:opts,cls:cls||''};G.rd=null;draw()}
function done(msg,c){const delta=islandAfter();G.ev=null;if(msg)log(msg,c);if(!G.end){G.rd={s:msg||'',c:c||'',delta};save()}draw()}
const O=(t,f,dis,sm)=>[t,f,dis,sm];
const DIR=(i)=>{const dx=i%6-G.pos%6,dy=((i/6)|0)-((G.pos/6)|0);return Math.abs(dx)>=Math.abs(dy)?(dx>0?'ทางตะวันออก':'ทางตะวันตก'):(dy>0?'ลงใต้':'ขึ้นเหนือ')};
const HINT={stream:'ได้ยินเสียงน้ำไหลแว่วๆ',palm:'เห็นยอดมะพร้าวโผล่เหนือป่า',cliff:'เนินสูงชันขึ้นไปเรื่อยๆ',wreck:'มีอะไรเป็นเหล็กสะท้อนแดดวาบๆ',cave:'ผาหินมีช่องมืดๆ',cove:'นกนางนวลบินวนเหนือแนวหิน',station:'เห็นหลังคาสังกะสีขึ้นสนิม',tbeach:'หาดทรายขาวทอดยาว',jungle:'ป่าทึบ ยุงหึ่ง',beach:'แนวหาดเลียบไป',rock:'โขดหินระเกะระกะ'};
function exOpts(n){const fr=[...frontier()];if(!fr.length)return[];
 fr.sort((a,b)=>(Math.abs(a%6-G.pos%6)+Math.abs(((a/6)|0)-((G.pos/6)|0)))-(Math.abs(b%6-G.pos%6)+Math.abs(((b/6)|0)-((G.pos/6)|0))));
 const pick=[];const seenD=new Set();for(const i of fr){const d=DIR(i);if(seenD.has(d))continue;seenD.add(d);pick.push(i);if(pick.length>=(n||2))break}
 return pick.map(i=>O(`🧭 เดิน${DIR(i)}`,()=>explore(i),G.st.e<8,rr()<.75?HINT[G.map[i].t]:'ไม่รู้ว่ามีอะไร'))}
const waterOpts=()=>{const o=[];
 if(known('stream'))o.push(O(G.b.lit&&has('bottle')?'💧 ตักน้ำลำธารมาต้ม':'💧 ไปกินน้ำลำธาร',W_stream,0,G.b.lit&&has('bottle')?'สะอาด ปลอดภัย':'ดิบ อาจท้องเสีย'));
 if(known('palm'))o.push(O('🥥 ทุบมะพร้าว',W_palm,0,'น้ำ + เนื้อ'));
 if(!known('stream')&&!known('palm'))o.push(O('🍃 เลียน้ำค้างจากใบไม้',()=>{add('w',7);done('เลียน้ำค้างจากใบไม้ทีละหยด ได้แค่พอชื้นคอ (น้ำ +7)')}));
 return o};
const foodOpts=()=>{const o=[],ton=G.cp.some(c=>c.k==='ton'),tool=has('knife')||has('rope')||has('mask')||ton;
 if(tool)o.push(O(has('mask')?'🤿 ดำน้ำแทงปลา':'🎣 ตกปลาริมโขดหิน',F_fish,G.st.e<8,G.b.lit?'ได้แล้วย่างเลย':'ไม่มีไฟ = กินดิบ'));
 o.push(O('🐚 ขุดหอยตามหาด',()=>{add('e',-5);add('f',9);done('ขุดหอยเสียบได้กำมือหนึ่ง เคี้ยวทั้งทราย (อิ่ม +9)')}));
 if(known('palm'))o.push(O('🥥 เก็บมะพร้าวหล่น',()=>{add('e',-4);add('f',11);add('w',5);done('เก็บมะพร้าวหล่นมาแกะ (อิ่ม +11 น้ำ +5)','g')}));
 return o};
function W_stream(){add('e',-6);if(G.b.lit&&has('bottle')){add('w',38);return done('ตักน้ำจากลำธารมาต้มในขวด รอเย็นแล้วค่อยกิน (น้ำ +38)','g')}
 add('w',34);if(ch(.28)){add('w',-18);add('e',-10);return done('กินน้ำลำธารดิบๆ คืนนั้นท้องเสียหนัก (น้ำ +16 แรง −10)','b')}done('กินน้ำลำธารจนพุงกาง (น้ำ +34)','g')}
function W_palm(){add('e',-4);add('w',17);add('f',7);done('ทุบมะพร้าวกับหิน ได้ทั้งน้ำทั้งเนื้อ (น้ำ +17 อิ่ม +7)','g')}
function F_fish(sc){if(X&&sc==null&&!G.sim)return X.mg(has('mask')?'dive':'fish',v=>F_fish(v));add('e',-9);const ton=G.cp.some(c=>c.k==='ton'),gear=X?X.gear():0;
 if(sc!=null?sc>=.25||ch(.2):ch((ton?.72:.52)+gear*.06)){const n=sc!=null?Math.max(1,Math.round(sc*3)+(gear>=2?1:0)):(ch(.35)?2:1);if(X)X.catch(n);if(G.b.lit){add('f',22*n);return done(`${has('mask')?'ดำน้ำแทงปลา':'ตกปลาริมโขดหิน'}ได้ ${n} ตัว ย่างบนกองไฟหอมไปทั้งหาด (อิ่ม +${22*n})`,'g')}
  add('f',11*n);if(ch(.2)){add('e',-8);return done(`ได้ปลา ${n} ตัว แต่ไม่มีไฟ ต้องกินดิบ ปวดท้องทั้งบ่าย (อิ่ม +${11*n} แรง −8)`,'b')}return done(`ได้ปลา ${n} ตัว กินดิบแบบซาชิมิจำใจ (อิ่ม +${11*n})`,'g')}
 done('นั่งตกทั้งวัน ปลาตอดเหยื่อไปหมดแต่ไม่ติดสักตัว','b')}
function woodRun(){add('e',-12);const n=2+(ch(.5)?1:0)+(has('knife')?1:0);G.inv.wood+=n;done(`เข้าป่าหักกิ่งไม้แห้งกลับมา ${n} ท่อน`,'g')}
function rest(){add('e',G.b.shel?16:12);add('m',5);done(`นอนพักใต้ร่มไม้ทั้งวัน ฟังเสียงคลื่น (แรง +${G.b.shel?16:12} ใจ +5)`)}
const canB=b=>!G.b[b]&&(!BU[b].req||G.b[BU[b].req])&&(!BU[b].cond||BU[b].cond())&&Object.entries(BU[b].need).every(([i,n])=>(G.inv[i]|0)>=n);
const buildOpts=()=>Object.keys(BU).filter(canB).map(b=>O(`${BU[b].ic} สร้าง${BU[b].n}`,()=>build(b),0,BU[b].d));

// ---------- เลือกเรื่องของวัน ----------
const POOL=[
 // ===== ตามความจำเป็น =====
 {id:'d1',w:()=>G.day===1?999:0,f:()=>ev('🛟 เช้าแรกบนเกาะ',`${SC[G.sc].x}`,[
   O('🧭 แยกกันสำรวจรอบเกาะ',()=>{const fr=[...frontier()];explore(fr[Math.floor(rr()*fr.length)])},0,'รู้จักเกาะให้เร็วที่สุด'),
   O('🪵 เก็บไม้ เตรียมก่อไฟก่อนค่ำ',woodRun,0,'ไม้ +2–4'),
   O('🔍 ค้นของที่ติดตัวมาด้วย',()=>{const g=pk(['bottle','rope']);G.inv[g]++;add('m',6);done(`เทกระเป๋ากับกระเป๋ากางเกงทุกใบออกมากองรวมกัน เจอ ${IT[g][0]} ${IT[g][1]} เพิ่มอีกหนึ่ง ทุกคนเริ่มหายช็อก (ใจ +6)`,'g')},0,'ใจ +6')])},
 {id:'thirst',w:()=>G.st.w<50?(60-G.st.w)*2:0,f:()=>ev('💧 คอแห้ง',pk(['ลิ้นติดเพดานปาก ทุกคนเริ่มพูดน้อยลง','เหงื่อไม่ออกแล้ว ซึ่งพี่ต้นบอกว่าไม่ใช่สัญญาณที่ดี','มายด์ถามว่าน้ำทะเลต้มกินได้ไหม ไม่มีใครตอบ']).replace(/พี่ต้น|มายด์/,m=>G.cp.some(c=>CP[c.k].n===m)?m:'ใครบางคน'),
   waterOpts().concat(exOpts(1).map(o=>{o[0]=o[0].replace('🧭 เดิน','🧭 ตามหาแหล่งน้ำ');return o})).slice(0,3))},
 {id:'hungry',w:()=>G.st.f<50?(60-G.st.f)*1.6:0,f:()=>ev('🍖 หิว',pk(['ท้องร้องดังจนต้องหัวเราะกลบ','ทุกคนเริ่มพูดถึงร้านส้มตำหน้าบ้าน','กลิ่นปลาเค็มที่ไม่มีอยู่จริงลอยมาในหัว']),foodOpts().slice(0,3))},
 {id:'scout',w:()=>frontier().size?(G.day<8?28:14):0,f:()=>ev('🧭 อีกฟากของเกาะ',pk(['ยังมีอีกหลายมุมของเกาะที่ไม่มีใครเคยไป','ทุกคนเห็นตรงกันว่าต้องรู้จักเกาะนี้มากกว่านี้','จากจุดเกยฝั่งมองเห็นแนวป่าทอดยาวขึ้นเนิน']),
   exOpts(2).concat([O('🏕️ วันนี้อยู่แคมป์ หาไม้',woodRun,0,'ไม้ +2–4')]))},
 {id:'build',w:()=>Object.keys(BU).some(canB)?(G.b.fire?16:40):0,f:()=>ev('🔨 ไม้พอแล้ว','กองไม้ที่หามาพอจะทำอะไรได้สักอย่าง',buildOpts().slice(0,3).concat([O('🪵 เก็บไว้ก่อน ไปหาไม้เพิ่ม',woodRun)])) },
 {id:'wood',w:()=>G.inv.wood<3?18:6,f:()=>ev('🪵 กองไม้ใกล้หมด',pk(['ไม้ที่เหลือแค่พอเติมไฟคืนเดียว','ป่าด้านหลังมีกิ่งไม้แห้งเยอะ แต่ยุงก็เยอะ']),[O('🪓 เข้าป่าหาไม้',woodRun,G.st.e<10,'ไม้ +2–4 · แรง −12'),O('😴 วันนี้พักก่อน',rest,0,'แรง +12')])},
 {id:'storm',w:()=>G.wx[G.day]==='storm'&&!G.b.shel?70:0,f:()=>ev('🌩️ ฟ้าแดงก่ำ','ฟ้าทางตะวันตกแดงเหมือนเลือด ลมเปลี่ยนทิศกะทันหัน นกบินกลับเข้าเกาะหมด พี่ต้นคงพูดว่า "คืนนี้มาแน่"'.replace('พี่ต้นคงพูดว่า','ใครสักคนพึมพำว่า'),[
   O('🏕️ รีบสร้างเพิงพัก',()=>build('shel'),!canB('shel'),'ต้องใช้ไม้ 4'),
   O('🕳️ ขนของไปนอนในถ้ำ',()=>{G.f.caveN=1;add('e',-6);done('ขนน้ำ ขนไม้ ขนทุกอย่างเข้าถ้ำก่อนฟ้ามืด','g')},!known('cave'),known('cave')?'ปลอดภัยคืนนี้':'ยังไม่เจอถ้ำ'),
   O('🪢 มัดทุกอย่างให้แน่น',()=>{G.f.tied=1;add('e',-6);done('ผูกกองไม้กับต้นไม้ เอาหินทับป้าย SOS แล้วหวังว่าคนจะไม่ปลิวตามไป')},0,'ของไม่หาย แต่คนเปียก')])},
 {id:'signal',w:()=>known('cliff')&&G.ph>=6&&!G.f.resc?22:0,f:()=>ev('📱 สัญญาณ',`มือถือเหลือแบต ${G.ph}% ${pk(['เมื่อวานบนหน้าผาขีดสัญญาณขึ้นวูบหนึ่ง','ทุกคนจ้องมือถือเครื่องเดียวเหมือนจ้องพระ'])}`,[
   O('⛰️ ปีนหน้าผาไปหาสัญญาณ',cliffTry,0,'แบต −6%'),O('🔋 ปิดเครื่อง เก็บแบตไว้ก่อน',()=>{add('m',-3);done('ปิดเครื่อง เก็บความหวังไว้ในถุงกันน้ำ')})])},
 {id:'radio',w:()=>has('radio')&&known('cliff')&&!G.f.radioT?30:0,f:()=>ev('📻 วิทยุ','วิทยุจากถ้ำยังมีแบต ถ้าขึ้นไปบนหน้าผาอาจส่งไปถึงใครสักคน แต่ถ้าคนที่ได้ยินคือเจ้าของกล่องพวกนั้นล่ะ',[
   O('📻 ขึ้นผา ส่งวิทยุเรียกเจ้าหน้าที่',()=>{add('e',-10);if(ch(.5)){G.f.etxt='เสียงซ่าในวิทยุเงียบลง แล้วมีเสียงตอบ "รับทราบ พิกัดเกาะ… รอที่เดิม" เจ้าหน้าที่มารับพร้อมเรือตรวจการณ์ คืนต่อมาเขาซุ่มรอที่อ่าวลับแล้วจับเรือขนบุหรี่เถื่อนได้ทั้งลำ';finish('hsmug')}else{G.f.radioT=G.day;done('กดวิทยุคุยจนคอแห้ง มีแต่เสียงซ่า','b')}}),
   O('🤫 ยังก่อน ซ่อนวิทยุไว้',()=>{G.f.radioT=G.day;done('คุณฝังวิทยุไว้ใต้ทรายข้างเพิง')})])},
 {id:'cam',w:()=>G.f.cam&&!G.f.help?40:0,f:()=>ev('📷 กล้องดักถ่าย','ไฟแดงที่กล่องพรางยังกะพริบ ข้างกล่องมีโลโก้กรมอุทยานกับเสาอากาศเล็กๆ',[
   O('✍️ เรียงไม้เป็นตัว HELP หน้ากล้อง',()=>{add('e',-14);G.f.help=1;G.f.resc=1;G.f.rescAt=G.day+2;G.f.rescBy='cam';done('ลากกิ่งไม้มาเรียงเป็นตัว HELP ตัวเบ้อเริ่ม แล้วยืนโบกมือให้กล้องถ่าย ถ้ามันส่งภาพผ่านซิมได้จริง…','g')},G.st.e<10),
   O('🙈 อย่าไปยุ่งกับของหลวง',()=>{G.f.help=1;done('คุณเดินผ่านกล้องไปเฉยๆ')})])},
 {id:'srch',w:()=>G.sec==='turt'&&known('tbeach')&&!G.f.cam?20:0,f:()=>ev('🐢 หาดรอยลาก','รอยลากกว้างบนทรายยังชัด ใครสักคนบอกว่าหาดแบบนี้อุทยานชอบแอบตั้งอะไรไว้',[
   O('🔎 ค้นตามโคนต้นไม้ริมหาด',()=>{add('e',-8);if(ch(.6)){G.f.cam=1;return done('เจอกล่องพรางสีเขียว ไฟแดงกะพริบ… กล้องดักถ่าย!','g')}done('ค้นทั้งวันไม่เจออะไร มีแต่รอยลากบนทราย')}),O('🎣 หาอาหารแถวนั้นแทน',F_fish)])},
 {id:'raft',w:()=>G.b.raft?(['calm','hot'].includes(G.wx[G.day-1])?60:15):0,f:()=>{const w=G.wx[G.day-1];ev('🛶 แพพร้อมแล้ว',`วันนี้${WX[w].n} ${w==='calm'?'ทะเลเรียบเหมือนกระจก':w==='storm'?'คลื่นสูงกว่าหัว':'คลื่นพอไหว'}`,[
   O('🛶 ออกทะเลเดี๋ยวนี้',launch,0,'เสี่ยงตามอากาศ'),O('⏳ รอวันที่ดีกว่านี้',()=>{add('m',-2);done('คุณลากแพขึ้นที่สูง มองทะเลอยู่นาน')})])}},
 {id:'talk',w:()=>G.cp.some(c=>!c.s)?12:0,f:()=>{const c=G.cp.filter(c=>!c.s)[Math.floor(rr()*G.cp.filter(c=>!c.s).length)];
   ev(`💬 คืนนี้ของ${CP[c.k].n}`,c.tr>=1?`${CP[c.k].n}นั่งเงียบอยู่ข้างกองไฟนานผิดปกติ ดูเหมือนมีเรื่องอยากเล่า`:pk([`${CP[c.k].n}นั่งมองทะเลอยู่คนเดียว`,`${CP[c.k].n}นอนไม่หลับ พลิกตัวไปมา`]),[
    O('🗣️ ไปนั่งคุยด้วย',()=>talk(c.k),0,'ใจ +8'),O('😴 ปล่อยไว้ ไปนอน',rest)])}},
 {id:'night',w:()=>G.day>2&&((G.sec==='smug'&&!known('cove'))||(G.sec==='turt'&&!known('tbeach'))||(G.sec==='turt'&&known('tbeach')))?(G.sec==='turt'&&known('tbeach')?16:12):0,f:()=>ev('🌕 คืนพระจันทร์สว่าง',pk(['นอนไม่หลับ ได้ยินเสียงอะไรบางอย่างจากอีกฟากเกาะ','จันทร์สว่างจนเห็นเงาต้นมะพร้าวบนทราย']),[
   O(G.sec==='turt'&&known('tbeach')?'🔦 ย่องไปดูหาดเต่า':'🔦 ย่องไปดู',nightWalk,0,'มืด อาจสะดุดล้ม'),
   ...(G.b.lit?[O('🔥 เฝ้ากองไฟทั้งคืน',fireWatch,0,'เรือกลางคืนอาจเห็นไฟ')]:[]),O('😴 นอนต่อ',rest)])},
 {id:'vessel',w:()=>!G.f.resc&&G.day>3?4+(known('cliff')?2:0):0,f:vessel},
 // ===== เหตุการณ์สุ่ม (ครั้งเดียวต่อรอบ) =====
 {id:'jelly',once:1,w:()=>G.day>3?5:0,f:()=>ev('🪼 แมงกะพรุนไฟ','ระหว่างลงไปเดินหาหอยในน้ำตื้น ขาข้างหนึ่งแสบเหมือนโดนน้ำร้อนลวก เป็นรอยแดงพาดยาว',[
   O('🌊 ล้างด้วยน้ำทะเล แล้วเอาเปลือกหอยขูดเมือกออก',()=>{add('e',-4);done('แสบอยู่ครึ่งวันแล้วค่อยๆ ดีขึ้น ทำถูกแล้ว (น้ำจืดจะทำให้เข็มพิษแตกเพิ่ม)','g')}),
   O('💧 ราดน้ำจืดล้างแผล',()=>{add('w',-8);add('e',-14);done('ยิ่งราดยิ่งแสบ เข็มพิษที่ยังไม่แตกปล่อยพิษเพิ่ม ขาบวมทั้งคืน (แรง −14)','b')}),
   O('🚽 ฉี่ใส่ตามที่เคยเห็นในหนัง',()=>{add('e',-12);add('m',-10);done('ไม่ช่วยอะไรเลย แถมทุกคนเห็น (แรง −12 ใจ −10)','b')})])},
 {id:'monkey',once:1,w:()=>G.day>2?5:0,f:()=>ev('🐒 ลิงแสม','ฝูงลิงแสมลงมาจากเนิน ตัวจ่าฝูงคว้าขวดน้ำของคุณไปนั่งกัดอยู่บนโขดหิน',[
   O('🪨 ปาหินไล่',()=>{if(ch(.5)){done('ลิงทิ้งขวดแล้ววิ่งหนี ได้ขวดคืนมา','g')}else{if(G.inv.bottle>0)G.inv.bottle--;add('e',-8);done('ลิงกระโดดเข้าใส่ ข่วนแขนเป็นแผล แล้วหอบขวดหนีขึ้นเนิน (ขวด −1 แรง −8)','b')}}),
   O('🥥 ล่อด้วยเนื้อมะพร้าว',()=>{if(known('palm')){done('ลิงทิ้งขวดมาคว้ามะพร้าวแทน แลกกันแบบยุติธรรม','g')}else{if(G.inv.bottle>0)G.inv.bottle--;done('ไม่มีมะพร้าวจะล่อ ลิงหอบขวดไปเลย (ขวด −1)','b')}}),
   O('🤷 ยอมเสียขวด',()=>{if(G.inv.bottle>0)G.inv.bottle--;add('m',-3);done('ลิงหอบขวดหายไปในป่า (ขวด −1)')})])},
 {id:'crab',once:1,w:()=>G.day>4?4:0,f:()=>ev('🦀 ปูยักษ์','กลางดึกมีปูตัวเท่าจานข้าวเดินแงะเปลือกมะพร้าวอยู่ข้างเพิง ก้ามใหญ่กว่ากำปั้น',[
   O('🪵 ใช้ไม้กดตัวมันไว้แล้วจับ',()=>{if(ch(.65)){add('f',G.b.lit?30:15);done(`จับได้! ${G.b.lit?'ย่างไฟทั้งกระดอง หอมจนน้ำตาไหล (อิ่ม +30)':'กินดิบไม่ได้ ต้องทุบเอาเนื้อกินแบบเสียดาย (อิ่ม +15)'}`,'g')}else{add('e',-10);done('ก้ามมันหนีบนิ้วจนเลือดซิบ (แรง −10)','b')}}),
   O('👀 ปล่อยมันไป',()=>{add('m',3);done('นั่งดูมันแงะมะพร้าวจนเช้า เพลินดี')})])},
 {id:'bottle',once:1,w:()=>G.day>3?5:0,f:()=>ev('🍾 ขวดลอยน้ำ','คลื่นซัดขวดแก้วใบหนึ่งมาเกยหาด ข้างในมีกระดาษม้วนเขียนเป็นภาษาอังกฤษว่า "If you find this, I love you Sarah"',[
   O('✍️ เขียนพิกัดของเราใส่ แล้วโยนกลับทะเล',()=>{G.f.btl=1;if(ch(.22)){G.f.resc=1;G.f.rescAt=G.day+3+Math.floor(rr()*4);G.f.rescBy='btl'}add('m',8);done('เขียนว่า "ติดเกาะ ทางใต้ของจุดที่คุณเจอ ช่วยด้วย" แล้วขว้างไปไกลที่สุด (ใจ +8)','g')}),
   O('🧴 เก็บขวดไว้ใส่น้ำ',()=>{G.inv.bottle++;done('ได้ขวดเพิ่มหนึ่งใบ ส่วนซาร่าห์… ขอให้เธอโชคดี','g')})])},
 {id:'dolphin',once:1,w:()=>G.day>2?4:0,f:()=>ev('🐬 โลมา','ฝูงโลมาว่ายเลียบเกาะ กระโดดพ้นน้ำทีละตัวสองตัว ทุกคนวิ่งลงไปยืนดูที่ชายหาด',[
   O('🙏 นั่งดูจนมันลับตา',()=>{add('m',16);done('ไม่มีใครพูดอะไร แต่ทุกคนยิ้ม (ใจ +16)','g')}),
   O('🏊 ว่ายตามไปดูใกล้ๆ',()=>{add('m',12);add('e',-8);done('ว่ายไปได้ไม่ไกลก็ต้องกลับ แต่มันว่ายวนมาดูคุณใกล้ๆ หนึ่งรอบ (ใจ +12)','g')})])},
 {id:'burn',once:1,w:()=>G.wx[G.day-1]==='hot'?8:0,f:()=>ev('🔆 แดดเผา','แดดวันนี้แรงจนทรายร้อนเดินเท้าเปล่าไม่ได้ ไหล่กับหลังเริ่มลอกเป็นแผ่น',[
   O('🟤 พอกโคลนทั้งตัว หลบในร่ม',()=>{add('w',-4);done('ดูเหมือนตัวอะไรสักอย่าง แต่ไม่ไหม้เพิ่ม')}),
   O('🎣 ช่างมัน ออกไปหาปลาต่อ',()=>{add('w',-14);add('e',-6);F_fish()})])},
 {id:'fever',once:1,w:()=>G.st.m<45||G.st.e<35?8:0,f:()=>ev('🤒 ไข้ขึ้น','ตื่นมาตัวร้อนจี๋ หนาวสั่นทั้งที่แดดเปรี้ยง',[
   O('🩹 ใช้ยาในชุดปฐมพยาบาล',()=>{G.inv.kit=0;add('e',14);done('กินพาราสองเม็ด นอนพักครึ่งวัน ไข้ลด (แรง +14)','g')},!has('kit'),has('kit')?'':'ไม่มีชุดปฐมพยาบาล'),
   O('😴 นอนพักทั้งวัน',()=>{add('e',4);add('w',-6);done('นอนเหงื่อแตกทั้งวัน ไข้ลดตอนค่ำ')}),
   O('💪 ฝืนทำงานต่อ',()=>{add('e',-16);G.inv.wood+=2;done('ฝืนหาไม้ได้ 2 ท่อน แล้วล้มพับตอนบ่าย (แรง −16)','b')})])},
 {id:'quarrel',once:1,w:()=>G.cp.length>=2&&G.day>5?6:0,f:()=>{const[a,b]=G.cp;ev('😤 ทะเลาะกัน',`${CP[a.k].n}กับ${CP[b.k].n}เถียงกันเรื่องแบ่งน้ำแบ่งอาหาร เสียงดังขึ้นเรื่อยๆ จนเกือบลงไม้ลงมือ`,[
   O('⚖️ แบ่งเท่ากันทุกคน ใครก็ห้ามแอบ',()=>{add('m',6);done('ทุกคนยอม แต่ไม่มีใครพูดกันจนค่ำ (ใจ +6)')}),
   O('🫶 ให้คนที่อ่อนแรงที่สุดกินก่อน',()=>{add('f',-6);add('m',12);G.cp.forEach(c=>c.tr++);done('คุณยกส่วนของตัวเองให้ ทุกคนเงียบไปแล้วเริ่มแบ่งกันเอง (ใจ +12)','g')}),
   O('🚶 เดินหนีไปนั่งคนเดียว',()=>{add('m',-8);done('ทะเลาะกันจนเหนื่อยไปเอง (ใจ −8)','b')})])}},
 {id:'dream',once:1,w:()=>G.day>6?5:0,f:()=>ev('🏠 ฝันว่ากลับบ้าน','ฝันว่ากินข้าวมันไก่ร้านประจำ แม่บ่นว่าทำไมไม่โทรหา ตื่นมาเจอทรายเต็มปาก',[
   O('😢 ร้องไห้ให้สุด แล้วลุกขึ้นทำงาน',()=>{add('m',8);woodRun()}),O('🗒️ สลักจำนวนวันบนต้นไม้',()=>{add('m',5);done(`สลักขีดที่ ${G.day} บนเปลือกไม้ ทุกขีดคือวันที่รอดมาได้`)})])},
 {id:'plane',once:1,w:()=>!G.f.resc&&G.day>5?5:0,f:()=>{const sos=G.b.sos?.3:0;ev('✈️ เสียงเครื่องบิน','เสียงหึ่งๆ ดังมาจากฟ้า เครื่องบินเล็กบินต่ำผ่านเกาะ',[
   O('🏃 วิ่งไปโบกบนหาด',()=>{if(ch(.12+sos)){G.f.resc=1;G.f.rescAt=G.day+1;G.f.rescBy='msg';done(`เครื่องบินกระดกปีกซ้ายขวา… เขาเห็นแล้ว!${G.b.sos?' ป้าย SOS ได้ผล':''}`,'g')}else{add('m',-10);done('เครื่องบินบินตรงไปไม่ลดระดับ (ใจ −10)','b')}}),
   ...(G.b.lit&&G.inv.wood>=2?[O('🔥 โยนใบไม้สดลงกองไฟ',()=>{G.inv.wood-=2;if(ch(.3+sos)){G.f.resc=1;G.f.rescAt=G.day+1;G.f.rescBy='msg';done('ควันพุ่งขึ้นเป็นลำ เครื่องบินวนกลับมาหนึ่งรอบ… เขาเห็น!','g')}else{add('m',-10);done('ควันขึ้นช้าไป เครื่องบินลับไปแล้ว (ใจ −10)','b')}},0,'ไม้ −2')]:[])])}},
 {id:'wash',once:1,w:()=>G.day>2?5:0,f:()=>ev('🗑️ ขยะทะเลเกยหาด','หลังคลื่นลมแรง หาดเต็มไปด้วยขยะ ขวด รองเท้า อวนขาด เศษโฟม',[
   O('🧺 คุ้ยหาของใช้',()=>{add('e',-6);const g=pk(['rope','tarp','bottle']);G.inv[g]++;done(`คุ้ยทั้งเช้า ได้ ${IT[g][0]} ${IT[g][1]} มาหนึ่ง`,'g')}),O('🪵 เก็บแต่ไม้ลอยน้ำ',()=>{G.inv.wood+=3;add('e',-6);done('ได้ไม้ลอยน้ำแห้งๆ 3 ท่อน','g')})])},
];
function pickDay(){
 G.seen=G.seen||{};G.last=G.last||[];
 if(G.f.watchK&&!G.f.watchDone){G.f.watchDone=1;return ev('🫣 ตีสอง','คุณแกล้งหลับจนเห็นเก่งย่องไปขุดทรายใต้ต้นไม้ ดึงขวดน้ำที่ซ่อนไว้ออกมาจิบ',[
  O('🪑 เดินไปนั่งข้างๆ',()=>{add('w',18);const c=G.cp.find(c=>c.k==='keng');if(c)c.tr++;done('เก่งสะดุ้ง แล้วร้องไห้ "กูขอโทษ กูกลัว" ทั้งสองแบ่งน้ำกันกินคนละอึก แล้วเอาขวดกลับไปกองรวม (น้ำ +18)','g')}),
  O('📢 ปลุกทุกคนมาดู',()=>{add('w',18);add('m',-10);done('ทุกคนตื่นมาเห็นคาตา เก่งไม่พูดกับใครอีกสองวัน (น้ำ +18 ใจ −10)','b')})])}
 if(G.cp.some(c=>c.k==='keng')&&G.day===5&&!G.f.hoard)return hoard();
 if(G.sec==='smug'&&(G.day===10||G.day===20))return smugNight();
 if(X&&X.pre())return;
 if(islandSupport())return;
 const C=POOL.map(p=>({p,w:(p.once&&G.seen[p.id])||G.last.includes(p.id)?0:Math.max(0,p.w()||0)})).filter(x=>x.w>0);
 let tot=C.reduce((s,x)=>s+x.w,0),r=rr()*tot,pick=C[C.length-1];for(const x of C){r-=x.w;if(r<=0){pick=x;break}}
 if(!pick){return ev('🌊 วันเงียบๆ','ไม่มีอะไรเกิดขึ้น มีแต่คลื่นกับลม',[O('😴 พัก',rest),O('🪵 หาไม้',woodRun)])}
 G.seen[pick.p.id]=1;G.last.push(pick.p.id);if(G.last.length>2)G.last.shift();
 pick.p.f();
}
function cliffTry(){add('e',-10);G.ph=Math.max(0,G.ph-6);
 if(ch(.18)){G.f.resc=1;G.f.rescAt=G.day+1+(ch(.5)?1:0);G.f.rescBy='msg';return done(`ยืนเขย่งปลายผา ชูมือถือจนแขนล้า… ขีดสัญญาณขึ้นมาสองขีด! ส่งพิกัดออกไปได้หนึ่งข้อความ "ติดเกาะ ยังมีชีวิต" ✓✓ ส่งถึงแล้ว (แบต ${G.ph}%)`,'g')}
 done(`ปีนหน้าผาไปหาสัญญาณ ขีดขึ้นๆ ลงๆ ส่งไม่ออกสักข้อความ (แบต ${G.ph}%)`,'b')}
function launch(vt){if(X&&!vt&&!G.sim){const v=X.vote('raft');if(v)return v(()=>launch(1))}const w=G.wx[G.day-1],ton=G.cp.some(c=>c.k==='ton'),p={calm:.72,hot:.55,cloud:.45,rain:.22,storm:.04}[w]+(ton?.1:0)+(G.f.raftQ!=null?(G.f.raftQ-.5)*.3:0);
 if(ch(p)){G.f.etxt=`พายแพออกจากเกาะตั้งแต่ฟ้ายังไม่สว่าง${ton?' พี่ต้นอ่านกระแสน้ำนำทาง':''} ลอยอยู่ 11 ชั่วโมงจนเรือประมงพาณิชย์มาเจอ ไต้ก๋งบอกว่าไม่เคยเห็นใครต่อแพจากเกาะนั้นแล้วรอดมาได้`;return finish('raft')}
 G.b.raft=0;G.f.raftQ=null;add('e',-35);add('m',-15);done('ออกไปได้ไม่ถึงกิโล คลื่นยักษ์ซัดแพแตกเป็นชิ้น ทุกคนว่ายกลับเกาะแทบไม่รอด (แรง −35)','b')}
function fireWatch(){add('e',-4);add('m',3);if(ch(.1)){G.f.etxt='ตีสามมีไฟไดหมึกสว่างวาบบนทะเล เรือประมงเห็นกองไฟของคุณ แล้วแล่นเข้ามาใกล้จนได้ยินเสียงตะโกนถาม';return finish('rescue')}done('นั่งเติมไฟทั้งคืน มองดาวเต็มฟ้า ไม่มีเรือผ่านมาเลย')}
function nightWalk(){add('e',-10);if(ch(.18)){add('e',-12);return done('สะดุดรากไม้ล้มในความมืด เท้าแพลง (แรง −12)','b')}
 if(G.sec==='smug'&&!known('cove')){reveal('cove');G.f.knowSmug=1;return done('ขึ้นเนินแล้วเห็นแสงไฟกะพริบสามครั้งจากทะเลทางตะวันออก ตามด้วยแสงตอบจากฝั่ง… อีกฟากของเกาะมีอ่าวที่คุณไม่เคยเห็น (⚓ เปิดบนแผนที่)','n')}
 if(G.sec==='turt'&&!known('tbeach')){reveal('tbeach');return done('แสงจันทร์ส่องหาดฝั่งใต้ มีก้อนหินก้อนใหญ่ค่อยๆ คลานขึ้นจากทะเล… ไม่ใช่หิน นั่นเต่าทะเล! (🐢 เปิดบนแผนที่)','n')}
 if(G.sec==='turt'&&ch(.6))return turtleNest();
 add('m',4);done(G.sec==='smug'?'อ่าวลับเงียบสนิท มีแต่เสียงคลื่นกับหลักผูกเรือที่ว่างเปล่า':'เดินดูหาดใต้แสงจันทร์ ไม่มีเต่าขึ้นมาคืนนี้')}

// ---------- เหตุการณ์พิเศษ ----------
function vessel(){
 const p=.055+(known('cliff')?.03:0)+(G.wx[G.day-1]==='calm'?.03:0);
 const fake=G.st.m<25&&ch(.5),sos=G.b.sos?.15:0,sunny=['hot','calm'].includes(G.wx[G.day-1]);
 const res=(pp,how)=>{if(fake){done('มองอีกที… ไม่มีเรือ มีแค่ประกายแดดบนคลื่น ทุกคนมองคุณแปลกๆ','b');add('m',-6);return}
  if(ch(pp)){G.f.etxt=how;finish('rescue')}else{add('m',-12);done('เรือแล่นผ่านไปช้าๆ แล้วหายลับขอบฟ้า ไม่มีใครพูดอะไรอยู่นาน','b')}};
 const o=[];
 if(G.b.fire&&G.inv.wood>=2)o.push(['🔥 โยนใบไม้สดลงกองไฟ ให้ควันพุ่ง (ไม้ −2)',()=>{G.inv.wood-=2;G.b.lit=1;res(.4+sos,'ควันสีขาวพุ่งเป็นลำ เรือประมงเลี้ยวหัวเข้ามา คนบนเรือโบกมือกลับ คุณทรุดลงร้องไห้กับทราย')}]);
 if(has('mirror')&&sunny)o.push(['🪞 สะท้อนแดดด้วยกระจกส่องหน้าเรือ',()=>res(.42+sos,'แสงวาบจากกระจกเข้าตาคนบนเรือ เรือชะลอ แล้วค่อยๆ หันมาทางเกาะ')]);
 o.push(['👕 ถอดเสื้อโบก กระโดดตะโกน',()=>res(.1+sos,'เสื้อที่โบกจนแขนจะหลุดได้ผล เรือหันหัวเข้ามา')]);
 o.push(['😶 ปล่อยไป ประหยัดแรง',()=>done('คุณนั่งดูเรือแล่นผ่านไปเฉยๆ')]);
 ev(fake?'⛵ เรือ!?':'⛵ มีเรือ!','จุดเล็กๆ บนเส้นขอบฟ้าค่อยๆ ชัดขึ้น… เรือ! แต่มันอยู่ไกลมาก',o,fake?'hal':'');
}
function hoard(){
 G.f.hoard=1;
 ev('🧴 น้ำหายไปไหน','ตื่นเช้ามา น้ำในขวดที่ทุกคนแบ่งกันลดลงไปเกือบครึ่ง ทั้งที่เมื่อคืนไม่มีใครกิน เก่งหันหน้าหนีตอนคุณมอง',[
  ['🗣️ ถามเก่งตรงๆ ต่อหน้าทุกคน',()=>{const c=G.cp.find(c=>c.k==='keng');if(c&&c.tr>=1){add('w',20);c.tr++;done('เก่งนิ่งไปนาน แล้วยื่นขวดที่ซ่อนไว้ใต้ทรายคืนมา "กูกลัวว่ะ กลัวตายก่อนพวกมึง" คุณตบไหล่มัน (น้ำ +20)','g')}else{add('m',-8);done('เก่งโวยวายว่าโดนใส่ร้าย พี่ต้นต้องห้ามไว้ บรรยากาศแย่ทั้งวัน (ใจ −8)','b')}}],
  ['🫣 คืนนี้แกล้งหลับแล้วแอบดู',()=>{G.f.watchK=1;done('คุณตัดสินใจรอดูคืนนี้')}],
  ['🤷 ช่างมัน อาจจะระเหย',()=>{add('w',-12);done('น้ำยังหายต่อไปอีกคืน (น้ำ −12)','b')}]]);
}
function smugNight(){
 const kn=known('cove')||G.f.knowSmug;
 const o=[
  ['🙋 วิ่งไปขอความช่วยเหลือ',()=>{if(ch(.4)){G.f.etxt='ชายสามคนบนเรือหน้าบึ้งใส่ คุยกันเป็นภาษาที่คุณไม่เข้าใจ สุดท้ายยอมให้ขึ้นเรือ แต่ปิดตาคุณตลอดทาง ปล่อยลงที่ท่าเรือประมงเล็กๆ ตอนตีสี่ พร้อมคำเดียว: "ไม่เห็นอะไรนะ"';finish('sride')}else{G.b.sos=0;add('m',-25);done('ไฟฉายส่องมาที่หน้าคุณ มีคนชักปืนขึ้นมาแล้วชี้ให้ถอยกลับเข้าป่า เช้ามาป้าย SOS บนหาดถูกรื้อเรียบ (ใจ −25)','b')}}]];
 if(kn)o.push(['🫥 ย่องไปแอบขึ้นเรือตอนเขาขนของ',()=>{if(ch(.45)){G.f.etxt='คุณมุดเข้าใต้ผ้าใบท้ายเรือ ได้กลิ่นน้ำมันกับปลาเค็มตลอดทาง เรือเข้าฝั่งตอนฟ้าสาง คุณกระโดดลงน้ำแล้ววิ่งไม่หยุด';finish('sride')}else{add('e',-32);done('มีคนเหยียบมือคุณเข้า ถูกลากออกมาแล้วโยนลงทะเล ต้องว่ายกลับเกาะในความมืด (แรง −32)','b')}}]);
 if(has('radio'))o.push(['📻 ใช้วิทยุเรียกเจ้าหน้าที่ตอนนี้เลย',()=>{if(ch(.62)){G.f.etxt='เสียงวิทยุซ่าอยู่นานก่อนมีคนตอบ อีกสองชั่วโมงเรือตรวจการณ์ของศูนย์ประสานงานทางทะเลก็โผล่มาปิดปากอ่าว เรือขนของเถื่อนหนีไม่ทัน ข่าวเช้าพาดหัวว่า "นักท่องเที่ยวติดเกาะ ช่วยทลายขบวนการขนบุหรี่เถื่อน"';finish('hsmug')}else{add('e',-40);done('เสียงวิทยุดังลั่นอ่าวก่อนจะติดต่อใครได้ คนบนเรือได้ยิน… คุณวิ่งหนีเข้าป่าทั้งที่โดนตีที่หลังไปหนึ่งที (แรง −40)','b')}}]);
 o.push(['🤫 ดับไฟ นอนนิ่งๆ จนเขาไป',()=>{G.b.lit=0;if(has('radio')){add('m',-18);done('ได้ยินเสียงตะโกนหาของที่หายไปจากถ้ำ ไฟฉายส่องกวาดไปทั่วป่าจนเกือบเช้า (ใจ −18)','b')}else done('เสียงเครื่องยนต์เงียบไปตอนตีสาม ทุกคนเพิ่งกล้าหายใจ')}]);
 ev('🔦 แสงไฟกลางดึก',`${kn?'เรือลำเดิมกลับมาที่อ่าวลับ':'มีเสียงเครื่องยนต์เรือดังมาจากฝั่งตะวันออกของเกาะ'} ไฟฉายหลายดวงส่องไปมา ได้ยินเสียงคนขนกล่องลงหาด ไม่มีใครในกลุ่มกล้าพูดดังๆ`,o);
}
function rangers(){
 const t=G.f.ateEgg?'viral':G.f.guard?'hturt':'rescue';
 const txt={viral:'เจ้าหน้าที่อุทยานลงจากเรือมาเก็บการ์ดกล้อง พอเปิดดูก็หันมามองคุณ ภาพคุณขุดไข่เต่ากินกลางดึกชัดทุกเฟรม คุณรอดกลับบ้าน… พร้อมใบสั่งปรับ และคลิปที่มีคนแชร์ไปแล้ว 3 ล้านครั้ง',
  hturt:'เจ้าหน้าที่อุทยานมาเก็บการ์ดกล้อง แล้วเจอภาพคุณนั่งเฝ้ารังเต่าไล่ตะกวดทั้งคืน หัวหน้าหน่วยยื่นมือมาจับ "คุณรู้ไหมว่ารังนี้เป็นรังแรกของปีนี้" สามเดือนต่อมาคุณได้กลับมาที่หาดนี้อีกครั้ง พร้อมลูกเต่า 87 ตัว',
  rescue:'เรือของเจ้าหน้าที่อุทยานแวะมาเก็บการ์ดกล้องดักถ่ายตามรอบ แล้วเจอพวกคุณยืนโบกมืออยู่บนหาด'}[t];
 G.f.etxt=txt;finish(t);
}

// ---------- การกระทำ ----------
function explore(i){
 const m=G.map[i];if(!frontier().has(i)||G.end)return;G.ev=null;
 G.st.e>=10?add('e',-12):add('e',-6);m.k=1;m.v=1;G.pos=i;vb(15);
 const t=m.t,N=T[t].n;
 const r={
  beach:()=>{const g=pk(['bottle','rope','wood','none','none']);if(g==='none')return done('หาดทรายขาว มีแต่ขยะทะเล รองเท้าแตะข้างเดียว กับขวดน้ำปลาที่ไม่มีฝา');G.inv[g]+=g==='wood'?2:1;done(`เดินเลียบหาด เจอ ${IT[g][0]} ${IT[g][1]}ที่คลื่นซัดมาเกย`,'g')},
  rock:()=>{if(!G.f.oys){G.f.oys=1;add('f',10);return done('โขดหินคมกริบ ระหว่างซอกหินมีหอยนางรมเกาะเต็ม แกะกินสดๆ (อิ่ม +10)','g')}done('โขดหินลื่น เกือบลื่นล้มหัวฟาด')},
  jungle:()=>{G.inv.wood+=2;done('ป่าทึบ ยุงเยอะมาก แต่ได้กิ่งไม้แห้งกลับมา 2 ท่อน','g')},
  palm:()=>{add('w',12);add('f',8);done('ดงมะพร้าว! ปีนไม่เป็นแต่ลูกที่หล่นอยู่ก็พอ (น้ำ +12 อิ่ม +8) · หาน้ำ/อาหารจากมะพร้าวได้แล้ว','g')},
  stream:()=>{add('w',20);done('ลำธารน้ำจืดไหลลงมาจากเนิน! ทุกคนวิ่งไปก้มกิน (น้ำ +20) · ถ้าไม่ต้มก่อนอาจท้องเสีย','g')},
  cave:()=>{if(G.sec==='smug'){G.f.stash=1;return ev('🕳️ ถ้ำ','ลึกเข้าไปในถ้ำมีกล่องห่อพลาสติกดำวางเรียงกันเป็นตั้ง ซ้อนไว้อย่างเป็นระเบียบ มีรอยรองเท้าบูทใหม่ๆ บนพื้นทราย',[
   ['🔍 แกะดู',()=>{G.inv.radio=1;G.f.knowSmug=1;done('บุหรี่ต่างประเทศอัดแน่นเต็มกล่อง ข้างใต้มีวิทยุสื่อสารเครื่องหนึ่ง แบตยังเหลือ คุณหยิบวิทยุมา (📻)','g')}],
   ['🚶 ไม่ยุ่ง ถอยออกมา',()=>done('คุณถอยออกมาเงียบๆ บางอย่างบอกว่าอย่ายุ่ง')]])}
   done('ถ้ำเย็นและแห้ง ค้างคาวห้อยเต็มเพดาน · หลบพายุที่นี่ได้')},
  cliff:()=>done('หน้าผาสูงที่สุดของเกาะ มองเห็นทะเลทั้งสี่ทิศ มือถือขึ้นขีดเดียววูบหนึ่ง · มาลองหาสัญญาณที่นี่ได้'),
  wreck:()=>{G.inv.rope+=2;G.inv.knife=1;G.inv.mirror=1;if(!has('tarp'))G.inv.tarp=1;G.inv.kit=1;const L=ch(.5);if(L)G.inv.lighter=1;done(`ซากเรือประมงเก่าเกยหินอยู่ครึ่งลำ ค้นได้ เชือก ×2 มีด กระจกส่องหน้า ผ้าใบ ชุดปฐมพยาบาล${L?' และไฟแช็กในลิ้นชัก!':''}`,'g')},
  cove:()=>{G.f.knowSmug=1;done('อ่าวเล็กๆ ที่มองจากทะเลไม่เห็น มีหลักไม้ผูกเชือกเรือ รอยลากกล่องบนทราย กับก้นบุหรี่ยี่ห้อที่ไม่เคยเห็น · มีคนมาที่นี่ประจำ','n')},
  station:()=>{G.f.log13=1;done('กระท่อมไม้ป้าย "หน่วยเฝ้าระวังเต่าทะเล" บันทึกบนโต๊ะเขียนว่า หน่วยปิดไปแล้ว แต่ "ยังมีกล้องดักถ่ายที่หาดฝั่งใต้ เจ้าหน้าที่จะมาเก็บการ์ดทุก 13 วัน" · วันที่ 13 กับ 26 จะมีคนมา!','n')},
  tbeach:()=>{const c=ch(.45);if(c)G.f.cam=1;done(`หาดทรายละเอียด มีรอยลากกว้างเป็นทางขึ้นมาจากทะเล เหมือนรถถังคันเล็ก${c?' · ที่โคนต้นสนทะเลมีกล่องพรางสีเขียว ไฟแดงกะพริบ… กล้องดักถ่าย!':''}`,c?'g':'')}
 }[t]||(X&&X.ex[t]?()=>X.ex[t](i):()=>done(`${T[t].ic} ${N}`));
 log(`🧭 สำรวจ: ${T[t].ic} ${N}`);if(X)X.onExplore(t);r();
}
function build(b){
 const B=BU[b];if(!Object.entries(B.need).every(([i,n])=>(G.inv[i]|0)>=n))return;
 if(b==='fire'&&!has('lighter')&&X&&!G.f.fireMg&&!G.sim){G.f.fireMg=1;return X.mg('fire',sc=>{G.f.fireSc=sc;build('fire')})}
 if(b==='raft'&&X&&G.f.raftQ==null&&!G.sim){return X.mg('knot',sc=>{G.f.raftQ=sc;build('raft')})}
 if(b==='fire'&&!has('lighter')){const kg=G.cp.some(c=>c.k==='keng');const fs=G.f.fireSc;G.f.fireMg=0;G.f.fireSc=null;if(!(fs!=null?(fs>=.5||ch(fs*.6)):ch((kg?.75:.25)+(X?X.pk('fire1')*.25:0)))){G.inv.wood-=1;add('e',-B.e);return done(kg?'เก่งปั่นไม้จนมือพอง ควันขึ้นแต่ไฟไม่ติด':'ปั่นไม้แบบในคลิปจนมือพอง ไม่มีแม้แต่ควัน (ไม้ −1)','b')}}
 Object.entries(B.need).forEach(([i,n])=>{if(b==='rain'&&i==='bottle')return;G.inv[i]-=n});
 add('e',-B.e);G.b[b]=1;
 if(b==='fire')G.b.lit=1;
 if(b==='shel'&&has('tarp')&&!G.b.raft){G.f.tarpSh=1}
 let xm='';try{if(B.on)xm=B.on()||''}catch(e){}
 done(`${B.ic} สร้าง${B.n}เสร็จ!`+({fire:has('lighter')?' ไฟแช็กยังจุดติด':' ไฟติดแล้ว! ทุกคนเฮลั่นหาด',shel:G.f.tarpSh?' ขึงผ้าใบเป็นหลังคา กันฝนได้จริง':' มุงด้วยใบไม้ หวังว่าจะไม่พัง',sos:' เรียงไม้เป็นตัวใหญ่บนหาด มองจากฟ้าน่าจะเห็น',rain:' เอาขวดตัดครึ่งรองไว้ใต้ใบไม้ใหญ่',raft:' ผูกไม้ 12 ท่อนแน่นด้วยเชือก ขึงผ้าใบทำใบเรือ รออากาศดีเท่านั้น'+(G.f.raftQ!=null?(G.f.raftQ>=.7?' · เงื่อนแน่นมาก':G.f.raftQ<.35?' · เงื่อนหลวมๆ น่าห่วง':''):'')}[b]||B.msg||'')+xm,'g');
}
function turtleNest(){
 ev('🐢 เต่าขึ้นวางไข่','เต่าทะเลตัวใหญ่กว่าอ่างอาบน้ำขุดหลุมบนทราย แล้ววางไข่ทีละฟองๆ เป็นร้อยฟอง ทุกคนมองไข่แล้วมองหน้ากัน ท้องร้องดังพร้อมกัน ในป่ามีตะกวดตัวหนึ่งรออยู่',[
  ['🥚 ขุดไข่มากิน',()=>{G.f.ateEgg=1;add('f',45);add('m',-6);done('ไข่เต่าต้มรสชาติแปลกๆ แต่อิ่มที่สุดในรอบหลายวัน (อิ่ม +45) …ไฟแดงในพุ่มไม้กะพริบอยู่ตลอด','b')}],
  ['🛡️ เฝ้ารังไล่ตะกวดทั้งคืน',()=>{G.f.guard=1;add('m',20);add('e',-10);done('คุณถือไม้นั่งเฝ้ารังจนฟ้าสาง ไล่ตะกวดไปสามรอบ ใจฟูอย่างประหลาด (ใจ +20)','g')}],
  ['🚶 เดินกลับไปนอน',()=>done('ปล่อยธรรมชาติทำหน้าที่ของมัน')]]);
}
function talk(k){
 const c=G.cp.find(c=>c.k===k);if(!c)return;if(X&&X.talk(c))return;c.tr++;add('m',8);
 const S={
  ton:()=>G.sec==='smug'?ev('🧔🏽 พี่ต้นเล่า','พี่ต้นนั่งมองไปทางตะวันออกอยู่นาน "พี่ขอโทษนะ พี่รู้จักเกาะนี้" เขาเคยรับจ้างขับเรือส่งของมาที่อ่าวลับฝั่งโน้น "คืนนั้นพี่คิดจะแวะหลบพายุที่อ่าวนั้น แต่เครื่องดับก่อน" แล้วบอกอีกว่าเรือขนของจะมาทุกสิบวัน',[['😠 ทำไมไม่บอกตั้งแต่แรก',()=>{add('m',-5);reveal('cove');G.f.knowSmug=1;done('พี่ต้นก้มหน้า "พี่กลัวโดนจับ" (⚓ เปิดบนแผนที่ · คืนวันที่ 10 กับ 20 เรือจะมา)','n')}],['🤝 ไม่เป็นไรพี่ ช่วยกันรอด',()=>{add('m',8);reveal('cove');G.f.knowSmug=1;done('พี่ต้นยิ้มครั้งแรกตั้งแต่ติดเกาะ (⚓ เปิดบนแผนที่ · คืนวันที่ 10 กับ 20 เรือจะมา)','g')}]])
   :ev('🧔🏽 พี่ต้นเล่า','"ตอนเด็กพี่เคยขุดไข่เต่าขาย ฟองละห้าบาท" พี่ต้นหัวเราะแห้งๆ "เกาะแบบนี้ เต่าขึ้นหาดฝั่งใต้ตอนน้ำขึ้นกลางดึก แล้วอุทยานชอบแอบตั้งกล้องไว้ด้วย เดี๋ยวนี้กินไข่เต่าโดนจับนะ"',[['👂 ฟังต่อ',()=>{reveal('tbeach');done('(🐢 เปิดบนแผนที่ · ย่องไปตอนกลางคืนอาจเจอเต่า)','n')}]]),
  mind:()=>ev('👩🏻 มายด์สารภาพ','มายด์ล้วงกระเป๋ากันน้ำ หยิบพาวเวอร์แบงก์ออกมา "เราเก็บไว้… จะถ่ายคลิปตอนเรือมารับ มันจะเป็นคลิปที่ดีที่สุดในชีวิต" ทุกคนเงียบ',[
   ['🔋 เอามาชาร์จมือถือเดี๋ยวนี้',()=>{G.ph=Math.min(100,G.ph+48);done(`มายด์ยื่นให้ทั้งน้ำตา แบตมือถือ ${G.ph}% (ไปหาสัญญาณบนหน้าผาได้อีกหลายรอบ)`,'g')}],
   ['🎥 เก็บไว้เถอะ แต่ถ่ายพวกเราด้วยนะ',()=>{G.f.clip=1;add('m',10);done('มายด์หัวเราะทั้งน้ำตา ถ่ายคลิปทุกคนนั่งรอบกองไฟ (ใจ +10)','g')}]]),
  keng:()=>{if(!G.f.hoard)return done('เก่งเล่าว่าจริงๆ เคยแคมป์แค่ลานกางเต็นท์ที่มีห้องน้ำ ทุกคนหัวเราะจนน้ำตาไหล (ใจ +8)','g');done('เก่งพูดเรื่องแฟนที่รออยู่ที่บ้าน ว่าจะขอแต่งงานทันทีที่กลับไป (ใจ +8)','g')}
 };
 if(c.tr>=2&&!c.s){c.s=1;return S[k]()}
 const L={ton:['พี่ต้นสอนดูดาวหาทิศ','พี่ต้นเล่าเรื่องผีทะเลจนทุกคนไม่กล้าเข้าป่า'],mind:['มายด์ไล่อ่านคอมเมนต์เก่าในมือถือให้ฟัง','มายด์ร้องเพลงเบาๆ จนทุกคนหลับ'],keng:['เก่งเล่าเรื่องตลกที่ไม่ตลกแต่ทุกคนขำ','เก่งวางแผนว่ากลับไปจะกินหมูกระทะสามร้าน']}[k];
 done(pk(L)+' (ใจ +8)');
}
function reveal(t){const i=G.map.findIndex(x=>x.t===t);if(i>=0)G.map[i].k=1}

// ---------- วาด ----------
function root(){let s=$$('isS');if(!s){s=document.createElement('div');s.id='isS';s.innerHTML='<div class="iw" id="isMain"></div>';document.body.appendChild(s);s.addEventListener('click',onClick)}return s}
function onClick(e){const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,v=b.dataset.v;
 if(a==='x')return isleClose();
 if(a==='eo'){const o=G&&G.ev&&G.ev.o[+v];if(o&&!o[2]){vb(12);openDecision=islandBefore(o[0]);o[1]()}return}
 if(a==='next'){vb(15);return nextDay()}
 if(a==='kit'){if(G&&has('kit')){G.inv.kit=0;add('e',22);add('m',5);log('ล้างแผล พันผ้าก๊อซ กินยาแก้ปวด ค่อยยังชั่ว (แรง +22)','g');save();draw()}return}
 if(a==='start')return startRun(v==='r');
 if(a==='cont'){const g=LG('murim_isle_run',null);if(g){G=g;G.ev=null;if(X)X.upgrade(G);if(!G.rd)pickDay();draw();if(X)X.onStart()}return}
 if(a==='home'){G=null;return intro()}
 if(a==='nt'&&X&&G&&G.rd&&!G.nd){vb(12);return X.night(v)}
 if(X&&a.charAt(0)==='x')return X.click(a,v,b,e)}
const bar=(ic,n,v,c)=>`<div class="bar${v<25?' lo':''}"><i>${ic}</i>${n}<div class="tr"><span style="width:${v}%;background:${c}"></span></div><b>${Math.round(v)}</b></div>`;
function draw(){
 if(G&&G.sim)return;
 const s=root(),M=$$('isMain');if(!G)return intro();
 if(G.end)return drawEnd(M);
 const w=G.wx[G.day-1],hal=G.st.m<25;
 const inv=Object.keys(IT).filter(k=>G.inv[k]>0).map(k=>`<span class="chip">${IT[k][0]} ${IT[k][1]}${G.inv[k]>1?' ×'+G.inv[k]:''}</span>`).join('');
 const bu=Object.keys(BU).filter(b=>G.b[b]).map(b=>`<span class="chip bu">${BU[b].ic} ${BU[b].n}${b==='fire'?(G.b.lit?' · ติด':' · ดับ'):''}</span>`).join('');
 const cps=G.cp.map(c=>`<span class="chip cp">${CP[c.k].ic} ${CP[c.k].n}</span>`).join('');
 const fr=frontier();
 const map=G.map.map((m,i)=>m.t==='sea'?`<div class="tl sea">🌊</div>`:m.k?`<div class="tl ${m.t}" title="${T[m.t].n}">${T[m.t].ic}${i===G.pos?'<span class="me">🧍</span>':''}</div>`:`<div class="tl fog">${fr.has(i)?'❔':'·'}</div>`).join('');
 const nx=G.wx[G.day]||w,fcw=(G.fcOk[G.day]||(X&&X.pk('weather')&&(G.day%5)))?nx:(['hot','cloud','rain','calm'].filter(x=>x!==nx)[G.day%3]);
 const lg=G.log.slice(-8,G.rd?-1:undefined).map(l=>`<p class="${l.c}">${E(l.s)}</p>`).join('');
 let body='';
 if(G.ev)body=`<div class="ev ${G.ev.cls||''}"><h3>${G.ev.t}</h3><p>${E(G.ev.x)}</p><div class="acts">${G.ev.o.map((o,i)=>`<button class="ab w" data-a="eo" data-v="${i}" ${o[2]?'disabled':''}>${o[0]}${o[3]?`<small>${E(o[3])}</small>`:''}</button>`).join('')}</div></div>`;
 else if(G.rd)body=`<div class="ev"><p class="${G.rd.c}" style="${G.rd.c==='g'?'color:#9affc8':G.rd.c==='b'?'color:#ff9a9a':G.rd.c==='n'?'color:#ffe08a':''}">${E(G.rd.s)}</p>${G.rd.delta?'<p style="font-size:14px;color:#ffe2a1;overflow-wrap:anywhere">'+E(G.rd.delta)+'</p>':''}${X&&!G.nd&&G.day<30?X.nightHtml():`<div class="acts"><button class="ab w hot" data-a="next">${G.day>=30?'⛵ วันสุดท้าย':`▶ วันที่ ${G.day+1}`}</button></div>`}</div>`;
 M.innerHTML=`<button class="isX" data-a="x">✕</button>
 <div class="hd"><b>🏝️ วันที่ ${G.day}</b><span class="sub">/30</span>${X?X.hdHtml():''}<span class="wx">${WX[w].ic} ${WX[w].n}</span></div>
 ${X?X.sceneHtml():''}
 <div class="bars ${hal?'hal':''}">${bar('💧','น้ำ',G.st.w,'#5ad0ff')}${bar('🍖','อิ่ม',G.st.f,'#ffb36a')}${bar('💪','แรง',G.st.e,'#7affa0')}${bar('🧠','ใจ',G.st.m,'#d0a0ff')}</div>
 <div class="chips">${cps}${G.ph>0?`<span class="chip">📱 ${G.ph}%</span>`:''}${bu}${inv}</div>
 ${body}
 ${hal?'<div class="fc" style="color:#d0a0ff">🧠 ใจเริ่มไม่ไหว… บางอย่างที่เห็นอาจไม่ใช่ของจริง</div>':''}
 <div class="fc">🌥️ ${FC[fcw]} <span style="opacity:.55">(เดาจากฟ้า อาจผิด)</span></div>
 ${has('kit')&&G.st.e<60?'<button class="ab w gh" data-a="kit" style="width:100%;margin-top:6px">🩹 ใช้ชุดปฐมพยาบาล <small>แรง +22 · ไม่เสียวัน</small></button>':''}
 <div class="log" id="isLog">${lg}</div>
 <div class="map ${hal?'hal':''}">${map}</div>${X?X.extraHtml():''}`;
 if(X)X.afterDraw();
 const lgE=$$('isLog');if(lgE)lgE.scrollTop=lgE.scrollHeight;
}
function drawEnd(M){
 const k=G.end,D=END[k],rec=LG('murim_isle',{got:{}});
 const cpL=G.cp.map(c=>CP[c.k].n).join(' กับ');
 let tx=k==='dead'?`วันที่ ${G.day} คุณจากไปเพราะ${G.f.cause} บนเกาะที่ไม่มีชื่อ${G.cp.length?` ${cpL}ฝังคุณไว้ใต้ต้นไม้ที่ใหญ่ที่สุด แล้วสลักชื่อคุณบนเปลือกไม้`:''}`
  :k==='king'?'คุณยืนโบกมือส่งเรือจากหาด ทุกคนบนเรือร้องไห้ ส่วนคุณยิ้ม สองเดือนต่อมามีสารคดีเรื่อง "ชายผู้ไม่ยอมกลับบ้าน" ออกฉายทางทีวี':(G.f.etxt||'');
 if(G.f.clip&&k!=='dead')tx+=' · คลิป "30 วันติดเกาะ" ของมายด์ยอดวิว 12 ล้านภายในสัปดาห์เดียว';
 M.innerHTML=`<button class="isX" data-a="x">✕</button>
 <div class="big"><div class="e">${D.ic}</div><h3 style="color:${D.c}">${D.n}</h3><div class="sub">${k==='dead'?'อยู่ได้':'รอด'} ${G.day} วัน · ${SC[G.sc].ic} ${SC[G.sc].n}</div></div>
 <div class="card">${E(tx)}</div>
 <div class="card" style="text-align:center"><b>ฉากจบที่เคยเจอ</b><div class="got">${Object.keys(END).map(e=>`<span class="${rec.got&&rec.got[e]?'':'no'}" title="${END[e].n}">${END[e].ic}</span>`).join('')}</div><div class="note">ยังมีฉากจบที่ซ่อนอยู่ เกาะแต่ละวันมีความลับไม่เหมือนกัน</div></div>
 ${X?X.endHtml():''}
 <button class="ab w hot" data-a="start" data-v="r" style="width:100%">🎲 ลองเกาะสุ่ม (ฝึกเล่น)</button>
 <button class="ab w gh" data-a="home" style="width:100%;margin-top:8px">‹ หน้าแรกติดเกาะ</button>
 <div class="note">เล่นเสริม · ไม่ขึ้นทำเนียบ · ไม่กระทบเซฟชีวิต</div>`;
 if(X)X.afterEnd();
}
function intro(){
 const M=(root(),$$('isMain')),run=LG('murim_isle_run',null),rec=LG('murim_isle',{d:{},got:{}}),td=today(),best=rec.d&&rec.d[td];
 const sd=newPeek(td);
 M.innerHTML=`<button class="isX" data-a="x">✕</button>
 <h2>🏝️ ติดเกาะ <span style="font-size:11px;padding:2px 7px;border-radius:999px;background:#1a7aa8;vertical-align:middle">2.0</span></h2>
 <div class="sub">ทะเลไทย ยุคปัจจุบัน · เอาตัวรอดทีละวัน สูงสุด 30 วัน</div>
 <div class="card"><b>เกาะวันนี้</b> · ${SC[sd].ic} ${SC[sd].n}<br><span style="opacity:.8">ทุกคนทั้งประเทศได้เกาะเดียวกัน อากาศเดียวกัน · เลือกเหมือนกันผลก็เหมือนกัน</span>${best?`<br>🏅 สถิติวันนี้ของคุณ: ${END[best.end].ic} ${best.end==='dead'?'อยู่ได้':'รอด'} ${best.day} วัน`:''}</div>
 <div class="card"><b>วิธีเล่น</b><ul>
 <li><b>1 วัน = เรื่องกลางวัน + 🌙 กลางคืน</b> เลือกทางรอด แล้วเลือกว่าคืนนี้จะทำอะไร</li>
 <li>🎮 ตกปลา ปั่นไฟ ปีนมะพร้าว ดำน้ำ ผูกแพ เป็น<b>มินิเกม</b> · 🔨 สร้างของได้ 20 อย่าง ดู 📜 สูตรสร้างของใต้แผนที่</li>
 <li>👥 เพื่อนแต่ละคนมี<b>ความไว้ใจ</b> 💛🙂😠 คุยตอนกลางคืนจะได้รู้ความลับ · เลือกเห็นแก่ตัวบ่อย เขาอาจแยกกลุ่มหรือโหวตสวน</li>
 <li><b>💧น้ำ 🍖อิ่ม</b> ลดทุกวัน ถ้าหมดจะเสีย <b>💪แรง</b> · แรงหมด = จบ</li>
 <li><b>🧠ใจ</b> ต่ำมากจะเริ่มเห็นภาพหลอน · โลมา เพื่อน กองไฟ ช่วยได้</li>
 <li>เลือกเดินสำรวจเพื่อเปิดแผนที่: ลำธาร มะพร้าว ซากเรือ หน้าผา…</li>
 <li>สร้าง 🔥กองไฟ 🏕️เพิง 🆘ป้าย 🪣ที่รองน้ำ 🛶แพ · ดูพยากรณ์ฟ้าเตรียมรับพายุ</li>
 <li>ทุกเกาะมี <b>ความลับ</b> (6 แบบ บางแบบหายากมาก) · ตายแล้วรอบหน้าอาจเจอสิ่งที่ตัวเองทิ้งไว้</li></ul></div>
 ${run&&!run.end?`<button class="ab w hot" data-a="cont" style="width:100%">▶ เล่นต่อ · วันที่ ${run.day}</button>`:''}
 <button class="ab w ${run&&!run.end?'':'hot'}" data-a="start" style="width:100%;margin-top:8px">🏝️ เริ่มเกาะวันนี้${run&&!run.end?' (เริ่มใหม่)':''}</button>
 <button class="ab w gh" data-a="start" data-v="r" style="width:100%;margin-top:8px">🎲 เกาะสุ่ม (ฝึกเล่น ไม่นับสถิติ)</button>
 ${X?X.introHtml():''}
 <div class="note">เล่นเสริม · ไม่ขึ้นทำเนียบ · ไม่กระทบตัวละครในโลกหลัก</div>`;
 $$('isS').scrollTop=0;
}
const newPeek=seed=>['longtail','squid','dive'][Math.floor(rngOf(seed^0x51ED)()*3)];
function startRun(rnd,opt){const run=LG('murim_isle_run',null);if(!opt&&run&&!run.end&&!confirm('ทิ้งรอบที่เล่นค้างไว้แล้วเริ่มใหม่?'))return;
 if(X&&!opt)return X.pickItem(o=>startRun(rnd,o));
 const fixed=opt&&opt.seed!=null;newGame(fixed?(opt.seed>>>0):rnd?(Math.random()*4294967295)>>>0:today(),!rnd&&!fixed,opt);pickDay();save();draw();$$('isS').scrollTop=0;vb(30);if(X)X.onStart()}
function xInit(){if(X||typeof window._isle2!=='function')return;try{X=window._isle2(A());if(typeof window._isle3==='function')window._isle3(X,A())}catch(e){console.error('isle2',e);X=null}}
window.isleOpen=function(){root();G=null;xInit();if(X)return intro();const M=$$('isMain');if(M)M.innerHTML='<button class="isX" data-a="x">✕</button><div class="note" style="margin-top:40px">🌊 กำลังพาเรือเข้าฝั่ง…</div>';
 let did=0;const go=()=>{if(did)return;did=1;xInit();if($$('isS')&&!G)intro()};try{(window.wLoad?wLoad('isle2').then(()=>wLoad('isle3').catch(()=>{})):Promise.reject()).then(go,go)}catch(e){go()}setTimeout(go,6000)};
window.isleClose=function(){save();if(X)try{X.onClose()}catch(e){}G=null;const s=$$('isS');if(s)s.remove()};

// ---------- การ์ดหน้าแรก ----------
function art(c,f){c.width=96;c.height=64;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
 const g=x.createLinearGradient(0,0,0,40);g.addColorStop(0,'#241a52');g.addColorStop(.6,'#b8503a');g.addColorStop(1,'#f0a060');x.fillStyle=g;x.fillRect(0,0,96,40);
 x.fillStyle='#ffd27a';x.fillRect(70,28,9,9);x.fillStyle='#ffb35a';x.fillRect(68,30,13,5);
 for(let y=36;y<64;y++){x.fillStyle=y<44?'#2a9ac0':y<52?'#1a7aa8':'#0e5a7a';x.fillRect(0,y,96,1)}
 x.fillStyle='#bfe8f5';for(let i=0;i<9;i++){const wx=(i*13+f*5+(i%2)*7)%96,wy=42+((i*7)%18);x.fillRect(wx,wy,4,1)}
 x.fillStyle='#e9d39a';x.beginPath();x.ellipse(40,45,30,8,0,Math.PI,0);x.fill();x.fillRect(12,44,56,3);
 x.fillStyle='#c8a868';x.fillRect(14,46,52,1);
 x.fillStyle='#7a5a32';for(let i=0;i<14;i++)x.fillRect(46+((i/3)|0)*(i>9?-1:0)+(i>6?1:0),24+i,2,1);
 x.fillStyle='#3aa04a';[[-10,-3],[-6,-5],[0,-6],[6,-5],[10,-2],[-8,0],[8,1]].forEach(([dx,dy])=>{x.fillRect(47+dx,24+dy,5,2)});x.fillStyle='#2a7a3a';x.fillRect(45,22,6,3);
 x.fillStyle='#6a3a1a';x.fillRect(24,40,2,1);x.fillRect(27,40,2,1);x.fillRect(30,40,2,1);
 x.fillStyle='#ff6a3a';x.fillRect(34,39,2,2);x.fillStyle='#ffd24a';x.fillRect(34+f,38,1,1);
 x.fillStyle='#cfcfcf';const sm=f?[[35,34],[36,31],[35,28]]:[[34,35],[35,32],[36,29]];sm.forEach(([a,b],i)=>{x.globalAlpha=.7-i*.18;x.fillRect(a,b,3,2)});x.globalAlpha=1;
 x.fillStyle='#2a2a3a';x.fillRect(29,36,2,5);x.fillStyle='#f0c090';x.fillRect(29,35,2,1);x.fillStyle=f?'#f0c090':'#2a2a3a';x.fillRect(f?31:27,f?33:37,1,2);
 x.fillStyle='#fff';x.font='bold 7px monospace';x.fillText('SOS',15,51);
}
let FR=null,vis=false,io=null,fr=0;
// อยู่ในหมวด 🏙️ ยุคปัจจุบัน ของหน้าเลือกโลก (ใต้แถวการ์ดโลก) · หมวดอื่นซ่อน · แท็บหมวดเขียน "+ ติดเกาะ"
function mount(){try{const P=$$('wPick');if(!P)return;const S0=P.querySelector('.wpS');if(!S0)return;
 const tab=P.querySelector('.wcT button[data-c="mod"]'),on=P.querySelector('.wcT button.on'),isMod=!!(on&&on.dataset.c==='mod')||(!on&&!!P.querySelector('.wpS .wc.on[data-k="mw"]'));
 if(tab){const sm=tab.querySelector('small');if(sm&&!sm.dataset.is){sm.dataset.is=1;sm.textContent=sm.textContent+' + ติดเกาะ'}}
 let e=$$('isEnt');const run=LG('murim_isle_run',null),lbl=run&&!run.end?`▶ เล่นต่อ · วันที่ ${run.day}`:'🏝️ เกาะวันนี้ · ดูวิธีเล่น';
 if(!e){e=document.createElement('div');e.id='isEnt';e.onclick=()=>isleOpen();e.innerHTML=`<canvas width="96" height="64"></canvas><div class="t"><b>🏝️ ติดเกาะ</b><span class="bt">2.0</span><span class="bt" style="background:#ffffff26">โหมดยุคปัจจุบัน</span></div><small>เที่ยวทะเลไทยแล้วพายุเข้า · 1 วัน 1 เหตุการณ์ · ทั้งประเทศได้เกาะเดียวกันทุกวัน</small><button class="go" type="button">${lbl}</button>`;
  if(!FR)FR=[0,1].map(f=>{const c=document.createElement('canvas');art(c,f);return c});const c=e.querySelector('canvas'),x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(FR[0],0,0);
  try{io=io||new IntersectionObserver(es=>es.forEach(z=>{vis=z.isIntersecting}));io.observe(c)}catch(_){vis=true}}
 if(e.previousElementSibling!==S0)S0.insertAdjacentElement('afterend',e);
 const want=isMod?'':'none';if(e.style.display!==want)e.style.display=want;
 const go=e.querySelector('.go');if(go&&go.textContent!==lbl)go.textContent=lbl;
 if(isMod&&vis&&!document.hidden&&!document.body.classList.contains('mRM')&&FR){fr^=1;const c=e.querySelector('canvas'),x=c.getContext('2d');x.drawImage(FR[fr],0,0)}}catch(x){}}
setInterval(mount,800);mount();
// 🤝 ลิงก์ติดเกาะคู่ /?isl=รหัส → เปิดหน้าติดเกาะให้เอง (isle3 จัดการเข้าห้อง)
try{const q=new URLSearchParams(location.search).get('isl');if(q&&/^[A-Z0-9]{6}$/.test(q)){window._islDuo=q;setTimeout(()=>{try{isleOpen()}catch(e){}},2600)}}catch(e){}

// ---------- ดีบัก/จำลอง ----------
function sim(n,seed){const out={},days=[];const keep=G;for(let r=0;r<(n||50);r++){newGame(seed!=null?seed+r:(Math.random()*1e9)>>>0,false,{item:['knife','lighter','phone','repel','doll'][r%5],sim:1});G.sim=1;pickDay();let g=0;
  while(!G.end&&g++<400){if(G.ev){const ok=G.ev.o.filter(o=>!o[2]);(ok[Math.floor(Math.random()*ok.length)]||G.ev.o[0])[1]()}else if(G.rd){if(X&&!G.nd&&G.day<30){const K=X.nightKeys();X.night(K[Math.floor(Math.random()*K.length)])}else nextDay()}else pickDay()}
  const k=G.end||'stuck';out[k]=(out[k]||0)+1;days.push(G.day)}G=keep;LP('murim_isle_run',null);out.avgDay=Math.round(days.reduce((a,b)=>a+b,0)/days.length);return out}
// ผู้เล่นฉลาดจำลอง: ลองทุกตัวเลือกล่วงหน้า 1 ก้าว เลือกที่ค่าต่ำสุดสูงสุด (ใช้วัดความยาก)
function simSmart(n,seed){const out={},days=[];const keep=G;const sc=()=>G.end?(G.end==='dead'?-999:500):Math.min(G.st.w,G.st.f,G.st.e)+G.st.m*.3+(G.b.fire?8:0)+(G.b.shel?6:0)+(G.f.resc?40:0)+G.inv.wood*.5;
 for(let r=0;r<(n||50);r++){newGame(seed!=null?seed+r:(Math.random()*1e9)>>>0,false,{item:['knife','lighter','phone','repel','doll'][r%5],sim:1});G.sim=1;pickDay();let g=0;
  while(!G.end&&g++<400){if(G.ev){const base=JSON.stringify(Object.assign({},G,{ev:null})),evs=G.ev;let best=-1e9,bi=0;
    evs.o.forEach((o,i)=>{if(o[2])return;G=JSON.parse(base);G.ev=evs;try{o[1]()}catch(e){}let v=sc();if(G.ev&&!G.end)v-=1;v+=Math.random()*3;if(v>best){best=v;bi=i}});
    G=JSON.parse(base);G.ev=evs;evs.o[bi][1]()}else if(G.rd){if(X&&!G.nd&&G.day<30)X.night(X.nightKeys()[0]);else nextDay()}else pickDay()}
  const k=G.end==='dead'?'dead:'+G.f.cause:G.end||'stuck';out[k]=(out[k]||0)+1;days.push(G.day)}G=keep;LP('murim_isle_run',null);out.avgDay=Math.round(days.reduce((a,b)=>a+b,0)/days.length);return out}
function A(){return{get G(){return G},set G(v){G=v},ev,done,O,add,has,known,ch,pk,rr,log,reveal,finish,die,draw,save,explore,build,canB,frontier,exOpts,waterOpts,foodOpts,woodRun,rest,talk,nextDay,pickDay,vessel,launch,F_fish,
  T,IT,BU,CP,SC,END,POOL,WX,E,LG,LP,vb,nb,today,rngOf,intro,startRun,root,$$}}
window._isle={get G(){return G},get X(){return X},dbg:()=>A(),sim,simSmart,end:k=>{if(G)finish(k)},T,END};
try{wReady('isle')}catch(e){}
})();
