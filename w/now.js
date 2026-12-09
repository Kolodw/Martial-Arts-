// ============================================================
// /w/now.js 🌟 หน้า "ชีวิตนี้" + ⚙️ ตั้งค่าความอลังการ + 🧹 กรองบันทึก + 💡 ป้ายแนะนำครั้งแรก (โหลดใน BLOCK 347 · รอ window._myth)
//  ปุ่มเดียวในเมนู ☰ แทนปุ่มของ will/body/rank/dh/team/tourn/godx · บอกจำนวน "รอให้ทำ"
//  สรุป: ปณิธาน/ท่า · ภาค+ตัวร้าย+เบาะแสหลังม่าน · ทีม · บัญชีฟ้าดิน · กายพิเศษ (ปลดผนึก) · อาวุธคู่ชีพ · ทัวร์ค้าง · ศาลเจ้า · ลิงก์ บ้านตระกูล/ปฏิทิน/ต้นตระกูล
//  ⚙️ LS murim_cine full|short|off (ฉากเต็มจอ ใน will.js cnext) · murim_evf 0.5|1|1.6 (ความถี่เหตุการณ์ชุดนี้ _myth.fq) · murim_dhop (ฉากเปิด)
//  🧹 LS murim_fc {tm,rk,bd,cw,dm,gx}=0 ซ่อนบรรทัดที่ขึ้นต้นด้วย <!--fc:xx--> (H.filter feed)
//  💡 _myth.tip(คีย์,ไอคอน,หัว,ข้อความ) ขึ้นป้ายครั้งเดียวต่อเครื่อง (LS murim_tips)
// ============================================================
var MOH=f=>{const H=window._moh||(window._moh=(()=>{const F=[];let t=0;const run=()=>{t=0;for(const g of F){try{g()}catch(e){}}};let mo=null;const hook=()=>{const m=document.getElementById('modal');if(m&&m!==mo){mo=m;ob.observe(m,{childList:true,subtree:true})}};const ob=new MutationObserver(()=>{hook();if(!t)t=setTimeout(run,0)});const st=()=>{try{ob.observe(document.body,{childList:true});hook()}catch(e){}};if(document.body)st();else document.addEventListener('DOMContentLoaded',st);return{on:g=>F.push(g),n:()=>F.length}})());H.on(f)}; // 👁️ ตัวเฝ้าหน้าต่างรวมตัวเดียว (แทนตัวเฝ้าแยกของแต่ละระบบ · now/tree/gdmap/scard)
try{(()=>{const M=window._myth;if(!M||window._now)return;
try{if(typeof LANG!=='undefined'&&LANG==='en')wLoad('en2').then(()=>{try{i18nTree(document.body)}catch(e){}},()=>{})}catch(e){}
const {E,N,alive,CN,LSg,LSs}=M;
const $=id=>document.getElementById(id);
const T=(th,en)=>{try{return LANG==='en'?en:th}catch(e){return th}};
// ---------- 💡 ป้ายแนะนำ ----------
M.tip=(k,ic,h,t)=>{try{const T=LSg('murim_tips',{})||{};if(T[k])return;T[k]=1;LSs('murim_tips',T);setTimeout(()=>{try{island({big:1,ic,h:'💡 '+h,t,kind:'info',ms:9000})}catch(e){}},900)}catch(e){}};
// ---------- 🧹 กรองบันทึก ----------
const FCN={tm:['👥','คำพูดสหาย'],cw:['🗡️','เสียงอาวุธคู่ชีพ'],rk:['📜','ข่าวหอบัญชี'],bd:['🩸','ลางกายพิเศษ'],dm:['😈','เสียงกระซิบมาร'],gx:['⛩️','ข่าวศาลเจ้า']};
const FC=()=>LSg('murim_fc',{})||{};
H.filter('feed','now',a=>{try{const m=/^<!--fc:(\w+)-->/.exec((a&&a.html)||'');if(m&&FC()[m[1]]===0)return null}catch(e){}return a});
// ---------- สรุป ----------
function todo(){const L=[];try{const w=M.wl();if(CN()&&!w.p&&(S.age|0)>=15)L.push('ตั้งปณิธาน');if((w.ins||[]).length>=2&&(w.sig|0)<3)L.push('คิดค้นท่าไม้ตาย')}catch(e){}
 try{const K=S._rk&&window._rk&&window._rk.rk();if(K&&K.p&&(S.age|0)>K.cy)L.push('ท้าดวลบัญชีฟ้าดิน')}catch(e){}
 try{const b=S._bdy;if(b&&b.aw&&b.sl)L.push('ปลดผนึกกายพิเศษ')}catch(e){}
 try{const t=S._trn;if(t&&!t.done&&!t.out)L.push('ศึกชิงเจ้ายุทธภพค้างอยู่')}catch(e){}
 try{const G=S._gx;if(G&&G.fa>=60&&M.W()==='god')L.push('แสงศรัทธาพอใช้')}catch(e){}return L}
const row=(ic,h,d,btn,fn)=>`<div class="nwR"><i>${ic}</i><div><b>${h}</b><small>${d}</small></div>${btn?`<button class="gbtn" onclick="${fn}">${btn}</button>`:''}</div>`;
let TAB='sum';
function open(tab){TAB=tab||TAB;if(!S||!S.alive)TAB='set';const td=todo();let b='';
 if(TAB==='sum'){const w=M.wl(),P=M.PATHS[w.p],a=S.age|0;
  b+=td.length?`<div class="nwTd">⚡ รอให้ทำ: ${td.map(E).join(' · ')}</div>`:'';
  if(M.HUM())b+=row(P?P.ic:'✍️',CN()?(P?'ปณิธาน'+P.n+' · ขั้น '+M.stOf(w.v):'ยังไม่ตั้งปณิธาน'):'ท่าไม้ตาย',`✨ เศษความเข้าใจ ${(w.ins||[]).length} · ✍️ ท่าไม้ตาย ${M.sigs().length}/3${w.cr?' · 💢 รอยร้าว '+w.cr+'/3':''}`,'เปิด',"closeM();setTimeout(()=>_myth.open(),120)");
  try{const d=S._dh;if(d){const bs=d.boss;b+=row('📺',`ภาค ${(d.arc|0)+1}`,`${E(bs?('ตัวร้าย '+bs.n+' «'+bs.e+'»'+(bs.done==='w'?' · ล้มแล้ว':bs.done==='e'?' · หนีไป':'')):'ยังไม่มีตัวร้ายประจำภาค')}${S._vl&&!S._vl.rv?` · 🎭 เบาะแส ${S._vl.c}/4`:S._vl&&S._vl.rv?' · 🎭 '+E(S._vl.who||''):''}`,'','')}}catch(e){}
  try{const T=S._tmz;if(T&&T.L.length)b+=row('👥','ทีมร่วมทาง',T.L.map(m=>m.ic+' '+E(m.n)+(m.dead?' 🕯️':' '+m.b)).join(' · '),'ดูทีม',"closeM();setTimeout(()=>_tm.open(),120)")}catch(e){}
  try{if(CN()&&a>=10&&window._rk){const K=_rk.rk();b+=row('📜','บัญชีฟ้า-ดิน-มนุษย์',K.p?`อันดับ ${K.p}${K.top&&K.top<K.p?' · ดีสุด '+K.top:''}${a>K.cy?' · ปีนี้ท้าได้':''}`:'ยังไม่ติดบัญชี','เปิด',"closeM();setTimeout(()=>_rk.open(),120)")}}catch(e){}
  try{const bd=S._bdy;if(bd&&bd.aw){const B=_body.BODY[bd.k];b+=row(B.ic,B.n,bd.sl?'ผนึกไว้ · ปลดแล้วแรงกว่าเดิม 30%':'ตื่นเต็มที่',bd.sl?'ปลดผนึก':'',"_body.unseal()")}}catch(e){}
  try{const d=window._body&&_body.cw();if(d&&S._cw)b+=row('🗡️',E(d.n)+(d.sn?' · '+E(d.sn):''),`อาวุธคู่ชีพ ขั้น ${d.lv}/9${d.bl?' · ยังไม่ยอมรับคุณ':''} · ตามมาแล้ว ${(d.lives||[]).length} ชาติ`,'','')}catch(e){}
  try{const t=S._trn;if(t&&!t.done&&!t.out)b+=row('🏟️','ศึกที่ค้างอยู่','รอบต่อไปรออยู่','ไปต่อ',"closeM();setTimeout(()=>_trn.open(),120)")}catch(e){}
  try{if(M.W()==='god'&&S._gx)b+=row('⛩️','ศาลเจ้าของคุณ',`ผู้ศรัทธา ${N(S._gx.fol)} · ✨ ${N(S._gx.fa)}${S._gw&&!S._gw.end?' · ⚔️ สงครามเทพ':''}`,'เปิด',"closeM();setTimeout(()=>_gx.open(),120)")}catch(e){}
  b+=`<div class="nwQ">${window._idl?`<button onclick="closeM();setTimeout(()=>_idl.hub('home'),120)">🏡 บ้านตระกูล</button>`:''}${window.calOpen?`<button onclick="closeM();setTimeout(()=>calOpen('ev'),120)">📅 ปฏิทิน</button>`:''}${window.treeOpen?`<button onclick="closeM();setTimeout(treeOpen,120)">🌳 ต้นตระกูล</button>`:''}</div>`}
 else{const cm=LSg('murim_cine','full'),fq=+LSg('murim_evf',1),fc=FC(),op=LSg('murim_dhop',1)!==0;
  const seg=(k,cur,L)=>`<div class="nwSg">${L.map(([v,t])=>`<button class="${String(cur)===String(v)?'on':''}" onclick="_now.set('${k}','${v}')">${t}</button>`).join('')}</div>`;
  b=`${window._pace2?_pace2.seg():''}<h4>🎬 ฉากเต็มจอ (ตะโกนชื่อท่า อาณาเขต ฯลฯ)</h4>${seg('cine',cm,[['full',T('เต็มจอ','Full')],['short',T('สั้น','Short')],['off',T('ไม่แสดง','Off')]])}
  <h4>🎞️ ฉากเปิดต้นชีวิต</h4>${seg('op',op?1:0,[[1,T('แสดง','On')],[0,T('ไม่แสดง','Off')]])}
  <h4>🎲 ความถี่เหตุการณ์ชุดใหม่ (สหาย ตัวร้าย ผู้ล่ากาย ทัวร์ ฯลฯ)</h4>${seg('evf',fq,[[0.5,T('ห่างๆ','Low')],[1,T('ปกติ','Normal')],[1.6,T('ถี่','High')]])}
  <h4>🧹 แสดงในบันทึก</h4><div class="nwFc">${Object.keys(FCN).map(k=>`<button class="${fc[k]===0?'':'on'}" onclick="_now.fc('${k}')">${FCN[k][0]} ${FCN[k][1]}</button>`).join('')}</div>
  <button class="gbtn" style="width:100%;margin-top:8px" onclick="_now.tipsReset()">💡 แสดงป้ายแนะนำทั้งหมดอีกครั้ง</button>${window._lsg?_lsg.card():''}`}
 modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="nwW"><h3>🌟 ชีวิตนี้</h3><div class="nwTb">${[['sum','📋 สรุป'],['set','⚙️ ตั้งค่า']].map(([k,n])=>`<button class="${TAB===k?'on':''}" onclick="_now.open('${k}')">${n}</button>`).join('')}</div>${b}</div>`,'now')}
function set(k,v){if(k==='read'&&window._pace2)_pace2.set(v);if(k==='cine')LSs('murim_cine',v);if(k==='evf')LSs('murim_evf',+v);if(k==='op')LSs('murim_dhop',+v);open('set')}
function fc(k){const o=FC();o[k]=o[k]===0?1:0;LSs('murim_fc',o);open('set')}
H.on('menu','now',m=>{try{if(!alive())return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.nwMB'))return;const td=todo();
 g.insertAdjacentHTML('afterbegin',`<button class="opt nwMB" onclick="closeM();setTimeout(()=>_now.open('sum'),120)">🌟 ชีวิตนี้${td.length?` <b class="nwBd">${td.length}</b>`:''}<small>${td.length?E(td.slice(0,2).join(' · ')):'ปณิธาน ท่าไม้ตาย ทีม ภาค บัญชี ตั้งค่า'}</small></button>`+(nLives()>=1?`<button class="opt nwMX" onclick="closeM();setTimeout(()=>_now.extra(),120)">🌟 ระบบเสริม<small>บ้านตระกูล · ตลาด · ฤดูกาล · ปฏิทิน · แผนที่ศึก</small></button>`:''))}catch(e){}});
window._now={open,set,fc,todo,extra,xgo,tipsReset(){LSs('murim_tips',{});try{toast('💡 ป้ายแนะนำจะขึ้นใหม่เมื่อเจอแต่ละระบบ')}catch(e){}}};

// ---------- 🌟 ระบบเสริม (เมนูหน้าแรก · แทนปุ่มแยกของ season/idle/cal/tree ที่เคยห่อ openTitleMenu) ----------
// 🌟 ระบบเสริม: ปลดทีละขั้นตามจำนวนชีวิตที่จบ (คนใหม่ไม่โดนเทใส่ทีเดียว) · ปลดใหม่แจ้งตอนเริ่มชีวิต · ป้าย "ใหม่" จนกว่าจะกดเข้า
//  [ไอคอน, ชื่อ, ตัวแปรที่ต้องมี, คำสั่ง, ชื่ออังกฤษ, ปลดเมื่อจบครบกี่ชีวิต, คำอธิบาย, คำอธิบายอังกฤษ]
const XB=[['🏡','บ้านตระกูล','_idl',"_idl.hub('home')",'Family Home',1,'ชีวิตเดินต่อตอนปิดเกม · ต้นไม้ชะตา · ส่งคนเดินทาง','Idle life · fate tree · travel'],
 ['🌳','ต้นตระกูลข้ามชาติ','treeOpen',"treeOpen()",'Family Tree',1,'ทุกชีวิตที่จบต่อกันเป็นต้นไม้','Every life joined as one tree'],['📖','นิยายชีวิต','lnovOpen',"lnovOpen()",'Life Novels',1,'ชีวิตที่จบแล้วเรียบเรียงเป็นนิยาย แชร์ได้','Finished lives retold as novels'],['📊','สถิติของฉัน','pstOpen',"pstOpen()",'My Stats',1,'ตายเพราะอะไรบ่อย ชอบเลือกทางไหน','How you die, how you choose'],['🏝️','ติดเกาะ','isleOpen',"isleOpen()",'Castaway',0,'เอาตัวรอดบนเกาะร้างทะเลไทย','Survive a deserted Thai island'],['⏳','ถ้าตอนนั้นเลือกอีกทาง','altOpen',"altOpen()",'What If',1,'ย้อนไปจุดหักมุมของชีวิตล่าสุด','Rewind to a turning point'],['📜','นิยายต่อกัน','cnovOpen',"cnovOpen()",'Shared Story',0,'เขียนต่อวันละบรรทัด ครบแล้วกลายเป็นเหตุการณ์','One line a day, becomes an event'],['💌','จดหมายถึงคนแปลกหน้า','letterOpen',"letterOpen()",'Letter to a Stranger',1,'ส่งถึงคนที่เพิ่งเกิด อ่านตอนอายุ 18','Read by a newborn at 18'],['⚔️','ศึกวิญญาณบรรพชน','spiritOpen',"spiritOpen()",'Ancestor Duels',2,'ชีวิตที่จบแล้วประลองกันเองรายวัน','Your past lives duel daily'],['🏠','ตู้โชว์บ้าน · สมุดเยี่ยม','homeOpen',"homeOpen()",'Home Showcase',1,'ให้เพื่อนมาดูของสะสมและเซ็นสมุด','Friends visit and sign'],['🗺️','แผนที่ชีวิต','lmapOpen',"lmapOpen()",'Life Map',1,'ทุกอย่างที่เก็บได้ในหน้าเดียว','Every collection in one page'],['🗝️','ห้องลับ','eggOpen',"eggOpen()",'Secret Room',0,'ความลับ 7 อย่างซ่อนทั่วเว็บ','7 secrets hidden around'],['🌦️','บรรยากาศ','x4Set',"x4Set()",'Ambience',0,'ท้องฟ้าตามเวลาจริง · ฝนจริง · ดนตรีตามอารมณ์','Real sky, rain, mood music'],
 ['🏮','ตลาดยุทธภพ','_mkt',"_mkt.open('mk')",'Jianghu Market',2,'ของตกทอด · วิญญาณรับจ้าง · สายเลือด','Relics · ghosts · bloodlines'],
 ['🗓️','ฤดูกาล','ssnOpen',"ssnOpen()",'Season',3,'ภารกิจสัปดาห์ · เป้าหมายร่วมทั้งเซิร์ฟ','Weekly missions · server goal'],
 ['📅','ปฏิทิน · ทัวร์รายวัน','calOpen',"calOpen('ev')",'Calendar · Daily Cup',3,'เทศกาล · ทัวร์มินิเกมแข่งทั้งเว็บ','Festivals · daily minigame cup'],
 ['🗺️','แผนที่ศึกชิงแดน','_gdmap',"_gdmap.open()",'War Map',5,'สำนักไหนครองแคว้นไหน · ศึกสัปดาห์นี้','Who rules which region'],
 ['🧩','ความลับแต่ละโลก','_wx3',"_wx3.book()",'World Secrets',1,'ไขความลับข้ามชาติ ครบโลกไหนได้พร','Cross-life secrets per world'],
 ['⚙️','ตั้งค่าฉาก · ความถี่','_now',"_now.open('set')",'Scene settings',0,'ฉากเต็มจอ · ความถี่เหตุการณ์ · กรองบันทึก','Cutscenes · event rate · log filter']];
const nLives=()=>{try{return(LS.get('murim_graves',[])||[]).length}catch(e){return 0}};
const xSeen=()=>LSg('murim_xseen',{})||{};
function extra(){const n=nLives(),sn=xSeen();
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🌟 ${T('ระบบเสริม','Extras')}</h3><p class="tag2" style="margin:-4px 0 8px">${T('จบชีวิตแล้ว','Lives finished')} <b>${n}</b> ${T('ชีวิต · ระบบใหม่ปลดเพิ่มตามจำนวนชีวิต','· more unlock as you play')}</p><div class="nwXG">${XB.filter(b=>window[b[2]]).map((b,i)=>{const lk=n<b[5],nw=!lk&&b[5]>0&&!sn[b[2]];
  return `<button class="nwXC${lk?' lk':''}" ${lk?`onclick="toast('🔒 ${T('ปลดเมื่อจบครบ','Unlocks after')} ${b[5]} ${T('ชีวิต','lives')}')"`:`onclick="_now.xgo(${XB.indexOf(b)})"`}><i>${lk?'🔒':b[0]}</i><b>${T(b[1],b[4])}</b><small>${lk?T('จบชีวิตครบ '+b[5]+' ชีวิตเพื่อปลด','Finish '+b[5]+' lives'):T(b[6],b[7])}</small>${nw?'<em>'+T('ใหม่','NEW')+'</em>':''}</button>`}).join('')}</div>`,'nwx')}
function xgo(i){const b=XB[i];if(!b)return;const sn=xSeen();if(!sn[b[2]]){sn[b[2]]=1;LSs('murim_xseen',sn)}closeM();setTimeout(()=>{try{(new Function(b[3]))()}catch(e){console.error('xgo',e)}},120)}
H.on('life','now-unl',()=>{try{const n=nLives(),was=+LSg('murim_xunl',-1);if(was<0){LSs('murim_xunl',n);return}if(n<=was)return;LSs('murim_xunl',n);
 const fresh=XB.filter(b=>b[5]>was&&b[5]<=n&&window[b[2]]);if(!fresh.length)return;
 setTimeout(()=>{try{island({big:1,ic:'🔓',h:T('ปลดล็อกระบบใหม่','New unlock')+': '+fresh.map(b=>b[0]+' '+T(b[1],b[4])).join(' · '),t:T('เปิดดูได้ที่ 🌟 ระบบเสริม หน้าแรก หรือเมนู ☰','Open from 🌟 Extras'),kind:'rainbow',ms:5500})}catch(e){try{toast('🔓 '+fresh.map(b=>b[1]).join(' · '))}catch(x){}}},4200)}catch(e){}});
MOH(()=>{try{const m=document.getElementById('modal');if(!m||m.dataset.k!=='tmenu'||m.querySelector('.nwTB'))return;const g=m.querySelector('.tmgrid,.mgrid');if(!g)return;g.insertAdjacentHTML('beforeend',g.classList.contains('tmgrid')?'<button class="cb nwTB" onclick="closeM();setTimeout(()=>_now.extra(),120)" title="'+T('ฤดูกาล · บ้านตระกูล · ปฏิทิน · ต้นตระกูล','Season · Home · Calendar · Tree')+'"><i>🌟</i>'+T('ระบบเสริม','Extras')+'</button>':'<button class="opt nwTB" onclick="closeM();setTimeout(()=>_now.extra(),120)">🌟 '+T('ระบบเสริม','Extras')+'<small>'+T('ฤดูกาล · บ้านตระกูล · ปฏิทิน · ต้นตระกูล','Season · Home · Calendar · Tree')+'</small></button>')}catch(e){}});
const css=document.createElement('style');css.textContent=`
#modal[data-k="nwx"] .nwXG{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#modal[data-k="nwx"] .nwXC{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;padding:10px 10px 9px;border-radius:12px;border:1px solid rgba(255,220,150,.22);background:linear-gradient(160deg,rgba(255,215,120,.10),rgba(255,255,255,.03));color:inherit;font:inherit;cursor:pointer;min-height:86px}
#modal[data-k="nwx"] .nwXC i{font-style:normal;font-size:24px;line-height:1}
#modal[data-k="nwx"] .nwXC b{font-size:14px}
#modal[data-k="nwx"] .nwXC small{font-size:11.5px;opacity:.72;line-height:1.35}
#modal[data-k="nwx"] .nwXC.lk{filter:grayscale(1);opacity:.55;border-style:dashed}
#modal[data-k="nwx"] .nwXC em{position:absolute;top:6px;right:8px;font-style:normal;font-size:10px;font-weight:700;padding:1px 6px;border-radius:8px;background:#ff6b4a;color:#fff}
#modal[data-k="nwx"] .nwXC:active{transform:scale(.98)}
#modal[data-k="now"] .nwW{display:flex;flex-direction:column;gap:7px}#modal[data-k="now"] h3{margin:0;padding-right:30px}#modal[data-k="now"] h4{margin:8px 0 2px;font-size:.9em}
#modal[data-k="now"] .nwTb,#modal[data-k="now"] .nwSg{display:flex;gap:4px}#modal[data-k="now"] .nwTb button,#modal[data-k="now"] .nwSg button{flex:1;padding:7px 6px;border-radius:14px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:inherit;font-size:.85em;min-height:0}
#modal[data-k="now"] .nwTb button.on,#modal[data-k="now"] .nwSg button.on{background:#e9b949;color:#221;border-color:#e9b949;font-weight:700}
#modal[data-k="now"] .nwTd{padding:7px 9px;border-radius:10px;background:#ff8a5c1f;border:1px solid #ff8a5c66;font-size:.85em}
#modal[data-k="now"] .nwR{display:grid;grid-template-columns:30px 1fr auto;gap:8px;align-items:center;padding:7px 8px;border-radius:10px;background:rgba(255,255,255,.04)}
#modal[data-k="now"] .nwR>i{font-style:normal;font-size:22px;text-align:center}#modal[data-k="now"] .nwR b{display:block;font-size:.92em}#modal[data-k="now"] .nwR small{opacity:.72;font-size:.78em}
#modal[data-k="now"] .nwR .gbtn{padding:5px 10px;min-height:0;font-size:.8em}
#modal[data-k="now"] .nwQ{display:flex;gap:5px}#modal[data-k="now"] .nwQ button{flex:1;padding:7px 4px;border-radius:10px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.04);color:inherit;font-size:.8em;min-height:0}
#modal[data-k="now"] .nwFc{display:grid;grid-template-columns:1fr 1fr;gap:4px}#modal[data-k="now"] .nwFc button{padding:6px;border-radius:9px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.03);color:inherit;opacity:.5;font-size:.82em;min-height:0}
#modal[data-k="now"] .nwFc button.on{opacity:1;border-color:#7ad3c0;background:#7ad3c01a}
.nwMB .nwBd{display:inline-block;min-width:18px;padding:0 5px;border-radius:9px;background:#ff5a5a;color:#fff;font-size:.75em;text-align:center}`;
document.head.appendChild(css);
})()}catch(e){console.error('now.js',e)}
try{wReady('now')}catch(e){}
