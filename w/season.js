// ============================================================
// /w/season.js 🗓️ ฤดูกาล + ภารกิจประจำสัปดาห์ + เป้าหมายร่วมทั้งเซิร์ฟ (ทุกโลกทุกโหมด)
//  1) ภารกิจสัปดาห์: 5 ข้อ เหมือนกันทุกคน (สุ่มจากเลขสัปดาห์) · เปลี่ยนทุกวันจันทร์ (เวลาไทย) · ทำครบได้ 🎲 สุ่มเกิดเพิ่มชาติหน้า + แต้มฤดูกาล
//  2) ฤดูกาล 28 วัน: แต้ม (ภารกิจ · จบชีวิต · ชีวิตแรกของวัน) → 30 ขั้น · ทุกขั้นมีรางวัล (สุ่มเกิดเพิ่ม · ฉายาฤดูกาล) · หมดฤดูเริ่มใหม่ธีมใหม่
//  3) เป้าหมายร่วม: ทุกคนที่จบชีวิตสัปดาห์นี้นับรวมกัน (api cg/cgget) · ถึงขั้นไหนทุกคนกดรับรางวัลได้
//  สถานะ LS murim_ssn · รางวัลสุ่มเกิดใช้ LS murim_fatew เดิม (บวกให้ตอนเกิดชาติหน้า ยกเว้นโหมดนรก)
//  เกาะ H.on('death'/'life'/'picked') · ไม่ห่อฟังก์ชันกลาง · ทางเข้า: เมนูหน้าแรก + 🎮 กิจกรรม + window.ssnOpen()
// ============================================================
try{(()=>{
const LSG=(k,d)=>{try{const v=LS.get(k,d);return v==null?d:v}catch(e){return d}},LSS=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const E=s=>{try{return esc(String(s))}catch(e){return String(s)}},N=n=>{try{return fmt(n)}catch(e){return String(n)}};
const WK=()=>{try{if(!S)return'';if(S.beastMode&&!S.beastMode.human)return'beast';if(S.mw){if(S.mw.fan)return'fan';if(S.mw.fog)return'fog';if(S.mw.sky)return'sky';return'mw'}if(S.ch==='soul')return'soul';if(S.ch==='regress')return'loop';if(S.xt)return'god';if(S.xian)return'xian'}catch(e){}return'murim'};
const WN={murim:'⚔️ ยุทธภพ',xian:'☁️ โลกเซียน',god:'🌟 แดนเทพ',mw:'🏙️ ยุคปัจจุบัน',fog:'🌫️ นครม่านหมอก',sky:'🌌 ทะลุฟ้าดารา',beast:'🐾 สัตว์อสูร',soul:'💠 จิตวิญญาณยุทธ์',loop:'🔁 ผู้ย้อนกาล',fan:'🔮 แฟนตาซี'};
const QW=['murim','xian','mw','fan','fog','sky','beast','soul'];
// ---------- เวลา (ไทย) ----------
const TH=()=>new Date(Date.now()+7*3600e3);
const dayKey=()=>TH().toISOString().slice(0,10);
const wkKey=()=>{const d=TH(),k=(d.getUTCDay()+6)%7;return new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()-k)).toISOString().slice(0,10)};
const wkLeft=()=>{const d=TH(),k=(d.getUTCDay()+6)%7;const end=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()-k+7);return Math.max(0,end-d.getTime())};
const S0=Date.UTC(2026,10,30);// วันจันทร์ 30 พ.ย. 2026 = ฤดูที่ 0
const sIdx=()=>Math.floor((TH().getTime()-S0)/(28*864e5));
const sLeft=()=>Math.max(0,S0+(sIdx()+1)*28*864e5-TH().getTime());
const left=ms=>{const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/3600e3);return d>0?`${d} วัน ${h} ชม.`:`${h} ชม.`};
const THEME=[['🌸','ฤดูบุปผาโปรยปราย','#ff8ab8'],['🔥','ฤดูนรกเดือด','#ff6a3a'],['❄️','ฤดูหิมะพันลี้','#8fd4ff'],['🌊','ฤดูมรสุมคลั่ง','#4aa8ff'],['🍂','ฤดูใบไม้ร่วงสีทอง','#e8a84a'],['🌙','ฤดูจันทร์สีเลือด','#d0486a']];
const th=i=>THEME[((i%THEME.length)+THEME.length)%THEME.length];
// ---------- สุ่มแบบมีเมล็ด (ทุกคนได้ภารกิจเดียวกันในสัปดาห์เดียวกัน) ----------
const seedOf=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// ---------- ภารกิจ ----------
// ev: {k:'death',w,a,c,d} · {k:'year',w,a} · {k:'pick'} · {k:'mg'} · {k:'act'}
const QT=[
 {id:'lives',g:5,t:()=>'จบชีวิตให้ครบ 5 ชีวิต',on:e=>e.k==='death'?1:0},
 {id:'worlds',g:3,t:()=>'จบชีวิตใน 3 โลกที่ต่างกัน',uniq:1,on:e=>e.k==='death'?e.w:0},
 {id:'wIn',g:2,arg:r=>QW[Math.floor(r()*QW.length)],t:a=>`จบชีวิตใน ${WN[a]} 2 ชีวิต`,on:(e,a)=>e.k==='death'&&(e.w===a||(a==='xian'&&e.w==='god'))?1:0},
 {id:'old',g:1,t:()=>'มีชีวิตถึงอายุ 70 ปีในชีวิตใดก็ได้',on:e=>e.k==='death'&&e.a>=70?1:0},
 {id:'young',g:2,t:()=>'จบชีวิตก่อนอายุ 25 ปี 2 ครั้ง (ชีวิตสั้นแต่เข้มข้น)',on:e=>e.k==='death'&&e.a<25?1:0},
 {id:'years',g:300,t:()=>'ใช้ชีวิตรวมกันให้ได้ 300 ปี',on:e=>e.k==='death'?Math.min(150,e.a|0):0},
 {id:'mg',g:8,t:()=>'เล่นมินิเกม 8 ครั้ง',on:e=>e.k==='mg'?1:0},
 {id:'pick',g:80,t:()=>'ตัดสินใจเลือกทาง 80 ครั้ง',on:e=>e.k==='pick'?1:0},
 {id:'act',g:3,t:()=>'เล่นกิจกรรมในเมนู 🎮 ให้จบ 3 ครั้ง (ร้าน ดันเจี้ยน คดี ศึกประลอง ฯลฯ)',on:e=>e.k==='act'?1:0},
 {id:'hard',g:1,t:()=>'จบชีวิตในโหมดท้าทาย (นรก · ชีวิตสั้น · รากขยะ) 1 ครั้ง',on:e=>e.k==='death'&&e.chm>0?1:0},
 {id:'daily',g:2,t:()=>'เล่นชะตาประจำวันจบ 2 วัน',uniq:1,on:e=>e.k==='death'&&e.d?e.d:0},
 {id:'rich',g:1,t:()=>'จบชีวิตพร้อมชื่อเสียง 1,000 ขึ้นไป',on:e=>e.k==='death'&&e.f>=1000?1:0}];
