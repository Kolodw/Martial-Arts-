// 🏯 pv.js — ภพของผู้เล่น ระยะ 1 (BLOCK 354 · ยุทธภพ/เซียน)
//  ผู้เล่นตั้ง "ภพย่อย" บนโลกเดิม: แนวเน้น (ปลุกชุดเหตุการณ์ w/evp-pv.js) · จุดเริ่ม · กฎพิเศษ · ชื่อ/คำโปรย/สีปก → คนอื่นเปิดเล่นจากหน้ารวมหรือลิงก์ ?pv=รหัส
//  🪦 คนรุ่นก่อน: คนที่เคยเล่นภพเดียวกันจนจบ โผล่เป็นศิลาจารึกระหว่างทาง + แจ้งเมื่ออยู่ได้นานกว่าใคร
//  🏆 จบชีวิต → ส่งผล (api pvres) → อันดับในภพ · ❤️ ถูกใจได้หลังเล่นจบเท่านั้น · 🚩 รายงาน 3 คน = ซ่อน
//  🏮 โควตาตามระดับผู้สนับสนุน (เซิร์ฟเวอร์เช็คเองจาก vip:<id>) — ได้ความอิสระในการสร้างเพิ่ม ไม่ได้รางวัล/คะแนนเพิ่ม
//  ไม่มีเหรียญในระยะ 1 · ไม่แตะเซฟ (ข้อมูลภพอยู่บนเซิร์ฟเวอร์ · ในชีวิตที่เล่นภพ เก็บแค่ S.pvK) · ไม่ห่อฟังก์ชันกลาง
//  LS: murim_pvGo (ภพที่กดเล่น รอเริ่มชีวิต ≤2 นาที) · murim_pvSeen (สถิติภพของฉันที่เห็นล่าสุด) · murim_pvTab
try{(()=>{if(window._pv)return;
const D=document,B=D.body,$i=id=>D.getElementById(id);
const LSg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const X=()=>window._story||{};const eff=o=>{try{return X().eff?X().eff(o):''}catch(e){return''}};
const rp=a=>a[Math.floor(Math.random()*a.length)];
const adm=()=>{try{return typeof ADM!=='undefined'&&!!ADM.ok}catch(e){return false}};
const ak=()=>{try{return adm()?String(LS.get('murim_admk','')||''):''}catch(e){return''}};
const rTier=()=>{try{return adm()?3:Math.max(0,Math.min(3,+window.vipT()||0))}catch(e){return 0}};
// ระดับ: ฟรีปรับได้น้อยกว่า ผู้สนับสนุนปรับได้มากกว่า · ทุกระดับพิมพ์เองได้ (ยุค/ชะตา/แนว/กฎ/ชื่อ/สี/อายุ)
const tier=rTier;
const fmt=n=>{try{return Math.round(+n||0).toLocaleString('en-US')}catch(e){return String(n)}};
const ago=t=>{const d=(Date.now()-t)/864e5;return d<1?'วันนี้':d<2?'เมื่อวาน':d<30?Math.floor(d)+' วันก่อน':Math.floor(d/30)+' เดือนก่อน'};

// ---------------------------------------------------------------- ตัวเลือก (ต้องตรงกับ api/online.js)
const BASE={murim:{ic:'⚔️',n:'ยุทธภพ',g:'wuxia',d:'สำนัก กระบี่ ยุทธภพ'},xian:{ic:'☁️',n:'โลกเซียน',g:'wuxia',d:'บำเพ็ญเพียร ทะลวงขั้น สวรรค์'},mw:{ic:'🏙️',n:'ยุคปัจจุบัน',g:'modern',d:'ออฟฟิศ โซเชียล ความฝันในเมืองใหญ่'},
 god:{ic:'⛩️',n:'แดนเทพ',g:'wuxia',d:'ศาลเจ้า ผู้ศรัทธา สงครามเทพ'},soul:{ic:'⭕',n:'จิตวิญญาณยุทธ์',g:'soul',d:'ปลุกวิญญาณยุทธ์ ล่าวงแหวน สถาบัน'},beast:{ic:'🐾',n:'เกิดเป็นสัตว์',g:'beast',d:'ฝูง อาณาเขต สายเลือดอสูร'},sky:{ic:'🌠',n:'ทะลุฟ้าดารา',g:'scifi',d:'เมืองกำแพง ยีนอสูร ดวงดาว'},fog:{ic:'🌉',n:'นครม่านหมอก',g:'gothic',d:'คดีลึกลับ ลัทธิ เครื่องจักรไอน้ำ'},loop:{ic:'🔁',n:'ผู้ย้อนกาล',g:'wuxia',d:'ตายแล้วตื่นที่อายุ 15 พร้อมความจำ'},fan:{ic:'🔮',n:'แฟนตาซี',g:'fantasy',d:'ต่างโลก เวทมนตร์ อะคาเดมี่ มังกร'}};
const WX=['murim','xian'];const avail=(o,b)=>(b==='loop'&&(b='murim'),!o||!o.w||o.w==='*'||(o.w.includes(b)||b==='god'&&o.w.includes('xian')&&!o.ng)&&!(o.nw||[]).includes(b));
const FOC={poison:{ic:'☠️',n:'พิษและหมอยา',d:'หมอเฒ่าหลังตลาด งานเลี้ยงที่มีคนวางยา ปรมาจารย์ร้อยอสรพิษ',w:WX},
 trade:{ic:'💰',n:'พ่อค้าและคาราวาน',d:'ถุงเงินในตรอก คาราวานข้ามทะเลทราย สมุดหนี้ที่เปลี่ยนชะตาเมือง',w:WX},
 love:{ic:'💔',n:'รักต้องห้าม',d:'ศิษย์สำนักศัตรู นัดลับริมลำธาร จดหมายห้าสิบสองฉบับ',w:WX},
 demon:{ic:'😈',n:'พรรคมาร',d:'ทูตหน้ากากเงิน พิธีใต้ภูเขาโลหิต สำนักธรรมะมาไล่ล่า',w:WX},
 blade:{ic:'🗡️',n:'ดาบและการประลอง',d:'ดาบสนิมในบ่อน้ำ ศึกล้างแค้นร้อยปี ธงนิ้วแห้งริมท่าเรือ',w:WX},
 sect:{ic:'🏯',n:'การเมืองสำนัก',d:'ผู้อาวุโสชิงตัว เจ้าสำนักถูกวางยา สภาเจ็ดสำนัก',w:WX},
 ghost:{ic:'👻',n:'ผีและอาถรรพ์',d:'เด็กหญิงที่บ่อน้ำร้าง โรงเตี๊ยมที่ไม่มีเงา กระจกส่องวันตาย',w:WX},
 beast:{ic:'🐉',n:'สัตว์อสูร',d:'ลูกอสูรในรังที่ไหม้ อสูรกินเมือง เพื่อนเกล็ดเงินที่แก่ลง',w:WX},
 court:{ic:'👑',n:'ราชสำนัก',d:'องค์ชายปลอมตัว ศึกชิงบัลลังก์ ชาถ้วยสุดท้ายกับไทเฮา',w:WX},
 treasure:{ic:'🗺️',n:'ล่าสมบัติ',d:'แผนที่ในท้องปลา หุ้นส่วนที่ยิ้มไม่ถึงตา ห้องทองใต้ภูเขา',w:WX},
 sea:{ic:'🏴‍☠️',n:'โจรทะเล',d:'เรือใบดำกลางดึก เรือรบหลวงไล่ล่า สัตว์ใต้ทะเลลึก',w:WX}};
const ERA={none:{ic:'🌤️',n:'ไม่กำหนด',d:'ยุคปกติของโลกนั้น'},war:{ic:'⚔️',n:'สงครามแผ่นดิน',d:'เกณฑ์ทหาร เมืองแตก เสบียงถูกปล้น',w:WX},plague:{ic:'🦠',n:'โรคระบาด',d:'ไข้ดำลามทั่วแผ่นดิน หมู่บ้านว่างเปล่า',w:WX},
 golden:{ic:'🎆',n:'ยุคทอง',d:'บ้านเมืองสงบ ตลาดคึกคัก งานประลองทุกเดือน',w:WX},fall:{ic:'🏚️',n:'ราชวงศ์ล่มสลาย',d:'ขันทีครองวัง โจรครองถนน ชาวบ้านต้องการผู้นำ',w:WX},dark:{ic:'🌑',n:'มารครองยุทธภพ',d:'พรรคมารชนะศึกใหญ่ สำนักธรรมะแตกพ่าย',w:WX}};
const GOAL={power:{ic:'⚡',n:'กลายเป็นยอดฝีมือ',d:'อันดับตามแต้มชีวิต'},villain:{ic:'👹',n:'ปราบตัวร้าย',d:'ล้มหรือกลับใจตัวร้ายให้ได้ ยิ่งเร็วยิ่งอันดับสูง'},rich:{ic:'💰',n:'รวยที่สุด',d:'อันดับตามเงินสูงสุดที่เคยมี'},
 long:{ic:'🐢',n:'อยู่ให้ยืนที่สุด',d:'อันดับตามอายุ'},fame:{ic:'⭐',n:'ชื่อก้องแผ่นดิน',d:'อันดับตามชื่อเสียงสูงสุด'},saint:{ic:'☯',n:'คนดีที่สุด',d:'อันดับตามกรรมดีตอนจบชีวิต'}};
const VTR={cruel:{ic:'🩸',n:'โหดเหี้ยม'},cunning:{ic:'🦊',n:'เจ้าเล่ห์'},hypo:{ic:'🎭',n:'ทรงธรรมจอมปลอม'},mad:{ic:'🌀',n:'บ้าคลั่งวิชา'},grief:{ic:'🥀',n:'แค้นเพราะสูญเสีย'}};
const VREL={stranger:{n:'คนแปลกหน้า'},senior:{n:'ศิษย์พี่'},fiance:{n:'คู่หมั้นเก่า'},foster:{n:'ผู้มีพระคุณ'},blood:{n:'พี่น้องร่วมสายเลือด'}};
const DIFF={easy:{n:'ง่าย',d:'พลังชีวิต +20% · ศึกกับตัวร้ายง่ายขึ้น'},normal:{n:'ปกติ',d:''},hard:{n:'โหด',d:'พลังชีวิต −20% · ศึกยากขึ้น · ยุคร้ายแรงขึ้น'}};
const STA={orphan:{ic:'🏚️',n:'เด็กวัด',d:'ถูกฝากไว้กับหลวงพ่อข้างวัดตั้งแต่ยังเล็ก พร้อมกล่องไม้ที่ห้ามเปิด',t:0,e:{karma:3},w:WX},
 inn:{ic:'🏮',n:'เด็กโรงเตี๊ยม',d:'โตมากับเสียงจอกเหล้าและข่าวลือของนักเดินทาง',t:0,e:{mp:.4,cha:2},w:WX},
 disc:{ic:'🗡️',n:'ศิษย์สำนักเล็ก',d:'ถูกส่งไปฝากตัวกับสำนักที่มีศิษย์แค่เจ็ดคนกับหลังคารั่วหนึ่งหลัง',t:0,e:{pw:.05,fame:2},w:WX},
 demon:{ic:'🌑',n:'เด็กในพรรคมาร',d:'ถูกพาเข้าพรรคมารตั้งแต่จำความไม่ได้ บทเรียนแรกคือนกปีกหัก',t:1,e:{pw:.08,karma:-8},w:WX},
 noble:{ic:'📜',n:'ตระกูลถูกใส่ร้าย',d:'ปู่เคยรับราชการ จนถูกใส่ร้ายว่าเป็นกบฏ เหลือแค่ห้องหนังสือ',t:1,e:{int:4,fame:3},w:WX},
 hunter:{ic:'⛰️',n:'เด็กเชิงเขา',d:'โตมากับพรานเฒ่า รอยเท้าสัตว์ และตาสีทองในป่าลึก',t:1,e:{hp:15},w:WX}};
const RUL={hunted:{ic:'🩸',n:'ถูกตามล่า',d:'นักล่าค่าหัวตามมาทุกไม่กี่ปี ไม่รู้ว่าใครตั้งค่าหัว'},
 frail:{ic:'🥀',n:'ร่างอ่อนแอ',d:'พลังชีวิตสูงสุดเหลือ 75%'},
 poor:{ic:'🪙',n:'จนตลอดกาล',d:'เงินเกิน 3,000 เมื่อไร ปีนั้นจะมีเหตุให้เสียไปเกือบครึ่ง',nw:['beast']},
 genius:{ic:'🧠',n:'อัจฉริยะขี้โรค',d:'ปัญญา +8 แต่พลังชีวิตสูงสุดเหลือ 85%'},
 hot:{ic:'🔥',n:'เลือดร้อน',d:'มีเรื่องชกต่อยบ่อย ชื่อเสียงเริ่มต้น +3'},
 oath:{ic:'🤞',n:'สาบานไม่ฆ่า',d:'ทุกครั้งที่ต้องฆ่า จะมีทางเลือกที่ยากกว่าเสมอ'},
 rival:{ic:'⚡',n:'คู่ปรับตลอดกาล',d:'มีคนแข่งกับคุณทุกเรื่องตั้งแต่เด็กจนแก่'},
 luck:{ic:'🐈‍⬛',n:'ดวงซวย',d:'ชะตาเล่นตลกทุกไม่กี่ปี บางทีก็พลิกเป็นโชค'},
 curse:{ic:'🌕',n:'คำสาปจันทร์เลือด',d:'คืนจันทร์แดงพลังในตัวเดือด ฆ่าหรือเลี้ยงคุณก็ได้',rare:1},
 memory:{ic:'🔁',n:'จำชาติก่อนได้',d:'ฝันถึงชาติก่อน ปัญญา +6 ตั้งแต่เกิด',rare:1}};
const COLS=['#c8553d','#d4a017','#3f8f6b','#3b6ea8','#7a4fb3','#a83b6e','#5a5a5a','#1f7a8c'];
const LIM=[{sl:2,f:2,r:2,c:8},{sl:3,f:2,r:2,c:8},{sl:5,f:3,r:3,c:8},{sl:10,f:4,r:4,c:8}];
const TN=['ฟรี','🏮 ผู้สนับสนุน','🏯 ผู้สนับสนุนพิเศษ','👑 ผู้ก่อตั้ง'];

// ---------------------------------------------------------------- หน้าตา
function chips(P,full){const f=(P.f||[]).map(k=>FOC[k]?`<span class="pvCh">${FOC[k].ic} ${FOC[k].n}</span>`:'').join('');
 const r=(P.r||[]).map(k=>RUL[k]?`<span class="pvCh pvR">${RUL[k].ic}${full?' '+RUL[k].n:''}</span>`:'').join('');return f+r}
function cover(P,big){inj(P.x);const b=BASE[P.b]||BASE.murim,s=STA[P.st];
 return`<div class="pvCv${big?' pvBig':''}${P.tr>=1?' pvF'+Math.min(3,P.tr):''}${P.x&&BGP[P.x.bgp]&&P.x.bgp?' pvBg_'+P.x.bgp:''}${P.x&&PAT[P.x.pat]&&P.x.pat?' pvPt_'+P.x.pat:''}${P.x&&FRM[P.x.frm]&&P.x.frm?' pvFr_'+P.x.frm:''}" style="--pvc:${COLS.includes(P.col)||/^#[0-9a-f]{6}$/i.test(P.col||'')?P.col:COLS[0]};position:relative">${window._pv3?_pv3.fxHtml(P):''}
  <div class="pvCvT"><span class="pvB">${b.ic} ${b.n}</span>${(()=>{const m=P.md&&Object.entries(P.md).sort((a,c)=>c[1]-a[1])[0];return m&&m[1]?`<span class="pvB">${MOOD[m[0]].split(' ')[0]}</span>`:''})()}${P.c&&isUpd(P)?'<span class="pvNewB">🆕 อัปเดต</span>':''}${P.fk?'<span class="pvB">🔀</span>':''}${P.x&&P.x.ic?`<span class="pvCI">${E(P.x.ic)}</span>`:''}${P.tr>=3?'<span class="pvFd">👑</span>':''}</div>
  <b class="pvN">${E(P.n||'โลกไร้นาม')}</b>${P.d?`<i class="pvD">${E(P.d)}</i>`:''}
  <div class="pvChs">${chips(P,big)}</div>
  <div class="pvChs">${P.e&&ERA[P.e]&&P.e!=='none'?`<span class="pvCh pvE">${ERA[P.e].ic} ${ERA[P.e].n}</span>`:''}${GOAL[P.g]?`<span class="pvCh pvG">🎯 ${gN(P)}</span>`:''}${P.df&&P.df!=='normal'&&DIFF[P.df]?`<span class="pvCh pvR">${P.df==='hard'?'💀':'🌱'} ${DIFF[P.df].n}</span>`:''}</div>
  ${P.v&&P.v.n?`<div class="pvV">👹 <b>${E(P.v.n)}</b>${P.v.ep?` 「${E(P.v.ep)}」`:''} <small>${VTR[P.v.tr]?VTR[P.v.tr].ic+' '+VTR[P.v.tr].n:''}${big&&VREL[P.v.rel]&&P.v.rel!=='stranger'?' · '+VREL[P.v.rel].n+'ของคุณ':''}</small></div>`:''}
  ${big&&s?`<div class="pvSt">${s.ic} ชะตาเริ่มต้น<b>${s.n}</b></div>`:''}${big&&(P.m||P.a)?`<div class="pvSt">${P.m?`🧓 อาจารย์ <b>${E(P.m)}</b>`:''}${P.m&&P.a?' · ':''}${P.a?`🤝 คนสำคัญ <b>${E(P.a)}</b>`:''}</div>`:''}${big&&P.bg?`<div class="pvBg">“${E(P.bg)}”</div>`:''}
  <div class="pvMeta"><span>โดย ${P.tr>=1?'🏮 ':''}${E(P.un||'นิรนาม')}</span><span>▶ ${fmt(P.pl)} · 🏁 ${fmt(P.fin)} · ❤️ ${fmt(P.lk)}</span></div></div>`}
function scTxt(g,x){const sc=+x.sc||0;
 if(g==='villain')return x.ok?`✅ ${x.ok===2?'ทำให้ตัวร้ายกลับใจ':'ปราบตัวร้าย'}ที่อายุ ${fmt(Math.max(0,200-Math.round((sc-1e6)/1000)))} ปี`:`❌ ยังไม่สำเร็จ · อยู่ได้ ${fmt(x.a)} ปี`;
 if(g==='rich')return`💰 ${fmt(sc)} · อายุ ${fmt(x.a)} ปี`;if(g==='long')return`🐢 ${fmt(x.a)} ปี`;if(g==='fame')return`⭐ ${fmt(sc)} · อายุ ${fmt(x.a)} ปี`;
 if(g==='saint')return`☯ กรรม ${fmt(sc-1e5)} · อายุ ${fmt(x.a)} ปี`;return`${fmt(x.a)} ปี · ${fmt(sc)} แต้ม`}
// ⚡ โหลดส่วนเสริมตามที่ใช้จริง: หน้ารวม/หน้าดูโลก = ป้ายของ pv4/pv5/pv10e · หน้าสร้าง = ทั้งหมด · ตอนเล่น = เฉพาะระบบที่โลกนั้นมี (ดูตัวเฝ้าท้ายไฟล์)
const pvNeed=L=>Promise.all(L.map(n=>{try{return wLoad(n).catch(()=>{})}catch(e){return Promise.resolve()}}));
const PV_ED=['pv4','pv5','pv6','pv7','pv8','pv9','pv9e','pv10','pv10e','pv11'];
function pvTags(){try{window._pv3&&_pv3.tag()}catch(e){}try{window._pv4&&_pv4.tag()}catch(e){}try{window._pv5&&_pv5.tag()}catch(e){}try{window._pv10e&&_pv10e.tag()}catch(e){}}
function shell(inner,k){modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="pvW">${inner}</div>`,k);pvTags();if(!(window._pv4&&window._pv5&&window._pv10e))pvNeed(['pv4','pv5','pv10e']).then(()=>{if(D.querySelector('.pvW'))pvTags()});try{const a=D.querySelector('.pvNav .on');if(a&&a.parentNode.scrollWidth>a.parentNode.clientWidth)a.parentNode.scrollLeft=a.offsetLeft-(a.parentNode.clientWidth-a.offsetWidth)/2}catch(e){}}
const busyT=t=>`<div class="pvEmpty">${t}</div>`;

// ---------------------------------------------------------------- 🌅 ภพประจำวัน: สุ่มจากเลขวัน (ทุกเครื่องได้ผลเดียวกัน) · ทุกคนเล่นภพเดียวกัน แข่งอันดับวันนี้
function seedR(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
function dayCfg(){const dt=new Date(Date.now()+7*3600e3).toISOString().slice(0,10),R=seedR('pv'+dt),pk=a=>a[Math.floor(R()*a.length)],ks=(O,b)=>Object.keys(O).filter(k=>avail(O[k],b)).sort();
 const b=pk(Object.keys(BASE).sort()),G=gen(b),fs=ks(FOC,b),f=[];while(f.length<2&&fs.length)f.push(fs.splice(Math.floor(R()*fs.length),1)[0]);
 const rs=ks(RUL,b).filter(k=>!RUL[k].rare),r=[pk(rs)],e=pk(ks(ERA,b)),st=pk(ks(STA,b).filter(k=>!(STA[k].t>0))),g=pk(Object.keys(GOAL).sort());
 return{b,f,r,e,st,g,col:pk(COLS),n:`โลกประจำวัน · ${FOC[f[0]].n}`.slice(0,40),d:`${BASE[b].ic} ${BASE[b].n}${e!=='none'?' ในยุค'+ERA[e].n:''}`.slice(0,70),v:{n:pk(G.vn),ep:pk(G.ve),tr:pk(Object.keys(VTR).sort()),rel:pk(Object.keys(VREL).sort())}}}
let dayP=null;
async function dayCard(){const el=$i('pvDay');if(!el)return;try{if(!dayP){const j=await api('pvday',{cfg:dayCfg()});if(j&&j.ok)dayP=j.P}}catch(e){}
 if(!dayP){el.remove();return}el.innerHTML=`<div class="pvDayH">🌅 โลกประจำวัน <small>ทุกคนเล่นโลกเดียวกัน · เปลี่ยนเที่ยงคืน</small></div><div class="pvItem" onclick="_pv.view('${E(dayP.c)}')">${cover(dayP)}</div>`}
// ---------------------------------------------------------------- หน้ารวม: 🔥 มาแรง · 🆕 ใหม่ · ⭐ แนะนำ · 📜 ของฉัน · (🛡️ รออนุมัติ = แอดมิน) · ตัวกรองโลก/เป้าหมาย
let tab=LSg('murim_pvTab','hot'),LST=[],FW='',FG='',FM='';
const played=()=>LSg('murim_pvPlayed',{});
const isUpd=P=>{const t=played()[P.c];return !!t&&(P.ver||1)>1&&(P.upt||0)>t};
async function home(t){tab=t||tab;LSs('murim_pvTab',tab);
 const TB={hot:'🔥 มาแรง',new:'🆕 ใหม่',pick:'⭐ แนะนำ',mine:'📜 ของฉัน'};if(adm())TB.rev='🛡️ รออนุมัติ';
 const tb=k=>`<button type="button" class="pvTab${tab===k?' on':''}" onclick="_pv.home('${k}')">${TB[k]}</button>`;
 shell(`<h3>🏯 การสร้างโลก</h3><p class="pvSub">โลกที่ผู้เล่นออกแบบเองทุกโลกในเกม เล่นจนจบแล้วได้อันดับในโลกนั้น และกลายเป็น "คนรุ่นก่อน" ให้คนเล่นทีหลังเจอ</p>
  <div id="pvDay"></div>${wkCard()}<div class="pvTabs">${Object.keys(TB).map(tb).join('')}<button type="button" class="pvNew" onclick="_pv.make()">➕ สร้างโลก</button></div>
  <div class="pvFil" id="pvFil"></div><div id="pvList">${busyT('กำลังเปิดม้วนคัมภีร์…')}</div>`);
 try{dayCard()}catch(e){}
 let j=null;try{j=await api('pvls',{k:tab,key:ak()})}catch(e){}
 const L=$i('pvList');if(!L)return;
 if(!j||!j.ok){L.innerHTML=busyT('ต่อเซิร์ฟเวอร์ไม่ได้ ลองใหม่อีกครั้ง');return}
 if(tab==='mine'){seenMark(j.L);const tt=LSg('murim_pvTitles',[]);if(tt.length)L.insertAdjacentHTML('beforebegin',`<div class="pvTT">🏆 ฉายาจากการสร้างโลก: ${tt.slice(-12).reverse().map(x=>`<span title="${E(x.w)}">${E(x.t)}</span>`).join('')}</div>`)}
 LST=j.L;list()}
function list(){const L=$i('pvList');if(!L)return;const fl=$i('pvFil');
 if(fl){const ws=[...new Set(LST.map(P=>P.b))],gs=[...new Set(LST.map(P=>P.g))];
  fl.innerHTML=LST.length>3?`<button type="button" class="${!FW?'on':''}" onclick="_pv.fil('w','')">ทุกโลก</button>${ws.map(w=>`<button type="button" class="${FW===w?'on':''}" onclick="_pv.fil('w','${w}')">${(BASE[w]||{}).ic||''} ${(BASE[w]||{}).n||w}</button>`).join('')}<span class="pvFs"></span>${gs.map(g=>GOAL[g]?`<button type="button" class="${FG===g?'on':''}" onclick="_pv.fil('g','${g}')">🎯 ${GOAL[g].n}</button>`:'').join('')}<span class="pvFs"></span>${Object.entries(MOOD).map(([k,n])=>`<button type="button" class="${FM===k?'on':''}" onclick="_pv.fil('m','${k}')">${n}</button>`).join('')}`:''}
 const topM=P=>{const m=P.md&&Object.entries(P.md).sort((a,c)=>c[1]-a[1])[0];return m&&m[1]?m[0]:''};const V=LST.filter(P=>(!FW||P.b===FW)&&(!FG||P.g===FG)&&(!FM||topM(P)===FM));
 if(!V.length){L.innerHTML=busyT(tab==='mine'?'ยังไม่มีโลกของคุณ<br><button type="button" class="pvGo" onclick="_pv.make()">➕ สร้างโลกแรก</button>':tab==='rev'?'ไม่มีโลกรออนุมัติ':LST.length?'ไม่มีโลกที่ตรงกับตัวกรอง':'ยังไม่มีโลกในหน้านี้<br>โลกแรกของเว็บอาจเป็นของคุณ<br><button type="button" class="pvGo" onclick="_pv.make()">➕ สร้างโลก</button>');return}
 L.innerHTML=V.map(P=>`<div class="pvItem" onclick="_pv.view('${E(P.c)}')">${cover(P)}${P.h?'<div class="pvHid">🚩 ถูกรายงานจนซ่อนจากหน้ารวม (เปิดผ่านลิงก์ได้เฉพาะคุณ)</div>':''}</div>`).join('')}
function fil(k,v){if(k==='w')FW=FW===v?'':v;else if(k==='m')FM=FM===v?'':v;else FG=FG===v?'':v;list()}
// 👤 หน้าคนสร้าง
async function prof(uh,un){window._pvPU={uh,un};shell(busyT('กำลังเปิดหน้าคนสร้าง…'));let j=null;try{j=await api('pvls',{k:'by',uh})}catch(e){}
 const L=(j&&j.L)||[],sum=k=>L.reduce((a,P)=>a+(P[k]|0),0);
 shell(`<button type="button" class="pvBack" onclick="_pv.home()">‹ หน้ารวม</button><h3>👤 ${E(un||'ผู้สร้าง')}</h3>
  ${(()=>{const pl=sum('pl'),B=[[10,'🥉 ผู้สร้างที่มีคนมาเยือน'],[100,'🥈 ผู้สร้างที่มีคนรู้จัก'],[1000,'🥇 ผู้สร้างตำนาน']].filter(b=>pl>=b[0]);return B.length?`<div class="pvTT">${B.map(b=>`<span>${b[1]}</span>`).join('')}</div>`:`<p class="pvSub">ตราผู้สร้าง: มีคนเข้าเล่นครบ 10 / 100 / 1,000 คน</p>`})()}<div class="pvStat"><div><b>${L.length}</b><small>โลก</small></div><div><b>${fmt(sum('pl'))}</b><small>เข้าเล่น</small></div><div><b>${fmt(sum('fin'))}</b><small>เล่นจบ</small></div><div><b>${fmt(sum('lk'))}</b><small>❤️ ถูกใจ</small></div></div>
  ${L.length?L.map(P=>`<div class="pvItem" onclick="_pv.view('${E(P.c)}')">${cover(P)}</div>`).join(''):busyT('ยังไม่มีโลกที่เปิดอยู่')}`)}

// ---------------------------------------------------------------- หน้าโลก
let cur=null,VS=null;
async function view(c,vs){shell(busyT('กำลังเปิดโลก…'));let j=null;try{j=await api('pvget',{c,vs:vs||undefined,key:ak()})}catch(e){}
 if(!j||!j.ok){shell(`<h3>🏯 การสร้างโลก</h3>${busyT(j&&j.hid?'โลกนี้ถูกซ่อนเพราะมีคนรายงาน':'ไม่พบโลกนี้ อาจถูกลบหรือหมดอายุแล้ว')}<button type="button" class="pvGo" onclick="_pv.home()">กลับหน้ารวม</button>`);return}
 cur=j;const P=j.P;inj(P.x);if(j.vs){VS={c:P.c,n:j.vs.n,a:j.vs.a,sc:j.vs.sc,ok:j.vs.ok,g:P.g};LSs('murim_pvVs',VS)}
 const top=j.top.length?`<ol class="pvTop">${j.top.slice(0,10).map(x=>`<li class="${x.me?'me':''}"><b>${E(x.n)}</b>${x.tt?` <span class="pvTt">🏆 ${E(x.tt)}</span>`:''}${x.ep?` <small>${E(x.ep)}</small>`:''}<span>${scTxt(P.g,x)}</span>${x.c?`<em>${E(x.c)}</em>`:''}</li>`).join('')}</ol>`:'<p class="pvSub">ยังไม่มีใครเล่นจบ คนแรกจะได้ชื่ออยู่บนสุด และกลายเป็นศิลาจารึกให้คนต่อๆ ไปเจอ</p>';
 const era=P.e&&ERA[P.e]&&P.e!=='none'?`<li>${ERA[P.e].ic} <b>ยุค${ERA[P.e].n}</b> — ${ERA[P.e].d}</li>`:'';
 const gl=GOAL[P.g]?`<li>🎯 <b>เป้าหมาย: ${gN(P)}</b> — ${gD(P)}${P.x&&P.x.ttl?` · ทำสำเร็จได้ฉายา <b>「${E(P.x.ttl)}」</b>`:''}</li>`:'';
 const vl=P.v&&P.v.n?`<li>👹 <b>ตัวร้าย ${E(P.v.n)}</b> — จะโผล่ในชีวิตคุณหลายครั้ง แต่ละครั้งคุณเลือกได้ว่าจะเป็นศัตรู เพื่อน หรือเข้าใจเขา ตอนจบจึงไม่เหมือนกัน${P.vk?` · <b>ถูกปราบในโลกนี้มาแล้ว ${fmt(P.vk)} ครั้ง เขาแข็งขึ้นทุกครั้ง</b>`:''}</li>`:'';
 const x=P.x||{},extra=[x.cap?`<li>⏳ <b>อายุขัยสูงสุด ${x.cap} ปี</b></li>`:'',x.tw&&ERA[x.tw.e]?`<li>🌀 <b>มีจุดหักมุมกลางชีวิต</b> — ไม่บอกว่าเมื่อไหร่</li>`:'',P.evn&&P.eva?`<li>✍️ <b>เหตุการณ์ที่ผู้สร้างเขียนเอง ${P.evn} เรื่อง</b></li>`:'',(x.cs||[]).length?`<li>📊 <b>ค่าพิเศษ:</b> ${x.cs.map(c=>E((c.ic||'')+' '+c.n)).join(' · ')}</li>`:'',(x.sf||[]).length?`<li>🎴 <b>ชะตาให้เลือก ${x.sf.length} แบบ</b></li>`:'',(x.fa||[]).length?`<li>🚩 <b>ฝ่าย:</b> ${x.fa.map(f=>E((f.ic||'')+' '+f.n)).join(' · ')}</li>`:'',(x.rl||[]).length?`<li>🔮 <b>ของวิเศษ ${x.rl.length} ชิ้น</b> ซ่อนอยู่ในโลก</li>`:'',(x.mg||[]).length?`<li>🎮 <b>มินิเกม:</b> ${x.mg.map(q=>E(q.t)).join(' · ')}</li>`:'',(x.ends||[]).length?`<li>🏁 <b>ตอนจบ ${x.ends.length+1} แบบ</b></li>`:''].join('');
 const loP=String(x.lo||'').split(/\n\s*\n/).filter(t=>t.trim()),lore=loP.length?`<div class="pvLoV pvLoV1"><b>📖 เกี่ยวกับโลกนี้</b><p>${E(loP[0]).replace(/\n/g,'<br>')}</p>${loP.length>1?`<details><summary>อ่านต่อ</summary>${loP.slice(1).map(t=>`<p>${E(t).replace(/\n/g,'<br>')}</p>`).join('')}</details>`:''}</div>`:'';
 const mdv=P.md?Object.entries(MOOD).filter(([k])=>P.md[k]).map(([k,n])=>`<span>${n} ${fmt(P.md[k])}</span>`).join(''):'';
 const stv=j.st&&j.st.n?stBox(P,j):'';
 const cov=coBox(P),rmx=P.mine?'':rmxBox(P,j),mpv=(x.pl||[]).length?`<h4>🗺️ แผนที่โลก</h4>${mapV(x)}`:'';
 const scv=x.sc?(()=>{const A=((LSg('murim_pvClue',{})||{})[P.c])||[],n=(x.sc.k||[]).filter(Boolean).length;return`<div class="pvUpd">🧩 ความลับ「${E(x.sc.n)}」 · คุณเก็บเบาะแสได้ ${A.length}/${n}${A.length>=n?' · ✅ เปิดตอนจบลับแล้ว':''}</div>`})():'';
 const rvv=(j.rv||[]).map((v,i)=>[v,i]).filter(z=>z[0]&&RVW[z[1]]).sort((a,b)=>b[0]-a[0]).slice(0,4).map(([v,i])=>`<span>${RVW[i]} ${fmt(v)}</span>`).join('');
 const rules=(P.r||[]).map(k=>RUL[k]?`<li>${RUL[k].ic} <b>${RUL[k].n}</b> — ${RUL[k].d}</li>`:'').join('');
 const foc=(P.f||[]).map(k=>FOC[k]?`<li>${FOC[k].ic} <b>${FOC[k].n}</b> — ${FOC[k].d}</li>`:'').join('');
 const upd=(P.ver||1)>1?`<div class="pvUpd${isUpd(P)?' new':''}">🆕 อัปเดตครั้งที่ ${P.ver-1} · ${ago(P.upt)}${P.upn?` — ${E(P.upn)}`:''}</div>`:'';
 const vsb=VS&&VS.c===P.c?`<div class="pvVs">⚔️ คำท้าจาก <b>${E(VS.n)}</b>: ${scTxt(P.g,VS)} — เล่นจบแล้วจะเทียบผลให้</div>`:'';
 const admB=adm()?`<div class="pvFoot"><button type="button" onclick="_pv.pick2(0)">⭐ ปักแนะนำ</button><button type="button" onclick="_pv.pick2(1)">ถอนแนะนำ</button>${P.evn&&!P.eva?`<button type="button" onclick="_pv.rev(0)">✅ อนุมัติเหตุการณ์</button><button type="button" onclick="_pv.rev(1)">❌ ไม่อนุมัติ</button>`:''}</div>${(j.ev||[]).length?`<div class="pvEvL">${j.ev.map(e=>`<div><b>${E(e.t)}</b><p>${E(e.x)}</p>${e.o.map(o=>`<small>• ${E(o.t)} (${o.k})${o.l?' → '+E(o.l):''}</small>`).join('')}</div>`).join('')}</div>`:''}`:'';
 shell(`<button type="button" class="pvBack" onclick="_pv.home()">‹ หน้ารวม</button>${upd}${vsb}${cover(P,1)}
  ${P.fk?`<p class="pvSub">🔀 แตกมาจาก「${E(P.fk.n)}」ของ ${E(P.fk.un||'นิรนาม')} · <a href="#" onclick="event.preventDefault();_pv.view('${E(P.fk.c)}')">ดูต้นฉบับ</a></p>`:''}
  <p class="pvSub"><a href="#" onclick="event.preventDefault();_pv.prof('${E(P.uh||'')}','${E((P.un||'').replace(/'/g,''))}')">👤 ดูโลกทั้งหมดของ ${E(P.un||'นิรนาม')}</a>${P.pl?` · 🌍 มีคนเกิดในโลกนี้แล้ว ${fmt(P.pl)} คน`:''}</p>
  ${mdv||rvv?`<div class="pvMdV">${rvv}${mdv}</div>`:''}${scv}${lore}${x.nx?`<p class="pvSub">📚 มีภาคต่อ — เล่นจบแล้วไปต่อได้</p>`:''}${(P.con||[]).length?`<p class="pvSub">🤝 ร่วมสร้างโดย ${P.con.map(E).join(', ')}</p>`:''}<ul class="pvRl">${gl}${vl}${era}${extra}${foc}${rules}</ul>${mpv}
  <div class="pvAct"><button type="button" class="pvGo" onclick="_pv.play()">▶ เกิดในโลกนี้</button><button type="button" onclick="_pv.share()">🔗 แชร์ลิงก์</button>${P.day?'':`<button type="button" onclick="_pv.fork()">🔀 แตกโลกนี้</button>`}</div>
  <h4>🏆 ${GOAL[P.g]&&P.g!=='power'?'อันดับ: '+gN(P):'คนที่ไปได้ไกลที่สุด'} <small>(${fmt(j.cnt)} คนเล่นจบ)</small></h4>${top}
  <div class="pvFoot">${P.mine?`<button type="button" onclick="_pv.make('${E(P.c)}')">✏️ แก้ไข / อัปเดต</button>${P.co?`<button type="button" onclick="_pv.coOut(-1)">🚪 เลิกร่วมสร้าง</button>`:`<button type="button" onclick="_pv.del()">🗑️ ลบโลก</button>`}`:`${(j.done||adm())&&!j.liked?`<button type="button" onclick="_pv.like()">❤️ ถูกใจโลกนี้</button>`:j.liked?'<span>❤️ คุณถูกใจแล้ว</span>':'<span class="pvSub">เล่นจบแล้วกดถูกใจได้</span>'}<button type="button" class="pvRep" onclick="_pv.rep()">🚩 รายงาน</button>`}</div>${stv}${cov}${rmx}${admB}`)}
// 📊 สถิติให้ผู้สร้าง (เห็นเฉพาะเจ้าของ)
function stBox(P,j){const st=j.st,n=st.n||0,x=P.x||{},bar=(l,v)=>`<div class="pvSB"><span>${l}</span><i><em style="width:${n?Math.round(v/n*100):0}%"></em></i><b>${n?Math.round(v/n*100):0}%</b></div>`;
 let h=`<h4>📊 สถิติโลกของคุณ <small>${fmt(n)} ชีวิต</small></h4><div class="pvStB"><p class="pvSub">ตายตอนอายุ</p>${['ต่ำกว่า 20','20–39','40–59','60–79','80+'].map((l,i)=>bar(l,st['a'+i]|0)).join('')}`;
 if((x.ends||[]).length)h+=`<p class="pvSub">ตอนจบที่ได้</p>${x.ends.map((e,i)=>bar('🏁 '+E(e.n||'ตอนจบ '+(i+1)),st['e'+i]|0)).join('')}${bar('ตอนจบปกติ',st['e-1']|0)}`;
 if((x.fa||[]).length)h+=`<p class="pvSub">ฝ่ายที่คนเลือก</p>${x.fa.map((f,i)=>bar(E((f.ic||'')+' '+f.n),st['f'+i]|0)).join('')}`;
 (x.mk||[]).forEach((q,i)=>{const p=st['kp'+i]|0;if(p){const w=Math.round((st['kw'+i]|0)/p*100);h+=`<p class="pvSub">🛠️ ${E((q.ic||'')+' '+q.n)} <small>(เล่น ${p} ครั้ง)</small></p><div class="pvSB"><span>คนชนะ</span><i><em style="width:${w}%"></em></i><b>${w}%</b></div>`}});
 (j.ev||[]).forEach((e,i)=>{const T=e.o.reduce((a,o,k)=>a+(st['p'+i+'_'+k]|0),0);if(!T)return;h+=`<p class="pvSub">✍️ ${E(e.t)} <small>(${T} ครั้ง)</small></p>${e.o.map((o,k)=>`<div class="pvSB"><span>${E(o.t)}</span><i><em style="width:${Math.round((st['p'+i+'_'+k]|0)/T*100)}%"></em></i><b>${Math.round((st['p'+i+'_'+k]|0)/T*100)}%</b></div>`).join('')}`});
 return h+'</div>'}
async function pick2(off){if(!cur)return;try{await api('pvpick',{c:cur.P.c,key:ak(),off:off?1:0});toast(off?'ถอนแนะนำแล้ว':'⭐ ปักแนะนำแล้ว')}catch(e){toast('ไม่สำเร็จ')}}
async function rev(no){if(!cur)return;try{await api('pvok',{c:cur.P.c,key:ak(),no:no?1:0});toast(no?'ไม่อนุมัติ · ล้างเหตุการณ์แล้ว':'✅ อนุมัติแล้ว');view(cur.P.c)}catch(e){toast('ไม่สำเร็จ')}}
function fork(){if(!cur)return;make(null,null,cur.P)}

// ---------------------------------------------------------------- สร้าง/แก้ไข: 🌱 โหมดง่าย (แม่แบบ/สุ่ม + ตั้งชื่อ) · 🛠️ โหมดละเอียด (ทุกอย่าง + ค่าขั้นสูง)
let F=null,MODE=LSg('murim_pvMode','easy');
const X0=()=>({sp:{pw:0,mp:0,int:0,cha:0,karma:0,fame:0},lg:['','',''],ic:'',it:{},ch:{rv:'',lv:'',dp:''},en:{ok:'',no:''},cap:0,tw:null,bgp:'',ttl:'',cs:[],ends:[],sf:[],gl:[],fa:[],rl:[],lo:'',mg:[],vq:['','','',''],vx:[],pl:[],rn:[],sa:0,gd:'',rc:null,pat:'',frm:'',ce:null,cst:null,cf:[],cr:[],cg:null,vrc:'',vtc:'',mk:[],op:['','',''],mu:{st:'',en:''},nx:'',sc:null,mp:''});
// 🧩 ชุดเล่าเรื่อง (จำนวนตามระดับ · ตรงกับ XL ใน api/online.js)
const XL=[{cs:2,ends:3,sf:3,gl:8,fa:3,rl:2,lo:600,mg:2,pl:3,vx:1,cf:2,cr:2,mk:2},{cs:2,ends:4,sf:3,gl:12,fa:4,rl:3,lo:900,mg:4,pl:4,vx:2,cf:2,cr:3,mk:3},{cs:2,ends:5,sf:3,gl:20,fa:4,rl:3,lo:1200,mg:6,pl:5,vx:2,cf:2,cr:3,mk:4},{cs:3,ends:6,sf:4,gl:30,fa:5,rl:4,lo:1600,mg:8,pl:6,vx:3,cf:3,cr:4,mk:5}];
const XAR=['cs','ends','sf','gl','fa','rl','mg','vx','pl','rn','cf','cr','mk'];
const XD={cs:()=>({n:'',ic:'🌀',v0:0}),ends:()=>({n:'',t:'',c:null}),sf:()=>({n:'',d:'',k:'good',s1:0}),gl:()=>({f:'',t:''}),fa:()=>({n:'',ic:'🚩',d:'',k:'good'}),rl:()=>({n:'',ic:'🔮',d:'',k:'power',a:0}),mg:()=>({g:'strike',t:'',x:'',w:'power',l:'bad'}),vx:()=>({n:'',ep:'',tr:'cunning',q:['','','']}),pl:()=>({n:'',ic:'📍',d:'',k:'good',px:20+Math.round(Math.random()*60),py:20+Math.round(Math.random()*60)}),rn:()=>({f:'',t:''}),cf:()=>({n:'',ic:'✨',d:''}),cr:()=>({n:'',ic:'📜',d:'',k:'bad',f:10}),mk:()=>({y:'beat',n:'',ic:'🎮',how:'',d:2,em:'',ob:'',r:8,w:'power',l:'bad',wl:'',ll:'',sy:['🔴','🔵','🟢','🟡'],qs:[{q:'',a:['','','',''],c:0}]})};
// 🎮 มินิเกมที่ใส่ในโลกได้ (เลือกจากของที่มีในเกม · ทุกตัวเล่นได้ทุกโลก)
const MGL={'⚔️ ต่อสู้':['strike','chain','dummy','svDuel','xpBridge','xpBlind','mxEdge','drTap','twBoss','crit'],'🧠 ใช้สมอง':['fgLock','fgCipher','fgLie','liar','future','stars','xwPairs','xpDiff','loopspot','poem','xpFill','xpTug'],'🎯 จังหวะ':['darts','furnace','breath','jar','incense','lpTick','xpBeat','mxLeaf','mxHum','drMash'],'🏃 หนี/เอาตัวรอด':['horse','climb','zbRun','hlEscape','torch','sneak','xlHeist','dmMeteor','noturn','bag'],'🎲 ดวงและชีวิต':['cards','xPok','xpRps','ugDeal','bargain','auction','drink','xpScratch','xCook','xFish','lantern','xpFeed']};
const mgN=id=>{try{const g=(window._mg2G||{})[id];if(g)return(g.ic||'🎮')+' '+(g.n||id)}catch(e){}return'🎮 '+id};
const mgSel=(v,on)=>`<select onchange="${on}">${F&&F.x&&(F.x.mk||[]).length?`<optgroup label="🛠️ มินิเกมที่คุณสร้าง">${F.x.mk.map((q,i)=>`<option value="k${i}"${v==='k'+i?' selected':''}>${E((q.ic||'🎮')+' '+(q.n||'มินิเกม '+(i+1)))}</option>`).join('')}</optgroup>`:''}${Object.entries(MGL).map(([h,L])=>`<optgroup label="${h}">${L.map(id=>`<option value="${id}"${v===id?' selected':''}>${E(mgN(id))}</option>`).join('')}</optgroup>`).join('')}</select>`;
// เงื่อนไขเหตุการณ์ / ตอนจบ
const ECK={'':'ไม่มีเงื่อนไข',loc:'📍 อยู่ที่',fame:'⭐ ชื่อเสียง ≥',mp:'💰 เงิน ≥',karma:'☯ กรรม ≥',karmal:'☯ กรรม ≤',int:'🧠 ปัญญา ≥',cha:'💬 เสน่ห์ ≥',vil:'👹 ตัวร้ายยังอยู่',twd:'🌀 หลังจุดหักมุม',fac:'🚩 อยู่ฝ่าย',cs1:'📊 ค่าพิเศษ 1 ≥',cs1l:'📊 ค่าพิเศษ 1 ≤',cs2:'📊 ค่าพิเศษ 2 ≥',cs2l:'📊 ค่าพิเศษ 2 ≤'};
const NCK={'':'ทุกกรณี',loc:'📍 อยู่ที่',goal:'🎯 ทำเป้าหมายสำเร็จ',nogoal:'🎯 ทำเป้าหมายไม่สำเร็จ',age:'⏳ อายุ ≥',agel:'⏳ ตายก่อนอายุ',vk:'👹 ปราบตัวร้ายได้',vr:'👹 ตัวร้ายกลับใจ',fac:'🚩 อยู่ฝ่าย',fame:'⭐ ชื่อเสียง ≥',karma:'☯ กรรม ≥',karmal:'☯ กรรม ≤',rl:'🔮 เจอของวิเศษ ≥',cs1:'📊 ค่าพิเศษ 1 ≥',cs1l:'📊 ค่าพิเศษ 1 ≤',cs2:'📊 ค่าพิเศษ 2 ≥',cs2l:'📊 ค่าพิเศษ 2 ≤'};
const PAT={'':'ไม่มีลาย',dots:'✨ ดาว',wave:'🌊 คลื่น',cloud:'☁️ เมฆมงคล',scale:'🐉 เกล็ด',grid:'🔲 ตาราง',crack:'⚡ รอยร้าว'},FRM={'':'ไม่มีกรอบ',gold:'👑 ทอง',jade:'🍃 หยก',blood:'🩸 เลือด',ink:'🖋️ หมึก',ice:'❄️ น้ำแข็ง'};
const CUSK=[['int','🧠 ปัญญา',20],['cha','💬 เสน่ห์',20],['karma','☯ กรรม',20],['fame','⭐ ชื่อเสียง',30],['hp','❤️ ชีวิต',30]];
const SAGE=[0,6,12,16,20,30],POW={1:['เบา',.5],2:['ปกติ',1],3:['แรง',1.7]};
const CNV=k=>!['','vil','twd','goal','nogoal','vk','vr'].includes(k);
const MOOD={fun:'😂 ฮา',sad:'😭 เศร้า',dark:'💀 โหด',twist:'🤯 หักมุม'};
const BGP={'':'ปกติ',night:'🌙 คืนเดือนมืด',dawn:'🌅 รุ่งสาง',snow:'❄️ หิมะ',neon:'🌃 นีออน',mist:'🌫️ หมอก',blood:'🩸 จันทร์เลือด',jade:'🍃 ป่าหยก'};
const EVK={good:'😇 ผลดี',bad:'💀 ผลร้าย',risk:'🎲 เสี่ยง (50/50)',money:'💰 ได้เงิน',power:'⚡ ได้พลัง',karma:'☯ กรรมดี',love:'💗 เสน่ห์/ความรัก',wise:'🧠 ปัญญา',fame:'⭐ ชื่อเสียง',cus:'✏️ กำหนดเอง',mg:'🎮 เล่นมินิเกม'},EVN=[3,5,8,10];
const SPK={pw:{ic:'⚡',n:'พลัง'},mp:{ic:'💰',n:'เงิน'},int:{ic:'🧠',n:'ปัญญา'},cha:{ic:'💬',n:'เสน่ห์'},karma:{ic:'☯',n:'กรรม'},fame:{ic:'⭐',n:'ชื่อเสียง'}},SPB=6;
const CIC=['🏯','🗡️','🐉','🌙','🔥','🌸','💀','👑','🌊','⚙️','🕯️','🧬','🐺','🎭','🌠','🏙️'];
function blank(b){return{c:'',n:'',d:'',b:b||'murim',f:[],r:[],st:'',bg:'',col:COLS[0],e:'none',g:'power',df:'normal',m:'',a:'',v:{n:'',ep:'',tr:'cruel',rel:'stranger'},x:X0(),ev:[],upn:'',fk:''}}
function xfill(x){const o=Object.assign(X0(),x||{});o.sp=Object.assign(X0().sp,(x||{}).sp||{});o.lg=((x||{}).lg||[]).concat(['','','']).slice(0,3);o.ch=Object.assign({rv:'',lv:'',dp:''},(x||{}).ch||{});o.en=Object.assign({ok:'',no:''},(x||{}).en||{});o.it=Object.assign({},(x||{}).it||{});XAR.forEach(k=>o[k]=Array.isArray((x||{})[k])?JSON.parse(JSON.stringify(x[k])):[]);o.lo=(x||{}).lo||'';o.vq=((x||{}).vq||[]).concat(['','','','']).slice(0,4);o.rc=(x||{}).rc?Object.assign({},x.rc):null;o.op=((x||{}).op||[]).concat(['','','']).slice(0,3);o.mu=Object.assign({st:'',en:''},(x||{}).mu||{});o.nx=(x||{}).nx||'';o.mp=(x||{}).mp||'';['ce','cst','cg','sc'].forEach(k=>o[k]=(x||{})[k]?JSON.parse(JSON.stringify(x[k])):null);return o}
// 📊 นับการใช้งาน (ครั้งเดียวต่อเหตุการณ์ต่อรอบเปิดเกม · เซิร์ฟเวอร์นับคนละครั้งต่อวัน)
const PVEV={};function pvEv(k){try{if(PVEV[k])return;PVEV[k]=1;api('pvan',{o:'ev',k}).catch(()=>{})}catch(e){}}
function make(c,b,fkP){pvEv('bopen');if(PV_ED.some(n=>!window['_'+n]))pvNeed(PV_ED).then(()=>{try{if(D.querySelector('#modal[data-k="pvE"]'))redraw()}catch(e){}});
 const src=fkP||(c&&cur&&cur.P&&cur.P.c===c?cur.P:null);
 if(src){const P=src;F=Object.assign(blank(P.b),{c:fkP?'':c,n:fkP?(P.n+' ภาค 2').slice(0,40):P.n,d:P.d,b:P.b,f:P.f.slice(),r:P.r.slice(),st:P.st,bg:P.bg,col:P.col,e:P.e||'none',g:P.g||'power',df:P.df||'normal',m:P.m||'',a:P.a||'',v:Object.assign({n:'',ep:'',tr:'cruel',rel:'stranger'},P.v||{}),fk:fkP?P.c:''});
  F.x=xfill(P.x);F.ev=fkP?[]:JSON.parse(JSON.stringify((cur&&cur.ev)||[]));if(fkP){MODE='adv';toast(`🔀 แตกจาก「${P.n}」 แก้ได้ทุกอย่าง ต้นฉบับจะขึ้นเครดิตให้`)}}
 else F=blank(b||F&&F.b);fix();draw()}
function keys(O){return Object.keys(O).filter(k=>avail(O[k],F.b))}
function fix(){const t=tier(),L0=LIM[t];F.f=F.f.filter(k=>FOC[k]&&avail(FOC[k],F.b)).slice(0,L0.f);F.r=F.r.filter(k=>RUL[k]&&avail(RUL[k],F.b)).slice(0,L0.r);
 if(!STA[F.st]||!avail(STA[F.st],F.b)||(STA[F.st].t||0)>t)F.st=keys(STA).find(k=>(STA[k].t||0)<=t)||'';if(!ERA[F.e]||!avail(ERA[F.e],F.b))F.e='none'}
// 🎲 สุ่มทั้งภพ
function rnd(keepB){const t=tier(),L0=LIM[t],pk=(O,n,ok)=>{const k=keys(O).filter(x=>!ok||ok(x));const r=[];while(r.length<n&&k.length)r.push(k.splice(Math.floor(Math.random()*k.length),1)[0]);return r};
 if(!keepB)F.b=rp(Object.keys(BASE));const G=gen(F.b);
 F.f=pk(FOC,Math.min(L0.f,1+Math.floor(Math.random()*L0.f)));F.r=pk(RUL,Math.floor(Math.random()*(L0.r+1)),k=>!RUL[k].rare||t>=3);
 F.st=rp(keys(STA).filter(k=>(STA[k].t||0)<=t));F.e=rp(keys(ERA));F.col=COLS[Math.floor(Math.random()*L0.c)];
 F.v={n:rp(G.vn),ep:rp(G.ve),tr:rp(Object.keys(VTR)),rel:rp(Object.keys(VREL))};F.g=rp(Object.keys(GOAL));
 {F.m=Math.random()<.6?rp(G.mn):'';F.a=Math.random()<.6?rp(G.an):''}F.df=rp(Object.keys(DIFF));
 F.n=`${FOC[F.f[0]].n}${F.e!=='none'?' · '+ERA[F.e].n:''}`.slice(0,40);F.d='';fix();draw();toast('🎲 สุ่มแล้ว ปรับต่อได้ทุกข้อ')}
// 📜 แม่แบบ (จาก pvw.js · window._pvT) — เลือกแล้วได้ภพที่คิดเรื่องมาให้ครบ แก้ต่อได้
function tpl(i){const T=(window._pvT||[]).filter(x=>x.b===F.b)[i];if(!T)return;const t=tier(),L0=LIM[t];
 F=Object.assign(blank(T.b),JSON.parse(JSON.stringify(T)));F.x=xfill(T.x);F.ev=[];F.v=Object.assign({n:'',ep:'',tr:'cruel',rel:'stranger'},T.v||{});
 fix();draw();toast(`📜 ใช้แม่แบบ「${T.n}」 แก้ต่อได้ทุกข้อ`)}
function setMode(m){pvEv(m==='easy'?'beasy':'badv');MODE=m;LSs('murim_pvMode',m);draw()}
function lockMsg(need){return`<span class="pvLk" role="button" tabindex="0" onclick="event.stopPropagation();_pv.lock(${need})">🔒 ${TN[need]}</span>`}
function draw(){inj(F.x);const t=tier(),L0=LIM[t],G=gen(F.b);
 const prev={...F,un:(LSg('murim_pname','')||'คุณ'),tr:t,pl:0,fin:0,lk:0,n:F.n||'ชื่อโลกของคุณ'};
 const opt=(grp,k,o,on,lock)=>`<button type="button" class="pvOp${on?' on':''}${lock?' lk':''}" onclick="_pv.pick('${grp}','${k}')"><b>${o.ic||''} ${o.n}</b>${o.d?`<small>${o.d}</small>`:''}${lock?lockMsg(lock):''}</button>`;
 const ops=(grp,O,sel,lk,all)=>Object.entries(O).filter(([k,o])=>all||avail(o,F.b)).map(([k,o])=>opt(grp,k,o,typeof sel==='function'?sel(k):sel===k,lk?lk(k,o):0)).join('');
 const inp=(k,ml,ph,v,need)=>need>t&&!/^(m|a|ve|bg|crv|clv|cdp|eok|eno|lg0|lg1)$/.test(k)?lockMsg(need):`<input maxlength="${ml}" placeholder="${ph}" value="${E(v)}" oninput="_pv.txt('${k}',this.value)">`;
 const cols=COLS.map((c,i)=>`<button type="button" class="pvCol${F.col===c?' on':''}" style="background:${c}" aria-label="สี ${i+1}" onclick="_pv.pick('col','${c}')">${i>=L0.c?'🔒':''}</button>`).join('');
 const T=(window._pvT||[]).filter(x=>x.b===F.b);
 const tpls=T.length?`<div class="pvTpl">${T.map((x,i)=>`<button type="button" onclick="_pv.tpl(${i})" style="--pvc:${x.col}"><b>${x.ic||BASE[x.b].ic} ${E(x.n)}</b><small>${E(x.d||'')}</small></button>`).join('')}</div>`:'';
 const headTop=`<button type="button" class="pvBack" onclick="_pv.home()">‹ หน้ารวม</button><h3>${F.c?'✏️ แก้ไขโลก':'➕ สร้างโลก'}</h3>
  <div class="pvMode"><button type="button" class="${MODE==='easy'?'on':''}" onclick="_pv.setMode('easy')">🌱 ง่าย</button><button type="button" class="${MODE==='adv'?'on':''}" onclick="_pv.setMode('adv')">🛠️ ละเอียด</button></div>
  <p class="pvSub">${MODE==='easy'?'เลือกโลก → ตัวช่วยสร้าง/แม่แบบ หรือกดสุ่ม → แตะของเด่นที่อยากมี → ตั้งชื่อและเล่าว่าโลกนี้เป็นยังไง → เปิดโลก · อยากแต่งละเอียดค่อยสลับไปโหมดละเอียด ของที่เลือกไว้ยังอยู่':`ระดับของคุณ: <b>${TN[t]}</b> · โลกพร้อมกัน ${L0.sl} · แนวเน้น ${L0.f} · กฎ ${L0.r} · ✏️ ทุกระดับพิมพ์เองได้${t<3?` · <a href="#" onclick="event.preventDefault();_pv.lock(${t+1})">ดูสิทธิ์ระดับถัดไป</a>`:''}`}</p>`;
 const worldPick=`
  <h4>🌍 โลก</h4>${(()=>{const C=PVCAT,ci=WCAT!=null?WCAT:Math.max(0,C.findIndex(c=>c[2].includes(F.b)));return`<div class="pvTw pvCat">${C.map((c,i)=>`<button type="button" class="${i===ci?'on':''}" onclick="_pv.wcat(${i})">${c[0]} ${c[1]} <small>${c[2].length}</small></button>`).join('')}</div><div class="pvOps pvW3">${C[ci][2].filter(k=>BASE[k]).map(k=>opt('b',k,BASE[k],F.b===k,0)).join('')}</div>`})()}
  ${F.b==='mw'?`<h4>🌀 โลกลับในยุคปัจจุบัน</h4><p class="pvSub">ยุคปัจจุบันซ่อนโลกลับไว้ 9 แบบ เลือกให้ชีวิตในโลกนี้เกิดมาในโลกลับนั้นเลย หรือปล่อยให้สุ่มตามเกม</p><div class="pvOps pvW3">${MWS.map(([k,ic,n,d])=>`<button type="button" class="pvOp${(F.x.ms||'')===k?' on':''}" onclick="_pv.xs('ms','${k}')"><b>${ic} ${n}</b><small>${d}</small></button>`).join('')}</div>`:''}
  ${F.b==='fan'?`<h4>🔮 แบบของโลกแฟนตาซี</h4><div class="pvOps pvW3">${FNS.map(([k,ic,n,d])=>`<button type="button" class="pvOp${(F.x.fs||'iso')===k?' on':''}" onclick="_pv.xs('fs','${k}')"><b>${ic} ${n}</b><small>${d}</small></button>`).join('')}</div>`:''}
  ${tpls?`<h4>📜 แม่แบบของ${BASE[F.b].n}</h4>${tpls}`:''}
  <button type="button" class="pvRnd" onclick="_pv.rnd(1)">🎲 สุ่มโลก${BASE[F.b].n}ให้ แล้วค่อยปรับ</button>`;
 const prevC=`<div class="pvPrev">${cover(prev,1)}</div>`;
 const head=headTop+worldPick+prevC;
 const name=`<h4>${MODE==='easy'?'2. ':'🎨 '}ชื่อและปก</h4>
  <label class="pvLb">ชื่อโลก${inp('n',40,G.ph[0],F.n,0)}</label>
  <label class="pvLb">คำโปรย (บรรทัดเดียวใต้ชื่อ)${inp('d',70,G.ph[1],F.d,0)}</label>${window._pv11?_pv11.box():''}
  ${MODE==='adv'?`<label class="pvLb">ภูมิหลังตัวละคร (ขึ้นตอนเริ่มชีวิต)${inp('bg',80,G.ph[2],F.bg,2)}</label>
  <div class="pvIc">${CIC.map(c=>`<button type="button" class="${F.x.ic===c?'on':''}" onclick="_pv.pick('ic','${c}')">${c}</button>`).join('')}<input class="pvIcI" maxlength="4" placeholder="✏️" value="${E(CIC.includes(F.x.ic)?'':F.x.ic||'')}" oninput="_pv.xs('ic',this.value)" aria-label="ไอคอนพิมพ์เอง"></div>`:''}
  <div class="pvCols">${cols}${t>=1?`<label class="pvColC" title="เลือกสีเอง">🎨<input type="color" value="${/^#[0-9a-f]{6}$/i.test(F.col)?F.col:'#c8553d'}" oninput="_pv.xs('col',this.value)"></label>`:''}</div>
  ${MODE==='adv'?`<p class="pvSub">🎨 ฉากหลังปก</p><div class="pvTw">${Object.entries(BGP).map(([k,n])=>`<button type="button" class="${(F.x.bgp||'')===k?'on':''}" onclick="_pv.xs('bgp','${k}')">${n}</button>`).join('')}</div>`:''}
  ${F.c?`<label class="pvLb">📝 บันทึกอัปเดต (คนที่เคยเล่นจะเห็น)<input maxlength="80" placeholder="เพิ่มตัวร้ายใหม่ ปรับยุคให้โหดขึ้น" value="${E(F.upn||'')}" oninput="_pv.txt('upn',this.value)"></label>`:''}
  <div id="pvErr" class="pvErr"></div>
  <div class="pvAct"><button type="button" class="pvGo" onclick="window._pv11?_pv11.pre():_pv.save()">${F.c?'💾 บันทึก + แจ้งอัปเดต':'🏯 เปิดโลก'}</button></div>`;
 if(MODE==='easy'){shell(introBar()+head+(window._pv11?_pv11.easyTop():'')+(window._pv3?_pv3.quick(1):'')+`<h4>เป้าหมายของโลก</h4><div class="pvOps">${ops('g',GOAL,F.g,0,1)}</div>`+(window._pv11?_pv11.easyFeat():'')+name);return}
 const sp=F.x.sp,used=Object.values(sp).reduce((a,v)=>a+Math.abs(v|0),0);
 const spRow=Object.entries(SPK).map(([k,o])=>`<div class="pvSp"><span>${o.ic} ${o.n}</span><button type="button" onclick="_pv.sp('${k}',-1)">−</button><b>${(sp[k]|0)>0?'+':''}${sp[k]|0}</b><button type="button" onclick="_pv.sp('${k}',1)">+</button></div>`).join('');
 const its=F.f.map(k=>`<div class="pvSp"><span>${FOC[k].ic} ${FOC[k].n}</span>${['เบา','ปกติ','หนัก'].map((n,i)=>`<button type="button" class="${(F.x.it[k]|0)===i-1?'on':''}" onclick="_pv.it('${k}',${i-1})">${n}</button>`).join('')}</div>`).join('');
 const SEC={
  world:`  <h4>แนวเน้น <small>${F.f.length}/${L0.f}</small></h4><p class="pvSub">เหตุการณ์ชุดเฉพาะของแนวนี้จะออกตลอดชีวิต หลายเรื่องแตกเป็นหลายตอนตามที่เลือก</p><div class="pvOps">${ops('f',FOC,k=>F.f.includes(k))}</div>${xCF()}
  <h4>ยุคของโลก</h4><div class="pvOps">${ops('e',ERA,F.e)}</div>${xCE()}
  <h4>กฎพิเศษ <small>${F.r.length}/${L0.r}</small></h4><div class="pvOps">${ops('r',RUL,k=>F.r.includes(k),(k,o)=>o.rare&&t<3?3:0)}</div>${xCR()}
  <h4>ความยาก</h4><div class="pvOps">${ops('df',DIFF,F.df,k=>0,1)}</div>
  ${its?`<p class="pvSub" style="margin-top:10px">🌀 ความถี่เหตุการณ์ของแต่ละแนว</p><div class="pvSpG">${its}</div>`:''}
  <p class="pvSub" style="margin-top:10px">📜 ตำนานของโลก — ประโยคสั้นๆ ที่คนในโลกเล่าต่อกัน จะโผล่ระหว่างชีวิตทีละประโยค</p>
  ${[0,1,2].map(i=>i>(t>=2?2:t>=1?1:0)?'':`<label class="pvLb">${inp('lg'+i,60,G.ph[3+i]||G.ph[3],F.x.lg[i]||'',0)}</label>`).join('')}
  <p class="pvSub" style="margin-top:10px">⏳ อายุขัยสูงสุดในโลกนี้ (0 = ไม่จำกัด · 15–300)</p>${numIn('cap',F.x.cap|0,0,300)}
  <p class="pvSub" style="margin-top:10px">🌀 จุดหักมุม — ถึงอายุนี้ ยุคของโลกจะเปลี่ยนกะทันหัน (คนเล่นไม่รู้ล่วงหน้า)</p>
  ${numIn('twa',(F.x.tw||{}).a|0,0,150,'อายุที่เกิด (0 = ไม่มี)')}
  ${F.x.tw&&F.x.tw.a?`<div class="pvOps" style="margin-top:6px">${keys(ERA).filter(k=>k!=='none'&&k!==F.e).map(k=>opt('twe',k,ERA[k],F.x.tw.e===k,0)).join('')}</div>`:''}
  `,
  char:`  <h4>ชะตาเริ่มต้น</h4><div class="pvOps">${ops('st',STA,F.st,(k,o)=>0)}</div>${xCST()}
  <p class="pvSub">🎲 แต้มชะตาตอนเกิด ใช้ไป ${used}/${SPB} · ลดเป็นติดลบได้ (ไม่ได้แต้มคืน) ไว้ทำโลกโหด</p><div class="pvSpG">${spRow}</div>
  <h4>ตัวละครของคุณ</h4>
  <label class="pvLb">${G.mic} ${G.mlb}${inp('m',20,G.mn[0],F.m,1)}</label>
  <label class="pvLb">🤝 คนสำคัญ (เพื่อน/คนรัก)${inp('a',20,G.an[0],F.a,1)}</label>
  <h4>👥 ตัวละครเพิ่ม</h4>${t>=0?`<p class="pvSub">ตั้งชื่อแล้วตัวละครนี้จะมีเรื่องของตัวเองในชีวิตคนเล่น</p>
  <label class="pvLb">⚡ คู่แข่ง<input maxlength="20" placeholder="หลินเฟย" value="${E(F.x.ch.rv)}" oninput="_pv.txt('crv',this.value)"></label>
  <label class="pvLb">💗 คนรัก<input maxlength="20" placeholder="เสี่ยวเหมย" value="${E(F.x.ch.lv)}" oninput="_pv.txt('clv',this.value)"></label>
  <label class="pvLb">🧒 ลูกศิษย์<input maxlength="20" placeholder="อาจื่อ" value="${E(F.x.ch.dp)}" oninput="_pv.txt('cdp',this.value)"></label>`:''}
  `,
  vil:`  <h4>👹 ตัวร้ายประจำโลก</h4><p class="pvSub">โผล่ 4 ช่วงของชีวิต คนเล่นเลือกได้ว่าจะเป็นศัตรู เพื่อน หรือเข้าใจเขา ตอนจบจึงต่างกัน (เว้นชื่อว่าง = ไม่มีตัวร้าย)</p>
  <label class="pvLb">ชื่อตัวร้าย${inp('vn',20,G.vn[0],F.v.n,0)}</label>
  <label class="pvLb">ฉายา${inp('ve',20,G.ve[0],F.v.ep,1)}</label>
  <div class="pvOps">${ops('vt',VTR,F.v.tr,0,1)}</div>
  <p class="pvSub" style="margin-top:8px">เขาเป็นอะไรกับคุณ</p><div class="pvOps">${Object.entries(VREL).map(([k,o])=>opt('vr',k,{n:G.rel[k]||o.n},F.v.rel===k,0)).join('')}</div><label class="pvLb">✏️ หรือเขียนเอง (ทับตัวเลือกข้างบน)<input maxlength="30" placeholder="พี่ชายฝาแฝดที่ถูกพรากไปตอนเกิด" value="${E(F.x.vrc||'')}" oninput="_pv.xs2('vrc',this.value)"></label><label class="pvLb">✏️ นิสัยของเขา (เขียนเอง)<input maxlength="90" placeholder="ยิ้มทุกครั้งที่โกหก และไม่เคยลืมหนี้" value="${E(F.x.vtc||'')}" oninput="_pv.xs2('vtc',this.value)"></label>
  `,
  goal:`  <h4>🎯 เป้าหมายของโลก</h4><p class="pvSub">อันดับในโลกนี้นับตามเป้าหมาย</p><div class="pvOps">${ops('g',GOAL,F.g,0,1)}</div><label class="pvLb">✏️ ตั้งชื่อเป้าหมายเอง (วิธีนับอันดับใช้แบบที่เลือกข้างบน)<input maxlength="24" placeholder="${E(GOAL[F.g]?GOAL[F.g].n:'')}" value="${E((F.x.cg||{}).n||'')}" oninput="_pv.xs2('cgn',this.value)"></label><label class="pvLb">คำอธิบายเป้าหมาย<input maxlength="90" value="${E((F.x.cg||{}).d||'')}" oninput="_pv.xs2('cgd',this.value)"></label>
  <h4>🏁 ตอนจบ & ฉายา</h4>
  <label class="pvLb">🏆 ฉายาให้คนที่ทำเป้าหมายสำเร็จ<input maxlength="16" placeholder="ผู้รอดจากจอกพิษ" value="${E(F.x.ttl||'')}" oninput="_pv.txt('ttl',this.value)"></label>
  ${t>=0?`<label class="pvLb">✅ ประโยคตอนจบเมื่อทำสำเร็จ<input maxlength="90" placeholder="และแล้วเมืองนี้ก็ได้ดื่มเหล้าโดยไม่ต้องกลัวอีก" value="${E(F.x.en.ok)}" oninput="_pv.txt('eok',this.value)"></label>
  <label class="pvLb">❌ ประโยคตอนจบเมื่อไม่สำเร็จ<input maxlength="90" placeholder="จอกสุดท้ายยังวางอยู่บนโต๊ะ รอคนต่อไป" value="${E(F.x.en.no)}" oninput="_pv.txt('eno',this.value)"></label>`:`<p class="pvSub">ประโยคตอนจบ 2 แบบ ${lockMsg(1)}</p>`}
  `,
  ev:`  <h4>✍️ เหตุการณ์ที่เขียนเอง <small>${F.ev.length}/${EVN[t]}</small></h4><p class="pvSub">เขียนเรื่องของโลกคุณเอง ต่อกันเป็นสายได้ (ตัวเลือกพาไปเรื่องถัดไป) · บันทึกแล้วขึ้นเกมทันที</p>${F.ev.length<EVN[t]?`<button type="button" class="pvSm" style="border-style:solid;font-size:14px;padding:9px 14px" onclick="_pv.evadd()">➕ ${F.ev.length?'เขียนเหตุการณ์ถัดไป':'เขียนเหตุการณ์แรก'}</button>`:`<p class="pvSub">ครบ ${EVN[t]} เรื่องของระดับนี้แล้ว · ใช้ 🧠 แท็บลึก (แม่แบบ ตารางสุ่ม ตัวละคร) เพิ่มเรื่องได้อีกโดยไม่นับโควตานี้</p>`}
  ${F.ev.map((e,i)=>`<div class="pvEvE"><div class="pvEvH"><b>เรื่องที่ ${i+1}${e.cr?` <small class="pvCr">🔀 จาก「${E(e.cr.n)}」ของ ${E(e.cr.un)}</small>`:''}</b><button type="button" onclick="_pv.evx(${i})">🗑️</button></div>
   <input maxlength="40" placeholder="หัวเรื่อง เช่น 🍶 จอกที่สามสิบ" value="${E(e.t)}" oninput="_pv.evs(${i},'t',this.value)">
   <textarea maxlength="220" rows="3" placeholder="เกิดอะไรขึ้น เขียนให้คนเล่นต้องตัดสินใจ" oninput="_pv.evs(${i},'x',this.value)">${E(e.x)}</textarea>
   <div class="pvEvO"><label class="pvLb">ตั้งแต่อายุ<input type="number" min="0" max="120" value="${e.a|0}" oninput="_pv.evs(${i},'a',+this.value||0)"></label>
   <label class="pvLb">ถึงอายุ (0 = ไม่จำกัด)<input type="number" min="0" max="150" value="${e.a2|0}" oninput="_pv.evs(${i},'a2',+this.value||0)"></label></div>
   <div class="pvEvO"><select onchange="_pv.evs(${i},'ck',this.value)">${Object.entries(ECK).map(([k,n])=>`<option value="${k}"${((e.c||{}).k||'')===k?' selected':''}>${cnN(k,n)}</option>`).join('')}</select>${e.c&&CNV(e.c.k)?(e.c.k==='fac'||e.c.k==='loc'?`<select onchange="_pv.evs(${i},'cv',this.value)">${(e.c.k==='fac'?F.x.fa:F.x.pl).map((f,j)=>`<option value="${j}"${(e.c.v|0)===j?' selected':''}>${E((f.ic||'')+' '+(f.n||'ที่ '+(j+1)))}</option>`).join('')}</select>`:`<input type="number" value="${e.c.v|0}" oninput="_pv.evs(${i},'cv',this.value)">`):''}</div>
   <label class="pvChk"><input type="checkbox"${e.ch?' checked':''} onchange="_pv.evs(${i},'ch',this.checked?1:0)"> 🔗 เกิดเฉพาะเมื่อมีเรื่องก่อนหน้าพามา (ภาคต่อ)</label>
   ${e.o.map((o,k)=>`<div class="pvEvO"><input maxlength="40" placeholder="ตัวเลือก ${k+1}" value="${E(o.t)}" oninput="_pv.evo(${i},${k},'t',this.value)"><select onchange="_pv.evo(${i},${k},'k',this.value)">${Object.entries(EVK).map(([kk,n])=>`<option value="${kk}"${o.k===kk?' selected':''}>${n}</option>`).join('')}</select>
    <input maxlength="90" placeholder="ผลที่เกิดขึ้น (ไม่ใส่ก็ได้)" value="${E(o.l||'')}" oninput="_pv.evo(${i},${k},'l',this.value)">
    ${o.k==='cus'?`<div class="pvEvF pvCus">${CUSK.map(([kk,n,m])=>`<label>${n}<input type="number" min="${-m}" max="${m}" value="${(o.fx||{})[kk]|0}" oninput="_pv.evf(${i},${k},'${kk}',this.value)"></label>`).join('')}</div>`:''}
    ${o.k!=='mg'&&o.k!=='cus'?`<div class="pvTw pvEvF">${[1,2,3].map(v=>`<button type="button" class="${(o.p||2)===v?'on':''}" onclick="_pv.evo(${i},${k},'p',${v})">${POW[v][0]}</button>`).join('')}</div>`:''}
    ${o.k==='mg'?`<div class="pvEvF">${mgSel(o.g||'strike',`_pv.evo(${i},${k},'g',this.value)`)}</div>`:''}
    ${F.x.sc&&F.x.sc.k&&F.x.sc.k.some(Boolean)?`<div class="pvEvF"><select onchange="_pv.evo(${i},${k},'cl',+this.value)"><option value="-1">🧩 ไม่ให้เบาะแส</option>${F.x.sc.k.map((z,j)=>z?`<option value="${j}"${(o.cl==null?-1:o.cl)===j?' selected':''}>🧩 ให้เบาะแส: ${E(z)}</option>`:'').join('')}</select></div>`:''}
    <div class="pvEvF"><select onchange="_pv.evo(${i},${k},'nx',+this.value)"><option value="-1">↳ จบเรื่องนี้</option>${F.ev.map((q,j)=>j===i?'':`<option value="${j}"${(o.nx==null?-1:o.nx)===j?' selected':''}>↳ ต่อเรื่องที่ ${j+1}${q.t?' '+E(q.t.slice(0,14)):''}</option>`).join('')}</select>${F.x.cs.map((c,ci)=>`<span class="pvCsI">${E(c.ic||'📊')}<input type="number" min="-20" max="20" value="${(ci?o.s2:o.s1)|0}" title="${E(c.n)}" oninput="_pv.evo(${i},${k},'s${ci+1}',+this.value)"></span>`).join('')}</div></div>`).join('')}
   ${e.o.length<3?`<button type="button" class="pvSm" onclick="_pv.evo(${i},${e.o.length},'add')">➕ ตัวเลือกที่ ${e.o.length+1}</button>`:''}
   <button type="button" class="pvSm" onclick="_pv.evs(${i},'_v',${e._v?0:1})">👁️ ${e._v?'ซ่อนตัวอย่าง':'ดูตัวอย่าง'}</button>${e._v?evPrev(e):''}</div>`).join('')}
  `,
 };
 const ST=story(t);SEC.ev=rmxEd()+SEC.ev;SEC.world=worldPick+SEC.world+xWorld();SEC.char+=xChar();SEC.vil+=xVil();SEC.goal+=ST.goal;SEC.sys=ST.sys;SEC.mg=ST.mg;SEC.goal+=xSecret();SEC.look+=xOpen();SEC.look=name.split('\n  <div id="pvErr"')[0]+xLook()+(window._pv3?_pv3.fxSec():'')+ST.look;
 const TB={world:'🌍 โลก',char:'🧍 ตัวละคร',hero:'🦸 ตัวเอก',life:'🌍 มีชีวิต',pow:'⚡ พลัง',deep:'🏛️ ลึกซึ้ง',imag:'🌌 กฎโลก',adv2:'⚙️ ขั้นสูง',tool:'🧰 เครื่องมือ',vil:'👹 ตัวร้าย',goal:'🎯 เป้าหมาย',sys:'🧩 ระบบ',mg:'🎮 มินิเกม',ev:'✍️ เหตุการณ์',p3:'🧠 ลึก',look:'🎨 ปก & เผยแพร่'};try{SEC.life=window._pv5?pvCols(_pv5.sec()):'<p class="pvSub">กำลังโหลด…</p>';if(!window._pv5)wLoad('pv5').then(()=>{try{if(TAB==='life')redraw()}catch(e){}}).catch(()=>{})}catch(e){}try{SEC.tool=window._pv10e?pvCols(_pv10e.sec()):'<p class="pvSub">กำลังโหลด…</p>';if(!window._pv10e)wLoad('pv10e').then(()=>{try{if(TAB==='tool')redraw()}catch(e){}}).catch(()=>{})}catch(e){}try{SEC.adv2=window._pv9e&&window._pv9?pvCols(_pv9e.sec()):'<p class="pvSub">กำลังโหลด…</p>';if(!window._pv9e||!window._pv9)Promise.all([wLoad('pv9'),wLoad('pv9e')]).then(()=>{try{if(TAB==='adv2')redraw()}catch(e){}}).catch(()=>{})}catch(e){}try{SEC.imag=window._pv8?pvCols(_pv8.sec()):'<p class="pvSub">กำลังโหลด…</p>';if(!window._pv8)wLoad('pv8').then(()=>{try{if(TAB==='imag')redraw()}catch(e){}}).catch(()=>{})}catch(e){}try{SEC.deep=window._pv7?pvCols(_pv7.sec()):'<p class="pvSub">กำลังโหลด…</p>';if(!window._pv7)wLoad('pv7').then(()=>{try{if(TAB==='deep')redraw()}catch(e){}}).catch(()=>{})}catch(e){}try{SEC.pow=window._pv6?pvCols(_pv6.sec()):'<p class="pvSub">กำลังโหลด…</p>';if(!window._pv6)wLoad('pv6').then(()=>{try{if(TAB==='pow')redraw()}catch(e){}}).catch(()=>{})}catch(e){}try{SEC.hero=window._pv4?pvCols(_pv4.sec()):'<p class="pvSub">กำลังโหลด…</p>';if(!window._pv4)wLoad('pv4').then(()=>{try{if(TAB==='hero')redraw()}catch(e){}}).catch(()=>{})}catch(e){}try{SEC.p3=window._pv3?_pv3.sec():'<p class="pvSub">กำลังโหลด…</p>';if(window._pv3)SEC.world=_pv3.quick()+SEC.world;else wLoad('pv3').then(()=>{try{if(TAB==='p3'||TAB==='world')redraw()}catch(e){}}).catch(()=>{})}catch(e){}if(!TB[TAB])TAB='world';
 shell(`<div class="pvEd">${headTop}<nav class="pvNav">${Object.entries(TB).map(([k,n])=>`<button type="button" class="${TAB===k?'on':''}" onclick="_pv.etab('${k}')">${n}</button>`).join('')}</nav>
  ${introBar()}${draftBar()}<div class="pvEdB"><aside class="pvEdP">${prevC}<p class="pvSub">ตัวอย่างปกโลก</p></aside><div class="pvEdM" data-s="${TAB}"><button type="button" class="pvFill" onclick="_pv.fill('${TAB}')">🪄 เติมตัวอย่างในแท็บนี้</button>${SEC[TAB]}${(()=>{const K=Object.keys(TB),i=K.indexOf(TAB),n=K[i+1],p=K[i-1];return`<div class="pvNx" style="display:flex;gap:8px;justify-content:space-between;margin-top:18px">${p?`<button type="button" class="pvSm" onclick="_pv.etab('${p}')">‹ ${TB[p]}</button>`:'<span></span>'}${n?`<button type="button" class="pvSm" style="border-style:solid" onclick="_pv.etab('${n}')">หมวดถัดไป: ${TB[n]} ›</button>`:''}</div>`})()}</div></div>
  <div class="pvFt"><div id="pvErr" class="pvErr"></div><button type="button" onclick="_pv.test()">🧪 ทดลองเล่น</button><button type="button" class="pvGo" onclick="_pv.save()">${F.c?'💾 บันทึก + แจ้งอัปเดต':'🏯 เปิดโลก'}</button></div></div>`,'pvE')}
function xs(k,v){if(k==='ms'||k==='fs'){F.x[k]=String(v||'');return redraw()}if(k==='r2'){F.x.r2=+v?1:0;return redraw()}if(k==='cap'){v=Math.round(+v||0);F.x.cap=v>=15&&v<=(SAX()>80?20000:300)&&v>(F.x.sa|0)?v:0;return}if(k==='sa'){F.x.sa=Math.max(0,Math.min(SAX(),Math.round(+v||0)));if(F.x.cap&&F.x.cap<=F.x.sa)F.x.cap=0;return redraw()}if(k==='ic'){F.x.ic=String(v||'').slice(0,4);return}if(k==='col'){if(/^#[0-9a-f]{6}$/i.test(v))F.col=v;return}
 if(k==='twa'){v=Math.round(+v||0);if(v<5||v>150){F.x.tw=null;return}F.x.tw={a:v,e:(F.x.tw&&F.x.tw.e)||keys(ERA).filter(x=>x!=='none'&&x!==F.e)[0]||'none'};return redraw()}
 if(k==='rck'){F.x.rc=F.x.rc||{n:'',d:'',k:'power'};F.x.rc.k=v;return redraw()}if(k==='twa'){F.x.tw=v?{a:v,e:(F.x.tw&&F.x.tw.e)||keys(ERA).filter(x=>x!=='none'&&x!==F.e)[0]||'none'}:null}else F.x[k]=v;redraw()}
function evadd(){if(F.ev.length>=EVN[tier()])return;F.ev.push({t:'',x:'',a:0,o:[{t:'',k:'good',l:''},{t:'',k:'bad',l:''}]});redraw()}
function evf(i,k,f,v){const o=F.ev[i]&&F.ev[i].o[k];if(!o)return;o.fx=o.fx||{};const m=(CUSK.find(z=>z[0]===f)||[0,0,20])[2];o.fx[f]=Math.max(-m,Math.min(m,Math.round(+v||0)))}
function evx(i){F.ev.splice(i,1);F.ev.forEach(q=>q.o.forEach(o=>{if(o.nx===i)o.nx=-1;else if(o.nx>i)o.nx--}));redraw()}
function evs(i,k,v){const e=F.ev[i];if(!e)return;if(k==='ck'){e.c=v?{k:v,v:(e.c&&e.c.v)|0}:null;return redraw()}if(k==='cv'){if(e.c)e.c.v=+v||0;return}e[k]=v;if(k==='_v'||k==='ch')redraw()}
function evo(i,k,f,v){const e=F.ev[i];if(!e)return;if(f==='add'){if(e.o.length<3)e.o.push({t:'',k:'risk',l:''});redraw();return}const o=e.o[k];if(o){o[f]=v;if(f==='k'||f==='p'){if(v==='mg'&&!o.g)o.g='strike';redraw()}}}
function pick(g,k){const t=tier(),L0=LIM[t];
 if(g==='b'){F.b=k;fix()}else if(g==='e')F.e=k;else if(g==='vt')F.v.tr=k;else if(g==='vr')F.v.rel=k;else if(g==='ic')F.x.ic=F.x.ic===k?'':k;else if(g==='twe'){if(F.x.tw)F.x.tw.e=k;else if(k==='godup')return toast('ตั้งอายุจุดหักมุมก่อน')}
 else if(g==='g'){if(k==='villain'&&!(F.v.n||'').trim()){if(MODE==='easy'){F.v.n=rp(gen(F.b).vn);F.v.tr=rp(Object.keys(VTR))}else{toast('ตั้งชื่อตัวร้ายในข้อ 5 ก่อน');return}}F.g=k}
 else if(g==='df'){F.df=k}
 else if(g==='st'){F.st=k}
 else if(g==='col'){if(COLS.indexOf(k)>=L0.c)return lock(1);F.col=k}
 else{const A=F[g],M=g==='f'?L0.f:L0.r,o=(g==='f'?FOC:RUL)[k];if(!o)return;if(o.rare&&t<3)return lock(3);
  const i=A.indexOf(k);if(i>=0)A.splice(i,1);else{if(A.length>=M){if(M===1){A.length=0}else{toast(`เลือกได้ ${M} อย่าง${t<3?' · ระดับถัดไปเลือกได้มากขึ้น':''}`);return}}A.push(k)}}
 redraw()}
function redraw(){const m=D.querySelector('#modal'),sy=m?m.scrollTop:0;draw();try{const m2=D.querySelector('#modal');if(m2&&sy)m2.scrollTop=sy}catch(e){}}
function sp(k,d){const s0=F.x.sp,v=(s0[k]|0)+d;if(v<-3||v>4)return;const used=Object.entries(s0).reduce((a,[kk,x])=>a+Math.max(0,kk===k?v:(x|0)),0);if(used>SPB){toast(`แต้มชะตาเต็ม ${SPB} แต้ม`);return}s0[k]=v;redraw()}
function it(k,v){F.x.it[k]=v;redraw()}
function txt(k,v){if(k==='vn'){F.v.n=v;if(!v.trim()&&F.g==='villain')F.g='power'}else if(k==='ve')F.v.ep=v;else if(/^lg\d$/.test(k))F.x.lg[+k[2]]=v;else if(k==='crv')F.x.ch.rv=v;else if(k==='clv')F.x.ch.lv=v;else if(k==='cdp')F.x.ch.dp=v;else if(k==='eok')F.x.en.ok=v;else if(k==='eno')F.x.en.no=v;else if(k==='ttl')F.x.ttl=v;else if(k==='lo')F.x.lo=v;else if(/^vq\d$/.test(k))F.x.vq[+k[2]]=v;else if(k==='rcn'||k==='rcd'){F.x.rc=F.x.rc||{n:'',d:'',k:'power'};F.x.rc[k==='rcn'?'n':'d']=v}else F[k]=v;
 const p=D.querySelector('.pvPrev');if(p){const t=tier();p.innerHTML=cover({...F,un:(LSg('murim_pname','')||'คุณ'),tr:t,pl:0,fin:0,lk:0,n:F.n||'ชื่อโลกของคุณ'},1)}}
function lock(n){modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="pvW"><h3>🔒 สิทธิ์สร้างโลกของ${TN[n]}</h3>
  <ul class="pvRl">${[1,2,3].map(i=>`<li${i===n?' class="on"':''}><b>${TN[i]}</b> — โลกพร้อมกัน ${LIM[i].sl} · แนวเน้น ${LIM[i].f} · กฎ ${LIM[i].r}${i>=1?' · ชะตาเริ่มต้นทุกแบบ · ฉายาและความสัมพันธ์ของตัวร้าย · ตั้งชื่ออาจารย์/คนสำคัญ · ตำนานของโลก 1 ประโยค · สีปกครบ':''}${i>=2?' · เลือกความยาก · เขียนภูมิหลังเอง · ตำนานของโลก 3 ประโยค':''}${i>=3?' · กฎหายาก · 👑 บนปก':''}</li>`).join('')}</ul>
  <p class="pvSub">ได้แค่ความอิสระในการสร้าง คนเล่นทุกโลกได้รางวัลและคะแนนเท่ากันหมด</p>
  <div class="pvAct"><button type="button" class="pvGo" onclick="closeM();try{vipMenu()}catch(e){}">🏮 ดูผู้สนับสนุน</button>${F?'<button type="button" onclick="_pv.back()">กลับไปสร้าง</button>':''}</div></div>`)}
async function save(force){const er=$i('pvErr');const set=t=>{if(er)er.textContent=t};
 if(!force&&MODE==='adv'){const W=chk();if(W.length&&er){er.innerHTML=`<b>✅ ตรวจก่อนเปิด พบ ${W.length} จุด</b><ul class="pvChkL">${W.slice(0,8).map(w=>`<li>${E(w)}</li>`).join('')}</ul><button type="button" class="pvSm" onclick="_pv.save(1)">เปิดโลกเลย ไม่เป็นไร</button>`;return}}
 if((F.n||'').trim().length<2)return set('ตั้งชื่อโลกอย่างน้อย 2 ตัวอักษร');if(!F.f.length)return set('เลือกแนวเน้นอย่างน้อย 1 แนว');
 set('กำลังเปิดโลก…');let j=null;try{j=await api('pvnew',{key:ak(),x:{sp:F.x.sp,lg:F.x.lg.map(x=>(x||'').trim()),ic:F.x.ic,it:F.x.it,ch:F.x.ch,en:F.x.en,cap:F.x.cap|0,tw:F.x.tw,bgp:F.x.bgp,ttl:(F.x.ttl||'').trim(),cs:F.x.cs,ends:F.x.ends,sf:F.x.sf,gl:F.x.gl,fa:F.x.fa,rl:F.x.rl,lo:(F.x.lo||'').trim(),mg:F.x.mg,ce:F.x.ce&&F.x.ce.n?F.x.ce:null,cst:F.x.cst&&F.x.cst.n?F.x.cst:null,cf:F.x.cf,cr:F.x.cr,cg:F.x.cg&&F.x.cg.n?F.x.cg:null,vrc:F.x.vrc||'',vtc:F.x.vtc||'',mk:F.x.mk,op:F.x.op,mu:F.x.mu,mp:F.x.mp||'',nx:(F.x.nx||'').trim(),sc:F.x.sc&&F.x.sc.n?F.x.sc:null,vq:F.x.vq,vx:F.x.vx,pl:F.x.pl,rn:F.x.rn.filter(q=>q.t&&q.t.trim()),sa:F.x.sa|0,gd:F.x.gd||'',r2:F.x.r2?1:0,p3:F.x.p3||null,hr:F.x.hr||null,w5:F.x.w5||null,p6:F.x.p6||null,p7:F.x.p7||null,p8:F.x.p8||null,p9:F.x.p9||null,p10:F.x.p10||null,fx:F.x.fx||null,ms:F.x.ms||'',fs:F.x.fs||'',rc:F.x.rc&&F.x.rc.n?F.x.rc:null,pat:F.x.pat||'',frm:F.x.frm||''},ev:F.ev.filter(e=>e.t.trim()&&e.x.trim()&&e.o.filter(o=>o.t.trim()).length>=2).map(({_v,...e})=>e),upn:(F.upn||'').trim(),fk:F.fk||'',c:F.c,n:F.n.trim(),d:(F.d||'').trim(),b:F.b,f:F.f,r:F.r,st:F.st||'',bg:(F.bg||'').trim(),col:F.col,un:LSg('murim_pname','')||'',e:F.e,g:F.g,df:F.df,m:(F.m||'').trim(),a:(F.a||'').trim(),v:{n:(F.v.n||'').trim(),ep:(F.v.ep||'').trim(),tr:F.v.tr,rel:F.v.rel}})}catch(e){}
 if(!j||!j.ok){return set(j&&j.err==='slot'?`โลกของคุณเต็มโควตาแล้ว (${j.sl} โลก) ลบโลกเก่าในแท็บ "ของฉัน" ก่อน`:j&&j.err==='name'?'ชื่อนี้ใช้ไม่ได้ ลองชื่ออื่น':j&&j.rate?'ช้าลงหน่อย รอสักครู่แล้วกดอีกครั้ง':'บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง')}
 wkAdd('make');draftDel(F.c);draftDel('new');DS='';const link=location.origin+'/?pv='+j.c;
 shell(`<h3>🏯 โลกเปิดแล้ว</h3>${cover(Object.assign({},j.P,{tr:j.P.tr}),1)}
  <p class="pvSub">ส่งลิงก์ให้เพื่อน หรือรอให้คนเจอในหน้ารวม เมื่อมีคนเล่นจบ คุณจะเห็นตัวเลขขึ้นตอนเปิดเกมครั้งถัดไป</p>
  <div class="pvLink"><input readonly value="${E(link)}" onclick="this.select()"><button type="button" onclick="_pv.copy('${E(link)}')">คัดลอก</button></div>
  <div class="pvAct"><button type="button" class="pvGo" onclick="_pv.view('${E(j.c)}')">ดูหน้าโลก</button><button type="button" onclick="_pv.home('mine')">โลกของฉัน</button></div>`)}
function copy(t){try{navigator.clipboard.writeText(t).then(()=>toast('คัดลอกลิงก์แล้ว'),()=>toast(t))}catch(e){toast(t)}}
async function share(){if(!cur)return;const P=cur.P,u=location.origin+'/?pv='+P.c,t=`🏯 ${P.n} — การสร้างโลกใน 1 ใน นวนิยาย${P.d?' · '+P.d:''}`;
 try{if(navigator.share){await navigator.share({title:P.n,text:t,url:u});return}}catch(e){if(e&&e.name==='AbortError')return}copy(u)}
async function like(){if(!cur)return;try{const j=await api('pvlike',{c:cur.P.c,key:ak()});if(j&&j.ok){toast('❤️ ถูกใจแล้ว');wkAdd('like');view(cur.P.c)}else toast(j&&j.need?'เล่นโลกนี้จนจบก่อนถึงจะกดถูกใจได้':'ไม่สำเร็จ')}catch(e){toast('ไม่สำเร็จ')}}
async function rep(){if(!cur)return;if(!confirm('รายงานโลกนี้ว่าไม่เหมาะสม?\n(มีคนรายงานครบ 3 คน โลกจะถูกซ่อนจากหน้ารวม)'))return;try{await api('pvrep',{c:cur.P.c});toast('🚩 รับรายงานแล้ว ขอบคุณ')}catch(e){toast('ไม่สำเร็จ')}}
async function del(){if(!cur)return;if(!confirm(`ลบโลก「${cur.P.n}」? อันดับและสถิติทั้งหมดจะหายไป`))return;try{const j=await api('pvdel',{c:cur.P.c});if(j&&j.ok){toast('ลบแล้ว');home('mine')}else toast('ลบไม่สำเร็จ')}catch(e){toast('ลบไม่สำเร็จ')}}


// ---------------------------------------------------------------- 🧩 ชุดเล่าเรื่อง (โหมดละเอียด): ค่าพิเศษ · ชะตาให้เลือก · ฝ่าย · ของวิเศษ · มินิเกม · คำเรียก · ตอนจบ · คัมภีร์
function cnN(k,n){const m=/^cs([12])/.exec(k);if(m){const c=F&&F.x.cs[+m[1]-1];return c?n.replace('ค่าพิเศษ '+m[1],E((c.ic||'')+' '+(c.n||'ค่าพิเศษ '+m[1]))):''}if(k==='fac'&&!(F&&F.x.fa.length))return'';if(k==='loc'&&!(F&&F.x.pl.length))return'';return n}
function cnd(key,i,c,O){const k=(c||{}).k||'';return`<div class="pvEvO"><select onchange="_pv.xl('${key}',${i},'ck',this.value)">${Object.entries(O).map(([kk,n])=>{const l=cnN(kk,n);return l?`<option value="${kk}"${k===kk?' selected':''}>${l}</option>`:''}).join('')}</select>${c&&CNV(c.k)?(c.k==='fac'||c.k==='loc'?`<select onchange="_pv.xl('${key}',${i},'cv',this.value)">${(c.k==='fac'?F.x.fa:F.x.pl).map((f,j)=>`<option value="${j}"${(c.v|0)===j?' selected':''}>${E((f.ic||'')+' '+(f.n||'ที่ '+(j+1)))}</option>`).join('')}</select>`:`<input type="number" value="${c.v|0}" oninput="_pv.xl('${key}',${i},'cv',this.value)">`):''}</div>`}
const xi=(key,i,f,v,ph,ml)=>`<input maxlength="${ml}" placeholder="${ph}" value="${E(v||'')}" oninput="_pv.xl('${key}',${i},'${f}',this.value)">`;
const xsel=(key,i,f,v,O)=>`<select onchange="_pv.xl('${key}',${i},'${f}',this.value)">${Object.entries(O).filter(([k])=>k!=='mg').map(([k,n])=>`<option value="${k}"${v===k?' selected':''}>${n}</option>`).join('')}</select>`;
function xbox(key,t,title,sub,add,row,min){const A=F.x[key],M=XL[t][key];
 return`<h4>${title} <small>${A.length}/${M}</small></h4><p class="pvSub">${sub}</p>${A.map((q,i)=>`<div class="pvEvE"><div class="pvEvH"><b>${i+1}</b><button type="button" onclick="_pv.xl('${key}',${i},'del')">🗑️</button></div>${row(q,i)}</div>`).join('')}
 ${A.length<M?`<button type="button" class="pvRnd" onclick="_pv.xl('${key}',-1,'add')">➕ ${add}</button>`:t<3?`<p class="pvSub">เพิ่มได้อีกในระดับถัดไป ${lockMsg(t+1)}</p>`:''}${min&&A.length&&A.length<min?`<p class="pvSub">⚠️ ต้องมีอย่างน้อย ${min} อย่างถึงจะใช้ได้</p>`:''}`}
function story(t){const X=F.x,L=XL[t];
 const sys=`<p class="pvSub">ระบบเฉพาะของโลกคุณ ไม่ใส่ข้อไหนก็ได้</p>`
 +xbox('cs',t,'📊 ค่าพิเศษของโลก','ค่าที่มีแค่ในโลกนี้ เช่น ความบ้าคลั่ง ศรัทธา ความหิว โชว์บนแถบบนระหว่างเล่น (0–100) ตัวเลือกในเหตุการณ์ทำให้ขึ้นลง และใช้ตัดสินตอนจบได้','เพิ่มค่าพิเศษ',(q,i)=>`<div class="pvEvO">${xi('cs',i,'n',q.n,'ชื่อค่า เช่น ความบ้าคลั่ง',14)}${xi('cs',i,'ic',q.ic,'🌀',4)}</div><label class="pvLb">ค่าเริ่มต้น<input type="number" min="0" max="100" value="${q.v0|0}" oninput="_pv.xl('cs',${i},'v0',this.value)"></label>`)
 +xbox('sf',t,'🎴 ชะตาให้เลือกก่อนเริ่ม','ผู้เล่นเลือกหนึ่งชะตาตอนเด็ก เล่นซ้ำแล้วได้เรื่องต่างกัน','เพิ่มชะตา',(q,i)=>`${xi('sf',i,'n',q.n,'ชื่อชะตา เช่น ลูกคนรับใช้',20)}${xi('sf',i,'d',q.d,'คำอธิบายสั้นๆ',80)}<div class="pvEvO">${xsel('sf',i,'k',q.k,EVK)}${X.cs.length?`<span class="pvCsI">${E(X.cs[0].ic||'📊')}<input type="number" min="-20" max="20" value="${q.s1|0}" oninput="_pv.xl('sf',${i},'s1',this.value)"></span>`:''}</div>`,2)
 +xbox('fa',t,'🚩 ฝ่ายในโลก','อายุ 12 ผู้เล่นเลือกเข้าข้างหนึ่งฝ่าย เหตุการณ์และตอนจบแยกตามฝ่ายได้','เพิ่มฝ่าย',(q,i)=>`<div class="pvEvO">${xi('fa',i,'n',q.n,'ชื่อฝ่าย เช่น สมาคมเงา',20)}${xi('fa',i,'ic',q.ic,'🚩',4)}</div>${xi('fa',i,'d',q.d,'ฝ่ายนี้เป็นยังไง',80)}<div class="pvEvO"><small class="pvSm2">เข้าฝ่ายแล้วได้</small>${xsel('fa',i,'k',q.k,EVK)}</div>`,2)
 +xbox('rl',t,'🔮 ของวิเศษประจำโลก','ของที่ผู้เล่นมีโอกาสเจอระหว่างชีวิต เก็บไว้หรือปล่อยไปก็ได้','เพิ่มของวิเศษ',(q,i)=>`<div class="pvEvO">${xi('rl',i,'n',q.n,'ชื่อ เช่น กระจกแตกบานที่สาม',20)}${xi('rl',i,'ic',q.ic,'🔮',4)}</div>${xi('rl',i,'d',q.d,'หน้าตา/ตำนานของมัน',90)}<div class="pvEvO">${xsel('rl',i,'k',q.k,EVK)}<select onchange="_pv.xl('rl',${i},'a',this.value)">${[0,10,20,30,40,50,60].map(v=>`<option value="${v}"${(q.a|0)===v?' selected':''}>${v?'เจอตอนอายุ '+v:'เจอเมื่อไหร่ก็ได้'}</option>`).join('')}</select></div>`)
 +xbox('gl',t,'🔤 คำเรียกในโลกนี้','เปลี่ยนคำในบันทึกและเหตุการณ์ระหว่างเล่นโลกนี้ เช่น พลัง → มานา, สำนัก → กิลด์','เพิ่มคำ',(q,i)=>`<div class="pvEvO">${xi('gl',i,'f',q.f,'คำเดิม เช่น สำนัก',12)}${xi('gl',i,'t',q.t,'คำใหม่ เช่น กิลด์',12)}</div>`)
;const mgS=mkBox(t)
 +xbox('mg',t,'🎮 มินิเกมของโลก','เลือกมินิเกมจากในเกมมาใส่ แล้วเขียนว่าในโลกคุณมันคือสถานการณ์อะไร จะโผล่สุ่มระหว่างชีวิต (ใส่มินิเกมในเหตุการณ์ที่เขียนเองได้ด้วย เลือกผลเป็น 🎮)','เพิ่มมินิเกม',(q,i)=>`${mgSel(q.g,`_pv.xl('mg',${i},'g',this.value)`)}${xi('mg',i,'t',q.t,'ชื่อในโลกคุณ เช่น ไขกุญแจห้องเก็บศพ',30)}<textarea maxlength="160" rows="2" placeholder="สถานการณ์ เช่น ประตูห้องเก็บศพล็อกอยู่ เสียงเคาะดังจากข้างใน" oninput="_pv.xl('mg',${i},'x',this.value)">${E(q.x||'')}</textarea><div class="pvEvO"><small class="pvSm2">ชนะได้</small>${xsel('mg',i,'w',q.w,EVK)}</div><div class="pvEvO"><small class="pvSm2">แพ้แล้ว</small>${xsel('mg',i,'l',q.l,EVK)}</div>`);const goal=xbox('ends',t,'🏁 ตอนจบหลายแบบ','เช็คจากบนลงล่าง ข้อแรกที่ตรงเงื่อนไขคือตอนจบของชีวิตนั้น (ถ้าไม่ตรงเลย ใช้ประโยคตอนจบปกติ)','เพิ่มตอนจบ',(q,i)=>`${xi('ends',i,'n',q.n,'ชื่อตอนจบ เช่น ผู้ที่หมอกจำได้',20)}<textarea maxlength="120" rows="2" placeholder="ประโยคปิดเรื่อง" oninput="_pv.xl('ends',${i},'t',this.value)">${E(q.t||'')}</textarea>${cnd('ends',i,q.c,NCK)}`)
;const look=`<h4>📖 คัมภีร์โลก <small>${(X.lo||'').length}/${L.lo}</small></h4><p class="pvSub">ประวัติ ตำนาน กฎของโลก ให้คนอ่านก่อนเกิด</p><textarea class="pvLo" maxlength="${L.lo}" rows="5" placeholder="เมื่อพันปีก่อน หมอกลงมาครั้งแรก…" oninput="_pv.txt('lo',this.value)">${E(X.lo||'')}</textarea>`;
 return{sys,goal,look,mg:mgS}}
// 🌍 ส่วนเสริมแท็บโลก: ชื่อขั้นพลัง · สถานที่ · จุดหักมุมขึ้นแดนเทพ
function rnames(b){try{if(b==='god')return XGOD.slice();if(b==='xian')return XREALM.slice();if(b==='murim')return(typeof W0!=='undefined'&&W0?W0.realm:REALMS.map(r=>r.n)).slice()}catch(e){}return null}
function xWorld(){const t=tier(),N=rnames(F.b);
 return`<h4>🩸 โทนของโลก</h4><p class="pvSub">ดิบเถื่อน = เหตุการณ์ 20+ (ความรุนแรง อาชญากรรม อบายมุข คุก ศัตรูที่จำได้ บัญชีบาป) โผล่บ่อยขึ้นมาก · ผู้เล่นที่ปิดเนื้อหาหนักไว้จะเล่นแบบเบาเหมือนเดิม</p><div class="pvTw"><button type="button" class="${F.x.r2?'':'on'}" onclick="_pv.xs('r2',0)">🌤️ ปกติ</button><button type="button" class="${F.x.r2?'on':''}" onclick="_pv.xs('r2',1)">🩸 ดิบเถื่อน 20+</button></div>`+(F.b==='xian'?`<p class="pvSub" style="margin-top:10px">⛩️ หรือให้จุดหักมุมคือ <b>ถูกดึงขึ้นแดนเทพ</b></p><div class="pvTw"><button type="button" class="${F.x.tw&&F.x.tw.e==='godup'?'on':''}" onclick="_pv.pick('twe','godup')">⛩️ ถูกดึงขึ้นแดนเทพ (ต้องตั้งอายุจุดหักมุมก่อน)</button></div>`:'')
 +`<h4>🔤 ชื่อขั้นพลังของโลกนี้</h4>${N?`<p class="pvSub">เปลี่ยนชื่อขั้นที่ขึ้นในบันทึกและเหตุการณ์ (เว้นว่าง = ใช้ชื่อเดิม)</p><div class="pvRn">${N.map((n,i)=>{const q=F.x.rn.find(z=>z.f===n);return`<label><small>${E(n)}</small><input maxlength="20" placeholder="${E(n)}" value="${E(q?q.t:'')}" oninput="_pv.rn(${i},this.value)"></label>`}).join('')}</div>`:`<p class="pvSub">โลก${BASE[F.b].n}มีระบบขั้นของตัวเอง เปลี่ยนคำได้ที่แท็บ 🧩 ระบบ → คำเรียกในโลกนี้</p>`}`
 +mapEd()+xbox('pl',t,'📍 สถานที่ในโลก','ทุก ~10 ปี ผู้เล่นเลือกย้ายไปสถานที่ไหนก็ได้ เหตุการณ์และตอนจบตั้งเงื่อนไข "อยู่ที่…" ได้','เพิ่มสถานที่',(q,i)=>`<div class="pvEvO">${xi('pl',i,'n',q.n,'ชื่อ เช่น ตลาดน้ำผี',20)}${xi('pl',i,'ic',q.ic,'📍',4)}</div>${xi('pl',i,'d',q.d,'ที่นี่เป็นยังไง',90)}<div class="pvEvO"><small class="pvSm2">ไปถึงแล้วได้</small>${xsel('pl',i,'k',q.k,EVK)}</div>`)}
function rn(i,v){const N=rnames(F.b);if(!N||!N[i])return;const f=N[i];F.x.rn=F.x.rn.filter(z=>z.f!==f);if(v.trim())F.x.rn.push({f,t:v.trim().slice(0,20)})}
// 🧍 ตัวละคร: อายุเริ่ม · เพศ · เผ่า
function xChar(){const rc=F.x.rc||{n:'',d:'',k:'power'};
 return`<h4>🧍 ตัวตนตอนเริ่ม</h4><p class="pvSub">เริ่มเรื่องตอนอายุ (0 = แรกเกิด · สูงสุด ${SAX()} ปี${SAX()>80?' เพราะเทพ/เซียนอายุยืนเป็นพันปี · อายุขัยจะยืดตามให้ ไม่ตายทันที':' · แดนเทพ/เซียน/ทะลุฟ้าตั้งได้ถึง 10,000'} · ประวัติก่อนอายุนี้ตั้งได้ในแท็บ 🦸 ตัวเอก)</p>${numIn('sa',F.x.sa|0,0,SAX())}
 <p class="pvSub" style="margin-top:8px">เพศ</p><div class="pvTw">${[['','🎲 ตามเกม'],['ชาย','♂️ ชาย'],['หญิง','♀️ หญิง']].map(([k,n])=>`<button type="button" class="${(F.x.gd||'')===k?'on':''}" onclick="_pv.xs('gd','${k}')">${n}</button>`).join('')}</div>
 <label class="pvLb">🧬 เผ่าพันธุ์/สายเลือด (ไม่ใส่ก็ได้)<input maxlength="20" placeholder="ลูกครึ่งปีศาจ" value="${E(rc.n)}" oninput="_pv.txt('rcn',this.value)"></label>
 <label class="pvLb">เผ่านี้เป็นยังไง<input maxlength="80" placeholder="ตาสีทองตั้งแต่เกิด คนในหมู่บ้านไม่กล้าสบตา" value="${E(rc.d)}" oninput="_pv.txt('rcd',this.value)"></label>
 <div class="pvEvO"><small class="pvSm2">ติดตัวมาด้วย</small><select onchange="_pv.xs('rck',this.value)">${Object.entries(EVK).filter(([k])=>k!=='mg').map(([k,n])=>`<option value="${k}"${rc.k===k?' selected':''}>${n}</option>`).join('')}</select></div>`}
// 👹 ตัวร้าย: บทพูด 4 ช่วง · ตัวร้ายเพิ่ม 2
function xVil(){const t=tier(),G=gen(F.b);
 return`<h4>🗣️ บทพูดของ${E(F.v.n||'ตัวร้าย')}</h4><p class="pvSub">ขึ้นตอนเจอกันแต่ละช่วง (เว้นว่างได้)</p>${['ครั้งแรกที่เจอ','กลางเรื่อง','ตอนเผชิญหน้า','คำสุดท้าย'].map((n,i)=>`<label class="pvLb">${n}<input maxlength="80" placeholder="${['จำหน้าข้าไว้','เจ้ายังไม่เข้าใจอะไรเลย','วันนี้มีแค่หนึ่งคนที่เดินออกไป','ในที่สุด…'][i]}" value="${E(F.x.vq[i]||'')}" oninput="_pv.txt('vq${i}',this.value)"></label>`).join('')}`
 +xbox('vx',t,'👥 ตัวร้ายเพิ่ม','โผล่ 3 ครั้งในชีวิต สู้ คุย หรือหลบก็ได้','เพิ่มตัวร้าย',(q,i)=>`<div class="pvEvO">${xi('vx',i,'n',q.n,'ชื่อ',20)}${xi('vx',i,'ep',q.ep,'ฉายา',20)}</div><div class="pvTw">${Object.entries(VTR).map(([k,o])=>`<button type="button" class="${q.tr===k?'on':''}" onclick="_pv.xl('vx',${i},'tr','${k}')">${o.ic} ${o.n}</button>`).join('')}</div>${[0,1,2].map(j=>`<input maxlength="80" placeholder="บทพูดครั้งที่ ${j+1}" value="${E((q.q||[])[j]||'')}" oninput="_pv.xl('vx',${i},'q${j}',this.value)">`).join('')}`)}
// 🎨 ปก: ลาย · กรอบ
function xLook(){return`<p class="pvSub" style="margin-top:10px">✨ ลายบนปก</p><div class="pvTw">${Object.entries(PAT).map(([k,n])=>`<button type="button" class="${(F.x.pat||'')===k?'on':''}" onclick="_pv.xs('pat','${k}')">${n}</button>`).join('')}</div>
 <p class="pvSub" style="margin-top:10px">🖼️ กรอบปก</p><div class="pvTw">${Object.entries(FRM).map(([k,n])=>`<button type="button" class="${(F.x.frm||'')===k?'on':''}" onclick="_pv.xs('frm','${k}')">${n}</button>`).join('')}</div>`}
let WCAT=null;const PVCAT=[['🏯','ตะวันออก',['murim','xian','god','soul','loop','beast']],['🏙️','ยุคปัจจุบัน',['mw']],['🌠','อนาคต & ลึกลับ',['sky','fog']],['🔮','แฟนตาซี',['fan']]];
const MWS=[['','🎲','สุ่มตามเกม','บางชีวิตเจอโลกลับ บางชีวิตเป็นคนธรรมดา'],['none','🏙️','ชีวิตธรรมดา','ไม่มีโลกลับ'],['under','🌃','โลกใต้ดิน','แก๊ง ตลาดมืด คืนที่ไม่มีใครหลับ'],['ghost','👻','โลกผีไทย','ผีเรือน พิธีกรรม ของต้องห้าม'],['hunter','🌀','โลกฮันเตอร์','ประตูมิติ ระดับฮันเตอร์ ดันเจี้ยนในเมือง'],['loop','🔁','โลกวนลูป','วันเดิมซ้ำ จำได้คนเดียว'],['zombie','🧟','โลกซอมบี้','เมืองล่ม ที่หลบภัย ทรัพยากรน้อย'],['tower','🏰','โลกหอคอย','หอคอยโผล่กลางเมือง ไต่ทีละชั้น'],['game','🎮','โลกระบบเกม','หน้าต่างสถานะ เควส เลเวล'],['gatewon','💀','โลกที่เกตชนะ','มนุษย์แพ้ไปแล้ว ต้องรอดให้ได้'],['doom','☄️','โลกวันสิ้นโลก','นับถอยหลังสู่วันสุดท้าย']];
const FNS=[['iso','🌀','ต่างโลกถูกอัญเชิญ','ผู้กล้า คนถูกทิ้ง หรือคนหลงมา'],['magic','🔮','โลกเวทมนตร์','วิทยาลัยเวท ธาตุ ตำราต้องห้าม'],['noble','🏰','โลกแห่งอะคาเดมี่','ขุนนาง สถาบัน การเมืองในโรงเรียน']];
function wcat(i){WCAT=i;redraw()}
let TAB='world';function etab(k){pvEv('btab:'+k);TAB=k;draw();try{const m=D.querySelector('#modal');if(m)m.scrollTop=0}catch(e){}}
function xl(key,i,f,v){const A=F.x[key];if(!A)return;const t=tier();
 if(f==='add'){if(A.length<XL[t][key])A.push(XD[key]());return redraw()}
 if(f==='del'){A.splice(i,1);if(key==='cs'||key==='fa'||key==='pl')fixRefs();if(key==='mk'){const fk=g=>{const m=/^k(\d)$/.exec(g||'');if(!m)return g;const n=+m[1];return n===i?null:n>i?'k'+(n-1):g};F.x.mg=F.x.mg.filter(q=>fk(q.g)!==null).map(q=>Object.assign(q,{g:fk(q.g)}));F.ev.forEach(e=>e.o.forEach(o=>{if(o.k==='mg'){const g=fk(o.g);if(g===null){o.k='risk';o.g=''}else o.g=g}}))}return redraw()}
 const q=A[i];if(!q)return;
 if(f==='ck'){q.c=v?{k:v,v:(q.c&&q.c.v)|0}:null;return redraw()}
 if(f==='cv'){if(q.c)q.c.v=+v||0;return}
 if(f.startsWith('q')&&Array.isArray(q.q)){q.q[+f.slice(1)]=v;return}q[f]=['v0','s1','a','f'].includes(f)?(+v||0):v;if(key==='cf'&&f==='n')inj(F.x);if(key==='vx'&&f==='tr')redraw();if(['k','w','l','a','g'].includes(f)&&key!=='mg')return;}
// ลบค่าพิเศษ/ฝ่ายแล้ว เงื่อนไขที่อ้างถึงต้องหาย
function fixRefs(){const ok=c=>!c||(/^cs1/.test(c.k)?F.x.cs.length>=1:/^cs2/.test(c.k)?F.x.cs.length>=2:c.k==='fac'?(c.v|0)<F.x.fa.length:c.k==='loc'?(c.v|0)<F.x.pl.length:true);
 F.ev.forEach(e=>{if(!ok(e.c))e.c=null});F.x.ends.forEach(e=>{if(!ok(e.c))e.c=null})}
// 👁️ ตัวอย่างเหตุการณ์ (หน้าตาตอนขึ้นในเกม)
function evPrev(e){return`<div class="pvPrv"><b>✍️ ${E(gls(e.t||'หัวเรื่อง'))}</b><p>${E(gls(e.x||'เนื้อเรื่อง…'))}</p>${e.o.map(o=>`<div class="pvPrvO">${E(gls(o.t||'ตัวเลือก'))}<small>${EVK[o.k]||''}${o.k==='mg'?' · '+E(mgN(o.g)):''}${o.nx>=0?' · ↳ ต่อเรื่องที่ '+(o.nx+1):''}</small></div>`).join('')}</div>`}
function gls(t,G){G=G||(F&&(F.x.gl||[]).concat(F.x.rn||[]))||[];t=String(t||'');for(const g of G)if(g&&g.f&&g.t)t=t.split(g.f).join(g.t);return t}
// 🧪 ทดลองเล่น: เอาค่าในฟอร์มไปเล่นเลย ไม่ส่งเซิร์ฟเวอร์
let TF=null;
function test(){if(!F||!F.f.length){toast('เลือกแนวเน้นอย่างน้อย 1 แนวก่อน');return}TF=JSON.parse(JSON.stringify(F));
 cur={P:Object.assign({},TF,{c:'ztest',un:'ทดลองเล่น',mine:1,eva:1,v:TF.v&&TF.v.n?TF.v:null,x:TF.x,pl:0,vk:0}),ev:TF.ev.filter(e=>e.t.trim()&&e.x.trim()&&e.o.filter(o=>o.t.trim()).length>=2),top:[]};toast('🧪 ทดลองเล่น — จบแล้วกด "กลับไปแก้โลก" ได้');play()}
function backEdit(){if(!TF)return make();F=TF;TF=null;MODE='adv';draw()}


// ---------------------------------------------------------------- ✏️ เขียนเองได้ทุกหมวด (ยุค · ชะตาเริ่ม · แนว · กฎ · ชื่อเป้าหมาย)
// ใส่ของที่ผู้สร้างเขียนลงตารางกลางชั่วคราวตอนวาด (ERA.custom · STA.custom · FOC.cf0/cf1) · ระหว่างเล่นอ่านจาก K.x ตรงๆ
function inj(x){const X=x||{};
 if(X.ce&&X.ce.n)ERA.custom={ic:X.ce.ic||'✏️',n:String(X.ce.n).replace(/^ยุค/,''),d:X.ce.d||'',w:'*',cu:1};else delete ERA.custom;
 if(X.cst&&X.cst.n)STA.custom={ic:X.cst.ic||'✏️',n:X.cst.n,d:X.cst.d||'',w:'*',t:0,e:XEF0(X.cst.k),cu:1};else delete STA.custom;
 for(let i=0;i<2;i++){const q=(X.cf||[])[i];if(q&&q.n)FOC['cf'+i]={ic:q.ic||'✨',n:q.n,d:q.d||'',w:'*',cu:1};else delete FOC['cf'+i]}}
const XEF0=k=>{const m=EVX[k]||EVX.good;return m.e||m.c[1]};
const gN=P=>(P&&P.x&&P.x.cg&&P.x.cg.n)||(GOAL[P&&P.g]||{}).n||'',gD=P=>(P&&P.x&&P.x.cg&&P.x.cg.n?P.x.cg.d:'')||(GOAL[P&&P.g]||{}).d||'';
// อายุเริ่มสูงสุด: โลกอายุยืน (แดนเทพ/เซียน/ทะลุฟ้า) 10,000 · โลกอื่น 80 (ฝั่งเซิร์ฟเวอร์ตรวจแบบเดียวกัน)
const SAX=()=>{try{return['god','xian','sky'].includes(F&&F.b)?10000:80}catch(e){return 80}};
const numIn=(k,v,mn,mx,ph)=>`<input class="pvNum" type="number" min="${mn}" max="${mx}" value="${v}" placeholder="${ph||''}" onchange="_pv.xs('${k}',this.value)">`;
function xs2(k,v){const X=F.x;if(k==='vrc'||k==='vtc'){X[k]=v;return}if(k==='cgn'||k==='cgd'){X.cg=X.cg||{n:'',d:''};X.cg[k==='cgn'?'n':'d']=v;return}
 const m=/^(ce|cst)([a-z]+)(\d?)$/.exec(k);if(m){X[m[1]]=X[m[1]]||(m[1]==='ce'?{n:'',ic:'✏️',d:'',ln:['','',''],k:'good'}:{n:'',ic:'✏️',d:'',k:'good'});const o=X[m[1]];if(m[2]==='ln')o.ln[+m[3]]=v;else o[m[2]]=v;if(m[2]==='n'){inj(X);if(m[1]==='ce'&&v.trim())F.e='custom';if(m[1]==='cst'&&v.trim())F.st='custom'}if(m[2]==='k')redraw()}}
function xCE(){const q=F.x.ce||{n:'',ic:'✏️',d:'',ln:['','',''],k:'good'};const on=F.e==='custom';
 return`<details class="pvCu"${on||q.n?' open':''}><summary>✏️ เขียนยุคเอง${on?' · ใช้อยู่':''}</summary><div class="pvEvO"><input maxlength="20" placeholder="ชื่อยุค เช่น ยุคฝนไม่หยุด" value="${E(q.n)}" oninput="_pv.xs2('cen',this.value)"><input maxlength="4" placeholder="🌧️" value="${E(q.ic||'')}" oninput="_pv.xs2('ceic',this.value)"></div>
 <input maxlength="90" placeholder="ยุคนี้เป็นยังไง" value="${E(q.d)}" oninput="_pv.xs2('ced',this.value)"><p class="pvSub">เรื่องที่เกิดซ้ำๆ ในยุคนี้ (สุ่มขึ้นปีละครั้งบ้าง)</p>${[0,1,2].map(i=>`<input maxlength="90" placeholder="${['ฝนตกติดกันเป็นเดือนที่สาม นาข้าวจมน้ำหมด','มีคนเห็นเรือลอยอยู่กลางทุ่ง','เด็กๆ ไม่รู้จักแดดแล้ว'][i]}" value="${E((q.ln||[])[i]||'')}" oninput="_pv.xs2('celn${i}',this.value)">`).join('')}
 <div class="pvEvO"><small class="pvSm2">ผลต่อคนในยุคนี้</small><select onchange="_pv.xs2('cek',this.value)">${kOpts(q.k)}</select></div>${q.n?`<button type="button" class="pvSm" onclick="_pv.pick('e','custom')">${on?'✅ ใช้ยุคนี้อยู่':'ใช้ยุคนี้'}</button>`:''}</details>`}
function xCST(){const q=F.x.cst||{n:'',ic:'✏️',d:'',k:'good'};const on=F.st==='custom';
 return`<details class="pvCu"${on||q.n?' open':''}><summary>✏️ เขียนชะตาเริ่มต้นเอง${on?' · ใช้อยู่':''}</summary><div class="pvEvO"><input maxlength="20" placeholder="เช่น ลูกคนเฝ้าสุสาน" value="${E(q.n)}" oninput="_pv.xs2('cstn',this.value)"><input maxlength="4" placeholder="🪦" value="${E(q.ic||'')}" oninput="_pv.xs2('cstic',this.value)"></div>
 <input maxlength="90" placeholder="ชีวิตตอนเริ่มเป็นยังไง" value="${E(q.d)}" oninput="_pv.xs2('cstd',this.value)"><div class="pvEvO"><small class="pvSm2">ติดตัวมาด้วย</small><select onchange="_pv.xs2('cstk',this.value)">${kOpts(q.k)}</select></div>${q.n?`<button type="button" class="pvSm" onclick="_pv.pick('st','custom')">${on?'✅ ใช้ชะตานี้อยู่':'ใช้ชะตานี้'}</button>`:''}</details>`}
const kOpts=v=>Object.entries(EVK).filter(([k])=>k!=='mg'&&k!=='cus').map(([k,n])=>`<option value="${k}"${v===k?' selected':''}>${n}</option>`).join('');
function xCF(){return`<details class="pvCu"${F.x.cf.length?' open':''}><summary>✏️ เขียนแนวเอง ${F.x.cf.length}/${XL[tier()].cf}</summary><p class="pvSub">แนวที่ตั้งเองขึ้นบนปกและตอนเริ่มชีวิต (เหตุการณ์ของแนวนี้เขียนในแท็บ ✍️ เหตุการณ์)</p>${F.x.cf.map((q,i)=>`<div class="pvEvE"><div class="pvEvH"><b>${i+1}</b><button type="button" onclick="_pv.xl('cf',${i},'del')">🗑️</button></div><div class="pvEvO">${xi('cf',i,'n',q.n,'ชื่อแนว เช่น ช่างทำหุ่นเชิด',20)}${xi('cf',i,'ic',q.ic,'✨',4)}</div>${xi('cf',i,'d',q.d,'แนวนี้เกี่ยวกับอะไร',90)}<button type="button" class="pvSm" onclick="_pv.cfOn(${i})">${F.f.includes('cf'+i)?'✅ ใช้แนวนี้อยู่':'ใช้แนวนี้'}</button></div>`).join('')}${F.x.cf.length<XL[tier()].cf?`<button type="button" class="pvSm" onclick="_pv.xl('cf',-1,'add')">➕ เพิ่มแนว</button>`:tier()<3?lockMsg(tier()+1):''}</details>`}
function cfOn(i){const q=F.x.cf[i];if(!q||!q.n.trim())return toast('ตั้งชื่อแนวก่อน');inj(F.x);const k='cf'+i;if(F.f.includes(k))F.f=F.f.filter(x=>x!==k);else{if(F.f.length>=LIM[tier()].f)F.f.shift();F.f.push(k)}redraw()}
function xCR(){return`<details class="pvCu"${F.x.cr.length?' open':''}><summary>✏️ เขียนกฎเอง ${F.x.cr.length}/${XL[tier()].cr}</summary><p class="pvSub">กฎที่เกิดกับทุกคนในโลกนี้ สุ่มทำงานตามความถี่ที่ตั้ง</p>${F.x.cr.map((q,i)=>`<div class="pvEvE"><div class="pvEvH"><b>${i+1}</b><button type="button" onclick="_pv.xl('cr',${i},'del')">🗑️</button></div><div class="pvEvO">${xi('cr',i,'n',q.n,'ชื่อกฎ เช่น ห้ามมองพระจันทร์',20)}${xi('cr',i,'ic',q.ic,'📜',4)}</div>${xi('cr',i,'d',q.d,'เมื่อกฎทำงาน เกิดอะไรขึ้น',90)}<div class="pvEvO">${xsel('cr',i,'k',q.k,EVK)}<select onchange="_pv.xl('cr',${i},'f',+this.value)">${[5,10,20,35].map(v=>`<option value="${v}"${(q.f|0)===v?' selected':''}>ปีละ ${v}%</option>`).join('')}</select></div></div>`).join('')}${F.x.cr.length<XL[tier()].cr?`<button type="button" class="pvSm" onclick="_pv.xl('cr',-1,'add')">➕ เพิ่มกฎ</button>`:tier()<3?lockMsg(tier()+1):''}</details>`}


// ---------------------------------------------------------------- 🛠️ เครื่องสร้างมินิเกม (ใช้เครื่องยนต์มินิเกมของเกม _mg2E + ปริศนาของโลก)
const MKT={beat:['🎵','กดตามจังหวะ','แตะให้ตรงจังหวะที่ตกลงมา'],hold:['✊','กดค้างให้พอดี','กดค้างแล้วปล่อยให้เข็มหยุดในช่อง'],simon:['🧩','จำลำดับ','จำลำดับสัญลักษณ์แล้วกดตาม'],lanes:['🏃','หลบสิ่งกีดขวาง','เปลี่ยนเลนหลบของที่พุ่งมา'],track:['🎯','ตามเป้า','เลื่อนตัวให้อยู่ใกล้เป้าที่ขยับไปมา'],quiz:['❓','ปริศนาของโลก','ตอบคำถามจากเรื่องราวของโลกนี้']};
function mkBox(t){const A=F.x.mk,M=XL[t].mk;
 return`<h4>🛠️ สร้างมินิเกมเอง <small>${A.length}/${M}</small></h4><p class="pvSub">ประกอบมินิเกมของโลกคุณเอง เลือกแบบ ตั้งธีมและความยาก แล้วใส่ใน "มินิเกมของโลก" หรือในตัวเลือกของเหตุการณ์ (เลือก 🎮 แล้วหาในหมวด 🛠️)</p>`
 +A.map((q,i)=>`<div class="pvEvE pvMk"><div class="pvEvH"><b>${E(q.ic||'🎮')} ${E(q.n||'มินิเกม '+(i+1))}</b><button type="button" onclick="_pv.xl('mk',${i},'del')">🗑️</button></div>
  <div class="pvTw">${Object.entries(MKT).map(([k,o])=>`<button type="button" class="${q.y===k?'on':''}" onclick="_pv.mk(${i},'y','${k}')">${o[0]} ${o[1]}</button>`).join('')}</div>
  <div class="pvEvO">${xi('mk',i,'n',q.n,'ชื่อเกม เช่น ตีกลองเรียกฝน',30)}${xi('mk',i,'ic',q.ic,'🥁',4)}</div>
  ${xi('mk',i,'how',q.how,MKT[q.y][2],90)}
  <div class="pvTw"><small class="pvSm2">ความยาก</small>${[[1,'ง่าย'],[2,'กลาง'],[3,'ยาก']].map(([v,n])=>`<button type="button" class="${(q.d|0)===v?'on':''}" onclick="_pv.mk(${i},'d',${v})">${n}</button>`).join('')}</div>
  ${mkFields(q,i)}
  <div class="pvEvO"><small class="pvSm2">ชนะได้</small>${xsel('mk',i,'w',q.w,EVK)}</div><div class="pvEvO"><small class="pvSm2">แพ้แล้ว</small>${xsel('mk',i,'l',q.l,EVK)}</div>
  ${xi('mk',i,'wl',q.wl,'ข้อความตอนชนะ',90)}${xi('mk',i,'ll',q.ll,'ข้อความตอนแพ้',90)}
  <button type="button" class="pvSm" onclick="_pv.mkTry(${i})">▶ ลองเล่น</button></div>`).join('')
 +(A.length<M?`<button type="button" class="pvRnd" onclick="_pv.xl('mk',-1,'add')">➕ สร้างมินิเกม</button>`:t<3?`<p class="pvSub">สร้างได้มากขึ้นในระดับถัดไป ${lockMsg(t+1)}</p>`:'')}
function mkFields(q,i){const em=(f,v,ph)=>`<input class="pvIcI" maxlength="4" placeholder="${ph}" value="${E(v||'')}" oninput="_pv.mk(${i},'${f}',this.value)">`;
 if(q.y==='beat')return`<div class="pvEvO"><small class="pvSm2">สัญลักษณ์</small>${em('em',q.em,'🥁')}<label class="pvLb">จำนวนจังหวะ<input type="number" min="4" max="14" value="${q.r|0}" onchange="_pv.mk(${i},'r',this.value)"></label></div>`;
 if(q.y==='hold')return`<div class="pvEvO"><small class="pvSm2">สัญลักษณ์</small>${em('em',q.em,'🕯️')}<label class="pvLb">จำนวนรอบ<input type="number" min="3" max="6" value="${Math.min(6,q.r|0)}" onchange="_pv.mk(${i},'r',this.value)"></label></div>`;
 if(q.y==='simon')return`<p class="pvSub">สัญลักษณ์ที่ต้องจำ (3–6 ตัว)</p><div class="pvTw">${[0,1,2,3,4,5].map(j=>`<input class="pvIcI" maxlength="4" value="${E((q.sy||[])[j]||'')}" oninput="_pv.mk(${i},'sy${j}',this.value)">`).join('')}</div><label class="pvLb">ความยาวลำดับ<input type="number" min="3" max="9" value="${q.r>9?5:q.r|0}" onchange="_pv.mk(${i},'r',this.value)"></label>`;
 if(q.y==='lanes')return`<div class="pvEvO"><small class="pvSm2">ตัวเรา</small>${em('em',q.em,'🏃')}<small class="pvSm2">สิ่งที่ต้องหลบ</small>${em('ob',q.ob,'🪨')}</div>`;
 if(q.y==='track')return`<div class="pvEvO"><small class="pvSm2">ตัวเรา</small>${em('em',q.em,'🧭')}<small class="pvSm2">เป้า</small>${em('ob',q.ob,'⭐')}</div>`;
 return`<p class="pvSub">คำถาม 1–5 ข้อ · แตะ ⭕ เลือกคำตอบที่ถูก</p>${(q.qs||[]).map((z,j)=>`<div class="pvQzE"><div class="pvEvH"><b>ข้อ ${j+1}</b>${q.qs.length>1?`<button type="button" onclick="_pv.mk(${i},'qdel',${j})">🗑️</button>`:''}</div><textarea maxlength="120" rows="2" placeholder="${j?'คำถามต่อไป':'ใครคือคนแรกที่เห็นหมอก?'}" oninput="_pv.mk(${i},'q${j}',this.value)">${E(z.q||'')}</textarea>${[0,1,2,3].map(k=>`<div class="pvQzA"><button type="button" class="${(z.c|0)===k?'on':''}" onclick="_pv.mk(${i},'c${j}',${k})" aria-label="คำตอบที่ถูก">${(z.c|0)===k?'⭕':'◯'}</button><input maxlength="40" placeholder="คำตอบ ${k+1}${k>1?' (ไม่ใส่ก็ได้)':''}" value="${E((z.a||[])[k]||'')}" oninput="_pv.mk(${i},'a${j}_${k}',this.value)"></div>`).join('')}</div>`).join('')}${(q.qs||[]).length<5?`<button type="button" class="pvSm" onclick="_pv.mk(${i},'qadd')">➕ เพิ่มคำถาม</button>`:''}`}
function mk(i,f,v){const q=F.x.mk[i];if(!q)return;
 if(f==='y'){q.y=v;if(v==='simon'&&(!q.sy||q.sy.length<3))q.sy=['🔴','🔵','🟢','🟡'];if(v==='quiz'&&!(q.qs||[]).length)q.qs=[{q:'',a:['','','',''],c:0}];if(v==='simon')q.r=5;if(v==='hold')q.r=3;if(v==='beat')q.r=8;return redraw()}
 if(f==='d')return q.d=v,redraw();if(f==='r'){q.r=Math.max(3,Math.min(14,Math.round(+v||8)));return}
 if(f==='qadd'){if(q.qs.length<5)q.qs.push({q:'',a:['','','',''],c:0});return redraw()}if(f==='qdel'){q.qs.splice(v,1);return redraw()}
 let m=/^sy(\d)$/.exec(f);if(m){q.sy=q.sy||[];q.sy[+m[1]]=String(v).slice(0,4);return}
 m=/^q(\d)$/.exec(f);if(m){q.qs[+m[1]].q=v;return}m=/^c(\d)$/.exec(f);if(m){q.qs[+m[1]].c=v;return redraw()}m=/^a(\d)_(\d)$/.exec(f);if(m){q.qs[+m[1]].a[+m[2]]=v;return}
 q[f]=v}
// แปลงเป็นเกมในตารางมินิเกมของเกม (_mg2G) · id: pvk_<รหัสโลก>_<ลำดับ>
function quiz(B,api,qs){let i=0,ok=0,lock=0;const go=()=>{if(i>=qs.length){api.end(ok/qs.length);return}const q=qs[i];
  B.innerHTML=`<div class="pvQz"><small>ข้อ ${i+1}/${qs.length}</small><p>${E(q.q)}</p>${q.a.map((a,j)=>a?`<button type="button" class="pbtn" data-j="${j}">${E(a)}</button>`:'').join('')}</div>`;lock=0;
  B.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(lock)return;lock=1;const j=+b.dataset.j;if(j===q.c){ok++;b.classList.add('ok')}else{b.classList.add('no');const r=B.querySelector(`[data-j="${q.c}"]`);if(r)r.classList.add('ok')}setTimeout(()=>{i++;if(api.live())go()},650)})};
 go();return{sc:()=>ok/Math.max(1,qs.length),stop(){}}}
