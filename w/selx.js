// ============================================================
// /w/selx.js ▾ ตัวเลือกแบบเลื่อนลง (select) ทั้งเว็บ ใช้แผ่นเลือกของเกมแทนหน้าเลือกของระบบมือถือ
//  ทำไม: <select> บนมือถือเปิดหน้าต่างของ Android/iOS เอง เว็บแต่งสี/ฟอนต์ไม่ได้ → หลุดธีมเกม
//  วิธี: ดักการแตะ/คลิก/ปุ่ม Enter·Space·Alt+↓ บน select ทุกตัว (จับที่ document ช่วงจับ) → เปิดแผ่นเลือกของเราแทน
//        เลือกแล้วตั้ง value + ยิง input/change ตามปกติ → onchange เดิมของทุกหน้าทำงานเหมือนเดิม ไม่ต้องแก้ทีละหน้า
//  ข้าม: select ที่ multiple / size>1 / disabled / มี data-native
//  มือถือ (จอแคบ) = แผ่นเลื่อนขึ้นจากล่าง · จอกว้าง = กล่องลอยใต้ช่อง · Esc/แตะพื้นหลัง = ปิด · ลูกศรขึ้นลงเลื่อนได้
// ============================================================
(function(){if(window._selx)return;
const T_=f=>{try{return f()}catch(e){}};
const E=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ok=el=>el&&el.tagName==='SELECT'&&!el.multiple&&!(el.size>1)&&!el.disabled&&!el.hasAttribute('data-native');
let cur=null,box=null,lastOpen=0;
function label(sel){const a=sel.getAttribute('aria-label');if(a)return a;const lb=sel.id&&document.querySelector(`label[for="${CSS.escape(sel.id)}"]`)||sel.closest('label');if(!lb)return'';const c=lb.cloneNode(true);c.querySelectorAll('select,input,textarea,button,.p6Lk').forEach(x=>x.remove());return(c.textContent||'').replace(/\s+/g,' ').trim().slice(0,60)}
function items(sel){const out=[];[...sel.children].forEach(n=>{if(n.tagName==='OPTGROUP'){out.push({g:n.label});[...n.children].forEach(o=>out.push({o}))}else if(n.tagName==='OPTION')out.push({o:n})});return out}
function open(sel){if(cur)close();cur=sel;lastOpen=Date.now();const wide=innerWidth>=700,t=label(sel),L0=items(sel);
 box=document.createElement('div');box.id='selx';box.className=wide?'slxPop':'slxSheet';
 box.innerHTML=`<div class="slxBg"></div><div class="slxP" role="listbox" aria-label="${E(t||'เลือก')}" tabindex="-1">${wide?'':`<div class="slxH"><span>${E(t||'เลือก')}</span><button type="button" class="slxX" aria-label="ปิด">✕</button></div>`}<div class="slxL">${L0.map((it,i)=>it.g!=null?`<div class="slxG">${E(it.g)}</div>`:`<button type="button" role="option" class="slxO${it.o.selected?' on':''}" data-i="${i}" aria-selected="${it.o.selected}"${it.o.disabled?' disabled':''}><span>${E(it.o.textContent)}</span>${it.o.selected?'<b aria-hidden="true">✓</b>':''}</button>`).join('')}</div></div>`;
 document.body.appendChild(box);const P=box.querySelector('.slxP');
 if(wide){const r=sel.getBoundingClientRect(),h=Math.min(360,innerHeight-24),below=innerHeight-r.bottom-12,up=below<Math.min(h,220)&&r.top>below;P.style.minWidth=Math.max(180,r.width)+'px';P.style.left=Math.max(8,Math.min(r.left,innerWidth-Math.max(180,r.width)-8))+'px';if(up){P.style.bottom=(innerHeight-r.top+6)+'px';P.style.maxHeight=Math.min(h,r.top-12)+'px'}else{P.style.top=(r.bottom+6)+'px';P.style.maxHeight=Math.min(h,below)+'px'}}
 box.querySelector('.slxBg').onclick=close;const x=box.querySelector('.slxX');if(x)x.onclick=close;
 box.querySelectorAll('.slxO').forEach(b=>b.onclick=()=>pick(L0[+b.dataset.i].o));
 requestAnimationFrame(()=>{if(box)box.classList.add('on')});
 const on=box.querySelector('.slxO.on')||box.querySelector('.slxO:not([disabled])');if(on){on.scrollIntoView({block:'nearest'});T_(()=>on.focus({preventScroll:true}))}}
function pick(o){const s=cur;close();if(!s||!o||o.disabled)return;if(s.value!==o.value){s.value=o.value;s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))}}
function close(){const b=box,s=cur;box=null;cur=null;if(b){b.classList.remove('on');setTimeout(()=>b.remove(),180)}if(s&&document.contains(s))T_(()=>s.focus({preventScroll:true}))}
// ดักก่อนหน้าเลือกของระบบจะเปิด
const stop=e=>{const s=e.target&&e.target.closest&&e.target.closest('select');if(!ok(s))return;e.preventDefault();e.stopPropagation();if(e.type!=='mousedown'&&e.type!=='touchend'&&e.type!=='click')return;if(Date.now()-lastOpen<400&&cur===s)return;open(s)};
document.addEventListener('mousedown',stop,true);document.addEventListener('touchend',stop,{capture:true,passive:false});document.addEventListener('click',e=>{const s=e.target&&e.target.closest&&e.target.closest('select');if(ok(s)){e.preventDefault();if(!cur)open(s)}},true);
document.addEventListener('keydown',e=>{if(box){const B=[...box.querySelectorAll('.slxO:not([disabled])')],i=B.indexOf(document.activeElement);
  if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=B[Math.max(0,Math.min(B.length-1,i+(e.key==='ArrowDown'?1:-1)))];if(n)n.focus()}else if(e.key==='Tab'){e.preventDefault()}return}
 const s=e.target;if(ok(s)&&(e.key===' '||e.key==='Enter'||(e.altKey&&e.key==='ArrowDown'))){e.preventDefault();open(s)}},true);
