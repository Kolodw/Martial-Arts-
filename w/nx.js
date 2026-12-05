// ============================================================
// /w/nx.js 🎁 ชุดอัปเดต ธ.ค. รอบ 2 (ทุกโลก · BLOCK 337 · ใช้จุดเกาะ H ไม่ห่อฟังก์ชันกลาง)
//  🕰️ ธงเวลาจริงให้ evp-nx.js: S.edf.rtN/rtA/rtM/rtD/rtF/rtW (ตั้งใหม่ทุกปีจากนาฬิกาเครื่องผู้เล่น) · nyx = ช่วงปีใหม่
//  ❄️ หิมะ+พลุเล็กบนจอช่วง 17 ธ.ค.–5 ม.ค. (LS murim_nxsnow=0 ปิด · ปิดเองถ้าตั้งลดการเคลื่อนไหว/ปิดอนิเมชัน fx2)
//  🧨 กรอบจำกัดเวลา f_ny0 (เลือกเรื่องลับปีใหม่ nyx_*) · 🦄 f_rare (เลือกทางที่คนเลือก ≤8% ครบ 10 ครั้ง · LS murim_nxrare) · 📖 f_glitch (เจอนิยายพัง)
//  🦄 ทางที่แทบไม่มีใครเดิน: ฟังผลโพลจาก fx2.js (event nx:chv) · นับต่อชีวิต S._nxr
//  📖 นิยายพัง: ชีวิตละ ~1/70 (การันตีภายใน 110 ชีวิต · LS murim_nxgl) · S._nxg {at,done} · ตัวละครจำชื่อชีวิตก่อนได้
//  ✨ ช่วงเวลาใหญ่: หน้าทะลวงขั้น (rlm) แสงวาบ+จอสั่น+มือถือสั่น · บันทึกระดับตำนาน (myth) แสงเบาๆ
//  🃏 การ์ดชีวิต: ทุกชีวิตที่จบ → LS murim_lcard (≤200) ระดับ ธรรมดา/หายาก/ตำนาน (เทียบกับชีวิตของตัวเอง)/ลับ · nxAlbum() · แชร์เป็นรูป
//  🪦 คำจารึกบนหลุม: ช่องเขียนในหน้าตอนจบ → api castep · บท R.tomb ใน cast.js ให้ผู้เล่นคนอื่นเจอหลุมพร้อมคำจารึก
// ============================================================
try{(()=>{if(window._nx)return;window._nx=1;
const $$=id=>document.getElementById(id);
const E=s=>{try{return esc(String(s==null?'':s))}catch(e){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}};
const LSg=(k,d)=>{try{const v=LS.get(k,d);return v==null?d:v}catch(e){return d}},LSs=(k,v)=>{try{LS.set(k,v)}catch(e){}};
const alive=()=>{try{return!!(S&&S.alive)}catch(e){return false}};
const busy=()=>{try{return!!(choice._cur||modalOpen)}catch(e){return true}};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const fxOn=()=>!RM()&&LSg('murim_fx2',1)!==0;
const lg=(h,c)=>{try{log(h,c||'epic',1)}catch(e){}};
const tst=t=>{try{toast(t)}catch(e){}};
const isl=o=>{try{island(o)}catch(e){tst(o.h+' · '+o.t)}};
// เวลาไทย (ใช้กับช่วงอีเวนต์) · เวลาเครื่องผู้เล่น (ใช้กับเหตุการณ์เวลาจริง)
const TH=()=>{const d=new Date(Date.now()+7*36e5);return{m:d.getUTCMonth()+1,d:d.getUTCDate()}};
const md=()=>{const t=TH();return t.m*100+t.d};
const nyOn=()=>{const v=md();return v>=1224||v<=105};
const snowOn=()=>{const v=md();return v>=1217||v<=105};
const moon=()=>((Date.now()-947182440000)/864e5/29.530588853)%1;

// ---------------------------------------------------------------- โลก
const WM={murim:['🗡️','ยุทธภพ','#c0503a'],xian:['☁️','เซียน','#4f7fe0'],god:['🌟','ภพเทพ','#d8a52a'],soul:['⭕','วิญญาณยุทธ์','#9b59b6'],loop:['🔁','ผู้ย้อนกาล','#1aa58a'],
 mw:['🏙️','ยุคปัจจุบัน','#2fae6b'],sky:['🌌','ทะลุฟ้าดารา','#3a5ae0'],fog:['🕰️','นครม่านหมอก','#6f7f8a'],beast:['🐺','สัตว์อสูร','#c8651c'],fan:['✨','แฟนตาซี','#d8428a']};
const CHN={hell:'นรก 100 ชั้น',short:'ชีวิตสั้น',junk:'ขยะสวรรค์',regress:'ย้อนกาล'};
function wk(){try{if(S.beastMode&&!S.beastMode.human)return'beast';const M=S.mw;if(M){if(M.sky)return'sky';if(M.fog)return'fog';if(M.fan)return'fan';return'mw'}if(S.ch==='soul')return'soul';if(S.ch==='regress')return'loop';if(S.god)return'god';if(S.xian)return'xian'}catch(e){}return'murim'}

// ---------------------------------------------------------------- กรอบรางวัล
const FR=[['f_ny0','กรอบประทัดข้ามปี 2570','sparkle','#ff4a3a','#ffd040','#2a0606','#ffe8a0','🧨','เรื่องลับช่วงปีใหม่ 2570 · ได้แค่ช่วงนี้'],
 ['f_rare','กรอบผู้เดินทางที่ไม่มีใครเดิน','sparkle shift','#7ad0ff','#ffd56a','#08142a','#e8f6ff','🦄','เลือกทางที่ผู้เล่นเลือกไม่ถึง 8% ครบ 10 ครั้ง'],
 ['f_glitch','กรอบนิยายพัง','spin sparkle','#b06aff','#3affc8','#0a0418','#f0e8ff','📖','เจอบทที่นิยายพัง']];
try{FR.forEach(([id,n,ty,c1,c2,c3,pc,bd,d])=>{if(!FRAMES.some(f=>f.id===id))FRAMES.push({id,n,side:'h',c:0,ty,c1,c2,c3,pc,bd,d})})}catch(e){}
function giveFr(id){try{const d=frGet();if(d.own.includes(id))return false;d.own.push(id);frSet(d);const f=FR.find(x=>x[0]===id);if(f)isl({big:1,ic:f[7],h:'ได้กรอบใหม่: '+f[1],t:f[8]+' · ใส่ได้ที่ 🖼️ กรอบรูป',kind:'gold',ms:6500});return true}catch(e){return false}}

// ---------------------------------------------------------------- 🕰️ ธงเวลาจริง + ปีใหม่
function flags(){if(!alive())return;try{const d=new Date(),h=d.getHours(),p=moon(),f={rtN:h>=1&&h<5,rtA:h>=5&&h<7,rtM:Math.abs(p-.5)<.035,rtD:p<.035||p>.965,rtF:d.getDay()===5&&d.getDate()===13,rtW:d.getDay()===0||d.getDay()===6,nyx:nyOn()};
 S.edf=S.edf||{};for(const k in f){if(f[k])S.edf[k]=1;else delete S.edf[k]}}catch(e){}}
H.on('year','nx-rt',flags,{p:-5});H.on('life','nx-rt',flags);
const NYX=['🧧 ซองแดงจากคนที่ไม่อยู่แล้ว','🧨 ประทัดดอกที่ 108','🕛 เที่ยงคืนที่ไม่ยอมจบ','🏮 โคมที่ลอยกลับลงมา'];
H.on('picked','nx-ny',({title})=>{const t=String(title||'');if(nyOn()&&NYX.some(x=>t.indexOf(x)===0))setTimeout(()=>giveFr('f_ny0'),900)});

// ---------------------------------------------------------------- ❄️ หิมะ + พลุเล็ก
let SN=null;
function snow(){const want=snowOn()&&fxOn()&&LSg('murim_nxsnow',1)!==0;if(!want){if(SN){SN.c.remove();SN=null}return}if(SN)return;
 const c=document.createElement('canvas');c.id='nxSnow';document.body.appendChild(c);const x=c.getContext('2d');let W=0,Hh=0,dpr=Math.min(2,window.devicePixelRatio||1);
 const fit=()=>{W=innerWidth;Hh=innerHeight;c.width=W*dpr;c.height=Hh*dpr;x.setTransform(dpr,0,0,dpr,0,0)};fit();addEventListener('resize',fit);
 const F=[];for(let i=0;i<26;i++)F.push({x:Math.random()*W,y:Math.random()*Hh,r:.8+Math.random()*1.9,s:.25+Math.random()*.55,o:Math.random()*6.28});
 const B=[];let nb=Date.now()+5000;
 SN={c};const loop=t=>{if(!SN||SN.c!==c)return;if(document.hidden){setTimeout(()=>requestAnimationFrame(loop),1000);return}setTimeout(()=>requestAnimationFrame(loop),40);x.clearRect(0,0,W,Hh);
  x.fillStyle='#ffffff';for(const f of F){f.y+=f.s;f.o+=.02;f.x+=Math.sin(f.o)*.35;if(f.y>Hh+4){f.y=-4;f.x=Math.random()*W}x.globalAlpha=.55;x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fill()}
  if(nyOn()&&Date.now()>nb){nb=Date.now()+rnd(7000,14000);const bx=W*(.15+Math.random()*.7),by=Hh*(.08+Math.random()*.18),col=['#ffd040','#ff5a7a','#7ad0ff','#9aff8a','#ff9a3a'][rnd(0,4)];for(let i=0;i<22;i++){const a=i/22*6.283,v=1+Math.random()*1.6;B.push({x:bx,y:by,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:col})}}
  for(let i=B.length-1;i>=0;i--){const b=B[i];b.x+=b.vx;b.y+=b.vy;b.vy+=.025;b.l-=.018;if(b.l<=0){B.splice(i,1);continue}x.globalAlpha=b.l*.8;x.fillStyle=b.c;x.fillRect(b.x,b.y,2,2)}
  x.globalAlpha=1};requestAnimationFrame(loop)}
setTimeout(snow,1500);setInterval(snow,60000);
window.nxSnowToggle=function(){const v=LSg('murim_nxsnow',1)!==0?0:1;LSs('murim_nxsnow',v);snow();tst(v?'❄️ เปิดหิมะปีใหม่':'ปิดหิมะปีใหม่แล้ว')};

// ---------------------------------------------------------------- 🦄 ทางที่แทบไม่มีใครเดิน
addEventListener('nx:chv',ev=>{try{const d=ev.detail||{};if(!alive()||d.tot<20||d.pc>8)return;S._nxr=(S._nxr||0)+1;const n=(+LSg('murim_nxrare',0)||0)+1;LSs('murim_nxrare',n);
 lg(`🦄 <b>ทางที่แทบไม่มีใครเดิน</b> — มีผู้เล่นแค่ ${d.pc}% ที่เลือกแบบคุณ <small>(สะสม ${n} ครั้ง${n<10?` · ครบ 10 ได้กรอบพิเศษ`:''})</small>`,'myth');if(n>=10)giveFr('f_rare')}catch(e){}});

// ---------------------------------------------------------------- ✨ ช่วงเวลาใหญ่
let fxT=0;
function flash(kind){if(!fxOn())return;const n=Date.now();if(n-fxT<2500&&kind!=='rlm')return;fxT=n;const d=document.createElement('div');d.className='nxFl nxFl-'+kind;document.body.appendChild(d);setTimeout(()=>d.remove(),1200);
 if(kind==='rlm'){const g=$$('game');if(g){g.classList.remove('nxShk');void g.offsetWidth;g.classList.add('nxShk');setTimeout(()=>g.classList.remove('nxShk'),600)}try{navigator.vibrate&&navigator.vibrate([30,40,90])}catch(e){}}}
try{const m=$$('modal');if(m)new MutationObserver(()=>{try{if(m.dataset.k==='rlm'&&!m._nxR){m._nxR=1;flash('rlm')}else if(m.dataset.k!=='rlm')m._nxR=0}catch(e){}}).observe(m,{attributes:true,attributeFilter:['data-k'],childList:true})}catch(e){}
H.filter('feed','nx-fx',a=>{try{if(a&&a.cls==='myth'&&alive())setTimeout(()=>flash('myth'),50)}catch(e){}return a});

// ---------------------------------------------------------------- 📖 นิยายพัง
const GL='█▓▒░ʬ҉ͥ¿';
const gx=s=>[...String(s)].map(c=>c!==' '&&Math.random()<.13?`<span class="nxGx" data-c="${E(c)}">${GL[rnd(0,GL.length-1)]}</span>`:E(c)).join('');
H.on('life','nx-gl',()=>{try{const g=LSg('murim_nxgl',{n:0,got:0})||{n:0,got:0};g.n=(g.n|0)+1;let arm=Math.random()<1/70||g.n>=110;if(arm){g.n=0;S._nxg={at:(S.age|0)+rnd(14,40)}}LSs('murim_nxgl',g)}catch(e){}});
H.on('year','nx-gl',()=>{const g=S._nxg;if(!g||g.done||(S.age|0)<g.at)return;setTimeout(()=>{try{if(!alive()||busy()||S._nxg.done)return;glitch()}catch(e){console.error('nx glitch',e)}},900)});
function glitch(){S._nxg.done=1;S._nxgs=1;const C=cards(),pv=C[0],pn=pv?pv.n:'คนก่อนหน้าคุณ',pw=pv&&WM[pv.w]?WM[pv.w][1]:'อีกเรื่องหนึ่ง',me=String(S.name||'คุณ');
 document.body.classList.add('nxGlB');setTimeout(()=>document.body.classList.remove('nxGlB'),2600);try{navigator.vibrate&&navigator.vibrate([20,30,20,30,60])}catch(e){}
 const tx=`${gx('ตัวหนังสือในบทนี้เริ่มเลื่อนออกจากบรรทัด')}<br>${gx('คนแปลกหน้าที่เดินสวนกันหยุดกึก หันมามองตรงๆ — ไม่ใช่มองคุณ แต่มองทะลุไปข้างหลังคุณ')}<br><br>"…${E(me)}? ${gx('ไม่ใช่สิ')} เมื่อกี้เจ้ายังชื่อ「${E(pn)}」อยู่เลยนี่ ตอนที่อยู่ใน${E(pw)}"<br><small class="nxGlS">📖 บทที่ ██ · หน้านี้ไม่ควรถูกเขียน</small>`;
 choice(`📖 ${gx('นิยายพัง')}`,tx,[
  {t:'ถามกลับว่า "เจ้าเป็นใคร"',s:'ปัญญา',f(){if(typeof S.int==='number')S.int+=8;lg(`📖 "ข้าเป็นตัวประกอบ" มันตอบ "ทุกชาติข้าเห็นเจ้าเดินผ่าน แต่ไม่เคยมีใครหันมามองข้าเลย ${E(pn)} ก็ไม่เคย" แล้วตัวอักษรก็เรียงกลับเข้าที่ <small>(🧠 ปัญญา +8)</small>`,'myth');done()}},
  {t:'คว้าปากกาเขียนบรรทัดนี้ใหม่เอง',s:'พลังพุ่ง',f(){let t='';if(typeof S.power==='number'){const d=Math.max(1,Math.round(S.power*.12));S.power+=d;t=' <small>(⚡ +12%)</small>'}lg(`📖 คุณเขียนทับบรรทัดที่หายไปด้วยมือตัวเอง หมึกยังไม่ทันแห้ง ร่างกายก็ร้อนวูบเหมือนเพิ่งเกิดใหม่${t}`,'myth');done()}},
  {t:'ปิดหนังสือ แล้วเปิดใหม่',s:'ฟื้นตัว',f(){try{if(typeof S.maxHp==='number')S.hp=S.maxHp;if(typeof S.happy==='number')S.happy+=8}catch(e){}lg('📖 พอเปิดใหม่ ทุกอย่างเหมือนเดิมทุกอย่าง ยกเว้นมุมกระดาษหน้านี้ที่ถูกพับไว้ <small>(❤️ ฟื้นเต็ม)</small>','myth');done()}}]);
 function done(){const g=LSg('murim_nxgl',{n:0,got:0})||{};g.got=(g.got|0)+1;LSs('murim_nxgl',g);setTimeout(()=>giveFr('f_glitch'),700)}}
window._nxGlitch=()=>{if(!alive())return;S._nxg={at:0};glitch()};

// ---------------------------------------------------------------- 🃏 การ์ดชีวิต
const RK={com:['ธรรมดา','#8a8f9a'],rare:['หายาก','#4fa3ff'],leg:['ตำนาน','#ffc845'],sec:['ลับ','#c07aff']};
const cards=()=>{const v=LSg('murim_lcard',[]);return Array.isArray(v)?v:[]};
function record(){try{if(!S||S._nxc||S.alive)return;S._nxc=1;let sc=0;try{sc=typeof lifeScore==='function'?+lifeScore()||0:0}catch(e){}
 let ep='';try{ep=typeof epithet==='function'?String(epithet()||''):''}catch(e){}
 const C=cards(),w=wk(),c={id:Date.now().toString(36),n:String(S.name||'นิรนาม').slice(0,24),w,ch:CHN[S.ch]||'',a:S.age|0,ep:ep.replace(/<[^>]+>/g,'').slice(0,30),c:String(S.deathCause||'').replace(/<[^>]+>/g,'').slice(0,60),sc,fm:Math.round(+S.fame||0),t:Date.now()};
 if(S._nxgs||(S._nxr|0)>=3)c.r='sec';else if(C.length>=6){const p=C.filter(x=>(x.sc||0)<sc).length/C.length;c.r=p>=.9?'leg':p>=.65?'rare':'com'}else c.r=(c.a>=80||c.fm>=1000)?'rare':'com';
 C.unshift(c);LSs('murim_lcard',C.slice(0,200));return c}catch(e){console.error('nx card',e)}}
H.on('death','nx-card',()=>{const c=record();if(!c)return;try{navigator.vibrate&&fxOn()&&navigator.vibrate(120)}catch(e){}let k=0;const iv=setInterval(()=>{if(endPanel(c)||++k>60)clearInterval(iv)},1500)});
function cardHtml(c,big){const m=WM[c.w]||WM.murim,r=RK[c.r]||RK.com;return`<div class="nxC${big?' nxBig':''}" data-r="${c.r||'com'}" style="--wc:${m[2]};--rc:${r[1]}" ${big?'':`onclick="nxCardView('${c.id}')"`}>
 <div class="nxCt"><span>${m[0]} ${E(m[1])}${c.ch?' · '+E(c.ch):''}</span><em>${r[0]}</em></div><div class="nxCi">${m[0]}</div>
 <b class="nxCn">${E(c.n)}</b>${c.ep?`<i class="nxCe">「${E(c.ep)}」</i>`:''}<div class="nxCa">อายุ ${c.a} ปี${big&&c.fm?` · ชื่อเสียง ${E(typeof kmb==='function'?kmb(c.fm):c.fm)}`:''}</div>${big&&c.c?`<div class="nxCd">${E(c.c)}</div>`:''}</div>`}
let flt='all';
window.nxAlbum=function(f){if(f)flt=f;const C=cards(),ws=[...new Set(C.map(c=>c.w))],L=flt==='all'?C:C.filter(c=>c.w===flt||c.r===flt),cnt=k=>C.filter(c=>c.r===k).length;
 modal(`<button class="xbtn" onclick="closeM()">✕</button><h3>🃏 สมุดการ์ดชีวิต</h3><p class="tag2">ทุกชีวิตที่จบกลายเป็นการ์ด 1 ใบ · ระดับเทียบกับชีวิตอื่นๆ ของคุณเอง · ${C.length} ใบ</p>
 <div class="nxSt">${['leg','sec','rare','com'].map(k=>`<span style="--rc:${RK[k][1]}" onclick="nxAlbum('${k}')"><b>${cnt(k)}</b>${RK[k][0]}</span>`).join('')}</div>
 <div class="nxFt"><button class="${flt==='all'?'on':''}" onclick="nxAlbum('all')">ทั้งหมด</button>${ws.map(w=>`<button class="${flt===w?'on':''}" onclick="nxAlbum('${w}')">${(WM[w]||WM.murim)[0]} ${E((WM[w]||WM.murim)[1])}</button>`).join('')}</div>
 ${L.length?`<div class="nxG">${L.slice(0,120).map(c=>cardHtml(c)).join('')}</div>`:`<p class="tag2" style="text-align:center;padding:24px 0">ยังไม่มีการ์ด · จบชีวิตแรกแล้วการ์ดใบแรกจะมาอยู่ที่นี่</p>`}`,'nxalb')};
window.nxCardView=function(id){const c=cards().find(x=>x.id===id);if(!c)return;
 modal(`<button class="xbtn" onclick="nxAlbum()">✕</button>${cardHtml(c,1)}<div class="nxBt"><button class="gbtn" onclick="nxShare('${c.id}')">📸 แชร์เป็นรูป</button><button class="sysb" onclick="nxAlbum()">◀ กลับสมุด</button></div>`,'nxcard')};
// รูปแชร์ 720×1000
window.nxShare=async function(id){const c=cards().find(x=>x.id===id);if(!c)return;const m=WM[c.w]||WM.murim,r=RK[c.r]||RK.com;
 try{const cv=document.createElement('canvas');cv.width=720;cv.height=1000;const x=cv.getContext('2d');const g=x.createLinearGradient(0,0,0,1000);g.addColorStop(0,'#14101f');g.addColorStop(1,m[2]);x.fillStyle=g;x.fillRect(0,0,720,1000);
  x.strokeStyle=r[1];x.lineWidth=14;x.strokeRect(24,24,672,952);x.lineWidth=3;x.strokeRect(46,46,628,908);x.textAlign='center';x.fillStyle='#fff';
  const F=(s,w)=>`${w||600} ${s}px Mitr, Sarabun, sans-serif`;x.font=F(30);x.globalAlpha=.85;x.fillText(`${m[1]}${c.ch?' · '+c.ch:''}`,360,110);x.globalAlpha=1;
  x.font=F(200,400);x.fillText(m[0],360,360);x.fillStyle=r[1];x.font=F(34);x.fillText(`การ์ดชีวิต · ${r[0]}`,360,450);x.fillStyle='#fff';
  const fit=(t,s,y,w)=>{let z=s;x.font=F(z,w);while(x.measureText(t).width>600&&z>18){z-=2;x.font=F(z,w)}x.fillText(t,360,y)};
  fit(c.n,64,550);if(c.ep)fit(`「${c.ep}」`,34,610,400);fit(`อายุ ${c.a} ปี`,40,690,400);if(c.c){x.globalAlpha=.8;fit(c.c,26,750,300);x.globalAlpha=1}
  x.font=F(28,400);x.globalAlpha=.75;x.fillText('1 ใน นวนิยาย · 1inanovel.com',360,920);x.globalAlpha=1;
  const bl=await new Promise(res=>cv.toBlob(res,'image/png'));const f=new File([bl],'life-card.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'1 ใน นวนิยาย',text:`การ์ดชีวิตของ ${c.n} · 1inanovel.com`}).catch(()=>{});return}
  const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='life-card-'+c.id+'.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);tst('📸 บันทึกรูปการ์ดแล้ว')}catch(e){tst('ทำรูปไม่สำเร็จ')}};
H.on('menu','nx-alb',m=>{try{const g=m&&m.querySelector('.mgrid');if(!g||g.querySelector('.nxMB'))return;const n=cards().length;
 g.insertAdjacentHTML('beforeend',`<button class="opt nxMB" onclick="closeM();nxAlbum('all')">🃏 สมุดการ์ดชีวิต<small>${n?n+' ใบ':'ยังไม่มีการ์ด'}</small></button>`);
 if(snowOn())g.insertAdjacentHTML('beforeend',`<button class="opt nxMB2" onclick="nxSnowToggle();closeM()">❄️ หิมะปีใหม่<small>${LSg('murim_nxsnow',1)!==0?'เปิดอยู่':'ปิดอยู่'}</small></button>`)}catch(e){}});

// ---------------------------------------------------------------- หน้าตอนจบ: การ์ด + คำจารึก
const castOff=()=>!!LSg('murim_castOff',0);
function endPanel(c){try{const e=$$('end');if(!e)return false;if(e.querySelector('.nxEnd'))return true;if(!e.classList.contains('on')||!e.children.length)return false;const d=document.createElement('div');d.className='nxEnd';
 const ep=!castOff()&&typeof onlineOK!=='undefined'&&onlineOK;
 d.innerHTML=`<div class="nxEr">${cardHtml(c)}<div><b>🃏 เก็บเข้าสมุดการ์ดแล้ว</b><small>ใบที่ ${cards().length} · ระดับ ${RK[c.r||'com'][0]}</small><button class="sysb" onclick="nxAlbum('all')">เปิดสมุดการ์ด</button></div></div>
 ${ep?`<div class="nxEp"><label>🪦 จารึกบนหลุมของ ${E(c.n)} <small>ผู้เล่นคนอื่นอาจเดินผ่านมาเจอ</small></label><div><input id="nxEpI" maxlength="40" placeholder="เช่น ข้ายังไม่ได้กินบะหมี่ร้านนั้นเลย"><button class="gbtn" onclick="nxEpSend()">สลัก</button></div></div>`:''}`;
 const h=e.querySelector('h1,h2,.endH,.ehead');if(h&&h.parentNode===e)h.after(d);else e.prepend(d);return true}catch(x){console.error('nx end',x);return true}}
window.nxEpSend=async function(){const i=$$('nxEpI');if(!i)return;const m=i.value.trim();if(!m)return tst('เขียนคำจารึกก่อน');i.disabled=true;
 try{const j=await api('castep',{m});if(j&&j.ok){i.value='“'+(j.m||m)+'”';tst('🪦 สลักแล้ว ผู้เล่นคนอื่นอาจเดินผ่านมาเจอ');const b=i.nextElementSibling;if(b)b.remove();return}
  tst(j&&j.rate?'รอสักครู่แล้วลองใหม่':'หลุมนี้ยังไม่พร้อม ลองอีกครั้งในชีวิตหน้า')}catch(e){tst('ส่งไม่สำเร็จ')}i.disabled=false};

// ---------------------------------------------------------------- 🪦 บทหลุมศพใน cast.js
let tries=0;const addTomb=()=>{const K=window._cast;if(!K||!K.R){if(++tries<40)setTimeout(addTomb,2500);return}if(K.R.tomb)return;
 K.R.tomb={c:()=>(S.age|0)>=10&&!(S.beastMode&&!S.beastMode.human),go(x){const nm=`<b>${E(x.n)}</b>${x.e?`「${E(x.e)}」`:''}`,wn=(WM[x.w]||[])[1]||'อีกโลก';
  const tx=`ริมทางเก่าที่ไม่ค่อยมีคนผ่าน มีหลุมศพเล็กๆ หลุมหนึ่ง ป้ายไม้เขียนชื่อ ${nm} อายุ ${x.a|0} ปี`+(x.m?`<br>ใต้ชื่อมีคนสลักไว้ว่า <i class="nxTm">“${E(x.m)}”</i>`:`<br>ใต้ชื่อไม่มีคำจารึก มีแค่รอยมีดที่สลักค้างไว้ครึ่งตัวอักษร`)+`<br><span class="csTag">👤 ผู้เล่นจริง · ${E(wn)}</span>`;
  return['🪦 หลุมศพริมทาง',tx,[
   ['🕯️ จุดธูปให้','บุญ',()=>{if(typeof S.karma==='number')S.karma+=3;if(typeof S.happy==='number')S.happy+=3;lg(`🕯️ คุณจุดธูปให้ ${nm} ควันลอยวนรอบป้ายสามรอบก่อนจะลอยขึ้นฟ้า${x.m?` คำว่า “${E(x.m)}” ติดอยู่ในหัวคุณไปทั้งวัน`:''} <small>(☯ +3)</small>`,'good')}],
   ['⛏️ ขุดดูว่ามีอะไรฝังไว้','เสี่ยง · บาป',()=>{if(typeof S.karma==='number')S.karma-=4;if(Math.random()<.5){let t='';if(typeof S.money==='number'){const v=Math.max(100,Math.round(Math.abs(S.money)*.15));S.money+=v;t=` <small>(💰 +${v.toLocaleString()})</small>`}lg(`⛏️ ในหลุมมีห่อผ้าเก่าๆ ของที่ ${nm} อยากให้ใครสักคนได้ใช้${t}`,'')}else{if(typeof S.hp==='number')S.hp=Math.max(1,S.hp-15);lg(`⛏️ ทันทีที่จอบแตะดิน ลมเย็นเฉียบพัดใส่หน้า คุณป่วยไปทั้งเดือน <small>(❤️ -15)</small>`,'bad')}}],
   ['🚶 เดินผ่านไป','',()=>lg(`🚶 คุณเดินผ่านหลุมของ ${nm} ไป ไม่รู้ทำไมถึงหันกลับไปมองอีกครั้ง`,'')]]]}}};
setTimeout(addTomb,4000);

// ---------------------------------------------------------------- CSS
const st=document.createElement('style');st.textContent=`
#nxSnow{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:3}
.nxFl{position:fixed;inset:0;pointer-events:none;z-index:99980;animation:nxFlA .9s ease-out forwards}
.nxFl-rlm{background:radial-gradient(circle at 50% 45%,#fff6c0cc,#ffc84566 35%,transparent 70%)}
.nxFl-myth{background:radial-gradient(circle at 50% 50%,transparent 55%,#c07aff33 100%)}
@keyframes nxFlA{0%{opacity:0}15%{opacity:1}100%{opacity:0}}
#game.nxShk{animation:nxShkA .5s ease}
@keyframes nxShkA{0%,100%{transform:none}20%{transform:translate(-4px,2px)}40%{transform:translate(4px,-2px)}60%{transform:translate(-3px,-1px)}80%{transform:translate(2px,1px)}}
body.nxGlB #game,body.nxGlB #modal{animation:nxGlA .18s steps(2) 12}
@keyframes nxGlA{0%{transform:translate(0);filter:none}50%{transform:translate(2px,-1px);filter:hue-rotate(90deg) contrast(1.3)}100%{transform:translate(-2px,1px)}}
#modal .nxGx{display:inline-block;color:#3affc8;text-shadow:2px 0 #ff3a8a;animation:nxGxA 1.4s steps(1) infinite}
#modal .nxGx:hover::after,#modal .nxGx:active::after{content:attr(data-c)}
@keyframes nxGxA{0%{opacity:1}50%{opacity:.35}}
#modal .nxGlS{display:block;margin-top:6px;opacity:.6;letter-spacing:1px}
#modal .nxTm{color:#ffe8a0}
#modal[data-k="nxalb"] .nxSt{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}
#modal[data-k="nxalb"] .nxSt span{display:flex;flex-direction:column;align-items:center;padding:6px 2px;border-radius:10px;background:#ffffff0d;border:1px solid var(--rc);font-size:11px;cursor:pointer}
#modal[data-k="nxalb"] .nxSt b{font-size:18px;color:var(--rc)}
#modal[data-k="nxalb"] .nxFt{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:6px}
#modal[data-k="nxalb"] .nxFt button{flex:0 0 auto;padding:5px 10px;border-radius:99px;border:1px solid #ffffff22;background:#ffffff0a;color:inherit;font-size:12px}
#modal[data-k="nxalb"] .nxFt button.on{background:#ffd56a22;border-color:#ffd56a;color:#ffd56a}
#modal[data-k="nxalb"] .nxG{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.nxC{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding:6px 5px 8px;border-radius:12px;aspect-ratio:.72;overflow:hidden;cursor:pointer;
 background:linear-gradient(180deg,#14101f 0%,color-mix(in srgb,var(--wc) 55%,#14101f) 100%);border:2px solid var(--rc);box-shadow:0 0 0 1px #0006 inset;color:#fff;min-width:0}
.nxC .nxCt{display:flex;justify-content:space-between;width:100%;font-size:8.5px;opacity:.8;gap:2px}
.nxC .nxCt span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nxC .nxCt em{font-style:normal;color:var(--rc);flex:0 0 auto}
.nxC .nxCi{font-size:30px;margin:6px 0 2px;line-height:1.1}
.nxC .nxCn{font-size:11.5px;line-height:1.25;max-width:100%;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.nxC .nxCe{font-size:9px;font-style:normal;opacity:.75;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nxC .nxCa{margin-top:auto;font-size:10px;opacity:.85}
.nxC[data-r="leg"]::after{content:'';position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 42%,#ffffff40 50%,transparent 58%);animation:nxShA 3.2s linear infinite}
.nxC[data-r="sec"]{border-style:dashed;animation:nxSecA 2.4s ease-in-out infinite}
@keyframes nxShA{0%{transform:translateX(-40%)}100%{transform:translateX(40%)}}
@keyframes nxSecA{50%{box-shadow:0 0 14px #c07aff99}}
.nxC.nxBig{width:min(76vw,300px);margin:14px auto 6px;padding:14px 14px 16px;cursor:default}
.nxC.nxBig .nxCt{font-size:11px}.nxC.nxBig .nxCi{font-size:84px;margin:16px 0 8px}.nxC.nxBig .nxCn{font-size:22px}.nxC.nxBig .nxCe{font-size:13px;white-space:normal}.nxC.nxBig .nxCa{font-size:13px;margin-top:10px}
.nxC.nxBig .nxCd{font-size:11px;opacity:.7;margin-top:6px;line-height:1.4}
#modal[data-k="nxcard"] .nxBt{display:flex;flex-direction:column;gap:8px;margin-top:8px}
#end .nxEnd{margin:10px 0;padding:10px;border-radius:14px;background:#ffffff08;border:1px solid #ffffff1a;text-align:left}
#end .nxEr{display:flex;gap:12px;align-items:center}
#end .nxEr .nxC{width:92px;flex:0 0 92px}
#end .nxEr>div:last-child{display:flex;flex-direction:column;gap:4px;font-size:13px}
#end .nxEr small{opacity:.7;font-size:11px}
#end .nxEp{margin-top:10px}
#end .nxEp label{display:block;font-size:13px;margin-bottom:6px}#end .nxEp label small{display:block;opacity:.6;font-size:11px}
#end .nxEp>div{display:flex;gap:6px}#end .nxEp input{flex:1;min-width:0;padding:8px 10px;border-radius:10px;border:1px solid #ffffff2a;background:#0006;color:inherit;font-size:14px}
#end .nxEp .gbtn{flex:0 0 auto;width:auto;padding:8px 14px;margin:0}
@media (prefers-reduced-motion:reduce){.nxC[data-r="leg"]::after,.nxC[data-r="sec"],#modal .nxGx{animation:none}}
`;document.head.appendChild(st);
window._nx={flags,cards,record,glitch:()=>window._nxGlitch(),snow,flash,giveFr};
})()}catch(e){console.error('nx',e)}
try{wReady('nx')}catch(e){}
