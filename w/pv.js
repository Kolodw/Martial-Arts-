// 🏯 pv.js — ภพของผู้เล่น ระยะ 1 (BLOCK 354 · ยุทธภพ/เซียน)
//  ผู้เล่นตั้ง "ภพย่อย" บนโลกเดิม: แนวเน้น (ปลุกชุดเหตุการณ์ w/evp-pv.js) · จุดเริ่ม · กฎพิเศษ · ชื่อ/คำโปรย/สีปก → คนอื่นเปิดเล่นจากหน้ารวมหรือลิงก์ ?pv=รหัส
//  🪦 คนรุ่นก่อน: คนที่เคยเล่นภพเดียวกันจนจบ โผล่เป็นศิลาจารึกระหว่างทาง + แจ้งเมื่ออยู่ได้นานกว่าใคร
//  🏆 จบชีวิต → ส่งผล (api pvres) → อันดับในภพ · ❤️ ถูกใจได้หลังเล่นจบเท่านั้น · 🚩 รายงาน 3 คน = ซ่อน
//  🏮 โควตาตามระดับผู้สนับสนุน (เซิร์ฟเวอร์เช็คเองจาก vip:<id>) — ได้ความอิสระในการสร้างเพิ่ม ไม่ได้รางวัล/คะแนนเพิ่ม
//  ไม่มีเหรียญในระยะ 1 · ไม่แตะเซฟ (ข้อมูลภพอยู่บนเซิร์ฟเวอร์ · ในชีวิตที่เล่นภพ เก็บแค่ S.pvK) · ไม่ห่อฟังก์ชันกลาง
//  LS: murim_pvGo (ภพที่กดเล่น รอเริ่มชีวิต ≤2 นาที) · murim_pvSeen (สถิติภพของฉันที่เห็นล่าสุด) · murim_pvTab
try{(()=>{if(window._pv)return;
const D=document,$i=id=>D.getElementById(id);
const LSg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const X=()=>window._story||{};const eff=o=>{try{return X().eff?X().eff(o):''}catch(e){return''}};
const rp=a=>a[Math.floor(Math.random()*a.length)];
const tier=()=>{try{return Math.max(0,Math.min(3,+window.vipT()||0))}catch(e){return 0}};
const fmt=n=>{try{return Math.round(+n||0).toLocaleString('en-US')}catch(e){return String(n)}};
const ago=t=>{const d=(Date.now()-t)/864e5;return d<1?'วันนี้':d<2?'เมื่อวาน':d<30?Math.floor(d)+' วันก่อน':Math.floor(d/30)+' เดือนก่อน'};

// ---------------------------------------------------------------- ตัวเลือก (ต้องตรงกับ api/online.js)
const BASE={murim:{ic:'⚔️',n:'ยุทธภพ'},xian:{ic:'☁️',n:'โลกเซียน'}};
const FOC={poison:{ic:'☠️',n:'พิษและหมอยา',d:'หมอเฒ่าหลังตลาด งานเลี้ยงที่มีคนวางยา ปรมาจารย์ร้อยอสรพิษ'},
 trade:{ic:'💰',n:'พ่อค้าและคาราวาน',d:'ถุงเงินในตรอก คาราวานข้ามทะเลทราย สมุดหนี้ที่เปลี่ยนชะตาเมือง'},
 love:{ic:'💔',n:'รักต้องห้าม',d:'ศิษย์สำนักศัตรู นัดลับริมลำธาร จดหมายห้าสิบสองฉบับ'},
 demon:{ic:'😈',n:'พรรคมาร',d:'ทูตหน้ากากเงิน พิธีใต้ภูเขาโลหิต สำนักธรรมะมาไล่ล่า'},
 blade:{ic:'🗡️',n:'ดาบและการประลอง',d:'ดาบสนิมในบ่อน้ำ ศึกล้างแค้นร้อยปี ธงนิ้วแห้งริมท่าเรือ'},
 sect:{ic:'🏯',n:'การเมืองสำนัก',d:'ผู้อาวุโสชิงตัว เจ้าสำนักถูกวางยา สภาเจ็ดสำนัก'}};
const STA={orphan:{ic:'🏚️',n:'เด็กวัด',d:'ถูกฝากไว้กับหลวงพ่อข้างวัดตั้งแต่ยังเล็ก พร้อมกล่องไม้ที่ห้ามเปิด',t:0,e:{karma:3}},
 inn:{ic:'🏮',n:'เด็กโรงเตี๊ยม',d:'โตมากับเสียงจอกเหล้าและข่าวลือของนักเดินทาง',t:0,e:{mp:.4,cha:2}},
 disc:{ic:'🗡️',n:'ศิษย์สำนักเล็ก',d:'ถูกส่งไปฝากตัวกับสำนักที่มีศิษย์แค่เจ็ดคนกับหลังคารั่วหนึ่งหลัง',t:0,e:{pw:.05,fame:2}},
 demon:{ic:'🌑',n:'เด็กในพรรคมาร',d:'ถูกพาเข้าพรรคมารตั้งแต่จำความไม่ได้ บทเรียนแรกคือนกปีกหัก',t:1,e:{pw:.08,karma:-8}},
 noble:{ic:'📜',n:'ตระกูลถูกใส่ร้าย',d:'ปู่เคยรับราชการ จนถูกใส่ร้ายว่าเป็นกบฏ เหลือแค่ห้องหนังสือ',t:1,e:{int:4,fame:3}},
 hunter:{ic:'⛰️',n:'เด็กเชิงเขา',d:'โตมากับพรานเฒ่า รอยเท้าสัตว์ และตาสีทองในป่าลึก',t:1,e:{hp:15}}};
const RUL={hunted:{ic:'🩸',n:'ถูกตามล่า',d:'นักล่าค่าหัวตามมาทุกไม่กี่ปี ไม่รู้ว่าใครตั้งค่าหัว'},
 frail:{ic:'🥀',n:'ร่างอ่อนแอ',d:'พลังชีวิตสูงสุดเหลือ 75%'},
 poor:{ic:'🪙',n:'จนตลอดกาล',d:'เงินเกิน 3,000 เมื่อไร ปีนั้นจะมีเหตุให้เสียไปเกือบครึ่ง'},
 genius:{ic:'🧠',n:'อัจฉริยะขี้โรค',d:'ปัญญา +8 แต่พลังชีวิตสูงสุดเหลือ 85%'},
 hot:{ic:'🔥',n:'เลือดร้อน',d:'มีเรื่องชกต่อยบ่อย ชื่อเสียงเริ่มต้น +3'},
 curse:{ic:'🌕',n:'คำสาปจันทร์เลือด',d:'คืนจันทร์แดงเส้นลมปราณเดือด ฆ่าหรือเลี้ยงคุณก็ได้',rare:1},
 memory:{ic:'🔁',n:'จำชาติก่อนได้',d:'ฝันถึงชาติก่อน ปัญญา +6 ตั้งแต่เกิด',rare:1}};
const COLS=['#c8553d','#d4a017','#3f8f6b','#3b6ea8','#7a4fb3','#a83b6e','#5a5a5a','#1f7a8c'];
const LIM=[{sl:1,f:1,r:1,c:4},{sl:3,f:2,r:2,c:8},{sl:5,f:3,r:3,c:8},{sl:10,f:3,r:3,c:8}];
const TN=['ฟรี','🏮 ผู้สนับสนุน','🏯 ผู้สนับสนุนพิเศษ','👑 ผู้ก่อตั้ง'];

// ---------------------------------------------------------------- หน้าตา
function chips(P,full){const f=(P.f||[]).map(k=>FOC[k]?`<span class="pvCh">${FOC[k].ic} ${FOC[k].n}</span>`:'').join('');
 const r=(P.r||[]).map(k=>RUL[k]?`<span class="pvCh pvR">${RUL[k].ic}${full?' '+RUL[k].n:''}</span>`:'').join('');return f+r}
function cover(P,big){const b=BASE[P.b]||BASE.murim,s=STA[P.st];
 return`<div class="pvCv${big?' pvBig':''}${P.tr>=1?' pvF'+Math.min(3,P.tr):''}" style="--pvc:${COLS.includes(P.col)?P.col:COLS[0]}">
  <div class="pvCvT"><span class="pvB">${b.ic} ${b.n}</span>${P.tr>=3?'<span class="pvFd">👑</span>':''}</div>
  <b class="pvN">${E(P.n||'ภพไร้นาม')}</b>${P.d?`<i class="pvD">${E(P.d)}</i>`:''}
  <div class="pvChs">${chips(P,big)}</div>
  ${big&&s?`<div class="pvSt">${s.ic} ชะตาเริ่มต้น<b>${s.n}</b></div>`:''}${big&&P.bg?`<div class="pvBg">“${E(P.bg)}”</div>`:''}
  <div class="pvMeta"><span>โดย ${P.tr>=1?'🏮 ':''}${E(P.un||'นิรนาม')}</span><span>▶ ${fmt(P.pl)} · 🏁 ${fmt(P.fin)} · ❤️ ${fmt(P.lk)}</span></div></div>`}
function shell(inner){modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="pvW">${inner}</div>`)}
const busyT=t=>`<div class="pvEmpty">${t}</div>`;

// ---------------------------------------------------------------- หน้ารวม
let tab=LSg('murim_pvTab','hot');
async function home(t){tab=t||tab;LSs('murim_pvTab',tab);
 const tb=k=>`<button type="button" class="pvTab${tab===k?' on':''}" onclick="_pv.home('${k}')">${{hot:'🔥 มาแรง',new:'🆕 ใหม่',mine:'📜 ของฉัน'}[k]}</button>`;
 shell(`<h3>🏯 ภพของผู้เล่น</h3><p class="pvSub">ยุทธภพหรือโลกเซียนที่ผู้เล่นตั้งแนวเอง เล่นจนจบแล้วจะได้อันดับในภพนั้น และอาจกลายเป็น "คนรุ่นก่อน" ให้คนเล่นทีหลังเจอ</p>
  <div class="pvTabs">${tb('hot')}${tb('new')}${tb('mine')}<button type="button" class="pvNew" onclick="_pv.make()">➕ สร้างภพ</button></div><div id="pvList">${busyT('กำลังเปิดม้วนคัมภีร์…')}</div>`);
 let j=null;try{j=await api('pvls',{k:tab})}catch(e){}
 const L=$i('pvList');if(!L)return;
 if(!j||!j.ok){L.innerHTML=busyT('ต่อเซิร์ฟเวอร์ไม่ได้ ลองใหม่อีกครั้ง');return}
 if(!j.L.length){L.innerHTML=busyT(tab==='mine'?'ยังไม่มีภพของคุณ<br><button type="button" class="pvGo" onclick="_pv.make()">➕ สร้างภพแรก</button>':'ยังไม่มีภพในหน้านี้<br>ภพแรกของเว็บอาจเป็นของคุณ<br><button type="button" class="pvGo" onclick="_pv.make()">➕ สร้างภพ</button>');return}
 if(tab==='mine')seenMark(j.L);
 L.innerHTML=j.L.map(P=>`<div class="pvItem" onclick="_pv.view('${E(P.c)}')">${cover(P)}${P.h?'<div class="pvHid">🚩 ถูกรายงานจนซ่อนจากหน้ารวม (เปิดผ่านลิงก์ได้เฉพาะคุณ)</div>':''}</div>`).join('')}

// ---------------------------------------------------------------- หน้าภพ
let cur=null;
async function view(c){shell(busyT('กำลังเปิดภพ…'));let j=null;try{j=await api('pvget',{c})}catch(e){}
 if(!j||!j.ok){shell(`<h3>🏯 ภพของผู้เล่น</h3>${busyT(j&&j.hid?'ภพนี้ถูกซ่อนเพราะมีคนรายงาน':'ไม่พบภพนี้ อาจถูกลบหรือหมดอายุแล้ว')}<button type="button" class="pvGo" onclick="_pv.home()">กลับหน้ารวม</button>`);return}
 cur=j;const P=j.P;
 const top=j.top.length?`<ol class="pvTop">${j.top.slice(0,10).map(x=>`<li class="${x.me?'me':''}"><b>${E(x.n)}</b>${x.ep?` <small>${E(x.ep)}</small>`:''}<span>${fmt(x.a)} ปี · ${fmt(x.sc)} แต้ม</span>${x.c?`<em>${E(x.c)}</em>`:''}</li>`).join('')}</ol>`:'<p class="pvSub">ยังไม่มีใครเล่นจบ คนแรกจะได้ชื่ออยู่บนสุด และกลายเป็นศิลาจารึกให้คนต่อๆ ไปเจอ</p>';
 const rules=(P.r||[]).map(k=>RUL[k]?`<li>${RUL[k].ic} <b>${RUL[k].n}</b> — ${RUL[k].d}</li>`:'').join('');
 const foc=(P.f||[]).map(k=>FOC[k]?`<li>${FOC[k].ic} <b>${FOC[k].n}</b> — ${FOC[k].d}</li>`:'').join('');
 shell(`<button type="button" class="pvBack" onclick="_pv.home()">‹ หน้ารวม</button>${cover(P,1)}
  <ul class="pvRl">${foc}${rules}</ul>
  <div class="pvAct"><button type="button" class="pvGo" onclick="_pv.play()">▶ เกิดในภพนี้</button><button type="button" onclick="_pv.share()">🔗 แชร์ลิงก์</button></div>
  <h4>🏆 คนที่ไปได้ไกลที่สุด <small>(${fmt(j.cnt)} คนเล่นจบ)</small></h4>${top}
  <div class="pvFoot">${P.mine?`<button type="button" onclick="_pv.make('${E(P.c)}')">✏️ แก้ไข</button><button type="button" onclick="_pv.del()">🗑️ ลบภพ</button>`:`${j.done&&!j.liked?`<button type="button" onclick="_pv.like()">❤️ ถูกใจภพนี้</button>`:j.liked?'<span>❤️ คุณถูกใจแล้ว</span>':'<span class="pvSub">เล่นจบแล้วกดถูกใจได้</span>'}<button type="button" class="pvRep" onclick="_pv.rep()">🚩 รายงาน</button>`}</div>`)}

// ---------------------------------------------------------------- สร้าง/แก้ไข
let F=null;
function make(c){const t=tier(),L0=LIM[t];
 if(c&&cur&&cur.P&&cur.P.c===c){const P=cur.P;F={c,n:P.n,d:P.d,b:P.b,f:P.f.slice(),r:P.r.slice(),st:P.st,bg:P.bg,col:P.col}}
 else F={c:'',n:'',d:'',b:'murim',f:[],r:[],st:'orphan',bg:'',col:COLS[0]};
 draw()}
function lockMsg(need){return`<span class="pvLk" role="button" tabindex="0" onclick="event.stopPropagation();_pv.lock(${need})">🔒 ${TN[need]}</span>`}
function draw(){const t=tier(),L0=LIM[t];
 const prev={...F,un:(LSg('murim_pname','')||'คุณ'),tr:t,pl:0,fin:0,lk:0,n:F.n||'ชื่อภพของคุณ'};
 const opt=(grp,k,o,on,lock,extra)=>`<button type="button" class="pvOp${on?' on':''}${lock?' lk':''}" onclick="_pv.pick('${grp}','${k}')"><b>${o.ic} ${o.n}</b><small>${o.d||''}</small>${lock?lockMsg(lock):''}${extra||''}</button>`;
 const focs=Object.entries(FOC).map(([k,o])=>opt('f',k,o,F.f.includes(k),0)).join('');
 const stas=Object.entries(STA).map(([k,o])=>opt('st',k,o,F.st===k,o.t>t?o.t:0)).join('');
 const ruls=Object.entries(RUL).map(([k,o])=>opt('r',k,o,F.r.includes(k),o.rare&&t<3?3:0)).join('');
 const cols=COLS.map((c,i)=>`<button type="button" class="pvCol${F.col===c?' on':''}" style="background:${c}" aria-label="สี ${i+1}" onclick="_pv.pick('col','${c}')">${i>=L0.c?'🔒':''}</button>`).join('');
 shell(`<button type="button" class="pvBack" onclick="_pv.home()">‹ หน้ารวม</button><h3>${F.c?'✏️ แก้ไขภพ':'➕ สร้างภพ'}</h3>
  <p class="pvSub">ระดับของคุณ: <b>${TN[t]}</b> · ภพพร้อมกัน ${L0.sl} · แนวเน้น ${L0.f} · กฎ ${L0.r}${t<3?` · <a href="#" onclick="event.preventDefault();_pv.lock(${t+1})">ดูสิทธิ์ระดับถัดไป</a>`:''}</p>
  <div class="pvPrev">${cover(prev,1)}</div>
  <h4>1. โลกฐาน</h4><div class="pvOps pv2">${Object.entries(BASE).map(([k,o])=>opt('b',k,{ic:o.ic,n:o.n,d:k==='murim'?'สำนัก กระบี่ ยุทธภพ':'บำเพ็ญเพียร ทะลวงขั้น สวรรค์'},F.b===k,0)).join('')}</div>
  <h4>2. แนวเน้น <small>${F.f.length}/${L0.f}</small></h4><p class="pvSub">เหตุการณ์ชุดเฉพาะของแนวนี้จะออกตลอดชีวิต มีเส้นเรื่องหลายตอน</p><div class="pvOps">${focs}</div>
  <h4>3. ชะตาเริ่มต้น</h4><div class="pvOps">${stas}</div>
  <h4>4. กฎพิเศษ <small>${F.r.length}/${L0.r}</small></h4><div class="pvOps">${ruls}</div>
  <h4>5. ชื่อและปก</h4>
  <label class="pvLb">ชื่อภพ<input id="pvNm" maxlength="24" placeholder="ยุทธภพที่ทุกจอกเหล้ามีพิษ" value="${E(F.n)}" oninput="_pv.txt('n',this.value)"></label>
  <label class="pvLb">คำโปรย<input id="pvDs" maxlength="70" placeholder="ไว้ใจได้แค่หมอเฒ่าตาบอดหลังตลาด" value="${E(F.d)}" oninput="_pv.txt('d',this.value)"></label>
  <label class="pvLb${t<2?' lk':''}">ภูมิหลังตัวละคร (ขึ้นตอนเริ่มชีวิต)${t<2?lockMsg(2):`<input id="pvBg" maxlength="80" placeholder="เกิดในคืนที่จันทร์แดงทั้งดวง" value="${E(F.bg)}" oninput="_pv.txt('bg',this.value)">`}</label>
  <div class="pvCols">${cols}</div>
  <div id="pvErr" class="pvErr"></div>
  <div class="pvAct"><button type="button" class="pvGo" onclick="_pv.save()">${F.c?'💾 บันทึก':'🏯 เปิดภพ'}</button></div>`)}
function pick(g,k){const t=tier(),L0=LIM[t];
 if(g==='b')F.b=k;
 else if(g==='st'){if((STA[k]||{}).t>t)return lock(STA[k].t);F.st=k}
 else if(g==='col'){if(COLS.indexOf(k)>=L0.c)return lock(1);F.col=k}
 else{const A=F[g],M=g==='f'?L0.f:L0.r,o=(g==='f'?FOC:RUL)[k];if(!o)return;if(o.rare&&t<3)return lock(3);
  const i=A.indexOf(k);if(i>=0)A.splice(i,1);else{if(A.length>=M){if(M===1){A.length=0}else{toast(`เลือกได้ ${M} อย่าง${t<3?' · ระดับถัดไปเลือกได้มากขึ้น':''}`);return}}A.push(k)}}
 const sy=(D.querySelector('#modal')||{}).scrollTop;draw();try{const m=D.querySelector('#modal');if(m&&sy)m.scrollTop=sy}catch(e){}}
function txt(k,v){F[k]=v;const p=D.querySelector('.pvPrev');if(p){const t=tier();p.innerHTML=cover({...F,un:(LSg('murim_pname','')||'คุณ'),tr:t,pl:0,fin:0,lk:0,n:F.n||'ชื่อภพของคุณ'},1)}}
function lock(n){modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="pvW"><h3>🔒 สิทธิ์สร้างภพของ${TN[n]}</h3>
  <ul class="pvRl">${[1,2,3].map(i=>`<li${i===n?' class="on"':''}><b>${TN[i]}</b> — ภพพร้อมกัน ${LIM[i].sl} · แนวเน้น ${LIM[i].f} · กฎ ${LIM[i].r}${i>=1?' · จุดเริ่มทุกแบบ · สีปกครบ':''}${i>=2?' · เขียนภูมิหลังเอง':''}${i>=3?' · กฎหายาก · 👑 บนปก':''}</li>`).join('')}</ul>
  <p class="pvSub">ได้แค่ความอิสระในการสร้าง คนเล่นทุกภพได้รางวัลและคะแนนเท่ากันหมด</p>
  <div class="pvAct"><button type="button" class="pvGo" onclick="closeM();try{vipMenu()}catch(e){}">🏮 ดูผู้สนับสนุน</button>${F?'<button type="button" onclick="_pv.back()">กลับไปสร้าง</button>':''}</div></div>`)}
async function save(){const er=$i('pvErr');const set=t=>{if(er)er.textContent=t};
 if((F.n||'').trim().length<2)return set('ตั้งชื่อภพอย่างน้อย 2 ตัวอักษร');if(!F.f.length)return set('เลือกแนวเน้นอย่างน้อย 1 แนว');
 set('กำลังเปิดภพ…');let j=null;try{j=await api('pvnew',{c:F.c,n:F.n.trim(),d:(F.d||'').trim(),b:F.b,f:F.f,r:F.r,st:F.st,bg:(F.bg||'').trim(),col:F.col,un:LSg('murim_pname','')||''})}catch(e){}
 if(!j||!j.ok){return set(j&&j.err==='slot'?`ภพของคุณเต็มโควตาแล้ว (${j.sl} ภพ) ลบภพเก่าในแท็บ "ของฉัน" ก่อน`:j&&j.err==='name'?'ชื่อนี้ใช้ไม่ได้ ลองชื่ออื่น':j&&j.rate?'ช้าลงหน่อย รอสักครู่แล้วกดอีกครั้ง':'บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง')}
 const link=location.origin+'/?pv='+j.c;
 shell(`<h3>🏯 ภพเปิดแล้ว</h3>${cover(Object.assign({},j.P,{tr:j.P.tr}),1)}
  <p class="pvSub">ส่งลิงก์ให้เพื่อน หรือรอให้คนเจอในหน้ารวม เมื่อมีคนเล่นจบ คุณจะเห็นตัวเลขขึ้นตอนเปิดเกมครั้งถัดไป</p>
  <div class="pvLink"><input readonly value="${E(link)}" onclick="this.select()"><button type="button" onclick="_pv.copy('${E(link)}')">คัดลอก</button></div>
  <div class="pvAct"><button type="button" class="pvGo" onclick="_pv.view('${E(j.c)}')">ดูหน้าภพ</button><button type="button" onclick="_pv.home('mine')">ภพของฉัน</button></div>`)}
function copy(t){try{navigator.clipboard.writeText(t).then(()=>toast('คัดลอกลิงก์แล้ว'),()=>toast(t))}catch(e){toast(t)}}
async function share(){if(!cur)return;const P=cur.P,u=location.origin+'/?pv='+P.c,t=`🏯 ${P.n} — ภพของผู้เล่นใน 1 ใน นวนิยาย${P.d?' · '+P.d:''}`;
 try{if(navigator.share){await navigator.share({title:P.n,text:t,url:u});return}}catch(e){if(e&&e.name==='AbortError')return}copy(u)}
async function like(){if(!cur)return;try{const j=await api('pvlike',{c:cur.P.c});if(j&&j.ok){toast('❤️ ถูกใจแล้ว');view(cur.P.c)}else toast(j&&j.need?'เล่นภพนี้จนจบก่อนถึงจะกดถูกใจได้':'ไม่สำเร็จ')}catch(e){toast('ไม่สำเร็จ')}}
async function rep(){if(!cur)return;if(!confirm('รายงานภพนี้ว่าไม่เหมาะสม?\n(มีคนรายงานครบ 3 คน ภพจะถูกซ่อนจากหน้ารวม)'))return;try{await api('pvrep',{c:cur.P.c});toast('🚩 รับรายงานแล้ว ขอบคุณ')}catch(e){toast('ไม่สำเร็จ')}}
async function del(){if(!cur)return;if(!confirm(`ลบภพ「${cur.P.n}」? อันดับและสถิติทั้งหมดจะหายไป`))return;try{const j=await api('pvdel',{c:cur.P.c});if(j&&j.ok){toast('ลบแล้ว');home('mine')}else toast('ลบไม่สำเร็จ')}catch(e){toast('ลบไม่สำเร็จ')}}

// ---------------------------------------------------------------- เล่น
function play(){if(!cur)return;const P=cur.P;
 const g=(cur.top||[]).filter(x=>!x.me).slice(0,8).map(x=>({n:x.n,a:x.a,ep:x.ep,c:x.c}));
 LSs('murim_pvGo',{at:Date.now(),c:P.c,n:P.n,b:P.b,f:P.f,r:P.r,st:P.st,bg:P.bg,un:P.un,col:P.col,g,mine:P.mine?1:0});
 try{closeM()}catch(e){}
 // ชีวิตที่ค้างอยู่ไม่หาย: ชีวิตใหม่ลงช่องเซฟว่าง (freeSlot) เหมือนกดเกิดใหม่ตามปกติ
 setTimeout(()=>{try{if(typeof CFG!=='undefined'){window._pvChm=CFG.chm;CFG.chm=0}wpSel(P.b==='xian'?'xian':'murim');qStart()}catch(e){console.error('pv play',e);toast('เริ่มชีวิตไม่สำเร็จ ลองใหม่อีกครั้ง')}},120)}
// เริ่มชีวิต: ใส่จุดเริ่ม กฎ ธงเหตุการณ์ (ชีวิตปกติไม่โดนอะไรเลย)
H.on('life','pv',s=>{const G=LSg('murim_pvGo',null);try{if(window._pvChm!=null&&typeof CFG!=='undefined'){CFG.chm=window._pvChm;window._pvChm=null}}catch(e){}
 if(!G)return;LSs('murim_pvGo',null);if(Date.now()-G.at>120000||!S)return;
 S.pvK={c:G.c,n:G.n,b:G.b,f:G.f,r:G.r,st:G.st,un:G.un,g:G.g||[],gm:{},gp:{},mine:G.mine};
 S.edf=S.edf||{};(G.f||[]).forEach(k=>S.edf['pv_'+k]=1);(G.r||[]).forEach(k=>S.edf['pvr_'+k]=1);S.edf['pvs_'+G.st]=1;
 const st=STA[G.st];let fx='';
 setTimeout(()=>{try{if(!S||!S.pvK)return;
  fx+=st?eff(st.e):'';
  if(G.r.includes('frail'))S.maxHp=Math.max(30,Math.round(S.maxHp*.75));
  if(G.r.includes('genius')){S.maxHp=Math.max(30,Math.round(S.maxHp*.85));fx+=eff({int:8})}
  if(G.r.includes('hot'))fx+=eff({fame:3});
  if(G.r.includes('memory'))fx+=eff({int:6});
  S.hp=Math.min(S.hp,S.maxHp);
  log(`🏯 <b>ภพ「${E(G.n)}」</b> · ภพของ ${E(G.un||'นิรนาม')} — ${(G.f||[]).map(k=>FOC[k]?FOC[k].ic+' '+FOC[k].n:'').join(' · ')}`,'myth');
  log(`${st?st.ic:''} ชะตาในภพนี้: <b>${st?st.n:''}</b> — ${st?st.d:''}${G.bg?`<br>✍️ ${E(G.bg)}`:''}${fx}`,'epic');
  if(G.r.length)log(`📜 กฎของภพนี้: ${G.r.map(k=>RUL[k]?RUL[k].ic+' '+RUL[k].n:'').join(' · ')}`,'sum');
  if(S.pvK.g.length)log(`🪦 มีคน ${S.pvK.g.length} คนเคยใช้ชีวิตในภพนี้มาก่อนคุณ ร่องรอยของพวกเขายังอยู่`,'sum');
  try{island({ic:'🏯',h:'ภพของผู้เล่น',t:`${G.n} · โดย ${G.un||'นิรนาม'}`,big:1})}catch(e){}
  try{api('pvplay',{c:G.c}).catch(()=>{})}catch(e){}
  try{render()}catch(e){}}catch(e){console.error('pv life',e)}},400)});
// ทุกปี: กฎรายปี + คนรุ่นก่อน
H.on('year','pv',()=>{const K=S&&S.pvK;if(!K||!S.alive)return;const a=S.age|0;
 try{if(K.r.includes('poor')){const m=typeof S.money==='number'?S.money:0;if(m>3000&&(K.pp==null||a-K.pp>=2)){K.pp=a;const d=Math.round(m*.45);S.money-=d;log(`🪙 ${rp(['บ้านไฟไหม้ทั้งที่ไม่มีใครจุดไฟ','ญาติห่างๆ โผล่มายืมเงินแล้วหายไป','คนส่งของหอบเงินหนีกลางทาง','เจ้าหน้าที่มาเก็บภาษีย้อนหลังที่ไม่มีใครเคยได้ยิน'])} <small style="opacity:.8">(💰 -${fmt(d)} · กฎ: จนตลอดกาล)</small>`,'sum')}}}catch(e){}
 // แซงอายุคนรุ่นก่อน
 try{for(const g of K.g){if(!K.gp[g.n]&&a>g.a&&g.a>=5){K.gp[g.n]=1;log(`🏆 คุณมีชีวิตยืนยาวกว่า <b>${E(g.n)}</b>${g.ep?` 「${E(g.ep)}」`:''} แล้ว (เขาอยู่ได้ ${fmt(g.a)} ปี)`,'sum');break}}}catch(e){}
 // ศิลาจารึกของคนรุ่นก่อน (ปีละไม่เกิน 1 · ไม่ทับเหตุการณ์อื่น)
 setTimeout(()=>{try{if(!S||!S.alive||!S.pvK||choice._cur||modalOpen)return;if(a<10||Math.random()>.13)return;ghost()}catch(e){console.error('pv ghost',e)}},1600)});
function ghost(){const K=S&&S.pvK;if(!K)return;const a=S.age|0;{const left=K.g.filter(g=>!K.gm[g.n]);if(!left.length)return;
  const g=rp(left);K.gm[g.n]=1;const older=a<g.a;
  choice(`🪦 ศิลาจารึกของ ${g.n}`,`ข้างทางมีศิลาก้อนหนึ่งจมดินอยู่ครึ่งหนึ่ง สลักชื่อ “${E(g.n)}”${g.ep?` ฉายา「${E(g.ep)}」`:''} อยู่ในภพนี้ได้ ${fmt(g.a)} ปี${g.c?` · ${E(g.c)}`:''}<br>${older?'คนรุ่นก่อนที่ไปได้ไกลกว่าคุณตอนนี้':'คุณผ่านอายุของเขามาแล้ว'} ใต้ศิลามีกล่องไม้ผุๆ ฝังอยู่`,[
   {t:'🙇 คำนับแล้วจุดธูปให้',s:'ให้เกียรติคนรุ่นก่อน',f(){log(`🙇 คุณจุดธูปให้ ${E(g.n)} ควันลอยตรงขึ้นฟ้าโดยไม่มีลมพัด${eff({karma:3,hp:5})}`,'sum')}},
   {t:'📖 เปิดกล่องอ่านบันทึกที่เขาทิ้งไว้',s:'เรียนจากความผิดพลาดของเขา',f(){log(`📖 บันทึกของ ${E(g.n)} เขียนถึงวันสุดท้ายของเขา${g.c?` (${E(g.c)})`:''} คุณจำไว้ทุกบรรทัด${eff({int:3})}`,'sum')}},
   {t:'⛏️ ขุดหาของที่ฝังไว้ด้วย',s:'ไม่ให้เกียรติคนตาย',f(){const ok=Math.random()<.5;log(ok?`⛏️ ใต้กล่องมีถุงเงินกับยาเม็ดเก่าที่ยังใช้ได้${eff({mp:.3,pw:.02,karma:-4})}`:`⛏️ ขุดลงไปเจอแต่กระดูก คืนนั้นคุณฝันถึงคนชื่อ ${E(g.n)} ยืนมองอยู่ปลายเตียง${eff({karma:-5,hp:-8})}`,ok?'sum':'')}}])}}

// ---------------------------------------------------------------- จบชีวิต → อันดับ
let endJ=null,endIv=0;
function me(){let sc=0,ep='';try{sc=typeof lifeScore==='function'?+lifeScore()||0:0}catch(e){}try{ep=typeof epithet==='function'?String(epithet()||'').replace(/<[^>]+>/g,''):''}catch(e){}
 return{n:String(S.name||'นิรนาม').slice(0,24),a:S.age|0,ep:ep.slice(0,30),sc:Math.round(sc),cz:String(S.deathCause||'').replace(/<[^>]+>/g,'').slice(0,60)}}
H.on('death','pv',()=>{const K=S&&S.pvK;if(!K)return;endJ=null;const R=me();const k0=K;
 api('pvres',Object.assign({c:K.c},R)).then(j=>{if(j&&j.ok){endJ={j,K:k0,R};cur=j;endBox()}}).catch(()=>{});
 clearInterval(endIv);let n=0;endIv=setInterval(()=>{try{endBox()}catch(e){}if(++n>100)clearInterval(endIv)},800)});
function endBox(){if(!endJ)return;const e=$i('end');if(!e||!e.offsetParent)return;let b=$i('pvEndBox');if(b&&e.contains(b))return;if(b)b.remove();
 const{j,K,R}=endJ,P=j.P;b=D.createElement('div');b.id='pvEndBox';b.className='pvW';
 const passed=(K.g||[]).filter(g=>R.a>g.a).length;
 b.innerHTML=`<div class="pvEB" style="--pvc:${COLS.includes(P.col)?P.col:COLS[0]}"><small>🏯 จบชีวิตในภพ</small><b>${E(P.n)}</b>
  <div class="pvRk">${j.rank?`อันดับ <em>${j.rank}</em> จาก ${fmt(j.cnt)} คน`:'บันทึกผลแล้ว'}${passed?` · อยู่ได้นานกว่าคนรุ่นก่อน ${passed} คน`:''}</div>
  <div class="pvAct">${!P.mine&&!j.liked?`<button type="button" onclick="_pv.likeEnd(this)">❤️ ถูกใจภพนี้</button>`:''}<button type="button" class="pvGo" onclick="_pv.again()">🔁 เกิดในภพนี้อีกรอบ</button><button type="button" onclick="_pv.view('${E(P.c)}')">🏆 อันดับ</button></div></div>`;
 e.insertBefore(b,e.firstChild)}
async function likeEnd(btn){if(!endJ)return;try{const j=await api('pvlike',{c:endJ.j.P.c});if(j&&j.ok){btn.textContent='❤️ ถูกใจแล้ว';btn.disabled=true}}catch(e){}}
function again(){if(!endJ)return;cur=endJ.j;play()}

// ---------------------------------------------------------------- เปิดเกม: ลิงก์ ?pv= · ข่าวภพของฉัน
function seenMark(L){const s=LSg('murim_pvSeen',{});L.forEach(P=>{s[P.c]=[P.fin|0,P.lk|0]});LSs('murim_pvSeen',s)}
async function news(){const s=LSg('murim_pvSeen',null);if(!s||!Object.keys(s).length)return;let j=null;try{j=await api('pvls',{k:'mine'})}catch(e){}if(!j||!j.ok||!j.L.length)return;
 let df=0,dl=0,top=null;j.L.forEach(P=>{const o=s[P.c]||[0,0];const f=(P.fin|0)-o[0],l=(P.lk|0)-o[1];if(f>0||l>0){df+=Math.max(0,f);dl+=Math.max(0,l);if(!top||f>top.f)top={P,f}}});
 if(!df&&!dl)return;seenMark(j.L);
 try{island({ic:'🏯',h:'ภพของคุณมีคนเล่น',t:`${df?`🏁 เล่นจบเพิ่ม ${df} คน`:''}${df&&dl?' · ':''}${dl?`❤️ +${dl}`:''}${top?` · 「${top.P.n}」`:''}`,big:1,ms:7000,act:{t:'ดู',f(){home('mine')}}})}catch(e){}}
try{const q=new URLSearchParams(location.search),c=(q.get('pv')||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);
 if(c.length===6){try{q.delete('pv');history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash)}catch(e){}setTimeout(()=>view(c),2500)}else setTimeout(news,9000)}catch(e){}

// ---------------------------------------------------------------- ทางเข้า: การ์ดในหน้าเลือกโลก + เมนู
function mount(){try{const P=$i('wPick');if(!P)return;let e=$i('pvEnt');const anchor=$i('uaEnt')||P.querySelector('.wpNote')||P.querySelector('.wpC');if(!anchor)return;
 if(!e){e=D.createElement('div');e.id='pvEnt';e.setAttribute('role','button');e.tabIndex=0;e.onclick=()=>home();e.onkeydown=ev=>{if(ev.key==='Enter')home()};
  e.innerHTML='<div class="pvET"><b>🏯 ภพของผู้เล่น</b><span>ใหม่</span></div><small>ยุทธภพที่ผู้เล่นตั้งแนวเอง · สายพิษ สายมาร รักต้องห้าม · เล่นจบแล้วได้ชื่อจารึกไว้ให้คนต่อไป</small>';anchor.insertAdjacentElement('afterend',e)}
 else if(e.previousElementSibling!==anchor)anchor.insertAdjacentElement('afterend',e)}catch(x){}}
setInterval(mount,1500);mount();
H.on('menu','pv',m=>{try{const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('.pvM'))return;const b=D.createElement('button');b.className='opt pvM';b.innerHTML='🏯 ภพของผู้เล่น<small>เล่นภพที่ผู้เล่นสร้าง หรือสร้างเอง</small>';b.onclick=()=>{closeM();setTimeout(()=>home(),80)};g.appendChild(b)}catch(e){}});

const st=D.createElement('style');st.id='pvCss';st.textContent=`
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
#pvEndBox{margin:0 0 12px}
#pvEndBox .pvEB{padding:12px 14px;border-radius:14px;background:linear-gradient(160deg,color-mix(in srgb,var(--pvc) 50%,#120c10),#120c10 90%);border:1px solid color-mix(in srgb,var(--pvc) 60%,transparent)}
#pvEndBox .pvEB small{display:block;opacity:.75;font-size:11.5px}#pvEndBox .pvEB>b{display:block;font-size:17px;margin:2px 0}
#pvEndBox .pvRk{font-size:13px}#pvEndBox .pvRk em{font-style:normal;font-size:18px;font-weight:800;color:#f2c46d}
#pvEndBox .pvAct{margin:10px 0 0}
`;D.head.appendChild(st);
window._pv={_ghost:ghost,back:()=>draw(),home,view,make,pick,txt,lock,save,copy,share,like,rep,del,play,likeEnd,again};
})()}catch(e){console.error('pv.js',e)}
try{wReady('pv')}catch(e){}