function mkReg(id,q){const G2=window._mg2G,EN=window._mg2E;if(!G2||!EN)return false;const d=Math.max(1,Math.min(3,q.d|0||2))-1,T=MKT[q.y]||MKT.beat;
 const init=(B,api)=>{switch(q.y){
  case'beat':return EN.beat(B,api,{n:Math.max(4,Math.min(14,q.r|0||8)),iv0:[900,720,560][d],iv1:[1100,920,720][d],ic:q.em||q.ic||'🥁',label:q.n});
  case'hold':return EN.hold(B,api,{n:Math.max(3,Math.min(6,q.r|0||3)),lo:[.45,.55,.62][d],hi:[.82,.74,.7][d],ms:[1500,1300,1050][d],ic:q.em||q.ic||'🕯️',label:q.how||'กดค้างแล้วปล่อยให้พอดี',col:'linear-gradient(#fff3c0,#ff9a3a)'});
  case'simon':{const sy=(q.sy||[]).filter(Boolean);const S2=sy.length>=3?sy:['🔴','🔵','🟢','🟡'];return EN.simon(B,api,{syms:S2,cols:S2.length===4?2:3,len:Math.max(3,Math.min(9,q.r|0||5))+d-1,show:[620,500,400][d],title:q.n})}
  case'lanes':return EN.lanes(B,api,{me:q.em||'🏃',ob:q.ob||'🪨',bg:'#2b2b2b',speed:[.8,1,1.3][d]});
  case'track':return EN.track(B,api,{ic:q.em||'🧭',tg:q.ob||'⭐',label:q.how||'เลื่อนแถบให้อยู่ใกล้เป้า',ms:[950,720,520][d]});
  default:return quiz(B,api,(q.qs||[]).filter(z=>z.q&&(z.a||[])[z.c]))}};
 G2[id]={n:q.n||T[1],ic:q.ic||T[0],how:q.how||T[2],t:q.y==='quiz'?Math.max(10,(q.qs||[]).length*12):q.y==='simon'?16:12,rw:()=>'',init};return true}
