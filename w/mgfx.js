// ============================================================
// /w/mgfx.js 🎮 มินิเกมมีชีวิต (BLOCK 374) — ชั้นแสดงผลทับมินิเกมทุกแบบ (mg2 ทุกโลก + มินิเกมกลาง mgx) · ไม่แตะกติกา/คะแนน/เซฟ
//  1) เวทีพิกเซล .mfS: ฉากพิกเซลตอนนี้ (#game .scene canvas) เป็นพื้นหลัง + ตัวละครเรา (svDraw) ยืนอยู่ · หายใจเบาๆ
//     ทำได้ดี (คะแนนขึ้น / sfx good) → ยิ้ม + กระโดด + ป้าย "+" · พลาด (sfx hit/bad) → เจ็บ + สั่น
//  2) เวลาเหลือ ≤3 วิ (อ่าน #m2T) → เวทีกระพริบแดง + แถบเวลาเดิม .m2Tbar เป็นสีแดง
//  3) หน้าเริ่มเกม .m2Rdy: นิ้วชี้สาธิต 👆 + ตัวอักษรใหญ่ขึ้น · ปุ่มในเกมสูงอย่างน้อย 44px บนมือถือ
//  4) ธีมเฉพาะเกม: ไลฟ์ (#m4C หน้าจอไลฟ์ + คนดูวิ่ง) · ถนน/เลน (#m2L พื้นเลื่อน) · ต่อราคา (#m4F หน้าแม่ค้าพิกเซลเปลี่ยนสีหน้า)
//  5) จบเกม: ป้ายผล ★ ที่เกาะ · จดผลลงธง S.edf (mg_<id>_hi / _lo · mg_ace / mg_flop) → เหตุการณ์ต่อเนื่องใน w/evp-mgf.js
//  ปิดได้ LS murim_mgfx=0 · ลดแอนิเมชัน (body.mRM) = เวทีนิ่ง
// ============================================================
try{(()=>{
if(window._mgfx)return;
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}};
if(String(LSg('murim_mgfx',1))==='0'){try{wReady('mgfx')}catch(e){}return}
const $=id=>document.getElementById(id);
const KS={mg2:1,mgx:1};
let CUR=null;            // {id,inst,t0} เกม mg2 ที่กำลังเล่น (จากการห่อ init ของแต่ละเกม)
let pollT=0,lastSc=0;

// ---------- CSS ----------
const st=document.createElement('style');st.id='mfCss';st.textContent=`
#modal[data-k="mg2"] .mfS,#modal[data-k="mgx"] .mfS{position:relative;height:74px;margin:2px 0 8px;border-radius:12px;overflow:hidden;background:linear-gradient(#2a2440,#171322);border:1px solid #ffffff1a}
#modal .mfS .mfBg{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;object-fit:cover;opacity:.42;filter:saturate(.7)}
#modal .mfS.mfSc{height:auto;aspect-ratio:5/1;max-height:120px}#modal .mfS.mfSc .mfBg{opacity:1;filter:none;object-fit:cover}#modal .mfS.mfSc::after{display:none}
#modal .mfS::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0008,#0000 45%,#0006);pointer-events:none}
#modal .mfS .mfAv{position:absolute;left:50%;margin-left:-32px;bottom:-4px;width:64px;height:71px;image-rendering:pixelated;z-index:1;animation:mfBr 1.4s steps(2) infinite}
#modal .mfS .mfAv.hop{animation:mfHop .42s var(--tx-ez,cubic-bezier(.2,.8,.2,1))}
#modal .mfS .mfAv.shk{animation:mfShk .36s linear}
@keyframes mfBr{50%{transform:translateY(1px)}}
@keyframes mfHop{40%{transform:translateY(-12px)}}
@keyframes mfShk{20%{transform:translateX(-4px)}40%{transform:translateX(4px)}60%{transform:translateX(-3px)}80%{transform:translateX(2px)}}
#modal .mfS .mfPop{position:absolute;left:calc(50% + 34px);top:12px;z-index:2;font-weight:900;font-size:15px;color:#9df0a8;text-shadow:0 1px 0 #000;opacity:0;pointer-events:none}
#modal .mfS .mfPop.on{animation:mfUp .7s var(--tx-ez,cubic-bezier(.2,.8,.2,1))}
#modal .mfS .mfPop.bad{color:#ff9a8a}
@keyframes mfUp{0%{opacity:0;transform:translateY(6px)}25%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}
#modal .mfS.low::before{content:'';position:absolute;inset:0;z-index:1;background:#c0303033;animation:mfLow .5s steps(2) infinite;pointer-events:none}
@keyframes mfLow{50%{opacity:.35}}
#modal .m2Tbar.mfLowT i{background:#e0584a!important}
#modal[data-k="mg2"] .m2Rdy .m2RdyI{position:relative;display:inline-block}
#modal[data-k="mg2"] .m2Rdy .m2RdyI::after{content:'👆';position:absolute;right:-26px;bottom:-14px;font-size:26px;animation:mfTap 1s var(--tx-ez,cubic-bezier(.2,.8,.2,1)) infinite}
@keyframes mfTap{0%,100%{transform:translate(0,0)}45%{transform:translate(-6px,-8px) scale(.92)}}
#modal[data-k="mg2"] .m2Rdy .m2RdyH{font-size:16px;line-height:1.55;margin:10px 0}
#modal[data-k="mg2"] .m2Rdy .m2Go{min-height:52px;font-size:17px;width:100%}
@media (max-width:700px){#modal[data-k="mg2"] #m2B button:not([style*="absolute"]),#modal[data-k="mgx"] .mgxPad button,#modal[data-k="mgx"] .mgxPair button{min-height:44px}}
#modal #m4C .mfLv{position:absolute;inset:0;pointer-events:none;z-index:0}
#modal #m4C .mfLv canvas{position:absolute;left:50%;bottom:0;width:96px;height:106px;transform:translateX(-50%);image-rendering:pixelated;opacity:.4}
#modal #m4C .mfLv .bar{position:absolute;left:8px;right:8px;top:8px;display:flex;gap:6px;align-items:center;font-size:12px;color:#fff}
#modal #m4C .mfLv .bar b{background:#e0303a;padding:1px 7px;border-radius:4px;letter-spacing:.5px}
#modal #m4C .mfLv .bar span{background:#0008;padding:1px 7px;border-radius:4px}
#modal #m4C>button{z-index:1}
#modal #m2L.mfRd::before{content:'';position:absolute;left:0;right:0;top:-40px;bottom:0;background:repeating-linear-gradient(180deg,#0000 0 30px,#ffffff10 30px 40px);animation:mfRoad .4s linear infinite;pointer-events:none}
@keyframes mfRoad{to{transform:translateY(40px)}}
#modal #m4F.mfVdW{display:flex!important;align-items:center;justify-content:center;gap:4px;font-size:28px!important}
#modal #m4F .mfVd{width:84px;height:93px;image-rendering:pixelated}
body.mRM #modal .mfS .mfAv,body.mRM #modal .mfS.low::before,body.mRM #modal[data-k="mg2"] .m2Rdy .m2RdyI::after,body.mRM #modal #m2L.mfRd::before{animation:none!important}
@media (prefers-reduced-motion:reduce){#modal .mfS .mfAv,#modal .mfS.low::before,#modal[data-k="mg2"] .m2Rdy .m2RdyI::after,#modal #m2L.mfRd::before{animation:none!important}}`;
document.head.appendChild(st);

// ---------- ตัวละครเรา ----------
function look(mood){let l=null;try{l=S&&S.mw&&typeof mwLookMe==='function'?mwLookMe(S.mw):typeof meLook==='function'?meLook():null}catch(e){l=null}
 if(!l||l.beast){try{const s=S||{};l=Object.assign({},s.look||{},{age:Math.max(14,s.age|0)});if(!s.look){l.g=s.gender||'ชาย';l.seed=(String(s.name||'').length*7)|0}}catch(e){l={}}}
 l=Object.assign({},l,{mood:mood||'neutral'});delete l.beast;return l}
function drawAv(cv,mood){try{if(typeof svDraw==='function')svDraw(cv,look(mood))}catch(e){}}

// ---------- เวที ----------
// ฉากตามเกม (w/mgsc.js): หาเกมจากข้อความวิธีเล่น/ชื่อในหน้า แล้วเลือกฉาก · ไม่เจอ = ใช้ฉากที่ตัวละครอยู่
function gameOf(m){try{const G=window._mg2G||{};if(m.dataset.k!=='mg2')return null;if(CUR&&CUR.inst&&CUR.id)return CUR.id;const hw=((m.querySelector('.m2RdyH')||{}).textContent||'').trim(),ht=(m.querySelector('h3')||{}).textContent||'';
 for(const id in G){const g=G[id];if(g&&g.how&&hw&&g.how.trim()===hw)return id}for(const id in G){const g=G[id];if(g&&g.n&&ht.includes(g.n))return id}}catch(e){}return null}
function sceneKey(m){const X=window._mgsc;if(!X)return null;const id=gameOf(m);const tx=[(m.querySelector('h3')||{}).textContent,(m.querySelector('p.tag2')||{}).textContent].join(' ');
 let k=id?X.pick(id,''):null;if(!k&&id){const g=(window._mg2G||{})[id];k=X.pick(null,[g&&g.n,g&&g.how,tx].join(' '))}if(!k)k=X.pick(null,tx);if(!k&&m.dataset.k==='mgx'){const kd=m.querySelector('.mgxL')?'lie':m.querySelector('#mgxA')?'alloc':m.querySelector('.mgxT')?'talk':null;if(kd)k=X.pick(kd,'')}return k}
let SCN=null;
function stage(m){if(!m||m.querySelector('.mfS'))return;const h=m.querySelector('h3');if(!h)return;
 const s=document.createElement('div');s.className='mfS';s.setAttribute('aria-hidden','true');
 const bg=document.createElement('canvas');bg.className='mfBg';bg.width=160;bg.height=56;
 try{const sc=document.querySelector('#game.on .scene canvas');if(sc&&sc.width){const c=bg.getContext('2d');c.imageSmoothingEnabled=false;const sh=Math.min(sc.height,Math.round(sc.width*56/160));c.drawImage(sc,0,Math.max(0,sc.height-sh-Math.round(sc.height*.08)),sc.width,sh,0,0,160,56)}}catch(e){}
 const av=document.createElement('canvas');av.className='mfAv';av.width=56;av.height=62;drawAv(av,'neutral');
 const pp=document.createElement('span');pp.className='mfPop';
 s.append(bg,av,pp);h.after(s);
 try{if(SCN)SCN.stop();SCN=null;const k=sceneKey(m);if(k&&window._mgsc){const sc=window._mgsc.make(bg,k,()=>look('neutral'));if(sc){SCN=sc;s.dataset.sc=k;s.classList.add('mfSc');av.style.display='none'}}}catch(e){}
 const T=$('m2T');if(T&&!T._mf){T._mf=1;   // แถบเวลามีอยู่แล้ว (.m2Tbar) → แค่ทำให้แดงตอนใกล้หมด
  const up=()=>{const n=+T.textContent||0,low=n<=3&&!!(CUR&&CUR.inst);s.classList.toggle('low',low);try{SCN&&SCN.low(low)}catch(e){}const tb=m.querySelector('.m2Tbar');if(tb)tb.classList.toggle('mfLowT',low)};
  try{new MutationObserver(up).observe(T,{childList:true,characterData:true,subtree:true})}catch(e){}}}
let rt=0;
function react(good,txt){const m=$('modal');if(!m||!KS[m.dataset.k])return;const s=m.querySelector('.mfS');if(!s)return;try{if(SCN&&s.classList.contains('mfSc'))SCN.react(good)}catch(e){}const av=s.querySelector('.mfAv'),pp=s.querySelector('.mfPop');
 drawAv(av,good?'happy':'hurt');av.classList.remove('hop','shk');void av.offsetWidth;av.classList.add(good?'hop':'shk');
 if(pp){pp.textContent=txt||(good?'+1':'พลาด');pp.className='mfPop';void pp.offsetWidth;pp.className='mfPop on'+(good?'':' bad')}
 clearTimeout(rt);rt=setTimeout(()=>{try{drawAv(av,'neutral');av.classList.remove('hop','shk')}catch(e){}},700)}

// ---------- ธีมเฉพาะเกม ----------
function themes(m){
 const L=m.querySelector('#m2L');if(L&&!L.classList.contains('mfRd'))L.classList.add('mfRd');
 const C=m.querySelector('#m4C');if(C&&!C.querySelector('.mfLv')){const d=document.createElement('div');d.className='mfLv';let n=200+Math.floor(Math.random()*3800);
  d.innerHTML=`<div class="bar"><b>🔴 LIVE</b><span class="v">👁 ${n.toLocaleString('th-TH')}</span></div><canvas width="56" height="62"></canvas>`;C.prepend(d);drawAv(d.querySelector('canvas'),'happy');
  const v=d.querySelector('.v');const iv=setInterval(()=>{if(!d.isConnected)return clearInterval(iv);n=Math.max(50,n+Math.round((Math.random()-.35)*120));v.textContent='👁 '+n.toLocaleString('th-TH')},900)}
 const F=m.querySelector('#m4F');if(F&&!F.classList.contains('mfVdW')){F.classList.add('mfVdW');const cv=document.createElement('canvas');cv.className='mfVd';cv.width=56;cv.height=62;const seed=7+Math.floor(Math.random()*40);
  const vl=md=>({robe:'#7a3a4a',trim:'#c89a5a',skin:'#c89a7a',hair:'#2a1a14',age:48,g:'หญิง',seed,mood:md});
  const em=document.createElement('span');em.className='mfEm';
  const sync=()=>{const t=(F.dataset.mfE=[...F.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join('').trim()||F.dataset.mfE||'');if(t){em.textContent=t;[...F.childNodes].forEach(x=>{if(x.nodeType===3)x.remove()})}
   const md=/😠|🤬/.test(em.textContent)?'angry':/😬/.test(em.textContent)?'sad':/😐/.test(em.textContent)?'neutral':'happy';try{svDraw(cv,vl(md))}catch(e){}};
  F.append(cv,em);sync();try{new MutationObserver(()=>{if([...F.childNodes].some(x=>x.nodeType===3))sync()}).observe(F,{childList:true})}catch(e){}}}

// ---------- รู้ว่าเล่นเกมไหน + คะแนนขึ้นลง ----------
function wrapG(){const G=window._mg2G;if(!G)return;for(const id in G){const g=G[id];if(!g||typeof g.init!=='function'||g.init._mf)continue;const o=g.init;
 const w=function(B,api){const inst=o.apply(this,arguments);CUR={id,inst,t0:Date.now()};lastSc=0;clearInterval(pollT);
  pollT=setInterval(()=>{try{if(!CUR||!api.live()){clearInterval(pollT);return}const v=+CUR.inst.sc()||0;if(v>lastSc+.004)react(true);lastSc=v;}catch(e){clearInterval(pollT)}},220);
  setTimeout(()=>{try{const m=$('modal');if(m&&m.dataset.k==='mg2'){themes(m);const S0=m.querySelector('.mfS');if(S0&&!S0.classList.contains('mfSc')){S0.remove();stage(m)}}}catch(e){}},30);return inst};
 w._mf=1;g.init=w}}
// เสียงที่เกมเล่นอยู่แล้ว = สัญญาณดี/พลาด (mgx ใช้ sfx('good')/sfx('hit'))
try{if(typeof sfx==='function'&&!window._mfSfx){window._mfSfx=1;const _s=sfx;sfx=function(k){try{const m=$('modal');if(m&&KS[m.dataset.k]&&modalOpen){if(k==='good'||k==='rare')react(true);else if(k==='hit'||k==='bad')react(false)}}catch(e){}return _s.apply(this,arguments)}}}catch(e){}

// ---------- จบเกม: ป้ายผล + จดธงสำหรับเรื่องต่อ ----------
const HI=.85,LO=.3;
function grade(sc){return sc>=.9?'ยอดเยี่ยม ★★★':sc>=.6?'ดี ★★':sc>=.3?'พอใช้ ★':'พลาด'}
function record(sc){try{if(!S||!S.alive)return;const c=CUR;CUR=null;clearInterval(pollT);const f=S.edf=S.edf||{};const H=S._mfH=S._mfH||{n:0,hi:0,lo:0};H.n++;
 if(c&&c.id){if(sc>=HI)f['mg_'+c.id+'_hi']=1;if(sc<LO)f['mg_'+c.id+'_lo']=1}
 if(sc>=HI){H.hi++;H.lo=0}else if(sc<LO){H.lo++;H.hi=Math.max(0,H.hi-1)}
 if(H.hi>=3)f.mg_ace=1;if(H.lo>=3)f.mg_flop=1;
 const g=c&&window._mg2G&&window._mg2G[c.id];try{toast(`${g?g.ic+' '+g.n:'🎮 มินิเกม'} · ${grade(sc)}`)}catch(e){}}catch(e){}}
try{const _e=window._pxEndFx;window._pxEndFx=function(sc){try{record(+sc||0)}catch(e){}return _e?_e.apply(this,arguments):undefined}}catch(e){}

// ---------- จับตอนหน้ามินิเกมเปิด ----------
function chk(){try{const m=$('modal');if(!m||!KS[m.dataset.k])return;if(m.dataset.k==='mg2')wrapG();stage(m);themes(m)}catch(e){}}
function watch(){const m=$('modal');if(!m||m._mfObs)return;m._mfObs=1;let q=0;
 try{new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;chk()})}).observe(m,{attributes:true,attributeFilter:['data-k'],childList:true})}catch(e){}}
watch();setTimeout(()=>{watch();wrapG()},1500);
try{wLoad('mgsc').catch(()=>{})}catch(e){}

window._mgfx={chk,react,record,get CUR(){return CUR}};
})()}catch(e){console.error('mgfx',e)}
try{wReady('mgfx')}catch(e){}