const QX=150,QALL=300,TIERXP=100,TIERS=30;
function weekQuests(wk){const r=rng(seedOf('wk'+wk));const pool=QT.slice();const out=[];while(out.length<5&&pool.length){const i=Math.floor(r()*pool.length);const q=pool.splice(i,1)[0];out.push({id:q.id,a:q.arg?q.arg(r):null,p:0,u:[],done:0})}return out}
const QD=id=>QT.find(q=>q.id===id);
// ---------- สถานะ ----------
function st(){let s=LSG('murim_ssn',null);if(!s||typeof s!=='object')s={};
 const si=sIdx();if(s.s!==si){s.s=si;s.xp=0;s.got={};s.tt=s.tt||[]}
 const wk=wkKey();if(s.wk!==wk){s.wk=wk;s.q=weekQuests(wk);s.all=0;s.cg={wk,got:[]}}
 s.xp=+s.xp||0;s.got=s.got||{};s.q=s.q||weekQuests(wk);s.cg=s.cg||{wk,got:[]};return s}
const save=s=>LSS('murim_ssn',s);
const tierOf=xp=>Math.min(TIERS,Math.floor(xp/TIERXP));
// รางวัลแต่ละขั้น: ขั้นคี่ = สุ่มเกิดเพิ่ม 1 · ขั้น 5/10/15/20/25/30 = ฉายาฤดูกาล (+สุ่มเพิ่ม 2) · ขั้นคู่อื่น = แต้มเส้นทางชะตาเล็กน้อยผ่านกรรม
const TT=['ผู้มาเยือน','นักเดินทาง','ผู้ไม่ยอมแพ้','ตำนานกลางฤดู','ผู้ครองฤดู','จักรพรรดิแห่ง'];
function reward(t,si){const T=th(si);if(t%5===0){const n=t/5-1;return{rr:2,tt:`${TT[n]}${T[1]}`}}return t%2===1?{rr:1}:{k:60}}
const rwTxt=r=>[r.rr?`🎲 สุ่มเกิดเพิ่ม ${r.rr}`:'',r.k?`☯️ กรรม ${r.k}`:'',r.tt?`🏷️ ฉายา「${r.tt}」`:''].filter(Boolean).join(' · ');
function giveRR(n){LSS('murim_fatew',(LSG('murim_fatew',0)|0)+n)}
function giveK(n){try{if(S&&S.alive){S.karma=(S.karma||0)+n;return}}catch(e){}LSS('murim_ssnK',(LSG('murim_ssnK',0)|0)+n)}
function note(ic,h,t){try{island({big:1,ic,h,t,kind:'rainbow',ms:5200})}catch(e){try{toast(`${ic} ${h} · ${t}`)}catch(x){}}}
function addXP(s,n,why){try{if(window._cal)n=Math.round(n*window._cal.mul('sxp'))}catch(e){}const t0=tierOf(s.xp);s.xp+=n;const t1=tierOf(s.xp);for(let t=t0+1;t<=t1;t++){if(s.got[t])continue;s.got[t]=1;const r=reward(t,s.s);if(r.rr)giveRR(r.rr);if(r.k)giveK(r.k);if(r.tt){s.tt=(s.tt||[]).concat([r.tt]).slice(-12);s.cur=r.tt}setTimeout(()=>note(th(s.s)[0],`ฤดูกาล · ขั้น ${t}`,rwTxt(r)),900+(t-t0)*700)}}
function feed(ev){const s=st();let ch=0;
 s.q.forEach(q=>{if(q.done)return;const D=QD(q.id);if(!D)return;const v=D.on(ev,q.a);if(!v)return;
  if(D.uniq){if(q.u.includes(v))return;q.u.push(v);q.p=q.u.length}else q.p+=v;ch=1;
  if(q.p>=D.g){q.p=D.g;q.done=1;giveRR(1);addXP(s,QX);note('🗓️','ภารกิจสัปดาห์สำเร็จ',`${D.t(q.a)} · 🎲 +1 · ${th(s.s)[0]} +${QX}`)}});
 if(!s.all&&s.q.every(q=>q.done)){s.all=1;giveRR(2);addXP(s,QALL);setTimeout(()=>note('🏆','ครบภารกิจทั้งสัปดาห์!',`🎲 +2 · ${th(s.s)[0]} +${QALL}`),1600)}
 if(ch||ev.k==='death')save(s);return s}
