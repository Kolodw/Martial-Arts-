// ============================================================
// /w/dmsg.js 🪦 ข้อความจากผู้ล่วงลับ (BLOCK 383 · ทุกโลก · H ล้วน · ต้องมี crowd.js ก่อน: ใช้ _crNorm/_crManual)
//  เหตุการณ์ที่มีคนทิ้งข้อความไว้ → กล่อง 🪦 ในหน้าตัวเลือก (ข้อความที่ได้ 👍 สุทธิมากสุด · กด 👍/👎 ได้ครั้งเดียว)
//  ทิ้งข้อความเอง: กด "🪦 ทิ้งข้อความ" ในหน้าตัวเลือก → เลือกตัวเลือกให้เสร็จก่อน → หน้าเขียนข้อความเด้งขึ้น
//  ข้อความประกอบจากแม่แบบ TPL + คำ WORDS ที่เตรียมไว้เท่านั้น (ส่งไปเป็นเลข · เซิร์ฟเวอร์ตรวจช่วงเลข) → ไม่มีคำหยาบ ไม่ต้องตรวจ
//  api dm: op:idx = ดัชนีข้อความเด่นต่อเหตุการณ์ {m:{hash:[id,แม่แบบ,คำ1,คำ2,👍,👎]}} (แคช 5 นาที) · POST op:post / op:vote
//  ⚠️ ลำดับ TPL/WORDS ห้ามสลับหรือลบ (ข้อความเก่าเก็บเป็นเลข) เพิ่มได้ท้ายรายการ + แก้ DM_T/DM_W ใน api/online.js
// ============================================================
try{(()=>{
if(window._dmsg)return;window._dmsg=1;
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const norm=x=>window._crNorm?_crNorm(x):String(x==null?'':x).replace(/<[^>]+>/g,'').replace(/[\d,.]+/g,'').replace(/\s+/g,' ').trim().slice(0,80);
const hs=x=>{let h=5381;const t=String(x||'');for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))>>>0;return h.toString(36)};
const on=()=>{try{return !!onlineOK}catch(e){return false}};
const TPL=['ระวัง {a}','ข้างหน้ามี {a}','ลอง {a} ดู','อย่า {a}','{a} คือคำตอบ','ไว้ใจ {a} ไม่ได้','ถ้าเป็นข้า จะ {a}','{a} แล้ว {b}','เพราะ {a} จึง {b}','จำไว้: {a}','{a} ดีมาก','เสียใจที่ {a}'];
const TWO=new Set([7,8]);
const WORDS=['คนแปลกหน้า','พ่อ','แม่','พี่น้อง','คู่รัก','อาจารย์','ศิษย์','เพื่อน','ศัตรู','พ่อค้า','ขอทาน','เด็ก','คนแก่','ทหาร','ขุนนาง','หมอ',
 'สมบัติ','กับดัก','เงิน','ยาพิษ','ยาวิเศษ','อาวุธ','จดหมาย','ความลับ','ประตู','บ้าน','ความรัก','ชื่อเสียง','ความตาย','โชค','คำสาป','อาหาร',
 'เลือกข้อแรก','เลือกข้อสุดท้าย','เลือกข้อกลาง','หนี','สู้','ช่วย','ปฏิเสธ','ยอม','รอ','เงียบ','โกหก','พูดความจริง','ให้เงิน','เก็บไว้','ทิ้งไป','ถามก่อน','ตามไป','กลับบ้าน','ลงทุน','เสี่ยง',
 'โชคดี','โชคร้าย','คุ้มค่า','ไม่คุ้ม','หลอกลวง','ใจดี','อันตราย','ปลอดภัย','ตายเร็ว','อายุยืน','รวย','จน','เสียใจ','ดีใจ','ง่าย','ยาก','ไม่จำเป็น','สำคัญมาก','ทุกครั้ง','ตอนนี้'];
const GRP=[['👤 คน',0,16],['🎁 สิ่งของ',16,32],['🏃 การกระทำ',32,52],['✨ ลักษณะ',52,72]];
const say=(t,a,b)=>{const s=TPL[t]||'';return s.replace('{a}',WORDS[a]||'…').replace('{b}',b>=0?(WORDS[b]||'…'):'…')};
window._dmSay=say;window._dmIdx=()=>IDX;

// ---------- ดัชนี ----------
let IDX=null,IDt=0,IDf=0;
try{const c=LSg('murim_dmIdx',null);if(c&&c.m&&Date.now()-(c.at||0)<6e5){IDX=c.m;IDt=c.at}}catch(e){}
const pull=()=>{if(IDf||!on())return;if(IDX&&Date.now()-IDt<6e5)return;IDf=1;api('dm',{op:'idx'}).then(r=>{if(r&&r.m&&typeof r.m==='object'){IDX=r.m;IDt=Date.now();LSs('murim_dmIdx',{m:r.m,at:IDt})}}).catch(()=>{}).finally(()=>{IDf=0})};
setTimeout(pull,4000);setInterval(()=>{try{if(!document.hidden)pull()}catch(e){}},6e5);

// ---------- CSS ----------
const st=document.createElement('style');st.id='dmsgCss';st.textContent=`
html body.desk #mask #modal.dkM[data-k="dmsg"],body.desk #modal[data-k="dmsg"]{width:min(620px,calc(100vw - 32px))!important;max-width:620px!important}
#modal .dmBox{margin:10px 0 2px;padding:9px 11px;border:1px dashed #6e6488;border-radius:14px;background:rgba(255,255,255,.035);font-size:13.5px;line-height:1.45}
#modal .dmBox .dmQ{display:block;font-size:11.5px;color:#a9a2bd;margin-bottom:2px}#modal .dmBox b{color:#efe6d4;font-weight:700}
#modal .dmBox .dmV{display:flex;gap:6px;margin-top:6px}#modal .dmBox .dmV button{min-height:32px;padding:2px 10px;border-radius:999px;border:1px solid #3a3354;background:#1c1929;color:#d9cfb8;font:inherit;font-size:12.5px;cursor:pointer}
#modal .dmBox .dmV button.on{border-color:#f2c14e;color:#f2c14e}#modal .dmBox .dmV button:disabled{opacity:.55;cursor:default}
#modal .dmLv{display:inline-block;margin-top:8px;padding:4px 10px;min-height:30px;border-radius:999px;border:1px solid #3a3354;background:transparent;color:#a9a2bd;font:inherit;font-size:12px;cursor:pointer}
#modal .dmLv.on{border-color:#f2c14e;color:#f2c14e}
#modal[data-k="dmsg"] .dmPv{margin:8px 0 12px;padding:12px;border-radius:14px;background:rgba(255,255,255,.04);border:1px dashed #6e6488;text-align:center;font-size:16px;font-weight:700;color:#efe6d4;min-height:48px}
#modal[data-k="dmsg"] .dmRow{margin:8px 0}#modal[data-k="dmsg"] .dmRow small{display:block;font-size:12px;color:#a9a2bd;margin-bottom:4px}
#modal[data-k="dmsg"] .dmCh{display:flex;flex-wrap:wrap;gap:5px}#modal[data-k="dmsg"] .dmCh button{min-height:34px;padding:3px 10px;border-radius:999px;border:1px solid #3a3354;background:#1c1929;color:#d9cfb8;font:inherit;font-size:13px;cursor:pointer}
#modal[data-k="dmsg"] .dmCh button.on{background:linear-gradient(180deg,#f4cc6e,#f2c14e);border-color:#f2c14e;color:#12100d}
#modal[data-k="dmsg"] .dmG{display:flex;gap:5px;margin:4px 0 6px;overflow-x:auto}#modal[data-k="dmsg"] .dmG button{flex:none;min-height:30px;padding:2px 10px;border-radius:9px;border:1px solid #3a3354;background:transparent;color:#a9a2bd;font:inherit;font-size:12px;cursor:pointer}#modal[data-k="dmsg"] .dmG button.on{border-color:#f2c14e;color:#f2c14e}`;
document.head.appendChild(st);

// ---------- กล่องในหน้าตัวเลือก ----------
let pend=null;// {title,t}
const voted=()=>LSg('murim_dmVoted',{})||{},mine=()=>LSg('murim_dmMine',{})||{};
H.filter('choice','dmsg',a=>{try{if(!a||!a.title||auto||(window._sxOff&&_sxOff('dm')))return a;const t=norm(a.title);if(t.length<2||/^🗳️/.test(t))return a;const h=hs(t);let add='';
 const m=IDX&&IDX[h];if(m&&Array.isArray(m)){const V=voted()[m[0]];add+=`<div class="dmBox"><span class="dmQ">🪦 ข้อความจากผู้ล่วงลับ</span><b>«${E(say(+m[1],+m[2],+m[3]))}»</b><span class="dmV"><button type="button" class="${V===1?'on':''}" ${V?'disabled':''} onclick="dmVote('${E(m[0])}',1,this)">👍 <i>${+m[4]||0}</i></button><button type="button" class="${V===-1?'on':''}" ${V?'disabled':''} onclick="dmVote('${E(m[0])}',-1,this)">👎 <i>${+m[5]||0}</i></button></span></div>`}
 if(on()&&!mine()[h])add+=`<button type="button" class="dmLv" onclick="dmLeave(this)">🪦 ทิ้งข้อความไว้ให้คนหลัง</button>`;
 if(!add)return a;return Object.assign({},a,{text:(a.text||'')+add})}catch(e){return a}});
// หน้าตัวเลือกบางแบบพับเนื้อเรื่องไว้ใน ⋯ รายละเอียด (.clDet) → ย้ายกล่องมาไว้เหนือตัวเลือกให้เห็นเลย (ย้ายเฉยๆ จำนวนชิ้นเท่าเดิม ไม่ทำให้หน้าตัวเลือกวาดใหม่)
const lift=()=>{try{const m=document.getElementById('modal');if(!m||m.dataset.k!=='choice')return;const op=m.querySelector('.opt');if(!op)return;for(const el of m.querySelectorAll('.dmBox,.dmLv')){if(el.closest('.clDet')||el.compareDocumentPosition(op)&Node.DOCUMENT_POSITION_PRECEDING){op.parentNode.insertBefore(el,op)}}}catch(e){}};
{let q=0;const go=()=>{const m=document.getElementById('modal');if(!m){setTimeout(go,600);return}new MutationObserver(()=>{if(q)return;if(m.dataset.k!=='choice'||!m.querySelector('.dmBox,.dmLv'))return;q=1;requestAnimationFrame(()=>{q=0;lift()})}).observe(m,{childList:true})};go()}
window.dmVote=function(mid,v,btn){try{const V=voted();if(V[mid])return;V[mid]=v;LSs('murim_dmVoted',Object.fromEntries(Object.entries(V).slice(-400)));const box=btn.closest('.dmV');box.querySelectorAll('button').forEach(b=>b.disabled=true);btn.classList.add('on');
 const i=btn.querySelector('i');if(i)i.textContent=String((+i.textContent||0)+1);api('dm',{op:'vote',m:mid,v}).then(r=>{if(r&&r.err==='own'){try{toast('ข้อความนี้เป็นของคุณเอง')}catch(e){}}}).catch(()=>{})}catch(e){}};
window.dmLeave=function(btn){try{const c=choice._cur;if(!c)return;pend={title:c.title,at:Date.now()};btn.classList.add('on');btn.textContent='✅ เลือกตัวเลือกก่อน แล้วจะให้เขียนข้อความ'}catch(e){}};
H.on('picked','dmsg',({title})=>{try{if(!pend||pend.title!==title)return;const p=pend;pend=null;if(Date.now()-p.at>5*60e3)return;setTimeout(()=>compose(p.title),350)}catch(e){}});
H.on('life','dmsg',()=>{pend=null;pull()});

// ---------- หน้าเขียนข้อความ ----------
let C={t:0,a:-1,b:-1,g:0,slot:'a',title:''};
function compose(title){try{if(typeof modalOpen!=='undefined'&&modalOpen&&choice&&choice._cur){setTimeout(()=>compose(title),800);return}C={t:0,a:-1,b:-1,g:0,slot:'a',title};draw()}catch(e){}}
function draw(){const two=TWO.has(C.t),pv=say(C.t,C.a,two?C.b:-1),ok=C.a>=0&&(!two||C.b>=0);
 const g=GRP[C.g];modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🪦 ทิ้งข้อความไว้ให้คนหลัง</h3><p class="tag2">คนที่เจอเรื่อง「${E(norm(C.title))}」หลังจากนี้จะเห็นข้อความของคุณ · ประกอบจากคำที่เตรียมไว้ · วันละ 5 ข้อความ</p>
 <div class="dmPv">«${E(pv)}»</div>
 <div class="dmRow"><small>แม่แบบ</small><div class="dmCh">${TPL.map((s,i)=>`<button type="button" class="${i===C.t?'on':''}" onclick="dmC('t',${i})">${E(s.replace('{a}','…').replace('{b}','…'))}</button>`).join('')}</div></div>
 <div class="dmRow"><small>คำ${two?` · กำลังเลือกช่อง <b>${C.slot==='a'?'แรก':'ที่สอง'}</b> <button type="button" class="dmLv" style="margin:0 0 0 6px" onclick="dmC('slot','${C.slot==='a'?'b':'a'}')">สลับช่อง</button>`:''}</small>
 <div class="dmG">${GRP.map((x,i)=>`<button type="button" class="${i===C.g?'on':''}" onclick="dmC('g',${i})">${x[0]}</button>`).join('')}</div>
 <div class="dmCh">${WORDS.slice(g[1],g[2]).map((w,j)=>{const i=g[1]+j,sel=(C.slot==='a'||!two?C.a:C.b)===i;return`<button type="button" class="${sel?'on':''}" onclick="dmC('w',${i})">${E(w)}</button>`}).join('')}</div></div>
 <button class="pbtn" style="width:100%;margin-top:12px" ${ok?'':'disabled'} onclick="dmSend()">🪦 ทิ้งข้อความนี้</button>`,'dmsg')}
window.dmC=function(k,v){try{if(k==='t'){C.t=v;if(!TWO.has(v)){C.b=-1;C.slot='a'}}else if(k==='g')C.g=v;else if(k==='slot')C.slot=v;else if(k==='w'){const two=TWO.has(C.t);if(!two||C.slot==='a'){C.a=v;if(two&&C.b<0)C.slot='b'}else C.b=v}
 const m=document.getElementById('modal'),sc=m?m.scrollTop:0;draw();if(m)m.scrollTop=sc}catch(e){}};
window.dmSend=function(){try{const two=TWO.has(C.t);if(C.a<0||(two&&C.b<0))return;const t=norm(C.title),h=hs(t);
 api('dm',{op:'post',t,tp:C.t,a:C.a,b:two?C.b:-1}).then(r=>{if(r&&r.ok){const M=mine();M[h]=1;LSs('murim_dmMine',Object.fromEntries(Object.entries(M).slice(-500)));closeM();try{toast('🪦 ทิ้งข้อความไว้แล้ว คนที่เจอเรื่องนี้หลังจากนี้จะได้เห็น')}catch(e){}IDt=0}
  else{const why=r&&r.err==='day'?'วันนี้ทิ้งข้อความครบ 5 ข้อความแล้ว':r&&r.err==='dup'?'คุณเคยทิ้งข้อความในเรื่องนี้แล้ว':'ส่งไม่สำเร็จ ลองใหม่อีกครั้ง';try{toast(why)}catch(e){}if(r&&r.err==='dup'){const M=mine();M[h]=1;LSs('murim_dmMine',M)}closeM()}}).catch(()=>{try{toast('ส่งไม่สำเร็จ (ออฟไลน์)')}catch(e){}})}catch(e){}};
})()}catch(e){console.error('dmsg',e)}
try{wReady('dmsg')}catch(e){}
