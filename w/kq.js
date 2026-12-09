// ============================================================
// /w/kq.js 📜 ดูระดับพลังและโลกให้ง่าย (บอสสั่ง 9 ธ.ค. · ร่างบนแคนวาส "ร่าง: ระดับพลังและคัมภีร์โลก") · ทุกโลก ทุกโหมด ทุกโลกย่อย
//  1) แถบหัว: บรรทัด #kqNx ใต้แถบทะลวง "📜 4/8 → ขั้นถัดไป · พลัง 880/2,200" (ติดเงื่อนไขข้ามโลก = บอกว่าติดอะไร)
//     แตะ = เปิดคัมภีร์ · โลกที่ไม่มีบันไดระดับ = "📖 โลกนี้"
//  2) คัมภีร์ระดับพลัง (openRealm ทุกแบบที่ใช้การ์ด .rlmc: ยุทธภพ/เซียน/เทพ/เหนือขีดจำกัด/สัตว์อสูร/จิตวิญญาณยุทธ์/โลกย่อยยุคปัจจุบัน/หมอก)
//     → แปลงเป็นบันได: ขั้นสูงอยู่บน · ขั้นที่ผ่านแล้วย่อเหลือแถวเดียว (แตะกางดู) · 📍 คุณอยู่ตรงนี้ · ขั้นที่ยังไม่เปิดรวมเป็นแถวเดียว
//     + กล่องข้ามโลก (เช็คลิสต์ ✓/◷ จาก xianReady/godReady) + ปุ่ม 📖 โลกนี้ · ไม่ได้แก้ข้อมูลขั้นของแต่ละโลก แค่จัดหน้าใหม่
//  3) 📖 โลกนี้: หน้าเดียวต่อโลก (เป้าหมาย · ระดับพลัง · สิ่งที่ทำได้ · ค่าที่ควรดู · ทางไปต่อ) + กฎโหมดท้าทาย
//     เปิดได้จาก: ⓘ บนการ์ดโลกหน้าแรก · ขึ้นเองครั้งแรกที่เข้าโลก/โลกย่อยนั้น (ตั้งแต่ชีวิตที่ 2 · ไม่ทับหน้าต่างอื่น) · แถวลัด "ชีวิตนี้" บนสุดของเมนู ☰ (QUICK ใน w/mnu2.js) · ในคัมภีร์
//  LS murim_kqSeen (โลกที่เคยเปิดหน้าโลกนี้แล้ว) · window._kq · CSS ขึ้นต้นด้วย #kq / .kq / #modal[data-k="kqwi"]
// ============================================================
try{(()=>{if(window._kq)return;
const D=document,$i=id=>D.getElementById(id);
const E=s=>{try{return esc(String(s))}catch(e){return String(s)}};
const F=n=>{try{return fmt(Math.round(n))}catch(e){return String(Math.round(n))}};
const LSg=(k,d)=>{try{const v=LS.get(k,d);return v==null?d:v}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const live=()=>{try{return !!(S&&S.alive)}catch(e){return false}};

// ---------------------------------------------------------------- โลกปัจจุบัน
function mwSub(M){try{return(window._wld&&_wld.wOf&&_wld.wOf(M))||'normal'}catch(e){return'normal'}}
function wk(){try{if(!S)return null;if(S.beastMode&&!S.beastMode.human)return'beast';const M=S.mw;
 if(M){if(M.sky)return'sky';if(M.fog)return'fog';if(M.fan)return'fan';if(M.ani)return'ani';return'mw_'+mwSub(M)}
 if(S.ch==='soul')return'soul';if(S.ch==='regress')return'loop';if(S.xt)return'god';if(S.xian)return'xian';return'murim'}catch(e){return null}}
const MODE=()=>{try{if(S.mw||S.beastMode)return null;if(S.ch==='hell')return LSg('murim_abyss',0)&&S.ab?'abyss':'hell';return['short','junk'].includes(S.ch)?S.ch:null}catch(e){return null}};

// ---------------------------------------------------------------- ข้อมูลบันไดสำหรับแถบหัว
// {i,N,next,have,want,unit,lock,codex}
function info(){try{if(!live())return null;const k=wk();
 if(k==='sky'||k==='fog')return{codex:1};
 if(k==='fan'||k==='ani'||k==='mw_normal')return null;
 if(k&&k.startsWith('mw_')){const M=S.mw,w=k.slice(3),L=window._wld||{},L2=window._wld2||{},LD=window._scrLad||{};let T=null,v=0,un='';
  if(w==='under'&&M.U){T=L.UR;v=M.U.inf;un='อิทธิพล'}else if(w==='ghost'&&M.G){T=L.GR;v=M.G.ward;un='บารมี'}else if(w==='loop'&&M.LP){T=L2.LR;v=M.LP.mem;un='ความทรงจำ'}else if(w==='zombie'&&M.Z){T=L2.ZR;v=M.Z.surv;un='ทักษะรอด'}else if(LD[w]){try{T=LD[w][1];v=LD[w][2](M);un=LD[w][3]}catch(e){T=null}}
  if(T&&T.length){let i=0;T.forEach((t,j)=>{if(v>=t[0])i=j});const nx=T[i+1];return{i,N:T.length,next:nx&&nx[1],have:v,want:nx&&nx[0],unit:un}}
  if(w==='hunter'&&M.H&&typeof HR!=='undefined'){const i=(M.H.r|0)+1,N=HR.length+1;return{i,N,next:i<N-1?'แรงก์ '+HR[i]:null}}
  return null}
 if(k==='soul'){const G=S.sv;if(!G)return null;if(G.gd&&G.gd.on){const sg=window._sgScr;if(sg&&sg.RK){const d=(sg.GD&&sg.GD())||G.gd,i=(d&&d.rk)|0;return{i,N:sg.RK.length,next:sg.RK[i+1]}}return null}
  const B=window._blk34;if(!B||!B.RANK||G.aw!==1)return null;const lv=Math.max(1,G.lv|0),i=Math.min(B.RANK.length-1,Math.floor((lv-1)/10)),rings=(G.rings||[]).length,cap=rings>=9?100:(rings+1)*10;
  if(lv>=cap&&rings<9)return{i,N:B.RANK.length,lock:`คอขวด ต้องหลอมวงแหวนวงที่ ${rings+1}`};
  return{i,N:B.RANK.length,next:B.RANK[i+1],have:lv,want:(i+1)*10+1,unit:'ระดับจิต'}}
 if(typeof rlmCur!=='function')return null;const c=rlmCur(),names=rlmNames(c.w)||[],N=names.length,i=Math.min(N-1,Math.max(0,c.i|0));
 if(c.w==='b')return{i,N,next:names[i+1]};
 if(i<N-1){let want=0;try{want=(typeof W0!=='undefined'&&W0&&W0.rp&&W0.rp[i+1])||REALMS[i+1].p}catch(e){}let have=0;try{have=total()}catch(e){}return{i,N,next:names[i+1],have,want,unit:'พลัง'}}
 // ขั้นสูงสุดของโลกนี้แล้ว → ข้ามโลก
 const pl=(typeof postLv==='function'?postLv():-1),st=Math.max(0,pl+1);
 if(c.w==='m'){if(S.ch==='short')return{i,N,lock:'ขั้นสูงสุดของชีวิตสั้นแล้ว'};const x=typeof xianReady==='function'?xianReady():{ok:true};if(x.ok)return{i,N,ready:'⚡ พร้อมเหาะสู่โลกเซียน'};
  return{i,N,lock:'☁️ เซียน: '+[x.pOK?'':`★${st}/3`,x.tOK?'':`อีก ${F(x.left)} ปี`].filter(Boolean).join(' · ')}}
 if(c.w==='x'){const g=typeof godReady==='function'?godReady():{ok:true};if(g.ok)return{i,N,ready:'⚡ พร้อมขึ้นสู่โลกเทพ'};
  return{i,N,lock:'✨ เทพ: '+[g.pOK?'':`★${st}/9`,g.tOK?'':`อีก ${F(g.left)} ปี`].filter(Boolean).join(' · ')}}
 return{i,N,next:pl>=0?null:null,star:st}}catch(e){return null}}

// ---------------------------------------------------------------- 1) แถบหัว
let lastNx='';
function nxHtml(){const k=wk(),I=info();if(!I)return k?'<b>📖</b> โลกนี้':'';
 if(I.codex)return'<b>📜</b> คัมภีร์ระดับ';
 const pos=I.N?`<b>📜 ${I.i+1}/${I.N}</b>`:'<b>📜</b>';
 if(I.ready)return`${pos} <span class="kqOk">${E(I.ready)}</span>`;
 if(I.lock)return`${pos} <span class="kqLk">🔒 ${E(I.lock)}</span>`;
 if(I.next)return`${pos} → ${E(I.next)}${I.want&&I.have>=I.want?' <span class="kqOk">· พร้อมทะลวง</span>':''}`;
 if(I.star)return`${pos} ★${I.star}`;
 return`${pos} ขั้นสูงสุดแล้ว`}
function hdr(){try{const g=$i('gRealm');let el=$i('kqNx');if(!live()||!g||!$i('game')||!$i('game').classList.contains('on')){if(el&&el.style.display!=='none')el.style.display='none';return}
 const host=$i('t2BrR')||g;if(!el){el=D.createElement('button');el.type='button';el.id='kqNx';el.onclick=ev=>{ev.stopPropagation();const I=info();if(!I&&wk())wiOpen();else{try{openRealm()}catch(e){}}}}
 if(el.previousElementSibling!==host)host.insertAdjacentElement('afterend',el);
 const h=nxHtml();if(h!==lastNx){lastNx=h;el.innerHTML=h;el.setAttribute('aria-label',el.textContent.replace(/\s+/g,' ').trim()+' แตะเพื่อเปิดคัมภีร์')}
 if(el.style.display!=='')el.style.display=''}catch(e){}}
setInterval(hdr,900);H.on('year','kq-hdr',()=>setTimeout(hdr,60));H.on('life','kq-hdr',()=>{lastNx='';setTimeout(hdr,400)});

// ---------------------------------------------------------------- 2) คัมภีร์แบบบันได
function crossBox(){try{if(typeof rlmCur!=='function')return'';const c=rlmCur(),tab=(window.openRealm&&openRealm._t)||c.w;if(tab!==c.w)return'';const k=wk();
 const pl=typeof postLv==='function'?postLv():-1,st=Math.max(0,pl+1),top=realmIdx()>=((rlmNames(c.w)||[]).length-1);
 const row=(ok,t,sub,pct)=>`<div class="kqCk ${ok?'ok':''}"><span class="kqCi">${ok?'✓':'◷'}</span><div><div>${t}</div>${sub?`<small>${sub}</small>`:''}${pct!=null&&!ok?`<i class="kqBar"><i style="width:${Math.max(3,Math.min(100,pct))}%"></i></i>`:''}</div></div>`;
 if(c.w==='m'&&k!=='soul'&&!S.mw){if(S.ch==='short')return'';const x=typeof xianReady==='function'?xianReady():{ok:true,tOK:true,pOK:true};
  return`<div class="kqX"><b>☁️ เหาะสู่โลกเซียน</b><small>ครบทุกข้อ ปุ่ม ⚡ เหาะสู่โลกเซียน จะขึ้นเหนือปุ่มเล่นต่อเอง · ไม่กดก็อยู่ยุทธภพต่อได้</small>
   ${row(top,'ถึงขั้นสูงสุดของยุทธภพ','',null)}${row(x.pOK,'ผ่านเหนือขีดจำกัดถึง ★3',`ตอนนี้ ★${st}`,st/3*100)}${row(x.tOK,'อายุครบ 100 ปี',`ตอนนี้ ${F(S.age)} ปี`,S.age)}</div>`}
 if(c.w==='x'){const g=typeof godReady==='function'?godReady():{ok:true,tOK:true,pOK:true,n:{y:800,a:1000},left:0};const n=g.n||{y:800,a:1000};
  const yrs=(()=>{try{return S.xAge!=null?S.age-S.xAge:0}catch(e){return 0}})();
  return`<div class="kqX"><b>✨ ขึ้นสู่โลกเทพ</b><small>ครบทุกข้อ ปุ่ม ⚡ ขึ้นสู่โลกเทพ จะขึ้นเหนือปุ่มเล่นต่อเอง</small>
   ${row(top,'ถึงขั้นสุดท้ายของโลกเซียน','',null)}${row(g.pOK,'ผ่านเหนือขีดจำกัดครบ ★9',`ตอนนี้ ★${st}`,st/9*100)}${row(g.tOK,`อยู่โลกเซียนครบ ${F(n.y)} ปี หรืออายุถึง ${F(n.a)} ปี`,`ตอนนี้ ${F(yrs)}/${F(n.y)} ปี · อายุ ${F(S.age)} · เหลืออีก ${F(g.left)} ปี`,yrs/n.y*100)}
   ${g.pOK&&!g.tOK?'<div class="kqWait"><b>ระหว่างรอ</b> ทัณฑ์ทะลวงชั้นเหนือขีดจำกัดยังฝ่าต่อได้ ช่วยให้แข็งแกร่งขึ้น แต่<b>ไม่พาข้ามโลก</b></div>':''}</div>`}
 if(c.w==='g'){const mx=typeof RS_MAX!=='undefined'?RS_MAX+1:null;return`<div class="kqX"><b>🌌 ก้าวข้ามสามภพ</b><small>ถึงชั้นสูงสุดของโลกเทพแล้ว ปุ่ม ⚡ ก้าวข้ามสามภพ จะขึ้นเหนือปุ่มเล่นต่อ (ฝ่าทัณฑ์ 3 ระลอก)</small>${mx?row(pl+1>=mx,'ผ่านทุกชั้นเหนือขีดจำกัดของโลกเทพ',`ตอนนี้ ★${st}/${mx}`,st/mx*100):''}</div>`}
 return''}catch(e){return''}}
function ladder(){try{const m=$i('modal');if(!m||!['rlmbook','wscroll'].includes(m.dataset.k))return;const cards=[...m.querySelectorAll('.rlmc')].filter(c=>!c.closest('.kqLad'));if(!cards.length)return;
 const par=cards[0].parentElement;const cur=cards.findIndex(c=>c.classList.contains('cur'));const lad=D.createElement('div');lad.className='kqLad';par.insertBefore(lad,cards[0]);
 const done=(c,i)=>!c.classList.contains('lk')&&!c.classList.contains('cur')&&(cur>=0?i<cur:/✅|✓/.test((c.querySelector('.rlmch')||c).textContent));
 let lk=0;const rows=[];
 cards.forEach((c,i)=>{c.classList.remove('kqD','kqC','kqN','kqL');if(c.classList.contains('lk')){lk++;c.classList.add('kqL');if(lk>1)c.classList.add('kqHide');return}
  if(c.classList.contains('cur')){c.classList.add('kqC');const nw=c.querySelector('.rlmch span[class$="now"]');if(nw){nw.textContent='📍 คุณอยู่ตรงนี้';nw.classList.add('kqHere')}else if(!c.querySelector('.kqHere')){const b=c.querySelector('.rlmch b');if(b)b.insertAdjacentHTML('afterend',' <span class="kqHere">📍 คุณอยู่ตรงนี้</span>')}}
  else if(i===cur+1&&cur>=0)c.classList.add('kqN');
  else if(cur>=0&&i>cur+1){c.classList.add('kqF')}
  else if(done(c,i)){c.classList.add('kqD');c.setAttribute('tabindex','0');c.setAttribute('role','button');c.setAttribute('aria-expanded','false');
   const tg=()=>{const o=c.classList.toggle('kqOpen');c.setAttribute('aria-expanded',o?'true':'false')};c.onclick=tg;c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}}}});
 const firstLk=cards.find(c=>c.classList.contains('kqL')&&!c.classList.contains('kqHide'));if(firstLk&&lk>1){const b=firstLk.querySelector('.rlmch b');if(b&&!firstLk.querySelector('.kqLn'))b.insertAdjacentHTML('afterend',` <span class="kqLn">· อีก ${lk} ขั้นที่ยังไม่เปิด</span>`)}
 cards.slice().reverse().forEach(c=>lad.appendChild(c));
 // ปุ่มรองย้ายไปท้าย · กล่องข้ามโลก + 📖 โลกนี้
 const tail=D.createElement('div');tail.className='kqTail';
 const cx=crossBox();if(cx)tail.insertAdjacentHTML('beforeend',cx);
 tail.insertAdjacentHTML('beforeend',`<button type="button" class="kqWi" onclick="_kq.wi()">📖 โลกนี้คืออะไร เล่นยังไง ›</button>`);
 lad.insertAdjacentElement('afterend',tail);
 m.querySelectorAll(':scope > .rlmel').forEach(el=>{if(/ฉากทะลวงขั้น/.test(el.textContent))tail.appendChild(el)});
 // ขั้นถัดไป: แถบความคืบหน้า
 const nb=m.querySelector('.rlmnext');if(nb&&!nb.querySelector('.kqBar')){const t=nb.textContent.replace(/,/g,'');const mm=t.match(/ต้องมีถึง\s*([\d.]+)\s*·\s*ตอนนี้\s*([\d.]+)/);if(mm){const p=Math.min(100,(+mm[2])/(+mm[1])*100);nb.insertAdjacentHTML('beforeend',`<i class="kqBar"><i style="width:${Math.max(3,p)}%"></i></i>`)}}
 m.classList.add('kqOn');
 const sc=m.querySelector('.kqC');if(sc)setTimeout(()=>{try{const box=m;const r=sc.getBoundingClientRect(),br=box.getBoundingClientRect();if(r.top>br.bottom-120||r.top<br.top)sc.scrollIntoView({block:'center'})}catch(e){}},30)}catch(e){console.error('kq ladder',e)}}
try{const mo=new MutationObserver(()=>{try{const m=$i('modal');if(m&&['rlmbook','wscroll'].includes(m.dataset.k)&&m.querySelector('.rlmc:not(.kqLad .rlmc)'))ladder()}catch(e){}});mo.observe($i('modal')||D.body,{childList:true,subtree:true})}catch(e){}

// ---------------------------------------------------------------- 3) 📖 โลกนี้
// [ไอคอน, ชื่อ, คำโปรย, เป้าหมาย, ระดับพลัง, [[ไอคอน,หัวข้อ,รายละเอียด]×4], [ค่าที่ควรดู], ทางไปต่อ]
const WI={
 murim:['⚔️','ยุทธภพ','สำนักธรรมะ อธรรม และมาร','ไต่จากไร้ระดับถึงแซงซากยอง สร้างชื่อในยุทธภพ แล้วเลือกเองว่าจะเหาะสู่โลกเซียนหรือใช้ชีวิตที่นี่ต่อ','8 ขั้น ไร้ระดับ → แซงซากยอง · พลังถึงเกณฑ์แล้วทะลวงขั้น',
  [['🏯','เข้าสำนัก','ธรรมะ อธรรม หรือมาร ไต่ตำแหน่งในสำนัก'],['📖','ฝึกวิชา','เลือกโฟกัสฝึกแต่ละปี เก็บวิชาและท่า'],['📜','บัญชีฟ้าดิน','ชิงอันดับยอดฝีมือทั้งแผ่นดิน'],['⚔️','วิถียุทธ์ลึก','หลอมกาย ดาบมีจิต ตั้งพรรค (☰ → ⚔️)']],
  ['⚡ พลัง','🌀 ทะลวง','❤️ ชีวิต','⭐ ชื่อเสียง'],'อายุครบ 100 ปี และผ่านเหนือขีดจำกัด ★3 → ปุ่ม ⚡ เหาะสู่โลกเซียน ขึ้นเหนือปุ่มเล่นต่อ (ไม่กดก็อยู่ต่อได้)'],
 xian:['☁️','โลกเทพเซียน','บ่มเพาะรากวิญญาณ ฝ่าทัณฑ์สวรรค์','บ่มเพาะจนถึงข้ามทัณฑ์ ผ่านเหนือขีดจำกัด ★9 แล้ววางรากฐานพันปีเพื่อขึ้นโลกเทพ','8 ขั้น กายเนื้อมนุษย์ → ข้ามทัณฑ์ · ต่อด้วยเหนือขีดจำกัด ★1–9',
  [['🌱','รากวิญญาณ','ธาตุของรากกำหนดทางบ่มเพาะ'],['⏳','เวลากระโดด','ปีละหลายปี ได้รายได้ตามปีที่ผ่าน'],['⚖️','ศาลฟ้า','ทุก 100 ปีระหว่างรอโลกเทพ'],['🧘','หยั่งรู้ฟ้า','ญาณแห่งเต๋าครบ 100% เรียกระบบได้']],
  ['⚡ พลัง','🌀 ทะลวง','❤️ ชีวิต','☯️ กรรม','💎 หินวิญญาณ'],'ครบ ★9 และอยู่โลกเซียน 800 ปี (หรืออายุ 1,000) → ปุ่ม ⚡ ขึ้นสู่โลกเทพ'],
 god:['✨','แดนเทพ','ภพเหนือโลกเซียน กฎแห่งฟ้าดิน','ทะลวงทุกชั้นของโลกเทพ จนก้าวข้ามสามภพ หรืออยู่ต่อในฐานะผู้ก้าวพ้นสามภพ','ขั้นของโลกเทพ แล้วต่อด้วยชั้นเหนือขีดจำกัด',
  [['⚡','ปุ่มทะลวงขั้น','พลังถึงขีดแล้วกดฝ่าทัณฑ์ได้เลย'],['📜','ตำนานบรรพกาล','หน้าตำนานซ่อนอยู่ในแดนเทพ'],['👹','แดนอสูร','ถูกเนรเทศ หรือเดินลงไปเอง'],['♾️','วัฏจักรกัลป์','อยู่ได้ถึงล้านปี ฝ่าภัยสิ้นกัลป์']],
  ['⚡ พลัง','🌀 ทะลวง','❤️ ชีวิต','☯️ กรรม'],'ถึงชั้นสูงสุด → ⚡ ก้าวข้ามสามภพ (ฝ่าทัณฑ์ 3 ระลอก) = ตอนจบสูงสุด'],
 beast:['🐾','เกิดเป็นสัตว์','ลูกสัตว์ในป่า บำเพ็ญจนเป็นอสูร','บำเพ็ญจากสัตว์ธรรมดาจนเป็นอสูร แล้วเลือกแปลงกายเป็นคนหรือครองป่า ไปจนถึงปฐมสัตว์เทพ','ขั้นสัตว์อสูร (มังกรมีขั้นของตัวเอง) · ดูแท็บ 🐾 ในคัมภีร์',
  [['🧭','เส้นทางอสูร','5 สาย: พิทักษ์ป่า กระหายเลือด จ่าฝูง พันธะ ฤๅษี'],['🌙','จำศีล','บ่มแก่นอสูรในถ้ำ ยอดเขา หรือใต้ทะเลสาบ'],['💕','ครอบครัว','คู่ชีวิตอายุยืน ลูกเกิดได้ตลอดชีวิต'],['🩸','สืบสายเลือด','ตายตอนมีลูก เล่นต่อเป็นลูกได้']],
  ['⚡ พลัง','❤️ ชีวิต','🍖 ไขมันสะสม'],'ถึงปฐมสัตว์เทพแล้วฝ่าทัณฑ์ฟ้า 9 ชั้น + ทัณฑ์ปฐมกาล → ขึ้นสวรรค์เป็นสัตว์เทพประจำทิศ'],
 soul:['⭕','จิตวิญญาณยุทธ์','ปลุกวิญญาณยุทธ์ตอนหกขวบ','ไต่ระดับจิต 0–100 ด้วยการหลอมวงแหวนวิญญาณ จนเป็นผู้ครองดวงจิต หรือเป็นเทพแห่งทวีป','ระดับจิต 1–100 · ทุก 10 ระดับได้ฉายาใหม่ · ติดคอขวดจนกว่าจะหลอมวงแหวนวงถัดไป (สูงสุด 9 วง)',
  [['⭕','ปลุกดวงจิต','อายุ 6 ขวบ สุ่มได้ 145 แบบ 4 ชั้น'],['💍','วงแหวนวิญญาณ','ล่าสัตว์วิญญาณเพื่อหลอมวงถัดไป'],['🎓','สถาบัน','สอบเข้า ทีมตัวแทน ประลอง'],['🔀','จุดแตกสาย','ดวงจิตล้ำค่าแตกสายได้ครั้งหนึ่ง']],
  ['⭕ ระดับจิต','💍 วงแหวน','❤️ ชีวิต'],'ทวีปนี้ไม่เหาะไปโลกอื่น เส้นทางคือไต่ระดับจิตจนเป็นเทพ'],
 loop:['🔁','ผู้ย้อนกาล','ตายแล้วตื่นที่อายุ 15 พร้อมความจำ','ใช้ความจำจากรอบก่อนแก้ชะตา และช่วยเพื่อนให้รอด','ระดับพลังแบบยุทธภพ (8 ขั้น)',
  [['🔁','เดจาวู','เรื่องที่เคยเจอบอกว่าเคยเลือกอะไร'],['☠️','เตือนทางตาย','ทางที่เคยพาไปตายมีป้ายเตือน'],['📌','หมุดกาลเวลา','แก้ชะตาครบ 5 ครั้งปลดได้'],['👥','ช่วยเพื่อน','รอบนี้ต้องช่วยให้รอด']],
  ['⚡ พลัง','🌀 ทะลวง','❤️ ชีวิต'],'ตายแล้วตื่นใหม่ที่อายุ 15 จนกว่าชะตาจะเปลี่ยน'],
 sky:['🌠','ทะลุฟ้าดารา','ไทยหลังดาวตก นครกำแพง ยีนอสูร','ฝืนยีนอสูรไต่ขั้นจากเด็กหลังมหันตภัยขึ้นสู่ดวงดาว (36 ขั้น)','ขั้นละ 9 ชั้น · ครบชั้นแล้วต้องผ่านเงื่อนไขของขั้นถัดไป · ดูที่ 📜 คัมภีร์',
  [['🧬','ยีนอสูร','สายยีนให้พลังเฉพาะ'],['🏹','ล่านอกกำแพง','ภารกิจนักล่า ขายซาก'],['🛡️','คลื่นอสูร','ตั้งทีม กันกำแพงนคร'],['🪐','ยุคอวกาศ','ทะเลดารา ดาราจักร จักรวาล']],
  ['🧬 ยีน','🧱 ชั้น','❤️ ชีวิต'],'ไต่จนออกนอกโลก แล้วเดินทางสู่ดาราจักรและจักรวาล'],
 fog:['🌉','นครม่านหมอก','เมืองไอน้ำใต้หมอกที่ไม่เคยจาง','เลือกเส้นทางพลัง ไต่ธรณีให้ลึกขึ้น สืบคดีประหลาด โดยไม่ลืมว่าตัวเองเป็นใคร','8 เส้นทาง × ธรณี 1–9 · ในฝ่ายมี 5 ขั้นตามชื่อเสียง',
  [['🔎','คดีสืบสวน','เก็บเบาะแส จับคนให้ถูกตัว'],['⚓','หลักยึด','ยิ่งแกร่งยิ่งเสี่ยงลืมตัวเอง'],['🏛️','ฝ่าย','6 องค์กร ไต่ขั้นด้วยชื่อเสียง'],['🗝️','วัตถุลึกลับ','ของที่มีราคาต้องจ่าย']],
  ['⚓ หลักยึด','🪙 เหรียญ','❤️ ชีวิต'],'ไต่ธรณีให้ลึกที่สุดโดยรักษาหลักยึดไว้'],
 fan:['🔮','แฟนตาซี','ต่างโลก · โรงเรียนเวท · สถาบันขุนนาง','ใช้ชีวิตในทวีปเวทมนตร์ ตามบทบาทที่ได้: ผู้กล้า สกิลขยะ นักเรียนเวท หรือเด็กทุนในสถาบันขุนนาง','บทบาทของคุณบอกในแถบหัว · มานาและธาตุเติบโตตามการฝึก',
  [['💠','มานา','ใช้เกินพิกัดได้ แต่มีราคา'],['🔥','ธาตุ 6 + หายาก','ธาตุกำหนดเวทที่ใช้ได้'],['📜','สัญญา','ได้ตอนนี้ จ่ายทีหลัง'],['👀','คนที่จำคุณได้','เรื่องเก่าย้อนกลับมา']],
  ['💠 มานา','🪙 เหรียญทอง','❤️ ชีวิต'],'แต่ละบทบาทมีตอนจบของตัวเอง'],
 ani:['🐕','สัตว์ยุคปัจจุบัน','หมาหรือแมวในไทยปี 2026 สมจริง ไม่มีพลังวิเศษ','ใช้ชีวิตให้ดีที่สุด ทั้งตอนเป็นสัตว์จรและตอนมีบ้าน','ไม่มีระดับพลัง วัดกันที่สุขภาพ ความผูกพัน และชื่อเสียง',
  [['🏠','จร ↔ มีบ้าน','ถูกรับเลี้ยง ถูกทิ้ง หรือหลงทาง'],['💉','ดูแลสุขภาพ','ทำหมัน วัคซีน มูลนิธิ'],['📣','ดังในโซเชียล','คลิปของคุณอาจไวรัล'],['🗺️','อาณาเขต','ถิ่นของคุณในซอย']],
  ['❤️ สุขภาพ','🍗 อิ่ม','💛 ความไว้ใจ','📣 ชื่อเสียง'],'อายุขัยจริงของหมาแมว · ขึ้นทำเนียบสัตว์ยุคปัจจุบัน'],
 mw_normal:['🏙️','ยุคปัจจุบัน','คนไทยยุค 2026','ใช้ชีวิตคนธรรมดาให้ดี บางชีวิตจะเจอประตูมิติ ซอมบี้ ผี หรือวันที่วนซ้ำ','ไม่มีบันไดระดับพลัง ความก้าวหน้าคืออาชีพ ฐานะ และความสัมพันธ์',
  [['💼','งานและเงิน','อาชีพจริง เงินเดือนปี 2026 ค่าครองชีพ'],['🏠','ทรัพย์สิน','บ้าน รถ ประกัน เงินออม'],['🎒','กระเป๋า','ของใช้ยุคปัจจุบัน'],['🌀','โลกย่อย','ชีวิตอาจกลายเป็นโลกพิเศษกลางทาง']],
  ['💰 เงิน','❤️ ชีวิต','😊 ความสุข'],'ถ้าชีวิตเข้าโลกย่อย หน้านี้จะเปลี่ยนตามโลกนั้น'],
 mw_hunter:['🌀','โลกฮันเตอร์','ยุคประตูมิติ เกตและดันเจี้ยน','ปลุกพลัง ลงทะเบียนฮันเตอร์ ไต่แรงก์ เข้ากิลด์ ล้างเกต','แรงก์ฮันเตอร์ ยิ่งสูงยิ่งเข้าดันเจี้ยนอันตรายได้',
  [['🚪','ล้างเกต','ดันเจี้ยนตามแรงก์'],['👥','ปาร์ตี้และกิลด์','ชวนเพื่อนร่วมทีม'],['🧩','ชิ้นส่วน','ของจากมอนสเตอร์ขายหรือใช้'],['🥽','ล็อกอินยุทธภพ','แว่นเกมพังในดันเจี้ยน (บางชีวิต)']],
  ['🏅 แรงก์','👥 ปาร์ตี้','🧩 ชิ้นส่วน'],'ไต่แรงก์ให้สูงสุด หรือข้ามรอยแยกไปโลกอื่น'],
 mw_under:['🌃','โลกใต้ดิน','ธุรกิจมืดใต้เมือง','สะสมอิทธิพลจนเป็นใหญ่ใต้ดิน โดยไม่ให้ความร้อนตำรวจพุ่งจนจบไม่สวย','ฐานะไต่ตามอิทธิพล',
  [['🥊','งานใต้ดิน','อิทธิพล +4–8 แต่ความร้อนขึ้น'],['🤝','ซื้อใจผู้ใหญ่','ลดความร้อน เสียเงินเล็กน้อย'],['👥','ก๊ก','มีพวกพ้องของตัวเอง'],['⚠️','ความร้อนสูง','เสี่ยงโดนซ้อมจนถึงตาย']],
  ['🥊 อิทธิพล','🚨 ความร้อนตำรวจ','💰 เงิน'],'ปีที่ไม่ทำอะไร อิทธิพลลด 1'],
 mw_ghost:['👻','โลกผีไทย','หมอผี เครื่องราง ผีตามหลอน','รับงานปราบผีสะสมบารมี โดยไม่ให้ผีตามหลอนจนป่วยหนัก','ฐานะไต่ตามบารมี',
  [['👻','ปราบผี','บารมี +3–7 แต่ผีตามหลอนเพิ่ม'],['🙏','ทำบุญ','ลดผีตามหลอน บารมีขึ้นเล็กน้อย'],['🧿','เครื่องราง','ลดผีที่ตามมาจากงาน'],['🕯️','ธูปและพิธี','เรื่องเฉพาะโลกผี']],
  ['🙏 บารมี','👻 ผีตามหลอน','💰 เงิน'],'บารมีสูงสุด = หมอผีที่ทั้งเมืองพึ่ง'],
 mw_loop:['🔁','โลกวนลูป','วันเดิมซ้ำไปเรื่อยๆ','สะสมความทรงจำจากวันซ้ำเพื่อหาทางออกจากลูป โดยไม่ล้าจนล้ม','ฐานะไต่ตามความทรงจำ',
  [['📝','จดบันทึกวันซ้ำ','ความทรงจำ +3–7 แต่เหนื่อยล้า'],['🌅','ใช้วันให้เต็มที่','ลดความล้า'],['📍','จุดวนซ้ำ','สถานที่สำคัญในลูป'],['⚠️','ล้าเกิน 90','เสี่ยงตาย']],
  ['🧠 ความทรงจำ','😮‍💨 ความล้า'],'ความทรงจำครบ = เข้าใจลูปทั้งหมด'],
 mw_zombie:['🧟','โลกซอมบี้','ไทยหลังเชื้อระบาด','ออกหาเสบียง เสริมที่พัก พาคนในที่พักรอด','ฐานะไต่ตามทักษะรอด',
  [['🧟','ออกหาเสบียง','ทักษะรอดขึ้น แต่เสี่ยงติดเชื้อ'],['🏠','เสริมที่พัก','ลดความเสี่ยงติดเชื้อ'],['👥','คนในที่พัก','ยิ่งคนมากยิ่งต้องหาเสบียง'],['⚠️','ติดเชื้อ 90+','เสี่ยงตาย']],
  ['🧠 ทักษะรอด','🦠 เสี่ยงติดเชื้อ','🥫 เสบียง'],'นำที่พักทั้งแห่งให้รอด หรือข้ามรอยแยกออกไป'],
 mw_tower:['🏰','โลกหอคอย','หอคอย 100 ชั้นกลางเมือง','ปีนหอคอยให้สูงที่สุด ผ่านประตูชั้น 25 / 50 / 75 จนถึงยอด','ไต่ตามชั้นที่ปีนได้',
  [['🧗','ปีนหอคอย','ชั้น +2–5 ต่อปี ได้เงินตามชั้น'],['🚪','ประตูชั้น 25/50/75','ต้องผ่านด่านก่อนขึ้นต่อ'],['🩹','พักฟื้น','ลดบาดเจ็บสะสม'],['⚠️','บาดเจ็บ 95+','เสี่ยงตกตาย']],
  ['🏰 ชั้น','🩹 บาดเจ็บ','💰 เงิน'],'ถึงชั้น 100 = ยอดหอคอย'],
 mw_game:['🎮','โลกระบบเกม','หน้าต่างระบบ เควส เลเวล','เก็บเลเวล ผ่านบอสโลก ไต่อันดับกิลด์','เลเวล 1–60 ตันจนกว่าจะผ่านบอสโลก แล้วขึ้นได้ถึง 99',
  [['⚔️','ล่าเควส','เลเวล +2–4 ต่อปี'],['💼','ใช้สกิลหาเงิน','ช่างคราฟต์ได้มากกว่า'],['🛡️','คลาส','นักรบ นักเวท ช่างคราฟต์ โจร'],['📊','แต้มสเตตัส','ลงเอง · สกิลใหม่ทุก 10 เลเวล']],
  ['📈 เลเวล','🔢 แต้มว่าง','💰 เงิน'],'ผ่านบอสโลกแล้วไต่ถึงเลเวล 99'],
 mw_gatewon:['💀','โลกที่เกตชนะ','มนุษย์เหลือกำแพงสุดท้าย','ออกนอกกำแพงยึดดินแดนคืน และรักษากำแพงไม่ให้แตก','ฐานะไต่ตามพื้นที่ที่ยึดคืน',
  [['🗡️','ออกนอกกำแพง','ยึดคืน +3–7% ต่อปี เสี่ยงตาย'],['🧱','เฝ้ากำแพง','ความมั่นคง +9–15'],['🎯','เป้าหมายใหญ่','ที่ 25% / 50% / 75% ต้องทำให้สำเร็จ'],['⚠️','แรงกดดัน','กำแพงลด 4–8 ทุกปี']],
  ['🧱 กำแพง','🗺️ ยึดคืน','❤️ ชีวิต'],'ยึดดินแดนคืนครบ 100%'],
 mw_doom:['☄️','โลกวันสิ้นโลก','อุกกาบาตกำลังมา','เตรียมตัวให้พร้อมก่อนวันที่อุกกาบาตชน และเลือกว่าจะใช้วันที่เหลืออย่างไร','ไม่มีบันไดระดับ วัดกันที่การเตรียมตัว',
  [['⏳','นับถอยหลัง','รู้ว่าเหลืออีกกี่ปี'],['🛖','หลุมหลบภัย','เตรียมที่ปลอดภัย'],['🔭','นักดาราศาสตร์','คนที่ไม่มีใครฟัง'],['❤️','คนสำคัญ','อยู่กับใครในวันสุดท้าย']],
  ['⏳ ปีที่เหลือ','🛖 การเตรียมตัว'],'วันที่อุกกาบาตชนคือบทสรุปของชีวิตนี้']};
const MD={hell:['🔥','นรก','นรก 100 ชั้น ประตูนรกเปิดลึกลงเรื่อยๆ ผู้คุมแรงตามคุณ · ผ่านแต่ละชั้นรับคำสาป ได้แก่นนรกแลกพร · สุ่มเกิดใหม่ไม่ได้ ป่วยง่ายขึ้น ศัตรูเก่งขึ้น'],
 abyss:['🕳️','อเวจี','1,000 ชั้น 10 วง แต่ละวงเพิ่มกฎ · มีลงอัตโนมัติและลงรวด หยุดเองเมื่อเลือดต่ำ'],
 short:['⏳','ชีวิตสั้น','มีเวลาแค่ 30 ปี ทุกปีมีค่า · มีรายการสิ่งที่อยากทำก่อนตาย 3 ข้อ'],
 junk:['🗑️','รากขยะ','เกิดมาพร้อมพรสวรรค์ต่ำสุด (โลกเซียน: รากวิญญาณห้าธาตุปน) ฝึกได้ช้ามาก แต่ถ้าได้ระบบอาจพลิกชะตา']};
function wiHtml(k,md){const w=WI[k];if(!w)return'';const [ic,n,tg,goal,lad,ft,watch,next]=w;const M=md&&MD[md];const I=live()&&wk()===k?info():null,hasL=!!(live()&&wk()===k&&I);
 const ladTxt=I&&I.N?`<div class="kqDots" aria-hidden="true">${Array.from({length:I.N},(_,j)=>`<i class="${j<I.i?'d':j===I.i?'c':''}"></i>`).join('')}</div><small>📍 ตอนนี้ขั้นที่ ${I.i+1}/${I.N}</small>`:'';
 return`<button class="xbtn" onclick="closeM()" aria-label="ปิด">✕</button>
<div class="kqH"><span class="kqIc">${ic}</span><div><small>📖 โลกนี้</small><h3>${E(n)}</h3><p>${E(tg)}</p></div></div>
${M?`<div class="kqMd"><b>${M[0]} โหมด${E(M[1])}</b> ${E(M[2])}</div>`:''}
<div class="kqSec"><small>เป้าหมาย</small><p>${E(goal)}</p></div>
<button type="button" class="kqLadB" onclick="${hasL?'closeM();setTimeout(()=>openRealm(),60)':'void 0'}"${hasL?'':' disabled'}><span><small>ระดับพลัง</small>${E(lad)}</span>${hasL?'<b>คัมภีร์ ›</b>':''}${ladTxt}</button>
<div class="kqSec"><small>สิ่งที่ทำได้ในโลกนี้</small><div class="kqG">${ft.map(f=>`<div><b>${f[0]} ${E(f[1])}</b><span>${E(f[2])}</span></div>`).join('')}</div></div>
<div class="kqSec"><small>ค่าที่ควรดูบ่อย</small><div class="kqW">${watch.map(v=>`<span>${E(v)}</span>`).join('')}</div></div>
<div class="kqSec"><small>ทางไปต่อ</small><p>${E(next)}</p></div>
<button type="button" class="kqOkB" onclick="closeM()">เข้าใจแล้ว</button>`}
function wiOpen(k,md){try{if(!k){k=wk();md=MODE()}if(!WI[k]){k=k&&k.startsWith('mw_')?'mw_normal':'murim'}if(!WI[k])return;const sk=k+(md?':'+md:'');modal(wiHtml(k,md),'kqwi');setTimeout(()=>{try{const m=$i('modal');[m,m&&m.parentElement].forEach(x=>{if(x&&x.scrollTop)x.scrollTop=0})}catch(e){}},0);const sn=LSg('murim_kqSeen',{})||{};if(!sn[sk]){sn[sk]=1;LSs('murim_kqSeen',sn)}}catch(e){console.error('kq wi',e)}}
// เปิดเองครั้งแรกที่เข้าโลก/โลกย่อย (ชีวิตที่ 2 ขึ้นไป · คนใหม่มีปู่สอนอยู่แล้ว)
let lastK='',wT=0;
setInterval(()=>{try{if(!live())return;const k=wk();if(!k||!WI[k])return;if(k!==lastK){lastK=k;wT=Date.now()}
 const md=MODE(),sk=k+(md?':'+md:'');const sn=LSg('murim_kqSeen',{})||{};if(sn[sk])return;if(+((LSg('murim_stats',{})||{}).lives||0)<1)return;
 if(Date.now()-wT<4000)return;if(choice._cur||modalOpen||(typeof pendModal!=='undefined'&&pendModal))return;const co=$i('coach');if(co&&co.getClientRects().length)return;
 try{if(typeof auto!=='undefined'&&auto){sn[sk]=1;LSs('murim_kqSeen',sn);return}}catch(e){}
 wiOpen(k,md)}catch(e){}},2500);

// ---------------------------------------------------------------- ⓘ บนการ์ดโลกหน้าแรก
const CARDK={murim:'murim',xian:'xian',mw:'mw_normal',soul:'soul',loop:'loop',beast:'beast',sky:'sky',fog:'fog'};
function titleI(){try{const P=$i('wPick');if(!P)return;
 P.querySelectorAll('.wc[data-k]').forEach(c=>{const k=CARDK[c.dataset.k];if(!k||c.querySelector('.kqI'))return;c.insertAdjacentHTML('beforeend',`<button type="button" class="kqI" aria-label="อ่านเรื่องโลกนี้" onclick="event.stopPropagation();_kq.wi('${k}')">ⓘ</button>`)});
 P.querySelectorAll('.fwc[data-f]').forEach(c=>{if(c.querySelector('.kqI'))return;c.insertAdjacentHTML('beforeend',`<button type="button" class="kqI" aria-label="อ่านเรื่องโลกนี้" onclick="event.stopPropagation();_kq.wi('fan')">ⓘ</button>`)})}catch(e){}}
try{const mo2=new MutationObserver(()=>titleI());const t0=()=>{const P=$i('wPick');if(P){mo2.observe(P,{childList:true,subtree:true});titleI()}else setTimeout(t0,1500)};t0()}catch(e){}

// ---------------------------------------------------------------- แถวบนสุดของเมนู ☰
H.on('menu','kq-menu',m=>{try{if(!live()||!m)return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('[data-kq]'))return;
 g.insertAdjacentHTML('beforeend','<button class="opt" data-kq="1" onclick="_kq.wi()">📖 โลกนี้<small>เป้าหมาย · ระดับพลัง · ทางไปต่อ</small></button>')}catch(e){}});

window._kq={wk,info,wi:(k,md)=>wiOpen(k||undefined,md||undefined),ladder,WI};
const css=D.createElement('style');css.textContent=`
#game #kqNx{display:flex;align-items:center;gap:4px;width:100%;min-height:22px;margin:2px 0 0;padding:0 2px;border:0;background:none;color:#cfc6e6;font:inherit;font-size:11.5px;line-height:1.2;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}
#game #kqNx b{color:#ffd77a;font-weight:700;flex:0 0 auto}#game #kqNx .kqNum{color:#9c93b8}#game #kqNx .kqLk{color:#ffcf8a;overflow:hidden;text-overflow:ellipsis}#game #kqNx .kqOk{color:#9be8ac}
#game #kqNx:focus-visible{outline:2px solid #ffd77a;outline-offset:1px;border-radius:6px}
#game .box.top #gRealm .rlmhint{display:none}
#modal.kqOn .kqLad{display:flex;flex-direction:column;gap:6px;margin-top:8px}
#modal.kqOn .rlmc.kqD{padding:7px 12px;min-height:0;opacity:.78;cursor:pointer}
#modal.kqOn .rlmc.kqD:not(.kqOpen) .rlmcd,#modal.kqOn .rlmc.kqD:not(.kqOpen) .rlmca,#modal.kqOn .rlmc.kqD:not(.kqOpen) .rlmcq,#modal.kqOn .rlmc.kqD:not(.kqOpen) .rlm9,#modal.kqOn .rlmc.kqD:not(.kqOpen) .rlmch .tag2{display:none}
#modal.kqOn .rlmc.kqD:not(.kqOpen) .rlmci{font-size:18px}
#modal.kqOn .rlmc.kqF{padding:7px 12px;opacity:.6}#modal.kqOn .rlmc.kqF .rlmcd,#modal.kqOn .rlmc.kqF .rlmca,#modal.kqOn .rlmc.kqF .rlmcq,#modal.kqOn .rlmc.kqF .rlm9{display:none}
#modal.kqOn .rlmc.kqD:focus-visible{outline:2px solid #ffd77a;outline-offset:2px}
#modal.kqOn .rlmc.kqC{box-shadow:0 0 0 2px #ffd77a,0 6px 20px #0006;opacity:1}
#modal.kqOn .rlmc.kqC .kqHere{background:#ffd77a;color:#1a1206;font-weight:800;border-radius:999px;padding:1px 8px}
#modal.kqOn .rlmc.kqN{border-style:dashed!important;opacity:.95}
#modal.kqOn .rlmc.kqL{padding:7px 12px;opacity:.55}#modal.kqOn .rlmc.kqHide{display:none}#modal.kqOn .rlmc.kqL .kqLn{font-weight:400;font-size:.86em}
#modal.kqOn .kqBar{display:block;height:7px;margin-top:6px;border-radius:99px;background:#ffffff1f;overflow:hidden}#modal.kqOn .kqBar>i{display:block;height:100%;background:#a58cff;border-radius:99px}
#modal.kqOn .kqTail{display:flex;flex-direction:column;gap:8px;margin-top:12px}
#modal.kqOn .kqX{display:flex;flex-direction:column;gap:8px;padding:12px 14px;border-radius:16px;background:#221d36;border:1px solid #4a3d82}
#modal.kqOn .kqX>small{color:#b3aac8;line-height:1.5}
#modal.kqOn .kqCk{display:flex;gap:10px;align-items:flex-start;line-height:1.45}#modal.kqOn .kqCk small{display:block;color:#b3aac8}
#modal.kqOn .kqCi{flex:0 0 auto;width:20px;text-align:center;color:#ffb35c;font-weight:800}#modal.kqOn .kqCk.ok .kqCi{color:#7ad08a}
#modal.kqOn .kqCk .kqBar>i{background:#ffb35c}
#modal.kqOn .kqWait{padding:9px 11px;border-radius:12px;background:#1f1b2d;border:1px solid #2e2942;line-height:1.55;font-size:.93em}
#modal.kqOn .kqWi{min-height:46px;border-radius:12px;border:1px solid #ffd77a55;background:#ffd77a14;color:#ffe2a0;font:inherit;cursor:pointer}
#modal[data-k="kqwi"] .kqH{display:flex;gap:12px;align-items:flex-start;margin:2px 36px 12px 0}
#modal[data-k="kqwi"] .kqIc{flex:0 0 auto;width:52px;height:52px;border-radius:15px;background:#2a2147;border:1px solid #4a3d82;display:flex;align-items:center;justify-content:center;font-size:27px}
#modal[data-k="kqwi"] .kqH small,#modal[data-k="kqwi"] .kqSec>small,#modal[data-k="kqwi"] .kqLadB small{display:block;color:#a49cbb;font-size:12.5px}
#modal[data-k="kqwi"] .kqH h3{margin:0;font-size:21px}#modal[data-k="kqwi"] .kqH p{margin:2px 0 0;color:#b8afcc;font-size:13.5px;line-height:1.45}
#modal[data-k="kqwi"] .kqMd{margin:0 0 12px;padding:9px 12px;border-radius:12px;background:#3a1c1c;border:1px solid #8a3c3c;line-height:1.5;font-size:13.5px}
#modal[data-k="kqwi"] .kqSec{margin:0 0 12px}#modal[data-k="kqwi"] .kqSec p{margin:2px 0 0;line-height:1.55}
#modal[data-k="kqwi"] .kqLadB{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;width:100%;margin:0 0 12px;padding:11px 13px;border-radius:14px;background:#221d36;border:1px solid #4a3d82;color:inherit;font:inherit;text-align:left;line-height:1.5;cursor:pointer}
#modal[data-k="kqwi"] .kqLadB:disabled{cursor:default}#modal[data-k="kqwi"] .kqLadB>span{flex:1 1 200px}#modal[data-k="kqwi"] .kqLadB>b{color:#ffd77a;font-size:13.5px}
#modal[data-k="kqwi"] .kqDots{flex:1 1 100%;display:flex;gap:4px}#modal[data-k="kqwi"] .kqDots i{flex:1;height:7px;border-radius:99px;background:#2e2942}#modal[data-k="kqwi"] .kqDots i.d{background:#a58cff}#modal[data-k="kqwi"] .kqDots i.c{background:#ffd77a}
#modal[data-k="kqwi"] .kqG{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:4px}
#modal[data-k="kqwi"] .kqG>div{padding:9px 11px;border-radius:12px;background:#1f1b2d;border:1px solid #2e2942;line-height:1.4}
#modal[data-k="kqwi"] .kqG b{display:block;font-size:14px}#modal[data-k="kqwi"] .kqG span{display:block;font-size:12.5px;color:#b3aac8}
#modal[data-k="kqwi"] .kqW{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}#modal[data-k="kqwi"] .kqW span{padding:3px 10px;border-radius:99px;background:#211d30;border:1px solid #2e2942;font-size:13px}
#modal[data-k="kqwi"] .kqOkB{display:block;width:100%;min-height:48px;border:0;border-radius:14px;background:#d8a640;color:#2a1600;font:inherit;font-weight:800;font-size:16px;cursor:pointer}
#modal[data-k="kqwi"] button:focus-visible,#modal.kqOn .kqWi:focus-visible{outline:2px solid #ffd77a;outline-offset:2px}
#wPick .kqI{position:absolute;bottom:8px;right:8px;z-index:3;width:30px;height:30px;border-radius:99px;border:1px solid #ffffff55;background:#0009;color:#fff;font:inherit;font-size:15px;line-height:1;cursor:pointer}
#wPick .kqI::after{content:'';position:absolute;inset:-7px}
#wPick .kqI:focus-visible{outline:2px solid #ffd77a;outline-offset:2px}`;
D.head.appendChild(css);
})()}catch(e){console.error('kq',e)}
try{wReady('kq')}catch(e){}