// ---------- เกาะเหตุการณ์กลาง ----------
let deadOnce=null;
H.on('death','season',S=>{try{if(!S||deadOnce===S)return;deadOnce=S;const w=WK(),a=S.age|0;
 const s=feed({k:'death',w,a,c:S.cause||'',d:(typeof CFG!=='undefined'&&CFG.daily)?CFG.daily:'',chm:(typeof CFG!=='undefined'?CFG.chm|0:0),f:S.fame|0});
 let xp=20+Math.min(30,Math.floor(Math.min(a,150)/5));const td=dayKey();if(s.day!==td){s.day=td;xp+=40}addXP(s,xp);save(s);
 try{if(typeof onlineOK!=='undefined'&&onlineOK)api('cg',{w,age:Math.min(a,100000)}).catch(()=>{})}catch(e){}}catch(e){console.error('season death',e)}});
H.on('picked','season',()=>{try{const s=st();if(!s.q.some(q=>q.id==='pick'&&!q.done))return;feed({k:'pick'})}catch(e){}});
H.on('life','season',()=>{try{const k=LSG('murim_ssnK',0)|0;if(k&&S){S.karma=(S.karma||0)+k;LSS('murim_ssnK',0)}const s=st();const n=s.q.filter(q=>q.done).length;
 if(!LSG('murim_ssnSeen',0)){LSS('murim_ssnSeen',1);setTimeout(()=>note('🗓️','ภารกิจประจำสัปดาห์มาแล้ว','ดูได้ที่เมนู → 🗓️ ฤดูกาล'),4000)}
 else if(n<5)setTimeout(()=>{try{toast(`🗓️ ภารกิจสัปดาห์ ${n}/5 · ${th(s.s)[0]} ขั้น ${tierOf(s.xp)}/${TIERS}`)}catch(e){}},3500)}catch(e){}});
