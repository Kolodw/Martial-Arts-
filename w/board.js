// ============================================================
// /w/board.js 📌 กระดานหน้าเมือง (BLOCK 373) — ชั้นแสดงผลล้วน ไม่แตะระบบเกม/เซฟ · ปิดได้ LS murim_board=0
//  ข้อมูลจริงจากเซิร์ฟเวอร์เท่านั้น (ไม่มีข้อความโฆษณาตายตัว) · ไม่มีข้อมูล = ไม่แสดงแถวนั้น · ไม่มีเลย = ไม่แสดงอะไร
//   🐉 บอสโลก  api('wb')            → แสดงเมื่อ ph==='on' · ป้าย "ด่วน" เมื่อเลือด ≤30%
//   🏯 โลกผู้เล่นฮิต api('pvls',{k:'hot'}) → อันดับ 1 สัปดาห์นี้ ที่เล่นแล้ว ≥5 ครั้ง
//   ☁️ โลกที่คนไปเกิดมากสุด 7 วัน  LS murim_wpop (wpopg ที่ BLOCK เดิมดึงไว้แล้ว) · รวม ≥100 ชีวิต
//   📣 ประกาศแอดมินล่าสุด api('annlist') → ภายใน 3 วัน
//  การ์ดลอย (#bdT): เฉพาะหน้าแรก · ไม่ขึ้นในการเข้าเว็บครั้งแรก · วันละครั้ง และเฉพาะเรื่องที่ยังไม่เคยเห็น
//   · รอจนไม่มีหน้าต่างเปิด (เช่น บันทึกอัปเดต) · กดการ์ด = เปิดกระดานเต็ม (#bdS) · ✕ = ปิดทิ้ง
//  ทางเข้าถาวร: ปุ่ม 📌 ใน #frTopR · บนคอมซ่อนการ์ด "ประกาศิตฟ้า · บอสโลก" (#tsHq) ที่ซ้ำกับกระดาน
// ============================================================
try{(()=>{
if(window._board)return;
const LSg=(k,d)=>{try{return typeof LS!=='undefined'?LS.get(k,d):d}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
if(LSg('murim_board',1)===0||LSg('murim_board',1)==='0'){try{wReady('board')}catch(e){}return}
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const WN={murim:'ยุทธภพ',xian:'โลกเซียน',mw:'ยุคปัจจุบัน',soul:'ทวีปจิตวิญญาณยุทธ์',loop:'ผู้ย้อนกาล',beast:'เกิดเป็นสัตว์',sky:'ทะลุฟ้าดารา',fog:'นครม่านหมอก'};
const WI={murim:'⚔️',xian:'☁️',mw:'🏙️',soul:'⭕',loop:'🔄',beast:'🐾',sky:'🚀',fog:'🌉'};
const day=()=>new Date(Date.now()+7*3600e3).toISOString().slice(0,10);
const ago=t=>{const m=Math.max(0,Math.round((Date.now()-t)/60e3));return m<1?'เมื่อสักครู่':m<60?m+' นาทีก่อน':m<1440?Math.round(m/60)+' ชม. ก่อน':Math.round(m/1440)+' วันก่อน'};
const fmt=n=>(+n||0).toLocaleString('th-TH');
const titleOn=()=>{const t=$('title');return !!(t&&t.classList.contains('on'))};
const isOn=()=>{try{return typeof onlineOK!=='undefined'&&onlineOK}catch(e){return false}};
const mOpen=()=>{try{if(typeof modalOpen!=='undefined'&&modalOpen)return true}catch(e){}return !!document.querySelector('#hrtOv.on,#ghr.on,#bdS')};

// นับการเข้าเว็บ (ครั้งแรกไม่เด้ง)
const V=(+LSg('murim_bdV',0)||0)+1;LSs('murim_bdV',V);

// ---------- ข้อมูล ----------
let D={wb:null,pv:null,ann:null,at:0},busy=0;
async function load(force){if(busy||(!force&&Date.now()-D.at<120e3))return;busy=1;
 try{if(!isOn())return;const T=[];
  T.push(api('wb').then(j=>{D.wb=j&&j.ok?j:null}).catch(()=>{}));
  T.push(api('pvls',{k:'hot'}).then(j=>{const L=(j&&j.ok&&j.L)||[];D.pv=L.filter(P=>!P.h&&(P.pl|0)>=5).sort((a,b)=>(b.pl|0)-(a.pl|0))[0]||null}).catch(()=>{}));
  T.push(api('annlist').then(j=>{const l=(j&&j.l)||[];const a=l[0];D.ann=a&&a.x&&Date.now()-(+a.t||0)<3*864e5?a:null}).catch(()=>{}));
  await Promise.all(T);D.at=Date.now()}finally{busy=0}}
function pop(){try{const c=LSg('murim_wpop',null);if(!c||!c.w)return null;const W=c.w,ks=Object.keys(W).filter(k=>WN[k]),tot=ks.reduce((s,k)=>s+(+W[k][0]||0),0);if(tot<100)return null;
 const top=ks.sort((a,b)=>W[b][0]-W[a][0]).slice(0,3).map(k=>({k,p:Math.round(W[k][0]/tot*100),n:W[k][0]}));return{top,tot}}catch(e){return null}}
// แถวที่จะแสดง เรียงตามความสำคัญ
function rows(){const R=[];
 const B=D.wb;if(B&&B.ph==='on'&&B.mx){const pc=Math.max(0,Math.min(100,Math.round(B.hp/B.mx*100)));
  R.push({id:'wb'+B.r+(pc<=30?'l':''),ic:B.ic||'🐉',t:`บอสโลก "${B.n||'ไร้นาม'}" เหลือเลือด ${pc}%`,tt:`"${B.n||'ไร้นาม'}" เหลือเลือด ${pc}%`,s:`${fmt(B.np)} คนร่วมตีรอบนี้`,sm:'บอสโลก · ช่วยกันตีทั้งเว็บ',hp:pc,tag:pc<=30?['hot','ด่วน']:null,go:()=>{try{openAQ('wb')}catch(e){}},btn:'ไปตีบอส'})}
 const P=D.pv;if(P)R.push({id:'pv'+P.c,ic:'🏯',t:`"${P.n}"${P.un?` โดย ${P.un}`:''}`,s:`โลกผู้เล่น · เล่นแล้ว ${fmt(P.pl)} ครั้ง${P.lk?` · ถูกใจ ${fmt(P.lk)}`:''}`,sm:'โลกผู้เล่นที่ฮิตสัปดาห์นี้',tag:['','ฮิตสัปดาห์นี้'],go:()=>{try{(window._pv?Promise.resolve():wLoad('pv')).then(()=>window._pv&&_pv.view(P.c))}catch(e){}},btn:'เปิดโลกนี้'});
 const W=pop();if(W){const a=W.top[0];R.push({id:'wp'+day()+a.k,ic:WI[a.k]||'🌏',t:`7 วันนี้คนไปเกิดใน${WN[a.k]}มากที่สุด`,s:W.top.map(x=>`${WN[x.k]} ${x.p}%`).join(' · '),sm:'โลกยอดนิยม 7 วัน',go:()=>{const c=document.querySelector(`#title .wc[data-k="${a.k}"]`);if(c)c.click()},btn:'เลือกโลกนี้',low:1})}
 return R}

// ---------- CSS (โทนเดียวกับกรอบเลือกโลก home2.js) ----------
const svg=c=>`url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8'><path d='M3 1h2v1H3zM2 2h1v1H2zM5 2h1v1H5zM1 3h1v2H1zM6 3h1v2H6zM2 5h1v1H2zM5 5h1v1H5zM3 6h2v1H3z' fill='${c}'/></svg>`)}")`;
const fr=`border:1px solid #3a3354;border-radius:20px;background:rgb(26,23,38);color:#eee7d7`;/* มุมมนแบบ #modal (บอสเลือก 7 ธ.ค. 2026) · เดิมกรอบพิกเซล ${'svg()'} */
const st=document.createElement('style');st.id='bdCss';st.textContent=`
#bdT,#bdT *,#bdS,#bdS *{text-align:left!important;box-sizing:border-box}
#bdT{position:fixed;z-index:60;left:50%;bottom:24px;transform:translateX(-50%);width:min(420px,calc(100vw - 24px));${fr};border-radius:16px;display:flex;gap:10px;align-items:center;padding:9px 10px;box-shadow:0 10px 0 rgba(0,0,0,.25),0 10px 28px rgba(0,0,0,.45);cursor:pointer;animation:bdUp var(--tx-m,200ms) var(--tx-ez,cubic-bezier(.2,.8,.2,1))}
#bdT.out{opacity:0;transform:translate(-50%,10px);transition:opacity var(--tx-s,120ms),transform var(--tx-s,120ms)}
@keyframes bdUp{from{transform:translate(-50%,12px);opacity:0}}
#bdT .ic,#bdS .ic{flex:none;display:grid;place-items:center;background:rgba(255,255,255,.04);border:1px solid #2e2944;border-radius:10px}
#bdT .ic{width:32px;height:32px;font-size:19px}
#bdT .tx{flex:1;min-width:0}#bdT .tx small{display:block;font-size:11px;color:#a9a2bd}
#bdT .tx b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:14px;line-height:1.35;color:#f4eee2}
#bdT .bar,#bdS .bar{height:4px;background:#2e2944;margin-top:5px;border-radius:2px;overflow:hidden}#bdT .bar i,#bdS .bar i{display:block;height:100%;background:#d8574a}
#bdT .tag,#bdS .tag{flex:none;font-size:11px;padding:2px 8px;border-radius:999px;border:1px solid #3a3354;color:#d9cfb8;white-space:nowrap}
#bdT .tag.hot,#bdS .tag.hot{border-color:#e07a52;color:#ffb294}
#bdT .x{flex:none;width:32px;height:32px;display:grid;place-items:center;color:#8f88a6;font-size:15px;margin-right:-4px;background:none;border:0;font-family:inherit;cursor:pointer}
#bdT .more{position:absolute;top:-11px;left:50%;transform:translateX(-50%);background:#110d18;border:1px solid #8a6a34;color:#d9cfb8;font-size:11px;padding:0 8px;white-space:nowrap;border-radius:999px}
#bdMask{position:fixed;inset:0;background:rgba(8,6,14,.6);z-index:9990}
#bdS{position:fixed;z-index:9991;left:50%;top:50%;transform:translate(-50%,-50%);width:min(440px,calc(100vw - 24px));${fr};padding-bottom:12px;max-height:84vh;overflow:auto;box-shadow:0 18px 48px rgba(0,0,0,.5);animation:bdIn var(--tx-m,200ms) var(--tx-ez,cubic-bezier(.2,.8,.2,1))}
@keyframes bdIn{from{opacity:0;transform:translate(-50%,calc(-50% + 10px))}}
#bdS div.bdHd{background:none!important;border-radius:0!important;box-shadow:none!important;margin:0!important;display:flex!important;flex-direction:row!important;justify-content:flex-start!important;align-items:center;gap:8px;padding:12px 14px 10px;border-bottom:1px solid #2e2944}
#bdS .bdHd b{font-size:16px;color:#f4eee2}#bdS .bdHd small{margin-left:auto;font-size:11.5px;color:#a9a2bd}
#bdS .pin{flex:none;width:10px;height:10px;border-radius:50%;background:#c8a050;box-shadow:inset -2px -2px 0 #7a5a24}
#bdS .r{display:flex;gap:10px;align-items:center;padding:11px 14px;border-bottom:1px solid #221e33;min-height:58px;cursor:pointer;width:100%;background:none;border-left:0;border-right:0;border-top:0;color:inherit;font:inherit}
#bdS .r:hover{background:rgba(255,255,255,.03)}#bdS .r:active{background:rgba(255,255,255,.05)}
#bdS .ic{width:34px;height:34px;font-size:20px}
#bdS .tx{flex:1;min-width:0}#bdS .tx b{display:block;font-size:14.5px;line-height:1.35;color:#f4eee2}
#bdS .tx span{display:block;font-size:12.5px;color:#a9a2bd;margin-top:2px;line-height:1.4}
#bdS .go{flex:none;color:#8f88a6;font-size:16px}
#bdS .ann{margin:12px 14px 0;padding:9px 10px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid #2e2944;font-size:12.5px;color:#cfc7b4;line-height:1.5;cursor:pointer}
#bdS .ann small{display:block;color:#8f88a6;font-size:11px}
#bdS .emp{padding:18px 14px 6px;color:#a9a2bd;font-size:13px;line-height:1.6}
#bdS .ft{display:flex;gap:8px;padding:12px 14px 0}#bdS .ft button{flex:1;min-height:44px;border-radius:12px;background:#1c1929;border:1px solid #3a3354;color:#eee7d7;font:inherit;font-size:13.5px;text-align:center!important;cursor:pointer}
#bdS .ft button.pri{border-color:#e07a52;color:#ffb294}
#bdS .r:focus-visible,#bdS .ft button:focus-visible,#bdT:focus-visible,#bdT .x:focus-visible{outline:2px solid #e8c27a;outline-offset:2px}
html body.desk #tsHq.bdDup{display:none!important}
@media (max-width:340px){#frTopR #bdBtn{display:none}}
@media (prefers-reduced-motion:reduce){#bdT,#bdS{animation:none!important}#bdT.out{transition:none}}`;
document.head.appendChild(st);

// ---------- กระดานเต็ม ----------
function rowH(r){return`<button type="button" class="r" data-id="${E(r.id)}"><span class="ic">${E(r.ic)}</span><span class="tx"><b>${E(r.t)}</b><span>${E(r.s)}</span>${r.hp!=null?`<span class="bar" style="display:block"><i style="width:${r.hp}%"></i></span>`:''}</span>${r.tag?`<span class="tag ${r.tag[0]}">${E(r.tag[1])}</span>`:''}<span class="go">›</span></button>`}
let lastFocus=null;
function closeS(){const s=$('bdS'),m=$('bdMask');if(s)s.remove();if(m)m.remove();document.removeEventListener('keydown',esc,true);try{lastFocus&&lastFocus.focus&&lastFocus.focus()}catch(e){}}
function esc(e){if(e.key==='Escape'){e.stopPropagation();closeS()}}
async function openS(){hideT(1);closeS();lastFocus=document.activeElement;
 const m=document.createElement('div');m.id='bdMask';m.onclick=closeS;document.body.appendChild(m);
 const s=document.createElement('div');s.id='bdS';s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');s.setAttribute('aria-label','กระดานหน้าเมือง');document.body.appendChild(s);
 const paint=()=>{const R=rows(),A=D.ann,top=R[0];
  s.innerHTML=`<div class="bdHd"><i class="pin"></i><b>กระดานหน้าเมือง</b><small>${D.at?'อัปเดต '+ago(D.at):isOn()?'กำลังโหลด…':'ออฟไลน์'}</small></div>
  ${R.length?R.map(rowH).join(''):`<div class="emp">${isOn()?(D.at?'ตอนนี้ยังไม่มีเรื่องเด่นในเมือง ลองกลับมาดูใหม่ภายหลัง':'กำลังโหลด…'):'เชื่อมต่ออินเทอร์เน็ตเพื่อดูความเคลื่อนไหวของทั้งเว็บ'}</div>`}
  ${A?`<div class="ann" role="button" tabindex="0" data-ann="${E(A.i)}"><small>📣 ประกาศจากแอดมิน · ${E(ago(+A.t||Date.now()))}</small>${E(A.x)}</div>`:''}
  <div class="ft">${top&&!top.low?`<button type="button" class="pri" data-go="${E(top.id)}">${E(top.btn)}</button>`:''}<button type="button" data-x="1">ปิด</button></div>`;
  s.querySelectorAll('.r').forEach(b=>b.onclick=()=>{const r=R.find(x=>x.id===b.dataset.id);closeS();r&&r.go()});
  const g=s.querySelector('[data-go]');if(g)g.onclick=()=>{closeS();top.go()};
  s.querySelector('[data-x]').onclick=closeS;
  const an=s.querySelector('.ann');if(an){const f=()=>{closeS();try{annOpen(an.dataset.ann)}catch(e){}};an.onclick=f;an.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}}
  const fb=s.querySelector('.r,[data-go],[data-x]');try{fb&&fb.focus({preventScroll:true})}catch(e){}};
 paint();document.addEventListener('keydown',esc,true);
 if(Date.now()-D.at>120e3){await load(1);if($('bdS')===s)paint()}}

// ---------- การ์ดลอย ----------
let tPos=0;
function posT(){const T=$('bdT');if(!T)return;if(innerWidth<900){const g=$('tGo');const r=g&&g.offsetParent!==null?g.getBoundingClientRect():null;T.style.bottom=r&&r.top>0?(innerHeight-r.top+14)+'px':'24px'}else T.style.bottom='24px'}
function hideT(seen){const T=$('bdT');if(!T)return;if(seen&&T.dataset.id)markSeen(T.dataset.id);clearInterval(tPos);tPos=0;T.classList.add('out');setTimeout(()=>T.remove(),140)}
function markSeen(id){const s=LSg('murim_bdS',null)||{};const k=(s.k||[]).filter(x=>x!==id);k.push(id);LSs('murim_bdS',{d:day(),k:k.slice(-30)})}
function showT(r,n){if($('bdT'))return;const T=document.createElement('div');T.id='bdT';T.dataset.id=r.id;T.setAttribute('role','button');T.tabIndex=0;T.setAttribute('aria-label','กระดานหน้าเมือง: '+r.t);
 T.innerHTML=`<span class="more">กระดานหน้าเมือง${n>0?` · มีอีก ${n} เรื่อง`:''}</span><span class="ic">${E(r.ic)}</span><span class="tx"><small>${E(r.sm)}</small><b>${E(r.tt||r.t)}</b>${r.hp!=null?`<span class="bar" style="display:block"><i style="width:${r.hp}%"></i></span>`:''}</span>${r.tag?`<span class="tag ${r.tag[0]}">${E(r.tag[1])}</span>`:''}<button type="button" class="x" aria-label="ปิด">✕</button>`;
 T.onclick=e=>{if(e.target.closest('.x')){e.stopPropagation();hideT(1);return}markSeen(r.id);openS()};
 T.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();markSeen(r.id);openS()}};
 document.body.appendChild(T);posT();tPos=setInterval(()=>{if(!titleOn()||mOpen()&&!$('bdS')){hideT(0);return}posT()},1000)}