const kid=(c,g)=>/^k\d$/.test(String(g||''))?'pvk_'+c+'_'+String(g).slice(1):g;
function mkTry(i){const q=F.x.mk[i];if(!q)return;if(!q.n.trim())return toast('ตั้งชื่อเกมก่อน');if(q.y==='quiz'&&!(q.qs||[]).some(z=>z.q&&(z.a||[])[z.c]))return toast('เขียนคำถามและคำตอบที่ถูกอย่างน้อย 1 ข้อ');
 const go=()=>{if(!mkReg('pvk_edit_'+i,q))return toast('มินิเกมยังโหลดไม่เสร็จ ลองอีกครั้ง');const F0=F;try{window._mg2H.play('pvk_edit_'+i,{title:q.n,sub:q.how||MKT[q.y][2]},sc=>{toast(`${sc>=.6?'🏆 ชนะ':'💢 แพ้'} (${Math.round(sc*100)}%)`);F=F0;setTimeout(draw,200)})}catch(e){console.error('pv mkTry',e)}};
 if(window._mg2H)go();else{try{wLoad('wmg').then(go).catch(()=>toast('มินิเกมยังโหลดไม่เสร็จ'))}catch(e){toast('มินิเกมยังโหลดไม่เสร็จ')}}}


// ---------------------------------------------------------------- 🎬 ฉากเปิด · 🎵 ดนตรี · 📚 ภาคต่อ (แท็บปก) · 🧩 ความลับของโลก (แท็บเป้าหมาย)
const MUS={'':'ไม่มี',op:'🪕 กู่เจิงเปิดเรื่อง',sad:'🌧️ ทำนองเศร้า',win:'✨ ทำนองชัยชนะ',arc:'📜 ทำนองเดินทาง',ed:'🌅 ทำนองปิดฉาก',gong:'🔔 ฆ้อง',drum:'🥁 กลองศึก'};
let MYW=null;function myW(){if(MYW)return;MYW=[];api('pvls',{k:'mine'}).then(j=>{if(j&&j.ok){MYW=j.L.map(P=>({c:P.c,n:P.n}));if(TAB==='look'&&$i('pvNxL'))redraw()}}).catch(()=>{})}
function xOpen(){myW();const X=F.x;
 return`<h4>🎬 ฉากเปิดเรื่อง</h4><p class="pvSub">3 บรรทัดขึ้นเต็มจอตอนเริ่มชีวิต (เว้นว่างได้)</p>${[0,1,2].map(i=>`<input class="pvW100" maxlength="90" placeholder="${['ฝนตกมาสามร้อยปีแล้ว','ไม่มีใครจำได้ว่าแดดหน้าตาเป็นยังไง','จนกระทั่งคุณลืมตา'][i]}" value="${E(X.op[i]||'')}" oninput="_pv.xo('op${i}',this.value)">`).join('')}
 <h4>🎵 ดนตรีประจำโลก</h4><div class="pvEvO"><small class="pvSm2">ตอนเริ่ม</small><select onchange="_pv.xo('must',this.value)">${Object.entries(MUS).map(([k,n])=>`<option value="${k}"${X.mu.st===k?' selected':''}>${n}</option>`).join('')}</select><button type="button" class="pvSm" onclick="_pv.xo('play',_pv._f().x.mu.st)">🔊</button></div>
 <div class="pvEvO"><small class="pvSm2">ตอนจบชีวิต</small><select onchange="_pv.xo('muen',this.value)">${Object.entries(MUS).map(([k,n])=>`<option value="${k}"${X.mu.en===k?' selected':''}>${n}</option>`).join('')}</select><button type="button" class="pvSm" onclick="_pv.xo('play',_pv._f().x.mu.en)">🔊</button></div>
 <h4>📚 ภาคต่อ</h4><p class="pvSub">เล่นโลกนี้จบแล้ว จะมีปุ่มพาไปโลกภาคต่อ (โลกของคุณเองหรือรหัสโลกจากลิงก์ ?pv=…)</p><div id="pvNxL" class="pvTw">${(MYW||[]).filter(w=>w.c!==F.c).map(w=>`<button type="button" class="${X.nx===w.c?'on':''}" onclick="_pv.xo('nx','${E(w.c)}')">${E(w.n)}</button>`).join('')}</div><input class="pvW100" maxlength="7" placeholder="หรือใส่รหัสโลก เช่น ab12cd" value="${E(X.nx||'')}" oninput="_pv.xo('nxt',this.value)">`}
