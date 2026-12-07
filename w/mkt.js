// ============================================================
// /w/mkt.js 🏮 ตลาดยุทธภพ — ซื้อขายระหว่างผู้เล่น (เซิร์ฟเวอร์เก็บของทั้งหมด · api mk*)
//  เหรียญ "ตำลึงวิญญาณ" ได้จากการจบชีวิตเท่านั้น (วันละ 4 ชีวิต) · ไม่มีขายด้วยเงินจริง · หักค่าธรรมเนียม 10% ทุกการขาย
//  ⚔️ ของตกทอด (อาวุธ/ตำรา/คัมภีร์ท่า) — ได้ตอนจบชีวิตอายุ 16+ · ติดตัวชาติหน้า ตื่นพลังตอนอายุ 18 · ใครใช้ก็เพิ่มประวัติ 1 บรรทัด
//  📜 เบาะแส — ใช้แล้วชาติหน้ามีเหตุการณ์พิเศษแน่นอน 1 ครั้ง · 🏷️ ฉายา — ของตกแต่ง (แชมป์ทัวร์เมื่อวาน/สุ่มหายาก)
//  👻 วิญญาณรับจ้าง — ลงทะเบียนตัวละครที่จบชีวิตล่าสุด คนอื่นจ้างมาเป็นสหายร่วมทาง (โลกจีน = เข้าทีม · โลกอื่น = ให้คำสอน)
//  🧬 สายเลือด — ขายสิทธิ์เกิดในตระกูลของคุณ ผู้ซื้อได้พรสวรรค์ตระกูลตอนอายุ 16
//  LS: murim_mkeq (ของตกทอดที่สวม) murim_mkpend {g,bl,cl} (รอใช้ชาติหน้า) murim_mklast (ชีวิตล่าสุด) murim_mkttl (ฉายา)
// ============================================================
try{(()=>{const M=window._myth;if(!M||window._mkt)return;
const {E,R,pk,lg,alive,busy}=M;
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const T=(th,en)=>{try{return(typeof LANG!=='undefined'&&LANG==='en'&&en)?en:th}catch(e){return th}};
const ON=()=>{try{return typeof onlineOK!=='undefined'&&onlineOK&&typeof pid!=='undefined'&&pid}catch(e){return false}};
const PN=()=>{try{return String(LSg('murim_pname','')||(S&&S.name)||'นิรนาม').slice(0,20)}catch(e){return'นิรนาม'}};
const A=(a,o)=>api(a,Object.assign({pn:PN()},o||{}));
const ARC={bro:['🍶','พี่ใหญ่ใจร้อน'],med:['🌿','สายแพทย์'],riv:['⚔️','คู่ปรับปากแข็ง'],sage:['📜','นักปราชญ์'],mys:['🎭','คนลึกลับ']};
const TAL={str:['🦴','กระดูกเหล็ก','พลัง +8%'],wit:['🧠','ปัญญาเฉียบ','ปัญญา +4'],luck:['🍀','ดวงมั่งคั่ง','เงินทองตั้งตัว'],qi:['🌬️','ลมปราณบริสุทธิ์','พลัง +5% · เลือด +20'],cha:['🌸','เสน่ห์ตระกูล','เสน่ห์ +4']};
const TY={wp:'อาวุธตกทอด',bk:'ตำราตกทอด',mv:'คัมภีร์ท่าไม้ตาย',cl:'เบาะแส',cs:'ฉายา',sv:'ของที่ระลึกจากโลก'};
const TIER=['','สามัญ','หายาก','ตำนาน'],TC=['','#b9c2cf','#7fc4ff','#ffc861'];
const WN={murim:'ยุทธภพ',xian:'เซียน',god:'แดนเทพ',beast:'สัตว์อสูร',mw:'ต่างโลก',sky:'ฟ้า',soul:'วิญญาณยุทธ์'};
const ERR={coin:'ตำลึงวิญญาณไม่พอ',new:'ต้องจบชีวิตอย่างน้อย 3 ครั้งก่อนจึงจะซื้อ/ลงขายวิญญาณได้',day:'ครบโควตาวันนี้แล้ว',gone:'มีคนซื้อไปก่อนแล้ว',full:'ถุงเต็ม (30 ชิ้น)',self:'ซื้อของตัวเองไม่ได้',pr:'ราคาเกินเพดานของชิ้นนี้',tr:'ของชิ้นนี้เปลี่ยนมือครบ 3 ครั้งแล้ว ขายต่อไม่ได้',busy:'มีคนกำลังทำรายการนี้อยู่ ลองใหม่',item:'ไม่พบของชิ้นนี้',auth:'ยืนยันตัวตนไม่ผ่าน',id:'ต้องออนไลน์ก่อน'};
const er=j=>{try{toast('🏮 '+(ERR[j&&j.err]||('ทำรายการไม่สำเร็จ'+(j&&j.max?' (สูงสุด '+j.max+')':''))))}catch(e){}};
let TAB='mk',D=null,LST=null,GL=null,BL=null,BUSY=0,FIL='all';
const pend=()=>LSg('murim_mkpend',{})||{},setP=p=>LSs('murim_mkpend',p);

// ---------- การ์ดของ ----------
function hist(it){const h=it.h||[];return h.map((x,i)=>`<div class="mkH">${i===0?'🌱':'↳'} ${E(x.n)} · ${WN[x.w]||x.w||''} · อายุ ${x.a|0}${x.x?' · '+E(x.x):''}</div>`).join('')}
function card(it,act){const tc=TC[Math.min(3,it.tier|0)]||TC[1];
 return `<div class="mkC" style="border-color:${tc}55"><div class="mkT"><span class="mkI">${it.ic||'📦'}</span><div style="flex:1;min-width:0"><b style="color:${tc}">${E(it.n)}</b><div class="tag2">${TY[it.t]||''}${it.t!=='cl'&&it.t!=='cs'?' · '+(TIER[it.tier]||''):''}${(it.tr|0)?' · เปลี่ยนมือ '+it.tr+'/3':''}${it.pr!=null?` · ผู้ขาย ${E(it.sn||'')}`:''}</div></div>${it.pr!=null?`<b class="mkP">🪙${it.pr}</b>`:''}</div>${hist(it)}${act||''}</div>`}
function eff(it){if(it.t==='wp')return`ตื่นพลังอายุ 18: พลัง +${4*it.tier}% · ชื่อเสียง +${2*it.tier}`;if(it.t==='mv')return`ตื่นพลังอายุ 18: พลัง +${3*it.tier}%`;if(it.t==='bk')return`ตื่นพลังอายุ 18: ปัญญา +${2*it.tier} · พลัง +${2*it.tier}%`;if(it.t==='cl')return'ชาติหน้ามีเหตุการณ์พิเศษแน่นอน 1 ครั้ง (อายุ 18–40)';if(it.t==='sv')return`ตื่นพลังอายุ 18: กรรมดี +4 · ชื่อเสียง +4${it.wn?' · จากโลก「'+E(it.wn)+'」':''}`;return'ฉายาตกแต่ง แสดงในตลาด/วิญญาณรับจ้าง'}

// ---------- หน้าหลัก ----------
async function load(){if(!ON())return null;try{const j=await A('mkget',{});if(j&&j.ok){D=j;return j}er(j)}catch(e){er({err:e.message})}return null}
function head(){const c=D?D.c:'–',t=LSg('murim_mkttl','');return `<button class="xbtn" onclick="closeM()">✕</button><h3>🏮 ${T('ตลาดยุทธภพ','Jianghu Market')}</h3>
 <div class="mkTop"><span>🪙 <b>${c}</b> ตำลึงวิญญาณ</span>${t?`<span class="mkTt">🏷️ ${E(t)}</span>`:''}</div>
 <div class="mkTabs">${[['mk','🏮 ตลาด'],['bag','🎒 ถุง'],['gh','👻 วิญญาณ'],['bl','🧬 สายเลือด'],['nw','📜 ข่าว'+(D&&D.news&&D.news.length?' '+Math.min(9,D.news.length):'')]].map(x=>`<button class="${TAB===x[0]?'on':''}" onclick="_mkt.open('${x[0]}')">${x[1]}</button>`).join('')}</div>`}
async function open(tab){TAB=tab||TAB;
 if(!ON()){modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🏮 ตลาดยุทธภพ</h3><p class="tag2">ตลาดต้องเชื่อมต่อออนไลน์ก่อน (ตำลึงและของทั้งหมดเก็บไว้ที่เซิร์ฟเวอร์ เพื่อไม่ให้ใครปลอมของได้)</p>`,'mkt');return}
 modal(head()+`<p class="tag2" style="text-align:center">⏳ กำลังเปิดตลาด…</p>`,'mkt');
 await load();
 try{if(TAB==='mk'){const j=await A('mkls',{});LST=j&&j.ok?j.L:[]}
  else if(TAB==='gh'){const j=await A('mkgls',{});GL=j&&j.ok?j.L:[]}
  else if(TAB==='bl'){const j=await A('mkbls',{});BL=j&&j.ok?j.L:[]}}catch(e){}
 draw()}
function draw(){const m=$('modal');if(!m||m.dataset.k!=='mkt')return;let b='';
 if(TAB==='mk'){const L=(LST||[]).filter(x=>FIL==='all'||x.t===FIL||(FIL==='rel'&&/^(wp|bk|mv)$/.test(x.t)));
  b=`<div class="mkF">${[['all','ทั้งหมด'],['rel','⚔️ ของตกทอด'],['cl','📜 เบาะแส'],['cs','🏷️ ฉายา']].map(x=>`<button class="${FIL===x[0]?'on':''}" onclick="_mkt.fil('${x[0]}')">${x[1]}</button>`).join('')}</div>
  ${L.length?L.map(it=>card(it,`<div class="tag2" style="margin:4px 0">✨ ${eff(it)}</div>${it.me?`<button class="pbtn mkB" onclick="_mkt.cancel('${it.i}')">↩️ ถอนออกจากตลาด</button>`:`<button class="pbtn mkB" onclick="_mkt.buy('${it.i}',${it.pr})">🪙 ซื้อ ${it.pr}</button>`}`)).join(''):'<p class="tag2" style="text-align:center">ยังไม่มีของวางขาย · จบชีวิตตอนอายุ 16+ จะได้ของตกทอดมาลงขาย</p>'}
  <p class="tag2">หักค่าธรรมเนียม 10% · ของที่ขายไม่ออก 3 วันคืนเข้าถุงเอง · ของแต่ละชิ้นเปลี่ยนมือได้ 3 ครั้ง</p>`}
 else if(TAB==='bag'){const inv=(D&&D.inv)||[],eq=LSg('murim_mkeq',null),pd=pend();
  b=`${eq?`<div class="mkEq">🗡️ ติดตัวชาติหน้า: <b>${E(eq.n)}</b> <span class="tag2">(${eff(eq)})</span></div>`:''}
  ${pd.cl?`<div class="mkEq">📜 เบาะแสรอใช้: <b>${E(pd.cl.n)}</b></div>`:''}${pd.g?`<div class="mkEq">👻 วิญญาณรอร่วมทาง: <b>${E(pd.g.n)}</b></div>`:''}${pd.bl?`<div class="mkEq">🧬 ชาติหน้าเกิดในตระกูล: <b>${E(pd.bl.fam)}</b></div>`:''}
  ${inv.length?inv.map(it=>card(it,`<div class="tag2" style="margin:4px 0">✨ ${eff(it)}</div><div class="mkRow">
   <button class="pbtn" onclick="_mkt.use('${it.i}')">${it.t==='cs'?'🏷️ สวมฉายา':it.t==='cl'?'📜 ใช้ชาติหน้า':(eq&&eq.i===it.i?'✅ ติดตัวอยู่':'🗡️ ติดตัวชาติหน้า')}</button>
   ${(it.tr|0)<3?`<input type="number" id="mkp_${it.i}" min="5" max="${Math.max(200,(it.v||20)*10)}" value="${Math.max(5,(it.v||20)*2)}" class="mkIn"><button class="pbtn" onclick="_mkt.sell('${it.i}')">🏮 ขาย</button>`:''}
   <button class="pbtn mkX" onclick="_mkt.del('${it.i}')" title="หลอมทิ้ง ได้คืน 20%">🔥</button></div>`)).join(''):'<p class="tag2" style="text-align:center">ถุงยังว่าง · จบชีวิตแต่ละครั้งได้ตำลึงวิญญาณ และถ้าอายุ 16+ จะได้ของตกทอด 1 ชิ้น (วันละ 4 ชีวิต)</p>'}
  <p class="tag2">ของตกทอด 1 ชิ้นติดตัวได้ทีละชาติ · ใช้จนจบชีวิตแล้วชื่อคุณจะถูกจารึกต่อท้ายประวัติของมัน</p>`}
 else if(TAB==='gh'){const me=D&&D.g,last=LSg('murim_mklast',null),L=(GL||[]).filter(x=>!x.me);
  b=`<div class="mkBox"><b>👻 วิญญาณของคุณ</b>${me?`<div class="tag2">「${E(me.n)}」 ${ARC[me.k]?ARC[me.k][0]+' '+ARC[me.k][1]:''} · อายุ ${me.a} · ${WN[me.w]||''} · ค่าจ้าง 🪙${me.pr} · ถูกจ้างแล้ว ${me.h|0} ครั้ง (ได้ ${me.e|0})</div>`:'<div class="tag2">ยังไม่ได้ลงทะเบียน</div>'}
   ${last?`<div class="tag2" style="margin-top:6px">ชีวิตล่าสุด: <b>${E(last.n)}</b> อายุ ${last.a} · ${WN[last.w]||''}</div>
   <div class="mkRow"><select id="mkgk" class="mkIn" style="width:auto">${Object.keys(ARC).map(k=>`<option value="${k}"${k===last.k?' selected':''}>${ARC[k][0]} ${ARC[k][1]}</option>`).join('')}</select>
   <input id="mkgp" type="number" min="5" max="300" value="${me?me.pr:20}" class="mkIn"></div>
   <input id="mkgq" maxlength="60" placeholder="คำพูดติดปาก (ไม่บังคับ)" class="mkIn" style="width:100%" value="${E(me&&me.q||'')}">
   <div class="mkRow"><button class="pbtn" onclick="_mkt.gset()">👻 ${me?'อัปเดตเป็นชีวิตล่าสุด':'ลงทะเบียนวิญญาณ'}</button>${me?`<button class="pbtn mkX" onclick="_mkt.gdel()">ถอน</button>`:''}</div>`:'<div class="tag2">จบชีวิตก่อน 1 ครั้งจึงลงทะเบียนได้</div>'}</div>
  <p class="tag2">จ้างได้วันละ 3 ดวง · วิญญาณจะมาร่วมทางในชีวิตถัดไปที่คุณเริ่ม (โลกจีน: เข้าทีม · โลกอื่น: มาสอนวิชา) · เจ้าของได้ข่าวว่าวิญญาณเขาทำอะไรในชีวิตคุณ</p>
  ${L.length?L.map(g=>`<div class="mkC"><div class="mkT"><span class="mkI">${ARC[g.k]?ARC[g.k][0]:'👻'}</span><div style="flex:1;min-width:0"><b>${E(g.n)}</b>${g.ttl?` <span class="mkTt">🏷️ ${E(g.ttl)}</span>`:''}<div class="tag2">${ARC[g.k]?ARC[g.k][1]:''} · อายุ ${g.a} · ${WN[g.w]||''} · ของ ${E(g.on||'')} · ถูกจ้าง ${g.h|0}</div></div><b class="mkP">🪙${g.pr}</b></div>${g.q?`<i class="tag2">"${E(g.q)}"</i>`:''}
   <button class="pbtn mkB" onclick="_mkt.hire('${g.o}',${g.pr})">🤝 จ้างร่วมทางชาติหน้า</button></div>`).join(''):'<p class="tag2" style="text-align:center">ยังไม่มีวิญญาณให้จ้าง</p>'}`}
 else if(TAB==='bl'){const me=D&&D.bl,L=(BL||[]).filter(x=>!x.me),gen=(LSg('murim_graves',[])||[]).length;
  b=`<div class="mkBox"><b>🧬 สายเลือดตระกูลของคุณ</b>${me?`<div class="tag2">ตระกูล${E(me.fam)} · ${TAL[me.tal][0]} ${TAL[me.tal][1]} · ราคา 🪙${me.pr} · มีคนเกิดในตระกูลแล้ว ${me.h|0} คน</div>`:''}
   <div class="mkRow"><input id="mkbf" maxlength="16" placeholder="ชื่อตระกูล" class="mkIn" style="width:120px" value="${E(me&&me.fam||'')}"><select id="mkbt" class="mkIn" style="width:auto">${Object.keys(TAL).map(k=>`<option value="${k}"${me&&me.tal===k?' selected':''}>${TAL[k][0]} ${TAL[k][1]} (${TAL[k][2]})</option>`).join('')}</select></div>
   <div class="mkRow"><input id="mkbp" type="number" min="5" max="300" value="${me?me.pr:30}" class="mkIn"><input id="mkbq" maxlength="60" placeholder="คำสอนประจำตระกูล" class="mkIn" style="flex:1" value="${E(me&&me.q||'')}"></div>
   <div class="mkRow"><button class="pbtn" onclick="_mkt.bset(${Math.max(1,gen)})">🧬 ${me?'อัปเดต':'เปิดรับลูกหลาน'}</button>${me?`<button class="pbtn mkX" onclick="_mkt.bdel()">ปิด</button>`:''}</div></div>
  <p class="tag2">ซื้อได้วันละ 2 ครั้ง · ชาติหน้าคุณจะเกิดเป็นลูกหลานตระกูลนั้น ได้พรสวรรค์ตอนอายุ 16 · เจ้าของตระกูลได้ข่าวว่าลูกหลานอายุยืนแค่ไหน</p>
  ${L.length?L.map(x=>`<div class="mkC"><div class="mkT"><span class="mkI">${TAL[x.tal]?TAL[x.tal][0]:'🧬'}</span><div style="flex:1;min-width:0"><b>ตระกูล${E(x.fam)}</b><div class="tag2">${TAL[x.tal]?TAL[x.tal][1]+' · '+TAL[x.tal][2]:''} · ${x.gen} รุ่น · ของ ${E(x.on||'')} · ลูกหลาน ${x.h|0}</div></div><b class="mkP">🪙${x.pr}</b></div>${x.q?`<i class="tag2">"${E(x.q)}"</i>`:''}
   <button class="pbtn mkB" onclick="_mkt.bbuy('${x.o}',${x.pr})">👶 เกิดในตระกูลนี้ชาติหน้า</button></div>`).join(''):'<p class="tag2" style="text-align:center">ยังไม่มีตระกูลเปิดรับ</p>'}`}
 else{const N=(D&&D.news)||[];b=N.length?N.map(n=>`<div class="mkN">${E(n.m)}<span class="tag2"> · ${ago(n.t)}</span></div>`).join(''):'<p class="tag2" style="text-align:center">ยังไม่มีข่าว</p>'}
 const box=m.querySelector('.mkBody');const html=head()+`<div class="mkBody">${b}</div>`;
 if(box){const st=box.scrollTop;modal(html,'mkt');const nb=$('modal').querySelector('.mkBody');if(nb)nb.scrollTop=st}else modal(html,'mkt')}
function ago(t){const s=(Date.now()-t)/1e3;return s<3600?Math.max(1,Math.round(s/60))+' นาที':s<86400?Math.round(s/3600)+' ชม.':Math.round(s/86400)+' วัน'}
async function act(a,o,ok){if(BUSY)return;BUSY=1;try{const j=await A(a,o);if(j&&j.ok){if(ok)ok(j);await load()}else er(j)}catch(e){er({err:e.message})}finally{BUSY=0}draw()}

// ---------- คำสั่ง ----------
const API={open,fil(f){FIL=f;draw()},
 buy(i,pr){act('mkbuy',{i},j=>{toast(`🏮 ได้ ${j.it.ic} ${j.it.n} แล้ว (ดูใน 🎒 ถุง)`);LST=(LST||[]).filter(x=>x.i!==i);try{M.stat('mk','buy')}catch(e){}})},
 cancel(i){act('mkcancel',{i},()=>{LST=(LST||[]).filter(x=>x.i!==i)})},
 sell(i){const el=$('mkp_'+i),pr=Math.floor(+(el&&el.value)||0);act('mksell',{i,pr},()=>{toast('🏮 วางขายแล้ว');LST=null;try{M.stat('mk','sell')}catch(e){}})},
 del(i){if(!hold('del'+i,'แตะ 🔥 อีกครั้งเพื่อหลอมทิ้ง'))return;act('mkdel',{i},j=>{toast(`🔥 หลอมแล้ว +${j.back} ตำลึง`);const q=LSg('murim_mkeq',null);if(q&&q.i===i)LSs('murim_mkeq',null)})},
 use(i){act('mkuse',{i},j=>{const it=j.it;if(it.t==='cs'){LSs('murim_mkttl',it.n);toast('🏷️ สวมฉายา '+it.n)}else if(it.t==='cl'){const p=pend();p.cl=it;setP(p);toast('📜 ชาติหน้าจะได้ใช้ '+it.n)}else{LSs('murim_mkeq',it);toast('🗡️ '+it.n+' จะติดตัวชาติหน้า')}})},
 gset(){const l=LSg('murim_mklast',null);if(!l)return;act('mkgset',{n:l.n,a:l.a,w:l.w,rl:l.rl||'',k:($('mkgk')||{}).value||l.k,pr:+($('mkgp')||{}).value||20,q:($('mkgq')||{}).value||'',ttl:LSg('murim_mkttl','')},()=>{toast('👻 ลงทะเบียนวิญญาณแล้ว');GL=null})},
 gdel(){act('mkgdel',{},()=>{})},
 hire(o,pr){act('mkghire',{o},j=>{const p=pend();p.g={o,n:j.x.n,k:j.x.k,q:j.x.q||'',a:j.x.a,w:j.x.w,on:j.x.on};setP(p);toast(`👻 ${j.x.n} จะมาร่วมทางในชีวิตถัดไป`);try{M.stat('mk','hire')}catch(e){}})},
 bset(gen){act('mkbset',{fam:($('mkbf')||{}).value||'',tal:($('mkbt')||{}).value||'str',pr:+($('mkbp')||{}).value||30,q:($('mkbq')||{}).value||'',gen},()=>{toast('🧬 เปิดรับลูกหลานแล้ว');BL=null})},
 bdel(){act('mkbdel',{},()=>{})},
 bbuy(o){act('mkbbuy',{o},j=>{const p=pend();p.bl={o,fam:j.x.fam,tal:j.x.tal,q:j.x.q||'',on:j.x.on,gen:j.x.gen};setP(p);toast(`🧬 ชาติหน้าจะเกิดในตระกูล${j.x.fam}`);try{M.stat('mk','blood')}catch(e){}})}};
const HD={};function hold(k,msg){const t=Date.now();if(HD[k]&&t-HD[k]<3000){delete HD[k];return true}HD[k]=t;toast(msg);return false}

// ---------- ในชีวิต ----------
const MK=()=>S&&S._mk;
H.on('life','mkt',()=>{try{if(!S)return;const p=pend(),eq=LSg('murim_mkeq',null);
 S._mk={eq:eq||null,g:p.g||null,bl:p.bl||null,cl:p.cl||null,gy:0,ey:0,by:0,cy:0,sent:{}};
 if(p.g||p.bl||p.cl)setP({});
 if(S._mk.bl)setTimeout(()=>{try{if(alive())lg(`🧬 คุณลืมตาดูโลกในสายเลือด<b>ตระกูล${E(S._mk.bl.fam)}</b> รุ่นที่ ${(S._mk.bl.gen|0)+1}${S._mk.bl.q?` — ปู่ย่าตายายสอนไว้ว่า "${E(S._mk.bl.q)}"`:''}`,'myth')}catch(e){}},1500)}catch(e){}});
H.on('year','mkt',()=>{try{const K=MK();if(!K||!alive())return;const a=S.age|0;
 // 🧬 พรสวรรค์ตระกูล
 if(K.bl&&!K.by&&a>=16){K.by=1;const t=K.bl.tal,e=t==='str'?{pw:.08}:t==='wit'?{int:4}:t==='luck'?{mp:.6}:t==='qi'?{pw:.05,hp:20}:{cha:4};
  lg(`🧬 เลือดตระกูล${E(K.bl.fam)}ตื่นขึ้น — ${TAL[t]?TAL[t][0]+' '+TAL[t][1]:''}${M.eff(e)}`,'myth')}
 // ⚔️ ของตกทอดตื่นพลัง
 if(K.eq&&!K.ey&&a>=18){K.ey=1;const it=K.eq,tr=Math.max(1,Math.min(3,it.tier|0)),h=(it.h||[]).slice(-3).map(x=>E(x.n)).join(' → ');
  const e=it.t==='wp'?{pw:.04*tr,fame:2*tr}:it.t==='mv'?{pw:.03*tr}:it.t==='sv'?{karma:4,fame:4}:{pw:.02*tr,int:2*tr};
  try{M.cine({ic:it.ic||'⚔️',pre:'ของตกทอดตื่นขึ้น',big:it.n,sub:h?'สืบทอดจาก '+h:'',k:'gold',ms:2200})}catch(x){}
  lg(`${it.ic||'⚔️'} <b>${E(it.n)}</b> สั่นสะท้านในมือคุณ — ร่องรอยของ ${h||'ผู้คนมากมาย'} ยังอยู่ในนั้น${M.eff(e)}`,'myth')}
 // 👻 วิญญาณรับจ้าง
 {const g0=M.CN()?12:15;if(K.g&&!K.gy&&a>=g0&&((!busy()&&Math.random()<.5)||a>=g0+3)){K.gy=a;const g=K.g,ic=ARC[g.k]?ARC[g.k][0]:'👻';
  const tm=window._tm&&window._tm.tm&&M.CN()?window._tm.tm():null;
  if(tm&&tm.L.filter(m=>!m.dead).length<3){tm.L.push({k:ARC[g.k]?g.k:'mys',n:g.n,ic,r:'วิญญาณรับจ้าง · '+(ARC[g.k]?ARC[g.k][1]:''),b:55,met:a,mkO:g.o});
   try{M.cine({ic:'👻',pre:'วิญญาณจากอีกชีวิตหนึ่ง',big:g.n,sub:`อดีต${WN[g.w]||'จอมยุทธ์'} อายุ ${g.a|0} · ของ ${g.on||''}`,k:'blue',ms:2200})}catch(x){}
   lg(`👻 เงาร่างของ<b>${E(g.n)}</b>ก้าวออกมาจากหมอก "${E(g.q||'ข้าตายไปแล้วหนึ่งครั้ง จะไม่ปล่อยให้เจ้าตายง่ายๆ')}" — เข้าร่วมทีมร่วมทาง`,'myth')}
  else lg(`👻 วิญญาณของ<b>${E(g.n)}</b>มาเข้าฝันสอนวิชาให้คุณสามคืนติด "${E(g.q||'จงเดินให้ไกลกว่าข้า')}"${M.eff({int:2,fame:3})}`,'myth')}}
 if(K.g&&K.gy&&!K.sent.sac){try{const tm=window._tm&&window._tm.tm();const m=tm&&tm.L.find(x=>x.mkO===K.g.o);if(m&&m.dead&&!m.left){K.sent.sac=1;if(ON())A('mknews',{o:K.g.o,k:'sac',g:K.g.n,a:a}).catch(()=>{})}}catch(e){}}
 // 📜 เบาะแส
 if(K.cl&&!K.cy&&a>=18&&!busy()&&(a>=40||Math.random()<.22))clue(K)}catch(e){console.error('mkt year',e)}});
function clue(K){const c=K.cl;K.cy=S.age|0;
 const X={vl:['🎭 ร่องรอยหลังม่าน',`เบาะแสในมือคุณชี้ไปที่โรงเตี๊ยมร้าง มีคนในหน้ากากนัดคุยกับใครบางคนทุกคืนเดือนมืด`,[['🕵️ แอบสืบ',{fame:4,int:2},()=>{try{if(S._vl&&!S._vl.rv)S._vl.c=Math.min(4,(S._vl.c|0)+2)}catch(e){}}],['📣 ปล่อยข่าว',{fame:8,karma:-1}]]],
  tr:['🗺️ ถ้ำสมบัติ',`แผนที่เก่าพาคุณมาถึงปากถ้ำหลังน้ำตก ข้างในมีหีบผุพังวางเรียงกัน`,[['💰 ขนทั้งหมด',{mp:.8}],['📜 หยิบแต่ตำรา',{int:3,pw:.03}]]],
  ms:['🧓 ปรมาจารย์ซ่อนตัว',`ชายชราตัดฟืนอยู่หน้ากระท่อมตามที่เบาะแสว่า เขาเงยหน้ามองคุณแล้วถอนหายใจ "หาข้าเจอจนได้"`,[['🙇 ขอเป็นศิษย์',{pw:.06,int:2}],['⚔️ ขอประลอง',{pw:.04,fame:6}]]],
  fs:['🏟️ งานประลองลับ',`เทียบเชิญพาคุณลงไปใต้ดิน ลานประลองที่ไม่มีใครรู้จักกำลังเปิดรอบชิง`,[['🥊 ลงแข่ง',{fame:8,pw:.03}],['👀 นั่งดูแล้วจดท่า',{int:3}]]],
  hb:['🌿 สมุนไพรพันปี',`บนหน้าผาตามตำแหน่งในเบาะแส ดอกไม้สีเงินบานอยู่ท่ามกลางลมหนาว`,[['🍵 กินเอง',{hp:30,pw:.03}],['💰 ขายให้หอยา',{mp:.5,fame:2}]]]}[c.k]||null;
 if(!X)return;const fb=c.h&&c.h[0]?` <span class="tag2">(เบาะแสจากชีวิตของ ${E(c.h[0].n)})</span>`:'';
 try{choice(X[0],X[1]+fb,X[2].map(o=>({_my:1,t:o[0],s:'',f(){const r=M.eff(o[1]);try{o[2]&&o[2]()}catch(e){}lg(`${X[0]}: ${o[0]}${r}`,'myth')}})))}catch(e){lg(`${X[0]} — ${X[1]}${M.eff(X[2][0][1])}`,'myth')}}
H.on('death','mkt',()=>{try{if(!S)return;const K=MK()||{},a=S.age|0,w=M.W();
 const kk=S.int>S.fame?'sage':(S.karma|0)>20?'med':(S.karma|0)<-20?'mys':(S.fame|0)>200?'riv':'bro';
 let rl='';try{rl=realmTxt()}catch(e){}
 LSs('murim_mklast',{n:String(S.name||'นิรนาม').slice(0,20),a,w,k:kk,rl:String(rl).slice(0,24),t:Date.now()});
 if(!ON())return;
 let wp='',mv='';try{const c=LSg('murim_cwp',null);if(c&&c.n)wp=c.n}catch(e){}try{const b=M.best();if(b&&b.n)mv=b.n}catch(e){}
 const lid=String(S._lid||'');
 if(lid)A('mkmint',{lid,age:a,w,n:String(S.name||'').slice(0,20),wp,mv,pv:(S.pvK&&S.pvK.c)||''}).then(j=>{if(!j||!j.ok)return;
  const g=(j.got||[]).map(x=>x.ic+' '+x.n).join(' · ');
  setTimeout(()=>{try{island({big:1,ic:'🏮',h:`+${j.earn} ตำลึงวิญญาณ`,t:g?('ของตกทอด: '+g):'ดูได้ที่ 🌟 ระบบเสริม → 🏮 ตลาด',kind:'rainbow',ms:5000})}catch(e){try{toast(`🏮 +${j.earn} ตำลึงวิญญาณ${g?' · '+g:''}`)}catch(x){}}},2600)}).catch(()=>{});
 if(K.eq&&K.eq.i){A('mkhist',{i:K.eq.i,age:a,n:String(S.name||'').slice(0,20),w,x:a>=80?'จากไปอย่างสงบ':''}).catch(()=>{});LSs('murim_mkeq',null)}
 if(K.g&&K.gy&&!K.sent.sac)A('mknews',{o:K.g.o,k:'end',g:K.g.n,a}).catch(()=>{});
 if(K.bl)A('mknews',{o:K.bl.o,k:'kid',a}).catch(()=>{});
}catch(e){console.error('mkt death',e)}});

window._mkt=API;
const css=document.createElement('style');css.textContent=`
#modal[data-k="mkt"] .mkTop{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:2px 0 8px;font-size:14px}
#modal[data-k="mkt"] .mkTt{font-size:12px;padding:2px 8px;border-radius:10px;background:rgba(255,200,97,.15);color:#ffc861}
#modal[data-k="mkt"] .mkTabs,#modal[data-k="mkt"] .mkF{display:flex;gap:4px;overflow-x:auto;margin-bottom:8px}
#modal[data-k="mkt"] .mkTabs button,#modal[data-k="mkt"] .mkF button{flex:0 0 auto;padding:6px 10px;border-radius:14px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:inherit;font:inherit;font-size:13px}
#modal[data-k="mkt"] .mkTabs button.on,#modal[data-k="mkt"] .mkF button.on{background:rgba(255,120,60,.25);border-color:rgba(255,140,80,.6)}
#modal[data-k="mkt"] .mkF button{font-size:12px;padding:4px 9px}
#modal[data-k="mkt"] .mkC{border:1px solid rgba(255,255,255,.15);border-radius:10px;padding:8px 10px;margin:6px 0;background:rgba(0,0,0,.18)}
#modal[data-k="mkt"] .mkT{display:flex;align-items:center;gap:8px}
#modal[data-k="mkt"] .mkI{font-size:24px}
#modal[data-k="mkt"] .mkP{color:#ffd76a;white-space:nowrap}
#modal[data-k="mkt"] .mkH{font-size:12px;opacity:.75;margin-left:32px}
#modal[data-k="mkt"] .mkRow{display:flex;gap:6px;align-items:center;margin-top:6px;flex-wrap:wrap}
#modal[data-k="mkt"] .mkIn{width:76px;padding:6px;border-radius:8px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.3);color:inherit;font:inherit;font-size:13px;margin-top:4px}
#modal[data-k="mkt"] .mkRow .pbtn,#modal[data-k="mkt"] .mkB{padding:7px 12px;font-size:13px;min-height:0;width:auto;flex:0 0 auto;margin:0}
#modal[data-k="mkt"] .mkB{width:100%;margin-top:6px}
#modal[data-k="mkt"] .mkRow .mkIn{margin-top:0}
#modal[data-k="mkt"] .mkX{opacity:.75}
#modal[data-k="mkt"] .mkEq,#modal[data-k="mkt"] .mkN{padding:6px 10px;border-radius:8px;background:rgba(255,200,97,.08);margin:4px 0;font-size:13px}
#modal[data-k="mkt"] .mkBox{border:1px dashed rgba(255,255,255,.2);border-radius:10px;padding:8px 10px;margin-bottom:8px}
`;document.head.appendChild(css);
})()}catch(e){console.error('mkt.js',e)}
try{wReady('mkt')}catch(e){}
