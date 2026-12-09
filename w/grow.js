// ============================================================
// /w/grow.js 📈 ดึงคนใหม่ + รั้งคนใหม่ (ทุกโลก · BLOCK ทางเข้าใน app.js · ใช้จุดเกาะ H)
//  📉 กลุ่มคนใหม่ (cohort): LS murim_coh {d:วันที่เข้าครั้งแรก(เวลาไทย)|'old', s:{ขั้นที่ส่งแล้ว}, n:จำนวนชีวิตที่เริ่ม}
//     ขั้น v เปิดเว็บ · born เริ่มชีวิตแรก · y5/y16 อายุในชีวิตแรก · d1 จบชีวิตแรก · l2/l5 ชีวิตที่ 2/5 · r1 กลับมาวันถัดไป (1–2 วัน) · r7 กลับมาหลัง 6–13 วัน
//     → api coh (PFADD coh:<วัน>:<ขั้น>) → การ์ด "📉 คนใหม่หลุดตรงไหน" ในหน้าผู้ดูแล › ภาพรวม · เครื่องเก่า (เปิดเว็บมานานแล้ว) ไม่นับ
//  ⚔️ ท้าเพื่อนเกิดดวงเดียวกัน (ยุทธภพ/เซียน + โหมดท้าทาย ยกเว้นวิญญาณยุทธ์):
//     ห่อ doRoll (ไม่ใช่ฟังก์ชันกลาง) ให้ทุกการเกิดใช้เลขดวง roll._sd (mulberry) → จบชีวิตกด "ท้าเพื่อน" → api chnew ได้รหัส 6 ตัว → ลิงก์ /?c=รหัส
//     เพื่อนเปิดลิงก์ → api chget → รับคำท้า → เกิดด้วยเลขดวง+ชื่อเดียวกัน (ห้ามสุ่มใหม่) · S._grC รหัสที่รับ · S._grS ดวงของชีวิตนี้ (ใช้สร้างคำท้า)
//     จบชีวิต → api chres → เทียบผล + อันดับคนรับคำท้า · เจ้าของคำท้าได้ push · LS murim_chmine (คำท้าของฉัน ≤30) · ปุ่มในเมนู ☰
// ============================================================
try{(()=>{if(window._gr)return;window._gr=1;
const $$=id=>document.getElementById(id);
const E=s=>{try{return esc(String(s==null?'':s))}catch(e){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}};
const LSg=(k,d)=>{try{const v=LS.get(k,d);return v==null?d:v}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const tst=t=>{try{toast(t)}catch(e){}};
const OK=()=>typeof onlineOK!=='undefined'&&onlineOK;
const TD=t=>new Date((t||Date.now())+7*36e5).toISOString().slice(0,10);
const kf=v=>{try{return typeof kmb==='function'?kmb(v):Number(v).toLocaleString()}catch(e){return v}};

// ---------------------------------------------------------------- 📉 cohort
let C=LSg('murim_coh',null);
if(!C||typeof C!=='object'){let f=+LSg('murim_firstv',0)||0;let fresh=false;
 try{const st=LSg('murim_stats',{})||{},gl=LSg('murim_gl',{})||{};fresh=!(st.lives>0)&&!((gl.s||{}).lives>0)&&!(LSg('murim_graves',[])||[]).length}catch(e){}
 if(!f&&fresh)f=Date.now();C=(f&&Date.now()-f<6*36e5&&fresh)?{d:TD(f),s:{},n:0}:{d:'old'};LSs('murim_coh',C)}
const live=()=>C&&C.d!=='old'&&(Date.parse(TD())-Date.parse(C.d))/864e5<=20;
// ส่งแบบรวบ (ประหยัดโควตา): ขั้นที่เกิดใกล้กันรวมเป็นคำขอเดียว · ปิดแท็บ/สลับแอป = ส่งทันทีด้วย keepalive · ค้างส่งเก็บใน C.q ส่งรอบหน้า
const REV='nu1'; // ป้ายรุ่นของหน้าแรก/ชีวิตแรก (เปลี่ยนเมื่อแก้ระบบดึงคนใหม่ → การ์ดผู้ดูแลแยกวันที่ใช้รุ่นไหน)
let fT=0;
function flush(ka){clearTimeout(fT);fT=0;if(!live())return;const q=(C.q||[]).slice(0,10);if(!q.length)return;if(!OK()&&!ka){fT=setTimeout(flush,8000);return}
 C.q=(C.q||[]).filter(x=>!q.includes(x));LSs('murim_coh',C);const body={d:C.d,s:q};if(q.includes('v'))body.r=REV;
 const back=()=>{C.q=[...new Set([...(C.q||[]),...q])];LSs('murim_coh',C)};
 if(ka){try{let tk='';try{tk=String(LS.get('murim_ctok','')||'')}catch(x){}fetch(API+'?a=coh',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json','x-tk':tk},body:JSON.stringify(Object.assign({id:pid},body))}).catch(back)}catch(e){back()}return}
 api('coh',body).catch(back)}
function step(k){if(!live()||C.s[k])return;C.s[k]=1;C.q=[...(C.q||[]),k];LSs('murim_coh',C);if(!fT)fT=setTimeout(flush,15000)}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&(C.q||[]).length)flush(1)});addEventListener('pagehide',()=>{if((C.q||[]).length)flush(1)});
setTimeout(()=>{if((C.q||[]).length&&!fT)fT=setTimeout(flush,4000)},3000);
window._grStep=step;
setTimeout(()=>{step('v');if(!live())return;const dd=(Date.parse(TD())-Date.parse(C.d))/864e5;if(dd>=1&&dd<=2)step('r1');if(dd>=6&&dd<=13)step('r7')},2500);
// ขั้นย่อยหน้าแรก (คนใหม่หลุดก่อนเกิด 41%): ui = แตะอะไรก็ได้ครั้งแรก · go = กดปุ่มเกิด/สร้างตัวละคร · c1 = ตอบตัวเลือกแรกในชีวิตแรก
addEventListener('pointerdown',e=>{try{if(!live()||(C.n|0)>0)return;step('ui');const t=e.target&&e.target.closest&&e.target.closest('.uxBorn,#nuGo,#tGo,#startBtn,[onclick*="goBirth"],[onclick*="goCreate"],[onclick*="beastChooser"],[onclick*="goDaily"],[onclick*="QuickStart"],[onclick*="wpBorn"]');if(t)step('go')}catch(x){}},{capture:true,passive:true});
H.on('picked','gr-coh',()=>{if(live()&&(C.n|0)===1)step('c1')});
H.on('life','gr-coh',()=>{if(!live())return;C.n=(C.n|0)+1;LSs('murim_coh',C);if(C.n===1)step('born');if(C.n===2)step('l2');if(C.n>=5)step('l5')});
H.on('year','gr-coh',S=>{if(!live()||(C.n|0)>1)return;const a=S.age|0;if(a>=5)step('y5');if(a>=16)step('y16')});
H.on('death','gr-coh',()=>{if(live()&&(C.n|0)<=1)step('d1')});

// ---------------------------------------------------------------- ⚔️ เลขดวงของทุกการเกิด (ยุทธภพ/เซียน)
const mb=a=>function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
try{const _dr=window.doRoll;if(typeof _dr==='function'&&!_dr._gr){const w=function(first){
  if(typeof CFG!=='undefined'&&CFG.daily)return _dr.apply(this,arguments);
  let pv=null;try{pv=roll}catch(e){}
  const forced=window._chSeed!=null,sd=forced?(+window._chSeed>>>0):((Math.random()*4294967296)>>>0);window._chSeed=null;
  const o=Math.random;Math.random=mb(sd);let r;try{r=_dr.apply(this,arguments)}finally{Math.random=o}
  try{if(roll&&roll!==pv){roll._sd=sd;roll._x=!!CFG.xian}}catch(e){}return r};
 w._gr=1;window.doRoll=w}}catch(e){console.error('gr roll',e)}

let CHK=null;try{CHK=CH_KEYS}catch(e){}
const classic=()=>{try{if(S.mw||S.beastMode||S.ch==='soul'||S.ch==='regress')return false;const k=CHK&&CHK[CFG.chm|0];return k!=='soul'}catch(e){return false}};
H.on('life','gr-ch',()=>{try{S._grC=null;S._grS=null;let R=null;try{R=roll}catch(e){}
 const A=window._grAcc;window._grAcc=null;
 if(!R||R._sd==null||!classic())return;
 if(A&&A.sd===R._sd){S._grC=A.c;S._grN=A.n;return}
 S._grS={sd:R._sd,x:R._x?1:0,chm:CFG.chm|0}}catch(e){}});

// ---------------------------------------------------------------- หน้าตอนจบ
function me(){let sc=0,ep='';try{sc=typeof lifeScore==='function'?+lifeScore()||0:0}catch(e){}try{ep=typeof epithet==='function'?String(epithet()||'').replace(/<[^>]+>/g,''):''}catch(e){}
 return{n:String(S.name||'นิรนาม').slice(0,24),a:S.age|0,ep:ep.slice(0,30),sc:Math.round(sc),fm:Math.round(+S.fame||0),c:String(S.deathCause||'').replace(/<[^>]+>/g,'').slice(0,60)}}
H.on('death','gr-end',()=>{if(!S||S.alive)return;const R=me(),code=S._grC,sv=S._grS;if(!code&&!sv)return;let k=0;
 const iv=setInterval(()=>{if(panel(R,code,sv)||++k>60)clearInterval(iv)},1500)});
function host(){const e=$$('end');if(!e||!e.classList.contains('on')||!e.children.length)return null;return e}
function put(e,d){const a=e.querySelector('.nxEnd');if(a)a.after(d);else{const h=e.querySelector('h1,h2,.endH,.ehead');if(h&&h.parentNode===e)h.after(d);else e.prepend(d)}}
function panel(R,code,sv){try{const e=host();if(!e||!OK())return false;if(e.querySelector('.grEnd'))return true;const d=document.createElement('div');d.className='grEnd';
 if(code){d.innerHTML=`<b>⚔️ กำลังส่งผลคำท้าของ ${E(S._grN||'เพื่อน')}…</b>`;put(e,d);
  if(!OK()){d.innerHTML='<b>⚔️ ส่งผลคำท้าไม่ได้ (ออฟไลน์)</b>';return true}
  api('chres',Object.assign({},R,{k:code})).then(j=>{if(!j||!j.ok&&!j.dup&&!j.ch){d.innerHTML='<b>⚔️ ส่งผลคำท้าไม่สำเร็จ</b>';return}if(j.ch)d.innerHTML=cmp(j,R,code);else api('chget',{c:code}).then(j2=>{if(j2&&j2.ok)d.innerHTML=cmp(j2,R,code)})}).catch(()=>{d.innerHTML='<b>⚔️ ส่งผลคำท้าไม่สำเร็จ</b>'});return true}
 d.innerHTML=`<div class="grRow"><div><b>⚔️ ท้าเพื่อนเกิดดวงเดียวกัน</b><small>ส่งลิงก์ให้เพื่อนเกิดเป็น ${E(R.n)} แบบเดียวกับคุณเป๊ะ แล้วดูว่าใครไปได้ไกลกว่า</small></div><button class="pbtn" id="grMk">🔗 สร้างคำท้า</button></div>`;put(e,d);
 $$('grMk').onclick=async()=>{const b=$$('grMk');b.disabled=true;b.textContent='กำลังสร้าง…';
  try{const j=await api('chnew',Object.assign({},R,sv));if(!j||!j.ok){b.disabled=false;b.textContent='🔗 ลองอีกครั้ง';tst(j&&j.rate?'รอสักครู่แล้วลองใหม่':'สร้างคำท้าไม่สำเร็จ');return}
   const M=LSg('murim_chmine',[]);M.unshift({c:j.c,n:R.n,a:R.a,t:Date.now()});LSs('murim_chmine',M.slice(0,30));
   d.innerHTML=shareBox(j.c,R)}catch(x){b.disabled=false;b.textContent='🔗 ลองอีกครั้ง'}};return true}catch(x){console.error('gr end',x);return true}}
const link=c=>location.origin.replace(/\/$/,'')+'/?c='+c;
const msg=(R)=>`⚔️ ฉันเกิดเป็น «${R.n}» ใน 1 ใน นวนิยาย แล้วไปได้ถึงอายุ ${R.a} ปี${R.ep?` ได้ฉายา「${R.ep}」`:''}\nลองเกิดดวงเดียวกับฉันเป๊ะ แล้วดูว่าจะไปได้ไกลกว่าไหม 👇`;
function shareBox(c,R){return`<div class="grSh"><b>⚔️ คำท้าพร้อมแล้ว</b><small>ส่งลิงก์นี้ให้เพื่อน ใครเปิดก็เกิดเป็น ${E(R.n)} แบบเดียวกับคุณ · ถ้าเปิดแจ้งเตือนไว้ จะเด้งบอกเมื่อมีคนรับคำท้า</small>
 <input readonly value="${E(link(c))}" onclick="this.select()"><div class="grB"><button class="pbtn" onclick="grShare('${c}')">📤 ส่งให้เพื่อน</button><button class="gbtn" onclick="grCopy('${c}')">📋 คัดลอก</button></div></div>`}
window.grShare=async function(c){const M=LSg('murim_chmine',[]),it=M.find(x=>x.c===c)||{n:S&&S.name||'',a:S&&S.age||0},t=msg(it);
 try{if(navigator.share){await navigator.share({title:'1 ใน นวนิยาย · คำท้า',text:t,url:link(c)});return}}catch(e){if(e&&e.name==='AbortError')return}grCopy(c)};
window.grCopy=async function(c){const M=LSg('murim_chmine',[]),it=M.find(x=>x.c===c)||{n:'',a:0};const t=msg(it)+'\n'+link(c);
 try{await navigator.clipboard.writeText(t);tst('📋 คัดลอกคำท้าแล้ว ส่งให้เพื่อนได้เลย')}catch(e){tst('กดค้างที่ลิงก์เพื่อคัดลอก')}};
function rows(L,mine){return L.slice(0,8).map((x,i)=>`<div class="grR${mine&&x.n===mine.n&&x.a===mine.a?' me':''}"><span>${['🥇','🥈','🥉'][i]||(i+1)}</span><b>${E(x.n)}</b><em>อายุ ${x.a}${x.ep?` ·「${E(x.ep)}」`:''}</em><i>${kf(x.sc)}</i></div>`).join('')}
function cmp(j,R,code){const ch=j.ch||{},win=R.sc>(ch.sc|0),L=(j.res||[]).slice(),rk=L.findIndex(x=>x.n===R.n&&x.a===R.a)+1;
 return`<div class="grCmp"><b>⚔️ ผลคำท้าของ ${E(ch.n)}</b><div class="grVs"><div><small>ต้นฉบับ</small><b>อายุ ${ch.a|0}</b><i>${kf(ch.sc|0)} แต้ม</i>${ch.ep?`<em>「${E(ch.ep)}」</em>`:''}</div><span>VS</span><div class="${win?'w':''}"><small>คุณ</small><b>อายุ ${R.a}</b><i>${kf(R.sc)} แต้ม</i>${R.ep?`<em>「${E(R.ep)}」</em>`:''}</div></div>
 <p class="grVd">${win?'🏆 คุณไปได้ไกลกว่าต้นฉบับ!':'💀 ต้นฉบับยังเหนือกว่า ลองอีกชีวิตไหม'}${rk?` · อันดับ ${rk}/${j.cnt||L.length} ของคนที่รับคำท้านี้`:''}</p>
 ${L.length?`<div class="grL">${rows(L,R)}</div>`:''}<div class="grB"><button class="gbtn" onclick="grShare('${code}')">📤 ส่งคำท้านี้ต่อ</button></div></div>`}

// ---------------------------------------------------------------- เปิดลิงก์ ?c=
async function view(code,auto){if(!OK()){if(auto){setTimeout(()=>view(code,auto),3000)}else tst('ต้องออนไลน์ก่อน');return}
 let j=null;try{j=await api('chget',{c:code})}catch(e){}
 if(!j||!j.ok){if(!auto)tst('ไม่พบคำท้านี้ (อาจหมดอายุ 60 วันแล้ว)');else modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>⚔️ ไม่พบคำท้า</h3><p class="tag2">ลิงก์นี้อาจหมดอายุแล้ว (เก็บไว้ 60 วัน)</p>`,'grch');return}
 const ch=j.ch,W=ch.x?'☁️ โลกเซียน':'🗡️ ยุทธภพ',L=j.res||[];window._grLast={c:code,ch};
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>⚔️ ${ch.mine?'คำท้าของคุณ':'คำท้าจากเพื่อน'}</h3>
 <div class="grCard"><small>${W}${ch.chm?' · โหมดท้าทาย':''}</small><b>${E(ch.n)}</b>${ch.ep?`<em>「${E(ch.ep)}」</em>`:''}<p>ไปได้ถึงอายุ <b>${ch.a|0}</b> ปี · ${kf(ch.sc|0)} แต้ม${ch.c?`<br><small>${E(ch.c)}</small>`:''}</p></div>
 <p class="tag2">${ch.mine?'ส่งลิงก์ให้เพื่อนอีกได้ ทุกคนที่เปิดจะเกิดเป็นคนนี้':`รับคำท้าแล้วคุณจะเกิดเป็น <b>${E(ch.n)}</b> ด้วยดวงชะตาเดียวกันเป๊ะ (สุ่มใหม่ไม่ได้) จากนั้นทางเลือกเป็นของคุณ`}</p>
 ${L.length?`<h4 style="margin:10px 0 6px">🏆 คนที่รับคำท้าแล้ว ${j.cnt||L.length} คน</h4><div class="grL">${rows(L)}</div>`:`<p class="tag2" style="text-align:center">ยังไม่มีใครรับคำท้านี้${ch.mine?'':' · คุณจะเป็นคนแรก'}</p>`}
 <div class="grB">${ch.mine?`<button class="pbtn" onclick="grShare('${code}')">📤 ส่งให้เพื่อน</button>`:`<button class="pbtn" onclick="grStart()">⚔️ รับคำท้า เกิดเลย</button>`}<button class="gbtn" onclick="closeM()">ไว้ก่อน</button></div>`,'grch')}
window.grView=view;
window.grStart=function(){const G=window._grLast;if(!G)return;const ch=G.ch;try{closeM()}catch(e){}
 try{if(S&&S.alive&&!confirmAsk())return}catch(e){}
 try{CFG.daily=null}catch(e){}try{setWorld(!!ch.x)}catch(e){}try{CFG.chm=ch.chm|0}catch(e){}
 try{rerolls=0;$$('rr').textContent=0}catch(e){}
 window._chSeed=ch.sd;window._grAcc={c:G.c,n:ch.n,sd:ch.sd>>>0};
 try{show('birth');doRoll(true);if(roll){roll.name=ch.n;$$('nameOut').textContent=ch.n}}catch(e){console.error('gr start',e)}
 tst(`⚔️ คุณเกิดเป็น ${ch.n} ดวงเดียวกับต้นฉบับ`)};
function confirmAsk(){return true}
try{const q=new URLSearchParams(location.search),c=(q.get('c')||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);
 if(c.length===6){try{q.delete('c');history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash)}catch(e){}
  LSs('murim_chpend',c);setTimeout(()=>view(c,1),3500)}else{const p=LSg('murim_chpend','');if(p)LSs('murim_chpend','')}}catch(e){}

// ---------------------------------------------------------------- คำท้าของฉัน
window.grMine=function(){const M=LSg('murim_chmine',[]);
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>⚔️ คำท้าของฉัน</h3><p class="tag2">จบชีวิตในยุทธภพหรือโลกเซียนแล้วกด "สร้างคำท้า" เพื่อให้เพื่อนเกิดดวงเดียวกับคุณ · เก็บไว้ 60 วัน</p>
 ${M.length?M.map(x=>`<button class="opt" onclick="grView('${x.c}')">⚔️ ${E(x.n)}<small>อายุ ${x.a|0} ปี · สร้างเมื่อ ${new Date(x.t).toLocaleDateString('th-TH',{day:'numeric',month:'short'})}</small></button>`).join(''):'<p class="tag2" style="text-align:center;padding:16px 0">ยังไม่มีคำท้า</p>'}`,'grmine')};
H.on('menu','gr-mine',m=>{try{const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('.grMB'))return;const n=LSg('murim_chmine',[]).length;
 g.insertAdjacentHTML('beforeend',`<button class="opt grMB" onclick="closeM();grMine()">⚔️ คำท้าของฉัน<small>${n?n+' คำท้า':'ท้าเพื่อนเกิดดวงเดียวกัน'}</small></button>`)}catch(e){}});

// ---------------------------------------------------------------- CSS
const st=document.createElement('style');st.textContent=`
#end .grEnd{margin:10px 0;padding:12px;border-radius:14px;background:linear-gradient(135deg,#2a1420,#14101f);border:1px solid #ff7a5a55;text-align:left}
#end .grEnd .grRow{display:flex;gap:10px;align-items:center}#end .grEnd .grRow>div{flex:1;display:flex;flex-direction:column;gap:3px}
#end .grEnd small{opacity:.75;font-size:11.5px;line-height:1.45}
#end .grEnd .pbtn,#end .grEnd .gbtn{width:auto;margin:0;padding:9px 14px;flex:0 0 auto}
#end .grEnd .grSh{display:flex;flex-direction:column;gap:6px}#end .grEnd input{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid #ffffff2a;background:#0006;color:inherit;font-size:13px}
#end .grEnd .grB,#modal[data-k="grch"] .grB{display:flex;gap:8px;margin-top:8px}#end .grEnd .grB button,#modal[data-k="grch"] .grB button{flex:1}
#end .grEnd .grVs{display:flex;align-items:stretch;gap:8px;margin:8px 0}#end .grEnd .grVs>div{flex:1;display:flex;flex-direction:column;align-items:center;padding:8px;border-radius:12px;background:#ffffff0a;text-align:center}
#end .grEnd .grVs>div.w{background:#ffd56a1f;box-shadow:0 0 0 1px #ffd56a88 inset}#end .grEnd .grVs>span{align-self:center;font-weight:700;opacity:.6}
#end .grEnd .grVs b{font-size:17px}#end .grEnd .grVs i{font-style:normal;font-size:11px;opacity:.75}#end .grEnd .grVs em{font-style:normal;font-size:10.5px;opacity:.7}
#end .grEnd .grVd{margin:4px 0 6px;font-size:13px}
#end .grEnd .grL,#modal[data-k="grch"] .grL{display:flex;flex-direction:column;gap:4px}
#end .grEnd .grR,#modal[data-k="grch"] .grR{display:flex;align-items:center;gap:6px;padding:5px 8px;border-radius:9px;background:#ffffff08;font-size:12.5px}
#end .grEnd .grR.me{background:#ffd56a22}
#end .grEnd .grR b,#modal[data-k="grch"] .grR b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:38%}
#end .grEnd .grR em,#modal[data-k="grch"] .grR em{flex:1;font-style:normal;opacity:.7;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#end .grEnd .grR i,#modal[data-k="grch"] .grR i{font-style:normal;font-size:11px;color:#ffd56a}
#modal[data-k="grch"] .grCard{display:flex;flex-direction:column;align-items:center;gap:2px;padding:14px;border-radius:14px;background:linear-gradient(135deg,#2a1420,#14101f);border:1px solid #ff7a5a66;text-align:center;margin:6px 0 8px}
#modal[data-k="grch"] .grCard b{font-size:22px}#modal[data-k="grch"] .grCard em{font-style:normal;opacity:.8}#modal[data-k="grch"] .grCard p{margin:6px 0 0}
`;document.head.appendChild(st);
window._grx={C:()=>C,step,view,me};
})()}catch(e){console.error('grow',e)}
try{wReady('grow')}catch(e){}
