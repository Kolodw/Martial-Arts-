// ============================================================
// /w/endui.js 🪦 หน้าสรุปชีวิตแบบใหม่ (BLOCK 363) — จัดหน้าอย่างเดียว ไม่แตะข้อมูล/ตัวนับ
//  ทุกระบบยังเติมของลง #end เหมือนเดิม ตัวนี้ย้าย "กล่องเดิม" (ปุ่มเดิม handler เดิม) ไปลงที่ใหม่:
//   หัวการ์ด (ฉาก ชื่อ ฉายา อายุ คะแนน) · แถบปุ่มหลักติดจอ (เกิดใหม่ · เกิดแบบเดิม · เล่นเป็นลูก)
//   แท็บ 📜 สรุป · 📖 เรื่องราว · 🔮 ชะตา · 🧭 ต่อไป — ของที่ระบบอื่นเติมทีหลังถูกจัดเข้าแท็บเอง (MutationObserver)
//  มือถือ: หัวการ์ดย่อ + แท็บติดบน + ปุ่มติดล่าง · คอม (≥900px): 2 คอลัมน์ ซ้ายหัวการ์ด+ปุ่ม (ติดจอ) ขวาแท็บ
//  ปิดได้: LS murim_endui = 0
// ============================================================
try{(()=>{
const OFF=(()=>{try{return LS.get('murim_endui',1)===0}catch(e){return false}})();if(OFF)return;
const CSS=`
#end.euOn{padding-bottom:0}
#end.euOn>.euWrap{max-width:1180px;margin:0 auto}
#end.euOn .euHero{position:relative;border-radius:18px;overflow:hidden;border:1px solid rgba(255,215,140,.28);background:linear-gradient(180deg,rgba(40,30,58,.92),rgba(20,15,32,.96));box-shadow:0 10px 30px rgba(0,0,0,.35)}
#end.euOn .euHero .scene{margin:0!important;border-radius:0!important}
#end.euOn .euHero .scene .scap{display:none}
#end.euOn .euHI{display:flex;gap:12px;align-items:center;padding:12px 14px 4px}
#end.euOn .euHI .avatar{width:56px!important;height:56px!important;flex:none;margin:0!important}
#end.euOn .euHI .ep{font-size:15px!important;margin:0!important;text-align:left!important;line-height:1.3}
#end.euOn .euHI .nm{font-size:22px!important;margin:0!important;text-align:left!important;line-height:1.25}
#end.euOn .euHero .yrs{font-size:12.5px!important;opacity:.8;text-align:left!important;margin:0!important;padding:0 14px 10px;line-height:1.55}
#end.euOn .euChips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 12px}
#end.euOn .euChips span{font-size:12px;padding:4px 9px;border-radius:999px;background:rgba(255,215,140,.12);border:1px solid rgba(255,215,140,.22);color:#f6dca8;white-space:nowrap}
#end.euOn .euChips span b{color:#ffd36a}
#end.euOn .euActs{display:flex;flex-direction:column;gap:8px;z-index:30}
#end.euOn .euActs .euA1{display:flex;gap:8px}
#end.euOn .euActs button{margin:0!important;min-height:50px;border-radius:14px!important;font-size:15px!important}
#end.euOn .euActs .euA1>button{flex:1}
#end.euOn .euActs .euBig{flex:1.35!important;font-size:17px!important;font-weight:700}
#end.euOn .euActs .euSm{display:flex;gap:8px}
#end.euOn .euActs .euSm>button{flex:1;min-height:42px;font-size:13px!important}
#end.euOn .euActs button small,#end.euOn .euActs button br{display:none}
#end.euOn .euTabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:8px 2px;z-index:25;background:inherit}
#end.euOn .euTabs::-webkit-scrollbar{display:none}
#end.euOn .euTabs button{flex:1 0 auto;min-width:76px;height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-size:14px;white-space:nowrap;padding:0 12px;cursor:pointer}
#end.euOn .euTabs button.on{background:#e8b54a;border-color:#e8b54a;color:#21170a;font-weight:700}
#end.euOn .euTabs button i{font-style:normal;font-size:11px;opacity:.7;margin-left:4px}
#end.euOn .euPane{display:none;padding:4px 0 16px}
#end.euOn .euPane.on{display:block;animation:euIn .22s ease-out}
@keyframes euIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
#end.euOn .euPane>*{animation-delay:0s!important}
#end.euOn .euPane>.box,#end.euOn .euPane>.euBx{margin:0 0 12px!important}
#end.euOn .euBx{border-radius:14px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.035);padding:12px 14px}
#end.euOn .euBx>h5:first-child{margin-top:0!important}
#end.euOn .euShare{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}
#end.euOn .euShare>*{flex:1 1 140px;margin:0!important}
#end.euOn .euShare .brow{display:contents}
#end.euOn .euEmpty{opacity:.6;text-align:center;padding:30px 0;font-size:14px}
@media (max-width:899px){
 #end.euOn .euSide{display:contents}
 #end.euOn .euHero .scene{max-height:96px;overflow:hidden}
 #end.euOn .euHero .scene canvas{display:block;width:100%;height:auto;margin-top:-6%}
 #end.euOn .euHI{padding-top:10px}
 #end.euOn .euTabs button{flex:1 1 0;min-width:0;padding:0 4px;font-size:13px}
 #end.euOn .euTabs button i{display:none}
 #end.euOn .euTabs{position:sticky;top:0;margin:10px -4px 0;padding:8px 4px;background:rgba(14,11,24,.96)}
 #end.euOn .euActs{position:sticky;bottom:0;margin:0 -12px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:linear-gradient(180deg,rgba(14,11,24,0),rgba(14,11,24,.97) 22%);order:9}
 #end.euOn .euWrap{display:flex;flex-direction:column}
 #end.euOn .euMain{order:2}
 html body.euEnd #isl{bottom:calc(92px + env(safe-area-inset-bottom))!important;top:auto!important}
 html body.euEnd #x4Lt{bottom:calc(150px + env(safe-area-inset-bottom))!important}
}
@media (min-width:900px){
 #end.euOn .euWrap{display:grid;grid-template-columns:360px minmax(0,1fr);gap:22px;align-items:start;padding-top:8px}
 #end.euOn .euSide{position:sticky;top:12px;display:flex;flex-direction:column;gap:12px;max-height:calc(100vh - 24px);overflow:auto;scrollbar-width:thin}
 #end.euOn .euTabs{position:sticky;top:0;background:rgba(14,11,24,.96);border-radius:0 0 12px 12px}
 #end.euOn .euTabs button{flex:0 0 auto}
 #end.euOn .euPane .five{grid-template-columns:repeat(3,minmax(0,1fr))!important}
 #end.euOn .euPane.on{columns:2 340px;column-gap:14px}
 #end.euOn .euPane.on>*{break-inside:avoid;display:inline-block;width:100%}
 #end.euOn .euPane.on>.euShare{display:flex}
}`;
try{const st=document.createElement('style');st.id='euCss';st.textContent=CSS;document.head.appendChild(st)}catch(e){}

const TABS=[['sum','📜 สรุป'],['story','📖 เรื่องราว'],['fate','🔮 ชะตา'],['next','🧭 ต่อไป']];
const T=el=>(el&&el.textContent||'').replace(/\s+/g,' ');
const isAct=b=>{const oc=b.getAttribute&&b.getAttribute('onclick')||'';return /toTitle|rebirthSame|openHeirPick/.test(oc)};
// จัดหมวดของกล่องหนึ่งกล่อง
function cat(el){if(!el||el.nodeType!==1)return null;const c=el.className&&typeof el.className==='string'?el.className:'',t=T(el);
 if(el.matches('.scene,.ep,.nm,.yrs')||el.querySelector&&el.querySelector(':scope>canvas.avatar'))return'hero';
 if(/\b(nxEnd|lfEnd|scrEnd|chEnd|fateBox|lgf)\b/.test(c))return'sum';
 if(/\b(hkEnd|auEnd|rrEnd|b318|woG)\b/.test(c))return'fate';
 if(/\b(mtNext|hkSh|csEnd|five)\b/.test(c))return'next';
 if(/\b(tale|tl|spark)\b/.test(c)||el.id==='fx2End')return'story';
 if(/อัลบั้มความทรงจำ|เรื่องย่อชีวิต|ชีวิตนี้กลายเป็นนิยาย|ไทม์ไลน์|กราฟชีวิต|ความคิดตลอดชีวิต|คำอำลา|สายตระกูล|เครดิตตอนจบ|ไฮไลต์ชีวิต/.test(t))return'story';
 if(/5 ชีวิตที่เกิด|ชีวิตหน้าลองอะไร|ยังมีโลกที่คุณไม่เคยไป|ชวนเพื่อน|กลุ่มผู้เล่น/.test(t))return'next';
 if(/สมุดตำนาน|เส้นทางชะตา|ด้ายชะตา|แต้ม|กรรมเข้าคลัง|เป้าหมายข้ามชีวิต|สิทธิ์|ฝังสมบัติ|จดหมายถึงชาติหน้า|มรดก/.test(t))return'fate';
 if(/ชีวิตโดยย่อ|ปลดล็อก|ตอนจบ|ปีต่อมา|ทางที่พาไป/.test(t))return'sum';
 return'next'}
let W=null;
function ensure(end){if(W&&W.isConnected&&W.parentElement===end)return W;
 W=document.createElement('div');W.className='euWrap';
 W.innerHTML=`<aside class="euSide"><div class="euHero"><div class="euHS"></div><div class="euHI"></div><div class="euHY"></div><div class="euChips"></div></div><div class="euActs"><div class="euA1"></div><div class="euSm"></div></div></aside><main class="euMain"><nav class="euTabs">${TABS.map(([k,n],i)=>`<button type="button" data-t="${k}" class="${i?'':'on'}">${n}<i></i></button>`).join('')}</nav>${TABS.map(([k],i)=>`<section class="euPane${i?'':' on'}" data-p="${k}"></section>`).join('')}</main>`;
 end.prepend(W);
 try{const A=W.querySelector('.euActs');new MutationObserver(()=>{A.querySelectorAll('.endSame').forEach(x=>{if(x.querySelector('button')){takeActs(x)}x.style.display='none'})}).observe(A,{childList:true})}catch(e){}
 W.querySelectorAll('.euTabs button').forEach(b=>b.onclick=()=>{W.querySelectorAll('.euTabs button').forEach(x=>x.classList.toggle('on',x===b));W.querySelectorAll('.euPane').forEach(p=>p.classList.toggle('on',p.dataset.p===b.dataset.t));
  try{const tb=W.querySelector('.euTabs');const y=tb.getBoundingClientRect().top+scrollY-4;if(scrollY>y)scrollTo({top:y,behavior:'smooth'})}catch(e){}try{sfx('click')}catch(e){}});
 return W}
const pane=k=>W.querySelector(`.euPane[data-p="${k}"]`);
// ปุ่มหลัก → แถบติดจอ
function takeActs(root){const A1=W.querySelector('.euA1'),SM=W.querySelector('.euSm');
 root.querySelectorAll('button').forEach(b=>{if(!isAct(b)||(b.parentElement&&/\b(euA1|euSm)\b/.test(b.parentElement.className)))return;const oc=b.getAttribute('onclick')||'';
  if(/toTitle/.test(oc)){b.classList.add('euBig');b.classList.remove('gbtn');b.classList.add('pbtn');A1.prepend(b)}
  else if(/rebirthSame/.test(oc)){b.classList.remove('pbtn');b.classList.add('gbtn');b.style.width='';A1.appendChild(b);try{const px=b.querySelector('.pxi');b.innerHTML=(px?px.outerHTML:'⚡')+' เกิดแบบเดิม'}catch(e){}}
  else{b.classList.remove('pbtn');b.classList.add('gbtn');b.style.width='';SM.appendChild(b)}});
 // ปุ่มแชร์ → แถวแชร์ในแท็บต่อไป
 root.querySelectorAll('#cpBtn,[onclick*="shareCard"],[onclick*="shareLife"],[onclick*="shrOpen"]').forEach(b=>{if(W.querySelector('.euShare')&&W.querySelector('.euShare').contains(b))return;let s=W.querySelector('.euShare');if(!s){s=document.createElement('div');s.className='euShare';pane('next').prepend(s)}s.appendChild(b)})}
function heroFrom(rec){const HS=W.querySelector('.euHS'),HI=W.querySelector('.euHI'),HY=W.querySelector('.euHY'),CH=W.querySelector('.euChips');
 const sc=rec.querySelector(':scope>.scene');if(sc)HS.appendChild(sc);
 const av=rec.querySelector(':scope canvas.avatar');if(av)HI.appendChild(av);
 const box=document.createElement('div');box.style.minWidth='0';HI.appendChild(box);
 ['.ep','.nm'].forEach(s=>{const x=rec.querySelector(':scope>'+s);if(x)box.appendChild(x)});
 const y=rec.querySelector(':scope>.yrs');if(y)HY.appendChild(y);
 try{const ch=[];
  const li=[...rec.querySelectorAll('li')].find(l=>/คะแนนตำนาน/.test(l.textContent));if(li){const v=li.querySelector('b');ch.push(`🏆 คะแนน <b>${v?v.textContent:''}</b>`)}
  const rl=[...rec.querySelectorAll('li')].find(l=>/^ระดับ/.test(T(l).trim()));if(rl){const v=rl.querySelector('b');if(v)ch.push(`⚔️ <b>${v.textContent}</b>`)}
  const hp=[...rec.querySelectorAll('li')].find(l=>/ความสุขเฉลี่ย/.test(l.textContent));if(hp){const m=T(hp).match(/(\d+)\/100/);if(m)ch.push(`😊 สุขเฉลี่ย <b>${m[1]}</b>`)}
  const kd=[...rec.querySelectorAll('li')].find(l=>/^ลูก /.test(T(l).trim()));if(kd){const m=T(kd).match(/ลูก (\d+)/);if(m)ch.push(`👶 ลูก <b>${m[1]}</b>`)}
  CH.innerHTML=ch.map(x=>`<span>${x}</span>`).join('')}catch(e){}}
// แยกกล่องใหญ่ (.rec / .glNew) ออกเป็นช่วงตามหัวข้อ h5 หรือตามกล่องย่อย
function split(box){const kids=[...box.childNodes];let grp=null,gk=null;const flush=()=>{if(grp&&grp.childNodes.length&&!(grp.children.length===1&&grp.firstElementChild.tagName==='H5'&&!T(grp).replace(T(grp.firstElementChild),'').trim())){if(T(grp).trim()||grp.querySelector('canvas,svg,button,img'))place(grp,gk||cat(grp))}grp=null;gk=null};
 for(const n of kids){if(n.nodeType===3){if(n.textContent.trim()){grp=grp||mk();grp.appendChild(n)}continue}if(n.nodeType!==1)continue;
  if(n.tagName==='H5'){flush();grp=mk();grp.appendChild(n);gk=cat(n.cloneNode(true))||null;const t=T(n);gk=/ชีวิตโดยย่อ|ปลดล็อก/.test(t)?'sum':/กราฟ|ไทม์ไลน์|ความคิด|คำอำลา|สายตระกูล|อัลบั้ม|เรื่องย่อ|นิยาย/.test(t)?'story':null;continue}
  const k=cat(n);const cls=typeof n.className==='string'?n.className:'';
  if(k==='hero')continue;
  const block=/\b(box|brow|five|tl|spark|nxEnd|lfEnd|scrEnd|chEnd|fateBox|lgf|hkEnd|auEnd|rrEnd|b318|woG|mtNext|hkSh|csEnd|endSame|tale|scene)\b/.test(cls)||n.id==='fx2End'||/^(DIV|UL|OL|P|SECTION|TABLE|H4)$/.test(n.tagName)&&!grp;
  if(grp&&gk&&!/\b(fateBox|mtNext|lgf)\b/.test(cls)&&n.id!=='fx2End'&&!/\b(nxEnd|hkEnd|auEnd|endSame)\b/.test(cls)){grp.appendChild(n);continue}
  if(block){flush();if(/endSame/.test(cls)){takeActs(n);n.style.display='none';end0().appendChild(n);continue}place(n,k);continue}
  grp=grp||mk();grp.appendChild(n)}
 flush()}
const end0=()=>document.getElementById('end');
const mk=()=>{const d=document.createElement('div');d.className='euBx';return d};
function place(el,k){if(!el||el===W)return;takeActs(el);if(!T(el).trim()&&!el.querySelector('canvas,svg,img,button'))return el.remove();
 const p=pane(k==='hero'?'sum':k||'next');if(!p)return;
 if(el.matches&&el.matches('h4')){const nx=el.nextElementSibling;el.style.margin='4px 0 8px';el.style.textAlign='left';p.appendChild(el);return}
 // กล่องที่ไม่มีกรอบ → ใส่กรอบให้อ่านเป็นก้อน
 if(!/\b(box|euBx|five|brow|b318|tl|spark)\b/.test(typeof el.className==='string'?el.className:'')&&!el.classList.contains('euShare')){const bx=mk();bx.appendChild(el);el=bx}
 p.appendChild(el)}
function counts(){W.querySelectorAll('.euTabs button').forEach(b=>{const p=pane(b.dataset.t);const n=p?p.children.length:0;b.style.display=n?'':'none';const i=b.querySelector('i');if(i)i.textContent=b.dataset.t==='sum'?'':n?String(n):''});
 const on=W.querySelector('.euTabs button.on');if(on&&on.style.display==='none'){const f=[...W.querySelectorAll('.euTabs button')].find(b=>b.style.display!=='none');f&&f.click()}}
function arrange(){const end=document.getElementById('end');const on=!!(end&&end.classList.contains('on')&&end.classList.contains('euOn'));if(document.body.classList.contains('euEnd')!==on)document.body.classList.toggle('euEnd',on);if(!end||!end.classList.contains('on'))return;
 const fresh=!W||!W.isConnected||W.parentElement!==end;if(fresh&&!end.querySelector(':scope>.box.rec'))return;
 ensure(end);end.classList.add('euOn');
 if(fresh){const rec=end.querySelector(':scope>.box.rec');if(rec){heroFrom(rec);split(rec);if(!rec.children.length&&!T(rec).trim())rec.remove()}}
 for(const n of [...end.children]){if(n===W)continue;const cls=typeof n.className==='string'?n.className:'';
  if(/\bglNew\b/.test(cls)||/\bb318\b/.test(cls)&&n.children.length>1){split(n);if(!T(n).trim()&&!n.querySelector('canvas,button'))n.remove();continue}
  if(n.matches('.brow')&&!/endSame/.test(cls)){takeActs(n);if(!n.querySelector('button')){n.remove();continue}}
  if(/endSame/.test(cls)){if(n.querySelector('button'))takeActs(n);n.style.display='none';continue}
  if(n.matches('.box.rec'))continue;
  if(n.id==='recap')continue;
  place(n,cat(n))}
 // ตัวหัว "5 ชีวิตที่เกิด…" ต้องอยู่ก่อน .five
 try{const p=pane('next'),f=p.querySelector('.five'),h=[...p.querySelectorAll('h4')].find(x=>/5 ชีวิต/.test(x.textContent));if(f&&h&&h.nextElementSibling!==f)p.insertBefore(h,f)}catch(e){}
 counts();if(!document.body.classList.contains('euEnd'))document.body.classList.add('euEnd')}
let mo=null,busy=0;
function watch(){const end=document.getElementById('end');if(!end)return setTimeout(watch,800);
 mo=new MutationObserver(()=>{if(busy)return;busy=1;requestAnimationFrame(()=>{try{arrange()}catch(e){console.error('endui',e)}busy=0})});
 mo.observe(end,{childList:true,attributes:true,attributeFilter:['class']});
 try{arrange()}catch(e){}}
watch();
window._endui={arrange,get W(){return W}};
})()}catch(e){console.error('endui',e)}
try{wReady('endui')}catch(e){}