// หน้าต่างถูกเปลี่ยน/ปิดระหว่างเปิดแผ่น → ปิดตาม
setInterval(()=>{if(cur&&!document.contains(cur))close()},700);
const css=document.createElement('style');css.textContent=`#selx{position:fixed;inset:0;z-index:99990}#selx .slxBg{position:absolute;inset:0;background:#0009;opacity:0;transition:opacity var(--tx-m,200ms) var(--tx-ez,ease)}#selx.slxPop .slxBg{background:transparent}#selx.on .slxBg{opacity:1}
#selx .slxP{position:absolute;display:flex;flex-direction:column;background:#1b1a26;border:1px solid #f5c54255;box-shadow:0 12px 40px #000a;color:#f4ecd8;overflow:hidden;opacity:0;transition:opacity var(--tx-m,200ms) var(--tx-ez,ease),transform var(--tx-m,200ms) var(--tx-ez,ease)}
#selx.slxSheet .slxP{left:0;right:0;bottom:0;max-height:72vh;border-radius:18px 18px 0 0;padding-bottom:env(safe-area-inset-bottom);transform:translateY(24px)}#selx.slxPop .slxP{border-radius:12px;transform:translateY(-4px)}#selx.on .slxP{opacity:1;transform:none}
#selx .slxH{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 16px 8px;font-weight:700;border-bottom:1px solid #ffffff14}#selx .slxX{width:40px;height:40px;border-radius:10px;background:#ffffff0f;border:0;color:inherit;font-size:16px}
#selx .slxL{overflow:auto;overscroll-behavior:contain;padding:6px}#selx .slxG{padding:10px 12px 4px;font-size:12px;opacity:.65}
#selx .slxO{display:flex;width:100%;align-items:center;justify-content:space-between;gap:10px;text-align:left;min-height:46px;padding:10px 12px;border-radius:10px;background:transparent;border:0;color:inherit;font:inherit;font-size:15px;line-height:1.35}#selx .slxO+.slxO{margin-top:2px}
#selx .slxO:hover,#selx .slxO:focus-visible{background:#ffffff12;outline:none}#selx .slxO:focus-visible{box-shadow:inset 0 0 0 2px #f5c542}#selx .slxO.on{background:#f5c54222;color:#f5c542;font-weight:700}#selx .slxO[disabled]{opacity:.4}#selx .slxO b{flex:none}
@media (prefers-reduced-motion:reduce){#selx .slxBg,#selx .slxP{transition:none}}`;document.head.appendChild(css);
window._selx={open,close};
try{wReady('selx')}catch(e){}
})();
