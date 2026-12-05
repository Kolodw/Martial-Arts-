// ============================================================
// /w/nv.js 📖 หน้าเหตุการณ์แบบหน้านิยาย (ทุกโลกทุกโหมด · ใช้คู่กับ 🧹 หน้าจอแบบโล่ง BLOCK 331 · ปิดได้ใน ☰)
//  หน้าตัวเลือก: แผ่นเต็มความกว้างติดขอบล่าง (ฉากด้านบนยังเห็น) · สี/กระดาษ/หมึกตามโลก · หัวเรื่อง Mitr · เนื้อเรื่องใหญ่ บรรทัดห่าง
//  ตัวเลือกธรรมดามีเลข 1 2 3 · ทางพิเศษ (ทุ่มสุดตัว/ทางลับ/ตัวเลือกลับ) แยกใต้เส้น "ทางพิเศษ" · เอฟเฟกต์ลอย (fx2L) ไม่ทับตัวหนังสือ
//  เลือกแล้ว: การ์ดผลลัพธ์สั้นๆ (ไม่บังเกม · แตะปิด · หายเองใน 4.5 วิ · ไม่ขึ้นตอนออโต้/เร่งเวลา/มีหน้าต่างต่อ)
//  แค่หน้าตา: ไม่แตะเซฟ ไม่เปลี่ยนตัวเลือก · ปิดได้ (LS murim_nv=0) หรือปิดทั้งชุดหน้าจอโล่ง (murim_clean=0)
// ============================================================
try{(()=>{if(window._nv)return;
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}};
const on=()=>LSg('murim_clean',1)!==0&&LSg('murim_nv',1)!==0;
// ฟอนต์ (โหลดครั้งเดียว · ไม่มีก็ใช้ฟอนต์เดิมของเกม)
try{if(!document.getElementById('nvFont')){const l=document.createElement('link');l.id='nvFont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Mitr:wght@500&family=Trirong:wght@400;600&family=Sarabun:wght@400;600&display=swap';document.head.appendChild(l)}}catch(e){}
function WK(){try{if(typeof S==='undefined'||!S)return'murim';if(S.beastMode)return'beast';if(S.ch==='hell')return'hell';if(S.mw){if(S.mw.fog)return'fog';if(S.mw.sky)return'sky';if(S.mw.fan||S.mw.isk||S.mw.mag||S.mw.aca)return'fan';return'mw'}if(S.ch==='soul')return'soul';if(S.xt||(S.flags&&S.flags.eternal))return'god';if(S.xian)return'xian'}catch(e){}return'murim'}
const css=document.createElement('style');css.id='nvCss';css.textContent=`
html:root body #mask #modal#modal.nvP,#nvRes{--pg:#1d1712;--pg2:#2a2119;--tx:#f1e6d1;--mu:#b9a98d;--ac:#e0ad52;--ac2:#c0583e;--rule:#e0ad5244;--op:#ffffff07;--opb:#ffffff1f;--fb:'Trirong','Itim',serif}
html:root body #mask #modal#modal.nvP[data-nw=xian],#nvRes[data-nw=xian]{--pg:#111a1b;--pg2:#182728;--tx:#e7f0ea;--mu:#9db8ad;--ac:#86d6b5;--ac2:#3f9b82;--rule:#86d6b544}
html:root body #mask #modal#modal.nvP[data-nw=god],#nvRes[data-nw=god]{--pg:#1b1810;--pg2:#2a2412;--tx:#fbf3dc;--mu:#c9bb93;--ac:#ffd66b;--ac2:#ff9f5a;--rule:#ffd66b44}
html:root body #mask #modal#modal.nvP[data-nw=mw],#nvRes[data-nw=mw]{--pg:#f5f2ed;--pg2:#ffffff;--tx:#201d1a;--mu:#6b645a;--ac:#e2553b;--ac2:#2f6fd6;--rule:#00000016;--op:#ffffff;--opb:#00000017;--fb:'Sarabun','Itim',sans-serif}
html:root body #mask #modal#modal.nvP[data-nw=sky],#nvRes[data-nw=sky]{--pg:#0d1124;--pg2:#151d3a;--tx:#e9edff;--mu:#9aa5d2;--ac:#93b9ff;--ac2:#d58cff;--rule:#93b9ff40;--fb:'Sarabun','Itim',sans-serif}
html:root body #mask #modal#modal.nvP[data-nw=fog],#nvRes[data-nw=fog]{--pg:#1b1915;--pg2:#26221c;--tx:#eee5d4;--mu:#ab9f89;--ac:#cca66c;--ac2:#8b9a9f;--rule:#cca66c40}
html:root body #mask #modal#modal.nvP[data-nw=soul],#nvRes[data-nw=soul]{--pg:#160f1e;--pg2:#22162d;--tx:#f0e7fb;--mu:#af9ec9;--ac:#c58fff;--ac2:#ff8bbb;--rule:#c58fff40;--fb:'Sarabun','Itim',sans-serif}
html:root body #mask #modal#modal.nvP[data-nw=beast],#nvRes[data-nw=beast]{--pg:#121a12;--pg2:#1b2619;--tx:#eaf2e2;--mu:#a3b896;--ac:#a7d36a;--ac2:#d88a3a;--rule:#a7d36a40}
html:root body #mask #modal#modal.nvP[data-nw=hell],#nvRes[data-nw=hell]{--pg:#1a0d0d;--pg2:#2a1212;--tx:#f6e3dc;--mu:#c09a8f;--ac:#ff7a52;--ac2:#ff3f3f;--rule:#ff7a5240}
html:root body #mask #modal#modal.nvP[data-nw=fan],#nvRes[data-nw=fan]{--pg:#12141f;--pg2:#1c2033;--tx:#ecebff;--mu:#a3a6cc;--ac:#f2c66b;--ac2:#8fd0ff;--rule:#f2c66b40}
html:root body #mask#mask.on:has(#modal.nvP){background:linear-gradient(transparent 0,#0000 26%,#00000066 60%)!important;align-items:flex-end!important;padding:0!important}
html:root body #mask #modal#modal.nvP{width:100%!important;max-width:560px!important;margin:0 auto!important;border-radius:22px 22px 0 0!important;border:0!important;border-top:1px solid var(--rule)!important;
 background:linear-gradient(var(--pg2),var(--pg) 120px)!important;color:var(--tx)!important;box-shadow:0 -14px 40px #0009!important;max-height:68vh!important;
 padding:18px 18px calc(14px + env(safe-area-inset-bottom))!important;font-family:var(--fb)!important}
html:root body #mask #modal#modal.nvP>h3{font-family:'Mitr','Itim',sans-serif!important;font-weight:500!important;font-size:21px!important;line-height:1.28!important;color:var(--tx)!important;margin:2px 0 10px!important;text-align:left!important;letter-spacing:0!important;text-shadow:none!important}
html:root body #mask #modal#modal.nvP .nvCtx{all:unset;display:block!important;font:13px/1.35 'Sarabun','Itim',sans-serif!important;color:var(--ac)!important;margin:-4px 0 8px!important;order:-1}
html:root body #mask #modal#modal.nvP .nvCtx *{color:inherit!important;background:none!important;border:0!important;padding:0!important;margin:0 3px 0 0!important;font:inherit!important;display:inline!important;width:auto!important;flex:none!important}
html:root body #mask #modal#modal.nvP .nvRule{height:1px;background:linear-gradient(90deg,var(--rule),transparent);margin:0 0 12px}
html:root body #mask #modal#modal.nvP p.nvStory{font-family:var(--fb)!important;font-size:16.5px!important;line-height:1.8!important;color:var(--tx)!important;margin:0 0 14px!important;text-align:left!important}
html:root body #mask #modal#modal.nvP p.nvStory b{color:var(--ac)}
html:root body #mask #modal#modal.nvP{counter-reset:nvo}
html:root body #mask #modal#modal.nvP .opt{position:relative;display:block;text-align:left!important;font-family:var(--fb)!important;font-size:15.5px!important;line-height:1.45!important;color:var(--tx)!important;background:var(--op)!important;border:1px solid var(--opb)!important;border-radius:16px!important;padding:12px 14px 12px 50px!important;margin:0 0 9px!important;min-height:50px;box-shadow:none!important;transition:border-color .12s,transform .12s}
html:root body #mask #modal#modal.nvP .opt:active{transform:scale(.985)}
html:root body #mask #modal#modal.nvP .opt:hover{border-color:var(--ac)!important}
html:root body #mask #modal#modal.nvP .opt:not(.nvSp)::before{counter-increment:nvo;content:counter(nvo);position:absolute;left:14px;top:50%;transform:translateY(-50%);width:24px;height:24px;border-radius:50%;border:1px solid var(--rule);display:grid;place-items:center;font:500 12px/1 'Mitr',sans-serif;color:var(--ac)}
html:root body #mask #modal#modal.nvP .opt small{color:var(--mu)!important;font:12.5px/1.4 'Sarabun','Itim',sans-serif!important;margin-top:2px;display:block;opacity:1!important}
html:root body #mask #modal#modal.nvP .opt.nvSp{background:linear-gradient(90deg,color-mix(in srgb,var(--ac) 15%,transparent),transparent 80%)!important;border-color:var(--rule)!important;padding-left:14px!important}
html:root body #mask #modal#modal.nvP .nvSpl{display:flex;align-items:center;gap:8px;margin:14px 0 8px;font:12.5px/1 'Sarabun','Itim',sans-serif;color:var(--mu)}
html:root body #mask #modal#modal.nvP .nvSpl::after{content:"";flex:1;height:1px;background:var(--rule)}
html:root body #mask #modal#modal.nvP .clMore{color:var(--mu)!important;border-top-color:var(--rule)!important;font-family:'Sarabun','Itim',sans-serif!important}
html:root body #mask #modal#modal.nvP .clDet{color:var(--mu)}
html:root body #mask #modal#modal.nvP .xbtn{color:var(--mu)!important}
html:root body #mask #modal#modal.nvP .clCd{color:var(--ac2)!important}
body.nvOpen #fx2L{opacity:0!important;transition:opacity .2s}
html:root body #mask #modal#modal.nvP .mvNo,html:root body #mask #modal#modal.nvP::before{background:none}
/* การ์ดผลลัพธ์ */
#nvRes{position:fixed;left:10px;right:10px;bottom:calc(86px + env(safe-area-inset-bottom));max-width:540px;margin:0 auto;z-index:60;border-radius:20px;padding:14px 16px 12px;background:var(--pg2);color:var(--tx);border:1px solid var(--rule);box-shadow:0 14px 40px #000a;cursor:pointer;animation:nvUp .26s ease-out;font-family:'Sarabun','Itim',sans-serif}
#nvRes .k{font-size:12.5px;color:var(--ac,#e0ad52)}#nvRes h4{margin:3px 0 6px;font:500 17px/1.3 'Mitr','Itim',sans-serif}
#nvRes p{margin:0 0 8px;font-family:var(--fb,'Itim');font-size:15px;line-height:1.65;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
#nvRes .dl{display:flex;flex-wrap:wrap;gap:6px}#nvRes .dl span{font:600 12.5px/1 'Sarabun',sans-serif;padding:5px 9px;border-radius:99px;background:var(--op);border:1px solid var(--opb)}
#nvRes .g{color:#5fc98a}#nvRes .b{color:#ff7b6b}
#nvRes i{position:absolute;left:16px;right:16px;bottom:5px;height:2px;border-radius:2px;background:var(--rule,#e0ad5244);transform-origin:left;animation:nvT 4.5s linear forwards}
@keyframes nvUp{from{transform:translateY(18px);opacity:0}}@keyframes nvT{to{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){#nvRes,#nvRes i{animation:none}}`;
document.head.appendChild(css);
// ---------- จัดหน้าตัวเลือก ----------
const SPR=/ทุ่มสุดตัว|ทางลับ|ตัวเลือกลับ|ทางพิเศษ|ลับเฉพาะ|ปลดล็อกเพราะ|เปิดได้เพราะ/;
function deco(){const m=$('modal');if(!m)return;const ch=on()&&m.dataset.k==='choice';m.classList.toggle('nvP',ch);document.body.classList.toggle('nvOpen',ch);if(!ch){m.removeAttribute('data-nw');return}
 m.dataset.nw=WK();const h=[...m.children].find(e=>e.tagName==='H3');if(!h)return;
 if(!m.querySelector(':scope>.nvRule')){
  const mid=[];let e=h.nextElementSibling;while(e&&!e.classList.contains('opt')&&!e.classList.contains('clMore')){mid.push(e);e=e.nextElementSibling}
  const txt=[...mid].reverse().find(x=>x.tagName==='P');if(txt)txt.classList.add('nvStory');
  const ctx=mid.find(x=>x!==txt&&!x.classList.contains('clCd')&&x.textContent.trim()&&x.tagName!=='P');if(ctx){ctx.classList.add('nvCtx');h.insertAdjacentElement('beforebegin',ctx)}
  const r=document.createElement('div');r.className='nvRule';h.insertAdjacentElement('afterend',r)}
 const ops=[...m.querySelectorAll(':scope>.opt')];let first=null;
 ops.forEach(o=>{if(!o.classList.contains('nvSp')&&SPR.test(o.textContent)){o.classList.add('nvSp')}if(o.classList.contains('nvSp')&&!first)first=o});
 // ทางพิเศษไปอยู่ท้าย ใต้เส้น
 if(first&&!m.querySelector(':scope>.nvSpl')){const sp=ops.filter(o=>o.classList.contains('nvSp'));const last=ops.filter(o=>!o.classList.contains('nvSp')).pop();if(last){const d=document.createElement('div');d.className='nvSpl';d.textContent='ทางพิเศษ';last.insertAdjacentElement('afterend',d);let at=d;sp.forEach(o=>{at.insertAdjacentElement('afterend',o);at=o})}}}
const boot=()=>{const m=$('modal');if(!m)return setTimeout(boot,400);let rq=0;new MutationObserver(()=>{if(!rq){rq=1;requestAnimationFrame(()=>{rq=0;try{deco()}catch(e){console.error('nv',e)}})}}).observe(m,{childList:true,subtree:true,attributes:true,attributeFilter:['data-k','class']});
 const mk=$('mask');if(mk)new MutationObserver(()=>{if(!mk.classList.contains('on'))document.body.classList.remove('nvOpen');else{const r=$('nvRes');if(r)r.remove()}}).observe(mk,{attributes:true,attributeFilter:['class']});deco()};boot();
// ---------- การ์ดผลลัพธ์ ----------
const SNAP=()=>{try{return{money:+S.money||0,fame:+S.fame||0,karma:+S.karma||0,power:+S.power||0,hp:+S.hp||0,int:+S.int||0}}catch(e){return null}};
const LAB={money:['💰','เงิน'],fame:['⭐','ชื่อเสียง'],karma:['☯️','กรรม'],power:['⚔️','พลัง'],hp:['❤️','พลังชีวิต'],int:['🧠','ปัญญา']};
let CAP=null;
{const _l=log;log=function(t){try{if(CAP&&typeof t==='string'&&CAP.length<4)CAP.push(t)}catch(e){}return _l.apply(this,arguments)};for(const k in _l)try{log[k]=_l[k]}catch(e){}}
function shownRes(o){try{const old=$('nvRes');if(old)old.remove();const m=$('modal');const d=document.createElement('div');d.id='nvRes';d.setAttribute('role','status');
 d.dataset.nw=WK();
 d.innerHTML=`<div class="k">คุณเลือก · ${esc(o.pick)}</div><h4>${esc(o.title)}</h4>${o.txt?`<p>${esc(o.txt)}</p>`:''}${o.dl.length?`<div class="dl">${o.dl.join('')}</div>`:''}<i></i>`;
 const kill=()=>{try{d.remove()}catch(e){}};d.onclick=kill;document.body.appendChild(d);setTimeout(kill,4500)}catch(e){}}
if(typeof choiceRun==='function'){const _cr=choiceRun;choiceRun=function(i){let c=null,b=null;try{c=choice._cur;if(on()&&c&&c.opts&&c.opts[i]){b=SNAP();CAP=[]}}catch(e){}
 let r;try{r=_cr.apply(this,arguments)}finally{var got=CAP;CAP=null}
 if(b&&c){const pick=String(c.opts[i].t||'').replace(/<[^>]+>/g,'').trim(),title=String(c.title||'').replace(/<[^>]+>/g,'').trim();
  setTimeout(()=>{try{const logs=got||[];if(!S||!S.alive)return;let fast=false;try{fast=!!(auto||speed>=4)}catch(e){}if(fast||modalOpen||choice._cur)return;
   const a=SNAP();const dl=[];for(const k in LAB){const v=Math.round(a[k]-b[k]);if(v){const f=Math.abs(v)>=1000?(typeof fmt==='function'?fmt(Math.abs(v)):Math.abs(v)):Math.abs(v);dl.push(`<span class="${v>0?'g':'b'}">${LAB[k][0]} ${LAB[k][1]} ${v>0?'+':'−'}${f}</span>`)}}
   const txt=logs.map(t=>String(t).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()).filter(Boolean).slice(0,2).join(' ');
   if(!txt&&!dl.length)return;shownRes({pick,title,txt,dl:dl.slice(0,5)})}catch(e){}},240)}
 return r};for(const k in _cr)try{choiceRun[k]=_cr[k]}catch(e){}window.choiceRun=choiceRun}
// ---------- สวิตช์ใน ☰ ----------
window.nvTog=function(){try{LS.set('murim_nv',LSg('murim_nv',1)!==0?0:1)}catch(e){}try{toast(on()?'📖 หน้าเหตุการณ์แบบหน้านิยาย: เปิด':'📖 กลับไปใช้หน้าต่างเหตุการณ์แบบเดิม');openMenu()}catch(e){}};
{const _om=openMenu;openMenu=function(){const r=_om.apply(this,arguments);try{const g=$('modal').querySelector('.mgrid');if(g&&!g.querySelector('.nvM')&&LSg('murim_clean',1)!==0)g.insertAdjacentHTML('beforeend',`<button class="opt nvM" onclick="nvTog()">${on()?'📖 หน้าเหตุการณ์แบบนิยาย: เปิด':'📖 หน้าเหตุการณ์แบบเดิม'}<small>แตะเพื่อสลับ</small></button>`)}catch(e){}return r};for(const k in _om)try{openMenu[k]=_om[k]}catch(e){}}
window._nv={deco,WK,on};
})()}catch(e){console.error('nv.js',e)}
try{wReady('nv')}catch(e){}