function xo(k,v){const X=F.x;let m=/^op(\d)$/.exec(k);if(m){X.op[+m[1]]=v;return}
 if(k==='must'){X.mu.st=v;mus(v);return}if(k==='muen'){X.mu.en=v;mus(v);return}if(k==='play'){mus(v);return}
 if(k==='nx'){X.nx=X.nx===v?'':v;return redraw()}if(k==='nxt'){X.nx=String(v).trim().toLowerCase().replace(/^.*pv=/,'').slice(0,7);return}
 X.sc=X.sc||{n:'',k:['','','','',''],en:'',t:''};m=/^sk(\d)$/.exec(k);if(m){X.sc.k[+m[1]]=v;return}if(k==='scn')X.sc.n=v;else if(k==='scen')X.sc.en=v;else if(k==='sct')X.sc.t=v}
function mus(k){try{if(k&&window._dh&&_dh.snd)_dh.snd(k)}catch(e){}}
function xSecret(){const q=F.x.sc||{n:'',k:['','','','',''],en:'',t:''},k=(q.k||[]).concat(['','','','','']).slice(0,5);
 return`<h4>🧩 ความลับของโลก</h4><p class="pvSub">ซ่อนเบาะแส 2–5 ชิ้นไว้ในตัวเลือกของเหตุการณ์ (แท็บ ✍️) ผู้เล่นเก็บข้ามหลายชีวิต ครบแล้วเปิดตอนจบลับ</p>
 <label class="pvLb">ชื่อความลับ<input maxlength="30" placeholder="ใครเป็นคนแรกที่เรียกฝน" value="${E(q.n)}" oninput="_pv.xo('scn',this.value)"></label>
 ${k.map((z,j)=>`<input class="pvW100" maxlength="30" placeholder="เบาะแส ${j+1}${j>1?' (ไม่ใส่ก็ได้)':''}" value="${E(z)}" oninput="_pv.xo('sk${j}',this.value);_pv._f().x.sc.k=_pv._f().x.sc.k.slice(0,5)">`).join('')}
 <label class="pvLb">ชื่อตอนจบลับ<input maxlength="24" placeholder="ผู้เรียกฝนคนสุดท้าย" value="${E(q.en)}" oninput="_pv.xo('scen',this.value)"></label>
 <textarea class="pvLo" maxlength="160" rows="2" placeholder="ประโยคตอนจบลับ" oninput="_pv.xo('sct',this.value)">${E(q.t)}</textarea>`}
// 💾 ร่างอัตโนมัติ (เครื่องนี้ · 1 ร่างต่อโลก) — เขียนเฉพาะตอนมีอะไรเปลี่ยน
const DK=()=>'murim_pvDraft';let DS='';
setInterval(()=>{try{if(!F||TF)return;const m=D.querySelector('#modal');if(!m||m.dataset.k!=='pvE')return;const j=JSON.stringify(F);if(j===DS)return;DS=j;const all=LSg(DK(),{})||{};all[F.c||'new']={F,at:Date.now()};LSs(DK(),all)}catch(e){}},3000);
function draftBar(){try{const d=(LSg(DK(),{})||{})[F.c||'new'];if(!d||JSON.stringify(d.F)===JSON.stringify(F)||DS)return'';return`<div class="pvDraft">💾 มีร่างที่ยังไม่ได้บันทึก (${ago(d.at)}) <button type="button" onclick="_pv.draft(1)">กู้คืน</button><button type="button" onclick="_pv.draft(0)">ทิ้ง</button></div>`}catch(e){return''}}
function draft(on){const all=LSg(DK(),{})||{},k=F.c||'new',d=all[k];if(on&&d){F=d.F;F.x=xfill(F.x);DS=JSON.stringify(F);toast('กู้ร่างคืนแล้ว')}else{delete all[k];LSs(DK(),all);DS=JSON.stringify(F)}draw()}
function draftDel(c){const all=LSg(DK(),{})||{};delete all[c||'new'];LSs(DK(),all)}
// ✅ ตรวจโลกก่อนเปิด
function chk(){const W=[],X=F.x,ev=F.ev.filter(e=>e.t.trim()&&e.x.trim());const to=new Set();F.ev.forEach(e=>e.o.forEach(o=>{if(o.nx>=0)to.add(o.nx)}));
 F.ev.forEach((e,i)=>{if(!e.t.trim()||!e.x.trim()){if(e.t.trim()||e.x.trim())W.push(`✍️ เรื่องที่ ${i+1} ยังไม่มีหัวเรื่องหรือเนื้อเรื่อง (จะไม่ถูกบันทึก)`);return}
  if(e.o.filter(o=>o.t.trim()).length<2)W.push(`✍️「${e.t}」ต้องมีอย่างน้อย 2 ตัวเลือก`);if(e.ch&&!to.has(i))W.push(`🔗「${e.t}」เป็นภาคต่อ แต่ไม่มีเรื่องไหนพามา จะไม่มีวันเกิด`);
  if(e.a2&&e.a2<e.a)W.push(`⏳「${e.t}」อายุสิ้นสุดน้อยกว่าอายุเริ่ม`);if(X.cap&&e.a>=X.cap)W.push(`⏳「${e.t}」เริ่มตอนอายุ ${e.a} แต่โลกนี้อยู่ได้แค่ ${X.cap} ปี`);
  e.o.forEach(o=>{if(o.k==='mg'&&/^k\d$/.test(o.g)&&!X.mk[+o.g.slice(1)])W.push(`🎮「${e.t}」ใช้มินิเกมที่ถูกลบไปแล้ว`)})});
 X.ends.forEach(e=>{if(e.t.trim()&&e.c&&e.c.k==='age'&&X.cap&&e.c.v>=X.cap)W.push(`🏁 ตอนจบ「${e.n||'?'}」ต้องอายุ ${e.c.v} แต่โลกนี้อยู่ได้แค่ ${X.cap} ปี`)});
 X.mk.forEach(q=>{if(q.y==='quiz'&&!(q.qs||[]).some(z=>z.q&&(z.a||[])[z.c]))W.push(`❓「${q.n||'ปริศนา'}」ยังไม่มีคำถามที่มีคำตอบถูก`);if(q.n&&!X.mg.some(z=>z.g==='k'+X.mk.indexOf(q))&&!F.ev.some(e=>e.o.some(o=>o.g==='k'+X.mk.indexOf(q))))W.push(`🎮「${q.n}」ยังไม่ได้ใส่ในโลก (แท็บ 🎮 → มินิเกมของโลก หรือในเหตุการณ์)`)});
 if(X.sc&&X.sc.n){const ks=X.sc.k.map((z,j)=>z?j:-1).filter(j=>j>=0);ks.forEach(j=>{if(!F.ev.some(e=>e.o.some(o=>o.cl===j)))W.push(`🧩 เบาะแส「${X.sc.k[j]}」ยังไม่ได้ซ่อนในเหตุการณ์ไหน`)})}
 if(F.e==='custom'&&!(X.ce&&X.ce.n))W.push('✏️ เลือกยุคที่เขียนเอง แต่ยังไม่ได้ตั้งชื่อ');if(F.st==='custom'&&!(X.cst&&X.cst.n))W.push('✏️ เลือกชะตาที่เขียนเอง แต่ยังไม่ได้ตั้งชื่อ');
 if(X.sf.length===1)W.push('🎴 ชะตาให้เลือกต้องมีอย่างน้อย 2 แบบ');if(X.fa.length===1)W.push('🚩 ฝ่ายต้องมีอย่างน้อย 2 ฝ่าย');
 return W}