// มินิเกม: นับจากสถิติรวมของหอฝึก (mg3 เก็บจำนวนครั้งที่เล่นไว้แล้ว ไม่ต้องห่อ)
const mgN=()=>{try{const R=LSG('murim_mgRec',{})||{};let n=0;for(const k in R)n+=(R[k]&&R[k].n)|0;return n}catch(e){return 0}};
let mg0=mgN();setInterval(()=>{try{const n=mgN();if(n>mg0){const d=Math.min(5,n-mg0);mg0=n;for(let i=0;i<d;i++)feed({k:'mg'})}}catch(e){}},4000);
// กิจกรรม 🎮 จบ (w/play.js ส่งสัญญาณ)
window.addEventListener('pl:done',()=>{try{feed({k:'act'})}catch(e){}});
// ---------- เป้าหมายร่วม ----------
const CGT=[[150,'🕯️','จุดตะเกียงพันดวง'],[600,'🏮','โคมลอยเต็มฟ้า'],[1500,'🌕','จันทร์ทองคืนเดียวกัน']];
let CG={n:null,w:{},t:0};
async function cgLoad(force){if(!force&&Date.now()-CG.t<60000)return CG;try{if(typeof onlineOK!=='undefined'&&!onlineOK)return CG;const j=await api('cgget',{});const h=(j&&j.h)||{};try{if(j&&Array.isArray(j.tg)&&j.tg.length===3&&j.tg.every(x=>x>0))j.tg.forEach((x,i)=>{CGT[i][0]=+x})}catch(e){}CG={n:+h.n||0,a:+h.a||0,w:Object.fromEntries(Object.keys(h).filter(k=>k.startsWith('w:')).map(k=>[k.slice(2),+h[k]])),t:Date.now()}}catch(e){}return CG}
window.ssnCgClaim=i=>{const s=st(),T=CGT[i];if(!T||CG.n==null||CG.n<T[0]||s.cg.got.includes(i))return;s.cg.got.push(i);giveRR(1);addXP(s,100);save(s);note(T[1],'เป้าหมายร่วมสำเร็จ',`${T[2]} · 🎲 +1 · ${th(s.s)[0]} +100`);ssnOpen()};

// ---------- 📅 หน้า วันนี้ทำอะไรดี (today.js) ----------
(window._tdX=window._tdX||[]).push(async(R,T,W,o)=>{const s=st(),n=s.q.filter(q=>q.done).length,th0=th(s.s);
 T.push({k:'ssq',ic:'🗓️',n:'ภารกิจสัปดาห์',d:`${th0[0]} ขั้น ${tierOf(s.xp)}/${TIERS}`,p:[n,5],gl:'ดู',go:()=>{closeM();setTimeout(ssnOpen,120)}});
 if(o.online){await cgLoad();if(CG.n!=null){const i=CGT.findIndex((x,j)=>CG.n>=x[0]&&!s.cg.got.includes(j));if(i>=0)R.push({k:'cg',ic:CGT[i][1],n:'เป้าหมายร่วมทั้งเซิร์ฟ',d:CGT[i][2]+' สำเร็จแล้ว · 🎲 +1',go:()=>{closeM();setTimeout(ssnOpen,120)},claim:async()=>{let n=0;CGT.forEach((x,j)=>{if(CG.n>=x[0]&&!st().cg.got.includes(j)){window.ssnCgClaim(j);n++}});return n?'🏮 เป้าหมายร่วม ×'+n:''}});
  else{const nx=CGT.find(x=>CG.n<x[0]);if(nx)W.push({k:'cg',ic:nx[1],n:'เป้าหมายร่วมทั้งเซิร์ฟ',d:nx[2]+' · ทุกคนช่วยกันจบชีวิต',p:[CG.n,nx[0]],gl:'ดู',go:()=>{closeM();setTimeout(ssnOpen,120)}})}}}});
