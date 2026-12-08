// ============================================================
// /w/chatx.js 💬 แชท: รีแอคชัน + @ชื่อ (BLOCK 392 · ไม่ห่อ chatRender — ใช้ MutationObserver ตกแต่งหลังวาดเสร็จ)
//  😂 รีแอคชัน 6 แบบ (👍😂😮😢🔥❤️) ใต้ฟองข้อความ · คนละ 1 อันต่อข้อความ กดอันใหม่ = ย้าย · api chre {i,e} · ยอดมากับ api chat (m.re)
//  ปุ่ม ＋ ซ่อนไว้: จอคอมโผล่ตอนชี้ · มือถือแตะฟองข้อความ
//  @ชื่อ: ทำสีทองทุก @คำ · ข้อความที่ @ชื่อเรา → ฟองมีขอบทอง (.cmMe)
//  เขียน DOM เฉพาะตอนข้อมูลเปลี่ยน (dataset.rx = ลายเซ็นยอด) กันวนกับตัววาดแชท 30 ชั้นเดิม
// ============================================================
try{(()=>{
if(window._chatx)return;window._chatx=1;
const RX=['👍','😂','😮','😢','🔥','❤️'];
const LS0=(k,d)=>{try{return LS.get(k,d)}catch(e){return d}},LS1=(k,v)=>{try{LS.set(k,v)}catch(e){}};
let MINE=LS0('murim_chrx',{})||{};
const st=document.createElement('style');st.id='chatxCss';st.textContent=`
#chatBox .crx{display:flex;flex-wrap:wrap;gap:4px;position:relative}#chatBox .crx.has,#chatBox .cm.rxOn .crx{margin-top:5px}
#chatBox .crx button{min-height:26px;padding:1px 8px;border-radius:999px;border:1px solid #3a3354;background:rgba(255,255,255,.05);color:#d9cfb8;font:inherit;font-size:12.5px;line-height:1.4;cursor:pointer}
#chatBox .crx button.on{border-color:#f2c14e;color:#f2c14e;background:rgba(242,193,78,.1)}
#chatBox .crx button.add{display:none;padding:1px 9px}#chatBox .cm.rxOn .crx button.add,#chatBox .crx button.add:focus-visible{display:inline-block}@media (hover:hover){#chatBox .cm:hover .crx button.add{display:inline-block}#chatBox .cm:hover .crx{margin-top:5px}}
#chatBox .crxP{position:absolute;left:0;bottom:calc(100% + 4px);z-index:5;display:flex;gap:2px;padding:4px;border-radius:999px;border:1px solid #3a3354;background:#1c1929;box-shadow:0 6px 18px rgba(0,0,0,.45)}
#chatBox .crxP button{border:0;background:transparent;font-size:18px;min-width:34px;min-height:34px;padding:0}
#chatBox .cmAt{color:#f2c14e;font-weight:700}
#chatBox .cm.cmMe .cmb{box-shadow:0 0 0 1px #f2c14e inset}`;
document.head.appendChild(st);
const me=()=>{try{return String(pname()||'').trim()}catch(e){return''}};
const msg=id=>{try{return (chatMsgs||[]).find(x=>x&&x.i===id)}catch(e){return null}};
function deco(){const box=document.getElementById('chatBox');if(!box)return;const near=box.scrollHeight-box.scrollTop-box.clientHeight<80,nm=me();
 for(const cm of box.querySelectorAll('.cm')){const rep=cm.querySelector('.rep');const mm=rep&&String(rep.getAttribute('onclick')||'').match(/chatRep\('([^']+)'\)/);if(!mm)continue;const id=mm[1],m=msg(id);
  const tx=cm.querySelector('.cmx');if(tx&&!tx.dataset.mn){tx.dataset.mn='1';if(nm&&tx.textContent.includes('@'+nm))cm.classList.add('cmMe');if(tx.textContent.includes('@'))tx.innerHTML=tx.innerHTML.replace(/(^|\s|>)@([^\s<@]{1,20})/g,'$1<span class="cmAt">@$2</span>')}
  const re=(m&&m.re)||{},sig=JSON.stringify(re)+'|'+(MINE[id]||'');if(cm.dataset.rx===sig)continue;cm.dataset.rx=sig;
  let row=cm.querySelector('.crx');if(!row){row=document.createElement('div');row.className='crx';(cm.querySelector('.cmb')||cm).appendChild(row)}
  const has=Object.values(re).some(n=>n>0);if(row.classList.contains('has')!==has)row.classList.toggle('has',has);
  row.innerHTML=Object.entries(re).filter(([e,n])=>n>0&&RX.includes(e)).map(([e,n])=>`<button type="button" class="${MINE[id]===e?'on':''}" onclick="chRx('${id}','${e}')" aria-label="${e} ${n}">${e} ${n}</button>`).join('')+`<button type="button" class="add" onclick="chRxPick('${id}',this)" aria-label="ใส่รีแอคชัน">＋</button>`}
 if(near)box.scrollTop=box.scrollHeight}
window.chRx=function(id,e){try{const m=msg(id);if(!m)return;const re=m.re=Object.assign({},m.re||{}),old=MINE[id];if(old===e)return;if(old&&re[old]){re[old]--;if(re[old]<=0)delete re[old]}re[e]=(re[e]|0)+1;MINE[id]=e;
 const ks=Object.keys(MINE);if(ks.length>300)ks.slice(0,ks.length-300).forEach(k=>delete MINE[k]);LS1('murim_chrx',MINE);deco();
 api('chre',{i:id,e}).then(r=>{if(r&&r.re){m.re=r.re;deco()}}).catch(()=>{})}catch(x){}};
window.chRxPick=function(id,btn){try{const row=btn.closest('.crx');const old=row.querySelector('.crxP');if(old){old.remove();return}document.querySelectorAll('#chatBox .crxP').forEach(x=>x.remove());
 const p=document.createElement('div');p.className='crxP';p.innerHTML=RX.map(e=>`<button type="button" onclick="this.parentNode.remove();chRx('${id}','${e}')" aria-label="${e}">${e}</button>`).join('');row.appendChild(p);
 setTimeout(()=>{const off=ev=>{if(!p.contains(ev.target)){p.remove();document.removeEventListener('pointerdown',off,true)}};document.addEventListener('pointerdown',off,true)},0)}catch(e){}};
// แตะฟองข้อความ (มือถือ) = โชว์ปุ่ม ＋ ใส่รีแอคชัน
document.addEventListener('click',e=>{try{const b=e.target.closest&&e.target.closest('#chatBox .cmb');if(!b||e.target.closest('button,a,input'))return;const cm=b.closest('.cm');document.querySelectorAll('#chatBox .cm.rxOn').forEach(x=>{if(x!==cm)x.classList.remove('rxOn')});cm.classList.toggle('rxOn')}catch(x){}},true);
// เฝ้า #chatBox (ถูกสร้างใหม่ทุกครั้งที่เปิดหน้าออนไลน์)
let obs=null,box0=null,q=0;
const watch=()=>{const b=document.getElementById('chatBox');if(b===box0)return;box0=b;if(obs){obs.disconnect();obs=null}if(!b)return;obs=new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;deco()})});obs.observe(b,{childList:true});deco()};
setInterval(()=>{try{if(!document.hidden)watch()}catch(e){}},800);
})()}catch(e){console.error('chatx',e)}
try{wReady('chatx')}catch(e){}
