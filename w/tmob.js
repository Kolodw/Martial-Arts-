// ============================================================
// /w/tmob.js 📱 หน้าแรกมือถือแบบแท็บ (BLOCK 360) — ไม่ต้องเลื่อนยาว
//  - เฉพาะมือถือ (body[data-front] ที่ไม่ใช่ .desk) · ไม่ใช่หน้าผู้เล่นใหม่ (#title.nb)
//  - แท็บใต้โลโก้: เล่น / วันนี้ / โหมดพิเศษ / อื่นๆ · ปุ่มเกิด+แถบล่าง (#tDock) อยู่ที่เดิมทุกแท็บ
//  - ไม่ย้าย DOM ของใคร (สากลภพ/ภพผู้เล่น วางตัวเองใหม่ทุกครั้ง) → ติดป้ายลูกของ #title แล้วซ่อน/โชว์ด้วย CSS
//      .tmP = เล่น · .tmA = วันนี้ · .tmB = โหมดพิเศษ · .tmC = อื่นๆ · ตัวที่ไม่รู้จักโชว์ทุกแท็บ
//  - เล่น: หมวดโลกเป็นชิปแถวเดียว · โหมดเป็นแถวเลื่อนข้าง · ซ่อนตัวละคร/คำอธิบายหมวด/การ์ด "วันนี้ทำอะไรดี" (มีแท็บแล้ว)
//  - แถบเลื่อนสีทองแบบ UI Moments (MIT, guanmo-ai) · ปิดได้ LS murim_tmob=0
// ============================================================
(function(){
if(window._tmob)return;
const $=id=>document.getElementById(id);
const LSg=(k,d)=>{try{return window.LS?LS.get(k,d):d}catch(e){return d}};
const TABS=[['play','เล่น','tmPlay'],['today','วันนี้','tmToday'],['modes','โหมดพิเศษ','tmModes'],['more','อื่นๆ','tmMore']];
// ลูกของ #title → แท็บ
const MAP={frToday:'tmA',lpTitle:'tmA',wcBtn:'tmA',lgTBtn:'tmA',obRow:'tmB',nbRow:'tmC',contBox:'tmC',tNews:'tmC',syncSt:'tmC',tmMoreB:'tmC',frCont:'tmP',tStartIn:'tmP',tHero:'tmP',tHeroCap:'tmP',tdTitle:'tmP',tbcW:'tmP',tbcYr:'tmP',tmCom:'tmC'};
const KEEP=new Set(['tTop','frTopR','tmTabs','tbg2','frTint','titleBg','tSup']);
const ic=p=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const css=`
#tmTabs,#tmMoreB{display:none}
html:root body.tmb.tmb.tmb.tmb.tmb #title.on:not(#tmZ){gap:10px!important;justify-content:flex-start!important}
html:root body.tmb.tmb.tmb.tmb.tmb #title #tHero,html:root body.tmb.tmb.tmb.tmb.tmb #title #tHeroCap,html:root body.tmb.tmb.tmb.tmb.tmb #title #tdTitle,html:root body.tmb.tmb.tmb.tmb.tmb #wPick .wcH,html:root body.tmb.tmb.tmb.tmb.tmb #wPick .wpH small,html:root body.tmb.tmb.tmb.tmb.tmb #title #legends,html:root body.tmb.tmb.tmb.tmb.tmb #title.on>#tNews:not(#tmZ):not(#tmZ){display:none!important}
html:root body.tmb.tmb.tmb.tmb.tmb #title .big{margin:2px 0 0!important}
html:root body.tmb.tmb.tmb.tmb.tmb #title .big .gold{font-size:30px!important;line-height:1.1!important}
html:root body.tmb.tmb.tmb.tmb.tmb #title .big small{display:none!important}
/* แท็บ */
html:root body.tmb.tmb.tmb.tmb.tmb #tmTabs{order:4!important;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));position:relative;flex:none;padding:4px;border-radius:16px;background:var(--card);border:1px solid var(--line);box-shadow:0 2px 10px rgba(0,0,0,.25)}
#tmTabs button{position:relative;z-index:1;height:42px;min-width:0;border:0;background:none;color:var(--mut);font:inherit;font-size:14px;font-weight:600;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:5px;padding:0 2px;white-space:nowrap;cursor:pointer;transition:color .2s;-webkit-tap-highlight-color:transparent}
#tmTabs button.on{color:var(--onacc)}
#tmTabs button:active{transform:scale(.95)}
#tmTabs .tmI{position:absolute;z-index:0;top:4px;bottom:4px;left:4px;width:calc((100% - 8px)/4);border-radius:12px;background:var(--fG);box-shadow:0 2px 12px color-mix(in srgb,var(--fG) 40%,transparent);transition:transform .34s cubic-bezier(.3,1.35,.5,1);pointer-events:none}
#tmTabs .bd{min-width:18px;height:18px;padding:0 5px;box-sizing:border-box;border-radius:9px;background:var(--fA);color:#fff;font-size:11px;font-weight:700;line-height:18px;text-align:center}
#tmTabs button.on .bd{background:var(--onacc);color:var(--fG)}
#tmTabs .dt{width:7px;height:7px;border-radius:50%;background:var(--fA);flex:none}
#tmTabs button.on .dt{background:var(--onacc)}
@media (prefers-reduced-motion:reduce){#tmTabs .tmI{transition:none}}
/* เล่น: ซ่อนของแท็บอื่น */
html:root body.tmb.tmb.tmb.tmb.tmb.tmPlay #title.on>.tmA:not(#tmZ):not(#tmZ),html:root body.tmb.tmb.tmb.tmb.tmb.tmPlay #title.on>.tmB:not(#tmZ):not(#tmZ),html:root body.tmb.tmb.tmb.tmb.tmb.tmPlay #title.on>.tmC:not(#tmZ):not(#tmZ),html:root body.tmb.tmb.tmb.tmb.tmb.tmPlay #uaEnt,html:root body.tmb.tmb.tmb.tmb.tmb.tmPlay #pvEnt{display:none!important}
html:root body.tmb.tmb.tmb.tmb.tmb.tmToday #title.on>.tmP:not(#tmZ):not(#tmZ),html:root body.tmb.tmb.tmb.tmb.tmb.tmToday #title.on>.tmW:not(#tmZ):not(#tmZ),html:root body.tmb.tmb.tmb.tmb.tmb.tmToday #title.on>.tmB:not(#tmZ):not(#tmZ),html:root body.tmb.tmb.tmb.tmb.tmb.tmToday #title.on>.tmC:not(#tmZ):not(#tmZ){display:none!important}
html:root body.tmb.tmb.tmb.tmb.tmb.tmModes #title.on>.tmP:not(#tmZ):not(#tmZ),html:root body.tmb.tmb.tmb.tmb.tmb.tmModes #title.on>.tmA:not(#tmZ):not(#tmZ),html:root body.tmb.tmb.tmb.tmb.tmb.tmModes #title.on>.tmC:not(#tmZ):not(#tmZ){display:none!important}
html:root body.tmb.tmb.tmb.tmb.tmb.tmMore #title.on>.tmP:not(#tmZ):not(#tmZ),html:root body.tmb.tmb.tmb.tmb.tmb.tmMore #title.on>.tmW:not(#tmZ):not(#tmZ),html:root body.tmb.tmb.tmb.tmb.tmb.tmMore #title.on>.tmA:not(#tmZ):not(#tmZ),html:root body.tmb.tmb.tmb.tmb.tmb.tmMore #title.on>.tmB:not(#tmZ):not(#tmZ){display:none!important}
/* เล่น: หมวดโลกเป็นชิป 2×2 (เห็นครบทุกหมวด ไม่ต้องปัด) */
html:root body.tmb.tmb.tmb.tmb.tmb #wPick .wcT{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important;padding:4px 0 8px!important;margin:0!important;overflow:visible!important}
html:root body.tmb.tmb.tmb.tmb.tmb #wPick .wcT>button{position:relative;width:100%!important;min-width:0!important;height:40px!important;min-height:0!important;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:6px!important;padding:0 10px 0 6px!important;margin:0!important;border-radius:999px!important;font-size:14px!important;line-height:1!important;white-space:nowrap;overflow:visible!important;text-align:left}
html:root body.tmb.tmb.tmb.tmb.tmb #wPick .wcT>button>i{width:28px!important;height:28px!important;margin:0!important;flex:none;display:flex!important;align-items:center;justify-content:center;font-size:18px!important}
html:root body.tmb.tmb.tmb.tmb.tmb #wPick .wcT>button>i .pxi{width:24px!important;height:24px!important}
html:root body.tmb.tmb.tmb.tmb.tmb #wPick .wcT>button>small{display:none!important}
html:root body.tmb.tmb.tmb.tmb.tmb #wPick .wcT>button>.nw{position:absolute!important;top:-7px!important;right:6px!important;left:auto!important;font-size:9px!important;padding:1px 5px!important;border-radius:6px!important;line-height:1.3!important}
/* เล่น: โหมดเห็นครบทุกปุ่ม (ตัดบรรทัดได้ · เดิมแถวเดียวเลื่อนข้างแล้วหลุดขอบจอ/โหมดที่เลือกอยู่มองไม่เห็น) */
html:root body.tmb.tmb.tmb.tmb.tmb #wPick .wpC{flex-wrap:wrap!important;overflow:visible!important;align-items:center;gap:6px!important;max-width:100%;box-sizing:border-box}
html:root body.tmb.tmb.tmb.tmb.tmb #wPick .wpC>span[data-ux]{display:none!important}
html:root body.tmb.tmb.tmb.tmb.tmb #wPick .wpC>button{flex:0 1 auto!important;min-width:0;white-space:nowrap;padding-left:12px!important;padding-right:12px!important}
/* โหมดพิเศษ: กล่องโลกเหลือแค่สากลภพ + ภพผู้เล่น + ติดเกาะ */
html:root body.tmb.tmb.tmb.tmb.tmb.tmModes #title>.box.opts{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important}
html:root body.tmb.tmb.tmb.tmb.tmb.tmModes #wPick{background:none!important;background-image:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;display:flex!important;flex-direction:column;gap:10px}
html:root body.tmb.tmb.tmb.tmb.tmb.tmModes #wPick>*:not(#uaEnt):not(#pvEnt):not(#isEnt){display:none!important}
html:root body.tmb.tmb.tmb.tmb.tmb.tmModes #wPick>*{margin:0!important}
/* วันนี้: 4 ช่องเป็นตาราง 2×2 */
html:root body.tmb.tmb.tmb.tmb.tmb.tmToday #frToday{display:grid!important;grid-template-columns:1fr 1fr;gap:10px;margin:0!important}
html:root body.tmb.tmb.tmb.tmb.tmb.tmToday #frToday button{min-height:86px;padding:12px!important;gap:4px!important}
html:root body.tmb.tmb.tmb.tmb.tmb.tmToday #frToday button b{font-size:15px!important}
html:root body.tmb.tmb.tmb.tmb.tmb.tmToday #frToday button small{font-size:12.5px!important}
html:root body.tmb.tmb.tmb.tmb.tmb.tmToday #title>#wcBtn,html:root body.tmb.tmb.tmb.tmb.tmb.tmToday #title>#lgTBtn{width:100%!important;margin:0!important}
/* อื่นๆ */
html:root body.tmb.tmb.tmb.tmb.tmb #tmMoreB{order:10!important;display:grid;grid-template-columns:1fr 1fr;gap:10px}
#tmMoreB button{min-height:56px;display:flex;align-items:center;gap:10px;padding:0 14px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-size:14.5px;font-weight:600;text-align:left;cursor:pointer}
#tmMoreB button i{color:var(--fG);display:flex;flex:none}
#tmMoreB button:active{transform:scale(.97)}
html:root body.tmb.tmb.tmb.tmb.tmb.tmMore #title>#nbRow,html:root body.tmb.tmb.tmb.tmb.tmb.tmMore #title>#contBox{margin:0!important}
html:root body.tmb.tmb.tmb.tmb.tmb.tmMore #title.on>#syncSt:not(#tmZ){display:block!important;padding:12px 14px;border-radius:14px;border:1px solid color-mix(in srgb,var(--fA) 55%,transparent);background:color-mix(in srgb,var(--fA) 12%,var(--card));font-size:13px;line-height:1.45;text-align:left}
html:root body.tmb.tmb.tmb.tmb.tmb.tmMore #title.on>#syncSt.frOk:not(#tmZ):not(#tmZ){display:none!important}
html:root body.tmb.tmb.tmb.tmb.tmb.tmMore #title.on>#nbRow:not(#tmZ):not(#tmZ){grid-template-columns:1fr!important}
html:root body.tmb.tmb.tmb.tmb.tmb.tmMore #title.on>#nbRow>button{width:100%!important}
/* เนื้อหาท้ายหน้าไม่จมใต้แถบล่าง (ปุ่มเกิด + เมนู สูง ~150px) */
html:root body.tmb.tmb.tmb.tmb.tmb #title.on:not(#tmZ){padding-bottom:calc(190px + env(safe-area-inset-bottom))!important}
/* ชุมชน: เฟสบุ๊ก + ดิสคอร์ด (เดิมช่อง "ชุมชน" ในแถววันนี้ถูกแทนที่ → หาทางเข้าไม่เจอ) */
#tmCom{display:none}
html:root body.tmb.tmb.tmb.tmb.tmb #tmCom{order:9!important;display:flex;align-items:center;gap:12px;width:100%;min-height:68px;padding:10px 14px;border-radius:16px;border:1px solid color-mix(in srgb,#5865f2 55%,var(--line));background:linear-gradient(100deg,color-mix(in srgb,#5865f2 22%,var(--card)),color-mix(in srgb,#1877f2 16%,var(--card)));color:var(--ink);font:inherit;text-align:left;cursor:pointer;box-sizing:border-box}
#tmCom .ic{display:flex;gap:6px;flex:none}#tmCom .ic span{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;color:#fff}
#tmCom .ic .fb{background:#1877f2}#tmCom .ic .dc{background:#5865f2}
#tmCom .tx{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.3}#tmCom .tx b{font-size:15.5px}#tmCom .tx small{font-size:12.5px;color:var(--mut)}
#tmCom:active{transform:scale(.98)}
/* เปลี่ยนแท็บ: เนื้อหาเลื่อนขึ้นนุ่มๆ */
@keyframes tmIn1{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
html:root body.tmb.tmb.tmb.tmb.tmb #title>.tmFx{animation:tmIn1 .26s ease-out both}
@media (prefers-reduced-motion:reduce){html:root body.tmb.tmb.tmb.tmb.tmb #title>.tmFx{animation:none}}
`;
let tab='play',wasOn=false,lastBd='',lastDt='';
function setTab(k,fx){
 const i=Math.max(0,TABS.findIndex(t=>t[0]===k));tab=TABS[i][0];
 const b=document.body;TABS.forEach(t=>{const on=t[0]===tab;if(b.classList.contains(t[2])!==on)b.classList.toggle(t[2],on)});
 const bar=$('tmTabs');if(bar){bar.querySelectorAll('button').forEach((x,j)=>{const on=j===i;if(x.classList.contains('on')!==on)x.classList.toggle('on',on);x.setAttribute('aria-selected',on?'true':'false')});const ind=bar.querySelector('.tmI');if(ind)ind.style.transform=`translateX(${i*100}%)`}
 if(fx){try{window.scrollTo({top:0,behavior:'instant'})}catch(e){window.scrollTo(0,0)}
  const T=$('title');if(T){const cls={play:'tmP',today:'tmA',modes:'tmB',more:'tmC'}[tab];T.querySelectorAll(':scope>.tmFx').forEach(e=>e.classList.remove('tmFx'));
   void T.offsetWidth;T.querySelectorAll(':scope>.'+cls+(tab==='play'?',:scope>.tmW':tab==='modes'?',:scope>.tmW':'')).forEach(e=>e.classList.add('tmFx'));setTimeout(()=>{T.querySelectorAll(':scope>.tmFx').forEach(e=>e.classList.remove('tmFx'))},400)}
  try{vib&&vib(8)}catch(e){}}
}
function build(T){
 if(!$('tmTabs')){const d=document.createElement('div');d.id='tmTabs';d.setAttribute('role','tablist');d.setAttribute('aria-label','หน้าแรก');
  d.innerHTML='<span class="tmI" aria-hidden="true"></span>'+TABS.map(t=>`<button type="button" role="tab" data-t="${t[0]}"><span>${t[1]}</span><span class="tmX"></span></button>`).join('');
  d.querySelectorAll('button').forEach(x=>x.onclick=()=>{if(x.dataset.t!==tab)setTab(x.dataset.t,1)});
  const big=T.querySelector(':scope>.big');if(big)big.insertAdjacentElement('afterend',d);else T.prepend(d);setTab(tab,0)}
if(!$('tmCom')){const d=document.createElement('button');d.type='button';d.id='tmCom';
  d.innerHTML='<span class="ic"><span class="fb">'+ic('<path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>')+'</span><span class="dc">'+ic('<path d="M8 17c-2 0-4-1-5-2 0-5 2-9 3-10 1-.5 3-1 4-1l.5 1h3l.5-1c1 0 3 .5 4 1 1 1 3 5 3 10-1 1-3 2-5 2l-1-2M8.5 12.5h.01M15.5 12.5h.01"/>')+'</span></span><span class="tx"><b>ชุมชนผู้เล่น</b><small>กลุ่มเฟสบุ๊ก · ดิสคอร์ด · แจ้งบั๊ก หาเพื่อนเล่น</small></span>';
  d.onclick=()=>{try{openFbGroup()}catch(e){}};T.appendChild(d)}
 if(!$('tmMoreB')){const d=document.createElement('div');d.id='tmMoreB';
  const B=[['เมนู · ตั้งค่า','<path d="M4 7h16M4 12h16M4 17h16"/>',()=>{try{openTitleMenu()}catch(e){}}],['โปรไฟล์','<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',()=>{try{openProfile()}catch(e){}}],['ร้านค้า','<path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18"/>',()=>{try{openStore()}catch(e){}}],['สนับสนุนเกม','<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/>',()=>{try{openSupport()}catch(e){}}]];
  d.innerHTML=B.map(x=>`<button type="button"><i>${ic(x[1])}</i><span>${x[0]}</span></button>`).join('');d.querySelectorAll('button').forEach((x,i)=>x.onclick=B[i][2]);
  const ref=$('nbRow');if(ref)ref.insertAdjacentElement('beforebegin',d);else T.appendChild(d)}
}
function mark(T){
 for(const c of T.children){const id=c.id;let k='';
  if(id&&MAP[id])k=MAP[id];else if(c.classList.contains('frAct'))k='tmP';else if(c.classList.contains('box')&&c.classList.contains('opts'))k='tmW';else if(id&&KEEP.has(id))k='';
  if(k&&!c.classList.contains(k)){c.classList.remove('tmP','tmA','tmB','tmC','tmW');c.classList.add(k)}}
}
function badges(){
 const bar=$('tmTabs');if(!bar)return;
 const td=$('tdTitle'),m=td&&(td.textContent||'').match(/เหลือ\s*(\d+)/),n=m?+m[1]:0,dot=!!document.querySelector('#frToday button.dot');
 const bd=n>0?String(n):dot?'•':'';
 const ss=$('syncSt'),warn=!!(ss&&!ss.classList.contains('frOk')&&/ยังไม่|⚠|ไม่ได้|ล้มเหลว/.test(ss.textContent||''));
 const dt=warn?'m':'';
 if(bd!==lastBd){lastBd=bd;const x=bar.querySelector('[data-t="today"] .tmX');if(x)x.className='tmX'+(bd?bd==='•'?' dt':' bd':'');if(x)x.textContent=bd==='•'?'':bd}
 if(dt!==lastDt){lastDt=dt;const x=bar.querySelector('[data-t="more"] .tmX');if(x)x.className='tmX'+(warn?' dt':'')}
}
function tick(){
 try{
  const b=document.body,T=$('title');if(!b||!T)return;
  const on=T.classList.contains('on')&&!!b.dataset.front&&!b.classList.contains('desk')&&!T.classList.contains('nb')&&String(LSg('murim_tmob',1))!=='0';
  if(on){build(T);mark(T);if(!wasOn){setTab('play',0)}if(!b.classList.contains('tmb'))b.classList.add('tmb');badges()}
  else if(b.classList.contains('tmb')){b.classList.remove('tmb');TABS.forEach(t=>b.classList.remove(t[2]))}
  wasOn=on;
 }catch(e){console.error('tmob',e)}
}
const st=document.createElement('style');st.id='tmCss';st.textContent=css;document.head.appendChild(st);
// ปุ่ม "โหมด" ในแถบล่าง → กลับแท็บเล่นก่อน (ตัวเลือกโหมดอยู่ที่นั่น)
document.addEventListener('click',e=>{try{if(tab!=='play'&&document.body.classList.contains('tmb')&&e.target.closest&&e.target.closest('#frMode'))setTab('play',1)}catch(x){}},true);
tick();setInterval(tick,600);
window._tmob={tick,setTab,get tab(){return tab}};
try{wReady('tmob')}catch(e){}
})();
