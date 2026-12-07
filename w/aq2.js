// 📜 aq2.js — หน้าภารกิจโฉมใหม่ (โหลดจาก BLOCK 65 · ใช้ชิ้นส่วนเดิมผ่าน window._aqI)
//  แท็บ 3 อัน: 📅 วันนี้ (ภารกิจรายวัน/สัปดาห์ · เลือกเอง 3 จาก 5 · เส้นเรื่อง 3 วัน · ต่อเนื่อง · ของรายวันทั้งหมด)
//             🗺️ เส้นทาง (สมุดรายเดือน + คัมภีร์ฤดูกาลในหน้าเดียว · ร้านของแต่งฉากพิกเซล)
//             🌐 ทั้งเว็บ (ประกาศิตฟ้า · บอสโลก · ศึกสำนัก · เป้าหมายทั้งเว็บ · ภารกิจกลุ่ม)
//  + 🏆 สะสม (สายตำนาน · ภารกิจลับ · เส้นทางของฉัน) เปิดจากหัวหน้าภารกิจ และจากสมุดตำนาน
//  คอม (body.desk): หน้าต่างกว้าง แบ่ง 2 คอลัมน์ · มือถือ: คอลัมน์เดียว แท็บไม่ต้องปัด
//  ของแต่งฉาก: LS murim_pxc {own,eq:{fl,sp,sk,fx}} → w/pxe.js วาด · ซื้อ/ได้ที่เซิร์ฟเวอร์ (api aq: x2 · pxb · stc · cgc · gqc)
(()=>{
const I=window._aqI;if(!I){try{wReady('aq2')}catch(e){}return}
const $=id=>document.getElementById(id),E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F=n=>{try{return fmt(n)}catch(e){return String(n)}};
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const on=I.on,live=I.live,pop=I.pop;
let TAB='today',X2=null,X2t=0,SPH=null,SPt=0,TDL=null,TDt=0;
const MAP={d:'today',w:'today',b:'path',hq:'web',wb:'web',sw:'web',l:'col',s:'col',today:'today',path:'path',web:'web',col:'col'};
const JUMP={hq:'aqWHq',wb:'aqWWb',sw:'aqWSw'};

// ---------------------------------------------------------------- ข้อมูลเสริมจากเซิร์ฟเวอร์
async function x2(f){if(!on())return X2;if(!f&&X2&&Date.now()-X2t<45e3)return X2;try{const j=await api('aq',{o:'x2'});if(j&&j.ok){X2=j;X2t=Date.now();pxcSync(j.px)}}catch(e){}return X2}
function pxcSync(own){const P=LSg('murim_pxc',{own:[],eq:{}})||{};P.own=Array.isArray(own)?own:(P.own||[]);P.eq=P.eq||{};for(const k of Object.keys(P.eq))if(P.eq[k]&&!P.own.includes(P.eq[k]))delete P.eq[k];LSs('murim_pxc',P);try{window.dispatchEvent(new Event('pxc'))}catch(e){}}

// ---------------------------------------------------------------- ภารกิจรายวัน: เลือกเอง 3 จาก 5
function offers(d){const P=d.d;if(P.of&&P.of.p===P.p)return P.of.q;const ex=P.q.map(q=>q.id).concat(P.q.map(q=>(I.defOf('d',q.id)||{}).x).filter(Boolean));
 const L=I.pick(I.DQ.filter(q=>!q.g||Math.random()<.5),2,'of'+P.p+I.pidS(),ex).map(q=>q.id);P.of={p:P.p,q:L};I.sv(d);return L}
window.aqSwap=function(oi){const d=I.roll(I.st()),P=d.d,L=offers(d),nid=L[oi];if(!nid)return;
 const i=P.q.findIndex(q=>!q.x4&&!q.ok&&!(q.v>0));if(i<0)return toast('ทุกข้อเริ่มทำไปแล้ว สลับไม่ได้');
 const D=I.defOf('d',nid);if(D&&D.x&&P.q.some((q,j)=>j!==i&&q.id===D.x))return toast('ข้อนี้ขัดกับข้อที่มีอยู่');
 const old=P.q[i].id;P.q[i]={id:nid,v:0};L[oi]=old;P.of.q=L;I.sv(d);toast('🔁 สลับแล้ว');openAQ('today')};
// ปุ่ม "ไปเลย": พาไปทำภารกิจข้อนั้น
const FOC={f_tr:'train',f_qi:'qi',f_ad:'adv',f_wk:'work',f_st:'study'};
const W2={y_mw:'mw',y_beast:'beast',y_xian:'xian',y_god:'xian',y_murim:'murim',y_fog:'fog',y_sky:'sky',y_soul:'soul',lw_beast:'beast',lw_mw:'mw',y_mwsub:'mw',bevo:'beast',bph:'beast',bnem:'beast',mwloc:'mw',mwjob:'mw',mwr:'mw',fcase:'fog',ftier:'fog',skrk:'sky',sring:'soul'};
function goOf(e){if(/^mg/.test(e))return['🎮 เล่นเลย',`aqGo('mg')`];if(e==='wb')return['🐉 ไปตี',`openAQ('wb')`];if(FOC[e])return[live()?'🎯 ตั้งโฟกัส':'🐣 เกิดเลย',`aqGo('${e}')`];
 if(W2[e])return[live()?'ℹ️ ดูวิธี':'🐣 ไปเกิด',`aqGo('${e}')`];return[live()?'▶ เล่นต่อ':'🐣 เกิดเลย',`aqGo('play')`]}
window.aqGo=function(e){try{
 if(e==='mg'){const G=window._mg2G||{},K=Object.keys(G).filter(k=>G[k]&&!G[k].hide);if(!K.length||typeof window.mg2Play!=='function')return toast('เปิดมินิเกมไม่ได้');if(live()&&choice._cur)return toast('ตัดสินใจเรื่องที่ค้างอยู่ก่อน');
  closeM();window.mg2Play(K[Math.floor(Math.random()*K.length)],{daily:1},()=>setTimeout(()=>openAQ('today'),500));return}
 if(FOC[e]&&live()){setFocus(FOC[e]);closeM();toast('🎯 ตั้งโฟกัสแล้ว');return}
 if(W2[e]&&!live()){closeM();try{window.wpSel&&wpSel(W2[e])}catch(x){}try{show('title')}catch(x){}toast('เลือกโลกให้แล้ว กด 🐣 เกิด ได้เลย');return}
 if(W2[e]&&live())return toast('ต้องจบชีวิตนี้ก่อน แล้วเกิดใหม่ในโลกที่ภารกิจบอก');
 closeM();if(!live()){try{show('title')}catch(x){}toast('กด 🐣 เกิด แล้วใช้ชีวิตไปตามทาง ภารกิจนับให้เอง')}}catch(x){console.error(x)}};
function qRowX(k,q,i,P){const D=I.defOf(k,q.id);if(!D)return'';const g=goOf(D.e);return I.qRow(k,q,i,P).replace(/<\/div>$/,q.ok?'</div>':`<button class="aq2Go" onclick="${g[1]}">${g[0]}</button></div>`)}

// ---------------------------------------------------------------- เส้นเรื่อง 3 วัน
const CH=[
 {id:'blood',ic:'🩸',n:'สายเลือดตระกูล',d:'สร้างครอบครัวที่ยืนยาวข้ามรุ่น',rw:'fl_red',st:[['wed',1,'หาคู่ชีวิตแล้วแต่งงาน'],['kid',2,'มีลูก 2 คน'],['a80',1,'อยู่จนเห็นลูกหลานโต (อายุ 80)']]},
 {id:'mercy',ic:'🪷',n:'ทางแห่งเมตตา',d:'ใจดีจนกรรมย้อนกลับมาหา',rw:'sp_lotus',st:[['mer',5,'เลือกทางเมตตา 5 ครั้ง'],['seed',1,'กรรมที่หว่านไว้ย้อนคืนออกผล'],['kup',30,'สะสมกรรมดี 30 แต้ม']]},
 {id:'sky',ic:'🌌',n:'ผู้ท้าฟ้า',d:'ทะลวงขีดจำกัดของตัวเอง',rw:'sk_aurora',st:[['brk',2,'ทะลวงขั้น/เลื่อนขั้น 2 ครั้ง'],['hw',2,'คว้าจังหวะฟ้าได้ 2 ครั้ง'],['dws',2,'ชนะคนที่แรงกว่าคุณ 2 ครั้ง']]},
 {id:'hand',ic:'🎯',n:'มือไม่สั่น',d:'ฝึกจนพลาดไม่เป็น',rw:'fx_gold',st:[['mgg',5,'ทำได้ดีขึ้นไปในมินิเกม 5 ครั้ง'],['mgp',4,'สมบูรณ์แบบ 4 ครั้ง'],['mgp',8,'สมบูรณ์แบบ 8 ครั้ง']]},
 {id:'road',ic:'🧭',n:'นักเดินทางข้ามภพ',d:'ใช้ชีวิตให้หลากหลายโลก',rw:'sp_crane',st:[['lm',2,'จบชีวิตใน 2 โลกที่ต่างกัน'],['yr',60,'ใช้ชีวิตผ่านไป 60 ปี'],['l60',1,'จบชีวิตตอนอายุ 60 ขึ้นไป']]}];
const chS=()=>{const c=LSg('murim_aqst',null)||{};c.done=c.done||{};return c};
window.aqChPick=function(id){const c=chS();if(c.c&&!confirm('เปลี่ยนเส้นเรื่อง? ความคืบหน้าเรื่องเดิมจะหาย'))return;const T=I.TD();Object.assign(c,{c:id,i:0,v:0,m:[],ud:T,t0:T});LSs('murim_aqst',c);toast('🧵 เริ่มเส้นเรื่องแล้ว');openAQ('today')};
window._aqEvX=function(e,n,extra){try{const c=chS();if(!c.c)return;const C=CH.find(x=>x.id===c.c);if(!C)return;const T=I.TD();if(T<c.ud)return;const s=C.st[c.i];if(!s||s[0]!==e)return;
 if(e==='lm'){c.m=c.m||[];if(!extra||c.m.includes(extra))return;c.m.push(extra);c.v=c.m.length}else c.v=(c.v||0)+(n||1);
 if(c.v>=s[1]){c.i++;c.v=0;c.m=[];const d=new Date(Date.parse(T+'T00:00:00Z')+864e5).toISOString().slice(0,10);c.ud=d;LSs('murim_aqst',c);
  if(c.i>=C.st.length){chDone(C);return}pop(C.ic,'เส้นเรื่อง: '+C.n,`ตอนที่ ${c.i} จบแล้ว · ตอนต่อไปเปิดพรุ่งนี้`,1)}
 else{LSs('murim_aqst',c);prog(C.ic,`${C.n} · ${s[2]}`,c.v,s[1])}}catch(x){}};
async function chDone(C){const c=chS();c.done[C.id]=I.TD();delete c.c;LSs('murim_aqst',c);journey(C.ic,`จบเส้นเรื่อง「${C.n}」`);
 let it='';if(on()){try{const j=await api('aq',{o:'stc',c:C.id});if(j&&j.ok){it=j.it||'';if(j.it)pxcAdd(j.it)}}catch(e){}}
 pop(C.ic,'จบเส้นเรื่อง: '+C.n,`🎫 ตั๋วธรรมดา 1${it?' + ของแต่งฉาก「'+PXN(it)+'」':''} · จารึกในเส้นทางของฉัน`,1);try{I.kAdd(40)}catch(e){}}
function pxcAdd(it){const P=LSg('murim_pxc',{own:[],eq:{}})||{own:[],eq:{}};P.own=P.own||[];if(!P.own.includes(it))P.own.push(it);P.eq=P.eq||{};const t=it.slice(0,2);if(!P.eq[t])P.eq[t]=it;LSs('murim_pxc',P);try{window.dispatchEvent(new Event('pxc'))}catch(e){}}
function journey(ic,x){const L=LSg('murim_aqj',[])||[];L.unshift({t:Date.now(),ic,x:String(x).slice(0,80)});LSs('murim_aqj',L.slice(0,60))}
function chHtml(){const c=chS(),T=I.TD();
 if(c.c){const C=CH.find(x=>x.id===c.c);if(C){const s=C.st[Math.min(c.i,C.st.length-1)],wait=T<c.ud,g=goOf(s[0]);
  return`<div class="aqCard aq2Ch"><div class="aq2ChH"><span>${C.ic}</span><div><b>🧵 ${E(C.n)}</b><small>${E(C.d)}</small></div><em>ตอน ${c.i+1}/3</em></div>
  <div class="aq2Steps">${C.st.map((x,i)=>`<i class="${i<c.i?'dn':i===c.i?'now':''}">${i<c.i?'✓':i+1}</i>`).join('<u></u>')}</div>
  ${wait?`<div class="aqNote">✅ ตอนที่ ${c.i} จบแล้ว · ตอนต่อไป「${E(s[2])}」เปิดพรุ่งนี้</div>`:`<div class="aqNote">ตอนนี้: <b style="color:#ffd86a">${E(s[2])}</b> · ${c.v||0}/${s[1]}</div><div class="aqBar"><i style="width:${Math.min(100,(c.v||0)/s[1]*100)}%"></i></div><button class="aq2Go" style="margin-top:8px" onclick="${g[1]}">${g[0]}</button>`}
  <div class="aqNote">🎁 จบครบ 3 ตอน: 🎫 ตั๋วธรรมดา 1 + ของแต่งฉาก「${E(PXN(C.rw))}」 (ครั้งแรก) · <a href="#" onclick="aqChPick('${C.id}');return false" style="color:#b8ae98">เริ่มเรื่องใหม่</a></div></div>`}}
 const ok=CH.filter(C=>!c.done[C.id]||(Date.parse(T)-Date.parse(c.done[C.id]))/864e5>=7);
 return`<div class="aqCard aq2Ch"><b>🧵 เส้นเรื่อง 3 วัน</b><div class="aqNote">เลือก 1 เรื่อง ทำวันละตอน จบแล้วได้ของแต่งฉากพิกเซล และจารึกในเส้นทางของฉัน</div>
 <div class="aq2ChL">${ok.map(C=>`<button onclick="aqChPick('${C.id}')"><span>${C.ic}</span><b>${E(C.n)}</b><small>${E(C.d)}</small></button>`).join('')||'<div class="aqNote">ทำครบทุกเรื่องแล้ว รอเรื่องเดิมเปิดใหม่หลัง 7 วัน</div>'}</div></div>`}

// ---------------------------------------------------------------- ความคืบหน้าระหว่างเล่น (เกาะแจ้งเตือน)
const PT={};function prog(ic,t,v,n){try{if(!live())return;const k=t;if(Date.now()-(PT[k]||0)<15e3&&v<n)return;PT[k]=Date.now();if(typeof island==='function')island({ic,h:'📜 '+t,t:`${v}/${n}`,kind:'gold'})}catch(e){}}
window._aqProg=(k,D,q)=>prog(D.ic,I.qT(D),q.v||0,D.n);
window._aqStk=s=>{try{if(!s)return;pop('🔥',`ต่อเนื่อง ${s.n} วัน`,[s.used?'ใช้สิทธิ์ข้าม 1 วันของสัปดาห์นี้แล้ว':'',/f2/.test(s.rw||'')?'ครบ 7 วัน: 🎫 ตั๋วธรรมดา 2':'',/sk_sakura/.test(s.rw||'')?'ได้ฉาก「ซากุระโปรย」':''].filter(Boolean).join(' · ')||'ทำภารกิจรายวันครบติดกัน',1);if(/sk_sakura/.test(s.rw||''))pxcAdd('sk_sakura');if(s.n%7===0)journey('🔥',`ทำภารกิจรายวันต่อเนื่อง ${s.n} วัน`)}catch(e){}};

// ---------------------------------------------------------------- ของแต่งฉาก
const PXD={fl_gold:['🚩','ธงทองคำ'],fl_jade:['🚩','ธงหยก'],fl_ink:['🚩','ธงหมึกดำ'],fl_red:['🚩','ธงสายเลือด'],sp_fox:['🦊','จิ้งจอกวิญญาณ'],sp_wisp:['💠','ดวงไฟวิญญาณ'],sp_lotus:['🪷','บัวลอยฟ้า'],sp_crane:['🕊️','กระเรียนนำทาง'],
 sk_lantern:['🏮','โคมลอยเต็มฟ้า'],sk_comet:['☄️','ดาวหางผ่าน'],sk_aurora:['🌌','แสงเหนือ'],sk_sakura:['🌸','ซากุระโปรย'],fx_ice:['❄️','ทะลวงขั้นน้ำแข็ง'],fx_blood:['🩸','ทะลวงขั้นโลหิต'],fx_gold:['✨','ทะลวงขั้นทองคำ']};
const PXT={fl:'ธงประจำตัว',sp:'วิญญาณคู่กาย',sk:'ท้องฟ้าพิเศษ',fx:'แสงตอนทะลวงขั้น'};
const PXN=it=>(PXD[it]||['',it])[1];
window.aqPxEq=function(it){const P=LSg('murim_pxc',{own:[],eq:{}})||{own:[],eq:{}};P.eq=P.eq||{};const t=it.slice(0,2);P.eq[t]=P.eq[t]===it?'':it;LSs('murim_pxc',P);try{window.dispatchEvent(new Event('pxc'))}catch(e){}openAQ('path')};
window.aqPxBuy=async function(it){const c=X2&&X2.cat&&X2.cat[it];if(!c||!c.p)return;if(!confirm(`แลก「${PXN(it)}」ด้วย 🎫 ตั๋วธรรมดา ${c.p} ใบ?`))return;
 try{const j=await api('aq',{o:'pxb',it});if(j&&j.ok){pxcAdd(it);toast('✨ ได้ '+PXN(it)+' แล้ว');try{if(window._RR&&j.f!=null)window._RR.f=j.f}catch(e){}await x2(1)}else toast(j&&j.err==='few'?`ตั๋วไม่พอ (มี ${j.have|0} ต้องการ ${j.need})`:j&&j.dup?'มีอยู่แล้ว':'แลกไม่สำเร็จ')}catch(e){toast('แลกไม่สำเร็จ')}openAQ('path')};
function shopHtml(){const P=LSg('murim_pxc',{own:[],eq:{}})||{own:[],eq:{}},own=new Set(P.own||[]),eq=P.eq||{},cat=(X2&&X2.cat)||{};
 const grp=Object.keys(PXT).map(t=>{const L=Object.keys(PXD).filter(k=>k.startsWith(t));return`<div class="aq2PxG"><h5>${PXT[t]}</h5><div class="aq2PxL">${L.map(k=>{const c=cat[k]||{},o=own.has(k),q=eq[t]===k;
  const how=c.p?`🎫 ${c.p}`:c.c?`🧵 ${E((CH.find(x=>x.id===c.c)||{}).n||'')}`:c.s?`🔥 ต่อเนื่อง ${c.s} วัน`:'';
  return`<button class="${o?'own':''} ${q?'eq':''}" ${o?`onclick="aqPxEq('${k}')"`:c.p?`onclick="aqPxBuy('${k}')"`:'disabled'}><span>${PXD[k][0]}</span><b>${E(PXD[k][1])}</b><small>${q?'✅ ใช้อยู่':o?'แตะเพื่อใช้':how}</small></button>`}).join('')}</div></div>`}).join('');
 return`<div class="aqCard"><b>🎨 ของแต่งฉากพิกเซล</b><div class="aqNote">เห็นในฉากตลอดการเล่น · แลกด้วย 🎫 ตั๋วธรรมดา (มี ${X2?F(X2.rf):'?'} ใบ) หรือได้จากเส้นเรื่อง/ทำต่อเนื่อง</div>${grp}</div>`}

// ---------------------------------------------------------------- แท็บ
function headX(){const d=I.roll(I.st()),m=I.MO(),bp=(d.bp&&d.bp.m===m)?d.bp.v:0,dn=d.d.q.filter(q=>q.ok&&!q.x4).length,wn=d.w.q.filter(q=>q.ok).length,sk=X2&&X2.stk?X2.stk.n:0;
 return`<div class="aqHead"><span class="lg">📜</span><div style="flex:1;min-width:0"><h3>ภารกิจ</h3><small>${sk?`🔥 ต่อเนื่อง ${sk} วัน · `:''}วันนี้ ${dn}/3 · สัปดาห์ ${wn}/3 · สมุดขั้น ${Math.min(30,Math.floor(bp/4))}/30</small></div><button class="aq2Col ${TAB==='col'?'on':''}" onclick="openAQ('col')">🏆 สะสม</button></div>
 <div class="aq2Tabs">${[['today','📅','วันนี้'],['path','🗺️','เส้นทาง'],['web','🌐','ทั้งเว็บ']].map(([k,i,t])=>`<button class="${TAB===k?'on':''}" onclick="openAQ('${k}')"><span>${i}</span>${t}${k==='today'&&I.claimable()?'<i class="aq2Dot"></i>':''}</button>`).join('')}</div>`}
const shell=(h,cls)=>`<div class="aqWrap aq2 ${cls||''}"><button class="xbtn" onclick="closeM()">✕</button>${headX()}${h}</div>`;
const load=t=>`<div class="aqCard tag2" style="text-align:center">✨ ${t||'กำลังโหลด…'}</div>`;

function todayHtml(){const d=I.roll(I.st());I.sv(d);const P=d.d,W=d.w,all=P.q.filter(q=>!q.x4).every(q=>q.ok),wall=W.q.every(q=>q.ok),OF=offers(d),canSwap=P.q.some(q=>!q.x4&&!q.ok&&!(q.v>0));
 const sk=X2&&X2.stk;
 const stk=`<div class="aqCard aq2Stk"><div><b>🔥 ทำครบต่อเนื่อง ${sk?sk.n:0} วัน</b><small>${sk?`ดีที่สุด ${sk.b} วัน · ${sk.sk?'ใช้สิทธิ์ข้ามของสัปดาห์นี้แล้ว':'พลาดได้ 1 วันต่อสัปดาห์ ไม่เสียสถิติ'}`:'ทำภารกิจรายวันครบ 3 ข้อทุกวัน'}</small></div><div class="aq2Flame">${Array.from({length:7},(_,i)=>`<i class="${sk&&((sk.n-1)%7)>=i&&sk.n>0?'on':''}"></i>`).join('')}</div><div class="aqNote" style="margin:0">ครบ 7 วัน: 🎫×2 · 14 วัน: ฉาก🌸</div></div>`;
 const daily=`<div class="aq2Sec"><h4>📅 ภารกิจวันนี้ <small>⏳ รีเซ็ตใน ${I.cd(I.msToMid())}</small></h4>${P.q.map((q,i)=>qRowX('d',q,i,P)).join('')}
  ${OF.length?`<div class="aq2Of"><div class="aqNote">🔁 ข้อเสริมให้เลือก ${canSwap?'(แตะเพื่อสลับกับข้อที่ยังไม่เริ่ม)':'(ทุกข้อเริ่มไปแล้ว)'}</div>${OF.map((id,j)=>{const D=I.defOf('d',id);return D?`<button ${canSwap?`onclick="aqSwap(${j})"`:'disabled'}><span>${D.ic}</span><b>${E(I.qT(D))}</b><small>${F(D.n)}${D.u?' '+D.u:''}</small></button>`:''}).join('')}</div>`:''}
  <div class="aqRw"><div>ครบ 3 ข้อ: <b>🎫 ตั๋วธรรมดา 1</b> + พรภารกิจ + แต้มสมุด · 🔄 โหมดแห่งวัน: <b style="color:#ffd86a">${I.mday()[1]}</b>${all?(P.al?'<br>✅ <b>รับแล้ว</b>':`<br>⏳ กำลังส่ง… <button class="aqRr" onclick="aqResend('d')">🔄</button>`):''}</div></div></div>`;
 const weekly=`<div class="aq2Sec"><h4>🗓️ สัปดาห์นี้ <small>รีเซ็ตวันจันทร์</small></h4>${W.q.map((q,i)=>qRowX('w',q,i,W)).join('')}<div class="aqRw"><div>ครบ 3 ข้อ: <b>🎟️ ตั๋วทอง 1</b> · ทุกข้อ +3 แต้มสมุด${wall?(W.al?' · ✅ รับแล้ว':''):''}</div></div></div>`;
 const td=tdHtml();
 return`<div class="aq2Grid"><div class="aq2Main">${stk}${daily}${chHtml()}</div><div class="aq2Side">${td}${weekly}</div></div>${on()?'':'<p class="aqNote">⚠️ ออฟไลน์อยู่ ความคืบหน้าเก็บไว้ ส่งรับรางวัลเมื่อกลับมาออนไลน์</p>'}`}
function tdHtml(){const L=TDL;if(!L)return`<div class="aq2Sec"><h4>⚡ ของรายวันทั้งหมด</h4>${load('กำลังรวบรวม…')}</div>`;const done=x=>x.done||(x.p&&x.p[0]>=x.p[1]);
 const items=[...L.R,...L.T].filter(x=>x.k!=='aqd'&&x.k!=='aq');const rN=L.R.filter(x=>!x.done).length;
 return`<div class="aq2Sec"><h4>⚡ ของรายวันทั้งหมด <small>${rN?rN+' อย่างรอรับ':'รับครบแล้ว'}</small></h4><button class="pbtn aq2All" ${rN?'':'disabled'} onclick="aqTdAll()">${rN?`⚡ รับทั้งหมด (${rN})`:'รับของครบแล้ว'}</button>
 ${items.map((x,i)=>`<button class="aq2Td ${done(x)?'dn':''}" onclick="aqTdGo(${i})"><span>${x.ic}</span><b>${E(x.n)}</b><small>${E(x.d||'')}${x.p&&!done(x)?` · ${x.p[0]}/${x.p[1]}`:''}</small><em>${done(x)?'✅':L.R.includes(x)?'รับ':x.gl||'ไป'}</em></button>`).join('')}</div>`}
async function tdLoad(f){if(!window._td)return null;if(!f&&TDL&&Date.now()-TDt<60e3)return TDL;try{TDL=await window._td.collect();TDt=Date.now()}catch(e){}return TDL}
window.aqTdGo=function(i){const L=TDL;if(!L)return;const items=[...L.R,...L.T].filter(x=>x.k!=='aqd'&&x.k!=='aq');const x=items[i];if(x&&x.go)try{x.go()}catch(e){console.error(e)}};
window.aqTdAll=async function(){if(typeof window.tdClaimAll!=='function')return;await window.tdClaimAll();TDL=null;setTimeout(()=>openAQ('today'),900)};

async function pathHtml(){const d=I.roll(I.st()),m=I.MO(),bp=(d.bp&&d.bp.m===m)?d.bp.v:0,got=d.bk[m]||[],tier=Math.min(30,Math.floor(bp/4));const RW=t=>t===30?'🖼️+🎟️':t===20?'🎟️':t===10?'🎫×2':t%5===0?'☯️25':'☯️10';
 if(on()&&typeof window.spHub==='function'&&(!SPH||Date.now()-SPt>60e3)){try{SPH=await window.spHub();SPt=Date.now()}catch(e){}}
 const sp=SPH?`<div class="aq2Trk"><span>❄️</span><div><b>คัมภีร์ฤดูกาล</b><small>ขั้น ${SPH.lv}/60${SPH.can?` · <b style="color:#ffd86a">${SPH.can} ขั้นรอรับ</b>`:''}</small><div class="aqBar"><i style="width:${Math.min(100,SPH.lv/60*100)}%"></i></div></div><button class="aq2Go" onclick="closeM();openSP()">${SPH.can?'🎁 รับ':'เปิด'}</button></div>`:`<div class="aq2Trk"><span>❄️</span><div><b>คัมภีร์ฤดูกาล</b><small>${on()?'โหลดไม่ได้':'ต้องออนไลน์'}</small></div><button class="aq2Go" onclick="closeM();openSP&&openSP()">เปิด</button></div>`;
 const bk=`<div class="aq2Trk"><span>📖</span><div><b>สมุดภารกิจ ${m.slice(5,7)}/${m.slice(0,4)}</b><small>ขั้น <b style="color:#ffd86a">${tier}</b>/30 · ${bp} แต้ม (ขั้นละ 4)</small><div class="aqBar"><i style="width:${tier/30*100}%"></i></div></div></div>`;
 const grid=`<div class="aqBk">${Array.from({length:30},(_,i)=>{const t=i+1,g=got.includes(t),c=bp>=t*4&&!g;return`<button class="${g?'got':c?'can':''} ${t%10?'':'ms'}" ${c?`onclick="aqBk(${t})"`:'disabled'}><b>${t}</b>${g?'✅':RW(t)}</button>`}).join('')}</div>`;
 await x2();
 return`<div class="aq2Grid"><div class="aq2Main"><div class="aqCard"><b>🗺️ เส้นทางของเดือนนี้</b><div class="aqNote">ทุกภารกิจที่ทำเติมทั้ง 2 แถบพร้อมกัน: รายวัน 1 แต้ม · ครบวัน +1 · รายสัปดาห์ 3 แต้ม · จบชีวิต = แต้มคัมภีร์</div>${bk}${sp}</div>${grid}
 <div class="aqRw"><div>สมุดขั้น 10: <b>🎫 ×2</b> · 20: <b>🎟️ 1</b> · 30: <b>🎟️ 1 + กรอบประจำเดือน</b> (หมดเดือนหาไม่ได้อีก) · ขั้นอื่น: กรรม 10–25</div></div></div><div class="aq2Side">${shopHtml()}</div></div>`}

async function webHtml(){const [h0,w0,s0]=await Promise.all([I.hqLoad().catch(()=>{}),I.wbLoad().catch(()=>{}),I.swGet().catch(()=>{}),x2()]);
 const X=X2,cg=X&&X.cg,gq=X&&X.gq;
 const cgH=cg?`<div class="aqCard aq2Cg"><b>🌐 เป้าหมายทั้งเว็บสัปดาห์นี้</b><div class="aqNote">ทุกคนช่วยกันจบชีวิตให้ครบ ${F(cg.goal)} ชีวิต · ครบแล้วทุกคนที่ร่วมได้ 🎫 ตั๋วธรรมดา 2</div><div class="aqHp aq2CgB"><i style="width:${Math.min(100,cg.n/cg.goal*100)}%"></i></div><div class="aqNote">${F(cg.n)} / ${F(cg.goal)} ชีวิต${cg.me?' · คุณร่วมแล้ว ✅':' · จบชีวิต 1 ครั้งเพื่อร่วม'}</div>${cg.n>=cg.goal&&cg.me?(cg.cl?'<div class="aqNote">✅ รับแล้ว</div>':`<button class="pbtn" style="width:100%" onclick="aqCgClaim()">🎁 รับรางวัลทั้งเว็บ</button>`):''}</div>`:`<div class="aqCard"><b>🌐 เป้าหมายทั้งเว็บ</b><div class="aqNote">${on()?'โหลดไม่ได้':'ต้องออนไลน์'}</div></div>`;
 const gqH=gq?`<div class="aqCard"><b>🏯 ภารกิจกลุ่ม${gq.nm?' · '+E(gq.nm):''}</b><div class="aqNote">สมาชิก ${gq.m} คนช่วยกันจบชีวิตให้ครบ ${gq.goal} ชีวิตในสัปดาห์นี้ · ครบแล้วคนที่ร่วมได้ 🎫 1</div><div class="aqBar"><i style="width:${Math.min(100,gq.n/gq.goal*100)}%"></i></div><div class="aqNote">${gq.n}/${gq.goal} · คุณช่วยไป ${gq.me} ชีวิต</div>${gq.n>=gq.goal&&gq.me?(gq.cl?'<div class="aqNote">✅ รับแล้ว</div>':`<button class="pbtn" style="width:100%" onclick="aqGqClaim()">🎁 รับรางวัลกลุ่ม</button>`):''}</div>`:`<div class="aqCard"><b>🏯 ภารกิจกลุ่ม</b><div class="aqNote">เข้ากลุ่มแล้วจะได้ภารกิจร่วมกันทุกสัปดาห์ (หน้าแรก → 👥 กลุ่ม)</div></div>`;
 const nav=`<div class="aq2Nav">${[['aqWHq','⚡ ประกาศิต'],['aqWWb','🐉 บอสโลก'],['aqWSw','⚔️ ศึกสำนัก'],['aqWCg','🌐 ทั้งเว็บ']].map(([i,t])=>`<button onclick="document.getElementById('${i}').scrollIntoView({behavior:'smooth',block:'start'})">${t}</button>`).join('')}</div>`;
 return`${nav}<div class="aq2Web"><section id="aqWHq">${I.hqHtml()}</section><section id="aqWWb">${I.wbHtml()}</section><section id="aqWSw"><div class="aqCard"><b>⚔️ ศึกสำนักประจำเดือน</b>${I.swHtml()}</div></section><section id="aqWCg">${cgH}${gqH}</section></div>`}
window.aqCgClaim=async()=>{try{const j=await api('aq',{o:'cgc'});if(j&&j.ok){pop('🌐','เป้าหมายทั้งเว็บสำเร็จ!',I.tkTx(j.f,0),1);journey('🌐','ร่วมทำเป้าหมายทั้งเว็บสำเร็จ')}else toast(j&&j.dup?'รับไปแล้ว':j&&j.err==='none'?'ต้องจบชีวิตสัปดาห์นี้อย่างน้อย 1 ครั้งก่อน':'ยังไม่ครบเป้า')}catch(e){toast('รับไม่สำเร็จ')}await x2(1);openAQ('web')};
window.aqGqClaim=async()=>{try{const j=await api('aq',{o:'gqc'});if(j&&j.ok){pop('🏯','ภารกิจกลุ่มสำเร็จ!',I.tkTx(j.f,0),1);journey('🏯','ภารกิจกลุ่มประจำสัปดาห์สำเร็จ')}else toast(j&&j.dup?'รับไปแล้ว':j&&j.err==='few'?'ต้องช่วยจบชีวิตอย่างน้อย 1 ครั้ง':'ยังไม่ครบเป้า')}catch(e){toast('รับไม่สำเร็จ')}await x2(1);openAQ('web')};

function colHtml(){const d=I.st(),L=d.L||{},c=chS(),J=LSg('murim_aqj',[])||[],own=(()=>{try{return frGet().own||[]}catch(e){return[]}})();
 const nLg=I.LG.filter(g=>d.lgg[g.id]).length,nSec=I.SEC.filter(s=>d.sec[s.id]).length,nCh=Object.keys(c.done||{}).length;
 const badges=[['⚡','ผู้พิชิตประกาศิตฟ้า',own.includes('f_hq1')],['🌩️','ผู้ตามรอยฟ้า',own.includes('f_hq2')],['🐉','ผู้ปลิดชีพบอสโลก',own.includes('f_wb1')],['🏹','นักล่า 3 อันดับแรก',own.includes('f_wb2')],['⚔️','สำนักผู้ชนะ',own.some(x=>/^f_sw/.test(x))],['❓','ผู้รู้ความลับฟ้า',own.includes('f_aq_sec')]];
 const me=`<div class="aqCard"><b>🧭 เส้นทางของฉัน</b><div class="aq2Me"><div><b>${nLg}/${I.LG.length}</b><span>สายตำนาน</span></div><div><b>${nSec}/${I.SEC.length}</b><span>ภารกิจลับ</span></div><div><b>${nCh}</b><span>เส้นเรื่องที่จบ</span></div><div><b>${X2&&X2.stk?X2.stk.b:'–'}</b><span>ต่อเนื่องสูงสุด</span></div></div>
  <div class="aq2Bd">${badges.map(b=>`<span class="${b[2]?'on':''}" title="${E(b[1])}">${b[0]}<small>${E(b[1])}</small></span>`).join('')}</div>
  ${J.length?`<div class="aq2Log">${J.slice(0,12).map(x=>`<div><i>${x.ic}</i><span>${E(x.x)}</span><small>${new Date(x.t).toLocaleDateString('th-TH',{day:'numeric',month:'short'})}</small></div>`).join('')}</div>`:'<div class="aqNote">ทำเส้นเรื่อง เป้าหมายทั้งเว็บ หรือภารกิจกลุ่มให้จบ แล้วจะถูกจารึกที่นี่</div>'}</div>`;
 const lg=`<div class="aq2Sec"><h4>🏆 สายตำนาน <small>${nLg}/${I.LG.length}</small></h4>${I.LG.map(g=>{const v=Math.min(g.n,g.v(L)),ok=d.lgg[g.id];return`<div class="aqQ ${ok?'ok':''}"><span class="i">${ok?'✓':g.ic}</span><div class="m"><b>${g.t}</b><small>${g.d} · <b style="display:inline;color:#ffd86a">${v}/${g.n}</b><br>🎁 ${[g.fr?'🖼️ '+((frOf(g.fr)||{}).n||''):'',g.k?'กรรม '+g.k:'',g.g?`🎟️ ตั๋วทอง ${g.g}`:''].filter(Boolean).join(' + ')}</small><div class="aqBar"><i style="width:${v/g.n*100}%"></i></div></div></div>`}).join('')}</div>`;
 const sec=`<div class="aq2Sec"><h4>❓ ภารกิจลับ <small>${nSec}/${I.SEC.length}</small></h4><div class="aqSecG">${I.SEC.map(s=>d.sec[s.id]?`<div class="aqSec ok"><div class="q">🔓</div><b>${s.t}</b><small>${s.d}</small></div>`:`<div class="aqSec"><div class="q">🔒</div><b>? ? ?</b><small>ยังเป็นความลับของฟ้า</small></div>`).join('')}</div><div class="aqRw"><div>ทุกข้อ: กรรม 30 + 🎫 1 · ครบ ${I.SEC.length} ข้อ: กรอบผู้รู้ความลับฟ้า</div></div></div>`;
 return`<button class="aq2Back" onclick="openAQ('today')">← กลับหน้าภารกิจ</button><div class="aq2Grid"><div class="aq2Main">${me}${sec}</div><div class="aq2Side">${lg}</div></div>`}

window.openAQ=async function(tab){if(tab)TAB=MAP[tab]||TAB;const jump=JUMP[tab];const T=TAB;
 const put=h=>{if(T!==TAB)return;const st=$('modal')&&$('modal').dataset.k==='aq'?($('modal').querySelector('.aq2Body')||{}).scrollTop:0;modal(shell(`<div class="aq2Body" data-t="${T}">${h}</div>`,'t-'+T),'aq');
  try{const b=$('modal').querySelector('.aq2Body');if(b&&st&&$('modal').dataset.k==='aq')b.scrollTop=st}catch(e){}try{islChipOff('aqc')}catch(e){}};
 if(T==='today'){put(todayHtml());const a=x2(),b=tdLoad();await Promise.all([a,b]);if(TAB==='today'&&$('modal').dataset.k==='aq')put(todayHtml())}
 else if(T==='path'){put(load());const h=await pathHtml();if($('modal').dataset.k==='aq')put(h)}
 else if(T==='web'){put(load('กำลังเปิดฟ้า…'));const h=await webHtml();if($('modal').dataset.k==='aq'){put(h);if(jump)setTimeout(()=>{try{$(jump).scrollIntoView({block:'start'})}catch(e){}},60)}}
 else if(T==='col'){put(colHtml());await x2();if($('modal').dataset.k==='aq'&&TAB==='col')put(colHtml())}};

// สมุดตำนาน → ปุ่มไปหน้าสะสม
new MutationObserver(()=>{try{const m=$('modal');if(!m||m.dataset.k!=='book'||m.querySelector('.aq2BkB'))return;const h=m.querySelector('h3');if(h)h.insertAdjacentHTML('afterend','<button class="pbtn aq2BkB" style="width:100%;margin:4px 0 8px" onclick="openAQ(\'col\')">🏆 สายตำนาน · ภารกิจลับ · เส้นทางของฉัน</button>')}catch(e){}}).observe($('modal')||document.body,{childList:true});

{const st=document.createElement('style');st.textContent=`
#modal[data-k="aq"] .aq2Tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 10px;padding:4px;border-radius:14px;background:#00000040;border:1px solid #ffffff14}
#modal[data-k="aq"] .aq2Tabs button{position:relative;display:flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:6px 4px;border:0;border-radius:11px;background:transparent;color:#d8ceb8;font:inherit;font-size:13.5px;font-weight:700;transition:background-color var(--tx-s,120ms) var(--tx-ez,ease),color var(--tx-s,120ms)}
#modal[data-k="aq"] .aq2Tabs button span{font-size:16px}#modal[data-k="aq"] .aq2Tabs button.on{background:linear-gradient(135deg,#ffe48a,#e0a020);color:#2a1a00;box-shadow:0 3px 12px #e8b83a44}
#modal[data-k="aq"] .aq2Dot{position:absolute;top:6px;right:8px;width:8px;height:8px;border-radius:50%;background:#ff4a3a;box-shadow:0 0 0 2px #171a2a}
#modal[data-k="aq"] .aq2Col{flex:none;margin-right:30px;padding:7px 11px;border-radius:999px;border:1px solid #e8b83a66;background:#e8b83a18;color:#ffd86a;font:inherit;font-size:12.5px;font-weight:700;min-height:36px}#modal[data-k="aq"] .aq2Col.on{background:#e8b83a;color:#2a1a00}
#modal[data-k="aq"] .aq2Sec{margin:0 0 6px}#modal[data-k="aq"] .aq2Sec h4{display:flex;align-items:baseline;gap:8px;margin:10px 2px 4px;font-size:14.5px;color:#ffe7a8}#modal[data-k="aq"] .aq2Sec h4 small{margin-left:auto;font-weight:normal;font-size:11.5px;color:#b8ae98}
#modal[data-k="aq"] .aq2Go{flex:none;align-self:center;padding:6px 10px;min-height:34px;border-radius:999px;border:1px solid #e8b83a77;background:#e8b83a1c;color:#ffd86a;font:inherit;font-size:12px;font-weight:700;white-space:nowrap;cursor:pointer}
#modal[data-k="aq"] .aq2Of{margin:6px 0;padding:8px;border-radius:12px;border:1px dashed #ffffff26;background:#ffffff06}#modal[data-k="aq"] .aq2Of button{display:flex;align-items:center;gap:8px;width:100%;margin-top:5px;padding:7px 9px;border-radius:10px;border:1px solid #ffffff1a;background:#ffffff0a;color:#efe6d2;font:inherit;text-align:left;min-height:40px}
#modal[data-k="aq"] .aq2Of button[disabled]{opacity:.5}#modal[data-k="aq"] .aq2Of span{font-size:18px}#modal[data-k="aq"] .aq2Of b{flex:1;min-width:0;font-size:12.5px;font-weight:600}#modal[data-k="aq"] .aq2Of small{color:#b8ae98;font-size:11px;white-space:nowrap}
#modal[data-k="aq"] .aq2Stk{display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center}#modal[data-k="aq"] .aq2Stk b{display:block;color:#ffd86a}#modal[data-k="aq"] .aq2Stk small{color:#b8ae98;font-size:11.5px}#modal[data-k="aq"] .aq2Stk .aqNote{grid-column:1/-1}
#modal[data-k="aq"] .aq2Flame{display:flex;gap:4px}#modal[data-k="aq"] .aq2Flame i{width:14px;height:20px;border-radius:7px 7px 4px 4px;background:#ffffff14}#modal[data-k="aq"] .aq2Flame i.on{background:linear-gradient(#ffe48a,#ff7a2a)}
#modal[data-k="aq"] .aq2ChH{display:flex;align-items:center;gap:10px}#modal[data-k="aq"] .aq2ChH>span{font-size:26px}#modal[data-k="aq"] .aq2ChH div{flex:1;min-width:0}#modal[data-k="aq"] .aq2ChH b{display:block;color:#ffe7a8}#modal[data-k="aq"] .aq2ChH small{color:#b8ae98;font-size:11.5px}#modal[data-k="aq"] .aq2ChH em{font-style:normal;font-size:11.5px;color:#ffd86a}
#modal[data-k="aq"] .aq2Steps{display:flex;align-items:center;gap:4px;margin:8px 0}#modal[data-k="aq"] .aq2Steps i{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:800;background:#ffffff14;color:#b8ae98}#modal[data-k="aq"] .aq2Steps i.dn{background:#3aa860;color:#fff}#modal[data-k="aq"] .aq2Steps i.now{background:#e8b83a;color:#2a1a00}#modal[data-k="aq"] .aq2Steps u{flex:1;height:2px;background:#ffffff1c;text-decoration:none}
#modal[data-k="aq"] .aq2ChL{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;margin-top:6px}#modal[data-k="aq"] .aq2ChL button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:9px;border-radius:12px;border:1px solid #ffffff1c;background:#ffffff0a;color:#efe6d2;font:inherit;text-align:left;min-height:44px}
#modal[data-k="aq"] .aq2ChL span{font-size:20px}#modal[data-k="aq"] .aq2ChL b{font-size:13px}#modal[data-k="aq"] .aq2ChL small{font-size:11px;color:#b8ae98}
#modal[data-k="aq"] .aq2All{display:block;width:100%!important;max-width:none!important;margin:2px 0 6px}#modal[data-k="aq"] .aq2All[disabled]{opacity:.5}
#modal[data-k="aq"] .aq2Td{display:flex;align-items:center;gap:9px;width:100%;margin:0 0 6px;padding:8px 9px;min-height:44px;border-radius:12px;border:1px solid #ffffff17;background:#ffffff08;color:#efe6d2;font:inherit;text-align:left;cursor:pointer}#modal[data-k="aq"] .aq2Td span{font-size:19px;flex:none}#modal[data-k="aq"] .aq2Td b{font-size:13px;font-weight:600;flex:none;max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#modal[data-k="aq"] .aq2Td small{flex:1;min-width:0;font-size:11px;color:#b8ae98;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#modal[data-k="aq"] .aq2Td em{flex:none;font-style:normal;font-size:11.5px;padding:3px 8px;border-radius:999px;border:1px solid #ffffff26}#modal[data-k="aq"] .aq2Td.dn{opacity:.5}
#modal[data-k="aq"] .aq2Trk{display:flex;align-items:center;gap:10px;margin:8px 0 0}#modal[data-k="aq"] .aq2Trk>span{font-size:24px;flex:none}#modal[data-k="aq"] .aq2Trk>div{flex:1;min-width:0}#modal[data-k="aq"] .aq2Trk b{color:#fff3d8;font-size:13.5px}#modal[data-k="aq"] .aq2Trk small{display:block;color:#b8ae98;font-size:11.5px}
#modal[data-k="aq"] .aq2PxG h5{margin:10px 0 5px;font-size:12.5px;color:#ffe7a8}#modal[data-k="aq"] .aq2PxL{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:6px}
#modal[data-k="aq"] .aq2PxL button{display:flex;flex-direction:column;align-items:center;gap:1px;padding:8px 4px;min-height:44px;border-radius:12px;border:1px solid #ffffff1a;background:#ffffff08;color:#efe6d2;font:inherit;text-align:center}#modal[data-k="aq"] .aq2PxL span{font-size:20px}#modal[data-k="aq"] .aq2PxL b{font-size:11.5px;font-weight:600;line-height:1.25}#modal[data-k="aq"] .aq2PxL small{font-size:10.5px;color:#b8ae98}
#modal[data-k="aq"] .aq2PxL button.own{border-color:#5ad07a66}#modal[data-k="aq"] .aq2PxL button.eq{background:#3aa86026;border-color:#5ad07a}#modal[data-k="aq"] .aq2PxL button[disabled]{opacity:.55}
#modal[data-k="aq"] .aq2Nav{position:sticky;top:0;z-index:2;display:flex;gap:6px;overflow-x:auto;padding:4px 0 8px;background:linear-gradient(#171a2a 70%,transparent);scrollbar-width:none}#modal[data-k="aq"] .aq2Nav::-webkit-scrollbar{display:none}#modal[data-k="aq"] .aq2Nav button{flex:none;padding:6px 11px;min-height:34px;border-radius:999px;border:1px solid #ffffff22;background:#ffffff0a;color:#d8ceb8;font:inherit;font-size:12px;font-weight:700}
#modal[data-k="aq"] .aq2Web section{scroll-margin-top:52px}#modal[data-k="aq"] .aq2CgB{height:12px}#modal[data-k="aq"] .aq2CgB i{background:linear-gradient(90deg,#2a8ad0,#7ad0ff)!important}
#modal[data-k="aq"] .aq2Me{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}#modal[data-k="aq"] .aq2Me div{padding:7px 4px;border-radius:11px;background:#ffffff0b;text-align:center}#modal[data-k="aq"] .aq2Me b{display:block;color:#ffd86a;font-size:15px}#modal[data-k="aq"] .aq2Me span{font-size:10.5px;color:#b8ae98}
#modal[data-k="aq"] .aq2Bd{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}#modal[data-k="aq"] .aq2Bd span{display:flex;flex-direction:column;align-items:center;width:64px;padding:6px 2px;border-radius:11px;background:#ffffff08;font-size:20px;filter:grayscale(1);opacity:.4}#modal[data-k="aq"] .aq2Bd span.on{filter:none;opacity:1;background:#e8b83a1c}#modal[data-k="aq"] .aq2Bd small{font-size:9.5px;line-height:1.2;text-align:center;color:#d8ceb8}
#modal[data-k="aq"] .aq2Log div{display:flex;gap:8px;align-items:center;padding:5px 0;border-top:1px solid #ffffff0f;font-size:12px}#modal[data-k="aq"] .aq2Log i{font-style:normal}#modal[data-k="aq"] .aq2Log span{flex:1;min-width:0}#modal[data-k="aq"] .aq2Log small{color:#b8ae98;font-size:10.5px}
#modal[data-k="aq"] .aq2Back{margin:0 0 6px;padding:6px 10px;min-height:34px;border-radius:999px;border:1px solid #ffffff22;background:#ffffff0a;color:#d8ceb8;font:inherit;font-size:12px}
#modal[data-k="aq"] .aqQ .aq2Go{margin-left:2px}
@media(max-width:420px){#modal[data-k="aq"] .aqQ{flex-wrap:wrap}#modal[data-k="aq"] .aqQ .aq2Go{margin-left:50px}#modal[data-k="aq"] .aq2Me{grid-template-columns:repeat(2,1fr)}}
@media(min-width:1000px){
 body.desk #modal[data-k="aq"]{width:min(1120px,calc(100vw - 48px))!important;max-width:none!important}
 body.desk #modal[data-k="aq"] .aq2Grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:16px;align-items:start}
 body.desk #modal[data-k="aq"] .aq2Side{position:sticky;top:0}
 body.desk #modal[data-k="aq"] .aq2Web{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}
 body.desk #modal[data-k="aq"] .aq2Nav{display:none}
 body.desk #modal[data-k="aq"] .aq2Tabs{max-width:520px}}
@media(prefers-reduced-motion:reduce){#modal[data-k="aq"] .aq2Tabs button{transition:none}}`;document.head.appendChild(st)}
setTimeout(()=>{x2()},6000);
window._aq2={x2,offers,chS,CH,PXD};
try{wReady('aq2')}catch(e){}
})();
