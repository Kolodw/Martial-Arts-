// ============================================================
// ⚡ godx3.js — แดนเทพ ภาค 3: มินิเกมใหม่ 6 แบบ + ตัวเชื่อมมินิเกมเข้ากับเหตุการณ์ข้อมูล (evp-god2.js)
//  🎮 ลงทะเบียนใน _mg2G:
//   gd_bolt  ⚡ สายฟ้าลงทัณฑ์ — แตะหน้าคนชั่วที่โผล่ขึ้นมา ห้ามโดนคนบริสุทธิ์
//   gd_thread 🧵 ด้ายแดง — เปิดไพ่จับคู่ ผูกด้ายให้คนที่ใช่
//   gd_rain  🌧️ โปรยฝน — นาไหนแล้งรีบโปรย นาที่ชุ่มแล้วอย่าโปรยซ้ำ (น้ำท่วม)
//   gd_judge ⚖️ ตัดสินวิญญาณ — อ่านกรรมแล้วส่งไป สวรรค์ / นรก / เกิดใหม่
//   gd_seal  📜 ผนึกยันต์ — จำลำดับยันต์แล้วกดตาม
//   gd_dodge ☄️ ฝ่าดาวตก — หลบอุกกาบาตกลางทางช้างเผือก
//  🔗 fx:'gdmg' ในตัวเลือกเหตุการณ์ข้อมูล:
//   {t:'…', fx:'gdmg', mg:'gd_bolt', mt:'หัวมินิเกม', th:.6 (เกณฑ์ผ่าน),
//    ok:{e:{…}, set:'ธง', gd:{sun,moon,star,fol,…}, log:'…', next:['id',a,b]},
//    ng:{…เหมือนกัน แต่ตอนพลาด}}
//   → ผลของเรื่องขึ้นกับฝีมือจริง ไม่ใช่ทอยเต๋า · ok/ng พาไปคนละเส้นเรื่องได้
// ============================================================
(function(){try{
const X=window._story||{};const eff=X.eff||(()=>''),E=X.E||(t=>String(t));
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pk=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// ---------- CSS (จับด้วย .gx3 เท่านั้น) ----------
if(!document.getElementById('gx3Css')){const st=document.createElement('style');st.id='gx3Css';st.textContent=`
.gx3{text-align:center}.gx3 .gx3H{font-weight:700;margin:2px 0 8px;min-height:1.3em}
.gx3 .gx3G{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.gx3 .gx3G.c4{grid-template-columns:repeat(4,1fr)}.gx3 .gx3G.c6{grid-template-columns:repeat(3,1fr)}
.gx3 .gx3C{font-size:30px;min-height:64px;border-radius:12px;border:2px solid var(--line);background:#0002;transition:transform var(--tx-s,120ms) var(--tx-ez,ease),opacity var(--tx-s,120ms);touch-action:manipulation;padding:0;color:inherit}
.gx3 .gx3C.on{transform:scale(1.06)}.gx3 .gx3C.ok{background:#3fae5a44;border-color:#5fcf7a}.gx3 .gx3C.no{background:#e0503c44;border-color:#e0503c}
.gx3 .gx3C.dn{opacity:.45}
.gx3 .gx3S{display:flex;justify-content:center;gap:12px;font-size:13px;opacity:.85;margin-top:8px}
.gx3 .gx3J{border:2px solid var(--line);border-radius:12px;padding:10px;margin-bottom:10px;text-align:left;background:#0002}
.gx3 .gx3J b{display:block;margin-bottom:4px}.gx3 .gx3J li{margin:3px 0 3px 16px;font-size:14px}
.gx3 .gx3B{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.gx3 .gx3B button{font-size:15px;padding:12px 4px}
@media (prefers-reduced-motion:reduce){.gx3 .gx3C{transition:none}.gx3 .gx3C.on{transform:none}}`;document.head.appendChild(st)}
const stat=(a)=>`<div class="gx3S">${a.join('<span>·</span>')}</div>`;

// ---------- ⚡ สายฟ้าลงทัณฑ์ ----------
function bolt(B,api){let hit=0,miss=0,bad=0,iv=0;const EV=['😈','👺','🦹','🧛'],GD=['🙏','👶','👵','🧑‍🌾'];const life=Math.round(1000*(api.ez||1));
 B.innerHTML=`<div class="gx3"><div class="gx3H">แตะคนชั่ว ⚡ อย่าโดนคนบริสุทธิ์</div><div class="gx3G">${Array.from({length:9},(_,i)=>`<button type="button" class="gx3C" data-i="${i}">☁️</button>`).join('')}</div><div id="gx3St"></div></div>`;
 const cs=[...B.querySelectorAll('.gx3C')],cur=Array(9).fill(null);const up=()=>{const s=B.querySelector('#gx3St');if(s)s.innerHTML=stat([`⚡ ${hit}`,`💨 หลุด ${miss}`,`💔 พลาดโดนคนดี ${bad}`])};up();
 const clr=i=>{cur[i]=null;cs[i].textContent='☁️';cs[i].classList.remove('on','ok','no')};
 const spawn=()=>{if(!api.live())return;const free=cur.map((c,i)=>c?-1:i).filter(i=>i>=0);if(!free.length)return;const i=pk(free),ev=Math.random()<.62;const c={ev,t:setTimeout(()=>{if(cur[i]!==c)return;if(ev){miss++;up()}clr(i)},life)};cur[i]=c;cs[i].textContent=ev?pk(EV):pk(GD);cs[i].classList.add('on')};
 cs.forEach((b,i)=>b.onclick=()=>{if(!api.live())return;const c=cur[i];if(!c)return;clearTimeout(c.t);cur[i]=null;if(c.ev){hit++;b.textContent='⚡';b.classList.add('ok')}else{bad++;b.textContent='💔';b.classList.add('no');try{vib(40)}catch(e){}}up();setTimeout(()=>{if(!cur[i])clr(i)},260)});
 iv=setInterval(spawn,Math.round(620/Math.min(1.6,api.ez||1)));setTimeout(spawn,200);
 return{sc:()=>{const n=hit+miss+bad*1.5;return n?Math.max(0,Math.min(1,hit/n)):0},stop(){clearInterval(iv);cur.forEach(c=>c&&clearTimeout(c.t))}}}

// ---------- 🧵 ด้ายแดง ----------
function thread(B,api){const P=shuf(['🧑‍🌾','👩‍🏫','🧑‍🍳','👨‍🎨','👩‍⚕️','🧙','🧕','🤴','👸','🧑‍🚀']).slice(0,api.lv>=3?5:4);const D=shuf(P.concat(P));let op=[],done=0,wr=0,lock=0;
 B.innerHTML=`<div class="gx3"><div class="gx3H">เปิดไพ่ทีละสองใบ ผูกด้ายแดงให้คู่ที่เหมือนกัน</div><div class="gx3G c4">${D.map((_,i)=>`<button type="button" class="gx3C" data-i="${i}">❔</button>`).join('')}</div><div id="gx3St"></div></div>`;
 const cs=[...B.querySelectorAll('.gx3C')];const up=()=>{const s=B.querySelector('#gx3St');if(s)s.innerHTML=stat([`🧵 ${done}/${P.length} คู่`,`✂️ ผูกผิด ${wr}`])};up();
 cs.forEach((b,i)=>b.onclick=()=>{if(lock||!api.live()||b.classList.contains('ok')||op.includes(i))return;b.textContent=D[i];b.classList.add('on');op.push(i);if(op.length<2)return;const[a,c]=op;op=[];
  if(D[a]===D[c]){done++;cs[a].classList.add('ok');cs[c].classList.add('ok');cs[a].textContent=cs[c].textContent='💞';up();if(done>=P.length)api.end()}
  else{wr++;lock=1;cs[a].classList.add('no');cs[c].classList.add('no');up();setTimeout(()=>{[a,c].forEach(k=>{cs[k].textContent='❔';cs[k].classList.remove('on','no')});lock=0},650)}});
 return{sc:()=>Math.max(0,done/P.length*(1-Math.min(.45,Math.max(0,wr-P.length+1)*.07))),stop(){}}}

// ---------- 🌧️ โปรยฝน ----------
function rain(B,api){let good=0,miss=0,bad=0,iv=0;const N=6,st=Array(N).fill('ok'),tm=Array(N).fill(0);const dry=Math.round(2600*(api.ez||1));
 const IC={ok:'🌾',dry:'🏜️',wet:'🌾💧',fl:'🌊',dead:'🥀'};
 B.innerHTML=`<div class="gx3"><div class="gx3H">นาแล้ง 🏜️ แตะเพื่อโปรยฝน · นาที่เพิ่งได้น้ำ 💧 อย่าแตะซ้ำ</div><div class="gx3G c6">${Array.from({length:N},(_,i)=>`<button type="button" class="gx3C" data-i="${i}">🌾</button>`).join('')}</div><div id="gx3St"></div></div>`;
 const cs=[...B.querySelectorAll('.gx3C')];const up=()=>{const s=B.querySelector('#gx3St');if(s)s.innerHTML=stat([`🌧️ ช่วยได้ ${good}`,`🥀 แห้งตาย ${miss}`,`🌊 ท่วม ${bad}`])};
 const set=(i,k)=>{st[i]=k;const t=IC[k];if(cs[i].textContent!==t)cs[i].textContent=t;cs[i].classList.toggle('no',k==='fl'||k==='dead');cs[i].classList.toggle('ok',k==='wet');cs[i].classList.toggle('on',k==='dry')};up();
 cs.forEach((b,i)=>b.onclick=()=>{if(!api.live())return;clearTimeout(tm[i]);const k=st[i];
  if(k==='dry'){good++;set(i,'wet');tm[i]=setTimeout(()=>set(i,'ok'),1500)}
  else if(k==='wet'){bad++;set(i,'fl');try{vib(40)}catch(e){}tm[i]=setTimeout(()=>set(i,'ok'),1300)}
  else if(k==='ok'){/* แตะนาปกติ = เสียเวลาเฉยๆ */b.classList.add('dn');setTimeout(()=>b.classList.remove('dn'),180)}up()});
 const tick=()=>{if(!api.live())return;const c=st.map((k,i)=>k==='ok'?i:-1).filter(i=>i>=0);if(!c.length)return;const i=pk(c);set(i,'dry');tm[i]=setTimeout(()=>{if(st[i]!=='dry')return;miss++;set(i,'dead');up();tm[i]=setTimeout(()=>set(i,'ok'),1100)},dry)};
 iv=setInterval(tick,Math.round(720/Math.min(1.5,api.ez||1)));setTimeout(tick,150);
 return{sc:()=>{const n=good+miss+bad;return n?good/n:0},stop(){clearInterval(iv);tm.forEach(clearTimeout)}}}

// ---------- ⚖️ ตัดสินวิญญาณ ----------
const DEED=[['เลี้ยงแม่ที่ป่วยจนวันสุดท้าย',3],['ช่วยเด็กตกน้ำทั้งที่ว่ายน้ำไม่เป็น',3],['สร้างสะพานให้หมู่บ้านด้วยเงินตัวเอง',2],['ให้ข้าวขอทานทุกเช้า',1],['คืนกระเป๋าเงินที่เก็บได้',1],['สอนหนังสือเด็กกำพร้าฟรี',2],['ยอมติดคุกแทนน้องชาย',2],['ปลูกต้นไม้ริมทางยี่สิบปี',1],
 ['โกงเงินค่าข้าวของคนงาน',-2],['วางยาพิษคู่แข่งการค้า',-3],['ทิ้งลูกเมียไปกับคนอื่น',-2],['ขายลูกสาวใช้หนี้พนัน',-3],['ใส่ร้ายเพื่อนจนถูกประหาร',-3],['ขโมยของในวัด',-1],['โกหกแม่ว่าสบายดีทุกปี',0],['ตีหมาข้างบ้านจนขาเป๋',-1],['รับสินบนปล่อยโจร',-2],['ด่าพ่อแม่ต่อหน้าคนทั้งตลาด',-1]];
const SOUL=['ช่างตีเหล็กชราจากเมืองเหนือ','หญิงขายดอกไม้ริมท่าน้ำ','ขุนนางเก็บภาษี','บัณฑิตสอบตกเจ็ดครั้ง','แม่ทัพที่แพ้ศึกสุดท้าย','เด็กหนุ่มคนเลี้ยงควาย','เจ้าของโรงเตี๊ยม','หมอยาเร่','พระที่สึกออกมาแต่งงาน','โจรภูเขาที่กลับใจตอนแก่'];
function judge(B,api){const L=shuf(SOUL).slice(0,5).map(n=>{const d=shuf(DEED).slice(0,3);const v=d.reduce((a,x)=>a+x[1],0);return{n,d,a:v>=2?0:v<=-2?1:2}});let i=0,ok=0,lock=0;
 const go=()=>{if(i>=L.length){api.end(ok/L.length);return}const q=L[i];lock=0;
  B.innerHTML=`<div class="gx3"><div class="gx3H">วิญญาณที่ ${i+1}/${L.length}</div><div class="gx3J"><b>👻 ${E(q.n)}</b><ul>${q.d.map(x=>`<li>${E(x[0])}</li>`).join('')}</ul><small style="opacity:.7">ดีมากกว่าชั่ว (รวม ≥ 2) → สวรรค์ · ชั่วมากกว่า (≤ −2) → นรก · ก้ำกึ่ง → เกิดใหม่</small></div><div class="gx3B"><button type="button" class="pbtn" data-a="0">🌸 สวรรค์</button><button type="button" class="pbtn" data-a="2">🔄 เกิดใหม่</button><button type="button" class="pbtn" data-a="1">🔥 นรก</button></div>${stat([`⚖️ ตัดสินถูก ${ok}`])}</div>`;
  B.querySelectorAll('.gx3B button').forEach(b=>b.onclick=()=>{if(lock||!api.live())return;lock=1;const a=+b.dataset.a;if(a===q.a){ok++;b.classList.add('ok')}else{b.classList.add('no');const c=B.querySelector(`.gx3B button[data-a="${q.a}"]`);c&&c.classList.add('ok')}setTimeout(()=>{i++;if(api.live())go()},a===q.a?420:900)})};
 go();return{sc:()=>ok/L.length,stop(){}}}

// ---------- ลงทะเบียน ----------
function reg(){const G2=window._mg2G,EN=window._mg2E;if(!G2||!EN)return false;if(G2.gd_bolt)return true;
 const RW=()=>'';
 G2.gd_bolt={n:'สายฟ้าลงทัณฑ์',ic:'⚡',how:'หน้าคนโผล่จากก้อนเมฆ แตะคนชั่วให้สายฟ้าฟาด ถ้าฟาดโดนคนบริสุทธิ์ ฟ้าจะจำ',t:14,rw:RW,init:bolt};
 G2.gd_thread={n:'ด้ายแดง',ic:'🧵',how:'ไพ่คว่ำอยู่ เปิดทีละสองใบ ผูกด้ายแดงให้คนที่เหมือนกัน ผูกผิดบ่อย ชะตาจะยุ่ง',t:30,rw:RW,init:thread};
 G2.gd_rain={n:'โปรยฝน',ic:'🌧️',how:'นาแล้งโผล่ขึ้นทีละแปลง แตะให้ฝนตก แต่ถ้าแตะนาที่เพิ่งได้น้ำซ้ำ น้ำจะท่วม',t:15,rw:RW,init:rain};
 G2.gd_judge={n:'ตัดสินวิญญาณ',ic:'⚖️',how:'อ่านกรรมสามข้อของแต่ละดวง แล้วส่งไปสวรรค์ นรก หรือเกิดใหม่',t:45,rw:RW,init:judge};
 G2.gd_seal={n:'ผนึกยันต์',ic:'📜',how:'ยันต์จะสว่างทีละดวง จำลำดับแล้วกดตาม ผิดดวงเดียวผนึกแตก',t:22,rw:RW,init:(B,api)=>EN.simon(B,api,{syms:['☯️','🔥','💧','⚡','🌙','🌿'],cols:3,len:api.lv>=2?6:5,show:Math.round(560*(api.ez||1)),title:'จำลำดับยันต์…'})};
 G2.gd_dodge={n:'ฝ่าดาวตก',ic:'☄️',how:'ทางช้างเผือกมีอุกกาบาตตกไม่หยุด เลื่อนซ้ายขวาหลบ โดนสามครั้งร่างทิพย์แตก',t:13,rw:RW,init:(B,api)=>EN.lanes(B,api,{me:'🧘',ob:'☄️',bg:'linear-gradient(#120e33,#3a2a6e)',speed:1.05})};
 return true}
window._gx3Reg=reg;

// ---------- 🔗 fx:'gdmg' ----------
const busy=()=>{try{return !!(typeof modalOpen!=='undefined'&&modalOpen)}catch(e){return false}};
function flags(s){if(!s)return;S.edf=S.edf||{};String(s).split(',').forEach(k=>S.edf[k.trim()]=1)}
function res(ctx,o,sc){if(!S||!S.alive)return;const win=sc>=(o.th||.6),r=(win?o.ok:o.ng)||{};let t='';try{t=eff(r.e||{})}catch(e){}
 flags(r.set);if(r.gd){try{window._evfx.gd&&window._evfx.gd(ctx,{gd:r.gd,t:o.t})}catch(e){}}
 const msg=String(r.log||(win?'✨ สำเร็จ':'💢 พลาด')).replace(/\{npc\}/g,E(ctx.npc||''));
 try{log(`${msg}${t} <small style="opacity:.6">🎮 ${Math.round(sc*100)}%</small>`,win?'epic':'sum')}catch(e){}
 if(r.next){const[id,a,b]=r.next;S.edq=S.edq||[];if(S.edq.length<12)S.edq.push({id,at:(S.age|0)+R(a||1,b||a||3),ctx:{npc:ctx.npc,pa:S.age|0,r0:ctx.r0,ok:win?1:0}})}
 try{render()}catch(e){}}
(window._evfx=window._evfx||{}).gdmg=(ctx,o)=>{let n=0;const go=()=>{if(!S||!S.alive)return;if(busy()&&n++<60)return setTimeout(go,300);
  // ออโต้/ข้ามมินิเกม: คิดผลแบบสุ่มเอียงตามระดับฝึก
  let au=0;try{au=typeof auto!=='undefined'&&!!auto}catch(e){}
  if(au||!reg()||!window._mg2H){res(ctx,o,Math.random()<.55?.72:.4);return}
  try{window._mg2H.play(o.mg,{title:o.mt,sub:o.ms},(sc,skip)=>res(ctx,o,skip?.4:sc))}catch(e){res(ctx,o,.5)}};setTimeout(go,420)};

// ---------- 🎪 สนามประลองเซียน: เลือกเล่นได้จากเมนูตอนอยู่แดนเทพ ----------
const ARENA=[['gd_bolt','⚡'],['gd_thread','🧵'],['gd_rain','🌧️'],['gd_judge','⚖️'],['gd_seal','📜'],['gd_dodge','☄️']];
H.on('menu','godx3',m=>{try{if(!S||!S.alive||!(S.edf&&S.edf.gd_on))return;const g=m.querySelector('.mgrid');if(!g||g.querySelector('.gx3Btn'))return;const b=document.createElement('button');b.className='opt gx3Btn';b.type='button';b.innerHTML='🎪 สนามประลองเซียน';b.onclick=()=>arena();g.appendChild(b)}catch(e){}});
function arena(){if(!reg())return;S._gx3=S._gx3||{y:-9};const can=(S.age|0)-(S._gx3.y|0)>=1;
 const G2=window._mg2G;choice('🎪 สนามประลองเซียน',`เทพหนุ่มสาวมารวมตัวกันใต้ต้นท้อพันปี ประลองฝีมือเล่นๆ ปีละรอบ คนชนะได้ผู้ศรัทธาเพิ่ม (คนแพ้ได้เสียงหัวเราะ)${can?'':'<br><span class="tag2">ปีนี้คุณประลองไปแล้ว มาใหม่ปีหน้า</span>'}`,
  can?ARENA.map(([id,ic])=>({_my:1,t:`${ic} ${G2[id].n}`,s:G2[id].how.slice(0,38)+'…',noFate:true,f(){S._gx3.y=S.age|0;setTimeout(()=>window._mg2H.yearly(id,{tagL:'🎪 สนามประลอง',done(sc){if(sc>=.8){try{const X=S._gx;if(X)X.fol=(X.fol|0)+R(15,40)}catch(e){}log('🎪 เทพรอบสนามโห่ร้อง ชื่อคุณถูกพูดถึงในงานเลี้ยงสวรรค์ไปอีกเดือน · ⛩️ ผู้ศรัทธาเพิ่ม','epic')}}}),300)}})).concat([{_my:1,t:'🚶 ไว้คราวหน้า',f(){}}]):[{_my:1,t:'🚶 กลับ',f(){}}])}
reg();
}catch(e){console.error('godx3.js',e)}})();
wReady('godx3');