// จอคอม: กล่องย่อยเรียงเป็น 2 คอลัมน์แบบไม่เว้นช่อง (CSS columns · มือถือคอลัมน์เดียวเหมือนเดิม)
function pvCols(h){const i=h.indexOf('<div class="w5Box">');return i<0?h:h.slice(0,i)+'<div class="pvMas">'+h.slice(i)+'</div>'}
let CHK_OK=0;
// 🪄 เติมตัวอย่าง (เติมเฉพาะช่องที่ว่าง · ตัดตามระดับ)
function fill(tab){if(tab==='hero'){if(window._pv4)_pv4.fill();return}if(tab==='life'){if(window._pv5)_pv5.fill();return}if(tab==='pow'){if(window._pv6)_pv6.fill();return}if(tab==='deep'){if(window._pv7)_pv7.fill();return}if(tab==='imag'){if(window._pv8)_pv8.fill();return}if(tab==='adv2'){if(window._pv9e)_pv9e.fill();return}const X=F.x,L=XL[tier()],G=gen(F.b),put=(k,arr)=>{if(!X[k].length)X[k]=arr.slice(0,L[k]||arr.length)};
 if(tab==='world'){put('cr',[{n:'ห้ามขานชื่อจริงหลังตะวันตก',ic:'🌒',d:'ใครเผลอเรียก จะมีคนตอบกลับจากในความมืด',k:'bad',f:10}]);put('pl',[{n:'ตลาดใต้สะพาน',ic:'🏮',d:'ทุกอย่างซื้อได้ ถ้ายอมจ่ายด้วยความทรงจำ',k:'money',px:30,py:60},{n:'หอคอยไร้ประตู',ic:'🗼',d:'คนที่ขึ้นไปได้ไม่เคยลงมาเหมือนเดิม',k:'wise',px:70,py:35}]);if(!X.ce){X.ce={n:'ยุคระฆังเงียบ',ic:'🔕',d:'ระฆังทุกใบในแผ่นดินหยุดดังพร้อมกัน ไม่มีใครรู้ว่าทำไม',ln:['เมื่อคืนมีคนได้ยินระฆังดังหนึ่งครั้ง ทั้งเมืองไม่มีใครหลับ','พระในวัดเก่าเริ่มหายตัวทีละรูป','เด็กเกิดใหม่ปีนี้ไม่มีใครร้องไห้'],k:'wise'}}}
 if(tab==='char'){if(!X.cst)X.cst={n:'ลูกคนเฝ้าสุสาน',ic:'🪦',d:'โตมากับเสียงขุดดินตอนกลางคืน ไม่กลัวความตาย แต่กลัวความเงียบ',k:'wise'};if(!X.rc)X.rc={n:'ตาสองสี',d:'ตาข้างหนึ่งเห็นสิ่งที่คนอื่นมองไม่เห็น',k:'wise'};if(!X.ch.rv)X.ch.rv=G.vn[1]||'หลินเฟย'}
 if(tab==='vil'){if(!F.v.n)F.v.n=G.vn[0];X.vq=X.vq.map((q,i)=>q||['จำหน้าข้าไว้ เราจะเจอกันอีกหลายครั้ง','เจ้ายังคิดว่าตัวเองเป็นคนดีอยู่อีกหรือ','วันนี้มีแค่หนึ่งคนที่เดินออกไปจากที่นี่','ในที่สุด… ข้าก็ได้พักเสียที'][i]);put('vx',[{n:'คนไร้เงา',ep:'ผู้นับวัน',tr:'mad',q:['ข้ารู้ว่าเจ้าจะตายวันไหน','อีกไม่นานแล้ว','ข้านับผิดหรือ…']}])}
 if(tab==='goal'){if(!X.cg)X.cg={n:'',d:''};put('ends',[{n:'ผู้ที่โลกจำได้',t:'ชื่อของคุณถูกสลักไว้ในที่ที่คนรุ่นหลังต้องเดินผ่านทุกวัน',c:{k:'goal',v:0}},{n:'คนธรรมดาที่ไม่ธรรมดา',t:'ไม่มีใครจำชื่อคุณได้ แต่ทุกคนที่คุณช่วยยังจำหน้าได้',c:null}]);if(!X.sc)X.sc={n:'ใครเป็นคนแรกที่มาถึงที่นี่',k:['จดหมายไม่มีผู้ส่ง','ชื่อที่ถูกขูดออกจากศิลา','เพลงกล่อมเด็กที่ไม่มีใครแต่ง','',''],en:'ผู้มาถึงคนแรก',t:'คุณเข้าใจในที่สุดว่าคนแรกไม่เคยจากไปไหน เขาแค่รอให้มีคนจำได้'}}
 if(tab==='sys'){put('cs',[{n:'ความหวัง',ic:'🕯️',v0:50}]);put('sf',[{n:'เกิดคืนพายุ',d:'ทุกคนบอกว่าเป็นลางร้าย',k:'risk',s1:-5},{n:'เกิดวันฟ้าใส',d:'แม่บอกว่าคุณยิ้มตั้งแต่เกิด',k:'good',s1:10}]);put('fa',[{n:'หอเทียน',ic:'🕯️',d:'เชื่อว่าความจริงต้องเปิดเผย',k:'wise'},{n:'สมาคมเงา',ic:'🌑',d:'เชื่อว่าบางเรื่องควรถูกลืม',k:'power'}]);put('rl',[{n:'กระจกแตกบานที่สาม',ic:'🪞',d:'สะท้อนคนที่คุณจะกลายเป็น',k:'wise',a:0}]);put('gl',[{f:'เงิน',t:'เปลือกหอย'}])}
 if(tab==='mg'){put('mk',[{y:'quiz',n:'ปริศนาของผู้เฝ้าประตู',ic:'🗝️',how:'ตอบให้ถูก ประตูจึงจะเปิด',d:2,em:'',ob:'',r:8,w:'wise',l:'bad',wl:'ประตูเปิดออกช้าๆ',ll:'ประตูยังปิดสนิท',sy:['🔴','🔵','🟢','🟡'],qs:[{q:'สิ่งใดยิ่งเอาออกยิ่งใหญ่ขึ้น',a:['หลุม','ความลับ','ภูเขา','แม่น้ำ'],c:0},{q:'อะไรที่มีหลายฟันแต่กัดไม่ได้',a:['หวี','ปลา','เลื่อย','กุญแจ'],c:0}]}]);if(!X.mg.length&&X.mk.length)X.mg=[{g:'k0',t:X.mk[0].n,x:'ประตูหินบานหนึ่งขวางทาง มีเสียงถามมาจากข้างใน',w:'wise',l:'bad'}]}
 if(tab==='ev'&&!F.ev.length){F.ev=[{t:'🕯️ แสงที่หน้าต่าง',x:'ทุกคืนมีแสงเทียนวูบขึ้นที่หน้าต่างบ้านร้างฝั่งตรงข้าม ไม่มีใครเห็นนอกจากคุณ',a:10,a2:0,c:null,ch:0,o:[{t:'เข้าไปดู',k:'risk',l:'ในบ้านมีจดหมายวางอยู่บนโต๊ะ เขียนชื่อคุณ',nx:1,p:2},{t:'ปิดม่านแล้วนอน',k:'good',l:'แสงดับไปตั้งแต่คืนนั้น',nx:-1,p:2}]},{t:'✉️ จดหมายถึงคุณ',x:'จดหมายเขียนด้วยลายมือของคุณเอง ลงวันที่อีกสิบปีข้างหน้า',a:0,a2:0,c:null,ch:1,o:[{t:'อ่านจนจบ',k:'wise',l:'คุณรู้แล้วว่าต้องหลีกเลี่ยงอะไร',nx:-1,p:2},{t:'เผาทิ้งโดยไม่อ่าน',k:'karma',l:'บางเรื่องไม่ควรรู้ล่วงหน้า',nx:-1,p:2}]}].slice(0,EVN[tier()]);if(F.x.sc&&F.x.sc.k){F.ev[0].o[0].cl=0;if(F.ev[1])F.ev[1].o[0].cl=1}}
 if(tab==='look'){if(!X.lo)X.lo=`ว่ากันว่า${F.n||'โลกนี้'}เกิดจากคำสัญญาที่ไม่มีใครรักษา คนรุ่นแรกเขียนกฎไว้บนกำแพงเมือง คนรุ่นหลังอ่านไม่ออก แต่ยังทำตามทุกข้อ`;if(!X.op.some(Boolean))X.op=['ไม่มีใครจำได้ว่าเรื่องนี้เริ่มเมื่อไหร่','รู้แค่ว่ามันยังไม่จบ','และวันนี้ คุณลืมตาขึ้นกลางเรื่องนั้น'];if(!X.mu.st)X.mu.st='op';if(!X.mu.en)X.mu.en='ed';if(!X.pat)X.pat='cloud'}
 inj(X);redraw();toast('🪄 เติมตัวอย่างแล้ว แก้ต่อได้ทุกช่อง')}
// 🎬 ฉากเปิดเต็มจอ (แตะเพื่อปิด · ปิดฉากเต็มจอในตั้งค่า = ข้าม)
function opening(K){const L=((K.x&&K.x.op)||[]).filter(Boolean);if(!L.length)return;let off=false;try{off=LSg('murim_cine','full')==='off'}catch(e){}
 if(off){L.forEach(t=>log(`🎬 ${E(t)}`,'myth'));return}
 const o=D.createElement('div');o.id='pvOp';o.innerHTML=`<div>${L.map((t,i)=>`<p style="animation-delay:${.4+i*1.6}s">${E(t)}</p>`).join('')}<small style="animation-delay:${.4+L.length*1.6}s">แตะเพื่อเริ่ม</small></div>`;
 const close=()=>{try{o.remove()}catch(e){}};o.onclick=close;D.body.appendChild(o);setTimeout(close,2400+L.length*1600)}


// ---------------------------------------------------------------- 🧭 แนะนำครั้งแรก · 🗺️ แผนที่ · 🤝 ร่วมสร้าง · 🔀 หยิบเหตุการณ์ · 📤 การ์ดแชร์
function introBar(){if(LSg('murim_pvIntro',0))return'';return`<div class="pvIntro"><b>👋 ครั้งแรกใช่ไหม</b><ol><li>เลือกโลก</li><li>กดแม่แบบหรือ 🎲 สุ่ม</li><li>ตั้งชื่อ เล่าสั้นๆ ว่าโลกนี้เป็นยังไง แล้วกด 🏯 เปิดโลก</li></ol><small>เริ่มที่โหมดง่ายก่อน อยากแต่งลึกค่อยสลับ 🛠️ ละเอียด · ทุกแท็บมีปุ่ม 🪄 เติมตัวอย่าง</small><button type="button" onclick="_pv.introX()">เข้าใจแล้ว</button></div>`}
function introX(){LSs('murim_pvIntro',1);redraw()}
const MPS={'':'🌾 แผ่นดิน',sea:'🌊 หมู่เกาะ',sky:'☁️ เมืองบนฟ้า',city:'🏙️ เมือง',desert:'🏜️ ทะเลทราย',snow:'❄️ ดินแดนหิมะ'};let MAPI=0;
function mapBg(mp){return'pvMap pvMap_'+(MPS[mp]&&mp?mp:'land')}
// 🗺️ แผนที่วาดจากหมุดจริง (SVG): ทุกหมุดมีแผ่นดิน/เกาะของตัวเองใต้หมุด · ถนนเชื่อมหมุดที่ใกล้กัน (ต้นไม้แผ่กว้างน้อยสุด) · ลวดลายตามชนิดแผนที่
//  หมุดที่ยังไม่เคยวาง (ไม่มี px/py) ได้ตำแหน่งวนก้นหอยรอบกลาง ไม่ซ้อนกันที่จุดเดียว · ป้ายชื่อชนกัน → ย้ายป้ายไปเหนือไอคอน
// 🗺️ แผนที่พิกเซลวาดจากหมุดจริง (canvas 160×100 แล้วขยายแบบ pixelated · แคชตามข้อมูลหมุด)
//  แผ่นดิน = สนามแรงดึงรอบหมุด (หมุดใกล้กันแผ่นดินเชื่อมเป็นผืนเดียว) + noise ให้ชายฝั่งเป็นธรรมชาติ
//  น้ำ: ลึก/ตื้น/ฟองตามระยะจากฝั่ง · ฝั่ง: หาดทราย + เงาใต้ฝั่ง + ไฮไลต์มุมซ้ายบน · ถนนจุดเชื่อมหมุด (ต้นไม้แผ่กว้างน้อยสุด)
//  ของตกแต่งตามชนิดแผนที่ (ต้นไม้/สน/ภูเขา/ตึก/กระบองเพชร/ดาว) วางห่างหมุดและถนน
const MPAL={
 land:{d:'#1d3a54',w:'#25506f',s:'#336b8f',f:'#5d95b6',sh:'#16304a',c:'#d8c48a',l1:'#4c7a38',l2:'#5b8b43',l3:'#73a457',hi:'#8fc06c',o:'#243a1d',t1:'#2c5627',t2:'#48803a',r:'#efdca4',dec:'tree'},
 sea:{d:'#163e63',w:'#1e5583',s:'#2c76a6',f:'#64aed4',sh:'#123250',c:'#efe0a8',l1:'#d2b878',l2:'#dcc589',l3:'#e8d59f',hi:'#f6e8bd',o:'#8a7442',t1:'#3f7a34',t2:'#62a04c',r:'#fff4cf',dec:'palm'},
 sky:{d:'#5d9ad2',w:'#73acdf',s:'#8fc0ea',f:'#b9d9f5',sh:'#4f86bd',c:'#ffffff',l1:'#e9f1fb',l2:'#f3f8fe',l3:'#ffffff',hi:'#ffffff',o:'#a7bfdc',t1:'#f2c14e',t2:'#fff1b8',r:'#f2c14e',dec:'star'},
 city:{d:'#15151d',w:'#1b1b25',s:'#22222e',f:'#2c2c3a',sh:'#0f0f15',c:'#565668',l1:'#3a3a4a',l2:'#424254',l3:'#4c4c60',hi:'#62627a',o:'#202029',t1:'#6c6c88',t2:'#f2c14e',r:'#f2c14e',dec:'block'},
 desert:{d:'#9c6c30',w:'#a97a3a',s:'#b88945',f:'#c99a55',sh:'#855a24',c:'#d2a65e',l1:'#dfb86f',l2:'#e6c27c',l3:'#efd193',hi:'#f8e2ad',o:'#8f622a',t1:'#4f7d3a',t2:'#6c9a4c',r:'#7a4b1f',dec:'cactus'},
 snow:{d:'#2f4d69',w:'#3b5e7e',s:'#527798',f:'#8db0cc',sh:'#25405a',c:'#c7d5e3',l1:'#dfe8f2',l2:'#e9f0f7',l3:'#f6f9fd',hi:'#ffffff',o:'#8ea4ba',t1:'#2f4f52',t2:'#4b6f6f',r:'#7f97b1',dec:'pine'}};
function mapPos(L){const n=L.length,set=(q,i)=>q&&q.px!=null&&q.py!=null&&!(q.px===50&&q.py===50&&n>1&&i>0);const out=L.map((q,i)=>set(q,i)?[+q.px,+q.py]:null);if(n===1&&!out[0])return[[50,55]];
 // หมุดที่ยังไม่ได้วาง: เลือกจุดที่ห่างจากหมุดอื่นมากที่สุด (ตารางผู้สมัคร · คิดระยะแนวตั้งเบากว่าเพราะแผนที่กว้างกว่าสูง)
 const C=[];for(let y=32;y<=80;y+=12)for(let x=18;x<=82;x+=8)C.push([x,y]);for(let i=0;i<n;i++){if(out[i])continue;const used=out.filter(Boolean);let best=[50,55],bd=-1;for(const c of C){const d=used.length?Math.min(...used.map(u=>Math.hypot(u[0]-c[0],(u[1]-c[1])*.75))):100-Math.hypot(c[0]-50,c[1]-55);if(d>bd){bd=d;best=c}}out[i]=best}return out}
function mapRng(t){let h=2166136261;for(const c of String(t))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
const MAPC=new Map();
function mapPix(x,L,Pz){const k=MPS[x.mp]&&x.mp?x.mp:'land',key=k+'|'+(x.n||'')+'|'+L.map((q,i)=>(q.n||'')+'@'+Pz[i].join(',')).join(';');if(MAPC.has(key))return MAPC.get(key);
 const W=160,H=100,C=MPAL[k],R=mapRng(key),n=L.length;let cv;try{cv=document.createElement('canvas');cv.width=W;cv.height=H}catch(e){return''}const g=cv.getContext('2d');if(!g)return'';
 const img=g.createImageData(W,H),D=img.data,hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)],P={};for(const z in C)if(C[z][0]==='#')P[z]=hex(C[z]);
 const put=(x0,y0,c)=>{if(x0<0||y0<0||x0>=W||y0>=H)return;const i=(y0*W+x0)*4,v=P[c]||c;D[i]=v[0];D[i+1]=v[1];D[i+2]=v[2];D[i+3]=255};
 // noise
 const vn=(sz)=>{const gw=Math.ceil(W/sz)+2,gh=Math.ceil(H/sz)+2,G=[];for(let i=0;i<gw*gh;i++)G.push(R());return(x0,y0)=>{const gx=x0/sz,gy=y0/sz,ix=gx|0,iy=gy|0,fx=gx-ix,fy=gy-iy,s=t=>t*t*(3-2*t),a=G[iy*gw+ix],b=G[iy*gw+ix+1],c=G[(iy+1)*gw+ix],d=G[(iy+1)*gw+ix+1];return a+(b-a)*s(fx)+(c-a)*s(fy)+(a-b-c+d)*s(fx)*s(fy)}};
 const n1=vn(9),n2=vn(4);const pts=Pz.map(([px,py])=>[px*W/100,py*H/100]),r0=(n<=1?34:n<=2?23:n<=4?19:n<=7?16:13),rr=pts.map(()=>r0*(.85+R()*.3));
 const F=new Float32Array(W*H),land=new Uint8Array(W*H);
 for(let y=0;y<H;y++)for(let x0=0;x0<W;x0++){let f=0;for(let i=0;i<n;i++){const dx=x0-pts[i][0],dy=(y-pts[i][1])*1.15;f+=rr[i]*rr[i]/(dx*dx+dy*dy+40)}const nz=(n1(x0,y)-.5)*.9+(n2(x0,y)-.5)*.35,v=f*.85+nz;F[y*W+x0]=v;land[y*W+x0]=v>1?1:0}
 // ระยะจากฝั่ง (BFS ทั้งสองฝั่ง)
 const dist=(want)=>{const d=new Int16Array(W*H).fill(99),q=[];for(let i=0;i<W*H;i++)if(land[i]!==want){d[i]=0;q.push(i)}for(let h=0;h<q.length;h++){const i=q[h],x0=i%W,y=(i/W)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x0+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const j=Y*W+X;if(d[j]>d[i]+1){d[j]=d[i]+1;if(d[j]<12)q.push(j)}}}return d};
 const dW=dist(0),dL=dist(1);// dW: ระยะของน้ำจากแผ่นดิน · dL: ระยะของแผ่นดินจากน้ำ
 const city=k==='city';
 for(let y=0;y<H;y++)for(let x0=0;x0<W;x0++){const i=y*W+x0;
  if(!land[i]){const d=dW[i];let c=d<=1?'f':d<=3?'s':d<=7?'w':'d';if(y>0&&land[i-W])c='sh';else if(y>1&&land[i-2*W]&&d<=2)c='sh';
   if(c==='d'||c==='w'){const h=((x0*73856093)^(y*19349663))>>>0;if(!city&&h%173===0){put(x0,y,'f');put(x0+1,y-1,'f');put(x0+2,y,'f');continue}}
   if(city&&(x0%10===0||y%10===0))c='s';put(x0,y,c);continue}
  const d=dL[i];let c;
  if(city){c=(x0%6===0||y%6===0)?'l3':((x0>>1)+(y>>1))%2?'l1':'l2';if(d<=1)c='o'}
  else{c=d<=1?(k==='land'||k==='sea'?'c':'o'):F[i]>2.3?'l3':(n2(x0,y)>.55?'l2':'l1');if(d===2&&(k==='land'))c='l2';if(d>1&&x0>0&&y>0&&!land[i-W-1])c='hi'}
  put(x0,y,c)}
 // ถนน
 const E=[],inT=[0];if(n>1){const Dd=(a,b)=>Math.hypot(pts[a][0]-pts[b][0],pts[a][1]-pts[b][1]);while(inT.length<n){let best=null;for(const a of inT)for(let b=0;b<n;b++){if(inT.includes(b))continue;const d=Dd(a,b);if(!best||d<best[2])best=[a,b,d]}inT.push(best[1]);E.push(best)}}
 const roadPx=new Uint8Array(W*H);for(const [a,b] of E){const A=pts[a],B=pts[b],M=[(A[0]+B[0])/2+(R()-.5)*14,(A[1]+B[1])/2+(R()-.5)*10],len=Math.hypot(A[0]-B[0],A[1]-B[1]),N=Math.ceil(len*1.6);
  for(let s2=0;s2<=N;s2++){const t=s2/N,u=1-t,X=Math.round(u*u*A[0]+2*u*t*M[0]+t*t*B[0]),Y=Math.round(u*u*A[1]+2*u*t*M[1]+t*t*B[1]);if(X<0||Y<0||X>=W||Y>=H)continue;roadPx[Y*W+X]=1;
   if(((s2/2)|0)%2===0){put(X,Y,'r');if(Y+1<H&&!roadPx[(Y+1)*W+X])put(X,Y+1,land[(Y+1)*W+X]?'o':'sh')}}}
 // ของตกแต่ง (ห่างหมุด ≥9px · ไม่ทับถนน)
 const far=(x0,y)=>pts.every(p=>Math.hypot(p[0]-x0,(p[1]-y)*1.2)>9),free=(x0,y)=>{for(let a=-2;a<=2;a++)for(let b=-3;b<=2;b++){const X=x0+a,Y=y+b;if(X<0||Y<0||X>=W||Y>=H||roadPx[Y*W+X])return false}return true};
 const occ=new Uint8Array(W*H);let MN=0;
 for(let y=4;y<H-3;y++)for(let x0=3;x0<W-3;x0++){const i=y*W+x0;if(!land[i]||dL[i]<3||occ[i])continue;const h=R();
  const mnt=F[i]>2.6&&!city&&k!=='sky'&&h<.03&&MN<n*2+1,dec=h<(city?.07:.055);if(!(mnt||dec)||!far(x0,y)||!free(x0,y))continue;for(let a=-3;a<=3;a++)for(let b=-4;b<=3;b++){const X=x0+a,Y=y+b;if(X>=0&&Y>=0&&X<W&&Y<H)occ[Y*W+X]=1}
  if(mnt){MN++;const cap=k==='desert'?'c':'#e9eef2';for(let r2=0;r2<4;r2++)for(let a=-r2;a<=r2;a++)put(x0+a,y-3+r2,r2===0?(P[cap]||hex(cap)):k==='desert'?(a<0?'l3':'o'):a<0?hex('#9aa092'):hex('#6f7568'));continue}
  const t=C.dec;
  if(t==='tree'||t==='palm'){put(x0,y-2,'t2');put(x0-1,y-1,'t1');put(x0,y-1,'t2');put(x0+1,y-1,'t1');put(x0,y,'t1');put(x0,y+1,'o')}
  else if(t==='pine'){put(x0,y-3,'t2');put(x0-1,y-2,'t1');put(x0,y-2,'t2');put(x0+1,y-2,'t1');put(x0-1,y-1,'t1');put(x0,y-1,'t1');put(x0+1,y-1,'t1');put(x0,y,'o')}
  else if(t==='cactus'){put(x0,y-3,'t2');put(x0,y-2,'t1');put(x0,y-1,'t1');put(x0-1,y-2,'t1');put(x0+1,y-1,'t1');put(x0,y,'o')}
  else if(t==='block'){const hh=2+Math.floor(R()*3);for(let a=-1;a<=1;a++)for(let b=0;b<hh;b++)put(x0+a,y-b,b===hh-1?'hi':'t1');if(R()<.4)put(x0,y-hh,'t2')}
  else{put(x0,y-1,'t1');put(x0-1,y,'t1');put(x0,y,'t2');put(x0+1,y,'t1');put(x0,y+1,'t1')}}
 g.putImageData(img,0,0);let u='';try{u=cv.toDataURL('image/png')}catch(e){}if(MAPC.size>40)MAPC.clear();MAPC.set(key,u);return u}
function mapV(x,ed){const L=x.pl||[],Pz=mapPos(L);
 // ป้ายชนกัน: ประมาณความกว้างป้ายจากจำนวนตัวอักษร (คิดที่กว้าง ~420px) → ป้ายที่ชนกันย้ายขึ้นเหนือไอคอน
 const up=L.map(()=>0);for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){const wi=((L[i].n||'').length*1.6+4)/2,wj=((L[j].n||'').length*1.6+4)/2;if(Math.abs(Pz[i][0]-Pz[j][0])<wi+wj&&Math.abs(Pz[i][1]-Pz[j][1])<11&&!up[j])up[i]=1}
 const bg=L.length?mapPix(x,L,Pz):'';
 return`<div class="${mapBg(x.mp)}${ed?' pvMapE':''}"${bg?` style="background-image:url(${bg})"`:''}${ed?' onclick="_pv.mapAt(event)"':''}><span class="pvCmp" aria-hidden="true">N<i>▲</i></span>${L.map((q,i)=>`<span class="pvPin${ed&&i===MAPI?' on':''}${up[i]?' up':''}" style="left:${Pz[i][0]}%;top:${Pz[i][1]}%"${ed?` onclick="event.stopPropagation();_pv.mapSel(${i})"`:''}><i>${E(q.ic||'📍')}</i><b>${E(q.n||'ที่ '+(i+1))}</b></span>`).join('')}</div>`}
function mapEd(){const X=F.x;if(!X.pl.length)return'';return`<h4>🗺️ แผนที่โลก</h4><p class="pvSub">แตะหมุดเพื่อเลือก แล้วแตะบนแผนที่เพื่อย้าย · ผู้เล่นเห็นแผนที่นี้ในหน้าโลก</p><div class="pvTw">${Object.entries(MPS).map(([k,n])=>`<button type="button" class="${(X.mp||'')===k?'on':''}" onclick="_pv.xs3('mp','${k}')">${n}</button>`).join('')}</div>${mapV(X,1)}`}
function mapSel(i){MAPI=i;redraw()}
function mapAt(ev){const q=F.x.pl[MAPI];if(!q)return;mapPos(F.x.pl).forEach((p,i)=>{const z=F.x.pl[i];if(z&&(z.px==null||z.py==null)){z.px=p[0];z.py=p[1]}});const r=ev.currentTarget.getBoundingClientRect();q.px=Math.max(4,Math.min(96,Math.round((ev.clientX-r.left)/r.width*100)));q.py=Math.max(6,Math.min(94,Math.round((ev.clientY-r.top)/r.height*100)));redraw()}
function xs3(k,v){F.x[k]=v;redraw()}
// 🤝 ร่วมสร้าง (เจ้าของชวนได้ 2 คน · ผู้ร่วมแก้ได้ทุกอย่าง ยกเว้นลบโลก)
function coBox(P){if(!P.mine||P.co)return'';const L=P.con||[];return`<div class="pvCo"><b>🤝 ร่วมสร้าง</b> ${L.length?L.map((n,i)=>`<span>${E(n)} <button type="button" onclick="_pv.coOut(${i})" aria-label="ถอด">✕</button></span>`).join(''):'<small>ชวนเพื่อนมาช่วยเขียนโลกนี้ได้ 2 คน</small>'}${L.length<2?`<button type="button" class="pvSm" onclick="_pv.coInv()">🔗 สร้างลิงก์ชวน</button>`:''}</div>`}
async function coInv(){if(!cur)return;try{const j=await api('pvinv',{c:cur.P.c});if(j&&j.ok){const u=location.origin+'/?pvco='+j.tk,t=`🤝 มาช่วยกันสร้างโลก「${cur.P.n}」ใน 1 ใน นวนิยาย (ลิงก์ใช้ได้ 7 วัน ครั้งเดียว)`;try{if(navigator.share){await navigator.share({title:cur.P.n,text:t,url:u});return}}catch(e){if(e&&e.name==='AbortError')return}copy(u)}else toast('สร้างลิงก์ไม่สำเร็จ')}catch(e){toast('สร้างลิงก์ไม่สำเร็จ')}}
async function coOut(i){if(!cur)return;if(!confirm(i<0?'เลิกร่วมสร้างโลกนี้?':'ถอดผู้ร่วมสร้างคนนี้?'))return;try{const j=await api('pvcoout',{c:cur.P.c,i});if(j&&j.ok){toast('เรียบร้อย');i<0?home('mine'):view(cur.P.c)}else toast('ไม่สำเร็จ')}catch(e){toast('ไม่สำเร็จ')}}
async function join(tk){try{const j=await api('pvjoin',{tk,un:LSg('murim_pname','')||''});if(j&&j.ok){toast(j.own?'นี่คือโลกของคุณเอง':`🤝 เข้าร่วมสร้าง「${j.n}」แล้ว`);view(j.c)}else toast(j&&j.full?'โลกนี้มีผู้ร่วมสร้างครบแล้ว':'ลิงก์ชวนหมดอายุหรือถูกใช้ไปแล้ว')}catch(e){toast('เข้าร่วมไม่สำเร็จ')}}
// 🔀 หยิบเหตุการณ์จากโลกคนอื่น (ขึ้นเครดิตเจ้าของ · เก็บในเครื่อง 20 เรื่อง)
function rmxBox(P,j){const L=(j.ev||[]).filter(e=>!e.cr);if(!L.length||!P.eva)return'';return`<details class="pvLoV"><summary>🔀 หยิบเหตุการณ์ของโลกนี้ไปใช้ (${L.length})</summary><p class="pvSub">ไปใส่ในโลกของคุณได้ จะขึ้นเครดิตว่ามาจากโลกนี้</p>${L.map(e=>`<div class="pvRmx"><span>${E(e.t)}</span><button type="button" class="pvSm" onclick="_pv.rmx(${(j.ev||[]).indexOf(e)},this)">🔀 หยิบ</button></div>`).join('')}</details>`}
function rmx(i,btn){const P=cur&&cur.P,e=cur&&cur.ev&&cur.ev[i];if(!e)return;const L=LSg('murim_pvRemix',[])||[];if(L.some(z=>z.cr.c===P.c&&z.e.t===e.t)){toast('หยิบไว้แล้ว');return}
 L.push({e:{t:e.t,x:e.x,a:e.a|0,a2:e.a2|0,c:null,ch:0,o:e.o.map(o=>({t:o.t,k:o.k==='mg'&&/^k\d$/.test(o.g||'')?'risk':o.k,g:/^k\d$/.test(o.g||'')?'':o.g||'',l:o.l||'',nx:-1,p:o.p||2,fx:o.fx}))},cr:{c:P.c,n:P.n,un:P.un||'นิรนาม'}});while(L.length>20)L.shift();LSs('murim_pvRemix',L);if(btn)btn.textContent='✅ หยิบแล้ว';toast('🔀 หยิบแล้ว ไปใส่ได้ที่แท็บ ✍️ เหตุการณ์')}
function rmxEd(){const L=LSg('murim_pvRemix',[])||[];if(!L.length)return'';return`<details class="pvCu"><summary>📥 เหตุการณ์ที่หยิบมา (${L.length})</summary>${L.map((z,i)=>`<div class="pvRmx"><span>${E(z.e.t)} <small>· ${E(z.cr.n)}</small></span><button type="button" class="pvSm" onclick="_pv.rmxAdd(${i})">➕ ใส่</button><button type="button" class="pvSm" onclick="_pv.rmxDel(${i})">✕</button></div>`).join('')}</details>`}
function rmxAdd(i){const L=LSg('murim_pvRemix',[])||[],z=L[i];if(!z)return;if(F.ev.length>=EVN[tier()]){toast('เหตุการณ์เต็มแล้วในระดับนี้');return}F.ev.push(Object.assign(JSON.parse(JSON.stringify(z.e)),{cr:z.cr}));redraw();toast('ใส่แล้ว แก้ต่อได้')}
function rmxDel(i){const L=LSg('murim_pvRemix',[])||[];L.splice(i,1);LSs('murim_pvRemix',L);redraw()}
// 📤 การ์ดแชร์ (ตอนจบ · ฉายา) วาดด้วย canvas แล้วแชร์เป็นรูป
async function card(){if(!endJ)return;const{j,R}=endJ,P=j.P,cv=D.createElement('canvas');cv.width=1080;cv.height=1350;const g=cv.getContext('2d'),col=COLS.includes(P.col)?P.col:(/^#[0-9a-f]{6}$/i.test(P.col||'')?P.col:COLS[0]);
 const gr=g.createLinearGradient(0,0,0,1350);gr.addColorStop(0,col);gr.addColorStop(.55,'#1a1018');gr.addColorStop(1,'#0b0810');g.fillStyle=gr;g.fillRect(0,0,1080,1350);
 g.strokeStyle='#f2c46d';g.lineWidth=6;g.strokeRect(40,40,1000,1270);g.textAlign='center';
 const wrap=(t,y,sz,mx,c)=>{g.font=`${sz}px sans-serif`;g.fillStyle=c||'#f3e6d0';let line='',yy=y;for(const ch of Array.from(String(t))){if(g.measureText(line+ch).width>mx){g.fillText(line,540,yy);line=ch;yy+=sz*1.35}else line+=ch}if(line)g.fillText(line,540,yy);return yy+sz*1.35};
 let y=170;y=wrap('🏯 การสร้างโลก',y,40,900,'#f2c46d');y=wrap(P.n||'',y+20,72,900);y=wrap(`โดย ${P.un||'นิรนาม'}`,y,34,900,'#c9b896');
 y=wrap(R.n||'',y+80,56,900);if(R.end){y=wrap('🏁 '+(R.end.n||'ตอนจบ'),y+30,50,900,'#f2c46d');y=wrap(`“${R.end.t||''}”`,y+10,40,880,'#e8dccb')}
 if(R.ttl)y=wrap(`🏆 ได้ฉายา「${R.ttl}」`,y+30,46,900,'#f2c46d');y=wrap(`อยู่ได้ ${R.a} ปี`,y+30,40,900,'#c9b896');try{if(GOAL[P.g])y=wrap(`🎯 ${gN(P)}: ${scTxt(P.g,R)}`,y+10,38,900,'#c9b896')}catch(e){}
 const ic=(P.x&&P.x.ic)||(BASE[P.b]||{}).ic||'🏯';g.font='160px sans-serif';g.globalAlpha=.9;g.fillText(ic,540,Math.max(y+220,1000));g.globalAlpha=1;
 wrap('1inanovel.com',1250,36,900,'#f2c46d');
 const blob=await new Promise(r=>cv.toBlob(r,'image/png'));const fn=`world-${P.c||'test'}.png`;
 try{const f=new File([blob],fn,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:P.n,text:`🏯 ${P.n} — ${location.origin}/?pv=${P.c}`});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=D.createElement('a');a.href=URL.createObjectURL(blob);a.download=fn;D.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast('บันทึกรูปการ์ดแล้ว')}

// ---------------------------------------------------------------- เล่น
function play(){if(!cur)return;const P=cur.P;
 const g=(cur.top||[]).filter(x=>!x.me).slice(0,8).map(x=>({n:x.n,a:x.a,ep:x.ep,c:x.c}));
 LSs('murim_pvGo',{at:Date.now(),c:P.c,n:P.n,b:P.b,f:P.f,r:P.r,st:P.st,bg:P.bg,un:P.un,col:P.col,gh:g,mine:P.mine?1:0,e:P.e||'none',goal:P.g||'power',df:P.df||'normal',m:P.m||'',a:P.a||'',v:P.v&&P.v.n?P.v:null,x:P.x||null,ev:cur.ev||[],vk:P.vk|0,pl:P.pl|0,day:P.day?1:0});
 {const pp=played();pp[P.c]=Date.now();const ks=Object.keys(pp);if(ks.length>40)delete pp[ks.sort((a,b)=>pp[a]-pp[b])[0]];LSs('murim_pvPlayed',pp)}
 try{closeM()}catch(e){}
 try{window._pvS0=typeof S!=='undefined'?S:null}catch(e){}
 // ชีวิตที่ค้างอยู่ไม่หาย: ชีวิตใหม่ลงช่องเซฟว่าง (freeSlot) เหมือนกดเกิดใหม่ตามปกติ
 // แต่ละโลกเริ่มชีวิตด้วยทางเข้าเดิมของโลกนั้น (บางโลกมีหน้าเลือกก่อนเกิด → ผู้เล่นเลือกเอง ภพจะใส่ตอนชีวิตเริ่ม ภายใน 10 นาที)
 const GO={murim:()=>{wpSel('murim');qStart()},xian:()=>{wpSel('xian');qStart()},soul:()=>{wpSel('soul');qStart()},god:()=>{wpSel('xian');qStart()},mw:()=>{wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();try{const m=P.x&&P.x.ms,MB=window._mbGet&&window._mbGet();if(m&&MB)MB.wld=m==='none'?'normal':m}catch(e){}mwBStart()}catch(e){console.error('pv mw',e)}},1500)},
  beast:()=>{wpSel('beast');window._bpDirect=1;goBeastLife()},sky:()=>{wpSel('sky');skyStart()},fog:()=>{wpSel('fog');fogStart()},loop:()=>{wpSel('loop');qStart()},fan:()=>{const k=(P.x&&P.x.fs)||'iso';window.fanStart(k)}};
 setTimeout(()=>{try{if(typeof CFG!=='undefined'){window._pvChm=CFG.chm;CFG.chm=0}(GO[P.b]||GO.murim)()}catch(e){console.error('pv play',e);toast('เริ่มชีวิตไม่สำเร็จ ลองใหม่อีกครั้ง')}},350)}
