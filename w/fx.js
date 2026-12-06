// ✨ fx.js — เอฟเฟกต์ปุ่ม 3 อย่าง ทุกโลก (BLOCK 344) · ดัดแปลงจาก UI Moments โดย 观默 (Guanmo) · MIT License
//   https://github.com/guanmo-ai/ui-moments — Odometer Stepper · Hold to Confirm · Like Burst
//  1) ตัวเลขหมุนแบบมาตรวัด: ตัวเลข .px ในหน้าเกม (แถบบน/แถบสถานะ) เปลี่ยนเมื่อไหร่ หมุนเฉพาะหลักที่เปลี่ยน + เรืองสีโลก
//  2) กดค้างเพื่อยืนยัน: ปุ่มเสี่ยงในรายการ HOLD ต้องกดค้าง 1 วินาที (คีย์บอร์ดกด Enter ได้ตามปกติ)
//  3) ระเบิดแสง: บรรทัดบันทึกเรื่องที่เป็นเรื่องใหญ่ (myth / ได้ของหายาก / ฉายา / ทะลวงขั้น / ตำนาน) มีวงแหวน + ประกาย
//  แค่หน้าตา: ไม่แตะเซฟ ไม่เปลี่ยนกติกา · ไม่ห่อฟังก์ชันกลาง · แอนิเมชันครั้งเดียวจบ (Web Animations) ไม่มีวนทุกเฟรม
//  ข้ามเอฟเฟกต์ตอนออโต้ / ความเร็ว ≥4 / เครื่องตั้งลดการเคลื่อนไหว
try{(()=>{if(window._fx)return;
const D=document,$i=id=>D.getElementById(id);
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||(!!window.liteOn&&liteOn())}catch(e){return false}};
// auto / speed เป็นตัวแปร let ของ app.js (ไม่ใช่ window.x) อ่านตรงชื่อได้
const busy=()=>{try{return !!((typeof auto!=='undefined'&&auto)||(typeof speed!=='undefined'&&speed>=4)||D.hidden)}catch(e){return false}};
const quiet=()=>RM()||busy();
// สีตามโลก
const COL={murim:'#f0c860',xian:'#9fe0c8',god:'#ffe08a',mw:'#5fd4ff',sky:'#7fd8ff',fog:'#c3a0ff',soul:'#ff9a6a',beast:'#9bd86a',hell:'#ff6a5a',fan:'#ff9ad0'};
const wk=()=>{try{if(window._story&&_story.W)return _story.W();if(S&&S.mw&&S.mw.sky)return'sky';if(S&&S.mw&&S.mw.fog)return'fog';if(S&&S.mw)return'mw';if(S&&S.xian)return'xian'}catch(e){}return'murim'};
let lastW='';const tint=()=>{const w=wk();if(w===lastW)return;lastW=w;D.documentElement.style.setProperty('--fxc',COL[w]||COL.murim)};
const st=D.createElement('style');st.id='fxCss';st.textContent=`
:root{--fxc:#f0c860}
#game .px .fxO{display:inline-flex;vertical-align:bottom;font-variant-numeric:tabular-nums;height:1.25em;line-height:1.25em;overflow:hidden}
#game .px .fxO .fxD{display:block;height:1.25em;overflow:hidden}#game .px .fxO .fxD>span{display:flex;flex-direction:column}#game .px .fxO .fxD i{font-style:normal;height:1.25em;display:block}
#game .px.fxUp{color:var(--fxc)!important;transition:color .6s}
.fxGain{position:fixed;z-index:99990;padding:3px 10px;border-radius:999px;background:#140f1ce6;color:var(--fxc);border:1px solid color-mix(in srgb,var(--fxc) 55%,transparent);font:700 13px/1.4 Sarabun,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;white-space:nowrap;opacity:0}
.fxHold{position:relative;overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}
.fxHold>.fxFill{position:absolute;inset:0;background:color-mix(in srgb,var(--fxc) 30%,transparent);transform-origin:left center;transform:scaleX(0);pointer-events:none;border-radius:inherit}
.fxHold[data-fxh]{transform:scale(.97)}
.fxHold::after{content:'กดค้าง';position:absolute;right:8px;top:6px;font-size:10px;opacity:.6;pointer-events:none}
#fxHint{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));translate:-50% 0;z-index:99999;padding:6px 14px;border-radius:999px;background:#140f1cee;color:#fff;border:1px solid color-mix(in srgb,var(--fxc) 60%,transparent);font-size:13px;pointer-events:none;opacity:0;transition:opacity .25s}
#fxHint.on{opacity:1}
#feed .bub.fxB{position:relative;overflow:visible}
.fxRing{position:absolute;left:6px;top:50%;width:26px;height:26px;margin-top:-13px;border:2px solid var(--fxc);border-radius:50%;opacity:0;pointer-events:none}
.fxSp{position:absolute;left:19px;top:50%;width:0;height:0;pointer-events:none}
.fxSp i{position:absolute;width:6px;height:6px;margin:-3px;border-radius:50%;background:var(--fxc);opacity:0}
.fxSp i:nth-child(even){width:4px;height:4px;margin:-2px;background:#fff}
`;D.head.appendChild(st);

// ---------- 1) ตัวเลขหมุน ----------
const num=t=>{const s=String(t||'').trim();return /^[+\-−]?[\d,]+(\.\d+)?%?$/.test(s)?s:null};
const VAL=new Map();// key → ค่าที่เห็นล่าสุด
const keyOf=el=>{if(el.id)return'#'+el.id;const p=el.closest('[id],.st');const lab=p?(p.id||'')+'|'+(p.textContent||'').replace(/[\d,.%+\-−\s]/g,'').slice(0,24):'';return lab||null};
// แทนเฉพาะ "ข้อความตัวเลข" ตัวแรกในปุ่ม/ป้าย (หน่วยข้างหลังเช่น <small>ปี</small> คงไว้)
const tnode=el=>{for(const n of el.childNodes)if(n.nodeType===3&&/\d/.test(n.textContent))return n;return null};
const valOf=el=>{const n=tnode(el);return n?num(n.textContent):(el.children.length?null:num(el.textContent))};
function roll(el,s,prev){
 const p=String(prev).padStart(s.length,' ');const n=tnode(el);if(!n)return;
 const w=D.createElement('span');w.className='fxO';w.dataset.fxv=s;
 w.innerHTML=[...s].map(ch=>/\d/.test(ch)?'<span class="fxD"><span>'+'0123456789'.split('').map(x=>'<i>'+x+'</i>').join('')+'</span></span>':'<span>'+ch+'</span>').join('');
 n.replaceWith(w);
 const strips=w.querySelectorAll('.fxD>span');let k=0;
 [...s].forEach((ch,i)=>{if(!/\d/.test(ch))return;const sp=strips[k++];const to=+ch,fr=/\d/.test(p[i])?+p[i]:0;sp.style.transform=`translateY(${-to*1.25}em)`;
  if(to!==fr)try{sp.animate([{transform:`translateY(${-fr*1.25}em)`},{transform:`translateY(${-to*1.25}em)`}],{duration:420+k*35,easing:'cubic-bezier(.25,1.35,.45,1)'})}catch(e){}});
 el.classList.add('fxUp');setTimeout(()=>{try{el.classList.remove('fxUp')}catch(e){}},900);
 // render ถัดไปเขียนตัวเลขธรรมดาทับเอง = จบเอฟเฟกต์ ไม่ต้องคืนค่า
}
function scan(){try{tint();const g=$i('game');if(!g||!g.classList.contains('on'))return;
 const els=g.querySelectorAll('.px');if(els.length>80)return;
 for(const el of els){if(el.closest('#feed'))continue;if(el.querySelector('.fxO'))continue;const s=valOf(el);if(!s)continue;const k=keyOf(el);if(!k)continue;
  const old=VAL.get(k);VAL.set(k,s);if(old==null||old===s)continue;if(quiet()||!el.offsetParent)continue;
  const a=parseFloat(old.replace(/[,−]/g,'')),b=parseFloat(s.replace(/[,−]/g,''));if(!(b>a))continue;// หมุนเฉพาะตอนเพิ่ม
  roll(el,s,old)}}catch(e){}}
// ป้ายเล็ก "⚡ +1,240" ข้างอายุ เมื่อพลังขึ้นเยอะในครั้งเดียว (เงินมีป้ายของเดิมแล้ว) (แถบสถานะบนมือถือซ่อนอยู่ ผู้เล่นเลยไม่เห็นตัวเลข)
let gP=null,gM=null,gT=0;
const fmtN=n=>{try{return Math.round(n).toLocaleString('en-US')}catch(e){return String(Math.round(n))}};
function gainChip(){try{if(!S||!S.alive){gP=gM=null;return}const pw=+(S.power||0),mo=+((S.mw&&typeof S.mw.money==='number'&&typeof S.money!=='number')?S.mw.money:(S.money||0));
 const dp=gP==null?0:pw-gP,dm=gM==null?0:mo-gM;gP=pw;gM=mo;if(quiet())return;
 const bigP=dp>=Math.max(50,(pw-dp)*.05),bigM=false; // เงินมีป้าย 💰 ของเดิมอยู่แล้ว ไม่ขึ้นซ้ำ
 if(!bigP&&!bigM)return;const now=Date.now();if(now-gT<2500)return;gT=now;
 const a=$i('gAge');if(!a||!a.offsetParent)return;const r=a.getBoundingClientRect();
 const c=D.createElement('div');c.className='fxGain';c.setAttribute('aria-hidden','true');c.textContent=[bigP?'⚡ +'+fmtN(dp):'',bigM?'💰 +'+fmtN(dm):''].filter(Boolean).join(' · ');
 c.style.left=Math.round(r.left)+'px';c.style.top=Math.round(r.bottom+6)+'px';D.body.appendChild(c);
 try{c.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none',offset:.15},{opacity:1,transform:'none',offset:.8},{opacity:0,transform:'translateY(-8px)'}],{duration:1800,easing:'ease-out'}).onfinish=()=>c.remove()}catch(e){setTimeout(()=>c.remove(),1800)}}catch(e){}}
setInterval(()=>{scan();gainChip()},450);
H.on('life','fx-reset',()=>{VAL.clear();gP=gM=null});

// ---------- 2) กดค้างเพื่อยืนยัน ----------
// ปุ่มเสี่ยงที่ไม่มีหน้าถามซ้ำ (เพิ่มได้ที่นี่ หรือใส่ data-fxhold ที่ปุ่ม)
const HOLD=['[data-fxhold]','#modal [data-mla="adv"]','#modal button[onclick^="rbGo"]',
 'button[onclick^="fogDrop"]','button[onclick^="fogIdDrop"]','button[onclick^="aliasEnd"]','button[onclick^="tsSell"][onclick*="max"]'].join(',');
// (ไม่ใส่ปุ่มที่มีหน้าถามซ้ำอยู่แล้ว เช่น ลบช่องเซฟ/ลบรูปโปรไฟล์ และปุ่มที่กดบ่อยตามปกติ เช่น ขายหินมานา)
const DUR=1000;let hb=null,ht=null,ha=null,h0=0,hintT=null;
const hint=t=>{let h=$i('fxHint');if(!h){h=D.createElement('div');h.id='fxHint';h.setAttribute('aria-live','polite');D.body.appendChild(h)}h.textContent=t;h.classList.add('on');clearTimeout(hintT);hintT=setTimeout(()=>h.classList.remove('on'),1400)};
const mark=()=>{try{D.querySelectorAll(HOLD).forEach(b=>{if(!b.classList.contains('fxHold')){b.classList.add('fxHold');if(!b.querySelector('.fxFill'))b.insertAdjacentHTML('afterbegin','<span class="fxFill" aria-hidden="true"></span>')}})}catch(e){}};
new MutationObserver(()=>{if($i('modal')&&$i('modal').querySelector(HOLD))mark()}).observe($i('modal')||D.body,{childList:true,subtree:true});
setInterval(mark,1500);
const stop=(ok)=>{if(!hb)return;const b=hb;hb=null;clearTimeout(ht);try{ha&&ha.cancel()}catch(e){}ha=null;delete b.dataset.fxh;
 if(ok){b._fxOk=1;try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}try{b.click()}finally{b._fxOk=0}}
 else if(performance.now()-h0<260)hint('กดค้างไว้ 1 วินาที')};
D.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest(HOLD);if(!b||b.disabled||e.button>0)return;mark();hb=b;h0=performance.now();b.dataset.fxh='';
 const f=b.querySelector('.fxFill');if(f&&!RM())try{ha=f.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:DUR,easing:'cubic-bezier(.45,0,.6,1)',fill:'forwards'})}catch(x){}
 ht=setTimeout(()=>stop(true),DUR)},true);
