// ============================================================
// /w/qol3.js 🧰 ความสะดวกรอบ 3 (ทุกโลก · โหลดต่อจาก qol2.js)
//  1) 👻 เงาชาติก่อน: บันทึก [อายุ, พลังรวม, เงิน] ทุกปี (S.q3G · บางลงเมื่อยาว) → จบชีวิตเก็บ LS murim_q3gh[โลก]
//     ชีวิตถัดไปในโลกเดียวกัน: ชิป 👻 ในแถวค่าบนแถบบน (qol.js #qPinRow เรียก window._q3gh) "▲40%" เทียบพลังที่อายุเท่ากัน · แตะดูรายละเอียด
//  2) 🆕 ทางนี้ยังไม่เคยลอง: จำทุกข้อที่เคยเลือกต่อเหตุการณ์ (LS murim_q3try · H.on picked) → ติดป้ายข้อที่ยังไม่เคยเลือก
//     (เฉพาะเหตุการณ์ที่เคยเจอ · ปิดพร้อมป้ายชาติก่อนของ qol.js: murim_qpkOn)
//  3) 🗓️ แผนโฟกัสตามช่วงอายุ (LS murim_q3fp[โลก] = [[อายุเริ่ม, คีย์โฟกัส, ชื่อ]]): ออโต้ = บังคับตามแผนทุกปี (ห่อ autoFocus ชั้นนอกสุด)
//     เล่นเอง = เปลี่ยนให้ตอน "เข้าช่วงใหม่" ครั้งเดียว (H.on year) แล้วผู้เล่นเปลี่ยนเองได้ตามใจ
//  (ชุดสวมใส่ ▲▼/สวมของดีที่สุด มีอยู่แล้วใน app.js ชุดสวมใส่แบบ RPG — ไม่ทำซ้ำ)
//  5) 📈 กราฟชีวิตกลางชีวิต: หน้า 🌟 ชีวิตนี้ › สรุป (มือถือ · จอคอมมี #dkLife อยู่แล้ว) ใช้ sparkSVG/bindSpark เดิม + เส้นชาติก่อน
//  ไม่ห่อฟังก์ชันกลาง · ไม่แตะกติกา
// ============================================================
try{(()=>{if(window._q3)return;
const D=document,$i=id=>D.getElementById(id);
const LSg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const strip=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const norm=t=>strip(t).replace(/[\d,.]+/g,'#').replace(/[^\p{L}\p{M}\p{N}#]+/gu,'').slice(0,48);
const E=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const live=()=>{try{return !!(S&&S.alive)}catch(e){return false}};
const N=n=>{try{return fmt(Math.round(n))}catch(e){return String(Math.round(n))}};
const pw=()=>{try{return Math.round(total())}catch(e){return 0}};
const isl=o=>{try{island(o)}catch(e){try{toast(o.t)}catch(x){}}};
// โลกที่กำลังเล่น (แยกโหมดด้วย เพราะโหมดต่างกันพลังต่างกันมาก)
function wk(){try{if(!S)return'';let b=S.beastMode?'beast':S.mw?(S.mw.fog?'fog':S.mw.sky?'sky':'mw'):S.ch==='soul'?'soul':S.xian?'xian':'murim';return b+':'+(S.ch||'normal')}catch(e){return''}}
const WN={beast:'สัตว์อสูร',fog:'ม่านหมอก',sky:'ทะลุฟ้าดารา',mw:'ยุคปัจจุบัน',soul:'จิตวิญญาณยุทธ์',xian:'เซียน',murim:'ยุทธภพ'};

// ---------- 1) 👻 เงาชาติก่อน ----------
let GH=null,GHk='';
const ghLoad=()=>{const k=wk();if(k!==GHk){GHk=k;const A=LSg('murim_q3gh',{})||{};GH=A[k]||null}return GH};
H.on('life','q3-ghost',()=>{GHk='';ghLoad();try{S.q3G=[]}catch(e){}});
H.on('year','q3-ghost',()=>{try{const G=S.q3G=S.q3G||[];G.push([S.age|0,pw(),Math.round(+S.money||0)]);if(G.length>360){S.q3G=G.filter((x,i)=>i%2===0||i===G.length-1)}}catch(e){}});
H.on('death','q3-ghost',()=>{try{if(!S||!S.q3G||S.q3G.length<3)return;const k=wk();const A=LSg('murim_q3gh',{})||{};A[k]={n:S.name,a:S.age|0,h:S.q3G,at:Date.now()};const ks=Object.keys(A);if(ks.length>16)ks.sort((x,y)=>A[x].at-A[y].at).slice(0,ks.length-16).forEach(x=>delete A[x]);LSs('murim_q3gh',A)}catch(e){}});
function ghAt(a){const g=ghLoad();if(!g||!g.h||!g.h.length)return null;let best=null;for(const p of g.h){if(p[0]<=a)best=p;else break}return best}
function ghCmp(){try{if(!live())return null;const g=ghLoad();if(!g)return null;const a=S.age|0;if(a<1)return null;
 if(a>g.a)return{over:1,g};const p=ghAt(a);if(!p||p[1]<=0)return null;const now=pw();return{g,p,now,pct:Math.round((now-p[1])/p[1]*100)}}catch(e){return null}}
window._q3gh=function(){const c=ghCmp();if(!c)return'';if(c.over)return`<span class="qPin q3Gh up" data-q3gh="1" title="เงาชาติก่อน">👻 เกินชาติก่อน</span>`;
 const p=c.pct,cl=p>=0?'up':'dn',t=Math.abs(p)>=1000?(p>0?'▲×'+Math.round(1+p/100):'▼'):((p>=0?'▲':'▼')+Math.abs(p)+'%');return`<span class="qPin q3Gh ${cl}" data-q3gh="1" title="เงาชาติก่อน">👻 ${t}</span>`};
D.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-q3gh]');if(!b)return;e.stopPropagation();e.preventDefault();const c=ghCmp();if(!c)return;
 if(c.over)return isl({ic:'👻',h:'เงาชาติก่อน',t:`ชาติก่อน (${E(c.g.n||'')}) จบที่อายุ ${c.g.a} ปี — ชาตินี้อยู่ได้นานกว่าแล้ว`,kind:'gold',ms:4000});
 const m=c.p[2],mn=+S.money||0;isl({ic:'👻',h:`ชาติก่อนตอนอายุ ${c.p[0]} ปี`,t:`⚔️ ${N(c.p[1])} → ตอนนี้ ${N(c.now)} (${c.pct>=0?'▲':'▼'}${Math.abs(c.pct)}%) · 💰 ${N(m)} → ${N(mn)}`,d:`ชาติก่อน: ${E(c.g.n||'')} · จบที่อายุ ${c.g.a} ปี`,kind:c.pct>=0?'ok':'info',ms:5000})},true);
// แจ้งเมื่อแซงชาติก่อนครั้งแรกในชีวิตนี้
H.on('year','q3-ghost-pass',()=>{try{const c=ghCmp();if(!c||c.over)return;if(S.age<8)return;const st=S.q3Gp|0;if(st===0&&c.pct>=0&&c.p[1]>100){S.q3Gp=1;isl({ic:'👻',h:'แซงเงาชาติก่อนแล้ว',t:`อายุ ${S.age} ปี พลังมากกว่าชาติก่อนตอนอายุเท่ากัน`,kind:'gold',ms:3200})}}catch(e){}});

// ---------- 2) 🆕 ทางนี้ยังไม่เคยลอง ----------
const pkOn=()=>LSg('murim_qpkOn',1)!==0;
let TRY=LSg('murim_q3try',{})||{};let tryT=0;
const trySave=()=>{clearTimeout(tryT);tryT=setTimeout(()=>{const ks=Object.keys(TRY);if(ks.length>900)ks.sort((a,b)=>(TRY[a].at||0)-(TRY[b].at||0)).slice(0,ks.length-800).forEach(k=>delete TRY[k]);LSs('murim_q3try',TRY)},400)};
H.on('picked','q3-try',({title,opt})=>{try{const k=norm(title),o=norm(opt&&opt.t);if(!k||!o)return;const r=TRY[k]||(TRY[k]={p:[],at:0});if(!r.p.includes(o)){r.p.push(o);if(r.p.length>12)r.p.shift()}r.at=Date.now();trySave()}catch(e){}});
H.filter('choice','q3-try',a=>{try{if(!pkOn()||!a||!Array.isArray(a.opts)||a.opts.length<2)return a;const r=TRY[norm(a.title)];if(!r||!r.p.length)return a;
 const real=a.opts.map((o,j)=>[o,j]).filter(([o])=>o&&!o.skip&&norm(o.t));const un=real.filter(([o])=>!r.p.includes(norm(o.t)));if(!un.length||un.length===real.length)return a;
 const out=a.opts.slice();un.forEach(([o,j])=>{if(String(o.s||'').includes('ยังไม่เคยลอง'))return;const tag='🆕 ทางนี้ยังไม่เคยลอง';out[j]=Object.assign(Object.create(Object.getPrototypeOf(o)),o,{s:o.s?`${o.s} · ${tag}`:tag})});a.opts=out}catch(e){}return a});

// ---------- 3) 🗓️ แผนโฟกัสตามช่วงอายุ ----------
const FPK='murim_q3fp';
const fpAll=()=>LSg(FPK,{})||{};
const fpGet=()=>{const P=fpAll()[wk()];return P&&P.on&&Array.isArray(P.r)?P.r.slice().sort((a,b)=>a[0]-b[0]):null};
function fpFor(a){const R=fpGet();if(!R)return null;let cur=null,i=-1;R.forEach((r,j)=>{if(r[0]<=a){cur=r;i=j}});return cur?{r:cur,i}:null}
const fOK=k=>{try{return typeof focusOK==='function'?focusOK(k):true}catch(e){return false}};
// ตัวเลือกโฟกัสของโลกนี้ = ปุ่มใน #focus (ทุกโลกวาดผ่าน setFocus('…'))
function focOpts(){const L=[],seen={};D.querySelectorAll('#focus .fc[onclick*="setFocus"]').forEach(b=>{const m=/setFocus\('([^']+)'\)/.exec(b.getAttribute('onclick')||'');if(!m||seen[m[1]])return;seen[m[1]]=1;L.push([m[1],strip(b.textContent).split('+')[0].trim().slice(0,24)])});return L}
// ออโต้: ห่อ autoFocus (ไม่อยู่ในรายการฟังก์ชันกลางที่ห้าม) ชั้นนอกสุด → ตามแผนถ้าโฟกัสนั้นใช้ได้ตอนนี้ (เลือดต่ำกว่า 45% ปล่อยให้พักตามเดิม)
if(typeof autoFocus==='function'){const _af=autoFocus;autoFocus=function(){const r=_af.apply(this,arguments);try{if(S&&S.alive&&!(S.hp<S.maxHp*.45)){const f=fpFor(S.age|0);if(f&&fOK(f.r[1]))S.focus=f.r[1]}}catch(e){}return r}}
// เล่นเอง: เข้าช่วงใหม่ → เปลี่ยนให้ครั้งเดียว
H.on('year','q3-fplan',()=>{try{const f=fpFor(S.age|0);if(!f)return;const key=wk()+'#'+f.i+'@'+f.r[0];if(S.q3Fp===key)return;S.q3Fp=key;if(S.focus===f.r[1]||!fOK(f.r[1]))return;
 setFocus(f.r[1]);isl({ic:'🗓️',h:'แผนโฟกัส',t:`อายุ ${S.age} ปี → เปลี่ยนเป็น ${E(f.r[2]||f.r[1])}`,ms:2600})}catch(e){}});
function fpOpen(){try{if(!live()){toast('เริ่มชีวิตก่อน แล้วค่อยวางแผนโฟกัสของโลกนั้น');return}
 const A=fpAll(),k=wk(),P=A[k]||{on:1,r:[]},O=focOpts();const name=WN[k.split(':')[0]]||'โลกนี้';
 const sel=(i,v)=>`<select onchange="_q3.fpSet(${i},'f',this.value)">${O.map(([fk,l])=>`<option value="${E(fk)}" ${fk===v?'selected':''}>${E(l)}</option>`).join('')}${v&&!O.some(o=>o[0]===v)?`<option value="${E(v)}" selected>${E(v)}</option>`:''}</select>`;
 const rows=(P.r||[]).slice().sort((a,b)=>a[0]-b[0]);
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🗓️ แผนโฟกัสตามช่วงอายุ</h3>
 <p class="tag2">โลก${E(name)} · ถึงอายุที่ตั้งไว้ เกมเปลี่ยนโฟกัสให้เอง — ออโต้ทำตามแผนทุกปี ส่วนตอนเล่นเองเปลี่ยนให้แค่ตอนเข้าช่วงใหม่ แล้วคุณเปลี่ยนเองได้ตามใจ</p>
 <div class="q3FpOn"><b>${P.on?'✅ ใช้แผนนี้อยู่':'⏸️ ปิดแผนไว้'}</b><button class="sysb" onclick="_q3.fpSet(-1,'on',${P.on?0:1})">${P.on?'ปิดแผน':'เปิดแผน'}</button></div>
 ${O.length?'':'<p class="tag2">⚠️ ยังไม่เห็นปุ่มโฟกัสของโลกนี้ ลองปิดหน้านี้แล้วเปิดใหม่หลังผ่านวัยเด็ก</p>'}
 <div class="q3Fp">${rows.length?rows.map((r,i)=>`<div class="q3FpR${fpFor(S.age|0)&&fpFor(S.age|0).r===r?' now':''}"><label>ตั้งแต่อายุ <input type="number" inputmode="numeric" min="0" max="9999" value="${r[0]}" onchange="_q3.fpSet(${i},'a',this.value)"></label>${sel(i,r[1])}<button class="sysb" aria-label="ลบช่วงนี้" onclick="_q3.fpSet(${i},'del')">✕</button></div>`).join(''):'<p class="tag2">ยังไม่มีช่วงอายุ กด ➕ เพื่อเพิ่ม เช่น 16 ปี → ฝึกยุทธ์ · 40 ปี → หาเงิน</p>'}</div>
 <button class="gbtn" style="width:100%;margin-top:8px" ${O.length?'':'disabled'} onclick="_q3.fpSet(-1,'add')">➕ เพิ่มช่วงอายุ</button>`,'q3fp')}catch(e){console.error('q3fp',e)}}
function fpSet(i,f,v){const A=fpAll(),k=wk(),P=A[k]||(A[k]={on:1,r:[]});P.r=(P.r||[]).slice().sort((a,b)=>a[0]-b[0]);
 if(f==='on')P.on=+v?1:0;else if(f==='add'){const O=focOpts();const last=P.r.length?P.r[P.r.length-1][0]:Math.max(6,S.age|0);const used=P.r.map(r=>r[1]);const o=O.find(x=>!used.includes(x[0])&&x[0]!==S.focus)||O.find(x=>!used.includes(x[0]))||O[0];if(o)P.r.push([P.r.length?last+10:last,o[0],o[1]])}
 else if(f==='del')P.r.splice(i,1);else if(f==='a'){const n=Math.max(0,Math.min(9999,parseInt(v,10)||0));if(P.r[i])P.r[i][0]=n}else if(f==='f'){const o=focOpts().find(x=>x[0]===v);if(P.r[i]){P.r[i][1]=v;P.r[i][2]=o?o[1]:v}}
 LSs(FPK,A);try{S.q3Fp=''}catch(e){}fpOpen()}
H.on('menu','q3-fplan',m=>{try{if(!live())return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.q3FpB'))return;const R=fpGet();
 g.insertAdjacentHTML('beforeend',`<button class="opt q3FpB" onclick="closeM();setTimeout(()=>_q3.fpOpen(),120)">🗓️ แผนโฟกัสตามอายุ<small>${R&&R.length?`ใช้อยู่ ${R.length} ช่วง`:'ตั้งให้เกมเปลี่ยนโฟกัสเองตามวัย'}</small></button>`)}catch(e){}});

// ---------- 5) 📈 กราฟชีวิตในหน้า 🌟 ชีวิตนี้ ----------
function grDeco(){try{const m=$i('modal');if(!m||m.dataset.k!=='now'||m.querySelector('.q3Gr')||!live())return;const tb=m.querySelector('.nwTb');const on=tb&&tb.querySelector('button.on');if(!tb||!on||!/สรุป/.test(on.textContent))return;
 if(typeof sparkSVG!=='function'||!S.hist||S.hist.length<2)return;const c=ghCmp();
 const gl=c&&!c.over?`<p class="tag2 q3GrG">👻 ชาติก่อนตอนอายุ ${c.p[0]}: ⚔️ ${N(c.p[1])} · ตอนนี้ ${N(c.now)} <b class="${c.pct>=0?'up':'dn'}">${c.pct>=0?'▲':'▼'}${Math.abs(c.pct)}%</b></p>`:'';
 tb.insertAdjacentHTML('afterend',`<details class="q3Gr" open><summary>📈 กราฟชีวิต</summary>${sparkSVG('q3skP','#ff6b9a','⚔️ พลังรวม',1,'')}${sparkSVG('q3skH','#e0a030','😊 ความสุข',2,'/100')}${gl}</details>`);
 try{bindSpark('q3skP');bindSpark('q3skH')}catch(e){}}catch(e){}}
try{const mm=$i('modal');if(mm)new MutationObserver(()=>{if(mm.dataset.k==='now')grDeco()}).observe(mm,{childList:true})}catch(e){}
// ปุ่มแผนโฟกัสในแผ่น 🥋 ฝึก (มือถือ · late.js openFoc)
try{const mm=$i('modal');if(mm)new MutationObserver(()=>{try{if(mm.dataset.k!=='mfoc'||mm.querySelector('.q3FpM'))return;const b=mm.querySelector('#mFocBody');if(!b)return;const R=fpGet();b.insertAdjacentHTML('afterend',`<button class="gbtn q3FpM" style="width:100%;margin-top:8px" onclick="closeM();setTimeout(()=>_q3.fpOpen(),120)">🗓️ แผนโฟกัสตามอายุ${R&&R.length?` · ใช้อยู่ ${R.length} ช่วง`:''}</button>`)}catch(e){}}).observe(mm,{childList:true})}catch(e){}

window._q3={fpOpen,fpSet,ghCmp,wk};
const css=D.createElement('style');css.textContent=`
#qPinRow .q3Gh{padding:0 6px;border-radius:999px;border:1px solid #ffffff2a;background:#0003;cursor:pointer}
#qPinRow .q3Gh.up{color:#7be08f}#qPinRow .q3Gh.dn{color:#ff9a8a}
#modal[data-k="q3fp"] .q3FpOn{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;margin:8px 0;border-radius:10px;border:1px solid var(--line,#5554)}
#modal[data-k="q3fp"] .q3Fp{display:grid;gap:6px}
#modal[data-k="q3fp"] .q3FpR{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px;border-radius:10px;border:1px solid var(--line,#5554)}
#modal[data-k="q3fp"] .q3FpR.now{border-color:#e0a030;background:#e0a03014}
#modal[data-k="q3fp"] .q3FpR label{display:flex;align-items:center;gap:6px;font-size:13px}
#modal[data-k="q3fp"] .q3FpR input{width:72px;min-height:34px;padding:4px 6px;border-radius:8px;border:1px solid var(--line,#5554);background:#0003;color:inherit;font:inherit}
#modal[data-k="q3fp"] .q3FpR select{flex:1;min-width:120px;min-height:34px;padding:4px 6px;border-radius:8px;border:1px solid var(--line,#5554);background:#0003;color:inherit;font:inherit}
#modal[data-k="now"] .q3Gr{margin:8px 0;padding:6px 10px;border-radius:12px;border:1px solid var(--line,#5554)}
#modal[data-k="now"] .q3Gr summary{cursor:pointer;font-weight:700;padding:4px 0}
#modal[data-k="now"] .q3Gr .up{color:#7be08f}#modal[data-k="now"] .q3Gr .dn{color:#ff9a8a}`;
D.head.appendChild(css);
})()}catch(e){console.error('qol3',e)}
try{wReady('qol3')}catch(e){}