// เริ่มชีวิต: ใส่จุดเริ่ม กฎ ธงเหตุการณ์ (ชีวิตปกติไม่โดนอะไรเลย)
// บางโลก (ยุคปัจจุบัน/นภา/หมอก/สัตว์) เริ่มชีวิตไม่ผ่าน startLife → ไม่มี H life · เลยเช็คซ้ำทุก 1 วิ ระหว่างมีภพรอเริ่ม
H.on('life','pv',()=>tryGo());setInterval(()=>{try{if(localStorage.getItem('murim_pvGo')&&localStorage.getItem('murim_pvGo')!=='null')tryGo()}catch(e){}},1000);
function tryGo(){const G=LSg('murim_pvGo',null);
 if(G&&(typeof S==='undefined'||!S||!S.alive||S.pvK||S===window._pvS0||(S.age|0)>16))return;
 try{if(window._pvChm!=null&&typeof CFG!=='undefined'){CFG.chm=window._pvChm;window._pvChm=null}}catch(e){}
 if(!G)return;if(Date.now()-G.at>600000||!S){LSs('murim_pvGo',null);return}
 // ชีวิตที่เริ่มต้องเป็นโลกเดียวกับภพ (กันไปติดชีวิตโลกอื่นที่ผู้เล่นกดเกิดเองระหว่างรอ)
 {const want={murim:'murim',xian:'xian',god:'xian',mw:'mw',fog:'mw',sky:'sky',soul:'soul',beast:'beast'}[G.b]||'murim';let w='murim';try{w=X().W()}catch(e){}if(w!==want)return}
 LSs('murim_pvGo',null);try{wLoad('evp-pvw').catch(()=>{});wLoad('evp-pvf').catch(()=>{})}catch(e){}inj(G.x);
 S.pvK={c:G.c,n:G.n,b:G.b,f:G.f,r:G.r,st:G.st,un:G.un,g:G.gh||[],gm:{},gp:{},mine:G.mine,e:G.e||'none',goal:G.goal||'power',df:G.df||'normal',m:G.m||'',a:G.a||'',v:G.v||null,vs:{st:0,p:'',pw:0},mx:0,fx:0,x:G.x||null,lg:0,r0:(()=>{try{return realmIdx()}catch(e){return 0}})(),loc:-1,cv:((G.x&&G.x.cs)||[]).map(c=>Math.max(0,Math.min(100,c.v0|0))),q:[],pk:[],fac:-1,rlf:[],evd:{},mgy:0,sfp:((G.x&&G.x.sf)||[]).length>=2?1:0,evs:G.ev||[],ce:null};
 S.edf=S.edf||{};(G.f||[]).forEach(k=>S.edf['pv_'+k]=1);(G.r||[]).forEach(k=>S.edf['pvr_'+k]=1);S.edf['pvs_'+G.st]=1;if(G.e&&G.e!=='none')S.edf['pve_'+G.e]=1;if(G.m)S.edf.pvc_M=1;if(G.a)S.edf.pvc_A=1;{const ch=(G.x&&G.x.ch)||{};if(ch.rv)S.edf.pvc_R=1;if(ch.lv)S.edf.pvc_L=1;if(ch.dp)S.edf.pvc_D=1}
 try{((G.x&&G.x.mk)||[]).forEach((q,i)=>mkReg('pvk_'+G.c+'_'+i,q))}catch(e){console.error('pv mk',e)}
 try{if(window.EVD){if((G.ev||[]).length)regEv(G.c,G.ev);regMg(G.c,(G.x&&G.x.mg)||[])}}catch(e){console.error('pv ev',e)}
 if(G.vk&&G.v)S.pvK.vs.pw=Math.min(3,Math.floor(G.vk/3));S.pvK.vk=G.vk|0;S.pvK.day=G.day|0;
 wn(S.pvK);
 const st=STA[G.st];let fx='';
 setTimeout(()=>{try{if(!S||!S.pvK)return;
  fx+=st?eff(st.e):'';
  // ⛩️ แดนเทพ: เกิดเป็นเทพชั้นล่าง (ใช้ระบบขึ้นแดนเทพเดิมของเกม)
  try{if(G.b==='god'&&!S.xt&&typeof ascendGod==='function'){ascendGod();log('⛩️ <b>คุณลืมตาขึ้นในแดนเทพ</b> — เทพชั้นล่างที่ยังไม่มีศาลเจ้าของตัวเอง เมฆใต้เท้าคือพื้นเดียวที่คุณรู้จัก','myth')}}catch(e){console.error('pv god',e)}
  // 🧍 ตัวตนตอนเริ่ม: เพศ · เผ่า · อายุเริ่ม
  try{const X=G.x||{};if(X.gd)S.gender=X.gd;
   if(X.rc&&X.rc.n)fx+=` · 🧬 สายเลือด <b>${E(X.rc.n)}</b>${X.rc.d?' — '+E(X.rc.d):''}`+eff(XEF(X.rc.k));
   if(X.sa&&(S.age|0)<X.sa){const d=X.sa-(S.age|0),dd=Math.min(d,80);S.age=X.sa;
    // อายุเกิน 100 (เทพ/เซียน/ทะลุฟ้า): อายุขัยยืดตาม ไม่ตายทันที · ค่าที่ได้จากปีที่ข้ามไม่พุ่งตามตัวเลข (เกิน 80 ปีโตแบบลอการิทึม)
    if(X.sa>100){S.lifespan=(S.lifespan||0)+d;S.rvL=(S.rvL||0)+d;if(S.xian&&S.xt)S.glExtra=(S.glExtra||0)+d;try{if(S.mw&&S.mw.end)S.mw.end+=d}catch(e){}fx+=` · ⏳ อายุขัยยืดเป็น ${Math.round(lifeMax()).toLocaleString()} ปี`}
    const lg=d>80?Math.log10(d/80):0;fx+=` · ⏩ เรื่องเริ่มตอนอายุ ${X.sa.toLocaleString()}`+eff({int:Math.round(dd/4+lg*6),cha:Math.round(dd/6+lg*3),pw:+(dd*.006+lg*.25).toFixed(3)})}}catch(e){console.error('pv start',e)}
  if(G.r.includes('frail'))S.maxHp=Math.max(30,Math.round(S.maxHp*.75));
  if(G.r.includes('genius')){S.maxHp=Math.max(30,Math.round(S.maxHp*.85));fx+=eff({int:8})}
  if(G.r.includes('hot'))fx+=eff({fame:3});
  if(G.r.includes('memory'))fx+=eff({int:6});
  // ⚙️ แต้มชะตา (โหมดละเอียด) — 1 แต้ม = ก้อนเล็กๆ ตามชนิด
  try{const sp=(G.x&&G.x.sp)||{},U={pw:.05,mp:.25,int:3,cha:3,karma:5,fame:4},o={};for(const k in U){const v=Math.max(-3,Math.min(4,sp[k]|0));if(v)o[k]=k==='pw'||k==='mp'?+(v*U[k]).toFixed(2):v*U[k]}if(Object.keys(o).length)fx+=eff(o)}catch(e){}
  if(G.df==='easy')S.maxHp=Math.round(S.maxHp*1.2);if(G.df==='hard')S.maxHp=Math.max(30,Math.round(S.maxHp*.8));
  S.hp=Math.min(S.hp,S.maxHp);
  log(`🏯 <b>โลก「${E(G.n)}」</b> · โลกของ ${E(G.un||'นิรนาม')} — ${(G.f||[]).map(k=>FOC[k]?FOC[k].ic+' '+FOC[k].n:'').join(' · ')}`,'myth');
  log(`${st?st.ic:''} ชะตาในโลกนี้: <b>${st?st.n:''}</b> — ${st?st.d:''}${G.bg?`<br>✍️ ${E(G.bg)}`:''}${fx}`,'epic');
  if(G.e&&ERA[G.e]&&G.e!=='none')log(`${ERA[G.e].ic} <b>ยุค${ERA[G.e].n}</b> — ${ERA[G.e].d}`,'sum');
  if(GOAL[G.goal])log(`🎯 เป้าหมายของโลกนี้: <b>${gN({g:G.goal,x:G.x})}</b> — ${gD({g:G.goal,x:G.x})}${G.df&&G.df!=='normal'?` · ความยาก${DIFF[G.df].n}`:''}`,'sum');
  if(G.v&&G.v.n)log(`👹 ในโลกนี้มีคนชื่อ <b>${E(G.v.n)}</b>${G.v.ep?` 「${E(G.v.ep)}」`:''} ที่ชะตาผูกไว้กับคุณ คุณยังไม่รู้ว่าเขาจะเป็นอะไรในชีวิตคุณ`,'sum');
  if(G.r.length)log(`📜 กฎของโลกนี้: ${G.r.map(k=>RUL[k]?RUL[k].ic+' '+RUL[k].n:'').join(' · ')}`,'sum');
  if(S.pvK.g.length)log(`🪦 มีคน ${S.pvK.g.length} คนเคยใช้ชีวิตในโลกนี้มาก่อนคุณ ร่องรอยของพวกเขายังอยู่`,'sum');
  if(G.vk&&G.v&&G.v.n)log(`👹 ${E(G.v.n)} ถูกปราบในโลกนี้มาแล้ว ${fmt(G.vk)} ครั้ง ทุกครั้งเขากลับมาแข็งกว่าเดิม`,'sum');
  if(G.x&&G.x.cap)log(`⏳ ในโลกนี้ไม่มีใครอยู่เกิน ${G.x.cap} ปี`,'sum');
  if(G.x&&G.x.lo){const p0=String(G.x.lo).split(/\n\s*\n/).filter(t=>t.trim());log(`📖 <b>${E(G.n||'โลกนี้')}</b><br>${p0.slice(0,3).map(t=>E(t.slice(0,220))).join('<br>')}`,'epic')}
  if(G.c==='ztest')log('🧪 <b>โหมดทดลองเล่น</b> — ไม่บันทึกผล ไม่ขึ้นอันดับ','sum');
  try{csDraw()}catch(e){}
  try{const H0=LSg('murim_pvHeir',null);if(H0&&H0.c===G.c&&Date.now()-H0.at<900000){LSs('murim_pvHeir',null);S.pvK.cv=S.pvK.cv.map((v,i)=>Math.max(v,(H0.cv||[])[i]|0));log(`👪 คุณเกิดเป็นทายาทของ <b>${E(H0.n)}</b> คนในโลกนี้ยังจำชื่อนั้นได้${H0.mx?eff({fame:5})+(mny(H0.mx)?` · 💰 มรดก ${fmt(H0.mx)}`:''):eff({fame:5})}`,'epic')}}catch(e){}
  try{opening(S.pvK);mus(G.x&&G.x.mu&&G.x.mu.st)}catch(e){}
  try{island({ic:'🏯',h:'การสร้างโลก',t:`${G.n} · โดย ${G.un||'นิรนาม'}`,big:1})}catch(e){}
  try{if(G.c!=='ztest')api('pvplay',{c:G.c}).catch(()=>{})}catch(e){}
  try{render()}catch(e){}}catch(e){console.error('pv life',e)}},400)}
// ทุกปี: กฎรายปี + คนรุ่นก่อน
H.on('year','pv',()=>{const K=S&&S.pvK;if(!K||!S.alive)return;const a=S.age|0;
 try{legend(K,a)}catch(e){}
 try{twist(K,a)}catch(e){}
 try{const cap=K.x&&K.x.cap;if(cap&&a>=cap&&S.alive){S.deathCause=`ครบอายุขัยของโลกนี้ (${cap} ปี)`;S.hp=0;setTimeout(()=>{try{checkDeath()}catch(e){}},300)}}catch(e){}
 try{const it=(K.x&&K.x.it)||{};for(const k of K.f)if(it[k]===-1)S.edf['pv_'+k]=Math.random()<.4?1:0}catch(e){}
 try{const m=mny();if(m>(K.mx||0))K.mx=m;if((+S.fame||0)>(K.fx||0))K.fx=+S.fame||0}catch(e){}
 try{eraYear(K,a)}catch(e){}
 try{if(K.r.includes('poor')){const m=mny();if(m>3000&&(K.pp==null||a-K.pp>=2)){K.pp=a;const d=Math.round(m*.45);mny(-d);log(`🪙 ${rp(['บ้านไฟไหม้ทั้งที่ไม่มีใครจุดไฟ','ญาติห่างๆ โผล่มายืมเงินแล้วหายไป','คนส่งของหอบเงินหนีกลางทาง','เจ้าหน้าที่มาเก็บภาษีย้อนหลังที่ไม่มีใครเคยได้ยิน'])} <small style="opacity:.8">(💰 -${fmt(d)} · กฎ: จนตลอดกาล)</small>`,'sum')}}}catch(e){}
 // แซงอายุคนรุ่นก่อน
 try{for(const g of K.g){if(!K.gp[g.n]&&a>g.a&&g.a>=5){K.gp[g.n]=1;log(`🏆 คุณมีชีวิตยืนยาวกว่า <b>${E(g.n)}</b>${g.ep?` 「${E(g.ep)}」`:''} แล้ว (เขาอยู่ได้ ${fmt(g.a)} ปี)`,'sum');break}}}catch(e){}
 // ศิลาจารึกของคนรุ่นก่อน (ปีละไม่เกิน 1 · ไม่ทับเหตุการณ์อื่น)
 setTimeout(()=>{try{if(!S||!S.alive||!S.pvK||choice._cur||modalOpen)return;if(storyY(K,a))return;if(villain(K,a))return;if(heavy(K,a))return;if(a<10||Math.random()>.13)return;ghost()}catch(e){console.error('pv ghost',e)}},1600)});
// ✍️ เหตุการณ์ที่ผู้สร้างเขียนเอง (ผ่านการอนุมัติแล้ว) → แปลงเป็นข้อมูล EVD · ผลเลือกจากรายการ (ไม่ให้ใส่ตัวเลขเอง กันโลกปั๊มของ)
const EVX={good:{e:{karma:3,cha:2}},bad:{e:{hp:-12,karma:-2}},risk:{c:[.5,{pw:.06,fame:10},{hp:-20}]},money:{e:{mp:.3}},power:{e:{pw:.06}},karma:{e:{karma:6}},love:{e:{cha:4,karma:2}},wise:{e:{int:4}},fame:{e:{fame:12}}};
// ผู้สร้างคุมเวลาเอง (ช่วงอายุ เงื่อนไข ภาคต่อ) → ลงทะเบียนด้วยธงที่ไม่มีวันตั้ง แล้ว storyY() เป็นคนเรียก
const scl=(m,p)=>{const f=(POW[p]||POW[2])[1];if(f===1)return m;const S2=o=>{const r={};for(const k in o)r[k]=typeof o[k]==='number'?+(o[k]*f).toFixed(3):o[k];return r};return m.c?{c:[m.c[0],S2(m.c[1]),S2(m.c[2])]}:{e:S2(m.e)}};
const EWIN=k=>{const m=EVX[k]||EVX.good;return m.e||m.c[1]},ELOSE=k=>{const m=EVX[k]||EVX.bad;return m.e||m.c[2]};
function regEv(c,L){const id=i=>'pvu_'+c+'_'+i;if(EVD.get(id(0)))return;
 EVD.pack('pvu_'+c,L.map((q,i)=>({id:id(i),w:'*',need:'pvu__never',age:[0,999],p:0,once:1,t:'✍️ '+q.t,x:q.x+(q.cr?`<br><small class="pvCr">🔀 เรื่องนี้มาจากโลก「${E(q.cr.n)}」ของ ${E(q.cr.un)}</small>`:''),
  o:q.o.map(o=>{const lg=o.l?`${o.l}`:`${o.t}`;if(o.k==='mg'&&o.g)return{t:'🎮 '+o.t,fx:'mg',mg:{id:kid(c,o.g),title:q.t,th:.6,win:{pw:.05,fame:8},lose:{hp:-12},wl:'🎮 '+lg+' — สำเร็จ',ll:'🎮 '+lg+' — พลาดไป'}};
   const m=o.k==='cus'?{e:Object.assign({},o.fx||{})}:scl(EVX[o.k]||EVX.good,o.p);return m.c?{t:o.t,chance:[m.c[0],m.c[1],m.c[2],'🎲 '+lg+' — โชคเข้าข้าง','🎲 '+lg+' — แต่ไม่เป็นอย่างที่หวัง']}:{t:o.t,e:m.e,log:'✍️ '+lg}})})))}
function regMg(c,L){if(!L.length||EVD.get('pvm_'+c+'_0'))return;
 EVD.pack('pvm_'+c,L.map((q,i)=>({id:'pvm_'+c+'_'+i,w:'*',need:'pvu__never',age:[0,999],p:0,t:'🎮 '+q.t,x:q.x||q.t,
  o:[{t:'🎮 ลงมือ',fx:'mg',mg:(()=>{const id=kid(c,q.g),K0=/^k\d$/.test(q.g)?((((S.pvK||{}).x||{}).mk||[])[+q.g.slice(1)]||null):null;return{id,title:q.t,th:.6,win:EWIN(K0?K0.w:q.w),lose:ELOSE(K0?K0.l:q.l),wl:'🎮 '+q.t+' — สำเร็จ'+(K0&&K0.wl?' · '+K0.wl:''),ll:'🎮 '+q.t+' — พลาดไป'+(K0&&K0.ll?' · '+K0.ll:'')}})()},{t:'🚶 ไม่ยุ่ง',e:{},log:'🚶 คุณเลือกเดินผ่านไป'}]})))}
// ---------------------------------------------------------------- 🧩 ชั้นเรื่องของผู้สร้าง (ทุกปี ไม่เกิน 1 อย่าง)
const XEF=k=>{const m=EVX[k]||EVX.good;return m.e||(Math.random()<.5?m.c[1]:m.c[2])};
function cok(c,K,R){if(!c||!c.k)return true;const v=+c.v||0,cv=K.cv||[],n=k=>+S[k]||0;
 switch(c.k){case'fame':return n('fame')>=v;case'mp':return mny()>=v;case'karma':return n('karma')>=v;case'karmal':return n('karma')<=v;case'int':return n('int')>=v;case'cha':return n('cha')>=v;
  case'vil':return!!(K.v&&K.v.n&&!(K.vs||{}).d);case'twd':return!!K.twd;case'fac':return K.fac===v;case'loc':return K.loc===v;case'rl':return(K.rlf||[]).length>=v;
  case'cs1':return(cv[0]|0)>=v;case'cs1l':return(cv[0]|0)<=v;case'cs2':return(cv[1]|0)>=v;case'cs2l':return(cv[1]|0)<=v;
  case'goal':return!!(R&&R.won);case'nogoal':return!!(R&&!R.won);case'age':return(S.age|0)>=v;case'agel':return(S.age|0)<v;case'vk':return(K.vs||{}).d==='kill';case'vr':return(K.vs||{}).d==='redeem'}return true}
function csAdd(i,d){const K=S.pvK,C=K&&K.x&&K.x.cs&&K.x.cs[i];if(!C||!d)return'';const o=K.cv[i]|0;K.cv[i]=Math.max(0,Math.min(100,o+d));csDraw();return` <small class="gain">${E(C.ic||'📊')} ${E(C.n)} ${d>0?'+':''}${d} (${K.cv[i]})</small>`}
function runEv(K,i){const id='pvu_'+K.c+'_'+i;if(!EVD.get(id))return false;K.ce=i;K.evd[i]=1;const ok=EVD.run(id);if(!ok)K.ce=null;return!!ok}
function storyY(K,a){const X=K.x||{};
 // ชะตาให้เลือก (ครั้งแรกที่ว่าง)
 if(K.sfp&&a>=5){K.sfp=0;const L=X.sf||[];choice('🎴 ชะตาที่ติดตัวมา',`ในโลก「${E(K.n)}」 ทุกคนเกิดมาพร้อมชะตาหนึ่งอย่าง ของคุณคือ…`,L.map(q=>({t:`🎴 ${q.n}`,s:q.d||'',f(){const e=XEF(q.k);log(`🎴 ชะตาของคุณ: <b>${E(q.n)}</b>${q.d?' — '+E(q.d):''}${eff(e)}${csAdd(0,q.s1|0)}`,'epic')}})));return true}
 // เลือกฝ่าย อายุ 12+
 if((X.fa||[]).length>=2&&K.fac<0&&a>=12&&!K.fap){K.fap=1;choice('🚩 ถึงเวลาเลือกข้าง',`ในโลกนี้ไม่มีใครอยู่ตรงกลางได้นาน ทุกฝ่ายส่งคนมาหาคุณ`,X.fa.map((q,j)=>({t:`${q.ic||'🚩'} ${q.n}`,s:q.d||'',f(){K.fac=j;S.edf['pvfa_'+j]=1;log(`${E(q.ic||'🚩')} คุณเข้าร่วม <b>${E(q.n)}</b>${eff(XEF(q.k))}`,'epic')}})));return true}
 // ภาคต่อที่ถึงเวลา
 const due=(K.q||[]).findIndex(z=>a>=z.at);if(due>=0){const z=K.q.splice(due,1)[0];if(runEv(K,z.i))return true}
 // ของวิเศษ
 for(let j=0;j<(X.rl||[]).length;j++){const q=X.rl[j];if(K.rlf.includes(j)||(K.rls||{})[j])continue;const at=q.a||((K.c.charCodeAt(0)+j*17)%40+15);if(a<at||Math.random()>.35)continue;K.rls=K.rls||{};K.rls[j]=1;
  choice(`${q.ic||'🔮'} ${q.n}`,`${E(q.d||'ของบางอย่างรอคุณอยู่')}<br>มันดูเหมือนรอคนที่ใช่มานาน`,[{t:'✋ เก็บไว้',s:'ของวิเศษประจำโลกนี้',f(){K.rlf.push(j);log(`${E(q.ic||'🔮')} คุณได้ <b>${E(q.n)}</b>${eff(XEF(q.k))}`,'epic')}},{t:'🚶 ปล่อยไว้ที่เดิม',s:'บางอย่างไม่ควรมีเจ้าของ',f(){log(`🚶 คุณปล่อย ${E(q.n)} ไว้ที่เดิม${eff({karma:2})}`,'sum')}}]);return true}
 // 📍 ย้ายที่อยู่ (ทุก ~10 ปี)
 if((X.pl||[]).length&&a>=10&&a-(K.ply==null?-99:K.ply)>=10&&Math.random()<.5){K.ply=a;const P0=X.pl;choice('📍 ถึงเวลาออกเดินทาง',K.loc>=0&&P0[K.loc]?`คุณอยู่ที่ ${E(P0[K.loc].n)} มาหลายปี ถนนเส้นใหม่เรียกหา`:'โลกนี้กว้างกว่าที่คุณเคยรู้ ที่ไหนสักแห่งรอคุณอยู่',P0.map((q,j)=>({t:`${q.ic||'📍'} ${q.n}`,s:q.d||'',f(){K.loc=j;log(`${E(q.ic||'📍')} คุณไปถึง <b>${E(q.n)}</b>${q.d?' — '+E(q.d):''}${eff(XEF(q.k))}`,'epic')}})).concat(K.loc>=0?[{t:'🏠 อยู่ที่เดิม',s:'ไม่ไปไหน',f(){log('🏠 คุณเลือกอยู่ที่เดิม','sum')}}]:[]));return true}
 // 👥 ตัวร้ายเพิ่ม: 3 ครั้งในชีวิต
 for(let j=0;j<(X.vx||[]).length;j++){const V=X.vx[j];K.vxs=K.vxs||[];const st=K.vxs[j]|0;if(st>=3)continue;const at=[16,32,50][st]+j*4+(st?Math.max(0,(X.sa|0)-16):0);if(a<at||Math.random()>.5)continue;K.vxs[j]=st+1;const q=(V.q||[])[st]||'';
  choice(`👥 ${V.n}${V.ep?' 「'+V.ep+'」':''}`,`${q?`<i class="pvQ">“${E(q)}”</i><br>`:''}${['คนแปลกหน้าคนนี้ขวางทางคุณเป็นครั้งแรก','เขากลับมาอีกครั้ง แข็งกว่าเดิม','ครั้งสุดท้าย ไม่มีใครถอยได้อีกแล้ว'][st]}`,[
   {t:'⚔️ สู้',s:'ชนะได้ชื่อเสียง แพ้เจ็บตัว',f(){const ok=Math.random()<vch(K,.5-st*.08);log(ok?`⚔️ คุณชนะ ${E(V.n)}${eff({fame:8+st*6,pw:.03})}`:`⚔️ ${E(V.n)} ชนะคุณ${eff({hp:-12-st*6})}`,ok?'epic':'')}},
   {t:'🗣️ คุยกันก่อน',s:'บางคนแค่อยากให้มีคนฟัง',f(){const ok=Math.random()<.5;log(ok?`🗣️ ${E(V.n)} เงียบไปนาน แล้วเดินจากไปโดยไม่ทำอะไร${eff({karma:4,cha:2})}`:`🗣️ ${E(V.n)} หัวเราะใส่คำพูดของคุณ${eff({cha:-1,hp:-5})}`,'sum')}},
   {t:'🚶 หลบไปก่อน',s:'ไม่เสียอะไร ไม่ได้อะไร',f(){log(`🚶 คุณหลบ ${E(V.n)} ได้ครั้งนี้`,'sum')}}]);return true}
 // เหตุการณ์ที่เขียนเอง (ไม่ใช่ภาคต่อ)
 const L=(K.evs||[]).map((q,i)=>[q,i]).filter(([q,i])=>!K.evd[i]&&!q.ch&&a>=Math.max(3,q.a|0)&&(!q.a2||a<=q.a2)&&cok(q.c,K));
 if(L.length&&Math.random()<.22){const[q,i]=rp(L);if(runEv(K,i))return true}
 // มินิเกมของโลก
 const M=X.mg||[];if(M.length&&a>=8&&a-(K.mgy|0)>=4&&Math.random()<.12){K.mgy=a;const i=Math.floor(Math.random()*M.length);if(EVD.run('pvm_'+K.c+'_'+i))return true}
 return false}
// ตัวเลือกในเหตุการณ์ที่เขียนเอง → ค่าพิเศษ · ภาคต่อ · สถิติให้ผู้สร้าง
H.on('picked','pv-story',({title,i})=>{const K=S&&S.pvK;if(!K||K.ce==null||!/^✍️/.test(String(title||'')))return;const ei=K.ce;K.ce=null;const q=(K.evs||[])[ei],o=q&&q.o[i];if(!o)return;
 if(K.pk.length<30)K.pk.push(ei+'_'+i);
 try{const SC=K.x&&K.x.sc;if(SC&&o.cl>=0&&SC.k[o.cl]){const all=LSg('murim_pvClue',{})||{},A=all[K.c]=all[K.c]||[];if(!A.includes(o.cl)){A.push(o.cl);LSs('murim_pvClue',all);const n=SC.k.filter(Boolean).length;log(`🧩 <b>เบาะแส: ${E(SC.k[o.cl])}</b> (${A.length}/${n}) — ความลับ「${E(SC.n)}」${A.length>=n?' · <b>ครบแล้ว ตอนจบลับเปิดแล้ว</b>':''}`,'epic')}}}catch(e){}const g=csAdd(0,o.s1|0)+csAdd(1,o.s2|0);if(g)try{log('📊'+g,'sum')}catch(e){}
 if(o.nx>=0&&(K.evs||[])[o.nx])K.q.push({i:o.nx,at:(S.age|0)+3+Math.floor(Math.random()*6)})});
// 🔤 คำเรียกในโลกนี้ (เฉพาะข้อความ ไม่แตะแท็ก)
function glsH(h){const X=(S&&S.pvK&&S.pvK.x)||{},G=(X.gl||[]).concat(X.rn||[]);if(!G.length||!h)return h;return String(h).split(/(<[^>]*>)/).map(p=>p[0]==='<'?p:gls(p,G)).join('')}
H.filter('feed','pv-mk',a=>{try{const K=S&&S.pvK,M=K&&K.x&&K.x.mk;if(M&&M.length&&a&&a.html&&/🎮 /.test(a.html)){const t=String(a.html);(K.x.mg||[]).forEach(q=>{const m=/^k(\d)$/.exec(q.g||'');if(!m||!t.includes('🎮 '+q.t+' — '))return;K.mr=K.mr||[];const z=K.mr[+m[1]]=K.mr[+m[1]]||{w:0,l:0};if(t.includes(' — สำเร็จ'))z.w++;else if(t.includes(' — พลาดไป'))z.l++})}}catch(e){}return a});
H.filter('feed','pv-gl',a=>{try{if(a&&S&&S.pvK&&a.html)a.html=glsH(a.html)}catch(e){}return a});
H.filter('choice','pv-gl',a=>{try{const X=a&&S&&S.pvK&&S.pvK.x;if(X&&X.vq&&S.pvK.v&&S.pvK.v.n&&/^👹/.test(String(a.title||''))&&String(a.title).includes(S.pvK.v.n)){const st=Math.max(0,((S.pvK.vs||{}).st|0)-1),q=X.vq[Math.min(3,st)];S.pvK.vqd=S.pvK.vqd||{};if(q&&!S.pvK.vqd[st]){S.pvK.vqd[st]=1;a.text=`<i class="pvQ">“${E(q)}”</i><br>`+a.text}}
 if(X&&((X.gl||[]).length||(X.rn||[]).length)){a.title=glsH(a.title);a.text=glsH(a.text);(a.opts||[]).forEach(o=>{if(o.t)o.t=glsH(o.t);if(o.s)o.s=glsH(o.s)})}}catch(e){}return a});
// 📊 ค่าพิเศษบนแถบบน (เขียนเฉพาะตอนค่าเปลี่ยน)
function csDraw(){try{const K=S&&S.alive&&S.pvK,C=K&&K.x&&K.x.cs;let r=$i('pvCs');if(!C||!C.length){if(r)r.remove();return}
 const top=D.querySelector('#game .box.top');if(!top)return;if(!r||!top.contains(r)){r=D.createElement('div');r.id='pvCs';const pr=$i('qPinRow');(pr&&top.contains(pr)?pr:top.lastElementChild||top).insertAdjacentElement('afterend',r)}
 const sig=C.map((c,i)=>c.n+(K.cv[i]|0)).join('|');if(r.dataset.sig===sig)return;r.dataset.sig=sig;
 r.innerHTML=C.map((c,i)=>`<span class="pvCsB"><i>${E(c.ic||'📊')}</i>${E(c.n)} <b>${K.cv[i]|0}</b><em style="width:${K.cv[i]|0}%"></em></span>`).join('')}catch(e){}}
setInterval(()=>{try{if(typeof S!=='undefined'&&S&&S.pvK&&S.pvK.x&&(S.pvK.x.cs||[]).length)csDraw();else{const r=$i('pvCs');if(r)r.remove()}}catch(e){}},1500);
// 🏁 ตอนจบหลายแบบ
function endPick(K,R){try{const SC=K.x&&K.x.sc;if(SC){const A=((LSg('murim_pvClue',{})||{})[K.c])||[];if(A.length>=SC.k.filter(Boolean).length)return{i:9,n:'🧩 '+(SC.en||'ตอนจบลับ'),t:SC.t||'',sec:1}}}catch(e){}const L=(K.x&&K.x.ends)||[];for(let i=0;i<L.length;i++)if(cok(L[i].c,K,R))return{i,n:L[i].n,t:L[i].t};return null}
// เงิน: ยุคปัจจุบัน/นภาเก็บใน S.mw.money
function mny(d){try{const o=typeof S.money==='number'?S:(S.mw&&typeof S.mw.money==='number'?S.mw:null);if(!o)return 0;if(d)o.money=Math.max(0,o.money+d);return o.money}catch(e){return 0}}
// 🌀 จุดหักมุม: ถึงอายุที่ตั้ง ยุคเปลี่ยนกะทันหัน
function twist(K,a){const tw=K.x&&K.x.tw;if(!tw||K.twd||a<tw.a)return;if(tw.e==='godup'){K.twd=1;try{if(!S.xt&&typeof ascendGod==='function'){ascendGod();log('⛩️ <b>จุดหักมุมของโลก</b> — ฟ้าเปิดออกกลางวัน แสงทองดึงคุณขึ้นไปทั้งที่ยังไม่พร้อม คุณลืมตาอีกทีในแดนเทพ','myth');island({ic:'⛩️',h:'จุดหักมุมของโลก',t:'ถูกดึงขึ้นแดนเทพ',big:1})}}catch(e){}return}if(!ERA[tw.e])return;K.twd=1;if(K.e&&K.e!=='none')delete S.edf['pve_'+K.e];K.e=tw.e;if(tw.e!=='none')S.edf['pve_'+tw.e]=1;
 log(`🌀 <b>จุดหักมุมของโลก</b> — ${ERA[tw.e].ic} ยุค${ERA[tw.e].n} มาถึงโดยไม่มีใครทันตั้งตัว · ${ERA[tw.e].d}`,'myth');try{island({ic:'🌀',h:'จุดหักมุมของโลก',t:'ยุค'+ERA[tw.e].n,big:1})}catch(e){}}
// 📜 ตำนานของภพ: ประโยคที่ผู้สร้างเขียน โผล่ทีละประโยคช่วงอายุ 8 / 25 / 45
function legend(K,a){const L=((K.x&&K.x.lg)||[]).filter(x=>x&&x.trim());const at=[8,25,45];const i=K.lg|0;if(i>=L.length||a<at[i])return;K.lg=i+1;
 log(`📜 ${rp(['คนเฒ่าในละแวกเล่าว่า','มีข่าวลือหนาหูว่า','คุณได้ยินเด็กๆ ร้องเพลงที่มีเนื้อว่า','ในตำราเก่าเล่มหนึ่งเขียนไว้ว่า'])} “${E(L[i])}”`,'sum')}
// 🌀 แนวที่ตั้งเป็น "หนัก": ปีละ 15% ดึงเหตุการณ์ของแนวนั้นที่เข้าเงื่อนไขมาเพิ่ม · "เบา" ไม่ทำอะไร (ปกติ = ตามเดิม)
function heavy(K,a){const it=(K.x&&K.x.it)||{},hv=Object.keys(it).filter(k=>it[k]===1);if(!hv.length||a<6||Math.random()>.15||!window.EVD)return false;
 const f=S.edf||{},cd=S.edcd||{};const ok=e=>{if(!e||e.root||!e.need||!hv.some(k=>e.need==='pv_'+k))return false;if(e.age&&(a<e.age[0]||a>e.age[1]))return false;if(e.not&&f[e.not])return false;const l=cd[e.id];return l==null||(!e.once&&a-l>=(e.cd==null?25:e.cd))};
 const L=EVD.list().map(EVD.get).filter(ok);if(!L.length)return false;return !!EVD.run(rp(L).id)}
H.on('life','pv-wn',()=>{if(!(S&&S.pvK))wn(null)});
function ghost(){const K=S&&S.pvK;if(!K)return;const a=S.age|0;{const left=K.g.filter(g=>!K.gm[g.n]);if(!left.length)return;
  const g=rp(left);K.gm[g.n]=1;const older=a<g.a;
  choice(`🪦 ศิลาจารึกของ ${g.n}`,`ข้างทางมีศิลาก้อนหนึ่งจมดินอยู่ครึ่งหนึ่ง สลักชื่อ “${E(g.n)}”${g.ep?` ฉายา「${E(g.ep)}」`:''} อยู่ในโลกนี้ได้ ${fmt(g.a)} ปี${g.c?` · ${E(g.c)}`:''}<br>${older?'คนรุ่นก่อนที่ไปได้ไกลกว่าคุณตอนนี้':'คุณผ่านอายุของเขามาแล้ว'} ใต้ศิลามีกล่องไม้ผุๆ ฝังอยู่`,[
   {t:'🙇 คำนับแล้วจุดธูปให้',s:'ให้เกียรติคนรุ่นก่อน',f(){log(`🙇 คุณจุดธูปให้ ${E(g.n)} ควันลอยตรงขึ้นฟ้าโดยไม่มีลมพัด${eff({karma:3,hp:5})}`,'sum')}},
   {t:'📖 เปิดกล่องอ่านบันทึกที่เขาทิ้งไว้',s:'เรียนจากความผิดพลาดของเขา',f(){log(`📖 บันทึกของ ${E(g.n)} เขียนถึงวันสุดท้ายของเขา${g.c?` (${E(g.c)})`:''} คุณจำไว้ทุกบรรทัด${eff({int:3})}`,'sum')}},
   {t:'⛏️ ขุดหาของที่ฝังไว้ด้วย',s:'ไม่ให้เกียรติคนตาย',f(){const ok=Math.random()<.5;log(ok?`⛏️ ใต้กล่องมีถุงเงินกับยาเม็ดเก่าที่ยังใช้ได้${eff({mp:.3,pw:.02,karma:-4})}`:`⛏️ ขุดลงไปเจอแต่กระดูก คืนนั้นคุณฝันถึงคนชื่อ ${E(g.n)} ยืนมองอยู่ปลายเตียง${eff({karma:-5,hp:-8})}`,ok?'sum':'')}}])}}

