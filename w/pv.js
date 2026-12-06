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
const tier=()=>{try{return adm()?3:Math.max(0,Math.min(3,+window.vipT()||0))}catch(e){return 0}};
const fmt=n=>{try{return Math.round(+n||0).toLocaleString('en-US')}catch(e){return String(n)}};
const ago=t=>{const d=(Date.now()-t)/864e5;return d<1?'วันนี้':d<2?'เมื่อวาน':d<30?Math.floor(d)+' วันก่อน':Math.floor(d/30)+' เดือนก่อน'};

// ---------------------------------------------------------------- ตัวเลือก (ต้องตรงกับ api/online.js)
const BASE={murim:{ic:'⚔️',n:'ยุทธภพ',g:'wuxia',d:'สำนัก กระบี่ ยุทธภพ'},xian:{ic:'☁️',n:'โลกเซียน',g:'wuxia',d:'บำเพ็ญเพียร ทะลวงขั้น สวรรค์'},mw:{ic:'🏙️',n:'ยุคปัจจุบัน',g:'modern',d:'ออฟฟิศ โซเชียล ความฝันในเมืองใหญ่'},
 soul:{ic:'⭕',n:'จิตวิญญาณยุทธ์',g:'soul',d:'ปลุกวิญญาณยุทธ์ ล่าวงแหวน สถาบัน'},beast:{ic:'🐾',n:'เกิดเป็นสัตว์',g:'beast',d:'ฝูง อาณาเขต สายเลือดอสูร'},sky:{ic:'🌠',n:'ทะลุฟ้าดารา',g:'scifi',d:'เมืองกำแพง ยีนอสูร ดวงดาว'},fog:{ic:'🌉',n:'นครม่านหมอก',g:'gothic',d:'คดีลึกลับ ลัทธิ เครื่องจักรไอน้ำ'}};
const WX=['murim','xian'];const avail=(o,b)=>!o||!o.w||o.w==='*'||o.w.includes(b)&&!(o.nw||[]).includes(b);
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
const LIM=[{sl:1,f:1,r:1,c:4},{sl:3,f:2,r:2,c:8},{sl:5,f:3,r:3,c:8},{sl:10,f:4,r:4,c:8}];
const TN=['ฟรี','🏮 ผู้สนับสนุน','🏯 ผู้สนับสนุนพิเศษ','👑 ผู้ก่อตั้ง'];

// ---------------------------------------------------------------- หน้าตา
function chips(P,full){const f=(P.f||[]).map(k=>FOC[k]?`<span class="pvCh">${FOC[k].ic} ${FOC[k].n}</span>`:'').join('');
 const r=(P.r||[]).map(k=>RUL[k]?`<span class="pvCh pvR">${RUL[k].ic}${full?' '+RUL[k].n:''}</span>`:'').join('');return f+r}
function cover(P,big){const b=BASE[P.b]||BASE.murim,s=STA[P.st];
 return`<div class="pvCv${big?' pvBig':''}${P.tr>=1?' pvF'+Math.min(3,P.tr):''}${P.x&&BGP[P.x.bgp]&&P.x.bgp?' pvBg_'+P.x.bgp:''}" style="--pvc:${COLS.includes(P.col)?P.col:COLS[0]}">
  <div class="pvCvT"><span class="pvB">${b.ic} ${b.n}</span>${P.c&&isUpd(P)?'<span class="pvNewB">🆕 อัปเดต</span>':''}${P.fk?'<span class="pvB">🔀</span>':''}${P.x&&P.x.ic?`<span class="pvCI">${E(P.x.ic)}</span>`:''}${P.tr>=3?'<span class="pvFd">👑</span>':''}</div>
  <b class="pvN">${E(P.n||'โลกไร้นาม')}</b>${P.d?`<i class="pvD">${E(P.d)}</i>`:''}
  <div class="pvChs">${chips(P,big)}</div>
  <div class="pvChs">${P.e&&ERA[P.e]&&P.e!=='none'?`<span class="pvCh pvE">${ERA[P.e].ic} ${ERA[P.e].n}</span>`:''}${GOAL[P.g]?`<span class="pvCh pvG">🎯 ${GOAL[P.g].n}</span>`:''}${P.df&&P.df!=='normal'&&DIFF[P.df]?`<span class="pvCh pvR">${P.df==='hard'?'💀':'🌱'} ${DIFF[P.df].n}</span>`:''}</div>
  ${P.v&&P.v.n?`<div class="pvV">👹 <b>${E(P.v.n)}</b>${P.v.ep?` 「${E(P.v.ep)}」`:''} <small>${VTR[P.v.tr]?VTR[P.v.tr].ic+' '+VTR[P.v.tr].n:''}${big&&VREL[P.v.rel]&&P.v.rel!=='stranger'?' · '+VREL[P.v.rel].n+'ของคุณ':''}</small></div>`:''}
  ${big&&s?`<div class="pvSt">${s.ic} ชะตาเริ่มต้น<b>${s.n}</b></div>`:''}${big&&(P.m||P.a)?`<div class="pvSt">${P.m?`🧓 อาจารย์ <b>${E(P.m)}</b>`:''}${P.m&&P.a?' · ':''}${P.a?`🤝 คนสำคัญ <b>${E(P.a)}</b>`:''}</div>`:''}${big&&P.bg?`<div class="pvBg">“${E(P.bg)}”</div>`:''}
  <div class="pvMeta"><span>โดย ${P.tr>=1?'🏮 ':''}${E(P.un||'นิรนาม')}</span><span>▶ ${fmt(P.pl)} · 🏁 ${fmt(P.fin)} · ❤️ ${fmt(P.lk)}</span></div></div>`}
function scTxt(g,x){const sc=+x.sc||0;
 if(g==='villain')return x.ok?`✅ ${x.ok===2?'ทำให้ตัวร้ายกลับใจ':'ปราบตัวร้าย'}ที่อายุ ${fmt(Math.max(0,200-Math.round((sc-1e6)/1000)))} ปี`:`❌ ยังไม่สำเร็จ · อยู่ได้ ${fmt(x.a)} ปี`;
 if(g==='rich')return`💰 ${fmt(sc)} · อายุ ${fmt(x.a)} ปี`;if(g==='long')return`🐢 ${fmt(x.a)} ปี`;if(g==='fame')return`⭐ ${fmt(sc)} · อายุ ${fmt(x.a)} ปี`;
 if(g==='saint')return`☯ กรรม ${fmt(sc-1e5)} · อายุ ${fmt(x.a)} ปี`;return`${fmt(x.a)} ปี · ${fmt(sc)} แต้ม`}