let tried=0;
async function maybeT(){if(tried||V<2||!titleOn())return;
 const s=LSg('murim_bdS',null)||{};if(s.d===day())return;   // วันละครั้ง
 tried=1;await load();if(!titleOn())return;
 const R=rows().filter(r=>!r.low);const seen=new Set(s.k||[]);const r=R.find(x=>!seen.has(x.id));if(!r)return;
 let w=0;const go=()=>{if(!titleOn())return;if(mOpen()){if(++w<40)setTimeout(go,1500);return}showT(r,rows().length-1)};setTimeout(go,2500)}

// ---------- ปุ่มถาวร + ตัดการ์ดซ้ำบนคอม ----------
function btn(){const R=$('frTopR');if(R&&!$('bdBtn')){const b=document.createElement('button');b.type='button';b.id='bdBtn';b.setAttribute('aria-label','กระดานหน้าเมือง');b.innerHTML='<i class="frPx">📌</i><span class="l">กระดาน</span>';b.onclick=()=>openS();R.prepend(b)}
 const h=$('tsHq');if(h&&!h.classList.contains('bdDup'))h.classList.add('bdDup')}
setInterval(()=>{try{if(!titleOn())return;btn();maybeT()}catch(e){}},2000);
setTimeout(()=>{try{btn();maybeT()}catch(e){}},1200);
addEventListener('resize',()=>{try{posT()}catch(e){}},{passive:true});

window._board={open:openS,load,rows,get D(){return D},show:()=>{const R=rows();if(R[0])showT(R[0],R.length-1)}};
})()}catch(e){console.error('board',e)}
try{wReady('board')}catch(e){}
