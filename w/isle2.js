// ============================================================
// /w/isle2.js 🏝️ ติดเกาะ 2.0 — ส่วนขยายของ w/isle.js (โหลดตอนเปิดหน้าติดเกาะ · ไม่ยุ่งเซฟชีวิต · ไม่ขึ้นทำเนียบ)
//  isle.js เรียก window._isle2(A) ครั้งเดียว (A = ฟังก์ชัน/ตารางภายใน) → คืน X ที่ isle.js เรียกตามจุดเกาะ:
//   secret/place/cps/init/upgrade · daily/dawn/pre · ex[ไทล์]/onExplore · talk · mg(มินิเกม) · gear/catch · vote
//   nightHtml/nightKeys/night · hdHtml/sceneHtml/extraHtml/afterDraw · introHtml/pickItem/onStart · endHtml/afterEnd/onFinish/endKey · click · onClose
//  ① มินิเกม 5 แบบ (ตกปลา ปั่นไฟ ปีนมะพร้าว ดำน้ำ ผูกแพ) ② สถานที่ใหม่ + น้ำขึ้นน้ำลง ③ สร้างของ 20 อย่างเป็นขั้น ④ ช่วงกลางคืน
//  ⑤ เหตุการณ์ใหม่ ~40 ⑥ เพื่อนติดเกาะ 8 คน มีเส้นเรื่อง/ความลับ/ฉากตาย ⑦ ทางเลือกหนัก ⑧ โหวตในกลุ่ม · ความไว้ใจติดลบ = แยกกลุ่ม
//  ⑨ ความลับเกาะ 6 แบบ (ประตูมิติ 1 ใน 300) ⑩ ฉากจบ ~20 ⑪ ซากชาติก่อน ⑫ ข้อความในขวด/ร่องรอยแคมป์ผู้เล่นจริง (api isl)
//  ⑬ สมุดผู้รอดชีวิต 15 ทักษะ ⑭ ของติดตัว 5 อย่าง ⑮ ฉายาเกาะ ⑯ ฉากพิกเซล ⑰ เสียงสังเคราะห์ ⑱ การ์ดแชร์
//  LS: murim_isle_pk {pt,got} · murim_isle_tt {got,sel} · murim_isle_ghost (ซากรอบก่อน) · murim_isle_lung (นับรอบที่เจอลุงเชย) · murim_islesnd2
// ============================================================
(function(){
window._isle2=function(A){
const {ev,done,O,add,has,known,ch,rr,log,reveal,finish,die,draw,save,build,canB,frontier,T,IT,BU,CP,SC,END,POOL,WX,E,LG,LP,vb,$$}=A;
const G=new Proxy({},{get:(_,k)=>A.G?A.G[k]:undefined,set:(_,k,v)=>{if(A.G)A.G[k]=v;return true}});
const pk=a=>a[Math.floor(rr()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const cpH=k=>G.cp.some(c=>c.k===k),cpG=k=>G.cp.find(c=>c.k===k),cpN=k=>CP[k]?CP[k].n:k;
const inv=(k,n)=>{G.inv[k]=Math.max(0,(G.inv[k]|0)+n)};
const sim=()=>!!(A.G&&A.G.sim);
const RUN=()=>A.G;

// ---------------------------------------------------------------- ข้อมูลเสริม
Object.assign(T,{spring:{ic:'⛲',n:'บ่อน้ำจืดลับ'},nest:{ic:'🪺',n:'ผารังนก'},mangrove:{ic:'🌿',n:'ป่าโกงกาง'},shrine:{ic:'⛩️',n:'ศาลเพียงตาร้าง'},
 bunker:{ic:'🚪',n:'ประตูเหล็กในเนิน'},clock:{ic:'🕰️',n:'หอนาฬิกาหิน'},village:{ic:'🏚️',n:'หมู่บ้านร้าง'},ring:{ic:'🌀',n:'วงหินกลางป่า'}});
Object.assign(IT,{stone:['🪨','หิน'],vine:['🌿','เถาวัลย์'],leaf:['🍃','ใบจาก'],fishd:['🐟','ปลาแห้ง'],herb:['🌱','สมุนไพร'],doll:['🧸','ตุ๊กตาลูก'],repel:['🧴','ยากันยุง'],diary:['📔','ไดอารี่เก่า']});
const NEWINV=['stone','vine','leaf','fishd','herb','doll','repel','diary'];
// สร้างของ 15 อย่างใหม่ (รวมของเดิม 5 = 20) · req = ต้องมีของขั้นก่อน · cond = เงื่อนไขพิเศษ · on = ผลตอนสร้างเสร็จ
Object.assign(BU,{
 spear:{ic:'🗡️',n:'หอกไม้',need:{wood:2},e:6,d:'ตกปลา/แทงปลาได้ดีขึ้น'},
 sspear:{ic:'🔱',n:'หอกปลายหิน',req:'spear',need:{stone:2,vine:1},e:8,d:'ได้ปลาเยอะขึ้นอีก'},
 harp:{ic:'🎯',n:'ฉมวกตกปลา',req:'sspear',need:{wood:1,vine:1},cond:()=>has('knife'),e:8,d:'ต้องมีมีด · แทงปลาใหญ่ได้'},
 ctrap:{ic:'🦀',n:'กับดักปู',need:{vine:2,wood:2},e:8,d:'ทุกเช้ามีโอกาสได้ปูฟรี'},
 rack:{ic:'🐟',n:'ที่ตากปลา',need:{wood:3,vine:1},e:8,d:'ปลาที่เหลือกลายเป็นปลาแห้ง กินตอนหิว'},
 filt:{ic:'🫗',n:'ที่กรองน้ำ',need:{bottle:1,stone:2,leaf:2},e:6,d:'กรองน้ำลำธารด้วยทราย/ถ่าน น้ำ +ทุกวัน',on:()=>{inv('bottle',1);return ' ตัดขวดซ้อนชั้นกรวด ทราย ถ่าน'}},
 hat:{ic:'👒',n:'หมวกใบจาก',need:{leaf:3},e:3,d:'วันแดดเปรี้ยงเสียน้ำน้อยลง'},
 basket:{ic:'🧺',n:'ตะกร้าสาน',need:{vine:3},e:4,d:'หาของได้มากขึ้นทุกครั้ง'},
 torch:{ic:'🔦',n:'คบไฟยางไม้',need:{wood:1,leaf:1},e:2,d:'เดินกลางคืนไม่สะดุด · ส่องปูได้มากขึ้น'},
 hammock:{ic:'🪢',n:'เปลญวน',need:{vine:3,leaf:2},e:6,d:'นอนแล้วฟื้นแรงทุกวัน'},
 bell:{ic:'🔔',n:'กระดิ่งขวดกันขโมย',need:{bottle:1,vine:1},e:3,d:'ลิง/ขโมยกลางคืนไม่กล้าเข้าใกล้'},
 flag:{ic:'🚩',n:'ธงแดงจากเสื้อ',need:{wood:2},e:4,d:'เรือที่ผ่านไกลๆ มีโอกาสเห็น',on:()=>{add('m',-3);return ' ฉีกเสื้อตัวเองเป็นผืนธง (ใจ −3)'}},
 smoke:{ic:'🌫️',n:'กองไฟสัญญาณบนหน้าผา',req:'fire',need:{wood:6,leaf:2},cond:()=>known('cliff'),e:16,d:'จุดได้เมื่อเห็นเรือ · มองเห็นได้ไกลมาก'},
 garden:{ic:'🥬',n:'แปลงผักบุ้งทะเล',need:{leaf:2},cond:()=>known('spring')||known('stream'),e:8,d:'อีก 4 วันได้ผักกินทุกวัน',on:()=>{G.f.gardenAt=G.day+4;return ' ย้ายเถาผักบุ้งทะเลมาปลูกริมน้ำ'}},
 treeh:{ic:'🛖',n:'บ้านต้นไม้',req:'shel',need:{wood:8,vine:3},e:24,d:'พายุพังไม่ได้ · นอนสบาย ใจดีขึ้นทุกวัน',on:()=>{G.f.tarpSh=1;return ' ยกพื้นขึ้นบนง่ามไม้ใหญ่ ลมพัดแค่ไหนก็ไม่ล้ม'}}});
const BORDER=['fire','shel','rain','sos','spear','hat','torch','basket','ctrap','rack','filt','hammock','bell','flag','garden','sspear','harp','smoke','treeh','raft'];

// เพื่อนติดเกาะใหม่ 5 คน (รวมของเดิม 3 = 8)
Object.assign(CP,{
 jay:{ic:'🧑🏻‍💻',n:'เจ',r:'ยูทูบเบอร์สายเอาตัวรอด ผู้ติดตาม 1.2 ล้าน',sk:'ถ่ายคลิปทุกอย่าง · รู้ทฤษฎีเอาตัวรอดเยอะ'},
 doc:{ic:'🧑🏻‍⚕️',n:'หมอเบียร์',r:'แพทย์ อายุ 34 ขึ้นเรือมาคนเดียว',sk:'ทำแผล รักษาไข้ (แรงฟื้นทุกวัน)'},
 fah:{ic:'👧🏻',n:'น้องฟ้า',r:'เด็ก ม.ปลาย หนีออกจากบ้าน',sk:'ตาไว ปีนเก่ง'},
 lung:{ic:'👴🏽',n:'ลุงเชย',r:'ชาวประมงแก่ อายุ 63',sk:'รู้จักเกาะนี้ดีกว่าที่พูด'},
 pp:{ic:'👫🏻',n:'ปอนด์กับแพรว',r:'คู่รักฮันนีมูน (บอกว่างั้น)',sk:'ช่วยกันทำงานสองแรง'}});
const POOLCP=['mind','keng','jay','doc','fah','lung','pp'];
const DEATH={ton:'พี่ต้นจากไปตอนเช้ามืด มือยังกำเชือกเรือไว้แน่น ทุกคนฝังเขาหันหน้าออกทะเลตามที่เขาเคยบอก',
 mind:'มายด์หลับไปแล้วไม่ตื่น มือถือในมือยังเปิดค้างหน้าคลิปที่ถ่ายพวกคุณรอบกองไฟ',
 keng:'เก่งหายใจแผ่วลงเรื่อยๆ ประโยคสุดท้ายคือ "ขอโทษเรื่องน้ำนะ"',
 jay:'กล้องของเจยังบันทึกอยู่ตอนที่เขาหลับไปตลอดกาล คลิปสุดท้ายเป็นภาพพระอาทิตย์ขึ้นที่เขาไม่ได้เห็น',
 doc:'หมอเบียร์รักษาทุกคนจนวันสุดท้าย แต่ไม่มีใครรักษาเขาได้ ในกระเป๋าเสื้อมีจดหมายถึงครอบครัวคนไข้ที่เขาไม่เคยกล้าส่ง',
 fah:'น้องฟ้าหลับไปในอ้อมแขนคุณ ปากยังพึมพำว่า "บอกแม่ด้วยนะว่าหนูไม่ได้โกรธแล้ว"',
 lung:'ลุงเชยนั่งพิงต้นมะพร้าวมองทะเลแล้วไม่ลุกขึ้นอีก ใบหน้าเหมือนคนที่ได้กลับบ้านแล้ว',
 pp:'แพรวป่วยหนักแล้วจากไปก่อน ปอนด์นั่งเฝ้าหลุมทั้งคืน ไม่พูดกับใครอีกเลย'};
// ฉากจบใหม่
Object.assign(END,{
 alone:{ic:'🕯️',n:'คนสุดท้าย',c:'#ffd9a0'},lung:{ic:'⚓',n:'เรือลับของลุงเชย',c:'#8ad8ff'},moken:{ic:'🛶',n:'ลูกทะเล',c:'#6affd0'},
 jay:{ic:'🎥',n:'คลิปที่ช่วยชีวิต',c:'#ff9ad0'},fah:{ic:'🏠',n:'พาน้องกลับบ้าน',c:'#ffd27a'},doc:{ic:'🩺',n:'หมอกลับไปสู้',c:'#9affc8'},
 skel:{ic:'💀',n:'ชาติก่อนช่วยไว้',c:'#e0d0ff'},hlab:{ic:'🚪',n:'ผู้เปิดบังเกอร์',c:'#a0ffb0'},time:{ic:'🕰️',n:'ขึ้นฝั่งผิดปี',c:'#ffe08a'},
 vill:{ic:'🏚️',n:'บ้านที่รอคุณ',c:'#d0b0ff'},portal:{ic:'🌀',n:'ข้ามสู่ยุทธภพ',c:'#ff7ad0'}});
const ENDTX={alone:'เรือมารับเมื่อเหลือคุณคนเดียวบนเกาะ คุณขอเวลาห้านาที เดินไปบอกลาเนินดินทีละหลุม แล้วขึ้นเรือโดยไม่หันกลับไปอีก',
 portal:'แสงในวงหินกลืนคุณทั้งตัว เสียงคลื่นหายไป แทนที่ด้วยเสียงระฆังวัดบนภูเขาไกลๆ คุณลืมตาขึ้นกลางหุบเขาที่มีคนเหาะข้ามยอดไม้…'};
// ทักษะถาวร (สมุดผู้รอดชีวิต)
const PERK={
 mush:['🍄','รู้ว่าเห็ดแดงกินไม่ได้',1,'เห็ดพิษไม่หลอกคุณอีก'],water:['💧','จำทางไปแหล่งน้ำได้',2,'เริ่มเกมรู้ที่ตั้งลำธารทันที'],fire1:['🔥','จุดไฟเก่งขึ้น',1,'มินิเกมปั่นไฟง่ายขึ้น'],
 fish:['🎣','สายตาชาวเล',1,'มินิเกมตกปลา: แถบเขียวกว้างขึ้น'],knot:['🪢','ผูกเงื่อนเป็น',1,'ผูกแพง่ายขึ้น · เถาวัลย์ได้เพิ่ม'],swim:['🏊','ว่ายน้ำแข็ง',2,'ดำน้ำ: ออกซิเจน +30%'],
 calm:['🧘','ใจนิ่ง',2,'ใจลดช้าลงทุกวัน'],coco:['🌴','ปีนมะพร้าวเป็น',1,'มินิเกมปีนมะพร้าว: ลมกระโชกน้อยลง'],weather:['🌥️','อ่านฟ้าแม่น',2,'พยากรณ์อากาศถูกบ่อยขึ้น'],
 first:['🩹','ปฐมพยาบาล',2,'เริ่มเกมมีชุดปฐมพยาบาล'],cook:['🍳','ทำอาหารเป็น',2,'กินอะไรก็อิ่มขึ้น 15%'],scav:['👀','ตาไว',2,'สำรวจแล้วเจอของเพิ่ม'],
 leader:['🧭','หัวหน้าทีม',3,'เพื่อนเริ่มเกมด้วยความไว้ใจ +1'],night:['🐈‍⬛','ตาแมว',1,'กลางคืนไม่สะดุดล้ม'],lucky:['🍀','ดวงทะเล',3,'เรือ/เครื่องบินเห็นคุณง่ายขึ้น']};
const PERKO=['mush','fire1','fish','knot','coco','night','water','swim','calm','weather','first','cook','scav','leader','lucky'];
const P=()=>{const p=LG('murim_isle_pk',null)||{};p.pt=p.pt|0;p.got=p.got||{};return p};
const pkOn=k=>{try{const g=RUN();if(g&&g.pkc)return g.pkc[k]?1:0;return P().got[k]?1:0}catch(e){return 0}};
// ของติดตัว
const ITEM={knife:['🔪','มีดพับ','ตัดเถา ทำฉมวก ค้นซากเรือได้มากขึ้น'],lighter:['🔥','ไฟแช็ก','ก่อไฟได้ทันที'],phone:['📱','มือถือ (แบต 40%)','ปีนผาหาสัญญาณได้หลายครั้ง'],
 repel:['🧴','ยากันยุง','ไม่เป็นไข้จากยุง · นอนหลับง่าย'],doll:['🧸','ตุ๊กตาลูก','ใจดีขึ้นทุกวัน · มีเรื่องของมันเอง']};
// ฉายาเกาะ (เก็บในเครื่อง · ไม่ขึ้นทำเนียบหลัก)
const TT={robin:['🏝️','โรบินสันแห่งอันดามัน','อยู่ครบ 30 วัน'],turtle:['🐢','ผู้ไม่เคยกินไข่เต่า','เฝ้ารังเต่าจนเจ้าหน้าที่มารับ'],king:['👑','ราชาแห่งเกาะ','เลือกอยู่บนเกาะต่อ'],
 diver:['🤿','นักดำน้ำไร้ถัง','ดำน้ำเก็บของครบ 4 ชิ้น'],builder:['🔨','ช่างไม้ไร้นาม','สร้างของ 12 อย่างในรอบเดียว'],last:['🕯️','คนสุดท้าย','รอดคนเดียวหลังเสียเพื่อนทุกคน'],
 bunker:['🚪','ผู้เปิดบังเกอร์','ปลุกบังเกอร์สงครามให้ส่งสัญญาณ'],time:['🕰️','คนหลงยุค','ขึ้นฝั่งผิดปี'],portal:['🌀','ผู้ข้ามมิติจากเกาะ','เดินเข้าวงหิน'],vill:['🏚️','หลานยายเหลียน','อยู่กับหมู่บ้านร้าง'],
 moken:['🛶','ลูกทะเล','ไปกับชาวมอแกน'],lung:['⚓','ศิษย์ลุงเชย','กลับบ้านด้วยเรือลับของลุงเชย'],nofire:['✋','ไฟจากมือเปล่า','จุดไฟติดโดยไม่มีไฟแช็ก'],hero:['🚔','ฮีโร่ทลายขบวนการ','แจ้งจับขบวนการของเถื่อน'],
 star:['📸','ดาวโซเชียลจำเป็น','กลายเป็นคลิปไวรัล'],ten:['🎖️','ผู้รอดสิบเกาะ','รอดครบ 10 รอบ'],skel:['💀','คนที่ชาติก่อนช่วยไว้','รอดด้วยไดอารี่ของตัวเองรอบก่อน'],kind:['💗','ไม่ทิ้งใครไว้ข้างหลัง','รอดพร้อมเพื่อนครบทุกคน'],
 fah:['🎒','พี่ที่พาน้องกลับบ้าน','พาน้องฟ้ากลับถึงบ้าน'],doc:['🩺','คนที่ทำให้หมอกล้า','หมอเบียร์ยอมกลับไปสู้คดี']};
const TTL=()=>{const t=LG('murim_isle_tt',null)||{};t.got=t.got||{};return t};

// ---------------------------------------------------------------- สร้างเกม
const X={};
X.pk=pkOn;
X.secret=(R,sec)=>{if(R()<1/300)return'portal';const L=['smug','turt','lab','time','vill'];return L[Math.floor(R()*L.length)]};
X.place=(mm,sec,R)=>{const m=mm.m,tk=(a,f)=>{try{return mm.take(a,f)}catch(e){return -1}};
 const put=(t,a,f)=>{const i=tk(a,f);if(i>=0&&m[i]&&m[i].t!=='camp'&&m[i].t!=='sea')m[i].t=t};
 put('spring',mm.inn,i=>mm.far(i)>=2);put('mangrove',mm.per,i=>mm.far(i)>=2);put('nest',mm.per.concat(mm.inn),i=>mm.far(i)>=3);put('shrine',mm.inn.concat(mm.per),i=>mm.far(i)>=2);
 if(sec==='lab')put('bunker',mm.inn.concat(mm.per),i=>mm.far(i)>=3);
 if(sec==='time')put('clock',mm.inn.concat(mm.per),i=>mm.far(i)>=3);
 if(sec==='vill')put('village',mm.per.concat(mm.inn),i=>mm.far(i)>=3);
 if(sec==='portal')put('ring',mm.inn.concat(mm.per),i=>mm.far(i)>=3)};
X.cps=(scK,R,base)=>{const L=base.slice(0,1),pool=POOLCP.filter(k=>!L.includes(k)&&!(base[0]==='ton'&&k==='lung'&&R()<.5));
 const n=R()<.4?2:1;for(let i=0;i<n&&pool.length;i++)L.push(pool.splice(Math.floor(R()*pool.length),1)[0]);return L};
X.init=(g,opt)=>{if(opt.sim)g.sim=1;NEWINV.forEach(k=>{if(g.inv[k]==null)g.inv[k]=0});g.pkc=Object.assign({},P().got);g.it=opt.item||'';g.f.lost=[];g.f.built=0;g.pm=[];g.tr=null;
 g.cp.forEach(c=>{c.a=0;if(g.pkc.leader)c.tr=1});
 const it=opt.item;if(it==='knife')g.inv.knife=1;if(it==='lighter')g.inv.lighter=1;if(it==='phone')g.ph=Math.max(g.ph,40);if(it==='repel')g.inv.repel=1;if(it==='doll')g.inv.doll=1;
 if(g.pkc.first)g.inv.kit=1;
 if(g.pkc.water){const i=g.map.findIndex(x=>x.t==='stream');if(i>=0)g.map[i].k=1}
 const gh=LG('murim_isle_ghost',null);if(gh&&gh.at!==g.seed)g.gh=gh;
 if(g.cp.some(c=>c.k==='lung')&&!g.sim){const n=(LG('murim_isle_lung',0)|0)+1;LP('murim_isle_lung',n);g.f.lungN=n}
 if(it)log(`🎒 ของติดตัว: ${ITEM[it][0]} ${ITEM[it][1]}`,'n')};
X.upgrade=g=>{NEWINV.forEach(k=>{if(g.inv[k]==null)g.inv[k]=0});g.f=g.f||{};g.f.lost=g.f.lost||[];g.pkc=g.pkc||Object.assign({},P().got);g.pm=g.pm||[];(g.cp||[]).forEach(c=>{if(c.a==null)c.a=0})};
X.gear=()=>G.b.harp?3:G.b.sspear?2:G.b.spear?1:0;
X.catch=n=>{if(G.b.rack&&n>1){inv('fishd',n-1)}};
const eat=(k,v)=>{add(k,Math.round(v*(1+(k==='f'&&pkOn('cook')?.15:0))))};
X.endKey=k=>{if(k==='dead'||k==='king')return k;
 const hadCp=(G.f.lost||[]).length,alive=G.cp.length;
 if(['rescue','raft'].includes(k)){
  if(hadCp&&!alive)return'alone';
  if(cpH('fah')&&G.f.fahL)return'fah';
  if(cpH('doc')&&G.f.docGo)return'doc'}
 return k};

// ---------------------------------------------------------------- ทุกวัน
X.daily=()=>{const w=G.wx[G.day-1];
 if(G.b.treeh)add('m',2);if(G.b.hammock)add('e',4);if(G.b.filt&&known('stream'))add('w',4);if(G.b.hat&&w==='hot')add('w',5);
 if(G.b.garden&&G.f.gardenAt&&G.day>=G.f.gardenAt)eat('f',5);
 if(G.b.ctrap&&ch(.5)){eat('f',8);log('🦀 กับดักปูมีปูติดมาสองตัว (อิ่ม +8)','g')}
 if(G.st.f<40&&(G.inv.fishd|0)>0){inv('fishd',-1);eat('f',18);log('🐟 แกะปลาแห้งที่ตากไว้มากิน (อิ่ม +18)','g')}
 if(pkOn('calm'))add('m',1);if(has('doll'))add('m',1);
 if(cpH('doc'))add('e',3);if(cpH('lung'))eat('f',2);if(cpH('pp'))add('e',2);if(cpH('fah'))add('m',1);
 if(!has('repel')&&known('mangrove')&&ch(.05))G.f.mosq=1;
 G.tide=(G.day%4<2)?'low':'high';
 // ความไว้ใจติดลบ → แยกกลุ่ม
 const bad=G.cp.find(c=>c.tr<=-2);if(bad&&!G.f.splitQ)G.f.splitQ=bad.k};
X.dawn=()=>false;
X.onExplore=t=>{if(pkOn('scav')&&ch(.5)){const g=pk(['stone','vine','leaf','bottle','rope']);inv(g,1);log(`👀 ตาไวเจอ ${IT[g][0]} ${IT[g][1]} ระหว่างทาง`,'g')}};
const gath=(k,n)=>{n+=G.b.basket?1:0;if(k==='vine'&&pkOn('knot'))n++;inv(k,n);return n};

// ---------------------------------------------------------------- สำรวจไทล์ใหม่
X.ex={
 spring:()=>{add('w',25);done('ซ่อนอยู่หลังพุ่มเตย มีบ่อน้ำจืดใสแจ๋วผุดจากซอกหิน! ดื่มได้ไม่ต้องต้ม (น้ำ +25) · มาตักน้ำได้ทุกครั้งที่คอแห้ง','g')},
 mangrove:()=>{const n=gath('vine',1);eat('f',8);done(`ป่าโกงกางรากระโยงระยาง หอยกับปูเต็มโคลน เก็บหอยกินได้ (อิ่ม +8) และดึงเถาวัลย์มา ${n} เส้น · ระวังยุง`,'g')},
 nest:()=>{add('e',-6);if(ch(.6)){eat('f',14);done('ปีนผาไปเจอรังนกนางนวล เก็บไข่มาสามฟอง (อิ่ม +14) · แม่นกบินโฉบหัวไปตลอดทาง','g')}else done('ผาชันกว่าที่คิด ปีนไปครึ่งทางก็ต้องถอย ข้างบนมีรังนกเต็มไปหมด')},
 shrine:()=>{add('m',8);done('ศาลไม้ผุๆ บนเนินเขา มีพวงมาลัยแห้งกรอบกับขวดน้ำแดงเก่าวางเรียง ป้ายสังกะสีเขียนว่า "ศาลพ่อปู่หน้าเกาะ" · ใจสงบขึ้นแปลกๆ (ใจ +8)')},
 bunker:()=>{G.f.bkN=1;done('ในเนินดินหลังป่ามีประตูเหล็กสนิมเขรอะ พวงมาลัยสัญลักษณ์ทหารเลือนจนอ่านไม่ออก ล้อหมุนกลางประตูยังขยับได้นิดหน่อย')},
 clock:()=>{G.f.tw=(G.f.tw|0)+1;done('หอหินสูงเท่าต้นมะพร้าว มีหน้าปัดนาฬิกาทำจากหินแกะสลัก เข็มหินขยับเองช้าๆ… ทวนเข็ม','n')},
 village:()=>{G.f.vl=(G.f.vl|0)+1;add('m',-6);done('หมู่บ้านไม้ร้างเจ็ดหลังคา ในบ้านหลังแรกมีรูปถ่ายใส่กรอบตั้งบนหิ้ง… เป็นรูปคุณตอนเด็ก (ใจ −6)','b')},
 ring:()=>{G.f.rg=1;add('m',-4);done('กลางป่ามีหินตั้งเป็นวงสิบสองก้อน แต่ละก้อนสลักตัวอักษรจีนโบราณ อากาศในวงเย็นผิดปกติ และมีเสียงหึ่งๆ เหมือนใครฮัมเพลง','n')}};

// ---------------------------------------------------------------- มินิเกม
const css=document.createElement('style');css.textContent=`
#isS .tl.spring,#isS .tl.mangrove,#isS .tl.shrine,#isS .tl.ring{background:#7ab886}#isS .tl.nest,#isS .tl.bunker,#isS .tl.clock{background:#a8a090}#isS .tl.village{background:#c8a878}
#isS .scn{position:relative;margin:6px -2px 2px;border-radius:12px;overflow:hidden;border:1px solid #ffffff22;background:#0a2030;height:116px}
#isS .scn canvas{width:100%;height:100%;display:block;image-rendering:pixelated}
#isS .scn .tide{position:absolute;left:6px;bottom:5px;font-size:10.5px;padding:1px 7px;border-radius:999px;background:#0008}
#isS .sndb{border:0;background:#ffffff14;color:#fff;border-radius:999px;padding:3px 8px;font-size:12px;cursor:pointer}
#isS .nt{margin-top:8px;padding-top:8px;border-top:1px dashed #ffffff2a}#isS .nt h4{margin:0 0 4px;font-size:13px;color:#c8d8ff}
#isS .nt .acts{grid-template-columns:1fr 1fr}#isS .nt .ab{background:linear-gradient(180deg,#d0d8ff,#8a9ae8 60%,#4a5ab0);color:#0a1040;box-shadow:0 3px 0 #1a2060}
#isS .nt .ab.sl{background:#ffffff14;color:#e9f6ff;box-shadow:none;border:1px solid #ffffff2a}
#isS details.rc{margin:8px 0;padding:8px 10px;border-radius:12px;background:#ffffff0b;border:1px solid #ffffff1a;font-size:12px}
#isS details.rc summary{cursor:pointer;font-weight:800}#isS .rcg{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px}
#isS .rcg div{padding:5px 7px;border-radius:9px;background:#00000030;line-height:1.35}#isS .rcg div.ok{box-shadow:inset 0 0 0 1px #ffd27a88}#isS .rcg div.dn{opacity:.55}
#isS .rcg small{display:block;opacity:.7;font-size:10.5px}
#isS .cpl{display:flex;flex-direction:column;gap:4px;margin:6px 0}#isS .cpl div{font-size:11.5px;padding:5px 8px;border-radius:9px;background:#7ad0ff12;display:flex;gap:6px;align-items:center}
#isS .cpl .tr{margin-left:auto;font-size:10.5px;opacity:.85}
#isS .pkg{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:6px}#isS .pkg button{border:1px solid #ffffff22;background:#00000030;color:#e9f6ff;border-radius:10px;padding:6px;font:inherit;font-size:11.5px;text-align:left;cursor:pointer;line-height:1.35}
#isS .pkg button.on{border-color:#9affc8;background:#9affc818}#isS .pkg button:disabled{opacity:.45}#isS .pkg small{display:block;opacity:.7;font-size:10.5px}
#isS .itg{display:grid;gap:7px;margin-top:8px}#isS .itg button{text-align:left}
#isS .ttl{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}#isS .ttl button{border:1px solid #ffffff22;background:#00000030;color:#e9f6ff;border-radius:999px;padding:3px 9px;font:inherit;font-size:11.5px;cursor:pointer}
#isS .ttl button.on{border-color:#ffd27a;background:#ffd27a22}#isS .ttl button.no{opacity:.35}
#isS .btl textarea{width:100%;box-sizing:border-box;border-radius:10px;border:1px solid #ffffff33;background:#00000040;color:#fff;font:inherit;font-size:13px;padding:8px;resize:none}
#isMg{position:fixed;inset:0;z-index:9600;background:#04121bf2;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;color:#e9f6ff;touch-action:none;-webkit-user-select:none;user-select:none}
#isMg .mgw{width:100%;max-width:420px;text-align:center}#isMg h3{margin:0 0 4px;font-size:20px}#isMg .mgh{font-size:12.5px;opacity:.8;margin-bottom:12px;line-height:1.5}
#isMg .mgBig{width:100%;margin-top:14px;padding:18px;border:0;border-radius:18px;font:inherit;font-size:19px;font-weight:900;color:#062433;background:linear-gradient(180deg,#e8fbff,#8fdcff 60%,#4ab0d8);box-shadow:0 5px 0 #1f5a78;touch-action:none}
#isMg .mgBig:active,#isMg .mgBig.dn{transform:translateY(3px);box-shadow:0 2px 0 #1f5a78}
#isMg .mgSk{margin-top:12px;border:0;background:none;color:#ffffff99;font:inherit;font-size:12px;text-decoration:underline;cursor:pointer}
#isMg .mgI{font-size:14px;margin-top:8px;font-weight:800}
#isMg .trk{position:relative;height:42px;border-radius:12px;background:#0e5a72;overflow:hidden;box-shadow:inset 0 0 0 2px #ffffff22}
#isMg .trk .zn{position:absolute;top:0;bottom:0;background:#4adf8a88;border-left:2px solid #9affc8;border-right:2px solid #9affc8}
#isMg .trk .nd{position:absolute;top:-4px;bottom:-4px;width:6px;margin-left:-3px;background:#fff;border-radius:3px;box-shadow:0 0 8px #fff}
#isMg .fl{font-size:44px;height:56px;line-height:56px}
#isMg .dv{position:relative;height:250px;width:120px;margin:0 auto;border-radius:14px;background:linear-gradient(180deg,#3ab0d8,#0a4a7a 55%,#031a33);overflow:hidden}
#isMg .dv .me{position:absolute;left:50%;transform:translate(-50%,-50%);font-size:26px}
#isMg .dv .sh{position:absolute;left:12px;font-size:18px;transform:translateY(-50%)}#isMg .dv .sh.got{opacity:.2}
#isMg .o2{height:10px;border-radius:6px;background:#ffffff22;overflow:hidden;margin:10px auto 0;max-width:240px}#isMg .o2 i{display:block;height:100%;background:#7ad8ff}
#isMg .rg{position:relative;width:200px;height:200px;margin:0 auto}#isMg .rg .tg{position:absolute;inset:50px;border-radius:50%;border:4px dashed #ffd27a}
#isMg .rg .rn{position:absolute;left:50%;top:50%;width:100px;height:100px;margin:-50px 0 0 -50px;border-radius:50%;border:5px solid #ff8a4a;box-shadow:0 0 14px #ff8a4a}
#isMg .rg .fi{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:40px}
#isMg .em{height:12px;border-radius:6px;background:#ffffff22;overflow:hidden;margin-top:10px}#isMg .em i{display:block;height:100%;background:linear-gradient(90deg,#ff5a2a,#ffd24a)}
#isMg .tr2{position:relative;height:240px;width:110px;margin:0 auto;border-radius:14px;background:linear-gradient(180deg,#8ad8ff,#e8f8ff);overflow:hidden}
#isMg .tr2 .tk{position:absolute;left:50%;top:10px;bottom:0;width:22px;margin-left:-11px;background:#8a5a2a;border-radius:8px 8px 0 0}
#isMg .tr2 .top{position:absolute;left:0;right:0;top:0;font-size:28px}#isMg .tr2 .me{position:absolute;left:50%;transform:translate(-50%,50%);font-size:26px;transition:bottom .08s linear}
#isMg .wn{font-size:14px;font-weight:900;height:22px;margin-top:6px}#isMg .wn.g{color:#ff6a6a}#isMg .wn.w{color:#ffd24a}#isMg .wn.c{color:#9affc8}
#isMg .shk{animation:isMgS .3s}@keyframes isMgS{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
#isMg .seq{font-size:40px;height:56px;letter-spacing:6px}#isMg .kp{display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;margin-top:10px}
#isMg .kp button{height:64px;border:0;border-radius:14px;font-size:26px;background:#ffffff1c;color:#fff;touch-action:manipulation}#isMg .kp button:active{background:#ffffff40}
#isMg .res{font-size:52px;margin:6px 0}#isMg .rt{font-size:15px;line-height:1.6;margin-bottom:6px}`;
document.head.appendChild(css);

let MGR=null;
function mg(kind,cb){if(sim()){return cb(.5)}
 const root=$$('isS');if(!root)return cb(.35);let box=$$('isMg');if(box)box.remove();box=document.createElement('div');box.id='isMg';root.appendChild(box);
 const D=MG[kind];let ended=false,raf=0;const tms=[];
 const U={raf:f=>{raf=requestAnimationFrame(f)},to:(f,ms)=>{tms.push(setTimeout(f,ms))},ended:()=>ended};
 const end=sc=>{if(ended)return;ended=true;cancelAnimationFrame(raf);tms.forEach(clearTimeout);MGR=null;sc=clamp(+sc||0,0,1);snd(sc>=.5?'ok':'bad');vb(sc>=.5?[30,40,30]:60);
  const r=D.res(sc);box.innerHTML=`<div class="mgw"><div class="res">${r[0]}</div><div class="rt">${r[1]}</div><button class="mgBig" id="isMgOk">ต่อ ▶</button></div>`;
  box.querySelector('#isMgOk').onclick=()=>{box.remove();cb(sc)}};
 MGR={end};
 D.run(box,end,U);
 const sk=document.createElement('button');sk.className='mgSk';sk.textContent='ข้าม (ได้ผลกลางๆ)';sk.onclick=()=>end(.35);const w=box.querySelector('.mgw');if(w)w.appendChild(sk)}
const H=(t,h)=>`<h3>${t}</h3><div class="mgh">${h}</div>`;
const hold=(el,dn,up)=>{el.addEventListener('pointerdown',e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(_){}el.classList.add('dn');dn()});
 const u=e=>{el.classList.remove('dn');up()};el.addEventListener('pointerup',u);el.addEventListener('pointercancel',u);el.addEventListener('lostpointercapture',u)};
const MG={
 fish:{run(b,end,U){const zw=16+pkOn('fish')*8+X.gear()*3;let cast=0,hit=0,x=0,dir=1,sp=.55,zl=0,t0=performance.now();
   b.innerHTML=`<div class="mgw">${H('🎣 ตกปลา','แตะ <b>กระตุก!</b> ตอนเข็มขาวอยู่ในแถบเขียว · ทอดได้ 3 ครั้ง')}<div class="trk"><i class="zn"></i><b class="nd"></b></div><div class="fl">🐟</div><div class="mgI">ปลา 0 / 3</div><button class="mgBig">🎣 กระตุก!</button></div>`;
   const zn=b.querySelector('.zn'),nd=b.querySelector('.nd'),inf=b.querySelector('.mgI'),fl=b.querySelector('.fl');
   const nz=()=>{zl=8+Math.random()*(84-zw);zn.style.left=zl+'%';zn.style.width=zw+'%'};nz();
   const loop=t=>{if(U.ended())return;const dt=Math.min(50,t-t0);t0=t;x+=dir*sp*dt*.1;if(x>100){x=100;dir=-1}if(x<0){x=0;dir=1}nd.style.left=x+'%';U.raf(loop)};U.raf(loop);
   b.querySelector('.mgBig').addEventListener('pointerdown',e=>{e.preventDefault();if(U.ended())return;const ok=x>=zl&&x<=zl+zw;if(ok){hit++;fl.textContent='🐠';snd('ok')}else{fl.textContent='💨';snd('bad')}cast++;inf.textContent=`ปลา ${hit} / 3`;
    if(cast>=3)return U.to(()=>end(hit/3),450);sp*=1.3;nz()})},
  res:s=>{const n=Math.round(s*3);return[n?'🐟'.repeat(n):'🪝',n?`ได้ปลา ${n} ตัว!`:'ปลาตอดเหยื่อไปหมด ไม่ติดสักตัว']}},
 dive:{run(b,end,U){let d=0,o=100,down=false,st=false,got=0,t0=performance.now();const O2=pkOn('swim')?1.3:1,SH=[[22,'🐚'],[45,'🦪'],[68,'🦞'],[88,'🐙']],gotS=new Set();
   b.innerHTML=`<div class="mgw">${H('🤿 ดำน้ำงมของ','<b>กดค้าง</b> = ดำลง · ปล่อย = ลอยขึ้น · ต้องขึ้นถึงผิวน้ำก่อนออกซิเจนหมด')}<div class="dv">${SH.map((s,i)=>`<span class="sh" data-i="${i}" style="top:${s[0]}%">${s[1]}</span>`).join('')}<span class="me">🧑</span></div><div class="o2"><i></i></div><div class="mgI">เก็บได้ 0 ชิ้น</div><button class="mgBig">⬇️ กดค้างเพื่อดำ</button></div>`;
   const me=b.querySelector('.me'),oi=b.querySelector('.o2 i'),inf=b.querySelector('.mgI'),bt=b.querySelector('.mgBig');
   hold(bt,()=>{down=true;st=true},()=>{down=false});
   const loop=t=>{if(U.ended())return;const dt=Math.min(50,t-t0)/1000;t0=t;
    if(down)d=Math.min(96,d+32*dt);else if(st)d=Math.max(0,d-48*dt);
    if(st&&d>0)o-=(9+d*.13)*dt/O2;
    SH.forEach((s,i)=>{if(!gotS.has(i)&&d>=s[0]){gotS.add(i);got++;snd('ok');const e=b.querySelector(`.sh[data-i="${i}"]`);if(e)e.classList.add('got');inf.textContent=`เก็บได้ ${got} ชิ้น`}});
    me.style.top=(4+d*.92)+'%';oi.style.width=Math.max(0,o)+'%';oi.style.background=o<30?'#ff6a6a':'#7ad8ff';
    if(o<=0)return end(0);if(st&&!down&&d<=0)return end(got/4);U.raf(loop)};U.raf(loop)},
  res:s=>{const n=Math.round(s*4);if(!s)return['😵','หน้ามืดใต้น้ำ ตะเกียกตะกายขึ้นมาได้มือเปล่า'];return[['🐚','🦪','🦞','🐙'].slice(0,n).join(''),`เก็บขึ้นมาได้ ${n} ชิ้น${n>=4?' — ครบทุกอย่าง!':''}`]}},
 fire:{run(b,end,U){let em=0,t=0,t0=performance.now(),last=0;const win=.17+pkOn('fire1')*.08+(cpH('keng')?.06:0);
   b.innerHTML=`<div class="mgw">${H('🔥 ปั่นไม้จุดไฟ','แตะ <b>ปั่น!</b> ตอนวงส้มหดมาทับวงเส้นประเหลือง · ถ่านเต็มหลอดก่อนหมดเวลา = ไฟติด')}<div class="rg"><i class="tg"></i><i class="rn"></i><div class="fi">🪵</div></div><div class="em"><i style="width:0"></i></div><div class="mgI">10 วิ</div><button class="mgBig">🔥 ปั่น!</button></div>`;
   const rn=b.querySelector('.rn'),ei=b.querySelector('.em i'),inf=b.querySelector('.mgI'),fi=b.querySelector('.fi');let sc=2;
   const loop=tt=>{if(U.ended())return;const dt=Math.min(50,tt-t0)/1000;t0=tt;t+=dt;sc=2.1-((t*1.15)%1)*1.5;rn.style.transform=`scale(${sc.toFixed(3)})`;em=Math.max(0,em-5*dt);ei.style.width=em+'%';
    fi.textContent=em>70?'🔥':em>35?'💨':'🪵';inf.textContent=Math.max(0,10-t).toFixed(1)+' วิ';if(em>=100)return end(1);if(t>=10)return end(em/100*.9);U.raf(loop)};U.raf(loop);
   b.querySelector('.mgBig').addEventListener('pointerdown',e=>{e.preventDefault();if(U.ended())return;const now=performance.now();if(now-last<120)return;last=now;if(Math.abs(sc-1)<win*2){em+=24;snd('ok')}else{em=Math.max(0,em-8);snd('bad')}})},
  res:s=>s>=1?['🔥','ควันขึ้นแล้วเปลวไฟก็ลุก! ทุกคนเฮลั่นหาด']:[s>.5?'💨':'🪵',s>.5?'ควันขึ้นแต่ยังไม่ติด ลองเป่าอีกนิด…':'มือพองแต่ไม่มีแม้แต่ควัน']},
 coco:{run(b,end,U){let h=0,down=false,t=0,t0=performance.now(),state='c',nx=1.2+Math.random(),hitG=false;const slow=pkOn('coco')?1.5:1;
   b.innerHTML=`<div class="mgw">${H('🌴 ปีนมะพร้าว','<b>กดค้าง</b> = ปีน · ตอนขึ้น <b>ลมกระโชก!</b> ต้องปล่อยมือกอดต้นไว้ ไม่งั้นลื่นลงมา')}<div class="tr2"><i class="tk"></i><div class="top">🥥🌿🥥</div><span class="me" style="bottom:0">🧗</span></div><div class="wn c">🍃 ลมสงบ</div><div class="mgI">12 วิ</div><button class="mgBig">🧗 กดค้างเพื่อปีน</button></div>`;
   const me=b.querySelector('.me'),wn=b.querySelector('.wn'),inf=b.querySelector('.mgI'),tr=b.querySelector('.tr2');hold(b.querySelector('.mgBig'),()=>{down=true},()=>{down=false});
   const loop=tt=>{if(U.ended())return;const dt=Math.min(50,tt-t0)/1000;t0=tt;t+=dt;nx-=dt;
    if(nx<=0){if(state==='c'){state='w';nx=.55*slow}else if(state==='w'){state='g';nx=.8+Math.random()*.5;hitG=false}else{state='c';nx=(1+Math.random()*1.4)*slow}
     wn.className='wn '+state;wn.textContent=state==='c'?'🍃 ลมสงบ':state==='w'?'⚠️ ลมกำลังมา!':'🌬️ ลมกระโชก! ปล่อยมือ!'}
    if(down&&state!=='g')h=Math.min(100,h+15*dt);
    if(down&&state==='g'&&!hitG){hitG=true;h=Math.max(0,h-22);snd('bad');tr.classList.remove('shk');void tr.offsetWidth;tr.classList.add('shk')}
    me.style.bottom=(h*.8)+'%';inf.textContent=Math.max(0,12-t).toFixed(1)+' วิ';if(h>=100)return end(1);if(t>=12)return end(h/100*.85);U.raf(loop)};U.raf(loop)},
  res:s=>s>=1?['🥥','ถึงยอด! บิดมะพร้าวอ่อนลงมาหลายทะลาย']:[s>.4?'🌴':'🤕',s>.4?'ไปได้ครึ่งต้น เก็บได้ลูกเดียว':'ลื่นลงมาแขนถลอก']},
 knot:{run(b,end,U){const L=pkOn('knot')?4:5,AR=['⬆️','⬇️','⬅️','➡️'],seq=[];for(let i=0;i<L;i++)seq.push(Math.floor(Math.random()*4));let i=0,ready=false;
   b.innerHTML=`<div class="mgw">${H('🪢 ผูกแพ','จำลำดับการพันเชือก แล้วกดตามให้ครบ · ผิด = เงื่อนหลวม')}<div class="seq">❔</div><div class="mgI">ดูให้ดี…</div><div class="kp"><span></span><button data-k="0">⬆️</button><span></span><button data-k="2">⬅️</button><button data-k="1">⬇️</button><button data-k="3">➡️</button></div></div>`;
   const sq=b.querySelector('.seq'),inf=b.querySelector('.mgI');
   if(pkOn('knot')){sq.textContent=seq.map(k=>AR[k]).join('');U.to(()=>{sq.textContent='❔';ready=true;inf.textContent='ถึงตาคุณ'},1800)}
   else{seq.forEach((k,j)=>{U.to(()=>{sq.textContent=AR[k];snd('tick')},j*650+300);U.to(()=>{sq.textContent='·'},j*650+800)});U.to(()=>{sq.textContent='❔';ready=true;inf.textContent='ถึงตาคุณ'},L*650+500)}
   b.querySelectorAll('.kp button').forEach(bt=>bt.addEventListener('pointerdown',e=>{e.preventDefault();if(!ready||U.ended())return;const k=+bt.dataset.k;
    if(k!==seq[i]){snd('bad');return end(i/L)}i++;snd('ok');sq.textContent='🪢'.repeat(i);if(i>=L)U.to(()=>end(1),300)}))},
  res:s=>s>=1?['🪢','เงื่อนแน่นทุกเปลาะ แพแข็งแรงมาก']:[s>.5?'🪢':'🧶',s>.5?'ผูกได้ แต่บางเงื่อนหลวม':'เชือกพันกันมั่วไปหมด แพดูไม่ค่อยไว้ใจ']}};
X.mg=mg;

// ---------------------------------------------------------------- เสียงสังเคราะห์
let AC=null,SN=null,sndT=0;
const sndOn=()=>{const v=LG('murim_islesnd2',null);if(v!=null)return!!v;return LG('murim_sfx',true)!==false};
function noiseBuf(ac){const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
function sndStart(){if(!sndOn()||SN)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
 const nb=noiseBuf(AC),mk=(type,f,q)=>{const s=AC.createBufferSource();s.buffer=nb;s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;if(q)fl.Q.value=q;const g=AC.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(AC.destination);s.start();return{s,g,fl}};
 SN={wave:mk('lowpass',420),rain:mk('highpass',2400),wind:mk('bandpass',380,.7),t:0};
 const lfo=AC.createOscillator(),lg=AC.createGain();lfo.frequency.value=.11;lg.gain.value=.035;lfo.connect(lg);lg.connect(SN.wave.g.gain);lfo.start();SN.lfo=lfo;
 sndT=setInterval(sndTick,900);sndTick()}catch(e){SN=null}}
function sndStop(){try{clearInterval(sndT);sndT=0;if(SN){['wave','rain','wind'].forEach(k=>{try{SN[k].s.stop()}catch(e){}});try{SN.lfo.stop()}catch(e){}}SN=null}catch(e){}}
function sndTick(){if(!SN||!AC)return;if(!$$('isS')||document.hidden){['wave','rain','wind'].forEach(k=>SN[k].g.gain.setTargetAtTime(0,AC.currentTime,.3));return}
 const g=RUN(),w=g&&!g.end?g.wx[g.day-1]:'calm',night=g&&g.rd&&g.nd;const T0=AC.currentTime;
 SN.wave.g.gain.setTargetAtTime(.05,T0,.8);SN.rain.g.gain.setTargetAtTime(w==='rain'?.035:w==='storm'?.06:0,T0,.8);SN.wind.g.gain.setTargetAtTime(w==='storm'?.06:w==='cloud'?.012:.004,T0,.8);
 if(g&&!g.end&&g.b.lit&&Math.random()<.8){for(let i=0;i<3;i++)crack(T0+Math.random()*.8)}
 if(g&&!g.end&&g.st.m<25&&Math.random()<.35)whisper(T0)}
function crack(t){try{const o=AC.createBufferSource(),b=AC.createBuffer(1,600,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/80);o.buffer=b;const g=AC.createGain();g.gain.value=.08;o.connect(g);g.connect(AC.destination);o.start(t)}catch(e){}}
function whisper(t){try{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(180+Math.random()*80,t);o.frequency.exponentialRampToValueAtTime(90,t+2.4);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.025,t+.6);g.gain.linearRampToValueAtTime(0,t+2.4);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+2.5)}catch(e){}}
function snd(k){if(!SN||!AC)return;try{const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=k==='bad'?'sawtooth':'triangle';o.frequency.value=k==='ok'?720:k==='tick'?520:150;g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.2)}catch(e){}}

// ---------------------------------------------------------------- ฉากพิกเซล
let scT=0,scF=0;
const PAL={sky:{d:['#3a8ad8','#9ad8f8'],e:['#2a1a4a','#d86a4a'],n:['#050a1e','#1a2a4a']},storm:['#1a2230','#3a4a5a']};
function drawScene(cv,f,big){if(!cv||!RUN())return;const x=cv.getContext('2d'),W=cv.width,Hh=cv.height,g=RUN(),sx=W/160,sy=Hh/72;x.imageSmoothingEnabled=false;x.save();x.scale(sx,sy);
 const w=g.wx[Math.max(0,g.day-1)]||'cloud',ph=g.end?'d':g.rd?(g.nd?'n':'e'):'d',st=w==='storm',rain=w==='rain'||st;
 const sk=st?PAL.storm:PAL.sky[ph],gr=x.createLinearGradient(0,0,0,40);gr.addColorStop(0,sk[0]);gr.addColorStop(1,sk[1]);x.fillStyle=gr;x.fillRect(0,0,160,42);
 if(ph==='n'){x.fillStyle='#fff';for(let i=0;i<22;i++){if((i*7+f)%9===0)continue;x.fillRect((i*37)%160,(i*13)%30,1,1)}x.fillStyle='#f4f0d0';x.fillRect(128,6,7,7);x.fillStyle=sk[0];x.fillRect(130,5,6,6)}
 else if(!st&&w!=='cloud'){x.fillStyle=ph==='e'?'#ffb04a':'#fff2a0';x.fillRect(ph==='e'?120:24,ph==='e'?30:8,8,8)}
 if(w==='cloud'||st||rain){x.fillStyle=st?'#2a3440':'#e8eef4';for(let i=0;i<4;i++){const cx=((i*47+f*.6)%190)-20;x.fillRect(cx,6+i*5,26,4);x.fillRect(cx+5,3+i*5,15,4)}}
 // ทะเล
 for(let y=38;y<56;y++){x.fillStyle=ph==='n'?(y<46?'#0a2a4a':'#06182e'):(y<44?'#2a9ac0':y<50?'#1a7aa8':'#0e5a7a');x.fillRect(0,y,160,1)}
 x.fillStyle=ph==='n'?'#3a6a9a':'#bfe8f5';for(let i=0;i<12;i++){const wx=(i*17+f*(st?3:1.4)+(i%2)*9)%170-5,wy=40+((i*5)%14);x.fillRect(wx,wy,5,1)}
 // หาด/พื้น
 const t=(g.map&&g.map[g.pos]&&g.map[g.pos].t)||'beach',lush=['jungle','palm','stream','spring','mangrove','shrine','ring','village'].includes(t);
 x.fillStyle=ph==='n'?'#6a6048':'#e9d39a';x.fillRect(0,54,160,18);x.fillStyle=ph==='n'?'#5a5038':'#d8bf82';x.fillRect(0,54,160,2);
 // ฉากหลังตามที่อยู่
 const tree=(px,py,s)=>{x.fillStyle='#6a4a2a';x.fillRect(px,py,2,10*s);x.fillStyle=ph==='n'?'#1a3a2a':'#2a8a3a';x.fillRect(px-5,py-3,12,4);x.fillRect(px-3,py-5,8,3)};
 if(lush){for(let i=0;i<6;i++)tree(8+i*26,38,1.6)}else{tree(134,40,1.4);tree(146,42,1.2)}
 if(t==='cave'||t==='bunker'){x.fillStyle='#6a6a6a';x.fillRect(96,34,40,22);x.fillStyle='#111';x.fillRect(106,42,18,14)}
 if(t==='cliff'||t==='nest'){x.fillStyle='#8a8070';x.fillRect(110,20,50,36);x.fillStyle='#6a6050';x.fillRect(118,24,6,30)}
 if(t==='wreck'){x.fillStyle='#5a3a2a';x.fillRect(100,46,40,8);x.fillRect(118,34,3,12)}
 if(t==='clock'){x.fillStyle='#9a9080';x.fillRect(120,18,12,38);x.fillStyle='#eee';x.fillRect(122,22,8,8);x.fillStyle='#222';x.fillRect(126,23,1,4)}
 if(t==='ring'){x.fillStyle='#7a7a8a';for(let i=0;i<6;i++)x.fillRect(96+i*8,48-(i%2)*2,4,8);if(ph==='n'){x.fillStyle='#ff7ad0';x.globalAlpha=.4+.3*Math.sin(f*.5);x.fillRect(94,44,50,2);x.globalAlpha=1}}
 if(t==='village'){x.fillStyle='#7a5a3a';x.fillRect(100,42,16,12);x.fillRect(122,44,14,10);x.fillStyle='#4a3020';x.fillRect(98,39,20,4);x.fillRect(120,41,18,4)}
 if(t==='shrine'){x.fillStyle='#8a2a1a';x.fillRect(116,40,12,3);x.fillRect(118,43,2,12);x.fillRect(124,43,2,12);x.fillStyle='#d8a040';x.fillRect(119,46,6,4)}
 // สิ่งที่สร้าง
 const b=g.b||{};
 if(b.treeh){x.fillStyle='#6a4a2a';x.fillRect(22,26,3,30);x.fillStyle='#8a6a3a';x.fillRect(14,24,20,8);x.fillStyle='#2a7a3a';x.fillRect(10,18,28,7)}
 else if(b.shel){x.fillStyle='#8a6a3a';x.fillRect(14,46,22,2);x.fillStyle=g.f&&g.f.tarpSh?'#3a7ac8':'#4a8a3a';x.beginPath();x.moveTo(12,48);x.lineTo(25,38);x.lineTo(38,48);x.fill()}
 if(b.sos){x.fillStyle=ph==='n'?'#4a3a2a':'#6a4a2a';x.font='bold 7px monospace';x.fillText('SOS',58,69)}
 if(b.flag){x.fillStyle='#6a4a2a';x.fillRect(146,30,1,24);x.fillStyle='#e83a3a';const fw=(f%2)?0:1;x.fillRect(147,30,7+fw,4)}
 if(b.raft){x.fillStyle='#8a6a3a';x.fillRect(88,52,22,3);x.fillStyle='#ddd';x.fillRect(98,42,1,10);x.fillRect(99,43,6,6)}
 if(b.rack){x.fillStyle='#6a4a2a';x.fillRect(70,46,1,8);x.fillRect(80,46,1,8);x.fillRect(70,46,11,1);x.fillStyle='#c0c0d0';x.fillRect(72,47,2,3);x.fillRect(76,47,2,3)}
 if(b.ctrap){x.fillStyle='#7a5a2a';x.fillRect(118,62,6,4)}
 if(b.fire){x.fillStyle='#5a3a1a';x.fillRect(42,58,10,2);if(b.lit){const fl=f%3;x.fillStyle='#ff5a1a';x.fillRect(44,53-fl,6,5+fl);x.fillStyle='#ffd24a';x.fillRect(46,55-fl,2,3);
  if(ph!=='d'){x.globalAlpha=.18;x.fillStyle='#ffb04a';x.beginPath();x.arc(47,57,16,0,7);x.fill();x.globalAlpha=1}}}
 // คน
 const ppl=[['#f0c090','#2a4a8a']].concat((g.cp||[]).map((c,i)=>[['#c08a5a','#e0b080','#f0c8a0'][i%3],['#8a2a2a','#2a8a5a','#8a6a2a','#5a2a8a'][i%4]]));
 ppl.forEach((p,i)=>{const px=54+i*9,py=58+(i%2);x.fillStyle=p[1];x.fillRect(px,py,3,5);x.fillStyle=p[0];x.fillRect(px,py-3,3,3)});
 if(rain){x.fillStyle=st?'#a0b8d0':'#c8e0f8';for(let i=0;i<40;i++){const rx=(i*23+f*7)%160,ry=(i*11+f*9)%72;x.fillRect(rx,ry,1,3)}}
 if(st&&f%17===0){x.fillStyle='#ffffffaa';x.fillRect(0,0,160,72)}
 if(g.st&&g.st.m<25){x.globalAlpha=.12;x.fillStyle='#a040ff';x.fillRect(0,0,160,72);x.globalAlpha=1}
 x.restore()}
function scLoop(){clearTimeout(scT);scT=setTimeout(()=>requestAnimationFrame(()=>{const cv=$$('isCv');if(!cv||!$$('isS'))return;if(!document.hidden&&!document.body.classList.contains('mRM')){scF++;drawScene(cv,scF)}scLoop()}),140)}

// ---------------------------------------------------------------- กลางคืน
const NIGHT={
 fire:{ic:'🔥',n:'เฝ้ากองไฟ',s:'ใจ + · เรือกลางคืนอาจเห็น',ok:()=>G.b.lit,f:()=>{add('m',4);add('e',-3);if(G.inv.wood>0)inv('wood',-1);
  if(ch(.06+(pkOn('lucky')?.03:0))){G.f.etxt='ตีสามมีไฟไดหมึกสว่างวาบกลางทะเล เรือประมงเห็นกองไฟของคุณแล้วแล่นเข้ามา ไต้ก๋งตะโกนถามว่า "ติดเกาะเหรอ!"';return finish('rescue')}
  done(pk(['นั่งเติมฟืนจนดึก ฟังเสียงไฟปะทุกับเสียงคลื่นสลับกัน (ใจ +4)','ไฟสว่างทั้งคืน ไม่มีเรือผ่านมาสักลำ แต่อุ่นดี (ใจ +4)']))}},
 crab:{ic:'🦀',n:'ส่องไฟหาปู',s:'อิ่ม + · มืดอาจสะดุด',ok:()=>true,f:()=>{const lite=G.b.torch||has('torch');add('e',-6);
  if(!lite&&!pkOn('night')&&ch(.22)){add('e',-10);return done('สะดุดรากไม้ล้มในความมืด เข่าแตก (แรง −16)','b')}
  const n=(known('mangrove')?2:1)+(lite?1:0);eat('f',7*n);done(`${lite?'คบไฟส่องเห็นปูลมวิ่งเป็นฝูง':'ย่องตามเสียงกุกกักในความมืด'} จับได้ ${n} ตัว${known('mangrove')?' (ป่าโกงกางปูชุม)':''} (อิ่ม +${7*n})`,'g')}},
 talk:{ic:'💬',n:'นั่งคุยกับเพื่อน',s:'ความไว้ใจ + · อาจรู้ความลับ',ok:()=>G.cp.length>0,f:()=>{const L=G.cp.slice().sort((a,b)=>(a.tr|0)-(b.tr|0));A.talk(pk(L.slice(0,2)).k)}},
 craft:{ic:'🔨',n:'สานของข้างกองไฟ',s:'สร้าง/เก็บวัสดุ',ok:()=>G.b.fire||G.b.torch,f:()=>{const L=Object.keys(BU).filter(canB);
  const o=L.sort(()=>rr()-.5).slice(0,3).map(b=>O(`${BU[b].ic} ${BU[b].n}`,()=>build(b),0,BU[b].d));
  o.push(O('🍃 สานใบจากเก็บไว้',()=>{const n=gath('leaf',2);add('e',-3);done(`สานใบจากได้ ${n} ตับ`,'g')},0,'ใบจาก +2'));
  ev('🔨 ข้างกองไฟ','แสงไฟพอให้เห็นมือตัวเอง คืนนี้ทำอะไรดี',o)}},
 follow:{ic:'👣',n:'แอบตามคนที่เดินหายไป',s:'อาจได้รู้อะไรบางอย่าง',ok:()=>G.f.sneak&&!G.f.sneakD,f:()=>{G.f.sneakD=1;sneak()}},
 stars:{ic:'✨',n:'นอนดูดาว',s:'ใจ + · รู้อากาศพรุ่งนี้',ok:()=>!['rain','storm','cloud'].includes(G.wx[G.day-1]),f:()=>{add('m',7);const nx=G.wx[G.day]||'calm';G.fcOk[G.day]=true;
  done(`นอนบนทรายมองทางช้างเผือกพาดฟ้า${cpH('ton')||cpH('lung')?` ${cpN(cpH('ton')?'ton':'lung')}ชี้ดาวบอกทิศ`:''} · ดูจากฟ้าแล้ว พรุ่งนี้${WX[nx].ic} ${WX[nx].n} แน่นอน (ใจ +7)`,'g')}},
 sleep:{ic:'😴',n:'นอนเร็ว',s:'แรง +6',ok:()=>true,f:()=>{add('e',6);if(has('repel'))add('e',2);done(pk(['หลับเป็นตาย ไม่ฝันอะไรเลย (แรง +6)','ตื่นมาหนึ่งครั้งเพราะปูเดินข้ามหน้า แล้วก็หลับต่อ (แรง +6)']))}}};
X.nightKeys=()=>Object.keys(NIGHT).filter(k=>{try{return NIGHT[k].ok()}catch(e){return false}});
X.nightHtml=()=>{const K=X.nightKeys();return`<div class="nt"><h4>🌙 คืนนี้ทำอะไรดี</h4><div class="acts">${K.map(k=>`<button class="ab${k==='sleep'?' sl':''}" data-a="nt" data-v="${k}">${NIGHT[k].ic} ${NIGHT[k].n}<small>${NIGHT[k].s}</small></button>`).join('')}</div></div>`};
X.night=k=>{if(!NIGHT[k])k='sleep';G.nd=1;G.rd=null;try{NIGHT[k].f()}catch(e){console.error('isle night',e);done('')}if(!G.ev&&!G.end&&!G.rd)done('')};
function sneak(){const w=G.f.sneak;G.f.sneak=0;
 if(w==='fah'){const c=cpG('fah');if(c){c.tr+=1;G.f.fahS=1}return ev('👣 เงาเล็กๆ ในความมืด','คุณตามไปจนถึงโขดหิน น้องฟ้านั่งกอดเข่าร้องไห้คนเดียว ในมือคือกระดาษพับที่เปียกจนหมึกเลอะ',[O('🤗 เข้าไปนั่งข้างๆ เงียบๆ',()=>{const c=cpG('fah');if(c)c.tr+=2;add('m',6);done('น้องฟ้าซบไหล่คุณแล้วร้องจนหลับ กระดาษนั้นคือจดหมายถึงแม่ที่เขียนไม่จบ','g')}),O('🚶 ถอยกลับเงียบๆ',()=>done('คุณถอยกลับมานอน แต่ไม่หลับจนเช้า'))])}
 if(w==='lung')return ev('👣 ลุงเชยเดินไปไหน','ลุงเชยเดินเลียบหาดไปทางอ่าวด้านหลังเกาะ หยุดที่โขดหินแล้วคุ้ยทรายดูอะไรบางอย่าง ก่อนกลบไว้เหมือนเดิม',[O('🫣 รอให้ลุงไปแล้วไปขุดดู',()=>{G.f.lungSaw=1;done('ใต้ทรายมีผ้าใบห่อเครื่องยนต์เรือเก่าไว้ ลุงซ่อนมันไว้ทำไม?','n')}),O('🙋 เดินออกไปทักลุงตรงๆ',()=>{const c=cpG('lung');if(c)c.tr+=1;done('ลุงสะดุ้ง แล้วหัวเราะแห้งๆ "ลุงเดินละเมอ" ก่อนพาคุณกลับแคมป์')})])
 if(w==='thief')return thiefReveal();
 if(w==='vill')return ev('👣 แสงไฟในหมู่บ้าน','คุณย่องตามแสงตะเกียงไปถึงหมู่บ้านร้าง บ้านทุกหลังมีไฟสว่าง เสียงผู้หญิงแก่ๆ เรียกชื่อคุณ… ชื่อเล่นที่มีแต่ยายเท่านั้นที่เรียก',[O('🚪 เดินเข้าไปหาเสียง',()=>{G.f.vl=(G.f.vl|0)+2;add('m',-8);done('ไปถึงบ้านก็ไม่มีใคร มีแต่ข้าวต้มอุ่นๆ หนึ่งชาม กับรูปคุณวันรับปริญญาที่ยังไม่เคยถ่าย (ใจ −8)','n')}),O('🏃 วิ่งกลับแคมป์',()=>{add('m',-4);done('คุณวิ่งจนหอบ หันกลับไปไฟทุกดวงดับพร้อมกัน','b')})])
 done('ตามไปได้ครึ่งทางก็คลาดกัน')}

// ---------------------------------------------------------------- ความสัมพันธ์ / เส้นเรื่องเพื่อน
// ARC[k] = ขั้น {tr:ความไว้ใจที่ต้องมี, f} · ต้น/มายด์/เก่ง ใช้ความลับเดิมใน isle.js ก่อน แล้วต่อด้วยขั้นท้ายนี้
const SMALL={jay:['เจสอนผูกเงื่อนตะกรุดเบ็ดจากคลิปของตัวเอง','เจเล่าว่าเคยโดนชาวเน็ตด่าเพราะจุดไฟด้วยน้ำมันในคลิป'],doc:['หมอเบียร์สอนวิธีดูว่าใครขาดน้ำจากเล็บ','หมอเบียร์หัวเราะครั้งแรกตอนเก่งเล่ามุกห้องน้ำ'],
 fah:['น้องฟ้าเล่าว่าอยากเป็นนักชีววิทยาทางทะเล','น้องฟ้าถามว่าที่บ้านคุณมีหมาไหม'],lung:['ลุงเชยเล่าว่าเกาะนี้ชาวเลเรียก "เกาะไม่มีเงา"','ลุงเชยสอนดูดาวลูกไก่บอกฤดูมรสุม'],pp:['ปอนด์กับแพรวเถียงกันว่าใครกรนดังกว่า','แพรวเล่าเรื่องงานแต่งที่ "จะจัด" แต่รายละเอียดเปลี่ยนทุกครั้งที่เล่า']};
const ARC={
 jay:[{tr:1,f:()=>ev('🎥 กล้องที่ไม่เคยปิด','คุณสังเกตว่ากล้องแอคชันที่หน้าอกเจไฟแดงติดตลอด แม้ตอนทุกคนหลับ "ฟุตเทจแบบนี้หาไม่ได้แล้วนะ" เขาพูดยิ้มๆ',[O('😅 ขำๆ ถ่ายไปเถอะ',()=>{add('m',3);done('เจขอบคุณ แล้วหันกล้องมาถ่ายหน้าคุณตอนกินหอยดิบ')}),O('🙅 ขอให้ปิดตอนกลางคืน',()=>{const c=cpG('jay');if(c)c.tr--;done('เจปิดกล้องแบบไม่เต็มใจ','b')})])},
  {tr:2,f:()=>{G.f.jayB=1;return ev('📡 ไฟกะพริบในเป้','กลางดึกคุณเห็นแสงสีเขียวกะพริบในเป้ของเจ ข้างในคือเครื่องส่งข้อความดาวเทียม… แบตเต็ม',[O('🗣️ ถามเจตรงๆ ตอนนี้เลย',()=>jayTalk()),O('🤫 เก็บเป็นความลับไว้ก่อน',()=>{G.f.jayK=1;done('คุณแกล้งหลับ แต่ในหัวมีแต่คำถามว่าทำไม','n')})])}},
  {tr:3,f:()=>jayTalk()}],
 doc:[{tr:1,f:()=>ev('🩺 มือที่ไม่สั่น','หมอเบียร์เย็บแผลให้เก่งด้วยเข็มเบ็ดกับเอ็นตกปลา มือนิ่งราวกับอยู่ในห้องผ่าตัด แต่พอเสร็จเขาเดินไปอาเจียนหลังพุ่มไม้',[O('🤝 ไปนั่งเป็นเพื่อน',()=>{const c=cpG('doc');if(c)c.tr++;add('m',4);done('หมอบอกแค่ว่า "เลือดทำให้นึกถึงบางอย่าง"')}),O('👍 ชมว่าเก่งมาก',()=>done('หมอยิ้มเจื่อนๆ'))])},
  {tr:2,f:()=>ev('🌙 ฝันร้าย','หมอเบียร์สะดุ้งตื่นกลางดึกตะโกนว่า "ผมขอโทษ! ผมเหนื่อยมาก!" ก่อนจะเงียบไป',[O('💬 ปลุกแล้วถามว่าฝันอะไร',()=>{const c=cpG('doc');if(c)c.tr++;done('"เด็กคนนั้น…" หมอพูดได้แค่นั้นแล้วร้องไห้','n')}),O('🫥 ทำเป็นไม่ได้ยิน',()=>done('เช้ามาหมอทำเหมือนไม่มีอะไรเกิดขึ้น'))])},
  {tr:3,f:()=>ev('🩺 ความลับของหมอ','"ผมเข้าเวรติดกัน 36 ชั่วโมง แล้วสั่งยาผิดขนาด เด็กคนหนึ่งเกือบตาย ผมหนีขึ้นเรือก่อนวันขึ้นศาล" หมอมองทะเล "บนเกาะนี้ผมช่วยคนได้ ข้างนอกผมคือคนผิด"',
   [O('💪 กลับไปสู้คดีด้วยกัน คนดีอย่างหมอต้องได้รักษาคนต่อ',()=>{G.f.docGo=1;add('m',10);done('หมอเงียบไปนาน แล้วพยักหน้า "ถ้ารอด… ผมจะไปขึ้นศาล"','g')}),O('🏝️ อยู่ที่นี่ก็ได้ ไม่มีใครตัดสินหมอ',()=>{const c=cpG('doc');if(c)c.tr++;done('หมอยิ้มเศร้าๆ "ขอบคุณที่ไม่ตัดสินผม"')})])}],
 fah:[{tr:1,f:()=>{G.f.sneak='thief';return ev('🍖 อาหารหายตอนกลางคืน','ปลาย่างที่เก็บไว้ในใบตองหายไปครึ่งหนึ่ง มีรอยเท้าเล็กๆ บนทราย',[O('👣 คืนนี้จะแอบตามดู',()=>done('คุณตั้งใจว่าคืนนี้จะไม่หลับ (เลือก 👣 แอบตาม ตอนกลางคืน)','n')),O('🤷 ช่างเถอะ',()=>{G.f.sneak=0;add('f',-6);done('อาหารหายต่ออีกคืน','b')})])}},
  {tr:2,f:()=>{G.f.sneak='fah';return ev('📝 กระดาษพับในกระเป๋า','น้องฟ้าเผลอทำกระดาษพับหล่นจากกระเป๋า หัวกระดาษเขียนว่า "ถึงแม่"',[O('📮 เก็บคืนให้ ไม่อ่าน',()=>{const c=cpG('fah');if(c)c.tr++;done('น้องฟ้ารับไปแล้วพูดเบาๆ ว่าขอบคุณ คืนนั้นเธอเดินหายไปทางโขดหิน (👣 แอบตามได้)')}),O('👀 แอบอ่านนิดเดียว',()=>{done('"หนูไม่ได้หนีเพราะเกลียดแม่ หนูแค่สอบไม่ติดอีกแล้ว" — คุณพับคืนเหมือนเดิม','n')})])}},
  {tr:4,f:()=>ev('🏠 น้องฟ้าขอร้อง','"พี่… ถ้าเรารอด พี่ไปส่งหนูถึงบ้านได้ไหม หนูกลัวกลับไปคนเดียว"',[O('🤙 สัญญา จะไปส่งถึงหน้าประตู',()=>{G.f.fahL=1;add('m',12);done('น้องฟ้าเกี่ยวก้อยคุณแน่น "สัญญาแล้วนะ"','g')}),O('😶 ขอคิดดูก่อน',()=>done('น้องฟ้าพยักหน้า แต่ตาดูผิดหวัง'))])}],
 lung:[{tr:1,f:()=>ev('👴🏽 ลุงรู้ทางเกินไป','ลุงเชยเดินนำไปหาลำธารได้โดยไม่ต้องมองทาง "ลุงเคยมาหลบลมแถวนี้" เขาว่า แต่ตอนเล่า ตาไม่สบตาใคร',[O('🤔 เคยมาตอนไหนครับ',()=>{G.f.sneak='lung';done('"นานแล้ว" ลุงตอบสั้นๆ คืนนั้นลุงหายไปจากแคมป์ (👣 แอบตามได้)')}),O('🙏 ขอบคุณที่นำทาง',()=>{const c=cpG('lung');if(c)c.tr++;reveal('stream');done('ลุงพาไปถึงลำธาร (เปิดแผนที่ลำธาร)','g')})])},
  {tr:3,f:()=>ev('⚓ ลุงเล่าความจริง','"ยี่สิบปีก่อน ลุงพาลูกชายออกเรือแล้วพายุเข้า ติดเกาะนี้อยู่สิบวัน ลูกลุงไม่รอด" ลุงมองทะเล "ลุงกลับมาทุกปี วันนี้ลุงตั้งใจให้เรือล่ม"',[O('🫂 กอดลุงไว้',()=>{const c=cpG('lung');if(c)c.tr+=2;add('m',8);done('ลุงร้องไห้เหมือนเด็ก "ลุงไม่ได้ตั้งใจลากพวกเรามาด้วย"','g')}),O('😠 ลุงทำให้ทุกคนเกือบตาย!',()=>{const c=cpG('lung');if(c)c.tr-=2;add('m',-6);done('ลุงก้มหน้า ไม่เถียงสักคำ','b')})])},
  {tr:5,f:()=>{if((G.f.lungN|0)<3||!G.f.lungSaw)return ev('⚓ ลุงลังเล','ลุงเชยนั่งมองอ่าวด้านหลังเกาะทั้งเย็น ราวกับมีอะไรอยากพูดแต่พูดไม่ออก',[O('💬 ไม่เป็นไรครับลุง',()=>done(`ลุงตบไหล่คุณ "ไว้วันหลัง" ${(G.f.lungN|0)<3?'(เหมือนลุงยังไม่ไว้ใจพอ… หรือยังไม่ถึงเวลา)':'(ลุงซ่อนอะไรไว้ที่อ่าวหลังเกาะหรือเปล่า)'}`)) ]);
   return ev('⚓ เครื่องยนต์ใต้ทราย','"ลุงเห็นแล้วว่าเอ็งไปขุดเจอ" ลุงยิ้ม "ลุงซ่อนเครื่องเรือไว้ตั้งแต่ปีที่แล้ว เผื่อวันไหนลุงเปลี่ยนใจอยากกลับ… วันนี้ลุงเปลี่ยนใจแล้ว"',[O('🛥️ ช่วยลุงประกอบเรือกลับบ้าน',()=>{G.f.etxt='ลุงเชยกับคุณประกอบเครื่องยนต์เข้ากับซากเรือหางยาวที่ซ่อนในป่าโกงกาง เครื่องติดในครั้งที่สาม ลุงถือหางเสือพาทุกคนกลับฝั่งก่อนตะวันตก แล้วพูดว่า "ปีหน้าลุงไม่มาแล้ว"';finish('lung')})])}}],
 pp:[{tr:1,f:()=>ev('👫🏻 คู่รักที่ไม่จับมือ','ปอนด์กับแพรวนั่งห่างกันเสมอ ตอนพายุเข้าทั้งคู่ต่างคนต่างกอดตัวเอง แพรวเผลอเรียกปอนด์ว่า "แก"',[O('🙂 ไม่ใช่เรื่องของเรา',()=>done('คุณปล่อยไป')),O('😏 แซวว่า "ฮันนีมูนแบบนี้เหรอ"',()=>{const c=cpG('pp');if(c)c.tr++;done('ทั้งคู่หัวเราะเสียงแหลมพร้อมกัน แล้วเปลี่ยนเรื่องทันที')})])},
  {tr:3,f:()=>ev('👫🏻 ความจริงของสองคน','"พวกเราไม่ใช่แฟนกัน" ปอนด์พูดขึ้นกลางวงข้าว "แพรวเป็นเพื่อนสนิท ที่บ้านผมจัดหาคู่ให้ แพรวเลยยอมแกล้งเป็นแฟน… ผมชอบผู้ชาย"',[O('🤝 ขอบคุณที่เล่าให้ฟังนะ',()=>{const c=cpG('pp');if(c)c.tr+=2;add('m',8);G.f.ppOk=1;done('แพรวยิ้มกว้างที่สุดตั้งแต่ติดเกาะ "เห็นมะ บอกแล้วว่าโลกไม่แตก"','g')}),O('😐 แล้วโกหกพวกเราทำไม',()=>{const c=cpG('pp');if(c)c.tr--;done('ปอนด์ก้มหน้า "ขอโทษ"','b')})])}]};
function jayTalk(){return ev('📡 เครื่องส่งของเจ','"ใช่ มันใช้ได้ตั้งแต่วันแรก" เจยอมรับ "ผมแค่คิดว่า… อีกสามวัน คลิปนี้จะใหญ่ที่สุดในชีวิตผม แล้วค่อยกดขอความช่วยเหลือ"',[
 O('📡 กดส่งเดี๋ยวนี้! ทุกคนจะตายกันหมดแล้ว',()=>{G.f.resc=1;G.f.rescAt=G.day+1;G.f.jayX=1;const c=cpG('jay');if(c)c.tr-=1;done('เจกดส่งพิกัดทั้งน้ำตา ข้อความตอบกลับมาว่า "รับทราบ ทีมกู้ภัยออกแล้ว"','g')}),
 O('🎬 งั้นช่วยกันทำคลิปให้ดีที่สุด แล้วค่อยส่ง',()=>{G.f.jayV=1;G.f.resc=1;G.f.rescAt=G.day+3;const c=cpG('jay');if(c)c.tr+=2;done('ทุกคนช่วยเจถ่ายคลิปสอนเอาตัวรอดจริงจัง สามวันต่อมาเขากดปุ่มส่ง','n')})])}
X.talk=c=>{const k=c.k,L=ARC[k];
 if(!L){// ต้น/มายด์/เก่ง: ความลับเดิมก่อน แล้วค่อยต่อ
  if(!c.s)return false;c.tr++;add('m',8);
  if(c.tr>=4&&!c.x){c.x=1;const fin={ton:()=>ev('🧔🏽 พี่ต้นกับเรือที่หายไป','"เรือลำนั้นพี่ผ่อนยังไม่หมด" พี่ต้นหัวเราะ "ถ้ากลับไปได้ พี่จะพาเมียไปเที่ยวทะเลที่ไม่ต้องทำงานบ้าง" เขาสอนคุณดูทิศคลื่นจนมืด',[O('🌊 จดจำทุกอย่าง',()=>{G.f.tonSk=1;done('คุณอ่านคลื่นเป็นแล้ว · ล่องแพมีโอกาสรอดมากขึ้น','g')})]),
   mind:()=>ev('👩🏻 คลิปที่ไม่ได้โพสต์','มายด์เปิดคลิปให้ดู ไม่ใช่คลิปสวยๆ แต่เป็นคลิปที่ทุกคนร้องไห้ หัวเราะ ทะเลาะกัน "ถ้ารอด เราจะโพสต์อันนี้แหละ ของจริง"',[O('🎥 โพสต์เลย',()=>{G.f.clip=1;add('m',10);done('มายด์ยิ้มทั้งน้ำตา (ใจ +10)','g')})]),
   keng:()=>ev('🧑🏻 เก่งเปลี่ยนไป','เก่งที่เคยแอบซ่อนน้ำ กลายเป็นคนแรกที่ตื่นไปตักน้ำให้ทุกคนทุกเช้า "เกาะนี้สอนผมเยอะ"',[O('👊 ชนกำปั้น',()=>{add('m',8);done('ทุกคนหัวเราะ (ใจ +8)','g')})])};
   fin[k]&&fin[k]();return true}
  done(pk(['คุยกันจนไฟใกล้มอด','นั่งเงียบๆ ด้วยกันก็สบายใจ'])+' (ใจ +8)');return true}
 c.tr=(c.tr|0)+1;add('m',7);const st=L[c.a|0];
 if(st&&c.tr>=st.tr){c.a=(c.a|0)+1;st.f();return true}
 done(pk(SMALL[k]||['คุยกันจนดึก'])+' (ใจ +7)');return true};

// ---------------------------------------------------------------- โหวต + แพนั่งได้กี่คน
X.vote=kind=>{if(!G.cp.length||G.f.voted===G.day)return null;G.f.voted=G.day;
 return cont=>{const w=G.wx[G.day-1],good=['calm','hot'].includes(w);
  const V=G.cp.map(c=>{let y=(c.tr|0)>=1?ch(.8):ch(.5);if(c.k==='ton'||c.k==='lung')y=good;return{c,y}});
  const yes=V.filter(v=>v.y).length+1,no=V.length-V.filter(v=>v.y).length;
  const tx=`ทุกคนยกมือโหวตว่าจะออกเรือวันนี้ไหม: คุณ ✅ · `+V.map(v=>`${cpN(v.c.k)} ${v.y?'✅':'❌'}`).join(' · ')+(G.cp.length>=2&&!G.f.raftBig?' · แต่แพลำนี้นั่งได้แค่ 2 คน…':'');
  const o=[];
  if(G.cp.length>=2&&!G.f.raftBig){
   if((G.inv.wood|0)>=6)o.push(O('🪵 ขยายแพให้ทุกคนไปได้ (ไม้ −6)',()=>{inv('wood',-6);G.f.raftBig=1;add('e',-10);done('ทุกคนช่วยกันต่อแพจนมืด พรุ่งนี้ค่อยว่ากัน','g')}));
   o.push(O('⏳ ยังไม่ไปวันนี้',()=>{add('m',-2);done('ทุกคนเงียบ แพยังจอดอยู่บนหาด')}));
   G.cp.forEach(c=>o.push(O(`🫱 ให้${cpN(c.k)}อยู่รอบนเกาะ`,()=>{G.cp=G.cp.filter(x=>x!==c);G.f.leftK=c.k;add('m',-14);G.cp.forEach(x=>x.tr--);log(`🫱 ${cpN(c.k)}ยืนส่งบนหาด "ไปตามคนมาช่วยนะ"`,'b');cont()},0,'ความไว้ใจทุกคน −1')))}
  else{
   if(yes>no)o.push(O('🛶 ไปตามเสียงส่วนใหญ่',cont));
   else{o.push(O('🙌 ฟังเสียงส่วนใหญ่ รอก่อน',()=>{G.cp.forEach(c=>c.tr++);done('ทุกคนโล่งใจ ความไว้ใจเพิ่มขึ้น','g')}));o.push(O('😤 ไม่สน ไปวันนี้',()=>{V.filter(v=>!v.y).forEach(v=>v.c.tr-=2);cont()},0,'คนที่ค้านไม่พอใจ'))}}
  ev('🗳️ โหวต',tx,o)}};

// ---------------------------------------------------------------- เหตุการณ์เพิ่ม
const ONCE=1;
function cpSick(){const c=pk(G.cp);G.f.sickD=G.day;ev(`🤒 ${cpN(c.k)}ป่วยหนัก`,`${cpN(c.k)}ตัวร้อนจัด ปากซีด เพ้อเรียกชื่อคนที่บ้าน ถ้าไม่ได้น้ำกับยาคงไม่รอดอีกสองคืน`,[
 ...(has('kit')?[O('🩹 ใช้ชุดปฐมพยาบาล',()=>{G.inv.kit=0;c.tr+=2;done(`ยาลดไข้ในชุดปฐมพยาบาลได้ผล ${cpN(c.k)}ไข้ลดตอนเช้ามืด`,'g')})]:[]),
 ...(cpH('doc')&&c.k!=='doc'?[O('🧑🏻‍⚕️ ให้หมอเบียร์ดูแล',()=>{add('w',-8);c.tr+=1;done('หมอเบียร์เช็ดตัวทั้งคืน ใช้สมุนไพรที่รู้จัก ไข้ลดลงแล้ว','g')})]:[]),
 ...(has('herb')?[O('🌱 ต้มสมุนไพรให้กิน',()=>{inv('herb',-1);c.tr+=1;done('ขมจนหน้าเบ้ แต่ไข้ลดลงจริงๆ','g')})]:[]),
 O('💧 แบ่งน้ำให้ เฝ้าทั้งคืน',()=>{add('w',-16);add('e',-8);if(ch(.7)){c.tr+=2;done(`คุณเฝ้า${cpN(c.k)}ทั้งคืน เช้ามาไข้ลดแล้ว (น้ำ −16)`,'g')}else loseCp(c)}),
 O('😞 ทำอะไรไม่ได้แล้ว',()=>{if(ch(.5)){c.tr-=1;done(`${cpN(c.k)}รอดมาได้เองอย่างปาฏิหาริย์ แต่มองคุณไม่เหมือนเดิม`,'b')}else loseCp(c)})])}
function loseCp(c){G.cp=G.cp.filter(x=>x!==c);G.f.lost.push(c.k);add('m',-25);vb([80,60,80]);done(`🕯️ ${DEATH[c.k]||cpN(c.k)+'จากไปอย่างสงบ'} (ใจ −25)`,'b')}
function thiefReveal(){const c=cpG('fah')||pk(G.cp);if(!c)return done('ตามไปแต่ไม่เจอใคร');
 if(c.k==='fah')return ev('👣 ขโมยตัวเล็ก','คนที่แอบกินปลาคือน้องฟ้า เธอกินไปร้องไห้ไป "หนูหิวมาสามวันแล้วตอนอยู่บนเรือ หนูไม่กล้าบอก"',[O('🍖 แบ่งส่วนของตัวเองให้',()=>{add('f',-10);c.tr+=2;done('คุณยื่นปลาของตัวเองให้ น้องฟ้ากินช้าๆ แล้วยิ้มครั้งแรก (อิ่ม −10)','g')}),O('🗣️ บอกทุกคนให้รู้',()=>{c.tr-=2;done('น้องฟ้าโดนดุ แล้วเงียบไปทั้งวัน','b')})]);
 c.tr-=1;done(`คนที่แอบกินอาหารคือ${cpN(c.k)} คุณยังไม่ได้พูดอะไร แต่จำไว้แล้ว`,'b')}
const EVX=[
 // ⑦ ทางเลือกหนัก
 {id:'lastb',once:ONCE,w:()=>G.st.w<26&&G.cp.length?14:0,f:()=>ev('🧴 น้ำขวดสุดท้าย','เหลือน้ำครึ่งขวดสุดท้ายของแคมป์ ทุกคนมองขวดนั้นแล้วมองหน้ากัน',[
  O('🥤 ดื่มเอง ฉันต้องมีแรงหาน้ำให้ทุกคน',()=>{add('w',24);G.cp.forEach(c=>c.tr--);done('คุณดื่มจนหมด ไม่มีใครพูดอะไร แต่ทุกคนจำได้ (น้ำ +24 · ความไว้ใจทุกคน −1)','b')}),
  O('➗ แบ่งเท่ากันคนละอึก',()=>{add('w',8);G.cp.forEach(c=>c.tr++);done('คนละอึกเล็กๆ ไม่พอสักคน แต่ทุกคนยิ้มให้กัน (น้ำ +8 · ไว้ใจ +1)','g')}),
  O('🫴 ยกให้คนที่อ่อนแอที่สุด',()=>{const c=G.cp.slice().sort((a,b)=>(a.tr|0)-(b.tr|0))[0];c.tr+=3;add('m',10);done(`คุณยื่นขวดให้${cpN(c.k)} เขามองคุณนานก่อนดื่ม (ใจ +10)`,'g')})])},
 {id:'carry',once:ONCE,w:()=>G.cp.length&&G.day>7?6:0,f:()=>{const c=pk(G.cp);ev(`🦵 ${cpN(c.k)}ข้อเท้าหัก`,`${cpN(c.k)}ตกจากโขดหินตอนหาหอย ข้อเท้าบวมเป่ง เดินไม่ได้ และพายุกำลังมา`,[
  O('🏋️ แบกกลับแคมป์',()=>{add('e',-22);c.tr+=2;done(`แบก${cpN(c.k)}กลับแคมป์จนขาสั่น (แรง −22 · ไว้ใจ +2)`,'g')}),
  ...(has('kit')||cpH('doc')?[O(cpH('doc')?'🧑🏻‍⚕️ ให้หมอดามขา':'🩹 ดามด้วยชุดปฐมพยาบาล',()=>{if(!cpH('doc'))G.inv.kit=0;c.tr+=1;done('ดามขาด้วยไม้กับผ้า เดินกะเผลกกลับได้เอง','g')})]:[]),
  O('🏃 ทิ้งไว้ก่อน ค่อยกลับมารับ',()=>{c.tr-=3;if(ch(.35))loseCp(c);else done(`กลับมาตอนเช้า ${cpN(c.k)}ยังนั่งอยู่ที่เดิม ตัวเปียกโชก ไม่พูดกับคุณเลย (ไว้ใจ −3)`,'b')})])}},
 {id:'split',w:()=>G.f.splitQ&&cpG(G.f.splitQ)?99:0,f:()=>{const c=cpG(G.f.splitQ);G.f.splitQ=0;ev(`🚶 ${cpN(c.k)}ขอแยกทาง`,`"ฉันไม่ไว้ใจนายแล้ว" ${cpN(c.k)}หอบของส่วนตัวเดินไปตั้งแคมป์อีกฝั่งของเกาะ`,[
  O('🙏 ขอโทษ ขอให้อยู่ต่อ',()=>{if(ch(.5)){c.tr=0;add('m',4);done(`${cpN(c.k)}ยอมวางเป้ลง "ครั้งสุดท้ายนะ"`,'g')}else{G.cp=G.cp.filter(x=>x!==c);G.f.splitK=c.k;add('m',-12);done(`${cpN(c.k)}เดินจากไปโดยไม่หันกลับ (ใจ −12)`,'b')}}),
  O('👋 ไปเถอะ',()=>{G.cp=G.cp.filter(x=>x!==c);G.f.splitK=c.k;add('m',-8);if(G.b.raft&&ch(.4)){G.b.raft=0;done(`ตอนเช้าแพหายไปจากหาด… ${cpN(c.k)}เอาไปแล้ว (ใจ −8)`,'b')}else done(`${cpN(c.k)}ไปตั้งแคมป์อีกฝั่ง บางคืนยังเห็นไฟของเขาไกลๆ`,'b')})])}},
 {id:'sick',w:()=>G.cp.length&&G.day>4&&(G.day-(G.f.sickD|0))>7&&(G.st.w<35||G.st.f<35)?9:G.cp.length&&G.day>9&&(G.day-(G.f.sickD|0))>9?2:0,f:cpSick},
 // ⑤ เหตุการณ์ทะเลไทย
 {id:'burma',once:ONCE,w:()=>G.day>3&&!G.f.resc?5:0,f:()=>ev('🚢 เรือประมงต่างชาติ','เรือประมงลำใหญ่ธงสีแดงแล่นผ่านห่างฝั่งไม่ถึงกิโล คนบนดาดฟ้ามองมาทางคุณ แต่เรือไม่ชะลอเลย',[
  O('🙌 โบกมือ ตะโกนสุดเสียง',()=>{if(ch(.12+(pkOn('lucky')?.06:0))){G.f.etxt='เรือประมงต่างชาติวนกลับมา คนบนเรือพูดไทยไม่ได้แต่ยื่นน้ำกับข้าวเหนียวให้ แล้วพาทุกคนไปส่งด่านตรวจประมง';return finish('rescue')}add('e',-4);done('เรือแล่นผ่านไป แต่มีคนโยนถุงพลาสติกลงทะเล คลื่นพามาเกยหาด… ข้างในมีข้าวเหนียวกับปลาทอด (อิ่ม +15)','g');eat('f',15)}),
  O('🤚 ทำท่าขอความช่วยเหลือแบบสากล',()=>{add('m',-4);done('คนบนเรือโบกมือตอบแบบงงๆ แล้วหันไปทำงานต่อ','b')})])},
 {id:'moken',once:ONCE,w:()=>G.day>5?4:0,f:()=>ev('🛶 เรือก่าบาง','เรือไม้ลำเล็กหัวโค้งงอนพายเลียบเกาะ คนบนเรือผิวคล้ำแดด เด็กผู้ชายหัวเราะชี้มาที่คุณ — ชาวมอแกน',[
  O('🤲 ทักทายด้วยท่าทาง ยื่นของให้',()=>{G.f.moken=1;add('m',10);G.f.mokSk=1;done('ผู้เฒ่ามอแกนขึ้นฝั่งมาดู สอนวิธีงมหอยโดยไม่ต้องใช้หน้ากาก แล้วพายจากไป "จะกลับมาตอนน้ำขึ้นใหญ่" (ดำน้ำ/ตกปลาเก่งขึ้น)','g')}),
  O('🫣 แอบดูอยู่หลังต้นไม้',()=>done('เรือพายผ่านไปช้าๆ เสียงร้องเพลงภาษาที่คุณไม่รู้จักลอยมาตามลม'))])},
 {id:'moken2',once:ONCE,w:()=>G.f.moken&&G.day>12?30:0,f:()=>ev('🛶 มอแกนกลับมา','เรือก่าบางสามลำมาจอดหน้าเกาะตามที่สัญญา ผู้เฒ่ายื่นไม้พายให้คุณ แล้วชี้ไปทางทะเลกว้าง',[
  O('🛶 ไปกับพวกเขา',()=>{G.f.etxt='คุณใช้ชีวิตกับชาวมอแกนกลางทะเลหนึ่งฤดูมรสุม เรียนดำน้ำโดยไม่ต้องหายใจนานจนเด็กๆ อิจฉา ก่อนพวกเขาพาไปส่งท่าเรือคุระบุรี คุณไม่เคยมองทะเลแบบเดิมอีกเลย';finish('moken')}),
  O('🙏 ขอให้ช่วยไปบอกคนบนฝั่ง',()=>{G.f.resc=1;G.f.rescAt=G.day+2;done('ผู้เฒ่าพยักหน้า เรือพายออกไปทางฝั่ง','g')})])},
 {id:'shrine',w:()=>known('shrine')&&!G.f.shr?10:0,f:()=>{G.f.shr=1;ev('⛩️ ศาลพ่อปู่หน้าเกาะ','ในศาลมีขนมเปี๊ยะแห้งกับน้ำแดงสามขวดที่ยังไม่เปิด คงมีชาวประมงมาไหว้เมื่อไม่นาน',[
  O('🙏 จุดธูปจากก้านไม้ ขอพรให้รอด',()=>{add('m',12);G.f.blest=1;done('ลมพัดเย็นวูบขึ้นมาทันที คุณรู้สึกเหมือนมีใครพยักหน้า (ใจ +12)','g')}),
  O('🥤 ขออนุญาตแล้วเอาน้ำแดงมากิน',()=>{add('w',18);eat('f',10);G.f.curse=ch(.5)?1:0;done('หวานจนแสบคอ (น้ำ +18 อิ่ม +10) … คืนนั้นคุณฝันว่ามีชายแก่ยืนมองอยู่ปลายเท้า')}),
  O('🧹 ทำความสะอาดศาล',()=>{add('e',-8);add('m',8);G.f.blest=1;const i=G.map.findIndex(x=>x.t==='spring'&&!x.k);if(i>=0){G.map[i].k=1;done('คืนนั้นฝันว่ามีชายแก่ชี้ไปที่พุ่มเตย ตื่นมาเดินไปดู… เจอบ่อน้ำจืด! (เปิดแผนที่ ⛲)','g')}else done('ศาลสะอาดเอี่ยม ใจคุณก็โล่งขึ้น (ใจ +8)','g')})])}},
 {id:'pkg',once:ONCE,w:()=>G.day>4?4:0,f:()=>ev('📦 ห่อพลาสติกเกยหาด','ห่อพลาสติกสีดำพันเทปแน่นหนาขนาดเท่ากระเป๋าเป้ ลอยมาติดหาด ข้างในเป็นผงสีขาว…',[
  O('🕳️ ฝังทิ้งลึกๆ',()=>{add('e',-6);done('คุณขุดหลุมฝังให้ลึกที่สุด แล้วพยายามลืมมันไป')}),
  O('🎒 เก็บไว้เป็นหลักฐาน',()=>{G.f.pkg=1;done('คุณซ่อนห่อนั้นไว้ในโพรงไม้ ใจเต้นแรงทั้งคืน','n')}),
  O('🌊 โยนกลับทะเล',()=>done('คลื่นพามันหายไป หวังว่าไม่มีใครเจอ'))])},
 {id:'pkgm',once:ONCE,w:()=>G.f.pkg&&G.day>8?22:0,f:()=>ev('🔦 คนตามหาของ','เรือเร็วสีดำจอดหน้าหาด ชายสองคนเดินเตะทรายหาอะไรบางอย่าง คนหนึ่งเห็นกองไฟของคุณแล้วตะโกน "เฮ้ย เห็นห่อดำๆ ไหม"',[
  O('🙅 ไม่เห็นอะไรเลยครับ',()=>{add('m',-10);done('พวกเขามองคุณนาน แล้วขึ้นเรือไป… แต่ทิ้งน้ำไว้หนึ่งแกลลอน "ไม่เคยเจอกันนะ" (ใจ −10 น้ำ +25)','b');add('w',25)}),
  O('📦 คืนของให้ แลกกับพาออกจากเกาะ',()=>{if(ch(.5)){G.f.etxt='ชายสองคนรับห่อไป แล้วยอมให้ขึ้นเรือ ทิ้งคุณไว้ที่ท่าเรือร้างตอนตีสาม "ลืมหน้ากูซะ"';return finish('sride')}add('e',-30);add('m',-20);done('พวกเขาเอาห่อไปแล้วผลักคุณล้มลงทราย เรือแล่นออกไปทิ้งไว้แต่ฝุ่นทราย (แรง −30)','b')}),
  ...(G.ph>5||has('radio')?[O('📞 แอบส่งพิกัดแจ้งตำรวจ',()=>{if(ch(.6)){G.f.etxt='ข้อความถึงตำรวจน้ำได้ผล เรือตรวจการณ์ล้อมเรือเร็วไว้ได้ก่อนออกจากอ่าว ห่อในโพรงไม้คือหลักฐานชิ้นสำคัญ ข่าวขึ้นหน้าหนึ่งทุกฉบับ';return finish('hsmug')}add('e',-20);done('สัญญาณหลุดกลางคัน พวกเขาได้ยินเสียงมือถือ วิ่งไล่คุณเข้าป่าจนมืด (แรง −20)','b')})]:[])])},
 {id:'divet',once:ONCE,w:()=>G.day>3&&!G.f.resc?4:0,f:()=>ev('🤿 เรือทัวร์ดำน้ำ','เรือทัวร์ลำใหญ่จอดดำน้ำห่างไปราวสองกิโล นักท่องเที่ยวเสื้อชูชีพสีส้มลอยเป็นจุดๆ ไม่มีใครมองมาทางนี้',[
  O('🏊 ว่ายไปหา',()=>{add('e',-24);if(ch(.25+(pkOn('swim')?.15:0))){G.f.etxt='คุณว่ายจนแขนไม่มีแรง ไกด์ดำน้ำเห็นเข้าพอดี ลากขึ้นเรือ นักท่องเที่ยวทั้งลำปรบมือ แล้วเรือก็แล่นกลับมารับทุกคนบนเกาะ';return finish('rescue')}done('ว่ายไปได้ครึ่งทาง เรือก็ออกตัว ต้องว่ายกลับเกือบไม่รอด (แรง −24)','b')}),
  ...(has('mirror')?[O('🪞 สะท้อนแดดด้วยกระจก',()=>{if(ch(.4)){G.f.etxt='แสงกระจกวาบเข้าตากัปตันเรือทัวร์ เรือวกเข้ามาหา นักท่องเที่ยวถ่ายรูปพวกคุณกันใหญ่';return finish('rescue')}done('เรือไม่เห็นแสง แล่นออกไปช้าๆ','b')})]:[]),
  O('😶 ปล่อยไป',()=>done('มองเรือจนลับตา'))])},
 {id:'drone',once:ONCE,w:()=>G.day>4?4:0,f:()=>ev('🛸 โดรนรีวิวเกาะ','เสียงหึ่งๆ บนฟ้า โดรนตัวเล็กบินวนถ่ายวิวเกาะ คงเป็นของยูทูบเบอร์สายท่องเที่ยวบนเรือที่ไหนสักแห่ง',[
  O('✍️ เขียน HELP ตัวใหญ่บนทราย',()=>{add('e',-12);if(ch(.3)){G.f.resc=1;G.f.rescAt=G.day+2;done('โดรนบินวนต่ำลงมาถ่ายตัวหนังสือ แล้วบินกลับไปอย่างรวดเร็ว!','g')}else done('โดรนบินผ่านไปก่อนเขียนเสร็จ','b')}),
  O('🪨 ปาหินใส่!',()=>{if(ch(.35)){G.ph=Math.min(100,(G.ph|0)+25);done('โดนเต็มๆ! โดรนร่วงลงทะเลตื้น แกะแบตมาต่อชาร์จมือถือได้ (แบต +25%)','g')}else done('ไม่โดนสักก้อน โดรนบินหนีไป')}),
  O('👋 โบกมือ',()=>done('ได้ออกคลิปท่องเที่ยวของใครสักคนแน่นอน'))])},
 {id:'squid',once:ONCE,w:()=>G.day>3&&G.tide==='high'?5:0,f:()=>ev('✨ ทะเลเรืองแสง','คืนเดือนมืด คลื่นที่ซัดเข้าหาดเรืองแสงสีฟ้า ปลาหมึกตัวเล็กๆ ว่ายเข้าหาแสงเป็นฝูง',[
  O('🦑 ช้อนปลาหมึก',()=>{eat('f',18);done('ช้อนได้ครึ่งกะลา ย่างไฟหอมฉุย (อิ่ม +18)','g')}),O('🙏 นั่งดูเฉยๆ',()=>{add('m',16);done('ทุกคนนั่งดูทะเลเรืองแสงเงียบๆ จนดึก (ใจ +16)','g')})])},
 {id:'sandb',w:()=>G.tide==='low'&&known('beach')&&!G.f.sandD?7:0,f:()=>{G.f.sandD=1;ev('🏝️ น้ำลงต่ำสุด','น้ำลงจนสันทรายโผล่ เชื่อมไปเกาะเล็กๆ ข้างๆ มีกล่องอะไรสีส้มติดอยู่ที่โขดหิน',[
  O('🏃 เดินข้ามไปดู ก่อนน้ำขึ้น',()=>{add('e',-10);const g=pk(['kit','rope','lighter','knife','torch']);G.inv[g]=(G.inv[g]|0)+1;if(ch(.3)){add('e',-12);done(`กล่องชูชีพเก่า ได้ ${IT[g][0]} ${IT[g][1]} แต่ขากลับน้ำขึ้นเร็ว ต้องว่ายลุยกลับ (แรง −22)`,'b')}else done(`กล่องชูชีพเก่า ข้างในมี ${IT[g][0]} ${IT[g][1]}!`,'g')}),
  O('⏳ ไม่เสี่ยง',()=>done('น้ำขึ้นกลบสันทรายตอนบ่าย'))])}},
 {id:'mush',once:ONCE,w:()=>G.day>2&&G.st.f<60?6:0,f:()=>ev('🍄 เห็ดสีแดงสด','ใต้ขอนไม้ผุมีดอกเห็ดสีแดงสดขึ้นเป็นกลุ่ม หอมกลิ่นดิน ท้องร้องเสียงดัง',[
  ...(pkOn('mush')?[O('🧠 จำได้ว่าแบบนี้กินไม่ได้',()=>{add('m',3);done('รอบก่อนคุณจำบทเรียนมาแล้ว เดินผ่านไปอย่างมั่นใจ','g')})]:[]),
  O('🍳 ย่างกิน',()=>{if(ch(.5)){add('e',-26);add('m',-22);done('ไม่ถึงชั่วโมงก็อาเจียนหนัก เห็นต้นไม้เต้นระบำทั้งคืน (แรง −26 ใจ −22)','b')}else{eat('f',14);done('รสชาติดีเกินคาด ไม่มีอาการอะไร โชคดีไป (อิ่ม +14)','g')}}),
  O('🙅 ไม่เสี่ยง',()=>done('เดินผ่านไป ท้องยังร้องอยู่'))])},
 {id:'mosq',once:ONCE,w:()=>(G.f.mosq||(known('mangrove')&&G.day>5))&&!has('repel')?7:0,f:()=>ev('🦟 ไข้หลังโดนยุงกัด','หลังนอนใกล้ป่าโกงกางหลายคืน ตัวคุณขึ้นผื่นแดง ปวดหัวจนลืมตาไม่ขึ้น',[
  ...(cpH('doc')?[O('🧑🏻‍⚕️ ให้หมอเบียร์ดู',()=>{add('e',-6);done('หมอบอกว่าอาจเป็นไข้เลือดออก ให้กินน้ำเยอะๆ แล้วพักทั้งวัน','g')})]:[]),
  O('😴 นอนพักทั้งวัน',()=>{add('e',-18);add('w',-10);done('ไข้ขึ้นๆ ลงๆ สามวัน (แรง −18 น้ำ −10)','b')}),
  ...(has('herb')?[O('🌱 ต้มสมุนไพร',()=>{inv('herb',-1);add('e',-6);done('ฟ้าทะลายโจรขมจนตาเหลือก แต่ไข้ลดเร็ว','g')})]:[])])},
 {id:'herb',once:ONCE,w:()=>G.day>2?5:0,f:()=>ev('🌱 สมุนไพรในป่า','คุณจำใบหยักๆ นี่ได้จากที่ยายเคยต้มให้กินตอนเป็นหวัด — ฟ้าทะลายโจร ข้างๆ มีขมิ้นชันขึ้นอยู่ด้วย',[
  O('🌿 เก็บไปเยอะๆ',()=>{inv('herb',2);add('e',-4);done('ได้สมุนไพรมามัดใหญ่ (สมุนไพร +2) ใช้รักษาไข้ได้','g')}),O('🍃 เคี้ยวสดๆ เลย',()=>{add('e',8);done('ขมจนน้ำตาไหล แต่หัวโล่งขึ้น (แรง +8)')})])},
 {id:'snake',once:ONCE,w:()=>G.day>3&&G.b.shel?5:0,f:()=>ev('🐍 งูเขียวในเพิง','ตื่นมาเจองูเขียวหางไหม้ขดอยู่บนใบไม้ที่มุงหลังคา ห่างจากหน้าคุณไม่ถึงศอก',[
  O('🪵 เอาไม้เขี่ยออกไปช้าๆ',()=>{if(ch(.8)){add('m',4);done('งูเลื้อยหายเข้าพุ่มไม้ไป ใจเต้นแรงไปทั้งเช้า','g')}else{add('e',-24);done('มันฉกข้อมือ! บวมเป่งทั้งแขน (แรง −24)','b')}}),
  O('🏃 กระโดดหนีออกจากเพิง',()=>{add('e',-4);add('m',-4);done('ล้มหน้าคว่ำในทราย งูยังนอนอยู่ที่เดิมตอนกลับมา')})])},
 {id:'eagle',once:ONCE,w:()=>G.b.lit&&G.day>4?4:0,f:()=>ev('🦅 เหยี่ยวแดงโฉบ','เหยี่ยวแดงบินโฉบลงมาคาบปลาย่างจากกองไฟไปทั้งตัว',[
  O('🪨 ปาหินไล่',()=>{done('ไม่โดน มันเกาะต้นไม้กินโชว์คุณ')}),O('😂 หัวเราะ',()=>{add('m',8);done('ทุกคนหัวเราะจนท้องแข็ง ปลาหายแต่ได้เรื่องเล่า (ใจ +8)','g')})])},
 {id:'rainbow',once:ONCE,w:()=>G.wx[G.day-2]==='rain'&&G.wx[G.day-1]!=='rain'?8:0,f:()=>ev('🌈 รุ้งคู่','หลังฝนหยุด รุ้งสองเส้นพาดข้ามทะเลจากเกาะไปถึงขอบฟ้า',[
  O('📸 ทำท่าถ่ายรูป',()=>{add('m',12);done('ไม่มีกล้อง แต่ทุกคนยกนิ้วทำกรอบรูปพร้อมกัน (ใจ +12)','g')}),O('🙏 อธิษฐาน',()=>{add('m',10);done('ขอให้ได้กลับบ้าน (ใจ +10)','g')})])},
 {id:'phone',once:ONCE,w:()=>G.ph>8&&G.day>3?5:0,f:()=>ev('📱 มือถือสั่นเอง','มือถือที่ปิดไว้สั่นขึ้นมาเอง ข้อความเก่าที่ค้างอยู่ถูกส่งเข้ามาตอนสัญญาณแวบเดียว: "ถึงยังลูก แม่ทำแกงส้มไว้รอ"',[
  O('😭 อ่านซ้ำไปซ้ำมา',()=>{add('m',14);done('คุณกอดมือถือไว้จนหลับ ต้องกลับไปกินแกงส้มให้ได้ (ใจ +14)','g')}),O('📤 รีบพิมพ์ตอบ',()=>{G.ph=Math.max(0,G.ph-6);if(ch(.25)){G.f.resc=1;G.f.rescAt=G.day+2;done('ข้อความ "ติดเกาะ ส่งพิกัดแนบ" ✓ ส่งถึง!','g')}else done('ส่งไม่ออก ขึ้นเครื่องหมายตกใจสีแดง (แบต −6%)','b')})])},
 {id:'bag',once:ONCE,w:()=>G.day>2?5:0,f:()=>ev('🧳 กระเป๋าเดินทางลอยน้ำ','กระเป๋าเดินทางสีชมพูลอยมาเกยหาด ล็อกรหัสพังไปแล้ว',[
  O('🔓 เปิดดู',()=>{const r=pk(['snack','cloth','sun','pb']);if(r==='snack'){eat('f',20);done('ขนมปังกรอบกับมาม่าสามซอง! (อิ่ม +20)','g')}else if(r==='cloth'){add('m',10);done('เสื้อผ้าแห้งๆ ได้เปลี่ยนชุดครั้งแรกในรอบหลายวัน (ใจ +10)','g')}else if(r==='sun'){G.b.hat=1;done('ครีมกันแดดกับหมวกปีกกว้าง! (ได้ 👒 หมวก)','g')}else{G.ph=Math.min(100,(G.ph|0)+30);done('พาวเวอร์แบงก์ยังมีไฟ! (แบตมือถือ +30%)','g')}}),
  O('🛟 ใช้เป็นทุ่นลอย',()=>{inv('wood',2);done('แกะโครงกระเป๋ามาทำทุ่นกับไม้ (ไม้ +2)')})])},
 {id:'clam',once:ONCE,w:()=>known('rock')||known('beach')?5:0,f:()=>ev('🐚 หอยมือเสือยักษ์','ในแนวปะการังตื้นๆ มีหอยมือเสือขนาดเท่ากะละมัง เปลือกอ้าโชว์เนื้อสีน้ำเงินม่วง',[
  O('🍽️ แงะมากิน',()=>{eat('f',26);add('m',-6);done('อิ่มมาก แต่รู้สึกผิดแปลกๆ หอยตัวนี้อาจอายุมากกว่าคุณ (อิ่ม +26 ใจ −6)')}),O('🙏 ปล่อยไว้',()=>{add('m',8);done('คุณดำลงไปดูใกล้ๆ แล้วปล่อยมันไว้ (ใจ +8)','g')})])},
 {id:'wave',once:ONCE,w:()=>G.wx[G.day]==='storm'?6:0,f:()=>ev('🌊 คลื่นผิดปกติ','น้ำทะเลถอยออกไปไกลผิดปกติ ปลาดิ้นอยู่บนทราย ลุงบนเรือที่บ้านเคยเล่าว่าแบบนี้ต้องวิ่งขึ้นที่สูง',[
  O('⛰️ ขนของขึ้นที่สูงทันที',()=>{add('e',-12);G.f.tied=1;done('คุณขนทุกอย่างขึ้นเนิน ตกบ่ายคลื่นใหญ่ซัดถึงแคมป์เดิม แต่ของไม่หายสักชิ้น','g')}),
  O('🐟 เก็บปลาที่ดิ้นอยู่ก่อน',()=>{eat('f',20);if(ch(.6)){inv('wood',-Math.ceil((G.inv.wood|0)/2));G.b.lit=0;done('ได้ปลาเยอะ แต่คลื่นซัดกองไม้กับกองไฟหายไปครึ่งหนึ่ง','b')}else done('ได้ปลาเพียบ คลื่นมาไม่แรงอย่างที่กลัว (อิ่ม +20)','g')})])},
 {id:'doll',once:ONCE,w:()=>has('doll')&&G.day>4?14:0,f:()=>ev('🧸 ตุ๊กตาของลูก','ตุ๊กตาหมีเก่าๆ ที่ลูกยัดใส่กระเป๋าให้ก่อนออกจากบ้าน "ให้น้องหมีไปเป็นเพื่อนนะ" เปียกน้ำทะเลจนขนจับเป็นก้อน',[
  O('🗣️ คุยกับตุ๊กตาเหมือนคุยกับลูก',()=>{add('m',18);done('คุณเล่าทุกอย่างให้น้องหมีฟัง เหมือนลูกนั่งฟังอยู่ (ใจ +18) · ต้องกลับไปให้ได้','g')}),
  ...(cpH('fah')?[O('👧🏻 ให้น้องฟ้ายืมกอดตอนนอน',()=>{const c=cpG('fah');c.tr+=2;add('m',8);done('น้องฟ้ากอดน้องหมีหลับสนิทเป็นคืนแรก','g')})]:[])])},
 {id:'bats',once:ONCE,w:()=>known('cave')&&!known('spring')?8:0,f:()=>ev('🦇 ค้างคาวยามเย็น','ตอนพลบค่ำค้างคาวนับพันบินออกจากถ้ำเป็นสาย ทุกตัวบินไปทางเดียวกัน',[
  O('👣 ตามไปดู',()=>{const i=G.map.findIndex(x=>x.t==='spring');if(i>=0){G.map[i].k=1;done('มันบินลงกินน้ำที่บ่อเล็กๆ กลางป่า — บ่อน้ำจืด! (เปิดแผนที่ ⛲)','g')}else done('ตามไปจนมืดก็ไม่เจออะไร')}),O('🍳 เอามาย่างกิน',()=>{eat('f',10);add('m',-6);done('รสชาติเหมือนไก่ที่ไม่ใช่ไก่ (อิ่ม +10 ใจ −6)')})])},
 {id:'hermit',once:ONCE,w:()=>G.day>2?4:0,f:()=>ev('🐚 ขบวนปูเสฉวน','ปูเสฉวนนับพันตัวเดินขบวนข้ามหาด บางตัวใช้ฝาขวดน้ำปลาเป็นบ้าน',[
  O('🏠 ช่วยหาเปลือกหอยให้ตัวที่ใช้ฝาขวด',()=>{add('m',10);done('มันยอมย้ายบ้าน คุณรู้สึกดีอย่างประหลาด (ใจ +10)','g')}),O('🍳 จับย่าง',()=>{eat('f',8);done('เนื้อน้อยนิด แต่ก็ยังดี (อิ่ม +8)')})])},
 {id:'cooler',once:ONCE,w:()=>G.day>5?4:0,f:()=>ev('🧊 ลังโฟมลอยน้ำ','ลังโฟมสีขาวลอยมาเกยหาด ฝาปิดแน่นด้วยเทป',[
  O('📦 เปิด',()=>{eat('f',22);add('w',22);add('m',8);done('ปลาทูแช่น้ำแข็งที่ละลายแล้ว กับน้ำเปล่าสองขวดและเบียร์หนึ่งกระป๋อง! (อิ่ม +22 น้ำ +22 ใจ +8)','g')})])},
 {id:'thunder',once:ONCE,w:()=>!G.b.fire&&G.wx[G.day-1]==='storm'?20:0,f:()=>ev('⚡ ฟ้าผ่าต้นไม้','ฟ้าผ่าลงต้นสนทะเลริมหาด ไฟลุกเปรี๊ยะๆ ทั้งที่ฝนยังตก',[
  O('🔥 รีบไปต่อไฟมาไว้ที่แคมป์',()=>{if((G.inv.wood|0)>=2){inv('wood',-2);G.b.fire=1;G.b.lit=1;done('วิ่งฝ่าฝนเอากิ่งไม้ไปจุดต่อ แล้วประคองกลับมาจนถึงแคมป์ — ได้กองไฟโดยไม่ต้องปั่นไม้! (ไม้ −2)','g')}else{add('e',-8);done('ไม่มีไม้แห้งพอจะต่อไฟ ได้แต่ยืนมองไฟดับไปกับฝน','b')}}),O('🙈 อยู่ห่างๆ',()=>done('ต้นไม้ไหม้จนเหลือแต่ตอดำ'))])},
 {id:'tnet',once:ONCE,w:()=>G.day>3?4:0,f:()=>ev('🐢 เต่าติดอวน','เต่ากระตัวหนึ่งติดอวนผีลอยมาเกยหาด ครีบหน้าโดนเอ็นรัดจนเป็นแผล',[
  O('✂️ ช่วยแกะอวน',()=>{add('e',-6);add('m',14);inv('rope',1);done('แกะอยู่ครึ่งชั่วโมง เต่าคลานลงทะเลไปช้าๆ ได้เอ็นจากอวนมาทำเชือก (ใจ +14 เชือก +1)','g')}),O('🍳 กินเนื้อเต่า',()=>{eat('f',35);add('m',-14);G.f.ateT=1;done('อิ่มที่สุดในรอบหลายวัน แต่คืนนั้นไม่มีใครคุยกับคุณ (อิ่ม +35 ใจ −14)','b');G.cp.forEach(c=>c.tr--)})])},
 {id:'whale',once:ONCE,w:()=>G.day>6?3:0,f:()=>ev('🐋 ฉลามวาฬ','เงาดำใหญ่กว่ารถบัสว่ายช้าๆ ใต้ผิวน้ำตรงแนวปะการัง จุดขาวเต็มหลัง — ฉลามวาฬ',[
  O('🏊 ว่ายลงไปดูใกล้ๆ',()=>{add('e',-8);add('m',22);done('มันว่ายผ่านคุณไปช้าๆ ตาเล็กนิดเดียวมองมา ช่วงเวลาที่ดีที่สุดในชีวิต (ใจ +22)','g')}),O('👀 ดูจากบนหาด',()=>{add('m',10);done('สวยจนลืมหายใจ (ใจ +10)','g')})])},
 {id:'oldmap',once:ONCE,w:()=>G.day>4&&frontier().size>2?4:0,f:()=>ev('🗺️ แผนที่ในขวดเก่า','ขวดแก้วสีเขียวเก่ามาก ข้างในเป็นแผนที่วาดมือของเกาะนี้ มีเครื่องหมายกากบาทสองจุด',[
  O('🔍 เทียบกับที่รู้จัก',()=>{const fr=[...frontier()];for(let i=0;i<2&&fr.length;i++){const j=fr.splice(Math.floor(rr()*fr.length),1)[0];G.map[j].k=1}add('m',6);done('แผนที่เก่าแต่แม่นยำ เปิดได้อีกสองจุดบนแผนที่','g')})])},
 {id:'cut',once:ONCE,w:()=>G.day>3?5:0,f:()=>ev('🩸 เหยียบหอยนางรม','เปลือกหอยนางรมคมเหมือนมีดโกน บาดฝ่าเท้าเป็นแผลยาว',[
  ...(has('kit')?[O('🩹 ล้างแผลด้วยชุดปฐมพยาบาล',()=>{G.inv.kit=0;done('แผลสะอาดดี ไม่น่าติดเชื้อ','g')})]:[]),
  O('🌊 ล้างน้ำทะเล',()=>{if(ch(.4)){add('e',-20);done('สองวันต่อมาแผลบวมแดงมีหนอง ไข้ขึ้น (แรง −20)','b')}else{add('e',-6);done('แสบแต่ไม่เป็นอะไร (แรง −6)')}}),
  ...(has('herb')?[O('🌱 พอกขมิ้น',()=>{inv('herb',-1);done('ขมิ้นพอกแผลได้ผล','g')})]:[])])},
 {id:'school',once:ONCE,w:()=>G.day>2?5:0,f:()=>ev('🐟 ฝูงปลากระตักเข้าฝั่ง','น้ำตรงหาดเป็นสีเงินวาววับ ปลาตัวเล็กนับหมื่นว่ายเข้ามาหนีปลาใหญ่',[
  O('👕 ถอดเสื้อช้อน',()=>{const n=3;eat('f',18);if(G.b.rack)inv('fishd',2);done(`ช้อนได้ทีละกำมือ ทุกคนกินจนอิ่ม${G.b.rack?' แล้วตากเก็บไว้อีก (ปลาแห้ง +2)':''} (อิ่ม +18)`,'g')})])},
 {id:'art',once:ONCE,w:()=>G.st.m<55&&G.day>5?5:0,f:()=>ev('🎨 ศิลปะจากขยะ','หาดเต็มไปด้วยรองเท้าแตะข้างเดียว ขวด และฝาพลาสติกหลากสี',[
  O('🎨 ทำโมบายแขวนหน้าเพิง',()=>{add('m',14);done('โมบายฝาขวดส่งเสียงกรุ๊งกริ๊งตามลม ทุกคนชอบ (ใจ +14)','g')}),O('🧹 เก็บขยะกองเป็นป้าย SOS',()=>{if(!G.b.sos){G.b.sos=1;add('e',-10);done('เรียงขยะเป็นตัว SOS สีสันสะดุดตา (ได้ 🆘)','g')}else{add('m',6);done('ทำป้ายใหญ่ขึ้นอีก (ใจ +6)')}})])},
 {id:'mat',w:()=>{const near=Object.keys(BU).some(b=>!G.b[b]&&(!BU[b].req||G.b[BU[b].req])&&Object.entries(BU[b].need).some(([i,n])=>(G.inv[i]|0)<n));return near?10:0},f:()=>ev('🧰 หาวัสดุ','อยากสร้างอะไรดีๆ ต้องมีของ วันนี้จะไปหาอะไร',[
  O('🌳 เข้าป่าหาไม้กับเถาวัลย์',()=>{add('e',-12);const a=gath('wood',2),b=gath('vine',1);done(`ได้ไม้ ${a} ท่อน เถาวัลย์ ${b} เส้น`,'g')},G.st.e<10),
  O('🏖️ เดินหาหินตามหาด',()=>{add('e',-8);const a=gath('stone',2);if(ch(.3))inv('bottle',1);done(`ได้หินแบนๆ ${a} ก้อน`,'g')}),
  O('🍃 ตัดใบจาก',()=>{add('e',-6);const a=gath('leaf',3);done(`ได้ใบจาก ${a} ตับ`,'g')})])},
 {id:'coco',w:()=>known('palm')&&G.st.w<70?9:0,f:()=>ev('🌴 มะพร้าวอ่อนบนยอด','มะพร้าวอ่อนทะลายใหญ่ห้อยอยู่บนยอดสูงลิบ ลมทะเลพัดแรงเป็นพักๆ',[
  O('🧗 ปีนขึ้นไปเก็บ',()=>mg('coco',s=>{if(s<.3){add('e',-10);add('w',6);return done('ลื่นลงมาแขนถลอก ได้ลูกเดียวที่หล่นตามลงมา (แรง −10 น้ำ +6)','b')}add('w',Math.round(12+26*s));eat('f',Math.round(4+12*s));add('e',-6);done(`บิดมะพร้าวอ่อนลงมา น้ำหวานเย็นชื่นใจ (น้ำ +${Math.round(12+26*s)})`,'g')})),
  ...(cpH('fah')?[O('👧🏻 ให้น้องฟ้าปีน (ปีนเก่ง)',()=>{add('w',28);eat('f',12);const c=cpG('fah');c.tr++;done('น้องฟ้าขึ้นไปเหมือนกระรอก โยนลงมาห้าลูก ยิ้มภูมิใจ (น้ำ +28)','g')})]:[]),
  O('🥥 เก็บลูกที่หล่นพอ',()=>{add('w',8);eat('f',6);done('ลูกแก่ที่หล่นอยู่ก็ยังดี (น้ำ +8)')})])},
 {id:'reef',w:()=>(known('rock')||known('beach'))&&(has('mask')||pkOn('swim')||G.f.mokSk)&&G.st.f<70?8:0,f:()=>ev('🤿 แนวปะการัง','น้ำใสจนเห็นกุ้งมังกรซ่อนตามซอกปะการัง ลึกลงไปมีปลาหมึกยักษ์หลบอยู่',[
  O('🤿 ดำลงไปงม',()=>mg('dive',s=>{if(!s){add('e',-14);return done('หน้ามืดใต้น้ำ ตะเกียกตะกายขึ้นมาได้มือเปล่า (แรง −14)','b')}if(s>=1)G.f.dive4=1;eat('f',Math.round(10+36*s));add('e',-6);done(`งมขึ้นมาได้ของ ${Math.round(s*4)} อย่าง (อิ่ม +${Math.round(10+36*s)})`,'g')})),
  O('🐚 เก็บหอยตามน้ำตื้นพอ',()=>{eat('f',8);done('ได้หอยกำมือหนึ่ง (อิ่ม +8)')})])},
 {id:'spr',w:()=>known('spring')&&G.st.w<55?16:0,f:()=>ev('⛲ คอแห้ง','คอแห้งจนกลืนน้ำลายไม่ลง แต่ตอนนี้คุณรู้แล้วว่าน้ำสะอาดอยู่ที่ไหน',[
  O('⛲ ไปตักน้ำบ่อลับ',()=>{add('e',-6);add('w',36);done('ดื่มจนพุงกาง ตักใส่ขวดกลับมาด้วย (น้ำ +36)','g')}),...A.waterOpts().slice(0,1)])},
 {id:'nest2',w:()=>known('nest')&&G.st.f<50&&!G.f.nestD?9:0,f:()=>{G.f.nestD=G.day;ev('🪺 ผารังนก','ไข่นกนางนวลเต็มซอกผา แต่ลมแรงจนตัวโยก',[
  O('🧗 ปีนเก็บไข่',()=>{add('e',-10);if(ch(.75)){eat('f',22);done('ได้ไข่มาเต็มเสื้อ (อิ่ม +22)','g')}else{add('e',-12);done('มือหลุด! ร่วงลงมาโชคดีที่ตกน้ำ (แรง −22)','b')}}),O('🙅 วันหลัง',()=>done('ลมแรงเกินไป'))])}},
 {id:'mang',w:()=>known('mangrove')&&(G.st.f<55||(G.inv.vine|0)<2)?8:0,f:()=>ev('🌿 ป่าโกงกางตอนน้ำ'+(G.tide==='low'?'ลง':'ขึ้น'),G.tide==='low'?'น้ำลงจนเห็นรากโกงกาง หอยแครงกับปูแสมเต็มโคลน':'น้ำขึ้นท่วมรากโกงกาง ปลาตีนกระโดดไปมาบนกิ่ง',[
  O(G.tide==='low'?'🦀 ลุยโคลนหาหอยปู':'🎣 ตกปลาตามราก',()=>{add('e',-8);eat('f',G.tide==='low'?20:14);done(G.tide==='low'?'ได้หอยแครงกับปูเต็มกะลา (อิ่ม +20)':'ได้ปลากะพงตัวเล็กมาสองตัว (อิ่ม +14)','g')}),
  O('🌿 ดึงเถาวัลย์',()=>{add('e',-6);const n=gath('vine',2);done(`ได้เถาวัลย์ ${n} เส้น`,'g')})])},
 // ⑨ ความลับ: บังเกอร์
 {id:'echo',once:ONCE,w:()=>G.sec==='lab'&&known('cave')&&!known('bunker')?14:0,f:()=>ev('🗣️ เสียงสะท้อน','ตะโกนในถ้ำแล้วเสียงสะท้อนกลับมา… ช้ากว่าที่ควร ราวกับมีห้องโล่งใหญ่อยู่ใต้ดินลึกลงไป',[
  O('🧭 ตามลมเย็นที่พัดออกจากซอกหิน',()=>{reveal('bunker');done('ซอกหินพาไปโผล่หลังเนินดิน ที่นั่นมีประตูเหล็ก! (เปิดแผนที่ 🚪)','n')}),O('🫣 ไม่ยุ่ง',()=>done('คุณรีบเดินออกจากถ้ำ'))])},
 {id:'labd',w:()=>G.sec==='lab'&&known('bunker')&&!G.f.labIn?18:0,f:()=>ev('🚪 ล้อหมุนสนิมเขรอะ','ประตูเหล็กหนาเท่าฝ่ามือ ล้อหมุนกลางประตูติดสนิม ข้างๆ มีแผ่นป้ายภาษาอังกฤษเลือนๆ "RESTRICTED — 1971"',[
  O('💪 ทุ่มแรงหมุนล้อ',()=>{add('e',-18);if(ch(G.cp.length?.7:.45)){G.f.labIn=1;eat('f',30);inv('kit',1);G.inv.radio=1;done('ล้อขยับทีละนิด แล้วประตูก็เปิดออกพร้อมลมเย็นอับ ข้างในคือห้องเสบียงทหาร! อาหารกระป๋อง ชุดปฐมพยาบาล วิทยุสนาม (อิ่ม +30)','g')}else done('หมุนจนมือพอง ล้อไม่ขยับ (แรง −18)','b')},G.st.e<20),
  O('🛢️ เอาน้ำมันมะพร้าวหยอดก่อนค่อยหมุน',()=>{add('e',-10);if(known('palm')&&ch(.85)){G.f.labIn=1;eat('f',30);inv('kit',1);G.inv.radio=1;done('น้ำมันซึมเข้าสนิม ล้อหมุนลื่นจนน่าตกใจ ประตูเปิด — ห้องเสบียงทหารเก่า! (อิ่ม +30)','g')}else done('ยังไม่ขยับ ต้องรอให้น้ำมันซึม','n')},!known('palm'),known('palm')?'':'ต้องรู้จักดงมะพร้าว')])},
 {id:'labx',once:ONCE,w:()=>G.f.labIn&&G.day>=8?16:0,f:()=>ev('⚡ เครื่องปั่นไฟใต้ดิน','ลึกเข้าไปในบังเกอร์มีเครื่องปั่นไฟดีเซลกับแผงวิทยุใหญ่เท่าตู้เย็น ถังน้ำมันยังเหลือครึ่ง',[
  O('🔧 ลองติดเครื่อง',()=>{add('e',-14);if(ch(.6)){G.f.etxt='เครื่องปั่นไฟสำลักควันดำ แล้วไฟทั้งบังเกอร์ก็สว่าง เครื่องส่งสัญญาณขอความช่วยเหลือที่ตั้งโปรแกรมไว้ตั้งแต่ปี 1971 เริ่มทำงานเอง สองวันต่อมาเฮลิคอปเตอร์ทหารเรือลงจอดหน้าบังเกอร์ นักประวัติศาสตร์ตามมาอีกเป็นขบวน';return finish('hlab')}add('e',-10);done('เครื่องติดสามวินาทีแล้วดับ มีกลิ่นไหม้ (แรง −24)','b')}),
  O('📻 ถอดวิทยุไปใช้บนหน้าผาแทน',()=>{G.inv.radio=1;done('วิทยุสนามหนักอึ้ง แต่ยังมีแบต (ได้ 📻)','g')})])},
 // ⑨ เกาะเวลาเพี้ยน
 {id:'tw1',once:ONCE,w:()=>G.sec==='time'&&G.day>3?14:0,f:()=>{G.f.tw=(G.f.tw|0)+1;ev('⌚ นาฬิกาหยุด','นาฬิกาข้อมือทุกเรือนหยุดเดินตอนตีสามสิบเจ็ดนาทีพร้อมกัน และคืนนี้พระจันทร์เต็มดวง… เหมือนเมื่อคืน และคืนก่อนหน้า',[O('😨 นับวันด้วยการขีดต้นไม้',()=>{add('m',-6);done('คุณขีดเส้นบนเปลือกไม้ทุกเช้า แต่เช้าวันรุ่งขึ้นรอยขีดหายไปหนึ่งเส้น','n')})])}},
 {id:'tw2',once:ONCE,w:()=>G.sec==='time'&&(G.f.tw|0)>=1&&G.day>7?14:0,f:()=>{G.f.tw=(G.f.tw|0)+1;ev('📰 หนังสือพิมพ์ใหม่เอี่ยม','หนังสือพิมพ์ลอยมาเกยหาด กระดาษยังกรอบ หมึกยังไม่เลือน หัวข่าว "มนุษย์เหยียบดวงจันทร์" ลงวันที่ 21 กรกฎาคม 2512',[O('🗞️ เก็บไว้',()=>{add('m',-4);done('คุณพับเก็บใส่กระเป๋า มือสั่นนิดๆ','n')})])}},
 {id:'tw3',once:ONCE,w:()=>G.sec==='time'&&(G.f.tw|0)>=2&&G.day>=13?30:0,f:()=>ev('⛵ เรือประมงไม้ลำเก่า','เรือประมงไม้ทาสีฟ้าสดแล่นเข้าอ่าว ชาวประมงใส่เสื้อคอกลมกางเกงขาก๊วย เปิดวิทยุทรานซิสเตอร์เสียงเพลงสุนทราภรณ์ "อ้าว ติดเกาะเหรอ ขึ้นมาๆ"',[
  O('⛵ ขึ้นเรือ',()=>{G.f.etxt='เรือพาคุณขึ้นฝั่งที่ตลาดสดปากน้ำ ป้ายโฆษณาเป็นภาพวาดมือ รถเมล์ยังเป็นรถไม้ ผู้คนจ้องเสื้อของคุณ… ปี 2512 คุณยังไม่เกิดด้วยซ้ำ แต่พ่อกับแม่คุณยังเป็นเด็กอยู่ที่ไหนสักแห่งในเมืองนี้';finish('time')}),
  O('🙅 ไม่ขึ้น… มีอะไรบางอย่างผิดปกติ',()=>{add('m',-8);done('ชาวประมงหัวเราะแล้วแล่นออกไป เรือจางหายไปในหมอกกลางวันแสกๆ','n')})])},
 // ⑨ หมู่บ้านร้าง
 {id:'v1',w:()=>G.sec==='vill'&&known('village')&&(G.f.vl|0)<2&&G.day>4?14:0,f:()=>{G.f.vl=(G.f.vl|0)+1;G.f.sneak='vill';ev('🏚️ รูปถ่ายในทุกบ้าน','บ้านทุกหลังในหมู่บ้านร้างมีรูปคุณตั้งบนหิ้ง รูปตอนเด็ก รูปตอนเรียน รูปที่คุณจำไม่ได้ว่าเคยถ่าย… และรูปคุณตอนแก่',[O('🖼️ เก็บรูปตอนแก่มาดู',()=>{add('m',-8);done('ในรูปคุณยิ้มอยู่หน้าบ้านหลังนี้ ข้างหลังรูปเขียนว่า "กลับมาแล้วนะหลาน" คืนนี้มีแสงไฟในหมู่บ้าน (👣 แอบตามได้)','n')}),O('🔥 เผาทิ้งให้หมด',()=>{add('m',4);G.f.vburn=1;done('รูปไหม้หมดแล้ว แต่พอหันกลับมา รูปใหม่ตั้งอยู่บนหิ้งเหมือนเดิม','b')})])}},
 {id:'v2',once:ONCE,w:()=>G.sec==='vill'&&(G.f.vl|0)>=3?30:0,f:()=>ev('👵 ยายเหลียน','หญิงชรานั่งตำน้ำพริกหน้าบ้านหลังกลางหมู่บ้าน เงยหน้ามาเห็นคุณแล้วยิ้มกว้าง "หลานยาย กลับมาซะที ยายรอมาตั้งนาน" — ยายที่เสียไปตั้งแต่คุณอายุเจ็ดขวบ',[
  O('🍚 นั่งลงกินข้าวกับยาย',()=>{G.f.etxt='คุณกินข้าวกับยายจนอิ่ม ยายเล่าเรื่องตอนคุณเด็กๆ ให้ฟังทุกคืน วันเวลาที่นี่ไม่เดิน ไม่มีใครหิว ไม่มีใครป่วย เรือกู้ภัยที่มาถึงในเดือนต่อมาไม่เจอใครบนเกาะเลย เจอแต่บ้านไม้เจ็ดหลังที่สะอาดเหมือนมีคนอยู่';finish('vill')}),
  O('😭 กอดยายแล้วบอกลา',()=>{add('m',20);G.f.resc=1;G.f.rescAt=G.day+2;done('ยายลูบหัวคุณ "ไปเถอะ ยังไม่ถึงเวลา" พอลืมตา หมู่บ้านเหลือแต่เสาบ้านผุๆ อีกสองวันจะมีเรือมา ยายบอกแบบนั้น (ใจ +20)','g')})])},
 // ⑨ ประตูมิติ (1 ใน 300)
 {id:'p1',once:ONCE,w:()=>G.sec==='portal'&&known('ring')&&G.day>4?20:0,f:()=>ev('🌀 ตัวอักษรเรืองแสง','คืนเดือนเพ็ญ ตัวอักษรจีนบนวงหินเรืองแสงสีม่วงทีละตัว เสียงคล้ายพิณดังจากที่ไหนไม่รู้ ใจกลางวงหินอากาศบิดเบี้ยวเหมือนไอร้อน',[
  O('🌀 ก้าวเข้าไปในวงหิน',()=>{G.f.etxt=ENDTX.portal;finish('portal')}),O('🏃 ถอยออกมา',()=>{add('m',-6);done('ตัวอักษรดับลงทีละตัว เหลือแค่เสียงคลื่น','n')})])},
 // ⑪ ซากรอบก่อน
 {id:'ghost',once:ONCE,w:()=>G.gh&&G.day>=3?150:0,f:()=>{const g=G.gh;G.gh=null;LP('murim_isle_ghost',null);const loot=(g.inv||[]).filter(()=>ch(.6));inv('diary',1);
  const hint=pk(['stream','spring','palm','wreck','cliff'].filter(t=>G.map.some(x=>x.t===t&&!x.k)))||'';if(hint)reveal(hint);G.f.skelD=1;if(g.raft)G.f.skelR=1;
  ev('💀 โครงกระดูกใต้ต้นไม้','ใต้ต้นไม้ใหญ่ชายป่ามีโครงกระดูกนั่งพิงอยู่ ใส่เสื้อแบบเดียวกับที่คุณใส่วันออกเรือ ข้างตัวมีไดอารี่เปียกๆ เขียนด้วยลายมือที่คุณจำได้… ลายมือคุณเอง'+
   ` "วันที่ ${g.d}: ${g.cause?'ฉันคงไม่รอดแล้ว เพราะ'+g.cause:'ยังรออยู่'}${g.cp?' '+g.cp+' ไปก่อนแล้ว':''} ถ้าใครเจอไดอารี่นี้ ${hint?'น้ำอยู่ทาง'+T[hint].n:'อย่ายอมแพ้'}"`,[
   O('📔 เก็บไดอารี่กับของที่เหลือ',()=>{loot.forEach(k=>{G.inv[k]=(G.inv[k]|0)+1});add('m',-6);done(`ได้ไดอารี่${loot.length?' กับ '+loot.map(k=>IT[k]?IT[k][0]+' '+IT[k][1]:k).join(' '):''}${hint?' · เปิดแผนที่ '+T[hint].ic+' '+T[hint].n:''}${g.raft?' · ไดอารี่บอกว่าซ่อนแพครึ่งลำไว้ในป่า…':''} (ใจ −6)`,'n')}),
   O('🪦 ฝังให้เรียบร้อยก่อน',()=>{add('e',-6);add('m',8);loot.length=0;done('คุณฝังตัวเองในอีกโลกหนึ่งไว้ใต้ต้นไม้ ปักไม้กางเขนเล็กๆ แล้วสัญญาว่ารอบนี้จะรอด (ใจ +8)','g')})])}},
 {id:'skelr',once:ONCE,w:()=>G.f.skelR&&G.day>6?18:0,f:()=>ev('🛶 แพครึ่งลำในป่า','ตามที่ไดอารี่เขียนไว้ ในป่าโกงกางมีแพครึ่งลำซ่อนอยู่ใต้ใบจาก ผูกด้วยเงื่อนที่คุณใช้เป็นประจำ',[
  O('🔨 ต่อให้เสร็จแล้วออกเรือเลย',()=>{add('e',-20);if(ch(.7)){G.f.etxt='แพที่ "คุณ" รอบก่อนเริ่มไว้ ถูกต่อจนเสร็จด้วยมือคุณรอบนี้ มันลอยฝ่าคลื่นไปจนเจอเรือประมงกลางทะเล คุณหันกลับไปมองเกาะ แล้วกระซิบขอบคุณใครบางคน';finish('skel')}else{done('แพลอยไปได้ไม่ไกลก็แตก ต้องว่ายกลับ (แรง −20)','b')}}),
  O('🪵 แกะไม้มาใช้',()=>{inv('wood',8);inv('vine',2);done('ได้ไม้ 8 ท่อน เถาวัลย์ 2 เส้น','g')})])},
 // ⑫ ข้อความในขวด / ร่องรอยผู้เล่นจริง
 {id:'pmsg',once:ONCE,w:()=>G.pm&&G.pm.length&&G.day>=3?12:0,f:()=>{const m=G.pm.shift();ev('🍾 ขวดจากใครสักคน','ขวดพลาสติกลอยมาเกยหาด ข้างในมีกระดาษม้วนเขียนด้วยลายมือ:',[O('📜 อ่าน',()=>{add('m',10);done(`"${m.m}" — ${m.n||'ใครสักคนบนเกาะอื่น'} (ใจ +10)`,'g')})])}},
 {id:'ptrace',once:ONCE,w:()=>G.tr&&G.day>=2&&G.day<=8?14:0,f:()=>{const t=G.tr;G.tr=null;const has0=t.b.find(b=>BU[b]&&!G.b[b]&&['fire','shel','sos','rack','ctrap','spear','hat'].includes(b));
  ev('🔦 ร่องรอยแคมป์เก่า',`อีกฝั่งของเกาะมีร่องรอยแคมป์ใหม่ๆ ไม่กี่วัน บนไม้สลักชื่อ "${t.n||'นักเดินทาง'}" ไว้ ${t.d?'พร้อมขีดนับวัน '+t.d+' ขีด':''}`,[
   O(has0?`🔧 ใช้${BU[has0].n}ที่เขาทิ้งไว้`:'🪵 เก็บไม้ที่เหลือ',()=>{if(has0){G.b[has0]=1;if(has0==='fire')G.b.lit=1;log(`🔦 ${t.n||'ใครบางคน'}ทิ้ง${BU[has0].n}ไว้ให้`);done(`${BU[has0].ic} ได้${BU[has0].n}ฟรี ขอบคุณ ${t.n||'คนแปลกหน้า'}`,'g')}else{inv('wood',4);done('ได้ไม้ 4 ท่อน','g')}})])}},
 // ธง/กองไฟสัญญาณ
 {id:'smoke',w:()=>G.b.smoke&&!G.f.resc&&G.day>4?5:0,f:()=>ev('🌫️ เรือบนขอบฟ้า','จากหน้าผาเห็นเรือสินค้าลำใหญ่บนขอบฟ้า กองไฟสัญญาณที่เตรียมไว้พร้อมจุด',[
  O('🔥 จุดกองไฟสัญญาณ!',()=>{if(ch(.45+(pkOn('lucky')?.1:0))){G.f.etxt='ควันดำพุ่งเป็นลำจากยอดผา เรือสินค้าแจ้งศูนย์กู้ภัย เฮลิคอปเตอร์มาถึงก่อนค่ำ';return finish('rescue')}G.b.smoke=0;done('ควันพุ่งสูง แต่เรือแล่นผ่านไป ต้องสร้างกองใหม่','b')}),O('⏳ รอใกล้กว่านี้',()=>done('เรือแล่นลับขอบฟ้าไป'))])},
 {id:'flag',w:()=>G.b.flag&&!G.f.resc&&G.day>5?3:0,f:()=>{if(ch(.3+(pkOn('lucky')?.1:0))){G.f.resc=1;G.f.rescAt=G.day+1;return ev('🚩 ธงแดงโบกสะบัด','เรือประมงลำหนึ่งชะลอแล้ววกกลับมาดูธงแดงบนหาด',[O('🙌 โบกมือ',()=>done('ไต้ก๋งตะโกนว่าพรุ่งนี้จะพาเรือใหญ่มารับ!','g'))])}ev('🚩 ธงแดง','ธงแดงสะบัดทั้งวัน ยังไม่มีใครเห็น',[O('🧵 ซ่อมธงให้ชัดขึ้น',()=>{add('e',-4);add('m',3);done('ธงดูชัดขึ้น (ใจ +3)')})])}}];
EVX.forEach(e=>POOL.push(e));
X.pre=()=>false;

// ---------------------------------------------------------------- ผลจบ / ฉายา / ซาก / แต้มทักษะ
X.onFinish=(k,rec)=>{const g=RUN();if(!g||g.sim)return;
 const ek=X.endKey(k);if(ek!==k){g.end=ek;rec.got=rec.got||{};rec.got[ek]=1;LP('murim_isle',rec);
  if(ek==='alone')g.f.etxt=ENDTX.alone+' · '+(g.f.etxt||'');
  if(ek==='fah')g.f.etxt=(g.f.etxt||'')+' · คุณไปส่งน้องฟ้าถึงหน้าบ้านตามสัญญา แม่วิ่งออกมากอดลูกแน่นจนน้องหายใจไม่ออก แล้วหันมาไหว้คุณทั้งน้ำตา';
  if(ek==='doc')g.f.etxt=(g.f.etxt||'')+' · หนึ่งเดือนต่อมาหมอเบียร์ขึ้นศาลตามนัด ญาติเด็กคนนั้นมาฟังด้วย หลังศาลเลิก แม่ของเด็กเดินมาจับมือหมอ "ลูกฉันหายแล้ว ขอบคุณที่กลับมา"'}
 const K=g.end;
 // แต้มสมุดผู้รอดชีวิต
 const p=P(),first=!(rec._seen||{})[K];const gain=Math.floor(g.day/5)+(K!=='dead'?2:0)+(['alone','lung','moken','jay','fah','doc','skel','hlab','time','vill','portal','hsmug','hturt'].includes(K)?2:0);
 p.pt+=gain;LP('murim_isle_pk',p);g.f.ptGain=gain;
 // ฉายา
 const t=TTL(),nw=[];const give=k2=>{if(!t.got[k2]){t.got[k2]=1;nw.push(k2)}};
 if(g.day>=30||K==='king')give('robin');if(K==='hturt')give('turtle');if(K==='king')give('king');if(g.f.dive4)give('diver');if((g.f.built|0)>=12)give('builder');
 if(K==='alone')give('last');if(K==='hlab')give('bunker');if(K==='time')give('time');if(K==='portal')give('portal');if(K==='vill')give('vill');if(K==='moken')give('moken');if(K==='lung')give('lung');
 if(g.f.nofire)give('nofire');if(K==='hsmug')give('hero');if(K==='viral'||K==='jay'||g.f.clip&&K!=='dead')give('star');if(K==='skel')give('skel');if(K==='fah')give('fah');if(K==='doc')give('doc');
 if(K!=='dead'&&!(g.f.lost||[]).length&&!g.f.leftK&&!g.f.splitK&&g.cp.length>=2)give('kind');
 const rc=LG('murim_isle',{});if(K!=='dead'&&((rc.won|0)+1)>=10)give('ten');rc.won=(rc.won|0)+(K!=='dead'?1:0);LP('murim_isle',Object.assign(LG('murim_isle',{}),{won:rc.won}));
 LP('murim_isle_tt',t);g.f.ttNew=nw;
 // ซากไว้ให้รอบหน้า
 if(K==='dead')LP('murim_isle_ghost',{at:g.seed,d:g.day,cause:g.f.cause||'',cp:(g.cp||[]).map(c=>cpN(c.k)).join(' ')||(g.f.lost||[]).map(cpN).join(' '),inv:['knife','rope','lighter','mirror','torch','kit'].filter(k2=>(g.inv[k2]|0)>0),raft:!!(g.b.raft||(g.inv.wood|0)>=6)});
 // ร่องรอยแคมป์ให้ผู้เล่นอื่น (เกาะประจำวันเท่านั้น)
 if(g.daily){const b=Object.keys(g.b).filter(k2=>g.b[k2]&&BU[k2]);netPost('tput',{d:g.seed,b,dd:g.day,n:myName()})}};
X.onStart=()=>{const g=RUN();if(!g||g.sim)return;sndStart();scLoop();
 if(!g._net){g._net=1;netPost('mget',{}).then(j=>{if(j&&Array.isArray(j.m)&&RUN()===g)g.pm=j.m.slice(0,2)}).catch(()=>{});
  if(g.daily)netPost('tget',{d:g.seed}).then(j=>{if(j&&j.t&&RUN()===g)g.tr=j.t}).catch(()=>{})}};
X.onClose=()=>{sndStop();clearTimeout(scT);const m=$$('isMg');if(m)m.remove()};
function myName(){try{const n=(typeof LS!=='undefined'&&LS.get('murim_pname',''))||'';return String(n).slice(0,16)}catch(e){return''}}
async function netPost(o,b){try{if(typeof api!=='function')return null;return await api('isl',Object.assign({o},b))}catch(e){return null}}
// build ตัวนับ
{const _on={};Object.keys(BU).forEach(k=>{const B=BU[k],f0=B.on;B.on=function(){try{G.f.built=(G.f.built|0)+1;if(k==='fire'&&!has('lighter'))G.f.nofire=1}catch(e){}return f0?f0():''}})}

// ---------------------------------------------------------------- วาด
X.hdHtml=()=>`<button class="sndb" data-a="xsnd" title="เสียง">${SN?'🔊':'🔇'}</button>`;
X.sceneHtml=()=>`<div class="scn"><canvas id="isCv" width="160" height="72"></canvas>${G.tide?`<span class="tide">${G.tide==='low'?'🏝️ น้ำลง':'🌊 น้ำขึ้น'}</span>`:''}</div>`;
X.afterDraw=()=>{const cv=$$('isCv');if(cv)drawScene(cv,scF)};
X.extraHtml=()=>{const cpl=G.cp.length?`<div class="cpl">${G.cp.map(c=>`<div>${CP[c.k].ic} <b>${CP[c.k].n}</b> <span style="opacity:.7">${CP[c.k].sk}</span><span class="tr">${(c.tr|0)>=3?'💛':(c.tr|0)>=1?'🙂':(c.tr|0)<=-1?'😠':'😐'} ${c.tr|0}</span></div>`).join('')}${(G.f.lost||[]).map(k=>`<div style="opacity:.5">🕯️ ${cpN(k)}</div>`).join('')}</div>`:'';
 const rc=`<details class="rc"><summary>📜 สูตรสร้างของ (${BORDER.filter(b=>G.b[b]).length}/${BORDER.length})</summary><div class="rcg">${BORDER.map(b=>{const B=BU[b];if(!B)return'';const d=G.b[b],ok=canB(b);
  return`<div class="${d?'dn':ok?'ok':''}">${B.ic} ${B.n}${d?' ✅':ok?' 🔨':''}<small>${Object.entries(B.need).map(([i,n])=>`${IT[i]?IT[i][0]:i}${n}`).join(' ')}${B.req?' · ต้องมี'+BU[B.req].n:''}${B.cond&&!d&&!B.cond()?' · ยังไม่ครบเงื่อนไข':''}</small><small>${B.d}</small></div>`}).join('')}</div></details>`;
 return cpl+rc};
X.introHtml=()=>{const p=P(),t=TTL();
 const pk2=PERKO.map(k=>{const D=PERK[k],on=p.got[k];return`<button class="${on?'on':''}" data-a="xpk" data-v="${k}" ${on||p.pt<D[2]?'disabled':''}>${D[0]} ${D[1]}${on?' ✅':` · ${D[2]} แต้ม`}<small>${D[3]}</small></button>`}).join('');
 const tt=Object.keys(TT).map(k=>`<button class="${t.got[k]?(t.sel===k?'on':''):'no'}" data-a="xtt" data-v="${k}" title="${TT[k][2]}">${t.got[k]?TT[k][0]+' '+TT[k][1]:'🔒 '+TT[k][2]}</button>`).join('');
 return`<details class="card"><summary><b>🎒 สมุดผู้รอดชีวิต</b> · แต้ม ${p.pt}</summary><div class="note" style="text-align:left">จบรอบได้แต้ม (อยู่นาน · รอด · ฉากจบหายาก) เอามาแลกความรู้ติดตัวถาวร</div><div class="pkg">${pk2}</div></details>
 <details class="card"><summary><b>🏷️ ฉายาเกาะ</b> · ${Object.keys(t.got).length}/${Object.keys(TT).length}</summary><div class="note" style="text-align:left">แตะเพื่อเลือกโชว์บนการ์ดแชร์ · เก็บในเครื่อง ไม่ขึ้นทำเนียบ</div><div class="ttl">${tt}</div></details>`};
X.pickItem=cb=>{const M=$$('isMain');if(!M)return cb({});X._pick=cb;
 M.innerHTML=`<button class="isX" data-a="x">✕</button><h2>🧳 ก่อนขึ้นเรือ</h2><div class="sub">เลือกของติดตัวได้ 1 อย่าง · ของแต่ละอย่างเปิดเรื่องต่างกัน</div>
 <div class="itg">${Object.keys(ITEM).map(k=>`<button class="ab w gh" data-a="xit" data-v="${k}">${ITEM[k][0]} ${ITEM[k][1]}<small>${ITEM[k][2]}</small></button>`).join('')}</div>
 <button class="ab w gh" data-a="home" style="margin-top:10px;width:100%">‹ กลับ</button>`};
X.endHtml=()=>{const g=RUN(),t=TTL(),nw=(g.f.ttNew||[]);
 return`${g.f.ptGain?`<div class="card" style="text-align:center">🎒 ได้แต้มสมุดผู้รอดชีวิต <b>+${g.f.ptGain}</b>${nw.length?`<br>🏷️ ฉายาใหม่: ${nw.map(k=>`<b>${TT[k][0]} ${TT[k][1]}</b>`).join(' · ')}`:''}</div>`:''}
 ${g.end==='portal'?`<button class="ab w hot" data-a="xportal" style="width:100%;margin-bottom:8px">🌀 ไปเกิดในยุทธภพ</button>`:''}
 <button class="ab w" data-a="xshare" style="width:100%;margin-bottom:8px">📸 การ์ดแชร์ผลติดเกาะ</button>
 <div class="card btl"><b>🍾 เขียนข้อความใส่ขวด</b><div class="note" style="text-align:left;margin:2px 0 6px">โยนลงทะเล ผู้เล่นคนอื่นอาจเก็บได้บนเกาะของเขา (ไม่เกิน 100 ตัวอักษร · ห้ามใส่เบอร์/ลิงก์)</div>
 <textarea id="isBtl" rows="2" maxlength="100" placeholder="เช่น ลำธารอยู่หลังดงมะพร้าวเสมอ อย่ายอมแพ้นะ"></textarea><button class="ab w gh" data-a="xbtl" style="width:100%;margin-top:6px">🌊 โยนขวด</button></div>`};
X.afterEnd=()=>{};
X.click=(a,v,b)=>{
 if(a==='xsnd'){if(SN){sndStop();LP('murim_islesnd2',0)}else{LP('murim_islesnd2',1);sndStart()}draw();return}
 if(a==='xit'){const cb=X._pick;X._pick=null;if(cb)cb({item:v});return}
 if(a==='xpk'){const p=P(),D=PERK[v];if(!D||p.got[v]||p.pt<D[2])return;p.pt-=D[2];p.got[v]=1;LP('murim_isle_pk',p);vb(30);A.intro();return}
 if(a==='xtt'){const t=TTL();if(!t.got[v])return;t.sel=t.sel===v?'':v;LP('murim_isle_tt',t);A.intro();return}
 if(a==='xbtl'){const ta=$$('isBtl'),m=ta?ta.value.trim():'';if(m.length<4){ta&&ta.focus();return}b.disabled=true;b.textContent='🌊 กำลังโยน…';
  netPost('mput',{m,n:myName()}).then(j=>{b.textContent=j&&j.ok?'🍾 ขวดลอยออกไปแล้ว':j&&j.rate?'โยนได้ทุก 10 นาที':'ส่งไม่ได้ ลองใหม่ภายหลัง';if(j&&j.ok&&ta)ta.disabled=true});return}
 if(a==='xshare')return shareCard();
 if(a==='xportal'){try{LP('murim_isle_portal',1);window.isleClose();if(window.wpSel)wpSel('murim');setTimeout(()=>{try{if(window.wpGo)wpGo('murim')}catch(e){}},200)}catch(e){}return}};

// ---------------------------------------------------------------- การ์ดแชร์
function shareCard(){const g=RUN();if(!g)return;const D=END[g.end]||END.dead,t=TTL();const cv=document.createElement('canvas');cv.width=720;cv.height=1000;const x=cv.getContext('2d');
 const gr=x.createLinearGradient(0,0,0,1000);gr.addColorStop(0,'#0b2b3a');gr.addColorStop(1,'#04121b');x.fillStyle=gr;x.fillRect(0,0,720,1000);
 const sc=document.createElement('canvas');sc.width=640;sc.height=288;drawScene(sc,7,1);x.imageSmoothingEnabled=false;x.drawImage(sc,40,60);x.strokeStyle='#ffffff55';x.lineWidth=3;x.strokeRect(40,60,640,288);
 x.textAlign='center';x.fillStyle='#fff';x.font='bold 30px sans-serif';x.fillText('🏝️ ติดเกาะ',360,40);
 x.font='110px sans-serif';x.fillText(D.ic,360,500);x.fillStyle=D.c;x.font='bold 54px sans-serif';x.fillText(D.n,360,580);
 x.fillStyle='#e9f6ff';x.font='30px sans-serif';x.fillText(`${g.end==='dead'?'อยู่ได้':'รอด'} ${g.day} วัน · ${SC[g.sc].ic} ${SC[g.sc].n}`,360,632);
 if(t.sel&&TT[t.sel]){x.fillStyle='#ffd27a';x.font='bold 30px sans-serif';x.fillText(`「${TT[t.sel][0]} ${TT[t.sel][1]}」`,360,684)}
 x.fillStyle='#bfe8f5';x.font='26px sans-serif';const cps=g.cp.map(c=>CP[c.k].ic+' '+CP[c.k].n).concat((g.f.lost||[]).map(k=>'🕯️ '+cpN(k)));if(cps.length)x.fillText(cps.join('  ·  ').slice(0,60),360,736);
 const built=Object.keys(g.b).filter(k=>g.b[k]&&BU[k]).map(k=>BU[k].ic).join(' ');x.font='34px sans-serif';x.fillText(built.slice(0,40),360,800);
 x.fillStyle='#ffffff99';x.font='24px sans-serif';x.fillText('1inanovel.com · ทุกคนได้เกาะเดียวกันทุกวัน',360,950);
 cv.toBlob(async bl=>{if(!bl)return;const f=new File([bl],'isle.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'ติดเกาะ'});return}}catch(e){if(e&&e.name==='AbortError')return}
  const u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download='isle.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove()},1500)},'image/png')}

// ส่วนขยายชั้นถัดไป (w/isle3.js) ใช้ตัวช่วยภายในเหล่านี้
X._={G,pk,clamp,cpH,cpG,cpN,inv,eat,gath,pkOn,P,TTL,TT,ITEM,PERK,PERKO,NIGHT,ENDTX,DEATH,ARC,SMALL,EVX,mg,snd,drawScene,netPost,myName,loseCp,sim,RUN,MG,H};
return X};
// 🌀 ประตูมิติ: เกิดในยุทธภพต่อ → บรรทัดเปิดเรื่อง + ของขวัญเล็กๆ (ชีวิตละครั้ง)
try{const hook=()=>{if(!window.H)return setTimeout(hook,1500);H.on('life','isle-portal',S=>{try{if(!localStorage.getItem('murim_isle_portal'))return;localStorage.removeItem('murim_isle_portal');
 setTimeout(()=>{try{if(typeof log==='function')log('🌀 คุณจำได้รางๆ ว่าเคยติดอยู่บนเกาะร้างกลางทะเลไทย ก่อนเดินเข้าวงหินที่สลักอักษรโบราณ… แล้วตื่นขึ้นมาในยุทธภพ','myth',true);if(typeof S!=='undefined'&&S){S.int=(S.int||0)+3;S.fame=(S.fame||0)+5}}catch(e){}},1200)}catch(e){}})};hook()}catch(e){}
try{wReady('isle2')}catch(e){}
})();
