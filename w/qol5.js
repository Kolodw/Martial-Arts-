// ============================================================
// /w/qol5.js 🧰 ความสะดวกรอบ 5 (BLOCK 394 · H ล้วน + ตะขอเล็กใน mg2 play)
//  ทุกโลก
//   ✋ แตะผิด ยกเลิกได้ 2 วิ: ห่อ f ของตัวเลือก (filter choice p:100) → ผลยังไม่เกิดจนพ้น 2 วิ (กันย้อนสุ่มใหม่)
//      มินิเกม/ต่อสู้/noFate/ออโต้ ทำงานทันที · หน้าต่างใหม่เปิดระหว่างรอ = ยืนยันทันที · สวิตช์ q5u
//   📊 ชิปผลลัพธ์หลังเลือก (❤️ 💰 ⭐ ☯️ 🧠 💗 ⚔️) อยู่ในแถบเดียวกับปุ่มย้อน · สวิตช์ q5rc
//   🔁 เรื่องซ้ำ: เจอเรื่องเดิมครั้งที่ 3 ในชีวิตนี้ หรือปีนั้นมีเรื่องเกิน 3 เรื่องและเรื่องนี้เคยตัดสินมาแล้ว
//      → เลือกแบบครั้งก่อนให้เลย แล้วลงบันทึก 🫧 (ไม่แตะเรื่องที่ยังไม่เคยเจอ · ไม่แตะตัวเลือกมินิเกม/noFate) · สวิตช์ q5au
//   🎮 มินิเกมที่ชนะมาแล้ว 3 ครั้ง: ปุ่มข้ามใช้คะแนนเฉลี่ย ×0.9 (window._mgSkip/_mgSkipL/_mgDone ใน play ของ app.js)
//   🔠 ขนาดตัวหนังสือหน้าต่างเหตุการณ์ 3 ระดับ (ปุ่มในเมนู ☰ · LS murim_q5fs)
//   📱 ข้อความเหตุการณ์ยาว เลื่อนในกรอบ ปุ่มตัวเลือกอยู่ในระยะนิ้วเสมอ · 🏝️ เกาะแจ้งเตือนหลบตอนกำลังเลือก
//  แยกโลก (แถบชิป #q5W ใต้แถบบน · แสดงเฉพาะที่มีข้อมูล)
//   👁️ คนตามล่า (S.hunts) + ปีที่อาจมา · 📕 บัญชีแค้น · 😈 ใจมาร / 🧪 พิษยา (เตือนก่อนถึงขีด 1 ครั้ง/ชีวิต)
//   ☀️🌙✨ สามราชวัง + ⛩️ ผู้ศรัทธา (แดนเทพ) · 🌠 ทะลุฟ้า: ปุ่มที่กดบ่อยขึ้นหน้าแถว · 🌉 หมอก: ตารางเบาะแสในหน้าคดี
// ============================================================
(function(){try{
if(window._q5)return;
const D=document,$i=id=>D.getElementById(id);
const LSg=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const off=k=>{try{return window._sxOff?!!window._sxOff(k):false}catch(e){return false}};
const isAuto=()=>{try{return typeof auto!=='undefined'&&!!auto}catch(e){return false}};
const strip=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const nt=t=>strip(t).replace(/[0-9๐-๙,]+/g,'#').slice(0,80);
const E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const alive=()=>{try{return !!(S&&S.alive)}catch(e){return false}};

// ---------- CSS ----------
const st=D.createElement('style');st.id='q5Css';st.textContent=`
#q5Bar{position:fixed;left:0;right:0;margin:0 auto;width:max-content;bottom:calc(96px + env(safe-area-inset-bottom));transform:translateY(8px);z-index:2147480000;display:flex;align-items:center;gap:8px;max-width:calc(100vw - 24px);padding:6px 6px 6px 12px;border-radius:14px;background:rgba(20,17,13,.94);border:1px solid rgba(255,255,255,.14);color:#f1e6d1;font-size:13px;box-shadow:0 6px 18px #0008;opacity:0;pointer-events:none;transition:opacity var(--tx-s,120ms),transform var(--tx-m,200ms) var(--tx-ez,ease)}
#q5Bar.on{opacity:1;transform:none;pointer-events:auto}
#q5Bar .q5D{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
#q5Bar button{flex-shrink:0;min-height:36px;padding:0 12px;border-radius:10px;border:1px solid #e0ad52;background:rgba(224,173,82,.14);color:#f3c878;font:inherit;cursor:pointer}
#q5Bar .q5T{flex-shrink:0;width:18px;font-size:11px;opacity:.6;text-align:center}
#q5W{display:flex;flex-wrap:wrap;gap:4px;margin:4px 8px 0;font-size:11px;line-height:1}
#q5W:empty{display:none}

#q5W span{padding:4px 7px;border-radius:999px;border:1px solid var(--line,rgba(255,255,255,.14));white-space:nowrap}
#q5W span.g{cursor:pointer;border-color:#8fb4ff;color:#cfe0ff}#q5W span.w{border-color:#e0ad52;color:#f3c878}#q5W span.d{border-color:#e0503c;color:#ff9a8a}
#modal .q5Fg{margin:8px 0 2px;padding:7px 9px;border-radius:10px;border:1px dashed var(--line,rgba(255,255,255,.2));font-size:12px;line-height:1.5}
body.q5f1 #modal[data-k="choice"]{font-size:110%}body.q5f1 #modal[data-k="choice"] .opt{font-size:105%}
body.q5f2 #modal[data-k="choice"]{font-size:122%}body.q5f2 #modal[data-k="choice"] .opt{font-size:112%}
@media (max-width:640px){#modal[data-k="choice"] .q5Tx{max-height:34vh;overflow-y:auto;overscroll-behavior:contain}}
body.q5ch #isl{visibility:hidden!important}
@media (prefers-reduced-motion:reduce){#q5Bar{transition:none}}`;D.head.appendChild(st);

// ---------- 🔠 ขนาดตัวหนังสือ ----------
const FSN=['ปกติ','ใหญ่','ใหญ่มาก'];
function fsApply(){const v=+LSg('murim_q5fs',0)||0;['q5f1','q5f2'].forEach((c,i)=>{const on=v===i+1;if(D.body.classList.contains(c)!==on)D.body.classList.toggle(c,on)})}
fsApply();
H.on('menu','qol5',m=>{try{const g=m.querySelector('.mgrid');if(!g||g.querySelector('.q5FsB'))return;const b=D.createElement('button');b.type='button';b.className='opt q5FsB';const lab=()=>`🔠 ตัวหนังสือเหตุการณ์: ${FSN[+LSg('murim_q5fs',0)||0]}`;b.innerHTML=lab();b.onclick=e=>{e.stopPropagation();LSs('murim_q5fs',((+LSg('murim_q5fs',0)||0)+1)%3);fsApply();b.innerHTML=lab()};g.appendChild(b)}catch(e){}});

// ---------- 🏝️ เกาะหลบตอนกำลังเลือก + กรอบข้อความเลื่อนได้ ----------
const mask=$i('mask'),modalEl=$i('modal');
function chSync(){const on=!!(mask&&mask.classList.contains('on')&&modalEl&&modalEl.dataset.k==='choice');try{if(mask&&mask.classList.contains('on')&&pend)q5choiceRunCommit()}catch(e){}if(D.body.classList.contains('q5ch')!==on)D.body.classList.toggle('q5ch',on);
 if(on){const p=modalEl.querySelector(':scope > p');if(p&&!p.classList.contains('q5Tx')&&p.scrollHeight>0)p.classList.add('q5Tx')}}
if(mask){new MutationObserver(chSync).observe(mask,{attributes:true,attributeFilter:['class']})}
if(modalEl){new MutationObserver(()=>{if(mask&&mask.classList.contains('on'))chSync()}).observe(modalEl,{attributes:true,attributeFilter:['data-k']})}

// ---------- ⏳ ยกเลิกก่อนมีผล 2 วิ + 📊 ชิปผลลัพธ์ ----------
// เดิมเป็น "ย้อนหลังเห็นผล" → ผู้เล่นย้อนสุ่มใหม่จนได้ผลดีได้ (เซฟสกัม) · ตอนนี้ผลยังไม่เกิดจนกว่าจะพ้น 2 วิ
// ยกเลิก = ตัวเลือกยังไม่เคยทำงาน ไม่มีผลอะไรให้เห็นก่อน → ใช้แก้แตะพลาดได้อย่างเดียว
const bar=D.createElement('div');bar.id='q5Bar';bar.setAttribute('role','status');bar.innerHTML='<span class="q5D"></span><span class="q5T"></span>';D.body.appendChild(bar);
let barT=0,barIv=0,pend=null,pendRaw=null;const WAIT=2;
const KS=[['hp','❤️',1],['money','💰',1],['fame','⭐',1],['karma','☯️',1],['int','🧠',1],['cha','💗',1]];
function stat0(){const o={};KS.forEach(([k])=>o[k]=+S[k]||0);o.power=+S.power||0;return o}
function delta(a){if(!a)return'';const b=stat0(),out=[];for(const [k,ic,min] of KS){const d=Math.round(b[k]-a[k]);if(Math.abs(d)>=min)out.push(`${ic} ${d>0?'+':'−'}${typeof fmtM==='function'&&k==='money'?fmtM(Math.abs(d)):Math.abs(d)}`)}
 if(a.power>0){const p=(b.power-a.power)/a.power*100;if(Math.abs(p)>=.5)out.push(`⚔️ ${p>0?'+':'−'}${Math.abs(p).toFixed(p>=10||p<=-10?0:1)}%`)}return out.slice(0,4).join(' · ')}
function hideBar(){clearTimeout(barT);clearInterval(barIv);bar.classList.remove('on');const b=bar.querySelector('button');if(b)b.remove()}
function showChip(txt){hideBar();if(!txt)return;bar.querySelector('.q5D').textContent=txt;bar.querySelector('.q5T').textContent='';bar.classList.add('on');barT=setTimeout(hideBar,1800)}
function chipAfter(before){setTimeout(()=>{try{if(alive()&&!off('q5rc')&&!(mask&&mask.classList.contains('on')))showChip(delta(before))}catch(e){}},500)}
// ⚠️ ชื่อฟังก์ชันมีคำว่า choiceRun โดยตั้งใจ: w/beat.js ดู stack หา /choiceRun/ เพื่อรู้ว่าเป็น "ตอนต่อจากการเลือก" (ขึ้นทันที ไม่โดนชะตาเลือกแทน)
function q5choiceRunCommit(){const p=pend;if(!p)return;pend=null;hideBar();if(!alive())return;const before=stat0();try{p.of.apply(p.self,p.args)}catch(e){console.error('q5 commit',e)}try{render();checkDeath()}catch(e){}chipAfter(before)}
function cancel(){const p=pend;if(!p)return;pend=null;hideBar();if(!alive()||!p.raw)return;q5choiceRunReshow(p.raw)}
function q5choiceRunReshow(r){try{choice(r.title,r.text,r.opts)}catch(e){}}
function showPend(label){hideBar();const d=bar.querySelector('.q5D'),t=bar.querySelector('.q5T');d.textContent=`⏳ เลือก「${label}」`;const b=D.createElement('button');b.type='button';b.textContent='✋ ยกเลิก';b.onclick=cancel;bar.insertBefore(b,t);
 let n=WAIT;t.textContent=n;barIv=setInterval(()=>{n--;t.textContent=n>0?n:'';if(n<=0)clearInterval(barIv)},1000);bar.classList.add('on');barT=setTimeout(q5choiceRunCommit,WAIT*1000)}
// ตัวเลือกที่เปิดมินิเกม/ต่อสู้/หน้าต่างต่อ หรือห้ามชะตาเลือก → ทำงานทันที (รอแล้วเสียจังหวะ และไม่ใช่ผลสุ่มที่ซ่อนอยู่)
// เรื่องหลายด่าน (หน้าต่างนี้เป็นตอนต่อ 🔗 ตาม w/beat.js) → ทำงานทันที ไม่รอ 2 วิทุกด่าน (เดิมด่านสอบเข้าสำนัก 3 ด่าน เว้นด่านละ 2 วิ)
const inChain=r=>{try{return !!(window._beat&&_beat.lastK==='cont')||/ด่านที่\s*\d|ตอนที่\s*\d|^📝/.test(strip(r&&r.title))}catch(e){return false}};
const NOW=o=>o.noFate||/มินิเกม|ต่อสู้|ประลอง|ดวล/.test(strip(o.s)+strip(o.t));
H.filter('choice','qol5raw',a=>{try{pendRaw={title:a.title,text:a.text,opts:(a.opts||[]).map(o=>o&&o._q5o||o)}}catch(e){pendRaw=null}return a},{p:-99});
H.filter('choice','qol5wrap',a=>{const raw=pendRaw;pendRaw=null;if(!a||!Array.isArray(a.opts)||isAuto())return a;
 a.opts=a.opts.map(o=>{if(!o||typeof o.f!=='function'||o._q5w)return o;const of=o.f,src=o._q5o||o;
  return Object.assign({},o,{_q5w:1,_q5o:src,f:function(){
   if(pend)q5choiceRunCommit();
   if(!alive()||off('q5u')||!raw||NOW(o)||isAuto()||inChain(raw)){const before=alive()?stat0():null;const r=of.apply(this,arguments);if(before)chipAfter(before);return r}
   pend={of,self:this,args:arguments,raw};showPend(strip(o.t).slice(0,28))}})});return a},{p:100});
// ---------- 🔁 เรื่องซ้ำ / ปีที่เรื่องเยอะ ----------
const HK='murim_q5h';let HI=LSg(HK,{})||{};
function hSave(){try{const ks=Object.keys(HI);if(ks.length>900){ks.sort((a,b)=>(HI[a].t|0)-(HI[b].t|0)).slice(0,ks.length-700).forEach(k=>delete HI[k])}LSs(HK,HI)}catch(e){}}
H.on('picked','qol5',({title,opt})=>{try{if(!opt||!alive())return;const k=nt(title);if(!k)return;const h=HI[k]=HI[k]||{n:0};h.n=(h.n|0)+1;h.p=strip(opt.t);h.t=Date.now();hSave();S.q5r=S.q5r||{};S.q5r[k]=(S.q5r[k]|0)+1}catch(e){}});
// ⚠️ ไม่เลือกแทนในเรื่องที่ผู้เล่นกดเรียกเอง (เช่น ปุ่ม ⚡ ทัณฑ์สวรรค์) และเรื่องสำคัญ (คำสำคัญเดียวกับ w/beat.js: ทัณฑ์ ทะลวง พิธี …)
// เดิม: ครั้งที่ 3 ของทัณฑ์สวรรค์ถูกเลือกแทน แต่ตัวกันเลือกแทน (_chAllow) บล็อกไว้ → บันทึกบอกว่าเลือกให้แล้ว แต่ไม่มีอะไรเกิดขึ้น (ผู้เล่นแจ้ง)
const userNow=()=>{try{const e=window.event;return !!(e&&e.isTrusted)}catch(x){return false}};
const impT=t=>{try{return !!(window._beat&&_beat.IMP&&_beat.IMP.test(t))||/ทัณฑ์|ทะลวง|เหาะ|ข้ามโลก|ขึ้นสู่/.test(t)}catch(x){return false}};
H.filter('choice','qol5rep',a=>{try{if(!a||!alive()||isAuto()||off('q5au')||!Array.isArray(a.opts)||a.opts.length<2)return a;
  if(userNow()||impT(strip(a.title))||a.opts.some(o=>o&&(o.noFate||o._l7||o._l6)))return a;
  const y=S.q5y&&S.q5y.a===(S.age|0)?S.q5y:(S.q5y={a:S.age|0,n:0});y.n++;
  const k=nt(a.title),h=HI[k];if(!h||!h.p)return a;const life=(S.q5r&&S.q5r[k])|0;
  if(!(life>=2||(y.n>3&&(h.n|0)>=1)))return a;
  // เลือกผ่านทางปกติ (choiceRun) ไม่เรียก f เอง: บางตัวเลือกพึ่งสถานะของหน้าต่าง (เคยพังใน gate: reading 'score' of null)
  const want=h.p,tt=strip(a.title);let n=0;
  const go=()=>{try{if(!alive())return;const c=choice._cur;if(c&&strip(c.title)===tt){const k=c.opts.findIndex(x=>x&&strip(x.t)===want);if(k<0)return;const o=c.opts[k];if(o.noFate||/มินิเกม/.test(strip(o.s))||typeof o.f!=='function')return;const pf=window._pzForce;window._pzForce=1;try{choiceRun(k)}finally{window._pzForce=pf}if(choice._cur!==c)addFeed('ev',`🫧 เรื่องเดิม「${E(tt)}」 — เลือกแบบครั้งก่อนให้: <b>${E(want)}</b> <small style="opacity:.6">(ปิดได้ใน ☰ → 🧩 ระบบเสริม)</small>`,'sum');return}if(++n<50)setTimeout(go,300)}catch(e){console.error('q5 rep',e)}};
  setTimeout(go,80);
  return a}catch(e){return a}},{p:95});

// ---------- 🎮 มินิเกม: ข้ามด้วยคะแนนเฉลี่ย ----------
const MK='murim_q5mg';
window._mgDone=(id,sc,skip)=>{if(skip)return;const M=LSg(MK,{})||{};const a=(M[id]=M[id]||[]);a.push(Math.round(sc*100)/100);if(a.length>6)a.shift();LSs(MK,M)};
const avgOf=id=>{const a=(LSg(MK,{})||{})[id]||[];if(a.filter(v=>v>=.6).length<3)return null;return a.reduce((x,y)=>x+y,0)/a.length};
window._mgSkip=id=>{const v=avgOf(id);return v==null?null:Math.max(.45,Math.min(.95,v*.9))};
window._mgSkipL=id=>{const v=window._mgSkip(id);return v==null?null:`⏭️ ข้าม · ใช้คะแนนเฉลี่ย ${Math.round(v*100)}%`};

// ---------- แถบชิปประจำโลก ----------
function chips(){const c=[];try{
 const hu=S.hunts||[];if(hu.length){const nx=Math.min(...hu.map(h=>h.at|0))-(S.age|0);c.push(['d',`👁️ ตามล่า ${hu.length} ราย · ${nx<=0?'อาจมาปีนี้':`อีก ~${nx} ปี`}`])}
 const gr=Array.isArray(S.grudge)?S.grudge.length:0;if(gr)c.push(['',`📕 บัญชีแค้น ${gr}`]);
 if(S.xian){const hd=Math.round(+S.hd||0),tx=Math.round(+S.tox||0);if(hd>=10)c.push([hd>=40?'d':hd>=30?'w':'',`😈 ใจมาร ${hd}/100`]);if(tx>=10)c.push([tx>=50?'d':tx>=35?'w':'',`🧪 พิษยา ${tx}/100`])}
 try{const bt=window._bk&&_bk.txt();if(bt)c.push(['w',bt])}catch(e){}
 // ☁️ เป้าขึ้นโลกเทพเห็นตลอด (ผู้เล่นผ่านเหนือขีดจำกัด 20 ขั้นแล้วไม่รู้ว่ายังขาดเวลาในโลกเซียน) · แตะเปิดเช็คลิสต์ godCheck
 try{if(S.xian&&!S.xt&&!(S.beastMode&&!S.beastMode.human)&&S.ch!=='soul'&&typeof godReady==='function'&&rawRealm()>=7){const g=godReady(),pl=postLv();
  const t1=g.pOK?'✅':`★${pl<0?0:Math.min(pl,8)+1}/9`,t2=g.tOK?'✅':`อีก ${fmt(Math.ceil(g.left))} ปี`;c.push([g.ok&&realmIdx()>=7?'w g':'g',g.ok&&realmIdx()>=7?'☁️ พร้อมขึ้นโลกเทพ':`☁️ โลกเทพ · ขีดจำกัด ${t1} · รากฐาน ${t2} ›`])}}catch(e){}
 // 🎯 เป้าถัดไปทุกโลก (goalInfo เดิมที่แต่ละโลกห่อไว้แล้ว) · ไม่ซ้ำกับชิปโลกเทพ · แตะเปิด 🧭 ทำไมไปต่อไม่ได้
 try{if(!c.some(x=>/\bg\b/.test(x[0]))&&typeof goalInfo==='function'){const g=goalInfo();if(g&&g.t&&!/ถึงจุดสูงสุด|ฝึกต่อไป/.test(g.t)){const T=String(g.t).replace(/<[^>]+>/g,'').slice(0,26);const L=(g.L||[]).filter(x=>x.n>0);
  let tail='';if(L.length){const w=L.slice().sort((a,b)=>a.c/a.n-b.c/b.n)[0];const pc=Math.max(0,Math.min(99,Math.floor(w.c/w.n*100)));tail=` · ${w.ic} ${pc}%`}else if(g.note&&/พลังถึงแล้ว/.test(g.note))tail=' · ⚡ รอทะลวง';
  c.push(['g gq',`🎯 ${T}${tail} ›`])}}}catch(e){}
 if(S.edf&&S.edf.gd_on&&S._gd){const p=S._gd.pf||{};const t=k=>`${p[k]>0?'+':''}${p[k]|0}`;c.push(['',`☀️ ${t('sun')} 🌙 ${t('moon')} ✨ ${t('star')}`]);const f=S._gx&&S._gx.fol;if(f!=null)c.push(['',`⛩️ ${typeof fmt==='function'?fmt(f|0):f|0}`])}
}catch(e){}return c}
function warn(){try{if(!S.xian)return;S.q5w=S.q5w||{};const hd=+S.hd||0,tx=+S.tox||0;
 if(hd>=30&&hd<40&&!S.q5w.hd){S.q5w.hd=1;log('⚠️ ใจมาร 30/100 แล้ว — ถึง 40 มารในใจจะเริ่มกำเริบ ถึง 60 จะสู้ใครก็ยากขึ้น ลองนั่งสมาธิหรือเลือกทางที่ใจสงบ','bad')}
 if(tx>=35&&tx<50&&!S.q5w.tx){S.q5w.tx=1;log('⚠️ พิษยา 35/100 แล้ว — ถึง 50 ทัณฑ์สวรรค์จะยากขึ้น ลองพักยาสักระยะ','bad')}}catch(e){}}
let lastW='';
function drawW(){try{const top=D.querySelector('#game .box.top');if(!top||!alive())return;let w=$i('q5W');if(!w||w.previousElementSibling!==top){if(!w){w=D.createElement('div');w.id='q5W'}top.insertAdjacentElement('afterend',w)}
 const h=chips().map(([c,t])=>`<span class="${c}">${E(t)}</span>`).join('');if(h!==lastW||w.innerHTML!==h){lastW=h;w.innerHTML=h}}catch(e){}}
D.addEventListener('click',e=>{try{const sp=e.target.closest&&e.target.closest('#q5W span.g');if(sp){if(sp.classList.contains('gq')){if(typeof whyStuck==='function')whyStuck()}else if(typeof godCheck==='function')godCheck()}}catch(x){}});
H.on('year','qol5',()=>{warn();drawW()});H.on('life','qol5',()=>{lastW='';setTimeout(drawW,400)});H.on('picked','qol5w',()=>setTimeout(drawW,700));setTimeout(drawW,1500);

// ---------- 🌠 ทะลุฟ้า: ปุ่มที่กดบ่อยขึ้นหน้าแถว ----------
const SK='murim_q5sky';let SKC=LSg(SK,{})||{};
const skKey=b=>strip(b.textContent).replace(/[0-9๐-๙.,%+\-−]+/g,'').slice(0,24);
function skOrder(){try{const row=D.querySelector('#mwHud.sky>.skShB');if(!row)return;const bs=[...row.children];const sc=bs.map(b=>SKC[skKey(b)]|0);const top=sc.slice().sort((a,b)=>b-a)[2]|0;
 bs.forEach((b,i)=>{const v=sc[i]>=Math.max(3,top)?String(-sc[i]):'';if(b.style.order!==v)b.style.order=v})}catch(e){}}
D.addEventListener('click',e=>{try{const b=e.target.closest&&e.target.closest('#mwHud.sky>.skShB>*');if(!b)return;const k=skKey(b);if(!k)return;SKC[k]=(SKC[k]|0)+1;LSs(SK,SKC);setTimeout(skOrder,50)}catch(x){}},true);
H.on('year','qol5sky',skOrder);setTimeout(skOrder,2000);

// ---------- 🌉 หมอก: ตารางเบาะแสย่อในหน้าคดี ----------
const TCI={hand:'✋',smell:'👃',shoe:'👞',mark:'🩹',tall:'📏'};
H.filter('choice','qol5fog',a=>{try{const K=S&&S.mw&&S.mw.fog,c=K&&K.cur;if(!c||!c.v2||!Array.isArray(c.cl)||!c.cl.length||!Array.isArray(c.sus)||/กระดานคดี/.test(strip(a.title)))return a;
  const act=c.cl.filter(k=>!k.x);if(!act.length)return a;
  const cl=act.map(k=>`${TCI[k.c]||'🧩'} ${E(k.v)}`).join(' · ');
  const su=c.sus.map(s=>{const n=act.filter(k=>s.p&&s.p[k.c]===k.v).length;return`${n===act.length?'<b>':''}${E(s.n)} ${n}/${act.length}${n===act.length?'</b>':''}`}).join(' · ');
  a.text=String(a.text||'')+`<div class="q5Fg">🧩 เบาะแสตอนนี้: ${cl}<br>👥 ตรงกับ: ${su}<br><small style="opacity:.65">บางชิ้นอาจเป็นของหลอก · ขีดฆ่าได้ในกระดานคดี</small></div>`}catch(e){}return a},{p:60});

window._q5={drawW,hideBar,avgOf};
}catch(e){console.error('qol5.js',e)}})();
try{wReady('qol5')}catch(e){}
