// ============================================================
// /w/ny27.js — 🎆 อีเวนต์ข้ามปี 2027 (24 ธ.ค. 2026 00:00 – 5 ม.ค. 2027 23:59 เวลาไทย · รับรางวัลได้ถึง 19 ม.ค.)
//  · เป้ารวมทั้งเว็บ: นับชีวิตที่จบช่วงอีเวนต์ (เซิร์ฟเวอร์นับใน ?a=life → ny27:n) ถึง 1,000 / 5,000 / 20,000 ปลดกรอบ f_ny1–3
//    ผู้ร่วม = จบอย่างน้อย 1 ชีวิตช่วงอีเวนต์ (ny27:p) · รับด้วย ?a=nyclaim · ดู ?a=nyget
//  · เหตุการณ์ปีใหม่ทุกโลก ชีวิตละครั้ง (S._ny27) + รับของขวัญจากผู้เล่นจริงคนอื่น (?a=nygget) · ฝากของขวัญวันละครั้ง (?a=nygift)
//  · เที่ยงคืน 1 ม.ค. 2027 (เวลาไทย): นับถอยหลัง 10 วิ + พลุเต็มจอ ทุกคนที่เปิดเกมอยู่เห็นพร้อมกัน (LS murim_ny27fw)
//  · ป้ายหน้าแรก #tNy ตั้งแต่ 17 ธ.ค. · ทางเข้าในเมนู (ปุ่ม nyB) · หน้าอีเวนต์ nyOpen()
// ============================================================
try{(()=>{
const $$=id=>document.getElementById(id),E=s=>{try{return esc(String(s))}catch(e){return String(s).replace(/[&<>"']/g,'')}};
const N=n=>{try{return fmt(n)}catch(e){return String(n)}};
const NY_S=Date.UTC(2026,11,23,17,0,0),NY_E=Date.UTC(2027,0,5,16,59,59),NY_T=Date.UTC(2026,11,31,17,0,0),NY_CE=NY_E+14*864e5,NY_PRE=Date.UTC(2026,11,16,17,0,0);
const on=()=>{const t=Date.now();return t>=NY_S&&t<=NY_E};
const vis=()=>{const t=Date.now();return t>=NY_PRE&&t<=NY_CE};
const alive=()=>!!(typeof S!=='undefined'&&S&&S.alive);
const online=()=>typeof onlineOK!=='undefined'&&onlineOK;

// ---------- กรอบรางวัล (ซ่อนจากร้าน side:'h') ----------
const FR=[['f_ny1','กรอบพลุแรกของปี','sparkle','#e8b830','#ff5a3a','#3a0e08','#fff2c0','🎆','เป้ารวม 1,000 ชีวิต · อีเวนต์ข้ามปี 2027'],
 ['f_ny2','กรอบฟ้าข้ามปี','sparkle shift','#4a7aff','#ffd56a','#0a1238','#e8f0ff','🌠','เป้ารวม 5,000 ชีวิต · อีเวนต์ข้ามปี 2027'],
 ['f_ny3','กรอบเคานต์ดาวน์ 2027','spin halo orbit sparkle star corner badge','#ff4ad0','#ffe26a','#1a0630','#fff0ff','🎇','เป้ารวม 20,000 ชีวิต · อีเวนต์ข้ามปี 2027']];
try{FR.forEach(([id,n,ty,c1,c2,c3,pc,bd,d])=>{if(!FRAMES.some(f=>f.id===id))FRAMES.push({id,n,side:'h',c:0,ty,c1,c2,c3,pc,bd,d})})}catch(e){}
function ownSync(g){try{const d=frGet();let ch=0;(g||[]).forEach(x=>{const i=x.i||x;if((x.got==null||x.got)&&/^f_ny[1-3]$/.test(i)&&!d.own.includes(i)){d.own.push(i);ch=1}});if(ch)frSet(d)}catch(e){}}

// ---------- ข้อมูลจากเซิร์ฟเวอร์ ----------
let INF=null,INFt=0;
async function info(force){if(!online())return INF;if(!force&&INF&&Date.now()-INFt<30000)return INF;try{const j=await api('nyget');if(j&&j.g){INF=j;INFt=Date.now();ownSync(j.g)}}catch(e){}return INF}

// ---------- หน้าอีเวนต์ ----------
const GK=[['ยา','💊','ฟื้นพลังชีวิต'],['ตำรา','📜','พลังเพิ่มเล็กน้อย'],['เงิน','💰','เงินก้อนเล็ก'],['ของที่ระลึก','🎐','ความสุขเพิ่ม']];
let gk='ยา';
function cd(){const t=NY_T-Date.now();if(t<=0)return Date.now()<=NY_E?'🎉 สวัสดีปีใหม่ 2027':'อีเวนต์จบแล้ว';const d=Math.floor(t/864e5),h=Math.floor(t%864e5/36e5),m=Math.floor(t%36e5/6e4);return `⏳ อีก ${d?d+' วัน ':''}${h} ชม. ${m} นาที ถึงปีใหม่`}
function frPrev(id){try{return frWrap(`<span class="frph">🙂</span>`,id)}catch(e){return'🖼️'}}
function html(j){const n=j?j.n:0,G=j?j.g:[{n:1000,i:'f_ny1'},{n:5000,i:'f_ny2'},{n:20000,i:'f_ny3'}];const nx=G.find(x=>n<x.n),pct=nx?Math.min(100,n/nx.n*100):100;
 const pre=Date.now()<NY_S,canC=j&&j.p&&G.some(x=>n>=x.n&&!x.got)&&Date.now()<=NY_CE;
 return `<button class="xbtn" onclick="closeM()">✕</button><div class="nyH"><div class="t">🎆 ข้ามปี 2027</div><div class="s">${pre?'เริ่ม 24 ธ.ค. 00:00 · ถึง 5 ม.ค.':'24 ธ.ค. – 5 ม.ค. · ทุกโลก'}</div><div class="c">${cd()}</div></div>
 <h5>🌏 เป้ารวมทั้งเว็บ — ชีวิตที่จบช่วงอีเวนต์</h5>
 <div class="nyG"><div class="bar"><i style="width:${pct}%"></i></div><b>${N(n)}${nx?' / '+N(nx.n):''}</b> ชีวิต</div>
 ${G.map((x,i)=>{const f=FR[i];const ok=n>=x.n;return`<div class="nyR ${ok?'ok':''}"><div class="pv">${frPrev(x.i)}</div><div><b>${f[1]}</b><small>${N(x.n)} ชีวิต · ${ok?(x.got?'✅ ได้รับแล้ว':'🎁 ปลดแล้ว'):'ยังไม่ถึง'}</small></div></div>`}).join('')}
 <p class="tag2">${j?j.p?'✅ คุณร่วมอีเวนต์แล้ว — ได้กรอบทุกขั้นที่ทั้งเว็บทำสำเร็จ':'ยังไม่ได้ร่วม — จบชีวิต 1 ชีวิตช่วงอีเวนต์ (โลกไหนก็ได้) เพื่อร่วมและรับรางวัล':'ต่อออนไลน์เพื่อดูเป้ารวม'}</p>
 ${canC?`<button class="pbtn" style="width:100%" onclick="nyClaim(this)">🎁 รับกรอบที่ปลดแล้ว</button>`:''}
 <h5 style="margin-top:12px">🎁 ฝากของขวัญข้ามชาติ</h5>
 <p class="tag2">ของขวัญจะไปโผล่ในชีวิตของผู้เล่นจริงคนอื่นแบบสุ่ม พร้อมข้อความของคุณ · วันละ 1 ชิ้น</p>
 <div class="nyK">${GK.map(k=>`<button class="${k[0]===gk?'on':''}" onclick="nyGk('${k[0]}')">${k[1]} ${k[0]}<small>${k[2]}</small></button>`).join('')}</div>
 <input id="nyMsg" maxlength="80" placeholder="ข้อความสั้นๆ ถึงคนแปลกหน้าในชาติหน้า" class="nyIn">
 <button class="gbtn" style="width:100%;margin-top:6px" onclick="nyGift(this)" ${on()?'':'disabled'}>${on()?'📨 ฝากของขวัญ':'ฝากได้ช่วงอีเวนต์'}</button>
 <p class="tag2" style="margin-top:8px">ทุกโลกมีเหตุการณ์ปีใหม่ชีวิตละครั้งช่วงอีเวนต์ · เที่ยงคืนวันที่ 1 ม.ค. ใครเปิดเกมอยู่จะเห็นพลุพร้อมกัน</p>`}
window.nyOpen=async function(){modal(html(INF),'ny27');const j=await info(true);if(modalOpen&&$$('modal').dataset.k==='ny27'){const v=($$('nyMsg')||{}).value||'';modal(html(j),'ny27');const i=$$('nyMsg');if(i)i.value=v}};
window.nyGk=function(k){gk=k;document.querySelectorAll('.nyK button').forEach(b=>b.classList.toggle('on',b.textContent.includes(k)))};
window.nyClaim=async function(b){if(b)b.disabled=true;try{const j=await api('nyclaim',{});if(j&&j.ok){ownSync(j.got);toast('🎁 ได้รับกรอบแล้ว — สวมได้ที่ 👤 โปรไฟล์');island({big:1,pri:1,ic:'🎆',h:'รับกรอบข้ามปีแล้ว',t:j.got.map(x=>(FR.find(f=>f[0]===x)||[0,x])[1]).join(' · '),kind:'rainbow',ms:5000})}else toast({nop:'ต้องจบชีวิต 1 ชีวิตช่วงอีเวนต์ก่อน',goal:'ทั้งเว็บยังไม่ถึงเป้าแรก',closed:'หมดเวลารับแล้ว'}[j&&j.err]||'รับไม่สำเร็จ')}catch(e){toast('ต่อเซิร์ฟเวอร์ไม่ได้ ลองใหม่อีกครั้ง')}nyOpen()};
window.nyGift=async function(b){const m=(($$('nyMsg')||{}).value||'').trim();if([...m].length<2)return toast('เขียนข้อความสักหน่อยนะ');if(b)b.disabled=true;
 try{const j=await api('nygift',{m,k:gk,n:(S&&S.name)||''});if(j&&j.ok){toast('📨 ฝากของขวัญแล้ว จะไปถึงใครสักคนในชาติหน้า');const i=$$('nyMsg');if(i)i.value=''}else toast({rate:'วันนี้ฝากไปแล้ว พรุ่งนี้มาใหม่นะ',short:'ข้อความสั้นไป',closed:'อีเวนต์ยังไม่เปิด/จบแล้ว'}[j&&j.err]||'ฝากไม่สำเร็จ')}catch(e){toast('ต่อเซิร์ฟเวอร์ไม่ได้ ลองใหม่อีกครั้ง')}if(b)b.disabled=false};

// ---------- เหตุการณ์ปีใหม่ทุกโลก (ชีวิตละครั้ง) ----------
function wk(){try{if(S.beastMode&&!S.beastMode.human)return'beast';const M=S.mw;if(M){if(M.sky)return'sky';if(M.fog)return'fog';if(M.fan)return'fan';return'mw'}if(S.ch==='soul')return'soul';if(S.xian)return'xian'}catch(e){}return'murim'}
const TX={murim:['🏮 คืนข้ามปีของยุทธภพ','โคมแดงแขวนเต็มถนน ประทัดดังทั้งหมู่บ้าน สำนักเปิดประตูให้ชาวบ้านเข้ามาร่วมงาน'],
 xian:['🌠 ฝนดาวข้ามปี','ฟ้าเหนือยอดเขาโปรยดาว ศิษย์ทั้งนิกายจุดประทัดวิญญาณ กลิ่นธูปลอยขึ้นไปถึงเมฆ'],
 soul:['⭕ เทศกาลวิญญาณยุทธ์ข้ามปี','ทั้งเมืองปล่อยดวงจิตออกมาเล่นกลางลานกว้าง แสงวงแหวนหลากสีลอยเต็มฟ้า'],
 mw:['🎆 เคานต์ดาวน์กลางเมือง','คนแน่นจนขยับไม่ได้ จอใหญ่นับถอยหลัง มือถือทุกเครื่องยกขึ้นพร้อมกัน'],
 sky:['🌠 ฝนดาวตกคืนข้ามปี','ปี 2054 คนรอดชีวิตยังมาดูดาวตกด้วยกัน ทั้งที่ดาวตกเคยทำลายโลกมาแล้ว'],
 fog:['🕰️ หอนาฬิกาตีบอกปีใหม่','หมอกจางลงหนึ่งคืนต่อปี เสียงระฆังหอนาฬิกาดังข้ามเมือง ทุกคนเงยหน้าพร้อมกัน'],
 fan:['✨ เทศกาลโคมเวทมนตร์','จอมเวททั้งเมืองปล่อยโคมแสงขึ้นฟ้า แต่ละดวงมีคำอธิษฐานของคนหนึ่งคนอยู่ข้างใน'],
 beast:['🌌 แสงไกลจากหมู่บ้าน','ป่าเงียบผิดปกติ เสียงตูมตามไกลๆ ฟ้าตรงขอบเขาสว่างเป็นสีๆ พวกมนุษย์กำลังฉลองอะไรบางอย่าง']};
const add=(k,v)=>{try{if(typeof S[k]==='number'&&isFinite(S[k]))S[k]+=v}catch(e){}};
function boon(kind){try{if(kind==='ยา'){if(typeof S.hp==='number'&&typeof S.maxHp==='number')S.hp=Math.min(S.maxHp,S.hp+Math.max(1,Math.round(S.maxHp*.25)));else add('happy',5)}
 else if(kind==='ตำรา'){if(typeof S.power==='number')S.power+=Math.max(1,Math.round(S.power*.02));else add('fame',20)}
 else if(kind==='เงิน'){if(typeof S.money==='number')S.money+=Math.max(100,Math.round(Math.abs(S.money)*.03))}
 else add('happy',6)}catch(e){}}
async function gift(){if(!online()||!alive())return;let j=null;try{j=await api('nygget')}catch(e){}const g=j&&j.g;if(!g||!alive())return;const k=GK.find(x=>x[0]===g.k)||GK[3];boon(g.k);
 try{log(`🎁 <b>ของขวัญข้ามชาติจาก ${E(g.n)}</b> (ผู้เล่นจริง): ${k[1]} ${E(g.k)} — “${E(g.m)}”`,'epic',1)}catch(e){}
 try{island({big:1,ic:'🎁',h:`ของขวัญจาก ${g.n}`,t:`${k[1]} ${g.k} · “${g.m}”`,kind:'gold',ms:6000,btns:[{t:'ฝากต่อให้คนอื่น',f:()=>nyOpen()}]})}catch(e){}}
function fire(){if(!alive()||S._ny27||!on())return;if(S.age<6||modalOpen||(choice&&choice._cur))return;if(S.daily)return;
 S._ny27=1;const w=wk(),T=TX[w]||TX.murim;
 const done=(t,f)=>{try{f()}catch(e){}try{log(t,'epic',1)}catch(e){}setTimeout(gift,1500)};
 choice(T[0],T[1]+'<br><small>🎆 อีเวนต์ข้ามปี 2027 · ชีวิตนี้ได้ครั้งเดียว</small>',[
  {t:'🎆 ไปร่วมงานกับผู้คน',s:'ชื่อเสียงและความสุขเพิ่ม',f(){done('🎆 ข้ามปีท่ามกลางผู้คน เสียงหัวเราะดังจนถึงเช้า',()=>{add('fame',30);add('happy',8)})}},
  {t:'🕯️ อยู่เงียบๆ ทบทวนปีที่ผ่านมา',s:'จิตนิ่ง พลังเพิ่มเล็กน้อย',f(){done('🕯️ คืนข้ามปีที่เงียบที่สุด แต่คุณเข้าใจตัวเองมากขึ้น',()=>{if(typeof S.power==='number')S.power+=Math.max(1,Math.round(S.power*.03));add('qi',1);add('happy',4)})}},
  {t:'🙏 อธิษฐานขอพรปีใหม่',s:'ฟ้าอาจตอบรับ',f(){const ok=Math.random()<.6;done(ok?'🙏 คำอธิษฐานถูกได้ยิน — โชคดีตามมาไม่นานหลังจากนั้น':'🙏 อธิษฐานแล้วไม่มีอะไรเกิดขึ้น แต่ใจเบาลง',()=>{if(ok&&typeof S.money==='number')S.money+=Math.max(200,Math.round(Math.abs(S.money)*.05));add('happy',ok?6:3)})}}])}
{const _py=passYear;passYear=function(){const a=S&&S.age;const r=_py.apply(this,arguments);try{if(alive()&&S.age!==a&&on()&&!S._ny27&&Math.random()<.45)setTimeout(()=>{try{fire()}catch(e){}},1200)}catch(e){}return r}}

// ---------- เที่ยงคืน: นับถอยหลัง + พลุ ----------
let fwOn=0;
function fireworks(){if(fwOn)return;fwOn=1;const red=matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const wrap=document.createElement('div');wrap.id='nyFw';wrap.innerHTML='<canvas></canvas><div class="msg">สวัสดีปีใหม่ 2027</div>';document.body.appendChild(wrap);
 const cv=wrap.querySelector('canvas'),cx=cv.getContext('2d');const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener('resize',rs);
 const P=[],C=['#ffd56a','#ff5a7a','#7ad0ff','#a8ff8a','#ff9ae8','#ffffff'];let t0=performance.now(),last=0;
 const burst=()=>{const x=cv.width*(.15+Math.random()*.7),y=cv.height*(.12+Math.random()*.4),c=C[Math.random()*C.length|0];for(let i=0;i<60;i++){const a=Math.PI*2*i/60,v=1.5+Math.random()*3.2;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c})}};
 const step=now=>{const el=now-t0;if(el>14000){wrap.classList.add('bye');setTimeout(()=>{wrap.remove();fwOn=0},700);return}
  if(!red&&now-last>420&&el<12000){burst();if(Math.random()<.5)burst();last=now}
  cx.fillStyle='rgba(0,0,0,.18)';cx.fillRect(0,0,cv.width,cv.height);
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.04;p.vx*=.985;p.l-=.012;if(p.l<=0){P.splice(i,1);continue}cx.globalAlpha=p.l;cx.fillStyle=p.c;cx.fillRect(p.x,p.y,3,3)}cx.globalAlpha=1;requestAnimationFrame(step)};
 requestAnimationFrame(step);try{vib([60,40,60])}catch(e){}
 try{island({big:1,pri:1,ic:'🎆',h:'สวัสดีปีใหม่ 2027',t:'ขอให้ทุกชาติของคุณเป็นนิยายที่ดี',kind:'rainbow',ms:7000})}catch(e){}}
let cdEl=null;
setInterval(()=>{try{const t=NY_T-Date.now();
 if(t>0&&t<=10500){if(!cdEl){cdEl=document.createElement('div');cdEl.id='nyCd';document.body.appendChild(cdEl)}cdEl.textContent=Math.ceil(t/1000)}
 else if(cdEl){cdEl.remove();cdEl=null}
 if(t<=0&&t>-90000&&!LS.get('murim_ny27fw',0)){LS.set('murim_ny27fw',1);fireworks()}}catch(e){}},250);

// ---------- ทางเข้า: ป้ายหน้าแรก + ปุ่มในเมนู ----------
setInterval(()=>{try{const ti=$$('title');let b=$$('tNy');if(!vis()||!ti||getComputedStyle(ti).display==='none'){if(b)b.remove();return}
 if(!b){b=document.createElement('button');b.id='tNy';b.type='button';b.onclick=()=>nyOpen()}{const ts=$$('titleSub'),sub=ts&&ts.closest('.big')||ts;if(sub){if(sub.nextElementSibling!==b)sub.insertAdjacentElement('afterend',b)}else if(b.parentElement!==ti)ti.appendChild(b)}
 const t=Date.now()<NY_S?`🎆 ข้ามปี 2027 · เริ่มอีก ${Math.ceil((NY_S-Date.now())/864e5)} วัน`:Date.now()<=NY_E?`🎆 ข้ามปี 2027 · ${INF?N(INF.n)+' ชีวิต':'ร่วมเลย'}`:'🎁 รับกรอบข้ามปี';if(b.textContent!==t)b.textContent=t}catch(e){}},2000);
{const _om=openMenu;openMenu=function(){const r=_om.apply(this,arguments);try{if(vis()){const m=$$('modal');if(m&&!m.querySelector('.nyB')){const b=document.createElement('button');b.className='gbtn nyB';b.style.cssText='width:100%;margin-top:6px';b.setAttribute('onclick','closeM();nyOpen()');b.innerHTML='🎆 อีเวนต์ข้ามปี 2027<small>เป้ารวมทั้งเว็บ · ฝากของขวัญ</small>';const g=m.querySelector('.mgrid')||m;g.appendChild(b)}}}catch(e){}return r}}
if(vis())setTimeout(()=>info(),4000);

const css=document.createElement('style');css.textContent=`
.nyH{margin:4px 0 10px;padding:16px 14px;border-radius:16px;text-align:center;color:#fff3d0;background:radial-gradient(120% 120% at 50% 0,#3a1a6a,#120a28 70%);border:1.5px solid #ffd56a88;box-shadow:inset 0 0 30px #ff5ad022}
.nyH .t{font:800 24px 'Kanit',sans-serif;letter-spacing:.5px}.nyH .s{font-size:12px;opacity:.8}.nyH .c{margin-top:8px;font-weight:800;color:#ffd56a}
.nyG{display:flex;align-items:center;gap:8px;font-size:13px}.nyG .bar{flex:1;height:10px;border-radius:6px;background:#0004;overflow:hidden;border:1px solid #ffd56a55}.nyG .bar i{display:block;height:100%;background:linear-gradient(90deg,#ff5a7a,#ffd56a)}
.nyR{display:flex;gap:10px;align-items:center;margin:6px 0;padding:6px 8px;border-radius:12px;border:1px solid var(--line,#444);opacity:.75}.nyR.ok{opacity:1;border-color:#ffd56a}.nyR .pv{width:64px;flex:none;display:flex;justify-content:center;transform:scale(.8)}.nyR small{display:block;opacity:.8}
.nyK{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0}.nyK button{font:inherit;font-size:13px;font-weight:700;padding:7px 6px;border-radius:10px;border:1.5px solid var(--line,#555);background:transparent;color:inherit;cursor:pointer}.nyK button small{display:block;font-weight:400;opacity:.7;font-size:11px}.nyK button.on{border-color:#ffd56a;background:#ffd56a22}
.nyIn{width:100%;box-sizing:border-box;padding:9px 10px;border-radius:10px;font:inherit}
#tNy{display:block;margin:8px auto 4px;position:relative;z-index:6;font:inherit;font-size:12px;font-weight:800;color:#fff3d0;background:linear-gradient(180deg,#5a2a9a,#2a1050);border:2px solid #ffd56a;border-radius:12px;padding:6px 11px;box-shadow:0 3px 0 #1a0838,0 0 14px #ff5ad055;cursor:pointer}
#nyCd{position:fixed;inset:0;z-index:99998;display:grid;place-items:center;pointer-events:none;font:900 min(40vw,220px) 'Kanit',sans-serif;color:#ffd56a;text-shadow:0 0 30px #ff5a7a,0 6px 0 #3a1a6a;background:radial-gradient(circle,#0006,transparent 70%)}
#nyFw{position:fixed;inset:0;z-index:99999;pointer-events:none;transition:opacity .7s}#nyFw.bye{opacity:0}#nyFw canvas{position:absolute;inset:0;width:100%;height:100%}
#nyFw .msg{position:absolute;left:0;right:0;top:38%;text-align:center;font:900 min(10vw,56px) 'Kanit',sans-serif;color:#fff3d0;text-shadow:0 0 18px #ff5ad0,0 4px 0 #3a1a6a;animation:nyIn 1s ease-out}
@keyframes nyIn{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}
`;document.head.appendChild(css);
window._ny27={on,vis,info,fire,fireworks,html,NY_S,NY_E,NY_T};
})()}catch(e){console.error('ny27',e)}
wReady('ny27');