// ---------- หน้าต่าง ----------
function ssnOpen(){const s=st(),T=th(s.s),tr=tierOf(s.xp),pr=s.xp%TIERXP;save(s);
 const qs=s.q.map(q=>{const D=QD(q.id);if(!D)return'';const pc=Math.round(q.p/D.g*100);return`<div class="sqI${q.done?' ok':''}"><div><b>${q.done?'✅':'▫️'} ${E(D.t(q.a))}</b><small>${N(q.p)}/${N(D.g)} · รางวัล 🎲 +1 · ${T[0]} +${QX}</small></div><i style="width:${pc}%"></i></div>`}).join('');
 const nx=[];for(let t=tr+1;t<=Math.min(TIERS,tr+4);t++)nx.push(`<div class="sTr${t%5===0?' big':''}"><b>${t}</b><small>${rwTxt(reward(t,s.s))}</small></div>`);
 const cgB=CG.n==null?'<p class="tag2">กำลังโหลดยอดรวมทั้งเซิร์ฟ…</p>':`<p>ทั้งเซิร์ฟจบชีวิตไปแล้ว <b>${N(CG.n)}</b> ชีวิตในสัปดาห์นี้${CG.n?` · อายุเฉลี่ย ${N(Math.round((CG.a||0)/Math.max(1,CG.n)))} ปี`:''}${(()=>{const e=Object.entries(CG.w||{}).sort((a,b)=>b[1]-a[1])[0];return e?` · โลกที่คึกคักสุด ${WN[e[0]]||e[0]}`:''})()}</p>`+
  CGT.map((c,i)=>{const ok=CG.n!=null&&CG.n>=c[0],got=s.cg.got.includes(i);return`<div class="sCg${ok?' ok':''}"><span>${c[1]} ${c[2]}</span><small>${N(Math.min(CG.n||0,c[0]))}/${N(c[0])}</small><button class="gbtn" ${!ok||got?'disabled':''} onclick="ssnCgClaim(${i})">${got?'รับแล้ว':'รับ 🎲 +1'}</button></div>`}).join('');
 modal(`<button class="xbtn" onclick="closeM()">✕</button><div class="ssW" style="--sc:${T[2]}">
  <div class="ssH"><i>${T[0]}</i><div><b>${T[1]}</b><small>ฤดูกาลที่ ${s.s+1} · เหลือ ${left(sLeft())}${s.cur?` · ฉายา「${E(s.cur)}」`:''}</small></div></div>
  <div class="ssT"><span>ขั้น <b>${tr}</b>/${TIERS}</span><div class="ssB"><i style="width:${tr>=TIERS?100:pr}%"></i></div><small>${tr>=TIERS?'ครบทุกขั้นแล้ว':`${pr}/${TIERXP} แต้ม`}</small></div>
  ${nx.length?`<div class="sTrs">${nx.join('')}</div>`:''}
  <h4>🗓️ ภารกิจสัปดาห์นี้ <small>(${s.q.filter(q=>q.done).length}/5 · เปลี่ยนใน ${left(wkLeft())})</small></h4>
  <p class="tag2">ทุกคนได้ภารกิจชุดเดียวกัน · ทำครบทั้ง 5 ข้อได้ 🎲 +2 และ ${T[0]} +${QALL} เพิ่ม · 🎲 ที่ได้จะบวกเข้าการสุ่มเกิดตอนเกิดชาติหน้า</p>
  <div class="sqL">${qs}</div>
  <h4>🌏 เป้าหมายร่วมทั้งเซิร์ฟ</h4><div id="ssCg">${cgB}</div>
  <p class="tag2">แต้มฤดูกาล: จบชีวิต +20–50 · ชีวิตแรกของวัน +40 · ภารกิจละ +${QX}</p></div>`,'ssn');
 if(CG.n==null||Date.now()-CG.t>60000)cgLoad(1).then(()=>{try{if(typeof modalOpen!=='undefined'&&modalOpen&&$('modal').dataset.k==='ssn')ssnOpen()}catch(e){}})}