function shell(inner){modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="pvW">${inner}</div>`)}
const busyT=t=>`<div class="pvEmpty">${t}</div>`;

// ---------------------------------------------------------------- 🌅 ภพประจำวัน: สุ่มจากเลขวัน (ทุกเครื่องได้ผลเดียวกัน) · ทุกคนเล่นภพเดียวกัน แข่งอันดับวันนี้
function seedR(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}
function dayCfg(){const dt=new Date(Date.now()+7*3600e3).toISOString().slice(0,10),R=seedR('pv'+dt),pk=a=>a[Math.floor(R()*a.length)],ks=(O,b)=>Object.keys(O).filter(k=>avail(O[k],b)).sort();
 const b=pk(Object.keys(BASE).sort()),G=gen(b),fs=ks(FOC,b),f=[];while(f.length<2&&fs.length)f.push(fs.splice(Math.floor(R()*fs.length),1)[0]);
 const rs=ks(RUL,b).filter(k=>!RUL[k].rare),r=[pk(rs)],e=pk(ks(ERA,b)),st=pk(ks(STA,b).filter(k=>!(STA[k].t>0))),g=pk(Object.keys(GOAL).sort());
 return{b,f,r,e,st,g,col:pk(COLS),n:`โลกประจำวัน · ${FOC[f[0]].n}`.slice(0,24),d:`${BASE[b].ic} ${BASE[b].n}${e!=='none'?' ในยุค'+ERA[e].n:''}`.slice(0,70),v:{n:pk(G.vn),ep:pk(G.ve),tr:pk(Object.keys(VTR).sort()),rel:pk(Object.keys(VREL).sort())}}}
let dayP=null;
async function dayCard(){const el=$i('pvDay');if(!el)return;try{if(!dayP){const j=await api('pvday',{cfg:dayCfg()});if(j&&j.ok)dayP=j.P}}catch(e){}
 if(!dayP){el.remove();return}el.innerHTML=`<div class="pvDayH">🌅 โลกประจำวัน <small>ทุกคนเล่นโลกเดียวกัน · เปลี่ยนเที่ยงคืน</small></div><div class="pvItem" onclick="_pv.view('${E(dayP.c)}')">${cover(dayP)}</div>`}
// ---------------------------------------------------------------- หน้ารวม: 🔥 มาแรง · 🆕 ใหม่ · ⭐ แนะนำ · 📜 ของฉัน · (🛡️ รออนุมัติ = แอดมิน) · ตัวกรองโลก/เป้าหมาย
let tab=LSg('murim_pvTab','hot'),LST=[],FW='',FG='';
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
  fl.innerHTML=LST.length>3?`<button type="button" class="${!FW?'on':''}" onclick="_pv.fil('w','')">ทุกโลก</button>${ws.map(w=>`<button type="button" class="${FW===w?'on':''}" onclick="_pv.fil('w','${w}')">${(BASE[w]||{}).ic||''} ${(BASE[w]||{}).n||w}</button>`).join('')}<span class="pvFs"></span>${gs.map(g=>GOAL[g]?`<button type="button" class="${FG===g?'on':''}" onclick="_pv.fil('g','${g}')">🎯 ${GOAL[g].n}</button>`:'').join('')}`:''}
 const V=LST.filter(P=>(!FW||P.b===FW)&&(!FG||P.g===FG));
 if(!V.length){L.innerHTML=busyT(tab==='mine'?'ยังไม่มีโลกของคุณ<br><button type="button" class="pvGo" onclick="_pv.make()">➕ สร้างโลกแรก</button>':tab==='rev'?'ไม่มีโลกรออนุมัติ':LST.length?'ไม่มีโลกที่ตรงกับตัวกรอง':'ยังไม่มีโลกในหน้านี้<br>โลกแรกของเว็บอาจเป็นของคุณ<br><button type="button" class="pvGo" onclick="_pv.make()">➕ สร้างโลก</button>');return}
 L.innerHTML=V.map(P=>`<div class="pvItem" onclick="_pv.view('${E(P.c)}')">${cover(P)}${P.h?'<div class="pvHid">🚩 ถูกรายงานจนซ่อนจากหน้ารวม (เปิดผ่านลิงก์ได้เฉพาะคุณ)</div>':''}${P.mine&&P.evn&&!P.eva?'<div class="pvHid">⏳ เหตุการณ์ที่เขียนเอง รอแอดมินอนุมัติ</div>':''}</div>`).join('')}
function fil(k,v){if(k==='w')FW=FW===v?'':v;else FG=FG===v?'':v;list()}
// 👤 หน้าคนสร้าง
async function prof(uh,un){shell(busyT('กำลังเปิดหน้าคนสร้าง…'));let j=null;try{j=await api('pvls',{k:'by',uh})}catch(e){}
 const L=(j&&j.L)||[],sum=k=>L.reduce((a,P)=>a+(P[k]|0),0);
 shell(`<button type="button" class="pvBack" onclick="_pv.home()">‹ หน้ารวม</button><h3>👤 ${E(un||'ผู้สร้าง')}</h3>
  <div class="pvStat"><div><b>${L.length}</b><small>โลก</small></div><div><b>${fmt(sum('pl'))}</b><small>เข้าเล่น</small></div><div><b>${fmt(sum('fin'))}</b><small>เล่นจบ</small></div><div><b>${fmt(sum('lk'))}</b><small>❤️ ถูกใจ</small></div></div>
  ${L.length?L.map(P=>`<div class="pvItem" onclick="_pv.view('${E(P.c)}')">${cover(P)}</div>`).join(''):busyT('ยังไม่มีโลกที่เปิดอยู่')}`)}

// ---------------------------------------------------------------- หน้าโลก
let cur=null,VS=null;
async function view(c,vs){shell(busyT('กำลังเปิดโลก…'));let j=null;try{j=await api('pvget',{c,vs:vs||undefined,key:ak()})}catch(e){}
 if(!j||!j.ok){shell(`<h3>🏯 การสร้างโลก</h3>${busyT(j&&j.hid?'โลกนี้ถูกซ่อนเพราะมีคนรายงาน':'ไม่พบโลกนี้ อาจถูกลบหรือหมดอายุแล้ว')}<button type="button" class="pvGo" onclick="_pv.home()">กลับหน้ารวม</button>`);return}
 cur=j;const P=j.P;if(j.vs){VS={c:P.c,n:j.vs.n,a:j.vs.a,sc:j.vs.sc,ok:j.vs.ok,g:P.g};LSs('murim_pvVs',VS)}
 const top=j.top.length?`<ol class="pvTop">${j.top.slice(0,10).map(x=>`<li class="${x.me?'me':''}"><b>${E(x.n)}</b>${x.tt?` <span class="pvTt">🏆 ${E(x.tt)}</span>`:''}${x.ep?` <small>${E(x.ep)}</small>`:''}<span>${scTxt(P.g,x)}</span>${x.c?`<em>${E(x.c)}</em>`:''}</li>`).join('')}</ol>`:'<p class="pvSub">ยังไม่มีใครเล่นจบ คนแรกจะได้ชื่ออยู่บนสุด และกลายเป็นศิลาจารึกให้คนต่อๆ ไปเจอ</p>';
 const era=P.e&&ERA[P.e]&&P.e!=='none'?`<li>${ERA[P.e].ic} <b>ยุค${ERA[P.e].n}</b> — ${ERA[P.e].d}</li>`:'';
 const gl=GOAL[P.g]?`<li>🎯 <b>เป้าหมาย: ${GOAL[P.g].n}</b> — ${GOAL[P.g].d}${P.x&&P.x.ttl?` · ทำสำเร็จได้ฉายา <b>「${E(P.x.ttl)}」</b>`:''}</li>`:'';
 const vl=P.v&&P.v.n?`<li>👹 <b>ตัวร้าย ${E(P.v.n)}</b> — จะโผล่ในชีวิตคุณหลายครั้ง แต่ละครั้งคุณเลือกได้ว่าจะเป็นศัตรู เพื่อน หรือเข้าใจเขา ตอนจบจึงไม่เหมือนกัน${P.vk?` · <b>ถูกปราบในโลกนี้มาแล้ว ${fmt(P.vk)} ครั้ง เขาแข็งขึ้นทุกครั้ง</b>`:''}</li>`:'';
 const x=P.x||{},extra=[x.cap?`<li>⏳ <b>อายุขัยสูงสุด ${x.cap} ปี</b></li>`:'',x.tw&&ERA[x.tw.e]?`<li>🌀 <b>มีจุดหักมุมกลางชีวิต</b> — ไม่บอกว่าเมื่อไหร่</li>`:'',P.evn&&P.eva?`<li>✍️ <b>เหตุการณ์ที่ผู้สร้างเขียนเอง ${P.evn} เรื่อง</b></li>`:''].join('');
 const rules=(P.r||[]).map(k=>RUL[k]?`<li>${RUL[k].ic} <b>${RUL[k].n}</b> — ${RUL[k].d}</li>`:'').join('');
 const foc=(P.f||[]).map(k=>FOC[k]?`<li>${FOC[k].ic} <b>${FOC[k].n}</b> — ${FOC[k].d}</li>`:'').join('');
 const upd=(P.ver||1)>1?`<div class="pvUpd${isUpd(P)?' new':''}">🆕 อัปเดตครั้งที่ ${P.ver-1} · ${ago(P.upt)}${P.upn?` — ${E(P.upn)}`:''}</div>`:'';
 const vsb=VS&&VS.c===P.c?`<div class="pvVs">⚔️ คำท้าจาก <b>${E(VS.n)}</b>: ${scTxt(P.g,VS)} — เล่นจบแล้วจะเทียบผลให้</div>`:'';
 const admB=adm()?`<div class="pvFoot"><button type="button" onclick="_pv.pick2(0)">⭐ ปักแนะนำ</button><button type="button" onclick="_pv.pick2(1)">ถอนแนะนำ</button>${P.evn&&!P.eva?`<button type="button" onclick="_pv.rev(0)">✅ อนุมัติเหตุการณ์</button><button type="button" onclick="_pv.rev(1)">❌ ไม่อนุมัติ</button>`:''}</div>${(j.ev||[]).length?`<div class="pvEvL">${j.ev.map(e=>`<div><b>${E(e.t)}</b><p>${E(e.x)}</p>${e.o.map(o=>`<small>• ${E(o.t)} (${o.k})${o.l?' → '+E(o.l):''}</small>`).join('')}</div>`).join('')}</div>`:''}`:'';
 shell(`<button type="button" class="pvBack" onclick="_pv.home()">‹ หน้ารวม</button>${upd}${vsb}${cover(P,1)}
  ${P.fk?`<p class="pvSub">🔀 แตกมาจาก「${E(P.fk.n)}」ของ ${E(P.fk.un||'นิรนาม')} · <a href="#" onclick="event.preventDefault();_pv.view('${E(P.fk.c)}')">ดูต้นฉบับ</a></p>`:''}
  <p class="pvSub"><a href="#" onclick="event.preventDefault();_pv.prof('${E(P.uh||'')}','${E((P.un||'').replace(/'/g,''))}')">👤 ดูโลกทั้งหมดของ ${E(P.un||'นิรนาม')}</a>${P.pl?` · 🌍 มีคนเกิดในโลกนี้แล้ว ${fmt(P.pl)} คน`:''}</p>
  <ul class="pvRl">${gl}${vl}${era}${extra}${foc}${rules}</ul>
  <div class="pvAct"><button type="button" class="pvGo" onclick="_pv.play()">▶ เกิดในโลกนี้</button><button type="button" onclick="_pv.share()">🔗 แชร์ลิงก์</button>${P.day?'':`<button type="button" onclick="_pv.fork()">🔀 แตกโลกนี้</button>`}</div>
  <h4>🏆 ${GOAL[P.g]&&P.g!=='power'?'อันดับ: '+GOAL[P.g].n:'คนที่ไปได้ไกลที่สุด'} <small>(${fmt(j.cnt)} คนเล่นจบ)</small></h4>${top}
  <div class="pvFoot">${P.mine?`<button type="button" onclick="_pv.make('${E(P.c)}')">✏️ แก้ไข / อัปเดต</button><button type="button" onclick="_pv.del()">🗑️ ลบโลก</button>`:`${(j.done||adm())&&!j.liked?`<button type="button" onclick="_pv.like()">❤️ ถูกใจโลกนี้</button>`:j.liked?'<span>❤️ คุณถูกใจแล้ว</span>':'<span class="pvSub">เล่นจบแล้วกดถูกใจได้</span>'}<button type="button" class="pvRep" onclick="_pv.rep()">🚩 รายงาน</button>`}</div>${admB}`)}
async function pick2(off){if(!cur)return;try{await api('pvpick',{c:cur.P.c,key:ak(),off:off?1:0});toast(off?'ถอนแนะนำแล้ว':'⭐ ปักแนะนำแล้ว')}catch(e){toast('ไม่สำเร็จ')}}
async function rev(no){if(!cur)return;try{await api('pvok',{c:cur.P.c,key:ak(),no:no?1:0});toast(no?'ไม่อนุมัติ · ล้างเหตุการณ์แล้ว':'✅ อนุมัติแล้ว');view(cur.P.c)}catch(e){toast('ไม่สำเร็จ')}}
function fork(){if(!cur)return;make(null,null,cur.P)}

// ---------------------------------------------------------------- สร้าง/แก้ไข: 🌱 โหมดง่าย (แม่แบบ/สุ่ม + ตั้งชื่อ) · 🛠️ โหมดละเอียด (ทุกอย่าง + ค่าขั้นสูง)
let F=null,MODE=LSg('murim_pvMode','easy');
const X0=()=>({sp:{pw:0,mp:0,int:0,cha:0,karma:0,fame:0},lg:['','',''],ic:'',it:{},ch:{rv:'',lv:'',dp:''},en:{ok:'',no:''},cap:0,tw:null,bgp:'',ttl:''});
const BGP={'':'ปกติ',night:'🌙 คืนเดือนมืด',dawn:'🌅 รุ่งสาง',snow:'❄️ หิมะ',neon:'🌃 นีออน',mist:'🌫️ หมอก',blood:'🩸 จันทร์เลือด',jade:'🍃 ป่าหยก'};
const EVK={good:'😇 ผลดี',bad:'💀 ผลร้าย',risk:'🎲 เสี่ยง (50/50)',money:'💰 ได้เงิน',power:'⚡ ได้พลัง',karma:'☯ กรรมดี',love:'💗 เสน่ห์/ความรัก',wise:'🧠 ปัญญา',fame:'⭐ ชื่อเสียง'},EVN=[1,3,5,8];
const SPK={pw:{ic:'⚡',n:'พลัง'},mp:{ic:'💰',n:'เงิน'},int:{ic:'🧠',n:'ปัญญา'},cha:{ic:'💬',n:'เสน่ห์'},karma:{ic:'☯',n:'กรรม'},fame:{ic:'⭐',n:'ชื่อเสียง'}},SPB=6;
const CIC=['🏯','🗡️','🐉','🌙','🔥','🌸','💀','👑','🌊','⚙️','🕯️','🧬','🐺','🎭','🌠','🏙️'];
function blank(b){return{c:'',n:'',d:'',b:b||'murim',f:[],r:[],st:'',bg:'',col:COLS[0],e:'none',g:'power',df:'normal',m:'',a:'',v:{n:'',ep:'',tr:'cruel',rel:'stranger'},x:X0(),ev:[],upn:'',fk:''}}
function xfill(x){const o=Object.assign(X0(),x||{});o.sp=Object.assign(X0().sp,(x||{}).sp||{});o.lg=((x||{}).lg||[]).concat(['','','']).slice(0,3);o.ch=Object.assign({rv:'',lv:'',dp:''},(x||{}).ch||{});o.en=Object.assign({ok:'',no:''},(x||{}).en||{});o.it=Object.assign({},(x||{}).it||{});return o}
function make(c,b,fkP){
 const src=fkP||(c&&cur&&cur.P&&cur.P.c===c?cur.P:null);
 if(src){const P=src;F=Object.assign(blank(P.b),{c:fkP?'':c,n:fkP?(P.n+' ภาค 2').slice(0,24):P.n,d:P.d,b:P.b,f:P.f.slice(),r:P.r.slice(),st:P.st,bg:P.bg,col:P.col,e:P.e||'none',g:P.g||'power',df:P.df||'normal',m:P.m||'',a:P.a||'',v:Object.assign({n:'',ep:'',tr:'cruel',rel:'stranger'},P.v||{}),fk:fkP?P.c:''});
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
 F.v={n:rp(G.vn),ep:t>=1?rp(G.ve):'',tr:rp(Object.keys(VTR)),rel:t>=1?rp(Object.keys(VREL)):'stranger'};F.g=rp(Object.keys(GOAL));
 if(t>=1){F.m=Math.random()<.6?rp(G.mn):'';F.a=Math.random()<.6?rp(G.an):''}if(t>=2)F.df=rp(Object.keys(DIFF));
 F.n=`${FOC[F.f[0]].n}${F.e!=='none'?' · '+ERA[F.e].n:''}`.slice(0,24);F.d='';fix();draw();toast('🎲 สุ่มแล้ว ปรับต่อได้ทุกข้อ')}
// 📜 แม่แบบ (จาก pvw.js · window._pvT) — เลือกแล้วได้ภพที่คิดเรื่องมาให้ครบ แก้ต่อได้
function tpl(i){const T=(window._pvT||[]).filter(x=>x.b===F.b)[i];if(!T)return;const t=tier(),L0=LIM[t];
 F=Object.assign(blank(T.b),JSON.parse(JSON.stringify(T)));F.x=xfill(T.x);F.ev=[];F.v=Object.assign({n:'',ep:'',tr:'cruel',rel:'stranger'},T.v||{});
 if(t<1){F.v.ep='';F.v.rel='stranger';F.m='';F.a=''}if(t<2){F.df='normal';F.bg=''}fix();draw();toast(`📜 ใช้แม่แบบ「${T.n}」 แก้ต่อได้ทุกข้อ`)}
function setMode(m){MODE=m;LSs('murim_pvMode',m);draw()}
function lockMsg(need){return`<span class="pvLk" role="button" tabindex="0" onclick="event.stopPropagation();_pv.lock(${need})">🔒 ${TN[need]}</span>`}
function draw(){const t=tier(),L0=LIM[t],G=gen(F.b);
 const prev={...F,un:(LSg('murim_pname','')||'คุณ'),tr:t,pl:0,fin:0,lk:0,n:F.n||'ชื่อโลกของคุณ'};
 const opt=(grp,k,o,on,lock)=>`<button type="button" class="pvOp${on?' on':''}${lock?' lk':''}" onclick="_pv.pick('${grp}','${k}')"><b>${o.ic||''} ${o.n}</b>${o.d?`<small>${o.d}</small>`:''}${lock?lockMsg(lock):''}</button>`;
 const ops=(grp,O,sel,lk,all)=>Object.entries(O).filter(([k,o])=>all||avail(o,F.b)).map(([k,o])=>opt(grp,k,o,typeof sel==='function'?sel(k):sel===k,lk?lk(k,o):0)).join('');
 const inp=(k,ml,ph,v,need)=>need>t?lockMsg(need):`<input maxlength="${ml}" placeholder="${ph}" value="${E(v)}" oninput="_pv.txt('${k}',this.value)">`;
 const cols=COLS.map((c,i)=>`<button type="button" class="pvCol${F.col===c?' on':''}" style="background:${c}" aria-label="สี ${i+1}" onclick="_pv.pick('col','${c}')">${i>=L0.c?'🔒':''}</button>`).join('');
 const T=(window._pvT||[]).filter(x=>x.b===F.b);
 const tpls=T.length?`<div class="pvTpl">${T.map((x,i)=>`<button type="button" onclick="_pv.tpl(${i})" style="--pvc:${x.col}"><b>${x.ic||BASE[x.b].ic} ${E(x.n)}</b><small>${E(x.d||'')}</small></button>`).join('')}</div>`:'';
 const head=`<button type="button" class="pvBack" onclick="_pv.home()">‹ หน้ารวม</button><h3>${F.c?'✏️ แก้ไขโลก':'➕ สร้างโลก'}</h3>
  <div class="pvMode"><button type="button" class="${MODE==='easy'?'on':''}" onclick="_pv.setMode('easy')">🌱 ง่าย</button><button type="button" class="${MODE==='adv'?'on':''}" onclick="_pv.setMode('adv')">🛠️ ละเอียด</button></div>
  <p class="pvSub">${MODE==='easy'?'เลือกโลก → เลือกแม่แบบหรือกดสุ่ม → ตั้งชื่อ → เปิดโลก อยากแต่งละเอียดค่อยสลับไปโหมดละเอียด ของที่เลือกไว้ยังอยู่':`ระดับของคุณ: <b>${TN[t]}</b> · โลกพร้อมกัน ${L0.sl} · แนวเน้น ${L0.f} · กฎ ${L0.r}${t<3?` · <a href="#" onclick="event.preventDefault();_pv.lock(${t+1})">ดูสิทธิ์ระดับถัดไป</a>`:''}`}</p>
  <h4>1. โลก</h4><div class="pvOps pvW3">${Object.entries(BASE).map(([k,o])=>opt('b',k,o,F.b===k,0)).join('')}</div>
  ${tpls?`<h4>📜 แม่แบบของ${BASE[F.b].n}</h4>${tpls}`:''}
  <button type="button" class="pvRnd" onclick="_pv.rnd(1)">🎲 สุ่มโลก${BASE[F.b].n}ให้ แล้วค่อยปรับ</button>
  <div class="pvPrev">${cover(prev,1)}</div>`;
 const name=`<h4>${MODE==='easy'?'2':'15'}. ชื่อและปก</h4>
  <label class="pvLb">ชื่อโลก${inp('n',24,G.ph[0],F.n,0)}</label>
  <label class="pvLb">คำโปรย${inp('d',70,G.ph[1],F.d,0)}</label>
  ${MODE==='adv'?`<label class="pvLb${t<2?' lk':''}">ภูมิหลังตัวละคร (ขึ้นตอนเริ่มชีวิต)${inp('bg',80,G.ph[2],F.bg,2)}</label>
  <div class="pvIc">${CIC.map(c=>`<button type="button" class="${F.x.ic===c?'on':''}" onclick="_pv.pick('ic','${c}')">${c}</button>`).join('')}</div>`:''}
  <div class="pvCols">${cols}</div>
  ${MODE==='adv'?`<p class="pvSub">🎨 ฉากหลังปก</p><div class="pvTw">${Object.entries(BGP).map(([k,n])=>`<button type="button" class="${(F.x.bgp||'')===k?'on':''}" onclick="_pv.xs('bgp','${k}')">${n}</button>`).join('')}</div>`:''}
  ${F.c?`<label class="pvLb">📝 บันทึกอัปเดต (คนที่เคยเล่นจะเห็น)<input maxlength="80" placeholder="เพิ่มตัวร้ายใหม่ ปรับยุคให้โหดขึ้น" value="${E(F.upn||'')}" oninput="_pv.txt('upn',this.value)"></label>`:''}
  <div id="pvErr" class="pvErr"></div>
  <div class="pvAct"><button type="button" class="pvGo" onclick="_pv.save()">${F.c?'💾 บันทึก + แจ้งอัปเดต':'🏯 เปิดโลก'}</button></div>`;
 if(MODE==='easy'){shell(head+`<h4>เป้าหมายของโลก</h4><div class="pvOps">${ops('g',GOAL,F.g,0,1)}</div>`+name);return}
 const sp=F.x.sp,used=Object.values(sp).reduce((a,v)=>a+Math.abs(v|0),0);
 const spRow=Object.entries(SPK).map(([k,o])=>`<div class="pvSp"><span>${o.ic} ${o.n}</span><button type="button" onclick="_pv.sp('${k}',-1)">−</button><b>${(sp[k]|0)>0?'+':''}${sp[k]|0}</b><button type="button" onclick="_pv.sp('${k}',1)">+</button></div>`).join('');
 const its=F.f.map(k=>`<div class="pvSp"><span>${FOC[k].ic} ${FOC[k].n}</span>${['เบา','ปกติ','หนัก'].map((n,i)=>`<button type="button" class="${(F.x.it[k]|0)===i-1?'on':''}" onclick="_pv.it('${k}',${i-1})">${n}</button>`).join('')}</div>`).join('');
 shell(head+`
  <h4>2. แนวเน้น <small>${F.f.length}/${L0.f}</small></h4><p class="pvSub">เหตุการณ์ชุดเฉพาะของแนวนี้จะออกตลอดชีวิต หลายเรื่องแตกเป็นหลายตอนตามที่เลือก</p><div class="pvOps">${ops('f',FOC,k=>F.f.includes(k))}</div>
  <h4>3. ยุคของโลก</h4><div class="pvOps">${ops('e',ERA,F.e)}</div>
  <h4>4. ชะตาเริ่มต้น</h4><div class="pvOps">${ops('st',STA,F.st,(k,o)=>(o.t||0)>t?o.t:0)}</div>
  <h4>5. 👹 ตัวร้ายประจำโลก</h4><p class="pvSub">โผล่ 4 ช่วงของชีวิต คนเล่นเลือกได้ว่าจะเป็นศัตรู เพื่อน หรือเข้าใจเขา ตอนจบจึงต่างกัน (เว้นชื่อว่าง = ไม่มีตัวร้าย)</p>
  <label class="pvLb">ชื่อตัวร้าย${inp('vn',20,G.vn[0],F.v.n,0)}</label>
  <label class="pvLb">ฉายา${inp('ve',20,G.ve[0],F.v.ep,1)}</label>
  <div class="pvOps">${ops('vt',VTR,F.v.tr,0,1)}</div>
  <p class="pvSub" style="margin-top:8px">เขาเป็นอะไรกับคุณ${t<1?' '+lockMsg(1):''}</p>${t>=1?`<div class="pvOps">${Object.entries(VREL).map(([k,o])=>opt('vr',k,{n:G.rel[k]||o.n},F.v.rel===k,0)).join('')}</div>`:''}
  <h4>6. ตัวละครของคุณ</h4>
  <label class="pvLb">${G.mic} ${G.mlb}${inp('m',20,G.mn[0],F.m,1)}</label>
  <label class="pvLb">🤝 คนสำคัญ (เพื่อน/คนรัก)${inp('a',20,G.an[0],F.a,1)}</label>
  <h4>7. 🎯 เป้าหมายของโลก</h4><p class="pvSub">อันดับในโลกนี้นับตามเป้าหมาย</p><div class="pvOps">${ops('g',GOAL,F.g,0,1)}</div>
  <h4>8. กฎพิเศษ <small>${F.r.length}/${L0.r}</small></h4><div class="pvOps">${ops('r',RUL,k=>F.r.includes(k),(k,o)=>o.rare&&t<3?3:0)}</div>
  <h4>9. ความยาก</h4><div class="pvOps">${ops('df',DIFF,F.df,k=>k!=='normal'&&t<2?2:0,1)}</div>
  <h4>10. ⚙️ ค่าขั้นสูง</h4>
  <p class="pvSub">🎲 แต้มชะตาตอนเกิด ใช้ไป ${used}/${SPB} · ลดเป็นติดลบได้ (ไม่ได้แต้มคืน) ไว้ทำโลกโหด</p><div class="pvSpG">${spRow}</div>
  ${its?`<p class="pvSub" style="margin-top:10px">🌀 ความถี่เหตุการณ์ของแต่ละแนว</p><div class="pvSpG">${its}</div>`:''}
  <p class="pvSub" style="margin-top:10px">📜 ตำนานของโลก — ประโยคสั้นๆ ที่คนในโลกเล่าต่อกัน จะโผล่ระหว่างชีวิตทีละประโยค${t<1?' '+lockMsg(1):''}</p>
  ${[0,1,2].map(i=>i>(t>=2?2:t>=1?0:-1)?'':`<label class="pvLb">${inp('lg'+i,60,G.ph[3+i]||G.ph[3],F.x.lg[i]||'',0)}</label>`).join('')}
  <p class="pvSub" style="margin-top:10px">⏳ อายุขัยสูงสุดในโลกนี้</p><div class="pvTw">${[0,40,60,80,100].map(v=>`<button type="button" class="${(F.x.cap|0)===v?'on':''}" onclick="_pv.xs('cap',${v})">${v?v+' ปี':'ไม่จำกัด'}</button>`).join('')}</div>
  <p class="pvSub" style="margin-top:10px">🌀 จุดหักมุม — ถึงอายุนี้ ยุคของโลกจะเปลี่ยนกะทันหัน (คนเล่นไม่รู้ล่วงหน้า)</p>
  <div class="pvTw">${[0,30,40,50,60].map(v=>`<button type="button" class="${((F.x.tw||{}).a|0)===v?'on':''}" onclick="_pv.xs('twa',${v})">${v?'อายุ '+v:'ไม่มี'}</button>`).join('')}</div>
  ${F.x.tw&&F.x.tw.a?`<div class="pvOps" style="margin-top:6px">${keys(ERA).filter(k=>k!=='none'&&k!==F.e).map(k=>opt('twe',k,ERA[k],F.x.tw.e===k,0)).join('')}</div>`:''}
  <h4>12. 👥 ตัวละครเพิ่ม${t<1?' '+lockMsg(1):''}</h4>${t>=1?`<p class="pvSub">ตั้งชื่อแล้วตัวละครนี้จะมีเรื่องของตัวเองในชีวิตคนเล่น</p>
  <label class="pvLb">⚡ คู่แข่ง<input maxlength="20" placeholder="หลินเฟย" value="${E(F.x.ch.rv)}" oninput="_pv.txt('crv',this.value)"></label>
  <label class="pvLb">💗 คนรัก<input maxlength="20" placeholder="เสี่ยวเหมย" value="${E(F.x.ch.lv)}" oninput="_pv.txt('clv',this.value)"></label>
  <label class="pvLb">🧒 ลูกศิษย์<input maxlength="20" placeholder="อาจื่อ" value="${E(F.x.ch.dp)}" oninput="_pv.txt('cdp',this.value)"></label>`:''}
  <h4>13. 🏁 ตอนจบ & ฉายา</h4>
  <label class="pvLb">🏆 ฉายาให้คนที่ทำเป้าหมายสำเร็จ<input maxlength="16" placeholder="ผู้รอดจากจอกพิษ" value="${E(F.x.ttl||'')}" oninput="_pv.txt('ttl',this.value)"></label>
  ${t>=1?`<label class="pvLb">✅ ประโยคตอนจบเมื่อทำสำเร็จ<input maxlength="90" placeholder="และแล้วเมืองนี้ก็ได้ดื่มเหล้าโดยไม่ต้องกลัวอีก" value="${E(F.x.en.ok)}" oninput="_pv.txt('eok',this.value)"></label>
  <label class="pvLb">❌ ประโยคตอนจบเมื่อไม่สำเร็จ<input maxlength="90" placeholder="จอกสุดท้ายยังวางอยู่บนโต๊ะ รอคนต่อไป" value="${E(F.x.en.no)}" oninput="_pv.txt('eno',this.value)"></label>`:`<p class="pvSub">ประโยคตอนจบ 2 แบบ ${lockMsg(1)}</p>`}
  <h4>14. ✍️ เหตุการณ์ที่เขียนเอง <small>${F.ev.length}/${EVN[t]}</small></h4><p class="pvSub">เขียนเรื่องของโลกคุณเอง แอดมินต้องอนุมัติก่อนถึงจะขึ้นในเกม (แก้ไขแล้วต้องรออนุมัติใหม่)</p>
  ${F.ev.map((e,i)=>`<div class="pvEvE"><div class="pvEvH"><b>เรื่องที่ ${i+1}</b><button type="button" onclick="_pv.evx(${i})">🗑️</button></div>
   <input maxlength="40" placeholder="หัวเรื่อง เช่น 🍶 จอกที่สามสิบ" value="${E(e.t)}" oninput="_pv.evs(${i},'t',this.value)">
   <textarea maxlength="220" rows="3" placeholder="เกิดอะไรขึ้น เขียนให้คนเล่นต้องตัดสินใจ" oninput="_pv.evs(${i},'x',this.value)">${E(e.x)}</textarea>
   <div class="pvTw">${[0,10,20,30,40,60].map(v=>`<button type="button" class="${(e.a|0)===v?'on':''}" onclick="_pv.evs(${i},'a',${v})">${v?'อายุ '+v+'+':'อายุไหนก็ได้'}</button>`).join('')}</div>
   ${e.o.map((o,k)=>`<div class="pvEvO"><input maxlength="40" placeholder="ตัวเลือก ${k+1}" value="${E(o.t)}" oninput="_pv.evo(${i},${k},'t',this.value)"><select onchange="_pv.evo(${i},${k},'k',this.value)">${Object.entries(EVK).map(([kk,n])=>`<option value="${kk}"${o.k===kk?' selected':''}>${n}</option>`).join('')}</select>
    <input maxlength="90" placeholder="ผลที่เกิดขึ้น (ไม่ใส่ก็ได้)" value="${E(o.l||'')}" oninput="_pv.evo(${i},${k},'l',this.value)"></div>`).join('')}
   ${e.o.length<3?`<button type="button" class="pvSm" onclick="_pv.evo(${i},${e.o.length},'add')">➕ ตัวเลือกที่ ${e.o.length+1}</button>`:''}</div>`).join('')}
  ${F.ev.length<EVN[t]?`<button type="button" class="pvRnd" onclick="_pv.evadd()">➕ เพิ่มเหตุการณ์</button>`:t<3?`<p class="pvSub">เขียนได้มากขึ้นในระดับถัดไป ${lockMsg(t+1)}</p>`:''}
  `+name)}
function xs(k,v){if(k==='twa'){F.x.tw=v?{a:v,e:(F.x.tw&&F.x.tw.e)||keys(ERA).filter(x=>x!=='none'&&x!==F.e)[0]||'none'}:null}else F.x[k]=v;redraw()}
function evadd(){if(F.ev.length>=EVN[tier()])return;F.ev.push({t:'',x:'',a:0,o:[{t:'',k:'good',l:''},{t:'',k:'bad',l:''}]});redraw()}
function evx(i){F.ev.splice(i,1);redraw()}
function evs(i,k,v){const e=F.ev[i];if(!e)return;e[k]=v;if(k==='a')redraw()}
function evo(i,k,f,v){const e=F.ev[i];if(!e)return;if(f==='add'){if(e.o.length<3)e.o.push({t:'',k:'risk',l:''});redraw();return}const o=e.o[k];if(o)o[f]=v}
function pick(g,k){const t=tier(),L0=LIM[t];
 if(g==='b'){F.b=k;fix()}else if(g==='e')F.e=k;else if(g==='vt')F.v.tr=k;else if(g==='vr')F.v.rel=k;else if(g==='ic')F.x.ic=F.x.ic===k?'':k;else if(g==='twe'){if(F.x.tw)F.x.tw.e=k}
 else if(g==='g'){if(k==='villain'&&!(F.v.n||'').trim()){if(MODE==='easy'){F.v.n=rp(gen(F.b).vn);F.v.tr=rp(Object.keys(VTR))}else{toast('ตั้งชื่อตัวร้ายในข้อ 5 ก่อน');return}}F.g=k}
 else if(g==='df'){if(k!=='normal'&&t<2)return lock(2);F.df=k}
 else if(g==='st'){if((STA[k]||{}).t>t)return lock(STA[k].t);F.st=k}
 else if(g==='col'){if(COLS.indexOf(k)>=L0.c)return lock(1);F.col=k}
 else{const A=F[g],M=g==='f'?L0.f:L0.r,o=(g==='f'?FOC:RUL)[k];if(!o)return;if(o.rare&&t<3)return lock(3);
  const i=A.indexOf(k);if(i>=0)A.splice(i,1);else{if(A.length>=M){if(M===1){A.length=0}else{toast(`เลือกได้ ${M} อย่าง${t<3?' · ระดับถัดไปเลือกได้มากขึ้น':''}`);return}}A.push(k)}}
 redraw()}
function redraw(){const m=D.querySelector('#modal'),sy=m?m.scrollTop:0;draw();try{const m2=D.querySelector('#modal');if(m2&&sy)m2.scrollTop=sy}catch(e){}}
function sp(k,d){const s0=F.x.sp,v=(s0[k]|0)+d;if(v<-3||v>4)return;const used=Object.entries(s0).reduce((a,[kk,x])=>a+Math.max(0,kk===k?v:(x|0)),0);if(used>SPB){toast(`แต้มชะตาเต็ม ${SPB} แต้ม`);return}s0[k]=v;redraw()}
function it(k,v){F.x.it[k]=v;redraw()}
function txt(k,v){if(k==='vn'){F.v.n=v;if(!v.trim()&&F.g==='villain')F.g='power'}else if(k==='ve')F.v.ep=v;else if(/^lg\d$/.test(k))F.x.lg[+k[2]]=v;else if(k==='crv')F.x.ch.rv=v;else if(k==='clv')F.x.ch.lv=v;else if(k==='cdp')F.x.ch.dp=v;else if(k==='eok')F.x.en.ok=v;else if(k==='eno')F.x.en.no=v;else if(k==='ttl')F.x.ttl=v;else F[k]=v;
 const p=D.querySelector('.pvPrev');if(p){const t=tier();p.innerHTML=cover({...F,un:(LSg('murim_pname','')||'คุณ'),tr:t,pl:0,fin:0,lk:0,n:F.n||'ชื่อโลกของคุณ'},1)}}
function lock(n){modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="pvW"><h3>🔒 สิทธิ์สร้างโลกของ${TN[n]}</h3>
  <ul class="pvRl">${[1,2,3].map(i=>`<li${i===n?' class="on"':''}><b>${TN[i]}</b> — โลกพร้อมกัน ${LIM[i].sl} · แนวเน้น ${LIM[i].f} · กฎ ${LIM[i].r}${i>=1?' · ชะตาเริ่มต้นทุกแบบ · ฉายาและความสัมพันธ์ของตัวร้าย · ตั้งชื่ออาจารย์/คนสำคัญ · ตำนานของโลก 1 ประโยค · สีปกครบ':''}${i>=2?' · เลือกความยาก · เขียนภูมิหลังเอง · ตำนานของโลก 3 ประโยค':''}${i>=3?' · กฎหายาก · 👑 บนปก':''}</li>`).join('')}</ul>
  <p class="pvSub">ได้แค่ความอิสระในการสร้าง คนเล่นทุกโลกได้รางวัลและคะแนนเท่ากันหมด</p>
  <div class="pvAct"><button type="button" class="pvGo" onclick="closeM();try{vipMenu()}catch(e){}">🏮 ดูผู้สนับสนุน</button>${F?'<button type="button" onclick="_pv.back()">กลับไปสร้าง</button>':''}</div></div>`)}