// ---------------------------------------------------------------- ชื่อที่ผู้สร้างตั้ง → ตัวแทนในเหตุการณ์ ({pvM} {pvA} {pvV})
function wn(K){try{const W=X().WN;if(!W)return;for(const w of Object.keys(W)){if(!W[w])continue;W[w].pvM=K&&K.m?K.m:'อาจารย์';W[w].pvA=K&&K.a?K.a:'เพื่อนเก่า';W[w].pvV=K&&K.v?K.v.n:'คนแปลกหน้า';const ch=(K&&K.x&&K.x.ch)||{};W[w].pvR=ch.rv||'คู่แข่ง';W[w].pvL=ch.lv||'คนรัก';W[w].pvD=ch.dp||'ลูกศิษย์'}}catch(e){}}
// ---------------------------------------------------------------- 🌍 ยุค: ผลเล็กๆ รายปี (เหตุการณ์ใหญ่อยู่ใน evp-pv2.js)
function eraYear(K,a){const hard=K.df==='hard'?1.5:1,e=K.e;
 try{for(const q of (K.x&&K.x.cr)||[])if(a>=6&&Math.random()<(q.f||10)/100){log(`${E(q.ic||'📜')} <b>กฎของโลก: ${E(q.n)}</b>${q.d?' — '+E(q.d):''}${eff(XEF(q.k))}`,'sum');break}}catch(x){}
 if(!e||e==='none'||a<6)return;
 if(e==='custom'){const C=K.x&&K.x.ce;if(!C)return;const L=(C.ln||[]).filter(Boolean);if(Math.random()<.12*hard)log(`${E(C.ic||'✏️')} ${L.length?E(rp(L)):'ยุค'+E(C.n)+'ยังไม่จบ'}${eff(XEF(C.k))}`,'sum');return}if(ERA[e]&&typeof ERA[e].yr==='function'){ERA[e].yr({K,a,hard,eff,log,mny,fmt,rp});return}
 const R=Math.random();
 if(e==='war'&&R<.08*hard){const m=typeof S.money==='number'?S.money:0,d=Math.round(m*.12*hard);if(d>0){S.money-=d;log(`⚔️ ทหารผ่านมาเกณฑ์เสบียง <small style="opacity:.8">(💰 -${fmt(d)} · ยุคสงคราม)</small>`,'sum')}}
 else if(e==='plague'&&R<.07*hard)log(`🦠 ไข้ดำเวียนมาอีกระลอก คนในซอยหายไปอีกสองหลัง${eff({hp:-Math.round(6*hard)})}`,'sum');
 else if(e==='golden'&&R<.1)log(`🎆 ปีนี้ข้าวดี ตลาดคึกคัก ทุกคนยิ้มง่าย${eff({mp:.08,cha:1})}`,'sum');
 else if(e==='fall'&&R<.08*hard){const m=typeof S.money==='number'?S.money:0,d=Math.round(m*.1*hard);if(d>0){S.money-=d;log(`🏚️ ขันทีขึ้นภาษีอีกรอบ ไม่มีใครกล้าถามว่าเอาไปทำอะไร <small style="opacity:.8">(💰 -${fmt(d)})</small>`,'sum')}}
 else if(e==='dark'&&R<.07*hard)log(`🌑 คนของพรรคมารเดินตรวจตลาด ทุกคนก้มหน้าหลบ${eff({karma:-1,fame:-1})}`,'sum')}
// ---------------------------------------------------------------- 👹 ตัวร้ายประจำภพ: 4 ช่วงชีวิต · ทางแยก foe/friend/cold/pity/dark · ตอนจบหลายแบบ
const VI={ // ประโยคบอกนิสัยในฉากแรก
 cruel:'แววตาที่ไม่กะพริบเลยเวลามีคนเจ็บ',cunning:'รอยยิ้มที่มาก่อนคำพูดเสมอ',hypo:'คำพูดเรื่องคุณธรรมที่สวยเกินไป',mad:'นิ้วที่สั่นอยู่ตลอดเวลาเหมือนกำลังร่ายวิชาในหัว',grief:'ความเศร้าที่ลึกเกินอายุ'};
const VD={ // สิ่งที่ตัวร้ายทำในช่วงที่ 2
 cruel:'{V}เผาหมู่บ้านทั้งหมู่บ้านเพราะหัวหน้าหมู่บ้านไม่ยอมคุกเข่า ไฟลุกสามวันสามคืน',
 cunning:'{V}ใส่ร้ายคนดีคนหนึ่งจนถูกประหารกลางตลาด แล้วยึดทุกอย่างของเขาด้วยเอกสารที่ถูกต้องทุกฉบับ',
 hypo:'{V}ได้เป็นผู้นำพันธมิตรฝ่ายธรรมะ แล้วประกาศกวาดล้าง "พวกนอกรีต" ซึ่งก็คือทุกคนที่ขวางทางเขา',
 mad:'{V}ฝึกวิชาต้องห้ามจนคลั่ง ดูดพลังคนในสำนักตัวเองไปสามสิบคน',
 grief:'{V}ฆ่าคนทั้งตระกูลที่เขาเชื่อว่าทำให้คนรักของเขาตาย รวมถึงคนที่ไม่รู้เรื่องอะไรเลย'};
const VM={ // แรงจูงใจที่เปิดเผยในทาง pity
 cruel:'ตอนเด็ก{V}ถูกขังในกรงหมาสามปี "ความกลัวคือสิ่งเดียวที่ทำให้คนไม่ทำร้ายเจ้า"',
 cunning:'{V}เคยซื่อสัตย์ จนพ่อที่ซื่อสัตย์ที่สุดในเมืองตายอย่างยากจน "ความซื่อมันไม่มีราคา"',
 hypo:'{V}เชื่อในคุณธรรมจริงๆ แค่เชื่อว่าคนที่ไม่เห็นด้วยไม่ใช่คน',
 mad:'{V}แค่อยากรู้ว่ายอดเขาของวิชาหน้าตาเป็นยังไง และไม่เคยมีใครบอกให้หยุด',
 grief:'คนรักของ{V}ตายในอ้อมแขนเขา และไม่มีใครถูกลงโทษ'};
const VR0={ // ฉากเจอครั้งแรกตามความสัมพันธ์
 stranger:'เด็กแปลกหน้าคนหนึ่งแย่งข้าวปั้นจากขอทานชราตรงหน้าคุณ แล้วหันมาสบตาคุณเหมือนท้าว่าจะทำอะไร เขาบอกชื่อว่า{V}',
 senior:'{V}ศิษย์พี่คนเก่งที่สุดในสำนัก ต้อนรับคุณวันแรกด้วยการเตะถังน้ำให้คว่ำใส่เท้า "ข้าจะดูว่าเจ้าอยู่ได้กี่วัน"',
 fiance:'ผู้ใหญ่พาคุณไปพบ{V} คู่หมั้นที่ตกลงกันไว้ตั้งแต่เกิด {V}มองคุณเหมือนมองของที่ซื้อมาผิด',
 foster:'{V}คือคนที่ช่วยครอบครัวคุณตอนลำบาก ทุกคนในบ้านเรียกเขาว่าผู้มีพระคุณ วันนี้เขาลูบหัวคุณแล้วกระซิบ "วันหนึ่งเจ้าต้องตอบแทนข้า"',
 blood:'{V}คือพี่น้องร่วมสายเลือดที่โตมาด้วยกัน วันนี้{V}ผลักคุณตกบ่อน้ำแล้วยืนมองอยู่ข้างบน รอดูว่าคุณจะขึ้นมาได้ไหม'};
const GW={vn:['เยี่ยนหลัว','ไป๋อู๋ซิน','ม่อเทียนจวิน','หลิงเซวี่ย','ฉินอู๋ซาง','ซือหม่าเหยียน','เฟิงหลิ่ว','หานซื่อ'],ve:['จอมมารพันหน้า','กระบี่ไร้เงา','ผู้กลืนดวงดาว','บุปผาพิษ','ราชันย์โลหิต','ผู้พิพากษาสวรรค์'],
 mn:['เฒ่าหลี่ขาเป๋','แม่ชีหลิว','ปู่เฉียนตาบอด','อาจารย์ซูเมาเหล้า'],an:['เสี่ยวหยู','อาเหลียง','ซินเอ๋อร์','หมิงจู'],mic:'🧓',mlb:'อาจารย์',rel:{},
 ph:['ยุทธภพที่ทุกจอกเหล้ามีพิษ','ไว้ใจได้แค่หมอเฒ่าตาบอดหลังตลาด','เกิดในคืนที่จันทร์แดงทั้งดวง','ว่ากันว่าใต้บ่อน้ำกลางเมืองมีกระบี่ที่ไม่ขึ้นสนิม','คนเฒ่าห้ามออกจากบ้านคืนเดือนมืด','ใครเห็นนกกระเรียนขาวบินกลับด้านจะได้พบคนที่รอ'],
 VI,VD,VM,VR0,N:{elder:'ผู้อาวุโสของสำนักธรรมะ',lair:'ศาลร้างบนเขา',retreat:'ขึ้นเขาไปฝึกคนเดียวเจ็ดปี',redeem:'ปีต่อมาเขาบวชเป็นพระอยู่วัดบนเขา ทุกปีส่งชาใบแรกของฤดูมาให้คุณ',tower:'ยอดหอ',place:'ยอดเขา',world:'ยุทธภพ',roof:'หลังคาศาล',back:'หลังศาล',river:'แม่น้ำ',blade:'ดาบ'}};
function gen(b){const g=(BASE[b]||BASE.murim).g;const o=(window._pvG||{})[g];if(!o||g==='wuxia')return GW;const r=Object.assign({},GW,o);r.N=Object.assign({},GW.N,o.N||{});['VI','VD','VM','VR0'].forEach(k=>r[k]=Object.assign({},GW[k],o[k]||{}));return r}
function vn(K){const v=K.v;return E(v.n)+(v.ep?`「${E(v.ep)}」`:'')}
function vt(t,K){return String(t).replace(/\{V\}/g,E(K.v.n))}
function vch(K,base){const g=(()=>{try{return(realmIdx()-(K.r0||0))*.15}catch(e){return 0}})();return Math.max(.1,Math.min(.9,base+g-(K.vs.pw||0)*.08+(K.df==='easy'?.1:K.df==='hard'?-.1:0)))}
function vset(K,p){if(p)K.vs.p=p}
function villain(K,a){if(!K.v||!K.v.n)return false;const V=K.vs,tr=K.v.tr||'cruel',G=gen(K.b),N=G.N;
 const off=Math.max(0,((K.x&&K.x.sa)|0)-10),due=(st,lo,hi)=>V.st===st&&a>=lo+(st?off:0)&&(a>=hi+(st?off:0)||Math.random()<.3);
 if(due(0,10,20)){V.st=1;
  choice(`👹 ${K.v.n}`,`${K.x&&K.x.vrc?`คุณเจอ${vn(K)}ครั้งแรก — เขาคือ<b>${E(K.x.vrc)}</b>`:vt(G.VR0[K.v.rel]||G.VR0.stranger,K)}<br>สิ่งที่คุณจำได้จากวันนั้นคือ${K.x&&K.x.vtc?E(K.x.vtc):G.VI[tr]}`,[
   {t:'✊ ไม่ยอมแพ้ ขวางหน้าไว้',s:'เริ่มเป็นศัตรู',f(){vset(K,'foe');log(`✊ คุณไม่หลบตา ${vn(K)}ยิ้มมุมปาก "จำหน้าข้าไว้"${eff({fame:3,hp:-5})}`,'epic')}},
   {t:'🤝 ยื่นมือให้',s:'ลองเป็นเพื่อน',f(){vset(K,'friend');log(`🤝 ${vn(K)}มองมือคุณนานเหมือนไม่เคยมีใครยื่นให้ แล้วจับมันไว้${eff({cha:2})}`,'epic')}},
   {t:'🚶 เมินแล้วเดินผ่าน',s:'ไม่ยุ่งเกี่ยว',f(){vset(K,'cold');log(`🚶 คุณเดินผ่านไปเหมือนไม่เห็น ${vn(K)}จำคุณได้ แต่คุณลืมเขาไปในไม่กี่วัน${eff({int:1})}`,'sum')}}]);return true}
 if(due(1,18,35)){V.st=2;const deed=vt(G.VD[tr],K);const o=[];
  o.push({t:'⚔️ ขัดขวางเขา',s:'ศึกครั้งแรก',f(){const ok=Math.random()<vch(K,.45);vset(K,'foe');if(ok){V.hum=1;log(`⚔️ คุณขวาง${vn(K)}ไว้ได้ต่อหน้าทุกคน เขาถอยไปพร้อมรอยแผลที่แก้มกับความแค้นที่ไม่มีวันลืม${eff({fame:25,pw:.03})}`,'epic')}else{V.pw++;log(`🩸 ${vn(K)}เหนือกว่าที่คิด เขาเหยียบมือคุณกับพื้นแล้วกระซิบ "ยังไม่ถึงเวลาของเจ้า"${eff({hp:-25,fame:-5})}`,'')}}});
  if(V.p==='friend')o.push({t:'🖤 ช่วยเขา',s:'เพื่อนคือเพื่อน',f(){vset(K,'dark');V.pw++;log(`🖤 คุณยืนข้าง${vn(K)} ในคืนที่ทุกคนเกลียดเขา เขาจะไม่ลืมเรื่องนี้ และคุณก็เช่นกัน${eff({pw:.06,karma:-8,mp:.3})}`,'epic')}});
  o.push({t:'🗣️ ไปหาเขาเพื่อถามว่าทำไม',s:'อยากเข้าใจ',f(){vset(K,'pity');log(`🗣️ ${vt(G.VM[tr],K)} คุณกลับมาพร้อมคำตอบที่หนักกว่าที่คิด${eff({int:4,karma:2})}`,'epic')}});
  o.push({t:'🚪 ปล่อยไป ไม่ใช่เรื่องของเรา',f(){V.pw++;vset(K,V.p==='friend'?'friend':'cold');log(`🚪 คุณปิดประตูบ้าน ข่าวเรื่อง${vn(K)}ดังขึ้นทุกปี พร้อมกับอำนาจของเขา${eff({karma:-3})}`,'sum')}});
  choice(`👹 ${K.v.n} ${a} ปีต่อมา`,`${deed}<br>${V.p==='friend'?`${vn(K)}มาหาคุณเป็นคนแรก "เจ้าเป็นคนเดียวที่ข้าไว้ใจ"`:V.p==='foe'?'เขายังจำหน้าคุณได้':'ทั้ง${N.world}พูดถึงชื่อนี้'}`,o);return true}
 if(due(2,30,50)){V.st=3;const who=K.m?{n:K.m,r:'อาจารย์'}:K.a?{n:K.a,r:'คนสำคัญ'}:null;
  if(V.p==='dark'){choice(`👹 คำขอของ ${K.v.n}`,`${vn(K)}ยื่นมีดให้คุณ "${who?`${E(who.n)} รู้ความลับของเรา`:'${N.elder}รู้ความลับของเรา'} ถ้าเจ้ายังเป็นพวกข้า คืนนี้จัดการซะ"`,[
    {t:'🗡️ ทำตาม',f(){V.pw++;V.lost=who?who.n:'';log(`🗡️ คุณกลับมาตอนรุ่งสาง มือยังสั่น ${vn(K)}รินเหล้าให้คุณเป็นครั้งแรก${eff({pw:.08,karma:-15})}`,'')}},
    {t:'🔪 แทงมีดคืนใส่เขาแทน',s:'หักหลังกันตรงนี้',f(){const ok=Math.random()<vch(K,.4);vset(K,'foe');if(ok){V.pw=Math.max(0,V.pw-1);log(`🔪 มีดเฉียดหัวใจ${vn(K)}ไปครึ่งนิ้ว เขาหนีไปได้ แต่ไม่มีวันหายดี${eff({karma:8,fame:20})}`,'epic')}else log(`🩸 เขาจับข้อมือคุณได้ก่อน "ข้ารู้อยู่แล้ว"${eff({hp:-35,karma:5})}`,'')}},
    {t:'🌫️ หนีไปเตือน' + (who?who.r:'เขา'),f(){vset(K,'foe');log(`🌫️ คุณขี่ม้าทั้งคืนไปเตือน${who?E(who.n):'ผู้อาวุโส'} ตั้งแต่คืนนั้นคุณกับ${vn(K)}เป็นศัตรูกันจนตาย${eff({karma:6})}`,'epic')}}]);return true}
  if(V.p==='pity'){choice(`👹 ${K.v.n} มาหาคุณกลางดึก`,`${vn(K)}นั่งลงหน้าบ้านคุณโดยไม่ถืออาวุธ "เจ้าเป็นคนเดียวที่เคยถามว่าทำไม" เขาว่า "ข้าเหนื่อยแล้ว แต่ข้าหยุดไม่เป็น"`,[
    {t:'🍵 ชวนเข้ามาคุยจนเช้า',s:'อาจหยุดเขาได้',f(){V.soft=(V.soft||0)+1;log(`🍵 คุยกันจนไก่ขัน ไม่มีคำสัญญาอะไร แต่${vn(K)}เดินจากไปช้ากว่าที่เดินมา${eff({karma:5,cha:2})}`,'epic')}},
    {t:'⚔️ "งั้นข้าจะหยุดเจ้าเอง"',f(){vset(K,'foe');log(`⚔️ เขาพยักหน้าเหมือนรอคำนี้อยู่ "ดี อย่างน้อยก็มีคนหยุด"${eff({fame:5})}`,'epic')}}]);return true}
  if(who){choice(`👹 ${K.v.n} มาเอาคืน`,`${vn(K)}จับตัว${E(who.n)} ${who.r}ของคุณไว้ที่${N.lair} ส่งจดหมายมาว่า "มาคนเดียว"`,[
    {t:'🏃 ไปคนเดียวตามนัด',s:'อาจไม่รอดทั้งคู่',f(){const ok=Math.random()<vch(K,.5);if(ok){log(`🏃 คุณฝ่าเข้าไปพาตัว${E(who.n)}ออกมาได้ ${vn(K)}ยืนมองจาก${N.roof} "ครั้งหน้าข้าจะไม่พลาด"${eff({fame:30,hp:-15})}`,'epic')}else{V.lost=who.n;V.pw++;log(`🕯️ คุณไปถึงช้ากว่าเวลาครึ่งก้านธูป ${E(who.n)}จากไปแล้ว ${vn(K)}ทิ้งไว้แค่รอยเท้าบนเลือด${eff({hp:-20,pw:.05})}`,'')}}},
    {t:'🤝 ยอมแลกกับสิ่งที่เขาต้องการ',f(){V.pw++;log(`🤝 คุณยอมคุกเข่าต่อหน้า${vn(K)} ${E(who.n)}ปลอดภัย แต่ทั้ง${N.world}รู้ว่าคุณคุกเข่าให้ใคร${eff({fame:-25,karma:5})}`,'')}},
    {t:'🕵️ ซุ่มวางแผนก่อนบุก',s:'ช้าแต่แน่',f(){const ok=Math.random()<vch(K,.55)+.05;if(ok)log(`🕵️ คุณเข้าทาง${N.back}ระหว่างที่${vn(K)}รอคุณอยู่หน้าประตู ${E(who.n)}ออกมาได้โดยไม่มีใครเห็น${eff({int:4,fame:15})}`,'epic');else{V.lost=who.n;log(`🕯️ แผนรอบคอบเกินไป ช้าเกินไป ${E(who.n)}ไม่รอดถึงเช้า${eff({hp:-10})}`,'')}}}]);return true}
  choice(`👹 ${K.v.n} ขึ้นสู่อำนาจ`,`${vn(K)}${V.pw>=2?'ยึดครองทั้งแผ่นดิน':'มีลูกน้องนับพัน'} ข่าวว่าเขากำลังตามหาคนที่เคยขวางทางเขา`,[
   {t:'🏯 รวบรวมพันธมิตร',f(){V.ally=1;log(`🏯 คุณใช้เวลาหลายปีรวบรวมคนที่${vn(K)}เคยทำร้าย${eff({cha:4,fame:10})}`,'epic')}},
   {t:'🗡️ ฝึกหนักเตรียมศึก',f(){log(`🗡️ คุณ${N.retreat}${eff({pw:.08})}`,'epic')}}]);return true}
 if(due(3,40,75)){V.st=4;finale(K,a);return true}
 return false}
function finale(K,a){const V=K.vs,p=V.p,G=gen(K.b),N=G.N;
 const done=(k,txt,e)=>{V.d=k;V.da=a;log(txt+eff(e),'myth');try{island({ic:'👹',h:k==='kill'?'ปราบตัวร้ายแล้ว':k==='redeem'?'ตัวร้ายกลับใจ':k==='rule'?'คุณกลายเป็นตัวร้ายคนใหม่':'ตัวร้ายชนะ',t:K.v.n,big:1})}catch(e){}};
 const lost=V.lost?`<br>ชื่อ${E(V.lost)}ยังติดอยู่ในใจคุณ`:'';
 if(p==='dark'){choice(`👹 บัลลังก์ของ ${K.v.n}`,`${vn(K)}ครองทุกอย่างแล้ว คืนนี้เขาเชิญคุณขึ้น${N.tower} "ครึ่งหนึ่งของแผ่นดินเป็นของเจ้า แค่คุกเข่าเรียกข้าว่าเจ้านาย"${lost}`,[
   {t:'👑 ฆ่าเขาแล้วนั่งแทน',s:'กลายเป็นตัวร้ายคนใหม่',f(){const ok=Math.random()<vch(K,.4);if(ok)done('rule',`👑 ${vn(K)}ล้มลงบนบัลลังก์ของตัวเอง คุณนั่งลงแทน เบาะยังอุ่นอยู่ ${N.world}ไม่รู้ว่าควรดีใจหรือกลัวกว่าเดิม`,{pw:.1,fame:200,karma:-20});else{V.d='lose';V.da=a;log(`🩸 ${vn(K)}อ่านคุณออกตั้งแต่ก้าวแรก "สอนเจ้ามาทั้งชีวิต คิดว่าข้าไม่รู้หรือ"${eff({hp:-60})}`,'')}}},
   {t:'🙇 คุกเข่า',f(){V.d='serve';V.da=a;log(`🙇 คุณได้ครึ่งแผ่นดินจริงอย่างที่สัญญา และไม่เคยนอนหลับสนิทอีกเลย${eff({mp:1,karma:-10,fame:50})}`,'myth')}},
   {t:'🔥 จุดไฟเผาหอทั้งหอ',s:'จบทุกอย่างพร้อมกัน',f(){done('kill',`🔥 ไฟกลืนหอทั้งหอ คุณกระโดดลง${N.river}ออกมาคนเดียว ไม่มีใครเห็นศพ${vn(K)} แต่ไม่มีใครเห็นเขาอีกเลย`,{hp:-30,karma:10,fame:100})}}]);return}
 const o=[{t:'⚔️ สู้จนกว่าจะมีคนตาย',s:'ศึกสุดท้าย',f(){const ok=Math.random()<vch(K,.45+(V.hum?.05:0)+(V.ally?.1:0));if(ok)done('kill',`⚔️ ${vn(K)}ล้มลงบน${N.place}หลังศึกที่กินเวลาตั้งแต่เที่ยงจนค่ำ เขาหัวเราะก่อนสิ้นใจ "ในที่สุดก็มีคนทำได้"`,{fame:150,pw:.08});else{V.d='lose';V.da=a;log(`🩸 คุณแพ้ ${vn(K)}ไม่ฆ่า เขาปล่อยให้คุณมีชีวิตอยู่กับความพ่ายแพ้ "นี่คือการลงโทษที่หนักที่สุด"${eff({hp:-55,fame:-30})}`,'')}}}];
 if(p==='pity'||V.soft)o.push({t:'🕊️ วาง${N.blade}ลง แล้วยื่นมือให้',s:V.soft?'เขาเคยคุยกับคุณจนเช้า':'อาจได้ผล หรืออาจตาย',f(){const ok=Math.random()<Math.min(.85,.35+(V.soft||0)*.25+(p==='pity'?.1:0));if(ok)done('redeem',`🕊️ ${vn(K)}มองมือคุณนานเหมือนวันแรกที่เจอกัน แล้ว${N.blade}ในมือเขาก็ร่วงลงพื้น ${N.redeem}`,{karma:20,fame:80});else{V.d='lose';V.da=a;log(`🩸 ${N.blade}ของ${vn(K)}เร็วกว่าความหวังของคุณ${eff({hp:-50})}`,'')}}});
 o.push({t:'🏃 ถอย รอวันที่พร้อมกว่า',f(){V.st=3;log(`🏃 คุณถอยกลับ ${vn(K)}ไม่ตาม ศึกนี้ยังไม่จบ${eff({int:2})}`,'sum')}});
 choice(`👹 ศึกสุดท้ายกับ ${K.v.n}`,`ทุกอย่างมาถึงจุดนี้ ${vn(K)}ยืนรออยู่บน${N.place} ${V.pw>=2?'พลังของเขาตอนนี้น่ากลัวกว่าวันแรกหลายเท่า':'เขาแก่ลงเหมือนคุณ'}${lost}`,o)}
// ---------------------------------------------------------------- จบชีวิต → อันดับ
let endJ=null,endIv=0;
function me(){let sc=0,ep='',ok=0;try{sc=typeof lifeScore==='function'?+lifeScore()||0:0}catch(e){}try{ep=typeof epithet==='function'?String(epithet()||'').replace(/<[^>]+>/g,''):''}catch(e){}
 const K=S.pvK||{},g=K.goal||'power',V=K.vs||{};
 if(g==='villain'){if(V.d==='kill'||V.d==='redeem'||V.d==='rule'){ok=V.d==='redeem'?2:1;sc=1e6+(200-(V.da|0))*1000}else sc=Math.min(99999,sc)}
 else if(g==='rich')sc=Math.max(K.mx||0,mny());else if(g==='long')sc=(S.age|0)*1000+Math.min(999,Math.round(sc/1000));
 else if(g==='fame')sc=Math.max(K.fx||0,+S.fame||0);else if(g==='saint')sc=1e5+Math.round(+S.karma||0);
 const won=g==='villain'?ok>0:g==='long'?(S.age|0)>=70:g==='saint'?(+S.karma||0)>=50:null; // null = ตัดสินจากอันดับ (3 อันดับแรก) หลังเซิร์ฟเวอร์ตอบ
 return{n:String(S.name||'นิรนาม').slice(0,24),a:S.age|0,ep:ep.slice(0,30),sc:Math.max(0,Math.round(sc)),ok,won,vd:V.d||'',tt:won&&K.x&&K.x.ttl?String(K.x.ttl).slice(0,16):'',cz:String(S.deathCause||'').replace(/<[^>]+>/g,'').slice(0,60)}}
// 🏆 ฉายาจากการสร้างโลก (เก็บในเครื่อง · ไม่เพิ่มพลัง)
function giveTitle(K,P){const t=K.x&&K.x.ttl;if(!t)return'';const L=LSg('murim_pvTitles',[]);if(!L.some(x=>x.t===t&&x.c===K.c)){L.push({t,w:P.n,c:K.c,at:Date.now()});while(L.length>60)L.shift();LSs('murim_pvTitles',L)}return t}
// 📅 ภารกิจประจำสัปดาห์ (เก็บในเครื่อง)
const WQ=[{k:'fin',n:'เล่นจบโลกของคนอื่น',m:3},{k:'won',n:'ทำเป้าหมายของโลกสำเร็จ',m:1},{k:'like',n:'กดถูกใจโลก',m:2},{k:'make',n:'สร้างหรืออัปเดตโลก',m:1}];
function wkKey(){const d=new Date(Date.now()+7*3600e3);const day=(d.getUTCDay()+6)%7;d.setUTCDate(d.getUTCDate()-day);return d.toISOString().slice(0,10)}
function wk(){let o=LSg('murim_pvWk',null);if(!o||o.w!==wkKey())o={w:wkKey(),d:{},got:0};return o}
function wkAdd(k,n){const o=wk();o.d[k]=(o.d[k]|0)+(n||1);if(!o.got&&WQ.every(q=>(o.d[q.k]|0)>=q.m)){o.got=1;const L=LSg('murim_pvTitles',[]);L.push({t:'🧭 นักท่องโลก',w:'ภารกิจสัปดาห์ '+o.w,c:'wk',at:Date.now()});LSs('murim_pvTitles',L);try{island({ic:'🧭',h:'ภารกิจสัปดาห์ครบแล้ว',t:'ได้ฉายา 🧭 นักท่องโลก',big:1})}catch(e){}}LSs('murim_pvWk',o)}
function wkCard(){const o=wk();return`<div class="pvWk"><b>📅 ภารกิจสัปดาห์นี้${o.got?' ✅':''}</b>${WQ.map(q=>{const v=Math.min(q.m,o.d[q.k]|0);return`<div><span>${v>=q.m?'✅':'⬜'} ${q.n}</span><small>${v}/${q.m}</small></div>`}).join('')}<small class="pvWkR">ครบทุกข้อ = ฉายา 🧭 นักท่องโลก</small></div>`}
H.on('death','pv',()=>{const K=S&&S.pvK;if(!K)return;endJ=null;const R=me();const k0=K;
 const fin=()=>{const N=endPick(k0,R);R.end=N;mus(k0.x&&k0.x.mu&&k0.x.mu.en);const en=k0.x&&k0.x.en;try{if(N)log(`🏁 <b>${E(N.n||'ตอนจบ')}</b> — ${E(N.t)}`,'myth');else if(en&&(R.won?en.ok:en.no))log(`🏁 ${E(R.won?en.ok:en.no)}`,'myth')}catch(e){}};
 if(K.c==='ztest'){if(R.won===null)R.won=false;fin();endJ={j:{P:Object.assign({},cur&&cur.P||{},{c:'ztest',n:K.n,g:K.goal,mine:1}),top:[],rank:0,cnt:0,liked:1},K:k0,R,test:1};endBox();clearInterval(endIv);let n=0;endIv=setInterval(()=>{try{endBox()}catch(e){}if(++n>100)clearInterval(endIv)},800);return}
 const pre=endPick(K,Object.assign({},R,{won:!!R.won}));
 api('pvres',Object.assign({c:K.c,en:pre&&!pre.sec?pre.i:-1,fc:K.fac,pk:K.pk||[],mr:K.mr||[]},R)).then(j=>{if(j&&j.ok){if(R.won===null)R.won=j.rank>0&&j.rank<=3&&j.cnt>=1;if(R.won)R.ttl=giveTitle(k0,j.P);if(!j.P.mine)wkAdd('fin');if(R.won)wkAdd('won');
  fin();
  endJ={j,K:k0,R};cur=j;endBox()}}).catch(()=>{});
 clearInterval(endIv);let n=0;endIv=setInterval(()=>{try{endBox()}catch(e){}if(++n>100)clearInterval(endIv)},800)});
function endBox(){if(!endJ)return;const e=$i('end');if(!e||!e.offsetParent)return;let b=$i('pvEndBox');if(b&&e.contains(b))return;if(b)b.remove();
 const{j,K,R}=endJ,P=j.P;b=D.createElement('div');b.id='pvEndBox';b.className='pvW';
 const passed=(K.g||[]).filter(g=>R.a>g.a).length;
 b.innerHTML=`<div class="pvEB" style="--pvc:${COLS.includes(P.col)?P.col:COLS[0]}"><small>🏯 จบชีวิตในโลก</small><b>${E(P.n)}</b>
  <div class="pvRk">${j.rank?`อันดับ <em>${j.rank}</em> จาก ${fmt(j.cnt)} คน`:'บันทึกผลแล้ว'}${passed?` · อยู่ได้นานกว่าคนรุ่นก่อน ${passed} คน`:''}</div>
  ${GOAL[K.goal]?`<div class="pvGl">🎯 ${gN({g:K.goal,x:K.x})}: ${scTxt(K.goal,R)}</div>`:''}${K.v&&K.v.n?`<div class="pvGl">👹 ${E(K.v.n)} — ${{kill:'ถูกคุณปราบ',redeem:'กลับใจเพราะคุณ',rule:'ถูกคุณแทนที่',serve:'คุณรับใช้เขาจนวันสุดท้าย',lose:'ชนะคุณ'}[(K.vs||{}).d]||'ศึกระหว่างคุณสองคนยังไม่จบ'}</div>`:''}
  ${R.ttl?`<div class="pvGl">🏆 ได้ฉายา <b>「${E(R.ttl)}」</b></div>`:''}${R.end?`<div class="pvGl">🏁 ตอนจบ: <b>${E(R.end.n||'ตอนจบพิเศษ')}</b></div><div class="pvEnd">“${E(R.end.t)}”</div>`:(()=>{const en=K.x&&K.x.en;const t=en&&(R.won?en.ok:en.no);return t?`<div class="pvEnd">“${E(t)}”</div>`:''})()}
  ${(K.x&&(K.x.cs||[]).length)?`<div class="pvGl">${K.x.cs.map((c,i)=>`${E(c.ic||'📊')} ${E(c.n)} <b>${K.cv[i]|0}</b>`).join(' · ')}</div>`:''}${K.fac>=0&&K.x&&K.x.fa&&K.x.fa[K.fac]?`<div class="pvGl">🚩 ฝ่าย ${E(K.x.fa[K.fac].n)}</div>`:''}
  ${endJ.test?`<div class="pvAct"><button type="button" class="pvGo" onclick="_pv.backEdit()">✏️ กลับไปแก้โลก</button></div></div>`:''}${endJ.test?'':`${P.mine?'':`<div class="pvMd"><small>บอกผู้สร้างสั้นๆ…</small>${RVW.map((t,i)=>`<button type="button" class="${j.myRv!=null&&+j.myRv===i?'on':''}" onclick="_pv.rvw(${i},this)">${t}</button>`).join('')}</div><div class="pvMd"><small>โลกนี้ให้ความรู้สึก…</small>${Object.entries(MOOD).map(([k,n])=>`<button type="button" class="${j.myMood===k?'on':''}" onclick="_pv.mood('${k}',this)">${n}</button>`).join('')}</div>`}`}
  ${(()=>{const v=LSg('murim_pvVs',null);if(!v||v.c!==P.c)return'';const win=R.sc>v.sc;return`<div class="pvGl">⚔️ เทียบกับ <b>${E(v.n)}</b>: ${win?'🏆 คุณชนะ':'😤 เขายังนำอยู่'} (${scTxt(P.g,R)} vs ${scTxt(P.g,v)})</div>`})()}
  ${endJ.test?'':`<div class="pvAct">${!P.mine&&!j.liked?`<button type="button" onclick="_pv.likeEnd(this)">❤️ ถูกใจโลกนี้</button>`:''}<button type="button" class="pvGo" onclick="_pv.again()">🔁 เกิดในโลกนี้อีกรอบ</button><button type="button" onclick="_pv.dare()">⚔️ ท้าเพื่อน</button><button type="button" onclick="_pv.heir()">👪 เกิดเป็นทายาท</button><button type="button" onclick="_pv.card()">📤 การ์ดแชร์</button>${K.x&&K.x.nx?`<button type="button" class="pvGo" onclick="_pv.view('${E(K.x.nx)}')">📚 ไปภาคต่อ</button>`:''}<button type="button" onclick="_pv.view('${E(P.c)}')">🏆 อันดับ</button></div></div>`}`;
 e.insertBefore(b,e.firstChild)}
async function mood(m,btn){const j=endJ&&endJ.j;if(!j)return;try{const r=await api('pvmood',{c:j.P.c,m,key:ak()});if(r&&r.ok){j.myMood=j.myMood||m;btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===btn));toast('ขอบคุณ ผู้สร้างจะเห็นป้ายนี้')}}catch(e){}}
async function likeEnd(btn){if(!endJ)return;try{const j=await api('pvlike',{c:endJ.j.P.c,key:ak()});if(j&&j.ok){btn.textContent='❤️ ถูกใจแล้ว';btn.disabled=true;wkAdd('like')}}catch(e){}}
// ⚔️ ท้าเพื่อน: ลิงก์โลกนี้ + รหัสผลของเรา (rf) → เพื่อนเห็นคำท้าตอนเปิด และเทียบผลตอนจบ
async function dare(){const j=endJ&&endJ.j;if(!j)return;const mine=(j.top||[]).find(x=>x.me);const u=location.origin+'/?pv='+j.P.c+(mine&&mine.rf?'&vs='+mine.rf:'');const R=endJ.R;
 const t=`⚔️ ฉันเล่นโลก「${j.P.n}」ได้ ${scTxt(j.P.g,R)} — เล่นให้ดีกว่านี้ได้ไหม?`;try{if(navigator.share){await navigator.share({title:j.P.n,text:t,url:u});return}}catch(e){if(e&&e.name==='AbortError')return}copy(t+' '+u)}
function again(){if(!endJ)return;cur=endJ.j;play()}
// 👪 เกิดเป็นทายาทในโลกเดิม: พกชื่อพ่อแม่ เงินส่วนหนึ่ง และค่าพิเศษครึ่งหนึ่ง
function heir(){if(!endJ)return;const K=endJ.K;LSs('murim_pvHeir',{c:K.c,n:endJ.R.n,mx:Math.round((K.mx||0)*.15),cv:(K.cv||[]).map(v=>Math.round(v/2)),at:Date.now()});again()}
const RVW=['🔥 ตัวร้ายดีมาก','📖 เนื้อเรื่องดี','🔁 อยากเล่นซ้ำ','😭 ตอนจบโดนใจ','🧩 ปริศนาสนุก','💀 ยากแต่คุ้ม','🌏 โลกมีเอกลักษณ์','🎮 มินิเกมเข้ากับเรื่อง'];
async function rvw(i,btn){const j=endJ&&endJ.j;if(!j)return;try{const r=await api('pvrv',{c:j.P.c,r:i});if(r&&r.ok){j.myRv=j.myRv!=null?j.myRv:i;btn.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===btn));toast('ส่งให้ผู้สร้างแล้ว')}}catch(e){}}