window.ssnOpen=ssnOpen;window._ssn={st,feed,weekQuests,reward,tierOf,cgLoad};
// ---------- ทางเข้า: เมนูหน้าแรก ----------
try{if(typeof openTitleMenu==='function'){const _t=openTitleMenu;openTitleMenu=function(){const r=_t.apply(this,arguments);try{const g=$('modal').querySelector('.tmgrid,.mgrid');if(g&&!g.querySelector('.ssMB')){const s=st(),n=s.q.filter(q=>q.done).length;g.insertAdjacentHTML('afterbegin',g.classList.contains('tmgrid')?`<button class="cb ssMB" onclick="closeM();setTimeout(ssnOpen,60)"><i>${th(s.s)[0]}</i>ฤดูกาล ${n}/5</button>`:`<button class="opt ssMB" onclick="closeM();setTimeout(ssnOpen,60)">${th(s.s)[0]} ฤดูกาล · ภารกิจ ${n}/5</button>`)}}catch(e){}return r};window.openTitleMenu=openTitleMenu}}catch(e){}
// ---------- CSS ----------
const css=document.createElement('style');css.textContent=`
#modal[data-k="ssn"] .ssW{display:flex;flex-direction:column;gap:8px}
#modal[data-k="ssn"] .ssH{display:flex;gap:10px;align-items:center;padding-right:30px}#modal[data-k="ssn"] .ssH>i{font-style:normal;font-size:34px;filter:drop-shadow(0 0 10px var(--sc))}
#modal[data-k="ssn"] .ssH b{display:block;font-size:1.15em;color:var(--sc)}#modal[data-k="ssn"] .ssH small{opacity:.75;font-size:.8em}
#modal[data-k="ssn"] .ssT{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center}#modal[data-k="ssn"] .ssB{height:12px;border-radius:7px;background:rgba(255,255,255,.08);overflow:hidden}
#modal[data-k="ssn"] .ssB i{display:block;height:100%;background:linear-gradient(90deg,var(--sc),#ffe28a);border-radius:7px}
#modal[data-k="ssn"] .sTrs{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}#modal[data-k="ssn"] .sTr{background:rgba(255,255,255,.05);border-radius:8px;padding:5px;text-align:center;font-size:.75em}
#modal[data-k="ssn"] .sTr b{display:block;font-size:1.25em}#modal[data-k="ssn"] .sTr.big{outline:1px solid var(--sc);background:rgba(255,215,120,.08)}
#modal[data-k="ssn"] h4{margin:8px 0 2px}#modal[data-k="ssn"] h4 small{font-weight:400;opacity:.7}
#modal[data-k="ssn"] .sqL{display:flex;flex-direction:column;gap:5px}#modal[data-k="ssn"] .sqI{position:relative;background:rgba(255,255,255,.05);border-radius:9px;padding:7px 9px;overflow:hidden}
#modal[data-k="ssn"] .sqI>i{position:absolute;left:0;bottom:0;height:3px;background:var(--sc)}#modal[data-k="ssn"] .sqI b{display:block;font-size:.92em}#modal[data-k="ssn"] .sqI small{opacity:.7;font-size:.78em}
#modal[data-k="ssn"] .sqI.ok{background:rgba(90,200,120,.12)}#modal[data-k="ssn"] .sqI.ok b{color:#8fe0a8}
#modal[data-k="ssn"] .sCg{display:grid;grid-template-columns:1fr auto auto;gap:6px;align-items:center;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.06)}#modal[data-k="ssn"] .sCg small{opacity:.7}
#modal[data-k="ssn"] .sCg.ok span{color:#ffe28a}#modal[data-k="ssn"] .sCg .gbtn{padding:4px 10px;min-height:0}`;document.head.appendChild(css);
try{wReady('season')}catch(e){}
})()}catch(e){console.error('season.js',e)}