async function save(){const er=$i('pvErr');const set=t=>{if(er)er.textContent=t};
 if((F.n||'').trim().length<2)return set('ตั้งชื่อโลกอย่างน้อย 2 ตัวอักษร');if(!F.f.length)return set('เลือกแนวเน้นอย่างน้อย 1 แนว');
 set('กำลังเปิดโลก…');let j=null;try{j=await api('pvnew',{key:ak(),x:{sp:F.x.sp,lg:F.x.lg.map(x=>(x||'').trim()),ic:F.x.ic,it:F.x.it,ch:F.x.ch,en:F.x.en,cap:F.x.cap|0,tw:F.x.tw,bgp:F.x.bgp,ttl:(F.x.ttl||'').trim()},ev:F.ev.filter(e=>e.t.trim()&&e.x.trim()&&e.o.filter(o=>o.t.trim()).length>=2),upn:(F.upn||'').trim(),fk:F.fk||'',c:F.c,n:F.n.trim(),d:(F.d||'').trim(),b:F.b,f:F.f,r:F.r,st:F.st||'',bg:(F.bg||'').trim(),col:F.col,un:LSg('murim_pname','')||'',e:F.e,g:F.g,df:F.df,m:(F.m||'').trim(),a:(F.a||'').trim(),v:{n:(F.v.n||'').trim(),ep:(F.v.ep||'').trim(),tr:F.v.tr,rel:F.v.rel}})}catch(e){}
 if(!j||!j.ok){return set(j&&j.err==='slot'?`โลกของคุณเต็มโควตาแล้ว (${j.sl} โลก) ลบโลกเก่าในแท็บ "ของฉัน" ก่อน`:j&&j.err==='name'?'ชื่อนี้ใช้ไม่ได้ ลองชื่ออื่น':j&&j.rate?'ช้าลงหน่อย รอสักครู่แล้วกดอีกครั้ง':'บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง')}
 wkAdd('make');const link=location.origin+'/?pv='+j.c;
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

// ---------------------------------------------------------------- เล่น
function play(){if(!cur)return;const P=cur.P;
 const g=(cur.top||[]).filter(x=>!x.me).slice(0,8).map(x=>({n:x.n,a:x.a,ep:x.ep,c:x.c}));
 LSs('murim_pvGo',{at:Date.now(),c:P.c,n:P.n,b:P.b,f:P.f,r:P.r,st:P.st,bg:P.bg,un:P.un,col:P.col,gh:g,mine:P.mine?1:0,e:P.e||'none',goal:P.g||'power',df:P.df||'normal',m:P.m||'',a:P.a||'',v:P.v&&P.v.n?P.v:null,x:P.x||null,ev:P.eva||P.mine?(cur.ev||[]):[],vk:P.vk|0,pl:P.pl|0,day:P.day?1:0});
 {const pp=played();pp[P.c]=Date.now();const ks=Object.keys(pp);if(ks.length>40)delete pp[ks.sort((a,b)=>pp[a]-pp[b])[0]];LSs('murim_pvPlayed',pp)}
 try{closeM()}catch(e){}
 try{window._pvS0=typeof S!=='undefined'?S:null}catch(e){}
 // ชีวิตที่ค้างอยู่ไม่หาย: ชีวิตใหม่ลงช่องเซฟว่าง (freeSlot) เหมือนกดเกิดใหม่ตามปกติ
 // แต่ละโลกเริ่มชีวิตด้วยทางเข้าเดิมของโลกนั้น (บางโลกมีหน้าเลือกก่อนเกิด → ผู้เล่นเลือกเอง ภพจะใส่ตอนชีวิตเริ่ม ภายใน 10 นาที)
 const GO={murim:()=>{wpSel('murim');qStart()},xian:()=>{wpSel('xian');qStart()},soul:()=>{wpSel('soul');qStart()},mw:()=>{wpSel('mw');mwBornPage();setTimeout(()=>{try{mwBRand();mwBStart()}catch(e){console.error('pv mw',e)}},1500)},
  beast:()=>{wpSel('beast');window._bpDirect=1;goBeastLife()},sky:()=>{wpSel('sky');skyStart()},fog:()=>{wpSel('fog');fogStart()}};
 setTimeout(()=>{try{if(typeof CFG!=='undefined'){window._pvChm=CFG.chm;CFG.chm=0}(GO[P.b]||GO.murim)()}catch(e){console.error('pv play',e);toast('เริ่มชีวิตไม่สำเร็จ ลองใหม่อีกครั้ง')}},350)}
// เริ่มชีวิต: ใส่จุดเริ่ม กฎ ธงเหตุการณ์ (ชีวิตปกติไม่โดนอะไรเลย)
// บางโลก (ยุคปัจจุบัน/นภา/หมอก/สัตว์) เริ่มชีวิตไม่ผ่าน startLife → ไม่มี H life · เลยเช็คซ้ำทุก 1 วิ ระหว่างมีภพรอเริ่ม
H.on('life','pv',()=>tryGo());setInterval(()=>{try{if(localStorage.getItem('murim_pvGo')&&localStorage.getItem('murim_pvGo')!=='null')tryGo()}catch(e){}},1000);
function tryGo(){const G=LSg('murim_pvGo',null);
 if(G&&(typeof S==='undefined'||!S||!S.alive||S.pvK||S===window._pvS0||(S.age|0)>16))return;
 try{if(window._pvChm!=null&&typeof CFG!=='undefined'){CFG.chm=window._pvChm;window._pvChm=null}}catch(e){}
 if(!G)return;if(Date.now()-G.at>600000||!S){LSs('murim_pvGo',null);return}
 // ชีวิตที่เริ่มต้องเป็นโลกเดียวกับภพ (กันไปติดชีวิตโลกอื่นที่ผู้เล่นกดเกิดเองระหว่างรอ)
 {const want={murim:'murim',xian:'xian',mw:'mw',fog:'mw',sky:'sky',soul:'soul',beast:'beast'}[G.b]||'murim';let w='murim';try{w=X().W()}catch(e){}if(w!==want)return}
 LSs('murim_pvGo',null);try{wLoad('evp-pvw').catch(()=>{})}catch(e){}
 S.pvK={c:G.c,n:G.n,b:G.b,f:G.f,r:G.r,st:G.st,un:G.un,g:G.gh||[],gm:{},gp:{},mine:G.mine,e:G.e||'none',goal:G.goal||'power',df:G.df||'normal',m:G.m||'',a:G.a||'',v:G.v||null,vs:{st:0,p:'',pw:0},mx:0,fx:0,x:G.x||null,lg:0,r0:(()=>{try{return realmIdx()}catch(e){return 0}})()};
 S.edf=S.edf||{};(G.f||[]).forEach(k=>S.edf['pv_'+k]=1);(G.r||[]).forEach(k=>S.edf['pvr_'+k]=1);S.edf['pvs_'+G.st]=1;if(G.e&&G.e!=='none')S.edf['pve_'+G.e]=1;if(G.m)S.edf.pvc_M=1;if(G.a)S.edf.pvc_A=1;{const ch=(G.x&&G.x.ch)||{};if(ch.rv)S.edf.pvc_R=1;if(ch.lv)S.edf.pvc_L=1;if(ch.dp)S.edf.pvc_D=1}
 try{if((G.ev||[]).length&&window.EVD){regEv(G.c,G.ev);S.edf['pvu_'+G.c]=1}}catch(e){console.error('pv ev',e)}
 if(G.vk&&G.v)S.pvK.vs.pw=Math.min(3,Math.floor(G.vk/3));S.pvK.vk=G.vk|0;S.pvK.day=G.day|0;
 wn(S.pvK);
 const st=STA[G.st];let fx='';
 setTimeout(()=>{try{if(!S||!S.pvK)return;
  fx+=st?eff(st.e):'';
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
  if(GOAL[G.goal])log(`🎯 เป้าหมายของโลกนี้: <b>${GOAL[G.goal].n}</b> — ${GOAL[G.goal].d}${G.df&&G.df!=='normal'?` · ความยาก${DIFF[G.df].n}`:''}`,'sum');
  if(G.v&&G.v.n)log(`👹 ในโลกนี้มีคนชื่อ <b>${E(G.v.n)}</b>${G.v.ep?` 「${E(G.v.ep)}」`:''} ที่ชะตาผูกไว้กับคุณ คุณยังไม่รู้ว่าเขาจะเป็นอะไรในชีวิตคุณ`,'sum');
  if(G.r.length)log(`📜 กฎของโลกนี้: ${G.r.map(k=>RUL[k]?RUL[k].ic+' '+RUL[k].n:'').join(' · ')}`,'sum');
  if(S.pvK.g.length)log(`🪦 มีคน ${S.pvK.g.length} คนเคยใช้ชีวิตในโลกนี้มาก่อนคุณ ร่องรอยของพวกเขายังอยู่`,'sum');
  if(G.vk&&G.v&&G.v.n)log(`👹 ${E(G.v.n)} ถูกปราบในโลกนี้มาแล้ว ${fmt(G.vk)} ครั้ง ทุกครั้งเขากลับมาแข็งกว่าเดิม`,'sum');
  if(G.x&&G.x.cap)log(`⏳ ในโลกนี้ไม่มีใครอยู่เกิน ${G.x.cap} ปี`,'sum');
  try{island({ic:'🏯',h:'การสร้างโลก',t:`${G.n} · โดย ${G.un||'นิรนาม'}`,big:1})}catch(e){}
  try{api('pvplay',{c:G.c}).catch(()=>{})}catch(e){}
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
 setTimeout(()=>{try{if(!S||!S.alive||!S.pvK||choice._cur||modalOpen)return;if(villain(K,a))return;if(heavy(K,a))return;if(a<10||Math.random()>.13)return;ghost()}catch(e){console.error('pv ghost',e)}},1600)});
// ✍️ เหตุการณ์ที่ผู้สร้างเขียนเอง (ผ่านการอนุมัติแล้ว) → แปลงเป็นข้อมูล EVD · ผลเลือกจากรายการ (ไม่ให้ใส่ตัวเลขเอง กันโลกปั๊มของ)
const EVX={good:{e:{karma:3,cha:2}},bad:{e:{hp:-12,karma:-2}},risk:{c:[.5,{pw:.06,fame:10},{hp:-20}]},money:{e:{mp:.3}},power:{e:{pw:.06}},karma:{e:{karma:6}},love:{e:{cha:4,karma:2}},wise:{e:{int:4}},fame:{e:{fame:12}}};
function regEv(c,L){const id=i=>'pvu_'+c+'_'+i;if(EVD.get(id(0)))return;
 EVD.pack('pvu_'+c,L.map((q,i)=>({id:id(i),w:'*',need:'pvu_'+c,age:[Math.max(3,q.a|0),120],p:.16,once:1,t:'✍️ '+q.t,x:q.x,
  o:q.o.map(o=>{const m=EVX[o.k]||EVX.good;const lg=o.l?`${o.l}`:`${o.t}`;return m.c?{t:o.t,chance:[m.c[0],m.c[1],m.c[2],'🎲 '+lg+' — โชคเข้าข้าง','🎲 '+lg+' — แต่ไม่เป็นอย่างที่หวัง']}:{t:o.t,e:m.e,log:'✍️ '+lg}})})))}
// เงิน: ยุคปัจจุบัน/นภาเก็บใน S.mw.money
function mny(d){try{const o=typeof S.money==='number'?S:(S.mw&&typeof S.mw.money==='number'?S.mw:null);if(!o)return 0;if(d)o.money=Math.max(0,o.money+d);return o.money}catch(e){return 0}}
// 🌀 จุดหักมุม: ถึงอายุที่ตั้ง ยุคเปลี่ยนกะทันหัน
function twist(K,a){const tw=K.x&&K.x.tw;if(!tw||K.twd||a<tw.a||!ERA[tw.e])return;K.twd=1;if(K.e&&K.e!=='none')delete S.edf['pve_'+K.e];K.e=tw.e;if(tw.e!=='none')S.edf['pve_'+tw.e]=1;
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
function eraYear(K,a){const hard=K.df==='hard'?1.5:1,e=K.e;if(!e||e==='none'||a<6)return;if(ERA[e]&&typeof ERA[e].yr==='function'){ERA[e].yr({K,a,hard,eff,log,mny,fmt,rp});return}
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
 const due=(st,lo,hi)=>V.st===st&&a>=lo&&(a>=hi||Math.random()<.3);
 if(due(0,10,20)){V.st=1;
  choice(`👹 ${K.v.n}`,`${vt(G.VR0[K.v.rel]||G.VR0.stranger,K)}<br>สิ่งที่คุณจำได้จากวันนั้นคือ${G.VI[tr]}`,[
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
 api('pvres',Object.assign({c:K.c},R)).then(j=>{if(j&&j.ok){if(R.won===null)R.won=j.rank>0&&j.rank<=3&&j.cnt>=1;if(R.won)R.ttl=giveTitle(k0,j.P);if(!j.P.mine)wkAdd('fin');if(R.won)wkAdd('won');
  const en=k0.x&&k0.x.en;if(en&&(R.won?en.ok:en.no))try{log(`🏁 ${E(R.won?en.ok:en.no)}`,'myth')}catch(e){}
  endJ={j,K:k0,R};cur=j;endBox()}}).catch(()=>{});
 clearInterval(endIv);let n=0;endIv=setInterval(()=>{try{endBox()}catch(e){}if(++n>100)clearInterval(endIv)},800)});
function endBox(){if(!endJ)return;const e=$i('end');if(!e||!e.offsetParent)return;let b=$i('pvEndBox');if(b&&e.contains(b))return;if(b)b.remove();
 const{j,K,R}=endJ,P=j.P;b=D.createElement('div');b.id='pvEndBox';b.className='pvW';
 const passed=(K.g||[]).filter(g=>R.a>g.a).length;
 b.innerHTML=`<div class="pvEB" style="--pvc:${COLS.includes(P.col)?P.col:COLS[0]}"><small>🏯 จบชีวิตในโลก</small><b>${E(P.n)}</b>
  <div class="pvRk">${j.rank?`อันดับ <em>${j.rank}</em> จาก ${fmt(j.cnt)} คน`:'บันทึกผลแล้ว'}${passed?` · อยู่ได้นานกว่าคนรุ่นก่อน ${passed} คน`:''}</div>
  ${GOAL[K.goal]?`<div class="pvGl">🎯 ${GOAL[K.goal].n}: ${scTxt(K.goal,R)}</div>`:''}${K.v&&K.v.n?`<div class="pvGl">👹 ${E(K.v.n)} — ${{kill:'ถูกคุณปราบ',redeem:'กลับใจเพราะคุณ',rule:'ถูกคุณแทนที่',serve:'คุณรับใช้เขาจนวันสุดท้าย',lose:'ชนะคุณ'}[(K.vs||{}).d]||'ศึกระหว่างคุณสองคนยังไม่จบ'}</div>`:''}
  ${R.ttl?`<div class="pvGl">🏆 ได้ฉายา <b>「${E(R.ttl)}」</b></div>`:''}${(()=>{const en=K.x&&K.x.en;const t=en&&(R.won?en.ok:en.no);return t?`<div class="pvEnd">“${E(t)}”</div>`:''})()}
  ${(()=>{const v=LSg('murim_pvVs',null);if(!v||v.c!==P.c)return'';const win=R.sc>v.sc;return`<div class="pvGl">⚔️ เทียบกับ <b>${E(v.n)}</b>: ${win?'🏆 คุณชนะ':'😤 เขายังนำอยู่'} (${scTxt(P.g,R)} vs ${scTxt(P.g,v)})</div>`})()}
  <div class="pvAct">${!P.mine&&!j.liked?`<button type="button" onclick="_pv.likeEnd(this)">❤️ ถูกใจโลกนี้</button>`:''}<button type="button" class="pvGo" onclick="_pv.again()">🔁 เกิดในโลกนี้อีกรอบ</button><button type="button" onclick="_pv.dare()">⚔️ ท้าเพื่อน</button><button type="button" onclick="_pv.view('${E(P.c)}')">🏆 อันดับ</button></div></div>`;
 e.insertBefore(b,e.firstChild)}
async function likeEnd(btn){if(!endJ)return;try{const j=await api('pvlike',{c:endJ.j.P.c,key:ak()});if(j&&j.ok){btn.textContent='❤️ ถูกใจแล้ว';btn.disabled=true;wkAdd('like')}}catch(e){}}
// ⚔️ ท้าเพื่อน: ลิงก์โลกนี้ + รหัสผลของเรา (rf) → เพื่อนเห็นคำท้าตอนเปิด และเทียบผลตอนจบ
async function dare(){const j=endJ&&endJ.j;if(!j)return;const mine=(j.top||[]).find(x=>x.me);const u=location.origin+'/?pv='+j.P.c+(mine&&mine.rf?'&vs='+mine.rf:'');const R=endJ.R;
 const t=`⚔️ ฉันเล่นโลก「${j.P.n}」ได้ ${scTxt(j.P.g,R)} — เล่นให้ดีกว่านี้ได้ไหม?`;try{if(navigator.share){await navigator.share({title:j.P.n,text:t,url:u});return}}catch(e){if(e&&e.name==='AbortError')return}copy(t+' '+u)}
function again(){if(!endJ)return;cur=endJ.j;play()}

// ---------------------------------------------------------------- เปิดเกม: ลิงก์ ?pv= · ข่าวภพของฉัน
function seenMark(L){const s=LSg('murim_pvSeen',{});L.forEach(P=>{s[P.c]=[P.fin|0,P.lk|0]});LSs('murim_pvSeen',s)}
async function updNews(){const pp=played(),ids=Object.keys(pp).sort((a,b)=>pp[b]-pp[a]).slice(0,20);if(!ids.length)return;let j=null;try{j=await api('pvls',{k:'ids',ids})}catch(e){}if(!j||!j.ok)return;
 const U=j.L.filter(P=>!P.mine&&isUpd(P)),seen=LSg('murim_pvUpSeen',{});const nw=U.filter(P=>seen[P.c]!==P.ver);if(!nw.length)return;nw.forEach(P=>seen[P.c]=P.ver);LSs('murim_pvUpSeen',seen);
 const P=nw[0];try{island({ic:'🆕',h:`โลกที่คุณเคยเล่นอัปเดต${nw.length>1?` (${nw.length} โลก)`:''}`,t:`「${P.n}」${P.upn?' — '+P.upn:''}`,big:1,ms:8000,act:{t:'ดู',f(){view(P.c)}}})}catch(e){}}
async function news(){setTimeout(updNews,4000);const s=LSg('murim_pvSeen',null);if(!s||!Object.keys(s).length)return;let j=null;try{j=await api('pvls',{k:'mine'})}catch(e){}if(!j||!j.ok||!j.L.length)return;
 let df=0,dl=0,top=null;j.L.forEach(P=>{const o=s[P.c]||[0,0];const f=(P.fin|0)-o[0],l=(P.lk|0)-o[1];if(f>0||l>0){df+=Math.max(0,f);dl+=Math.max(0,l);if(!top||f>top.f)top={P,f}}});
 if(!df&&!dl)return;seenMark(j.L);
 try{island({ic:'🏯',h:'โลกของคุณมีคนเล่น',t:`${df?`🏁 เล่นจบเพิ่ม ${df} คน`:''}${df&&dl?' · ':''}${dl?`❤️ +${dl}`:''}${top?` · 「${top.P.n}」`:''}`,big:1,ms:7000,act:{t:'ดู',f(){home('mine')}}})}catch(e){}}
try{const q=new URLSearchParams(location.search),c=(q.get('pv')||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);
 if(c.length===6){const vs=(q.get('vs')||'').replace(/[^a-z0-9]/g,'').slice(0,8);try{q.delete('pv');q.delete('vs');history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash)}catch(e){}setTimeout(()=>view(c,vs),2500)}else setTimeout(news,9000)}catch(e){}

// ---------------------------------------------------------------- ทางเข้า: การ์ดในหน้าเลือกโลก + เมนู
function mount(){try{const P=$i('wPick');if(!P)return;let e=$i('pvEnt');const anchor=$i('uaEnt')||P.querySelector('.wpNote')||P.querySelector('.wpC');if(!anchor)return;
 if(!e){e=D.createElement('div');e.id='pvEnt';e.setAttribute('role','button');e.tabIndex=0;e.onclick=()=>home();e.onkeydown=ev=>{if(ev.key==='Enter')home()};
  e.innerHTML='<div class="pvET"><b>🏯 การสร้างโลก</b><span>ใหม่</span></div><small>ยุทธภพที่ผู้เล่นตั้งแนวเอง · สายพิษ สายมาร รักต้องห้าม · เล่นจบแล้วได้ชื่อจารึกไว้ให้คนต่อไป</small>';anchor.insertAdjacentElement('afterend',e)}
 else if(e.previousElementSibling!==anchor)anchor.insertAdjacentElement('afterend',e)}catch(x){}}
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
.pvW .pvN{display:block;font-size:17px;margin:6px 0 2px;line-height:1.3}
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
window._pv={fil,prof,pick2,rev,fork,xs,evadd,evx,evs,evo,dare,_ghost:ghost,_vil:()=>villain(S.pvK,S.age|0),rnd,tpl,setMode,sp,it,D:{BASE,FOC,STA,ERA,RUL,GOAL},back:()=>draw(),home,view,make,pick,txt,lock,save,copy,share,like,rep,del,play,likeEnd,again};
// โหลดเซฟชีวิตภพกลับมา (ไม่ผ่าน H life) → เติมชื่อตัวละคร + ชุดเหตุการณ์โลกนั้นให้ใหม่
let lastK=null;setInterval(()=>{try{const K=typeof S!=='undefined'&&S&&S.pvK;if(!K||K===lastK)return;lastK=K;wn(K);if(BASE[K.b]&&BASE[K.b].g!=='wuxia')wLoad('evp-pvw').catch(()=>{})}catch(e){}},4000);
try{wLoad('pvw').catch(()=>setTimeout(()=>{try{wLoad('pvw')}catch(e){}},4000))}catch(e){}
})()}catch(e){console.error('pv.js',e)}
try{wReady('pv')}catch(e){}