['pointerup','pointercancel'].forEach(ev=>D.addEventListener(ev,()=>{if(hb&&performance.now()-h0<DUR)stop(false)},true));
D.addEventListener('pointerleave',e=>{if(hb&&e.target===hb)stop(false)},true);
// คลิกจากเมาส์/นิ้วที่ไม่ได้กดค้าง = ไม่ทำงาน · คลิกจากคีย์บอร์ด (detail 0) ผ่านได้
D.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest(HOLD);if(!b||b._fxOk||e.detail===0)return;e.stopImmediatePropagation();e.preventDefault()},true);
D.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest(HOLD))e.preventDefault()},true);

// ---------- 3) ระเบิดแสงบรรทัดเรื่องใหญ่ ----------
const BIG=/ทะลวง|ฉายา|คัมภีร์|หายาก|ตำนาน|ชนะบอส|ปิดประตู|ตื่นพลัง|เลื่อนแรงก์|ระดับใหม่|สำเร็จวิชา|ได้รับมรดก/;
let lastB=0;
function burst(e){if(quiet())return;const now=Date.now();if(now-lastB<1500)return;lastB=now;tint();
 e.classList.add('fxB');e.insertAdjacentHTML('afterbegin','<span class="fxRing" aria-hidden="true"></span><span class="fxSp" aria-hidden="true">'+'<i></i>'.repeat(8)+'</span>');
 const ring=e.querySelector('.fxRing'),sp=[...e.querySelectorAll('.fxSp i')];
 try{ring.animate([{scale:'.4',opacity:.9},{scale:'1.8',opacity:0}],{duration:560,easing:'cubic-bezier(.2,.7,.3,1)'});
  sp.forEach((s,i)=>{const a=i/sp.length*Math.PI*2+.2,d=i%2?28:38;s.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(.2)`,opacity:0}],{duration:600,delay:60,easing:'cubic-bezier(.15,.75,.3,1)'})});
  e.animate([{transform:'scale(.98)'},{transform:'scale(1.015)'},{transform:'none'}],{duration:420,easing:'ease-out'})}catch(x){}
 setTimeout(()=>{try{e.querySelectorAll('.fxRing,.fxSp').forEach(x=>x.remove())}catch(x){}},1200)}
function isBig(e){if(!e.classList||!e.classList.contains('bub'))return false;if(e.classList.contains('myth'))return true;return (e.classList.contains('epic')||e.classList.contains('good'))&&BIG.test(e.textContent||'')}
const wait=(e,n)=>{if(!e.isConnected||n>30)return;if(e.offsetParent&&e.style.display!=='none')return burst(e);setTimeout(()=>wait(e,n+1),300)};
const watchFeed=()=>{const f=$i('feed');if(!f||f._fxW)return;f._fxW=1;new MutationObserver(ms=>{if(quiet())return;for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&isBig(n)){wait(n,0);return}}).observe(f,{childList:true})};
watchFeed();setInterval(watchFeed,3000);

window._fx={scan,mark,burst,roll,HOLD};
})()}catch(e){console.error('fx.js',e)}
try{wReady('fx')}catch(e){}
