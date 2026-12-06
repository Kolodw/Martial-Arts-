// ============================================================
// 🛒 stflow.js — ร้านค้ากรอบเดียวจบ (BLOCK 356)
//  ปัญหาเดิม: กดแพ็ก/แท็บหยก → หน้าต่างจ่ายเงินแบบเรียบมาแทนร้านทั้งหน้า (หัวร้าน ยอดเงิน แท็บหายหมด)
//  ตอนนี้: ระหว่างอยู่ในร้าน หน้าจ่ายเงินทุกแบบ (ตั๋ว/สมาชิก/ล็อก/หยก/ของแต่ง/สนับสนุน) และหน้าหยก
//   ถูกวาดลงกรอบร้านเดิม: หัวร้าน + ยอดคงเหลือ + ✕ อยู่ที่เดิม · แถบแท็บกลายเป็นแถบขั้นตอน "‹ ร้าน · เลือก → จ่ายเงิน → ส่งสลิป"
//   ปุ่มส่งสลิปติดล่างจอ · ส่งแล้วขึ้นการ์ดสถานะ "กำลังตรวจสลิป" ในหน้าเดิม
//  ไม่แตะตรรกะเงินเลย: ย้าย/จัดหน้าตาของ DOM ที่หน้าเดิมวาดเสร็จแล้วเท่านั้น (ปุ่ม/ช่องไฟล์/onclick เดิมทั้งหมด)
//  ใช้หัวร้านจาก window._stShell (app.js ร้านค้า) · ปิดทั้งระบบ: LS murim_stflow=0
//
//  ท่าทางปุ่มดัดแปลงจาก UI Moments (Plan Picker · Download Ring · Paper Plane · Signal loader · Odometer)
//  UI Moments — Copyright (c) 2026 guanmo-ai — MIT License — https://github.com/guanmo-ai/ui-moments
// ============================================================
try{(()=>{
if(window._stFlow)return;
const off=()=>{try{return localStorage.getItem('murim_stflow')==='0'}catch(e){return false}};
const $=id=>document.getElementById(id);
const M=()=>$('modal');
let inStore=false,busy=0;
const SH=()=>window._stShell;

const css=document.createElement('style');css.id='stFlowCss';css.textContent=`#modal .stWrap .stPromo{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px}
#modal .stWrap .stPromo>.cosent{margin:0!important;width:auto;min-width:0;padding:9px 10px!important;gap:8px;align-items:flex-start;font-size:13px!important;line-height:1.3;border-radius:14px;text-align:left}
#modal .stWrap .stPromo>.cosent:only-child{grid-column:1/-1}
#modal .stWrap .stPromo>.cosent .ic{font-size:20px;line-height:1.2}
#modal .stWrap .stPromo>.cosent small{font-size:11px!important;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}

#modal .stWrap.stFlow .stBody{display:flex;flex-direction:column;gap:10px}
#modal .stFlow .stSteps{display:flex;align-items:center;gap:8px;margin:10px 0 6px}
#modal .stFlow .stBack{flex:none;height:38px;padding:0 12px 0 8px;border-radius:999px;border:1px solid #3a2e48;background:#181320;color:#f6efe2;font:inherit;font-size:13px;font-weight:600;display:flex;align-items:center;gap:2px;min-height:0}
#modal .stFlow .stSteps ol{flex:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:0;padding:0;list-style:none}
#modal .stFlow .stSteps li{text-align:center;font-size:11.5px;color:#8f839c}
#modal .stFlow .stSteps li:before{content:'';display:block;height:4px;border-radius:4px;background:#3a2e48;margin-bottom:4px;transition:background .3s}
#modal .stFlow .stSteps li.on{color:#ffe7a8}#modal .stFlow .stSteps li.on:before{background:#ffd36b}
#modal .stFlow .stSum{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;background:linear-gradient(180deg,#3a2a10,#181320);border:1.5px solid #ffd36b}
#modal .stFlow .stSum div{flex:1;min-width:0}#modal .stFlow .stSum small{display:block;font-size:11.5px;color:#ffe7a8}#modal .stFlow .stSum b{font-size:16px;line-height:1.3}
#modal .stFlow .stSum .pr{flex:none;font-size:22px;font-weight:800;color:#ffd36b;white-space:nowrap}
#modal .stFlow .stBody>.vx-st{display:none}
#modal .stFlow .stBody img[src*="qr"]{max-height:30vh!important}
#modal .stFlow .stCta{position:sticky;bottom:-1px;z-index:3;margin:4px -2px 0;padding:10px 2px 4px;background:linear-gradient(180deg,#0e0b1400,#0e0b14 30%);display:flex;flex-direction:column;gap:4px}
#modal .stFlow .stCta>button{width:100%!important;margin:0!important;min-height:52px;border-radius:16px!important;font-size:16px!important;font-weight:800!important;border:0!important;color:#0e0b14!important;background:linear-gradient(180deg,#ffe08a,#ffc23a)!important;box-shadow:0 6px 22px #ffc23a44!important}
#modal .stFlow .stCta>button:disabled{background:#2a2238!important;color:#b4a8c0!important;box-shadow:none!important}
#modal .stFlow .stCta .hint{font-size:11.5px;color:#b4a8c0;text-align:center;background:none!important;border:0!important;padding:0!important;min-height:0!important}
#modal .stWrap .stBody>.tkEnt{width:100%;margin:0 0 8px}
#modal .stFlow .stCta .plane{position:absolute;left:50%;top:50%;width:22px;height:22px;pointer-events:none;opacity:0;color:#ffd36b}
#modal .stFlow .stCta.fly .plane{animation:stFly .9s cubic-bezier(.3,.7,.2,1) forwards}
@keyframes stFly{0%{opacity:1;transform:translate(-50%,-50%) scale(1)}60%{opacity:1}100%{opacity:0;transform:translate(160px,-120px) rotate(-18deg) scale(.6)}}
#modal .stFlow .stDone{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:18px 14px;border-radius:18px;background:#181320;border:1px solid #3a2e48;animation:stIn .35s ease-out}
#modal .stFlow .stDone b{font-size:18px}#modal .stFlow .stDone p{margin:0;font-size:13px;color:#c9bdd4;line-height:1.55}
#modal .stFlow .stSig{position:relative;width:54px;height:54px}
#modal .stFlow .stSig i{position:absolute;inset:0;border-radius:50%;border:2px solid #7affc0;opacity:0;animation:stSig 1.8s ease-out infinite}
#modal .stFlow .stSig i:nth-child(2){animation-delay:.6s}#modal .stFlow .stSig i:nth-child(3){animation-delay:1.2s}
#modal .stFlow .stSig b{position:absolute;inset:17px;border-radius:50%;background:#7affc0;box-shadow:0 0 14px #7affc0}
#modal .stFlow .stDone.long .stSig i{animation:none;opacity:.5}
@keyframes stSig{0%{opacity:.9;transform:scale(.35)}100%{opacity:0;transform:scale(1)}}
@keyframes stIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
#modal .stFlow a[download]{position:relative;display:inline-flex;align-items:center;gap:6px}
#modal .stFlow a[download].dl:after{content:'';width:14px;height:14px;border-radius:50%;border:2px solid #ffd36b55;border-top-color:#ffd36b;animation:stRot .6s linear 2}
#modal .stFlow a[download].ok:after{content:'✓';width:auto;height:auto;border:0;color:#7affc0;font-weight:800;animation:none}
@keyframes stRot{to{transform:rotate(360deg)}}
#modal .stFlow input[type=file]{width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1.5px dashed #6a5a80;background:#0e0b14;color:#f6efe2;font:inherit;font-size:13px}
#modal .stFlow input[type=file].has{border:1.5px solid #7affc0;background:#7affc014}
#modal .stWrap .pk{position:relative}
#modal .stWrap .pk>.stRing{position:absolute;left:0;top:0;border:2px solid #ffd36b;border-radius:18px;box-shadow:0 0 24px #ffd36b44;pointer-events:none;transition:transform .32s cubic-bezier(.3,1.3,.5,1),width .32s,height .32s;z-index:2}
#modal .stWrap .pk.stPick>button{border-color:#3a2e48!important;box-shadow:none!important}
#modal .stWrap .pk.stPick>button.stSel>.p{background:#ffd36b!important;color:#0e0b14!important}
#modal .stWrap .stBuyBar{position:sticky;bottom:-1px;z-index:3;padding:10px 0 4px;background:linear-gradient(180deg,#0e0b1400,#0e0b14 30%)}
#modal .stWrap .stBuyBar>button{width:100%;min-height:52px;border-radius:16px;border:0;font:inherit;font-size:16px;font-weight:800;color:#0e0b14;background:linear-gradient(180deg,#ffe08a,#ffc23a);box-shadow:0 6px 22px #ffc23a44}
#modal .stWrap.stD.stFlow .stSteps{flex-direction:column;align-items:stretch;align-self:start;gap:12px;margin:0}
#modal .stWrap.stD.stFlow .stSteps ol{grid-template-columns:1fr;gap:10px}#modal .stWrap.stD.stFlow .stSteps li{text-align:left;font-size:13px}
#modal .stWrap.stD.stFlow .stBody{max-width:560px;width:100%}#modal .stWrap.stD.stFlow .stBody>*{width:100%;box-sizing:border-box}
#modal .stWrap.stD.stFlow .stBody>a[download]{width:auto;align-self:center}
#modal .stWrap .stBal b.up{color:#7affc0!important;text-shadow:0 0 10px #7affc088;transition:color .6s}
body.mRM #modal .stFlow *,body.mRM #modal .stWrap .pk>.stRing{animation:none!important;transition:none!important}
@media (prefers-reduced-motion:reduce){#modal .stFlow *,#modal .stWrap .pk>.stRing{animation:none!important;transition:none!important}}
`;document.head.appendChild(css);

const isPay=m=>!!(m.querySelector('input[type=file]')&&(m.querySelector('img[src*="qr"]')||m.querySelector('button[onclick*="Paid("]')));
const sendBtn=m=>m.querySelector('button[onclick*="Paid("]')||[...m.querySelectorAll('button')].find(b=>/ส่งสลิป/.test(b.textContent));
const BACK_SVG='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const PLANE='<svg class="plane" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 2.5 9 11M17.5 2.5l-5 15-3.5-6.5L2.5 7.5l15-5Z"/></svg>';

// ห่อหน้าจ่ายเงินลงกรอบร้าน
function wrapPay(m){
 const S=SH();if(!S)return;
 const x=m.querySelector(':scope>.xbtn'),h=m.querySelector(':scope>h3');
 const backOn=x&&x.getAttribute('onclick')&&!/closeM\(\)\s*$/.test(x.getAttribute('onclick'))?x.getAttribute('onclick'):`openStore('${S.cur||'r'}')`;
 const title=h?h.textContent.replace(/^\s*[💳💠🎁🙏👑🔒🖼️🎟️]\s*/u,'').trim():'';
 const pm=title.match(/^(.*?)\s*[·\-]\s*([\d,]+)\s*บาท\s*$/);
 if(x)x.remove();if(h)h.remove();
 const w=document.createElement('div');w.className='stWrap stFlow';
 w.innerHTML=`<button class="xbtn" onclick="closeM()" aria-label="ปิดร้านค้า">✕</button>${S.head()}<div class="stSteps"><button class="stBack" type="button">${BACK_SVG}ร้าน</button><ol><li class="on">เลือก</li><li class="on">จ่ายเงิน</li><li>ส่งสลิป</li></ol></div>`;
 w.querySelector('.stBack').onclick=()=>{try{(new Function(backOn))()}catch(e){try{openStore(S.cur||'r')}catch(_){}}};
 const bd=document.createElement('div');bd.className='stBody';
 if(title)bd.insertAdjacentHTML('beforeend',pm?`<div class="stSum"><div><small>คุณกำลังซื้อ</small><b></b></div><span class="pr"></span></div>`:`<div class="stSum"><div><small>คุณกำลังซื้อ</small><b></b></div></div>`);
 if(title){bd.querySelector('.stSum b').textContent=(pm?pm[1]:title).replace(/^ซื้อ\s*/,'').replace(/^เติม\s*/,'');if(pm)bd.querySelector('.stSum .pr').textContent=pm[2]+' ฿'}
 [...m.childNodes].forEach(n=>bd.appendChild(n));
 w.appendChild(bd);m.appendChild(w);
 // ปุ่มส่งสลิป → แถบล่างติดจอ
 const sb=sendBtn(w);
 if(sb){const cta=document.createElement('div');cta.className='stCta';cta.style.position='sticky';cta.insertAdjacentHTML('beforeend',PLANE);
  const hint=document.createElement('div');hint.className='hint';
  const fi=w.querySelector('input[type=file]');
  const upd=()=>{const has=!!(fi&&fi.files&&fi.files[0]);if(fi)fi.classList.toggle('has',has);if(!sb.disabled)hint.textContent=has?'พร้อมส่งแล้ว · ระบบตรวจสลิปให้อัตโนมัติ':'แนบรูปสลิปด้านบนก่อน แล้วกดส่ง'};
  if(fi)fi.addEventListener('change',upd);upd();
  sb.addEventListener('click',()=>{if(fi&&fi.files&&fi.files[0]){cta.classList.remove('fly');void cta.offsetWidth;cta.classList.add('fly')}},true);
  sb.parentNode.insertBefore(cta,sb);cta.appendChild(sb);cta.appendChild(hint);bd.appendChild(cta);
  // ส่งแล้ว (ปุ่มเปลี่ยนเป็น ✅ ส่งแล้ว) → ขั้น 3 + การ์ดสถานะ
  new MutationObserver(()=>{if(/ส่งแล้ว/.test(sb.textContent)&&!w.querySelector('.stDone'))sent(w,cta)}).observe(sb,{childList:true,characterData:true,subtree:true})}
 // บันทึก QR → วงหมุนแล้วขึ้น ✓
 w.querySelectorAll('a[download]').forEach(a=>a.addEventListener('click',()=>{a.classList.remove('ok');a.classList.add('dl');setTimeout(()=>{a.classList.remove('dl');a.classList.add('ok')},1200)}));
 try{S.bal&&S.bal()}catch(e){}
}
function sent(w,cta){
 w.querySelectorAll('.stSteps li').forEach(li=>li.classList.add('on'));
 const d=document.createElement('div');d.className='stDone';
 d.innerHTML=`<div class="stSig" aria-hidden="true"><i></i><i></i><i></i><b></b></div><b>ส่งสลิปแล้ว</b><p>กำลังตรวจสลิป ปกติไม่นาน<br>ปิดร้านไปเล่นต่อได้เลย สิทธิ์เข้าแล้วยอดด้านบนจะเปลี่ยนเอง</p>`;
 const bd=w.querySelector('.stBody');const sum=bd.querySelector('.stSum');if(sum)sum.after(d);else bd.prepend(d);
 const h=cta.querySelector('.hint');if(h)h.textContent='';
 setTimeout(()=>{d.classList.add('long')},20000);
 try{d.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
}
// หน้าหยก (เปิดจากแท็บร้าน) → กรอบร้านพร้อมแถบแท็บ
function wrapTab(m){
 const S=SH();if(!S)return;S.cur='jd';
 const x=m.querySelector(':scope>.xbtn'),h=m.querySelector(':scope>h3');if(x)x.remove();if(h&&/หยก/.test(h.textContent))h.remove();
 const w=document.createElement('div');w.className='stWrap';
 w.innerHTML=`<button class="xbtn" onclick="closeM()" aria-label="ปิดร้านค้า">✕</button>${S.head()}${S.tabs()}`;
 const bd=document.createElement('div');bd.className='stBody';[...m.childNodes].forEach(n=>bd.appendChild(n));w.appendChild(bd);m.appendChild(w);
 try{S.scrollTab()}catch(e){}try{window._stEnh&&_stEnh()}catch(e){}
}
// เลือกแพ็ก: แตะครั้งแรก = เลือก (กรอบทองเลื่อนไปหา) · ปุ่มติดล่าง = ซื้อแพ็กที่เลือก
function picker(w){
 w.querySelectorAll('.pk').forEach(pk=>{if(pk.dataset.stp)return;const bs=[...pk.querySelectorAll(':scope>button')].filter(b=>b.querySelector('.p'));if(bs.length<2)return;pk.dataset.stp=1;pk.classList.add('stPick');
  const ring=document.createElement('span');ring.className='stRing';ring.setAttribute('aria-hidden','true');pk.appendChild(ring);
  const bar=document.createElement('div');bar.className='stBuyBar';const go=document.createElement('button');go.type='button';bar.appendChild(go);
  let sel=bs.find(b=>b.classList.contains('best1'))||bs[bs.length-1];
  const place=()=>{ring.style.width=sel.offsetWidth+'px';ring.style.height=sel.offsetHeight+'px';ring.style.transform=`translate(${sel.offsetLeft}px,${sel.offsetTop}px)`};
  const label=()=>{const n=(sel.querySelector('b')||{}).textContent||'',u=(sel.querySelector('small')||{}).textContent||'',p=(sel.querySelector('.p')||{}).textContent||'';go.textContent=`ซื้อ ${n} ${u} · ${p}`.replace(/\s+/g,' ').trim()};
  const pick=b=>{sel=b;bs.forEach(x=>{x.classList.toggle('stSel',x===b);x.setAttribute('aria-pressed',x===b?'true':'false')});place();label()};
  bs.forEach(b=>b.addEventListener('click',e=>{if(b._stGo){b._stGo=0;return}if(sel!==b||!bar.isConnected){e.preventDefault();e.stopImmediatePropagation();pick(b);try{vib&&vib(8)}catch(_){}}},true));
  go.onclick=()=>{sel._stGo=1;sel.click()};
  pk.after(bar);pick(sel);requestAnimationFrame(place);
  try{new ResizeObserver(place).observe(pk)}catch(e){}
 })}
// ยอดคงเหลือเพิ่มขึ้น → ตัวเลขนับขึ้น
const last={};
function odo(w){['stBG','stBF'].forEach(id=>{const e=w.querySelector('#'+id);if(!e||e._odo)return;if(!/\d/.test(e.textContent))return;const v=+String(e.textContent).replace(/[^\d]/g,'');const o=last[id];last[id]=v;
 if(o==null||v<=o)return;e._odo=1;const t0=performance.now(),D=700,F=n=>{try{return typeof window.fmt==='function'?window.fmt(n):n.toLocaleString()}catch(x){return String(n)}};
 e.classList.add('up');const step=t=>{const k=Math.min(1,(t-t0)/D),q=1-Math.pow(1-k,3);e.textContent=F(Math.round(o+(v-o)*q));if(k<1)requestAnimationFrame(step);else{e._odo=0;setTimeout(()=>e.classList.remove('up'),900)}};requestAnimationFrame(step)})}
// ป้ายอีเวนต์/ร้านตกแต่ง ถูกแทรกต่อหัว h3 ในหัวร้าน → หัวร้านสูง 300px+ และไอคอนเพชรโดนตัด · มือถือย้ายลงแถว 2 ช่องบนสุดของเนื้อหา
function promo(w){if(w.classList.contains('stD'))return;const hd=w.querySelector('.stHd,.stTop');const bd=w.querySelector(':scope>.stBody');if(!hd||!bd)return;
 const bs=[...hd.querySelectorAll('.cosent')];if(!bs.length)return;let p=bd.querySelector(':scope>.stPromo');if(!p){p=document.createElement('div');p.className='stPromo';bd.prepend(p)}
 bs.forEach(b=>{if(b.parentNode!==p)p.appendChild(b)});const tk=bd.querySelector(':scope>.tkEnt');if(tk&&tk.previousElementSibling!==p)p.after(tk)}
function run(){if(busy||off())return;const m=M();if(!m)return;busy=1;try{
 const w=m.querySelector(':scope>.stWrap');
 if(w){inStore=true;const tk=w.querySelector('.stHd .tkEnt,.stTop .tkEnt');if(tk){const bd=w.querySelector(':scope>.stBody');if(bd&&tk.parentNode!==bd)bd.prepend(tk)}promo(w);if(!w.classList.contains('stFlow'))picker(w);odo(w);return}
 if(!inStore||!(typeof modalOpen!=='undefined'&&modalOpen))return;
 const k=m.dataset.k||'';if(/^(choice|duel|talk|recap)$/.test(k)){inStore=false;return}
 if(isPay(m)){wrapPay(m);return}
 const S=SH();if(S&&S.cur==='jd'&&m.querySelector(':scope>h3')&&/💠|หยก/.test(m.querySelector(':scope>h3').textContent)){wrapTab(m);return}
 if(!(S&&S.cur==='jd'))inStore=false;
}catch(e){console.error('stflow',e)}finally{busy=0}}
const m0=M();
if(m0){new MutationObserver(()=>run()).observe(m0,{childList:true});
 new MutationObserver(()=>{if(!m0.dataset.k&&!(typeof modalOpen!=='undefined'&&modalOpen))inStore=false}).observe(m0,{attributes:true,attributeFilter:['data-k']});
 // ยอดคงเหลือที่อัปเดตทีหลัง (bal() เขียนตัวเลขใหม่)
 new MutationObserver(()=>{const w=m0.querySelector(':scope>.stWrap');if(w)odo(w)}).observe(m0,{characterData:true,subtree:true,childList:false})}
{const o=window.openStore;if(typeof o==='function')window.openStore=function(t){inStore=true;return o.apply(this,arguments)}}
window._stFlow={run,get inStore(){return inStore}};
try{wReady('stflow')}catch(e){}
})()}catch(e){console.error('stflow block',e)}