// ---------------------------------------------------------------- เปิดเกม: ลิงก์ ?pv= · ข่าวภพของฉัน
function seenMark(L){const s=LSg('murim_pvSeen',{});L.forEach(P=>{s[P.c]=[P.fin|0,P.lk|0]});LSs('murim_pvSeen',s)}
async function updNews(){const pp=played(),ids=Object.keys(pp).sort((a,b)=>pp[b]-pp[a]).slice(0,20);if(!ids.length)return;let j=null;try{j=await api('pvls',{k:'ids',ids})}catch(e){}if(!j||!j.ok)return;
 const U=j.L.filter(P=>!P.mine&&isUpd(P)),seen=LSg('murim_pvUpSeen',{});const nw=U.filter(P=>seen[P.c]!==P.ver);if(!nw.length)return;nw.forEach(P=>seen[P.c]=P.ver);LSs('murim_pvUpSeen',seen);
 const P=nw[0];try{island({ic:'🆕',h:`โลกที่คุณเคยเล่นอัปเดต${nw.length>1?` (${nw.length} โลก)`:''}`,t:`「${P.n}」${P.upn?' — '+P.upn:''}`,big:1,ms:8000,act:{t:'ดู',f(){view(P.c)}}})}catch(e){}}
async function news(){setTimeout(updNews,4000);const s=LSg('murim_pvSeen',null);if(!s||!Object.keys(s).length)return;let j=null;try{j=await api('pvls',{k:'mine'})}catch(e){}if(!j||!j.ok||!j.L.length)return;
 let df=0,dl=0,top=null;j.L.forEach(P=>{const o=s[P.c]||[0,0];const f=(P.fin|0)-o[0],l=(P.lk|0)-o[1];if(f>0||l>0){df+=Math.max(0,f);dl+=Math.max(0,l);if(!top||f>top.f)top={P,f}}});
 if(!df&&!dl)return;seenMark(j.L);
 try{island({ic:'🏯',h:'โลกของคุณมีคนเล่น',t:`${df?`🏁 เล่นจบเพิ่ม ${df} คน`:''}${df&&dl?' · ':''}${dl?`❤️ +${dl}`:''}${top?` · 「${top.P.n}」`:''}`,big:1,ms:7000,act:{t:'ดู',f(){home('mine')}}})}catch(e){}}
try{const q=new URLSearchParams(location.search),tk=(q.get('pvco')||'').replace(/[^a-z0-9]/g,'').slice(0,10);if(tk){try{q.delete('pvco');history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash)}catch(e){}setTimeout(()=>join(tk),2500)}}catch(e){}
try{const q=new URLSearchParams(location.search),c=(q.get('pv')||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);
 if(c.length===6){const vs=(q.get('vs')||'').replace(/[^a-z0-9]/g,'').slice(0,8);try{q.delete('pv');q.delete('vs');history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash)}catch(e){}setTimeout(()=>view(c,vs),2500)}else setTimeout(news,9000)}catch(e){}

// ---------------------------------------------------------------- ทางเข้า: การ์ดในหน้าเลือกโลก + เมนู
function mount(){try{const P=$i('wPick');if(!P)return;let e=$i('pvEnt');const anchor=$i('uaEnt')||P.querySelector('.wpNote')||P.querySelector('.wpC');if(!anchor)return;
 if(!e){e=D.createElement('div');e.id='pvEnt';e.setAttribute('role','button');e.tabIndex=0;e.onclick=()=>home();e.onkeydown=ev=>{if(ev.key==='Enter')home()};
  e.innerHTML='<div class="pvET"><b>🏯 การสร้างโลก</b><span>ใหม่</span></div><small>ยุทธภพที่ผู้เล่นตั้งแนวเอง · สายพิษ สายมาร รักต้องห้าม · เล่นจบแล้วได้ชื่อจารึกไว้ให้คนต่อไป</small>';anchor.insertAdjacentElement('afterend',e);feat(e)}
 else if(e.previousElementSibling!==anchor)anchor.insertAdjacentElement('afterend',e)}catch(x){}}
// ⭐ โลกเด่นประจำสัปดาห์บนการ์ดหน้าแรก (แนะนำโดยแอดมินก่อน ไม่มีก็เอามาแรงอันดับ 1)
let FEAT=null;async function feat(e){try{if(FEAT===null){FEAT=0;let j=await api('pvls',{k:'pick'});let P=j&&j.ok&&j.L.filter(x=>!x.h)[0];if(!P){j=await api('pvls',{k:'hot'});P=j&&j.ok&&j.L.filter(x=>!x.h)[0]}FEAT=P||0}
 if(!FEAT||!e.isConnected||e.querySelector('.pvFeat'))return;const d=D.createElement('div');d.className='pvFeat';d.innerHTML=`⭐ โลกเด่นสัปดาห์นี้: <b>${E(FEAT.n)}</b> <small>โดย ${E(FEAT.un||'นิรนาม')}</small>`;d.onclick=ev=>{ev.stopPropagation();view(FEAT.c)};e.appendChild(d)}catch(x){}}
// ปุ่มในแถบล่างหน้าแรก (ชะตาวันนี้ · สมุดตำนาน · ออนไลน์ · กลุ่มผู้เล่น) — บอสหาทางเข้าไม่เจอจากการ์ดในหน้าเลือกโลก
function mountNav(){try{for(const n of D.querySelectorAll('.nav')){if(!n.querySelector('[onclick^="goDaily"]')||n.querySelector('.navPv'))continue;
 const b=D.createElement('button');b.type='button';b.className='navPv';b.innerHTML='<i>🏯</i>Custom';b.onclick=()=>home();
 const g=n.querySelector('.navGd');if(g)g.insertAdjacentElement('afterend',b);else n.appendChild(b)}}catch(e){}}
setInterval(()=>{mount();mountNav();try{const a=adm();if(B.classList.contains('pvAdm')!==a)B.classList.toggle('pvAdm',a)}catch(e){}},1500);mount();mountNav();
H.on('menu','pv',m=>{try{const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('.pvM'))return;const b=D.createElement('button');b.className='opt pvM';b.innerHTML='🏯 การสร้างโลก<small>เล่นโลกที่ผู้เล่นสร้าง หรือสร้างเอง</small>';b.onclick=()=>{closeM();setTimeout(()=>home(),80)};g.appendChild(b)}catch(e){}});

const st=D.createElement('style');st.id='pvCss';st.textContent=`
body.pvAdm.ttl.nbOn #tDock{display:block!important}
#pvEnt{margin:10px 0;padding:12px 14px;border-radius:14px;cursor:pointer;background:linear-gradient(135deg,#2a1a12,#3d2316);border:1px solid #e0a14a66;color:#f6e7cf}
#pvEnt .pvET{display:flex;align-items:center;gap:8px}#pvEnt .pvET b{font-size:15.5px}#pvEnt .pvET span{font-size:10.5px;padding:1px 7px;border-radius:8px;background:#e0a14a;color:#2a1a12;font-weight:800}
#pvEnt small{display:block;margin-top:3px;font-size:12px;opacity:.85;line-height:1.45}
#pvEnt:active{transform:scale(.985)}
.pvW{color:#efe6d6;text-align:left}
.pvW h3{margin:2px 0 4px}.pvW h4{margin:16px 0 6px;font-size:14.5px}.pvW h4 small{opacity:.6;font-weight:400}
.pvW .pvSub{font-size:12.5px;opacity:.75;line-height:1.5;margin:2px 0 8px}
.pvW .pvSub a{color:#f2c46d}
.pvW .pvTabs{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
.pvW .pvTab,.pvW .pvNew{padding:7px 12px;border-radius:999px;border:1px solid #ffffff26;background:#ffffff0d;color:inherit;font:inherit;font-size:13px;cursor:pointer}
.pvW .pvTab.on{background:#f2c46d;color:#2a1a12;border-color:#f2c46d;font-weight:700}
.pvW .pvNew{margin-left:auto;border-color:#f2c46d88;color:#f2c46d}
.pvW .pvItem{margin:0 0 10px;cursor:pointer}
.pvW .pvCv{position:relative;border-radius:14px;padding:12px 14px;background:linear-gradient(160deg,color-mix(in srgb,var(--pvc) 55%,#120c10),#120c10 85%);border:1px solid color-mix(in srgb,var(--pvc) 60%,transparent);overflow:hidden}
.pvW .pvCv.pvF1{border-width:2px}.pvW .pvCv.pvF2{border:2px double color-mix(in srgb,var(--pvc) 80%,#fff)}.pvW .pvCv.pvF3{border:2px solid #f2c46d;box-shadow:inset 0 0 0 1px #f2c46d55}
.pvW .pvCvT{display:flex;justify-content:space-between;font-size:11.5px;opacity:.85}
.pvW .pvB{padding:1px 8px;border-radius:8px;background:#0006}
.pvW .pvN{display:block;font-size:17px;margin:6px 0 2px;line-height:1.35;overflow-wrap:anywhere}
.pvW .pvBig .pvN{font-size:20px}
.pvW .pvD{display:block;font-style:normal;font-size:12.5px;opacity:.85;line-height:1.45}
.pvW .pvChs{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px}
.pvW .pvCh{font-size:12px;padding:2px 8px;border-radius:999px;background:#0005;border:1px solid #ffffff1f}
.pvW .pvCh.pvR{border-color:#ff9b8a55}
.pvW .pvSt{margin-top:8px;font-size:12.5px}.pvW .pvSt b{margin-left:4px}
.pvW .pvBg{margin-top:6px;font-size:12.5px;font-style:italic;opacity:.9}
.pvW .pvMeta{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:10px;font-size:11.5px;opacity:.75}
.pvW .pvHid{font-size:11.5px;color:#ff9b8a;margin-top:4px}
.pvW .pvEmpty{padding:26px 10px;text-align:center;opacity:.8;line-height:1.7;font-size:13.5px}
.pvW .pvBack{background:none;border:0;color:#f2c46d;font:inherit;font-size:13px;padding:2px 0 8px;cursor:pointer}
.pvW .pvRl{margin:10px 0;padding-left:0;list-style:none;font-size:13px;line-height:1.5}.pvW .pvRl li{margin:4px 0}.pvW .pvRl li.on{color:#f2c46d}
.pvW .pvAct{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}
.pvW .pvAct button,.pvW .pvFoot button,.pvW .pvLink button{padding:10px 14px;border-radius:12px;border:1px solid #ffffff2a;background:#ffffff12;color:inherit;font:inherit;font-size:13.5px;cursor:pointer}
.pvW .pvGo{background:#f2c46d!important;color:#2a1a12!important;border-color:#f2c46d!important;font-weight:800}
.pvW .pvEmpty .pvGo{margin-top:12px;padding:10px 16px;border-radius:12px;border:0;font:inherit;cursor:pointer}
.pvW .pvTop{margin:4px 0;padding-left:22px;font-size:13px}
.pvW .pvTop li{margin:5px 0;line-height:1.4}.pvW .pvTop li.me b{color:#f2c46d}
.pvW .pvTop li span{display:block;font-size:11.5px;opacity:.75}.pvW .pvTop li em{display:block;font-style:normal;font-size:11.5px;opacity:.6}
.pvW .pvFoot{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:14px;padding-top:10px;border-top:1px solid #ffffff14;font-size:12.5px}
.pvW .pvRep{margin-left:auto;opacity:.7}
.pvW .pvOps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.pvW .pvOp{position:relative;text-align:left;padding:9px 10px;border-radius:12px;border:1px solid #ffffff1f;background:#ffffff0a;color:inherit;font:inherit;cursor:pointer;min-height:52px}
.pvW .pvOp b{display:block;font-size:13px}.pvW .pvOp small{display:block;font-size:11px;opacity:.7;line-height:1.35;margin-top:2px}
.pvW .pvOp.on{border-color:#f2c46d;background:#f2c46d1f;box-shadow:inset 0 0 0 1px #f2c46d}
.pvW .pvOp.lk{opacity:.55}
.pvW .pvLk{display:inline-block;margin-top:5px;padding:2px 7px;border-radius:8px;border:1px solid #f2c46d66;background:#0004;color:#f2c46d;font:inherit;font-size:10.5px;cursor:pointer}
.pvW .pvLb{display:block;margin:8px 0;font-size:12.5px;opacity:.95}
.pvW .pvLb input{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:10px 12px;border-radius:10px;border:1px solid #ffffff2a;background:#0005;color:inherit;font:inherit;font-size:14px}
.pvW .pvLb.lk{opacity:.7}
.pvW .pvCols{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
.pvW .pvCol{width:34px;height:34px;border-radius:50%;border:2px solid #0000;cursor:pointer;color:#fff;font-size:12px}
.pvW .pvCol.on{border-color:#fff;box-shadow:0 0 0 2px #f2c46d}
.pvW .pvErr{min-height:18px;font-size:12.5px;color:#ffb4a0}
.pvW .pvPrev{padding:4px 0 8px}
.pvW .pvLink{display:flex;gap:6px;margin:10px 0}.pvW .pvLink input{flex:1;min-width:0;padding:10px;border-radius:10px;border:1px solid #ffffff2a;background:#0005;color:inherit;font:inherit;font-size:12.5px}
.pvW .pvV{margin-top:8px;font-size:13px}.pvW .pvV small{opacity:.75}
.pvW .pvCh.pvE{border-color:#9fd0ff55}.pvW .pvCh.pvG{border-color:#f2c46d66;color:#f6dc9c}
.pvW .pvRnd{width:100%;margin:4px 0 10px;padding:10px;border-radius:12px;border:1px dashed #f2c46d88;background:#f2c46d12;color:#f2c46d;font:inherit;font-size:13.5px;cursor:pointer}
#pvEndBox .pvGl{font-size:12.5px;margin-top:4px;opacity:.9}
#pvEndBox{margin:0 0 12px}
.pvW .pvIntro{margin:8px 0;padding:10px 12px;border-radius:12px;background:#2c5d3d55;border:1px solid #6fd39a88;font-size:13px}.pvW .pvIntro ol{margin:4px 0 4px;padding-left:20px}.pvW .pvIntro button{margin-top:6px;padding:5px 12px;border-radius:8px;border:1px solid #ffffff33;background:#ffffff12;color:inherit;font:inherit;font-size:12.5px;cursor:pointer}
.pvW .pvMap{position:relative;width:100%;max-width:640px;aspect-ratio:16/10;margin:8px auto;border-radius:14px;overflow:hidden;border:2px solid #3a3354;background:#1d3a54 center/100% 100% no-repeat;image-rendering:pixelated;image-rendering:crisp-edges}
.pvW .pvMap::after{content:'';position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 0 2px #0005,inset 0 0 24px #0006;border-radius:inherit}
.pvW .pvCmp{position:absolute;right:10px;top:8px;z-index:1;display:flex;flex-direction:column-reverse;align-items:center;font:700 10px/1 sans-serif;color:#fff;opacity:.75;pointer-events:none}.pvW .pvCmp i{font-style:normal;font-size:9px;color:#f2c14e}
.pvW .pvMapE{cursor:crosshair}.pvW .pvPin{position:absolute;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center;cursor:pointer}.pvW .pvPin i{font-style:normal;font-size:22px;filter:drop-shadow(0 2px 2px #0008)}.pvW .pvPin{z-index:2}.pvW .pvPin b{font-size:11px;padding:2px 7px;border-radius:7px;background:#141220e6;color:#fff;white-space:nowrap;border:1px solid #ffffff1f;box-shadow:0 1px 3px #0008}.pvW .pvPin.up{flex-direction:column-reverse;transform:translate(-50%,-100%)}.pvW .pvPin.up b{margin-bottom:2px}.pvW .pvPin.on i{transform:scale(1.15)}.pvW .pvPin.on b{background:#f2c46d;color:#2a1a12}
.pvW .pvCo{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:10px 0;padding:8px 10px;border-radius:12px;background:#ffffff0a;font-size:13px}.pvW .pvCo span{padding:2px 8px;border-radius:999px;background:#ffffff14}.pvW .pvCo span button{background:none;border:0;color:inherit;cursor:pointer}
.pvW .pvRmx{display:flex;gap:6px;align-items:center;margin:4px 0}.pvW .pvRmx span{flex:1;font-size:12.5px}.pvCr{opacity:.7;font-size:11px;font-weight:400}
.pvW .pvFill{display:block;width:100%;margin:0 0 10px;padding:8px;border-radius:10px;border:1px dashed #9ad1ff66;background:#9ad1ff0d;color:#9ad1ff;font:inherit;font-size:13px;cursor:pointer}
.pvW .pvDraft{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0;padding:8px 10px;border-radius:10px;background:#3b6ea833;border:1px solid #3b6ea8;font-size:12.5px}.pvW .pvDraft button{padding:4px 10px;border-radius:8px;border:1px solid #ffffff33;background:#ffffff10;color:inherit;font:inherit;font-size:12px;cursor:pointer}
.pvW .pvChkL{margin:4px 0 6px;padding-left:18px;font-size:12px;text-align:left}.pvW .pvErr b{display:block}
.pvW .pvW100{width:100%;box-sizing:border-box;margin:3px 0;padding:8px 10px;border-radius:8px;border:1px solid #ffffff2a;background:#0005;color:inherit;font:inherit;font-size:13px}
#pvEnt .pvFeat{margin-top:6px;padding:6px 8px;border-radius:8px;background:#f2c46d1a;font-size:12px;cursor:pointer}#pvEnt .pvFeat small{opacity:.7}
#pvOp{position:fixed;inset:0;z-index:9990;display:flex;align-items:center;justify-content:center;background:#05040acc;text-align:center;padding:24px;cursor:pointer}#pvOp p{font-size:20px;line-height:1.7;margin:10px 0;color:#f3e6d0;opacity:0;animation:pvOpIn 1.2s ease forwards}#pvOp small{display:block;margin-top:18px;opacity:0;color:#f2c46d;animation:pvOpIn 1s ease forwards}
@keyframes pvOpIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.pvW .pvMk{border-color:#f2c46d44}.pvW .pvQzE{margin:6px 0;padding:8px;border-radius:10px;background:#0003}.pvW .pvQzA{display:grid;grid-template-columns:34px 1fr;gap:6px;align-items:center;margin:4px 0}.pvW .pvQzA button{height:34px;border-radius:8px;border:1px solid #ffffff2a;background:none;color:inherit;font-size:16px;cursor:pointer}.pvW .pvQzA button.on{border-color:#f2c46d;background:#f2c46d22}
#modal[data-k="mg2"] .pvQz{display:flex;flex-direction:column;gap:8px;text-align:center}#modal[data-k="mg2"] .pvQz p{font-size:16px;line-height:1.6;margin:4px 0 6px}#modal[data-k="mg2"] .pvQz button.ok{background:#2c9d5b;color:#fff}#modal[data-k="mg2"] .pvQz button.no{background:#a33;color:#fff}
.pvW .pvCu{margin:8px 0;padding:8px 10px;border-radius:12px;border:1px dashed #f2c46d66;background:#f2c46d0a}.pvW .pvCu summary{cursor:pointer;font-weight:700;color:#f2c46d}.pvW .pvCu input,.pvW .pvCu select{width:100%;box-sizing:border-box;margin:3px 0;padding:8px 10px;border-radius:8px;border:1px solid #ffffff2a;background:#0005;color:inherit;font:inherit;font-size:13px}
.pvW .pvNum{width:120px;padding:8px 10px;border-radius:8px;border:1px solid #ffffff2a;background:#0005;color:inherit;font:inherit;font-size:14px}
.pvW .pvIcI{width:56px;text-align:center;padding:6px;border-radius:8px;border:1px dashed #ffffff40;background:#0004;color:inherit;font-size:18px}
.pvW .pvColC{display:inline-flex;align-items:center;gap:4px;padding:2px 6px;border-radius:999px;border:1px dashed #ffffff40;cursor:pointer}.pvW .pvColC input{width:30px;height:24px;border:0;background:none;padding:0}
.pvW .pvCus{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:6px}.pvW .pvCus label{display:flex;flex-direction:column;font-size:11.5px;gap:2px}.pvW .pvCus input{width:100%}
.pvW .pvNav{position:sticky;top:-1px;z-index:3;display:flex;gap:6px;overflow-x:auto;margin:10px -4px 4px;padding:8px 4px;background:var(--bg2,#16131c);scrollbar-width:none}.pvW .pvNav::-webkit-scrollbar{display:none}
.pvW .pvNav button{flex:none;padding:7px 12px;border-radius:999px;border:1px solid #ffffff26;background:#ffffff0a;color:inherit;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}.pvW .pvNav button.on{background:#f2c46d;color:#2a1a12;border-color:#f2c46d;font-weight:700}
.pvW .pvEdP{display:none}.pvW .pvEdM[data-s="look"]{}
.pvW .pvFt{position:sticky;bottom:-1px;z-index:3;display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:14px -4px 0;padding:10px 4px;background:var(--bg2,#16131c);border-top:1px solid #ffffff1a}.pvW .pvFt .pvErr{flex:1 1 100%;margin:0}.pvW .pvFt:has(.pvErr:empty) .pvErr{display:none}.pvW .pvFt button{flex:1;padding:10px;border-radius:12px;border:1px solid #ffffff2a;background:#ffffff0d;color:inherit;font:inherit;font-weight:700;cursor:pointer}.pvW .pvFt .pvGo{flex:2}
.pvW .pvRn{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.pvW .pvRn label{display:flex;flex-direction:column;gap:2px;font-size:12px}.pvW .pvRn small{opacity:.7}.pvW .pvRn input{padding:7px 9px;border-radius:8px;border:1px solid #ffffff2a;background:#0005;color:inherit;font:inherit;font-size:13px}
.pvQ{display:block;margin:2px 0 4px;color:#f2c46d;font-style:italic}
#modal[data-k="pvE"]{width:min(1080px,96vw);max-width:none}
@media(min-width:900px){#modal[data-k="pvE"] .pvEdB{display:grid;grid-template-columns:280px minmax(0,1fr);gap:22px;align-items:start}#modal[data-k="pvE"] .pvEdP{display:block;position:sticky;top:64px}#modal[data-k="pvE"] .pvEdM .pvPrev{display:none}
 #modal[data-k="pvE"] .pvOps{grid-template-columns:repeat(3,minmax(0,1fr))}#modal[data-k="pvE"] .pvRn{grid-template-columns:repeat(3,minmax(0,1fr))}#modal[data-k="pvE"] .pvNav{justify-content:flex-start;flex-wrap:wrap}#modal[data-k="pvE"] .pvFt{justify-content:flex-end}#modal[data-k="pvE"] .pvFt button{flex:0 0 auto;padding:10px 22px}}html body.desk #mask #modal.dkM[data-k="pvE"][data-k],html body.desk #mask #modal[data-k="pvE"][data-k]{width:min(1320px,calc(100vw - 40px))!important;max-width:min(1320px,calc(100vw - 40px))!important;max-height:calc(100dvh - 32px)!important}@media(min-width:1180px){#modal[data-k="pvE"] .pvEdB{grid-template-columns:300px minmax(0,1fr);gap:28px}#modal[data-k="pvE"] .pvEdP{top:112px}#modal[data-k="pvE"] .pvW .pvNav{position:sticky;top:-1px}#modal[data-k="pvE"] .pvMas{columns:2;column-gap:16px}#modal[data-k="pvE"] .pvMas>.w5Box{break-inside:avoid;margin:0 0 14px;display:inline-block;width:100%;box-sizing:border-box}}
.pvW .pvCv.pvPt_dots::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background-image:radial-gradient(#ffffff40 1px,transparent 1.5px);background-size:14px 14px}
.pvW .pvCv.pvPt_wave::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background-image:repeating-radial-gradient(circle at 50% 120%,transparent 0 10px,#ffffff14 10px 12px)}
.pvW .pvCv.pvPt_cloud::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background-image:radial-gradient(circle at 20% 80%,#ffffff1c 0 18px,transparent 19px),radial-gradient(circle at 70% 30%,#ffffff14 0 24px,transparent 25px)}
.pvW .pvCv.pvPt_scale::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background-image:radial-gradient(circle at 50% 0,transparent 9px,#ffffff16 10px,transparent 11px);background-size:20px 12px}
.pvW .pvCv.pvPt_grid::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background-image:linear-gradient(#ffffff10 1px,transparent 1px),linear-gradient(90deg,#ffffff10 1px,transparent 1px);background-size:18px 18px}
.pvW .pvCv.pvPt_crack::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background-image:linear-gradient(115deg,transparent 46%,#ffffff2a 47%,transparent 49%),linear-gradient(65deg,transparent 60%,#ffffff1c 61%,transparent 62%)}
.pvW .pvCv.pvFr_gold{box-shadow:inset 0 0 0 2px #f2c46d,inset 0 0 0 5px #00000055,inset 0 0 0 6px #f2c46d88}
.pvW .pvCv.pvFr_jade{box-shadow:inset 0 0 0 2px #3fb98b,inset 0 0 14px #3fb98b55}
.pvW .pvCv.pvFr_blood{box-shadow:inset 0 0 0 2px #c0392b,inset 0 0 18px #c0392b66}
.pvW .pvCv.pvFr_ink{box-shadow:inset 0 0 0 3px #111,inset 0 0 0 4px #ffffff33}
.pvW .pvCv.pvFr_ice{box-shadow:inset 0 0 0 2px #cfe3ff,inset 0 0 16px #cfe3ff55}
.pvW .pvSt{margin:22px 0 4px;padding-top:14px;border-top:1px dashed #ffffff2a}.pvW .pvChk{display:flex;gap:8px;align-items:center;font-size:12.5px}.pvW .pvSm2{opacity:.75;font-size:12px;align-self:center}
.pvW .pvEvF{grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap;align-items:center}.pvW .pvEvF select{flex:1;min-width:140px}
.pvW .pvCsI{display:inline-flex;align-items:center;gap:3px;font-size:13px}.pvW .pvCsI input{width:58px!important}
.pvW .pvPrv{margin-top:6px;padding:10px;border-radius:10px;background:#0006;border:1px solid #f2c46d44}.pvW .pvPrv p{margin:4px 0 8px;font-size:13px}.pvW .pvPrvO{padding:7px 10px;margin:4px 0;border-radius:8px;background:#ffffff10;font-size:13px}.pvW .pvPrvO small{display:block;opacity:.65;font-size:11px}
.pvW .pvLo{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #ffffff2a;background:#0005;color:inherit;font:inherit;font-size:13px}
.pvW .pvLoV{margin:8px 0;padding:8px 12px;border-radius:10px;background:#ffffff0a}.pvW .pvLoV summary{cursor:pointer;font-weight:700}.pvW .pvLoV p{font-size:13px;line-height:1.7}
.pvW .pvMd,.pvW .pvMdV{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}.pvW .pvMd button{padding:5px 10px;border-radius:999px;border:1px solid #ffffff2a;background:#ffffff0a;color:inherit;font:inherit;font-size:12.5px;cursor:pointer}.pvW .pvMd button.on{background:#f2c46d;color:#2a1a12}.pvW .pvMd small{width:100%;opacity:.75}
.pvW .pvMdV span{padding:2px 9px;border-radius:999px;background:#ffffff10;font-size:12px}
.pvW .pvStB{padding:8px 10px;border-radius:12px;background:#ffffff08}.pvW .pvSB{display:grid;grid-template-columns:minmax(0,1.2fr) 1fr 38px;gap:8px;align-items:center;font-size:12px;margin:3px 0}.pvW .pvSB span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pvW .pvSB i{height:7px;border-radius:9px;background:#ffffff14;overflow:hidden}.pvW .pvSB em{display:block;height:100%;background:#f2c46d}.pvW .pvSB b{text-align:right}
#pvCs{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 0}#pvCs .pvCsB{position:relative;overflow:hidden;padding:2px 9px;border-radius:999px;background:#ffffff12;font-size:11.5px;line-height:1.6}#pvCs .pvCsB i{font-style:normal;margin-right:3px}#pvCs .pvCsB em{position:absolute;left:0;bottom:0;height:2px;background:#f2c46d}
.pvW .pvFil{display:flex;gap:6px;overflow-x:auto;margin:0 0 8px;padding-bottom:2px}.pvW .pvFil button{flex:none;padding:5px 10px;border-radius:999px;border:1px solid #ffffff22;background:#ffffff0a;color:inherit;font:inherit;font-size:12px;cursor:pointer}.pvW .pvFil button.on{background:#f2c46d;color:#2a1a12;border-color:#f2c46d}.pvW .pvFs{flex:none;width:1px;background:#ffffff22}
.pvW .pvTT{margin:4px 0 8px;font-size:12.5px;line-height:1.9}.pvW .pvTT span{display:inline-block;margin:0 4px 0 0;padding:1px 8px;border-radius:999px;background:#f2c46d22;border:1px solid #f2c46d55}
.pvW .pvStat{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:8px 0 12px}.pvW .pvStat div{text-align:center;padding:8px 4px;border-radius:10px;background:#ffffff0a}.pvW .pvStat b{display:block;font-size:16px}.pvW .pvStat small{font-size:11px;opacity:.7}
.pvW .pvUpd{margin:0 0 8px;padding:8px 10px;border-radius:10px;background:#ffffff0d;font-size:12.5px}.pvW .pvUpd.new{background:#2c5d3d;border:1px solid #6fd39a}
.pvW .pvVs{margin:0 0 8px;padding:8px 10px;border-radius:10px;background:#5a2a1a;border:1px solid #ff9a6a;font-size:12.5px}
.pvW .pvEvL div{margin:6px 0;padding:8px;border-radius:8px;background:#ffffff0a;font-size:12px}.pvW .pvEvL p{margin:4px 0}.pvW .pvEvL small{display:block;opacity:.8}
.pvW .pvTw{display:flex;flex-wrap:wrap;gap:6px}.pvW .pvTw button{padding:6px 10px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0a;color:inherit;font:inherit;font-size:12.5px;cursor:pointer}.pvW .pvTw button.on{background:#f2c46d;color:#2a1a12;border-color:#f2c46d}
.pvW .pvEvE{margin:8px 0;padding:10px;border-radius:12px;border:1px solid #ffffff1f;background:#ffffff08;display:flex;flex-direction:column;gap:6px}.pvW .pvEvH{display:flex;justify-content:space-between;align-items:center}.pvW .pvEvH button{background:none;border:0;color:inherit;font-size:16px;cursor:pointer}
.pvW .pvEvE input,.pvW .pvEvE textarea,.pvW .pvEvE select{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #ffffff2a;background:#0005;color:inherit;font:inherit;font-size:13px}
.pvW .pvEvO{display:grid;grid-template-columns:1fr auto;gap:4px}.pvW .pvEvO input:last-child{grid-column:1/-1}.pvW .pvEvO select{width:auto}
.pvW .pvSm{align-self:flex-start;padding:6px 10px;border-radius:8px;border:1px dashed #ffffff33;background:none;color:inherit;font:inherit;font-size:12px;cursor:pointer}
.pvW .pvNewB{padding:1px 8px;border-radius:8px;background:#2c9d5b;color:#fff;font-weight:700}.pvW .pvTt{font-size:11px;color:#f2c46d}
.pvW .pvEnd{margin:6px 0 0;font-style:italic;font-size:13px;opacity:.95}
.pvW .pvWk{margin:6px 0 10px;padding:10px 12px;border-radius:12px;background:#ffffff0a;border:1px solid #ffffff14;font-size:12.5px}.pvW .pvWk>b{display:block;margin-bottom:4px}.pvW .pvWk div{display:flex;justify-content:space-between;margin:2px 0}.pvW .pvWkR{opacity:.65}
.pvW .pvCv.pvBg_night{background:radial-gradient(circle at 80% 15%,#ffffff22 0 2px,transparent 3px),linear-gradient(160deg,#0b1030,#120c10 85%)}
.pvW .pvCv.pvBg_dawn{background:linear-gradient(160deg,#ff9a6a88,#5a2a4a 55%,#120c10)}
.pvW .pvCv.pvBg_snow{background:linear-gradient(160deg,#cfe3ff55,#2a3a55 60%,#120c10)}
.pvW .pvCv.pvBg_neon{background:linear-gradient(160deg,#ff3fa466,#2a0a4a 50%,#05101a)}
.pvW .pvCv.pvBg_mist{background:linear-gradient(160deg,#9aa3a866,#30363a 60%,#120c10)}
.pvW .pvCv.pvBg_blood{background:radial-gradient(circle at 78% 22%,#ff3b3b88 0 18px,transparent 40px),linear-gradient(160deg,#3a0a0a,#120c10 85%)}
.pvW .pvCv.pvBg_jade{background:linear-gradient(160deg,#3fb98b77,#0f3a2a 60%,#120c10)}
.pvW #pvDay{margin:6px 0 4px}.pvW .pvDayH{font-size:13.5px;font-weight:700;margin:0 0 6px;color:#ffd38a}.pvW .pvDayH small{font-weight:400;opacity:.7;margin-left:4px}
.pvW .pvMode{display:flex;gap:6px;margin:6px 0}.pvW .pvMode button{flex:1;padding:9px;border-radius:12px;border:1px solid #ffffff26;background:#ffffff0d;color:inherit;font:inherit;font-size:13.5px;cursor:pointer}.pvW .pvMode button.on{background:#f2c46d;color:#2a1a12;border-color:#f2c46d;font-weight:800}
.pvW .pvOps.pvW3{grid-template-columns:repeat(2,minmax(0,1fr))}
.pvW .pvTpl{display:flex;gap:8px;overflow-x:auto;padding:2px 0 8px;scroll-snap-type:x mandatory}.pvW .pvTpl button{flex:0 0 72%;scroll-snap-align:start;text-align:left;padding:10px 12px;border-radius:12px;border:1px solid color-mix(in srgb,var(--pvc) 60%,transparent);background:linear-gradient(160deg,color-mix(in srgb,var(--pvc) 40%,#120c10),#120c10 85%);color:inherit;font:inherit;cursor:pointer}
.pvW .pvTpl b{display:block;font-size:13.5px}.pvW .pvTpl small{display:block;font-size:11.5px;opacity:.8;margin-top:3px;line-height:1.35}
.pvW .pvSpG{display:flex;flex-direction:column;gap:5px}.pvW .pvSp{display:flex;align-items:center;gap:6px;font-size:13px}.pvW .pvSp span{flex:1}
.pvW .pvSp button{min-width:34px;padding:5px 8px;border-radius:8px;border:1px solid #ffffff26;background:#ffffff0d;color:inherit;font:inherit;cursor:pointer}.pvW .pvSp button.on{background:#f2c46d;color:#2a1a12;border-color:#f2c46d}.pvW .pvSp b{min-width:26px;text-align:center}
.pvW .pvIc{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.pvW .pvIc button{width:38px;height:38px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0a;font-size:18px;cursor:pointer}.pvW .pvIc button.on{border-color:#f2c46d;background:#f2c46d26}
.pvW .pvCI{font-size:16px}
#pvEndBox .pvEB{padding:12px 14px;border-radius:14px;background:linear-gradient(160deg,color-mix(in srgb,var(--pvc) 50%,#120c10),#120c10 90%);border:1px solid color-mix(in srgb,var(--pvc) 60%,transparent)}
#pvEndBox .pvEB small{display:block;opacity:.75;font-size:11.5px}#pvEndBox .pvEB>b{display:block;font-size:17px;margin:2px 0}
#pvEndBox .pvRk{font-size:13px}#pvEndBox .pvRk em{font-style:normal;font-size:18px;font-weight:800;color:#f2c46d}
#pvEndBox .pvAct{margin:10px 0 0}
`;D.head.appendChild(st);
window._pv={ev:k=>pvEv(k),shell:(h,k)=>shell(h,k),cover:P=>cover(P),cur:()=>cur,loadP:(P,ev,asNew)=>{if(asNew){make('',null,P);F.n=String(P.n||'').slice(0,40);F.fk='';F.ev=JSON.parse(JSON.stringify(ev||P.ev||[]));draw();return}cur={P,ev:ev||P.ev||[],top:[]};make(P.c)},wcat,runEv,rd:()=>redraw(),myStats:cb=>api('pvls',{k:'mine'}).then(j=>cb(j&&j.ok?j.L:[])).catch(()=>cb([])),introX,mapSel,mapAt,xs3,_mapV:(x,ed)=>mapV(x,ed),coInv,coOut,join,rmx,rmxAdd,rmxDel,card,_ep:(K,R)=>endPick(K,R),xo,fill,draft,heir,rvw,_f:()=>F,mk,mkTry,xs2,evf,cfOn,etab,rn,xl,test,backEdit,mood,fil,prof,pick2,rev,fork,xs,evadd,evx,evs,evo,dare,_ghost:ghost,_vil:()=>villain(S.pvK,S.age|0),rnd,tpl,setMode,sp,it,D:{BASE,FOC,STA,ERA,RUL,GOAL},back:()=>draw(),home,view,make,pick,txt,lock,save,copy,share,like,rep,del,play,likeEnd,again};
// โหลดเซฟชีวิตภพกลับมา (ไม่ผ่าน H life) → เติมชื่อตัวละคร + ชุดเหตุการณ์โลกนั้นให้ใหม่
let lastK=null;setInterval(()=>{try{const K=typeof S!=='undefined'&&S&&S.pvK;if(!K||K===lastK)return;lastK=K;wn(K);if(BASE[K.b]&&BASE[K.b].g!=='wuxia')wLoad('evp-pvw').catch(()=>{});wLoad('evp-pvf').catch(()=>{})}catch(e){}},4000);
try{wLoad('pvw').catch(()=>setTimeout(()=>{try{wLoad('pvw')}catch(e){}},4000))}catch(e){}
try{wLoad('pv3').catch(()=>{})}catch(e){}
// ตัวเฝ้าตอนเล่น: เริ่มชีวิตในโลกผู้สร้าง → โหลดเฉพาะระบบที่โลกนั้นใช้ (+pv6 ตัวจำแนกตัวเลือกที่ 7/8/9 ใช้ · pv10 การ์ด/เพลง)
{let LDK=null;const PVM={hr:'pv4',w5:'pv5',p6:'pv6',p7:'pv7',p8:'pv8',p9:'pv9',p10:'pv10'};setInterval(()=>{try{const K=typeof S!=='undefined'&&S&&S.alive&&S.pvK;if(!K||K===LDK)return;LDK=K;pvEv('wplay');const x=K.x||{},L=['pv10'];for(const k in PVM)if(x[k])L.push(PVM[k]);if(x.p7||x.p8||x.p9)L.push('pv6');pvNeed([...new Set(L)])}catch(e){}},700)}
})()}catch(e){console.error('pv.js',e)}
try{wReady('pv')}catch(e){}
